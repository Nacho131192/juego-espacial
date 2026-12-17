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
MARCAS_MAPA.curaVel=(g,x,y,r,t)=>{g.save();g.globalAlpha=.6+.3*Math.sin(t*3);g.fillStyle='#7dffb0';g.beginPath();g.moveTo(x-r,y-r-4);g.lineTo(x-r+3,y-r);g.lineTo(x-r,y-r+4);g.lineTo(x-r-3,y-r);g.fill();g.restore()};
/* barra de resonancia en la carta del sector */
function barraRes(g,t){const v=resV(),x=346,y=60,w=110,n=nivelRes();g.save();g.font='5px Silkscreen';g.textAlign='left';g.fillStyle='#000a';g.fillText('RESONANCIA · '+v+' · NIVEL '+n,x+.5,y-3.5);g.fillStyle='#c79bff';g.fillText('RESONANCIA · '+v+' · NIVEL '+n,x,y-4);
 g.fillStyle='#1a1428';g.fillRect(x,y,w,4);const gr=g.createLinearGradient(x,0,x+w,0);gr.addColorStop(0,'#6a5ad0');gr.addColorStop(1,'#7ddcf7');g.fillStyle=gr;g.fillRect(x,y,w*v/100,4);
 for(const k of[30,60,90]){g.fillStyle=v>=k?'#ffffff':'#4a4060';g.fillRect(x+w*k/100-.5,y-1,1,6)}g.globalAlpha=.4+.2*Math.sin(t*2);g.fillStyle='#ffffff';g.fillRect(x+w*v/100-1,y,1,4);g.restore()}
/* se añaden a los enganches de cada sector del Velo */
const enganchesVel0=enganchesVel;
enganchesVel=function(sec,i){enganchesVel0(sec,i);const ts=sec.trasSalto,mk=sec.marcaNodo;Object.assign(sec,{mapaListo:M=>{rutasCristal(M);if(sec.mapaListo2)sec.mapaListo2(M)},rutaVisible:rutaVisibleVel,
 trasSalto:(msgs,n)=>{ts(msgs,n);curaCristal(msgs,n)},marcaNodo:n=>mk(n)||(nivelRes()>=3&&n.cura&&!n.curado?{icono:'curaVel'}:null),dibujaMapaExtra:barraRes})};
CAMP_DATOS.velo.sectores.forEach(enganchesVel);

/* ---------- la prueba de memoria: la carta enseña una secuencia de sus caras y hay que repetirla ---------- */
const CARAS_MEM=[{n:'Roja',col:'#ff4d6d'},{n:'Zumbido',col:'#7dff9a'},{n:'Reflejo',col:'#7ddcf7'},{n:'Eco',col:'#c8a860'},{n:'Dorada',col:'#ffd34d'}];
let MEM_ACTUAL=null;
function pruebaMemoria(largo,fin){const seq=Array.from({length:largo},()=>Math.random()*CARAS_MEM.length|0),M={seq,i:0,fase:'mirar',fin};MEM_ACTUAL=M;
 const d=modal(`<span class="tag" style="color:#7ddcf7">PRUEBA · MEMORIA</span><h3>Las caras de la carta</h3><p class="dim">La carta se enciende cara a cara. Mira el orden y repítelo: ${largo} caras.</p>
  <div class="fila mem" style="justify-content:center;gap:1.4cqw">${CARAS_MEM.map((c,i)=>`<button class="sec" data-a="mem" data-v="${i}" style="min-width:8cqw;min-height:8cqw;border-color:${c.col};color:${c.col}">${c.n}</button>`).join('')}</div>
  <p class="nota" id="memEstado">Mira…</p>`,{mem:v=>{if(M.fase!=='repetir')return;const ok=+v===M.seq[M.i];luz(+v,ok?.25:.5);
   if(!ok){M.fase='fin';setTimeout(()=>M.fin(false),300);return}if(++M.i>=M.seq.length){M.fase='fin';setTimeout(()=>M.fin(true),300)}}});
 const bs=[...d.querySelectorAll('[data-a="mem"]')],luz=(i,s)=>{const b=bs[i];if(!b)return;b.style.background=CARAS_MEM[i].col;b.style.color='#05060a';setTimeout(()=>{b.style.background='';b.style.color=CARAS_MEM[i].col},s*1000)};
 seq.forEach((c,k)=>setTimeout(()=>{if(MEM_ACTUAL===M&&M.fase==='mirar'){luz(c,.45);sfx('click')}},400+k*650));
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
const aSombra=P=>P.map(p=>p.map(v=>typeof v==='string'&&v[0]==='#'?(p.some(o=>o&&o.glow)?VV:'#2a2a48'):v));
const soldadoV=f=>RE(sinEspada(PIR(f)),{'#c8324e':VAR1,'#a8283e':VAR2,'#e6e0d0':'#8a929e','#7a5034':VAR2,'#3a2c44':VAR3});
/* astilla A (20×18) */
const ASTILLA=f=>[
  ['l',7,12,4+f,17,.8,V4],['l',12,12,15-f,17,.8,V4],...cristalV(10,8,7,7),...nucleoV(10,8,1.2)];
/* prismatico A (32×36) */
const PRISMATICO=f=>[
  ['l',12,26,10+f,34,2,V4],['l',16,26,18-f,34,2,V4],['p',[9,12,19,12,18,27,10,27],V1,{g:'t'}],['p',[14,12,19,12,18,27,14,27],V2,{g:'t'}],
  ...cristalV(14,7,4.6,5.4,V3,V1),...nucleoV(15.6,6.6,1),['p',[20,8,30,16,20,28],V5,{g:'s'}],['p',[20,8,24,16,20,28],V3,{g:'s'}],...nucleoV(23,17,1.4),
  ...DT([['l',20,8,30,16,.5,VB,1],['l',10,13,10,26,.5,VB,.8]])];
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
/* cientifico A (30×35) */
const CIENTIFICO=f=>[
  ...RE(sinEspada(PIR(f)),{'#c8324e':'#5a3a24','#a8283e':'#4a2a18','#e6e0d0':'#e8ecf0','#7a5034':'#c8ccd4','#3a2c44':VAR3}),['r',11,6,8,2,'#2a2c32'],['e',13,7,1.4,1,VFR,{glow:1}],['e',17,7,1.4,1,VFR,{glow:1}],
  ['r',18,22,8,6,'#6a5040'],['r',19,23,6,3,V3],...nucleoV(22,24.4,.8)];
/* espina A (22×22) */
const ESPINA=f=>[
  ...[0,1,2,3,4,5].flatMap(i=>{const a=i*Math.PI/3+f*.15;return[['p',[11+Math.cos(a-.3)*4,11+Math.sin(a-.3)*4,11+Math.cos(a)*10,11+Math.sin(a)*10,11+Math.cos(a+.3)*4,11+Math.sin(a+.3)*4],i%2?V1:V5]]}),
  ['e',11,11,4,4,V2],...nucleoV(11,11,1.8,'#ff7ab6')];
/* corbeta A (50×52) */
const CORBETA=f=>[
  ...[15,30].flatMap(x=>[['r',x,0,6,6,GM3],['r',x+1,.4,4,2,ENG,{glow:1}]]),['p',[10,6,40,6,44,22,30,42,20,42,6,22],VAR1,{g:'h'}],['p',[25,6,40,6,44,22,30,42,25,42],VAR2,{g:'h'}],
  ['l',8,14,2,4,.8,'#8a96a6'],['l',42,14,48,4,.8,'#8a96a6'],['e',2,4,1,1,'#ff5a4a',{glow:1}],['e',48,4,1,1,'#ff5a4a',{glow:1}],['r',19,12,12,6,VAR3],['r',21,13.6,8,2,GLASS],
  ['e',25,44,7,4,'#2a3a48'],['e',25,44,5,2.6,VFR,{glow:1}],['r',12,24,26,1.6,VARO],...DT([['l',10,6,6,22,.5,'#8a96a6',.95]])];
REG_VEL.push(()=>{regB('astilla',20,18,ASTILLA);regB('astillaM',12,11,f=>SC(ASTILLA(f),.6));regS('prismatico',32,36,PRISMATICO);regB('lente',22,22,LENTE);
 reg('cascaron',30,24,()=>SOB(CASCARON(0),.72));reg('cascaronA',30,24,()=>SOB(CASCARON(1),.72));regB('fantasma',24,26,FANTASMA);reg1('vacio',1,1,[]);
 regS('crio',32,35,CRIO);regS('cientifico',30,35,CIENTIFICO);reg('espina',Math.ceil(22*ESC_NAVE),Math.ceil(22*ESC_NAVE),f=>SCN(ESPINA(f),ESC_NAVE));
 reg('espinaM',Math.ceil(13*ESC_NAVE),Math.ceil(13*ESC_NAVE),f=>SCN(SC(ESPINA(f),.6),ESC_NAVE));reg('corbeta',Math.ceil(50*ESC_NAVE),Math.ceil(52*ESC_NAVE),f=>SCN(CORBETA(f),ESC_NAVE))});
Object.assign(ENEM,{
 astilla:{k:'astilla',vida:8,vel:84,dano:3,xp:1,ia:'astilla',r:9,d:'Rápida; al romperse se parte en tres astillas pequeñas.'},
 prismatico:{k:'prismatico',vida:22,vel:26,dano:5,xp:2,ia:'prismatico',r:13,refleja:1,d:'Su escudo devuelve las balas que le dan de frente. Rodéalo o usa armas de filo.'},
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
 prismatico(e,dt,tg,dT,ang,vel){e.dir=Math.atan2(C.pl.y-e.y,C.pl.x-e.x);if(dT<240)grito('prismatico','¡Ese escudo devuelve las balas! ¡Rodéalo o atácalo por detrás!');return[ang,dT<60?0:vel]},
 /* lente: apunta un segundo (con la línea a la vista) y dispara un rayo */
 lente(e,dt,tg,dT,ang,vel){const p=C.pl,E=e.E;
  if(e.st===1){e.tt-=dt;if(e.tt>.25)e.mira=Math.atan2(p.y-e.y,p.x-e.x);if(e.tt<=0){e.st=0;e.cd=E.cd;e.rayo=.22;sfx('laser',e.x);const cx=Math.cos(e.mira),cy=Math.sin(e.mira),px=p.x-e.x,py=p.y-e.y;if(px*cx+py*cy>0&&Math.abs(px*cy-py*cx)<8)herirJugador(e.dano*1.3,p.x,p.y)}return[ang,0]}
  if(e.rayo>0)e.rayo-=dt;if(dT<E.dist-30)ang+=Math.PI;else if(dT<E.dist+30)vel*=.2;
  if(e.cd<=0&&dT<E.dist+120){e.st=1;e.tt=1;sfx('apunta',e.x);grito('lente','¡Una lente apunta! ¡Sal de la línea antes de que dispare!')}return[ang+Math.sin(C.t+e.wob)*.3,vel]},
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
  e.tr=(e.tr??2)-dt;if(e.tr<=0&&dT<300&&!C.tractor){e.tr=5;C.tractor={e,t:2};sfx('escudo',e.x);grito('corbeta','¡Rayo tractor! ¡Nos arrastra: tira en dirección contraria!')}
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
