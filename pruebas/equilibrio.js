/* La Sombra del Leviatán: simulador de equilibrio
   Juega combates enteros con el piloto automático del juego (esquiva, recoge botín y va a por los objetivos), sin dibujar y a toda
   velocidad, con equipos típicos de cada sector. Mide victorias, duración, vida que queda, botín, cuotas y objetivos.
   Los casos se reparten entre varias páginas a la vez (una por núcleo, cuatro como mucho).
   Uso:  node pruebas/equilibrio.js            (6 partidas por caso)
         node pruebas/equilibrio.js 12         (12 partidas por caso)
         node pruebas/equilibrio.js 8 3-2-jefe (solo sector 3, equipo 2, jefe; admite varios separados por comas)
         node pruebas/equilibrio.js --presion  (tabla de presión del espacio: vida enemiga que entra por segundo entre el daño de tu nave)
         MODO=quieto …    no se mueve: ningún jefe debería caer así
         MODO=pacifista … se mueve pero no dispara (la tripulación sí): no debería bastar para ganar
         CAP=zhe ARMA=latigo node pruebas/equilibrio.js 6 1-1   (otro capitán o arma principal)
         EVO=1 ARMA=cetro node pruebas/equilibrio.js 6 3-3       (con el arma principal evolucionada)
         TRIP=brask,gorm node pruebas/equilibrio.js 6 2-2       (tripulación fija, por identificador)
         LEG=1 node pruebas/equilibrio.js 6 2-2                 (cuántos tripulantes son legendarios)
         NAVE=morsa node pruebas/equilibrio.js 6 1-1             (otra nave)
         CAMPANA=enjambre node pruebas/equilibrio.js 4 2-2-jefe  (otra campaña: enjambre, velo, leviatan, arca)
         OBJ=no node pruebas/equilibrio.js 6 1-1                 (sin objetivos; o uno fijo: sabotear, rescatar, cazar, proteger, bodega)
         COND=oscuras node pruebas/equilibrio.js 6 2-2           (con una condición: oscuras, llena, guardia, alerta, iones, minado, polvorin)
         DIF=grumete node pruebas/equilibrio.js 6 2-2             (con otra dificultad: grumete, marinero o capitan)
         HAB=alt CAP=zhe node pruebas/equilibrio.js 6 2-2       (con la habilidad alternativa del capitán)
         DEPURA=1 …  (además, imprime el resultado de cada partida: tiempo, vida y bajas)
   Los tiempos del juego (ráfagas, final del combate…) se pasan a un reloj simulado para que ocurran a su hora. */
const path=require('path'),os=require('os');
let chromium;try{({chromium}=require('playwright'))}catch(e){console.error('Falta Playwright: npm install  y  npx playwright install chromium');process.exit(2)}
const ARG=process.argv.slice(2).filter(a=>!a.startsWith('--')),PRESION=process.argv.includes('--presion');
const N=+ARG[0]||6,FILTRO=(ARG[1]||'').split(',');/* filtro opcional, p. ej. «1-1-elite» = sector-equipo-tipo */
const URL_JUEGO='file://'+path.resolve(__dirname,'../juego/index.html').replace(/\\/g,'/');

/* equipos típicos al llegar a cada sector (el 4, solo en la campaña del Leviatán) */
const EQUIPOS={
 1:{armas:[[0,1]],up:{},salas:{},cazas:[['avispa',1]],trip:[2,1],mejoras:0,cartas:0},
 2:{armas:[[0,2],['escopeta',2]],up:{canon:2,motor:2,escudo:1,blindaje:1,torretas:1},salas:{armeria:2,esclusa:2,camarotes:2},cazas:[['avispa',2],['escarabajo',1]],trip:[3,2],mejoras:5,cartas:4},
 3:{armas:[[0,3],['escopeta',2],['arco',2]],up:{canon:3,motor:3,escudo:2,blindaje:2,torretas:2,garfio:1},salas:{armeria:3,esclusa:3,camarotes:3,enfermeria:1},cazas:[['avispa',3],['escarabajo',2],['escarabajo',2]],trip:[4,3],mejoras:10,cartas:6},
 4:{armas:[[0,3],['escopeta',3],['arco',2]],up:{canon:3,motor:3,escudo:3,blindaje:2,torretas:2,garfio:1},salas:{armeria:3,esclusa:3,camarotes:3,enfermeria:2},cazas:[['avispa',3],['escarabajo',3],['escarabajo',3]],trip:[5,4],mejoras:15,cartas:8}};
const TIPOS=['mercante','base','pecio','planeta','emboscada','patrulla','elite','jefe'];
const OPCS={hab:process.env.HAB||'',evo:+process.env.EVO||0,dif:process.env.DIF||'capitan',modo:process.env.MODO||'auto',obj:process.env.OBJ||'',cond:process.env.COND||'',camp:process.env.CAMPANA||'',cap:process.env.CAP||'varo',nave:process.env.NAVE||'mula',arma:process.env.ARMA||'',leg:+process.env.LEG||0,legId:process.env.LEGID||'',trip:(process.env.TRIP||'').split(',').filter(Boolean)};
/* presión buscada en el espacio (docs/plan-mejoras.md): 1 = justo, más de 1,4 = muro */
const META={ojorojo:[.8,1,1.1],enjambre:[.9,1,1.2],velo:[.9,1.1,1.2],leviatan:[.9,1,1.1,1.3],arca:[1,1.2,1.3]};

/* se ejecutan dentro del juego */
const monta=([E,O])=>{nuevaPartida(O.cap,O.nave,{dif:O.dif,...(O.camp?{campana:O.camp}:{})});prepararPartida();if(O.hab)P.hab=habAlt(P.cap.id);const arma0=O.arma||CAPITANES[P.cap.id].arma;P.cap.armas=E.armas.map(([id,t])=>({id:id===0?arma0:id,t}));
 for(const a of P.cap.armas)if(a.t>=3&&RAMAS_ARMA[a.id]){a.r=pick(RAMAS_ARMA[a.id]).id;if(O.evo&&a===P.cap.armas[0]&&EVOS[a.id])a.ev=1}
 Object.assign(P.nave.up,E.up);Object.assign(P.nave.salas,E.salas);P.flota=E.cazas.map(([t,nv])=>{const f={t,nv,hp:0};f.hp=fmax(f);return f});
 P.trip=[];for(let i=0;i<E.trip[0];i++){const LL=O.legId?[O.legId]:LEGENDARIOS,c=i<O.leg&&LL[i]?(LEG.legend=[...LEGENDARIOS],embarcarLegendario(P,LL[i])):nuevoTrip(P,O.trip[i]||null);c.nv=Math.max(c.nv,E.trip[1])}
 for(let i=0;i<E.mejoras;i++){P.cap.nivel++;const L=MEJORAS.filter(m=>!m.si||m.si(P)),q=Math.random()<.7?pick(L):null;/* siete de cada diez, un atributo; el resto, su habilidad */if(q)aplicarCarta(q);else{const h=mejorasHab(habActual()).find(x=>!hm(x.id));if(h)(P.cap.hm=P.cap.hm||[]).push(h.id)}}
 for(let i=0;i<E.cartas;i++){P.nave.nivel=(P.nave.nivel||1)+1;aplicarCartaNave(pick(cartasNave()))}
 P.cap.vida=statsCap(P).vidaMax;P.nave.casco=cascoMax(P);registrarNave()};
const simula=async([tipo,s,E,N,O])=>{const res=[];
 for(let n=0;n<N;n++){
  /* reloj simulado para los setTimeout del juego */
  let simT=0;const Q=[],stOrig=window.setTimeout;window.setTimeout=(fn,ms)=>{Q.push({t:simT+(ms||0)/1000,fn});return 0};
  let R=null;const tOrig=window.terminar;window.terminar=v=>{if(C&&C.estado!=='fin')R={v,t:simT,hp:Math.max(0,C.pl.hp)/C.pl.max,botin:{...C.botin},kills:C.kills,cuotas:C.cuotas||0,olas:C.cfg.oleadas,ola:C.ola,mis:C.mis?C.mis.k+':'+C.mis.est:'',niv:C.ship?P.nave.nivel||1:P.cap.nivel,jefe:C.cfg.jefe?(C.jefe?Math.max(0,C.jefe.hp)/C.jefe.max:0):null};tOrig(v)};
  try{OPC.consejos=false;LEG.prologo=1;window.__monta([E,O]);P.sector=Math.min(s,numSectores());
   window.__auto=O.modo!=='quieto';window.__objetivo=O.obj||undefined;C=null;const cfg=combateDe(tipo,s);if(O.modo==='pacifista')cfg.sinDisparar=1;if(O.cond)aplicaCondicion(cfg,O.cond);combatir(cfg,()=>{});/* la presentación del jefe se salta */if(typeof PRES_J!=='undefined'&&PRES_J)PRES_J();
   const dt=1/30;while(C&&C.estado!=='fin'&&simT<300){for(let i=Q.length-1;i>=0;i--)if(Q[i].t<=simT){const q=Q.splice(i,1)[0];try{q.fn()}catch(e){}}
    if(typeof FICHA!=='undefined'&&FICHA)FICHA.cerrar();if(O.modo==='quieto'&&C&&C.puerta){C.pl.x=CW/2;C.pl.y=34}
    pasoCombate(dt);simT+=dt}
   for(const q of Q.splice(0))if(!R)try{q.fn()}catch(e){}
  }catch(e){R={error:e.message+' '+((e.stack||'').split('\n')[1]||'').trim()}}
  window.setTimeout=stOrig;window.terminar=tOrig;window.__auto=false;window.__objetivo=undefined;cerrarModales&&cerrarModales();
  res.push(R||{v:false,t:simT,hp:0,atascado:C?C.estado+' ola '+C.ola+(C.puerta?' puerta':'')+' en '+(C.pl.x|0)+':'+(C.pl.y|0)+' enemigos '+C.en.map(e=>e.k+'@'+(e.x|0)+':'+(e.y|0)).slice(0,3)+' bajas '+C.bajasOla+'/'+C.cuota+' misión '+(C.mis?C.mis.k+':'+C.mis.est:'no')+' sólidos '+C.sol.map(s=>(s.forma||s.tipo)+'@'+s.x+':'+s.y).join(' '):'1'})}
 return res};
/* vida enemiga por segundo (primera oleada) y daño por segundo de la nave con su equipo, sin contar la andanada */
const presion=([EQ,O,camps])=>camps.map(camp=>{const f=[];for(let s=1;s<=4;s++){window.__monta([EQ[s],{...O,camp}]);if(s>numSectores())break;P.sector=s;
 const vida=t=>{const c=combateDe(t,s),en=Object.entries(c.en),W=en.reduce((a,x)=>a+x[1],0),hp=en.reduce((a,[k,w])=>a+w*(ENEM[k]?ENEM[k].vida:0),0)/W;C={cfg:c,ola:1};const v=escala().v;C=null;return hp*v/(Math.max(.28,1.05-.13-s*.08)*.9/DENS_ESPACIO/(c.mas||1))};
 const u=P.nave.up,st=stNave(P),d=4+u.canon*2+st.Armas,cd=.5-u.canon*.05-st.Armas*.02,mc=1+EQ[s].cartas*.035,/* las cartas de nave que se suelen llevar suman un 3,5% de daño cada una, medido */dps=(d/cd*(u.canon>=3?2.2:1)+(u.torretas||0)*4/.55)*mc+P.flota.slice(0,capHangar(P)).reduce((a,q)=>{const T=FT[q.t];return a+(T.heal?0:(T.dmg+q.nv-1)/T.cd*(T.area?1.3:1))},0);
 f.push({s,pecio:vida('pecio'),emboscada:vida('emboscada'),dps})}return{camp,f}});

(async()=>{const b=await chromium.launch();
 require('../herramientas/juntar.js').escribe();const abre=async()=>{const p=await b.newPage();await p.goto(URL_JUEGO);await p.waitForFunction(()=>typeof combatir==='function'&&typeof iniciarCombate==='function'&&window.RESTO_LISTO);await p.waitForTimeout(300);
  await p.evaluate(f=>{/* el juego no dibuja durante la simulación */window.requestAnimationFrame=()=>0;window.sfx=()=>{};window.mostrarSubida=(op,cb)=>cb(op[Math.random()*op.length|0]);window.__monta=eval('('+f+')')},monta.toString());return p};
 const med=a=>a.length?a.reduce((x,y)=>x+y,0)/a.length:0;
 if(PRESION){const p=await abre(),t=await p.evaluate(presion,[EQUIPOS,OPCS,Object.keys(META)]);console.log('Presión en el espacio (vida que entra por segundo ÷ daño de la nave) · primera cifra, el pecio; entre paréntesis, la emboscada');
  for(const{camp,f}of t)console.log('  '+camp.padEnd(9)+f.map(x=>`s${x.s} ${(x.pecio/x.dps).toFixed(2)} (${(x.emboscada/x.dps).toFixed(2)}) buscada ${META[camp][x.s-1]}`).join('  ·  '));console.log('  daño de la nave por sector: '+t.map(x=>x.f).sort((a,q)=>q.length-a.length)[0].map(x=>x.dps.toFixed(0)).join(' · '));await b.close();return}
 const casos=[],smax=OPCS.camp==='leviatan'?4:3;
 for(let s=1;s<=smax;s++)for(const eq of(s>1?[s,s-1]:[s]))for(const tipo of TIPOS){if(eq!==s&&!['mercante','pecio','jefe'].includes(tipo))continue;if(!FILTRO.some(f=>`${s}-${eq}-${tipo}`.includes(f)))continue;casos.push([s,eq,tipo])}
 const salida=new Array(casos.length),paginas=await Promise.all(Array.from({length:Math.min(casos.length,4,Math.max(1,os.cpus().length))},abre));let sig=0,dicho=0;
 const vuelca=()=>{while(dicho<casos.length&&salida[dicho]){console.log(salida[dicho]);dicho++}};
 await Promise.all(paginas.map(async p=>{while(sig<casos.length){const i=sig++,[s,eq,tipo]=casos[i];const r=await p.evaluate(simula,[tipo,s,EQUIPOS[eq],N,OPCS]);
  const ok=r.filter(x=>x&&x.v),err=r.find(x=>x&&x.error),valor=x=>(x.botin.cr||0)+(x.botin.repuestos||0)*1.5+(x.botin.artefactos||0)*75,ps=r.filter(x=>x&&!x.v&&x.jefe!=null),mis=r.filter(x=>x.mis),mh=mis.filter(x=>/hecha/.test(x.mis));
  salida[i]=(process.env.DEPURA?JSON.stringify(r)+'\n':'')+`sector ${s} · equipo ${eq} · ${tipo.padEnd(9)} victorias ${(ok.length+'/'+r.length).padEnd(5)} ${med(ok.map(x=>x.t)).toFixed(0).padStart(4)} s  vida ${((med(ok.map(x=>x.hp))*100).toFixed(0)+'%').padStart(4)}  botín ${med(ok.map(valor)).toFixed(0).padStart(4)}  bajas ${med(ok.map(x=>x.kills)).toFixed(0).padStart(3)}`+(ok.some(x=>x.cuotas)||/mercante|base|pecio|planeta|embos|patru/.test(tipo)?`  cuotas ${(med(ok.map(x=>x.cuotas/x.olas))*100).toFixed(0).padStart(3)}%`:'')+(mis.length?`  objetivos ${mh.length}/${mis.length}`:'')+`  nivel ${med(ok.map(x=>x.niv)).toFixed(1)}`+(ps.length?`  · al perder, al jefe le queda ${(med(ps.map(x=>x.jefe))*100).toFixed(0)}%`:'')+(err?'  · '+err.error:'')+(r.some(x=>x&&x.atascado)?'  · atascado: '+r.filter(x=>x.atascado).map(x=>x.atascado).join(', '):'');vuelca()}}));
 vuelca();await b.close()})();
