/* La Sombra del Leviatán: con qué se juega.
   - Teclas: cada acción tiene una tecla que se puede cambiar (OPC.teclas) y, algunas, otra fija (flechas, Mayús, Esc).
   - Mando: el palanca o la cruceta mueven; en los menús, el foco salta al botón que haya en esa dirección.
   - Flechas en los menús: lo mismo que la cruceta.
   - Bandas: en los móviles alargados, los controles táctiles salen de la imagen y ocupan las franjas negras de los lados. */

/* ================= TECLAS ================= */
/* acción: [nombre, tecla de serie, teclas fijas] */
const ACCIONES={arr:['Arriba','w',['arrowup']],aba:['Abajo','s',['arrowdown']],izq:['Izquierda','a',['arrowleft']],der:['Derecha','d',['arrowright']],
 hab:['Habilidad',' ',['shift']],post:['Cambiar de postura','e',[]],p1:['Postura de fuego','1',[]],p2:['Postura de defensa','2',[]],p3:['Postura de huida','3',[]],pulso:['Pulso de la llave','q',[]],pausa:['Pausa','p',['escape']]};
const teclaDe=a=>(OPC.teclas&&OPC.teclas[a])||ACCIONES[a][1];
/* qué hace una tecla: manda la elegida por el jugador; las fijas solo si nadie las ha tomado */
function accionDe(k){for(const a in ACCIONES)if(teclaDe(a)===k)return a;for(const a in ACCIONES)if(ACCIONES[a][2].includes(k))return a;return null}
const pulsada=a=>!!TECLAS[teclaDe(a)]||ACCIONES[a][2].some(k=>TECLAS[k]&&accionDe(k)===a);
const NOM_TECLA={' ':'Espacio',arrowup:'Flecha arriba',arrowdown:'Flecha abajo',arrowleft:'Flecha izquierda',arrowright:'Flecha derecha',shift:'Mayús',control:'Ctrl',alt:'Alt',enter:'Intro',tab:'Tab',backspace:'Retroceso',escape:'Esc',capslock:'Bloq Mayús',delete:'Supr',insert:'Insert',home:'Inicio',end:'Fin',pageup:'Re Pág',pagedown:'Av Pág'};
const FLECHA={arrowup:'↑',arrowdown:'↓',arrowleft:'←',arrowright:'→'};
const nomTecla=k=>NOM_TECLA[k]||k.toUpperCase();
/* cómo se llama ahora mismo el control de una acción: el botón del mando si se está jugando con él, o su tecla */
const BOTON_DE={hab:'A',pulso:'X',post:'RB',pausa:'START'};
const etiquetaCtl=a=>PAD.on&&BOTON_DE[a]?BOTON_DE[a]:nomTecla(teclaDe(a)).toUpperCase();
/* lo mismo, para decirlo dentro de una frase: «con Espacio», «con la Q», «con el botón A» */
const dichoCtl=a=>{const n=nomTecla(teclaDe(a));return PAD.on&&BOTON_DE[a]?'el botón '+BOTON_DE[a]:n.length>1?n:'la '+n};
/* cambia la tecla de una acción; si ya la usaba otra, se intercambian */
function cambiaTecla(a,k){k=k.toLowerCase();if(k==='escape'||!ACCIONES[a])return false;const antes=teclaDe(a),otra=Object.keys(ACCIONES).find(b=>b!==a&&teclaDe(b)===k);
 OPC.teclas={...(OPC.teclas||{}),[a]:k};if(otra)OPC.teclas[otra]=antes;guardarOpc();for(const t in TECLAS)TECLAS[t]=0;return true}
/* pantalla de controles: se toca una acción y se pulsa la tecla nueva */
let ESPERA_T=null;
function irControles(volver){let sel=null,teclas=!TACTIL;
 const fila=a=>`<button class="fila-tecla${sel===a?' on':''}" data-a="cambia" data-v="${a}"><span>${ACCIONES[a][0]}</span><span class="tk">${sel===a?'Pulsa una tecla…':nomTecla(teclaDe(a))}</span>${ACCIONES[a][2].length?`<span class="tk fija">o ${ACCIONES[a][2].map(k=>FLECHA[k]||nomTecla(k)).join(' o ')}</span>`:'<span></span>'}</button>`;
 const M=[['Palanca izquierda o cruceta','Mover'],['A','Habilidad'],['X','Pulso de la llave'],['LB y RB','Postura anterior y siguiente'],['Start','Pausa'],['En los menús','A elige, B vuelve, LB y RB cambian pestaña']];
 /* con el dedo: lo que hay en pantalla y para qué sirve. En una pantalla táctil sale esto, y las teclas, con su botón (hay tabletas con teclado) */
 const D=[['Arrastra el dedo','Mover. Sale una palanca donde lo apoyes'],['Botón amarillo','Habilidad, cuando está lleno'],['Fuego, Defensa y Huida','Postura de la nave'],['Botón dorado','Pulso de la llave (El Arca)'],['Dos barras','Pausa'],['Tus armas','Disparan solas']];
 const html=()=>`<div class="cab-opc"><h3>Controles</h3></div>
  <div class="ctl-cuerpo">${teclas?'':`<div class="chapa ctl-mando ctl-dedo"><span class="lbl">Con el dedo</span><div class="ctl-tres">${D.map(([b,t])=>`<div class="ctl-m"><span class="tk">${b}</span><span>${t}</span></div>`).join('')}</div></div>`}${teclas?`<div class="chapa ctl-lista"><span class="lbl">Teclado · toca una para cambiarla</span><div class="ctl-dos">${Object.keys(ACCIONES).map(fila).join('')}</div></div>`:''}
   <div class="chapa ctl-mando"><span class="lbl">Mando${PAD.id?' · conectado':' · conéctalo y pulsa un botón: se activa solo'}</span><div class="ctl-tres">${M.map(([b,t])=>`<div class="ctl-m"><span class="tk">${b}</span><span>${t}</span></div>`).join('')}</div></div></div>
  <div class="opc-pie">${TACTIL?`<button class="sec" data-a="teclas">${teclas?'Con el dedo':'Teclado'}</button>`:''}${teclas?'<button class="sec" data-a="serie">Volver a las de serie</button>':''}<button class="tecla on" data-a="listo" style="margin-left:auto"><span class="led on"></span>Listo<span class="k2">Esc</span></button></div>`;
 const suelta=()=>{sel=null;ESPERA_T=null},capa=modal(html(),{cambia:v=>{sel=sel===v?null:v;ESPERA_T=sel?k=>{if(k!=='escape')cambiaTecla(sel,k);const a=sel;suelta();pinta(a)}:null;pinta(v)},teclas:()=>{teclas=!teclas;suelta();pinta();const b=capa.querySelector('[data-a="teclas"]');b&&b.focus({preventScroll:true})},serie:()=>{delete OPC.teclas;guardarOpc();suelta();pinta()},
  listo:()=>{suelta();capa.remove();alEsc=esc0;volver&&volver()}},'modal panel k opciones controles'),esc0=alEsc;
 const pinta=foco=>{capa.firstChild.innerHTML=html();const b=foco&&capa.querySelector(`[data-v="${foco}"]`);b&&b.focus({preventScroll:true})};
 alEsc=()=>{if(sel){suelta();pinta()}else ACC.listo()}}

/* ================= FOCO EN LOS MENÚS ================= */
const enCombate=()=>escena==='combate'&&C&&C.estado==='jugando';
/* la capa de más arriba, que es la única con la que se puede hablar */
function capaFoco(){if(typeof GUIA!=='undefined'&&GUIA.lee)return GUIA.el;const c=[...UI.querySelectorAll('.capa,#ficha-aviso,#consejo')].filter(e=>e.offsetParent||e.getClientRects().length);return c[c.length-1]||(enCombate()?null:UI)}
const enfocables=raiz=>[...raiz.querySelectorAll('button:not([disabled]),input:not([disabled])')].filter(b=>{const r=b.getBoundingClientRect();return r.width>2&&r.height>2&&getComputedStyle(b).visibility!=='hidden'});
/* el botón al que va el foco si no hay ninguno: el principal de la pantalla */
const principal=raiz=>{const L=enfocables(raiz);return L.find(b=>b.matches('.tecla.on,.continuar'))||L.find(b=>!b.closest('.tabs'))||L[0]};
function mueveFoco(dx,dy){const raiz=capaFoco();if(!raiz)return false;const L=enfocables(raiz),act=document.activeElement;if(!L.length)return false;
 if(!L.includes(act)){principal(raiz).focus();return true}
 if(act.type==='range'&&dx){act.value=+act.value+dx*(+act.step||1);act.dispatchEvent(new Event('input',{bubbles:true}));return true}
 const a=act.getBoundingClientRect(),ax=a.left+a.width/2,ay=a.top+a.height/2;let mejor=null,mc=1e9;
 for(const b of L){if(b===act)continue;const r=b.getBoundingClientRect(),hueco=dx?(dx>0?r.left-a.right:a.left-r.right):(dy>0?r.top-a.bottom:a.top-r.bottom);if(hueco<-4)continue;
  /* de lado: lo que se separa de la fila o de la columna en la que estás */
  const lado=dx?Math.max(0,r.top-a.bottom,a.top-r.bottom):Math.max(0,r.left-a.right,a.left-r.right),centro=dx?Math.abs(r.top+r.height/2-ay):Math.abs(r.left+r.width/2-ax),c=Math.max(0,hueco)+lado*2.6+centro*.35;
  if(c<mc){mc=c;mejor=b}}
 if(mejor){mejor.focus({preventScroll:true});mejor.scrollIntoView({block:'nearest',inline:'nearest'});sfx('click')}return !!mejor}
/* en la carta, arriba y abajo recorren los destinos a los que se puede saltar */
const enMapa=()=>escena==='mapa'&&P&&P.mapa&&!(typeof GUIA!=='undefined'&&GUIA.lee)&&!UI.querySelector('.capa');
function mueveMapa(d){const v=vecinos(P.nodo).map(i=>P.mapa.nodos[i]).filter(Boolean).sort((a,b)=>a.y-b.y);if(!v.length)return;const i=v.findIndex(n=>n.id===mapaSel);mapaSel=v[i<0?(d>0?0:v.length-1):(i+d+v.length)%v.length].id;sfx('mapaNodo');pintarMapa();const b=UI.querySelector('[data-a="saltar"]');b&&b.focus({preventScroll:true})}
function navega(dx,dy){if(enMapa()&&dy){mueveMapa(dy);return true}return mueveFoco(dx,dy)}
function cambiaPest(d){const raiz=capaFoco();if(!raiz)return;const L=[...raiz.querySelectorAll('.tabs button')];if(L.length<2)return;const i=L.findIndex(b=>b.classList.contains('on')),q=L[(i+d+L.length)%L.length],v=q.dataset.v;q.click();const n=[...UI.querySelectorAll('.tabs button')].find(b=>b.dataset.v===v);n&&n.focus({preventScroll:true})}
const teclaFalsa=k=>dispatchEvent(new KeyboardEvent('keydown',{key:k,bubbles:true,cancelable:true}));

/* ================= MANDO ================= */
/* on: se está usando; x,y: hacia dónde empuja la palanca; b: botones pulsados en la lectura anterior */
const PAD={on:0,id:'',x:0,y:0,b:[],dir:'',rep:0};
const usaPad=v=>{if(PAD.on===v)return;PAD.on=v;document.body.classList.toggle('con-mando',!!v);const e=document.querySelector('#hhab b');if(e)e.textContent=etiquetaCtl('hab')};
/* el estándar de los navegadores: 0 A, 1 B, 2 X, 3 Y, 4 LB, 5 RB, 6 LT, 7 RT, 8 Select, 9 Start, 12-15 cruceta */
function botonPad(i){const peli=!!document.querySelector('.cine-trans')||escena==='intro';
 if(enCombate()&&!UI.querySelector('.capa')){if(i===0||i===7||i===6)pedirHabilidad();else if(i===2||i===3)typeof lanzarPulso==='function'&&lanzarPulso();else if(i===5)sigPostura();else if(i===4)ponPostura(POST_K[(POST_K.indexOf(posturaK())+2)%3]);else if(i===9||i===8)pausaCombate();return}
 if(i===0){const a=document.activeElement,raiz=capaFoco();if(!peli&&raiz&&raiz.contains(a)&&a.tagName==='BUTTON'){a.click();return}if(!peli&&enMapa()){const s=UI.querySelector('[data-a="saltar"]');s?s.click():mueveMapa(1);return}if(!peli&&raiz&&enfocables(raiz).length){principal(raiz).focus();return}teclaFalsa('Enter')}
 else if(i===1||(i===9&&escena==='combate'))teclaFalsa('Escape');
 else if(i===9)peli?teclaFalsa('Escape'):enMapa()?menuPausa():0;
 else if(i===4)cambiaPest(-1);else if(i===5)cambiaPest(1);
 else if(i===3&&enMapa())irNave();else if(i===2&&enMapa()){const e=UI.querySelector('[data-a="est"]');e&&e.click()}}
function leeMando(dt){const L=navigator.getGamepads?navigator.getGamepads():[];let g=null;for(const q of L)if(q&&q.connected!==false&&(!g||q.mapping==='standard'))g=q;
 if(!g){if(PAD.id){PAD.id='';PAD.x=PAD.y=0;PAD.b=[];usaPad(0);if(enCombate())pausaCombate()}return}PAD.id=g.id||'mando';
 const p=i=>{const b=g.buttons[i];return !!(b&&(b.pressed||b.value>.5))},ax=g.axes||[];let x=ax[0]||0,y=ax[1]||0;if(Math.hypot(x,y)<.28)x=y=0;if(p(14))x=-1;if(p(15))x=1;if(p(12))y=-1;if(p(13))y=1;
 if(x||y||g.buttons.some((b,i)=>p(i)))usaPad(1);const m=Math.max(1,Math.hypot(x,y));PAD.x=x/m;PAD.y=y/m;
 for(let i=0;i<g.buttons.length;i++){const v=p(i);if(v&&!PAD.b[i]){audio();if(i<12||i>15)try{botonPad(i)}catch(e){console.error(e)}}PAD.b[i]=v}
 if(!PAD.on||enCombate())return;
 /* en los menús la palanca va a golpes: el primero al momento y, si se mantiene, cada 0,14 s */
 const d=Math.max(Math.abs(x),Math.abs(y))<.55?'':Math.abs(x)>Math.abs(y)?(x>0?'d':'i'):(y>0?'b':'a');
 if(d!==PAD.dir){PAD.dir=d;PAD.rep=.38;if(d)navega(d==='d'?1:d==='i'?-1:0,d==='b'?1:d==='a'?-1:0)}else if(d&&(PAD.rep-=dt)<=0){PAD.rep=.14;navega(d==='d'?1:d==='i'?-1:0,d==='b'?1:d==='a'?-1:0)}
 const sy=ax[3]||0;if(Math.abs(sy)>.3){const r=capaFoco(),c=r&&[...r.querySelectorAll('.cuerpo,.modal,.scroll,.ev-txt')].find(e=>e.scrollHeight>e.clientHeight+4);if(c)c.scrollTop+=sy*900*dt}
 /* tras cambiar de pantalla el foco se pierde: vuelve al botón principal */
 const r=capaFoco();if(r&&!r.contains(document.activeElement)&&!document.querySelector('.cine-trans')&&!enMapa()){const b=principal(r);b&&b.focus({preventScroll:true})}}
addEventListener('pointerdown',()=>usaPad(0),true);

/* ================= BANDAS TÁCTILES ================= */
const BANDA_MIN=62;/* px: con menos no cabe un botón cómodo y los controles se quedan dentro de la imagen */
const BANDAS=['i','d'].map(l=>{const b=document.createElement('div');b.id='banda-'+l;b.className='banda';document.body.appendChild(b);return b});
/* son div y no button para que no les caiga encima el estilo general de los botones */
BANDAS[0].innerHTML=`<div class="bn-pausa" role="button" data-b="pausa" aria-label="Pausa"><i></i><i></i></div><div class="bn-palanca" aria-hidden="true"><i></i></div>`;
BANDAS[1].innerHTML=`<div class="bn-post" role="group" aria-label="Postura de la nave"></div><div class="bn-pulso" role="button" data-b="pulso"><span class="rel"></span><b>Pulso</b></div><div class="bn-hab" role="button" data-b="hab"><span class="rel"></span><b></b></div>`;
function mideBandas(){const r=JUEGO.getBoundingClientRect(),w=Math.min(r.left,innerWidth-r.right),si=TACTIL&&innerWidth>innerHeight&&w>=BANDA_MIN&&OPC.bandas!==false;document.body.classList.toggle('bandas',si);document.body.classList.toggle('zurdo',!!OPC.zurdo);
 document.body.style.setProperty('--bw',Math.round(w)+'px');document.body.style.setProperty('--jw',JUEGO.clientWidth+'px')}
/* repinta lo que cambia: la recarga de la habilidad, la postura y si toca el Pulso */
function pintaBandas(){if(!document.body.classList.contains('bandas')||!C)return;const D=BANDAS[1],po=D.querySelector('.bn-post'),pl=D.querySelector('.bn-pulso'),h=D.querySelector('.bn-hab'),con=conPosturas(),p=C.pl;
 if(con&&!po.children.length)po.innerHTML=POST_K.map(k=>`<div class="bn-p" role="button" data-b="post" data-v="${k}" style="--pc:${POSTURAS[k].col}" aria-label="Postura ${POSTURAS[k].n}"><svg viewBox="0 0 22 22" aria-hidden="true">${ICO_POST[k]}</svg><span>${POSTURAS[k].n}</span></div>`).join('');
 po.style.display=con?'':'none';if(con)for(const b of po.children)b.classList.toggle('on',b.dataset.v===posturaK());
 const u=typeof hayPulso==='function'&&hayPulso();pl.style.display=u?'':'none';if(u){const q=document.getElementById('hpul');pl.style.setProperty('--c',q?q.style.getPropertyValue('--c')||1:1)}
 const c=Math.max(0,Math.min(1,1-p.hab/p.habMax));h.style.setProperty('--c',c);h.classList.toggle('lista',c>=1);const t=HAB[p.habK].n;if(h.lastChild.textContent!==t){h.lastChild.textContent=t;h.firstChild.textContent='';h.firstChild.append(copiaT(icono(icoHab(p.habK))))}}
for(const B of BANDAS)B.addEventListener('pointerdown',e=>{e.preventDefault();audio();if(!TACTIL)ponTactil(true);const b=e.target.closest('[data-b]');
 if(!b){if(B.id==='banda-i'&&enCombate()&&!JOY){B.setPointerCapture(e.pointerId);joyPon(e)}return}
 const a=b.dataset.b;if(!enCombate())return;sfx('click');a==='pausa'?pausaCombate():a==='hab'?pedirHabilidad():a==='pulso'?typeof lanzarPulso==='function'&&lanzarPulso():ponPostura(b.dataset.v)});
BANDAS[0].addEventListener('pointermove',e=>{if(JOY&&e.pointerId===JOY.id)joyMueve(e)});for(const t of['pointerup','pointercancel'])BANDAS[0].addEventListener(t,e=>{if(JOY&&e.pointerId===JOY.id)joyQuita(e)});
addEventListener('resize',()=>mideBandas());addEventListener('orientationchange',()=>setTimeout(mideBandas,250));
