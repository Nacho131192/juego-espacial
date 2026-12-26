/* Genera las láminas del juego (juego/img/): el interior de las estaciones y las escenas de los eventos.
     node herramientas/laminas/genera.js              todas
     node herramientas/laminas/genera.js est_velo     solo las que se digan (separadas por comas)
     node herramientas/laminas/genera.js todas /tmp/x en otra carpeta y en png, para mirarlas
   Abre el juego en un navegador sin ventana, prepara los decorados de las películas que hagan falta y monta cada
   lámina con ellos (laminas.js). El juego solo carga las imágenes: pintar estos decorados punto a punto le costaría
   varios segundos cada vez. Usa Playwright, como las pruebas. */
const{chromium}=require('playwright'),fs=require('fs'),path=require('path');
const RAIZ=path.join(__dirname,'..','..'),pide=process.argv[2]&&process.argv[2]!=='todas'?process.argv[2].split(','):null,png=!!process.argv[3],SAL=process.argv[3]||path.join(RAIZ,'juego','img');
(async()=>{fs.mkdirSync(SAL,{recursive:true});const b=await chromium.launch(),cod=fs.readFileSync(path.join(__dirname,'laminas.js'),'utf8');
const abre=async()=>{const p=await b.newPage({viewport:{width:640,height:360}});p.on('pageerror',e=>console.error('error en la página:',e.message));
 await p.goto('file://'+path.join(RAIZ,'juego','index.html'));await p.waitForFunction(()=>typeof irTitulo==='function'&&window.RESTO_LISTO&&document.querySelector('[data-a="nueva"]'));
 await p.evaluate(()=>{OPC.consejos=false;LEG.prologo=1});await p.addScriptTag({content:cod});await p.evaluate(()=>document.fonts.ready);return p};
let p=await abre();const lista=await p.evaluate(()=>Object.entries(LAMINAS).map(([id,l])=>[id,l.pelis||[l.peli]]));
/* por grupos de películas: cada grupo en su página, dos a la vez */
const G={};for(const[id,ps]of lista)if(!pide||pide.includes(id))(G[ps.filter(Boolean).join('+')]=G[ps.filter(Boolean).join('+')]||[]).push(id);
const cola=Object.entries(G);await p.close();let tot=0;
const obrero=async()=>{while(cola.length){const[ps,ids]=cola.shift(),p=await abre();
 for(const k of ps.split('+').filter(Boolean))await p.evaluate(async k=>{const c={b:'leviatan',c:'enjambre',d:'velo',e:'arca'}[k[0]];nuevaPartida('varo','mula',c?{campana:c}:{});prepararPartida();if(window.A1cerrar)try{A1cerrar()}catch(e){}window.A1lista=0;
  k==='a1'?cinematicaA1(()=>{}):cinematicaPeli(k,()=>{});while(!window.A1lista)await new Promise(r=>setTimeout(r,60));PIEZAS[k]={...window.A1A}},k);
 for(const id of ids){const u=await p.evaluate(([id,png])=>monta(id,png),[id,png]).catch(e=>{console.error(id,e.message);return null});if(!u)continue;const d=Buffer.from(u.split(',')[1],'base64');tot+=d.length;fs.writeFileSync(path.join(SAL,id+(png?'.png':'.webp')),d);console.log(id,(d.length/1024).toFixed(0)+' kB')}
 await p.close()}};
await Promise.all([obrero(),obrero()]);console.log('total',(tot/1024).toFixed(0)+' kB');await b.close()})();
