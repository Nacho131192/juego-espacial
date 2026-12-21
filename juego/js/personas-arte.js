/* La Sombra del Leviatán: arte de las personas a pie de las campañas (dibujo en tres cuartos, con piezas nombradas).
   Usa lo de capitanes-arte.js, tripulantes-arte.js y enemigos-arte.js: CUERPO2, CAPT2, PIR2, pxl, pxr, nomb, sinPieza,
   meteAntes, CINT2, ojos2 y los colores K_*; y los colores de cada campaña (LB1… en leviatan.js, Q… en enjambre.js,
   V… en velo.js, K1… en arca.js).
   - Cada figura se dibuja en las coordenadas de una figura normal (38 × 40) y los grandes se amplían con SCN.
   - NUEVO2 dice [ancho, alto, dibujo, sobriedad] de cada uno, por la clave de su sprite.
   El dibujo anterior de cada uno sigue en su archivo de campaña: lo usan aún algunos planos de las películas. */

/* ---------- piezas comunes ---------- */
/* el ojo de delante (el que el pirata lleva tapado con el parche) y su ceja */
const ojoD2=(ceja=P_BAR,t=.05)=>[pxr(17.34,6.34,1,1.33,K_NEG,0),pxr(17.34,6.34,.33,.67,'#ffffff',1),pxl(16.9,5.84,18.5,5.84,ceja,t)];
/* cara de mujer: labios y un toque de color en la mejilla */
const labios2=(c='#b0584a')=>[pxr(18.34,9.34,1.33,.33,c,.5),pxr(18.67,9.67,.66,.33,c,.9),pxr(16.67,8.34,.66,.33,'#d8846c',.6)];
/* barba corta, del color que se diga */
const barba2=(c,largo=0)=>[['p',[15.2,8.6,16.4,8.2,17.6,8.9,19.6,8.9,20.5,8.3,20.6,9.9+largo*.6,19.2,11.6+largo,16.8,11.4+largo,15.2,10],c,{m:'cuero',g:'barba'}],
 pxl(17.4,8.5,20.4,8.5,c,.05),pxr(18.34,9.34,1.33,.33,'#8a3a34',.5),pxl(15.8,9,16.4,10.8+largo,c,.9),pxl(17.6,10.2,18.2,11.4+largo,c,.05)];
/* un cilindro de metal de pie (botellas, depósitos): cuerpo, tapa y aros */
const botella2=(x,y,w,h,c,aro,g)=>[['r',x,y,w,h,c,{m:'metal',g,rr:Math.min(1.4,w*.4),s:.6}],['r',x+w*.25,y-1,w*.5,1.2,'#3a3e46',{g:g+'t',rr:.3}],
 pxl(x+.4,y+1,x+.4,y+h-1,c,1),pxl(x+.2,y+h*.3,x+w-.2,y+h*.3,aro,.85),pxl(x+.2,y+h*.75,x+w-.2,y+h*.75,aro,.85)];
const _P2={glow:1};

/* ---------- los balleneros del Leviatán ---------- */
/* base: chaquetón de hule cerrado (la tapeta corrida a la derecha, botones de hueso), cuello subido y faldón sobre los muslos.
   o.hule, o.hule2: colores del chaquetón · o.pant · o.piel · o.fuerte (corpulento) · o.giro
   o.espalda: piezas que van detrás de todo (botellas, carretes) · o.arma: lo que lleva en la mano de atrás
   o.sinBrazo: sin el brazo de atrás (para ponerle otro) · o.sinCabeza: sin la cabeza (para ponerle un casco) · o.ceja */
function BALL2(f,o={}){const d=o.giro??2,H=o.hule||LB1,H2=o.hule2||LB2,PA=o.pant||LPAN,PI=o.piel||LPIEL,G=o.fuerte,sw=f?.5:-.2;
 const c=CUERPO2(f,{fuerte:G,pant:PA,torso:{c:H,m:'cuero'},bd:{c:H,m:'cuero',mano:PI},ba:{c:H2,m:'cuero',mano:PI},piel:PI});
 const xl=G?9.8:10.2,xr=G?24:23.4,t=16.6+d;
 const chaq=[...c.torso,
  ['p',[xl-.2,21,xr+.2,21,xr+.9,26.6+sw,t+.6,27.2,xl-.7,26.6-sw],H,{m:'cuero',g:'faldon',s:1}],
  ['p',[t-.4,11.8,t+1.6,11.8,t+1.2,27.1,t-.8,27],H2,{m:'cuero',g:'tapeta',s:.5}],
  /* cuello subido: asoma por detrás de la mandíbula y por delante de la garganta */
  ['p',[14.4,9.8,15.8,9.2,16.4,12,14.6,12.6],H2,{m:'cuero',g:'cue1'}],['p',[19.8,9.9,21.4,9.4,22,11.4,20.4,12.4],H2,{m:'cuero',g:'cue2',s:.6}],
  ...CINT2(xl,xr-xl,20.1),['r',t-1.4,19.8,2.6,2.4,'#8a7a5a',{m:'metal',g:'heb',rr:.4}],pxr(t-.8,20.4,1.4,1.2,'#3a2a1a',.1),
  ...[13.4,15.8,18.2,23.8].map(y=>['r',t+1.2,y,1.4,.8,LHU,{g:'boton',rr:.3,s:.3}]),
  pxl(t-.6,12,t-.9,26.8,H2,.05),pxl(t+1.6,12,t+1.3,19.6,H2,.9),
  pxl(xl+1.4,12.8,xl+1,19.6,H,.95),pxl(xl+.6,22,xl,26,H,.9),pxl(xr-1.2,14,xr-.8,19.6,H,.08),pxl(xr-.4,22,xr+.2,26,H,.08),
  pxl(12.6,23.2,13,26.4,H,.15),pxl(21.2,23,21.8,26.6,H,.15),pxl(xl-.4,26.4-sw,t,27,H2,.1)];
 const bd=[...c.brazoDelante,['r',7.8,22.4,4.4,1.6,H2,{m:'cuero',g:'puno',rr:.4,s:.3}],pxl(8,22.6,12,22.6,H,.9),pxl(9.2,13.6,8.8,17.4,H,.95)];
 return[...nomb('espalda',o.espalda||[]),...nomb('piernas',c.piernas),...(o.sinBrazo?[]:nomb('brazoAtras',c.brazoAtras)),...nomb('arma',o.arma||[]),...(o.sinBrazo?[]:nomb('manoAtras',c.manoAtras)),
  ...nomb('cuerpo',chaq),...nomb('brazoDelante',bd),...(o.sinCabeza?[]:nomb('cabeza',[...c.cabeza,...ojos2(o.ceja||P_BAR)]))]}

/* arponero «escafandra»: casco de buzo de latón con mirilla, botella de aire a la espalda y fusil arponero con carrete */
const LAT2_='#a8844c',LAT3_='#7a5a30';
const PER_ARPONERO=f=>{const P=BALL2(f,{sinCabeza:1,
 espalda:[...botella2(5.4,11.4,4.2,11,'#5a6068','#c9a227','bot'),['l',7.6,10.8,13.2,6.4,.9,'#2a2c32',{g:'tubo'}],pxl(7.8,10.6,13,6.4,'#4a4e56',.9)],
 arma:[['p',[23.6,20.8,27.8,20,27.8,22.6,24.6,24],LMAD,{m:'cuero',g:'culata',s:.3}],['r',27.4,19.8,9.2,1.9,'#3a3e46',{m:'metal',g:'canon',rr:.4,s:.3}],
  ['r',36.2,20.3,1.6,.9,LHIE2,{g:'boca',rr:.2}],['l',36.8,20.75,40.8,20.75,.7,LACE,{g:'asta'}],['p',[40.4,19.4,44,20.75,40.4,22.1,41.2,20.75],LACE,{m:'metal',g:'punta'}],
  ['e',31.4,23.2,1.9,1.9,LCAB,{g:'carrete',s:.3}],['e',31.4,23.2,.8,.8,LHIE2,{g:'eje'}],['p',[28.5,22.4,30.7,22.4,30.1,25.8,27.9,25.8],K_CACHA,{g:'pis2',s:.3}],
  pxl(27.6,20,36.4,20,'#7a7e88',1),pxl(31.4,21.4,37,20.9,'#e2d8c0',.8),pxl(40.6,19.6,41.8,18.6,LACE,1),pxl(40.6,21.9,41.8,22.9,LACE,1),pxl(24.2,21.2,27.4,20.4,LMAD,.9),
  pxr(30.2,22.4,.4,.4,'#e2d8c0',1),pxl(29.8,23.8,30.8,24.6,LCAB,.9)]});
 return alto2([...P,...nomb('casco',[
  ['p',[12.4,10.4,22.6,10.4,23.4,12.8,11.8,12.8],LAT3_,{m:'metal',g:'peto',s:.8}],
  ['e',17.4,6.4,4.6,4.8,LAT2_,{m:'metal',g:'casco',s:1}],
  ['e',19.6,6.9,2.3,2.5,LAT3_,{m:'metal',g:'marco'}],['e',19.7,6.9,1.6,1.8,'#14202a',{g:'vidrio'}],['e',19.6,6.9,.75,.75,LOJO,_P2],
  ['e',14.4,6.6,.8,1.4,LAT3_,{g:'mir2'}],['e',14.45,6.6,.45,.9,'#14202a',{g:'mir2v'}],
  ['r',16.6,1.1,1.8,1,LAT3_,{g:'valv',rr:.3}],['r',13.4,9.8,1.8,1,LAT3_,{g:'conex',rr:.3}],
  pxr(18.6,6,.4,.4,'#ffffff',1),pxl(13.8,4,16.4,2.2,'#e0c890',.95),pxl(13.2,5.6,13.4,8.6,'#c8a870',.8),
  ...[0,1,2,3,4,5,6,7].map(i=>{const a=i*Math.PI/4;return pxr(19.6+Math.cos(a)*2-.17,6.9+Math.sin(a)*2.2-.17,.34,.34,'#e0c890',.9)}),
  ...[0,1,2,3,4].map(i=>pxr(13+i*2.2,11.4,.4,.4,'#e0c890',.9)),pxl(12.2,10.7,22.6,10.7,'#e0c890',.8),pxl(12,12.5,23.2,12.5,LAT3_,.05)])])};

/* despiezador «brazo-sierra»: calvo, barba hirsuta, gafas de soldador, mandil de cuero y un disco de sierra de pistón por brazo */
const PER_DESPIEZADOR=f=>{const a=f*.26,dc=[31.6,22.6],DIS=[];
 for(let i=0;i<12;i++){const t=i*Math.PI/6+a;DIS.push(['p',[dc[0]+Math.cos(t-.2)*4.2,dc[1]+Math.sin(t-.2)*4.2,dc[0]+Math.cos(t+.05)*5.5,dc[1]+Math.sin(t+.05)*5.5,dc[0]+Math.cos(t+.2)*4.2,dc[1]+Math.sin(t+.2)*4.2],'#d8dde6',{g:'diente'}])}
 const P=BALL2(f,{sinBrazo:1,hule:'#8a4a2a',hule2:'#5a2e1a',ceja:'#4a3a2a',
  arma:[['p',[20.6,12.4,24,13,25.4,18,21.8,18.8],LHIE,{m:'metal',g:'hom',s:.6}],['l',23.4,17.6,28.6,21.4,2.4,'#3a3e46',{m:'metal',g:'piston'}],['l',24,17.4,27.6,20,.8,LACE,{g:'vastago'}],
   ['e',23.4,17.4,1.4,1.4,LHIE2,{g:'codo'}],...DIS,['e',dc[0],dc[1],4.4,4.4,LACE,{m:'metal',g:'disco',s:.5}],['e',dc[0],dc[1],2.6,2.6,'#8a909a',{m:'metal',g:'disco2'}],['e',dc[0],dc[1],1.1,1.1,LHIE2,{g:'cubo'}],
   pxl(dc[0]-3.4,dc[1]-1.6,dc[0]-1.2,dc[1]-3.6,'#ffffff',1),pxl(dc[0]-2.4,dc[1]+3,dc[0]+2.6,dc[1]+3.2,'#5a606a',.2),pxr(dc[0]-.3,dc[1]-.3,.6,.6,'#c8cfd8',1),
   pxl(21,13,23.6,13.4,'#a8aeb8',1),pxr(22.2,14.6,.5,.5,'#c8cfd8',1),pxr(23.4,15.8,.5,.5,'#c8cfd8',1),
   ['p',[dc[0]+4.6,dc[1]-3.4,dc[0]+6.4,dc[1]-4.6,dc[0]+5.6,dc[1]-2.8],'#ffcf5a',{glow:1}],pxr(dc[0]+6.6,dc[1]-1.6,.5,.5,'#ffcf5a',1)]});
 return alto2([...P,...nomb('mandil',[['p',[13.4,17.2,21.4,17.2,22,27.6,12.8,27.6],'#6a4a30',{m:'cuero',g:'mandil',s:.8}],['l',14.2,17.4,15.2,12,.7,'#6a4a30',{g:'tir'}],['l',20.6,17.4,20.4,12,.7,'#6a4a30',{g:'tir2'}],
   ['r',15.6,22.4,3.4,2.6,'#5a3a24',{m:'cuero',g:'bolsillo',rr:.3}],pxl(13.4,17.5,21.4,17.5,'#8a6a48',.9),pxl(13,27.2,21.8,27.2,'#2a1a10',.1),pxl(13.6,18,13.2,27,'#8a6a48',.85),
   pxr(16.2,21.8,.4,1.4,LACE,1),pxr(17.2,21.6,.4,1.6,'#c8a040',.9),pxr(19.4,19.4,.8,.6,'#3a1a14',.2),pxr(14.6,25.4,.6,.8,'#3a1a14',.2)]),
  ...nomb('barba',barba2('#5a4a3a',.6)),
  ...nomb('gafas',[pxl(14.2,6.2,16.6,6.6,'#2a2228',.1),['r',16.6,5.8,4.6,2,'#2a2a30',{g:'gaf',rr:.5,s:.4}],['e',17.9,6.8,.95,.85,'#ff9a3c',_P2],['e',20.2,6.8,.7,.85,'#ff9a3c',_P2],
   pxr(17.5,6.4,.33,.33,'#ffffff',1),pxl(16.8,5.9,21,5.9,'#5a5a66',.9)]),
  ...nomb('calva',[pxl(15.6,4,18.4,3.5,'#f0c8a0',1),pxr(16.2,4.6,.5,.5,'#f0c8a0',.9),pxl(14.4,6.6,14.6,8.4,'#5a4a3a',.2)])])};

/* gasero «tanques»: sueste de hule, careta de filtro con mirillas verdes, dos botellas a la espalda y una lanza de gas */
const PER_GASERO=f=>{const VG='#9fff6a';
 const P=BALL2(f,{hule:'#9a6a2a',hule2:'#6a4620',
  espalda:[...botella2(4.2,11.6,3.4,11.6,'#6a7048','#c9a227','b1'),...botella2(7,11,3.4,12,'#5a6040','#c9a227','b2'),
   ['l',8.6,23,12,28.6,.9,'#2a2c32',{g:'manguera'}],['l',12,28.6,24,28.2,.9,'#2a2c32',{g:'manguera'}],['l',24,28.2,28.4,24.6,.9,'#2a2c32',{g:'manguera'}]],
  arma:[['l',27.6,23.2,36.4,21.2,1.5,LHIE,{m:'metal',g:'lanza',s:.3}],['r',29.4,21.8,1.4,2.4,'#c9a227',{g:'aro',rr:.3}],['p',[36,20,38.4,20.4,38.4,22.2,36.4,22.4],'#3a3e46',{g:'boq'}],
   ['e',39.2,21.3,1,.9,VG,_P2],['e',40.6,22.6,.55,.55,VG,_P2],['e',39.8,24.2,.45,.45,'#c8ff9a',_P2],pxl(27.8,22.7,36,20.8,'#8a909a',1)]});
 return alto2([...P,...nomb('careta',[['p',[15.8,7.6,21,7.4,21.6,9.4,20.6,11.2,17.4,11.6,15.6,10.2],'#2e3036',{m:'cuero',g:'careta',s:.4}],
   ['e',21.6,9.8,1.6,1.7,'#6a7048',{m:'metal',g:'filtro',s:.3}],['e',21.9,9.8,.8,1,'#3a3e2a',{g:'filtro2'}],
   ['e',17.9,6.9,1.15,1.1,'#c9a227',{g:'mir1'}],['e',20.2,6.9,.85,1.1,'#c9a227',{g:'mir2'}],['e',17.9,6.9,.75,.7,VG,_P2],['e',20.25,6.9,.5,.7,VG,_P2],
   pxl(15.4,7.2,14.2,6.2,'#2e3036',.1),pxl(16,8,19.6,7.8,'#5a5c66',.9),pxr(21.6,9.2,.4,.4,'#2e3036',.1),pxr(21.6,10.4,.4,.4,'#2e3036',.1),pxr(17.6,6.5,.33,.33,'#ffffff',1)]),
  ...nomb('sueste',sueste2('#9a6a2a','#6a4620','#c8984a'))])};
/* sueste de hule: copa redonda, visera corta y ala larga por detrás que tapa la nuca. c: hule, c2: sombra, cl: brillo */
const sueste2=(c,c2,cl)=>[['p',[12,4.6,15,4.2,15.4,8.4,13.2,10.2,11.2,8.6],c2,{m:'cuero',g:'ala',s:.6}],['p',[13.8,5.4,14.2,2.6,17.4,1.4,20.6,2.6,21.1,5],c,{m:'cuero',g:'copa',s:1}],
 ['p',[16.6,4.4,22.8,4.4,22.4,5.7,16.6,5.5],c2,{m:'cuero',g:'visera',s:.8}],
 pxl(14.6,3,17.2,1.8,cl,.95),pxl(16.8,4.6,22.6,4.6,cl,.85),pxl(12.2,5,11.6,8.2,cl,.85),pxl(15,8.6,15.6,10.6,c2,.2),pxl(20.6,3,21,4.8,c2,.1)];

/* cantor del Leviatán (aliado): túnica violeta hasta los pies, capucha con la runa del canto, estola dorada y el incensario de luz.
   Canta: boca abierta y la luz del incensario sube en volutas */
const PER_CANTOR=f=>{const TU='#4a3a5a',TU2='#32283e',CAP='#5a4a6a',ORO='#c8a040',PI='#d0a07a',sw=f?.5:-.3,ix=f?.8:-.4;
 const c=CUERPO2(f,{pant:'#2a2232',torso:{c:TU},bd:{c:TU,m:'tela',mano:PI},ba:{c:TU2,m:'tela',mano:PI},piel:PI});
 return alto2([...nomb('piernas',c.piernas),...nomb('tunica',[['p',[10,20.6,23.6,20.6,25.4,33.6+sw,20.4,34.2,17,33.4,13,34.2,8.6,33.4-sw],TU2,{m:'tela',g:'falda',s:1}],
   ['p',[10.4,20.6,18.4,20.6,18,34,13,34.2,8.6,33.4-sw],TU,{m:'tela',g:'falda2',s:1}],pxl(13,22,12,33.6,TU,.9),pxl(16,22,15.8,33.6,TU2,.15),pxl(21,22,22.4,33.6,TU2,.15),pxl(8.8,33.2-sw,18,33.8,ORO,.7)]),
  ...nomb('brazoAtras',c.brazoAtras),
  ...nomb('arma',[pxl(29.4,24.4,30+ix,28.6,'#8a7a5a',.8),['e',30.2+ix,30,2,1.7,ORO,{m:'metal',g:'inc',s:.4}],['r',29+ix,28.2,2.4,.8,'#8a6a2a',{g:'tapa',rr:.3}],
   ['e',30.2+ix,30.1,1,.7,'#ffe3a0',_P2],['e',31.6+ix,26.6-f*.6,1,.8,'#ffe3a0',{glow:1}],['e',32.8+ix,24.4-f,.7,.6,'#fff3c8',{glow:1}],['e',31.8+ix,22.6-f,.45,.45,'#fff3c8',{glow:1}],
   pxl(28.6+ix,30.6,31.8+ix,30.6,'#5a4010',.1),pxr(29.2+ix,29.4,.4,.4,'#fff0b0',1)]),
  ...nomb('manoAtras',c.manoAtras),
  ...nomb('cuerpo',[...c.torso,['l',14,11.8,15.8,21,1.4,ORO,{g:'estola',s:.4}],['l',19.4,11.8,19.8,21,1.4,ORO,{g:'estola2',s:.4}],
   ['r',15.6,14.2,1.4,5.6,'#e8c860',{g:'cruz',rr:.2}],['r',14.2,15.6,4.2,1.2,'#e8c860',{g:'cruz',rr:.2}],['r',10.2,20.3,13.2,1.4,'#2a2030',{m:'tela',g:'cordon',rr:.4}],
   pxl(14.2,12,15.8,20.8,'#f0d890',.9),pxl(12,13,11.6,20,TU,.95),pxl(22.6,14,23,20,TU2,.1),['l',12.4,21.6,11.6,26,.6,'#2a2030',{g:'borla'}],pxr(11.2,26,.8,.8,ORO,.8)]),
  ...nomb('brazoDelante',[...c.brazoDelante,['p',[7.6,21.6,12.4,21.4,12.8,23.8,7.2,24],TU2,{m:'tela',g:'manga',s:.4}],pxl(7.6,23.6,12.6,23.4,ORO,.7)]),
  ...nomb('cabeza',[...c.cabeza,...ojos2('#8a8a90',.4),pxr(18.67,9.34,.9,.9,'#4a1a24',0),pxr(18.67,9.34,.9,.3,'#8a3a34',.5)]),
  ...nomb('barba',[['p',[15.2,8.8,16.4,8.6,17.4,9.4,17.4,11,16.8,12,15.2,10.2],'#b8b4ac',{m:'cuero',g:'barba'}],['p',[19.8,9.2,20.6,8.6,20.6,10,20,11.4,19.4,11.4],'#b8b4ac',{m:'cuero',g:'barba2'}],
   pxl(17.2,8.6,20.4,8.6,'#b8b4ac',.3)]),
  ...nomb('capucha',[['p',[12.8,13,13.2,4.2,15.4,.8,19.6,.8,21.6,3.8,22,9.6,21.1,10.6,20.9,5.4,15.6,5,15.4,13],CAP,{m:'tela',g:'capu',s:1.2}],
   ['e',18.2,2.9,.75,.75,'#ffe3a0',{glow:1}],pxl(13.8,4.2,15.6,1.6,'#7a6a8a',.9),pxl(21.2,4.2,21.5,9.6,TU2,.2),pxl(13.6,5.6,13.4,12.4,'#7a6a8a',.9),pxl(15.6,5.1,20.8,5.4,ORO,.7)])])};

/* ---------- los grandes: lugartenientes y jefes ---------- */
/* amplía una figura: la baja dy (para que quepa lo que asoma por arriba) y la escala k */
const grande2=(P,k,dy=2)=>SCN(T(P,0,dy),k),tam2=(w,h,k)=>[Math.ceil(w*k),Math.ceil(h*k)];
const ESC_TOBIAS=1.5,ESC_AMBAR=2,ESC_CONTRA=1.75,ESC_BRASA=1.5;

/* el viejo Tobías Espina: barba blanca larga, gorro de cuero con orejeras forrado de piel, collar de dientes de leviatán,
   placa de hueso en el hombro, el carrete a la espalda y un arpón de hueso más alto que él */
const PER_TOBIAS=f=>{const BL='#d8d0c0',BL2='#a8a090',PI='#c88a62';
 const P=BALL2(f,{hule:LCUE,hule2:'#3a2414',piel:PI,ceja:BL,
  /* dos arpones de repuesto cruzados a la espalda: asoman por encima del hombro */
  espalda:[['l',12.6,25,7.4,5.4,.9,LMAD,{g:'rep1'}],['p',[6.4,6.2,6.6,2.6,8.2,5.4],LHU,{g:'rep1p'}],['l',15.2,24,11.4,4.6,.9,'#5a3a24',{g:'rep2'}],['p',[10.4,5.4,10.8,1.8,12.2,4.8],LHU2,{g:'rep2p'}],
   ['l',9.2,12.4,13,11,1.2,'#8a7a5a',{g:'atadura'}],pxl(6.8,5.8,7.2,3.4,'#fff6e0',1),pxl(10.8,5,11.2,2.6,'#fff6e0',.9)],
  arma:[['l',28.8,35.6,31.8,-1,1.2,LMAD,{g:'asta',s:.3}],['p',[30.8,-1.6,32.4,-7.4,33.6,-1.2,32.6,.2,31.2,.2],LHU,{g:'punta',s:.4}],['p',[30.8,-.4,29.4,-2.6,31.2,-2],LHU2,{g:'barba1'}],['p',[33.4,-.2,35,-2.2,33.4,-1.6],LHU2,{g:'barba2'}],
   ['l',30.4,1,31.2,4,1.6,'#8a7a5a',{g:'atadura'}],pxl(31.4,-6.6,31.2,-1.4,'#fff6e0',1),pxl(29.2,33,31.6,3,'#9a7050',.9),...[0,1,2].map(i=>pxl(30.2,1.4+i*.9,31.6,1.2+i*.9,'#5a4a2a',.2))]});
 return grande2([...P,...nomb('barba',[['p',[15,8.4,16.4,8,17.6,8.9,19.6,8.9,20.6,8.2,20.8,10.4,19.6,13.4,18,15.2,16.2,14.2,15,11],BL,{m:'cuero',g:'barba'}],
   ['p',[17.2,8.4,20.8,8.2,21,9.2,19.4,9.6,17.4,9.4],BL2,{g:'bigote'}],pxl(15.6,9,16.2,13.4,'#f4f0e8',.95),pxl(17.4,10.6,17.6,14.4,BL2,.3),pxl(19.4,10.6,18.8,13,BL2,.3),pxr(18.5,9.9,1,.3,'#6a3a30',.3)]),
  ...nomb('collar',[pxl(13.8,12.2,17.4,15.6,'#3a2a20',.1),pxl(17.4,15.6,21.4,12.4,'#3a2a20',.1),...[[14.4,13],[15.6,14.2],[19.2,14.4],[20.4,13.2]].map(([x,y],i)=>['p',[x-.5,y,x+.5,y,x,y+1.6+(i%2)*.4],LHU,{g:'diente'+i}])]),
  ...nomb('hombrera',[['p',[7.4,12.6,9.4,11.2,12.6,11.4,13,13.2,9.4,14.4],LHU,{g:'omo',s:.8}],['p',[8.4,12,8.8,9.6,9.8,11.6],LHU2,{g:'pua1'}],['p',[10.4,11.4,11,9.2,11.8,11.4],LHU2,{g:'pua2'}],
   pxl(7.8,12.6,12.6,11.6,'#fff6e0',.95),pxl(9.4,14,12.6,13,'#8e8670',.2),['l',10.6,12.6,11.6,15.6,.6,'#3a2a20',{g:'correa'}]]),
  ...nomb('gorro',[['p',[13.8,5.6,14.2,2.4,17.4,1,20.6,2.4,21.1,5.2],LB2,{m:'cuero',g:'copa',s:1}],['p',[13.4,4.6,21.4,4.4,21.4,5.8,13.6,6],'#b8a888',{m:'tela',g:'piel',s:.6}],
   ['p',[13.6,5.4,15.8,5.4,16,9.8,14.8,10.6,13.6,9.6],'#b8a888',{m:'tela',g:'orejera',s:.6}],['p',[13.7,5.6,15.4,5.6,15.4,9.2,14.6,9.8,13.8,9.2],LB2,{m:'cuero',g:'orejera2'}],
   pxl(14.6,2.8,17.4,1.6,'#a8704a',.95),pxl(13.6,4.8,21.2,4.6,'#e8e0c8',.9),pxl(20.4,2.8,20.8,4.4,LB2,.1),pxl(14.6,9.8,15,12,'#3a2a20',.2)])],ESC_TOBIAS,9)};

/* la capitana Ámbar: gabán largo de hule con esclavina, melena oscura, sombrero de ala ancha con cinta roja y un colmillo,
   y la lanza-arpón en la mano. Sale del capitán (CAPT2) en su versión de mujer */
const PER_AMBAR=f=>{const ORO='#c8a040';
 let P=RE(CAPT2(f,{fem:1,sinGorra:1,arma:'nada'}),{[K_ABR]:'#7a3e22',[K_ABR2]:'#4e2614',[K_PANT]:LPAN,[K_CAM]:LHU,[K_PELO]:'#2a1a14',[K_PIEL]:'#d9a07a',[K_ORO]:ORO});
 P=sinPieza(P,'sable','hombreras');
 P=meteAntes(P,'manoAtras',nomb('lanza',[['l',28.2,35.6,31.4,-2.6,1.1,LMAD,{g:'asta',s:.3}],['p',[30.4,-2.4,31.6,-8.6,33,-2.2,32.2,-1.2,31,-1.2],LHU,{g:'punta',s:.4}],
  ['p',[30.6,-1.8,29.2,-3.6,30.8,-3.2],LHU2,{g:'barba'}],['l',30.8,-.6,30.4,3.2,1.5,'#a83a2a',{m:'tela',g:'borla'}],pxl(31.2,-7.8,31,-2.4,'#fff6e0',1),pxl(28.6,33,31,0,'#9a7050',.9)]));
 P=meteAntes(P,'pelo',nomb('esclavina',[['p',[9.8,11.2,22.8,11.2,24.2,14.6,23,16.4,17.4,15.4,11.4,16.6,8.2,15.2],'#5a2c18',{m:'cuero',g:'escl',s:.8}],
  pxl(10,11.6,12,11.4,'#9a5a34',.9),pxl(8.6,15,11.4,16.4,'#2a140c',.15),pxl(17.6,15.4,23,16.2,'#2a140c',.15),pxl(15.6,11.6,17.2,15.2,'#3a1c10',.15),pxr(16.8,11.8,1,1,ORO,.9)]));
 return grande2([...P,...nomb('sombrero',[['p',[14,4.2,14.2,1,17.4,0,20.6,.8,21,4],'#2a2420',{m:'cuero',g:'copa',s:1}],['r',14,2.8,7,1.4,'#a83a2a',{m:'tela',g:'cinta',rr:.2}],
  ['p',[10.6,4.6,16,3.6,24.6,4.4,23.6,5.8,11.4,6],'#2a2420',{m:'cuero',g:'ala',s:1.2}],['p',[15.4,3.4,16.6,3,17.4,3.6,16.4,4],LHU,{g:'colmillo'}],
  pxl(14.4,1.2,17.4,.2,'#5a4a40',.95),pxl(11,4.8,16,3.9,'#5a4a40',.85),pxl(16.2,4.2,24.2,4.6,'#4a4038',.7),pxl(14.2,3,21,3,'#d8584a',.9),pxl(20.6,1,20.9,2.6,'#2a2420',.05)])],ESC_AMBAR,9)};

/* el Contramaestre: ballenero corpulento con sueste, barba negra cerrada, el escudo de omóplato de leviatán y un ancla por garfio,
   cogida del revés: los brazos curvos arriba y la argolla abajo */
const PER_CONTRA=f=>{const PI='#b07a52',AC=LHIE;
 const P=BALL2(f,{fuerte:1,hule:LB2,hule2:'#4e2614',piel:PI,ceja:'#1a1210',
  arma:volteaY([['l',29.2,1.6,29.2,30.6,1.6,AC,{m:'metal',g:'cana',s:.4}],['e',29.2,.6,1.5,1.5,AC,{m:'metal',g:'argolla'}],['e',29.2,.6,.6,.6,'#1a1c20',{g:'argollaH'}],
   ['l',25.4,4.2,33,4.2,1.3,LMAD,{m:'cuero',g:'cepo'}],['p',[23.4,27,24.6,27.2,26,30,29.2,31.4,32.4,30,33.8,27.2,35,27,34.8,30.2,32.8,32.6,29.2,33.8,25.6,32.6,23.6,30.2],AC,{m:'metal',g:'brazos',s:.5}],
   ['p',[22.6,26,24.6,25.6,24.8,27.6],LACE,{g:'una1'}],['p',[33.8,25.6,35.8,26,33.6,27.6],LACE,{g:'una2'}],
   pxl(28.7,2,28.7,30,'#8a909a',1),pxl(25.6,3.8,32.8,3.8,'#9a7050',.9),pxl(24.4,30.4,29,32.8,'#8a909a',.9),pxl(25.8,5,27,6.2,RUST,.4),pxl(29.6,18,29.8,21,RUST,.35)],35.4)});
 return grande2([...P,...nomb('barba',barba2('#1a1210',1.2)),...nomb('sueste',sueste2(LB1,LB2,'#d88a5a')),
  ...nomb('escudo',[['p',[1.8,12.8,8.8,11,11.6,15,11,25,7,31.4,2.4,27,1,19.4],LHU,{m:'cuero',g:'omo',s:1.2}],['p',[3,14,8.2,12.6,10.2,15.6,9.6,24.4,6.8,29,3.4,25.8,2.4,19.6],LHU2,{m:'cuero',g:'omo2'}],
   ['p',[4.4,16.4,8.4,14.6,8.8,18,5.2,19.6],'#ece4cc',{g:'cresta'}],pxl(2.2,13.2,8.6,11.4,'#fff6e0',1),pxl(1.4,19.4,2.4,26.6,'#fff6e0',.85),pxl(5,21,7.6,26,'#7a6e58',.2),pxl(7.6,26,6.6,28.6,'#7a6e58',.2),
   ['r',1.4,17.4,10.2,1.3,'#3a2a20',{m:'cuero',g:'correa1',rr:.3}],['r',1.6,22.6,9.6,1.3,'#3a2a20',{m:'cuero',g:'correa2',rr:.3}],pxr(9.6,17.6,.8,.8,'#c8a040',.9),pxr(9.2,22.8,.8,.8,'#c8a040',.9)])],ESC_CONTRA,2)};

/* Ojo Rojo reconstruido por el Comprador: el de siempre con media cara de chapa remachada (el ojo encendido en su cuenca
   de metal) y el brazo de delante cambiado por uno hidráulico que acaba en un garfio de grúa */
const PER_OJOREC=(f,o={})=>{const AC=o.placa||'#6a6e76',AC2=o.placa2||'#3a3e46',AM='#c9a227',LZ=o.lente||'#ff3030',BR=o.brillo||'#a8aeb8',RM=o.remache||'#c8cfd8';
 const P=sinPieza(OJO2_P(f),'brazoDelante');
 return SCN([...P,...T([...nomb('placa',[['p',[14.2,4.6,16.6,3.4,17,5.6,16.7,8.6,17.8,10.8,16,10.8,14.6,9.4,14.1,6.6],AC,{m:'metal',g:'placa',s:.5}],
   ['r',16.5,5.6,2.6,2.6,AC2,{m:'metal',g:'cuencaM',rr:.6}],['e',17.8,6.9,.9,.9,LZ,_P2],pxr(17.6,6.6,.4,.4,'#ffffff',1),
   pxl(14.4,4.8,16.4,3.6,BR,1),pxl(14.3,6.6,14.6,9.2,BR,.85),pxl(16.6,9,17.6,10.6,AC2,.1),...[[15,5.4],[15,8.2],[16.2,9.8],[16,4.4]].map(([x,y])=>pxr(x,y,.4,.4,RM,1)),...(o.extra||[]),
   pxl(14,7.6,12.6,8.6,'#2a2c32',.1),pxl(12.6,8.6,12.2,11,'#2a2c32',.1)]),
  ...nomb('brazoMec',[['p',[8.2,12.6,11.7,12.4,12,17.8,8,18.2],'#241a26',{m:'tela',g:'manga',s:1}],['p',[8.4,17.6,11.8,17.4,11.4,22.4,8.8,22.6],AC,{m:'metal',g:'antebrazo',s:.8}],...(o.extraBrazo||[]),
   ['e',10,17.8,1.4,1.4,AC2,{m:'metal',g:'codo'}],['l',8.8,18.6,9.2,22,.6,'#a8aeb8',{g:'piston'}],['r',8,22.4,4.2,2.4,AM,{m:'metal',g:'motor',rr:.3}],
   ...[0,1,2].map(i=>['l',8.4+i*1.4,24.6,9.4+i*1.4,22.6,.5,'#1a1a1a',{n:1,t:.1}]),['l',10.1,24.8,10.1,26.4,.9,AC2,{g:'cable'}],
   ['l',10.2,26.2,10.6,29,1.4,'#8a909a',{m:'metal',g:'gancho'}],['l',10.6,29,9.4,30.6,1.4,'#8a909a',{m:'metal',g:'gancho'}],['l',9.4,30.6,7.6,30,1.4,'#8a909a',{m:'metal',g:'gancho'}],['l',7.6,30,7.2,28.4,1.2,'#8a909a',{m:'metal',g:'gancho'}],
   ['p',[6.6,28.8,7.2,27.2,8,28.6],'#c8cfd8',{g:'punta'}],pxl(8.6,17.8,8.8,22.2,'#a8aeb8',1),pxl(8.2,22.6,12,22.6,'#ffe07a',.9),pxl(10.6,26.6,10.9,28.8,'#c8cfd8',.9),pxr(9.8,18.6,.4,.4,'#c8cfd8',1)])],0,2)],ESC_OJO)};

/* Madre Brasa: pirata enorme de pelo cobrizo y pañuelo naranja, con las gafas de soldar subidas, mandil de cuero quemado,
   el depósito de combustible a la espalda y el lanzallamas con la llama piloto encendida */
const PER_BRASA=f=>{const PI='#c88a5a',PEL='#7a2a18',CAM='#8a7a6a',CH='#3a2a20',PAN='#e86a2a',PAN2='#b04a1a';
 const c=CUERPO2(f,{fuerte:1,pant:'#2e2a30',torso:{c:CAM},bd:{c:CAM,m:'tela',mano:PI},ba:{c:CAM,m:'tela',mano:PI},piel:PI});
 return grande2([...nomb('espalda',[...botella2(3.2,9.6,6,15.4,'#a8582a','#3a2a20','dep'),['r',3.2,13,6,1.4,'#c9a227',{g:'raya1',rr:0}],['r',3.2,20.4,6,1.4,'#c9a227',{g:'raya2',rr:0}],
   ...[0,1,2].map(i=>['l',3.4+i*2,13+1.4,4.6+i*2,13,.6,'#1a1a1a',{n:1,t:.1}]),['l',6.4,25,11,30.4,1,'#2a2c32',{g:'mang'}],['l',11,30.4,25,29.4,1,'#2a2c32',{g:'mang'}],['l',25,29.4,27.4,24.2,1,'#2a2c32',{g:'mang'}],
   ['p',[12.4,5.2,14.8,4.8,14.8,8.4,13.8,11.6,12.4,13.4,11,12.6,11.8,9.6],PEL,{m:'cuero',g:'trenza',s:.6}],['r',11.2,12.2,2,1,'#3a2a20',{g:'lazo',rr:.3}],
   ['p',[11.2,13,13,13,12.8,15.6,11.6,16.4,10.6,15],PEL,{m:'cuero',g:'trenza2'}],pxl(12.8,5.6,12.2,9.6,'#e8743a',.9),pxl(12,10.4,12.4,11.6,'#7a2a10',.2)]),
  ...nomb('piernas',c.piernas),...nomb('brazoAtras',[...c.brazoAtras,['p',[24,18.2,26.6,17.4,29.4,20.4,27.6,22.4],PI,{g:'antebrazoA'}]]),
  ...nomb('arma',[['r',25.4,19.2,11.6,2.8,'#3a3040',{m:'metal',g:'cuerpoL',rr:.5,s:.3}],['r',36.6,18.6,2.4,3.8,'#5a5060',{m:'metal',g:'boca',rr:.4}],['r',27.6,21.8,4.6,2.6,'#c9a227',{m:'metal',g:'bidon',rr:.6}],
   ['p',[28.5,22.4,30.7,22.4,30.1,25.8,27.9,25.8],K_CACHA,{g:'pis2',s:.3}],...[0,1,2,3].map(i=>pxl(31+i*1.4,19.4,31+i*1.4,21.8,'#1e1a24',.1)),
   ['p',[39,19.4,41.4,19,43.2,20.4,41.4,21.6,39,21.4],'#ff9a3c',{glow:1}],['e',40.4,20.4,.9,.7,'#fff3a0',{glow:1}],pxl(25.6,19.4,36.4,19.4,'#6a6070',1),pxr(28,22.2,1.4,.4,'#fff0a0',.8)]),
  ...nomb('manoAtras',c.manoAtras),
  ...nomb('cuerpo',[...c.torso,['p',[9.8,11.4,14.6,11.4,14.2,21.8,9.6,21.8],CH,{m:'cuero',g:'chal',s:.8}],['p',[19.6,11.4,22.8,11.4,24,15.6,23.6,21.8,19.4,21.8],CH,{m:'cuero',g:'chal2',s:.8}],
   ['p',[13.2,17.6,21.6,17.6,22.2,28.2,12.6,28.2],'#5a3e2a',{m:'cuero',g:'mandil',s:.8}],['l',14,17.8,14.6,13,.7,'#5a3e2a',{g:'tir'}],...CINT2(9.6,14.4,20.2),['r',16,19.9,2.6,2.4,'#8a7a5a',{m:'metal',g:'heb',rr:.4}],
   pxl(13.4,17.9,21.4,17.9,'#7a5a44',.9),pxr(14.4,23.4,1.2,1,'#1a1410',.1),pxr(19.6,25.4,1.4,.8,'#1a1410',.1),pxr(17,26.6,.8,.6,'#ff9a3c',.7),pxl(14.6,12,14.2,21.4,CH,.95),pxl(19.8,12,20,21.4,CH,.05)]),
  ...nomb('brazoDelante',[...c.brazoDelante,['p',[8,19.2,12.8,19,12.6,23.4,8.4,23.6],PI,{g:'antebrazo'}],['r',7.8,18.4,5.2,1.4,CAM,{m:'tela',g:'remango',rr:.4}],pxl(8.4,19.8,8.6,23.2,'#e0a878',.9),pxl(9.4,20.6,11.4,22.2,'#8a4a2a',.3)]),
  ...nomb('cabeza',[...c.cabeza,...ojos2('#8a3014',.2),...labios2('#a8483a'),pxl(19.4,7.6,20.4,8.8,'#8a4a3a',.3),pxr(15.8,8.6,.6,.6,'#3a2a20',.2),pxr(16.4,9.6,.5,.4,'#3a2a20',.2)]),
  ...nomb('pelo',[['p',[13.6,3.8,16,3.4,15.8,6.6,15.2,9.4,13.8,9],PEL,{m:'cuero',g:'pelo'}],['p',[15.2,4.8,16.8,5,16.6,9,16,10.2,15.2,9.6],PEL,{m:'cuero',g:'mechon'}],pxl(15.6,5.4,15.8,9.4,'#b8542a',.9),pxl(14.2,4.4,14.4,8.6,'#e8743a',.9)]),
  ...nomb('panuelo',[['p',[14,5.5,14.5,3.5,17.4,2.8,20.3,3.5,20.9,5.6,17.4,5],PAN,{m:'tela',g:'pan',s:.8}],['p',[12.6,4.4,14.5,4.3,14.4,6.4,12.2,7.6+f*.4],PAN2,{m:'tela',g:'cola'}],
   pxl(14.2,5.2,20.7,5.3,PAN,.05),pxl(14.9,3.7,17.3,3.1,PAN,1),pxl(12.8,5,14,5.6,'#7a2a0a',.2)]),
  ...nomb('gafas',[['r',15.4,2.6,5.4,1.6,'#2a2a30',{g:'gafB',rr:.5}],['e',16.9,3.4,.8,.65,'#ffb04a',{glow:1}],['e',19.2,3.4,.7,.65,'#ffb04a',{glow:1}],pxl(15.6,2.7,20.6,2.7,'#5a5a66',.9)])],ESC_BRASA,4)};


/* ---------- soldados de la Armada (Enjambre, Velo y Arca) ---------- */
/* base: traje de faena con coraza, hombrera pequeña y angulosa (solo la de delante; la de atrás apenas asoma), brazal,
   rodilleras y casco con visor. o: {c1 placas, c2 traje, c3 lo más oscuro, oro, visor (luz del visor), piel, ceja,
   fem, sinCasco, cerrado (visor hasta la boca), espalda, arma} */
function SOLDADO2(f,o){const a=f,b=1-f,d=1.6,C1=o.c1,C2=o.c2,C3=o.c3,OR=o.oro,PI=o.piel||'#d8a888',F=o.fem;
 const c=CUERPO2(f,{fem:F,pant:C3,bota:'#2a2a30',botaA:'#1e1e24',torso:{c:C2},bd:{c:C2,m:'tela',mano:C3},ba:{c:C2,m:'tela',mano:C3},piel:PI});
 const xl=F?11.4:10.6,xr=F?21.8:22.8;
 const coraza=[['p',[xl+.4,11.8,xr-.2,11.8,xr+.6,15.4,xr-.4,19.6,17+d,20.4,xl+.8,19.6,xl,15.4],C1,{m:'metal',g:'coraza',s:.8}],
  ['p',[14.6+d,12,16+d,12,17.4+d,19.8,15.4+d,20],C2,{m:'metal',g:'junta'}],
  ['r',xl+.2,20.2,xr-xl-.2,1.7,C3,{m:'cuero',g:'cint',rr:.3}],['r',xl+.8,20.8,2.4,2.6,C2,{m:'cuero',g:'bolsa1',rr:.4}],['r',xr-3.4,20.8,2.4,2.6,C2,{m:'cuero',g:'bolsa2',rr:.4}],['r',15.8+d,20,2.2,2,OR,{m:'metal',g:'heb',rr:.3}],
  ['p',[14.4,10.4,20.6,10.4,21,12.2,14,12.2],C3,{m:'metal',g:'gola'}],
  pxl(xl+.6,12.2,xl+.2,15.4,'#ffffff',.85),pxl(xl+.6,12,14.4+d,12,C1,1),pxl(17.6+d,13,19.6+d,13.4,C1,.95),pxl(xr-.6,13,xr+.2,15.6,C1,.1),pxl(xl+1.2,17.4,14.6+d,18,C1,.2),pxl(18+d,18,xr-1,17.4,C1,.2),
  pxl(xl+.4,20.4,xr-.4,20.4,C3,.6),pxl(15,10.6,20.4,10.6,C1,.8)];
 const hom=[['p',[7.4,12.2,12,11.4,13,13.2,12.6,14.6,7.8,15],C1,{m:'metal',g:'hom',s:.8}],pxl(7.8,12.4,11.8,11.6,'#ffffff',.8),pxl(8,14.6,12.4,14.2,C1,.1),pxl(20.4,11.6,22.6,11.8,C1,.9)];
 const bd=[...c.brazoDelante,['r',7.6+(F?1.6:1),19.4+(F?.3:0),4.4,2.6,C1,{m:'metal',g:'brazal',rr:.4,s:.4}],pxl(8+(F?1.6:1),19.7,11.6+(F?1.6:1),19.7,C1,1)];
 const rod=[['r',11.8,25.4-a*.6,4.6,1.9,C1,{m:'metal',g:'rod1',rr:.5}],['r',18.2,25.4-b*.6,4,1.7,C2,{m:'metal',g:'rod2',rr:.5}],pxl(12,25.6-a*.6,16.2,25.6-a*.6,'#ffffff',.7)];
 const casco=o.sinCasco?[]:[['p',[13.6,7.4,13.6,3.4,15.6,1.6,18.4,1.2,20.6,2.2,21.6,4.4,21.8,5.6,16.2,5.6,16,9.4,14.4,9.6],C1,{m:'metal',g:'casco',s:.9}],
  ['p',[16,5.2,22.2,5.2,22.4,o.cerrado?10.6:7.6,20.8,o.cerrado?11.4:8,16.2,o.cerrado?10.4:8],C3,{m:'metal',g:'visor',s:.4}],
  ['r',16.6,6.2,5.4,.7,o.visor,{glow:1,n:1}],...(o.cerrado?[['r',17.4,8.8,3.4,.5,o.visor,{glow:1,n:1}]]:[]),
  pxl(14,4,15.8,2,'#ffffff',.9),pxl(15.6,1.8,18.4,1.4,C1,1),pxl(13.8,4.6,13.8,8.6,C1,.85),pxl(16,5.4,22,5.4,C1,.95),pxr(14.6,6.4,.6,.6,OR,.9),pxl(14.6,9.4,16,9.4,C3,.2)];
 return[...nomb('espalda',o.espalda||[]),...nomb('piernas',[...c.piernas,...rod]),...nomb('brazoAtras',c.brazoAtras),...nomb('arma',o.arma||[]),...nomb('manoAtras',c.manoAtras),
  ...nomb('cuerpo',[...c.torso,...coraza]),...nomb('hombrera',hom),...nomb('brazoDelante',bd),
  ...nomb('cabeza',[...c.cabeza,...(o.cerrado?[]:[...ojos2(o.ceja||'#3a3430',.1),...(F?labios2():[])])]),...nomb('casco',casco)]}
/* rifle de la Armada en la mano de atrás: culata, caja, cañón con disipador y la luz del color que se diga */
const rifleA2=(c,c2,luz)=>[['p',[24.2,20.6,27.8,20,27.8,22.4,25,23.8],c2,{m:'metal',g:'culata',s:.3}],['r',27.4,19.8,8.6,2.2,c,{m:'metal',g:'caja',rr:.4,s:.3}],
 ['r',35.6,20.3,3,1.1,c2,{m:'metal',g:'canon',rr:.3}],['r',30,18.8,3.2,1.1,c2,{g:'mira',rr:.3}],['p',[28.5,22.4,30.7,22.4,30.1,25.8,27.9,25.8],K_CACHA,{g:'pis2',s:.3}],
 ['r',31,20.6,4,.6,luz,{glow:1,n:1}],['r',38.4,20.4,.6,.9,luz,{glow:1}],pxl(27.6,20,35.6,20,'#ffffff',.6),...[0,1,2].map(i=>pxl(36+i*.9,20.3,36+i*.9,21.3,c2,.1)),pxr(32.6,19,.4,.4,luz,1)];

/* ---------- Enjambre ---------- */
const QPI='#c89a78';
/* colono infestado: mono de faena, la quitina morada le brota del hombro y del pecho y le cubre media cabeza (con ojos
   amarillos), el ojo humano ya sin vida, una luz de esporas en el pecho y la mano de delante hecha garra */
const PER_COLONO=f=>{const MO='#8a8a78',MO2='#5a5a4a';
 const c=CUERPO2(f,{pant:'#3a3a40',torso:{c:MO},bd:{c:MO,m:'tela',mano:Q3},ba:{c:MO,m:'tela',mano:QPI},piel:QPI});
 return alto2([...nomb('piernas',c.piernas),...nomb('brazoAtras',c.brazoAtras),...nomb('manoAtras',c.manoAtras),
  ...nomb('cuerpo',[...c.torso,['p',[11,11.6,14.2,11.6,13.8,21.8,10.2,21.8,10.4,15.6],MO2,{m:'tela',g:'tir1',s:.6}],['r',18.8,11.6,2,10.2,MO2,{m:'tela',g:'tir2',rr:.3}],
   ['r',15.6,15.6,3,2.6,MO2,{m:'tela',g:'bolsillo',rr:.3}],...CINT2(10.2,13.2,20.4),pxl(15.8,15.8,18.4,15.8,MO,.9),pxl(12,13,11.6,20,MO,.95),pxl(22.2,14,22.6,20,MO,.08),
   pxr(14.4,12.6,.6,.6,'#c9a227',.9),pxr(19.4,12.6,.6,.6,'#c9a227',.9),pxl(19.6,17,22,19.4,'#3a3a30',.2)]),
  ...nomb('quitina',[['p',[9,10.8,13.6,9.6,17.4,11,19.6,13.4,20.4,17.6,17.8,21.4,12.4,21.8,9.6,18.6],Q3,{m:'cuero',g:'q1',s:1}],['p',[16.8,15.4,20,14.6,19.6,19.2,17.2,19.6],Q4,{m:'cuero',g:'q3'}],['p',[10.4,11.6,13.6,10.6,16.2,12,16.4,15.2,13.6,17.6,10.8,16.4],Q1,{m:'cuero',g:'q2'}],
   ['p',[11.6,10,12.4,7.6,13.6,9.8],Q2,{g:'pua1'}],['p',[14.6,10.4,15.8,8.2,16.4,10.8],Q2,{g:'pua2'}],...luzV(14,14.2,1),
   pxl(10.8,11.8,13.4,10.8,QL,.9),pxl(16.4,16,13.8,18.6,Q5,.15),pxl(10,16.6,12.2,19.4,Q5,.2),pxl(17.6,18,19.6,21,Q3,.4),pxl(18,15.6,20.6,16.2,Q3,.4)]),
  ...nomb('brazoDelante',[...c.brazoDelante,['p',[7.6,20.4,12.6,19.8,12.4,23.6,8,23.8],Q3,{m:'cuero',g:'antebrazo'}],['p',[8.2,23.4,9.4,23.4,8.6,27.6,7.2,26.4],Q2,{g:'garra1'}],['p',[10.2,23.6,11.8,23.6,11.6,27.8,10,26.6],Q2,{g:'garra2'}],
   pxl(8,20.6,8.4,23.4,QL,.9),pxl(9.6,24,8.2,27,QL,.9)]),
  ...nomb('cabeza',[...c.cabeza,pxr(17.34,6.34,1,1.33,'#e8e0d0',.9),pxr(17.67,6.67,.33,.67,'#a8a090',.4),pxr(19.67,6.34,.67,1.33,K_NEG,0),pxr(19.67,6.34,.33,.67,'#ffffff',1),
   pxl(16.9,5.84,18.5,5.84,'#5a4a3a',.1),pxl(19.3,5.84,20.5,5.84,'#5a4a3a',.1),pxr(18.34,9.34,1.33,.33,'#6a3a4a',.3),pxl(17.6,8.4,16.6,9.6,'#7a5a8a',.4),pxl(19.4,8.2,20.2,9.6,'#7a5a8a',.4)]),
  ...nomb('costra',[['p',[14,7.6,13.8,4.6,15.2,2.6,18,2,19.6,2.6,18.4,4.6,16.8,5.4,16.2,8.4,15.4,10.2,14.4,9.6],Q4,{m:'cuero',g:'costra',s:.8}],['p',[14.6,5,15.6,3.2,17.4,2.8,16.2,4.6],Q1,{g:'costra2'}],
   ...ojosQ([[15,6.4],[15.4,8.2]],.55),pxl(15.4,3.4,17.6,2.6,QL,.9),pxl(17.4,5.2,15.6,6,Q5,.2)])])};

/* la comandante de la Armada: oficial con coraza gris, gorra con galón dorado, fajín, el rifle de luz naranja y la radio a la espalda */
const PER_COMANDANTE=f=>{const P=SOLDADO2(f,{fem:1,sinCasco:1,c1:'#76808c',c2:QAR2,c3:QAR3,oro:QARO,piel:'#d8a888',ceja:'#2a2420',
  espalda:[['r',6.6,11.8,4,8.4,QAR2,{m:'metal',g:'radio',rr:.5,s:.6}],['l',8,11.8,6.4,3,.5,'#8a929e',{n:1,g:'antena'}],['e',6.4,2.8,.5,.5,'#ff9a3c',{glow:1}],pxl(7,13,10.2,13,QAR1,.9),pxr(7.6,15,.6,.6,'#7dff9a',1)],
  arma:rifleA2(QAR1,QAR3,'#ff9a3c')});
 return alto2([...nomb('pelo',[['p',[13.2,3.8,15.8,3.2,15.6,7,14.8,10,13,10.4,12.6,7]  ,'#2a2420',{m:'cuero',g:'melena',s:.8}],['e',13,9.4,1.4,1.2,'#2a2420',{g:'mono'}]]),...P,
  ...nomb('fajin',[['l',13.2,12.2,20.6,19.6,1.2,QARO,{g:'faja',s:.3}],pxl(13.4,12,20.6,19.4,'#f0d878',.9),...[0,1,2].map(i=>pxr(20.2,13+i*.9,1.2,.5,QARO,.8))]),
  ...nomb('gorra',[['p',[13.8,4,21.2,4,20.9,1.4,17.6,.2,14.3,1.2],QAR3,{m:'tela',g:'gorra',s:1}],['r',13.7,3.1,7.7,1.3,'#1a1e24',{g:'cinta',rr:.3}],['p',[16.3,4.3,23.4,4.4,22.6,5.6,16.3,5.4],K_NEG,{g:'vis',s:.8}],
   pxl(13.8,3.2,21.3,3.2,QARO,.8),['e',18.4,1.9,.9,.8,QARO,{g:'emb'}],pxl(14.6,1.4,17.5,.5,QAR1,1),pxl(16.6,4.6,23,4.7,'#4a5060',.9)]),
  ...nomb('flequillo',[['p',[14.2,4.4,16.4,4.2,16,6.2,14.4,7],'#2a2420',{m:'cuero',g:'fleq'}]])])};

/* el Pastor: predicador de los colonos, ya casi todo quitina. Túnica raída, caparazón que le envuelve el pecho y la espalda,
   capucha de quitina con tres ojos y un cuerno, cayado de quitina con un nodo verde y jirones de membrana colgando */
const ESC_PASTOR=1.55;
const PER_PASTOR=f=>{const TU='#5a5a52',TU2='#3a3a36',sw=f?.6:-.3;
 const c=CUERPO2(f,{pant:'#2a2a30',torso:{c:TU},bd:{c:TU,m:'tela',mano:Q3},ba:{c:TU2,m:'tela',mano:Q3},piel:QPI});
 return grande2([...nomb('caparazon',[['p',[6.4,10.6,12,7.4,15,9,15.4,20,12,25.4,7,23.6,5,17],Q3,{m:'cuero',g:'capB',s:.6}],['p',[7.4,12,11.8,9,13.8,10.6,13.8,19,11.2,23,7.8,21.6,6.4,16.8],Q4,{m:'cuero',g:'capB2'}],
   pxl(7.2,11.8,11.6,8.6,QL,.9),pxl(9,13,8.6,20,Q5,.2)]),
  ...nomb('piernas',c.piernas),
  ...nomb('tunica',[['p',[10,20.4,23.6,20.4,25.6,33.4+sw,20.6,34,17,33,13,34,8.2,33.2-sw],TU2,{m:'tela',g:'falda',s:1}],['p',[10.4,20.4,18,20.4,17.6,33.6,13,34,8.2,33.2-sw],TU,{m:'tela',g:'falda2',s:1}],
   ...[[9.4,33],[12.4,33.8],[15.6,33.4],[19.6,33.8],[23.4,33.6]].map(([x,y],i)=>['p',[x-.9,y-.4,x+.9,y-.4,x+.2,y+1.4+(i%2)*.6],i%2?TU2:TU,{g:'jiron'+i}]),pxl(12.4,22,11.6,33,TU,.9),pxl(20.6,22,22,33,TU2,.12)]),
  ...nomb('brazoAtras',c.brazoAtras),
  ...nomb('cayado',[['l',28.6,35.4,30.6,2.6,1.3,Q3,{m:'cuero',g:'vara',s:.3}],['p',[30,3.2,29.4,.2,31.4,-2.6,34.4,-2.4,35.4,.4,34.2,2.8,33.6,.6,32.2,-.6,31,1,31.2,3.4],Q1,{m:'cuero',g:'gancho',s:.4}],
   ['e',34,3.8,1.3,1.3,QVE2,{g:'nodo'}],['e',34,3.8,.8,.8,QVE,_P2],['e',30.2,14,.9,1.2,Q2,{g:'nudo1'}],['e',29.6,22,.9,1.2,Q2,{g:'nudo2'}],pxl(29.6,34,31.2,3.6,QL,.8),pxl(29.8,-.6,31.4,-2,QL,.9)]),
  ...nomb('manoAtras',c.manoAtras),
  ...nomb('cuerpo',[...c.torso,['p',[10.2,11.4,16.6,10.6,20.6,12,22.6,15.6,20.8,20.4,15,21,10.6,19.6,9.8,15.2],Q3,{m:'cuero',g:'pecho',s:.8}],
   ['p',[11.4,12.4,15.6,11.6,18.6,12.8,19.6,15.6,17.4,18.4,12.4,18.6,11,15.4],Q1,{m:'cuero',g:'pecho2'}],...luzV(15.4,15.2,1.2),
   pxl(11.6,12.4,15.4,11.6,QL,.9),pxl(12.6,18.4,17.4,18.2,Q5,.2),pxl(19,13.4,21.6,16,Q5,.2),['r',10.4,20,13,1.4,TU2,{m:'tela',g:'cordon',rr:.4}]]),
  ...nomb('brazoDelante',[...c.brazoDelante,['p',[7.4,21.4,12.6,21,13,23.8,7,24.2],TU,{m:'tela',g:'manga',s:.4}],['l',8.4,24,5.6,31+f,.8,QMEM,{g:'memb1'}],['l',11.6,24,11.2,32-f,.8,QMEM2,{g:'memb2'}],pxl(7.8,21.6,12.4,21.2,'#7a7a70',.9)]),
  ...nomb('cabeza',[...c.cabeza,['p',[16.6,8.4,20.8,8.2,20.6,10.2,19.2,11.4,17,11.2],Q4,{m:'cuero',g:'boca'}],pxl(17.4,9.8,20.2,9.4,'#1a0a20',.1)]),
  ...nomb('capucha',[['p',[12.6,13,12.8,4.4,15,1,19.4,.4,21.6,3.4,22.2,9.4,21,10.6,20.8,5.6,16.6,5.4,15.4,13.2],Q3,{m:'cuero',g:'capu',s:1.2}],
   ['p',[16.6,1.4,17.4,-3.4,19,1],Q2,{g:'cuerno'}],['p',[16.4,5.4,21,5.6,21,8,16.6,8.2],Q4,{m:'cuero',g:'mascara'}],
   ...ojosQ([[17.6,6.7],[20.1,6.7],[18.9,4.2]],.6),pxl(13.4,4.6,15.2,1.6,QL,.9),pxl(13.2,6,13,12.4,QL,.8),pxl(17,-2.6,17.6,.8,'#e0c8ff',.9),pxl(21.4,4,21.8,9,Q5,.15)])],ESC_PASTOR,5)};

/* ---------- Velo ---------- */
/* crío: soldado de la expedición de Venn con casco de visor escarchado, depósito de frío en el cinto y el fusil de escarcha */
const PER_CRIO=f=>alto2([...SOLDADO2(f,{c1:'#76889a',c2:VAR2,c3:VAR3,oro:VARO,visor:VFR,cerrado:1,
  espalda:[...botella2(6.4,11.6,3.4,9,'#5a7a98','#9fd8ff','frio'),['l',8,11.4,13.6,9.6,.8,'#2a3038',{g:'tubo'}]],
  arma:[['p',[24.2,20.6,27.8,20,27.8,22.4,25,23.8],VAR3,{m:'metal',g:'culata',s:.3}],['r',27.4,19.6,7.4,2.6,VAR1,{m:'metal',g:'caja',rr:.5,s:.3}],
   ['r',34.6,19.4,2.2,3,'#5a7a98',{m:'metal',g:'boca',rr:.6}],['e',31,21,1.4,1.4,'#5a7a98',{g:'carga'}],['e',31,21,.7,.7,VFR,_P2],['p',[28.5,22.4,30.7,22.4,30.1,25.8,27.9,25.8],K_CACHA,{g:'pis2',s:.3}],
   ['p',[36.8,19.8,39.4,20.9,36.8,22],VFR,{glow:1}],pxl(27.6,19.9,34.6,19.9,'#9aa4b0',1),pxr(37.6,18.8,.4,.4,'#ffffff',1),pxr(39,22.4,.4,.4,VFR,1)]}),
 ...nomb('cinto',[['r',13.6,21.4,3.2,3.4,'#5a7a98',{m:'metal',g:'dep',rr:.5}],['r',14.2,22.2,2,1.6,VFR,{glow:1}]])]);

/* científico de la expedición: gabardina clara de laboratorio, gorra de la Armada, gafas redondas, mochila de instrumentos
   con antena y la luz roja, y el escáner en la mano */
const PER_CIENTIFICO=f=>{const BA='#a8b0ba',BA2='#7a828e',PI='#e0b49a',sw=f?.5:-.2;
 const c=CUERPO2(f,{pant:VAR3,torso:{c:BA},bd:{c:BA,m:'tela',mano:PI},ba:{c:BA2,m:'tela',mano:PI},piel:PI});
 return alto2([...nomb('espalda',[['r',5.6,11.4,5,10,VAR2,{m:'metal',g:'mochila',rr:.6,s:.6}],['l',7,11.4,5.4,1.4,.6,'#8a929e',{g:'antena'}],['e',5.3,1,.8,.8,'#ff5a4a',{glow:1}],
   pxl(6,12.6,10.2,12.6,VAR1,.9),['r',6.6,14.2,2.6,1.6,'#1a2a34',{g:'pant',rr:.2}],['r',6.9,14.5,2,.6,VFR,{glow:1,n:1}],pxr(7,18,.6,.6,'#ffd34d',1),pxr(8.4,18,.6,.6,'#7dff9a',1)]),
  ...nomb('piernas',c.piernas),...nomb('brazoAtras',c.brazoAtras),
  ...nomb('arma',[['r',27.6,19.4,5,4,VAR2,{m:'metal',g:'escaner',rr:.6,s:.3}],['r',28.4,20,3.4,2,'#1a2a34',{g:'pantalla',rr:.3}],['r',28.7,20.4,2.8,.5,VFR,{glow:1,n:1}],['r',28.7,21.2,1.6,.4,VFR,{glow:1,n:1}],
   ['l',32.6,20.2,35,18.6,.6,'#8a929e',{g:'sonda'}],['e',35.2,18.4,.6,.6,VFR,_P2],pxl(27.8,19.6,32.4,19.6,VAR1,1)]),
  ...nomb('manoAtras',c.manoAtras),
  ...nomb('cuerpo',[...c.torso,['p',[9.8,21,23.6,21,24.6,29.4+sw,18.6,29.8,17.4,22.6,16.2,29.8,9.2,29.4-sw],BA,{m:'tela',g:'faldon',s:1}],
   ['p',[15.6,11.6,18.4,11.6,17,15.6],VAR3,{g:'escote'}],['p',[13.8,11.6,15.8,11.6,16.6,17,15,18.6],BA2,{m:'tela',g:'sol1',s:.6}],['p',[18.2,11.6,20,11.6,19.4,18.6,17.8,17],BA2,{m:'tela',g:'sol2',s:.6}],
   ['r',19.8,14.4,2.6,2.6,BA2,{m:'tela',g:'bolsillo',rr:.3}],pxr(20.2,13.8,.4,1.6,'#3a5a8a',.5),pxr(21,13.8,.4,1.6,'#c8324e',.5),...CINT2(10,13.4,20.4),
   pxl(12,13,11.6,20,BA,.95),pxl(22.6,14,23,20,BA,.1),pxl(17.4,22.6,17.4,29.4,BA2,.1),pxl(10,23,9.6,29,BA,.9),pxr(12.6,16,1.6,.8,VARO,.8)]),
  ...nomb('brazoDelante',[...c.brazoDelante,['r',7.8,22.4,4.4,1.5,BA2,{m:'tela',g:'puno',rr:.4,s:.3}]]),
  ...nomb('cabeza',[...c.cabeza,...ojos2('#5a5a60',.2),pxr(18.6,9.4,1,.3,'#8a5a4a',.4)]),
  ...nomb('gafas',[pxl(16.7,5.9,18.7,5.9,'#3a3a42',.1),pxl(16.7,7.9,18.7,7.9,'#3a3a42',.1),pxl(16.7,5.9,16.7,7.9,'#3a3a42',.1),pxl(18.7,5.9,18.7,7.9,'#3a3a42',.1),
   pxl(19.4,5.9,20.7,5.9,'#3a3a42',.1),pxl(19.4,7.9,20.7,7.9,'#3a3a42',.1),pxl(19.4,5.9,19.4,7.9,'#3a3a42',.1),pxl(18.7,6.6,19.4,6.6,'#3a3a42',.1),pxl(14.6,6.4,16.7,6.6,'#3a3a42',.2),pxr(18.2,6.3,.33,.33,'#e8f4ff',1)]),
  ...nomb('gorra',[['p',[13.8,4,21.2,4,20.9,1.4,17.6,.2,14.3,1.2],VAR3,{m:'tela',g:'gorra',s:1}],['p',[16.3,4.3,23.4,4.4,22.6,5.6,16.3,5.4],K_NEG,{g:'vis',s:.8}],pxl(13.8,3.4,21.3,3.4,VAR2,.9),pxl(14.6,1.4,17.5,.5,VAR1,1),
   ['e',18.4,2,.8,.7,VARO,{g:'emb'}]])])};

/* el capitán Venn: el capitán de la Armada de gris, con galones dorados, pelo cano y el monóculo de cristal del Velo.
   arma: la de la mano (pistola; 'nada' en la película donde toma notas) */
const VENN_MAP={[K_ABR]:VAR1,[K_ABR2]:VAR2,[K_PANT]:'#22262c',[K_GORRA]:VAR3,[K_CINTA]:'#1a1e24',[K_PELO]:'#8a8a90',[K_ORO]:VARO,[K_CAM]:'#c8d0da',[K_PIEL]:'#e0b49a'};
const monoculo2=[['e',17.85,7,1.3,1.35,VARO,{g:'mono',t:.8}],['e',17.85,7,.95,1,V3,{g:'monoV',t:.6}],pxr(17.34,6.34,1,1.33,K_NEG,0),['r',17.6,6.6,.6,.6,VN,{glow:1,n:1}],
 pxl(16.8,8.2,15.4,12.6,VARO,.85),pxl(15.4,12.6,14.6,15,VARO,.85)];
const PER_VENN=(f,arma='pistola')=>alto2([...sinPieza(RE(CAPT2(f,{arma,pistola:{luz:VFR}}),VENN_MAP),'barba'),...nomb('monoculo',monoculo2)]);

/* Venn en su armadura de cristal: el uniforme bajo una coraza de placas de cristal del Velo, una hombrera de esquirlas,
   el monóculo y una espada-esquirla enorme con el núcleo encendido */
const ESC_VENNA=1.45;
const PER_VENNARMADURA=f=>{let P=RE(CAPT2(f,{arma:'nada'}),VENN_MAP);P=sinPieza(P,'hombreras','sable','barba');
 P=meteAntes(P,'manoAtras',nomb('espada',[['p',[29,21.6,31.4,20.4,38.8,2.2,39.6,-3.4,36.6,1.4],V5,{m:'metal',g:'hoja',s:.4}],['p',[30.2,21,31.4,20.4,38.8,2.2,39.6,-3.4],V3,{g:'hoja2'}],
  ['p',[27.4,20.4,29.6,18.6,33,22.4,31,23.6],V4,{m:'metal',g:'guarda'}],...nucleoV(30.2,21.2,.9),pxl(31.6,19.4,38.6,2.8,VB,1),pxl(36.4,3,38.8,-2.6,VB,.9)]));
 P=meteAntes(P,'brazoDelante',nomb('coraza',[['p',[11.6,11.8,22.4,11.8,23.4,15.4,22,20.4,17,21.4,12,20.4,10.8,15.4],V1,{m:'metal',g:'peto',s:.8}],['p',[17,11.8,22.4,11.8,23.4,15.4,22,20.4,17,21.4],V4,{m:'metal',g:'peto2'}],
  ['p',[14.4,13.2,17,12.4,17,19.6,14.6,18.6],V3,{g:'faceta'}],...nucleoV(17,15.6,1.1),pxl(11.8,12,16.8,12,VB,1),pxl(11,15.4,12.2,20.2,VB,.85),pxl(17,12,17,21,V4,.15),
  ['p',[18.6,20.4,22.4,19.8,23.6,25.2,19.8,26.4],V4,{m:'metal',g:'escarcela'}],['p',[11.2,20.2,15.6,20.6,14.8,26.2,10.6,25.2],V1,{m:'metal',g:'escarcela2'}],pxl(11.4,20.6,10.8,25,VB,.9)]));
 return grande2([...P,...nomb('hombrera',[['p',[7.8,13.2,9.2,11.6,11.8,11.2,13.4,12,13.2,13.6,11.4,14.6,8.4,14.8],V1,{m:'metal',g:'homC',s:.7}],
   ['p',[9.2,11.6,11.8,11.2,11.4,12.8,9.4,13.2],V3,{g:'faceta'}],['p',[10.2,11.4,11,9.8,11.8,11.2],V5,{g:'esq1'}],
   pxl(8,13.2,9.2,11.8,VB,1),pxl(9.4,11.6,11.6,11.2,VB,.9),pxl(8.6,14.6,13,13.4,V4,.2),pxr(10.6,10.6,.4,.4,VB,1)]),...nomb('monoculo',monoculo2),
  ...nomb('cristales',[['p',[14.2,3.4,14.8,1,15.8,3.2],V3,{g:'cr1'}],['p',[15.6,3,16.6,-.4,17.4,3],V5,{g:'cr2'}],pxl(15.8,2.8,16.4,.2,VB,.9)])],ESC_VENNA,5)};



/* la operadora de radio de la colonia (película C1): colona con mono de faena, el pelo recogido en un moño y los auriculares (habla por el micro de la mesa) */
const PER_OPERADORA=f=>{const MO='#b8b0a0',MO2='#5a5a4a',PEL='#4a3020',PI='#d8a888';
 const c=CUERPO2(f,{fem:1,pant:'#3a3a40',torso:{c:MO},bd:{c:MO,m:'tela',mano:PI},ba:{c:MO,m:'tela',mano:PI},piel:PI});
 return alto2([...nomb('pelo',[['e',13.4,5.6,1.8,1.6,PEL,{m:'cuero',g:'mono',s:.5}],['p',[13.6,3.8,16,3.4,15.8,6.8,15.2,9.6,13.8,9],PEL,{m:'cuero',g:'melena'}]]),
  ...nomb('piernas',c.piernas),...nomb('brazoAtras',c.brazoAtras),...nomb('manoAtras',c.manoAtras),
  ...nomb('cuerpo',[...c.torso,['p',[12,11.9,14.6,11.9,14.2,21.8,11.2,21.8,12,20.4,11.3,15],MO2,{m:'tela',g:'tir1',s:.6}],['r',18.8,11.9,1.8,9.9,MO2,{m:'tela',g:'tir2',rr:.3}],
   ['r',15.4,15.4,2.8,2.4,MO2,{m:'tela',g:'bolsillo',rr:.3}],pxr(15.8,14.8,.4,1.4,'#3a5a8a',.5),...CINT2(11.4,10.8,20.3),pxl(12.6,13,12.2,20,MO,.95),pxl(21.4,14,21.6,20,MO,.1)]),
  ...nomb('brazoDelante',c.brazoDelante),
  ...nomb('cabeza',[...c.cabeza,...ojos2(PEL,.3),...labios2()]),
  ...nomb('pelo',[['p',[14.6,5.4,15.2,3,18,2.2,20.8,3.4,21.1,5.2,18,4.4],PEL,{m:'cuero',g:'flequillo',s:.6}],pxl(15.6,3.4,18.4,2.6,'#6a4a30',.9)]),
  ...nomb('cascos',[['l',14.8,6.4,17.6,1.8,.7,'#2a2a30',{g:'diadema'}],['e',15,7.6,1.3,1.6,'#3a3a42',{g:'auricular',s:.3}],pxr(14.6,7,.4,.4,'#7a7a88',1)])])};

/* ---------- Arca ---------- */
/* granadero de la Armada de Hask: soldado de gris con el anillo precursor por escudo (una mitad por detrás del brazo
   y otra por delante) y el lanzagranadas con la luz dorada */
const PER_GRANADEROP=f=>{const anillo=(a0,a1)=>anilloK(7.6,18.6,3.6,6,1.1,a0<180?KO2:KO,a0,a1).map(p=>[...p,{g:'anillo'+a0}]);
 const P=SOLDADO2(f,{c1:'#76808c',c2:AA2,c3:AA3,oro:AAO,visor:KL,
  arma:[['p',[24.2,20.4,27.6,19.8,27.6,22.2,25,23.6],AA3,{m:'metal',g:'culata',s:.3}],['r',27.2,19.2,8.4,3,AA1,{m:'metal',g:'tubo',rr:.6,s:.3}],['r',35.2,18.8,2,3.8,AA3,{m:'metal',g:'boca',rr:.5}],
   ['e',31.2,22.6,1.9,1.9,'#45484f',{g:'tambor',s:.3}],...luzK(31.2,22.6,.8),['p',[28.5,22.4,30.7,22.4,30.1,25.8,27.9,25.8],K_CACHA,{g:'pis2',s:.3}],...luzK(37.8,20.7,.8,KL),
   pxl(27.4,19.5,35.2,19.5,'#a8b0bc',.95),pxr(29.2,20,.5,1.4,AAO,.8),pxr(30.4,20,.5,1.4,AAO,.8)]});
 return alto2([...nomb('anilloAtras',anillo(90,270)),...P,...nomb('anilloDelante',[...anillo(270,450),...luzK(7.6,18.6,1.1)])])};

/* cazador del Comprador: capa negra con capucha, la cara en sombra con dos luces doradas por ojos, guantes con
   garras doradas, la red dorada enrollada en la mano de delante y un cuchillo curvo en la de atrás */
const PER_CAZADORC=f=>{const sw=f?.6:-.3;
 const c=CUERPO2(f,{pant:CN1,bota:'#1e1c22',botaA:'#141218',torso:{c:CN3},bd:{c:CN2,m:'tela',mano:CN1},ba:{c:CN2,m:'tela',mano:CN1},piel:'#3a3036'});
 return alto2([...nomb('capa',[['p',[11.6,10.6,22.6,10.6,26.4,30.2+sw,21.4,31.4,17.4,29.6,12.6,31.4,7.4,30.4-sw],CN2,{m:'tela',g:'capa'}],pxl(11,14,8.6,30,CN1,.3),pxl(23.4,14,25.6,30,CN1,.3),pxl(9.6,22,8.4,30,CN3,.75)]),
  ...nomb('piernas',c.piernas),...nomb('brazoAtras',c.brazoAtras),
  ...nomb('arma',[['p',[29.4,22.4,31.4,21.6,35.8,17.2,37.2,13.8,34.8,16.4],'#c8ccd4',{m:'metal',g:'hoja',s:.3}],['l',28.4,23.2,30.6,21.8,1.1,KO,{g:'guarda'}],pxl(31.6,21.2,36.8,14.4,KB,1)]),
  ...nomb('manoAtras',c.manoAtras),
  ...nomb('cuerpo',[...c.torso,['l',12.6,11.8,21.4,20.6,1,CN1,{g:'correa'}],...[0,1,2,3].map(i=>['r',13.6+i*1.8,13+i*1.8,1,1.4,KO2,{g:'cuchillo'+i,rr:.2}]),...CINT2(10.2,13.2,20.4),
   ['r',16.4,20.1,2.2,2.2,KO,{m:'metal',g:'heb',rr:.3}],pxl(12,13,11.6,20,CN3,.95)]),
  ...nomb('brazoDelante',[...c.brazoDelante,['e',10,27.6,3.2,2.8,KO2,{m:'metal',g:'red',s:.5}],['e',10,27.6,1.8,1.5,CN1,{g:'redH'}],pxl(7,26.6,13,28.6,KO,.9),pxl(7.4,28.6,12.6,26.4,KO,.7),pxl(10,24.8,10,30.4,KO,.8),pxl(7,27.6,13,27.6,KO,.6),
   ...[0,1].map(i=>pxl(8.8+i*1.8,25.4,8.6+i*1.8,26.4,KO,1))]),
  ...nomb('cabeza',[['p',[15.4,4.6,20.4,4.4,21,6.4,20.8,10,19.2,11.2,16.6,11,15.2,9.4],'#0a080c',{t:0,g:'sombra'}],...marcaC(18.6,7,2.2)]),
  ...nomb('capucha',[['p',[11.4,13.6,12,9,12.8,5.4,14.4,2.6,17,1.2,19.8,1.4,21.8,3,22.8,5.8,23,9.4,22.2,11.4,21.2,6.4,20.2,4.6,17.6,3.8,15.4,4.6,14.8,7.4,15.6,11.8,17.6,12.6,15.2,13.6],CN2,{m:'tela',g:'capu',s:1.2}],
   ['p',[15,4.8,17.6,3.9,20.2,4.6,21.2,6.4,20.6,5.6,17.6,4.8,15.6,5.6],CN3,{m:'tela',g:'borde'}],
   pxl(12.4,9,14,4,CN3,.9),pxl(14.6,3.2,17,1.8,CN3,.85),pxl(12,12.6,12.4,9.6,CN3,.8),pxl(22.4,6,22.6,9.6,CN1,.2),pxl(15.4,5.2,20.6,4.8,KO2,.55),pxl(15.6,12,17.6,12.6,CN1,.2)])])};

/* Ojo Rojo con piezas precursoras: la chapa de la cara es de obsidiana con vetas de oro y el ojo, una lente dorada */
const PER_OJOREC2=f=>PER_OJOREC(f,{placa:K3,placa2:K1,lente:KL,brillo:KO3,remache:KO,
 extra:[pxl(14.6,7.6,16.4,6.4,KO,.9),pxl(15.2,9.6,16.6,8.2,KO,.8),pxl(14.4,5.8,15.6,4.6,KO,.8)],extraBrazo:[pxl(9.2,18.2,10.8,22.2,KO,.85),pxl(10.6,18,10.2,20,KO,.7)]});

/* Hask con su exoarmadura de bronce oscuro: el almirante (barba blanca y gorra) dentro de un casco abierto con visor cian,
   coraza con el núcleo encendido, guantelete enorme por delante y el cañón de luz en el brazo de atrás */
const ESC_HASKA=1.6;
const PER_HASKARM=f=>{const B1=K4,B2=K3,B3=K2,a=f,b=1-f;
 const c=CUERPO2(f,{fuerte:1,pant:B2,pantA:B3,bota:B1,botaA:B2,torso:{c:B2,m:'metal'},bd:{c:B1,m:'metal',mano:KO2},ba:{c:B2,m:'metal',mano:B3},piel:'#e0b49a'});
 return grande2([...nomb('mochila',[['r',5.4,10.2,5.6,12.4,B3,{m:'metal',g:'moch',rr:.8,s:.6}],['r',6.2,8.6,1.4,3,B2,{g:'tobera1',rr:.3}],['r',8.6,8.6,1.4,3,B2,{g:'tobera2',rr:.3}],pxl(6,11,10.4,11,KO3,.8),...luzK(8.2,16.6,.7,HASKV)]),
  ...nomb('piernas',[...c.piernas,['r',11.4,24.6-a*.6,5.6,2.6,B1,{m:'metal',g:'rod1',rr:.6}],['r',17.8,24.6-b*.6,5,2.4,B2,{m:'metal',g:'rod2',rr:.6}],pxl(11.6,24.8-a*.6,16.8,24.8-a*.6,KO,.8),
   ['r',11.2,28.6-a,5.8,1.2,KO2,{g:'cana1',rr:.2}]]),
  ...nomb('brazoAtras',c.brazoAtras),
  ...nomb('arma',[['r',26.2,18.8,9.4,4.2,B1,{m:'metal',g:'canon',rr:.8,s:.3}],['r',35,19.6,2.2,2.6,B3,{m:'metal',g:'boca',rr:.4}],...luzK(37.6,20.9,1,HASKV),...[0,1,2].map(i=>pxl(29+i*1.6,19.2,29+i*1.6,22.6,KO2,.8)),pxl(26.4,19.1,35,19.1,KO3,.9)]),
  ...nomb('manoAtras',c.manoAtras),
  ...nomb('cuerpo',[...c.torso,['p',[10,11.2,23.4,11.2,24.6,15.6,23.4,21,19.6,22.2,10.8,21,9.4,15.6],B1,{m:'metal',g:'coraza',s:.9}],['p',[19.6,11.2,23.4,11.2,24.6,15.6,23.4,21,19.6,22.2],B2,{m:'metal',g:'coraza2'}],
   ['e',19.4,15.8,2.4,2.4,KO2,{g:'aro',t:.6}],...luzK(19.4,15.8,1.6,HASKV),['r',10,21.6,14,1.8,KO2,{m:'metal',g:'cint',rr:.3}],
   pxl(10.2,11.6,19,11.6,KO,.9),pxl(9.8,15.6,10.8,20.6,KO3,.8),pxl(19.6,11.4,19.6,13.2,KO3,.5),pxl(19.6,18.4,19.6,22,KO3,.5),pxl(12,19.4,16.4,20.4,KO3,.6)]),
  ...nomb('hombrera',[['p',[6.6,11.8,11.4,10.6,13.6,12,13,14.6,7.2,15],B1,{m:'metal',g:'hom',s:.8}],pxl(7,12,11.4,10.8,KO,.95),pxl(7.4,14.6,12.8,14.2,KO2,.4)]),
  ...nomb('brazoDelante',[...c.brazoDelante,['p',[7,18.8,13.4,18.4,13.6,24,7.2,24.4],B1,{m:'metal',g:'guante',s:.6}],['p',[7.2,24,13.4,23.8,13,27.4,7.6,27.6],KO2,{m:'metal',g:'puno'}],
   pxl(7.4,19.2,7.6,24,KO,.9),...[0,1,2].map(i=>pxl(8.8+i*1.4,24.4,8.8+i*1.4,27.2,'#5a4418',.15))]),
  ...nomb('casco',[['p',[13.4,11,13.4,3.4,15.6,1.4,19.6,1.2,22.4,2.8,22.8,6,22.4,11,20.6,11.6,21,5.4,15.6,5.2,15.4,11.4],B1,{m:'metal',g:'casco',s:1}],pxl(13.8,3.6,15.8,1.8,KO,.9),pxl(13.6,5,13.6,10.4,KO3,.8)]),
  ...nomb('cara',[['p',[15.6,5.4,20.8,5.4,20.8,8.4,20.2,10.2,18.8,11.1,16.9,10.9,15.6,9.7],'#e0b49a',{g:'cara'}],...ojos2('#e6e0d0',.9),pxr(18.67,7.34,.33,1,'#e0b49a',.2),
   ...barba2('#e6e0d0',.4),['r',15.8,5.4,5,.5,HASKV,{glow:1,n:1}],['r',15.6,5.4,.5,3.4,HASKV,{glow:1,n:1}],pxr(20.2,6,.4,.4,'#e8fbff',1),pxr(16.4,9.4,.4,.4,HASKV,.9)]),
  ...nomb('gorra',[['p',[14.2,1.6,20.6,1.6,20.4,-.6,17.4,-1.4,14.6,-.6],'#1a2a5a',{m:'tela',g:'gorra',s:.8}],['r',14,1,6.8,1,'#0e1a3a',{g:'cinta',rr:.2}],['p',[16.6,1.6,22.4,1.6,21.8,2.6,16.6,2.4],K_NEG,{g:'vis'}],
   pxl(14,1.1,20.8,1.1,KO,.8),['e',17.6,-.2,.7,.6,KO,{g:'emb'}]])],ESC_HASKA,4)};


/* el Heraldo: constructo precursor. Monolito de obsidiana con grabados de oro sobre dos patas finas, cabeza de esfera
   con el núcleo encendido mirando al frente y un halo, y cuatro anillos que flotan a su alrededor, unidos por hilos de luz */
const PER_HERALDO=f=>{const fl=f?.6:-.4,an=(cx,cy,r,c)=>[...anilloK(cx,cy,r,r,1.3,c,0,360),['e',cx,cy,r-1.1,r-1.1,K2,{g:'ani'+cx+cy,t:.15}],...luzK(cx,cy,1.1),
  ...[0,1,2,3].map(i=>{const a=i*Math.PI/2+.4;return pxr(cx+Math.cos(a)*(r+.6)-.25,cy+Math.sin(a)*(r+.6)-.25,.5,.5,KB,.9)}),pxl(cx-r*.7,cy-r*.5,cx-r*.2,cy-r*.9,KB,1)];
 const anillos=[[-1,14,22],[1,14,22],[-1,27,36],[1,27,36]].flatMap(([s,y,ey],i)=>{const x=24+s*8,ex=24+s*(i%2?19:18)+(s>0?1:0),eyy=ey-8+(i>1?2:0)+(i%2?fl:-fl);
  return[['l',x,y+6,ex,eyy,.5,KL,{glow:1,n:1}],...an(ex,eyy,i>1?3.6:4.2,i%2?KO2:KO)]});
 return[['e',24,58,14,2.2,'#0a0806',{t:0,g:'sombra'}],
  ['p',[27.6,44,30.4,44,32.6-f,57,30.2-f,57.4],K2,{m:'metal',g:'pataB'}],['p',[17.6,44,20.6,44,18.6+f,57.4,16+f,57],K3,{m:'metal',g:'pataD'}],
  ['e',29.2,50.6-f*.5,1.2,1.2,KO2,{g:'rodB'}],['e',19,50.6+f*.5-.6,1.3,1.3,KO,{g:'rodD'}],['r',29.4-f,56.6,4.4,1.4,K3,{g:'pieB',rr:.3}],['r',14.6+f,56.6,4.6,1.4,K4,{g:'pieD',rr:.3}],
  ['p',[15.4,17,28.4,17,27,46,17.6,46],K1,{m:'metal',g:'cuerpo',s:1}],['p',[28.4,17,33,18.4,30.4,45,27,46],K2,{m:'metal',g:'lado'}],
  ['p',[14,17.6,19.6,15.6,22.6,17.6,19.4,21.4,14.6,21],K3,{m:'metal',g:'hom1',s:.6}],['p',[26.4,17.4,30.6,16,33.6,18.2,30.6,20.4],K2,{m:'metal',g:'hom2'}],
  ['r',17.4,27.6,10,1.5,KO,{m:'metal',g:'banda',rr:.2}],['p',[27.4,27.8,31.6,27.4,31.4,28.8,27.2,29.2],KO2,{g:'banda2'}],
  ...glifoK(20.4,32,4,7),['r',18.4,20.4,8,4.6,K3,{g:'placa',rr:.4}],...luzK(22.4,22.7,1.2),
  pxl(15.6,17.4,17.6,45.6,KO3,.9),pxl(28.4,17.4,27,45.6,K3,.5),pxl(19,24.6,26,24.6,KO2,.8),pxl(18.6,40.4,26.8,40.4,KO2,.8),pxl(19.4,43,26,43,KO3,.6),
  ...[0,1,2].map(i=>pxr(28.8+i*.4,31+i*4,.5,2.2,KO2,.7)),
  ['r',22,14.8,4,2.6,K3,{g:'cuello',rr:.3}],
  ...anilloK(24,9.6,8.6,8.6,.7,KO2,150,390),['e',24,9.6,6.8,6.8,K3,{m:'metal',g:'cabeza',s:.8}],['e',22.6,8.2,4.4,4.4,K4,{g:'cabeza2'}],
  ['e',25.6,9.8,3.4,3.4,KO2,{g:'iris',t:.5}],...luzK(25.6,9.8,2.4),pxl(19.6,6,21.6,4,KB,.9),...anilloK(24,9.6,8.6,8.6,.7,KO,30,150),
  ...anillos]};
/* el Guardián ante la puerta: coloso de obsidiana con máscara de oro (rendijas con un brillo tenue), capuchón, hombros de
   placas en ángulo, las tres gemas del pecho con el color de cada fragmento, antebrazos de oro y piernas de columna */
const PER_GUARDIANP=f=>{const g=f?.8:0;
 return[...nomb('sombra',[['e',32,60,25,2.4,'#0a0806',{t:0,g:'sombra'}]]),
  ...nomb('piernas',[['p',[38,44,50,44,50.4,58.4,37.6,58.4],K2,{g:'piernaB'}],['r',36.6,57,15.4,2.4,K3,{g:'pieB',rr:.4}],
  ['p',[14,44,27,44,27.4,58.4,13.6,58.4],K3,{g:'piernaD'}],['r',12.4,57,16.4,2.4,K4,{g:'pieD',rr:.4}],
  ['r',14.6,49,12.4,2,KO2,{m:'metal',g:'rodD',rr:.4}],['r',38.4,49,11.2,1.8,KO2,{g:'rodB',rr:.4}],pxl(14.4,44.4,14,58,K4,.95),pxl(14.8,49.2,26.6,49.2,KL,.9)]),
  ...nomb('cuerpo',[['p',[52,19.4,59.6,21.4,57.6,42-g,50.4,40-g],K2,{g:'brazoB'}],['p',[50.6,38.4-g,58,40.4-g,57.4,47-g,50.8,45.4-g],KO2,{m:'metal',g:'manoB'}],
  ['p',[12,18,40,18,38.4,46,16,46],K1,{g:'cuerpo',s:1}],['p',[40,18,52.4,19.6,48.6,45,38.4,46],K2,{g:'lado'}],
  ['p',[16,38.4,38.8,38.4,38.6,40.4,16.2,40.4],KO,{m:'metal',g:'banda'}],['p',[38.8,38.4,49.4,38.2,49.2,40,38.6,40.4],KO2,{g:'banda2'}],
  ]),...nomb('gemas',[...[[COL_FRAG.zumbido,19.6],[COL_FRAG.reflejo,27.2],[COL_FRAG.eco,34.6]].flatMap(([c,x],i)=>[['p',[x-3.2,27.2,x+3.2,27.2,x+3.6,30.6,x,33.4,x-3.6,30.6],K3,{m:'metal',g:'engaste'+i}],
   ['e',x,30,2.2,2.2,c,{glow:1}],['e',x-.6,29.4,.8,.8,'#ffffff',{glow:1}],pxl(x-3,27.4,x+3,27.4,KO2,.9)])]),...nomb('cuerpo',[
  ['p',[20.4,18,38.6,18,37.4,20.6,31.6,22,21.4,20.6],KO2,{m:'metal',g:'gorjal'}],pxl(20.8,18.3,38.2,18.3,KL,.9),pxl(26,20.4,31.6,21.6,'#8a6a20',.2),
  pxl(15.2,22,14.6,36,K4,.9),pxl(17.6,24,17.2,34,K4,.6),pxl(38.2,22,37.8,36,K2,.3),pxl(40.6,20.4,48.6,21.6,K4,.6),pxl(12.4,18.4,16.2,45.6,KO3,.9),pxl(40,18.4,38.6,45.6,K4,.5),pxl(17,44,38,44,KO2,.6),pxl(42,24,46,23.6,K3,.4),pxl(41.6,32,46.6,31.4,K3,.4),
  ['p',[2.4,21.4,11.6,18.6,14.8,22,13.6,41.4-g,6,43.6-g],K3,{g:'brazoD',s:1}],['p',[3,40.6-g,13.6,38.6-g,14.4,46-g,11.6,49-g,5,48.4-g,2.2,45-g],KO,{m:'metal',g:'manoD',s:.6}],
  pxl(3,22,4.6,40,K4,.95),pxl(3.6,41,13.2,39,KL,.9),...[0,1,2].map(i=>pxl(6+i*2.4,44-g,6.4+i*2.4,48-g,KO2,.2)),
  ['p',[6,19.2,14.6,15.4,24,17.6,16,22.6,7.8,23.4],K4,{g:'homD',s:.8}],['p',[40.6,17.6,49,16.4,54.4,19.6,47.6,22.4],K3,{g:'homB'}],pxl(6.4,19.4,14.6,15.8,KO3,.9),
  ]),...nomb('cabeza',T([['p',[20.6,13.4,20.4,4,23.8,.2,32,-1,40.6,.2,44,4.4,43.6,13.4,39.4,18,25,18],K2,{g:'capucha',s:.8}],
  ['p',[22.2,1.2,40.4,1.2,42.6,11.8,31.6,18.6,20.6,11.8],KO,{m:'metal',g:'mascara',s:.8}],['p',[33,1.2,40.4,1.2,42.6,11.8,31.6,18.6,32.4,9],KO2,{m:'metal',g:'mascara2'}],
  ['r',24.8,6.8,5.2,1.5,K2,{g:'rendija1',rr:.3}],['r',34.2,6.8,4.6,1.5,K2,{g:'rendija2',rr:.3}],['r',25.4,7.3,3.6,.5,KL,{glow:1,n:1}],['r',34.8,7.3,3.2,.5,KL,{glow:1,n:1}],
  pxl(22.6,1.4,32.4,1.4,KB,1),pxl(22.2,1.6,20.8,11.4,KB,.85),pxl(32.4,3,32.2,15.2,'#8a6a20',.3),pxl(27,13.2,31.6,16.6,'#8a6a20',.3),pxl(20.8,5,21.2,12.4,K4,.9),
  pxl(31.4,9.6,31.6,12.6,'#8a6a20',.3),pxl(24.6,10.8,27.6,10.8,'#fff4d0',.7)],0,1.4))]};
/* las tres gemas del pecho (x de cada una, a la altura y 30): las películas las pintan aparte para apagarlas */
const GEMAS_GUARD2=[19.6,27.2,34.6];
const COPIA_MAP={[K1]:'#2a6a88',[K2]:'#1e4e66',[K3]:'#4a98c0',[K4]:'#6ab0d0',[KO]:'#bfefff',[KO2]:'#7ddcf7',[KO3]:'#9fe6ff',[KL]:'#e8fbff',[KB]:'#ffffff'};
/* la copia de cristal: el coloso en pequeño (algo más alto que una persona) y de cristal azul, con destellos y el hielo dentro */
const ESC_COPIA=.62;
const PER_COPIAG=f=>{const P=RE(SCN(PER_GUARDIANP(f),ESC_COPIA),COPIA_MAP),k=ESC_COPIA;
 return conEsc([...P,...[[16,22],[29,14],[24,40],[36,30],[12,34],[33,47]].map(([x,y],i)=>pxr(x*k,y*k,.5,.5,'#ffffff',1)),
  ...[[20,26,26,34],[30,24,34,30],[14,30,18,40]].map(([a,b,c,d])=>pxl(a*k,b*k,c*k,d*k,'#e8fbff',.95))],P,1)};

/* registra el sprite k con el dibujo nuevo (NUEVO2[k]: [ancho, alto, dibujo, sobriedad, un solo fotograma]) */
function regN(k){const[w,h,fn,sob,uno]=NUEVO2[k],F=sob?f=>SOB(fn(f),sob):fn;if(uno)reg1(k,w,h,F(0));else reg(k,w,h,F)}
/* el dibujo nuevo de k reducido para los iconos del mapa: cabe en w×h, centrado y con los pies abajo */
function iconoN(k,w,h,sob=.78){const[W,H,fn]=NUEVO2[k],q=Math.min(w/W,h/H);return raster(w,h,SOB(T(SC(fn(0),q),(w-W*q)/2,h-H*q),sob))}

/* ---------- [ancho, alto, dibujo, sobriedad] de cada uno, por la clave de su sprite ---------- */
const NUEVO2={
 arponero:[46,CH2,PER_ARPONERO,.78],despiezador:[CW2+2,CH2,PER_DESPIEZADOR,.78],gasero:[42,CH2,PER_GASERO,.78],cantorAl:[36,CH2,PER_CANTOR,.78],
 tobias:[...tam2(40,CH2+9,ESC_TOBIAS),PER_TOBIAS,.78],ambar:[...tam2(38,CH2+9,ESC_AMBAR),PER_AMBAR,.78],contramaestre:[...tam2(CW2,CH2+2,ESC_CONTRA),PER_CONTRA,.78],
 ojorec:[CW2*ESC_OJO,CH2*ESC_OJO,PER_OJOREC,.78],brasa:[...tam2(46,CH2+4,ESC_BRASA),PER_BRASA,.78],
 colono:[CW2,CH2,PER_COLONO,.78],comandante:[42,CH2,PER_COMANDANTE,.78],pastor:[...tam2(CW2,CH2+5,ESC_PASTOR),PER_PASTOR,.78],
 crio:[42,CH2,PER_CRIO,.78],cientifico:[CW2,CH2,PER_CIENTIFICO,.78],venn:[CW2,CH2,PER_VENN,.78],vennarmadura:[...tam2(42,CH2+5,ESC_VENNA),PER_VENNARMADURA,.78],
 granaderoP:[40,CH2,PER_GRANADEROP,.78],cazadorC:[40,CH2,PER_CAZADORC,.78],ojorec2:[CW2*ESC_OJO,CH2*ESC_OJO,PER_OJOREC2,.78],haskarm:[...tam2(40,CH2+4,ESC_HASKA),PER_HASKARM,.78],
 heraldo:[50,60,PER_HERALDO,.78],guardianP:[84,81,f=>SCN(PER_GUARDIANP(f),1.3),0],copiaG:[Math.ceil(64*ESC_COPIA),Math.ceil(62*ESC_COPIA),PER_COPIAG,.78]};
