/* Catálogo de escenarios de combate · El corazón del Velo
   Abordaje a la nave de Venn, el monasterio de cristal (tierra) y una vista nueva del espacio de cada sector.
   Colores del Velo (velo.js): cristal V1…V6, VN (núcleo celeste), VV (violeta), VB (arista blanca); la expedición: gris de la Armada y oro (VARO). */
(()=>{
/* ---------- piezas comunes ---------- */
const NEG='#07080a',ORO=VARO,ORO2='#8a6e1e',ORO3='#e8c860';
/* cristal visto desde arriba: rombo con una cara clara, otra oscura y la arista blanca */
function cristal(x,X,Y,w,h,c1=V1,c2=V4,borde=true){x.fillStyle=NEG;x.beginPath();x.moveTo(X,Y-h-1);x.lineTo(X+w+1,Y);x.lineTo(X,Y+h+1);x.lineTo(X-w-1,Y);x.fill();
 x.fillStyle=c1;x.beginPath();x.moveTo(X,Y-h);x.lineTo(X+w,Y);x.lineTo(X,Y+h);x.lineTo(X-w,Y);x.fill();
 x.fillStyle=c2;x.beginPath();x.moveTo(X,Y-h);x.lineTo(X-w,Y);x.lineTo(X,Y+h);x.fill();
 if(borde){x.strokeStyle=VB;x.lineWidth=.5;alfa(x,.8,()=>{x.beginPath();x.moveTo(X-w*.9,Y-.5);x.lineTo(X,Y-h+.5);x.stroke()})}}
/* racimo de cristales que crecen hacia arriba */
function racimo(x,X,Y,rnd,n,cols,pools,luz=VN){for(let k=0;k<n;k++){const a=X+(k-(n-1)/2)*5+(rnd()-.5)*3,h=7+rnd()*12,w=2.4+rnd()*1.6,c=cols[k%cols.length];
 x.fillStyle=NEG;x.beginPath();x.moveTo(a-w-.6,Y+.5);x.lineTo(a,Y-h-.8);x.lineTo(a+w+.6,Y+.5);x.fill();
 x.fillStyle=c[0];x.beginPath();x.moveTo(a-w,Y);x.lineTo(a,Y-h);x.lineTo(a+w,Y);x.fill();x.fillStyle=c[1];x.beginPath();x.moveTo(a-w,Y);x.lineTo(a,Y-h);x.lineTo(a,Y);x.fill();
 x.fillStyle=VB;alfa(x,.7,()=>x.fillRect(a-.25,Y-h+2,.5,h*.45))}if(pools)pools.push([X,Y-6,24,luz,.35])}
/* glifo del Velo (pequeño): arcos, rayas y puntos */
function glifo(x,X,Y,s,rnd,col,a=.5){const t=rnd()*5|0;alfa(x,a,()=>{x.strokeStyle=col;x.fillStyle=col;x.lineWidth=.6;x.beginPath();
 if(t===0){x.arc(X,Y,s,0,4.2);x.moveTo(X-s,Y+s*1.6);x.lineTo(X+s,Y+s*1.6)}
 else if(t===1){x.moveTo(X-s,Y+s);x.lineTo(X,Y-s);x.lineTo(X+s,Y+s);x.moveTo(X,Y+s*.2);x.lineTo(X,Y+s*1.6)}
 else if(t===2){x.arc(X,Y,s*.7,0,6.283);x.moveTo(X-s*1.4,Y);x.lineTo(X-s*.7,Y);x.moveTo(X+s*.7,Y);x.lineTo(X+s*1.4,Y)}
 else if(t===3){x.moveTo(X-s,Y-s);x.lineTo(X+s,Y-s);x.lineTo(X-s,Y+s);x.lineTo(X+s,Y+s)}
 else{x.arc(X,Y-s*.4,s*.6,3.14,6.283);x.moveTo(X,Y-s*.4);x.lineTo(X,Y+s*1.4)}x.stroke();x.fillRect(X-.4,Y+s*2.1,.8,.8)})}
/* fondo de espacio como el del juego (degradado, dos nebulosas tenues y estrellas), con las nebulosas del sector */
function fondoEsp(x,rnd,neb){pixR(x,0,0,W,H,(X,Y,i,j)=>dith(i>>1,j>>1,Y/H*.8)?'#0a0d13':'#06080b');
 nebulaE(x,W*.24+rnd()*60,H*.3+rnd()*40,W*.2,neb[0],rnd);nebulaE(x,W*.7-rnd()*60,H*.66,W*.24,neb[1],rnd);
 for(let i=0;i<700;i++){const X=rnd()*W,Y=rnd()*H;x.fillStyle=['#2a3040','#4a5464','#8a96a6','#d8e0e8','#e8d0a0'][rnd()*5|0];x.fillRect((X*2|0)/2,(Y*2|0)/2,i%11===0?1:.5,i%11===0?1:.5)}}
/* banco de niebla suave */
function bruma(x,X,Y,R,col,a,e=.6){x.save();x.translate(X,Y);x.scale(1,e);const gr=x.createRadialGradient(0,0,0,0,0,R);gr.addColorStop(0,`rgba(${col},${a})`);gr.addColorStop(.6,`rgba(${col},${a*.45})`);gr.addColorStop(1,`rgba(${col},0)`);x.fillStyle=gr;x.beginPath();x.arc(0,0,R,0,6.283);x.fill();x.restore()}

/* =====================================================================================
   ABORDAJE · LA NAVE DE VENN
   ===================================================================================== */
/* A: el camarote del capitán, gris de la Armada con oro, vitrinas de cristal robado */
const PV={s:['#35373d','#323439','#2f3136'],junta:'#18191d',brillo:'#484b53',rem:'#7a6a3a',pared:'#1d1f24',pared2:'#2a2c32',tubo:'#4a4e58',luz:'#ffe2a8',alerta:ORO,acento:VN,caja:['#4e535c','#454a52','#5a5448'],mancha:'#16171b'};
function vitrina(x,X,Y,w,h,rnd,pools){x.fillStyle=NEG;x.fillRect(X-1,Y-1,w+2,h+2);x.fillStyle=ORO2;x.fillRect(X,Y,w,h);x.fillStyle='#141c26';x.fillRect(X+1.5,Y+1.5,w-3,h-3);
 alfa(x,.35,()=>{x.fillStyle='#8ab4c8';x.fillRect(X+1.5,Y+1.5,w-3,h-3)});x.fillStyle=ORO3;x.fillRect(X,Y,w,.6);
 const n=Math.max(1,(w/14)|0);for(let k=0;k<n;k++){const cx=X+w*(k+.5)/n,cy=Y+h/2;x.fillStyle='#2a2c32';x.fillRect(cx-3,cy+2,6,2);cristal(x,cx,cy-.5,2.4+rnd()*1.2,4.2,rnd()<.5?V1:V6,rnd()<.5?V4:V2);pools.push([cx,cy,14,rnd()<.5?VN:VV,.4])}
 alfa(x,.55,()=>{x.strokeStyle='#e8fbff';x.lineWidth=.5;x.beginPath();x.moveTo(X+3,Y+h-3);x.lineTo(X+8,Y+3);x.stroke()})}
function emblemaArmada(x,X,Y,r,a){alfa(x,a,()=>{x.strokeStyle=ORO;x.lineWidth=1;x.beginPath();x.arc(X,Y,r,0,6.283);x.stroke();x.lineWidth=.6;x.beginPath();x.arc(X,Y,r*.82,0,6.283);x.stroke();
 x.fillStyle=ORO;for(let k=0;k<8;k++){const a0=k*Math.PI/4,L=k%2?r*.5:r*.74;x.beginPath();x.moveTo(X+Math.cos(a0)*L,Y+Math.sin(a0)*L);x.lineTo(X+Math.cos(a0+.22)*r*.16,Y+Math.sin(a0+.22)*r*.16);x.lineTo(X+Math.cos(a0-.22)*r*.16,Y+Math.sin(a0-.22)*r*.16);x.fill()}})}
function camarote(s){const p=PV,rnd=rngE(s*977+41),[c,x]=cv2(W,H),pools=[];
 sueloE(x,p,rnd);
 /* marquetería dorada en el suelo: un recuadro doble y el emblema de la Armada, apagados */
 alfa(x,.32,()=>{x.strokeStyle=ORO;x.lineWidth=.8;x.strokeRect(54,54,W-108,H-108);x.lineWidth=.5;x.strokeRect(58,58,W-116,H-116)});
 for(const[X,Y]of[[54,54],[W-54,54],[54,H-54],[W-54,H-54]])alfa(x,.4,()=>{x.fillStyle=ORO;x.beginPath();x.moveTo(X,Y-4);x.lineTo(X+4,Y);x.lineTo(X,Y+4);x.lineTo(X-4,Y);x.fill()});
 emblemaArmada(x,W/2,H/2,46,.16);
 /* vitrinas con el cristal robado contra la pared de arriba, a los lados de la puerta */
 for(const X of[46,140,W-46-74,W-140-74])vitrina(x,X,26,74,20,rnd,pools);
 /* el escritorio de Venn sobre una alfombra azul con ribete dorado */
 {const X=52,Y=236;x.fillStyle=NEG;x.fillRect(X-1,Y-1,112,78);x.fillStyle='#1c2236';x.fillRect(X,Y,110,76);alfa(x,.8,()=>{x.strokeStyle=ORO;x.lineWidth=.8;x.strokeRect(X+3,Y+3,104,70)});
  for(let k=8;k<104;k+=8)alfa(x,.25,()=>{x.fillStyle=ORO;x.fillRect(X+k,Y+5,.6,66)});
  const dx=X+18,dy=Y+16;x.fillStyle=NEG;x.fillRect(dx-1,dy-1,76,26);x.fillStyle='#3a3c44';x.fillRect(dx,dy,74,24);x.fillStyle=ORO;x.fillRect(dx,dy,74,.8);x.fillRect(dx,dy+23.2,74,.8);x.fillStyle='#2a2c32';x.fillRect(dx,dy+18,74,5.2);
  x.fillStyle='#d8d0b8';x.save();x.translate(dx+12,dy+9);x.rotate(-.15);x.fillRect(-6,-4,12,8);x.restore();x.fillStyle='#c8c0a8';x.fillRect(dx+20,dy+4,9,7);
  x.fillStyle='#0a1218';x.fillRect(dx+36,dy+4,14,9);x.fillStyle=VN;for(let k=0;k<4;k++)x.fillRect(dx+38,dy+6+k*1.8,6+((k*5)%4),.6);pools.push([dx+43,dy+8,22,VN,.4]);
  x.fillStyle=ORO;x.fillRect(dx+59,dy+10,6,2);cristal(x,dx+62,dy+6,2.6,4.6,V6,V2);pools.push([dx+62,dy+6,16,VV,.4]);
  x.fillStyle=NEG;x.beginPath();x.arc(dx+37,dy+34,7.5,0,6.283);x.fill();x.fillStyle='#4a2a2a';x.beginPath();x.arc(dx+37,dy+34,6.8,0,6.283);x.fill();x.fillStyle='#6a3a34';x.beginPath();x.arc(dx+37,dy+33,4.6,0,6.283);x.fill();x.fillStyle=ORO;x.fillRect(dx+30,dy+39,14,1)}
 /* mesa de cartas redonda con el mapa del Velo encendido */
 {const X=W-104,Y=H-86,r=24;x.fillStyle=NEG;x.beginPath();x.arc(X,Y,r+1,0,6.283);x.fill();x.fillStyle='#2a2c32';x.beginPath();x.arc(X,Y,r,0,6.283);x.fill();x.strokeStyle=ORO;x.lineWidth=1;x.beginPath();x.arc(X,Y,r-1,0,6.283);x.stroke();
  x.fillStyle='#0c1420';x.beginPath();x.arc(X,Y,r-4,0,6.283);x.fill();alfa(x,.6,()=>{x.strokeStyle=VN;x.lineWidth=.5;for(const k of[6,12,18]){x.beginPath();x.arc(X,Y,k,0,6.283);x.stroke()}});
  for(let k=0;k<9;k++){const a=rnd()*6.28,d=rnd()*17;x.fillStyle=k%3?VN:VV;x.fillRect(X+Math.cos(a)*d-.5,Y+Math.sin(a)*d-.5,1,1)}x.fillStyle=ORO3;x.fillRect(X+5,Y-7,1.4,1.4);pools.push([X,Y,46,VN,.45])}
 /* estantes de muestras en la pared derecha y estandartes de la Armada */
 for(const Y of[44,104]){x.fillStyle=NEG;x.fillRect(W-50,Y-1,28,32);x.fillStyle='#262830';x.fillRect(W-49,Y,26,30);for(const k of[9,19]){x.fillStyle=ORO2;x.fillRect(W-49,Y+k,26,1)}
  for(let k=0;k<3;k++)for(let j=0;j<2;j++){const cx=W-44+k*8,cy=Y+5+j*10;x.fillStyle='#3a4a58';x.fillRect(cx-2,cy-1,4,6);x.fillStyle=rnd()<.6?V5:VV;x.fillRect(cx-1,cy+1,2,3)}pools.push([W-36,Y+14,22,VN,.3])}
 /* rincón de lectura: dos sillones y una mesita, arriba a la izquierda o a la derecha según la semilla */
 const ld=rnd()<.5,SX=ld?W-196:150,SY=76;
 {x.fillStyle=NEG;x.fillRect(SX-1,SY-1,52,36);x.fillStyle='#1c2236';x.fillRect(SX,SY,50,34);alfa(x,.7,()=>{x.strokeStyle=ORO;x.lineWidth=.6;x.strokeRect(SX+2,SY+2,46,30)});
  for(const dx of[8,42]){x.fillStyle=NEG;x.fillRect(SX+dx-8,SY+6,16,20);x.fillStyle='#5a2a2e';x.fillRect(SX+dx-7.5,SY+6.5,15,19);x.fillStyle='#6e3a3a';x.fillRect(SX+dx-5,SY+9,10,14);x.fillStyle='#4a2226';x.fillRect(SX+dx+(dx<25?-7.5:4.5),SY+6.5,3,19);x.fillStyle=ORO;x.fillRect(SX+dx-7.5,SY+6.5,15,.6)}
  x.fillStyle=NEG;x.beginPath();x.arc(SX+25,SY+16,6,0,6.283);x.fill();x.fillStyle='#3a3c44';x.beginPath();x.arc(SX+25,SY+16,5.4,0,6.283);x.fill();x.strokeStyle=ORO;x.lineWidth=.6;x.beginPath();x.arc(SX+25,SY+16,5,0,6.283);x.stroke();
  x.fillStyle='#c8d8e8';x.fillRect(SX+23,SY+14,2,3);x.fillStyle='#8a5a3a';x.fillRect(SX+26,SY+15,2,2);pools.push([SX+25,SY+16,30,'#ffd89a',.3])}
 /* jardineras doradas con cristales junto a las puertas de los lados */
 for(const[X,Y]of[[44,118],[44,H-118],[W-44,118],[W-44,H-118]]){if((X>W-60&&Y<H/2)||Math.hypot(X-SX-25,Y-SY-16)<40||Math.hypot(X-W+104,Y-H+86)<40||(X<100&&Y>H/2))continue;x.fillStyle=NEG;x.fillRect(X-8,Y-6,16,12);x.fillStyle=ORO2;x.fillRect(X-7.5,Y-5.5,15,11);x.fillStyle='#1a1418';x.fillRect(X-6,Y-4,12,8);racimo(x,X,Y+2,rnd,3,[[V1,V4],[V6,V2]],pools)}
 for(const[X,Y]of sitiosE(rnd,9).filter(([X,Y])=>Math.hypot(X-SX-25,Y-SY-16)>50&&!(X<170&&Y>220)&&Math.hypot(X-W+104,Y-H+86)>50&&Y>60).slice(0,4)){if(rnd()<.5){/* pedestal dorado con un cristal */x.fillStyle=NEG;x.beginPath();x.arc(X,Y,6.5,0,6.283);x.fill();x.fillStyle='#3a3c44';x.beginPath();x.arc(X,Y,6,0,6.283);x.fill();x.strokeStyle=ORO;x.lineWidth=.8;x.beginPath();x.arc(X,Y,5,0,6.283);x.stroke();
   cristal(x,X,Y-1,3,5.6,rnd()<.5?V1:V6,V4);pools.push([X,Y,22,VN,.4])}
  else{/* baúl de muestras con el galón dorado */x.fillStyle=NEG;x.fillRect(X-1,Y-1,30,18);x.fillStyle='#454a52';x.fillRect(X,Y,28,16);x.fillStyle='#3a3e46';x.fillRect(X,Y+11,28,5);x.fillStyle=ORO;x.beginPath();x.moveTo(X+9,Y+4);x.lineTo(X+14,Y+8);x.lineTo(X+19,Y+4);x.lineTo(X+19,Y+6);x.lineTo(X+14,Y+10);x.lineTo(X+9,Y+6);x.fill();x.fillStyle=PV.brillo;x.fillRect(X,Y,28,.5)}}
 paredesE(x,p);puertasE(x,p);lamparasE(x,p,pools);
 for(const[X,Y]of[[3,40],[3,H-78],[W-17,40],[W-17,H-78]]){x.fillStyle=NEG;x.fillRect(X-.5,Y-.5,15,40);x.fillStyle='#3e4650';x.fillRect(X,Y,14,38);x.fillStyle=ORO;x.fillRect(X,Y,14,1);x.beginPath();x.moveTo(X+3,Y+12);x.lineTo(X+7,Y+18);x.lineTo(X+11,Y+12);x.lineTo(X+11,Y+15);x.lineTo(X+7,Y+21);x.lineTo(X+3,Y+15);x.fill();x.fillStyle='#3e4650';x.beginPath();x.moveTo(X,Y+38);x.lineTo(X+7,Y+33);x.lineTo(X+14,Y+38);x.fill()}
 light(x,W,H,pools,.6);return c}
/* B: la bodega donde la expedición guarda el cristal arrancado: rejilla fría, cajas precintadas y un cristal enorme atado en su cuna */
const PB={s:['#2d3137','#2a2e34','#272b31'],junta:'#15171b',brillo:'#3e444c',rem:'#525860',pared:'#1b1e23',pared2:'#262a30',tubo:'#3a4a5a',luz:'#bfe8ff',alerta:ORO,acento:VN,caja:['#4e555e','#444a53','#55524a'],mancha:'#121418'};
function rejilla(x,p,rnd){for(let j=WTE;j<H-WTE;j+=20)for(let i=WTE;i<W-WTE;i+=20){x.fillStyle=p.s[rnd()*3|0];x.fillRect(i,j,20,20);const hz=((i+j)/20)%2;x.fillStyle=p.junta;
  alfa(x,.5,()=>{for(let k=3;k<20;k+=4)hz?x.fillRect(i+1,j+k,18,1):x.fillRect(i+k,j+1,1,18)});x.fillStyle=p.brillo;alfa(x,.6,()=>{x.fillRect(i,j,20,.5);x.fillRect(i,j,.5,20)})}
 for(let k=0;k<8;k++){const X=40+rnd()*(W-80),Y=40+rnd()*(H-80),r=6+rnd()*12;alfa(x,.25,()=>{x.fillStyle=p.mancha;x.beginPath();x.ellipse(X,Y,r,r*.5,rnd()*3,0,6.283);x.fill()})}}
function cajaArmada(x,X,Y,w,h,rnd,pools,abierta){x.fillStyle=NEG;x.fillRect(X-.5,Y-.5,w+1,h+1);x.fillStyle=PB.caja[rnd()*3|0];x.fillRect(X,Y,w,h);x.fillStyle=PB.brillo;x.fillRect(X,Y,w,.5);x.fillStyle='#00000040';x.fillRect(X,Y+h-1.5,w,1.5);
 if(abierta){x.fillStyle='#10161e';x.fillRect(X+2,Y+2,w-4,h-4);for(let k=0;k<3;k++){const cx=X+4+rnd()*(w-8),cy=Y+4+rnd()*(h-8);cristal(x,cx,cy,1.6+rnd(),3+rnd()*1.5,rnd()<.5?V1:V6,V4,false)}pools.push([X+w/2,Y+h/2,18,rnd()<.5?VN:VV,.45])}
 else{x.fillStyle=ORO;x.fillRect(X+w/2-.6,Y,1.2,h);x.fillRect(X,Y+h/2-.6,w,1.2);x.fillStyle='#c84a3a';x.fillRect(X+w/2-1.5,Y+h/2-1.5,3,3)}}
function cuna(x,X,Y,w,h,rnd,pools){/* bastidor amarillo, cadenas a las esquinas y el cristal enorme con grietas que brillan */
 x.fillStyle=NEG;x.fillRect(X-w/2-2,Y-h/2-2,w+4,h+4);x.fillStyle='#1a1d22';x.fillRect(X-w/2,Y-h/2,w,h);franjasE(x,X-w/2,Y-h/2,w,2.4,PB);franjasE(x,X-w/2,Y+h/2-2.4,w,2.4,PB);
 for(const[a,b]of[[-1,-1],[1,-1],[-1,1],[1,1]]){x.fillStyle='#5a5e66';x.fillRect(X+a*(w/2-3)-2,Y+b*(h/2-3)-2,4,4);x.strokeStyle='#6a6e76';x.lineWidth=.8;x.setLineDash([1.4,1]);x.beginPath();x.moveTo(X+a*(w/2-3),Y+b*(h/2-3));x.lineTo(X+a*w*.14,Y+b*h*.16);x.stroke();x.setLineDash([])}
 const cs=[[0,0,w*.24,h*.42,V6,V2],[-w*.2,h*.08,w*.12,h*.26,V1,V4],[w*.2,-h*.04,w*.13,h*.3,V5,V4]];for(const[dx,dy,a,b,c1,c2]of cs)cristal(x,X+dx,Y+dy,a,b,c1,c2);
 x.strokeStyle='#f0e0ff';x.lineWidth=.6;alfa(x,.8,()=>{x.beginPath();x.moveTo(X-3,Y-h*.3);x.lineTo(X+2,Y-h*.1);x.lineTo(X-2,Y+h*.05);x.lineTo(X+3,Y+h*.25);x.stroke()});
 for(const s of[-1,1]){x.fillStyle='#3a3020';x.fillRect(X-w*.32,Y+s*h*.2-1.5,w*.64,3);x.fillStyle=ORO;x.fillRect(X-2,Y+s*h*.2-2,4,4)}
 pools.push([X,Y,62,VV,.5],[X,Y,26,VB,.35])}
function bodega(s){const p=PB,rnd=rngE(s*977+43),[c,x]=cv2(W,H),pools=[];
 rejilla(x,p,rnd);
 /* carriles de carga pintados y la zona de la grúa */
 for(const Y of[100,H-100])for(let X=46;X<W-46;X+=16)alfa(x,.45,()=>{x.fillStyle=ORO;x.fillRect(X,Y,8,1.4)});
 /* las cunas: el cristal grande arriba a la izquierda y otro en una esquina según la semilla */
 const dcha=rnd()<.5;cuna(x,dcha?W-122:122,96,74,62,rnd,pools);cuna(x,dcha?112:W-112,H-88,52,44,rnd,pools);
 /* pilas de cajas precintadas (algunas abiertas, con astillas dentro) */
 const sit=sitiosE(rnd,14).filter(([X,Y])=>Math.hypot(X-(dcha?W-122:122),Y-96)>70&&Math.hypot(X-(dcha?112:W-112),Y-(H-88))>60);
 /* la grúa: un brazo amarillo que baja desde la pared hasta la cuna grande (con su sombra en el suelo) */
 {const GX=dcha?W-122:122;alfa(x,.3,()=>{x.fillStyle='#000';x.fillRect(GX-3+6,WTE,6,58)});x.fillStyle=NEG;x.fillRect(GX-4,WTE-2,8,44);franjasE(x,GX-3.5,WTE-2,7,42,PB);x.fillStyle=NEG;x.fillRect(GX-6,WTE+38,12,6);x.fillStyle='#5a5e66';x.fillRect(GX-5.5,WTE+38.5,11,5);
  x.strokeStyle='#8a8e96';x.lineWidth=.6;x.beginPath();x.moveTo(GX-2,WTE+44);x.lineTo(GX-2,WTE+50);x.moveTo(GX+2,WTE+44);x.lineTo(GX+2,WTE+50);x.stroke()}
 /* escotilla de carga con franjas, en la otra esquina de abajo */
 {const EX=dcha?W-150:58,EY=H-110;x.fillStyle=NEG;x.fillRect(EX-1,EY-1,94,58);franjasE(x,EX,EY,92,56,PB);x.fillStyle='#1e2228';x.fillRect(EX+4,EY+4,84,48);x.fillStyle=PB.junta;x.fillRect(EX+45.5,EY+4,1,48);
  x.fillStyle=PB.brillo;for(let k=8;k<84;k+=8)x.fillRect(EX+4+k,EY+6,.5,44);x.fillStyle='#c84a3a';x.fillRect(EX+2,EY+2,2,2);x.fillRect(EX+88,EY+2,2,2);pools.push([EX+3,EY+3,18,'#ff5a4a',.35],[EX+89,EY+3,18,'#ff5a4a',.35])}
 for(const[X,Y]of sit.filter(([X,Y])=>!(Math.abs(X-(dcha?W-104:104))<80&&Y>H-150)).slice(0,6)){const n=2+(rnd()*4|0);for(let k=0;k<n;k++)cajaArmada(x,X+(k%2)*20,Y+((k/2)|0)*15,19,14,rnd,pools,rnd()<.3)}
 /* esquirlas sueltas por el suelo y un cable que va a la cuna */
 for(let i=0;i<26;i++){const X=40+rnd()*(W-80),Y=40+rnd()*(H-80);if(Math.hypot(X-W/2,Y-H/2)<90)continue;x.fillStyle=rnd()<.5?V3:VV;alfa(x,.7,()=>x.fillRect(X,Y,1,1))}
 tuboSuelo(x,40,H-46,W/2-40,H-46,p);tuboSuelo(x,W/2+40,H-46,W-40,H-46,p);
 paredesE(x,p);puertasE(x,p);
 for(let i=110;i<W-80;i+=140){x.fillStyle=NEG;x.fillRect(i-1,WTE-4,12,5);x.fillStyle=p.luz;x.fillRect(i,WTE-3,10,3);pools.push([i+5,52,62,p.luz,.32])}
 for(const[X,Y]of[[40,40],[W-40,40],[40,H-40],[W-40,H-40]])pools.push([X,Y,34,ORO,.25]);
 light(x,W,H,pools,.65);return c}

ESCENARIOS.push({camp:'velo',tipo:'abordaje',id:'venn',n:'La nave de Venn',
 rol:'Abordajes a la expedición de la Armada (hoy siempre la nave laboratorio). La nueva saldría al azar en su lugar, sobre todo cerca de Venn.',
 actual:s=>escenaCubierta('laboratorio',null,s),
 alts:{a:{n:'El camarote del capitán',d:'Suelo gris con marquetería de oro y el emblema de la Armada, vitrinas con cristal robado, el escritorio de Venn sobre una alfombra azul y la mesa con el mapa del Velo.',f:camarote},
  b:{n:'La bodega del cristal robado',d:'Rejilla fría de carga, cajas precintadas en oro (algunas abiertas, con astillas dentro) y cristales enormes atados con cadenas en sus cunas.',f:bodega}}});

/* =====================================================================================
   TIERRA · EL MONASTERIO DE CRISTAL
   ===================================================================================== */
/* A: el claustro: losas de cristal tallado, galerías de columnas arriba y abajo, vidrieras, círculos de meditación y atriles */
function claustro(s){const rnd=rngE(s*313+71),[c,x]=cv2(W,H),pools=[];
 const L=['#26324a','#2a3852','#2e3e5a','#344662','#3a4c6a','#40546f'],T=40,ox=W/2-T/2,oy=H/2-T/2;
 pixR(x,0,0,W,H,(X,Y,I,J)=>{const u=((X-ox)%T+T)%T,v=((Y-oy)%T+T)%T,ti=Math.floor((X-ox)/T),tj=Math.floor((Y-oy)/T);if(u<.7||v<.7)return'#18203a';
  const h=Math.sin(ti*12.9+tj*78.2)*43758.5,f=h-Math.floor(h),dg=((ti+tj)&1)?u>v:u+v<T,w=1.6+f*1.2+(dg?.75:0)-(u+v)/T*.3;let k=w|0;if(dith(I,J,w-k))k++;return L[Math.max(0,Math.min(5,k))]});
 /* vetas y destellos en algunas losas */
 for(let i=0;i<16;i++){const ti=Math.floor(rnd()*W/T),tj=Math.floor(rnd()*H/T),X=ox%T-T+ti*T,Y=oy%T-T+tj*T;alfa(x,.28,()=>{x.strokeStyle=V3;x.lineWidth=.5;x.beginPath();x.moveTo(X+4+rnd()*10,Y+3);x.lineTo(X+14+rnd()*10,Y+18+rnd()*8);x.lineTo(X+22+rnd()*14,Y+T-4);x.stroke()})}
 for(let i=0;i<30;i++){x.fillStyle=VB;alfa(x,.5,()=>x.fillRect(rnd()*W,rnd()*H,.6,.6))}
 /* camino claro de las galerías al centro y el rosetón grabado (planos, muy tenues) */
 alfa(x,.06,()=>{x.fillStyle=V3;x.fillRect(W/2-22,44,44,H-88)});
 alfa(x,.2,()=>{x.strokeStyle=V3;x.lineWidth=.7;for(const r of[40,64]){x.beginPath();x.arc(W/2,H/2,r,0,6.283);x.stroke()}for(let k=0;k<12;k++){const a=k*Math.PI/6;x.beginPath();x.moveTo(W/2+Math.cos(a)*40,H/2+Math.sin(a)*40);x.quadraticCurveTo(W/2+Math.cos(a+.26)*58,H/2+Math.sin(a+.26)*58,W/2+Math.cos(a+.52)*40,H/2+Math.sin(a+.52)*40);x.stroke()}});
 /* galerías cubiertas arriba y abajo: franja en sombra, borde y columnas de cristal */
 for(const[Y0,Y1]of[[0,48],[H-48,H]]){alfa(x,.5,()=>{x.fillStyle='#10162a';x.fillRect(0,Y0,W,Y1-Y0)});x.fillStyle='#5a7a9a';alfa(x,.55,()=>x.fillRect(0,Y0?Y0:Y1-1,W,1))}
 for(let X=40;X<W;X+=64){if(Math.abs(X-W/2)<40)continue;for(const Y of[44,H-44]){
  alfa(x,.4,()=>{x.fillStyle='#080c18';x.beginPath();x.ellipse(X+7,Y+(Y<H/2?9:-9),13,6,0,0,6.283);x.fill()});
  const hx=(r,e)=>{x.beginPath();for(let k=0;k<6;k++){const a=k*Math.PI/3;x[k?'lineTo':'moveTo'](X+Math.cos(a)*r,Y+Math.sin(a)*r*e)}x.closePath()};
  x.fillStyle=NEG;hx(12.6,.85);x.fill();
  for(let k=0;k<6;k++){const a=k*Math.PI/3;x.fillStyle=[V3,V1,V4,V2,V4,V1][k];x.beginPath();x.moveTo(X,Y);x.lineTo(X+Math.cos(a)*11.8,Y+Math.sin(a)*10);x.lineTo(X+Math.cos(a+1.047)*11.8,Y+Math.sin(a+1.047)*10);x.fill()}
  x.strokeStyle=VB;alfa(x,.6,()=>{x.lineWidth=.6;hx(6.5,.85);x.stroke()});x.fillStyle=VB;x.fillRect(X-1,Y-1,2,2);pools.push([X,Y,24,VN,.3])}}
 /* muros con vidrieras de colores a los lados */
 for(const X of[0,W-16]){x.fillStyle='#161e32';x.fillRect(X,0,16,H);x.fillStyle='#3a4a68';x.fillRect(X?X:15,0,1,H);for(let Y=64;Y<H-64;Y+=58){
  x.fillStyle=NEG;x.fillRect(X+3,Y,10,28);x.fillStyle=NEG;x.beginPath();x.arc(X+8,Y,5,3.14,6.283);x.fill();for(let k=0;k<5;k++){x.fillStyle=[V6,V5,V3,VV,V1][(k+(Y/58|0))%5];x.fillRect(X+4,Y+.5+k*5.4,8,4.8)}
  x.fillStyle=VV;x.beginPath();x.arc(X+8,Y,4,3.14,6.283);x.fill();pools.push([X?X-14:30,Y+14,34,(Y/58|0)%2?VV:VN,.35])}}
 const sit=sitiosE(rnd,14).filter(([X,Y])=>Y>76&&Y<H-76&&X>44&&X<W-44);
 /* círculos de meditación: cinco cojines alrededor de un cuenco que canta */
 for(const[X,Y]of sit.slice(0,2)){for(let k=0;k<5;k++){const a=k/5*6.283+.3,cx=X+Math.cos(a)*17,cy=Y+Math.sin(a)*13;x.fillStyle=NEG;x.beginPath();x.ellipse(cx,cy,5.4,4.4,0,0,6.283);x.fill();x.fillStyle=k%2?'#5a4a7a':'#4a5a7a';x.beginPath();x.ellipse(cx,cy,4.8,3.8,0,0,6.283);x.fill();x.fillStyle='#8a7ab0';x.beginPath();x.ellipse(cx-1,cy-1,2.2,1.5,0,0,6.283);x.fill()}
  x.fillStyle=NEG;x.beginPath();x.arc(X,Y,6.4,0,6.283);x.fill();x.fillStyle=V4;x.beginPath();x.arc(X,Y,5.8,0,6.283);x.fill();x.fillStyle='#1a2a40';x.beginPath();x.arc(X,Y,3.8,0,6.283);x.fill();
  x.strokeStyle=VB;alfa(x,.7,()=>{x.lineWidth=.5;x.beginPath();x.arc(X,Y,5.8,3.6,5.2);x.stroke()});alfa(x,.35,()=>{x.strokeStyle=VN;x.lineWidth=.5;for(const r of[9,12]){x.beginPath();x.arc(X,Y,r,3.8,5.6);x.stroke()}});pools.push([X,Y,30,VN,.45])}
 /* atriles de cristal con un libro abierto */
 for(const[X,Y]of sit.slice(2,4)){x.fillStyle=NEG;x.fillRect(X-8,Y-5,16,11);x.fillStyle=V4;x.fillRect(X-7.5,Y-4.5,15,10);x.fillStyle=V1;x.fillRect(X-7.5,Y-4.5,15,2);x.fillStyle='#d8e4f0';x.fillRect(X-6,Y-3,5.6,6);x.fillStyle='#c8d4e4';x.fillRect(X+.4,Y-3,5.6,6);
  x.fillStyle='#6a7a9a';for(let k=0;k<3;k++){x.fillRect(X-5,Y-1.6+k*1.6,4,.4);x.fillRect(X+1.4,Y-1.6+k*1.6,4,.4)}x.fillStyle=VV;x.fillRect(X-.3,Y-3,.6,6);pools.push([X,Y,20,'#e8fbff',.35])}
 /* racimos de cristal que crecen del suelo */
 for(const[X,Y]of sit.slice(4,7))racimo(x,X,Y,rnd,5,[[V1,V4],[V6,V2],[V3,V1]],pools,VV);
 for(let i=0;i<3;i++)pools.push([60+rnd()*(W-120),70+rnd()*(H-140),70,'#c8e4f0',.15]);
 light(x,W,H,pools,.5);return c}
/* B: la terraza de las campanas: losas de piedra con escarcha en dos alturas, el acantilado de cristal con las celdas, carillones y el precipicio abajo */
function terraza(s){const rnd=rngE(s*313+73),[c,x]=cv2(W,H),pools=[];
 const L=['#282834','#2e2e3c','#343444','#3a3a4c','#424256'],s0=rnd()*10,esc=[118+(rnd()*10|0),252+(rnd()*10|0)];
 pixR(x,0,0,W,H,(X,Y,I,J)=>{const n=Math.sin(X*.04+s0)*Math.cos(Y*.06)+Math.sin((X-Y)*.02+s0)*.6+Math.sin(X*.5+Y*.3)*.12,banda=Y<esc[0]?.45:Y<esc[1]?0:-.3,w=1.9+n*.55+banda;let k=w|0;if(dith(I,J,w-k))k++;return L[Math.max(0,Math.min(4,k))]});
 /* losas irregulares: una red de esquinas movidas al azar; cada losa con su tono y su junta oscura */
 {const CW=38,CH=30,nx=Math.ceil(W/CW)+1,ny=Math.ceil((H-70)/CH)+1,P=[];for(let i=0;i<=nx;i++){P[i]=[];for(let j=0;j<=ny;j++)P[i][j]=[i*CW-10+(i&&i<nx?(rnd()-.5)*20:0),46+j*CH+(j?(rnd()-.5)*14:0)]}
  for(let i=0;i<nx;i++)for(let j=0;j<ny;j++){const q=[P[i][j],P[i+1][j],P[i+1][j+1],P[i][j+1]],cx=q.reduce((a,b)=>a+b[0],0)/4,cy=q.reduce((a,b)=>a+b[1],0)/4;
   x.beginPath();q.forEach(([a,b],k)=>x[k?'lineTo':'moveTo'](a+(cx-a)*.03,b+(cy-b)*.04));x.closePath();alfa(x,.22,()=>{x.fillStyle=rnd()<.5?'#4a4a60':'#20202c';x.fill()});x.strokeStyle='#18181f';x.lineWidth=.7;x.stroke();
   x.strokeStyle='#5a5a70';alfa(x,.35,()=>{x.lineWidth=.5;x.beginPath();x.moveTo(q[0][0]+1,q[0][1]+1);x.lineTo(q[1][0]-1,q[1][1]+1);x.stroke()})}}
 for(let i=0;i<10;i++){let X=rnd()*W,Y=60+rnd()*(H-90);x.strokeStyle='#18181f';alfa(x,.6,()=>{x.lineWidth=.5;x.beginPath();x.moveTo(X,Y);for(let k=0;k<4;k++){X+=(rnd()-.5)*14;Y+=rnd()*7;x.lineTo(X,Y)}x.stroke()})}
 /* escalones y nieve arrastrada al pie de cada uno */
 for(const Y of esc){x.fillStyle='#121218';x.fillRect(0,Y,W,4);x.fillStyle='#62627a';x.fillRect(0,Y-1,W,1);x.fillStyle='#20202a';x.fillRect(0,Y+4,W,2)}
 for(const Y of esc){x.fillStyle='#c8d4e4';alfa(x,.2,()=>{x.beginPath();x.moveTo(0,Y+6);for(let X=0;X<=W;X+=6)x.lineTo(X,Y+6+Math.max(0,Math.sin(X*.045+Y)*4+Math.sin(X*.13)*2+1.5));x.lineTo(W,Y+6);x.fill()})}
 for(let i=0;i<180;i++){x.fillStyle='#d8e4f0';alfa(x,.35,()=>x.fillRect(rnd()*W,rnd()*H,.6,.6))}
 /* el acantilado de cristal arriba, con las celdas de los monjes talladas y su luz cálida */
 pixR(x,0,0,W,56,(X,Y,I,J)=>{const b=40+Math.sin(X*.05+s0)*5+Math.sin(X*.17)*3;if(Y>b)return null;const f=Math.sin(X*.09+Y*.2)+Math.sin(X*.031-Y*.11+s0),v=1.4+f*.6-Y/60;let k=v|0;if(dith(I,J,v-k))k++;return['#1a2032','#222a40','#2a3450','#34405e'][Math.max(0,Math.min(3,k))]});
 for(let i=0;i<14;i++){const X=rnd()*W,Y=rnd()*30;x.strokeStyle=V3;alfa(x,.35,()=>{x.lineWidth=.6;x.beginPath();x.moveTo(X,Y);x.lineTo(X+6+rnd()*10,Y+6+rnd()*8);x.stroke()})}
 for(let X=48;X<W-30;X+=78){if(Math.abs(X-W/2)<40)continue;const Y=20+rnd()*6;x.fillStyle=NEG;x.beginPath();x.moveTo(X-8,Y+10);x.lineTo(X-8,Y);x.arc(X,Y,8,3.14,6.283);x.lineTo(X+8,Y+10);x.fill();
  x.fillStyle='#3a2a1a';x.beginPath();x.moveTo(X-6.5,Y+10);x.lineTo(X-6.5,Y);x.arc(X,Y,6.5,3.14,6.283);x.lineTo(X+6.5,Y+10);x.fill();x.fillStyle='#ffc070';x.fillRect(X-2,Y+1,4,6);x.fillStyle='#6a5a4a';x.fillRect(X-8,Y+10,16,1.4);pools.push([X,Y+6,34,'#ffb35a',.5])}
 /* la escalinata hacia la puerta del monasterio, arriba en el centro, entre dos cristales tallados */
 {const X=W/2;x.fillStyle='#14141c';x.fillRect(X-30,30,60,28);for(let k=0;k<5;k++){x.fillStyle=k%2?'#3c3c4e':'#46465c';x.fillRect(X-28,32+k*5,56,4);x.fillStyle='#d8e4f0';alfa(x,.25,()=>x.fillRect(X-28,32+k*5,56,.8))}x.fillStyle=NEG;x.fillRect(X-12,0,24,32);x.fillStyle='#2a2040';x.fillRect(X-10,0,20,30);
  x.fillStyle=VV;alfa(x,.5,()=>x.fillRect(X-1,6,2,22));for(const s of[-1,1])cristal(x,X+s*20,14,5,13,V6,V2);pools.push([X,26,50,VV,.4])}
 /* el borde del precipicio abajo: barandilla de piedra y niebla del valle */
 {const Y=H-20;pixR(x,0,Y,W,20,(X,Y2,I,J)=>dith(I>>1,J>>1,(Y2-Y)/20)?'#0e0e16':null);x.fillStyle='#14141c';x.fillRect(0,Y-4,W,4);x.fillStyle='#4a4a5e';x.fillRect(0,Y-4,W,1.2);
  for(let X=12;X<W;X+=28){x.fillStyle=NEG;x.fillRect(X-3,Y-7,6,7);x.fillStyle='#4e4e62';x.fillRect(X-2.5,Y-6.5,5,6);x.fillStyle='#d8e4f0';alfa(x,.5,()=>x.fillRect(X-2.5,Y-6.5,5,1))}
  for(let i=0;i<5;i++)bruma(x,rnd()*W,H-4,60+rnd()*40,'180,196,214',.14,.3)}
 /* carillones: postes con cristales colgando junto a los escalones, unidos por cordeles con banderitas */
 for(const Y of esc){const pos=[];for(let X=40+rnd()*20;X<W-30;X+=70+rnd()*30){if(Math.abs(X-W/2)<110)continue;pos.push(X)}
  for(let i=0;i+1<pos.length;i++){const a=pos[i],b=pos[i+1];if(b-a>130)continue;x.strokeStyle='#6a6a80';x.lineWidth=.4;x.beginPath();x.moveTo(a,Y-12);x.quadraticCurveTo((a+b)/2,Y-2,b,Y-12);x.stroke();
   for(let k=1;k<8;k++){const t=k/8,fx=a+(b-a)*t,fy=(1-t)*(1-t)*(Y-12)+2*t*(1-t)*(Y-2)+t*t*(Y-12);x.fillStyle=['#8a7ab0','#7a9ab0','#b0a07a','#9a7a8a'][k%4];x.beginPath();x.moveTo(fx-1.6,fy);x.lineTo(fx+1.6,fy);x.lineTo(fx,fy+3);x.fill()}}
  for(const X of pos){const P=Y-2;x.fillStyle=NEG;x.fillRect(X-1.5,P-12,3,14);x.fillStyle='#4a4a5a';x.fillRect(X-1,P-12,2,13);x.fillStyle='#5a5a70';x.fillRect(X-8,P-12,16,1.6);
   for(let k=0;k<4;k++){const cx=X-6+k*4,Lc=4+((k*3+(X|0))%4);x.strokeStyle='#6a6a80';x.lineWidth=.4;x.beginPath();x.moveTo(cx,P-10.4);x.lineTo(cx,P-10+Lc*.5);x.stroke();x.fillStyle=k%2?V3:VV;x.fillRect(cx-.7,P-10+Lc*.5,1.4,Lc)}pools.push([X,P-6,22,VN,.35])}}
 /* farolillos de piedra con tejadillo y racimos de cristal de hielo */
 for(const[X,Y]of sitiosE(rnd,8).filter(([X,Y])=>Y>66&&Y<H-50&&esc.every(e=>Math.abs(Y-e)>16)).slice(0,4)){if(rnd()<.55){x.fillStyle=NEG;x.fillRect(X-7,Y-7,14,14);x.fillStyle='#3e3e50';x.fillRect(X-6.5,Y-6.5,13,13);
   x.strokeStyle='#5a5a70';x.lineWidth=.6;x.beginPath();x.moveTo(X-6.5,Y-6.5);x.lineTo(X+6.5,Y+6.5);x.moveTo(X+6.5,Y-6.5);x.lineTo(X-6.5,Y+6.5);x.stroke();x.fillStyle='#d8e4f0';alfa(x,.5,()=>x.fillRect(X-6.5,Y-6.5,13,1.2));
   x.fillStyle='#ffd08a';for(const[a,b]of[[-1,-8],[-1,7],[-8,-1],[7,-1]])x.fillRect(X+a,Y+b,2,1);pools.push([X,Y,34,'#ffb35a',.45])}
  else racimo(x,X,Y,rnd,4,[[V1,V4],[V3,V1]],pools)}
 for(let i=0;i<3;i++)bruma(x,rnd()*W,80+rnd()*(H-140),70+rnd()*40,'200,214,228',.1);
 light(x,W,H,pools,.55);return c}

ESCENARIOS.push({camp:'velo',tipo:'tierra',id:'monasterio',n:'El monasterio de cristal',
 rol:'Nuevo: desembarcos y salas de prueba del Velo. Hoy usan el suelo de su sector (hielo en la niebla, sala de cristal o Archivo); como referencia, la sala de cristal del sector 2.',
 actual:s=>escenaPlaneta('cristal',false,s),
 alts:{a:{n:'El claustro',d:'Losas de cristal pulido con un rosetón grabado, galerías de columnas de cristal arriba y abajo, vidrieras en los muros, cojines de meditación y cuencos que cantan.',f:claustro},
  b:{n:'La terraza de las campanas',d:'Fuera del monasterio: losas de piedra con escarcha en dos alturas, el acantilado de cristal con las celdas iluminadas, la escalinata a la puerta y carillones de cristal.',f:terraza}}});

/* =====================================================================================
   ESPACIO · una vista nueva de cada sector
   ===================================================================================== */
/* sector 1, Bancos de niebla. A: el Faro a lo lejos barriendo la niebla */
function faroLejos(s){const rnd=rngE(s*131+11*17+3),[c,x]=cv2(W,H),pools=[];fondoEsp(x,rnd,ESP_EXTRA[11].neb);
 for(let i=0;i<6;i++)bruma(x,rnd()*W,rnd()*H,60+rnd()*70,'140,170,200',.13);
 const izq=rnd()<.5,X=izq?58+rnd()*30:W-58-rnd()*30,Y=50+rnd()*40,a=(izq?.3:Math.PI-.3)+(rnd()-.5)*.35;
 /* el haz: un abanico pálido que se apaga al cruzar la sala */
 x.save();x.translate(X,Y-10);x.rotate(a);for(const[L,w,al]of[[600,80,.07],[460,30,.065],[300,8,.08]]){const gr=x.createLinearGradient(0,0,L,0);gr.addColorStop(0,`rgba(214,238,255,${al})`);gr.addColorStop(1,'rgba(214,238,255,0)');x.fillStyle=gr;x.beginPath();x.moveTo(0,-2);x.lineTo(L,-w);x.lineTo(L,w);x.lineTo(0,2);x.fill()}x.restore();
 /* el islote de hielo con la torre y la lente de cristal */
 siluetaE(x,[[X-30,Y+14],[X-20,Y+4],[X-6,Y+2],[X+10,Y+3],[X+26,Y+8],[X+32,Y+16],[X+18,Y+24],[X-14,Y+24]],'#10161e','#33465a');
 x.fillStyle='#18222e';x.beginPath();x.ellipse(X-2,Y+10,18,5,0,0,6.283);x.fill();
 siluetaE(x,[[X-7,Y+10],[X-4,Y-8],[X+4,Y-8],[X+7,Y+10]],'#1a2430','#46607a');x.fillStyle='#2a3a4c';x.fillRect(X,Y-8,4,18);
 for(const k of[-2,4])x.fillStyle='#2e3e50',x.fillRect(X-5,Y+k,10,1);
 x.fillStyle=NEG;x.beginPath();x.arc(X,Y-11,5.4,0,6.283);x.fill();x.fillStyle='#4a7a9a';x.beginPath();x.arc(X,Y-11,4.6,0,6.283);x.fill();x.fillStyle=V3;x.beginPath();x.arc(X+Math.cos(a)*1.6,Y-11+Math.sin(a)*1.6,2.4,0,6.283);x.fill();x.fillStyle=VB;x.fillRect(X+Math.cos(a)*2-.6,Y-11+Math.sin(a)*2-.6,1.2,1.2);
 pools.push([X,Y-11,46,'#c8e8ff',.5],[X,Y-11,16,VB,.6]);
 for(let i=0;i<22;i++){const px=rnd()*W,py=rnd()*H,r=1+rnd()*3;x.fillStyle='#1c2836';x.beginPath();x.ellipse(px,py,r,r*.7,rnd()*3,0,6.283);x.fill();x.fillStyle='#4a6a88';x.fillRect(px-r*.4,py-r*.5,r*.6,.5)}
 light(x,W,H,pools,.45);return c}
/* B: témpanos a la deriva y la fila de boyas doradas que va dejando la expedición */
function tempanos(s){const rnd=rngE(s*131+11*17+5),[c,x]=cv2(W,H),pools=[];fondoEsp(x,rnd,ESP_EXTRA[11].neb);
 for(let i=0;i<5;i++)bruma(x,rnd()*W,30+rnd()*(H-60),120+rnd()*80,'150,180,210',.1,.22);
 const tem=[];for(let i=0;i<40&&tem.length<15;i++){const X=rnd()*W,Y=rnd()*H,sz=tem.length<4?16+rnd()*16:5+rnd()*9;if(Math.hypot(X-W/2,(Y-H/2)*1.6)<110&&sz>12)continue;tem.push([X,Y,sz])}
 for(const[X,Y,sz]of tem){const n=6+(rnd()*3|0),pts=[];for(let k=0;k<n;k++){const an=k/n*6.283+rnd()*.3,r=sz*(.65+rnd()*.35);pts.push([X+Math.cos(an)*r,Y+Math.sin(an)*r*.72])}
  siluetaE(x,pts,'#131b25','#2e4256');x.fillStyle='#1b2734';x.beginPath();pts.forEach(([a,b],k)=>k?x.lineTo(X+(a-X)*.6-sz*.08,Y+(b-Y)*.6-sz*.12):x.moveTo(X+(a-X)*.6-sz*.08,Y+(b-Y)*.6-sz*.12));x.closePath();x.fill();
  x.strokeStyle='#7a9ab8';alfa(x,.55,()=>{x.lineWidth=.6;x.beginPath();const k0=(n*.55)|0;x.moveTo(pts[k0][0],pts[k0][1]);for(let k=k0+1;k<n;k++)x.lineTo(pts[k][0],pts[k][1]);x.stroke()});
  for(let k=0;k<sz/3;k++){x.fillStyle='#a8c4dc';alfa(x,.5,()=>x.fillRect(X+(rnd()-.6)*sz*.8,Y+(rnd()-.6)*sz*.5,.6,.6))}if(sz>14)pools.push([X,Y,sz*1.3,'#bfe8ff',.1])}
 /* la fila de boyas: luces doradas unidas por una línea de puntos, de lado a lado */
 const y0=40+rnd()*80,y1=H-40-rnd()*80,yb=t=>y0+(y1-y0)*t+Math.sin(t*6+s)*14;
 x.setLineDash([1,3]);x.strokeStyle='#5a4a2a';x.lineWidth=.5;x.beginPath();for(let t=0;t<=1;t+=.02)x[t?'lineTo':'moveTo'](30+t*(W-60),yb(t));x.stroke();x.setLineDash([]);
 for(let k=0;k<9;k++){const t=k/8,X=30+t*(W-60),Y=yb(t);x.fillStyle=NEG;x.fillRect(X-2.5,Y-2.5,5,5);x.fillStyle='#3a3c44';x.fillRect(X-2,Y-2,4,4);x.fillStyle=ORO3;x.fillRect(X-.6,Y-.6,1.2,1.2);pools.push([X,Y,14,ORO,.5])}
 light(x,W,H,pools,.45);return c}
/* sector 2, Salas de Cristal. A: las Salas vistas desde fuera, un islote coronado de agujas */
function catedral(s){const rnd=rngE(s*131+12*17+3),[c,x]=cv2(W,H),pools=[];fondoEsp(x,rnd,ESP_EXTRA[12].neb);
 const izq=rnd()<.5,BX=izq?120:W-120,BY=H+6;
 siluetaE(x,[[BX-150,BY],[BX-120,BY-34],[BX-60,BY-52],[BX+10,BY-58],[BX+80,BY-48],[BX+140,BY-26],[BX+160,BY]],'#0c0e16','#22263a');
 const ag=[];for(let k=0;k<11;k++){const t=k/10,X=BX-104+t*208+(rnd()-.5)*10,h=22+Math.sin(t*3.14)*74+rnd()*16,w=5+rnd()*5;ag.push([X,BY-50+Math.abs(t-.5)*36,h,w])}
 ag.sort((a,b)=>a[2]-b[2]);for(const[X,Y,h,w]of ag){x.fillStyle='#0e1422';x.beginPath();x.moveTo(X-w,Y);x.lineTo(X,Y-h);x.lineTo(X+w,Y);x.fill();x.fillStyle='#162036';x.beginPath();x.moveTo(X,Y);x.lineTo(X,Y-h);x.lineTo(X+w,Y);x.fill();
  x.strokeStyle='#3a5a82';alfa(x,.55,()=>{x.lineWidth=.5;x.beginPath();x.moveTo(X-w,Y);x.lineTo(X,Y-h);x.stroke()});
  if(rnd()<.7){const wy=Y-h*(.25+rnd()*.4),col=rnd()<.5?VN:VV;x.fillStyle=col;x.fillRect(X+1,wy,1,1.4);pools.push([X+1.5,wy,8,col,.35])}}
 pools.push([BX,BY-60,80,VV,.16],[BX,BY-30,60,VN,.12]);
 for(let i=0;i<12;i++){const X=rnd()*W,Y=rnd()*H*.75,sz=2+rnd()*4;x.save();x.translate(X,Y);x.rotate(rnd()*3);x.fillStyle='#16243a';x.beginPath();x.moveTo(0,-sz);x.lineTo(sz*.5,0);x.lineTo(0,sz);x.lineTo(-sz*.5,0);x.fill();x.restore();if(rnd()<.3){x.fillStyle=VB;x.fillRect(X,Y-sz*.5,.6,.6)}}
 light(x,W,H,pools,.45);return c}
/* B: losas de espejo flotando, que reflejan las estrellas y parten la luz en un arco iris tenue */
function espejos(s){const rnd=rngE(s*131+12*17+5),[c,x]=cv2(W,H),pools=[];fondoEsp(x,rnd,ESP_EXTRA[12].neb);
 const ls=[];for(let g=0;g<60&&ls.length<7;g++){const X=40+rnd()*(W-80),Y=30+rnd()*(H-60);if(Math.hypot(X-W/2,(Y-H/2)*1.5)<110||ls.some(([a,b])=>Math.hypot(a-X,b-Y)<80))continue;ls.push([X,Y])}
 ls.forEach(([X,Y],i)=>{const w=16+rnd()*34,h=6+rnd()*10,a=rnd()*3.14;
  if(i<3){/* abanico de colores que sale del canto, muy tenue */const b=a+(rnd()-.5)*.8,L=110+rnd()*60;x.save();x.translate(X,Y);x.rotate(b);['255,106,106','255,208,106','106,255,154','106,200,255','168,106,255'].forEach((col,k)=>{const gr=x.createLinearGradient(w/2,0,w/2+L,0);gr.addColorStop(0,`rgba(${col},.1)`);gr.addColorStop(1,`rgba(${col},0)`);x.fillStyle=gr;x.beginPath();x.moveTo(w/2,-1);x.lineTo(w/2+L,(k-2.5)*9);x.lineTo(w/2+L,(k-1.5)*9);x.lineTo(w/2,1);x.fill()});x.restore()}
  x.save();x.translate(X,Y);x.rotate(a);x.transform(1,0,(rnd()-.5)*.8,1,0,0);
  x.fillStyle=NEG;x.fillRect(-w/2-1,-h/2-1,w+2,h+2);x.fillStyle='#2a3a58';x.fillRect(-w/2,-h/2,w,h);const gr=x.createLinearGradient(-w/2,-h/2,w/2,h/2);gr.addColorStop(0,'#16223a');gr.addColorStop(.5,'#24365a');gr.addColorStop(1,'#121a30');x.fillStyle=gr;x.fillRect(-w/2+1,-h/2+1,w-2,h-2);
  for(let k=0;k<5;k++){x.fillStyle=rnd()<.5?'#d8e0e8':'#8a96a6';x.fillRect(-w/2+1+rnd()*(w-2),-h/2+1+rnd()*(h-2),.6,.6)}
  alfa(x,.18,()=>{x.fillStyle=VB;x.beginPath();x.moveTo(-w*.2,-h/2+1);x.lineTo(-w*.05,-h/2+1);x.lineTo(-w*.25,h/2-1);x.lineTo(-w*.4,h/2-1);x.fill()});
  x.strokeStyle='#9ac8f0';alfa(x,.6,()=>{x.lineWidth=.5;x.beginPath();x.moveTo(-w/2,-h/2);x.lineTo(w/2,-h/2);x.stroke()});x.restore();pools.push([X,Y,w*.7,VN,.15])});
 light(x,W,H,pools,.45);return c}
/* sector 3, el Archivo. A: los anillos de glifos que giran alrededor del corazón del Archivo */
function anillos(s){const rnd=rngE(s*131+13*17+3),[c,x]=cv2(W,H),pools=[];fondoEsp(x,rnd,ESP_EXTRA[13].neb);
 const dcha=rnd()<.5,CX=dcha?W-30:30,CY=H*.12+rnd()*30,inc=(dcha?-.32:.32)+(rnd()-.5)*.15;
 /* el corazón: una geoda violeta asomando por la esquina */
 const gr=x.createRadialGradient(CX,CY,0,CX,CY,110);gr.addColorStop(0,'rgba(199,155,255,.24)');gr.addColorStop(1,'rgba(199,155,255,0)');x.fillStyle=gr;x.beginPath();x.arc(CX,CY,110,0,6.283);x.fill();
 x.fillStyle='#16121e';x.beginPath();x.arc(CX,CY,30,0,6.283);x.fill();x.strokeStyle='#3a3050';x.lineWidth=1;x.stroke();for(let k=0;k<10;k++){const t=k/10*6.283;cristal(x,CX+Math.cos(t)*16,CY+Math.sin(t)*16,3,6,k%2?V6:V2,'#3a2c66',false)}pools.push([CX,CY,40,VV,.5]);
 /* los anillos: bandas finas con muescas y glifos que cruzan la sala */
 for(const[R,e]of[[90,.5],[180,.42],[290,.38],[420,.34],[560,.3]]){x.save();x.translate(CX,CY);x.rotate(inc);x.strokeStyle='#1c1830';x.lineWidth=5;x.beginPath();x.ellipse(0,0,R,R*e,0,0,6.283);x.stroke();
  x.strokeStyle='#332a58';x.lineWidth=.5;x.beginPath();x.ellipse(0,0,R-2,(R-2)*e,0,0,6.283);x.stroke();x.beginPath();x.ellipse(0,0,R+2,(R+2)*e,0,0,6.283);x.stroke();
  const n=R/5|0;for(let k=0;k<n;k++){const t=k/n*6.283,gx=Math.cos(t)*R,gy=Math.sin(t)*R*e;x.fillStyle=k%9===0?VV:'#5a4a90';x.fillRect(gx-.4,gy-.4,k%3?.8:1.2,.8);if(k%11===0)glifo(x,gx,gy-.5,1.4,rnd,'#a88ae8',.55)}x.restore()}
 for(let i=0;i<8;i++){const R=[180,290,420][i%3],e=[.42,.38,.34][i%3],t=rnd()*6.283,ux=Math.cos(t)*R,uy=Math.sin(t)*R*e,gx=CX+ux*Math.cos(inc)-uy*Math.sin(inc),gy=CY+ux*Math.sin(inc)+uy*Math.cos(inc);if(gx>0&&gx<W&&gy>0&&gy<H)pools.push([gx,gy,18,VV,.35])}
 light(x,W,H,pools,.45);return c}
/* B: el río de memorias, una corriente violeta con tablillas de cristal grabadas a la deriva */
function rioMemorias(s){const rnd=rngE(s*131+13*17+5),[c,x]=cv2(W,H),pools=[];fondoEsp(x,rnd,ESP_EXTRA[13].neb);
 const y0=rnd()*H*.35,y1=H*.65+rnd()*H*.35,cy1=y0+H*.7,yr=t=>{const u=1-t;return u*u*y0+2*u*t*cy1+t*t*y1};
 for(const[lw,col,al]of[[70,'106,90,160',.05],[40,'140,110,220',.05],[16,'199,155,255',.06],[4,'232,220,255',.08]]){x.strokeStyle=`rgba(${col},${al})`;x.lineWidth=lw;x.lineCap='round';x.beginPath();for(let t=-.05;t<=1.05;t+=.02)x[t>-.05?'lineTo':'moveTo'](t*W,yr(t));x.stroke()}x.lineCap='butt';
 for(let i=0;i<1100;i++){const t=rnd(),X=t*W,Y=yr(t)+(rnd()+rnd()-1)*34;x.fillStyle=rnd()<.6?'#3a2c66':rnd()<.5?'#6a5aa0':'#c79bff';alfa(x,.55,()=>x.fillRect(X,Y,.6+rnd()*1.8,.5))}
 for(let i=0;i<8;i++){const t=(i+.5)/8+(rnd()-.5)*.05,X=t*W,Y=yr(t)+(rnd()-.5)*44;if(Math.hypot(X-W/2,Y-H/2)<55)continue;const w=11+rnd()*9,h=w*1.35;
  x.save();x.translate(X,Y);x.rotate((rnd()-.5)*1.4);x.fillStyle=NEG;x.fillRect(-w/2-1,-h/2-1,w+2,h+2);x.fillStyle='#1e1a36';x.fillRect(-w/2,-h/2,w,h);x.fillStyle='#2a2448';x.fillRect(-w/2,-h/2,w/2,h);x.fillStyle='#8a7ac8';x.fillRect(-w/2,-h/2,w,.6);
  x.strokeStyle='#7a6ab0';x.lineWidth=.5;for(let k=3;k<h-2;k+=2.6){x.beginPath();x.moveTo(-w/2+2,-h/2+k);x.lineTo(-w/2+2+(w-4)*(.4+rnd()*.6),-h/2+k);x.stroke()}
  if(rnd()<.4){/* una memoria: la silueta de una nave antigua */x.fillStyle='#d8c8ff';alfa(x,.7,()=>{x.beginPath();x.moveTo(-4,2.5);x.lineTo(4,0);x.lineTo(-4,-2.5);x.lineTo(-2,0);x.fill()})}x.restore();pools.push([X,Y,22,VV,.4])}
 light(x,W,H,pools,.45);return c}

const ESP=[[11,'Los Bancos de niebla',[faroLejos,'El Faro a lo lejos','Una torre de hielo con su lente en una esquina; el haz pálido cruza la sala entre bancos de niebla.'],[tempanos,'Témpanos y boyas','Bloques de hielo a la deriva y la fila de boyas doradas que va dejando la expedición de Venn.']],
 [12,'Las Salas de Cristal',[catedral,'La catedral de cristal','Las Salas vistas desde fuera: un islote con agujas de cristal y ventanas que brillan, asomando por abajo.'],[espejos,'Los espejos','Losas de espejo flotando que reflejan las estrellas y parten la luz en arcos iris muy tenues.']],
 [13,'El Archivo',[anillos,'Los anillos de glifos','Anillos enormes cubiertos de glifos que giran alrededor del corazón del Archivo, en una esquina.'],[rioMemorias,'El río de memorias','Una corriente violeta cruza la sala arrastrando tablillas de cristal grabadas; en algunas se ve una nave antigua.']]];
ESP.forEach(([n,nom,A,B],i)=>ESCENARIOS.push({camp:'velo',tipo:'espacio',id:'esp'+(i+1),n:'Sector '+(i+1)+' · '+nom,
 rol:`Combates en el espacio del sector ${i+1} (emboscadas de la expedición, restos y la corbeta de Venn). Hoy: el estilo ${n} de siempre.`,
 actual:s=>escenaEspacio(n,'emboscada',s),
 alts:{a:{n:A[1],d:A[2],f:A[0]},b:{n:B[1],d:B[2],f:B[0]}}}));
})();
