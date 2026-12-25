/* La Sombra del Leviatán: seis armas nuevas.
   Tienda: látigo de plasma, lanzadardos tóxico y mortero de racimo.
   Reserva del mercado (renombre o planos del cofre): rayo de partículas, singularidad y torreta desplegable. */
Object.assign(ARMAS,{
 latigo:{n:'Látigo de plasma',d:'Un latigazo largo y estrecho que golpea a todo lo que alcanza en línea.',dano:8,cd:.75,alc:92,col:'#ff5ab4',tipo:'latigo',precio:65,icono:'lati',et:['energia','filo']},
 dardos:{n:'Lanzadardos tóxico',d:'Dardos rápidos que envenenan. El veneno se acumula y daña con el tiempo.',dano:2.5,cd:.38,alc:200,vel:430,col:'#9fe870',tipo:'dardo',ven:1.4,precio:60,icono:'dard',et:['balistica']},
 mortero:{n:'Mortero de racimo',d:'Un proyectil cae sobre el enemigo y suelta cinco bombas pequeñas alrededor.',dano:9,cd:1.9,alc:230,col:'#ffb35a',tipo:'mortero',n2:5,area:24,precio:90,icono:'mort',et:['explosivo']},
 haz:{n:'Rayo de partículas',d:'Rayo continuo que atraviesa. Cuanto más tiempo sigue al mismo blanco, más daña.',dano:.9,cd:.12,alc:190,col:'#ff6ad0',tipo:'haz',precio:95,icono:'haz',et:['energia'],res:200},
 singu:{n:'Singularidad',d:'Lanza una esfera que atrae a los enemigos cercanos y luego estalla.',dano:24,cd:2.8,alc:220,col:'#b07bff',tipo:'singu',area:64,precio:110,icono:'sing',et:['energia','explosivo'],res:400},
 torreta:{n:'Torreta desplegable',d:'Coloca una torreta que dispara sola durante 7 segundos. Hasta dos a la vez.',dano:5,cd:5.5,alc:170,col:'#ffd34d',tipo:'torreta',n2:2,precio:100,icono:'torr',et:['balistica','energia'],res:250}});

/* ramas y evoluciones (js/cartas.js): cada una deja una marca en el arma (A) y el arma la lee al disparar */
Object.assign(RAMAS_ARMA,{
 latigo:[{id:'doble',n:'Doble latigazo',d:'Cada latigazo golpea también a tu espalda.',mod:A=>{A.atras=1;A.dano*=1.1}},
  {id:'presa',n:'Látigo de presa',d:'Atrae y aturde a quien alcanza, y le hace un 30% más de daño.',mod:A=>{A.presa=1;A.dano*=1.3}}],
 dardos:[{id:'rafaga',n:'Ráfaga de dardos',d:'Tres dardos en abanico, un 40% más flojos.',mod:A=>{A.n2=3;A.dano*=.6;A.ven*=.6}},
  {id:'neuro',n:'Neurotoxina',d:'El veneno frena a los enemigos y se acumula hasta el doble.',mod:A=>{A.dano*=1.2;A.ven*=2;A.topeVen=14;A.neuro=1}}],
 mortero:[{id:'incendio',n:'Racimo incendiario',d:'Las bombas pequeñas dejan fuego en el suelo.',mod:A=>{A.arde=1}},
  {id:'saturacion',n:'Fuego de saturación',d:'Cuatro bombas pequeñas más, que cubren más terreno.',mod:A=>{A.n2+=4;A.abre=1}}],
 haz:[{id:'partido',n:'Haz partido',d:'Un segundo rayo busca a otro enemigo.',mod:A=>{A.rayos=2;A.dano*=.85}},
  {id:'fusion',n:'Haz de fusión',d:'Sobre el mismo blanco llega a hacer cuatro veces más daño, en vez de dos.',mod:A=>{A.rampa=4}}],
 singu:[{id:'gemela',n:'Estrella doble',d:'Lanza dos esferas, cada una a un grupo, un 30% más flojas.',mod:A=>{A.esferas=2;A.dano*=.7}},
  {id:'horizonte',n:'Horizonte de sucesos',d:'La esfera es un 35% más grande y dura casi un segundo más.',mod:A=>{A.area*=1.35;A.mas=.8}}],
 torreta:[{id:'bateria',n:'Batería',d:'Puedes tener cuatro torretas a la vez y las colocas más a menudo.',mod:A=>{A.n2=4;A.cd*=.55}},
  {id:'pesada',n:'Cañón pesado',d:'Dispara más despacio, pero cada bala estalla y hace el triple de daño.',mod:A=>{A.pesada=1}}]});
Object.assign(EVOS,{
 latigo:{obj:'botas',n:'Danza del látigo',d:'Tras cada latigazo das una vuelta entera que golpea a todo lo que te rodea.',mod:A=>{A.dano*=1.2;A.danza=1}},
 dardos:{obj:'colmillo',n:'Sangre negra',d:'Cuando el veneno de un enemigo llega al tope, revienta, daña a los de alrededor y te cura 1.',mod:A=>{A.dano*=1.3;A.ven*=1.2;A.sangre=1}},
 mortero:{obj:'armadura',n:'Artillería pesada',d:'Cada disparo es una salva de tres proyectiles.',mod:A=>{A.salva=3;A.dano*=.75}},
 haz:{obj:'cargador',n:'Rayo perpetuo',d:'No pierde la carga al cambiar de blanco, y quien muere por él estalla.',mod:A=>{A.dano*=1.35;A.perpetuo=1}},
 singu:{obj:'brujula',n:'Agujero negro',d:'Se traga las balas enemigas y a quien le quede menos de una quinta parte de la vida.',mod:A=>{A.dano*=1.25;A.negro=1}},
 torreta:{obj:'loro',n:'Escolta mecánica',d:'Las torretas vuelan a tu alrededor, duran tres segundos más y disparan un 30% más fuerte.',mod:A=>{A.dano*=1.3;A.vuela=1}}});

/* iconos: metal, latón y brillo, a mano como los demás */
Object.assign(ICON,{
 lati:[30,18,[['r',2,9,9,4,'#3a2a3a'],['r',3,9.5,7,1,'#6a4a6a'],['r',10,8.5,3,5,GM3],['e',11.5,11,1,1,'#ff5ab4',{glow:1}],
  ['p',[13,10,18,6,23,5,27,7,29,11,27,10,23,7.4,18,8.6,13.6,12],'#ff5ab4',{glow:1}],['p',[13,10.6,18,7,23,6,26.5,7.6,23,6.6,18,7.8],'#ffd0ec',{glow:1}]]],
 dard:[30,16,[['p',[3,9,7,9,8,14,4,14],'#4a3426'],['r',5,6,16,4.4,GM2],['r',5,6,16,1,GM1],['r',8,10.4,4,2,GM3],['r',21,7,5,2.4,GM3],
  ['r',13,4,5,2,'#3a6a3a'],['r',13.5,4.4,4,1,'#9fe870',{glow:1}],['l',25,8.2,29.5,8.2,.8,'#c8d0dc'],['p',[29,7.4,30,8.2,29,9],'#9fe870']]],
 mort:[28,20,[['p',[4,18,24,18,22,15,6,15],GM3],['p',[9,15,13,4,18,4,19,15],GM2],['p',[12.4,4,18.6,4,18,6,13,6],GM1],['r',13,3,5,1.4,GM4],
  ['e',15.5,10,2,2,'#ffb35a',{glow:1}],['r',6,15,16,1,GM1],['e',8,17,1,1,'#c9a227'],['e',20,17,1,1,'#c9a227']]],
 haz:[30,16,[['p',[3,9,7,9,8,14,4,14],'#4a3426'],['r',4,5,12,5,GM2],['e',16,7.5,3.4,3.4,GM3],['e',16,7.5,2,2,'#ff6ad0',{glow:1}],
  ['r',19,6.6,8,1.8,GM1],['r',19,6.6,8,.6,GM4],['r',26,6,2,3,GM3],['r',27.6,7,2.4,1,'#ffd0f0',{glow:1}],['r',6,10,4,1.6,GM3]]],
 sing:[26,20,[['p',[3,12,8,12,9,17,4,17],'#4a3426'],['r',4,8,8,5,GM2],['e',16,10,7,7,GM3],['e',16,10,5.4,5.4,'#1a0a2a'],['e',16,10,3.6,3.6,'#6a3ab0',{glow:1}],
  ['e',16,10,1.6,1.6,'#e8d0ff',{glow:1}],['l',10.4,4.6,21.6,15.4,.6,'#b07bff'],['l',10.4,15.4,21.6,4.6,.6,'#b07bff']]],
 torr:[26,22,[['p',[4,20,22,20,19,16,7,16],GM3],['r',11,11,4,5,GM2],['e',13,10,5,4,GM2],['e',13,9.4,4,3,GM1],['r',15,8.4,9,2,GM3],['r',15,8.4,9,.6,GM4],
  ['e',13,9.6,1.4,1.4,'#ffd34d',{glow:1}],['r',6,19,14,1,'#c9a227'],['r',7.6,16.6,1.2,3,GM4],['r',17.2,16.6,1.2,3,GM4]]]});

/* estado de las armas nuevas dentro del combate */
const A2=()=>C.a2||(C.a2={lat:[],mor:[],haz:[],sin:[],tor:[]});
/* devuelve true si el arma es de las nuevas y ya la ha gestionado */
function armaNueva(A,w,p,cs,cad,dmg,alc,pb){const t=A.tipo,S2=A2();
 if(!['latigo','dardo','mortero','haz','singu','torreta'].includes(t))return false;
 if(t==='torreta'){if(w.cd<=0&&C.en.length){w.cd=A.cd/cad;const mias=S2.tor.filter(q=>q.w===w);if(mias.length>=A.n2)mias[0].t=0;
   S2.tor.push({w,x:p.x+p.face*14,y:p.y+6,t:7+(A.vuela?3:0),cd:.3,dmg:dmg*(A.pesada?3:1),alc,col:A.col,a:0,ap:0,pesada:A.pesada,vuela:A.vuela});sfx('torretaPon',p.x,evo(w))}return true}
 const tg=near(p.x,p.y,C.en,alc+10);
 /* la carga va con el reloj del combate: de 1 a 2 en dos décimas; con el haz de fusión, de 1 a 4 en unos dos segundos.
    Rayo perpetuo: no se pierde al cambiar de blanco, solo tras segundo y medio sin ninguno */
 if(t==='haz'){const dth=Math.min(.1,C.t-(w.th??C.t));w.th=C.t;if(!tg){if(!A.perpetuo||C.t-(w.visto||0)>1.5){w.hz=null;w.rampa=1}return true}w.visto=C.t;
  const mx=A.rampa||2,toca=w.cd<=0;if(w.hz!==tg){w.hz=tg;if(!A.perpetuo||!w.rampa)w.rampa=1}else w.rampa=Math.min(mx,(w.rampa||1)+dth*(mx>2?1.6:4.8));if(toca)w.cd=A.cd/cad;
  const ox=p.x+p.face*8,oy=p.y-4;p.face=tg.x>p.x?1:-1;
  const lanza=(q,k)=>{const a=Math.atan2(q.y-oy,q.x-ox);S2.haz.push({x1:ox,y1:oy,x2:ox+Math.cos(a)*alc,y2:oy+Math.sin(a)*alc,k:Math.min(3,k),col:A.perpetuo?'#ff4a9a':A.col,life:.05});if(!toca)return;
   for(const e of C.en){if(e.hp<=0||e.bajo)continue;const ex=e.x-ox,ey=e.y-oy,pr=ex*Math.cos(a)+ey*Math.sin(a);if(pr<0||pr>alc)continue;
    if(Math.abs(-ex*Math.sin(a)+ey*Math.cos(a))<e.E.r+3){let d=dmg*k,cr=Math.random()<cs.crit;if(cr)d*=2;golpe(e,d,A.col,cr);
     if(A.perpetuo&&e.hp<=0&&!e.estallado){e.estallado=1;C.hazBoom=(C.hazBoom||0)+1;explosion(e.x,e.y,32*areaMul(),dmg*8,e)}}}};
  lanza(tg,w.rampa);
  /* el segundo rayo, al más cercano que no esté ya en la línea del primero */
  if(A.rayos===2){const a=Math.atan2(tg.y-oy,tg.x-ox),o=near(p.x,p.y,C.en,alc+10,q=>q!==tg&&q.hp>0&&Math.abs(-(q.x-ox)*Math.sin(a)+(q.y-oy)*Math.cos(a))>q.E.r+3);if(o)lanza(o,w.rampa)}
  if(toca)sfx('haz',ox,evo(w));return true}
 if(!tg||w.cd>0)return true;
 w.cd=A.cd/cad;const ox=p.x+p.face*8,oy=p.y-4;p.face=tg.x>p.x?1:-1;
 if(t==='latigo'){const ang=Math.atan2(tg.y-p.y,tg.x-p.x);sfx('latigo',p.x,evo(w));const da=(e,k)=>{let d=dmg*k,cr=Math.random()<cs.crit;if(cr)d*=2;golpe(e,d,A.col,cr);
   /* Látigo de presa: tira del enemigo hasta dejarlo a mano */
   if(A.presa&&!e.E.jefe&&!e.E.fija){const dx=p.x-e.x,dy=p.y-e.y,l=Math.hypot(dx,dy)||1,q=Math.min(34,Math.max(0,l-28))/l;e.x+=dx*q;e.y+=dy*q;aturdir(e,.35)}};
  for(const g of A.atras?[ang,ang+Math.PI]:[ang]){S2.lat.push({x:p.x,y:p.y-4,ang:g,len:alc,life:.18,col:A.presa?'#ff8a3a':A.col,s:Math.random()<.5?1:-1});
   for(const e of C.en){if(e.hp<=0||e.bajo)continue;const dx=e.x-p.x,dy=e.y-p.y,pr=dx*Math.cos(g)+dy*Math.sin(g);if(pr<-4||pr>alc+e.E.r)continue;if(Math.abs(-dx*Math.sin(g)+dy*Math.cos(g))<e.E.r+9)da(e,1)}}
  /* Danza del látigo: la vuelta entera, un poco más corta y más floja */
  if(A.danza){const R=alc*.8;S2.lat.push({x:p.x,y:p.y-4,ang,len:R,life:.3,t0:.3,col:A.col,vuelta:1});for(const e of C.en)if(e.hp>0&&!e.bajo&&Math.hypot(e.x-p.x,e.y-p.y)<R+e.E.r)da(e,.4);C.danzas=(C.danzas||0)+1}}
 else if(t==='dardo'){const n=A.n2||1;for(let i=0;i<n;i++){disparo(ox,oy,tg.x,tg.y,{vel:A.vel,col:A.sangre?'#c83a5a':A.col,dmg,perf:1+pb,sp:(i-(n-1)/2)*.17});const b=C.bl[C.bl.length-1];b.ven=A.ven*cs.dano*(1+.4*((w.a.t||1)-1));b.topeVen=A.topeVen;b.dardo=1;if(A.neuro||A.sangre)b.alGolpe=e=>{if(A.neuro)e.neuro=1;if(A.sangre)e.sangre=A.topeVen||7}}sfx('dardo',ox,evo(w))}
 else if(t==='mortero'){/* la salva reparte los proyectiles entre los enemigos cercanos; si faltan, caen alrededor */
  const L=[tg];for(let i=1;i<(A.salva||1);i++)L.push(near(tg.x,tg.y,C.en,150,q=>!L.includes(q)&&q.hp>0)||{x:tg.x+Math.cos(i*2.6+w.cd)*34,y:tg.y+Math.sin(i*2.6+w.cd)*26});
  L.forEach((q,i)=>S2.mor.push({x0:ox,y0:oy,tx:q.x+(q.vx||0)*.5,ty:q.y+(q.vy||0)*.5,t:-i*.12,dur:.5,dmg,area:A.area*areaMul(),n:A.n2+(w.a.t>=3?2:0),grande:1,arde:A.arde,abre:A.abre}));sfx('mortero',ox,evo(w))}
 else if(t==='singu'){const L=[tg];if(A.esferas===2)L.push(near(tg.x,tg.y,C.en,240,q=>q!==tg&&q.hp>0&&Math.hypot(q.x-tg.x,q.y-tg.y)>60)||{x:p.x*2-tg.x,y:p.y*2-tg.y});
  for(const q of L)S2.sin.push({x:ox,y:oy,tx:q.x,ty:q.y,f:0,t:0,dmg,area:A.area*areaMul(),col:A.col,dur:1.2+(A.mas||0),negro:A.negro});sfx('singu',ox,evo(w))}
 return true}
/* el veneno se acumula: cada dardo suma daño por segundo y renueva la duración */
/* tope: hasta dónde se acumula (7 de serie; el veneno de reina llega al doble). Nunca baja el que ya tuviera */
function envenenar(e,v,tope=7){e.venS=Math.max(e.venS||0,Math.min(tope*C.cs.dano,(e.venS||0)+v));e.venT=3;e.venK=e.venK||.5}
function actualizaArmas2(dt){if(!C.a2&&!C.en.some(e=>e.venT>0))return;const S2=A2();
 for(const e of C.en)if(e.venT>0&&e.hp>0){e.venT-=dt;e.venK-=dt;if(e.neuro&&!e.E.jefe&&!e.E.fija&&!e.bajo){e.x-=(e.vx||0)*dt*.4;e.y-=(e.vy||0)*dt*.4}
  /* Sangre negra: con el veneno al tope, revienta y empieza de nuevo */
  if(e.sangre&&e.venS>=e.sangre*C.cs.dano*.98){const d=e.venS*2.4,p=C.pl;e.venS*=.25;C.reventones=(C.reventones||0)+1;golpe(e,d,'#ff5a7a');for(const o of C.en)if(o!==e&&o.hp>0&&!o.bajo&&Math.hypot(o.x-e.x,o.y-e.y)<46)golpe(o,d*.7,'#ff5a7a');
   C.fx.push({x:e.x,y:e.y,vx:0,vy:0,life:.14,col:'#ff5a7a',ring:1});for(let i=0;i<10;i++){const a=i*.628;C.fx.push({x:e.x,y:e.y,vx:Math.cos(a)*110,vy:Math.sin(a)*80,life:.35,col:i%2?'#c83a5a':'#5a1a2a'})}if(p.hp<p.max){p.hp=Math.min(p.max,p.hp+1);C.fx.push({x:p.x,y:p.y-14,vx:0,vy:-20,life:.4,col:'#ff6a7a',big:1})}}
  if(e.venK<=0){e.venK=.5;golpe(e,e.venS*.5,'#9fe870');C.fx.push({x:e.x+(Math.random()-.5)*10,y:e.y-6,vx:0,vy:-22,life:.35,col:'#9fe870'})}if(e.venT<=0)e.venS=0}
 for(const l of S2.lat)l.life-=dt;S2.lat=S2.lat.filter(l=>l.life>0);
 for(const h of S2.haz)h.life-=dt;S2.haz=S2.haz.filter(h=>h.life>0);
 for(const m of S2.mor){m.t+=dt;if(m.cebo&&m.t>m.vuelo)atraeCebo(m,dt);if(m.t>=m.dur){m.fin=1;if(m.grande){explosion(m.tx,m.ty,m.area*1.1,m.dmg);for(let i=0;i<m.n;i++){const a=i/m.n*6.283+Math.random()*.5,r=m.abre?(i%2?20:46)+Math.random()*14:22+Math.random()*16;
    S2.mor.push({x0:m.tx,y0:m.ty-4,tx:m.tx+Math.cos(a)*r,ty:m.ty+Math.sin(a)*r*.8,t:-i*(m.abre?.04:.06),dur:.32,dmg:m.dmg,area:m.area,n:0,arde:m.arde})}}
   else{explosion(m.tx,m.ty,m.area,m.dmg);if(m.arde)brasa(m.tx,m.ty,17,2.4,m.dmg*.16)}}}S2.mor=S2.mor.filter(m=>!m.fin);
 for(const s of S2.sin){s.t+=dt;
  if(s.f===0){const d=Math.hypot(s.tx-s.x,s.ty-s.y),v=230*dt;if(d<=v||s.t>2){s.f=1;s.t=0;sfx('pulso',s.x)}else{s.x+=(s.tx-s.x)/d*v;s.y+=(s.ty-s.y)/d*v}}
  else{s.tk=(s.tk||0)-dt;if(s.tk<=0){s.tk=.2;for(const e of C.en)if(e.hp>0&&Math.hypot(e.x-s.x,e.y-s.y)<s.area+e.E.r)golpe(e,s.dmg*.14,'#b07bff')}
   for(const e of C.en){if(e.hp<=0||e.E.jefe||e.E.fija)continue;const dx=s.x-e.x,dy=s.y-e.y,d=Math.hypot(dx,dy);if(d<s.area*1.2&&d>3){const k=Math.min(d,(90+(s.area*1.2-d))*dt);e.x+=dx/d*k;e.y+=dy/d*k}}
   if(Math.random()<.8){const a=Math.random()*6.283,r=s.area*(.6+Math.random()*.5);C.fx.push({x:s.x+Math.cos(a)*r,y:s.y+Math.sin(a)*r*.8,vx:-Math.cos(a)*r*2.2,vy:-Math.sin(a)*r*1.8,life:.4,col:Math.random()<.5?'#b07bff':'#e8d0ff'})}
   /* Agujero negro: balas y moribundos, dentro */
   if(s.negro){for(const b of C.eb)if(b.life>0&&Math.hypot(b.x-s.x,b.y-s.y)<s.area*.8){b.life=0;C.tragaN=(C.tragaN||0)+1;C.fx.push({x:b.x,y:b.y,vx:(s.x-b.x)*3,vy:(s.y-b.y)*3,life:.25,col:'#e8d0ff'})}
    for(const e of C.en)if(e.hp>0&&!e.bajo&&!e.E.jefe&&!e.E.fija&&e.hp<e.max*.2&&Math.hypot(e.x-s.x,e.y-s.y)<s.area*.6){golpe(e,e.hp+1,'#e8d0ff');C.engullidos=(C.engullidos||0)+1;for(let i=0;i<6;i++)C.fx.push({x:e.x+(Math.random()-.5)*16,y:e.y+(Math.random()-.5)*16,vx:(s.x-e.x)*3,vy:(s.y-e.y)*3,life:.3,col:'#b07bff'})}}
   if(s.t>=(s.dur||1.2)){s.fin=1;explosion(s.x,s.y,s.area,s.dmg);C.pulsos.push({x:s.x,y:s.y,r:6,max:s.area,dmg:0,hit:C.en.slice(),col:'#b07bff'})}}}
 S2.sin=S2.sin.filter(s=>!s.fin);
 /* Escolta mecánica: se reparten en círculo y siguen al capitán */
 const vue=S2.tor.filter(q=>q.vuela);vue.forEach((q,i)=>{const p=C.pl,a=C.t*.9+i*6.283/vue.length,X=p.x+Math.cos(a)*34,Y=p.y+Math.sin(a)*24,k=Math.min(1,dt*6);q.x+=(X-q.x)*k;q.y+=(Y-q.y)*k});
 for(const q of S2.tor){q.t-=dt;q.cd-=dt;q.ap=Math.min(1,q.ap+dt*4);const e=near(q.x,q.y,C.en,q.alc);if(e){q.a=Math.atan2(e.y-q.y+4,e.x-q.x);if(q.cd<=0&&q.ap>=1){q.cd=q.pesada?.8:.36;
   disparo(q.x+Math.cos(q.a)*8,q.y-(q.vuela?18:6)+Math.sin(q.a)*8,e.x,e.y,{vel:q.pesada?300:360,col:q.pesada?'#ff9a3c':q.col,dmg:q.dmg,perf:1,area:q.pesada?26*areaMul():0});if(q.pesada)C.bl[C.bl.length-1].gordo=1.8;sfx('torretaN',q.x)}}}
 S2.tor=S2.tor.filter(q=>q.t>0)}
/* dibujo: lo sólido va antes de la capa de luz; los rayos y el plasma, después */
function dibujaArmas2(g){const S2=C.a2;if(!S2)return;
 for(const q of S2.tor){if(q.vuela){/* dron: sombra en el suelo, cuerpo en el aire y dos rotores */const y=q.y-18+Math.sin(C.t*5+q.x*.1)*1.4;g.globalAlpha=(q.t<1.5&&(C.t*10|0)%2?.5:1)*q.ap;g.fillStyle='#0007';g.fillRect(q.x-6,q.y+3,12,2);
   g.fillStyle='#1c1e24';g.fillRect(q.x-6,y-4,12,8);g.fillStyle='#71747d';g.fillRect(q.x-5,y-3,10,5);g.fillStyle='#a8adb8';g.fillRect(q.x-5,y-3,10,1.4);const rw=(C.t*30|0)%2?5:3;g.fillStyle='#c8d0dc';for(const s of[-1,1]){g.fillRect(q.x+s*7-rw,y-6,rw*2,1);g.fillRect(q.x+s*7-.5,y-6,1,3)}
   g.save();g.translate(q.x,y+1);g.rotate(q.a);g.fillStyle='#35373f';g.fillRect(0,q.pesada?-2.4:-1.5,q.pesada?9:10,q.pesada?4.8:3);g.fillStyle='#8f929a';g.fillRect(0,q.pesada?-2.4:-1.5,9,1);g.restore();g.fillStyle=q.pesada?'#ff9a3c':'#ffd34d';g.fillRect(q.x-1,y-1.5,2,2);g.globalAlpha=1;continue}
  const s=q.ap,y=q.y-(1-s)*6,parp=q.t<1.5&&(C.t*10|0)%2;g.globalAlpha=parp?.5:1;
  g.fillStyle='#0008';g.fillRect(q.x-8,q.y+2,16,3);g.fillStyle='#35373f';g.fillRect(q.x-7,y-2,14,4);g.fillStyle='#4c4f58';g.fillRect(q.x-3,y-7,6,6);
  g.fillStyle='#71747d';g.fillRect(q.x-4,y-10,8,4);g.save();g.translate(q.x,y-8);g.rotate(q.a);const G=q.pesada?1.7:1;g.fillStyle='#35373f';g.fillRect(0,-1.5*G,10+(G>1?2:0),3*G);g.fillStyle='#8f929a';g.fillRect(0,-1.5*G,10,1);if(G>1){g.fillStyle='#2a2c33';g.fillRect(10,-3.2,2.6,6.4)}g.restore();
  g.fillStyle=q.pesada?'#ff9a3c':'#ffd34d';g.fillRect(q.x-1,y-9,2,2);g.globalAlpha=1}
 for(const m of S2.mor){const k=Math.min(1,Math.max(0,m.t/(m.vuelo||m.dur)));if(m.t<0)continue;const x=m.x0+(m.tx-m.x0)*k,y=m.y0+(m.ty-m.y0)*k-Math.sin(k*Math.PI)*(m.grande?70:22);
  g.fillStyle='#0006';g.fillRect(m.tx-3*k,m.ty,6*k,2);
  if(m.oro){/* la bolsa trucada de Vantor: en el suelo da saltitos hasta que estalla */const X=x|0,Y=(y-(k>=1&&(C.t*9|0)%2?1:0))|0;g.fillStyle=OUT;g.fillRect(X-4,Y-4,9,8);g.fillRect(X-2,Y-6,5,2);g.fillStyle='#8a5a34';g.fillRect(X-3,Y-3,7,6);g.fillStyle='#b88050';g.fillRect(X-3,Y-3,3,4);g.fillStyle='#ffd34d';g.fillRect(X-1,Y-5,3,1);g.fillRect(X,Y-2,1,4);g.fillStyle=(C.t*12|0)%2?'#ff4d4d':'#fff0b0';g.fillRect(X+2,Y-6,1,1);continue}
  g.fillStyle='#2e3642';g.fillRect(x-(m.grande?2.5:1.5),y-(m.grande?2.5:1.5),m.grande?5:3,m.grande?5:3);g.fillStyle='#ffb35a';g.fillRect(x-.5,y-.5,1,1)}}
function dibujaArmas2Luz(g){const S2=C.a2;if(!S2)return;
 for(const h of S2.haz){const w=1+h.k;for(const[a,c]of[[w*3,h.col],[w,'#ffffff']]){g.strokeStyle=c;g.globalAlpha=a===w*3?.45:.95;g.lineWidth=a;g.beginPath();g.moveTo(h.x1,h.y1);
   const n=8;for(let i=1;i<=n;i++){const k=i/n;g.lineTo(h.x1+(h.x2-h.x1)*k+(i<n?(Math.random()-.5)*h.k*1.6:0),h.y1+(h.y2-h.y1)*k+(i<n?(Math.random()-.5)*h.k*1.6:0))}g.stroke()}g.globalAlpha=1}
 for(const l of S2.lat){if(l.vuelta){/* la vuelta entera: un arco que recorre el círculo y deja estela */const u=1-l.life/l.t0,a1=l.ang+u*6.6,a0=a1-2.6*Math.min(1,u*3);for(const[wd,col,al]of[[5,l.col,.35],[1.8,'#ffd0ec',.95]]){g.strokeStyle=col;g.globalAlpha=al*Math.min(1,l.life/.08);g.lineWidth=wd;g.beginPath();g.ellipse(l.x,l.y,l.len,l.len*.82,0,a0,a1);g.stroke()}g.globalAlpha=1;continue}
  const k=l.life/.18,c=Math.cos(l.ang),s=Math.sin(l.ang),cx=-s*l.s,cy=c*l.s;
  for(const[wd,col,al]of[[4,l.col,.4*k],[1.6,'#ffd0ec',k]]){g.strokeStyle=col;g.globalAlpha=al;g.lineWidth=wd;g.beginPath();g.moveTo(l.x,l.y);
   g.quadraticCurveTo(l.x+c*l.len*.5+cx*l.len*.35*k,l.y+s*l.len*.5+cy*l.len*.35*k,l.x+c*l.len,l.y+s*l.len);g.stroke()}g.globalAlpha=1;
  g.fillStyle='#ffffff';g.fillRect(l.x+c*l.len-1.5,l.y+s*l.len-1.5,3,3)}
 for(const s of S2.sin){const r=s.f?8+Math.sin(C.t*30)*1.5:5;g.fillStyle='#b07bff';g.globalAlpha=.35;g.beginPath();g.arc(s.x,s.y,r*2,0,7);g.fill();
  g.globalAlpha=1;g.fillStyle='#e8d0ff';g.beginPath();g.arc(s.x,s.y,r*.6,0,7);g.fill();g.globalCompositeOperation='source-over';g.fillStyle='#0a0414';g.beginPath();g.arc(s.x,s.y,r*.45,0,7);g.fill();g.globalCompositeOperation='lighter';
  if(s.negro){const R=s.f?13:7;g.save();g.globalCompositeOperation='source-over';g.fillStyle='#05020a';g.beginPath();g.arc(s.x,s.y,R*.72,0,7);g.fill();g.restore();for(const[rx,c,w]of[[1.5,'#ff9a4a',2],[1.25,'#ffe0a0',1]]){g.strokeStyle=c;g.globalAlpha=.85;g.lineWidth=w;g.beginPath();g.ellipse(s.x,s.y,R*rx,R*rx*.36,-.35,0,7);g.stroke()}g.globalAlpha=1}
  if(s.f){g.strokeStyle='#b07bff';g.globalAlpha=.5;g.lineWidth=1;g.beginPath();g.ellipse(s.x,s.y,s.area*(1.2-((s.t*1.5)%1)*.8),s.area*.8*(1.2-((s.t*1.5)%1)*.8),0,0,7);g.stroke();g.globalAlpha=1}}
 for(const b of C.bl)if(b.dardo){g.strokeStyle='#e8ffd8';g.lineWidth=1;const v=Math.hypot(b.vx,b.vy)||1;g.beginPath();g.moveTo(b.x,b.y);g.lineTo(b.x-b.vx/v*6,b.y-b.vy/v*6);g.stroke()}}
