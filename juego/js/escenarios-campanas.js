/* La Sombra del Leviatán: escenarios de combate nuevos de cada campaña (abordajes, tierra y espacio).
   GENERADO por herramientas/escenarios/al-juego.js a partir de herramientas/escenarios/disenos-*.js: no se edita a mano.
   Trae las dos alternativas de cada escenario; la que se usa la elige ESC_ELEGIDO en js/escenarios.js. */
const ESC_CAMP=(()=>{
const ESCENARIOS=[];
/* Catálogo de escenarios · La Carta del Vacío (Ojo Rojo)
   Abordaje a una corbeta de la Armada, tierra en una mina del Cinturón de Kessa y una vista nueva del espacio de cada sector.
   Colores: el gris acero, el oro y las luces azules de la Armada de Hask (los de carta-campanas.js), la roca parda de Kessa,
   el hielo azul del Velo con el rojo de la Reina, y el gris azulado de la Frontera con sus balizas rojas.
   Para no pasar del límite de tiempo, los fondos de píxeles se calculan a 1,5 puntos por píxel lógico (cada punto son 2×2 píxeles reales,
   el mismo tamaño de tramado que usa el motor) y se vuelcan de una vez. */
(()=>{
/* ---------- utilidades ---------- */
const SC=1.5;
/* pinta un recuadro punto a punto: fn(X,Y lógicos, i,j del tramado) devuelve color '#rrggbb' o null */
function campo(x,X0,Y0,w,h,fn){X0=Math.floor(X0*SC)/SC;Y0=Math.floor(Y0*SC)/SC;const cw=Math.ceil(w*SC),ch=Math.ceil(h*SC),I0=Math.round(X0*SC),J0=Math.round(Y0*SC);
 const c=document.createElement('canvas');c.width=cw;c.height=ch;const g=c.getContext('2d'),im=g.createImageData(cw,ch),d=im.data;
 for(let j=0;j<ch;j++)for(let i=0;i<cw;i++){const col=fn(X0+(i+.5)/SC,Y0+(j+.5)/SC,i+I0,j+J0);if(col){const v=hx(col),a=(j*cw+i)*4;d[a]=v[0];d[a+1]=v[1];d[a+2]=v[2];d[a+3]=255}}
 g.putImageData(im,0,0);x.drawImage(c,X0,Y0,cw/SC,ch/SC)}
/* tablas para los campos a pantalla completa (el seno es lo que más cuesta): tx/ty por columna o fila del tramado, onda(fx,fy,ph) = sin(fx·X+fy·Y+ph) */
const tx=f=>Float32Array.from({length:W*SC},(_,i)=>f((i+.5)/SC)),ty=f=>Float32Array.from({length:H*SC},(_,j)=>f((j+.5)/SC));
const onda=(fx,fy,ph)=>{const a=tx(X=>Math.sin(fx*X+ph)),b=tx(X=>Math.cos(fx*X+ph)),c=ty(Y=>Math.cos(fy*Y)),d=ty(Y=>Math.sin(fy*Y));return(i,j)=>a[i]*c[j]+b[i]*d[j]};
/* elige un tono de una rampa con tramado */
const tono=(rp,v,i,j)=>{v=Math.max(0,Math.min(rp.length-1.001,v));let k=v|0;if(dith(i,j,v-k)&&k<rp.length-1)k++;return rp[k]};
/* cielo de fondo como el del motor: degradado tramado y estrellas */
function cielo(x,rnd,c0='#0a0d13',c1='#06080b',n=650){campo(x,0,0,W,H,(X,Y,i,j)=>dith(i,j,Y/H*.8)?c0:c1);
 for(let k=0;k<n;k++){const X=rnd()*W,Y=rnd()*H,g=k%11===0?1:.5;x.fillStyle=['#2a3040','#4a5464','#8a96a6','#d8e0e8','#e8d0a0'][rnd()*5|0];x.fillRect((X*2|0)/2,(Y*2|0)/2,g,g)}}
/* nebulosa tenue (la misma fórmula que nebulaE, a menos resolución) */
function nube(x,NX,NY,NR,rp,rnd,ey=1.3){const s=rnd()*10,o1=onda(.06,.035,s-.06*NX-.035*NY),o2=onda(.022,-.08,s-.022*NX+.08*NY),o3=onda(.18,.15,-.18*NX-.15*NY),o4=onda(.5,-.37,-.5*NX+.37*NY),o5=onda(.2,.55,-.2*NX-.55*NY);
 campo(x,NX-NR,NY-NR/ey,NR*2,NR*2/ey,(X,Y,i,j)=>{const a=X-NX,b=(Y-NY)*ey,n=o1(i,j)*.15+o2(i,j)*.15+o3(i,j)*.04+o4(i,j)*o5(i,j)*.03,d=Math.sqrt(a*a+b*b)/NR+n;
 if(d>=1)return null;const v=(1-d)*rp.length;let k=v|0;if(dith(i,j,v-k))k++;return k>0?rp[Math.min(rp.length-1,k-1)]:null})}
/* planeta o roca redonda con luz desde (lx,ly); rp de oscuro a claro; borde irregular con 'ruido' */
function disco(x,PX,PY,PR,rp,{lx=-1,ly=-1,ruido=0,sem=0,borde='#07080a',extra=null}={}){const L=Math.hypot(lx,ly);lx/=L;ly/=L;
 campo(x,Math.max(0,PX-PR-4),Math.max(0,PY-PR-4),Math.min(W,PX+PR+4)-Math.max(0,PX-PR-4),Math.min(H,PY+PR+4)-Math.max(0,PY-PR-4),(X,Y,i,j)=>{const dx=X-PX,dy=Y-PY,d=Math.sqrt(dx*dx+dy*dy);if(d>PR*(1+ruido*.95))return null;const an=ruido?Math.atan2(dy,dx):0,
  r=ruido?PR*(1+ruido*(Math.sin(an*3+sem)*.5+Math.sin(an*7+sem*2)*.3+Math.sin(an*17+sem)*.12)):PR;if(d>r)return null;if(d>r-1)return borde;
  let l=(dx*lx+dy*ly)/r*.55+.5-d/r*.18;if(extra){const e=extra(X,Y,dx,dy,d,r);if(e&&e[0]==='#')return e;if(typeof e==='number')l+=e}
  return tono(rp,l*rp.length,i,j)})}
const pol=(x,pts,col)=>{x.fillStyle=col;x.beginPath();pts.forEach(([a,b],k)=>k?x.lineTo(a,b):x.moveTo(a,b));x.closePath();x.fill()};
const lin=(x,x1,y1,x2,y2,col,w)=>{x.strokeStyle=col;x.lineWidth=w;x.beginPath();x.moveTo(x1,y1);x.lineTo(x2,y2);x.stroke()};
/* sitios de decorado de sitiosE, quitando además los que caen en una franja (para no pisar alfombras, vías, etc.) */
const sitios=(rnd,n,fuera)=>sitiosE(rnd,n*3).filter(([X,Y])=>!fuera(X,Y)).slice(0,n);

/* ---------- la Armada: colores ---------- */
const ORO='#c9a227',ORO2='#8a6e1e',ORO3='#e8c860',AZL='#9fd8ff',ARE='#9fe8ff';
const caja2=(x,X,Y,w,h,col,p)=>{cajaE(x,X,Y,w,h,col,p);x.fillStyle=ORO;alfa(x,.8,()=>x.fillRect(X+2,Y+h/2-1,w-4,1.5));x.fillStyle='#d8dce4';alfa(x,.5,()=>{x.fillRect(X+3,Y+2.5,4,.8);x.fillRect(X+3,Y+4,6,.8)})};
/* emblema de la Armada: escudo con ala y estrella (para estandartes y suelo) */
function emblema(x,X,Y,k,col,fondo){x.fillStyle=fondo;x.beginPath();x.moveTo(X-5*k,Y-5*k);x.lineTo(X+5*k,Y-5*k);x.lineTo(X+5*k,Y+1*k);x.lineTo(X,Y+6*k);x.lineTo(X-5*k,Y+1*k);x.closePath();x.fill();
 x.strokeStyle=col;x.lineWidth=.6*k;x.stroke();x.fillStyle=col;x.beginPath();x.moveTo(X-3.6*k,Y-1.6*k);x.lineTo(X,Y-3.6*k);x.lineTo(X+3.6*k,Y-1.6*k);x.lineTo(X,Y+.4*k);x.closePath();x.fill();x.fillRect(X-.5*k,Y+.8*k,1*k,3*k)}
function estandarteA(x,X){x.fillStyle='#07080a';x.fillRect(X-.5,WTE-1,15,27);x.fillStyle='#3a4658';x.fillRect(X,WTE-1,14,25);x.beginPath();x.moveTo(X,WTE+24);x.lineTo(X+7,WTE+20);x.lineTo(X+14,WTE+24);x.fill();
 x.fillStyle=ORO;x.fillRect(X,WTE-1,14,1);x.fillRect(X+1,WTE+1,.6,20);x.fillRect(X+12.4,WTE+1,.6,20);emblema(x,X+7,WTE+9,1.1,ORO,'#2a3444')}

/* ===================== abordaje · nave de la Armada (corbeta) ===================== */
const PCA={s:['#3b424c','#383f48','#343b44'],junta:'#1a1e25',brillo:'#525c69',rem:'#6e7a8a',pared:'#20262e',pared2:'#2b323c',tubo:'#465262',luz:'#dcecff',alerta:ORO,acento:AZL,caja:['#4e5866','#56606e','#5a5444'],mancha:'#15191f'};
/* A · la cubierta de revista: alfombra en cruz de puerta a puerta, emblema en el suelo, armeros, taquillas y estandartes */
function corbetaRevista(s){const rnd=rngE(s*977+4211),p=PCA,[c,x]=cv2(W,H),pools=[];
 sueloE(x,p,rnd);
 /* alfombra azul marino con ribete de oro, de puerta a puerta */
 const t=22,X0=W/2,Y0=H/2;x.fillStyle='#252d3a';x.fillRect(X0-t,WTE,2*t,H-2*WTE);x.fillRect(WTE,Y0-t,W-2*WTE,2*t);
 x.fillStyle='#2b3444';x.fillRect(X0-t+3,WTE,2*t-6,H-2*WTE);x.fillRect(WTE,Y0-t+3,W-2*WTE,2*t-6);
 alfa(x,.8,()=>{x.fillStyle=ORO2;for(const sg of[-1,1]){x.fillRect(X0+sg*t-(sg>0?1:0),WTE,1,Y0-t-WTE);x.fillRect(X0+sg*t-(sg>0?1:0),Y0+t,1,H-WTE-Y0-t);x.fillRect(WTE,Y0+sg*t-(sg>0?1:0),X0-t-WTE,1);x.fillRect(X0+t,Y0+sg*t-(sg>0?1:0),W-WTE-X0-t,1)}});
 /* flechas que llevan al centro */
 alfa(x,.35,()=>{x.fillStyle=ORO2;for(let k=WTE+14;k<Y0-t-20;k+=20){for(const[a,b,d]of[[X0,k,1],[X0,H-k,-1]]){x.beginPath();x.moveTo(a-6,b);x.lineTo(a,b+4*d);x.lineTo(a+6,b);x.lineTo(a+6,b+1.4*d);x.lineTo(a,b+5.4*d);x.lineTo(a-6,b+1.4*d);x.fill()}}
  for(let k=WTE+16;k<X0-t-30;k+=24){for(const[a,b,d]of[[k,Y0,1],[W-k,Y0,-1]]){x.beginPath();x.moveTo(a,b-6);x.lineTo(a+4*d,b);x.lineTo(a,b+6);x.lineTo(a+1.4*d,b+6);x.lineTo(a+5.4*d,b);x.lineTo(a+1.4*d,b-6);x.fill()}}});
 /* emblema pintado en el cruce (plano, apagado) */
 x.fillStyle='#232a36';x.beginPath();x.arc(X0,Y0,30,0,6.283);x.fill();alfa(x,.55,()=>{x.strokeStyle=ORO2;x.lineWidth=1;x.beginPath();x.arc(X0,Y0,30,0,6.283);x.stroke();x.lineWidth=.5;x.beginPath();x.arc(X0,Y0,26,0,6.283);x.stroke();emblema(x,X0,Y0-1,3,ORO2,'#2b3444')});
 /* armeros contra las paredes laterales (arriba y abajo de las puertas) */
 for(const sd of[0,1])for(const Y of[44,H-44-74]){const X=sd?W-WTE-14:WTE+2;x.fillStyle='#07080a';x.fillRect(X-.5,Y-.5,13,75);x.fillStyle='#2a313b';x.fillRect(X,Y,12,74);x.fillStyle=p.brillo;x.fillRect(X,Y,12,.5);
  for(let k=4;k<72;k+=6){const vac=rnd()<.15;if(vac)continue;x.fillStyle='#181c22';x.fillRect(X+1,Y+k-1,10,3);x.fillStyle='#6a7482';x.fillRect(sd?X+1:X+3,Y+k-.5,8,1.6);x.fillStyle='#5a4632';x.fillRect(sd?X+8:X+1,Y+k-.8,3,2.2);x.fillStyle=ORO;x.fillRect(X+5.5,Y+k,.8,.8)}
  pools.push([sd?X-4:X+16,Y+37,30,AZL,.18])}
 /* taquillas a lo largo de la pared de abajo, a los lados de la puerta */
 for(const[a,b]of[[54,250],[W-250,W-54]])for(let X=a;X<b;X+=13){x.fillStyle='#07080a';x.fillRect(X-.5,H-WTE-15,13,15);const ab=rnd()<.12;x.fillStyle=ab?'#12161c':'#46505c';x.fillRect(X,H-WTE-14.5,12,14);
  if(ab){x.fillStyle='#46505c';x.fillRect(X+9,H-WTE-14.5,3,14);x.fillStyle='#2a3038';x.fillRect(X+2,H-WTE-12,6,4)}else{x.fillStyle='#56606e';x.fillRect(X,H-WTE-14.5,12,.5);x.fillStyle='#2a3038';for(let k=0;k<3;k++)x.fillRect(X+3,H-WTE-12+k*1.6,6,.5);x.fillStyle=ORO;x.fillRect(X+5,H-WTE-5,2,1)}}
 /* mesa de cartas holográfica en una esquina de arriba (cambia de lado con la semilla) */
 {const izq=rnd()<.5,X=izq?82:W-82-62,Y=52;x.fillStyle='#07080a';x.fillRect(X-1,Y-1,64,36);x.fillStyle='#2b323c';x.fillRect(X,Y,62,34);x.fillStyle='#0a1420';x.fillRect(X+3,Y+3,56,28);
  x.strokeStyle='#2a5a7a';x.lineWidth=.4;for(let k=0;k<56;k+=7){x.beginPath();x.moveTo(X+3+k,Y+3);x.lineTo(X+3+k,Y+31);x.stroke()}for(let k=0;k<28;k+=7){x.beginPath();x.moveTo(X+3,Y+3+k);x.lineTo(X+59,Y+3+k);x.stroke()}
  x.fillStyle=AZL;for(let k=0;k<6;k++)x.fillRect(X+8+rnd()*46,Y+7+rnd()*20,1,1);x.fillStyle='#ff5a4a';x.fillRect(X+14+rnd()*30,Y+10+rnd()*12,1.4,1.4);x.strokeStyle=AZL;x.lineWidth=.5;alfa(x,.7,()=>{x.beginPath();x.arc(X+31,Y+17,9,0,6.283);x.stroke()});
  x.fillStyle=ORO;x.fillRect(X,Y,62,.8);pools.push([X+31,Y+17,48,AZL,.5]);
  consolaE(x,izq?W-104-22:104,Y-2,p,AZL,pools)}
 /* cajas militares con franja de oro, fuera de la alfombra */
 for(const[X,Y]of sitios(rnd,3,(X,Y)=>Math.abs(X+22-W/2)<t+34||Math.abs(Y+9-H/2)<t+22||Y<92||Y>H-80))pilaE2(x,X,Y,rnd,p);
 paredesE(x,p);puertasE(x,p);lamparasE(x,p,pools);
 for(const X of[60,200,W-214,W-74])estandarteA(x,X);
 /* luces azules de servicio junto a las puertas laterales */
 for(const X of[30,W-30])for(const Y of[H/2-40,H/2+40]){x.fillStyle=AZL;x.fillRect(X-1,Y-1,2,2);pools.push([X,Y,16,AZL,.4])}
 light(x,W,H,pools,.5);return c}
function pilaE2(x,X,Y,rnd,p){const n=2+(rnd()*3|0);for(let i=0;i<n;i++)caja2(x,X+(i%2)*23,Y+((i/2)|0)*18,22,17,p.caja[rnd()*3|0],p)}

/* B · la santabárbara en alerta: suelo de rejilla con tuberías debajo, pasarela de chapa, torpedos y proyectiles, luces rojas de alarma */
const PCB={s:['#30353d','#2d3239','#2a2e35'],junta:'#121519',brillo:'#4a515c',rem:'#5e6876',pared:'#1a1e24',pared2:'#252a31',tubo:'#3e4856',luz:'#ff8a6a',alerta:'#d0a82a',acento:'#ff5a4a',caja:['#4a5260','#525a46','#3e4652'],mancha:'#0e1014'};
function torpedo(x,X,Y,L){x.fillStyle='#07080a';x.fillRect(X-1,Y-3.5,L+2,7);x.fillStyle='#5f6c7c';x.fillRect(X,Y-3,L-8,6);x.fillStyle='#8a97a6';x.fillRect(X,Y-3,L-8,1);x.fillStyle='#424d5c';x.fillRect(X,Y+1.6,L-8,1.4);
 x.fillStyle=ORO;x.beginPath();x.moveTo(X+L-8,Y-3);x.lineTo(X+L,Y);x.lineTo(X+L-8,Y+3);x.fill();x.fillStyle='#b8322a';x.fillRect(X+L-14,Y-3,2.5,6);x.fillStyle='#2e3642';x.fillRect(X-2,Y-5,4,10);x.fillStyle=ORO2;x.fillRect(X+6,Y-3,.8,6)}
function santabarbara(s){const rnd=rngE(s*977+7717),p=PCB,[c,x]=cv2(W,H),pools=[];
 /* bajo la rejilla: oscuro, con tuberías y cables */
 x.fillStyle='#0d0f13';x.fillRect(WTE,WTE,W-2*WTE,H-2*WTE);
 for(let k=0;k<5;k++){const Y=WTE+20+rnd()*(H-2*WTE-40),w=3+rnd()*4;x.fillStyle='#1c2128';x.fillRect(WTE,Y,W-2*WTE,w);x.fillStyle='#262c35';x.fillRect(WTE,Y,W-2*WTE,.8)}
 for(let k=0;k<4;k++){const X=WTE+20+rnd()*(W-2*WTE-40),w=3+rnd()*3;x.fillStyle='#1a1e25';x.fillRect(X,WTE,w,H-2*WTE)}
 for(let k=0;k<3;k++){const Y=WTE+30+rnd()*(H-2*WTE-60);x.strokeStyle=['#3a1a1a','#3a3214','#14283a'][k];x.lineWidth=1.2;x.beginPath();x.moveTo(WTE,Y);for(let X=WTE;X<=W-WTE;X+=40)x.lineTo(X,Y+Math.sin(X*.02+k*2)*14);x.stroke()}
 /* la rejilla: barras cada 4 px y marcos de placa cada 40 */
 x.fillStyle='#2a2f37';for(let X=WTE;X<W-WTE;X+=4)x.fillRect(X,WTE,1.4,H-2*WTE);for(let Y=WTE;Y<H-WTE;Y+=4)x.fillRect(WTE,Y,W-2*WTE,1.4);
 for(let X=WTE;X<W-WTE;X+=40){x.fillStyle='#3a4049';x.fillRect(X,WTE,2,H-2*WTE);x.fillStyle='#4a515c';x.fillRect(X,WTE,.5,H-2*WTE)}for(let Y=WTE;Y<H-WTE;Y+=40){x.fillStyle='#3a4049';x.fillRect(WTE,Y,W-2*WTE,2);x.fillStyle='#4a515c';x.fillRect(WTE,Y,W-2*WTE,.5)}
 /* pasarela de chapa en anillo y ramales a las cuatro puertas */
 const chapa=(X,Y,w,h)=>{x.fillStyle='#07080a';x.fillRect(X-1,Y-1,w+2,h+2);for(let i=0;i<w;i+=26)for(let j=0;j<h;j+=26){x.fillStyle=p.s[rnd()*3|0];x.fillRect(X+i,Y+j,Math.min(26,w-i),Math.min(26,h-j));x.fillStyle=p.brillo;x.fillRect(X+i,Y+j,Math.min(26,w-i),.5);x.fillStyle=p.junta;x.fillRect(X+i+Math.min(26,w-i)-.5,Y+j,.5,Math.min(26,h-j))}
  alfa(x,.5,()=>{x.fillStyle=p.brillo;for(let k=0;k<(w*h)/700;k++)x.fillRect(X+rnd()*w,Y+rnd()*h,2+rnd()*8,.5)})};
 const rx=168,ry=104,an=24;
 chapa(W/2-12,WTE,24,H/2-ry-WTE);chapa(W/2-12,H/2+ry,24,H-WTE-H/2-ry);chapa(WTE,H/2-12,W/2-rx-WTE,24);chapa(W/2+rx,H/2-12,W-WTE-W/2-rx,24);
 chapa(W/2-rx,H/2-ry,2*rx,an);chapa(W/2-rx,H/2+ry-an,2*rx,an);chapa(W/2-rx,H/2-ry+an,an,2*ry-2*an);chapa(W/2+rx-an,H/2-ry+an,an,2*ry-2*an);
 /* borde amarillo y negro de la pasarela (solo por fuera) */
 alfa(x,.85,()=>{franjasE(x,W/2-rx,H/2-ry-1.5,2*rx,1.5,p);franjasE(x,W/2-rx,H/2+ry,2*rx,1.5,p)});
 /* número de la bodega pintado en el centro de la rejilla, muy apagado */
 alfa(x,.09,()=>{x.fillStyle=ORO;x.font='bold 30px monospace';x.textAlign='center';x.textBaseline='middle';x.fillText('B-'+(2+(s%7)),W/2,H/2)});
 /* torpedos en sus cunas, arriba, a los dos lados de la puerta */
 for(const[a,b]of[[44,262],[W-262,W-44]]){x.fillStyle='#07080a';x.fillRect(a-1,WTE+4,b-a+2,38);x.fillStyle='#1a1e24';x.fillRect(a,WTE+5,b-a,36);alfa(x,.8,()=>{franjasE(x,a,WTE+5,b-a,1.6,p);franjasE(x,a,WTE+39.4,b-a,1.6,p)});
  const L=(b-a-16)/2;for(const[k,Y]of[[0,WTE+14],[1,WTE+32]])for(let q=0;q<2;q++)if(rnd()>.12)torpedo(x,a+6+q*(L+4),Y,L);}
 /* proyectiles de pie en sus bastidores (vistos desde arriba), abajo */
 for(const[a,b]of[[44,250],[W-250,W-44]]){const Y=H-WTE-34;x.fillStyle='#07080a';x.fillRect(a-1,Y-1,b-a+2,30);x.fillStyle='#1a1e24';x.fillRect(a,Y,b-a,28);
  for(let X=a+6;X<b-4;X+=9)for(let j=0;j<3;j++){if(rnd()<.1)continue;const cx=X,cy=Y+5+j*9;x.fillStyle='#07080a';x.beginPath();x.arc(cx,cy,3.6,0,6.283);x.fill();x.fillStyle=rnd()<.2?'#8a97a6':ORO;x.beginPath();x.arc(cx,cy,3.1,0,6.283);x.fill();x.fillStyle=ORO3;x.fillRect(cx-1.6,cy-1.6,1.2,1.2);x.fillStyle='#5a3a14';x.fillRect(cx-.5,cy-.5,1,1)}}
 /* cajas de munición junto a las paredes laterales */
 for(const sd of[0,1])for(const Y of[64,H-110]){const X=sd?W-WTE-50:WTE+8;for(let i=0;i<2;i++)caja2(x,X+i*23,Y+(rnd()<.5?0:2),22,17,p.caja[rnd()*3|0],p);if(rnd()<.6)caja2(x,X+(rnd()<.5?0:23),Y+20,22,17,p.caja[rnd()*3|0],p)}
 paredesE(x,p);puertasE(x,p);lamparasE(x,p,pools);
 /* balizas giratorias rojas en las cuatro esquinas, con su cono de luz */
 for(const[X,Y]of[[WTE+8,WTE+8],[W-WTE-8,WTE+8],[WTE+8,H-WTE-8],[W-WTE-8,H-WTE-8]]){x.fillStyle='#07080a';x.beginPath();x.arc(X,Y,5,0,6.283);x.fill();x.fillStyle='#8a1a14';x.beginPath();x.arc(X,Y,4.2,0,6.283);x.fill();x.fillStyle='#ff5a4a';x.beginPath();x.arc(X,Y,2.4,0,6.283);x.fill();x.fillStyle='#ffd0c0';x.fillRect(X-.6,Y-.6,1.2,1.2);
  const a=rnd()*6.28;alfa(x,.1,()=>{x.fillStyle='#ff4a3a';x.beginPath();x.moveTo(X,Y);x.arc(X,Y,80,a,a+.5);x.fill()});pools.push([X,Y,70,'#ff3a2a',.45])}
 for(const X of[30,W-30])for(const Y of[H/2-40,H/2+40]){x.fillStyle='#ff5a4a';x.fillRect(X-1,Y-1,2,2);pools.push([X,Y,18,'#ff3a2a',.4])}
 light(x,W,H,pools,.7);return c}

/* ===================== tierra · mina en un asteroide (Cinturón de Kessa) ===================== */
const GEO='#b07bff';
/* grietas de los géiseres en sus sitios fijos del combate (como en escenaPlaneta) */
function grietas(x,pools,col='#120810'){for(const[X,Y]of CRACKS){if(MOTOR.tinta)x.canvas._gr=1;else for(let k=-14;k<15;k++){x.fillStyle=col;x.fillRect(X+k,Y+Math.round(Math.sin(k*.5)*3),2,3)}pools.push([X,Y,30,GEO,.4])}}
const ROCA=['#2e2723','#352d28','#3c332d','#433932','#4b4038'];
/* A · la galería: roca picada, paredes de la cueva, vías de vagonetas, puntales de madera, farolillos y vetas de mineral */
function minaGaleria(s){const rnd=rngE(s*313+9001),[c,x]=cv2(W,H),pools=[];const s0=rnd()*10;
 {const A=tx(X=>Math.sin(X*.045+s0)),B=ty(Y=>Math.cos(Y*.06)),o2=onda(.02,-.02,s0),o3=onda(.23,.17,0),o4=onda(.9,.4,0),o5=onda(-.3,.8,0);
  campo(x,0,0,W,H,(X,Y,i,j)=>tono(ROCA,(A[i]*B[j]+o2(i,j)*.7+o3(i,j)*.22+o4(i,j)*o5(i,j)*.14+2)/4*5,i,j))}
 /* marcas de pico y piedrecillas */
 for(let k=0;k<160;k++){const X=WTE+rnd()*(W-2*WTE),Y=WTE+rnd()*(H-2*WTE),a=rnd()*3;alfa(x,.5,()=>{x.strokeStyle=rnd()<.5?'#1a1512':'#54483c';x.lineWidth=.6;x.beginPath();x.moveTo(X,Y);x.lineTo(X+Math.cos(a)*(2+rnd()*4),Y+Math.sin(a)*(2+rnd()*4));x.stroke()})}
 for(let k=0;k<90;k++){x.fillStyle=rnd()<.5?'#4a4038':'#1c1714';x.fillRect(rnd()*W,rnd()*H,1+rnd(),1)}
 /* vía principal (vertical, a un lado del centro) y un ramal abajo hacia la derecha */
 const vx=188+rnd()*18,via=[];for(let Y=-4;Y<=H+4;Y+=4)via.push([vx+Math.sin(Y*.012+s0)*6,Y]);
 const ram=[];{const y0=236+rnd()*14;for(let t=0;t<=1;t+=.04){const a=t*Math.PI/2;ram.push([vx+Math.sin(y0*.012+s0)*6+70*(1-Math.cos(a)),y0+70*Math.sin(a)])}const[ex,ey]=ram[ram.length-1];for(let X=ex+4;X<470;X+=4)ram.push([X,ey])}
 for(const P of[via,ram])railes(x,P);
 /* vagonetas con mineral: en la vía y al final del ramal */
 vagoneta(x,via[(H*.12/4|0)+(rnd()*6|0)][0],via[(H*.12/4|0)][1]+rnd()*20,true,rnd,pools);
 {const[ex,ey]=ram[ram.length-1];vagoneta(x,ex-12,ey,false,rnd,pools);if(rnd()<.6)vagoneta(x,ex-40,ey,false,rnd,pools)}
 /* paredes de la cueva: roca oscura e irregular por los cuatro bordes, más gruesa en las esquinas */
 const pared=(pts)=>{pol(x,pts,'#120f0d');x.strokeStyle='#5a4c40';x.lineWidth=.8;x.beginPath();pts.slice(1,-1).forEach(([a,b],k)=>k?x.lineTo(a,b):x.moveTo(a,b));x.stroke()};
 const ondas=(L,base,amp,sm)=>{const o=[];for(let t=0;t<=L;t+=10)o.push([t,base+Math.max(0,(Math.sin(t*.05+sm)*.5+Math.sin(t*.13+sm*2)*.3+.4)*amp)+(t<70||t>L-70?(70-Math.min(t,L-t))*.5:0)]);return o};
 {const a=ondas(W,12,14,s0);pared([[0,-2],...a.map(([t,d])=>[t,d]),[W,-2]]);const b=ondas(W,12,14,s0+3);pared([[0,H+2],...b.map(([t,d])=>[t,H-d]),[W,H+2]]);
  const l=ondas(H,8,10,s0+5);pared([[-2,0],...l.map(([t,d])=>[d,t]),[-2,H]]);const r=ondas(H,8,10,s0+7);pared([[W+2,0],...r.map(([t,d])=>[W-d,t]),[W+2,H]])}
 /* vetas de mineral ámbar en las paredes */
 for(let k=0;k<7;k++){const lado=k%4,t=.1+rnd()*.8,X=lado===2?14:lado===3?W-14:t*W,Y=lado===0?14:lado===1?H-14:t*H;if(Math.abs(X-W/2)<40)continue;
  for(let q=0;q<7;q++){const a=X+(rnd()-.5)*22,b=Y+(rnd()-.5)*12;x.fillStyle=q%3?'#c87a2a':'#ffc070';x.beginPath();x.moveTo(a,b-2.4);x.lineTo(a+1.6,b);x.lineTo(a,b+2.4);x.lineTo(a-1.6,b);x.fill()}pools.push([X,Y,30,'#ffa040',.4])}
 /* puntales de madera junto a las paredes, con farolillo colgado */
 for(let X=70+rnd()*30;X<W-60;X+=118){for(const[Y,sg]of[[28,1],[H-28,-1]]){if(Math.abs(X-W/2)<36)continue;x.fillStyle='#07080a';x.fillRect(X-4,Y-4,8,8);x.fillStyle='#6a4a2a';x.fillRect(X-3.5,Y-3.5,7,7);x.fillStyle='#8a643a';x.fillRect(X-3.5,Y-3.5,7,1.2);x.fillStyle='#3a2614';x.fillRect(X-1.5,Y-1.5,3,3);
   const lx=X+9,ly=Y+sg*4;x.fillStyle='#07080a';x.fillRect(lx-2,ly-2,4,4);x.fillStyle='#ffd08a';x.fillRect(lx-1.4,ly-1.4,2.8,2.8);x.fillStyle='#fff4d0';x.fillRect(lx-.5,ly-.5,1,1);pools.push([lx,ly+sg*10,58,'#ffb050',.5])}}
 /* tablones, cajas de explosivos y bidones junto a las paredes */
 for(const[X,Y]of sitios(rnd,4,(X,Y)=>Math.abs(X-vx)<30||Math.abs(X-W/2)<120&&Math.abs(Y-H/2)<110)){const q=rnd();
  if(q<.35){for(let k=0;k<4;k++){x.fillStyle='#07080a';x.fillRect(X-.5,Y+k*3.4-.5,31,3.4);x.fillStyle=k%2?'#6a4a2a':'#7a5632';x.fillRect(X,Y+k*3.4,30,2.6)}}
  else if(q<.7){for(let k=0;k<2;k++){const a=X+k*15;x.fillStyle='#07080a';x.fillRect(a-.5,Y-.5,14,11);x.fillStyle='#8a2a20';x.fillRect(a,Y,13,10);x.fillStyle='#ffd08a';x.fillRect(a+2,Y+4,9,1.6);x.fillStyle='#5a1a14';x.fillRect(a,Y+8,13,2)}}
  else for(let k=0;k<3;k++)bidonE(x,X+k*13,Y+(k%2)*5,['#5a4a36','#4a4a42','#6c3b33'][k],{junta:'#1a1512',alerta:'#a8662a'})}
 /* charcos que reflejan los farolillos y montones de escombro */
 for(const[X,Y]of sitios(rnd,2,(X,Y)=>Math.abs(X-vx)<34)){const r=10+rnd()*8;x.fillStyle='#1e2228';x.beginPath();x.ellipse(X,Y,r,r*.5,0,0,6.283);x.fill();x.fillStyle='#2a3038';x.beginPath();x.ellipse(X-r*.15,Y-r*.08,r*.7,r*.3,0,0,6.283);x.fill();x.fillStyle='#3a4450';x.fillRect(X-r*.5,Y-r*.2,r*.5,.6);
  x.strokeStyle='#5a4c40';x.lineWidth=.5;x.beginPath();x.ellipse(X,Y,r,r*.5,0,3.3,6);x.stroke();x.fillStyle='#ffd08a';x.fillRect(X-r*.3,Y-1,2,.6)}
 for(const[X,Y]of sitios(rnd,3,(X,Y)=>Math.abs(X-vx)<34))for(let k=0;k<4;k++)x.drawImage(ROCKS[[0,2,0,1][k]],X+(k%2)*12+rnd()*4,Y+(k>>1)*9+rnd()*3);
 grietas(x,pools);
 light(x,W,H,pools,.75);return c}
function railes(x,P){const N=P.length;
 for(let k=1;k<N;k+=2){const[a,b]=P[k],[c2,d]=P[Math.min(N-1,k+1)],[e,f]=P[k-1],tx=c2-e,ty=d-f,L=Math.hypot(tx,ty)||1,nx=-ty/L,ny=tx/L;x.strokeStyle='#07080a';x.lineWidth=3.4;x.beginPath();x.moveTo(a-nx*8,b-ny*8);x.lineTo(a+nx*8,b+ny*8);x.stroke();x.strokeStyle='#4a3424';x.lineWidth=2.4;x.stroke()}
 for(const o of[-4.5,4.5]){const Q=P.map(([a,b],k)=>{const[c2,d]=P[Math.min(N-1,k+1)],[e,f]=P[Math.max(0,k-1)],tx=c2-e,ty=d-f,L=Math.hypot(tx,ty)||1;return[a-ty/L*o,b+tx/L*o]});
  for(const[col,w]of[['#07080a',2.6],['#7a7a80',1.5],['#b0b0b6',.5]]){x.strokeStyle=col;x.lineWidth=w;x.beginPath();Q.forEach(([a,b],k)=>k?x.lineTo(a,b):x.moveTo(a,b));x.stroke()}}}
function vagoneta(x,X,Y,vert,rnd,pools){const w=vert?18:26,h=vert?26:18;X-=w/2;Y-=h/2;x.fillStyle='#07080a';x.fillRect(X-1,Y-1,w+2,h+2);x.fillStyle='#4a4e54';x.fillRect(X,Y,w,h);x.fillStyle='#6a6e74';x.fillRect(X,Y,w,1);x.fillRect(X,Y,1,h);x.fillStyle='#24262a';x.fillRect(X+2,Y+2,w-4,h-4);
 for(let k=0;k<9;k++){const a=X+3+rnd()*(w-6),b=Y+3+rnd()*(h-6),r=1.4+rnd()*1.6;x.fillStyle=rnd()<.35?'#d08a3a':'#5a5048';x.beginPath();x.arc(a,b,r,0,6.283);x.fill();x.fillStyle='#ffffff20';x.fillRect(a-r*.5,b-r*.5,r*.6,r*.6)}
 pools.push([X+w/2,Y+h/2,16,'#ffa040',.3])}

/* B · la cantera a cielo abierto: bancales en anillo bajando a un fondo llano, la perforadora, la cinta y los focos; en una esquina se acaba el asteroide */
const REG=['#34302c','#3b3631','#423c36','#49423b','#504840'];
function minaCantera(s){const rnd=rngE(s*313+5113),[c,x]=cv2(W,H),pools=[];const s0=rnd()*10,der=rnd()<.5,
 CX=der?160:W-160,CY=H+700,CR=1095;  /* el asteroide es un círculo enorme: fuera de él, en una esquina de arriba, se ve el espacio */
 const PX=W/2,PY=H/2,PAS=30,F0=78,LX=-.6,LY=-.8;
 const A=tx(X=>Math.sin(X*.05+s0)*.5),B=ty(Y=>Math.cos(Y*.07)),o2=onda(.31,.23,0),o3=onda(1.1,-.7,0),w1=onda(.03,.04,s0),w2=onda(.08,-.06,s0*2),CR2=CR*CR;
 campo(x,0,0,W,H,(X,Y,i,j)=>{if((X-CX)*(X-CX)+(Y-CY)*(Y-CY)>CR2)return dith(i,j,.3)?'#0a0d13':'#06080b';
  const dx=(X-PX)/1.45,dy=Y-PY,r=Math.sqrt(dx*dx+dy*dy)||1,e=r+w1(i,j)*6+w2(i,j)*2.5,n=A[i]*B[j]+o2(i,j)*.18+o3(i,j)*.1;
  if(e<F0)return tono(REG,1.2+n,i,j);
  const k=(e-F0)/PAS,f=k%1;
  if(f<.12){const luz=(dx*LX+dy*LY)/r;return luz>0?tono(REG,3+n+luz,i,j):tono(['#2a2622','#302b26','#37312b'],1.6+n+luz,i,j)}
  return tono(REG,1.6+Math.min(1.4,k*.35)+n+(f<.3?-.4:0),i,j)});
 /* estrellas y borde del asteroide */
 for(let k=0;k<160;k++){const X=rnd()*W,Y=rnd()*H*.5;if(Math.hypot(X-CX,Y-CY)<=CR+2)continue;x.fillStyle=['#4a5464','#8a96a6','#d8e0e8'][rnd()*3|0];x.fillRect(X,Y,k%9?.5:1,k%9?.5:1)}
 x.strokeStyle='#7a6e60';x.lineWidth=1;x.beginPath();x.arc(CX,CY,CR,-Math.PI/2-.8,-Math.PI/2+.8);x.stroke();x.strokeStyle='#07080a';x.lineWidth=.6;x.beginPath();x.arc(CX,CY,CR+.8,-Math.PI/2-.8,-Math.PI/2+.8);x.stroke();
 for(let k=0;k<10;k++){const a=-Math.PI/2+(der?1:-1)*(.2+rnd()*.32),R=CR-2-rnd()*10,X=CX+Math.cos(a)*R,Y=CY+Math.sin(a)*R;if(X<0||X>W||Y<0)continue;x.drawImage(ROCKS[rnd()*3|0],X-8,Y-8)}
 /* el cinturón de Kessa al fondo, más allá del borde */
 {const sx=der?W:0;for(let k=0;k<26;k++){const t=rnd(),X=sx+(der?-1:1)*t*220,Y=4+t*40+(rnd()-.5)*20;if(Math.hypot(X-CX,Y-CY)<=CR+3)continue;const r=.6+rnd()*1.8;x.fillStyle='#3a3228';x.beginPath();x.arc(X,Y,r,0,6.283);x.fill()}}
 /* rodadas de la rampa: en espiral desde el fondo hasta un borde */
 {const pts=[];for(let t=0;t<=1;t+=.01){const a=(der?3.6:-.6)+(der?-1:1)*t*4.2,r=F0-6+t*(PAS*4.4);pts.push([PX+Math.cos(a)*r*1.45,PY+Math.sin(a)*r])}
  for(const o of[-3.2,3.2]){alfa(x,.55,()=>{x.strokeStyle='#26221e';x.lineWidth=1.6;x.beginPath();pts.forEach(([a,b],k)=>k?x.lineTo(a+o*.4,b+o):x.moveTo(a+o*.4,b+o));x.stroke()})}}
 /* la perforadora, en la esquina de abajo contraria al espacio */
 {const X=der?14:W-80,Y=H-58;x.fillStyle='#07080a';x.fillRect(X-1,Y-1,66,46);x.fillStyle='#24201c';x.fillRect(X,Y,64,8);x.fillRect(X,Y+36,64,8);for(let k=2;k<64;k+=4){x.fillStyle='#3a342e';x.fillRect(X+k,Y+1,2,6);x.fillRect(X+k,Y+37,2,6)}
  x.fillStyle='#b08a2a';x.fillRect(X+4,Y+8,56,28);x.fillStyle='#d0a84a';x.fillRect(X+4,Y+8,56,1.2);x.fillStyle='#7a5e1a';x.fillRect(X+4,Y+31,56,5);franjasE(x,X+4,Y+31,56,2,{alerta:'#d0a82a'});
  x.fillStyle='#2a3038';x.fillRect(X+8,Y+12,14,12);x.fillStyle='#7fd8ff';x.fillRect(X+10,Y+14,10,4);
  x.fillStyle='#07080a';x.fillRect(X+34,Y+2,10,40);x.fillStyle='#5a5a60';x.fillRect(X+35,Y+3,8,38);for(let k=4;k<38;k+=5){x.fillStyle='#3a3a40';x.fillRect(X+35,Y+3+k,8,.8)}
  x.fillStyle='#ff5a4a';x.fillRect(X+38,Y+3,2,2);pools.push([X+39,Y+4,16,'#ff4a3a',.5],[X+15,Y+16,40,'#e8eef8',.3])}
 /* la cinta transportadora: del borde del fondo a la tolva, en diagonal */
 {const x1=der?W-60:60,y1=H-150,x2=der?W-178:178,y2=H-198,an=Math.atan2(y2-y1,x2-x1),L=Math.hypot(x2-x1,y2-y1);x.save();x.translate(x1,y1);x.rotate(an);
  x.fillStyle='#07080a';x.fillRect(-1,-6,L+2,12);x.fillStyle='#3a3632';x.fillRect(0,-5,L,10);x.fillStyle='#1e1c1a';x.fillRect(0,-3,L,6);for(let k=4;k<L;k+=7){x.fillStyle='#55504a';x.fillRect(k,-5,1.2,10)}
  for(let k=6;k<L-4;k+=5+rnd()*5){x.fillStyle=rnd()<.3?'#c87a2a':'#6a6056';x.fillRect(k,-2+rnd()*2,2.2,2)}x.restore();
  x.fillStyle='#07080a';x.fillRect(x1-13,y1-13,26,26);x.fillStyle='#5a5048';x.fillRect(x1-12,y1-12,24,24);x.fillStyle='#2a2622';x.fillRect(x1-8,y1-8,16,16);x.fillStyle='#d0a82a';x.fillRect(x1-12,y1-12,24,1.4);for(let k=0;k<5;k++){x.fillStyle='#c87a2a';x.fillRect(x1-6+rnd()*10,y1-6+rnd()*10,2,2)}}
 /* focos en postes al borde de los bancales: luz blanca y fría */
 for(const[X,Y]of[[der?70:W-70,70],[W/2+(der?-150:150),36],[der?240:W-240,H-36]]){if(Math.hypot(X-CX,Y-CY)>CR-6)continue;x.fillStyle='#07080a';x.fillRect(X-3,Y-3,6,6);x.fillStyle='#5a5a60';x.fillRect(X-2.5,Y-2.5,5,5);x.fillStyle='#f0f6ff';x.fillRect(X-1.5,Y-1.5,3,3);pools.push([X,Y+8,90,'#e8eef8',.4])}
 /* banderines de voladura y rocas sueltas en los bancales */
 for(const[X,Y]of sitiosE(rnd,7)){if(Math.hypot(X-CX,Y-CY)>CR-10)continue;if(rnd()<.45){for(let k=0;k<3;k++){const a=X+k*7,b=Y+(k%2)*3;x.fillStyle='#2a2622';x.fillRect(a,b-6,.8,7);x.fillStyle='#e84a2a';x.beginPath();x.moveTo(a+.8,b-6);x.lineTo(a+4,b-4.6);x.lineTo(a+.8,b-3.2);x.fill()}pools.push([X+7,Y-4,12,'#ff6a3a',.3])}
  else x.drawImage(ROCKS[rnd()*4|0],X,Y)}
 grietas(x,pools,'#0e0a0c');
 light(x,W,H,pools,.55);return c}

/* ===================== espacio · sector 1, el Cinturón de Kessa ===================== */
/* A · la roca minada: un asteroide enorme en una esquina con su base minera (cúpulas, pista y torre de perforación) y la banda de rocas al fondo */
function kessaRoca(s){const rnd=rngE(s*131+17+11),[c,x]=cv2(W,H),pools=[];
 cielo(x,rnd);nube(x,W*.72+rnd()*40,H*.28+rnd()*30,W*.22,['#16120e','#1c1712','#231c16','#2a221a'],rnd);
 /* banda de rocas lejanas, cruzando al revés que la de siempre */
 for(let i=0;i<60;i++){const t=rnd(),X=W-t*W,Y=H*.1+t*H*.55+(rnd()-.5)*70,r=.8+rnd()*3.2;x.fillStyle='#14110e';x.beginPath();x.ellipse(X,Y,r,r*.8,rnd()*3,0,6.283);x.fill();x.fillStyle='#29231c';x.beginPath();x.ellipse(X-r*.25,Y-r*.25,r*.5,r*.4,0,0,6.283);x.fill()}
 /* rocas medianas sueltas */
 for(let i=0;i<5;i++){const X=rnd()*W,Y=rnd()*H*.7,r=4+rnd()*7;disco(x,X,Y,r,['#100e0c','#16130f','#1e1914','#27211a'],{lx:1,ly:-1,ruido:.25,sem:i*3})}
 /* el asteroide de la mina */
 const izq=rnd()<.5,AX=izq?50:W-50,AY=H+40,AR=190,sem=rnd()*6;
 disco(x,AX,AY,AR,['#0d0b09','#14110e','#1c1713','#251f19','#302820','#3d3328','#4a3e30'],{lx:izq?1:-1,ly:-1.2,ruido:.07,sem,extra:(X,Y)=>Math.sin(X*.09+Y*.05+sem)*Math.sin(Y*.11-X*.04)*.08});
 for(let k=0;k<9;k++){const a=-Math.PI/2+(izq?1:-1)*(rnd()*1.3)-(izq?0:0),r=AR*(.2+rnd()*.7),X=AX+Math.cos(a)*r,Y=AY+Math.sin(a)*r,R=4+rnd()*12;if(Y>H)continue;
  const o=izq?-1:1;alfa(x,.5,()=>{x.fillStyle='#0c0a08';x.beginPath();x.ellipse(X,Y,R,R*.7,0,0,6.283);x.fill()});alfa(x,.45,()=>{x.fillStyle='#3d3328';x.beginPath();x.ellipse(X+o*R*.25,Y+R*.18,R*.6,R*.42,0,0,6.283);x.fill()});x.strokeStyle='#4a3e30';x.lineWidth=.6;x.beginPath();x.ellipse(X,Y,R,R*.7,0,izq?.2:1.2,izq?2:2.9);x.stroke()}
 /* la base: cúpulas con ventanas, pista con luces y torre de perforación */
 {const bx=izq?AX+86:AX-86,by=AY-AR+66;
  lin(x,bx-22,by+2,bx+22,by+2,'#07080a',3.4);lin(x,bx-22,by+2,bx+22,by+2,'#4a4640',2.2);
  for(let k=0;k<3;k++){const X=bx+(k-1)*20*(izq?1:-1),Y=by+(k%2)*6,r=8+k*1.6;x.fillStyle='#07080a';x.beginPath();x.arc(X,Y,r+.8,Math.PI,0);x.fill();x.fillRect(X-r-.8,Y,2*r+1.6,2.4);x.fillStyle='#5a5650';x.beginPath();x.arc(X,Y,r,Math.PI,0);x.fill();x.fillStyle='#3a3630';x.fillRect(X-r,Y,2*r,1.6);x.fillStyle='#7a766e';x.beginPath();x.arc(X-r*.25,Y,r*.6,Math.PI,Math.PI*1.5);x.fill();
   for(let q=0;q<4;q++){x.fillStyle=q%2?'#ffc070':'#ffe0a0';x.fillRect(X-r*.7+q*r*.42,Y-r*.3,1,1)}pools.push([X,Y-2,14,'#ffb050',.45])}
  const px=bx+(izq?-50:50),py=by+24;x.fillStyle='#07080a';x.fillRect(px-13,py-9,26,18);x.fillStyle='#3a3630';x.fillRect(px-12,py-8,24,16);x.strokeStyle='#d0a82a';x.lineWidth=.5;x.strokeRect(px-9,py-5,18,10);
  for(const[a,b]of[[-12,-8],[12,-8],[-12,8],[12,8]]){x.fillStyle='#7fd8ff';x.fillRect(px+a-.5,py+b-.5,1,1);pools.push([px+a,py+b,8,'#7fd8ff',.5])}
  const tx=bx+(izq?36:-36),ty=by-8;lin(x,tx,ty,tx,ty-30,'#07080a',3);lin(x,tx,ty,tx,ty-30,'#4a4640',2);for(let k=0;k<30;k+=5)lin(x,tx-2,ty-k,tx+2,ty-k-4,'#3a3630',.6);x.fillStyle='#ff4a3a';x.fillRect(tx-1,ty-32,2,2);pools.push([tx,ty-31,14,'#ff4a3a',.6]);
  /* cable de carga hacia un carguero de mineral */
  const cx=tx+(izq?90:-90),cy=ty-70;alfa(x,.5,()=>lin(x,tx,ty-30,cx,cy,'#4a4640',.6));siluetaE(x,[[cx-12,cy-4],[cx+12,cy-4],[cx+15,cy],[cx+12,cy+4],[cx-12,cy+4]],'#1a1714','#4a3e30');x.fillStyle='#ffc070';x.fillRect(cx+12,cy-.5,1,1);x.fillStyle='#c87a2a';for(let k=0;k<4;k++)x.fillRect(cx-9+k*5,cy-2,3,4)}
 light(x,W,H,pools,.45);return c}
/* B · el desguace de los chatarreros: un armazón de vigas con un casco colgado de una grúa, chispas de soldadura, chatarra amarrada y la boya roja de Ojo Rojo */
function kessaDesguace(s){const rnd=rngE(s*131+17+29),[c,x]=cv2(W,H),pools=[];
 cielo(x,rnd);nube(x,W*.25+rnd()*50,H*.7,W*.24,['#18100c','#20150f','#281a12','#302016'],rnd);nube(x,W*.8,H*.25,W*.16,['#141214','#1a171a','#201c20','#262226'],rnd);
 const der=rnd()<.5,SX=der?W-130:130,SY=78;
 /* el armazón: un marco de vigas con cruces */
 const viga=(x1,y1,x2,y2)=>{lin(x,x1,y1,x2,y2,'#07080a',3);lin(x,x1,y1,x2,y2,'#3a3028',2);lin(x,x1,y1-.6,x2,y2-.6,'#5a4a3a',.5)};
 const fx=SX-95,fy=SY-58,fw=190,fh=116;viga(fx,fy,fx+fw,fy);viga(fx,fy+fh,fx+fw,fy+fh);viga(fx,fy,fx,fy+fh);viga(fx+fw,fy,fx+fw,fy+fh);for(let k=1;k<4;k++)viga(fx+k*fw/4,fy,fx+k*fw/4,fy+fh);
 alfa(x,.6,()=>{for(let k=0;k<4;k++){lin(x,fx+k*fw/4,fy,fx+(k+1)*fw/4,fy+fh,'#2e261e',1);}});
 /* el casco a medio despiezar, colgado en el centro del marco */
 siluetaE(x,[[SX-70,SY-6],[SX-40,SY-24],[SX+30,SY-22],[SX+64,SY-4],[SX+30,SY+20],[SX-10,SY+16],[SX-22,SY+26],[SX-40,SY+18]],'#1e1a16','#4a3e30');
 for(let k=0;k<6;k++){x.fillStyle='#0c0a08';x.fillRect(SX-50+k*16,SY-10+rnd()*8,8+rnd()*6,4+rnd()*6)}x.fillStyle='#3a3026';for(let k=0;k<8;k++)x.fillRect(SX-55+k*14,SY-18,.6,34);
 lin(x,SX-10,fy,SX-10,SY-22,'#4a4640',.8);lin(x,SX+20,fy,SX+20,SY-20,'#4a4640',.8);
 /* chispas de soldadura */
 for(let k=0;k<3;k++){const X=SX-50+rnd()*100,Y=SY-14+rnd()*28;x.fillStyle='#e8f4ff';x.fillRect(X-.6,Y-.6,1.2,1.2);for(let q=0;q<5;q++){x.fillStyle=q%2?'#ffd08a':'#9fd8ff';x.fillRect(X+(rnd()-.5)*8,Y+(rnd()-.5)*8,.5,.5)}pools.push([X,Y,14,'#9fd8ff',.55])}
 for(const[a,b]of[[fx,fy],[fx+fw,fy],[fx,fy+fh],[fx+fw,fy+fh]]){x.fillStyle='#ff5a3a';x.fillRect(a-1,b-1,2,2);pools.push([a,b,12,'#ff4a3a',.5])}
 /* chatarra a la deriva: planchas, contenedores y amarras */
 for(let i=0;i<16;i++){const X=rnd()*W,Y=rnd()*H;if(X>fx-10&&X<fx+fw+10&&Y<fy+fh+10)continue;const q=rnd();
  if(q<.55){const sz=4+rnd()*10,a=rnd()*6.28,pts=[];for(let k=0;k<5;k++){const r=sz*(.5+rnd()*.6),an=a+k*1.25;pts.push([X+Math.cos(an)*r,Y+Math.sin(an)*r*.7])}siluetaE(x,pts,['#1a1612','#1e1814','#16161a'][rnd()*3|0],'#3e3226')}
  else{const w=8+rnd()*6;x.save();x.translate(X,Y);x.rotate(rnd()*3);x.fillStyle='#07080a';x.fillRect(-w/2-.5,-3.5,w+1,7);x.fillStyle=['#3a2420','#2e3430','#3a3424'][rnd()*3|0];x.fillRect(-w/2,-3,w,6);x.fillStyle='#00000040';for(let k=2;k<w;k+=2.4)x.fillRect(-w/2+k,-3,.5,6);x.restore()}
  if(rnd()<.3)alfa(x,.4,()=>lin(x,X,Y,SX+(rnd()-.5)*fw,fy+fh,'#4a4036',.5))}
 /* la boya de Ojo Rojo: un ojo rojo que marca el territorio de la banda */
 {const X=der?70+rnd()*60:W-70-rnd()*60,Y=H-60-rnd()*40;x.fillStyle='#07080a';x.beginPath();x.arc(X,Y,7,0,6.283);x.fill();x.fillStyle='#2a2220';x.beginPath();x.arc(X,Y,6,0,6.283);x.fill();
  x.fillStyle='#c8b890';x.beginPath();x.ellipse(X,Y,4.4,2.6,0,0,6.283);x.fill();x.fillStyle='#ff3a2a';x.beginPath();x.arc(X,Y,1.8,0,6.283);x.fill();x.fillStyle='#1a0a0a';x.fillRect(X-.4,Y-.4,.8,.8);
  for(const a of[0,2.1,4.2])lin(x,X+Math.cos(a)*6,Y+Math.sin(a)*6,X+Math.cos(a)*10,Y+Math.sin(a)*10,'#3a3028',1.2);pools.push([X,Y,28,'#ff3a2a',.5])}
 /* polvo y rocas del cinturón, escasos */
 for(let i=0;i<24;i++){const X=rnd()*W,Y=rnd()*H,r=.8+rnd()*2.4;x.fillStyle='#16130f';x.beginPath();x.arc(X,Y,r,0,6.283);x.fill();x.fillStyle='#2e2820';x.fillRect(X-r*.4,Y-r*.4,r*.5,r*.5)}
 light(x,W,H,pools,.45);return c}

/* ===================== espacio · sector 2, la Nebulosa del Velo ===================== */
/* A · las cortinas iónicas: auroras colgando sobre la niebla y esquirlas de hielo flotando */
function veloCortinas(s){const rnd=rngE(s*131+34+11),[c,x]=cv2(W,H),pools=[];
 cielo(x,rnd,'#0a0e16','#06080d');nube(x,W*.3,H*.78,W*.26,['#0e1620','#121c28','#162230','#1a2838'],rnd);
 for(let k=0;k<3;k++){const Y0=60+k*58+rnd()*20,A=14+rnd()*14,f=.008+rnd()*.008,ph=rnd()*6,Hc=70+rnd()*40,f2=.07+rnd()*.05,ph2=rnd()*6,x0=rnd()*W*.3,x1=W-rnd()*W*.3;
  const COL=[[92,225,255],[106,138,255],[176,123,255]][(k+(s|0))%3],rgba=a=>`rgba(${COL[0]},${COL[1]},${COL[2]},${a})`;
  for(let X=x0;X<x1;X+=1.5){const yb=Y0+Math.sin(X*f+ph)*A+Math.sin(X*f*2.7+ph)*A*.3,ed=Math.max(0,Math.min(1,(X-x0)/60,(x1-X)/60)),st=.5+.3*Math.sin(X*f2+ph2)+.2*Math.sin(X*.031+ph),
    ray=.55+.25*Math.sin(X*.7+ph2)+.2*Math.sin(X*1.9+ph),h=Hc*(.45+.55*st)*(.8+.2*ray),a=.33*ed*st*(.7+.3*ray);
   const g=x.createLinearGradient(0,yb-h,0,yb);g.addColorStop(0,rgba(0));g.addColorStop(.75,rgba(a*.6));g.addColorStop(1,rgba(a));x.fillStyle=g;x.fillRect(X,yb-h,1.52,h);x.fillStyle=rgba(Math.min(.6,a*1.8));x.fillRect(X,yb-.5,1.52,1.2)}
  for(let q=0;q<4;q++){const X=x0+rnd()*(x1-x0);pools.push([X,Y0+Math.sin(X*f+ph)*A,26,['#5ce1ff','#6a8aff','#b07bff'][(k+(s|0))%3],.1])}}
 /* esquirlas de hielo */
 for(let i=0;i<30;i++){const X=rnd()*W,Y=rnd()*H,r=1+rnd()*(i<6?6:2.4),a=rnd()*3;x.save();x.translate(X,Y);x.rotate(a);x.fillStyle='#07080a';x.beginPath();x.moveTo(0,-r*1.6-.6);x.lineTo(r*.7+.6,0);x.lineTo(0,r*1.6+.6);x.lineTo(-r*.7-.6,0);x.fill();
  x.fillStyle='#4a7aa8';x.beginPath();x.moveTo(0,-r*1.6);x.lineTo(r*.7,0);x.lineTo(0,r*1.6);x.lineTo(-r*.7,0);x.fill();x.fillStyle='#9ac8e8';x.beginPath();x.moveTo(0,-r*1.6);x.lineTo(-r*.7,0);x.lineTo(0,0);x.fill();x.restore();if(r>3)pools.push([X,Y,r*4,'#9ac8e8',.3])}
 for(let i=0;i<12;i++){const X=rnd()*W,Y=rnd()*H;x.fillStyle='#e8f6ff';x.fillRect(X,Y,.8,.8);pools.push([X,Y,8,'#5ce1ff',.4])}
 light(x,W,H,pools,.45);return c}
/* B · el planeta anidado: el borde de un planeta helado abajo, con las venas rojas del nido de la Reina, y un anillo de hielo cruzando */
function veloPlaneta(s){const rnd=rngE(s*131+34+29),[c,x]=cv2(W,H),pools=[];
 cielo(x,rnd,'#0a0e16','#06080d');nube(x,W*.25,H*.3,W*.2,['#16122a','#1c1634','#221a3e','#281e48'],rnd);
 const PX=W*(.4+rnd()*.2),PY=H+300,PR=400;
 /* el anillo de hielo: por detrás del planeta (la mitad de arriba) */
 const rot=-.12+rnd()*.24,RX=640,RY=440;
 const anillo=(delante)=>{for(let k=0;k<3200;k++){const a=rnd()*6.283,ba=rnd()<.6?0:22,sp=ba+(rnd()-.5)*(rnd()<.8?12:20),u=Math.cos(a)*(RX+sp),v=Math.sin(a)*(RY+sp*.7),X=PX+u*Math.cos(rot)-v*Math.sin(rot),Y=PY+u*Math.sin(rot)+v*Math.cos(rot);
  if((Math.sin(a)>0)!==delante)continue;if(X<0||X>W||Y<0||Y>H)continue;if(!delante&&Math.hypot(X-PX,Y-PY)<PR)continue;
  const q=rnd();x.fillStyle=q<.14?'#9ac8e8':q<.55?'#4a7aa8':'#2a4a6a';x.fillRect(X,Y,q<.05?1:.6,q<.05?1:.6)}};
 anillo(false);
 const VN=[];{const nx=PX+(rnd()-.5)*160,ny=PY-PR+30+rnd()*14;VN.push([nx,ny])}
 disco(x,PX,PY,PR,['#101820','#16202c','#1c2a38','#243444','#2c3e50','#364a5c'],{lx:-.6,ly:-1,extra:(X,Y,dx,dy,d,r)=>(d>r-5?.25:0)+Math.sin(X*.05+Y*.21)*Math.sin(X*.13-Y*.07)*.1+(Math.sin(X*.4+Y*.9)>.93?.15:0)});
 /* venas rojas que salen del nido, dentro del disco */
 x.save();x.beginPath();x.arc(PX,PY,PR-1,0,6.283);x.clip();
 const[nx,ny]=VN[0];
 for(let k=0;k<9;k++){let X=nx,Y=ny,a=-Math.PI+.2+k*(Math.PI-.4)/8+(rnd()-.5)*.3,w=2;const pts=[[X,Y]];for(let q=0;q<14;q++){a+=(rnd()-.5)*.7;X+=Math.cos(a)*9;Y+=Math.abs(Math.sin(a))*4+2;pts.push([X,Y])}
  for(const[col,lw]of[['#2a1214',1.8],['#5a1c16',.9],['#a83a26',.35]]){x.strokeStyle=col;x.lineWidth=lw;x.beginPath();pts.forEach(([a2,b],q)=>q?x.lineTo(a2,b):x.moveTo(a2,b));x.stroke()}
  if(rnd()<.5)pools.push([pts[6][0],pts[6][1],14,'#e86a3a',.25])}
 x.fillStyle='#07080a';x.beginPath();x.ellipse(nx,ny+3,18,7,0,0,6.283);x.fill();x.fillStyle='#4a1410';x.beginPath();x.ellipse(nx,ny+3,16,6,0,0,6.283);x.fill();x.fillStyle='#1a0808';x.beginPath();x.ellipse(nx,ny+4,10,3.4,0,0,6.283);x.fill();
 for(const k of[-4,-1.5,1.5,4]){x.fillStyle='#5cff9a';x.fillRect(nx+k*1.6-.4,ny+3.4,.8,.8)}x.restore();pools.push([nx,ny+3,40,'#e86a3a',.45],[nx,ny+4,12,'#5cff9a',.3]);
 /* el brillo frío de la atmósfera */
 alfa(x,.35,()=>{x.strokeStyle='#6a9ac8';x.lineWidth=1;x.beginPath();x.arc(PX,PY,PR+1.5,Math.PI*1.15,Math.PI*1.85);x.stroke()});
 anillo(true);
 /* lunas de hielo pequeñas, presas del anillo */
 for(let k=0;k<2;k++){const X=60+rnd()*(W-120),Y=40+rnd()*120,r=4+rnd()*6;disco(x,X,Y,r,['#16202c','#22303e','#344a5c','#4a6478'],{lx:-.6,ly:-1,ruido:.15,sem:k*5})}
 /* crías del enjambre dando vueltas: puntitos rojos sobre el planeta */
 for(let k=0;k<7;k++){const a=rnd()*6.28,r=30+rnd()*50,X=nx+Math.cos(a)*r*1.8,Y=ny-20+Math.sin(a)*r*.5;x.fillStyle='#e86a3a';x.fillRect(X,Y,1,.8);x.fillStyle='#5cff9a';x.fillRect(X+.6,Y,.4,.4)}
  light(x,W,H,pools,.45);return c}

/* ===================== espacio · sector 3, la Frontera de la Armada ===================== */
function baliza(x,X,Y,pools,on=true){x.fillStyle='#07080a';x.beginPath();for(let k=0;k<6;k++){const a=k*1.047;x.lineTo(X+Math.cos(a)*7.4,Y+Math.sin(a)*7.4)}x.fill();x.fillStyle='#2e3642';x.beginPath();for(let k=0;k<6;k++){const a=k*1.047;x.lineTo(X+Math.cos(a)*6.6,Y+Math.sin(a)*5)}x.fill();
 x.fillStyle='#424d5c';x.beginPath();for(let k=3;k<6;k++){const a=k*1.047;x.lineTo(X+Math.cos(a)*6.6,Y+Math.sin(a)*5)}x.lineTo(X,Y);x.fill();x.fillStyle=ORO;x.fillRect(X-6.6,Y-.5,13.2,1);lin(x,X,Y-6.6,X,Y-13,'#5f6c7c',.6);
 x.fillStyle=on?'#ff4a3a':'#5a1a14';x.fillRect(X-1,Y-1,2,2);if(on)pools.push([X,Y,18,'#ff3a2a',.45])}
/* A · la muralla de balizas: una hilera de balizas rojas unidas por un hilo de luz, minas detrás y una estación pequeña al fondo */
function fronteraBalizas(s){const rnd=rngE(s*131+51+11),[c,x]=cv2(W,H),pools=[];
 cielo(x,rnd,'#0a0d13','#06080b');nube(x,W*.3,H*.7,W*.24,['#0e141e','#121c2a','#182636','#1e3042'],rnd);nube(x,W*.8,H*.25,W*.16,['#141a22','#1a222c','#222c38','#2a3644'],rnd);
 const y0=60+rnd()*40,y1=110+rnd()*50,P=[];for(let k=0;k<8;k++){const t=k/7;P.push([-10+t*(W+20),y0+(y1-y0)*t+Math.sin(t*6+s)*6])}
 /* el hilo de luz entre balizas */
 alfa(x,.4,()=>{x.strokeStyle='#ff4a3a';x.lineWidth=.6;x.setLineDash([3,2]);x.beginPath();P.forEach(([a,b],k)=>k?x.lineTo(a,b):x.moveTo(a,b));x.stroke();x.setLineDash([])});
 alfa(x,.1,()=>{x.strokeStyle='#ff4a3a';x.lineWidth=5;x.beginPath();P.forEach(([a,b],k)=>k?x.lineTo(a,b):x.moveTo(a,b));x.stroke()});
 /* minas al otro lado de la raya */
 for(let k=0;k<22;k++){const t=rnd(),X=t*W,Y=y0+(y1-y0)*t-14-rnd()*50;if(Y<6)continue;x.fillStyle='#07080a';x.beginPath();x.arc(X,Y,2.6,0,6.283);x.fill();x.fillStyle='#3a424e';x.beginPath();x.arc(X,Y,2,0,6.283);x.fill();
  x.fillStyle='#56606e';for(let q=0;q<4;q++){const a=q*1.57+.78;x.fillRect(X+Math.cos(a)*3-.4,Y+Math.sin(a)*3-.4,.8,.8)}if(rnd()<.4){x.fillStyle='#ff4a3a';x.fillRect(X-.4,Y-.4,.8,.8);pools.push([X,Y,6,'#ff3a2a',.4])}}
 P.forEach(([a,b],k)=>baliza(x,a,b,pools,k%3!==2||rnd()<.5));
 /* la estación de la Armada, pequeña y lejana, con luces de oro */
 {const X=rnd()<.5?W*.8:W*.2,Y=Math.max(26,y0-34);x.fillStyle='#07080a';x.fillRect(X-27,Y-3.5,54,7);x.fillRect(X-3.5,Y-21,7,42);x.fillStyle='#1a2028';x.fillRect(X-26,Y-3,52,6);x.fillRect(X-3,Y-20,6,40);
  x.fillStyle='#222a34';x.beginPath();x.arc(X,Y,7,0,6.283);x.fill();x.fillStyle='#2e3642';x.fillRect(X-26,Y-3,52,.8);x.fillStyle=ORO2;x.fillRect(X-26,Y+1.6,52,.6);
  for(const[a,b]of[[-25,0],[25,0],[0,-19],[0,19]]){x.fillStyle='#ff4a3a';x.fillRect(X+a-.5,Y+b-.5,1,1);pools.push([X+a,Y+b,6,'#ff3a2a',.4])}
  for(let k=-20;k<=20;k+=4){if(Math.abs(k)<8)continue;x.fillStyle=ORO3;x.fillRect(X+k-.3,Y-.8,.6,.6)}pools.push([X,Y,16,ORO,.35])}
 /* una corbeta de patrulla a lo lejos, por debajo de la raya */
 {const X=W*(.2+rnd()*.6),Y=y1+80+rnd()*60;siluetaE(x,[[X-16,Y-4],[X+12,Y-3],[X+20,Y],[X+12,Y+3],[X-16,Y+4],[X-12,Y]],'#141c26','#2a3644');x.fillStyle=ORO;x.fillRect(X-8,Y-.4,14,.8);x.fillStyle=AZL;x.fillRect(X-17,Y-1,1,2);pools.push([X-17,Y,12,AZL,.5])}
 /* planeta selvático pequeño, en una esquina de abajo */
 {const der=rnd()<.5,PR=44+rnd()*16;disco(x,der?W-30:30,H-24,PR,['#141e18','#18241c','#1e2c22','#243428'],{lx:der?-1:1,ly:-1})}
 light(x,W,H,pools,.45);return c}
/* B · bajo la fortaleza: el costado de una estación de la Armada en un borde, con muelles, corbetas amarradas y focos; el planeta selvático vigilado al otro lado */
function fronteraFortaleza(s){const rnd=rngE(s*131+51+29),[c,x]=cv2(W,H),pools=[];
 cielo(x,rnd,'#0a0d13','#06080b');nube(x,W*.62,H*.55,W*.26,['#0e141e','#121c2a','#182636','#1e3042'],rnd);
 const izq=rnd()<.5,M=v=>izq?v:W-v,F=(a)=>a.map(([u,v])=>[M(u),v]);
 /* planeta selvático arriba, al lado contrario, con satélites de vigilancia */
 const PX=M(W-40),PY=40,PR=70;disco(x,PX,PY,PR,['#121a14','#16201a','#1c2a20','#223226','#283a2c'],{lx:izq?-1:1,ly:1,extra:(X,Y)=>Math.sin(X*.15+Y*.1)*Math.sin(Y*.2)*.12});
 for(let k=0;k<3;k++){const a=(izq?2.2:.9)+k*.5,r=PR+18+k*12,X=PX+Math.cos(a)*r*(izq?1:1),Y=PY+Math.sin(a)*r;if(Y<4)continue;x.fillStyle='#3a6a9a';x.fillRect(X-5,Y-1,3,2);x.fillRect(X+2,Y-1,3,2);x.fillStyle='#5f6c7c';x.fillRect(X-2,Y-1.5,4,3);x.fillStyle=ORO;x.fillRect(X-2,Y+.8,4,.6);x.fillStyle='#ff4d4d';x.fillRect(X-.4,Y-2.2,.8,.8);pools.push([X,Y,12,'#ff4d4d',.4])}
 /* focos de la estación barriendo el espacio */
 for(const[a,b]of[[.16,.25],[-.26,-.18]])alfa(x,.035,()=>{x.fillStyle='#9fd8ff';x.beginPath();x.moveTo(M(96),H*.5);const A=izq?a:Math.PI-b,B=izq?b:Math.PI-a;x.arc(M(96),H*.5,520,A,B);x.fill()});
 /* el casco de la estación: un costado escalonado que cierra un borde, con dos muelles */
 const casco=F([[-4,-4],[70,-4],[70,40],[92,52],[92,130],[110,140],[110,220],[92,230],[92,308],[70,320],[70,H+4],[-4,H+4]]);pol(x,casco,'#07080a');
 const casco2=F([[-4,-4],[68,-4],[68,41],[90,53],[90,131],[108,141],[108,219],[90,229],[90,307],[68,319],[68,H+4],[-4,H+4]]);pol(x,casco2,'#1a2028');
 pol(x,F([[-4,-4],[58,-4],[58,46],[80,58],[80,136],[98,146],[98,214],[80,224],[80,302],[58,314],[58,H+4],[-4,H+4]]),'#222a34');
 for(let Y=14;Y<H;Y+=22){x.fillStyle='#14181e';x.fillRect(M(izq?0:58),Y,58,.6)}
 /* franjas de oro y el escudo del Almirante */
 x.fillStyle=ORO2;x.fillRect(M(izq?88:92),56,4,74);x.fillRect(M(izq?88:92),230,4,74);alfa(x,.9,()=>emblema(x,M(52),H*.5,3.2,ORO,'#2a3444'));
 /* filas de ventanas encendidas */
 for(let Y=20;Y<H-10;Y+=9)for(let u=10;u<56;u+=6){if(rnd()<.45)continue;x.fillStyle=rnd()<.25?ORO3:'#9fc8e8';x.fillRect(M(u),Y,1.2,.8)}
 for(let k=0;k<6;k++)pools.push([M(30+rnd()*40),20+rnd()*(H-40),30,rnd()<.5?ORO:AZL,.22]);
 /* dos muelles con corbetas amarradas */
 for(const my of[92,268]){const L=110+rnd()*40;x.fillStyle='#07080a';x.fillRect(M(izq?90:90+L),my-4,L,8);x.fillStyle='#2a3240';x.fillRect(M(izq?90:90+L),my-3,L,6);x.fillStyle='#3a4452';x.fillRect(M(izq?90:90+L),my-3,L,1);
  for(let k=10;k<L;k+=16){x.fillStyle=AZL;x.fillRect(M(90+k),my-.5,1,1);pools.push([M(90+k),my,8,AZL,.4])}
  for(const side of[-1,1]){if(rnd()<.25)continue;const cx=M(90+L*.55),cy=my+side*14,d=izq?1:-1;siluetaE(x,[[cx-18*d,cy-5],[cx+14*d,cy-4],[cx+24*d,cy],[cx+14*d,cy+4],[cx-18*d,cy+5],[cx-14*d,cy]],'#1c2430','#3a4656');
   x.fillStyle=ORO;x.fillRect(Math.min(cx-8*d,cx+12*d),cy-.4,20,.8);x.fillStyle=AZL;x.fillRect(cx-19*d-.5,cy-1,1,2);pools.push([cx-19*d,cy,10,AZL,.45])}
  x.fillStyle='#ff4a3a';x.fillRect(M(90+L)-1,my-1,2,2);pools.push([M(90+L),my,14,'#ff3a2a',.5])}
 /* luces de posición en las esquinas del casco */
 for(const[u,v]of[[92,52],[110,140],[110,220],[92,308]]){x.fillStyle='#ff4a3a';x.fillRect(M(u)-.6,v-.6,1.2,1.2);pools.push([M(u),v,10,'#ff3a2a',.45])}
 light(x,W,H,pools,.45);return c}

/* ---------- registro ---------- */
ESCENARIOS.push(
 {camp:'ojorojo',tipo:'abordaje',id:'corbeta',n:'Nave de la Armada (corbeta)',
  rol:'Dónde saldría: abordajes a corbetas de la Armada (las patrullas y la Frontera, sectores 2 y 3). Hoy la Armada solo se combate en el espacio; la referencia es el convoy blindado, el interior que usan hoy los abordajes del sector 3.',
  actual:s=>escenaCubierta('mercante_f',null,s),
  alts:{a:{n:'La cubierta de revista',d:'Todo en orden: una alfombra azul marino con ribete de oro cruza de puerta a puerta y lleva al escudo de la Armada pintado en el centro. Armeros en las paredes, taquillas, mesa de cartas y estandartes grises y oro.',f:corbetaRevista},
        b:{n:'La santabárbara en alerta',d:'El polvorín de la corbeta con la alarma puesta: suelo de rejilla con tuberías debajo, una pasarela de chapa en anillo, torpedos en sus cunas, proyectiles de pie y balizas rojas girando en las esquinas.',f:santabarbara}}},
 {camp:'ojorojo',tipo:'tierra',id:'mina',n:'Mina en un asteroide',
  rol:'Dónde sale: desembarcos del sector 1, el Cinturón de Kessa. Hoy usan el planeta rojo de siempre.',
  actual:s=>escenaPlaneta('rojo',false,s),
  alts:{a:{n:'La galería',d:'Dentro de la roca: suelo picado, paredes de cueva, vías de vagonetas con mineral, puntales de madera con farolillos y vetas ámbar brillando en la pared.',f:minaGaleria},
        b:{n:'La cantera a cielo abierto',d:'Un tajo en la superficie: bancales en anillo que bajan a un fondo llano, la perforadora, la cinta con mineral y focos blancos. En una esquina se acaba el asteroide y se ve el espacio.',f:minaCantera}}},
 {camp:'ojorojo',tipo:'espacio',id:'esp1',n:'Sector 1 · Cinturón de Kessa',
  rol:'Dónde sale: combates de naves del sector 1 (pecios y emboscadas). Hoy: nebulosas, una banda de rocas lejanas y un planeta rojo.',
  actual:s=>escenaEspacio(1,'emboscada',s),
  alts:{a:{n:'La roca minada',d:'Un asteroide enorme asoma por una esquina con su base minera: cúpulas con ventanas, una pista con luces, la torre de perforación y un carguero de mineral amarrado a un cable.',f:kessaRoca},
        b:{n:'El desguace de los chatarreros',d:'Un armazón de vigas con un casco a medio despiezar, chispas de soldadura, chatarra a la deriva y la boya roja con el ojo de la banda de Ojo Rojo.',f:kessaDesguace}}},
 {camp:'ojorojo',tipo:'espacio',id:'esp2',n:'Sector 2 · Nebulosa del Velo',
  rol:'Dónde sale: combates de naves del sector 2 (pecios, emboscadas y patrullas). Hoy: nebulosas violeta y verde azulado y un planeta azul.',
  actual:s=>escenaEspacio(2,'emboscada',s),
  alts:{a:{n:'Las cortinas iónicas',d:'Auroras de luz cian, azul y violeta colgando sobre la niebla, y esquirlas de hielo flotando con destellos.',f:veloCortinas},
        b:{n:'El planeta anidado',d:'Abajo, el borde de un planeta helado con un anillo de hielo. Del cráter del nido de la Reina salen venas rojas por el hielo y brillan ojos verdes.',f:veloPlaneta}}},
 {camp:'ojorojo',tipo:'espacio',id:'esp3',n:'Sector 3 · Frontera de la Armada',
  rol:'Dónde sale: combates de naves del sector 3 (pecios, emboscadas y patrullas de la Armada). Hoy: nebulosas gris azulado, balizas azules y, con la Armada, un crucero al fondo.',
  actual:s=>escenaEspacio(3,'emboscada',s),
  alts:{a:{n:'La muralla de balizas',d:'La raya de la Frontera: una hilera de balizas rojas de la Armada unida por un hilo de luz, minas al otro lado, una estación con luces de oro a lo lejos y una corbeta de patrulla.',f:fronteraBalizas},
        b:{n:'Bajo la fortaleza',d:'El costado de una estación de la Armada cierra un borde: casco escalonado con el escudo de oro, ventanas encendidas, dos muelles con corbetas amarradas y focos. Al otro lado, el planeta selvático con sus satélites.',f:fronteraFortaleza}}}
);
})();

/* Catálogo de escenarios de combate · La ruta del Leviatán
   Abordajes (ballenera y factoría, templo de los Cantores, dentro del leviatán), tierra (lomo de un leviatán, playa de huesos)
   y una vista nueva del espacio de cada sector (estilos 4 a 7).
   Colores de la campaña (leviatan.js y herramientas/leviatan/disenos.js): balleneros en óxido y cuero (#a85a32 / #7a3e22),
   hueso LCAR1…LCAR4, ojos y sangre de leviatán azul (#7fe3ff), Cantores en violeta (#c79bff) y oro de vela (#ffe3a0). */
(()=>{
/* ---------- piezas comunes ---------- */
const NEG='#07080a',OXI='#a85a32',OXI2='#7a3e22',AZ='#7fe3ff',VIO='#c79bff',VELA='#ffe3a0';
const HU1='#c9c1aa',HU2='#b5ad95',HU3='#a89e86',HU4='#d8d0ba',HU0='#6a604e';
const el=(x,X,Y,rx,ry,col,a=0)=>{x.fillStyle=col;x.beginPath();x.ellipse(X,Y,Math.max(.1,rx),Math.max(.1,ry),a,0,6.283);x.fill()};
const re=(x,X,Y,w,h,col)=>{x.fillStyle=col;x.fillRect(X,Y,w,h)};
const ln=(x,x1,y1,x2,y2,lw,col)=>{x.strokeStyle=col;x.lineWidth=lw;x.beginPath();x.moveTo(x1,y1);x.lineTo(x2,y2);x.stroke()};
const cu=(x,x1,y1,cx,cy,x2,y2,lw,col)=>{x.strokeStyle=col;x.lineWidth=lw;x.beginPath();x.moveTo(x1,y1);x.quadraticCurveTo(cx,cy,x2,y2);x.stroke()};
const sombra=(x,X,Y,rx,ry)=>alfa(x,.35,()=>el(x,X+3,Y+4,rx,ry,'#000'));
const lejosGrietas=([X,Y])=>CRACKS.every(([a,b])=>Math.hypot(X-a,Y-b)>34);
const libreCentro=(X,Y,m=0)=>Math.hypot(X-W/2,Y-H/2)>95+m;
/* suelo de ruido con trama, como el de los planetas del juego (RP: 5 tonos de oscuro a claro) */
/* (el ruido se calcula una vez por pixel lógico y la trama, por pixel real: así es varias veces más rápido) */
function ruido(x,RP,rnd,f=1){const s0=rnd()*10,r=x.canvas._r||1,BW=W*r,BH=H*r,im=x.createImageData(BW,BH),d=im.data,C=RP.map(hex),V=new Float32Array(W*H);
 for(let b=0;b<H;b++)for(let a=0;a<W;a++){const n=Math.sin(a*.035*f+s0)*Math.cos(b*.05*f)+Math.sin((a+b)*.014*f+s0)*.8+Math.sin(a*.2+b*.12)*.22+Math.sin(a*.8+b*.33)*Math.sin(b*.7-a*.3)*.1;V[b*W+a]=(n+2)/4*4}
 for(let j=0;j<BH;j++){const fila=((j/r)|0)*W;for(let i=0;i<BW;i++){const v=V[fila+((i/r)|0)];let k=v|0;if(dith(i,j,v-k))k++;const c=C[k<0?0:k>4?4:k],o=(j*BW+i)*4;d[o]=c[0];d[o+1]=c[1];d[o+2]=c[2];d[o+3]=255}}
 x.putImageData(im,0,0)}
/* fondo de espacio como el del juego (degradado, dos nebulosas tenues y estrellas) */
/* la misma nebulosa que nebulaE del juego, pero calculando la forma una vez por pixel lógico (la trama sigue siendo por pixel real) */
function nebula(x,NX,NY,NR,ramp,rnd){const s=rnd()*10,w=Math.ceil(NR*2)+2,M=new Float32Array(w*w).fill(-9),X0=Math.floor(NX-NR),Y0=Math.floor(NY-NR);
 pixR(x,NX-NR,NY-NR,NR*2,NR*2,(X,Y,I,J)=>{const a=X|0,b=Y|0,q=(b-Y0)*w+(a-X0);let d=M[q];if(d===-9){const i=a+.5-NX,j=b+.5-NY,n=Math.sin(i*.06+j*.035+s)*.15+Math.sin(i*.022-j*.08+s)*.15+Math.sin(i*.18+j*.15)*.04+Math.sin(i*.5-j*.37)*Math.sin(j*.55+i*.2)*.03;d=M[q]=Math.hypot(i,j*1.3)/NR+n}
  if(d>=1)return null;const v=(1-d)*ramp.length;let k=v|0;if(dith(I>>1,J>>1,v-k))k++;return k>0?ramp[Math.min(ramp.length-1,k-1)]:null})}
function fondoEsp(x,rnd,neb,n1=[W*.24,H*.3],n2=[W*.7,H*.66],estrellas=700){{const r=x.canvas._r||1,BW=W*r,BH=H*r,im=x.createImageData(BW,BH),d=im.data;for(let j=0;j<BH;j++){const v=(j+.5)/BH*.8;for(let i=0;i<BW;i++){const o=(j*BW+i)*4,cl=dith(i>>1,j>>1,v);d[o]=cl?10:6;d[o+1]=cl?13:8;d[o+2]=cl?19:11;d[o+3]=255}}x.putImageData(im,0,0)}
 nebula(x,n1[0]+rnd()*60,n1[1]+rnd()*40,W*.2,neb[0],rnd);nebula(x,n2[0]-rnd()*60,n2[1],W*.24,neb[1],rnd);
 for(let i=0;i<estrellas;i++){const X=rnd()*W,Y=rnd()*H;x.fillStyle=['#2a3040','#4a5464','#8a96a6','#d8e0e8','#e8d0a0'][rnd()*5|0];x.fillRect((X*2|0)/2,(Y*2|0)/2,i%11===0?1:.5,i%11===0?1:.5)}}
const NEB={4:[['#0a141c','#0e1c26','#132632','#18303e'],['#0c1a22','#10222c','#152c38','#1a3644']],5:[['#1a1224','#221830','#2c1f3e','#36264c'],['#1c1a12','#262214','#302a18','#3a321c']],
 6:[['#08121e','#0c1a2a','#102236','#142a42'],['#0a1620','#0e1e2c','#122838','#163244']],7:[['#0e0e12','#141418','#1a1a20','#202028'],['#121210','#181816','#1e1e1a','#24241e']]};
/* hueso curvo y grueso (costilla, colmillo): trazo con contorno, cuerpo y brillo */
function hueso(x,x1,y1,cx,cy,x2,y2,g){cu(x,x1,y1,cx,cy,x2,y2,g+1.6,NEG);cu(x,x1,y1,cx,cy,x2,y2,g,HU3);cu(x,x1-g*.15,y1-g*.15,cx-g*.15,cy-g*.15,x2-g*.15,y2-g*.15,g*.55,HU1);
 cu(x,x1-g*.3,y1-g*.3,cx-g*.3,cy-g*.3,x2-g*.3,y2-g*.3,Math.max(.5,g*.15),HU4)}
/* colmillo que se afila: varios tramos cada vez más finos */
function colmillo(x,x1,y1,cx,cy,x2,y2,g){const P=t=>[(1-t)*(1-t)*x1+2*(1-t)*t*cx+t*t*x2,(1-t)*(1-t)*y1+2*(1-t)*t*cy+t*t*y2];x.lineCap='round';
 for(const[c,k,o,n]of[[NEG,1,0,8],[HU3,.8,0,8],[HU1,.45,.12,7],[HU4,.14,.2,6]]){for(let i=0;i<n;i++){const[a,b]=P(i/8),[d,e]=P((i+1)/8),gg=Math.max(.5,g*(1-i/9)*k+(c===NEG?1.4:0));x.strokeStyle=c;x.lineWidth=gg;x.beginPath();x.moveTo(a-o*g,b-o*g);x.lineTo(d-o*g,e-o*g);x.stroke()}}x.lineCap='butt'}
/* cristal azul de leviatán (racimo que crece hacia arriba, como en el escenario «hueso») */
function cristales(x,X,Y,rnd,n,pools,c1='#3a98c0',c2='#a8f0ff',g=1){for(let k=0;k<n;k++){const a=X+(k-(n-1)/2)*5*g+(rnd()-.5)*2,h=(5+rnd()*9)*g,w=2*g;
 siluetaE(x,[[a-w-.6,Y+.6],[a,Y-h-.8],[a+w+.6,Y+.6]],NEG);siluetaE(x,[[a-w,Y],[a,Y-h],[a+w,Y]],c1,c2);siluetaE(x,[[a,Y],[a,Y-h],[a+w,Y]],'#2a7aa0');alfa(x,.6,()=>re(x,a-w*.5,Y-h*.7,.5,h*.5,'#e8fbff'))}
 if(pools)pools.push([X,Y-4*g,26*g,AZ,.4])}
/* pared de carne: misma banda de pared (WTE), con pliegues y un borde de cartílago */
function paredCarne(x,rnd,RP){const M=new Float32Array(W*H).fill(-9),f=(X,Y,I,J)=>{const a=X|0,b=Y|0,q=b*W+a;let v=M[q];if(v===-9){const n=Math.sin(a*.3+b*.05)*.5+Math.sin(b*.4-a*.07)*.4+Math.sin(a*.9+b*.7)*.2;v=M[q]=(n+1.1)/2.2*3}let k=v|0;if(dith(I,J,v-k))k++;return RP[Math.max(0,Math.min(3,k))]};
 pixR(x,0,0,W,WTE,f);pixR(x,0,H-WTE,W,WTE,f);pixR(x,0,WTE,WTE,H-2*WTE,f);pixR(x,W-WTE,WTE,WTE,H-2*WTE,f);
 alfa(x,.55,()=>{for(let X=4;X<W;X+=8+rnd()*7){cu(x,X,1,X+3,WTE/2,X+1,WTE-1,1,'#0c0408');cu(x,X,H-1,X+3,H-WTE/2,X+1,H-WTE+1,1,'#0c0408')}
  for(let Y=WTE;Y<H-WTE;Y+=8+rnd()*7){cu(x,1,Y,WTE/2,Y+3,WTE-1,Y+1,1,'#0c0408');cu(x,W-1,Y,W-WTE/2,Y+3,W-WTE+1,Y+1,1,'#0c0408')}});
 x.strokeStyle=NEG;x.lineWidth=2;x.strokeRect(WTE-1,WTE-1,W-2*WTE+2,H-2*WTE+2);x.strokeStyle=RP[3];x.lineWidth=.8;x.strokeRect(WTE-1.4,WTE-1.4,W-2*WTE+2.8,H-2*WTE+2.8)}
/* glifo del leviatán de los Cantores: cuerpo, cola y un ojo */
function glifoLev(x,X,Y,s,col,a=1){alfa(x,a,()=>{x.strokeStyle=col;x.fillStyle=col;x.lineWidth=Math.max(.5,s*.12);x.lineJoin='round';x.beginPath();
 x.moveTo(X+s,Y+s*.1);x.quadraticCurveTo(X+s,Y-s*.45,X,Y-s*.4);x.quadraticCurveTo(X-s*.7,Y-s*.35,X-s*1.05,Y-s*.05);x.lineTo(X-s*1.4,Y-s*.42);
 x.moveTo(X-s*1.05,Y-s*.05);x.lineTo(X-s*1.5,Y+s*.02);x.moveTo(X+s,Y+s*.1);x.quadraticCurveTo(X+s*.6,Y+s*.38,X,Y+s*.3);x.quadraticCurveTo(X-s*.7,Y+s*.2,X-s*1.05,Y-s*.05);
 x.moveTo(X+s*.15,Y+s*.3);x.lineTo(X-s*.2,Y+s*.62);x.stroke();x.fillRect(X+s*.6,Y-s*.12,s*.13,s*.13);
 for(const r of[.28,.5]){x.beginPath();x.arc(X+s*1.15,Y-s*.1,s*r,-.9,.9);x.stroke()}x.lineJoin='miter'})}

/* =====================================================================================
   ABORDAJE · BALLENERA Y FACTORÍA
   ===================================================================================== */
const PB={s:['#3a3028','#362c25','#322821'],junta:'#1a130e',brillo:'#4e4134',rem:'#6a5a48',pared:'#211a15',pared2:'#2c231c',tubo:'#5a4636',luz:'#ffcf8a',alerta:OXI,acento:AZ,caja:['#6a4a30','#5a4a36','#4a3a2a'],mancha:'#140f0c'};
const PF={s:['#33302e','#2f2c2a','#2b2826'],junta:'#161311',brillo:'#46413c',rem:'#625a52',pared:'#1c1816',pared2:'#28221e',tubo:'#5a4232',luz:'#ffb878',alerta:OXI,acento:'#ffa040',caja:['#5a3a26','#4a3e30','#3e3a34'],mancha:'#110e0c',oxido:'#7a4a2e',parche:['#3e3632','#38302c','#40342a']};
/* cubierta de tablones con juntas de brea, vetas y clavos */
function tablas(x,rnd,cols,junta,veta){for(let j=WTE;j<H-WTE;j+=10){let i=WTE-rnd()*70;while(i<W-WTE){const L=46+rnd()*90;re(x,i,j,L,10,cols[rnd()*cols.length|0]);
 alfa(x,.45,()=>{x.fillStyle=veta;for(let k=0;k<3;k++)x.fillRect(i+rnd()*L*.6,j+1.5+rnd()*7,8+rnd()*L*.4,.5)});
 re(x,i,j+9.4,L,.6,junta);re(x,i+L-.6,j,.6,10,junta);re(x,i,j,L,.5,veta);x.fillStyle=junta;for(const[a,b]of[[2,2],[2,7],[L-3,2],[L-3,7]])x.fillRect(i+a,j+b,.8,.8);i+=L}}}
/* rollo de cable visto desde arriba */
function rollo(x,X,Y,r,rnd){sombra(x,X,Y,r,r*.9);el(x,X,Y,r+.7,r+.7,NEG);for(let k=r;k>1.6;k-=1.5){x.strokeStyle=(k/1.5|0)%2?'#8a6a44':'#6a5034';x.lineWidth=1.3;x.beginPath();x.arc(X,Y,k-.6,0,6.283);x.stroke()}
 el(x,X,Y,1.6,1.6,'#1a130e');const a=rnd()*6.28;cu(x,X+Math.cos(a)*r,Y+Math.sin(a)*r,X+Math.cos(a)*(r+10),Y+Math.sin(a)*(r+2),X+Math.cos(a+.6)*(r+16),Y+Math.sin(a+.6)*(r+12),1.3,'#7a5c3c')}
/* barril de grasa (la tapa, con el aro y el tapón) */
function barril(x,X,Y,r=6.5){sombra(x,X,Y,r,r);el(x,X,Y,r+.7,r+.7,NEG);el(x,X,Y,r,r,'#5a3e28');x.strokeStyle='#7a7470';x.lineWidth=.8;x.beginPath();x.arc(X,Y,r-.8,0,6.283);x.stroke();
 x.strokeStyle='#3a281a';x.lineWidth=.5;for(let k=-r+3;k<r-2;k+=2.6){x.beginPath();x.moveTo(X+k,Y-Math.sqrt(r*r-k*k)+1.6);x.lineTo(X+k,Y+Math.sqrt(r*r-k*k)-1.6);x.stroke()}
 el(x,X+r*.3,Y+r*.2,1.3,1.3,'#2a1c12');alfa(x,.18,()=>el(x,X-r*.35,Y-r*.4,r*.4,r*.25,'#fff'))}
/* gancho de despiece con su cadena */
function gancho(x,X,Y,a,s=1){x.save();x.translate(X,Y);x.rotate(a);x.scale(s,s);const camino=()=>{x.beginPath();x.moveTo(0,-9);x.lineTo(0,3);x.arc(3.6,3,3.6,Math.PI,0,true);x.lineTo(7.2,-.5)};
 x.strokeStyle=NEG;x.lineWidth=2.8;camino();x.stroke();x.strokeStyle='#8a9098';x.lineWidth=1.5;camino();x.stroke();x.strokeStyle='#c8ccd4';x.lineWidth=.5;camino();x.stroke();
 for(let k=0;k<4;k++){x.strokeStyle=NEG;x.lineWidth=1.4;x.beginPath();x.ellipse(0,-11-k*3,1,1.6,0,0,6.283);x.stroke();x.strokeStyle='#6a6e74';x.lineWidth=.6;x.stroke()}x.restore()}
/* arpón tendido: asta de madera, punta de acero con lengüetas */
function arpon(x,X,Y,L,a){const c=Math.cos(a),s=Math.sin(a),tx=X+c*L,ty=Y+s*L;ln(x,X,Y,tx,ty,2.4,NEG);ln(x,X,Y,tx,ty,1.4,'#8a7050');ln(x,X,Y-.3,tx,ty-.3,.5,'#b89a70');
 siluetaE(x,[[tx-s*2.4,ty+c*2.4],[tx+c*7,ty+s*7],[tx+s*2.4,ty-c*2.4]],'#c8ccd4',NEG);for(const k of[-1,1])ln(x,tx+c*1.5,ty+s*1.5,tx-c*1.5+k*s*3.2,ty-s*1.5-k*c*3.2,.7,'#c8ccd4');
 re(x,X+c*L*.1-1,Y+s*L*.1-1,2,2,OXI2)}
/* trozo de leviatán a medio despiezar: piel gris azulada, grasa, carne y un hueso cortado, sobre un charco de sangre azul */
function losa(x,X,Y,rnd,pools,k=1){const pts=[];for(let i=0;i<11;i++){const a=i/11*6.283,r=1+(rnd()-.5)*.28;pts.push([X+Math.cos(a)*38*k*r,Y+Math.sin(a)*21*k*r])}
 alfa(x,.5,()=>{el(x,X+10,Y+14,48*k,17*k,'#0e3440');el(x,X+30*k,Y+22*k,20*k,6*k,'#0e3440')});alfa(x,.45,()=>{el(x,X+16,Y+16,18*k,4*k,'#2a7a8a');el(x,X+42*k,Y+23*k,6*k,1.5,'#4ab8c8')});
 siluetaE(x,pts.map(([a,b])=>[a+2,b+3]),'#00000070');siluetaE(x,pts,'#2c363e',NEG);
 alfa(x,.6,()=>{for(let i=0;i<18;i++){const a=rnd()*6.28,r=.75+rnd()*.2;re(x,X+Math.cos(a)*36*k*r,Y+Math.sin(a)*19*k*r,1,1,'#3e4a54')}});
 const sc=(f,dx)=>pts.map(([a,b])=>[X+dx+(a-X)*f,Y+(b-Y)*f]);siluetaE(x,sc(.8,3),'#c8b898');siluetaE(x,sc(.62,5),'#6a3a44');
 x.strokeStyle='#8a5058';x.lineWidth=.6;for(let i=-3;i<=3;i++){x.beginPath();x.moveTo(X-14*k+5,Y+i*3.2*k);x.quadraticCurveTo(X+5,Y+i*3.2*k+2,X+20*k,Y+i*2.6*k);x.stroke()}
 el(x,X+12*k,Y-3*k,6*k,5*k,NEG);el(x,X+12*k,Y-3*k,5.2*k,4.3*k,HU1);el(x,X+12*k,Y-3*k,2.6*k,2.2*k,'#8a6a5a');pools.push([X,Y+8,44*k,AZ,.14])}
/* cabrestante: tambor con barras */
function cabrestante(x,X,Y,rnd){sombra(x,X,Y,13,12);const a0=rnd();for(let k=0;k<6;k++){const a=a0+k*1.047;ln(x,X,Y,X+Math.cos(a)*19,Y+Math.sin(a)*19,3,NEG);ln(x,X,Y,X+Math.cos(a)*18,Y+Math.sin(a)*18,1.8,'#7a5a3a')}
 el(x,X,Y,11.6,11.6,NEG);el(x,X,Y,11,11,'#4a3a2c');for(let r=10;r>5;r-=1.4){x.strokeStyle=r%2.8<1.4?'#8a6a44':'#6a5034';x.lineWidth=1.1;x.beginPath();x.arc(X,Y,r,0,6.283);x.stroke()}
 el(x,X,Y,4.6,4.6,NEG);el(x,X,Y,4,4,'#5a5450');el(x,X-1,Y-1,1.6,1.6,'#8a8480')}
/* rejilla de desagüe con un hilo de sangre azul */
function rejilla(x,X0,X1,Y){re(x,X0-.5,Y-.5,X1-X0+1,6,NEG);re(x,X0,Y,X1-X0,5,'#141618');for(let X=X0+1;X<X1;X+=2.5)re(x,X,Y,1,5,'#3e3a36');alfa(x,.5,()=>re(x,X0,Y+3,X1-X0,1.5,'#1e6a7a'))}
/* soporte de arpones contra la pared */
function soporteArpones(x,X0,X1,Y,rnd){re(x,X0-1,Y-1,X1-X0+2,11,NEG);re(x,X0,Y,X1-X0,9,'#3a2c20');re(x,X0,Y,X1-X0,.6,'#5a4836');for(let X=X0+10;X<X1-6;X+=22)re(x,X,Y,2,9,'#2a1e14');
 for(let k=0;k<3;k++){const L=(X1-X0)*(.55+rnd()*.3);arpon(x,X0+3+rnd()*(X1-X0-L-12),Y+2+k*2.6,L,0)}}
/* caldera de grasa: aro remachado, grasa hirviendo y trozos flotando */
function caldera(x,X,Y,r,rnd,pools){sombra(x,X,Y,r+2,r+1);el(x,X,Y,r+1.3,r+1.3,NEG);el(x,X,Y,r,r,'#4a3e36');el(x,X-r*.12,Y-r*.12,r*.9,r*.9,'#5a4c42');
 for(let a=0;a<6.28;a+=.36)re(x,X+Math.cos(a)*(r-2)-.6,Y+Math.sin(a)*(r-2)-.6,1.2,1.2,'#7a6a5a');el(x,X,Y,r-4.4,r-4.4,NEG);
 el(x,X,Y,r-5,r-5,'#5a4418');el(x,X+.6,Y+.6,r-7.5,r-7.5,'#6e521e');el(x,X+1.2,Y+1.2,r-11,r-11,'#8a6a28');el(x,X+1.6,Y+1.6,Math.max(1,r-15),Math.max(1,r-15),'#a07a30');
 for(let k=0;k<9;k++){const a=rnd()*6.28,d=rnd()*(r-8),bx=X+Math.cos(a)*d,by=Y+Math.sin(a)*d;x.strokeStyle='#e0b850';x.lineWidth=.5;alfa(x,.8,()=>{x.beginPath();x.arc(bx,by,.8+rnd()*1.8,0,6.283);x.stroke()})}
 for(let k=0;k<3;k++){const a=rnd()*6.28,d=rnd()*(r-9);el(x,X+Math.cos(a)*d,Y+Math.sin(a)*d,2.6,1.8,'#c8b898',rnd()*3)}
 ln(x,X+r-2,Y,X+r+8,Y+3,2.6,NEG);ln(x,X+r-2,Y,X+r+8,Y+3,1.4,'#6a6460');pools.push([X,Y,r*3.2,'#ffa040',.55],[X,Y,r,'#ffd08a',.45])}
/* horno de fundir pegado a la pared de abajo */
function horno(x,X0,X1,pools){const Y=H-WTE-22;re(x,X0-1,Y-1,X1-X0+2,23,NEG);re(x,X0,Y,X1-X0,22,'#2a2420');re(x,X0,Y,X1-X0,.6,'#4a403a');
 for(let X=X0+6;X<X1-10;X+=16){re(x,X-.5,Y+5.5,11,11,NEG);re(x,X,Y+6,10,10,'#ff7a2a');re(x,X+1.5,Y+7.5,7,5,'#ffb860');re(x,X+3,Y+9,4,2,'#fff0c0');for(let k=1;k<10;k+=3)re(x,X,Y+6+k,10,.7,'#2a1a14');pools.push([X+5,Y+11,30,'#ff8a3a',.55])}
 for(let X=X0+2;X<X1;X+=8)re(x,X,Y+2,4,1,'#6a5a50')}
/* raíl del techo con ganchos colgando (se ve desde arriba como una viga oscura) */
function railGanchos(x,X0,X1,Y,rnd){alfa(x,.35,()=>re(x,X0+4,Y+3,X1-X0,6,'#000'));re(x,X0,Y-3.5,X1-X0,7,NEG);re(x,X0,Y-3,X1-X0,6,'#4a423a');re(x,X0,Y-3,X1-X0,.8,'#6a6056');re(x,X0,Y,X1-X0,.6,'#2a2420');
 for(const X of[X0,X1-4]){re(x,X-.5,Y-6.5,5,13,NEG);re(x,X,Y-6,4,12,'#5a524a')}
 for(let X=X0+14;X<X1-10;X+=26+rnd()*16){re(x,X-3,Y-3,6,6,NEG);re(x,X-2.4,Y-2.4,4.8,4.8,'#5a524a');gancho(x,X,Y+15,(rnd()-.5)*.5,.9);if(rnd()<.25){el(x,X+3,Y+24,5,4,NEG);el(x,X+3,Y+24,4.4,3.4,'#6a3a44');el(x,X+2,Y+23,2,1.4,'#c8b898')}}}
const balleneraA=s=>{const rnd=rngE(s*977+31),[c,x]=cv2(W,H),pools=[],p=PB;
 tablas(x,rnd,['#3e3228','#3a2e25','#362b22','#413429'],'#17110c','#4c3f33');
 /* manchas de grasa y de sangre vieja */
 for(let k=0;k<10;k++){const X=40+rnd()*(W-80),Y=40+rnd()*(H-80);alfa(x,.2,()=>el(x,X,Y,6+rnd()*14,3+rnd()*6,rnd()<.5?'#0e2a34':'#120d0a',rnd()*3))}
 rejilla(x,40,W/2-42,74);rejilla(x,W/2+42,W-40,74);rejilla(x,40,W/2-42,H-80);rejilla(x,W/2+42,W-40,H-80);
 /* el trozo de leviatán: a un lado, cambia de lado con la semilla */
 const izq=rnd()<.5,LX=izq?135:W-140,LY=rnd()<.5?255:110;losa(x,LX,LY,rnd,pools);
 for(let k=0;k<5;k++)alfa(x,.4,()=>el(x,LX+(izq?1:-1)*(46+k*9),LY+(LY>180?14:-14)+(rnd()-.5)*6,2+rnd()*2,1.2,'#1e6a7a'));
 gancho(x,LX+(izq?-6:6),LY-30,izq?-.4:.4);gancho(x,LX+(izq?44:-44),LY+(LY>180?-26:26),izq?.9:-.9,.9);
 /* lo demás, en el otro lado y en las esquinas que quedan */
 const OX=izq?W-140:135,OY=LY>180?255:110;cabrestante(x,OX,OY,rnd);
 const cx=izq?W-210:210,cy=LY>180?110:255;
 /* una costilla entera arrastrada a cubierta, en la esquina que queda */
 const QX=LX+(izq?-10:10),QY=LY>180?112:250;hueso(x,QX-52,QY+10,QX-4,QY-20,QX+50,QY+4,7);for(let k=0;k<4;k++)alfa(x,.45,()=>el(x,QX-40+k*26,QY+12+rnd()*4,2.4,1.2,'#1e6a7a'));for(let k=0;k<5;k++)barril(x,cx+(k%3)*14-(k>2?7:0)+(rnd()-.5)*2,cy+(k>2?13:0));
 alfa(x,.3,()=>el(x,cx+14,cy+24,18,5,'#3a2a14'));
 for(const[X,Y]of sitiosE(rnd,6).filter(([a,b])=>Math.hypot(a-LX,b-LY)>70&&Math.hypot(a-QX,b-QY)>70&&Math.hypot(a-OX,b-OY)>50&&Math.hypot(a-cx,b-cy)>50).slice(0,3))rollo(x,X,Y,8+rnd()*3,rnd);
 paredesE(x,p);puertasE(x,p);
 soporteArpones(x,44,W/2-48,WTE+2,rnd);soporteArpones(x,W/2+48,W-44,WTE+2,rnd);
 for(const X of[60,W-60])for(const Y of[H-WTE-12])barril(x,X+(X<W/2?20:-20),Y,5);
 lamparasE(x,p,pools);for(const X of[160,W-160])pools.push([X,H-60,60,'#ffcf8a',.3]);
 light(x,W,H,pools,.6);return c};
const balleneraB=s=>{const rnd=rngE(s*977+57),[c,x]=cv2(W,H),pools=[],p=PF;
 sueloE(x,p,rnd);
 /* hollín alrededor de las calderas y regueros de grasa hacia los desagües */
 for(let k=0;k<14;k++){const X=40+rnd()*(W-80),Y=40+rnd()*(H-80);alfa(x,.22,()=>el(x,X,Y,8+rnd()*16,4+rnd()*8,rnd()<.6?'#0c0a08':'#4a3812',rnd()*3))}
 const dch=rnd()<.5,C1=[dch?W-112:112,122],C2=[dch?112:W-112,124];
 if(dch)tuboSuelo(x,C1[0]+28,C1[1],W-WTE,C1[1],p);else tuboSuelo(x,WTE,C1[1],C1[0]-28,C1[1],p);tuboSuelo(x,C2[0],WTE,C2[0],C2[1]-22,p);
 caldera(x,C1[0],C1[1],27,rnd,pools);caldera(x,C2[0],C2[1],22,rnd,pools);
 /* barriles apilados y grasa derramada en la esquina de abajo contraria al horno */
 const hx=rnd()<.5,BX=hx?W-150:150;alfa(x,.35,()=>{el(x,BX,H-100,34,10,'#5a4418');el(x,BX+20,H-92,12,4,'#7a5a1e')});
 for(let k=0;k<7;k++)barril(x,BX-20+(k%4)*13+(k>3?6:0),H-112+(k>3?13:0));
 for(const[X,Y]of sitiosE(rnd,8).filter(([a,b])=>b>170&&b<H-100&&Math.abs(a-BX)>70).slice(0,2))gancho(x,X,Y,rnd()*6,1.1);
 railGanchos(x,WTE+30,W/2-48,52,rnd);railGanchos(x,W/2+48,W-WTE-30,52,rnd);
 paredesE(x,p);puertasE(x,p);
 horno(x,hx?44:W/2+46,hx?W/2-46:W-44,pools);
 lamparasE(x,p,pools);for(const[X,Y]of[[60,60],[W-60,60]])pools.push([X,Y,40,'#ff6a3a',.25]);
 light(x,W,H,pools,.68);return c};
ESCENARIOS.push({camp:'leviatan',tipo:'abordaje',id:'ballenera',n:'Ballenera y factoría',
 rol:'Dónde sale: «Abordaje a la ballenera» (destinos de carguero, los 4 sectores) y «Asalto a la factoría ballenera» (destinos de base); también los lugartenientes Tobías y Ámbar (otra vez). Hoy usan el carguero mercante (convoy blindado desde el sector 3) y la base pirata.',
 actual:s=>escenaCubierta('mercante',null,s),
 alts:{a:{n:'Cubierta de despiece',d:'Tablones con brea, rejillas de desagüe con sangre azul y un trozo de leviatán a medio despiezar; arpones en la pared, rollos de cable y un cabrestante. Luz cálida de farol.',f:balleneraA},
  b:{n:'Sala de calderas',d:'Planchas de hierro con hollín: dos calderas de grasa hirviendo, un horno al rojo pegado a la pared y un raíl de ganchos en el techo. Todo naranja y caliente.',f:balleneraB}}});

/* =====================================================================================
   ABORDAJE · TEMPLO DE LOS CANTORES
   ===================================================================================== */
const PT={s:['#2e2a36','#2b2733','#28242f'],junta:'#16131c',brillo:'#433c4e',rem:'#5a5068',pared:'#1c1822',pared2:'#272130',tubo:'#4a3a5a',luz:VELA,alerta:'#8a6ab0',acento:VIO,caja:['#4a3a5a','#5a4a36','#3a3442'],mancha:'#120f16'};
const PW={s:['#2a2420','#26201c','#221d1a'],junta:'#140e0a',brillo:'#4a3a2c',rem:'#7a6248',pared:'#221812',pared2:'#2e2218',tubo:'#6a5236',luz:'#ffd8a0',alerta:'#8a6ab0',acento:VIO,caja:['#5a4630','#4a3a2a','#3a2e22'],mancha:'#120c08'};
/* losas de piedra lila, con grietas y desgaste */
function losas(x,rnd){const T=30;for(let j=WTE;j<H-WTE;j+=T)for(let i=WTE;i<W-WTE;i+=T){re(x,i,j,T,T,PT.s[rnd()*3|0]);re(x,i,j,T,.5,PT.brillo);re(x,i,j,.5,T,PT.brillo);re(x,i,j+T-.6,T,.6,PT.junta);re(x,i+T-.6,j,.6,T,PT.junta);
 if(rnd()<.18){let X=i+rnd()*T,Y=j+rnd()*T;x.strokeStyle=PT.junta;x.lineWidth=.5;x.beginPath();x.moveTo(X,Y);for(let k=0;k<3;k++){X+=(rnd()-.5)*14;Y+=(rnd()-.5)*14;x.lineTo(X,Y)}x.stroke()}
 if(rnd()<.25)alfa(x,.25,()=>el(x,i+T/2+(rnd()-.5)*10,j+T/2+(rnd()-.5)*10,4+rnd()*6,3+rnd()*4,'#3a3446'))}}
function columna(x,X,Y,r=8){alfa(x,.4,()=>el(x,X+5,Y+6,r+4,r+3,'#000'));re(x,X-r-3.5,Y-r-3.5,2*r+7,2*r+7,NEG);re(x,X-r-3,Y-r-3,2*r+6,2*r+6,'#463e52');re(x,X-r-3,Y-r-3,2*r+6,.6,'#6a6078');re(x,X-r-3,Y-r-3,.6,2*r+6,'#5a5068');
 el(x,X,Y,r+.8,r+.8,NEG);el(x,X,Y,r,r,'#544a64');el(x,X-r*.18,Y-r*.18,r*.78,r*.78,'#665c78');el(x,X-r*.36,Y-r*.36,r*.36,r*.36,'#7a7090');
 x.strokeStyle='#b8943a';x.lineWidth=.6;x.beginPath();x.arc(X,Y,r-1.6,0,6.283);x.stroke()}
function cojin(x,X,Y,col){re(x,X-.5,Y-.5,10,8,NEG);re(x,X,Y,9,7,col);re(x,X,Y,9,.8,'#8a6aa0');re(x,X+.5,Y+6,8,1,'#2a1e34');re(x,X-.5,Y-.5,1.2,1.2,'#c9a24a');re(x,X+8.3,Y-.5,1.2,1.2,'#c9a24a')}
function incensario(x,X,Y,rnd,pools){sombra(x,X,Y,5,5);el(x,X,Y,5.6,5.6,NEG);el(x,X,Y,5,5,'#8a6a3a');el(x,X,Y,3.4,3.4,'#3a2a1a');el(x,X,Y,2,2,'#ff9a5a');el(x,X,Y,.9,.9,'#ffe0a0');
 for(let k=0;k<3;k++){let a=X,b=Y;alfa(x,.22,()=>{x.strokeStyle='#c8b8e0';x.lineWidth=1.2;x.beginPath();x.moveTo(a,b);for(let i=0;i<5;i++){a+=4+rnd()*3;b+=-4+(rnd()-.5)*6;x.lineTo(a,b)}x.stroke()})}pools.push([X,Y,34,'#ffb878',.4])}
function velas(x,X,Y,rnd,pools,col=VELA){for(let k=0;k<5;k++){const a=X+(rnd()-.5)*12,b=Y+(rnd()-.5)*8,h=2+rnd()*2;re(x,a-1.1,b-1.1,2.2,2.2+h*.2,NEG);re(x,a-.8,b-.8,1.6,1.6,'#e8dcc0');re(x,a-.4,b-.5,.8,.8,col)}pools.push([X,Y,26,col,.5])}
function tapiz(x,X){re(x,X-.5,0,15,WTE+15,NEG);re(x,X,0,14,WTE+13,'#3e2a56');x.beginPath();x.moveTo(X,WTE+13);x.lineTo(X+7,WTE+9);x.lineTo(X+14,WTE+13);x.fillStyle='#3e2a56';x.fill();
 re(x,X,0,14,.8,'#c9a24a');re(x,X+1,0,.6,WTE+12,'#5a3e7a');glifoLev(x,X+7.5,WTE+2,3.6,'#e0c070',.95)}
/* luz de una vidriera: manchas de colores en el suelo */
function vidriera(x,X,Y,rnd,pools){const cols=[VIO,VELA,AZ,'#ff8aa8'],o=rnd()*4|0,n=10;
 for(let k=0;k<n;k++){const a=k/n*6.283,c=cols[(k+o)%4];for(const[r,s,al]of[[22,6,.16],[12,4,.2]]){const cx=X+Math.cos(a)*r*1.2,cy=Y+Math.sin(a)*r*.8;alfa(x,al,()=>{x.fillStyle=r>20?c:cols[(k+o+1)%4];x.beginPath();x.moveTo(cx+Math.cos(a)*s,cy+Math.sin(a)*s*.7);x.lineTo(cx-Math.sin(a)*s*.5,cy+Math.cos(a)*s*.35);x.lineTo(cx-Math.cos(a)*s,cy-Math.sin(a)*s*.7);x.lineTo(cx+Math.sin(a)*s*.5,cy-Math.cos(a)*s*.35);x.fill()})}}
 alfa(x,.22,()=>el(x,X,Y,5,3.6,VELA));pools.push([X,Y,44,VIO,.3],[X,Y,16,VELA,.35])}
const temploA=s=>{const rnd=rngE(s*977+83),[c,x]=cv2(W,H),pools=[],p=PT;
 losas(x,rnd);
 /* alfombras de las puertas de arriba y de abajo hasta el mosaico */
 for(const[y0,y1]of[[WTE,H/2-82],[H/2+82,H-WTE]]){re(x,W/2-16,y0,32,y1-y0,'#2e2238');re(x,W/2-16,y0,1.2,y1-y0,'#8a6a30');re(x,W/2+14.8,y0,1.2,y1-y0,'#8a6a30');for(let j=y0+6;j<y1-4;j+=12)alfa(x,.35,()=>{x.fillStyle='#6a4a8a';x.beginPath();x.moveTo(W/2,j);x.lineTo(W/2+5,j+5);x.lineTo(W/2,j+10);x.lineTo(W/2-5,j+5);x.fill()})}
 /* mosaico del canto en el centro: anillos y el leviatán, muy tenue (es suelo) */
 alfa(x,.22,()=>{x.strokeStyle='#c9a24a';x.lineWidth=1;for(const r of[44,62,78]){x.beginPath();x.ellipse(W/2,H/2,r,r*.82,0,0,6.283);x.stroke()}
  for(let k=0;k<24;k++){const a=k/24*6.283;ln(x,W/2+Math.cos(a)*62,H/2+Math.sin(a)*62*.82,W/2+Math.cos(a)*78,H/2+Math.sin(a)*78*.82,.6,'#c9a24a')}});
 glifoLev(x,W/2+4,H/2,22,VIO,.2);
 /* dos filas de columnas y cojines de rezo a los lados, dejando libre el pasillo de las puertas laterales */
 for(const Y of[74,H-74])for(const X of[100,196,W-196,W-100])columna(x,X,Y,8+rnd()*.6);
 const col=['#4a3460','#523a6a','#44305a'];for(const lado of[-1,1])for(const Y0 of[H/2-66,H/2+40])for(let k=0;k<4;k++)for(let f=0;f<2;f++){const X=W/2+lado*(132+k*13)-(lado<0?9:0);if(rnd()<.88)cojin(x,X,Y0+f*12,col[rnd()*3|0])}
 for(const[X,Y]of[[150,H/2],[W-150,H/2]])incensario(x,X,Y,rnd,pools);
 const vx=rnd()<.5?1:-1;vidriera(x,W/2+vx*150,112,rnd,pools);vidriera(x,W/2-vx*170,H-112,rnd,pools);
 paredesE(x,p);puertasE(x,p);
 for(const X of[W/2-60,W/2+46])velas(x,X+7,WTE+8,rnd,pools);
 for(const X of[60,140,W-154,W-74])tapiz(x,X);
 for(const[X,Y]of[[WTE+8,80],[WTE+8,H-80],[W-WTE-8,80],[W-WTE-8,H-80]])velas(x,X,Y,rnd,pools);
 pools.push([W/2,H/2,110,VIO,.16]);
 light(x,W,H,pools,.6);return c};
/* tablas de una pasarela: tablones cruzados con huecos por los que se ve la piel */
function pasarela(x,X0,Y0,X1,Y1,rnd){const v=X1-X0<Y1-Y0;const L=v?Y1-Y0:X1-X0,ancho=v?X1-X0:Y1-Y0;
 for(let t=0;t<L;t+=5){const col=['#4a3a2c','#46362a','#504030'][rnd()*3|0];if(v){re(x,X0-.5,Y0+t-.5,ancho+1,5,NEG);re(x,X0+(rnd()-.5),Y0+t,ancho,4,col);re(x,X0,Y0+t,ancho,.5,'#6a5440')}else{re(x,X0+t-.5,Y0-.5,5,ancho+1,NEG);re(x,X0+t,Y0+(rnd()-.5),4,ancho,col);re(x,X0+t,Y0,.5,ancho,'#6a5440')}}
 x.strokeStyle='#8a7a5a';x.lineWidth=.7;if(v){ln(x,X0-1,Y0,X0-1,Y1,.7,'#8a7a5a');ln(x,X1+1,Y0,X1+1,Y1,.7,'#8a7a5a')}else{ln(x,X0,Y0-1,X1,Y0-1,.7,'#8a7a5a');ln(x,X0,Y1+1,X1,Y1+1,.7,'#8a7a5a')}}
function campanilla(x,X,Y){el(x,X,Y,2.6,2.6,NEG);el(x,X,Y,2.1,2.1,'#c9a24a');el(x,X-.5,Y-.5,.8,.8,'#ffe9a8');el(x,X+.4,Y+.6,.6,.6,'#5a4418')}
const temploB=s=>{const rnd=rngE(s*977+109),[c,x]=cv2(W,H),pools=[],p=PW;
 ruido(x,['#1c1e28','#20222d','#242632','#282a37','#2d2f3d'],rnd,1.3);
 /* escamas grandes de la piel del leviatán */
 for(let j=WTE;j<H;j+=22)for(let i=WTE-((j/22|0)%2)*14;i<W;i+=28){alfa(x,.35,()=>{x.strokeStyle='#14161e';x.lineWidth=.8;x.beginPath();x.arc(i,j,15,.3,2.84);x.stroke()});alfa(x,.18,()=>{x.strokeStyle='#3e4256';x.lineWidth=.5;x.beginPath();x.arc(i,j-1,15,.5,2.6);x.stroke()})}
 /* poros que respiran luz azul */
 for(const[X,Y]of sitiosE(rnd,9)){el(x,X,Y,3,2,NEG);el(x,X,Y,2.2,1.4,'#1e4a5a');el(x,X,Y,1,.7,AZ);pools.push([X,Y,18,AZ,.35])}
 /* pasarelas de madera de las cuatro puertas a una plataforma redonda */
 pasarela(x,W/2-13,WTE,W/2+13,H/2-58,rnd);pasarela(x,W/2-13,H/2+58,W/2+13,H-WTE,rnd);pasarela(x,WTE,H/2-11,W/2-70,H/2+11,rnd);pasarela(x,W/2+70,H/2-11,W-WTE,H/2+11,rnd);
 el(x,W/2,H/2,72,60,NEG);x.save();x.beginPath();x.ellipse(W/2,H/2,71,59,0,0,6.283);x.clip();for(let X=W/2-72;X<W/2+72;X+=6){re(x,X,H/2-60,6,120,['#4a3a2c','#46362a','#4e3e2e'][rnd()*3|0]);re(x,X,H/2-60,.6,120,'#2a2018')}x.restore();
 x.strokeStyle='#8a7a5a';x.lineWidth=.8;x.beginPath();x.ellipse(W/2,H/2,69,57,0,0,6.283);x.stroke();
 alfa(x,.3,()=>{x.strokeStyle=VIO;x.lineWidth=1;x.beginPath();x.ellipse(W/2,H/2,48,40,0,0,6.283);x.stroke()});glifoLev(x,W/2+3,H/2,16,'#c9a24a',.28);
 /* faroles de papel y ofrendas en los rincones */
 for(const[X,Y]of[[90,95],[W-90,95],[90,H-95],[W-90,H-95]]){velas(x,X,Y,rnd,pools,VIO);el(x,X+16,Y-8,4.2,4.2,NEG);el(x,X+16,Y-8,3.6,3.6,'#d8a050');el(x,X+16,Y-8,1.6,1.6,'#fff0c0');pools.push([X+16,Y-8,30,'#ffcf8a',.4])}
 paredesE(x,p);puertasE(x,p);
 /* costillas de un leviatán viejo usadas como arcos, con cuerdas y campanillas */
 const xs=[70,150,230,W-230,W-150,W-70];for(const X of xs){colmillo(x,X,WTE-8,X+4,WTE+16,X+(X<W/2?18:-18),WTE+28,6);colmillo(x,X,H-WTE+8,X+4,H-WTE-16,X+(X<W/2?18:-18),H-WTE-28,6)}
 for(const[Y,d]of[[WTE+22,1],[H-WTE-22,-1]])for(let i=0;i<xs.length-1;i++){if(i===2)continue;const a=xs[i]+(xs[i]<W/2?14:-14),b=xs[i+1]+(xs[i+1]<W/2?14:-14);cu(x,a,Y,(a+b)/2,Y+d*9,b,Y,.6,'#8a7a5a');for(let k=1;k<4;k++){const t=k/4;campanilla(x,a+(b-a)*t,Y+d*9*2*t*(1-t)+d*2)}}
 pools.push([W/2,H/2,90,'#ffcf8a',.2]);
 light(x,W,H,pools,.62);return c};
ESCENARIOS.push({camp:'leviatan',tipo:'abordaje',id:'templo',n:'Templo de los Cantores',
 rol:'Nuevo: hoy ningún combate pasa dentro de un templo. Encaja en «El asalto al santuario» (jefe del sector 2, el Contramaestre), que hoy se juega en tierra con el fondo selvático de nido, y en una defensa del templo si los balleneros lo asaltan.',
 actual:s=>escenaPlaneta('selva',true,s),
 alts:{a:{n:'Nave de piedra',d:'Losas lilas, dos filas de columnas, cojines de rezo y tapices con el leviatán; luz de vidriera en el suelo y velas junto a las puertas.',f:temploA},
  b:{n:'Claustro sobre la piel',d:'El templo está encima del leviatán: pasarelas de madera sobre su piel, que respira luz azul, y costillas viejas como arcos, con cuerdas y campanillas.',f:temploB}}});

/* =====================================================================================
   ABORDAJE · DENTRO DEL LEVIATÁN
   ===================================================================================== */
const PC={s:['#3a1e28','#361c25','#321a22'],junta:'#14080c',brillo:'#4e2a36',rem:'#6a3a48',pared:'#1e0e14',pared2:'#2a141c',tubo:'#5a2836',luz:'#9ae8ff',alerta:HU3,acento:AZ,caja:['#4a2a34','#3a2a30','#2a2028'],mancha:'#12080c'};
/* labios de carne alrededor de las puertas (no las tapan) */
function labios(x){for(const[X,Y]of LOCKS){const hz=X===W/2,w=hz?58:22,h=hz?22:58;for(const s of[-1,1]){const cx=hz?X+s*(w/2+3):X,cy=hz?Y:Y+s*(h/2+3);
 el(x,cx,cy,hz?7:w/2+5,hz?h/2+5:7,NEG);el(x,cx,cy,hz?6:w/2+4,hz?h/2+4:6,'#4a2430');el(x,cx-1,cy-1,hz?3:w/2,hz?h/2:3,'#6a3444')}}}
/* vena: rama oscura con un brillo */
function vena(x,X,Y,rnd,L=60){let a=rnd()*6.28;const pts=[[X,Y]];for(let k=0;k<6;k++){a+=(rnd()-.5)*.9;const[px,py]=pts[pts.length-1];pts.push([px+Math.cos(a)*L/6,py+Math.sin(a)*L/6])}
 alfa(x,.55,()=>{x.strokeStyle='#1a080e';x.lineWidth=2.4;x.beginPath();pts.forEach(([a,b],i)=>i?x.lineTo(a,b):x.moveTo(a,b));x.stroke();x.strokeStyle='#6a2a3a';x.lineWidth=.8;x.stroke()});
 const[mx,my]=pts[3];alfa(x,.45,()=>{x.strokeStyle='#1a080e';x.lineWidth=1.2;x.beginPath();x.moveTo(mx,my);x.lineTo(mx+(rnd()-.5)*30,my+(rnd()-.5)*30);x.stroke()})}
const dentroA=s=>{const rnd=rngE(s*977+131),[c,x]=cv2(W,H),pools=[],p=PC;
 ruido(x,['#2a1620','#301a24','#361e28','#3c222d','#432832'],rnd,1.2);
 /* pliegues de la carne */
 for(let k=0;k<16;k++){const X=rnd()*W,Y=rnd()*H,L=30+rnd()*50,a=rnd()*3;alfa(x,.35,()=>{cu(x,X,Y,X+Math.cos(a)*L*.5+8,Y+Math.sin(a)*L*.5-8,X+Math.cos(a)*L,Y+Math.sin(a)*L,1.6,'#1c0c12')});alfa(x,.25,()=>cu(x,X,Y-1.4,X+Math.cos(a)*L*.5+8,Y+Math.sin(a)*L*.5-9.4,X+Math.cos(a)*L,Y+Math.sin(a)*L-1.4,.6,'#5a3040'))}
 for(let k=0;k<11;k++)vena(x,40+rnd()*(W-80),40+rnd()*(H-80),rnd,50+rnd()*60);
 /* membranas translúcidas y racimos de cristal */
 for(const[X,Y]of sitiosE(rnd,4)){alfa(x,.16,()=>el(x,X,Y,16+rnd()*10,9+rnd()*6,'#a86a7a',rnd()));x.strokeStyle='#a86a7a';x.lineWidth=.5;alfa(x,.4,()=>{for(let k=0;k<5;k++)ln(x,X,Y,X+Math.cos(k*1.3)*16,Y+Math.sin(k*1.3)*9,.5,'#a86a7a')})}
 for(const[X,Y]of sitiosE(rnd,5))cristales(x,X,Y,rnd,3+(rnd()*2|0),pools,undefined,undefined,1.4+rnd()*.5);
 paredesE(x,p);paredCarne(x,rnd,['#1a0a10','#221016','#2c141c','#3a1c26']);puertasE(x,p);labios(x);
 /* costillas que salen de las paredes de arriba y de abajo */
 for(const X of[60,140,220,W-220,W-140,W-60]){const d=X<W/2?1:-1;colmillo(x,X,WTE-12,X+d*4,WTE+22,X+d*24,WTE+40,9);colmillo(x,X,H-WTE+12,X+d*4,H-WTE-22,X+d*24,H-WTE-40,9)}
 for(const Y of[110,H-110]){colmillo(x,WTE-10,Y,WTE+22,Y+(Y<H/2?-4:4),WTE+36,Y+(Y<H/2?-20:20),8);colmillo(x,W-WTE+10,Y,W-WTE-22,Y+(Y<H/2?-4:4),W-WTE-36,Y+(Y<H/2?-20:20),8)}
 for(const[X,Y]of[[60,60],[W-60,60],[60,H-60],[W-60,H-60]])pools.push([X,Y,50,'#ff6a8a',.18]);
 light(x,W,H,pools,.72);return c};
/* barbas de ballena: peines de láminas que cuelgan de la pared */
function barbas(x,X0,X1,Y,d,rnd){for(let X=X0+1;X<X1-2;X+=3.2){const L=16+rnd()*8+Math.sin(X*.06)*4;siluetaE(x,[[X-1.6,Y],[X+1.6,Y],[X+2.2,Y+d*L*.7],[X+1.2,Y+d*L]],NEG);siluetaE(x,[[X-1.1,Y],[X+1.1,Y],[X+1.6,Y+d*L*.7],[X+1,Y+d*(L-1)]],rnd()<.5?'#4a4234':'#5a5040');if(rnd()<.4)ln(x,X-.4,Y+d,X+.6,Y+d*L*.7,.4,'#8a8068')}}
/* arpón viejo clavado en la carne, con el cable roto */
function arponClavado(x,X,Y,a,rnd,pools){alfa(x,.55,()=>{el(x,X,Y,12,6,'#0e3440',a);el(x,X+Math.cos(a+1.6)*10,Y+Math.sin(a+1.6)*10,4,2,'#0e3440',a)});el(x,X,Y,4,3,NEG,a);el(x,X,Y,3,2,'#6a2a3a',a);const L=30+rnd()*12,ex=X+Math.cos(a)*L,ey=Y+Math.sin(a)*L;
 ln(x,X,Y,ex,ey,3.6,NEG);ln(x,X,Y,ex,ey,2.2,'#6a5a48');ln(x,X,Y-.4,ex,ey-.4,.5,'#9a8a70');el(x,ex,ey,2.4,2.4,NEG);el(x,ex,ey,1.8,1.8,'#7a7470');
 cu(x,ex,ey,ex+Math.cos(a+.8)*20,ey+Math.sin(a+.8)*20,ex+Math.cos(a+.3)*34,ey+Math.sin(a+.3)*34,.8,'#5a4a36');pools.push([X,Y,16,AZ,.2])}
const dentroB=s=>{const rnd=rngE(s*977+157),[c,x]=cv2(W,H),pools=[],p=Object.assign({},PC,{s:['#30242e','#2d222b','#2a1f28'],pared:'#1a1218',pared2:'#261a22',brillo:'#463440',tubo:'#3a5a6a'});
 ruido(x,['#2a2028','#2f232d','#342732','#392b37','#3f303c'],rnd,.9);
 /* surcos del paladar: arrugas en V a los dos lados de una costura central */
 alfa(x,.3,()=>ln(x,W/2,WTE,W/2,H-WTE,1.2,'#1a1018'));
 for(let Y=WTE-30;Y<H;Y+=15){const ph=rnd()*6,f=X=>Y+Math.abs(X-W/2)*.28+Math.sin(X*.05+ph)*2;for(const sg of[-1,1]){const xs=[];for(let X=W/2+sg*2;sg>0?X<=W-WTE:X>=WTE;X+=sg*8)xs.push(X);
  alfa(x,.45,()=>{x.strokeStyle='#170e16';x.lineWidth=2.4;x.beginPath();xs.forEach((X,i)=>x[i?'lineTo':'moveTo'](X,f(X)));x.stroke()});
  alfa(x,.3,()=>{x.strokeStyle='#5e4a5c';x.lineWidth=.7;x.beginPath();xs.forEach((X,i)=>x[i?'lineTo':'moveTo'](X,f(X)-1.8));x.stroke()})}}
 /* red de venas de cristal que brillan, desde las esquinas */
 for(const[X0,Y0]of[[WTE,WTE],[W-WTE,WTE],[WTE,H-WTE],[W-WTE,H-WTE]])for(let k=0;k<3;k++){let X=X0,Y=Y0,a=Math.atan2(H/2-Y0,W/2-X0)+(rnd()-.5)*1.4;alfa(x,.75,()=>{x.strokeStyle='#3a8aa8';x.lineWidth=.9;x.beginPath();x.moveTo(X,Y);
  for(let i=0;i<8;i++){a+=(rnd()-.5)*.8;X+=Math.cos(a)*14;Y+=Math.sin(a)*14;if(!libreCentro(X,Y,10))break;x.lineTo(X,Y)}x.stroke()});pools.push([X,Y,14,AZ,.3])}
 /* grandes cristales en las cuatro esquinas */
 for(const[X,Y]of[[70,96],[W-70,96],[70,H-58],[W-70,H-58]]){cristales(x,X-10,Y,rnd,3,null,undefined,undefined,1.6);cristales(x,X+8,Y+6,rnd,4,null,'#2a7aa8','#c8f8ff',2);pools.push([X,Y-10,56,AZ,.5])}
 for(const[X,Y]of sitiosE(rnd,7).filter(([a,b])=>Math.abs(a-64)>40&&Math.abs(a-W+64)>40).slice(0,3))arponClavado(x,X,Y,rnd()*6.28,rnd,pools);
 paredesE(x,p);paredCarne(x,rnd,['#140c12','#1c1018','#24141e','#2e1a26']);puertasE(x,p);labios(x);
 for(const[y,h]of[[WTE,6],[H-WTE-6,6]]){re(x,WTE,y,W/2-38-WTE,h,'#4a2430');re(x,W/2+38,y,W/2-38-WTE,h,'#4a2430')}
 barbas(x,WTE,W/2-38,WTE-2,1,rnd);barbas(x,W/2+38,W-WTE,WTE-2,1,rnd);barbas(x,WTE,W/2-38,H-WTE+2,-1,rnd);barbas(x,W/2+38,W-WTE,H-WTE+2,-1,rnd);
 light(x,W,H,pools,.75);return c};
ESCENARIOS.push({camp:'leviatan',tipo:'abordaje',id:'dentro',n:'Dentro del leviatán',
 rol:'Donde mejor encaja: «El corazón del Anciano» (segundo combate del jefe del sector 4: el Anciano te traga y luchas dentro de él). Hoy es un combate en tierra con el fondo «hueso» (el leviatán muerto, con nido); con este fondo pasaría a ser un abordaje, con paredes y puertas.',
 actual:s=>escenaPlaneta('hueso',true,s),
 alts:{a:{n:'Bajo las costillas',d:'Carne oscura con pliegues y venas, membranas y racimos de cristal azul; las costillas salen de las paredes y las puertas son labios de carne.',f:dentroA},
  b:{n:'La garganta de cristal',d:'Suelo de surcos como un paladar, barbas de ballena colgando de las paredes, cristales grandes en las esquinas con venas de luz y arpones viejos clavados.',f:dentroB}}});

/* =====================================================================================
   TIERRA · LOMO DE UN LEVIATÁN
   ===================================================================================== */
/* espiráculo (donde salen los géiseres del combate: mismas posiciones que las grietas) */
function espiraculo(x,X,Y,pools,escarcha){alfa(x,.5,()=>el(x,X,Y+2,20,10,'#0c1216'));el(x,X,Y,17,9,escarcha?'#4e5e6a':'#34424e');el(x,X-1,Y-1,15,7,escarcha?'#5e707c':'#3e4c58');
 for(const s of[-1,1]){const cx=X+s*4.2;x.save();x.translate(cx,Y);x.rotate(1.57+s*.22);el(x,0,0,6.4,2.6,escarcha?'#7a8c98':'#4e5e6a');el(x,0,0,5.6,1.9,NEG);el(x,.6,0,4.6,1.2,'#05070a');x.restore()}
 alfa(x,.28,()=>{for(let k=0;k<4;k++)el(x,X+(k-1.5)*5,Y-6-k*2.5,4+k,2.6+k*.5,'#d8f0ff')});pools.push([X,Y,30,'#bfe8ff',.4])}
/* percebes: conos de hueso con un agujero oscuro */
function percebes(x,X,Y,rnd,n){for(let k=0;k<n;k++){const a=X+(rnd()-.5)*22,b=Y+(rnd()-.5)*14,r=1.6+rnd()*2.4;el(x,a+.6,b+.8,r+.6,r*.85+.6,NEG);el(x,a,b,r,r*.85,HU3);el(x,a-r*.25,b-r*.25,r*.6,r*.5,HU1);el(x,a+.2,b+.2,r*.35,r*.3,'#1a1c20')}}
/* placa de hueso de la coraza */
function placa(x,X,Y,rx,ry,a,d=1){x.save();x.translate(X,Y);x.rotate(a);const P=[[-rx,0],[-rx*.6,-ry*d],[rx*.2,-ry*1.25*d],[rx*.9,-ry*.4*d],[rx,ry*.3*d],[0,ry*.5*d],[-rx*.8,ry*.4*d]];
 siluetaE(x,P.map(([a,b])=>[a+2,b+3]),'#00000070');siluetaE(x,P,'#4a4436',NEG);siluetaE(x,P.map(([a,b])=>[a*.8-1,b*.7-d]),'#6e6654');siluetaE(x,P.map(([a,b])=>[a*.45-3,b*.4-2*d]),'#847a64');
 x.strokeStyle='#3a3428';x.lineWidth=.5;for(let k=1;k<4;k++){x.beginPath();x.moveTo(-rx*.7,0);x.quadraticCurveTo(0,-ry*k*.3*d,rx*.8,-ry*.2*d+k);x.stroke()}x.restore()}
const lomoA=s=>{const rnd=rngE(s*313+11),[c,x]=cv2(W,H),pools=[];
 ruido(x,['#1a222c','#1e2731','#222c37','#27323d','#2d3844'],rnd);
 for(let j=0;j<H+20;j+=24)for(let i=-((j/24|0)%2)*16;i<W+20;i+=32){alfa(x,.4,()=>{x.strokeStyle='#121820';x.lineWidth=.9;x.beginPath();x.arc(i,j,18,.35,2.8);x.stroke()});alfa(x,.2,()=>{x.strokeStyle='#3a4856';x.lineWidth=.5;x.beginPath();x.arc(i,j-1.2,18,.5,2.6);x.stroke()})}
 /* cicatrices viejas de arpón */
 for(let k=0;k<5;k++){const X=40+rnd()*(W-80),Y=40+rnd()*(H-80),L=14+rnd()*20,a=rnd()*3;if(!libreCentro(X,Y,10))continue;alfa(x,.5,()=>{ln(x,X,Y,X+Math.cos(a)*L,Y+Math.sin(a)*L,2,'#3a4654');ln(x,X,Y+.8,X+Math.cos(a)*L,Y+Math.sin(a)*L+.8,.6,'#0e1216')})}
 /* la cresta de placas de hueso por el borde de arriba (cambia de lado con la semilla) */
 const arriba=rnd()<.5,yc=arriba?16:H-16,d=arriba?-1:1;
 alfa(x,.5,()=>el(x,W/2,arriba?0:H,W*.6,34,'#141a22'));for(let X=-10;X<W+30;X+=34+rnd()*8)placa(x,X,yc+(rnd()-.5)*5,20,13,(rnd()-.5)*.25,d);
 for(let X=30;X<W;X+=90+rnd()*40)placa(x,X,arriba?H-4:4,11,6,(rnd()-.5)*.4,-d);
 for(const[X,Y]of sitiosE(rnd,9).filter(lejosGrietas).slice(0,6))percebes(x,X,Y,rnd,6+(rnd()*6|0));
 /* parásitos: agujeros con el borde rosado */
 for(const[X,Y]of sitiosE(rnd,7).filter(lejosGrietas).slice(0,5)){el(x,X,Y,4,3,NEG);el(x,X,Y,3.2,2.3,'#5a2a3a');el(x,X,Y,2,1.4,'#0a0608')}
 for(const[X,Y]of CRACKS)espiraculo(x,X,Y,pools,false);
 for(let i=0;i<5;i++)pools.push([rnd()*W,rnd()*H,60,'#7fb8d8',.18]);
 light(x,W,H,pools,.5);return c};
const lomoB=s=>{const rnd=rngE(s*313+37),[c,x]=cv2(W,H),pools=[];
 ruido(x,['#283440','#2d3945','#323f4b','#384551','#3e4b57'],rnd,.8);
 /* escarcha: costras pálidas y agujas de hielo */
 const ES=[];for(let k=0;k<10;k++)ES.push([rnd()*W,rnd()*H,14+rnd()*26]);
 for(const[a,b,r]of ES)pixR(x,a-r,b-r/1.5,r*2,r*2/1.5,(X,Y,i,j)=>{const d=Math.hypot(X-a,(Y-b)*1.5)/r;return d<1&&dith(i,j,(1-d)*.55)?((i+j)%5?'#4e5e6a':'#6a7c88'):null});
 x.strokeStyle='#b8d4e0';for(let k=0;k<16;k++){let X=rnd()*W,Y=rnd()*H;alfa(x,.35,()=>{x.lineWidth=.5;x.beginPath();x.moveTo(X,Y);for(let s=0;s<4;s++){X+=(rnd()-.5)*30;Y+=(rnd()-.5)*20;x.lineTo(X,Y)}x.stroke()})}
 for(let k=0;k<220;k++)alfa(x,.4,()=>re(x,rnd()*W,rnd()*H,.6,.6,'#d8ecf4'));
 /* la línea que brilla: dos hileras de puntos de luz a lo largo del cuerpo */
 const ph=rnd()*6;for(const[Y0,d]of[[64,1],[H-60,-1]]){for(let X=-6;X<W+6;X+=7){const Y=Y0+Math.sin(X*.012+ph)*14*d;el(x,X,Y,1.6,1.2,NEG);el(x,X,Y,1.1,.8,(X/7|0)%3?'#3a98c0':AZ);if((X/7|0)%6===0)pools.push([X,Y,18,AZ,.3])}}
 /* arpones de los balleneros clavados, con sangre azul y el cable que se pierde */
 for(const[X,Y]of sitiosE(rnd,8).filter(([a,b])=>b>90&&b<H-90&&lejosGrietas([a,b])).slice(0,4)){const a=rnd()*6.28;alfa(x,.5,()=>{el(x,X+3,Y+3,10,4,'#1e6a7a',a);el(x,X-6,Y+5,3,1.5,'#2a8a9a')});el(x,X,Y,2.4,1.8,NEG);el(x,X,Y,1.6,1.1,'#5a2a3a');
  const L=28+rnd()*10,ex=X+Math.cos(a)*L,ey=Y+Math.sin(a)*L;sombra(x,(X+ex)/2,(Y+ey)/2,L*.4,2);ln(x,X,Y,ex,ey,3.6,NEG);ln(x,X,Y,ex,ey,2.2,'#8a7050');ln(x,X,Y-.5,ex,ey-.5,.6,'#b89a70');el(x,ex,ey,2.8,2.8,NEG);el(x,ex,ey,2,2,OXI);el(x,ex-.5,ey-.5,.8,.8,'#d8905a');
  const lado=[[X,0],[X,H],[0,Y],[W,Y]].sort((p,q)=>Math.hypot(p[0]-ex,p[1]-ey)-Math.hypot(q[0]-ex,q[1]-ey))[0];const qx=(ex+lado[0])/2+(rnd()-.5)*50,qy=(ey+lado[1])/2+(rnd()-.5)*50;alfa(x,.8,()=>{cu(x,ex,ey,qx,qy,lado[0],lado[1],1.6,NEG);cu(x,ex,ey,qx,qy,lado[0],lado[1],.9,'#6a5a44')})}
 for(const[X,Y]of sitiosE(rnd,5).filter(lejosGrietas).slice(0,3))percebes(x,X,Y,rnd,5);
 for(const[X,Y]of CRACKS)espiraculo(x,X,Y,pools,true);
 for(let i=0;i<5;i++)pools.push([rnd()*W,rnd()*H,70,'#c8e4f0',.2]);
 light(x,W,H,pools,.5);return c};
ESCENARIOS.push({camp:'leviatan',tipo:'tierra',id:'lomo',n:'Lomo de un leviatán',
 rol:'Dónde sale: «Desembarcar en su lomo» en los leviatanes de la manada (sector 3, la Migración). Hoy se usa el planeta helado del sector. Los géiseres del combate salen de los espiráculos (mismas posiciones que las grietas).',
 actual:s=>escenaPlaneta('hielo',false,s),
 alts:{a:{n:'Piel y placas',d:'Piel oscura de escamas grandes con una cresta de placas de hueso en un borde, racimos de percebes, cicatrices viejas, parásitos y los espiráculos echando vaho.',f:lomoA},
  b:{n:'Escarcha y arpones',d:'La piel helada, más clara, cruzada por dos hileras de luces azules; arpones balleneros clavados con su sangre azul y los cables que se pierden.',f:lomoB}}});

/* =====================================================================================
   TIERRA · PLAYA DE HUESOS
   ===================================================================================== */
function vertebra(x,X,Y,k,a){x.save();x.translate(X,Y);x.rotate(a);x.scale(k,k);sombra(x,0,0,14,9);
 for(const s of[-1,1]){siluetaE(x,[[s*5,-4.5],[s*14,-5],[s*16,-1.5],[s*15,3],[s*5,4.5]],HU3,NEG);siluetaE(x,[[s*6,-3.5],[s*13,-4],[s*14,-1.5],[s*6,0]],HU1)}
 siluetaE(x,[[-3.4,-5],[-1.2,-15],[1.6,-15],[3.4,-5]],HU2,NEG);el(x,0,0,8.6,7.6,NEG);el(x,0,0,8,7,HU3);el(x,-1,-1,6,5,HU1);el(x,-2.4,-2.4,2.4,1.8,HU4);el(x,.5,1,3,2.4,'#4a4234');el(x,.5,1.3,2,1.5,'#2a2620');x.restore()}
/* costillar medio enterrado: la columna y las costillas a los dos lados, que se hunden en la arena */
function costillar(x,X,Y,a,n,rnd){x.save();x.translate(X,Y);x.rotate(a);for(let i=0;i<n;i++){const cx=i*16-n*8,L=26-Math.abs(i-n/2)*2.4;for(const s of[-1,1]){hueso(x,cx,s*3,cx+5,s*L*.7,cx+2,s*L,3.2);alfa(x,.7,()=>el(x,cx+2,s*L,4,2.2,'#4e473c'))}}
 for(let i=0;i<n;i++){const cx=i*16-n*8;el(x,cx,0,5.6,4.4,NEG);el(x,cx,0,5,3.8,HU3);el(x,cx-.8,-.8,3,2.2,HU1)}x.restore()}
function craneo(x,X,Y,k,izq,pools){x.save();x.translate(X,Y);x.scale(izq?k:-k,k);sombra(x,0,0,70,40);
 const P=[[-70,-30],[-20,-44],[40,-38],[80,-18],[96,0],[80,18],[40,36],[-20,42],[-70,28],[-84,0]];siluetaE(x,P.map(([a,b])=>[a*1.02,b*1.04]),NEG);siluetaE(x,P,HU0);
 siluetaE(x,P.map(([a,b])=>[a*.92-4,b*.86-4]),HU3);siluetaE(x,P.map(([a,b])=>[a*.6-14,b*.5-10]),HU2);
 for(const s of[-1,1]){el(x,30,s*20,15,10,NEG);el(x,30,s*20,13,8.4,'#1a1814');el(x,32,s*20,4,3,'#1e4a5a');el(x,32,s*20,1.6,1.2,AZ)}
 x.strokeStyle='#4a4234';x.lineWidth=.8;x.beginPath();x.moveTo(-60,-6);x.lineTo(-20,0);x.lineTo(10,-4);x.moveTo(-40,18);x.lineTo(-10,10);x.stroke();
 for(let i=0;i<7;i++){const a=88-i*3;re(x,a,-14+i*4.4,4,2,HU4)}x.restore();for(const s of[-1,1])pools.push([X+(izq?1:-1)*30*k,Y+s*20*k,20,AZ,.45])}
const playaA=s=>{const rnd=rngE(s*313+61),[c,x]=cv2(W,H),pools=[];
 ruido(x,['#38332c','#3e3831','#443e36','#4a443b','#504940'],rnd,.9);
 /* ondas de la arena de hueso molido */
 for(let k=0;k<12;k++){const Y0=20+rnd()*(H-60),ph=rnd()*6;alfa(x,.35,()=>{x.strokeStyle='#2a2620';x.lineWidth=.8;x.beginPath();for(let X=0;X<=W;X+=8)x[X?'lineTo':'moveTo'](X,Y0+Math.sin(X*.025+ph)*7);x.stroke()});
  alfa(x,.25,()=>{x.strokeStyle='#6a6252';x.lineWidth=.5;x.beginPath();for(let X=0;X<=W;X+=8)x[X?'lineTo':'moveTo'](X,Y0-1.2+Math.sin(X*.025+ph)*7);x.stroke()})}
 /* la orilla: polvo fino y oscuro que llega en olas (abajo) */
 const ph=rnd()*6,ola=X=>H-34+Math.sin(X*.018+ph)*7+Math.sin(X*.05)*3;
 const OL=new Float32Array(W+1);for(let X=0;X<=W;X++)OL[X]=ola(X);
 pixR(x,0,H-80,W,80,(X,Y,i,j)=>{const d=OL[X|0]-Y;if(d>0)return d<40&&dith(i>>1,j>>1,(1-d/40)*.6)?'#36312a':null;return-d<10&&dith(i>>1,j>>1,(1+d/10)*.5)?'#2a2a2e':'#1a1a1e'});
 for(const[o,a]of[[0,.55],[-6,.25]])alfa(x,a,()=>{x.strokeStyle='#8a8270';x.lineWidth=.8;x.beginPath();for(let X=0;X<=W;X+=6)x[X?'lineTo':'moveTo'](X,ola(X)+o+Math.sin(X*.2)*.6);x.stroke()});
 /* un cráneo enorme en una esquina de arriba, con las mandíbulas abiertas hacia el centro */
 const izq=rnd()<.5,KX=izq?70:W-70;for(const s of[-1,1])hueso(x,KX+(izq?50:-50),62+s*22,KX+(izq?110:-110),62+s*44,KX+(izq?150:-150),62+s*36,6);craneo(x,KX,62,.62,izq,pools);
 /* un costillar medio enterrado en el otro lado, vértebras sueltas y astillas */
 const CX=izq?W-150:150,CY=H-110;costillar(x,CX,CY,(rnd()-.5)*.4,5,rnd);
 const libre=([a,b])=>!(Math.abs(a-KX)<200&&b<140)&&Math.hypot(a-CX,b-CY)>80&&b<H-80;
 const SS=sitiosE(rnd,14).filter(libre);for(const[X,Y]of SS.slice(0,3))vertebra(x,X,Y,.8+rnd()*.3,rnd()*6.28);
 for(const[X,Y]of SS.slice(3,4)){hueso(x,X-28,Y+5,X,Y-20,X+28,Y+3,5);for(const e of[-28,28])alfa(x,.7,()=>el(x,X+e,Y+5,6,3,'#4e473c'))}
 for(let k=0;k<70;k++){const X=rnd()*W,Y=rnd()*(H-50);if(!libreCentro(X,Y,-20))continue;alfa(x,.6,()=>re(x,X,Y,1+rnd()*3,.7,rnd()<.5?HU3:HU2))}
 for(const[X,Y]of SS.slice(4,7))cristales(x,X,Y,rnd,2+(rnd()*2|0),pools);
 for(let i=0;i<4;i++)pools.push([rnd()*W,rnd()*(H-60),70,'#e8dcc0',.15]);
 light(x,W,H,pools,.5);return c};
/* montón de piedras de los Cantores con una vela violeta */
function ofrenda(x,X,Y,pools,rnd){for(let k=0;k<7;k++){const a=k/7*6.283;el(x,X+Math.cos(a)*18,Y+Math.sin(a)*11,2.6,1.8,NEG);el(x,X+Math.cos(a)*18,Y+Math.sin(a)*11,2,1.3,'#4a4a52')}
 sombra(x,X,Y,12,7);for(const[r,dy,col]of[[12,0,'#34343a'],[9,-3,'#44444c'],[6.6,-5.4,'#55555e'],[4.4,-7.4,'#66666f']]){el(x,X,Y+dy,r+.7,r*.6+.7,NEG);el(x,X,Y+dy,r,r*.6,col);el(x,X-r*.25,Y+dy-r*.15,r*.45,r*.2,'#7a7a84')}
 for(const[dx,dy]of[[0,-12],[-8,-4],[7,-3]]){re(x,X+dx-1,Y+dy-1,2,4,NEG);re(x,X+dx-.7,Y+dy-.6,1.4,3.4,'#e8dcc0');el(x,X+dx,Y+dy-1.4,.9,1.3,VIO)}
 cu(x,X+10,Y-2,X+22,Y+4,X+30,Y-4,1,'#6a4a8a');pools.push([X,Y-8,36,VIO,.5])}
/* poza de marea que brilla */
function poza(x,X,Y,rx,ry,pools){el(x,X,Y+1,rx+1.5,ry+1.5,'#14181c');el(x,X,Y,rx,ry,'#0c141a');el(x,X,Y,rx*.8,ry*.75,'#123040');el(x,X+rx*.1,Y,rx*.45,ry*.4,'#1a4a5a');
 alfa(x,.6,()=>{x.strokeStyle='#4ab8c8';x.lineWidth=.5;x.beginPath();x.ellipse(X,Y,rx*.9,ry*.85,0,3.5,5.6);x.stroke()});pools.push([X,Y,rx*1.8,AZ,.42])}
const playaB=s=>{const rnd=rngE(s*313+89),[c,x]=cv2(W,H),pools=[];
 ruido(x,['#1e2328','#23282d','#282d33','#2d3238','#33383e'],rnd,1.1);
 for(let k=0;k<14;k++){const Y0=rnd()*H,ph=rnd()*6;alfa(x,.3,()=>{x.strokeStyle='#14181c';x.lineWidth=.8;x.beginPath();for(let X=0;X<=W;X+=10)x[X?'lineTo':'moveTo'](X,Y0+Math.sin(X*.04+ph)*4);x.stroke()})}
 const PZ=sitiosE(rnd,7).slice(0,4);for(const[X,Y]of PZ)poza(x,X,Y,12+rnd()*12,6+rnd()*5,pools);
 /* costillas gigantes clavadas en el suelo, arriba y abajo, como una columnata */
 const off=rnd()*30;for(const X of[40,150,260,380,490,600].map(v=>v+off-15)){const d=X<W/2?1:-1;
  alfa(x,.6,()=>el(x,X+d*30,40,14,5,'#3a4048'));colmillo(x,X,-14,X+d*14,26,X+d*40,46,12);
  alfa(x,.6,()=>el(x,X+d*30,H-38,14,5,'#3a4048'));colmillo(x,X,H+14,X+d*14,H-26,X+d*40,H-46,12)}
 const SB=sitiosE(rnd,12).filter(([a,b])=>b>80&&b<H-80&&PZ.every(([c,d])=>Math.hypot(a-c,b-d)>50));for(const[X,Y]of SB.slice(0,3))ofrenda(x,X,Y,pools,rnd);
 for(const[X,Y]of SB.slice(3,5)){const a=rnd()*6.28;hueso(x,X-Math.cos(a)*20,Y-Math.sin(a)*10,X,Y-8,X+Math.cos(a)*20,Y+Math.sin(a)*10,4);vertebra(x,X+24,Y+10,.6,rnd()*6)}
 for(let k=0;k<50;k++){const X=rnd()*W,Y=rnd()*H;if(!libreCentro(X,Y,-20))continue;alfa(x,.5,()=>re(x,X,Y,1+rnd()*2.5,.7,HU3))}
 for(let i=0;i<4;i++)pools.push([rnd()*W,rnd()*H,80,'#7fb8d8',.15]);
 light(x,W,H,pools,.6);return c};
ESCENARIOS.push({camp:'leviatan',tipo:'tierra',id:'playa',n:'Playa de huesos',
 rol:'Dónde sale: combates en tierra del Cementerio (sector 4). Hoy los restos de leviatán usan el fondo «hueso» (dentro del cadáver); la playa serviría para alternarlo o para un desembarco «fuera» del cadáver.',
 actual:s=>escenaPlaneta('hueso',false,s),
 alts:{a:{n:'La arena de marfil',d:'Arena de hueso molido con ondas, un cráneo enorme en una esquina con los ojos azules, costillas medio enterradas y vértebras; abajo, la orilla de polvo oscuro.',f:playaA},
  b:{n:'Las costillas varadas',d:'Limo gris azulado con pozas que brillan; costillas gigantes clavadas arriba y abajo como una columnata, y montones de piedras de los Cantores con velas violetas.',f:playaB}}});

/* =====================================================================================
   ESPACIO · UNA VISTA NUEVA DE CADA SECTOR (estilos 4 a 7)
   ===================================================================================== */
/* leviatán nadando, visto de lado y lejos (como los del estilo 6), orientable */
function leviatanLejos(x,X,Y,L,a,cuerpo='#101a24',lomo='#182634',ojo=AZ,pools){x.save();x.translate(X,Y);x.rotate(a);
 x.fillStyle=cuerpo;x.beginPath();x.ellipse(0,0,L,L*.26,0,0,6.283);x.fill();x.beginPath();x.moveTo(-L*.92,0);x.lineTo(-L-L*.28,-L*.2);x.lineTo(-L-L*.16,0);x.lineTo(-L-L*.28,L*.2);x.fill();
 x.beginPath();x.moveTo(L*.1,L*.18);x.lineTo(-L*.15,L*.42);x.lineTo(-L*.25,L*.2);x.fill();x.fillStyle=lomo;x.beginPath();x.ellipse(0,-L*.06,L*.85,L*.14,0,3.14,6.283);x.fill();
 x.fillStyle=ojo;x.fillRect(L*.7,-1.5,1.2,1.2);x.restore();if(pools)pools.push([X+Math.cos(a)*L*.7,Y+Math.sin(a)*L*.7,12+L*.1,ojo,.3])}
/* sector 1 · la corriente: líneas de corriente y anillos de eco */
const esp1A=s=>{const rnd=rngE(s*131+401),[c,x]=cv2(W,H),pools=[];fondoEsp(x,rnd,NEB[4]);
 const inc=.25+rnd()*.2;for(let k=0;k<26;k++){const y0=-H*.4+rnd()*H*1.4,ph=rnd()*6,am=10+rnd()*16;const f=X=>y0+X*inc+Math.sin(X*.011+ph)*am;
  alfa(x,.55,()=>{x.strokeStyle='#0f1e28';x.lineWidth=2.4;x.beginPath();for(let X=-10;X<=W+10;X+=8)x[X<0?'moveTo':'lineTo'](X,f(X));x.stroke()});
  alfa(x,.35,()=>{x.strokeStyle='#1e3c4c';x.lineWidth=.5;x.beginPath();for(let X=-10;X<=W+10;X+=8)x[X<0?'moveTo':'lineTo'](X,f(X)-.6);x.stroke()});
  for(let i=0;i<4;i++){const X=rnd()*W;alfa(x,.7,()=>re(x,X,f(X)-.4,2+rnd()*4,.6,rnd()<.3?AZ:'#4a8aa8'))}}
 for(let i=0;i<2;i++){const X=60+rnd()*(W-120),Y=50+rnd()*(H-100);for(let r=14;r<90;r+=13)alfa(x,.45*(1-r/100),()=>{x.strokeStyle='#3a7a98';x.lineWidth=.6;x.beginPath();x.arc(X,Y,r,rnd()*6,rnd()*6+2.4);x.stroke()});pools.push([X,Y,24,AZ,.3])}
 for(let i=0;i<5;i++){const X=rnd()*W,Y=rnd()*H,r=6+rnd()*8,a=rnd()*6;x.strokeStyle='#16222c';x.lineWidth=1.6;x.beginPath();x.arc(X,Y,r,a,a+2);x.stroke();x.strokeStyle='#2a3c48';x.lineWidth=.5;x.stroke()}
 light(x,W,H,pools,.45);return c};
const esp1B=s=>{const rnd=rngE(s*131+433),[c,x]=cv2(W,H),pools=[];const izq=rnd()<.5;fondoEsp(x,rnd,NEB[4],[izq?W*.6:W*.2,H*.3]);
 /* un cráneo de leviatán a la deriva, cortado por el borde, y su columna que se aleja */
 const X=izq?110:W-110,Y=H*.3+rnd()*40,k=izq?-1:1;x.save();x.translate(X,Y);x.scale(k,1);x.rotate(.15);
 const P=[[-110,-34],[-40,-56],[40,-48],[96,-22],[118,0],[96,24],[40,44],[-40,52],[-110,30],[-130,0]];siluetaE(x,P,'#161c22','#343e48');siluetaE(x,P.map(([a,b])=>[a*.82-6,b*.7-6]),'#1a2128');
 for(const s of[-1,1]){x.strokeStyle='#161c22';x.lineWidth=7;x.beginPath();x.moveTo(60,s*30);x.quadraticCurveTo(150,s*60,200,s*40);x.stroke();x.strokeStyle='#343e48';x.lineWidth=.6;x.stroke();
  for(let t=.15;t<.95;t+=.08){const bx=(1-t)*(1-t)*60+2*(1-t)*t*150+t*t*200,by=s*((1-t)*(1-t)*30+2*(1-t)*t*60+t*t*40);x.fillStyle='#2a323a';x.fillRect(bx-.6,by-s*5,1.2,s*-3)}}
 for(const s of[-1,1]){x.fillStyle='#070a0e';x.beginPath();x.ellipse(40,s*24,17,11,0,0,6.283);x.fill();x.fillStyle='#16384a';x.fillRect(41,s*24-1.5,3,3);x.fillStyle=AZ;x.fillRect(42,s*24-.5,1,1)}
 for(let i=0;i<9;i++){x.fillStyle='#1c2a34';x.fillRect(110-i*3,-16+i*4,3,2)}
 x.strokeStyle='#22323e';x.lineWidth=1.4;x.beginPath();x.moveTo(-120,-20);x.quadraticCurveTo(-60,-60,30,-46);x.stroke();for(const s of[-1,1]){x.beginPath();x.arc(40,s*24,20,s>0?.3:3.6,s>0?2.6:5.9);x.stroke()}
 x.strokeStyle='#0a1016';x.lineWidth=.8;x.beginPath();x.moveTo(-90,-10);x.lineTo(-40,0);x.lineTo(0,-8);x.moveTo(-70,20);x.lineTo(-30,12);x.lineTo(-10,24);x.moveTo(60,0);x.lineTo(110,0);x.stroke();
 x.fillStyle='#070a0e';x.beginPath();x.ellipse(-60,0,10,6,0,0,6.283);x.fill();x.restore();
 for(const s of[-1,1])pools.push([X+k*40,Y+s*24+6,20,AZ,.35]);
 let vx=X-k*125,vy=Y+10,a=Math.atan2(H*.8-vy,(izq?W*.85:W*.15)-vx);for(let i=0;i<14;i++){const r=9-i*.45;a+=(rnd()-.5)*.25;vx+=Math.cos(a)*r*2.4;vy+=Math.sin(a)*r*2.4;
  x.fillStyle='#0e161c';x.beginPath();x.ellipse(vx,vy,r,r*.8,a,0,6.283);x.fill();x.strokeStyle='#22323c';x.lineWidth=.5;x.stroke();x.strokeStyle='#121c24';x.lineWidth=1.4;x.beginPath();x.moveTo(vx-Math.sin(a)*r*1.8,vy+Math.cos(a)*r*1.8);x.lineTo(vx+Math.sin(a)*r*1.8,vy-Math.cos(a)*r*1.8);x.stroke()}
 for(let i=0;i<80;i++){alfa(x,.6,()=>re(x,rnd()*W,rnd()*H,.8,.6,rnd()<.5?'#2a3c48':'#3a4a54'))}
 for(let i=0;i<3;i++)pools.push([rnd()*W,rnd()*H,50,AZ,.15]);
 light(x,W,H,pools,.45);return c};
/* sector 2 · el santuario */
function templete(x,X,Y,h,pools,rnd){x.fillStyle='#1c1828';x.fillRect(X-h*.4,Y-h,h*.8,h);x.beginPath();x.moveTo(X-h*.55,Y-h);x.lineTo(X,Y-h*1.7);x.lineTo(X+h*.55,Y-h);x.fill();
 x.fillStyle='#241e34';x.fillRect(X-h*.4,Y-h,h*.15,h);for(let k=0;k<2;k++){x.fillStyle=k?VIO:VELA;x.fillRect(X-h*.15+k*h*.18,Y-h*.7,1.2,2)}pools.push([X,Y-h*.6,5+h*.6,rnd()<.5?VIO:VELA,.35])}
const esp2A=s=>{const rnd=rngE(s*131+467),[c,x]=cv2(W,H),pools=[];fondoEsp(x,rnd,NEB[5],[W*.25,H*.25],[W*.75,H*.3]);
 /* un leviatán dormido lejos, pequeño */
 {const X=90+rnd()*120,Y=60+rnd()*40;leviatanLejos(x,X,Y,46,0,'#100e16','#18141f','#3a2e4a');templete(x,X-4,Y-9,5,pools,rnd)}
 /* y el lomo de otro, enorme, de cerca: cruza la parte de abajo con su ciudad-templo */
 const cy=H+95+rnd()*20,rx=480,ry=210;el(x,W/2,cy,rx,ry,'#0e0c14');x.strokeStyle='#1e1a2a';x.lineWidth=2;x.beginPath();x.ellipse(W/2,cy,rx,ry,0,3.5,5.93);x.stroke();
 x.strokeStyle='#2a2438';x.lineWidth=.6;x.beginPath();x.ellipse(W/2,cy-2,rx,ry,0,3.6,5.82);x.stroke();
 const top=X=>cy-ry*Math.sqrt(Math.max(0,1-((X-W/2)/rx)**2));
 for(let X=40;X<W-30;X+=34+rnd()*14){const Y=top(X);x.fillStyle='#16121e';x.beginPath();x.ellipse(X,Y+3,9,4,0,3.14,6.283);x.fill()}
 const cx=W/2+(rnd()-.5)*200;for(let k=-4;k<=4;k++){const X=cx+k*19+(rnd()-.5)*4,Y=top(X)+3,h=7+(4-Math.abs(k))*3.4+rnd()*2;templete(x,X,Y,h,pools,rnd)}
 for(let X=30;X<W;X+=24+rnd()*20){const Y=top(X)+14+rnd()*40;x.strokeStyle='#16121e';x.lineWidth=.8;x.beginPath();x.arc(X,Y,6+rnd()*10,3.6,5.8);x.stroke()}
 for(let k=0;k<10;k++){const X=cx-110+rnd()*220,Y=top(X)+6+rnd()*20;x.fillStyle=rnd()<.5?VELA:VIO;x.fillRect(X,Y,.8,.8)}
 for(let k=0;k<2;k++){const X=cx+(k?1:-1)*(70+rnd()*30),Y=top(X)+4;for(let i=0;i<5;i++){x.fillStyle='#1c1828';x.fillRect(X-3+i*.5,Y+i*2,6,1)}}
 pools.push([cx,top(cx)-10,60,VIO,.16]);
 light(x,W,H,pools,.45);return c};
const esp2B=s=>{const rnd=rngE(s*131+491),[c,x]=cv2(W,H),pools=[];fondoEsp(x,rnd,NEB[5]);
 /* la nave-templo de los Cantores al final del camino, con su vidriera */
 const der=rnd()<.5,TX=der?W*.8:W*.2,TY=H*.24+rnd()*20;for(let r=20;r<110;r+=16)alfa(x,.4*(1-r/120),()=>{x.strokeStyle='#5a3e7a';x.lineWidth=.8;x.beginPath();x.arc(TX,TY,r,0,6.283);x.stroke()});
 siluetaE(x,[[TX-46,TY+4],[TX-30,TY-6],[TX+30,TY-6],[TX+48,TY+2],[TX+30,TY+10],[TX-30,TY+10]],'#16121e','#2a2438');siluetaE(x,[[TX-6,TY-6],[TX,TY-26],[TX+6,TY-6]],'#1c1828','#2a2438');
 for(let k=0;k<5;k++){x.fillStyle=[VIO,VELA,AZ,'#ff8aa8',VIO][k];x.fillRect(TX-14+k*6,TY-1,2,3)}pools.push([TX,TY,50,VIO,.35],[TX,TY-20,14,VELA,.5]);
 /* el camino de faroles: dos hileras que se acercan desde el otro lado */
 const P0=[der?20:W-20,H*.9],P1=[W*.5,H*.75],P2=[TX,TY+14];const B=t=>[(1-t)**2*P0[0]+2*(1-t)*t*P1[0]+t*t*P2[0],(1-t)**2*P0[1]+2*(1-t)*t*P1[1]+t*t*P2[1]];
 for(let i=0;i<=22;i++){const t=i/22,[X,Y]=B(t),[X2,Y2]=B(Math.min(1,t+.01)),a=Math.atan2(Y2-Y,X2-X),w=(1-t)*22+5;for(const sg of[-1,1]){const lx=X-Math.sin(a)*w*sg,ly=Y+Math.cos(a)*w*sg,sz=1.6-t;
  x.fillStyle='#1c1828';x.fillRect(lx-sz,ly-sz,sz*2,sz*2);x.fillStyle=VELA;x.fillRect(lx-sz*.4,ly-sz*.4,sz*.8,sz*.8);if(i%3===0)pools.push([lx,ly,9-t*5,VELA,.35])}}
 /* cintas de oración a la deriva */
 for(let i=0;i<5;i++){const X=rnd()*W,Y=rnd()*H,a=rnd()*6;alfa(x,.5,()=>cu(x,X,Y,X+Math.cos(a)*20,Y+Math.sin(a)*20+8,X+Math.cos(a)*36,Y+Math.sin(a)*36,.8,rnd()<.5?'#5a3e7a':'#6a5a2a'))}
 light(x,W,H,pools,.45);return c};
/* sector 3 · la migración */
const esp3A=s=>{const rnd=rngE(s*131+523),[c,x]=cv2(W,H),pools=[];fondoEsp(x,rnd,NEB[6]);
 /* la manada en fila: de cerca (grandes) a lejos (pequeños), siguiendo una curva */
 const inv=rnd()<.5,P0=[inv?W+50:-50,H*.85],P1=[W*.5,-H*.15+rnd()*40],P2=[inv?-10:W+10,H*.62];const B=t=>[(1-t)**2*P0[0]+2*(1-t)*t*P1[0]+t*t*P2[0],(1-t)**2*P0[1]+2*(1-t)*t*P1[1]+t*t*P2[1]];
 for(let t=0;t<=1;t+=.004){const[X,Y]=B(t);if(rnd()<.5)alfa(x,.5,()=>re(x,X+(rnd()-.5)*30*(1-t),Y+(rnd()-.5)*30*(1-t),.6,.6,'#2a4a60'))}
 for(let i=0;i<10;i++){const t=.06+i*.095+(rnd()-.5)*.02,[X,Y]=B(t),[X2,Y2]=B(t+.01),a=Math.atan2(Y2-Y,X2-X),L=46*(1-t)+8,off=(rnd()-.5)*30*(1-t);
  leviatanLejos(x,X-Math.sin(a)*off,Y+Math.cos(a)*off,L,a,'#0e1822','#162434',AZ,pools);if(rnd()<.35)leviatanLejos(x,X-Math.sin(a)*(off+L*.6),Y+Math.cos(a)*(off+L*.6),L*.4,a,'#0e1822','#162434',AZ)}
 light(x,W,H,pools,.45);return c};
const esp3B=s=>{const rnd=rngE(s*131+557),[c,x]=cv2(W,H),pools=[];fondoEsp(x,rnd,NEB[6],[W*.2,H*.7],[W*.75,H*.75]);
 /* el costado de un leviatán que pasa muy cerca, por arriba: el ojo, las aletas, los percebes y las cicatrices */
 const d=rnd()<.5?1:-1,cy=-40-rnd()*20;el(x,W/2,cy,W*.75,120,'#0c141c');x.strokeStyle='#18242e';x.lineWidth=2;x.beginPath();x.ellipse(W/2,cy,W*.75,120,0,.25,2.9);x.stroke();
 for(let i=0;i<7;i++){const X=60+i*90+rnd()*20;alfa(x,.6,()=>{x.strokeStyle='#121c26';x.lineWidth=1;x.beginPath();x.moveTo(X,cy+60);x.quadraticCurveTo(X+10,cy+90,X+4,cy+112);x.stroke()})}
 const fx=W/2-d*120;x.fillStyle='#0c141c';x.beginPath();x.moveTo(fx-30,cy+110);x.quadraticCurveTo(fx-d*10,cy+190,fx-d*70,cy+200);x.quadraticCurveTo(fx-d*40,cy+150,fx+30,cy+110);x.fill();x.strokeStyle='#18242e';x.lineWidth=.8;x.stroke();
 const ox=W/2+d*210,oy=cy+88;el(x,ox,oy,16,9,'#070a0e');el(x,ox,oy,10,6,'#0e2a3a');el(x,ox+d*2,oy,4,4,'#1e5a70');el(x,ox+d*2,oy,1.6,1.6,AZ);pools.push([ox,oy,40,AZ,.45]);
 for(let k=0;k<6;k++){const X=W/2-d*40+(rnd()-.5)*300,Y=cy+100+rnd()*14;for(let i=0;i<4;i++){x.fillStyle=i%2?'#1e262c':'#262e34';x.beginPath();x.arc(X+(rnd()-.5)*10,Y+(rnd()-.5)*5,1+rnd()*1.5,0,6.283);x.fill()}}
 for(let k=0;k<3;k++){const X=80+rnd()*(W-160),Y=cy+80+rnd()*26;alfa(x,.7,()=>{ln(x,X,Y,X+10,Y+5,1,'#2a3640');re(x,X+9,Y+4,1.4,1.4,'#5a4a36')})}
 /* su cría, debajo */
 leviatanLejos(x,W/2+d*(60+rnd()*80),H*.62+rnd()*30,30,d>0?0:Math.PI,'#0e1822','#18283a',AZ,pools);
 light(x,W,H,pools,.45);return c};
/* sector 4 · el cementerio */
const esp4A=s=>{const rnd=rngE(s*131+601),[c,x]=cv2(W,H),pools=[];fondoEsp(x,rnd,NEB[7]);
 /* una columna vertebral del tamaño de una cordillera, que se aleja en curva */
 const inv=rnd()<.5,P0=[inv?W+30:-30,H*.2+rnd()*30],P1=[W*.5,H*.95],P2=[inv?W*.08:W*.92,H*.1];const B=t=>[(1-t)**2*P0[0]+2*(1-t)*t*P1[0]+t*t*P2[0],(1-t)**2*P0[1]+2*(1-t)*t*P1[1]+t*t*P2[1]];
 for(let i=0;i<26;i++){const t=i/26,[X,Y]=B(t),[X2,Y2]=B(t+.01),a=Math.atan2(Y2-Y,X2-X),r=16*(1-t*.7);if(rnd()<.08)continue;
  x.save();x.translate(X,Y);x.rotate(a);x.fillStyle='#16161b';x.beginPath();x.moveTo(-2,-r*.5);x.lineTo(-r*.4,-r*2.2);x.lineTo(r*.3,-r*2.1);x.lineTo(2,-r*.5);x.fill();
  for(const sg of[-1,1]){x.beginPath();x.moveTo(-r*.2,sg*r*.3);x.lineTo(-r*.5,sg*r*1.7);x.lineTo(r*.3,sg*r*1.6);x.lineTo(r*.3,sg*r*.3);x.fill()}
  x.fillStyle='#1c1c22';x.beginPath();x.ellipse(0,0,r*.5,r*.62,0,0,6.283);x.fill();x.strokeStyle='#30303a';x.lineWidth=.6;x.beginPath();x.ellipse(0,0,r*.5,r*.62,0,3.4,5.6);x.stroke();x.restore()}
 for(let i=0;i<6;i++){const X=rnd()*W,Y=rnd()*H,r=3+rnd()*6;x.fillStyle='#141418';x.beginPath();x.ellipse(X,Y,r,r*.7,rnd()*3,0,6.283);x.fill();x.strokeStyle='#22222a';x.lineWidth=.5;x.stroke()}
 for(let i=0;i<4;i++){const X=rnd()*W,Y=rnd()*H;x.fillStyle='#3a98c0';x.fillRect(X,Y,.8,1.2);pools.push([X,Y,12,AZ,.3])}
 light(x,W,H,pools,.45);return c};
const esp4B=s=>{const rnd=rngE(s*131+643),[c,x]=cv2(W,H),pools=[];fondoEsp(x,rnd,NEB[7],[W*.3,H*.7],[W*.4,H*.3]);
 /* un astro muerto, pálido, con un anillo hecho de polvo de hueso */
 const der=rnd()<.5,PX=der?W-40:40,PY=H*.3+rnd()*30,PR=120,inc=.28,ang=der?-.32:.32;
 const anillo=(delante)=>{const a0=delante?0:Math.PI,a1=delante?Math.PI:2*Math.PI;
  for(let r=PR*1.35;r<PR*2.25;r+=2.2){const v=Math.sin((r-PR*1.35)/(PR*.9)*Math.PI);alfa(x,.18+.3*v*(.6+.4*Math.sin(r*.7)),()=>{x.strokeStyle=r%9<4?'#2a2a30':'#34343a';x.lineWidth=1.6;x.beginPath();x.ellipse(PX,PY,r,r*inc,ang,a0,a1);x.stroke()})}
  for(let i=0;i<900;i++){const t=a0+rnd()*Math.PI,r=PR*1.35+rnd()*PR*.9,ex=Math.cos(t)*r,ey=Math.sin(t)*r*inc;
  const X=PX+ex*Math.cos(ang)-ey*Math.sin(ang),Y=PY+ex*Math.sin(ang)+ey*Math.cos(ang);x.fillStyle=['#2a2a2e','#3a3a40','#4a4a50'][rnd()*3|0];x.fillRect(X,Y,rnd()<.06?1.4:.6,rnd()<.06?1:.6)}};
 anillo(false);pixR(x,PX-PR,PY-PR,PR*2,PR*2,(X,Y,i,j)=>{const dx=X-PX,dy=Y-PY,d=Math.hypot(dx,dy);if(d>PR)return null;const l=(-dx*(der?1:-1)*.2-dy)/(PR*2)+.4-d/PR*.35+Math.sin(dx*.08+dy*.03)*.04;const v=Math.max(0,Math.min(2.99,l*3));let k=v|0;if(dith(i,j,v-k)&&k<2)k++;return d>PR-1?'#0a0c10':['#141416','#1a1a1e','#222226'][k]});
 for(let k=0;k<6;k++){const a=rnd()*6.28,d=rnd()*PR*.8;x.strokeStyle='#121214';x.lineWidth=1;x.beginPath();x.ellipse(PX+Math.cos(a)*d,PY+Math.sin(a)*d,4+rnd()*8,3+rnd()*5,0,0,6.283);x.stroke()}
 anillo(true);
 for(let i=0;i<7;i++){const X=rnd()*W,Y=rnd()*H,L=8+rnd()*20,a=rnd()*6.28;x.strokeStyle='#18181c';x.lineWidth=2.4;x.beginPath();x.moveTo(X,Y);x.lineTo(X+Math.cos(a)*L,Y+Math.sin(a)*L);x.stroke();x.strokeStyle='#26262c';x.lineWidth=.6;x.stroke()}
 for(let i=0;i<5;i++){const X=rnd()*W,Y=rnd()*H;x.fillStyle='#3a98c0';x.fillRect(X,Y,.8,1);pools.push([X,Y,10,AZ,.3])}
 light(x,W,H,pools,.45);return c};
const ESP=[['La Corriente de los Ecos',4,{n:'La corriente',d:'La corriente se ve: líneas azuladas que arrastran polvo en diagonal y anillos de eco donde canta un leviatán. Pocos huesos.',f:esp1A},{n:'El cráneo a la deriva',d:'Un cráneo de leviatán enorme, cortado por el borde, con un brillo azul en los ojos; su columna se aleja entre la escarcha.',f:esp1B}],
 ['El Santuario de los Cantores',5,{n:'El lomo de cerca',d:'El lomo de un leviatán dormido cruza la parte de abajo con una ciudad-templo encima, de luces violetas y doradas.',f:esp2A},{n:'El camino de faroles',d:'Dos hileras de faroles dorados llevan a una nave-templo con vidriera y anillos de canto; cintas de oración a la deriva.',f:esp2B}],
 ['La Migración',6,{n:'La manada en fila',d:'Diez leviatanes nadan en fila por una curva, de cerca a lejos, con sus crías y la estela de la migración.',f:esp3A},{n:'El costado que pasa',d:'Un leviatán pasa tan cerca que solo se ve su costado por arriba: el ojo azul, una aleta, percebes y arpones viejos. Su cría nada debajo.',f:esp3B}],
 ['El Cementerio',7,{n:'La columna',d:'Una columna vertebral del tamaño de una cordillera se aleja en curva por todo el cielo; algún cristal azul suelto.',f:esp4A},{n:'El anillo de marfil',d:'Un astro muerto y pálido con un anillo hecho de polvo de hueso que lo rodea; huesos sueltos alrededor.',f:esp4B}]];
ESP.forEach(([nom,est,A,B],i)=>ESCENARIOS.push({camp:'leviatan',tipo:'espacio',id:'esp'+(i+1),n:'Sector '+(i+1)+' · '+nom,
 rol:`Dónde sale: los combates en el espacio del sector ${i+1} (emboscadas, pecios, patrullas${i===1?', la insignia de Ámbar':i===2?', las Fauces':i===3?', el Leviatán Anciano':''}) y el fondo del mapa. Hoy: estilo ${est}.`,
 actual:s=>escenaEspacio(est,'emboscada',s),alts:{a:A,b:B}}));
})();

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
function grietas(x,pools){for(const[X,Y]of CRACKS){if(MOTOR.tinta)x.canvas._gr=1;else for(let k=-14;k<15;k++){x.fillStyle='#120810';x.fillRect(X+k,Y+Math.round(Math.sin(k*.5)*3),2,3)}pools.push([X,Y,30,'#b07bff',.4])}}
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
const M={};for(const e of ESCENARIOS)M[e.camp+'.'+e.id]=e;return M})();
