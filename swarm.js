// One cloud of balls for the whole page. Each element with data-shape is a place it can be; scrolling moves and
// reshapes it from one to the next. Shapes are drawn flat on a small canvas and given depth.
{
const INK='#0a0a0c',W='#ffffff',L='#d4ff3a',B='#1f3bff',O='#ff5a2b',P='#ff7ac8',Y='#ffd23f';
const rr=(c,x,y,w,h,r,f)=>{c.fillStyle=f;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()},ci=(c,x,y,r,f)=>{c.fillStyle=f;c.beginPath();c.arc(x,y,r,0,7);c.fill()};
const line=(c,f,w,pts)=>{c.strokeStyle=f;c.lineWidth=w;c.lineCap=c.lineJoin='round';c.beginPath();pts.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.stroke()};
const SH={ // drawn in a 200 x 200 box
 me(c){ // a drawn portrait, no photo involved
  const sk='#dca27a',sh='#c08560',hi='#e8b58d',H='#1a1310',H2='#4a3429',H3='#6d4e3c',bd='#3d2a22',fd='#bd8a67',st='#7d583f',f=(col,d)=>{c.fillStyle=col;c.fill(new Path2D(d))},l=(col,w,d)=>{c.strokeStyle=col;c.lineWidth=w;c.lineCap=c.lineJoin='round';c.stroke(new Path2D(d))};
  c.save();c.translate(100,3);c.scale(1.2,1.2);c.translate(-99,-5);
  f('#17171c','M32 165C34 154 44 149 62 143L78 135L122 135L138 143C156 149 166 154 168 165Z');
  f('#2a2a33','M32 165C34 154 44 149 62 143L66 142C52 149 45 156 44 165Z');
  f(sh,'M79 120H120V146L101 165L80 146Z');f(sk,'M81 143Q99 152 119 143L101 165Z');l('#f3f3f7',2,'M83 147Q101 169 117 147');
  f('#33333e','M77 133L85 147L102 165H92L69 146Z');f('#33333e','M123 133L119 148L102 165H111L133 146Z');ci(c,125,147,2.2,'#e6e6ee');
  f(sk,'M130 83C135 80 138.500 84 137 91C136 98 133 102 129 101Z');f(sk,'M66 83C61 80 58.500 84 60 91C61 98 64 102 67 101Z');l(sh,2,'M132.500 87Q134.500 91 132 96');l(sh,2,'M63.500 87Q62 91 64 96');
  const jaw='M65 44H132L131 96C130 110 123 121 113 129Q99 138 85 129C74 121 67 110 66 96Z';f(sk,jaw);
  c.save();c.clip(new Path2D(jaw));
  f(sh,'M124 44H134V100C133 116 122 128 110 134C120 122 126 108 126 92Z');f(hi,'M84 53Q98 49 110 53Q107 60 96 60Q86 60 84 53Z');f(hi,'M71 90Q78 87 84 92Q82 98 74 98Z');f(hi,'M107 92Q114 87 121 90Q118 98 110 98Z');
  f(fd,'M62 84L69 84C69 101 75 113 84 117.500Q99 122 114 117.500C122 113 127.500 101 128 84H136V140H62Z');
  f(st,'M62 88L67 88C68.500 104 75 117 85 122.500Q99 128 113 122.500C122 117 128.500 104 130 88H136V140H62Z');
  f(st,'M96.500 118.500Q99 117.500 101.500 118.500L101 122H97Z');c.restore();
  f(H,'M64 78C60 56 60 44 68 36L78 42C71 50 68 60 67 78Z');f(H,'M124 42L136 38C140 52 137 66 133 78L130 78C130 62 129 52 124 42Z');
  f(H,'M61 47C52 38 55 23 66 16C71 5 87 2 99 6C114 4 130 10 138 20C149 26 152 38 144 45C139 50 134 50 129 47C112 41 88 43 71 51C66 53 63 51 61 47Z');
  l(H2,4,'M65 38C66 22 80 12 95 14');l(H2,4,'M77 38C81 24 97 16 114 19');l(H2,4,'M97 37C106 27 121 23 136 31');l(H3,1.8,'M68 30C71 21 81 14 92 14');l(H3,1.8,'M82 31C87 24 99 19 111 20');l(H3,1.8,'M104 32C112 27 123 25 133 29');
  f(H,'M69 74Q77 67.500 90 71.500L89.500 75.500Q78 72.500 70 76.500Z');f(H,'M101 71Q114 65.500 125 73L124 75.500Q113 70.500 101.500 75Z');
  f('#fff','M71 83Q80 76.500 89.500 83.500Q80 88.500 71 83Z');f('#fff','M102 83.500Q111 76.500 121 83Q112 88.500 102 83.500Z');
  ci(c,80.5,82.4,4.2,'#4b2c1a');ci(c,111.500,82.4,4.2,'#4b2c1a');ci(c,80.5,82.4,2.3,'#0d0908');ci(c,111.500,82.4,2.3,'#0d0908');ci(c,82.300,80.700,1.3,'#fff');ci(c,113.300,80.700,1.3,'#fff');
  l(H,2.2,'M70 82.500Q80 76 90 83');l(H,2.2,'M101.500 83Q111 76 122 82.500');
  f(hi,'M94 78H98.500L99.500 97H93Z');l(sh,2.4,'M88.500 98.500Q91 101.500 95 100.800Q99.500 102 103.500 98.500');
  l('#5a3d2e',2.6,'M83 109Q88 105.300 97 106Q106 104.800 113 107.500');
  l('#b9675a',4,'M88 112.800Q99 115.500 110 111');l('#6b332c',1.5,'M86.500 111.800Q99 113.600 112.500 108.800');c.restore();
 },
 notch(c){rr(c,8,26,184,128,16,INK);rr(c,18,36,164,108,8,W);rr(c,60,30,80,34,14,INK);rr(c,70,42,13,13,3,L);rr(c,90,46,38,5,2,W);for(let i=0;i<6;i++)rr(c,52+(i%3)*34,78+(i>2?32:0),27,26,6,i==4?L:B);rr(c,82,154,36,14,0,INK);rr(c,58,166,84,10,5,INK)},
 phone(c){rr(c,48,4,104,192,20,INK);rr(c,56,14,88,172,12,O);c.fillStyle=W;c.beginPath();c.moveTo(82,62);c.lineTo(126,90);c.lineTo(82,118);c.fill();rr(c,66,140,68,15,4,L);rr(c,76,160,48,10,3,W);line(c,L,6,[[14,60],[14,34],[34,34]]);line(c,L,6,[[186,140],[186,166],[166,166]])},
 load(c){c.lineWidth=30;c.strokeStyle='#cfc4ff';c.beginPath();c.arc(100,100,74,0,7);c.stroke();c.strokeStyle=INK;c.beginPath();c.arc(100,100,74,-1.57,4.3);c.stroke();c.fillStyle=O;c.font='800 54px Arial,sans-serif';c.textAlign='center';c.fillText('99%',102,119)},
 cactus(c){const g='#17693f';ci(c,150,46,30,W);rr(c,82,24,38,158,19,g);rr(c,34,62,24,62,12,g);rr(c,34,102,62,24,12,g);rr(c,144,84,24,56,12,g);rr(c,106,118,62,24,12,g);rr(c,22,176,156,16,8,INK);ci(c,94,58,5,INK);ci(c,110,58,5,INK);ci(c,101,22,9,P)},
 deal(c){ci(c,100,100,90,INK);ci(c,100,100,76,Y);line(c,INK,13,[[66,58],[136,58]]);line(c,INK,13,[[66,84],[136,84]]);c.strokeStyle=INK;c.lineWidth=13;c.beginPath();c.moveTo(66,58);c.lineTo(86,58);c.arc(86,84,26,-1.57,1.57);c.lineTo(66,110);c.stroke();line(c,INK,13,[[72,110],[118,154]])},
 meds(c){c.save();c.translate(92,96);c.rotate(-.7);rr(c,-88,-40,176,80,40,INK);c.beginPath();c.roundRect(-78,-30,156,60,30);c.clip();c.fillStyle=O;c.fillRect(-80,-32,80,64);c.fillStyle=W;c.fillRect(0,-32,80,64);c.fillStyle=INK;c.fillRect(-4,-32,8,64);rr(c,-58,-20,40,9,4.5,'#ffb59c');c.restore();ci(c,156,158,32,INK);ci(c,156,158,23,Y);line(c,INK,6,[[142,166],[170,150]])},
 shop(c){rr(c,22,62,156,128,10,INK);rr(c,32,80,136,100,4,W);rr(c,44,106,50,42,5,B);rr(c,108,104,44,86,5,INK);rr(c,115,112,30,68,3,O);ci(c,138,148,4,W);for(let i=0;i<6;i++){c.fillStyle=i%2?W:'#1fa463';c.beginPath();c.roundRect(14+i*28.7,56,28.7,38,[0,0,14,14]);c.fill()}line(c,INK,7,[[14,56],[186,56]]);rr(c,72,2,56,52,12,INK);rr(c,94,10,12,36,2,L);rr(c,82,22,36,12,2,L)},
 eye(c){const lid=(k,f)=>{c.fillStyle=f;c.beginPath();c.moveTo(100-k,108);c.quadraticCurveTo(100,108-k*1.12,100+k,108);c.quadraticCurveTo(100,108+k*1.12,100-k,108);c.fill()};lid(96,INK);lid(78,W);ci(c,100,108,33,B);ci(c,100,108,17,INK);ci(c,110,97,7,W);line(c,INK,9,[[52,50],[42,32]]);line(c,INK,9,[[100,36],[100,15]]);line(c,INK,9,[[148,50],[158,32]])},
 site(c){rr(c,4,20,192,160,18,L);rr(c,14,46,172,124,8,'#26262e');ci(c,22,33,5,INK);ci(c,38,33,5,INK);ci(c,54,33,5,INK);rr(c,50,66,100,86,12,O);rr(c,57,84,86,61,6,W);ci(c,62,75,3,INK);ci(c,71,75,3,INK);rr(c,78,96,44,38,7,B);rr(c,83,106,34,23,3,Y)},
 car(c){const body=(k,f)=>{c.fillStyle=c.strokeStyle=f;c.lineWidth=k;c.lineJoin='round';c.beginPath();c.moveTo(16,134);c.lineTo(18,106);c.lineTo(46,96);c.lineTo(70,62);c.lineTo(134,62);c.lineTo(162,94);c.lineTo(184,104);c.lineTo(186,134);c.closePath();c.fill();c.stroke()};body(24,INK);body(5,Y);
  c.fillStyle=INK;c.beginPath();c.moveTo(60,95);c.lineTo(77,70);c.lineTo(129,70);c.lineTo(149,95);c.closePath();c.fill();c.fillStyle='#9fd8ff';c.beginPath();c.moveTo(69,91);c.lineTo(81,75);c.lineTo(99,75);c.lineTo(99,91);c.closePath();c.fill();c.beginPath();c.moveTo(106,91);c.lineTo(106,75);c.lineTo(126,75);c.lineTo(139,91);c.closePath();c.fill();
  rr(c,170,108,16,11,4,W);rr(c,16,108,11,11,4,O);rr(c,94,104,20,5,2.5,INK);for(const x of[56,146]){ci(c,x,140,26,INK);ci(c,x,140,14,W);ci(c,x,140,5,INK)}},
 huh(c){const q=(f,w)=>{c.strokeStyle=f;c.lineWidth=w;c.lineCap=c.lineJoin='round';c.beginPath();c.arc(100,64,38,-2.9,.75);c.quadraticCurveTo(100,108,100,130);c.stroke();ci(c,100,172,w*.56,f)};q(INK,46);q(B,24)},
 nope(c){c.lineJoin='round';const tri=(f,w)=>{c.strokeStyle=c.fillStyle=f;c.lineWidth=w;c.beginPath();c.moveTo(100,30);c.lineTo(176,164);c.lineTo(24,164);c.closePath();c.fill();c.stroke()};tri(INK,34);tri(Y,12);rr(c,90,66,20,56,10,INK);ci(c,100,142,11.5,INK)},
 star(c){c.lineJoin='round';const st=(f,w)=>{c.fillStyle=c.strokeStyle=f;c.lineWidth=w;c.beginPath();for(let i=0;i<10;i++){const a=-1.5708+i*.62832,r=i%2?42:86;c.lineTo(100+Math.cos(a)*r,106+Math.sin(a)*r)}c.closePath();c.fill();c.stroke()};st(Y,16);rr(c,72,88,18,7,3,INK);rr(c,110,88,18,7,3,INK);ci(c,83,99,6,INK);ci(c,121,99,6,INK);line(c,INK,7,[[84,126],[116,121]])},
 bye(c){c.textAlign='center';c.font='800 106px Arial,sans-serif';c.fillStyle=L;c.fillText('ok',100,84);c.fillStyle=W;c.fillText('bye',100,174)}
};
const slots=[...document.querySelectorAll('[data-shape]')],calm=window.CALM=matchMedia('(prefers-reduced-motion:reduce)').matches;
const SW=window.SWARM={e:0,x:0,y:0,f:1}; // e: how much of the cloud a black hole has eaten, f: -1 is upside down
const cv=document.getElementById('swarm'),gl=cv.getContext('webgl',{alpha:true,antialias:true});
const VS=`precision highp float;attribute vec3 a,b,ca,cb,s;uniform vec2 r,pa,m;uniform vec3 ho;uniform float k,z,t,q,ry,g,fl;varying vec3 vc;varying float vf;
void main(){float e=smoothstep(s.x*.45,.55+s.x*.45,k),f=sin(e*3.14159);vec3 p=mix(a,b,e);
p.y*=fl;p+=f*vec3(sin(s.y*40.+t),cos(s.z*40.+t*1.2),sin(s.x*40.))*(.25+.6*s.y);float wv=q*.05*sin(t*1.5+p.x*3.2+p.y*2.);p.y+=q*.012*sin(t*1.1+p.x*2.5);
float c=cos(ry),n=sin(ry);p=vec3(p.x*c+p.z*n,p.y,p.z*c-p.x*n);vec2 w=pa+p.xy*z;vec2 d=w-m;float l=length(d),h=exp(-l*l/(z*z*.05));w+=q*normalize(d+1e-4)*h*z*.34;p.z+=q*h*.6;
float E=clamp(ho.z*1.8-s.y*.8,0.,1.);if(E>0.){vec2 o=w-ho.xy;float A=E*E*5.5,ca2=cos(A),sa=sin(A);w=ho.xy+vec2(o.x*ca2-o.y*sa,o.x*sa+o.y*ca2)*pow(1.-E,1.4);}float u=2.6/(2.6-p.z-wv);w=pa+(w-pa)*u;gl_Position=vec4(w/r*2.-1.,-p.z*.3,1);gl_Position.y=-gl_Position.y;gl_PointSize=z*g*1.72*u*(1.+.45*f)*(1.-.75*E);if(E>.995)gl_Position=vec4(3.,3.,3.,1.);vc=mix(ca,cb,e);vf=p.z;}`;
const FS=`precision highp float;varying vec3 vc;varying float vf;void main(){vec2 p=gl_PointCoord*2.-1.;float d=dot(p,p);if(d>1.)discard;vec3 n=vec3(p.x,-p.y,sqrt(1.-d));float l=max(dot(n,normalize(vec3(-.45,.75,.6))),0.);
vec3 c=vc*(.7+.42*l)+pow(l,22.)*.3;gl_FragColor=vec4(c*(.93+.25*min(vf,.3)),1);}`;
if(gl&&slots.length){
 const mk=(ty,src)=>{const o=gl.createShader(ty);gl.shaderSource(o,src);gl.compileShader(o);return o},pr=gl.createProgram();gl.attachShader(pr,mk(gl.VERTEX_SHADER,VS));gl.attachShader(pr,mk(gl.FRAGMENT_SHADER,FS));gl.linkProgram(pr);
 if(!gl.getProgramParameter(pr,gl.LINK_STATUS))console.warn(gl.getProgramInfoLog(pr));gl.useProgram(pr);gl.enable(gl.DEPTH_TEST);
 const N=innerWidth<700?17000:30000,at=n=>gl.getAttribLocation(pr,n),un={};for(const n of['r','pa','m','k','z','t','q','ry','g','ho','fl'])un[n]=gl.getUniformLocation(pr,n);
 const buf=d=>{const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,d,gl.STATIC_DRAW);return b},use=(n,b)=>{gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.enableVertexAttribArray(at(n));gl.vertexAttribPointer(at(n),3,gl.FLOAT,false,0,0)};
 const made={},shape=n=>made[n]??=(()=>{const o=document.createElement('canvas');o.width=o.height=200;const c=o.getContext('2d',{willReadFrequently:true});SH[n](c);const D=c.getImageData(0,0,200,200).data,px=[];for(let i=0;i<40000;i++)if(D[i*4+3]>200)px.push(i);
  const p=new Float32Array(N*3),q=new Float32Array(N*3),at2=[];
  // the front is laid out like beads, so edges and faces stay crisp; whatever is left fills the sides and back
  let g=Math.sqrt(px.length/(N*.62)/.866);for(let tries=0;tries<9;tries++){at2.length=0;let row=0;for(let y=g/2;y<200;y+=g*.866,row++)for(let x=row%2?g:g/2;x<200;x+=g){const k=(y|0)*200+(x|0);if(D[k*4+3]>200)at2.push([x,y,k])}if(at2.length<N*.8)break;g*=1.04}
  for(let i=at2.length-1;i>0;i--){const k=Math.floor(Math.random()*(i+1));[at2[i],at2[k]]=[at2[k],at2[i]]}
  for(let i=0;i<N;i++){let x,y,z,k;if(i<at2.length){[x,y,k]=at2[i];z=.13}else{[x,y,k]=at2[Math.floor(Math.random()*at2.length)];z=.1-Math.random()*.17}p.set([(x-100)/100,(y-100)/100,z],i*3);q.set([D[k*4]/255,D[k*4+1]/255,D[k*4+2]/255],i*3)}
  return{p:buf(p),c:buf(q),g:g/100}})();
 use('s',buf(Float32Array.from({length:N*3},Math.random)));
 let mx=-9999,my=-9999,ex=-9999,ey=-9999,rx=0,A=-1,Z=-1,dpr=1;addEventListener('pointermove',e=>{mx=e.clientX;my=e.clientY},{passive:true});addEventListener('pointerup',e=>{if(e.pointerType!=='mouse')mx=my=-9999});document.documentElement.addEventListener('pointerleave',()=>mx=my=-9999);
 const paint=t=>{const w=innerWidth,h=innerHeight,d=dpr;if(cv.width!==Math.round(w*d)||cv.height!==Math.round(h*d)){cv.width=Math.round(w*d);cv.height=Math.round(h*d);gl.viewport(0,0,cv.width,cv.height)}
  const R=slots.map(s=>{const r=s.getBoundingClientRect();return{x:r.left+r.width/2,y:r.top+r.height/2,z:Math.min(r.width,r.height)/2}});let i=0;while(i<R.length-2&&R[i+1].y<h*.5)i++;if(R.length<2)i=0;const n=Math.min(i+1,R.length-1);
  let k=n===i?0:(h*.5-R[i].y)/(R[n].y-R[i].y);k=Math.max(0,Math.min(1,(k-.5)*1.9+.5));if(calm)k=k>.5?1:0;const e=k*k*(3-2*k),mix=(a,b)=>a+(b-a)*e;
  if(A!==i){const o=shape(slots[i].dataset.shape);use('a',o.p);use('ca',o.c);A=i}if(Z!==n){const o=shape(slots[n].dataset.shape);use('b',o.p);use('cb',o.c);Z=n}
  if(ex<-999||mx<-999){ex=mx;ey=my}else{ex+=(mx-ex)*.16;ey+=(my-ey)*.16}const X=mix(R[i].x,R[n].x);rx+=((mx<-999?Math.sin(t*.6)*.32:(mx-X)/w*.75)-rx)*.06;
  gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.uniform2f(un.r,w*d,h*d);gl.uniform2f(un.pa,X*d,mix(R[i].y,R[n].y)*d);gl.uniform1f(un.z,mix(R[i].z,R[n].z)*d);gl.uniform2f(un.m,ex*d,ey*d);gl.uniform1f(un.g,mix(shape(slots[i].dataset.shape).g,shape(slots[n].dataset.shape).g));gl.uniform1f(un.k,k);gl.uniform3f(un.ho,SW.x*d,SW.y*d,SW.e);gl.uniform1f(un.fl,SW.f);gl.uniform1f(un.t,calm?0:t);gl.uniform1f(un.q,calm?0:1);gl.uniform1f(un.ry,calm?.25:rx);gl.drawArrays(gl.POINTS,0,N)};
 dpr=Math.min(devicePixelRatio||1,1.75);let last=0,slow=0;
 if(calm){const f=SW.draw=()=>paint(0);addEventListener('scroll',f,{passive:true});addEventListener('resize',f);f()}
 else{const loop=ms=>{paint(ms/1000);if(ms-last>30&&ms-last<300&&++slow>50&&dpr>.8){dpr*=.75;slow=0}last=ms;requestAnimationFrame(loop)};requestAnimationFrame(loop)}
 setTimeout(()=>slots.forEach((s,i)=>setTimeout(()=>shape(s.dataset.shape),i*60)),600);
}
/* the ground colour follows the section in view */
const G=[...document.querySelectorAll('[data-bg]')],rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),bg=document.getElementById('ground');
const tint=()=>{const h=innerHeight;let c=rgb(G[0].dataset.bg);for(const g of G.slice(1)){const k=Math.max(0,Math.min(1,(h*.7-g.getBoundingClientRect().top)/(h*.4)));const n=rgb(g.dataset.bg);c=c.map((v,i)=>v+(n[i]-v)*k)}bg.style.backgroundColor=`rgb(${c.map(Math.round)})`};
if(G.length){addEventListener('scroll',tint,{passive:true});addEventListener('resize',tint);tint()}
}
