// תוכן המשחק: מתוך מצגת שיעור 6 (איי חדשנות מול חדשנות כוללת). סיטואציות הסימולציה והתשובות החלופיות נכתבו למשחק.
window.GAME={key:'islands-v1',title:['אי','או ים?'],hero:'hero',sub:'איי חדשנות מול חדשנות כוללת. ובסוף: האי שלכם מול כל הארגון.',
levels:[
{type:'sort',title:'אי או ים?',how:'12 תיאורים. איזו חדשנות זו?',ask:'איי חדשנות או חדשנות כוללת?',bins:[{id:'i',name:'איי חדשנות',sub:'Island Innovation',img:'isl',c:'c-ice'},{id:'s',name:'חדשנות כוללת',sub:'Comprehensive',img:'sea',c:'c-a'}],items:[
{t:'רק חלק קטן מהלומדים ומהמלמדים שותף.',a:'i',why:'עומק: האי מקיף מיעוט. חדשנות כוללת מקיפה לפחות מחצית.'},
{t:'לפחות מחצית מהקהילה הלומדת והמלמדת בפנים.',a:'s',why:'עומק: זה הסף שמבדיל בין אי לבין חדשנות כוללת.'},
{t:'שינוי ממעלה ראשונה: כמותי, לא מהותי.',a:'i',why:'סוג: גישה משמרת, שמשנה פרמטר בלי לשנות את הגדרות המערכת.'},
{t:'שינוי ממעלה שנייה, שנוגע בערכים ובהנחות היסוד.',a:'s',why:'סוג: גישה מערכתית שמובילה לשינוי מהותי.'},
{t:'המידע זורם במסדרון, תוך כדי פעילות.',a:'i',why:'מעט משתתפים ויחסים לא פורמליים, ולכן גם ערוצי המידע בלתי פורמליים.'},
{t:'ערוצי מידע פורמליים בכל רובדי הארגון.',a:'s',why:'המידע על החדשנות זורם באופן מקיף ומערכתי.'},
{t:'משולב במערכת השעות ומקדם את תוכנית הלימודים.',a:'s',why:'החדשנות היא מרכיב משמעותי במסגרת הלמידה.'},
{t:'רוב היישומים לא נכללים בתוכנית הלימודים הרשמית.',a:'i',why:'מוקד: תחום תוכן אחד או משימה מוגדרת.'},
{t:'שימוש בדיינמיקלאס בשיעורים ספציפיים בבית ספר מסוים.',a:'i',why:'הדוגמה מהשיעור: כלי נקודתי, בלי השפעה על כלל הארגון.'},
{t:'שילוב AI בכלל המוצרים.',a:'s',why:'הדוגמה מהשיעור: לא מוצר אחד, אלא כולם.'},
{t:'הקהל המיישם ייחודי והומוגני.',a:'i',why:'בחדשנות כוללת הקהל רחב, מגוון והטרוגני.'},
{t:'נוצרת ״תרבות חדשה״ ומשתנים תפקידים.',a:'s',why:'מאפיינים מבניים: תכונות המערכת עצמן משתנות.'}]},
{type:'sort',title:'מלמעלה או מלמטה?',how:'10 תיאורים. איך נולד השינוי?',ask:'Top down או Bottom up?',bins:[{id:'d',name:'Top down',sub:'מדיניות מלמעלה',img:'down',c:'c-merc'},{id:'u',name:'Bottom up',sub:'יוזמה מהשטח',img:'up',c:'c-a'}],items:[
{t:'התוצר מוגדר מראש.',a:'d',why:'גישה מרכוזית: קובעי המדיניות יודעים לאן הם רוצים להגיע.'},
{t:'התוצר מתפתח תוך כדי התהליך.',a:'u',why:'יוזמה מקומית שנבנית תוך כדי תנועה.'},
{t:'מקור הידע נמצא מחוץ לארגון.',a:'d',why:'הידע אצל קובעי המדיניות האחראים על השינוי.'},
{t:'מובילים אותו ה״משוגעים לדבר״.',a:'u',why:'מנוהל בידי אנשים מתוך הארגון.'},
{t:'הצוותים מיישמים לפי הנחיות, וכמעט אינם שותפים להחלטות.',a:'d',why:'השותפות של הארגון בתכנון מזערית.'},
{t:'קבוצת המטמיעים שותפה להחלטות. שאר הצוותים לא.',a:'u',why:'גם ביוזמה מהשטח לא כולם מחליטים.'},
{t:'נובע מצרכים ברמת המדינה או הרשות.',a:'d',why:'צורך מערכתי, לא מקומי.'},
{t:'מבוסס על מודל מקומי שנבנה כחלק מהחדשנות.',a:'u',why:'ב-Top down המודל נבנה בדרך כלל מחוץ לארגון.'},
{t:'קיימת בחירה עד כמה להיות מעורבים.',a:'u',why:'ב-Top down הארגון מחויב להיות חלק בתהליך.'},
{t:'מנהלים אותו בעלי תפקידים ב״רמת מטה״.',a:'d',why:'גורמים חוץ־ארגוניים מנהלים את התהליך.'}]},
{type:'sort',title:'מה תקע את האי?',how:'12 סימפטומים, 4 תאוריות. מה מסביר כל אחד?',ask:'איזה גורם מעכב פועל כאן?',bins:[
{id:'b',name:'אפקט החציצה',sub:'Buffering effects',img:'buf',c:'c-ink'},{id:'n',name:'התאוריה המוסדית',sub:'Institutional theory',img:'inst',c:'c-ice'},{id:'l',name:'הקשרים הרופפים',sub:'Loosely coupled system',img:'loose',c:'c-merc'},{id:'d',name:'החדשנות המשבשת',sub:'Disruptive technology',img:'disr',c:'c-ice'}],items:[
{t:'הפרויקט מבודד משאר הפעילות, והופך לשולי.',a:'b',why:'חציצה: בידוד גורם לפרויקט ייחודי לאבד השפעה, גם אם ההנהלה תמכה בו.'},
{t:'היוזמה ספונטנית, ואינה חלק מהחזון של ההנהלה.',a:'b',why:'חציצה: אי שאינו זוכה לתמיכה לא מצליח להקרין על כלל הארגון.'},
{t:'ההנהלה לא ערה לקיבעון שהאי עצמו יוצר.',a:'b',why:'חציצה: כך האי הופך לכוח שבולם את התרחבות השינוי.'},
{t:'השינוי נתפס כטקס חסר תכלית.',a:'n',why:'התאוריה המוסדית: שינוי שנועד להתאים לאופנה ניהולית.'},
{t:'הקימו פרויקט כדי לרצות את המערכת.',a:'n',why:'התאוריה המוסדית: האי מראה, לכאורה, שהארגון עמד באתגר.'},
{t:'מאמצים חדשנות כדי לקבל לגיטימציה חברתית.',a:'n',why:'התאוריה המוסדית: המניע חיצוני, והשינוי המערכתי לא קורה.'},
{t:'כל יחידה שומרת על זהותה ועל עצמאותה.',a:'l',why:'קשרים רופפים: היחידות מגינות על עצמן משינוי שנכפה מלמעלה.'},
{t:'הידע לא זורם מצוות לצוות.',a:'l',why:'קשרים רופפים: מעט אינטראקציה הדדית, ולכן ההפצה נבלמת.'},
{t:'ארגון גלובלי, שבו לכל יחידה זהות משלה.',a:'l',why:'קשרים רופפים: זו הדוגמה מהשיעור, לצד צה״ל.'},
{t:'הטכנולוגיה הוטמעה לפני שהגיעה לביצועים מיטביים.',a:'d',why:'חדשנות משבשת: הטמעה מוקדמת מדי פוגעת בביצועי הארגון.'},
{t:'הארגון עצמו עוד לא בשל לקלוט אותה.',a:'d',why:'חדשנות משבשת: גם טכנולוגיה טובה משבשת ארגון לא מוכן.'},
{t:'מקבלי ההחלטות חוששים לאמץ גישה כוללת.',a:'d',why:'חדשנות משבשת: החשש וחוסר הבשלות משבשים את תהליך ההפצה.'}]},
{type:'sort',title:'דיבייט: זה מול זה',how:'10 טיעונים. באיזה צד של הוויכוח הם עומדים?',ask:'איזה טיעון זה?',bins:[
{id:'ip',name:'בעד איים',img:'isl',c:'c-ice'},{id:'im',name:'נגד איים',img:'buf',c:'c-ink'},{id:'sp',name:'בעד כוללת',img:'sea',c:'c-a'},{id:'sm',name:'נגד כוללת',img:'disr',c:'c-merc'}],items:[
{t:'פחות מאיים. התפקידים לא משתנים מהר.',a:'ip',why:'האי מאפשר להשיג מטרות נקודתיות בלי לערער את הפרט.'},
{t:'אפשר להתחיל עם כמה ״משוגעים לדבר״.',a:'ip',why:'נדרשת מומחיות נקודתית בלבד, ובשלב הראשון ההיררכיה לא נפגעת.'},
{t:'מאפשר להתנסות בקטן, בלי לפגוע בארגון כולו.',a:'ip',why:'האי חוסך התמודדות מערכתית עם דילמת ההישגים מול הערכים.'},
{t:'לא בהכרח נותן מענה לערכים ולהנחות היסוד של הארגון.',a:'im',why:'זה המחיר של שינוי נקודתי.'},
{t:'מביא יוקרה ופרסום, אבל לא שינוי תרבותי אמיתי.',a:'im',why:'האיים משרתים את התדמית, ולא מתרחבים לחדשנות כוללת.'},
{t:'נותן רק מענה חלקי לדרישת הסביבה לגמישות.',a:'im',why:'הארגון נשאר שמרני, והגמישות מקומית בלבד.'},
{t:'מחייב להכריע: הישגים או ערכים. על מה באה החדשנות לענות?',a:'sp',why:'הארגון לא יכול לברוח מהדילמה. במשחק סיווגנו זאת כיתרון, ואפשר להתווכח.'},
{t:'מכניס ״אוויר״ מהסביבה, בדרך כלל אוויר של חדשנות.',a:'sp',why:'הפתיחות לסביבה היא הצד החיובי של ערעור הלכידות הפנימית.'},
{t:'לוקח הרבה זמן, וקשה לגייס ״מאמצים״ רבים.',a:'sm',why:'שינוי מערכתי גם מאיים על הפוזיציה של בעלי תפקידים.'},
{t:'דורש מעובדים רבים עבודה נוספת על השוטף.',a:'sm',why:'נדרשות מומחיות מערכתית ולמידה מתמדת של כל חברי הארגון.'}]},
{type:'build',title:'מהאי אל הים',how:'סימולציה: 7 החלטות. האם החדשנות שלכם תעבור את קו המחצית?'}]};

// הסימולציה. g: כמה טיפות מצטרפות לאי, i: טיפה שנפתחת כאי נפרד, s: כמה טיפות נעלמות.
{const Q=[
{q:'מה בעצם משנים?',p:'שלושה מורים מלמדים עם AI ומצליחים. את מנהלת בית הספר.',o:[['g','מגדירים קודם: שינוי נקודתי, או שינוי בתרבות של כל בית הספר'],['i','פותחים מיד פיילוט נוסף, בכיתה נבחרת אחרת'],['s','מפרסמים את ההצלחה בעיתון המקומי וממשיכים הלאה']],why:'לפני ההשקה מגדירים את טיב השינוי. פרסום מוסיף יוקרה, לא שינוי תרבותי.'},
{q:'ומי מגבה אותם?',p:'היוזמה צמחה לבד. היא לא מופיעה בשום תוכנית או חזון.',o:[['g','מכניסים את היוזמה לחזון, ונותנים לה גיבוי גלוי של ההנהלה'],['i','מוצאים עוד מורה נלהבת, שתתחיל פרויקט משלה'],['s','נותנים להם לעבוד בשקט, בלי שיפריעו לשאר הצוות']],why:'אפקט החציצה: אי שאינו חלק מהתפיסה הכוללת של ההנהלה לא מתרחב.'},
{q:'המפקחת בדרך',p:'המחוז מבקש לראות חדשנות. יש שבועיים.',o:[['g','בוחרים צורך אמיתי של בית הספר, ובונים את המהלך סביבו'],['i','מקימים חדר חדשנות מרשים בקומת הכניסה'],['s','כותבים מצגת יפה, וחוזרים לשגרה אחרי הביקור']],why:'התאוריה המוסדית: פרויקט שנוצר כדי לרצות את המערכת בולם את השינוי.'},
{q:'כל צוות לעצמו',p:'צוות מדעים כבר מומחה. צוות לשון לא שמע על זה.',o:[['g','קובעים זמן משותף וערוץ מידע פורמלי לכל הצוותים'],['i','מבקשים מכל צוות לבחור כלי משלו ולהתקדם לבד'],['s','סומכים על כך שהידע יעבור מעצמו בחדר המורים']],why:'הקשרים הרופפים: בלי זרימת ידע בין היחידות, החדשנות נשארת במקומה.'},
{q:'הכלי קרס',p:'באמצע שיעור, מול 34 תלמידים. חלק מהמורים מודיעים שהם יורדים.',o:[['g','בודקים בשלות של הכלי ושל הצוות, מכשירים, ואז מרחיבים'],['i','משאירים את הכלי רק בכיתה אחת, שבה הוא עובד'],['s','מחייבים את כולם להמשיך כרגיל כבר ממחר בבוקר']],why:'החדשנות המשבשת: טכנולוגיה או ארגון שאינם בשלים פוגעים בהפצה.'},
{q:'אין לזה שעות',p:'הכול קורה בהפסקות ואחרי הצהריים.',o:[['g','משלבים את החדשנות במערכת השעות ובתוכנית הלימודים'],['i','פותחים חוג העשרה לתלמידים שמתעניינים'],['s','ממשיכים להישען על הרצון הטוב של המורים']],why:'חדשנות כוללת משתלבת במערכת השעות ומקדמת את תוכנית הלימודים.'},
{q:'ומה עכשיו?',p:'סוף השנה. האי גדל, ויש סביבו הרבה שאלות.',o:[['g','מקיימים דיאלוג קבוע עם הצוות, ההורים והרשות'],['i','בוחרים נבחרת מצטיינים שתמשיך בשנה הבאה'],['s','סוגרים את הדיון, כדי לשמור על מה שכבר השגנו']],why:'כדי להתגבר על החציצה, האי צריך דיאלוג מתמיד עם סביבתו, בפנים ובחוץ.'}];
const FS=`precision highp float;uniform vec2 R;uniform vec3 P[40];uniform float C;uniform float T;
void main(){vec2 p=gl_FragCoord.xy;float f=0.;vec2 g=vec2(0.);float md=1e9;
for(int i=0;i<40;i++){vec2 d=p-P[i].xy;float q=dot(d,d);md=min(md,q);float r=P[i].z*C*.80;if(r>1.){float k=1.-q/(r*r);if(k>0.){f+=k*k;g+=-4.*k*d/(r*r);}}}
float th=.30;vec3 bg=vec3(.039,.043,.055);
float dot_=smoothstep(C*.055+1.,C*.055-1.,sqrt(md));vec3 col=mix(bg,vec3(.36,.39,.43),dot_);
if(f>th-.12){float gl=length(g)*C;float e=f-th;float a=smoothstep(0.,1.6/C*gl+.004,e);
float h=1.-exp(-e*2.4);vec3 n=normalize(vec3(-g*C*(.40*(1.-h)+.13),.74));
vec3 r=reflect(vec3(0.,0.,-1.),n);float y=r.y+.22*r.x;
float s=.5+.5*sin(y*4.6+1.2+T*.2);vec3 m=mix(vec3(.05,.055,.07),vec3(.96,.975,1.),smoothstep(.22,.70,s));
m=mix(m,vec3(.60,.65,.70),smoothstep(.93,1.,n.z)*.55);
m=mix(m,vec3(1.,.76,0.),smoothstep(-.62,-1.02,y)*.9);
m=mix(vec3(.62,.67,.72),m,smoothstep(.0,.16,e));m+=pow(max(0.,dot(n,normalize(vec3(-.4,.75,.55)))),40.)*.7;col=mix(col,m,a);}
gl_FragColor=vec4(col,1.);}`;
GAME.levels[4].run=(app,home,el,K)=>{
 const N=40;let on=0,step=0,good=0,raf=0,dead=false;const miss=[];
 app.replaceChildren();const m=el('main');m.id='play';m.className='sim';const t=el('div','top');t.append(el('h2','','מהאי אל הים'));
 const pips=el('div','pips');Q.forEach(()=>pips.append(el('i')));t.append(pips);const x=el('button','x','לתפריט');x.onclick=()=>{stop();home()};t.append(x);
 const sea=el('div','sea'),cv=el('canvas');cv.setAttribute('role','img');const num=el('div','num'),big=el('b','','10%'),cap=el('span','','מבית הספר בפנים');num.append(big,cap);
 const bar=el('div','half'),fill=el('i');bar.append(fill,el('u'),el('span','','50%. מכאן זו חדשנות כוללת'));sea.append(cv,num,bar);
 const q=el('div','qs');m.append(t,sea,q);app.append(m);scrollTo(0,0);
 // units
 const U=Array.from({length:N},(_,i)=>({r:0,to:0,ph:i*2.4,j:[Math.sin(i*12.9)*.5,Math.sin(i*78.2)*.5]}));let C=40,W=0,H=0;
 const lay=()=>{const b=sea.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,1.5);W=cv.width=Math.max(1,b.width*d|0);H=cv.height=Math.max(1,b.height*d|0);const wide=W/H>1.6,c=wide?10:8,rw=wide?4:5,x0=wide?.03:.04,x1=wide?.72:.96,y0=wide?.16:.20,y1=wide?.97:.80;
  const sx=W*(x1-x0)/c,sy=H*(y1-y0)/rw;C=Math.min(sx,sy)*(Math.max(sx,sy)/Math.min(sx,sy)>1.3?1.18:1.05);U.forEach((u,i)=>{const cx=i%c,cy=i/c|0;u.x=W*x0+sx*(cx+.5+(cy%2?.2:-.2)+u.j[0]*.3);u.y=H*y0+sy*(cy+.5+u.j[1]*.3)});
  if(!on){const o=U[wide?23:20];const s=[...U].sort((a,b)=>dist(a,o)-dist(b,o));s.slice(0,4).forEach(u=>u.to=1);on=4}draw()};
 const dist=(a,b)=>(a.x-b.x)**2+(a.y-b.y)**2;
 const gl=cv.getContext('webgl',{antialias:false}),c2=gl?null:cv.getContext('2d');let uP,uR,uC,uT;
 if(gl){const pr=gl.createProgram();[[gl.VERTEX_SHADER,'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'],[gl.FRAGMENT_SHADER,FS]].forEach(([k,s])=>{const h=gl.createShader(k);gl.shaderSource(h,s);gl.compileShader(h);gl.attachShader(pr,h)});gl.linkProgram(pr);gl.useProgram(pr);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const a=gl.getAttribLocation(pr,'a');gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);[uP,uR,uC,uT]=['P','R','C','T'].map(n=>gl.getUniformLocation(pr,n))}
 const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,buf=new Float32Array(N*3);
 function draw(tm=0){const s=tm/1000;U.forEach((u,i)=>{const w=calm?0:C*.05;buf[i*3]=u.x+Math.sin(s*.8+u.ph)*w;buf[i*3+1]=H-u.y+Math.cos(s*.7+u.ph)*w;buf[i*3+2]=u.r});
  if(gl){gl.viewport(0,0,W,H);gl.uniform3fv(uP,buf);gl.uniform2f(uR,W,H);gl.uniform1f(uC,C);gl.uniform1f(uT,calm?0:s);gl.drawArrays(gl.TRIANGLES,0,3)}
  else{c2.clearRect(0,0,W,H);U.forEach((u,i)=>{c2.fillStyle=u.r>.1?'#D3D9DF':'#5C636D';c2.beginPath();c2.arc(buf[i*3],H-buf[i*3+1],u.r>.1?C*.56*u.r:C*.06,0,7);c2.fill()})}}
 let last=0,shown=0;const tick=tm=>{if(dead||!cv.isConnected)return;if(tm-last>30){const d=Math.min(.1,(tm-last)/1000);last=tm;let v=0;U.forEach(u=>{u.r+=(u.to-u.r)*(calm?1:1-Math.exp(-d*3.2));v+=u.to});const go=v/N*100;shown+=(go-shown)*(calm?1:1-Math.exp(-d*4));if(Math.abs(go-shown)<.4)shown=go;big.textContent=Math.round(shown)+'%';fill.style.width=shown+'%';sea.classList.toggle('over',shown>=50);draw(tm)}raf=requestAnimationFrame(tick)};
 const ro=new ResizeObserver(lay);const stop=()=>{dead=true;cancelAnimationFrame(raf);ro.disconnect()};
 const near=k=>{for(let j=0;j<k;j++){const A=U.filter(u=>u.to&&!u.iso),B=U.filter(u=>!u.to||u.iso);if(!B.length)return;B.sort((a,b)=>Math.min(...A.map(z=>dist(a,z)))-Math.min(...A.map(z=>dist(b,z))));if(B[0].iso)j--;B[0].to=1;B[0].iso=false}};
 const act=k=>{if(k==='g'){good++;near(good===Q.length?N:5)}
  else if(k==='i'){const A=U.filter(u=>u.to),B=U.filter(u=>!u.to);if(B.length){B.sort((a,b)=>Math.min(...A.map(z=>dist(b,z)))-Math.min(...A.map(z=>dist(a,z))));B[0].to=1;B[0].iso=true}}
  else{const A=U.filter(u=>u.to);if(A.length>2){const c=A[0];A.sort((a,b)=>dist(b,c)-dist(a,c));A.slice(0,Math.min(2,A.length-2)).forEach(u=>{u.to=0;u.iso=false})}}
  cv.setAttribute('aria-label',`${Math.round(U.filter(u=>u.to).length/N*100)} אחוז מבית הספר שותפים לחדשנות`)};
 const ask=()=>{const it=Q[step];[...pips.children].forEach((p,i)=>p.classList.toggle('now',i===step));q.replaceChildren();const h=el('div','qh');h.append(el('h2','',it.q),el('p','',it.p));const O=el('div','opts');O.style.setProperty('--n',3);
  K.mix(it.o).forEach(([k,tx])=>{const b=el('button','opt',tx);b.dataset.k=k;b.onclick=()=>{act(k);pips.children[step].className=k==='g'?'ok':'no';if(k!=='g')miss.push({q:it.q,a:it.o[0][1],why:it.why});
   const f=el('div','fb');f.setAttribute('role','status');f.append(el('b','',{g:'הים גדל.',i:'עוד אי.',s:'הים נסוג.'}[k]));const p=el('p','',it.why);if(k!=='g'){const z=el('strong','','מה היה מרחיב: '+it.o[0][1]+'. ');p.prepend(z)}
   const n=el('button','next',step+1<Q.length?'הלאה':'מה יצא?');n.onclick=()=>{step++;step<Q.length?ask():fin()};f.append(p,n);O.replaceWith(f);n.focus({preventScroll:true});f.scrollIntoView({block:'nearest',behavior:calm?'auto':'smooth'})};O.append(b)});q.append(h,O)};
 const fin=()=>{const v=Math.round(U.filter(u=>u.to).length/N*100);q.replaceChildren();const h=el('div','qh');h.append(el('h2','',v>=50?'חדשנות כוללת':'עדיין אי'),el('p','',v>=50?`${v}% מבית הספר בפנים. עברתם את קו המחצית, והחדשנות היא כבר חלק מהארגון.`:`${v}% מבית הספר בפנים. יש כאן חדשנות, אבל היא עוד לא נוגעת בכלל הארגון.`),el('small','','האחוזים הם של הסימולציה. סף המחצית הוא מהמודל.'));
  const n=el('button','next','לתוצאה');n.onclick=()=>{stop();K.finish(good,Q.length,miss)};h.append(n);q.append(h);n.focus({preventScroll:true})};
 lay();ro.observe(sea);raf=requestAnimationFrame(tick);ask()}}
