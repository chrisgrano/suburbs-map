window.CGM_INIT=function(){
var root=document.getElementById('cgm-root');
if(!root||root.firstChild)return;
var l=document.createElement('link');l.rel='stylesheet';l.href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600&family=Montserrat:wght@600&family=Open+Sans:wght@400;600&display=swap";document.head.appendChild(l);
root.innerHTML="<style>\n.cgm{--ink:#1E2A33;--gold:#C9A96E;--goldtx:#8A6A35;--cream:#F7F3EC;color:var(--ink);background:var(--cream);font:16px/1.55 'Open Sans',sans-serif;font-variant-numeric:lining-nums}\n.cgm *{box-sizing:border-box}\n.cgm h1,.cgm h2{font-family:'Cormorant Garamond',serif;font-weight:600;line-height:1.1;margin:0;color:inherit;font-variant-numeric:lining-nums}\n.cgm .k{font:600 12px 'Montserrat',sans-serif;letter-spacing:.18em;text-transform:uppercase;color:var(--gold)}\n.cgm header{background:var(--ink);color:#fff;text-align:center;padding:44px 20px 40px}\n.cgm header h1{font-size:clamp(34px,6vw,54px);margin:8px 0}\n.cgm header p{margin:0 auto;max-width:560px;opacity:.85}\n.cgm .wrap{max-width:1100px;margin:auto;padding:28px 16px}\n.cgm .grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:20px;align-items:start}\n@media(max-width:820px){.cgm .grid{grid-template-columns:minmax(0,1fr)}}\n.cgm .card{background:#fff;border-radius:14px;padding:24px;box-shadow:0 6px 24px rgba(30,42,51,.07);min-width:0}\n.cgm h2{font-size:28px;margin-bottom:14px}\n.cgm label{display:block;font-size:13px;font-weight:600;margin:0 0 4px}\n.cgm .f{margin-bottom:14px}\n.cgm .two{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:10px}\n.cgm .in{display:flex;align-items:center;border:1px solid #d9d2c5;border-radius:8px;padding:0 10px;background:#fff}\n.cgm .in:focus-within{border-color:var(--goldtx);box-shadow:0 0 0 2px rgba(201,169,110,.35)}\n.cgm .in span{color:#6b737a;font-size:14px;white-space:nowrap}\n.cgm input{border:0;outline:0;width:100%;min-width:0;padding:10px 6px;font:16px 'Open Sans',sans-serif;color:var(--ink);background:transparent;margin:0;box-shadow:none;height:auto}\n.cgm .pills{display:flex;flex-wrap:wrap;gap:8px}\n.cgm button,.cgm .btn{font:600 12px 'Montserrat',sans-serif;letter-spacing:.08em;text-transform:uppercase;border:1px solid var(--gold);background:#fff;color:var(--ink);border-radius:999px;padding:9px 16px;cursor:pointer;text-decoration:none;display:inline-block;line-height:1.3}\n.cgm button[aria-pressed=true]{background:var(--ink);border-color:var(--ink);color:#fff}\n.cgm .result{background:var(--ink);color:#fff}\n.cgm .big{font:600 64px/1 'Cormorant Garamond',serif;margin:6px 0 16px}\n.cgm .row{display:flex;justify-content:space-between;gap:12px;padding:9px 0;border-top:1px solid rgba(255,255,255,.12);font-size:15px}\n.cgm .row i{display:inline-block;width:10px;height:10px;border-radius:50%;margin-right:8px}\n.cgm .bar{display:flex;height:10px;border-radius:9px;overflow:hidden;margin-bottom:12px}\n.cgm .note{font-size:13px;opacity:.75;margin:10px 0 0}\n.cgm .sec{margin-top:20px}\n.cgm .stats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin:18px 0}\n@media(max-width:560px){.cgm .stats{grid-template-columns:minmax(0,1fr)}}\n.cgm .stat{background:var(--cream);border-radius:10px;padding:14px;text-align:center}\n.cgm .stat b{display:block;font:600 30px 'Cormorant Garamond',serif;color:var(--goldtx)}\n.cgm .stat small{font-size:13px}\n.cgm svg{width:100%;height:auto;display:block}\n.cgm details summary{cursor:pointer;font-weight:600}\n.cgm table{width:100%;border-collapse:collapse;font-size:13px;margin-top:12px}\n.cgm th,.cgm td{text-align:right;padding:7px 4px;border-bottom:1px solid #eee7da}\n.cgm th:first-child,.cgm td:first-child{text-align:left}\n.cgm .cta{background:var(--ink);color:#fff;text-align:center;padding:34px 20px;border-radius:14px}\n.cgm .cta p{max-width:520px;margin:0 auto 18px;opacity:.85}\n.cgm .cta .btn{background:var(--gold);margin:4px}\n.cgm .more{display:flex;flex-wrap:wrap;gap:10px;justify-content:center}\n.cgm .legal{font-size:12px;color:#5d656b;text-align:center;margin:20px auto 0;max-width:820px}\n\nsection:has(#cgm-root){padding:0!important;max-width:none!important;background:#F7F3EC!important;overflow-x:clip}\nsection:has(#cgm-root)>div,section:has(#cgm-root) [class*=\"container\"]{max-width:none!important;padding-left:0!important;padding-right:0!important}\n#cgm-root{width:100vw;margin-left:calc(50% - 50vw);text-align:left}\n.cgm h1,.cgm h2{font-family:'Cormorant Garamond',serif!important;text-transform:none!important;letter-spacing:0!important}\n.cgm header h1{color:#fff!important}\n.cgm .cta h2{color:#fff!important}\n.cgm header,.cgm .cta{text-align:center}\n.cgm header{padding-top:104px}\n.cgm p{margin-top:0}\n.cgm .pills button{width:auto!important}\n</style><div class=\"cgm\"><header>\n  <h1>Mortgage Calculator</h1>\n  <p>See your full monthly payment, then see how fast a little extra can pay it off.</p>\n</header>\n<div class=\"wrap\">\n<div class=\"grid\">\n  <section class=\"card\">\n    <h2>Your home</h2>\n    <div class=\"f\"><label for=\"cgm-price\">Home price</label><div class=\"in\"><span>$</span><input id=\"cgm-price\" inputmode=\"decimal\" value=\"450,000\"></div></div>\n    <div class=\"f\"><label for=\"cgm-down\">Down payment</label><div class=\"two\"><div class=\"in\"><span>$</span><input id=\"cgm-down\" inputmode=\"decimal\" value=\"45,000\"></div><div class=\"in\"><input id=\"cgm-downpct\" inputmode=\"decimal\" value=\"10\" aria-label=\"Down payment percent\"><span>%</span></div></div></div>\n    <div class=\"f\"><label>Loan term</label><div class=\"pills\" id=\"cgm-terms\"><button type=\"button\" data-y=\"30\" aria-pressed=\"true\">30 years</button><button type=\"button\" data-y=\"20\" aria-pressed=\"false\">20 years</button><button type=\"button\" data-y=\"15\" aria-pressed=\"false\">15 years</button></div><input type=\"hidden\" id=\"cgm-term\" value=\"30\"></div>\n    <div class=\"f\"><label for=\"cgm-rate\">Interest rate</label><div class=\"in\"><input id=\"cgm-rate\" inputmode=\"decimal\" value=\"7.21\"><span>%</span></div><div class=\"note\">Starts at Freddie Mac's national average for Dec. 24, 2026 (30-year 7.21%, 15-year 6.59%). Use your lender's quote.</div></div>\n    <div class=\"f\"><label for=\"cgm-tax\">Property taxes, per year</label><div class=\"two\"><div class=\"in\"><span>$</span><input id=\"cgm-tax\" inputmode=\"decimal\" value=\"9,000\"></div><div class=\"in\"><input id=\"cgm-taxpct\" inputmode=\"decimal\" value=\"2\" aria-label=\"Property tax percent of price\"><span>%</span></div></div></div>\n    <div class=\"two\">\n      <div class=\"f\"><label for=\"cgm-ins\">Home insurance / year</label><div class=\"in\"><span>$</span><input id=\"cgm-ins\" inputmode=\"decimal\" value=\"1,800\"></div></div>\n      <div class=\"f\"><label for=\"cgm-hoa\">HOA / month</label><div class=\"in\"><span>$</span><input id=\"cgm-hoa\" inputmode=\"decimal\" value=\"0\"></div></div>\n    </div>\n    <div class=\"f\"><label for=\"cgm-pmi\">PMI rate (only if under 20% down)</label><div class=\"in\"><input id=\"cgm-pmi\" inputmode=\"decimal\" value=\"0.5\"><span>% of loan / year</span></div></div>\n  </section>\n  <section class=\"card result\" aria-live=\"polite\">\n    <div class=\"k\">Estimated monthly payment</div>\n    <div class=\"big\" id=\"cgm-total\"></div>\n    <div class=\"bar\" id=\"cgm-bar\"></div>\n    <div id=\"cgm-rows\"></div>\n    <p class=\"note\" id=\"cgm-pminote\"></p>\n  </section>\n</div>\n\n<section class=\"card sec\">\n  <div class=\"k\" style=\"color:var(--goldtx)\">Own it sooner</div>\n  <h2>Pay it off faster</h2>\n  <div class=\"pills f\">\n    <button type=\"button\" data-add=\"100\">+$100 / mo</button><button type=\"button\" data-add=\"250\">+$250 / mo</button><button type=\"button\" data-add=\"500\">+$500 / mo</button>\n    <button type=\"button\" id=\"cgm-bi\" aria-pressed=\"false\">Biweekly payments</button><button type=\"button\" id=\"cgm-clear\">Clear</button>\n    <input type=\"checkbox\" id=\"cgm-biweek\" hidden>\n  </div>\n  <div class=\"two\">\n    <div class=\"f\"><label for=\"cgm-xm\">Extra every month</label><div class=\"in\"><span>$</span><input id=\"cgm-xm\" inputmode=\"decimal\" value=\"0\"></div></div>\n    <div class=\"f\"><label for=\"cgm-xy\">Extra once a year</label><div class=\"in\"><span>$</span><input id=\"cgm-xy\" inputmode=\"decimal\" value=\"0\"></div></div>\n    <div class=\"f\"><label for=\"cgm-lump\">One-time payment</label><div class=\"in\"><span>$</span><input id=\"cgm-lump\" inputmode=\"decimal\" value=\"0\"></div></div>\n    <div class=\"f\"><label for=\"cgm-lumpy\">Made in year</label><div class=\"in\"><input id=\"cgm-lumpy\" inputmode=\"numeric\" value=\"1\"></div></div>\n  </div>\n  <div class=\"f\"><label for=\"cgm-goal\">Or pick a goal: pay it off in this many years</label><div class=\"two\"><div class=\"in\"><input id=\"cgm-goal\" inputmode=\"numeric\" value=\"20\"><span>years</span></div><button type=\"button\" id=\"cgm-usegoal\"></button></div></div>\n  <div class=\"stats\">\n    <div class=\"stat\"><small>Paid off in</small><b id=\"cgm-when\"></b><small id=\"cgm-date\"></small></div>\n    <div class=\"stat\"><small>Time saved</small><b id=\"cgm-saved\"></b><small>&nbsp;</small></div>\n    <div class=\"stat\"><small>Interest and PMI saved</small><b id=\"cgm-isaved\"></b><small id=\"cgm-itotal\"></small></div>\n  </div>\n  <svg id=\"cgm-chart\" viewBox=\"0 0 600 240\" role=\"img\" aria-label=\"Loan balance over time\"></svg>\n  <p class=\"note\"><span style=\"color:#9aa0a5\">■</span> Regular payments &nbsp; <span style=\"color:#C9A96E\">■</span> With your extra payments</p>\n  <details><summary>Year-by-year schedule</summary><table><thead><tr><th>Year</th><th>Principal</th><th>Interest</th><th>Balance</th></tr></thead><tbody id=\"cgm-table\"></tbody></table></details>\n</section>\n\n<section class=\"cta sec\">\n  <h2>Want real numbers on a real house?</h2>\n  <p>Send me the address you're looking at. I'll check the actual tax bill and HOA dues, and connect you with a lender for a firm quote.</p>\n  <a class=\"btn\" href=\"https://chrisgrano.com/contact\">Contact Chris</a>\n  <a class=\"btn\" href=\"tel:+16308646449\">Call or text 630-864-6449</a>\n</section>\n<div class=\"more sec\"><a class=\"btn\" href=\"https://chrisgrano.com/home-search/listings\">Search homes</a> <a class=\"btn\" href=\"https://chrisgrano.com/rent-vs-buy\">Rent vs. buy calculator</a></div>\n<p class=\"legal\">Estimates for education only. This is not a loan offer, approval or financial advice. Rates, taxes, insurance, HOA dues and PMI vary. PMI here applies to conventional loans (FHA, VA and USDA work differently). Biweekly is estimated as one extra monthly payment a year. Check that your lender applies extra money to principal and has no prepayment penalty.<br><br>Chris Grano, Lead Agent, Chris Grano Home Specialists · Keller Williams Infinity · 608 S Washington St, Ste 100, Naperville, IL 60540 · Equal Housing Opportunity</p>\n</div></div>";

(function(){
const $=id=>document.getElementById('cgm-'+id);
const num=id=>Math.max(0,parseFloat(String($(id).value).replace(/[^0-9.]/g,''))||0);
const usd=n=>'$'+Math.round(n).toLocaleString('en-US');
const comma=n=>Math.round(n).toLocaleString('en-US');
const pay=(L,r,n)=>r?L*r/(1-Math.pow(1+r,-n)):L/n;
function sim(o,x){
  let bal=o.loan,m=0,int=0,pmi=0,pmiEnd=0;const years=[],pts=[bal];
  while(bal>0.005&&m<o.n){
    m++;
    const i=bal*o.r;
    if(o.pmiMo&&bal>o.price*0.8+0.005){pmi+=o.pmiMo;pmiEnd=m;}
    let p=o.pi-i+x.m+(x.bi?o.pi/12:0)+(m%12===0?x.y:0)+(m===x.lm?x.l:0);
    if(p>bal||m===o.n)p=bal;
    bal-=p;int+=i;
    const y=Math.ceil(m/12)-1;
    years[y]=years[y]||{p:0,i:0,b:0};years[y].p+=p;years[y].i+=i;years[y].b=bal;
    pts.push(bal);
  }
  return{m,int,pmi,pmiEnd,years,pts};
}
const dur=m=>{const y=Math.floor(m/12),r=m%12;return (y?y+' yr':'')+(r?' '+r+' mo':y?'':'0 mo')};
let goalExtra=0;
function calc(){
  const price=num('price'),down=Math.min(num('down'),price),loan=price-down,n=num('term')*12,r=num('rate')/1200;
  const pi=loan?pay(loan,r,n):0,tax=num('tax')/12,ins=num('ins')/12,hoa=num('hoa');
  const pmiMo=price&&down/price<0.2?loan*num('pmi')/1200:0;
  const o={price,loan,n,r,pi,pmiMo};
  const x={m:num('xm'),y:num('xy'),l:num('lump'),lm:(Math.max(1,num('lumpy'))-1)*12+1,bi:$('biweek').checked};
  const base=sim(o,{m:0,y:0,l:0,lm:0,bi:false}),fast=sim(o,x);
  const parts=[['Principal and interest',pi,'#C9A96E'],['Property taxes',tax,'#8FA9B8'],['Home insurance',ins,'#B7C4A1'],['PMI',pmiMo,'#D98E73'],['HOA',hoa,'#E9E1D0']];
  const total=parts.reduce((a,p)=>a+p[1],0);
  $('total').textContent=usd(total);
  $('bar').innerHTML=parts.map(p=>`<div style="background:${p[2]};width:${total?p[1]/total*100:0}%"></div>`).join('');
  $('rows').innerHTML=parts.concat([['Loan amount',loan],['Total interest, regular payments',base.int]]).map(p=>`<div class="row"><span>${p[2]?`<i style="background:${p[2]}"></i>`:''}${p[0]}</span><b>${usd(p[1])}</b></div>`).join('');
  $('pminote').textContent=pmiMo?`PMI drops off after about ${dur(base.pmiEnd)} at 80% of the purchase price. You usually have to ask your lender to remove it.`:'No PMI with 20% or more down.';
  const d=new Date();d.setDate(1);d.setMonth(d.getMonth()+fast.m);
  $('when').textContent=loan?dur(fast.m):'0 mo';
  $('date').textContent=d.toLocaleDateString('en-US',{month:'long',year:'numeric'});
  $('saved').textContent=dur(base.m-fast.m);
  $('isaved').textContent=usd(base.int+base.pmi-fast.int-fast.pmi);
  $('itotal').textContent=usd(fast.int)+' total interest';
  const g=Math.round(num('goal'));
  goalExtra=g&&g*12<n?Math.ceil(pay(loan,r,g*12)-pi):0;
  $('usegoal').textContent=goalExtra?`Add ${usd(goalExtra)} / mo`:'Pick fewer years';
  const yrs=n/12,W=$('chart').clientWidth<460?340:600,X=m=>52+m/n*(W-72),Y=b=>206-(loan?b/loan:0)*194;
  const line=(s,c,w)=>`<polyline fill="none" stroke="${c}" stroke-width="${w}" points="${s.pts.map((b,m)=>X(m).toFixed(1)+','+Y(b).toFixed(1)).join(' ')}"/>`;
  let svg='';
  [0,.5,1].forEach(f=>svg+=`<line x1="52" x2="${W-20}" y1="${Y(loan*f)}" y2="${Y(loan*f)}" stroke="#eee7da"/><text x="46" y="${Y(loan*f)+4}" font-size="11" text-anchor="end" fill="#6b737a">$${Math.round(loan*f/1000)}k</text>`);
  for(let y=0;y<=yrs;y+=W<600?10:5)svg+=`<text x="${X(y*12)}" y="228" font-size="11" text-anchor="middle" fill="#6b737a">${y?'Yr '+y:'Now'}</text>`;
  $('chart').setAttribute('viewBox',`0 0 ${W} 240`);$('chart').innerHTML=svg+line(base,'#9aa0a5',2)+line(fast,'#C9A96E',3.5);
  $('table').innerHTML=fast.years.map((y,i)=>`<tr><td>${i+1}</td><td>${usd(y.p)}</td><td>${usd(y.i)}</td><td>${usd(y.b)}</td></tr>`).join('');
  $('bi').setAttribute('aria-pressed',x.bi);
  document.querySelectorAll('#cgm-terms button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.y===$('term').value));
}
const set=(id,v)=>{$(id).value=v};
const pct=v=>+v.toFixed(2);
function link(id){
  const price=num('price');
  if(id==='price'){set('down',comma(price*num('downpct')/100));set('tax',comma(price*num('taxpct')/100));}
  if(id==='down'&&price)set('downpct',pct(num('down')/price*100));
  if(id==='downpct')set('down',comma(price*num('downpct')/100));
  if(id==='tax'&&price)set('taxpct',pct(num('tax')/price*100));
  if(id==='taxpct')set('tax',comma(price*num('taxpct')/100));
}
const root=document.querySelector('.cgm');
root.addEventListener('input',e=>{if(!e.target.id)return;link(e.target.id.slice(4));calc();});
root.addEventListener('focusout',e=>{if(/cgm-(price|down|tax|ins|hoa|xm|xy|lump)$/.test(e.target.id))e.target.value=comma(num(e.target.id.slice(4)));});
root.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;
  if(b.dataset.y){set('term',b.dataset.y);if(['7.21','6.59'].includes($('rate').value))set('rate',b.dataset.y==='15'?'6.59':'7.21');}
  else if(b.dataset.add)set('xm',b.dataset.add);
  else if(b.id==='cgm-bi')$('biweek').checked=!$('biweek').checked;
  else if(b.id==='cgm-clear'){['xm','xy','lump'].forEach(i=>set(i,'0'));$('biweek').checked=false;}
  else if(b.id==='cgm-usegoal'&&goalExtra){set('xm',comma(goalExtra));['xy','lump'].forEach(i=>set(i,'0'));$('biweek').checked=false;}
  calc();
});
addEventListener('resize',calc);
/* prefill from the page address, e.g. ?price=525000&hoa=250&tax=9800 */
const q=new URLSearchParams(location.search);
['price','downpct','rate','tax','ins','hoa'].forEach(k=>{if(q.has(k)){const v=parseFloat(q.get(k))||0;set(k,['rate','downpct'].includes(k)?v:comma(v));if(k!=='rate')link(k);}});
/* keep typed values across preview updates */
const save=()=>[...root.querySelectorAll('input')].map(e=>[e.id,e.type==='checkbox'?e.checked:e.value]);
const start=s=>{(s&&s.f||[]).forEach(([i,v])=>{const e=document.getElementById(i);if(e)e[e.type==='checkbox'?'checked':'value']=v});calc();};
const h=window.claude&&window.claude.hot;
if(h&&h.snapshot)h.snapshot(()=>({f:save()}));
h&&h.ready?h.ready(start):start(h&&h.data);
})();

};
window.CGM_INIT();
