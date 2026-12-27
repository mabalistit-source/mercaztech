// Game engine shared by the three games. window.GAME (in game.js) holds the content.
{
const G=window.GAME,$=s=>document.querySelector(s),app=$('#app');
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const img=s=>{const i=el('img');i.src='img/'+s+'.webp';i.alt='';i.draggable=false;return i};
const mix=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
let teams=1,best={},S=null;
try{best=JSON.parse(localStorage.getItem(G.key)||'{}')}catch{}
const snap=()=>window.claude?.hot?.snapshot?.(()=>({teams,best}));
const asArr=x=>Array.isArray(x)?x:[x];

function home(){
  S=null;app.replaceChildren();const h=el('main');h.id='home';
  const a=el('div','hero');a.append(img(G.hero));const t=el('h1');if(G.ts)t.style.fontSize=G.ts;G.title.forEach((l,i)=>{if(i)t.append(el('br'));t.append(l)});a.append(t,el('p','sub',G.sub));
  const m=el('nav','menu');
  G.levels.forEach((L,i)=>{const b=el('button','lvl');b.append(el('b','',i+1));const d=el('div');d.append(el('h2','',L.title));const s=el('span','',L.how+' ');if(best[i]!=null)s.append(el('em','','שיא: '+best[i]));d.append(s);b.append(d);b.onclick=()=>start(i);m.append(b)});
  const T=el('div','teams');T.append(el('p','','מי משחק?'));[[1,'יחיד או כל הכיתה'],[2,'2 קבוצות'],[3,'3 קבוצות']].forEach(([n,x])=>{const b=el('button','',x);b.setAttribute('aria-pressed',teams===n);b.onclick=()=>{teams=n;snap();home();app.querySelectorAll('.teams button')[n-1].focus()};T.append(b)});
  m.append(T);h.append(a,m);app.append(h);scrollTo(0,0)}

function start(i){const L=G.levels[i];if(L.type==='build')return (L.run||G.build)(app,home,el,{img,mix,finish:(sum,total,miss)=>{S={i,L:{...L,type:'order'},n:0,items:Array(total),res:[],sc:[sum],miss};end()}});
  S={i,L,n:0,items:L.type==='order'?L.items:L.keep?L.items:mix(L.items),res:[],sc:Array(teams).fill(0),miss:[]};L.type==='order'?order():round()}

function frame(){app.replaceChildren();const p=el('main');p.id='play';const t=el('div','top');t.append(el('h2','',S.L.title));
  if(S.L.type!=='order'){const d=el('div','pips');d.setAttribute('role','img');d.setAttribute('aria-label',`שאלה ${S.n+1} מתוך ${S.items.length}`);S.items.forEach((_,j)=>d.append(el('i',j===S.n?'now':S.res[j]===1?'ok':S.res[j]===0?'no':'')));t.append(d)}
  const s=el('div','score');if(teams===1)s.append(el('b','',S.sc[0]+' נכון'));else S.sc.forEach((v,j)=>s.append(el('b',j===S.n%teams?'on':'',`קבוצה ${j+1}: ${v}`)));t.append(s);
  const x=el('button','x','לתפריט');x.onclick=home;t.append(x);const st=el('div','stage');p.append(t,st);app.append(p);scrollTo(0,0);return st}

function round(){const it=S.items[S.n];const st=frame();S.L.type==='sort'?sort(st,it):choice(st,it)}

function done(st,ok,why,label){S.res[S.n]=ok?1:0;if(ok)S.sc[S.n%teams]++;else S.miss.push(label);
  const f=el('div','fb');f.setAttribute('role','status');f.append(el('b','',ok?'בול.':'לא הפעם.'),el('p','',why));
  const n=el('button','next',S.n+1<S.items.length?'הלאה':'לתוצאה');n.onclick=()=>{S.n++;S.n<S.items.length?round():end()};f.append(n);st.append(f);n.focus({preventScroll:true});f.scrollIntoView({block:'nearest',behavior:'smooth'})}

function sort(st,it){const L=S.L;st.append(el('p','ask',L.ask));
  const w=el('div','cardw'),c=el('div','card');if(it.img)c.append(img(it.img));c.append(el('span','',it.t));w.append(c);
  const B=el('div','bins'+(L.bins.length===2?' two':''));B.style.setProperty('--n',L.bins.length>5?L.bins.length/2:L.bins.length);let over=false;if(L.ltr)B.classList.add('ltr');if(L.wide)B.classList.add('wide');
  const pick=id=>{if(over)return;over=true;const ok=asArr(it.a).includes(id);B.classList.add('done');c.classList.add('done');c.style.transform='';
    [...B.children].forEach(b=>{b.disabled=true;if(asArr(it.a).includes(b.dataset.id))b.classList.add('right')});
    done(st,ok,it.why,{q:it.t,a:asArr(it.a).map(a=>L.bins.find(b=>b.id===a).name).join(' / '),why:it.why})};
  L.bins.forEach((b,i)=>{const e=el('button','bin '+(b.c||'c-ice'));if(b.bg){e.style.background=b.bg;e.style.color=b.fg}e.dataset.id=b.id;if(b.img)e.append(img(b.img));const d=el('div');d.append(el('h3','',b.name));if(b.sub)d.append(el('p','',b.sub));e.append(d);e.onclick=()=>pick(b.id);B.append(e)});
  let sx,sy,drag=false;const at=e=>{c.style.visibility='hidden';const t=document.elementFromPoint(e.clientX,e.clientY)?.closest('.bin');c.style.visibility='';return t};
  c.onpointerdown=e=>{if(over)return;drag=true;sx=e.clientX;sy=e.clientY;c.setPointerCapture(e.pointerId);c.classList.add('drag')};
  c.onpointermove=e=>{if(!drag)return;c.style.transform=`translate(${e.clientX-sx}px,${e.clientY-sy}px) scale(.7)`;const t=at(e);[...B.children].forEach(b=>b.classList.toggle('over',b===t))};
  c.onpointerup=c.onpointercancel=e=>{if(!drag)return;drag=false;c.classList.remove('drag');const t=e.type==='pointerup'&&at(e);[...B.children].forEach(b=>b.classList.remove('over'));if(t)pick(t.dataset.id);else c.style.transform=''};
  st.append(w,B)}

function choice(st,it){const q=el('div','q'),d=el('div');d.append(el('h2','',it.q));if(it.p)d.append(el('p','',it.p));q.append(d);if(it.img)q.append(img(it.img));
  const O=el('div','opts');O.style.setProperty('--n',it.o.length);
  mix(it.o.map((t,i)=>[t,i])).forEach(([t,i])=>{const b=el('button','opt',t);b.dataset.i=i;b.onclick=()=>{O.classList.add('done');[...O.children].forEach(x=>{x.disabled=true;if(x.dataset.i==='0')x.classList.add('right')});done(st,i===0,it.why,{q:it.q,a:it.o[0],why:it.why})};O.append(b)});st.append(q,O)}

function order(){const st=frame(),L=S.L,N=L.items.length;let k=0,slips=0;const s=el('div','stair');s.style.setProperty('--n',N);
  L.items.forEach((x,i)=>{const e=el('div','step');e.style.setProperty('--i',i);e.append(el('b','',i+1),el('span','',''));s.append(e)});
  const h=el('p','hint',L.ask);h.setAttribute('role','status');const t=el('div','tray');
  mix(L.items.map((x,i)=>[x,i])).forEach(([x,i])=>{const b=el('button','',x.t);b.onclick=()=>{
    if(i===k){const e=s.children[k];e.classList.add('on');e.lastChild.textContent=x.t;b.remove();h.textContent=x.why;k++;
      if(k===N){S.sc[0]=Math.max(0,N-slips);const n=el('button','next','לתוצאה');n.onclick=()=>{S.items=L.items;S.total=N;end()};t.append(n);n.focus()}}
    else{slips++;const need=L.items[k];S.miss.push({q:`שלב ${k+1}`,a:need.t,why:need.why});h.textContent=`עוד לא. מה צריך לקרות ${k?`אחרי ״${L.items[k-1].t}״`:'ראשון'}?`;b.classList.remove('bad');void b.offsetWidth;b.classList.add('bad')}};t.append(b)});
  st.append(s,h,t)}

function end(){const tot=S.items.length,sum=S.sc.reduce((a,b)=>a+b,0);best[S.i]=Math.max(best[S.i]||0,teams===1||S.L.type==='order'?sum:0)||best[S.i];try{localStorage.setItem(G.key,JSON.stringify(best))}catch{}snap();
  app.replaceChildren();const m=el('main');m.id='end';const b=el('div','big');
  const mx=Math.max(...S.sc),w=S.sc.map((v,i)=>v===mx?i+1:0).filter(Boolean),multi=teams>1&&S.L.type!=='order';
  b.append(el('h2','',multi?S.sc.join(' : '):`${sum}/${tot}`),el('h3','',multi?(w.length>1?'תיקו':`קבוצה ${w[0]} ניצחה`):sum===tot?'מושלם':sum>=tot*.7?'שליטה יפה':'שווה סיבוב נוסף'));
  const r=el('div'),i=S.i;const ag=el('button','main','עוד סיבוב');ag.onclick=()=>start(i);r.append(ag);if(i+1<G.levels.length){const n=el('button','main','לשלב הבא');n.onclick=()=>start(i+1);r.append(n)}const h=el('button','main','לתפריט');h.onclick=home;r.append(h);b.append(r);
  const v=el('div','rev');v.append(el('h3','',S.miss.length?'כדאי לחזור על':'אין מה לחזור'));const u=el('ul');const seen=new Set;S.miss.forEach(x=>{if(seen.has(x.q))return;seen.add(x.q);const l=el('li');l.append(el('span','',x.q),el('b','',x.a),el('span','',x.why));u.append(l)});if(S.miss.length)v.append(u);else v.append(el('p','','כל התשובות נכונות. אפשר לעבור לשלב הבא.'));
  m.append(b,v);app.append(m);scrollTo(0,0);ag.focus({preventScroll:true})}

const boot=d=>{if(d?.teams)teams=d.teams;if(d?.best)best={...best,...d.best};home()};
window.claude?.hot?.ready?window.claude.hot.ready(boot):boot(window.claude?.hot?.data);
}
