/* Capitán del vacío: datos de juego (valores de equilibrio en un solo sitio) */

/* ---------- capitanes ---------- */
const CAPITANES={
 varo:{n:'Capitán Varo',d:'El de siempre. Equilibrado, con pistola de plasma.',map:{},vida:32,vel:84,arma:'pistola',coste:0,bonus:{}},
 nera:{n:'Nera la Roja',d:'Abordadora nata: +15% daño y empieza con sable. Menos vida.',map:{'#a8323e':'#2a2a34','#8f2a36':'#1a1a24','#2b3a7a':'#a8283e','#1a2350':'#7a1a2a','#6b3d2a':'#c8324e'},vida:26,vel:88,arma:'sable',coste:0,bonus:{dano:.15}},
 ilse:{n:'Ilse la Contrabandista',d:'Rápida y con contactos: +20% créditos, +60 créditos al empezar y escopeta.',map:{'#a8323e':'#2a7a7a','#8f2a36':'#1f5a5a','#2b3a7a':'#1a3a3a','#6b3d2a':'#e8d8a8'},vida:28,vel:96,arma:'escopeta',coste:30,bonus:{suerte:.2,cr:60}},
 marrow:{n:'Doc Marrow',d:'Viejo cirujano de la Armada: regenera vida y cura a la tripulación entre saltos.',map:{'#a8323e':'#dfe4f3','#8f2a36':'#a8b0cc','#2b3a7a':'#3a8a5a','#1a2350':'#1f5a3a','#6b3d2a':'#a8a8b4'},vida:30,vel:82,arma:'rifle',coste:80,bonus:{regen:.6,curaSalto:1}}
};

/* ---------- armas del capitán (disparan solas, como en un arena de oleadas) ---------- */
const ARMAS={
 pistola:{n:'Pistola de plasma',d:'Disparo fiable a media distancia.',dano:5,cd:.42,alc:210,vel:320,col:'#5ce1ff',tipo:'bala',precio:40,icono:'pist'},
 escopeta:{n:'Escopeta de clavos',d:'Cinco perdigones en abanico. Brutal de cerca.',dano:3,cd:.95,alc:140,vel:300,col:'#ffd34d',tipo:'abanico',n2:5,precio:60,icono:'esco'},
 sable:{n:'Sable de abordaje',d:'Tajo en arco que golpea a todo lo que tengas delante.',dano:10,cd:.62,alc:42,col:'#dfe4f3',tipo:'tajo',precio:55,icono:'garf'},
 rifle:{n:'Rifle de riel',d:'Lento pero atraviesa a varios enemigos.',dano:15,cd:1.25,alc:320,vel:520,col:'#b07bff',tipo:'bala',perf:3,precio:85,icono:'rifl'},
 llamas:{n:'Lanzallamas',d:'Chorro continuo de corto alcance que quema en cono.',dano:2,cd:.09,alc:85,vel:200,col:'#ff9a3c',tipo:'llama',precio:75,icono:'llam'},
 granada:{n:'Lanzagranadas',d:'Proyectil que explota en área.',dano:12,cd:1.5,alc:190,vel:220,col:'#5cff9a',tipo:'granada',area:38,precio:95,icono:'gran'}
};
const TIER=['','I','II','III'];
const armaStat=(a)=>{const A=ARMAS[a.id],t=a.t||1;return{...A,dano:A.dano*(1+.65*(t-1)),cd:A.cd*(1-.13*(t-1))}};

/* ---------- objetos (estadísticas para el resto de la partida) ---------- */
const OBJETOS={
 armadura:{n:'Peto de placas',d:'+8 vida máxima.',ef:{vidaMax:8},precio:45,c:'#9aa3d4',icono:'bli'},
 botas:{n:'Botas magnéticas',d:'+10% velocidad.',ef:{velP:.1},precio:40,c:'#9aa3d4',icono:'bota'},
 mira:{n:'Mira cibernética',d:'+8% probabilidad de crítico.',ef:{crit:.08},precio:55,c:'#5ce1ff',icono:'mira'},
 cargador:{n:'Cargador rápido',d:'+12% cadencia de todas las armas.',ef:{cadencia:.12},precio:60,c:'#5ce1ff',icono:'carg'},
 iman:{n:'Imán de botín',d:'Recoges el botín desde más lejos.',ef:{iman:45},precio:30,c:'#9aa3d4',icono:'iman'},
 placa:{n:'Placa reactiva',d:'Recibes 1 de daño menos por golpe.',ef:{armadura:1},precio:65,c:'#b07bff',icono:'esc'},
 estim:{n:'Estimulantes',d:'Regeneras 0,4 de vida por segundo.',ef:{regen:.4},precio:60,c:'#b07bff',icono:'esti'},
 amuleto:{n:'Diente de leviatán',d:'+15% daño.',ef:{dano:.15},precio:80,c:'#ff9a3c',icono:'amul'},
 talisman:{n:'Doblón de la suerte',d:'+15% botín.',ef:{suerte:.15},precio:50,c:'#ff9a3c',icono:'dobl'}
};

/* ---------- mejoras al subir de nivel en combate (elige 1 de 3) ---------- */
const MEJORAS=[
 {id:'vida',n:'Aguante',d:'+5 vida máxima y te curas 5.',ef:{vidaMax:5}},
 {id:'dano',n:'Puntería',d:'+10% daño.',ef:{dano:.1}},
 {id:'cad',n:'Gatillo fácil',d:'+10% cadencia.',ef:{cadencia:.1}},
 {id:'vel',n:'Pies ligeros',d:'+8% velocidad.',ef:{velP:.08}},
 {id:'crit',n:'Ojo de pirata',d:'+6% crítico.',ef:{crit:.06}},
 {id:'iman',n:'Codicia',d:'+35 alcance de recogida.',ef:{iman:35}},
 {id:'regen',n:'Piel dura',d:'+0,3 vida por segundo.',ef:{regen:.3}},
 {id:'alc',n:'Brazo largo',d:'+12% alcance de las armas.',ef:{alcance:.12}},
 {id:'arm',n:'Cuero curtido',d:'Recibes 1 de daño menos.',ef:{armadura:1}},
 {id:'suerte',n:'Olfato de botín',d:'+10% botín.',ef:{suerte:.1}}
];

/* ---------- roles de tripulación ---------- */
const ROLES={
 artillera:{n:'Artillera',col:'#ff9a3c',d:'Ráfagas de 3 disparos.',dano:4,cd:1.1,alc:180,arma:0,nave:'+1 daño del cañón',ramas:[{id:'franco',n:'Francotiradora',d:'+60% alcance y +3 daño'},{id:'metra',n:'Ametralladora',d:'+2 disparos por ráfaga'}]},
 mecanico:{n:'Mecánico',col:'#7ad48c',d:'Te repara 1 de vida cada 3 s. Reparar cazas cuesta un 30% menos.',dano:3,cd:.6,alc:170,arma:1,nave:'Repara el casco durante el duelo',ramas:[{id:'soldador',n:'Soldador',d:'Repara 2 cada 3 s'},{id:'armero',n:'Armero',d:'+10% daño de tus armas'}]},
 medica:{n:'Médica',col:'#b07bff',d:'Cura a la tripulación en combate y sus heridas tras cada abordaje.',dano:2,cd:.7,alc:170,arma:2,nave:'',ramas:[{id:'cirujana',n:'Cirujana',d:'También te cura 1 cada 3 s'},{id:'quimica',n:'Química',d:'Sus disparos salpican en área'}]},
 abordador:{n:'Abordador',col:'#d49a6a',d:'Cuerpo a cuerpo: golpea fuerte y empuja.',dano:9,cd:.8,alc:34,arma:3,nave:'',ramas:[{id:'rompe',n:'Rompecráneos',d:'+6 daño'},{id:'muro',n:'Muro',d:'+25 vida'}]},
 tirador:{n:'Tirador',col:'#5ce1ff',d:'Disparo lento y fuerte que atraviesa.',dano:12,cd:1.6,alc:260,arma:-1,nave:'+1 daño de las torretas',ramas:[{id:'halcon',n:'Ojo de halcón',d:'+50% daño'},{id:'cazar',n:'Cazarrecompensas',d:'+20% créditos'}]},
 piloto:{n:'Piloto',col:'#ffd34d',d:'En el duelo de naves, tus cazas hacen +25% daño.',dano:3,cd:.5,alc:170,arma:0,nave:'Cazas +25% daño',ramas:[{id:'as',n:'As del vacío',d:'Cazas +25% daño extra'},{id:'navegante',n:'Navegante',d:'La persecución avanza menos'}]}
};
/* plantillas de tripulantes: arte = índice de CREWP o función, mapa = recoloreado */
const TRIPS={
 rook:{n:'Rook Vashti',rol:'artillera',arte:0,map:{},sueldo:6,precio:70},
 ondo:{n:'Ondo Pell',rol:'mecanico',arte:1,map:{},sueldo:5,precio:60},
 ixa:{n:'Ixa',rol:'medica',arte:2,map:{},sueldo:7,precio:80},
 brask:{n:'Brask',rol:'abordador',arte:3,map:{},sueldo:6,precio:70},
 zek:{n:'Zek',rol:'tirador',arte:'tir',map:{'#2a6a9a':'#c8324e','#1a4a7a':'#a8283e'},sueldo:4,precio:45},
 dalla:{n:'Dalla Voss',rol:'piloto',arte:0,map:{'#8a2a3a':'#e8d8a8','#7a4a2a':'#2a2a34','#2e4a3a':'#3a2c44','#ffb04a':'#ff4d6d'},sueldo:8,precio:90},
 sira:{n:'Sira Quell',rol:'artillera',arte:0,map:{'#8a2a3a':'#2a2a34','#7a4a2a':'#3a5a8a','#ffb04a':'#5cff9a'},sueldo:6,precio:70},
 kel:{n:'Kel Morrow',rol:'mecanico',arte:1,map:{'#a8a8b4':'#6b3d2a','#6a7088':'#7a4a2a','#8a5a34':'#3a3a4a'},sueldo:5,precio:60},
 tuli:{n:'Tuli',rol:'medica',arte:2,map:{'#4a3488':'#2a6a5a','#6a4aae':'#3a8a7a','#8fd4b4':'#e8a87c','#3a2a5a':'#1a3a3a'},sueldo:7,precio:80},
 gorm:{n:'Gorm',rol:'abordador',arte:3,map:{'#c98e5e':'#7a5a4a','#ff4d6d':'#5ce1ff','#2a2a34':'#3a2418'},sueldo:6,precio:70},
 vex:{n:'Vex',rol:'tirador',arte:'tir',map:{'#2a6a9a':'#3a3040','#1a4a7a':'#2a2030','#e6e0d0':'#a8b0cc'},sueldo:6,precio:65},
 pip:{n:'Pip',rol:'piloto',arte:1,map:{'#a8a8b4':'#ffd34d','#6a7088':'#3a5a8a','#8a5a34':'#3a5a8a'},sueldo:7,precio:80}
};
const COMBOS=[
 {a:'artillera',b:'mecanico',n:'Fuego sostenido',d:'La artillera dispara una bala más por ráfaga.'},
 {a:'medica',b:'abordador',n:'Carnicero y cirujana',d:'Cada golpe del abordador te cura 1.'},
 {a:'tirador',b:'artillera',n:'Fuego cruzado',d:'Ambos hacen +3 daño.'},
 {a:'piloto',b:'mecanico',n:'Equipo de pista',d:'En el duelo, los cazas se reparan solos.'}
];

/* ---------- nave ---------- */
const RANURAS=[
 {k:'canon',n:'Cañón de proa',ef:['','Láser simple','Láser pesado: +2 daño','Triple cañón'],cost:[0,0,[150,15],[280,30]]},
 {k:'torretas',n:'Torretas laterales',ef:['Sin torretas','1 torreta automática','2 torretas automáticas'],cost:[[130,12],[200,24]]},
 {k:'motor',n:'Motor',ef:['','Motor estándar','Postquemador: más velocidad','Motor de fusión: mucha más velocidad'],cost:[0,0,[120,10],[240,25]]},
 {k:'escudo',n:'Escudo deflector',ef:['Sin escudo','Bloquea un golpe, recarga en 8 s','Recarga en 6 s','Recarga en 4 s'],cost:[[120,12],[220,22],[320,35]]},
 {k:'blindaje',n:'Blindaje de casco',ef:['Casco básico','Placas laterales: +15 casco','Casco dorado: +30 casco'],cost:[[110,15],[230,30]]},
 {k:'garfio',n:'Garfio de abordaje',ef:['Sin garfio','La persecución avanza menos y ganas piezas extra en los abordajes'],cost:[[160,20]]}
];
const SALAS=[
 {k:'camarotes',n:'Camarotes',ef:['','3 tripulantes','5 tripulantes','7 tripulantes'],cost:[0,0,[100,10],[200,22]]},
 {k:'esclusa',n:'Esclusa de abordaje',ef:['','1 tripulante te acompaña','2 tripulantes te acompañan','3 tripulantes te acompañan'],cost:[0,0,[140,14],[260,28]]},
 {k:'armeria',n:'Armería',ef:['','2 armas a la vez','3 armas a la vez','4 armas a la vez'],cost:[0,0,[150,16],[260,30]]},
 {k:'bodega',n:'Bodega',ef:['','Botín normal','Botín +20%','Botín +40%'],cost:[0,0,[90,10],[180,20]]},
 {k:'enfermeria',n:'Enfermería',ef:['Sin enfermería','Curas 30% de vida tras cada combate','Curas toda la vida y las heridas'],cost:[[80,8],[160,18]]},
 {k:'puente',n:'Puente',ef:['','Persecución normal','Persecución −25%','Persecución −50%'],cost:[0,0,[110,10],[220,22]]}
];
const cascoMax=P=>{const d=SHIPS.find(s=>s.id===P.nave.id);return 40+d.st.Casco*15+P.nave.up.blindaje*15};
const capTrip=P=>[0,3,5,7][P.nave.salas.camarotes];
const capArmas=P=>1+P.nave.salas.armeria;
const capGrupo=P=>P.nave.salas.esclusa;
const capHangar=P=>SHIPS.find(s=>s.id===P.nave.id).st.Hangar;

/* ---------- enemigos ---------- */
const ENEM={
 pir:{k:'pir',vida:12,vel:40,dano:3,xp:1,ia:'melee',r:12},
 tir:{k:'tir',vida:10,vel:34,dano:3,xp:1,ia:'tirador',r:12,cd:2.2,dist:120},
 bruto:{k:'bruto',vida:45,vel:26,dano:6,xp:4,ia:'melee',r:18},
 dron:{k:'dron',vida:6,vel:56,dano:2,xp:1,ia:'melee',r:11,vuela:1},
 bug:{k:'bug',vida:10,vel:46,dano:3,xp:1,ia:'melee',r:13},
 caza:{k:'caza',vida:12,vel:64,dano:4,xp:1,ia:'melee',r:13,nave:1},
 caza2:{k:'caza2',vida:12,vel:58,dano:3,xp:1,ia:'tirador',r:13,nave:1,cd:2,dist:150},
 fragata:{k:'fragata',vida:70,vel:30,dano:6,xp:6,ia:'tirador',r:24,nave:1,cd:1.4,dist:170,rafaga:3},
 ojo:{k:'ojo',vida:420,vel:38,dano:6,xp:30,ia:'jefe_ojo',r:26,jefe:1,n:'OJO ROJO, REY PIRATA'},
 reina:{k:'reina',vida:620,vel:24,dano:7,xp:30,ia:'jefe_reina',r:34,jefe:1,n:'LA REINA DEL ENJAMBRE'},
 acorazado:{k:'acorazado',vida:900,vel:18,dano:8,xp:30,ia:'jefe_acor',r:52,jefe:1,nave:1,n:'ACORAZADO DEL ALMIRANTE'}
};

/* ---------- sectores ---------- */
const SECTORES=[
 {n:'Cinturón de Kessa',d:'Rocas, chatarreros y la banda de Ojo Rojo.',planeta:'rojo',pc:['#a8664a','#8a4a3a','#c27a5a'],jefe:'ojo'},
 {n:'Nebulosa del Velo',d:'Hielo, niebla iónica y algo que anida en los planetas.',planeta:'hielo',pc:['#6a9ac8','#4a7aa8','#9ac8e8'],jefe:'reina'},
 {n:'Frontera de la Armada',d:'Patrullas, minas y el Acorazado del Almirante.',planeta:'selva',pc:['#5a9a5a','#3a7a4a','#8ac87a'],jefe:'acorazado'}
];
const TIPOS={
 estacion:{n:'Estación libre',t:'TIENDA',col:'#5ce1ff',d:'Comercio, reparaciones, contratar tripulación y curar heridas.'},
 mercante:{n:'Carguero mercante',t:'ABORDAJE',col:'#ffd34d',d:'Abordaje a pie. Créditos y piezas. Pocos guardias.'},
 pecio:{n:'Pecio a la deriva',t:'LIMPIEZA',col:'#9aa3d4',d:'Duelo de naves entre restos. Chatarra y piezas.'},
 planeta:{n:'Planeta',t:'DESEMBARCO',col:'#ff9a3c',d:'Desembarco. Mineral y artefactos. Fauna hostil.'},
 base:{n:'Base pirata',t:'ASALTO',col:'#ff4d6d',d:'Asalto difícil. Mucho botín y prisioneros.'},
 evento:{n:'Señal desconocida',t:'EVENTO',col:'#b07bff',d:'Algo pasa ahí. No se sabe qué.'},
 jefe:{n:'Jefe del sector',t:'JEFE',col:'#ff4d6d',d:'El final del sector. Si ganas, saltas al siguiente.'}
};
/* combate según tipo de nodo y sector */
function combateDe(tipo,s,extra={}){
 const sec=SECTORES[s-1];
 const C={
  mercante:{modo:'A',fondo:'cubierta',oleadas:3,dur:20,en:{pir:3,dron:1,tir:s>1?1:0},botin:'cr',titulo:'Abordaje al carguero',obj:1},
  base:{modo:'A',fondo:'base',oleadas:4,dur:22,en:{pir:3,tir:2,bruto:s>1?1:.5,dron:1},botin:'cr',titulo:'Asalto a la base pirata',mult:1.6,prisioneros:1},
  pecio:{modo:'B',fondo:'espacio',oleadas:3,dur:20,en:{caza:2,caza2:1,fragata:s>2?.3:0},botin:'chatarra',titulo:'Limpieza del pecio',rocas:7},
  planeta:{modo:'C',fondo:sec.planeta,oleadas:3,dur:20,en:{bug:4,dron:s>1?1:0},botin:'mineral',titulo:'Desembarco planetario',geiser:1},
  emboscada:{modo:'B',fondo:'nebulosa',oleadas:2,dur:20,en:{caza:2,caza2:2,fragata:s>1?.5:0},botin:'chatarra',titulo:'¡Emboscada!',rocas:3},
  defensa:{modo:'A',fondo:'cubierta',oleadas:2,dur:18,en:{pir:3,tir:1},botin:'cr',titulo:'Defiende tu nave'},
  jefe:[{modo:'A',fondo:'base',oleadas:1,dur:999,en:{pir:3,tir:1},jefe:'ojo',botin:'cr',titulo:'Ojo Rojo'},
        {modo:'C',fondo:sec.planeta,oleadas:1,dur:999,en:{bug:1},jefe:'reina',botin:'mineral',titulo:'La Reina del Enjambre',geiser:1},
        {modo:'B',fondo:'nebulosa',oleadas:1,dur:999,en:{caza:2,caza2:1},jefe:'acorazado',botin:'chatarra',titulo:'El Acorazado del Almirante',rocas:2}][s-1]
 }[tipo];
 return{...C,sector:s,tipo,...extra}
}

/* ---------- eventos ---------- */
/* cada opción: t (texto), si (condición), ef (función que devuelve texto de resultado y puede lanzar combate) */
const EVENTOS=[
 {id:'socorro',t:'Señal de socorro',d:'Una lanzadera dañada pide ayuda. Podría ser una trampa.',op:[
  {t:'Acercarse a ayudar',ef:P=>Math.random()<.55?(dar(P,{cr:40+rnd(40)}),cambiaRep(P,'mercantes',5),'Eran comerciantes. Te pagan con lo que llevan.'):{combate:'emboscada',txt:'¡Era una trampa pirata!'}},
  {t:'Seguir de largo',ef:()=>'Te alejas. La señal se apaga al rato.'}]},
 {id:'mercader',t:'Mercader ambulante',d:'Un viejo carguero ofrece trueques.',op:[
  {t:'Cambiar 10 mineral por 3 combustible',si:P=>P.rec.mineral>=10,ef:P=>(dar(P,{mineral:-10,combustible:3}),'Trato hecho.')},
  {t:'Comprar 6 raciones por 20 créditos',si:P=>P.rec.cr>=20,ef:P=>(dar(P,{cr:-20,raciones:6}),'La comida huele raro, pero alimenta.')},
  {t:'Despedirse',ef:()=>'El mercader se encoge de hombros.'}]},
 {id:'patrulla',t:'Patrulla de la Armada',d:'Una corbeta de la Armada te ordena detenerte para una inspección.',op:[
  {t:'Pagar la "tasa" (50 créditos)',si:P=>P.rec.cr>=50,ef:P=>(dar(P,{cr:-50}),cambiaRep(P,'armada',5),'Te dejan pasar con una sonrisa.')},
  {t:'Dejarse inspeccionar',si:P=>P.rep.armada>=0,ef:P=>Math.random()<.6?(cambiaRep(P,'armada',5),dar(P,{combustible:1}),'Todo en orden. Hasta te regalan combustible.'):(dar(P,{piezas:-Math.min(P.rec.piezas,8)}),'Requisan parte de tus piezas.')},
  {t:'Huir a toda máquina',ef:P=>{cambiaRep(P,'armada',-10);return{combate:'emboscada',txt:'La corbeta abre fuego.'}}}]},
 {id:'capsula',t:'Cápsula de prisioneros',d:'Una cápsula de escape con prisioneros de los piratas, medio congelados.',op:[
  {t:'Reclutar a uno',si:P=>P.trip.length<capTrip(P),ef:P=>{const c=nuevoTrip(P,null,25);return c.n+' se une a la tripulación, aunque no confía en ti.'}},
  {t:'Llevarlos a puerto',ef:P=>(cambiaRep(P,'mercantes',8),moral(P,8),'La tripulación aprueba la decisión. +moral.')},
  {t:'Venderlos a los piratas',ef:P=>(dar(P,{cr:70}),cambiaRep(P,'piratas',10),moral(P,-15),'Dinero fácil. La tripulación te mira mal.')}]},
 {id:'tormenta',t:'Tormenta de iones',d:'Una tormenta bloquea la ruta más corta.',op:[
  {t:'Atravesarla',ef:P=>{const d=8+rnd(10);P.nave.casco=Math.max(1,P.nave.casco-d);return'El casco cruje: −'+d+' casco.'}},
  {t:'Rodearla (−1 combustible)',si:P=>P.rec.combustible>=1,ef:P=>(dar(P,{combustible:-1}),'Rodeas la tormenta sin daños.')}]},
 {id:'cofre',t:'Contenedor a la deriva',d:'Un contenedor sellado flota entre restos.',op:[
  {t:'Abrirlo',ef:P=>{if(Math.random()<.65){const c=40+rnd(50),p=4+rnd(8);dar(P,{cr:c,piezas:p});return'Dentro hay '+c+' créditos y '+p+' piezas.'}const d=10;P.nave.casco=Math.max(1,P.nave.casco-d);return'¡Estaba minado! −'+d+' casco.'}},
  {t:'Remolcarlo y venderlo',ef:P=>(dar(P,{cr:25}),'Lo vendes sin abrir por 25 créditos.')}]},
 {id:'taberna',t:'Taberna del asteroide',d:'Un antro excavado en la roca. Música, humo y apuestas.',op:[
  {t:'Apostar 30 créditos',si:P=>P.rec.cr>=30,ef:P=>Math.random()<.48?(dar(P,{cr:40}),'¡Ganas! +40 créditos.'):(dar(P,{cr:-30}),'Pierdes. La casa siempre gana.')},
  {t:'Ronda para la tripulación (20 créditos)',si:P=>P.rec.cr>=20,ef:P=>(dar(P,{cr:-20}),moral(P,15),'La tripulación brinda por su capitán. +moral.')},
  {t:'Buscar reclutas',si:P=>P.trip.length<capTrip(P),ef:P=>{const c=nuevoTrip(P,null,60);return c.n+' ('+ROLES[c.rol].n.toLowerCase()+') se apunta.'}}]},
 {id:'motin',t:'Rumores de motín',d:'La tripulación murmura en los pasillos. Están hartos.',si:P=>P.trip.length>0&&moralMedia(P)<55,op:[
  {t:'Pagarles un extra (40 créditos)',si:P=>P.rec.cr>=40,ef:P=>(dar(P,{cr:-40}),moral(P,20),'El dinero calma los ánimos.')},
  {t:'Arenga del capitán',ef:P=>Math.random()<.5?(moral(P,15),'Tu discurso les convence. +moral.'):(moral(P,-10),'Nadie se lo cree. −moral.')},
  {t:'Mano dura',ef:P=>{const c=[...P.trip].sort((a,b)=>a.moral-b.moral)[0];P.trip=P.trip.filter(x=>x!==c);moral(P,5);return c.n+' acaba en una cápsula de escape. El resto obedece.'}}]},
 {id:'contrab',t:'Contrabandistas',d:'Una nave sin bandera ofrece piezas a buen precio.',op:[
  {t:'Comprar 10 piezas por 35 créditos',si:P=>P.rec.cr>=35,ef:P=>(dar(P,{cr:-35,piezas:10}),'Piezas de dudosa procedencia, pero funcionan.')},
  {t:'Robarles la carga',ef:P=>{cambiaRep(P,'piratas',-5);return{combate:'mercante',txt:'¡Al abordaje!'}}},
  {t:'Ignorarlos',ef:()=>'Cada uno a lo suyo.'}]},
 {id:'anomalia',t:'Anomalía gravitatoria',d:'Los sensores detectan una lectura imposible.',op:[
  {t:'Investigar',ef:P=>Math.random()<.6?(dar(P,{mineral:8+rnd(8),artefactos:1}),'Encuentras un artefacto antiguo y mineral.'):(dar(P,{combustible:-Math.min(P.rec.combustible,2)}),'La anomalía te escupe lejos: −2 combustible.')},
  {t:'Mantener la distancia',ef:()=>'Mejor no tentar a la suerte.'}]},
 {id:'taller',t:'Taller abandonado',d:'Una estación de reparaciones sin nadie dentro. Las máquinas aún funcionan.',op:[
  {t:'Reparar el casco',ef:P=>{const m=cascoMax(P),c=Math.round(m*.35);P.nave.casco=Math.min(m,P.nave.casco+c);return'+'+c+' casco.'}},
  {t:'Reparar los cazas',ef:P=>{P.flota.forEach(f=>f.hp=fmax(f));return'Todos tus cazas quedan como nuevos.'}},
  {t:'Desmontar piezas',ef:P=>(dar(P,{piezas:10,chatarra:20}),'+10 piezas y +20 chatarra.')}]},
 {id:'abordado',t:'¡Te abordan!',d:'Piratas de Ojo Rojo se han enganchado a tu casco y entran por la esclusa.',op:[
  {t:'Defender la nave',ef:()=>({combate:'defensa',txt:'¡Todos a sus puestos!'})},
  {t:'Sellar la bodega y entregar parte del botín',ef:P=>{const c=Math.round(P.rec.cr*.25);dar(P,{cr:-c});return'Se llevan '+c+' créditos y se marchan.'}}]}
];
const rnd=n=>Math.random()*n|0;
const pick=a=>a[Math.random()*a.length|0];
function pesoAl(o){const t=Object.values(o).reduce((a,b)=>a+b,0);let r=Math.random()*t;for(const k in o){r-=o[k];if(r<=0)return k}return Object.keys(o)[0]}
