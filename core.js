// Market data, double-entry ledger and business rules. No DOM in this file.
import {SNAP} from './snapshot.js';
export const COINS={
 USDT:['تتر','#1F9E7A','₮',['TRC20','BEP20','TON']],BTC:['بیت‌کوین','#E8871E','₿',['Bitcoin']],ETH:['اتریوم','#6478D9','Ξ',['ERC20','Arbitrum']],
 TRX:['ترون','#D3373E','T',['TRC20']],SOL:['سولانا','#7A5AD6','S',['Solana']],XRP:['ریپل','#55656F','X',['XRPL']],BNB:['بایننس کوین','#B98A0B','B',['BEP20']],
 DOGE:['دوج‌کوین','#A98B33','Ð',['Dogecoin']],ADA:['کاردانو','#2B62C9','₳',['Cardano']],LTC:['لایت‌کوین','#4B76AE','Ł',['Litecoin']],PAXG:['پکس گلد','#A67C1A','Au',['ERC20']],AVAX:['آوالانچ','#CF3B3C','A',['Avalanche']]};
export const SYMS=Object.keys(COINS);
const DAY=864e5,KEY='taraz-demo',FEED='https://apiv2.nobitex.ir/market/';
export const r8=x=>Math.round(x*1e8)/1e8;
// Step size of an amount: finer for expensive coins.
const cut=(x,p)=>{const k=p>1e9?1e8:p>1e7?1e6:1e4;return Math.floor(x*k+1e-6)/k};

/* ---------- market ---------- */
export const M={live:false,at:null,p:{}};
for(const s of SYMS){const [last,low,high,open,chg,vol]=SNAP[s];M.p[s]={last,low,high,open,chg,vol}}
export async function pull(){
 try{
  const c=new AbortController(),t=setTimeout(()=>c.abort(),9000);
  const res=await fetch(FEED+'stats?dstCurrency=rls',{signal:c.signal});clearTimeout(t);
  if(!res.ok)throw 0;
  const d=(await res.json()).stats;let n=0;
  for(const s of SYMS){const x=d[s.toLowerCase()+'-rls'];if(!x||!(+x.latest>0))continue;n++;
   M.p[s]={last:x.latest/10,low:x.dayLow/10,high:x.dayHigh/10,open:x.dayOpen/10,chg:+x.dayChange,vol:x.volumeDst/10}}
  if(!n)throw 0;M.live=true;M.at=new Date();
 }catch{M.live=false}
}
const cc={};
export async function candles(sym,res){
 const k=sym+res;if(cc[k]&&Date.now()-cc[k].at<6e4)return cc[k];
 const span={60:3,240:12,D:90}[res]*86400,to=Math.floor(Date.now()/1000);
 try{
  const c=new AbortController(),t=setTimeout(()=>c.abort(),9000);
  const r=await fetch(`${FEED}udf/history?symbol=${sym}IRT&resolution=${res}&from=${to-span}&to=${to}`,{signal:c.signal});clearTimeout(t);
  if(!r.ok)throw 0;const d=await r.json();if(d.s!=='ok'||d.t.length<5)throw 0;
  // The stats feed is in rial; scale the history to toman if it is in rial too.
  const z=d.c[d.c.length-1]/M.p[sym].last>5?10:1;
  return cc[k]={at:Date.now(),real:true,rows:d.t.map((t,i)=>({t:t*1e3,o:d.o[i]/z,h:d.h[i]/z,l:d.l[i]/z,c:d.c[i]/z}))};
 }catch{
  // Seeded walk that ends at the current price; the UI labels it as sample data.
  let seed=[...k].reduce((a,c)=>a*31+c.charCodeAt(0)>>>0,7);const rnd=()=>(seed=(seed*1664525+1013904223)>>>0)/2**32;
  const n=72,st=span/n*1e3,vol={60:.004,240:.009,D:.02}[res],rows=[];let c=M.p[sym].last;
  for(let i=n-1;i>=0;i--){const o=c/(1+(rnd()-.49)*vol*2);rows.unshift({t:Date.now()-(n-1-i)*st,o,c,h:Math.max(o,c)*(1+rnd()*vol*.6),l:Math.min(o,c)*(1-rnd()*vol*.6)});c=o}
  return cc[k]={at:Date.now(),real:false,rows};
 }
}

/* ---------- state ---------- */
export let S;
export const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch{}};
const NAMES={u1:'سارا نمونه',u2:'امیر نمونه',u3:'نگار نمونه',u4:'حامد نمونه'};
export const uname=u=>u==='me'?(S.user?.name||S.user?.phone||'کاربر آزمایشی'):NAMES[u];
const id=()=>String(S.seq++);

/* Every movement is one entry whose lines add up to zero for each asset.
   Balances are never stored; they are always summed from the lines. */
export function post(tx,kind,lines,t=Date.now()){
 const key=tx+':'+kind;
 if(S.ledger.some(e=>e.key===key))return false; // idempotent: the same step can not be booked twice
 const sum={};for(const [,a,v] of lines)sum[a]=r8((sum[a]||0)+v);
 if(Object.values(sum).some(v=>v!==0))throw Error('unbalanced '+key);
 S.ledger.push({key,tx,kind,t,lines:lines.filter(l=>l[2]!==0)});return true;
}
export function bal(acc,asset){let s=0;for(const e of S.ledger)for(const [a,b,v] of e.lines)if(a===acc&&b===asset)s=r8(s+v);return s}
export const free=(a,u='me')=>bal(u+':free',a),held=(a,u='me')=>bal(u+':held',a);
export const worth=(a,q)=>a==='IRT'?q:q*M.p[a].last;

export const quote=(sym,side)=>{const p=M.p[sym].last,k=S.cfg.spread/100,v=side==='buy'?p*(1+k):p*(1-k);return v>=1000?Math.round(v):Math.round(v*100)/100};
export function calc(sym,side,price,{irt,q}){
 const f=S.cfg.fee/100;
 if(side==='buy'){
  if(irt==null)irt=Math.ceil(q*price/(1-f));
  irt=Math.floor(irt);const fee=Math.round(irt*f);return {irt,fee,q:cut((irt-fee)/price,price)};
 }
 if(q==null)q=irt/(1-f)/price;
 q=cut(q,price);const g=Math.floor(q*price),fee=Math.round(g*f);return {irt:g-fee,fee,q};
}
export function trade(sym,side,price,c,uid='me',t=Date.now()){
 const x={id:id(),t,uid,kind:side,asset:sym,q:c.q,irt:c.irt,fee:c.fee,price,st:'done'},u=uid+':free';
 post(x.id,side,side==='buy'
  ?[[u,'IRT',-c.irt],['house','IRT',c.irt-c.fee],['fee','IRT',c.fee],['house',sym,-c.q],[u,sym,c.q]]
  :[[u,sym,-c.q],['house',sym,c.q],['house','IRT',-(c.irt+c.fee)],['fee','IRT',c.fee],[u,'IRT',c.irt]],t);
 S.tx.push(x);return x;
}
export function deposit(asset,q,net='',uid='me',t=Date.now()){
 const x={id:id(),t,uid,kind:'dep',asset,q,net,fee:0,st:'done'};
 post(x.id,'dep',[['outside',asset,-q],[uid+':free',asset,q]],t);S.tx.push(x);return x;
}
export const wfee=a=>a==='IRT'?5000:r8(+(30000/M.p[a].last).toPrecision(2));
export function withdraw(asset,q,net,to,uid='me',t=Date.now()){
 const x={id:id(),t,uid,kind:'wd',asset,q,net,to,fee:wfee(asset),st:'wait'};
 post(x.id,'hold',[[uid+':free',asset,-q],[uid+':held',asset,q]],t);S.tx.push(x);return x;
}
export function settle(txid,ok){
 const x=S.tx.find(x=>x.id===txid);if(!x||x.st!=='wait')return;
 ok?post(x.id,'settle',[[x.uid+':held',x.asset,-x.q],['outside',x.asset,r8(x.q-x.fee)],['fee',x.asset,x.fee]])
   :post(x.id,'release',[[x.uid+':held',x.asset,-x.q],[x.uid+':free',x.asset,x.q]]);
 x.st=ok?'done':'no';
}
export const log=m=>S.log.unshift({t:Date.now(),m});

export function reset(keep){
 S={v:1,seq:1001,theme:keep||'dark',user:null,ledger:[],tx:[],log:[],
  cfg:{fee:.25,spread:.3,max:500000000,on:Object.fromEntries(SYMS.map(s=>[s,true]))},
  kyc:[{uid:'u3',t:Date.now()-36e5*2,st:'wait'},{uid:'u4',t:Date.now()-36e5*5,st:'wait'}]};
 const n=Date.now(),t0=n-DAY*9;
 post('0','open',[['outside','IRT',-8e9],['house','IRT',8e9]],t0);
 SYMS.forEach(s=>{const q=+(2e9/M.p[s].last).toPrecision(3);post('0-'+s,'open',[['outside',s,-q],['house',s,q]],t0)});
 deposit('IRT',85000000,'','u1',n-DAY*2);const p=quote('USDT','buy');trade('USDT','buy',p,calc('USDT','buy',p,{irt:40000000}),'u1',n-DAY*1.5);
 withdraw('IRT',20000000,'','IR•• •••• ۴۴۱۲','u1',n-36e5*3);
 deposit('USDT',400,'TRC20','u2',n-DAY);withdraw('USDT',150,'TRC20','DEMO-TRC20-u2','u2',n-36e5);
}
export function sampleUser(){
 const n=Date.now();
 S.user={phone:'09120000000',name:'مهمان نمونه',card:'۶۰۳۷ •••• •••• ۱۲۳۴',lvl:2,tfa:false};
 deposit('IRT',250000000,'','me',n-DAY*6);
 const b=(s,side,o,d)=>{const p=quote(s,side);trade(s,side,p,calc(s,side,p,o),'me',n-DAY*d)};
 b('BTC','buy',{irt:70000000},5.6);b('USDT','buy',{irt:60000000},4.2);b('ETH','buy',{irt:35000000},3.1);b('SOL','buy',{irt:20000000},2.5);b('USDT','sell',{q:50},1.2);
 withdraw('IRT',12000000,'','IR•• •••• ۱۲۳۴','me',n-36e5*4);
}
export function boot(){
 try{const d=JSON.parse(localStorage.getItem(KEY));if(d?.v===1){S=d;return}}catch{}
 reset(document.documentElement.dataset.theme);save();
}
