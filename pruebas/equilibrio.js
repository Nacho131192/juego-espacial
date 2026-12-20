/* La Sombra del Leviatán: simulador de equilibrio
   Juega combates enteros con el piloto automático del juego (esquiva y recoge botín), sin dibujar y a toda
   velocidad, con equipos típicos de cada sector. Mide victorias, duración, vida que queda y botín.
   Uso:  node pruebas/equilibrio.js            (6 partidas por caso)
         node pruebas/equilibrio.js 12         (12 partidas por caso)
         node pruebas/equilibrio.js 8 3-2-jefe (solo sector 3, equipo 2, jefe)
         CAP=zhe ARMA=latigo node pruebas/equilibrio.js 6 1-1   (otro capitán o arma principal)
         TRIP=brask,gorm node pruebas/equilibrio.js 6 2-2       (tripulación fija, por identificador)
         LEG=1 node pruebas/equilibrio.js 6 2-2                 (cuántos tripulantes son legendarios)
         NAVE=morsa node pruebas/equilibrio.js 6 1-1             (otra nave)
         CAMPANA=enjambre node pruebas/equilibrio.js 4 2-2-jefe  (otra campaña: enjambre, velo, leviatan, arca)
         DEPURA=1 …  (además, imprime el resultado de cada partida: tiempo, vida y bajas)
   Los tiempos del juego (ráfagas, final del combate…) se pasan a un reloj simulado para que ocurran a su hora. */
const path=require('path');
let chromium;try{({chromium}=require('playwright'))}catch(e){console.error('Falta Playwright: npm install  y  npx playwright install chromium');process.exit(2)}
const N=+process.argv[2]||6,FILTRO=process.argv[3]||'';/* filtro opcional, p. ej. «1-1-elite» = sector-equipo-tipo */
const URL_JUEGO='file://'+path.resolve(__dirname,'../juego/index.html').replace(/\\/g,'/');

/* equipos típicos al llegar a cada sector */
const EQUIPOS={
 1:{armas:t=>[[t,1]],up:{},salas:{},cazas:[['avispa',1]],trip:[2,1],mejoras:0},
 2:{armas:t=>[[t,2],['escopeta',2]],up:{canon:2,motor:2,escudo:1,blindaje:1,torretas:1},salas:{armeria:2,esclusa:2,camarotes:2},cazas:[['avispa',2],['escarabajo',1]],trip:[3,2],mejoras:5},
 3:{armas:t=>[[t,3],['escopeta',2],['arco',2]],up:{canon:3,motor:3,escudo:2,blindaje:2,torretas:2,garfio:1},salas:{armeria:3,esclusa:3,camarotes:3,enfermeria:1},cazas:[['avispa',3],['escarabajo',2],['escarabajo',2]],trip:[4,3],mejoras:10}};
const TIPOS=['mercante','base','pecio','planeta','emboscada','patrulla','elite','jefe'];

(async()=>{const b=await chromium.launch(),p=await b.newPage();await p.goto(URL_JUEGO);await p.waitForFunction(()=>typeof combatir==='function');await p.waitForTimeout(300);
 const filas=[];
 for(const s of[1,2,3])for(const eq of(s>1?[s,s-1]:[s]))for(const tipo of TIPOS){if(eq!==s&&!['mercante','pecio','jefe'].includes(tipo))continue;if(FILTRO&&!`${s}-${eq}-${tipo}`.includes(FILTRO))continue;
  const r=await p.evaluate(async([tipo,s,EQ,N,OPCS])=>{
   /* el juego no dibuja durante la simulación */
   window.requestAnimationFrame=()=>0;window.sfx=()=>{};window.mostrarSubida=(op,cb)=>cb(op[Math.random()*op.length|0]);
   const res=[];
   for(let n=0;n<N;n++){
    /* reloj simulado para los setTimeout del juego */
    let simT=0;const Q=[],stOrig=window.setTimeout;window.setTimeout=(fn,ms)=>{Q.push({t:simT+(ms||0)/1000,fn});return 0};
    let R=null;const tOrig=window.terminar;window.terminar=v=>{if(C&&C.estado!=='fin')R={v,t:simT,hp:Math.max(0,C.pl.hp)/C.pl.max,botin:{...C.botin},kills:C.kills,jefe:C.cfg.jefe?(C.jefe?Math.max(0,C.jefe.hp)/C.jefe.max:0):null};tOrig(v)};
    try{OPC.consejos=false;LEG.prologo=1;nuevaPartida(OPCS.cap,OPCS.nave,OPCS.camp?{campana:OPCS.camp}:{});prepararPartida();
     const E=EQ,arma0=OPCS.arma||CAPITANES[P.cap.id].arma;P.cap.armas=E.armas.map(([id,t])=>({id:id===0?arma0:id,t}));
     Object.assign(P.nave.up,E.up);Object.assign(P.nave.salas,E.salas);P.flota=E.cazas.map(([t,nv])=>{const f={t,nv,hp:0};f.hp=fmax(f);return f});
     P.trip=[];for(let i=0;i<E.trip[0];i++){const LL=OPCS.legId?[OPCS.legId]:LEGENDARIOS,c=i<OPCS.leg&&LL[i]?(LEG.legend=[...LEGENDARIOS],embarcarLegendario(P,LL[i])):nuevoTrip(P,OPCS.trip[i]||null);c.nv=Math.max(c.nv,E.trip[1])}
     for(let i=0;i<E.mejoras;i++){const m=pick(MEJORAS);P.cap.nivel++;for(const k in m.ef){if(k==='vidaMax')P.cap.vidaMax+=m.ef[k];else P.cap.st[k]=(P.cap.st[k]||0)+m.ef[k]}}
     P.cap.vida=statsCap(P).vidaMax;P.nave.casco=cascoMax(P);registrarNave();
     window.__auto=true;C=null;combatir(combateDe(tipo,s),()=>{});
     const dt=1/30;while(C&&C.estado!=='fin'&&simT<300){for(let i=Q.length-1;i>=0;i--)if(Q[i].t<=simT){const q=Q.splice(i,1)[0];try{q.fn()}catch(e){}}
      if(C&&C.estado==='nivel'){}pasoCombate(dt);simT+=dt}
     for(const q of Q.splice(0))if(!R)try{q.fn()}catch(e){}
    }catch(e){R={error:e.message}}
    window.setTimeout=stOrig;window.terminar=tOrig;window.__auto=false;cerrarModales&&cerrarModales();
    res.push(R||{v:false,t:simT,atascado:1})}
   return res},[tipo,s,{...EQUIPOS[eq],armas:EQUIPOS[eq].armas(0)},N,{camp:process.env.CAMPANA||'',cap:process.env.CAP||'varo',nave:process.env.NAVE||'mula',arma:process.env.ARMA||'',leg:+process.env.LEG||0,legId:process.env.LEGID||'',trip:(process.env.TRIP||'').split(',').filter(Boolean)}]);
  const ok=r.filter(x=>x&&x.v),err=r.find(x=>x&&x.error);
  const med=a=>a.length?a.reduce((x,y)=>x+y,0)/a.length:0;
  const valor=x=>(x.botin.cr||0)+(x.botin.chatarra||0)*1.5+(x.botin.piezas||0)*6+(x.botin.mineral||0)*2;
  if(process.env.DEPURA)console.log(JSON.stringify(r));
  filas.push({sector:s,equipo:eq,tipo,victorias:ok.length+'/'+r.length,seg:med(ok.map(x=>x.t)).toFixed(0),vida:(med(ok.map(x=>x.hp))*100).toFixed(0)+'%',botin:med(ok.map(valor)).toFixed(0),bajas:med(ok.map(x=>x.kills)).toFixed(0),nota:(r.some(x=>x&&!x.v&&x.jefe!=null)?'al perder, al jefe le queda '+(med(r.filter(x=>x&&!x.v&&x.jefe!=null).map(x=>x.jefe))*100).toFixed(0)+'% · ':'')+(err?err.error:r.some(x=>x&&x.atascado)?'atascado':'')});
  const f=filas[filas.length-1];console.log(`sector ${s} · equipo ${eq} · ${tipo.padEnd(9)} victorias ${f.victorias.padEnd(5)} ${f.seg.padStart(4)} s  vida ${f.vida.padStart(4)}  botín ${f.botin.padStart(4)}  bajas ${f.bajas.padStart(3)} ${f.nota}`)}
 await b.close()})();
