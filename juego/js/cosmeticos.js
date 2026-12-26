/* La Sombra del Leviatán: pinturas de nave, uniformes y sombreros de capitán (taquilla del legado) */
/* de: cómo se consigue. coste>0: se compra con renombre; si no, lo da un rango, un logro o el cofre */
const UNIFORMES={
 base:{n:'El de siempre',d:'Los colores propios de cada capitán.',coste:0},
 contramaestre:{n:'Chaquetón de contramaestre',d:'Lana azul marino, botones de latón.',coste:50,map:{'#a8323e':'#2a3a5a','#8f2a36':'#1e2a44','#2b3a7a':'#3a3030','#1a2350':'#2a2222'}},
 selva:{n:'Camuflaje de Verdemar',d:'Para abordajes en lunas selváticas.',coste:70,map:{'#a8323e':'#3a6a3a','#8f2a36':'#2a4a2a','#2b3a7a':'#5a4030','#1a2350':'#3a2a20'}},
 almirante:{n:'Gala de almirante',d:'Blanco impoluto. Robado, claro.',de:'Rango de capitán: Comodoro.',map:{'#a8323e':'#dfe4ee','#8f2a36':'#aab0c0','#2b3a7a':'#2a3a7a','#1a2350':'#1a2350'}},
 ojorojo:{n:'Librea de Ojo Rojo',d:'Negro y sangre, como su flota.',de:'Logro: vencer a Ojo Rojo.',map:{'#a8323e':'#1e1a22','#8f2a36':'#141016','#2b3a7a':'#8a1a24','#1a2350':'#5a1018'}},
 vacio:{n:'Manto del vacío',d:'Tejido que parece tragarse la luz.',de:'Cofre de botín de oro.',map:{'#a8323e':'#3a2a5a','#8f2a36':'#261a40','#2b3a7a':'#1a1a2a','#1a2350':'#10101a'}},
 leyenda:{n:'Casaca de leyenda',d:'Bordada en oro. Solo para los que lo han visto todo.',de:'Rango de capitán: Leyenda del vacío.',map:{'#a8323e':'#c8a040','#8f2a36':'#9a7820','#2b3a7a':'#2a2230','#1a2350':'#1a1420'}}
};
const _LUZ={glow:1};
/* sombreros: se ponen en lugar de la gorra o del tocado del capitán. P(f): sus piezas, en las coordenadas del dibujo base
   (capitanes-arte.js: la cabeza va de x 14.1 a 20.8 y empieza en y 3.3; por arriba hay sitio hasta y -1.9). No salen en las cinemáticas.
   - Sin cap: para cualquiera que lleve gorra. Se pone uno para todos (LEG.sombrero). Okoro, Zhe y Vantor llevan tocado propio y no los usan.
   - Con cap: hecho a medida de un capitán, que es el único que lo lleva (LEG.sombreros[capitán]) y manda sobre el otro. */
const SOMBREROS={
 base:{n:'El de siempre',d:'La gorra o el tocado propio de cada capitán.',coste:0},
 panuelo:{n:'Pañuelo de abordaje',d:'Rojo, anudado atrás y con su calavera.',coste:40,P:f=>[
  ['p',[13.4,5.2,11.3,7.4+f*.3,10.2,10+f*.5,11.6,9.6+f*.5,13.2,7.6,14.2,5.8],'#8f1f30',{m:'tela',g:'cola2',s:.3}],['p',[13.2,5,10.6,6,8.8,8.2+f*.6,10.4,8.3+f*.5,12.6,7,14.2,5.6],'#b02a3a',{m:'tela',g:'cola',s:.4}],
  ['p',[13.7,5.9,13.9,3.2,15.4,1.8,17.7,1.4,19.9,2.1,21,3.7,21.1,5.7,17.5,5],'#b02a3a',{m:'tela',g:'pan',s:.8}],['r',12.2,4,2,2,'#c8394a',{g:'nudo',rr:.8,s:.4}],
  pxl(14.2,5.3,20.9,5.2,'#8f1f30',.1),pxl(15,2.7,16.8,2,'#b02a3a',1),pxr(18.1,2.7,1.5,1.2,'#f4f0e8',.95),pxr(18.4,3.8,.9,.5,'#f4f0e8',.8),pxr(18.34,3,.34,.5,K_NEG,0),pxr(19,3,.34,.5,K_NEG,0),pxr(15.6,3.6,.4,.4,'#f4f0e8',1),pxr(16.7,2.6,.4,.4,'#f4f0e8',1),pxr(14.6,4.3,.4,.4,'#f4f0e8',1),pxr(20.2,3.6,.4,.4,'#f4f0e8',1)]},
 gorro:{n:'Gorro de guardia',d:'Lana gruesa y borla, para las guardias frías.',coste:40,P:f=>[
  ['e',16.6,.1+f*.2,1.7,1.5,'#e6e9f5',{g:'borla',s:.4}],['p',[13.9,5,14.1,2.8,15.4,1.4,17.6,.9,19.8,1.6,20.8,3,21,5],'#3f7488',{m:'tela',g:'gor',s:.8}],
  ['r',13.3,3.9,8.2,2,'#24405a',{m:'tela',g:'gorV',rr:.7,s:.8}],...[0,1,2,3,4,5].map(i=>pxl(14.4+i*1.2,4.2,14.4+i*1.2,5.6,'#4a7a9a',.8)),
  pxl(14.4,2.9,20.6,2.9,'#e6e9f5',.9),...[0,1,2,3].map(i=>pxr(15+i*1.5,2.1,.4,.4,'#e6e9f5',.95)),pxr(15.8,-.6,.5,.4,'#ffffff',1),pxr(17,.4,.5,.4,'#aab0c0',.4)]},
 tricornio:{n:'Tricornio de corsario',d:'Tres picos, ribete dorado y escarapela.',coste:60,P:f=>[
  ['p',[13.9,3.4,14.8,.2,17.5,-.8,20.2,-.1,21.2,3.2],'#4a342c',{m:'cuero',g:'tri',s:.6}],
  ['p',[19.6,4.8,20.4,1.6,22.6,1.8,25.4,.8,24.6,3.4,22.6,5.4],'#3a2822',{m:'cuero',g:'triD',s:.8}],
  ['p',[9.6,1.4,13,2.2,16.4,1,19.4,1.4,21.8,5.6,20,6.1,14,5.9,11.4,4.4],'#54392e',{m:'cuero',g:'triI',s:.9}],
  pxl(9.9,1.7,13,2.5,K_ORO,.85),pxl(13,2.5,16.4,1.3,K_ORO,.95),pxl(16.4,1.3,19.3,1.7,K_ORO,.95),pxl(19.3,1.7,21.6,5.4,K_ORO,.7),pxl(20.6,1.9,22.6,2.1,K_ORO,.7),pxl(22.6,2.1,25.1,1.1,K_ORO,.85),
  ['e',16.6,3.6,1.35,1.3,'#c8324e',{g:'esc',s:.3}],['e',16.6,3.6,.7,.7,'#f4f0e8',{g:'esc2'}],pxr(16.4,3.4,.4,.4,K_ORO,.9),pxl(15.2,.4,17.2,-.4,'#4a342c',1)]},
 bicornio:{cap:'varo',n:'Bicornio de almirante',d:'Se lo quitó a uno que no se lo merecía. Aún lleva la bala.',coste:70,P:f=>[
  ['p',[14.4,3.6,15.6,-.2,18.4,-1.7,21.6,-.6,23.4,3.4],'#1a2350',{m:'tela',g:'bicA',s:.3}],
  ['p',[9,5.9,10,3.4,12.6,1,16,-.9,18.4,-1.2,20.4,.4,22.6,3.2,25.8,5.4,22.4,5.7,17.6,5,13,5.6],'#2c3f86',{m:'tela',g:'bic',s:1}],
  pxl(9.6,5,10.4,3.5,K_ORO,.85),pxl(10.4,3.5,12.8,1.4,K_ORO,.95),pxl(12.8,1.4,16.2,-.5,K_ORO,1),pxl(16.2,-.5,18.4,-.8,K_ORO,1),pxl(18.4,-.8,20.2,.7,K_ORO,.85),pxl(20.2,.7,22.4,3.4,K_ORO,.7),pxl(22.4,3.4,25.2,5.1,K_ORO,.7),
  ['l',18.4,4.6,18.4,2,.8,K_ORO,{g:'presilla'}],['e',18.4,1.6,1.4,1.35,'#f4f0e8',{g:'esca',s:.3}],['e',18.4,1.6,.75,.75,'#c8324e',{g:'esca2'}],
  ['r',7.9,5,1.6,2.2+f*.3,K_ORO,{g:'borl1',rr:.4}],['r',25.1,4.8,1.5,2.2+f*.3,K_ORO,{g:'borl2',rr:.4}],pxr(13.6,3,.7,.7,K_NEG,0),pxr(13.4,2.8,.34,.34,'#8a9ae0',1)]},
 chambergo:{cap:'nera',n:'Chambergo de la Roja',d:'Ala ancha y una pluma que se ve venir desde lejos.',coste:70,P:f=>[
  ['p',[16.4,2.6,14.6,-.4,11.4,-1.8,7.4,-1.4,4.4,1,3,4.6+f*.4,3.6,7.4+f*.6,5.2,5.2+f*.4,7.4,3.6,10.4,3,13.4,3.8],'#d42a44',{m:'tela',g:'pluma',s:.6}],
  pxl(4.2,5+f*.4,5.8,2,'#ff8a96',.95),pxl(5.8,2,9,.4,'#ff8a96',1),pxl(9,.4,13.4,1.2,'#ff8a96',1),...[[6.4,1.6,5.8,4],[8.4,.8,8.2,3.2],[10.6,.6,10.8,2.9],[12.6,1,12.8,3.4]].map(q=>pxl(...q,'#8f1526',.2)),
  ['p',[14.1,4,14.7,.3,16,-.5,17.4,.1,19,-.5,20.3,.4,21,4],'#2c2836',{m:'cuero',g:'cha',s:.6}],['r',14,2.6,7,1.5,'#a8283e',{m:'tela',g:'chaC',rr:.2}],
  ['p',[9.4,4,13.4,3.9,17.6,4.4,21.6,3.8,26,2.4,26.4,3.8,23,5.6,17.6,6,12.6,5.8,9.8,5.2],'#2c2836',{m:'cuero',g:'chaA',s:1.1}],
  pxl(9.8,4.4,13.4,4.3,'#6a627e',.8),pxl(21.8,4.2,25.8,2.8,'#6a627e',.8),['r',18.7,2.4,1.7,1.8,K_ORO,{m:'metal',g:'chaH',rr:.4}],pxr(19.2,2.9,.67,.8,K_NEG,0)]},
 aviadora:{cap:'ilse',n:'Casco de aviadora',d:'Cuero, borrego y unas gafas que han visto muchas aduanas pasar de largo.',coste:80,P:f=>[
  ['p',[13.1,6,13.4,3,15,1,17.7,.2,20.2,1,21.4,3,21.5,5,18,5,16.4,6,16.8,9.8,16,11.6,14.2,11.8,13.2,10.4],'#6a3d22',{m:'cuero',g:'avi',s:.9}],
  ['l',14.9,11.4,16.6,12.6,.8,'#4a2a18',{g:'tira',s:.3}],pxr(14.5,9.9,1,1,K_ORO,.8),pxr(14.84,10.2,.34,.34,K_NEG,0),pxl(16.2,6.4,16.5,9.8,'#f4f0e8',.95),pxl(14.4,6.8,14.4,9,'#6a3d22',.1),
  ['r',16.1,4.5,5.7,1.3,'#f4f0e8',{m:'tela',g:'borr',rr:.5,s:.6}],['r',13.2,2.4,8.3,1.4,'#2a1e1a',{m:'cuero',g:'cinG',rr:.2}],
  ['e',17.2,3,1.8,1.6,'#c8a040',{m:'metal',g:'len1',s:.3}],['e',20.4,3,1.5,1.5,'#c8a040',{m:'metal',g:'len2',s:.3}],['e',17.2,3,1.1,.95,'#e8641e',{g:'vi1',n:1,t:.55}],['e',20.4,3,.85,.9,'#e8641e',{g:'vi2',n:1,t:.55}],
  pxr(16.67,2.34,.67,.34,'#ffffff',1),pxr(16.34,2.67,.34,.34,'#ffffff',1),pxr(20,2.34,.5,.34,'#ffffff',1),pxl(17.4,.7,17.2,1.6,'#4a2a18',.1),pxl(14.8,1.8,16.6,.8,'#8a5a36',1)]},
 espejo:{cap:'marrow',n:'Gorro de cirujano',d:'Con el espejo de frente de la vieja escuela. «Diga usted a».',coste:80,P:f=>[
  ['p',[14,4.6,12,6,10.8,8.4+f*.4,12,8.4+f*.4,13.6,6.6,14.6,5.4],'#3f8f9e',{m:'tela',g:'lazo1',s:.3}],['p',[14,4.4,11.4,4.2,9.8,5.6+f*.3,10.8,6.2+f*.3,13,5.6],'#56a9b6',{m:'tela',g:'lazo2',s:.3}],
  ['p',[13.7,5,13.6,2.6,15,.9,17.6,.2,20,.9,21.2,2.7,21.1,5],'#56a9b6',{m:'tela',g:'cir',s:.7}],pxl(15.4,1.4,15,4,'#3f8f9e',.2),pxl(17,.9,16.9,3.4,'#3f8f9e',.2),pxl(14.8,1.6,16.6,.8,'#56a9b6',1),
  ['r',13.4,3.8,8,1.5,'#e6e9f5',{m:'tela',g:'cirV',rr:.3,s:.6}],['e',19.4,2.4,2.3,2.2,'#c4ccdc',{m:'metal',g:'esp',s:.5}],['e',19.4,2.4,1.5,1.4,'#eaf4ff',{g:'esp2',n:1,t:.95}],['r',19.1,2,.67,.8,K_NEG,{n:1,t:0}],pxl(18.2,1.8,18.9,1.1,'#ffffff',1),pxl(20.4,3.4,20.8,2.6,'#8fd8ff',.8)]},
 cresta:{cap:'hessel',n:'Casco de cresta',d:'Chapa de mamparo y cerdas de freno de grúa. Lo soldó él mismo, con la cabeza dentro.',coste:90,P:f=>[
  ['p',[10.6,7.6,11.6,5.8,10.6,4.4,12,3.4,11.6,1.6,13.4,1,13.8,-.8,15.6,-.6,17,-1.9,18.4,-.8,20.2,-1.7,21,-.1,22.8,-.1,22.4,1.8,20.4,2,17.6,1.6,15,2.4,13.8,4.4,13.4,7],'#d8322e',{m:'tela',g:'cre',s:.5}],
  ...[[12.6,4.6,11.4,4.2],[13.4,2.6,12.3,1.8],[15,1.4,14.4,-.2],[17.2,1,17,-1.2],[19.4,1.2,20,-1],[21,1.4,22,.4]].map(q=>pxl(...q,'#7a0f14',.15)),
  ['p',[13.4,6,13.7,3.3,15.2,1.7,17.7,1.1,20.1,1.8,21.3,3.6,21.5,5.6,18.9,5.1,16.8,5.7,16.9,8,16.2,9.8,14.6,9.4,13.6,7.8],'#8a94a4',{m:'metal',g:'cas',s:1}],
  ['p',[16.6,1.4,18.6,1.2,19,5.3,17.4,5.6],'#5c6675',{m:'metal',g:'ner',s:.3}],pxr(17.4,2.2,.5,.5,'#dfe6f0',1),pxr(17.6,3.7,.5,.5,'#dfe6f0',1),pxr(14.6,4,.5,.5,'#dfe6f0',1),pxr(20.2,3.6,.5,.5,'#dfe6f0',1),pxr(15,7.6,.5,.5,'#dfe6f0',1),pxl(14.6,3.2,16,2,'#8a94a4',1),pxl(14.4,5.4,15.8,6.6,'#3c4450',.1),pxl(19.6,2.6,20.6,4.8,'#ffb03a',.8)]},
 gele:{cap:'okoro',n:'Gele de gala',d:'Seda almidonada en abanico. Con él se cierran los tratos importantes.',coste:90,P:f=>[
  ['p',[14,4.6,10.8,3.6,9.2,1.8,9.8,.2,11.8,-1,14.6,-1.7,17.6,-1.9,20.6,-1.7,23.4,-.9,25.4,.4,25.8,2,24,3.7,20.8,4.6],'#1f9a7a',{m:'tela',g:'aba',s:.8}],
  ...[[16.2,3.4,9.9,1.4],[16.6,3,12.3,-.8],[17.2,2.8,15.6,-1.4],[17.8,2.8,19.4,-1.4],[18.4,3,22.7,-.8],[18.8,3.4,25,1.4]].map(q=>pxl(...q,'#0d5a48',.1)),
  pxl(9.6,1.7,10.1,.4,K_ORO,.9),pxl(10.1,.4,12,-.7,K_ORO,1),pxl(12,-.7,14.7,-1.4,K_ORO,1),pxl(14.7,-1.4,20.5,-1.4,K_ORO,1),pxl(20.5,-1.4,23.2,-.6,K_ORO,.85),pxl(23.2,-.6,25.1,.6,K_ORO,.7),pxl(25.1,.6,25.4,1.9,K_ORO,.7),pxl(12.2,1.9,14.6,.4,K_ORO,.85),pxl(14.6,.4,20.2,.4,K_ORO,.9),pxl(20.2,.4,22.8,1.9,K_ORO,.7),
  ['p',[13.4,5.9,13.6,3.6,17,2.4,21,3.4,21.4,5.6,17.4,4.7],'#27b38e',{m:'tela',g:'ban',s:.8}],pxl(13.9,4.6,17,3.4,'#0d5a48',.2),pxl(17.6,3.6,21,4.6,'#0d5a48',.2),pxl(13.8,5.6,17.4,4.6,K_ORO,.9),pxl(17.4,4.6,21.2,5.4,K_ORO,.8),
  ['e',17.4,3,1.35,1.25,K_ORO,{m:'metal',g:'bro',s:.4}],['e',17.4,3,.75,.7,'#ff4d6d',_LUZ]]},
 junco:{cap:'zhe',n:'Sombrero de junco',d:'De una luna donde llueve ceniza. Nadie recuerda haberla visto debajo.',coste:100,P:f=>[
  ['p',[7.4,5.4,12.4,1.6,17.2,-1.8,18,-1.8,22.8,1.4,27.4,5,24,6.1,17.6,6.5,11,6.3],'#c8a45a',{m:'tela',g:'jun',s:1.2}],
  ...[[17.5,-1.4,9.2,5.6],[17.5,-1.4,13,6],[17.5,-1.4,16.4,6.2],[17.6,-1.4,20,6.1],[17.7,-1.4,23.4,5.9]].map(q=>pxl(...q,'#7a5a24',.15)),
  pxl(14.4,.8,20.8,.8,'#7a5a24',.25),pxl(11.4,3.1,24.2,3,'#7a5a24',.25),pxl(8,5.4,17.5,6.2,'#4a3416',.2),pxl(17.5,6.2,26.8,5.1,'#4a3416',.1),pxl(14,1,17,-1,'#c8a45a',1),pxl(10,4,13.4,1.8,'#c8a45a',1),['r',16.2,-1.9,2.6,1.2,'#2a2a3a',{g:'punta',rr:.4}],
  ['l',9.4,6,9.4+f*.2,8.8,.5,'#2a2a3a',{g:'hilo'}],['e',9.4+f*.2,9.4,.8,.8,'#5ce1ff',_LUZ],['l',25.4,5.6,25.4+f*.2,7.6,.5,'#2a2a3a',{g:'hilo2'}],['e',25.4+f*.2,8.2,.7,.7,'#5ce1ff',_LUZ]]},
 corona:{cap:'vantor',n:'Corona empeñada',d:'La de la familia. Ha vuelto de la casa de empeños con la etiqueta puesta.',coste:100,P:f=>[
  ['e',17.5,1.4,3.3,2.4,'#8a1a2e',{m:'tela',g:'terc',s:.3}],pxl(15.4,.4,16.6,-.6,'#d8405a',.9),
  ['p',[13.2,4.4,12.4,.2,14.6,2,15.6,-.9,17,1.7,18.2,-1.2,19.2,1.7,20.8,-.6,21,2.1,22.8,.4,21.9,4.4],K_ORO,{m:'metal',g:'cor',s:.6}],
  ['e',12.4,.1,.75,.75,'#f4f0e8',{g:'pe1'}],['e',15.6,-1,.75,.75,'#f4f0e8',{g:'pe2'}],['e',18.2,-1.1,.75,.75,'#f4f0e8',{g:'pe3'}],['e',20.8,-.7,.75,.75,'#f4f0e8',{g:'pe4'}],['e',22.8,.3,.7,.7,'#f4f0e8',{g:'pe5'}],
  ['r',13,3.9,9.1,1.8,'#f4f0e8',{m:'tela',g:'arm',rr:.7,s:.8}],...[0,1,2,3].map(i=>pxr(14.4+i*2,4.4+(i&1)*.4,.5,.67,K_NEG,0)),['r',17,2.1,1.3,1.3,'#5ce1ff',_LUZ],pxr(15,2.7,.7,.7,'#c8324e',.7),pxr(19.7,2.7,.7,.7,'#c8324e',.7),
  ['l',13.6,4.9,11.2,6.4,.4,'#6a5238',{g:'cord'}],['p',[10.2,5.9,12.2,5.9,13.1,6.9,13.1,10.7,9.3,10.7,9.3,6.9],'#fff0c8',{g:'etiq',t:.6,s:.3}],pxr(10.84,6.34,.67,.67,K_NEG,0),pxl(10.2,9.9,12.2,7.7,'#d8322e',.5),pxr(9.84,7.67,.8,.8,'#d8322e',.5),pxr(11.84,9.34,.8,.8,'#d8322e',.5)]}
};
const PINTURAS={
 base:{n:'Casco de fábrica',d:'La pintura con la que salió del astillero.',coste:0},
 herrumbre:{n:'Herrumbre',d:'Óxido honrado de mil saltos.',coste:40,c:['#5a2e1c','#8a4a2a','#b06a3a']},
 hielo:{n:'Escarcha',d:'Azul pálido de las rutas heladas.',coste:60,c:['#4a6a84','#8aa8c0','#c8dcea']},
 selva:{n:'Verdemar',d:'Verde apagado, difícil de ver entre asteroides.',coste:60,c:['#2a3a22','#4a6a3a','#7a9a5a']},
 sangreoro:{n:'Sangre y oro',d:'Los colores de la vieja Hermandad.',de:'Rango de capitán: Corsario.',c:['#5a141c','#9a2a34','#d0a848']},
 calavera:{n:'Calavera',d:'Hueso y hollín. Que sepan quién llega.',de:'Logro: 100 combates ganados.',c:['#1e1c1c','#5a5450','#d8d0c0']},
 vacio:{n:'Vacío profundo',d:'Violeta casi negro.',de:'Cofre de botín de hierro u oro.',c:['#1e1830','#3a2c54','#5a4a7a']},
 victoriosa:{n:'La victoriosa',d:'Marfil y oro para quien venció al final.',de:'Logro: ganar una partida.',c:['#8a6a2a','#c8b070','#f0ecdf']}
};
const cosmTiene=id=>id.endsWith(':base')||(LEG.cosm||[]).includes(id);
const uniformeAct=()=>UNIFORMES[LEG.uniforme]&&cosmTiene('u:'+LEG.uniforme)?LEG.uniforme:'base';
const pinturaAct=()=>PINTURAS[LEG.pintura]&&cosmTiene('p:'+LEG.pintura)?LEG.pintura:'base';
/* el sombrero para todos, el que lleva puesto un capitán a su medida (o nada) y el que se le ve de verdad */
const sombreroAct=()=>SOMBREROS[LEG.sombrero]&&!SOMBREROS[LEG.sombrero].cap&&cosmTiene('s:'+LEG.sombrero)?LEG.sombrero:'base';
const sombreroMedida=id=>{const k=(LEG.sombreros||{})[id];return k&&SOMBREROS[k]&&SOMBREROS[k].cap===id&&cosmTiene('s:'+k)?k:''};
const sombreroDe=id=>sombreroMedida(id)||(puedeSombrero(id)?sombreroAct():'base');
/* tablas y campo del legado de cada tipo de cosmético: u uniforme, p pintura, s sombrero */
const COSM_T={u:UNIFORMES,p:PINTURAS,s:SOMBREROS},COSM_C={u:'uniforme',p:'pintura',s:'sombrero'},cosmAct=t=>({u:uniformeAct,p:pinturaAct,s:sombreroAct})[t]();
/* mapa de colores del capitán con el uniforme puesto (el pelo no cambia) */
const mapaCap=(id,uni)=>{const u=UNIFORMES[uni||uniformeAct()];return{...CAPITANES[id].map,...(u&&u.map||{})}};
const desbloquearCosm=id=>{LEG.cosm=LEG.cosm||[];if(LEG.cosm.includes(id))return false;LEG.cosm.push(id);return true};

/* pintura: los colores del casco (los de más superficie) se reparten por luminosidad entre los 3 tonos */
const _cascos={};
const lumHex=h=>{const n=parseInt(h.slice(1),16);return(.3*(n>>16)+.59*(n>>8&255)+.11*(n&255))/255};
const mezcla=(a,b,t)=>{const A=parseInt(a.slice(1),16),B=parseInt(b.slice(1),16),f=s=>Math.round((A>>s&255)*(1-t)+(B>>s&255)*t);return'#'+((1<<24)+(f(16)<<16)+(f(8)<<8)+f(0)).toString(16).slice(1)};
function coloresCasco(d){if(_cascos[d.id])return _cascos[d.id];const A={};let tot=0;
 for(const q of d.P()){const o=q[q.length-1];if(o&&typeof o==='object'&&o.glow)continue;let a=0,c;
  if(q[0]==='r'){a=q[3]*q[4];c=q[5]}else if(q[0]==='e'){a=Math.PI*q[3]*q[4];c=q[5]}
  else if(q[0]==='p'){const s=q[1];for(let i=0;i<s.length;i+=2){const j=(i+2)%s.length;a+=s[i]*s[j+1]-s[j]*s[i+1]}a=Math.abs(a)/2;c=q[2]}else continue;
  if(typeof c!=='string'||c[0]!=='#'||c.length!==7||c===ENG)continue;A[c]=(A[c]||0)+a;tot+=a}
 return _cascos[d.id]=Object.entries(A).filter(([c,a])=>a>tot*.025&&lumHex(c)>.1).sort((x,y)=>y[1]-x[1]).slice(0,7).map(e=>e[0])}
function mapaPintura(d,pin){const p=PINTURAS[pin];if(!p||!p.c)return null;const cs=coloresCasco(d),L=cs.map(lumHex),lo=Math.min(...L),hi=Math.max(...L),M={};
 cs.forEach((c,i)=>{const t=hi>lo?(L[i]-lo)/(hi-lo):.5;M[c]=t<.5?mezcla(p.c[0],p.c[1],t*2):mezcla(p.c[1],p.c[2],(t-.5)*2)});return M}
/* prims del casco del jugador con su pintura (los que no son del jugador no pasan por aquí) */
const pintarCasco=(P,d,pin)=>{const M=mapaPintura(d,pin===undefined?pinturaAct():pin);return M?RE(P,M):P};

/* taquilla: una pestaña del legado */
/* todas las muestras de sombrero ocupan lo mismo de alto, para que las cartas queden alineadas */
const cosmImg=(c,an)=>`<span class="cosm-img">${im(big(c,c.width*6,c.height*6),an*c.width/24)}</span>`;
function htmlTaquilla(){
 const muestraCap=u=>{const id=P&&P.cap?P.cap.id:'varo';return im(retratoCap(id,72,u),6.4)};
 const muestraNave=p=>{const d=SHIPS.find(s=>s.id===(P&&P.nave?P.nave.id:'ballena'))||SHIPS[0],c=raster(...tamNave(d),shipP({canon:1,torretas:0,motor:1,escudo:0,blindaje:0,garfio:0},d,undefined,p)),k=Math.max(c.width,c.height)*2;return im(big(c,k,k),6.4)};
  /* cada sombrero se enseña suelto y en grande; el «de siempre» es la gorra del capitán de la partida (o la de Varo, si lleva tocado propio) */
 const capS=P&&P.cap&&puedeSombrero(P.cap.id)?P.cap.id:'varo',muestraMedida=(s,c)=>cosmImg(raster(22,17,SOB(T(capArte2(c,0,'base',s),-7,0))),10),muestraSomb=s=>{const A=arteSombrero(s,capS),[x0,y0,x1,y1]=cajaPiezas(A);return cosmImg(raster(Math.ceil(x1-x0),Math.ceil(y1-y0),SOB(T(A,-x0,-y0))),10.5)};
 /* lo que está a la venta se ve a todo color; apagado, solo lo que se gana de otra forma o es de un capitán que aún no tienes */
 /* los sombreros a medida se ponen y se quitan por capitán; si ese capitán aún no es tuyo, primero hay que conseguirlo */
 const carta=(tipo,id,o,img)=>{const k=tipo+':'+id,t=cosmTiene(k),puesto=o.cap?sombreroMedida(o.cap)===id:cosmAct(tipo)===id,falta=o.cap&&!t&&!LEG.caps.includes(o.cap);
  return`<div class="carta${puesto?' on':''}${t||o.coste&&!falta?'':' bloq'}">${img}<b class="au">${o.n}</b>${o.cap?`<span class="nota"><b>${CAPITANES[o.cap].n}</b></span>`:''}<span class="nota">${o.d}</span>${
   puesto?(o.cap?`<button class="sec" data-a="quitar" data-v="${k}">Quitárselo</button>`:'<span class="tag vd">PUESTO</span>'):falta?`<span class="nota">${o.coste} de renombre. Primero, consigue ${CAPITANES[o.cap].fem?'a la capitana':'al capitán'}.</span>`:t?`<button class="sec" data-a="poner" data-v="${k}">Ponérselo</button>`:o.coste?`<button data-a="cosm" data-v="${k}" ${LEG.renombre<o.coste?'disabled':''}>${o.coste} renombre</button>`:`<span class="tag">${o.de}</span>`}</div>`};
 return`<span class="nota">Lo que te pongas se verá en todas tus partidas. Lo que no está a la venta se gana con rangos, logros y cofres de botín.</span>
 <h3 style="margin:.6cqw 0">Uniformes</h3><div class="grid g4">${Object.entries(UNIFORMES).map(([id,o])=>carta('u',id,o,muestraCap(id))).join('')}</div>
 <h3 style="margin:.6cqw 0">Sombreros para todos</h3><span class="nota">Para quien lleve gorra. Okoro, Zhe y Vantor llevan su propio tocado: solo lo cambian por el suyo a medida.</span><div class="grid g4">${Object.entries(SOMBREROS).filter(([,o])=>!o.cap).map(([id,o])=>carta('s',id,o,muestraSomb(id))).join('')}</div>
 <h3 style="margin:.6cqw 0">Sombreros a medida</h3><span class="nota">Cada uno es de un solo capitán, y manda sobre el sombrero para todos.</span><div class="grid g4">${Object.entries(SOMBREROS).filter(([,o])=>o.cap).map(([id,o])=>carta('s',id,o,muestraMedida(id,o.cap))).join('')}</div>
 <h3 style="margin:.6cqw 0">Pinturas de nave</h3><div class="grid g4">${Object.entries(PINTURAS).map(([id,o])=>carta('p',id,o,muestraNave(id))).join('')}</div>`}
const accionesTaquilla=volver=>({
 cosm:k=>{const[t,id]=k.split(':'),o=(COSM_T[t]||{})[id];if(!o||!o.coste||cosmTiene(k)||LEG.renombre<o.coste||o.cap&&!LEG.caps.includes(o.cap))return;LEG.renombre-=o.coste;desbloquearCosm(k);ponerCosm(t,id);guardarLegado();alCambiarCosm(t);sfx('logro');volver()},
 poner:k=>{const[t,id]=k.split(':');if(!COSM_T[t]||!cosmTiene(k))return;ponerCosm(t,id);guardarLegado();alCambiarCosm(t);sfx('click');volver()},
 quitar:k=>{const id=k.split(':')[1],o=SOMBREROS[id];if(!o||!o.cap)return;if(LEG.sombreros)delete LEG.sombreros[o.cap];guardarLegado();alCambiarCosm('s');sfx('click');volver()}});
const ponerCosm=(t,id)=>{const o=COSM_T[t][id];if(o.cap)LEG.sombreros={...(LEG.sombreros||{}),[o.cap]:id};else LEG[COSM_C[t]]=id};
/* con una partida en marcha, el capitán se vuelve a pintar con lo que lleve puesto */
function alCambiarCosm(t){if(t!=='p'&&P&&P.cap&&spr.cap)registrarCap(P.cap.id)}
