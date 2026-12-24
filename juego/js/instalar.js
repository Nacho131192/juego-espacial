/* La Sombra del Leviatán: el juego como aplicación. Registra sw.js (que lo guarda para jugar sin conexión) y ofrece instalarlo
   desde Opciones. En el iPhone no hay botón que valga: se añade a mano a la pantalla de inicio, y se explica cómo. */
const INSTALA={ev:null,
 esApp:()=>matchMedia('(display-mode:standalone),(display-mode:fullscreen)').matches||navigator.standalone===true,
 esIos:()=>/iPhone|iPad|iPod/.test(navigator.userAgent)||(/Macintosh/.test(navigator.userAgent)&&navigator.maxTouchPoints>1),
 puede:()=>!INSTALA.esApp()&&(!!INSTALA.ev||INSTALA.esIos()),
 pide(b){if(INSTALA.ev){INSTALA.ev.prompt();INSTALA.ev.userChoice.then(r=>{if(r.outcome==='accepted'&&b){b.textContent='Instalado';b.disabled=true}});INSTALA.ev=null;return}
  toast('En Safari: botón Compartir y «Añadir a pantalla de inicio».')}};
addEventListener('beforeinstallprompt',e=>{e.preventDefault();INSTALA.ev=e});
if('serviceWorker'in navigator&&/^https?:$/.test(location.protocol)&&!window.SIN_INTRO&&!/[?&]sinApp/.test(location.search))addEventListener('load',()=>navigator.serviceWorker.register('sw.js',{updateViaCache:'none'}).catch(()=>{}));
