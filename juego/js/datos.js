/* La Sombra del Leviatán: datos de juego (valores de equilibrio en un solo sitio) */

/* ---------- capitanes ---------- */
const CAPITANES={
 varo:{n:'Capitán Varo',d:'El de siempre. Equilibrado, con pistola de plasma.',map:{},vida:32,vel:84,arma:'pistola',coste:0,bonus:{},hab:'embestida'},
 nera:{n:'Nera la Roja',fem:1,d:'Abordadora nata: +15% daño, recibe 1 de daño menos y empieza con sable.',map:{'#a8323e':'#2a2a34','#8f2a36':'#1a1a24','#2b3a7a':'#a8283e','#1a2350':'#7a1a2a','#6b3d2a':'#c8324e'},vida:32,vel:88,arma:'sable',coste:0,bonus:{dano:.15,armadura:1},hab:'torbellino'},
 ilse:{n:'Ilse la Contrabandista',fem:1,d:'Rápida y con contactos: +20% créditos, +60 créditos al empezar y escopeta.',map:{'#a8323e':'#2a7a7a','#8f2a36':'#1f5a5a','#2b3a7a':'#1a3a3a','#6b3d2a':'#e8d8a8'},vida:28,vel:96,arma:'escopeta',coste:30,bonus:{suerte:.2,cr:60},hab:'humo'},
 marrow:{n:'Doc Marrow',d:'Viejo cirujano de la Armada: regenera vida y cura a la tripulación entre saltos.',map:{'#a8323e':'#dfe4f3','#8f2a36':'#a8b0cc','#2b3a7a':'#3a8a5a','#1a2350':'#1f5a3a','#6b3d2a':'#a8a8b4'},vida:30,vel:82,arma:'rifle',coste:80,bonus:{regen:.15,curaSalto:1},hab:'inyeccion'}
};

/* ---------- habilidad activa (Espacio o botón táctil) ---------- */
const HAB={
 embestida:{n:'Embestida',d:'Carga rápida en la dirección en la que te mueves: atraviesa y golpea a todo lo que encuentra. Eres invulnerable mientras cargas.',cd:4},
 torbellino:{n:'Torbellino',d:'Giro con el sable que golpea y empuja a todo lo que te rodea.',cd:5},
 humo:{n:'Bomba de humo',d:'Saltas hacia atrás y dejas una nube que ralentiza y despista a los enemigos.',cd:6},
 inyeccion:{n:'Inyección',d:'Te curas un 15% de la vida, eres invulnerable 1 s y corres más durante 3 s.',cd:11},
 /* las de la nave, una por estilo, están en js/nave-combate.js */
 andanada:{n:'Andanada',d:'La nave lanza 8 misiles que buscan a los enemigos más cercanos.',cd:8,nave:1},
 /* habilidades alternativas: se desbloquean con la maestría 2 de cada capitán */
 descarga:{n:'Descarga de plasma',d:'Disparas 12 proyectiles de plasma en círculo a tu alrededor.',cd:6,cap:'varo'},
 abordaje:{n:'Salto de abordaje',d:'Saltas hacia el enemigo más cercano y golpeas fuerte a todo lo que atraviesas.',cd:5,cap:'nera'},
 trampa:{n:'Trampa de minas',d:'Sueltas tres minas a tu alrededor que estallan al acercarse un enemigo.',cd:7,cap:'ilse'},
 sedante:{n:'Gas sedante',d:'Una nube que daña y ralentiza a los enemigos que la cruzan.',cd:7,cap:'marrow'}
};

/* ---------- armas del capitán (disparan solas, como en un arena de oleadas) ---------- */
const ARMAS={
 pistola:{n:'Pistola de plasma',d:'Disparo fiable a media distancia.',dano:5,cd:.42,alc:210,vel:320,col:'#5cd4f0',tipo:'bala',precio:40,icono:'pist',et:['energia']},
 escopeta:{n:'Escopeta de clavos',d:'Cinco perdigones en abanico. Brutal de cerca.',dano:3,cd:.95,alc:140,vel:300,col:'#f0b060',tipo:'abanico',n2:5,precio:60,icono:'esco',et:['balistica']},
 sable:{n:'Sable de abordaje',d:'Tajo en arco que golpea a todo lo que tengas delante.',dano:10,cd:.62,alc:42,col:'#cfd6dc',tipo:'tajo',precio:55,icono:'garf',et:['filo']},
 rifle:{n:'Rifle de riel',d:'Lento pero atraviesa a varios enemigos.',dano:15,cd:1.25,alc:320,vel:520,col:'#9d84ff',tipo:'bala',perf:3,precio:85,icono:'rifl',et:['energia','balistica']},
 llamas:{n:'Lanzallamas',d:'Chorro continuo de corto alcance que quema en cono.',dano:2,cd:.09,alc:85,vel:200,col:'#ff7f2a',tipo:'llama',precio:75,icono:'llam',et:['fuego']},
 granada:{n:'Lanzagranadas',d:'Proyectil incendiario que explota en área.',dano:12,cd:1.5,alc:190,vel:220,col:'#ffa64a',tipo:'granada',area:38,precio:95,icono:'gran',et:['explosivo','fuego']},
 arco:{n:'Arco voltaico',d:'Un rayo que salta a 3 enemigos cercanos.',dano:5,cd:.8,alc:170,col:'#8ab4ff',tipo:'rayo',n2:3,precio:80,icono:'arco',et:['energia']},
 cuchillas:{n:'Cuchillas orbitales',d:'Dos hojas giran a tu alrededor y cortan lo que tocan.',dano:6,cd:.45,alc:38,col:'#cfd6dc',tipo:'orbita',n2:2,precio:70,icono:'cuch',et:['filo']},
 minas:{n:'Sembrador de minas',d:'Deja minas a tu paso que estallan al acercarse un enemigo.',dano:16,cd:1.6,alc:999,col:'#ff5a40',tipo:'mina',area:34,precio:65,icono:'mina',et:['explosivo']},
 hacha:{n:'Hacha bumerán',d:'Vuela, atraviesa a todos y vuelve a tu mano.',dano:8,cd:1.1,alc:150,vel:240,col:'#cfd6dc',tipo:'boom',precio:70,icono:'hach',et:['filo','balistica']},
 pulsos:{n:'Cañón de pulsos',d:'Onda expansiva a tu alrededor que daña y empuja.',dano:7,cd:1.7,alc:90,col:'#c8a8ff',tipo:'pulso',precio:85,icono:'puls',et:['energia','explosivo']}
};
/* sinergias: se activan según cuántas armas equipadas comparten etiqueta */
const ETIQ={energia:{n:'Energía',col:'#6cc8dc'},filo:{n:'Filo',col:'#b8c2cc'},explosivo:{n:'Explosivo',col:'#e08a40'},balistica:{n:'Balística',col:'#c8a860'},fuego:{n:'Fuego',col:'#d0604a'}};
const SINERGIAS=[
 {et:'energia',n:2,id:'en2',d:'+10% cadencia'},{et:'energia',n:3,id:'en3',d:'Los disparos de energía rebotan a otro enemigo'},
 {et:'filo',n:2,id:'fi2',d:'+15% daño'},{et:'filo',n:3,id:'fi3',d:'Cada baja te cura 1'},
 {et:'explosivo',n:2,id:'ex2',d:'+30% radio de explosión'},{et:'explosivo',n:3,id:'ex3',d:'Los enemigos pueden estallar al morir'},
 {et:'balistica',n:2,id:'ba2',d:'+1 perforación'},{et:'fuego',n:2,id:'fu2',d:'Tus golpes incendian: daño durante 3 s'}];
const etiquetas=armas=>{const c={};for(const a of armas)for(const t of ARMAS[a.id].et||[])c[t]=(c[t]||0)+1;return c};
const sinergiasDe=armas=>{const c=etiquetas(armas);return SINERGIAS.filter(q=>(c[q.et]||0)>=q.n)};
const TIER=['','I','II','III'];
const armaStat=(a)=>{const A=ARMAS[a.id],t=a.t||1;const S={...A,dano:A.dano*(1+.65*(t-1)),cd:A.cd*(1-.13*(t-1))};return(a.r||a.ev)&&typeof modArma==='function'?modArma(S,a):S};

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
 talisman:{n:'Doblón de la suerte',d:'+15% botín.',ef:{suerte:.15},precio:50,c:'#ff9a3c',icono:'dobl'},
 polvora:{n:'Barril de pólvora',d:'Los enemigos tienen un 20% de estallar al morir.',ef:{},esp:'estalla',precio:60,c:'#ff9a3c',icono:'polv'},
 colmillo:{n:'Colmillo de vampiro',d:'Cada baja te cura 1.',ef:{},esp:'vamp',precio:75,c:'#ff4d6d',icono:'colm'},
 espejo:{n:'Espejo de bolsillo',d:'15% de devolver una bala enemiga en vez de recibirla.',ef:{},esp:'espejo',precio:65,c:'#5ce1ff',icono:'espe'},
 reloj:{n:'Reloj de bolsillo',d:'La habilidad activa recarga un 30% más rápido.',ef:{},esp:'reloj',precio:55,c:'#ffd34d',icono:'relo'},
 loro:{n:'Loro mecánico',d:'Una mascota que picotea al enemigo más cercano.',ef:{},esp:'loro',precio:70,c:'#5cff9a',icono:'loro'},
 brujula:{n:'Brújula maldita',d:'+25% daño, pero −10 vida máxima.',ef:{dano:.25,vidaMax:-10},precio:70,c:'#b07bff',icono:'bruj'}
};
const tieneEsp=(P,k)=>P.cap.objetos.filter(o=>OBJETOS[o].esp===k).length;

/* ---------- mejoras al subir de nivel en combate (elige 1 de 3) ---------- */
const MEJORAS=[
 {id:'vida',ico:'bli',n:'Aguante',d:'+5 vida máxima y te curas 5.',ef:{vidaMax:5}},
 {id:'dano',ico:'amul',n:'Puntería',d:'+10% daño.',ef:{dano:.1}},
 {id:'cad',ico:'carg',n:'Gatillo fácil',d:'+10% cadencia.',ef:{cadencia:.1}},
 {id:'vel',ico:'bota',n:'Pies ligeros',d:'+8% velocidad.',ef:{velP:.08}},
 {id:'crit',ico:'mira',n:'Ojo de pirata',d:'+6% crítico.',ef:{crit:.06}},
 {id:'iman',ico:'iman',n:'Codicia',d:'+35 alcance de recogida.',ef:{iman:35}},
 {id:'regen',ico:'esti',n:'Piel dura',d:'+0,3 vida por segundo.',ef:{regen:.3}},
 {id:'alc',ico:'rifl',n:'Brazo largo',d:'+12% alcance de las armas.',ef:{alcance:.12}},
 {id:'arm',ico:'esc',n:'Cuero curtido',d:'Recibes 1 de daño menos.',ef:{armadura:1}},
 {id:'suerte',ico:'dobl',n:'Olfato de botín',d:'+10% botín.',ef:{suerte:.1}},
 /* raras: salen menos y cambian más */
 {id:'elite',ico:'c_elite',rar:'rara',n:'Cazador de coronas',d:'+30% daño contra élites y jefes.',ef:{elite:.3}},
 {id:'mando',ico:'c_mando',rar:'rara',n:'Voz de mando',d:'La tripulación que te acompaña hace un 30% más de daño.',ef:{mando:.3},si:P=>P.trip.length&&capGrupo(P)>0},
 {id:'marea',ico:'c_marea',rar:'rara',n:'Cambio de marea',d:'Cada oleada superada te cura 4.',ef:{marea:4}},
 {id:'reflejos',ico:'c_reflejos',rar:'rara',n:'Reflejos de gato',d:'Tras recibir un golpe eres invulnerable medio segundo más.',ef:{reflejos:.5},si:P=>!P.cap.st.reflejos},
 {id:'doble',ico:'c_doble',rar:'rara',n:'Filo temerario',d:'+25% daño, pero −5 vida máxima.',ef:{dano:.25,vidaMax:-5}},
 {id:'golpe',ico:'c_golpe',rar:'rara',n:'Sin cuartel',d:'Los críticos hacen el triple de daño en vez del doble.',ef:{critD:1},si:P=>!P.cap.st.critD}
];

/* ---------- roles de tripulación ---------- */
const ROLES={
 artillera:{n:'Artillera',col:'#ff9a3c',d:'Ráfagas de 3 disparos.',dano:4,cd:1.1,alc:180,arma:0,nave:'+1 daño del cañón',ramas:[{id:'franco',n:'Francotiradora',d:'+60% alcance y +3 daño'},{id:'metra',n:'Ametralladora',d:'+2 disparos por ráfaga'}]},
 mecanico:{n:'Mecánico',col:'#7ad48c',d:'Te repara 1 de vida cada 3 s. Reparar cazas cuesta un 30% menos.',dano:3,cd:.6,alc:170,arma:1,nave:'Repara el casco durante el duelo',ramas:[{id:'soldador',n:'Soldador',d:'Repara 2 cada 3 s'},{id:'armero',n:'Armero',d:'+10% daño de tus armas'}]},
 medica:{n:'Médica',col:'#b07bff',d:'Cura a la tripulación en combate y sus heridas tras cada abordaje.',dano:2,cd:.7,alc:170,arma:2,nave:'',ramas:[{id:'cirujana',n:'Cirujana',d:'También te cura 1 cada 3 s'},{id:'quimica',n:'Química',d:'Sus disparos salpican en área'}]},
 abordador:{n:'Abordador',col:'#d49a6a',d:'Cuerpo a cuerpo: golpea fuerte y empuja.',dano:10,cd:.75,alc:38,arma:3,nave:'',ramas:[{id:'rompe',n:'Rompecráneos',d:'+6 daño'},{id:'muro',n:'Muro',d:'+25 vida'}]},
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
 {k:'canon',n:'Cañón de proa',ef:['','Láser simple','Láser pesado: +2 daño','Triple cañón'],cost:[0,0,[150,45],[210,69]]},
 {k:'torretas',n:'Torretas laterales',ef:['Sin torretas','1 torreta automática','2 torretas automáticas'],cost:[[130,36],[150,54]]},
 {k:'motor',n:'Motor',ef:['','Motor estándar','Postquemador: más velocidad','Motor de fusión: mucha más velocidad'],cost:[0,0,[120,30],[180,57]]},
 {k:'escudo',n:'Escudo deflector',ef:['Sin escudo','Bloquea un golpe, recarga en 8 s','Recarga en 6 s','Recarga en 4 s'],cost:[[120,36],[220,66],[240,78]]},
 {k:'blindaje',n:'Blindaje de casco',ef:['Casco básico','Placas laterales: +15 casco','Placas con ribete dorado: +30 casco'],cost:[[110,45],[175,69]]},
 {k:'garfio',n:'Garfio de abordaje',ef:['Sin garfio','La persecución avanza menos y ganas repuestos extra en los abordajes'],cost:[[160,60]]}
];
const SALAS=[
 {k:'camarotes',n:'Camarotes',ef:['','3 tripulantes','5 tripulantes','7 tripulantes'],cost:[0,0,[100,30],[150,51]]},
 {k:'esclusa',n:'Esclusa de abordaje',ef:['','1 tripulante te acompaña','2 tripulantes te acompañan','3 tripulantes te acompañan'],cost:[0,0,[140,42],[195,63]]},
 {k:'armeria',n:'Armería',ef:['','2 armas a la vez','3 armas a la vez','4 armas a la vez'],cost:[0,0,[150,48],[195,69]]},
 {k:'bodega',n:'Bodega',ef:['','Botín normal','Botín +20%','Botín +40%'],cost:[0,0,[90,30],[135,45]]},
 {k:'enfermeria',n:'Enfermería',ef:['Sin enfermería','Curas 30% de vida tras cada combate','Curas toda la vida y las heridas'],cost:[[80,24],[120,42]]},
 {k:'puente',n:'Puente',ef:['','Persecución normal','Persecución −25%','Persecución −50%'],cost:[0,0,[110,30],[165,51]]}
];
const cascoMax=P=>40+stNave(P).Casco*15+P.nave.up.blindaje*15+((P.nave.cst||{}).casco||0);
const capTrip=P=>P.reto==='solitario'?0:[0,3,5,7][P.nave.salas.camarotes];
const capArmas=P=>1+P.nave.salas.armeria;
const capGrupo=P=>(P.nave.id==='bandera'?1:0)+P.nave.salas.esclusa;
const capHangar=P=>stNave(P).Hangar;

/* ---------- enemigos ---------- */
const ENEM={
 pir:{k:'pir',vida:12,vel:40,dano:3,xp:1,ia:'melee',r:12},
 tir:{k:'tir',vida:10,vel:34,dano:3,xp:1,ia:'tirador',r:12,cd:2.2,dist:120},
 bruto:{k:'bruto',vida:45,vel:26,dano:6,xp:4,ia:'melee',r:18},
 dron:{k:'dron',vida:6,vel:56,dano:2,xp:1,ia:'melee',r:11,vuela:1},
 bug:{k:'bug',vida:10,vel:46,dano:3,xp:1,ia:'melee',r:13},
 caza:{k:'caza',vida:12,vel:64,dano:4,xp:1,ia:'melee',r:19,nave:1},
 caza2:{k:'caza2',vida:12,vel:58,dano:3,xp:1,ia:'tirador',r:19,nave:1,cd:2,dist:150},
 fragata:{k:'fragata',vida:70,vel:30,dano:6,xp:6,ia:'tirador',r:30,nave:1,cd:1.4,dist:170,rafaga:3},
 escudero:{k:'escudero',vida:26,vel:32,dano:4,xp:2,ia:'melee',r:13,escudo:1,d:'Su escudo frena las balas de frente. Rodéalo o usa explosivos.'},
 kami:{k:'kami',vida:7,vel:48,dano:9,xp:1,ia:'kami',r:11,vuela:1,d:'Se acerca, parpadea y se lanza contra ti. Apártate.'},
 cura:{k:'cura',vida:14,vel:30,dano:2,xp:2,ia:'cura',r:12,dist:140,d:'Cura a los enemigos cercanos. Mátalo primero.'},
 torreta:{k:'torreta',vida:34,vel:0,dano:3,xp:2,ia:'torreta',r:13,cd:2.6,fija:1},
 nodriza:{k:'nodriza',vida:38,vel:22,dano:5,xp:3,ia:'melee',r:18,crias:3,d:'Al morir suelta larvas.'},
 larva:{k:'larva',vida:4,vel:72,dano:2,xp:0,ia:'melee',r:8},
 minador:{k:'minador',vida:20,vel:44,dano:3,xp:2,ia:'minador',r:21,nave:1,cd:1.6},
 franco:{k:'franco',vida:9,vel:30,dano:7,xp:2,ia:'franco',r:12,cd:3.4,dist:220},granadero:{k:'granadero',vida:12,vel:30,dano:5,xp:2,ia:'granadero',r:12,cd:2.8,dist:150},
 bombardero:{k:'bombardero',vida:70,vel:26,dano:3,xp:5,ia:'bombardero',r:30,nave:1,cd:1.5},reparador:{k:'reparador',vida:18,vel:58,dano:0,xp:3,ia:'reparador',r:16,nave:1,cd:1.7,dist:70},
 escupidor:{k:'escupidor',vida:9,vel:34,dano:3,xp:2,ia:'escupidor',r:13,cd:2.5,dist:140},excavador:{k:'excavador',vida:18,vel:44,dano:6,xp:2,ia:'excavador',r:13},
 mina:{k:'mina',vida:3,vel:0,dano:7,xp:0,ia:'mina',r:6,fija:1},
 brasa:{k:'brasa',vida:409,/* con el 10 % de vidaDeMas, 450 en Capitán */vel:30,dano:8,xp:20,ia:'jefe_brasa',r:22,jefe:1,lug:1,n:'MADRE BRASA, LUGARTENIENTE'},
 escarcha:{k:'escarcha',vida:820,vel:20,dano:6,xp:20,ia:'jefe_escarcha',r:26,jefe:1,lug:1,n:'ESCARCHA, LA MADRE DEL VELO'},
 centinela:{k:'centinela',vida:620,vel:30,dano:11,xp:20,ia:'jefe_centinela',r:33,jefe:1,lug:1,nave:1,n:'CORBETA CENTINELA'},
 ojo:{k:'ojo',vida:500,vel:38,dano:6,xp:30,ia:'jefe_ojo',r:26,jefe:1,n:'OJO ROJO, REY PIRATA'},
 reina:{k:'reina',vida:950,vel:24,dano:7,xp:30,ia:'jefe_reina',r:34,jefe:1,n:'LA REINA DEL ENJAMBRE'},
 acorazado:{k:'acorazado',vida:1050,vel:18,dano:13,xp:30,ia:'jefe_acor',r:65,jefe:1,nave:1,n:'ACORAZADO DEL ALMIRANTE'}
};

/* ---------- sectores ---------- */
/* los de la primera campaña (Ojo Rojo); cada campaña tiene los suyos en js/campanas.js */
const SECTORES=[
 {n:'Cinturón de Kessa',d:'Rocas, chatarreros y la banda de Ojo Rojo.',planeta:'rojo',pc:['#a8664a','#8a4a3a','#c27a5a'],jefe:'ojo',esp:1,
  elite:()=>({modo:'A',fondo:'base',oleadas:1,dur:999,en:{pir:3},jefe:'brasa',botin:'cr',titulo:'Madre Brasa'}),
  combJefe:()=>({modo:'A',fondo:'base',oleadas:1,dur:999,en:{pir:3,tir:1},jefe:'ojo',botin:'cr',titulo:'Ojo Rojo'})},
 {n:'Nebulosa del Velo',d:'Hielo, niebla iónica y algo que anida en los planetas.',planeta:'hielo',pc:['#6a9ac8','#4a7aa8','#9ac8e8'],jefe:'reina',esp:2,
  elite:(s,sec)=>({modo:'C',fondo:sec.planeta,oleadas:1,dur:999,en:{larva:2,bug:1},jefe:'escarcha',botin:'cristal',titulo:'Escarcha',geiser:1}),
  combJefe:(s,sec)=>({modo:'C',fondo:sec.planeta,oleadas:1,dur:999,en:{bug:1},jefe:'reina',botin:'cristal',titulo:'La Reina del Enjambre',geiser:1})},
 {n:'Frontera de la Armada',d:'Patrullas, minas y el Acorazado del Almirante.',planeta:'selva',pc:['#5a9a5a','#3a7a4a','#8ac87a'],jefe:'acorazado',esp:3,
  elite:()=>({modo:'B',fondo:'nebulosa',oleadas:1,dur:999,en:{caza:2,kami:1},jefe:'centinela',botin:'repuestos',titulo:'Corbeta Centinela',rocas:3}),
  combJefe:()=>({modo:'B',fondo:'nebulosa',oleadas:1,dur:999,en:{caza:2,caza2:1},jefe:'acorazado',botin:'repuestos',titulo:'El Acorazado del Almirante',rocas:2})}
];
const TIPOS={
 estacion:{n:'Estación libre',t:'TIENDA',col:'#5ce1ff',d:'Comercio, reparaciones, contratar tripulación y curar heridas.'},
 mercante:{n:'Carguero mercante',t:'ABORDAJE',col:'#ffd34d',d:'Abordaje a pie. Da créditos. Pocos guardias.'},
 pecio:{n:'Pecio a la deriva',t:'LIMPIEZA',col:'#9aa3d4',d:'Duelo de naves entre restos. Da repuestos.'},
 caido:{n:'Tu nave hundida',t:'TU PECIO',col:'#c8a860',d:'Los restos de tu nave anterior. Parte de su botín sigue a bordo.'},
 planeta:{n:'Planeta',t:'DESEMBARCO',col:'#ff9a3c',d:'Desembarco. Da un artefacto y algunos créditos. Fauna hostil.'},
 base:{n:'Base pirata',t:'ASALTO',col:'#ff4d6d',d:'Asalto difícil. Mucho botín y prisioneros.'},
 evento:{n:'Señal desconocida',t:'EVENTO',col:'#b07bff',d:'Algo pasa ahí. No se sabe qué.'},
 jefe:{n:'Jefe del sector',t:'JEFE',col:'#ff4d6d',d:'El final del sector. Si ganas, saltas al siguiente.'},
 tormenta:{n:'Tormenta iónica',t:'PELIGRO',col:'#ffd34d',d:'Riesgo y recompensa: restos antiguos dentro de la tormenta.'},
 negro:{n:'Mercado negro',t:'CONTRABANDO',col:'#b07bff',d:'Objetos raros, armas de rango alto y buen precio por los artefactos.'},
 astillero:{n:'Astillero orbital',t:'ASTILLERO',col:'#5ce1ff',d:'Reparaciones baratas y mejoras de la nave con descuento.'},
 refugio:{n:'Refugio pirata',t:'REFUGIO',col:'#ff9a3c',d:'Taberna, reclutas y sobornos. Hostil si la Hermandad te odia.'},
 patrulla:{n:'Patrulla de la Armada',t:'CONTROL',col:'#5ce1ff',d:'Peaje, inspección o combate. Amistosa si la Armada te aprecia.'},
 elite:{n:'Lugarteniente',t:'JEFE MENOR',col:'#ff4d6d',d:'Un jefe intermedio. Difícil, pero da un objeto a elegir.'}
};
/* combate según tipo de nodo y sector */
function combateDe(tipo,s,extra={}){
 const sec=secDe(s),em=pers().emboscada;
 const C={
  mercante:{modo:'A',fondo:'cubierta',oleadas:3,dur:20,en:{pir:3,dron:1,tir:s>1?1:.4,escudero:s>1?.8:.3,kami:s>2?.6:0,granadero:s>1?.6:.35,franco:s>1?.5:0},botin:'cr',titulo:'Abordaje al carguero',obj:1,salas:['bodega','maquinas','puente']},
  base:{modo:'A',fondo:'base',oleadas:4,dur:22,en:{pir:3,tir:2,bruto:s>1?1:.5,dron:1,escudero:1,cura:.5,kami:s>1?.6:0,granadero:.6,franco:s>1?.6:0},botin:'cr',titulo:'Asalto a la base pirata',cuota:.85,mult:1.6,prisioneros:1,salas:['hangar','pasillo','maquinas','puente']},
  pecio:{modo:'B',fondo:'espacio',oleadas:3,dur:20,en:{caza:2,caza2:1,minador:s>1?.6:.2,kami:.4,fragata:s>2?.3:0,bombardero:s>1?.3:0},botin:'repuestos',titulo:'Limpieza del pecio',rocas:5},
  planeta:{modo:'C',fondo:sec.planeta,oleadas:3,dur:20,en:{bug:4,dron:s>1?1:0,nodriza:s>1?.7:.3,larva:s>1?.9:.5,escupidor:s>1?.8:.5,excavador:s>1?.6:0},botin:'cristal',titulo:'Desembarco planetario',geiser:1},
  emboscada:{modo:'B',fondo:'nebulosa',oleadas:2,dur:20,en:{caza:2,caza2:2,minador:.5,kami:s>1?.6:.2,fragata:s>1?.5:0,bombardero:s>1?.35:0},botin:'repuestos',titulo:'¡Emboscada!',rocas:3,...(em?em(s,sec):{})},
  elite:sec.elite(s,sec),
  patrulla:{modo:'B',fondo:'nebulosa',oleadas:2,dur:20,en:{caza:2,caza2:2,kami:s>1?.4:0,fragata:s>1?.4:0,reparador:s>1?.6:.3},botin:'repuestos',titulo:'Patrulla de la Armada',rocas:2},
  defensa:{modo:'A',fondo:'propia',oleadas:2,dur:18,en:{pir:3,tir:1},botin:'cr',titulo:'Defiende tu nave'},
  jefe:sec.combJefe(s,sec),
  jefe2:sec.jefe2?sec.jefe2(s,sec):null
 }[tipo];
 /* cada campaña puede cambiar los enemigos y el título de los combates de siempre (js/campanas.js) */
 const ov=campActual().combates;
 return{...C,...(ov&&ov[tipo]?ov[tipo](s,sec):{}),sector:s,tipo,...extra}
}

/* ---------- eventos ---------- */
/* cada opción: t (texto), si (condición), ef (función que devuelve texto de resultado y puede lanzar combate) */
const EVENTOS=[
 {id:'socorro',t:'Señal de socorro',d:'Una lanzadera dañada pide ayuda. Podría ser una trampa.',op:[
  {t:'Acercarse a ayudar',ef:P=>Math.random()<.55?(dar(P,{cr:40+rnd(40)}),cambiaRep(P,'mercantes',5),'Eran comerciantes. Te pagan con lo que llevan.'):{combate:'emboscada',txt:'¡Era una trampa pirata!'}},
  {t:'Seguir de largo',ef:()=>'Te alejas. La señal se apaga al rato.'}]},
 {id:'mercader',t:'Mercader ambulante',d:'Un viejo carguero ofrece trueques.',op:[
  {t:'Cambiar 25 repuestos por 3 combustible',si:P=>P.rec.repuestos>=25,ef:P=>(dar(P,{repuestos:-25,combustible:3}),'Trato hecho.')},
  {t:'Invitar a cenar a la tripulación (20 créditos)',si:P=>P.rec.cr>=20,ef:P=>(dar(P,{cr:-20}),moral(P,8),'La comida huele raro, pero nadie deja nada. La tripulación lo agradece.')},
  {t:'Despedirse',ef:()=>'El mercader se encoge de hombros.'}]},
 {id:'patrulla',t:'Patrulla de la Armada',d:'Una corbeta de la Armada te ordena detenerte para una inspección.',op:[
  {t:'Pagar la "tasa" (50 créditos)',si:P=>P.rec.cr>=50,ef:P=>(dar(P,{cr:-50}),cambiaRep(P,'armada',5),'Te dejan pasar con una sonrisa.')},
  {t:'Dejarse inspeccionar',si:P=>P.rep.armada>=0,ef:P=>Math.random()<.6?(cambiaRep(P,'armada',5),dar(P,{combustible:1}),'Todo en orden. Hasta te regalan combustible.'):(dar(P,{repuestos:-Math.min(P.rec.repuestos,24)}),'Requisan parte de tus repuestos.')},
  {t:'Huir a toda máquina',ef:P=>{cambiaRep(P,'armada',-10);return{combate:'emboscada',txt:'La corbeta abre fuego.'}}}]},
 {id:'capsula',t:'Cápsula de prisioneros',d:'Una cápsula de escape con prisioneros de los piratas, medio congelados.',op:[
  {t:'Reclutar a uno',si:P=>P.trip.length<capTrip(P),ef:P=>{const c=nuevoTrip(P,null,25);return c.n+' se une a la tripulación, aunque no confía en ti.'}},
  {t:'Llevarlos a puerto',ef:P=>(cambiaRep(P,'mercantes',8),moral(P,8),'La tripulación aprueba la decisión. +moral.')},
  {t:'Venderlos a los piratas',ef:P=>(dar(P,{cr:70}),cambiaRep(P,'piratas',10),moral(P,-15),'Dinero fácil. La tripulación te mira mal.')}]},
 {id:'tormenta',t:'Tormenta de iones',d:'Una tormenta bloquea la ruta más corta.',op:[
  {t:'Atravesarla',ef:P=>{const d=(8+rnd(10))*danoTormenta();P.nave.casco=Math.max(1,P.nave.casco-d);return'El casco cruje: −'+d+' casco.'}},
  {t:'Rodearla (−1 combustible)',si:P=>P.rec.combustible>=1,ef:P=>(dar(P,{combustible:-1}),'Rodeas la tormenta sin daños.')}]},
 {id:'cofre',t:'Contenedor a la deriva',d:'Un contenedor sellado flota entre restos.',op:[
  {t:'Abrirlo',ef:P=>{if(Math.random()<.65){const c=40+rnd(50),p=12+rnd(24);dar(P,{cr:c,repuestos:p});return'Dentro hay '+c+' créditos y '+p+' repuestos.'}const d=10;P.nave.casco=Math.max(1,P.nave.casco-d);return'¡Estaba minado! −'+d+' casco.'}},
  {t:'Remolcarlo y venderlo',ef:P=>(dar(P,{cr:25}),'Lo vendes sin abrir por 25 créditos.')}]},
 {id:'taberna',t:'Taberna del asteroide',d:'Un antro excavado en la roca. Música, humo y apuestas.',op:[
  {t:'Apostar 30 créditos',si:P=>P.rec.cr>=30,ef:P=>Math.random()<.48?(dar(P,{cr:40}),'¡Ganas! +40 créditos.'):(dar(P,{cr:-30}),'Pierdes. La casa siempre gana.')},
  {t:'Ronda para la tripulación (20 créditos)',si:P=>P.rec.cr>=20,ef:P=>(dar(P,{cr:-20}),moral(P,15),'La tripulación brinda por su capitán. +moral.')},
  {t:'Buscar reclutas',si:P=>P.trip.length<capTrip(P),ef:P=>{const c=nuevoTrip(P,null,60);return c.n+' ('+ROLES[c.rol].n.toLowerCase()+') se apunta.'}}]},
 {id:'motin',t:'Rumores de motín',d:'La tripulación murmura en los pasillos. Están hartos.',si:P=>P.trip.length>0&&moralMedia(P)<55,op:[
  {t:'Pagarles un extra (40 créditos)',si:P=>P.rec.cr>=40,ef:P=>(dar(P,{cr:-40}),moral(P,20),'El dinero calma los ánimos.')},
  {t:'Arenga del capitán',ef:P=>Math.random()<.5?(moral(P,15),'Tu discurso les convence. +moral.'):(moral(P,-10),'Nadie se lo cree. −moral.')},
  {t:'Mano dura',ef:P=>{const c=[...P.trip].sort((a,b)=>a.moral-b.moral)[0];P.trip=P.trip.filter(x=>x!==c);moral(P,5);return c.n+' acaba en una cápsula de escape. El resto obedece.'}}]},
 {id:'contrab',t:'Contrabandistas',d:'Una nave sin bandera ofrece repuestos a buen precio.',op:[
  {t:'Comprar 40 repuestos por 35 créditos',si:P=>P.rec.cr>=35,ef:P=>(dar(P,{cr:-35,repuestos:40}),'De dudosa procedencia, pero funcionan.')},
  {t:'Robarles la carga',ef:P=>{cambiaRep(P,'piratas',-5);return{combate:'mercante',txt:'¡Al abordaje!'}}},
  {t:'Ignorarlos',ef:()=>'Cada uno a lo suyo.'}]},
 {id:'anomalia',t:'Anomalía gravitatoria',d:'Los sensores detectan una lectura imposible.',op:[
  {t:'Investigar',ef:P=>Math.random()<.6?(dar(P,{cr:25+rnd(20),artefactos:1}),'Encuentras un artefacto antiguo y cristales que valen dinero.'):(dar(P,{combustible:-Math.min(P.rec.combustible,2)}),'La anomalía te escupe lejos: −2 combustible.')},
  {t:'Mantener la distancia',ef:()=>'Mejor no tentar a la suerte.'}]},
 {id:'taller',t:'Taller abandonado',d:'Una estación de reparaciones sin nadie dentro. Las máquinas aún funcionan.',op:[
  {t:'Reparar el casco',ef:P=>{const m=cascoMax(P),c=Math.round(m*.35);P.nave.casco=Math.min(m,P.nave.casco+c);return'+'+c+' casco.'}},
  {t:'Reparar los cazas',ef:P=>{P.flota.forEach(f=>f.hp=fmax(f));return'Todos tus cazas quedan como nuevos.'}},
  {t:'Desmontar piezas',ef:P=>(dar(P,{repuestos:50}),'+50 repuestos.')}]},
 {id:'abordado',camp:'ojorojo',t:'¡Te abordan!',d:'Piratas de Ojo Rojo se han enganchado a tu casco y entran por la esclusa.',op:[
  {t:'Defender la nave',ef:()=>({combate:'defensa',txt:'¡Todos a sus puestos!'})},
  {t:'Sellar la bodega y entregar parte del botín',ef:P=>{const c=Math.round(P.rec.cr*.25);dar(P,{cr:-c});return'Se llevan '+c+' créditos y se marchan.'}}]},
 /* eventos de las naves bloqueadas (uno por nave; ver docs/historia.md §7): superarlos rebaja su licencia a la mitad.
    Salen aparte del resto de eventos, con poca probabilidad, y solo mientras la nave siga bloqueada y sin rebaja.
    gana: lo que pasa si se vence el combate del evento */
 {id:'nv_morsa',nave:'morsa',u:1,t:'Mina helada abandonada',d:'Un rompehielos minero sigue amarrado a un asteroide de hielo. La mina se abandonó con prisa, y algo rasca las paredes por dentro.',op:[
  {t:'Entrar a por los planos del rompehielos',ef:()=>({combate:'mercante',txt:'Algo vive en la mina.',gana:()=>rebajaNave('morsa')})},
  {t:'Desguazar el exterior (+20 repuestos)',ef:P=>(dar(P,{repuestos:20}),'Arrancas lo que puedes sin entrar.')},
  {t:'Seguir rumbo',ef:()=>'Hay cosas que mejor no despertar.'}]},
 {id:'nv_bandera',nave:'bandera',u:1,t:'La insignia de la Hermandad',d:'Un emisario de la Hermandad de la Bandera Negra te reconoce: el traidor de Ojo Rojo. Su nave insignia está atracada cerca, con media tripulación de permiso.',op:[
  {t:'Asaltar la insignia y robar sus cartas',ef:P=>(cambiaRep(P,'piratas',-10),{combate:'base',txt:'¡A por la Bandera Negra!',gana:()=>rebajaNave('bandera')})},
  {t:'Pagar tributo a la Hermandad (60 créditos)',si:P=>P.rec.cr>=60,ef:P=>(dar(P,{cr:-60}),cambiaRep(P,'piratas',12),'El emisario sonríe. Por ahora, la Hermandad mira hacia otro lado.')},
  {t:'Negarlo todo y marcharse',ef:()=>'El emisario apunta tu nombre en una libreta negra.'}]},
 {id:'nv_samaritana',nave:'samaritana',u:1,t:'Nave hospital perseguida',d:'Una nave hospital blanca pide auxilio. Su capitana desertó de la Orden Peregrina para curar a cualquiera, y los Cantores la quieren de vuelta.',op:[
  {t:'Defenderla de los Cantores',ef:()=>({combate:'emboscada',txt:'Las naves de la Orden abren fuego.',gana:P=>(moral(P,10),rebajaNave('samaritana'))})},
  {t:'Darle comida y seguir (10 créditos)',si:P=>P.rec.cr>=10,ef:P=>(dar(P,{cr:-10}),moral(P,8),'La capitana os bendice a todos, aunque ya no crea en nada.')},
  {t:'No meterse en asuntos de la Orden',ef:()=>'Su señal de auxilio se apaga a tu espalda.'}]},
 {id:'nv_sombra',nave:'sombra',u:1,t:'Eco fantasma',d:'El radar marca una nave que no está. Una baliza de la Armada repite: «Prototipo furtivo perdido en maniobras. Recompensa a quien lo devuelva».',op:[
  {t:'Rastrear su estela (−2 combustible)',si:P=>P.rec.combustible>=2,ef:P=>(dar(P,{combustible:-2}),'Encuentras el prototipo a la deriva y copias sus planos antes de soltarlo. '+rebajaNave('sombra'))},
  {t:'Avisar a la Armada (+40 créditos)',ef:P=>(dar(P,{cr:40}),cambiaRep(P,'armada',5),'La Armada paga, a regañadientes.')},
  {t:'Ignorar el eco',ef:()=>'Lo que no se ve, no existe.'}]},
 {id:'nv_colmena',nave:'colmena',u:1,t:'Subasta de chatarra militar',d:'La Armada subasta por piezas un portacazas dado de baja. Los planos de su cubierta de vuelo valen oro para cualquier hangar.',op:[
  {t:'Pujar por los planos (80 créditos)',si:P=>P.rec.cr>=80,ef:P=>(dar(P,{cr:-80}),'Nadie más puja: los militares no saben lo que venden. '+rebajaNave('colmena'))},
  {t:'Comprar piezas sueltas (30 créditos, +35 repuestos)',si:P=>P.rec.cr>=30,ef:P=>(dar(P,{cr:-30,repuestos:35}),'Te llevas una caja de repuestos de hangar.')},
  {t:'Marcharse',ef:()=>'El subastador ya vende la siguiente pieza.'}]},
 {id:'nv_remiendo',nave:'remiendo',u:1,t:'Cascos soldados',d:'Tres naves soldadas a medias flotan juntas. En una de las placas hay una marca grabada que nadie sabe leer.',op:[
  {t:'Estudiar las soldaduras (−15 repuestos)',si:P=>P.rec.repuestos>=15,ef:P=>(dar(P,{repuestos:-15}),'Entiendes cómo las unieron. '+rebajaNave('remiendo'))},
  {t:'Arrancar la placa de la marca (+1 artefacto)',ef:P=>(dar(P,{artefactos:1}),'La placa está fría al tacto. La Carta del Vacío vibra un instante.')},
  {t:'Seguir rumbo',ef:()=>'Los tres cascos siguen girando, juntos.'}]},
 {id:'nv_almirante',nave:'almirante',u:1,t:'El viejo crucero',d:'Un crucero de la Armada espera el desguace en un astillero militar. Dicen que Hask mandó retirarlo porque le trae malos recuerdos.',op:[
  {t:'Asaltar el astillero',ef:P=>(cambiaRep(P,'armada',-10),{combate:'patrulla',txt:'La guardia del astillero despega.',gana:()=>rebajaNave('almirante')})},
  {t:'Sobornar al capataz (100 créditos)',si:P=>P.rec.cr>=100,ef:P=>(dar(P,{cr:-100}),'El capataz «pierde» los planos en tu bodega. '+rebajaNave('almirante'))},
  {t:'Dejarlo estar',ef:()=>'El crucero seguirá esperando.'}]},
 {id:'nv_golondrina',nave:'golondrina',u:1,t:'Carta sin destino',d:'Una nave correo amarilla vaga con el piloto automático. En su saca hay una carta sellada que nunca llegó a su destino.',op:[
  {t:'Entregar la carta (−1 combustible)',si:P=>P.rec.combustible>=1,ef:P=>(dar(P,{combustible:-1}),moral(P,5),'Llegas a tiempo, por poco. En agradecimiento te dan el cuaderno de la nave. '+rebajaNave('golondrina'))},
  {t:'Abrir la carta (+30 créditos)',ef:P=>(dar(P,{cr:30}),'Dentro hay créditos… y una disculpa que ya nadie leerá.')},
  {t:'Dejarla seguir su rumbo',ef:()=>'Quizá llegue algún día.'}]},
 {id:'nv_peregrina',nave:'peregrina',u:1,t:'Rito de los Cantores',d:'Una nave templo de vidrieras canta hacia el vacío. Los Cantores te ofrecen un sitio en su rito si les dejas escuchar la Carta del Vacío.',op:[
  {t:'Dejarles escuchar la carta',ef:P=>(moral(P,5),cambiaRep(P,'mercantes',3),'Lloran al oírla. Te regalan los planos de su templo. '+rebajaNave('peregrina'))},
  {t:'Comprarles comida para todos (15 créditos)',si:P=>P.rec.cr>=15,ef:P=>(dar(P,{cr:-15}),moral(P,6),'Pan de los Cantores. Sabe a incienso, pero a la tripulación le gusta.')},
  {t:'Seguir de largo',ef:()=>'Su canto te acompaña un buen rato.'}]},
 {id:'nv_fortuna',nave:'fortuna',u:1,t:'La mesa de la Fortuna',d:'Un casino flotante con forma de ruleta te abre sus puertas. La dueña apuesta los planos de su nave contra tus créditos… y hace trampas.',op:[
  {t:'Apostar 50 créditos',si:P=>P.rec.cr>=50,ef:P=>{dar(P,{cr:-50});return Math.random()<.5?'¡La bola cae en tu número! '+rebajaNave('fortuna'):'La casa gana. Siempre gana.'}},
  {t:'Pillarla haciendo trampas',ef:()=>({combate:'mercante',txt:'Sus matones sacan las armas.',gana:()=>rebajaNave('fortuna')})},
  {t:'Irse sin jugar',ef:()=>'La dueña te despide con una sonrisa de oro.'}]}
];
/* comprueba si el evento de una nave puede salir (la nave sigue bloqueada y sin rebaja) */
const eventoNaveOk=e=>typeof naveLibre==='function'&&!naveLibre(e.nave)&&!(LEG.rebajas||{})[e.nave];
const rnd=n=>Math.random()*n|0;
const pick=a=>a[Math.random()*a.length|0];
/* mezcla una lista. No con sort y azar: eso sale distinto en cada navegador, y el reto del día tiene que ser igual en todos */
const barajar=a=>{for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
function pesoAl(o){const t=Object.values(o).reduce((a,b)=>a+b,0);let r=Math.random()*t;for(const k in o){r-=o[k];if(r<=0)return k}return Object.keys(o)[0]}
