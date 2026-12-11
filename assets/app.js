(function () {
  'use strict';

  var app = document.getElementById('app');
  var brand = document.getElementById('brand-title');
  var nav = document.getElementById('top-nav');
  var counterTimer = null;
  var state = { daily: [], monthly: [], cash: [], valuations: [], statements: { shortTerm: [], longTerm: [] } };

  function esc(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function num(value) {
    var n = Number(value);
    return Number.isFinite(n) ? n : null;
  }
  function money(value) {
    var n = num(value) || 0;
    return '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }
  function signedMoney(value) {
    var n = num(value) || 0;
    return (n < 0 ? '-$' : '+$') + Math.abs(n).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }
  function shares(value) {
    var n = num(value) || 0;
    return n.toLocaleString('en-US', { maximumFractionDigits: 4 });
  }
  function pnlClass(value) { return (num(value) || 0) >= 0 ? 'pnl-pos' : 'pnl-neg'; }
  function dateOf(record) { return record.date || record.cycleStart || ''; }
  function titleOf(record) { return record.title || dateOf(record); }
  function byDateDesc(a, b) { return String(dateOf(b)).localeCompare(String(dateOf(a))); }
  function byDateAsc(a, b) { return String(dateOf(a)).localeCompare(String(dateOf(b))); }
  function slug(record, index) {
    return encodeURIComponent(record.id || record.date || record.cycleStart || String(index));
  }
  function findRecord(records, id) {
    return records.find(function (record, index) { return slug(record, index) === id; });
  }
  function assetLabel(item) {
    if (item.asset && item.ticker) return item.asset + ' (' + item.ticker + ')';
    return item.asset || item.ticker || '—';
  }

  function setHeader(title, href, links) {
    brand.textContent = title;
    brand.href = href;
    document.title = title === 'Roche Family Trust' ? title : title + ' · Roche Family Trust';
    nav.innerHTML = (links || []).map(function (link) {
      return '<a href="' + esc(link.href) + '">' + esc(link.label) + '</a>';
    }).join('');
  }
  function stopCounter() {
    if (counterTimer) clearInterval(counterTimer);
    counterTimer = null;
  }
  function renderCounter(series) {
    stopCounter();
    app.className = 'center-stage';
    app.innerHTML = '<div class="counter-wrap"><div class="center-number" id="rolling-counter">$0.00</div></div>';
    var el = document.getElementById('rolling-counter');
    var formatter = new Intl.NumberFormat('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    function render() {
      var now = Date.now();
      var total = 0;
      var allStopped = true;
      series.forEach(function (item) {
        var rawProgress = Math.max(0, now - item.startMs) / item.periodMs;
        var progress = item.capProgress === false ? rawProgress : Math.min(1, rawProgress);
        if (rawProgress < 1) allStopped = false;
        total += item.base * Math.pow(Math.max(0.0001, 1 + item.returnPct / 100), progress);
      });
      el.textContent = '$' + formatter.format(total);
      if (allStopped) stopCounter();
    }
    render();
    counterTimer = setInterval(render, 100);
  }
  function renderPanel(html) {
    stopCounter();
    app.className = 'center-stage is-flow';
    app.innerHTML = html;
  }
  function emptyPanel(message) {
    return '<section class="panel"><p class="empty-state">' + esc(message) + '</p></section>';
  }
  function listPanel(records, baseRoute, emptyMessage, extra) {
    if (!records.length) return emptyPanel(emptyMessage);
    var items = records.slice().sort(byDateDesc).map(function (record) {
      var index = records.indexOf(record);
      var right = extra ? extra(record) : esc(dateOf(record));
      return '<li class="post-list-item"><a class="post-list-link" href="#/' + baseRoute + '/' + slug(record, index) + '">' +
        '<span class="post-list-title">' + esc(titleOf(record)) + '</span>' +
        '<span class="post-list-date">' + right + '</span></a></li>';
    }).join('');
    return '<section class="panel"><ul class="post-list">' + items + '</ul></section>';
  }
  function table(rows, head) {
    return '<div class="table-scroll"><table class="data-table">' +
      (head ? '<thead><tr>' + head + '</tr></thead>' : '') +
      '<tbody>' + rows + '</tbody></table></div>';
  }
  function detailShell(record, body) {
    return '<article class="panel"><div class="post-article-meta">' + esc(dateOf(record)) + '</div>' +
      '<h1 class="panel-heading">' + esc(titleOf(record)) + '</h1>' + body +
      (record.notes ? '<div class="post-article-body"><p>' + esc(record.notes) + '</p></div>' : '') +
      (record.content ? '<div class="post-article-body">' + record.content + '</div>' : '') + '</article>';
  }

  function aggregateHoldings() {
    var holdings = {};
    var cashHistory = [];
    var totalInflow = 0;
    var totalBought = 0;
    var records = state.cash.slice().sort(byDateAsc);
    records.forEach(function (record) {
      var inflow = num(record.cashInflow) || 0;
      var deployed = 0;
      totalInflow += inflow;
      (record.items || []).forEach(function (item) {
        var ticker = String(item.ticker || '').trim().toUpperCase();
        var asset = String(item.asset || '').trim();
        if (!ticker && !asset) return;
        var key = ticker || asset.toUpperCase();
        var amount = num(item.amount) || 0;
        var qty = num(item.shares) || 0;
        deployed += amount;
        totalBought += amount;
        if (!holdings[key]) {
          holdings[key] = { key: key, asset: asset || key, ticker: ticker || '—', class: item.class || 'Equities', shares: 0, value: 0, history: [] };
        }
        if (asset) holdings[key].asset = asset;
        if (item.class) holdings[key].class = item.class;
        holdings[key].shares += qty;
        holdings[key].value += amount;
        holdings[key].history.push({ date: dateOf(record), record: record, shares: qty, amount: amount });
      });
      if (inflow !== 0 || deployed !== 0) {
        cashHistory.push({ date: dateOf(record), record: record, inflow: inflow, deployed: deployed, netCash: inflow - deployed });
      }
    });
    Object.keys(holdings).forEach(function (key) {
      if (Math.abs(holdings[key].shares) < 0.00001 && Math.abs(holdings[key].value) < 0.01) delete holdings[key];
    });
    var cashReserve = Math.max(0, totalInflow - totalBought);
    var cashDeficit = Math.max(0, totalBought - totalInflow);
    return {
      holdings: Object.values(holdings).sort(function (a, b) { return b.value - a.value; }),
      holdingsByKey: holdings,
      cashHistory: cashHistory.reverse(),
      cashReserve: cashReserve,
      cashDeficit: cashDeficit,
      totalEquity: totalBought + cashReserve
    };
  }

  function shortSeries() {
    var reports = state.monthly.slice().sort(function (a, b) {
      return String(b.cycleStart || b.date || '').localeCompare(String(a.cycleStart || a.date || ''));
    });
    var latest = reports.find(function (report) { return num(report.retainedPrincipal) !== null; });
    var startDate = latest ? (latest.cycleStart || latest.date) : new Date().toISOString().slice(0, 8) + '01';
    var start = new Date(startDate + 'T00:00:00Z');
    var end = new Date(Date.UTC(start.getUTCFullYear(), start.getUTCMonth() + 1, 1));
    return [{
      base: latest ? num(latest.retainedPrincipal) || 0 : 0,
      startMs: start.getTime(),
      periodMs: Math.max(86400000, end.getTime() - start.getTime()),
      returnPct: 100
    }];
  }
  function longSeries() {
    var valuations = state.valuations.slice().sort(byDateDesc);
    var latest = valuations.find(function (record) { return num(record.valuation) !== null; });
    var startDate = latest ? dateOf(latest) : new Date().toISOString().slice(0, 8) + '01';
    return [{
      base: latest ? num(latest.valuation) || 0 : 0,
      startMs: new Date(startDate + 'T00:00:00Z').getTime(),
      periodMs: 365 * 86400000,
      returnPct: 10,
      capProgress: false
    }];
  }

  function dailyDetail(record) {
    var rows = '';
    var trades = record.trades || [];
    if (trades.length) rows += '<tr><td>Trades</td><td class="num">' + trades.length + '</td></tr>';
    if (num(record.dailyPnl) !== null) rows += '<tr><td>Realized P&amp;L</td><td class="num ' + pnlClass(record.dailyPnl) + '">' + signedMoney(record.dailyPnl) + '</td></tr>';
    if (num(record.closingBalance) !== null) rows += '<tr><td>Closing Balance</td><td class="num">' + money(record.closingBalance) + '</td></tr>';
    var body = rows ? '<div class="post-article-body">' + table(rows) + '</div>' : '';
    if (trades.length) {
      var hasChart = trades.some(function (trade) { return trade.chart; });
      var tradeRows = trades.map(function (trade, index) {
        var main = '<tr><td>' + esc(trade.symbol || '—') + '</td><td>' + esc(trade.note || '') + '</td>' +
          '<td class="num ' + pnlClass(trade.pnl) + '">' + signedMoney(trade.pnl) + '</td>' +
          (hasChart ? '<td class="num">' + (trade.chart ? '<button type="button" class="chart-toggle-btn" data-chart-target="trade-chart-' + index + '" aria-expanded="false">View</button>' : '—') + '</td>' : '') + '</tr>';
        if (trade.chart) {
          main += '<tr id="trade-chart-' + index + '" class="chart-preview-row" hidden><td colspan="4"><img class="trade-chart-img" src="' + esc(trade.chart) + '" loading="lazy" alt="' + esc((trade.symbol || '') + ' Chart') + '"></td></tr>';
        }
        return main;
      }).join('');
      body += '<div class="post-article-body">' + table(tradeRows,
        '<th>Symbol</th><th>Note</th><th class="num">P&amp;L</th>' + (hasChart ? '<th class="num">Chart</th>' : '')) + '</div>';
    }
    return detailShell(record, body);
  }
  function monthlyDetail(record) {
    var rows = '';
    if (num(record.beginningPrincipal) !== null) rows += '<tr><td>Beginning</td><td class="num">' + money(record.beginningPrincipal) + '</td></tr>';
    if (num(record.monthlyPnl) !== null) rows += '<tr><td>Monthly P&amp;L</td><td class="num ' + pnlClass(record.monthlyPnl) + '">' + signedMoney(record.monthlyPnl) + '</td></tr>';
    if (num(record.beginningPrincipal) > 0 && num(record.monthlyPnl) !== null) {
      var ret = record.monthlyPnl / record.beginningPrincipal * 100;
      rows += '<tr><td>Net Return</td><td class="num ' + pnlClass(ret) + '">' + (ret >= 0 ? '+' : '') + ret.toFixed(2) + '%</td></tr>';
    }
    if (num(record.transferredToLongTerm) > 0) rows += '<tr><td>Transferred to Long-Term</td><td class="num pnl-neg">-' + money(record.transferredToLongTerm) + '</td></tr>';
    if (num(record.retainedPrincipal) !== null) rows += '<tr class="total-row"><td>Retained Principal</td><td class="num">' + money(record.retainedPrincipal) + '</td></tr>';
    if (record.cycleStart) rows += '<tr><td>Start</td><td class="num">' + esc(record.cycleStart) + '</td></tr>';
    return detailShell(record, rows ? '<div class="post-article-body">' + table(rows) + '</div>' : '');
  }
  function cashDetail(record) {
    var itemRows = (record.items || []).map(function (item) {
      return '<tr><td>' + esc(assetLabel(item)) + '</td>' +
        '<td class="num">' + shares(item.shares) + '</td><td class="num">' + money(item.amount) + '</td></tr>';
    }).join('');
    var body = itemRows
      ? '<div class="post-article-body">' + table(itemRows,
        '<th>Asset</th><th class="num">Shares</th><th class="num">Amount</th>') + '</div>'
      : '';
    return detailShell(record, body);
  }
  function statementDetail(record) {
    return detailShell(record, '');
  }

  function equityPage(assetKey) {
    var agg = aggregateHoldings();
    if (assetKey === 'USD') {
      setHeader('Long-Term Cash Reserve', '#/long-term/equity-holdings', []);
      var cashRows = agg.cashHistory.length ? agg.cashHistory.map(function (entry) {
        var index = state.cash.indexOf(entry.record);
        return '<tr><td>' + esc(entry.date) + '</td><td><a class="row-link" href="#/long-term/cash-and-purchases/' + slug(entry.record, index) + '">' + esc(titleOf(entry.record)) + '</a></td>' +
          '<td class="num">' + money(entry.inflow) + '</td><td class="num">' + money(entry.deployed) + '</td><td class="num">' + money(entry.netCash) + '</td></tr>';
      }).join('') : '<tr><td colspan="5" class="empty-state">No cash records yet.</td></tr>';
      cashRows += '<tr class="total-row"><td>Current Reserve</td><td></td><td></td><td></td><td class="num">' + money(agg.cashReserve) + '</td></tr>';
      renderPanel('<section class="panel">' + table(cashRows,
        '<th>Date</th><th>Record</th><th class="num">Inflow</th><th class="num">Bought</th><th class="num">Net Cash</th>') + '</section>');
      return;
    }
    if (assetKey && agg.holdingsByKey[assetKey]) {
      var selected = agg.holdingsByKey[assetKey];
      setHeader(assetKey + ' History', '#/long-term/equity-holdings', []);
      var historyRows = selected.history.slice().reverse().map(function (entry) {
        var index = state.cash.indexOf(entry.record);
        return '<tr><td>' + esc(entry.date) + '</td><td><a class="row-link" href="#/long-term/cash-and-purchases/' + slug(entry.record, index) + '">' + esc(titleOf(entry.record)) + '</a></td>' +
          '<td class="num">' + shares(entry.shares) + '</td><td class="num">' + money(entry.amount) + '</td></tr>';
      }).join('');
      historyRows += '<tr class="total-row"><td>Total Holding</td><td></td><td class="num">' + shares(selected.shares) + '</td><td class="num">' + money(selected.value) + '</td></tr>';
      renderPanel('<section class="panel">' + table(historyRows,
        '<th>Date</th><th>Record</th><th class="num">Shares</th><th class="num">Amount</th>') + '</section>');
      return;
    }
    setHeader('Equity Holdings', '#/long-term', [{label:'Equity Holdings',href:'#/long-term/equity-holdings'},{label:'Cash & Purchases',href:'#/long-term/cash-and-purchases'},{label:'Financial Statements',href:'#/long-term/financial-statements'}]);
    var rows = agg.holdings.map(function (holding) {
      var pct = agg.totalEquity > 0 ? holding.value / agg.totalEquity * 100 : 0;
      var avg = holding.shares > 0 ? money(holding.value / holding.shares) : '—';
      return '<tr><td><a class="row-link" href="#/long-term/equity-holdings/' + encodeURIComponent(holding.key) + '">' + esc(assetLabel(holding)) + '</a></td>' +
        '<td>' + esc(holding.class) + '</td><td class="num">' + shares(holding.shares) + '</td><td class="num">' + avg + '</td>' +
        '<td class="num">' + pct.toFixed(2) + '%</td><td class="num">' + money(holding.value) + '</td></tr>';
    }).join('');
    if (agg.cashReserve > 0 || agg.cashDeficit > 0) {
      var cashPct = agg.totalEquity > 0 ? agg.cashReserve / agg.totalEquity * 100 : 0;
      rows += '<tr><td><a class="row-link" href="#/long-term/equity-holdings/USD">Long-Term Cash Reserve</a>' +
        (agg.cashDeficit > 0 ? '<span class="deficit-note">Unrecorded cash inflow: ' + money(agg.cashDeficit) + '</span>' : '') + '</td>' +
        '<td>Cash &amp; Equivalents</td><td class="num">—</td><td class="num">—</td><td class="num">' + cashPct.toFixed(2) + '%</td><td class="num">' + money(agg.cashReserve) + '</td></tr>';
    }
    rows += '<tr class="total-row"><td>Total Net Equity</td><td></td><td></td><td></td><td class="num">100.00%</td><td class="num">' + money(agg.totalEquity) + '</td></tr>';
    renderPanel('<section class="panel">' + table(rows,
      '<th>Asset</th><th>Class</th><th class="num">Shares</th><th class="num">Avg Cost</th><th class="num">Allocation</th><th class="num">Book Value</th>') + '</section>');
  }

  function route() {
    var parts = location.hash.replace(/^#\/?/, '').split('/').filter(Boolean).map(decodeURIComponent);
    var section = parts[0] || '';
    var page = parts[1] || '';
    var id = parts[2] || '';

    if (!section) {
      setHeader('Roche Family Trust', '#/', [
        { label: 'Short-Term Investment', href: '#/short-term' },
        { label: 'Long-Term Investment', href: '#/long-term' }
      ]);
      renderCounter(shortSeries().concat(longSeries()));
      return;
    }
    if (section === 'short-term' && !page) {
      setHeader('Short-Term Investment', '#/', [
        { label: 'Daily Log', href: '#/short-term/daily-log' },
        { label: 'Monthly Report', href: '#/short-term/monthly-report' },
        { label: 'Financial Statements', href: '#/short-term/financial-statements' }
      ]);
      renderCounter(shortSeries());
      return;
    }
    if (section === 'long-term' && !page) {
      setHeader('Long-Term Investment', '#/', [
        { label: 'Equity Holdings', href: '#/long-term/equity-holdings' },
        { label: 'Cash & Purchases', href: '#/long-term/cash-and-purchases' },
        { label: 'Financial Statements', href: '#/long-term/financial-statements' }
      ]);
      renderCounter(longSeries());
      return;
    }
    if (section === 'short-term' && page === 'daily-log') {
      if (id) {
        var daily = findRecord(state.daily, id);
        setHeader('Daily Log', '#/short-term/daily-log', []);
        renderPanel(daily ? dailyDetail(daily) : emptyPanel('The requested page could not be found.'));
      } else {
        setHeader('Daily Log', '#/short-term', [{label:'Daily Log',href:'#/short-term/daily-log'},{label:'Monthly Report',href:'#/short-term/monthly-report'},{label:'Financial Statements',href:'#/short-term/financial-statements'}]);
        var dailyRows = state.daily.slice().sort(byDateDesc).map(function (record) {
          var trades = (record.trades || []).map(function (t) {
            return esc(t.symbol || '—') + (t.note ? ' ' + esc(t.note) : '') +
              ' <span class="' + pnlClass(t.pnl) + '">' + signedMoney(t.pnl) + '</span>';
          }).join('<br>');
          return '<tr><td>' + esc(dateOf(record)) + '</td><td>' + (trades || '—') + '</td>' +
            '<td class="num ' + pnlClass(record.dailyPnl) + '">' + signedMoney(record.dailyPnl) + '</td>' +
            '<td class="num">' + (num(record.closingBalance) !== null ? money(record.closingBalance) : '—') + '</td></tr>';
        }).join('');
        renderPanel(dailyRows
          ? '<section class="panel">' + table(dailyRows, '<th>Date</th><th>Trades</th><th class="num">Daily P&amp;L</th><th class="num">Closing Balance</th>') + '</section>'
          : emptyPanel('No records yet.'));
      }
      return;
    }
    if (section === 'short-term' && page === 'monthly-report') {
      if (id) {
        var monthly = findRecord(state.monthly, id);
        setHeader('Monthly Report', '#/short-term/monthly-report', []);
        renderPanel(monthly ? monthlyDetail(monthly) : emptyPanel('The requested page could not be found.'));
      } else {
        setHeader('Monthly Report', '#/short-term', [{label:'Daily Log',href:'#/short-term/daily-log'},{label:'Monthly Report',href:'#/short-term/monthly-report'},{label:'Financial Statements',href:'#/short-term/financial-statements'}]);
        var monthlyRows = state.monthly.slice().sort(byDateDesc).map(function (r) {
          var ret = num(r.beginningPrincipal) > 0 && num(r.monthlyPnl) !== null
            ? '<tr><td>Net Return</td><td class="num ' + pnlClass(r.monthlyPnl) + '">' + (r.monthlyPnl >= 0 ? '+' : '') + (r.monthlyPnl / r.beginningPrincipal * 100).toFixed(2) + '%</td></tr>' : '';
          return '<tr class="stmt-head"><td colspan="2">' + esc(titleOf(r)) + '</td></tr>' +
            '<tr><td>Beginning Principal</td><td class="num">' + money(r.beginningPrincipal) + '</td></tr>' +
            '<tr><td>Monthly P&amp;L</td><td class="num ' + pnlClass(r.monthlyPnl) + '">' + signedMoney(r.monthlyPnl) + '</td></tr>' + ret +
            '<tr><td>Transferred to Long-Term</td><td class="num pnl-neg">-' + money(r.transferredToLongTerm) + '</td></tr>' +
            '<tr class="total-row"><td>Retained Principal</td><td class="num">' + money(r.retainedPrincipal) + '</td></tr>';
        }).join('');
        renderPanel(monthlyRows ? '<section class="panel">' + table(monthlyRows) + '</section>' : emptyPanel('No records yet.'));
      }
      return;
    }
    if (section === 'long-term' && page === 'cash-and-purchases') {
      if (id) {
        var cash = findRecord(state.cash, id);
        setHeader('Cash & Purchases', '#/long-term/cash-and-purchases', []);
        renderPanel(cash ? cashDetail(cash) : emptyPanel('The requested page could not be found.'));
      } else {
        setHeader('Cash & Purchases', '#/long-term', [{label:'Equity Holdings',href:'#/long-term/equity-holdings'},{label:'Cash & Purchases',href:'#/long-term/cash-and-purchases'},{label:'Financial Statements',href:'#/long-term/financial-statements'}]);
        var cashBal = 0;
        var totalDebit = 0;
        var totalCredit = 0;
        var journal = ['<tr><td></td><td>Opening Balance</td><td class="num"></td><td class="num"></td><td class="num">' + money(0) + '</td></tr>'];
        state.cash.slice().sort(function(a,b){return String(dateOf(a)).localeCompare(String(dateOf(b)));}).forEach(function (record) {
          if (num(record.cashInflow)) { cashBal += num(record.cashInflow); totalDebit += num(record.cashInflow);
            journal.push('<tr><td>'+esc(dateOf(record))+'</td><td>Cash Inflow</td><td class="num pnl-pos">'+money(record.cashInflow)+'</td><td class="num"></td><td class="num">'+money(cashBal)+'</td></tr>'); }
          (record.items || []).forEach(function (item) { cashBal -= num(item.amount)||0; totalCredit += num(item.amount)||0;
            journal.push('<tr><td>'+esc(dateOf(record))+'</td><td>'+esc(assetLabel(item))+' &times; '+shares(item.shares)+'</td><td class="num"></td><td class="num pnl-neg">'+money(item.amount)+'</td><td class="num">'+money(cashBal)+'</td></tr>'); });
        });
        journal.push('<tr class="total-row"><td></td><td>Total</td><td class="num">' + money(totalDebit) + '</td><td class="num">' + money(totalCredit) + '</td><td class="num">' + money(cashBal) + '</td></tr>');
        var cashRows = journal.join('');
        renderPanel(cashRows
          ? '<section class="panel">' + table(cashRows,'<th>Date</th><th>Description</th><th class="num">Debit</th><th class="num">Credit</th><th class="num">Balance</th>') + '</section>'
          : emptyPanel('No posts published in this category yet.'));
      }
      return;
    }
    if (page === 'financial-statements' && (section === 'short-term' || section === 'long-term')) {
      setHeader((section === 'short-term' ? 'Short-Term' : 'Long-Term') + ' Financial Statements', '#/' + section, section === 'short-term' ? [{label:'Daily Log',href:'#/short-term/daily-log'},{label:'Monthly Report',href:'#/short-term/monthly-report'},{label:'Financial Statements',href:'#/short-term/financial-statements'}] : [{label:'Equity Holdings',href:'#/long-term/equity-holdings'},{label:'Cash & Purchases',href:'#/long-term/cash-and-purchases'},{label:'Financial Statements',href:'#/long-term/financial-statements'}]);
      var sRows = '';
      function head(t){return '<tr class="stmt-head"><td colspan="2">'+t+'</td></tr>';}
      function line(label,val,cls){return '<tr><td>'+label+'</td><td class="num '+(cls||'')+'">'+val+'</td></tr>';}
      if (section === 'short-term') {
        sRows = state.monthly.slice().sort(byDateDesc).flatMap(function (r) {
          var ending=(num(r.beginningPrincipal)||0)+(num(r.monthlyPnl)||0);
          return [head(esc(titleOf(r))),
            head('Statement of Income'),
            line('Realized Trading Gains / (Losses)',signedMoney(r.monthlyPnl),pnlClass(r.monthlyPnl)),
            '<tr class="total-row"><td>Net Profit / (Loss)</td><td class="num '+pnlClass(r.monthlyPnl)+'">'+signedMoney(r.monthlyPnl)+'</td></tr>',
            head('Statement of Changes in Equity'),
            line('Beginning Principal',money(r.beginningPrincipal)),
            line('Add: Net Profit / (Loss)',signedMoney(r.monthlyPnl),pnlClass(r.monthlyPnl)),
            line('Less: Transferred to Long-Term','-'+money(r.transferredToLongTerm),'pnl-neg'),
            '<tr class="total-row"><td>Ending Principal (Retained)</td><td class="num">'+money(r.retainedPrincipal)+'</td></tr>'];
        }).join('');
      } else {
        var months = {};
        state.cash.forEach(function (r) {
          var key = String(dateOf(r)).slice(0, 7);
          months[key] = months[key] || { date: dateOf(r), title:titleOf(r), inflow: 0, bought: 0, valuation: null };
          months[key].inflow += num(r.cashInflow) || 0;
          months[key].bought += (r.items || []).reduce(function (s, i) { return s + (num(i.amount) || 0); }, 0);
        });
        state.valuations.forEach(function (x) {
          var key = String(dateOf(x)).slice(0, 7);
          months[key] = months[key] || { date: dateOf(x), title:titleOf(x), inflow: 0, bought: 0, valuation: null };
          months[key].valuation = x.valuation;
        });
        var balance = 0, cost = 0, contrib = 0, prevUnreal = 0;
        sRows = Object.keys(months).sort().map(function (key) {
          var m = months[key];
          balance += m.inflow - m.bought; cost += m.bought; contrib += m.inflow;
          m.balance = balance; m.cost = cost; m.contrib = contrib;
          m.unreal = num(m.valuation) !== null ? num(m.valuation) - balance - cost : null;
          m.unrealChange = m.unreal !== null ? m.unreal - prevUnreal : null;
          if (m.unreal !== null) prevUnreal = m.unreal;
          return m;
        }).reverse().flatMap(function (m) {
          var rows=[head(esc(m.title)),head('Balance Sheet — Assets'),
            line('Cash and Cash Equivalents',money(m.balance)),
            line('Investments, at Cost',money(m.cost))];
          if (num(m.valuation) !== null) {
            var unreal = num(m.valuation) - m.balance - m.cost;
            rows.push(line('Unrealized Appreciation / (Depreciation)',signedMoney(unreal),pnlClass(unreal)));
            rows.push('<tr class="total-row"><td>Total Assets</td><td class="num">'+money(m.valuation)+'</td></tr>');
          }
          rows.push(head('Balance Sheet — Liabilities and Equity'));
          rows.push(line('Total Liabilities',money(0)));
          rows.push(head('Equity'));
          rows.push(line('Capital Contributions (Cumulative)',money(m.contrib)));
          if (num(m.valuation) !== null) rows.push(line('Retained Earnings / Unrealized Gain',signedMoney(num(m.valuation)-m.contrib),pnlClass(num(m.valuation)-m.contrib)));
          if (num(m.valuation) !== null) rows.push('<tr class="total-row"><td>Total Liabilities and Equity</td><td class="num">'+money(m.valuation)+'</td></tr>');
          rows.push(head('Statement of Income'));
          rows.push(line('Dividends and Interest',money(0)));
          rows.push(line('Realized Gains / (Losses)',money(0)));
          if (m.unrealChange !== null) rows.push(line('Unrealized Gains / (Losses)',signedMoney(m.unrealChange),pnlClass(m.unrealChange)));
          rows.push(head('Statement of Cash Flows'));
          rows.push(line('Cash, Beginning of Period',money(m.balance - m.inflow + m.bought)));
          if (m.inflow) rows.push(line('Financing: Capital Contributions','+'+money(m.inflow),'pnl-pos'));
          if (m.bought) rows.push(line('Investing: Purchases of Investments','-'+money(m.bought),'pnl-neg'));
          rows.push(line('Net Increase / (Decrease) in Cash',signedMoney(m.inflow - m.bought),pnlClass(m.inflow - m.bought)));
          rows.push('<tr class="total-row"><td>Cash, End of Period</td><td class="num">'+money(m.balance)+'</td></tr>');
          return rows;
        }).join('');
      }
      renderPanel(sRows ? '<section class="panel">' + table(sRows) + '<p class="empty-state">All amounts in USD. Valuations are month-end snapshots; the rolling homepage figure is an estimate between statements. Cost basis: FIFO.</p></section>' : emptyPanel('No records yet.'));
      return;
    }
    if (section === 'long-term' && page === 'equity-holdings') {
      equityPage(id);
      return;
    }
    setHeader('Not Found', '#/', []);
    renderPanel('<section class="panel"><h1 class="panel-heading">404</h1><p class="empty-state">The requested page could not be found.</p></section>');
  }

  document.addEventListener('click', function (event) {
    var btn = event.target && event.target.closest ? event.target.closest('.chart-toggle-btn') : null;
    if (!btn) return;
    var row = document.getElementById(btn.getAttribute('data-chart-target'));
    if (!row) return;
    var show = row.hasAttribute('hidden');
    if (show) row.removeAttribute('hidden'); else row.setAttribute('hidden', '');
    btn.textContent = show ? 'Hide' : 'View';
    btn.setAttribute('aria-expanded', show ? 'true' : 'false');
  });
  window.addEventListener('hashchange', route);

  function loadJson(path, fallback) {
    return fetch(path, { cache: 'no-cache' }).then(function (response) {
      if (!response.ok) throw new Error(path);
      return response.json();
    }).catch(function () { return fallback; });
  }
  Promise.all([
    loadJson('data/daily-log.json', []),
    loadJson('data/monthly-reports.json', []),
    loadJson('data/cash-and-purchases.json', []),
    loadJson('data/long-term-valuations.json', []),
    loadJson('data/financial-statements.json', { shortTerm: [], longTerm: [] })
  ]).then(function (values) {
    state.daily = Array.isArray(values[0]) ? values[0] : [];
    state.monthly = Array.isArray(values[1]) ? values[1] : [];
    state.cash = Array.isArray(values[2]) ? values[2] : [];
    state.valuations = Array.isArray(values[3]) ? values[3] : [];
    state.statements = values[4] || { shortTerm: [], longTerm: [] };
    route();
  });
})();
