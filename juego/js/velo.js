/* La Sombra del Leviatán: el corazón del Velo (docs/campana-velo.md)
   Tres sectores: los Bancos de niebla, las Salas de Cristal y el Archivo. Los cristales del Velo examinan a quien
   lleva la carta: salas de prueba (destreza, memoria y verdad) y la resonancia, que abre rutas y cambia el final.
   El perseguidor es la expedición de la Armada del capitán Venn, que saquea las salas. Los dibujos salen del
   catálogo de la fase 0 (herramientas/velo/), con la paleta hielo blanco. */

/* ---------- colores (los del catálogo) ---------- */
/* paleta «Hielo blanco» del catálogo */
const V1='#8ab8d0',V2='#9aa8d8',V3='#a8e0f4',V4='#6a98b8',V5='#6ad0f0',V6='#b8a8e8',VB='#e8fbff',VN='#7ddcf7',VV='#c79bff',VO='#2a3a58';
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

CAMP_DATOS.velo={n:'El corazón del Velo',escala:[1.1],escEsp:[.55,.9,1.6],escPie:[.72,.95,1.2],esc:'vel_',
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
function cierraPrueba(ok,txt){if(C.pruebaFin)return;C.pruebaFin=1;P.ultimaPrueba=ok?'ok':'fallo';banner(txt||(ok?'¡PRUEBA SUPERADA!':'PRUEBA FALLADA'),2);sfx(ok?'logro':'error');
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
  if(R==='espejos'&&C.esp){const E=C.espj;for(const m of E.esp){m.cd-=dt;if(m.cd<=0&&Math.hypot(p.x-m.x,p.y-m.y)<20){m.o=m.o==='/'?'\\':'/';m.cd=.9;sfx('estante',m.x)}}
   E.camino=trazaRayo(E);E.tk-=dt;
   for(let i=1;i<E.camino.length;i++){const[a,b]=[E.camino[i-1],E.camino[i]];if(E.tk<=0&&segd(p.x,p.y,a[0],a[1],b[0],b[1])<6){E.tk=.5;herirJugador(2,p.x,p.y)}}
   if(E.acierto)cierraPrueba(true)}
  if(R==='orden'&&C.ord){C.ord.show-=dt;if(C.ord.show<-9)C.ord.show=0}},
 /* al romper un cristal del orden: si es el que toca, sigue; si no, se curan todos */
 baja(e){if(e.k!=='cristalOrden'||!C.ord||C.pruebaFin)return;const O=C.ord;
  if(e.idx===O.orden[O.sig]){O.sig++;sfx('nota',e.x,{tono:Math.pow(2,[0,3,7,12][Math.min(3,O.sig-1)]/12)});if(O.sig>=4)cierraPrueba(true)}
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

/* =====================================================================================
   La resonancia, y las pruebas de memoria y de verdad
   ===================================================================================== */
/* resonancia con los cristales (0 a 100, empieza en 20): la suben las pruebas y la verdad; la bajan los fallos, las mentiras y arrancar cristales */
const resV=()=>P&&P.resonancia!=null?P.resonancia:20;
function cambiaRes(v){if(!P)return;P.resonancia=Math.max(0,Math.min(100,resV()+v))}
const nivelRes=()=>resV()>=90?3:resV()>=60?2:1;
/* rutas de cristal (se ven y se usan con resonancia 60) y cristales que curan (con 90) */
function rutasCristal(M){const col=c=>M.nodos.filter(n=>n.col===c&&n.tipo!=='jefe');let k=0;
 for(const c of[1,2,3,4].sort(()=>Math.random()-.5)){if(k>=2)break;const a=pick(col(c)),b=pick(col(c+2));if(a&&b&&!M.enl.some(l=>l[0]===a.id&&l[1]===b.id)){M.enl.push([a.id,b.id,0,0,{cristal:1}]);k++}}
 const L=M.nodos.filter(n=>n.col>=2&&n.col<=5&&!['estacion','elite','jefe'].includes(n.tipo));for(let i=0;i<2&&L.length;i++)L.splice(Math.random()*L.length|0,1)[0].cura=1}
const rutaVisibleVel=l=>!(l[4]&&l[4].cristal)||nivelRes()>=2;
function curaCristal(msgs,n){if(nivelRes()>=3&&n.cura&&!n.curado){n.curado=1;P.nave.casco=Math.min(cascoMax(P),P.nave.casco+Math.round(cascoMax(P)*.25));msgs.push('Un cristal del Velo resuena con la carta y repara el casco: +25%.')}}
MARCAS_MAPA.curaVel=(g,x,y,r,t)=>{const X=x-r*.8,Y=y-r*.8;for(const[q,c]of[[8,'#050409'],[6,'#6ce39a']]){g.fillStyle=c;g.beginPath();g.moveTo(X,Y-q*1.3);g.lineTo(X+q*.8,Y);g.lineTo(X,Y+q*1.3);g.lineTo(X-q*.8,Y);g.fill()}g.fillStyle='#050409';g.fillRect(X-.8,Y-3,1.6,6);g.fillRect(X-3,Y-.8,6,1.6)};
/* barra de resonancia en la carta del sector */
function barraRes(g,t){const v=resV(),x=296,y=48,w=130,n=nivelRes();letraT(g,'Resonancia '+v+' · nivel '+n,x,y-3,11,'#ffffff','left');const par=(X,Y,l,a,c)=>{g.fillStyle=c;g.beginPath();g.moveTo(X+3,Y);g.lineTo(X+l+3,Y);g.lineTo(X+l,Y+a);g.lineTo(X,Y+a);g.fill()};
 par(x-1.6,y-1.4,w+3,9.8,'#050409');par(x,y,w,7,'#2b2438');if(v>0)par(x,y,w*v/100,7,'#8a5af0');for(const k of[30,60,90])par(x+w*k/100-1,y,2,7,v>=k?'#ffffff':'#050409')}
/* se añaden a los enganches de cada sector del Velo */
const enganchesVel0=enganchesVel;
enganchesVel=function(sec,i){enganchesVel0(sec,i);const ts=sec.trasSalto,mk=sec.marcaNodo;Object.assign(sec,{mapaListo:M=>{rutasCristal(M);if(sec.mapaListo2)sec.mapaListo2(M)},rutaVisible:rutaVisibleVel,
 trasSalto:(msgs,n)=>{ts(msgs,n);curaCristal(msgs,n)},marcaNodo:n=>mk(n)||(nivelRes()>=3&&n.cura&&!n.curado?{icono:'curaVel'}:null),dibujaMapaExtra:barraRes})};
CAMP_DATOS.velo.sectores.forEach(enganchesVel);

/* ---------- la prueba de memoria: la carta enseña una secuencia de sus caras y hay que repetirla ---------- */
const CARAS_MEM=[{n:'Roja',cara:'roja'},{n:'Zumbido',cara:'zumbido'},{n:'Reflejo',cara:'reflejo'},{n:'Eco',cara:'eco'},{n:'Dorada',cara:'dorada'}];
let MEM_ACTUAL=null;
function pruebaMemoria(largo,fin){const seq=Array.from({length:largo},()=>Math.random()*CARAS_MEM.length|0),M={seq,i:0,fase:'mirar',fin};MEM_ACTUAL=M;
 const d=modal(`<span class="tag" style="color:#7ddcf7">PRUEBA · MEMORIA</span><h3>Las caras de la carta</h3><p class="dim">La carta se enciende cara a cara. Mira el orden y repítelo: ${largo} caras.</p>
  <div class="mem caras-carta">${CARAS_MEM.map((c,i)=>`<button class="cara-c sec" data-a="mem" data-v="${i}">${cristalCara(c,1)}<b>${c.n}</b></button>`).join('')}</div>
  <p class="nota" id="memEstado">Mira…</p>`,{mem:v=>{if(M.fase!=='repetir')return;const ok=+v===M.seq[M.i];luz(+v,ok?.25:.5);
   if(!ok){M.fase='fin';setTimeout(()=>M.fin(false),300);return}if(++M.i>=M.seq.length){M.fase='fin';setTimeout(()=>M.fin(true),300)}}});
 const bs=[...d.querySelectorAll('[data-a="mem"]')],luz=(i,s)=>{const b=bs[i];if(!b)return;b.classList.add('luz');setTimeout(()=>b.classList.remove('luz'),s*1000)};
 seq.forEach((c,k)=>setTimeout(()=>{if(MEM_ACTUAL===M&&M.fase==='mirar'){luz(c,.45);sfx('nota',null,{tono:Math.pow(2,[0,3,7,10,12,15][c%6]/12)})}},400+k*650));
 setTimeout(()=>{if(MEM_ACTUAL===M&&M.fase==='mirar'){M.fase='repetir';const e=d.querySelector('#memEstado');if(e)e.textContent='Ahora tú: repite el orden.'}},400+seq.length*650);return M}
PRUEBAS_VEL.memoria=(n,av)=>{const img=ICONOS_MAPA&&ICONOS_MAPA.prueba;
 nodoOpciones(n,av,'PRUEBA · MEMORIA','#7ddcf7','Sala de prueba: la memoria','Los cristales enseñan tu propia carta, ampliada, flotando en el aire. «¿Recuerdas lo que llevas?», preguntan.',[
  {t:'Aceptar la prueba',ef:()=>{cerrarModales();pruebaMemoria(3+P.sector,ok=>{cerrarModales();cerrarNodo(n,ok?pruebaSuperada('memoria'):pruebaFallada('memoria'),'Prueba de memoria')});return undefined}},
  {t:'Marcharse sin hacerla',ef:()=>'Los cristales se apagan. Ni te aprueban ni te suspenden: te ignoran.'}],img)};

/* ---------- la prueba de verdad: los cristales ya saben la respuesta ---------- */
function preguntasVerdad(){const L=[],cap=P.cap.id,e=LEG.arcos&&LEG.arcos[cap],fr=(LEG.fragmentos||[]);
 L.push({q:'¿Cómo llegó la Carta del Vacío a tus manos?',verdad:'Se la robé a Ojo Rojo. Era su contramaestre.',mentira:'Me la encontré en un pecio.'});
 if(LEG.entregados>0)L.push({q:'¿Entregaste colonos a la cuarentena de la Armada?',verdad:'Sí. Para que nos dejaran en paz.',mentira:'Nunca. Los salvé a todos.'});
 else if((LEG.ganadas||{}).enjambre)L.push({q:'¿Entregaste colonos a la cuarentena de la Armada?',verdad:'No. Los saqué de allí.',mentira:'Sí. A todos los que pude.'});
 if(e&&e.fin&&ARCOS[cap]){const A=ARCOS[cap].ev,otra=A.op.find((o,k)=>k!==e.fin-1);if(otra)L.push({q:'«'+A.t+'». ¿Qué hiciste?',verdad:A.op[e.fin-1].t+'.',mentira:otra.t+'.'})}
 if(fr.length)L.push({q:'¿Qué otras luces lleva ya tu carta?',verdad:fr.map(f=>({eco:'El Eco',zumbido:'El Zumbido',reflejo:'El Reflejo'}[f]||f)).join(' y ')+'.',mentira:'Ninguna. Es la primera.'});
 /* de respaldo, sobre la partida en curso: siempre hay respuesta */
 L.push({q:'¿Cuánto dinero llevas en la bodega?',verdad:P.rec.cr+' créditos.',mentira:(P.rec.cr+60+rnd(80))+' créditos.'},
  {q:'¿Cuántos saltos llevas en este viaje?',verdad:P.stats.saltos+(P.stats.saltos===1?' salto.':' saltos.'),mentira:(P.stats.saltos+3+rnd(4))+' saltos.'},
  {q:'¿Cuánta gente viaja contigo?',verdad:P.trip.length+(P.trip.length===1?' tripulante.':' tripulantes.'),mentira:(P.trip.length+2)+' tripulantes.'});
 return L}
let ecosVel=s=>guardianesVel(s);
PRUEBAS_VEL.verdad=(n,av)=>{const L=preguntasVerdad(),Q=L.length>3&&Math.random()<.6?L[rnd(L.length-3)]:pick(L),orden=Math.random()<.5?[0,1]:[1,0],ops=[Q.verdad,Q.mentira],img=ICONOS_MAPA&&ICONOS_MAPA.prueba;
 n.pregunta=Q.q;
 nodoOpciones(n,av,'PRUEBA · VERDAD','#7ddcf7','Sala de prueba: la verdad','Los cristales se vuelven espejos y en cada uno estás tú. Una voz pregunta: «'+Q.q+'» Los cristales ya saben la respuesta.',
  orden.map(k=>({t:'«'+ops[k]+'»',ef:()=>k===0?pruebaSuperada('verdad'):(cambiaRes(-15),P.pruebasMal=(P.pruebasMal||0)+1,{combate:combateDe('planeta',P.sector,{modo:'C',fondo:SUELO_VEL(P.sector),en:ecosVel(P.sector),titulo:'La sala se llena de ecos',oleadas:1,dur:25,geiser:0,botin:'cr',mult:.5}),txt:'¡Mientes! ¡Ecos!',txtFin:'Los ecos se deshacen. Los cristales no olvidan.'})})),img)};

/* =====================================================================================
   Enemigos del Velo (arte elegido en la fase 0, herramientas/velo/disenos.js)
   ===================================================================================== */
/* ---------- piezas comunes ---------- */
/* un cristal tallado: rombo con una cara clara, una oscura y una arista blanca */
const cristalV=(cx,cy,w,h,c1=V1,c2=V2)=>[['p',[cx,cy-h,cx+w,cy,cx,cy+h,cx-w,cy],c1,{g:'c'+cx}],['p',[cx,cy-h,cx,cy+h,cx-w,cy],c2,{g:'c'+cx}],...DT([['l',cx,cy-h,cx-w,cy,.5,VB,1]])];
const nucleoV=(x,y,r=1.4,col=VN)=>[['e',x,y,r,r,col,{glow:1}],['e',x,y,r*.45,r*.45,'#ffffff',{glow:1}]];
/* el capitán de una partida en cristal: su dibujo recoloreado (sirve para los ecos y el Espejo) */
const aCristal=(P,claro=V3,medio=V1,osc=V4)=>P.map(p=>{if(p.some(v=>v&&typeof v==='object'&&!Array.isArray(v)&&v.glow))return p;return p.map(v=>{if(typeof v!=='string'||v[0]!=='#')return v;const[r,g,b]=hex(v),l=(r*.3+g*.59+b*.11)/255;return l>.62?claro:l>.32?medio:osc})});
/* el eco (B del catálogo): el capitán en cristal pálido */
const aEco=P=>aCristal(P,'#d8e8f4','#8ab8d0','#4a6a88');
const soldadoV=f=>RE(sinEspada(PIR(f)),{'#c8324e':VAR1,'#a8283e':VAR2,'#e6e0d0':'#8a929e','#7a5034':VAR2,'#3a2c44':VAR3});
/* astilla B (20×18) */
const ASTILLA=f=>[
  ...[0,1,2].flatMap(i=>{const a=i*2.09+f*.3,x=10+Math.cos(a)*5,y=9+Math.sin(a)*4;return cristalV(x,y,2.4,5,i%2?V1:V5,V2)}),...nucleoV(10,9,1.6)];
/* prismatico B (30×36) */
const PRISMATICO=f=>[
  ['e',15,33,9,2.6,VO],['p',[11,6,19,6,21,32,9,32],V1,{g:'t'}],['p',[15,6,19,6,21,32,15,32],V4,{g:'t'}],...cristalV(15,5,5,5,V3,V2),
  ...[0,1,2].map(i=>{const a=i*2.09+f*.5,x=15+Math.cos(a)*11,y=18+Math.sin(a)*4;return['r',x-2,y-6,4,12,i?V5:V3]}),...nucleoV(15,18,1.6)];
/* lente A (22×22) */
const LENTE=f=>[
  ...[0,1,2,3,4,5].map(i=>{const a=i*Math.PI/3+f*.2;return['p',[11+Math.cos(a)*7,11+Math.sin(a)*7,11+Math.cos(a+.3)*10,11+Math.sin(a+.3)*10,11+Math.cos(a+.5)*7,11+Math.sin(a+.5)*7],i%2?V1:V2]}),
  ['e',11,11,7,7,V4],['e',11,11,5,5,V3],['e',11,11,2.6,2.6,VO],...nucleoV(11,11,1.4,'#ff7ab6')];
/* cascaron A (30×24) */
const CASCARON=f=>[
  ['e',15,20,13,4,VO],['p',[3,16,6,8,15,4,24,8,27,16,22,21,8,21],'#5a5a66'],['p',[6,15,9,10,15,8,21,10,24,15,15,18],f?'#7a5ac0':'#4a4a56'],
  ...(f?[...[0,1,2,3,4].map(i=>cristalV(9+i*3,13,1.4,3,i%2?VV:V6,V2)).flat(),...nucleoV(15,14,1.6,VV)]:[['l',6,14,24,14,1,'#3a3a46']]),
  ...DT([['l',6,8,15,4,.5,'#8a8a96',.9]])];
/* fantasma A (24×26) */
const FANTASMA=f=>[
  ...[6,10,14,18].flatMap((x,i)=>[['l',x,12,x+(f?1:-1)*(i%2?1:-1),24,.7,'#8a9ab0']]),['e',12,10,10,8,'#a8b8c8',{t:.85}],['e',12,8,7,5,'#d0dce8',{t:.9}],...nucleoV(9,10,1,VN),...nucleoV(15,10,1,VN)];
/* crio A (32×35) */
const CRIO=f=>[
  ...soldadoV(f),['e',13,6.4,5,5,VAR1],['e',14.8,7,3,2.4,'#2a4050'],['e',14.2,6.6,1,.8,VFR,{glow:1}],['r',12,20,16,2.4,VAR3],['r',14,22,4,4,'#5a7a98'],['r',28,20.6,2,1.4,VFR,{glow:1}],
  ...DT([['l',8,3,14,1.4,.5,'#c8d0da',.95],['r',14.6,22.6,2.6,2.4,VFR,.6]])];
/* cientifico B (30×35) */
const CIENTIFICO=f=>[
  ['r',2,10,5,12,VAR2],['l',4,10,3,2,.6,VAR1],['e',3,2,1,1,'#ff5a4a',{glow:1}],...RE(sinEspada(PIR(f)),{'#c8324e':VAR1,'#a8283e':VAR2,'#e6e0d0':'#a8b0ba','#7a5034':VAR2,'#3a2c44':VAR3}),
  ['r',20,18,6,5,VAR3],['r',21,19,4,2,VFR,{glow:1}]];
/* espina B (24×24) */
const ESPINA=f=>[
  ...[0,1,2].flatMap(i=>{const a=i*2.09+f*.2,x=12+Math.cos(a)*6,y=12+Math.sin(a)*6;return[['p',[12,12,x+Math.cos(a+1.57)*3,y+Math.sin(a+1.57)*3,12+Math.cos(a)*12,12+Math.sin(a)*12,x-Math.cos(a+1.57)*3,y-Math.sin(a+1.57)*3],i?V1:V5]]}),...nucleoV(12,12,2,'#ff7ab6')];
/* corbeta A (50×52) */
const CORBETA=f=>[
  ...[15,30].flatMap(x=>[['r',x,0,6,6,GM3],['r',x+1,.4,4,2,ENG,{glow:1}]]),['p',[10,6,40,6,44,22,30,42,20,42,6,22],VAR1,{g:'h'}],['p',[25,6,40,6,44,22,30,42,25,42],VAR2,{g:'h'}],
  ['l',8,14,2,4,.8,'#8a96a6'],['l',42,14,48,4,.8,'#8a96a6'],['e',2,4,1,1,'#ff5a4a',{glow:1}],['e',48,4,1,1,'#ff5a4a',{glow:1}],['r',19,12,12,6,VAR3],['r',21,13.6,8,2,GLASS],
  ['e',25,44,7,4,'#2a3a48'],['e',25,44,5,2.6,VFR,{glow:1}],['r',12,24,26,1.6,VARO],...DT([['l',10,6,6,22,.5,'#8a96a6',.95]])];
REG_VEL.push(()=>{regN('astilla');regN('astillaM');regN('prismatico');regN('lente');
 regN('cascaron');regN('cascaronA');regN('fantasma');reg1('vacio',1,1,[]);
 regN('crio');regN('cientifico');regN('espina');
 regN('espinaM');reg('corbeta',Math.ceil(50*ESC_NAVE),Math.ceil(52*ESC_NAVE),f=>SCN(CORBETA(f),ESC_NAVE))});
Object.assign(ENEM,{
 astilla:{k:'astilla',vida:8,vel:84,dano:3,xp:1,ia:'astilla',r:9,d:'Rápida; al romperse se parte en tres astillas pequeñas.'},
 prismatico:{k:'prismatico',vida:22,vel:26,dano:5,xp:2,ia:'prismatico',r:13,refleja:1,d:'Sus espejos devuelven las balas que le dan de frente. Rodéalo o usa armas de filo.'},
 lente:{k:'lente',vida:12,vel:30,dano:6,xp:2,ia:'lente',r:10,vuela:1,cd:3.4,dist:170,d:'Apunta (se ve la línea) y dispara un rayo concentrado. Sal de la línea.'},
 cascaron:{k:'cascaron',vida:30,vel:14,dano:4,xp:2,ia:'cascaron',r:13,d:'Cerrado no recibe daño. Espera a que se abra para atacarlo.'},
 fantasma:{k:'fantasma',vida:12,vel:44,dano:4,xp:2,ia:'fantasma',r:10,vuela:1,d:'Invisible en la niebla: solo se ve de cerca o cuando ataca.'},
 crio:{k:'crio',vida:14,vel:30,dano:3,xp:2,ia:'crio',r:12,cd:2.2,dist:150,d:'Soldado de la expedición: su fusil de frío te frena.'},
 cientifico:{k:'cientifico',vida:10,vel:46,dano:0,xp:2,ia:'cientifico',r:11,d:'No ataca: recoge el botín del suelo y huye. ¡Que no escape!'},
 espina:{k:'espina',vida:10,vel:16,dano:6,xp:1,ia:'espina',r:14,vuela:1,d:'Mina de cristal: al acercarte se divide en tres.'},
 corbeta:{k:'corbeta',vida:70,vel:34,dano:4,xp:5,ia:'corbeta',r:30,nave:1,cd:2.6,dist:210,d:'Su rayo tractor frena y arrastra tu nave hacia ella.'}});
BOCAS.corbeta=[[0,34]];
/* el escudo del guardián prismático devuelve las balas de frente (combate.js: E.refleja) */
Object.assign(IA_NUEVAS,{
 astilla(e,dt,tg,dT,ang,vel){return[ang+Math.sin(C.t*6+e.wob)*.5,vel]},
 prismatico(e,dt,tg,dT,ang,vel){e.dir=Math.atan2(C.pl.y-e.y,C.pl.x-e.x);if(dT<240)grito('prismatico','¡Sus espejos devuelven las balas de frente! ¡Rodéalo o atácalo por detrás!');return[ang,dT<60?0:vel]},
 /* lente: apunta un segundo (con la línea a la vista) y dispara un rayo */
 lente(e,dt,tg,dT,ang,vel){const p=C.pl,E=e.E;
  if(e.st===1){e.tt-=dt;if(e.tt>.25)e.mira=Math.atan2(p.y-e.y,p.x-e.x);if(e.tt<=0){e.st=0;e.cd=E.cd;e.rayo=.22;sfx('enRayo',e.x);const cx=Math.cos(e.mira),cy=Math.sin(e.mira),px=p.x-e.x,py=p.y-e.y;if(px*cx+py*cy>0&&Math.abs(px*cy-py*cx)<8)herirJugador(e.dano*1.3,p.x,p.y)}return[ang,0]}
  if(e.rayo>0)e.rayo-=dt;if(dT<E.dist-30)ang+=Math.PI;else if(dT<E.dist+30)vel*=.2;
  if(e.cd<=0&&dT<E.dist+120){e.st=1;e.tt=1;sfx('avLaser',e.x);grito('lente','¡Una lente apunta! ¡Sal de la línea antes de que dispare!')}return[ang+Math.sin(C.t+e.wob)*.3,vel]},
 /* cascarón: cerrado (no recibe daño) y abierto (ataca y se le puede herir) */
 cascaron(e,dt,tg,dT,ang,vel){const p=C.pl;e.ciclo=(e.ciclo??Math.random()*3)+dt;const abierto=e.ciclo%5>3;e.sk=abierto?'cascaronA':'cascaron';e.mulDano=abierto?1.4:0;
  if(abierto&&!e.dispa){e.dispa=1;for(let i=0;i<8;i++)disparoEn(e.x,e.y,e.x+Math.cos(i/8*6.28),e.y+Math.sin(i/8*6.28),e.dano*.7,'#c79bff',110)}if(!abierto)e.dispa=0;
  if(dT<220)grito('cascaron','¡Ese cascarón cerrado no recibe daño! ¡Dale cuando se abra!');return[ang,abierto?0:vel]},
 /* fantasma: invisible salvo de cerca o cuando se lanza */
 fantasma(e,dt,tg,dT,ang,vel){if(e.st===1){e.tt-=dt;if(e.tt<=0)e.st=0;return[e.da,vel*3]}if(dT<70&&e.cd<=0){e.st=1;e.tt=.5;e.da=ang;e.cd=2.4;grito('fantasma','¡Algo se mueve en la niebla! ¡Un fantasma!')}
  e.sk=dT<70||e.st===1?null:'vacio';return[ang+Math.sin(C.t*2+e.wob)*.6,vel]},
 /* soldado criogénico: guarda la distancia y dispara balas de frío que frenan */
 crio(e,dt,tg,dT,ang,vel){const p=C.pl,E=e.E;if(dT<E.dist-30)ang+=Math.PI;else if(dT<E.dist+30)vel*=.2;
  if(e.cd<=0&&dT<E.dist+120){e.cd=E.cd*(.8+Math.random()*.4);disparoEn(e.x+e.face*10,e.y-6,p.x,p.y,e.dano,'#9fd8ff',150,0,{frio:1});grito('crio','¡Soldados de frío! ¡Sus balas nos congelan y nos frenan!')}return[ang,vel]},
 /* científico: va a por el botín del suelo, se lo guarda y huye por el borde */
 cientifico(e,dt,tg,dT,ang,vel){e.bolsa=e.bolsa||[];e.tiempo=(e.tiempo||0)+dt;grito('cientifico','¡Un científico se lleva el botín! ¡Que no escape!');
  if(e.bolsa.length<3&&e.tiempo<8){const d=near(e.x,e.y,C.dr);if(d){const a=Math.atan2(d.y-e.y,d.x-e.x);if(Math.hypot(d.x-e.x,d.y-e.y)<10){C.dr.splice(C.dr.indexOf(d),1);e.bolsa.push(d)}return[a,vel]}}
  const sx=e.x<CW/2?-40:CW+40;if(e.x<-20||e.x>CW+20){e.hp=0;e.sucked=1;C.huidos=(C.huidos||0)+1;if(e.bolsa.length)banner('¡EL CIENTÍFICO HUYE CON EL BOTÍN!',1.6)}return[Math.atan2(e.y-e.y,sx-e.x),vel*1.2]},
 /* espina: al acercarte se divide en tres espinas pequeñas que van hacia ti y revientan */
 espina(e,dt,tg,dT,ang,vel){const p=C.pl;
  if(!e.menor&&dT<110){e.hp=0;e.sucked=1;boom(e.x,e.y,10);sfx('explosion',e.x);for(let i=0;i<3;i++){const o=spawnEn('espina',e.x+Math.cos(i*2.1)*14,e.y+Math.sin(i*2.1)*14);o.menor=1;o.sk='espinaM';o.hp=o.max=o.max*.4}grito('espina','¡La espina se ha partido! ¡Apártate de los trozos!');return[ang,0]}
  if(e.menor&&dT<radioJugador()+6){e.hp=0;e.sucked=1;boom(e.x,e.y,8);herirJugador(e.dano*.6,e.x,e.y)}return[ang,e.menor?vel*2.6:vel]},
 /* corbeta científica: guarda la distancia y te atrapa con su rayo tractor, que frena y arrastra */
 corbeta(e,dt,tg,dT,ang,vel){const p=C.pl,E=e.E;mirarA(e,p,dt);if(dT<E.dist)ang+=Math.PI;else if(dT<E.dist+40)vel*=.25;
  e.tr=(e.tr??2)-dt;if(e.tr<=0&&dT<300&&!C.tractor){e.tr=5;C.tractor={e,t:2};sfx('tractor',e.x);grito('corbeta','¡Rayo tractor! ¡Nos arrastra: tira en dirección contraria!')}
  if(e.cd<=0&&dT<E.dist+160){e.cd=E.cd;const[bx,by]=bocaFuego(e,0);disparoEn(bx,by,p.x,p.y,e.dano,'#9fd8ff',150)}return[ang,vel]}});
ENEM.astilla.alMorir=e=>{if(e.menor)return;for(let i=0;i<3;i++){const o=spawnEn('astilla',e.x+Math.cos(i*2.1)*10,e.y+Math.sin(i*2.1)*8);o.menor=1;o.sk='astillaM';o.hp=o.max=o.max*.35}grito('astilla','¡Las astillas se parten al romperse! ¡Cuidado con los trozos!')};
ENEM.cientifico.alMorir=e=>{for(const d of e.bolsa||[])C.dr.push({...d,x:e.x+(Math.random()-.5)*16,y:e.y+(Math.random()-.5)*10})};
GANCHOS.push({
 actualiza(dt){const p=C.pl;if(!p)return;const T2=C.tractor;
  if(T2){T2.t-=dt;const e=T2.e,d=Math.hypot(e.x-p.x,e.y-p.y)||1;if(e.hp<=0||T2.t<=0||d<60)C.tractor=null;else{p.lento=Math.max(p.lento,.2);const v=70*dt;p.x+=(e.x-p.x)/d*v;p.y+=(e.y-p.y)/d*v;C.atrapado=1}}},
 dibujaSuelo(g){if(C.cfg.fondo!=='niebla')return;/* bancos de niebla del suelo (debajo) */},
 dibujaAire(g){const T=C.t,p=C.pl;
  for(const e of C.en){if(e.hp<=0)continue;
   if(e.k==='lente'&&e.st===1){g.globalAlpha=.25+.25*Math.sin(T*20);g.strokeStyle='#ff7ab6';g.lineWidth=.7;g.beginPath();g.moveTo(e.x,e.y);g.lineTo(e.x+Math.cos(e.mira)*400,e.y+Math.sin(e.mira)*400);g.stroke();g.globalAlpha=1}
   if(e.k==='lente'&&e.rayo>0){g.save();g.globalCompositeOperation='lighter';for(const[w,c]of[[6,'#6a2a58'],[3,'#ff7ab6'],[1,'#ffffff']]){g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(e.x,e.y);g.lineTo(e.x+Math.cos(e.mira)*420,e.y+Math.sin(e.mira)*420);g.stroke()}g.restore()}
   if(e.k==='fantasma'&&e.sk==='vacio'){g.globalAlpha=.12+.06*Math.sin(T*3+e.wob);g.fillStyle='#c8d4e0';g.beginPath();g.ellipse(e.x,e.y-4,9,7,0,0,6.283);g.fill();g.globalAlpha=1}}
  if(C.tractor){const e=C.tractor.e;g.save();g.globalAlpha=.35+.15*Math.sin(T*12);g.strokeStyle='#9fd8ff';g.lineWidth=5;g.beginPath();g.moveTo(e.x,e.y+20);g.lineTo(p.x,p.y);g.stroke();g.globalAlpha=.6;g.lineWidth=1;g.stroke();g.restore()}
  /* bancos de niebla que tapan parte de la sala (el hielo en la niebla) */
  if(C.cfg.fondo==='niebla'&&!C.ship){const B=C.bancos||(C.bancos=[0,1,2,3].map(i=>({x:Math.random()*CW,y:60+Math.random()*(CH-120),r:70+Math.random()*50,v:(Math.random()<.5?-1:1)*(6+Math.random()*8)})));
   g.save();for(const b of B){b.x+=b.v/60;if(b.x<-b.r)b.x=CW+b.r;if(b.x>CW+b.r)b.x=-b.r;const gr=g.createRadialGradient(b.x,b.y,0,b.x,b.y,b.r);gr.addColorStop(0,'rgba(200,214,228,.62)');gr.addColorStop(.6,'rgba(190,206,222,.4)');gr.addColorStop(1,'rgba(190,206,222,0)');
    g.fillStyle=gr;g.beginPath();g.ellipse(b.x,b.y,b.r,b.r*.6,0,0,6.283);g.fill()}g.restore();if(C.t>1)grito('niebla','¡Bancos de niebla! Dentro no se ve lo que se esconde.')}}});
/* la nave laboratorio de la expedición: interior de la Armada con mesas de muestras, cristales en cápsulas y cables */
PAL.laboratorio={s:['#3a3e46','#363a42','#32363e'],junta:'#1c1f25',brillo:'#4e545e',rem:'#5e646e',pared:'#22262d',pared2:'#2c3139',tubo:'#3a4a5a',luz:'#bfe8ff',alerta:'#c9a227',acento:'#7ddcf7',caja:['#5a6470','#4a5462','#3e4650'],mancha:'#15171c'};
CUB_EXTRA.laboratorio=(x,p,rnd,sala,pools)=>{
 for(const[X,Y]of sitiosE(rnd,4)){x.fillStyle='#07080a';x.fillRect(X-1,Y-1,42,18);x.fillStyle='#c8ccd4';x.fillRect(X,Y,40,16);x.fillStyle='#9aa0aa';x.fillRect(X,Y+12,40,4);
  for(let k=0;k<3;k++){const cx=X+7+k*13;x.fillStyle='#2a3a48';x.fillRect(cx-3,Y+2,6,9);x.fillStyle=k%2?V1:V5;x.beginPath();x.moveTo(cx,Y+3);x.lineTo(cx+2,Y+6.5);x.lineTo(cx,Y+10);x.lineTo(cx-2,Y+6.5);x.fill();pools.push([cx,Y+6,12,VN,.35])}}
 for(let i=0;i<6;i++){let X=rnd()*W,Y=rnd()*H;x.strokeStyle='#1a1d24';x.lineWidth=1.6;x.beginPath();x.moveTo(X,Y);x.bezierCurveTo(X+40,Y+rnd()*40,X+60,Y-30,X+100+rnd()*60,Y+rnd()*30);x.stroke();x.strokeStyle='#3a4250';x.lineWidth=.5;x.stroke()}
 for(const[X,Y]of[[90,70],[W-90,70],[90,H-70],[W-90,H-70]]){x.fillStyle='#07080a';x.beginPath();x.arc(X,Y,11,0,6.283);x.fill();x.fillStyle='#8ab4c8';x.globalAlpha=.6;x.beginPath();x.arc(X,Y,10,0,6.283);x.fill();x.globalAlpha=1;
  x.fillStyle=V1;x.beginPath();x.moveTo(X,Y-6);x.lineTo(X+4,Y);x.lineTo(X,Y+6);x.lineTo(X-4,Y);x.fill();pools.push([X,Y,30,VN,.4])}};
/* el hielo en la niebla: el planeta de hielo, más pálido, con luces que se mueven dentro de la bruma */
PLA_EXTRA.niebla={rp:['#3a4a5a','#425464','#4a5e6e','#566a7a','#627688'],dib(x,rnd,pools,jefe){
 x.strokeStyle='#a8c4d4';for(let k=0;k<12;k++){let X=rnd()*W,Y=rnd()*H;alfa(x,.4,()=>{x.lineWidth=.5;x.beginPath();x.moveTo(X,Y);for(let s=0;s<6;s++){X+=(rnd()-.5)*40;Y+=(rnd()-.5)*30;x.lineTo(X,Y)}x.stroke()})}
 for(const[X,Y]of sitiosE(rnd,7)){for(let k=0;k<3;k++){const a=X+k*6-6,h=6+rnd()*10;siluetaE(x,[[a-2.6,Y],[a,Y-h],[a+2.6,Y]],k%2?V1:'#a8d0e0','#e8f4fa')}pools.push([X,Y-4,20,VN,.3])}
 for(let i=0;i<6;i++)pools.push([rnd()*W,rnd()*H,40,'#c8e4f0',.25])}};
/* espacio del sector 1: bancos de niebla iónica, más densos que los del Velo de siempre */
ESP_EXTRA[11]={neb:[['#141c26','#1a2432','#202c3e','#28364a'],['#1a1a2c','#20203a','#282848','#303056']],pc:['#4a6a88','#5a7a98','#6a8aa8'],dib(x,rnd,pools){
 for(let i=0;i<7;i++){const X=rnd()*W,Y=rnd()*H,R=40+rnd()*60;const gr=x.createRadialGradient(X,Y,0,X,Y,R);gr.addColorStop(0,'rgba(140,170,200,.18)');gr.addColorStop(1,'rgba(140,170,200,0)');x.fillStyle=gr;x.beginPath();x.arc(X,Y,R,0,6.283);x.fill()}
 for(let i=0;i<10;i++){const X=rnd()*W,Y=rnd()*H;x.fillStyle=rnd()<.5?VN:VV;x.fillRect(X,Y,.8,.8);pools.push([X,Y,10,VN,.35])}}};
SECT_MUS[10]={raiz:40,modo:'dorico',prog:[0,4,3,0],bpm:70,bpmC:110};
Object.assign(MELOS,{mapa11:'4:8 2:8|0:12 .:4|4:4 5:4 7:8|5:12 .:4|4:8 2:8|0:8 1:8|2:4 4:4 2:4 0:4|0:16',
 combate11:'0:2 2:2 4:4 2:2 4:2 7:4|5:2 4:2 2:4 0:8|0:2 2:2 4:2 7:2 9:4 7:4|5:4 4:4 2:8'});
/* los guardianes, los soldados de la expedición y los combates del Velo */
guardianesVel=s=>({astilla:1.4,prismatico:.7,lente:.8,cascaron:s>1?.7:.2,fantasma:s===1?.8:.3,larva:.2});
soldadosExp=s=>({crio:1.4,cientifico:.6,tir:1,escudero:.5});
Object.assign(CAMP_DATOS.velo.combates,{
 mercante:()=>({en:{crio:2,cientifico:.8,tir:1,escudero:.6},titulo:'Abordaje a la nave laboratorio',interior:'laboratorio'}),
 base:()=>({en:{crio:1.6,tir:1.4,escudero:.8,cientifico:.6,bruto:.4},titulo:'Asalto al campamento de la expedición',prisioneros:0}),
 planeta:s=>({en:guardianesVel(s),titulo:['Desembarco en la niebla','Las Salas de Cristal','El Archivo'][s-1]||'Desembarco',geiser:0}),
 pecio:()=>({en:{espina:1,corbeta:.6,caza:1.2},titulo:'Restos entre los cristales'}),
 defensa:()=>({en:{crio:2,tir:1},titulo:'La expedición te aborda'})});
CAMP_DATOS.velo.perseguidor.emboscada=()=>({en:{caza:1.4,corbeta:.7,espina:.6},titulo:'¡La expedición de Venn!',armada:1});

/* =====================================================================================
   Sector 1: Venn en su corbeta (lugarteniente), el Faro (jefe) y las escenas
   ===================================================================================== */
/* venn A (32×36) */
const VENN=f=>[
  ['p',[6,20,10,20,9,32,5,32],VAR2],['p',[16,20,20,20,21,32,17,32],VAR2],...RE(sinEspada(PIR(f)),{'#c8324e':VAR1,'#a8283e':VAR2,'#e6e0d0':VAR1,'#7a5034':VAR3,'#3a2c44':'#22262c'}),
  ['p',[8,4,18,3,20,6,7,6.4],VAR3],['r',9,1.6,9,3,VAR2],['r',12,2,2,1.4,VARO],['r',6,12,3,2,VARO],['r',17,12,3,2,VARO],['e',15.4,7,1.4,1.4,V3],['e',15.4,7,.6,.6,VN,{glow:1}],
  ...DT([['l',6,22,6,30,.5,VARO,.9],['l',15.4,8.4,14,13,.4,VARO,1]])];
/* corbetavenn A (64×60) */
const CORBETAVENN=f=>[
  ...[18,40].flatMap(x=>[['r',x,0,7,6,GM3],['r',x+1,.4,5,2,ENG,{glow:1}]]),['p',[10,6,54,6,60,26,42,52,22,52,4,26],VAR1,{g:'h'}],['p',[32,6,54,6,60,26,42,52,32,52],VAR2,{g:'h'}],
  ['r',24,14,16,7,VAR3],['r',26,15.6,12,2,GLASS],['e',32,54,9,5,'#5a4a20'],['e',32,54,6,3,'#ffd34d',{glow:1}],['r',8,30,48,2,VARO],['p',[46,20,52,22,46,24],'#a83a3a'],
  ...cristalV(14,38,2.6,4),...cristalV(50,38,2.6,4),...DT([['l',10,6,4,26,.5,'#8a96a6',.95],['l',4,26,22,52,.5,'#8a96a6',.8]])];
/* faro A (52×70) */
const FARO=f=>[
  ['e',26,66,22,5,VO],...[0,1,2,3,4].map(i=>['p',[10+i*8,66,13+i*8,52,16+i*8,66],i%2?V1:V4]),['p',[20,62,22,24,30,24,32,62],V1,{g:'t'}],['p',[26,62,26,24,30,24,32,62],V4,{g:'t'}],
  ['e',26,16,16,14,V2],['e',26,16,13,11,V3],['e',26,16,9,8,'#ffffff',{t:.95}],...nucleoV(26,16,4,'#fff0a0'),...DT([['l',14,10,22,4,.6,VB,1],['l',22,26,22,60,.5,VB,.7]])];
/* la lanzadera de los científicos (en el espacio recoge los restos como el científico a pie) */
const LANZADERACI=()=>[['p',[4,2,14,2,16,10,10,16,2,10],VAR1],['p',[9,2,14,2,16,10,10,16],VAR2],['r',6,5,6,3,GLASS],['e',9,14,2,1.4,VFR,{glow:1}]];
REG_VEL.push(()=>{regN('venn');reg1('corbetavenn',Math.ceil(64*ESC_NAVE),Math.ceil(60*ESC_NAVE),SCN(CORBETAVENN(0),ESC_NAVE));regB('faro',52,70,FARO);
 reg1('lanzaderaCi',Math.ceil(18*ESC_NAVE),Math.ceil(18*ESC_NAVE),SCN(LANZADERACI(),ESC_NAVE))});
Object.assign(JEFE_ICONO,{faro:()=>raster(34,44,SC(FARO(0),.6)),corbetavenn:()=>raster(40,38,SC(CORBETAVENN(0),.6))});
Object.assign(RETR,{venn:()=>raster(32,30,SOB(BUSTO({piel:'#e0b49a',pelo:'#8a8a90',barba:0,ropa:VAR1,ropa2:VAR2,cuello:VARO,som:'gorra',somC:VAR3,somC2:VARO}))),
 faro:()=>raster(32,30,T(SC(FARO(0),.5),3,-1)),cristales:()=>raster(32,30,[['p',[16,2,26,15,16,28,6,15],V1,{g:'c'}],['p',[16,2,16,28,6,15],V2,{g:'c'}],['p',[16,2,21,12,16,16,11,12],V3,{g:'c'}],['e',16,15,2.4,2.4,VN,{glow:1}]])});
Object.assign(NOMBRE,{venn:'El capitán Daro Venn',faro:'El Faro',cristales:'Los cristales del Velo'});
Object.assign(ENEM,{
 corbetavenn:{k:'corbetavenn',vida:520,vel:26,dano:6,xp:20,ia:'jefe_corbetavenn',r:40,jefe:1,lug:1,nave:1,n:'LA CORBETA DEL CAPITÁN VENN'},
 lanzaderaCi:{k:'lanzaderaCi',vida:12,vel:60,dano:0,xp:1,ia:'cientifico',r:12,nave:1,d:'Una lanzadera de la expedición: recoge los restos y huye.'},
 faro:{k:'faro',vida:700,vel:0,dano:7,xp:30,ia:'jefe_faro',r:26,jefe:1,fija:1,n:'EL FARO'}});
Object.assign(IA_NUEVAS,{
 /* la corbeta de Venn: rayo tractor, rocas lanzadas contra ti y lanzaderas que recogen los restos */
 jefe_corbetavenn(e,dt,tg,dT,ang,vel){const p=C.pl,fu=e.hp<e.max*.5;ang=0;vel=0;e.x=CW/2+Math.sin(e.t*.35)*180;e.y=90+Math.sin(e.t*.6)*8;e.mira=Math.PI/2;
  e.tr=(e.tr??1.5)-dt;if(e.tr<=0&&!C.tractor){e.tr=fu?5.5:7;C.tractor={e,t:2};sfx('tractor',e.x);grito('tractorVenn','¡El rayo tractor de Venn nos arrastra! ¡Tira en dirección contraria!')}
  e.ro=(e.ro??3)-dt;if(e.ro<=0){e.ro=fu?3:4.5;const r=C.rocks.length?C.rocks[Math.random()*C.rocks.length|0]:null;if(r){const a=Math.atan2(p.y-r.y,p.x-r.x);r.vx=Math.cos(a)*150;r.vy=Math.sin(a)*150;r.lanzada=1.4;grito('rocas','¡Nos lanza rocas con el rayo! ¡Esquívalas!')}}
  e.la=(e.la??4)-dt;if(e.la<=0){e.la=7;const o=spawnEn('lanzaderaCi',e.x+(Math.random()<.5?-50:50),e.y+30);o.hp=o.max=o.max*1.5}
  if(e.cd<=0){for(let i=-1;i<=1;i++)disparoEn(e.x+i*20,e.y+40,p.x,p.y,e.dano*.5,'#9fd8ff',160,i*.12);e.cd=fu?1.6:2.4}return[ang,vel]},
 /* el Faro: su haz gira; dentro del haz te hace daño y los guardianes te ven. Solo se le hiere con el haz de espaldas */
 jefe_faro(e,dt,tg,dT,ang,vel){const p=C.pl,fu=e.hp<e.max*.5;e.x=CW/2;e.y=120;e.haz=(e.haz??Math.PI/2)+dt*(fu?.85:.6);
  const ap=Math.atan2(p.y-e.y,p.x-e.x),dif=Math.abs(((ap-e.haz)%6.283+9.425)%6.283-3.1416);e.dentro=dif<.28&&dT<520;e.espaldas=dif>Math.PI/2;e.mulDano=e.espaldas?1.4:0;
  if(e.dentro){e.tk=(e.tk||0)-dt;if(e.tk<=0){e.tk=.45;herirJugador(e.dano*.6,p.x,p.y)}for(const o of C.en)if(o!==e&&!o.E.jefe&&o.hp>0){o.visto=1.5}grito('haz','¡Sal del haz del Faro! ¡Hiérelo en la base cuando mire a otro lado!')}
  for(const o of C.en)if(o.visto>0){o.visto-=dt;o.sp=o.E.vel*1.6}else if(o!==e&&o.E&&!o.E.jefe)o.sp=o.E.vel;
  e.gu=(e.gu??3)-dt;if(e.gu<=0){e.gu=fu?5:7;for(let i=0;i<2;i++)spawnEn(i?'astilla':'lente',e.x+(i?90:-90),e.y+40)}
  if(e.cd<=0){for(let i=0;i<8;i++)disparoEn(e.x,e.y+10,e.x+Math.cos(i/8*6.28+e.t),e.y+10+Math.sin(i/8*6.28+e.t),e.dano*.4,'#fff0a0',90);e.cd=fu?2:3}return[0,0]}});
GANCHOS.push({
 /* rocas lanzadas por el rayo tractor: dañan al chocar */
 actualiza(dt){const p=C.pl;if(!p)return;for(const r of C.rocks)if(r.lanzada>0){r.lanzada-=dt;if(Math.hypot(r.x-p.x,r.y-p.y)<r.r.width/2+radioJugador()*.6&&!r.golpeo){r.golpeo=1;herirJugador(6,r.x,r.y)}if(r.lanzada<=0){r.vx*=.06;r.vy*=.06;r.golpeo=0}}},
 /* la penumbra del Faro y su haz */
 dibujaAire(g){const e=C.en.find(o=>o.k==='faro'&&o.hp>0);if(!e)return;const modo=g.globalCompositeOperation;g.save();g.globalCompositeOperation='source-over';
  g.fillStyle='rgba(6,10,20,.55)';g.fillRect(-20,-20,CW+40,CH+40);g.globalCompositeOperation='lighter';const L=560;
  const gr=g.createRadialGradient(e.x,e.y,10,e.x,e.y,L);gr.addColorStop(0,'rgba(255,240,180,.5)');gr.addColorStop(1,'rgba(255,240,180,0)');g.fillStyle=gr;g.beginPath();g.moveTo(e.x,e.y);g.arc(e.x,e.y,L,e.haz-.28,e.haz+.28);g.closePath();g.fill();
  const p=C.pl,gp=g.createRadialGradient(p.x,p.y,0,p.x,p.y,60);gp.addColorStop(0,'rgba(120,140,170,.35)');gp.addColorStop(1,'rgba(120,140,170,0)');g.fillStyle=gp;g.beginPath();g.arc(p.x,p.y,60,0,6.283);g.fill();
  g.globalCompositeOperation='source-over';const sf=spr.faro[0];g.globalAlpha=.75;g.drawImage(sf,e.x-sf.width/2|0,e.y-sf.height/2|0);g.globalAlpha=1;g.globalCompositeOperation='lighter';
  if(e.espaldas){g.globalAlpha=.5+.3*Math.sin(C.t*8);g.strokeStyle='#7dffb0';g.lineWidth=1.2;g.beginPath();g.ellipse(e.x,e.y+30,26,10,0,0,6.283);g.stroke()}
  g.restore();g.globalCompositeOperation=modo}});
/* ---------- el sector 1 del Velo, con su lugarteniente y su jefe ---------- */
Object.assign(CAMP_DATOS.velo.sectores[0],{jefe:'faro',
 elite:()=>({modo:'B',fondo:'nebulosa',oleadas:1,dur:999,en:{caza:1,espina:.6},jefe:'corbetavenn',botin:'chatarra',titulo:'La corbeta del capitán Venn',rocas:4,armada:1}),
 combJefe:()=>({modo:'C',fondo:'niebla',oleadas:1,dur:999,en:{astilla:1},jefe:'faro',botin:'mineral',titulo:'El Faro',geiser:0})});
/* al zarpar, los cristales comentan los fragmentos que ya lleva la carta */
const NOM_FRAG={eco:'el Eco de los leviatanes',zumbido:'el Zumbido del Enjambre'};
delete ESCENAS.vel_inicio;
Object.defineProperty(ESCENAS,'vel_inicio',{enumerable:true,configurable:true,get:()=>[
 {q:'voz',t:'Al cruzar la Frontera, una de las luces de la carta se volvió reflejo. Apunta al corazón del Velo, donde los cristales hablan.'},
 {q:'cristales',t:'Llega la llave rota. La conocemos. La hemos visto antes, en otras manos.'},
 ...(LEG.fragmentos||[]).filter(f=>NOM_FRAG[f]).map(f=>({q:'cristales',t:'Trae '+NOM_FRAG[f]+'. Una luz más. Pesa, ¿verdad?'})),
 {q:'cap',t:'Entonces que nos examinen. Y rápido: la Armada también ha visto la luz.'}]});
Object.assign(ESCENAS,{
 vel_lug1:[{q:'venn',t:'Capitán Daro Venn, de la expedición del almirante Hask. Esa carta es propiedad de la Armada por orden de arriba.'},
  {q:'cap',t:'¿De arriba de dónde?'},{q:'venn',t:'De donde usted no llega. Rayo tractor, alférez. Y recojan los restos: todo cristal es una muestra.'}],
 vel_jefe1:[{q:'voz',t:'En el centro de la niebla, una lente del tamaño de una torre gira despacio. Su haz barre el hielo.'},
  {q:'cristales',t:'El Faro guía y vigila. Si te ve, te juzga. Acércate por la sombra.'},{q:'cap',t:'Sombra. Entendido.'}],
 vel_vence1:[{q:'voz',t:'El Faro se apaga y la niebla se abre. Detrás brillan salas talladas en cristal vivo.'},
  {q:'cristales',t:'Has llegado lejos para ser tan joven en la carta. Las Salas te esperan.'}],
 vel_final:[{q:'voz',t:'El Faro se apaga y la niebla se abre. Detrás brillan salas talladas en cristal vivo.'},
  {q:'voz',t:'Fin provisional: el corazón del Velo sigue en el sector 2, que todavía está en construcción.'}]});

/* =====================================================================================
   Sector 2: las Salas de Cristal. Ecos, el Espejo, el Coro y las armas de cristal
   ===================================================================================== */
/* coro A (26×40) */
const CORO=f=>[
  ['e',13,38,11,2.6,VO],...cristalV(13,20,9,18,V1,V2),['e',13,20,3+f,5+f*2,VB,{glow:1}],...cristalV(5,32,3,6,V5,V4),...cristalV(21,32,3,6,V5,V4)];
Object.assign(ICON,{
 pris:[30,16,[['p',[3,9,7,9,8,14,4,14],'#3e2c22'],['r',4,6,14,4,GM2],['p',[18,4,27,8,18,12],V1],['p',[18,4,22,8,18,12],V3],...nucleoV(21,8,1)]],
 esqu:[28,20,[['p',[4,12,8,12,9,18,5,18],'#3e2c22'],['r',5,8,14,4,GM2],['l',16,3,16,17,1.2,GM3],...[-2,0,2].map(d=>['p',[18,9+d,26,9+d*1.6,18,10.4+d],V3])]],
 espj:[22,22,[['e',11,11,9,9,'#8c6c44'],['e',11,11,7.6,7.6,V3],['e',9,9,3,2,'#ffffff',{t:.95}],...DT([['l',6,14,14,6,.5,'#ffffff',.9]])]]});
/* el capitán de la partida hecho eco (sombra) o espejo (cristal): un sprite por capitán, que se registra la primera vez */
const spEco=id=>{const k='eco_'+id;if(!spr[k])reg(k,CW2,CH2,f=>SOB(aEco(capArte2(id,f))));return k};
const spEspejo=id=>{const k='espejo_'+id;if(!spr[k])reg(k,CW2,CH2,f=>aCristal(capArte2(id,f)));return k};
const espejoDe=spEspejo;
REG_VEL.push(()=>{reg1('coro',26,40,CORO(0));reg1('coroL',26,40,CORO(1));
 /* dibujos por defecto (con el pirata) hasta que el eco o el Espejo toman la forma del capitán */
 reg('eco',CW2,CH2,f=>SOB(aEco(ENE_PIR(f))));reg('espejo',CW2,CH2,f=>aCristal(ENE_PIR(f)))});
Object.assign(JEFE_ICONO,{coro:()=>raster(30,40,SC(CORO(1),.9))});
Object.assign(RETR,{coro:()=>raster(32,30,T(SC(CORO(1),.7),7,-1))});
Object.assign(NOMBRE,{coro:'El Coro',espejo:'El Espejo'});
Object.assign(ENEM,{
 eco:{k:'eco',vida:14,vel:0,dano:3,xp:2,ia:'eco',r:11,trans:.55,d:'La sombra de un portador anterior: repite tus movimientos con retraso y dispara tu arma.'},
 espejo:{k:'espejo',vida:520,vel:60,dano:6,xp:20,ia:'jefe_espejo',r:14,jefe:1,lug:1,n:'EL ESPEJO'},
 coro:{k:'coro',vida:900,vel:0,dano:6,xp:30,ia:'jefe_coro',r:16,jefe:1,fija:1,n:'EL CORO'},
 cantor:{k:'cantor',vida:40,vel:0,dano:0,xp:2,ia:'quieto',r:12,fija:1,d:'Uno de los tres cristales del Coro: rómpelos en el orden de su canto.'}});
/* el rastro del capitán: los ecos lo repiten con 1,2 s de retraso */
function rastroEn(t){const R=C.rastro||[];for(let i=R.length-1;i>=0;i--)if(R[i].t<=t)return R[i];return R[0]||{x:C.pl.x,y:C.pl.y}}
const colArma=()=>{const a=P&&P.cap.armas[0];return(a&&ARMAS[a.id]&&ARMAS[a.id].col)||'#ff4d6d'};
Object.assign(IA_NUEVAS,{
 eco(e,dt){if(!e.ini){e.ini=1;e.sk=spEco(P.cap.id);e.ox=(Math.random()-.5)*30;e.oy=(Math.random()-.5)*20;grito('eco','¡Ecos! ¡Repiten lo que haces un poco después: no vuelvas por donde has venido!')}
  /* no hace daño por contacto: solo dispara (va por donde ya has pasado) */e.hitcd=1;
  const q=rastroEn(C.t-1.2);const nx=q.x+e.ox,ny=q.y+e.oy;e.face=nx>e.x?1:nx<e.x?-1:e.face;e.x=nx;e.y=ny;
  if(e.cd<=0){e.cd=1.5;disparoEn(e.x,e.y-6,C.pl.x,C.pl.y,e.dano,colArma(),150)}return[0,0]},
 /* el Espejo: tu capitán en cristal, con tu arma y tu embestida; a media vida se divide en dos reflejos y solo uno es el bueno */
 jefe_espejo(e,dt,tg,dT,ang,vel){const p=C.pl;if(!e.ini){e.ini=1;e.sk=spEspejo(P.cap.id);e.arma=P.cap.armas[0]&&P.cap.armas[0].id;grito('espejo','¡Es tu reflejo! ¡Usa tu arma y tu embestida!')}
  if(e.falso){if(!e.real||e.real.hp<=0){e.hp=0;e.sucked=1}e.mulDano=0}
  const r=embestida(e,dt,ang,vel,{dur:.4,vel:300,r:20,k:1.3,rec:.5});if(r)return r;
  if(!e.falso&&!e.dividido&&e.hp<e.max*.5){e.dividido=1;const o=spawnEn('espejo',e.x+40,e.y);o.falso=1;o.real=e;o.ini=1;o.sk=e.sk;o.arma=e.arma;o.hp=o.max=e.hp;C.jefeFalso=o;sfx('invisible',e.x);banner('EL ESPEJO SE DIVIDE: SOLO UNO ES EL BUENO',1.8);grito('espejoDiv','¡Se ha dividido! ¡Solo uno de los dos recibe daño!')}
  e.carga=(e.carga??2.5)-dt;if(e.carga<=0&&dT<200){empiezaEmbestida(e,ang,.5);e.carga=3;return[ang,0]}
  if(e.cd<=0&&dT<260){const A=ARMAS[e.arma]||{};e.cd=Math.max(.5,(A.cd||.6)*1.6);e.dispara=(e.dispara||0)+1;disparoEn(e.x+e.face*8,e.y-4,p.x,p.y,e.dano*.6,A.col||'#ff4d6d',170)}
  return[ang+Math.sin(C.t*2+e.wob)*.4,dT<90?-vel*.5:vel*.7]},
 /* el Coro: tres cristales cantan una secuencia; rotos en ese orden, el Coro se resquebraja; fuera de orden, se curan */
 jefe_coro(e,dt,tg,dT,ang,vel){const p=C.pl;e.x=CW/2;e.y=CH/2-40;
  if(!e.can||!e.can.some(c=>c.hp>0)&&!e.seq){coroCiclo(e)}
  e.mulDano=0;e.canta=(e.canta??0)+dt;if(e.canta>9){e.canta=0;e.mostrar=0}
  if(e.cd<=0){for(let i=0;i<10;i++)disparoEn(e.x,e.y,e.x+Math.cos(i/10*6.28+e.t),e.y+Math.sin(i/10*6.28+e.t),e.dano*.5,'#a8e0f4',95);e.cd=e.hp<e.max*.5?2.2:3}
  if(e.t%7<dt)spawnEn('astilla',e.x+(Math.random()<.5?-120:120),e.y+60);
  return[0,0]}});
const CANT_POS=[[-150,40],[0,-70],[150,40]];
function coroCiclo(e){e.seq=[0,1,2].sort(()=>Math.random()-.5);e.sig=0;e.canta=0;e.can=CANT_POS.map(([dx,dy],i)=>{const c=spawnEn('cantor',e.x+dx,e.y+dy);c.idx=i;c.sk='coro';c.coro=e;return c});grito('coro','¡El Coro canta! ¡Rompe los cristales en el orden de su canto!')}
GANCHOS.push({
 actualiza(dt){if(!C.pl)return;(C.rastro||(C.rastro=[])).push({t:C.t,x:C.pl.x,y:C.pl.y});if(C.rastro.length>240)C.rastro.shift();
  for(const e of C.en)if(e.congelado>0){e.congelado-=dt;e.x-=e.vx*dt;e.y-=e.vy*dt;e.cd=Math.max(e.cd,.2)}},
 baja(e){if(e.k!=='cantor'||!e.coro)return;const J=e.coro;if(J.hp<=0)return;
  if(e.idx===J.seq[J.sig]){J.sig++;J.seguidos=0;sfx('nota',e.x,{tono:Math.pow(2,[0,4,7][Math.min(2,J.sig-1)]/12)});if(J.sig>=3){J.seq=null;J.hp=Math.max(0,J.hp-J.max*.34);boom(J.x,J.y,30);sfx('explosion');banner('EL CORO SE RESQUEBRAJA',1.6);J.can=[]}}
  else{J.mal=(J.mal||0)+1;J.sig=0;banner('FUERA DE ORDEN: EL CORO SE CURA',1.8);grito('coroMal','¡Ese no tocaba! ¡Los cristales se han curado!');J.seguidos=(J.seguidos||0)+1;
   const vivos=J.can.filter(c=>c.hp>0&&c!==e).map(c=>c.idx);for(const c of J.can)if(c.hp>0)c.hp=c.max;
   for(const i of[0,1,2].filter(i=>!vivos.includes(i))){const[dx,dy]=CANT_POS[i],c=spawnEn('cantor',J.x+dx,J.y+dy);c.idx=i;c.sk='coro';c.coro=J;J.can.push(c)}J.canta=0}},
 dibujaSuelo(g){const J=C.en.find(o=>o.k==='coro');if(!J||!J.seq)return;const k=Math.floor(J.canta/.8);
  /* tras tres fallos seguidos, el cristal que toca brilla sin parar (ayuda) */
  for(const c of C.en)if(c.k==='cantor'&&c.hp>0){const lit=k<3&&J.seq[k]===c.idx||(J.seguidos>=3&&J.seq[J.sig]===c.idx);g.strokeStyle=lit?'#ffffff':VO;g.globalAlpha=lit?1:.5;g.lineWidth=lit?2:1;g.beginPath();g.ellipse(c.x,c.y+16,16,7,0,0,6.283);g.stroke();
   if(lit){g.globalAlpha=.3;g.fillStyle=['#ff7ab6','#7ddcf7','#ffd34d'][c.idx];g.fill();c.sk='coroL'}else c.sk='coro';g.globalAlpha=1}}});

/* ---------- armas de cristal ---------- */
ETIQ.cristal={n:'Cristal',col:'#9ad8ff'};
Object.assign(ARMAS,{
 lanzaprisma:{n:'Lanza de prisma',d:'Un rayo que, al tocar al primer enemigo, se divide en tres.',dano:6,cd:.95,alc:220,col:'#7ddcf7',tipo:'prisma',precio:85,icono:'pris',et:['cristal','energia'],camp:'velo'},
 lanzaesq:{n:'Lanzaesquirlas',d:'Un abanico de esquirlas que se clavan y estallan en fragmentos un segundo después.',dano:2.4,cd:.85,alc:190,vel:330,col:'#a8e0f4',tipo:'esquirlas',n2:5,precio:80,icono:'esqu',et:['cristal','balistica'],camp:'velo'},
 espejorb:{n:'Espejo orbital',d:'Un espejo gira a tu alrededor y devuelve las balas enemigas que toca.',dano:3,cd:.5,alc:34,col:'#e8fbff',tipo:'espejo',precio:75,icono:'espj',et:['cristal'],camp:'velo'}});
Object.assign(RAMAS_ARMA,{
 lanzaprisma:[{id:'espectro',n:'Espectro completo',d:'El rayo se divide en siete en vez de en tres.',mod:A=>{A.parte=7}},
  {id:'foco',n:'Haz concentrado',d:'No se divide: todo el rayo va a un solo enemigo y le hace más del doble de daño.',mod:A=>{A.parte=0;A.dano*=2.1}}],
 lanzaesq:[{id:'lluvia',n:'Lluvia de esquirlas',d:'Tres esquirlas más en cada disparo.',mod:A=>{A.n2+=3}},
  {id:'honda',n:'Esquirla honda',d:'Solo tres, pero se clavan más: estallan el doble de fuerte y más ancho.',mod:A=>{A.n2=3;A.dano*=1.45;A.estalla=2.5;A.radio=1.5}}],
 espejorb:[{id:'corro',n:'Corro de espejos',d:'Dos espejos más giran contigo.',mod:A=>{A.orbes=2}},
  {id:'lente',n:'Lente ustoria',d:'Cada espejo concentra la luz y quema al enemigo más cercano.',mod:A=>{A.lente=1}}]});
Object.assign(EVOS,{
 lanzaprisma:{obj:'mira',n:'Arcoíris del Velo',d:'Dispara a la vez un segundo rayo a otro enemigo.',mod:A=>{A.dano*=1.1;A.doble=1}},
 lanzaesq:{obj:'polvora',n:'Vidriera rota',d:'Cada esquirla que estalla lanza cuatro más pequeñas.',mod:A=>{A.dano*=1.15;A.vidriera=1}},
 espejorb:{obj:'espejo',n:'Sala de espejos',d:'Un espejo más, y cada bala que devuelven vuelve multiplicada por tres.',mod:A=>{A.dano*=1.8;A.orbes=(A.orbes||0)+1;A.triple=1}}});
/* golpe de cristal: cuenta para la sinergia (cada quinto golpe congela) */
function cuentaCr3(e){if(C.sin.some(q=>q.id==='cr3')){C.cr3n=(C.cr3n||0)+1;if(C.cr3n%5===0&&!e.E.jefe&&e.hp>0){e.congelado=.6;C.congelados=(C.congelados||0)+1}}}
function golpeCristal(e,d,col){golpe(e,d,col);cuentaCr3(e)}
ARMA_TIPOS.prisma=(A,w,p,cs,cad,dmg,alc)=>{const tg=near(p.x,p.y,C.en,alc+10);if(!tg||w.cd>0)return;w.cd=A.cd/cad;p.face=tg.x>p.x?1:-1;
 const lanza=t0=>{golpeCristal(t0,dmg,A.col);const R=[[[p.x+p.face*8,p.y-4],[t0.x,t0.y]]],n=A.parte??3,otros=C.en.filter(o=>o!==t0&&o.hp>0&&!o.bajo).sort((a,b)=>Math.hypot(a.x-t0.x,a.y-t0.y)-Math.hypot(b.x-t0.x,b.y-t0.y)).slice(0,n);
  for(const o of otros)if(Math.hypot(o.x-t0.x,o.y-t0.y)<130){golpeCristal(o,dmg*.5,A.col);R.push([[t0.x,t0.y],[o.x,o.y]]);C.prismaSplit=(C.prismaSplit||0)+1}
  (C.rayosV||(C.rayosV=[])).push({R,t:.15,ancho:n?1:1.9,color:n>3||A.doble})};
 lanza(tg);if(A.doble){const o=near(p.x,p.y,C.en,alc+10,q=>q!==tg&&q.hp>0)||(tg.hp>0?tg:null);if(o){lanza(o);C.dobleRayo=(C.dobleRayo||0)+1}}sfx('prisma',p.x,evo(w))};
ARMA_TIPOS.esquirlas=(A,w,p,cs,cad,dmg,alc,pb)=>{const tg=near(p.x,p.y,C.en,alc+10);if(!tg||w.cd>0)return;w.cd=A.cd/cad;p.face=tg.x>p.x?1:-1;const ox=p.x+p.face*8,oy=p.y-4;
 for(let i=0;i<A.n2;i++){disparo(ox,oy,tg.x,tg.y,{vel:A.vel,col:A.col,dmg,sp:(i-(A.n2-1)/2)*.13,life:alc/A.vel,perf:1+pb});const b=C.bl[C.bl.length-1];b.cristal=1;b.alGolpe=(e,b)=>{(C.esqs||(C.esqs=[])).push({e,t:1,dmg:b.dmg*.8*(A.estalla||1),r:20*(A.radio||1),vid:A.vidriera});cuentaCr3(e)}}sfx('esquirlas',ox,evo(w))};
ARMA_TIPOS.espejo=()=>{};
GANCHOS.push({
 actualiza(dt){const p=C.pl;if(!p)return;
  for(const r of C.rayosV||[])r.t-=dt;if(C.rayosV)C.rayosV=C.rayosV.filter(r=>r.t>0);
  for(const s of C.esqs||[]){s.t-=dt;if(s.t<=0){const x=s.e.x,y=s.e.y;explosion(x,y,s.r*areaMul(),s.dmg);C.esqBoom=(C.esqBoom||0)+1;
    /* Vidriera rota: los trozos ya no se clavan ni vuelven a estallar */
    if(s.vid)for(let i=0;i<4;i++){const a=i*1.571+s.e.x*.1;C.bl.push({x:x+Math.cos(a)*(s.e.E.r+4),y:y+Math.sin(a)*(s.e.E.r+4),vx:Math.cos(a)*300,vy:Math.sin(a)*300,col:'#e8fbff',life:.45,dmg:s.dmg*.6,area:0,perf:2,hit:[s.e],cristal:1})}for(let i=0;i<6;i++){const a=i*1.05;C.fx.push({x,y,vx:Math.cos(a)*80,vy:Math.sin(a)*80,life:.25,col:'#a8e0f4'})}}}if(C.esqs)C.esqs=C.esqs.filter(s=>s.t>0);
  /* el espejo orbital: devuelve las balas enemigas que toca y golpea a lo que roza */
  if(!C.ship&&p.armas&&!C.cfg.sinArmas){const w=p.armas.find(q=>ARMAS[q.a.id].tipo==='espejo'),A=w&&armaStat(w.a),n=w?(w.a.t>=3?2:1)+(A.orbes||0):0;C.espejosOrb=[];
   for(let i=0;i<n;i++){const a=C.t*3+i*6.283/n,x=p.x+Math.cos(a)*A.alc,y=p.y-4+Math.sin(a)*A.alc*.8;C.espejosOrb.push([x,y,A.lente]);
    for(const b of C.eb)if(b.life>0&&Math.hypot(b.x-x,b.y-y)<9){b.life=0;C.espejoRefl=(C.espejoRefl||0)+1;
     for(const g of A.triple?[-.3,0,.3]:[0]){const c=Math.cos(g),s=Math.sin(g);C.bl.push({x:b.x,y:b.y,vx:-(b.vx*c-b.vy*s)*1.4,vy:-(b.vx*s+b.vy*c)*1.4,col:'#e8fbff',life:1.2,dmg:Math.max(2,b.dmg*1.5)*C.cs.dano,perf:1,hit:[],cristal:1})}}
    for(const e of C.en)if(e.hp>0&&!e.bajo&&(e.oce||0)<=C.t&&Math.hypot(e.x-x,e.y-y)<e.E.r+6){e.oce=C.t+A.cd;golpeCristal(e,A.dano*C.cs.dano,'#e8fbff')}
    /* Lente ustoria: cada espejo, a su tiempo, lanza un hilo de luz */
    if(A.lente){const T=w.lente||(w.lente=[]);T[i]=(T[i]??.3+i*.35)-dt;if(T[i]<=0){const e=near(x,y,C.en,150);if(e){T[i]=.75;golpeCristal(e,A.dano*1.1*C.cs.dano,'#ffe9a8');(C.rayosV||(C.rayosV=[])).push({R:[[[x,y],[e.x,e.y]]],t:.15,ancho:.7,sol:1});C.lentes=(C.lentes||0)+1;sfx('haz',x)}else T[i]=.15}}}}
  /* sinergia Cristal 2: los proyectiles de cristal rebotan una vez en las paredes */
  if(C.sin&&C.sin.some(q=>q.id==='cr2'))for(const b of C.bl)if(b.cristal&&!b.rebotado){if(b.x<12||b.x>CW-12){b.vx=-b.vx;b.rebotado=1;b.life=Math.max(b.life,.5);C.rebotes=(C.rebotes||0)+1}else if(b.y<12||b.y>CH-12){b.vy=-b.vy;b.rebotado=1;b.life=Math.max(b.life,.5);C.rebotes=(C.rebotes||0)+1}}},
 dibujaAire(g){for(const r of C.rayosV||[]){g.save();g.globalCompositeOperation='lighter';g.globalAlpha=r.t/.15;const an=r.ancho||1;for(const[w,c]of r.sol?[[3,'#8a6a20'],[1.6,'#ffd86a'],[.6,'#ffffff']]:[[3,'#2a6a88'],[1.6,'#7ddcf7'],[.6,'#ffffff']]){g.strokeStyle=c;g.lineWidth=w*an;g.beginPath();for(const[[a,b2],[c2,d]]of r.color?r.R.slice(0,1):r.R){g.moveTo(a,b2);g.lineTo(c2,d)}g.stroke()}
   /* con el espectro completo o el arcoíris, cada rayo partido sale de un color */
   if(r.color)for(const[i,[[a,b2],[c2,d]]]of r.R.slice(1).entries()){g.strokeStyle=['#ff3a50','#ff8a1a','#ffd21a','#2aff6a','#1aa0ff','#5a4aff','#c04aff'][i%7];for(const[w,al]of[[3.4,.4],[1.6,1]]){g.globalAlpha=al*r.t/.15;g.lineWidth=w;g.beginPath();g.moveTo(a,b2);g.lineTo(c2,d);g.stroke()}}g.restore()}
  /* espejos: óvalo con marco de metal y un reflejo que lo cruza. El de la lente, de latón y con la luz dentro */
  g.save();g.globalCompositeOperation='source-over';for(const[x,y,le]of C.espejosOrb||[]){const F=(cx,rx,ry,c)=>{g.fillStyle=c;g.beginPath();g.ellipse(x+cx,y,rx,ry,0,0,6.283);g.fill()};F(0,5,6.4,OUT);F(0,4.2,5.6,le?'#b8862e':'#7a8ca8');F(0,3.1,4.5,le?'#ffe9a8':'#bfe8fa');
   const k=((C.t*.9+x*.01)%1)*8-4;g.strokeStyle='#ffffff';g.lineWidth=1;g.beginPath();g.moveTo(x+Math.max(-2,Math.min(2,k)),y-3);g.lineTo(x+Math.max(-2,Math.min(2,k-1.6)),y+3);g.stroke();if(le){g.fillStyle='#ffffff';g.fillRect(x-1,y-1,2,2)}}g.restore();
  for(const s of C.esqs||[])if(s.e.hp>0){g.fillStyle='#e8fbff';g.fillRect(s.e.x-1+Math.sin(s.t*30)*2,s.e.y-6,2,2)}
  for(const e of C.en)if(e.congelado>0){g.strokeStyle='#e8fbff';g.globalAlpha=.7;g.lineWidth=1;g.beginPath();g.ellipse(e.x,e.y,e.E.r+3,e.E.r*.8+3,0,0,6.283);g.stroke();g.globalAlpha=1}}});
/* las balas de las armas de cristal pueden traer su propio efecto al golpear (combate.js: b.alGolpe) */
SINERGIAS.push({et:'cristal',n:2,id:'cr2',d:'Los proyectiles de cristal rebotan una vez en las paredes'},{et:'cristal',n:3,id:'cr3',d:'Cada quinto golpe de cristal congela un momento al enemigo'});
/* en la campaña, las pruebas superadas pueden dar un arma de cristal; y siempre hay una en las tiendas */
CAMP_DATOS.velo.stock=s=>{const ks=Object.keys(ARMAS).filter(k=>(ARMAS[k].et||[]).includes('cristal')&&!s.some(it=>it.id===k));if(ks.length)s.push({k:'arma',id:pick(ks),t:1})};
const pruebaSuperada0=pruebaSuperada;
pruebaSuperada=function(tipo){const t=pruebaSuperada0(tipo);if(Math.random()<.3&&P.cap.armas.length<capArmas(P)){const ks=Object.keys(ARMAS).filter(k=>(ARMAS[k].et||[]).includes('cristal'));const id=pick(ks);P.cap.armas.push({id,t:1});return t+' Los cristales te regalan un arma: '+ARMAS[id].n+'.'}return t};

/* la sala de cristal: suelo pulido, columnas que reflejan y vetas de luz */
PLA_EXTRA.cristal={rp:['#283a52','#2e425c','#344a66','#3a5270','#425c7c'],dib(x,rnd,pools,jefe){
 for(let i=0;i<W;i+=40){x.strokeStyle='#4a6a8a';x.globalAlpha=.25;x.lineWidth=.6;x.beginPath();x.moveTo(i,0);x.lineTo(i-120,H);x.stroke();x.globalAlpha=1}
 for(let i=0;i<10;i++){let X=rnd()*W,Y=rnd()*H;x.strokeStyle='#7ddcf7';x.globalAlpha=.35;x.lineWidth=.8;x.beginPath();x.moveTo(X,Y);for(let k=0;k<5;k++){X+=(rnd()-.5)*60;Y+=(rnd()-.5)*40;x.lineTo(X,Y)}x.stroke();x.globalAlpha=1}
 for(const[X,Y]of sitiosE(rnd,6)){const h=26+rnd()*20;x.fillStyle='#07080a';x.beginPath();x.moveTo(X-7,Y);x.lineTo(X,Y-h);x.lineTo(X+7,Y);x.lineTo(X,Y+5);x.fill();x.fillStyle=V1;x.beginPath();x.moveTo(X-6,Y);x.lineTo(X,Y-h+1);x.lineTo(X+6,Y);x.lineTo(X,Y+4);x.fill();
  x.fillStyle=V3;x.beginPath();x.moveTo(X-6,Y);x.lineTo(X,Y-h+1);x.lineTo(X,Y+4);x.fill();x.fillStyle='#e8fbff';x.fillRect(X-1,Y-h+6,1,h*.5);pools.push([X,Y-h/2,30,VN,.35])}}};
/* espacio del sector 2: un campo de cristales flotantes que reflejan las estrellas */
ESP_EXTRA[12]={neb:[['#121a2a','#162036','#1a2842','#1e304e'],['#1a1430','#20183c','#281e48','#302454']],pc:['#3a5270','#4a6488','#5a76a0'],dib(x,rnd,pools){
 for(let i=0;i<22;i++){const X=rnd()*W,Y=rnd()*H,s=3+rnd()*10,a=rnd()*3;x.save();x.translate(X,Y);x.rotate(a);x.fillStyle='#16243a';x.beginPath();x.moveTo(0,-s);x.lineTo(s*.5,0);x.lineTo(0,s);x.lineTo(-s*.5,0);x.fill();
  x.fillStyle='#2a4a6a';x.beginPath();x.moveTo(0,-s);x.lineTo(-s*.5,0);x.lineTo(0,s);x.fill();x.restore();if(rnd()<.4){x.fillStyle='#e8fbff';x.fillRect(X,Y-s*.5,.8,.8);pools.push([X,Y,8,VN,.3])}}}};
SECT_MUS[11]={raiz:43,modo:'eolico',prog:[0,5,3,4],bpm:76,bpmC:116};
Object.assign(MELOS,{mapa12:'7:4 4:4 2:8|0:12 .:4|5:4 4:4 2:8|4:12 .:4|7:4 9:4 7:8|5:8 4:8|2:4 4:4 2:4 1:4|0:16',
 combate12:'0:2 4:2 7:2 4:2 9:4 7:4|5:2 4:2 2:2 4:2 0:8|0:2 4:2 7:2 9:2 11:4 9:4|7:4 5:4 4:8'});
ecosVel=s=>({eco:2,astilla:.6});
guardianesVel=s=>({astilla:1.4,prismatico:.7,lente:.8,cascaron:s>1?.7:.2,fantasma:s===1?.8:.3,eco:s>1?.5:0,larva:.2});
/* ---------- el sector 2 del Velo ---------- */
CAMP_DATOS.velo.escala=[1.1,1.5];
CAMP_DATOS.velo.fin={t:'El Coro calla',d:'Las Salas de Cristal guardan silencio. Más adentro, el Archivo espera.'};
CAMP_DATOS.velo.sectores.push({n:'Las Salas de Cristal',d:'Salas talladas en cristal vivo, con reflejos por todas partes. Aquí las pruebas son más frecuentes.',planeta:'cristal',pc:['#4a98c0','#3a7aa8','#a8e0f4'],jefe:'coro',esp:12,mus:12,
 aviso:'En las Salas de Cristal hay más salas de prueba. Los ecos repiten lo que haces: no vuelvas por donde has venido.',
 elite:()=>({modo:'C',fondo:'cristal',oleadas:1,dur:999,en:{astilla:1,eco:.6},jefe:'espejo',botin:'cr',titulo:'El Espejo',geiser:0}),
 combJefe:()=>({modo:'C',fondo:'cristal',oleadas:1,dur:999,en:{astilla:1},jefe:'coro',botin:'mineral',titulo:'El Coro',geiser:0})});
enganchesVel(CAMP_DATOS.velo.sectores[1],1);
delete ESCENAS.vel_final;
Object.assign(ESCENAS,{
 vel_lug2:[{q:'voz',t:'En la sala, un cristal se enciende y toma tu forma: tu cara, tu arma, tu forma de moverte.'},{q:'cristales',t:'¿Sabes luchar contra ti? Muchos no supieron.'},{q:'cap',t:'Siempre quise darme una lección.'}],
 vel_jefe2:[{q:'voz',t:'Tres cristales enormes cantan en la sala más alta. Cada nota enciende uno, y el eco tarda en irse.'},{q:'cristales',t:'Escucha el orden. Respétalo. Es lo único que pedimos.'}],
 vel_vence2:[{q:'voz',t:'El Coro se resquebraja en una nota que no termina. Las Salas quedan en silencio.'},{q:'cristales',t:'Has escuchado. Pocos escuchan. El Archivo se abre para ti… y para los que te siguen.'}],
 vel_final:[{q:'voz',t:'El Coro se resquebraja en una nota que no termina. Las Salas quedan en silencio.'},
  {q:'voz',t:'Fin provisional: el corazón del Velo sigue en el sector 3, el Archivo, que todavía está en construcción.'}]});

/* los suelos del Velo no llevan el nido del Enjambre en las salas de jefe */
for(const k of['niebla','cristal'])PLA_EXTRA[k].sinNido=1;

/* =====================================================================================
   Sector 3: el Archivo. Venn en armadura de cristal y las memorias de los portadores
   ===================================================================================== */
/* vennarmadura A (46×52) */
const VENNARMADURA=f=>T(SC([
  ...RE(sinEspada(PIR(f)),{'#c8324e':VAR1,'#a8283e':VAR2,'#e6e0d0':V1,'#7a5034':V4,'#3a2c44':'#22262c'}),['p',[7,11,13,9,19,11,19,20,7,20],V1,{g:'k'}],['p',[13,9,19,11,19,20,13,20],V4,{g:'k'}],
  ['p',[8,4,18,3,20,6,7,6.4],VAR3],['r',9,1.6,9,3,VAR2],['r',12,2,2,1.4,VARO],['p',[20,8,29,15,20,27],V5,{g:'s'}],['p',[20,8,23,15,20,27],V3,{g:'s'}],...nucleoV(23,16,1.2),...nucleoV(13,15,1)],1.5),2,4);
REG_VEL.push(()=>regN('vennarmadura'));
Object.assign(JEFE_ICONO,{vennarmadura:()=>iconoN('vennarmadura',32,38)});
Object.assign(ENEM,{vennarmadura:{k:'vennarmadura',vida:640,vel:30,dano:7,xp:20,ia:'jefe_vennarmadura',r:20,jefe:1,lug:1,refleja:1,n:'EL CAPITÁN VENN, EN ARMADURA DE CRISTAL',
 /* al caer no muere: huye en una cápsula (Hask y los suyos no mueren) */
 alMorir:()=>{banner('¡VENN HUYE EN UNA CÁPSULA!',2.2);if(P){P.flags=P.flags||{};P.flags.vennHuye=1}}}});
Object.assign(IA_NUEVAS,{
 /* Venn en armadura: su escudo de cristal devuelve las balas de frente; carga y, herido, llama a la expedición */
 jefe_vennarmadura(e,dt,tg,dT,ang,vel){const p=C.pl,fu=e.hp<e.max*.5;e.dir=Math.atan2(p.y-e.y,p.x-e.x);
  if(!e.avisado){e.avisado=1;grito('vennEscudo','¡Su armadura devuelve las balas de frente! ¡Rodéalo y dale por la espalda!')}
  const r=embestida(e,dt,ang,vel,{dur:.5,vel:300,r:24,k:1.4,rec:.7});if(r){e.dir=e.da+Math.PI;return r}
  e.carga=(e.carga??3)-dt;if(e.carga<=0&&dT<230){empiezaEmbestida(e,ang,.6);e.carga=fu?3:4;grito('vennCarga','¡Venn va a cargar! ¡Sal de la línea!');return[ang,0]}
  if(e.cd<=0&&dT<240){for(let i=-1;i<=1;i++)disparoEn(e.x+e.face*10,e.y-8,p.x,p.y,e.dano*.5,'#9fd8ff',160,i*.15,{frio:1});e.cd=fu?1.8:2.6}
  if(fu){e.ll=(e.ll??0)-dt;if(e.ll<=0){e.ll=8;for(let i=0;i<2;i++)spawnEn(i?'cientifico':'crio',e.x+(i?50:-50),e.y+20);e.llama=(e.llama||0)+1;avInvoca(e);grito('vennLlama','¡Venn llama a la expedición!')}}
  return[ang,dT<80?0:vel*.8]}});

/* ---------- las memorias del Archivo: los portadores anteriores ---------- */
Object.assign(TIPOS,{memoria:{n:'Memoria del Archivo',t:'MEMORIA',col:'#c79bff',d:'Un cristal que guarda un recuerdo de otros que llevaron la carta.'}});
ICONOS_EXTRA.push(()=>({memoria:raster(30,30,[['e',15,26,11,3,VO],['p',[15,3,24,15,15,27,6,15],V2,{g:'c'}],['p',[15,3,15,27,6,15],V6,{g:'c'}],['e',15,15,5,5,'#2a1a3a'],['e',15,15,3,3,VV,{glow:1}],['r',13.6,10,2.8,1,'#ffffff',{glow:1}]])}));
/* cada memoria: un recuerdo y tres decisiones. No se dice cómo fracasó el primero ni qué pasó en el Arca, ni quién es el que sigue vivo */
const MEMORIAS=[
 {t:'El que llegó primero',d:cap=>'El cristal se enciende. Una figura con una carta igual a la tuya camina por el Archivo, sin prisa, como si conociera el camino. Llega a una puerta dorada y apoya la mano en ella. La memoria se corta en blanco.'+(cap==='varo'?' Antes de apagarse, la figura gira la cabeza. Tiene tu cara. Y tu cicatriz en la mano.':''),
  fin:'La luz se apaga. Durante un momento, la carta pesa como una piedra.'},
 {t:'El que empezó de nuevo',d:cap=>'Un puerto de mala muerte. Un hombre despierta en el muelle sin saber quién es, con una cicatriz en la mano. Alguien le ofrece trabajo de contramaestre en un barco pirata.'+(cap==='varo'?' Reconoces el muelle. Es Puerto Garfio. Y el hombre eres tú.':' Los cristales no dicen su nombre.'),
  fin:'Los cristales dejan la imagen quieta un rato, como si esperaran a que dijeras algo.'},
 {t:'El que sigue vivo',d:()=>'Otra figura, más reciente, con la carta en la mano y un abrigo largo. Los cristales le borran la cara a propósito, como si alguien les hubiera pedido que no la enseñaran. «Aún respira», dicen. «Y aún la quiere».',
  fin:'La figura sin cara se queda en el cristal, mirando hacia donde estás tú.'},
 {t:'La llave entera',d:()=>'Los cristales enseñan la carta sin grietas, entera, en unas manos que no son humanas. La giran despacio, como quien cierra algo con cuidado. Luego la parten en pedazos y los esconden lejos unos de otros.',
  fin:'Por primera vez, la carta parece pequeña.'}];
Object.assign(LLEGADAS,{memoria:(n,av)=>{const M=MEMORIAS[n.mem??(n.mem=n.id%MEMORIAS.length)],img=ICONOS_MAPA&&ICONOS_MAPA.memoria;
 nodoOpciones(n,av,'MEMORIA','#c79bff','Memoria: '+M.t.toLowerCase(),M.d(P.cap.id),[
  {t:'Mirar hasta el final (+8 de resonancia)',ef:()=>{cambiaRes(8);P.memorias=(P.memorias||0)+1;return M.fin}},
  {t:'Guardar la memoria en la carta (+5 de resonancia y un artefacto)',ef:()=>{cambiaRes(5);dar(P,{artefactos:1});P.memorias=(P.memorias||0)+1;return'La carta se queda con un brillo nuevo. '+M.fin}},
  {t:'Arrancar el cristal para venderlo (+60 CR, −20 de resonancia)',ef:()=>{cambiaRes(-20);dar(P,{cr:60});return'El cristal se apaga en tus manos. El Archivo entero se queda en silencio un momento.'}}],img)}});
/* siempre tres: si el sector sale con pocos nodos corrientes, se convierten otros de paso */
function memoriasArchivo(nodos){const de=t=>nodos.filter(q=>q.col>=1&&q.col<=6&&t.includes(q.tipo)).sort(()=>Math.random()-.5),L=[...de(['mercante','pecio','planeta','evento','tormenta','base']),...de(['patrulla','nebciega','faro','arena','contrab','refugio','negro'])];
 for(let i=0;i<3&&i<L.length;i++){L[i].tipo='memoria';L[i].mem=i}}

/* el Archivo: estanterías de cristal, glifos que se encienden y memorias proyectadas en el aire */
PLA_EXTRA.archivo={rp:['#1e1a30','#24203a','#2a2644','#302c4e','#38345a'],sinNido:1,dib(x,rnd,pools,jefe){
 for(let i=0;i<6;i++){const X=60+i*(W-120)/5;x.fillStyle='#07080a';x.fillRect(X-15,20,30,H-40);x.fillStyle='#2a3450';x.fillRect(X-14,20,28,H-40);
  for(let y=36;y<H-30;y+=22){x.fillStyle='#16182a';x.fillRect(X-12,y,24,2);for(let k=0;k<4;k++){const c=rnd()<.5?V1:V6;x.fillStyle=c;x.fillRect(X-11+k*6,y-9,4,9);if(rnd()<.2)pools.push([X-9+k*6,y-5,10,VN,.3])}}}
 for(let i=0;i<16;i++){const X=rnd()*W,Y=rnd()*H;x.strokeStyle=VV;x.globalAlpha=.45;x.lineWidth=.6;x.beginPath();x.arc(X,Y,3,0,4);x.moveTo(X-3,Y+5);x.lineTo(X+3,Y+5);x.stroke();x.globalAlpha=1;pools.push([X,Y,10,VV,.3])}
 for(const[X,Y]of sitiosE(rnd,3)){x.globalAlpha=.25;x.fillStyle=VN;x.beginPath();x.ellipse(X,Y,26,14,0,0,6.283);x.fill();x.globalAlpha=1;pools.push([X,Y,36,VN,.35])}}};
/* espacio del sector 3: el Archivo visto desde fuera, una geoda del tamaño de una estación */
ESP_EXTRA[13]={neb:[['#141026','#1a1430','#20183c','#281e48'],['#0e1626','#121c30','#16223a','#1a2844']],pc:['#3a3060','#4a3c74','#5a4888'],dib(x,rnd,pools,enc){
 if(enc!=='jefe'){const X=W*.7,Y=H*.32,R=64;x.fillStyle='#2a2a34';x.beginPath();x.ellipse(X,Y,R,R*.8,0,0,6.283);x.fill();x.fillStyle='#1a1424';x.beginPath();x.ellipse(X,Y,R*.75,R*.55,0,0,6.283);x.fill();
  for(let i=0;i<14;i++){const a=i/14*6.283,r=R*.6;x.fillStyle=i%2?V2:V1;x.beginPath();x.moveTo(X+Math.cos(a)*r,Y+Math.sin(a)*r*.75);x.lineTo(X+Math.cos(a)*r*.4,Y+Math.sin(a)*r*.3);x.lineTo(X+Math.cos(a+.2)*r,Y+Math.sin(a+.2)*r*.75);x.fill()}
  pools.push([X,Y,50,VV,.4])}}};
SECT_MUS[12]={raiz:38,modo:'dorico',prog:[0,3,5,4],bpm:60,bpmC:104};
Object.assign(MELOS,{mapa13:'0:8 2:8|3:12 .:4|5:8 3:8|2:12 .:4|0:8 2:8|3:8 5:8|4:4 2:4 0:8|0:16',
 combate13:'0:2 2:2 3:2 5:2 7:4 5:4|3:2 2:2 0:4 .:8|0:2 2:2 3:2 5:2 7:2 9:2 7:4|5:4 3:4 2:8'});
/* ---------- el sector 3 del Velo ---------- */
CAMP_DATOS.velo.escala=[1.1,1.5,1.85];
CAMP_DATOS.velo.sectores.push({n:'El Archivo',d:'Una biblioteca de cristal del tamaño de una estación: glifos que se encienden y memorias proyectadas en el aire.',planeta:'archivo',pc:['#6a5ad0','#4a3a98','#c79bff'],jefe:'coro',esp:13,mus:13,
 aviso:'En el Archivo hay memorias de otros que llevaron la carta. Mirarlas sube la resonancia; arrancarlas da dinero y la baja.',
 elite:()=>({modo:'C',fondo:'archivo',oleadas:1,dur:999,en:{crio:1,astilla:.6},jefe:'vennarmadura',botin:'cr',titulo:'Venn, en armadura de cristal',geiser:0}),
 combJefe:()=>({modo:'C',fondo:'archivo',oleadas:1,dur:999,en:{astilla:1},jefe:'coro',botin:'mineral',titulo:'El corazón del Archivo',geiser:0})});
enganchesVel(CAMP_DATOS.velo.sectores[2],2);
{const d0=CAMP_DATOS.velo.sectores[2].destinos;CAMP_DATOS.velo.sectores[2].destinos=n=>{d0(n);memoriasArchivo(n)}}
Object.assign(ESCENAS,{
 vel_lug3:[{q:'venn',t:'¿Le gusta? Cristal del Velo, tallado en mi propio laboratorio. Los cristales gritaban al arrancarlos. Ahora gritarán por mí.'},
  {q:'cristales',t:'Ese hombre nos lleva puestos. No lo perdonaremos.'},{q:'cap',t:'Yo tampoco.'}]});

/* =====================================================================================
   Sector 3: el Archivero (examen o combate), los dos finales, el fragmento del Reflejo y la Prisma
   ===================================================================================== */
/* archivero B (90×84), con más presencia: los anillos se ven enteros (una banda de cristal bajo los glifos),
   los glifos son placas grabadas más grandes (una de cada tres brilla) y el núcleo tiene halo y una corona de esquirlas */
const ARCHIVERO=f=>{const cx=45,cy=42,ani=[[34,18,V1,V4],[26,14,V5,V2],[18,10,V3,V1]],L=[];
 /* halo oscuro detrás de todo: separa al Archivero del fondo del Archivo */
 L.push(['e',cx,cy,44,40,'#1a2234',{g:'h'}],['e',cx,cy,36,32,'#222c44',{g:'h'}]);
 ani.forEach(([r,n,c1,c2],i)=>{const g0=f*.1*(i%2?1:-1),pts=[...Array(n)].map((_,k)=>{const a=k/n*6.283+g0;return[cx+Math.cos(a)*r*1.2,cy+Math.sin(a)*r]});
  /* la banda del anillo */
  pts.forEach(([x,y],k)=>{const[x2,y2]=pts[(k+1)%n];L.push(['l',x,y,x2,y2,1.6,c2])});
  /* los glifos: placas talladas con una marca grabada */
  pts.forEach(([x,y],k)=>{const w=i===0?4.4:3.8,h=i===0?5.6:4.8;L.push(['r',x-w/2,y-h/2,w,h,c1,{g:'a'+i+k}],['r',x-w/2,y-h/2,w,1,VB,{g:'a'+i+k}]);
   L.push(k%3===0?['r',x-.6,y-1.4,1.2,2.8,VN,{glow:1}]:['r',x-.5,y-1,1,2,c2])})});
 /* la corona de esquirlas alrededor del núcleo */
 for(let k=0;k<6;k++){const a=k/6*6.283+f*.2,x=cx+Math.cos(a)*11,y=cy+Math.sin(a)*10;L.push(['p',[x+Math.cos(a)*5,y+Math.sin(a)*5,x+Math.cos(a+1.6)*1.8,y+Math.sin(a+1.6)*1.8,x-Math.cos(a)*1.5,y-Math.sin(a)*1.5,x+Math.cos(a-1.6)*1.8,y+Math.sin(a-1.6)*1.8],k%2?V3:V1])}
 L.push(['e',cx,cy,10,9,V2],...nucleoV(cx,cy,8,VN),...nucleoV(cx,cy,4,'#ffffff'));
 return L};
const PRISMA=()=>[
 ['p',[6,20,13,12,14,22],'#9a6ae8'],['p',[54,66,47,74,46,64],'#6ad0f0'],['p',[50,14,56,10,54,18],'#bfe9f7'],
 ['p',[30,2,52,38,30,88,8,38],'#4a98c0',{g:'c'}],['p',[30,2,30,88,8,38],'#6a5ad0',{g:'c'}],['p',[30,2,41,38,30,56,19,38],'#a8e0f4',{g:'c'}],['p',[30,56,41,38,52,38,30,88],'#3a7aa8',{g:'c'}],
 ['e',30,40,6,6,'#7ddcf7',{glow:1}],['e',30,40,3,3,'#ffffff',{glow:1}],['r',28,84,4,4,'#bfe9f7',{glow:1}],
 ...DT([['l',30,2,8,38,.6,'#e8fbff',1],['l',8,38,52,38,.5,'#e8fbff',.85],['l',30,2,30,88,.5,'#e8fbff',.8],['l',19,38,30,88,.5,'#c8f0fb',.7],['l',41,38,30,88,.4,'#c8f0fb',.6],
  ['l',30,2,52,38,.5,'#c8f0fb',.7],['l',14,30,24,20,.4,'#ffffff',1],['l',36,62,40,54,.4,'#ffffff',.8]])];
REG_VEL.push(()=>reg1('archivero',96,84,ARCHIVERO(0)));
Object.assign(JEFE_ICONO,{archivero:()=>raster(48,40,SC(ARCHIVERO(0),.5))});
Object.assign(RETR,{archivero:()=>raster(32,30,T(SC(ARCHIVERO(0),.4),-3,-2))});
Object.assign(NOMBRE,{archivero:'El Archivero'});
Object.assign(ENEM,{archivero:{k:'archivero',vida:1300,vel:0,dano:7,xp:30,ia:'jefe_archivero',r:42,jefe:1,fija:1,n:'EL ARCHIVERO'}});
Object.assign(IA_NUEVAS,{
 /* el Archivero en combate, en tres fases: guardianes, ecos de los portadores y el núcleo (solo entonces recibe todo el daño) */
 jefe_archivero(e,dt,tg,dT,ang,vel){const p=C.pl;e.x=CW/2;e.y=110;if(C.cfg.corto&&!e.corto){e.corto=1;e.hp=e.max*.33}
  const fa=e.hp>e.max*.66?1:e.hp>e.max*.33?2:3;if(fa!==e.fase){if(e.fase)banner(fa===2?'EL ARCHIVO LLAMA A LOS PORTADORES':'EL NÚCLEO DEL ARCHIVO SE ABRE',1.8);e.fase=fa;(e.fases||(e.fases=[])).push(fa)}
  e.mulDano=fa===3?1:.5;
  if(fa===1){e.gu=(e.gu??1)-dt;if(e.gu<=0){e.gu=5;for(const k of['astilla','prismatico','lente'])if(C.en.length<12)spawnEn(k,e.x+(Math.random()-.5)*300,e.y+80)}avInvoca(e);grito('archGuard','¡El Archivero llama a sus guardianes!')}
  if(fa===2){e.ec=(e.ec??1)-dt;if(e.ec<=0){e.ec=6;avInvoca(e);for(let i=0;i<3;i++)spawnEn('eco',p.x,p.y)}grito('archEcos','¡Los ecos de los que llevaron la carta antes que tú!')}
  if(fa===3&&e.cd<=0){for(let i=0;i<16;i++)disparoEn(e.x,e.y,e.x+Math.cos(i/16*6.28+e.t),e.y+Math.sin(i/16*6.28+e.t),e.dano*.5,'#c79bff',100);e.cd=2.2;grito('archNucleo','¡El núcleo está abierto! ¡Ahora le entra todo el daño!')}
  if(fa<3&&e.cd<=0){for(let i=-2;i<=2;i++)disparoEn(e.x,e.y+30,p.x,p.y,e.dano*.4,'#7ddcf7',140,i*.15);e.cd=2.8}
  return[0,0]}});
/* el final: el Archivero examina (resonancia 60 o más) o lucha (menos de 60). El final cálido o frío se guarda */
function finArchivero(n,tipo){P.finalVelo=tipo;cerrarModales();C=null;tras(n,{})}
function examenFinal(n){const fallo=()=>{toast('El Archivero no te aprueba. Te defiendes.');combatir(combateDe('jefe',P.sector,{corto:1,titulo:'El núcleo del Archivo'}),()=>finArchivero(n,'frio'))};
 /* 1, destreza */
 const regla=pick(Object.keys(REGLAS));combatir(cfgDestreza(regla,P.sector),()=>{if(P.ultimaPrueba!=='ok'){fallo();return}
  /* 2, memoria de seis caras */
  pruebaMemoria(6,ok=>{cerrarModales();if(!ok){fallo();return}
   /* 3, verdad */
   const L=preguntasVerdad(),Q=L.length>3?L[rnd(L.length-3)]:pick(L),orden=Math.random()<.5?[0,1]:[1,0],ops=[Q.verdad,Q.mentira];
   modal(`<span class="tag" style="color:#7ddcf7">EL EXAMEN · VERDAD</span><h3>La última pregunta</h3><p class="dim">Los anillos de glifos se detienen a tu alrededor. «${Q.q}»</p>${opciones(orden.map(k=>({t:'«'+ops[k]+'»'})))}`,
    {op:v=>{const k=orden[+v];cerrarModales();if(k===0){cambiaRes(8);finArchivero(n,'calido')}else{cambiaRes(-15);fallo()}}});MEM_VERDAD={Q,orden}})})}
let MEM_VERDAD=null;
CAMP_DATOS.velo.sectores[2].llegaJefe=(n,av)=>{if(resV()<60)return false;const img=JEFE_ICONO.archivero&&JEFE_ICONO.archivero();
 nodoOpciones(n,av,'EL ARCHIVERO','#c79bff','El examen del Archivero','Un núcleo de luz del tamaño de una sala, dentro de tres anillos de glifos, se vuelve hacia ti. «Te hemos escuchado por el camino. No vamos a luchar contigo: vamos a examinarte. Destreza, memoria y verdad. Si fallas, te defenderás».',[
  {t:'Aceptar el examen',ef:()=>{cerrarModales();examenFinal(n);return undefined}},
  {t:'Preferir luchar',ef:()=>{cerrarModales();toast('¡Que sea a la fuerza!');combatir(combateDe('jefe',P.sector),r=>{P.finalVelo='frio';tras(n,r)});return undefined}}],img);return true};
Object.assign(CAMP_DATOS.velo.sectores[2],{jefe:'archivero',
 combJefe:()=>({modo:'C',fondo:'archivo',oleadas:1,dur:999,en:{astilla:1},jefe:'archivero',botin:'mineral',titulo:'El Archivero',geiser:0})});
/* sin examen (o eligiendo luchar), el final es el frío; al ganar se cierra la campaña */
const trasGanarVel=CAMP_DATOS.velo.sectores[2].trasGanar;
CAMP_DATOS.velo.sectores[2].trasGanar=(n,r)=>{if(n.tipo==='jefe'&&!P.finalVelo)P.finalVelo='frio';if(trasGanarVel)trasGanarVel(n,r)};
CAMP_DATOS.velo.fin={t:'El Archivo te entrega el Reflejo',d:'Ya sabes qué es la carta. Y que no eres el primero que la lleva.'};
CAMP_DATOS.velo.alGanar=()=>{LEG.fragmentos=LEG.fragmentos||[];if(!LEG.fragmentos.includes('reflejo')){LEG.fragmentos.push('reflejo');P.fragNuevo='reflejo'}
 const f=P.finalVelo||'frio';LEG.finales=LEG.finales||{};LEG.finales.velo=f;
 if(f==='calido'){ganaTrofeos(2,'velo');if(P.cap.id==='zhe'){estadoArco('zhe').voz=1}}};
/* el final, según el examen, el capitán y lo que ya sabías de su historia */
delete ESCENAS.vel_final;
Object.defineProperty(ESCENAS,'vel_final',{enumerable:true,configurable:true,get:()=>{const f=P&&P.finalVelo||'frio',cap=P?P.cap.id:'varo',vis=((LEG.arcos||{})[cap]||{}).vis||0,L=[];
 L.push({q:'archivero',t:f==='calido'?'Has escuchado, has recordado y has dicho la verdad. Te diremos lo que guardamos.':'Has roto lo que guardábamos. Aun así, te diremos lo que es tuyo.'},
  {q:'archivero',t:'Esa carta no es un mapa. Es un pedazo de una llave: la llave del Arca. La hicieron los que vinieron antes de todos, y la partieron para que nadie abriera la puerta solo.'});
 if(f==='calido'){L.push({q:'archivero',t:'No eres el primero que la lleva. Uno llegó a la puerta y falló, y empezó de nuevo sin recordar nada. Otro la llevó después, sigue vivo y aún la busca.'});
  if(cap==='varo'){L.push({q:'voz',t:'El cristal enseña al primero. Tiene la cara de Varo y su cicatriz.'},{q:'cap',t:'…Entonces la baliza decía la verdad. No otra vez.'});if(vis>=3)L.push({q:'cap',t:'La marca de la carta y la de mi mano. Siempre fueron la misma.'})}
  if(cap==='zhe'){L.push({q:'voz',t:'Del fondo del Archivo sale una voz de mujer y vuelve a su dueña.'},{q:'cap',t:'…¿Me oís? Es mi voz. Me la han devuelto.'});if(vis>=3)L.push({q:'cap',t:'Hablaba sin mí. Ahora habla conmigo.'})}}
 else L.push({q:'voz',t:'El Archivo enseña dos siluetas que llevaron la carta antes que tú. No dice quiénes eran.'});
 L.push({q:'voz',t:'El fragmento del Reflejo se funde con la carta. Ya sabes qué llevas. Y que alguien más lo sabe.'});return L}});
Object.assign(ESCENAS,{
 vel_jefe3:[{q:'voz',t:'En el centro del Archivo, entre estanterías de cristal que suben hasta perderse, hay un núcleo de luz dentro de tres anillos de cristal grabados con glifos, que giran despacio.'},{q:'archivero',t:'Llega la llave rota. Otra vez.'}],
 /* epílogo de Zhe (bitácora, «Historias»): sale si recuperó la voz */
 arco_zhe_3:[{q:'voz',t:'Desde que salió del Velo, Zhe habla poco. Pero habla.'},{q:'cap',t:'Me guardaron la voz todos estos años. Dicen que la cuidaron bien.'},{q:'voz',t:'La tripulación todavía se gira cuando la oye reír.'}]});

/* la Prisma: se compra tras ganar la campaña, con trofeos del Velo. Su escudo devuelve las balas que para */
SHIPS.push({id:'prisma',n:'Prisma',cls:'Cristal vivo',d:'Un cristal del Velo tallado como una nave. Los archiveros la hicieron para quien escuchara.',w:60,h:90,hull:'#4a98c0',
 st:{Casco:3,Bodega:2,Hangar:2,Velocidad:3,Armas:3},eng:[[24,86],[36,86]],tur:[[16,40],[44,40]],nose:[30,4],hook:[30,80],
 rasgo:{v:'Su escudo devuelve a un enemigo cercano las balas que para.',c:'Su casco de cristal no admite blindaje.'},precio:{ren:300,tro:15,camp:'velo',req:'velo'},P:PRISMA});
Object.assign(ESTILO_NAVE,{prisma:'velo'});
Object.assign(VIS,{prisma:{aux:[[22,78],[38,78]],esc:[[18,26],[42,26],[30,6]],bl:[[12,32,12,56],[48,32,48,56]],pods:[[10,42],[50,42],[12,56],[48,56]],
 win:[[25,24,35,24]],ant:[[30,8]],med:[[26,54]],dock:[[42,44]],arm:[[20,36],[40,36]],franja:[[18,66,42,66]]}});
Object.assign(ESCENAS,{nave_prisma:[{q:'cristales',t:'La tallamos para quien supiera escuchar. Escúchala tú ahora.'},{q:'voz',t:'Cuando el escudo para una bala, la Prisma suena como una campana.'}]});
/* el escudo de la Prisma: al parar una bala, la devuelve al enemigo más cercano */
const herirJugador0=herirJugador;
herirJugador=function(d,x,y){const p=C&&C.pl,devuelve=C&&C.ship&&p&&p.inv<=0&&p.shield>=1&&naveEs('prisma');herirJugador0(d,x,y);
 if(devuelve){const o=near(p.x,p.y,C.en,500);if(o){disparo(p.x,p.y,o.x,o.y,{vel:320,col:'#7ddcf7',dmg:Math.max(4,d*1.5),perf:1});C.prismaDevuelve=(C.prismaDevuelve||0)+1}}};
