/* La Sombra del Leviatán: menú PROVISIONAL para revisar las cinemáticas.
   Se abre con el botón «Revisar cinemáticas» de la pantalla de inicio. Lista todas las películas: cada una se puede ver
   (con una partida de prueba, sin tocar la de verdad) y lleva un cuadro para apuntar qué está bien y qué no.
   Las notas se guardan solas en este navegador (localStorage, clave K_REVCINE); «Ver todas las notas» las junta en un cuadro para copiarlas y pegarlas.
   Quitar cuando acabe la revisión: este archivo, su <script> en index.html y el botón de irTitulo (pantallas.js). */
const K_REVCINE='lsl_revision_cine';
const REVCINE=[['a1','A1 · Prólogo: la huida de Puerto Garfio'],['a2','A2 · Soltar amarras'],['a3','A3 · La carta se agrieta'],
 ['b1','B1 · El eco frío'],['b2','B2 · El Anciano canta'],['c1','C1 · La colmena despierta'],['c2','C2 · Hay otra que canta'],
 ['d1','D1 · La llave rota'],['d2','D2 · Lo que guardamos (final cálido)'],['d3','D3 · Lo que es tuyo (final frío)'],
 ['e1','E1 · La llave entera'],['e2','E2 · La puerta se abre'],['e3','E3 · Cruzar (con el epílogo)'],['e4','E4 · Sellar (con el epílogo)'],
 ['e5','E5 · Epílogo y el Comprador'],['f4','F4 · Una luz más']];
let revCap='varo';
const notasRev=()=>leer(K_REVCINE,{});
const textoNotasRev=()=>{const N=notasRev();return'Revisión de cinemáticas · versión '+VERSION+'\n\n'+REVCINE.map(([id,n])=>`## ${n}\n${(N[id]||'').trim()||'(sin notas)'}`).join('\n\n')+'\n'};
/* la misma partida de prueba que usa la página herramientas/cinematicas/a1.html */
const partidaRev=cap=>({cap:{id:cap,vida:20,nivel:1,xp:0},trip:[{id:'rook',n:TRIPS.rook.n,rol:'artillera',ko:0},{id:'ondo',n:TRIPS.ondo.n,rol:'mecanico',ko:0}],sector:1,
 nave:{id:'mula',casco:0,up:{canon:1,torretas:0,motor:1,escudo:0,blindaje:0,garfio:0},salas:{camarotes:1,esclusa:1,armeria:1,bodega:1,enfermeria:0,puente:1}}});

function verRevCine(id){try{audio()}catch(e){}
 const prevP=P,prevD=OPC.dialogos;P=partidaRev(revCap);OPC.dialogos=true;cerrarModales();
 const fin=()=>{P=prevP;OPC.dialogos=prevD;irTitulo();abrirRevisionCine(id)};
 if(id==='a1')cinematicaA1(fin);else cinematicaPeli(id,fin)}

function abrirRevisionCine(foco){const N=notasRev(),esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;');
 const filas=REVCINE.map(([id,n])=>`<div class="rc-fila" data-id="${id}"><div class="rc-cab"><b>${n}</b><button class="btnf" data-a="ver_${id}">▶ Ver</button></div>
  <textarea class="rc-nota" data-id="${id}" rows="2" placeholder="Qué está bien y qué no…">${esc(N[id]||'')}</textarea></div>`).join('');
 const caps=Object.entries(CAPITANES).map(([id,c])=>`<option value="${id}"${id===revCap?' selected':''}>${c.n}</option>`).join('');
 const acc={cerrar:cerrarModales,copiar:()=>{const t=textoNotasRev();(navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(()=>avisoRev('Notas copiadas')).catch(()=>avisoRev('No se ha podido copiar: usa «Ver todas las notas»'))},
  todas:()=>{const v=modal(`<h3>Todas las notas</h3><span class="dim">Selecciónalo todo, cópialo y pégalo donde quieras.</span><textarea class="rc-todo" readonly rows="16">${esc(textoNotasRev())}</textarea>
   <div class="fila"><button data-a="volver">Volver</button></div>`,{volver:()=>v.remove()},'modal panel rc-modal');const t=v.querySelector('textarea');t.focus();t.select()}};
 for(const[id]of REVCINE)acc['ver_'+id]=()=>verRevCine(id);
 const d=modal(`<div class="rc"><span class="lbl">Provisional · solo para revisar</span><h3>Revisar cinemáticas</h3>
  <div class="fila rc-top"><label class="lbl">Capitán <select class="rc-cap">${caps}</select></label><span class="dim rc-aviso">Las notas se guardan solas en este navegador.</span></div>
  <div class="rc-lista">${filas}</div>
  <div class="fila"><button class="sec" data-a="copiar">Copiar notas</button><button class="sec" data-a="todas">Ver todas las notas</button><button data-a="cerrar">Cerrar</button></div></div>`,acc,'modal panel rc-modal');
 d.querySelector('.rc-cap').onchange=e=>{revCap=e.target.value};
 /* cada cuadro se guarda al escribir */
 d.querySelectorAll('.rc-nota').forEach(t=>{t.addEventListener('keydown',e=>e.stopPropagation());t.addEventListener('input',()=>{const M=notasRev();M[t.dataset.id]=t.value;localStorage.setItem(K_REVCINE,JSON.stringify(M))})});
 if(foco){const f=d.querySelector(`.rc-fila[data-id="${foco}"]`);if(f){f.scrollIntoView({block:'center'});const t=f.querySelector('textarea');t&&t.focus()}}
 return d}
function avisoRev(t){const s=document.querySelector('.rc-aviso');if(s){s.textContent=t;setTimeout(()=>{if(s.isConnected)s.textContent='Las notas se guardan solas en este navegador.'},2500)}}
