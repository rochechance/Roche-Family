# Roche Family Trust

Static site. No WordPress, backend, form, or search. AI updates JSON in `data/`.

Pages: `#/`, `#/short-term`, `#/short-term/daily-log`,
`#/short-term/monthly-report`, `#/short-term/financial-statements`,
`#/long-term`, `#/long-term/equity-holdings`,
`#/long-term/cash-and-purchases`, `#/long-term/financial-statements`.

## Data

- `daily-log.json`: `[{id,date,title,dailyPnl,closingBalance,trades:[{time,symbol,period,pnl,chart}],notes}]`
- `monthly-reports.json`: `[{id,date,title,beginningPrincipal,monthlyPnl,transferredToLongTerm,retainedPrincipal,cycleStart,notes}]`. Latest `retainedPrincipal` rolls toward double by the next month.
- `cash-and-purchases.json`: `[{id,date,title,cashInflow,items:[{asset,ticker,class,shares,amount}],notes}]`. Drives holdings, cash reserve, and asset history.
- `long-term-valuations.json`: `[{id,date,title,valuation,notes}]`. Record total long-term valuation monthly; latest rolls at 10% annually.
- `financial-statements.json`: `{shortTerm:[{id,date,title,content,notes}],longTerm:[...]}`. `content` is trusted HTML; `notes` is plain text.
