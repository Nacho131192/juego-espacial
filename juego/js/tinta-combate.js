/* La Sombra del Leviatán: el combate a tinta. Todo lo que se ve en una pelea, menos el suelo (tinta-fondos.js) y el marcador (pantallas.js).
   El combate (combate.js) avisa de lo que pasa con evT(): tiro, expl, chispa, golpe y baja. Aquí se decide cómo se ve:
   el paso de seis fotogramas, el retroceso al disparar, las explosiones con su humo, los estallidos, los rótulos y los caídos.
   Los dibujos se hacen una vez, poco a poco (precargaT), y se guardan. */

/* ================= AVISOS DEL COMBATE ================= */
function evT(k,o){if(!C)return;const L=C.ev||(C.ev=[]);o.k=k;o.t=C.t;L.push(o);if(L.length>140)L.splice(0,40)}
/* quién ha disparado desde ahí: da el retroceso y la boca del arma */
function tiroT(x,y,tx,ty,o){if(o.llama)return;let q=null,m=24;for(const e of[C.pl,...C.al]){const d=Math.hypot(e.x-x,e.y-y);if(d<m){m=d;q=e}}if(q){if(C.t-(q._tr??-9)<.05)return;/* los perdigones son un solo fogonazo */q._tr=C.t;if(!C.ship)atacaT(q,manerasT(figT_(q))[1]==='tiro'?'tiro':'tajo',1,1)}evT('tiro',{x,y,a:Math.atan2(ty-y,tx-x),q:C.ship?null:q})}
function golpeT(e,col,crit){if(C.t-(e._g??-9)<.07)return;e._g=C.t;/* la pose de encajar, solo de vez en cuando: con un arma rápida no pararía */if(!e.E.jefe&&(crit||C.t-(e._gp??-9)>.5))e._gp=C.t;evT('golpe',{x:e.x,y:e.y-4,crit,v:(e.x*7+e.y|0)&7})}
/* marca de quemado, para que el suelo recuerde la pelea */
function calcoT(x,y,r){if(C.ship)return;const L=C.calcos||(C.calcos=[]);L.push({x,y,r:Math.min(40,r*.62),v:L.length*7%5,t:C.t});while(L.length>(LIGERO?4:14))L.shift()}
/* si el aparato no llega (por debajo de 37 cuadros por segundo durante cuatro segundos), se quitan los adornos que más pintan */
let LIGERO=0,LIG_M=16,LIG_T=0;function mideLigero(ms){if(LIGERO||ms>250)return;LIG_M+=(ms-LIG_M)*.03;LIG_T=LIG_M>27?LIG_T+ms:0;if(LIG_T>4000)LIGERO=1}
/* quien cae sale despedido, rueda y se deshace */
function caidoT(e){if(e.E.nave||e.E.jefe||e.k==='mina')return;const L=C.caidos||(C.caidos=[]);L.push({k:e.sk||e.k,x:e.x,y:e.y,t:C.t,vx:limT((e.x-C.pl.x)/2.6,-34,34)||8});if(L.length>16)L.shift()}

/* ================= LIENZOS ================= */
function lienzoT(w,h,r=R){const c=document.createElement('canvas');c.width=Math.ceil(w*r);c.height=Math.ceil(h*r);Object.defineProperty(c,'width',{value:w});Object.defineProperty(c,'height',{value:h});c._r=r;const x=c.getContext('2d',{willReadFrequently:true});x.setTransform(r,0,0,r,0,0);x.imageSmoothingEnabled=false;return[c,x]}
/* la silueta de un dibujo, de un color. Se guardan por dibujo y color */
const SILUETAS=new WeakMap();
function siluetaT(c,col){let m=SILUETAS.get(c);if(!m)SILUETAS.set(c,m={});if(m[col])return m[col];const[s,x]=lienzoT(c.width,c.height,c._r);x.drawImage(c,0,0);x.globalCompositeOperation='source-in';x.fillStyle=col;x.fillRect(0,0,c.width,c.height);return m[col]=s}
/* un filo de color por fuera del contorno, con 2 unidades de margen: el capitán y todo lo que vuela sobre negro */
const FILOS=new WeakMap(),M_FILO=2;
function filoT(c,col,n=3){let m=FILOS.get(c);if(!m)FILOS.set(c,m={});const k=col+n;if(m[k])return m[k];const[s,x]=lienzoT(c.width+M_FILO*2,c.height+M_FILO*2),q=siluetaT(c,col);for(let a=0;a<20;a++){const an=a/20*6.2832;x.drawImage(q,M_FILO+Math.round(Math.cos(an)*n)/R,M_FILO+Math.round(Math.sin(an)*n)/R)}x.drawImage(c,M_FILO,M_FILO);return m[k]=s}
/* contorno de tinta para lo que no pasa por raster() */
function entintadoT(c,n=3){const[s,x]=lienzoT(c.width+4,c.height+4),q=siluetaT(c,TINTA_N);for(let a=0;a<20;a++){const an=a/20*6.2832;x.drawImage(q,2+Math.round(Math.cos(an)*n)/R,2+Math.round(Math.sin(an)*n)/R)}x.drawImage(c,2,2);return s}

/* ================= FIGURAS ================= */
/* los humanos llevan cada pieza con su nombre (o.k): el paso, el brazo que acompaña y el retroceso salen de mover las piezas.
   fi: momento del paso · z: zancada · ret: retroceso · e: escala del dibujo (el bruto va ampliado) */
function posaT(P,o){const e=o.e||1,z=3.7*e,al=3.1*e,fi=o.fi,an=fi!=null,bote=an?-Math.abs(Math.sin(fi))*1.2*e:0,ret=o.ret||0;
 const mueve=(p,f)=>{const q=[...p];if(q[0]==='p')q[1]=q[1].map((v,i,a)=>i%2?f(a[i-1],v)[1]:f(v,a[i+1])[0]);
  else if(q[0]==='l'){[q[1],q[2]]=f(p[1],p[2]);[q[3],q[4]]=f(p[3],p[4])}
  else if(q[0]==='r'){const cx=p[1]+p[3]/2,cy=p[2]+p[4]/2,[a,b]=f(cx,cy);q[1]+=a-cx;q[2]+=b-cy}
  else{const[a,b]=f(p[1],p[2]);q[1]=a;q[2]=b}return q};
 const centro=p=>p[0]==='p'?p[1].reduce((s,v,i)=>s+(i%2?0:v),0)/(p[1].length/2):p[0]==='l'?(p[1]+p[3])/2:p[0]==='r'?p[1]+p[3]/2:p[1];
 const Q=P.map(p=>{const m=p[p.length-1],k=m&&typeof m==='object'&&!Array.isArray(m)?m.k:'',g=m&&m.g||'';
  if(k==='piernas'){if(!an)return p;if(g==='forro')return mueve(p,(x,y)=>[x+Math.cos(fi)*limT((y-24*e)/(8*e))*z*.3,y+bote]);
   const del=/^(pc|bc)/.test(g)||!/^(pl|bl)/.test(g)&&centro(p)<17.2*e,f=del?fi:fi+Math.PI,dx=Math.cos(f)*z,sube=Math.max(0,Math.sin(f))*al;
   return mueve(p,(x,y)=>[x+dx*limT((y-23*e)/(9*e)),y-sube*limT((y-26*e)/(6*e))+(y<27*e?bote:0)])}
  if(k==='brazoAtras'||k==='arma'||k==='pistola'||k==='manoAtras')return mueve(p,(x,y)=>[x-ret*(k==='brazoAtras'?.5:1),y+bote-ret*.35+(an?Math.sin(fi*2)*.25*e:0)]);
  if(k==='brazoDelante')return mueve(p,(x,y)=>[x-(an?Math.cos(fi)*limT((y-14*e)/(9*e))*z*.34:0)-ret*.3,y+bote]);
  return bote||ret?mueve(p,(x,y)=>[x-ret*.22,y+bote]):p});Q.esc=P.esc;return Q}
/* {hum, paso:[6], quieto, ataque}: cada fotograma se dibuja la primera vez que se pide */
function figuraT(k){const S=spr[k];if(S._fig)return S._fig;const A=REG_ARTE[k];let hum=false;if(A){try{hum=A[2](0).some(p=>{const o=p[p.length-1];return o&&o.k==='piernas'})}catch(e){}}
 if(!hum)return S._fig={hum,paso:i=>S[i<3?0:1],quieto:()=>S[0],ataque:()=>S[1]};
 const[w,h,fn]=A,e=h/CH2,M={},esc=fn(0).esc,dib=(id,o,f)=>M[id]||(M[id]=raster(w,h,posaT(fn(f),{...o,e})));
 return S._fig={hum,M,w,h,fn,e,esc,paso:i=>dib('p'+i,{fi:i/6*6.2832},.5),quieto:()=>dib('q',{},0),ataque:()=>dib('a',{ret:3},0)}}

/* ================= DIBUJAR POCO A POCO ================= */
const COLA_T=[];
function precargaT(){COLA_T.length=0;if(!C)return;const K=C.ship?[]:['cap',...C.al.map(a=>a.k),...Object.keys(C.cfg.en||{})];for(const k of new Set(K))if(spr[k]){const F=figuraT(k);if(F.hum){COLA_T.push(F.quieto,F.ataque);for(let i=0;i<6;i++)COLA_T.push(()=>F.paso(i))}}
 if(!C.ship){COLA_T.push(...preparaPosesT('cap','pl'));for(const a of C.al)COLA_T.push(...preparaPosesT(a.k,'al'));for(const k of Object.keys(C.cfg.en||{}))if(spr[k])COLA_T.push(...preparaPosesT(k,'en'))}
 for(const r of[14,24,34])for(const v of[0,1])for(let f=0;f<EX_N;f++)COLA_T.push(()=>explosionT(r,v,f))}
const pasoColaT=()=>{const t=performance.now();while(COLA_T.length&&performance.now()-t<3)COLA_T.shift()()};

/* ================= EXPLOSIONES ================= */
const FUEGO_T=['#d23c1c','#ff7a1e','#ffb52e','#ffe35a','#ffffff'],HUMO_T=['#2b2438','#5a4f70','#948aa8'],EX_N=12,EXPL_T={};
/* el fuego mide lo mismo que el daño: r0 es el radio. Las bocanadas crecen, se enfrían y se deshacen en bolas de humo */
const radioT=r=>r<=16?14:r<=28?24:r<=40?34:r<=60?46:64;
function explosionT(r0,v,f){const id=r0*100+v*20+f;if(EXPL_T[id])return EXPL_T[id];const rnd=rngE(r0*7+v*131+5),q=r0>34?1.5:R,D=Math.ceil(r0*2.9/2)*2,L=Math.ceil(D*q),FR=FUEGO_T.map(hex),HU=HUMO_T.map(hex),tin=hex(TINTA_N);
 const B=Array.from({length:10},(_,i)=>{const a=i*2.4+rnd()*.8,z=i?Math.sqrt(rnd()*.85+.15):0;return{a,q:z,s:.3+rnd()*.26,k:rnd()*.12,v:.75+rnd()*.5}}),t=(f+.5)/EX_N,cr=1-Math.pow(1-limT(t*2.4),3);
 const[c,x]=lienzoT(D,D,q),im=x.createImageData(L,L),d=im.data,cam=new Float32Array(L*L),lad=new Float32Array(L*L),gan=new Float32Array(L*L);
 for(const b of B){const u=limT((t-b.k)/(1-b.k)),ab=r0*b.q*.72*(.4+.6*cr),fin=limT((t-.42)/.5*b.v),s=r0*b.s*(.62+.75*cr)*(1-fin*fin*1.05);if(s<=.3)continue;const bx=D/2+Math.cos(b.a)*ab,by=D/2+Math.sin(b.a)*ab*.82-u*u*r0*.3;
  const i0=Math.max(0,(bx-s)*q|0),i1=Math.min(L-1,(bx+s)*q+1|0),j0=Math.max(0,(by-s)*q|0),j1=Math.min(L-1,(by+s)*q+1|0);
  for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const dx=(i+.5)/q-bx,dy=(j+.5)/q-by,q2=dx*dx+dy*dy;if(q2>=s*s)continue;const n=j*L+i,w=1-Math.sqrt(q2)/s;if(w>gan[n]){gan[n]=w;lad[n]=-(dx*.6+dy*.8)/s}cam[n]=cam[n]>w?cam[n]+w*.12:w+cam[n]*.12}}
 const g=q===R?3:2;for(let j=0;j<L;j++)for(let i=0;i<L;i++){const n=j*L+i,m=cam[n];let col=null;
  if(m>0){const X=(i+.5)/q-D/2,Y=(j+.5)/q-D/2,cen=limT(1.1-Math.hypot(X,Y*1.15)/r0),cal=cen*1.05+m*.55+.27-t*1.9+lad[n]*.12,P=cal>0?FR:HU;col=P[Math.min(P.length-1,limT(cal>0?cal*1.15:.5+lad[n]*.62,0,.999)*P.length|0)]}
  else for(let e=1;e<=g&&!col;e++)if(cam[n-e]>0||cam[n+e]>0||cam[n-e*L]>0||cam[n+e*L]>0)col=tin;
  if(col){const a=n*4;d[a]=col[0];d[a+1]=col[1];d[a+2]=col[2];d[a+3]=255}}
 x.putImageData(im,0,0);return EXPL_T[id]=c}
/* estallido de picos: el instante del golpe */
const PICOS_T={};
function estrellaT(rad,n,col,v=0){rad=Math.round(rad);const id=[rad,n,col,v].join();if(PICOS_T[id])return PICOS_T[id];const D=rad*2+8,[c,x]=lienzoT(D,D),pt=(k,m)=>{const a=(k+v*.4)/(n*2)*6.2832,q=(k%2?.5:.82+h2r(k*7+v,rad)*.3)*rad*m;return[D/2+Math.cos(a)*q,D/2+Math.sin(a)*q*.86]};
 for(const[m,co]of[[1.13,TINTA_N],[1,col],[.6,'#ffffff']]){x.fillStyle=co;x.beginPath();for(let k=0;k<n*2;k++){const[a,b]=pt(k,m);k?x.lineTo(a,b):x.moveTo(a,b)}x.fill()}return PICOS_T[id]=c}
/* rótulos: solo en explosiones grandes y en la caída de un jefe */
const ROTULOS={};
function rotuloT(t,tam=27){const id=t+tam;if(ROTULOS[id])return ROTULOS[id];const[c,x]=lienzoT(t.length*tam*.5+18,tam+8);x.font=tam+'px "Jersey 10"';x.textAlign='center';x.textBaseline='middle';x.lineJoin='round';const X=c.width/2,Y=c.height/2+1,e=tam/27;for(const[w,k,d]of[[8*e,TINTA_N,1.6*e],[8*e,TINTA_N,0],[3.2*e,'#ffffff',0]]){x.strokeStyle=k;x.lineWidth=w;x.strokeText(t,X+d,Y+d)}x.fillStyle='#ff5a1f';x.fillText(t,X,Y);x.save();x.beginPath();x.rect(0,0,c.width,Y-1*e);x.clip();x.fillStyle='#ffd91a';x.fillText(t,X,Y);x.restore();return ROTULOS[id]=c}
const CALCOS_T={};
function calcoArte(r,v){r=Math.round(r/4)*4||4;const id=r+'|'+v;if(CALCOS_T[id])return CALCOS_T[id];const w=r*2.6,h=r*1.8,q=1.5,[c,x]=lienzoT(w,h,q),L=Math.ceil(w*q),A=Math.ceil(h*q),im=x.createImageData(L,A),d=im.data;for(let j=0;j<A;j++)for(let i=0;i<L;i++){const X=(i/L-.5)*2,Y=(j/A-.5)*2,an=Math.atan2(Y,X),z=Math.hypot(X,Y)+(ruidoR(an*2.6+v*3+20,v)-.5)*.55+(ruidoR(i*.2,j*.2+v)-.5)*.25;if((1-z)*1.7>punto(i,j)){const a=(j*L+i)*4;d[a]=10;d[a+1]=6;d[a+2]=12;d[a+3]=255}}x.putImageData(im,0,0);return CALCOS_T[id]=c}

/* ================= PROYECTILES ================= */
const PROY_T={};
function proyectilT(b){const t=b.gr?'granada':b.mis?'misil':b.area&&b.gordo?'cargado':b.gordo?'gordo':'bala',col=b.col[0]==='#'&&b.col.length===7?b.col:'#ffffff',id=t+col;if(PROY_T[id])return PROY_T[id];const cl='#'+nucleo(vivoC(col)).map(v=>v.toString(16).padStart(2,'0')).join(''),bl='#fffbe8';let s;
 if(t==='granada')s=raster(9,9,[['e',4.5,4.8,3.4,3.4,'#5a7a3a'],['r',3.4,.6,2.4,1.6,LAT2],['e',3.4,3.8,.8,.8,'#c8e09a',{n:1}],['r',5.8,1,1.4,.9,'#ff9a3c',{glow:1}]]);
 else if(t==='misil')s=raster(12,6,[['p',[2,1.4,8,1.4,11,3,8,4.6,2,4.6],GM4],['r',.6,2.2,1.8,1.6,'#ff9a3c',{glow:1}]]);
 else{const L=t==='cargado'?15:t==='gordo'?14:11,A=t==='bala'?1.35:2.3,y=A+1;s=entintadoT(raster(L+2,Math.ceil(y*2),[['p',[.6,y,L*.55,y-A*.72,L*.55,y+A*.72],col,{glow:1}],['e',L*.72,y,L*.27,A,col,{glow:1}],['e',L*.77,y,L*.18,A*.62,cl,{glow:1}],['e',L*.82,y,L*.1,A*.34,bl,{glow:1}]]))}
 return PROY_T[id]=s}
const FOGON_T={};
function fogonT(k){if(FOGON_T[k])return FOGON_T[k];const e=[1,.72,.42][k];return FOGON_T[k]=entintadoT(raster(24,18,[['p',[2,9,8,9-3.4*e,9,9-7*e,11,9-2.6*e,20*e+3,9,11,9+2.6*e,9,9+7*e,8,9+3.4*e],'#ffb52e',{glow:1}],['p',[3,9,8,9-1.8*e,15*e+3,9,8,9+1.8*e],'#fff2c0',{glow:1}]]))}
function rayoPixT(g,pts,col,an,sem){const rnd=rngE(sem);g.fillStyle=col;for(let i=1;i<pts.length;i++){const[x0,y0]=pts[i-1],[x1,y1]=pts[i],n=Math.max(2,Math.hypot(x1-x0,y1-y0)/13|0),nx=-(y1-y0)/n/13,ny=(x1-x0)/n/13;let a=x0,b=y0;for(let k=1;k<=n;k++){const q=k<n?(rnd()-.5)*11:0,c=x0+(x1-x0)*k/n+nx*q,d=y0+(y1-y0)*k/n+ny*q,m=Math.max(Math.abs(c-a),Math.abs(d-b))|0;for(let s=0;s<=m;s++)g.fillRect(Math.round(a+(c-a)*s/(m||1)-an/2),Math.round(b+(d-b)*s/(m||1)-an/2),an,an);a=c;b=d}}}
/* números de daño: letra gruesa con tinta; los críticos, más grandes y en amarillo */
const NUMS_T=new Map();
function numeroT(v,col,crit){const id=v+col+(crit?1:0);let n=NUMS_T.get(id);if(n)return n;if(NUMS_T.size>400)NUMS_T.clear();const t=String(v),tam=crit?19:14,[c,x]=lienzoT(t.length*tam*.62+8,tam+6);x.font=tam+'px "Jersey 10"';x.textBaseline='middle';x.textAlign='center';x.lineJoin='round';const X=c.width/2,Y=c.height/2;x.strokeStyle=TINTA_N;x.lineWidth=4;x.strokeText(t,X,Y+1);x.strokeText(t,X,Y);x.fillStyle=crit?'#ffd91a':col;x.fillText(t,X,Y);NUMS_T.set(id,c);return c}

/* ================= PIEZAS DE LA ESCENA ================= */
const PIES_T=19;
function sombraT(g,x,y,w){if(w<=1)return;/* lo que apenas se ve no da sombra */g.fillStyle=TINTA_N;g.globalAlpha=.78;g.beginPath();g.ellipse(x+2.5,y,w*.6,w*.2+.6,0,0,6.283);g.fill();g.globalAlpha=1}
/* aro de tinta: contorno negro y color encima */
function aroT(g,x,y,rx,ry,col,an=2,a0=0,a1=6.283){if(!(rx>0&&ry>0))return;g.lineCap='round';for(const[w,c]of[[an+2,TINTA_N],[an,col]]){g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.ellipse(x,y,rx,ry,0,a0,a1);g.stroke()}g.lineCap='butt'}
function flechaT(g,p){const y=p.y-34+Math.round(Math.sin(C.t*5)*2)/1.5,e=1.5,tri=(m,c)=>{g.fillStyle=c;g.beginPath();g.moveTo(p.x-(4+m)*e,y-(2.4+m*.7)*e);g.lineTo(p.x+(4+m)*e,y-(2.4+m*.7)*e);g.lineTo(p.x,y+(2.6+m)*e);g.fill()};tri(1.2,TINTA_N);tri(0,'#ffd91a')}
/* barra de vida en diagonal */
function barraT(g,x,y,w,v,col,h=2.6){const s=1.2,q=(X,Y,L,A,c)=>{g.fillStyle=c;g.beginPath();g.moveTo(X+s,Y);g.lineTo(X+L+s,Y);g.lineTo(X+L-s,Y+A);g.lineTo(X-s,Y+A);g.fill()};q(x-w/2-1.4,y-1.3,w+2.8,h+2.6,TINTA_N);q(x-w/2,y,w,h,'#3a3348');if(v>0)q(x-w/2,y,w*limT(v),h,col)}
/* llama de motor: lengua de tres colores con tinta */
function llamaT(g,x,y,an,l,cols){for(const[i,c]of[TINTA_N,...cols].entries()){const w=(i?an*(1-(i-1)*.34):an+1.1),L=(i?l*(1-(i-1)*.3):l+1.6);g.fillStyle=c;g.beginPath();g.moveTo(x-w,y-(i?0:.6));g.quadraticCurveTo(x-w*.9,y+L*.55,x,y+L);g.quadraticCurveTo(x+w*.9,y+L*.55,x+w,y-(i?0:.6));g.fill()}}
/* grietas del suelo por donde brotan los géiseres: raja de tinta con el brillo dentro (late si hay géiseres) */
function grietasT(g,viva){for(const[X,Y]of CRACKS){const P=[-17,-11,-6,0,5,11,17].map((d,i)=>[X+d,Y+[0,-4,2.5,-3,3.4,-2,1][i]*(X%2?1:-1)]);g.lineJoin='miter';for(const[w,c]of[[5.4,TINTA_N],[2,'#7a3ad0'],[.9,'#e2c8ff']]){if(w<1&&!viva)continue;g.globalAlpha=w<1?.5+.5*Math.sin(C.t*3+X):1;g.strokeStyle=c;g.lineWidth=w;g.beginPath();P.forEach(([a,b],i)=>i?g.lineTo(a,b):g.moveTo(a,b));if(w>5){g.moveTo(...P[2]);g.lineTo(P[2][0]-4,P[2][1]+8);g.moveTo(...P[4]);g.lineTo(P[4][0]+5,P[4][1]+7)}g.stroke()}}g.globalAlpha=1}
/* las esquinas, comidas de negro con trama. Van en tiras: solo se pinta lo que tiene tinta, no una pantalla entera por cuadro */
let VIN_T=null;function vinetaT(){if(VIN_T)return VIN_T;const T=[],n=9,al=TF_A/n,k=TF_L/W;for(let b=0;b<n;b++){const y0=b*al,lejos=Math.max(Math.abs(y0/TF_A-.5),Math.abs((y0+al)/TF_A-.5))*2,xe=1.02**2-lejos*lejos,an=Math.ceil(TF_L/6*(1-Math.sqrt(Math.max(0,xe))))*3;if(xe>=1||an<2)continue;
  for(const der of[0,1]){const x0=der?TF_L-an:0,c=document.createElement('canvas');c.width=an;c.height=al;const x=c.getContext('2d'),im=x.createImageData(an,al),d=im.data;for(let j=0;j<al;j++)for(let i=0;i<an;i++){const X=i+x0,Y=j+y0,q=Math.hypot((X/TF_L-.5)*2,(Y/TF_A-.5)*2),t=(q-1.02)*1.9;if(t>0&&t>punto(X,Y)*.9){const a=(j*an+i)*4;d[a]=6;d[a+1]=4;d[a+2]=9;d[a+3]=255}}x.putImageData(im,0,0);const[r,z]=cv2(an/k,al/k);z.imageSmoothingEnabled=false;_di.call(z,c,0,0,an,al,0,0,an/k,al/k);T.push([r,x0/k,y0/k])}}return VIN_T=T}
function pintaVinetaT(g){if(!LIGERO)for(const[c,x,y]of vinetaT())g.drawImage(c,x,y)}

/* una figura a pie: seis fotogramas, retroceso, golpe que la aplasta y zancada que la inclina */
function figuraEnT(g,it){const o=it.o,F=figuraT(it.k),mov=it.pl?it.o.mv:(o.guion?o.mv:it.an),T=C.t,at=T-(o._at??-9),gp=T-(o._g??-9),i=((T*10.5+o.x*.082)%6+6)%6|0,G=gestoDeT(F,o,it,mov,i),s=mov?F.paso(i):F.quieto(),h=s.height,dir=miraT(o)<0&&(F.hum||it.fx)?-1:1,pies=o.y+h/2-2,vu=o.E&&o.E.vuela;
 if(!it.sinSombra)sombraT(g,o.x,pies+(vu?5:0),(s.width-10)*(vu?.7:.92));
 const q=gp<.16?1-gp/.16:0,/* los que no son personas atacan con todo el cuerpo: se encogen y se lanzan */mo=!F.hum&&o._ak==='mordisco'&&at<.3?(at<.1?-at/.1:at<.17?-1+(at-.1)/.07*2.2:1.2*(1-(at-.17)/.13)):0,suave=OPC.calma||o.E&&(o.E.jefe||o.E.r>=15||o.elite),gr=o.E&&o.E.jefe?.35:1,inc=(mov&&F.hum&&!(G&&G.length<2)?.07*dir:0)-q*(G?.08:.22)*dir*gr,sy=1+(mov&&F.hum&&!G?Math.cos(i/6*12.566)*.04:0)-q*.13*gr-mo*.12,sx=1/sy,salta=!F.hum&&mov&&!vu&&!o.E?.fija?-Math.abs(Math.sin(T*13+o.x*.1))*1.6*gr:0;
 /* el impacto lo aparta un poco de quien le pega */const emp=it.pl?0:q*3.6*gr*(o.x<C.pl.x?-1:1),lan=mo*6*(C.pl.x<o.x?-1:1);
 g.save();g.translate(o.x+emp+lan,pies+salta);if(dir<0)g.scale(-1,1);g.rotate(inc*dir);g.scale(sx,sy);const L=G||[[s,0]],en=(c,m,[s,b])=>g.drawImage(c,-s.width/2-m,-(s.height-(s._m?s._m[2]:0))+2+b-m);
 if(it.pl)for(const l of L)en(filoT(l[0],'#ffffff'),M_FILO,l);if(!it.pl||L.length>1)for(const l of L)en(l[0],0,l);
 if(it.fl||q>.7){const a0=g.globalAlpha;g.globalAlpha=a0*(suave?.3:.92);for(const l of L)en(siluetaT(l[0],'#ffffff'),0,l);g.globalAlpha=a0}
 g.restore();return pies-h+2}
/* los que caen: vuelan, ruedan y se van en una nube de humo */
function dibujaCaidos(g){for(const q of C.caidos||[]){let t=C.t-q.t;if(t>1.35||!spr[q.k])continue;const F=figuraT(q.k),rig=F.hum&&dibujaCaidoT(g,q,t,F);/* los que se tumban tardan un poco más en irse */if(rig)t-=.36;if(t>.95)continue;const s=F.quieto(),h=s.height,dir=q.vx<0?-1:1,k=limT(t/.42),sal=Math.sin(Math.min(1,k)*3.1416)*20,x=q.x+q.vx*suavT(k),y=q.y+h/2-2,a=F.hum?dir*1.5708*suavT(k):dir*3.1416*suavT(k);
  if(!rig&&t<.72){sombraT(g,x,y,h*.6);g.save();g.translate(x,y-sal-(F.hum?suavT(k)*h*.12:h*.3));g.rotate(a);g.drawImage(t<.07?siluetaT(s,'#ffffff'):s,-s.width/2,F.hum?-h+4+suavT(k)*h*.45:-h*.7+2);g.restore()}
  if(t>.5){const u=(t-.5)/.45;for(let i=0;i<6;i++){const an=i*1.05+q.x,r=(1-u)*(5+i%3*2),d=u*h*.42;if(r<.5)continue;g.fillStyle=TINTA_N;g.beginPath();g.arc(x+Math.cos(an)*d,y-4+Math.sin(an)*d*.5-u*8,r+1.2,0,6.283);g.fill()}for(let i=0;i<6;i++){const an=i*1.05+q.x,r=(1-u)*(5+i%3*2),d=u*h*.42;if(r<.5)continue;g.fillStyle=i%2?'#948aa8':'#c4bcd4';g.beginPath();g.arc(x+Math.cos(an)*d,y-4+Math.sin(an)*d*.5-u*8,r,0,6.283);g.fill()}}}}

/* ================= LO QUE VUELA ================= */
function dibujaEfectosT(g){const T=C.t,ch=C.ev||[];if(ch.length&&T-ch[0].t>1.4)ch.shift();
 for(const f of C.fx){if(f.ring||f.ramp&&f.life<.12)continue;const s=f.big?3.4:f.life>.4?2.6:1.8,col=f.ramp?FXR[Math.min(5,Math.max(1,f.life*8|0))]:f.col;g.fillStyle=TINTA_N;g.fillRect(Math.round(f.x*3)/3-s/2-.67,Math.round(f.y*3)/3-s/2-.67,s+1.33,s+1.33);g.fillStyle=col;g.fillRect(Math.round(f.x*3)/3-s/2,Math.round(f.y*3)/3-s/2,s,s)}
 for(const e of ch){const d=T-e.t;if(d<0)continue;
  if(e.k==='expl'){const du=e.r>=28?.78:.55;if(d>du)continue;const r0=radioT(e.r);if(d<.07&&!OPC.calma){const s=estrellaT(r0*1.35,9,'#ffd91a',e.v);g.drawImage(s,e.x-s.width/2,e.y-s.height/2);continue}
   const s=explosionT(r0,e.v&1,Math.min(EX_N-1,d/du*EX_N|0));g.drawImage(s,e.x-s.width/2,e.y-s.height/2-2);
   if(e.rot&&d>.05&&d<.66){const s=rotuloT(e.rot,e.r>50?40:27),z=d<.16?.6+suavT((d-.05)/.11)*.62:1.22-limT((d-.16)/.1)*.22;g.globalAlpha=limT((.66-d)/.12);g.save();g.translate(e.x+4,Math.max(20,e.y-r0-10));g.rotate(-.12);g.drawImage(s,-s.width*z/2,-s.height*z/2,s.width*z,s.height*z);g.restore();g.globalAlpha=1}}
  else if(e.k==='arco')dibujaArcoT(g,e,d);
  else if(e.k==='chispa'){if(d>.26)continue;const s=explosionT(14,e.v&1,Math.min(EX_N-1,4+d/.26*8|0)),z=.62;g.drawImage(s,e.x-s.width*z/2,e.y-s.height*z/2,s.width*z,s.height*z)}
  else if(e.k==='golpe'){if(d>.15)continue;const u=d/.15,s=estrellaT(e.crit?13:8,7,e.crit?'#ffd91a':'#ffffff',e.v),z=.7+u*.6;g.globalAlpha=limT((1-u)*2);g.drawImage(s,e.x-s.width*z/2,e.y-s.height*z/2,s.width*z,s.height*z);g.globalAlpha=1}
  else if(e.k==='baja'){if(d>.2)continue;const u=d/.2,s=estrellaT(e.r,8,e.col||'#ffffff',e.v),z=.6+u*.75;g.globalAlpha=limT((1-u)*2);g.drawImage(s,e.x-s.width*z/2,e.y-s.height*z/2,s.width*z,s.height*z);g.globalAlpha=1}
  else if(e.k==='tiro'){if(d>.075)continue;const s=fogonT(Math.min(2,d/.025|0)),q=e.q;g.save();g.translate(q?q.x+Math.cos(e.a)*15:e.x,q?q.y-4+Math.sin(e.a)*9:e.y);g.rotate(e.a);g.drawImage(s,-6,-s.height/2);g.restore()}}}
function dibujaRayosT(g){for(const r of C.rayos){const se=(r.pts[0][0]*13|0)+(C.t*24|0);rayoPixT(g,r.pts,TINTA_N,5.4,se);rayoPixT(g,r.pts,r.col,3.4,se);rayoPixT(g,r.pts,'#ffffff',1.34,se)}}
function dibujaNumerosT(g){for(const n of C.nums){if(n.life<=0||!n.v&&n.v!==0)continue;const c=numeroT(n.v,n.col,n.col==='#ffd34d'),q=limT((.55-n.life)/.1),z=(1.45-.45*suavT(q))*(OPC.grande?1.35:1);g.globalAlpha=limT(n.life/.16);g.drawImage(c,n.x-c.width*z/2,n.y-c.height*z/2,c.width*z,c.height*z)}g.globalAlpha=1}
