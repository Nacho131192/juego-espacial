/* Capitán del vacío: la ruta del Leviatán (campaña principal, docs/campana-leviatan.md)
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
 regS('tobias',50,62,TOBIAS);regS('ambar',64,78,AMBAR)}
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
  if(dT<80&&e.cd<=0){empiezaEmbestida(e,ang,.5);e.cd=1.8;return[ang,0]}return[ang+Math.sin(C.t*3+e.wob)*.3,vel]},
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
  e.est=(e.est??4)-dt;if(e.est<=0){e.est=fu?5:6.5;for(let i=0;i<3;i++){const a=i*2.1+Math.random(),r=40+Math.random()*30;(C.estacas||(C.estacas=[])).push({x:Math.max(30,Math.min(CW-30,p.x+Math.cos(a)*r)),y:Math.max(40,Math.min(CH-30,p.y+Math.sin(a)*r*.7)),t:7,arm:.7,cd:0})}sfx('lanzar',e.x)}
  if(fu&&e.t%9<dt)for(let i=0;i<2;i++)spawnEn('despiezador',e.x+(i?36:-36),e.y+10);
  return[ang,vel]},
 /* la capitana Ámbar, en tres fases: carga con la lanza; arpón y carga encadenados; llama a su tripulación */
 jefe_ambar(e,dt,tg,dT,ang,vel){const p=C.pl,fa=e.hp>e.max*.66?1:e.hp>e.max*.33?2:3;
  if(fa!==e.fase){if(e.fase)banner(fa===2?'ÁMBAR SACA LOS ARPONES':'ÁMBAR LLAMA A SU TRIPULACIÓN',1.6);e.fase=fa}
  const r=embestida(e,dt,ang,vel,{dur:.5,vel:330,r:26,k:1.5,rec:fa===3?.4:.6});if(r)return r;
  /* si su arpón acaba de engancharte, carga sin aviso largo */
  if(C.tiron&&C.tiron.e===e&&fa>=2){empiezaEmbestida(e,ang,.25);return[ang,0]}
  e.carga=(e.carga??2)-dt;if(e.carga<=0){empiezaEmbestida(e,ang,.7);e.carga=fa===3?2.4:3.2;return[ang,0]}
  if(fa>=2&&e.cd<=0&&!C.tiron){lanzaArpon(e,ang,270,e.dano*.8);e.cd=fa===3?2.6:3.4}
  if(fa===3&&e.t%8<dt){spawnEn('arponero',e.x-40,e.y+20);spawnEn('despiezador',e.x+40,e.y+20)}
  return[ang,dT<70?vel*.3:vel*.8]}});

/* cada fotograma: arpones en vuelo, arrastre, botes de gas, nubes y arpones clavados */
function actualizaLev(dt){const p=C.pl;if(!p)return;const rj=radioJugador();
 if(C.arpones){for(const a of C.arpones){a.x+=a.vx*dt;a.y+=a.vy*dt;a.life-=dt;
   if(a.life>0&&p.inv<=0&&Math.hypot(p.x-a.x,p.y-a.y)<rj){a.life=0;herirJugador(a.dmg,a.x,a.y);if(!C.tiron&&a.e.hp>0)C.tiron={e:a.e,t:.7}}}
  C.arpones=C.arpones.filter(a=>a.life>0&&a.x>-40&&a.x<CW+40&&a.y>-40&&a.y<CH+40)}
 if(C.tiron){const T2=C.tiron,e=T2.e;T2.t-=dt;const d=Math.hypot(e.x-p.x,e.y-p.y)||1,tope=C.ship?60:26;
  if(e.hp<=0||p.dash||T2.t<=0||d<tope)C.tiron=null;else{const v=(C.ship?140:190)*dt;p.x+=(e.x-p.x)/d*v;p.y+=(e.y-p.y)/d*v}}
 if(C.botes){for(const b of C.botes){b.t+=dt;if(b.t>=b.dur){b.fin=1;(C.gases||(C.gases=[])).push({x:b.tx,y:b.ty,r:30,t:4.5});sfx('enAcido',b.tx)}}C.botes=C.botes.filter(b=>!b.fin)}
 if(C.gases){for(const g of C.gases){g.t-=dt;if(Math.hypot((p.x-g.x)/g.r,(p.y-g.y)/(g.r*.65))<1)p.lento=Math.max(p.lento,.25)}C.gases=C.gases.filter(g=>g.t>0)}
 if(C.estacas){for(const s of C.estacas){s.t-=dt;s.arm-=dt;s.cd-=dt;if(s.arm<=0&&s.cd<=0&&Math.hypot(p.x-s.x,(p.y-s.y)*1.3)<14){s.cd=1;herirJugador(3,s.x,s.y);p.lento=Math.max(p.lento,.8)}}C.estacas=C.estacas.filter(s=>s.t>0)}}
/* en el suelo: nubes de gas y arpones clavados */
function dibujaSueloLev(g){const T=C.t;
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
  if(e.em===1){g.globalAlpha=.3+.3*((T*10|0)%2);g.strokeStyle='#ff4d6d';g.lineWidth=e.E.jefe?3:2;const L=e.E.jefe?165:120;g.beginPath();g.moveTo(e.x,e.y);g.lineTo(e.x+Math.cos(e.da)*L,e.y+Math.sin(e.da)*L);g.stroke();g.globalAlpha=1}}}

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
  {t:'Arrancarle el arpón (−6 piezas)',si:P=>P.rec.piezas>=6,ef:P=>(dar(P,{piezas:-6}),moral(P,12),P.amenaza=Math.max(0,P.amenaza-10),'La cría se aleja hacia la corriente. La tripulación sonríe, y los balleneros pierden una pista.')},
  {t:'Seguirla de lejos',ef:P=>(dar(P,{combustible:2}),'Nadando tras ella encuentras un remolino de la corriente: +2 combustible.')},
  {t:'Dejarla',ef:P=>(moral(P,-5),'Nadie dice nada. Nadie mira por la ventana.')}]},
 {id:'lev_eco',camp:'leviatan',sec:1,u:1,t:'Un eco en la carta',d:'La Carta del Vacío vibra y un canto grave atraviesa el casco. Algo enorme responde muy lejos.',op:[
  {t:'Escuchar el canto',ef:P=>(moral(P,8),'Durante un minuto nadie habla. Luego todos trabajan con más ganas.')},
  {t:'Seguir el eco',ef:P=>(dar(P,{mineral:12}),P.amenaza+=6,'El eco te lleva a un banco de mineral entre huesos viejos: +12 mineral. Te has desviado un poco.')}]},
 {id:'lev_despiece',camp:'leviatan',sec:1,u:1,t:'Balleneros despiezando',d:'Una ballenera tiene amarrado un leviatán muerto y lo corta a trozos con sierras del tamaño de una grúa.',op:[
  {t:'Atacarlos',ef:()=>({combate:'mercante',txt:'¡Al abordaje de la ballenera!',gana:P=>(dar(P,{cr:40}),'Liberas el cadáver y te quedas con su paga: +40 créditos.')})},
  {t:'Comprarles mineral (30 CR, +14 mineral)',si:P=>P.rec.cr>=30,ef:P=>(dar(P,{cr:-30,mineral:14}),'Te venden mineral de hueso. Huele a mar viejo.')},
  {t:'Pasar de largo',ef:()=>'Los dejas trabajar. El ruido de las sierras te sigue un buen rato.'}]});
