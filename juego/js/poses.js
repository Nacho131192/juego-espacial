/* La Sombra del Leviatán: las poses de quien va a pie (atacar, recibir un golpe y morir).
   No hay dibujos nuevos: cada humano está hecho de piezas con nombre (o.k) y aquí se le busca el esqueleto (hombros, codo, mano, cuello y cadera)
   y se giran las piezas alrededor. Así sirve igual para un pirata, un capitán o un jefe, y para los que vengan.
   Una pose es un objeto de ángulos en grados, con el personaje mirando a la derecha; en positivo giran como las agujas del reloj:
     tr tronco · cab cabeza · hom hombro del arma · cod codo · mun muñeca (gira el arma) · del brazo de delante · pa y pb piernas de delante y de atrás
     dx, dy: desplaza el cuerpo · sinArma: el arma se ha soltado · solo: 'arma', para sacarla suelta */
const POSES={
 /* tajo: el arma va atrás por encima de la cabeza, cruza por delante y acaba abajo */
 tajo0:{tr:-14,cab:-6,hom:-112,cod:-16,mun:64,del:26,pa:-10,pb:12,dx:-1.6},
 tajo1:{tr:14,cab:6,hom:-42,cod:-10,mun:86,del:44,pa:-26,pb:24,dx:3.4,dy:.8},
 tajo2:{tr:24,cab:4,hom:2,cod:-4,mun:76,del:58,pa:-30,pb:28,dx:4.4,dy:1.6},
 tajo3:{tr:10,cab:2,hom:4,cod:0,mun:34,del:26,pa:-14,pb:14,dx:2},
 /* disparo: el arma salta, el cuerpo la aguanta */
 tiro:{tr:-7,cab:3,hom:-9,cod:-12,mun:-9,del:10,dx:-1.7},
 /* alzar: el báculo o lo que se lanza */
 alza0:{tr:-10,cab:-6,hom:-34,cod:-22,mun:-14,del:-14,pa:-6,pb:8,dx:-1},
 alza1:{tr:12,cab:2,hom:-70,cod:14,mun:26,del:34,pa:-18,pb:18,dx:2.4},
 /* empujón con el escudo */
 empuje0:{tr:-10,cab:-4,hom:8,del:16,pa:-6,pb:12,dx:-2.4},
 empuje1:{tr:20,cab:-4,hom:-10,del:46,pa:-30,pb:30,dx:5,dy:1},
 /* recibir un golpe: la cabeza y los brazos llegan tarde */
 golpe:{tr:-19,cab:-20,hom:-46,cod:-34,mun:24,del:-52,pa:-20,pb:4,dx:-2.2,dy:.6},
 /* morir: se dobla, suelta el arma y cae de espaldas con los brazos abiertos */
 muere0:{tr:-30,cab:-26,hom:-118,cod:-30,del:-84,pa:-34,pb:10,dx:-2,sinArma:1},
 muere1:{tr:-10,cab:-16,hom:-158,cod:-22,del:-138,pa:-20,pb:16,sinArma:1},
 muere2:{tr:4,cab:10,hom:-140,cod:-6,del:-150,pa:-10,pb:22,sinArma:1}};
/* piezas que van en la mano del arma, y las que no son ni cabeza ni piernas aunque estén arriba */
const EN_MANO=/^(arma|pistola|baculo|cayado|lanza|espada|escudo)$/,EN_TRONCO=/^(cuerpo|mandil|espalda|abrigo|capa|caparazon|tunica|quitina|coraza|hombrera|hombreras|esclavina|collar|costra|cristales|mochila|gemas|fajin|cinto|placa|brazoMec|anilloAtras|anilloDelante)$/;
const MARGEN_P=[17,17,5];/* a los lados, arriba y abajo: un arma en alto o una pierna estirada se salen del dibujo de siempre */
/* de qué está hecho este personaje: dónde tiene las articulaciones */
function huesosT(P){const B={},caja=p=>{const t=p[0];if(t==='p'){let a=1e9,b=1e9,c=-1e9,d=-1e9;p[1].forEach((v,i)=>{if(i%2){b=Math.min(b,v);d=Math.max(d,v)}else{a=Math.min(a,v);c=Math.max(c,v)}});return[a,b,c,d]}return t==='l'?[Math.min(p[1],p[3]),Math.min(p[2],p[4]),Math.max(p[1],p[3]),Math.max(p[2],p[4])]:t==='r'?[p[1],p[2],p[1]+p[3],p[2]+p[4]]:[p[1]-p[3],p[2]-p[4],p[1]+p[3],p[2]+p[4]]};
 const de=(k,g)=>P.filter(p=>{const o=p[p.length-1];return o&&o.k===k&&(!g||(g.test?g.test(o.g||''):o.g===g))}),une=L=>L.map(caja).reduce((a,b)=>[Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[2],b[2]),Math.max(a[3],b[3])],[1e9,1e9,-1e9,-1e9]);
 const pi=de('piernas'),cu=de('cuerpo'),ca=de('cabeza').length?de('cabeza'):de('casco'),ba=de('brazoAtras').filter(p=>p[0]==='p'),bd=de('brazoDelante').filter(p=>p[0]==='p'),ma=de('manoAtras').filter(p=>p[0]!=='l');if(!pi.length||!cu.length)return null;
 const PI=une(pi),CU=une(cu),CA=ca.length?une(ca):null,e=(PI[3]-CU[1])/19.4;B.e=e;B.cadera=[(PI[0]+PI[2])/2,PI[1]+2*e];B.cuello=CA?[(CA[0]+CA[2])/2,CA[3]-1.2*e]:[(CU[0]+CU[2])/2,CU[1]];B.cx=(PI[0]+PI[2])/2;
 if(ba.length){const h=caja(ba[0]);B.hombro=[h[0]+1.5*e,h[1]+1.4*e];if(ba.length>1){const f=caja(ba[1]);B.codo=[f[0]+1.8*e,f[1]+1.4*e];B.ante=(h[3]+f[1])/2+.4*e}if(ma.length){const m=une(ma);B.mano=[(m[0]+m[2])/2,(m[1]+m[3])/2]}else if(ba.length>1){const f=caja(ba[1]);B.mano=[f[2],f[3]]}}
 if(bd.length){const h=caja(bd[0]);B.delante=[(h[0]+h[2])/2,h[1]+1.2*e]}
 B.cabY=CU[1]+1.6*e;B.media=q=>{const c=caja(q);return[(c[0]+c[2])/2,(c[1]+c[3])/2]};return B}
/* gira y mueve las piezas; los rectángulos girados pasan a polígonos */
function poseaT(P,pose,paso){const B=huesosT(P);if(!B)return P;const e=B.e,D=k=>(pose[k]||0)*Math.PI/180,rot=(a,[cx,cy])=>{const c=Math.cos(a),s=Math.sin(a);return([x,y])=>[cx+(x-cx)*c-(y-cy)*s,cy+(x-cx)*s+(y-cy)*c]},cad=(...F)=>q=>F.reduce((v,f)=>f?f(v):v,q);
 const base=q=>[q[0]+(pose.dx||0)*e,q[1]+(pose.dy||0)*e],tr=D('tr')&&rot(D('tr'),B.cadera),hom=B.hombro&&D('hom')&&rot(D('hom'),B.hombro),cod=B.codo&&D('cod')&&rot(D('cod'),B.codo),mun=B.mano&&D('mun')&&rot(D('mun'),B.mano),del=B.delante&&D('del')&&rot(D('del'),B.delante),cab=D('cab')&&rot(D('cab'),B.cuello),pa=D('pa')&&rot(D('pa')*.75,B.cadera),pb=D('pb')&&rot(D('pb')*.75,B.cadera);
 const mueve=(p,f,gira)=>{const q=[...p],t=q[0];if(t==='p'){const L=q[1],N=[];for(let i=0;i<L.length;i+=2)N.push(...f([L[i],L[i+1]]));q[1]=N}
  else if(t==='l'){[q[1],q[2]]=f([p[1],p[2]]);[q[3],q[4]]=f([p[3],p[4]])}
  else if(t==='r'&&gira){const[x,y,w,h]=p.slice(1,5),r=w*h>3?Math.min(w,h)*.22:0,L=r?[[x+r,y],[x+w-r,y],[x+w,y+r],[x+w,y+h-r],[x+w-r,y+h],[x+r,y+h],[x,y+h-r],[x,y+r]]:[[x,y],[x+w,y],[x+w,y+h],[x,y+h]];return['p',L.flatMap(f),...p.slice(5)]}
  else if(t==='r'){const cx=p[1]+p[3]/2,cy=p[2]+p[4]/2,[a,b]=f([cx,cy]);q[1]+=a-cx;q[2]+=b-cy}
  else[q[1],q[2]]=f([p[1],p[2]]);return q};
 /* el arma de los que la llevan sin brazo de atrás con codo sigue al hombro */
 const out=[];for(const p of P){const o=p[p.length-1],k=o&&typeof o==='object'&&!Array.isArray(o)?o.k||'':'',g=o&&o.g||'',/* lo pequeño que lleva el nombre del arma pero está en el pecho (la cruz del curandero) se queda con el cuerpo */mano=k==='manoAtras'||EN_MANO.test(k)&&!(B.hombro&&B.media(p)[0]<B.hombro[0]-e&&(p[0]==='r'?p[3]*p[4]:9)<4*e*e);
  if(pose.solo){if(EN_MANO.test(k)&&(k==='escudo')===(pose.solo==='escudo'))out.push(p);continue}
  if(pose.sinArma&&EN_MANO.test(k))continue;
  let f;
  if(k==='piernas'){if(paso||/^(cad|forro)/.test(g)){out.push(mueve(p,base));continue}const del1=/^(pc|bc)/.test(g)||!/^(pl|bl)/.test(g)&&B.media(p)[0]<B.cx;f=cad(del1?pa:pb,base)}
  else if(mano)f=cad(k!=='manoAtras'&&k!=='escudo'&&mun,k!=='escudo'&&cod,k!=='escudo'&&hom,tr,base);
  else if(k==='brazoAtras')f=cad(B.codo&&B.media(p)[1]>B.ante&&cod,hom,tr,base);
  else if(k==='brazoDelante')f=cad(del,tr,base);
  else if(!EN_TRONCO.test(k)&&!EN_MANO.test(k)&&(k==='cabeza'||B.media(p)[1]<B.cabY))f=cad(cab,tr,base);
  else f=cad(tr,base);
  out.push(mueve(p,f,1))}
 out.esc=P.esc;return out}
/* el dibujo de una pose, con margen alrededor (_m) para lo que se sale */
function dibujaPoseT(w,h,P,pose,paso){const B=huesosT(P),e=B?B.e:1,m=MARGEN_P.map(v=>Math.ceil(v*Math.max(1,e))),Q=T(poseaT(P,pose,paso),m[0],m[1]);Q.esc=P.esc;const c=raster(w+2*m[0],h+m[1]+m[2],Q);c._m=m;return c}

/* ================= CUÁNDO SALE CADA POSE ================= */
/* cada ataque: cuánto dura y qué pose toca en cada momento. El golpe llega a los 0,1 s: antes, el gesto avisa */
const GOLPEA=.1,ATAQUES={tajo:{dur:.36,en:t=>t<.1?'tajo0':t<.17?'tajo1':t<.27?'tajo2':'tajo3'},tiro:{dur:.12,en:()=>'tiro'},alza:{dur:.34,en:t=>t<GOLPEA?'alza0':'alza1'},empuje:{dur:.3,en:t=>t<GOLPEA?'empuje0':'empuje1'},mordisco:{dur:.3}};
const POSES_DE={tajo:['tajo0','tajo1','tajo2','tajo3'],tiro:['tiro'],alza:['alza0','alza1'],empuje:['empuje0','empuje1'],mordisco:[]};
/* con qué ataca de cerca y de lejos, según lo que lleve en la mano: un arma tumbada dispara, una de pie corta */
function manerasT(F){if(F.man)return F.man;if(!F.hum)return F.man=['mordisco','mordisco'];const L=F.fn(0).filter(p=>{const o=p[p.length-1];return o&&EN_MANO.test(o.k||'')}),K=new Set(L.map(p=>p[p.length-1].k));let a=1e9,b=1e9,c=-1e9,d=-1e9;
 for(const p of L){if(p[p.length-1].k==='escudo')continue;const v=p[0]==='p'?p[1]:p[0]==='l'?p.slice(1,5):p[0]==='r'?[p[1],p[2],p[1]+p[3],p[2]+p[4]]:[p[1]-p[3],p[2]-p[4],p[1]+p[3],p[2]+p[4]];v.forEach((n,i)=>{if(i%2){b=Math.min(b,n);d=Math.max(d,n)}else{a=Math.min(a,n);c=Math.max(c,n)}})}
 const nada=c<a,fusil=!nada&&c-a>(d-b)*1.15,palo=K.has('baculo')||K.has('cayado');return F.man=[K.has('escudo')&&nada||fusil?'empuje':palo?'alza':'tajo',fusil?'tiro':palo||nada?'alza':'tajo']}
const figT_=o=>o===C.pl?figuraT('cap'):figuraT(o.sk||o.k);
/* empieza un ataque. ya: el golpe ya ha salido, así que se salta el gesto de antes · sinArco: corta el aire, pero lo que hace daño es una bala */
function atacaT(o,k,ya,sinArco){const t=C.t-(o._at??-9),A=ATAQUES[o._ak];if(k!=='tiro'&&A&&t<A.dur*.85)return;o._ak=k;o._ad=o.face;o._at=C.t-(ya&&k!=='tiro'?GOLPEA:0);
 if(k==='tajo'&&!sinArco){evT('arco',{q:o,mio:!o.E});C.ev[C.ev.length-1].t=o._at+GOLPEA}}
/* hacia dónde mira: mientras da el golpe, hacia donde lo da, aunque vaya andando al revés */
const miraT=o=>{const A=ATAQUES[o._ak];return A&&o._ak!=='tiro'&&o._ad&&C.t-o._at<A.dur?o._ad:o.face};
/* un enemigo que está a punto de alcanzar a su blanco levanta el arma (o se encoge para saltar) */
function amagaT(e,d,tx){const E=e.E;if(C.ship||C.muerte||e.bajo||e.hitcd>.12||!(e.dano>0)||E.fija||E.nave||E.ia==='mina'||E.ia==='kami'||d>E.r*.4+30||C.t-(e._at??-9)<.55||!spr[e.sk||e.k])return;if(tx!==e.x)e.face=tx>e.x?1:-1;atacaT(e,manerasT(figT_(e))[0])}
/* quién ha disparado desde ahí, de los enemigos */
function tiroEnT(x,y){if(C.ship)return;let q=null,m=30;for(const e of C.en){if(e.hp<=0||e.E.nave||e.E.fija||e.bajo)continue;const d=Math.hypot(e.x-x,e.y-y)-e.E.r*.6;if(d<m){m=d;q=e}}if(q&&spr[q.sk||q.k]&&C.t-(q._at??-9)>.05)atacaT(q,manerasT(figT_(q))[1],1,1)}

/* ================= DIBUJOS ================= */
/* los que faltan se piden y llegan enseguida (COLA_T, tinta-combate.js); mientras, se sigue con el dibujo de siempre */
function pideT(F,id,gen){const M=F.M;if(M[id])return M[id];const Q=F.ped||(F.ped={});if(Q[id]!==C){Q[id]=C;COLA_T.unshift(()=>{M[id]=M[id]||gen()})}return null}
const enteraT=(F,n)=>()=>dibujaPoseT(F.w,F.h,F.fn(0),POSES[n]);
/* para atacar sin dejar de andar: las piernas llevan su paso y el cuerpo, la pose. Lo que va por detrás de las piernas (abrigo, mochila) es otra capa */
const esPierna=p=>{const o=p[p.length-1];return!!(o&&o.k==='piernas')};
const capaT=(F,n,atras)=>()=>{const Q=T(poseaT(F.fn(0),POSES[n],1),17*Math.ceil(F.e),17*Math.ceil(F.e)),i=Q.findIndex(esPierna),L=(atras?Q.slice(0,i):Q.slice(i)).filter(p=>!esPierna(p));L.esc=F.esc;if(!L.length)return{nada:1};const m=Math.ceil(F.e)*17,c=raster(F.w+2*m,F.h+m+5,L);c._m=[m,m,5];return c};
const piernasT=(F,i)=>()=>{const L=posaT(F.fn(.5),{fi:i/6*6.2832,e:F.e}).filter(esPierna);L.esc=F.esc;return raster(F.w,F.h,L)};
/* las capas de una pose en el paso i, de atrás adelante: [dibujo, cuánto baja]. null si falta alguna */
function capasT(F,n,i){const a=pideT(F,'b'+n,capaT(F,n,1)),p=pideT(F,'l'+i,piernasT(F,i)),b=pideT(F,'c'+n,capaT(F,n,0));if(!a||!p||!b)return null;const bo=-Math.abs(Math.sin(i/6*6.2832))*1.2*F.e;return[[a,bo],[p,0],[b,bo]].filter(q=>!q[0].nada)}
/* el arma suelta, para que salga volando: solo el trozo que ocupa */
const armaT=F=>()=>{let L=poseaT(F.fn(0),{solo:'arma'});if(!L.length)L=poseaT(F.fn(0),{solo:'escudo'});if(!L.length)return{nada:1};let a=1e9,b=1e9,c=-1e9,d=-1e9;for(const p of L){const v=p[0]==='p'?p[1]:p[0]==='l'?p.slice(1,5):p[0]==='r'?[p[1],p[2],p[1]+p[3],p[2]+p[4]]:[p[1]-p[3],p[2]-p[4],p[1]+p[3],p[2]+p[4]];v.forEach((n,i)=>{if(i%2){b=Math.min(b,n);d=Math.max(d,n)}else{a=Math.min(a,n);c=Math.max(c,n)}})}const Q=T(L,1-a,1-b);Q.esc=F.esc;return raster(Math.ceil(c-a+2),Math.ceil(d-b+2),Q)};
/* lo que conviene tener hecho antes de que haga falta, en orden: atacar, encajar y morir */
function preparaPosesT(k,quien){const F=figuraT(k);if(!F.hum)return[];const L=[],mete=(id,g)=>L.push(()=>{F.M[id]=F.M[id]||g()}),[cerca,lejos]=manerasT(F),K=quien==='en'?[...new Set([cerca,lejos])]:[lejos==='tiro'?'tiro':'tajo'];
 for(const a of K)for(const n of POSES_DE[a]){if(quien!=='en'||a==='tiro'){mete('b'+n,capaT(F,n,1));mete('c'+n,capaT(F,n,0))}mete('f'+n,enteraT(F,n))}
 if(quien!=='en'||K.includes('tiro'))for(let i=0;i<6;i++)mete('l'+i,piernasT(F,i));mete('fgolpe',enteraT(F,'golpe'));if(quien!=='al')for(const n of['muere0','muere1','muere2'])mete('f'+n,enteraT(F,n));if(quien!=='al')mete('arma',armaT(F));return L}
/* qué se le ve hacer a uno en este instante: null, o {capas:[[dibujo, baja]], de: ancho de referencia} */
function gestoDeT(F,o,it,mov,i){const T0=C.t,at=T0-(o._at??-9),A=ATAQUES[o._ak];if(!F.hum)return null;let n=null,anda=0;
 if(A&&A.en&&at>=0&&at<A.dur){n=A.en(at);anda=mov&&(it.pl||!!o.c||o._ak==='tiro')}
 else if(T0-(o._gp??-9)<(it.pl?.2:.17))n='golpe';
 if(!n)return null;if(anda){const L=capasT(F,n,i);if(L)return L}const c=pideT(F,'f'+n,enteraT(F,n));return c?[[c,0]]:null}
/* el tajo, dibujado: una media luna de tinta que barre por delante */
function dibujaArcoT(g,e,d){if(d>.15)return;const o=e.q,u=d/.15,F=figT_(o),h=F.h,dir=o._ad<0?-1:1,r=h*.72,cy=o.y+h/2-h*.44,a1=-1.9+suavT(u*1.5)*3,a0=Math.max(-1.9,a1-2.1+u*.8),an=1-u*.55;g.save();g.translate(o.x+dir*h*.06,cy);g.scale(dir,.86);
 const luna=(m,c)=>{g.fillStyle=c;g.beginPath();const n=14;for(let i=0;i<=n;i++){const a=a0+(a1-a0)*i/n;g[i?'lineTo':'moveTo'](Math.cos(a)*(r+m),Math.sin(a)*(r+m))}for(let i=n;i>=0;i--){const k=i/n,a=a0+(a1-a0)*k,w=h*.3*an*Math.pow(k,.8);g.lineTo(Math.cos(a)*(r-w-m),Math.sin(a)*(r-w-m))}g.fill()};
 luna(1.9,TINTA_N);luna(0,e.mio?'#ffd91a':'#ff6a4a');luna(-1.5,'#ffffff');g.restore()}
/* quien cae: el golpe lo dobla hacia atrás, suelta el arma, da con la espalda en el suelo, rebota y se va en humo. capa: 1 solo la sombra, 2 solo el cuerpo */
function dibujaCaidoT(g,q,t,F,capa){const h=F.h,cara=q.vx<0?1:-1,k=limT((t-.1)/.34),x=q.x+q.vx*suavT(limT(t/.44)),y=q.y+h/2-2,sal=Math.sin(k*3.1416)*17+(t>.44&&t<.6?Math.sin((t-.44)/.16*3.1416)*3.5:0),n=t<.2?'muere0':t<.44?'muere1':'muere2',s=F.M['f'+n]||(F.M['f'+n]=enteraT(F,n)());
 if(t<.95){if(capa!==2)sombraT(g,x,y,h*(.45+.3*k));if(capa===1)return true;const m=s._m;g.save();g.translate(x-cara*k*h*.3,y-sal-k*h*.13);g.scale(cara,1);g.rotate(-1.5*suavT(k));g.drawImage(t<.05?siluetaT(s,'#ffffff'):s,-s.width/2,-(s.height-m[2])+2+k*h*.1);g.restore();
  const w=F.M.arma||(F.M.arma=armaT(F)());if(!w.nada){const u=limT(t/.62),wx=q.x-cara*(6+u*h*.95),wy=y-6-Math.sin(u*3.1416)*h*.9-(1-u)*h*.4;g.save();g.translate(wx,wy);g.scale(cara,1);g.rotate(-u*7.6);g.drawImage(w,-w.width/2,-w.height/2);g.restore()}}
 return true}
