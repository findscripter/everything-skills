import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, writeFileSync, readFileSync, readdirSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const python = process.env.PROSE_RESOURCES_PYTHON || (process.platform === 'win32' ? 'python' : 'python3');
const env = Object.fromEntries(Object.entries(process.env).filter(([k]) =>
  ['PATH', 'SYSTEMROOT', 'WINDIR', 'TEMP', 'TMP', 'PATHEXT'].includes(k.toUpperCase())));
Object.assign(env, { PYTHONUTF8: '1', PYTHONIOENCODING: 'utf-8', PYTHONDONTWRITEBYTECODE: '1' });
const run = (args, cwd, extra = {}) => spawnSync(python, ['-B', ...args], { cwd, env: { ...env, ...extra }, encoding: 'utf8', timeout: 60000 });
const available = module => run(['-c', `import ${module}`], tmpdir()).status === 0;
function fixture(t) {
  const dir = mkdtempSync(join(tmpdir(), 'prose-a-'));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  return dir;
}

test('options CLI uses the actual input and rejects nonfinite/expired contracts', t => {
  const dir = fixture(t);
  const script = join(root, '09-verticals/options-strategy-advisor/scripts/black_scholes.py');
  const args = ['--stock-price', '100', '--strike', '100', '--days', '365', '--volatility', '0.2', '--rate', '0.05', '--json'];
  const r = run([script, ...args], dir);
  assert.equal(r.status, 0, r.stderr);
  const v = JSON.parse(r.stdout);
  assert.ok(Math.abs(v.price - 10.450583572185565) < 1e-8);
  const put = run([script, ...args, '--option-type', 'put'], dir);
  assert.ok(Math.abs(v.price - JSON.parse(put.stdout).price - (100 - 100 * Math.exp(-0.05))) < 1e-8);
  assert.notEqual(run([script, ...args, '--stock-price', 'nan'], dir).status, 0);
  assert.notEqual(run([script, ...args, '--days', '0'], dir).status, 0);
});

test('secret scanner reports locations without leaking synthetic secrets and fails a gate', t => {
  const dir = fixture(t);
  const token = 'ghp_' + 'Synthetic0123456789'.repeat(2);
  writeFileSync(join(dir, '.env'), `TOKEN="${token}"\n`);
  const script = join(root, '08-security/env-secrets-hygiene/scripts/env_auditor.py');
  const r = run([script, dir, '--json'], dir);
  assert.equal(r.status, 1, r.stderr);
  assert.equal(r.stdout.includes(token), false);
  assert.ok(JSON.parse(r.stdout).total_findings > 0);
  const clean = fixture(t);
  writeFileSync(join(clean, 'safe.py'), 'answer = 42\n');
  assert.equal(run([script, clean, '--json'], clean).status, 0);
});

test('FinViz URL-only does not inherit account selection and rejects injection', t => {
  const dir = fixture(t);
  const script = join(root, '09-verticals/finviz-screener-builder/scripts/open_finviz_screener.py');
  const r = run([script, '--filters', 'cap_small,fa_div_o3', '--url-only'], dir, { FINVIZ_API_KEY: 'synthetic-not-a-credential' });
  assert.equal(r.status, 0, r.stderr);
  assert.match(r.stdout, /https:\/\/finviz\.com\/screener/);
  assert.notEqual(run([script, '--filters', 'cap_small&x=1', '--url-only'], dir).status, 0);
  const grouped = run([script, '--themes', 'artificialintelligence,cybersecurity', '--url-only'], dir);
  assert.match(grouped.stdout, /artificialintelligence%7Ccybersecurity/);
});

test('PPTX extraction retains groups, tables, notes and refuses existing output', { skip: !available('pptx') && 'python-pptx unavailable' }, t => {
  const dir = fixture(t);
  const script = join(root, '01-documents/html-animated-slides/scripts/extract-pptx.py');
  const build = `from pptx import Presentation\nfrom pptx.util import Inches\np=Presentation()\ns=p.slides.add_slide(p.slide_layouts[6])\ng=s.shapes.add_group_shape()\ng.shapes.add_textbox(0,0,Inches(3),Inches(1)).text='Grouped fact'\ns.shapes.add_table(1,2,0,Inches(2),Inches(3),Inches(1)).table.cell(0,0).text='Table fact'\ns.notes_slide.notes_text_frame.text='Speaker note'\np.save('input.pptx')`;
  assert.equal(run(['-c', build], dir).status, 0);
  const out = join(dir, 'out');
  const r = run([script, join(dir, 'input.pptx'), out], dir);
  assert.equal(r.status, 0, r.stderr);
  const read = run(['-c', `from pathlib import Path\nprint(Path(${JSON.stringify(join(out, 'extracted-slides.json')).replaceAll('\\', '\\')}).read_text(encoding='utf-8'))`], dir);
  assert.match(read.stdout, /Grouped fact/);
  assert.match(read.stdout, /Table fact/);
  assert.match(read.stdout, /Speaker note/);
  assert.notEqual(run([script, join(dir, 'input.pptx'), out], dir).status, 0);
});

test('autoresearch initial evaluation failure never resets a baseline commit', t => {
  const dir = fixture(t);
  const script = join(root, '04-ai/autoresearch-optimization-agent/scripts/run_experiment.py');
  const code = `import pathlib,subprocess,runpy,sys\np=pathlib.Path('.')\ndef git(*args):\n r=subprocess.run(['git',*args],capture_output=True,text=True,check=True);return r.stdout.strip()\ngit('init');git('config','user.name','Synthetic Test');git('config','user.email','fixture@example.invalid')\n(p/'target.txt').write_text('baseline')\ngit('add','target.txt');git('commit','-m','baseline')\n(p/'target.txt').write_text('current')\ngit('add','target.txt');git('commit','-m','current')\nhead=git('rev-parse','HEAD')\ne=p/'.autoresearch'/'engineering'/'test';e.mkdir(parents=True)\n(e/'results.tsv').write_text('commit\\tmetric\\tstatus\\tdescription\\n')\nm=runpy.run_path(sys.argv[1])\nm['run_single'](p.resolve(),e.resolve(),{'target':'target.txt','metric':'score','metric_direction':'lower','evaluate_cmd':'"'+sys.executable+'" -c "raise SystemExit(1)"','time_budget_minutes':'1'},1)\nassert git('rev-parse','HEAD')==head,'baseline commit was reset'\nassert (p/'target.txt').read_text()=='current'`;
  const r = run(['-c', code, script], dir);
  assert.equal(r.status, 0, r.stdout + r.stderr);
});

test('position sizing rejects mixed stop/ATR rules instead of reporting inconsistent risk', t => {
  const dir = fixture(t);
  const script = join(root, '09-verticals/trade-position-sizer/scripts/position_sizer.py');
  const r = run([script, '--account-size', '10000', '--entry', '100', '--stop', '95', '--atr', '1', '--risk-pct', '1', '--output-dir', join(dir, 'bad')], dir);
  assert.notEqual(r.status, 0);
  const valid = run([script, '--account-size', '100000', '--entry', '155', '--stop', '148.50', '--risk-pct', '1', '--max-position-pct', '10', '--max-sector-pct', '30', '--current-sector-exposure', '22', '--output-dir', join(dir, 'valid')], dir);
  assert.equal(valid.status, 0, valid.stderr);
  const json = readdirSync(join(dir, 'valid')).find(f => f.endsWith('.json'));
  const report = JSON.parse(readFileSync(join(dir, 'valid', json), 'utf8'));
  assert.equal(report.final_recommended_shares, 51);
  assert.equal(report.final_risk_dollars, 331.5);
});

test('bulk count bridge refuses fractional counts rather than truncating', { skip: !available('pandas') && 'pandas unavailable' }, t => {
  const dir = fixture(t);
  const input = join(dir, 'counts.txt');
  writeFileSync(input, 'Geneid\tChr\tStart\tEnd\tStrand\tLength\tsample.bam\ngene1\t1\t1\t20\t+\t20\t2.75\n');
  const script = join(root, '09-verticals/bulk-rnaseq-orchestrator/scripts/build_counts_matrix.py');
  const r = run([script, '--from', 'featurecounts', '--counts-file', input, '--output-dir', join(dir, 'out')], dir);
  assert.notEqual(r.status, 0);
  writeFileSync(input, 'Geneid\tChr\tStart\tEnd\tStrand\tLength\tsample.bam\ngene1\t1\t1\t20\t+\t20\t27\ngene2\t1\t21\t40\t+\t20\t0\n');
  const valid = run([script, '--from', 'featurecounts', '--counts-file', input, '--output-dir', join(dir, 'valid')], dir);
  assert.equal(valid.status, 0, valid.stderr);
  assert.match(readFileSync(join(dir, 'valid/counts.csv'), 'utf8'), /gene1,27/);
  assert.doesNotMatch(readFileSync(join(dir, 'valid/counts.csv'), 'utf8'), /gene2/);
});

test('enrichment executes real local GMT ORA and GSEA with no remote library default', { skip: !available('gseapy') && 'gseapy unavailable' }, t => {
  const dir = fixture(t);
  const script = join(root, '09-verticals/gene-set-enrichment-analysis/scripts/run_enrichment.py');
  const names = Array.from({ length: 20 }, (_, i) => `G${i + 1}`);
  const gmt = join(dir, 'sets.gmt');
  writeFileSync(gmt, `FIRST\tdescription\t${names.slice(0, 5).join('\t')}\nLAST\tdescription\t${names.slice(15).join('\t')}\n`);
  writeFileSync(join(dir, 'background.txt'), names.join('\n'));
  writeFileSync(join(dir, 'hits.txt'), names.slice(0, 5).join('\n'));
  writeFileSync(join(dir, 'rank.csv'), 'gene,score\n' + names.map((g, i) => `${g},${20 - 2 * i}`).join('\n'));
  const ora = run([script, 'ora', '--genes', 'hits.txt', '--libraries', gmt, '--background', 'background.txt', '--outdir', 'ora'], dir);
  assert.equal(ora.status, 0, ora.stdout + ora.stderr);
  assert.match(readFileSync(join(dir, 'ora/ora_results.csv'), 'utf8'), /FIRST/);
  const gsea = run([script, 'gsea', '--rnk', 'rank.csv', '--libraries', gmt, '--min-size', '2', '--max-size', '15', '--permutations', '50', '--threads', '1', '--outdir', 'gsea'], dir);
  assert.equal(gsea.status, 0, gsea.stdout + gsea.stderr);
  assert.match(readFileSync(join(dir, 'gsea/gsea_results.csv'), 'utf8'), /LAST/);
  assert.notEqual(run([script, 'ora', '--genes', 'hits.txt', '--libraries', 'missing.gmt', '--outdir', 'bad'], dir).status, 0);
});

test('medchem adapter evaluates actual filters while preserving invalid records', { skip: !available('medchem') && 'medchem unavailable' }, t => {
  const dir = fixture(t);
  const script = join(root, '09-verticals/medchem-compound-triage/scripts/filter_molecules.py');
  writeFileSync(join(dir, 'input.csv'), 'id,smiles\none,CCO\ntwo,CC(=O)OC1=CC=CC=C1C(=O)O\nbad,not_a_smiles\n');
  const r = run([script, 'input.csv', '--rules', 'rule_of_five', '--pains', '--nibr', '--output', 'result.csv'], dir);
  assert.equal(r.status, 0, r.stdout + r.stderr);
  const report = JSON.parse(r.stdout);
  assert.equal(report.records, 3);
  assert.equal(report.invalid, 1);
  assert.match(readFileSync(join(dir, 'result.csv'), 'utf8'), /bad,not_a_smiles,3,invalid_smiles,False/);
  assert.notEqual(run([script, 'input.csv', '--rules', 'no_such_rule', '--output', 'bad.csv'], dir).status, 0);
});

test('offline pair screen estimates synthetic cointegration and rejects bad prices', { skip: !available('statsmodels') && 'statsmodels unavailable' }, t => {
  const dir = fixture(t);
  const script = join(root, '09-verticals/pair-trade-screener/scripts/analyze_prices.py');
  const setup = `import numpy as np,pandas as pd\nr=np.random.default_rng(42)\nb=100+np.cumsum(r.normal(0,.5,300))\ne=np.zeros(300)\nfor i in range(1,300): e[i]=.7*e[i-1]+r.normal(0,.1)\npd.DataFrame({'date':pd.date_range('2020-01-01',periods=300),'A':2*b+e,'B':b}).to_csv('prices.csv',index=False)`;
  assert.equal(run(['-c', setup], dir).status, 0);
  const r = run([script, 'prices.csv', '--output', 'pairs.json'], dir);
  assert.equal(r.status, 0, r.stdout + r.stderr);
  const report = JSON.parse(readFileSync(join(dir, 'pairs.json'), 'utf8'));
  assert.equal(report.pairs.length, 1);
  assert.ok(Math.abs(report.pairs[0].hedge_shares_ratio - 2) < 0.05);
  assert.ok(report.pairs[0].adjusted_pvalue < 0.05);
  writeFileSync(join(dir, 'bad.csv'), 'date,A,B\n2020-01-01,0,1\n');
  assert.notEqual(run([script, 'bad.csv', '--output', 'bad.json'], dir).status, 0);
});

test('voice entry defaults to no live work and reports untested external acceptance', t => {
  const dir = fixture(t);
  const script = join(root, '04-ai/pipecat-voice-assistant/scripts/friday_agent.py');
  assert.notEqual(run([script], dir).status, 0);
  const r = run([script, '--check'], dir);
  assert.ok([0, 2].includes(r.status), r.stderr);
  assert.equal(JSON.parse(r.stdout).live_audio_and_provider_acceptance, 'not_tested');
  assert.notEqual(run([script, '--run-live'], dir).status, 0);
});

test('autoresearch keeps a baseline/improvement and reverts only its own worse candidate', t => {
  const dir = fixture(t);
  const script = join(root, '04-ai/autoresearch-optimization-agent/scripts/run_experiment.py');
  const code = `import pathlib,subprocess,runpy,sys\np=pathlib.Path('.').resolve()\ndef git(*args):\n r=subprocess.run(['git',*args],capture_output=True,text=True,check=True);return r.stdout.strip()\ngit('init');git('config','user.name','Synthetic Test');git('config','user.email','fixture@example.invalid')\n(p/'target.txt').write_text('100')\n(p/'evaluate.py').write_text('from pathlib import Path; print("score: "+Path("target.txt").read_text())')\ngit('add','target.txt','evaluate.py');git('commit','-m','baseline')\ne=p/'.autoresearch'/'engineering'/'test';e.mkdir(parents=True)\n(e/'results.tsv').write_text('commit\\tmetric\\tstatus\\tdescription\\n')\nm=runpy.run_path(sys.argv[1]);config={'target':'target.txt','metric':'score','metric_grep':'^score:','metric_direction':'lower','evaluate_cmd':'"'+sys.executable+'" evaluate.py','time_budget_minutes':'1'}\nassert m['run_single'](p,e,config,1)=='keep'\n(p/'target.txt').write_text('95');git('add','target.txt');git('commit','-m','better')\nassert m['run_single'](p,e,config,2)=='keep'\nkept=git('rev-parse','HEAD')\n(p/'target.txt').write_text('105');git('add','target.txt');git('commit','-m','worse')\nassert m['run_single'](p,e,config,3)=='discard'\nassert git('rev-parse','HEAD')==kept\nassert (p/'target.txt').read_text()=='95'\n(p/'other.txt').write_text('unrelated');git('add','other.txt');git('commit','-m','unrelated')\nhead=git('rev-parse','HEAD');assert m['run_single'](p,e,config,4)=='crash'\nassert git('rev-parse','HEAD')==head`;
  const r = run(['-c', code, script], dir);
  assert.equal(r.status, 0, r.stdout + r.stderr);
});

test('workflow generator emits five usable configurations and rejects unknown patterns', t => {
  const dir = fixture(t);
  const script = join(root, '04-ai/agent-workflow-pattern-designer/scripts/workflow_scaffolder.py');
  for (const pattern of ['sequential', 'parallel', 'router', 'orchestrator', 'evaluator']) {
    const r = run([script, pattern, '--name', 'synthetic-workflow'], dir);
    assert.equal(r.status, 0, r.stderr);
    assert.equal(JSON.parse(r.stdout).pattern, pattern);
  }
  assert.notEqual(run([script, 'unknown'], dir).status, 0);
});

test('autoresearch timeout stops descendants before returning to possible rollback', t => {
  const dir = fixture(t);
  const script = join(root, '04-ai/autoresearch-optimization-agent/scripts/run_experiment.py');
  const code = `import pathlib,runpy,sys,time,subprocess\np=pathlib.Path('.').resolve()\n(p/'child.py').write_text('import time,pathlib; time.sleep(1.0); pathlib.Path("late.txt").write_text("late")')\n(p/'evaluator.py').write_text('import subprocess,sys,time; subprocess.Popen([sys.executable,"-B","child.py"]); time.sleep(1.5)')\nm=runpy.run_path(sys.argv[1])\ncmd=subprocess.list2cmdline([sys.executable,'-B','evaluator.py']) if sys.platform=='win32' else __import__('shlex').join([sys.executable,'-B','evaluator.py'])\nr=m['run_evaluation'](p,cmd,.003,str(p/'run.log'))\nassert r[0]==-1,r\ntime.sleep(1.7)\nassert not (p/'late.txt').exists(),'descendant wrote after timeout returned'`;
  const r = run(['-c', code, script], dir);
  assert.equal(r.status, 0, r.stdout + r.stderr);
});

test('raw duplicate featureCounts headers fail before pandas renames them', { skip: !available('pandas') && 'pandas unavailable' }, t => {
  const dir = fixture(t);
  writeFileSync(join(dir, 'counts.txt'), 'Geneid\tChr\tStart\tEnd\tStrand\tLength\tsample.bam\tsample.bam\ngene1\t1\t1\t20\t+\t20\t2\t3\n');
  const script = join(root, '09-verticals/bulk-rnaseq-orchestrator/scripts/build_counts_matrix.py');
  const r = run([script, '--from', 'featurecounts', '--counts-file', 'counts.txt', '--output-dir', 'out'], dir);
  assert.notEqual(r.status, 0);
});

test('medchem rejects a syntactically present but empty rules selection', { skip: !available('medchem') && 'medchem unavailable' }, t => {
  const dir = fixture(t);
  writeFileSync(join(dir, 'input.csv'), 'id,smiles\none,CCO\n');
  const script = join(root, '09-verticals/medchem-compound-triage/scripts/filter_molecules.py');
  const r = run([script, 'input.csv', '--rules', ',', '--output', 'result.csv'], dir);
  assert.notEqual(r.status, 0);
});

test('autoresearch also stops background descendants when the evaluator exits normally', t => {
  const dir = fixture(t);
  const script = join(root, '04-ai/autoresearch-optimization-agent/scripts/run_experiment.py');
  const code = `import pathlib,runpy,sys,time,subprocess\np=pathlib.Path('.').resolve()\n(p/'child.py').write_text('import time,pathlib; time.sleep(.8); pathlib.Path("late.txt").write_text("late")')\n(p/'evaluator.py').write_text('import subprocess,sys; subprocess.Popen([sys.executable,"-B","child.py"]); print("score: 1")')\nm=runpy.run_path(sys.argv[1])\ncmd=subprocess.list2cmdline([sys.executable,'-B','evaluator.py']) if sys.platform=='win32' else __import__('shlex').join([sys.executable,'-B','evaluator.py'])\nr=m['run_evaluation'](p,cmd,.05,str(p/'run.log'))\nassert r[0]==0,r\ntime.sleep(1.0)\nassert not (p/'late.txt').exists(),'background descendant survived normal evaluator completion'`;
  const r = run(['-c', code, script], dir);
  assert.equal(r.status, 0, r.stdout + r.stderr);
});

for (const mode of ['success', 'timeout']) {
  test(`autoresearch setup ${mode} stops its own descendants before returning`, t => {
    const dir = fixture(t);
    const script = join(root, '04-ai/autoresearch-optimization-agent/scripts/setup_experiment.py');
    const code = `import pathlib,runpy,sys,time,subprocess\np=pathlib.Path('.').resolve()\n(p/'child.py').write_text('import time,pathlib; time.sleep(.8); pathlib.Path("late.txt").write_text("late")')\n(p/'evaluator.py').write_text('import subprocess,sys,time; subprocess.Popen([sys.executable,"-B","child.py"],stdin=subprocess.DEVNULL,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); print("score: 1",flush=True); time.sleep('+('1.2' if sys.argv[2]=='timeout' else '0')+')')\nm=runpy.run_path(sys.argv[1])\ncmd=subprocess.list2cmdline([sys.executable,'-B','evaluator.py']) if sys.platform=='win32' else __import__('shlex').join([sys.executable,'-B','evaluator.py'])\ntry: r=m['run_cmd'](cmd,cwd=p,timeout=.3 if sys.argv[2]=='timeout' else 3)\nexcept subprocess.TimeoutExpired: r=(-1,'','')\ntime.sleep(1.4)\nassert not (p/'late.txt').exists(),'setup descendant wrote after return'\nassert (r[0]==0)==(sys.argv[2]=='success'),r\nif sys.argv[2]=='success': assert 'score: 1' in r[1],r`;
    const r = run(['-c', code, script, mode], dir);
    assert.equal(r.status, 0, r.stdout + r.stderr);
  });
}
