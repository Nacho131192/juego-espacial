/* La Sombra del Leviatán: arte de los enemigos a pie comunes (dibujo en tres cuartos, con piezas nombradas).
   Usa lo de capitanes-arte.js y tripulantes-arte.js: pxl, pxr, nomb, sinPieza, CUERPO2, CINT2 y los colores K_*.
   Todos salen de un pirata base (PIR2), que usa los colores clave del pirata de siempre (pañuelo, camisa, chaleco,
   piel, barba y pantalón): cada variante es un recoloreado más sus piezas propias. ENE2 dice el tamaño de cada uno.
   Las películas ya usan estos dibujos. Los enemigos propios de cada campaña siguen saliendo del pirata anterior
   (PIR, en arte.js) hasta que les toque. */

const P_PAN='#c8324e',P_PAN2='#a8283e',P_CAM='#e6e0d0',P_CHA='#7a5034',P_PIEL='#d49a6a',P_BAR='#3a2418',P_PANT='#3a2c44';
/* el pirata base. o.arma: 'sable' (por defecto), 'rifle' o 'nada' · o.sinPanuelo · o.ojo: 'parche' (por defecto) o 'rojo' (encendido)
   o.giro: cuánto se corre a la derecha la abertura del chaleco (2 si no se dice): el lado de delante se ve más ancho
   y el de atrás más estrecho, y el cuerpo se lee girado en vez de puesto de frente */
function PIR2(f,o={}){const arma=o.arma||'sable',d=o.giro??2;
 const c=CUERPO2(f,{pant:P_PANT,torso:{c:P_CAM},bd:{c:P_CAM,m:'tela',mano:P_PIEL},ba:{c:P_CAM,m:'tela',mano:P_PIEL},piel:P_PIEL});
 const A=arma==='sable'?[
  ['l',29.2,22.8,34.4,11.6,1.6,'#dfe4f3',{g:'hoja',s:.3}],['l',27.4,21.4,31.2,23.4,1.3,K_ORO,{g:'guardaS',s:.3}],['l',28.6,23.6,28,25.2,1,K_CACHA,{g:'punoS'}],
  pxl(29.7,22.4,34.4,12.2,'#ffffff',1),pxl(30.2,22.6,34.8,12.6,'#8a94a8',.3),pxr(34.2,11.2,.5,.5,'#ffffff',1)]
 :arma==='rifle'?[
  ['p',[24.4,20.8,28,20.2,28,22.4,25.2,23.8],'#6b3d2a',{m:'cuero',g:'culata',s:.3}],['r',27.6,20.2,8.4,1.7,'#3a3040',{m:'metal',g:'rif',rr:.3,s:.3}],['r',35.8,20.5,1.8,1,K_ACERO,{g:'rif2',rr:.2}],
  ['p',[28.5,22.4,30.7,22.4,30.1,25.8,27.9,25.8],K_CACHA,{g:'pis2',s:.3}],['r',33.4,19.4,1.6,.7,'#ff4d6d',{glow:1,n:1}],pxl(27.8,20.4,35.8,20.4,'#6a6070',1),pxl(25,21.2,27.6,20.6,'#6b3d2a',.9)]:[];
 const ojo=o.ojo==='rojo'?[['r',17,6.2,1.67,1.6,'#ff4d6d',{glow:1}],pxr(17.34,6.5,.67,.5,'#ffffff',1),pxl(14.6,5.8,17,6.4,K_NEG,0),pxl(18.6,6.4,20.8,6.1,K_NEG,0)]
  :[['r',17,6.1,1.67,1.9,K_NEG,{g:'parche',rr:.4}],pxl(14.6,5.8,17,6.4,K_NEG,0),pxl(18.6,6.4,20.8,6.1,K_NEG,0)];
 return[...nomb('piernas',c.piernas),...nomb('brazoAtras',c.brazoAtras),...nomb('arma',A),...nomb('manoAtras',c.manoAtras),
  ...nomb('cuerpo',[...c.torso,['p',[11.2,11.6,14.6+d,11.6,14.2+d,21.8,10.2,21.8,10.4,15.6],P_CHA,{m:'cuero',g:'v',s:.8}],['p',[18.8+d*.75,11.6,22.2,11.6,23.4,15.6,23.4,21.8,19.2+d*.75,21.8],P_CHA,{m:'cuero',g:'v',s:.8}],
   ...CINT2(10,13.8,20.4),['r',15.6+d,20,2.4,2.3,'#b08a3a',{g:'heb',rr:.3}],pxr(16.2+d,20.6,1.2,1.1,'#3a2410',.1),
   pxl(15.6+d,13.6,15.6+d,19.4,'#c8c0b0',.3),pxl(18+d*.75,13.6,18+d*.75,19.4,'#c8c0b0',.3),pxl(15.8+d,15,17.8+d*.75,15,'#c8c0b0',.3),pxl(15.8+d,17,17.8+d*.75,17,'#c8c0b0',.3),pxl(14.4+d,12,14+d,21.4,P_CHA,.95),pxl(19+d*.75,12,19.4+d*.75,21.4,P_CHA,.05),pxl(12.4,14,12.2,20,'#5a3420',.2)]),
  ...nomb('brazoDelante',[...c.brazoDelante,pxl(9.2,20.4,12.8,20.2,'#c8c0b0',.3)]),
  ...nomb('cabeza',[...c.cabeza,pxr(19.67,6.34,.67,1.33,K_NEG,0),pxr(19.67,6.34,.33,.67,'#ffffff',1),pxl(19.3,5.84,20.5,5.84,P_BAR,.05),pxr(15.67,8.34,.67,.67,K_ORO,.9)]),...nomb('ojo',ojo),
  ...nomb('barba',[['p',[15.2,8.6,16.4,8.2,17.6,8.9,19.6,8.9,20.5,8.3,20.6,9.9,19,11.6,16.6,11.4,15.2,10],P_BAR,{m:'cuero',g:'barba'}],pxl(17.4,8.5,20.4,8.5,P_BAR,.05),pxr(18.34,9.34,1.33,.33,'#8a3a34',.5),pxl(15.8,9,16.4,10.8,'#5a3a28',.9)]),
  ...(o.sinPanuelo?[]:nomb('panuelo',[['p',[14,5.5,14.5,3.5,17.4,2.8,20.3,3.5,20.9,5.6,17.4,5],P_PAN,{m:'tela',g:'pan',s:.8}],['p',[12.6,4.4,14.5,4.3,14.4,6.4,12.2,7.6+f*.4],P_PAN2,{m:'tela',g:'cola'}],
   pxl(14.2,5.2,20.7,5.3,P_PAN,.05),pxl(14.9,3.7,17.3,3.1,P_PAN,1),pxr(16,4,.33,.33,'#ffffff',1),pxr(18,3.67,.33,.33,'#ffffff',1),pxr(19.34,4.67,.33,.33,'#ffffff',1),pxl(12.8,5,14,5.6,'#7a1a2a',.2)]))]}

/* ---------- los ocho enemigos ---------- */
const _E2={glow:1},alto2=P=>T(P,0,2);
const ENE_PIR=f=>alto2(PIR2(f));
const ENE_TIR=f=>alto2(RE(PIR2(f,{arma:'rifle'}),{[P_PAN]:'#2a6a9a',[P_PAN2]:'#1a4a7a'}));
/* escudero: de azul, sin arma y con el escudo por delante */
const ENE_ESCUDERO=f=>alto2([...RE(PIR2(f,{arma:'nada'}),{[P_PAN]:'#3a5a8a',[P_PAN2]:'#2a4068',[P_CAM]:'#9aa3c0'}),...nomb('escudo',[
 ['p',[25.6,10.6,35.4,12.6,35.4,26.6,30.5,31.6,25.6,26.6],'#6a7088',{m:'metal',g:'esc',s:1}],['p',[26.8,12.4,34.2,14,34.2,26,30.5,29.6,26.8,26],'#8a94b8',{m:'metal',g:'esc2'}],
 ['r',29.6,14.4,1.9,13.4,P_PAN,{g:'cruz'}],['r',26.8,19.4,7.4,1.9,P_PAN,{g:'cruz'}],
 pxl(26,11,35,12.9,'#dfe4f3',1),pxr(30,19.8,1,1,'#ffd34d',1),pxr(27.2,13,.5,.5,'#2a2f48',0),pxr(33.4,14.4,.5,.5,'#2a2f48',0),pxr(27.2,25.4,.5,.5,'#2a2f48',0),pxr(33.4,25.4,.5,.5,'#2a2f48',0)])]);
/* curandero: de verde, con el báculo y su orbe */
const ENE_CURA=f=>alto2([...RE(PIR2(f,{arma:'nada'}),{[P_PAN]:'#2a7a5a',[P_PAN2]:'#1a5a40',[P_CAM]:'#3a8a5a',[P_CHA]:'#2a5a3a'}),...nomb('baculo',[
 ['l',28.8,30,30.8,5,1.3,'#6b3d2a',{g:'vara',s:.3}],['e',31,3.2,2.9,2.9,'#5cff9a',_E2],['e',31,3.2,1.4,1.4,'#e8fff0',{glow:1,n:1}],
 pxl(28.4,6.4,33.6,0,'#9fffb0',.9),pxl(33.6,6.4,28.4,0,'#9fffb0',.9),pxl(29.3,29,31,6,'#a8704a',.9),
 pxr(17.1,15.4,3.2,.5,'#9fffb0',1),pxr(18.5,14,.5,3.4,'#9fffb0',1)])]);
/* francotirador: capucha, ojo encendido y un rifle muy largo con mira */
const ENE_FRANCO=f=>alto2([...RE(sinPieza(PIR2(f,{arma:'nada',sinPanuelo:1}),'ojo'),{[P_CAM]:'#5a6048',[P_CHA]:'#3a3e30'}),...nomb('capucha',[
 ['p',[13.1,12.4,13.5,4,15.5,.9,19.5,.9,21.4,3.8,21.7,9.2,20.9,9.8,20.8,5.4,15.6,5.2,15.3,12.6],'#3a3c44',{m:'tela',g:'capu',s:1.4}],
 ['r',17,6.4,1.5,1.1,'#ff4d4d',_E2],pxl(14,4.2,15.7,1.6,'#5a5c66',.9),pxl(21,4.2,21.3,9,'#2e3036',.2),pxl(13.9,5.6,13.7,12,'#5a5c66',.9)]),
 ...nomb('arma',[['p',[23.6,20.9,27.6,20.2,27.6,22.4,24.6,24],'#6b3d2a',{m:'cuero',g:'culata',s:.3}],['r',27.4,20.3,13.6,1.6,'#2a2a32',{m:'metal',g:'rif',rr:.3,s:.3}],['r',40.8,20.6,3.6,1,K_ACERO,{g:'rif2',rr:.2}],
  ['r',30.6,18.7,5,1.4,'#45484f',{m:'metal',g:'mira',rr:.4,s:.3}],['r',35.4,19,.8,.9,'#ff4d4d',_E2],['p',[28.5,22.4,30.7,22.4,30.1,25.8,27.9,25.8],K_CACHA,{g:'pis2',s:.3}],
  ['p',[27.7,22.2,30.4,22.4,30.2,24.5,27.9,24.7],P_PIEL,{g:'mano2'}],pxl(27.6,20.5,40.8,20.5,'#5a5a66',1),pxl(30.8,18.9,35.2,18.9,'#6a6d76',1),pxr(44,20.6,.5,1,'#ffd0a0',.8),pxr(31.4,20,.4,.5,'#2a2a32',0),pxr(34.4,20,.4,.5,'#2a2a32',0)])]);
/* granadero: casco, mandil de cuero y lanzagranadas de tambor */
const ENE_GRANADERO=f=>alto2([...RE(PIR2(f,{arma:'nada',sinPanuelo:1}),{[P_CAM]:'#6a6458',[P_CHA]:'#2e2a24'}),...nomb('casco',[
 ['p',[14,5.5,14.3,3,17.4,1.7,20.5,3,21,5.5],'#5a5e4a',{m:'metal',g:'casco',s:1}],['r',13.7,4.7,7.6,1.3,'#4a4e3c',{g:'cascoB',rr:.3,s:.8}],pxl(13.9,4.8,21.2,4.8,'#7a7e6a',1),pxl(15,3,17.3,2.1,'#7a7e6a',.9)]),
 ...nomb('mandil',[['p',[12.6,15,20.8,15,21.2,24.4,12.2,24.4],'#5a3a24',{m:'cuero',g:'man',s:.8}],pxl(12.8,17,20.8,17,'#7a5a3a',.8),pxl(12.4,24,21,24,'#3a2414',.1)]),
 ...nomb('arma',[['p',[24.4,19.8,27,19.2,27,21.6,25.2,22.8],'#6b3d2a',{m:'cuero',g:'culata',s:.3}],['r',26.8,18.9,9.4,2.6,'#2e3036',{g:'lan',rr:.4,s:.3}],['r',35.8,18.5,1.8,3.4,K_ACERO,{g:'boca',rr:.4}],
  ['e',32.8,21.9,2.8,2.8,'#45484f',{g:'tam',s:.3}],['e',32.8,21.9,1.6,1.6,'#5d6068',{g:'tam2'}],['p',[27.7,22.2,30.4,22.4,30.2,24.5,27.9,24.7],P_PIEL,{g:'mano2'}],
  ...[0,1,2,3,4,5].map(i=>{const a=i*Math.PI/3;return pxr(32.8+Math.cos(a)*2.2-.25,21.9+Math.sin(a)*2.2-.25,.5,.5,'#c9a227',1)}),
  pxl(27,19.1,35.8,19.1,'#6a6e78',1),pxl(27,21.3,30,21.3,'#1e2026',.1),pxr(37,19.4,.5,1.6,K_NEG,0),pxr(28.4,19.6,.5,1.2,'#c9a227',.8),pxr(29.6,19.6,.5,1.2,'#c9a227',.8)])]);
/* bruto: el pirata a 1,4 de tamaño, de gris y verde, con hombreras de placa de acero, pequeñas y angulosas */
const ESC_BRUTO=1.4,ESC_OJO=2;
const ENE_BRUTO=f=>{const P=SCN(alto2(RE(PIR2(f),{[P_CAM]:'#6a6a7a',[P_CHA]:'#3a3040',[P_PAN]:'#3a8a4a',[P_PAN2]:'#2a6a3a',[P_PIEL]:'#a87a5a',[P_BAR]:'#2a1a10'})),ESC_BRUTO);
 return conEsc([...P,...nomb('hombreras',[['p',[12,18.2,17.4,17.8,18,20.2,16.6,21,12.2,21.2,11.4,19.6],'#5a5a6a',{g:'hom1',s:.8}],['p',[30,18.2,33,18.4,33.6,20,30,20.2],'#5a5a6a',{g:'hom2',s:.4}],
  pxl(12.2,18.4,17.2,18,'#c8cfe6',1),pxl(30.2,18.4,32.8,18.6,'#c8cfe6',1),pxr(13,19.8,.7,.7,'#2a2f48',0),pxr(16,19.6,.7,.7,'#2a2f48',0)])],P,1)};
/* mete piezas justo antes del grupo de nombre k (para que queden por debajo de él) */
const meteAntes=(P,k,Q)=>{const i=P.findIndex(p=>(p[p.length-1]||{}).k===k);return i<0?[...P,...Q]:[...P.slice(0,i),...Q,...P.slice(i)]};
/* Ojo Rojo, rey pirata: al doble de tamaño. Abrigo largo negro con forro de sangre y ribete dorado, hombreras,
   fajín, tricornio con calavera y pluma, y el ojo encendido en su cuenca, cruzado por una cicatriz */
/* OJO2_P: Ojo Rojo sin ampliar (el de Ojo Rojo reconstruido sale de él); ENE_OJO: al doble de tamaño */
const OJO2_P=f=>{const NEGRO='#241a26',FORRO='#5a1420',sw=f?.7:-.3,d=2,e=d*.75;
 let P=RE(PIR2(f,{sinPanuelo:1,ojo:'rojo',giro:d}),{[P_CAM]:'#8a2030',[P_CHA]:NEGRO,[P_PANT]:'#1a1420'});
 P=sinPieza(P,'ojo');
 /* el faldón de atrás va debajo de todo; los de delante, sobre las piernas y bajo el brazo de delante */
 P=[...nomb('abrigo',[['p',[9,21,24.6,21,26.6,31+sw,22.6,32.6,17+d,30,12.6,32.6,7,31-sw],FORRO,{m:'tela',g:'forro'}]]),...P];
 P=meteAntes(P,'brazoDelante',nomb('abrigo',[
  /* el faldón de delante es ancho y el de atrás estrecho: la abertura queda corrida a la derecha, como el pecho */
  ['p',[9.9,21.2,14.7+d,21.2,13.9+d,26.5,12.4+d,32.8,7.2,31.4-sw,9,25.5],NEGRO,{m:'tela',g:'v',s:1.2}],['p',[19.4+e,21.2,23.8,21.2,24.8,25.6,26.4,31.4+sw,22.6,32.8,20.6+e,26.5],NEGRO,{m:'tela',g:'v',s:1.2}],
  ['p',[11.6,21.9,14,21.9,14.6,27,13,27.8,12.2,25.2],'#b02a3a',{m:'tela',g:'fajin',s:.6}],
  pxl(14.5+d,21.4,12.7+d,32.5,K_ORO,.75),pxl(19.6+e,21.4,22.4,32.5,K_ORO,.75),pxl(7.5,31.2-sw,12.4+d,32.6,K_ORO,.6),pxl(22.7,32.6,26.2,31.2+sw,K_ORO,.6),
  pxl(14.5+d,11.8,14.1+d,21.2,K_ORO,.75),pxl(19+e,11.8,19.3+e,21.2,K_ORO,.75),...[0,1,2,3].map(i=>pxr(13.2+d,13+i*2,.5,.5,K_ORO,1)),...[0,1,2,3].map(i=>pxr(20.2+e,13+i*2,.5,.5,K_ORO,1)),
  pxl(11.2,24,10.4,30,NEGRO,.95),pxl(23,24,23.9,30,NEGRO,.05),
  ['e',11.7,12.2,2.3,1.4,K_ORO,{m:'metal',g:'h1',s:.9}],['e',21.6,11.95,1.6,.7,K_ORO,{g:'h2',s:.3}],...[0,1,2,3].map(i=>pxl(10.2+i*.9,13,10.2+i*.9,14.2,K_ORO,i%2?.6:.95))]));
 return alto2([...P,...nomb('ojo',[pxl(17.9,4.6,18,9.4,'#7a1a2a',.2),['r',16.8,5.9,2.1,2.2,K_NEG,{g:'cuenca',rr:.5}],['r',17.34,6.5,1,1,'#ff3030',_E2],pxl(14.6,5.8,16.8,6.4,K_NEG,0),pxl(18.9,6.4,20.8,6.1,K_NEG,0)]),
  ...nomb('tricornio',[['p',[13,3.8,10.2,1,11.4,5.2],'#c8324e',{m:'tela',g:'pluma'}],
   ['p',[13.6,4.6,21.4,4.6,20.6,1.7,17.5,.6,14.4,1.7],'#1a1020',{m:'cuero',g:'tri',s:1}],['p',[11.6,4.9,16.2,3.2,24.2,4.5,23.2,6.1,12.6,6.1],'#1a1020',{m:'cuero',g:'triAla',s:1}],
   ['e',18,2.9,1,.85,'#e6e9f5',{g:'cal'}],pxl(12.2,5.7,23.2,5.6,K_ORO,.8),pxl(12.6,5,16.2,3.5,K_ORO,.8),pxl(16.4,3.5,23.6,4.6,K_ORO,.6),pxl(14.8,1.9,17.4,1,'#3a2a3a',1),pxr(17.6,2.7,.33,.33,K_NEG,0),pxr(18.2,2.7,.33,.33,K_NEG,0),
   pxl(12.6,3.6,10.8,1.6,'#ff7a8a',.9)])])};
const ENE_OJO=f=>SCN(OJO2_P(f),ESC_OJO);
/* [ancho, alto, dibujo] de cada uno */
const ENE2={pir:[CW2,CH2,ENE_PIR],tir:[CW2,CH2,ENE_TIR],escudero:[CW2,CH2,ENE_ESCUDERO],cura:[CW2,CH2,ENE_CURA],franco:[46,CH2,ENE_FRANCO],granadero:[CW2,CH2,ENE_GRANADERO],
 bruto:[Math.ceil(CW2*ESC_BRUTO),Math.ceil(CH2*ESC_BRUTO),ENE_BRUTO],ojo:[CW2*ESC_OJO,CH2*ESC_OJO,ENE_OJO]};
