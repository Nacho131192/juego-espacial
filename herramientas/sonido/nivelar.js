/* La Sombra del Leviatán: mide el sonido y escribe js/efectos-nivel.js (la ganancia que lleva cada cosa a su nivel).
   Todo se renderiza dentro del navegador, sin altavoces, con los volúmenes de fábrica y antes del compresor de salida.
   Niveles con la ponderación K de la norma ITU-R BS.1770: los efectos, el golpe más fuerte de 50 ms; la música y los ambientes, la media.
   Uso:  node herramientas/sonido/nivelar.js            mide y escribe
         node herramientas/sonido/nivelar.js --mira     solo enseña la tabla, sin escribir
         node herramientas/sonido/nivelar.js --solo efectos,musica,ambiente,cine */
const path=require('path'),fs=require('fs'),http=require('http');
let chromium;try{({chromium}=require('playwright'))}catch(e){console.error('Falta Playwright: npm install  y  npx playwright install chromium');process.exit(2)}
const RAIZ=path.resolve(__dirname,'../../juego'),SAL=RAIZ+'/js/efectos-nivel.js',MIRA=process.argv.includes('--mira'),SOLO=(process.argv[process.argv.indexOf('--solo')+1]||'').split(','),QUE=process.argv.includes('--solo')?SOLO:['efectos','musica','ambiente','cine'];
/* se mide lo que se publica (juego/dist): se junta antes, para medir lo último, y después, para que lleve los niveles nuevos */
const junta=()=>require('child_process').execFileSync(process.execPath,[path.resolve(__dirname,'../juntar.js')]);
/* niveles buscados que no son de una categoría de efectos */
const META={musica:{combate:-27.5,jefe:-26,final:-25.5,mapa:-30,titulo:-28.5,peli:-26,cine:-29.5},ambiente:-38,cineAmb:-37,
 cine:{fx_explosion:-17,fx_salto:-18,fx_golpe_titulo:-17,fx_guardian:-18,fx_canto:-21,fx_comprador:-20,fx_cristal:-25,fx_cristal_rompe:-22,fx_cristalL:-25,fx_consola:-26,fx_radio:-25,fx_latido:-20,fx_paso_nave:-25,fx_enjambre:-24,fx_fuegos:-25}};
/* ---- dentro de la página ---- */
const enPagina=()=>{let FR=44100;
 /* la música y el ambiente del juego no se cuelan en la medida */
 const _pl=planificar,_su=suceso;planificar=()=>{};ambPlanificar=()=>{};musicaSegunEscena=()=>{};agacha=()=>{};
 const monta=seg=>{AC=new OfflineAudioContext(2,Math.ceil(seg*FR),FR);BUS=null;MARRON=null;Object.assign(AMB,{id:null,g:null,deseado:null,eventos:[]});Object.assign(MUS,{id:null,canal:null,tema:null});TAVISO=0;VOCES.length=0;montarBuses(AC);
  /* sin compresor ni limitador: del maestro, directo a un medidor con la ponderación K */
  BUS.comp.disconnect();const s=AC.createBiquadFilter(),h=AC.createBiquadFilter();s.type='highshelf';s.frequency.value=1682;s.gain.value=4;h.type='highpass';h.frequency.value=38.1;h.Q.value=-6.02;BUS.comp.connect(s);s.connect(h);h.connect(AC.destination);
  for(const[n,v]of[[BUS.sfx,OPC.sonido*1.5],[BUS.mus,volMus()*.52]]){n.gain.cancelScheduledValues(0);n.gain.value=v}};
 const saca=async()=>{const r=await AC.startRendering(),L=r.getChannelData(0),R=r.getChannelData(1),n=L.length,e=new Float64Array(n+1);for(let i=0;i<n;i++)e[i+1]=e[i]+L[i]*L[i]+R[i]*R[i];return e};
 const dB=v=>-.691+10*Math.log10(Math.max(v,1e-13)),pico=(e,a,b,w=.05)=>{const W=FR*w|0,h=FR*.01|0;let m=0;for(let i=Math.max(0,a*FR|0);i+W<=Math.min(e.length-1,b*FR|0);i+=h)m=Math.max(m,(e[i+W]-e[i])/W);return dB(m)};
 /* media con puerta: descarta lo que queda más de 10 dB por debajo de la media */
 const media=(e,a,b)=>{const W=FR*.4|0,q=[];for(let i=a*FR|0;i+W<=Math.min(e.length-1,b*FR|0);i+=W/4|0)q.push((e[i+W]-e[i])/W);const m=q.reduce((x,y)=>x+y,0)/q.length,g=q.filter(v=>v>m/10);return dB(g.reduce((x,y)=>x+y,0)/g.length)};
 window.MIDE={
  async efectos(L){FR=44100;for(const k in NIVEL_EF)delete NIVEL_EF[k];const st=window.setTimeout;window.setTimeout=()=>0;let t=.05;const P=[],V=3;for(const k of L){const E=SFX[k],d=(E.d||.35)+.35;for(let v=0;v<Math.min(V,E.var||4);v++){P.push([k,t,t+d]);t+=d}}
   monta(t+.2);for(const[k,a]of P){RACHA.t=-1e9;tocaEf(k,null,{},a)}const e=await saca();window.setTimeout=st;const S={};for(const[k,a,b]of P)(S[k]=S[k]||[]).push(pico(e,a,b));
   return L.map(k=>[k,S[k].reduce((x,y)=>x+y,0)/S[k].length,SFX[k].db??CAT[SFX[k].c].db,SFX[k].c])},
  async musica(id){for(const k in NIVEL_MUS)delete NIVEL_MUS[k];/* a media frecuencia de muestreo: por encima de 12 kHz no hay nada que cuente */FR=24000;const M=temaDe(id),seg=Math.min(M.viaje?15:9,M.L*60/M.bpm/4),I=M.f?M.mide:M.viaje?1:2;monta(seg+.5);Object.assign(MUS,{int:I,intObj:I,trans:0,transObj:0,peligro:false,salto:0});ponMusica(id,true);for(const f of MUS.canal.fades){f.gain.cancelScheduledValues(0);f.gain.value=1}/* el mapa se mide a caballo entre sus dos partes; el combate, desde el gancho */if(M.pieza)MUS.paso=M.viaje?96:64;MUS.sig=.05;_pl(seg);const e=await saca();return[id,media(e,.6,seg),M.pieza?M.clase:M.tipo,M.db]},
  async ambiente(k){for(const q in NIVEL_AMB)delete NIVEL_AMB[q];const st=window.setTimeout;window.setTimeout=()=>0;FR=24000;monta(10);ponAmbiente(k);BUS.amb.gain.cancelScheduledValues(0);BUS.amb.gain.value=volAmb()*1.1;AMB.g.gain.cancelScheduledValues(0);AMB.g.gain.value=1;for(const ev of AMB.eventos)while(ev.sig<9){_su(ev.n,ev.sig);ev.sig+=ev.a+Math.random()*(ev.b-ev.a)}const e=await saca();window.setTimeout=st;return[k,media(e,.5,9.5)]},
  async cine(f){FR=44100;const b=await(await fetch('audio/cine-sonido/'+f+'.mp3')).arrayBuffer();monta(1);const q=await AC.decodeAudioData(b);monta(q.duration+.5);const s=AC.createBufferSource(),g=AC.createGain();g.gain.value=.9;s.buffer=q;let n=s;if(/cristal/.test(f)){const fl=AC.createBiquadFilter();fl.type='highshelf';fl.frequency.value=5200;fl.gain.value=-9;s.connect(fl);n=fl}n.connect(g);g.connect(BUS.sfx);s.start();const e=await saca();return[f,/^amb_/.test(f)?media(e,.5,q.duration):pico(e,0,q.duration+.4)]}}};
(async()=>{junta();const srv=http.createServer((q,r)=>{const f=path.join(RAIZ,decodeURIComponent(q.url.split('?')[0]));if(!f.startsWith(RAIZ))return r.end();fs.readFile(f.endsWith('/')?f+'index.html':f,(e,d)=>{if(e){r.statusCode=404;return r.end()}r.setHeader('content-type',{'.html':'text/html','.js':'text/javascript','.css':'text/css','.mp3':'audio/mpeg'}[path.extname(f)]||'application/octet-stream');r.end(d)})});await new Promise(r=>srv.listen(0,r));const url='http://localhost:'+srv.address().port+'/index.html?pruebas=1';
 const b=await chromium.launch(),N=Math.max(1,Math.min(4,require('os').cpus().length)),PG=await Promise.all(Array.from({length:N},async()=>{const c=await b.newContext({serviceWorkers:'block'}),p=await c.newPage();p.on('pageerror',e=>console.error('ERROR',e.message));await p.goto(url);await p.waitForFunction(()=>typeof SFX==='object'&&typeof irTitulo==='function'&&window.RESTO_LISTO&&document.querySelector('[data-a="nueva"]'),null,{timeout:60000});await p.evaluate('('+enPagina+')()');return p}));
 const nombres=await PG[0].evaluate(()=>({ef:Object.keys(SFX),mus:['titulo','prologo','arca',...Object.keys(TEMAS_CINE),...Object.keys(ESCENAS_CINE).filter(k=>ESCENAS_CINE[k].db),...Array.from({length:16},(_,i)=>['mapa'+(i+1),'combate'+(i+1)]).flat(),'jefe1','jefe4','jefe8','jefe11','jefe14','final1','final4','final8','final11','final14'],amb:Object.keys(LUGARES).filter(k=>k!=='nada')}));
 const cola=[];if(QUE.includes('efectos'))for(let i=0;i<nombres.ef.length;i+=20)cola.push(['efectos',nombres.ef.slice(i,i+20)]);if(QUE.includes('musica'))for(const m of nombres.mus)cola.push(['musica',m]);if(QUE.includes('ambiente'))for(const a of nombres.amb)cola.push(['ambiente',a]);if(QUE.includes('cine'))for(const f of fs.readdirSync(RAIZ+'/audio/cine-sonido').filter(f=>f.endsWith('.mp3')))cola.push(['cine',f.slice(0,-4)]);
 const R={efectos:[],musica:[],ambiente:[],cine:[]};await Promise.all(PG.map(async p=>{while(cola.length){const[q,a]=cola.shift(),r=await p.evaluate(([q,a])=>MIDE[q](a),[q,a]);q==='efectos'?R.efectos.push(...r):R[q].push(r)}}));await b.close();srv.close();
 const gan=(m,db)=>+Math.pow(10,(db-m)/20).toFixed(3),T={NIVEL_EF:{},NIVEL_MUS:{},NIVEL_CINE:{},NIVEL_AMB:{}},linea=(k,m,db)=>console.log(k.padEnd(18),'medido',m.toFixed(1).padStart(6),' buscado',String(db).padStart(6),' ganancia',gan(m,db));
 for(const[k,m,db,c]of R.efectos){T.NIVEL_EF[k]=gan(m,db);if(MIRA)linea(k+' ('+c+')',m,db)}
 for(const[k,m,t,prop]of R.musica){const db=prop??META.musica[t]??-28;/* las secciones de película traen su propio nivel */T.NIVEL_MUS[k]=gan(m,db);if(MIRA)linea(k,m,db)}
 /* los temas de jefe se miden una vez por campaña y valen para todos sus sectores */
 const camp=[[1,3,1],[4,7,4],[8,10,8],[11,13,11],[14,16,14]];for(const q of['jefe','final'])for(const[a,z,m]of camp)if(T.NIVEL_MUS[q+m])for(let i=a;i<=z;i++)T.NIVEL_MUS[q+i]=T.NIVEL_MUS[q+m];
 for(const[k,m]of R.ambiente){T.NIVEL_AMB[k]=gan(m,META.ambiente);if(MIRA)linea(k,m,META.ambiente)}
 for(const[k,m]of R.cine){const db=/^amb_/.test(k)?META.cineAmb:META.cine[k]??-22;T.NIVEL_CINE[k]=gan(m,db);if(MIRA)linea(k,m,db)}
 if(MIRA)return;const ant={};try{new Function('o',fs.readFileSync(SAL,'utf8').replace(/const (\w+)=/g,'o.$1=')+'')(ant)}catch(e){}
 const orden=o=>Object.fromEntries(Object.keys(o).sort().map(k=>[k,o[k]])),de={NIVEL_EF:'efectos',NIVEL_MUS:'musica',NIVEL_CINE:'cine',NIVEL_AMB:'ambiente'};let s='/* GENERADO por herramientas/sonido/nivelar.js: no se toca a mano. Ganancia que lleva cada sonido a su nivel */\n';
 for(const n in T)s+='const '+n+'='+JSON.stringify(orden(QUE.includes(de[n])?T[n]:ant[n]||{})).replace(/"([a-zA-Z_]\w*)":/g,'$1:')+';\n';fs.writeFileSync(SAL,s);junta();console.log('Escrito',path.relative(process.cwd(),SAL),'·',R.efectos.length,'efectos,',R.musica.length,'temas,',R.ambiente.length,'ambientes,',R.cine.length,'archivos')})().catch(e=>{console.error(e);process.exit(1)});
