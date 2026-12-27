// Every moving picture on the site is drawn here. Each one gets (c = canvas, w, h, t = seconds, m = pointer 0..1).
{
const F='"Host Grotesk",system-ui,sans-serif',S=Math.sin,TAU=Math.PI*2;
const bg=(c,w,h,a,b)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,a);g.addColorStop(1,b);c.fillStyle=g;c.fillRect(0,0,w,h)};
const rr=(c,x,y,w,h,r)=>{c.beginPath();c.roundRect(x,y,w,h,r);c.fill()};
const ease=x=>x<0?0:x>1?1:x*x*(3-2*x);
const pulse=(t,p,a,b)=>{const k=t%p/p;return ease((k-a)/.08)-ease((k-b)/.08)};
window.ART={
 // a notch that opens to share useless information
 notch(c,w,h,t,m){bg(c,w,h,'#ff5a2b','#ffb27d');const u=Math.min(w,h)/100,o=pulse(t,6,.18,.72);
  c.fillStyle='#ffffff2e';for(let i=0;i<5;i++){c.beginPath();c.arc(w*(.5+(m.x-.5)*.1*i),h*1.05,u*(26+i*21+3*S(t+i)),0,TAU);c.fill()}
  const W=u*(38+46*o),H=u*(13+25*o);c.fillStyle='#000';c.beginPath();c.roundRect(w/2-W/2,-1,W,H,[0,0,u*8,u*8]);c.fill();
  c.save();c.globalAlpha=o;c.fillStyle='#d4ff3a';rr(c,w/2-W/2+u*7,u*13,u*15,u*15,u*3);c.fillStyle='#000';const b=S(t*9)*u*1.5;for(let i=0;i<3;i++)c.fillRect(w/2-W/2+u*(10+i*3.6),u*20-u*3-b*(i%2?1:-1),u*1.8,u*6+2*b*(i%2?1:-1));
  c.fillStyle='#fff';rr(c,w/2-W/2+u*28,u*15,u*42*(W/(u*84)),u*3,u*2);c.fillStyle='#777';rr(c,w/2-W/2+u*28,u*22,u*27,u*3,u*2);c.restore();
  const s=u*17,g=u*4,x0=w/2-(s*3+g*2)/2,y0=h*.56-(h<w?u*8:0);for(let i=0;i<6;i++){const p=(Math.floor(t*1.6)*5%6)==i?1-ease((t*1.6%1)*1.8):0,x=x0+(i%3)*(s+g),y=y0+Math.floor(i/3)*(s+g);c.fillStyle='#8a2408';rr(c,x,y+u*2.4,s,s,u*4);c.fillStyle=p>.05?'#d4ff3a':'#fff';rr(c,x,y+u*2.4*p,s,s,u*4)}},
 // word by word captions, the way the internet talks now
 words(c,w,h,t,m){bg(c,w,h,'#1f3bff','#0a1472');const W=['WAIT','FOR','IT','WAIT','HE','DID','NOT','JUST'],i=Math.floor(t*2.2)%W.length,k=t*2.2%1;
  const u=Math.min(w*1.5,h)/100,ch=h*.84,cw=Math.min(ch*9/16,w*.72),cx=w/2+(w-cw)*.34*S(t*.9)*(w>h?1:.35)+(m.x-.5)*u*8,y=h*.08;
  c.fillStyle='#ffffff14';for(let j=0;j<26;j++){const q=h*.3*Math.abs(S(j*1.7+t*3))+h*.03;c.fillRect(w*j/26,h/2-q/2,w/52,q)}
  c.fillStyle='#ffffff20';c.fillRect(cx-cw/2,y,cw,ch);c.strokeStyle='#d4ff3a';c.lineWidth=Math.max(2,u*1.1);const L=u*10;for(const[a,b]of[[-1,0],[1,0],[-1,1],[1,1]]){const X=cx+a*cw/2,Y=y+b*ch;c.beginPath();c.moveTo(X,Y+(b?-L:L));c.lineTo(X,Y);c.lineTo(X-a*L,Y);c.stroke()}
  c.save();c.translate(cx,h*.58);c.rotate((i%2?1:-1)*.05*(1-ease(k*3)));const s=.7+.3*ease(k*5)+.12*S(Math.min(1,k*3)*Math.PI);let f=cw*.36;c.font=`800 ${f}px ${F}`;f*=Math.min(1,cw*.86/c.measureText(W[i]).width);c.font=`800 ${f}px ${F}`;c.scale(s,s);c.textAlign='center';c.fillStyle=i%3==2?'#d4ff3a':'#fff';c.fillText(W[i],0,0);c.restore()},
 // a week of doses, taken more reliably than any of us manage
 doses(c,w,h,t,m){bg(c,w,h,'#35d07f','#0b7a4b');const n=7,g=w*.012,s=Math.min((w*.9-g*(n-1))/n,h*.5),x0=w/2-(s*n+g*(n-1))/2,y=h*.5-s*.5,D='MTWTFSS',P=['#ff5a2b','#ffd23f','#1f3bff','#ff8fd0'];
  for(let i=0;i<n;i++){const k=t*.9%(n+2)-i,o=ease(k*2.5),x=x0+i*(s+g),d=S(t*1.4+i)*h*.012+(m.x-.5)*h*.03*(i-3)*.3;c.fillStyle='#04402699';rr(c,x,y+d+s*.06,s,s*1.2,s*.2);c.fillStyle='#ffffff';rr(c,x,y+d,s,s*1.2,s*.2);
   c.fillStyle='#0a0a0c';c.font=`700 ${s*.24}px ${F}`;c.textAlign='center';c.fillText(D[i],x+s/2,y+d+s*.3);
   c.save();c.translate(x+s/2,y+d+s*.76-(1-o)*h*.7);c.rotate(-.6+(1-o)*4+(k>1&&k<1.4?S(k*40)*.08:0));c.globalAlpha=k>0?1:0;const a=s*.33,b=s*.17;c.fillStyle='#0a0a0c';rr(c,-a-s*.03,-b-s*.03,a*2+s*.06,b*2+s*.06,b*1.2);c.fillStyle='#fff';rr(c,-a,-b,a*2,b*2,b);c.fillStyle=P[i%4];c.beginPath();c.roundRect(-a,-b,a,b*2,[b,0,0,b]);c.fill();c.restore()}},
 // the receipt nobody asked for
 till(c,w,h,t,m){bg(c,w,h,'#f6ecd9','#e9b872');const u=h/100,W=Math.min(w*.62,h*.95),x=w/2-W/2+(m.x-.5)*u*6,L=[['Paracetamol','a classic'],['Vitamin D','go outside'],['Plasters','x 400'],['Cough syrup','bless you'],['Patience','out of stock'],['Bag','five rupees, obviously']],k=t*1.1%(L.length+4),H=u*(16+Math.min(L.length,k)*11.5);
  c.save();c.beginPath();c.rect(0,u*17,w,h);c.clip();c.fillStyle='#fff';c.beginPath();c.moveTo(x,u*10);c.lineTo(x+W,u*10);c.lineTo(x+W,u*12+H);for(let i=0;i<14;i++)c.lineTo(x+W-W*(i+.5)/14,u*(i%2?12:15)+H);c.lineTo(x,u*12+H);c.fill();
  c.fillStyle='#0a0a0c';const f=Math.min(u*6,W*.062);L.forEach(([a,b],i)=>{const y=u*12+H-u*(5+(Math.min(L.length,k)-i-1)*11.5);if(i>k||y<u*17)return;c.font=`700 ${f}px ${F}`;c.textAlign='left';c.fillText(a,x+W*.07,y);c.font=`400 ${f}px ${F}`;c.textAlign='right';c.fillText(b,x+W*.93,y)});c.restore();
  c.fillStyle='#0a0a0c';rr(c,w/2-W*.62+(m.x-.5)*u*6,u*7,W*1.24,u*12,u*4);c.fillStyle=k<L.length&&t*6%2<1?'#d4ff3a':'#3b3b45';rr(c,w/2+W*.5+(m.x-.5)*u*6,u*11,u*4,u*4,u*2)},
 // a browser, in a browser, in a browser
 inception(c,w,h,t,m){bg(c,w,h,'#0a0a0c','#26262e');const P=['#d4ff3a','#ff5a2b','#1f3bff','#ff8fd0','#ffd23f'],k=t*.35%1,b=Math.floor(t*.35),q=.6;c.save();c.translate(w/2,h/2);
  for(let i=-2;i<9;i++){const s=q**(i-k),W=w*.86*s,H=h*.84*s,a=S(t*.5+i*.5)*.05;c.save();c.translate((m.x-.5)*w*.12*(1-s),(m.y-.5)*h*.1*(1-s));c.rotate(a*(s<1?1-s:0));c.fillStyle=P[((i+b)%5+5)%5];rr(c,-W/2,-H/2,W,H,Math.min(W,H)*.06);
   c.fillStyle='#0a0a0c';for(let j=0;j<3;j++){c.beginPath();c.arc(-W/2+H*(.06+j*.055),-H/2+H*.06,H*.018,0,TAU);c.fill()}c.globalAlpha=.16;rr(c,-W/2+H*.25,-H/2+H*.035,W-H*.32,H*.05,H*.025);c.restore()}c.restore()},
 // a car that is definitely not being tested on an emulator
 drive(c,w,h,t,m){const u=Math.min(w/1.9,h)/100,g=h*.74;bg(c,w,h,'#ff4b3e','#ffb85c');c.fillStyle='#fff3d0';c.beginPath();c.arc(w*(.74+(m.x-.5)*.04),h*.36,u*15,0,TAU);c.fill();
  for(const[v,f,a,l]of[[5,'#c22f38',26,58],[13,'#7a1f3a',16,40]]){c.fillStyle=f;c.beginPath();c.moveTo(0,h);for(let x=0;x<=w+8;x+=8){const q=(x+t*v*u)/u;c.lineTo(x,g-u*(a*.5+a*.5*S(q/l*1.9)+a*.22*S(q/l*4.3)))}c.lineTo(w,h);c.fill()}
  c.fillStyle='#17171c';c.fillRect(0,g,w,h-g);c.fillStyle='#ffd23f';const d=u*34,o=t*62*u%d;for(let x=-d;x<w+d;x+=d)rr(c,x-o,g+(h-g)*.52,d*.5,u*2,u);
  const X=w*(.42+(m.x-.5)*.12),y=g+u*3+S(t*13)*u*.35;c.save();c.translate(X,y);c.scale(u,u);c.rotate(S(t*2.1)*.008);c.fillStyle='#fff6';rr(c,-52-8*(t*3%1),-9,9,1.4,.7);rr(c,-60-10*(t*2.3%1),-15,13,1.4,.7);
  c.fillStyle='#0a0a0c';c.beginPath();c.roundRect(-38,-21,76,17,[7,9,3,3]);c.fill();c.beginPath();c.moveTo(-26,-19);c.lineTo(-15,-34);c.lineTo(11,-34);c.lineTo(24,-19);c.fill();c.fillStyle='#d4ff3a';c.beginPath();c.roundRect(-36,-19,72,13,[5,7,2,2]);c.fill();c.fillStyle='#9fd8ff';c.beginPath();c.moveTo(-20,-20.500);c.lineTo(-13,-31.500);c.lineTo(-3,-31.500);c.lineTo(-3,-20.500);c.fill();c.beginPath();c.moveTo(0,-20.500);c.lineTo(0,-31.500);c.lineTo(9.500,-31.500);c.lineTo(19,-20.500);c.fill();c.fillStyle='#fff';rr(c,31,-16,5,4,1.5);
  for(const x of[-21,21]){c.save();c.translate(x,-4);c.fillStyle='#0a0a0c';c.beginPath();c.arc(0,0,8.500,0,TAU);c.fill();c.rotate(t*9);c.fillStyle='#e8e8ee';c.beginPath();c.arc(0,0,4.500,0,TAU);c.fill();c.fillStyle='#0a0a0c';c.fillRect(-4.500,-.7,9,1.4);c.fillRect(-.7,-4.500,1.4,9);c.restore()}c.restore()}
};
const M={x:.5,y:.4,cx:null,cy:0},list=[],calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
addEventListener('pointermove',e=>{M.cx=e.clientX;M.cy=e.clientY},{passive:true});
const io=new IntersectionObserver(es=>es.forEach(e=>{const i=list.find(l=>l.cv===e.target);i.on=e.isIntersecting;if(calm&&i.on)paint(i,2.2)}),{rootMargin:'60px'});
const paint=(l,t)=>{const d=Math.min(devicePixelRatio||1,2),w=l.cv.clientWidth,h=l.cv.clientHeight;if(!w)return;if(l.cv.width!==Math.round(w*d)||l.cv.height!==Math.round(h*d)){l.cv.width=Math.round(w*d);l.cv.height=Math.round(h*d)}
  l.c.setTransform(d,0,0,d,0,0);const r=l.cv.getBoundingClientRect(),m=M.cx==null?{x:.5+S(t*.7)*.5,y:.4}:{x:(M.cx-r.left)/r.width,y:(M.cy-r.top)/r.height};m.x=Math.max(-3,Math.min(4,m.x));l.c.save();ART[l.a](l.c,w,h,t,{x:Math.max(0,Math.min(1,m.x)),y:m.y});l.c.restore()};
window.mountArt=root=>root.querySelectorAll('canvas[data-a]').forEach(cv=>{list.push({cv,c:cv.getContext('2d'),a:cv.dataset.a,on:false});io.observe(cv)});
const loop=ms=>{for(const l of list)if(l.on)paint(l,ms/1000+3);requestAnimationFrame(loop)};if(!calm)requestAnimationFrame(loop);

/* the notch */
const n=document.getElementById('notch');if(n){const b=n.querySelector('button'),s=n.querySelector('span');let cur='';
 const size=()=>{const o=n.classList.contains('open');n.style.width=Math.min(innerWidth-24,o?Math.max(330,b.scrollWidth):s.scrollWidth+56)+'px';n.style.height=o?40+n.querySelector('nav').scrollHeight+'px':'40px'};
 window.notchSay=t=>{if(t===cur)return;cur=t;s.textContent=t;s.classList.remove('swap');void s.offsetWidth;s.classList.add('swap');size()};
 const set=o=>{n.classList.toggle('open',o);b.setAttribute('aria-expanded',o);size()};b.onclick=()=>set(!n.classList.contains('open'));
 addEventListener('click',e=>{if(!n.contains(e.target)||e.target.closest('nav a'))set(false)});addEventListener('keydown',e=>e.key==='Escape'&&set(false));addEventListener('resize',size);
 const secs=[...document.querySelectorAll('[data-n]')],look=()=>{let k=secs[0];for(const x of secs)if(x.getBoundingClientRect().top<innerHeight*.45)k=x;if(k)notchSay(k.dataset.n)};addEventListener('scroll',look,{passive:true});look();document.fonts?.ready.then(size)}
}
