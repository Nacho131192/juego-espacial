/* La Sombra del Leviatán: guarda el juego para poder jugar sin conexión.
   - La página se pide siempre a la red y, si no contesta, sale la guardada: así nunca se queda en una versión vieja.
   - Lo que lleva ?v=VERSIÓN (código, estilos, láminas) no cambia nunca: se guarda y no se vuelve a pedir.
   - Las voces y los efectos se guardan al oírlos y se comprueban por detrás.
   VERSION la escribe herramientas/version.js; al cambiar, se borra lo guardado de la versión anterior. */
const VERSION='0.74.0',IDI=new URL(self.location).searchParams.get('l')||'es',DIST=IDI==='es'?'dist/':'dist/'+IDI+'/',CACHE='leviatan-'+VERSION+'-'+IDI,CACHE_AUDIO='leviatan-audio',RAIZ=new URL('./',self.location).href;
const guarda=async(c,q,r)=>{if(r&&r.status===200&&r.type==='basic')await(await caches.open(c)).put(q,r.clone());return r};
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(CACHE),r=await fetch(RAIZ,{cache:'no-store'}),html=await r.clone().text();
 /* la lista sale de la propia página: no hay que mantenerla a mano */
 const L=new Set([...html.matchAll(/(?:src|href)="((?:dist|css|iconos|fuentes)\/[^"]+|manifest\.webmanifest)"/g)].map(m=>m[1].replace(/^dist\/(?=\w+\.js)/,DIST).replace(/^manifest\./,m=>IDI==='es'?m:m+IDI+'.')));
 /* el código principal lo pide la página según el idioma: se guarda el de este (index.html registra sw.js?l=idioma) */L.add(DIST+'juego.js?v='+VERSION);
 for(const css of[...L].filter(u=>/\.css/.test(u))){const t=await(await fetch(css)).text();for(const m of t.matchAll(/url\(\.\.\/(fuentes\/[^)"']+)\)/g))L.add(m[1])}
 for(const m of html.matchAll(/url\((img\/[^)]+)\)/g))L.add(m[1]);
 await c.addAll([...L]);await c.put(RAIZ,r);await self.skipWaiting()})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('leviatan-')&&k!==CACHE&&k!==CACHE_AUDIO)await caches.delete(k);await self.clients.claim()})()));
const conPrisa=(p,ms)=>Promise.race([p,new Promise((_,no)=>setTimeout(no,ms))]);
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET'||!q.url.startsWith(RAIZ)||q.headers.has('range'))return;const ruta=q.url.slice(RAIZ.length).split(/[?#]/)[0];
 if(q.mode==='navigate'){if(ruta&&ruta!=='index.html')return;
  e.respondWith((async()=>{/* no-cache: pregunta al servidor aunque el navegador tenga una copia de hace unos minutos */const red=fetch(RAIZ,{cache:'no-cache'}).then(r=>guarda(CACHE,RAIZ,r));try{return await conPrisa(red,4000)}catch(x){return await caches.match(RAIZ)||red}})());return}
 if(/^audio\//.test(ruta)){e.respondWith((async()=>{const v=await caches.match(q),red=fetch(q).then(r=>guarda(CACHE_AUDIO,q,r));if(v){e.waitUntil(red.catch(()=>{}));return v}return red})());return}
 e.respondWith((async()=>await caches.match(q)||fetch(q).then(r=>guarda(CACHE,q,r)))())});
