#!/usr/bin/env python3
"""Everything Skills original offline pair screen (CC-BY-4.0).

Input: CSV date column plus positive adjusted-close columns. Output: JSON
pair statistics with Engle-Granger p-values and BH multiple-test correction.
Exploratory analysis only; no data fetching, account access or orders.
"""
import argparse
import itertools
import json
import math
from pathlib import Path


def main():
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument('prices', type=Path)
    p.add_argument('--symbols', help='Comma-separated CSV columns; default all')
    p.add_argument('--window', type=int, default=90)
    p.add_argument('--min-correlation', type=float, default=0.7)
    p.add_argument('--entry-zscore', type=float, default=2.0)
    p.add_argument('--output', type=Path, required=True)
    a = p.parse_args()
    if a.output.exists():
        p.error('Output must not already exist')
    if a.window < 3 or not 0 <= a.min_correlation <= 1 or not math.isfinite(a.entry_zscore) or a.entry_zscore <= 0:
        p.error('Invalid window/correlation/z-score limit')
    import numpy as np
    import pandas as pd
    from statsmodels.tsa.stattools import coint
    from statsmodels.stats.multitest import multipletests
    frame = pd.read_csv(a.prices)
    if 'date' not in frame:
        p.error('Missing date column')
    dates = pd.to_datetime(frame.pop('date'), errors='raise')
    if dates.duplicated().any() or not dates.is_monotonic_increasing:
        p.error('Dates must be unique and ascending')
    names = a.symbols.split(',') if a.symbols else list(frame.columns)
    if len(set(names)) != len(names) or len(names) < 2 or not set(names).issubset(frame.columns):
        p.error('Select at least two unique price columns')
    frame = frame[names].apply(pd.to_numeric, errors='raise')
    if len(frame) < max(252, a.window + 1) or not np.isfinite(frame.values).all() or (frame <= 0).any().any():
        p.error('Need >=252 aligned finite positive prices and more rows than the window')
    if (frame.std() == 0).any():
        p.error('Constant price series cannot be screened')
    results = []
    for left, right in itertools.combinations(names, 2):
        x, y = frame[left].to_numpy(), frame[right].to_numpy()
        beta, alpha = np.polyfit(y, x, 1)
        spread = x - alpha - beta * y
        rho = float(np.corrcoef(x, y)[0, 1])
        stat, pv, _ = coint(x, y, trend='c', autolag='aic')
        history = spread[-a.window - 1:-1]
        sd = float(history.std(ddof=1))
        z = float((spread[-1] - history.mean()) / sd) if sd > 1e-12 else None
        phi = float(np.polyfit(spread[:-1], spread[1:], 1)[0]) if np.std(spread[:-1]) > 1e-12 else None
        half = float(-math.log(2) / math.log(phi)) if phi is not None and 0 < phi < 1 else None
        results.append(dict(pair=f'{left}/{right}', correlation=rho, hedge_shares_ratio=float(beta),
                            intercept=float(alpha), cointegration_pvalue=float(pv),
                            statistic=float(stat) if math.isfinite(stat) else None,
                            half_life_days=half, current_zscore=z))
    qvalues = multipletests([r['cointegration_pvalue'] for r in results], method='fdr_bh')[1]
    for item, q in zip(results, qvalues):
        item['adjusted_pvalue'] = float(q)
        eligible = q < 0.05 and item['correlation'] >= a.min_correlation and item['hedge_shares_ratio'] > 0 and item['half_life_days'] is not None and item['half_life_days'] < 90
        z = item['current_zscore']
        item['signal'] = ('SHORT_SPREAD' if z > 0 else 'LONG_SPREAD') if eligible and z is not None and abs(z) >= a.entry_zscore else 'WAIT'
    results.sort(key=lambda r: r['adjusted_pvalue'])
    a.output.parent.mkdir(parents=True, exist_ok=True)
    with a.output.open('x', encoding='utf-8') as stream:
        json.dump({'observations': len(frame), 'window': a.window, 'analysis': 'in-sample exploratory; requires out-of-sample validation', 'pairs': results}, stream, indent=2, allow_nan=False)
    print(f'Analyzed {len(results)} pairs; wrote {a.output}')


if __name__ == '__main__':
    main()
