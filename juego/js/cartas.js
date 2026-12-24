/* La Sombra del Leviatán: subir de nivel. Cartas con rareza, ramas de arma, evoluciones y mejoras de habilidad.
   - Ramas: cuando un arma llega a rango III se elige una de sus dos ramas (como las de la tripulación). Se guarda en el arma: a.r
   - Evoluciones: arma a rango III + un objeto concreto en el equipo. Su carta sale segura en la siguiente subida de nivel: a.ev
   - Mejoras de habilidad: dos por habilidad. Se guardan en P.cap.hm
   - Cada subida enseña tres cartas y se puede pedir otra mano una vez.
   Las cartas de atributos siguen siendo MEJORAS (datos.js). Aquí están las ramas y evoluciones de las once armas base; las demás
   llevan las suyas junto al arma (armas2.js, destinos.js, enjambre.js, velo.js y arca.js). */

/* ---------- iconos propios de las cartas (los de armas y objetos ya existen en registro.js) ---------- */
Object.assign(ICON,{
 c_elite:[24,22,[['p',[2,18,3,6,8,11,12,3,16,11,21,6,22,18],LAT2],['r',2,18,20,3,LAT],['e',12,14,1.8,1.8,'#d04040',{glow:1}],['e',6,15,1.1,1.1,'#5ce1ff',{glow:1}],['e',18,15,1.1,1.1,'#5ce1ff',{glow:1}],['l',4,9,8,13,.6,'#e8c880'],['l',12,5,15,11.5,.6,'#e8c880']]],
 c_mando:[26,22,[['p',[3,8,9,8,20,2,20,19,9,14,3,14],LAT2],['p',[9,8,20,2,20,8],'#c8a870'],['r',4,14,4,6,CUE2],['e',20.5,10.5,2,8.2,LAT],['l',23,6,25,4,.8,'#f0e0b0',{glow:1}],['l',23.4,10.5,26,10.5,.8,'#f0e0b0',{glow:1}],['l',23,15,25,17,.8,'#f0e0b0',{glow:1}]]],
 c_marea:[26,22,[['p',[1,16,6,8,12,6,17,9,17,13,13,12,11,15,16,19,25,18,25,21,1,21],'#2a5a7a'],['p',[1,16,6,8,12,6,17,9,13,9,9,11,6,17],'#5aa0c8'],['l',12,6.4,17,9.2,.8,'#d8f0ff'],['e',20,8,1.2,1.2,'#9fd8f0'],['e',22,12,.9,.9,'#9fd8f0'],['l',3,19,23,19.6,.6,'#7ac0e0']]],
 c_reflejos:[26,20,[['p',[1,10,7,4,13,2,19,4,25,10,19,16,13,18,7,16],HUE],['e',13,10,5.4,5.4,'#3a6a8a'],['e',13,10,3,3,VID],['e',11.6,8.6,1.1,1.1,'#ffffff',{glow:1}],['l',2,9.6,7,4.4,.7,CUE2],['l',24,9.6,19,4.4,.7,CUE2]]],
 c_doble:[26,26,[['l',4,22,21,4,2.4,GM4],['l',22,22,5,4,2.4,GM3],['l',5,20.5,21,3.6,.6,'#e8ecf0'],['l',21,20.5,5,3.6,.6,'#d4d8dc'],['l',2.5,18,8,23.5,2,LAT],['l',23.5,18,18,23.5,2,LAT],['e',3.5,23,1.5,1.5,'#d04040',{glow:1}],['e',22.5,23,1.5,1.5,'#d04040',{glow:1}]]],
 c_golpe:[24,26,[['e',12,10,9,8.4,HUE],['r',7,15,10,6,HUE],['e',8.4,10.6,2.4,2.6,VID],['e',15.6,10.6,2.4,2.6,VID],['e',8.4,10.8,.9,.9,'#ffb547',{glow:1}],['e',15.6,10.8,.9,.9,'#ffb547',{glow:1}],['p',[12,13,13.4,15.6,10.6,15.6],VID],['l',9,18,9,21,.6,VID],['l',12,18,12,21,.6,VID],['l',15,18,15,21,.6,VID],['l',6,3.5,10,8,.7,'#7a6e58']]],
 h_embestida:[28,22,[['p',[14,4,24,11,14,18,16,11],LAT2],['p',[14,4,24,11,16,11],'#f0c878'],['l',3,6,13,6.6,1.2,ENG,{glow:1}],['l',1,11,13,11,1.6,'#ffd08a',{glow:1}],['l',3,16,13,15.4,1.2,ENG,{glow:1}]]],
 h_torbellino:[26,26,[['p',[13,2,21,5,24,13,20,8,13,6],GM4],['p',[24,13,21,21,13,24,18,20,20,13],GM3],['p',[13,24,5,21,2,13,6,18,13,20],GM4],['p',[2,13,5,5,13,2,8,6,6,13],GM3],['e',13,13,3,3,'#a8323e'],['e',13,13,1.3,1.3,'#ff8a7a',{glow:1}]]],
 h_humo:[26,24,[['e',8,9,5.5,4.6,'#6a7088'],['e',16,7,6.4,5.2,'#8a90a8'],['e',21,12,4,3.6,'#6a7088'],['e',12,17,6,6,GM2],['e',10.6,15.4,2,2,GM4],['r',14.6,9.6,3,3,LAT],['l',17,9.6,20,6,.8,CUE2],['e',20.6,5.4,1.2,1.2,ENG,{glow:1}]]],
 h_sobrecarga:[24,26,[['e',12,13,9.4,9.4,GM2],['e',12,13,7,7,VID],['p',[14,4,6,14.6,11,14.6,9.6,22,18,11.4,13,11.4],'#ff6a4a',{glow:1}],['r',1,11,3,4,GM3],['r',20,11,3,4,GM3],['l',5,6,8,4,.7,GM4]]],
 h_nube:[26,24,[['e',8,13,6,5.4,'#4a8a3a'],['e',17,12,7,6.4,'#6ab84a'],['e',12,8,5.4,5,'#8ad86a'],['e',13,14,5,4.6,HUE],['r',10.4,17,5.2,3,HUE],['e',11.2,14,1.4,1.5,VID],['e',14.9,14,1.4,1.5,VID],['e',20,18,1.4,1.4,'#c8ff9a',{glow:1}],['e',5,18,1.1,1.1,'#c8ff9a',{glow:1}]]],
 h_sombra:[24,26,[['p',[12,1,19,7,20,15,23,25,1,25,4,15,5,7],'#23232f'],['p',[12,1,19,7,20,15,14,8],'#3a3a4c'],['p',[8,9,16,9,15,15,12,17,9,15],VID],['r',9.2,11,2,1.1,'#5ce1ff',{glow:1}],['r',12.9,11,2,1.1,'#5ce1ff',{glow:1}],['l',17,17,23,11,1,GM4],['l',4,24,8,17,.7,'#3a3a4c']]],
 h_torretas:[26,24,[['p',[7,20,10,13,16,13,19,20],LAT],['r',5,20,16,2.6,LAT],['r',8,7,10,7,LAT2],['r',16,8,9,1.8,GM1],['r',16,11,9,1.8,GM1],['e',11,10.4,1.8,1.8,'#ffe08a',{glow:1}],['l',8,7.4,18,7.4,.6,'#f0d8a0'],['r',11,4,4,3,LAT]]],
 h_otra:[24,24,[['p',[12,1,15,9,23,9.4,16.8,14.4,19,22.6,12,18,5,22.6,7.2,14.4,1,9.4,9,9],LAT2],['p',[12,1,15,9,12,12,9,9],'#f0d090'],['e',12,12.6,2.2,2.2,'#fff0c0',{glow:1}]]]
});

/* ---------- ramas de arma ---------- */
/* mod(A): cambia las cifras del arma. Las marcas (A.arco, A.salto, A.disp…) las leen armasCap y retoqueArma */
const RAMAS_ARMA={
 pistola:[{id:'doble',n:'Doble cañón',d:'Dispara dos balas en paralelo, un 40% más de daño en total.',mod:A=>{A.dano*=.7}},
  {id:'cargado',n:'Plasma cargado',d:'Uno de cada cuatro disparos es una bola que hace más del doble de daño y estalla.',mod:()=>{}}],
 escopeta:[{id:'rebote',n:'Perdigones de rebote',d:'Cada perdigón salta a otro enemigo al dar.',mod:()=>{}},
  {id:'posta',n:'Posta única',d:'Un solo disparo enorme que atraviesa, derriba y aturde.',mod:A=>{A.dano*=A.n2*1.15;A.n2=1}}],
 sable:[{id:'molinete',n:'Molinete',d:'El tajo da la vuelta entera y llega un 15% más lejos.',mod:A=>{A.arco=3.2;A.alc*=1.15}},
  {id:'estocada',n:'Estocada',d:'Golpe largo y estrecho: +60% alcance y +50% daño.',mod:A=>{A.arco=.5;A.alc*=1.6;A.dano*=1.5}}],
 rifle:[{id:'riel',n:'Riel ionizado',d:'Atraviesa a todos los que pille en línea y hace un 25% más de daño.',mod:A=>{A.perf=99;A.dano*=1.25}},
  {id:'caza',n:'Mira de caza',d:'Apunta siempre al enemigo más fuerte y le hace un 70% más de daño.',mod:A=>{A.fuerte=1;A.dano*=1.7;A.perf=1}}],
 llamas:[{id:'ancha',n:'Boquilla ancha',d:'Dos chorros en un cono mucho más abierto.',mod:A=>{A.disp=.95;A.dano*=.8}},
  {id:'lanza',n:'Lanza térmica',d:'Chorro recto: +60% alcance y +30% daño.',mod:A=>{A.disp=.1;A.alc*=1.6;A.dano*=1.3}}],
 granada:[{id:'racimo',n:'Racimo',d:'Al estallar suelta tres bombas más pequeñas.',mod:()=>{}},
  {id:'pesada',n:'Bomba pesada',d:'+50% de radio y +45% de daño, pero dispara más despacio.',mod:A=>{A.area*=1.5;A.dano*=1.45;A.cd*=1.2}}],
 arco:[{id:'cadena',n:'Cadena larga',d:'El rayo salta a tres enemigos más y llega más lejos entre salto y salto.',mod:A=>{A.n2+=3;A.salto=110}},
  {id:'descarga',n:'Descarga paralizante',d:'+40% daño y aturde un instante a cada enemigo que toca.',mod:A=>{A.dano*=1.4;A.aturde=.45}}],
 cuchillas:[{id:'corona',n:'Corona de hojas',d:'Dos hojas más girando a tu alrededor.',mod:A=>{A.n2+=2}},
  {id:'larga',n:'Órbita larga',d:'Las hojas giran un 45% más lejos y hacen un 40% más de daño.',mod:A=>{A.alc*=1.45;A.dano*=1.4}}],
 minas:[{id:'metralla',n:'Mina de metralla',d:'Al estallar lanza ocho esquirlas en círculo.',mod:()=>{}},
  {id:'campo',n:'Campo minado',d:'Suelta las minas de dos en dos y puede haber el doble en el suelo.',mod:A=>{A.deDos=1;A.tope=16}}],
 hacha:[{id:'par',n:'Par de hachas',d:'Lanza dos hachas en abanico.',mod:A=>{A.dano*=.8}},
  {id:'giro',n:'Giro suspendido',d:'El hacha se queda girando un momento antes de volver.',mod:()=>{}}],
 pulsos:[{id:'eco',n:'Doble eco',d:'Cada pulso suelta una segunda onda, algo más floja.',mod:()=>{}},
  {id:'choque',n:'Muro de choque',d:'La onda empuja el doble y borra las balas enemigas que toca.',mod:A=>{A.borra=1;A.empuje=2.2}}]
};
/* ---------- evoluciones: arma III + objeto ---------- */
const EVOS={
 pistola:{obj:'cargador',n:'Tormenta de plasma',d:'Cada bala salta a dos enemigos más y dispara un 25% más rápido.',mod:A=>{A.cd*=.8;A.dano*=1.15}},
 escopeta:{obj:'polvora',n:'Trabuco de pólvora',d:'Cada perdigón estalla al dar.',mod:A=>{A.dano*=1.15}},
 sable:{obj:'colmillo',n:'Sable sangriento',d:'Cada tajo cura según a cuántos enemigos alcance.',mod:A=>{A.dano*=1.25;A.chupa=1}},
 rifle:{obj:'mira',n:'Ojo del verdugo',d:'Los enemigos con menos de un cuarto de vida caen de un solo disparo.',mod:A=>{A.dano*=1.25;A.cd*=.9}},
 llamas:{obj:'estim',n:'Aliento de dragón',d:'Las llamas dejan fuego en el suelo.',mod:A=>{A.dano*=1.2}},
 granada:{obj:'talisman',n:'Lluvia de doblones',d:'Lanza tres granadas a la vez.',mod:A=>{A.dano*=.75}},
 arco:{obj:'espejo',n:'Tormenta de espejos',d:'El rayo salta al doble de enemigos y dispara más a menudo.',mod:A=>{A.n2*=2;A.salto=Math.max(A.salto||80,130);A.cd*=.85}},
 cuchillas:{obj:'botas',n:'Vendaval',d:'Una hoja más, y todas cortan las balas enemigas.',mod:A=>{A.n2+=1;A.dano*=1.25;A.corta=1}},
 minas:{obj:'iman',n:'Minas imantadas',d:'Arrastran a los enemigos hacia ellas y hacen un 30% más de daño.',mod:A=>{A.dano*=1.3;A.imanta=1}},
 hacha:{obj:'amuleto',n:'Hacha del leviatán',d:'Un hacha enorme: golpea más ancho y hace un 45% más de daño.',mod:A=>{A.dano*=1.45;A.rad=9}},
 pulsos:{obj:'reloj',n:'Latido del reloj',d:'Cada onda aturde a los enemigos y borra las balas que toca.',mod:A=>{A.dano*=1.25;A.borra=1;A.aturde=.55}}
};
const ramaArma=a=>a.r&&RAMAS_ARMA[a.id]&&RAMAS_ARMA[a.id].find(r=>r.id===a.r)||null;
const evoArma=a=>a.ev&&EVOS[a.id]||null;
/* lo llama armaStat (datos.js) con las cifras ya calculadas según el rango */
function modArma(A,a){const r=ramaArma(a),e=evoArma(a);if(r)r.mod(A);if(e){e.mod(A);A.n=e.n}return A}
const nomArma=a=>evoArma(a)?EVOS[a.id].n:ARMAS[a.id].n+' '+TIER[a.t||1];

/* en la tienda, el objeto dice con qué arma tuya evoluciona */
/* un objeto puede servir a varias armas: se nombra la que llevas y, si no llevas ninguna, las que puedes encontrar en esta partida */
function evoNota(o){const ks=Object.keys(EVOS).filter(k=>EVOS[k].obj===o),mias=ks.filter(k=>P.cap.armas.some(a=>a.id===k)),libres=armasLibres(),L=mias.length?mias:ks.filter(k=>libres.includes(k)),nom=L.map(k=>ARMAS[k].n),lista=nom.length>1?nom.slice(0,-1).join(', ')+' y '+nom[nom.length-1]:nom[0];if(!L.length)return'';
 return`<span class="nota ${mias.length?'au':'dim'}">${mias.length?'Tu arma evoluciona con él a rango III: ':'Evolución a rango III: '}${lista}</span>`}

/* ---------- mejoras de habilidad ---------- */
const HAB_GEN=[{id:'hab_rapida',n:'Manos rápidas',d:'La habilidad recarga un 20% antes.'},{id:'hab_fuerte',n:'Golpe maestro',d:'Tu habilidad hace un 40% más de daño.'}];
const MEJ_HAB={
 embestida:[{id:'emb_fuego',n:'Estela de fuego',d:'Tu embestida deja un rastro de fuego que quema durante 3 s.'},{id:'emb_doble',n:'Doble carga',d:'Puedes embestir dos veces antes de recargar.'}],
 torbellino:[{id:'tor_balas',n:'Muro de acero',d:'El giro destruye las balas enemigas que tengas cerca.'},{id:'tor_sangre',n:'Sed de sangre',d:'Cada enemigo golpeado con el giro te cura 1 (hasta 6).'}],
 humo:[{id:'hum_veneno',n:'Humo tóxico',d:'La nube envenena a quien la cruza.'},{id:'hum_refugio',n:'Refugio',d:'Dentro de la nube recibes la mitad de daño.'}],
 inyeccion:[{id:'iny_grupo',n:'Dosis para todos',d:'También cura a la tripulación y levanta a quien haya caído.'},{id:'iny_furia',n:'Adrenalina',d:'Además disparas un 40% más rápido durante 4 s.'}],
 sobrecarga:[{id:'sob_onda',n:'Descarga inicial',d:'Al activarla sueltas una onda que daña y empuja.'},{id:'sob_larga',n:'Condensadores',d:'La sobrecarga dura 2,5 s más.'}],
 nube:[{id:'nub_sigue',n:'Nube fiel',d:'La nube se mueve contigo.'},{id:'nub_pura',n:'Destilado puro',d:'Veneno un 60% más fuerte y nube un 25% más grande.'}],
 sombra:[{id:'som_cadena',n:'Cadena de sombras',d:'Si el golpe mata, puedes repetirlo al momento.'},{id:'som_corro',n:'Filo doble',d:'El golpe alcanza también a los enemigos de alrededor.'}],
 torretas:[{id:'tor_tercera',n:'Tercera torreta',d:'Despliegas una torreta más.'},{id:'tor_larga',n:'Contrato largo',d:'Duran 4 s más y disparan un 40% más fuerte.'}]
};
const mejorasHab=k=>MEJ_HAB[k]||HAB_GEN;
const hm=id=>!!(P&&P.cap.hm&&P.cap.hm.includes(id));
const icoHab=k=>ICON['h_'+k]?'h_'+k:k==='inyeccion'?'esti':'h_otra';

/* ---------- mano de cartas ---------- */
const RAREZA={comun:{n:'Común',col:'#9aa6b4'},rara:{n:'Rara',col:'#5cc8e8'},epica:{n:'Épica',col:'#c79bff'},leg:{n:'Evolución',col:'#ffb547'}};
const habActual=()=>P.hab&&HAB[P.hab]?P.hab:(CAPITANES[P.cap.id].hab||'embestida');
const armasActivas=()=>P.cap.armas.slice(0,capArmas(P));
function mazoCartas(){const m=[];
 for(const c of MEJORAS){if(c.si&&!c.si(P))continue;m.push({c:{...c,tipo:'Atributo',rar:c.rar||'comun',ico:c.ico},w:c.rar?.4:1})}
 for(const a of armasActivas())if((a.t||1)<3)m.push({c:{id:'arma_'+a.id,n:ARMAS[a.id].n+' '+TIER[a.t+1],d:a.t===1?'Sube a rango II: más daño y más cadencia.':RAMAS_ARMA[a.id]?'Sube a rango III y eliges una de sus dos ramas.':'Sube a rango III: más daño y más cadencia.',tipo:'Arma',rar:'rara',ico:ARMAS[a.id].icono,ap:()=>{a.t++}},w:a.t===1?.55:.4,arma:1});
 const k=habActual();for(const q of mejorasHab(k))if(!hm(q.id))m.push({c:{...q,tipo:HAB[k].n,rar:'rara',ico:icoHab(k),ap:()=>{(P.cap.hm=P.cap.hm||[]).push(q.id)}},w:.7,arma:1});
 return m}
/* la evolución posible: arma a rango III con su objeto en el equipo */
const evoLista=()=>armasActivas().find(a=>(a.t||1)>=3&&!a.ev&&EVOS[a.id]&&P.cap.objetos.includes(EVOS[a.id].obj));
function cartasNivel(n=3){const m=mazoCartas(),op=[];
 const ev=evoLista();if(ev){const E=EVOS[ev.id];op.push({id:'evo_'+ev.id,n:E.n,d:ARMAS[ev.id].n+' + '+OBJETOS[E.obj].n+'. '+E.d,tipo:'Evolución',rar:'leg',ico:ARMAS[ev.id].icono,ap:()=>{ev.ev=1}})}
 const saca=f=>{const L=f?m.filter(f):m;if(!L.length)return;let t=L.reduce((a,q)=>a+q.w,0)*Math.random();const q=L.find(q=>(t-=q.w)<=0)||L[L.length-1];m.splice(m.indexOf(q),1);op.push(q.c)};
 /* dos de cada tres manos traen algo que cambia tu arma o tu habilidad */
 if(op.length<n&&Math.random()<.66&&m.some(q=>q.arma))saca(q=>q.arma);
 while(op.length<n&&m.length)saca();return op.sort(()=>Math.random()-.5)}
/* aplica una carta (en combate o en el mapa). Devuelve el arma que necesita elegir rama, si la hay */
function aplicarCarta(c){const v0=statsCap(P).vidaMax;if(c.ap)c.ap();
 for(const k in c.ef||{}){if(k==='vidaMax')P.cap.vidaMax+=c.ef[k];else P.cap.st[k]=(P.cap.st[k]||0)+c.ef[k]}
 const v1=statsCap(P).vidaMax,sube=Math.max(0,v1-v0);
 if(C&&C.pl&&!C.ship){C.cs=statsCap(P);C.pl.max=v1;C.pl.hp=Math.min(v1,C.pl.hp+sube);if(hm('hab_rapida')&&C.pl.habK)C.pl.habMax=recargaHab(C.pl.habK,false)}
 else P.cap.vida=Math.min(v1,P.cap.vida+sube);
 return armaSinRama()}
const recargaHab=(k,ship)=>HAB[k].cd*(ship?(nhm('nh_rapida')?.8:1):(1-.3*Math.min(1,tieneEsp(P,'reloj')))*(hm('hab_rapida')?.8:1));
const armaSinRama=()=>P&&P.cap.armas.find(a=>(a.t||1)>=3&&RAMAS_ARMA[a.id]&&!a.r);
/* elegir la rama de un arma que acaba de llegar a rango III */
function elegirRama(a,cb){sfx('nivel');mostrarSubida(RAMAS_ARMA[a.id].map(r=>({...r,tipo:'Rama de arma',rar:'epica',ico:ARMAS[a.id].icono})),r=>{a.r=r.id;cb&&cb(r)},{tit:'Elige la rama de tu arma',tag:ARMAS[a.id].n.toUpperCase()+' A RANGO III'})}
/* ramas pendientes (compras y fusiones): se eligen en cuanto se vuelve al mapa sin nada más abierto */
function ramasPendientes(){if(!P||escena!=='mapa'||!armaSinRama())return;if(UI.querySelector('.capa')||(typeof CONSJ!=='undefined'&&CONSJ)){setTimeout(ramasPendientes,700);return}
 const a=armaSinRama();elegirRama(a,r=>{guardar();toast(ARMAS[a.id].n+': '+r.n+'.');alEsc=menuPausa;setTimeout(ramasPendientes,200)})}

/* ---------- efectos de ramas y evoluciones en combate ---------- */
const aturdir=(e,t)=>{if(!e.E.jefe&&!e.E.fija)e.aturdido=Math.max(e.aturdido||0,t)};
/* el enemigo con más vida al alcance (mira de caza) */
const masFuerte=(p,alc)=>{let b=null;for(const e of C.en)if(e.hp>0&&!e.bajo&&e.k!=='mina'&&Math.hypot(e.x-p.x,e.y-p.y)<alc&&(!b||e.hp>b.hp))b=e;return b};
/* nb: balas recién disparadas por el arma w. Aquí se les pone lo que dan su rama y su evolución */
function retoqueArma(A,w,p,nb,tg,dmg,alc){const a=w.a,r=a.r,ev=a.ev;if(!r&&!ev)return;
 const clon=(b,o)=>{const c={...b,hit:[],...o};C.bl.push(c);return c},gira=(b,an)=>{const c=Math.cos(an),s=Math.sin(an);return{vx:b.vx*c-b.vy*s,vy:b.vx*s+b.vy*c}};
 if(a.id==='pistola'){const b=nb[0];if(!b)return;if(ev)b.reb=(b.reb||0)+2;
  if(r==='doble'){const v=Math.hypot(b.vx,b.vy)||1,ox=-b.vy/v*4,oy=b.vx/v*4;b.x+=ox;b.y+=oy;clon(b,{x:b.x-ox*2,y:b.y-oy*2})}
  else if(r==='cargado'&&(w.n=(w.n||0)+1)%4===0){b.dmg*=2.4;b.area=30;b.gordo=2.2}}
 else if(a.id==='escopeta')for(const b of nb){if(r==='rebote')b.reb=(b.reb||0)+1;if(ev)b.area=20;
  if(r==='posta'){b.gordo=2.4;b.perf+=1;b.alGolpe=(e,q)=>{aturdir(e,.5);if(!e.E.jefe&&!e.E.fija){const v=Math.hypot(q.vx,q.vy)||1;e.x+=q.vx/v*26;e.y+=q.vy/v*26}}}}
 else if(a.id==='rifle'){for(const b of nb){if(r)b.gordo=1.4;if(ev)b.alGolpe=e=>{if(!e.E.jefe&&e.hp>0&&e.hp<e.max*.25){e.hp=0;C.nums.push({x:e.x,y:e.y-26,v:0,life:0,col:'#ffd34d'});C.fx.push({x:e.x,y:e.y,vx:0,vy:0,life:.14,col:'#9d84ff',ring:1})}}}}
 else if(a.id==='llamas'){for(const b of nb){if(r==='ancha')clon(b,gira(b,(Math.random()-.5)*.95));if(ev&&Math.random()<.1)brasa(b.x+b.vx*b.life*.8,b.y+b.vy*b.life*.8,15,2.2,dmg*2.2)}}
 else if(a.id==='granada'){const L=[...nb];if(ev)for(const s of[-1,1]){const b=nb[0],o=gira(b,s*.34),d=Math.hypot(b.tx-b.x,b.ty-b.y),v=Math.hypot(b.vx,b.vy)||1;L.push(clon(b,{...o,tx:b.x+o.vx/v*d,ty:b.y+o.vy/v*d}))}
  if(r==='racimo')for(const b of L)b.alEstallar=q=>{for(let i=0;i<3;i++){const an=i*2.094+Math.random(),R=26;C.bl.push({x:q.x,y:q.y,vx:Math.cos(an)*70,vy:Math.sin(an)*70,col:q.col,life:.5,dmg:q.dmg*.45,area:q.area*.6,perf:1,hit:[],gr:1,fuego:q.fuego,tx:q.x+Math.cos(an)*R,ty:q.y+Math.sin(an)*R})}}}
 else if(a.id==='hacha'){for(const b of nb){if(ev)b.rad=A.rad;if(r==='giro')b.flota=.8;if(r==='par'){const o=gira(b,.42);clon(b,o);Object.assign(b,gira(b,-.42))}}}}
/* esquirlas de la mina de metralla */
function esquirlas(m){for(let i=0;i<8;i++){const a=i/8*6.283;C.bl.push({x:m.x,y:m.y,vx:Math.cos(a)*230,vy:Math.sin(a)*230,col:'#ffb070',life:.42,dmg:m.dmg*.35,area:0,perf:2,hit:[]})}}
/* fuego propio en el suelo: quema a los enemigos que lo pisan */
/* vapor: 1 si es una nube de vapor (cañón de vapor) y no llamas: solo cambia el dibujo */
function brasa(x,y,r,t,dmg,vapor){C.brasas=C.brasas||[];if(C.brasas.length>40)C.brasas.shift();C.brasas.push({x,y,r,t,t0:t,dmg,tk:0,vapor})}
function actualizaCartas(dt){limpiaBalas();const L=C.brasas;if(!L||!L.length)return;
 for(const b of L){b.t-=dt;b.tk-=dt;if(b.tk<=0){b.tk=.4;for(const e of C.en)if(e.hp>0&&!e.bajo&&!e.E.nave&&Math.hypot(e.x-b.x,(e.y-b.y)*1.3)<b.r+e.E.r*.6)golpe(e,b.dmg,b.vapor?'#e8f0f4':'#ff9a3c',0,!b.vapor)}}
 C.brasas=L.filter(b=>b.t>0)}
function dibujaBrasas(g){for(const b of C.brasas||[]){const a=Math.min(1,b.t/.5);
  if(b.vapor){for(let i=0;i<7;i++){const k=i*.9+b.x,q=(C.t*.7+i*.31)%1,X=b.x+Math.cos(k)*b.r*.6,Y=b.y+Math.sin(k)*b.r*.36-q*12,s=3+q*6;g.globalAlpha=a*(1-q)*.42;g.fillStyle=i%2?'#d8e0e4':'#aab4bc';g.beginPath();g.ellipse(X,Y,s,s*.7,0,0,6.283);g.fill()}continue}
  g.globalAlpha=.4*a;g.fillStyle='#7a2a10';g.beginPath();g.ellipse(b.x,b.y,b.r,b.r*.62,0,0,6.283);g.fill();
  for(let i=0;i<6;i++){const k=i*1.05+b.x,q=(C.t*2.2+i*.37)%1,X=b.x+Math.cos(k)*b.r*.62,Y=b.y+Math.sin(k)*b.r*.36-q*9,s=(1-q)*3.4+.6;g.globalAlpha=a*(1-q*.7);g.fillStyle=q<.35?'#ffe08a':q<.7?'#ff9a3c':'#c8441c';g.fillRect(X-s/2,Y-s/2,s,s)}}g.globalAlpha=1}

/* ---------- mejoras de habilidad en combate: antes de usarla (devuelve las cifras) y después ---------- */
function trasHab(k,p,cs){const S2=A2();
 /* doble carga: el primer uso apenas gasta recarga */
 if(k==='embestida'){if(hm('emb_doble')){if(!p.usada){p.usada=1;p.hab=.3}else p.usada=0}if(p.dash&&hm('emb_fuego'))p.dash.fuego=6*cs.dano}
 else if(k==='torbellino'){let n=0;if(hm('tor_sangre')){for(const e of C.en)if(Math.hypot(e.x-p.x,e.y-p.y)<58+e.E.r)n++;n=Math.min(6,n);if(n){p.hp=Math.min(p.max,p.hp+n);C.nums.push({x:p.x,y:p.y-30,v:n,life:.7,col:'#9fffb0'})}}
  if(hm('tor_balas'))borraBalas(p.x,p.y,96)}
 else if(k==='humo'&&C.humo){if(hm('hum_veneno'))C.humo.dano=4*cs.dano;if(hm('hum_refugio'))C.humo.refugio=1}
 else if(k==='inyeccion'){if(hm('iny_furia'))p.furia=4;if(hm('iny_grupo'))for(const a of C.al){if(a.guion)continue;const lev=a.ko;a.ko=0;a.hp=Math.min(a.max,Math.max(0,a.hp)+a.max*.35);if(lev)a.inv=1;C.nums.push({x:a.x,y:a.y-22,v:Math.round(a.max*.35),life:.7,col:'#9fffb0'})}}
 else if(k==='sobrecarga'){if(hm('sob_larga'))p.sobre+=2.5;if(hm('sob_onda'))C.pulsos.push({x:p.x,y:p.y,r:6,max:105,dmg:12*cs.dano,hit:[],col:'#ff8a5a',empuje:1.6})}
 else if(k==='nube'){const n=S2.nub[S2.nub.length-1];if(hm('nub_sigue'))n.sigue=1;if(hm('nub_pura')){n.v*=1.6;n.r*=1.25}}
 else if(k==='torretas'){if(hm('tor_tercera'))S2.tor.push({...S2.tor[S2.tor.length-1],x:p.x,y:p.y-20});if(hm('tor_larga'))for(const t of S2.tor.slice(-(hm('tor_tercera')?3:2))){t.t+=4;t.dmg*=1.4}}}
/* golpe de Paso de sombra: lo llama usarHab2 con el enemigo golpeado */
function trasSombra(e,p,cs){if(hm('som_corro'))for(const o of C.en)if(o!==e&&o.hp>0&&Math.hypot(o.x-e.x,o.y-e.y)<54)golpe(o,20*cs.dano,'#5ce1ff');
 if(hm('som_cadena')&&e.hp<=0)p.hab=.15}
/* el chorro de la válvula borra las balas que toca */
function limpiaBalas(){for(const b of C.bl)if(b.limpia)for(const q of C.eb)if(q.life>0&&Math.hypot(q.x-b.x,q.y-b.y)<11){q.life=0;C.vapBalas=(C.vapBalas||0)+1;C.fx.push({x:q.x,y:q.y,vx:0,vy:0,life:.15,col:'#e8f0f4',big:1})}}
function borraBalas(x,y,r){for(const b of C.eb)if(Math.hypot(b.x-x,b.y-y)<r){b.life=0;C.fx.push({x:b.x,y:b.y,vx:0,vy:0,life:.2,col:'#dfe4f3',big:1})}}
