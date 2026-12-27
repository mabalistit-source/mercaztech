{
'use strict';
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const main=$('#main'), root=document.documentElement, M=window.MATERIALS, byId=id=>M.find(m=>m.id===id);
const J=window.JOURNEY;
const P=window.PROGRAMS||[], T=window.TRACKS||{}, FR=window.FRAMES;
const DIR='merkaztech-materials/', G=['ה׳','ו׳','ז׳','ח׳','ט׳','י׳','י״א','י״ב'];
const mq=matchMedia('(prefers-reduced-motion:reduce)'), still=()=>mq.matches||root.classList.contains('still');
const say=t=>{$('#live').textContent='';setTimeout(()=>$('#live').textContent=t,60)};

/* ---------- accessibility settings (kept in this browser only) ---------- */
let opt={fs:100};try{opt={...opt,...JSON.parse(localStorage.getItem('mm-a11y')||'{}')}}catch{}
function applyOpt(){
  root.style.fontSize=opt.fs===100?'':1.125*opt.fs+'%';$('#fsOut').textContent=opt.fs+'%';
  for(const b of $$('.sw')){const on=!!opt[b.dataset.opt];b.setAttribute('aria-pressed',on);root.classList.toggle(b.dataset.opt,on)}
  try{localStorage.setItem('mm-a11y',JSON.stringify(opt))}catch{}
  requestAnimationFrame(()=>{fitAll();for(const s of seqs)s.settle()});
}
const panel=$('#a11y'),pb=$('#a11yBtn');
const toggle=o=>{panel.hidden=!o;pb.setAttribute('aria-expanded',o);(o?$('#a11yX'):pb).focus()};
pb.onclick=()=>toggle(panel.hidden);$('#a11yX').onclick=()=>toggle(false);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.hidden)toggle(false)});
panel.addEventListener('focusout',e=>{if(e.relatedTarget&&!panel.contains(e.relatedTarget)&&e.relatedTarget!==pb){panel.hidden=true;pb.setAttribute('aria-expanded',false)}});
$('#fsUp').onclick=()=>{opt.fs=Math.min(200,opt.fs+10);applyOpt()};$('#fsDown').onclick=()=>{opt.fs=Math.max(80,opt.fs-10);applyOpt()};
for(const b of $$('.sw'))b.onclick=()=>{opt[b.dataset.opt]=!opt[b.dataset.opt];applyOpt()};
$('#a11yReset').onclick=()=>{opt={fs:100};applyOpt();say('ההגדרות אופסו')};

/* ---------- fitted headlines: every line fills the block, stacked by its real ink ---------- */
const cx=document.createElement('canvas').getContext('2d');
function fit(el){
  const W=el.clientWidth;if(!W)return;const cap=+el.dataset.cap||1e4;
  const fam=root.classList.contains('plain')?'Arial':'NSH';let first=true;
  for(const s of el.children){
    cx.font=`900 200px ${fam}, Arial`;const m=cx.measureText(s.textContent),k=1/200;
    const w=m.width*k*.985, size=Math.min(W/w,cap*innerHeight/100);
    const A=m.fontBoundingBoxAscent*k,D=m.fontBoundingBoxDescent*k,base=.5+(A-D)/2,a=m.actualBoundingBoxAscent*k,d=m.actualBoundingBoxDescent*k;
    s.style.fontSize=size+'px';s.style.marginTop=(-(base-a)*size+(first?0:Math.max(10,W*.022)))+'px';s.style.marginBottom=-(1-base-d)*size+'px';first=false;
  }
}
const fitAll=()=>$$('.fit').forEach(fit);
const lines=(m,cap=60)=>`<span class="fit" data-cap="${cap}"${m.ltr?' dir="ltr" lang="en"':''}>${m.lines.map(l=>`<span>${l}</span>`).join(' ')}</span>`;

/* ---------- sculptures: rendered frame sequences, turned by scroll, drag or slider ---------- */
let seqs=[];
class Seq{
  constructor(el){
    this.el=el;this.id=el.dataset.id;this.n=FR[this.id].n;this.c=$('canvas',el);this.g=this.c.getContext('2d');this.im=[];this.v=0;this.t=0;this.hand=null;this.last=-1;
    const{w,h}=FR[this.id];this.c.width=w;this.c.height=h;el.style.aspectRatio=w+'/'+h;
    this.rest=this.id==='hero'?this.n-1:this.id==='journey'?5:byId(this.id).rest;this.v=this.t=this.id==='hero'&&!still()?0:this.rest;
    this.load(this.v|0).then(()=>this.draw());
    this.io=new IntersectionObserver(e=>{this.near=e[0].isIntersecting;if(this.near&&!this.all){this.all=1;for(let i=0;i<this.n;i++)this.load(i);if(this.id==='hero')this.intro()}},{rootMargin:'70% 0px'});this.io.observe(el);
    if(el.classList.contains('drag')){let x0,v0;el.addEventListener('pointerdown',e=>{x0=e.clientX;v0=this.t;el.setPointerCapture(e.pointerId)});el.addEventListener('pointermove',e=>{if(x0==null)return;this.set(v0+(e.clientX-x0)/el.clientWidth*this.n)});const up=()=>x0=null;el.addEventListener('pointerup',up);el.addEventListener('pointercancel',up)}
  }
  load(i){return this.im[i]?.p||(this.im[i]={},this.im[i].p=new Promise(r=>{const m=new Image;m.onload=()=>{this.im[i].m=m;r();if(Math.round(this.v)===i)this.draw(1)};m.onerror=r;m.src=`${DIR}${this.id}/${i}.webp`}))}
  draw(f){let i=Math.round(this.v);if(i===this.last&&!f)return;let m=this.im[i]?.m;if(!m)return;this.last=i;this.g.clearRect(0,0,this.c.width,this.c.height);this.g.drawImage(m,0,0)}
  set(v){this.hand=this.t=Math.max(0,Math.min(this.n-1,v));if(still()){this.v=this.t;this.draw()}const r=$('#turn');if(r&&this.main)r.value=Math.round(this.t)}
  intro(){if(still())return;Promise.all([...Array(this.n)].map((_,i)=>this.load(i))).then(()=>{const s=performance.now(),go=n=>{const k=Math.min(1,(n-s)/1700);this.t=this.v=(1-(1-k)**3)*(this.n-1);this.draw();if(k<1)requestAnimationFrame(go);else this.ready=1};requestAnimationFrame(go)})}
  settle(){if(still()&&this.hand==null){this.v=this.t=this.rest;this.load(this.rest).then(()=>this.draw(1))}}
  tick(){
    if(!this.near||still())return;
    if(this.hand==null){const r=this.el.getBoundingClientRect(),vh=innerHeight;
      if(this.id==='hero'){if(!this.ready)return;this.t=(this.n-1)*(1-.45*Math.max(0,Math.min(1,-r.top/r.height+.1)))}
      else{const p=(vh-r.top)/(vh+r.height);this.t=Math.max(0,Math.min(1,(p-.18)/.5))*(this.n-1)}}
    this.v+=(this.t-this.v)*.18;if(Math.abs(this.t-this.v)<.02)this.v=this.t;this.draw();
  }
  kill(){this.io.disconnect()}
}
const loop=()=>{for(const s of seqs)s.tick();requestAnimationFrame(loop)};requestAnimationFrame(loop);
const seq=(id,alt,drag)=>`<div class="seq${drag?' drag':''}" data-id="${id}"><canvas ${alt?`role="img" aria-label="${alt}"`:'aria-hidden="true"'}></canvas></div>`;

/* ---------- icons, drawn from the sculptures ---------- */
const spikes=(()=>{let d='';for(let i=0;i<28;i++){const a=i*Math.PI/14,r=i%2?20:46;d+=(i?'L':'M')+(50+r*Math.cos(a)).toFixed(1)+' '+(50+r*Math.sin(a)).toFixed(1)}return d+'Z'})();
let gid=0;
const ic=k=>{const g='g'+(++gid),f=`url(#${g})`;const s={
expl:`<circle cx="50" cy="50" r="38" fill="none" stroke="${f}" stroke-width="13"/><circle cx="50" cy="50" r="24" fill="#fff" fill-opacity=".45"/><path d="M36 46a16 16 0 0114-12" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`,
ach:`<path d="M6 74h88v18H6zM19 53h62v18H19zM32 32h36v18H32zM43 11h14v18H43z" fill="${f}"/>`,
soc:`<circle cx="29" cy="63" r="25" fill="#2f6f7a"/><circle cx="71" cy="63" r="25" fill="#fff" fill-opacity=".6"/><circle cx="50" cy="29" r="24" fill="${f}"/>`,
kil:`<path d="${spikes}" fill="${f}"/><circle cx="50" cy="50" r="13" fill="#10242a"/>`}[k];
return`<svg viewBox="0 0 100 100" aria-hidden="true"><defs><linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbfdfd"/><stop offset=".36" stop-color="#b9c6ca"/><stop offset=".5" stop-color="#22383f"/><stop offset=".62" stop-color="#8fa0a6"/><stop offset="1" stop-color="#eef2f2"/></linearGradient></defs>${s}</svg>`};
const hat=c=>{const g='g'+(++gid);return`<svg viewBox="0 0 120 74" aria-hidden="true"><defs><linearGradient id="${g}" x1="0" x2="1" y2=".25"><stop stop-color="#fff" stop-opacity=".55"/><stop offset=".3" stop-color="#fff" stop-opacity="0"/><stop offset=".85" stop-color="#000" stop-opacity=".28"/></linearGradient></defs><g fill="${c}"><path d="M27 56C26 22 30 4 60 4s34 18 33 52z"/><ellipse cx="60" cy="57" rx="58" ry="14"/></g><g fill="url(#${g})"><path d="M27 56C26 22 30 4 60 4s34 18 33 52z"/><ellipse cx="60" cy="57" rx="58" ry="14"/></g><path d="M27 48q33 13 66 0v8q-33 13-66 0z" fill="#dfe6e8"/><path d="M27 50q33 13 66 0" fill="none" stroke="#10242a" stroke-opacity=".5"/></svg>`};

/* ---------- views ---------- */
const ext='<span class="sr"> (עמוד נפרד)</span>';
const btn=m=>`<a class="btn" href="${m.url}">${m.open}<span class="sr">: ${m.title}</span></a>`;
function home(){
  const slide=m=>`<section class="slide s-${m.id}${m.dark?' dark':''}" style="--field:${m.field}" aria-labelledby="t-${m.id}">
  <h2 class="ttl" id="t-${m.id}">${lines(m,{games:36,canvas:34,prep:27,teachers:38,creative:46,hats:36}[m.id])}</h2>${seq(m.id,m.alt)}
  <div class="info"><p>${m.short}</p><div class="acts">${btn(m)}<a class="lnk" href="#${m.id}">מה יש בפנים<span class="sr">: ${m.title}</span></a></div></div></section>`;
  const cnt=(t,g)=>P.filter(p=>p.t===t&&p.g.includes(g)).length;
  return`<section class="hero"><h1><span class="w1 fit" data-cap="62"><span>חומר</span></span>${seq('hero')}<span class="sr">למחר</span></h1>
  <div class="lede"><p>שישה חומרי לימוד אינטראקטיביים של המרכז הטכנולוגי אשדוד. פותחים בדפדפן, מקרינים בכיתה ומתחילים.</p><a class="btn" href="#index">לבחירת חומר</a></div></section>
  <section class="index" id="index" aria-labelledby="ixh"><h2 id="ixh" tabindex="-1">מה מלמדים היום?</h2><ul>${M.map(m=>`<li><a class="nm" href="#${m.id}" style="--c:${m.dark?'#9fd0d2':m.field}"${m.ltr?' lang="en"':''}>${m.title}</a><a class="lnk" href="${m.url}">${m.open}<span class="sr">: ${m.title}</span></a></li>`).join('')}<li class="ex"><a class="nm" href="#journey" style="--c:#9fbec2"><small>משחק העשרה על המרכז</small>${J.title}</a><a class="lnk" href="${J.url}">${J.open}<span class="sr">: ${J.title}</span></a></li></ul></section>
  ${M.map(slide).join('')}
  ${P.length?`<section class="programs" id="programs" aria-labelledby="prh"><div class="head"><div class="big39" aria-hidden="true">${P.length}</div><div><h2 id="prh" tabindex="-1">${P.length} תכניות במרכז עצמו</h2><p>חומרי הלימוד הם ההתחלה. התכניות מתאימות מכיתה ה׳ ועד י״ב. כל כדור מראה כמה תכניות מתאימות לכיתה בתחום.</p><a class="lnk" href="merkaztech-catalog-show.html">לקטלוג המלא ולמחירים</a></div></div>
  <table class="mx"><caption class="sr">מספר התכניות המתאימות לכל כיתה, לפי תחום</caption><thead><tr><th scope="col">תחום</th>${G.map(g=>`<th scope="col"><span class="sr">כיתה </span>${g}</th>`).join('')}</tr></thead><tbody>${Object.entries(T).map(([k,t])=>`<tr><th scope="row">${t.name}</th>${G.map((g,i)=>{const n=cnt(k,i+5);return`<td>${n?`<span class="ball" style="--n:${n}">${n}</span>`:'<span class="zero">0</span>'}</td>`}).join('')}</tr>`).join('')}</tbody></table></section>`:''}
  <section class="jr" id="journey" aria-labelledby="jrh"><div class="jh"><div><p class="tag">משחק העשרה על המרכז</p><h2 id="jrh" tabindex="-1"><span>המסע</span> של המרכז הטכנולוגי</h2></div><div class="info"><p>${J.short}</p><a class="btn" href="${J.url}">${J.open}<span class="sr">: ${J.title}</span></a></div></div>${seq('journey',J.alt)}</section>
  <section class="contact" id="contact" aria-labelledby="cth"><div class="l"><h2 id="cth" tabindex="-1" aria-label="נבנה יחד שיעור"><span class="fit" data-cap="30" aria-hidden="true"><span>נבנה</span><span>יחד</span><span>שיעור</span></span></h2><p>רוצים סדנה במרכז, הדרכה לצוות או עזרה בהפעלת אחד החומרים? כתבו לנו ונחזור אליכם.</p></div>
  <div><form id="form" novalidate>
   <div><label for="fName">שם מלא (חובה)</label><input id="fName" type="text" autocomplete="name" required maxlength="80"></div>
   <div><label for="fOrg">בית ספר או מסגרת</label><input id="fOrg" type="text" autocomplete="organization" maxlength="120"></div>
   <div><label for="fPhone">טלפון</label><input id="fPhone" type="tel" autocomplete="tel" maxlength="30" aria-describedby="need"></div>
   <div><label for="fMail">מייל</label><input id="fMail" type="email" autocomplete="email" maxlength="160" aria-describedby="need"></div>
   <p class="full" id="need">צריך למלא לפחות אחד: טלפון או מייל.</p>
   <fieldset class="full"><legend>על מה תרצו לדבר?</legend><div class="chk">${[...M.map(m=>m.title),'נגישות האתר'].map((t,i)=>`<label><input type="checkbox" id="k${i}" name="k" value="${t}"><span>${t}</span></label>`).join('')}</div></fieldset>
   <div class="full"><label for="fMsg">מה חשוב שנדע?</label><textarea id="fMsg" rows="4" maxlength="2500"></textarea></div>
   <div class="hp" aria-hidden="true"><label for="fSite">אתר</label><input id="fSite" type="text" tabindex="-1" autocomplete="off"></div>
   <p class="full" id="msg" role="alert"></p>
   <div class="full"><button class="btn" id="send">שליחת הפנייה</button><p>הפרטים ישמשו רק כדי לחזור אליכם.</p></div>
  </form><div id="sent" tabindex="-1" hidden><h3 style="font-size:2.4rem">הפנייה נשלחה</h3><p id="sentT"></p></div></div></section>`;
}
function page(m){
  const i=M.indexOf(m),nx=M[(i+1)%M.length],pr=m.prog&&P.find(p=>p.id===m.prog);
  const cap={games:30,canvas:30,prep:25,teachers:32,creative:40,hats:32}[m.id];
  return`<article class="p-${m.id}" style="--field:${m.field}"><section class="open${m.dark?' dark':''}" style="--field:${m.field}"><a class="back lnk" href="#index">כל חומרי הלימוד</a>
  <h1 tabindex="-1">${lines(m,cap)}</h1>
  <div class="seqw">${seq(m.id,m.alt,1)}<div class="spin"><label for="turn">סיבוב</label><input type="range" id="turn" min="0" max="${FR[m.id].n-1}" value="${m.rest}" dir="ltr"></div></div>
  <div class="info"><p>${m.short}</p>${btn(m)}</div></section>
  <section class="do"><h2>מה עושים שם</h2><ol>${m.acts.map(a=>`<li><span class="n">${a[0]}</span><span class="u">${a[1]}</span><div><h3>${a[2]}</h3><p>${a[3]}</p></div></li>`).join('')}</ol></section>
  ${SIG[m.id].html(m)}
  ${pr?`<section class="wk${m.dark?' d':''}"><div><h2>יש גם סדנה במרכז</h2><p style="margin-top:14px">${pr.title}</p></div><div><dl><div><dt>כיתות</dt><dd>${G[pr.g[0]-5]} עד ${G[pr.g.at(-1)-5]}</dd></div><div><dt>משך</dt><dd>${pr.h}</dd></div><div><dt>עלות לתלמיד</dt><dd>${pr.price} ₪</dd></div></dl><p style="margin-top:20px"><a class="lnk" href="merkaztech-catalog-show.html">לקטלוג התכניות</a></p></div></section>`:''}
  <a class="next${nx.dark?' dark':''}" style="--field:${nx.field}" href="#${nx.id}"><small>החומר הבא</small><strong${nx.ltr?' lang="en"':''}>${nx.title}</strong></a></article>`;
}
function access(){
  const c=window.ACCESS_CONTACT||{},has=c.name||c.phone||c.email;
  return`<article class="doc"><a class="lnk" href="#home">לעמוד הבית</a><h1 tabindex="-1">הצהרת נגישות</h1>
  <p>המרכז הטכנולוגי אשדוד רוצה שכל אחת ואחד יוכלו להשתמש באתר. האתר ״חומר למחר״ נבנה לפי דרישות תקן ישראלי 5568 ברמה AA, המבוסס על הנחיות WCAG.</p>
  <h2>מה יש באתר</h2><ul><li>הפעלה מלאה במקלדת, עם סימון ברור של המיקום וקישור לדילוג לתוכן.</li><li>מבנה כותרות, שמות לשדות ותיאורים לתמונות, עבור קוראי מסך.</li><li>ניגודיות של 4.5:1 לפחות בין הטקסט לרקע.</li><li>הגדלת טקסט עד 200%, ניגודיות גבוהה, הדגשת קישורים וגופן פשוט ומרווח, דרך כפתור ״נגישות״.</li><li>עצירת תנועה, גם באופן אוטומטי למי שביקש זאת בהגדרות המכשיר.</li><li>התאמה לטלפון, לטאבלט ולמחשב.</li></ul>
  <h2>מה עוד לא מושלם</h2><p>חומרי הלימוד ומשחק ההעשרה נפתחים בעמודים נפרדים, והתאמת הנגישות שלהם עדיין לא נבדקה במלואה. ציור חופשי ופעילויות עם שעון עשויים להיות קשים להפעלה עם טכנולוגיה מסייעת. אם נתקלתם בקושי, כתבו לנו ונמצא דרך אחרת להעביר את הפעילות.</p>
  <h2>פנייה בנושא נגישות</h2>${has?`<p>${[c.name&&'רכז/ת הנגישות: '+c.name,c.phone&&'טלפון: '+c.phone,c.email&&'מייל: '+c.email].filter(Boolean).join('<br>')}</p>`:''}<p>אפשר לכתוב לנו ב<a href="#contact">טופס הפנייה</a> ולבחור ״נגישות האתר״. ספרו באיזה עמוד הייתם, מה ניסיתם לעשות ובאיזה דפדפן.</p>
  <p style="margin-top:1.6em">ההצהרה עודכנה בדצמבר 2026.</p></article>`;
}

/* ---------- signature infographic of each material ---------- */
const press=(bs,i)=>bs.forEach((b,j)=>b.setAttribute('aria-pressed',i===j));
const SIG={
games:{html:()=>`<section class="sig"><h2>ארבעה שחקנים נכנסים למשחק</h2><p class="sub">לכל אחד סיבה אחרת לשחק. בחרו שחקן כדי להכיר אותו.</p><div class="pl" data-on="0">${PLAYERS.map((p,i)=>`<div><button type="button" aria-expanded="false" aria-controls="pb${i}">${ic(p.ic)}<span>${p.n}</span></button><div class="bd" id="pb${i}" hidden><p>${p.d}.</p><blockquote>״${p.q}״</blockquote><ul>${p.f.map(x=>`<li>${x}</li>`).join('')}</ul></div></div>`).join('')}</div></section>
 <section class="sig alt"><div class="cond"><div style="display:grid;gap:20px"><h2>מה הופך פעילות למשחק?</h2><p class="sub">ארבעה תנאים. הסירו אחד מהם וראו מה קורה למסגרת.</p><ul class="miss" aria-live="polite"></ul></div><div class="sq">${CONDS.map(c=>`<button type="button" aria-pressed="true">${c[0]}</button>`).join('')}<p></p></div></div></section>`,
 bind(r){const pl=$('.pl',r),bs=$$('.pl button',r);const go=i=>{pl.dataset.on=i;bs.forEach((b,j)=>{b.setAttribute('aria-expanded',i===j);b.parentNode.classList.toggle('on',i===j);$('#pb'+j).hidden=i!==j})};bs.forEach((b,i)=>b.onclick=()=>go(i));go(0);
  const q=$$('.sq button',r),up=()=>{const off=q.map((b,i)=>b.getAttribute('aria-pressed')==='false'?i:-1).filter(i=>i>-1);$('.sq p',r).textContent=off.length?'עוד לא משחק':'הכול קיים, זה משחק!';$('.miss',r).innerHTML=off.map(i=>`<li><b>חסר: ${CONDS[i][0]}.</b> ${CONDS[i][1]}</li>`).join('')};q.forEach(b=>b.onclick=()=>{b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')==='false');up()});up()}},
canvas:{html:()=>`<section class="sig"><h2>26 דקות, תשעה שלבים</h2><p class="sub">גודל כל לוח הוא הזמן שהשלב מקבל בקנבס. בחרו לוח כדי לראות את השאלה.</p><div class="slab" role="group" aria-label="שלבי הקנבס">${STAGES.map(s=>`<button type="button" style="--m:${s[1]}">${s[1]}<em class="sr"> דקות, </em><span>${s[0]}</span></button>`).join('')}</div><div class="stage" aria-live="polite"></div></section>`,
 bind(r){const bs=$$('.slab button',r);const go=i=>{const s=STAGES[i];press(bs,i);$('.stage',r).innerHTML=`<div class="m">${s[1]}</div><div><p>${s[0]}, ${s[1]===1?'דקה אחת':s[1]+' דקות'}</p><p class="q">${s[2]}</p>${s[3]?`<p>${s[3]}</p>`:''}</div>`};bs.forEach((b,i)=>b.onclick=()=>go(i));go(2)}},
prep:{html:()=>`<section class="sig"><h2>ארבעה משפטים, והמסר עובר</h2><p class="sub">מודל PREP מתחיל ונגמר באותה נקודה. בחרו נושא וקראו את הנאום.</p><div class="pick" role="group" aria-label="נושא הנאום">${PREP.talks.map(t=>`<button type="button">${t[0]}</button>`).join('')}</div><ol class="sp">${PREP.parts.map(p=>`<li><span class="L" aria-hidden="true">${p[0]}</span><div><small><span lang="en" dir="ltr">${p[1]}</span>: ${p[2]}</small><p></p></div></li>`).join('')}</ol></section>
 <section class="sig alt"><h2>המספרים של שקופית טובה</h2><div class="nums"><figure class="a"><div class="pt" aria-hidden="true"><i>60</i><i>40</i></div><figcaption>גודל הגופן: 60 לפחות לכותרת, 40 לפחות לתוכן. כאן הם ביחס האמיתי.</figcaption></figure><figure class="b"><div class="ls"><p style="line-height:1">שורות צפופות מדי<br>קשה לקרוא מרחוק</p><p style="line-height:2;margin-top:12px">שורות עם אוויר<br>נקראות מכל מקום</p></div><figcaption>ריווח של 1.5 או 2 שורות, לפי כמות התוכן.</figcaption></figure><figure class="c"><div class="fr few" aria-hidden="true">${'<b></b>'.repeat(3)}</div><figcaption>פרזנטציה של 5 דקות: 3 שקופיות.</figcaption></figure><figure class="d"><div class="fr" aria-hidden="true">${'<b></b>'.repeat(25)}</div><figcaption>פרזנטציה של שעה: 25 שקופיות.</figcaption></figure></div></section>`,
 bind(r){const bs=$$('.pick button',r),ps=$$('.sp p',r);const go=i=>{press(bs,i);ps.forEach((p,j)=>p.textContent=PREP.talks[i][j+1])};bs.forEach((b,i)=>b.onclick=()=>{go(i);say('הנאום הוחלף: '+PREP.talks[i][0])});go(0)}},
teachers:{html:m=>`<section class="sig dark" style="--field:${m.field}"><h2>מי צריך לעשות את זה?</h2><div class="vote"><p class="t"></p><div class="pick" role="group" aria-label="מי עושה את המשימה">${['המורה','הבינה','ביחד'].map(x=>`<button type="button">${x}</button>`).join('')}</div><div class="ans" aria-live="polite"></div></div></section>
 <section class="sig alt"><h2>ארבע מדרגות של חשיבה</h2><p class="sub">סולם בלום, מזכירה ועד ניתוח. לכל מדרגה שאלה לדוגמה מהמשחק.</p><ol class="bl">${BLOOM.map((b,i)=>`<li style="--i:${3-i}"><b>${b[0]}</b><span>${b[1]}</span></li>`).join('')}</ol>
 <h2 style="margin-top:.8em">שלושה כלים, שלוש עבודות</h2><table class="tl"><thead><tr><th scope="col">כלי</th><th scope="col">שימש בסדנה ל</th><th scope="col">מתי לבחור בו</th></tr></thead><tbody>${TOOLS.map(t=>`<tr><th scope="row">${t[0]}</th><td>${t[1]}</td><td>${t[2]}</td></tr>`).join('')}</tbody></table></section>`,
 bind(r){let i=0;const bs=$$('.vote .pick button',r),A=$('.ans',r);const ask=()=>{press(bs,-1);$('.vote .t',r).textContent=TASKS[i][0];A.innerHTML='<p>אין תשובה נכונה אחת. מה דעתכם?</p>'};bs.forEach((b,j)=>b.onclick=()=>{press(bs,j);A.innerHTML=`<p>רגע לפני שממשיכים: ${TASKS[i][1]}</p><button type="button" class="btn" style="margin-top:14px">משימה אחרת</button>`;$('button',A).onclick=()=>{i=(i+1)%TASKS.length;ask();bs[0].focus();say(TASKS[i][0])}});ask()}},
creative:{html:()=>`<section class="sig"><h2>גוף אחד. מה רואים?</h2><p class="sub">זה תמיד אותו גוף. רק נקודת המבט זזה.</p><div class="cond"><div class="pick" role="group" aria-label="נקודת מבט">${['עיגול','ריבוע','משולש'].map(x=>`<button type="button" style="font-size:clamp(1.6rem,4vw,3.4rem);font-weight:900;padding:14px 26px">${x}</button>`).join('')}</div>${seq('creative',byId('creative').alt)}</div></section>
 <section class="sig alt"><h2>אותו משולש, שתי הוראות</h2><div class="two"><div class="rigid"><p>הוראה ראשונה</p><p>מי שישלים נכון את הציור יקבל נקודה.</p></div><div class="loose"><p>הוראה שנייה</p><p>השלימו את הציור. איך שבא לכם!</p></div></div><p class="sub">מה השתנה בין שני הציורים? באיזה סיבוב היה יותר כיף להמציא? זה הדיון שמחכה בסוף המשחק.</p>
 <h2 style="margin-top:.8em">מה עוד אפשר לעשות עם</h2><ul class="obj">${OBJECTS.map(o=>`<li>${o}</li>`).join('')}</ul></section>`,
 bind(r){const bs=$$('.sig .pick button',r),s=seqs.find(s=>s.el.closest('.sig')),at=[0,(s.n-1)/2,s.n-1];const go=i=>{press(bs,i);s.set(at[i])};bs.forEach((b,i)=>b.onclick=()=>go(i));go(0)}},
hats:{html:()=>`<section class="sig"><h2>אותו אתגר, שש שאלות</h2><p class="sub">בחרו כובע כדי לראות מה הוא שואל ואיך מתחילים משפט כשהוא על הראש.</p><div class="ht">${HATS.map((h,i)=>`<div><button type="button" aria-expanded="false" aria-controls="hb${i}">${hat(h[5])}<b>${h[1]}</b><i>${h[0]}</i></button><div class="bd" id="hb${i}" hidden><p>${h[2]}</p><p>״${h[3]}״ או ״${h[4]}״</p></div></div>`).join('')}</div></section>`,
 bind(r){const bs=$$('.ht button',r);const go=i=>bs.forEach((b,j)=>{const o=i===j&&b.getAttribute('aria-expanded')!=='true';b.setAttribute('aria-expanded',o);$('#hb'+j).hidden=!o});bs.forEach((b,i)=>b.onclick=()=>go(i));go(0)}}
};

/* ---------- inquiry: mail (FormSubmit) and the shared inquiries table, same as merkaztech-catalog.html ---------- */
const MAIL=['mabalistit','gmail.com'].join('@'),SRC='אתר חומר למחר';
function bindForm(){
  const v=i=>$('#'+i).value.trim(),bad=(i,t)=>{$('#'+i).setAttribute('aria-invalid','true');$('#msg').textContent=t;$('#'+i).focus()};
  const f=$('#form');f.oninput=e=>e.target.removeAttribute('aria-invalid');
  f.onsubmit=async e=>{e.preventDefault();const b=$('#send');if(b.disabled)return;$('#msg').textContent='';$$('[aria-invalid]',f).forEach(x=>x.removeAttribute('aria-invalid'));
    const d={name:v('fName'),org:v('fOrg'),phone:v('fPhone'),email:v('fMail'),msg:v('fMsg'),items:$$('[name=k]:checked',f).map(x=>x.value)};
    if(!d.name)return bad('fName','חסר שם מלא.');if(!d.phone&&!d.email)return bad('fPhone','צריך טלפון או מייל כדי שנוכל לחזור אליכם.');
    if(d.phone&&d.phone.replace(/\D/g,'').length<9)return bad('fPhone','מספר הטלפון קצר מדי.');if(d.email&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email))return bad('fMail','כתובת המייל לא תקינה. לדוגמה: name@example.com');
    if($('#fSite').value)return;b.disabled=true;b.textContent='שולח…';
    const mail=async()=>{const x={_subject:'פנייה מאתר חומר למחר: '+d.name,_template:'table',_captcha:'false','שם':d.name};if(d.org)x['בית ספר']=d.org;if(d.phone)x['טלפון']=d.phone;if(d.email){x['מייל']=d.email;x._replyto=d.email}if(d.items.length)x['נושאים']=d.items.join(' | ');if(d.msg)x['הודעה']=d.msg;
      const r=await fetch('https://formsubmit.co/ajax/'+MAIL,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(x)}),j=await r.json();if(!r.ok||String(j.success)!=='true')throw new Error(j.message||r.status)};
    const save=async()=>{const c=(await(await import('../merkaztech-supabase.js')).loadSupabase()).client,r=await c.rpc('submit_catalog_inquiry',{p_name:d.name,p_org:d.org,p_phone:d.phone,p_email:d.email,p_message:d.msg,p_items:d.items,p_estimate:SRC});if(r.error)throw r.error};
    try{await Promise.race([Promise.any([mail(),save()]),new Promise((_,n)=>setTimeout(()=>n(new Error('timeout')),20000))]);
      $('#sentT').textContent=`תודה, ${d.name}. צוות המרכז יחזור אליכם.`;f.hidden=true;$('#sent').hidden=false;$('#sent').focus();
    }catch(x){console.warn(x);$('#msg').textContent='לא הצלחנו לאשר שהפנייה נשלחה. מה שכתבתם נשמר כאן, אפשר לנסות שוב.'}
    b.disabled=false;b.textContent='שליחת הפנייה'};
}

/* ---------- routing ---------- */
const SECT=['index','programs','journey','contact'];let cur=null,firstLoad=true;
function render(k){
  seqs.forEach(s=>s.kill());seqs=[];const m=byId(k);
  main.innerHTML=m?page(m):k==='accessibility'?access():home();
  document.title=(m?m.title+' | ':k==='accessibility'?'הצהרת נגישות | ':'')+'חומר למחר | המרכז הטכנולוגי אשדוד';
  $('meta[name=theme-color]').content=m?m.field:'#e4e6e3';
  fitAll();seqs=$$('.seq',main).map(e=>new Seq(e));
  if(m){const s=seqs[0],r=$('#turn');s.main=1;r.oninput=()=>s.set(+r.value);const lab=()=>r.setAttribute('aria-valuetext',`${+r.value+1} מתוך ${s.n}`);r.addEventListener('input',lab);lab();SIG[m.id].bind(main)}else if(k==='home')bindForm();
}
function go(){
  let h=location.hash.slice(1)||'home';if(h==='main'){main.focus();return}
  const k=byId(h)||h==='accessibility'?h:'home',sec=SECT.includes(h)&&h;
  const finish=()=>{if(sec){const s=$('#'+sec);s?.scrollIntoView({behavior:firstLoad||still()?'auto':undefined});$('h2',s)?.focus({preventScroll:true})}else if(!firstLoad){scrollTo({top:0,behavior:'instant'});$('h1',main)?.focus({preventScroll:true})}firstLoad=false};
  if(k===cur)return finish();
  const from=cur;cur=k;
  const swap=()=>{render(k);if(!sec)scrollTo({top:0,behavior:'instant'})};
  if(document.startViewTransition&&!firstLoad&&!still()){
    const id=byId(k)?k:from,a=$$(`.seq[data-id="${id}"] canvas`,main).find(c=>{const r=c.getBoundingClientRect();return r.bottom>0&&r.top<innerHeight});if(a)a.style.viewTransitionName='sculpt';
    const t=document.startViewTransition(async()=>{swap();const b=byId(k)&&$('.open .seq canvas');if(b){b.style.viewTransitionName='sculpt';await Promise.race([seqs[0].load(seqs[0].v|0),new Promise(r=>setTimeout(r,500))]);seqs[0].draw(1)}if(sec)finish()});
    t.finished.finally(()=>{$$('canvas').forEach(c=>c.style.viewTransitionName='')});t.updateCallbackDone.then(()=>{if(!sec)finish()});
  }else{swap();finish()}
}
addEventListener('hashchange',go);
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(a&&a.hash===location.hash){e.preventDefault();a.hash==='#main'?main.focus():go()}});
$('.skip').addEventListener('click',e=>{e.preventDefault();main.focus();main.scrollIntoView()});
let rw=innerWidth;addEventListener('resize',()=>{if(rw!==innerWidth){rw=innerWidth;fitAll()}});
if('scrollRestoration'in history)history.scrollRestoration='manual';
go();applyOpt();
Promise.all([document.fonts.load('900 100px NSH','חומר'),document.fonts.load('900 100px NSH','Get')]).then(fitAll);
}
