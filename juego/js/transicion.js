/* La Sombra del Leviatán: animaciones del cambio de sector
   1) Caída del jefe (en el combate): cámara lenta, cadena de explosiones, destello, onda expansiva y sello.
   2) Carta de navegación: el sector conquistado recibe su sello, la ruta se traza hasta el siguiente y la vista se acerca.
   3) Salto hiperespacial: las estrellas se estiran, túnel con los colores del nuevo sector y llegada con su nombre.
   La carta y el salto van seguidos y se pueden saltar tocando: el primer toque lleva a la llegada, el segundo termina. */

/* ---------- 1) caída del jefe ---------- */
/* los que la historia dice que no mueren (Ojo Rojo, Hask, Ámbar, Venn y el Cazador del Comprador) no estallan: escapan heridos.
   Las naves insignia de Hask no están: esas arden y él sale en su lanzadera, que el combate ya cuenta por su lado */
const HUYEN=['ojo','ojorec','ojorec2','haskarm','ambar','corbetavenn','vennarmadura','cazadorJ'];
function empezarCaida(e){const lug=!!e.E.lug;C.caida={x:e.x,y:e.y,k:e.sk||e.k,t:0,dur:lug?1.6:2.6,lento:lug?.5:.9,sig:0,final:0,onda:0,lug,huye:HUYEN.includes(e.k)&&!lug,fuga:0,
  dir:e.x<CW/2?-1:1,
  nombre:e.E.n.split(',')[0],fem:['brasa','escarcha','centinela','reina'].includes(e.k)};C.finJefe=C.t+C.caida.dur+1.7}
/* devuelve el dt que usa el combate: más lento al principio de la caída */
function tiempoCaida(dt){const K=C.caida;if(!K)return dt;const d=K.t<K.lento?dt*.4:dt;K.t+=d;
 if(!K.final){K.sig-=d;C.shake=Math.max(C.shake,.08);
  if(K.sig<=0){K.sig=.11+Math.random()*.06;const s=spr[K.k]&&spr[K.k][0],w=s?s.width*.4:30,h=s?s.height*.4:30;boom(K.x+(Math.random()-.5)*w*2,K.y+(Math.random()-.5)*h*2,22+Math.random()*16);C.fx.push({x:K.x+(Math.random()-.5)*w*1.6,y:K.y+(Math.random()-.5)*h*1.6,vx:0,vy:0,life:.18,col:'#fff2c0',big:1});sfx('explosion',K.x)}
  if(K.t>=K.dur){K.final=1;if(K.huye){K.destello=.25;boom(K.x,K.y,40);C.shake=.3;sfx('salto',K.x)}else{K.destello=.7;boom(K.x,K.y,90);C.shake=.6;sfx('explosionG',K.x)}mostrarSello(K)}}
 else{K.onda+=d*320;if(K.destello>0)K.destello-=d;if(K.huye)K.fuga+=d}
 return d}
function dibujaCaida(g){const K=C.caida;if(!K)return;
 if(!K.final){const s=spr[K.k],fl=flash[K.k];if(s){const im=(C.t*14|0)%7===0&&fl&&!OPC.calma?fl[0]:s[0],jx=(Math.random()-.5)*4,jy=(Math.random()-.5)*4;g.drawImage(im,(K.x-im.width/2+jx)|0,(K.y-im.height/2+jy)|0)}}
 else if(K.huye){/* retrocede herido y escapa: humo, chispas y una estela que se pierde por el borde */
  const s=spr[K.k],u=K.fuga,v=u*u*520,X=K.x+K.dir*v*.5,Y=K.y-v;
  if(s&&Y>-s[0].height){const im=s[0];for(let i=1;i<=4;i++){g.globalAlpha=.16*(5-i)/4;g.drawImage(im,(X-K.dir*i*v*.035-im.width/2)|0,(Y+i*v*.07-im.height/2)|0)}g.globalAlpha=1;g.drawImage(im,(X-im.width/2+(Math.random()-.5)*2)|0,(Y-im.height/2)|0);
   for(let i=0;i<5;i++){g.fillStyle=i%2?'#ff9a3c':'#4a4e56';g.globalAlpha=.7;g.fillRect((X+(Math.random()-.5)*im.width*.6)|0,(Y+im.height*.2+Math.random()*im.height*.5)|0,2,2)}g.globalAlpha=1}
  if(K.destello>0){g.globalAlpha=fogonazo(Math.min(1,K.destello*1.4));g.fillStyle='#fff8e8';g.fillRect(0,0,CW,CH);g.globalAlpha=1}}
 else{if(K.onda<CW){const a=Math.max(0,1-K.onda/CW);g.strokeStyle='#ffe0a0';g.globalAlpha=a;g.lineWidth=3;g.beginPath();g.ellipse(K.x,K.y,K.onda,K.onda*.7,0,0,6.283);g.stroke();
   g.strokeStyle='#ff7a3a';g.lineWidth=1;g.beginPath();g.ellipse(K.x,K.y,K.onda*.8,K.onda*.56,0,0,6.283);g.stroke();g.globalAlpha=1}
  if(K.destello>0){g.globalAlpha=fogonazo(Math.min(1,K.destello*1.4));g.fillStyle='#fff8e8';g.fillRect(0,0,CW,CH);g.globalAlpha=1}}}
/* sello que cae de golpe sobre la pantalla */
function mostrarSello(K){const hud=UI.querySelector('.hud');if(!hud)return;const d=document.createElement('div');d.className='sello'+(K.lug?' peq':'');
 d.innerHTML=`<b>¡${K.nombre} ${K.huye?'huye':K.fem?'derrotada':'derrotado'}!</b><span>${K.lug?'Élite abatida':'Sector '+C.cfg.sector+' superado'}</span>`;hud.appendChild(d)}

/* ---------- 2 y 3) carta de navegación y salto hiperespacial ---------- */
const ROMANOS=['','I','II','III','IV','V','VI'];
/* sitio de cada sector en la carta de navegación: con tres, los de siempre; con más, en zigzag de izquierda a derecha */
const posCarta=n=>n===3?[[120,236],[322,140],[520,214]]:Array.from({length:n},(_,i)=>[120+i*400/(n-1),i%2?140:226]);
/* la luz de la carta en cada campaña: [color, color claro, caras encendidas del cristal] */
const LUZ_CARTA={ojorojo:['#ff4d6d','#ffd0d8',{}],leviatan:['#7fe3ff','#f0ffff',{5:'f'}],enjambre:['#7dff9a','#dcffe4',{2:'v'}],velo:['#6ea0ff','#dce6ff',{4:'b'}],arca:['#ffd86a','#fff6d0',{0:'o',2:'o',3:'o',4:'o',5:'o'}]};
const luzCampana=()=>LUZ_CARTA[P&&P.campana]||LUZ_CARTA.ojorojo;
function transicionSector(de,a,cb){const[c,x]=cv2(W,H);c.className='cine-trans';JUEGO.appendChild(c);escena='transicion';
 const S=sectoresDe(),pos=posCarta(S.length),T_PROY=1.9,T_CARTA=3.6,T_HIPER=3,T_LLEGA=2.6,TOT=T_PROY+T_CARTA+T_HIPER+T_LLEGA,camp=(P&&P.campana)||'ojorojo',[LC,LC2,CARAS]=luzCampana();
 const est=Array.from({length:140},()=>({x:Math.random()*W,y:Math.random()*H,z:.3+Math.random()*1.7}));
 const tunel=Array.from({length:170},()=>({a:Math.random()*6.283,d:Math.random(),v:.4+Math.random()*.8,c:Math.random()*3|0}));
 const nave=spr.ship&&spr.ship[0],fondoN=escenaEspacio(estiloSector(a),'mapa',a),col=S[a-1].pc;
 let t0=performance.now(),salto=0,vivo=1,sonoS=0,sonoL=0,sonoP=0;
 const cerrar=()=>{if(!vivo)return;vivo=0;c.remove();removeEventListener('keydown',tecla);cb()};
 const toque=()=>{const t=(performance.now()-t0)/1000+salto;if(t<T_PROY+T_CARTA+T_HIPER)salto+=T_PROY+T_CARTA+T_HIPER-t;else cerrar()};
 const tecla=e=>{if([' ','Enter','Escape'].includes(e.key)){e.preventDefault();toque()}};
 c.addEventListener('pointerdown',toque);addEventListener('keydown',tecla);
 const ease=k=>k<0?0:k>1?1:k*k*(3-2*k);
 /* la Carta del Vacío, con las caras de la campaña. Si el reproductor de cinemáticas no está, un rombo */
 const cristal=(cx,cy,rad,ang)=>{if(window.CINE&&CINE.gema)CINE.gema(x,cx,cy,rad,ang,{grietas:camp==='ojorojo'?0:camp==='arca'?.22:1,rojaOn:camp==='ojorojo'?1:0,caras:camp==='ojorojo'?undefined:{1:'n',6:'n',...CARAS}});else{x.fillStyle=LC;x.beginPath();x.moveTo(cx,cy-rad*1.4);x.lineTo(cx+rad,cy);x.lineTo(cx,cy+rad*1.7);x.lineTo(cx-rad,cy);x.fill()}};
 const haloC=(cx,cy,r,a)=>{const g=x.createRadialGradient(cx,cy,0,cx,cy,r);g.addColorStop(0,LC);g.addColorStop(1,LC+'00');x.globalAlpha=a;x.fillStyle=g;x.fillRect(cx-r,cy-r,r*2,r*2);x.globalAlpha=1};
 /* P01 · la carta proyecta: el cristal se eleva de la consola y abre el mapa en el aire */
 function proyecta(t){const k=ease(t/1.1),cy=H*.72-k*46,ab=ease((t-.7)/1.1);x.fillStyle='#05070a';x.fillRect(0,0,W,H);
  x.fillStyle='#0c1016';x.fillRect(0,H*.8,W,H*.2);x.fillStyle='#1c2430';x.fillRect(0,H*.8,W,1);for(let i=0;i<9;i++){x.fillStyle=i%3?'#141a22':'#1a222c';x.fillRect(30+i*68,H*.84,44,8);x.fillStyle=(t*3+i|0)%4?'#243040':LC;x.fillRect(34+i*68,H*.84+2,4,2)}
  x.save();x.globalCompositeOperation='lighter';haloC(W/2,cy,90+k*40,.5);if(ab>0){x.globalAlpha=.16*ab;x.fillStyle=LC;x.beginPath();x.moveTo(W/2,cy-14);x.lineTo(W/2-ab*300,0);x.lineTo(W/2+ab*300,0);x.fill();x.globalAlpha=.5*ab;x.fillRect(W/2-ab*300,0,ab*600,1)}x.restore();
  cristal(W/2,cy,20,t*.9);if(t>T_PROY-.3){x.globalAlpha=ease((t-(T_PROY-.3))/.3);x.fillStyle='#05070a';x.fillRect(0,0,W,H);x.globalAlpha=1}}
 const texto=(t,px,X,Y,colr,fuente='"Jersey 10"',al='center')=>{x.font=`${px}px ${fuente}`;x.textAlign=al;x.fillStyle='#030405';x.fillText(t,X+1,Y+1);x.fillStyle=colr;x.fillText(t,X,Y)};
 function carta(t){/* cámara: se acerca al sector de destino al final */
  const z=1+ease((t-2.2)/1.4)*2.4,[fx,fy]=pos[a-1];x.fillStyle='#05070a';x.fillRect(0,0,W,H);x.save();x.translate(W/2,H/2);x.scale(z,z);x.translate(-(W/2+(fx-W/2)*ease((t-2.2)/1.4)),-(H/2+(fy-H/2)*ease((t-2.2)/1.4)));
  x.strokeStyle='#0f1820';x.lineWidth=.5;for(let X=0;X<=W;X+=32){x.beginPath();x.moveTo(X,0);x.lineTo(X,H);x.stroke()}for(let Y=0;Y<=H;Y+=32){x.beginPath();x.moveTo(0,Y);x.lineTo(W,Y);x.stroke()}
  for(const s of est){x.fillStyle=s.z>1.4?'#9aa6b2':'#3a4450';x.fillRect(s.x,s.y,.6,.6)}
  /* rutas: las ya recorridas firmes, la nueva se dibuja punteada poco a poco */
  for(let i=0;i<S.length-1;i++){const[x0,y0]=pos[i],[x1,y1]=pos[i+1];let k=i+1<de?1:i+1===de?ease((t-.9)/1.2):0;if(!k&&i+1>de){x.setLineDash([2,4]);x.strokeStyle='#26323c';x.lineWidth=1;x.beginPath();x.moveTo(x0,y0);x.lineTo(x1,y1);x.stroke();x.setLineDash([]);continue}
   x.setLineDash([4,3]);x.strokeStyle=LC;x.lineWidth=1.2;x.beginPath();x.moveTo(x0,y0);x.lineTo(x0+(x1-x0)*k,y0+(y1-y0)*k);x.stroke();x.setLineDash([])}
  /* sectores */
  S.forEach((s,i)=>{const[X,Y]=pos[i],g=x.createRadialGradient(X-4,Y-4,1,X,Y,14);g.addColorStop(0,s.pc[2]);g.addColorStop(.6,s.pc[0]);g.addColorStop(1,'#0a0c10');
   x.fillStyle=g;x.beginPath();x.arc(X,Y,12,0,6.283);x.fill();x.strokeStyle=i+1===a?LC:'#2c3a46';x.lineWidth=1;x.beginPath();x.arc(X,Y,18+(i+1===a?Math.sin(t*5)*1.5:0),0,6.283);x.stroke();
   /* el Arca: los sectores son anillos alrededor de la puerta, y giran */
   if(camp==='arca')for(let r=0;r<2;r++){x.strokeStyle=LC+(i+1===a?'aa':'44');x.lineWidth=.6;x.setLineDash([3,5]);x.lineDashOffset=t*(r?-9:7);x.beginPath();x.ellipse(X,Y,26+r*8,10+r*4,r?.5:-.4,0,6.283);x.stroke();x.setLineDash([]);x.lineDashOffset=0}
   texto('SECTOR '+ROMANOS[i+1],7,X,Y+31,'#7a8794','Silkscreen');texto(s.n,12,X,Y+44,i+1<=de?'#cfd8e0':'#7a8794');
   /* sello de conquista: los anteriores ya puestos, el recién vencido cae ahora */
   const ks=i+1<de?1:i+1===de?ease((t-.3)/.35):0;if(ks>0){const sc=1+(1-ks)*1.8;x.save();x.translate(X,Y);x.rotate(-.35);x.scale(sc,sc);x.globalAlpha=ks;x.strokeStyle='#ff4d6d';x.lineWidth=2;
    x.strokeRect(-17,-7,34,14);x.font='7px Silkscreen';x.textAlign='center';x.fillStyle='#ff4d6d';x.fillText('VENCIDO',0,3);x.restore();x.globalAlpha=1}});
  /* la nave recorre la ruta nueva */
  const kn=ease((t-1.3)/1.1),[x0,y0]=pos[de-1],[x1,y1]=pos[a-1];
  /* lo propio de cada campaña: la corriente y sus leviatanes, la marea violeta, la niebla que tapa el destino */
  if(camp==='leviatan'){const an=Math.atan2(y1-y0,x1-x0),L=Math.hypot(x1-x0,y1-y0);x.save();x.translate(x0,y0);x.rotate(an);x.globalAlpha=.3;x.fillStyle=LC;for(let i=0;i<3;i++)x.fillRect(0,-7+i*6+Math.sin(t*2+i)*1.5,L,1.2);x.globalAlpha=.8;x.fillStyle='#0a141c';for(let i=0;i<3;i++){const u=((t*.16+i/3)%1)*L,yy=-9+i*8;x.beginPath();x.ellipse(u,yy,9,2.6,0,0,6.283);x.fill();x.beginPath();x.moveTo(u-8,yy);x.lineTo(u-14,yy-3);x.lineTo(u-14,yy+3);x.fill()}x.restore();x.globalAlpha=1}
  if(camp==='enjambre'){x.fillStyle='#9a6af0';for(let i=0;i<60;i++){const u=i/60,av=ease(t/3.4)*90+Math.sin(u*40+t)*8+((i*7919)%13);x.globalAlpha=.16;x.beginPath();x.arc(W-av+((i*31)%40),u*H,14+((i*13)%9),0,6.283);x.fill()}x.globalAlpha=1}
  if(camp==='velo'){const nb=1-ease((t-1.9)/.6);if(nb>0)for(let i=0;i<9;i++){x.globalAlpha=.5*nb;x.fillStyle=i%2?'#c8d8ec':'#9ab6d6';x.beginPath();x.arc(x1+Math.cos(i*.7+t*.3)*14,y1+Math.sin(i*1.3+t*.2)*12,13+(i%3)*3,0,6.283);x.fill()}x.globalAlpha=1}
  if(t>1.1){const X=x0+(x1-x0)*kn,Y=y0+(y1-y0)*kn,an=Math.atan2(y1-y0,x1-x0);x.save();x.translate(X,Y);x.rotate(an);x.fillStyle=LC;x.beginPath();x.moveTo(6,0);x.lineTo(-4,-3.5);x.lineTo(-2,0);x.lineTo(-4,3.5);x.fill();x.fillStyle='#ffb35a';x.fillRect(-6,-.6,2,1.2);x.restore()}
  x.restore();
  /* el mapa es de luz: lo proyecta el cristal, que queda abajo */
  x.save();x.globalCompositeOperation='lighter';x.globalAlpha=.07+.02*Math.sin(t*7);x.fillStyle=LC;x.fillRect(0,0,W,H);x.globalAlpha=.1;x.beginPath();x.moveTo(W/2,H-18);x.lineTo(0,H*.5);x.lineTo(W,H*.5);x.fill();x.restore();haloC(W/2,H-16,44,.5);cristal(W/2,H-16,9,t*.9);
  texto('LA CARTA DEL VACÍO',8,W/2,26,LC,'Silkscreen');texto('Rumbo al sector '+ROMANOS[a],14,W/2,44,LC2);
  if(t>3.2){x.globalAlpha=ease((t-3.2)/.4);x.fillStyle='#000';x.fillRect(0,0,W,H);x.globalAlpha=1}}
 function hiper(u){/* u: 0..T_HIPER */const vel=u<.7?ease(u/.7)*.4:u<2.6?1:1.4,tun=ease((u-.6)/.6);
  x.fillStyle='#030406';x.fillRect(0,0,W,H);const vx=W*.62,vy=H/2;
  /* estrellas que se estiran */
  for(const s of est){s.x-=(.4+vel*28)*s.z;if(s.x<-40){s.x=W+Math.random()*40;s.y=Math.random()*H}const L=1+vel*40*s.z;x.globalAlpha=(1-tun*.7);x.strokeStyle=s.z>1.3?'#dfe8f0':'#6a7888';x.lineWidth=s.z>1.3?1:.6;x.beginPath();x.moveTo(s.x,s.y);x.lineTo(s.x+L,s.y);x.stroke()}x.globalAlpha=1;
  /* túnel con los colores del sector de destino */
  if(tun>0){const gl=x.createRadialGradient(vx,vy,0,vx,vy,W*.45);gl.addColorStop(0,col[2]);gl.addColorStop(.25,col[0]+'88');gl.addColorStop(1,'#00000000');x.globalAlpha=tun*(.55+.15*Math.sin(u*9));x.fillStyle=gl;x.fillRect(0,0,W,H);x.globalAlpha=1;
   for(const r of tunel){r.d+=r.v*.02*(1+tun*2);if(r.d>1)r.d-=1;const d0=r.d*r.d*W*.9,d1=d0+14+r.d*130,ca=Math.cos(r.a),sa=Math.sin(r.a)*.62;x.globalAlpha=tun*Math.min(1,r.d*3);x.strokeStyle=r.c===2&&r.v>1?'#ffffff':col[r.c];x.lineWidth=.8+r.d*3.2;
    x.beginPath();x.moveTo(vx+ca*d0,vy+sa*d0);x.lineTo(vx+ca*d1,vy+sa*d1);x.stroke()}
   for(let k=0;k<3;k++){const rr=((u*.9+k/3)%1);x.globalAlpha=tun*(1-rr)*.85;x.strokeStyle=col[2];x.lineWidth=1+rr*3;x.beginPath();x.ellipse(vx,vy,rr*W*.7,rr*H*.7,0,0,6.283);x.stroke()}x.globalAlpha=1}
  /* la nave, temblando, con las toberas a tope */
  if(nave){const sx=170+Math.sin(u*40)*vel*1.4,sy=vy+Math.cos(u*33)*vel*1.4,k=1;x.save();x.translate(sx,sy);x.rotate(Math.PI/2);
   const fl=10+vel*34+Math.random()*6;x.fillStyle='#7fd8ff';x.globalAlpha=.85;x.fillRect(-6,nave.height*k/2-2,4,fl);x.fillRect(2,nave.height*k/2-2,4,fl);x.fillStyle='#ffffff';x.fillRect(-5,nave.height*k/2-2,2,fl*.6);x.fillRect(3,nave.height*k/2-2,2,fl*.6);x.globalAlpha=1;
   x.drawImage(nave,-nave.width*k/2,-nave.height*k/2,nave.width*k,nave.height*k);x.restore()}
  if(u>2.55){x.globalAlpha=fogonazo(ease((u-2.55)/.45));x.fillStyle='#fffaf0';x.fillRect(0,0,W,H);x.globalAlpha=1}}
 function llegada(v){/* v: 0..T_LLEGA */x.drawImage(fondoN,0,0,W,H);
  if(nave){const k=.62,X=60+ease(v/1.2)*150,Y=H*.6;x.save();x.translate(X,Y);x.rotate(Math.PI/2);x.drawImage(nave,-nave.width*k/2,-nave.height*k/2,nave.width*k,nave.height*k);x.restore()}
  const nom=S[a-1].n,n=Math.min(nom.length,Math.floor(Math.max(0,v-.35)*22));
  x.fillStyle='#05070acc';x.fillRect(W*.36,H*.3,W*.58,H*.36);x.strokeStyle='#2c3a46';x.lineWidth=1;x.strokeRect(W*.36+.5,H*.3+.5,W*.58-1,H*.36-1);x.fillStyle=col[0];x.fillRect(W*.36,H*.3,3,H*.36);
  texto('SECTOR '+ROMANOS[a],8,W*.39,H*.3+24,col[2],'Silkscreen','left');texto(nom.slice(0,n)+(n<nom.length&&(v*8|0)%2?'_':''),30,W*.39,H*.3+56,'#e8eef2','"Jersey 10"','left');
  if(v>1.1){x.globalAlpha=ease((v-1.1)/.5);texto(S[a-1].d,11,W*.39,H*.3+80,'#9aa6b2','"Jersey 10"','left');x.globalAlpha=1}
  if(v<.5){x.globalAlpha=fogonazo(1-v/.5);x.fillStyle='#fffaf0';x.fillRect(0,0,W,H);x.globalAlpha=1}
  if(v>T_LLEGA-.35){x.globalAlpha=ease((v-(T_LLEGA-.35))/.35);x.fillStyle='#000';x.fillRect(0,0,W,H);x.globalAlpha=1}}
 function paso(){if(!vivo)return;const t=(performance.now()-t0)/1000+salto;
  try{if(t<T_PROY){if(!sonoP){sonoP=1;if(window.CINE&&CINE.motivo)CINE.motivo(.06)}proyecta(t)}else if(t<T_PROY+T_CARTA)carta(t-T_PROY);else if(t<T_PROY+T_CARTA+T_HIPER){if(!sonoS){sonoS=1;sfx('salto')}hiper(t-T_PROY-T_CARTA)}else{if(!sonoL){sonoL=1;sfx('nivel')}llegada(t-T_PROY-T_CARTA-T_HIPER)}}catch(e){console.error(e);cerrar();return}
  if(t>=TOT){cerrar();return}requestAnimationFrame(paso)}
 requestAnimationFrame(paso)}

/* ---------- victoria final: el Acorazado partido en dos, fuegos artificiales y título ---------- */
function cinematicaVictoria(cb){const[c,x]=cv2(W,H);c.className='cine-trans';JUEGO.appendChild(c);escena='transicion';
 const TOT=9.2,ac=spr.acorazado&&spr.acorazado[0],nave=spr.ship&&spr.ship[0],fondo=escenaEspacio(3,'jefe',1);
 const est=Array.from({length:120},()=>({x:Math.random()*W,y:Math.random()*H,z:.3+Math.random()*1.5}));
 const restos=Array.from({length:40},()=>({x:W*.62+(Math.random()-.5)*60,y:H*.38+(Math.random()-.5)*40,vx:(Math.random()-.5)*50,vy:(Math.random()-.5)*36,r:Math.random()*6,vr:(Math.random()-.5)*4,s:1+Math.random()*3,c:['#5a5e66','#3a3e46','#8a7a5a'][Math.random()*3|0]}));
 const fuegos=[],COL=['#e0a040','#ffd34d','#ff4d6d','#6cc8dc','#5cff9a','#b07bff'];let sigF=2.6;
 let t0=performance.now(),salto=0,vivo=1,ult=0,sonido={};
 const cerrar=()=>{if(!vivo)return;vivo=0;c.remove();removeEventListener('keydown',tecla);cb()};
 const toque=()=>{const t=(performance.now()-t0)/1000+salto;if(t<6.2)salto+=6.2-t;else cerrar()};const tecla=e=>{if([' ','Enter','Escape'].includes(e.key)){e.preventDefault();toque()}};
 c.addEventListener('pointerdown',toque);addEventListener('keydown',tecla);
 const ease=k=>k<0?0:k>1?1:k*k*(3-2*k),una=(k,f)=>{if(!sonido[k]){sonido[k]=1;f()}};
 function paso(){if(!vivo)return;const t=(performance.now()-t0)/1000+salto,dt=Math.min(.05,t-ult);ult=t;
  try{x.drawImage(fondo,0,0,W,H);x.fillStyle='#05070a';x.globalAlpha=.35;x.fillRect(0,0,W,H);x.globalAlpha=1;
   for(const s of est){s.x-=s.z*6*dt;if(s.x<0)s.x+=W;x.fillStyle=s.z>1.2?'#dfe8f0':'#5a6878';x.fillRect(s.x,s.y,s.z>1.2?1:.6,s.z>1.2?1:.6)}
   /* el Acorazado se parte en dos mitades que se separan girando, con fuego en el corte */
   if(ac){const k=ease(t/5),cx=W*.62,cy=H*.38,hw=ac.width/2,sep=k*70,rot=k*.35;
    for(const[l,sg]of[[0,-1],[1,1]]){x.save();x.translate(cx+sg*(hw/2+sep),cy+sg*k*14);x.rotate(sg*rot);x.globalAlpha=1-ease((t-5.5)/1.5);
     x.drawImage(ac,l*hw,0,hw,ac.height,-hw/2,-ac.height/2,hw,ac.height);x.globalAlpha=1;
     if(t<5){for(let i=0;i<4;i++){const fx=-sg*hw/2+(Math.random()-.5)*6,fy=(Math.random()-.5)*ac.height*.8;x.fillStyle=['#ffd34d','#ff9a3c','#ff4d6d'][i%3];x.globalAlpha=.6+Math.random()*.4;x.fillRect(fx,fy,2+Math.random()*3,2+Math.random()*3)}x.globalAlpha=1}
     x.restore()}
    if(t<.25)una('boom',()=>sfx('explosionG'));if(t<.5){x.globalAlpha=fogonazo(1-t/.5);x.fillStyle='#fff8e8';x.fillRect(0,0,W,H);x.globalAlpha=1}}
   for(const r of restos){r.x+=r.vx*dt;r.y+=r.vy*dt;r.r+=r.vr*dt;x.save();x.translate(r.x,r.y);x.rotate(r.r);x.fillStyle=r.c;x.globalAlpha=1-ease((t-6)/2);x.fillRect(-r.s/2,-r.s/2,r.s,r.s*.6);x.restore()}x.globalAlpha=1;
   /* tu nave se aleja en primer plano */
   if(nave){const k=.9,X=-60+t*62,Y=H*.7+Math.sin(t*1.6)*4;x.save();x.translate(X,Y);x.rotate(Math.PI/2);x.fillStyle='#7fd8ff';x.globalAlpha=.8;const fl=12+Math.random()*5;x.fillRect(-6,nave.height*k/2-2,4,fl);x.fillRect(2,nave.height*k/2-2,4,fl);x.globalAlpha=1;
    x.drawImage(nave,-nave.width*k/2,-nave.height*k/2,nave.width*k,nave.height*k);x.restore()}
   /* fuegos artificiales de la tripulación */
   if(t>sigF&&t<8.4){sigF=t+.22+Math.random()*.35;const fx=60+Math.random()*(W-120),fy=40+Math.random()*(H*.5),col=COL[Math.random()*COL.length|0],n=44+Math.random()*24|0;
    for(let i=0;i<n;i++){const a=i/n*6.283,v=70+Math.random()*70;fuegos.push({x:fx,y:fy,vx:Math.cos(a)*v,vy:Math.sin(a)*v,v:1,col})}fuegos.push({x:fx,y:fy,vx:0,vy:0,v:.25,col:'#ffffff',big:1});sfx('escudo')}
   for(const f of fuegos){f.x+=f.vx*dt;f.y+=f.vy*dt;f.vy+=26*dt;f.vx*=.985;f.v-=dt*.55;if(f.v<=0)continue;x.globalAlpha=Math.min(1,f.v*1.4);x.fillStyle=f.col;const s=f.big?7*f.v*4:2.4;x.fillRect(f.x-s/2,f.y-s/2,s,s)}x.globalAlpha=1;
   for(let i=fuegos.length-1;i>=0;i--)if(fuegos[i].v<=0)fuegos.splice(i,1);
   /* título: las letras caen una a una y un brillo dorado las recorre */
   if(t>5.8){const txt='VICTORIA',px=58;x.font=`${px}px "Jersey 10"`;x.textAlign='center';const anch=x.measureText(txt).width,x0=W/2-anch/2;let xx=x0;
    una('fan',()=>sfx('victoria'));
    for(let i=0;i<txt.length;i++){const ch=txt[i],w=x.measureText(ch).width,k=ease((t-5.8-i*.08)/.35),y=H*.42-(1-k)*60;x.globalAlpha=k;
     x.fillStyle='#030405';x.fillText(ch,xx+w/2+3,y+3);const g=x.createLinearGradient(xx,y-px,xx+w,y);const br=((t-6.6)*.9)%1.6-.3,pr=(xx-x0)/anch;
     g.addColorStop(0,'#b07a20');g.addColorStop(.5,Math.abs(pr-br)<.12?'#fff6d0':'#e0a040');g.addColorStop(1,'#8a5a10');x.fillStyle=g;x.fillText(ch,xx+w/2,y);xx+=w}x.globalAlpha=1;
    if(t>6.7){x.globalAlpha=ease((t-6.7)/.6);x.font='9px Silkscreen';x.fillStyle='#cfd8e0';x.fillText('EL ALMIRANTE HA CAÍDO · LOS TRES SECTORES SON TUYOS',W/2,H*.42+24);x.globalAlpha=1}}
   if(t>TOT-.5){x.globalAlpha=ease((t-(TOT-.5))/.5);x.fillStyle='#000';x.fillRect(0,0,W,H);x.globalAlpha=1}
  }catch(e){console.error(e);cerrar();return}
  if(t>=TOT){cerrar();return}requestAnimationFrame(paso)}
 requestAnimationFrame(paso)}

/* ---------- derrota ----------
   En el combate: cámara lenta, el color se apaga, el capitán se desploma (o la nave estalla) y aparece el aviso.
   Después: la nave a la deriva, con las luces apagándose una a una y la baliza de emergencia cada vez más lenta. */
function empezarMuerte(){if(C.muerte)return;const p=C.pl;C.muerte={r:0,x:p.x,y:p.y,ship:!!C.ship,ang:p.ang??-Math.PI/2,face:p.face||1,sig:0,aviso:0,fin:0};p.inv=99;C.eb=[];sfx('derrota')}
function tiempoMuerte(dt){const M=C.muerte;if(!M)return dt;M.r+=dt;const d=dt*(M.r<1.8?.3:.55);
 if(M.ship&&M.r<1.7){M.sig-=dt;if(M.sig<=0){M.sig=.14;const s=spr.ship[0];boom(M.x+(Math.random()-.5)*s.width*.7,M.y+(Math.random()-.5)*s.height*.7,16);sfx('explosion',M.x)}}
 if(M.ship&&M.r>=1.7&&!M.estallo){M.estallo=1;boom(M.x,M.y,90);C.shake=.6;sfx('explosionG',M.x)}
 if(M.r>1.3&&!M.aviso){M.aviso=1;const hud=UI.querySelector('.hud');if(hud){const e=document.createElement('div');e.className='sello gris';e.innerHTML=`<b>${M.ship?'Nave destruida':'Has caído'}</b><span>Fin de la travesía</span>`;hud.appendChild(e)}}
 if(M.r>=3.2&&!M.fin){M.fin=1;terminar(false)}return d}
function dibujaMuerte(g){const M=C.muerte;if(!M)return;const k=Math.min(1,M.r/1.6);
 /* el capitán se desploma; la nave tiembla hasta estallar */
 if(!M.ship){const s=spr.cap&&spr.cap[0];if(s){const caida=Math.min(1,M.r/.7),a=caida*Math.PI/2*M.face,rebote=caida>=1?0:Math.sin(caida*Math.PI)*3;
   g.save();g.translate(M.x,M.y+s.height/2-rebote);g.rotate(a);g.drawImage(s,-s.width/2,-s.height,s.width,s.height);g.restore()}}
 else if(M.r<1.7){const s=spr.ship[0];g.save();g.translate(M.x+(Math.random()-.5)*3,M.y+(Math.random()-.5)*3);g.rotate(M.ang+Math.PI/2);g.drawImage(s,-s.width/2,-s.height/2);g.restore()}
 /* se apaga el color y se cierra una viñeta roja */
 g.save();g.globalCompositeOperation='saturation';g.globalAlpha=k*.9;g.fillStyle='hsl(0,0%,50%)';g.fillRect(0,0,CW,CH);g.restore();
 const v=g.createRadialGradient(CW/2,CH/2,CH*.25,CW/2,CH/2,CW*.62);v.addColorStop(0,'#00000000');v.addColorStop(1,'#3a0008');g.globalAlpha=k*.85;g.fillStyle=v;g.fillRect(0,0,CW,CH);
 if(M.r>2.6){g.globalAlpha=Math.min(1,(M.r-2.6)/.6);g.fillStyle='#000';g.fillRect(0,0,CW,CH)}g.globalAlpha=1}

function cinematicaDerrota(cb){const[c,x]=cv2(W,H);c.className='cine-trans';JUEGO.appendChild(c);escena='transicion';
 const TOT=11,T_ALC=6.6,camp=(P&&P.campana)||'ojorojo',nave=spr.ship&&spr.ship[0],est=Array.from({length:150},()=>({x:Math.random()*W,y:Math.random()*H,z:.3+Math.random()*1.4}));
 const luces=nave?Array.from({length:7},(_,i)=>({x:(Math.random()-.5)*nave.width*.5,y:(Math.random()-.5)*nave.height*.6,apaga:.8+i*.55+Math.random()*.3})):[];
 const humo=[];let t0=performance.now(),salto=0,vivo=1,ult=0,sigH=0;
 const cerrar=()=>{if(!vivo)return;vivo=0;c.remove();removeEventListener('keydown',tecla);cb()};
 const toque=()=>{const t=(performance.now()-t0)/1000+salto;if(t<T_ALC+1.2)salto+=T_ALC+1.2-t;else cerrar()};const tecla=e=>{if([' ','Enter','Escape'].includes(e.key)){e.preventDefault();toque()}};
 c.addEventListener('pointerdown',toque);addEventListener('keydown',tecla);
 const ease=k=>k<0?0:k>1?1:k*k*(3-2*k);
 function paso(){if(!vivo)return;const t=(performance.now()-t0)/1000+salto,dt=Math.min(.05,Math.max(0,t-ult));ult=t;
  try{x.fillStyle='#030406';x.fillRect(0,0,W,H);
   for(const s of est){s.x-=s.z*3*dt;if(s.x<0)s.x+=W;x.fillStyle=s.z>1.2?'#8a96a6':'#3a4450';x.fillRect(s.x,s.y,s.z>1.2?1:.6,s.z>1.2?1:.6)}
   /* la cámara se aleja y la nave deriva girando despacio */
   const tq=Math.min(t,7.6),z=1.35-ease(tq/7.6)*.6,X=W*.5+tq*6,Y=H*.46-tq*2.5,a=.5+tq*.09,u=t-T_ALC;
   if(nave){x.save();x.translate(X,Y);x.scale(z,z);x.rotate(a);x.globalAlpha=.9;try{x.filter='grayscale(.75) brightness(.55)'}catch(e){}x.drawImage(nave,-nave.width/2,-nave.height/2);x.filter='none';x.globalAlpha=1;
    /* luces de las ventanillas que se apagan una a una */
    for(const l of luces){const on=t<l.apaga||(t<l.apaga+.25&&(t*20|0)%2);if(on){x.fillStyle='#ffd99a';x.fillRect(l.x-.8,l.y-.6,1.6,1.2)}}
    /* toberas que parpadean y se apagan */
    if(t<2.6&&(t>1.8?(t*14|0)%3!==0:true)){x.fillStyle='#7fd8ff';x.globalAlpha=.7*(1-t/2.6);x.fillRect(-5,nave.height/2-2,3,6);x.fillRect(2,nave.height/2-2,3,6);x.globalAlpha=1}
    /* baliza de emergencia: cada vez más lenta, hasta que se calla */
    const per=.5+t*.25,fase=(t%per)/per;if(t<6&&fase<.25){x.fillStyle='#ff4d6d';x.fillRect(-1.5,-nave.height/2+2,3,3);x.globalAlpha=.25;x.beginPath();x.arc(0,-nave.height/2+3.5,7,0,6.283);x.fill();x.globalAlpha=1}
    /* chispas sueltas en el casco */
    if(Math.random()<.18&&t<5){x.fillStyle=Math.random()<.5?'#ffd34d':'#ff9a3c';x.fillRect((Math.random()-.5)*nave.width*.6,(Math.random()-.5)*nave.height*.6,1.5,1.5)}
    x.restore()}
   /* humo que sale del casco y se queda atrás */
   sigH-=dt;if(sigH<=0&&t<6){sigH=.12;humo.push({x:X+(Math.random()-.5)*16*z,y:Y+(Math.random()-.5)*16*z,r:2+Math.random()*3,v:1})}
   for(const h of humo){h.r+=dt*7;h.v-=dt*.28;h.x-=dt*8;if(h.v>0){x.globalAlpha=h.v*.35;x.fillStyle='#4a4e56';x.beginPath();x.arc(h.x,h.y,h.r,0,6.283);x.fill()}}x.globalAlpha=1;
   for(let i=humo.length-1;i>=0;i--)if(humo[i].v<=0)humo.splice(i,1);
   /* quien te alcanza: cada campaña tiene el suyo */
   if(u>0){const k=ease(u/2.4);x.save();
    if(camp==='leviatan'){/* una ballenera de hueso se pone a su lado. Un arpón con cable */const bx=W+70-k*(W+70-X-74),by=Y+30;x.fillStyle='#0b0a10';x.beginPath();x.ellipse(bx,by,46,11,-.06,0,6.283);x.fill();x.fillStyle='#b8c0c8';x.beginPath();x.ellipse(bx,by,44,9.4,-.06,0,6.283);x.fill();x.fillStyle='#dfe8f0';x.fillRect(bx-36,by-8,62,2);x.fillStyle='#7a8690';for(let i=0;i<6;i++)x.fillRect(bx-30+i*11,by-6,2,12);x.fillStyle='#ffd99a';x.fillRect(bx-40,by-2,3,2);
     if(u>1.9){const e=ease((u-1.9)/.35);x.strokeStyle='#dfe8f0';x.lineWidth=1;x.beginPath();x.moveTo(bx-44,by);x.lineTo(bx-44+(X+8-bx+44)*e,by+(Y+4-by)*e);x.stroke();if(e>=1){x.fillStyle='#fff';x.fillRect(X+6,Y+2,4,4)}}}
    else if(camp==='enjambre'){/* la marea violeta cubre la nave poco a poco */for(let i=0;i<46;i++){const an=i*2.4,r=(1-k)*190+((i*37)%30)*(1-k*.8),bx=X+Math.cos(an)*r,by=Y+Math.sin(an)*r*.7;x.globalAlpha=.34*k+.1;x.fillStyle=i%3?'#7a4ad0':'#9a6af0';x.beginPath();x.arc(bx,by,8+((i*13)%8),0,6.283);x.fill()}x.globalAlpha=1}
    else if(camp==='velo'){/* el foco blanco y duro de la corbeta de Venn la ilumina de lleno */const ox=W+10,oy=-10,an=Math.atan2(Y-oy,X-ox),ab=.14*k;x.globalCompositeOperation='lighter';x.fillStyle=`rgba(255,255,255,${.3*k})`;x.beginPath();x.moveTo(ox,oy);x.lineTo(ox+Math.cos(an-ab)*900,oy+Math.sin(an-ab)*900);x.lineTo(ox+Math.cos(an+ab)*900,oy+Math.sin(an+ab)*900);x.fill();x.fillStyle=`rgba(255,255,255,${.34*k})`;x.beginPath();x.ellipse(X,Y,44,30,0,0,6.283);x.fill()}
    else if(camp==='arca'){/* la luz dorada de la carta, dentro de la nave, se apaga. A lo lejos, dos puntos dorados */const ap=1-ease(u/1.6),oj=ease((u-1.8)/.8);x.globalCompositeOperation='lighter';if(ap>0){const g=x.createRadialGradient(X,Y,0,X,Y,22);g.addColorStop(0,`rgba(255,216,106,${.8*ap})`);g.addColorStop(1,'rgba(255,216,106,0)');x.fillStyle=g;x.fillRect(X-22,Y-22,44,44)}
     if(oj>0)for(const d2 of[-5,5]){const g=x.createRadialGradient(W*.84+d2,H*.2,0,W*.84+d2,H*.2,7);g.addColorStop(0,`rgba(255,200,90,${.9*oj})`);g.addColorStop(1,'rgba(255,200,90,0)');x.fillStyle=g;x.fillRect(W*.84+d2-7,H*.2-7,14,14);x.fillStyle=`rgba(255,236,170,${oj})`;x.fillRect(W*.84+d2-.5,H*.2-.5,1,1)}}
    else{/* tres cazas piratas con focos amarillos la rodean. Un garfio se clava en el casco */[[-150,-120,.9],[170,-90,2.4],[40,150,4.2]].forEach(([dx,dy,an],i)=>{const cx=X+dx*(1.6-k*.86),cy=Y+dy*(1.6-k*.86),a2=Math.atan2(Y-cy,X-cx);x.save();x.globalCompositeOperation='lighter';x.fillStyle='rgba(255,211,77,.13)';x.beginPath();x.moveTo(cx,cy);x.lineTo(cx+Math.cos(a2-.2)*150,cy+Math.sin(a2-.2)*150);x.lineTo(cx+Math.cos(a2+.2)*150,cy+Math.sin(a2+.2)*150);x.fill();x.restore();
      x.save();x.translate(cx,cy);x.rotate(a2);x.fillStyle='#0b0a10';x.beginPath();x.moveTo(9,0);x.lineTo(-7,-7);x.lineTo(-4,0);x.lineTo(-7,7);x.fill();x.fillStyle='#5a3a3a';x.beginPath();x.moveTo(7,0);x.lineTo(-5,-5);x.lineTo(-3,0);x.lineTo(-5,5);x.fill();x.fillStyle='#ffd34d';x.fillRect(4,-1,2,2);x.restore();
      if(i===0&&u>1.9){const e=ease((u-1.9)/.3);x.strokeStyle='#9aa0a8';x.lineWidth=1;x.beginPath();x.moveTo(cx,cy);x.lineTo(cx+(X-6-cx)*e,cy+(Y-4-cy)*e);x.stroke();if(e>=1){x.fillStyle='#fff3a0';x.fillRect(X-8,Y-6,4,4)}}})}
    x.restore()}
   /* texto */
   if(t>3){x.globalAlpha=ease((t-3)/1);x.textAlign='center';x.font='40px "Jersey 10"';x.fillStyle='#030405';x.fillText('TU VIAJE ACABA AQUÍ',W/2+2,H*.78+2);x.fillStyle='#c8485e';x.fillText('TU VIAJE ACABA AQUÍ',W/2,H*.78);x.globalAlpha=1}
   if(u>.8){x.globalAlpha=ease((u-.8)/1);x.textAlign='center';x.font='8px Silkscreen';x.fillStyle='#8a96a6';x.fillText('PERO TU NOMBRE SIGUE CORRIENDO DE BOCA EN BOCA',W/2,H*.78+20);x.globalAlpha=1}
   const vg=x.createRadialGradient(W/2,H/2,H*.3,W/2,H/2,W*.65);vg.addColorStop(0,'#00000000');vg.addColorStop(1,'#000000c0');x.fillStyle=vg;x.fillRect(0,0,W,H);
   if(t<.6){x.globalAlpha=1-t/.6;x.fillStyle='#000';x.fillRect(0,0,W,H);x.globalAlpha=1}
   if(t>TOT-.5){x.globalAlpha=ease((t-(TOT-.5))/.5);x.fillStyle='#000';x.fillRect(0,0,W,H);x.globalAlpha=1}
  }catch(e){console.error(e);cerrar();return}
  if(t>=TOT){cerrar();return}requestAnimationFrame(paso)}
 requestAnimationFrame(paso)}
