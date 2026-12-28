/* La Sombra del Leviatán: arranque, bucle principal y entrada */
const LZ=document.getElementById('lienzo');LZ.width=W;LZ.height=H;const G=hiCanvas(LZ);
const TECLAS={};let PUNT=null;
addEventListener('keydown',e=>{if(e.target.tagName==='INPUT'&&!(e.target.type==='range'&&!/^arrow(left|right)$/i.test(e.key)))return;const k=e.key.toLowerCase();
 /* la pantalla de controles está esperando una tecla nueva (controles.js) */
 if(ESPERA_T){e.preventDefault();if(!e.repeat)ESPERA_T(k);return}
 if(e.isTrusted)usaPad(0);TECLAS[k]=1;const ac=accionDe(k),luchando=escena==='combate'&&C&&(C.estado==='jugando'||C.estado==='fin');
 if(k==='escape'){e.preventDefault();const capas=UI.querySelectorAll('.capa');if(escena==='combate'&&C&&C.estado==='pausa'&&ACC.seguir&&capas.length<2){ACC.seguir();return}if(alEsc)alEsc();else if(capas.length&&escena!=='resultado')capas[capas.length-1].remove();return}
 if((e.ctrlKey||e.metaKey)&&k!=='control')return;/* los atajos del navegador no se tocan */
 if(!luchando||UI.querySelector('.capa')){/* las flechas mueven el foco, como la cruceta del mando */
  const f={arrowup:[0,-1],arrowdown:[0,1],arrowleft:[-1,0],arrowright:[1,0]}[k];if(f&&!e.defaultPrevented&&!document.querySelector('.cine-trans')&&escena!=='intro'&&navega(...f))e.preventDefault();return}
 if(['arrowup','arrowdown','arrowleft','arrowright',' ','tab'].includes(k)||ac)e.preventDefault();if(e.repeat)return;
 if(ac==='hab')pedirHabilidad();else if(ac==='pulso')typeof lanzarPulso==='function'&&lanzarPulso();else if(ac==='post')sigPostura();else if(ac==='pausa')pausaCombate();else if(ac==='p1'||ac==='p2'||ac==='p3')ponPostura(POST_K[+ac[1]-1])});
addEventListener('keyup',e=>{TECLAS[e.key.toLowerCase()]=0});
addEventListener('blur',()=>{for(const k in TECLAS)TECLAS[k]=0;PUNT=null;joyQuita&&joyQuita();if(escena==='combate'&&C&&C.estado==='jugando')pausaCombate()});
const aLienzo=e=>{const r=LZ.getBoundingClientRect();return[(e.clientX-r.left)/r.width*W,(e.clientY-r.top)/r.height*H]};
/* modo táctil: se activa con el primer toque (o si el dispositivo es táctil) */
const JUEGO=document.getElementById('juego');
let TACTIL=matchMedia('(pointer:coarse)').matches;
const ponTactil=v=>{TACTIL=v;document.body.classList.toggle('tactil',v);if(typeof mideBandas==='function'&&typeof BANDAS!=='undefined')mideBandas()};document.body.classList.toggle('tactil',TACTIL);
/* mando virtual flotante: aparece donde pones el dedo */
const MANDO=document.createElement('div');MANDO.id='mando';MANDO.innerHTML='<i></i>';document.body.appendChild(MANDO);
const POMO=MANDO.firstChild;let JOY=null;
const radioJoy=()=>JUEGO.clientWidth*.065;
function joyPon(e){JOY={id:e.pointerId,x0:e.clientX,y0:e.clientY,dx:0,dy:0};
 MANDO.style.left=e.clientX+'px';MANDO.style.top=e.clientY+'px';MANDO.classList.add('on');POMO.style.transform=''}
function joyMueve(e){if(!JOY||e.pointerId!==JOY.id)return;const R=radioJoy();let dx=e.clientX-JOY.x0,dy=e.clientY-JOY.y0,d=Math.hypot(dx,dy);
 if(d>R*1.6){/* el mando sigue al dedo si se aleja mucho */const k=(d-R*1.6)/d;JOY.x0+=dx*k;JOY.y0+=dy*k;MANDO.style.left=JOY.x0+'px';MANDO.style.top=JOY.y0+'px';dx=e.clientX-JOY.x0;dy=e.clientY-JOY.y0;d=Math.hypot(dx,dy)}
 JOY.dx=dx;JOY.dy=dy;if(!LEG.dedo&&d>R*.6)yaSabeMover();const c=Math.min(d,R)/(d||1);POMO.style.transform=`translate(${dx*c}px,${dy*c}px)`}
/* la primera vez que se arrastra la palanca, sobra la ayuda que dice cómo */
function yaSabeMover(){LEG.dedo=1;guardarLegado();const e=UI.querySelector('.hud .br .solo-tactil');if(e)e.remove()}
function joyQuita(e){if(JOY&&(!e||e.pointerId===JOY.id)){JOY=null;MANDO.classList.remove('on')}}
LZ.addEventListener('pointerdown',e=>{audio();if(e.pointerType==='touch'&&!TACTIL)ponTactil(true);const[x,y]=aLienzo(e);
 if(escena==='combate'){LZ.setPointerCapture(e.pointerId);if(e.pointerType==='touch'){if(!JOY)joyPon(e)}else PUNT=[x,y]}
 else if(escena==='mapa'&&!UI.querySelector('.capa'))mapaClick(x,y)});
LZ.addEventListener('pointermove',e=>{if(JOY&&e.pointerId===JOY.id){joyMueve(e);return}const[x,y]=aLienzo(e);if(PUNT)PUNT=[x,y];
 if(escena==='mapa'&&P&&e.pointerType!=='touch'){const n=nodoEn(x,y),h=n&&vecinos(P.nodo).includes(n.id)?n.id:null;if(h!==mapaHover){mapaHover=h;LZ.style.cursor=h!=null?'pointer':''}}});
const soltarP=e=>{if(JOY&&e.pointerId===JOY.id)joyQuita(e);else PUNT=null};LZ.addEventListener('pointerup',soltarP);LZ.addEventListener('pointercancel',soltarP);
addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'&&TACTIL&&!matchMedia('(pointer:coarse)').matches)ponTactil(false)});
/* dentro del marco de otra página, un toque no siempre nos da el teclado: se pide */
addEventListener('pointerdown',()=>{if(!document.hasFocus())window.focus()},true);
document.addEventListener('pointerdown',()=>audio(),{once:true});
document.addEventListener('contextmenu',e=>{if(e.target.closest('#juego'))e.preventDefault()});
/* sin zoom por doble toque ni gestos de pellizco */
document.addEventListener('gesturestart',e=>e.preventDefault());
/* aviso de girar el móvil */
const GIRAR=document.getElementById('girar');let girarVisto=false;
function revisaOrientacion(){/* los portales tienen su propio aviso */if(PORTAL)return;const v=TACTIL&&innerHeight>innerWidth&&(!girarVisto||innerWidth<560);GIRAR.classList.toggle('on',v);/* en un teléfono, en vertical no caben los botones: ahí el aviso no se puede saltar (en una tableta, sí) */GIRAR.classList.toggle('fijo',innerWidth<560);
 if(v&&escena==='combate'&&C&&C.estado==='jugando')pausaCombate()}
GIRAR.querySelector('.sec').addEventListener('click',()=>{girarVisto=true;revisaOrientacion()});
/* donde el navegador deja fijar la orientación (Android), un botón gira la pantalla aunque el móvil la tenga bloqueada */
{const b=GIRAR.querySelector('.poner'),d=document.documentElement;if(screen.orientation&&screen.orientation.lock&&(d.requestFullscreen||d.webkitRequestFullscreen))b.addEventListener('click',()=>{if(!document.fullscreenElement)pantallaCompleta();else screen.orientation.lock('landscape').catch(()=>{})});else b.remove()}
addEventListener('resize',revisaOrientacion);addEventListener('orientationchange',()=>setTimeout(revisaOrientacion,200));
document.addEventListener('visibilitychange',()=>{if(document.hidden){joyQuita();PUNT=null;if(escena==='combate'&&C&&C.estado==='jugando')pausaCombate()}});
function entradaMov(){let x=(pulsada('der')?1:0)-(pulsada('izq')?1:0),y=(pulsada('aba')?1:0)-(pulsada('arr')?1:0);if(!x&&!y&&(PAD.x||PAD.y))return[PAD.x,PAD.y];
 if(!x&&!y&&JOY){const d=Math.hypot(JOY.dx,JOY.dy);if(d>radioJoy()*.18){x=JOY.dx/d;y=JOY.dy/d}}
 else if(!x&&!y&&PUNT&&C){const dx=PUNT[0]/ZM-C.pl.x,dy=PUNT[1]/ZM-C.pl.y,d=Math.hypot(dx,dy);if(d>6){x=dx/d;y=dy/d}}return[x,y]}

/* fondo de la portada y de las pantallas de fuera de la partida (titulo.js) */
const dibujaTitulo=(g,t)=>TITULO.dibuja(g,t);

let tPrev=performance.now(),tGlob=0,hudAcc=0;
function bucle(ahora){const ms=ahora-tPrev,dt=Math.min(.05,ms/1000);tPrev=ahora;tGlob+=dt;
 try{leeMando(dt);if(document.body.dataset.esc!==escena){barridoT(document.body.dataset.esc,escena);document.body.dataset.esc=escena;mideBandas()}
  if(escena!=='combate'&&JOY)joyQuita();
  if(escena==='combate'&&C){if(C.estado==='jugando'||C.estado==='fin'){/* en un impacto grande la acción se para unas centésimas (impacto.js) */if(!IMPACTO.parado(dt))pasoCombate(dt);mideLigero(ms)}if(C){dibujaCombate(G);hudAcc+=dt;if(hudAcc>.08){hudAcc=0;hudCombate(false)}}}
  else if((escena==='mapa'||escena==='estacion'||escena==='nave'||escena==='resultado')&&P&&P.mapa)dibujaMapa(G,tGlob);
  else if(escena!=='intro')dibujaTitulo(G,tGlob);
  if(escena!=='intro')musicaSegunEscena();
  if(typeof GUIA!=='undefined')GUIA.paso(dt);
  if(typeof GESTO!=='undefined'&&(TACTIL||GESTO.activo))GESTO.paso(dt);
 }catch(e){console.error(e)}
 requestAnimationFrame(bucle)}

/* lo que no hace falta en la portada (películas, decorados de las campañas, prólogo jugable…) va en dist/luego.js y se pide ahora. En las
   páginas de herramientas, que cargan los archivos sueltos, ya está todo. RESTO se cumple cuando está; si falla la red, se reintenta */
var RESTO_LISTO=!document.getElementById('luego');
var RESTO=RESTO_LISTO?Promise.resolve():new Promise(ok=>{const u=document.getElementById('luego').getAttribute('href');let n=0;const pide=()=>{const s=document.createElement('script');s.src=u;s.onload=()=>{RESTO_LISTO=true;ok()};s.onerror=()=>{s.remove();if(++n===2)toast('Sin conexión: falta por cargar parte del juego.');setTimeout(pide,Math.min(8000,1000*n))};document.head.append(s)};pide()});
function arrancar(){aplicaOpc();crearProps();registrarBase();
 /* la intro (intro.js) sale siempre al abrir el juego; no en las páginas de herramientas (SIN_INTRO) ni en las pruebas automáticas */
 const conIntro=window.introJuego&&!window.SIN_INTRO&&!navigator.webdriver&&!/[?&]sinIntro/.test(location.search);
 const ok=()=>{if(!conIntro&&window.PUERTA0)PUERTA0.quita();if(conIntro)PORTAL&&nuncaJugo()?introJuego(empiezaYa,1):introJuego(irTitulo);else irTitulo();revisaOrientacion();
  nubeAlArrancar().then(c=>{if(c){toast('Cargado tu progreso más reciente de la nube.');if(escena==='titulo'&&!UI.querySelector('.capa'))irTitulo()}});requestAnimationFrame(bucle)};
 (document.fonts&&document.fonts.ready?Promise.race([document.fonts.ready,new Promise(r=>setTimeout(r,1500))]):Promise.resolve()).then(ok)}
arrancar();
