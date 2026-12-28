/* La Sombra del Leviatán: el juego como aplicación. Registra sw.js (que lo guarda para jugar sin conexión) y ofrece instalarlo
   desde Opciones. En el iPhone no hay botón que valga: se añade a mano a la pantalla de inicio, y se explica cómo. */
const INSTALA={ev:null,
 esApp:()=>matchMedia('(display-mode:standalone),(display-mode:fullscreen)').matches||navigator.standalone===true,
 esIos:()=>/iPhone|iPad|iPod/.test(navigator.userAgent)||(/Macintosh/.test(navigator.userAgent)&&navigator.maxTouchPoints>1),
 puede:()=>!PORTAL&&!INSTALA.esApp()&&(!!INSTALA.ev||INSTALA.esIos()),
 pide(b){if(INSTALA.ev){INSTALA.ev.prompt();INSTALA.ev.userChoice.then(r=>{if(r.outcome==='accepted'&&b){b.textContent='Instalado';b.disabled=true}});INSTALA.ev=null;return}
  toast('En Safari: botón Compartir y «Añadir a pantalla de inicio».')}};
addEventListener('beforeinstallprompt',e=>{e.preventDefault();INSTALA.ev=e});
if(!PORTAL&&'serviceWorker'in navigator&&/^https?:$/.test(location.protocol)&&!window.SIN_INTRO&&!/[?&]sinApp/.test(location.search))addEventListener('load',()=>navigator.serviceWorker.register('sw.js?l='+IDIOMA,{updateViaCache:'none'}).catch(()=>{}));

/* ---------- idioma ----------
   El juego se publica entero en cada idioma (dist y dist/en) y la página elige al abrirse: el que se dejó puesto o, la primera vez, el del navegador.
   Cambiarlo es apuntarlo y recargar; antes se comprueba que el otro se puede traer, para no dejar a nadie sin juego por estar sin conexión */
const IDIOMAS_J={es:'Español',en:'English'},OTRO_IDIOMA=IDIOMA==='es'?'en':'es';
const htmlIdioma=()=>`<div class="idi" role="group" aria-label="Idioma">${Object.entries(IDIOMAS_J).map(([k,n])=>`<button class="btnf${k===IDIOMA?' on':''}" data-a="idi" data-v="${k}" lang="${k}" aria-pressed="${k===IDIOMA}">${n}</button>`).join('')}</div>`;
async function ponIdioma(l){if(l===IDIOMA||!IDIOMAS_J[l])return;
 if(location.protocol!=='file:')try{const r=await fetch((l==='es'?'dist/':'dist/'+l+'/')+'juego.js?v='+VERSION);if(!r.ok)throw 0}catch(e){toast('Sin conexión no se puede cambiar de idioma.');return}
 if(P&&escena!=='combate')guardar();try{localStorage.setItem('cv_idioma',l)}catch(e){}location.reload()}
