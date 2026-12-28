import * as C from './core.js';
import {COINS,SYMS,M} from './core.js';
C.boot();
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const fa=(n,d=0)=>(+n).toLocaleString('fa-IR',{maximumFractionDigits:d});
const en=s=>String(s).replace(/[۰-۹]/g,d=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(d)).replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/٫/g,'.');
const val=s=>{const n=parseFloat(en(s).replace(/[^\d.]/g,''));return isFinite(n)?n:0};
const pr=n=>fa(n,n<1000?1:0),tm=n=>`<span class="num">${fa(Math.round(n))} <span class="mu sm">تومان</span></span>`;
const qd=(a,q)=>a==='IRT'?fa(Math.round(q)):fa(q,q>=100?2:q>=1?4:8);
const amt=(a,q)=>a==='IRT'?tm(q):`<span class="ltr num">${qd(a,q)} <span class="mu sm">${a}</span></span>`;
const pct=v=>`<span class="ltr num ${v<0?'dn':'up'}">${v<0?'▼':'▲'} ${fa(Math.abs(v),2)}٪</span>`;
const when=t=>new Date(t).toLocaleString('fa-IR',{month:'long',day:'numeric',hour:'2-digit',minute:'2-digit'});
const nm=a=>a==='IRT'?'تومان':COINS[a][0];
const P={sun:'<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.600 5.600 7 7M17 17l1.400 1.400M18.400 5.600 17 7M7 17l-1.400 1.400"/>',moon:'<path d="M20 14.500A8.500 8.500 0 0 1 9.500 4 8.500 8.500 0 1 0 20 14.500Z"/>',
home:'<path d="M4 11 12 4l8 7v9h-5v-6H9v6H4z"/>',swap:'<path d="M4 8h14l-4-4M20 16H6l4 4"/>',wallet:'<path d="M4 7h15v13H4zM4 7l11-4v4M15 13.500h4"/>',list:'<path d="M5 6h14M5 12h14M5 18h9"/>',shield:'<path d="M12 3 5 6v6c0 4.500 3 7.500 7 9 4-1.500 7-4.500 7-9V6z"/>',
id:'<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="11" r="2"/><path d="M6 16c1-2 5-2 6 0M15 10h3M15 14h3"/>',lock:'<rect x="5" y="10" width="14" height="10" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',book:'<path d="M12 6v14M12 6C10 4 6 4 4 5v14c2-1 6-1 8 1 2-2 6-2 8-1V5c-2-1-6-1-8 1Z"/>',cog:'<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>',out:'<path d="M12 4v12M7 9l5-5 5 5M5 20h14"/>',inn:'<path d="M12 16V4M7 11l5 5 5-5M5 20h14"/>',exit:'<path d="M14 4H5v16h9M10 12h10M17 9l3 3-3 3"/>',clock:'<circle cx="12" cy="12" r="8"/><path d="M12 7.500V12l3 2"/>'};
const ic=n=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${P[n]}</svg>`;
const glyph=a=>`<span class="cg" aria-hidden="true" style="background:${a==='IRT'?'#3D5B57':COINS[a][1]}">${a==='IRT'?'ت':COINS[a][2]}</span>`;
const coin=a=>`<span class="coin">${glyph(a)}<span><b>${nm(a)}</b><small>${a==='IRT'?'IRT':a}</small></span></span>`;
const logo=`<a class="logo" href="#/" aria-label="تراز، صفحهٔ اصلی"><svg viewBox="0 0 32 32" aria-hidden="true"><path d="M4 21.500 28 12" stroke="var(--ac)" stroke-width="3" stroke-linecap="round"/><circle cx="8.500" cy="12.500" r="5" fill="var(--ac)"/><circle cx="23" cy="21.500" r="3.500" fill="var(--tx)"/></svg>تراز</a>`;
const S=()=>C.S;
let toastT;const toast=m=>{const e=$('#toast');e.textContent=m;e.classList.add('on');clearTimeout(toastT);toastT=setTimeout(()=>e.classList.remove('on'),3200)};
const modal=h=>{$('#modal').innerHTML=h?`<div class="card" role="dialog" aria-modal="true">${h}</div>`:'';if(h)$('#modal').querySelector('input,button')?.focus()};
const go=h=>{if(location.hash===h)render();else location.hash=h};
const feed=()=>M.live?`قیمت زندهٔ بازار، ساعت ${M.at.toLocaleTimeString('fa-IR',{hour:'2-digit',minute:'2-digit'})}`:'قیمت ذخیره‌شدهٔ ۷ دی ۱۴۰۵';
const price=s=>`<span class="num" data-p="${s}">${pr(M.p[s].last)}</span>`;
const OTP='48213',TFA='246810';

/* ---------- shared blocks ---------- */
const range=s=>{const p=M.p[s],x=p.high>p.low?(p.last-p.low)/(p.high-p.low)*100:50;return `<div class="rng" role="img" aria-label="جای قیمت بین کمترین و بیشترین امروز"><i style="left:${Math.min(96,Math.max(4,x))}%"></i></div>`};
function market(list){return `<div class="tw"><table><thead><tr><th>ارز</th><th>قیمت (تومان)</th><th>تغییر امروز</th><th class="hm">کمترین تا بیشترین امروز</th><th class="hm">حجم معاملات بازار</th><th class="hm"></th></tr></thead><tbody>${list.map(s=>`<tr class="go" data-go="#/coin/${s}"><td><a href="#/coin/${s}">${coin(s)}</a></td><td>${price(s)}</td><td data-c="${s}">${pct(M.p[s].chg)}</td><td class="hm" data-r="${s}">${range(s)}</td><td class="hm num">${fa(M.p[s].vol/1e9,1)} میلیارد</td><td class="e hm"><a class="btn mini sec" href="#/trade/${s}">خرید و فروش</a></td></tr>`).join('')||'<tr><td colspan="6" class="empty">ارزی با این نام پیدا نشد.</td></tr>'}</tbody></table></div>`}
const TS={done:['ok','انجام شد'],wait:['wait','در انتظار تأیید'],no:['no','رد شد']},TK={buy:'خرید',sell:'فروش',dep:'واریز',wd:'برداشت'};
const tag=st=>`<span class="tag ${TS[st][0]}">${TS[st][1]}</span>`;
function txTable(l,who){if(!l.length)return `<div class="empty">هنوز تراکنشی ثبت نشده.<br><a class="btn pri" href="#/trade">اولین خرید</a></div>`;
 return `<div class="tw"><table><thead><tr><th>نوع</th>${who?'<th>کاربر</th>':''}<th>مقدار</th><th class="hm">مبلغ</th><th class="hm">کارمزد</th><th class="hm">زمان</th><th>وضعیت</th></tr></thead><tbody>${l.map(x=>`<tr><td><b>${TK[x.kind]}</b> <span class="mu sm">${nm(x.asset)}</span></td>${who?`<td>${esc(C.uname(x.uid))}</td>`:''}<td>${amt(x.asset,x.q)}${x.irt?`<small class="om mu">${tm(x.irt)}</small>`:''}</td><td class="hm">${x.irt?tm(x.irt):'<span class="mu">ندارد</span>'}</td><td class="hm">${x.fee?amt(x.irt?'IRT':x.asset,x.fee):'<span class="mu">رایگان</span>'}</td><td class="mu sm num hm">${when(x.t)}</td><td>${tag(x.st)}</td></tr>`).join('')}</tbody></table></div>`}

/* ---------- deal box ---------- */
const D={sym:'USDT',side:'buy',last:'irt',irt:5000000,q:null,lock:null};
let lockT;
function dealBox(){return `<div class="card" id="deal">${dealInner()}</div>`}
function dealInner(){
 const b=D.side==='buy',u=S().user,L=D.lock;
 const px=L?L.price:C.quote(D.sym,D.side),c=C.calc(D.sym,D.side,px,D.last==='irt'?{irt:D.irt}:{q:D.q});
 const irtBox=`<div class="amt"><label class="lab" for="d-irt">${b?'می‌پردازید':'دریافت می‌کنید'}</label><div class="row"><input id="d-irt" data-in="irt" inputmode="numeric" autocomplete="off" value="${D.last==='irt'&&!D.irt?'':fa(c.irt)}" ${L?'disabled':''}><b class="mu">تومان</b></div></div>`;
 const qBox=`<div class="amt"><label class="lab" for="d-q">${b?'دریافت می‌کنید':'می‌فروشید'}</label><div class="row"><input id="d-q" data-in="q" inputmode="decimal" autocomplete="off" value="${D.last==='q'&&!D.q?'':fa(c.q,8)}" ${L?'disabled':''}><select data-ch="sym" aria-label="انتخاب ارز" ${L?'disabled':''}>${SYMS.filter(s=>S().cfg.on[s]||s===D.sym).map(s=>`<option value="${s}" ${s===D.sym?'selected':''}>${COINS[s][0]}</option>`).join('')}</select></div></div>`;
 return `<div class="seg wide" style="margin-bottom:14px"><button class="buy" data-a="side:buy" aria-pressed="${b}">خرید</button><button class="sell" data-a="side:sell" aria-pressed="${!b}">فروش</button></div>
 ${b?irtBox+qBox:qBox+irtBox}
 ${u&&!L?`<div class="pcts">${[25,50,75,100].map(p=>`<button data-a="pct:${p}">${fa(p)}٪</button>`).join('')}</div>`:''}
 <dl class="kv"><div><dt>قیمت هر واحد</dt><dd id="d-px">${tm(px)}</dd></div><div><dt>کارمزد ${fa(S().cfg.fee,2)}٪</dt><dd id="d-fee">${tm(c.fee)}</dd></div>${u?`<div><dt>موجودی شما</dt><dd>${b?tm(C.free('IRT')):amt(D.sym,C.free(D.sym))}</dd></div>`:''}</dl>
 <div class="err" id="d-err" role="alert"></div>
 ${L?`<div class="lock"><div class="ring"><svg viewBox="0 0 46 46"><circle cx="23" cy="23" r="20"/><circle id="ring" cx="23" cy="23" r="20"/></svg><span id="ring-n"></span></div><div><b>قیمت برای شما قفل شد</b><div class="sm mu">تا پایان این زمان تغییر نمی‌کند.</div></div></div><div class="row"><button class="btn pri" style="flex:1" data-a="confirm">تأیید ${b?'خرید':'فروش'}</button><button class="btn gh" data-a="unlock">انصراف</button></div>`
 :`<button class="btn pri full" data-a="lock">${u?'قفل کردن قیمت':'شروع '+(b?'خرید':'فروش')}</button>`}`;
}
const redeal=()=>{const e=$('#deal');if(e)e.innerHTML=dealInner()};
const derr=m=>{const e=$('#d-err');if(e)e.innerHTML=m};
function syncDeal(except){const px=C.quote(D.sym,D.side),c=C.calc(D.sym,D.side,px,D.last==='irt'?{irt:D.irt}:{q:D.q});
 if(except!=='irt'&&$('#d-irt'))$('#d-irt').value=c.irt?fa(c.irt):'';if(except!=='q'&&$('#d-q'))$('#d-q').value=c.q?fa(c.q,8):'';
 if($('#d-px')){$('#d-px').innerHTML=tm(px);$('#d-fee').innerHTML=tm(c.fee)}derr('')}
function tickLock(){clearInterval(lockT);const f=()=>{if(!D.lock)return clearInterval(lockT);const left=(D.lock.end-Date.now())/1000;
 if(left<=0){D.lock=null;clearInterval(lockT);redeal();derr('زمان تمام شد. برای قیمت تازه دوباره قفل کنید.');return}
 if($('#ring')){$('#ring').style.strokeDashoffset=126*(1-left/20);$('#ring-n').textContent=fa(Math.ceil(left))}};f();lockT=setInterval(f,200)}
function checkDeal(c){const b=D.side==='buy',s=S();
 if(!s.cfg.on[D.sym])return 'معاملهٔ این ارز فعلاً بسته است.';
 if(!c.q||c.irt<100000)return 'حداقل مبلغ معامله ۱۰۰ هزار تومان است.';
 if(c.irt>s.cfg.max)return `سقف هر معامله ${fa(s.cfg.max)} تومان است.`;
 if(b&&c.irt>C.free('IRT'))return 'موجودی تومان کافی نیست. <a class="act" href="#/wallet/dep/IRT">واریز تومان</a>';
 if(!b&&c.q>C.free(D.sym))return `موجودی ${nm(D.sym)} کافی نیست.`;
 if(b&&c.q>C.bal('house',D.sym))return 'این مقدار بیشتر از موجودی صرافی است.';return ''}

/* ---------- chrome ---------- */
let view='';
const admin=()=>view.startsWith('admin');
function chrome(){
 const pend=S().tx.filter(x=>x.st==='wait').length+S().kyc.filter(k=>k.st==='wait').length;
 $('#demo').innerHTML=`<div class="w"><span>نسخهٔ نمایشی<span class="hm">، پول و ارز واقعی جابه‌جا نمی‌شود</span></span><span class="row"><span class="seg"><button data-a="as:user" aria-pressed="${!admin()}">کاربر</button><button data-a="as:admin" aria-pressed="${admin()}">مدیر${pend?` (${fa(pend)})`:''}</button></span><button class="sm act" data-a="reset">شروع از نو</button></span></div>`;
}
function top(on){const u=S().user;return `<header class="top"><div class="w">${logo}<nav class="main"><a href="#/markets" class="${on==='markets'?'on':''}">بازار</a><a href="#/trade" class="${on==='trade'?'on':''}">خرید و فروش سریع</a><a href="#/wallet" class="${on==='wallet'?'on':''}">کیف پول</a><a href="#/" data-to="safe">امنیت</a></nav><div class="row" style="gap:4px"><button class="ic" data-a="theme" aria-label="تغییر حالت روشن و تاریک">${ic(S().theme==='dark'?'sun':'moon')}</button>${u?`<a class="btn sec" href="#/panel">پنل من</a>`:`<a class="btn sec" href="#/login">ورود یا ثبت‌نام</a>`}</div></div></header>`}
const UN=[['panel','home','دارایی‌ها'],['trade','swap','معامله'],['wallet','wallet','کیف پول'],['history','list','سوابق'],['security','shield','امنیت']];
const AN=[['admin','home','نمای کلی'],['admin/kyc','id','احراز هویت'],['admin/wd','out','برداشت‌ها'],['admin/coins','cog','ارز و کارمزد'],['admin/ledger','book','دفترکل']];
function shell(nav,on,body){return `<div class="w shell"><nav class="side" aria-label="بخش‌های پنل">${nav.map(([h,i,t])=>{const n=h==='admin/kyc'?S().kyc.filter(k=>k.st==='wait').length:h==='admin/wd'?S().tx.filter(x=>x.st==='wait').length:0;return `<a href="#/${h}" class="${on===h?'on':''}" ${on===h?'aria-current="page"':''}>${ic(i)}<span>${t}</span>${n?`<span class="tag wait cnt">${fa(n)}</span>`:''}</a>`}).join('')}</nav><main class="stack">${body}</main></div>`}

/* ---------- public pages ---------- */
function home(){return top()+`<main><div class="w hero"><div><h1>قیمتی که می‌بینید، همان قیمتی است که می‌خرید</h1><p>بیت‌کوین، تتر و ارزهای دیگر را مستقیم با تومان بخرید و بفروشید. قیمت را بیست ثانیه برایتان قفل می‌کنیم تا با خیال راحت تأیید کنید.</p><form class="phone" data-f="phone"><input name="phone" inputmode="tel" autocomplete="off" placeholder="شمارهٔ موبایل" aria-label="شمارهٔ موبایل"><button class="btn pri">ثبت‌نام</button></form><div class="err" id="f-err" role="alert"></div></div>${dealBox()}</div>
 <div class="w"><div class="feats"><div>${ic('lock')}قیمت قفل‌شده</div><div>${ic('inn')}واریز شناسه‌دار</div><div>${ic('clock')}پیگیری لحظه‌ای برداشت</div><div>${ic('shield')}تأیید دومرحله‌ای</div></div></div>
 <section class="b w"><div class="head"><div><h2>بازار امروز</h2><span class="mu sm" data-feed>${feed()}</span></div><a class="btn gh" href="#/markets">همهٔ ارزها</a></div>${market(SYMS.slice(0,6))}</section>
 <section class="b w"><div class="head"><h2>از ثبت‌نام تا اولین خرید</h2></div><ol class="steps"><li><h3>شماره و مشخصات</h3><p class="mu">با کد پیامکی وارد می‌شوید و نام، کد ملی و کارت بانکی را ثبت می‌کنید.</p></li><li><h3>واریز تومان</h3><p class="mu">از درگاه یا با شناسهٔ واریز اختصاصی خودتان کیف پول را شارژ می‌کنید.</p></li><li><h3>خرید</h3><p class="mu">مبلغ را می‌نویسید، قیمت قفل می‌شود و ارز همان لحظه در کیف پول شماست.</p></li></ol></section>
 <section class="b w safe" id="safe"><div><h2>هر تومان دو بار ثبت می‌شود</h2><p class="mu" style="margin-top:12px">پشت این نمونه یک دفترکل دوطرفه کار می‌کند. موجودی هیچ‌کس دستی عوض نمی‌شود و هر جابه‌جایی یک طرف بدهکار و یک طرف بستانکار دارد، پس حساب‌ها همیشه قابل پیگیری‌اند.</p></div><ul><li>${ic('lock')}<div><b>موجودی مسدود جدا از موجودی آزاد</b><div class="mu sm">مبلغ برداشت تا تعیین تکلیف کنار گذاشته می‌شود و دوباره خرج نمی‌شود.</div></div></li><li>${ic('shield')}<div><b>برداشت با تأیید دومرحله‌ای</b><div class="mu sm">با فعال کردن رمز دوم، بدون آن پولی از حساب بیرون نمی‌رود.</div></div></li><li>${ic('id')}<div><b>سطح‌بندی احراز هویت</b><div class="mu sm">برداشت رمزارز فقط بعد از بررسی مدارک باز می‌شود.</div></div></li></ul></section></main>
 <footer><div class="w row sp wrap"><span>تراز، نمونهٔ طراحی و کارکرد صرافی خرید و فروش مستقیم</span><span>قیمت‌ها از داده‌های عمومی بازار نوبیتکس خوانده می‌شوند.</span></div></footer>`}
let mq='',ms='vol';
const mlist=()=>{const q=mq.trim().toLowerCase();return SYMS.filter(s=>!q||s.toLowerCase().includes(q)||COINS[s][0].includes(q)).sort((a,b)=>ms==='up'?M.p[b].chg-M.p[a].chg:ms==='dn'?M.p[a].chg-M.p[b].chg:M.p[b].vol-M.p[a].vol)};
const markets=()=>top('markets')+`<main class="w" style="padding-block:36px 100px"><div class="head"><div><h1 style="font-size:28px">بازار</h1><span class="mu sm" data-feed>${feed()}</span></div><div class="row wrap"><input class="inp" style="width:210px;min-height:44px" data-in="mq" placeholder="نام یا نماد ارز" aria-label="جست‌وجوی ارز" value="${esc(mq)}"><span class="seg">${[['vol','پرمعامله'],['up','بیشترین رشد'],['dn','بیشترین افت']].map(([k,t])=>`<button data-a="ms:${k}" aria-pressed="${ms===k}">${t}</button>`).join('')}</span></div></div><div id="mk">${market(mlist())}</div></main>`;
let cres='60';
function coinPage(s){D.sym=s;const p=M.p[s];return top('markets')+`<main class="w" style="padding-block:28px 100px"><div class="g2"><div class="stack"><div class="card"><div class="row sp wrap">${coin(s)}<div class="e"><span class="big" style="font-size:26px">${price(s)}</span> <span class="mu sm">تومان</span> <span data-c="${s}">${pct(p.chg)}</span></div></div><div class="row sp wrap" style="margin-top:18px"><span class="seg">${[['60','۳ روز'],['240','۱۲ روز'],['D','۳ ماه']].map(([k,t])=>`<button data-a="res:${k}" aria-pressed="${cres===k}">${t}</button>`).join('')}</span><span class="mu sm" id="cs"></span></div><div class="chart"><canvas id="cv" role="img" aria-label="نمودار شمعی قیمت ${nm(s)}"></canvas><div class="tip" id="tip"></div></div></div>
 <div class="stats two">${[['کمترین امروز',tm(p.low)],['بیشترین امروز',tm(p.high)],['شروع امروز',tm(p.open)],['حجم بازار',`<span class="num">${fa(p.vol/1e9,1)} <span class="mu sm">میلیارد تومان</span></span>`]].map(([a,b])=>`<div><span class="mu sm">${a}</span><b>${b}</b></div>`).join('')}</div></div>${dealBox()}</div></main>`}
async function drawChart(s){
 const cv=$('#cv');if(!cv)return;const d=await C.candles(s,cres);if(cv!==$('#cv'))return;
 $('#cs').textContent=d.real?'شمع توپر یعنی افت، توخالی یعنی رشد':'نمودار نمونه، دادهٔ تاریخی در دسترس نیست';
 const css=k=>getComputedStyle(document.documentElement).getPropertyValue(k).trim(),g=cv.getContext('2d');
 const R=cv.width=cv.clientWidth*devicePixelRatio;cv.height=cv.clientHeight*devicePixelRatio;g.scale(devicePixelRatio,devicePixelRatio);
 const W=R/devicePixelRatio,H=cv.clientHeight,small=W<500&&M.p[s].last>1e7,pad=small?62:92,bot=26,rows=d.rows.slice(-Math.floor((W-pad)/3)),ax=v=>small?fa(v/1e6,v>1e9?0:1):pr(v);if(small)$('#cs').textContent+='، محور به میلیون تومان';
 const hi=Math.max(...rows.map(r=>r.h)),lo=Math.min(...rows.map(r=>r.l)),y=v=>12+(hi-v)/(hi-lo||1)*(H-bot-24),st=(W-pad)/rows.length;
 const paint=ix=>{g.clearRect(0,0,W,H);g.font='12px Vazirmatn';g.lineWidth=1;
  for(let i=0;i<5;i++){const v=lo+(hi-lo)*i/4,Y=Math.round(y(v))+.5;g.strokeStyle=css('--line');g.beginPath();g.moveTo(0,Y);g.lineTo(W-pad+4,Y);g.stroke();g.fillStyle=css('--mu');g.textAlign='left';g.fillText(ax(v),W-pad+10,Y+4)}
  g.textAlign='center';g.fillStyle=css('--mu');let pd='',px=-99;rows.forEach((r,k)=>{const dd=new Date(r.t).toLocaleDateString('fa-IR',{month:'short',day:'numeric'}),X=k*st+st/2;if(dd!==pd&&k&&X-px>75&&X<W-pad-20){g.fillText(dd,X,H-6);px=X}pd=dd})
  if(ix!=null){g.fillStyle=css('--s2');g.fillRect(ix*st,0,st,H-bot)}
  rows.forEach((r,i)=>{const up=r.c>=r.o,c=css(up?'--up':'--dn'),x=Math.round(i*st+st/2)+.5,w=Math.max(2,Math.round(st*.62)),a=y(Math.max(r.o,r.c)),h=Math.max(1.5,Math.abs(y(r.o)-y(r.c)));g.strokeStyle=g.fillStyle=c;g.beginPath();g.moveTo(x,y(r.h));g.lineTo(x,a);g.moveTo(x,a+h);g.lineTo(x,y(r.l));g.stroke();up?g.strokeRect(x-w/2,a,w,h):g.fillRect(x-w/2,a,w,h)})};
 paint();const tip=$('#tip');
 cv.onpointermove=e=>{const i=Math.floor(e.offsetX/st),r=rows[i];if(!r)return cv.onpointerleave();paint(i);tip.style.display='block';tip.innerHTML=`${cres==='D'?new Date(r.t).toLocaleDateString('fa-IR',{month:'long',day:'numeric'}):when(r.t)}، پایانی <b class="num">${pr(r.c)}</b>، بیشترین ${pr(r.h)}، کمترین ${pr(r.l)}`};
 cv.onpointerleave=()=>{paint();tip.style.display='none'};
}
let ph='';
const login=()=>top()+`<main class="w"><div class="auth card"><h2>ورود یا ثبت‌نام</h2><p class="mu sm" style="margin-bottom:20px">این یک نمونه است، هر شماره‌ای که با ۰۹ شروع شود کار می‌کند و پیامکی فرستاده نمی‌شود.</p><form data-f="phone"><label class="lab" for="ph">شمارهٔ موبایل</label><input class="inp l" id="ph" name="phone" inputmode="tel" autocomplete="off" value="${ph||'09120000000'}"><div class="err" id="f-err" role="alert"></div><button class="btn pri full">دریافت کد</button></form><button class="btn sec full" style="margin-top:10px" data-a="sample">ورود با حساب آماده و پر از داده</button></div></main>`;
const otp=()=>top()+`<main class="w"><div class="auth card"><h2>کد تأیید</h2><p class="mu sm" style="margin-bottom:20px">در نسخهٔ واقعی کد به <span class="ltr">${esc(ph)}</span> پیامک می‌شود. کد این نمونه: <b class="ltr act">${fa(OTP).replace(/٬/g,'')}</b></p><form data-f="otp"><label class="lab" for="otp">کد پنج‌رقمی</label><input class="inp l" id="otp" name="code" inputmode="numeric" maxlength="5" autocomplete="one-time-code"><div class="err" id="f-err" role="alert"></div><button class="btn pri full">ورود</button></form><a class="btn full mu" href="#/login">تغییر شماره</a></div></main>`;

/* ---------- user panel ---------- */
const U=(on,b)=>top(on==='trade'||on==='wallet'?on:'')+shell(UN,on,b);
const assets=()=>['IRT',...SYMS].map(a=>({a,f:C.free(a),h:C.held(a)})).map(x=>({...x,v:C.worth(x.a,x.f+x.h)}));
function kycNote(){const u=S().user,k=S().kyc.find(k=>k.uid==='me');
 if(u.lvl===0)return `<div class="note row sp wrap"><span><b>احراز هویت سطح یک مانده.</b> برای واریز و خرید لازم است.</span><a class="btn pri mini" href="#/kyc">تکمیل</a></div>`;
 if(u.lvl===1)return `<div class="note row sp wrap"><span>${k?.st==='wait'?'<b>مدارک شما در حال بررسی است.</b> با دکمهٔ «مدیر» در بالای صفحه می‌توانید خودتان تأییدش کنید.':(k?.st==='no'?'<b>مدارک رد شد.</b> عکس واضح‌تری بفرستید.':'<b>سطح یک کامل است.</b> برای برداشت رمزارز مدارک را بفرستید.')}</span>${k?.st==='wait'?'':'<a class="btn pri mini" href="#/kyc">ارسال مدارک</a>'}</div>`;return ''}
function panel(){const l=assets(),tot=l.reduce((s,x)=>s+x.v,0),h=l.filter(x=>x.v>0).sort((a,b)=>b.v-a.v);
 return U('panel',kycNote()+`<div class="card"><div class="row sp wrap"><div><span class="mu sm">ارزش کل دارایی</span><div class="big">${tm(tot)}</div><span class="mu sm">حدود <span class="ltr num">${fa(tot/M.p.USDT.last,2)} USDT</span></span></div><div class="row wrap"><a class="btn pri" href="#/wallet/dep/IRT">${ic('inn')}واریز</a><a class="btn sec" href="#/wallet/wd/IRT">${ic('out')}برداشت</a></div></div>
 ${tot?`<div class="alloc" role="img" aria-label="ترکیب دارایی">${h.map(x=>`<span style="flex:${x.v/tot};background:${x.a==='IRT'?'#6F8F8A':COINS[x.a][1]}"></span>`).join('')}</div><div class="lg">${h.map(x=>`<span><i style="background:${x.a==='IRT'?'#6F8F8A':COINS[x.a][1]}"></i>${nm(x.a)} ${fa(x.v/tot*100,1)}٪</span>`).join('')}</div>`:''}</div>
 <div class="card"><div class="row sp"><h3>دارایی‌ها</h3><a class="act sm" href="#/wallet">کیف پول کامل</a></div>${h.length?wtable(h):`<div class="empty">کیف پول شما خالی است.<br><a class="btn pri" href="#/wallet/dep/IRT">واریز تومان</a></div>`}</div>
 <div class="card"><div class="row sp"><h3>آخرین تراکنش‌ها</h3><a class="act sm" href="#/history">همه</a></div>${txTable(mine().slice(0,5))}</div>`)}
const mine=()=>S().tx.filter(x=>x.uid==='me').sort((a,b)=>b.t-a.t);
const wtable=l=>`<div class="tw"><table><thead><tr><th>دارایی</th><th>قابل استفاده</th><th class="hm">مسدود</th><th class="hm">ارزش</th><th class="hm"></th></tr></thead><tbody>${l.map(x=>`<tr class="go" data-go="#/wallet/dep/${x.a}"><td>${coin(x.a)}</td><td><b class="num">${qd(x.a,x.f)}</b>${x.h?`<small class="om act">مسدود: ${qd(x.a,x.h)}</small>`:''}</td><td class="hm num ${x.h?'act':'mu'}">${qd(x.a,x.h)}</td><td class="hm">${tm(x.v)}</td><td class="e hm"><span class="row" style="justify-content:flex-end;gap:6px"><a class="btn mini sec" href="#/wallet/dep/${x.a}">واریز</a><a class="btn mini sec" href="#/wallet/wd/${x.a}">برداشت</a></span></td></tr>`).join('')}</tbody></table></div>`;
let net='';
function wallet(m,a){
 if(!m)return U('wallet',kycNote()+`<div class="card"><h3>کیف پول</h3>${wtable(assets())}</div>`);
 if(!COINS[a])a='IRT';const nets=a==='IRT'?[]:COINS[a][3];if(!nets.includes(net))net=nets[0]||'';const dep=m==='dep',u=S().user;
 const sel=`<div class="seg wide" style="margin-bottom:18px"><button data-a="go:#/wallet/dep/${a}" aria-pressed="${dep}">واریز</button><button data-a="go:#/wallet/wd/${a}" aria-pressed="${!dep}">برداشت</button></div><div class="field"><label class="lab" for="wa">دارایی</label><select class="inp" id="wa" data-ch="wa:${m}">${['IRT',...SYMS].map(s=>`<option value="${s}" ${s===a?'selected':''}>${nm(s)}</option>`).join('')}</select></div>${nets.length?`<div class="field"><span class="lab">شبکه</span><span class="seg wide">${nets.map(n=>`<button type="button" data-a="net:${n}" aria-pressed="${net===n}">${n}</button>`).join('')}</span></div>`:''}`;
 const need=u.lvl<(dep||a==='IRT'?1:2);let body;
 if(need)body=`<div class="note">${u.lvl<1?'اول احراز هویت سطح یک را کامل کنید.':'برداشت رمزارز بعد از تأیید مدارک باز می‌شود.'}</div><a class="btn pri full" style="margin-top:14px" href="#/kyc">رفتن به احراز هویت</a>`;
 else if(dep)body=a==='IRT'?`<form data-f="dep:${a}"><label class="lab" for="am">مبلغ به تومان</label><input class="inp l" id="am" name="q" data-in="grp" inputmode="numeric" value="${fa(20000000)}"><div class="err" id="f-err" role="alert"></div><button class="btn pri full">پرداخت آزمایشی</button></form><dl class="kv" style="margin-top:14px"><div><dt>شناسهٔ واریز شما</dt><dd class="ltr">DEMO-0912</dd></div><div><dt>از کارت</dt><dd class="ltr">${u.card}</dd></div></dl>`
  :`<span class="lab">آدرس واریز ${nm(a)} روی ${net}</span><div class="inp ltr" style="display:block;overflow-wrap:anywhere">DEMO-${net.toUpperCase()}-ADDRESS</div><p class="mu sm" style="margin:8px 0 18px">این آدرس واقعی نیست، چیزی به آن نفرستید.</p><form data-f="dep:${a}"><label class="lab" for="am">مقدار برای شبیه‌سازی واریز</label><input class="inp l" id="am" name="q" inputmode="decimal" value="${+(20000000/M.p[a].last).toPrecision(2)}"><div class="err" id="f-err" role="alert"></div><button class="btn pri full">شبیه‌سازی دریافت از شبکه</button></form>`;
 else body=`<form data-f="wd:${a}"><div class="field"><label class="lab" for="to">${a==='IRT'?'شبای مقصد به نام خودتان':'آدرس مقصد'}</label><input class="inp l" id="to" name="to" autocomplete="off" value="${a==='IRT'?'IR•• •••• ۱۲۳۴':'DEMO-MY-WALLET'}" ${a==='IRT'?'readonly':''}></div><div class="row sp"><label class="lab" for="am">مقدار</label><button type="button" class="sm act" data-a="maxwd:${a}">همهٔ موجودی: ${qd(a,C.free(a))}</button></div><input class="inp l" id="am" name="q" ${a==='IRT'?'data-in="grp" inputmode="numeric"':'inputmode="decimal"'}><dl class="kv" style="margin-top:8px"><div><dt>کارمزد برداشت</dt><dd>${amt(a,C.wfee(a))}</dd></div></dl>${u.tfa?`<label class="lab" for="tf">رمز دوم (در این نمونه ${fa(TFA).replace(/٬/g,'')})</label><input class="inp l" id="tf" name="tfa" inputmode="numeric" maxlength="6">`:''}<div class="err" id="f-err" role="alert"></div><button class="btn pri full">ثبت برداشت</button></form>`;
 return U('wallet',`<div class="g2" style="grid-template-columns:minmax(0,1fr)"><div class="card" style="max-width:520px">${sel}${body}</div></div><div class="card"><h3>آخرین واریز و برداشت‌ها</h3>${mine().some(x=>x.kind==='dep'||x.kind==='wd')?txTable(mine().filter(x=>x.kind==='dep'||x.kind==='wd').slice(0,6)):'<div class="empty">هنوز واریز یا برداشتی ندارید.</div>'}</div>`)}
let hf='all';
const history_=()=>U('history',`<div class="card"><div class="row sp wrap" style="margin-bottom:12px"><h3>سوابق</h3><span class="seg">${[['all','همه'],['trade','معامله'],['dep','واریز'],['wd','برداشت']].map(([k,t])=>`<button data-a="hf:${k}" aria-pressed="${hf===k}">${t}</button>`).join('')}</span></div>${txTable(mine().filter(x=>hf==='all'||(hf==='trade'?x.price:x.kind===hf)))}</div>`);
const security=()=>{const u=S().user;return U('security',`<div class="card"><h3>امنیت حساب</h3><div class="item"><div><b>تأیید دومرحله‌ای</b><div class="mu sm">با هر برداشت رمز دوم پرسیده می‌شود.</div></div><button class="sw" role="switch" aria-checked="${u.tfa}" aria-label="تأیید دومرحله‌ای" data-a="tfa"></button></div><div class="item"><div><b>سطح احراز هویت</b><div class="mu sm">${['فقط شمارهٔ موبایل','مشخصات و کارت بانکی','مدارک تأیید شده'][u.lvl]}</div></div>${u.lvl<2?'<a class="btn mini sec" href="#/kyc">ارتقا</a>':'<span class="tag ok">کامل</span>'}</div><div class="item"><div><b>این دستگاه</b><div class="mu sm">نشست فعال همین مرورگر</div></div><button class="btn mini bad" data-a="logout">خروج از حساب</button></div></div><div class="card"><h3>فعالیت‌های حساس</h3>${S().log.length?S().log.slice(0,12).map(l=>`<div class="item"><span>${esc(l.m)}</span><span class="mu sm num">${when(l.t)}</span></div>`).join(''):'<div class="empty">فعالیتی ثبت نشده است.</div>'}</div>`)};
let docs={};
function kyc(){const u=S().user,k=S().kyc.find(k=>k.uid==='me');let b;
 if(u.lvl===0)b=`<h2>مشخصات شما</h2><p class="mu sm" style="margin-bottom:18px">داده‌ها ساختگی‌اند. لطفاً کد ملی یا کارت واقعی وارد نکنید.</p><form data-f="kyc1"><div class="field"><label class="lab" for="n">نام و نام خانوادگی</label><input class="inp" id="n" name="name" maxlength="40" value="مهمان نمونه"></div><div class="field"><label class="lab" for="nc">کد ملی</label><input class="inp l" id="nc" value="۰۰۰۰۰۰۰۰۰۰" readonly></div><div class="field"><label class="lab" for="cd">کارت بانکی</label><input class="inp l" id="cd" value="۶۰۳۷ •••• •••• ۱۲۳۴" readonly></div><div class="err" id="f-err" role="alert"></div><button class="btn pri full">تأیید مشخصات</button></form>`;
 else if(u.lvl===2)b=`<h2>احراز هویت کامل است</h2><p class="mu" style="margin:10px 0 18px">همهٔ امکانات حساب باز است.</p><a class="btn pri full" href="#/trade">خرید و فروش</a>`;
 else if(k?.st==='wait')b=`<h2>مدارک در حال بررسی است</h2><p class="mu" style="margin:10px 0 18px">در نسخهٔ واقعی کارشناس صرافی این مرحله را انجام می‌دهد. اینجا خودتان می‌توانید از سمت مدیر تأییدش کنید.</p><a class="btn pri full" href="#/admin/kyc">رفتن به نمای مدیر</a><a class="btn full" href="#/trade">فعلاً خرید می‌کنم</a>`;
 else b=`<h2>ارسال مدارک</h2><p class="mu sm" style="margin-bottom:8px">برای برداشت رمزارز لازم است. فایل واقعی گرفته نمی‌شود.</p>${[['card','عکس کارت ملی'],['self','عکس چهره با دست‌نوشته']].map(([i,t])=>`<div class="item"><b>${t}</b>${docs[i]?'<span class="tag ok">اضافه شد</span>':`<button class="btn mini sec" data-a="doc:${i}">افزودن عکس نمونه</button>`}</div>`).join('')}<button class="btn pri full" style="margin-top:14px" data-a="kyc2" ${docs.card&&docs.self?'':'disabled'}>ارسال برای بررسی</button>`;
 return top()+`<main class="w"><div class="auth card">${b}</div></main>`}

/* ---------- admin ---------- */
const A=(on,b)=>`<header class="top"><div class="w sp" style="justify-content:space-between">${logo}<div class="row"><span class="tag">پنل مدیریت</span><button class="ic" data-a="theme" aria-label="تغییر حالت روشن و تاریک">${ic(S().theme==='dark'?'sun':'moon')}</button></div></div></header>`+shell(AN,on,b);
const feeAll=()=>['IRT',...SYMS].reduce((s,a)=>s+C.worth(a,C.bal('fee',a)),0);
const wdRows=l=>l.length?l.map(x=>`<div class="item wrap"><div><b>${esc(C.uname(x.uid))}</b> <span class="mu sm">${when(x.t)}</span><div>${amt(x.asset,x.q)} <span class="mu sm">به <span class="ltr">${esc(x.to)}</span></span></div></div><div class="row"><button class="btn mini good" data-a="wdok:${x.id}">تأیید</button><button class="btn mini bad" data-a="wdno:${x.id}">رد</button></div></div>`).join(''):'<div class="empty">برداشتی در انتظار نیست.</div>';
const pendW=()=>S().tx.filter(x=>x.st==='wait');
function adm(){const tr=S().tx.filter(x=>x.price);return A('admin',`<div class="stats">${[['حجم معاملات',tm(tr.reduce((s,x)=>s+x.irt,0))],['درآمد کارمزد',tm(feeAll())],['برداشت در انتظار',fa(pendW().length)],['مدارک در انتظار',fa(S().kyc.filter(k=>k.st==='wait').length)]].map(([a,b])=>`<div><span class="mu sm">${a}</span><b>${b}</b></div>`).join('')}</div><div class="card"><h3>برداشت‌های در انتظار</h3>${wdRows(pendW().slice(0,3))}</div><div class="card"><h3>آخرین تراکنش‌های کاربران</h3>${txTable([...S().tx].sort((a,b)=>b.t-a.t).slice(0,12),1)}</div>`)}
const admKyc=()=>A('admin/kyc',`<div class="card"><h3>درخواست‌های احراز هویت</h3>${[...S().kyc].reverse().map(k=>`<div class="item wrap"><div><b>${esc(C.uname(k.uid))}</b> <span class="mu sm">${when(k.t)}</span><div class="mu sm">کارت ملی و عکس چهره (نمونه)</div></div>${k.st==='wait'?`<div class="row"><button class="btn mini good" data-a="kyok:${k.uid}">تأیید</button><button class="btn mini bad" data-a="kyno:${k.uid}">رد</button></div>`:`<span class="tag ${k.st==='ok'?'ok':'no'}">${k.st==='ok'?'تأیید شد':'رد شد'}</span>`}</div>`).join('')}</div>`);
const admWd=()=>A('admin/wd',`<div class="card"><h3>در انتظار تأیید</h3>${wdRows(pendW())}</div><div class="card"><h3>بررسی‌شده</h3>${S().tx.some(x=>x.kind==='wd'&&x.st!=='wait')?txTable(S().tx.filter(x=>x.kind==='wd'&&x.st!=='wait').reverse(),1):'<div class="empty">هنوز موردی بررسی نشده است.</div>'}</div>`);
const admCoins=()=>{const c=S().cfg;return A('admin/coins',`<div class="card"><h3>کارمزد و سقف</h3><p class="mu sm" style="margin-bottom:16px">تغییرها همان لحظه روی قیمت و معاملهٔ کاربر اثر می‌گذارد.</p><form data-f="cfg" class="row wrap" style="align-items:end">${[['fee','کارمزد معامله (٪)',c.fee],['spread','فاصلهٔ قیمت خرید و فروش از بازار (٪)',c.spread],['max','سقف هر معامله (تومان)',c.max]].map(([k,t,v])=>`<div style="flex:1 1 180px"><label class="lab" for="c-${k}">${t}</label><input class="inp l" id="c-${k}" name="${k}" inputmode="decimal" ${k==='max'?'data-in="grp"':''} value="${fa(v,2)}"></div>`).join('')}<button class="btn pri" style="min-height:48px">ذخیره</button></form><div class="err" id="f-err" role="alert"></div></div><div class="card"><h3>ارزها</h3><div class="tw"><table><thead><tr><th>ارز</th><th class="hm">قیمت خرید کاربر</th><th class="hm">قیمت فروش کاربر</th><th>موجودی صرافی</th><th>معامله</th></tr></thead><tbody>${SYMS.map(s=>`<tr><td>${coin(s)}</td><td class="num hm">${pr(C.quote(s,'buy'))}</td><td class="num hm">${pr(C.quote(s,'sell'))}</td><td class="num">${qd(s,C.bal('house',s))}</td><td><button class="sw" role="switch" aria-checked="${c.on[s]}" aria-label="معاملهٔ ${nm(s)}" data-a="coin:${s}"></button></td></tr>`).join('')}</tbody></table></div></div>`)};
const acc=a=>{const [u,k]=a.split(':');return a==='house'?'موجودی صرافی':a==='fee'?'درآمد کارمزد':a==='outside'?'بیرون از سیستم (بانک یا شبکه)':`${esc(C.uname(u))}، ${k==='free'?'قابل استفاده':'مسدود'}`};
const LK={buy:'خرید',sell:'فروش',dep:'واریز',hold:'مسدود شدن برداشت',settle:'انجام برداشت',release:'برگشت برداشت ردشده',open:'موجودی اولیه'};
const admLed=()=>{const l=S().ledger,sum={};l.forEach(e=>e.lines.forEach(([,a,v])=>sum[a]=C.r8((sum[a]||0)+v)));const ok=Object.values(sum).every(v=>v===0);return A('admin/ledger',`<div class="note row sp wrap"><span><b>${ok?'دفترکل تراز است.':'دفترکل تراز نیست.'}</b> جمع همهٔ ${fa(l.length)} سند برای هر ارز ${ok?'صفر است':'صفر نیست'}.</span><span class="tag ${ok?'ok':'no'}">${ok?'اختلاف: ۰':'نیاز به بررسی'}</span></div><div class="card"><h3>سندهای اخیر</h3>${[...l].filter(e=>e.kind!=='open').sort((a,b)=>b.t-a.t).slice(0,20).map(e=>`<div class="led"><div class="row sp"><b>${LK[e.kind]}</b><span class="mu sm num">سند ${fa(e.tx).replace(/٬/g,'')}، ${when(e.t)}</span></div><div class="tw"><table><thead><tr><th>حساب</th><th class="e">کم شد</th><th class="e">اضافه شد</th></tr></thead><tbody>${e.lines.map(([a,s,v])=>`<tr><td>${acc(a)}</td><td class="e">${v<0?amt(s,-v):''}</td><td class="e">${v>0?amt(s,v):''}</td></tr>`).join('')}</tbody></table></div></div>`).join('')}</div>`)};

/* ---------- router ---------- */
let lastUser='#/';
function render(keep){
 const [a='',b,c]=location.hash.replace(/^#\/?/,'').split('/');view=b&&a==='admin'?a+'/'+b:a;
 const guard=['panel','trade','wallet','history','security','kyc'].includes(a);
 if(guard&&!S().user){sessionStorage.next=location.hash;location.replace('#/login');return}
 if(!admin()&&!guard===false)lastUser=location.hash;
 if(a==='trade'&&COINS[b])D.sym=b;if(!keep){D.lock=null;clearInterval(lockT)}
 const R={'':home,markets,login,otp:()=>ph?otp():login(),panel,history:history_,security,kyc,wallet:()=>wallet(b,c),coin:()=>COINS[b]?coinPage(b):markets(),
  trade:()=>U('trade',kycNote()+`<div class="g2"><div class="card hm"><div class="row sp"><h3>قیمت‌ها</h3><span class="mu sm" data-feed>${feed()}</span></div><div class="tw"><table><thead><tr><th>ارز</th><th>قیمت</th><th>امروز</th><th></th></tr></thead><tbody>${SYMS.map(s=>`<tr><td>${coin(s)}</td><td>${price(s)}</td><td data-c="${s}">${pct(M.p[s].chg)}</td><td class="e"><button class="btn mini sec" data-a="pick:${s}">انتخاب</button></td></tr>`).join('')}</tbody></table></div></div>${dealBox()}</div>`),
  admin:()=>({kyc:admKyc,wd:admWd,coins:admCoins,ledger:admLed}[b]||adm)()}[a]||home;
 $('#app').innerHTML=R();chrome();if(!keep)scrollTo(0,0);if(a==='coin')drawChart(D.sym);C.save();
}
addEventListener('hashchange',()=>{modal('');render()});
addEventListener('resize',()=>{if(view==='coin')drawChart(D.sym)});

const ACT={
 theme(){const s=S();s.theme=s.theme==='dark'?'light':'dark';document.documentElement.dataset.theme=s.theme;render(1)},
 as(v){go(v==='admin'?'#/admin':S().user?'#/panel':lastUser)},
 reset(){modal(`<h3>همه‌چیز از نو شروع شود؟</h3><p class="mu" style="margin:8px 0 18px">حساب و تراکنش‌های آزمایشی این مرورگر پاک می‌شود.</p><div class="row"><button class="btn pri" style="flex:1" data-a="resetok">شروع از نو</button><button class="btn gh" data-a="close">نه</button></div>`)},
 resetok(){C.reset(S().theme);docs={};modal('');go('#/');toast('نمونه از نو آماده شد')},close(){modal('')},
 sample(){if(!S().tx.some(x=>x.uid==='me'))C.sampleUser();C.log('ورود به حساب');C.save();go('#/panel')},
 logout(){S().user=null;S().tx=S().tx.filter(x=>x.uid!=='me');S().ledger=S().ledger.filter(e=>!e.lines.some(l=>l[0].startsWith('me:')));S().kyc=S().kyc.filter(k=>k.uid!=='me');S().log=[];docs={};go('#/')},
 side(v){D.side=v;D.lock=null;redeal()},pick(s){D.sym=s;D.lock=null;redeal();$('#deal').scrollIntoView({block:'nearest'})},
 pct(p){if(D.side==='buy'){D.last='irt';D.irt=Math.floor(C.free('IRT')*p/100)}else{D.last='q';D.q=p==='100'?C.free(D.sym):C.free(D.sym)*p/100}redeal()},
 lock(){const s=S();if(!s.user)return go('#/login');if(s.user.lvl<1)return go('#/kyc');const px=C.quote(D.sym,D.side),c=C.calc(D.sym,D.side,px,D.last==='irt'?{irt:D.irt}:{q:D.q}),e=checkDeal(c);if(e)return derr(e);D.lock={price:px,end:Date.now()+20000,c,sym:D.sym,side:D.side};redeal();tickLock()},
 unlock(){D.lock=null;redeal()},
 confirm(){const L=D.lock;if(!L||Date.now()>L.end)return;const e=checkDeal(L.c);if(e)return derr(e);D.lock=null;const x=C.trade(L.sym,L.side,L.price,L.c);C.log(`${TK[x.kind]} ${nm(x.asset)}`);D.last='irt';D.irt=5000000;render(1);
  modal(`<h2>${TK[x.kind]} انجام شد</h2><dl class="kv" style="margin:14px 0"><div><dt>مقدار</dt><dd>${amt(x.asset,x.q)}</dd></div><div><dt>مبلغ</dt><dd>${tm(x.irt)}</dd></div><div><dt>قیمت قفل‌شده</dt><dd>${tm(x.price)}</dd></div><div><dt>کارمزد</dt><dd>${tm(x.fee)}</dd></div></dl><div class="row"><button class="btn pri" style="flex:1" data-a="go:#/panel">دیدن دارایی‌ها</button><button class="btn gh" data-a="close">بستن</button></div>`)},
 ms(v){ms=v;render(1)},res(v){cres=v;$$('[data-a^="res:"]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.a==='res:'+v));drawChart(D.sym)},hf(v){hf=v;render(1)},net(v){net=v;render(1)},go(h){modal('');go(h)},
 maxwd(a){$('#am').value=a==='IRT'?fa(C.free(a)):fa(C.free(a),8)},
 tfa(){const u=S().user;if(u.tfa)return modal(`<h3>تأیید دومرحله‌ای خاموش شود؟</h3><p class="mu" style="margin:8px 0 18px">بعد از آن برداشت بدون رمز دوم انجام می‌شود.</p><div class="row"><button class="btn bad" style="flex:1" data-a="tfaset">خاموش کن</button><button class="btn gh" data-a="close">نه</button></div>`);ACT.tfaset()},
 tfaset(){const u=S().user;u.tfa=!u.tfa;C.log(u.tfa?'روشن شدن تأیید دومرحله‌ای':'خاموش شدن تأیید دومرحله‌ای');modal('');render(1);toast(u.tfa?'تأیید دومرحله‌ای روشن شد':'تأیید دومرحله‌ای خاموش شد')},
 doc(i){docs[i]=1;render(1)},kyc2(){S().kyc=S().kyc.filter(k=>k.uid!=='me');S().kyc.push({uid:'me',t:Date.now(),st:'wait'});C.log('ارسال مدارک');docs={};render()},
 kyok(u){S().kyc.find(k=>k.uid===u).st='ok';if(u==='me'&&S().user)S().user.lvl=2;render(1);toast('مدارک تأیید شد')},kyno(u){S().kyc.find(k=>k.uid===u).st='no';render(1);toast('مدارک رد شد')},
 wdok(i){C.settle(i,true);render(1);toast('برداشت تأیید شد')},wdno(i){C.settle(i,false);render(1);toast('برداشت رد شد و مبلغ به کاربر برگشت')},
 coin(s){const o=S().cfg.on;o[s]=!o[s];render(1);toast(`معاملهٔ ${nm(s)} ${o[s]?'باز':'بسته'} شد`)}
};
document.addEventListener('click',e=>{
 if(e.target.id==='modal')return modal('');
 const b=e.target.closest('[data-a]');if(b){const v=b.dataset.a,i=v.indexOf(':');return ACT[i<0?v:v.slice(0,i)](i<0?undefined:v.slice(i+1))}
 const to=e.target.closest('[data-to]');if(to)return setTimeout(()=>$('#'+to.dataset.to)?.scrollIntoView(),60);
 const r=e.target.closest('[data-go]');if(r&&!e.target.closest('a'))go(r.dataset.go)});
addEventListener('keydown',e=>{if(e.key==='Escape')modal('')});
document.addEventListener('input',e=>{const k=e.target.dataset.in;if(!k)return;
 if(k==='mq'){mq=e.target.value;$('#mk').innerHTML=market(mlist());return}
 if(k==='q'){D.last='q';D.q=val(e.target.value);return syncDeal('q')}
 const v=val(e.target.value);e.target.value=v?fa(Math.floor(v)):'';if(k==='irt'){D.last='irt';D.irt=Math.floor(v);syncDeal('irt')}});
document.addEventListener('change',e=>{const k=e.target.dataset.ch;if(!k)return;if(k==='sym'){if(D.last==='q'){const c=C.calc(D.sym,D.side,C.quote(D.sym,D.side),{q:D.q});D.last='irt';D.irt=c.irt}D.sym=e.target.value;if(view==='coin')go('#/coin/'+D.sym);else redeal()}else go(`#/wallet/${k.split(':')[1]}/${e.target.value}`)});
document.addEventListener('submit',e=>{e.preventDefault();const [f,a]=e.target.dataset.f.split(':'),d=Object.fromEntries(new FormData(e.target)),err=m=>{$('#f-err').textContent=m},u=S().user;
 if(f==='phone'){const p=en(d.phone).replace(/\D/g,'');if(!/^09\d{9}$/.test(p))return err('شماره باید ۱۱ رقم باشد و با ۰۹ شروع شود.');ph=p;return go('#/otp')}
 if(f==='otp'){if(en(d.code)!==OTP)return err('کد درست نیست. کد نمونه بالای همین فرم نوشته شده.');if(!u)S().user={phone:ph,name:'',card:'۶۰۳۷ •••• •••• ۱۲۳۴',lvl:0,tfa:false};C.log('ورود به حساب');const n=sessionStorage.next;delete sessionStorage.next;return go(S().user.lvl?n||'#/panel':'#/kyc')}
 if(f==='kyc1'){const n=d.name.trim();if(n.length<3)return err('نام را کامل بنویسید.');u.name=n;u.lvl=1;C.log('تأیید مشخصات');go('#/wallet/dep/IRT');return toast('مشخصات تأیید شد، حالا کیف پول را شارژ کنید')}
 if(f==='cfg'){const fee=val(d.fee),sp=val(d.spread),mx=Math.floor(val(d.max));if(fee>5||sp>5)return err('کارمزد و فاصلهٔ قیمت باید بین ۰ تا ۵ درصد باشد.');if(mx<100000)return err('سقف معامله باید حداقل ۱۰۰ هزار تومان باشد.');Object.assign(S().cfg,{fee,spread:sp,max:mx});render(1);return toast('ذخیره شد')}
 let q=val(d.q);q=a==='IRT'?Math.floor(q):C.r8(q);if(!q)return err('مقدار را وارد کنید.');
 if(f==='dep'){if(C.worth(a,q)>2e9)return err('سقف واریز در این نمونه ۲ میلیارد تومان است.');if(C.worth(a,q)<50000)return err('حداقل واریز معادل ۵۰ هزار تومان است.');C.deposit(a,q,net);C.log(`واریز ${nm(a)}`);render(1);return toast('واریز به کیف پول اضافه شد')}
 if(f==='wd'){if(q>C.free(a))return err('مقدار بیشتر از موجودی قابل استفاده است.');if(q<=C.wfee(a)*2)return err('مقدار باید بیشتر از دو برابر کارمزد برداشت باشد.');if(a!=='IRT'&&d.to.trim().length<8)return err('آدرس مقصد کوتاه است.');if(u.tfa&&en(d.tfa)!==TFA)return err('رمز دوم درست نیست.');C.withdraw(a,q,net,d.to.trim());C.log(`درخواست برداشت ${nm(a)}`);render(1);toast('درخواست ثبت شد و مبلغ تا تأیید مدیر مسدود است')}});

/* ---------- live prices ---------- */
async function live(){if(document.hidden)return;const old=Object.fromEntries(SYMS.map(s=>[s,M.p[s].last]));await C.pull();
 $$('[data-p]').forEach(e=>{const s=e.dataset.p,n=M.p[s].last;if(n!==old[s]){e.textContent=pr(n);e.classList.remove('fl-u','fl-d');void e.offsetWidth;e.classList.add(n>old[s]?'fl-u':'fl-d')}});
 $$('[data-c]').forEach(e=>e.innerHTML=pct(M.p[e.dataset.c].chg));$$('[data-r]').forEach(e=>e.innerHTML=range(e.dataset.r));$$('[data-feed]').forEach(e=>e.textContent=feed());
 if($('#deal')&&!D.lock){const f=document.activeElement?.id;syncDeal(f==='d-irt'?'irt':f==='d-q'?'q':D.last)}}
document.addEventListener('visibilitychange',live);
render();live();setInterval(live,30000);
document.fonts.ready.then(()=>{if(view==='coin')drawChart(D.sym)});
