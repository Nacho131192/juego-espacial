/* La Sombra del Leviatán: escenarios de combate
   - Abordajes por facción, cada una con su variante de jefe o de tramo final:
     mercante (limpio y ordenado) y mercante_f (convoy blindado del sector 3),
     pirata (chatarra soldada y óxido) y pirata_j (guarida del jefe: trono, estandartes y braseros),
     propia (tu cubierta, en «Defiende tu nave»)
   - Salas de abordaje con el estilo de su facción: bodega, máquinas, puente, hangar y pasillo
   - Espacio según el sector (cinturón, velo, frontera) y el encuentro (restos, Armada, jefe)
   - Planetas distintos de verdad (rojo, helado, selvático) y su variante de nido para los jefes
   Cada combate elige una semilla: cajas, manchas y daños cambian de sitio entre combates. */
const rngE=s=>()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const PAL={
 mercante:{s:['#3a3f48','#363b43','#32363e'],junta:'#1c1f25',brillo:'#4e545e',rem:'#5e646e',pared:'#22262d',pared2:'#2c3139',tubo:'#4a5260',luz:'#ffe0a8',alerta:'#c9a227',acento:'#6cc8dc',caja:['#5f6a74','#6b5e4b','#4e6163'],mancha:'#15171c'},
 mercante_f:{s:['#30353d','#2c3138','#282c33'],junta:'#15181d',brillo:'#464c56',rem:'#565c66',pared:'#1c2026',pared2:'#262a31',tubo:'#3e4652',luz:'#ffd0a0',alerta:'#c9a227',acento:'#ff5a4a',caja:['#4f5964','#5a4e3e','#3e4f52'],mancha:'#111317'},
 pirata:{s:['#3a322c','#352d28','#2f2824'],junta:'#1a1512',brillo:'#4c423a',rem:'#6a5a4a',pared:'#211b18',pared2:'#2b2420',tubo:'#5a4636',luz:'#ffb878',alerta:'#a8662a',acento:'#ff5a4a',caja:['#6c3b33','#5a4a36','#4a4a42'],mancha:'#130f0d',oxido:'#7a4a2e',parche:['#4a4440','#3e3a3a','#463a30']},
 pirata_j:{s:['#2e2624','#2a2220','#252020'],junta:'#140f0e',brillo:'#3e3430',rem:'#5a4a40',pared:'#1a1414',pared2:'#241c1a',tubo:'#4a3a30',luz:'#ff9a5a',alerta:'#8a2e2e',acento:'#ff4a3a',caja:['#5a2a26','#4a3a2c','#3a3a34'],mancha:'#0f0b0a',oxido:'#6a3a24',parche:['#3a3030','#342c2a','#3a2e26']},
 propia:{s:['#3c3f45','#373a40','#32353a'],junta:'#1d1f23',brillo:'#50535a',rem:'#5e626a',pared:'#232529',pared2:'#2d3035',tubo:'#4c5058',luz:'#ffd99a',alerta:'#c9a227',acento:'#6cc8dc',caja:['#7a6548','#4e6163','#6c3b33'],mancha:'#16171b'}};
const WTE=20;
const alfa=(x,a,f)=>{x.globalAlpha=a;f();x.globalAlpha=1};
/* suelo de placas escalonadas con juntas, remaches, arañazos, manchas y (en los piratas) parches y óxido */
function sueloE(x,p,rnd,T=40){for(let j=WTE;j<H-WTE;j+=T){const off=((j/T)|0)%2?T/2:0;for(let i=WTE-off;i<W-WTE;i+=T){
  x.fillStyle=p.parche&&rnd()<.14?p.parche[rnd()*3|0]:p.s[rnd()*3|0];x.fillRect(i,j,T,T);
  x.fillStyle=p.brillo;x.fillRect(i,j,T,.5);x.fillRect(i,j,.5,T);x.fillStyle=p.junta;x.fillRect(i,j+T-.5,T,.5);x.fillRect(i+T-.5,j,.5,T);
  x.fillStyle=p.rem;for(const[a,b]of[[2.5,2.5],[T-3.5,2.5],[2.5,T-3.5],[T-3.5,T-3.5]])x.fillRect(i+a,j+b,1,1);
  if(rnd()<.4){x.fillStyle=p.junta;x.fillRect(i+5,j+T/2,T-10,.5);x.fillStyle=p.brillo;x.fillRect(i+5,j+T/2+.5,T-10,.5)}
  if(rnd()<.07){x.fillStyle=p.junta;for(let k=0;k<4;k++)x.fillRect(i+8+k*3,j+8,1.5,8)}
  if(p.oxido&&rnd()<.3)alfa(x,.45,()=>{x.fillStyle=p.oxido;x.fillRect(i+rnd()*T*.6,j+rnd()*T*.6,3+rnd()*12,2+rnd()*7)})}}
 for(let k=0;k<45;k++)alfa(x,.4,()=>{x.fillStyle=p.brillo;x.fillRect(WTE+rnd()*(W-2*WTE),WTE+rnd()*(H-2*WTE),3+rnd()*14,.5)});
 for(let k=0;k<7;k++){const X=40+rnd()*(W-80),Y=40+rnd()*(H-80),r=5+rnd()*10;alfa(x,.22,()=>{x.fillStyle=p.mancha;for(let q=0;q<3;q++){x.beginPath();x.ellipse(X+(rnd()-.5)*r,Y+(rnd()-.5)*r*.6,r*(.4+rnd()*.5),r*(.25+rnd()*.3),rnd()*3,0,6.283);x.fill()}})}}
/* paredes con paneles, tuberías y borde interior */
function paredesE(x,p){x.fillStyle=p.pared;x.fillRect(0,0,W,WTE);x.fillRect(0,H-WTE,W,WTE);x.fillRect(0,0,WTE,H);x.fillRect(W-WTE,0,WTE,H);
 for(let i=WTE;i<W-WTE;i+=32){x.fillStyle=p.pared2;x.fillRect(i+1,H-16,30,12);x.fillStyle=p.junta;x.fillRect(i,H-18,.5,16);x.fillStyle=p.brillo;x.fillRect(i+1,H-16,30,.5)}
 for(let j=WTE;j<H-WTE;j+=32){x.fillStyle=p.pared2;x.fillRect(3,j+1,13,30);x.fillRect(W-16,j+1,13,30);x.fillStyle=p.junta;x.fillRect(2,j,16,.5);x.fillRect(W-18,j,16,.5);x.fillStyle=p.brillo;x.fillRect(3,j+1,.5,30);x.fillRect(W-16,j+1,.5,30)}
 for(const Y of[4.5,10.5]){x.fillStyle='#0b0c0f';x.fillRect(WTE,Y-.5,W-2*WTE,4.5);x.fillStyle=p.tubo;x.fillRect(WTE,Y,W-2*WTE,3.5);x.fillStyle=p.brillo;x.fillRect(WTE,Y,W-2*WTE,.5)}
 for(let i=56;i<W-56;i+=88){x.fillStyle='#0b0c0f';x.fillRect(i-.5,3,4,14);x.fillStyle=p.rem;x.fillRect(i,3.5,3,13)}
 x.fillStyle='#07080a';x.fillRect(WTE-1,WTE-1,W-2*WTE+2,1);x.fillRect(WTE-1,H-WTE,W-2*WTE+2,1);x.fillRect(WTE-1,WTE-1,1,H-2*WTE+2);x.fillRect(W-WTE,WTE-1,1,H-2*WTE+2)}
/* puertas de entrada de enemigos (mismas posiciones que siempre) */
function puertasE(x,p){for(const[X,Y]of LOCKS){const hz=X===W/2,w=hz?58:22,h=hz?22:58,ox=X-w/2,oy=Y-h/2;x.fillStyle='#07080a';x.fillRect(ox-1,oy-1,w+2,h+2);
 for(let k=0;k<(hz?w:h);k+=2){x.fillStyle=((k/4|0)%2)?p.alerta:'#121212';hz?(x.fillRect(ox+k,oy,2,3),x.fillRect(ox+k,oy+h-3,2,3)):(x.fillRect(ox,oy+k,3,2),x.fillRect(ox+w-3,oy+k,3,2))}
 x.fillStyle=p.pared2;hz?x.fillRect(ox,oy+3,w,h-6):x.fillRect(ox+3,oy,w-6,h);x.fillStyle=p.junta;hz?x.fillRect(X-.25,oy+3,.5,h-6):x.fillRect(ox+3,Y-.25,w-6,.5);
 x.fillStyle=p.brillo;for(let k=6;k<(hz?w:h)-6;k+=5)hz?x.fillRect(ox+k,oy+5,.5,h-10):x.fillRect(ox+5,oy+k,w-10,.5)}}
/* ---------- decorado ---------- */
function cajaE(x,X,Y,w,h,col,p){x.fillStyle='#07080a';x.fillRect(X-.5,Y-.5,w+1,h+1);x.fillStyle=col;x.fillRect(X,Y,w,h);x.fillStyle=p.brillo;alfa(x,.7,()=>x.fillRect(X,Y,w,.5));
 x.fillStyle=p.junta;for(let k=3;k<w-1;k+=3)x.fillRect(X+k,Y+1,.5,h-2);x.fillStyle='#ffffff22';x.fillRect(X,Y,.5,h);x.fillStyle='#00000040';x.fillRect(X,Y+h-1.5,w,1.5);x.fillStyle=p.alerta;x.fillRect(X+w-3,Y+1.5,1.5,1.5)}
/* pila de contenedores en bloque: celdas de 22x17, algunos dobles */
/* con terreno sólido (js/terreno.js), las cajas, bidones, consolas y rocas no se pintan en el fondo: las pone el terreno y chocan de verdad */
const sinBultos=()=>typeof C!=='undefined'&&!!C&&!!C.terreno;
function pilaE(x,X,Y,rnd,p,n){if(sinBultos())return;const usado={};for(let i=0;i<n;i++){const cx=i%3,cy=(i/3)|0;if(usado[cx+','+cy])continue;const doble=rnd()<.3&&cx<2&&!usado[(cx+1)+','+cy];if(doble)usado[(cx+1)+','+cy]=1;
 cajaE(x,X+cx*23,Y+cy*18,doble?45:22,17,p.caja[rnd()*3|0],p)}}
function bidonE(x,X,Y,col,p,fijo){if(!fijo&&sinBultos())return;x.fillStyle='#07080a';x.beginPath();x.arc(X,Y,6.5,0,6.283);x.fill();x.fillStyle=col;x.beginPath();x.arc(X,Y,6,0,6.283);x.fill();
 x.strokeStyle=p.junta;x.lineWidth=.5;x.beginPath();x.arc(X,Y,4,0,6.283);x.stroke();x.fillStyle='#ffffff30';x.beginPath();x.arc(X-1.6,Y-1.6,2,0,6.283);x.fill();x.fillStyle=p.alerta;x.fillRect(X-1,Y-.5,2,1)}
function consolaE(x,X,Y,p,col,pools){if(Y>40&&sinBultos())return;x.fillStyle='#07080a';x.fillRect(X-.5,Y-.5,23,13);x.fillStyle=p.pared2;x.fillRect(X,Y,22,12);x.fillStyle='#0a1218';x.fillRect(X+2,Y+2,18,5);
 x.fillStyle=col;for(let k=0;k<5;k++)x.fillRect(X+3+k*3.4,Y+3+((k*7)%3),2,.8);x.fillStyle=p.brillo;x.fillRect(X,Y,22,.5);for(let k=0;k<4;k++){x.fillStyle=['#ff5a4a','#5cd48a',p.alerta,col][k];x.fillRect(X+3+k*4,Y+9,1.2,1.2)}pools.push([X+11,Y+5,26,col,.35])}
function marcasE(x,X,Y,w,h,p){for(let k=-h;k<w;k+=6){x.fillStyle=p.alerta;alfa(x,.55,()=>{x.beginPath();x.moveTo(X+Math.max(0,k),Y+Math.max(0,-k));x.lineTo(X+Math.min(w,k+h),Y+Math.min(h,h-(k+h-w>0?k+h-w:0)));x.lineWidth=1.6;x.strokeStyle=p.alerta;x.stroke()})}
 x.strokeStyle=p.alerta;x.lineWidth=.6;x.strokeRect(X,Y,w,h)}
function franjasE(x,X,Y,w,h,p){for(let k=0;k<w;k+=4){x.fillStyle=((k/4)%2)?p.alerta:'#121212';x.fillRect(X+k,Y,2,h)}}
function grafitiE(x,X,Y,rnd,col){alfa(x,.55,()=>{x.strokeStyle=col;x.lineWidth=1.2;x.beginPath();x.arc(X,Y,7,0,6.283);x.stroke();x.beginPath();x.moveTo(X-4,Y-4);x.lineTo(X+4,Y+4);x.moveTo(X+4,Y-4);x.lineTo(X-4,Y+4);x.stroke();
 x.beginPath();x.moveTo(X+10,Y-6);for(let k=0;k<5;k++)x.lineTo(X+12+k*4,Y-6+(k%2?5:0)+rnd()*2);x.stroke()})}
function braseroE(x,X,Y,pools){bidonE(x,X,Y,'#3a2a24',{junta:'#140f0e',alerta:'#8a2e2e'},1);x.fillStyle='#ff8a3a';x.beginPath();x.arc(X,Y,3.4,0,6.283);x.fill();x.fillStyle='#ffd08a';x.beginPath();x.arc(X,Y,1.6,0,6.283);x.fill();pools.push([X,Y,46,'#ff8a3a',.6])}
function estandarteE(x,X,p){x.fillStyle='#07080a';x.fillRect(X-.5,WTE-1,15,26);x.fillStyle='#5a1a1e';x.fillRect(X,WTE-1,14,24);x.beginPath();x.moveTo(X,WTE+23);x.lineTo(X+7,WTE+19);x.lineTo(X+14,WTE+23);x.fill();
 x.fillStyle='#c8b890';x.beginPath();x.arc(X+7,WTE+8,3,0,6.283);x.fill();x.fillStyle='#5a1a1e';x.fillRect(X+5.5,WTE+7.5,1.2,1.2);x.fillRect(X+7.5,WTE+7.5,1.2,1.2);x.fillStyle='#c8b890';x.fillRect(X+4,WTE+12,6,.8);x.fillStyle='#8a2e2e';x.fillRect(X,WTE-1,14,.8)}
function calaveraE(x,X,Y){x.fillStyle='#07080a';x.beginPath();x.arc(X,Y,3.2,0,6.283);x.fill();x.fillStyle='#b8ac90';x.beginPath();x.arc(X,Y,2.7,0,6.283);x.fill();x.fillRect(X-1.6,Y+1.4,3.2,1.6);x.fillStyle='#1a1410';x.fillRect(X-1.5,Y-.6,1.1,1.1);x.fillRect(X+.4,Y-.6,1.1,1.1)}
function reactorE(x,X,Y,p,col,pools){x.fillStyle='#07080a';x.beginPath();x.arc(X,Y,31,0,6.283);x.fill();x.fillStyle=p.pared2;x.beginPath();x.arc(X,Y,30,0,6.283);x.fill();x.fillStyle=p.junta;x.beginPath();x.arc(X,Y,21,0,6.283);x.fill();
 for(let a=0;a<6.28;a+=.52){x.fillStyle=p.tubo;x.fillRect(X+Math.cos(a)*25-1.5,Y+Math.sin(a)*25-1.5,3,3)}x.fillStyle=col;x.beginPath();x.arc(X,Y,12,0,6.283);x.fill();x.fillStyle='#fff0d0';x.beginPath();x.arc(X,Y,5,0,6.283);x.fill();pools.push([X,Y,120,col,.5])}
function tuboSuelo(x,x1,y1,x2,y2,p){const hz=y1===y2;x.fillStyle='#07080a';hz?x.fillRect(x1,y1-3,x2-x1,6):x.fillRect(x1-3,y1,6,y2-y1);x.fillStyle=p.tubo;hz?x.fillRect(x1,y1-2.5,x2-x1,5):x.fillRect(x1-2.5,y1,5,y2-y1);x.fillStyle=p.brillo;hz?x.fillRect(x1,y1-2.5,x2-x1,.8):x.fillRect(x1-2.5,y1,.8,y2-y1);
 for(let t=(hz?x1:y1)+14;t<(hz?x2:y2)-6;t+=28){x.fillStyle=p.junta;hz?x.fillRect(t,y1-3,2,6):x.fillRect(x1-3,t,6,2)}}
function lamparasE(x,p,pools){for(let i=110;i<W-80;i+=140){x.fillStyle='#07080a';x.fillRect(i-1,WTE-4,12,5);x.fillStyle=p.luz;x.fillRect(i,WTE-3,10,3);x.fillStyle='#ffffff';x.fillRect(i+2,WTE-3,6,.8);pools.push([i+5,52,62,p.luz,.42])}}
/* posiciones libres de decorado: lejos de las puertas, del centro de combate y de la consola del objetivo */
function sitiosE(rnd,n){const out=[];let g=0;while(out.length<n&&g++<400){const X=40+rnd()*(W-120),Y=40+rnd()*(H-110);
 if(Math.abs(X-W/2)<70&&(Y<70||Y>H-110))continue;if(Math.abs(Y-H/2)<45&&(X<70||X>W-110))continue;if(Math.hypot(X-W/2,Y-H/2)<95)continue;if(Math.abs(X-490)<40&&Math.abs(Y-88)<30)continue;
 if(out.some(([a,b])=>Math.hypot(a-X,b-Y)<60))continue;out.push([X,Y])}return out}

/* ---------- abordajes ---------- */
/* escenarios de las campañas: interiores (CUB_EXTRA[fac]), suelos de planeta (PLA_EXTRA[tipo]: rp con 5 colores y dib) y estilos de espacio (ESP_EXTRA[n]: neb, pc y dib) */
const CUB_EXTRA={},PLA_EXTRA={},ESP_EXTRA={};
function escenaCubierta(fac,sala,seed){const p=PAL[fac]||PAL.mercante,rnd=rngE(seed*977+fac.length*131+(sala||'x').length*17),[c,x]=cv2(W,H),pools=[];
 const pir=fac.startsWith('pirata'),jefe=fac==='pirata_j',fin=fac==='mercante_f';
 sueloE(x,p,rnd);
 const sit=sitiosE(rnd,7);
 if(!sala){
  if(jefe){/* guarida: alfombra hasta el trono, braseros y trofeos */
   x.fillStyle='#4a1418';x.fillRect(W/2-22,90,44,H-WTE-90);x.fillStyle='#6a1e22';x.fillRect(W/2-18,90,36,H-WTE-90);for(let j=96;j<H-WTE;j+=12){x.fillStyle='#8a6a3a';x.fillRect(W/2-18,j,36,.6)}
   x.fillStyle='#07080a';x.fillRect(W/2-46,44,92,48);x.fillStyle=p.pared2;x.fillRect(W/2-45,45,90,46);x.fillStyle=p.brillo;x.fillRect(W/2-45,45,90,.5);
   x.fillStyle='#07080a';x.fillRect(W/2-15,52,30,30);x.fillStyle='#3a2a24';x.fillRect(W/2-14,53,28,28);x.fillStyle='#5a1a1e';x.fillRect(W/2-10,60,20,18);x.fillStyle='#8a6a3a';x.fillRect(W/2-14,53,28,1);x.fillRect(W/2-14,53,1,28);x.fillRect(W/2+13,53,1,28);
   for(const k of[-38,-28,28,38])calaveraE(x,W/2+k,58+(k*7%9));for(const k of[-34,34])calaveraE(x,W/2+k,78);
   for(const[X,Y]of[[W/2-80,120],[W/2+80,120],[W/2-80,H-80],[W/2+80,H-80]])braseroE(x,X,Y,pools);
   for(const[X,Y]of sit.slice(0,3))grafitiE(x,X,Y,rnd,'#8a2e2e');for(const[X,Y]of sit.slice(3,6))for(let k=0;k<3;k++)calaveraE(x,X+k*5,Y+(k%2)*3)}
  else if(pir){/* chatarra: chapas soldadas, bidones, pintadas y un bidón de fuego en el centro */
   for(const[X,Y]of sit.slice(0,3))for(let k=0;k<3;k++)bidonE(x,X+k*13,Y+(k%2)*6,p.caja[(k+X|0)%3],p);
   for(const[X,Y]of sit.slice(3,5))pilaE(x,X,Y,rnd,p,4);for(const[X,Y]of sit.slice(5,7))grafitiE(x,X,Y,rnd,'#a03a2e');
   x.fillStyle='#07080a';x.fillRect(W/2-34,H/2-22,68,44);x.fillStyle='#1c1614';x.fillRect(W/2-33,H/2-21,66,42);for(let k=0;k<66;k+=4){x.fillStyle=p.tubo;x.fillRect(W/2-33+k,H/2-21,2,42)}
   braseroE(x,W/2,H/2,pools);x.fillStyle=p.oxido;alfa(x,.6,()=>x.fillRect(W/2-33,H/2+16,66,5))}
  else{/* carguero: montacargas central, carriles pintados y cajas en orden */
   x.fillStyle='#07080a';x.fillRect(W/2-66,H/2-42,132,84);x.fillStyle='#16191e';x.fillRect(W/2-65,H/2-41,130,82);for(let k=4;k<130;k+=6){x.fillStyle=p.pared2;x.fillRect(W/2-65+k,H/2-41,3,82);x.fillStyle=p.brillo;x.fillRect(W/2-65+k,H/2-41,.5,82)}
   franjasE(x,W/2-66,H/2-46,132,3,p);franjasE(x,W/2-66,H/2+43,132,3,p);
   for(const Y of[110,H-110]){for(let X=60;X<W-60;X+=16){x.fillStyle=p.alerta;alfa(x,.5,()=>x.fillRect(X,Y,8,1.4))}}
   for(const[X,Y]of sit.slice(0,4))pilaE(x,X,Y,rnd,p,fin?3:5);consolaE(x,150,26,p,p.acento,pools);consolaE(x,W-172,26,p,p.acento,pools);
   if(fin){/* convoy blindado: barricadas y luces de alarma */
    if(!sinBultos())for(const[X,Y]of sit.slice(4,7)){x.fillStyle='#07080a';x.fillRect(X-1,Y-1,42,10);x.fillStyle=p.pared2;x.fillRect(X,Y,40,8);franjasE(x,X,Y,40,1.6,p);x.fillStyle=p.brillo;x.fillRect(X,Y+1.6,40,.5)}
    for(const[X,Y]of[[60,60],[W-60,60],[60,H-60],[W-60,H-60]])pools.push([X,Y,50,'#ff4a3a',.35])}}}
 else if(sala==='bodega'){for(const[X,Y]of sitiosE(rnd,8))pilaE(x,X,Y,rnd,p,pir?4:6);for(const Y of[H/2-60,H/2+60])for(let X=80;X<W-80;X+=14){x.fillStyle=p.alerta;alfa(x,.45,()=>x.fillRect(X,Y,7,1.4))}
  if(pir)for(const[X,Y]of sitiosE(rnd,3))bidonE(x,X,Y,p.caja[0],p)}
 else if(sala==='maquinas'){reactorE(x,W/2,H/2,p,pir?'#ff6a3a':'#ffa040',pools);tuboSuelo(x,40,110,W/2-31,110,p);tuboSuelo(x,W/2+31,110,W-40,110,p);tuboSuelo(x,40,250,W/2-31,250,p);tuboSuelo(x,W/2+31,250,W-40,250,p);
  tuboSuelo(x,120,30,120,110,p);tuboSuelo(x,520,250,520,330,p);for(const[X,Y]of[[80,170],[W-100,170]])consolaE(x,X,Y,p,pir?'#ff9a5a':p.acento,pools)}
 else if(sala==='puente'){x.fillStyle='#07080a';x.fillRect(180,WTE+2,280,30);x.fillStyle='#060a10';x.fillRect(182,WTE+4,276,26);for(let i=0;i<60;i++){x.fillStyle=['#ffffff','#9fb4c4','#5a6a7a'][i%3];x.fillRect(184+rnd()*272,WTE+5+rnd()*24,.6,.6)}
  x.fillStyle=p.brillo;x.fillRect(182,WTE+4,276,.5);for(const X of[150,230,370,450])consolaE(x,X,250,p,pir?'#ff9a5a':p.acento,pools);consolaE(x,W/2-11,100,p,pir?'#ff9a5a':p.acento,pools);
  if(pir){x.fillStyle='#3a2a24';x.fillRect(W/2-8,130,16,16);x.fillStyle='#5a1a1e';x.fillRect(W/2-6,132,12,12)}pools.push([W/2,40,100,pir?'#ff9a5a':p.acento,.35])}
 else if(sala==='hangar'){x.strokeStyle=p.alerta;x.lineWidth=1.4;x.beginPath();x.ellipse(W/2,H/2,74,48,0,0,6.283);x.stroke();x.lineWidth=.6;x.beginPath();x.ellipse(W/2,H/2,64,40,0,0,6.283);x.stroke();
  x.fillStyle=p.alerta;x.fillRect(W/2-22,H/2-2,44,4);x.fillRect(W/2-2,H/2-18,4,36);
  if(!sinBultos())for(const[X,Y]of[[90,80],[480,80],[90,250],[480,250]]){x.fillStyle='#07080a';x.fillRect(X-1,Y-1,52,26);x.fillStyle=p.pared2;x.fillRect(X,Y,50,24);for(let k=4;k<50;k+=6){x.fillStyle=p.junta;x.fillRect(X+k,Y+2,1.5,20)}x.fillStyle=p.brillo;x.fillRect(X,Y,50,.5)}
  pools.push([W/2,H/2,90,p.luz,.3])}
 else if(sala==='pasillo'){for(const X of[150,W-156]){x.fillStyle='#07080a';x.fillRect(X-1,WTE,8,H-2*WTE);franjasE(x,X,WTE,6,H-2*WTE,p);for(let j=WTE;j<H-WTE;j+=8){x.fillStyle=((j/8)|0)%2?p.alerta:'#121212';x.fillRect(X,j,6,6)}}
  tuboSuelo(x,40,60,150,60,p);tuboSuelo(x,W-150,60,W-40,60,p);tuboSuelo(x,40,300,150,300,p);tuboSuelo(x,W-150,300,W-40,300,p);for(const[X,Y]of[[60,200],[530,160]])pilaE(x,X,Y,rnd,p,3)}
 if(CUB_EXTRA[fac])CUB_EXTRA[fac](x,p,rnd,sala,pools);
 paredesE(x,p);puertasE(x,p);lamparasE(x,p,pools);
 /* lo que va encima de paredes y puertas (por ejemplo, membrana en las puertas) */
 if(CUB_EXTRA[fac+'+'])CUB_EXTRA[fac+'+'](x,p,rnd,sala,pools);
 if(jefe)for(const X of[60,150,W-164,W-74])estandarteE(x,X,p);
 if(pir&&!jefe)for(const X of[200,W-214])alfa(x,.8,()=>{x.fillStyle='#5a1a1e';x.fillRect(X,WTE-1,10,16)});
 light(x,W,H,pools,jefe?.75:.55);return c}

/* ---------- espacio ---------- */
function nebulaE(x,NX,NY,NR,ramp,rnd){const s=rnd()*10;pixR(x,NX-NR,NY-NR,NR*2,NR*2,(X,Y,I,J)=>{const i=X-NX,j=Y-NY,n=Math.sin(i*.06+j*.035+s)*.15+Math.sin(i*.022-j*.08+s)*.15+Math.sin(i*.18+j*.15)*.04+Math.sin(i*.5-j*.37)*Math.sin(j*.55+i*.2)*.03,d=Math.hypot(i,j*1.3)/NR+n;
 if(d>=1)return null;const v=(1-d)*ramp.length;let k=v|0;if(dith(I>>1,J>>1,v-k))k++;return k>0?ramp[Math.min(ramp.length-1,k-1)]:null})}
function siluetaE(x,pts,col,borde){x.fillStyle=col;x.beginPath();pts.forEach(([a,b],i)=>i?x.lineTo(a,b):x.moveTo(a,b));x.closePath();x.fill();if(borde){x.strokeStyle=borde;x.lineWidth=.5;x.stroke()}}
/* enc0: tipo de encuentro; en los jefes, 'jefe-<clave>' (FONDO_JEFE, js/escenarios-jefes.js) */
function escenaEspacio(sec,enc0,seed){const[enc,jf]=enc0.split('-'),propio=jf&&typeof FONDO_JEFE!=='undefined'&&FONDO_JEFE[jf];const rnd=rngE(seed*131+sec*17+enc.length*7),[c,x]=cv2(W,H),pools=[];
 pixR(x,0,0,W,H,(X,Y,i,j)=>dith(i>>1,j>>1,Y/H*.8)?'#0a0d13':'#06080b');
 const NEB=[[['#14121c','#1c1826','#262032','#30283e'],['#10181c','#152228','#1c2e34','#243a40']],[['#1a1226','#241834','#302044','#3c2854'],['#0e1c24','#132832','#1a3640','#22444e']],[['#0e141e','#121c2a','#182636','#1e3042'],['#141a22','#1a222c','#222c38','#2a3644']],[['#0a141c','#0e1c26','#132632','#18303e'],['#0c1a22','#10222c','#152c38','#1a3644']],[['#1a1224','#221830','#2c1f3e','#36264c'],['#1c1a12','#262214','#302a18','#3a321c']],[['#08121e','#0c1a2a','#102236','#142a42'],['#0a1620','#0e1e2c','#122838','#163244']],[['#0e0e12','#141418','#1a1a20','#202028'],['#121210','#181816','#1e1e1a','#24241e']]];
 const EX=ESP_EXTRA[sec],NB=EX&&EX.neb||NEB[sec-1]||NEB[0];
 nebulaE(x,W*.24+rnd()*60,H*.3+rnd()*40,W*.2,NB[0],rnd);nebulaE(x,W*.7-rnd()*60,H*.66,W*.24,NB[1],rnd);
 for(let i=0;i<700;i++){const X=rnd()*W,Y=rnd()*H;x.fillStyle=['#2a3040','#4a5464','#8a96a6','#d8e0e8','#e8d0a0'][rnd()*5|0];x.fillRect((X*2|0)/2,(Y*2|0)/2,i%11===0?1:.5,i%11===0?1:.5)}
 if(sec===1){/* cinturón: banda de rocas lejanas */for(let i=0;i<70;i++){const t=rnd(),X=t*W,Y=H*.18+t*H*.5+(rnd()-.5)*90,r=1+rnd()*5;x.fillStyle='#16130f';x.beginPath();x.ellipse(X,Y,r,r*.8,rnd()*3,0,6.283);x.fill();x.fillStyle='#2e2820';x.beginPath();x.ellipse(X-r*.25,Y-r*.25,r*.5,r*.4,0,0,6.283);x.fill()}}
 if(sec===4){/* corriente de los ecos: costillas de leviatán a la deriva, con luz fría */for(let i=0;i<4;i++){const X=40+rnd()*(W-80),Y=40+rnd()*(H-80),L=40+rnd()*70,a=rnd()*6.28,n=5+(rnd()*4|0);
   x.strokeStyle='#121c24';x.lineWidth=3;x.beginPath();x.moveTo(X,Y);x.lineTo(X+Math.cos(a)*L,Y+Math.sin(a)*L);x.stroke();
   for(let k=1;k<n;k++){const t=k/n,bx=X+Math.cos(a)*L*t,by=Y+Math.sin(a)*L*t,r=12+rnd()*14;for(const s of[-1,1]){x.strokeStyle='#16222c';x.lineWidth=2;x.beginPath();x.ellipse(bx+Math.cos(a+s*1.4)*r*.5,by+Math.sin(a+s*1.4)*r*.5,r*.6,r*.25,a+s*1.4,0,3.14);x.stroke();x.strokeStyle='#2a3c48';x.lineWidth=.6;x.stroke()}}}
   for(let i=0;i<4;i++)pools.push([40+rnd()*(W-80),30+rnd()*(H-60),50,'#7fe3ff',.22])}
 if(sec===5){/* santuario: templos con luces violetas y doradas sobre lomos de leviatanes dormidos */for(let i=0;i<3;i++){const X=60+rnd()*(W-120),Y=60+rnd()*(H-120),L=70+rnd()*60;x.fillStyle='#12101a';x.beginPath();x.ellipse(X,Y,L,L*.28,0,0,6.283);x.fill();x.fillStyle='#1c1828';x.beginPath();x.ellipse(X,Y-L*.08,L*.8,L*.18,0,3.14,6.283);x.fill();
   const tx=X-8+rnd()*16;x.fillStyle='#241e34';x.fillRect(tx-6,Y-L*.28-10,12,12);x.beginPath();x.moveTo(tx-8,Y-L*.28-10);x.lineTo(tx,Y-L*.28-20);x.lineTo(tx+8,Y-L*.28-10);x.fill();x.fillStyle='#ffe3a0';x.fillRect(tx-1,Y-L*.28-6,2,4);pools.push([tx,Y-L*.28-4,34,'#c79bff',.35],[tx,Y-L*.28-4,14,'#ffe3a0',.5])}}
 if(sec===6){/* migración: leviatanes vivos nadando a lo lejos, con ojos azules */for(let i=0;i<4;i++){const X=40+rnd()*(W-80),Y=40+rnd()*(H-80),L=40+rnd()*60,d=rnd()<.5?1:-1;x.fillStyle='#101a24';x.beginPath();x.ellipse(X,Y,L,L*.26,0,0,6.283);x.fill();
   x.beginPath();x.moveTo(X-d*L,Y);x.lineTo(X-d*(L+14),Y-9);x.lineTo(X-d*(L+14),Y+9);x.fill();x.fillStyle='#182634';x.beginPath();x.ellipse(X,Y-L*.06,L*.85,L*.14,0,3.14,6.283);x.fill();x.fillStyle='#7fe3ff';x.fillRect(X+d*L*.7,Y-2,1.2,1.2);pools.push([X+d*L*.7,Y-2,16,'#7fe3ff',.35])}}
 if(sec===7){/* cementerio: huesos del tamaño de lunas, quietos y grises */for(let i=0;i<3;i++){const X=60+rnd()*(W-120),Y=50+rnd()*(H-100),R=30+rnd()*40;x.fillStyle='#16161a';x.beginPath();x.ellipse(X,Y,R,R*.8,rnd()*3,0,6.283);x.fill();
   x.fillStyle='#0c0c10';x.beginPath();x.ellipse(X-R*.3,Y-R*.1,R*.2,R*.18,0,0,6.283);x.ellipse(X+R*.3,Y-R*.1,R*.2,R*.18,0,0,6.283);x.fill();x.strokeStyle='#26262c';x.lineWidth=1;x.beginPath();x.ellipse(X,Y,R,R*.8,0,3.4,6);x.stroke()}
   for(let i=0;i<5;i++){const X=rnd()*W,Y=rnd()*H,L=50+rnd()*80,a=rnd()*6.28;x.strokeStyle='#1c1c22';x.lineWidth=4;x.beginPath();x.moveTo(X,Y);x.lineTo(X+Math.cos(a)*L,Y+Math.sin(a)*L);x.stroke()}}
 if(EX&&EX.dib)EX.dib(x,rnd,pools,enc);
 if(sec===3){/* frontera: balizas de navegación */for(let i=0;i<5;i++){const X=40+rnd()*(W-80),Y=30+rnd()*(H-60);x.fillStyle='#2a3644';x.fillRect(X-1,Y-1,2,2);x.fillStyle='#7fd8ff';x.fillRect(X-.25,Y-.25,.5,.5);pools.push([X,Y,10,'#7fd8ff',.4])}}
 if(enc==='pecio'||enc==='emboscada'){/* restos de casco a la deriva */for(let i=0;i<(enc==='pecio'?6:3);i++){const X=rnd()*W,Y=rnd()*H,s=10+rnd()*26,a=rnd()*6.28,pts=[];for(let k=0;k<6;k++){const r=s*(.5+rnd()*.6),an=a+k*1.05;pts.push([X+Math.cos(an)*r,Y+Math.sin(an)*r*.6])}
   siluetaE(x,pts,'#15140f','#3a2e22');for(let k=0;k<3;k++){x.fillStyle='#2a221a';x.fillRect(X+(rnd()-.5)*s,Y+(rnd()-.5)*s*.4,s*.3,.6)}}
  for(let i=0;i<60;i++){x.fillStyle=rnd()<.5?'#3a2e22':'#4a4a4a';x.fillRect(rnd()*W,rnd()*H,.8,.6)}}
 if(enc==='armada'){/* crucero de la Armada al fondo */const X=W*.68+rnd()*40,Y=H*.22+rnd()*20;siluetaE(x,[[X-90,Y],[X-50,Y-14],[X+60,Y-12],[X+96,Y],[X+60,Y+12],[X-50,Y+14]],'#121820','#2a3644');
  siluetaE(x,[[X-20,Y-14],[X+10,Y-24],[X+30,Y-12]],'#141c26','#2a3644');for(let k=0;k<9;k++){x.fillStyle='#7fd8ff';x.fillRect(X-70+k*16,Y-.25,.6,.5)}pools.push([X-92,Y,22,'#7fd8ff',.35])}
 if(propio)propio(x,rnd,pools);
 else if(enc==='jefe'){/* buque insignia de la Armada, con focos ámbar (el rojo vivo es de las balas) (el Acorazado y la Centinela) */const X=W*.5,Y=-40;siluetaE(x,[[X-260,Y],[X+260,Y],[X+200,Y+90],[X+80,Y+110],[X-80,Y+110],[X-200,Y+90]],'#0e1218','#24303c');
  for(let k=0;k<14;k++){x.fillStyle=k%3?'#ffb878':'#ffa24a';x.fillRect(X-180+k*26,Y+92+(k%2)*6,1,1)}for(const k of[-120,0,120])pools.push([X+k,Y+104,70,'#ffa24a',.3]);
  x.strokeStyle='#ffa24a';alfa(x,.12,()=>{x.lineWidth=14;x.beginPath();x.moveTo(X-60,Y+110);x.lineTo(X-160,H);x.moveTo(X+60,Y+110);x.lineTo(X+190,H);x.stroke()})}
 if(enc!=='jefe'&&rnd()<.7){/* planeta lejano del sector */const PR=60+rnd()*50,PX=rnd()<.5?-PR*.3:W+PR*.3,PY=H*.75;const PCs=[['#5a3428','#6a3e30','#7a4a38'],['#2a3a4a','#34485a','#3e566a'],['#24382a','#2c4432','#34503a'],['#22343e','#2a404c','#344e5c'],['#3a2a48','#463456','#523e64'],['#1e3044','#263a50','#2e465e'],['#2a2a2e','#34343a','#3e3e46']];const pc=EX&&EX.pc||PCs[sec-1]||PCs[0];
  pixR(x,PX-PR,PY-PR,PR*2,PR*2,(X,Y,i,j)=>{const dx=X-PX,dy=Y-PY,d=Math.hypot(dx,dy);if(d>PR)return null;const l=(-dx-dy)/(PR*2)+.45-d/PR*.35+Math.sin(dy*.2+Math.sin(dx*.05)*2)*.06;const v=Math.max(0,Math.min(2.99,l*3));let k=v|0;if(dith(i,j,v-k)&&k<2)k++;return d>PR-1?'#0a0c10':pc[k]})}
 light(x,W,H,pools,.45);return c}

/* ---------- planetas ---------- */
function escenaPlaneta(tipo,jefe,seed){const rnd=rngE(seed*313+tipo.length*41+(jefe?7:0)),[c,x]=cv2(W,H),pools=[];
 const RP={rojo:['#4a2620','#562e26','#62362c','#6e3e32','#7a4838'],hielo:['#24384a','#2c4456','#365264','#426072','#506e80'],selva:['#18241c','#1e2c22','#243428','#2a3c2e','#324634'],hueso:['#241a1e','#2c2024','#34262a','#3c2c30','#463438']}[tipo]||(PLA_EXTRA[tipo]&&PLA_EXTRA[tipo].rp)||['#4a2620','#562e26','#62362c','#6e3e32','#7a4838'];
 if(!(MOTOR.tinta&&relieveT(x,tipo==='rojo'||tipo==='hielo'||RELIEVE_T[tipo]||PLA_EXTRA[tipo]?tipo:'rojo',RP,rnd))){const s0=rnd()*10;/* a tinta, manchas grandes y suaves: el detalle lo pone lo que va encima */if(MOTOR.tinta)pixR(x,0,0,W,H,(X,Y,I,J)=>{const v=1.5+(ruidoR(X*.013+s0,Y*.02)-.5)*2.2+(ruidoR(X*.04+s0,Y*.06)-.5)*.7;let k=v|0;if(dith(I,J,v-k))k++;return RP[Math.max(0,Math.min(4,k))]});else pixR(x,0,0,W,H,(X,Y,I,J)=>{const n=Math.sin(X*.035+s0)*Math.cos(Y*.05)+Math.sin((X+Y)*.014+s0)*.8+Math.sin(X*.2+Y*.12)*.22+Math.sin(X*.8+Y*.33)*Math.sin(Y*.7-X*.3)*.1;const v=(n+2)/4*4;let k=v|0;if(dith(I,J,v-k))k++;return RP[Math.max(0,Math.min(4,k))]})}
 if(tipo==='rojo'&&!MOTOR.tinta){/* dunas, cráteres y rocas */for(let k=0;k<7;k++){const Y0=30+rnd()*(H-60);x.strokeStyle='#3a1e18';alfa(x,.5,()=>{x.lineWidth=.8;x.beginPath();for(let X=0;X<=W;X+=8)x[X?'lineTo':'moveTo'](X,Y0+Math.sin(X*.02+k)*10);x.stroke()});x.strokeStyle='#8a5440';alfa(x,.35,()=>{x.lineWidth=.5;x.beginPath();for(let X=0;X<=W;X+=8)x[X?'lineTo':'moveTo'](X,Y0-1.2+Math.sin(X*.02+k)*10);x.stroke()})}
  for(const[X,Y]of sitiosE(rnd,6)){const r=8+rnd()*20;x.fillStyle='#3e2018';x.beginPath();x.ellipse(X,Y,r,r*.6,0,0,6.283);x.fill();x.strokeStyle='#8a5440';x.lineWidth=1;x.beginPath();x.ellipse(X,Y,r,r*.6,0,3.4,6.1);x.stroke()}
  if(!sinBultos())for(const[X,Y]of sitiosE(rnd,5))x.drawImage(ROCKS[rnd()*4|0],X,Y)}
 if(tipo==='hielo'){/* grietas de hielo, lagos helados y agujas */for(const[X,Y]of sitiosE(rnd,5)){const r=14+rnd()*22;x.fillStyle='#1a2c3c';x.beginPath();x.ellipse(X,Y,r,r*.55,rnd(),0,6.283);x.fill();x.strokeStyle='#8ab4c8';x.lineWidth=.6;x.beginPath();x.ellipse(X,Y,r,r*.55,0,3.5,5.9);x.stroke()}
  x.strokeStyle='#9fc4d4';for(let k=0;k<14;k++){let X=rnd()*W,Y=rnd()*H;alfa(x,.55,()=>{x.lineWidth=.5;x.beginPath();x.moveTo(X,Y);for(let s=0;s<6;s++){X+=(rnd()-.5)*40;Y+=(rnd()-.5)*30;x.lineTo(X,Y)}x.stroke()})}
  for(const[X,Y]of sitiosE(rnd,6)){for(let k=0;k<3;k++){const a=X+k*6-6,h=6+rnd()*8;siluetaE(x,[[a-2.4,Y],[a,Y-h],[a+2.4,Y]],'#a8d0e0','#e8f4fa')}}}
 if(tipo==='hueso'){/* dentro de un leviatán muerto: costillas como columnas, membranas y cristales azules */for(let k=0;k<7;k++){const X=40+k*(W-80)/6+(rnd()-.5)*20;x.strokeStyle='#5a5040';x.lineWidth=7;x.beginPath();x.moveTo(X-30,-10);x.quadraticCurveTo(X+10,H*.4,X-20,H+10);x.stroke();x.strokeStyle='#b8ab8a';x.lineWidth=3;x.stroke();x.strokeStyle='#e2d8c0';x.lineWidth=.8;x.stroke()}
  for(const[X,Y]of sitiosE(rnd,8)){x.strokeStyle='#4a1a24';x.lineWidth=.8;x.beginPath();x.moveTo(X,Y);for(let s=0;s<5;s++)x.lineTo(X+(rnd()-.5)*50,Y+(rnd()-.5)*30);x.stroke()}
  for(const[X,Y]of sitiosE(rnd,6)){for(let k=0;k<3;k++){const a=X+k*5-5,h=5+rnd()*9;siluetaE(x,[[a-2,Y],[a,Y-h],[a+2,Y]],'#3a98c0','#a8f0ff')}pools.push([X,Y,26,'#7fe3ff',.4])}}
 if(tipo==='selva'){/* musgo, charcas y plantas alienígenas con brillo */for(const[X,Y]of sitiosE(rnd,4)){const r=12+rnd()*16;x.fillStyle='#10201c';x.beginPath();x.ellipse(X,Y,r,r*.6,0,0,6.283);x.fill();x.strokeStyle='#2e5a4a';x.lineWidth=.6;x.stroke()}
  for(const[X,Y]of sitiosE(rnd,12)){for(let k=0;k<7;k++){const a=-1.6+k*.52+rnd()*.2,L=14+rnd()*12;x.strokeStyle=k%2?'#3a6a40':'#2e5a36';x.lineWidth=2;x.beginPath();x.moveTo(X,Y);x.quadraticCurveTo(X+Math.cos(a)*L*.6,Y+Math.sin(a)*L*.6-4,X+Math.cos(a)*L,Y+Math.sin(a)*L*.5);x.stroke()}
   x.fillStyle='#2a4a32';x.beginPath();x.arc(X,Y,3,0,6.283);x.fill();x.fillStyle='#7affc8';x.fillRect(X-.8,Y-.8,1.6,1.6);pools.push([X,Y,22,'#5cd48a',.35])}}
 if(PLA_EXTRA[tipo]&&PLA_EXTRA[tipo].dib)PLA_EXTRA[tipo].dib(x,rnd,pools,jefe);
 /* grietas de los géiseres (posiciones fijas del combate) */
 for(const[X,Y]of CRACKS){if(MOTOR.tinta)c._gr=1;else for(let k=-14;k<15;k++){x.fillStyle='#120810';x.fillRect(X+k,Y+Math.round(Math.sin(k*.5)*3),2,3)}pools.push([X,Y,30,'#b07bff',.4])}
 if(jefe&&!(PLA_EXTRA[tipo]&&PLA_EXTRA[tipo].sinNido)){/* nido del enjambre: membranas, huevos y costillas */for(const[X,Y]of sitiosE(rnd,6)){const r=18+rnd()*22;x.fillStyle='#231628';alfa(x,.85,()=>{x.beginPath();x.ellipse(X,Y,r,r*.6,rnd(),0,6.283);x.fill()});
   x.strokeStyle='#4a2a52';x.lineWidth=.6;for(let k=0;k<5;k++){x.beginPath();x.moveTo(X,Y);x.lineTo(X+Math.cos(k*1.3)*r,Y+Math.sin(k*1.3)*r*.6);x.stroke()}}
  for(const[X,Y]of sitiosE(rnd,5))for(let k=0;k<5;k++){const ex=X+(k%3)*12,ey=Y+((k/3)|0)*12;x.fillStyle='#07080a';x.beginPath();x.ellipse(ex,ey,5.6,7,0,0,6.283);x.fill();x.fillStyle='#6a5a48';x.beginPath();x.ellipse(ex,ey,5,6.4,0,0,6.283);x.fill();x.fillStyle='#8a7a62';x.beginPath();x.ellipse(ex-1.6,ey-2,1.8,2.4,0,0,6.283);x.fill();x.fillStyle='#2a1a2a';x.fillRect(ex-.4,ey-3,.8,6);pools.push([ex,ey,14,'#b07bff',.3])}
  x.strokeStyle='#8a7e66';x.lineWidth=2.4;for(const[X,Y]of sitiosE(rnd,3)){for(let k=0;k<5;k++){x.beginPath();x.arc(X,Y+k*8,22,3.6,5.8);x.stroke()}x.fillStyle='#8a7e66';x.fillRect(X-1.5,Y-22,3,40)}}
 light(x,W,H,pools,jefe?.7:.5);return c}

/* ---------- elección del escenario de cada combate ---------- */
function facCombate(cfg){if(cfg.fondo==='propia')return'propia';if(cfg.interior)return cfg.interior;if(cfg.tipo==='mercante')return cfg.sector>=3?'mercante_f':'mercante';return cfg.jefe?'pirata_j':'pirata'}
/* ---------- escenarios nuevos de cada campaña (elegidos en herramientas/escenarios/catalogo.html; dibujos en js/escenarios-campanas.js) ----------
   ESC_ELEGIDO: la alternativa elegida de cada uno. escNuevo: qué escenario nuevo puede salir en un combate y si sale siempre (1)
   o al azar la mitad de las veces (0). Los jefes conservan su fondo, salvo el asalto al santuario y el corazón del Anciano.
   Un abordaje por salas usa el mismo escenario nuevo en todas, cada una con otra semilla. */
const ESC_ELEGIDO={'ojorojo.corbeta':'b','ojorojo.mina':'a','ojorojo.esp1':'a','ojorojo.esp2':'a','ojorojo.esp3':'a',
 'leviatan.ballenera':'a','leviatan.templo':'a','leviatan.dentro':'a','leviatan.lomo':'b','leviatan.playa':'a','leviatan.esp1':'a','leviatan.esp2':'b','leviatan.esp3':'b','leviatan.esp4':'b',
 'enjambre.colmenaviva':'b','enjambre.cultivo':'a','enjambre.esp1':'a','enjambre.esp2':'a','enjambre.esp3':'a',
 'velo.venn':'b','velo.monasterio':'b','velo.esp1':'a','velo.esp2':'a','velo.esp3':'b',
 'arca.insignia':'b','arca.estacion':'a','arca.cazadora':'a','arca.jardin':'a','arca.esp1':'b','arca.esp2':'b','arca.esp3':'a'};
/* espacio: el escenario nuevo de cada estilo de sector (1 a 3 Ojo Rojo, 4 a 7 Leviatán, 8 a 10 Enjambre, 11 a 13 Velo, 14 a 16 Arca) */
const ESP_NUEVO=[null,'ojorojo.esp1','ojorojo.esp2','ojorojo.esp3','leviatan.esp1','leviatan.esp2','leviatan.esp3','leviatan.esp4','enjambre.esp1','enjambre.esp2','enjambre.esp3','velo.esp1','velo.esp2','velo.esp3','arca.esp1','arca.esp2','arca.esp3'];
function escNuevo(cfg){const camp=(typeof P!=='undefined'&&P&&P.campana)||CAMPANA,s=cfg.sector,J=cfg.jefe;
 if(cfg.modo==='B')return J?null:[ESP_NUEVO[estiloSector(s)],0];
 if(cfg.modo==='C'){if(J==='contramaestre')return['leviatan.templo',1];if(J==='arponcomp')return['leviatan.dentro',1];if(J)return null;
  const f=cfg.fondo;
  return f==='rojo'?['ojorojo.mina',0]:camp==='leviatan'&&f==='hielo'&&s===3?['leviatan.lomo',0]:camp==='leviatan'&&f==='hueso'?['leviatan.playa',0]:
   f==='colonia'?['enjambre.cultivo',0]:f==='cristal'?['velo.monasterio',0]:f==='corazon'?['arca.jardin',0]:null}
 if(cfg.modo==='A'){const fac=facCombate(cfg);if(fac==='cazadora')return['arca.cazadora',1];if(fac==='propia')return null;
  /* Ámbar y Tobías pelean siempre en su ballenera, nunca en la guarida pirata */
  if(camp==='leviatan'&&J!=='ojorec')return['leviatan.ballenera',J==='ambar'||J==='tobias'?1:0];if(fac==='laboratorio')return['velo.venn',0];if(fac==='colonial'&&s===3)return['enjambre.colmenaviva',0];
  if(camp==='arca'&&cfg.tipo==='mercante')return s===1?['arca.insignia',0]:s===2?['arca.estacion',0]:null;
  if(camp==='ojorojo'&&fac==='mercante_f')return['ojorojo.corbeta',0]}
 return null}
function claveEscenario(cfg,sala){const s=C.semilla||0;
 if(cfg.fondoPJ)return'pj|'+(sala||cfg.fondoPJ)+'|'+s;
 const nv=typeof ESC_CAMP!=='undefined'&&escNuevo(cfg);
 if(nv&&nv[0]&&ESC_CAMP[nv[0]]){if(cfg._nuevo===undefined)cfg._nuevo=!!nv[1]||Math.random()<.5;if(cfg._nuevo)return'nue|'+nv[0]+'|'+(sala?(C.sala||0)+1:0)+'|'+s}
 if(cfg.modo==='A')return'esc|'+facCombate(cfg)+'|'+(sala||'')+'|'+s;
 if(cfg.modo==='B'){const enc=cfg.jefe?'jefe-'+cfg.jefe:esArmada(cfg)?'armada':cfg.tipo==='pecio'?'pecio':'emboscada';return'esp|'+estiloSector(cfg.sector)+'|'+enc+'|'+s}
 return'pla|'+cfg.fondo+'|'+(cfg.jefe?1:0)+'|'+s}
/* pintado y pasado a tinta (js/tinta-fondos.js) */
function construirEscenario(k){const t=k.split('|')[0];return MOTOR.tinta?entintaFondo(pintaEscenario(k),TINTA_PROPIA[k.split('|')[1]]||TINTA_ESC[t==='nue'&&/\.esp\d/.test(k)?'esp':t]):pintaEscenario(k)}
function pintaEscenario(k){const[t,a,b,s]=k.split('|');if(t==='nue'){const e=ESC_CAMP[a];return e.alts[ESC_ELEGIDO[a]||'a'].f(+s*5+ +b+1)}if(t==='esc')return a==='propia'?fondoPropia():escenaCubierta(a,b||null,+s);if(t==='esp')return escenaEspacio(+a,b,+s);return escenaPlaneta(a,b==='1',+s)}
/* los escenarios ocupan mucha memoria: solo se guardan los del combate en curso */
function limpiarEscenarios(){for(const k in FONDOS)if(/^(esc|esp|pla|pj|nue)\|/.test(k))delete FONDOS[k]}
