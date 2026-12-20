/* Catálogo de escenarios de combate · El canto del Enjambre (contrato y reglas en disenos-comun.js)
   - Abordaje: la nave colmena viva (carne y quitina), distinta de la nave colonial infestada
   - Tierra: el campo de cultivo arrasado de una colonia agrícola (sector 1)
   - Espacio: una vista nueva de cada sector (estilos 8, 9 y 10)
   Colores: la quitina morada de la campaña (Q1…Q5, QL, QVE, QAMB… en juego/js/enjambre.js). */
(()=>{
const TAU=6.283;
/* ---------- utilidades ---------- */
const hexPath=(x,X,Y,r,k=1,rot=0)=>{x.beginPath();for(let i=0;i<6;i++){const a=rot+i*Math.PI/3;x[i?'lineTo':'moveTo'](X+Math.cos(a)*r,Y+Math.sin(a)*r*k)}x.closePath()};
const dCentro=(X,Y)=>Math.hypot(X-W/2,(Y-H/2)*1.25);
const cercaPuerta=(X,Y,m)=>LOCKS.some(([a,b])=>a===W/2?Math.abs(X-a)<29+m&&Math.abs(Y-b)<11+m:Math.abs(X-a)<11+m&&Math.abs(Y-b)<29+m);
/* pintado rápido píxel a píxel: fl(X,Y) se calcula una vez por píxel lógico (lo caro: senos) y fc(v,i,j,Xl,Yl) por píxel real (tramado y color) */
const RGB={};const rgbDe=c=>RGB[c]||(RGB[c]=hex(c));
function pixD(x,X0,Y0,w,h,fl,fc){const r=x.canvas._r||1,BW=W*r,BH=H*r,L0=Math.max(0,Math.floor(X0)),T0=Math.max(0,Math.floor(Y0)),L1=Math.min(W,Math.ceil(X0+w)),T1=Math.min(H,Math.ceil(Y0+h));if(L1<=L0||T1<=T0)return;
 const LW=L1-L0,LH=T1-T0,V=new Float32Array(LW*LH);for(let Y=0;Y<LH;Y++)for(let X=0;X<LW;X++)V[Y*LW+X]=fl(L0+X+.5,T0+Y+.5);
 const i0=L0*r,j0=T0*r,IW=LW*r,IH=LH*r,im=x.getImageData(i0,j0,IW,IH),d=im.data;
 for(let j=0;j<IH;j++){const Yl=(j/r)|0;for(let i=0;i<IW;i++){const Xl=(i/r)|0,c=fc(V[Yl*LW+Xl],i0+i,j0+j,L0+Xl,T0+Yl);if(c){const v=rgbDe(c),a=(j*IW+i)*4;d[a]=v[0];d[a+1]=v[1];d[a+2]=v[2];d[a+3]=255}}}
 x.putImageData(im,i0,j0)}
const tramaRampa=RP=>{const n1=RP.length-1;return(v,I,J)=>{let k=v|0;if(dith(I,J,v-k))k++;return RP[k<0?0:k>n1?n1:k]}};
/* suelo de ruido con tramado (el mismo dibujo que los planetas del juego) */
const nRuido=(X,Y,s0,esc)=>Math.sin(X*.035*esc+s0)*Math.cos(Y*.05*esc)+Math.sin((X+Y)*.014*esc+s0)*.8+Math.sin(X*.2+Y*.12)*.22+Math.sin(X*.8+Y*.33)*Math.sin(Y*.7-X*.3)*.1;
function ruido(x,RP,rnd,X0=0,Y0=0,w=W,h=H,esc=1){const s0=rnd()*10,n1=RP.length-1;pixD(x,X0,Y0,w,h,(X,Y)=>(nRuido(X,Y,s0,esc)+2)/4*n1,tramaRampa(RP))}
/* nebulosa como la del juego (nebulaE), calculada por píxel lógico */
function nebD(x,NX,NY,NR,ramp,rnd){const s=rnd()*10,n=ramp.length;pixD(x,NX-NR,NY-NR,NR*2,NR*2,(X,Y)=>{const i=X-NX,j=Y-NY,q=Math.sin(i*.06+j*.035+s)*.15+Math.sin(i*.022-j*.08+s)*.15+Math.sin(i*.18+j*.15)*.04+Math.sin(i*.5-j*.37)*Math.sin(j*.55+i*.2)*.03,d=Math.hypot(i,j*1.3)/NR+q;return d>=1?-1:(1-d)*n},
 (v,I,J)=>{if(v<0)return null;let k=v|0;if(dith(I>>1,J>>1,v-k))k++;return k>0?ramp[Math.min(n-1,k-1)]:null})}
/* las grietas de los géiseres (posiciones fijas del combate en tierra) */
function grietas(x,pools){for(const[X,Y]of CRACKS){for(let k=-14;k<15;k++){x.fillStyle='#120810';x.fillRect(X+k,Y+Math.round(Math.sin(k*.5)*3),2,3)}pools.push([X,Y,30,'#b07bff',.4])}}
/* una vena que serpentea (con brillo) */
function vena(x,pts,g,c1,c2,c3){x.lineCap='round';x.lineJoin='round';for(const[lw,col]of[[g+1.2,c1],[g,c2],[g*.3,c3]]){x.strokeStyle=col;x.lineWidth=lw;x.beginPath();pts.forEach(([a,b],i)=>i?x.lineTo(a,b):x.moveTo(a,b));x.stroke()}x.lineCap='butt';x.lineJoin='miter'}
/* fondo de espacio del mismo sector (degradado, nebulosas de su estilo y estrellas), con las nebulosas en otro sitio */
function baseEsp(sec,rnd,nebs){const[c,x]=cv2(W,H),NB=(ESP_EXTRA[sec]&&ESP_EXTRA[sec].neb)||[['#14121c','#1c1826','#262032','#30283e'],['#10181c','#152228','#1c2e34','#243a40']];
 pixD(x,0,0,W,H,(X,Y)=>Y/H*.8,(v,i,j)=>dith(i>>1,j>>1,v)?'#0a0d13':'#06080b');
 nebs.forEach(([a,b,r],k)=>nebD(x,a+(rnd()-.5)*50,b+(rnd()-.5)*30,r,NB[k%2],rnd));
 for(let i=0;i<700;i++){const X=rnd()*W,Y=rnd()*H;x.fillStyle=['#2a3040','#4a5464','#8a96a6','#d8e0e8','#e8d0a0'][rnd()*5|0];x.fillRect((X*2|0)/2,(Y*2|0)/2,i%11===0?1:.5,i%11===0?1:.5)}
 return[c,x]}
/* roca de asteroide con luz de arriba a la izquierda */
function roca(x,X,Y,R,rnd,c0='#16121a',c1='#221c28',borde='#2e2836'){x.fillStyle='#07060a';x.beginPath();x.ellipse(X,Y,R+.6,R*.8+.6,0,0,TAU);x.fill();x.fillStyle=c0;x.beginPath();x.ellipse(X,Y,R,R*.8,0,0,TAU);x.fill();
 x.fillStyle=c1;x.beginPath();x.ellipse(X-R*.2,Y-R*.2,R*.62,R*.46,0,0,TAU);x.fill();x.strokeStyle=borde;x.lineWidth=.6;x.beginPath();x.ellipse(X,Y,R,R*.8,0,3.5,5.3);x.stroke();
 if(R>9)for(let k=0;k<2;k++){const a=X+(rnd()-.5)*R,b=Y+(rnd()-.5)*R*.6,r=R*.12;x.fillStyle='#0c0a10';x.beginPath();x.ellipse(a,b,r,r*.7,0,0,TAU);x.fill()}}

/* =====================================================================================
   Abordaje · la nave colmena viva
   ===================================================================================== */
/* A · el vientre de carne: suelo de tejido en placas blandas, venas, costillas de quitina y espiráculos */
function vientre(s){const rnd=rngE(s*977+4101),[c,x]=cv2(W,H),pools=[];
 ruido(x,['#281820','#2d1b24','#321e28','#37212c'],rnd,WTE,WTE,W-2*WTE,H-2*WTE,1.2);
 /* pliegues grandes de carne: bultos blandos con luz arriba a la izquierda y sombra abajo a la derecha */
 for(let k=0;k<9;k++){const lado=k%4,X=lado<2?60+rnd()*(W-120):lado===2?45+rnd()*50:W-45-rnd()*50,Y=lado===0?45+rnd()*40:lado===1?H-45-rnd()*40:60+rnd()*(H-120),rx=26+rnd()*30,ry=rx*(.5+rnd()*.3),an=rnd()*3;
  alfa(x,.4,()=>{x.fillStyle='#1c0e16';x.beginPath();x.ellipse(X+3,Y+3,rx,ry,an,0,TAU);x.fill()});alfa(x,.3,()=>{x.fillStyle='#4a2a3a';x.beginPath();x.ellipse(X-2,Y-2,rx*.85,ry*.8,an,0,TAU);x.fill()})}
 /* placas de tejido: celdas blandas de tamaños distintos, con juntas oscuras y brillo arriba a la izquierda (el «tramado» de la carne) */
 for(let j=WTE-4,f=0;j<H-WTE+12;j+=21,f++)for(let i=WTE-8+(f%2)*12;i<W-WTE+12;i+=24){const X=i+(rnd()-.5)*8,Y=j+(rnd()-.5)*7,R0=9+rnd()*6,pts=[];
  for(let k=0;k<7;k++){const a=k*TAU/7+rnd()*.35,r=R0*(.85+rnd()*.3);pts.push([X+Math.cos(a)*r*1.1,Y+Math.sin(a)*r*.85])}
  x.beginPath();pts.forEach(([a,b],k)=>k?x.lineTo(a,b):x.moveTo(a,b));x.closePath();
  alfa(x,.3,()=>{x.fillStyle=['#3e2432','#2a1620','#36202c','#2e1a26'][rnd()*4|0];x.fill()});alfa(x,.75,()=>{x.strokeStyle='#1a0c14';x.lineWidth=.9;x.stroke()});
  alfa(x,.5,()=>{x.strokeStyle='#4e2e3e';x.lineWidth=.5;x.beginPath();x.ellipse(X,Y,R0*.75,R0*.55,0,3.3,4.9);x.stroke()});
  if(rnd()<.1){x.fillStyle='#46283a';x.beginPath();x.ellipse(X+(rnd()-.5)*6,Y+(rnd()-.5)*4,2,1.4,0,0,TAU);x.fill()}}
 /* venas que salen de las paredes y se pierden antes del centro */
 for(let v=0;v<16;v++){const lado=v%4;let X=lado<2?40+rnd()*(W-80):lado===2?WTE:W-WTE,Y=lado===0?WTE:lado===1?H-WTE:40+rnd()*(H-80);if(cercaPuerta(X,Y,14))continue;
  let a=Math.atan2(H/2-Y,W/2-X)+(rnd()-.5)*1.2;const pts=[[X,Y]];
  for(let k=0;k<12;k++){a+=(rnd()-.5)*.9;X+=Math.cos(a)*11;Y+=Math.sin(a)*11;if(dCentro(X,Y)<125)break;pts.push([X,Y]);
   if(rnd()<.18){const b=a+(rnd()<.5?1:-1)*(.7+rnd()*.5);vena(x,[[X,Y],[X+Math.cos(b)*14,Y+Math.sin(b)*14],[X+Math.cos(b+.3)*24,Y+Math.sin(b+.3)*24]],.7,'#1a0c14','#5a2440','#8a3e5e')}}
  vena(x,pts,1.6,'#1a0c14','#5e2644','#9a4a6c')}
 /* costillas de quitina que entran desde las paredes de arriba y abajo */
 for(const top of[1,0])for(let X=62+rnd()*20;X<W-50;X+=84+rnd()*20){if(Math.abs(X-W/2)<72)continue;const Y0=top?WTE:H-WTE,d=top?1:-1,L=40+rnd()*16,cx=X+(X<W/2?1:-1)*(8+rnd()*12);
  const band=(w,col)=>{x.fillStyle=col;x.beginPath();x.moveTo(X-w,Y0);x.quadraticCurveTo(cx-w*.6,Y0+d*L*.6,cx,Y0+d*L);x.quadraticCurveTo(cx+w*.6,Y0+d*L*.6,X+w,Y0);x.closePath();x.fill()};
  band(9,'#0e0812');band(8,'#24142e');band(5.6,'#30203e');alfa(x,.8,()=>{x.strokeStyle='#5a4278';x.lineWidth=.6;x.beginPath();x.moveTo(X-4,Y0);x.quadraticCurveTo(cx-3,Y0+d*L*.6,cx,Y0+d*(L-2));x.stroke()});
  for(let k=1;k<5;k++){x.fillStyle='#160a1e';x.fillRect(X+(cx-X)*k/5-5+k*.8,Y0+d*L*k/5.6,10-k*2,.8)}}
 /* sacos con yema verde y espiráculos que respiran, en sitios seguros */
 const sit=sitiosE(rnd,8);
 for(const[X,Y]of sit.slice(0,4)){const n=3+(rnd()*3|0);for(let k=0;k<n;k++){const a=X+(k%3)*8+rnd()*3,b=Y+((k/3)|0)*8+rnd()*3,r=3.4+rnd()*2;
  x.fillStyle='#0e0812';x.beginPath();x.ellipse(a,b+1,r+.8,r*.85+.8,0,0,TAU);x.fill();x.fillStyle='#5a3048';x.beginPath();x.ellipse(a,b,r,r*.85,0,0,TAU);x.fill();
  x.fillStyle='#7a4a62';x.beginPath();x.ellipse(a-r*.3,b-r*.3,r*.45,r*.35,0,0,TAU);x.fill();x.fillStyle='#b8d860';x.fillRect(a-.7,b-.2,1.4,1.4)}pools.push([X+8,Y+4,26,'#a8e060',.28])}
 for(const[X,Y]of sit.slice(4,7)){x.fillStyle='#0e0812';x.beginPath();x.ellipse(X,Y,9,6,0,0,TAU);x.fill();x.fillStyle='#6a3048';x.beginPath();x.ellipse(X,Y,8,5.2,0,0,TAU);x.fill();
  x.fillStyle='#120810';x.beginPath();x.ellipse(X,Y+.4,4.4,2.4,0,0,TAU);x.fill();x.strokeStyle='#9a5070';x.lineWidth=.5;for(let k=0;k<8;k++){const a=k*TAU/8;x.beginPath();x.moveTo(X+Math.cos(a)*5,Y+Math.sin(a)*3);x.lineTo(X+Math.cos(a)*7.6,Y+Math.sin(a)*4.8);x.stroke()}
  alfa(x,.5,()=>{x.fillStyle='#3a1a2a';x.beginPath();x.ellipse(X,Y,14,9,0,0,TAU);x.fill()});x.fillStyle='#120810';x.beginPath();x.ellipse(X,Y+.4,4.4,2.4,0,0,TAU);x.fill()}
 /* paredes de quitina: placas como de caparazón, con la carne asomando por el borde */
 x.fillStyle='#120a16';x.fillRect(0,0,W,WTE);x.fillRect(0,H-WTE,W,WTE);x.fillRect(0,0,WTE,H);x.fillRect(W-WTE,0,WTE,H);
 const placa=(X,Y,w,h)=>{x.fillStyle='#07040a';x.beginPath();x.roundRect(X-.5,Y-.5,w+1,h+1,4);x.fill();x.fillStyle='#1e1228';x.beginPath();x.roundRect(X,Y,w,h,4);x.fill();x.fillStyle='#281a36';x.beginPath();x.roundRect(X+1.5,Y+1.5,w-3,h-4,3);x.fill();
  alfa(x,.7,()=>{x.fillStyle='#3e2a5a';x.fillRect(X+3,Y+1.5,w-6,.6)});alfa(x,.35,()=>{x.fillStyle='#8a70b8';x.fillRect(X+3,Y+2,w*.35,.5)})};
 for(let i=0;i<W;i+=26){placa(i+1,2,24,14);placa(i+1,H-16,24,14)}for(let j=WTE;j<H-WTE;j+=26){placa(2,j+1,14,24);placa(W-16,j+1,14,24)}
 /* labio de carne en el borde interior de la pared */
 x.fillStyle='#4a2236';for(let i=WTE;i<W-WTE;i+=5){const a=1.5+rnd()*2;x.beginPath();x.ellipse(i+2.5,WTE,3,a,0,0,TAU);x.ellipse(i+2.5,H-WTE,3,a,0,0,TAU);x.fill()}
 for(let j=WTE;j<H-WTE;j+=5){const a=1.5+rnd()*2;x.beginPath();x.ellipse(WTE,j+2.5,a,3,0,0,TAU);x.ellipse(W-WTE,j+2.5,a,3,0,0,TAU);x.fill()}
 x.fillStyle='#07040a';x.fillRect(WTE-1,WTE-1,W-2*WTE+2,.8);x.fillRect(WTE-1,H-WTE+.2,W-2*WTE+2,.8);x.fillRect(WTE-1,WTE-1,.8,H-2*WTE+2);x.fillRect(W-WTE+.2,WTE-1,.8,H-2*WTE+2);
 /* nódulos que brillan en las paredes: las lámparas de esta nave */
 for(let i=110;i<W-80;i+=140){for(const Y of[WTE-4,H-WTE+4]){x.fillStyle='#07040a';x.beginPath();x.arc(i+5,Y,4,0,TAU);x.fill();x.fillStyle=QVE2;x.beginPath();x.arc(i+5,Y,3.2,0,TAU);x.fill();x.fillStyle=QVE;x.beginPath();x.arc(i+4.4,Y-.6,1.6,0,TAU);x.fill();pools.push([i+5,Y<H/2?44:H-44,50,'#7dff9a',.3])}}
 for(const Y of[90,H-90])for(const X of[WTE-4,W-WTE+4]){x.fillStyle=QVE2;x.beginPath();x.arc(X,Y,2.6,0,TAU);x.fill();x.fillStyle=QVE;x.fillRect(X-.8,Y-.8,1.6,1.6);pools.push([X<W/2?44:W-44,Y,40,'#7dff9a',.3])}
 /* puertas: esfínteres abiertos con labios de músculo (mismo hueco que las de siempre) */
 for(const[X,Y]of LOCKS){const hz=X===W/2,w=hz?58:22,h=hz?22:58;
  x.fillStyle='#07040a';x.beginPath();x.roundRect(X-w/2-2,Y-h/2-2,w+4,h+4,9);x.fill();x.fillStyle='#6a3048';x.beginPath();x.roundRect(X-w/2-.5,Y-h/2-.5,w+1,h+1,9);x.fill();
  x.fillStyle='#0a0508';x.beginPath();x.roundRect(X-w/2+3,Y-h/2+3,w-6,h-6,7);x.fill();x.fillStyle='#1a0c14';x.beginPath();x.roundRect(X-w/2+6,Y-h/2+6,w-12,h-12,5);x.fill();
  x.strokeStyle='#a05878';x.lineWidth=.6;x.beginPath();x.roundRect(X-w/2-.5,Y-h/2-.5,w+1,h+1,9);x.stroke();
  x.strokeStyle='#3a1626';x.lineWidth=.6;for(let k=6;k<(hz?w:h)-4;k+=5){hz?(x.beginPath(),x.moveTo(X-w/2+k,Y-h/2),x.lineTo(X-w/2+k+1,Y-h/2+3),x.moveTo(X-w/2+k,Y+h/2),x.lineTo(X-w/2+k+1,Y+h/2-3),x.stroke()):(x.beginPath(),x.moveTo(X-w/2,Y-h/2+k),x.lineTo(X-w/2+3,Y-h/2+k+1),x.moveTo(X+w/2,Y-h/2+k),x.lineTo(X+w/2-3,Y-h/2+k+1),x.stroke())}
  pools.push([X,Y,26,'#c05080',.25])}
 for(const[X,Y]of[[70,70],[W-70,70],[70,H-70],[W-70,H-70]])pools.push([X,Y,70,'#b0406a',.18]);
 light(x,W,H,pools,.65);return c}

/* B · la bodega de cera: placas hexagonales de quitina, celdas con larvas en los bordes, columnas de resina y luz ámbar */
function panal(s){const rnd=rngE(s*977+5303),[c,x]=cv2(W,H),pools=[];
 x.fillStyle='#17121a';x.fillRect(0,0,W,H);
 const r=17,dx=r*1.5,dy=r*Math.sqrt(3);
 for(let i=0,col=0;i<W+r;i+=dx,col++)for(let j=(col%2)*dy/2;j<H+r;j+=dy){const X=i+WTE-6,Y=j+WTE-10;
  hexPath(x,X,Y,r-1);x.fillStyle=['#2c2430','#29212d','#2f2733','#2b2330'][rnd()*4|0];x.fill();
  /* bisel: claro arriba a la izquierda, oscuro abajo a la derecha */
  x.strokeStyle='#40354a';x.lineWidth=.6;x.beginPath();for(let k=3;k<=5;k++){const a=k*Math.PI/3,b=(k+1)*Math.PI/3;x.moveTo(X+Math.cos(a)*(r-1.6),Y+Math.sin(a)*(r-1.6));x.lineTo(X+Math.cos(b)*(r-1.6),Y+Math.sin(b)*(r-1.6))}x.stroke();
  x.strokeStyle='#1d1722';x.beginPath();for(let k=0;k<=2;k++){const a=k*Math.PI/3,b=(k+1)*Math.PI/3;x.moveTo(X+Math.cos(a)*(r-1.6),Y+Math.sin(a)*(r-1.6));x.lineTo(X+Math.cos(b)*(r-1.6),Y+Math.sin(b)*(r-1.6))}x.stroke();
  const q=rnd();if(q<.3)alfa(x,.4,()=>{hexPath(x,X,Y,r*.55);x.strokeStyle='#3a3042';x.lineWidth=.5;x.stroke()});
  else if(q<.38){x.strokeStyle='#17121a';x.lineWidth=.6;x.beginPath();let a=X+(rnd()-.5)*8,b=Y+(rnd()-.5)*8;x.moveTo(a,b);for(let k=0;k<3;k++){a+=(rnd()-.5)*12;b+=(rnd()-.5)*12;x.lineTo(a,b)}x.stroke()}
  if(rnd()<.12)alfa(x,.35,()=>{x.fillStyle=QAMB2;x.beginPath();x.ellipse(X+Math.cos(.5)*r*.9,Y+Math.sin(.5)*r*.9,3+rnd()*3,1.6,.5,0,TAU);x.fill()})}
 /* charcos de resina y columnas de resina endurecida */
 const sit=sitiosE(rnd,7);
 for(const[X,Y]of sit.slice(0,3)){const R=12+rnd()*4;alfa(x,.2,()=>{x.fillStyle=QAMB2;x.beginPath();x.ellipse(X+2,Y+3,R+8+rnd()*6,R*.7+5,rnd()*.6,0,TAU);x.fill()});
  alfa(x,.5,()=>{x.fillStyle='#0e0a06';x.beginPath();x.ellipse(X+4,Y+5,R,R*.8,0,0,TAU);x.fill()});x.fillStyle='#07080a';x.beginPath();x.arc(X,Y,R+1,0,TAU);x.fill();x.fillStyle='#6a4a24';x.beginPath();x.arc(X,Y,R,0,TAU);x.fill();x.fillStyle='#8a6230';x.beginPath();x.arc(X-R*.2,Y-R*.2,R*.7,0,TAU);x.fill();
  x.fillStyle='#c89448';x.beginPath();x.arc(X-R*.35,Y-R*.35,R*.25,0,TAU);x.fill();x.strokeStyle='#4a3018';x.lineWidth=.6;hexPath(x,X,Y,R*.6,1,Math.PI/6);x.stroke();for(let k=0;k<4;k++){const a=.3+k*.5;x.fillStyle='#6a4a24';x.beginPath();x.ellipse(X+Math.cos(a)*(R+1),Y+Math.sin(a)*(R+1),1.6,2.4,a,0,TAU);x.fill()}pools.push([X,Y,34,'#d8a040',.4])}
 /* restos: mudas de larva (pieles vacías, claras) */
 for(const[X,Y]of sit.slice(3,7)){for(let k=0;k<2;k++){const a=X+k*10,b=Y+k*5,an=rnd()*3;x.save();x.translate(a,b);x.rotate(an);x.fillStyle='#07080a';x.beginPath();x.ellipse(0,0,6.6,3.4,0,0,TAU);x.fill();
  x.fillStyle='#8a7a68';x.beginPath();x.ellipse(0,0,6,2.8,0,0,TAU);x.fill();x.fillStyle='#5a4c40';for(let q=-4;q<=4;q+=2)x.fillRect(q,-2.6,.6,5.2);x.fillStyle='#2a2028';x.beginPath();x.ellipse(1,0,3,1,0,0,TAU);x.fill();x.restore()}}
 /* celdas de cera con larvas en una franja junto a las paredes */
 const celda=(X,Y)=>{if(cercaPuerta(X,Y,7))return;const rr=5.9;hexPath(x,X,Y,rr,1,Math.PI/6);x.fillStyle='#0e0a06';x.fill();hexPath(x,X,Y,rr-.7,1,Math.PI/6);x.fillStyle='#5a3e1c';x.fill();
  x.fillStyle='#7a5a2a';x.fillRect(X-3,Y-rr+1.2,4,.5);hexPath(x,X,Y,rr-1.9,1,Math.PI/6);
  const q=rnd();if(q<.18){x.fillStyle='#8a6026';x.fill();x.fillStyle='#b88a3a';x.beginPath();x.arc(X-1,Y-1,1.4,0,TAU);x.fill();if(rnd()<.35)pools.push([X,Y,16,'#d8a040',.3])}
  else{x.fillStyle='#140c0a';x.fill();if(q<.5){const an=rnd()*3;x.fillStyle='#b8ac90';x.beginPath();x.ellipse(X,Y,3,2.2,an,0,TAU);x.fill();x.fillStyle='#d8ccb0';x.beginPath();x.ellipse(X-.5,Y-.5,2,1.3,an,0,TAU);x.fill();x.fillStyle='#8a7c64';x.fillRect(X-.3,Y-1.6,.5,3.2);x.fillRect(X+1.1,Y-1.4,.5,2.8);x.fillStyle='#5a3e1c';x.fillRect(X+Math.cos(an)*2.4-.5,Y+Math.sin(an)*2.4-.5,1,1)}}};
 /* dos hileras de celdas bien encajadas junto a cada pared */
 const dxh=5.9*Math.sqrt(3),dyh=5.9*1.5;
 for(let f=0;f<2;f++)for(let i=WTE+6+(f%2)*dxh/2;i<W-WTE-3;i+=dxh){celda(i,WTE+6+f*dyh);celda(i,H-WTE-6-f*dyh)}
 for(let f=0;f*dyh<H-2*WTE-36;f++){const Y=WTE+6+2*dyh+f*dyh;if(Y>H-WTE-6-2*dyh)break;for(const c2 of[0,1]){const o=(f%2)*dxh/2+c2*dxh;celda(WTE+6+o,Y);celda(W-WTE-6-o,Y)}}
 /* paredes de cera endurecida con goterones de resina hacia dentro */
 x.fillStyle='#1c140e';x.fillRect(0,0,W,WTE);x.fillRect(0,H-WTE,W,WTE);x.fillRect(0,0,WTE,H);x.fillRect(W-WTE,0,WTE,H);
 const hp=(X,Y)=>{hexPath(x,X,Y,5.4,1,Math.PI/6);x.fillStyle='#2e2214';x.fill();x.strokeStyle='#0e0a06';x.lineWidth=.7;x.stroke();alfa(x,.5,()=>{x.fillStyle='#4a3620';x.fillRect(X-2.5,Y-3.4,4,.6)})};
 for(let i=0,k=0;i<W+6;i+=9.4,k++){hp(i,5+(k%2)*5.4);hp(i,H-5-(k%2)*5.4)}for(let j=16,k=0;j<H-14;j+=9.4,k++){hp(5+(k%2)*5.4,j);hp(W-5-(k%2)*5.4,j)}
 x.fillStyle='#07080a';x.fillRect(WTE-1,WTE-1,W-2*WTE+2,1);x.fillRect(WTE-1,H-WTE,W-2*WTE+2,1);x.fillRect(WTE-1,WTE-1,1,H-2*WTE+2);x.fillRect(W-WTE,WTE-1,1,H-2*WTE+2);
 const gota=(X,Y,dx2,dy2,L)=>{if(cercaPuerta(X,Y,10))return;x.fillStyle=QAMB2;x.fillRect(dx2?X:X-1,dy2?Y:Y-1,dx2?L*dx2:2,dy2?L*dy2:2);x.beginPath();x.arc(X+dx2*L,Y+dy2*L,1.6,0,TAU);x.fill();x.fillStyle=QAMB;x.fillRect(X+dx2*L-.8,Y+dy2*L-.8,.8,.8)};
 for(let k=0;k<14;k++){const X=WTE+10+rnd()*(W-2*WTE-20);gota(X,WTE,0,1,2+rnd()*5);gota(WTE+10+rnd()*(W-2*WTE-20),H-WTE,0,-1,2+rnd()*5)}
 for(let k=0;k<6;k++){gota(WTE,WTE+10+rnd()*(H-2*WTE-20),1,0,2+rnd()*5);gota(W-WTE,WTE+10+rnd()*(H-2*WTE-20),-1,0,2+rnd()*5)}
 /* puertas: un hueco oscuro entre dos mandíbulas de quitina que asoman de la pared, a los lados */
 for(const[X,Y]of LOCKS){const hz=X===W/2,w=hz?58:22,h=hz?22:58;x.fillStyle='#07080a';x.fillRect(X-w/2-1,Y-h/2-1,w+2,h+2);x.fillStyle='#140e12';x.fillRect(X-w/2+3,Y-h/2+3,w-6,h-6);
  x.fillStyle='#21181c';for(let k=6;k<(hz?w:h)-6;k+=6)hz?x.fillRect(X-w/2+k,Y-h/2+4,.6,h-8):x.fillRect(X-w/2+4,Y-h/2+k,w-8,.6);
  for(const sg of[-1,1]){x.save();x.translate(X,Y);if(!hz)x.rotate(Math.PI/2);x.scale(sg,1);const m=(col,c2,dy)=>{x.fillStyle=col;x.beginPath();x.moveTo(-50,dy-6);x.quadraticCurveTo(-38,dy-12,-27,dy-3);x.lineTo(-31,dy+2);x.quadraticCurveTo(-40,dy-4,-50,dy+3);x.closePath();x.fill();if(c2){x.strokeStyle=c2;x.lineWidth=.5;x.beginPath();x.moveTo(-48,dy-6.4);x.quadraticCurveTo(-38,dy-11,-28.6,dy-3.6);x.stroke();x.fillStyle='#24163e';for(let k=0;k<3;k++)x.fillRect(-46+k*5,dy-3+k*.6,.6,3)}};
   const dy=X===W/2?(Y<H/2?-1:1)*0:0;m('#07080a',null,dy+.6);m('#3a2468','#8a6ac8',dy);x.fillStyle='#e8e0c8';x.fillRect(-29.5,dy-3,1.2,1.2);x.restore()}
  pools.push([X,Y,24,'#d8a040',.25])}
 for(let i=110;i<W-80;i+=140){x.fillStyle='#07080a';x.fillRect(i-1,WTE-4,12,5);x.fillStyle=QAMB;x.fillRect(i,WTE-3,10,3);x.fillStyle='#ffe0a0';x.fillRect(i+2,WTE-3,6,.8);pools.push([i+5,52,62,'#e8b860',.4])}
 light(x,W,H,pools,.6);return c}

/* =====================================================================================
   Tierra · el campo de cultivo arrasado (sector 1)
   ===================================================================================== */
/* A · bancales y regadío: parcelas de cultivo distintas, una acequia, el pívot de riego caído y la membrana comiéndose una esquina */
function bancales(s){const rnd=rngE(s*313+7707),[c,x]=cv2(W,H),pools=[];
 ruido(x,['#3a2c1a','#3f301c','#44341e','#4a3820','#4e3c22'],rnd);
 /* parcelas: rejilla irregular con caminos entre ellas */
 const xs=[0],ys=[0];for(let i=1;i<4;i++)xs.push(i*W/4+(rnd()-.5)*50);xs.push(W);for(let j=1;j<3;j++)ys.push(j*H/3+(rnd()-.5)*30);ys.push(H);
 const cam=8,esq=rnd()*4|0,EX=esq%2?W:0,EY=esq<2?0:H;/* esquina por donde entra la membrana */
 for(let i=0;i<4;i++)for(let j=0;j<3;j++){const X0=xs[i]+cam/2,Y0=ys[j]+cam/2,w=xs[i+1]-xs[i]-cam,h=ys[j+1]-ys[j]-cam,t=rnd();
  x.save();x.beginPath();x.rect(X0,Y0,w,h);x.clip();
  if(t<.3){/* surcos con brotes secos */const vert=rnd()<.5,paso=6+rnd()*2;x.fillStyle='#2e2214';
   for(let k=2;k<(vert?w:h);k+=paso){vert?x.fillRect(X0+k,Y0,1.4,h):x.fillRect(X0,Y0+k,w,1.4)}
   x.fillStyle='#5a4630';for(let k=2;k<(vert?w:h);k+=paso){vert?x.fillRect(X0+k-1,Y0,.6,h):x.fillRect(X0,Y0+k-1,w,.6)}
   for(let k=0;k<w*h/180;k++){const a=X0+rnd()*w,b=Y0+rnd()*h;x.fillStyle=rnd()<.5?'#4a5228':'#5a5230';x.fillRect(a,b-2,1,2.4);x.fillRect(a-1,b-1.4,3,.8)}}
  else if(t<.55){/* hortalizas en hileras: matas redondas, muchas mordidas o secas */const vert=rnd()<.5,paso=11;
   for(let k=5;k<(vert?w:h);k+=paso)for(let q=4;q<(vert?h:w);q+=8+rnd()*3){const a=vert?X0+k:X0+q,b=vert?Y0+q:Y0+k,r=2+rnd()*1.4,seca=rnd()<.45;
    x.fillStyle='#2a2014';x.beginPath();x.arc(a+.8,b+.8,r,0,TAU);x.fill();x.fillStyle=seca?'#5a4a2a':'#3e4a26';x.beginPath();x.arc(a,b,r,0,TAU);x.fill();x.fillStyle=seca?'#6a5a34':'#4e5a2e';x.beginPath();x.arc(a-.6,b-.6,r*.5,0,TAU);x.fill()}}
  else if(t<.78){/* rastrojo: tallos cortados en hileras */const paso=7;for(let b=Y0+3;b<Y0+h;b+=paso)for(let a=X0+2+(b%2)*3;a<X0+w;a+=5){x.fillStyle=rnd()<.6?'#6a5a34':'#5a4a2c';x.fillRect(a,b,.8,1.8)}
   alfa(x,.25,()=>{x.fillStyle='#6a5834';x.fillRect(X0,Y0,w,h)})}
  else{/* tierra seca y agrietada */alfa(x,.3,()=>{x.fillStyle='#5a4428';x.fillRect(X0,Y0,w,h)});x.strokeStyle='#2a1e12';x.lineWidth=.6;
   for(let k=0;k<w*h/900;k++){let a=X0+rnd()*w,b=Y0+rnd()*h;x.beginPath();x.moveTo(a,b);for(let q=0;q<4;q++){a+=(rnd()-.5)*18;b+=(rnd()-.5)*18;x.lineTo(a,b)}x.stroke()}}
  x.restore();
  x.strokeStyle='#2a1e12';x.lineWidth=1;x.strokeRect(X0+.5,Y0+.5,w-1,h-1);x.strokeStyle='#64502e';x.lineWidth=.5;x.beginPath();x.moveTo(X0,Y0+h);x.lineTo(X0,Y0);x.lineTo(X0+w,Y0);x.stroke()}
 /* caminos de polvo entre parcelas, con marcas de ruedas */
 alfa(x,.55,()=>{x.fillStyle='#5e4a2e';for(const X of xs.slice(1,-1))x.fillRect(X-cam/2,0,cam,H);for(const Y of ys.slice(1,-1))x.fillRect(0,Y-cam/2,W,cam)});
 x.fillStyle='#3a2c1a';for(const X of xs.slice(1,-1)){x.fillRect(X-2.4,0,.6,H);x.fillRect(X+1.8,0,.6,H)}
 /* la acequia: agua quieta en uno de los caminos horizontales */
 const canalY=ys[1+(rnd()*2|0)];{const Y=canalY;x.fillStyle='#1a140c';x.fillRect(0,Y-3,W,6);x.fillStyle='#1c2a28';x.fillRect(0,Y-2,W,4);x.fillStyle='#3a5a50';for(let X=rnd()*20;X<W;X+=14+rnd()*20)x.fillRect(X,Y-1,4+rnd()*6,.6);
  for(const X of xs.slice(1,-1)){x.fillStyle='#07080a';x.fillRect(X-6,Y-4,12,8);x.fillStyle='#5a5a54';x.fillRect(X-5.5,Y-3.5,11,7);x.fillStyle='#7a7a70';x.fillRect(X-5.5,Y-3.5,11,.6);x.fillStyle='#3a3a36';for(let k=-4;k<5;k+=2)x.fillRect(X+k,Y-3,.6,6)}}
 /* el pívot de riego: un brazo de celosía que giraba en círculo, ahora partido (desde la esquina contraria a la membrana) */
 {const px=esq%2?58:W-58,py=esq<2?H-58:58,a0=Math.atan2(H/2-py,W/2-px)+(rnd()<.5?.6:-.6);
  alfa(x,.55,()=>{for(const R of[44,88,132]){x.strokeStyle='#2a2014';x.lineWidth=1.2;for(const d of[-2.4,2.4]){x.beginPath();x.arc(px,py,R+d,0,TAU);x.stroke()}x.strokeStyle='#5e4a2e';x.lineWidth=.5;x.beginPath();x.arc(px,py,R,0,TAU);x.stroke()}});
  x.fillStyle='#07080a';x.beginPath();x.arc(px,py,6,0,TAU);x.fill();x.fillStyle='#6a6a60';x.beginPath();x.arc(px,py,5,0,TAU);x.fill();x.fillStyle='#9a9a88';x.beginPath();x.arc(px-1,py-1,2,0,TAU);x.fill();
  const tramo=(ax,ay,bx,by)=>{for(const[lw,col]of[[4.4,'#07080a'],[2.8,'#76766a'],[.6,'#b8b8a0']]){x.strokeStyle=col;x.lineWidth=lw;x.beginPath();x.moveTo(ax,ay);x.lineTo(bx,by);x.stroke()}
   const n=Math.hypot(bx-ax,by-ay)/6|0;x.strokeStyle='#4a4a40';x.lineWidth=.5;for(let k=1;k<n;k++){const t=k/n,mx=ax+(bx-ax)*t,my=ay+(by-ay)*t,nx=-(by-ay)/Math.hypot(bx-ax,by-ay)*3;const ny=(bx-ax)/Math.hypot(bx-ax,by-ay)*3;x.beginPath();x.moveTo(mx-nx,my-ny);x.lineTo(mx+nx,my+ny);x.stroke()}};
  const torre=(X,Y)=>{x.fillStyle='#07080a';x.fillRect(X-4.5,Y-5.5,9,11);x.fillStyle='#2a2420';x.fillRect(X-4,Y-5,3,10);x.fillRect(X+1,Y-5,3,10);x.fillStyle='#4a4038';x.fillRect(X-4,Y-5,3,.6);x.fillRect(X+1,Y-5,3,.6);x.fillStyle='#8a8a78';x.fillRect(X-1,Y-1,2,2)};
  let ax=px,ay=py;for(let k=0;k<3;k++){const bx=px+Math.cos(a0)*44*(k+1),by=py+Math.sin(a0)*44*(k+1);tramo(ax,ay,bx,by);torre(bx,by);ax=bx;ay=by}
  const a1=a0+(rnd()<.5?.9:-.9),bx=ax+Math.cos(a1)*34,by=ay+Math.sin(a1)*34;tramo(ax,ay,bx,by);alfa(x,.4,()=>{x.fillStyle='#1c2a28';x.beginPath();x.ellipse(bx,by,10,6,a1,0,TAU);x.fill()})}
 /* la membrana entra por una esquina: manchas, venas por los caminos, capullos y huevos */
 for(let k=0;k<4;k++){const d=26+k*30+rnd()*20,a=(esq%2?Math.PI:0)+(esq%2?-1:1)*(esq<2?1:-1)*(rnd()*1.5);const X=EX+(esq%2?-1:1)*Math.abs(Math.cos(a))*d,Y=EY+(esq<2?1:-1)*Math.abs(Math.sin(a))*d;membranaE(x,X,Y,13+rnd()*12,rnd)}
 for(let v=0;v<6;v++){let X=EX+(esq%2?-1:1)*(20+rnd()*60),Y=EY+(esq<2?1:-1)*(20+rnd()*40);const pts=[[X,Y]];let a=Math.atan2(H/2-Y,W/2-X)+(rnd()-.5)*1.4;
  for(let k=0;k<10;k++){a+=(rnd()-.5)*.8;X+=Math.cos(a)*12;Y+=Math.sin(a)*12;if(dCentro(X,Y)<130)break;pts.push([X,Y])}vena(x,pts,1,'#1a0e1a','#4a2a52','#8a5a8a')}
 for(let k=0;k<3;k++)capulloE(x,EX+(esq%2?-1:1)*(40+rnd()*70),EY+(esq<2?1:-1)*(36+rnd()*50),rnd,pools);
 /* postes de valla a lo largo de un camino vertical y un depósito de agua volcado */
 {const X=xs[1+(rnd()*3|0)];for(let Y=12;Y<H;Y+=22){if(Math.abs(Y-H/2)<60&&Math.abs(X-W/2)<120)continue;x.fillStyle='#07080a';x.fillRect(X+5,Y-1,3,4);x.fillStyle='#6a5030';x.fillRect(X+5.4,Y-.6,2.2,3.2)}}
 /* depósito de agua visto desde arriba, con su escalerilla y un charco donde gotea */
 {const px=esq%2?58:W-58,py=esq<2?H-58:58,[X,Y]=sitiosE(rnd,12).find(([a,b])=>Math.hypot(a-px,b-py)>190&&Math.hypot(a-EX,b-EY)>150&&Math.abs(b-canalY)>18&&xs.every(q=>Math.abs(a-q)>16))||[W/2,60],Rt=11;alfa(x,.45,()=>{x.fillStyle='#1c2a28';x.beginPath();x.ellipse(X+14,Y+10,13,6,.3,0,TAU);x.fill()});alfa(x,.5,()=>{x.fillStyle='#1a140c';x.beginPath();x.ellipse(X+3,Y+4,Rt,Rt*.9,0,0,TAU);x.fill()});
  x.fillStyle='#07080a';x.beginPath();x.arc(X,Y,Rt+.8,0,TAU);x.fill();x.fillStyle='#4e5a60';x.beginPath();x.arc(X,Y,Rt,0,TAU);x.fill();x.strokeStyle='#38424a';x.lineWidth=.6;for(let k=0;k<8;k++){const a=k*TAU/8;x.beginPath();x.moveTo(X,Y);x.lineTo(X+Math.cos(a)*Rt,Y+Math.sin(a)*Rt);x.stroke()}
  x.strokeStyle='#7a8a90';x.beginPath();x.arc(X,Y,Rt-.6,3.4,4.8);x.stroke();x.fillStyle='#2a3036';x.beginPath();x.arc(X,Y,2.2,0,TAU);x.fill();x.fillStyle='#07080a';x.fillRect(X+Rt-1,Y-2,5,4);x.fillStyle='#6a6a60';for(let k=0;k<3;k++)x.fillRect(X+Rt+k*1.5,Y-1.6,.6,3.2)}
 grietas(x,pools);
 for(let i=0;i<4;i++)pools.push([40+rnd()*(W-80),40+rnd()*(H-80),70,'#d8a040',.22]);
 light(x,W,H,pools,.5);return c}

/* B · la cosecha quemada: la Armada pasó con sus incineradoras. Media llanura es ceniza con brasas y la otra, trigo aplastado por el Enjambre */
function quemada(s){const rnd=rngE(s*313+9101),[c,x]=cv2(W,H),pools=[];
 const sg=rnd()<.5?1:-1,o=rnd()*40-20;/* frontera del fuego: una diagonal irregular */
 const fr=(X,Y)=>(sg>0?X:W-X)*.62+Y-(W*.31+H*.5+o)+Math.sin(X*.04+Y*.03)*14+Math.sin(X*.11-Y*.07)*5;
 const CEN=['#1e1a19','#221d1c','#26201f','#2a2422','#2e2725'],TRI=['#40351e','#443820','#483c22','#4c4024','#504426'],s0=rnd()*10;
 const FR=new Float32Array(W*H);for(let Y=0;Y<H;Y++)for(let X=0;X<W;X++)FR[Y*W+X]=fr(X+.5,Y+.5);
 pixD(x,0,0,W,H,(X,Y)=>(nRuido(X,Y,s0,1)+2)/4*4,(v,I,J,X,Y)=>{const f=FR[Y*W+X];let k=v|0;if(dith(I,J,v-k))k++;k=k<0?0:k>4?4:k;
  if(f<-10)return CEN[k];if(f>10)return TRI[k];return dith(I>>1,J>>1,(f+10)/20)?(k>2?'#3a2a1a':'#33251a'):(k>2?'#2e2420':'#2a201c')});
 const lado=(X,Y)=>fr(X,Y)<0;
 /* trigo: hileras de espigas mecidas, con calvas aplastadas en remolino */
 const calvas=[];for(let k=0;k<3;k++){for(let g=0;g<30;g++){const X=40+rnd()*(W-80),Y=40+rnd()*(H-80);if(fr(X,Y)>40&&dCentro(X,Y)>130){calvas.push([X,Y,16+rnd()*12]);break}}}
 for(const[X,Y,r]of calvas)alfa(x,.45,()=>{x.fillStyle='#2e2618';x.beginPath();x.ellipse(X,Y,r,r*.8,0,0,TAU);x.fill()});
 /* el camino de la cosechadora: dos rodadas paralelas al frente del fuego */
 const camF=95+rnd()*40;for(let Y=0;Y<H;Y++)for(let X=0;X<W;X++){const f=FR[Y*W+X];if(Math.abs(f-camF)<.8||Math.abs(f-camF-9)<.8){x.fillStyle='#2a2214';x.fillRect(X,Y,1,1)}else if(Math.abs(f-camF-4.5)<2.5){x.fillStyle='#4a3e26';x.fillRect(X,Y,1,1)}}
 for(let Y=WTE;Y<H;Y+=5)for(let X=(Y%10)?2:5;X<W;X+=4.2){const f0=fr(X,Y);if(f0<14||(f0>camF-3&&f0<camF+12))continue;const cv=calvas.find(([a,b,r])=>Math.hypot(X-a,Y-b)<r);
  if(cv){const an=Math.atan2(Y-cv[1],X-cv[0])+1.4;x.fillStyle='#6a5830';x.fillRect(X,Y,Math.cos(an)*3+.6,Math.sin(an)*3+.6);continue}
  const h=2.4+rnd()*1.6,ld=Math.sin(Y*.05+X*.01)*.8;x.fillStyle=rnd()<.5?'#5e5030':'#56482a';x.fillRect(X,Y-h,.7,h);x.fillStyle='#6e5e36';x.fillRect(X+ld-.4,Y-h-1,1.3,1.4)}
 for(const[X,Y,r]of calvas){alfa(x,.3,()=>{x.strokeStyle='#3a2a18';x.lineWidth=.6;for(let k=0;k<3;k++){x.beginPath();x.arc(X,Y,r*(.4+k*.25),k,k+4);x.stroke()}})}
 /* ceniza: rastrojo quemado en hileras, vetas grises y las franjas rectas de las incineradoras */
 for(let Y=WTE+2;Y<H;Y+=7)for(let X=3+(Y%14?0:3);X<W;X+=6){if(!lado(X,Y)||fr(X,Y)>-12)continue;x.fillStyle=rnd()<.7?'#120e0e':'#3a3230';x.fillRect(X,Y,.9,1.4)}
 for(let k=0;k<40;k++){const X=rnd()*W,Y=rnd()*H;if(!lado(X,Y))continue;alfa(x,.35,()=>{x.fillStyle='#5a5450';x.fillRect(X,Y,4+rnd()*16,.5)})}
 /* las franjas rectas de las incineradoras: tierra chamuscada con bordes de brasa, solo en el lado quemado */
 for(let k=0;k<3;k++){const X0=(sg>0?0:W)+sg*(10+k*60+rnd()*30),Y0=WTE+rnd()*H*.2,an=(sg>0?.9:Math.PI-.9)+(rnd()-.5)*.2,L=420,ca=Math.cos(an),sa=Math.sin(an);
  for(let t=0;t<L;t+=3){const X=X0+ca*t,Y=Y0+sa*t;if(X<0||X>W||Y<0||Y>H)break;if(fr(X,Y)>-14)continue;
   alfa(x,.5,()=>{x.fillStyle='#0e0a0a';x.beginPath();x.arc(X,Y,6,0,TAU);x.fill()});
   if(rnd()<.35)for(const d of[-6.4,6.4]){x.fillStyle=rnd()<.7?'#4a2414':'#8a3a18';x.fillRect(X-sa*d,Y+ca*d,.8,.8)}}}
 /* bichos y capullos carbonizados sobre la ceniza */
 for(let g=0,n=0;g<80&&n<7;g++){const X=40+rnd()*(W-80),Y=40+rnd()*(H-80);if(!lado(X,Y)||fr(X,Y)>-20||dCentro(X,Y)<120)continue;n++;
  if(rnd()<.5){x.fillStyle='#07080a';x.beginPath();x.ellipse(X,Y,6.6,9.6,rnd(),0,TAU);x.fill();x.fillStyle='#2a2224';x.beginPath();x.ellipse(X,Y,5.6,8.6,0,0,TAU);x.fill();x.fillStyle='#3a2a3a';x.beginPath();x.ellipse(X-1,Y-2,2.6,4,0,0,TAU);x.fill();x.strokeStyle='#120e10';x.lineWidth=.6;x.beginPath();x.moveTo(X-3,Y-4);x.lineTo(X+2,Y+5);x.stroke()}
  else{x.strokeStyle='#120e0e';x.lineWidth=1.1;for(let k=0;k<6;k++){const a=k*1.05+.3;x.beginPath();x.moveTo(X,Y);x.quadraticCurveTo(X+Math.cos(a)*6,Y+Math.sin(a)*4-2,X+Math.cos(a)*9,Y+Math.sin(a)*6);x.stroke()}
   x.fillStyle='#07080a';x.beginPath();x.ellipse(X,Y,5.2,3.6,0,0,TAU);x.fill();x.fillStyle='#2c2228';x.beginPath();x.ellipse(X,Y,4.6,3,0,0,TAU);x.fill();x.fillStyle='#4a3448';x.fillRect(X-2,Y-1.2,1.4,.8)}}
 /* el frente del fuego: brasas y llamitas en la frontera (lejos del centro) y humo que se va con el viento */
 for(let k=0;k<700;k++){const X=rnd()*W,Y=rnd()*H,f=fr(X,Y);if(Math.abs(f)>12)continue;if(dCentro(X,Y)<120){if(rnd()<.6)continue}
  if(rnd()<.75){x.fillStyle=rnd()<.5?'#ff7a2a':'#c84a1a';x.fillRect(X,Y,.8,.8);if(rnd()<.12)pools.push([X,Y,18,'#ff7a2a',.35])}
  else if(dCentro(X,Y)>120){const h=3+rnd()*4;x.fillStyle='#07080a';x.beginPath();x.moveTo(X-2.4,Y+.6);x.lineTo(X,Y-h-.6);x.lineTo(X+2.4,Y+.6);x.fill();x.fillStyle='#ff8a3a';x.beginPath();x.moveTo(X-2,Y);x.lineTo(X,Y-h);x.lineTo(X+2,Y);x.fill();x.fillStyle='#ffd08a';x.beginPath();x.moveTo(X-.8,Y);x.lineTo(X,Y-h*.5);x.lineTo(X+.8,Y);x.fill();pools.push([X,Y,24,'#ff8a3a',.45])}}
 for(let k=0;k<9;k++){let X=rnd()*W,Y=rnd()*H;for(let g=0;g<20&&Math.abs(fr(X,Y))>20;g++){X=rnd()*W;Y=rnd()*H}if(dCentro(X,Y)<110)continue;
  for(let q=0;q<5;q++)alfa(x,.16,()=>{x.fillStyle='#8a8480';x.beginPath();x.ellipse(X+q*9*sg,Y-q*6,6+q*2,4+q*1.4,0,0,TAU);x.fill()})}
 /* postes de la cuarentena (franjas rojas y blancas con su luz) en el lado quemado */
 for(let g=0,n=0;g<200&&n<6;g++){const X=30+rnd()*(W-60),Y=30+rnd()*(H-60);if(!lado(X,Y)||dCentro(X,Y)<140)continue;n++;
  x.fillStyle='#07080a';x.fillRect(X-1.6,Y-12,3.2,13);for(let k=0;k<6;k++){x.fillStyle=k%2?'#d8d0c8':'#b02a22';x.fillRect(X-1.1,Y-11.5+k*2,2.2,2)}x.fillStyle='#ff3a2a';x.fillRect(X-1,Y-14,2,2);pools.push([X,Y-13,16,'#ff3a2a',.35])}
 /* la cosechadora quemada, en un borde */
 {const X=sg>0?40:W-130,Y=H-74;x.fillStyle='#07080a';x.fillRect(X-1,Y-1,92,34);x.fillStyle='#2a2422';x.fillRect(X,Y,90,32);x.fillStyle='#3a302a';x.fillRect(X+2,Y+2,52,20);x.fillStyle='#4a3020';alfa(x,.7,()=>x.fillRect(X+56,Y+2,30,28));
  x.fillStyle='#1a1414';for(let k=0;k<8;k++)x.fillRect(X+4+k*6,Y+4,2,16);x.fillStyle='#07080a';x.fillRect(X+(sg>0?90:-14),Y-6,14,44);x.fillStyle='#3a2e26';for(let k=0;k<6;k++)x.fillRect(X+(sg>0?91:-13),Y-4+k*7,12,3);
  for(const k of[10,70]){x.fillStyle='#07080a';x.fillRect(X+k-2,Y+30,14,6);x.fillStyle='#1a1616';x.fillRect(X+k-1,Y+31,12,4)}x.fillStyle='#6a3a1a';alfa(x,.5,()=>x.fillRect(X+20,Y+8,30,3));x.fillStyle='#ff7a2a';x.fillRect(X+30,Y+12,1.4,1.4);pools.push([X+30,Y+12,26,'#ff7a2a',.4])}
 grietas(x,pools);
 pools.push([sg>0?W-60:60,50,90,'#d8a040',.2]);
 light(x,W,H,pools,.55);return c}

/* =====================================================================================
   Espacio · sector 1 · las Colonias Caídas (estilo 8)
   ===================================================================================== */
/* A · la colonia desde la órbita: el borde del planeta abajo, con membrana, humo y las luces de las cúpulas en la cara de noche */
function orbitaColonia(s){const rnd=rngE(s*131+8*17+501),[c,x]=baseEsp(8,rnd,[[W*.7,H*.26,W*.2],[W*.2,H*.4,W*.17]]),pools=[];
 const R=900,CX=W*.5+(rnd()-.5)*220,CY=H+R-92,noche=rnd()<.5?1:-1,PC=['#2a2016','#33271a','#3c2e1e','#46361f'],s0=rnd()*10;
 pixR(x,0,H-100,W,100,(X,Y,i,j)=>{const dx=X-CX,dy=Y-CY,d=Math.hypot(dx,dy);if(d>R+1.2)return null;if(d>R)return'#9a6c32';
  const t=(R-d);let l=.5+(dx*noche)/W*-1.1-Math.max(0,8-t)*.02+(((X/16|0)+(Y/5|0)*3)%4-1.5)*.05,mem=Math.sin(X*.05+s0)*Math.sin(Y*.13+X*.02)+Math.sin(X*.017-s0)*.6;
  const v=Math.max(0,Math.min(3.99,l*4));let k=v|0;if(dith(i,j,v-k)&&k<3)k++;if(t<2.5)return k>1?'#6a4e30':'#4a3826';
  if(mem>1.05)return dith(i>>1,j>>1,.6)?'#2e2032':'#261a2a';if(mem>.9&&dith(i,j,.5))return'#2a1e2a';return PC[k]});
 /* luces de las colonias en la cara de noche (algunas apagadas) y columnas de humo */
 for(let k=0;k<14;k++){const X=noche>0?W*.55+rnd()*W*.45:rnd()*W*.45,a=Math.asin((X-CX)/R),Y=CY-Math.cos(a)*R+6+rnd()*60;if(Y>H-4)continue;
  if(rnd()<.6){x.fillStyle=rnd()<.7?'#ffcf5a':'#ff9a3c';x.fillRect(X,Y,.8,.8);if(rnd()<.5){x.fillRect(X+2,Y+.5,.5,.5);x.fillRect(X-1.5,Y+1,.5,.5);x.fillRect(X+.5,Y-1.5,.5,.5)}}
  else{x.fillStyle='#ff3a2a';x.fillRect(X,Y,.8,.8)}}
 for(let k=0;k<5;k++){const X=rnd()*W,a=Math.asin(Math.max(-1,Math.min(1,(X-CX)/R))),Y=CY-Math.cos(a)*R+12+rnd()*40;for(let q=0;q<6;q++)alfa(x,.18,()=>{x.fillStyle='#1a1612';x.beginPath();x.ellipse(X+q*5,Y-q*2,4+q*1.5,2+q*.5,-.3,0,TAU);x.fill()})}
 /* halo de la atmósfera */
 x.strokeStyle='#c8903a';alfa(x,.1,()=>{x.lineWidth=4;x.beginPath();x.arc(CX,CY,R+3,Math.PI*1.3,Math.PI*1.7);x.stroke()});
 /* espejos solares de la colonia, rotos, en órbita alta */
 for(let k=0;k<2;k++){const X=k?W*.12+rnd()*60:W*.8+rnd()*60,Y=40+rnd()*60,an=rnd()*3;x.save();x.translate(X,Y);x.rotate(an);
  x.fillStyle='#07080a';x.fillRect(-15,-4.5,30,9);x.fillStyle='#2a3440';x.fillRect(-14,-4,12,8);x.fillRect(4,-4,10,8);x.fillStyle='#3e4e5e';for(let q=-13;q<14;q+=3)if(q<-2||q>3)x.fillRect(q,-4,.6,8);
  x.fillStyle='#4a4a54';x.fillRect(-2,-1,6,2);x.fillStyle='#ff3a2a';x.fillRect(1,-.5,1,1);x.restore();pools.push([X,Y,12,'#ff3a2a',.3])}
 light(x,W,H,pools,.45);return c}

/* B · la caravana de evacuación: una nave arca partida en dos y su rastro de cápsulas y contenedores, algunos ya envueltos en membrana */
function caravana(s){const rnd=rngE(s*131+8*17+733),[c,x]=baseEsp(8,rnd,[[W*.3,H*.7,W*.22],[W*.78,H*.3,W*.18]]),pools=[];
 const sg=rnd()<.5?1:-1,AX=sg>0?W*.2:W*.8,AY=58+rnd()*14;
 /* el arca: casco largo con anillos de habitación, partido por la mitad */
 const casco=(X0,X1,Y,mirar)=>{siluetaE(x,[[X0,Y-12],[X1,Y-10],[X1+mirar*4,Y],[X1,Y+10],[X0,Y+12],[X0-mirar*6,Y]],'#14161c','#2e343e');
  for(let X=Math.min(X0,X1)+8;X<Math.max(X0,X1)-6;X+=14){x.fillStyle='#1a1e26';x.fillRect(X,Y-15,8,30);x.strokeStyle='#2e343e';x.lineWidth=.5;x.strokeRect(X,Y-15,8,30);if(rnd()<.5){x.fillStyle=rnd()<.7?'#ffcf5a':'#ff9a3c';x.fillRect(X+3.5,Y-12+rnd()*24,.8,.8)}}};
 casco(AX-sg*110,AX-sg*20,AY,-sg);x.save();x.translate(AX+sg*30,AY+10);x.rotate(sg*.22);casco(-sg*0,sg*80,0,sg);x.restore();
 for(let k=0;k<20;k++){x.fillStyle=rnd()<.5?'#3a3a44':'#5a4a3a';x.fillRect(AX-10+rnd()*30*sg,AY-8+rnd()*26,.8+rnd()*1.4,.6)}
 pools.push([AX,AY+4,40,'#ff9a3c',.3]);
 for(let k=0;k<4;k++)alfa(x,.2,()=>{x.fillStyle='#8a8a90';x.beginPath();x.ellipse(AX+sg*(5+k*8),AY+4+k*5,3+k*2,2+k,0,0,TAU);x.fill()});
 /* el rastro: cápsulas y contenedores que se alejan del arca rodeando el centro en un arco */
 const a0=Math.atan2((AY-H/2)/150,(AX-W/2)/270);let n=0;
 for(let g=0;g<200&&n<24;g++){const t=rnd(),ang=a0+sg*t*2.4,rr=1+(rnd()-.5)*.28,X=W/2+Math.cos(ang)*270*rr,Y=H/2+Math.sin(ang)*150*rr;if(dCentro(X,Y)<120||X<8||X>W-8||Y<8||Y>H-8||Math.hypot(X-AX,Y-AY)<40)continue;n++;
  const an=rnd()*3;if(rnd()<.55){x.save();x.translate(X,Y);x.rotate(an);x.fillStyle='#07080a';x.fillRect(-4.5,-2.5,9,5);x.fillStyle=['#3a3e46','#4a3e30','#34403e'][rnd()*3|0];x.fillRect(-4,-2,8,4);x.fillStyle='#5a606a';x.fillRect(-4,-2,8,.5);x.restore()}
  else{x.fillStyle='#07080a';x.beginPath();x.arc(X,Y,3.2,0,TAU);x.fill();x.fillStyle='#4a505a';x.beginPath();x.arc(X,Y,2.6,0,TAU);x.fill();x.fillStyle='#ffcf5a';x.fillRect(X-.5,Y-.5,1,1);pools.push([X,Y,10,'#ffcf5a',.35])}
  if(rnd()<.3){x.fillStyle='#2e1c34';x.beginPath();x.ellipse(X+1,Y,5+rnd()*3,3.6+rnd()*2,an,0,TAU);x.fill();x.strokeStyle='#4a2e58';x.lineWidth=.5;for(let q=0;q<3;q++){x.beginPath();x.moveTo(X,Y);x.quadraticCurveTo(X+(rnd()-.5)*10,Y+(rnd()-.5)*10,X+(rnd()-.5)*22,Y+(rnd()-.5)*16);x.stroke()}x.fillStyle=QVE;x.fillRect(X+1,Y-.4,.8,.8)}}
 /* una baliza de cuarentena vigila el rastro */
 {const X=sg>0?W*.84:W*.16,Y=H*.2;x.fillStyle='#07080a';x.fillRect(X-3,Y-3,6,6);x.fillStyle='#3a3e46';x.fillRect(X-2.4,Y-2.4,4.8,4.8);x.fillStyle='#ff3a2a';x.fillRect(X-.6,Y-.6,1.2,1.2);
  alfa(x,.12,()=>{x.strokeStyle='#ff3a2a';x.lineWidth=.6;x.beginPath();x.arc(X,Y,14,0,TAU);x.stroke();x.beginPath();x.arc(X,Y,24,0,TAU);x.stroke()});pools.push([X,Y,20,'#ff3a2a',.5])}
 light(x,W,H,pools,.45);return c}

/* =====================================================================================
   Espacio · sector 2 · las Galerías (estilo 9)
   ===================================================================================== */
/* A · la boca de la galería: un asteroide hueco enorme en un lado, con su túnel abierto y luz verde dentro */
function bocaGaleria(s){const rnd=rngE(s*131+9*17+211),[c,x]=baseEsp(9,rnd,[[W*.5,H*.25,W*.2],[W*.4,H*.75,W*.2]]),pools=[];
 const sg=rnd()<.5?1:-1,R=260,CX=sg>0?-R+120:W+R-120,CY=H*.5+(rnd()-.5)*60,RP=['#100c14','#16121a','#1c1722','#221c2a','#28222f'],s0=rnd()*10;
 const X0=sg>0?0:W-125;
 pixR(x,X0,0,125,H,(X,Y,i,j)=>{const dx=X-CX,dy=Y-CY,d=Math.hypot(dx,dy)+Math.sin(Y*.07+s0)*5+Math.sin(Y*.23)*2;if(d>R)return null;if(d>R-1.4)return'#3a3448';
  const l=.5+(-dx-dy)/(R*2)*.9+Math.sin(X*.09+Y*.05+s0)*.12+Math.sin(X*.3-Y*.21)*.06;const v=Math.max(0,Math.min(4.99,l*5));let k=v|0;if(dith(i,j,v-k)&&k<4)k++;return RP[k]});
 /* cráteres */
 for(let k=0;k<9;k++){const Y=20+rnd()*(H-40),dx=Math.sqrt(Math.max(0,R*R-(Y-CY)**2)),Xb=CX+sg*dx,X=Xb-sg*(12+rnd()*80);if(sg>0?X<4:X>W-4)continue;const r=3+rnd()*9;
  x.fillStyle='#0c0910';x.beginPath();x.ellipse(X,Y,r,r*.8,0,0,TAU);x.fill();x.strokeStyle='#2e2838';x.lineWidth=.6;x.beginPath();x.ellipse(X,Y,r,r*.8,0,.2,2.2);x.stroke()}
 /* la boca del túnel, con anillos de resina y luz verde que sale */
 const BY=CY+(rnd()-.5)*80,bdx=Math.sqrt(Math.max(0,R*R-(BY-CY)**2)),BX=CX+sg*bdx-sg*26;
 x.fillStyle='#07060a';x.beginPath();x.ellipse(BX,BY,22,30,0,0,TAU);x.fill();x.fillStyle='#0a1a10';x.beginPath();x.ellipse(BX-sg*2,BY,16,23,0,0,TAU);x.fill();
 x.fillStyle='#123a1e';x.beginPath();x.ellipse(BX-sg*4,BY,9,14,0,0,TAU);x.fill();x.fillStyle='#2a6a3a';x.beginPath();x.ellipse(BX-sg*5,BY,4,7,0,0,TAU);x.fill();
 x.strokeStyle='#3a2448';x.lineWidth=2;x.beginPath();x.ellipse(BX,BY,23,31,0,0,TAU);x.stroke();x.strokeStyle='#6a4a7a';x.lineWidth=.6;x.beginPath();x.ellipse(BX,BY,23,31,0,3.6,5.6);x.stroke();
 pools.push([BX,BY,34,'#7dff9a',.45],[BX+sg*30,BY,44,'#7dff9a',.15]);
 /* raíces de colmena que salen por la boca y se agarran a la roca */
 for(let k=0;k<7;k++){let X=BX+sg*10,Y=BY+(rnd()-.5)*40;const pts=[[X,Y]];let a=(sg>0?0:Math.PI)+(rnd()-.5)*2.4;for(let q=0;q<6;q++){a+=(rnd()-.5)*.7;X+=Math.cos(a)*9;Y+=Math.sin(a)*9;if(dCentro(X,Y)<140)break;pts.push([X,Y])}vena(x,pts,1.2,'#0c0810','#4a2e5a','#8a6a9a')}
 /* una bandada de langostas saliendo, como chispas */
 for(let k=0;k<40;k++){const t=k/40,X=BX+sg*(24+t*130)+(rnd()-.5)*12,Y=BY-t*90+Math.sin(t*7)*14*t+(rnd()-.5)*10;if(dCentro(X,Y)<110)continue;x.fillStyle='#07060a';x.fillRect(X-.4,Y-.4,1.8,1.4);x.fillStyle=rnd()<.6?'#8a6ab8':'#b89ae0';x.fillRect(X,Y,1.2,.8);if(k%4===0){x.fillStyle=QOJ;x.fillRect(X+.6,Y,.4,.4)}}
 /* rocas pequeñas sueltas lejos del centro */
 for(let g=0,n=0;g<60&&n<6;g++){const X=rnd()*W,Y=rnd()*H;if(dCentro(X,Y)<130||(sg>0?X<140:X>W-140))continue;n++;roca(x,X,Y,3+rnd()*7,rnd)}
 light(x,W,H,pools,.45);return c}

/* B · las redes entre las rocas: las tejedoras han unido los asteroides con hilos de seda; huevos pegados a los hilos y polvo de esporas */
function redes(s){const rnd=rngE(s*131+9*17+977),[c,x]=baseEsp(9,rnd,[[W*.3,H*.3,W*.2],[W*.72,H*.7,W*.2]]),pools=[];
 /* rocas alrededor, nunca en el centro */
 const R=[];for(let g=0;g<300&&R.length<10;g++){const X=20+rnd()*(W-40),Y=16+rnd()*(H-32),r=5+rnd()*15;if(dCentro(X,Y)<150+r)continue;if(R.some(([a,b,q])=>Math.hypot(a-X,b-Y)<q+r+40))continue;R.push([X,Y,r])}
 /* hilos entre vecinas: curvas con algo de comba; no cruzan el centro */
 const hilos=[];for(let i=0;i<R.length;i++){const v=R.map((q,j)=>[j,Math.hypot(q[0]-R[i][0],q[1]-R[i][1])]).filter(([j])=>j!==i).sort((a,b)=>a[1]-b[1]).slice(0,2);
  for(const[j,d]of v){if(j<i&&hilos.some(h=>h[0]===j&&h[1]===i))continue;if(d>260)continue;const[a,b]=R[i],[e,f]=R[j];if(segd(W/2,H/2,a,b,e,f)<120)continue;hilos.push([i,j])}}
 for(const[i,j]of hilos){const[a,b,r1]=R[i],[e,f,r2]=R[j],mx=(a+e)/2,my=(b+f)/2+12;
  for(let k=0;k<3;k++)alfa(x,k?.18:.35,()=>{x.strokeStyle='#a8a4b8';x.lineWidth=.5;x.beginPath();x.moveTo(a,b+(k-1)*r1*.5);x.quadraticCurveTo(mx,my+(k-1)*6,e,f+(k-1)*r2*.5);x.stroke()});
  /* huevos pegados al hilo */
  if(rnd()<.6){const t=.3+rnd()*.4,X=(1-t)*(1-t)*a+2*(1-t)*t*mx+t*t*e,Y=(1-t)*(1-t)*b+2*(1-t)*t*my+t*t*f;for(let k=0;k<3;k++){x.fillStyle='#07080a';x.beginPath();x.ellipse(X+k*3-3,Y+1,1.9,2.4,0,0,TAU);x.fill();x.fillStyle='#8a7aa0';x.beginPath();x.ellipse(X+k*3-3,Y+1,1.4,1.9,0,0,TAU);x.fill()}pools.push([X,Y,10,'#c0a0ff',.3])}}
 /* telarañas radiales en dos rocas */
 for(const[X,Y,r]of R.slice(0,2)){const a0=Math.atan2(H/2-Y,W/2-X)+Math.PI;alfa(x,.25,()=>{x.strokeStyle='#a8a4b8';x.lineWidth=.4;for(let k=0;k<7;k++){const a=a0-1.2+k*.4;x.beginPath();x.moveTo(X,Y);x.lineTo(X+Math.cos(a)*(r+30),Y+Math.sin(a)*(r+30));x.stroke()}
  for(let q=1;q<4;q++){x.beginPath();for(let k=0;k<7;k++){const a=a0-1.2+k*.4,d=r+q*8;x[k?'lineTo':'moveTo'](X+Math.cos(a)*d,Y+Math.sin(a)*d)}x.stroke()}})}
 for(const[X,Y,r]of R)roca(x,X,Y,r,rnd);
 /* polvo de esporas: puntitos verdes que flotan en nubes */
 for(let k=0;k<6;k++){const X0=rnd()*W,Y0=rnd()*H;for(let q=0;q<50;q++){const X=X0+(rnd()-.5)*90,Y=Y0+(rnd()-.5)*50;x.fillStyle=rnd()<.7?'#2a3a2a':'#4a7a4a';x.fillRect(X,Y,.6,.6)}}
 light(x,W,H,pools,.45);return c}

/* =====================================================================================
   Espacio · sector 3 · la Colmena Madre (estilo 10)
   ===================================================================================== */
/* A · a ras de la colmena: su superficie de celdas abajo, con bocas verdes y enjambres que suben como humo */
function rasColmena(s){const rnd=rngE(s*131+10*17+313),[c,x]=baseEsp(10,rnd,[[W*.25,H*.3,W*.2],[W*.75,H*.35,W*.2]]),pools=[];
 const R=1100,CX=W*.5+(rnd()-.5)*200,CY=H+R-96,RP=['#140c18','#1a1020','#201428','#261830'],s0=rnd()*10;
 const sup=X=>CY-Math.sqrt(Math.max(0,R*R-(X-CX)**2));
 pixR(x,0,H-110,W,110,(X,Y,i,j)=>{const dx=X-CX,dy=Y-CY,d=Math.hypot(dx,dy)+Math.sin(X*.08+s0)*3;if(d>R)return null;if(d>R-1.4)return'#4a2a52';
  const l=.75-(R-d)/110*.6+Math.sin(X*.05+s0)*.1;const v=Math.max(0,Math.min(3.99,l*4));let k=v|0;if(dith(i,j,v-k)&&k<3)k++;return RP[k]});
 /* celdas hexagonales y pétalos de quitina */
 for(let X=-10,col=0;X<W+10;X+=13,col++){for(let q=0;q<6;q++){const Y=sup(X)+8+q*12+(col%2)*6;if(Y>H+6)break;hexPath(x,X,Y,6.4,.75);x.strokeStyle='#3a2244';x.lineWidth=.7;x.stroke();if(rnd()<.025){hexPath(x,X,Y,4,.75);x.fillStyle='#1e3a22';x.fill();x.fillStyle=QVE;x.fillRect(X-.6,Y-.5,1.2,1);pools.push([X,Y,10,'#7dff9a',.3])}}}
 for(let k=0;k<4;k++){const X=rnd()*W,Y=sup(X);x.fillStyle='#07060a';x.beginPath();x.moveTo(X-16,Y+4);x.quadraticCurveTo(X-4,Y-14,X+2,Y-22);x.quadraticCurveTo(X+6,Y-8,X+16,Y+4);x.fill();
  x.fillStyle='#1e1228';x.beginPath();x.moveTo(X-14,Y+4);x.quadraticCurveTo(X-3,Y-12,X+2,Y-20);x.quadraticCurveTo(X+5,Y-7,X+14,Y+4);x.fill();x.strokeStyle='#3e2a5a';x.lineWidth=.6;x.beginPath();x.moveTo(X-8,Y+2);x.quadraticCurveTo(X-1,Y-8,X+2,Y-18);x.stroke()}
 /* bocas con luz verde y el enjambre saliendo en columnas que se curvan */
 for(let k=0;k<3;k++){const X=W*(.15+k*.35)+(rnd()-.5)*60,Y=sup(X)+18;x.fillStyle='#07060a';x.beginPath();x.ellipse(X,Y,15,7,0,0,TAU);x.fill();x.fillStyle='#123a1e';x.beginPath();x.ellipse(X,Y+1,9,4,0,0,TAU);x.fill();x.fillStyle='#4aa060';x.beginPath();x.ellipse(X,Y+1,4,1.8,0,0,TAU);x.fill();
  x.strokeStyle='#6a3a6a';x.lineWidth=1;x.beginPath();x.ellipse(X,Y,15,7,0,3.3,6.1);x.stroke();pools.push([X,Y,30,'#7dff9a',.45]);
  const cu=(X<W/2?-1:1)*(.6+rnd());for(let q=0;q<110;q++){const t=q/110,Xp=X+cu*t*t*130+(rnd()-.5)*(6+t*30),Yp=Y-8-t*150;if(dCentro(Xp,Yp)<110)continue;x.fillStyle=rnd()<.5?'#7a5aa0':rnd()<.7?'#4a8a56':'#a888d0';x.fillRect(Xp,Yp,1,.8)}}
 /* una patrulla de la Armada a lo lejos, vigilando */
 {const X=rnd()<.5?W*.12:W*.86,Y=40+rnd()*30;siluetaE(x,[[X-16,Y],[X-8,Y-3],[X+12,Y-2],[X+18,Y],[X+12,Y+2],[X-8,Y+3]],'#121820','#2a3644');x.fillStyle='#7fd8ff';x.fillRect(X-17,Y-.3,.8,.6);pools.push([X-17,Y,12,'#7fd8ff',.4])}
 light(x,W,H,pools,.45);return c}

/* B · los restos de la cuarentena: cruceros de la Armada envueltos en membrana, quemaduras de incineradora y la colmena pequeña al fondo */
function restosCuarentena(s){const rnd=rngE(s*131+10*17+919),[c,x]=baseEsp(10,rnd,[[W*.3,H*.68,W*.22],[W*.7,H*.3,W*.18]]),pools=[];
 /* la colmena, lejos, en una esquina */
 {const X=rnd()<.5?W*.1:W*.9,Y=H*.18,Rr=20;x.fillStyle='#160e1a';x.beginPath();x.arc(X,Y,Rr,0,TAU);x.fill();x.fillStyle='#1e1424';x.beginPath();x.arc(X-4,Y-4,Rr*.78,0,TAU);x.fill();x.strokeStyle='#3a2244';x.lineWidth=.5;x.beginPath();x.arc(X,Y,Rr,3.4,5.6);x.stroke();
  for(let k=0;k<6;k++){const a=rnd()*6.28,r=rnd()*Rr*.8;x.fillStyle='#7dff9a';x.fillRect(X+Math.cos(a)*r,Y+Math.sin(a)*r,.6,.6)}pools.push([X,Y,20,'#7dff9a',.15])}
 /* estelas de las incineradoras: rayas largas y tenues de fuego apagado */
 for(let k=0;k<3;k++){const Y0=rnd()*H,an=(rnd()-.5)*.6,X1=W,Y1=Y0+Math.tan(an)*W;for(let q=0;q<26;q++){const t=q/26,X=t*W,Y=Y0+(Y1-Y0)*t;if(dCentro(X,Y)<110)continue;alfa(x,.1,()=>{x.fillStyle='#4a2a24';x.beginPath();x.ellipse(X,Y,14+rnd()*8,4+rnd()*3,an,0,TAU);x.fill()})}
  for(let q=0;q<20;q++){const t=rnd(),X=t*W,Y=Y0+(Y1-Y0)*t+(rnd()-.5)*8;if(dCentro(X,Y)<100)continue;x.fillStyle=rnd()<.5?'#ff7a2a':'#6a3018';x.fillRect(X,Y,.7,.7)}}
 /* cruceros muertos, partidos y atrapados en membrana */
 const sitios=[[W*.2,H*.26],[W*.78,H*.74],[W*.2,H*.8],[W*.8,H*.24]].sort(()=>rnd()-.5).slice(0,3);
 for(const[X0,Y0]of sitios){const X=X0+(rnd()-.5)*40,Y=Y0+(rnd()-.5)*30,k=.75+rnd()*.25,an=(rnd()-.5)*.7;x.save();x.translate(X,Y);x.rotate(an);x.scale(k,k);
  siluetaE(x,[[-90,0],[-50,-14],[10,-13],[16,-4],[8,3],[14,12],[-50,14]],'#121820','#2a3644');siluetaE(x,[[-20,-14],[6,-24],[14,-13]],'#141c26','#2a3644');
  x.save();x.translate(34,6);x.rotate(.35);siluetaE(x,[[-6,-8],[50,-10],[66,0],[50,10],[-4,9]],'#121820','#2a3644');x.restore();
  for(let q=0;q<6;q++){x.fillStyle=q===2?'#ff3a2a':'#2a3644';x.fillRect(-70+q*13,-.3,.8,.6)}
  /* membrana encima del casco */
  /* placas del casco y brechas */x.strokeStyle='#1c2430';x.lineWidth=.5;for(let q=-80;q<10;q+=12){x.beginPath();x.moveTo(q,-12);x.lineTo(q,12);x.stroke()}
  for(let q=0;q<3;q++){x.fillStyle='#07080a';x.beginPath();x.ellipse(-70+rnd()*80,(rnd()-.5)*14,3+rnd()*3,2,rnd(),0,TAU);x.fill()}
  x.fillStyle='#22142a';for(let q=0;q<3;q++){x.beginPath();x.ellipse(-60+q*28+rnd()*10,(rnd()-.5)*8,9+rnd()*7,6+rnd()*4,rnd(),0,TAU);x.fill()}
  for(let q=0;q<4;q++){const a=-80+rnd()*120,b=a+(rnd()-.5)*30;for(const[lw,col]of[[3,'#1a0e20'],[2,'#2e1c38'],[.5,'#5a3a6a']]){x.strokeStyle=col;x.lineWidth=lw;x.beginPath();x.moveTo(a,-17);x.quadraticCurveTo((a+b)/2+8,0,b,17);x.stroke()}}
  x.fillStyle=QVE;for(let q=0;q<3;q++)x.fillRect(-60+rnd()*100,(rnd()-.5)*12,1.2,1.2);x.restore()}
 /* chatarra suelta */
 for(let k=0;k<50;k++){const X=rnd()*W,Y=rnd()*H;if(dCentro(X,Y)<100)continue;x.fillStyle=rnd()<.5?'#2a3644':'#3a2a44';x.fillRect(X,Y,.8+rnd(),.6)}
 light(x,W,H,pools,.45);return c}

/* =====================================================================================
   Registro
   ===================================================================================== */
ESCENARIOS.push({camp:'enjambre',tipo:'abordaje',id:'colmenaviva',n:'Nave colmena viva',
 rol:'Propuesta: abordajes a naves del propio Enjambre (sector 3, la Colmena Madre, y destinos infestados). Hoy todos los abordajes de la campaña usan la nave colonial infestada.',
 actual:s=>escenaCubierta('colonial',null,s),
 alts:{a:{n:'El vientre de carne',d:'Suelo de tejido blando en placas, venas que salen de las paredes, costillas de quitina y sacos con yema verde. Las puertas son esfínteres abiertos; luz verde de nódulos.',f:vientre},
  b:{n:'La bodega de cera',d:'Suelo de placas hexagonales de quitina, celdas de cera con larvas junto a las paredes, columnas de resina y luz ámbar. Las puertas se abren entre dos mandíbulas.',f:panal}}});
ESCENARIOS.push({camp:'enjambre',tipo:'tierra',id:'cultivo',n:'Campo de cultivo arrasado',
 rol:'Combates en tierra del sector 1, las Colonias Caídas («Desembarco en la colonia»). Hoy usan «la colonia»; en el juego se alternaría con ella.',
 actual:s=>escenaPlaneta('colonia',false,s),
 alts:{a:{n:'Bancales y regadío',d:'Parcelas de cultivo distintas (surcos, rastrojo, tierra seca), una acequia, el brazo del riego caído y la membrana comiéndose una esquina.',f:bancales},
  b:{n:'La cosecha quemada',d:'Las incineradoras de la Armada quemaron medio campo: ceniza con bichos carbonizados y postes de cuarentena a un lado, trigo aplastado al otro y el frente de brasas entre los dos.',f:quemada}}});
ESCENARIOS.push({camp:'enjambre',tipo:'espacio',id:'esp1',n:'Espacio · Las Colonias Caídas',
 rol:'Combates de naves del sector 1 (estilo 8, ESP_EXTRA[8]). Hoy: colonias en órbita con humo y balizas rojas de la cuarentena.',
 actual:s=>escenaEspacio(8,'emboscada',s),
 alts:{a:{n:'La colonia desde la órbita',d:'El borde del planeta asoma abajo: campos ámbar con manchas de membrana, humo y las luces de las cúpulas en la cara de noche. Espejos solares rotos en órbita.',f:orbitaColonia},
  b:{n:'La caravana de evacuación',d:'Una nave arca partida en dos y el rastro de cápsulas y contenedores que huían, algunos ya envueltos en membrana. Una baliza de cuarentena vigila.',f:caravana}}});
ESCENARIOS.push({camp:'enjambre',tipo:'espacio',id:'esp2',n:'Espacio · Las Galerías',
 rol:'Combates de naves del sector 2 (estilo 9, ESP_EXTRA[9]). Hoy: el cinturón de asteroides huecos con luz verde por las bocas.',
 actual:s=>escenaEspacio(9,'emboscada',s),
 alts:{a:{n:'La boca de la galería',d:'Un asteroide hueco enorme ocupa un lado: su túnel abierto brilla en verde, con raíces de colmena y una bandada de langostas saliendo.',f:bocaGaleria},
  b:{n:'Las redes entre las rocas',d:'Las tejedoras han unido las rocas con hilos de seda, con huevos pegados; polvo de esporas verde flotando entre ellas.',f:redes}}});
ESCENARIOS.push({camp:'enjambre',tipo:'espacio',id:'esp3',n:'Espacio · La Colmena Madre',
 rol:'Combates de naves del sector 3 (estilo 10, ESP_EXTRA[10]). Hoy: la colmena del tamaño de una luna, con enjambres como humo.',
 actual:s=>escenaEspacio(10,'emboscada',s),
 alts:{a:{n:'A ras de la colmena',d:'Muy cerca de la colmena: su superficie de celdas y pétalos de quitina abajo, con bocas verdes de las que sube el enjambre en columnas.',f:rasColmena},
  b:{n:'Los restos de la cuarentena',d:'Cruceros de la Armada muertos y atrapados en membrana, estelas apagadas de las incineradoras y la colmena pequeña al fondo.',f:restosCuarentena}}});
})();
