/* Capitán del vacío: el corazón del Velo (docs/campana-velo.md)
   Tres sectores: los Bancos de niebla, las Salas de Cristal y el Archivo. Los cristales del Velo examinan a quien
   lleva la carta: salas de prueba (destreza, memoria y verdad) y la resonancia, que abre rutas y cambia el final.
   El perseguidor es la expedición de la Armada del capitán Venn, que saquea las salas. Los dibujos salen del
   catálogo de la fase 0 (herramientas/velo/), con la paleta azul y violeta. */

/* ---------- colores (los del catálogo) ---------- */
const V1='#4a98c0',V2='#6a5ad0',V3='#a8e0f4',V4='#3a7aa8',V5='#6ad0f0',V6='#9a6ae8',VB='#e8fbff',VN='#7ddcf7',VV='#c79bff',VO='#2a3a58';
const VAR1='#5a6470',VAR2='#3e4650',VAR3='#2a3038',VARO='#c9a227',VFR='#9fd8ff';
/* cada parte de la campaña añade aquí lo que registra (registrarVel se llama desde registrarBase) */
const REG_VEL=[];
function registrarVel(){for(const f of REG_VEL)f()}

/* =====================================================================================
   La campaña, la niebla del mapa y la expedición
   ===================================================================================== */
Object.assign(TIPOS,{prueba:{n:'Sala de prueba',t:'PRUEBA',col:'#7ddcf7',d:'Los cristales ponen a prueba a quien lleva la carta: destreza, memoria o verdad. Superarla sube la resonancia.'}});
ICONOS_EXTRA.push(()=>({
 prueba:raster(30,30,[['e',15,26,12,3,VO],['p',[15,2,24,14,15,26,6,14],V1,{g:'c'}],['p',[15,2,15,26,6,14],V2,{g:'c'}],['p',[15,2,20,12,15,16,10,12],V3,{g:'c'}],['e',15,14,2,2,VN,{glow:1}],
  ['p',[5,20,8,12,10,20],V5],['p',[20,20,22,12,25,20],V4],...DT([['l',15,2,6,14,.5,VB,1]])]),
 saqueada:raster(30,30,[['e',15,26,12,3,'#2a2a30'],['p',[8,26,12,12,15,18,18,10,22,26],'#4a5058'],['p',[10,24,12,16,14,22],'#6a7078'],['r',18,20,6,4,VAR2],['r',19,21,4,1,VARO]])}));
/* la niebla (sector 1): se ve que hay un destino, pero no qué es, hasta que estás al lado o ya lo has visitado */
const nieblaOculta=n=>n.id!==P.mapa.jefe&&!n.visto&&n.id!==P.nodo&&!vecinos(P.nodo).includes(n.id);
/* el saqueo: con la persecución alta, la expedición llega antes a la sala de prueba más cercana por delante */
function saqueo(msgs){if(P.amenaza<50)return;const col=P.mapa.nodos[P.nodo].col;
 const L=P.mapa.nodos.filter(n=>n.tipo==='prueba'&&!n.hecho&&!n.saqueada&&n.col>col).sort((a,b)=>a.col-b.col);
 if(L.length){L[0].saqueada=1;msgs.push('La expedición de Venn ha llegado antes a una sala de prueba: la han saqueado.')}}
const marcaVel=n=>n.saqueada&&!n.hecho?{gris:true}:null;
/* salas de prueba por sector: 3 o 4 en el 1 y en el 3; 4 o 5 en el 2 */
function destinosVel(s,nodos){const k=s===2?4+(Math.random()<.5?1:0):3+(Math.random()<.5?1:0),cols=[1,2,3,4,5,6].sort(()=>Math.random()-.5);let n=0;
 for(const c of[...cols,...cols]){if(n>=k)break;const L=nodos.filter(q=>q.col===c&&['mercante','pecio','planeta','evento','tormenta','base'].includes(q.tipo));if(L.length){pick(L).tipo='prueba';n++}}}
/* enganches comunes de los sectores del Velo */
function enganchesVel(sec,i){Object.assign(sec,{destinos:n=>destinosVel(i+1,n),
 trasSalto:(msgs,n)=>{saqueo(msgs);if(sec.trasSalto2)sec.trasSalto2(msgs,n)},
 marcaNodo:n=>{const m=marcaVel(n);if(m)return m;if(sec.niebla&&nieblaOculta(n))return{oculto:true};return sec.marca2?sec.marca2(n):null}})}

CAMP_DATOS.velo={n:'El corazón del Velo',escala:[1.1],esc:'vel_',
 fin:{t:'El Faro se apaga',d:'Los Bancos de niebla quedan atrás. Los cristales te dejan pasar a las Salas de Cristal.'},
 perseguidor:{n:'La expedición de Venn',corto:'Venn',de:'de la expedición',barra:'La expedición de Venn te sigue',alcanza:'¡La expedición de Venn te ha alcanzado!',
  emboscada:()=>({en:{caza:1.6,caza2:1,kami:.4},titulo:'¡La expedición de Venn!',armada:1})},
 combates:{},
 sectores:[
  {n:'Los Bancos de niebla',d:'Las afueras del Velo: niebla iónica, hielo y luces que se mueven dentro de la bruma.',planeta:'niebla',pc:['#8ab4c8','#6a94a8','#b8d4e0'],jefe:'escarcha',esp:11,mus:11,niebla:1,
   aviso:'La niebla no deja ver qué hay en cada destino hasta que estás al lado. Las salas de prueba suben la resonancia con los cristales; si la expedición llega antes, las saquea.',
   elite:()=>({modo:'C',fondo:'niebla',oleadas:1,dur:999,en:{tir:1,pir:1},jefe:'brasa',botin:'cr',titulo:'La expedición en la niebla',geiser:0}),
   combJefe:()=>({modo:'C',fondo:'niebla',oleadas:1,dur:999,en:{larva:1},jefe:'escarcha',botin:'mineral',titulo:'El fondo de la niebla',geiser:0})}]};
CAMP_DATOS.velo.sectores.forEach(enganchesVel);

/* ---------- la sala de prueba ---------- */
/* el tipo de prueba se decide al llegar y se guarda en el destino; cada tipo lo resuelve su parte (pruebas de destreza, memoria y verdad) */
const PRUEBAS_VEL={};
function tipoPrueba(n){if(!n.prueba){const t=Object.keys(PRUEBAS_VEL);n.prueba=t.length?t[(n.id*7+P.sector*3+(P.stats.saltos||0))%t.length]:'destreza'}return n.prueba}
Object.assign(LLEGADAS,{
 prueba:(n,av)=>{
  if(n.saqueada){const img=ICONOS_MAPA&&ICONOS_MAPA.saqueada;
   nodoOpciones(n,av,'SAQUEADA','#8a96a6','Sala saqueada','La expedición de Venn ha llegado antes. Los cristales están arrancados y quedan cajas de muestras y algún soldado de guardia. Aquí ya no hay prueba.',[
    {t:'Echar a los soldados y quedarse con las muestras',ef:()=>({combate:combateDe('planeta',P.sector,{titulo:'La sala saqueada',fondo:P.sector===1?'niebla':P.sector===2?'cristal':'archivo',en:soldadosExp(P.sector),botin:'cr',oleadas:2,geiser:0}),txt:'¡Fuera de aquí!',txtFin:'Recuperas parte de lo que la expedición había arrancado.',trasGanar:()=>dar(P,{artefactos:1})})},
    {t:'Seguir el viaje',ef:()=>'No hay nada que hacer aquí. La expedición va por delante.'}],img);return}
  const t=tipoPrueba(n);if(PRUEBAS_VEL[t])PRUEBAS_VEL[t](n,av);else cerrarNodo(n,'Los cristales guardan silencio.','Sala de prueba')}});
/* soldados de la expedición (los suyos los añade la parte de enemigos) */
let soldadosExp=s=>({tir:1.4,pir:1,escudero:.4});

/* ---------- escenas ---------- */
Object.assign(ESCENAS,{
 vel_inicio:[{q:'voz',t:'Al cruzar la Frontera, una de las luces de la carta se volvió reflejo. Apunta al corazón del Velo, donde los cristales hablan.'},
  {q:'voz',t:'Dicen que los cristales guardan la memoria de algo muy antiguo. Y que no dejan pasar a cualquiera.'},
  {q:'cap',t:'Entonces que nos examinen. Y rápido: la Armada también ha visto la luz.'}]});

/* =====================================================================================
   Las pruebas de destreza: un combate con una regla (sin disparar, los espejos o el orden)
   ===================================================================================== */
/* resultado de la última prueba: lo deja el combate o el modal y lo leen pruebaSuperada / pruebaFallada */
function pruebaSuperada(tipo){P.pruebasOk=(P.pruebasOk||0)+1;dar(P,{cr:30+rnd(20)});if(Math.random()<.35)dar(P,{artefactos:1});if(typeof cambiaRes==='function')cambiaRes(tipo==='verdad'?8:12);return'Los cristales cantan una nota limpia. Has superado la prueba.'}
function pruebaFallada(tipo){P.pruebasMal=(P.pruebasMal||0)+1;P.nave.casco=Math.max(1,P.nave.casco-Math.round(cascoMax(P)*.1));if(typeof cambiaRes==='function')cambiaRes(tipo==='verdad'?-15:-10);return'Los cristales se apagan uno a uno. No has superado la prueba. (−10% casco)'}
const SUELO_VEL=s=>['niebla','cristal','archivo'][s-1]||'niebla';
let guardianesVel=s=>({larva:1,bug:.6});
const REGLAS={
 sinDisparar:{t:'Sin disparar',d:'Los cristales sellan tus armas: sobrevive 30 segundos esquivando y embistiendo. Si disparas (con una habilidad), fallas.'},
 espejos:{t:'Los espejos',d:'Un rayo de luz cruza la sala. Gira los espejos tocándolos hasta que el rayo dé en el cristal apagado.'},
 orden:{t:'El orden',d:'Cuatro cristales se encienden en un orden. Rómpelos en ese mismo orden: si te equivocas, se curan todos.'}};
function cfgDestreza(regla,s){return combateDe('planeta',s,{modo:'C',fondo:SUELO_VEL(s),oleadas:1,dur:regla==='sinDisparar'?30:999,regla,prueba:1,sinArmas:regla==='sinDisparar',
 en:regla==='sinDisparar'?guardianesVel(s):{...guardianesVel(s)},botin:'cr',mult:.6,geiser:0,titulo:'Prueba de destreza: '+REGLAS[regla].t.toLowerCase(),mas:regla==='sinDisparar'?1:.5})}
PRUEBAS_VEL.destreza=(n,av)=>{n.regla=n.regla||pick(Object.keys(REGLAS));const R=REGLAS[n.regla],img=ICONOS_MAPA&&ICONOS_MAPA.prueba;
 nodoOpciones(n,av,'PRUEBA · DESTREZA','#7ddcf7','Sala de prueba: '+R.t.toLowerCase(),'Los cristales de la sala se encienden y una voz sin boca dice: «Muéstranos cómo te mueves». '+R.d,[
  {t:'Aceptar la prueba',ef:()=>({combate:cfgDestreza(n.regla,P.sector),txt:'¡Empieza la prueba!',get txtFin(){return P.ultimaPrueba==='ok'?pruebaSuperada('destreza'):pruebaFallada('destreza')}})},
  {t:'Marcharse sin hacerla',ef:()=>'Los cristales se apagan. Ni te aprueban ni te suspenden: te ignoran.'}],img)};
/* terminar la prueba desde dentro del combate */
function cierraPrueba(ok,txt){if(C.pruebaFin)return;C.pruebaFin=1;P.ultimaPrueba=ok?'ok':'fallo';banner(txt||(ok?'¡PRUEBA SUPERADA!':'PRUEBA FALLADA'),2);sfx(ok?'nivel':'alarma');
 for(const e of C.en){e.hp=0;e.sucked=1}C.estado='saliendo';setTimeout(()=>{if(C)terminar(true)},1300)}
/* el orden: cristales fijos que hay que romper en el orden en que se encienden */
Object.assign(ENEM,{cristalOrden:{k:'cristalOrden',vida:14,vel:0,dano:0,xp:1,ia:'quieto',r:11,fija:1,d:'Rómpelos en el orden en que se encienden.'}});
IA_NUEVAS.quieto=()=>[0,0];
const ORD_POS=[[160,110],[480,110],[160,270],[480,270]];
function ponCristalesOrden(idx){for(const i of idx){const[x,y]=ORD_POS[i],e=spawnEn('cristalOrden',x,y);e.idx=i;e.sk='cristal'}}
GANCHOS.push({
 actualiza(dt){const R=C.cfg.regla;if(!R||C.pruebaFin)return;const p=C.pl;
  if(!C.pruebaIni){C.pruebaIni=1;P.ultimaPrueba=R==='sinDisparar'?'ok':'fallo';
   if(R==='sinDisparar'){C.al=[];grito('sinDisparar','¡Nos han sellado las armas! ¡Esquiva y embiste durante 30 segundos!')}
   if(R==='espejos'){C.espj={em:[30,120],esp:[{x:320,y:120,o:'/',cd:0},{x:320,y:280,o:'\\',cd:0}],obj:[110,280],tk:0};grito('espejos','¡Toca los espejos para girarlos! ¡Lleva el rayo hasta el cristal apagado!')}
   if(R==='orden'){C.ord={orden:[0,1,2,3].sort(()=>Math.random()-.5),sig:0,show:.5};ponCristalesOrden([0,1,2,3]);grito('orden','¡Fíjate en qué orden se encienden los cristales! ¡Rómpelos igual!')}}
  if(R==='sinDisparar'&&C.bl.length)cierraPrueba(false,'¡HAS DISPARADO! PRUEBA FALLADA');
  if(R==='espejos'&&C.esp){const E=C.espj;for(const m of E.esp){m.cd-=dt;if(m.cd<=0&&Math.hypot(p.x-m.x,p.y-m.y)<20){m.o=m.o==='/'?'\\':'/';m.cd=.9;sfx('click',m.x)}}
   E.camino=trazaRayo(E);E.tk-=dt;
   for(let i=1;i<E.camino.length;i++){const[a,b]=[E.camino[i-1],E.camino[i]];if(E.tk<=0&&segd(p.x,p.y,a[0],a[1],b[0],b[1])<6){E.tk=.5;herirJugador(2,p.x,p.y)}}
   if(E.acierto)cierraPrueba(true)}
  if(R==='orden'&&C.ord){C.ord.show-=dt;if(C.ord.show<-9)C.ord.show=0}},
 /* al romper un cristal del orden: si es el que toca, sigue; si no, se curan todos */
 baja(e){if(e.k!=='cristalOrden'||!C.ord||C.pruebaFin)return;const O=C.ord;
  if(e.idx===O.orden[O.sig]){O.sig++;sfx('moneda');if(O.sig>=4)cierraPrueba(true)}
  else{O.sig=0;O.mal=(O.mal||0)+1;banner('FUERA DE ORDEN: LOS CRISTALES SE CURAN',1.8);grito('ordenMal','¡Ese no tocaba! ¡Se han curado todos!');
   const vivos=C.en.filter(q=>q.k==='cristalOrden'&&q.hp>0&&q!==e).map(q=>q.idx);for(const q of C.en)if(q.k==='cristalOrden'&&q.hp>0)q.hp=q.max;
   ponCristalesOrden([0,1,2,3].filter(i=>!vivos.includes(i)));O.show=.3}},
 dibujaSuelo(g){const E=C.espj;if(E){const[ex,ey]=E.em;g.fillStyle=OUT;g.fillRect(ex-7,ey-9,14,18);g.fillStyle=V1;g.fillRect(ex-6,ey-8,12,16);g.fillStyle=VB;g.fillRect(ex+2,ey-2,4,4);
   const[ox,oy]=E.obj;g.fillStyle=E.acierto?'#ffffff':'#3a4a68';g.beginPath();g.moveTo(ox,oy-12);g.lineTo(ox+8,oy);g.lineTo(ox,oy+12);g.lineTo(ox-8,oy);g.fill();g.strokeStyle=VN;g.lineWidth=1;g.stroke();
   for(const m of E.esp){g.fillStyle='#0008';g.beginPath();g.ellipse(m.x,m.y+12,12,3,0,0,6.283);g.fill();g.save();g.translate(m.x,m.y);g.rotate(m.o==='/'?-Math.PI/4:Math.PI/4);g.fillStyle='#8c6c44';g.fillRect(-14,-3,28,6);g.fillStyle=V3;g.fillRect(-13,-2,26,4);g.fillStyle='#ffffff';g.fillRect(-10,-1.5,8,1);g.restore();
    if(m.cd<=0&&Math.hypot(C.pl.x-m.x,C.pl.y-m.y)<40){g.strokeStyle='#ffcf5a';g.globalAlpha=.5;g.beginPath();g.ellipse(m.x,m.y,20,14,0,0,6.283);g.stroke();g.globalAlpha=1}}}
  const O=C.ord;if(O){const k=O.show<0?Math.floor(-O.show/.7):-1;for(const e of C.en)if(e.k==='cristalOrden'){const lit=k>=0&&k<4&&O.orden[k]===e.idx;
    g.strokeStyle=lit?'#ffffff':VO;g.globalAlpha=lit?1:.5;g.lineWidth=lit?2:1;g.beginPath();g.ellipse(e.x,e.y+8,16,8,0,0,6.283);g.stroke();if(lit){g.globalAlpha=.3;g.fillStyle=VN;g.fill()}g.globalAlpha=1}}},
 dibujaAire(g){const E=C.espj;if(!E||!E.camino)return;g.save();g.globalCompositeOperation='lighter';for(const[w,c]of[[4,'#2a6a88'],[2,VN],[.8,'#ffffff']]){g.strokeStyle=c;g.lineWidth=w;g.beginPath();E.camino.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.stroke()}g.restore()}});
/* el rayo de los espejos: sale del emisor hacia la derecha y rebota en los espejos (/ y \) hasta el objetivo o una pared */
function trazaRayo(E){let[x,y]=E.em,dx=1,dy=0;const pts=[[x,y]];E.acierto=0;
 for(let n=0;n<8;n++){let best=null,bd=1e9;
  for(const m of E.esp){const t=dx?(m.x-x)*dx:(m.y-y)*dy,al=dx?Math.abs(m.y-y)<2:Math.abs(m.x-x)<2;if(al&&t>1&&t<bd){bd=t;best=m}}
  const[ox,oy]=E.obj,to=dx?(ox-x)*dx:(oy-y)*dy,alo=dx?Math.abs(oy-y)<2:Math.abs(ox-x)<2;
  if(alo&&to>1&&to<bd){pts.push([ox,oy]);E.acierto=1;break}
  if(!best){const lim=dx>0?CW-20:dx<0?20:dy>0?CH-20:20;pts.push(dx?[lim,y]:[x,lim]);break}
  x=best.x;y=best.y;pts.push([x,y]);[dx,dy]=best.o==='/'?[-dy,-dx]:[dy,dx]}
 return pts}
