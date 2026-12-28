/* La Sombra del Leviatán: destinos nuevos del mapa, armas de la reserva del mercado y cadena del Leviatán */

/* ---------- iconos de los destinos (dibujados a mano, mismo lenguaje que el resto) ---------- */
Object.assign(ICN,{
 /* arena de duelos: anillo de combate con focos en los pilones */
 arena:[40,30,[['e',20,19,18,9,GM2],['e',20,18,14.5,6.5,GM3],['e',20,18,10,4,'#2a2420'],['r',3,7,3,12,GM1],['r',34,7,3,12,GM1],['r',3,5,3,2,ENG,{glow:1}],['r',34,5,3,2,ENG,{glow:1}],
  ['p',[17,3,23,3,23,8,20,6.5,17,8],'#7a2a2a'],['l',20,3,20,0,.6,GM4],
  ...DT([['l',6,7,14,15,.5,'#ffd08a',.75],['l',34,7,26,15,.5,'#ffd08a',.75],['l',3,10,20,10,.5,GM1,.15],['e',17,18,1.2,.7,'#c8a860',.8],['e',23,18.5,1.2,.7,'#9aa6b2',.8],
   ['l',5.5,22,34.5,22,.5,GM1,.85],['r',9,24,1,1,ENG,1],['r',20,25.5,1,1,ENG,1],['r',30,24,1,1,ENG,1],['l',4,8,4,18,.5,GM4,.8],['l',8,20,12,24,.5,RUST,.45]])]],
 /* faro abandonado: torre con la lámpara aún encendida */
 faro:[26,36,[['p',[6,35,20,35,17,13,9,13],GM2],['r',8,7,10,6,GM3],['r',10,8.5,6,3,'#6cc8dc',{glow:1}],['p',[7,7,13,2,19,7],GM1],['l',13,2,13,0,.6,GM4],['r',4,33,18,3,GM3],
  ...DT([['l',9,13,6.3,35,.5,GM4,.85],['r',8.5,18,9,1.2,HAZ,.7],['r',10,18,1,1.2,LIN,.1],['r',13,18,1,1.2,LIN,.1],['r',16,18,1,1.2,LIN,.1],['l',10,22,10,32,.5,LIN,.12],['l',14,22,14,32,.5,LIN,.12],
   ['r',11,26,3,4,'#16121a',.05],['r',12,27,1,1,ENG,.9],['l',16,14,18,20,.5,RUST,.5],['l',7,28,8,31,.5,RUST,.45],['l',8,7,18,7,.5,GM4,.8],['r',12.75,0,.5,.5,'#ff5a4a',1],
   ['l',3,9,7,9.5,.5,'#6cc8dc',.4],['l',19,9.5,23,9,.5,'#6cc8dc',.4]])]],
 /* puerto de contrabandistas: hangar excavado en un asteroide */
 contrab:[40,30,[['e',20,17,18,11,'#4a4038'],['e',17,14,12,7,'#5a4e44'],['p',[11,16,29,16,27,25,13,25],'#16121a'],['r',14,22,12,3,'#2a2420'],['p',[16,21,20,18,24,21],GM1],['r',19,21,2,1,ENG,{glow:1}],
  ['l',31,10,36,4,.8,GM2],['l',36,4,36,9,.6,GM4],
  ...DT([['l',11,16,29,16,.5,'#8a7e74',.9],['r',12,24.5,16,.5,HAZ,.7],['r',14,24.5,1,.5,LIN,.1],['r',18,24.5,1,.5,LIN,.1],['r',22,24.5,1,.5,LIN,.1],['r',26,24.5,1,.5,LIN,.1],
   ['e',8,20,2,1,'#2e2622',.2],['e',33,22,2.4,1,'#2e2622',.2],['l',5,12,12,8,.5,'#8a7e74',.85],['r',13,18,1,1,'#b07bff',1],['r',26,18,1,1,'#b07bff',1],['r',36,9,.6,.6,'#ff5a4a',1]])]],
 /* nebulosa ciega: nube densa con un radar que solo ve ruido */
 nebciega:[36,30,[['e',18,16,17,11,'#232c36'],['e',11,13,9,7,'#2e3844'],['e',25,12,9,7,'#28323e'],['e',18,19,11,6,'#1c242c'],['e',18,16,5,5,GM3],['e',18,16,3.5,3.5,'#0e1418'],
  ...DT([['l',18,16,21,13,.5,'#5cd48a',.7],['r',15,14,.5,.5,'#5cd48a',.6],['r',20,18,.5,.5,'#5cd48a',.5],['r',16.5,18,.5,.5,'#5cd48a',.4],['r',19,14.5,.5,.5,'#5cd48a',.5],
   ['l',4,8,9,7,.5,'#4a5866',.8],['l',27,6,32,8,.5,'#4a5866',.8],['l',10,24,16,25,.5,'#3a4652',.6],['l',14,12,22,12,.5,GM1,.3],['r',17.5,10.5,1,1,'#ff5a4a',1]])]],
 /* eco del Leviatán: costilla de hueso gigante con un brillo frío */
 leviatan:[40,32,[['p',[4,26,10,12,20,5,32,6,37,12,30,9,21,10,13,17,9,27],'#b4a888'],['p',[9,27,13,17,21,10,30,9,26,13,18,16,14,24],'#8a7e66'],['e',29,21,5,5,'#1e3a44'],['e',29,21,3,3,'#6cc8dc',{glow:1}],
  ...DT([['l',6,24,11,13,.5,'#d8d0b8',.9],['l',12,15,20,7,.5,'#d8d0b8',.9],['l',10,22,14,16,.5,'#5a4e3a',.3],['l',15,13,19,11,.5,'#5a4e3a',.3],
   ['l',22,22,25,25,.5,'#6cc8dc',.5],['l',33,25,36,28,.5,'#6cc8dc',.5],['l',33,17,36,14,.5,'#6cc8dc',.5],['l',24,17,22,14,.5,'#6cc8dc',.4],['r',29,21,.6,.6,'#ffffff',1]])]]
});
Object.assign(TIPOS,{
 arena:{n:'Arena de duelos',t:'APUESTAS',col:'#e0a040',d:'Combates a muerte por dinero. Puedes pelear o apostar.'},
 faro:{n:'Faro abandonado',t:'RUINA',col:'#6cc8dc',d:'Un faro de navegación sin farero. Aún funciona.'},
 contrab:{n:'Puerto de contrabandistas',t:'COMERCIO',col:'#b07bff',d:'Se compra y se vende sin preguntas.'},
 nebciega:{n:'Nebulosa ciega',t:'PELIGRO',col:'#5cd48a',d:'Nadie ve nada dentro: ni tú ni quien te persigue.'},
 leviatan:{n:'Eco del Leviatán',t:'LEYENDA',col:'#c8a860',d:'La Carta del Vacío vibra al acercarse.'}});
const DESTINOS_NUEVOS=['arena','faro','contrab','nebciega','leviatan'];

/* ---------- llegadas a los destinos nuevos ---------- */
Object.assign(LLEGADAS,{
 arena:(n,av)=>{const premio=70+40*P.sector;nodoOpciones(n,av,TIPOS.arena.t,'#e0a040','Arena de duelos','La grada ruge. El maestro de ceremonias ofrece '+premio+' CR a quien aguante dos asaltos'+(PORTAL?'.':', o te deja apostar por uno de sus luchadores.'),[
  {t:'Pelear en la arena (premio: '+premio+' CR)',ef:()=>({combate:combateDe('base',P.sector,{titulo:'Arena de duelos',oleadas:2,prisioneros:0}),txt:'¡A la arena!',txtFin:'La grada corea tu nombre. Cobras '+premio+' CR.',trasGanar:()=>dar(P,{cr:premio})})},
  /* en un portal, sin apuestas (portal.js) */...PORTAL?[]:[{t:'Apostar 40 CR por un luchador',ok:P.rec.cr>=40,ef:()=>{dar(P,{cr:-40});if(Math.random()<.5){dar(P,{cr:90});return'Tu luchador gana por los pelos. Cobras 90 CR.'}return'Tu luchador muerde el polvo. Pierdes la apuesta.'}}],
  {t:'Seguir el viaje',ef:()=>'Te marchas antes de que alguien te desafíe.'}],rICN(ICN.arena))},
 faro:(n,av)=>nodoOpciones(n,av,'RUINA','#6cc8dc','Faro abandonado','La lámpara sigue girando, aunque nadie la vigila desde hace años. En la sala de control hay un diario y repuestos de sobra.',[
  {t:'Desviar la señal del faro (−24 repuestos): '+minus(pers().n)+' pierde tu rastro',ok:P.rec.repuestos>=24,ef:()=>{dar(P,{repuestos:-24});P.amenaza=Math.max(0,P.amenaza-30);return'El faro emite tu firma en dirección contraria. La persecución baja un 30%.'}},
  {t:'Desmontar el faro',ef:()=>{const v=45+rnd(30);dar(P,{repuestos:v});return'Te llevas todo lo que se puede desatornillar: +'+v+' repuestos.'}},
  {t:'Leer el diario del farero',ef:()=>{if(Math.random()<.5){dar(P,{artefactos:1});return'Entre las páginas hay un mapa de restos antiguos. Encuentras un artefacto.'}return'«El canto vuelve cada noche. Viene de más allá de la Frontera.» Nada más.'}}],rICN(ICN.faro)),
 contrab:(n,av)=>{const objs=Object.keys(OBJETOS).filter(k=>!P.cap.objetos.includes(k)),o=objs.length?pick(objs):null,pr=Math.round(95*precioMod(P));
  nodoOpciones(n,av,'COMERCIO','#b07bff','Puerto de contrabandistas','Un hangar escondido en un asteroide. Nadie pregunta de dónde sale la mercancía.',[
   {t:'Vender un artefacto (85 CR)',ok:P.rec.artefactos>0,ef:()=>{P.rec.artefactos--;P.rec.cr+=85;return'Vendes un artefacto por 85 CR. No preguntas quién lo quiere.'}},
   ...(o?[{t:`Comprar ${OBJETOS[o].n.toLowerCase()} (${pr} CR)`,ok:P.rec.cr>=pr,ef:()=>{P.rec.cr-=pr;P.cap.objetos.push(o);return'Te llevas '+OBJETOS[o].n.toLowerCase()+'. '+OBJETOS[o].d}}]:[]),
   {t:'Llenar los depósitos: +3 combustible (45 CR)',ok:P.rec.cr>=45,ef:()=>{dar(P,{cr:-45,combustible:3});return'Combustible de origen dudoso, pero arde.'}},
   {t:'Seguir el viaje',ef:()=>'Te marchas sin hacer negocios.'}],rICN(ICN.contrab))},
 nebciega:(n,av)=>nodoOpciones(n,av,'PELIGRO','#5cd48a','Nebulosa ciega','Los sensores solo muestran ruido. Si tú no ves nada, tus perseguidores tampoco.',[
  {t:'Esconderse dentro unos días (15 créditos en comida)',ok:P.rec.cr>=15,ef:()=>{dar(P,{cr:-15});P.amenaza=Math.max(0,P.amenaza-35);return'Esperáis a oscuras. '+pers().n+' pasa de largo: −35% persecución.'}},
  {t:'Buscar restos a ciegas',ef:()=>Math.random()<.6?(dar(P,{cr:25+rnd(20),repuestos:12+rnd(12)}),'Tanteando en la niebla encuentras un pecio con cristales y repuestos.'):{combate:combateDe('emboscada',P.sector,{titulo:'Algo se mueve en la niebla'}),txt:'¡No estabas solo!',txtFin:'Los atacantes se pierden en la niebla.'}},
  {t:'Atravesarla sin parar',ef:()=>'Sales al otro lado sin novedad.'}],rICN(ICN.nebciega)),
 leviatan:(n,av)=>llegadaLeviatan(n,av)});

/* ---------- cadena del Leviatán: cuatro partes que avanzan entre partidas ---------- */
const LEV_PARTES=[
 {sector:1,req:()=>true},
 {sector:2,req:()=>true},
 {sector:3,req:()=>true},
 {sector:3,req:()=>(LEG.rec.victorias||0)>=1}];
const PREMIO_LEV=100;
/* coloca el eco en el sector que toca, una vez por partida */
function colocarLeviatan(M,s){if((P&&P.campana||CAMPANA)!==CAMPANA)return;const k=LEG.lev||0,pt=LEV_PARTES[k];if(!P||!pt||pt.sector!==s||!pt.req()||(P.flags&&P.flags.levHecho))return;
 const cand=M.nodos.filter(q=>q.col>=3&&q.col<=5&&['mercante','pecio','planeta','evento','tormenta'].includes(q.tipo));if(cand.length)pick(cand).tipo='leviatan'}
function avanzaLev(txt){LEG.lev=(LEG.lev||0)+1;P.flags=P.flags||{};P.flags.levHecho=1;guardarLegado();return txt}
function llegadaLeviatan(n,av){const k=LEG.lev||0,img=rICN(ICN.leviatan);
 if(k===0)nodoOpciones(n,av,'LEYENDA · PARTE 1 DE 4','#c8a860','Canto en el vacío','Entre las rocas flota una costilla de hueso del tamaño de un carguero. La Carta del Vacío vibra al acercarte y, por la radio, suena un canto grave y lento.',[
  {t:'Grabar el canto con la Carta',ef:()=>{dar(P,{artefactos:1});return avanzaLev('La Carta guarda el canto y se enciende un punto nuevo en ella, en la Nebulosa del Velo. Te llevas un artefacto incrustado en el hueso.')}},
  {t:'Arrancar trozos de hueso para venderlos',ef:()=>{dar(P,{cr:50});return'Sacas 50 CR. El canto se apaga a tu espalda.'}}],img);
 else if(k===1)nodoOpciones(n,av,'LEYENDA · PARTE 2 DE 4','#c8a860','Los Cantores','Una capilla flotante de los Cantores, como todos llaman a la Orden Peregrina: una secta que adora al Leviatán. Han oído que tu Carta guarda su canto y quieren escucharlo.',[
  {t:'Compartir el canto (−1 artefacto)',ok:P.rec.artefactos>=1,ef:()=>{dar(P,{artefactos:-1,cr:45});return avanzaLev('Los Cantores te enseñan a leer la Carta: el Leviatán duerme tras un muro de escamas, en la Frontera. Te regalan cristales para el viaje: +45 créditos.')}},
  {t:'Tomar la capilla por la fuerza',ef:()=>({combate:combateDe('base',P.sector,{titulo:'Capilla de los Cantores',oleadas:2,prisioneros:0}),txt:'¡Al asalto!',txtFin:'Entre los restos de la capilla encuentras sus cartas de navegación: el Leviatán duerme en la Frontera.',trasGanar:()=>avanzaLev('')})},
  {t:'Marcharse',ef:()=>'Los Cantores te ven partir en silencio.'}],img);
 else if(k===2)nodoOpciones(n,av,'LEYENDA · PARTE 3 DE 4','#c8a860','El muro de escamas','Escamas del tamaño de una fragata forman un muro a la deriva. Una patrulla de la Armada lo vigila: alguien más sabe lo que hay detrás.',[
  {t:'Abrirse paso',ef:()=>({combate:combateDe('patrulla',P.sector,{titulo:'Guardianes del muro'}),txt:'¡A por ellos!',txtFin:'Arrancas dos escamas del muro. Por la grieta se ve una luz fría que respira.',trasGanar:()=>{dar(P,{artefactos:2});const a=P.cap.armas[0];if(a)a.t=Math.min(3,a.t+1);avanzaLev('')}})},
  {t:'Dar media vuelta',ef:()=>'Hoy no. El muro seguirá ahí.'}],img);
 else if(k===3)nodoOpciones(n,av,'LEYENDA · PARTE 4 DE 4','#c8a860','El despertar','La grieta del muro se abre. Detrás, el Leviatán: un ojo del tamaño de una luna se entreabre. Su guardia de la Armada se lanza contra ti.',[
  {t:'Llegar hasta el ojo',ef:()=>({combate:combateDe('patrulla',P.sector,{titulo:'El despertar del Leviatán',oleadas:3,mult:2}),txt:'¡Por la leyenda!',txtFin:'El Leviatán te mira, canta una sola nota y vuelve a dormirse. La Carta del Vacío guarda esa nota: un eco frío que apunta más allá de la Frontera. +'+PREMIO_LEV+' de renombre.',
   trasGanar:()=>{LEG.renombre+=PREMIO_LEV;LEG.total+=PREMIO_LEV;avanzaLev('')}})},
  {t:'Dejarlo dormir',ef:()=>'Algunas leyendas es mejor no despertarlas.'}],img);
 else nodoOpciones(n,av,'LEYENDA','#c8a860','Silencio','El canto se ha apagado para siempre.',[{t:'Seguir el viaje',ef:()=>'Sigues tu rumbo.'}],img)}
const textoLev=()=>{const k=LEG.lev||0;return k>=4?'Completada: despertaste al Leviatán.':`Parte ${k+1} de 4. `+['Busca un eco extraño en el Cinturón de Kessa.','La Carta señala la Nebulosa del Velo.','La Carta señala la Frontera de la Armada.','Gana una partida y vuelve a la Frontera.'][k]};

/* ---------- reserva del mercado: armas que se desbloquean con el renombre total ---------- */
Object.assign(ARMAS,{
 arpon:{n:'Arpón con cadena',d:'Atraviesa a un enemigo y lo arrastra hacia ti.',dano:9,cd:1,alc:200,vel:360,col:'#b8c2cc',tipo:'arpon',precio:75,icono:'arpo',et:['filo','balistica'],res:150},
 vapor:{n:'Cañón de vapor',d:'Chorro de vapor a presión: quema y aparta a los enemigos.',dano:4,cd:.8,alc:110,vel:260,col:'#d8dce0',tipo:'vapor',n2:6,precio:80,icono:'vapo',et:['fuego','explosivo'],res:300}});
Object.assign(RAMAS_ARMA,{
 arpon:[{id:'triple',n:'Tres arpones',d:'Lanza tres en abanico, un 25% más flojos, y trae a quien enganchen.',mod:A=>{A.n2=3;A.dano*=.75}},
  {id:'ancla',n:'Arpón de ancla',d:'Lo que traes llega con tanta fuerza que golpea y aturde a los que tengas cerca.',mod:A=>{A.ancla=1;A.dano*=1.25}}],
 vapor:[{id:'presion',n:'Alta presión',d:'Chorro más estrecho, un 60% más largo y que empuja el doble.',mod:A=>{A.alc*=1.6;A.junto=.08;A.empuja=2;A.dano*=1.25}},
  {id:'caldera',n:'Caldera rota',d:'El vapor se queda en el suelo y escalda a quien lo pisa.',mod:A=>{A.caldera=1}}]});
Object.assign(EVOS,{
 arpon:{obj:'amuleto',n:'Arpón de leviatanes',d:'Atraviesa hasta tres enemigos y los trae a todos.',mod:A=>{A.dano*=1.45;A.perf=3;A.cd*=.85}},
 vapor:{obj:'placa',n:'Válvula abierta',d:'Suelta vapor en las cuatro direcciones y borra las balas enemigas que alcanza.',mod:A=>{A.dano*=1.1;A.valvula=1}}});
/* Arpón de ancla: al llegar, el enemigo arrastrado golpea a los que haya alrededor. Con los jefes, que no se mueven, revienta donde están */
function anclazo(e,b){if(b.hit.length>1&&b.hit[0]!==e)return;C.anclas=(C.anclas||0)+1;sfx('porrazo',e.x);C.pulsos.push({x:e.x,y:e.y,r:6,max:52,dmg:0,hit:C.en.slice(),col:'#d8c8a0'});for(const o of C.en)if(o!==e&&o.hp>0&&!o.bajo&&Math.hypot(o.x-e.x,o.y-e.y)<52+o.E.r*.5){golpe(o,b.dmg*.7,'#d8c8a0');aturdir(o,.6)}aturdir(e,.6);if(e.E.jefe)golpe(e,b.dmg*.35,'#d8c8a0')}
/* las armas de una campaña (camp) solo salen jugándola o después de ganarla */
const armaDeCampOk=k=>{const c=ARMAS[k].camp;return!c||(P&&P.campana===c)||campanaGanada(c)};
const armasLibres=()=>Object.keys(ARMAS).filter(k=>armaDeCampOk(k)&&(!ARMAS[k].res||(LEG.total||0)>=ARMAS[k].res||(LEG.planos||[]).includes(k)));
Object.assign(ICON,{
 /* arpón: asta de metal, punta con lengüetas y rollo de cadena de latón */
 arpo:[30,16,[['e',4.5,9,3.5,3.5,LAT],['e',4.5,9,1.6,1.6,VID],['p',[7,10,12,10,11,16,6,16],CUE],['r',3,6.5,20,3,GM2],['p',[22,5,29,8,22,11,23.5,8],GM4],['p',[22,5,19.5,3.5,21,6.8],GM1],['p',[22,11,19.5,12.5,21,9.2],GM1],
  ...DT([['l',3,6.8,22,6.8,.5,GM4,.85],['l',23,5.6,28.5,8,.5,'#d4d8dc',.95],['l',15,6.5,15,9.5,.5,LIN,.1],['r',17,7.5,.5,.5,GM4,.9],['e',4.5,9,2.6,2.6,'#c8a870',.7],['l',8,11,7.5,15,.5,'#6a4c38',.6],['l',10,11,9.5,15,.5,'#6a4c38',.6],['l',12,9,14,9.5,.5,RUST,.5]])]],
 /* cañón de vapor: caldera de latón, manómetro y boquilla ancha */
 vapo:[28,20,[['e',8,11,6.5,7,LAT],['p',[4,17,10,17,9,20,5,20],CUE],['r',13,8,9,5,GM2],['p',[22,6,27,5,27,16,22,15],GM3],['e',8,6,2.4,2.4,HUE],['r',25.5,7,1.5,7,'#d8f0f8',{glow:1}],['l',12,14,15,17,.8,GM1],
  ...DT([['l',3,8,6,5,.5,'#d0b078',.9],['l',2,11,14,11,.5,'#5e4a32',.25],['l',8,6,9.3,5,.5,'#a83a2e',.9],['r',7.75,5.75,.5,.5,LIN,.1],['l',13,8.3,22,8.3,.5,GM4,.8],...[0,1,2].map(i=>['l',15+i*2.5,8,15+i*2.5,13,.5,LAT2,.7]),
   ['l',22,6.3,27,5.3,.5,GM4,.8],['r',23,10,.5,.5,GM4,.9],['l',5,14,7,16,.5,RUST,.5]])]]});

/* ---------- iconos del mapa redibujados con el estilo sobrio ---------- */
Object.assign(ICN,{
 /* estación libre: núcleo, anillo de atraque, paneles solares y luces de aproximación */
 estacion:[55,40,SCN([['r',1,13,12,6,'#22303c'],['r',31,13,12,6,'#22303c'],['r',13,15,18,2,GM3],
  ['e',22,17,15,8,GM2],['e',22,17,11.5,5.6,'#14161c'],['e',22,16,7,7,GM1],['e',22,15,4.4,4.4,GM4],['l',22,9,22,1,.7,GM4],['e',22,13.6,1.6,1.6,'#6cc8dc',{glow:1}],
  ...DT([...[0,1,2].map(i=>['l',3+i*3.4,13,3+i*3.4,19,.5,'#3a5468',.7]),...[0,1,2].map(i=>['l',33+i*3.4,13,33+i*3.4,19,.5,'#3a5468',.7]),['l',1,16,13,16,.5,'#3a5468',.6],['l',31,16,43,16,.5,'#3a5468',.6],
   ['l',15.5,11,19,9.5,.5,'#b8bbc2',.9],['l',8,17,36,17,.5,GM3,.2],...[0,1,2,3,4,5,6,7].map(i=>{const a=i*Math.PI/4;return['r',22+Math.cos(a)*13.2-.3,17+Math.sin(a)*6.8-.3,.6,.6,i%2?ENG:'#ffd99a',1]}),
   ['r',21.7,.6,.6,.6,'#ff5a4a',1],['l',20,20,24,20,.5,GM3,.2]])],1.25)],
 /* señal desconocida: baliza a la deriva con ondas de radio */
 evento:[32,32,SCN([['e',12,13,4,5.4,GM2],['e',12,12,2.6,3.6,GM1],['l',12,8,12,2,.6,GM4],['e',12,14.4,1.2,1.2,ENG,{glow:1}],
  ...DT([['e',12,2,1,1,'#ffd99a',1],...[[5.5,.95],[8.5,.8],[11.5,.6]].flatMap(([r,t])=>[...Array.from({length:7},(_,i)=>{const a=-2.6+i*.35;return['r',12+Math.cos(a)*r-.25,9+Math.sin(a)*r-.25,.5,.5,'#c8a860',t]}),...Array.from({length:7},(_,i)=>{const a=-.54-i*.35;return['r',12+Math.cos(a)*r-.25,9+Math.sin(a)*r-.25,.5,.5,'#c8a860',t]})]),
   ['l',10,10,10.5,16,.5,'#b8bbc2',.8],['r',11.5,17,1,.5,GM3,.2]])],1.33)],
 /* tormenta iónica: nube densa con descargas violetas */
 tormenta:[36,32,[['e',18,15,16,10,'#262636'],['e',11,12,9,7,'#30304a'],['e',25,11,9,7,'#2c2c44'],['e',18,18,11,6,'#20202e'],
  ['l',17,13,13,21,1.1,'#b48aff',{glow:1}],['l',13,21,17,20,1,'#b48aff',{glow:1}],['l',17,20,14,29,1,'#b48aff',{glow:1}],['l',24,10,27,16,.5,'#8a6aff',{glow:1}],
  ...DT([['l',4,13,10,8,.5,'#4a4a68',.8],['l',18,6,26,5,.5,'#4a4a68',.8],['e',11,11,5,3,'#3a3a58',.4],['r',8,17,.6,.6,'#dcc8ff',1],['r',27,19,.6,.6,'#dcc8ff',1],['r',21,25,.6,.6,'#dcc8ff',1],['r',30,8,.6,.6,'#dcc8ff',.8]])]],
 /* mercado negro: escotilla escondida en una roca, con un letrero de neón */
 negro:[36,30,[['e',18,18,17,11,'#332d2e'],['e',16,15,12,7,'#413a3a'],['e',18,19,7,4,'#121014'],['r',9,6,18,4,'#18121c'],['r',10,7,16,2,'#b07bff',{glow:1}],['l',27,10,30,3,.6,GM4],
  ...DT([['l',4,16,12,10,.5,'#6a5e5c',.9],['e',8,22,2,1,'#221c1e',.2],['e',29,23,2.4,1,'#221c1e',.2],['r',15,18.4,1,1,ENG,1],['r',21,19.4,1,1,ENG,1],['r',17.5,20.6,1,.8,'#b07bff',1],
   ...[0,1,2,3].map(i=>['r',12+i*3.6,7.6,1,.8,'#18121c',0]),['r',29.7,2.6,.6,.6,'#ff5a4a',1],['l',24,24,28,22,.5,RUST,.4]])]],
 /* astillero: grúa de pórtico con un casco a medio montar y chispas de soldadura */
 astillero:[44,32,[['r',3,3,4,27,GM2],['r',37,3,4,27,GM2],['r',3,3,38,3.4,GM1],['l',30,6,30,12,.6,GM4],['r',27.5,12,5,2,HAZ],
  ['p',[14,28,15,14,22,9,29,14,30,28],'#2a2c32'],...[0,1,2,3,4].map(i=>['l',15,26-i*3,29,26-i*3,.8,GM3]),['l',22,10,22,28,.8,GM3],['r',20,17,4,4,'#ffb35a',{glow:1}],
  ...DT([...[0,1,2,3,4].map(i=>['l',3,7+i*5,7,11+i*5,.5,GM3,.25]),...[0,1,2,3,4].map(i=>['l',37,7+i*5,41,11+i*5,.5,GM3,.25]),['l',3,3,41,3,.5,'#b8bbc2',.9],...[0,1,2,3,4,5,6].map(i=>['r',8+i*4.4,4.2,1,1,'#ffd99a',.9]),
   ['r',17,15,.6,.6,'#ffe8b0',1],['r',25,19,.6,.6,'#ffe8b0',1],['r',19,22,.6,.6,'#ffe8b0',1],['r',2,29,40,1,HAZ,.6],['r',5,30,2,.5,'#ff5a4a',1],['r',37,30,2,.5,'#6aff9a',1]])]],
 /* refugio pirata: casetas sobre un asteroide, farolillos rojos y bandera */
 refugio:[46,34,[['e',23,24,22,10,'#3e3634'],['e',21,21,17,6,'#4a4240'],['r',9,13,9,8,GM3],['p',[8,13,13.5,8,19,13],'#3a2a24'],['r',21,10,12,11,'#3a3a3a'],['r',34,14,7,7,GM3],
  ['l',27,10,27,1,.7,GM4],['p',[27,1,35,2.6,27,5],'#6a1e22'],['r',11,15,2,2,'#ff7a4a',{glow:1}],['r',24,13,2,2,'#ffb35a',{glow:1}],['r',29,13,2,2,'#ffb35a',{glow:1}],['r',36,16,2,2,'#ff7a4a',{glow:1}],
  ...DT([['l',4,22,14,17,.5,'#7a6e6a',.9],['e',10,28,3,1.4,'#2a2422',.2],['e',36,28,3.4,1.6,'#2a2422',.2],['r',21,10,12,.5,'#6a6a6a',.8],['l',18,18,21,18,.5,'#6a5a4a',.6],['l',33,17,34,17,.5,'#6a5a4a',.6],
   ['r',29,1.8,3,.6,'#c8b890',.8],['l',12,23,18,21,.5,RUST,.5],['l',30,24,34,22,.5,RUST,.45]])]],
 /* lugarteniente: insignia de metal con sables cruzados sobre un círculo rojo */
 elite:[36,36,[['p',[18,1,33,9.5,33,26.5,18,35,3,26.5,3,9.5],GM3],['p',[18,4,30,11,30,25,18,32,6,25,6,11],'#2a1c1e'],['e',18,18,9,9,'#5a1a1e'],['e',18,18,7.4,7.4,'#3a1416'],
  ['l',9,27,27,9,1.4,GM4],['l',27,27,9,9,1.4,GM4],['r',8,25,4,4,LAT],['r',24,25,4,4,LAT],['e',18,18,3.4,3.4,'#b4a888'],['r',16.6,17,1.1,1.1,'#2a1c1e'],['r',18.4,17,1.1,1.1,'#2a1c1e'],['e',18,13,1,1,'#ff4a3a',{glow:1}],
  ...DT([['l',18,1,3,9.5,.5,'#9da0a8',.9],['l',3,9.5,3,26.5,.5,'#8a8d96',.8],['l',33,9.5,33,26.5,.5,GM2,.2],['l',10,26,26,10,.5,'#d4d8dc',.9],['l',26,26,10,10,.5,'#d4d8dc',.7],
   ...Array.from({length:12},(_,i)=>{const a=i*Math.PI/6;return['r',18+Math.cos(a)*8.2-.25,18+Math.sin(a)*8.2-.25,.5,.5,'#8a2e2e',.8]}),['r',16.4,20,3.2,.8,'#2a1c1e',.2]])]]
});
