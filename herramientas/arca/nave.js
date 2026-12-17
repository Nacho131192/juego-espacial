/* Campaña del Arca · fase 3, bloque C: bocetos de la nave Arca precursora (obsidiana y oro), para elegir antes de implementar.
   Mismas primitivas que el juego (gfx.js). Naves del jugador: 60×90, con el morro hacia arriba.
   Lenguaje precursor: obsidiana casi negra, vetas y anillos de oro, luz dorada; las tres gemas de la llave
   (verde del Zumbido, azul del Reflejo, cian del Eco) porque la nave lleva el pulso de la llave. */
const NO1='#1c1a22',NO2='#141218',NO3='#2a2630',NO4='#3a3442',NOO='#e0b84a',NOO2='#a8842e',NOL='#ffd86a',NOB='#fff4d0';
const GEMA={zumbido:'#7dff9a',reflejo:'#7ddcf7',eco:'#7fe3ff'};
/* medio anillo de oro (elipse) hecho con trazos; a0..a1 en grados (0 = derecha, 90 = abajo) */
const anilloN=(cx,cy,rx,ry,w,col,a0=0,a1=360)=>{const L=[],n=Math.max(8,Math.round((a1-a0)/15));for(let i=0;i<n;i++){const t0=(a0+(a1-a0)*i/n)*Math.PI/180,t1=(a0+(a1-a0)*(i+1)/n)*Math.PI/180;
 L.push(['l',cx+Math.cos(t0)*rx,cy+Math.sin(t0)*ry,cx+Math.cos(t1)*rx,cy+Math.sin(t1)*ry,w,col])}return L};
/* una gema en rombo con su brillo; f alterna el brillo entre fotogramas */
const gemaN=(x,y,s,col,f=0)=>[['p',[x,y-s*1.3,x+s,y,x,y+s*1.3,x-s,y],'#0c0b10'],['p',[x,y-s,x+s*.75,y,x,y+s,x-s*.75,y],col,{glow:1}],['r',x-.5,y-s*.6,1,1,'#ffffff',{glow:1,t:f?.6:1}]];

/* A · La llave: un obelisco de obsidiana atravesado por un anillo de oro, como el Arca; las tres gemas en el espinazo
   y un diente de llave en la popa */
const NAVE_LLAVE=(f=0)=>[
 /* la mitad de atrás del anillo, detrás del casco */
 ...anilloN(30,44,27,8,1.6,NOO2,180,360),
 /* aletas en cuchilla */
 ['p',[22,50,5,72,8,78,22,66],NO3,{g:'m'}],['p',[38,50,55,72,52,78,38,66],'#221e28',{g:'m'}],
 ['p',[23,22,12,34,14,38,23,32],NO3],['p',[37,22,48,34,46,38,37,32],'#221e28'],
 /* el espinazo */
 ['p',[30,2,38,14,38,70,34,86,26,86,22,70,22,14],NO1,{g:'c'}],['p',[30,2,38,14,38,70,34,86,30,86],NO2,{g:'c'}],
 /* el diente de la llave, a estribor de la popa */
 ['r',36,72,8,4,NO3],['r',36,79,6,3,NO3],['r',43,72,1,4,NOO],['r',41,79,1,3,NOO2],
 /* la mitad de delante del anillo */
 ...anilloN(30,44,27,8,1.6,NOO,0,180),...anilloN(30,44,27,8,.6,NOL,20,160),
 /* las tres gemas de la llave */
 ...gemaN(30,22,3,GEMA.zumbido,f),...gemaN(30,44,3.4,GEMA.reflejo,f),...gemaN(30,64,3,GEMA.eco,f),
 ['r',26,84,3,3,NOL,{glow:1}],['r',31,84,3,3,NOL,{glow:1}],
 ...DT([['l',30,2,22,14,.6,NOO,1],['l',30,2,38,14,.5,NOO2,.9],['l',22,14,22,70,.5,'#4a4452',.9],['l',22,70,26,86,.5,NOO2,.8],
  ['r',23,30,14,.5,NOO,.85],['r',23,56,14,.5,NOO,.85],['r',23,74,14,.5,NOO2,.7],['l',5,72,22,50,.5,NOO,.8],['l',55,72,38,50,.4,NOO2,.7],
  ...[[25,12],[35,12],[25,78],[35,78]].map(([x,y])=>['r',x-.5,y-.5,1,1,NOO,.9])])];

/* B · La puerta: el casco es un arco de obsidiana con dos puntas hacia delante, y entre ellas la luz blanca de la
   puerta del Arca. Las gemas, en las puntas y en la popa */
const NAVE_PUERTA0=(f=0)=>[
 /* la luz de la puerta, entre las dos puntas */
 ['r',23,12,14,38,NOB,{glow:1,t:f?.85:1}],['r',26,16,8,32,'#ffffff',{glow:1}],
 /* el arco: dos puntas unidas por la popa */
 ['p',[8,22,14,8,22,4,23,10,23,50,37,50,37,10,38,4,46,8,52,22,55,64,48,82,12,82,5,64],NO1,{g:'c'}],
 ['p',[37,10,38,4,46,8,52,22,55,64,48,82,30,82,30,50,37,50],NO2,{g:'c'}],
 /* alerones bajos */
 ['p',[5,58,0,74,4,78,10,70],NO3],['p',[55,58,60,74,56,78,50,70],'#221e28'],
 /* el marco de oro de la puerta */
 ['r',22,10,1.4,41,NOO],['r',36.6,10,1.4,41,NOO],['r',22,49.6,16,1.4,NOO],
 ...anilloN(30,66,14,6,1.4,NOO2,180,360),...anilloN(30,66,14,6,1.4,NOO,0,180),
 /* las gemas */
 ...gemaN(18,16,2.6,GEMA.zumbido,f),...gemaN(42,16,2.6,GEMA.reflejo,f),...gemaN(30,66,3.2,GEMA.eco,f),
 ['r',20,80,3,3,NOL,{glow:1}],['r',37,80,3,3,NOL,{glow:1}],
 ...DT([['l',22,4,14,8,.6,NOO,1],['l',14,8,8,22,.5,NOO2,.9],['l',38,4,46,8,.5,NOO2,.9],['l',8,22,5,64,.5,'#4a4452',.9],['l',5,64,12,82,.5,NOO2,.8],
  ['r',8,40,14,.5,NOO,.8],['r',38,40,14,.5,NOO,.8],['r',12,76,36,.5,NOO2,.7],
  ...[[14,30],[46,30],[12,56],[48,56]].map(([x,y])=>['r',x-.5,y-.5,1,1,NOO,.9])])];

/* B, con más definición: puntas más finas y afiladas, la luz de la puerta que tiñe sus caras interiores, una quilla
   con el anillo y el Eco, placas con juntas de oro, glifos como los de las columnas de la puerta y tres toberas */
const cruzN=(x,y,c=NOO,a=.9)=>[['r',x-.5,y-1.5,1,3,c,{t:a}],['r',x-1.5,y-.5,3,1,c,{t:a}]];
const NAVE_PUERTA=(f=0)=>{const T=f?.8:1;return[
 /* la luz de la puerta: halo, cuerpo y núcleo blanco */
 ['r',21,6,18,45,NOB,{glow:1,t:T}],['r',24,10,12,39,'#fffaf0',{glow:1}],['r',27,13,6,34,'#ffffff',{glow:1}],
 /* alerones, detrás del casco */
 ['p',[7,50,0,64,1,72,9,64],'#221e28',{g:'m'}],['p',[53,50,60,64,59,72,51,64],'#18161c',{g:'m'}],
 /* el casco: dos puntas afiladas unidas por la popa */
 ['p',[17,2,21.5,6,22,50,38,50,38.5,6,43,2,54,28,56,44,54,62,48,78,40,86,20,86,12,78,6,62,4,44,6,28],NO1,{g:'c'}],
 ['p',[30,50,38,50,38.5,6,43,2,54,28,56,44,54,62,48,78,40,86,30,86],NO2,{g:'c'}],
 /* facetas: la cara de fuera de cada punta, con luz de arriba a la izquierda */
 ['p',[17,2,6,28,9.5,29,18,7],NO4],['p',[43,2,54,28,50.5,29,42,7],NO3],
 ['p',[6,28,4,44,7.5,44,9.5,29],NO3],['p',[54,28,56,44,52.5,44,50.5,29],'#221e28'],
 /* la quilla: una placa más clara con el anillo y el Eco */
 ['p',[13,60,47,60,44,76,37,82,23,82,16,76],NO3],['p',[30,60,47,60,44,76,37,82,30,82],'#221e28'],
 ...anilloN(30,70,11,4.6,1.2,NOO2,180,360),...gemaN(30,70,3,GEMA.eco,f),...anilloN(30,70,11,4.6,1.2,NOO,0,180),
 /* las toberas */
 ...[18.5,27.5,36.5].flatMap(x=>[['r',x,83,5,3.4,'#0c0b10'],['r',x,83,5,.8,NOO2],['r',x+1.2,84.4,2.6,1.8,NOL,{glow:1,t:T}]]),
 /* el umbral de la puerta, en oro, con un escalón */
 ['r',21.5,49.4,17,1.8,NOO],['r',23,51.2,14,.9,NOO2],
 /* la luz tiñe las caras interiores de las puntas */
 ['r',20.6,7,1,43,NOL,{t:.75}],['r',38.4,7,1,43,NOL,{t:.55}],
 /* las gemas en las puntas */
 ...gemaN(17,12,2.4,GEMA.zumbido,f),...gemaN(43,12,2.4,GEMA.reflejo,f),
 /* glifos, como los de las columnas de la puerta */
 ...[20,27,34].flatMap(y=>[...cruzN(12.5,y),...cruzN(47.5,y,NOO2,.85)]),
 ...DT([
  /* perfil: oro con luz a la izquierda, más apagado a la derecha */
  ['l',17,2,6,28,.6,NOO,1],['l',6,28,4,44,.5,NOO,.85],['l',4,44,6,62,.5,NOO2,.8],['l',6,62,12,78,.5,NOO2,.7],['l',12,78,20,86,.5,NOO2,.6],
  ['l',43,2,54,28,.5,NOO2,.85],['l',54,28,56,44,.5,NOO2,.7],['l',17,2,21.5,6,.5,NOL,1],['l',43,2,38.5,6,.5,NOL,.9],
  /* juntas de las placas */
  ['r',5,44,17,.5,NOO,.8],['r',38,44,17,.5,NOO2,.75],['r',7,56,15.5,.5,NOO2,.7],['r',38.5,56,14.5,.5,NOO2,.6],
  ['l',22,50,13,60,.5,'#4a4452',.9],['l',38,50,47,60,.5,'#4a4452',.8],['r',13,60,34,.5,NOO,.85],
  /* remaches */
  ...[[9,48],[51,48],[10,66],[50,66],[18,79],[42,79]].map(([x,y])=>['r',x-.5,y-.5,1,1,NOO,.9])])]};

const NAVE_ARCA_ALTS=[
 {id:'B',n:'La puerta (antes)',d:'El primer boceto, para comparar.',w:60,h:90,P:NAVE_PUERTA0},
 {id:'B2',n:'La puerta, con más definición',d:'Puntas más finas y afiladas, la luz de la puerta tiñendo sus caras interiores, una quilla con el anillo y el Eco, placas con juntas de oro, glifos como los de las columnas de la puerta y tres toberas.',w:60,h:90,P:NAVE_PUERTA}];
