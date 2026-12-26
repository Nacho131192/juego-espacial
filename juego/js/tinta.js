/* La Sombra del Leviatán: la interfaz en tinta. Pone el color de la campaña en la pantalla (css/tinta.css lo lee en #juego[data-camp]). */
const CAMPS_TINTA=['ojorojo','leviatan','enjambre','velo','arca'];
/* color principal, sombra, fondo y tinta que se lee encima, por campaña (los mismos que en css/tinta.css) */
const ACENTOS={ojorojo:['#ff5a1f','#c83a10','#5e1a08'],leviatan:['#2f8fd6','#1c5f9e','#0c2c50'],enjambre:['#8fbf22','#5f8712','#263a06'],velo:['#8a5af0','#5f35ba','#291458'],arca:['#16a89c','#0c756e','#053a38']};
/* la campaña que se está jugando o, en «Nueva partida», la elegida */
/* al acabar la partida ya no hay P, pero su pantalla sigue siendo de esa campaña */
let CAMP_FIJA=null;
function campTinta(){let c=null;if(CAMP_FIJA)return CAMP_FIJA;if(typeof P!=='undefined'&&P&&P.campana&&escena!=='titulo')c=P.campana;else if(typeof CAMPANAS!=='undefined'&&typeof selCamp!=='undefined'&&CAMPANAS[selCamp])c=CAMPANAS[selCamp].id;return CAMPS_TINTA.includes(c)?c:'ojorojo'}
const acentoDe=c=>ACENTOS[c||campTinta()]||ACENTOS.ojorojo;
function acento(){const j=document.getElementById('juego'),c=campTinta();if(j&&j.dataset.camp!==c)j.dataset.camp=c}
/* rótulo de consola en mayúsculas, escrito como frase. Los nombres propios conservan su mayúscula */
const NOMBRES_P=/(?<![a-záéíóúñ])(?:ojo rojo|madre brasa|madre salmodia|viuda roja|cinturón de kessa|kessa|nebulosa del velo|velo|enjambre|armada|arca|hask|venn|ámbar|cantores|carta del vacío|comprador|cazador del comprador|archivero|guardián del arca|heraldo|tobías espina|cr|ii|iii|iv|vi)(?![a-záéíóúñ])/gi;
const nombraP=t=>t.replace(NOMBRES_P,m=>/^(?:cr|[iv]+)$/i.test(m)?m.toUpperCase():m.toLowerCase().replace(/(^| )(?!de |del |of |the )([a-záéíóúñ])/g,(q,a,b)=>a+b.toUpperCase()));
const aFrase=t=>t?nombraP(t[0].toUpperCase()+t.slice(1).toLowerCase()):'';
/* lo mismo, palabra a palabra: solo cambia las que vienen enteras en mayúsculas («RECARGA 5 S · Espacio» → «Recarga 5 s · Espacio») */
const deCaja=t=>nombraP(t.replace(/(\d) S(?![\wáéíóúñ])/g,'$1 s').replace(/(?<![\wáéíóúñ’'])[A-ZÁÉÍÓÚÑ]{2,}(?:[’'][A-Z]+)?(?![\wáéíóúñ])/g,m=>m.toLowerCase())).replace(/^([^\wáéíóúñ]*)([a-záéíóúñ])/,(q,a,b)=>a+b.toUpperCase());
