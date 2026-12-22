// @ts-nocheck
// Scroll-driven fountain-pen engine (hero calligraphy, scroll writing, pen, ink bottle, hero doodle).
// Ported unchanged in behaviour from the approved artifact; guestbook and projects live in React components.

export function startInk():()=>void{const offs:any[]=[];const on=(t:any,e:string,f:any,o?:any)=>{t.addEventListener(e,f,o);offs.push(()=>t.removeEventListener(e,f,o))};let raf=0,dead=false;
const $=(s,c=document)=>c.querySelector(s),$$=(s,c=document)=>[...c.querySelectorAll(s)];
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
const css=n=>getComputedStyle(document.documentElement).getPropertyValue(n).trim();
const INKS=['--ink','#4a4a52','#b5573a','#1d4f8c'];let ci=0;
try{ci=clamp(+localStorage.getItem('inkci')||0,0,3)}catch(e){}
const col=()=>INKS[ci][0]=='-'?css(INKS[ci]):INKS[ci];
const bottleFill=()=>$('#inkfill').setAttribute('fill',col());bottleFill();

/* write pieces */
$$('.margin,.label').forEach(e=>e.setAttribute('data-w',''));const writes=$$('[data-w]').map(el=>{const t=el.textContent;el.setAttribute('aria-label',t);el.textContent='';
const ch=[];t.split(' ').forEach((wd,i,a)=>{const w=document.createElement('span');w.className='w';w.setAttribute('aria-hidden','true');[...wd].forEach(c=>{const s=document.createElement('span');s.className='c';s.textContent=c;w.append(s);ch.push(s)});el.append(w);if(i<a.length-1)el.append(' ')});
return {el,ch,kind:'w',n:0,pos:[]}});
const inks=$$('.ink').map(el=>({el,kind:'i',len:0,svg:el.ownerSVGElement}));
if(RM){writes.forEach(w=>w.ch.forEach(c=>c.classList.add('on')));inks.forEach(i=>i.el.style.strokeDashoffset=0);$$('[data-r]').forEach(e=>e.classList.add('on'))}
let pieces=[...writes,...inks],vh=innerHeight,vw=innerWidth;
function measure(){document.documentElement.classList.add('measuring');vh=innerHeight;vw=innerWidth;const sy=scrollY;
writes.forEach(w=>{const r=w.el.getBoundingClientRect();w.top=r.top+sy;w.h=r.height;w.pos=w.ch.map(c=>{const b=c.getBoundingClientRect();return [b.right,b.bottom-b.height*.25+sy]})});
inks.forEach(i=>{const r=(i.svg.getBoundingClientRect());i.top=r.top+sy;i.h=r.height;i.len=i.el.getTotalLength()});
pieces.sort((a,b)=>a.top-b.top);document.documentElement.classList.remove('measuring')}

/* pen */
const pen=$('#pen');let px=-300,py=300,pa=30,lift=1,tgt=null,over=null,prevx=0;
const K=()=>vw<640?.6:vw<1000?.76:.96;
function setPen(x,y,a,l){pen.style.transform=`translate(${x-30}px,${y-246}px) rotate(${a+l*7}deg) scale(${K()})`;pen.style.filter=`drop-shadow(${3+l*9}px ${6+l*12}px ${3+l*5}px rgba(0,0,0,${.28-l*.1}))`}

/* calligraphy */
const wc=$('#word'),wx=wc.getContext('2d');
const P=[[[38,135],[40,200],[41,268]],[[42,225],[46,150],[78,128],[100,152],[88,188],[56,186],[44,170],[60,160],[100,160],[118,172]],
[[118,172],[132,134],[160,130],[172,158],[156,188],[132,184],[130,150],[150,136],[178,150],[196,138]],
[[196,138],[200,185],[204,150],[222,130],[242,142],[248,110]],[[248,110],[250,150],[256,185],[274,190],[290,150]],[[232,128],[286,126]],
[[290,150],[304,215],[316,120],[334,50],[320,38],[308,60],[312,150],[316,230],[302,262],[290,244],[304,215],[330,175],[350,150]],[[294,128],[346,126]],
[[350,150],[372,130],[394,150],[384,184],[362,178],[360,150],[382,132],[404,150],[420,160]],
[[420,160],[440,100],[458,40],[466,70],[452,130],[448,180],[466,190],[490,150]],[[480,150],[484,185],[500,190],[518,150]],[[484,116],[486,118]],
[[518,150],[536,130],[560,150],[550,184],[528,178],[526,150],[548,134],[572,150],[600,128]],[[40,294],[200,284],[400,291],[640,274]]];
const NIB=-.7,S=[];
P.forEach((pts,si)=>{if(S.length){const l=S[S.length-1];for(let k=1;k<=10;k++){const t=k/10;S.push({x:l.x+(pts[0][0]-l.x)*t,y:l.y+(pts[0][1]-l.y)*t,up:1})}}
const q=[pts[0],...pts,pts[pts.length-1]],o=[];
for(let i=1;i<q.length-2;i++){const[p0,p1,p2,p3]=[q[i-1],q[i],q[i+1],q[i+2]],n=Math.max(2,Math.ceil(Math.hypot(p2[0]-p1[0],p2[1]-p1[1])/1.4));
for(let k=0;k<n;k++){const t=k/n,t2=t*t,t3=t2*t,f=(a,b,c,d)=>.5*(2*b+(-a+c)*t+(2*a-5*b+4*c-d)*t2+(-a+3*b-3*c+d)*t3);o.push({x:f(p0[0],p1[0],p2[0],p3[0]),y:f(p0[1],p1[1],p2[1],p3[1]),up:0})}}
o.forEach((s,i)=>{const n=o[Math.min(i+1,o.length-1)],pr=o[Math.max(i-1,0)];const a=Math.atan2(n.y-pr.y,n.x-pr.x);s.w=.8+3.4*Math.abs(Math.sin(a-NIB));if(i<4||i>o.length-5)s.w*=1.25;S.push(s)})});
let drawn=0,heroC=null;
function sizeWord(){const r=wc.getBoundingClientRect(),d=devicePixelRatio||1;wc.width=r.width*d;wc.height=r.height*d;wx.setTransform(r.width/760*d,0,0,r.width/760*d,41*r.width/760*d,0);const was=drawn;drawn=0;drawTo(was)}
function drawTo(n){wx.fillStyle=heroC||(heroC=col());for(let i=drawn;i<n&&i<S.length;i++){const s=S[i];if(s.up)continue;wx.beginPath();wx.ellipse(s.x,s.y,s.w*1.7,.9,NIB,0,7);wx.fill()}drawn=Math.max(drawn,Math.min(n,S.length))}
const gr=$('#greet');let intro=!RM,t0=0;
function sampleXY(i){const s=S[clamp(Math.floor(i),0,S.length-1)],r=wc.getBoundingClientRect(),k=r.width/760;return [r.left+(s.x+41)*k,r.top+s.y*k,s.up]}
function finishIntro(){if(!intro)return;intro=false;gr.style.clipPath='none';drawTo(S.length);$$('[data-r]').forEach(e=>e.classList.add('on'));$('#nav').classList.add('on')}
let rev1=0,rev2=0;
const gtipEl=document.createElement('span');gtipEl.style.cssText='position:absolute;left:0;top:0;width:0;height:0;pointer-events:none';gr.appendChild(gtipEl);
// Pen position on the greeting's own (rotated, 3D-transformed) baseline, read from a zero-size marker so it matches the clip reveal exactly.
const gtip=p=>{gtipEl.style.left=p*gr.offsetWidth+'px';gtipEl.style.top=gr.offsetHeight*.74+'px';const b=gtipEl.getBoundingClientRect();return[b.left,b.top]};
function introStep(now){const t=(now-t0)/1000;
if(t>.4&&!rev1){rev1=1;$('.hp').classList.add('on');$('#nav').classList.add('on')}
if(t>2&&!rev2){rev2=1;$$('[data-r]').forEach(e=>e.classList.add('on'))}
if(t<2){const e=1-Math.pow(1-t/2,3),a=gtip(0);tgt=[vw+80+(a[0]-vw-80)*e,a[1]-(1-e)*60,1]}
else if(t<5){const p=(t-2)/3,a=gtip(p);gr.style.clipPath=`inset(-12px ${100-p*100}% -12px 0)`;tgt=[a[0],a[1]+Math.sin(p*18)*3,0]}
else if(t<6.2){gr.style.clipPath='none';const a=sampleXY(0),b=gtip(1),p=(t-5)/1.2,e=p*p*(3-2*p);tgt=[b[0]+(a[0]-b[0])*e,b[1]+(a[1]-b[1])*e,1]}
else if(t<22){const p=(t-6.2)/15.8,i=p*p*(3-2*p)*S.length;drawTo(i);const a=sampleXY(i);tgt=[a[0],a[1],a[2]]}
else{finishIntro();return}
}
/* scroll engine */
function prog(p,a,b){return clamp((vh*a-(p.top-scrollY))/(p.h*b+vh*.5))}
const Q=document.createElementNS('http://www.w3.org/2000/svg','svg');
let lsy=-1;function frame(now){if(dead)return;raf=requestAnimationFrame(frame);if(!intro&&!over&&tgt&&scrollY===lsy&&Math.abs(tgt[0]-px)<.4&&Math.abs(tgt[1]-py)<.4&&Math.abs((tgt[2]||0)-lift)<.03)return;lsy=scrollY;
if(intro&&scrollY>30)finishIntro();
if(intro){if(!t0)t0=now;introStep(now)}
let act=null,ap=0;const sy=scrollY;
if(!intro||sy>0){for(const p of pieces){const pr=p.kind=='w'?prog(p,.8,.35):clamp((vh*.82-(p.top-sy))/(p.h*.6+vh*.42));p.p=pr;
if(p.kind=='w'){const n=Math.round(pr*p.ch.length);if(n!=p.n){if(n>0&&p.n==0)p.el.style.setProperty('--wc',col());p.ch.forEach((c,i)=>c.classList.toggle('on',i<n));p.n=n}}
else{if(pr>0&&!p.c){p.c=1;p.el.style.setProperty('--wc',col())}if(pr==0)p.c=0;p.el.style.strokeDashoffset=1-pr}
if(pr>0&&pr<1&&(p.kind=='w'||p.el.hasAttribute('data-pen'))){act=p;ap=pr}}}
if(!intro){
if(over)tgt=over;
else if(act){if(act.kind=='w'){const n=Math.max(1,act.n),q=act.pos[n-1];tgt=[q[0],q[1]-sy,0]}else{const pt=act.el.getPointAtLength(ap*act.len),m=act.el.getScreenCTM();tgt=[pt.x*m.a+pt.y*m.c+m.e,pt.x*m.b+pt.y*m.d+m.f,0]}}
else if(sy<120){const a=sampleXY(S.length-1);tgt=[a[0],a[1],1]}
else tgt=[vw*.9,vh*.86,1]}
if(tgt&&!RM){const k=intro?1:.14;px=intro?tgt[0]:px+(tgt[0]-px)*k;py=intro?tgt[1]:py+(tgt[1]-py)*k;lift+=((tgt[2]||0)-lift)*.2;const v=clamp((px-prevx)*.5,-6,6);prevx=px;pa+=((30+v)-pa)*.2;pen.style.opacity=1;setPen(px,py-lift*14,pa,lift)}
$('#nav').classList.toggle('sc',sy>40)}
$$('section:not(#hero)').forEach((s,i)=>s.dataset.n='0'+(i+1));
$('#bottle').addEventListener('click',()=>{if(over||intro)return;const b=$('#bottle').getBoundingClientRect();over=[b.left+b.width*.5,b.top+34,0];setTimeout(()=>{ci=(ci+1)%4;try{localStorage.setItem('inkci',ci)}catch(e){}bottleFill();$('#bottle').classList.add('dip');over=[b.left+b.width*.5,b.top-30,1]},900);setTimeout(()=>{$('#bottle').classList.remove('dip');over=null},1700)});
/* doodle */
const dc=$('#doodle'),dx=dc.getContext('2d'),hero=$('#hero');let dd=false,lx,ly,has=false;
function sizeD(){const r=hero.getBoundingClientRect(),d=devicePixelRatio||1;dc.width=r.width*d;dc.height=r.height*d;dx.setTransform(d,0,0,d,0,0)}
hero.addEventListener('pointerdown',e=>{if(e.pointerType=='touch'||intro||e.target.closest('a,button'))return;dd=true;const r=hero.getBoundingClientRect();lx=e.clientX-r.left;ly=e.clientY-r.top});
on(window,'pointermove',e=>{if(!dd)return;const r=hero.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top,v=Math.hypot(x-lx,y-ly);dx.strokeStyle=col();dx.lineCap='round';dx.lineWidth=clamp(5-v*.12,1.4,4.5);dx.beginPath();dx.moveTo(lx,ly);dx.lineTo(x,y);dx.stroke();lx=x;ly=y;over=[e.clientX,e.clientY,0];if(!has){has=true;$('#clear').style.display='block'}});
on(window,'pointerup',()=>{if(dd){dd=false;over=null}});
$('#clear').addEventListener('click',()=>{dx.clearRect(0,0,dc.width,dc.height);has=false;$('#clear').style.display='none'});
const st=$('#stage');if(!RM&&matchMedia('(hover:hover) and (min-width:900px)').matches)hero.addEventListener('pointermove',e=>{const r=hero.getBoundingClientRect();st.style.setProperty('--mx',((e.clientX-r.left)/r.width-.5)*2);st.style.setProperty('--my',((e.clientY-r.top)/r.height-.5)*2)});
/* init */
let rt;function re(){lsy=-1;measure();sizeWord();sizeD()}
on(window,'resize',()=>{clearTimeout(rt);rt=setTimeout(re,150)});
Promise.race([document.fonts?document.fonts.ready:Promise.resolve(),new Promise(r=>setTimeout(r,1200))]).then(()=>{if(dead)return;re();if(RM){finishIntro();sizeWord()}else raf=requestAnimationFrame(frame)});
on(window,'load',re);
// Re-measure whenever layout can have moved (fonts, images, expanded sections, resize) and after scrolling settles, so cached pen/ink positions never go stale.
const rm=()=>{lsy=-1;measure()};let rt2=0,sst=0;
const ro=new ResizeObserver(()=>{clearTimeout(rt2);rt2=setTimeout(rm,120)});ro.observe(document.body);offs.push(()=>{ro.disconnect();clearTimeout(rt2);clearTimeout(sst)});
on(window,'scroll',()=>{clearTimeout(sst);sst=setTimeout(rm,300)},{passive:true});
if(document.fonts)on(document.fonts,'loadingdone',()=>setTimeout(rm,50));
on(window,'ink:remeasure',()=>setTimeout(rm,0));
if(RM){document.getElementById('nav').classList.add('on')}
return()=>{dead=true;gtipEl.remove();cancelAnimationFrame(raf);offs.forEach(f=>f())}}
