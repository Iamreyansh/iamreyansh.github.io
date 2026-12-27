// A small runner built from data/year.js. One column is one week; its height is that week's contributions.
{
const cv=document.getElementById('g'),c=cv.getContext('2d'),Y=window.YEAR,D=Y.days,weeks=[];
D.forEach((d,i)=>{const k=Math.floor(i/7);(weeks[k]??={n:0,date:d[0]}).n+=d[1]});
const max=Math.max(...weeks.map(w=>w.n)),CW=112,LV=weeks.map(w=>w.n?Math.max(1,Math.round(w.n/max*6)):0),END=weeks.length*CW;
cv.setAttribute('aria-label',`A side-scrolling game level made from ${Y.total} GitHub contributions. Long flat desert, with a few hills.`);
const cactus=weeks.map((w,i)=>!w.n&&i>1&&i%3===1&&!LV[i-1]&&!LV[i+1]?i*CW+CW*.5:null).filter(Boolean);
const QUIP=['Ouch. Like Mondays.','The cactus was there first.','Skill issue.','Bold strategy.','It has been standing still all year.'];
let W=0,H=0,x=40,y=0,vy=0,air=false,hits=0,got=new Set,hurt=0,on=false,vis=false,last=0,done=false,msg='',U=1;
const gy=px=>{const i=Math.max(0,Math.min(weeks.length-1,Math.floor(px/CW)));return LV[i]*24};
const stat=()=>document.getElementById('gs').textContent=`${[...got].reduce((a,i)=>a+weeks[i].n,0)} of ${Y.total} contributions, ${hits} ${hits===1?'cactus':'cacti'} hugged`;
const jump=()=>{if(done){x=40;y=0;vy=0;hits=0;got.clear();done=false;msg='';on=true;stat();return}if(!on){on=true;return}if(!air){vy=430;air=true}};
cv.addEventListener('pointerdown',jump);cv.addEventListener('keydown',e=>{if([' ','ArrowUp','Enter'].includes(e.key)){e.preventDefault();if(!e.repeat)jump()}});
const step=dt=>{if(!on||done)return;hurt=Math.max(0,hurt-dt);x+=(hurt>.9?60:185)*dt;const g=gy(x+12);
  if(g>y+1&&!air){vy=Math.sqrt(2*1150*(g-y+16));air=true}
  if(air){vy-=1150*dt;y+=vy*dt;if(vy<0&&y<=g){y=g;vy=0;air=false}else if(y<g&&vy>=0&&g-y>30)vy=Math.max(vy,Math.sqrt(2*1150*(g-y+12)))}else if(y>g){air=true;vy=0}
  const i=Math.floor((x+12)/CW);if(weeks[i]?.n&&!got.has(i)){got.add(i);stat()}
  if(hurt<=0)for(const k of cactus)if(Math.abs(x+12-k)<19&&y<30){hits++;hurt=1.5;msg=QUIP[hits%QUIP.length];stat()}
  if(hurt<=0)msg='';if(x>END-60){done=true;msg='You reached December. Nothing happens.'}};
const draw=t=>{const d=Math.min(devicePixelRatio||1,2);W=cv.clientWidth;H=cv.clientHeight;if(cv.width!==Math.round(W*d)||cv.height!==Math.round(H*d)){cv.width=Math.round(W*d);cv.height=Math.round(H*d)}
  U=H/330;c.setTransform(d*U,0,0,d*U,0,0);const w=W/U,G=262,cam=Math.max(0,Math.min(END-w+40,x-w*.28));
  const s=c.createLinearGradient(0,0,0,300);s.addColorStop(0,'#ffd23f');s.addColorStop(1,'#ff8b4d');c.fillStyle=s;c.fillRect(0,0,w,330);c.fillStyle='#fff3c4';c.beginPath();c.arc(w*.78,74,34,0,7);c.fill();
  c.fillStyle='#f47c39';c.beginPath();c.moveTo(0,330);for(let q=0;q<=w;q+=10)c.lineTo(q,205+Math.sin((q+cam*.25)/130)*20);c.lineTo(w,330);c.fill();
  c.save();c.translate(-cam,0);c.font='600 13px "Host Grotesk",sans-serif';c.textAlign='left';let m='';
  weeks.forEach((k,i)=>{const X=i*CW;if(X<cam-CW||X>cam+w)return;const h=LV[i]*24;c.fillStyle='#8f3417';c.fillRect(X,G-h,CW+.6,330);for(let b=0;b<LV[i];b++){c.fillStyle=got.has(i)?'#d4ff3a':'#1f3bff';for(let q=0;q<4;q++)c.fillRect(X+q*28+1.5,G-h+b*24+1.5,25,21)}});
  weeks.forEach((k,i)=>{const mo=k.date.slice(0,7);if(mo===m)return;m=mo;const X=i*CW+16,n=D.filter(q=>q[0].startsWith(mo)).reduce((a,q)=>a+q[1],0);if(X<cam-160||X>cam+w)return;const T=new Date(k.date+'T12:00').toLocaleString('en',{month:'short'})+(n?`: ${n}`:': nothing'),h=LV[i]*24;c.fillStyle='#0a0a0c';c.fillRect(X+3,G-h-30,4,30);const z=c.measureText(T).width+18;c.fillRect(X-6,G-h-54,z,26);c.fillStyle='#fff';c.fillText(T,X+3,G-h-36)});
  c.fillStyle='#17693f';for(const k of cactus){if(k<cam-40||k>cam+w+40)continue;c.fillRect(k-4,G-36,8,36);c.fillRect(k-15,G-27,6,13);c.fillRect(k-15,G-17,14,5);c.fillRect(k+9,G-31,6,15);c.fillRect(k+2,G-20,13,5)}
  c.fillStyle='#0a0a0c';c.fillRect(END-44,G-gy(END-44)-70,4,70);c.fillStyle='#d4ff3a';c.fillRect(END-40,G-gy(END-44)-70+Math.sin(t*4)*1.5,30,19);
  if(!(hurt>0&&Math.floor(t*12)%2)){const X=x,Z=G-y,l=air||!on||done?0:Math.floor(t*11)%2;c.fillStyle='#0a0a0c';c.fillRect(X,Z-32,25,25);c.fillRect(X+(l?1:4),Z-8,6,8);c.fillRect(X+(l?17:14),Z-8,6,8);c.fillStyle='#fff';c.fillRect(X+14,Z-26,7,8);c.fillStyle='#0a0a0c';c.fillRect(X+18,Z-23,3,4)}
  c.restore();const T=msg||(on?'':'Press space or tap to begin the journey');if(T){c.font='600 20px "Host Grotesk",sans-serif';if(c.measureText(T).width>w-24)c.font='600 14px "Host Grotesk",sans-serif';c.textAlign='center';c.fillStyle='#0a0a0c';c.fillText(T,w/2,44)}};
stat();new IntersectionObserver(e=>{vis=e[0].isIntersecting;if(vis&&window.CALM&&!on)draw(0)}).observe(cv);
const loop=t=>{const dt=Math.min(.033,(t-last)/1000);last=t;if(vis&&(!window.CALM||on)){step(dt);draw(t/1000)}requestAnimationFrame(loop)};requestAnimationFrame(loop);
window.__game={get x(){return x},get done(){return done},get y(){return y},cactus,step,jump};
}
