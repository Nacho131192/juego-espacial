/* La Sombra del Leviatán: ¿se calla la música en alguna cinemática? Lee cada película a ritmo normal, sin altavoces y más deprisa que en
   directo, solo con la música, y la mide segundo a segundo de dos maneras: entera, y como la da un altavoz pequeño (sin graves).
   Uso:  node herramientas/sonido/musica-cine.js [a1,e4,…] [raíz del juego]      (sin nada: todas)
   Lo usa también la prueba «la música de las cinemáticas no se calla». */
const PELIS=['a1','a2','a3','b1','b2','c1','c2','d1','d2','d3','e1','e2','e3','e4','f4'];
/* ---- dentro de la página: devuelve, por película, el nivel de cada segundo y en qué viñeta cae ---- */
const enPagina=async pelis=>{const SAL=[],esp=ms=>new Promise(r=>setTimeout(r,ms)),AC0=AC,BUS0=BUS;
 const pn=performance.now.bind(performance),st=window.setTimeout,ct=window.clearTimeout,ms0=musicaSegunEscena,pl0=planificar;OPC.dialogos=true;LEG.prologo=1;P=P&&P.cap?P:null;if(!P){nuevaPartida('varo','mula',{campana:'leviatan'});prepararPartida()}
 for(const peli of pelis){/* se abre la película para saber sus viñetas y se cierra sin leerla */
  let V=null;window.CMC=null;const fin=()=>{};peli==='a1'?cinematicaA1(fin):cinematicaPeli(peli,fin);const K=CMC.K;V=CMC.PG.map(p=>p.map(v=>({v,L:Math.max(2600,v.V.length?1300+v.V.reduce((a,l)=>a+l.x.length*44,0):0,(partituraDe(v)||{}).dura||0),l:Math.max(v.V.length?800+v.V.reduce((a,l)=>a+l.x.length*44,0):1400,(partituraDe(v)||{}).dura||0)})));CMC.fin(true);await esp(30);
  V[V.length-1].slice(-1)[0].L+=12000;/* en la última viñeta se queda un rato: el bucle tiene que seguir */
  const seg=V.flat().reduce((a,q)=>a+Math.max(q.L,q.l),0)/1000+8,FR=22050;let VT=0,Q=[];const T=[];
  AC=new OfflineAudioContext(1,Math.ceil(seg*FR),FR);for(const[k,g]of[['currentTime',()=>VT],['state',()=>'running']])Object.defineProperty(AC,k,{get:g});BUS=null;Object.assign(MUS,{id:null,deseado:null,canal:null,tema:null,forzado:null,fund:null,corte:20000});montarBuses(AC);BUS.sfx.disconnect();
  BUS.comp.disconnect();BUS.comp.connect(AC.destination);
  const OC=AC,OB=BUS;/* el reloj del juego pasa a ser el de la grabación, solo mientras se encarga cada trozo */
  const conReloj=f=>{const A=AC,B=BUS;AC=OC;BUS=OB;performance.now=()=>VT*1000;window.setTimeout=(g,ms)=>{Q.push({t:VT+(ms||0)/1000,f:g});return Q[Q.length-1]};window.clearTimeout=q=>{const i=Q.indexOf(q);if(i>=0)Q.splice(i,1)};musicaSegunEscena=ms0;planificar=pl0;
   try{f()}finally{AC=A;BUS=B;performance.now=pn;window.setTimeout=st;window.clearTimeout=ct;musicaSegunEscena=()=>{};planificar=()=>{}}};
  AC=AC0;BUS=BUS0;
  /* lo que hace el lector: preparar la página (2,5 s) y después pasar las viñetas */
  const plan=[];let t=2.5;V.forEach((p,i)=>p.forEach((q,j)=>{plan.push({t,v:q.v});t+=(j===p.length-1?q.L:q.l)/1000}));const dur=t;
  let i=0;const hasta=h=>{for(;VT<Math.min(h,dur);VT+=.05){while(plan[i]&&plan[i].t<=VT){const{v}=plan[i++];T.push([VT,v.k+'.'+(v.n0||0)]);tocaPartitura(partituraDe(v)||{},v,{vivo:()=>true,efecto(){},deSerie(){}})}
    for(const q of[...Q])if(q.t<=VT){Q.splice(Q.indexOf(q),1);if(!/disconnect|\.stop\(/.test(String(q.f)))q.f()}musicaSegunEscena();planificar(VT+.9)}};
  /* se encarga por trozos de un segundo, parando la grabación: todo de golpe tarda diez veces más */
  conReloj(()=>{ponMusica('mapa1',true);abreMusicaCine(plan[0].v);hasta(1)});for(let s=1;s<dur;s++)OC.suspend(s-.1).then(()=>{conReloj(()=>hasta(s+1));OC.resume()});
  const b=await OC.startRendering(),x=b.getChannelData(0);AC=AC0;BUS=BUS0;Object.assign(MUS,{id:null,deseado:null,canal:null,tema:null,forzado:null});musicaSegunEscena=ms0;planificar=pl0;
  /* el altavoz pequeño: nada por debajo de unos 300 Hz (dos filtros seguidos) */
  const o=new OfflineAudioContext(1,x.length,FR),s=o.createBufferSource(),h1=o.createBiquadFilter(),h2=o.createBiquadFilter();s.buffer=b;h1.type=h2.type='highpass';h1.frequency.value=h2.frequency.value=300;s.connect(h1);h1.connect(h2);h2.connect(o.destination);s.start();const y=(await o.startRendering()).getChannelData(0);
  const db=(z,a,n)=>{let q=0;for(let i=a;i<a+n;i++)q+=z[i]*z[i];return+(10*Math.log10(q/n+1e-12)).toFixed(1)},N=FR/2|0,R=[];for(let a=0;a+2*N<=Math.min(x.length,dur*FR);a+=N){const s=a/FR;R.push([+s.toFixed(1),db(x,a,2*N),db(y,a,2*N),(T.filter(q=>q[0]<=s+.5).pop()||[0,'(abre)'])[1]])}
  SAL.push({peli,dur:+dur.toFixed(1),R})}
 return SAL};
/* resumen: la mediana, y los segundos que caen más de `margen` dB por debajo de ella */
const resume=({peli,dur,R},margen=8)=>{const med=k=>{const a=R.map(r=>r[k]).sort((x,y)=>x-y);return a[a.length>>1]},m=med(1),p=med(2),mal=R.filter(r=>r[1]<m-margen||r[2]<p-margen-2);return{peli,dur,media:m,peque:p,min:Math.min(...R.map(r=>r[1])),minPeque:Math.min(...R.map(r=>r[2])),flojos:mal}};
module.exports={PELIS,enPagina,resume};
if(require.main===module){const path=require('path'),fs=require('fs'),http=require('http');let chromium;try{({chromium}=require('playwright'))}catch(e){console.error('Falta Playwright: npm install  y  npx playwright install chromium');process.exit(2)}
 const L=process.argv[2]&&process.argv[2]!=='todas'?process.argv[2].split(','):PELIS,RAIZ=path.resolve(process.argv[3]||path.resolve(__dirname,'../../juego'));
 const srv=http.createServer((q,r)=>{const f=path.join(RAIZ,decodeURIComponent(q.url.split('?')[0]));if(!f.startsWith(RAIZ))return r.end();fs.readFile(f.endsWith('/')?f+'index.html':f,(e,d)=>{if(e){r.statusCode=404;return r.end()}r.setHeader('content-type',{'.html':'text/html','.js':'text/javascript','.css':'text/css'}[path.extname(f)]||'application/octet-stream');r.end(d)})});
 (async()=>{await new Promise(r=>srv.listen(0,r));const b=await chromium.launch({args:['--autoplay-policy=no-user-gesture-required']}),N=Math.min(4,L.length),cola=[...L],SAL={};
  await Promise.all(Array.from({length:N},async()=>{const c=await b.newContext({locale:'es-ES',serviceWorkers:'block'}),p=await c.newPage();p.on('pageerror',e=>console.error('ERROR',e.message));await p.goto('http://localhost:'+srv.address().port+'/index.html?pruebas=1');await p.waitForFunction(()=>typeof cinematicaPeli==='function'&&window.RESTO_LISTO&&document.querySelector('[data-a="nueva"]'),null,{timeout:60000});await p.evaluate(()=>{audio()});
   while(cola.length){const q=cola.shift();SAL[q]=(await p.evaluate(enPagina,[q]))[0]}await c.close()}));
  await b.close();srv.close();for(const q of L){const r=resume(SAL[q]);console.log(q.toUpperCase(),`${r.dur} s`.padStart(8),'· mediana',r.media,'mínimo',r.min,'· altavoz pequeño: mediana',r.peque,'mínimo',r.minPeque,'·',r.flojos.length?(r.flojos.length/2)+' s flojos en '+[...new Set(r.flojos.map(f=>f[3]))].join(', '):'sin huecos');if(process.env.DETALLE)for(const f of SAL[q].R)console.log('   ',...f)}})().catch(e=>{console.error(e);process.exit(1)})}
