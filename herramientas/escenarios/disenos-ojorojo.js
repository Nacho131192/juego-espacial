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
function grietas(x,pools,col='#120810'){for(const[X,Y]of CRACKS){for(let k=-14;k<15;k++){x.fillStyle=col;x.fillRect(X+k,Y+Math.round(Math.sin(k*.5)*3),2,3)}pools.push([X,Y,30,GEO,.4])}}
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
