/* La Sombra del Leviatán: arte de los tripulantes (dibujo en tres cuartos, con piezas nombradas).
   Usa lo de capitanes-arte.js: pxl, pxr (detalle fino), nomb (nombre de pieza), bota2 y los colores K_*.
   - Cinco plantillas: artillera, mecánico, médica, abordador y tirador. Usan los colores clave de siempre, así que el
     recoloreado de cada tripulante (TRIPS[id].map) vale tal cual.
   - TRIP2X guarda lo propio de cada uno: opciones de su plantilla, piezas que no lleva y sus rasgos.
   Las cinemáticas siguen con el dibujo anterior (artTrip, en registro.js) hasta que se repasen una a una. */

/* ---------- cuerpo común ---------- */
/* s: {pant, pantA (pierna de atrás, si es distinta), bota, botaA, fem, fuerte,
       torso:{c,m}, bd:{c,m,mano,manoM} brazo de delante, ba:{c,m,mano} brazo de atrás, piel}
   Devuelve las partes por separado para que cada plantilla las monte con lo suyo entre medias. */
function CUERPO2(f,s){const a=f,b=1-f,F=s.fem,G=s.fuerte,pa=s.pantA||s.pant,bd=s.bd,ba=s.ba;
 const piernas=[
  ['r',F?11.6:11,21,F?10.4:11.8,2.2,s.pant,{g:'cad',rr:.4}],
  ['p',[17.7,22.4,22.3,22.4,22.5,30.2-b,18,30.2-b],pa,{m:s.pantAM||'tela',g:'pl'}],...bota2(18,b,s.botaA||K_BOTA2,K_VUELTA2,'bl',.6),
  ['p',[11.2,22.4,16.7,22.4,16.5,30.2-a,11.6,30.2-a],s.pant,{m:'tela',g:'pc'}],...bota2(11.6,a,s.bota||K_BOTA,K_VUELTA,'bc',.75),
  pxl(13.8,23,13.6,29-a,s.pant,.05),pxl(12.2,23.5,12.2,28-a,s.pant,.95),pxl(14.6,26.6-a,16.2,26.8-a,s.pant,.05),pxl(20,23,20.2,29-b,pa,.05)];
 const brazoAtras=[
  ['p',G?[20.6,12,24.6,12.8,26,18,21.8,19]:F?[20.2,12.8,22.9,13.3,24.4,18,21.6,18.8]:[20.6,12.4,23.8,13,25.2,18,21.8,18.8],ba.c,{m:ba.m,g:'ba'}],
  ['p',G?[21.8,17.2,26,16.8,29.6,20.2,27.2,23.6]:F?[21.6,17.5,24.5,17.1,29.2,20.6,27.4,23]:[21.8,17.4,25.2,17,29.2,20.4,27.2,23.2],ba.c,{m:ba.m,g:'ba'}],
  pxl(G?22.4:22.2,14,G?24:23.6,17.6,ba.c,.1),pxl(24,18.4,27,21.6,ba.c,.95)];
 const manoAtras=[['p',[27.7,22.2,30.4,22.4,30.2,24.5,27.9,24.7],ba.mano,{g:'mano2'}],
  pxl(28.67,23,28.67,24.4,ba.mano,.2),pxl(29.5,23,29.5,24.4,ba.mano,.2),pxl(27.9,22.5,30.2,22.6,ba.mano,1)];
 const torso=[['p',G?[10.4,11.4,22.8,11.4,24,15.6,23.6,21.8,10,21.8,9.8,15.6]:F?[12,11.9,21.4,11.9,22.3,15,21.5,20.4,22.3,21.8,11.2,21.8,12,20.4,11.3,15]:[11.2,11.6,22.2,11.6,23.4,15.6,23.4,21.8,10.2,21.8,10.4,15.6],s.torso.c,{m:s.torso.m||'tela',g:'tor',s:1}]];
 const bdP=G?[['p',[7.8,12.2,12.6,12,13,18,7.8,18.4],bd.c,{m:bd.m,g:'bd',s:1}],['p',[8,17.4,12.8,17.2,12.6,23.4,8.4,23.6],bd.c,{m:bd.m,g:'bd',s:1}]]
  :T([['p',[8.2,12.6,11.7,12.4,12,17.8,8,18.2],bd.c,{m:bd.m,g:'bd',s:1}],['p',[8,17.4,12,17.2,11.8,23.2,8.2,23.4],bd.c,{m:bd.m,g:'bd',s:1}]],F?1.6:1,F?.3:0);
 const mx=G?.4:F?1.6:1,my=F?.3:0;
 const brazoDelante=[...bdP,
  ['p',[8.6+mx,23.6+my,11.2+mx,23.6+my,11.3+mx,26.2+my,8.7+mx,26.3+my],bd.mano,{m:bd.manoM,g:'mano1'}],
  pxl(9.5+mx,24.4+my,9.5+mx,26+my,bd.mano,.2),pxl(10.34+mx,24.4+my,10.34+mx,26+my,bd.mano,.2),
  pxl(9+mx,13.4+my,8.7+mx,17.2+my,bd.c,.95),pxl(11+mx,13.2+my,11.2+mx,17.2+my,bd.c,.05),pxl(8.6+mx,18.2+my,11.6+mx,18+my,bd.c,.05)];
 const cabeza=[
  ['r',15.7,9.6,3,2.4,s.piel,{g:'cuello',rr:.3}],
  ['p',[15.4,3.8,17.2,3.3,19.2,3.5,20.4,4.5,20.8,6.2,20.8,8.4,20.2,10.2,18.8,11.1,16.9,10.9,15.4,9.7,14.4,8,14.1,5.8,14.5,4.5],s.piel,{g:'cara'}],
  pxr(18.67,7.34,.33,1,s.piel,.2),pxr(19,8,.33,.33,s.piel,1),pxr(15.9,6.67,.4,1.33,s.piel,.2)];
 return{piernas,brazoAtras,manoAtras,torso,brazoDelante,cabeza}}
/* ojos normales (los dos) y cejas del color que se diga */
const ojos2=(ceja,tono=.05)=>[pxr(17.34,6.34,1,1.33,K_NEG,0),pxr(19.67,6.34,.67,1.33,K_NEG,0),pxr(17.34,6.34,.33,.67,'#ffffff',1),pxr(19.67,6.34,.33,.67,'#ffffff',1),
 pxl(16.9,5.84,18.5,5.84,ceja,tono),pxl(19.3,5.84,20.5,5.84,ceja,tono)];
const CINT2=(x,w,y=20.5)=>[['r',x,y,w,1.8,K_CUERO,{m:'cuero',g:'cint',rr:.3}],pxl(x+.4,y+.2,x+w-.4,y+.2,K_CUERO,.55)];

/* ---------- las cinco plantillas ---------- */
/* 0 · artillera: melena roja, gafas de tiro, cazadora abierta y brazo de metal. o.arma: 'pesada' para el cañón de Vesna */
function TRIP_ART2(f,o={}){const PEL='#8a2a3a',CH='#7a4a2a',CAM='#3a3a4a',PA='#2e4a3a',PIEL=K_PIEL,MET=K_ACERO;
 const c=CUERPO2(f,{fem:1,pant:PA,torso:{c:CAM},bd:{c:MET,m:'metal',mano:MET,manoM:'metal'},ba:{c:CH,m:'cuero',mano:PIEL},piel:PIEL});
 const arma=o.arma==='pesada'?[
  ['r',27.4,19.2,8.8,3.4,'#3a3f48',{m:'metal',g:'can',rr:.5,s:.3}],['r',35.6,19.5,2.2,1,'#5a6070',{g:'can2',rr:.2}],['r',35.6,21.3,2.2,1,'#5a6070',{g:'can3',rr:.2}],
  ['r',37.3,19.4,.6,3,'#ff9a3c',{glow:1}],['p',[28.5,22.6,30.7,22.6,30.1,25.8,27.9,25.8],K_CACHA,{g:'pis2',s:.3}],
  pxl(27.8,19.5,35.4,19.5,'#7a808c',.9),pxr(29,20.4,.5,1.4,'#ffd34d',.8),pxr(30.4,20.4,.5,1.4,'#ffd34d',.8),pxr(31.8,20.4,.5,1.4,'#ffd34d',.8)]:[
  ['r',28.2,19.6,7.4,2.2,MET,{m:'metal',g:'bla',rr:.4,s:.3}],['r',28.4,21.6,3.6,1.1,K_ACERO2,{g:'bla2',rr:.2}],['p',[28.5,22.4,30.7,22.4,30.1,25.8,27.9,25.8],K_CACHA,{g:'pis2',s:.3}],
  ['r',35.6,20,.9,1.4,'#ff9a3c',{glow:1}],['r',31,20.2,2.6,.66,'#ff9a3c',{glow:1,n:1}],pxl(28.4,19.8,35.4,19.8,MET,1),pxl(28.4,21.6,35.4,21.6,MET,.05),pxr(34,20.1,.34,1.2,K_ACERO2,.1)];
 return[...nomb('pelo',[['p',[13.2,3.6,15.8,2.2,19.4,2.2,21.2,4.2,21.2,6.6,17,6.2,17.2,10.4,16.4,14.4,13,15,11.8,12.4,12.2,7],PEL,{m:'cuero',g:'pelo',s:.9}]]),
  ...nomb('piernas',c.piernas),...nomb('brazoAtras',c.brazoAtras),...nomb('arma',arma),...nomb('manoAtras',c.manoAtras),...nomb('cuerpo',[...c.torso,
   ['p',[12,11.9,14.8,11.9,14.4,21.8,11.2,21.8,12,20.4,11.3,15],CH,{m:'cuero',g:'j',s:.8}],['p',[18.6,11.9,21.4,11.9,22.3,15,21.5,20.4,22.3,21.8,19,21.8],CH,{m:'cuero',g:'j',s:.8}],
   ...CINT2(11.4,10.8,20.3),['r',15.6,20,2.4,2.3,K_ORO,{g:'heb',rr:.3}],pxr(16.2,20.6,1.2,1.1,'#3a2410',.1),
   ['e',16.7,15.4,.8,.7,'#c8c8d8',{g:'chapa'}],pxl(16,12.2,16.6,14.8,'#8a8a98',.5),pxl(17.4,12.2,16.9,14.8,'#8a8a98',.5),
   pxl(14.6,12.2,14.2,21.4,CH,.95),pxl(18.8,12.2,19.2,21.4,CH,.05),pxl(12,11.9,14.6,11.9,'#a87048',1),pxl(18.8,11.9,21.4,11.9,'#a87048',1),pxl(13,16,12.8,20,CH,.05),pxl(20.6,16,20.8,20,CH,.05)]),
  ...nomb('brazoDelante',[...c.brazoDelante,['r',9.9,15.2,3.5,.7,K_CIAN,{glow:1,n:1}],['r',9.8,20.4,3.4,.7,K_CIAN,{glow:1,n:1}],['e',11.6,18,1.4,1.4,'#6a7498',{g:'codo'}],pxr(11.3,17.7,.5,.5,'#e0e6ff',1)]),
  ...nomb('cabeza',[...c.cabeza,pxr(18.34,9.34,1.33,.33,'#b0584a',.5),pxr(18.67,9.67,.66,.33,'#b0584a',.9)]),
  ...nomb('pelo',[['p',[13.6,3.8,16,3.4,15.8,6.4,15.4,9.8,14,9.2],PEL,{m:'cuero',g:'pelo'}],['p',[14.6,5.4,15.2,3,18,2.2,20.8,3.4,21.1,5.2,18,4.4],PEL,{m:'cuero',g:'pelo',s:.6}],
   ['p',[20,5.2,21,5.4,21.1,9,20.4,9.4],PEL,{g:'pelo'}],pxl(15.6,3.4,18.4,2.6,'#c0485a',.9),pxl(13.4,6,13,13.6,PEL,.9),pxl(15,9.4,14.6,14.2,PEL,.05)]),
  ...nomb('gafas',[['r',14.4,5.5,6.8,1.6,'#454f78',{g:'gaf',rr:.4,s:.4}],['e',17.7,6.4,1.15,.95,'#ffb04a',{glow:1}],['e',20,6.4,.9,.95,'#ffb04a',{glow:1}],pxr(17.34,6,.33,.33,'#ffffff',1),pxr(19.8,6,.33,.33,'#ffffff',1),pxl(14.6,5.6,21,5.6,'#6a74a0',.9)])]}

/* 1 · mecánico: calvo, barba cana, implante en el ojo, mono con mandil de cuero y brazo de metal con la llave */
function TRIP_MEC2(f,o={}){const PIEL='#c98e6e',BAR='#a8a8b4',MONO='#6a7088',MAN='#8a5a34',BOL='#6e4628',MET=K_ACERO;
 const c=CUERPO2(f,{pant:'#4a4458',torso:{c:MONO},bd:{c:MONO,m:'tela',mano:PIEL},ba:{c:MET,m:'metal',mano:MET},piel:PIEL});
 return[...nomb('piernas',c.piernas),...nomb('brazoAtras',[...c.brazoAtras,['r',22.6,16.2,3,.7,'#ff4d6d',{glow:1,n:1}]]),
  ...nomb('arma',[['l',29,23.6,33.2,15,1.5,'#a8b0cc',{g:'llave',s:.3}],['e',33.7,14,2,2,'#a8b0cc',{m:'metal',g:'llaveC',s:.3}],['r',33.2,12.2,1.1,1.6,'#2a2f48',{g:'boca',rr:0}],pxl(29.4,23,33,15.4,'#e0e6ff',1)]),
  ...nomb('manoAtras',c.manoAtras),
  ...nomb('cuerpo',[...c.torso,['p',[12.6,15,20.8,15,21.2,23.8,12.2,23.8],MAN,{m:'cuero',g:'a',s:.8}],['r',15,18,3.8,3,BOL,{m:'cuero',g:'bol',rr:.3}],
   ['l',13.4,11.8,14,15,.8,MAN,{g:'tir1'}],['l',19.8,11.8,19.6,15,.8,MAN,{g:'tir2'}],...CINT2(10.6,12.6,21),
   pxr(15.6,17.4,.5,2.4,MET,1),pxr(16.8,17.6,.5,1.8,'#ff9a3c',.8),pxr(18,17.8,.5,1.5,K_CIAN,.8),pxl(12.8,18.6,14.6,18.6,'#5a3418',.1),pxl(12.6,15.2,20.8,15.2,MAN,.95),pxl(12.4,23.4,21,23.4,'#5a3418',.1),
   pxl(11.4,13,11.2,20,MONO,.05),pxl(22.4,14,22.6,20,MONO,.05),pxr(13.4,13.4,.5,.5,K_ORO,1),pxr(19.6,13.4,.5,.5,K_ORO,1)]),
  ...nomb('brazoDelante',c.brazoDelante),
  ...nomb('cabeza',[...c.cabeza,pxr(17.34,6.34,1,1.33,K_NEG,0),pxr(17.34,6.34,.33,.67,'#ffffff',1),pxl(16.9,5.84,18.5,5.84,'#8a8890',.3),pxl(15,5,17,4,'#f0c8a8',1),pxl(15.2,4.4,19.6,3.9,'#b07a5a',.6)]),
  ...nomb('barba',[['p',[15.2,8.6,16.4,8.2,17.6,8.9,19.6,8.9,20.5,8.3,20.6,9.9,19.2,12.2,16.8,12,15.2,10.2],BAR,{m:'cuero',g:'barba'}],
   pxl(17.4,8.5,20.4,8.5,BAR,.05),pxr(18.34,9.34,1.33,.33,'#8a3a34',.5),pxl(15.8,9,16.4,11,BAR,.95),pxl(17.6,10.2,18.2,12,BAR,.05)]),
  ...nomb('implante',[['r',18.9,5.4,2.2,2.6,MET,{m:'metal',g:'impl',rr:.3,s:.4}],['e',20,6.7,.8,.8,'#ff4d6d',{glow:1}],pxr(19.1,5.6,.4,.4,'#2a2f48',0),pxr(19.1,7.4,.4,.4,'#2a2f48',0),pxl(18.9,6.2,15.4,5.6,'#5a6488',.5)])]}

/* 2 · médica: alienígena de piel verde, capa y capucha moradas, túnica, banda dorada y el orbe */
function TRIP_MED2(f,o={}){const CAPA='#4a3488',MOR='#6a4aae',PIEL='#8fd4b4',TUN='#2e5a5a',ORO='#c8a858',PLI='#2e1e66';
 const c=CUERPO2(f,{fem:1,pant:'#3a2a5a',torso:{c:TUN},bd:{c:MOR,m:'tela',mano:PIEL},ba:{c:MOR,m:'tela',mano:PIEL},piel:PIEL}),sw=f?.6:-.2;
 return[...nomb('capa',[['p',[11.6,10.8,22.4,10.8,26,30.6+sw,21,31.6,17,30,12.6,31.6,7.6,30.6-sw],CAPA,{m:'tela',g:'capa'}],
   pxl(11,14,8.6,30,PLI,.3),pxl(23.4,14,25.2,30,PLI,.3),pxl(13.4,22,12.8,31,PLI,.3),pxl(9.4,22,8.4,30,MOR,.7)]),
  ...nomb('piernas',c.piernas),...nomb('brazoAtras',c.brazoAtras),
  ...nomb('arma',[['l',29,24,31.4,17.6,1.2,'#c8cfe6',{g:'vara',s:.3}],['e',32.2,15.8,2.5,2.5,'#ff9cf0',{glow:1}],pxr(31.4,14.8,.67,.67,'#ffffff',1)]),
  ...nomb('manoAtras',c.manoAtras),
  ...nomb('cuerpo',[...c.torso,['l',13,12.6,21,21,1.6,ORO,{g:'banda',s:.4}],['r',19.4,19.4,3.6,3.2,'#6e4628',{m:'cuero',g:'bolsa',rr:.6}],...CINT2(11.6,10.4,20.6),
   ['e',16.8,16.4,.8,.8,K_ORO,{g:'broche'}],pxl(13.3,12.4,21.3,20.8,ORO,.9),pxl(19.4,20.4,23,20.4,'#8a5a34',.8),pxr(21,21.4,.6,.6,K_ORO,1),pxl(14,13,13.8,20,TUN,.05),pxl(20,13.4,20.4,19,TUN,.95)]),
  ...nomb('brazoDelante',c.brazoDelante),
  ...nomb('cabeza',[...c.cabeza,
   ['e',17.8,6.9,.95,1.35,'#2a1040',{t:0}],['e',20.1,6.9,.7,1.3,'#2a1040',{t:0}],pxr(17.34,6.34,.33,.67,'#c8f0ff',1),pxr(19.8,6.34,.33,.67,'#c8f0ff',1),
   ['r',16.2,8.5,.8,.5,K_CIAN,{glow:1}],['r',20,8.5,.7,.5,K_CIAN,{glow:1}],pxr(18.4,9.6,1,.33,'#3a7a64',.3)]),
  ...nomb('capucha',[['p',[13.1,12.4,13.5,4,15.5,.9,19.5,.9,21.4,3.8,21.7,9.8,20.9,10.6,20.8,5.2,15.6,5,15.3,12.6],MOR,{m:'tela',g:'capu',s:1.2}],
   ['e',18.4,3.2,.7,.7,'#ff7ab6',{glow:1}],pxl(14,4.2,15.7,1.6,'#8a6ace',.9),pxl(21,4.2,21.3,9.4,CAPA,.3),pxl(13.9,5.6,13.7,12,'#8a6ace',.9),pxl(17.6,.9,17.6,2.4,'#8a6ace',.9)])]}

/* 3 · abordador: corpulento, brazos desnudos, cresta roja, bozal de acero, una pierna de metal y el hacha.
   o.sinCresta: para llevar casco encima (Gorrak) */
function TRIP_ABO2(f,o={}){const PIEL='#c98e5e',CRE='#ff4d6d',CHA='#2a2a34',LUZ='#e0a87a',SOM='#a8704a',MET=K_ACERO;const b=1-f;
 const c=CUERPO2(f,{fuerte:1,pant:'#3a3030',pantA:MET,pantAM:'metal',botaA:K_ACERO2,torso:{c:CHA,m:'cuero'},bd:{c:PIEL,mano:PIEL},ba:{c:PIEL,mano:PIEL},piel:PIEL});
 return[...nomb('piernas',[...c.piernas,['r',18,26-b,4.4,.8,CRE,{glow:1,n:1}],pxr(19.4,23.4,.5,2.4,'#c8d0f0',1)]),...nomb('brazoAtras',[...c.brazoAtras,pxl(22,15.4,25,15.8,'#3a5a8a',.4)]),
  ...nomb('arma',[['l',28.8,25,31.4,10.6,1.5,'#6b3d2a',{g:'mango',s:.3}],['p',[30.6,9.6,35.4,7.4,36,15.2,31.6,14.4],'#d8def0',{m:'metal',g:'hoja',s:.3}],
   pxl(35,7.8,35.6,14.8,'#ffffff',1),pxl(31,10.4,31.8,14,'#8a94a8',.2),pxr(30.2,16.4,1.6,.5,K_ORO,.8),pxr(29.8,20,1.6,.5,K_ORO,.8)]),
  ...nomb('manoAtras',c.manoAtras),
  ...nomb('cuerpo',[...c.torso,['p',[14.6,11.4,19.6,11.4,18.2,17.6,16.4,17.6],PIEL,{g:'pecho'}],['l',11.4,12.6,22.6,21,1.4,'#6e5034',{g:'band',s:.4}],
   ['r',9.8,20.4,14,2.6,K_CUERO,{m:'cuero',g:'cint',rr:.3}],['e',17.4,21.7,1.4,1.2,'#dfe4f3',{g:'cal'}],
   pxr(16.9,21.4,.34,.34,K_NEG,0),pxr(17.67,21.4,.34,.34,K_NEG,0),pxl(10.2,20.6,23.4,20.6,'#5a4434',.9),pxr(13.4,14,.67,.67,'#c8cfe6',1),pxr(16.8,17.6,.67,.67,'#c8cfe6',1),pxr(20.2,19.6,.67,.67,'#c8cfe6',1),
   pxl(15.4,12,16.6,16.8,SOM,.3),pxl(17.4,13,17.4,17,SOM,.3),pxl(11.2,14,11,20,CHA,.95),pxl(23,14,23.2,20,CHA,.05)]),
  ...nomb('brazoDelante',[...c.brazoDelante,['r',8,15.2,4.9,.9,'#3a5a8a',{t:.4,n:1}],pxl(8.4,13,8.2,17.6,LUZ,.7),pxl(8.6,18.6,8.8,23,LUZ,.7)]),
  ...nomb('cabeza',[...c.cabeza,...ojos2('#5a3020',.1),pxl(15,5,17,4,LUZ,.8)]),
  ...nomb('bozal',[['p',[16.6,8.8,20.8,8.7,20.6,10.2,19.4,11.2,17.4,11,16.6,10],MET,{g:'boz',s:.3}],['r',17.4,9.5,2.9,.67,CRE,{glow:1,n:1}],
   pxl(16.8,8.9,20.6,8.8,'#dfe4f3',1),pxl(14.6,7.8,16.6,9.2,K_ACERO2,.2),pxr(17,10.34,.33,.33,K_ACERO2,.1),pxr(20,10.34,.33,.33,K_ACERO2,.1),pxl(15.4,9.6,16.4,10.6,SOM,.3)]),
  ...(o.sinCresta?[]:nomb('cresta',[['p',[15.8,4,16.2,.2,19.2,0,19.9,3.9],CRE,{g:'cre',s:.5}],pxl(16.8,.4,16.6,3.8,'#ff9aaa',.9),pxl(18.8,.4,19.2,3.8,'#a01e32',.1),pxl(16.3,.3,19,.2,'#ffc0c8',1)]))]}

/* T · tirador: pañuelo en la cabeza, parche, barba, camisa blanca con chaleco y el rifle largo */
function TRIP_TIR2(f,o={}){const PAN='#2a6a9a',PAN2='#1a4a7a',CAMI='#e6e0d0',CHA='#7a5034',PIEL='#d49a6a',BAR='#3a2418';
 const c=CUERPO2(f,{pant:'#3a2c44',torso:{c:CAMI},bd:{c:CAMI,m:'tela',mano:PIEL},ba:{c:CAMI,m:'tela',mano:PIEL},piel:PIEL});
 return[...nomb('piernas',c.piernas),...nomb('brazoAtras',c.brazoAtras),
  ...nomb('arma',[['p',[24.4,20.8,28,20.2,28,22.4,25.2,23.8],'#6b3d2a',{m:'cuero',g:'culata',s:.3}],['r',27.6,20.2,8.4,1.7,'#3a3040',{m:'metal',g:'rif',rr:.3,s:.3}],['r',35.8,20.5,1.8,1,K_ACERO,{g:'rif2',rr:.2}],
   ['p',[28.5,22.4,30.7,22.4,30.1,25.8,27.9,25.8],K_CACHA,{g:'pis2',s:.3}],['r',33.4,19.4,1.6,.7,'#ff4d6d',{glow:1,n:1}],pxl(27.8,20.4,35.8,20.4,'#6a6070',1),pxl(25,21.2,27.6,20.6,'#6b3d2a',.9)]),
  ...nomb('manoAtras',c.manoAtras),
  ...nomb('cuerpo',[...c.torso,['p',[11.2,11.6,14.6,11.6,14.2,21.8,10.2,21.8,10.4,15.6],CHA,{m:'cuero',g:'v',s:.8}],['p',[18.8,11.6,22.2,11.6,23.4,15.6,23.4,21.8,19.2,21.8],CHA,{m:'cuero',g:'v',s:.8}],
   ...CINT2(10,13.8,20.4),['r',15.6,20,2.4,2.3,'#b08a3a',{g:'heb',rr:.3}],pxr(16.2,20.6,1.2,1.1,'#3a2410',.1),
   pxl(15.6,13.6,15.6,19.4,'#c8c0b0',.3),pxl(18,13.6,18,19.4,'#c8c0b0',.3),pxl(15.8,15,17.8,15,'#c8c0b0',.3),pxl(15.8,17,17.8,17,'#c8c0b0',.3),pxl(14.4,12,14,21.4,CHA,.95),pxl(19,12,19.4,21.4,CHA,.05),pxl(12.4,14,12.2,20,'#5a3420',.2)]),
  ...nomb('brazoDelante',[...c.brazoDelante,pxl(9.2,20.4,12.8,20.2,'#c8c0b0',.3)]),
  ...nomb('cabeza',[...c.cabeza,pxr(19.67,6.34,.67,1.33,K_NEG,0),pxr(19.67,6.34,.33,.67,'#ffffff',1),pxl(19.3,5.84,20.5,5.84,BAR,.05),
   ['r',17,6.1,1.67,1.9,K_NEG,{g:'parche',rr:.4}],pxl(14.6,5.8,17,6.4,K_NEG,0),pxl(18.6,6.4,20.8,6.1,K_NEG,0),pxr(15.67,8.34,.67,.67,K_ORO,.9)]),
  ...nomb('barba',[['p',[15.2,8.6,16.4,8.2,17.6,8.9,19.6,8.9,20.5,8.3,20.6,9.9,19,11.6,16.6,11.4,15.2,10],BAR,{m:'cuero',g:'barba'}],pxl(17.4,8.5,20.4,8.5,BAR,.05),pxr(18.34,9.34,1.33,.33,'#8a3a34',.5),pxl(15.8,9,16.4,10.8,'#5a3a28',.9)]),
  ...nomb('panuelo',[['p',[14,5.5,14.5,3.5,17.4,2.8,20.3,3.5,20.9,5.6,17.4,5],PAN,{m:'tela',g:'pan',s:.8}],['p',[12.6,4.4,14.5,4.3,14.4,6.4,12.2,7.6+f*.4],PAN2,{m:'tela',g:'cola'}],
   pxl(14.2,5.2,20.7,5.3,PAN,.05),pxl(14.9,3.7,17.3,3.1,PAN,1),pxr(16,4,.33,.33,'#ffffff',1),pxr(18,3.67,.33,.33,'#ffffff',1),pxr(19.34,4.67,.33,.33,'#ffffff',1),pxl(12.8,5,14,5.6,'#7a1a2a',.2)])]}

/* ---------- lo propio de cada tripulante ---------- */
/* o: opciones de su plantilla · quita: piezas de la plantilla que no lleva (por nombre) · extra: sus piezas */
const _T2={glow:1};
const TRIP2X={
 /* Rook: cartuchos en el pecho de la cazadora */
 rook:{extra:f=>nomb('extra',[pxl(18.9,13.6,21.5,13.8,'#3a2a20',.1),...[0,1,2].map(i=>pxr(19.1+i*.8,13.9,.5,1.5,'#ffd34d',.9)),...[0,1,2].map(i=>pxr(19.1+i*.8,13.9,.5,.4,'#c8324e',.6))])},
 /* Dalla: pañuelo blanco de piloto y micro de casco */
 dalla:{extra:f=>nomb('extra',[['p',[15,10.4,19.9,10.4,19.7,12.2,17.6,12.9,15.2,12.1],'#f4f0e8',{m:'tela',g:'buf',s:.5}],['p',[15.1,11.6,16.5,12,15.9,16.2+f*.4,14.5,15.8+f*.4],'#f4f0e8',{m:'tela',g:'buf'}],
  pxl(15.4,11.2,19.6,11.2,'#f4f0e8',.05),pxl(15.6,7.6,18.4,9.4,'#2a2a30',.1),pxr(18.34,9.34,.67,.67,'#2a2a30',.3)])},
 /* Sira: coleta alta, pintura de guerra y hombrera de placa */
 sira:{extra:f=>nomb('extra',[['p',[13.4,2.6,15,3.4,14.2,6.4,12.6,9.6+f*.4,11.4,8.4],'#2a2a34',{m:'cuero',g:'coleta'}],pxl(13.6,3.2,12.2,8.6,'#4a4a58',.9),
  pxr(16.34,8,1.67,.33,'#5cff9a',1),pxr(16.34,8.67,1,.33,'#5cff9a',1),['e',21.6,12.7,1.9,1.1,K_ACERO,{g:'placa',s:.4}],pxl(20.2,12.2,23,12.2,'#e0e6ff',1)])},
 /* Ondo: el puro encendido */
 ondo:{extra:f=>nomb('extra',[['l',19.8,9.6,22.4,10.1,.8,'#5a3a24',{g:'puro'}],['r',22.3,9.7,.8,.7,'#ff9a3c',{glow:1}],['e',23.6,7.8-f*.6,.8,.7,'#c8c8c8',{t:.6}],['e',24.4,5.8-f*.8,1,.8,'#c8c8c8',{t:.45}]])},
 /* Kel: gorro de lana */
 kel:{extra:f=>nomb('extra',[['p',[14,5.3,14.4,3,17.4,1.9,20.4,3,20.9,5.3],'#3a3a4a',{m:'tela',g:'gor',s:.8}],['r',13.9,4.3,7.1,1.3,'#2a2a34',{m:'tela',g:'gorV',rr:.4,s:.6}],
  ...[0,1,2,3,4].map(i=>pxl(14.8+i*1.3,4.4,14.8+i*1.3,5.4,'#1a1a22',.05)),pxl(15,3,17.3,2.2,'#5a5a6a',.9)])},
 /* Pip: gorro de aviador de cuero con las gafas subidas */
 pip:{extra:f=>nomb('extra',[['p',[13.9,8.8,14.2,3.2,17.4,2,20.5,3.2,20.9,5.2,15.9,5.2,15.7,9],'#6b4a30',{m:'cuero',g:'avi',s:.8}],
  ['r',15.6,3.3,5.3,1.5,'#2a2a30',{g:'gafP',rr:.5}],['e',17.3,4.05,.95,.75,'#7fd6ff',{glow:1}],['e',19.8,4.05,.85,.75,'#7fd6ff',{glow:1}],pxr(17,3.7,.33,.33,'#ffffff',1),pxl(14.6,3.6,17.2,2.4,'#8a6a48',.9),pxr(14.6,8,.67,.67,K_ORO,.8)])},
 /* Ixa: dos antenas que asoman de la capucha */
 ixa:{extra:f=>nomb('extra',[pxl(16.2,1.4,15.2,-.6,'#8fd4b4',.6),pxl(19,1.4,20,-.6,'#8fd4b4',.6),['e',15.1,-.9,.6,.6,K_CIAN,{glow:1}],['e',20.1,-.9,.6,.6,K_CIAN,{glow:1}]])},
 /* Tuli: capucha con ribete dorado y emblema de sanitaria */
 tuli:{extra:f=>nomb('extra',[pxl(15.7,5.1,20.8,5.3,K_ORO,.8),pxl(15.5,5.2,15.3,12.4,K_ORO,.8),pxl(20.9,5.4,20.9,10.4,K_ORO,.6),
  ['r',15,13.6,2.4,2.4,'#f0f0f0',{g:'embl',rr:.3,s:.3}],pxr(15.9,13.9,.67,1.8,'#c8324e',.5),pxr(15.3,14.5,1.8,.67,'#c8324e',.5)])},
 /* Brask: collar de colmillos */
 brask:{extra:f=>nomb('extra',[pxl(14.8,11.8,17.1,14.2,'#3a2a20',.1),pxl(17.1,14.2,19.4,11.8,'#3a2a20',.1),...[[15.2,12.4],[16,13.3],[16.9,14],[17.8,13.3],[18.6,12.4]].map(([x,y])=>pxr(x,y,.5,.9,'#f4eedc',1))])},
 /* Gorm: hombrera de pinchos y cicatriz en el pecho */
 gorm:{extra:f=>nomb('extra',[['e',10.2,12.4,2.9,1.8,'#5a6070',{g:'homG',s:.8}],['p',[8,11.6,8.6,9.4,9.6,11.2],'#c8d0e0',{g:'pin1'}],['p',[9.8,11,10.6,8.8,11.6,10.8],'#c8d0e0',{g:'pin2'}],['p',[11.6,11.4,12.6,9.6,13.2,11.8],'#c8d0e0',{g:'pin3'}],
  pxl(8,12,12.6,11.6,'#8a929e',.9),pxl(15.6,12.6,17.6,16.6,'#8a4a3a',.3),pxl(16.4,13,15.6,14,'#8a4a3a',.3),pxl(17.2,14.6,16.4,15.6,'#8a4a3a',.3)])},
 /* Zek: mira telescópica en el rifle y un palillo en la boca */
 zek:{extra:f=>nomb('extra',[['r',29.8,18.9,3.4,1.1,'#2a2a30',{g:'mira',rr:.3,s:.3}],pxr(33,19.1,.4,.7,K_CIAN,1),pxl(30,19,33,19,'#5a5a68',.9),pxr(30.6,19.9,.4,.5,'#2a2a30',0),pxr(32.2,19.9,.4,.5,'#2a2a30',0),pxl(19.6,9.6,21.6,9,'#d8c8a0',.9)])},
 /* Vex: sombrero de ala ancha en vez del pañuelo */
 vex:{quita:['panuelo'],extra:f=>nomb('extra',[['p',[14.2,4.6,20.6,4.6,20.2,1.7,17.4,.8,14.6,1.7],'#3a3040',{m:'cuero',g:'somV',s:1}],['p',[11.4,4.7,23.6,4.4,22.8,5.9,12.2,6.1],'#2a2030',{m:'cuero',g:'alaV',s:1.2}],
  pxl(14.4,4.2,20.4,4.2,'#8a1a2a',.5),pxl(11.8,5,23.2,4.7,'#5a5068',.9),pxl(14.8,2,17.3,1.1,'#5a5068',.9)])},
 /* Vesna: visor rojo, canana de munición y el cañón pesado */
 vesna:{o:{arma:'pesada'},extra:f=>nomb('extra',[['r',14.4,5.5,6.8,1.6,'#ff3030',{glow:1}],pxl(14.6,5.6,21,5.6,'#ffb0a0',1),
  ['l',12.6,12.6,21.4,20.4,1.1,'#a8781e',{g:'canana',s:.3}],...[0,1,2,3,4].map(i=>pxr(13.4+i*1.6,13.4+i*1.4,.67,1.2,'#ffd34d',.9))])},
 /* Krell-7: androide. Visor azul, antena y tornillos en las sienes */
 krell:{extra:f=>nomb('extra',[['r',15.2,5.6,5.8,1.8,'#2a2a30',{g:'visor',rr:.4,s:.4}],['r',15.6,6.1,5,.7,K_CIAN,{glow:1,n:1}],
  ['r',17.2,.2,.8,3.4,'#8a929e',{g:'ant'}],['e',17.6,.3,.9,.9,'#ff4d4d',_T2],pxr(14.4,8.4,.9,.9,'#5a6070',.5),pxr(15.6,4.2,.67,.67,'#5a6070',.5),pxl(15.4,5.7,20.8,5.7,'#6a6a78',.9)])},
 /* Hermana Ámbar: halo y banda de la orden */
 ambar:{extra:f=>nomb('extra',[['e',17.6,-.6,4.4,1,'#ffd34d',{glow:1}],['e',17.6,-.6,3,.45,'#fff0b0',{glow:1,n:1}],['l',13,12.8,21,21.2,.9,'#c8a040',{g:'bandaA'}],pxr(16.6,16,.8,.8,'#fff0b0',1)])},
 /* Gorrak: casco con cuernos, hombreras y el escudo en el brazo de delante */
 gorrak:{o:{sinCresta:1},extra:f=>nomb('extra',[['p',[14,5.6,14.4,3.2,17.4,1.8,20.4,3.2,21,5.6],'#7a8290',{m:'metal',g:'casco',s:1}],['r',13.9,4.8,7.2,1.2,'#1a1a20',{g:'cascoB',rr:.3}],
  ['p',[14.6,3.6,12.4,.6,13.4,4.6],'#e8e0d0',{g:'cu1'}],['p',[20.2,3.4,22.6,.4,21.4,4.4],'#e8e0d0',{g:'cu2'}],pxl(15,3.2,17.4,2.2,'#c8d0e0',.9),
  ['e',10.4,12.6,3,2,'#7a8290',{m:'metal',g:'hom1',s:.8}],['e',23,12.6,2.4,1.5,'#7a8290',{m:'metal',g:'hom2'}],
  ['p',[4.4,13.6,11.8,13.6,11.8,25.4,8.1,29,4.4,25.4],'#5a6070',{m:'metal',g:'esc',s:1}],['p',[5.6,14.8,10.6,14.8,10.6,24.8,8.1,27.2,5.6,24.8],'#8a929e',{m:'metal',g:'esc2'}],
  ['e',8.1,19.8,1.4,1.4,'#ffd34d',{g:'esc3'}],pxl(5.8,15,10.4,15,'#c8d0e0',1),pxl(5.8,15.2,5.8,24.6,'#c8d0e0',.9)])}};
const TRIP2P={0:TRIP_ART2,1:TRIP_MEC2,2:TRIP_MED2,3:TRIP_ABO2,tir:TRIP_TIR2};
/* arte del tripulante (combate, retratos y menús) */
function artTrip2(id,f){const d=TRIPS[id],x=TRIP2X[id]||{};let b=TRIP2P[d.arte](f,x.o||{});if(x.quita)b=sinPieza(b,...x.quita);return SOB(T([...RE(b,d.map),...(x.extra?x.extra(f):[])],0,2))}
