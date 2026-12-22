(()=>{const $=id=>document.getElementById(id),app=$('app'),br=$('bt'),nav=$('tn');
let timer,S={daily:[],monthly:[],cash:[],valuations:[]};
const es2=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const n=v=>Number.isFinite(+v)?+v:null;const fmt=v=>(n(v)||0).toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2});
const mo=v=>'$'+fmt(v),sg2=v=>((n(v)||0)<0?'-$':'+$')+fmt(Math.abs(n(v)||0));
const sh2=v=>(n(v)||0).toLocaleString('en-US',{maximumFractionDigits:4});const pc=v=>(n(v)||0)>=0?'pp':'pn';
const dO=r=>r.date||r.cycleStart||'',tO=r=>r.title||dO(r);
const desc=(a,b)=>String(dO(b)).localeCompare(String(dO(a))),asc=(a,b)=>-desc(a,b);
const sg=(r,i)=>encodeURIComponent(r.id||r.date||r.cycleStart||i);const fd=(rs,id)=>rs.find((r,i)=>sg(r,i)===id);
const lb=i=>i.asset&&i.ticker?`${i.asset} (${i.ticker})`:i.asset||i.ticker||'—';
const SHORT=[['Capital Activity','#/short-term/daily-log'],['Monthly Report','#/short-term/monthly-report'],['Financial Statements','#/short-term/financial-statements']];
const LONG=[['Equity Holdings','#/long-term/equity-holdings'],['Cash & Purchases','#/long-term/cash-and-purchases'],['Financial Statements','#/long-term/financial-statements']];
const N=v=>[v,'n'],NP=(v,c)=>[v,'n '+c];
const tr=(cells,rc='')=>`<tr${rc ? ` class="${rc}"` : ''}>${cells.map(c => Array.isArray(c) ? `<td class="${c[1]}">${c[0]}</td>` : `<td>${c}</td>`).join('')}</tr>`;
const row2=(l,v,cls='n',rc='')=>tr([l,[v,cls]],rc);function hd(ti,href,lk=[]){br.innerHTML=es2(ti).replace(/&amp;/g,'<span class="ba">&amp;</span>');
br.href=href;document.title=ti==='Chance Roche & Family'?'Roche Family Trust':ti+' · Roche Family Trust';
nav.innerHTML=lk.map(([l,h])=>`<a href="${es2(h)}">${es2(l)}</a>`).join('');}
const stop=()=>{clearInterval(timer);timer=null;};
function ct2(series){stop();app.className='cs';
app.innerHTML='<div class="cw"><div class="cn" id="rc">$0.00</div></div>';const el=$('rc');const render=()=>{let total=0,done=true;
for(const i of series){const raw=Math.max(0,Date.now()-i.sM)/i.pM;if(raw<1)done=false;
total+=i.base*Math.pow(Math.max(0.0001,1+i.rP/100),i.cap===false?raw:Math.min(1,raw));}
el.textContent='$'+total.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2});if(done)stop();};
render();timer=setInterval(render,100);}
const p=h=>{stop();app.className='cs f';app.innerHTML=h;};
const sec=h=>`<section class="p">${h}</section>`;const em=m=>sec(`<p class="es">${es2(m)}</p>`);
const tbl=(rows,head='')=>`<div class="tw"><table class="dt">${head ? `<thead><tr>${head}</tr></thead>` : ''}<tbody>${rows}</tbody></table></div>`;
const th=(...cs)=>cs.map(c=>c[0]==='!'?`<th class="n">${c.slice(1)}</th>`:`<th>${c}</th>`).join('');
const bodyTbl=(rows,head)=>rows?`<div class="ab">${tbl(rows, head)}</div>`:'';
const dt2=(r,body)=>`<article class="p"><div class="am">${es2(dO(r))}</div><h1 class="ph">${es2(tO(r))}</h1>${body}`+(r.notes?`<div class="ab"><p>${es2(r.notes)}</p></div>`:'')+(r.content?`<div class="ab">${r.content}</div>`:'')+'</article>';
function ag(){const hs={},cH=[];let iT=0,bT=0;for(const r of[...S.cash].sort(asc)){const inf=n(r.cashInflow)||0;
let dep=0;iT+=inf;for(const i of r.items||[]){const tk=String(i.ticker||'').trim().toUpperCase(),as=String(i.asset||'').trim();
if(!tk&&!as)continue;const key=tk||as.toUpperCase(),amt=n(i.amount)||0,qty=n(i.shares)||0;
dep+=amt;bT+=amt;const h=hs[key]??={key,asset:as||key,ticker:tk||'—',sh2:0,v:0,hist:[]};
if(as)h.asset=as;h.sh2+=qty;h.v+=amt;h.hist.push({date:dO(r),r:r,sh2:qty,amt});}
if(inf||dep)cH.push({date:dO(r),r:r,inf,dep,netCash:inf-dep});}
const cR=Math.max(0,iT-bT);return{hs:Object.values(hs).sort((a,b)=>b.v-a.v),byKey:hs,cH:cH.reverse(),cR,cD:Math.max(0,bT-iT),tE:bT+cR};}
const month1=()=>new Date().toISOString().slice(0,8)+'01';function ss(){const la=[...S.monthly].sort((a,b)=>String(b.cycleStart||b.date||'').localeCompare(String(a.cycleStart||a.date||''))).find(r=>n(r.retainedPrincipal)!==null);
const start=new Date((la?la.cycleStart||la.date:month1())+'T00:00:00Z');
return[{base:la?n(la.retainedPrincipal)||0:0,sM:start.getTime(),pM:Math.max(864e5,Date.UTC(start.getUTCFullYear(),start.getUTCMonth()+1,1)-start.getTime()),rP:100}];}
function ls(){const la=[...S.valuations].sort(desc).find(r=>n(r.valuation)!==null);return[{base:la?n(la.valuation)||0:0,sM:new Date((la?dO(la):month1())+'T00:00:00Z').getTime(),pM:365*864e5,rP:10,cap:false}];}
function dd(r){const trades=r.trades||[];let rows='';if(trades.length)rows+=row2('Trades',trades.length);
if(n(r.dailyPnl)!==null)rows+=row2('Realized P&amp;L',sg2(r.dailyPnl),'n '+pc(r.dailyPnl));
if(n(r.closingBalance)!==null)rows+=row2('Closing Balance',mo(r.closingBalance));let body=bodyTbl(rows);if(trades.length){const hc=trades.some(t=>t.chart);
body+=bodyTbl(trades.map((t,i)=>tr([es2(t.symbol||'—'),es2(t.note||''),NP(sg2(t.pnl),pc(t.pnl)),...(hc?[N(t.chart?`<button type="button" class="ct" data-chart-target="tc-${i}" aria-expanded="false">View</button>`:'—')]:[])])+(t.chart?`<tr id="tc-${i}" class="cp" hidden><td colspan="4"><img class="ci" src="${es2(t.chart)}" loading="lazy" alt="${es2((t.symbol || '') + ' Chart')}"></td></tr>`:'')).join(''),th('Symbol','Note','!P&amp;L',...(hc?['!Chart']:[])));}
return dt2(r,body);}
function md(r){let rows='';if(n(r.beginningPrincipal)!==null)rows+=row2('Beginning',mo(r.beginningPrincipal));
if(n(r.monthlyPnl)!==null)rows+=row2('Monthly P&amp;L',sg2(r.monthlyPnl),'n '+pc(r.monthlyPnl));
if(n(r.beginningPrincipal)>0&&n(r.monthlyPnl)!==null){const ret=r.monthlyPnl/r.beginningPrincipal*100;
rows+=row2('Net Return',(ret>=0?'+':'')+ret.toFixed(2)+'%','n '+pc(ret));}
if(n(r.transferredToLongTerm)>0)rows+=row2('Transferred to Long-Term','-'+mo(r.transferredToLongTerm),'n pn');
if(n(r.retainedPrincipal)!==null)rows+=row2('Retained Principal',mo(r.retainedPrincipal),'n','tt');
if(r.cycleStart)rows+=row2('Start',es2(r.cycleStart));return dt2(r,bodyTbl(rows));}
const cd=r=>dt2(r,bodyTbl((r.items||[]).filter(i=>n(i.amount)||n(i.shares)).map(i=>tr([es2(lb(i)),N(sh2(i.shares)),N(mo(i.amount))])).join(''),th('Asset','!Shares','!Amount')));
function ep(key){const a=ag(),link=(rt,text)=>`<a class="rl" href="${rt}">${text}</a>`;
const recLink=r=>link('#/long-term/cash-and-purchases/'+sg(r,S.cash.indexOf(r)),es2(tO(r)));if(key==='USD'||(key&&a.byKey[key])){const usd=key==='USD',sel=a.byKey[key];
hd(usd?'Long-Term Cash Reserve':key+' History','#/long-term/equity-holdings');const rows=usd?(a.cH.length?a.cH.map(e=>tr([es2(e.date),recLink(e.r),N(mo(e.inf)),N(mo(e.dep)),N(mo(e.netCash))])).join(''):'<tr><td colspan="5" class="es">No cash records yet.</td></tr>')+tr(['Current Reserve','','','',N(mo(a.cR))],'tt'):[...sel.hist].reverse().map(e=>tr([es2(e.date),recLink(e.r),N(sh2(e.sh2)),N(mo(e.amt))])).join('')+tr(['Total Holding','',N(sh2(sel.sh2)),N(mo(sel.v))],'tt');
p(sec(tbl(rows,usd?th('Date','Record','!Inflow','!Bought','!Net Cash'):th('Date','Record','!Shares','!Amount'))));return;}
hd('Equity Holdings','#/long-term',LONG);
const mv=h=>{const px=n(S.prices[h.key]);return px>0?h.sh2*px:h.v;};
const tot=a.hs.reduce((s,h)=>s+mv(h),0)+a.cR;
const pct=v=>(tot>0?v/tot*100:0).toFixed(2)+'%';
let rows=a.hs.map(h=>{const px=n(S.prices[h.key]);return tr([link('#/long-term/equity-holdings/'+encodeURIComponent(h.key),es2(lb(h))),N(sh2(h.sh2)),N(px>0?mo(px):'—'),N(pct(mv(h))),N(mo(mv(h)))]);}).join('');
if(a.cR>0||a.cD>0)
rows+=tr([link('#/long-term/equity-holdings/USD','Long-Term Cash Reserve')+(a.cD>0?`<span class="dn">Unrecorded cash inf: ${mo(a.cD)}</span>`:''),N('—'),N('—'),N(pct(a.cR)),N(mo(a.cR))]);
rows+=tr(['Total Net Equity','','',N('100.00%'),N(mo(tot))],'tt');
p(sec(tbl(rows,th('Asset','!Shares','!Price','!Allocation','!Market Value'))));}
function stmt(se){const head=t=>`<tr class="sh"><td colspan="2">${t}</td></tr>`;
const line=(l,v,cls='')=>row2(l,v,'n '+cls),total=(l,v,cls='')=>row2(l,v,'n '+cls,'tt');
if(se==='short-term')return[...S.monthly].sort(desc).flatMap(r=>[head(es2(tO(r))),head('Statement of Income'),line('Realized Trading Gains / (Losses)',sg2(r.monthlyPnl),pc(r.monthlyPnl)),total('Net Profit / (Loss)',sg2(r.monthlyPnl),pc(r.monthlyPnl)),head('Statement of Changes in Equity'),line('Beginning Principal',mo(r.beginningPrincipal)),line('Add: Net Profit / (Loss)',sg2(r.monthlyPnl),pc(r.monthlyPnl)),line('Less: Transferred to Long-Term','-'+mo(r.transferredToLongTerm),'pn'),total('Ending Principal (Retained)',mo(r.retainedPrincipal))]).join('');
const ms={};
const month=r=>ms[String(dO(r)).slice(0,7)]??={ti:tO(r),inf:0,bought:0,valuation:null};
for(const r of S.cash){const m=month(r);m.inf+=n(r.cashInflow)||0;m.bought+=(r.items||[]).reduce((s,i)=>s+(n(i.amount)||0),0);}
for(const x of S.valuations)month(x).valuation=x.valuation;let bal=0,cost=0,con=0,pu=0;return Object.keys(ms).sort().map(k=>{const m=ms[k];
bal+=m.inf-m.bought;cost+=m.bought;con+=m.inf;m.bal=bal;m.cost=cost;m.con=con;
m.un=n(m.valuation)!==null?n(m.valuation)-bal-cost:null;m.uc=m.un!==null?m.un-pu:null;
if(m.un!==null)pu=m.un;return m;}).reverse().flatMap(m=>{const hv=n(m.valuation)!==null,rows=[head(es2(m.ti)),head('Balance Sheet — Assets'),line('Cash and Cash Equivalents',mo(m.bal)),line('Investments, at Cost',mo(m.cost))];
if(hv)rows.push(line('Unrealized Appreciation / (Depreciation)',sg2(m.un),pc(m.un)),total('Total Assets',mo(m.valuation)));
rows.push(head('Balance Sheet — Liabilities and Equity'),line('Total Liabilities',mo(0)),head('Equity'),line('Capital Contributions (Cumulative)',mo(m.con)));
if(hv)rows.push(line('Retained Earnings / Unrealized Gain',sg2(n(m.valuation)-m.con),pc(n(m.valuation)-m.con)),total('Total Liabilities and Equity',mo(m.valuation)));
rows.push(head('Statement of Income'),line('Dividends and Interest',mo(0)),line('Realized Gains / (Losses)',mo(0)));
if(m.uc!==null)rows.push(line('Unrealized Gains / (Losses)',sg2(m.uc),pc(m.uc)));
rows.push(head('Statement of Cash Flows'),line('Cash, Beginning of Period',mo(m.bal-m.inf+m.bought)));
if(m.inf)rows.push(line('Financing: Capital Contributions','+'+mo(m.inf),'pp'));
if(m.bought)rows.push(line('Investing: Purchases of Investments','-'+mo(m.bought),'pn'));
rows.push(line('Net Increase / (Decrease) in Cash',sg2(m.inf-m.bought),pc(m.inf-m.bought)),total('Cash, End of Period',mo(m.bal)));return rows;}).join('');}
function rt(){const[se='',page='',id='']=location.hash.replace(/^#\/?/,'').split('/').filter(Boolean).map(decodeURIComponent);
const dp=(ti,base,rs,fn)=>{hd(ti,'#/'+base);const r=fd(rs,id);
p(r?fn(r):em('The requested page could not be found.'));};
if(!se){hd('Chance Roche & Family','#/',[['Short-Term Investment','#/short-term'],['Long-Term Investment','#/long-term']]);
return ct2([...ss(),...ls()]);}
if(!page&&(se==='short-term'||se==='long-term')){const short=se==='short-term';
hd(short?'Short-Term Investment':'Long-Term Investment','#/',short?SHORT:LONG);return ct2(short?ss():ls());}
if(se==='short-term'&&page==='daily-log'){if(id)return dp('Capital Activity','short-term/daily-log',S.daily,dd);
hd('Capital Activity','#/short-term',SHORT);const rows=[...S.daily].sort(desc).flatMap(r=>(r.trades&&r.trades.length?r.trades:[{symbol:'Initial funding',pnl:r.closingBalance}]).map((t,i,a)=>`<tr${t.chart?' onclick="this.nextElementSibling.hidden^=1"':''}><td>${es2(dO(r))} ${es2(t.time||'')}</td><td>${es2(t.symbol)} ${es2(t.period||'')}</td><td class="n ${pc(t.pnl)}">${sg2(t.pnl)}</td><td class="n">${mo(r.closingBalance-a.slice(i+1).reduce((s,x)=>s+x.pnl,0))}</td></tr>${t.chart?`<tr class="cp" hidden><td colspan="4"><img class="ci" src="${t.chart}"></td></tr>`:''}`)).join('');
return p(rows?sec(tbl(rows,th('Date','Trade','!P&amp;L','!Closing Balance'))).replace('class="p"','class="p dl"'):em('No records yet.'));}
if(se==='short-term'&&page==='monthly-report'){if(id)return dp('Monthly Report','short-term/monthly-report',S.monthly,md);
hd('Monthly Report','#/short-term',SHORT);const rows=[...S.monthly].sort(desc).map(r=>`<tr class="sh"><td colspan="2">${es2(tO(r))}</td></tr>`+row2('Beginning Principal',mo(r.beginningPrincipal))+row2('Monthly P&amp;L',sg2(r.monthlyPnl),'n '+pc(r.monthlyPnl))+(n(r.beginningPrincipal)>0&&n(r.monthlyPnl)!==null?row2('Net Return',(r.monthlyPnl>=0?'+':'')+(r.monthlyPnl/r.beginningPrincipal*100).toFixed(2)+'%','n '+pc(r.monthlyPnl)):'')+row2('Transferred to Long-Term','-'+mo(r.transferredToLongTerm),'n pn')+row2('Retained Principal',mo(r.retainedPrincipal),'n','tt')).join('');
return p(rows?sec(tbl(rows)):em('No records yet.'));}
if(se==='long-term'&&page==='cash-and-purchases'){if(id)return dp('Cash & Purchases','long-term/cash-and-purchases',S.cash,cd);
hd('Cash & Purchases','#/long-term',LONG);let bal=0;const j=[];
for(const r of[...S.cash].sort(asc)){if(n(r.cashInflow)){bal+=n(r.cashInflow);
j.push(tr([es2(dO(r)),'Cash Inflow',N(''),N(''),NP(sg2(r.cashInflow),''),N(mo(bal))]));}
for(const i of r.items||[]){if(!n(i.amount)&&!n(i.shares))continue;bal-=n(i.amount)||0;
j.push(tr([es2(dO(r)),es2(i.ticker||i.asset),N(sh2(i.shares)),N(n(i.shares)>0?mo(n(i.amount)/n(i.shares)):'—'),NP(sg2(-n(i.amount)),''),N(mo(bal))]));}}
j.reverse();
return p(sec(tbl(j.join(''),th('Date','Description','!Shares','!Price','!Amount','!Balance'))).replace('class="p"','class="p dl dl2"'));}
if(page==='financial-statements'&&(se==='short-term'||se==='long-term')){hd((se==='short-term'?'Short-Term':'Long-Term')+' Financial Statements','#/'+se,se==='short-term'?SHORT:LONG);
const rows=stmt(se);
return p(rows?sec(tbl(rows)+'<p class="es">All amounts in USD. Valuations are month-end snapshots; the rolling homepage figure is an estimate between stmt. Cost basis: FIFO.</p>'):em('No records yet.'));}
if(se==='long-term'&&page==='equity-holdings')return ep(id);hd('Not Found','#/');
p(sec('<h1 class="ph">404</h1><p class="es">The requested page could not be found.</p>'));}
document.addEventListener('click',e=>{const btn=e.target?.closest?.('.ct');if(!btn)return;const row=$(btn.getAttribute('data-chart-target'));
if(!row)return;const show=row.hasAttribute('hidden');row.toggleAttribute('hidden',!show);btn.textContent=show?'Hide':'View';
btn.setAttribute('aria-expanded',String(show));});addEventListener('hashchange',rt);
const load=p=>fetch(p,{cache:'no-cache'}).then(r=>{if(!r.ok)throw 0;return r.json();}).catch(()=>[]);
Promise.all(['daily-log','monthly-reports','cash-and-purchases','long-term-valuations','prices'].map(n=>load(`data/${n}.json`))).then(([daily,monthly,cash,valuations,prices])=>{S={daily:Array.isArray(daily)?daily:[],monthly:Array.isArray(monthly)?monthly:[],cash:Array.isArray(cash)?cash:[],valuations:Array.isArray(valuations)?valuations:[],prices:prices&&!Array.isArray(prices)?prices:{}};
rt();});})();
