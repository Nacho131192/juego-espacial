/* Cámara del tráiler: lo que se ejecuta dentro del juego para rodarlo fotograma a fotograma.
   El reloj, el azar y los temporizadores pasan a manos de la grabadora, así que da igual lo rápido que vaya el ordenador.
   Nada se simula aparte: es el juego de verdad, con su piloto automático, sin el marcador por encima. */
module.exports=()=>{
 let VT=Math.ceil(performance.now()/1000)+1,raf=[],Q=[],nId=1;performance.now=()=>VT*1000;const st0=window.setTimeout.bind(window);const D0=1766600000000;Date.now=()=>D0+VT*1000;
 window.requestAnimationFrame=f=>{raf.push(f);return raf.length};window.cancelAnimationFrame=()=>{};window.setTimeout=(f,ms,...a)=>{Q.push({id:nId,t:VT+(ms||0)/1000,f,a});return nId++};window.clearTimeout=id=>{Q=Q.filter(q=>q.id!==id)};
 let s=1;Math.random=()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
 const C0=window.CAM={LOG:[],respira:(ms=0)=>new Promise(r=>st0(r,ms)),semilla:n=>{s=n*7919+13},get t(){return VT}};
 /* un cuadro: temporizadores que tocan y el bucle del juego */
 C0.avanza=dt=>{VT+=dt;for(let i=0;i<Q.length;i++)if(Q[i].t<=VT){const q=Q.splice(i,1)[0];i--;try{typeof q.f==='function'&&q.f(...q.a)}catch(e){console.error('temporizador',e)}}const r=raf;raf=[];for(const f of r)try{f(VT*1000)}catch(e){console.error('cuadro '+(e.stack||e))}};
 /* el sonido se apunta para volver a tocarlo en la mezcla */
 const apunta=(k,x,o)=>{C0.LOG.push([+(VT-C0.T0).toFixed(4),k,x==null?null:Math.round(x/CW*640),o&&o.ev?1:0])};sfx=apunta;C0.T0=0;
 const st=document.createElement('style');st.textContent='.logro-aviso,#btnPruebas,#barrido,.toast{display:none!important}*{transition:none!important}';document.head.append(st);
 herirJugador=()=>{};OPC.consejos=false;OPC.numeros=false;OPC.sacudida=true;OPC.dialogos=false;LEG.prologo=1;window.__sinMira=1;window.__auto=true;
 /* una partida avanzada: buen equipo, tripulación y todo visto */
 C0.partida=(camp,cap='varo',nave='mula',o={})=>{cerrarModales();C=null;LEG.fichas=new Proxy({},{get:()=>1});LEG.gritos=new Proxy({},{get:()=>99,set:()=>true});LEG.ganadas={ojorojo:2,leviatan:1,enjambre:1,velo:1};LEG.caps=Object.keys(CAPITANES);LEG.fragmentos=['zumbido','reflejo','eco'];LEG.total=2400;LEG.renombre=940;
  nuevaPartida(cap,nave,{campana:camp,dif:'marinero'});prepararPartida();Object.assign(P.rec,{cr:2480,chatarra:312,piezas:86,mineral:44,artefactos:3,combustible:12,raciones:28});Object.assign(P.nave.salas,{armeria:3,esclusa:3,camarotes:3,enfermeria:2,bodega:2});Object.assign(P.nave.up,{canon:3,motor:2,escudo:2,blindaje:2,torretas:2,garfio:1},o.up||{});P.subidaIni=0;P.cap.nivel=6;
  if(o.armas)P.cap.armas=o.armas;P.trip=[];for(const id of o.trip||['brask','ixa','rook']){const c=nuevoTrip(P,id);c.nv=4;P.trip.push(c)}P.flota=(o.cazas||[['avispa',3],['escarabajo',2],['avispa',2]]).map(([t,nv])=>{const f={t,nv,hp:0};f.hp=fmax(f);return f});P.cap.vida=statsCap(P).vidaMax;P.nave.casco=cascoMax(P);registrarNave()};
 C0.pelea=(tipo,s2,o={})=>{P.sector=s2;const cfg={...combateDe(o.tipo||tipo,s2),mision:null,...o.cfg};if(o.jefe)cfg.jefe=o.jefe;combatir(cfg,()=>{});if(PRES_J&&!o.presenta)PRES_J();C.topeXp=1};
 /* antes de cada cuadro: nadie muere, no hay menús y siempre hay con quién pelear */
 C0.cuida=()=>{if(!C)return;C.pl.hp=C.pl.max;C.nivPend=0;if(C.estado==='nivel'||C.estado==='pausa')C.estado='jugando';for(const a of C.al||[])if(a.ko&&!a.guion){a.ko=0;a.hp=a.max}cerrarModales()};
 /* enemigos blandos: cada disparo cuenta. Un jefe se queda en la fracción de vida que se le pida, o se deja caer */
 C0.blandos=(k=.2)=>{if(C)for(const e of C.en)if(!e.E.jefe&&e.hp>e.max*k)e.hp=e.max*k};
 C0.jefeA=k=>{if(C&&C.jefe&&C.jefe.hp>0)C.jefe.hp=C.jefe.max*k};
 C0.lugar=()=>{if(!C||!C.pl)return null;const k=640/CW,e=C.jefe||null,r=v=>Math.round(v*k*10)/10;return[r(C.pl.x),r(C.pl.y),e?r(e.x):-1,e?r(e.y):-1,+(C.shake||0).toFixed(2)]}};
