/* Capitán del vacío: cinemática del prólogo
   Diez planos con cortes de cámara, voces reales (generadas una vez con ElevenLabs vía Pollinations y guardadas en
   audio/voces/prologo), música propia y efectos. Todo se compone en una «película» de 320×180 y se amplía ×2 de golpe:
   así cada píxel mide lo mismo en todos los planos. Los primeros planos no amplían imágenes: se vuelven a rasterizar
   los dibujos vectoriales más grandes, con el mismo tamaño de píxel.
   Tocar pasa al plano siguiente; «Saltar ▸» la termina. */
const FW=320,FH=180,VOZ_DIR='audio/voces/prologo/',VMUS=.13;/* volumen de la música en la cinemática (el del juego es .26) */

/* ---------- voces: se cargan antes de empezar; si no se puede usar WebAudio (p. ej. abriendo el archivo en local), con <audio> ---------- */
function cargarVoz(nombre){const url=VOZ_DIR+nombre+'.mp3',vol=()=>Math.min(1,(OPC.sonido??.6)*1.5);
 const porElemento=()=>new Promise(res=>{const a=new Audio(url);a.preload='auto';let hecho=0;const fin=d=>{if(hecho)return;hecho=1;res({dur:d,play:()=>{a.currentTime=0;a.volume=vol();a.play().catch(()=>{});return()=>a.pause()}})};
  a.addEventListener('loadedmetadata',()=>fin(isFinite(a.duration)?a.duration:2.5));a.addEventListener('error',()=>fin(0));setTimeout(()=>fin(isFinite(a.duration)&&a.duration?a.duration:2.5),3500)});
 if(!AC||!BUS||location.protocol==='file:')return porElemento();
 return fetch(url).then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).then(b=>new Promise((ok,ko)=>AC.decodeAudioData(b,ok,ko))).then(buf=>({dur:buf.duration,play:()=>{
  const s=AC.createBufferSource(),g=AC.createGain();s.buffer=buf;g.gain.value=vol();s.connect(g);g.connect(BUS.comp);s.start();return()=>{try{s.stop()}catch(e){}}}})).catch(porElemento)}

function cinematicaPrologo(cb){if(OPC.dialogos===false||!P){cb();return}
 audio();const cap=P.cap.id,CAP=CAPITANES[cap],fem=!!CAP.fem,tA=P.trip[0]?P.trip[0].id:'brask',tB=P.trip[1]?P.trip[1].id:tA;
 const vozT=id=>['rook','ondo','ixa','brask'].includes(id)?id:'brask';
 const lienzo=cv2(W,H),[c,x]=lienzo;c.className='cine-trans';JUEGO.appendChild(c);escena='transicion';
 const[F,f]=cv2(FW,FH),[L,l]=cv2(FW,FH);/* película y capa de luz */
 const btn=document.createElement('button');btn.className='sec saltar-cine';btn.textContent='Saltar ▸';JUEGO.appendChild(btn);
 x.fillStyle='#000';x.fillRect(0,0,W,H);x.textAlign='center';x.font='8px Silkscreen';x.fillStyle='#4a5260';x.fillText('CARGANDO…',W/2,H/2);

 /* ---------- recursos (todos en píxeles de la película) ---------- */
 const sob=p=>SOB(RE(p,mapaCap(cap)));
 const capF=[0,1].map(k=>raster(28,36,sob(CAPT(k,fem))));
 /* pose de coger la carta: el brazo estirado hacia delante */
 const capCoge=raster(34,36,[...sob(CAPT(0,fem)),['l',19,15,29,16,2.4,'#2a2028'],['e',30,16,1.8,1.7,'#d49a6a']]);
 const tripF=id=>[0,1].map(k=>raster(31,35,artTrip(id,k)));const triA=tripF(tA);
 const pirF=[0,1].map(k=>raster(29,35,SOB(PIR(k))));
 const guardia=raster(29,35,[...SOB(PIR(0)),['l',4,22,4,27,.6,'#5a4a3a'],['r',2,27,5,5,'#3a3030'],['r',2.8,28,3.4,3.4,'#ffd34d',{glow:1}]]);
 const G=vGuarida(),bgEsp=fondo('espacio');
 const cazR=vRot(raster(16,15,SC(CAZA(),.42)),-Math.PI/2),cazL=vRot(raster(16,15,SC(CAZA(),.42)),Math.PI/2),patrulla=vRot(raster(16,15,SC(CAZA('#3a7a72',1),.42)),-Math.PI/2);
 const d=SHIPS.find(s=>s.id===P.nave.id)||SHIPS[0],naveP=shipP({canon:1,torretas:0,motor:1,escudo:0,blindaje:0,garfio:0},d,P.nave.salas);
 const naveDock=vRot(raster(...tamNave(d).map(v=>Math.ceil(v*.62)),SCN(naveP,.62*.8)),-Math.PI/2);
 const cris=raster(16,18,CRYS('#5ce1ff')),crisG=raster(64,72,SCN(CRYS('#5ce1ff'),4));
 /* primeros planos: los mismos dibujos rasterizados más grandes */
 const capCara=raster(28*4,36*4,SCN(sob(CAPT(0,fem)),4)),sil=(()=>{const a=raster(84,108,SCN(sob(CAPT(0,fem)),3)),b=raster(84,108,SCN(sob(CAPT(0,fem)),3),true);return vContraluz(a,b,'#ffb35a')})();
 const ojoG=raster(29*3,35*3,SCN(SOB(RE(PIR(0),{'#c8324e':'#2a1a2a','#a8283e':'#1a1020','#e6e0d0':'#8a2030','#7a5034':'#2a1a20','#3a2c44':'#1a1420'})),3));
 /* pasillo de la guarida: el doble de ancho que la película para poder desplazarlo */
 const pasillo=raster(FW*2,FH,[['r',0,0,FW*2,FH,'#15171d'],['r',0,22,FW*2,112,'#262a34'],['r',0,134,FW*2,46,'#1b1d24'],['r',0,20,FW*2,4,'#33384a'],['r',0,132,FW*2,3,'#3a3f4c'],
  ...Array.from({length:16},(_,i)=>['r',i*40+1,26,38,104,i%2?'#2a2e3a':'#2e3340']),...Array.from({length:6},(_,i)=>['r',30+i*110,62,24,70,'#101218']),
  ...Array.from({length:6},(_,i)=>['r',28+i*110,58,28,5,GM2]),...Array.from({length:6},(_,i)=>['r',37+i*110,52,6,4,'#5a1a1a']),
  ['r',0,28,FW*2,4,GM3],['r',0,34,FW*2,2,'#3a3020'],/* cajas */['r',150,114,26,20,'#5a4630'],['r',178,120,18,14,'#4a3a28'],['r',154,100,18,14,'#5e4a32'],['r',420,116,24,18,'#5a4630'],
  ...DT([...Array.from({length:16},(_,i)=>['l',i*40+40,26,i*40+40,130,.5,'#14161c',.6]),...Array.from({length:32},(_,i)=>['l',i*20,136,i*20-10,180,.5,'#24272f',.6]),
   ['r',150,114,26,.6,'#8a7050',1],['l',150,124,176,124,.5,'#3a2c1e',.8],['r',154,100,18,.6,'#8a7050',1],['r',178,120,18,.6,'#7a6040',1],['r',420,116,24,.6,'#8a7050',1],
   ...Array.from({length:6},(_,i)=>['r',30+i*110,62,24,.6,'#3a3f4c',1]),['r',0,132,FW*2,.6,'#5a5f6c',1]])]);
 /* camarote de Ojo Rojo */
 const camarote=raster(FW,FH,[['r',0,0,FW,FH,'#120d10'],['r',0,24,FW,108,'#2a1c1e'],['r',0,132,FW,48,'#2a1c16'],...Array.from({length:8},(_,i)=>['r',i*40+1,26,38,104,i%2?'#2e2024':'#32232a']),
  ['e',210,66,34,34,'#0c0a10'],['e',210,66,30,30,'#06070e'],/* estandarte */['r',70,32,30,56,'#6a1a24'],['p',[70,88,85,80,100,88],'#6a1a24'],['e',85,52,8,7,'#d8d0c0'],['r',81,57,8,4,'#d8d0c0'],['e',82.6,51.6,1.8,1.8,'#1a1014'],['e',87.4,51.6,1.8,1.8,'#1a1014'],
  /* mesa con mapas, vela y cofres */['r',110,108,56,6,'#4a3022'],['r',114,114,4,18,'#3a2418'],['r',158,114,4,18,'#3a2418'],['r',118,104,22,4,'#c8b890'],['r',146,103,10,5,'#a89878'],['r',150,98,2,6,'#e8dcc0'],
  ['r',20,116,26,16,'#5a3a20'],['r',20,112,26,5,'#6a4628'],['r',28,118,8,4,'#c8a040'],
  /* pedestal */['r',254,100,20,5,GM2],['r',258,105,12,26,GM3],['r',252,129,24,4,GM2],/* puerta */['r',0,58,16,74,'#100c0e'],['r',0,56,18,3,GM2],
  ...DT([...Array.from({length:8},(_,i)=>['l',i*40+40,26,i*40+40,130,.5,'#120c0e',.6]),...Array.from({length:14},(_,i)=>['l',i*24,134,i*24-12,180,.5,'#1c120e',.7]),
   ['r',0,132,FW,.6,'#6a4a32',1],['r',70,32,30,.6,'#c8a040',1],['l',120,106,136,106,.5,'#8a7858',1],['r',254,100,20,.6,'#9da0a8',1],['r',20,112,26,.6,'#8a6a40',1],['l',176,66,244,66,.5,'#1a1824',.6],['l',210,34,210,98,.5,'#1a1824',.6]])]);
 const est=Array.from({length:140},()=>({x:Math.random()*FW,y:Math.random()*FH,z:.3+Math.random()*1.4}));

 /* ---------- luz: oscuridad con huecos de luz y brillos de color ---------- */
 function luz(osc,luces){l.clearRect(0,0,FW,FH);l.globalCompositeOperation='source-over';l.fillStyle=`rgba(4,5,10,${osc})`;l.fillRect(0,0,FW,FH);l.globalCompositeOperation='destination-out';
  for(const q of luces){const g=l.createRadialGradient(q.x,q.y,0,q.x,q.y,q.r);g.addColorStop(0,'rgba(0,0,0,1)');g.addColorStop(1,'rgba(0,0,0,0)');l.fillStyle=g;l.fillRect(q.x-q.r,q.y-q.r,q.r*2,q.r*2)}
  l.globalCompositeOperation='source-over';f.drawImage(L,0,0);f.save();f.globalCompositeOperation='lighter';
  for(const q of luces)if(q.col){const g=f.createRadialGradient(q.x,q.y,0,q.x,q.y,q.r*.8);g.addColorStop(0,q.col);g.addColorStop(1,'rgba(0,0,0,0)');f.globalAlpha=q.a??.35;f.fillStyle=g;f.fillRect(q.x-q.r,q.y-q.r,q.r*2,q.r*2)}f.restore()}
 const estrellas=(t,v)=>{for(const s of est){const X=((s.x-t*v*s.z)%FW+FW)%FW;f.fillStyle=s.z>1.3?'#dfe4f3':s.z>.8?'#6a76a0':'#2e3452';f.fillRect(X|0,s.y|0,1,1)}};
 const ease=k=>k<0?0:k>1?1:k*k*(3-2*k);
 const andar=(t,v)=>(t*v|0)%2;/* fotograma del ciclo de andar */
 let pasoT=0;const pasos=(t,cada,vol)=>{if(t-pasoT>cada||t<pasoT){pasoT=t;if(AC&&BUS&&OPC.sonido)PASO.metal(BUS.sfx,AC.currentTime+.01,vol)}};
 const alarma={on:0,ult:0};const sonarAlarma=t=>{if(alarma.on&&t-alarma.ult>1.1){alarma.ult=t;sfx('alarma')}};
 const luzAlarma=(t,cx,cy)=>{const a=t*3.2;f.fillStyle='rgba(255,40,30,.12)';f.beginPath();f.moveTo(cx,cy);f.lineTo(cx+Math.cos(a-.35)*400,cy+Math.abs(Math.sin(a-.35))*300);f.lineTo(cx+Math.cos(a+.35)*400,cy+Math.abs(Math.sin(a+.35))*300);f.fill();
  f.fillStyle=`rgba(255,30,30,${.05+Math.max(0,Math.sin(t*6.4))*.1})`;f.fillRect(0,0,FW,FH);f.fillStyle=Math.sin(t*6.4)>0?'#ff4d4d':'#5a1a1a';f.fillRect(cx-4,cy-2,8,4)};

 /* ---------- planos ---------- */
 const PLANOS=[
  /* 0. cartón de título */
  {dur:3,musica:0,dib:t=>{f.fillStyle='#000';f.fillRect(0,0,FW,FH);estrellas(t,1);f.globalAlpha=Math.min(1,t/.8)*(1-ease((t-2.3)/.7));f.textAlign='center';f.font='5px Silkscreen';f.fillStyle='#6cc8dc';f.fillText('PRÓLOGO',FW/2,78);
   f.font='16px "Jersey 10"';f.fillStyle='#e8eef2';f.fillText('La huida de Puerto Garfio',FW/2,96);f.globalAlpha=1}},
  /* 1. Puerto Garfio desde fuera */
  {dur:7,voz:['narr1',.5,'voz'],musica:1,dib:t=>{const sx=120+t*3;f.drawImage(bgEsp,sx,60,FW,FH,0,0,FW,FH);estrellas(t,1.5);const gx=86,gy=58;
    for(const[ox,oy,ph]of[[gx+52,gy+10,0],[gx+103,gy+14,1.7]]){const a=Math.sin(t*.55+ph)*.55-1.57,R2=170;f.fillStyle='rgba(255,236,170,.06)';f.beginPath();f.moveTo(ox,oy);f.lineTo(ox+Math.cos(a-.12)*R2,oy+Math.sin(a-.12)*R2);f.lineTo(ox+Math.cos(a+.12)*R2,oy+Math.sin(a+.12)*R2);f.fill()}
    f.drawImage(G,gx,gy);f.drawImage(cazL,gx+14,gy+52);f.drawImage(cazL,gx+118,gy+56);f.drawImage(cazR,gx+28,gy+64);
    if((t*2|0)%2){f.fillStyle='#ff4d4d';f.fillRect(gx+74.5,gy+3,1.5,1.5)}
    const px=-30+t*48;f.drawImage(patrulla,px|0,34+Math.sin(t)*2|0)}},
  /* 2. el hangar: tu carguero amarrado y los piratas cargando */
  {dur:8.4,voz:['narr2',.4,'voz'],musica:1,dib:t=>{f.fillStyle='#14161c';f.fillRect(0,0,FW,FH);f.fillStyle='#1c1f28';f.fillRect(0,30,FW,104);
    for(let i=0;i<9;i++){f.fillStyle=i%2?'#20232c':'#232733';f.fillRect(i*36,30,35,104)}f.fillStyle='#2a2e38';f.fillRect(0,134,FW,46);f.fillStyle='#4a4f5c';f.fillRect(0,134,FW,1);
    /* grúas */f.fillStyle=GM3;f.fillRect(40,30,6,104);f.fillRect(40,40,120,5);f.fillRect(270,30,6,104);f.fillRect(180,48,96,5);f.fillStyle='#8a7a5a';f.fillRect(150,45,2,30+Math.sin(t)*3);f.fillRect(196,53,2,24);
    const nx=FW/2-naveDock.width/2+Math.sin(t*.5)*1,ny=86-naveDock.height/2;f.drawImage(naveDock,nx|0,ny|0);
    for(let k=0;k<3;k++){const q=((t*.09+k*.33)%1),X=-20+q*360,fr=andar(t,5+k),s=pirF[fr];f.save();f.translate(X|0,99);f.drawImage(s,0,0);f.fillStyle='#5a4630';f.fillRect(17,14,10,8);f.restore()}
    luz(.55,[{x:44,y:46,r:70,col:'rgba(255,200,120,.5)'},{x:274,y:50,r:70,col:'rgba(255,200,120,.5)'},{x:FW/2,y:86,r:110},{x:FW/2,y:30,r:60,col:'rgba(120,160,255,.3)'}])}},
  /* 3. pasillo en penumbra: el guardia bosteza; el capitán se cuela por detrás */
  {dur:8,voz:['guardia1',.8,'guardia'],musica:1,dib:t=>{const cam=20;f.drawImage(pasillo,cam,0,FW,FH,0,0,FW,FH);
    /* el guardia mira hacia la izquierda con su farol; al terminar de hablar se da la vuelta y se va */
    const gx=232+Math.max(0,t-5)*26,gira=t>4.6;f.save();f.translate(gx,99);if(!gira){f.translate(29,0);f.scale(-1,1)}f.drawImage(gira?pirF[andar(t,5)]:guardia,0,0);f.restore();
    const cx=-30+Math.min(t,7.2)*22,esc=t>2&&t<4.8;f.drawImage(capF[esc?0:andar(t,4)],cx|0,98+(esc?1:0));if(!esc&&t<7.2)pasos(t,.34,.5);
    luz(.82,[{x:gx+(gira?28:2),y:128,r:60,col:'rgba(255,210,110,.55)',a:.45},{x:80,y:56,r:30,col:'rgba(255,60,60,.3)'},{x:190,y:56,r:30,col:'rgba(255,60,60,.3)'},{x:cx+14,y:110,r:20}])}},
  /* 4. el camarote: se abre la puerta y el capitán va hasta el pedestal */
  {dur:5.4,musica:1,son:[[.2,'puerta']],dib:t=>{f.drawImage(camarote,0,0);
    f.save();f.beginPath();f.ellipse(210,66,30,30,0,0,6.283);f.clip();for(const s of est.slice(0,50)){f.fillStyle=s.z>1.2?'#dfe4f3':'#4a5070';f.fillRect(180+((s.x-t*2*s.z)%60+60)%60,36+s.y*.33,1,1)}f.restore();
    const cx=Math.min(214,4+t*48),parado=cx>=214;f.drawImage(capF[parado?0:andar(t,4)],cx|0,97);if(!parado)pasos(t,.36,.6);
    const gl=.5+Math.sin(t*4)*.5;f.drawImage(cris,256,82);
    luz(.72,[{x:151,y:96,r:46,col:'rgba(255,190,90,.6)',a:.5},{x:264,y:90,r:58+gl*6,col:'rgba(92,225,255,.6)',a:.55},{x:210,y:66,r:40,col:'rgba(120,140,255,.25)'},{x:8,y:96,r:t<1.4?40:0}])}},
  /* 5. detalle de la Carta del Vacío */
  {dur:6.6,voz:['narr3',.3,'voz'],musica:1,son:[[.1,'escudo']],dib:t=>{f.fillStyle='#04060a';f.fillRect(0,0,FW,FH);
    const gl=.5+Math.sin(t*3)*.5;f.save();f.translate(FW/2,96);for(let i=0;i<10;i++){const a=i/10*6.283+t*.25;f.fillStyle='rgba(92,225,255,.06)';f.beginPath();f.moveTo(0,0);f.lineTo(Math.cos(a-.08)*170,Math.sin(a-.08)*170);f.lineTo(Math.cos(a+.08)*170,Math.sin(a+.08)*170);f.fill()}f.restore();
    f.drawImage(crisG,FW/2-32,58+Math.sin(t*1.6)*2);
    for(let i=0;i<24;i++){const k=(t*.25+i/24)%1,a=i*2.4;f.fillStyle='#9ff0ff';f.globalAlpha=(1-k)*.8;f.fillRect(FW/2+Math.cos(a)*(20+k*50),96-k*60+Math.sin(a)*8,1,1)}f.globalAlpha=1;
    luz(.5,[{x:FW/2,y:96,r:80+gl*10,col:'rgba(92,225,255,.7)',a:.6}])}},
  /* 6. primer plano del capitán, iluminado por la carta */
  {dur:2.6,voz:['cap1_'+cap,.5,'cap'],musica:1,dib:t=>{f.fillStyle='#05060a';f.fillRect(0,0,FW,FH);const ox=FW/2-56,oy=24+Math.sin(t*1.2)*.6;
    f.drawImage(capCara,ox,oy);f.save();f.globalCompositeOperation='source-atop';f.restore();
    luz(.45,[{x:FW/2+40,y:150,r:120,col:'rgba(92,225,255,.6)',a:.45},{x:FW/2,y:70,r:70}])}},
  /* 7. coge la carta: la luz se va con ella y salta la alarma */
  {dur:3.2,musica:2,son:[[1.1,'alarma']],dib:t=>{f.drawImage(camarote,0,0);const coge=t>.5;f.drawImage(coge?capCoge:capF[0],214,97);
    const cy=coge?82+Math.min(1,(t-.5)*3)*28:82,cx=coge?256-Math.min(1,(t-.5)*3)*12:256;f.drawImage(cris,cx,cy,coge?10:16,coge?11:18);
    if(t>1.1){alarma.on=1;luzAlarma(t,FW/2,24)}
    luz(.7,[{x:151,y:96,r:46,col:'rgba(255,190,90,.6)',a:.5},{x:cx+6,y:cy+8,r:coge?34:58,col:'rgba(92,225,255,.55)',a:.5},{x:FW/2,y:24,r:t>1.1?140:0,col:'rgba(255,40,30,.35)',a:.4}])}},
  /* 8. Ojo Rojo en la pantalla del intercomunicador */
  {dur:4.4,voz:['ojo',.2,'ojo'],musica:2,dib:t=>{f.fillStyle='#0a0608';f.fillRect(0,0,FW,FH);const sx=(Math.random()-.5)*2,sy=(Math.random()-.5)*2;
    f.fillStyle=GM3;f.fillRect(70+sx,30+sy,180,122);f.fillStyle='#160a0c';f.fillRect(78+sx,38+sy,164,106);
    f.save();f.beginPath();f.rect(78+sx,38+sy,164,106);f.clip();f.drawImage(ojoG,FW/2-43+sx,46+sy+Math.sin(t*14)*.8);
    f.globalCompositeOperation='source-atop';f.fillStyle='rgba(255,60,60,.18)';f.fillRect(78,38,164,106);f.restore();
    for(let y=38;y<144;y+=2){f.fillStyle='rgba(0,0,0,.25)';f.fillRect(78+sx,y+sy,164,1)}if(Math.random()<.08){f.fillStyle='rgba(255,255,255,.08)';f.fillRect(78,38+Math.random()*100,164,4)}
    luzAlarma(t+3,FW/2,20)}},
  /* 9. huida por el pasillo: la tripulación delante, los guardias detrás */
  {dur:12.4,voz:[['trip1_'+vozT(tA)+'_'+(fem?'f':'m'),.3,'tripA'],['guardia2_'+(fem?'f':'m'),4.6,'guardia'],['trip2_'+vozT(tB),8.3,'tripB']],musica:3,dib:t=>{const cam=((t*90)%FW);
    f.drawImage(pasillo,cam,0,FW,FH,0,0,FW,FH);const b=Math.abs(Math.sin(t*14))*2,fr=andar(t,9);
    f.drawImage(triA[fr],178,99-b);f.drawImage(capF[fr],138,98-b);pasos(t,.2,.8);
    if(t>3.6){const k=Math.min(1,(t-3.6)/1.5);for(let g=0;g<3;g++)f.drawImage(pirF[(fr+g)%2],-40+g*26+k*40+Math.sin(t*3+g)*4,99-b)}
    luzAlarma(t,FW/2,20);luz(.6,[{x:154,y:110,r:60},{x:80,y:56,r:30,col:'rgba(255,60,60,.4)'},{x:230,y:56,r:30,col:'rgba(255,60,60,.4)'}])}},
  /* 10. el capitán se planta a contraluz */
  {dur:3.6,voz:['cap2_'+cap,.7,'cap'],musica:3,dib:t=>{f.fillStyle='#06050a';f.fillRect(0,0,FW,FH);const g=f.createRadialGradient(FW/2,80,10,FW/2,80,150);g.addColorStop(0,'rgba(255,179,90,.35)');g.addColorStop(1,'rgba(0,0,0,0)');f.fillStyle=g;f.fillRect(0,0,FW,FH);
    f.drawImage(sil,FW/2-sil.width/2,162-sil.height);luzAlarma(t,FW/2,20)}}];
 const QUIEN={voz:['','#aab4be'],cap:[CAP.n,'#e0a040'],ojo:['Ojo Rojo · por el intercomunicador','#ff4d6d'],guardia:['Guardia pirata','#c88a6a'],tripA:[P.trip[0]?P.trip[0].n:'Tripulante','#6cc8dc'],tripB:[(P.trip[1]||P.trip[0]||{n:'Tripulante'}).n,'#6cc8dc']};
 const TEXTO={narr1:'Puerto Garfio. La guarida de Ojo Rojo, el pirata más temido del Cinturón de Kessa.',narr2:'Llevas meses siendo su contramaestre. Esta noche, por fin, te vas… y no piensas irte con las manos vacías.',
  narr3:'La Carta del Vacío. Un cristal que marca la ruta al tesoro del Leviatán.',guardia1:'Otra noche de guardia… y el jefe de juerga en la cantina.',ojo:'¿¡Quién anda en mi camarote!? ¡Que nadie salga del puerto!',
  guardia2_m:'¡Ahí está! ¡Es el contramaestre! ¡Cogedlo!',guardia2_f:'¡Ahí está! ¡Es la contramaestre! ¡Cogedla!'};
 const textoDe=n=>TEXTO[n]||(n.startsWith('cap1')?'Ya es mía.':n.startsWith('cap2')?'Pues abrámonos paso.':n.startsWith('trip1')?(fem?'¡Capitana':'¡Capitán')+', por aquí! Los guardias bajan a la bodega.':'Hay que llegar al puente del carguero y soltar amarras. ¡Ya!');
 /* lista de voces de cada plano */
 PLANOS.forEach(p=>{p.voces=!p.voz?[]:Array.isArray(p.voz[0])?p.voz:[p.voz]});
 const necesarias=[...new Set(PLANOS.flatMap(p=>p.voces.map(v=>v[0])))],VOCES={};

 let vivo=1,iP=0,t0=0,activas=[],sonados={};
 const parar=()=>{for(const s of activas)try{s.parar()}catch(e){}activas=[];if(BUS)BUS.mus.gain.setTargetAtTime(volMus()*VMUS,AC.currentTime,.3)};
 const cerrar=()=>{if(!vivo)return;vivo=0;parar();MUS.forzado=null;AMB.forzado=null;if(BUS)volumenes();c.remove();btn.remove();removeEventListener('keydown',tecla);cb()};
 /* duración real de un plano: la suya o lo que tarde en terminar su última frase */
 const durDe=p=>Math.max(p.dur,...p.voces.map(([n,a])=>a+((VOCES[n]&&VOCES[n].dur)||2.5)+.5));
 const siguiente=()=>{parar();iP++;t0=performance.now();sonados={};pasoT=0;if(iP>=PLANOS.length)cerrar()};
 const tecla=e=>{if(e.key==='Escape'){e.preventDefault();cerrar()}else if([' ','Enter'].includes(e.key)){e.preventDefault();siguiente()}};
 c.addEventListener('pointerdown',siguiente);btn.addEventListener('click',e=>{e.stopPropagation();cerrar()});addEventListener('keydown',tecla);
 MUS.forzado='prologo';MUS.intForzado=0;AMB.forzado='pirata';if(BUS)BUS.mus.gain.setTargetAtTime(volMus()*VMUS,AC.currentTime,.5);
 function cuadro(){if(!vivo)return;const p=PLANOS[iP],t=(performance.now()-t0)/1000,D=durDe(p);
  MUS.intForzado=p.musica;
  /* voces y efectos de este plano en su momento */
  p.voces.forEach(([n,a],k)=>{if(t>=a&&!sonados['v'+k]){sonados['v'+k]=1;const v=VOCES[n];if(v&&v.dur){activas.push({parar:v.play()});if(BUS)BUS.mus.gain.setTargetAtTime(volMus()*VMUS*.35,AC.currentTime,.15);
    setTimeout(()=>{if(vivo&&BUS)BUS.mus.gain.setTargetAtTime(volMus()*VMUS,AC.currentTime,.4)},v.dur*1000)}}});
  (p.son||[]).forEach(([a,s],k)=>{if(t>=a&&!sonados['s'+k]){sonados['s'+k]=1;sfx(s)}});sonarAlarma(t);
  try{p.dib(t)}catch(e){console.error(e)}
  /* la película a la pantalla, ampliada ×2 sin suavizar */
  x.imageSmoothingEnabled=false;x.drawImage(F,0,0,W,H);
  /* franjas de cine y subtítulo de la frase que suena */
  const fb=34;x.fillStyle='#000';x.fillRect(0,0,W,fb);x.fillRect(0,H-fb-14,W,fb+14);
  const hab=p.voces.filter(([n,a])=>t>=a&&t<a+((VOCES[n]&&VOCES[n].dur)||2.5)+.4).pop();
  if(hab){const[n,,q]=hab,[nom,col]=QUIEN[q],txt=textoDe(n);x.textAlign='center';if(nom){x.font='7px Silkscreen';x.fillStyle=col;x.fillText(nom.toUpperCase(),W/2,H-fb-1)}
   x.font=(q==='voz'?'italic ':'')+'13px "Jersey 10"';x.fillStyle=q==='voz'?'#aab4be':'#e8eef2';const pal=txt.split(' ');let l1='',l2='';for(const w of pal){if(!l2&&x.measureText(l1+' '+w).width<W-90)l1+=(l1?' ':'')+w;else l2+=(l2?' ':'')+w}
   x.fillText(l1,W/2,H-fb+14);if(l2)x.fillText(l2,W/2,H-fb+29)}
  /* fundidos */
  const fi=Math.max(0,1-t/.35),fo=Math.max(0,(t-(D-.35))/.35);if(fi||fo){x.globalAlpha=Math.min(1,Math.max(fi,fo));x.fillStyle='#000';x.fillRect(0,0,W,H);x.globalAlpha=1}
  if(t>=D){siguiente();if(!vivo)return}
  requestAnimationFrame(cuadro)}
 /* se cargan las voces (con un tope de espera) y empieza */
 Promise.race([Promise.all(necesarias.map(n=>cargarVoz(n).then(v=>{VOCES[n]=v}))),new Promise(r=>setTimeout(r,6000))]).then(()=>{if(!vivo)return;t0=performance.now();requestAnimationFrame(cuadro)})}
