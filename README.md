# Roche Family Trust

Static site converted from the WordPress Blank Theme. There is no WordPress,
no admin backend, no form, and no search component. An AI updates the JSON
files in `data/`; the pages render those records in the browser.

## Pages

- `#/` — combined rolling counter
- `#/short-term` — Short-Term Investment counter
- `#/short-term/daily-log` — daily records
- `#/short-term/monthly-report` — monthly settlements
- `#/short-term/financial-statements` — short-term statements
- `#/long-term` — Long-Term Investment counter
- `#/long-term/equity-holdings` — aggregated holdings and asset history
- `#/long-term/cash-and-purchases` — cash inflow and purchase records
- `#/long-term/financial-statements` — long-term statements

## Data files

### `data/daily-log.json`

Array of records:

```json
[
  {
    "id": "2026-12-08",
    "date": "2026-12-08",
    "title": "2026-12-08",
    "dailyPnl": 1250.00,
    "closingBalance": 101250.00,
    "trades": [
      { "symbol": "ES", "note": "Long", "pnl": 1250.00, "chart": "charts/2026-12-08-es.svg" }
    ],
    "notes": ""
  }
]
```

### `data/monthly-reports.json`

```json
[
  {
    "id": "2026-11",
    "date": "2026-11-30",
    "title": "November 2026",
    "beginningPrincipal": 100000,
    "monthlyPnl": 5000,
    "transferredToLongTerm": 2500,
    "retainedPrincipal": 102500,
    "cycleStart": "2026-12-01",
    "notes": ""
  }
]
```

The latest monthly report with `retainedPrincipal` drives the short-term
rolling counter for the month beginning at `cycleStart`.

### `data/cash-and-purchases.json`

```json
[
  {
    "id": "2026-12-01",
    "date": "2026-12-01",
    "title": "December 2026",
    "cashInflow": 10000,
    "items": [
      { "asset": "Example Fund", "ticker": "EXM", "class": "Equities", "shares": 25, "amount": 8000 }
    ],
    "notes": ""
  }
]
```

Holdings, cash reserve, and asset history are calculated from these records.
They do not drive the long-term rolling counter.

### `data/long-term-valuations.json`

Record the long-term account's total valuation on the first day of each
month. The latest valuation drives the long-term rolling counter at a 10%
annual rate until a newer valuation replaces it:

```json
[
  {
    "id": "2026-12-01",
    "date": "2026-12-01",
    "title": "December 2026",
    "valuation": 91250,
    "notes": ""
  }
]
```

### `data/financial-statements.json`

```json
{
  "shortTerm": [
    { "id": "2026-11", "date": "2026-11-30", "title": "November 2026", "content": "<p>Statement HTML.</p>" }
  ],
  "longTerm": []
}
```

`content` is trusted HTML written by the site owner/AI. Use `notes` for plain
text.
