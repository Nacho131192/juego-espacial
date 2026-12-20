/* La Sombra del Leviatán: arranque, bucle principal y entrada */
const LZ=document.getElementById('lienzo');LZ.width=W;LZ.height=H;const G=hiCanvas(LZ);
const TECLAS={};let PUNT=null;
addEventListener('keydown',e=>{if(e.target.tagName==='INPUT')return;const k=e.key.toLowerCase();TECLAS[k]=1;
 if(k==='escape'){e.preventDefault();const capas=UI.querySelectorAll('.capa');if(escena==='combate'&&C&&C.estado==='pausa'&&ACC.seguir){ACC.seguir();return}if(alEsc)alEsc();else if(capas.length&&escena!=='resultado')capas[capas.length-1].remove()}
 if(['arrowup','arrowdown','arrowleft','arrowright',' '].includes(k)&&escena==='combate')e.preventDefault();
 if((k===' '||k==='shift')&&escena==='combate'&&!e.repeat)pedirHabilidad();
 if(k==='q'&&escena==='combate'&&!e.repeat&&typeof lanzarPulso==='function')lanzarPulso()});
addEventListener('keyup',e=>{TECLAS[e.key.toLowerCase()]=0});
addEventListener('blur',()=>{for(const k in TECLAS)TECLAS[k]=0;PUNT=null;joyQuita&&joyQuita();if(escena==='combate'&&C&&C.estado==='jugando')pausaCombate()});
const aLienzo=e=>{const r=LZ.getBoundingClientRect();return[(e.clientX-r.left)/r.width*W,(e.clientY-r.top)/r.height*H]};
/* modo táctil: se activa con el primer toque (o si el dispositivo es táctil) */
const JUEGO=document.getElementById('juego');
let TACTIL=matchMedia('(pointer:coarse)').matches;
const ponTactil=v=>{TACTIL=v;document.body.classList.toggle('tactil',v)};ponTactil(TACTIL);
/* mando virtual flotante: aparece donde pones el dedo */
const MANDO=document.createElement('div');MANDO.id='mando';MANDO.innerHTML='<i></i>';JUEGO.appendChild(MANDO);
const POMO=MANDO.firstChild;let JOY=null;
const radioJoy=()=>JUEGO.clientWidth*.065;
function joyPon(e){const r=JUEGO.getBoundingClientRect();JOY={id:e.pointerId,x0:e.clientX,y0:e.clientY,dx:0,dy:0};
 MANDO.style.left=(e.clientX-r.left)+'px';MANDO.style.top=(e.clientY-r.top)+'px';MANDO.classList.add('on');POMO.style.transform=''}
function joyMueve(e){if(!JOY||e.pointerId!==JOY.id)return;const R=radioJoy();let dx=e.clientX-JOY.x0,dy=e.clientY-JOY.y0,d=Math.hypot(dx,dy);
 if(d>R*1.6){/* el mando sigue al dedo si se aleja mucho */const k=(d-R*1.6)/d;JOY.x0+=dx*k;JOY.y0+=dy*k;const r=JUEGO.getBoundingClientRect();MANDO.style.left=(JOY.x0-r.left)+'px';MANDO.style.top=(JOY.y0-r.top)+'px';dx=e.clientX-JOY.x0;dy=e.clientY-JOY.y0;d=Math.hypot(dx,dy)}
 JOY.dx=dx;JOY.dy=dy;const c=Math.min(d,R)/(d||1);POMO.style.transform=`translate(${dx*c}px,${dy*c}px)`}
function joyQuita(e){if(JOY&&(!e||e.pointerId===JOY.id)){JOY=null;MANDO.classList.remove('on')}}
LZ.addEventListener('pointerdown',e=>{audio();if(e.pointerType==='touch'&&!TACTIL)ponTactil(true);const[x,y]=aLienzo(e);
 if(escena==='combate'){LZ.setPointerCapture(e.pointerId);if(e.pointerType==='touch'){if(!JOY)joyPon(e)}else PUNT=[x,y]}
 else if(escena==='mapa'&&!UI.querySelector('.capa'))mapaClick(x,y)});
LZ.addEventListener('pointermove',e=>{if(JOY&&e.pointerId===JOY.id){joyMueve(e);return}const[x,y]=aLienzo(e);if(PUNT)PUNT=[x,y];
 if(escena==='mapa'&&P&&e.pointerType!=='touch'){const n=nodoEn(x,y),h=n&&vecinos(P.nodo).includes(n.id)?n.id:null;if(h!==mapaHover){mapaHover=h;LZ.style.cursor=h!=null?'pointer':''}}});
const soltarP=e=>{if(JOY&&e.pointerId===JOY.id)joyQuita(e);else PUNT=null};LZ.addEventListener('pointerup',soltarP);LZ.addEventListener('pointercancel',soltarP);
addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'&&TACTIL&&!matchMedia('(pointer:coarse)').matches)ponTactil(false)});
document.addEventListener('pointerdown',()=>audio(),{once:true});
document.addEventListener('contextmenu',e=>{if(e.target.closest('#juego'))e.preventDefault()});
/* sin zoom por doble toque ni gestos de pellizco */
document.addEventListener('gesturestart',e=>e.preventDefault());
/* aviso de girar el móvil */
const GIRAR=document.getElementById('girar');let girarVisto=false;
function revisaOrientacion(){const v=TACTIL&&innerHeight>innerWidth&&!girarVisto;GIRAR.classList.toggle('on',v);
 if(v&&escena==='combate'&&C&&C.estado==='jugando')pausaCombate()}
GIRAR.querySelector('button').addEventListener('click',()=>{girarVisto=true;revisaOrientacion()});
addEventListener('resize',revisaOrientacion);addEventListener('orientationchange',()=>setTimeout(revisaOrientacion,200));
document.addEventListener('visibilitychange',()=>{if(document.hidden){joyQuita();PUNT=null;if(escena==='combate'&&C&&C.estado==='jugando')pausaCombate()}});
function entradaMov(){let x=(TECLAS.d||TECLAS.arrowright?1:0)-(TECLAS.a||TECLAS.arrowleft?1:0),y=(TECLAS.s||TECLAS.arrowdown?1:0)-(TECLAS.w||TECLAS.arrowup?1:0);
 if(!x&&!y&&JOY){const d=Math.hypot(JOY.dx,JOY.dy);if(d>radioJoy()*.18){x=JOY.dx/d;y=JOY.dy/d}}
 else if(!x&&!y&&PUNT&&C){const dx=PUNT[0]/ZM-C.pl.x,dy=PUNT[1]/ZM-C.pl.y,d=Math.hypot(dx,dy);if(d>6){x=dx/d;y=dy/d}}return[x,y]}

/* fondo animado del título: nebulosa, estrellas y un carguero que cruza */
let tituloNave=null;
function dibujaTitulo(g,t){g.drawImage(fondo('nebulosa'),0,0);
 for(const s of STARS){const x=((s.x-t*6*s.z)%W+W)%W;g.fillStyle=s.z===3?'#fff':s.z===2?'#9aa3d4':'#4a5080';g.fillRect(x,s.y,s.z===3?1:.5,s.z===3?1:.5)}
 if(!tituloNave){const d=SHIPS[2];tituloNave=raster(d.w,d.h+20,shipP({canon:2,torretas:1,motor:2,escudo:0,blindaje:1,garfio:1},d,undefined,null))}
 /* F5, la cabecera: la Carta del Vacío girando, con las caras que el jugador ha conseguido, y un leviatán muy lejos */
 if(window.cabeceraTitulo)try{cabeceraTitulo(g,t)}catch(e){}
 const s=tituloNave,x=396+Math.sin(t*.4)*14,y=206+Math.sin(t*.7)*5;g.save();g.translate(x,y);g.rotate(Math.PI/2);g.drawImage(s,-s.width/2,-s.height/2,s.width,s.height);g.restore();
 for(let i=0;i<3;i++){g.fillStyle=['#ff9a3c','#ffd34d','#fff3a0'][i];g.fillRect(Math.round(x-s.height*.5-6-((t*30+i*7)%10)),Math.round(y-2+i),3,1)}
 g.fillStyle='#0000000e';if(OPC.escaneo)for(let j=0;j<H;j+=2)g.fillRect(0,j,W,1)}

let tPrev=performance.now(),tGlob=0,hudAcc=0;
function bucle(ahora){const dt=Math.min(.05,(ahora-tPrev)/1000);tPrev=ahora;tGlob+=dt;
 try{
  if(escena!=='combate'&&JOY)joyQuita();
  if(escena==='combate'&&C){if(C.estado==='jugando'||C.estado==='fin')pasoCombate(dt);if(C){dibujaCombate(G);hudAcc+=dt;if(hudAcc>.08){hudAcc=0;hudCombate(false)}}}
  else if((escena==='mapa'||escena==='estacion'||escena==='nave'||escena==='resultado')&&P&&P.mapa)dibujaMapa(G,tGlob);
  else if(escena!=='intro')dibujaTitulo(G,tGlob);
  if(escena!=='intro')musicaSegunEscena();
 }catch(e){console.error(e)}
 requestAnimationFrame(bucle)}

function arrancar(){crearProps();registrarBase();
 /* la intro (intro.js) sale siempre al abrir el juego; no en las páginas de herramientas (SIN_INTRO) ni en las pruebas automáticas */
 const conIntro=window.introJuego&&!window.SIN_INTRO&&!navigator.webdriver&&!/[?&]sinIntro/.test(location.search);
 const ok=()=>{document.getElementById('carga')?.remove();if(conIntro)introJuego(irTitulo);else irTitulo();revisaOrientacion();
  nubeAlArrancar().then(c=>{if(c){toast('Cargado tu progreso más reciente de la nube.');if(escena==='titulo'&&!UI.querySelector('.capa'))irTitulo()}});requestAnimationFrame(bucle)};
 (document.fonts&&document.fonts.ready?Promise.race([document.fonts.ready,new Promise(r=>setTimeout(r,1500))]):Promise.resolve()).then(ok)}
arrancar();
