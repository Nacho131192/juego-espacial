/* La Sombra del Leviatán: la ruta del Leviatán (campaña principal, docs/campana-leviatan.md)
   Fase 2: el sector 1, la Corriente de los Ecos. Balleneros (arponero, despiezador, gasero y ballenera),
   el viejo Tobías Espina (lugarteniente) y la capitana Ámbar (jefa y perseguidora).
   Los dibujos salen del catálogo de la fase 0 (herramientas/leviatan/), con la paleta «óxido y cuero». */

/* ---------- colores ---------- */
const LB1='#a85a32',LB2='#7a3e22';/* hule de la facción: óxido y cuero */
const LPAN='#2e3a40',LCUE='#5a3a24',LHIE='#4a4e56',LHIE2='#2a2c32',LACE='#c8ccd4',LHU='#e2d8c0',LHU2='#b8ab8a',LLAM='#ffcf5a',LCAB='#8a7a5a',LMAD='#6b4a30',LPIEL='#d49a6a',LOJO='#7fe3ff';

/* ---------- piezas comunes de los dibujos ---------- */
/* el pirata sin pañuelo ni parche, para ponerle otra cabeza */
const cabezaLimpia=P=>[...P.filter(p=>!(p[0]==='p'&&(p[2]==='#c8324e'||p[2]==='#a8283e'))&&!(p[0]==='l'&&(p[6]==='#7a1a2a'||(p[1]===9.4&&p[2]===5)))&&!(p[0]==='r'&&((p[5]==='#ffffff'&&p[2]<5)||(p[1]===10.4&&p[2]===6.2)))),
 ['r',11.2,6.3,.9,1,DARK,{t:0}]];
/* ballenero: abrigo de hule de la facción y pantalón oscuro */
const BALL=(f,m={})=>RE(cabezaLimpia(sinEspada(PIR(f))),{'#e6e0d0':LB1,'#7a5034':LB2,'#3a2c44':LPAN,...m});
const SUESTE=(c=LB1,c2=LB2)=>[['e',13,3.8,4.2,3,c],['p',[6.2,5.2,19.8,5.4,20.8,7,13,6.4,6,7.6],c2],['p',[6,5.6,9.4,5.6,9,11,6,10],c],
 ...DT([['l',9.4,2.6,12,1.2,.5,'#fff0b0',.9],['l',6.6,5.5,19.6,5.7,.5,'#fff0b0',.6]])];
const arpon=(x,y,col=LACE)=>[['p',[x,y-1.3,x+5.5,y,x,y+1.3],col],...DT([['l',x+1,y-1.1,x+2.4,y-2.6,.5,col,1],['l',x+1,y+1.1,x+2.4,y+2.6,.5,col,1]])];
const dientesCirc=(cx,cy,r,n,col)=>Array.from({length:n},(_,i)=>{const a=i*2*Math.PI/n;return['p',[cx+Math.cos(a-.2)*r,cy+Math.sin(a-.2)*r,cx+Math.cos(a)*(r+1.6),cy+Math.sin(a)*(r+1.6),cx+Math.cos(a+.2)*r,cy+Math.sin(a+.2)*r],col]});
const motorB=(x,w=6)=>[['r',x,0,w,5,GM3],['r',x+1,.4,w-2,1.6,ENG,{glow:1}]];

/* ---------- dibujos (personas mirando a la derecha; naves con la proa abajo) ---------- */
/* arponero «escafandra»: casco de buzo de latón, botella de aire y fusil arponero con carrete */
const ARPONERO=f=>[['r',1.6,11.4,4.4,10,'#5a6068'],['e',3.8,11.4,2.2,1.2,'#6a7078'],
 ...BALL(f),
 ['r',8.4,10.6,9.4,2.6,'#5e4a32'],['e',13,7,5.4,5.4,'#8c6c44'],['e',14.8,7.4,3.3,3.3,'#5e4a32'],['e',14.8,7.4,2.5,2.5,GLASS],['e',14.2,6.6,.8,.8,LOJO,{glow:1}],
 ['l',6,13,9,10.5,.9,LHIE2],
 ['r',12,19.6,18,2.2,'#3a3e46'],['e',15,22.2,3,3,LCAB],['e',15,22.2,1.4,1.4,LHIE2],...arpon(30,20.7),['e',20.6,22.8,1.6,1.6,LPIEL],
 ...DT([['l',9,4,12,2,.5,'#d8b878',.9],...[0,1,2,3,4,5].map(i=>{const a=i*Math.PI/3;return['r',14.8+Math.cos(a)*2.9-.25,7.4+Math.sin(a)*2.9-.25,.5,.5,'#c8a870',1]}),['l',12,19.8,30,19.8,.5,'#7a7e88',1],['r',2,14,3.6,.5,'#2a2c32',.1],['r',2,18,3.6,.5,'#2a2c32',.1]])];
/* despiezador «brazo-sierra»: gafas de soldador y un disco de sierra de pistón en lugar del brazo */
const DESPIEZADOR=f=>[...BALL(f),['r',10,5.6,6.8,2,LHIE2],['e',12,6.6,1.1,1.1,'#ff9a3c',{glow:1}],['e',15,6.6,1.1,1.1,'#ff9a3c',{glow:1}],
 ['r',17.4,12,6.4,6,LHIE],['l',21,16,25.4,21,2.6,'#3a3e46'],['e',27.6,23.4,5,5,LACE],['e',27.6,23.4,3.2,3.2,'#9aa0aa'],['e',27.6,23.4,1.4,1.4,LHIE2],
 ...dientesCirc(27.6,23.4,4.6,10,'#e8ecf0'),
 ...DT([['l',18,12.4,23.4,12.4,.5,'#8a8f98',1],['r',19,14,.6,.6,'#c8cfd8',1],['r',22,14,.6,.6,'#c8cfd8',1],['l',24.6,20,26,18.4,.5,'#8a8f98',.9],['l',25,21.6+f,30,25.6-f,.5,'#ffffff',.9]])];
/* gasero «tanques»: máscara de filtro, dos tanques a la espalda y una boquilla */
const GASERO=f=>[['r',1.6,11,3.6,12,'#6a7048'],['r',4.6,11,3.6,12,'#5a6040'],['e',3.4,11,1.8,1,'#8a9060'],['e',6.4,11,1.8,1,'#7a8050'],
 ...BALL(f),...SUESTE(),['e',14.8,9.2,2.6,2.2,'#3a3e46'],['e',17,10.2,1.6,1.6,'#6a7048'],['e',11.6,7,1.1,1.1,'#9fff6a',{glow:1}],['e',14.8,7,1.1,1.1,'#9fff6a',{glow:1}],
 ['l',7,15,19,22.4,.9,LHIE2],['r',19.6,21,8,2,LHIE],['e',28.6,22,1.4,1.4,'#c8ff9a',{glow:1}],['e',20.6,22.8,1.6,1.6,LPIEL],
 ...DT([['r',2,14,6.4,.6,'#c9a227',1],['r',2,19,6.4,.6,'#c9a227',1],['e',17,10.2,.8,.8,'#2a2c32',.2],['l',19.6,21.2,27.6,21.2,.5,'#7a7e88',1]])];
/* ballenera «chalupa»: casco largo, cañón arponero en la proa y tambor de cable */
const BALLENERA=()=>[...motorB(20),...motorB(28),
 ['l',18,22,8,28,1.4,LHIE],['l',36,22,46,28,1.4,LHIE],['e',7,30,3,6,'#5a4a3a'],['e',47,30,3,6,'#4a3c30'],['e',7,26,1,1,LLAM,{glow:1}],['e',47,26,1,1,LLAM,{glow:1}],
 ['p',[19,3,35,3,38,14,36,36,27,46,18,36,16,14],'#6a5a48',{g:'h'}],['p',[27,3,35,3,38,14,36,36,27,46],'#5a4c3e',{g:'h'}],
 ['r',21,8,12,5,'#3a3e46'],['r',22.4,9.4,9,1.8,GLASS],['e',27,24,5,5,'#5a4a36'],['e',27,24,3.2,3.2,LCAB],['e',27,24,1.2,1.2,LHIE2],
 ['r',25.4,38,3.2,9,LHIE2],['p',[25,46,27,51,29,46],LACE],
 ...DT([['l',19,3,16,14,.5,'#a89880',.95],['l',16,14,18,36,.5,'#9a8a74',.85],['l',18,36,27,46,.5,'#9a8a74',.8],...[0,1,2,3].map(i=>['l',17.6,16+i*5,36.4,16+i*5,.6,LB1,.9]),
  ...[0,1,2,3].map(i=>['r',23+i*2.2,9.8,1,.7,'#ffe0a0',1]),['l',27,29,27,38,.5,LCAB,.8],['l',20,30,22,33,.5,RUST,.5],['l',33,10,35,14,.5,RUST,.45]])];
/* arponero con lanza de hueso: la base del viejo Tobías */
const ARPONERO_HUESO=f=>[['e',7.4,15,3,3,LCAB],['e',7.4,15,1.6,1.6,LPAN],
 ...BALL(f,{'#e6e0d0':LCUE,'#7a5034':LB1}),
 ['p',[8.6,10,8.8,3.6,13,1.2,17.2,3.6,17.6,10,16.4,6.2,9.8,6.2],LB2],['p',[8.8,6,9,3.6,13,1.4,13,6],LB1],
 ['p',[17,12.4,22.6,11.8,22.2,15,17.4,15.4],LHU],['p',[17.6,12.4,18.4,9.4,19.4,12.2],LHU2],['p',[20,12,21.2,9,22,11.9],LHU2],
 ['l',21,31,24,6.4,.9,LMAD],['p',[22.4,6.8,24.4,0,26,6.6],LHU],['e',20.6,22.8,1.6,1.6,LPIEL],
 ...DT([['l',23,4,22,6,.5,LHU2,1],['l',25.4,4,26.6,6,.5,LHU2,1],['l',8,17,21.6,26,.5,LCAB,.8],['l',10,7,12,6.2,.5,'#1a1020',.1]])];
/* el viejo Tobías Espina: veterano de barba blanca con collar de dientes de leviatán y un arpón de hueso enorme */
const TOBIAS=f=>T(SC([
 ...RE(ARPONERO_HUESO(f),{'#3a2418':'#d8d0c0','#24140c':'#a8a090'}),['p',[9.6,8.6,16.4,8.6,16,13,13,14.4,10,13],'#d8d0c0'],
 ...[0,1,2,3,4].map(i=>['p',[9.4+i*1.4,12.6,10+i*1.4,14.6,10.6+i*1.4,12.6],LHU]),['l',25,31,27.4,2,1.1,LMAD],['p',[25.8,3,27.6,-4,29.4,3],LHU]],1.55),3,6);
/* la capitana Ámbar: gabán largo de hule, sombrero de capitana con hueso y una lanza-arpón */
const AMBAR=f=>T(SC([
 ['e',13,7.2,4.3,4.6,'#2a1a14'],['p',[9,7,5.6,10,5,15.6,8,12],'#2a1a14'],...RE(sinBarba(cabezaLimpia(sinEspada(PIR(f)))),{'#e6e0d0':LB1,'#7a5034':LB2,'#3a2c44':LPAN}),
 ['p',[5.5,20,10,20,9,31,4,31],LB2],['p',[16,20,20.6,20,22,31,17,31],LB2],['r',5.5,21.5,15,2,'#2a2420'],['r',12,21.6,2,1.8,'#c8a040'],
 ['p',[6,4.6,20,4.6,21,6.2,5.6,6.2],'#2a2420'],['r',9,.6,8,4.4,'#2a2420'],['r',9,3.2,8,1.2,'#a83a2a'],['e',13,2.4,1.2,1,LHU],
 ['l',22,33,26.4,1,.9,LMAD],['p',[25.4,4,26.6,-3,27.8,4],LHU],['e',20.6,22.8,1.6,1.6,LPIEL],
 ...DT([['l',5,22,4.4,30,.5,LB1,.9],['l',17,22,18,30,.5,LB1,.6],['l',6.6,4.8,19.6,4.8,.5,'#5a4a40',1]])],2),2,6);

/* registro de sprites (se llama desde registrarBase) */
function registrarLev(){regS('arponero',37,35,ARPONERO);regS('despiezador',34,35,DESPIEZADOR);regS('gasero',31,35,GASERO);
 reg1('ballenera',Math.ceil(54*ESC_NAVE),Math.ceil(51*ESC_NAVE),SCN(BALLENERA(),ESC_NAVE));
 regS('tobias',50,62,TOBIAS);regS('ambar',64,78,AMBAR);registrarLev2()}
/* icono de la jefa en el mapa */
const JEFE_ICONO={ambar:()=>raster(36,44,SOB(SC(AMBAR(0),.55)))};
/* retratos para los diálogos */
Object.assign(RETR,{
 ambar:()=>raster(32,30,SOB(BUSTO({piel:'#d9a07a',pelo:'#2a1a14',fem:1,ropa:LB1,ropa2:LB2,cuello:'#2a2420',som:'tricornio',somC:'#2a2420',somC2:'#a83a2a'}))),
 tobias:()=>raster(32,30,SOB(BUSTO({piel:'#c88a62',pelo:'#d8d0c0',barba:1,ropa:LCUE,ropa2:LB1,som:'gorra',somC:LB2,somC2:'#5a3a24'})))});
Object.assign(NOMBRE,{ambar:'La capitana Ámbar',tobias:'El viejo Tobías Espina'});

/* ---------- enemigos ---------- */
Object.assign(ENEM,{
 arponero:{k:'arponero',vida:11,vel:32,dano:4,xp:2,ia:'arponero',r:12,cd:3.2,dist:150,d:'Su arpón te engancha y te arrastra hacia él. Apártate de la línea; una embestida rompe el cable.'},
 despiezador:{k:'despiezador',vida:20,vel:36,dano:6,xp:2,ia:'despiezador',r:13,d:'Avisa y embiste con la sierra. Apártate y golpéale mientras se recupera.'},
 gasero:{k:'gasero',vida:12,vel:30,dano:2,xp:2,ia:'gasero',r:12,cd:3.4,dist:140,d:'Lanza nubes de gas que te frenan. No te quedes dentro.'},
 ballenera:{k:'ballenera',vida:60,vel:30,dano:5,xp:5,ia:'ballenera',r:30,nave:1,cd:3,dist:180,d:'Sus arpones tiran de tu nave hacia ella.'},
 tobias:{k:'tobias',vida:400,vel:28,dano:7,xp:20,ia:'jefe_tobias',r:22,jefe:1,lug:1,n:'EL VIEJO TOBÍAS ESPINA, ARPONERO MAYOR'},
 ambar:{k:'ambar',vida:560,vel:34,dano:7,xp:30,ia:'jefe_ambar',r:26,jefe:1,n:'LA CAPITANA ÁMBAR'}});
BOCAS.ballenera=[[0,32]];

/* arpones con cable: si dan, arrastran al jugador (o a su nave) hacia quien lo lanzó */
const radioJugador=()=>C.ship?spr.ship[0].width/(3*ESC_NAVE)+8:12;
function lanzaArpon(e,a,sp,dmg){const[ox,oy]=e.E.nave?bocaFuego(e,0):[e.x+Math.cos(a)*14,e.y-4+Math.sin(a)*14];
 (C.arpones||(C.arpones=[])).push({x:ox,y:oy,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,life:1.7,e,dmg});sfx('lanzar',e.x)}
const mirarA=(e,p,dt,max=2.2)=>{const obj=Math.atan2(p.y-e.y,p.x-e.x);if(e.mira===undefined)e.mira=obj;const da=((obj-e.mira+Math.PI*3)%(Math.PI*2))-Math.PI;e.mira+=Math.max(-max*dt,Math.min(max*dt,da))};
/* embestida en línea (despiezador y capitana): aviso con la línea, carrera y recuperación */
function embestida(e,dt,ang,vel,o){const p=C.pl;
 if(e.em===1){e.tt-=dt;if((e.t*14|0)%2)e.fl=.04;if(e.tt<=0){e.em=2;e.tt=o.dur;e.golpeo=0;sfx('carga',e.x)}return[e.da,0]}
 if(e.em===2){e.tt-=dt;if(!e.golpeo&&Math.hypot(p.x-e.x,p.y-e.y)<o.r){e.golpeo=1;herirJugador(e.dano*o.k,e.x,e.y)}if(e.tt<=0){e.em=3;e.tt=o.rec}return[e.da,o.vel]}
 if(e.em===3){e.tt-=dt;if(e.tt<=0)e.em=0;return[ang,0]}
 return null}
const empiezaEmbestida=(e,ang,aviso)=>{e.em=1;e.tt=aviso;e.da=ang};

Object.assign(IA_NUEVAS,{
 /* arponero: guarda la distancia, apunta medio segundo (se ve el cable tenso) y dispara */
 arponero(e,dt,tg,dT,ang,vel){const p=C.pl,E=e.E;
  if(e.st===1){e.tt-=dt;e.mira=Math.atan2(p.y-e.y,p.x-e.x);e.face=Math.cos(e.mira)>0?1:-1;if(e.tt<=0){e.st=0;e.cd=E.cd*(.8+Math.random()*.4);lanzaArpon(e,e.mira,240,e.dano)}return[ang,0]}
  if(dT<E.dist-30)ang+=Math.PI;else if(dT<E.dist+30)vel*=.2;
  if(e.cd<=0&&dT<E.dist+120&&!C.tiron){e.st=1;e.tt=.55;sfx('apunta',e.x)}return[ang,vel]},
 /* despiezador: se acerca, avisa y embiste con la sierra; después se queda vendido un momento */
 despiezador(e,dt,tg,dT,ang,vel){const r=embestida(e,dt,ang,vel,{dur:.42,vel:280,r:20,k:1.4,rec:.8});if(r)return r;
  if(dT<80&&e.cd<=0){empiezaEmbestida(e,ang,.5);e.cd=1.8;grito('sierra','¡Va a embestir con la sierra! ¡Apártate de la línea roja!');return[ang,0]}return[ang+Math.sin(C.t*3+e.wob)*.3,vel]},
 /* gasero: lanza botes que sueltan una nube de gas; dentro, te mueves más despacio */
 gasero(e,dt,tg,dT,ang,vel){const p=C.pl,E=e.E;if(dT<E.dist-30)ang+=Math.PI;else if(dT<E.dist+30)vel*=.2;
  if(e.cd<=0&&dT<E.dist+100){e.cd=E.cd*(.85+Math.random()*.3);(C.botes||(C.botes=[])).push({x0:e.x+e.face*10,y0:e.y-6,tx:p.x+(Math.random()-.5)*20,ty:p.y+(Math.random()-.5)*14,t:0,dur:.8});sfx('lanzar',e.x)}
  return[ang,vel]},
 /* ballenera: nave que guarda la distancia, gira la proa hacia ti y dispara arpones que tiran de tu nave */
 ballenera(e,dt,tg,dT,ang,vel){const p=C.pl,E=e.E;mirarA(e,p,dt);
  if(e.st===1){e.tt-=dt;if(e.tt<=0){e.st=0;e.cd=E.cd*(.8+Math.random()*.4);lanzaArpon(e,e.mira,230,e.dano)}return[ang,vel*.2]}
  if(dT<E.dist)ang+=Math.PI;else if(dT<E.dist+40)vel*=.25;
  if(e.cd<=0&&dT<E.dist+160&&!C.tiron){e.st=1;e.tt=.6;sfx('apunta',e.x)}
  else if(e.cd<=0&&dT<E.dist+160&&C.tiron){e.cd=1.2;const[bx,by]=bocaFuego(e,0);disparoEn(bx,by,p.x,p.y,e.dano*.7,'#ff9a3c',150)}return[ang,vel]},
 /* el viejo Tobías: abanicos de arpones, clava arpones en el suelo que estorban y, herido, llama a los despiezadores */
 jefe_tobias(e,dt,tg,dT,ang,vel){const p=C.pl,fu=e.hp<e.max*.5;
  if(dT<100)ang+=Math.PI;else if(dT<150)vel*=.3;
  if(e.cd<=0){const n=fu?5:3,a0=Math.atan2(p.y-e.y,p.x-e.x);for(let i=0;i<n;i++)lanzaArpon(e,a0+(i-(n-1)/2)*.22,230,e.dano*.8);e.cd=fu?2.2:2.8}
  e.est=(e.est??4)-dt;if(e.est<=0){e.est=fu?5:6.5;for(let i=0;i<3;i++){const a=i*2.1+Math.random(),r=40+Math.random()*30;(C.estacas||(C.estacas=[])).push({x:Math.max(30,Math.min(CW-30,p.x+Math.cos(a)*r)),y:Math.max(40,Math.min(CH-30,p.y+Math.sin(a)*r*.7)),t:7,arm:.7,cd:0})}sfx('lanzar',e.x);grito('estacas','¡Ha clavado arpones en el suelo! ¡No los pises!')}
  if(fu&&e.t%9<dt)for(let i=0;i<2;i++)spawnEn('despiezador',e.x+(i?36:-36),e.y+10);
  return[ang,vel]},
 /* la capitana Ámbar, en tres fases: carga con la lanza; arpón y carga encadenados; llama a su tripulación */
 jefe_ambar(e,dt,tg,dT,ang,vel){const p=C.pl,fa=e.hp>e.max*.66?1:e.hp>e.max*.33?2:3;
  if(fa!==e.fase){if(e.fase)banner(fa===2?'ÁMBAR SACA LOS ARPONES':'ÁMBAR LLAMA A SU TRIPULACIÓN',1.6);e.fase=fa}
  const r=embestida(e,dt,ang,vel,{dur:.5,vel:330,r:26,k:1.5,rec:fa===3?.4:.6});if(r)return r;
  /* si su arpón acaba de engancharte, carga sin aviso largo */
  if(C.tiron&&C.tiron.e===e&&fa>=2){empiezaEmbestida(e,ang,.25);return[ang,0]}
  e.carga=(e.carga??2)-dt;if(e.carga<=0){empiezaEmbestida(e,ang,.7);grito('ambarCarga','¡La capitana va a cargar con la lanza! ¡Sal de la línea roja!');e.carga=fa===3?2.4:3.2;return[ang,0]}
  if(fa>=2&&e.cd<=0&&!C.tiron){lanzaArpon(e,ang,270,e.dano*.8);e.cd=fa===3?2.6:3.4}
  if(fa===3&&e.t%8<dt){spawnEn('arponero',e.x-40,e.y+20);spawnEn('despiezador',e.x+40,e.y+20)}
  return[ang,dT<70?vel*.3:vel*.8]}});

/* cada fotograma: arpones en vuelo, arrastre, botes de gas, nubes y arpones clavados */
function actualizaLev(dt){const p=C.pl;if(!p)return;const rj=radioJugador();
 if(C.arpones){for(const a of C.arpones){a.x+=a.vx*dt;a.y+=a.vy*dt;a.life-=dt;
   if(a.life>0&&p.inv<=0&&Math.hypot(p.x-a.x,p.y-a.y)<rj){a.life=0;herirJugador(a.dmg,a.x,a.y);if(!C.tiron&&a.e.hp>0){C.tiron={e:a.e,t:.7};C.ship?grito('arponNave','¡Nos han arponeado! ¡Apártate de su proa!'):grito('arpon','¡Te ha enganchado! ¡Embiste para romper el cable!')}}}
  C.arpones=C.arpones.filter(a=>a.life>0&&a.x>-40&&a.x<CW+40&&a.y>-40&&a.y<CH+40)}
 if(C.tiron){const T2=C.tiron,e=T2.e;T2.t-=dt;const d=Math.hypot(e.x-p.x,e.y-p.y)||1,tope=C.ship?60:26;
  if(e.hp<=0||p.dash||T2.t<=0||d<tope)C.tiron=null;else{const v=(C.ship?140:190)*dt;p.x+=(e.x-p.x)/d*v;p.y+=(e.y-p.y)/d*v}}
 if(C.botes){for(const b of C.botes){b.t+=dt;if(b.t>=b.dur){b.fin=1;(C.gases||(C.gases=[])).push({x:b.tx,y:b.ty,r:30,t:4.5});sfx('enAcido',b.tx)}}C.botes=C.botes.filter(b=>!b.fin)}
 if(C.gases){for(const g of C.gases){g.t-=dt;if(Math.hypot((p.x-g.x)/g.r,(p.y-g.y)/(g.r*.65))<1){p.lento=Math.max(p.lento,.25);grito('gas','¡Gas! ¡Nos frena! ¡Sal de la nube!')}}C.gases=C.gases.filter(g=>g.t>0)}
 if(C.estacas){for(const s of C.estacas){s.t-=dt;s.arm-=dt;s.cd-=dt;if(s.arm<=0&&s.cd<=0&&Math.hypot(p.x-s.x,(p.y-s.y)*1.3)<14){s.cd=1;herirJugador(3,s.x,s.y);p.lento=Math.max(p.lento,.8)}}C.estacas=C.estacas.filter(s=>s.t>0)}
 actualizaLev2(dt)}
/* en el suelo: nubes de gas y arpones clavados */
function dibujaSueloLev(g){const T=C.t;dibujaSueloLev3(g);
 for(const n of C.gases||[]){const a=Math.min(1,n.t/.8);g.globalAlpha=.32*a;g.fillStyle='#7a8a4a';g.beginPath();g.ellipse(n.x,n.y,n.r,n.r*.65,0,0,6.283);g.fill();
  g.globalAlpha=.45*a;g.fillStyle='#b8d080';for(let i=0;i<6;i++){const k=i*1.3+T*.8;g.beginPath();g.ellipse(n.x+Math.cos(k)*n.r*.5,n.y+Math.sin(k*1.2)*n.r*.3,5,3,0,0,6.283);g.fill()}g.globalAlpha=1}
 for(const s of C.estacas||[]){const lista=s.arm<=0;g.globalAlpha=lista?1:.5;g.strokeStyle=LMAD;g.lineWidth=1.4;g.beginPath();g.moveTo(s.x,s.y);g.lineTo(s.x+3,s.y-12);g.stroke();
  g.fillStyle=LHU;g.beginPath();g.moveTo(s.x+3,s.y-12);g.lineTo(s.x+1,s.y-17);g.lineTo(s.x+5.5,s.y-13);g.fill();if(lista){g.strokeStyle='#ff9a3c';g.globalAlpha=.35+.2*Math.sin(T*6);g.beginPath();g.ellipse(s.x,s.y,10,7,0,0,6.283);g.stroke()}g.globalAlpha=1}}
/* en el aire: botes, arpones con su cable, el cable del arrastre y los avisos de carga y de puntería */
function dibujaAireLev(g){const T=C.t,p=C.pl;
 for(const b of C.botes||[]){const k=b.t/b.dur,x=b.x0+(b.tx-b.x0)*k,y=b.y0+(b.ty-b.y0)*k-Math.sin(Math.PI*k)*34;g.fillStyle=OUT;g.fillRect(x-2.5,y-2.5,5,5);g.fillStyle='#6a7048';g.fillRect(x-2,y-2,4,4);g.fillStyle='#c8ff9a';g.fillRect(x-.5,y-3.5,1.5,1.5)}
 g.lineWidth=.6;g.strokeStyle=LCAB;
 for(const a of C.arpones||[]){if(a.e.hp>0){g.globalAlpha=.7;g.beginPath();g.moveTo(a.e.x,a.e.y-4);g.lineTo(a.x,a.y);g.stroke();g.globalAlpha=1}
  const an=Math.atan2(a.vy,a.vx);g.save();g.translate(a.x,a.y);g.rotate(an);g.fillStyle=OUT;g.fillRect(-8,-1.5,10,3);g.fillStyle=LMAD;g.fillRect(-7,-.5,6,1);g.fillStyle=LACE;g.beginPath();g.moveTo(4,0);g.lineTo(-1,-2.5);g.lineTo(-1,2.5);g.fill();g.restore()}
 if(C.tiron){const e=C.tiron.e;g.strokeStyle='#e8d8a8';g.lineWidth=1;g.beginPath();g.moveTo(e.x,e.y-4);g.lineTo(p.x,p.y-4);g.stroke()}
 for(const e of C.en){if(e.hp<=0)continue;
  if((e.k==='arponero'||e.k==='ballenera')&&e.st===1){g.globalAlpha=.25+.2*Math.sin(T*20);g.strokeStyle='#ffcf5a';g.lineWidth=.6;const a=e.mira??Math.atan2(p.y-e.y,p.x-e.x);g.beginPath();g.moveTo(e.x,e.y-4);g.lineTo(e.x+Math.cos(a)*200,e.y-4+Math.sin(a)*200);g.stroke();g.globalAlpha=1}
  if(e.em===1){g.globalAlpha=.3+.3*((T*10|0)%2);g.strokeStyle='#ff4d6d';g.lineWidth=e.E.jefe?3:2;const L=e.E.jefe?165:120;g.beginPath();g.moveTo(e.x,e.y);g.lineTo(e.x+Math.cos(e.da)*L,e.y+Math.sin(e.da)*L);g.stroke();g.globalAlpha=1}}
 dibujaAireLev2(g)}

/* ---------- la campaña ---------- */
CAMP_DATOS.leviatan={n:'La ruta del Leviatán',escala:[1.1],esc:'lev_',
 fin:{t:'Ámbar ha huido',d:'La flota ballenera se retira de la Corriente de los Ecos. La migración sigue hacia el Santuario, y tú con ella.'},
 perseguidor:{n:'La flota de la capitana Ámbar',corto:'Ámbar',de:'de la capitana Ámbar',barra:'La capitana Ámbar te persigue',alcanza:'¡Las balleneras de Ámbar te han alcanzado!',
  emboscada:()=>({en:{ballenera:2,caza:1.5,caza2:1},titulo:'¡Balleneras de Ámbar!'})},
 /* los combates de siempre, con balleneros en lugar de piratas */
 combates:{
  mercante:()=>({en:{arponero:2.4,despiezador:2,gasero:1.2,dron:.4},titulo:'Abordaje a la ballenera'}),
  base:()=>({en:{arponero:2.4,despiezador:2,gasero:1.4,bruto:.6,escudero:.6,cura:.4},titulo:'Asalto a la factoría ballenera'}),
  pecio:()=>({en:{ballenera:1.2,caza:2,minador:.3},titulo:'Balleneros entre los huesos'}),
  defensa:()=>({en:{arponero:2,despiezador:2},titulo:'Los balleneros te abordan'})},
 sectores:[
  {n:'La Corriente de los Ecos',d:'Costillas de leviatán a la deriva, luz fría y la flota ballenera tras la migración.',planeta:'hielo',pc:['#5a8aa8','#3a6a88','#8ac0d8'],jefe:'ambar',esp:4,corriente:1,mus:4,
   elite:()=>({modo:'A',fondo:'cubierta',oleadas:1,dur:999,en:{arponero:2,despiezador:1},jefe:'tobias',botin:'cr',titulo:'El viejo Tobías Espina'}),
   combJefe:()=>({modo:'A',fondo:'base',oleadas:1,dur:999,en:{arponero:2,despiezador:1},jefe:'ambar',botin:'cr',titulo:'La capitana Ámbar'})}]};

/* ---------- escenas ---------- */
Object.assign(ESCENAS,{
 lev_inicio:[{q:'voz',t:'Más allá de la Frontera, la Carta del Vacío guarda un eco frío: el canto del Leviatán que duerme. Y ese canto apunta a la migración.'},
  {q:'voz',t:'Por la Corriente de los Ecos nadan los leviatanes moribundos, camino de su cementerio. Detrás de ellos, siempre, van los balleneros.'},
  {q:'cap',t:'Si los leviatanes saben adónde van, nosotros también. Seguid la corriente: donde brilla, el salto sale gratis.'}],
 lev_lug1:[{q:'tobias',t:'Cuarenta años arponeando bestias del tamaño de una luna, y ahora la capitana me manda a por un carguero.'},{q:'tobias',t:'Quieto, que no duele… mucho.'},{q:'cap',t:'Guárdate el arpón, abuelo.'}],
 lev_jefe1:[{q:'ambar',t:'Así que tú eres el de la carta que canta. Los leviatanes la oyen, ¿sabes? Y adonde van ellos, voy yo.'},
  {q:'ambar',t:'El Comprador paga bien por cada hueso. Por esa carta pagará mucho mejor.'},{q:'cap',t:'Pues que se quede con las ganas.'}],
 lev_final:[{q:'voz',t:'La capitana Ámbar huye entre las costillas a la deriva, con media flota ardiendo.'},
  {q:'ambar',t:'¡Esto no ha terminado! La migración es larga, y en el Santuario no te van a proteger para siempre.'},
  {q:'voz',t:'La corriente sigue hacia el Santuario de los Cantores. La carta canta más fuerte que nunca.'},
  {q:'voz',t:'Fin provisional: la ruta del Leviatán sigue en el sector 2, que todavía está en construcción.'}]});

/* ---------- eventos del sector ---------- */
EVENTOS.push(
 {id:'lev_cria',camp:'leviatan',sec:1,u:1,t:'Una cría herida',d:'Una cría de leviatán flota sola, con un arpón ballenero clavado en el costado. Su canto suena como un llanto.',op:[
  {t:'Arrancarle el arpón (−6 piezas)',si:P=>P.rec.piezas>=6,ef:P=>(dar(P,{piezas:-6}),moral(P,12),cambiaOrden(10),P.amenaza=Math.max(0,P.amenaza-10),'La cría se aleja hacia la corriente. La tripulación sonríe, y los balleneros pierden una pista.')},
  {t:'Seguirla de lejos',ef:P=>(dar(P,{combustible:2}),'Nadando tras ella encuentras un remolino de la corriente: +2 combustible.')},
  {t:'Dejarla',ef:P=>(moral(P,-5),'Nadie dice nada. Nadie mira por la ventana.')}]},
 {id:'lev_eco',camp:'leviatan',sec:1,u:1,t:'Un eco en la carta',d:'La Carta del Vacío vibra y un canto grave atraviesa el casco. Algo enorme responde muy lejos.',op:[
  {t:'Escuchar el canto',ef:P=>(moral(P,8),'Durante un minuto nadie habla. Luego todos trabajan con más ganas.')},
  {t:'Seguir el eco',ef:P=>(dar(P,{mineral:12}),P.amenaza+=6,'El eco te lleva a un banco de mineral entre huesos viejos: +12 mineral. Te has desviado un poco.')}]},
 {id:'lev_despiece',camp:'leviatan',sec:1,u:1,t:'Balleneros despiezando',d:'Una ballenera tiene amarrado un leviatán muerto y lo corta a trozos con sierras del tamaño de una grúa.',op:[
  {t:'Atacarlos',ef:()=>({combate:'mercante',txt:'¡Al abordaje de la ballenera!',gana:P=>(dar(P,{cr:40}),'Liberas el cadáver y te quedas con su paga: +40 créditos.')})},
  {t:'Comprarles mineral (30 CR, +14 mineral)',si:P=>P.rec.cr>=30,ef:P=>(dar(P,{cr:-30,mineral:14}),'Te venden mineral de hueso. Huele a mar viejo.')},
  {t:'Pasar de largo',ef:()=>'Los dejas trabajar. El ruido de las sierras te sigue un buen rato.'}]});

/* =====================================================================================
   Sector 2: el Santuario de los Cantores
   ===================================================================================== */
/* confianza de la Orden Peregrina (de −100 a 100): mejora lo que ofrecen sus templos */
const orden=()=>(P&&P.orden)||0;
function cambiaOrden(v){if(P)P.orden=Math.max(-100,Math.min(100,orden()+v))}
const nivelOrden=()=>orden()>=60?3:orden()>=30?2:1;
/* el Contramaestre: ballenero enorme con ancla-garfio y escudo de omóplato de leviatán */
const CONTRAMAESTRE=f=>T(SC([
 ...RE(cabezaLimpia(sinEspada(PIR(f))),{'#e6e0d0':LB2,'#7a5034':'#3a2a22','#3a2c44':LPAN,'#d49a6a':'#b07a52'}),...SUESTE(LB1,LB2),
 ['l',24,2,24,28,1.4,LHIE],['p',[19,26,24,31,29,26,28.4,29,24,33,19.6,29],LHIE],['e',24,2.4,1.6,1.6,LHIE2],['l',21,4,27,4,1,LHIE],['e',20.6,22.8,1.6,1.6,'#b07a52'],
 ['p',[.6,14,7.6,12.6,9,26,4.6,31,.4,25],LHU],['p',[1.6,15,6.6,14,7.6,24,4.6,28,1.4,24],LHU2],
 ...DT([['l',1,15,7,13.4,.5,'#ffffff',.9],['l',3,17,6,25,.5,'#8e8670',.3],['l',22.6,3.4,25.4,3.4,.5,'#8a8f98',1],['l',23.4,3,23.4,27,.5,'#8a8f98',1]])],1.85),3,1);
/* un cantor que te acompaña en combate: túnica violeta, capucha e incensario de luz */
const CANTOR_AL=f=>[...RE(cabezaLimpia(sinEspada(PIR(f))),{'#e6e0d0':'#4a3a5a','#7a5034':'#32283e','#3a2c44':'#2a2232'}),
 ['p',[8.6,10,8.8,3.6,13,1.2,17.2,3.6,17.6,10,16.4,6.2,9.8,6.2],'#5a4a6a'],['r',11.6,14,1.6,7,'#c8a040'],['r',10,16,4.8,1.4,'#c8a040'],
 ['l',20.6,23,22+f,28,.5,LCAB],['e',22+f,29,2.2,1.8,'#c8a040'],['e',22+f,28.6,1,1,'#ffe3a0',{glow:1}]];
/* la nave insignia de Ámbar: una ballenera grande (lugarteniente del sector 2, en el espacio) */
const INSIGNIA=()=>[...SC(BALLENERA(),1.5),['e',40.5,36,4,4,'#a83a2a'],['e',40.5,36,2,2,LLAM,{glow:1}]];
function registrarLev2(){regS('contramaestre',60,66,CONTRAMAESTRE);regS('cantorAl',30,35,CANTOR_AL);
 reg1('insignia',Math.ceil(81*ESC_NAVE),Math.ceil(77*ESC_NAVE),SCN(INSIGNIA(),ESC_NAVE));registrarLev3()}
Object.assign(ENEM,{
 contramaestre:{k:'contramaestre',vida:850,vel:24,dano:8,xp:30,ia:'jefe_contra',r:30,jefe:1,escudo:1,n:'EL CONTRAMAESTRE'},
 insignia:{k:'insignia',vida:560,vel:26,dano:6,xp:20,ia:'jefe_insignia',r:44,jefe:1,lug:1,nave:1,n:'LA INSIGNIA DE ÁMBAR'}});
function lanzaArponDesde(e,x,y,a,sp,dmg){(C.arpones||(C.arpones=[])).push({x,y,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,life:1.8,e,dmg});sfx('lanzar',x)}
Object.assign(IA_NUEVAS,{
 /* el Contramaestre: su escudo para las balas de frente; lanza el ancla y tira de ti, y barre a su alrededor */
 jefe_contra(e,dt,tg,dT,ang,vel){const p=C.pl,fu=e.hp<e.max*.5;if(!e.avisado){e.avisado=1;grito('escudo','¡Su escudo para las balas! ¡Rodéalo y dispárale por la espalda!')}
  if(e.barre>0){e.barre-=dt;if(e.barre<=0){sfx('explosion',e.x);boom(e.x,e.y,16);if(Math.hypot(p.x-e.x,p.y-e.y)<72)herirJugador(e.dano*1.6,e.x,e.y);for(const a of C.al)if(!a.ko&&Math.hypot(a.x-e.x,a.y-e.y)<72)herirAliado(a,e.dano)}return[ang,0]}
  e.bc=(e.bc??5)-dt;if(e.bc<=0&&dT<110){e.bc=fu?4.5:6.5;e.barre=.9;grito('barrido','¡Va a barrer con el ancla! ¡Aléjate del círculo!');return[ang,0]}
  if(e.cd<=0&&dT>70&&!C.tiron){lanzaArpon(e,ang,250,e.dano);e.cd=fu?3:4}
  if(fu&&e.t%9<dt){spawnEn('despiezador',e.x-40,e.y+20);spawnEn('arponero',e.x+40,e.y+20)}
  return[ang,vel]},
 /* la insignia de Ámbar: abanicos de arpones desde la proa, andanadas y cazas de escolta */
 jefe_insignia(e,dt,tg,dT,ang,vel){const p=C.pl;ang=0;vel=0;e.x=CW/2+Math.sin(e.t*.45)*170;e.y=86+Math.sin(e.t*.8)*10;const fu=e.hp<e.max*.5;
  if(e.cd<=0){const a0=Math.atan2(p.y-e.y-40,p.x-e.x),n=fu?5:3;for(let i=0;i<n;i++)lanzaArponDesde(e,e.x,e.y+44,a0+(i-(n-1)/2)*.2,230,e.dano*.8);e.cd=fu?2.6:3.4}
  e.and=(e.and??1.5)-dt;if(e.and<=0){e.and=fu?1.6:2.2;for(let i=-1;i<=1;i++)disparoEn(e.x+(i*30),e.y+20,p.x,p.y,e.dano*.5,'#ff9a3c',160,i*.1)}
  if(e.t%7<dt)for(let i=0;i<2;i++)spawnEn(fu&&i?'ballenera':'caza',e.x+(i?60:-60),e.y+30);return[ang,vel]}});
Object.assign(RETR,{
 salmodia:()=>raster(32,30,SOB(BUSTO({piel:'#b98a6a',pelo:'#c8c0d0',fem:1,ropa:'#4a3a5a',ropa2:'#32283e',cuello:'#c8a040',som:'capucha',somC:'#6a5a7a'}))),
 contramaestre:()=>raster(32,30,SOB(BUSTO({piel:'#b07a52',pelo:'#3a2418',barba:1,ropa:LB2,ropa2:'#3a2a22',som:'gorra',somC:LB1,somC2:LB2})))});
Object.assign(NOMBRE,{salmodia:'Madre Salmodia',contramaestre:'El Contramaestre'});
/* destinos nuevos del mapa: el templo de los Cantores (sector 2, y uno en el 3) y los leviatanes de la manada (sector 3) */
Object.assign(TIPOS,{
 templo:{n:'Templo de los Cantores',t:'SANTUARIO',col:'#c79bff',d:'Los Cantores te ayudan: curación, información o un cantor que lucha contigo. Mejor cuanto más confíen en ti.'},
 manada:{n:'Leviatán de la manada',t:'MANADA',col:'#7fe3ff',d:'Un leviatán vivo que nada con la migración. Se mueve a cada salto que das.'}});
Object.assign(LLEGADAS,{
 templo:(n,av)=>{const o=orden(),nv=nivelOrden(),img=ICONOS_MAPA&&ICONOS_MAPA.templo;
  if(o<=-20){nodoOpciones(n,av,'SANTUARIO','#c79bff','Puertas cerradas','Los Cantores no te abren: han oído lo que haces con sus leviatanes. Confianza de la Orden: '+o+'.',[
   {t:'Pedir perdón y dejar una ofrenda (30 CR): +15 de confianza',ok:P.rec.cr>=30,ef:()=>{dar(P,{cr:-30});cambiaOrden(15);return'Los Cantores aceptan la ofrenda en silencio. La próxima vez quizá te abran.'}},
   {t:'Seguir el viaje',ef:()=>'Te vas con el canto de fondo, que suena a reproche.'}],img);return}
  const cura=[30,50,80][nv-1],info=[15,25,40][nv-1],al=[2,3,4][nv-1];
  nodoOpciones(n,av,'SANTUARIO','#c79bff','Templo de los Cantores','Un templo sobre el lomo de un leviatán dormido. Los Cantores te ofrecen una sola ayuda. Confianza de la Orden: '+o+' (nivel '+nv+' de 3).',[
   {t:`Curación: el casco recupera un ${cura}% y la tripulación sana sus heridas`,ef:()=>{P.nave.casco=Math.min(cascoMax(P),P.nave.casco+Math.round(cascoMax(P)*cura/100));P.trip.forEach(c=>c.herida=0);P.cap.vida=Math.min(P.cap.vidaMax,P.cap.vida+Math.round(P.cap.vidaMax*cura/100));cambiaOrden(3);return'Los Cantores cantan sobre tu casco y tus heridas. Hasta el metal parece agradecido.'}},
   {t:`Información: despistan a la flota de Ámbar (−${info}% de persecución)`,ef:()=>{P.amenaza=Math.max(0,P.amenaza-info);cambiaOrden(3);return'Los Cantores mandan a la flota ballenera tras un eco falso. Ganas tiempo.'}},
   {t:`Un cantor viene contigo: lucha y te cura en los próximos ${al} combates`,ef:()=>{P.cantor=Math.max(P.cantor||0,al);cambiaOrden(3);return'Un cantor sube a bordo con su incensario de luz. Dice que no sabe pelear, pero que sabe cantar muy fuerte.'}}],img)},
 manada:(n,av)=>{const img=ICONOS_MAPA&&ICONOS_MAPA.manada;
  nodoOpciones(n,av,'MANADA','#7fe3ff','Leviatán de la manada','Un leviatán vivo nada a tu lado, enorme y tranquilo. Sobre su lomo se mueven cosas pequeñas y hambrientas.',[
   {t:'Desembarcar en su lomo (fauna, mucho mineral)',ef:()=>({combate:combateDe('planeta',P.sector,{titulo:'Sobre el lomo del leviatán',mult:1.5}),txt:'¡Al lomo del leviatán!',txtFin:'Limpias el lomo de parásitos. El leviatán canta, y la Orden se entera.',trasGanar:()=>cambiaOrden(8)})},
   {t:'Descansar a su sombra (casco +20%, −10% de persecución)',ef:()=>{P.nave.casco=Math.min(cascoMax(P),P.nave.casco+Math.round(cascoMax(P)*.2));P.amenaza=Math.max(0,P.amenaza-10);return'A la sombra del leviatán, la flota ballenera no te ve. Reparas con calma.'}},
   {t:'Seguir el viaje',ef:()=>'Lo ves alejarse con la manada.'}],img)}});
const LCAR1='#c9c1aa',LCAR2='#b5ad95',LCAR3='#a89e86',LCAR4='#d8d0ba';
/* iconos de los destinos nuevos (los añade iconosMapa) */
let ICONOS_LEV=()=>({
 templo:raster(36,32,[['e',18,26,16,5,LCAR3],['e',18,24,14,4,LCAR1],['r',10,12,16,12,'#4a3a5a'],['p',[8,12,18,3,28,12],'#6a5a7a'],['r',16,16,4,8,'#ffe3a0',{glow:1}],['e',18,6,1.4,1.4,'#c79bff',{glow:1}],['r',11,15,2,3,'#c79bff',{glow:1}],['r',23,15,2,3,'#c79bff',{glow:1}]]),
 manada:raster(40,26,[['p',[2,8,7,13,2,18,5,13],LCAR3],['e',20,13,13,7,LCAR1],['e',30,12,7,6,LCAR4],['p',[16,17,12,24,22,19],LCAR3],['e',32,10,1.4,1.4,LOJO,{glow:1}],...[0,1,2].map(i=>['e',14+i*5,7,1,1,LOJO,{glow:1}])])});
/* el cantor aliado: flota junto al capitán, cura cada pocos segundos y dispara luz a los enemigos */
function cantorEnCombate(dt){const p=C.pl;
 if(!C.levIni){C.levIni=1;if(P&&P.cantor>0&&!C.ship&&!C.cfg.seguro){P.cantor--;C.cantor={x:p.x-30,y:p.y-10,cd:1,cc:2};grito('cantor','¡Un cantor viene con nosotros! Nos curará mientras luchamos.')}}
 const K=C.cantor;if(!K)return;K.x+=(p.x-34-K.x)*Math.min(1,dt*3);K.y+=(p.y-12+Math.sin(C.t*2)*4-K.y)*Math.min(1,dt*3);K.cd-=dt;K.cc-=dt;
 if(K.cc<=0){K.cc=3;const c=1+nivelOrden();if(p.hp<p.max){p.hp=Math.min(p.max,p.hp+c);C.nums.push({x:p.x,y:p.y-30,v:c,life:.6,col:'#e8c8ff'})}}
 const e=near(K.x,K.y,C.en,170);if(e&&K.cd<=0){K.cd=1.4;disparo(K.x,K.y-4,e.x,e.y,{vel:260,col:'#e8c8ff',dmg:2+nivelOrden()})}}

/* =====================================================================================
   Sector 3: la Migración (fauna del leviatán, la manada que se mueve y las Fauces)
   ===================================================================================== */
const pezHueso=(x,y,k=1)=>[['p',[x-2.4*k,y-1.6*k,x,y,x-2.4*k,y+1.6*k],LHU2],['l',x,y,x+6*k,y,.7,LHU],
 ...[1.5,3,4.5].map(d=>['l',x+d*k,y-1.8*k,x+d*k,y+1.8*k,.5,LHU]),['p',[x+5.6*k,y-1.7*k,x+9*k,y,x+5.6*k,y+1.7*k],LHU],['e',x+6.9*k,y-.3*k,.6,.6,LOJO,{glow:1}]];
const ondaL=(x,y,len,amp,n,gr,col)=>{const L=[];let px=x,py=y;for(let i=1;i<=n;i++){const ny=y+len*i/n,nx=x+Math.sin(i*1.3)*amp;L.push(['l',px,py,nx,ny,gr,col]);px=nx;py=ny}return L};
/* rémora «lamprea»: gusano con la boca redonda llena de dientes */
const REMORA=f=>[...[0,1,2,3,4,5].map(i=>['e',3+i*3.6,9+Math.sin(i*.9+f*1.6)*1.8,3,2.8,'#6e7a6a',{g:'c'}]),['e',25,8,3.6,3.8,'#8a9a84'],['e',25.8,8,2.4,2.6,'#3a1a1a'],
 ...dientesCirc(25.8,8,1.6,8,LHU),['e',22.6,5.6,.8,.8,LOJO,{glow:1}],...DT([...[0,1,2,3,4].map(i=>['r',4+i*3.6,7.4+Math.sin(i*.9+f*1.6)*1.8,1,.6,'#a8b8a0',.9])])];
/* cría acorazada: piel oscura, placas de hueso en el lomo y un cuerno corto */
const CRIA=f=>[['p',[2,5+f,8,10,2,15-f,5,10],'#8e8670'],['e',16,11,11,6,LCAR3,{g:'c'}],['e',25,10.6,7,5.6,LCAR2,{g:'c'}],['p',[14,14,10,20,19,15.6],'#8e8670'],
 ...[0,1,2,3,4].map(i=>['e',10+i*4,5.4-Math.sin(i*.8)*.6,2.4,1.6,'#ece6da']),['p',[29.6,7,35,4.6,31.6,9.6],LHU],['e',27.4,9.2,1.3,1.3,LOJO,{glow:1}],['r',27,13,5,.8,'#4a3428'],
 ...DT([...[0,1,2,3,4].map(i=>['l',8.6+i*4,5.4,11.4+i*4,5.4,.5,'#a89e86',.2]),['l',30,7.4,34,5.2,.5,'#ffffff',.9]])];
/* pólipo flotante: bulbo con tentáculos y puntas que brillan */
const POLIPO=f=>[...[4,7.4,10.5,13.6,17].flatMap(x=>ondaL(x,9,12,.8+f*.4,4,.8,'#6a5a7a')),...[4,7.4,10.5,13.6,17].map(x=>['e',x+Math.sin(5.2)*.8,21,.7,.7,'#c79bff',{glow:1}]),
 ['e',10.5,8,7,6.4,'#7a6a8a'],['e',9,6,3,2.4,'#9a8aaa',{t:.8}],['e',10.5,9,2,1.6,LOJO,{glow:1}],...DT([['l',4,8,17,8,.5,'#5a4a6a',.15],['l',6,4,9,2.4,.5,'#c8b8d8',.9]])];
/* pez de hueso «espina» (salen en bancos) */
const PEZ=f=>pezHueso(3,4.5+f*.4,1);
/* la factoría ballenera «las Fauces»: boca de cuchillas con un horno al fondo; abierta, el horno es su punto débil */
const FAUCES=abierta=>[
 ...[16,30,52,66].flatMap(x=>[['r',x,0,8,7,GM3],['r',x+1.4,.4,5,2,ENG,{glow:1}]]),
 ['l',8,26,2,52,2.8,LHIE],['l',82,26,88,52,2.8,'#3e4248'],['p',[2,52,0,60,5,58],LACE],['p',[2,52,6,60,8,54],LACE],['p',[88,52,90,60,85,58],LACE],['p',[88,52,84,60,82,54],LACE],
 ['p',[10,5,80,5,85,15,85,36,72,44,18,44,5,36,5,15],'#5a5048',{g:'h'}],['p',[45,5,80,5,85,15,85,36,72,44,45,44],'#4c443e',{g:'h'}],
 ...(abierta?[['e',45,51,8,7,'#3a1a10'],['e',45,51,5,4.4,'#ff7a3a',{glow:1}],['e',45,51,2.4,2,'#fff0a0',{glow:1}]]:[['e',45,51,8,7,'#2a1a14'],['e',45,51,4,3,'#6a2a1a']]),
 ...(abierta?[['p',[18,40,44,44,40,64,26,62,15,52],LHIE,{g:'fl'}],['p',[72,40,46,44,50,64,64,62,75,52],'#3e4248',{g:'fr'}]]:[['p',[18,40,46,44,45,64,26,62,15,52],LHIE,{g:'fl'}],['p',[72,40,44,44,45,64,64,62,75,52],'#3e4248',{g:'fr'}]]),
 ...[0,1,2,3].map(i=>['p',[37-i*3.4,46+i*4,41-i*3,48+i*4,37.4-i*3.4,49.6+i*4],LACE]),...[0,1,2,3].map(i=>['p',[53+i*3.4,46+i*4,49+i*3,48+i*4,52.6+i*3.4,49.6+i*4],LACE]),
 ['r',37,10,16,10,'#3a3e46'],['r',39,12.4,12,2,GLASS],['e',18,20,6,4.4,'#3a2420'],['e',18,20,4,2.8,'#ff9a3c',{glow:1}],['e',72,20,6,4.4,'#3a2420'],['e',72,20,4,2.8,'#ff9a3c',{glow:1}],
 ...[[12,32],[78,32],[30,30],[60,30]].flatMap(([x,y])=>[['e',x,y,3.4,3.4,LHIE2],['e',x,y,2.2,2.2,LHIE],['r',x-.6,y+1,1.2,5,LACE],['e',x,y,.9,.9,'#ff5a3a',{glow:1}]]),
 ...DT([['l',10,5,5,15,.6,'#a89880',.95],['l',5,15,5,36,.6,'#a89880',.85],...[0,1,2,3,4,5,6,7,8].map(i=>['l',8+i*8.6,40,11+i*8.6,42.6,1,LB1,.9]),...[0,1,2,3,4].map(i=>['r',40+i*2.2,12.8,1,.7,'#ffe0a0',1])])];
const ESC_FAUCES=1.6;
/* si muere una cría, la manada (y la Orden) se enfadan */
function criaMuere(){P.amenaza+=12;cambiaOrden(-8);banner('LA MANADA SE ENFADA',1.6);grito('criaMuerta','¡Hemos matado a una cría! La manada nos va a seguir…')}
function registrarLev3(){regB('remora',30,17,REMORA);regB('cria',36,21,CRIA);reg('polipo',21,23,f=>SOB(POLIPO(f),.72));regB('pez',13,9,PEZ);
 reg1('fauces',Math.ceil(90*ESC_FAUCES),Math.ceil(64*ESC_FAUCES),SCN(FAUCES(0),ESC_FAUCES));reg1('faucesA',Math.ceil(90*ESC_FAUCES),Math.ceil(64*ESC_FAUCES),SCN(FAUCES(1),ESC_FAUCES));registrarLev4()}
Object.assign(JEFE_ICONO,{contramaestre:()=>raster(36,42,SOB(SC(CONTRAMAESTRE(0),.62))),fauces:()=>raster(60,42,SC(FAUCES(1),.62))});
Object.assign(ENEM,{
 remora:{k:'remora',vida:8,vel:62,dano:1,xp:1,ia:'remora',r:11,d:'Se te pega y te chupa la vida. Corre para quitártela de encima.'},
 cria:{k:'cria',vida:60,vel:16,dano:5,xp:3,ia:'cria',r:17,alMorir:criaMuere,d:'Una cría de leviatán: no ataca si no la atacas. Si muere, la manada se enfada.'},
 polipo:{k:'polipo',vida:14,vel:26,dano:3,xp:2,ia:'polipo',r:11,vuela:1,cd:3,dist:130,d:'Flota y suelta esporas lentas. Esquívalas.'},
 pez:{k:'pez',vida:4,vel:80,dano:2,xp:0,ia:'pez',r:7,d:'Llegan en bancos: flojos, pero muchos.'},
 fauces:{k:'fauces',vida:1000,vel:18,dano:8,xp:30,ia:'jefe_fauces',r:62,jefe:1,nave:1,n:'LA FACTORÍA BALLENERA «LAS FAUCES»'}});
Object.assign(IA_NUEVAS,{
 /* rémora: busca al jugador, se pega y le chupa la vida hasta que se aleja corriendo o embiste */
 remora(e,dt,tg,dT,ang,vel){const p=C.pl;
  if(e.pegada){e.x=p.x+e.ox;e.y=p.y+e.oy;e.mov+=Math.hypot(p.x-e.lx,p.y-e.ly);e.lx=p.x;e.ly=p.y;e.dr-=dt;
   if(e.dr<=0){e.dr=.5;if(p.inv<=0){p.hp=Math.max(1,p.hp-1);C.nums.push({x:p.x,y:p.y-22,v:1,life:.5,col:'#ff4d6d'})}}
   if(e.mov>150||p.dash){e.pegada=0;e.cd=1.6;const a=Math.random()*6.28;e.x=p.x+Math.cos(a)*40;e.y=p.y+Math.sin(a)*30;banner('¡TE LA QUITAS DE ENCIMA!',1)}return[ang,0]}
  if(dT<14&&e.cd<=0&&tg===p){e.pegada=1;e.ox=e.x-p.x;e.oy=e.y-p.y;e.mov=0;e.lx=p.x;e.ly=p.y;e.dr=.5;grito('remora','¡Una rémora! ¡Corre, muévete y quítatela de encima!');return[ang,0]}
  return[ang+Math.sin(C.t*5+e.wob)*.4,vel]},
 /* cría: tranquila mientras no la toquen; herida, embiste. Si muere, la manada (y la Orden) se enfadan */
 cria(e,dt,tg,dT,ang,vel){if(e.dano0===undefined){e.dano0=e.dano;e.dano=0;grito('cria','¡Es una cría! Si la matamos, la manada se enfadará.')}
  if(!e.enf&&e.hp<e.max){e.enf=1;e.dano=e.dano0}
  if(!e.enf){e.da=e.da??Math.random()*6.28;if(e.t%3<dt)e.da+=(Math.random()-.5)*2;return[e.da,vel*.6]}return[ang,vel*1.4]},
 /* pólipo: flota a distancia y suelta esporas lentas en abanico */
 polipo(e,dt,tg,dT,ang,vel){const p=C.pl,E=e.E;if(dT<E.dist-30)ang+=Math.PI;else if(dT<E.dist+30)vel*=.2;ang+=Math.sin(C.t*1.5+e.wob)*.5;
  if(e.cd<=0&&dT<E.dist+120){e.cd=E.cd*(.8+Math.random()*.4);for(let i=-1;i<=1;i++)disparoEn(e.x,e.y,p.x,p.y,e.dano,'#c79bff',70,i*.3,{life:5});grito('polipo','¡Esporas! Van despacio: ¡esquívalas!')}return[ang,vel]},
 /* pez de hueso: llega en bancos de cinco, rápido y en zigzag */
 pez(e,dt,tg,dT,ang,vel){if(!e.banco){e.banco=1;for(let i=0;i<4;i++){const o=spawnEn('pez',e.x+(Math.random()-.5)*30,e.y+(Math.random()-.5)*30);o.banco=1}grito('peces','¡Un banco de peces de hueso! Son flojos, pero vienen muchos.')}
  return[ang+Math.sin(C.t*6+e.wob)*.5,vel]},
 /* las Fauces: arriba, de lado a lado. Cierra y abre la boca: abierta, el horno recibe el doble de daño y escupe fuego.
    Fase 1: garras que arponean. Fase 2: además, torretas. Fase 3: suelta balleneras */
 jefe_fauces(e,dt,tg,dT,ang,vel){const p=C.pl,fa=e.hp>e.max*.66?1:e.hp>e.max*.33?2:3;ang=0;vel=0;e.x=CW/2+Math.sin(e.t*.35)*170;e.y=92+Math.sin(e.t*.6)*8;
  if(fa!==e.fase){if(e.fase)banner(fa===2?'LAS FAUCES ABREN SUS TORRETAS':'LAS FAUCES SUELTAN SUS BALLENERAS',1.6);e.fase=fa}
  e.boca=(e.boca??4)-dt;if(e.boca<=0){e.abierta=!e.abierta;e.boca=e.abierta?3:(fa===3?3:4);if(e.abierta){sfx('alarma',e.x);grito('horno','¡Ha abierto la boca! ¡Dispara al horno ahora!')}}
  e.sk=e.abierta?'faucesA':'fauces';e.mulDano=e.abierta?2:.45;
  if(e.abierta){e.fu=(e.fu??0)-dt;if(e.fu<=0){e.fu=.5;for(let i=-2;i<=2;i++)disparoEn(e.x,e.y+60,p.x,p.y,e.dano*.5,'#ff9a3c',140,i*.16)}}
  if(e.cd<=0&&!C.tiron){for(const s of[-1,1])lanzaArponDesde(e,e.x+s*68,e.y+48,Math.atan2(p.y-e.y-48,p.x-e.x-s*68),220,e.dano*.7);e.cd=fa===1?3.2:4}
  if(fa>=2){e.tor=(e.tor??2)-dt;if(e.tor<=0){e.tor=2.4;for(const s of[-1,1])disparoEn(e.x+s*48,e.y+20,p.x,p.y,e.dano*.5,'#ff4d6d',150)}}
  if(fa===3&&e.t%8<dt)spawnEn('ballenera',e.x+(Math.random()<.5?-90:90),e.y+50);
  return[ang,vel]}});

/* la manada se mueve: a cada salto, los leviatanes que no has visitado suben o bajan y sus rutas cambian */
function moverManada(){const M=P.mapa;if(!M||!M.nodos.some(n=>n.tipo==='manada'))return;
 const col=c=>M.nodos.filter(n=>n.col===c);
 for(const n of M.nodos){if(n.tipo!=='manada'||n.hecho||n.id===P.nodo)continue;n.dir=n.dir||(Math.random()<.5?1:-1);n.y+=n.dir*34;if(n.y<70||n.y>310){n.dir*=-1;n.y=Math.max(70,Math.min(310,n.y))}
  M.enl=M.enl.filter(([a,b])=>a!==n.id&&b!==n.id);
  const cerca=(L,k)=>[...L].sort((p,q)=>Math.abs(p.y-n.y)-Math.abs(q.y-n.y)).slice(0,k);
  for(const a of cerca(col(n.col-1),2))M.enl.push([a.id,n.id]);for(const b of cerca(col(n.col+1),2))M.enl.push([n.id,b.id]);
  /* que nadie se quede sin ruta de entrada */
  for(const b of col(n.col+1))if(!M.enl.some(([x,y])=>y===b.id)){const a=cerca(col(n.col).filter(q=>q.id!==n.id),1)[0]||n;M.enl.push([a.id,b.id])}}}

/* destinos especiales de cada sector: templos en el 2, manada (y un templo) en el 3 */
function destinosLev(s,nodos){const libres=()=>nodos.filter(q=>q.col>=2&&q.col<=5&&['mercante','pecio','planeta','evento','tormenta'].includes(q.tipo));
 const poner=(t,k)=>{for(let i=0;i<k;i++){const L=libres();if(L.length)pick(L).tipo=t}};
 if(s===2)poner('templo',2);if(s===3){poner('manada',3);poner('templo',1)}
 if(s===4){for(const q of nodos)if(q.tipo==='planeta')q.tipo='restos';poner('restos',2)}}

/* lo de los sectores 2 y 3 que pasa en cada fotograma de combate */
function actualizaLev2(dt){cantorEnCombate(dt);actualizaLev3(dt);
}
function dibujaAireLev2(g){const T=C.t,p=C.pl;dibujaAireLev3(g);
 for(const e of C.en)if(e.k==='contramaestre'&&e.barre>0){g.globalAlpha=.25+.3*((T*10|0)%2);g.strokeStyle='#ff4d6d';g.lineWidth=2;g.beginPath();g.ellipse(e.x,e.y,72,54,0,0,6.283);g.stroke();g.globalAlpha=1}
 const K=C.cantor;if(K&&spr.cantorAl){const s=spr.cantorAl[(T*3|0)%2];g.save();g.globalAlpha=.9;if(p.x<K.x){g.translate(K.x,0);g.scale(-1,1);g.translate(-K.x,0)}g.drawImage(s,K.x-s.width/2|0,K.y-s.height/2|0);g.restore();
  g.globalAlpha=.25+.1*Math.sin(T*3);g.fillStyle='#e8c8ff';g.beginPath();g.ellipse(K.x,K.y+16,10,3,0,0,6.283);g.fill();g.globalAlpha=1}
}

/* ---------- los sectores 2 y 3 de la campaña ---------- */
CAMP_DATOS.leviatan.escala=[1.1,1.5,1.85];
CAMP_DATOS.leviatan.fin={t:'Las Fauces se hunden',d:'La factoría ballenera arde en la Migración. Los leviatanes siguen nadando hacia su cementerio, y tú detrás.'};
Object.assign(CAMP_DATOS.leviatan.sectores[0],{aviso:'Las rutas azules son la corriente: por ellas, saltar no gasta combustible.'});
CAMP_DATOS.leviatan.sectores.push(
 {n:'El Santuario de los Cantores',d:'Templos sobre lomos de leviatanes dormidos. Los Cantores rezan; los balleneros afilan los arpones.',planeta:'selva',pc:['#8a6aa8','#6a4a88','#b89ad8'],jefe:'contramaestre',esp:5,mus:5,
  aviso:'Los templos de los Cantores te ayudan: cuanto más confíen en ti, mejor es su ayuda.',
  elite:()=>({modo:'B',fondo:'nebulosa',oleadas:1,dur:999,en:{caza:2,ballenera:1},jefe:'insignia',botin:'chatarra',titulo:'La insignia de Ámbar',rocas:2}),
  combJefe:(s,sec)=>({modo:'C',fondo:sec.planeta,oleadas:1,dur:999,en:{arponero:2,despiezador:2,gasero:1},jefe:'contramaestre',botin:'cr',titulo:'El asalto al santuario'})},
 {n:'La Migración',d:'Leviatanes vivos nadan por todas partes. Donde va la manada, van los balleneros… y su factoría.',planeta:'hielo',pc:['#5a7a98','#3a5a78','#8aaac8'],jefe:'fauces',esp:6,mus:6,
  aviso:'Los leviatanes de la manada se mueven a cada salto: sus rutas cambian.',
  elite:()=>({modo:'A',fondo:'cubierta',oleadas:1,dur:999,en:{arponero:2,despiezador:2},jefe:'ambar',botin:'cr',titulo:'La capitana Ámbar, otra vez'}),
  combJefe:()=>({modo:'B',fondo:'nebulosa',oleadas:1,dur:999,en:{ballenera:1,caza:1},jefe:'fauces',botin:'chatarra',titulo:'La factoría ballenera',rocas:1})});
/* en la Migración los desembarcos son sobre leviatanes: fauna en lugar de bichos */
CAMP_DATOS.leviatan.combates.planeta=s=>s===3?{en:{remora:1.6,cria:.5,polipo:1.2,pez:1.4},titulo:'Desembarco en un leviatán'}:{};
CAMP_DATOS.leviatan.sectores.forEach((sec,i)=>{sec.destinos=n=>destinosLev(i+1,n)});

/* escenas de los sectores 2 y 3 */
Object.assign(ESCENAS,{
 lev_vence1:[{q:'voz',t:'La capitana Ámbar huye entre las costillas a la deriva, con media flota ardiendo.'},
  {q:'ambar',t:'¡Esto no ha terminado! La migración es larga, y en el Santuario no te van a proteger para siempre.'},
  {q:'voz',t:'La corriente sigue hacia el Santuario de los Cantores. La carta canta más fuerte que nunca.'}],
 lev_lug2:[{q:'ambar',t:'¿Te gusta mi nave? La pagó el Comprador con huesos de leviatán. A ti te pagará con lo que quede.'},{q:'cap',t:'Bonita. Sería una pena hundirla.'}],
 lev_jefe2:[{q:'salmodia',t:'Capitán, los balleneros asaltan el santuario. Su Contramaestre quiere los leviatanes dormidos… y la carta.'},
  {q:'contramaestre',t:'¡Arriba ese escudo, chicos! Hoy despiezamos un dios.'},{q:'cap',t:'Hoy os vais a casa a nado.'}],
 lev_vence2:[{q:'voz',t:'El Contramaestre cae de rodillas sobre las losas del templo. Los balleneros huyen dejando las escalas colgadas.'},
  {q:'salmodia',t:'La carta canta como los leviatanes antiguos. No eres el primero que la trae, capitán. Pero quizá seas el último.'},
  {q:'salmodia',t:'La manada ya nada hacia el cementerio. Síguela por la Migración, y que nuestros cantos te protejan.'}],
 lev_lug3:[{q:'ambar',t:'¡Otra vez tú! Esta vez no hay corriente que te salve.'},{q:'cap',t:'Ni gabán que te tape, capitana.'}],
 lev_jefe3:[{q:'voz',t:'Delante de la manada, una factoría del tamaño de una estación abre sus fauces de cuchillas. Dentro brilla un horno.'},
  {q:'comprador',t:'Cada hueso que entra por esa boca es mío. Y tú, capitán, tienes algo que también será mío.'},{q:'cap',t:'Entonces tendrás que venir a buscarlo.'}],
 lev_final:[{q:'voz',t:'Las Fauces se parten en dos y el horno se apaga. Los leviatanes pasan junto a los restos sin mirarlos.'},
  {q:'salmodia',t:'Has abierto el camino, capitán. Más allá de la Migración está el cementerio. Y lo que guarda.'},
  {q:'voz',t:'Fin provisional: la ruta del Leviatán sigue en el sector 4, el Cementerio, que todavía está en construcción.'}]});

/* eventos de los sectores 2 y 3 */
EVENTOS.push(
 {id:'lev_coro',camp:'leviatan',sec:2,u:1,t:'Capilla asediada',d:'Unos balleneros han rodeado una capilla de los Cantores. Dentro se oye un canto que no se rinde.',op:[
  {t:'Defender a los Cantores',ef:()=>({combate:'base',txt:'¡A defender la capilla!',gana:P=>(cambiaOrden(15),dar(P,{cr:30}),'Los Cantores te bendicen y te dan su ofrenda: +30 créditos y mucha más confianza.')})},
  {t:'Seguir de largo',ef:P=>(cambiaOrden(-5),'El canto se apaga detrás de ti. La Orden lo recordará.')}]},
 {id:'lev_peregrino',camp:'leviatan',sec:2,u:1,t:'Un peregrino',d:'Un cantor viejo pide que lo lleves al siguiente templo. No tiene con qué pagar.',op:[
  {t:'Llevarlo (−2 raciones)',si:P=>P.rec.raciones>=2,ef:P=>(dar(P,{raciones:-2}),cambiaOrden(10),moral(P,5),'Canta todo el viaje. Al bajar, deja un buen recuerdo y más confianza de la Orden.')},
  {t:'No hay sitio',ef:()=>'El viejo sonríe igual y sigue esperando.'}]},
 {id:'lev_cria_perdida',camp:'leviatan',sec:3,u:1,t:'Una cría perdida',d:'Una cría se ha separado de la manada y nada en círculos, asustada.',op:[
  {t:'Guiarla de vuelta (−2 combustible)',si:P=>P.rec.combustible>=2,ef:P=>(dar(P,{combustible:-2}),cambiaOrden(12),P.amenaza=Math.max(0,P.amenaza-10),'La cría vuelve con los suyos. La manada te abre paso y la flota ballenera te pierde de vista.')},
  {t:'Dejarla',ef:()=>'La cría sigue dando vueltas. Alguien más la encontrará; probablemente un ballenero.'}]},
 {id:'lev_canto_manada',camp:'leviatan',sec:3,u:1,t:'El canto de la manada',d:'Toda la manada canta a la vez. La Carta del Vacío responde con un brillo que ilumina el puente.',op:[
  {t:'Seguir el canto',ef:P=>(dar(P,{combustible:3}),'El canto marca una corriente escondida: +3 combustible.')},
  {t:'Grabarlo en la bitácora',ef:P=>(moral(P,10),'La tripulación pone la grabación cada noche. Duerme mejor.')}]});

/* =====================================================================================
   Sector 4: el Cementerio (fase 4). Restos de leviatán por dentro, Ojo Rojo reconstruido,
   el Leviatán Anciano (se le libera, no se le mata) y el final de la ruta.
   ===================================================================================== */
/* Ojo Rojo reconstruido por el Comprador: placa de metal en media cara y un garfio de grúa en el brazo */
const OJOREC=f=>T([
 ...OJO(f),['p',[18.6,10,25,9,25.6,19,20,20.4],'#6a6e76'],['e',23.2,14,2.6,2,'#2a2c32'],['e',23.2,14,1.8,1.4,'#ff4d6d',{glow:1}],['r',22.6,13.5,.8,.5,'#ffffff',{glow:1}],
 ['r',6,26,8,15,LHIE],['r',7,40,6,3,LHIE2],['p',[5,43,8,52,10,45],LACE],['p',[10,43,13,52,15,45],LACE],
 ...DT([['l',19,10.4,24.6,9.4,.5,'#a8aeb8',1],...[[19.6,12],[20,18],[24,18],[24.4,10.6]].map(([x,y])=>['r',x,y,.6,.6,'#c8cfd8',1]),['l',7,27,7,39,.5,'#8a8f98',1],['l',10,28,10,38,.6,LHIE2,.2],['r',6,32,8,.6,'#c8a040',1]])],1,0);
/* el Leviatán Anciano: coraza de hueso, cristales azules y cuatro ojos (morro abajo) */
const ANCIANO=f=>[
 ['p',[50,12,30+f,0,34,8,50,18,66,8,70-f,0],LCAR3],
 ['p',[28,32,4,40+f,8,50,30,42],LCAR3],['p',[72,32,96,40+f,92,50,70,42],'#968c76'],
 ['p',[50,10,66,16,76,32,74,48,66,58,50,62,34,58,26,48,24,32,34,16],LCAR3,{g:'c'}],['p',[50,10,66,16,76,32,74,48,66,58,50,62],'#968c76',{g:'c'}],
 ['p',[36,52,64,52,66,62,58,71,50,73,42,71,34,62],LCAR1,{g:'c'}],['p',[50,52,64,52,66,62,58,71,50,73],LCAR2,{g:'c'}],
 ...[0,1,2,3,4,5].map(i=>['p',[46,14+i*6.4,50,11+i*6.4,54,14+i*6.4,50,17.6+i*6.4],'#ece6da']),...[0,1,2,3].flatMap(i=>[['e',38,22+i*8,3.4,2,'#d8d0ba'],['e',62,22+i*8,3.4,2,'#c9c1aa']]),
 ['e',42,60,1.8,1.8,LOJO,{glow:1}],['e',58,60,1.8,1.8,LOJO,{glow:1}],['e',45,65,1.3,1.3,LOJO,{glow:1}],['e',55,65,1.3,1.3,LOJO,{glow:1}],['r',40,69,20,2,'#5a4030'],
 ['l',22,30,32,36,1.2,LHIE],['l',76,46,68,50,1.2,LHIE],['l',36,50,30,58,1.2,LHIE],['l',60,40,70,30,1.4,'#c8a040'],['e',70,30,1,1,'#ffd34d',{glow:1}],
 ...DT([['l',26,26,36,12,.6,'#f0ead8',.95],['l',32,58,44,70,.6,'#f0ead8',.8],...[0,1,2,3,4,5,6].map(i=>['l',41+i*3,69,41+i*3,71,.5,'#3a2a20',.15]),
  ['l',22,30,18,28,.5,LCAB,.8],['l',76,46,80,46,.5,LCAB,.8],['l',36,50,40,47,.5,LCAB,.8],['l',58,26,64,30,.6,'#8e8670',.3],['l',38,40,44,44,.6,'#8e8670',.3]])];
const ESC_ANCIANO=1.6;
/* cristal de la coraza: hay que romperlos para hacerle daño */
const CRISTAL=f=>[['p',[3,14,0,6,4,0,8,6,6,14],'#5ac8e8'],['p',[4,0,8,6,6,14,4,14],'#3a98c0'],['e',4,6,1.2+f*.3,1.2+f*.3,'#e8fbff',{glow:1}],...DT([['l',2,12,3.4,2,.5,'#e8fbff',.9]])];
/* el corazón del Anciano con el arpón de oro del Comprador clavado */
const ARPONCOMP=f=>[['e',30,30,22+f,19+f,'#7a3a44'],['e',27,27,15,12,'#9a4a56',{t:.7}],['e',30,30,22+f,19+f,'#5a2a34',{t:.15,g:'v'}],
 ...[0,1,2,3,4].map(i=>{const a=i*1.25+.3;return['l',30+Math.cos(a)*10,30+Math.sin(a)*8,30+Math.cos(a)*24,30+Math.sin(a)*21,1.2,'#4a1a24']}),
 ['l',6,6,40,40,2.2,'#c8a040'],['p',[38,36,48,46,42,38],'#e0c060'],['p',[2,2,10,4,4,10],'#8a6a2a'],['e',14,14,2.4,2.4,'#ffd34d',{glow:1}],['e',22,22,1.6,1.6,'#ffd34d',{glow:1}],
 ...DT([['l',7,6,39,38,.6,'#fff0b0',.9],['l',20,22,26,20,.6,'#c86a7a',.6],['l',32,40,40,36,.6,'#c86a7a',.6]])];
/* la Ballena del vacío (nave que se compra con trofeos del Leviatán): diseño de herramientas/naves/disenos.js */
const BALLENA_VACIO=()=>[
 ['p',[17,40,2,54,5,59,17,52],'#a89e86'],['p',[53,40,68,54,65,59,53,52],'#928872'],
 ['p',[35,78,20,92,35,86,50,92],'#a89e86'],
 ['e',35,44,19,38,'#c9c1aa',{g:'h'}],['p',[35,6,52,30,54,50,48,70,35,82],'#b5ad95',{g:'h'}],
 ['e',26,16,2.6,2.6,'#7fe3ff',{glow:1}],['e',44,16,2.6,2.6,'#7fe3ff',{glow:1}],
 ['r',28,38,14,15,'#5a4030'],['r',30,40,10,3,'#ffcf8a',{glow:1}],['r',29,46,12,6,'#4a3226'],
 ...DT([...[0,1,2,3,4,5].map(i=>['l',19+i*.6,26+i*9,51-i*.6,26+i*9,.6,'#8e8670',.2]),['l',28,45,16,40,.8,'#3a2a20',.1],['l',42,45,54,40,.8,'#3a2a20',.1],
  ['l',28,50,18,60,.8,'#3a2a20',.1],['l',42,50,52,60,.8,'#3a2a20',.1],...[[22,32],[48,32],[24,60],[46,60],[35,70],[30,24],[40,24]].map(([x,y])=>['e',x,y,1,1,'#7fe3ff',1]),
  ['l',20,24,18,48,.6,'#f0ead8',.95],['l',30,6,22,14,.6,'#f0ead8',.9]])];
SHIPS.push({id:'ballenavacio',n:'Ballena del vacío',cls:'Leviatán domesticado',d:'Una cría de leviatán que nadie reclamó. Los Cantores la criaron; ahora te lleva a ti.',w:70,h:92,hull:'#c9c1aa',
 st:{Casco:4,Bodega:3,Hangar:2,Velocidad:2,Armas:2},eng:[[30,88],[40,88]],tur:[[20,40],[50,40]],nose:[35,4],hook:[35,80],
 rasgo:{v:'No gasta combustible al saltar, y en los pecios se cura y saca mineral.',c:'Su casco vivo no admite blindaje.'},precio:{ren:300,tro:15,camp:'leviatan',req:'leviatan'},P:BALLENA_VACIO});
Object.assign(ESTILO_NAVE,{ballenavacio:'leviatan'});
/* dónde se ven sus mejoras (ver js/mejoras.js) */
Object.assign(VIS,{ballenavacio:{aux:[[24,80],[46,80]],esc:[[22,22],[48,22],[35,6]],bl:[[18,30,18,58],[52,30,52,58]],pods:[[12,48],[58,48],[14,60],[56,60]],
 win:[[28,30,42,30]],ant:[[35,10]],med:[[30,56]],dock:[[50,40]],arm:[[24,34],[46,34]],franja:[[22,64,48,64]]}});
function registrarLev4(){regS('ojorec',62,72,OJOREC);reg1('anciano',Math.ceil(100*ESC_ANCIANO),Math.ceil(74*ESC_ANCIANO),SCN(ANCIANO(0),ESC_ANCIANO));
 regB('cristal',9,15,CRISTAL);regB('arponcomp',52,52,ARPONCOMP)}
Object.assign(JEFE_ICONO,{anciano:()=>raster(48,36,SC(ANCIANO(0),.46))});
Object.assign(ENEM,{
 ojorec:{k:'ojorec',vida:600,vel:36,dano:7,xp:20,ia:'jefe_ojorec',r:26,jefe:1,lug:1,n:'OJO ROJO, RECONSTRUIDO',alMorir:()=>banner('¡OJO ROJO HUYE EN UNA CÁPSULA!',2)},
 anciano:{k:'anciano',vida:1400,vel:0,dano:8,xp:30,ia:'jefe_anciano',r:70,jefe:1,nave:1,n:'EL LEVIATÁN ANCIANO'},
 cristal:{k:'cristal',vida:40,vel:0,dano:0,xp:2,ia:'cristal',r:10,fija:1,d:'Los cristales de la coraza del Anciano: rómpelos para poder herirlo.'},
 arponcomp:{k:'arponcomp',vida:700,vel:0,dano:6,xp:30,ia:'jefe_arpon',r:30,jefe:1,fija:1,n:'EL ARPÓN DEL COMPRADOR'}});
const CRIS_POS=[[-46,-20],[46,-20],[-56,24],[56,24],[0,-44]];
Object.assign(IA_NUEVAS,{
 /* Ojo Rojo reconstruido: garfio que te arrastra, láser del ojo y embestidas; herido, llama a sus piratas */
 jefe_ojorec(e,dt,tg,dT,ang,vel){const p=C.pl,fu=e.hp<e.max*.5;
  const r=embestida(e,dt,ang,vel,{dur:.45,vel:300,r:24,k:1.4,rec:.5});if(r)return r;
  const L=e.las||(e.las={t:3,f:0});L.t-=dt;
  if(L.f===0&&L.t<=0){L.f=1;L.t=1.1;sfx('alarma');grito('ojoLaser','¡Su ojo se carga! ¡Sal de la línea roja!')}
  if(L.f===1){if(L.t>.3)L.a=Math.atan2(p.y-e.y,p.x-e.x);if(L.t<=0){L.f=2;L.t=.5;sfx('laser')}return[ang,0]}
  if(L.f===2){const cx=Math.cos(L.a),cy=Math.sin(L.a),px=p.x-e.x,py=p.y-e.y;if(px*cx+py*cy>0&&Math.abs(px*cy-py*cx)<9)herirJugador(e.dano*1.4,p.x,p.y);if(L.t<=0){L.f=0;L.t=fu?3.5:5}return[ang,0]}
  e.carga=(e.carga??2.5)-dt;if(e.carga<=0&&dT<220){empiezaEmbestida(e,ang,.6);e.carga=fu?3:4;grito('ojoCarga','¡Ojo Rojo va a embestir! ¡Sal de la línea!');return[ang,0]}
  if(e.cd<=0&&!C.tiron&&dT>80){lanzaArpon(e,ang,260,e.dano);e.cd=fu?2.8:3.6}
  if(fu&&e.t%8<dt)for(let i=0;i<2;i++)spawnEn('pir',e.x+(i?30:-30),e.y+20);
  return[ang,dT<90?vel*.4:vel]},
 /* cristal de la coraza: va pegado al Anciano */
 cristal(e,dt,tg,dT,ang,vel){return[ang,0]},
 /* el Leviatán Anciano. Fase 1: coraza (solo se le hiere rompiendo los cristales). Fase 2: canto en ondas con un hueco.
    Fase 3: llama a la fauna y los arpones que lleva clavados te enganchan. Al quedarle una cuarta parte, se derrumba */
 jefe_anciano(e,dt,tg,dT,ang,vel){const p=C.pl;ang=0;vel=0;e.x=CW/2+Math.sin(e.t*.25)*120;e.y=104+Math.sin(e.t*.5)*10;
  if(!e.cris){e.cris=CRIS_POS.map(([dx,dy])=>{const c=spawnEn('cristal',e.x+dx,e.y+dy);c.dx=dx;c.dy=dy;return c})}
  for(const c of e.cris)if(c.hp>0){c.x=e.x+c.dx;c.y=e.y+c.dy}
  const vivos=e.cris.filter(c=>c.hp>0).length,fa=vivos?1:e.hp>e.max*.6?2:3;
  if(fa!==e.fase){if(e.fase)banner(fa===2?'LA CORAZA SE ROMPE: EL ANCIANO CANTA':'EL ANCIANO LLAMA A LA MANADA',1.8);e.fase=fa}
  e.mulDano=fa===1?.08:1;
  if(fa===1){if(e.t>1)grito('coraza','¡Su coraza no cede! ¡Rompe los cristales azules!');if(e.cd<=0){for(let i=-2;i<=2;i++)disparoEn(e.x,e.y+50,p.x,p.y,e.dano*.5,'#7fe3ff',120,i*.2);e.cd=2.8}}
  if(fa>=2){e.ond=(e.ond??1)-dt;if(e.ond<=0){e.ond=fa===2?2.6:3.4;(C.ondas||(C.ondas=[])).push({x:e.x,y:e.y+30,r:40,gap:Math.atan2(p.y-e.y-30,p.x-e.x)+(Math.random()-.5)*1.4,ga:.7,dmg:e.dano});sfx('escudo');grito('canto','¡Su canto! ¡Pasa por el hueco de la onda!')}}
  if(fa===3){e.ll=(e.ll??1.5)-dt;if(e.ll<=0){e.ll=6;spawnEn('pez',e.x-80,e.y+40);spawnEn('polipo',e.x+80,e.y+40);grito('llamada','¡Llama a la manada! ¡Y esos arpones clavados se mueven!')}
   if(e.cd<=0&&!C.tiron){for(const s of[-1,1])lanzaArponDesde(e,e.x+s*50,e.y+40,Math.atan2(p.y-e.y-40,p.x-e.x-s*50),230,e.dano*.7);e.cd=3.4}}
  if(e.hp<=e.max*.25)e.hp=0;
  return[ang,vel]},
 /* el arpón del Comprador, clavado en el corazón: anillos de luz dorada, rémoras y, herido, tira de ti */
 jefe_arpon(e,dt,tg,dT,ang,vel){const p=C.pl,fu=e.hp<e.max*.5;e.x=CW/2;e.y=CH/2-30;
  if(!e.avisado){e.avisado=1;grito('arponComp','¡El arpón del Comprador! ¡Rómpelo y el Anciano quedará libre!')}
  if(e.cd<=0){const n=fu?20:14;for(let i=0;i<n;i++)disparoEn(e.x,e.y,e.x+Math.cos(i/n*6.28+e.t),e.y+Math.sin(i/n*6.28+e.t),e.dano*.6,'#ffd34d',100);e.cd=fu?2.4:3.2;sfx('escudo')}
  if(e.t%6<dt)for(let i=0;i<2;i++)spawnEn('remora',e.x+(i?60:-60),e.y+40);
  if(fu){e.lat=(e.lat??3)-dt;if(e.lat<=0&&!C.tiron){e.lat=5;C.tiron={e,t:.6};grito('latido','¡El latido te arrastra hacia el arpón! ¡Embiste para soltarte!')}}
  return[ang,0]}});

/* el interior de un leviatán muerto: bolsas de gas que se hinchan y revientan */
function actualizaLev3(dt){const p=C.pl;
 if(C.cfg.fondo==='hueso'){C.bolT=(C.bolT??4)-dt;if(C.bolT<=0&&C.inter<=0){C.bolT=3.5+Math.random()*2;const x=60+Math.random()*(CW-120),y=70+Math.random()*(CH-140);(C.bolsas||(C.bolsas=[])).push({x,y,t:2.4})}
  for(const b of C.bolsas||[]){b.t-=dt;if(Math.hypot(p.x-b.x,p.y-b.y)<90)grito('bolsa','¡Una bolsa de gas va a reventar! ¡Aléjate!');
   if(b.t<=0){b.fin=1;boom(b.x,b.y,14);sfx('explosion',b.x);if(Math.hypot(p.x-b.x,(p.y-b.y)*1.3)<36)herirJugador(4+C.cfg.sector,b.x,b.y);(C.gases||(C.gases=[])).push({x:b.x,y:b.y,r:30,t:3})}}
  if(C.bolsas)C.bolsas=C.bolsas.filter(b=>!b.fin)}
 if(C.ondas){for(const o of C.ondas){o.r+=85*dt;const d=Math.hypot(p.x-o.x,p.y-o.y);let da=Math.abs(((Math.atan2(p.y-o.y,p.x-o.x)-o.gap)%6.283+9.425)%6.283-3.1416);
   if(Math.abs(d-o.r)<8&&da>o.ga/2)herirJugador(o.dmg,p.x,p.y)}C.ondas=C.ondas.filter(o=>o.r<720)}}
function dibujaSueloLev3(g){const T=C.t;
 for(const b of C.bolsas||[]){const k=1-b.t/2.4,r=8+k*10;g.globalAlpha=.85;g.fillStyle='#6a3a4a';g.beginPath();g.ellipse(b.x,b.y,r,r*.7,0,0,6.283);g.fill();g.fillStyle='#b87a8a';g.beginPath();g.ellipse(b.x-r*.3,b.y-r*.25,r*.35,r*.25,0,0,6.283);g.fill();
  g.strokeStyle=(T*10|0)%2?'#ff4d6d':'#ffcf5a';g.globalAlpha=.3+.4*k;g.lineWidth=1;g.beginPath();g.ellipse(b.x,b.y,36,27,0,0,6.283);g.stroke();g.globalAlpha=1}}
function dibujaAireLev3(g){for(const o of C.ondas||[]){g.save();g.globalAlpha=.65;g.strokeStyle='#7fe3ff';g.lineWidth=3;g.beginPath();g.arc(o.x,o.y,o.r,o.gap+o.ga/2,o.gap-o.ga/2+6.283);g.stroke();
  g.globalAlpha=.25;g.lineWidth=8;g.stroke();g.restore()}}

/* restos de leviatán: destinos del sector 4, se entra a buscar dentro del cadáver */
Object.assign(TIPOS,{restos:{n:'Restos de leviatán',t:'CADÁVER',col:'#d8d0ba',d:'Un leviatán muerto, grande como una estación. Dentro hay mineral, artefactos… y cosas que comen.'}});
Object.assign(LLEGADAS,{restos:(n,av)=>{const img=ICONOS_MAPA&&ICONOS_MAPA.restos;
 nodoOpciones(n,av,'CADÁVER','#d8d0ba','Restos de leviatán','Un leviatán muerto flota entre los huesos de otros. Su boca está abierta, y dentro brilla algo azul.',[
  {t:'Entrar en el cadáver (fauna y bolsas de gas; mineral y un artefacto)',ef:()=>({combate:combateDe('planeta',P.sector,{titulo:'Dentro del leviatán muerto'}),txt:'¡Adentro!',txtFin:'Sales del cadáver cubierto de algo que prefieres no saber qué es, pero con un artefacto en la bodega.',trasGanar:()=>dar(P,{artefactos:1})})},
  {t:'Rebuscar entre los huesos de fuera (+6 mineral, +4 chatarra)',ef:()=>(dar(P,{mineral:6,chatarra:4}),'Arrancas lo que puedes de las costillas sin entrar.')},
  {t:'Seguir el viaje',ef:()=>'El cadáver se queda atrás, girando despacio.'}],img)}});
const iconosLev3=ICONOS_LEV;
ICONOS_LEV=()=>({...iconosLev3(),restos:raster(40,28,[['e',20,16,17,8,'#3a3430'],...[0,1,2,3,4].map(i=>['l',9+i*5,10,8+i*5,22,1.4,LCAR1]),['l',4,16,36,16,1.6,LCAR4],['e',34,14,5,4,LCAR4],['e',35,13,1.2,1.2,LOJO,{glow:1}],['e',18,16,2,2,'#7fe3ff',{glow:1}]])});

/* ---------- el sector 4 de la campaña ---------- */
CAMP_DATOS.leviatan.escala=[1.1,1.5,1.85,2.2];
CAMP_DATOS.leviatan.fin={t:'El Anciano canta de nuevo',d:'Has liberado al guardián del cementerio y la carta guarda el fragmento del Eco. Más allá, el Arca espera.'};
/* al ganar la campaña, la carta guarda el fragmento del Eco (cuenta para encender el Arca) */
CAMP_DATOS.leviatan.alGanar=()=>{LEG.fragmentos=LEG.fragmentos||[];if(!LEG.fragmentos.includes('eco')){LEG.fragmentos.push('eco');P.fragNuevo='eco'}
 /* la confianza de la Orden al ganar: el Arca la lee (Cantores aliados) */
 LEG.ordenMax=Math.max(LEG.ordenMax??-100,orden())};
CAMP_DATOS.leviatan.sectores.push(
 {n:'El Cementerio',d:'Huesos del tamaño de lunas y un silencio que pesa. Aquí vienen a morir los leviatanes; aquí manda el Anciano.',planeta:'hueso',pc:['#a89e86','#8e8670','#c9c1aa'],jefe:'anciano',esp:7,mus:7,
  aviso:'Los restos de leviatán se pueden explorar por dentro. Ojo Rojo ha vuelto y se suma a la persecución.',
  perseguidor:{n:'Ojo Rojo y la flota de Ámbar',corto:'Ojo Rojo',de:'de Ojo Rojo',barra:'Ojo Rojo y Ámbar te persiguen',alcanza:'¡Ojo Rojo y las balleneras de Ámbar te han alcanzado!',
   emboscada:()=>({en:{caza:2,caza2:1,ballenera:1.4,minador:.4},titulo:'¡Ojo Rojo y Ámbar!'})},
  elite:()=>({modo:'A',fondo:'base',oleadas:1,dur:999,en:{pir:2,arponero:1},jefe:'ojorec',botin:'cr',titulo:'Ojo Rojo, reconstruido'}),
  combJefe:()=>({modo:'B',fondo:'nebulosa',oleadas:1,dur:999,en:{pez:1},jefe:'anciano',botin:'mineral',titulo:'El Leviatán Anciano'}),
  /* al derrumbarse, el Anciano te traga: segundo combate en su corazón */
  jefe2:()=>({modo:'C',fondo:'hueso',oleadas:1,dur:999,en:{remora:1,polipo:.8,pez:1},jefe:'arponcomp',botin:'mineral',titulo:'El corazón del Anciano'})});
CAMP_DATOS.leviatan.sectores[3].destinos=n=>destinosLev(4,n);
/* en el Cementerio, los desembarcos son dentro de leviatanes muertos */
const planetaLev3=CAMP_DATOS.leviatan.combates.planeta;
CAMP_DATOS.leviatan.combates.planeta=s=>s===4?{en:{remora:1.4,polipo:1.2,pez:1.4},titulo:'Dentro del leviatán muerto',geiser:0}:planetaLev3(s);

/* escenas del sector 4 y el final */
Object.assign(ESCENAS,{
 lev_vence3:[{q:'voz',t:'Las Fauces se parten en dos y el horno se apaga. Los leviatanes pasan junto a los restos sin mirarlos.'},
  {q:'voz',t:'La manada entra en el Cementerio: huesos del tamaño de lunas y un silencio que pesa.'},
  {q:'salmodia',t:'Allí manda el Anciano, capitán. Ningún vivo pasa sin su permiso. Y últimamente… no da permiso a nadie.'}],
 lev_lug4:[{q:'ojo',t:'¿Me echabas de menos, contramaestre? El Comprador me ha dejado como nuevo. Bueno… casi.'},
  {q:'cap',t:'Te prefería con los dos ojos de verdad.'},{q:'ojo',t:'Y yo te prefería colgado del palo mayor. Esta vez la carta vuelve a su dueño.'}],
 lev_jefe4:[{q:'voz',t:'En el centro del cementerio, el Leviatán Anciano abre sus cuatro ojos. Lleva clavados cien arpones… y uno brilla en oro.'},
  {q:'salmodia',t:'Está enloquecido, capitán. Algo le duele por dentro. No lo mates: líbralo.'},{q:'cap',t:'Pues habrá que entrar a sacarlo.'}],
 lev_jefe4b:[{q:'voz',t:'El Anciano se derrumba… y abre la boca. La corriente te arrastra dentro.'},
  {q:'voz',t:'En su corazón late clavado un arpón de oro con una marca que conoces: los dos puntos de luz del Comprador.'},
  {q:'comprador',t:'Mi mejor anzuelo. Con él, el Anciano me guardaba el cementerio. Lástima.'}],
 lev_final:[{q:'voz',t:'El arpón de oro se parte. El Anciano deja de gritar y, por primera vez en siglos, canta.'},
  {q:'voz',t:'Te devuelve al vacío con suavidad. La Carta del Vacío arde: el fragmento del Eco se funde con ella.'},
  {q:'salmodia',t:'El cementerio es solo la antesala, capitán. Más allá duerme el Arca, sellada hasta que reúnas los tres fragmentos.'},
  {q:'voz',t:'Al marcharte ves un hueco entre los huesos: un leviatán que debería estar aquí y no está. El que duerme en la Frontera.'},
  {q:'cap',t:'Uno que no quiso morir. Ya iremos a saludarlo.'}],
 nave_ballenavacio:[{q:'salmodia',t:'Es una cría que nadie reclamó. Cuídala y te llevará más lejos que cualquier motor.'},{q:'voz',t:'La Ballena del vacío canta bajito cuando la carta brilla.'}]});

/* eventos del sector 4 */
EVENTOS.push(
 {id:'lev_osario',camp:'leviatan',sec:4,u:1,t:'Mineros de hueso',d:'Unos balleneros arrancan marfil de un cráneo del tamaño de una luna. Trabajan para el Comprador.',op:[
  {t:'Echarlos de ahí',ef:()=>({combate:'mercante',txt:'¡Fuera del cementerio!',gana:P=>(dar(P,{cr:50,mineral:8}),cambiaOrden(6),'Se marchan dejando su paga y su marfil: +50 créditos y +8 mineral.')})},
  {t:'Comprarles marfil (40 CR, +18 mineral)',si:P=>P.rec.cr>=40,ef:P=>(dar(P,{cr:-40,mineral:18}),cambiaOrden(-6),'Te venden hueso de leviatán. Los Cantores no lo verían con buenos ojos.')},
  {t:'Seguir de largo',ef:()=>'El ruido de los taladros se pierde entre los huesos.'}]},
 {id:'lev_silencio',camp:'leviatan',sec:4,u:1,t:'El silencio del cementerio',d:'Por un momento, la carta deja de sonar. No se oye nada: ni los motores, ni la tripulación, ni el vacío.',op:[
  {t:'Apagar los motores y escuchar',ef:P=>(moral(P,8),P.amenaza=Math.max(0,P.amenaza-15),'En el silencio, Ojo Rojo y Ámbar pierden tu rastro. Y la tripulación respira hondo.')},
  {t:'Seguir adelante',ef:()=>'Al rato, la carta vuelve a cantar, más bajo que antes.'}]});
