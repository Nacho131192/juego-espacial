/* Catálogo de escenarios de combate · El Arca (camp:'arca')
   Abordajes: la nave insignia de Hask, una estación precursora abandonada y una nave cazadora del Comprador.
   Tierra: el jardín precursor. Espacio: una vista nueva de cada sector (estilos 14, 15 y 16).
   Paleta obsidiana y oro de juego/js/arca.js (K1…KB, AA1…AAO, CN1…CNO). Todo va dentro de la IIFE: no se crea ningún global. */
(()=>{
const O='#07080a',TAU=6.283;
const rc=(x,X,Y,w,h,c)=>{x.fillStyle=c;x.fillRect(X,Y,w,h)};
const ci=(x,X,Y,r,c)=>{x.fillStyle=c;x.beginPath();x.arc(X,Y,r,0,TAU);x.fill()};
const el=(x,X,Y,rx,ry,c,a=0)=>{x.fillStyle=c;x.beginPath();x.ellipse(X,Y,rx,ry,a,0,TAU);x.fill()};
const ln=(x,x1,y1,x2,y2,w,c)=>{x.strokeStyle=c;x.lineWidth=w;x.beginPath();x.moveTo(x1,y1);x.lineTo(x2,y2);x.stroke()};
/* un glifo precursor de w×h: bloque de oro con un corte oscuro que cambia con la semilla */
function glifo(x,X,Y,w,h,col,rnd,fondo=K2){rc(x,X,Y,w,h,col);const t=rnd()*4|0;x.fillStyle=fondo;
 if(t===0)x.fillRect(X+w/2-.3,Y+.7,.6,h-1.4);else if(t===1){x.fillRect(X+.7,Y+h/2-.3,w-1.4,.6);x.fillRect(X+w/2-.3,Y+.7,.6,h/2)}
 else if(t===2){x.fillRect(X+.7,Y+.7,.6,h-1.4);x.fillRect(X+w-1.3,Y+.7,.6,h-1.4)}else{x.fillRect(X+w/2-.6,Y+h/2-.6,1.2,1.2)}}
/* ¿choca con una puerta o con el centro del combate? */
const libre=(X,Y,m=0)=>!(Math.hypot(X-W/2,Y-H/2)<95+m||(Math.abs(X-W/2)<70+m&&(Y<70+m||Y>H-70-m))||(Math.abs(Y-H/2)<45+m&&(X<70+m||X>W-70-m)));
/* armazón de un abordaje: suelo, decorado, paredes, puertas, lámparas, lo de encima y la luz */
function cub(p,s,sal,o){const rnd=rngE(s*977+sal),[c,x]=cv2(W,H),pools=[];
 o.suelo?o.suelo(x,p,rnd,pools):sueloE(x,p,rnd);o.deco(x,p,rnd,pools);paredesE(x,p);puertasE(x,p);if(o.lamp!==false)lamparasE(x,p,pools);
 if(o.encima)o.encima(x,p,rnd,pools);light(x,W,H,pools,o.vig??.6);return c}
/* suelo de losas propio: T de lado, tonos de p.s, juntas finas y un poco de brillo; f(i,j,T) añade detalle por losa */
function losas(x,p,rnd,T,f){for(let j=WTE;j<H-WTE;j+=T)for(let i=WTE;i<W-WTE;i+=T){rc(x,i,j,T,T,p.s[rnd()*p.s.length|0]);
 rc(x,i,j,T,.5,p.brillo);rc(x,i,j,.5,T,p.brillo);rc(x,i,j+T-.5,T,.5,p.junta);rc(x,i+T-.5,j,.5,T,p.junta);if(f)f(i,j,T)}}
const baraja=(a,rnd)=>{for(let i=a.length-1;i>0;i--){const j=rnd()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
function polvo(x,rnd,n,col,a=.3){for(let k=0;k<n;k++)alfa(x,a,()=>{x.fillStyle=col;x.fillRect(WTE+rnd()*(W-2*WTE),WTE+rnd()*(H-2*WTE),2+rnd()*10,.5)})}

/* =====================================================================================
   ABORDAJE · la nave insignia de Hask: gris de la Armada con piezas precursoras atornilladas
   ===================================================================================== */
const PH={s:['#383c44','#343840','#30343b'],junta:'#1a1c22',brillo:'#4a505a',rem:'#5c626c',pared:'#20232a',pared2:'#2a2e36',tubo:'#464e5a',luz:'#ffe6b8',alerta:'#c9a227',acento:'#6cc8dc',caja:[AA1,AA2,'#4e545c'],mancha:'#14161a'};
/* célula de energía precursora: obsidiana con anillos de oro, sujeta con un marco gris de la Armada */
function celulaH(x,X,Y,rnd,pools){rc(x,X-23,Y-23,46,46,O);rc(x,X-22,Y-22,44,44,PH.pared2);rc(x,X-22,Y-22,44,.6,PH.brillo);
 for(const[a,b]of[[-19,-19],[16,-19],[-19,16],[16,16]]){rc(x,X+a,Y+b,3,3,PH.tubo);rc(x,X+a+1,Y+b+1,1,1,PH.rem)}
 ci(x,X,Y,18,O);ci(x,X,Y,17,K2);x.strokeStyle=KO2;x.lineWidth=1.6;x.beginPath();x.arc(X,Y,14,0,TAU);x.stroke();
 for(let k=0;k<12;k++){const a=k*TAU/12;if(rnd()<.8)glifo(x,X+Math.cos(a)*14-1.2,Y+Math.sin(a)*14-1.6,2.4,3.2,KO,rnd)}
 ci(x,X,Y,8,K1);ci(x,X,Y,6,KO);ci(x,X,Y,3.4,KL);ci(x,X,Y,1.6,'#ffffff');
 for(const a of[0,1.57,3.14,4.71])rc(x,X+Math.cos(a)*20-2,Y+Math.sin(a)*20-2,4,4,AAO);pools.push([X,Y,60,KO,.5],[X,Y,20,'#ffffff',.4])}
/* canal de la lanza: una zanja en el suelo con un núcleo de oro y abrazaderas grises */
function canalH(x,x1,y1,x2,y2,pools){const hz=y1===y2,L=hz?x2-x1:y2-y1;
 hz?(rc(x,x1,y1-6,L,12,O),rc(x,x1,y1-5,L,10,K2),rc(x,x1,y1-1.4,L,2.8,KO2),rc(x,x1,y1-.5,L,1,KL)):(rc(x,x1-6,y1,12,L,O),rc(x,x1-5,y1,10,L,K2),rc(x,x1-1.4,y1,2.8,L,KO2),rc(x,x1-.5,y1,1,L,KL));
 for(let t=10;t<L-4;t+=26){hz?(rc(x,x1+t,y1-7,4,14,PH.tubo),rc(x,x1+t,y1-7,4,.6,PH.brillo)):(rc(x,x1-7,y1+t,14,4,PH.tubo),rc(x,x1-7,y1+t,.6,4,PH.brillo))}
 for(let t=24;t<L;t+=52)pools.push(hz?[x1+t,y1,22,KO,.32]:[x1,y1+t,22,KO,.32])}
function banderaH(x,X){rc(x,X-.5,WTE-1,15,27,O);rc(x,X,WTE-1,14,25,'#2c3646');x.fillStyle='#2c3646';x.beginPath();x.moveTo(X,WTE+24);x.lineTo(X+7,WTE+29);x.lineTo(X+14,WTE+24);x.fill();
 x.strokeStyle=AAO;x.lineWidth=1;x.beginPath();x.arc(X+7,WTE+10,3.6,0,TAU);x.stroke();rc(x,X+3,WTE+16,8,.8,AAO);rc(x,X+5,WTE+18.5,4,.8,AAO);rc(x,X,WTE-1,14,.8,'#9aa4b4')}

const insigniaA=s=>cub(PH,s,11,{deco(x,p,rnd,pools){
  /* dos canales de la lanza recorren la sala de lado a lado, por encima y por debajo del centro */
  const yA=74+(rnd()*10|0),yB=H-74-(rnd()*10|0);canalH(x,WTE,yA,W-WTE,yA,pools);canalH(x,WTE,yB,W-WTE,yB,pools);
  for(const Y of[yA-12,yA+11,yB-12,yB+11])for(let X=30;X<W-30;X+=14)alfa(x,.4,()=>rc(x,X,Y,7,1.2,p.alerta));
  /* las células que alimentan la lanza, en las esquinas, con cables hasta la pared */
  const izq=rnd()<.5;for(const[X,Y]of[[izq?78:W-78,H-120],[izq?W-78:78,120]]){celulaH(x,X,Y,rnd,pools);const lado=X<W/2?-1:1;
   for(const d of[-8,8]){x.strokeStyle=O;x.lineWidth=3;x.beginPath();x.moveTo(X+lado*22,Y+d);x.quadraticCurveTo(X+lado*34,Y+d*2.4,lado<0?WTE:W-WTE,Y+d*1.6);x.stroke();x.strokeStyle='#2a2e36';x.lineWidth=2;x.stroke()}}
  /* municiones de la Armada en sus soportes, entre los canales y las paredes */
  for(const[X,Y]of[[36,30],[W-106,30],[36,H-56],[W-106,H-56]]){if(rnd()<.2)continue;pilaE(x,X+rnd()*30,Y+(Y<H/2?0:4),rnd,p,2+(rnd()*2|0))}
  for(const[X,Y]of[[180,30],[W-220,H-56]]){rc(x,X-1,Y-1,42,22,O);rc(x,X,Y,40,20,p.pared2);for(let k=0;k<6;k++){ci(x,X+5+k*6,Y+6,2.4,'#5a5040');ci(x,X+5+k*6,Y+6,1,AAO);ci(x,X+5+k*6,Y+14,2.4,'#5a5040');ci(x,X+5+k*6,Y+14,1,AAO)}}
  /* consolas de tiro, mirando a los canales */
  consolaE(x,140,yA+18,p,KO,pools);consolaE(x,W-162,yB-30,p,KO,pools);
  /* arañazos dorados donde se soltó la lanza */
  for(let k=0;k<5;k++){const X=60+rnd()*(W-120),Y=rnd()<.5?yA:yB;alfa(x,.5,()=>ln(x,X,Y+8,X+6+rnd()*14,Y+10+rnd()*8,.6,KO2))}},
 encima(x,p,rnd,pools){/* placas precursoras atornilladas a las paredes grises */
  for(const X of[70,190,W-250,W-130]){rc(x,X-1,2,42,16,O);rc(x,X,3,40,14,K3);rc(x,X,3,40,.6,KO2);for(let k=0;k<6;k++)glifo(x,X+3+k*6.2,7,3,5,k%2?KO2:KO,rnd,K3);pools.push([X+20,12,20,KO,.25])}
  for(const X of[W/2-90,W/2+70])banderaH(x,X)}});

/* el puente de Hask: suelo pulido en damero, el emblema de la Armada, ventanales, vitrinas con trofeos precursores y mesas tácticas */
const PH2={...PH,s:['#30343c','#2d3139','#2a2e35'],brillo:'#40464f',junta:'#181a20'};
function vitrinaH(x,X,Y,tipo,rnd,pools){rc(x,X-1,Y-1,30,42,O);rc(x,X,Y,28,40,PH.pared2);rc(x,X+2,Y+2,24,36,'#141a22');
 if(tipo===0){x.strokeStyle=KO;x.lineWidth=2;x.beginPath();x.ellipse(X+14,Y+20,8,11,0,0,TAU);x.stroke();x.strokeStyle=KL;x.lineWidth=.6;x.stroke()}
 else if(tipo===1){rc(x,X+7,Y+7,14,24,K3);rc(x,X+7,Y+7,14,.6,K4);for(let k=0;k<4;k++)glifo(x,X+11,Y+10+k*5,6,3.4,KO,rnd,K3)}
 else{/* el brazo de un autómata: obsidiana con anillos de oro */x.fillStyle=K4;x.beginPath();x.moveTo(X+9,Y+35);x.lineTo(X+10,Y+14);x.lineTo(X+14,Y+6);x.lineTo(X+18,Y+14);x.lineTo(X+19,Y+35);x.fill();rc(x,X+10,Y+14,2,20,'#4a4452');
  for(const k of[16,24,31])rc(x,X+9.5,Y+k,9,1.6,KO);for(const d of[-4,0,4])rc(x,X+13.4+d,Y+3,1.2,5,K4);ci(x,X+14,Y+11,1.4,KL)}
 alfa(x,.18,()=>{rc(x,X+2,Y+2,24,36,'#9fc4d8')});alfa(x,.5,()=>{ln(x,X+4,Y+6,X+10,Y+2,.8,'#cfe4f0');ln(x,X+4,Y+12,X+16,Y+2,.5,'#cfe4f0')});rc(x,X,Y,28,.6,PH.brillo);rc(x,X+2,Y+38,24,1,AAO);pools.push([X+14,Y+20,28,KL,.35])}
function mesaH(x,X,Y,rnd,pools){rc(x,X-1,Y-1,66,30,O);rc(x,X,Y,64,28,PH.pared2);rc(x,X+3,Y+3,58,22,'#0c1620');
 for(let k=0;k<26;k++){x.fillStyle=k%5?'#4a8aa8':'#7fd8ff';x.fillRect(X+4+rnd()*56,Y+4+rnd()*20,.8,.8)}
 x.strokeStyle='#4a8aa8';x.lineWidth=.4;alfa(x,.7,()=>{x.beginPath();x.arc(X+32,Y+14,8,0,TAU);x.stroke();ln(x,X+3,Y+14,X+61,Y+14,.3,'#2a5a70');ln(x,X+32,Y+3,X+32,Y+25,.3,'#2a5a70')});
 ci(x,X+46+rnd()*8,Y+8+rnd()*8,1.4,KL);rc(x,X,Y,64,.6,PH.brillo);for(let k=0;k<5;k++)rc(x,X+6+k*12,Y+26,6,1,k%2?'#5cd48a':AAO);pools.push([X+32,Y+14,40,'#7fd8ff',.3])}
const insigniaB=s=>cub(PH2,s,23,{
 suelo(x,p,rnd){losas(x,p,rnd,30,(i,j)=>{if(((i-WTE)/30+(j-WTE)/30)%2)alfa(x,.35,()=>rc(x,i,j,30,30,'#262a31'))});
  /* el emblema de la Armada pintado en el suelo, muy apagado: anillo, alas y estrella */
  const X=W/2,Y=H/2;alfa(x,.55,()=>{x.strokeStyle='#3e444e';x.lineWidth=7;x.beginPath();x.arc(X,Y,62,0,TAU);x.stroke()});alfa(x,.4,()=>{x.strokeStyle=AAO;x.lineWidth=.8;x.beginPath();x.arc(X,Y,66.5,0,TAU);x.stroke();x.beginPath();x.arc(X,Y,57.5,0,TAU);x.stroke()});
  alfa(x,.35,()=>{x.fillStyle='#454b56';for(const d of[-1,1]){x.beginPath();x.moveTo(X+d*70,Y-4);x.lineTo(X+d*130,Y-14);x.lineTo(X+d*120,Y-2);x.lineTo(X+d*130,Y+8);x.lineTo(X+d*70,Y+4);x.fill()}
   x.beginPath();for(let k=0;k<10;k++){const a=-1.571+k*.628,r=k%2?9:22;x.lineTo(X+Math.cos(a)*r,Y+Math.sin(a)*r)}x.fill()});
  /* una cenefa de oro a un paso de las paredes */
  alfa(x,.35,()=>{x.strokeStyle=AAO;x.lineWidth=.8;x.strokeRect(WTE+14,WTE+14,W-2*WTE-28,H-2*WTE-28);x.strokeRect(WTE+17,WTE+17,W-2*WTE-34,H-2*WTE-34)});
  /* alfombra gris azulada desde la puerta de arriba hasta el emblema, y desde la de abajo */
  for(const[a,b]of[[WTE,Y-70],[Y+70,H-WTE]]){alfa(x,.6,()=>rc(x,X-16,a,32,b-a,'#2a3442'));rc(x,X-16,a,.8,b-a,AAO);rc(x,X+15.2,a,.8,b-a,AAO)}},
 deco(x,p,rnd,pools){const orden=[0,1,2].sort(()=>rnd()-.5);
  /* vitrinas con lo que Hask ha sacado de las ruinas, contra las paredes de los lados */
  vitrinaH(x,WTE+4,56,orden[0],rnd,pools);vitrinaH(x,WTE+4,H-102,orden[1],rnd,pools);vitrinaH(x,W-WTE-32,56,orden[2],rnd,pools);vitrinaH(x,W-WTE-32,H-102,(orden[0]+1)%3,rnd,pools);
  /* mesas tácticas con el mapa del bloqueo */
  mesaH(x,118+rnd()*20,H-70,rnd,pools);mesaH(x,W-182-rnd()*20,H-70,rnd,pools);
  /* puestos de los oficiales, mirando al ventanal */
  for(const X of[120,190,W-212,W-142])consolaE(x,X,48,p,'#7fd8ff',pools);
  /* el sillón del almirante, a un lado del emblema */
  const sx=rnd()<.5?W/2-150:W/2+132;rc(x,sx-1,H/2-13,20,26,O);rc(x,sx,H/2-12,18,24,'#2a3442');rc(x,sx+2,H/2-10,14,16,'#3a4658');rc(x,sx,H/2-12,18,1,AAO);rc(x,sx+3,H/2+8,12,2,AAO);pools.push([sx+9,H/2,30,KL,.25])},
 encima(x,p,rnd,pools){/* ventanales en la pared de arriba: estrellas y, en uno, el arco del Arca */
  for(const[X,w]of[[60,200],[W/2+50,200]]){rc(x,X-1,1,w+2,18,O);rc(x,X,2,w,16,'#060a10');for(let k=0;k<40;k++){x.fillStyle=['#ffffff','#9fb4c4','#5a6a7a'][k%3];x.fillRect(X+rnd()*w,3+rnd()*14,.6,.6)}
   for(let k=40;k<w;k+=40)rc(x,X+k,2,2,16,PH.pared2);rc(x,X,2,w,.6,PH.brillo)}
  const ax=rnd()<.5?140:W-140;x.save();x.beginPath();x.rect(60,2,W-120,16);x.clip();x.strokeStyle=KO2;x.lineWidth=1.4;x.beginPath();x.ellipse(ax,40,60,32,0,3.3,6.1);x.stroke();x.restore();pools.push([ax,12,40,KO,.3]);
  for(const X of[30,W-44])banderaH(x,X)}});

/* =====================================================================================
   ABORDAJE · estación precursora abandonada (los Anillos): obsidiana y oro, glifos
   ===================================================================================== */
const PE={s:['#27242d','#24212a','#212027'],junta:'#121016',brillo:'#37333f',rem:'#4a4030',pared:'#18161c',pared2:'#221f28',tubo:'#3a3442',luz:KL,alerta:KO2,acento:KO,caja:[K3,K4,'#3e3628'],mancha:'#0e0c12'};
/* columna precursora vista desde arriba: octógono de obsidiana con banda de oro; rota, con trozos alrededor */
function columnaE(x,X,Y,r,rota,rnd,pools){el(x,X+3,Y+4,r+2,r*.8+2,'#0a090d');const oct=k=>[X+Math.cos(k*.785+.39)*r,Y+Math.sin(k*.785+.39)*r];
 x.fillStyle=O;x.beginPath();for(let k=0;k<8;k++){const[a,b]=oct(k);x.lineTo(a+Math.sign(a-X)*.7,b+Math.sign(b-Y)*.7)}x.fill();x.fillStyle=K3;x.beginPath();for(let k=0;k<8;k++)x.lineTo(...oct(k));x.fill();
 x.strokeStyle=KO2;x.lineWidth=1.2;x.beginPath();for(let k=0;k<=8;k++)x.lineTo(X+Math.cos(k*.785+.39)*(r-2.5),Y+Math.sin(k*.785+.39)*(r-2.5));x.stroke();
 ci(x,X-r*.25,Y-r*.25,r*.35,K4);
 if(rota){ci(x,X,Y,r*.55,K1);for(let k=0;k<5;k++){const a=rnd()*TAU,d=r+4+rnd()*12;x.fillStyle=K3;x.beginPath();x.moveTo(X+Math.cos(a)*d,Y+Math.sin(a)*d);x.lineTo(X+Math.cos(a+.2)*(d+5),Y+Math.sin(a+.2)*(d+5));x.lineTo(X+Math.cos(a-.1)*(d+7),Y+Math.sin(a-.1)*(d+3));x.fill()}}
 else{ci(x,X,Y,r*.35,KO2);ci(x,X,Y,r*.2,KL);pools.push([X,Y,r*2.4,KO,.3])}}
/* paneles de glifos en la cara interior de la pared (por encima de paredesE) */
function bordeOroE(x,rnd,pools,apagados){rc(x,WTE-1,WTE-1,W-2*WTE+2,1.2,KO2);rc(x,WTE-1,H-WTE-.2,W-2*WTE+2,1.2,KO2);rc(x,WTE-1,WTE-1,1.2,H-2*WTE+2,KO2);rc(x,W-WTE-.2,WTE-1,1.2,H-2*WTE+2,KO2);
 for(let X=40;X<W-40;X+=48){if(Math.abs(X-W/2)<52)continue;for(const Y of[3,H-17]){rc(x,X-1,Y-.5,30,15,O);rc(x,X,Y,28,14,K3);const vivo=rnd()>apagados;for(let k=0;k<4;k++)glifo(x,X+3+k*6.4,Y+4,3.4,6,vivo?KO:'#4a4030',rnd,K3);if(vivo)pools.push([X+14,Y+7,18,KL,.3])}}
 for(let Y=40;Y<H-40;Y+=48){if(Math.abs(Y-H/2)<52)continue;for(const X of[3,W-17]){rc(x,X-.5,Y-1,15,30,O);rc(x,X,Y,14,28,K3);const vivo=rnd()>apagados;for(let k=0;k<4;k++)glifo(x,X+4,Y+3+k*6.4,6,3.4,vivo?KO:'#4a4030',rnd,K3);if(vivo)pools.push([X+7,Y+14,18,KL,.3])}}}
function sueloObs(x,p,rnd,T,f){losas(x,p,rnd,T,(i,j,t)=>{if(rnd()<.28)alfa(x,.09,()=>{x.fillStyle='#6a6080';x.beginPath();x.moveTo(i+4,j+t-4);x.lineTo(i+t*.55,j+4);x.lineTo(i+t*.55+3,j+4);x.lineTo(i+7,j+t-4);x.fill()});if(f)f(i,j,t)})}

const estacionA=s=>cub(PE,s,37,{lamp:false,vig:.75,
 suelo(x,p,rnd,pools){sueloObs(x,p,rnd,40,(i,j,t)=>{if(rnd()<.18){glifo(x,i+t/2-2,j+t/2-3,4,6,KO2,rnd,p.s[0]);if(rnd()<.5)pools.push([i+t/2,j+t/2,14,KO,.25])}});
  /* vetas de oro incrustadas que unen las losas en una retícula */
  for(let X=WTE+40;X<W-WTE;X+=80)alfa(x,.4,()=>rc(x,X-.4,WTE,.8,H-2*WTE,KO2));for(let Y=WTE+40;Y<H-WTE;Y+=80)alfa(x,.4,()=>rc(x,WTE,Y-.4,W-2*WTE,.8,KO2));
  /* el gran círculo del centro: dos anillos de oro gastado con glifos, a ras de suelo */
  const X=W/2,Y=H/2;alfa(x,.6,()=>{x.strokeStyle='#17151b';x.lineWidth=9;x.beginPath();x.arc(X,Y,92,0,TAU);x.stroke()});
  alfa(x,.55,()=>{x.strokeStyle=KO2;x.lineWidth=.8;for(const r of[87,97,58]){x.beginPath();x.arc(X,Y,r,0,TAU);x.stroke()}});
  for(let k=0;k<28;k++){const a=k*TAU/28;if(rnd()<.25)continue;alfa(x,.7,()=>glifo(x,X+Math.cos(a)*92-1.5,Y+Math.sin(a)*92-2,3,4,KO2,rnd,'#17151b'))}
  /* polvo acumulado: hace siglos que aquí no entra nadie */
  for(let k=0;k<9;k++){const px=40+rnd()*(W-80),py=40+rnd()*(H-80);alfa(x,.16,()=>{el(x,px,py,20+rnd()*30,6+rnd()*8,'#6a6458',rnd()*.6-.3)})}
  polvo(x,rnd,40,'#5a5448',.25)},
 deco(x,p,rnd,pools){/* columnas: casi todas enteras, alguna partida */
  const pos=[[110,96],[W-110,96],[110,H-96],[W-110,H-96],[205,60],[W-205,H-60]];
  pos.forEach(([X,Y],k)=>{if(k>=4&&rnd()<.4)return;columnaE(x,X+(rnd()-.5)*10,Y+(rnd()-.5)*8,k>=4?9:13,rnd()<.3,rnd,pools)});
  /* un anillo de oro caído, medio hundido en el polvo */
  const[ax,ay]=rnd()<.5?[175,H-58]:[W-175,58];x.strokeStyle=O;x.lineWidth=4.6;x.beginPath();x.ellipse(ax,ay,26,9,.15,0,TAU);x.stroke();x.strokeStyle=KO2;x.lineWidth=3;x.stroke();x.strokeStyle=KL;x.lineWidth=.6;x.beginPath();x.ellipse(ax,ay,26,9,.15,3.4,5.4);x.stroke();
  alfa(x,.3,()=>el(x,ax,ay+6,30,6,'#6a6458'));pools.push([ax,ay,30,KO,.3]);
  /* hornacinas vacías de autómatas en las esquinas */
  for(const[X,Y]of[[WTE+2,WTE+2],[W-WTE-26,WTE+2],[WTE+2,H-WTE-26],[W-WTE-26,H-WTE-26]]){rc(x,X,Y,24,24,K1);rc(x,X+3,Y+3,18,18,'#0e0c12');x.strokeStyle=KO2;x.lineWidth=.8;x.strokeRect(X+1.5,Y+1.5,21,21)}},
 encima(x,p,rnd,pools){bordeOroE(x,rnd,pools,.25)}});

/* la misma estación, saqueada por los piratas de Ojo Rojo: losas arrancadas, paneles de oro por el suelo, cajas, pintadas y un bidón de fuego */
const PE2={...PE,s:['#24212a','#211f27','#1e1c24'],brillo:'#332f3a'};
function hueco(x,X,Y,T,rnd,pools){rc(x,X,Y,T,T,'#141218');for(let k=4;k<T;k+=6){rc(x,X+k,Y,.8,T,'#2a2630');rc(x,X,Y+k,T,.8,'#2a2630')}
 const vy=Y+6+rnd()*(T-12);rc(x,X,vy-1.2,T,2.4,'#4a3a20');rc(x,X,vy-.4,T,.8,KO2);if(rnd()<.5){rc(x,X+T*.3,Y,2,T,'#2a3038')}
 rc(x,X,Y,T,1.4,'#0a090d');rc(x,X,Y,1.4,T,'#0a090d');rc(x,X,Y+T-.6,T,.6,'#3a3442');pools.push([X+T/2,vy,14,KO,.2])}
function panelCaidoE(x,X,Y,a,rnd){x.save();x.translate(X,Y);x.rotate(a);rc(x,-15,-8,30,16,O);rc(x,-14,-7,28,14,K3);for(let k=0;k<4;k++)glifo(x,-11+k*6.4,-3,3.4,6,rnd()<.7?KO2:'#4a4030',rnd,K3);rc(x,-14,-7,28,.6,KO2);
 x.strokeStyle='#4a4450';x.lineWidth=.6;x.beginPath();x.moveTo(-14,-7);x.lineTo(-10,-2);x.lineTo(-14,3);x.stroke();x.restore()}
function ojoPintado(x,X,Y,r){alfa(x,.6,()=>{x.strokeStyle='#a83a2e';x.lineWidth=1.4;x.beginPath();x.ellipse(X,Y,r,r*.55,0,0,TAU);x.stroke();ci(x,X,Y,r*.3,'#c8402e');
 ln(x,X+r*.8,Y-r*.6,X+r*1.5,Y-r*1.1,1,'#a83a2e');ln(x,X-r*1.1,Y+r*.7,X-r*1.5,Y+r*.9,1,'#a83a2e')})}
const estacionB=s=>cub(PE2,s,41,{vig:.7,
 suelo(x,p,rnd,pools){const T=40,quitar=new Set();for(let k=0;k<7;k++){const i=(rnd()*15|0),j=(rnd()*8|0),X=WTE+i*T+T/2,Y=WTE+j*T+T/2;if(libre(X,Y,10))quitar.add(i+','+j)}
  sueloObs(x,p,rnd,T,(i,j,t)=>{const k=((i-WTE)/T)+','+((j-WTE)/T);if(quitar.has(k))hueco(x,i,j,t,rnd,pools);else if(rnd()<.08)glifo(x,i+t/2-2,j+t/2-3,4,6,'#4a4030',rnd,p.s[0])});
  /* marcas de botas, hollín y arrastres hacia la puerta de abajo */
  for(let k=0;k<6;k++){const X=60+rnd()*(W-120),Y=60+rnd()*(H-120);alfa(x,.14,()=>{for(let q=0;q<3;q++)el(x,X+(rnd()-.5)*12,Y+(rnd()-.5)*6,4+rnd()*7,2+rnd()*3,'#0a0808',rnd())})}
  for(let k=0;k<4;k++){const X=W/2-50+rnd()*100;alfa(x,.18,()=>{rc(x,X,H/2+40,1.4,H/2-60,'#4a4030');rc(x,X+6,H/2+40,1.4,H/2-60,'#4a4030')})}
  polvo(x,rnd,30,'#4a4440',.25)},
 deco(x,p,rnd,pools){const PP=PAL.pirata;
  /* los paneles de oro arrancados de las paredes, apilados para llevárselos */
  for(const[X,Y]of[[150,68],[W-150,H-68]]){for(let k=0;k<3;k++)panelCaidoE(x,X+(rnd()-.5)*14,Y-k*4+(rnd()-.5)*4,(rnd()-.5)*.5,rnd)}
  for(let k=0;k<3;k++){const X=80+rnd()*(W-160),Y=50+rnd()*(H-100);if(libre(X,Y,20))panelCaidoE(x,X,Y,rnd()*3,rnd)}
  /* cajas y bidones de los piratas */
  for(const[X,Y]of[[38,38],[W-104,H-74]])pilaE(x,X,Y,rnd,PP,3+(rnd()*2|0));
  for(const[X,Y]of[[W-70,64],[64,H-64]])for(let k=0;k<3;k++)bidonE(x,X+(k%2)*11-5,Y+(k>1?10:0),PP.caja[k%3],PP);
  /* el rincón donde duermen: petates, una lona tendida y cajas abiertas con el botín */
  const cx=fx0=>fx0<W/2?200:W-200;const fx0=rnd()<.5?W-120:120,fy0=rnd()<.5?H-110:110;
  for(let k=0;k<2;k++){const X=cx(fx0)-30+k*34,Y=fy0>H/2?H-62:44;rc(x,X-1,Y-1,26,14,O);rc(x,X,Y,24,12,k?'#4a3a2c':'#3a4038');rc(x,X+1,Y+1,7,10,'#5a4a38');for(let q=10;q<24;q+=4)rc(x,X+q,Y,.5,12,'#2a2420')}
  {const X=cx(fx0)-34,Y=fy0>H/2?H-112:72;alfa(x,.85,()=>{x.fillStyle='#5a3a2a';x.beginPath();x.moveTo(X,Y);x.lineTo(X+60,Y-4);x.lineTo(X+64,Y+26);x.lineTo(X+4,Y+30);x.fill()});x.strokeStyle='#2a1a14';x.lineWidth=.6;x.beginPath();x.moveTo(X,Y);x.lineTo(X+64,Y+26);x.moveTo(X+60,Y-4);x.lineTo(X+4,Y+30);x.stroke()}
  for(const[X,Y]of sitiosE(rnd,3)){if(!libre(X,Y,15))continue;rc(x,X-1,Y-1,24,16,O);rc(x,X,Y,22,14,PP.caja[rnd()*3|0]);rc(x,X+2,Y+2,18,10,'#120e0c');for(let q=0;q<4;q++){ci(x,X+5+q*4,Y+6+(q%2)*3,1.6,KO2);rc(x,X+4+q*4,Y+5+(q%2)*3,.8,.8,KL)}pools.push([X+11,Y+7,16,KO,.3])}
  /* el bidón de fuego donde montaron el campamento */
  const fx=fx0,fy=fy0;braseroE(x,fx,fy,pools);for(const[a,b]of[[-16,6],[14,8],[0,-15]])rc(x,fx+a-5,fy+b-2,10,4,'#3a2a24');
  /* cables que salen de los huecos a una batería pirata */
  for(let k=0;k<3;k++){const X=WTE+rnd()*(W-2*WTE),Y=rnd()<.5?WTE+30+rnd()*40:H-WTE-30-rnd()*40;x.strokeStyle=O;x.lineWidth=1.8;x.beginPath();x.moveTo(X,Y);x.bezierCurveTo(X+40,Y+20,X+60,Y-20,X+90+rnd()*40,Y+rnd()*10);x.stroke();x.strokeStyle='#6a3a2a';x.lineWidth=.8;x.stroke()}},
 encima(x,p,rnd,pools){/* paneles de pared: casi todos arrancados (huecos negros), alguno aún encendido */
  rc(x,WTE-1,WTE-1,W-2*WTE+2,1,KO2);rc(x,WTE-1,H-WTE,W-2*WTE+2,1,KO2);
  for(let X=40;X<W-40;X+=48){if(Math.abs(X-W/2)<52)continue;for(const Y of[3,H-17]){rc(x,X-1,Y-.5,30,15,O);if(rnd()<.7){rc(x,X,Y,28,14,'#0c0b0e');x.strokeStyle='#3a3442';x.lineWidth=.5;x.strokeRect(X+.5,Y+.5,27,13);ln(x,X+4,Y+3,X+10,Y+12,.5,'#2a2630')}
   else{rc(x,X,Y,28,14,K3);for(let k=0;k<4;k++)glifo(x,X+3+k*6.4,Y+4,3.4,6,KO,rnd,K3);pools.push([X+14,Y+7,18,KL,.3])}}}
  /* el ojo de Ojo Rojo pintado en la pared y en el suelo, y luces rojas de trabajo */
  for(const[X,Y]of[[W/2-110,10],[W/2+110,H-10]])ojoPintado(x,X,Y,5);ojoPintado(x,rnd()<.5?90:W-90,H/2+70,9);
  for(const[X,Y]of[[WTE+6,WTE+6],[W-WTE-6,WTE+6],[WTE+6,H-WTE-6],[W-WTE-6,H-WTE-6]]){rc(x,X-2,Y-2,4,4,'#ff5a3a');pools.push([X,Y,44,'#ff5a3a',.3])}}});

/* =====================================================================================
   ABORDAJE · nave cazadora del Comprador: negro y oro, su marca de dos puntos de luz
   ===================================================================================== */
const PC={s:['#232127','#211f25','#1e1c22'],junta:'#0e0d11',brillo:'#312e36',rem:'#3c3744',pared:'#121115',pared2:'#1b1a1f',tubo:'#2a2730',luz:'#ffe2a0',alerta:CNO,acento:KL,caja:[CN2,CN3,'#2e2a24'],mancha:'#0a090c'};
/* la marca del Comprador: dos puntos de luz dorada */
function marcaE(x,X,Y,s,pools,f=.45){ci(x,X-s,Y,s*.55+.3,'#4a3a18');ci(x,X+s,Y,s*.55+.3,'#4a3a18');ci(x,X-s,Y,s*.4,KL);ci(x,X+s,Y,s*.4,KL);if(pools)pools.push([X,Y,s*7,KL,f])}
/* jaula de capturas contra la pared: barrotes de oro, y dentro lo que han cazado */
function jaulaC(x,X,Y,w,h,abajo,dentro,rnd,pools){rc(x,X-1,Y-1,w+2,h+2,O);rc(x,X,Y,w,h,'#0e0d11');
 if(dentro===0){/* un pirata de Ojo Rojo, sentado */el(x,X+w/2,Y+h/2+2,6,4,'#3a2c44');ci(x,X+w/2,Y+h/2-3,3.2,'#c8a888');rc(x,X+w/2-3.4,Y+h/2-6.4,6.8,2,'#c8324e')}
 else if(dentro===1){/* un dron de la Armada, apagado */rc(x,X+w/2-6,Y+h/2-4,12,8,AA2);rc(x,X+w/2-6,Y+h/2-4,12,.6,AA1);ci(x,X+w/2,Y+h/2,1.6,'#2a3038');rc(x,X+w/2-10,Y+h/2-1,4,2,AA3);rc(x,X+w/2+6,Y+h/2-1,4,2,AA3)}
 else if(dentro===2){/* un cristal del Velo, aún encendido */x.fillStyle='#7ddcf7';x.beginPath();x.moveTo(X+w/2,Y+h/2-8);x.lineTo(X+w/2+5,Y+h/2);x.lineTo(X+w/2,Y+h/2+8);x.lineTo(X+w/2-5,Y+h/2);x.fill();pools.push([X+w/2,Y+h/2,24,'#7ddcf7',.35])}
 else{/* un huevo del Enjambre */el(x,X+w/2,Y+h/2,5,6.4,'#6a5a48');el(x,X+w/2-1.6,Y+h/2-2,1.6,2.2,'#8a7a62');pools.push([X+w/2,Y+h/2,16,'#b07bff',.3])}
 for(let k=3;k<w;k+=5){rc(x,X+k,Y,1.2,h,KO2);rc(x,X+k,Y,.4,h,KL)}rc(x,X,abajo?Y:Y+h-2,w,2,KO2);rc(x,X,abajo?Y+h-1:Y,w,1,CN3)}
/* red dorada enrollada en el suelo */
function redC(x,X,Y,r,rnd){alfa(x,.85,()=>{x.strokeStyle=KO2;x.lineWidth=.6;for(let k=0;k<4;k++){x.beginPath();x.ellipse(X,Y,r-k*2.2,(r-k*2.2)*.6,rnd()*.4,0,TAU);x.stroke()}
 for(let k=0;k<8;k++){const a=k*.785;ln(x,X,Y,X+Math.cos(a)*r,Y+Math.sin(a)*r*.6,.4,KO2)}});for(let k=0;k<6;k++){const a=k*1.05;ci(x,X+Math.cos(a)*r,Y+Math.sin(a)*r*.6,.8,'#5a5040')}}
const cazadoraA=s=>cub(PC,s,53,{vig:.7,
 suelo(x,p,rnd,pools){/* placas negras con juntas de oro muy finas, en espiga */
  losas(x,p,rnd,24,(i,j,t)=>{if(((i-WTE)/24+(j-WTE)/24)%2)alfa(x,.4,()=>rc(x,i+2,j+2,t-4,t-4,'#1c1a20'));alfa(x,.18,()=>{rc(x,i,j+t-.6,t,.6,KO2)})});
  /* rieles para arrastrar lo cazado hasta las jaulas */
  for(const Y of[H/2-108,H/2+106]){rc(x,WTE,Y,W-2*WTE,2,O);rc(x,WTE,Y+.4,W-2*WTE,1.2,'#3a3442');rc(x,WTE,Y+.4,W-2*WTE,.4,'#6a6070')}
  /* la marca pintada en el suelo, a los lados del centro */
  for(const X of[W/2-150,W/2+150]){alfa(x,.3,()=>{x.strokeStyle=KO2;x.lineWidth=1.6;for(const d of[-9,9]){x.beginPath();x.arc(X+d,H/2,6,0,TAU);x.stroke()}});alfa(x,.18,()=>{ci(x,X-9,H/2,3,KO);ci(x,X+9,H/2,3,KO)})}},
 deco(x,p,rnd,pools){/* jaulas a lo largo de la pared de arriba y de la de abajo (dejando las puertas libres) */
  const cont=baraja([0,1,2,3,0,1,2,3],rnd);let n=0;
  for(const abajo of[0,1]){const Y=abajo?H-WTE-41:WTE+1;for(const[a,b]of[[30,W/2-46],[W/2+46,W-30]]){let X=a;while(X<b-30){const w=Math.min(b-X,[44,56,70][rnd()*3|0]);if(w<30)break;
   if(rnd()<.62){jaulaC(x,X,Y,w-4,40,abajo,cont[n++%8],rnd,pools);pools.push([X+w/2,Y+20,30,KL,.22])}else if(rnd()<.5){/* jaula vacía, con la puerta abierta */rc(x,X,Y,w-4,40,'#16151a');rc(x,X,abajo?Y:Y+38,w-4,2,KO2);for(let k=3;k<12;k+=5)rc(x,X+k,Y,1.2,40,KO2)}
   else{/* ganchos colgados del techo, sobre el suelo libre */for(let k=8;k<w-8;k+=12){const gy=abajo?H-WTE-14:WTE+6;rc(x,X+k,abajo?gy:WTE,.8,8,'#4a4450');x.strokeStyle=KO2;x.lineWidth=.8;x.beginPath();x.arc(X+k+.4,abajo?gy:gy+8,2.4,0,3.14,!abajo);x.stroke()}}X+=w}}}
  /* redes enrolladas, ganchos y cadenas */
  for(const[X,Y]of[[130,H/2-50],[W-130,H/2+50],[W-150,H/2-60]])if(rnd()<.85)redC(x,X+(rnd()-.5)*20,Y,10+rnd()*5,rnd);
  for(const[X,Y]of[[90,H/2+56],[W-90,H/2-56]]){for(let k=0;k<12;k++){x.strokeStyle=k%2?'#5a5040':'#3a3442';x.lineWidth=1.2;x.beginPath();x.ellipse(X+k*3.2,Y+Math.sin(k*.8)*2,1.8,1.1,0,0,TAU);x.stroke()}ci(x,X+40,Y,2.4,KO2)}
  /* lanzas de red en su soporte */
  for(const[X,Y]of[[W/2-160,H/2+70],[W/2+128,H/2-82]]){rc(x,X-1,Y-1,34,12,O);rc(x,X,Y,32,10,CN2);for(let k=0;k<3;k++){rc(x,X+2,Y+2+k*3,28,1.2,'#4a4450');rc(x,X+26,Y+1.6+k*3,4,2,KO)}}},
 encima(x,p,rnd,pools){/* la marca del Comprador sobre cada puerta, y en las paredes */
  for(const[X,Y]of LOCKS){const hz=X===W/2;marcaE(x,hz?X:X,hz?(Y<H/2?Y-9:Y+9):Y-36,2.2,pools,.35)}
  for(const X of[200,W-200])marcaE(x,X,10,2.6,pools,.35)}});

/* la cabina en penumbra: casco en forma de huso con costillas, cápsulas de los cazadores, suelo de escamas en flecha y casi solo la luz de sus marcas */
const PC2={...PC,s:['#2a282f','#27252c','#242229'],brillo:'#36333c'};
const cazadoraB=s=>cub(PC2,s,59,{lamp:false,vig:.9,
 suelo(x,p,rnd,pools){rc(x,WTE,WTE,W-2*WTE,H-2*WTE,p.s[0]);
  /* escamas en flecha que apuntan hacia la proa, como la piel de una raya */
  const dir=rnd()<.5?1:-1;for(let j=WTE;j<H-WTE;j+=12)for(let i=WTE-24;i<W-WTE;i+=16){const o=((j-WTE)/12|0)%2?8:0,X=i+o,Y=j;
   x.fillStyle=p.s[rnd()*3|0];x.beginPath();x.moveTo(X,Y);x.lineTo(X+dir*8,Y+6);x.lineTo(X,Y+12);x.lineTo(X+16,Y+12);x.lineTo(X+16+dir*8,Y+6);x.lineTo(X+16,Y);x.fill();
   x.strokeStyle=p.junta;x.lineWidth=.5;x.beginPath();x.moveTo(X,Y);x.lineTo(X+dir*8,Y+6);x.lineTo(X,Y+12);x.stroke();alfa(x,.6,()=>{x.strokeStyle=p.brillo;x.beginPath();x.moveTo(X+1,Y+.5);x.lineTo(X+dir*8+1,Y+6);x.stroke()})}
  /* flechas de guía doradas por el eje de la nave, hacia la proa */
  for(let X=WTE+30;X<W-WTE-30;X+=26){if(Math.abs(X-W/2)<30)continue;alfa(x,.4,()=>{x.strokeStyle=KO2;x.lineWidth=1.2;x.beginPath();x.moveTo(X-dir*3,H/2-4);x.lineTo(X+dir*3,H/2);x.lineTo(X-dir*3,H/2+4);x.stroke()})}
  polvo(x,rnd,20,'#3a3442',.3);x.cdir=dir},
 deco(x,p,rnd,pools){const dir=x.cdir;
  /* el casco se cierra hacia proa y popa: rincones curvos grandes */
  for(const[X,Y,a0]of[[WTE,WTE,0],[W-WTE,WTE,1.571],[W-WTE,H-WTE,3.142],[WTE,H-WTE,4.712]]){x.fillStyle=O;x.beginPath();x.moveTo(X,Y);x.arc(X,Y,58,a0,a0+1.571);x.fill();x.fillStyle=CN1;x.beginPath();x.moveTo(X,Y);x.arc(X,Y,56,a0,a0+1.571);x.fill();
   x.strokeStyle=CN3;x.lineWidth=.6;for(const r of[44,30]){x.beginPath();x.arc(X,Y,r,a0+.1,a0+1.47);x.stroke()}x.strokeStyle=KO2;x.lineWidth=.8;x.beginPath();x.arc(X,Y,53,a0+.12,a0+1.45);x.stroke();marcaE(x,X+Math.cos(a0+.785)*38,Y+Math.sin(a0+.785)*38,1.6,pools,.4)}
  /* costillas que entran desde arriba y desde abajo y, entre ellas, las cápsulas donde duermen los cazadores */
  const xs=[100,170,240,W-240,W-170,W-100];
  for(const s of[1,-1]){const Y0=s>0?WTE:H-WTE;
   for(let k=0;k<xs.length-1;k++){if(k===2)continue;const X=(xs[k]+xs[k+1])/2;if(rnd()<.25){rc(x,X-12,s>0?Y0:Y0-10,24,10,'#141317');continue}
    el(x,X,Y0+s*12,13,9,O);el(x,X,Y0+s*12,12,8,CN2);el(x,X,Y0+s*11,9,5,'#3a3442');el(x,X-2,Y0+s*10,4,2,'#4a4652');x.strokeStyle=KO2;x.lineWidth=.6;x.beginPath();x.ellipse(X,Y0+s*12,12,8,0,0,TAU);x.stroke();ci(x,X+9,Y0+s*12,.9,KL);pools.push([X,Y0+s*12,18,KL,.25])}
   for(const X of xs){const prof=34+rnd()*8;x.fillStyle=O;x.beginPath();x.moveTo(X-10,Y0);x.quadraticCurveTo(X,Y0+s*(prof+3),X+10,Y0);x.fill();x.fillStyle=CN2;x.beginPath();x.moveTo(X-8,Y0);x.quadraticCurveTo(X,Y0+s*prof,X+8,Y0);x.fill();
    x.strokeStyle=CN3;x.lineWidth=.8;x.beginPath();x.moveTo(X-6,Y0);x.quadraticCurveTo(X-1,Y0+s*(prof-4),X+5,Y0);x.stroke();marcaE(x,X,Y0+s*(prof*.42),1.5,pools,.45)}}
  /* el comunicador del Comprador: un pedestal negro con sus dos luces, del que sale su voz */
  const cx=W/2+dir*175,cy=H/2+(rnd()<.5?-1:1)*(40+rnd()*20);el(x,cx+2,cy+4,15,8,'#08070a');ci(x,cx,cy,13,O);ci(x,cx,cy,12,CN1);x.strokeStyle=KO2;x.lineWidth=.8;x.beginPath();x.arc(cx,cy,9,0,TAU);x.stroke();
  marcaE(x,cx,cy,3,null);pools.push([cx,cy,60,KL,.5]);alfa(x,.3,()=>{x.strokeStyle=KL;x.lineWidth=.5;for(const r of[17,22,27]){x.beginPath();x.arc(cx,cy,r,-.6,.6);x.stroke();x.beginPath();x.arc(cx,cy,r,2.54,3.74);x.stroke()}});
  /* asientos de los cazadores, en fila a popa, y un armero de redes y lanzas */
  const px=W/2-dir*190;for(const Y of[H/2-70,H/2+52]){for(let k=0;k<2;k++){const X=px+k*24-12;rc(x,X-1,Y-1,20,18,O);rc(x,X,Y,18,16,CN2);rc(x,X+2,Y+2,14,9,CN3);rc(x,X,Y,18,.6,KO2)}}
  {const X=W/2+dir*150-16,Y=H/2+(cy<H/2?55:-70);rc(x,X-1,Y-1,34,14,O);rc(x,X,Y,32,12,CN2);for(let k=0;k<3;k++){rc(x,X+2,Y+2+k*3.4,28,1.2,'#4a4450');rc(x,X+26,Y+1.6+k*3.4,4,2,KO)}}
  for(const[X,Y]of[[W/2-dir*120,H/2+(rnd()<.5?-75:75)]])redC(x,X,Y,9,rnd)},
 encima(x,p,rnd,pools){/* filas de dos puntos en las paredes: parecen ojos que miran */
  for(let X=90;X<W-80;X+=36){if(Math.abs(X-W/2)<50)continue;marcaE(x,X,9,1.2,pools,.3);marcaE(x,X,H-9,1.2,pools,.3)}
  for(let Y=90;Y<H-80;Y+=36){if(Math.abs(Y-H/2)<50)continue;marcaE(x,9,Y,1.2,pools,.3);marcaE(x,W-9,Y,1.2,pools,.3)}}});

/* =====================================================================================
   TIERRA · el jardín precursor
   ===================================================================================== */
function terreno(x,rp,rnd,fr=1){const s0=rnd()*10;pixR(x,0,0,W,H,(X,Y,I,J)=>{const n=Math.sin(X*.035*fr+s0)*Math.cos(Y*.05*fr)+Math.sin((X+Y)*.014+s0)*.8+Math.sin(X*.2+Y*.12)*.22+Math.sin(X*.8+Y*.33)*Math.sin(Y*.7-X*.3)*.1;
 const v=(n+2)/4*4;let k=v|0;if(dith(I,J,v-k))k++;return rp[Math.max(0,Math.min(4,k))]})}
/* copa de un árbol precursor vista desde arriba: hojas de cristal verdoso y frutos de luz dorada */
function arbolJ(x,X,Y,r,rnd,pools,seco){el(x,X+r*.3,Y+r*.35,r*1.05,r*.8,'#0c140f');const cs=seco?['#3a3424','#4a4230','#5a5038']:['#1e3a30','#28483a','#345a48'];
 for(let k=0;k<9;k++){const a=rnd()*TAU,d=rnd()*r*.55;ci(x,X+Math.cos(a)*d,Y+Math.sin(a)*d,r*(.45+rnd()*.2),cs[0])}
 for(let k=0;k<9;k++){const a=rnd()*TAU,d=rnd()*r*.45;ci(x,X+Math.cos(a)*d-r*.12,Y+Math.sin(a)*d-r*.12,r*(.3+rnd()*.15),cs[1])}
 for(let k=0;k<7;k++){const a=rnd()*TAU,d=rnd()*r*.4;ci(x,X+Math.cos(a)*d-r*.25,Y+Math.sin(a)*d-r*.25,r*(.14+rnd()*.1),cs[2])}
 if(!seco)for(let k=0;k<6;k++){const a=rnd()*TAU,d=r*(.3+rnd()*.5);ci(x,X+Math.cos(a)*d,Y+Math.sin(a)*d,1.2,KL);pools.push([X+Math.cos(a)*d,Y+Math.sin(a)*d,10,KL,.35])}
 if(!seco)pools.push([X,Y,r*1.6,'#9affd0',.15])}
/* flor de luz: pétalos blancos y dorados que alumbran el suelo */
function florJ(x,X,Y,r,pools){for(let k=0;k<6;k++){const a=k*1.047;el(x,X+Math.cos(a)*r*.6,Y+Math.sin(a)*r*.6,r*.55,r*.28,'#d8d0b0',a)}
 for(let k=0;k<6;k++){const a=k*1.047+.52;el(x,X+Math.cos(a)*r*.35,Y+Math.sin(a)*r*.35,r*.35,r*.18,KB,a)}ci(x,X,Y,r*.22,KO);pools.push([X,Y,r*4,KB,.4])}
/* el jardín cuidado: dentro del Arca, una plaza de piedra dorada, caminos, canales de luz y bancales con árboles */
const jardinA=s=>{const rnd=rngE(s*313+71),[c,x]=cv2(W,H),pools=[];
 terreno(x,['#18261f','#1c2c24','#20322a','#25382f','#2a3e34'],rnd);
 const X0=W/2,Y0=H/2,PIEDRA=['#3e3828','#433c2c','#4a4230'];
 /* bancales: cuatro grandes recuadros con hileras de plantas de cristal */
 const banc=[[34,30,W/2-78,H/2-58],[W/2+44,30,W/2-78,H/2-58],[34,H/2+28,W/2-78,H/2-58],[W/2+44,H/2+28,W/2-78,H/2-58]];
 for(const[a,b,w,h]of banc){alfa(x,.5,()=>rc(x,a,b,w,h,'#14201a'));for(let j=b+10;j<b+h-4;j+=14)for(let i=a+8;i<a+w-6;i+=9+rnd()*4){const v=rnd();if(v<.3)continue;
   x.strokeStyle=v<.6?'#30584a':'#3a6656';x.lineWidth=.9;x.beginPath();x.moveTo(i,j);x.lineTo(i-1.6,j-4);x.moveTo(i,j);x.lineTo(i+1.6,j-4);x.moveTo(i,j);x.lineTo(i,j-5);x.stroke();if(v>.9){rc(x,i-.5,j-5.6,1,1,KL)}}
  /* canal de luz alrededor de cada bancal */
  x.strokeStyle=O;x.lineWidth=3.4;x.strokeRect(a-2,b-2,w+4,h+4);x.strokeStyle='#5a8a98';x.lineWidth=2;x.strokeRect(a-2,b-2,w+4,h+4);x.strokeStyle='#bfe8f0';x.lineWidth=.5;alfa(x,.7,()=>x.strokeRect(a-2.5,b-2.5,w+5,h+5));
  x.strokeStyle=KO2;x.lineWidth=.6;x.strokeRect(a-4.2,b-4.2,w+8.4,h+8.4);pools.push([a+w/2,b-2,50,'#9fe0ec',.18],[a+w/2,b+h+2,50,'#9fe0ec',.18])}
 /* caminos de piedra dorada en cruz, hasta los bordes */
 for(const[a,b,w,h]of[[X0-22,0,44,H],[0,Y0-15,W,30]]){rc(x,a,b,w,h,PIEDRA[1]);for(let k=0;k<(w>h?w:h);k+=12){const P=PIEDRA[rnd()*3|0];w>h?rc(x,a+k+.5,b+.5,11,h-1,P):rc(x,a+.5,b+k+.5,w-1,11,P)}
  w>h?(rc(x,a,b,w,.8,KO2),rc(x,a,b+h-.8,w,.8,KO2)):(rc(x,a,b,.8,h,KO2),rc(x,a+w-.8,b,.8,h,KO2))}
 /* la plaza del centro: losas en anillo y un mosaico de glifos a ras de suelo */
 ci(x,X0,Y0,74,'#2a2618');ci(x,X0,Y0,73,PIEDRA[0]);for(let r=72;r>20;r-=13)for(let a=0;a<TAU;a+=10/r){x.fillStyle=PIEDRA[rnd()*3|0];x.beginPath();x.arc(X0,Y0,r,a,a+9/r);x.arc(X0,Y0,r-12,a+9/r,a,true);x.fill()}
 alfa(x,.5,()=>{x.strokeStyle=KO2;x.lineWidth=.8;for(const r of[72,46,20]){x.beginPath();x.arc(X0,Y0,r,0,TAU);x.stroke()}});
 for(let k=0;k<16;k++){const a=k*TAU/16;alfa(x,.6,()=>glifo(x,X0+Math.cos(a)*59-1.5,Y0+Math.sin(a)*59-2,3,4,KO2,rnd,PIEDRA[0]))}
 /* en medio, a ras de suelo, el símbolo de la llave en mosaico de oro */
 alfa(x,.55,()=>{x.fillStyle=KO2;x.beginPath();for(let k=0;k<12;k++){const a=-1.571+k*.524,r=k%2?7:16;x.lineTo(X0+Math.cos(a)*r,Y0+Math.sin(a)*r)}x.fill()});alfa(x,.5,()=>ci(x,X0,Y0,4,KO));pools.push([X0,Y0,70,KB,.18]);
 /* árboles en las esquinas de los bancales, lejos de la plaza */
 for(const[a,b]of[[70,62],[W-70,62],[70,H-62],[W-70,H-62],[W/2-130,72],[W/2+130,H-72]])if(rnd()<.9)arbolJ(x,a+(rnd()-.5)*14,b+(rnd()-.5)*10,16+rnd()*7,rnd,pools,false);
 /* farolas de oro en los cruces de los caminos */
 for(const[a,b]of[[X0-30,22],[X0+30,22],[X0-30,H-22],[X0+30,H-22],[22,Y0-22],[22,Y0+22],[W-22,Y0-22],[W-22,Y0+22]]){ci(x,a,b,3.4,O);ci(x,a,b,2.8,K3);ci(x,a,b,1.6,KL);pools.push([a,b,26,KL,.35])}
 pools.push([W/2,-40,260,KB,.16]);light(x,W,H,pools,.5);return c};
/* raíz que se estrecha: de un punto a otro con una curva, gruesa al principio y fina al final */
function raiz(x,X,Y,a,L,w,rnd,n=0){const X2=X+Math.cos(a)*L,Y2=Y+Math.sin(a)*L,cx=(X+X2)/2+(rnd()-.5)*L*.5,cy=(Y+Y2)/2+(rnd()-.5)*L*.5;
 for(const[k,col]of[[1.5,'#0c0c08'],[1,'#3e3020'],[.45,'#6a5634']]){x.strokeStyle=col;x.lineCap='round';
  for(let t=0;t<1;t+=.1){const P=u=>[(1-u)*(1-u)*X+2*(1-u)*u*cx+u*u*X2,(1-u)*(1-u)*Y+2*(1-u)*u*cy+u*u*Y2],[a1,b1]=P(t),[a2,b2]=P(t+.1);x.lineWidth=Math.max(.5,w*(1-t*.8)*k);x.beginPath();x.moveTo(a1,b1);x.lineTo(a2,b2);x.stroke()}}
 x.lineCap='butt';if(n<2)for(let k=0;k<2;k++)if(rnd()<.7){const t=.3+rnd()*.5,u=t,px=(1-u)*(1-u)*X+2*(1-u)*u*cx+u*u*X2,py=(1-u)*(1-u)*Y+2*(1-u)*u*cy+u*u*Y2;raiz(x,px,py,a+(rnd()-.5)*1.6,L*.45,w*.5,rnd,n+1)}}
/* el jardín asilvestrado: el pavimento de obsidiana medio tapado por el musgo, raíces de un árbol enorme, hojarasca dorada, columnas caídas y un estanque con flores de luz */
const jardinB=s=>{const rnd=rngE(s*313+97),[c,x]=cv2(W,H),pools=[];
 terreno(x,['#161c16','#1a221a','#1e281e','#232e22','#283426'],rnd,1.4);
 /* el pavimento: losas grandes, apagadas; faltan muchas y en las juntas crece el musgo */
 const T=44;for(let j=-10;j<H;j+=T)for(let i=-20+(((j+10)/T|0)%2)*22;i<W;i+=T){if(rnd()<.38)continue;const c0=['#24252a','#272830','#222328'][rnd()*3|0];
  alfa(x,.7,()=>rc(x,i+1,j+1,T-2,T-2,c0));rc(x,i+1,j+1,T-2,.6,'#30313a');if(rnd()<.3)alfa(x,.5,()=>rc(x,i+1,j+T/2,T-2,.6,KO2));
  if(rnd()<.35){x.strokeStyle='#131512';x.lineWidth=.6;x.beginPath();x.moveTo(i+rnd()*T,j+1);x.lineTo(i+T*.5+(rnd()-.5)*8,j+T*.5);x.lineTo(i+rnd()*T,j+T-1);x.stroke()}
  if(rnd()<.6)alfa(x,.5,()=>{const cx0=i+(rnd()<.5?1:T-1),cy0=j+(rnd()<.5?1:T-1);for(let k=0;k<4;k++)ci(x,cx0+(rnd()-.5)*8,cy0+(rnd()-.5)*8,1.4+rnd()*2.2,k%2?'#2e4a2a':'#365834')})}
 /* el árbol enorme, en una esquina, del que salen las raíces */
 const ax=rnd()<.5?-10:W+10,ay=rnd()<.5?-10:H+10,ang=Math.atan2(H/2-ay,W/2-ax);
 for(let k=0;k<7;k++)raiz(x,ax,ay,ang+(k-3)*.28+(rnd()-.5)*.1,150+rnd()*110,9,rnd);
 const tx=ax+Math.cos(ang)*45,ty=ay+Math.sin(ang)*45;alfa(x,.5,()=>el(x,tx+10,ty+12,62,56,'#0c100a'));
 for(let k=0;k<7;k++){const a=rnd()*TAU,d=rnd()*36;ci(x,tx+Math.cos(a)*d,ty+Math.sin(a)*d,34+rnd()*18,['#2a2a1c','#34321e','#3e3a22'][k%3])}
 for(let k=0;k<16;k++){const a=rnd()*TAU,d=10+rnd()*50;ci(x,tx+Math.cos(a)*d-8,ty+Math.sin(a)*d-8,7+rnd()*9,['#4a4224','#5a4e2a','#6a5a30'][k%3])}
 for(let k=0;k<10;k++){const a=ang+(rnd()-.5)*1.4,d=40+rnd()*70,X=ax+Math.cos(a)*d,Y=ay+Math.sin(a)*d;ci(x,X,Y,1.4,KL);pools.push([X,Y,12,KL,.35])}
 /* hojarasca dorada, más espesa bajo el árbol */
 for(let k=0;k<340;k++){const cerca=rnd()<.55,a=ang+(rnd()-.5)*1.6,d=cerca?60+rnd()*170:0,X=cerca?ax+Math.cos(a)*d:rnd()*W,Y=cerca?ay+Math.sin(a)*d:rnd()*H;
  alfa(x,.75,()=>el(x,X,Y,1.4,.7,['#8a6a2a','#a8842e','#6a5022','#c9a24a'][rnd()*4|0],rnd()*3))}
 /* el estanque viejo en la esquina contraria: agua oscura con flores de luz */
 const px=W-ax<W/2?110:W-110,py=H-ay<H/2?95:H-95;el(x,px,py,62,34,'#0c0c0a');el(x,px,py,60,32,'#3a3a40');el(x,px,py,56,29,'#0e1a1e');el(x,px-10,py-6,30,12,'#122428');
 alfa(x,.6,()=>{x.strokeStyle=KO2;x.lineWidth=.6;x.beginPath();x.ellipse(px,py,58,30.5,0,0,TAU);x.stroke()});
 for(let k=0;k<5;k++){const a=rnd()*TAU,d=rnd()*.7,X=px+Math.cos(a)*44*d,Y=py+Math.sin(a)*22*d;el(x,X,Y,5,3.4,'#1e3a26');florJ(x,X+1,Y-1,3+rnd()*1.6,pools)}
 /* columnas caídas, partidas en trozos */
 for(const[X,Y]of sitiosE(rnd,3)){if(Math.hypot(X-px,Y-py)<80||Math.hypot(X-ax,Y-ay)<110)continue;const a=rnd()*3.14,L=44+rnd()*20;x.save();x.translate(X,Y);x.rotate(a);rc(x,-L/2+2,-4,L,13,'#0a0c0a');
  for(const[a0,a1]of[[-L/2,-4],[0,L/2]]){rc(x,a0,-6,a1-a0,12,K3);rc(x,a0,-6,a1-a0,2.4,K4);rc(x,a0,4,a1-a0,2,K1);for(let k=a0+5;k<a1-2;k+=9)rc(x,k,-6,1.4,12,KO2)}
  alfa(x,.8,()=>{for(let k=0;k<6;k++)el(x,-L/2+rnd()*L,-6+rnd()*12,2+rnd()*2,1.4,'#3a6a40',rnd()*3)});x.restore()}
 /* flores de luz sueltas entre las losas */
 for(const[X,Y]of sitiosE(rnd,5))if(Math.hypot(X-ax,Y-ay)>120)florJ(x,X,Y,3.4+rnd()*2,pools);
 for(let k=0;k<24;k++){const X=rnd()*W,Y=rnd()*H;rc(x,X,Y,.8,.8,KL);pools.push([X,Y,6,KL,.3])}
 light(x,W,H,pools,.75);return c};

/* =====================================================================================
   ESPACIO · una vista nueva de cada sector del Arca
   ===================================================================================== */
function espacio(s,sal,neb,dib,vig=.45){const rnd=rngE(s*131+sal),[c,x]=cv2(W,H),pools=[];
 pixR(x,0,0,W,H,(X,Y,i,j)=>dith(i>>1,j>>1,Y/H*.8)?'#0a0d13':'#06080b');
 nebulaE(x,W*.24+rnd()*60,H*.3+rnd()*40,W*.2,neb[0],rnd);nebulaE(x,W*.7-rnd()*60,H*.66,W*.24,neb[1],rnd);
 for(let i=0;i<700;i++){const X=rnd()*W,Y=rnd()*H;x.fillStyle=['#2a3040','#4a5464','#8a96a6','#d8e0e8','#e8d0a0'][rnd()*5|0];x.fillRect((X*2|0)/2,(Y*2|0)/2,i%11===0?1:.5,i%11===0?1:.5)}
 dib(x,rnd,pools);light(x,W,H,pools,vig);return c}
const NEB14=ESP_EXTRA[14].neb,NEB15=ESP_EXTRA[15].neb,NEB16=ESP_EXTRA[16].neb;
/* crucero de la Armada visto desde arriba, pequeño (escala k), con luces de posición */
function crucero(x,X,Y,k,d,pools){const P=(a,b)=>[X+a*k*d,Y+b*k];siluetaE(x,[P(-40,0),P(-26,-7),P(20,-6),P(42,0),P(20,6),P(-26,7)],'#121820','#2a3644');siluetaE(x,[P(-12,-7),P(4,-12),P(12,-6)],'#141c26','#2a3644');siluetaE(x,[P(-12,7),P(4,12),P(12,6)],'#141c26','#2a3644');
 x.fillStyle='#7fd8ff';for(let i=0;i<5;i++)x.fillRect(...P(-28+i*12,-.3),.6,.5);x.fillStyle='#ff6a4a';x.fillRect(...P(42,-.3),.7,.7);pools.push([...P(-42,0),14*k+6,'#7fd8ff',.35])}
const esp1A=s=>espacio(s,301,NEB14,(x,rnd,pools)=>{/* el bloqueo: una fila de cruceros de la Armada cierra el paso, con focos que barren */
 const d=rnd()<.5?1:-1,y0=H*(.18+rnd()*.1),y1=H*(.38+rnd()*.12);
 for(let i=0;i<7;i++){const t=i/6,X=W*.08+t*W*.84,Y=y0+(y1-y0)*t+(rnd()-.5)*14,k=.55+t*.35*(d>0?1:-1)+(d>0?0:.35);
  if(i%2===0)alfa(x,.045,()=>{x.fillStyle='#9fd8ff';x.beginPath();x.moveTo(X,Y);const a=.9+rnd()*1.3,L=220+rnd()*120;x.lineTo(X+Math.cos(a-.07)*L,Y+Math.sin(a-.07)*L);x.lineTo(X+Math.cos(a+.07)*L,Y+Math.sin(a+.07)*L);x.fill()});crucero(x,X,Y,k,d,pools)}
 /* cazas de patrulla, luces sueltas */
 for(let i=0;i<14;i++){const X=rnd()*W,Y=rnd()*H;x.fillStyle=rnd()<.7?'#9fd8ff':'#ff6a4a';x.fillRect(X,Y,.8,.8);pools.push([X,Y,7,'#9fd8ff',.3])}
 /* la red de balizas entre cruceros */
 alfa(x,.18,()=>{x.strokeStyle='#7fd8ff';x.lineWidth=.4;x.setLineDash([3,4]);x.beginPath();x.moveTo(W*.08,y0);x.lineTo(W*.92,y1);x.stroke();x.setLineDash([])})});
/* fragmento de ruina precursora a la deriva: bloque de obsidiana con banda y glifos de oro */
function bloqueR(x,X,Y,L,a,rnd,pools){x.save();x.translate(X,Y);x.rotate(a);const h=L*(.28+rnd()*.12);siluetaE(x,[[-L/2,-h/2],[L/2-rnd()*L*.2,-h/2],[L/2,-h*.1],[L/2-L*.1,h/2],[-L/2+rnd()*L*.15,h/2]],'#0e0c12','#2a2630');
 rc(x,-L/2+3,-h/2+1,L*.7,h*.22,'#1a1820');const bx=-L*.1+rnd()*L*.2;alfa(x,.7,()=>rc(x,bx,-h/2,2,h,KO2));for(let k=0;k<3;k++)if(rnd()<.7){alfa(x,.6,()=>glifo(x,-L/2+5+k*5,-1.5,2.4,3,KO,rnd,'#0e0c12'))}x.restore();if(rnd()<.6)pools.push([X,Y,L*.6,KO,.15])}
const esp1B=s=>espacio(s,307,NEB14,(x,rnd,pools)=>{/* las ruinas a la deriva: pilares de la Antesala flotando en una corriente de polvo de hueso */
 const sube=rnd()<.5,fy=t=>sube?H*.85-t*H*.7:H*.15+t*H*.7;
 for(let i=0;i<1400;i++){const t=rnd(),X=t*W,Y=fy(t)+(rnd()+rnd()-1)*60+Math.sin(t*8)*14;x.fillStyle=rnd()<.6?'#2e2c26':'#4a4638';x.fillRect(X,Y,rnd()<.15?1:.5,.5)}
 /* bloques grandes y pequeños, más cerca de la corriente */
 for(let i=0;i<9;i++){const t=rnd(),X=t*W,Y=fy(t)+(rnd()-.5)*220,L=i<3?50+rnd()*30:12+rnd()*22;bloqueR(x,X,Y,L,rnd()*3.14,rnd,pools)}
 /* el Arca, muy lejos: un punto de oro con una cruz de luz */
 const ax=rnd()<.5?W*.86:W*.14,ay=H*(.14+rnd()*.12);ci(x,ax,ay,2,KL);ci(x,ax,ay,.8,'#ffffff');alfa(x,.35,()=>{rc(x,ax-26,ay-.25,52,.5,KL);rc(x,ax-.25,ay-16,.5,32,KL)});alfa(x,.25,()=>{x.strokeStyle=KO2;x.lineWidth=.6;x.beginPath();x.ellipse(ax,ay,12,4,.2,0,TAU);x.stroke()});pools.push([ax,ay,60,KO,.22])});
const esp2A=s=>espacio(s,401,NEB15,(x,rnd,pools)=>{/* bajo el anillo: una sola banda, cerca, que cruza la vista con sus segmentos y luces */
 const arriba=rnd()<.5,cy=arriba?-H*1.55:H*2.55,cx=W*(.35+rnd()*.3),R=H*1.75,a0=arriba?.2:3.34;const dA=(a,b,rr,w,col,al)=>alfa(x,al,()=>{x.strokeStyle=col;x.lineWidth=w;x.beginPath();x.arc(cx,cy,rr,a,b);x.stroke()});
 dA(a0,a0+2.74,R,46,'#0e0c12',1);dA(a0,a0+2.74,R-14,14,'#19171e',1);dA(a0,a0+2.74,R+12,6,'#131118',1);dA(a0,a0+2.74,R+23,1,KO2,.6);dA(a0,a0+2.74,R-23,1,KO2,.6);dA(a0,a0+2.74,R+5,.5,'#2a2630',.8);
 for(let a=a0;a<a0+2.74;a+=.016){const c=Math.cos(a),s=Math.sin(a),X1=cx+c*(R-23),Y1=cy+s*(R-23),X2=cx+c*(R+23),Y2=cy+s*(R+23);if(X1<-20||X1>W+20)continue;alfa(x,.5,()=>ln(x,X1,Y1,X2,Y2,.6,'#24222a'));
  if(rnd()<.35){const X=cx+c*(R+18),Y=cy+s*(R+18);rc(x,X,Y,.8,.8,KL);pools.push([X,Y,6,KL,.3])}if(rnd()<.12){const X=cx+c*(R-8),Y=cy+s*(R-8);alfa(x,.6,()=>glifo(x,X-1,Y-1.5,2,3,KO2,rnd,'#16141a'))}}
 /* otro anillo, lejos y finito, cruzando al revés */
 alfa(x,.3,()=>{x.strokeStyle=KO2;x.lineWidth=1.4;x.beginPath();x.ellipse(W*.5,arriba?H*1.8:-H*.8,W*.9,H*1.2,(rnd()-.5)*.3,0,TAU);x.stroke()});
 /* módulos sobre la banda, de trecho en trecho */
 for(let a=a0+.1+rnd()*.1;a<a0+2.7;a+=.14+rnd()*.12){const X=cx+Math.cos(a)*(R-30),Y=cy+Math.sin(a)*(R-30);if(X<0||X>W||Y<0||Y>H)continue;x.save();x.translate(X,Y);x.rotate(a+1.571);rc(x,-5,-3,10,6,'#141218');rc(x,-5,-3,10,.6,'#2a2630');rc(x,-1,-1,2,2,KL);x.restore();pools.push([X,Y,10,KL,.35])}});
/* estación precursora: un módulo octogonal de obsidiana con anillo de oro; a veces abierta y con luces rojas de los piratas */
function estacionR(x,X,Y,r,rota,rnd,pools){/* brazos con paneles */for(const a of[-.2,2.94]){const c=Math.cos(a),s=Math.sin(a);x.strokeStyle='#1a1820';x.lineWidth=2;x.beginPath();x.moveTo(X+c*r*.8,Y+s*r*.6);x.lineTo(X+c*r*1.9,Y+s*r*1.4);x.stroke();
  x.save();x.translate(X+c*r*1.9,Y+s*r*1.4);x.rotate(a);rc(x,-3,-r*.5,6,r,'#16141a');for(let k=0;k<3;k++)rc(x,-2.4,-r*.45+k*r*.33,4.8,r*.26,rota?'#1e1c22':'#2a2438');rc(x,-3,-r*.5,6,.6,KO2);x.restore()}
 const oct=k=>[X+Math.cos(k*.785+.39)*r,Y+Math.sin(k*.785+.39)*r*.8];siluetaE(x,[0,1,2,3,4,5,6,7].map(oct),'#100e14','#2a2630');
 alfa(x,.7,()=>{x.strokeStyle=KO2;x.lineWidth=1;x.beginPath();x.ellipse(X,Y,r*1.35,r*.42,-.2,0,TAU);x.stroke()});ci(x,X,Y,r*.3,'#1a1820');
 for(let k=0;k<8;k++){const[a,b]=oct(k);rc(x,a-.4,b-.4,.8,.8,rota?'#4a4030':KL)}
 for(const s of[-1,1]){rc(x,X+s*r-(s<0?r*.5:0),Y-1,r*.5,2,'#16141a')}
 if(rota){x.fillStyle='#06070a';x.beginPath();x.moveTo(X+r*.2,Y-r*.8);x.lineTo(X+r*.7,Y-r*.2);x.lineTo(X+r*.1,Y);x.fill();for(let k=0;k<8;k++){rc(x,X+r*.4+(rnd()-.2)*r,Y-r*.4-(rnd())*r*.6,1,1,'#3a3442')}
  for(let k=0;k<3;k++){const a=rnd()*TAU;rc(x,X+Math.cos(a)*r*.7,Y+Math.sin(a)*r*.5,.8,.8,'#ff5a3a');pools.push([X+Math.cos(a)*r*.7,Y+Math.sin(a)*r*.5,10,'#ff5a3a',.4])}}
 else{ci(x,X,Y,r*.14,KL);pools.push([X,Y,r*1.6,KO,.2])}}
const esp2B=s=>espacio(s,409,NEB15,(x,rnd,pools)=>{/* estaciones a la deriva entre anillos finos; en una ya han entrado los piratas */
 for(let k=0;k<3;k++)alfa(x,.22,()=>{x.strokeStyle=KO2;x.lineWidth=.8;x.beginPath();x.ellipse(W*(.3+rnd()*.4),H*(rnd()<.5?-1.2:2.2),W*(.8+rnd()*.3),H*(1.4+rnd()*.3),(rnd()-.5)*.3,0,TAU);x.stroke()});
 const sitios=[[W*.16,H*.22],[W*.82,H*.3],[W*.24,H*.8],[W*.76,H*.82]].sort(()=>rnd()-.5),rota=rnd()*3|0;
 sitios.slice(0,3).forEach(([X,Y],k)=>estacionR(x,X+(rnd()-.5)*30,Y+(rnd()-.5)*20,k===0?30+rnd()*8:16+rnd()*10,k===rota,rnd,pools));
 /* chatarra que suelta la estación saqueada */
 {const[X,Y]=sitios[rota];for(let k=0;k<14;k++){const a=rnd()*TAU,d=30+rnd()*60;rc(x,X+Math.cos(a)*d,Y+Math.sin(a)*d*.7,1+rnd()*2,.8,rnd()<.5?'#3a3442':'#4a4030')}}
 for(let i=0;i<40;i++){x.fillStyle=rnd()<.5?'#3a3442':'#4a4030';x.fillRect(rnd()*W,rnd()*H,.8,.6)}});
const esp3A=s=>espacio(s,503,NEB16,(x,rnd,pools)=>{/* ante la puerta: una raja vertical de luz blanca en un muro de oro, con columnas de glifos */
 const d=rnd()<.5?1:-1,PX=d>0?W*.9:W*.1;
 for(let k=0;k<5;k++){const X=PX-d*(30+k*34),h=H*(.9-k*.12);alfa(x,.5-k*.07,()=>{rc(x,X-3,H/2-h/2,6,h,'#1a140c');rc(x,X-.5,H/2-h/2,1,h,KO2)})}
 alfa(x,.55,()=>rc(x,PX-6,0,12,H,'#2a2014'));alfa(x,.7,()=>rc(x,PX-2,0,4,H,'#c9a24a'));rc(x,PX-.6,0,1.2,H,KB);
 /* el resplandor que sale de la raja: un abanico suave */
 {const g=x.createLinearGradient(PX,0,PX-d*260,0);g.addColorStop(0,'rgba(255,244,208,.16)');g.addColorStop(1,'rgba(255,244,208,0)');x.fillStyle=g;x.fillRect(Math.min(PX,PX-d*260),0,260,H)}
 for(let k=0;k<4;k++){const y0=H*(.15+rnd()*.7),a=(d>0?3.14:0)+(rnd()-.5)*.5,L=160+rnd()*140;alfa(x,.03,()=>{x.fillStyle=KB;x.beginPath();x.moveTo(PX,y0-3);x.lineTo(PX+Math.cos(a-.06)*L,y0+Math.sin(a-.06)*L);x.lineTo(PX+Math.cos(a+.06)*L,y0+Math.sin(a+.06)*L);x.lineTo(PX,y0+3);x.fill()})}
 for(let k=0;k<5;k++)pools.push([PX,H*(.1+k*.2),70,KB,.3]);
 /* columnas de glifos que flotan */
 for(let k=0;k<5;k++){const X=W*(.1+rnd()*.8),Y=H*(.1+rnd()*.5),n=4+(rnd()*6|0);if(Math.abs(X-PX)<60)continue;for(let i=0;i<n;i++)alfa(x,.55,()=>glifo(x,X,Y+i*5,2.4,3.4,i%2?KO:KO2,rnd,'#0a0d13'));pools.push([X,Y+n*2.5,14,KL,.22])}});
const esp3B=s=>espacio(s,509,NEB16,(x,rnd,pools)=>{/* las galerías: una nave interior que se pierde a lo lejos, con hileras de luces */
 const vx=W*(.35+rnd()*.3),vy=H*(.35+rnd()*.3);
 alfa(x,.22,()=>{x.strokeStyle=KO2;x.lineWidth=.6;for(let k=0;k<16;k++){const a=k*TAU/16+.1;x.beginPath();x.moveTo(vx,vy);x.lineTo(vx+Math.cos(a)*900,vy+Math.sin(a)*900);x.stroke()}});
 const arco=(f,w)=>{x.lineWidth=w;x.beginPath();x.moveTo(vx-f*1.5,vy+f);x.lineTo(vx-f*1.5,vy-f*.2);x.ellipse(vx,vy-f*.2,f*1.5,f*.9,0,3.142,6.283);x.lineTo(vx+f*1.5,vy+f);x.stroke()};
 for(let k=1;k<8;k++){const f=Math.pow(1.55,k)*7;x.strokeStyle='#0c0a08';alfa(x,.5,()=>arco(f,1.2+k*.7));x.strokeStyle=k%2?KO2:'#5a4a30';alfa(x,.14+k*.035,()=>arco(f,.4+k*.18));
  for(let q=-2;q<=2;q++){const a=-1.571+q*.5,X=vx+Math.cos(a)*f*1.5,Y=vy-f*.2+Math.sin(a)*f*.9;if(X>0&&X<W&&Y>0&&Y<H&&(q+k)%2===0){rc(x,X-.5,Y-.5,1,1,KL);pools.push([X,Y,3+k*1.6,KL,.3])}}
  /* el suelo de la galería: una línea entre los pies de los arcos */
  alfa(x,.15,()=>rc(x,vx-f*1.5,vy+f,f*3,.6,KO2))}
 pools.push([vx,vy,46,KB,.2]);ci(x,vx,vy,1.2,KB)});

/* =====================================================================================
   registro
   ===================================================================================== */
ESCENARIOS.push(
 {camp:'arca',tipo:'abordaje',id:'insignia',n:'Nave insignia de Hask',
  rol:'Nuevo. Para los abordajes a la Armada en la Antesala (sector 1: «Abordaje a un carguero de la Armada»). Hoy se usa el carguero genérico.',
  actual:s=>escenaCubierta('mercante',null,s),
  alts:{a:{n:'La sala de la lanza',d:'Cubierta gris de la Armada cruzada por dos canales de oro que alimentan la lanza de proa, con células precursoras atornilladas en las esquinas y munición en sus soportes.',f:insigniaA},
   b:{n:'El puente del almirante',d:'Suelo pulido con el emblema de la Armada, ventanales con las estrellas y el arco del Arca, mesas tácticas y vitrinas con los trofeos precursores de Hask.',f:insigniaB}}},
 {camp:'arca',tipo:'abordaje',id:'estacion',n:'Estación precursora abandonada',
  rol:'Nuevo. Para «Una estación precursora abandonada» de los Anillos (sector 2) y, si quieres, «Una sala de guardia precursora» del Corazón (sector 3). Hoy se usa el carguero genérico.',
  actual:s=>escenaCubierta('mercante',null,s),
  alts:{a:{n:'La galería de glifos',d:'Losas de obsidiana con vetas de oro, un gran círculo de glifos a ras de suelo, columnas octogonales y hornacinas vacías. Polvo de siglos y paneles que aún brillan.',f:estacionA},
   b:{n:'Saqueada por Ojo Rojo',d:'La misma estación después de los piratas: losas arrancadas que dejan ver las vetas de debajo, paneles de oro apilados, cajas, un bidón de fuego y el ojo rojo pintado.',f:estacionB}}},
 {camp:'arca',tipo:'abordaje',id:'cazadora',n:'Nave cazadora del Comprador',
  rol:'Nuevo. Para abordar a los cazadores del Comprador (sectores 2 y 3); hoy no hay abordajes a sus naves y lo más parecido es el carguero blindado.',
  actual:s=>escenaCubierta('mercante_f',null,s),
  alts:{a:{n:'La bodega de capturas',d:'Placas negras con juntas de oro, jaulas de barrotes dorados en las paredes con lo que han cazado (un pirata, un dron, un cristal, un huevo), redes enrolladas y la marca de dos puntos sobre las puertas.',f:cazadoraA},
   b:{n:'La cabina en penumbra',d:'Un casco en forma de huso con costillas negras, suelo de escamas en flecha y casi sin luz: solo filas de dos puntos dorados que parecen ojos, y el comunicador del Comprador.',f:cazadoraB}}},
 {camp:'arca',tipo:'tierra',id:'jardin',n:'Jardín precursor',
  rol:'Nuevo. Para los combates en tierra dentro del Arca (sector 3: «Las salas doradas») o en sus ruinas. Hoy se usan las salas doradas del Corazón.',
  actual:s=>escenaPlaneta('corazon',false,s),
  alts:{a:{n:'El jardín cuidado',d:'Dentro del Arca, todo sigue en orden: una plaza de piedra dorada con una fuente, caminos en cruz, bancales de plantas de cristal rodeados de canales de luz y árboles con frutos de oro.',f:jardinA},
   b:{n:'El jardín asilvestrado',d:'Un jardín olvidado: losas de obsidiana sueltas entre raíces, hojarasca dorada, columnas caídas y flores blancas que son la única luz.',f:jardinB}}},
 {camp:'arca',tipo:'espacio',id:'esp1',n:'Sector 1 · La Antesala',
  rol:'Una vista nueva del espacio de la Antesala (estilo 14), para alternar con el de ahora en emboscadas, restos y patrullas del sector 1.',
  actual:s=>escenaEspacio(14,'emboscada',s),
  alts:{a:{n:'La línea del bloqueo',d:'Una fila de cruceros de la Armada cierra el paso en diagonal, con focos azules que barren el espacio y luces de patrulla sueltas.',f:esp1A},
   b:{n:'Las ruinas a la deriva',d:'Bloques de obsidiana con glifos flotando en una corriente de polvo de hueso, y el Arca muy lejos, como una estrella de oro.',f:esp1B}}},
 {camp:'arca',tipo:'espacio',id:'esp2',n:'Sector 2 · Los Anillos',
  rol:'Una vista nueva del espacio de los Anillos (estilo 15), para alternar con el de ahora en emboscadas, restos y patrullas del sector 2.',
  actual:s=>escenaEspacio(15,'emboscada',s),
  alts:{a:{n:'Bajo el anillo',d:'Un solo anillo, muy cerca, cruza la vista por arriba o por abajo: una banda oscura con segmentos, glifos y luces; otro anillo fino se ve lejos.',f:esp2A},
   b:{n:'Estaciones a la deriva',d:'Tres estaciones precursoras flotan entre anillos finos, unidas por un cable de luz; en una ya han entrado los piratas y tiene luces rojas.',f:esp2B}}},
 {camp:'arca',tipo:'espacio',id:'esp3',n:'Sector 3 · El Corazón del Arca',
  rol:'Una vista nueva del interior del Arca (estilo 16), para alternar con el de ahora en emboscadas, restos y patrullas del sector 3.',
  actual:s=>escenaEspacio(16,'emboscada',s),
  alts:{a:{n:'Ante la puerta',d:'A un lado, la raja de luz blanca de la puerta en un muro de oro, con rayos que entran en la sala y columnas de glifos que flotan.',f:esp3A},
   b:{n:'Las galerías',d:'Una galería interior que se pierde a lo lejos: marcos de oro cada vez más pequeños, hileras de luces y un brillo blanco en el fondo.',f:esp3B}}});
})();
