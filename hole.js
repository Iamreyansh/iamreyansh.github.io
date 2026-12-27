// The button nobody should press, the black hole behind it, and the way back.
{
const $=i=>document.getElementById(i),calm=window.CALM,touch=matchMedia('(hover:none),(pointer:coarse)').matches,mac=/Mac/.test(navigator.platform),cmd=mac?'⌘':'Ctrl';
const btn=$('boom'),cap=$('boomsay'),gone=$('gone'),main=document.querySelector('main'),notch=$('notch'),ground=$('ground'),h1=document.querySelector('h1'),S=window.SWARM||{};
const cl=x=>Math.max(0,Math.min(1,x)),io=x=>x*x*(3-2*x),back=x=>1+2.4*(x-1)**3+1.4*(x-1)**2;
const say=(e,t)=>{e.textContent=t;e.classList.remove('swap');void e.offsetWidth;e.classList.add('swap')};
const run=(sec,f)=>new Promise(ok=>{let t=0,last=0;const k=ms=>{t+=last?Math.min(.1,(ms-last)/1000):0;last=ms;f(Math.min(t,sec));t<sec?requestAnimationFrame(k):ok()};requestAnimationFrame(k)});

/* the hole: light bent around a mass, ray by ray, so the disc wraps over the top the way it should */
const cv=document.createElement('canvas');cv.id='hole';cv.setAttribute('aria-hidden','true');document.body.append(cv);
let gl,ut,H={x:0,y:0,s:0,gulp:0};
const start=()=>{if(gl!==undefined)return;gl=cv.getContext('webgl',{alpha:true,premultipliedAlpha:true});if(!gl){cv.classList.add('flat');return}
 const VS='attribute vec2 a;varying vec2 v;void main(){v=a;gl_Position=vec4(a,0,1);}';
 const FS=`precision highp float;varying vec2 v;uniform float t;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
void main(){if(dot(v,v)>1.)discard;float ro=-.32;vec2 u=mat2(cos(ro),sin(ro),-sin(ro),cos(ro))*v*7.4;
float e=.2;vec3 up=vec3(0,cos(e),-sin(e)),fw=vec3(0,-sin(e),-cos(e));vec3 p=vec3(u.x,0,0)+up*u.y-fw*12.,d=fw;
vec3 j=cross(p,d);float h2=dot(j,j),al=0.,r=12.;vec3 c=vec3(0);bool in_=false;
for(int i=0;i<90;i++){r=length(p);if(r<1.){in_=true;break;}if(r>14.&&dot(p,d)>0.)break;float s=clamp(r*.13,.07,1.1);d+=-1.5*h2*p/pow(r,5.)*s;vec3 q=p+d*s;
if(p.y*q.y<0.){vec3 x=mix(p,q,p.y/(p.y-q.y));float R=length(x.xz);if(R>2.5&&R<6.6){float a=atan(x.z,x.x)+t*7./pow(R,1.5);
float g=n(vec2(cos(a),sin(a))*2.5+R*2.2)*.55+n(vec2(R*7.,2.))*.45;float k=smoothstep(2.5,3.,R)*smoothstep(6.6,4.4,R);float hot=smoothstep(6.4,2.6,R),dop=1.+.45*x.x/R;
vec3 C=mix(vec3(1.,.24,.08),vec3(1.,.86,.42),hot*g*1.5)*dop*(.75+.8*g);float A=clamp(k*(.45+g),0.,1.);c+=(1.-al)*A*C;al+=(1.-al)*A;}}p=q;}
if(in_)al=1.;else{float b=length(u);float o=exp(-max(b-2.6,0.)*1.5)*.75;c+=(1.-al)*vec3(.05,.02,.05)*o;al+=(1.-al)*o;}
float f=smoothstep(1.,.86,length(v));gl_FragColor=vec4(min(c,1.),al)*f;}`;
 const mk=(ty,s)=>{const o=gl.createShader(ty);gl.shaderSource(o,s);gl.compileShader(o);return o},p=gl.createProgram();gl.attachShader(p,mk(gl.VERTEX_SHADER,VS));gl.attachShader(p,mk(gl.FRAGMENT_SHADER,FS));gl.linkProgram(p);
 if(!gl.getProgramParameter(p,gl.LINK_STATUS)){console.warn(gl.getProgramInfoLog(p));gl=null;cv.classList.add('flat');return}
 gl.useProgram(p);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const a=gl.getAttribLocation(p,'a');gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);ut=gl.getUniformLocation(p,'t')};
const size=()=>{const w=Math.min(innerWidth*1.45,innerHeight*1.15,1100),px=Math.round(Math.min(w,innerWidth<700?460:760));cv.style.width=cv.style.height=w+'px';cv.width=cv.height=px;gl?.viewport(0,0,px,px)};
const hole=t=>{H.gulp*=.9;cv.style.display=H.s>.002?'block':'none';cv.style.transform=`translate(${H.x}px,${H.y}px) translate(-50%,-50%) scale(${Math.max(0,H.s+H.gulp)})`;if(gl&&H.s>.002){gl.uniform1f(ut,t);gl.drawArrays(gl.TRIANGLES,0,3)}};

/* everything it can eat */
const FOOD='h1 .wd,h2 .wd,p.big,.split .pill,.ask form,#ans,#chips button,#board>div,#g,.under span,#plate,#boomsay,.rev li,#deal,#starit,footer>*,#notch,#cookie';
let food=[];
const words=on=>{for(const h of document.querySelectorAll('main h1,main h2')){if(on){h.dataset.was=h.innerHTML;h.innerHTML=h.innerHTML.replace(/(<br>)|([^\s<>]+)/g,(m,br)=>br||`<span>${m}</span>`);
 // pin the line breaks first, or the headline re-wraps the moment its words come loose
 const w=[...h.querySelectorAll('span')],y=w.map(e=>e.getBoundingClientRect().top);h.style.whiteSpace='nowrap';w.forEach((e,i)=>{if(i&&Math.abs(y[i]-y[i-1])>4&&e.previousElementSibling?.tagName!=='BR')e.before(document.createElement('br'));e.className='wd'})}else{h.style.whiteSpace='';h.innerHTML=h.dataset.was;delete h.dataset.was}}};
const gather=list=>{const D=Math.hypot(innerWidth,innerHeight);return list.map(e=>{const r=e.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2,dx=x-H.cx,dy=y-H.cy,d=Math.hypot(dx,dy);return{e,x,y,d,a:Math.atan2(dy,dx),r:Math.min(d,D*.62+Math.max(r.width,r.height)/2),far:d>D*.62+Math.max(r.width,r.height)/2}}).filter(p=>p.e.offsetWidth).sort((a,b)=>a.d-b.d)};
const put=(p,u)=>{const s=p.e.style;if(u<=0){s.transform=p.far?'scale(0)':'';s.opacity=p.far?0:'';return}if(u>=1){s.opacity=0;s.transform='scale(0)';return}
 const e=u*u,a=p.a+e*3.4,r=p.r*(1-e*u),x=H.cx+(H.x-H.cx)*e+Math.cos(a)*r,y=H.cy+(H.y-H.cy)*e+Math.sin(a)*r,k=1-e,st=1+Math.sin(u*3.14)*.7;s.opacity=1;
 s.transform=`translate(${x-p.x}px,${y-p.y}px) rotate(${a}rad) scale(${k*st},${k/st}) rotate(${e*2.5-a}rad)`};
const drain=k=>{ground.style.clipPath=k<=0?'':`circle(${(1-k)*Math.hypot(innerWidth,innerHeight)}px at ${H.x}px ${H.y}px)`};
const swarm=k=>{S.e=k;S.x=H.x;S.y=H.y;S.draw?.()};

/* what comes back slightly wrong, one press at a time */
const WRONG=[['Everything is back. One word at the very top may have changed species.',()=>h1.innerHTML='I make software. <br>Mostly on porpoise.',()=>h1.innerHTML='I make software. <br>Mostly on purpose.'],
 ['Fixed the porpoise. The 3D things came back upside down. Swings and roundabouts.',()=>S.f=-1,()=>S.f=1],
 ['Right way up again. The font did not survive. My condolences.',()=>document.body.classList.add('comic'),()=>document.body.classList.remove('comic')],
 ['Font restored. The whole site is now slightly crooked and you will never unsee it.',()=>main.classList.add('crooked'),()=>main.classList.remove('crooked')],
 ['Everything is fixed. Nothing is wrong. Which should worry you more.',()=>{},()=>{}]];
const SAID=[['Great. You deleted the website.','There was one rule. It was written above the button.'],['Again? On purpose this time?','I had just finished putting it back.'],['This is a pattern now.','I would tell your manager, but you deleted the contact form.'],['You know what this does.','And yet, here we both are, in the nothing.'],['I am billing you for this one.','Black holes are not cheap. The disposal fees alone.']];
const BTN=['You pressed it. Do not press it again','Twice. You pressed it twice','I am not angry, just rendering','Please get a hobby','Fine, press it. You were going to anyway'];
const WAIT=['Take your time. There is nothing to see. Literally.','You have been staring at nothing for a while now.','This is still my most minimalist design.','Some people would pay an agency for this much white space.','The site is not coming back by itself. I checked.'];
let n=0,state='idle',wrong=null,timer=0,wi=0,poke=0,scrollAt=0,btnTop=0;

const stop=e=>{if(state!=='idle')e.preventDefault()};addEventListener('wheel',stop,{passive:false});addEventListener('touchmove',stop,{passive:false});
const eat=async()=>{if(state!=='idle')return;state='eating';start();size();
 const b=btn.getBoundingClientRect(),bx=b.left+b.width/2,by=b.top+b.height/2;scrollAt=scrollY;btnTop=b.top;scrollTo({top:scrollAt,behavior:'instant'});H.cx=innerWidth/2;H.cy=innerHeight*.47;H.x=bx;H.y=by;main.inert=notch.inert=true;
 words(true);const all=gather([...document.querySelectorAll(FOOD)]),cap_=innerWidth<700?60:120;food=all;all.forEach((p,i)=>{p.e.classList.add('food');p.skip=i>=cap_});const N=Math.min(all.length,cap_);
 if(calm){food.forEach(p=>put(p,1));H.x=H.cx;H.y=H.cy;drain(1);swarm(1)}
 else{window.notchSay?.('I said DO NOT');
  await run(5.1,t=>{const m=io(cl((t-.35)/1.1));H.x=bx+(H.cx-bx)*m;H.y=by+(H.cy-by)*m;H.s=(t<4.45?back(cl(t/.9))*(.55+.45*io(cl((t-.8)/2.6))):(1+.18*Math.sin(cl((t-4.45)/.3)*3.14))*(1-cl((t-4.6)/.42)**2));
   food.forEach((p,i)=>{const u=p.skip?(t>1.2?1:0):cl((t-.45-i/N*2.1)/1.25);if(u>=1&&!p.done){p.done=1;H.gulp=Math.min(.09,H.gulp+.018)}put(p,u)});swarm(cl((t-.7)/2.7));drain(io(cl((t-3.1)/1.25)));hole(t)})}
 H.s=0;hole(0);state='void';n++;const [a,c]=SAID[Math.min(n,SAID.length)-1];
 gone.innerHTML=`<h2 tabindex="-1">${a}</h2><p class="big">${c}</p><p class="big">${touch?'There is an Undo button. I built it because I knew you would.':`Press ${cmd} and Z, like you do with all your other decisions.`}</p><button type="button" class="undo">${touch?'Undo':`<kbd>${cmd}</kbd><kbd>Z</kbd>`}</button><p class="mutter" aria-live="polite"></p>`;
 gone.hidden=false;gone.querySelector('h2').focus({preventScroll:true});poke=0;wi=0;gone.querySelector('.undo').onclick=()=>{if(!touch&&!poke++)return mutter('That is a picture of keys. The real ones are further down.');undo()};
 timer=setInterval(()=>mutter(WAIT[wi++%WAIT.length]),7000)};
const mutter=t=>{const m=gone.querySelector('.mutter');if(m)say(m,t)};

const undo=async()=>{if(state!=='void')return;state='undoing';clearInterval(timer);H.x=H.cx=innerWidth/2;H.y=H.cy=innerHeight*.47;size();
 // whatever changed size while it was gone gets measured again
 food.forEach(p=>{p.e.style.transform=p.e.style.opacity=''});scrollTo({top:scrollAt,behavior:'instant'});wrong?.[2]();const back_=gather(food.map(p=>p.e)),cap_=innerWidth<700?60:120;food=back_;food.forEach((p,i)=>{p.skip=i>=cap_;put(p,1)});const N=Math.min(food.length,cap_);
 if(!calm){const crumbs=gather([...gone.children]);
  await run(1.75,t=>{H.s=back(cl(t/.7))*.8;crumbs.forEach((p,i)=>put(p,cl((t-.35-i*.13)/.8)));hole(t)});gone.hidden=true;
  await run(3.3,t=>{H.s=t<.45?.8+.25*io(t/.45):1.05*(1-io(cl((t-2)/.9)));if(t>.4&&t<.5)H.gulp=.12;drain(1-io(cl((t-.4)/1)));swarm(1-cl((t-.6)/2.2));food.forEach((p,i)=>put(p,1-(p.skip?cl((t-3)*9):cl((t-.55-(1-i/N)*1.1)/1.3))));hole(t)})}
 gone.hidden=true;H.s=0;hole(0);drain(0);food.forEach(p=>{p.e.classList.remove('food');p.e.style.transform=p.e.style.opacity=''});words(false);food=[];
 wrong=WRONG[(n-1)%WRONG.length];wrong[1]();scrollBy({top:btn.getBoundingClientRect().top-btnTop,behavior:'instant'});swarm(0);main.inert=notch.inert=false;state='idle';
 btn.setAttribute('aria-label',BTN[Math.min(n,BTN.length)-1]);say(cap,wrong[0]);window.notchSay?.('*burp*');btn.focus({preventScroll:true})};

addEventListener('keydown',e=>{if(state==='idle')return;const z=(e.ctrlKey||e.metaKey)&&!e.shiftKey&&(e.code==='KeyZ'||e.key.toLowerCase()==='z');
 if(state!=='void'){if([' ','ArrowUp','ArrowDown','PageUp','PageDown','Home','End'].includes(e.key)||z)e.preventDefault();return}
 if(z){e.preventDefault();undo();return}if(['Control','Meta','Shift','Alt','Tab'].includes(e.key)||/^F\d/.test(e.key)||e.target.closest?.('button'))return;
 if(e.ctrlKey||e.metaKey){if(e.key.toLowerCase()==='y')mutter('Redo? You want MORE of this?');return}
 mutter(e.key==='Escape'?'There is no escape. There is only undo.':e.key.toLowerCase()==='z'?`Half right. Now with ${cmd}.`:e.key==='Enter'?'Enter what? There is nothing left to enter.':/^[a-z0-9]$/i.test(e.key)?`That was "${e.key.toUpperCase()}". Close, in the sense that it is also a key.`:'Not that one either.')});

/* it does try to warn people */
const WARN=['Step away from the button.','There are so many other things to click.','I am begging you, as a website.','You have the self-control of a cat near a glass.','Go on then. See what happens.'];let wn=0;
btn.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'&&state==='idle'&&!n)say(cap,WARN[wn++%WARN.length])});btn.onclick=eat;

/* the cookie banner, minus the cookies */
const ck=$('cookie');let seen=0;addEventListener('scroll',()=>{if(state!=='idle')return;if(!seen&&scrollY>innerHeight*.6){seen=1;ck.hidden=false;setTimeout(()=>{if(ck.isConnected&&ck.querySelector('button')&&!ck.contains(document.activeElement))shut('Ignored. Now I know how the other banners feel.')},9000)}const r=$('press').getBoundingClientRect();ck.classList.toggle('held',r.top<innerHeight*.8&&r.bottom>innerHeight*.2)},{passive:true});
const shut=t=>{ck.innerHTML=`<p role="status">${t}</p>`;setTimeout(()=>ck.remove(),2600)};
ck.onclick=e=>{const b=e.target.closest('button');if(!b)return;shut(b.dataset.k?'Rejected. Nothing has stopped happening.':'Thank you. Nothing has been accepted.')};

/* leaving */
const T=document.title,BYE=['Oh. Okay. Leave.','I was mid-sentence','Is it another tab?'];let bi=0,tt=0;
document.addEventListener('visibilitychange',()=>{clearTimeout(tt);if(document.hidden)document.title=BYE[bi++%BYE.length];else{document.title='Look who came back';tt=setTimeout(()=>document.title=T,2500)}});
window.__hole={get state(){return state},get n(){return n}};
}
