/* Laboratorio de estilos de combate · la página: elegir estilo, comparar con el actual y mezclar por piezas. */
let COMPARA=false,PARADO=false,LENTO=1,corte=.5,listoLab=false;
const NOMBRES={0:'Como está',A:'A · Sobrio',B:'B · Luz y contraste',C:'C · Cómic',M:'A con la luz de B'},PIEZA_N={suelo:'Suelo',pers:'Personajes',fx:'Disparos',luz:'Luz',hud:'Marcador'};
const NOTAS={
 0:['Como está ahora','El combate que se juega hoy, tal cual. Sirve de referencia.',[['Flojea','Suelo plano, disparos que son rectángulos, todo con la misma luz y el capitán perdido entre los suyos.']]],
 A:['Sobrio','El mismo juego, terminado: suelo con relieve, disparos y explosiones dibujados, sombras suaves y una luz discreta. El marcador es el de los menús nuevos.',[['Gana','Es el más coherente con el título, las estaciones y las cinemáticas. No cansa en partidas largas.'],['Pierde','Es el que menos impresiona en una captura.'],['Trabajo','El menor de los tres.']]],
 B:['Luz y contraste','El campo queda en penumbra y los disparos lo iluminan. Cada figura recorta su silueta con la luz más cercana y arroja sombra en contra.',[['Gana','El más espectacular y el que mejor cuenta «vacío y frío». Las balas rojas saltan a la vista.'],['Pierde','Hay que vigilar que lo oscuro no esconda enemigos, y calcula más en cada fotograma.'],['Trabajo','El suelo de cada escenario necesita su versión oscura y sus luces.']]],
 M:['A con la luz de B','La mezcla que recomiendo: suelo, personajes y marcador del sobrio, con los disparos y la luz del segundo, menos oscura porque el suelo es más claro.',[['Gana','Impresiona como el B y se ve todo como en el A. Encaja con el resto del juego.'],['Pierde','Calcula más en cada fotograma que el A; en el móvil habrá que medirlo.'],['Trabajo','Poco más que el A: los suelos sirven tal cual, sin una versión oscura de cada uno.']]],
 C:['Cómic','Contorno de tinta, colores planos, trama de puntos, estallidos y rótulos. Las figuras se estiran y se aplastan.',[['Gana','El que se lee mejor y el que tiene más carácter: nadie lo confunde con otro juego.'],['Pierde','Choca con las cinemáticas y con el tono de la historia. O se cambia el resto del juego, o parecen dos.'],['Trabajo','El mayor: arrastra menús, estaciones y retratos.']]]};
const $=s=>document.querySelector(s);
const MEZCLA='AABBA';
function estiloUnico(){if(PIEZAS.map(k=>MIX[k]).join('')===MEZCLA)return'M';return PIEZAS.every(k=>MIX[k]===MIX.suelo)?MIX.suelo:null}
function refresca(){const u=estiloUnico();document.querySelectorAll('[data-est]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.est===u));document.querySelectorAll('[data-pz]').forEach(b=>b.setAttribute('aria-pressed',MIX[b.dataset.pz]===b.dataset.v));
 $('#rD').textContent=u?NOMBRES[u]:'Tu mezcla';$('#btComp').setAttribute('aria-pressed',COMPARA);$('#btPausa').setAttribute('aria-pressed',PARADO);$('#btLento').setAttribute('aria-pressed',LENTO<1);
 const n=u?NOTAS[u]:['Tu mezcla','Cada pieza con el estilo que has elegido: '+PIEZAS.map(k=>PIEZA_N[k].toLowerCase()+' '+(MIX[k]==='0'?'como está':MIX[k])).join(', ')+'.',[]];
 $('#nota').innerHTML=`<h2>${n[0]}</h2><p>${n[1]}</p><dl>${n[2].map(([a,b])=>`<dt>${a}</dt><dd>${b}</dd>`).join('')}</dl>`;
 document.body.classList.toggle('compara',COMPARA);ponMarcador(MIX.hud);if(COMPARA&&MIX.hud!=='0'){UI.hidden=false;if(!UI.firstChild||!document.getElementById('hbot'))hudCombate(true)}recorta();history.replaceState(null,'',location.pathname+location.search+'#'+PIEZAS.map(k=>MIX[k]).join(''))}
function recorta(){const c=corte*100,m=$('#marc');if(COMPARA&&MIX.hud!=='0'){UI.style.clipPath=`inset(0 ${100-c}% 0 0)`;m.style.clipPath=`inset(0 0 0 ${c}%)`}else UI.style.clipPath=m.style.clipPath='';$('#raya').style.left=c+'%';JUEGO.style.setProperty('--c',c+'%')}
function elige(e){PIEZAS.forEach((k,i)=>MIX[k]=e==='M'?MEZCLA[i]:e);refresca();prepara()}
/* las piezas caras se pintan la primera vez que hacen falta */
function prepara(){const s=MIX.suelo;if(s!=='0'&&!SUELOS[s])SUELOS[s]=pintaSuelo(s)}
/* explosiones y figuras por adelantado, a ratos, para que no haya tirones */
let cola=[];function precarga(){cola=[];for(const e of['A','B','C']){for(const r of[14,24,34])for(const v of[0,1])cola.push(()=>explosionF(e,r,v));for(const k of['cap','c_gorm','c_vex','c_sira','pir','tir','bug','granadero','bruto'])if(spr[k])cola.push(()=>figuraL(k,e))}}
const[LCMP,X0]=(()=>{const c=document.createElement('canvas');c.width=W;c.height=H;return[c,hiCanvas(c)]})();
let tLab=0,aHud=0;const TIEMPOS=[];
function cuadro(ahora){requestAnimationFrame(cuadro);const dt=Math.min(.05,(ahora-tLab)/1000);tLab=ahora;if(!listoLab)return;try{
 if(!PARADO)paso(dt*LENTO);const a=performance.now();pinta(G,MIX);if(COMPARA){pinta(X0,TODO0);G.save();G.setTransform(1,0,0,1,0,0);G.beginPath();G.rect(0,0,corte*LZ_W,LZ_H);G.clip();G.drawImage(LCMP,0,0,LZ_W,LZ_H);G.restore()}
 TIEMPOS.push(performance.now()-a);if(TIEMPOS.length>120)TIEMPOS.shift();
 if((aHud+=dt)>.08){aHud=0;actMarcador()}if(cola.length)cola.shift()()}catch(e){console.error(e)}}
const TODO0={suelo:'0',pers:'0',fx:'0',luz:'0',hud:'0'};let LZ_W,LZ_H;
/* el juego llama aquí en vez de a su título: arranca la escena */
irTitulo=()=>{};
(document.fonts?Promise.race([Promise.all([document.fonts.load('27px "Jersey 10"'),document.fonts.load('10px Silkscreen'),document.fonts.load('600 15px "IBM Plex Sans Condensed"')]),new Promise(r=>setTimeout(r,2500))]):Promise.resolve()).then(()=>{
 aplicaOpc=()=>{};UI.innerHTML='';
 LZ_W=LCMP.getAttribute?+LCMP.getAttribute('width')||W*R:W*R;LZ_H=LZ_W*H/W;const h=location.hash.slice(1);if(/^[0ABC]{5}$/.test(h))PIEZAS.forEach((k,i)=>MIX[k]=h[i]);else if(/^[0ABCM]$/.test(h))PIEZAS.forEach((k,i)=>MIX[k]=h==='M'?MEZCLA[i]:h);
 montaEscena();for(let i=0;i<420;i++)paso(1/60);for(const e of['A','B','C'])SUELOS[e]=pintaSuelo(e);precarga();refresca();$('#espera').remove();listoLab=true;requestAnimationFrame(cuadro);window.LISTO=1});
/* mandos */
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.est)elige(b.dataset.est);else if(b.dataset.pz){MIX[b.dataset.pz]=b.dataset.v;refresca();prepara()}
 else if(b.id==='btComp'){COMPARA=!COMPARA;refresca()}else if(b.id==='btPausa'){PARADO=!PARADO;refresca()}else if(b.id==='btLento'){LENTO=LENTO<1?1:.3;refresca()}else if(b.id==='btOtra'){montaEscena();for(let i=0;i<200;i++)paso(1/60)}});
addEventListener('keydown',e=>{if(e.ctrlKey||e.metaKey||e.altKey)return;const k={1:'0',2:'A',3:'B',4:'C',5:'M'}[e.key];if(k){elige(k);e.stopImmediatePropagation()}else if(e.key===' '&&!e.target.closest?.('button')){e.preventDefault();e.stopImmediatePropagation();PARADO=!PARADO;refresca()}},true);
{const r=$('#raya'),mueve=e=>{const c=JUEGO.getBoundingClientRect();corte=lim((e.clientX-c.left)/c.width,.03,.97);recorta()};r.addEventListener('pointerdown',e=>{r.setPointerCapture(e.pointerId);e.stopPropagation()});r.addEventListener('pointermove',e=>{if(r.hasPointerCapture(e.pointerId))mueve(e)});r.addEventListener('keydown',e=>{const d={ArrowLeft:-.03,ArrowRight:.03}[e.key];if(d){corte=lim(corte+d,.03,.97);recorta();e.preventDefault()}})}
