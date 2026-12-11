/* Capitán del vacío: animaciones del cambio de sector
   1) Caída del jefe (en el combate): cámara lenta, cadena de explosiones, destello, onda expansiva y sello.
   2) Carta de navegación: el sector conquistado recibe su sello, la ruta se traza hasta el siguiente y la vista se acerca.
   3) Salto hiperespacial: las estrellas se estiran, túnel con los colores del nuevo sector y llegada con su nombre.
   La carta y el salto van seguidos y se pueden saltar tocando: el primer toque lleva a la llegada, el segundo termina. */

/* ---------- 1) caída del jefe ---------- */
function empezarCaida(e){const lug=!!e.E.lug;C.caida={x:e.x,y:e.y,k:e.sk||e.k,t:0,dur:lug?1.6:2.6,lento:lug?.5:.9,sig:0,final:0,onda:0,lug,
  nombre:e.E.n.split(',')[0],fem:['brasa','escarcha','centinela','reina'].includes(e.k)};C.finJefe=C.t+C.caida.dur+1.7}
/* devuelve el dt que usa el combate: más lento al principio de la caída */
function tiempoCaida(dt){const K=C.caida;if(!K)return dt;const d=K.t<K.lento?dt*.4:dt;K.t+=d;
 if(!K.final){K.sig-=d;C.shake=Math.max(C.shake,.08);
  if(K.sig<=0){K.sig=.11+Math.random()*.06;const s=spr[K.k]&&spr[K.k][0],w=s?s.width*.4:30,h=s?s.height*.4:30;boom(K.x+(Math.random()-.5)*w*2,K.y+(Math.random()-.5)*h*2,22+Math.random()*16);C.fx.push({x:K.x+(Math.random()-.5)*w*1.6,y:K.y+(Math.random()-.5)*h*1.6,vx:0,vy:0,life:.18,col:'#fff2c0',big:1});sfx('explosion',K.x)}
  if(K.t>=K.dur){K.final=1;K.destello=.7;boom(K.x,K.y,90);C.shake=.6;sfx('explosionG',K.x);mostrarSello(K)}}
 else{K.onda+=d*320;if(K.destello>0)K.destello-=d}
 return d}
function dibujaCaida(g){const K=C.caida;if(!K)return;
 if(!K.final){const s=spr[K.k],fl=flash[K.k];if(s){const im=(C.t*14|0)%7===0&&fl?fl[0]:s[0],jx=(Math.random()-.5)*4,jy=(Math.random()-.5)*4;g.drawImage(im,(K.x-im.width/2+jx)|0,(K.y-im.height/2+jy)|0)}}
 else{if(K.onda<W){const a=Math.max(0,1-K.onda/W);g.strokeStyle='#ffe0a0';g.globalAlpha=a;g.lineWidth=3;g.beginPath();g.ellipse(K.x,K.y,K.onda,K.onda*.7,0,0,6.283);g.stroke();
   g.strokeStyle='#ff7a3a';g.lineWidth=1;g.beginPath();g.ellipse(K.x,K.y,K.onda*.8,K.onda*.56,0,0,6.283);g.stroke();g.globalAlpha=1}
  if(K.destello>0){g.globalAlpha=Math.min(1,K.destello*1.4);g.fillStyle='#fff8e8';g.fillRect(0,0,W,H);g.globalAlpha=1}}}
/* sello que cae de golpe sobre la pantalla */
function mostrarSello(K){const hud=UI.querySelector('.hud');if(!hud)return;const d=document.createElement('div');d.className='sello'+(K.lug?' peq':'');
 d.innerHTML=`<b>¡${K.nombre} ${K.fem?'derrotada':'derrotado'}!</b><span>${K.lug?'Élite abatida':'Sector '+C.cfg.sector+' superado'}</span>`;hud.appendChild(d)}

/* ---------- 2 y 3) carta de navegación y salto hiperespacial ---------- */
const ROMANOS=['','I','II','III','IV'];
function transicionSector(de,a,cb){const[c,x]=cv2(W,H);c.className='cine-trans';JUEGO.appendChild(c);escena='transicion';
 const S=SECTORES,pos=[[120,236],[322,140],[520,214]],T_CARTA=3.6,T_HIPER=3,T_LLEGA=2.6,TOT=T_CARTA+T_HIPER+T_LLEGA;
 const est=Array.from({length:140},()=>({x:Math.random()*W,y:Math.random()*H,z:.3+Math.random()*1.7}));
 const tunel=Array.from({length:170},()=>({a:Math.random()*6.283,d:Math.random(),v:.4+Math.random()*.8,c:Math.random()*3|0}));
 const nave=spr.ship&&spr.ship[0],fondoN=escenaEspacio(a,'mapa',a),col=S[a-1].pc;
 let t0=performance.now(),salto=0,vivo=1,sonoS=0,sonoL=0;
 const cerrar=()=>{if(!vivo)return;vivo=0;c.remove();removeEventListener('keydown',tecla);cb()};
 const toque=()=>{const t=(performance.now()-t0)/1000+salto;if(t<T_CARTA+T_HIPER)salto+=T_CARTA+T_HIPER-t;else cerrar()};
 const tecla=e=>{if([' ','Enter','Escape'].includes(e.key)){e.preventDefault();toque()}};
 c.addEventListener('pointerdown',toque);addEventListener('keydown',tecla);
 const ease=k=>k<0?0:k>1?1:k*k*(3-2*k);
 const texto=(t,px,X,Y,colr,fuente='"Jersey 10"',al='center')=>{x.font=`${px}px ${fuente}`;x.textAlign=al;x.fillStyle='#030405';x.fillText(t,X+1,Y+1);x.fillStyle=colr;x.fillText(t,X,Y)};
 function carta(t){/* cámara: se acerca al sector de destino al final */
  const z=1+ease((t-2.2)/1.4)*2.4,[fx,fy]=pos[a-1];x.fillStyle='#05070a';x.fillRect(0,0,W,H);x.save();x.translate(W/2,H/2);x.scale(z,z);x.translate(-(W/2+(fx-W/2)*ease((t-2.2)/1.4)),-(H/2+(fy-H/2)*ease((t-2.2)/1.4)));
  x.strokeStyle='#0f1820';x.lineWidth=.5;for(let X=0;X<=W;X+=32){x.beginPath();x.moveTo(X,0);x.lineTo(X,H);x.stroke()}for(let Y=0;Y<=H;Y+=32){x.beginPath();x.moveTo(0,Y);x.lineTo(W,Y);x.stroke()}
  for(const s of est){x.fillStyle=s.z>1.4?'#9aa6b2':'#3a4450';x.fillRect(s.x,s.y,.6,.6)}
  /* rutas: las ya recorridas firmes, la nueva se dibuja punteada poco a poco */
  for(let i=0;i<2;i++){const[x0,y0]=pos[i],[x1,y1]=pos[i+1];let k=i+1<de?1:i+1===de?ease((t-.9)/1.2):0;if(!k&&i+1>de){x.setLineDash([2,4]);x.strokeStyle='#26323c';x.lineWidth=1;x.beginPath();x.moveTo(x0,y0);x.lineTo(x1,y1);x.stroke();x.setLineDash([]);continue}
   x.setLineDash([4,3]);x.strokeStyle='#e0a040';x.lineWidth=1.2;x.beginPath();x.moveTo(x0,y0);x.lineTo(x0+(x1-x0)*k,y0+(y1-y0)*k);x.stroke();x.setLineDash([])}
  /* sectores */
  S.forEach((s,i)=>{const[X,Y]=pos[i],g=x.createRadialGradient(X-4,Y-4,1,X,Y,14);g.addColorStop(0,s.pc[2]);g.addColorStop(.6,s.pc[0]);g.addColorStop(1,'#0a0c10');
   x.fillStyle=g;x.beginPath();x.arc(X,Y,12,0,6.283);x.fill();x.strokeStyle=i+1===a?'#e0a040':'#2c3a46';x.lineWidth=1;x.beginPath();x.arc(X,Y,18+(i+1===a?Math.sin(t*5)*1.5:0),0,6.283);x.stroke();
   texto('SECTOR '+ROMANOS[i+1],7,X,Y+31,'#7a8794','Silkscreen');texto(s.n,12,X,Y+44,i+1<=de?'#cfd8e0':'#7a8794');
   /* sello de conquista: los anteriores ya puestos, el recién vencido cae ahora */
   const ks=i+1<de?1:i+1===de?ease((t-.3)/.35):0;if(ks>0){const sc=1+(1-ks)*1.8;x.save();x.translate(X,Y);x.rotate(-.35);x.scale(sc,sc);x.globalAlpha=ks;x.strokeStyle='#ff4d6d';x.lineWidth=2;
    x.strokeRect(-17,-7,34,14);x.font='7px Silkscreen';x.textAlign='center';x.fillStyle='#ff4d6d';x.fillText('VENCIDO',0,3);x.restore();x.globalAlpha=1}});
  /* la nave recorre la ruta nueva */
  const kn=ease((t-1.3)/1.1),[x0,y0]=pos[de-1],[x1,y1]=pos[a-1];if(t>1.1){const X=x0+(x1-x0)*kn,Y=y0+(y1-y0)*kn,an=Math.atan2(y1-y0,x1-x0);x.save();x.translate(X,Y);x.rotate(an);x.fillStyle='#e0a040';x.beginPath();x.moveTo(6,0);x.lineTo(-4,-3.5);x.lineTo(-2,0);x.lineTo(-4,3.5);x.fill();x.fillStyle='#ffb35a';x.fillRect(-6,-.6,2,1.2);x.restore()}
  x.restore();texto('CARTA DE NAVEGACIÓN',8,W/2,26,'#6cc8dc','Silkscreen');texto('Rumbo al sector '+ROMANOS[a],14,W/2,44,'#e0a040');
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
  if(u>2.55){x.globalAlpha=ease((u-2.55)/.45);x.fillStyle='#fffaf0';x.fillRect(0,0,W,H);x.globalAlpha=1}}
 function llegada(v){/* v: 0..T_LLEGA */x.drawImage(fondoN,0,0,W,H);
  if(nave){const k=.62,X=60+ease(v/1.2)*150,Y=H*.6;x.save();x.translate(X,Y);x.rotate(Math.PI/2);x.drawImage(nave,-nave.width*k/2,-nave.height*k/2,nave.width*k,nave.height*k);x.restore()}
  const nom=S[a-1].n,n=Math.min(nom.length,Math.floor(Math.max(0,v-.35)*22));
  x.fillStyle='#05070acc';x.fillRect(W*.36,H*.3,W*.58,H*.36);x.strokeStyle='#2c3a46';x.lineWidth=1;x.strokeRect(W*.36+.5,H*.3+.5,W*.58-1,H*.36-1);x.fillStyle=col[0];x.fillRect(W*.36,H*.3,3,H*.36);
  texto('SECTOR '+ROMANOS[a],8,W*.39,H*.3+24,col[2],'Silkscreen','left');texto(nom.slice(0,n)+(n<nom.length&&(v*8|0)%2?'_':''),30,W*.39,H*.3+56,'#e8eef2','"Jersey 10"','left');
  if(v>1.1){x.globalAlpha=ease((v-1.1)/.5);texto(S[a-1].d,11,W*.39,H*.3+80,'#9aa6b2','"Jersey 10"','left');x.globalAlpha=1}
  if(v<.5){x.globalAlpha=1-v/.5;x.fillStyle='#fffaf0';x.fillRect(0,0,W,H);x.globalAlpha=1}
  if(v>T_LLEGA-.35){x.globalAlpha=ease((v-(T_LLEGA-.35))/.35);x.fillStyle='#000';x.fillRect(0,0,W,H);x.globalAlpha=1}}
 function paso(){if(!vivo)return;const t=(performance.now()-t0)/1000+salto;
  try{if(t<T_CARTA)carta(t);else if(t<T_CARTA+T_HIPER){if(!sonoS){sonoS=1;sfx('salto')}hiper(t-T_CARTA)}else{if(!sonoL){sonoL=1;sfx('nivel')}llegada(t-T_CARTA-T_HIPER)}}catch(e){console.error(e);cerrar();return}
  if(t>=TOT){cerrar();return}requestAnimationFrame(paso)}
 requestAnimationFrame(paso)}
