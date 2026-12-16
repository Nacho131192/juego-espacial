/* Campaña del Leviatán · fase 0: bocetos de enemigos y jefes para elegir antes de implementar.
   Mismas primitivas que el juego (gfx.js): ['r',x,y,w,h,col] ['p',[x,y,...],col] ['e',cx,cy,rx,ry,col] ['l',x1,y1,x2,y2,grosor,col]
   {g:'x'} junta piezas sin contorno, {glow:1} es una luz, {t:0..1} tono fijo; DT([...]) es el detalle fino.
   Personas mirando a la derecha (como el pirata); naves y criaturas grandes con el morro hacia abajo (como la fragata y el Acorazado).
   Los balleneros usan un color de facción (LB1/LB2) que el catálogo cambia con las paletas de LV_PALETAS.
   Lenguaje del Leviatán (como la Ballena del vacío y sus cazas): hueso, piel clara y ojos azules que brillan. */

/* ---------- colores ---------- */
const LB1='#d4a62a',LB2='#a87e1c';/* color de facción: impermeable (cambia con la paleta) */
const LPAN='#2e3a40',LCUE='#5a3a24',LHIE='#4a4e56',LHIE2='#2a2c32',LACE='#c8ccd4',LHU='#e2d8c0',LHU2='#b8ab8a',LLAM='#ffcf5a',LCAB='#8a7a5a',LMAD='#6b4a30';
const LPIEL='#d49a6a',LOJO='#7fe3ff',LCAR1='#c9c1aa',LCAR2='#b5ad95',LCAR3='#a89e86',LCAR4='#d8d0ba',LSANG='#7fe3ff';
const LV_PALETAS={
 impermeable:{n:'Impermeable amarillo',d:'Hule amarillo de pescador: se ve de lejos sobre los fondos fríos.',m:{}},
 oxido:{n:'Óxido y cuero',d:'Naranja quemado y cuero: gente de chatarra y grasa.',m:{[LB1]:'#a85a32',[LB2]:'#7a3e22'}},
 alquitran:{n:'Alquitrán y hueso',d:'Hule negro y trofeos de hueso: los más siniestros.',m:{[LB1]:'#3e434a',[LB2]:'#2a2d33'}}};

/* ---------- piezas comunes ---------- */
/* el pirata sin pañuelo ni parche, para ponerle otra cabeza */
const cabezaLimpia=P=>[...P.filter(p=>!(p[0]==='p'&&(p[2]==='#c8324e'||p[2]==='#a8283e'))&&!(p[0]==='l'&&(p[6]==='#7a1a2a'||(p[1]===9.4&&p[2]===5)))&&!(p[0]==='r'&&((p[5]==='#ffffff'&&p[2]<5)||(p[1]===10.4&&p[2]===6.2)))),
 ['r',11.2,6.3,.9,1,DARK,{t:0}]];
/* ballenero base: abrigo de hule del color de facción y pantalón oscuro */
const BALL=(f,m={})=>RE(cabezaLimpia(sinEspada(PIR(f))),{'#e6e0d0':LB1,'#7a5034':LB2,'#3a2c44':LPAN,...m});
/* sueste: sombrero de hule con ala caída por detrás */
const SUESTE=(c=LB1,c2=LB2)=>[['e',13,3.8,4.2,3,c],['p',[6.2,5.2,19.8,5.4,20.8,7,13,6.4,6,7.6],c2],['p',[6,5.6,9.4,5.6,9,11,6,10],c],
 ...DT([['l',9.4,2.6,12,1.2,.5,'#fff0b0',.9],['l',6.6,5.5,19.6,5.7,.5,'#fff0b0',.6]])];
const arpon=(x,y,col=LACE)=>[['p',[x,y-1.3,x+5.5,y,x,y+1.3],col],...DT([['l',x+1,y-1.1,x+2.4,y-2.6,.5,col,1],['l',x+1,y+1.1,x+2.4,y+2.6,.5,col,1]])];
const dientesCirc=(cx,cy,r,n,col,t=1)=>Array.from({length:n},(_,i)=>{const a=i*2*Math.PI/n;return['p',[cx+Math.cos(a-.2)*r,cy+Math.sin(a-.2)*r,cx+Math.cos(a)*(r+1.6),cy+Math.sin(a)*(r+1.6),cx+Math.cos(a+.2)*r,cy+Math.sin(a+.2)*r],col]});
const pezHueso=(x,y,k=1,ojo=LOJO)=>[['p',[x-2.4*k,y-1.6*k,x,y,x-2.4*k,y+1.6*k],LHU2],['l',x,y,x+6*k,y,.7,LHU],
 ...[1.5,3,4.5].map(d=>['l',x+d*k,y-1.8*k,x+d*k,y+1.8*k,.5,LHU]),['p',[x+5.6*k,y-1.7*k,x+9*k,y,x+5.6*k,y+1.7*k],LHU],['e',x+6.9*k,y-.3*k,.6,.6,ojo,{glow:1}]];
const costilla=(cx,y,an,caida,gr,col)=>[['l',cx,y,cx-an*.6,y+caida*.4,gr,col],['l',cx-an*.6,y+caida*.4,cx-an,y+caida,gr,col],['l',cx,y,cx+an*.6,y+caida*.4,gr,col],['l',cx+an*.6,y+caida*.4,cx+an,y+caida,gr,col]];
const ondaL=(x,y,len,amp,n,gr,col)=>{const L=[];let px=x,py=y;for(let i=1;i<=n;i++){const ny=y+len*i/n,nx=x+Math.sin(i*1.3)*amp;L.push(['l',px,py,nx,ny,gr,col]);px=nx;py=ny}return L};
const torretaB=(x,y)=>[['e',x,y,3.4,3.4,LHIE2],['e',x,y,2.2,2.2,LHIE],['r',x-.6,y+1,1.2,5,LACE],['e',x,y,.9,.9,'#ff5a3a',{glow:1}]];
const motorB=(x,w=6)=>[['r',x,0,w,5,GM3],['r',x+1,.4,w-2,1.6,ENG,{glow:1}]];

/* ---------- enemigos ---------- */
const LV_ENEMIGOS={
/* ===== balleneros (personas) ===== */
arponero:{n:'Arponero',grupo:'Balleneros',rol:'A distancia. Su arpón te engancha y te arrastra hacia él.',tipo:'persona',alts:[
 {id:'A',t:'Cañón al hombro',d:'Sueste y hule; un cañón arponero al hombro y el rollo de cable a la espalda.',w:37,h:35,P:f=>[
  ['e',5,17,3.4,4.4,LCAB],['e',5,17,1.8,2.6,LPAN],
  ...BALL(f),...SUESTE(),
  ['r',6,10.6,22,2.8,LHIE],['r',4.4,10.2,4,3.6,LCUE],['r',27,10.8,2.4,2.4,LHIE2],['r',12,13.4,2,3,LHIE2],['r',21,9.6,2.4,1.2,LLAM,{glow:1}],
  ...arpon(29.4,12.2),['e',19.6,14.2,1.5,1.5,LPIEL],
  ...DT([['l',6,10.8,27,10.8,.5,'#8a8f98',1],['l',5,13,8,11.6,.5,LCAB,.8],['r',14,11.6,.5,.5,'#8a8f98',1],['r',18,11.6,.5,.5,'#8a8f98',1]])]},
 {id:'B',t:'Escafandra',d:'Casco de buzo de latón, botella de aire y un fusil arponero con carrete a la cadera.',w:37,h:35,P:f=>[
  ['r',1.6,11.4,4.4,10,'#5a6068'],['e',3.8,11.4,2.2,1.2,'#6a7078'],
  ...BALL(f),
  ['r',8.4,10.6,9.4,2.6,'#5e4a32'],['e',13,7,5.4,5.4,'#8c6c44'],['e',14.8,7.4,3.3,3.3,'#5e4a32'],['e',14.8,7.4,2.5,2.5,GLASS],['e',14.2,6.6,.8,.8,LOJO,{glow:1}],
  ['l',6,13,9,10.5,.9,LHIE2],
  ['r',12,19.6,18,2.2,'#3a3e46'],['e',15,22.2,3,3,LCAB],['e',15,22.2,1.4,1.4,LHIE2],...arpon(30,20.7),['e',20.6,22.8,1.6,1.6,LPIEL],
  ...DT([['l',9,4,12,2,.5,'#d8b878',.9],...[0,1,2,3,4,5].map(i=>{const a=i*Math.PI/3;return['r',14.8+Math.cos(a)*2.9-.25,7.4+Math.sin(a)*2.9-.25,.5,.5,'#c8a870',1]}),['l',12,19.8,30,19.8,.5,'#7a7e88',1],['r',2,14,3.6,.5,'#2a2c32',.1],['r',2,18,3.6,.5,'#2a2c32',.1]])]},
 {id:'C',t:'Lanza de hueso',d:'Capucha y hombrera de hueso de leviatán; arroja un arpón de hueso atado a una cuerda.',w:29,h:35,P:f=>[
  ['e',7.4,15,3,3,LCAB],['e',7.4,15,1.6,1.6,LPAN],
  ...BALL(f,{'#e6e0d0':LCUE,'#7a5034':LB1}),
  ['p',[8.6,10,8.8,3.6,13,1.2,17.2,3.6,17.6,10,16.4,6.2,9.8,6.2],LB2],['p',[8.8,6,9,3.6,13,1.4,13,6],LB1],
  ['p',[17,12.4,22.6,11.8,22.2,15,17.4,15.4],LHU],['p',[17.6,12.4,18.4,9.4,19.4,12.2],LHU2],['p',[20,12,21.2,9,22,11.9],LHU2],
  ['l',21,31,24,6.4,.9,LMAD],['p',[22.4,6.8,24.4,0,26,6.6],LHU],['e',20.6,22.8,1.6,1.6,LPIEL],
  ...DT([['l',23,4,22,6,.5,LHU2,1],['l',25.4,4,26.6,6,.5,LHU2,1],['l',8,17,21.6,26,.5,LCAB,.8],['l',17.6,12.6,21.4,12.6,.5,'#8a7e66',.2],['l',18,13.6,21,13.6,.5,'#8a7e66',.2],['l',10,7,12,6.2,.5,'#1a1020',.1]])]}]},
despiezador:{n:'Despiezador',grupo:'Balleneros',rol:'Cuerpo a cuerpo, con sierra: carga y corta.',tipo:'persona',alts:[
 {id:'A',t:'Sierra de cadena',d:'Mandil, gorro de lana y una sierra de cadena de despiece con el motor humeando.',w:37,h:35,P:f=>[
  ...BALL(f),['p',[7,14,19,14,19.6,26,6.4,26],'#6a5e52'],['e',13,4.4,4.2,3,'#3a4a50'],['r',8.8,5,8.4,1.4,'#2e3a40'],
  ['r',15,17.4,8,5.4,LHIE],['r',16,18,4,2,LB1],['p',[22.4,18,34.6,14.6,35.6,16.8,23,21.6],LACE],['e',20.6,22.8,1.6,1.6,LPIEL],['e',16,16.4,1.2+f*.4,1,'#9a9aa0',{t:.7}],
  ...DT([...[0,1,2,3,4,5].map(i=>['p',[23.6+i*2,17.6-i*.55,24.6+i*2,16.2-i*.55,25.6+i*2,17.3-i*.55],'#ffffff',.9]),['l',23,21,35,17,.5,'#6a6e76',.2],['l',8,18,18,18,.5,'#4a4038',.15],['l',9,22,17,22,.5,'#4a4038',.15]])]},
 {id:'B',t:'Pala de desollar',d:'Máscara de cuero con gafas y una pala de hoja curva en una pértiga larga.',w:35,h:35,P:f=>[
  ...BALL(f),['r',9.6,6,7.2,2,LHIE2],['e',11.8,7,1,1,LLAM,{glow:1}],['e',15,7,1,1,LLAM,{glow:1}],['p',[10,8.6,16.6,8.6,16,11.6,13,12.4,10.4,11.6],LCUE],
  ['l',6,31,28,6.6,1,LMAD],['p',[26,6.4,29,1.6,33.6,1,34.6,4.4,31,4.2,28.6,8.4],LACE],['e',20.6,22.8,1.6,1.6,LPIEL],
  ...DT([['l',29.4,1.8,33.4,1.4,.5,'#ffffff',1],['l',28.8,7.6,31.2,4.6,.5,'#6a6e76',.3],['l',10.4,10,15.6,10,.5,'#3a2818',.2],['r',8,18,.5,.5,'#c8c0b0',1]])]},
 {id:'C',t:'Brazo-sierra',d:'Le cambiaron el brazo por un disco de sierra de pistón. Gafas de soldador.',w:34,h:35,P:f=>[
  ...BALL(f),['r',10,5.6,6.8,2,LHIE2],['e',12,6.6,1.1,1.1,'#ff9a3c',{glow:1}],['e',15,6.6,1.1,1.1,'#ff9a3c',{glow:1}],
  ['r',17.4,12,6.4,6,LHIE],['l',21,16,25.4,21,2.6,'#3a3e46'],['e',27.6,23.4,5,5,LACE],['e',27.6,23.4,3.2,3.2,'#9aa0aa'],['e',27.6,23.4,1.4,1.4,LHIE2],
  ...dientesCirc(27.6,23.4,4.6,10,'#e8ecf0'),
  ...DT([['l',18,12.4,23.4,12.4,.5,'#8a8f98',1],['r',19,14,.6,.6,'#c8cfd8',1],['r',22,14,.6,.6,'#c8cfd8',1],['l',24.6,20,26,18.4,.5,'#8a8f98',.9],['l',25,21.6+f,30,25.6-f,.5,'#ffffff',.9]])]}]},
gasero:{n:'Gasero',grupo:'Balleneros',rol:'Lanza nubes de gas que entorpecen y frenan.',tipo:'persona',alts:[
 {id:'A',t:'Tanques',d:'Máscara antigás de filtro y dos tanques a la espalda unidos a una boquilla.',w:31,h:35,P:f=>[
  ['r',1.6,11,3.6,12,'#6a7048'],['r',4.6,11,3.6,12,'#5a6040'],['e',3.4,11,1.8,1,'#8a9060'],['e',6.4,11,1.8,1,'#7a8050'],
  ...BALL(f),...SUESTE(),['e',14.8,9.2,2.6,2.2,'#3a3e46'],['e',17,10.2,1.6,1.6,'#6a7048'],['e',11.6,7,1.1,1.1,'#9fff6a',{glow:1}],['e',14.8,7,1.1,1.1,'#9fff6a',{glow:1}],
  ['l',7,15,19,22.4,.9,LHIE2],['r',19.6,21,8,2,LHIE],['e',28.6,22,1.4,1.4,'#c8ff9a',{glow:1}],['e',20.6,22.8,1.6,1.6,LPIEL],
  ...DT([['r',2,14,6.4,.6,'#c9a227',1],['r',2,19,6.4,.6,'#c9a227',1],['e',17,10.2,.8,.8,'#2a2c32',.2],['l',19.6,21.2,27.6,21.2,.5,'#7a7e88',1]])]},
 {id:'B',t:'Incensario',d:'Burla a los Cantores: máscara de pico de hueso y un incensario que suelta gas al balancearse.',w:33,h:35,P:f=>[
  ...BALL(f,{'#e6e0d0':'#4a3a5a','#7a5034':LB1}),['p',[8.6,10,8.8,3.6,13,1.2,17.2,3.6,17.6,10,16.4,6.2,9.8,6.2],LB2],
  ['p',[15,6.8,22.4,9.6,15,10.6],LHU],['e',13.6,7.4,1,1,'#9fff6a',{glow:1}],
  ['l',20.6,23,23.6+f*2,29,.5,LCAB],['e',23.6+f*2,30.2,2.8,2.2,'#8c6c44'],['r',21.6+f*2,29,4,.8,'#5e4a32'],
  ['e',26.4+f*2,26,2.4,1.8,'#9fbf6a',{t:.75}],['e',28.6+f,22.6,1.8,1.3,'#9fbf6a',{t:.85}],['e',20.6,22.8,1.6,1.6,LPIEL],
  ...DT([['l',15.6,7.2,22,9.6,.5,'#ffffff',.9],['r',23+f*2,30.6,1,.6,'#c8ff9a',1],['r',24.6+f*2,30.6,1,.6,'#c8ff9a',1],['r',11.5,14,1,6,LHU,1],['r',10,16,4,1,LHU,1]])]},
 {id:'C',t:'Vejiga de leviatán',d:'Carga a la espalda una vejiga de leviatán llena de gas y la vacía con un fuelle.',w:31,h:35,P:f=>[
  ['e',5,14,5.2,6.4,'#7a8a4a'],['e',4.2,12.6,3,3.8,'#a8c060',{t:.75}],...costilla(5,8.4,4.4,9,.7,LHU),
  ...BALL(f),['e',13,4.4,4.2,3,LB2],['r',8.8,5,8.4,1.4,LB1],['l',8,9.6,13.4,10.2,.9,'#5a4a3a'],['e',14.4,10,1.2,1,'#3a3e46'],
  ['p',[18,18.6,25.6,16.6,27,24,18,24],LMAD],['p',[19,19.4,25,18,25.6,23,19,23],'#8a6a44'],['r',26.6,19.4,3,1.6,LHIE],['e',29.8,20.2,1.2,1.2,'#c8ff9a',{glow:1}],['e',20.6,22.8,1.6,1.6,LPIEL],
  ...DT([['l',19,21,25.4,20,.5,'#4a3220',.2],['l',3,10,4,16,.5,'#e0f0b0',.8],['r',2,18,.6,.6,'#c8ff9a',1]])]}]},
/* ===== balleneras (naves del combate espacial, morro abajo) ===== */
ballenera:{n:'Ballenera',grupo:'Balleneros',rol:'Nave con cañón arponero: te engancha y tira de ti en el combate espacial.',tipo:'nave',alts:[
 {id:'A',t:'Chalupa',d:'Casco largo y estrecho, cañón arponero en la proa y un tambor de cable en medio.',w:54,h:51,P:()=>[
  ...motorB(20),...motorB(28),
  ['l',18,22,8,28,1.4,LHIE],['l',36,22,46,28,1.4,LHIE],['e',7,30,3,6,'#5a4a3a'],['e',47,30,3,6,'#4a3c30'],['e',7,26,1,1,LLAM,{glow:1}],['e',47,26,1,1,LLAM,{glow:1}],
  ['p',[19,3,35,3,38,14,36,36,27,46,18,36,16,14],'#6a5a48',{g:'h'}],['p',[27,3,35,3,38,14,36,36,27,46],'#5a4c3e',{g:'h'}],
  ['r',21,8,12,5,'#3a3e46'],['r',22.4,9.4,9,1.8,GLASS],['e',27,24,5,5,'#5a4a36'],['e',27,24,3.2,3.2,LCAB],['e',27,24,1.2,1.2,LHIE2],
  ['r',25.4,38,3.2,9,LHIE2],['p',[25,46,27,51,29,46],LACE],
  ...DT([['l',19,3,16,14,.5,'#a89880',.95],['l',16,14,18,36,.5,'#9a8a74',.85],['l',18,36,27,46,.5,'#9a8a74',.8],...[0,1,2,3].map(i=>['l',17.6,16+i*5,36.4,16+i*5,.6,LB1,.9]),
   ...[0,1,2,3].map(i=>['r',23+i*2.2,9.8,1,.7,'#ffe0a0',1]),['l',27,29,27,38,.5,LCAB,.8],['l',20,30,22,33,.5,RUST,.5],['l',33,10,35,14,.5,RUST,.45]])]},
 {id:'B',t:'Arrastrera',d:'Casco ancho con dos brazos de garra delante y un cabrestante en el lomo.',w:54,h:51,P:()=>[
  ...motorB(15),...motorB(24),...motorB(33),
  ['p',[15,30,7,42,10,50,18,40],LHIE,{g:'bl'}],['p',[39,30,47,42,44,50,36,40],'#3e4248',{g:'br'}],['p',[7,42,3,50,10,49],LACE],['p',[47,42,51,50,44,49],LACE],
  ['p',[12,4,42,4,46,16,44,30,35,37,19,37,10,30,8,16],'#5a5048',{g:'h'}],['p',[27,4,42,4,46,16,44,30,35,37,27,37],'#4c443e',{g:'h'}],
  ['r',21,17,12,9,LHIE2],['e',27,21.6,4,3.4,LCAB],['r',22,7,10,4,'#3a3e46'],['r',23.4,8.2,7,1.6,GLASS],
  ...torretaB(14,22),...torretaB(40,22),
  ...DT([['l',12,4,8,16,.5,'#a89880',.95],['l',8,16,10,30,.5,'#9a8a74',.85],['l',10,30,19,37,.5,'#9a8a74',.8],['l',10,42,44,42,.5,LCAB,.7],['l',27,25,27,42,.5,LCAB,.8],
   ...[0,1,2,3,4].map(i=>['l',13+i*7,31.6,15+i*7,34,.8,LB1,.9]),['l',23,21.6,31,21.6,.5,'#6a5a40',.3],['r',8,40,1,1,'#ff5a4a',1],['r',45,40,1,1,'#6aff9a',1]])]},
 {id:'C',t:'Costillar',d:'Casco armado sobre costillas de leviatán, con placas oxidadas entre los huesos.',w:54,h:51,P:()=>[
  ...motorB(19,5),...motorB(30,5),
  ['p',[16,6,38,6,44,20,40,38,27,46,14,38,10,20],'#4a3a30',{g:'h'}],['p',[27,6,38,6,44,20,40,38,27,46],'#3e3028',{g:'h'}],
  ...[0,1,2,3,4].flatMap(i=>costilla(27,9+i*6.6,15-Math.abs(i-1.6)*2.4,5,1.3,LHU)),['r',25.6,4,2.8,44,LHU],
  ['e',27,7,3.6,2.4,'#3a3e46'],['r',25,6.4,4,1.2,GLASS],['r',25.6,40,2.8,7,LHIE2],['p',[25.4,46,27,51,28.6,46],LACE],
  ['e',13,24,1.1,1.1,LLAM,{glow:1}],['e',41,24,1.1,1.1,LLAM,{glow:1}],
  ...DT([['l',26,4,26,47,.5,'#fff8e8',.9],['l',16,6,10,20,.5,'#7a6250',.9],...[0,1,2,3].map(i=>['r',17+i*6,13+i*5,2,1.4,RUST,.5]),['l',14,30,20,28,.5,'#2a2018',.15],['l',40,30,34,28,.5,'#2a2018',.15]])]}]},
/* ===== fauna del leviatán ===== */
remora:{n:'Rémora',grupo:'Fauna del leviatán',rol:'Se pega a ti y te drena la vida hasta que la arrancas.',tipo:'bicho',alts:[
 {id:'A',t:'Pez ventosa',d:'Pez plano con un disco de ventosa en el lomo.',w:27,h:15,P:f=>[
  ['p',[1,4+f,6,7.6,1,11+f],'#5e6c72'],['e',14,8,10,4.2,'#7a8a8e',{g:'c'}],['e',14,9.6,8,2,'#a8b4b4',{g:'c',t:.6}],['e',15,4,6.4,2,'#b08a8a'],
  ['p',[12,11,9,14,15,12],'#5e6c72'],['e',21.4,7.2,1,1,LOJO,{glow:1}],
  ...DT([...[0,1,2,3,4,5,6].map(i=>['l',10+i*1.6,2.6,10+i*1.6,5.4,.5,'#6a4a4a',.15]),['l',23,9,24.6,8.6,.5,'#2a2420',.1],['l',6,6,20,4.6,.5,'#c8d4d4',.9]])]},
 {id:'B',t:'Lamprea',d:'Gusano largo con la boca redonda llena de dientes.',w:30,h:17,P:f=>[
  ...[0,1,2,3,4,5].map(i=>['e',3+i*3.6,9+Math.sin(i*.9+f*1.6)*1.8,3,2.8,'#6e7a6a',{g:'c'}]),['e',25,8,3.6,3.8,'#8a9a84'],['e',25.8,8,2.4,2.6,'#3a1a1a'],
  ...dientesCirc(25.8,8,1.6,8,LHU),['e',22.6,5.6,.8,.8,LOJO,{glow:1}],
  ...DT([...[0,1,2,3,4].map(i=>['r',4+i*3.6,7.4+Math.sin(i*.9+f*1.6)*1.8,1,.6,'#a8b8a0',.9])])]},
 {id:'C',t:'Garrapata ventosa',d:'Disco carnoso con seis tentáculos acabados en ventosa.',w:23,h:19,P:f=>[
  ...[0,1,2,3,4,5].flatMap(i=>{const a=i*Math.PI/3+f*.2,x=11.5+Math.cos(a)*9,y=9.5+Math.sin(a)*7;return[['l',11.5,9.5,x,y,1.4,'#7a5a6a'],['e',x,y,1.3,1.3,'#c89aa8']]}),
  ['e',11.5,9.5,7,5.4,'#8a6a7a'],['e',11.5,10,2.6,2,'#3a1a2a'],['e',9,7,.8,.8,LOJO,{glow:1}],['e',14,7,.8,.8,LOJO,{glow:1}],
  ...DT([['l',6,7,9,5,.5,'#c8a8b8',.9],...dientesCirc(11.5,10,1.6,6,'#e8d0d8')])]}]},
cria:{n:'Cría',grupo:'Fauna del leviatán',rol:'Leviatán joven: lento y con mucha vida. Si muere, la manada se enfada.',tipo:'bicho',alts:[
 {id:'A',t:'Cría de piel clara',d:'Cabezona, aletas cortas y ojos azules: la Ballena del vacío en pequeño.',w:35,h:21,P:f=>[
  ['p',[2,5+f,8,10,2,15-f,5,10],LCAR3],['e',16,10.6,11,6.4,LCAR1,{g:'c'}],['e',25,10,7,6,LCAR4,{g:'c'}],['p',[14,14,10,20,19,15.6],LCAR3],
  ['e',27.4,8.4,1.4,1.4,LOJO,{glow:1}],['r',27,12.6,5,.8,'#5a4030'],
  ...DT([...[0,1,2,3].map(i=>['l',12+i*4,14.6,13+i*4,16,.5,'#8e8670',.25]),['l',10,5.6,24,4.6,.5,'#f0ead8',.95],...[[12,7],[17,6],[22,6]].map(([x,y])=>['e',x,y,.5,.5,LOJO,1])])]},
 {id:'B',t:'Cría acorazada',d:'Piel más oscura, placas de hueso en el lomo y un cuerno corto.',w:36,h:21,P:f=>[
  ['p',[2,5+f,8,10,2,15-f,5,10],'#8e8670'],['e',16,11,11,6,LCAR3,{g:'c'}],['e',25,10.6,7,5.6,LCAR2,{g:'c'}],['p',[14,14,10,20,19,15.6],'#8e8670'],
  ...[0,1,2,3,4].map(i=>['e',10+i*4,5.4-Math.sin(i*.8)*.6,2.4,1.6,'#ece6da']),['p',[29.6,7,35,4.6,31.6,9.6],LHU],
  ['e',27.4,9.2,1.3,1.3,LOJO,{glow:1}],['r',27,13,5,.8,'#4a3428'],
  ...DT([...[0,1,2,3,4].map(i=>['l',8.6+i*4,5.4,11.4+i*4,5.4,.5,'#a89e86',.2]),['l',30,7.4,34,5.2,.5,'#ffffff',.9]])]},
 {id:'C',t:'Recién nacida',d:'Translúcida: se le ven los huesos y un corazón azul que late.',w:35,h:21,P:f=>[
  ['p',[2,5+f,8,10,2,15-f,5,10],'#6aa8b4',{t:.55}],['e',16,10.6,11,6.4,'#8ac8d0',{g:'c',t:.55}],['e',25,10,7,6,'#a8dce2',{g:'c',t:.6}],['p',[14,14,10,20,19,15.6],'#6aa8b4',{t:.5}],
  ['e',18,10.6,2.4+f*.4,2+f*.3,LSANG,{glow:1}],['e',27.4,8.4,1.4,1.4,'#ffffff',{glow:1}],
  ...DT([['l',6,10,28,10,.5,'#e8fbff',.95],...[0,1,2,3,4,5].map(i=>['l',9+i*3,10,9.6+i*3,14,.5,'#e8fbff',.8]),...[0,1,2,3,4,5].map(i=>['l',9+i*3,10,9.6+i*3,6.4,.5,'#e8fbff',.8])])]}]},
parasito:{n:'Parásito',grupo:'Fauna del leviatán',rol:'Pequeño y rápido; sale de los leviatanes en grupo.',tipo:'bicho',alts:[
 {id:'A',t:'Garrapata hinchada',d:'Bebe sangre de leviatán: sus venas brillan azules.',w:25,h:19,P:f=>[
  ...[[8,6],[11,5],[14,6],[8,13],[11,14],[14,13]].map(([x,y],i)=>['l',x,y,x+(i%3-1)*3,y<9?y-4+f*(i%2?1:-1):y+4+f*(i%2?-1:1),1,'#3a2228']),
  ['e',11,9.5,7,5.6,'#6a3a40'],['e',9.6,8,3,2,'#8a5a60',{t:.8}],['e',19,9.5,2.8,2.2,'#3a2228'],['l',21,8.4,23.4,7,.7,'#3a2228'],['l',21,10.6,23.4,12,.7,'#3a2228'],
  ...DT([['l',6,9.6,16,9.6,.5,LSANG,1],['l',8,7,10,12,.5,LSANG,.9],['l',13,7,12,12,.5,LSANG,.9],['r',19.6,8.6,.6,.6,'#ff9a6a',1]])]},
 {id:'B',t:'Racimo de gusanos',d:'Un bulto de carne del que asoman tres gusanos que muerden.',w:23,h:21,P:f=>[
  ['e',11.5,16,9,4.4,'#8a5a5a'],
  ...[[5,0],[11.5,1],[18,2]].flatMap(([x,k])=>{const s=Math.sin(k+f*1.5)*1.6;return[['l',x,15,x+s,10,1.6,'#c8a088'],['l',x+s,10,x-s*.5,5.4-k*.4,1.4,'#c8a088'],['e',x-s*.5,4.8-k*.4,1.4,1.4,'#e0b8a0'],['e',x-s*.5,4.4-k*.4,.6,.6,LSANG,{glow:1}]]}),
  ...DT([['l',4,15,19,15,.5,'#5a3434',.15],['l',6,17,9,16,.5,'#b08080',.8]])]},
 {id:'C',t:'Pólipo flotante',d:'Bulbo que flota con tentáculos colgando y puntas que brillan.',w:21,h:23,P:f=>[
  ...[4,7.4,10.5,13.6,17].flatMap((x,i)=>ondaL(x,9,12,.8+f*.4,4,.8,'#6a5a7a')),...[4,7.4,10.5,13.6,17].map((x,i)=>['e',x+Math.sin(5.2)*.8,21,.7,.7,'#c79bff',{glow:1}]),
  ['e',10.5,8,7,6.4,'#7a6a8a'],['e',9,6,3,2.4,'#9a8aaa',{t:.8}],['e',10.5,9,2,1.6,LSANG,{glow:1}],
  ...DT([['l',4,8,17,8,.5,'#5a4a6a',.15],['l',6,4,9,2.4,.5,'#c8b8d8',.9]])]}]},
peces:{n:'Banco de peces de hueso',grupo:'Fauna del leviatán',rol:'Enjambre: muchos, flojos, y atacan en oleadas.',tipo:'bicho',alts:[
 {id:'A',t:'Espinas',d:'Esqueletos de pez con la cabeza de hueso y un ojo azul.',w:31,h:21,P:f=>[...pezHueso(5,5+f*.6,1),...pezHueso(17,9-f*.6,1),...pezHueso(7,16+f*.4,1)]},
 {id:'B',t:'Puntas de flecha',d:'Cráneos alargados como flechas, con mandíbula dentada.',w:31,h:21,P:f=>[
  ...[[4,5,f*.6],[16,10,-f*.6],[5,16,f*.4]].flatMap(([x,y,d])=>[['p',[x,y+d-2,x+10,y+d,x,y+d+2],LHU],['p',[x+3,y+d+.6,x+9,y+d+.4,x+3,y+d+2.2],LHU2],['p',[x-3,y+d-1.4,x,y+d,x-3,y+d+1.4],LHU2],['e',x+6,y+d-.5,.6,.6,LOJO,{glow:1}],
   ...DT([['l',x+3.4,y+d+.8,x+8.4,y+d+.6,.5,'#5a4a3a',.1]])])]},
 {id:'C',t:'Anguila de hueso',d:'Una sola anguila larga hecha de vértebras, con las mandíbulas abiertas.',w:33,h:17,P:f=>{const L=[],y=k=>8.5+Math.sin(k*.5+f*1.4)*3;
  for(let i=0;i<11;i++){const x=2+i*2.4;L.push(['l',x,y(i),x+2.4,y(i+1),.9,LHU],['l',x+1.2,y(i+.5)-1.8,x+1.2,y(i+.5)+1.8,.5,LHU2])}
  return[...L,['p',[28,y(11)-2.6,33,y(11)-3.6,30,y(11)],LHU],['p',[28,y(11)+2.4,33,y(11)+3.4,30,y(11)],LHU2],['e',28.4,y(11)-1.4,.7,.7,LOJO,{glow:1}]]}}]}};

/* ---------- lugartenientes y jefes ---------- */
/* capitana: el pirata sin barba, con melena y coleta */
const CAPITANA=(f,m={})=>[['e',13,7.2,4.3,4.6,'#2a1a14'],['p',[9,7,5.6,10,5,15.6,8,12],'#2a1a14'],...RE(sinBarba(cabezaLimpia(sinEspada(PIR(f)))),{'#e6e0d0':LB1,'#7a5034':LB2,'#3a2c44':LPAN,...m})];
/* Ojo Rojo sin la espada (para darle otra arma) */
const ojoSinEspada=f=>OJO(f).filter(p=>!(p[0]==='p'&&(p[2]==='#dfe4f3'||p[2]===AU))&&!(p[0]==='l'&&p[1]===46.4));
const LV_JEFES={
arponero_mayor:{n:'El arponero mayor',grupo:'Lugarteniente · sector 1',rol:'Lugarteniente del sector 1. Lanza varios arpones y te arrastra a su terreno.',tipo:'persona',alts:[
 {id:'A',t:'Gigante del cañón',d:'Un arponero el doble de grande, con el cañón al hombro y tres arpones de repuesto a la espalda.',w:64,h:56,P:f=>T(SC([
  ...[1.4,3.4,5.4].flatMap(x=>[['l',x,24,x+1.4,4,.8,LMAD],['p',[x+.4,4.4,x+1.6,.6,x+2.6,4.2],LACE]]),...LV_ENEMIGOS.arponero.alts[0].P(f),
  ['e',13,17,2,2,LHU],['r',11.6,15.6,2.8,.8,LHU2]],1.55),3,0)},
 {id:'B',t:'Arnés de tres arpones',d:'Escafandra pesada y un arnés con dos lanzadores más sobre los hombros.',w:64,h:56,P:f=>T(SC([
  ...LV_ENEMIGOS.arponero.alts[1].P(f),['r',3,3,3,8,LHIE],['r',2.4,9,4.2,3,LHIE2],['r',18.6,4,8,2.4,LHIE],['p',[26.6,3.6,31,5.2,26.6,6.8],LACE],['p',[3,3.4,4.5,-.4,6,3.4],LACE],
  ...DT([['l',4.5,11,9,14,.5,LHIE2,.2],['l',18,6,17,11,.5,LHIE2,.2],['r',19,4.2,7,.5,'#8a8f98',1]])],1.55),3,0)},
 {id:'C',t:'Veterano de hueso',d:'Barba blanca, collar de dientes de leviatán y un arpón de hueso enorme.',w:50,h:56,P:f=>T(SC([
  ...RE(LV_ENEMIGOS.arponero.alts[2].P(f),{'#3a2418':'#d8d0c0','#24140c':'#a8a090'}),['p',[9.6,8.6,16.4,8.6,16,13,13,14.4,10,13],'#d8d0c0'],
  ...[0,1,2,3,4].map(i=>['p',[9.4+i*1.4,12.6,10+i*1.4,14.6,10.6+i*1.4,12.6],LHU]),['l',25,31,27.4,2,1.1,LMAD],['p',[25.8,3,27.6,-4,29.4,3],LHU]],1.55),3,6)}]},
capitana:{n:'La capitana ballenera',grupo:'Jefa · sector 1 · perseguidora',rol:'Jefa del sector 1 y cabeza de la flota que te persigue.',tipo:'persona',alts:[
 {id:'A',t:'Gabán y lanza',d:'Gabán largo de hule, sombrero de capitana con hueso y una lanza-arpón.',w:64,h:78,P:f=>T(SC([
  ...CAPITANA(f),['p',[5.5,20,10,20,9,31,4,31],LB2],['p',[16,20,20.6,20,22,31,17,31],LB2],['r',5.5,21.5,15,2,'#2a2420'],['r',12,21.6,2,1.8,'#c8a040'],
  ['p',[6,4.6,20,4.6,21,6.2,5.6,6.2],'#2a2420'],['r',9,.6,8,4.4,'#2a2420'],['r',9,3.2,8,1.2,'#a83a2a'],['e',13,2.4,1.2,1,LHU],
  ['l',22,33,26.4,1,.9,LMAD],['p',[25.4,4,26.6,-3,27.8,4],LHU],['e',20.6,22.8,1.6,1.6,LPIEL],
  ...DT([['l',5,22,4.4,30,.5,LB1,.9],['l',17,22,18,30,.5,LB1,.6],['l',6.6,4.8,19.6,4.8,.5,'#5a4a40',1]])],2),2,6)},
 {id:'B',t:'Mandíbula',d:'Hombreras hechas de mandíbula de leviatán, faja roja y pistola arponera.',w:64,h:78,P:f=>T(SC([
  ...CAPITANA(f,{'#7a5034':'#3a2a22'}),['p',[6,14,8,12.6,20,22,18.4,23.6],'#a83a2a'],
  ['p',[16.4,10.6,23.4,9.6,24,14.2,17,15.4],LHU],['p',[2.6,10.6,9.6,10.6,9,15.4,2,14.2],LHU2],...[0,1,2,3].map(i=>['p',[17.6+i*1.5,14.6,18.3+i*1.5,16.4,19+i*1.5,14.4],LHU]),
  ['r',19.4,20.2,9,2.2,LHIE],['r',19,21.8,2.4,3,LMAD],...arpon(28.4,21.3),['e',20.6,22.8,1.6,1.6,LPIEL],
  ...DT([['l',17,11,23,10.2,.5,'#ffffff',.9],['l',3,11,9,11,.5,'#f0ead8',.8],['l',19.6,20.4,28,20.4,.5,'#8a8f98',1]])],2),2,6)},
 {id:'C',t:'Traje de inmersión',d:'Escafandra de latón con cresta, traje pesado y el brazo convertido en cañón arponero.',w:72,h:78,P:f=>T(SC([
  ['p',[3,12,8,11,7,30,2,32],'#2a2420'],...CAPITANA(f),['r',4.6,11,16.4,4,LHIE],['e',13,7,5.6,5.6,'#a8844c'],['e',14.8,7.6,3.3,3.3,'#5e4a32'],['e',14.8,7.6,2.4,2.4,GLASS],['e',14.2,6.8,.8,.8,LLAM,{glow:1}],
  ['p',[9,2,13,.4,17,2,13,3.4],'#a83a2a'],['r',17,15,14,5,LHIE],['r',30,15.6,3,3.6,LHIE2],...arpon(33,17.4),['e',18,17.4,2.6,2.6,'#5e4a32'],
  ...DT([['l',5,11.4,21,11.4,.5,'#8a8f98',1],['l',17.6,15.4,30,15.4,.5,'#8a8f98',1],...[0,1,2,3,4,5].map(i=>{const a=i*Math.PI/3;return['r',14.8+Math.cos(a)*2.9-.25,7.6+Math.sin(a)*2.9-.25,.5,.5,'#e0c080',1]})])],2),2,6)}]},
asalto:{n:'El asalto al santuario',grupo:'Jefe · sector 2',rol:'Los balleneros atacan el santuario de los Cantores y hay que repelerlos. Pregunta abierta del plan: ¿nave o comandante a pie?',tipo:'mixto',alts:[
 {id:'A',t:'Nave de asedio «el Taladro»',d:'Combate espacial. Una nave con un taladro gigante en la proa para perforar el templo, baterías de arpones y tubos de abordaje.',esc:'nave',w:64,h:62,P:()=>[
  ...motorB(18),...motorB(29),...motorB(40),
  ['r',1,16,8,16,LHIE,{g:'tl'}],['r',55,16,8,16,'#3e4248',{g:'tr'}],['p',[1,32,5,36,9,32],LACE],['p',[55,32,59,36,63,32],LACE],
  ['p',[14,4,50,4,56,18,52,40,12,40,8,18],'#5a5048',{g:'h'}],['p',[32,4,50,4,56,18,52,40,32,40],'#4c443e',{g:'h'}],
  ['p',[22,38,42,38,32,62],LACE],['p',[32,38,42,38,32,62],'#9aa0aa'],['r',24,11,16,6,'#3a3e46'],['r',26,12.4,12,2,GLASS],
  ...torretaB(18,24),...torretaB(46,24),...torretaB(24,33),...torretaB(40,33),
  ...DT([...[0,1,2,3,4,5].map(i=>['l',23.2+i*1.6,40+i*3.4,40.8-i*1.6,42+i*3.4,.6,'#5a5e66',.2]),['l',14,4,8,18,.5,'#a89880',.95],['l',8,18,12,40,.5,'#9a8a74',.85],
   ...[0,1,2,3,4,5].map(i=>['l',13+i*7,36,15+i*7,39,.9,LB1,.9]),...[0,1,2,3,4].map(i=>['r',27+i*2.2,12.8,1,.7,'#ffe0a0',1]),['r',2,20,6,.5,LB1,.9],['r',56,20,6,.5,LB1,.9]])]},
 {id:'B',t:'Comandante a pie «el Contramaestre»',d:'Combate de planeta o abordaje. Un ballenero enorme con un ancla-garfio y un escudo de omóplato de leviatán.',w:60,h:66,P:f=>T(SC([
  ...RE(cabezaLimpia(sinEspada(PIR(f))),{'#e6e0d0':LB2,'#7a5034':'#3a2a22','#3a2c44':LPAN,'#d49a6a':'#b07a52'}),...SUESTE(LB1,LB2),
  ['l',24,2,24,28,1.4,LHIE],['p',[19,26,24,31,29,26,28.4,29,24,33,19.6,29],LHIE],['e',24,2.4,1.6,1.6,LHIE2],['l',21,4,27,4,1,LHIE],['e',20.6,22.8,1.6,1.6,'#b07a52'],
  ['p',[.6,14,7.6,12.6,9,26,4.6,31,.4,25],LHU],['p',[1.6,15,6.6,14,7.6,24,4.6,28,1.4,24],LHU2],
  ...DT([['l',1,15,7,13.4,.5,'#ffffff',.9],['l',3,17,6,25,.5,'#8e8670',.3],['l',22.6,3.4,25.4,3.4,.5,'#8a8f98',1],['l',23.4,3,23.4,27,.5,'#8a8f98',1]])],1.85),3,1)}]},
factoria:{n:'La factoría ballenera',grupo:'Jefe · sector 3',rol:'Nave gigante que despieza leviatanes. Combate espacial en varias fases: grúas, cubas y puente.',tipo:'nave',alts:[
 {id:'A',t:'El Matadero',d:'Casco alargado con una rampa de despiece abierta en la proa, grúas con ganchos y cubas de grasa encendidas.',esc:'grande',w:90,h:62,P:()=>[
  ...[10,24,58,72].flatMap(x=>[['r',x,0,8,7,GM3],['r',x+1.4,.4,5,2,ENG,{glow:1}]]),
  ['p',[8,5,82,5,87,13,87,44,78,52,12,52,3,44,3,13],'#5a5048',{g:'h'}],['p',[45,5,82,5,87,13,87,44,78,52,45,52],'#4c443e',{g:'h'}],
  ['p',[19,43,31,43,29,62,20,60],LHIE,{g:'jl'}],['p',[59,43,71,43,70,60,61,62],'#3e4248',{g:'jr'}],
  ['p',[31,30,59,30,61,60,29,60],'#2a2420'],...[0,1,2].map(i=>['e',38+i*7,44+i*4,2.6,1.6,LHU]),
  ['e',16,16,6,4.4,'#3a2420'],['e',16,16,4,2.8,'#ff9a3c',{glow:1}],['e',74,16,6,4.4,'#3a2420'],['e',74,16,4,2.8,'#ff9a3c',{glow:1}],
  ['r',37,8,16,11,'#3a3e46'],['r',39,10.4,12,2,GLASS],['r',41,14,8,1.4,GLASS],
  ['l',22,22,34,36,1.6,LB1],['l',68,22,56,36,1.6,LB1],['l',34,36,34,42,.6,LCAB],['l',56,36,56,42,.6,LCAB],['p',[33,42,35,42,34.6,44.6,33.4,44.6],LACE],['p',[55,42,57,42,56.6,44.6,55.4,44.6],LACE],
  ...torretaB(9,30),...torretaB(81,30),...torretaB(14,42),...torretaB(76,42),
  ...DT([['l',8,5,3,13,.6,'#a89880',.95],['l',3,13,3,44,.6,'#a89880',.85],['l',3,44,12,52,.6,'#9a8a74',.8],...[0,1,2,3,4,5,6,7].map(i=>['l',32+i*3.5,31,30+i*3.9,60,.5,'#4a3a30',.15]),
   ...[0,1,2,3,4,5,6,7,8,9].map(i=>['l',6+i*8,49,9+i*8,51.4,1,LB1,.9]),...[0,1,2,3,4].map(i=>['r',40+i*2.2,10.8,1,.7,'#ffe0a0',1]),['l',33,30,57,30,.6,LB1,.9],
   ['l',22,26,30,22,.5,'#2a2018',.15],['l',60,22,68,26,.5,'#2a2018',.15],['r',2,46,1.2,1.2,'#ff5a4a',1],['r',86,46,1.2,1.2,'#6aff9a',1]])]},
 {id:'B',t:'Las Fauces',d:'La proa es una boca de cuchillas con un horno al fondo; dos brazos de garra sujetan la presa.',esc:'grande',w:90,h:64,P:()=>[
  ...[16,30,52,66].flatMap(x=>[['r',x,0,8,7,GM3],['r',x+1.4,.4,5,2,ENG,{glow:1}]]),
  ['l',8,26,2,52,2.8,LHIE],['l',82,26,88,52,2.8,'#3e4248'],['p',[2,52,0,60,5,58],LACE],['p',[2,52,6,60,8,54],LACE],['p',[88,52,90,60,85,58],LACE],['p',[88,52,84,60,82,54],LACE],
  ['p',[10,5,80,5,85,15,85,36,72,44,18,44,5,36,5,15],'#5a5048',{g:'h'}],['p',[45,5,80,5,85,15,85,36,72,44,45,44],'#4c443e',{g:'h'}],
  ['e',45,51,8,7,'#3a1a10'],['e',45,51,5,4.4,'#ff7a3a',{glow:1}],['e',45,51,2.4,2,'#fff0a0',{glow:1}],
  ['p',[18,40,44,44,40,64,26,62,15,52],LHIE,{g:'fl'}],['p',[72,40,46,44,50,64,64,62,75,52],'#3e4248',{g:'fr'}],
  ...[0,1,2,3].map(i=>['p',[37-i*3.4,46+i*4,41-i*3,48+i*4,37.4-i*3.4,49.6+i*4],LACE]),...[0,1,2,3].map(i=>['p',[53+i*3.4,46+i*4,49+i*3,48+i*4,52.6+i*3.4,49.6+i*4],LACE]),
  ['r',37,10,16,10,'#3a3e46'],['r',39,12.4,12,2,GLASS],['e',18,20,6,4.4,'#3a2420'],['e',18,20,4,2.8,'#ff9a3c',{glow:1}],['e',72,20,6,4.4,'#3a2420'],['e',72,20,4,2.8,'#ff9a3c',{glow:1}],
  ...torretaB(12,32),...torretaB(78,32),...torretaB(30,30),...torretaB(60,30),
  ...DT([['l',10,5,5,15,.6,'#a89880',.95],['l',5,15,5,36,.6,'#a89880',.85],['l',19,41,16,51,.6,'#8a8f98',.9],...[0,1,2,3,4,5,6,7,8].map(i=>['l',8+i*8.6,40,11+i*8.6,42.6,1,LB1,.9]),
   ...[0,1,2,3,4].map(i=>['r',40+i*2.2,12.8,1,.7,'#ffe0a0',1]),['l',45,44,45,46,.6,'#ffcf8a',.9],['r',4,38,1.2,1.2,'#ff5a4a',1],['r',85,38,1.2,1.2,'#6aff9a',1]])]}]},
anciano:{n:'El Leviatán Anciano',grupo:'Jefe final · sector 4',rol:'Guardián del cementerio. Jefe final en varias fases. Lleva clavados los arpones de los balleneros.',tipo:'criatura',alts:[
 {id:'A',t:'Coraza de hueso y cristal',d:'Enorme y viejo: placas de hueso en el lomo, cristales azules que le han crecido encima y cuatro ojos.',esc:'grande',w:100,h:74,P:f=>[
  ['p',[50,12,30+f,0,34,8,50,18,66,8,70-f,0],LCAR3],
  ['p',[28,32,4,40+f,8,50,30,42],LCAR3],['p',[72,32,96,40+f,92,50,70,42],'#968c76'],
  ['p',[50,10,66,16,76,32,74,48,66,58,50,62,34,58,26,48,24,32,34,16],LCAR3,{g:'c'}],['p',[50,10,66,16,76,32,74,48,66,58,50,62],'#968c76',{g:'c'}],
  ['p',[36,52,64,52,66,62,58,71,50,73,42,71,34,62],LCAR1,{g:'c'}],['p',[50,52,64,52,66,62,58,71,50,73],LCAR2,{g:'c'}],
  ...[0,1,2,3,4,5].map(i=>['p',[46,14+i*6.4,50,11+i*6.4,54,14+i*6.4,50,17.6+i*6.4],'#ece6da']),...[0,1,2,3].flatMap(i=>[['e',38,22+i*8,3.4,2,'#d8d0ba'],['e',62,22+i*8,3.4,2,'#c9c1aa']]),
  ...[[30,26],[34,44],[66,22],[70,40],[48,14]].flatMap(([x,y])=>[['p',[x-2,y,x,y-7,x+2,y],'#7fe3ff',{t:.6}],['p',[x+1,y,x+3,y-4.6,x+4.6,y],'#a8f0ff',{t:.7}],['e',x,y-6,.8,.8,'#ffffff',{glow:1}]]),
  ['e',42,60,1.8,1.8,LOJO,{glow:1}],['e',58,60,1.8,1.8,LOJO,{glow:1}],['e',45,65,1.3,1.3,LOJO,{glow:1}],['e',55,65,1.3,1.3,LOJO,{glow:1}],['r',40,69,20,2,'#5a4030'],
  ['l',22,30,32,36,1.2,LHIE],['l',76,46,68,50,1.2,LHIE],['l',36,50,30,58,1.2,LHIE],
  ...DT([['l',26,26,36,12,.6,'#f0ead8',.95],['l',32,58,44,70,.6,'#f0ead8',.8],...[0,1,2,3,4,5,6].map(i=>['l',41+i*3,69,41+i*3,71,.5,'#3a2a20',.15]),
   ['l',22,30,18,28,.5,LCAB,.8],['l',76,46,80,46,.5,LCAB,.8],['l',36,50,40,47,.5,LCAB,.8],['l',58,26,64,30,.6,'#8e8670',.3],['l',38,40,44,44,.6,'#8e8670',.3]])]},
 {id:'B',t:'Medio muerto',d:'La mitad trasera ya es esqueleto. El corazón azul se ve entre las costillas: es su punto débil en la última fase.',esc:'grande',w:100,h:74,P:f=>[
  ['p',[50,10,34+f,0,40,6,50,14,60,6,66-f,0],LHU2],['r',48,4,4,34,LHU],
  ...[0,1,2,3].flatMap(i=>costilla(50,12+i*6,20-i*1.6+(i===3?2:0),9,1.4,LHU)),
  ['e',50,34,4.8+f*.6,4.4+f*.6,LSANG,{glow:1}],['e',50,34,2.2,2,'#ffffff',{glow:1}],
  ['p',[26,44,32,38,40,41,50,37,60,41,68,38,74,44],LCAR3],['e',50,57,24,16,LCAR1,{g:'c'}],['p',[50,41,74,52,70,66,58,73,50,73],LCAR2,{g:'c'}],
  ['p',[28,48,6,56+f,10,64,30,56],LCAR3],['p',[72,48,94,56+f,90,64,70,56],'#968c76'],
  ['e',40,60,2,2,LOJO,{glow:1}],['e',60,60,2,2,LOJO,{glow:1}],['e',44,66,1.3,1.3,LOJO,{glow:1}],['e',56,66,1.3,1.3,LOJO,{glow:1}],['r',40,69.6,20,1.8,'#5a4030'],
  ...[[18,14],[82,20],[22,30],[80,4]].map(([x,y])=>['p',[x,y,x+3,y+1,x+1,y+3],LHU2]),
  ...DT([['l',30,44,40,42,.6,'#f0ead8',.9],['l',49,6,49,36,.5,'#fff8e8',.9],...[0,1,2,3].map(i=>['l',34+i*10,40,36+i*10,46,.6,'#8e8670',.3]),
   ['l',28,62,40,71,.6,'#8e8670',.3],...[0,1,2,3,4,5,6].map(i=>['l',41+i*3,69.6,41+i*3,71.4,.5,'#3a2a20',.15])])]}]},
ojo_rec:{n:'Ojo Rojo reconstruido',grupo:'Sorpresa · sector 4',rol:'Vuelve medio máquina, reconstruido por el Comprador, y se suma a la persecución.',tipo:'persona',alts:[
 {id:'A',t:'Garfio y media calavera',d:'El ojo rojo de siempre en una placa de metal que le cubre media cara; el brazo izquierdo es un garfio de grúa.',w:62,h:72,P:f=>T([
  ...OJO(f),['p',[18.6,10,25,9,25.6,19,20,20.4],'#6a6e76'],['e',23.2,14,2.6,2,'#2a2c32'],['e',23.2,14,1.8,1.4,'#ff4d6d',{glow:1}],['r',22.6,13.5,.8,.5,'#ffffff',{glow:1}],
  ['r',6,26,8,15,LHIE],['r',7,40,6,3,LHIE2],['p',[5,43,8,52,10,45],LACE],['p',[10,43,13,52,15,45],LACE],
  ...DT([['l',19,10.4,24.6,9.4,.5,'#a8aeb8',1],...[[19.6,12],[20,18],[24,18],[24.4,10.6]].map(([x,y])=>['r',x,y,.6,.6,'#c8cfd8',1]),['l',7,27,7,39,.5,'#8a8f98',1],['l',10,28,10,38,.6,LHIE2,.2],['r',6,32,8,.6,'#c8a040',1]])],1,0)},
 {id:'B',t:'Medio cuerpo de máquina',d:'Ojo de oro (el color del Comprador), reactor en el pecho, piernas de pistón y un lanzaarpones de los balleneros.',w:66,h:72,P:f=>T([
  ...ojoSinEspada(f),['e',23.2,14,2.6,2,'#2a2c32'],['e',23.2,14,1.8,1.4,'#ffd34d',{glow:1}],
  ['r',17,46,8,20,LHIE],['r',27,46,8,20,'#3e4248'],['r',16,64,10,5,LHIE2],['r',26,64,10,5,LHIE2],
  ['e',26,34,3.4,3.4,'#3a3e46'],['e',26,34,2.2,2.2,'#ffd34d',{glow:1}],
  ['r',36,40,16,4,LHIE],['r',36,44,4,4,LHIE2],...arpon(52,42,'#ffd34d'),
  ...DT([['l',17.6,47,17.6,63,.5,'#8a8f98',1],['l',27.6,47,27.6,63,.5,'#8a8f98',.6],...[0,1,2].map(i=>['r',17,50+i*5,18,.6,LHIE2,.2]),['l',36,40.4,52,40.4,.5,'#8a8f98',1],
   ['l',26,37.4,22,44,.5,'#ffd34d',.8],['l',26,37.4,30,44,.5,'#ffd34d',.8]])],1,0)}]}};

/* referencias del juego para comparar tamaños */
const LV_REFERENCIA=[
 {n:'Pirata',w:29,h:35,tipo:'persona',P:f=>PIR(f)},{n:'Bicho del Enjambre',w:36,h:25,tipo:'bicho',P:f=>BUG(f)},
 {n:'Fragata pirata',w:54,h:51,tipo:'nave',P:()=>FRAGATA()},{n:'Madre Brasa',w:53,h:56,tipo:'persona',P:f=>BRASA(f)},
 {n:'Ojo Rojo',w:60,h:70,tipo:'persona',P:f=>OJO(f)},{n:'Acorazado',w:128,h:84,tipo:'nave',esc:'ya',P:()=>ACORAZADO()}];
