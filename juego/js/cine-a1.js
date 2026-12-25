/* La Sombra del Leviatán: cinemática del prólogo (A1) · «La huida de Puerto Garfio» · planos y reproductor
   Usa cine-base.js y cine-decorados.js. La llama cinematicaPrologo (prologo.js). Página de pruebas: herramientas/cinematicas/a1.html.
   La película mide 640×278 (panorámica) con el píxel del juego. Guion: docs/guion/01-ojo-rojo.md.
   Toque o espacio: plano siguiente. «Saltar ▸» o Esc: se acaba. */
(()=>{
const{FW,FH,cl,lerp,ease,rep,azar,h2,ruido,figura,vContraluz,tinte,figTinte,girar,sn,pisa,U,D}=CINE;
const Y0=34,VM=.13,VOZD='audio/voces/prologo/',$=q=>document.querySelector(q);

/* ---------- sonido propio ---------- */
function nota(fr,t0,dur,vol=.07,tipo='sine'){if(!AC||!BUS||!OPC.sonido)return;const o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime+t0;o.type=tipo;o.frequency.value=fr;
 g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol*OPC.sonido*1.6,t+.02);g.gain.exponentialRampToValueAtTime(.0001,t+dur);o.connect(g);g.connect(BUS.sfx);g.connect(BUS.rev);o.start(t);o.stop(t+dur+.05)}
const motivo=(v=.07)=>{nota(1318.5,0,.9,v);nota(1760,.16,.9,v);nota(2637,.32,1.6,v)};
const golpe=(v=.2)=>{nota(70,0,.5,v,'triangle');nota(46,0,.7,v,'sine')};

/* ---------- la carta: un cristal de siete caras que gira de verdad ---------- */
const TC=['#0c3442','#17647a','#2fa6c4','#7fe4f8','#d8fbff'],TR=['#3a0a16','#7a1830','#c8324e','#ff6a84','#ffd0d8'],TA=['#101820','#1c2a34','#2a3c48','#3e5462','#5a7482'],
 TV=['#0c3a1a','#1c7a3a','#3cc46a','#8af4a8','#dcffe4'],TB=['#0c1c4a','#1c3c9a','#3c6ce0','#8aa8ff','#dce6ff'],TF=['#12404a','#2a7c8c','#6ac8d4','#b4f0f4','#f0ffff'],TN=['#050508','#0a0a10','#12121a','#1a1a24','#262632'],TO=['#4a3408','#9a7214','#e0b030','#ffe07a','#fff6d0'];
const PALG={c:TC,r:TR,a:TA,v:TV,b:TB,f:TF,n:TN,o:TO};
function envolvente(Q){Q=[...Q].sort((a,b)=>a[0]-b[0]||a[1]-b[1]);const cr=(o,a,b)=>(a[0]-o[0])*(b[1]-o[1])-(a[1]-o[1])*(b[0]-o[0]),lo=[],up=[];
 for(const p of Q){while(lo.length>1&&cr(lo[lo.length-2],lo[lo.length-1],p)<=0)lo.pop();lo.push(p)}for(const p of[...Q].reverse()){while(up.length>1&&cr(up[up.length-2],up[up.length-1],p)<=0)up.pop();up.push(p)}
 return[...lo.slice(0,-1),...up.slice(0,-1)]}
function gema(g,cx,cy,rad,ang,o={}){const N=7,V=[],V2=[],top=[0,-1.35*rad,0],bot=[0,1.75*rad,0],Fc=[],Lz=[-.5,-.62,.6],big=rad>30;
 for(let i=0;i<N;i++){const a=ang+i/N*6.283,a2=ang+(i+.5)/N*6.283;V.push([Math.cos(a)*rad,(i%2?-.1:.08)*rad,Math.sin(a)*rad]);V2.push([Math.cos(a2)*rad*.62,-.78*rad,Math.sin(a2)*rad*.62])}
 const cara=(pts,i)=>{const c=[0,0,0];for(const q of pts){c[0]+=q[0]/pts.length;c[1]+=q[1]/pts.length;c[2]+=q[2]/pts.length}const l2=Math.hypot(...c)||1;Fc.push({p:pts,z:c[2],s:(c[0]*Lz[0]+c[1]*Lz[1]+c[2]*Lz[2])/l2,i})};
 for(let i=0;i<N;i++){const a=V[i],b=V[(i+1)%N];
  if(big){cara([a,b,V2[i]],i);cara([V2[i],V2[(i+1)%N],b],i);cara([V2[i],V2[(i+1)%N],top],i)}else cara([a,b,top],i);
  cara([a,b,bot],i)}
 Fc.sort((a,b)=>a.z-b.z);const enc=o.enc??1;
 for(const q of Fc){const front=q.z>0,pc=o.caras&&o.caras[q.i],roja=!pc&&q.i===(o.roja??0)&&o.rojaOn!==0,pal=pc?PALG[pc]:roja?TR:enc>.5?TC:TA;let k=Math.round(cl(.5+q.s*.75)*3)+(front?1:0);k=cl(k,0,4);
  g.globalAlpha=front?.94:.5;g.fillStyle=pal[front?k:Math.max(0,k-2)];g.beginPath();q.p.forEach((v,n)=>n?g.lineTo(cx+v[0],cy+v[1]):g.moveTo(cx+v[0],cy+v[1]));g.closePath();g.fill();
  if(front){g.globalAlpha=.55;g.strokeStyle=roja?'#ffb0bc':enc>.5?'#c8f6ff':'#5a7482';g.lineWidth=Math.max(.34,rad/90);g.stroke()}}
 g.globalAlpha=1;
 if(rad>5){const Hh=[];for(const v of[top,...V,...(big?V2:[]),bot])Hh.push([cx+v[0],cy+v[1]]);const hull=envolvente(Hh);g.strokeStyle='#0f0e16';g.lineWidth=Math.max(.67,rad/60);g.beginPath();hull.forEach(([X,Y],i)=>i?g.lineTo(X,Y):g.moveTo(X,Y));g.closePath();g.stroke()}
 /* grietas: líneas quebradas que bajan por el cristal (o.grietas = cuánto han avanzado, 0..1) */
 if(o.grietas>0){const G=[[[-.1,-1.2],[.05,-.7],[-.12,-.2],[.08,.3],[-.05,.9],[.04,1.5]],[[.3,-.6],[.18,-.1],[.34,.4],[.2,.9]],[[-.42,-.3],[-.28,.2],[-.4,.7],[-.2,1.1]],[[-.12,-.2],[-.4,0]],[[.08,.3],[.38,.5]]];
  g.lineCap='round';for(const[k,L2]of G.entries()){const av=cl(o.grietas*G.length-k)*(L2.length-1);if(av<=0)continue;for(const[w,c]of[[Math.max(1.2,rad/26),'#05060a'],[Math.max(.4,rad/90),'#eafcff']]){g.strokeStyle=c;g.lineWidth=w;g.beginPath();
    L2.forEach(([X,Y],i)=>{if(i>av+1)return;const u=i>av?av-(i-1):1,px=i?L2[i-1]:L2[0],x2=cx+(px[0]+(X-px[0])*u)*rad,y2=cy+(px[1]+(Y-px[1])*u)*rad;i?g.lineTo(x2,y2):g.moveTo(x2,y2)});g.stroke()}}}
 /* mapa de estrellas dentro del cristal */
 if(o.mapa){const pts=[[-.3,-.5,.1],[.2,-.2,-.3],[-.1,.2,.3],[.35,.5,.1],[-.35,.7,-.2],[.05,.95,.2],[.3,-.6,.2],[-.2,-.1,-.3]].map(([X,Y,Z])=>{const c=Math.cos(ang*.6),s2=Math.sin(ang*.6);return[cx+(X*c-Z*s2)*rad,cy+Y*rad]});
  g.globalAlpha=.75*o.mapa;g.strokeStyle='#eafcff';g.lineWidth=.5;g.beginPath();pts.slice(0,6).forEach(([X,Y],i)=>i?g.lineTo(X,Y):g.moveTo(X,Y));g.moveTo(pts[6][0],pts[6][1]);g.lineTo(pts[1][0],pts[1][1]);g.lineTo(pts[7][0],pts[7][1]);g.stroke();g.fillStyle='#ffffff';for(const[X,Y]of pts)g.fillRect(X-.67,Y-.67,1.34,1.34);g.globalAlpha=1}}

function cinematicaA1(cb,opc={}){
 audio();const cap=P.cap.id,CAP=CAPITANES[cap],fem=!!CAP.fem,TR0=P.trip[0]||{id:'brask',n:TRIPS.brask.n},TR1=P.trip[1]||TR0,tA=TR0.id,tB=TR1.id,vozT=id=>['rook','ondo','ixa','brask'].includes(id)?id:'brask';
 const[c,x]=cv2(W,H);c.className='cine-trans';JUEGO.appendChild(c);const escPrev=escena;escena='transicion';
 const[F,f]=cv2(FW,FH),[L,l]=cv2(FW,FH);
 const btn=document.createElement('button');btn.className='sec saltar-cine';btn.textContent='Saltar ▸';if(opc.barra)btn.style.top='calc(1.2cqw + 40px)';JUEGO.appendChild(btn);
 const cartel=tx=>{x.fillStyle='#000';x.fillRect(0,0,W,H);x.textAlign='center';x.font='8px Silkscreen';x.fillStyle='#4a5260';x.fillText(tx,W/2,H/2)};cartel('');

 /* ---------- recursos: cada plano pide lo que necesita con nec(); se dibuja una sola vez ---------- */
 const A={},nec=(k,fn)=>A[k]||(A[k]=fn());
 const ARTE={cap:n=>SOB(capArte2(cap,n,undefined,'base')),pir:n=>SOB(ENE_PIR(n)),pirN:n=>SOB(pirSin(n)),ojo:n=>SOB(ENE_OJO(n)),triA:n=>artTrip2(tA,n),triB:n=>artTrip2(tB,n),
  /* piratas de la cantina con la jarra en la mano (baja) o brindando (alza); Ojo Rojo, igual, y además de espaldas */
  pirBaja:n=>SOB([...pirSin(n),...JAR(9,26)]),
  pirAlza:n=>SOB([...sinBrazo(pirSin(n)),...BRAZO_ALZA(P_CAM,P_PIEL)]),
  ojoBaja:n=>SOB([...ENE_OJO(n),...JARO(18,52)]),
  ojoAlza:n=>SOB([...sinBrazo(ENE_OJO(n)),['p',[18.4,30,25.6,30,22.4,16,16,17.2],'#8a2030'],...JARO(15.2,6.4),['e',19.2,16,3,3,P_PIEL]]),
  ojoEsp:n=>{const O=ENE_OJO(n).filter(p=>!(p[p.length-1]&&p[p.length-1].glow)),es=k=>p=>(p[p.length-1]||{}).k===k;
   /* de espaldas: el abrigo y la nuca tapan el frente, y el tricornio vuelve encima */
   return SOB([...O.filter(p=>!es('tricornio')(p)),['p',[20.8,27,46.6,27,47.6,48,20,48],'#241a26'],['p',[18.4,47,48.6,47,53,65,14,65],'#241a26'],['r',20,44.4,27.6,3.8,BELT],['e',34.8,18.6,7.8,8.6,'#2a1a20'],
   ...DT([['l',34,28,34,62,.6,'#140c10',.2],['l',26,28,23,62,.6,'#3a2a30',.8]]),...O.filter(es('tricornio')),...JARO(18,52)])},
  /* el capitán con el brazo tendido hacia la carta */
  capCoge:n=>SOB([...sinPieza(capArte2(cap,n,undefined,'base'),'brazoAtras','pistola','manoAtras'),
   ['p',[20.8,14.6,24,15,34.2,16.4,34.2,19.4,22.4,18.8],MANGA],['r',33.2,16.2,1,3.4,AU,{t:.8}],['e',35.4,17.9,1.6,1.5,PIEL]]),
  /* la cara, para el primer plano */
  capCara:n=>SOB(capArte2(cap,n,undefined,'base')),
  /* el guardia lleva un farol en la mano izquierda */
  guardia:n=>[...SOB(ENE_PIR(n)),['l',11,28.2,11,30.2,.6,'#5a4a3a'],['r',9.3,30,3.6,4.6,'#3a3030'],['r',10,30.8,2.2,3,'#ffd34d',{glow:1}]]};
 /* los dibujos nuevos llevan las piezas con nombre: se quitan por nombre, no por coordenadas. El color de la manga y de la
    piel del capitán salen de su mapa de color */
 const mC=mapaCap(cap),MANGA=mC[K_ABR2]||K_ABR2,PIEL=mC[K_PIEL]||K_PIEL;
 const pirSin=n=>ENE_PIR(n).filter(p=>(p[p.length-1]||{}).k!=='arma');
 const sinBrazo=Q=>sinPieza(Q,'brazoDelante');
 /* el brazo de delante levantado con la jarra, para el brindis */
 const BRAZO_ALZA=(manga,piel)=>[['p',[9.2,15,12.8,15,11.2,8,8,8.6],manga],...JAR(7.6,3.2),['e',9.6,8,1.5,1.5,piel]];

 const JAR=(X,Y)=>[['r',X,Y,3.8,4.4,'#b8a880'],['r',X-1,Y+1,1.2,2.4,'#8a7858'],['r',X,Y,3.8,.9,'#f4ecd8',{n:1,t:1}]];
 const JARO=(X,Y)=>[['r',X,Y,8,9.4,'#b8a880'],['r',X-2.4,Y+2,2.6,5,'#8a7858'],['r',X,Y,8,1.8,'#f4ecd8',{n:1,t:1}],['r',X,Y+6.4,8,.8,'#8a7858',{n:1,t:.3}]];
 const DIM={capCoge:[40,CH2,FIG2[2]],cap:FIG2,pirBaja:FIG2,pirAlza:FIG2,ojoBaja:FIG2_OJO,ojoAlza:FIG2_OJO,ojoEsp:FIG2_OJO,pir:FIG2,pirN:FIG2,guardia:FIG2,ojo:FIG2_OJO,triA:FIG2,triB:FIG2};
 /* variantes de pirata para que la tripulación de Ojo Rojo no sea un solo hombre repetido: pañuelo, chaleco, piel, barba y pantalón */
 const VAR=[null,{'#c8324e':'#2a6a8a','#a8283e':'#1e4e6a','#7a5034':'#4a4a5a'},{'#c8324e':'#3a7a4a','#a8283e':'#2a5a36','#d49a6a':'#a8704a','#3a2418':'#1a1210','#7a5034':'#6a3a2a'},{'#c8324e':'#c8a040','#a8283e':'#a07a2a','#3a2418':'#8a8a90','#3a2c44':'#4a3a2a'},
  {'#c8324e':'#6a3a7a','#a8283e':'#4e2a5c','#d49a6a':'#e0b088','#7a5034':'#2a3a4a','#3a2418':'#6a3a1c'},{'#c8324e':'#8a8a94','#a8283e':'#6a6a74','#d49a6a':'#8a5a3a','#7a5034':'#7a2a2a','#3a2c44':'#2a2a30'}];
 const pirV=(pose,k,v)=>nec(pose+'#'+v+'@'+k,()=>{const m=VAR[v%VAR.length],base=n=>{let Q=pirSin(n);if(v%3===2)Q=sinPieza(Q,'barba');if(pose==='pirAlza')Q=[...sinBrazo(Q),...BRAZO_ALZA(P_CAM,P_PIEL)];else Q=[...Q,...JAR(9,26)];return SOB(m?RE(Q,m):Q)};
  return[0,1].map(i=>figura(base(i),FIG2[0],FIG2[1],k,FIG2[2]))});
 /* fg('cap',2.8) → los dos fotogramas de andar del capitán a esa escala */
 const fg=(n,k)=>nec(n+'@'+k,()=>[0,1].map(i=>figura(ARTE[n](i),DIM[n][0],DIM[n][1],k,DIM[n][2])));

 /* ---------- utilidades de imagen ---------- */
 const est=Array.from({length:300},()=>({x:Math.random()*FW,y:Math.random()*FH,z:.3+Math.random()*1.4,p:Math.random()*9}));
 const estrellas=(t,v,x0=0,y0=0,w=FW,h=FH,n=300)=>{for(let i=0;i<n;i++){const s=est[i],X=x0+((s.x-t*v*s.z)%w+w)%w,Y=y0+s.y%h,tw=Math.sin(t*1.7+s.p)>.93;f.fillStyle=s.z>1.3||tw?'#dfe4f3':s.z>.8?'#6a76a0':'#2e3452';const d=s.z>1.45?.67:.34;f.fillRect(sn(X),sn(Y),d,d)}};
 /* penumbra: oscurece todo menos donde hay luces, y suma el color de las que lo tengan. luces: {x,y,r,f (cuánto aclara),col,a} */
 function luz(osc,luces){if(opc.sinLuz)return;l.clearRect(0,0,FW,FH);l.globalCompositeOperation='source-over';l.fillStyle=`rgba(4,5,10,${osc})`;l.fillRect(0,0,FW,FH);l.globalCompositeOperation='destination-out';
  for(const q of luces){if(!(q.r>0)||q.f===0)continue;const g=l.createRadialGradient(q.x,q.y,0,q.x,q.y,q.r);g.addColorStop(0,`rgba(0,0,0,${q.f??1})`);g.addColorStop(1,'rgba(0,0,0,0)');l.fillStyle=g;l.fillRect(q.x-q.r,q.y-q.r,q.r*2,q.r*2)}
  l.globalCompositeOperation='source-over';f.drawImage(L,0,0);f.save();f.globalCompositeOperation='lighter';
  for(const q of luces)if(q.col&&q.r>0){const g=f.createRadialGradient(q.x,q.y,0,q.x,q.y,q.r*.8);g.addColorStop(0,q.col);g.addColorStop(1,'rgba(0,0,0,0)');f.globalAlpha=q.a??.35;f.fillStyle=g;f.fillRect(q.x-q.r,q.y-q.r,q.r*2,q.r*2)}f.restore()}
 const cono=(ox,oy,a,ab,Lg,col)=>{f.fillStyle=col;f.beginPath();f.moveTo(ox,oy);f.lineTo(ox+Math.cos(a-ab)*Lg,oy+Math.sin(a-ab)*Lg);f.lineTo(ox+Math.cos(a+ab)*Lg,oy+Math.sin(a+ab)*Lg);f.fill()};
 const suma=fn=>{f.save();f.globalCompositeOperation='lighter';fn();f.restore()};
 const halo=(X,Y,r,col,a=1)=>{if(!(r>0))return;const g=f.createRadialGradient(X,Y,0,X,Y,r);g.addColorStop(0,col);g.addColorStop(1,'rgba(0,0,0,0)');f.globalAlpha=a;f.fillStyle=g;f.fillRect(X-r,Y-r,r*2,r*2);f.globalAlpha=1};
 const paso=(t,v)=>(t*v|0)%2;let pasoT=0,MUDO=0;const pasos=(t,cada,vol)=>{if(!MUDO&&t-pasoT>cada||t<pasoT){pasoT=t;if(AC&&BUS&&OPC.sonido)PASO.metal(BUS.sfx,AC.currentTime+.01,vol)}};
 const alarma={on:0,ult:-9};const sonarAlarma=t=>{if(alarma.on&&(t-alarma.ult>1.1||t<alarma.ult)){alarma.ult=t;sfx('alarma')}};
 const luzAlarma=(t,cx,cy,k=1)=>{const a=t*3.2;cono(cx,cy,a,.35,800,`rgba(255,40,30,${.12*k})`);cono(cx,cy,a+Math.PI,.35,800,`rgba(255,40,30,${.07*k})`);f.fillStyle=`rgba(255,30,30,${(.05+Math.max(0,Math.sin(t*6.4))*.1)*k})`;f.fillRect(0,0,FW,FH)};
 /* motas de polvo que flotan en la luz */
 const polvo=Array.from({length:70},(_,i)=>({x:h2(i,1)*FW,y:h2(i,2)*FH,v:.5+h2(i,3),p:h2(i,4)*9}));
 const motas=(t,col='255,230,190',n=70,a=.5)=>{for(let i=0;i<n;i++){const p=polvo[i],X=((p.x+t*4*p.v+Math.sin(t*.6+p.p)*6)%FW+FW)%FW,Y=((p.y-t*2.4*p.v)%FH+FH)%FH,b=.5+.5*Math.sin(t*1.3+p.p);f.fillStyle=`rgba(${col},${a*b*p.v*.6})`;f.fillRect(sn(X),sn(Y),p.v>1.2?.67:.34,p.v>1.2?.67:.34)}};
 let sacude=0;const disp={on:0},comp={on:0};

 /* gira un dibujo 90° exactos (a la derecha) sin dejarle márgenes */
 const gira90=(im,izq)=>{const[c2,g]=cv2(im.height,im.width);if(izq){g.translate(0,im.width);g.rotate(-Math.PI/2)}else{g.translate(im.height,0);g.rotate(Math.PI/2)}g.drawImage(im,0,0);return c2};

 /* ================= planos ================= */
 const PLANOS=[];

 /* P01 · cartón de título: un punto cian que late dos veces */
 PLANOS[0]={n:'P01 · Cartón de título',dur:4.6,musica:0,ton:[[.7,()=>motivo(.03)],[1.6,()=>motivo(.05)]],
  dib(t){f.fillStyle='#000';f.fillRect(0,0,FW,FH);const cx=FW/2,cy=92,lat=Math.max(0,Math.sin((t-.5)*3.5))*(t>.5&&t<2.3?1:0),vivo=t<4.1?1:1-(t-4.1)/.4,ap=ease(t/.5);
   suma(()=>{halo(cx,cy,24+lat*34,`rgba(92,225,255,${(.3+lat*.6)*vivo*ap})`);halo(cx,cy,90+lat*60,`rgba(40,120,160,${.16*vivo*ap*(.4+lat)})`);
    f.fillStyle=`rgba(160,240,255,${.5*lat*vivo})`;f.fillRect(cx-30*lat,cy-.17,60*lat,.34);f.fillRect(cx-.17,cy-16*lat,.34,32*lat)});
   f.fillStyle=`rgba(225,250,255,${vivo*ap})`;f.fillRect(cx-.67,cy-.67,1.34,1.34);
   motas(t,'120,220,255',30,.35*vivo);
   const a=ease((t-1.4)/.7)*(1-ease((t-3.4)/.6));f.globalAlpha=a;f.textAlign='center';f.font='7px Silkscreen';f.fillStyle='#6cc8dc';f.fillText('P R Ó L O G O',cx,148);
   f.fillStyle='#2a5a6a';f.fillRect(cx-70,154,140,.34);f.font='26px "Jersey 10"';f.fillStyle='#e8eef2';f.fillText('La huida de Puerto Garfio',cx,178);f.globalAlpha=1}};

 /* P02 · Puerto Garfio desde fuera: travelling lateral; una patrulla tapa la cámara */
 PLANOS[1]={n:'P02 · Puerto Garfio',dur:8.4,voz:['narr1',.6,'voz'],musica:1,son:[[4.7,'caza']],
  pre(){nec('garfio',D.garfio);nec('bgEsp',()=>fondo('espacio'));nec('cazP',()=>gira90(raster(Math.ceil(36*.5)+1,Math.ceil(33*.5)+1,SC(CAZA(),.5)),1));
   nec('cazG',()=>gira90(tinte(raster(36*6,33*6,SCN(CAZA('#3a7a72',1),6)),'#06060b',.62),1));
   nec('rocas',()=>Array.from({length:14},(_,i)=>({x:h2(i,31)*900,y:h2(i,32)*FH,r:1+h2(i,33)*3.4,v:9+h2(i,34)*26})))},
  dib(t){const d=A.garfio,pan=t*7,gx=-10-pan;f.drawImage(A.bgEsp,pan*.25,40,FW,FH,0,0,FW,FH);estrellas(t,2.2);
   /* focos que barren el vacío, por detrás de la roca */
   suma(()=>d.focos.forEach(([X,Y],i)=>{const a=Math.sin(t*.5+i*1.7)*.7-1.57+(i?.5:-.5);cono(gx+X,Y,a,.1,460,'rgba(255,236,170,.07)');cono(gx+X,Y,a,.035,460,'rgba(255,240,190,.1)')}));
   f.drawImage(d.im,gx,0);
   suma(()=>{halo(gx+d.hangar[0],d.hangar[1],60+Math.sin(t*2)*3,'rgba(255,150,60,.3)');d.focos.forEach(([X,Y])=>halo(gx+X,Y,9,'rgba(255,240,190,.7)'));if((t*1.6|0)%2)halo(gx+d.baliza[0],d.baliza[1],12,'rgba(255,60,60,.9)')});
   if((t*1.6|0)%2){f.fillStyle='#ff5a5a';f.fillRect(gx+d.baliza[0]-.67,d.baliza[1]-.67,1.34,1.34)}
   /* lanzaderas que van y vienen de la boca del hangar, y la patrulla lejana */
   for(let i=0;i<3;i++){const q2=((t*.05+i*.37)%1),X=gx+d.hangar[0]+(i%2?1:-1)*q2*260,Y=d.hangar[1]+18+q2*(40+i*14);f.fillStyle=i%2?'#ffd99a':'#9fd8ff';f.fillRect(sn(X),sn(Y),.67,.67);f.fillStyle='rgba(255,180,90,.5)';f.fillRect(sn(X-(i%2?2:-2)),sn(Y),.67,.34)}
   const px=-30+t*46,py=238+Math.sin(t)*3;f.drawImage(A.cazP,sn(px),sn(py));f.fillStyle='rgba(127,216,255,.8)';f.fillRect(sn(px-4),sn(py+8),4,.67);
   /* piedras sueltas en primer término */
   for(const r of A.rocas){const X=((r.x-t*r.v)%900+900)%900-130;f.fillStyle='#0b0a10';f.beginPath();f.ellipse(sn(X),sn(r.y),r.r,r.r*.7,0,0,6.283);f.fill()}
   /* la patrulla que cruza pegada a la cámara */
   const k=(t-4.7)/1.1;if(k>0&&k<1){const X=-320+k*1200,Y=40+k*26;f.drawImage(A.cazG,sn(X),sn(Y));suma(()=>{f.fillStyle='rgba(127,216,255,.5)';f.fillRect(X-90,Y+52,96,9);f.fillRect(X-90,Y+122,96,9);halo(X,Y+56,30,'rgba(127,216,255,.6)');halo(X,Y+126,30,'rgba(127,216,255,.6)')})}
   luz(.3,[{x:gx+d.hangar[0],y:130,r:340},{x:FW/2,y:FH/2,r:440,f:.55}])}};

 /* P04 · el hangar, en picado: tu carguero amarrado y la tripulación esperando en la escotilla */
 PLANOS[3]={n:'P04 · El hangar',dur:8.8,voz:['narr2',.5,'voz'],musica:1,son:[[3.2,'golpeB']],
  pre(){const NV=P.nave||{},sh=SHIPS.find(q2=>q2.id===NV.id)||SHIPS[0],[w,h]=tamNave(sh),kk=276/h;
   const nave=gira90(raster(Math.ceil(w*kk),Math.ceil(h*kk),SCN(shipP(NV.up||{canon:1,torretas:0,motor:1,escudo:0,blindaje:0,garfio:0},sh,NV.salas),kk))),caza=gira90(raster(36*2.1|0,33*2.1|0,SCN(CAZA(),2.1)));
   const d=nec('hangar',()=>D.hangar(nave,caza));fg('pirN',d.k);nec('tripH',()=>[fg('triA',d.k)[0],fg('triB',d.k)[0]].map(F2=>figTinte(F2,'#06070c',.5)));
   nec('cajaH',()=>{const[c2,g]=cv2(12,12);g.drawImage(raster(12,12,U.caja(6,11,10,.85)),-1,-1);return c2})},
  dib(t){const d=A.hangar,cam=ease((t-5.4)/3.2),P2=fg('pirN',d.k);
   /* el vacío al otro lado del campo de fuerza */
   f.fillStyle='#04050b';f.fillRect(d.xB-2,0,FW-d.xB+2,FH);estrellas(t,1.4,d.xB,0,FW-d.xB,FH,60);f.drawImage(d.im,0,0);
   suma(()=>{const g2=f.createLinearGradient(d.xB-14,0,d.xB+10,0);g2.addColorStop(0,'rgba(92,225,255,0)');g2.addColorStop(.6,`rgba(92,225,255,${.2+.06*Math.sin(t*9)})`);g2.addColorStop(1,'rgba(92,225,255,0)');f.fillStyle=g2;f.fillRect(d.xB-14,d.yW,24,FH);
    for(let i=0;i<6;i++){const Y=((t*40+i*53)%240)+d.yW;f.fillStyle='rgba(180,245,255,.5)';f.fillRect(d.xB-1,Y,.67,5)}});
   /* la tripulación, agachada tras las cajas de la escotilla */
   d.trip.forEach(([X,Y],i)=>pisa(f,A.tripH[i],X,Y,{fl:i,dy:4,rec:Y,so:.3}));
   /* piratas cargando cajas, a lo suyo */
   for(let i=0;i<4;i++){const q2=((t*.052+i*.26+.05)%1),X=-30+q2*660,Y=d.carril[i%2],dr=i===3?-1:1,XX=dr>0?X:FW-X-40;if(XX>d.xB-30)continue;pisa(f,P2[paso(t+i*.3,4.2)],XX,Y,{fl:dr<0});f.drawImage(A.cajaH,sn(XX+dr*5-5),sn(Y-15))}
   /* los puentes grúa, por encima de todo; se abren un poco al acercarse la cámara */
   f.drawImage(d.fg,0,0,300,FH,-cam*8,0,300,FH);f.drawImage(d.fg,300,0,340,FH,300+cam*8,0,340,FH);
   suma(()=>d.focos.forEach(([X,Y],i)=>{const XX=X+(i?1:-1)*cam*8;halo(XX,Y,90,'rgba(255,200,120,.16)');halo(XX,Y,14+Math.sin(t*7+i)*1,'rgba(255,230,170,.7)')}));
   motas(t,'200,220,255',40,.35);
   luz(.4,[{x:300,y:150,r:230,f:.7},{x:176,y:150,r:150,f:.85},{x:440,y:150,r:150,f:.85},{x:d.xB+20,y:150,r:170,col:'rgba(120,160,255,.3)',f:.6},{x:311,y:22,r:90,f:.6},{x:d.escotilla[0],y:d.escotilla[1]+4,r:34+cam*44,f:.5+cam*.4}])}};

 /* P12 · Ojo Rojo por el intercomunicador */
 PLANOS[11]={n:'P12 · El intercomunicador',dur:5,voz:['ojo',.2,'ojo'],musica:2,son:[[3.9,'golpeM'],[4,'ruidoTV']],
  pre(){nec('intercom',D.intercom);fg('ojo',4.6)},
  dib(t){const d=A.intercom,[px,py,pw,ph]=d.pant,gT=t-3.9,O=fg('ojo',4.6)[0],sx=(Math.random()-.5)*(gT>0&&gT<.3?9:1.4),sy=(Math.random()-.5)*1.4;
   f.drawImage(d.im,sn(sx*.4),sn(sy*.4));f.save();f.beginPath();f.rect(px,py,pw,ph);f.clip();f.fillStyle='#1a0608';f.fillRect(px,py,pw,ph);
   if(gT<.12){const z=gT>0?1+gT*5:1+Math.sin(t*2.3)*.015;f.save();f.translate(px+pw/2+sx,py+ph/2+14+sy+Math.sin(t*14)*1.2);f.scale(z,z);f.drawImage(O.im,-(1+34.8*4.6),-(1+19*4.6));f.restore();
    f.fillStyle='rgba(255,50,50,.22)';f.fillRect(px,py,pw,ph);
    /* desgarros de la señal */
    for(let i=0;i<3;i++)if(Math.sin(t*(7+i*3.1)+i)>.82){const Y=py+((t*37*(i+1))%ph),hh=3+i*2;f.drawImage(F,px,Y,pw,hh,px+(i%2?7:-7),Y,pw,hh)}}
   else for(let i=0;i<1100;i++){const v=Math.random()*210|0;f.fillStyle=`rgb(${v},${v*.9|0},${v*.9|0})`;f.fillRect(px+Math.random()*pw,py+Math.random()*ph,2+Math.random()*5,.67)}
   for(let y=py;y<py+ph;y+=2){f.fillStyle='rgba(0,0,0,.24)';f.fillRect(px,y,pw,.67)}const by=py+((t*46)%(ph+30))-30;f.fillStyle='rgba(255,255,255,.06)';f.fillRect(px,by,pw,22);
   const vg=f.createRadialGradient(px+pw/2,py+ph/2,ph*.3,px+pw/2,py+ph/2,pw*.62);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.6)');f.fillStyle=vg;f.fillRect(px,py,pw,ph);f.restore();
   suma(()=>halo(px+pw/2,py+ph/2,250,`rgba(255,60,50,${.16+.05*Math.sin(t*20)})`));
   luzAlarma(t+3,FW/2,-10);luz(.44,[{x:320,y:118,r:260,col:'rgba(255,70,60,.4)',a:.3},{x:320,y:130,r:360,f:.7}])}};

 /* P13 · la huida por el pasillo */
 PLANOS[12]={n:'P13 · La huida',dur:13,voz:[['trip1_'+vozT(tA)+'_'+(fem?'f':'m'),.4,'tripA'],['guardia2_'+(fem?'f':'m'),4.8,'guardia'],['trip2_'+vozT(tB),8.6,'tripB']],musica:3,
  pre(){const d=nec('pasillo',D.pasillo);for(const n of['cap','triA','triB','pir'])fg(n,d.k);
   nec('marco13',()=>{const[c2,g]=cv2(120,FH);g.drawImage(raster(120,FH,[['r',20,56,22,172,GM2,{rr:0}],['r',20,50,96,16,GM2,{rr:0}],['r',42,66,74,162,'#0a0a10',{rr:0}],['r',42,66,74,40,'#3c4150',{rr:0}],['r',60,54,22,8,'#ff3a3a',{glow:1}],
     ...DT([...rep(9,i=>['p',[22,60+i*19,40,70+i*19,40,78+i*19,22,68+i*19],'#c9a227',.85]),...rep(6,i=>['p',[44+i*13,92,52+i*13,92,46+i*13,104,38+i*13,104],'#c9a227',.85]),['r',20,50,96,1,'#7a7d86',1],['r',42,105,74,1.4,'#14161c',0]])]),-1,-1);return c2})},
  dib(t){const d=A.pasillo,ys=d.suelo,C=fg('cap',d.k),TA=fg('triA',d.k),TB=fg('triB',d.k),PI=fg('pir',d.k);
   const fin=cl((t-10.2)/2.4),u=Math.max(0,t-10.2),uf=Math.min(u,2.4),camX=Math.min(t,10.2)*210+210*uf-210*uf*uf/4.8,cam=((camX%1280)+1280)%1280,corre=fin<1;
   f.drawImage(d.im,-cam,0);f.drawImage(d.im,-cam+1280,0);
   const fr=corre?paso(t,9):0,px=280+fin*90;
   /* la compuerta del fondo, con el segundo tripulante esperando junto a ella */
   if(t>9.4){const dx=FW+40-ease((t-9.4)/3.2)*190;f.drawImage(A.marco13,sn(dx),0);pisa(f,TB[paso(t,3)],dx-10,ys-2,{fl:1})}
   /* los guardias, detrás: primero tres, luego cinco */
   if(t>3.6){const k=cl((t-3.6)/1.5);for(let g=4;g>=0;g--){if(g>2&&t<7)continue;pisa(f,PI[(fr+g)%2],-96-g*40+k*190+Math.sin(t*2.3+g)*9-fin*60,ys+(g%2)*5-2)}
    /* disparos que rebotan en las paredes */
    const sd=Math.sin(t*9.1)>.84&&corre;if(sd){const y=ys-70+Math.sin(t*40)*26,xe=380+((t*977)%220),ye=100+((t*613)%90);suma(()=>{f.strokeStyle='rgba(255,220,110,.9)';f.lineWidth=1.34;f.beginPath();f.moveTo(110,y);f.lineTo(xe,ye);f.stroke();halo(xe,ye,16,'rgba(255,230,150,.9)');halo(110,y,22,'rgba(255,200,100,.6)');
      for(let i=0;i<5;i++){f.fillStyle='#ffe9a8';f.fillRect(xe+Math.cos(i*1.3+t)*7,ye+Math.sin(i*1.3+t)*7,.67,.67)}});if(!disp.on){disp.on=1;sfx('pistola');sacude=.12}}else disp.on=0}
   /* la estela de la carta */
   suma(()=>{for(let i=1;i<10;i++){f.fillStyle=`rgba(92,225,255,${.2*(1-i/10)*(corre?1:.3)})`;f.fillRect(px-4-i*13,ys-56+Math.sin(t*14-i*.7)*3,13,5)}halo(px+4,ys-54,22,'rgba(92,225,255,.5)')});
   /* el primer tripulante sale de una puerta lateral y se pone a su lado */
   if(t>.25){const e=ease((t-.25)/.7);pisa(f,TA[fr],px+92,ys-7+e*5,{al:e})}
   pisa(f,C[fr],px,ys);if(corre)pasos(t,.18,.8);
   luzAlarma(t,FW/2,-10);luz(.5,[{x:px+50,y:ys-50,r:170,f:.9},{x:px,y:ys-56,r:70,col:'rgba(92,225,255,.6)',a:.5},{x:160,y:60,r:70,col:'rgba(255,60,60,.4)',f:.4},{x:480,y:60,r:70,col:'rgba(255,60,60,.4)',f:.4}])}};

 /* P14 · la compuerta: pasan por debajo en el último instante */
 PLANOS[13]={n:'P14 · La compuerta',dur:4.4,musica:3,mudo:[1.15,9],son:[[1.12,'explosion'],[2,'golpeB'],[2.5,'golpeB'],[2.9,'golpeB'],[3.4,'golpeB']],ton:[[1.12,()=>golpe(.3)]],
  pre(){const d=nec('compuerta',D.compuerta);for(const n of['cap','triA','triB'])fg(n,d.k);nec('pirRojo',()=>fg('pir',2.6).map(F2=>figTinte(F2,'#30060a',.7)))},
  dib(t){const d=A.compuerta,Hh=d.yS-d.y0,pc=t<.9?t/.9*.5:lerp(.5,1,cl((t-.9)/.22)**2),hy=d.y0-Hh*(1-pc);
   /* al otro lado: el pasillo en rojo y los guardias que llegan */
   const g2=f.createLinearGradient(0,d.y0,0,d.yS);g2.addColorStop(0,'#2a0608');g2.addColorStop(1,'#5a1012');f.fillStyle=g2;f.fillRect(d.x0,d.y0,d.x1-d.x0,Hh);
   f.strokeStyle='rgba(255,90,80,.2)';f.lineWidth=.67;for(let i=0;i<7;i++){f.beginPath();f.moveTo(d.x0+i*56,d.yS);f.lineTo(290+i*10,d.y0+90);f.stroke()}f.fillStyle='#16060a';f.fillRect(288,d.y0+40,64,56);
   if(pc<1)for(let g=0;g<3;g++)pisa(f,A.pirRojo[paso(t+g*.2,9)],236+g*74+t*18,d.yS+2,{so:.3});
   f.save();f.beginPath();f.rect(d.x0,d.y0,d.x1-d.x0,Hh);f.clip();f.drawImage(d.hoja,d.x0,sn(hy));
   /* abolladuras de los golpes */
   for(const[td,X,Y]of[[2,260,110],[2.5,380,90],[2.9,300,150],[3.4,410,140]])if(t>td){const k=cl((t-td)/.25);f.fillStyle='rgba(8,8,14,.5)';f.beginPath();f.ellipse(X,Y,11,9,0,0,6.283);f.fill();f.fillStyle='rgba(150,160,180,.25)';f.beginPath();f.ellipse(X-2,Y-2,5,4,0,0,6.283);f.fill();if(k<1){f.fillStyle=`rgba(255,240,200,${.5*(1-k)})`;f.beginPath();f.ellipse(X,Y,16,12,0,0,6.283);f.fill();sacude=Math.max(sacude,.12*(1-k))}}
   f.restore();f.drawImage(d.im,0,0);
   /* los tres: se deslizan por debajo, se levantan y siguen corriendo */
   /* los tres: pasan agachados por debajo de la hoja, de uno en uno, y siguen corriendo */
   [['triA',0,214],['cap',.16,300],['triB',.32,386]].forEach(([n,d0,X0])=>{const k=(t-d0)/.8;if(k<=0)return;const X=X0+Math.min(k,1)*80+Math.max(0,k-1)*.8*330,Y=lerp(d.yS+3,d.suelo+6,ease(k)),ey=lerp(.6,1,ease((k-.75)/.4));if(X>FW+60)return;
    f.save();f.translate(0,Y);f.scale(1,ey);f.translate(0,-Y);pisa(f,fg(n,d.k)[paso(t,9)],X,Y,{so:0});f.restore();f.fillStyle='rgba(4,3,9,.4)';f.beginPath();f.ellipse(X,Y+.4,24,4,0,0,6.283);f.fill()});
   if(t>1.12&&!comp.on){comp.on=1;sacude=.5}
   if(t>1.12)for(let i=0;i<16;i++){const k=cl((t-1.12)/1.4);f.fillStyle=`rgba(180,170,160,${.4*(1-k)})`;f.beginPath();f.ellipse(160+i*21,d.yS+2-k*24*(1+(i%3)),10+k*16,5+k*7,0,0,6.283);f.fill()}
   luzAlarma(t,FW/2,-6,.8);luz(.5,[{x:320,y:120,r:300,f:.85},{x:320,y:130,r:pc<1?170:0,col:'rgba(255,50,40,.5)',a:.5,f:.5},{x:320,y:d.suelo,r:200,f:.5}])}};

 /* P15 · a contraluz, ante la puerta de la bodega */
 PLANOS[14]={n:'P15 · A contraluz',dur:5.4,voz:['cap2_'+cap,.9,'cap'],musica:3,ton:[[4.8,()=>golpe(.35)]],son:[[3.1,'click']],
  pre(){nec('bodega',D.bodega);nec('sil',()=>{const k=6.4,Q=SCN(SOB(capArte2(cap,0,undefined,'base')),k);return tinte(vContraluz(raster(Math.ceil(CW2*k),Math.ceil(CH2*k),Q),raster(Math.ceil(CW2*k),Math.ceil(CH2*k),Q,true),'#ffb35a'),'#05040a',.0)})},
  dib(t){const d=A.bodega,k=6.4,z=ease(t/5.4);f.drawImage(d.im,0,0);
   /* la luz naranja que se cuela por las juntas de la compuerta */
   suma(()=>{for(const[x1,y1,x2,y2]of d.rendijas)for(let i=0;i<7;i++){const u=(i+.5)/7,X=lerp(x1,x2,u),Y=lerp(y1,y2,u),iz=X<320?-1:1;cono(X,Y,iz>0?.25:Math.PI-.25,.12+.03*Math.sin(t*3+i),300,`rgba(255,150,60,${.035+.012*Math.sin(t*5+i*2)})`)}
    halo(320,130,330,'rgba(255,150,70,.6)');halo(320,150,170,'rgba(255,200,120,.45)');halo(320,12,120,`rgba(255,60,40,${.3+.2*Math.sin(t*6.4)})`)});
   motas(t,'255,190,120',70,.6);
   const S=A.sil,sx=FW/2-S.width/2,sy=FH+26-S.height+Math.round((1-ease(t/1.2))*8)-z*6;f.drawImage(S,sn(sx),sn(sy));
   /* la carta se apaga al guardarla en el abrigo; después, el arma se enciende */
   const ap=1-ease((t-.4)/1.4);if(ap>0)suma(()=>halo(sx+1+13*k,sy+17*k,60*ap+4,`rgba(92,225,255,${.85*ap})`));
   const ar=ease((t-3.1)/.3);if(ar>0)suma(()=>{halo(sx+1+35.6*k,sy+22.8*k,10+ar*8+Math.sin(t*9)*1.5,`rgba(92,225,255,${.9*ar})`);f.fillStyle=`rgba(210,250,255,${ar})`;f.fillRect(sx+1+35.1*k,sy+22.2*k,k*1.2,k*1.2)});
   f.drawImage(d.fg,0,0,320,FH,sn(-z*10),0,320,FH);f.drawImage(d.fg,320,0,320,FH,sn(320+z*10),0,320,FH);
   luzAlarma(t,FW/2,-10,.7);luz(.3,[{x:320,y:130,r:330,f:.9}])}};

 /* P05 · el pasillo: el guardia bosteza; el capitán aguanta la respiración tras las cajas */
 PLANOS[4]={n:'P05 · El pasillo',dur:9.6,voz:['guardia1',1,'guardia'],musica:1,
  pre(){const d=nec('pasillo',D.pasillo);fg('cap',d.k);fg('guardia',d.k);fg('pir',d.k);
   nec('cajasP05',()=>{const s=d.s,[c2,g]=cv2(150,110);g.drawImage(raster(150,110,[...U.caja(34,108,s,1),...U.caja(87,108,s,.84,'#8a6238'),...U.caja(88,69.4,s,.7,'#a0744a'),...U.barril(128,108,s,'#5e4028')]),-1,-1);return c2})},
  dib(t){const d=A.pasillo,cam=40,ys=d.suelo,C=fg('cap',d.k),G=fg('guardia',d.k);f.drawImage(d.im,-cam,0);
   /* el guardia: mira a la izquierda, levanta el farol, se da la vuelta y se va */
   const gira=t>5.6,gx=478+Math.max(0,t-6.1)*40,alza=ease((t-2.3)/.5)*(1-ease((t-4.6)/.6));
   /* el capitán: entra pegado a la pared, se agacha tras las cajas y sigue cuando el guardia se va */
   const quieto=t>2.6&&t<6.7,cx=t<2.6?-26+t*98:t<6.7?229:229+(t-6.7)*92,ag=ease((t-2.6)/.3)*(1-ease((t-6.5)/.3));
   pisa(f,C[quieto?0:paso(t,4.6)],cx,ys-2,{dy:ag*34,rec:ys-1,so:.42*(1-ag)});if(!quieto)pasos(t,.34,.5);
   f.drawImage(A.cajasP05,196,ys+3-108);
   if(gira)pisa(f,fg('pir',d.k)[paso(t,4.4)],gx,ys);else pisa(f,G[0],gx,ys,{fl:1});
   if(gira&&t>6.1)pasos(t+.17,.36,.3);
   const fx=gira?gx+26:gx+22,fy=ys-30-alza*10;
   luz(.74,[{x:fx,y:fy,r:104+alza*30+Math.sin(t*11)*2,col:'rgba(255,200,100,.7)',a:.5,f:gira?.6:1},{x:fx,y:ys+6,r:80+alza*22,f:.6},
    ...d.pilotos.map(([X,Y])=>({x:X-cam,y:Y,r:46,col:'rgba(255,50,50,.5)',a:.4,f:.5})),{x:120,y:150,r:150,f:.22},{x:cx,y:ys-60,r:quieto?30:44,f:.4}])}};

 /* P03 y P11 · la cantina. frio = todos quietos bajo la alarma */
 const kR=v=>Math.round(v*100)/100;
 const preCantina=()=>{const d=nec('cantina',D.cantina);d.gente.forEach((g,i)=>{pirV('pirBaja',kR(d.kY(g.y)),i);pirV('pirAlza',kR(d.kY(g.y)),i)});const kO=kR(d.kY(d.ojo.y)*.625);fg('ojoBaja',kO);fg('ojoAlza',kO);fg('ojoEsp',kO);
  nec('pirSomb',()=>[0,1].map(i=>figTinte(figura(SOB(pirSin(i)),FIG2[0],FIG2[1],6.2,FIG2[2]),'#06050a',.93)));
  nec('humo',()=>Array.from({length:10},(_,i)=>({x:h2(i,7)*FW,y:44+h2(i,8)*96,r:34+h2(i,9)*44,v:4+h2(i,10)*6,p:i})))};
 const TG=8.1;/* el golpe en la mesa, al acabar el brindis */
 function cantina(t,frio){const d=A.cantina,kO=kR(d.kY(d.ojo.y)*.625);f.drawImage(d.im,0,0);
  for(const[g,i]of d.gente.map((g,i)=>[g,i]).sort((a,b)=>a[0].y-b[0].y)){const k=kR(d.kY(g.y)),alza=frio?g.ph>2:(t>TG+.3&&t<TG+3.2)||Math.sin(t*1.7+g.ph*2.3)>.25;pisa(f,pirV(alza?'pirAlza':'pirBaja',k,i)[0],g.x,g.y,{fl:g.fl,sy:.26})}
  /* Ojo Rojo: de espaldas, se gira, brinda y da un golpe en la mesa */
  const o=d.ojo,giro=frio?1:cl((t-2.1)/.5),deEsp=giro<.5,golpeT=t-TG,alza=frio?t<.9:!deEsp&&(golpeT<0?Math.sin(t*2.2)>-.75:golpeT>.9);
  const O=fg(deEsp?'ojoEsp':alza?'ojoAlza':'ojoBaja',kO)[0];pisa(f,O,o.x,o.y,{fl:deEsp,sy:.26,ex:frio?1:Math.max(.12,Math.abs(Math.cos(giro*Math.PI)))});
  f.drawImage(d.mesa,0,golpeT>0&&golpeT<.12&&!frio?1:0);
  /* humo */
  for(const h of A.humo){const X=((h.x+t*h.v)%(FW+160))-80;f.globalAlpha=.045;f.fillStyle=frio?'#ffb0a0':'#e8d8c0';f.beginPath();f.ellipse(X,h.y+Math.sin(t*.4+h.p)*6,h.r,h.r*.36,0,0,6.283);f.fill()}f.globalAlpha=1;
  return{ex:o.x-.3*kO,ey:o.y-60.4*kO,ojoVisto:!deEsp,golpeT}}
 PLANOS[2]={n:'P03 · La cantina',dur:12.2,musica:1,pre:preCantina,son:[[TG+.02,'golpeM']],
  /* el jaleo de la taberna, el brindis de Ojo Rojo, el coro de los piratas y su carcajada, que se corta con el plano */
  voz:[['jaleo',0,'',{sub:0,cola:1,vol:.5,baja:0}],['jaleo',7.6,'',{sub:0,cola:1,vol:.5,baja:0}],['ojo_brindis',2.5,'ojoC',{vol:1.1}],
   ['coro_1',TG+.25,'coro',{vol:.9,baja:0}],['coro_2',TG+.38,'coro',{sub:0,vol:.8,baja:0}],['coro_3',TG+.5,'coro',{sub:0,vol:.8,baja:0}],['ojo_risa',TG+1.6,'',{sub:0,cola:1,vol:.9,baja:0}]],
  ton:[[.1,()=>{for(let i=0;i<9;i++)nota([196,247,294,330,392,330,294,247,294][i],.2+i*.4,.36,.04,'triangle')}]],
  dib(t){const d=A.cantina,{ex,ey,ojoVisto,golpeT}=cantina(t,0),k=ease(t/12);
   if(golpeT>0&&golpeT<.1)sacude=Math.max(sacude,.1);
   f.drawImage(d.fg,-k*14,k*4);
   /* la cámara entra entre dos piratas de espaldas, muy cerca */
   pisa(f,A.pirSomb[paso(t,2.6)],-12-k*40,FH+40,{so:0});pisa(f,A.pirSomb[paso(t+.4,2.6)],FW+16+k*40,FH+46,{so:0,fl:1});
   motas(t,'255,220,160',60,.5);
   luz(.2,[{x:320,y:150,r:400,f:.92},...d.luces.map(([X,Y,s],i)=>({x:X,y:Y,r:s*1.5+Math.sin(t*9+i*2)*2,col:'rgba(255,170,80,.75)',a:.5,f:0})),ojoVisto?{x:ex,y:ey,r:12+k*8+Math.sin(t*5)*1.5,col:'rgba(255,60,70,.95)',a:.9,f:0}:{x:0,y:0,r:0}])}};
 PLANOS[10]={n:'P11 · La cantina se calla',dur:3.2,musica:2,pre:preCantina,voz:[['jaleo',0,'',{sub:0,cola:1,vol:.45,baja:0,hasta:.45}]],
  dib(t){const d=A.cantina,{ex,ey}=cantina(t,1);f.drawImage(d.fg,-14,4);
   f.save();f.globalCompositeOperation='multiply';f.fillStyle='rgb(255,150,140)';f.fillRect(0,0,FW,FH);f.restore();
   luzAlarma(t+1,FW/2,6,1.3);
   luz(.46,[{x:320,y:140,r:330,f:.8},{x:ex,y:ey,r:26-Math.min(13,t*8),col:'rgba(255,40,50,1)',a:1,f:.6},{x:320,y:10,r:320,col:'rgba(255,40,30,.4)',a:.4,f:0}])}};

 /* P06 · la cerradura */
 PLANOS[5]={n:'P06 · La cerradura',dur:4.6,musica:1,son:[[2.2,'click'],[2.75,'puerta']],ton:[[3,()=>motivo(.08)]],
  pre(){const d=nec('cerradura',D.cerradura);nec('mano',()=>d.mano(sobC(MANGA,.78),sobC(PIEL,.78)))},
  dib(t){const d=A.cerradura,ab=ease((t-2.75)/1.5)*300,gl=.5+.5*Math.sin(t*3);
   /* lo que hay detrás de la hoja: la luz de la carta */
   const g=f.createLinearGradient(d.hoja-ab,0,d.hoja,0);g.addColorStop(0,'#d8fbff');g.addColorStop(.35,'#5ce1ff');g.addColorStop(1,'#0c3442');f.fillStyle='#0c3442';f.fillRect(0,0,FW,FH);f.fillStyle=g;f.fillRect(d.hoja-ab-2,0,ab+4,FH);
   if(ab>0)suma(()=>{for(let i=0;i<9;i++){const a=3.14+(i-4)*.16+Math.sin(t*.7+i)*.03;cono(d.hoja+30,FH/2+(i-4)*8,a,.035,700,`rgba(160,240,255,${.05+gl*.02})`)}});
   /* la hoja se desliza; el marco (x>=506) se queda */
   f.drawImage(d.im,0,0,d.hoja-14,FH,-ab,0,d.hoja-14,FH);f.drawImage(d.im,d.hoja-14,0,FW-d.hoja+14,FH,d.hoja-14,0,FW-d.hoja+14,FH);
   /* la mano: tantea con la ganzúa, gira, clic, y se retira */
   if(t<3.1){const tan=t<2.2,j=tan?Math.sin(t*21)*1.1+Math.sin(t*7.3)*.8:0,r=ease((t-2.25)/.55),en=1-ease(t/.5);
    f.drawImage(A.mano,sn(d.ojo[0]-4+j*.6+r*110+en*70-ab*.2),sn(d.ojo[1]-6+Math.abs(j)*.5+r*90+en*60))}
   if(t>2.2&&t<2.5)suma(()=>halo(d.ojo[0],d.ojo[1],30*(1-(t-2.2)/.3),'rgba(255,240,200,.8)',.7));
   luz(.42,[{x:300,y:120,r:300,f:.95},{x:d.hoja-ab*.5,y:FH/2,r:ab*1.6,col:'rgba(92,225,255,.75)',a:.6,f:ab>0?1:0}])}};

 /* P07 · el camarote: travelling que acompaña al capitán hasta el pedestal */
 const llamas=(t,vs,cam,r=7)=>suma(()=>vs.forEach(([X,Y],i)=>halo(X-cam,Y,r+Math.sin(t*13+i*2.1)*1.2+Math.sin(t*5.3+i)*.8,'rgba(255,190,90,.55)',.8)));
 PLANOS[6]={n:'P07 · El camarote',dur:8.6,musica:1,ton:[[1.5,()=>motivo(.04)],[4.4,()=>motivo(.06)],[7,()=>motivo(.08)]],
  pre(){const d=nec('camarote',D.camarote);fg('cap',d.k)},
  dib(t){const d=A.camarote,C=fg('cap',d.k),cx=Math.min(d.xPara,44+t*78),parado=cx>=d.xPara,cam=cl(cx-250,0,d.ancho-FW),gl=.5+Math.sin(t*4)*.5;
   f.drawImage(d.im,-cam,0);
   f.save();f.beginPath();f.arc(d.ojo[0]-cam,d.ojo[1],d.ojo[2],0,6.283);f.clip();estrellas(t,2.4,d.ojo[0]-cam-20,d.ojo[1]-20,40,40,70);f.restore();
   llamas(t,[d.vela,...d.velas],cam);
   const gy=d.carta[1]+Math.sin(t*1.5)*1.4;suma(()=>halo(d.carta[0]-cam,gy,34+gl*4,'rgba(92,225,255,.5)',.8));gema(f,d.carta[0]-cam,gy,7.5,t*.8,{});
   pisa(f,C[parado?0:paso(t,3.7)],cx-cam,d.suelo);if(!parado)pasos(t,.27,.45);
   motas(t,'200,240,255',40,.4);
   luz(.5,[{x:d.vela[0]-cam,y:d.vela[1],r:96,col:'rgba(255,190,90,.6)',a:.45},{x:430-cam,y:84,r:90,col:'rgba(255,200,120,.5)',a:.35,f:.8},{x:d.carta[0]-cam,y:gy,r:150+gl*12,col:'rgba(92,225,255,.65)',a:.55},{x:d.ojo[0]-cam,y:d.ojo[1],r:60,col:'rgba(120,140,255,.3)',f:.5},{x:cx-cam,y:d.suelo-50,r:54,f:.5},{x:20-cam,y:160,r:90,f:.6}])}};

 /* P08 · la Carta del Vacío: siete caras, una encendida en rojo */
 PLANOS[7]={n:'P08 · La Carta del Vacío',dur:8,voz:['narr3',.6,'voz'],musica:1,son:[[.1,'escudo']],
  dib(t){f.fillStyle='#04060a';f.fillRect(0,0,FW,FH);const cx=FW/2,cy=128+Math.sin(t*1.5)*3,gl=.5+Math.sin(t*3)*.5;
   /* al fondo, desenfocadas, las velas del camarote */
   suma(()=>{for(const[X,Y,r]of[[70,96,26],[112,84,18],[538,90,24],[584,104,18],[30,120,14]])halo(X+Math.sin(t*.3)*2,Y,r+Math.sin(t*9+X)*1.2,'rgba(255,170,80,.22)',1)});
   suma(()=>{for(let i=0;i<14;i++){const a=i/14*6.283+t*.2;cono(cx,cy,a,.06+.02*Math.sin(t+i),420,'rgba(92,225,255,.05)')}});
   luz(.5,[{x:cx,y:cy,r:200+gl*16,col:'rgba(92,225,255,.6)',a:.4}]);
   gema(f,cx,cy,64,t*.55,{mapa:ease((t-1)/2)});
   /* brasa roja dentro de su cara y destellos */
   suma(()=>{halo(cx+Math.cos(t*.55+.45)*30,cy+6,26+gl*6,'rgba(255,60,80,.4)',Math.max(0,Math.sin(t*.55+.45+1.57)));
    for(let i=0;i<3;i++){const ph=(t*.5+i*.37)%1,X=cx+Math.cos(i*2.4+t*.3)*40,Y=cy-50+i*40,a=Math.sin(ph*3.14);f.fillStyle=`rgba(255,255,255,${a*.9})`;f.fillRect(X-6*a,Y-.34,12*a,.67);f.fillRect(X-.34,Y-6*a,.67,12*a)}});
   for(let i=0;i<46;i++){const k=(t*.22+i/46)%1,a=i*2.4,X=cx+Math.cos(a)*(50+k*130),Y=cy+40-k*170+Math.sin(a)*20;f.fillStyle='#9ff0ff';f.globalAlpha=(1-k)*.8;f.fillRect(sn(X),sn(Y),i%4?.34:.67,i%4?.34:.67)}f.globalAlpha=1}};

 /* P09 · primer plano del capitán, iluminado desde abajo por la carta */
 PLANOS[8]={n:'P09 · El capitán',dur:3,voz:['cap1_'+cap,.6,'cap'],musica:1,
  pre(){nec('capCara',()=>{const k=13,im=raster(CW2*k,21*k,SCN(SOB(capArte2(cap,0,undefined,'base')),k)),[c2,g]=cv2(im.width,im.height);g.drawImage(im,0,0);
    /* luz cian desde abajo: tiñe la parte baja de cada forma */
    g.globalCompositeOperation='source-atop';const gr=g.createLinearGradient(0,40,0,im.height);gr.addColorStop(0,'rgba(8,10,20,.5)');gr.addColorStop(.55,'rgba(20,60,80,.35)');gr.addColorStop(1,'rgba(92,225,255,.5)');g.fillStyle=gr;g.fillRect(0,0,im.width,im.height);return c2})},
  dib(t){const k=13,z=ease(t/3)*6,X=FW/2-5-17.4*k,Y=14-z;f.fillStyle='#07060b';f.fillRect(0,0,FW,FH);
   suma(()=>{halo(90,70,60,'rgba(255,170,80,.16)',1);halo(560,90,50,'rgba(255,170,80,.14)',1);halo(FW/2,FH+60,300,'rgba(92,225,255,.3)',1)});
   f.drawImage(A.capCara,sn(X),sn(Y+Math.sin(t*1.3)*.8));
   /* la carta reflejada en los ojos */
   const gl=.6+.4*Math.sin(t*3);f.fillStyle=`rgba(150,240,255,${gl})`;for(const ux of[17.84,20]){f.fillRect(sn(X+1+ux*k-1.4),sn(Y+1+9*k+Math.sin(t*1.3)*.8),2.8,2.8)}
   luz(.5,[{x:FW/2+30,y:330,r:330+gl*14,col:'rgba(92,225,255,.7)',a:.5},{x:FW/2,y:120,r:190,f:.8}])}};

 /* P10 · coge la carta: la luz se va con ella, silencio, y salta la alarma */
 PLANOS[9]={n:'P10 · Coge la carta',dur:4.8,musica:2,mudo:[0,2.7],son:[[2.35,'click'],[2.7,'alarma']],
  pre(){const d=nec('pedestal',D.pedestal);fg('cap',d.k);fg('capCoge',d.k)},
  dib(t){const d=A.pedestal,cxC=250,k1=ease((t-.5)/.45),k2=ease((t-1.05)/.5),guarda=ease((t-1.3)/.4),coge=t>.35&&t<1.25,hund=t>2.35?4:0,rojo=t>2.7;
   f.drawImage(d.im,0,0);f.drawImage(d.tapa,d.xP-50,d.yTp-9+hund);
   if(guarda<1)llamas(t,d.velas,0,16);else llamas(t,d.velas,0,9);
   pisa(f,fg(coge?'capCoge':'cap',d.k)[0],cxC,d.suelo,{so:0});
   /* la carta: flota, baja a la mano y desaparece en el abrigo */
   const gx=lerp(lerp(d.carta[0],d.carta[0]-4,k1),cxC+26,k2),gy=lerp(lerp(d.carta[1]+Math.sin(t*1.5)*2,d.carta[1]+5,k1),d.suelo-150,k2),gr=18*(1-guarda*.7);
   if(guarda<1){suma(()=>halo(gx,gy,70*(1-guarda),'rgba(92,225,255,.5)',1));gema(f,gx,gy,gr,t*.8,{})}
   if(rojo){alarma.on=1;luzAlarma(t,FW/2,-10,1.2)}
   luz(lerp(.4,.9,guarda)-(rojo?.3:0),[{x:gx,y:gy,r:260*(1-guarda),col:'rgba(92,225,255,.6)',a:.5*(1-guarda)},{x:286,y:50,r:110,f:.5},{x:498,y:50,r:110,f:.5},{x:FW/2,y:0,r:rojo?340:0,col:'rgba(255,40,30,.45)',a:.5,f:.4}])}};

 /* ---------- otras películas (cine-a2.js, cine-a3.js…): se registran en CINE.PELIS y reciben estas herramientas ---------- */
 const K={f,F,A,nec,fg,pirV,luz,cono,suma,halo,estrellas,motas,paso,pasos,luzAlarma,alarma,gira90,llamas,gema,motivo,golpe,nota,cap,CAP,fem,tA,tB,TR0,TR1,vozT,MANGA,PIEL,ARTE,DIM,opc,sacudir:v=>{sacude=Math.max(sacude,v)}};
 const DEF=opc.peli&&CINE.PELIS&&CINE.PELIS[opc.peli]?CINE.PELIS[opc.peli](K):null;
 if(DEF){PLANOS.length=0;DEF.planos.forEach((p,i)=>PLANOS[i]=p)}

 /* ---------- textos y voces ---------- */
 const QUIEN={'':['',''],ojoC:['Ojo Rojo','#ff4d6d'],coro:['Los piratas','#c88a6a'],voz:['','#aab4be'],cap:[CAP.n,'#e0a040'],ojo:['Ojo Rojo · por el intercomunicador','#ff4d6d'],guardia:['Guardia pirata','#c88a6a'],tripA:[TR0.n,'#6cc8dc'],tripB:[TR1.n,'#6cc8dc']};
 const TEXTO={narr1:'Puerto Garfio. La guarida de Ojo Rojo, el pirata más temido del Cinturón de Kessa.',narr2:'Llevas meses siendo su contramaestre. Esta noche, por fin, te vas… y no piensas irte con las manos vacías.',
  narr3:'La Carta del Vacío. Un cristal que marca la ruta al tesoro del Leviatán.',guardia1:'Otra noche de guardia… y el jefe de juerga en la cantina.',ojo:'¿¡Quién anda en mi camarote!? ¡Que nadie salga del puerto!',ojo_brindis:'¡Bebed, perros! ¡Que mañana el Cinturón entero es nuestro!',coro_1:'¡Por Ojo Rojo!',
  guardia2_m:'¡Ahí está! ¡Es el contramaestre! ¡Cogedlo!',guardia2_f:'¡Ahí está! ¡Es la contramaestre! ¡Cogedla!'};
 const textoDe=n=>TEXTO[n]||(n.startsWith('cap1')?'Ya es mía.':n.startsWith('cap2')?'Pues abrámonos paso.':n.startsWith('trip1')?(fem?'¡Capitana':'¡Capitán')+', por aquí! Los guardias bajan a la bodega.':'Hay que llegar al puente del carguero y soltar amarras. ¡Ya!');
 if(DEF){Object.assign(TEXTO,DEF.textos||{});Object.assign(QUIEN,DEF.quien||{})}
 const LISTA=PLANOS.filter(Boolean);
 LISTA.forEach(p=>{p.voces=!p.voz?[]:Array.isArray(p.voz[0])?p.voz:[p.voz]});
 /* Un tripulante sin voz propia usa la del veterano de su mismo dibujo. */
 const vozC=id=>['rook','ondo','ixa','brask'].includes(id)?id:['rook','ondo','ixa','brask'][TRIPS[id]&&TRIPS[id].arte]||'brask';
 /* Voces (herramientas/voces_cine2.py, en audio/voces/cine2): todas las películas, A1 incluida. El capitán ya no tiene una voz
    por personaje: una masculina y una femenina (las frases propias, como el diario de E5, siguen llevando su nombre). Igual el tripulante:
    tm (Ondo, Brask y los de su dibujo) o tf (Rook, Ixa y los de su dibujo). El jaleo de la cantina sigue en audio/voces/prologo. */
 const gC=fem?'f':'m',tgC=id=>['ondo','brask'].includes(vozC(id))?'tm':'tf';
 const archivo=n=>n==='jaleo'?n:'../cine2/'+(/^cap[12]_/.test(n)?n.slice(0,4)+'_'+gC:/^trip1_/.test(n)?'trip1_'+tgC(tA)+'_'+gC:/^trip2_/.test(n)?'trip2_'+tgC(tB)
  :/^e5_cap[AB]$/.test(n)?n+'_'+cap:/_cap[A-C]?$/.test(n)?n+'_'+gC:/_trip_[mf]$/.test(n)?n+'_'+tgC(tA):n==='a2_narr'||n==='e1_hask2'?n+'_'+gC:n);
 /* como cargarVoz, pero con volumen por frase */
 const cargaClip=n=>(!AC||!BUS||location.protocol==='file:')?cargarVoz(n):fetch(VOZD+n+'.mp3').then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).then(b=>new Promise((ok,ko)=>AC.decodeAudioData(b,ok,ko))).then(buf=>({dur:buf.duration,play:(v=1)=>{
   const sc=AC.createBufferSource(),g=AC.createGain();sc.buffer=buf;g.gain.value=Math.min(1.4,volVoz()*v);sc.connect(g);g.connect(BUS.comp);sc.start();hablaVoz(buf.duration);return()=>{try{g.gain.setTargetAtTime(0,AC.currentTime,.03);sc.stop(AC.currentTime+.15)}catch(e){}}}})).catch(()=>cargarVoz(n));
 const necesarias=[...new Set(LISTA.flatMap(p=>p.voces.map(v=>v[0])))],VOCES={};
 /* SONIDO PROPIO de las películas (hecho con chirp en herramientas/sonido-cine, en audio/cine-sonido): el ambiente de cada plano
    (p.amb; si no lo dice, el de la película, DEF.ambC; null = ninguno) suena en bucle y funde al cambiar, y los efectos 'fx_…'
    van en p.son como los demás: [segundo, 'fx_nombre', volumen]. */
 const SND={},VAMB=.9,VFX=.9,ambDe=p=>p.amb!==undefined?p.amb:(DEF&&DEF.ambC)||null;
 const sndNec=[...new Set(LISTA.flatMap(p=>[ambDe(p),...(p.son||[]).map(s=>s[1]).filter(s=>/^fx_/.test(s))]).filter(Boolean))];
 const cargaSnd=n=>(!AC||location.protocol==='file:')?Promise.resolve():fetch('audio/cine-sonido/'+n+'.mp3').then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).then(b=>new Promise((ok,ko)=>AC.decodeAudioData(b,ok,ko))).then(buf=>{SND[n]=/^amb_/.test(n)?cierraBucle(buf):buf}).catch(()=>{});
 /* un ambiente grabado, de 0,5 s a 12,5 s, con el final fundido sobre el principio: al repetirse no hace «clic» */
 const cierraBucle=q=>{const s=q.sampleRate,a=Math.round(.5*s),z=Math.min(q.length,Math.round(12.5*s)),x=Math.round(.4*s),n=z-a-x,o=AC.createBuffer(q.numberOfChannels,n,s);for(let c=0;c<q.numberOfChannels;c++){const e=q.getChannelData(c),d=o.getChannelData(c);for(let i=0;i<n;i++){const k=i/x;d[i]=k<1?e[a+i]*Math.sqrt(k)+e[a+n+i]*Math.sqrt(1-k):e[a+i]}}return o};
 let ambA=null;const fxVivos=[];
 const ponAmb=n=>{if(!AC||!BUS||(ambA&&ambA.n===n))return;const t=AC.currentTime;
  if(ambA){const v=ambA;v.g.gain.setTargetAtTime(0,t,.35);setTimeout(()=>{try{v.src.stop()}catch(e){}},2500);ambA=null}
  if(!n||!SND[n])return;const src=AC.createBufferSource(),g=AC.createGain();src.buffer=SND[n];src.loop=true;
  g.gain.value=0;g.gain.setTargetAtTime(VAMB*(NIVEL_CINE[n]??1),t,.4);src.connect(g);g.connect(BUS.sfx);src.start(t);ambA={n,src,g}};
 const fxSnd=(n,v=1)=>{if(!AC||!BUS||!SND[n])return;const src=AC.createBufferSource(),g=AC.createGain();src.buffer=SND[n];g.gain.value=v*VFX*(NIVEL_CINE[n]??1);/* los cristales, tan agudos, pasan por un filtro para que no pinchen */if(/cristal/.test(n)){const fl=AC.createBiquadFilter();fl.type='highshelf';fl.frequency.value=5200;fl.gain.value=-9;src.connect(fl);fl.connect(g)}else src.connect(g);g.connect(BUS.sfx);src.start();fxVivos.push({src,g});src.onended=()=>{const i=fxVivos.findIndex(o=>o.src===src);if(i>=0)fxVivos.splice(i,1)}};
 /* los efectos siguen sonando al cambiar de plano (la cola de un golpe pasa al siguiente) y se cortan al cerrar la película */
 const callaFx=()=>{for(const{src,g}of fxVivos)try{g.gain.setTargetAtTime(0,AC.currentTime,.05);src.stop(AC.currentTime+.3)}catch(e){}fxVivos.length=0};

 /* ---------- reproducción ---------- */
 const TEMA0=DEF&&DEF.mus!==undefined?DEF.mus:DEF?temaPeli(opc.peli):'prologo';/* un plano puede llevar su propio tema (p.tema) */
 let vivo=1,iP=Math.max(0,LISTA.indexOf(PLANOS[opc.plano||0])),t0=0,activas=[],sonados={},pausaT=opc.t;
 const volM=k=>{if(BUS)BUS.mus.gain.setTargetAtTime(volMus()*VM*k,AC.currentTime,.08)};
 const parar=()=>{for(const s of activas)try{s.parar()}catch(e){}activas=[];volM(1)};
 /* cb recibe true si el jugador la ha saltado (botón o Esc), para no encadenarle otra detrás */
 const cerrar=salt=>{if(!vivo)return;vivo=0;parar();ponAmb(null);callaFx();MUS.forzado=null;AMB.forzado=null;if(BUS)volumenes();c.remove();btn.remove();removeEventListener('keydown',tecla);escena=escPrev;cb&&cb(salt===true)};
 const dv=(n,o)=>(VOCES[n]&&VOCES[n].dur)||(o&&o.d)||2.5;
 /* con las voces ya cargadas: si una frase dura más que su hueco, el plano va más despacio (p.k) desde que empieza la primera frase (p.a0),
    y así la imagen, los efectos y las voces siguen casando. Solo en las películas nuevas; como mucho, al doble de su duración */
 const encadena=()=>{if(DEF)for(const p of LISTA){let k=1,ant=null;for(const v of p.voces){if(v[3]&&(v[3].cola||v[3].sub===0))continue;const d=dv(v[0],v[3]);
   if(p.dur>v[1]+.5)k=Math.max(k,(d+.5)/(p.dur-v[1]));if(ant&&v[1]>ant[0])k=Math.max(k,(ant[1]+.3)/(v[1]-ant[0]));ant=[v[1],d];if(p.a0==null)p.a0=v[1]}p.k=Math.min(2,k);p.a0=p.a0||0}};
 const real=(p,t)=>{const k=p.k||1,a0=p.a0||0;return t<a0?t:a0+(t-a0)*k};
 const durDe=p=>Math.max(real(p,p.dur),...p.voces.filter(v=>!(v[3]&&v[3].cola)).map(([n,a,,o])=>real(p,a)+dv(n,o)+.5));
 const entra=()=>{t0=performance.now();sonados={};pasoT=0;disp.on=0;comp.on=0;if(pausaT==null&&LISTA[iP])ponAmb(ambDe(LISTA[iP]));const st=$('#estado');if(st&&LISTA[iP])st.textContent=LISTA[iP].n};
 /* TRANSICIONES entre planos. Por defecto, fundido a negro. Un plano puede entrar por 'tramado' (el anterior se deshace en una trama ordenada,
    en 16 pasos, sin mezclar colores) o por 'corte' (seco). Se declaran en el plano (p.trans) o en CINE.TRANS por su nombre ('B1 P04') */
 const transDe=p=>p?(p.trans||(CINE.TRANS&&CINE.TRANS[p.n.split(' ·')[0]])||''):'',T_TRAMA=.7;
 const[SNAP,snap]=cv2(FW,FH),[MASC,masc]=cv2(FW,FH),TRAMAS=[];let haySnap=0;
 const tramaN=n=>TRAMAS[n]||(TRAMAS[n]=(()=>{const c2=document.createElement('canvas');c2.width=c2.height=8;const g=c2.getContext('2d');g.fillStyle='#000';for(let j=0;j<4;j++)for(let i=0;i<4;i++)if(BY[(j<<2)|i]>=n)g.fillRect(i*2,j*2,2,2);const pt=f.createPattern(c2,'repeat');pt.setTransform(new DOMMatrix().scale(1/R));return pt})());
 const siguiente=()=>{parar();if(transDe(LISTA[iP+1])==='tramado'){snap.drawImage(F,0,0);haySnap=1}else haySnap=0;iP++;if(iP>=LISTA.length){cerrar();return}entra()};
 const tecla=e=>{if(e.key==='Escape'){e.preventDefault();cerrar(true)}else if([' ','Enter'].includes(e.key)){e.preventDefault();siguiente()}};
 /* en el juego, la película se lee como un cómic (comic.js). Las páginas de herramientas la siguen viendo en movimiento: ?video, un segundo fijo o un plano */
 if(!opc.video&&opc.t==null&&opc.plano==null&&typeof leeComic==='function'){let CM=null;const cierraC=salt=>cerrar(salt);btn.addEventListener('click',e=>{e.stopPropagation();window.CMC&&window.CMC.fin?window.CMC.fin(true):cerrar(true)});btn.textContent='Saltar';
  sndNec.forEach(cargaSnd);MUS.forzado=TEMA0;MUS.intForzado=0;AMB.forzado=DEF?DEF.amb||'nada':'pirata';if(BUS)volumenes();
  return leeComic({c,x,F,f,FW,FH,LISTA,textoDe,cap,fem,opc,QUIEN,JU:JUEGO,alarma,peli:(opc.peli||'a1').toUpperCase(),callado:v=>{MUDO=v},cerrar:cierraC,suena(v){const p=v.p;MUS.intForzado=p.musica;if(p.tema!==undefined||TEMA0!==MUS.forzado)MUS.forzado=p.tema!==undefined?p.tema:TEMA0;ponAmb(ambDe(p));v.son.slice(0,3).forEach(([,n,vo],i)=>setTimeout(()=>{if(!vivo)return;if(n==='ruidoTV'){for(let k=0;k<6;k++)nota(2000+Math.random()*4000,k*.05,.12,.03,'sawtooth')}else if(/^fx_/.test(n))fxSnd(n,vo);else sfx(n)},i*260));v.ton.slice(0,2).forEach(([,fn],i)=>setTimeout(()=>{if(vivo)try{fn()}catch(e){}},120+i*500));if(v.alarma)sfx('alarma')}})}
 c.addEventListener('pointerdown',siguiente);btn.addEventListener('click',e=>{e.stopPropagation();cerrar(true)});addEventListener('keydown',tecla);
 window.A1cerrar=cerrar;window.A1snd=()=>({amb:ambA&&ambA.n,cargados:Object.keys(SND).length,nec:sndNec.length,faltan:sndNec.filter(n=>!SND[n]),fx:fxVivos.length});window.A1ir=(p,t)=>{parar();iP=Math.max(0,LISTA.indexOf(PLANOS[p]));pausaT=t;alarma.on=0;entra()};window.A1A=A;window.A1irL=(i,t)=>{parar();iP=i;pausaT=t;alarma.on=0;entra()};window.A1dur=LISTA.map(p=>[p.n,p.dur]);window.A1F=c;
 /* un solo cuadro pendiente cada vez (A1cuadro permite avanzar a mano con la página en segundo plano, para las comprobaciones) */
 let rafP=0;const pide=()=>{if(!rafP){rafP=1;requestAnimationFrame(()=>{rafP=0;cuadro()})}};window.A1cuadro=()=>cuadro();
 function cuadro(){if(!vivo)return;const tC=performance.now(),p=LISTA[iP],kp=p.k||1,a0=p.a0||0,tr=pausaT!=null?real(p,pausaT):(performance.now()-t0)/1000,t=tr<a0?tr:a0+(tr-a0)/kp,Dd=durDe(p);/* tr: tiempo real; t: tiempo del plano */
  MUS.intForzado=p.musica;if(p.tema!==undefined||TEMA0!==MUS.forzado)MUS.forzado=p.tema!==undefined?p.tema:TEMA0;
  if(pausaT==null){
   p.voces.forEach(([n,a,,o={}],k)=>{if(t>=a&&!sonados['v'+k]){sonados['v'+k]=1;const v=VOCES[n];if(v&&v.dur){const pa=v.play(o.vol??1);activas.push({parar:pa});if(o.hasta)setTimeout(pa,o.hasta*1000);if(o.baja!==0){volM(.35);setTimeout(()=>{if(vivo)volM(1)},v.dur*1000)}}}});
   (p.son||[]).forEach(([a,s,v],k)=>{if(t>=a&&!sonados['s'+k]){sonados['s'+k]=1;if(s==='ruidoTV'){for(let i=0;i<6;i++)nota(2000+Math.random()*4000,i*.05,.12,.03,'sawtooth')}else if(/^fx_/.test(s))fxSnd(s,v);else sfx(s)}});
   (p.ton||[]).forEach(([a,fn],k)=>{if(t>=a&&!sonados['t'+k]){sonados['t'+k]=1;fn()}});
   if(p.mudo){const m=t>=p.mudo[0]&&t<p.mudo[1];if(m!==!!sonados.mudo){sonados.mudo=m;volM(m?0:1)}}
   sonarAlarma(t)}
  f.setTransform(R,0,0,R,0,0);f.globalAlpha=1;f.globalCompositeOperation='source-over';
  const sh=sacude>0?[(Math.random()-.5)*sacude*30,(Math.random()-.5)*sacude*30]:[0,0];sacude=Math.max(0,sacude-.03);
  f.save();f.translate(Math.round(sh[0]),Math.round(sh[1]));try{p.dib(t)}catch(e){if(!p._err){p._err=1;window.A1err=p.n+': '+e.message;console.error(p.n,e)}}f.restore();
  const tra=transDe(p),traS=transDe(LISTA[iP+1]),nT=pausaT==null&&tra==='tramado'&&haySnap?Math.floor(tr/T_TRAMA*16)+1:99;
  if(nT<16){masc.globalCompositeOperation='source-over';masc.clearRect(0,0,FW,FH);masc.drawImage(SNAP,0,0);masc.globalCompositeOperation='destination-in';masc.fillStyle=tramaN(nT);masc.fillRect(0,0,FW,FH);f.drawImage(MASC,0,0)}
  /* la película a la pantalla, en su banda panorámica, sin ampliar */
  x.fillStyle='#000';x.fillRect(0,0,W,H);if(opc.lupa){const[lx,ly,lw]=opc.lupa;x.imageSmoothingEnabled=false;x.drawImage(F,lx,ly,lw,lw*H/W,0,0,W,H);pide();return}x.drawImage(F,0,Y0);
  const hab=p.voces.filter(([n,a,,o])=>!(o&&o.sub===0)&&t>=a&&(t-a)*kp<dv(n,o)+.4).pop();
  if(hab){const[n,,qn]=hab,[nom,col]=QUIEN[qn],txt=textoDe(n);x.textAlign='center';if(nom){x.font='7px Silkscreen';x.fillStyle=col;x.fillText(nom.toUpperCase(),W/2,Y0+FH+11)}
   x.font=(qn==='voz'?'italic ':'')+'13px "Jersey 10"';x.fillStyle=qn==='voz'?'#aab4be':'#e8eef2';const pal=txt.split(' ');let l1='',l2='';for(const w of pal){if(!l2&&x.measureText(l1+' '+w).width<W-90)l1+=(l1?' ':'')+w;else l2+=(l2?' ':'')+w}
   x.fillText(l1,W/2,Y0+FH+(nom?24:20));if(l2)x.fillText(l2,W/2,Y0+FH+(nom?37:33))}
  if(pausaT==null){const fi=p.sinFundido||tra?0:Math.max(0,1-tr/.35),fo=p.sinSalida||traS?0:Math.max(0,(tr-(Dd-.35))/.35);if(fi||fo){x.globalAlpha=Math.min(1,Math.max(fi,fo));x.fillStyle='#000';x.fillRect(0,0,W,H);x.globalAlpha=1}
   if(tr>=Dd){siguiente();if(!vivo)return}}
  const ms=performance.now()-tC;(window.A1ms=window.A1ms||{})[p.n.slice(0,3)]=Math.max(ms|0,(window.A1ms[p.n.slice(0,3)]||0)*.98|0);
  pide()}
 /* se preparan los dibujos de plano en plano (para que la página no se quede colgada) y las voces */
 (async()=>{const T0=performance.now(),lista=pausaT!=null?[LISTA[iP]]:LISTA;window.A1tiempos={};
  for(let i=0;i<lista.length;i++){const a=performance.now();try{lista[i].pre&&await lista[i].pre()}catch(e){window.A1err='recursos '+lista[i].n+': '+e.message;console.error('recursos',lista[i].n,e)}window.A1tiempos[lista[i].n]=Math.round(performance.now()-a);
   cartel('PREPARANDO LA PELÍCULA… '+Math.round((i+1)/lista.length*100)+' %');await new Promise(r=>setTimeout(r,0));if(!vivo)return}
  window.A1carga=Math.round(performance.now()-T0);
  if(pausaT==null)await Promise.race([Promise.all([...necesarias.map(n=>cargaClip(archivo(n)).then(v=>{VOCES[n]=v})),...sndNec.map(cargaSnd)]),new Promise(r=>setTimeout(r,6000))]);encadena();
  window.A1voces=LISTA.map(p=>[p.n,+(p.k||1).toFixed(2),+durDe(p).toFixed(1),...p.voces.map(v=>v[0]+(VOCES[v[0]]&&VOCES[v[0]].dur?' '+VOCES[v[0]].dur.toFixed(1):' SIN'))]);
  if(!vivo)return;MUS.forzado=TEMA0;MUS.intForzado=0;AMB.forzado=DEF?DEF.amb||'nada':'pirata';if(BUS)volM(1);entra();window.A1lista=1;pide()})();
 return LISTA.map(p=>p.n)}

window.cinematicaA1=cinematicaA1;
/* el cristal y su motivo, para las piezas de fuera del reproductor (el salto entre sectores y la cabecera del título) */
CINE.gema=gema;CINE.motivo=motivo;
/* cinematicaPeli('a2',cb): reproduce otra película registrada en CINE.PELIS con el mismo reproductor */
window.cinematicaPeli=(peli,cb,opc={})=>cinematicaA1(cb,{...opc,peli});
})();
