#!/usr/bin/env python3
"""Regenerate ledger.js + portfolio-data.js (the base template's data files)
from our JSON records. Run by GitHub Actions after each daily price update,
so data updating stays exactly our existing method."""
import json, math
from datetime import date, timedelta
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
load = lambda n: json.load(open(ROOT / 'data' / f'{n}.json'))
cash_records = load('cash-and-purchases')
monthly = load('monthly-reports')
vals = load('long-term-valuations')
prices = load('prices')

META = {
    'VT': ('Vanguard Total World Stock ETF (VT)', 'United States', 'Global Equity'),
    'ANT': ('Anthropic (ANT)', 'United States', 'Artificial Intelligence'),
    'GOOGL': ('Alphabet (GOOGL)', 'United States', 'Internet'),
    'META': ('Meta Platforms (META)', 'United States', 'Social Media'),
    'AAPL': ('Apple (AAPL)', 'United States', 'Consumer Electronics'),
    'OPENAI': ('OpenAI', 'United States', 'Artificial Intelligence'),
    'BYTEDANCE': ('ByteDance', 'China', 'Internet'),
    'CASH': ('Long-Term Cash Reserve', 'United States', 'Cash'),
}
shares, inflow, bought = {}, 0.0, 0.0
for r in sorted(cash_records, key=lambda x: x['date']):
    inflow += r.get('cashInflow', 0)
    for i in r.get('items', []):
        shares[i['ticker']] = shares.get(i['ticker'], 0) + i['shares']
        bought += i['amount']
cash_left = inflow - bought
holdings_value = {t: shares.get(t, 0) * prices.get(t, 0) for t in shares}
long_total = cash_left + sum(holdings_value.values())

# ---------- ledger.js ----------
catalog = '\n'.join(f"{t}, {META[t][0]}, {META[t][1]}, {META[t][2]}, 股票"
                    for t in ['VT', 'ANT', 'GOOGL', 'META', 'AAPL', 'OPENAI', 'BYTEDANCE', 'CASH'])
tx = []
for r in sorted(cash_records, key=lambda x: x['date']):
    d = r['date'].replace('-', '')
    if r.get('cashInflow'):
        tx.append(f"{d}, 入金, CASH, {r['cashInflow']:.2f}, , Initial funding")
    for i in r.get('items', []):
        if i['amount'] or i['shares']:
            tx.append(f"{d}, 买入, {i['ticker']}, {i['amount']:.2f}, {i['shares']}, {i.get('asset','')}")
(ROOT / 'ledger.js').write_text(f"""// Chance Roche & Family - append-only investment ledger
// Generated from data/cash-and-purchases.json by scripts/update_portfolio_data.py
const ASSETS_CATALOG = `
{catalog}
`;
const TRANSACTIONS_LOG = `
{chr(10).join(tx)}
`;
""")

# ---------- NAV series for the three homepages ----------
m = sorted(monthly, key=lambda x: x.get('cycleStart') or x['date'])[-1]
start = date.fromisoformat(m.get('cycleStart') or m['date'])
cycle_end = date(start.year + (start.month == 12), start.month % 12 + 1, 1)
retained = m['retainedPrincipal']

def short_at(d):
    raw = min(1.0, max(0.0, (d - start).days / (cycle_end - start).days))
    return retained * (2 ** raw)

long_pts = [(date.fromisoformat(v['date']), v['valuation']) for v in sorted(vals, key=lambda x: x['date'])]
px_date = date.fromisoformat(prices['date'])
long_pts = [(d, v) for d, v in long_pts if d != px_date] + [(px_date, round(long_total, 2))]
long_pts.sort()

def long_at(d):
    if d <= long_pts[0][0]:
        return long_pts[0][1]
    for (d0, v0), (d1, v1) in zip(long_pts, long_pts[1:]):
        if d <= d1:
            return v0 + (v1 - v0) * (d - d0).days / (d1 - d0).days
    last_d, last_v = long_pts[-1]
    return last_v * (1.10 ** ((d - last_d).days / 365))

# Auto time scale: points span inception -> cycle end, granularity adapts
# to the account age (minutes when new, hourly in the first weeks, daily,
# weekly, then monthly for decade-old accounts).
def series(fn, end, deposit):
    from datetime import datetime, time as dtime
    t0 = datetime.combine(start, dtime.min)
    t1 = datetime.combine(end, dtime.min)
    age_days = max(1, (date.today() - start).days)
    step_h = 1/6 if age_days < 2 else 1 if age_days < 60 else 24 if age_days < 730 else 24*7 if age_days < 7300 else 24*30
    rows, t, first = [], t0, True
    while t <= t1:
        frac = (t - t0).total_seconds() / 86400
        d = start + timedelta(days=int(frac))
        v = fn(d) + (fn(d + timedelta(days=1)) - fn(d)) * (frac - int(frac)) if d < end else fn(end)
        rows.append(f"{t:%Y%m%d%H%M}, {v:.2f}" + (f", {deposit:.2f}" if first else ""))
        first = False
        t += timedelta(hours=step_h)
    return '\n'.join(rows)

nav_total = series(lambda d: short_at(d) + long_at(d), cycle_end, retained + inflow)
nav_short = series(short_at, cycle_end, retained)
nav_long = series(long_at, max(date(start.year, 12, 31), px_date), inflow)
valuation = '\n'.join(
    [f"{t}, {holdings_value.get(t, 0):.2f}" for t in ['VT', 'ANT', 'META', 'AAPL', 'GOOGL', 'OPENAI', 'BYTEDANCE']]
    + [f"CASH, {cash_left:.2f}"])

(ROOT / 'portfolio-data.js').write_text(f"""// Chance Roche & Family - valuation data (USD)
// Generated from data/*.json by scripts/update_portfolio_data.py;
// prices update daily via GitHub Actions (our existing method).
const PORTFOLIO_CURRENCY = 'USD';
const NAV_TOTAL = `
{nav_total}
`;
const NAV_SHORT = `
{nav_short}
`;
const NAV_LONG = `
{nav_long}
`;
const __hash = (typeof location !== 'undefined' && location.hash) || '';
window.__HOME_KIND = __hash.startsWith('#/short-term') && !__hash.includes('/daily-log') && !__hash.includes('/monthly-report') && !__hash.includes('/financial-statements')
  ? 'short'
  : (__hash === '#/long-term' ? 'long' : 'total');
const NAV_HISTORY = window.__HOME_KIND === 'short' ? NAV_SHORT
  : window.__HOME_KIND === 'long' ? NAV_LONG : NAV_TOTAL;
const LATEST_VALUATION = `
{valuation}
`;
""")
print('ledger.js + portfolio-data.js regenerated; long total', round(long_total, 2), 'cash', round(cash_left, 2))
