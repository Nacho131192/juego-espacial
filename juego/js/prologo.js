/* Capitán del vacío: cinemática del inicio de la partida
   Tres escenas a pantalla completa con franjas de cine y subtítulos dentro de la escena:
   1) Puerto Garfio desde fuera, de noche, con la flota de Ojo Rojo y los focos barriendo.
   2) El camarote de Ojo Rojo: entras, coges la Carta del Vacío y salta la alarma.
   3) Carrera por el pasillo con los guardias detrás; termina con tu silueta a contraluz.
   Tocar acaba de escribir la frase o pasa a la siguiente; «Saltar» la termina. */
function cinematicaPrologo(cb){if(OPC.dialogos===false||!P){cb();return}
 const[c,x]=cv2(W,H);c.className='cine-trans';JUEGO.appendChild(c);escena='transicion';
 const capId=P.cap.id,CAP=CAPITANES[capId],tr=P.trip[0];
 const nomCap=CAP.n,nomTrip=tr?tr.n:'Tu contramaestre';
 /* ---------- recursos ---------- */
 const bgEsp=fondo('espacio'),G=vGuarida(),cris=raster(16,18,CRYS('#5ce1ff'));
 const capF=[0,1].map(f=>raster(28,36,SOB(RE(CAPT(f,CAP.fem),CAP.map)))),capFl=raster(28,36,SOB(RE(CAPT(0,CAP.fem),CAP.map)),true),sil=vContraluz(capF[0],capFl,'#ffb35a');
 const tripF=tr?[0,1].map(f=>raster(31,35,artTrip(tr.id,f))):null,pirF=[0,1].map(f=>raster(29,35,SOB(PIR(f))));
 const caz=raster(36,34,CAZA()),caz2=raster(36,34,CAZA('#3a7a72',1)),frag=spr.fragata&&spr.fragata[0];
 const d=SHIPS.find(s=>s.id===P.nave.id)||SHIPS[0],nave=raster(...tamNave(d),shipP({canon:1,torretas:0,motor:1,escudo:0,blindaje:0,garfio:0},d,P.nave.salas));
 const est=Array.from({length:160},()=>({x:Math.random()*W,y:Math.random()*H,z:.3+Math.random()*1.6,b:Math.random()}));
 /* camarote de Ojo Rojo: fondo fijo */
 const camarote=raster(W,H,[['r',0,0,W,H,'#1a1418'],['r',0,250,W,110,'#241c1a'],['r',0,246,W,6,'#3a2a22'],
  ...[0,1,2,3,4,5,6,7].map(i=>['r',i*80,0,78,244,i%2?'#221a1e':'#261d22']),['r',0,0,W,26,'#120e10'],
  /* ventanal redondo */['e',420,120,78,78,'#0e0c12'],['e',420,120,72,72,'#05060c'],
  /* estandarte con calavera */['r',120,40,56,110,'#5a1a24'],['p',[120,150,148,136,176,150],'#5a1a24'],['e',148,82,14,13,'#d8d0c0'],['r',140,92,16,8,'#d8d0c0'],['e',143,81,3.4,3.4,'#1a1014'],['e',153,81,3.4,3.4,'#1a1014'],
  /* mesa con mapas y pedestal */['r',230,212,120,10,'#4a3022'],['r',238,222,8,28,'#3a2418'],['r',334,222,8,28,'#3a2418'],['r',250,206,40,6,'#c8b890'],['r',296,204,30,8,'#a89878'],
  ['r',512,190,34,8,GM2],['r',518,198,22,48,GM3],['r',510,244,38,6,GM2],
  ...DT([...[0,1,2,3,4,5,6,7].map(i=>['l',i*80+78,26,i*80+78,244,.5,'#0e0a0c',.5]),['r',0,246,W,.8,'#6a4a32',1],...[0,1,2,3,4,5,6,7,8,9,10,11].map(i=>['l',i*56,252,i*56-20,360,.5,'#1a1210',.6]),
   ['l',350,120,490,120,.5,'#1a1824',.6],['l',420,50,420,190,.5,'#1a1824',.6],['r',120,40,56,.8,'#c8a040',1],['l',250,208,288,208,.5,'#8a7858',1],['r',512,190,34,.6,'#9da0a8',1]])]);
 /* ---------- guion: escenas con su duración y las frases que salen en cada momento ---------- */
 const ESC=[
  {dur:9,lin:[[.8,'voz','Puerto Garfio, guarida de Ojo Rojo. Llevas meses siendo su contramaestre… y esta noche te vas.']]},
  {dur:12,lin:[[.6,'voz','El camarote de Ojo Rojo. Sobre el pedestal, la Carta del Vacío: un cristal que marca la ruta al tesoro del Leviatán.'],[5.6,'cap','Ya es mía.'],[7.4,'ojo','¿¡Quién anda en mi camarote!? ¡Que nadie salga del puerto!']]},
  {dur:10,lin:[[.5,'trip','¡Capitán! Los guardias bajan a la bodega: hay que llegar al puente del carguero y soltar amarras.'],[6.2,'cap','Pues abrámonos paso.']]}];
 const QUIEN={voz:['',''],cap:[nomCap,'#e0a040'],trip:[nomTrip,'#6cc8dc'],ojo:['Ojo Rojo · por el intercomunicador','#ff4d6d']};
 let e=0,t0=performance.now(),off=0,vivo=1,ult=0,alarma=0;const escrito={};
 /* subtítulo actual de la escena */
 const lineaEn=t=>{let L=null,i=-1;ESC[e].lin.forEach((l,k)=>{if(t>=l[0]){L=l;i=k}});return[L,i]};
 const cerrar=()=>{if(!vivo)return;vivo=0;c.remove();btn.remove();removeEventListener('keydown',tecla);cb()};
 const avanzar=()=>{const t=(performance.now()-t0)/1000+off,[L,i]=lineaEn(t),clave=e+'_'+i;
  if(L&&!escrito[clave]){escrito[clave]=1;return}/* primer toque: termina de escribir la frase */
  const sig=ESC[e].lin[i+1];if(sig)off+=sig[0]-t;else{off+=ESC[e].dur-t}};
 const tecla=ev=>{if(ev.key==='Escape'){ev.preventDefault();cerrar()}else if([' ','Enter'].includes(ev.key)){ev.preventDefault();avanzar()}};
 c.addEventListener('pointerdown',avanzar);addEventListener('keydown',tecla);
 const btn=document.createElement('button');btn.className='sec saltar-cine';btn.textContent='Saltar ▸';btn.addEventListener('click',ev=>{ev.stopPropagation();cerrar()});JUEGO.appendChild(btn);
 const ease=k=>k<0?0:k>1?1:k*k*(3-2*k);
 const estrellas=(t,vel)=>{for(const s of est){const X=((s.x-t*vel*s.z)%W+W)%W,tw=Math.sin(t*2+s.b*9)>.7;x.fillStyle=s.z>1.4||tw?'#dfe4f3':s.z>.8?'#6a76a0':'#2e3452';x.fillRect(X|0,s.y|0,s.z>1.4?1:.6,s.z>1.4?1:.6)}};
 /* ---------- escena 1: Puerto Garfio desde fuera ---------- */
 function escena1(t){const z=1+ease(t/9)*.18;x.drawImage(bgEsp,0,0,W,H);estrellas(t,2);
  x.save();x.translate(W/2,H/2);x.scale(z,z);x.translate(-W/2,-H/2);
  const gx=150,gy=110,k=2.3;
  for(const[ox,oy,ph]of[[gx+52*k,gy+10*k,0],[gx+103*k,gy+14*k,1.7]]){const a=Math.sin(t*.5+ph)*.6-1.57,L=380;x.fillStyle='rgba(255,236,170,.06)';x.beginPath();x.moveTo(ox,oy);x.lineTo(ox+Math.cos(a-.12)*L,oy+Math.sin(a-.12)*L);x.lineTo(ox+Math.cos(a+.12)*L,oy+Math.sin(a+.12)*L);x.fill();
   x.fillStyle='rgba(255,240,190,.09)';x.beginPath();x.moveTo(ox,oy);x.lineTo(ox+Math.cos(a-.04)*L,oy+Math.sin(a-.04)*L);x.lineTo(ox+Math.cos(a+.04)*L,oy+Math.sin(a+.04)*L);x.fill()}
  x.drawImage(G,gx,gy,150*k,86*k);
  /* tu carguero amarrado en el hangar y la flota de Ojo Rojo alrededor */
  const nk=.9;x.save();x.translate(gx+76*k,gy+60*k);x.rotate(Math.PI/2);x.drawImage(nave,-nave.width*nk/2,-nave.height*nk/2,nave.width*nk,nave.height*nk);x.restore();
  for(const[px,py,r]of[[gx+20,gy+150,-1.2],[gx+300,gy+160,-1.9],[gx+60,gy+190,-1.4]]){x.save();x.translate(px,py+Math.sin(t+px)*2);x.rotate(r);x.drawImage(caz,-18,-17,36,34);x.restore()}
  if(frag){x.save();x.translate(gx+290,gy-30+Math.sin(t*.7)*3);x.rotate(Math.PI/2+.2);x.drawImage(frag,-frag.width*.4,-frag.height*.4,frag.width*.8,frag.height*.8);x.restore()}
  if((t*2|0)%2){x.fillStyle='#ff4d4d';x.fillRect(gx+74.5*k,gy+3*k,3,3)}
  /* patrulla que cruza */
  const pxs=((t*70)%900)-150;x.save();x.translate(pxs,70+Math.sin(t)*4);x.rotate(Math.PI/2);x.drawImage(caz2,-18,-17,36,34);x.restore();
  x.restore();
  if(t<2.5){x.globalAlpha=Math.min(1,t/.6)*(1-ease((t-1.8)/.7));x.textAlign='center';x.font='9px Silkscreen';x.fillStyle='#6cc8dc';x.fillText('PRÓLOGO',W/2,H*.3);x.font='34px "Jersey 10"';x.fillStyle='#e8eef2';x.fillText('La huida de Puerto Garfio',W/2,H*.3+34);x.globalAlpha=1}}
 /* ---------- escena 2: el camarote ---------- */
 function escena2(t){x.drawImage(camarote,0,0);
  /* estrellas en el ventanal */
  x.save();x.beginPath();x.ellipse(420,120,72,72,0,0,6.283);x.clip();for(const s of est.slice(0,60)){x.fillStyle=s.z>1.3?'#dfe4f3':'#4a5070';x.fillRect(360+((s.x-t*3*s.z)%140+140)%140,48+s.y*.4,1,1)}x.restore();
  /* la carta en su pedestal (o en tu mano) */
  const coge=t>5.2,gl=.5+Math.sin(t*4)*.5,cx=coge?0:529,cy=coge?0:174;
  /* el capitán entra caminando hasta el pedestal */
  const andar=Math.min(1,t/4.4),X=40+andar*420,Y=170,fr=andar<1?(t*6|0)%2:0,s=3;
  x.drawImage(capF[fr],X,250-36*s,28*s,36*s);
  const kx=coge?X+70:cx,ky=coge?Y+24-Math.min(1,(t-5.2)*2)*10:cy;
  x.globalAlpha=.25+gl*.35;x.fillStyle='#5ce1ff';x.beginPath();x.arc(kx+8,ky+9,12+gl*6,0,6.283);x.fill();x.globalAlpha=1;x.drawImage(cris,kx,ky,16,18);
  /* alarma: luz roja que gira y lo tiñe todo */
  if(t>7.2){if(!alarma){alarma=1;sfx('alarma')}const a=t*3.4;x.fillStyle='rgba(255,40,30,.14)';x.beginPath();x.moveTo(W/2,26);x.lineTo(W/2+Math.cos(a-.35)*600,26+Math.abs(Math.sin(a-.35))*500);x.lineTo(W/2+Math.cos(a+.35)*600,26+Math.abs(Math.sin(a+.35))*500);x.fill();
   x.fillStyle=`rgba(255,30,30,${.06+Math.max(0,Math.sin(t*6.4))*.12})`;x.fillRect(0,0,W,H);x.fillStyle=Math.sin(t*6.4)>0?'#ff4d4d':'#5a1a1a';x.fillRect(W/2-8,18,16,8)}}
 /* ---------- escena 3: el pasillo ---------- */
 function escena3(t){const vel=t<6?1:Math.max(0,1-(t-6)*1.2),des=t*170*Math.min(1,vel+.15);
  x.fillStyle='#1c1f27';x.fillRect(0,0,W,H);
  /* paneles de pared que pasan (paralaje) */
  for(let i=-1;i<10;i++){const px=((i*80-des)%880+880)%880-80;x.fillStyle=i%2?'#2a2e3a':'#30343f';x.fillRect(px,40,78,190);x.fillStyle='#4a4f5c';x.fillRect(px+2,44,74,1);x.fillStyle=HAZ;x.fillRect(px+30,50,14,5);
   if(i%3===0){x.fillStyle='#15171d';x.fillRect(px+18,120,42,110);x.fillStyle='#ff4d4d';x.fillRect(px+36,114,6,3)}}
  x.fillStyle='#1a1d26';x.fillRect(0,0,W,40);x.fillStyle='#4a4f5c';x.fillRect(0,40,W,1.2);x.fillStyle='#161820';x.fillRect(0,230,W,130);x.fillStyle='#4a4f5c';x.fillRect(0,230,W,1.2);
  for(let i=0;i<20;i++){const px=((i*40-des*1.3)%800+800)%800-40;x.fillStyle='#22252e';x.fillRect(px,260,20,2)}
  /* luz de alarma */
  const a=t*3.4;x.fillStyle='rgba(255,50,40,.12)';x.beginPath();x.moveTo(W/2,30);x.lineTo(W/2+Math.cos(a-.35)*600,30+Math.abs(Math.sin(a-.35))*400);x.lineTo(W/2+Math.cos(a+.35)*600,30+Math.abs(Math.sin(a+.35))*400);x.fill();
  /* corren: tripulante delante, capitán detrás, guardias al fondo */
  const s=2.6,bob=Math.abs(Math.sin(t*12))*4*vel,fr=vel>.1?(t*8|0)%2:0;
  if(tripF)x.drawImage(tripF[fr],380,232-35*s+bob*0-bob,31*s,35*s);
  if(t<6.5||vel>.05)x.drawImage(capF[fr],260,232-36*s-bob,28*s,36*s);
  for(let g=0;g<3;g++){const gx=-60+g*46+Math.min(1,t/3)*70+Math.sin(t*3+g)*6;x.drawImage(pirF[(t*8+g|0)%2],gx,232-35*2.2,29*2.2,35*2.2)}
  x.fillStyle=`rgba(255,30,30,${.05+Math.max(0,Math.sin(t*6.4))*.1})`;x.fillRect(0,0,W,H);
  /* final: el capitán se para y desenfunda a contraluz */
  if(t>6){const k=ease((t-6)/1);x.fillStyle=`rgba(5,4,8,${k*.8})`;x.fillRect(0,0,W,H);
   const gs=4.6,sx=W/2-sil.width*gs/2,sy=H-60-sil.height*gs;x.globalAlpha=k;x.fillStyle='rgba(255,179,90,.12)';x.beginPath();x.ellipse(W/2,H*.5,160,120,0,0,6.283);x.fill();x.drawImage(sil,sx,sy,sil.width*gs,sil.height*gs);x.globalAlpha=1}}
 /* ---------- franjas de cine y subtítulos ---------- */
 function marco(t){const fb=36;x.fillStyle='#000';x.fillRect(0,0,W,fb);x.fillRect(0,H-fb-20,W,fb+20);
  const[L,i]=lineaEn(t);if(!L)return;const[nom,col]=QUIEN[L[1]],k=e+'_'+i,n=escrito[k]?L[2].length:Math.floor((t-L[0])*42);if(n>=L[2].length)escrito[k]=1;
  x.textAlign='center';if(nom){x.font='8px Silkscreen';x.fillStyle=col;x.fillText(nom.toUpperCase(),W/2,H-fb-4)}
  x.font=(L[1]==='voz'?'italic ':'')+'13px "Jersey 10"';x.fillStyle=L[1]==='voz'?'#aab4be':'#e8eef2';
  /* parte la frase en dos líneas si no cabe */
  const txt=L[2].slice(0,n),pal=txt.split(' ');let l1='',l2='';for(const p of pal){if(x.measureText(l1+' '+p).width<W-80&&!l2)l1+=(l1?' ':'')+p;else l2+=(l2?' ':'')+p}
  x.fillText(l1,W/2,H-fb+12);if(l2)x.fillText(l2,W/2,H-fb+28)}
 const DIB=[escena1,escena2,escena3];
 function paso(){if(!vivo)return;let t=(performance.now()-t0)/1000+off;
  if(t>=ESC[e].dur){if(e===ESC.length-1){cerrar();return}e++;t0=performance.now();off=0;t=0}
  try{DIB[e](t);marco(t);
   /* fundidos entre escenas */
   const fi=Math.max(0,1-t/.6),fo=Math.max(0,(t-(ESC[e].dur-.6))/.6);if(fi||fo){x.globalAlpha=Math.min(1,Math.max(fi,fo));x.fillStyle='#000';x.fillRect(0,0,W,H);x.globalAlpha=1}
  }catch(err){console.error(err);cerrar();return}requestAnimationFrame(paso)}
 requestAnimationFrame(paso)}
