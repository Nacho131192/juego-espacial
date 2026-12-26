/* La Sombra del Leviatán: estado de la partida, guardado automático y legado */
const K_PARTIDA='cv_partida_v1',K_LEGADO='cv_legado_v1',K_OPC='cv_opciones_v1',K_DIA='cv_reto_partida_v1';
let P=null;
const leer=(k,def)=>{try{const v=JSON.parse(localStorage.getItem(k));return v??def}catch(e){return def}};
const escribir=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const LEG_NUEVO=()=>({renombre:0,total:0,caps:['varo','nera'],mej:[],rec:{partidas:0,victorias:0,sector:0,combates:0},marcaMax:0,maes:{},bit:{en:{},armas:[],objetos:[]},caido:null,cosm:[],pintura:'base',uniforme:'base',sombrero:'base',sombreros:{},naves:[],trofeos:{},ganadas:{},fragmentos:[],rebajas:{}});
/* ---------- recursos ----------
   Cuatro: créditos (cr), repuestos, combustible y artefactos. Los abordajes dan créditos; los duelos, repuestos; los planetas, un artefacto.
   Hasta la 0.70 había siete. Lo guardado entonces se convierte al leerlo: cada pieza son tres repuestos (lo que valía al venderla) y la chatarra, uno;
   el mineral y las raciones se pagan en créditos, a tres cada uno. */
const deAntes=(q,cr=0)=>({repuestos:(q.chatarra||0)+(q.piezas||0)*3,cr:(q.cr||0)+((q.mineral||0)+(q.raciones||0))*3+cr});
function migraPartida(q){const r=q&&q.rec;if(!r||r.repuestos!==undefined||r.chatarra===undefined&&r.piezas===undefined)return q;
 q.rec={...deAntes(r),combustible:r.combustible||0,artefactos:r.artefactos||0};q.recNuevos=1;
 /* encargos ya aceptados o en el tablón: el pago en piezas pasa a repuestos, y la entrega de mineral, a entrega de repuestos */
 const c=k=>{if(k.piezas!==undefined){k.repuestos=k.piezas*3;delete k.piezas}if(k.tipo==='entrega'){k.n='Entrega de repuestos';k.d='Trae repuestos a cualquier estación de este sector.';k.cant=20+10*(q.sector||1);k.cr=60+35*(q.sector||1);k.repuestos=0}};
 (q.contratos||[]).forEach(c);((q.mapa&&q.mapa.nodos)||[]).forEach(n=>(n.ofertas||[]).forEach(c));
 q.diario=['Ahora hay cuatro recursos: chatarra y piezas son repuestos; el mineral y las raciones, créditos. Toca la barra de arriba para ver para qué sirve cada uno.',...(q.diario||[])];return q}
function migraLegado(l){if(!l)return l;const k=l.caido;if(k&&k.repuestos===undefined){Object.assign(k,deAntes(k));delete k.chatarra;delete k.piezas}
 if(l.sellos&&l.sellos.piezas){l.sellos.repuestos=(l.sellos.repuestos||0)+l.sellos.piezas*3;delete l.sellos.piezas}return l}
let LEG=migraLegado(Object.assign(LEG_NUEVO(),leer(K_LEGADO,null)||{}));
/* campaña por defecto (la de Ojo Rojo); cada partida guarda la suya en P.campana y sus datos están en js/campanas.js */
const CAMPANA='ojorojo';
/* campañas de la Carta del Vacío (docs/historia.md): cada una cuelga de una cara del cristal.
   Las que aún no existen se ven como luces dormidas; las dos grietas quedan reservadas para el futuro. */
const CAMPANAS=[
 {id:'ojorojo',cara:'roja',n:'La Carta del Vacío',d:'Ojo Rojo, la Reina y el Almirante Hask: la ruta que empezó todo.',lista:1},
 {id:'enjambre',cara:'zumbido',n:'El canto del Enjambre',d:'La colmena entera ha despertado y la carta la atrae como una baliza.',req:'ojorojo',lista:1},
 {id:'velo',cara:'reflejo',n:'El corazón del Velo',d:'Los cristales del Velo leen la carta y ponen sus pruebas.',req:'ojorojo',lista:1},
 {id:'leviatan',cara:'eco',n:'La ruta del Leviatán',d:'Los leviatanes moribundos nadan hacia su cementerio.',req:'ojorojo',lista:1,principal:1},
 {id:'arca',cara:'dorada',n:'El Arca',d:'Con los tres fragmentos, la última luz se enciende.',frag:3,lista:1},
 {id:null,cara:'grieta'},{id:null,cara:'grieta'}];
/* la carta se agrieta al ganar la primera campaña (también cuenta en legados de antes de las campañas) */
const campanaGanada=id=>!!((LEG.ganadas||{})[id]||(id==='ojorojo'&&LEG.rec.victorias>0));
const cartaAbierta=()=>campanaGanada('ojorojo');
const campanaEncendida=c=>!!c.id&&(c.frag?(LEG.fragmentos||[]).length>=c.frag:(c.lista||(c.req?campanaGanada(c.req):true)));
/* trofeos: cada campaña tiene los suyos; los que ganas van a la campaña de la partida */
const trofeos=(camp=CAMPANA)=>(LEG.trofeos&&LEG.trofeos[camp])||0;
function ganaTrofeos(n,camp=(P&&P.campana)||CAMPANA){LEG.trofeos=LEG.trofeos||{};LEG.trofeos[camp]=(LEG.trofeos[camp]||0)+n;return n}
/* con qué trofeos se paga una nave: los de su campaña (por defecto, los de Ojo Rojo) */
const campNave=d=>(d&&d.precio&&d.precio.camp)||CAMPANA;
const naveLibre=id=>{const d=SHIPS.find(s=>s.id===id);return!!d&&(!d.precio||(LEG.naves||[]).includes(id))};
/* precio de la licencia: a mitad si en una partida superaste el evento de esa nave */
const precioNave=d=>{const k=(LEG.rebajas||{})[d.id]?.5:1;return{ren:Math.ceil(d.precio.ren*k),tro:Math.ceil(d.precio.tro*k),rebaja:k<1}};
const puedeComprarNave=d=>{if(!d.precio||(d.precio.req&&!campanaGanada(d.precio.req)))return false;const p=precioNave(d);return LEG.renombre>=p.ren&&trofeos(campNave(d))>=p.tro};
function comprarNave(id){const d=SHIPS.find(s=>s.id===id);if(!d||naveLibre(id)||!puedeComprarNave(d))return false;const pr=precioNave(d);
 LEG.renombre-=pr.ren;LEG.trofeos[campNave(d)]-=pr.tro;LEG.naves=[...(LEG.naves||[]),id];guardarLegado();return true}
/* evento de nave superado: su licencia cuesta la mitad (se guarda al momento en el legado) */
function rebajaNave(id){const d=SHIPS.find(s=>s.id===id);LEG.rebajas={...(LEG.rebajas||{}),[id]:1};guardarLegado();
 return`Te llevas los planos de la ${d.n}: en el astillero, su licencia costará la mitad.`}
/* ¿la nave de la partida es esta? (rasgos especiales de cada nave) */
const naveEs=id=>!!(P&&P.nave&&P.nave.id===id);
/* atributos de la nave: los de su ficha, o los que le tocaron al Remiendo en esta partida */
/* tope de las ranuras según la nave: la Colmena no mejora el cañón y la Samaritana no monta torretas */
const topeRanura=k=>(naveEs('ballenavacio')||naveEs('prisma'))&&k==='blindaje'?0:(naveEs('colmena')||naveEs('semilla'))&&k==='canon'?1:naveEs('samaritana')&&k==='torretas'?0:9;
const stNave=Q=>{Q=Q||P;return Q.nave.st||(SHIPS.find(s=>s.id===Q.nave.id)||SHIPS[0]).st};
/* el Remiendo reparte 13 puntos al azar (entre 1 y 5 por atributo) */
function statsAzar(){const k=['Casco','Bodega','Hangar','Velocidad','Armas'],o={};k.forEach(x=>o[x]=1);let r=8;while(r>0){const x=pick(k);if(o[x]<5){o[x]++;r--}}return o}
let OPC=Object.assign({sonido:.6,musica:.5,ambiente:.5,sacudida:true,numeros:true,consejos:true,dialogos:true,
 /* quien pide menos movimiento en su sistema empieza con menos destellos */calma:typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion:reduce)').matches},leer(K_OPC,{}));
/* las voces tienen su propio volumen; quien tenía el sonido a cero las sigue teniendo calladas */
if(OPC.voces===undefined)OPC.voces=OPC.sonido?.9:0;
const volVoz=()=>Math.max(0,Math.min(1,OPC.voces??.9));
/* cada guardado local avisa a la nube (js/nube.js) para que suba una copia */
const avisaNube=()=>{if(typeof nubeCambio==='function')nubeCambio()};
/* durante el reto del día, LEG es un legado neutro, igual para todos, y el del jugador espera aquí (js/reto-dia.js). Se guarda siempre el del jugador */
let LEG_REAL=null;
const legadoReal=()=>LEG_REAL||LEG;
const guardarLegado=()=>{escribir(K_LEGADO,legadoReal());avisaNube()};
const guardarOpc=()=>{escribir(K_OPC,OPC);avisaNube()};
/* la partida del reto va en su propio hueco: no pisa la que tengas a medias ni sube a la nube */
const guardar=()=>{if(P&&P.dia){if(!P.fin)escribir(K_DIA,P);return}if(P&&!P.fin){escribir(K_PARTIDA,P);avisaNube();if(typeof comprobarLogros==='function')comprobarLogros()}};
const hayPartida=()=>!!leer(K_PARTIDA,null);
const cargar=()=>{P=migraPartida(leer(K_PARTIDA,null));return P};
const borrarPartida=()=>{try{localStorage.removeItem(K_PARTIDA)}catch(e){}avisaNube()};

/* mejoras de legado: se compran con renombre y se aplican al empezar */
/* ventajas del legado, por ramas (r) y con un símbolo (i) para su icono. Se aplican al empezar una partida nueva:
   las que actúan durante la partida se miran en P.ventajas (copia de LEG.mej al zarpar), no en LEG.mej */
const RAMAS_LEG={prov:['Provisiones','#f2c14e'],comb:['Combate','#ff7a6a'],flota:['Nave y tripulación','#7cc4ff'],rel:['Reliquias','#c79bff']};
const LEGADO_MEJ=[
 {id:'contactos',r:'prov',i:'dobl',n:'Contactos',d:'Empiezas con +60 créditos.',coste:40},
 {id:'despensa',r:'prov',i:'polv',n:'Despensa llena',d:'Empiezas con +4 combustible.',coste:40},
 {id:'chatarrero',r:'prov',i:'n_motor',n:'Chatarrero',d:'Empiezas con +60 repuestos.',coste:50},
 {id:'puerto',r:'prov',i:'n_garfio',n:'Amigos en el puerto',d:'Empiezas con +15 de reputación con los mercantes: las tiendas te cobran un 6% menos.',coste:90},
 {id:'botin',r:'prov',i:'h_oro',n:'Botín de la casa',d:'El cofre de botín del final de la partida es, como mínimo, de hierro.',coste:130},
 {id:'veterano',r:'comb',i:'esti',n:'Veterano',d:'El capitán empieza con +6 vida máxima y +10% daño.',coste:100},
 {id:'instructor',r:'comb',i:'c_golpe',n:'Instructor de abordaje',d:'El capitán empieza en nivel 2, con una mejora a elegir.',coste:140,req:'veterano'},
 {id:'voluntad',r:'comb',i:'h_sedante',n:'Última voluntad',d:'Una vez por partida, si el capitán cae a pie, se levanta con el 40% de la vida.',coste:250,req:'veterano'},
 {id:'escuadrilla',r:'flota',i:'n_caza',n:'Escuadrilla',d:'Empiezas con un caza pesado extra.',coste:90},
 {id:'leales',r:'flota',i:'c_mando',n:'Tripulación leal',d:'La moral de la tripulación inicial empieza al 100%.',coste:65},
 {id:'astillero',r:'flota',i:'n_reactivo',n:'Astillero de legado',d:'Antes de zarpar eliges un módulo de inicio para el carguero: torreta, escudo, blindaje o postquemador.',coste:90},
 {id:'cartas',r:'flota',i:'bruj',n:'Cartas del contrabandista',d:'Al entrar en cada sector conoces los destinos a dos saltos de distancia.',coste:110},
 {id:'fama',r:'flota',i:'c_elite',n:'Fama temible',d:'La persecución empieza a cero en cada sector y sube un 15% más despacio.',coste:100},
 {id:'reliquia',r:'rel',i:'amul',n:'Reliquia de familia',d:'Antes de zarpar eliges un arma u objeto que hayas tenido en otra partida.',coste:75},
 {id:'reliquia2',r:'rel',i:'relo',n:'Cofre de reliquias',d:'Un segundo hueco de reliquia.',coste:150,req:'reliquia'}
];
/* ventaja activa en la partida en curso (las partidas guardadas de antes no tienen la copia: sin ventajas nuevas) */
const ventaja=id=>!!(P&&(P.ventajas||[]).includes(id));
/* persecución con la que se empieza cada sector */
const amenazaIni=()=>ventaja('fama')?0:10;
/* Cartas del contrabandista: marca como conocidos los destinos a dos saltos del inicio del sector */
function cartasSector(){if(!ventaja('cartas')||!P.mapa)return;const M=P.mapa;let fr=[M.inicio];
 for(let k=0;k<2;k++){fr=fr.flatMap(id=>M.enl.filter(l=>l[0]===id).map(l=>l[1]));fr.forEach(id=>{M.nodos[id].conocido=1})}}

function nuevaPartida(capId,naveId,prep={}){
 const C=CAPITANES[capId],has=id=>LEG.mej.includes(id);
 P={v:1,sector:1,fin:0,dia:prep.dia||null,
  cap:{id:capId,vidaMax:C.vida+(has('veterano')?6:0),vida:0,nivel:1,xp:0,
   st:{dano:1+(C.bonus.dano||0)+(has('veterano')?.1:0),cadencia:1,velP:0,alcance:1,crit:.05+(C.bonus.crit||0),iman:55,regen:C.bonus.regen||0,armadura:C.bonus.armadura||0,suerte:C.bonus.suerte||0},
   armas:[{id:C.arma,t:1}],objetos:[]},
  nave:{id:naveId,casco:0,up:{canon:1,torretas:0,motor:1,escudo:0,blindaje:0,garfio:0},salas:{camarotes:1,esclusa:1,armeria:1,bodega:1,enfermeria:0,puente:1}},
  flota:[{t:'avispa',nv:1,hp:6}],trip:[],
  rec:{cr:150+(C.bonus.cr||0)+(has('contactos')?60:0),repuestos:85+(has('chatarrero')?60:0),combustible:8+(has('despensa')?4:0),artefactos:0},
  rep:{piratas:0,mercantes:0,armada:0},amenaza:10,mapa:null,nodo:0,pendiente:null,
  stats:{combates:0,kills:0,saltos:0,jefes:0},totalIni:LEG.total,fragIni:(LEG.fragmentos||[]).length,campana:prep.campana&&CAMP_DATOS[prep.campana]?prep.campana:CAMPANA,diario:[],flags:{},contratos:[]};
 if(naveId==='remiendo')P.nave.st=statsAzar();
 if(naveId==='almirante')P.nave.up.canon=2;
 if(stNave(P).Hangar>=2)P.flota.push({t:'escarabajo',nv:1,hp:14});
 if(naveId==='colmena')P.flota.push({t:'avispa',nv:1,hp:6});
 if(has('escuadrilla'))P.flota.push({t:'escarabajo',nv:1,hp:14}); if(stNave(P).Hangar<=0)P.flota=[];/* sin hangar (la nave Arca), sin cazas */
 P.cap.vida=P.cap.vidaMax;P.nave.casco=cascoMax(P);
 const pool=['rook','ondo','ixa','brask'];
 for(const id of barajar(pool).slice(0,2+(C.bonus.trip||0)))nuevoTrip(P,id,has('leales')?100:70);
 P.ventajas=[...LEG.mej];P.amenaza=amenazaIni();if(has('puerto'))cambiaRep(P,'mercantes',15);if(has('instructor')){P.cap.nivel=2;P.subidaIni=1}
 aplicarLegado(P,prep);aplicarSellos(P);if(naveId==='samaritana')P.nave.up.torretas=0;
 if(prep.leg&&legTiene(prep.leg)&&P.reto!=='solitario'){if(P.trip.length>=capTrip(P))P.trip.pop();embarcarLegendario(P,prep.leg)}
 P.mapa=generarSector(1);P.nodo=P.mapa.inicio;P.mapa.nodos[P.nodo].visto=1;cartasSector();
 guardar();return P}

/* ---------- utilidades de estado ---------- */
function dar(P,o){for(const k in o){if(k==='cr'&&o[k]>0)o[k]=Math.round(o[k]*(1+P.cap.st.suerte*.5));P.rec[k]=Math.max(0,(P.rec[k]||0)+o[k])}}
function cambiaRep(P,f,v){P.rep[f]=Math.max(-100,Math.min(100,P.rep[f]+v))}
function moral(P,v){const min=P.nave&&P.nave.id==='samaritana'?50:0;P.trip.forEach(c=>c.moral=Math.max(min,Math.min(100,c.moral+v)))}
const moralMedia=P=>P.trip.length?P.trip.reduce((a,c)=>a+c.moral,0)/P.trip.length:100;
let _uid=1;
function nuevoTrip(P,id,mor=60){
 if(!id){const usados=P.trip.map(c=>c.id);const todos=Object.keys(TRIPS).filter(k=>!TRIPS[k].leg),libres=todos.filter(k=>!usados.includes(k));id=pick(libres.length?libres:todos)}
 const T=TRIPS[id],c={uid:Date.now()%1e6+(_uid++),id,n:T.n,rol:T.rol,nv:1,xp:0,moral:mor,herida:0,rama:null,sueldo:T.sueldo,ko:0};
 P.trip.push(c);registrarTrip(c);return c}
const tripHpMax=c=>18+c.nv*4+(tieneRama(c,'muro')?25:0);
const xpNivel=n=>n*3;
function statsCap(P){const s={...P.cap.st};for(const o of P.cap.objetos){const ef=OBJETOS[o].ef;for(const k in ef)s[k]=(s[k]||0)+ef[k]}
 s.vidaMax=P.cap.vidaMax+(P.cap.objetos.reduce((a,o)=>a+(OBJETOS[o].ef.vidaMax||0),0));
 s.vel=CAPITANES[P.cap.id].vel*(1+s.velP);
 if(P.trip.some(c=>tieneRama(c,'armero')&&!c.herida))s.dano+=.1;
 return s}
const precioMod=P=>(1-P.rep.mercantes/250)*marcaPrecio()*(P.nave.id==='peregrina'?1.1:1);
function pagarPrecio(P,cr){cr=Math.round(cr*precioMod(P));if(P.rec.cr<cr)return false;P.rec.cr-=cr;return true}
function nota(t){if(!P)return;P.diario.unshift(t);P.diario=P.diario.slice(0,30)}

/* ---------- final de partida y renombre ---------- */
function finPartida(victoria){
 const base=(P.sector-1)*20+P.stats.combates*2+P.stats.jefes*15+(victoria?40:0),ren=Math.round(base*multMarca(P.marca||0));
 P.marcaNueva=legadoFin(victoria,ren);P.retoNuevo=retoFin(victoria);
 if(victoria){P.trofeosFin=ganaTrofeos(5);P.cartaNueva=!cartaAbierta();const cg=campDe(P.campana);if(cg.alGanar)cg.alGanar(P);LEG.ganadas={...(LEG.ganadas||{}),[P.campana||CAMPANA]:1}}LEG.renombre+=ren;LEG.total+=ren;LEG.rec.partidas++;if(victoria)LEG.rec.victorias++;LEG.rec.sector=Math.max(LEG.rec.sector,P.sector);LEG.rec.combates+=P.stats.combates;
 LEG.rec.kills=(LEG.rec.kills||0)+P.stats.kills;LEG.rec.naves=LEG.rec.naves||[];if(!LEG.rec.naves.includes(P.nave.id))LEG.rec.naves.push(P.nave.id);
 P.fin=1;comprobarLogros(true);guardarLegado();borrarPartida();return ren}
