/* La Sombra del Leviatán: cinemática del prólogo
   La cinemática es A1, «La huida de Puerto Garfio» (js/cine-a1.js): quince planos con decorados pintados, voces reales
   (generadas una vez y guardadas en audio/voces/prologo), música propia y efectos.
   Aquí quedan la entrada y la carga de voces. Tocar pasa al plano siguiente; «Saltar ▸» la termina. */
/* cada idioma, sus voces. Un idioma sin voces lo cuenta todo con los bocadillos */
const VOZ_DIR=/* en un portal, sin voces: no se puede demostrar que se puedan usar para ganar dinero (docs/trailer.md) */PORTAL?'':{es:'audio/voces/prologo/'}[IDIOMA]||'';

/* ---------- voces: se cargan antes de empezar; si no se puede usar WebAudio (p. ej. abriendo el archivo en local), con <audio> ---------- */
function cargarVoz(nombre){if(!VOZ_DIR)return Promise.resolve({dur:0,play:()=>()=>{}});const url=VOZ_DIR+nombre+'.mp3',vol=volVoz;
 const porElemento=()=>new Promise(res=>{const a=new Audio(url);a.preload='auto';let hecho=0;const fin=d=>{if(hecho)return;hecho=1;res({dur:d,play:(v=1)=>{a.currentTime=0;a.volume=Math.min(1,vol()*v);a.play().catch(()=>{});return()=>a.pause()}})};
  a.addEventListener('loadedmetadata',()=>fin(isFinite(a.duration)?a.duration:2.5));a.addEventListener('error',()=>fin(0));setTimeout(()=>fin(isFinite(a.duration)&&a.duration?a.duration:2.5),3500)});
 if(!AC||!BUS||location.protocol==='file:')return porElemento();
 return fetch(url).then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).then(b=>new Promise((ok,ko)=>AC.decodeAudioData(b,ok,ko))).then(buf=>({dur:buf.duration,play:(v=1)=>{
  const s=AC.createBufferSource(),g=AC.createGain();s.buffer=buf;g.gain.value=Math.min(1.4,vol()*v);s.connect(g);g.connect(BUS.comp);s.start();hablaVoz(buf.duration);return()=>{try{s.stop()}catch(e){}}}})).catch(porElemento)}

function cinematicaPrologo(cb){if(OPC.dialogos===false||!P){cb(false);return}cinematicaA1(cb)}
/* cinematica('a2',cb,sin): reproduce una película de CINE.PELIS. Con los diálogos desactivados (o si no existe) hace `sin`, lo que había antes, o sigue sin más */
function cinematica(peli,cb,sin){if(OPC.dialogos===false||!P||!(window.CINE&&CINE.PELIS&&CINE.PELIS[peli])){(sin||cb)();return}cinematicaPeli(peli,cb)}
