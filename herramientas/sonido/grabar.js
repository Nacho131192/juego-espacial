/* La Sombra del Leviatán: graba lo que sonaría en una pelea, sin altavoces y más deprisa que en directo.
   El piloto automático juega; el reloj del sonido es el de la simulación, así que la música que se adapta, la bajada automática,
   las prioridades y los pasos son los del juego de verdad.
   Uso:  node herramientas/sonido/grabar.js salida.wav campaña tipo sector segundos [altavoz|equipo] [raíz del juego]
         node herramientas/sonido/grabar.js pelea.wav leviatan jefe 3 40
   Si hay ffmpeg, para pasarlo a mp3:  ffmpeg -i pelea.wav -b:a 160k pelea.mp3 */
const path=require('path'),fs=require('fs');let chromium;try{({chromium}=require('playwright'))}catch(e){console.error('Falta Playwright: npm install  y  npx playwright install chromium');process.exit(2)}
const[sal,camp,tipo,sector,segs,salida,raiz]=process.argv.slice(2),RAIZ=path.resolve(raiz||path.resolve(__dirname,'../../juego')),src=fs.readFileSync(path.resolve(__dirname,'../../pruebas/equilibrio.js'),'utf8'),trozo=(a,b)=>src.slice(src.indexOf(a),src.indexOf(b));
/* los mismos equipos y el mismo montaje de partida que el simulador de equilibrio */
const X=new Function('process',trozo('const EQUIPOS=','const TIPOS=')+trozo('const OPCS=','/* presión buscada')+trozo('const monta=','const simula=')+';return{EQUIPOS,OPCS,monta}')({env:process.env});
const enPagina=async([E,O,tipo,s,seg,salida])=>{const FR=44100;let VT=.02,Q=[];const st=window.setTimeout;
 AC=new OfflineAudioContext(2,(seg+1)*FR,FR);for(const[k,g]of[['currentTime',()=>VT],['state',()=>'running']])Object.defineProperty(AC,k,{get:g});const pn=performance.now.bind(performance);performance.now=()=>VT*1000;
 window.setTimeout=(f,ms)=>{Q.push({t:VT+(ms||0)/1000,f});return 0};window.clearTimeout=()=>{};window.requestAnimationFrame=()=>0;let nodos=0,vivas=0;const CUENTA={};
 OPC.consejos=false;OPC.dialogos=false;LEG.prologo=1;OPC.salida=salida||'equipo';BUS=null;MUS.id=MUS.deseado=null;MUS.canal=null;AMB.id=AMB.deseado=null;AMB.g=null;montarBuses(AC);
 const tocaV=window.sfx;window.sfx=sfx=(k,x,o)=>{CUENTA[k]=(CUENTA[k]||0)+1;tocaV(k,x,o)};window.mostrarSubida=mostrarSubida=(op,cb)=>cb(op[Math.random()*op.length|0]);
 window.__monta=eval('('+O.m+')');__monta([E,O]);P.sector=Math.min(s,numSectores());window.__auto=true;C=null;const cfg=combateDe(tipo,s);escena='combate';let fin=0;combatir(cfg,()=>{fin=1});if(typeof PRES_J!=='undefined'&&PRES_J)PRES_J();
 /* la grabadora no usa los temporizadores del navegador: se llama todo a su hora */
 let aP=0,aA=0;const dt=1/30;for(;VT<seg;VT+=dt){for(let i=Q.length-1;i>=0;i--)if(Q[i].t<=VT){const q=Q.splice(i,1)[0];if(!/disconnect|\.stop\(/.test(String(q.f)))try{q.f()}catch(e){}}
  if(typeof FICHA!=='undefined'&&FICHA)FICHA.cerrar();if(C&&C.estado==='nivel'&&!C.nivPend)C.estado='jugando';if(C&&!fin)pasoCombate(dt);musicaSegunEscena();if(VT>=aP){aP=VT+.07;planificar(VT+.3)}if(VT>=aA){aA=VT+.2;ambPlanificar(VT+.4)}if(typeof VOCES!=='undefined')vivas=Math.max(vivas,VOCES.filter(q=>q.fin>VT).length)}
 window.setTimeout=st;performance.now=pn;const r=await AC.startRendering(),L=r.getChannelData(0),R=r.getChannelData(1),o=new Int16Array(L.length*2);let pk=0;for(let i=0;i<L.length;i++){pk=Math.max(pk,Math.abs(L[i]),Math.abs(R[i]));o[2*i]=Math.max(-1,Math.min(1,L[i]))*32767;o[2*i+1]=Math.max(-1,Math.min(1,R[i]))*32767}
 let b='';const u=new Uint8Array(o.buffer);for(let i=0;i<u.length;i+=32768)b+=String.fromCharCode.apply(null,u.subarray(i,i+32768));return[btoa(b),{pico:+(20*Math.log10(pk)).toFixed(1),vocesALaVez:vivas,tema:MUS.id,lugar:AMB.id,fin,efectos:Object.entries(CUENTA).sort((a,b)=>b[1]-a[1]).map(q=>q.join(' ')).join(', ')}]};
(async()=>{const b=await chromium.launch(),p=await b.newPage();p.on('pageerror',e=>console.error('ERROR',e.message));p.on('console',m=>{if(/sonido|música/i.test(m.text()))console.error(m.text())});await p.goto('file://'+RAIZ.replace(/\\/g,'/')+'/index.html?pruebas=1');await p.waitForFunction(()=>typeof combatir==='function'&&typeof irTitulo==='function'&&window.RESTO_LISTO&&document.querySelector('[data-a="nueva"]'),null,{timeout:60000});
 const O={...X.OPCS,camp:camp==='ojorojo'?'':camp,m:X.monta.toString()},[pcm,inf]=await p.evaluate(enPagina,[X.EQUIPOS[+sector],O,tipo,+sector,+segs,salida]);await b.close();
 const d=Buffer.from(pcm,'base64'),h=Buffer.alloc(44);h.write('RIFF',0);h.writeUInt32LE(36+d.length,4);h.write('WAVEfmt ',8);h.writeUInt32LE(16,16);h.writeUInt16LE(1,20);h.writeUInt16LE(2,22);h.writeUInt32LE(44100,24);h.writeUInt32LE(176400,28);h.writeUInt16LE(4,32);h.writeUInt16LE(16,34);h.write('data',36);h.writeUInt32LE(d.length,40);fs.writeFileSync(sal,Buffer.concat([h,d]));console.log(path.basename(sal),JSON.stringify(inf))})().catch(e=>{console.error(e);process.exit(1)});
