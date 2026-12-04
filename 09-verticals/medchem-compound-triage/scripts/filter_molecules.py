#!/usr/bin/env python3
"""Everything Skills original local molecular triage adapter (CC-BY-4.0).

Reads CSV/TSV (smiles column), TXT (one SMILES per line), or SDF. Preserves
invalid records as failures instead of silently dropping them. No network,
installation, or optional native Lilly command is invoked by this adapter.
"""
import argparse
import json
from pathlib import Path


def main():
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument('input', type=Path)
    p.add_argument('--output', type=Path, required=True)
    p.add_argument('--smiles-column', default='smiles')
    p.add_argument('--rules', default='')
    p.add_argument('--pains', action='store_true')
    p.add_argument('--nibr', action='store_true')
    p.add_argument('--query')
    p.add_argument('--complexity', choices=['90', '95', '99'])
    p.add_argument('--n-jobs', type=int, default=1)
    a = p.parse_args()
    rules = [s.strip() for s in a.rules.split(',') if s.strip()]
    a.query = a.query.strip() if a.query else None
    if not any((rules, a.pains, a.nibr, a.query, a.complexity)):
        p.error('Select at least one filter')
    if a.output.exists() or not a.input.is_file():
        p.error('Input must exist and output must not exist')
    if a.n_jobs == 0 or a.n_jobs < -1:
        p.error('--n-jobs must be -1 or a positive integer')
    import pandas as pd
    import datamol as dm
    import medchem as mc
    from rdkit import Chem

    suffix = a.input.suffix.lower()
    if suffix in ('.csv', '.tsv'):
        frame = pd.read_csv(a.input, sep='\t' if suffix == '.tsv' else ',', keep_default_na=False)
        if a.smiles_column not in frame:
            p.error(f'Missing {a.smiles_column} column')
        mols = [dm.to_mol(str(s)) if str(s).strip() else None for s in frame[a.smiles_column]]
    elif suffix == '.txt':
        frame = pd.DataFrame({'smiles': a.input.read_text(encoding='utf-8').splitlines()})
        mols = [dm.to_mol(s) if s.strip() else None for s in frame.smiles]
    elif suffix == '.sdf':
        mols = list(Chem.SDMolSupplier(str(a.input)))
        frame = pd.DataFrame({'smiles': [Chem.MolToSmiles(m) if m is not None else '' for m in mols]})
    else:
        p.error('Supported inputs: .csv, .tsv, .txt, .sdf')
    if frame.empty:
        p.error('Input contains no records')
    reserved = {'triage_row', 'triage_status', 'triage_pass', 'triage_details'}
    if reserved.intersection(frame.columns):
        p.error('Input columns collide with triage output columns')
    valid_indices = [i for i, mol in enumerate(mols) if mol is not None]
    valid = [mols[i] for i in valid_indices]
    checks = {}
    details = [dict() for _ in valid]
    if rules:
        unknown = set(rules) - set(mc.rules.RuleFilters.list_available_rules_names())
        if unknown:
            p.error('Unknown rules: ' + ', '.join(sorted(unknown)))
    if valid:
        if rules:
            values = mc.rules.RuleFilters(rule_list=rules)(mols=valid, n_jobs=a.n_jobs, progress=False)
            checks['rules'] = values['pass_all'].tolist()
        if a.pains:
            checks['pains'] = list(mc.functional.alert_filter(mols=valid, alerts=['pains'], n_jobs=a.n_jobs))
        if a.nibr:
            values = mc.structural.NIBRFilters()(mols=valid, n_jobs=a.n_jobs, progress=False)
            checks['nibr'] = values['pass_filter'].tolist()
            for i, row in enumerate(values.to_dict('records')):
                details[i]['nibr'] = {k: str(row[k]) for k in ('status', 'severity', 'reasons') if k in row}
        if a.query:
            checks['query'] = list(mc.query.QueryFilter(a.query)(mols=valid, n_jobs=a.n_jobs))
        if a.complexity:
            checks['complexity'] = list(mc.functional.complexity_filter(
                mols=valid, complexity_metric='bertz', limit=a.complexity, n_jobs=a.n_jobs))
        if any(len(values) != len(valid) for values in checks.values()):
            raise ValueError('Filter result length mismatch')
    frame['triage_row'] = range(1, len(frame) + 1)
    frame['triage_status'] = 'invalid_smiles'
    frame['triage_pass'] = False
    frame['triage_details'] = '{}'
    for pos, index in enumerate(valid_indices):
        flags = {key: bool(values[pos]) for key, values in checks.items()}
        frame.at[index, 'triage_status'] = 'evaluated'
        frame.at[index, 'triage_pass'] = all(flags.values())
        frame.at[index, 'triage_details'] = json.dumps({'filters': flags, **details[pos]}, ensure_ascii=False)
    a.output.parent.mkdir(parents=True, exist_ok=True)
    with a.output.open('x', encoding='utf-8', newline='') as stream:
        frame.to_csv(stream, index=False)
    print(json.dumps({'records': len(frame), 'invalid': len(frame) - len(valid),
                      'passed': int(frame.triage_pass.sum()), 'output': str(a.output)}))


if __name__ == '__main__':
    main()
