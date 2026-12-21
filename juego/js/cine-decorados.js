/* La Sombra del Leviatán: decorados de las cinemáticas
   Cada decorado devuelve sus láminas ya pintadas e iluminadas, y las medidas que necesitan los planos:
   s (píxeles por metro), k (escala de una persona), suelo (la altura donde se pisa) y los puntos de interés. */
(()=>{
const{FW,FH,cl,lerp,rep,azar,h2,ruido,fbm,rampa,tono,q,Lam,madera,chapa,rejilla,piedra,tela,liso,U,BOT,MAD,MAD2,MADO,LAT,HIE}=CINE;
const D=CINE.D={};
const texto=(L,t,x,y,px,col,al=1,fu='Silkscreen',ali='left')=>{L.vuelca();L.im=null;const g=L.x;g.save();g.globalAlpha=al;g.font=px+'px '+fu;g.textAlign=ali;g.fillStyle=col;g.fillText(t,x,y);g.restore()};
const AMB=[255,176,90],FRI=[150,190,255],ROJ=[255,70,60],CIA=[92,225,255];

/* ================= pasillo de la estación (P05 y P13) =================
   Alzado lateral. s = 56 px/m: una persona mide 98 px. La pared va de y=70 (techo, a 2,7 m) a y=222; se pisa entre 232 y 246.
   Mide 1280 px y se puede repetir: el borde derecho empalma con el izquierdo. */
D.pasillo=()=>{const Lw=1280,s=56,yT=64,yW=70,yS=222,yF=228,L=new Lam(Lw,FH),rnd=azar(11);
 const mW=chapa('#2d313e',{pw:67,ph:76,s:3,rem:2,oxi:.6}),mF=rejilla('#252830',{pw:46,ph:9}),rT=rampa('#181a22');
 /* techo visto desde abajo: planchas y viguetas */
 L.rect(0,0,Lw,yT,(X,Y,i,j)=>{const u=X%134,v=Y/yT;let t=.34+v*.26+(fbm(X*.05,Y*.2)-.5)*.2;if(u<9)t=.2+v*.2;else if(u<10.2)t+=.16;if(Math.abs(Y-22)<.5||Math.abs(Y-44)<.5)t-=.14;return q(rT,t,i,j)});
 L.rect(0,yW,Lw,yS-yW,(X,Y,i,j)=>mW(X,Y-yW,i,j));
 L.rect(0,yF,Lw,FH-yF,(X,Y,i,j)=>mF(X,46*Math.log(1+(Y-yF)/24),i,j,(Y-yF)/50*.07));
 /* mugre: la pared se oscurece hacia el suelo y hacia el techo */
 L.sdeg(0,yS-40,Lw,40,'aba',.7).sdeg(0,yW,Lw,34,'arr',.85).sdeg(0,yF,Lw,12,'arr',.9);
 const P=[],DD=[];
 /* cornisa, rodapié y costillas de la estructura */
 P.push(['r',0,yT,Lw,6.4,'#3c4152',{rr:0}],['r',0,yS,Lw,6.4,'#30333d',{rr:0}]);
 for(let x=0;x<Lw;x+=268){P.push(['r',x-5.5,yW,11,yS-yW,'#383d4c',{rr:0}]);for(let y=yW+8;y<yS;y+=19)DD.push(['e',x-2.6,y,.8,.8,'#6a7088',.9],['e',x+2.6,y,.8,.8,'#6a7088',.9]);DD.push(['r',x-5.5,yW,1,yS-yW,'#5a6076',.95],['r',x+4.5,yW,1,yS-yW,'#1c1e26',.1])}
 /* tuberías que corren bajo el techo, con abrazaderas, bridas y una llave de paso */
 P.push(['r',0,75,Lw,10,'#5a5038',{rr:0}],['r',0,88.5,Lw,4.4,'#3c4a5c',{rr:0}],['r',0,96,Lw,3,'#6a3030',{rr:0}]);
 for(let x=40;x<Lw;x+=134){P.push(['r',x-1.6,72,3.2,29,GM3,{rr:0}],['r',x-3,73.6,6,2.4,GM2],['r',x-3,86.6,6,2,GM2],['r',x-3,99.4,6,2,GM2])}
 for(let x=107;x<Lw;x+=201)P.push(['r',x-1.7,73.6,3.4,12.8,'#6c6046']);
 for(const x of[352,992]){P.push(['r',x-2,88,4,5.4,GM1],['l',x,88,x,82,1.2,GM4],['e',x,80,5.4,5.4,'#8a2c2c'],['e',x,80,3.4,3.4,'#2d313e'],['l',x-4.6,80,x+4.6,80,1,'#8a2c2c'],['l',x,75.4,x,84.6,1,'#8a2c2c'],['e',x,80,1.2,1.2,GM4])}
 DD.push(['r',0,75,Lw,.7,'#8a7c58',1],['r',0,88.5,Lw,.6,'#6a7c92',1],['r',0,96,Lw,.5,'#a85050',1],['r',0,yT,Lw,.7,'#5c6480',1],['r',0,yS,Lw,.7,'#565b6c',1]);
 /* cables que cuelgan entre abrazaderas */
 for(let x=40;x<Lw;x+=134){const n=10,cae=4+rnd()*7;for(let i=0;i<n;i++){const a=i/n,b=(i+1)/n,y=u=>101.5+Math.sin(u*Math.PI)*cae;DD.push(['l',x+a*134,y(a),x+b*134,y(b),.7,'#14151b',.2])}
  if(rnd()<.5){const c2=3+rnd()*5;for(let i=0;i<n;i++){const a=i/n,b=(i+1)/n,y=u=>102.4+Math.sin(u*Math.PI)*c2;DD.push(['l',x+a*134,y(a),x+b*134,y(b),.5,'#3a2a1e',.3])}}}
 /* franjas de peligro del rodapié */
 for(let x=0;x<Lw;x+=160)for(let i=0;i<6;i++)DD.push(['p',[x+24+i*6,yS+1,x+27+i*6,yS+1,x+24.4+i*6,yS+5.6,x+21.4+i*6,yS+5.6],'#c9a227',.85]);
 /* puertas: correderas de dos hojas (A) y escotilla de mamparo con volante (B), con su piloto rojo */
 const pilotos=[],PUERTAS=[];
 const puertaA=x=>{const h=115,w=62,y=yS-h;PUERTAS.push(x);pilotos.push([x,y-12]);
  P.push(['r',x-w/2-5,y-6,w+10,h+6,'#3e4354',{rr:1.4}],['r',x-w/2,y,w,h,'#0e1016',{rr:0}],['r',x-w/2+1,y+1,w/2-1.6,h-1,'#262b38',{rr:0}],['r',x+.6,y+1,w/2-1.6,h-1,'#232834',{rr:0}],
   ['r',x-w/2+5,y+8,w/2-10.6,38,'#1c202b'],['r',x+4.6,y+8,w/2-10.6,38,'#1a1e28'],['r',x-w/2+5,y+54,w/2-10.6,46,'#1f2430'],['r',x+4.6,y+54,w/2-10.6,46,'#1d222d'],
   ['r',x-w/2+8,y+13,w/2-16.6,6,'#0a0c12',{rr:0}],['r',x+7.6,y+13,w/2-16.6,6,'#0a0c12',{rr:0}],
   ['r',x-11,y-17,22,10,'#2a2d38'],['r',x-7,y-14.6,14,5,'#ff3a3a',{glow:1}],
   ['r',x+w/2+9,yS-80,10,16,GM3],['r',x+w/2+10.4,yS-78.4,7.2,5,'#0c1418',{rr:0}]);
  DD.push(['r',x-w/2-5,y-6,w+10,.8,'#6a7088',1],['l',x,y+1,x,yS,.7,'#07080c',0],...rep(7,i=>['p',[x-w/2+2+i*8.4,yS-8,x-w/2+5+i*8.4,yS-8,x-w/2+2.4+i*8.4,yS-2,x-w/2-.6+i*8.4,yS-2],'#c9a227',.8]),
   ['r',x+w/2+11.4,yS-77.4,3,.7,'#5ce1ff',1],['r',x+w/2+11.4,yS-75.6,5,.7,'#2a7a94',1],...rep(6,i=>['r',x+w/2+10.8+(i%3)*2.6,yS-71+(i/3|0)*2.8,1.4,1.4,'#8a90a4',.7]),['r',x+w/2+11,yS-65.6,2,1.2,'#ff4d4d',1],
   ['r',x-w/2+9,y+14.6,6,.6,'#3a8aa8',.8],['r',x+8.6,y+14.6,4,.6,'#3a8aa8',.8])};
 const puertaB=x=>{const h=112,w=60,y=yS-h;PUERTAS.push(x);pilotos.push([x,y-13]);
  P.push(['r',x-w/2-6,y-7,w+12,h+7,'#424758',{rr:9}],['r',x-w/2,y,w,h,'#2e3340',{rr:7}],['r',x-w/2+5,y+5,w-10,h-9,'#272c38',{rr:5}],
   ['r',x-w/2-9,y+16,7,12,GM2],['r',x-w/2-9,y+76,7,12,GM2],['e',x,y+52,12,12,'#70747e'],['e',x,y+52,8.6,8.6,'#272c38'],...rep(3,i=>{const a=i*Math.PI/3;return['l',x+Math.cos(a)*10.4,y+52+Math.sin(a)*10.4,x-Math.cos(a)*10.4,y+52-Math.sin(a)*10.4,1.6,'#70747e']}),['e',x,y+52,2.6,2.6,GM4],
   ['r',x-13,y+16,26,9,'#0a0c12',{rr:2}],['r',x-11,y-18,22,10,'#2a2d38'],['r',x-7,y-15.6,14,5,'#ff3a3a',{glow:1}]);
  DD.push(...rep(10,i=>{const a=i/10*6.283;return['e',x+Math.cos(a)*(w/2-2.6)*.94,y+h/2+Math.sin(a)*(h/2-3),.8,.8,'#7a8096',.9]}),['r',x-11,y+17.4,22,.7,'#3a8aa8',.6],
   ...rep(7,i=>['p',[x-w/2+6+i*7.6,yS-7,x-w/2+9+i*7.6,yS-7,x-w/2+6.4+i*7.6,yS-2.4,x-w/2+3.4+i*7.6,yS-2.4],'#c9a227',.75]))};
 puertaA(150);puertaB(470);puertaB(800);puertaA(1100);
 /* cuadros eléctricos, rejillas de ventilación, extintor, intercomunicador */
 const cuadro=x=>{P.push(['r',x,126,30,40,'#2e3546'],['r',x+3,130,24,12,'#121a26',{rr:0}],['l',x+15,126,x+15,101,1.4,'#3a2a1e'],['r',x+5,147,6,6,GM3],['r',x+13,147,6,6,GM3],['r',x+21,147,5,14,GM2]);
  DD.push(['r',x+5,132,5,.7,'#5ce1ff',1],['r',x+12,132,9,.7,'#2a7a94',1],['r',x+5,134.6,12,.7,'#2a7a94',1],['r',x+5,137.2,7,.7,'#2a7a94',1],['r',x+6.6,148.6,2.6,2.6,'#ffd34d',1],['r',x+14.6,148.6,2.6,2.6,'#5cff9a',1],['r',x,126,30,.7,'#5a6480',1],['l',x+23.5,149,x+23.5,159,.7,'#c8324e',.7])};
 const venti=(x,y,w=34,h=13)=>{P.push(['r',x,y,w,h,'#1a1c24']);for(let i=0;i<5;i++)DD.push(['r',x+2,y+2+i*2.3,w-4,.9,'#3c4152',.7]);DD.push(['e',x+1.6,y+1.6,.6,.6,'#6a7088',1],['e',x+w-1.6,y+1.6,.6,.6,'#6a7088',1],['e',x+1.6,y+h-1.6,.6,.6,'#6a7088',1],['e',x+w-1.6,y+h-1.6,.6,.6,'#6a7088',1])};
 cuadro(292);cuadro(930);venti(22,196);venti(596,196);venti(660,196);venti(1210,196);
 /* extintor en su soporte */
 for(const x of[60,700]){P.push(['r',x-5,150,10,26,'#a02a2a',{rr:3}],['r',x-2,145,4,6,GM2],['l',x+2,147,x+8,152,1.2,'#1a1a1e'],['r',x-7,160,14,2.4,GM3,{rr:0}]);DD.push(['r',x-3.4,153,1,18,'#e06a6a',.9],['r',x-3,163,6,5,'#e8e0d0',.8])}
 /* intercomunicador de pared: el mismo aparato que se ve de cerca en P12 */
 for(const x of[556,1196]){P.push(['r',x,128,34,30,GM3],['r',x+3,131,28,17,GM2],['r',x+5,133,24,13,'#160a0c',{rr:0}],['r',x+4,151,9,4,'#2a2c34'],['r',x+22,151.4,3.4,3.4,'#ff4d6d',{glow:1}],['r',x+27,151.4,3.4,3.4,'#ffd34d',{glow:1}]);DD.push(['r',x,128,34,.7,'#6a6d76',1],['l',x+5.6,153,x+11.6,153,.6,'#5ce1ff',1],['l',x+8,158,x+8,222,.9,'#16171d',.2])}
 L.piezas([...P,...DT(DD)]);
 /* rótulos de plantilla, pintadas y un cartel de «se busca» */
 texto(L,'CUBIERTA 3',196,150,8,'#9aa2b8',.42);texto(L,'CAMAROTES ▸',824,122,7,'#c9a227',.5);texto(L,'◂ HANGAR',1136,150,7,'#c9a227',.5);texto(L,'C-07',139,104,6,'#8a90a4',.45);texto(L,'C-12',1089,104,6,'#8a90a4',.45);
 texto(L,'B-2',460,96,6,'#8a90a4',.45);texto(L,'B-3',790,96,6,'#8a90a4',.45);
 L.piezas([['r',372,128,26,34,'#c8b890',{rr:.5}],['e',385,141,6,6.4,'#3a3028'],['r',380,146,10,5,'#3a3028'],...DT([['r',375,131,20,1.4,'#5a2018',.3],['r',376,154,18,1,'#5a4a38',.3],['r',378,157,14,1,'#5a4a38',.3],['r',383,140,1.6,1.6,'#c8b890',.8],['r',386.6,140,1.6,1.6,'#c84040',.7],['e',373.6,129.6,.6,.6,'#3a3028',0],['e',396.4,129.6,.6,.6,'#3a3028',0]])]);
 /* pintada: una calavera a brochazos */
 L.vuelca();L.im=null;{const g=L.x;g.save();g.globalAlpha=.34;g.strokeStyle='#b03040';g.lineWidth=1.4;g.lineCap='round';g.beginPath();g.arc(1010,150,9,3.4,6.1);g.lineTo(1017,160);g.lineTo(1003,160);g.closePath();g.stroke();g.beginPath();g.moveTo(1006,150);g.lineTo(1008,152);g.moveTo(1008,150);g.lineTo(1006,152);g.moveTo(1013,149);g.lineTo(1015,152);g.stroke();g.beginPath();g.moveTo(996,166);g.lineTo(1024,172);g.moveTo(1024,165);g.lineTo(996,173);g.stroke();g.restore()}
 /* sombras de contacto y luz: fluorescentes fríos y débiles cada 320 px, y el rojo de los pilotos */
 for(const x of[60,700])L.sdeg(x-8,176,16,8,'arr',.6);
 const lamps=[];for(let x=160;x<Lw;x+=320)lamps.push([x,74,150,.62,FRI],[x,236,120,.34,FRI]);for(const[x,y]of pilotos)lamps.push([x,y,58,.8,ROJ]);
 L.luz(lamps,.34,{ap:1.05});
 return{im:L.fin(),ancho:Lw,s,k:s/20,suelo:238,yS,yF,puertas:PUERTAS,pilotos}};

/* ================= cantina (P03 y P11) =================
   Vista de frente con un punto de fuga. La cámara está a 1,5 m del suelo: el horizonte (y=112) corta a todas las personas
   a la misma altura del cuerpo, estén cerca o lejos. Un punto del suelo que se ve a la altura y mide s=(y−112)/1,5 px/m,
   y eso fija el tamaño de quien pisa ahí. Sala de 10 m de ancho, 9 m de fondo y 3,4 m de alto. */
D.cantina=()=>{const VX=320,VY=112,HC=1.5,F=384,ZB=9,sB=F/ZB,yB=VY+HC*sB,AL=3.4,AN=5.06,yT=VY-(AL-HC)*sB,xL=VX-AN*sB,xR=VX+AN*sB,y0=VY+(yB-VY)*VX/(VX-xL),xT=VX-(VX-xL)*VY/(VY-yT);
 const sY=y=>(y-VY)/HC,pr=(X,h,Z)=>{const s2=F/Z;return[VX+X*s2,VY+(HC-h)*s2,s2]};
 const L=new Lam(FW,FH),rnd=azar(7);
 const mS=madera('#4c3424',{an:17,la:230,s:4,fu:.3,con:1.15}),mT=madera('#38261a',{an:26,la:500,s:9,fu:.3}),mP=madera('#3e2b20',{an:20,la:420,s:5,fu:.4,con:.9}),mZ=madera('#4a3324',{an:14,la:300,s:6,fu:.4}),rV=rampa('#2c1c14'),rR=rampa('#5a3c28');
 L.rect(0,0,FW,FH,()=>[12,9,8]);
 /* techo de tablas con vigas atravesadas */
 L.pol([xL,yT,xR,yT,FW-xT,0,xT,0],(X,Y,i,j)=>{const s2=(VY-Y)/(AL-HC),Xw=(X-VX)/s2,Z=F/s2,zb=(Z+.5)%1.5;
  if(zb<.26)return q(rV,zb<.04?.72:.4+(ruido(Xw*9,Z*40)-.5)*.2,i,j);return mT(Xw*100+2000,Z*100,i,j,zb<.42?-.2:-.04,100/s2*.4)});
 /* paredes laterales: tablas verticales y zócalo */
 const lado=(X,Y,i,j,sg)=>{const s2=sg*(X-VX)/AN,Z=F/s2,hh=HC-(Y-VY)/s2;if(hh<0||hh>AL)return null;
  if(Math.abs(hh-1.02)<.035)return q(rR,.62,i,j);if(hh<.1)return q(rR,.3,i,j);return hh<1?mZ(Z*100,hh*100+500,i,j,-.12,100/s2*.4):mP(Z*100+sg*700,hh*100+900,i,j,-.1,100/s2*.4)};
 L.pol([0,0,xT,0,xL,yT,xL,yB,0,y0],(X,Y,i,j)=>lado(X,Y,i,j,-1));L.pol([FW,0,FW-xT,0,xR,yT,xR,yB,FW,y0],(X,Y,i,j)=>lado(X,Y,i,j,1));
 /* pared del fondo */
 L.rect(xL,yT,xR-xL,yB-yT,(X,Y,i,j)=>{const u=(X-xL)/sB*100,hh=(yB-Y)/sB;if(Math.abs(hh-1.02)<.035)return q(rR,.66,i,j);return hh<1?mZ(u,hh*100+500,i,j,0,.9):mP(u,hh*100+900,i,j,.02,.9)});
 /* suelo de tablas que huyen al fondo */
 L.pol([0,y0,xL,yB,xR,yB,FW,y0,FW,FH,0,FH],(X,Y,i,j)=>{const s2=(Y-VY)/HC,Xw=(X-VX)/s2,Z=F/s2;return mS(Xw*100+3000,Z*100,i,j,(fbm(Xw*.9,Z*.9)-.5)*.16,100/s2*.36)});
 /* suciedad en rincones */
 L.sdeg(xL,yB-16,xR-xL,16,'aba',.6).sdeg(xL,yB,xR-xL,9,'arr',.9).sdeg(xL,yT,xR-xL,16,'arr',.8).sdeg(xL,yT,16,yB-yT,'izq',.7).sdeg(xR-16,yT,16,yB-yT,'der',.7);
 let P=[],DD=[];const echa=()=>{L.piezas([...P,...DT(DD)]);P=[];DD=[]};
 /* --- pared del fondo: carpintería --- */
 P.push(['r',xL-2,yT-3,xR-xL+4,7,'#4e3322',{rr:0}],['r',xL-3,yT,7,yB-yT,'#4a3020',{rr:0}],['r',xR-4,yT,7,yB-yT,'#4a3020',{rr:0}],['r',296,yT,7,yB-yT,'#4a3020',{rr:0}],['r',452,yT,7,yB-yT,'#4a3020',{rr:0}]);
 DD.push(['r',xL-2,yT-3,xR-xL+4,.7,'#7a5638',1],['r',296,yT,.8,yB-yT,'#6a4a30',.95],['r',452,yT,.8,yB-yT,'#6a4a30',.95]);
 /* estantería de botellas detrás de la barra (de 1,1 a 2,9 m) */
 P.push(['r',116,52,176,78,'#1e140e',{rr:0}],['r',113,49,5,82,'#5e3e2a',{rr:0}],['r',290,49,5,82,'#5e3e2a',{rr:0}],['r',113,48,182,4,'#6a462e',{rr:0}],['r',202,52,3,78,'#4a3020',{rr:0}]);
 for(const y of[72,90,108,127]){P.push(['r',114,y,180,2.6,'#6a462e',{rr:0}]);DD.push(['r',114,y,180,.6,'#9a6e48',1]);let x=119;
  while(x<288){if(x>198&&x<207){x=208;continue}const r=rnd();
   if(r<.07){P.push(...U.barril(x+5,y,sB,'#7a5636',{w:.22,h:.26}));x+=12}
   else if(r<.14){P.push(...U.jarra(x+2.4,y,sB*1.1),...U.jarra(x+8.6,y,sB*1.1,'#a89870'));x+=13}
   else if(r<.18){P.push(['r',x,y-9,9,9,'#8a6a48'],['r',x,y-6,9,1.2,GM2,{rr:0}]);x+=11}
   else{const hm=.2+rnd()*.14;P.push(...U.botella(x+2,y,sB,BOT[rnd()*BOT.length|0],hm));x+=4.6+rnd()*2.2}}}
 /* timón, sables cruzados y bandera de Ojo Rojo */
 {const cx=374,cy=82,r=21;for(let i=0;i<8;i++){const a=i*Math.PI/4+.2;P.push(['l',cx+Math.cos(a)*4,cy+Math.sin(a)*4,cx+Math.cos(a)*(r+7),cy+Math.sin(a)*(r+7),2,'#6a462e',{g:'tm'}])}
  for(let i=0;i<24;i++){const a=i/24*6.283,b=(i+1)/24*6.283;P.push(['l',cx+Math.cos(a)*r,cy+Math.sin(a)*r,cx+Math.cos(b)*r,cy+Math.sin(b)*r,3.4,'#7a5234',{g:'tm'}])}
  P.push(['e',cx,cy,5.4,5.4,'#8a6040'],['e',cx,cy,2.2,2.2,LAT]);for(let i=0;i<8;i++){const a=i*Math.PI/4+.2;DD.push(['e',cx+Math.cos(a)*r,cy+Math.sin(a)*r,.8,.8,LAT,.9],['e',cx+Math.cos(a)*(r+7),cy+Math.sin(a)*(r+7),1.4,1.4,'#8a6040',.8])}}
 P.push(['l',409,74,443,58,1.6,'#c8cfe0'],['l',443,74,409,58,1.6,'#b8c0d4'],['r',407,73,5,3,LAT],['r',440,73,5,3,LAT],['e',426,66,4.6,4.4,'#d8d0c0'],['r',423.4,68.6,5.2,3.4,'#d8d0c0']);
 DD.push(['r',424,65,1.4,1.6,'#1a1014',0],['r',426.8,65,1.4,1.6,'#1a1014',0],['l',425,70,425,71.6,.4,'#1a1014',0],['l',427,70,427,71.6,.4,'#1a1014',0]);
 P.push(['l',464,43,528,43,1.6,'#2a1c16'],['p',[468,44,524,44,524,118,510,108,496,121,482,108,468,118],'#7a1a26'],['e',496,74,13,12.4,'#d8d0c0'],['r',488.6,82,14.8,8.6,'#d8d0c0'],['e',490.6,74.6,3.7,3.9,'#1a1014'],['e',501.4,74.6,3.7,3.9,'#1a1014'],['e',501.4,74.6,1.9,1.9,'#ff4d6d',{glow:1}],['p',[496,79,494,83.4,498,83.4],'#1a1014']);
 DD.push(['l',492,85,492,90,.6,'#1a1014',0],['l',496,85,496,90.4,.6,'#1a1014',0],['l',500,85,500,90,.6,'#1a1014',0],['l',474,47,474,112,.6,'#4a0e18',.2],['l',518,47,518,112,.6,'#4a0e18',.2],['l',484,46,485,106,.5,'#9a2a38',.8],['l',508,46,507,106,.5,'#5a121c',.2],
  ['l',480,96,512,104,1,'#d8d0c0',.75],['l',512,96,480,104,1,'#d8d0c0',.75],...rep(4,i=>['e',470+i*17.4,43,1.2,1.2,LAT,.9]));
 /* puerta de salida: 1 m × 2,1 m */
 {const x=404,w=44,h=2.1*sB,y=yB-h;P.push(['r',x-4,y-5,w+8,h+5,'#5a3a26',{rr:1}],['r',x,y,w,h,'#3a2619',{rr:0}],...rep(5,i=>['r',x+.6+i*8.7,y+.6,8.2,h-.6,i%2?'#4a3020':'#44291c',{rr:0}]),
   ['r',x,y+12,w,4,HIE,{rr:0}],['r',x,y+h-20,w,4,HIE,{rr:0}],['e',x+w/2,y+32,8,8,'#2a1c14'],['e',x+w/2,y+32,6,6,'#0c0a10'],['e',x+w-7,y+h*.52,2.2,2.2,LAT],['r',x+10,y-13,24,7,'#3a2418']);
  DD.push(['r',x-4,y-5,w+8,.7,'#8a6040',1],['r',x,y+12,w,.6,'#9da0a8',1],['r',x,y+h-20,w,.6,'#9da0a8',1],...rep(5,i=>[['e',x+4.6+i*8.7,y+14,.6,.6,'#c8cfe0',1],['e',x+4.6+i*8.7,y+h-18,.6,.6,'#c8cfe0',1]]),['l',x+w/2-6,y+32,x+w/2+6,y+32,.6,'#2a1c14',.3],['l',x+w/2,y+26,x+w/2,y+38,.6,'#2a1c14',.3],['e',x+w/2-2,y+30,1.2,1,'#3a4a6a',.5])}
 /* carteles de «se busca» */
 for(const[x,y]of[[306,96],[330,104],[458,132]]){P.push(['r',x,y,13,17,'#c8b890',{rr:.3}],['e',x+6.5,y+7,3.2,3.4,'#4a3a2c']);DD.push(['r',x+2,y+1.6,9,.8,'#6a2018',.3],['r',x+2.4,y+12.6,8,.6,'#6a5a48',.3],['r',x+3.4,y+14.4,6,.6,'#6a5a48',.3])}
 /* barriles, sacos y un ancla contra la pared de la derecha */
 P.push(...U.barril(476,yB+1,sB,'#6b4a30'),...U.barril(503,yB+2,sB,'#624428'),...U.barril(489,yB-37,sB,'#7a5636',{w:.5,h:.6}),...U.saco(526,yB+2,sB));
 echa();
 /* el tabernero, detrás de la barra: va pintado en el decorado para que la barra lo tape hasta la cintura */
 {const kb=sY(178)/20,T=CINE.figura([...SOB(sinPieza(ENE_PIR(0),'arma')),['r',9,26,3.6,4.2,'#b8a880'],['r',9,26,3.6,.8,'#f0e8d0',{n:1,t:1}]],FIG2[0],FIG2[1],kb,FIG2[2]);L.img(T.im,236-T.ax,178-T.ay)}
 /* --- la barra: 1,1 m de alto, con su frente de paneles y un reposapiés de latón --- */
 {const yb=181,st=sY(yb),h=1.1*st,y=yb-h;P.push(['r',110,y,190,h,'#4a3022',{rr:0}],...rep(9,i=>['r',113+i*20.6,y+6,18.6,h-13,i%2?'#523624':'#4c3221']),['r',110,yb-5,190,5,'#33201a',{rr:0}],['r',106,y-3.2,198,4.6,'#7a5234',{rr:1}],['r',112,yb-12,186,1.5,LAT,{rr:0}]);
  DD.push(['r',106,y-3.2,198,.7,'#b08458',1],['r',110,y+1.4,190,.6,'#2e1c12',.1],...rep(9,i=>['r',114.4+i*20.6,y+7.4,15.8,.5,'#6a4a30',.9]),...rep(5,i=>['r',118+i*44,yb-12,1,7,LAT,.5]),['r',112,yb-12,186,.5,'#f0d890',1]);
  /* sobre la barra: jarras, botellas, un barrilito con grifo, una vela y el loro */
  P.push(...U.jarra(126,y-3.2,st*1.1),...U.jarra(134,y-3.2,st*1.1,'#a89870'),...U.botella(150,y-3.2,st,BOT[0]),...U.botella(156,y-3.2,st,BOT[3],.24),...U.jarra(186,y-3.2,st*1.1),...U.botella(262,y-3.2,st,BOT[4]),...U.jarra(278,y-3.2,st*1.1,'#a89870'),
   ['r',204,y-19,22,16,'#7a5636',{rr:3}],['r',202,y-5,5,2,MADO],['r',223,y-5,5,2,MADO],['r',213,y-9,3.4,2,LAT],['r',170,y-9,2.4,6,'#e8dcc0'],['e',171.2,y-10.6,1.3,1.9,'#ffd34d',{glow:1}]);
  DD.push(['r',204,y-15,22,.8,GM2,.4],['r',204,y-8,22,.8,GM2,.4],['e',215,y-12,5.6,5.6,'#6a4a30',.4]);
  /* loro */
  P.push(['e',290,y-12,3.2,4.6,'#2f8a4a'],['e',291,y-17,2.6,2.6,'#3aa85a'],['p',[293,y-17.6,296,y-16.6,293,y-15.4],'#e8b040'],['p',[288,y-9,286,y-2,289.6,y-4],'#c8324e']);DD.push(['r',291.4,y-17.8,.7,.7,'#101010',0],['l',289,y-12,290,y-8,.5,'#1e6a36',.25])}
 /* taburetes de la barra */
 for(const x of[142,178,214,262])P.push(...U.taburete(x,187,sY(187)));
 /* --- paredes laterales: baldas con botellas que huyen, y lo que cuelga --- */
 for(const sg of[-1,1]){for(const hh of[1.95,2.5]){const a=pr(sg*AN,hh,6.05),b=pr(sg*AN,hh,8.85);P.push(['p',[a[0],a[1],b[0],b[1],b[0],b[1]+.07*b[2],a[0],a[1]+.07*a[2]],'#6a462e']);
   for(let Z=6.15;Z<8.8;Z+=.2+rnd()*.14){const[x,y,s2]=pr(sg*AN,hh,Z);P.push(...U.botella(x,y,s2*.92,BOT[rnd()*BOT.length|0],.22+rnd()*.12))}}}
 {/* izquierda: ojo de buey; derecha: diana con dardos */
  const[x,y,s2]=pr(-AN,1.45,7.3);P.push(['e',x,y,.2*s2,.36*s2,'#5a4a3a'],['e',x,y,.15*s2,.29*s2,'#080a14']);DD.push(['e',x-1,y-3,.6,.6,'#dfe4f3',1],['e',x+1.4,y+4,.5,.5,'#8a96c0',1],['e',x+.4,y-7,.4,.4,'#8a96c0',1]);
  const[x2,y2,s3]=pr(AN,1.5,7.4);P.push(['e',x2,y2,.15*s3,.3*s3,'#2a1c14'],['e',x2,y2,.12*s3,.25*s3,'#c8b890'],['e',x2,y2,.08*s3,.17*s3,'#8a2a36'],['e',x2,y2,.04*s3,.09*s3,'#c8b890'],['e',x2,y2,.012*s3,.03*s3,'#8a2a36']);DD.push(['l',x2-1,y2-2,x2-6,y2-5,.5,'#e8d8a0',.9],['l',x2+1,y2+4,x2-4,y2+3,.5,'#e8d8a0',.9])}
 /* --- sobre el suelo: barriles que hacen de mesa, taburetes, la mesa volcada --- */
 const MESAS=[[212,205],[480,211]];
 for(const[x,y]of MESAS){const s2=sY(y);P.push(...U.barril(x,y,s2,'#6b4a30',{w:.68,h:.95}),...U.jarra(x-6,y-.95*s2-.6,s2*1.1),...U.jarra(x+7,y-.95*s2+.4,s2*1.1,'#a89870'),...U.botella(x+1,y-.95*s2-1.4,s2,BOT[1]))}
 P.push(...U.taburete(120,196,sY(196)),...U.taburete(404,200,sY(200)),...U.taburete(548,219,sY(219)));
 {/* mesa volcada: el tablero de canto y las patas al aire */
  const y=203,s2=sY(y),x=588;P.push(['l',x-4,y-.5*s2,x-26,y-.62*s2,2.6,MADO],['l',x-2,y-.16*s2,x-25,y-.1*s2,2.6,MADO],['p',[x-6,y-.86*s2,x+3,y-.92*s2,x+7,y,x-2,y+2],'#6a462e'],['p',[x+3,y-.92*s2,x+22,y-.8*s2,x+26,y-6,x+7,y],'#5a3a26']);DD.push(['l',x+8,y-.7*s2,x+22,y-.62*s2,.5,'#3a2418',.2],['l',x+9,y-.4*s2,x+24,y-.34*s2,.5,'#3a2418',.2]);
  P.push(...U.jarra(566,208,sY(208)*1.1),['e',556,212,7,1.6,'#2a1c12']);DD.push(['e',555,211.6,3,.6,'#8a7858',.5])}
 /* sombras de contacto de todo lo que apoya en el suelo */
 for(const[x,y]of MESAS)L.selip(x,y+1,.5*sY(y),.11*sY(y));for(const[x,y]of[[120,196],[404,200],[548,219],[142,187],[178,187],[214,187],[262,187]])L.selip(x,y+.6,.26*sY(y),.06*sY(y));
 L.selip(590,205,30,5).sdeg(108,181,194,8,'arr',.85).selip(490,yB+3,34,4);
 echa();
 /* --- lo que cuelga del techo: faroles a distintas distancias y la lámpara de rueda del centro --- */
 const FAR=[[-3.3,8.3],[3.3,8.3],[-2.7,5.3],[2.7,5.3]],lamps=[],luces=[];
 for(const[X,Z]of FAR){const[x,yc,s2]=pr(X,AL,Z),yl=VY+(HC-2.6)*s2;P.push(['l',x,Math.max(0,yc),x,yl,Math.max(.6,s2*.012),'#2a1c16']);P.push(...U.farol(x,yl,s2));
  const cy=yl+.26*s2;lamps.push([x,cy,2.7*s2,1],[x,VY+HC*s2,2.3*s2,.55]);luces.push([x,cy,s2])}
 {const[cx,cy,s2]=pr(0,2.62,6.6),rx=.74*s2,ry=rx*.17,N=26,pt=a=>[cx+Math.cos(a)*rx,cy+Math.sin(a)*ry];
  for(const a of[.5,2.64,4.6]){const[x,y]=pt(a);P.push(['l',x,y,cx,cy-.9*s2,.8,'#2a1c16'])}P.push(['l',cx,cy-.9*s2,cx,0,1,'#2a1c16']);
  for(let i=0;i<N;i++){const[x1,y1]=pt(i/N*6.283),[x2,y2]=pt((i+1)/N*6.283);P.push(['l',x1,y1,x2,y2,3.2,'#5a3a24',{g:'rueda'}])}
  for(let i=0;i<8;i++){const[x,y]=pt(i/8*6.283+.39);P.push(['r',x-1.1,y-8,2.2,7,'#e8dcc0'],['e',x,y-10,1.5,2.3,'#ffd34d',{glow:1}]);DD.push(['e',x,y-.6,2.2,.9,LAT,.6])}
  lamps.push([cx,cy-6,3.4*s2,1.15],[cx,VY+HC*s2,3*s2,.7]);luces.push([cx,cy-8,s2*1.6])}
 echa();
 /* la bandera y el timón reciben luz propia; el resto, de los faroles */
 lamps.push([236,120,60,.5],[426,120,50,.3]);
 L.luz(lamps,.36);
 /* --- la mesa de Ojo Rojo: se pinta por delante de él --- */
 const M=new Lam(FW,FH);{const y=235,s2=sY(y),x=326,h=.78*s2,yt=y-h;
  M.piezas([...U.mesa(x,y,s2,{w:2,h:.78}),...U.jarra(x-58,yt,s2*1.15),...U.jarra(x+52,yt,s2*1.15,'#a89870'),...U.botella(x+66,yt,s2,BOT[0]),...U.botella(x-30,yt,s2,BOT[3],.26),
   ['p',[x-14,yt-.6,x+30,yt-1.6,x+33,yt,x-12,yt+.6],'#c8b890'],['e',x+44,yt-1,6,1.6,'#c8cfe0'],['e',x+44,yt-2,3.6,1.2,'#8a5a2a'],['r',x-74,yt-9,3,9,'#e8dcc0'],['e',x-72.5,yt-11.4,1.7,2.6,'#ffd34d',{glow:1}],
   ['l',x+16,yt-1,x+21,yt-13,1.3,'#c8cfe0'],['r',x+18.6,yt-16,4,3.4,'#5a3a24'],...rep(5,i=>['e',x-46+i*3.2,yt-.8-(i%2)*1.2,1.8,.8,'#e8c040']),
   ...DT([['l',x-8,yt-.6,x+24,yt-1.2,.4,'#8a7858',.3],['l',x-2,yt,x+10,yt-1.6,.4,'#a83030',.5],['e',x+12,yt-1,1.4,.5,'#a83030',.5]])]);
  M.luz(lamps,.4)}
 /* --- primer término: barriles y cajas pegados a la cámara, casi a contraluz --- */
 const Fg=new Lam(FW,FH);{const s2=118;Fg.piezas([...U.barril(-12,300,s2,'#5a3e28'),...U.barril(52,304,s2,'#6b4a30'),...U.botella(40,304-.9*s2,s2,BOT[1]),...U.jarra(66,304-.9*s2,s2*1.1),...U.caja(606,300,s2,.84,'#7a5634'),...U.saco(596,300-.84*s2*.82,s2),...U.botella(634,300-.84*s2*.82,s2,BOT[0])]);
  Fg.luz(lamps,.2)}
 const gente=[{x:168,y:204,fl:0,ph:0},{x:256,y:207,fl:1,ph:2},{x:436,y:210,fl:0,ph:1.3},{x:524,y:213,fl:1,ph:.6},{x:160,y:190,fl:1,ph:2.4},{x:590,y:192,fl:1,ph:3},{x:84,y:216,fl:0,ph:3.7},{x:398,y:190,fl:1,ph:4.4}];
 return{im:L.fin(),mesa:M.fin(),fg:Fg.fin(),VY,sY,kY:y=>sY(y)/20,gente,ojo:{x:322,y:223},luces,puerta:[426,yB]}};

/* ================= camarote de Ojo Rojo (P07) =================
   Alzado lateral. s = 50 px/m: una persona mide 87,5 px. Techo a 3,2 m (y=58), pared hasta y=218; se pisa en y=240.
   Mide 760 px: la cámara acompaña al capitán de la puerta (izquierda) al pedestal (derecha). */
const estandarte=(x,y,w,h)=>{const cx=x+w/2,k=w/56;return[[['l',x-4,y-1,x+w+4,y-1,1.6,'#2a1c16'],['p',[x,y,x+w,y,x+w,y+h*.94,x+w*.75,y+h*.82,cx,y+h,x+w*.25,y+h*.82,x,y+h*.94],'#7a1a26'],
  ['e',cx,y+h*.4,13*k,12.4*k,'#d8d0c0'],['r',cx-7.4*k,y+h*.4+8*k,14.8*k,8.6*k,'#d8d0c0'],['e',cx-5.4*k,y+h*.4+.6*k,3.7*k,3.9*k,'#1a1014'],['e',cx+5.4*k,y+h*.4+.6*k,3.7*k,3.9*k,'#1a1014'],['e',cx+5.4*k,y+h*.4+.6*k,1.9*k,1.9*k,'#ff4d6d',{glow:1}],['p',[cx,y+h*.4+5*k,cx-2*k,y+h*.4+9.4*k,cx+2*k,y+h*.4+9.4*k],'#1a1014']],
  [['l',cx-4*k,y+h*.4+11*k,cx-4*k,y+h*.4+16*k,.6,'#1a1014',0],['l',cx,y+h*.4+11*k,cx,y+h*.4+16.4*k,.6,'#1a1014',0],['l',cx+4*k,y+h*.4+11*k,cx+4*k,y+h*.4+16*k,.6,'#1a1014',0],['l',x+w*.1,y+3,x+w*.1,y+h*.86,.6,'#4a0e18',.2],['l',x+w*.9,y+3,x+w*.9,y+h*.86,.6,'#4a0e18',.2],['l',x+w*.3,y+2,x+w*.31,y+h*.8,.5,'#9a2a38',.8],
   ['l',cx-16*k,y+h*.4+22*k,cx+16*k,y+h*.4+30*k,1,'#d8d0c0',.75],['l',cx+16*k,y+h*.4+22*k,cx-16*k,y+h*.4+30*k,1,'#d8d0c0',.75],['r',x,y,w,1.4,LAT,.8],...rep(5,i=>['e',x+3+i*(w-6)/4,y-1,1.2,1.2,LAT,.9])]]};
D.camarote=()=>{const Lw=760,s=50,yT=58,yZ=168,yS=218,L=new Lam(Lw,FH),rnd=azar(23),rV=rampa('#2a1a14');
 const mT=madera('#33221a',{an:19,la:300,s:2}),mW=tela('#4a1c26',{s:3,pl:.5}),mS=madera('#523828',{an:9,la:170,s:5,con:1.1}),rO=rampa('#8a6a2a'),mA=tela('#6a1a24',{s:8,pl:.2}),rA=rampa('#b8923a'),rAz=rampa('#1e2a4a');
 L.rect(0,0,Lw,yT,(X,Y,i,j)=>{const u=(X+30)%96;if(u<11)return q(rV,u<1.2?.7:.3+Y/yT*.26,i,j);return mT(Y*1.5+((X+30)/96|0)*40,X,i,j,-.16+Y/yT*.14)});
 /* pared: tela granate con rombos dorados */
 L.rect(0,yT,Lw,yZ-yT,(X,Y,i,j)=>{const a=Math.abs(((X+Y*.5)%22)-11)+Math.abs(((Y*1.0-X*.0)%22)-11),b=Math.abs((X%22)-11)+Math.abs(((Y+11*((X/22|0)%2))%22)-11);if(b<2.2)return q(rO,.42+(ruido(X,Y)-.5)*.2,i,j);return mW(X,Y,i,j,b<3.4?-.1:0)});
 L.rect(0,yZ,Lw,yS-yZ,()=>[46,30,22]);
 /* suelo de tablas, a lo largo */
 L.rect(0,yS,Lw,FH-yS,(X,Y,i,j)=>mS(42*Math.log(1+(Y-yS)/20),X,i,j,(Y-yS)/60*.05));
 /* alfombra larga con cenefa */
 const AX0=236,AX1=648,AY0=229,AY1=270;L.pol([AX0+12,AY0,AX1-12,AY0,AX1+4,AY1,AX0-4,AY1],(X,Y,i,j)=>{const v=(Y-AY0)/(AY1-AY0),xa=AX0+12-16*v,xb=AX1-12+16*v,u=(X-xa)/(xb-xa),e=Math.min(u*(xb-xa),(1-u)*(xb-xa),v*90,(1-v)*90*.9);
  if(e<1.2)return q(rA,.3,i,j);if(e<4.5)return q(rAz,.5+(ruido(X*.9,Y*.9)-.5)*.2,i,j);if(e<5.8)return q(rA,.5,i,j);
  const m=Math.abs((((u*(xb-xa))+900)%30)-15)/15+Math.abs(v-.5)*2.4;if(m<.42)return q(rA,.44+(ruido(X,Y)-.5)*.2,i,j);if(m<.6)return q(rAz,.46,i,j);return mA(X,Y*3,i,j,-.04)});
 L.sdeg(0,yT,Lw,26,'arr',.85).sdeg(0,yS,Lw,9,'arr',.9).sdeg(0,yZ-10,Lw,10,'aba',.4);
 let P=[],DD=[];const echa=()=>{L.piezas([...P,...DT(DD)]);P=[];DD=[]};
 /* zócalo de cuarterones, moldura y cornisa */
 for(let x=-6;x<Lw;x+=48){P.push(['r',x+3,yZ+6,42,yS-yZ-12,'#523624']);DD.push(['r',x+5,yZ+8,38,.6,'#7a5638',.95],['r',x+5,yS-9,38,.6,'#2a1a10',.15])}
 P.push(['r',0,yZ-2,Lw,5,'#6a462e',{rr:0}],['r',0,yS-5,Lw,5.6,'#33201a',{rr:0}],['r',0,yT-2,Lw,6,'#4e3322',{rr:0}]);DD.push(['r',0,yZ-2,Lw,.7,'#a87a52',1],['r',0,yT-2,Lw,.7,'#7a5638',1],['r',0,yT+3.4,Lw,.6,LAT,.5]);
 echa();
 /* puerta por la que entra (abierta: se ve el pasillo oscuro) */
 P.push(['r',-4,yS-110,42,110,'#5a3a26',{rr:1}],['r',0,yS-104,32,104,'#0c0d14',{rr:0}],['r',26,yS-104,6,104,'#3e4354',{rr:0}],['r',8,yS-118,18,7,'#3a2418']);DD.push(['r',27,yS-104,.8,104,'#6a7088',1],['r',0,yS-104,26,1,'#1c1e28',1],['e',12,yS-114.6,1.6,1.6,'#ff3a3a',1]);
 /* cofres con monedas, saco y rollo de cuerda */
 P.push(...U.cofre(84,yS+1,s,{w:1.0,h:.6}),...U.cofre(132,yS+2,s,{w:.7,h:.44,c:'#4e321c'}),...U.cofre(88,yS-29,s,{w:.6,h:.36,c:'#6a4628'}),...U.saco(52,yS+3,s),...U.cuerda(158,yS+5,s));
 for(let i=0;i<14;i++)P.push(['e',104+rnd()*34,yS+4+rnd()*3,1.6,.7,'#e8c040']);
 /* estandarte de Ojo Rojo: 1,4 × 2 m */
 {const[a,b]=estandarte(178,66,70,98);P.push(...a);DD.push(...b)}
 /* librería: libros, una calavera, un catalejo y botellas */
 {const x=262,w=50,y0=yS-108;P.push(['r',x-3,y0-4,w+6,112,'#4a3022',{rr:1}],['r',x,y0,w,104,'#1e140e',{rr:0}]);const LIB=['#7a2a2a','#2a4a6a','#3a5a3a','#6a5a2a','#4a2a5a','#8a6a48','#2a3a3a','#5a2a1a'];
  for(let r=0;r<4;r++){const yb=y0+26+r*26;P.push(['r',x,yb,w,2.4,'#6a462e',{rr:0}]);DD.push(['r',x,yb,w,.6,'#9a6e48',1]);let xx=x+2;
   if(r===1){P.push(['e',x+12,yb-6,5,5.4,'#d8d0c0'],['r',x+9,yb-4,6,4,'#d8d0c0'],...U.botella(x+26,yb,s,BOT[0]),...U.botella(x+32,yb,s,BOT[3],.24),['r',x+38,yb-4,10,4,LAT]);DD.push(['r',x+10,yb-7,1.6,1.8,'#1a1014',0],['r',x+13,yb-7,1.6,1.8,'#1a1014',0],['r',x+38,yb-4,10,.6,'#f0d890',1]);continue}
   while(xx<x+w-4){const bw=2.4+rnd()*2.4,bh=13+rnd()*8,inc=rnd()<.1;P.push(inc?['p',[xx,yb,xx+bw,yb,xx+bw+4,yb-bh,xx+4,yb-bh],LIB[rnd()*8|0]]:['r',xx,yb-bh,bw,bh,LIB[rnd()*8|0],{rr:0}]);if(!inc)DD.push(['r',xx+.4,yb-bh+3,bw-.8,.6,'#e8c040',.8]);xx+=bw+(inc?4.6:.5)}}}
 /* mapa enmarcado y sables cruzados sobre el escritorio */
 P.push(['r',336,84,62,42,'#6a462e'],['r',339,87,56,36,'#c8b890',{rr:0}],['p',[346,96,356,92,366,98,372,108,362,114,350,110],'#a8946a'],['p',[376,94,386,96,388,106,380,110],'#a8946a'],['l',418,116,458,86,1.6,'#c8cfe0'],['l',458,116,418,86,1.6,'#b8c0d4'],['r',415,114,6,3.4,LAT],['r',455,114,6,3.4,LAT]);
 DD.push(['r',336,84,62,.7,'#a87a52',1],...rep(7,i=>['l',350+i*5,100+(i%2)*3,354+i*5,102-(i%3),.5,'#8a3030',.4]),['e',384,102,1.2,1.2,'#a83030',.4],['l',342,90,392,90,.4,'#8a7858',.3],['l',342,120,392,120,.4,'#8a7858',.3]);
 /* farol colgado del techo */
 P.push(['l',430,0,430,66,.9,'#2a1c16'],...U.farol(430,66,s*1.15));
 /* cama bajo el ojo de buey: cabecero, colchón, manta roja y almohada */
 {const x=512,w=112,yb=yS+2;P.push(['r',x,yb-46,6,46,MADO],['r',x+w-6,yb-34,6,34,MADO],['r',x+4,yb-20,w-8,12,'#4a3022'],['r',x+5,yb-28,w-10,9,'#d8d0c0',{rr:2}],['p',[x+34,yb-29,x+w-5,yb-29,x+w-5,yb-12,x+30,yb-12],'#8a2030'],['r',x+8,yb-33,22,7,'#e8e0d0',{rr:3}],['r',x+6,yb-8,5,8,MADO],['r',x+w-11,yb-8,5,8,MADO],['e',x+3,yb-48,3.4,3.4,LAT],['e',x+w-3,yb-36,3,3,LAT]);
  DD.push(['l',x+40,yb-27,x+w-8,yb-27,.5,'#b04050',.9],['l',x+36,yb-20,x+w-6,yb-20,.5,'#5a1420',.2],['r',x+34,yb-25,w-39,1.2,LAT,.6])}
 /* ojo de buey de latón, de 90 cm */
 P.push(['e',566,128,25,25,'#8a6a2a'],['e',566,128,21,21,'#4a3a1e'],['e',566,128,19,19,'#05060c']);for(let i=0;i<10;i++){const a=i/10*6.283+.3;DD.push(['e',566+Math.cos(a)*23,128+Math.sin(a)*23,.9,.9,'#f0d890',1])}
 /* el rincón de la carta: cortinas recogidas y dos candelabros de pie */
 P.push(['r',650,yT+4,104,5,LAT,{rr:0}],['p',[652,yT+9,690,yT+9,676,110,664,150,660,yS-6,650,yS-6],'#5a1420'],['p',[752,yT+9,714,yT+9,728,110,740,150,744,yS-6,754,yS-6],'#5a1420'],['r',657,146,11,3.4,LAT],['r',736,146,11,3.4,LAT]);
 DD.push(...rep(5,i=>['l',656+i*6,yT+12,654+i*2.4,yS-10,.5,'#3a0c14',.2]),...rep(5,i=>['l',748-i*6,yT+12,750-i*2.4,yS-10,.5,'#3a0c14',.2]),...rep(4,i=>['l',659+i*6,yT+12,657+i*2.4,140,.5,'#8a2a38',.85]),['r',650,yT+4,104,.7,'#f0d890',1]);
 for(const x of[668,738]){P.push(['e',x,yS+3,8,2.2,LAT],['r',x-1.2,yS-70,2.4,72,LAT,{rr:0}],['e',x,yS-36,3,2.4,LAT],['r',x-9,yS-72,18,2.4,LAT],...[-8,0,8].map(d=>['r',x+d-1.2,yS-80+Math.abs(d)*.25,2.4,8,'#e8dcc0']),...[-8,0,8].map(d=>['e',x+d,yS-82.6+Math.abs(d)*.25,1.5,2.4,'#ffd34d',{glow:1}]));DD.push(['r',x-.9,yS-70,.6,70,'#f0d890',1])}
 /* contra la pared, entre la librería y la cama: sillón de respaldo alto (queda tras el escritorio) */
 {const x=486,yb=yS+3;P.push(['r',x-13,yb-64,26,44,'#6a1a24',{rr:3}],['r',x-16,yb-26,32,10,'#5a1620',{rr:2}],['r',x-15,yb-16,4,16,MADO],['r',x+11,yb-16,4,16,MADO],['r',x-18,yb-36,5,14,'#4a3022'],['r',x+13,yb-36,5,14,'#4a3022']);DD.push(...rep(6,i=>['e',x-8+(i%3)*8,yb-56+(i/3|0)*14,.9,.9,LAT,.8]),['r',x-13,yb-64,26,.7,'#9a3a44',1])}
 echa();
 /* escritorio de 1,9 m, algo adelantado, con mapas, vela, diario abierto, tintero, globo y catalejo */
 const yE=226,hE=.78*s,yt=yE-hE,xE=386;
 P.push(...U.mesa(xE,yE,s,{w:1.9,h:.78,c:'#6a462e'}),['r',xE-40,yt+3.4,80,13,'#4a3022'],['e',xE,yt+10,1.6,1.6,LAT],
  ['p',[xE-44,yt,xE-4,yt-1.4,xE+2,yt,xE-40,yt+.8],'#c8b890'],['r',xE-36,yt-4.6,30,4,'#d8c8a0',{rr:1.6}],
  ['p',[xE+10,yt-.4,xE+24,yt-2.2,xE+25,yt-.6],'#e8dcc0'],['p',[xE+25,yt-.6,xE+26,yt-2.2,xE+40,yt-.4],'#e0d4b8'],['r',xE+8,yt-.6,34,1.2,'#5a2a1a',{rr:0}],
  ['r',xE+48,yt-5,5,5,'#1a1a22'],['l',xE+50.6,yt-5,xE+57,yt-17,.6,'#e8e0d0'],['r',xE-68,yt-12,3.2,12,'#e8dcc0'],['e',xE-66.4,yt-.6,4.4,1.3,LAT],
  ['r',xE+66,yt-3,10,3,LAT],['r',xE+70,yt-8,2,5,LAT],['e',xE+71,yt-15,7.4,7.4,'#2a5a6a'],['p',[xE+66,yt-18,xE+71,yt-20,xE+74,yt-16,xE+70,yt-13],'#6a8a4a'],['l',xE-14,yt-2,xE+4,yt-6,2,LAT]);
 DD.push(...rep(6,i=>['l',xE+12,yt-.9-i*.25,xE+23,yt-1.9-i*.04,.3,'#6a5a48',.3]),...rep(6,i=>['l',xE+27,yt-1.9+i*.04,xE+38,yt-.9+i*.25,.3,'#6a5a48',.3]),['l',xE-40,yt-.4,xE-8,yt-1,.4,'#8a3030',.4],['e',xE-22,yt-.6,2,.5,'#8a3030',.4],
  ['e',xE+71,yt-15,7.4,1.2,LAT,.7],['l',xE+71,yt-22.4,xE+71,yt-7.6,.5,LAT,.7],['r',xE-12,yt-3.4,3,.6,'#f0d890',1]);
 L.selip(xE,yE+1,54,4).selip(84,yS+3,30,3).selip(132,yS+4,22,3).selip(568,yS+4,60,3.4).selip(486,yS+5,20,2.6).selip(285,yS+2,30,2.4);
 echa();
 /* pedestal de piedra con filetes de oro, sobre su alfombrilla redonda: 95 cm de alto */
 const xP=702,yP=229,hP=.95*s;L.pol(rep(20,i=>{const a=i/20*6.283;return[xP+Math.cos(a)*40,yP+2+Math.sin(a)*7]}).flat(),(X,Y,i,j)=>{const e=Math.hypot((X-xP)/40,(Y-yP-2)/7);return e>.86?q(rA,.36,i,j):e>.7?q(rAz,.5,i,j):mA(X*2,Y*5,i,j,.03)});
 L.selip(xP,yP+1,18,3.4);
 P.push(['p',[xP-15,yP,xP+15,yP,xP+12,yP-5,xP-12,yP-5],'#4a4a56'],['r',xP-8.6,yP-hP+6,17.2,hP-11,'#5a5a68',{rr:0}],['p',[xP-12,yP-hP+6,xP+12,yP-hP+6,xP+14,yP-hP,xP-14,yP-hP],'#6a6a7a'],['r',xP-14,yP-hP-2.4,28,2.6,'#3a3a46',{rr:0}]);
 DD.push(['r',xP-8.6,yP-hP+10,17.2,.8,LAT,.8],['r',xP-8.6,yP-12,17.2,.8,LAT,.8],['l',xP-5,yP-hP+14,xP-5,yP-14,.5,'#3a3a46',.2],['l',xP+5,yP-hP+14,xP+5,yP-14,.5,'#3a3a46',.2],['e',xP,yP-hP/2,2.6,2.6,LAT,.7],['e',xP,yP-hP/2,1.2,1.2,'#3a3a46',.2],['r',xP-14,yP-hP-2.4,28,.6,'#8a8a9a',1]);
 echa();
 L.luz([[xE-66,yt-16,96,1],[430,84,110,.9],[430,232,110,.4],[668,134,80,.8],[738,134,80,.8],[566,128,56,.5,FRI],[14,150,70,.5,[255,90,80]]],.3,{ap:1.08});
 return{im:L.fin(),ancho:Lw,s,k:s/20,suelo:241,vela:[xE-66.4,yt-14],ojo:[566,128,19],ped:[xP,yP-hP-2.4],carta:[xP,yP-hP-21],xPara:xP-42,velas:[668,738].flatMap(x=>[-8,0,8].map(d=>[x+d,yS-83+Math.abs(d)*.25]))}};

/* ================= el pedestal de cerca (P10) =================
   Plano medio. s = 160 px/m: una persona mide 280 px y solo se la ve de las rodillas para arriba (pisa en y=310, fuera de cuadro).
   Es el mismo rincón del camarote: cortinas, candelabros y el pedestal de 95 cm, cuya tapa queda en y=158. */
D.pedestal=()=>{const s=160,yS=310,L=new Lam(FW,FH),mW=tela('#4a1c26',{s:3,pl:.16}),rO=rampa('#8a6a2a'),xP=392,yTp=yS-.95*s;
 L.rect(0,0,FW,FH,(X,Y,i,j)=>{const b=Math.abs((X%70)-35)+Math.abs(((Y+35*((X/70|0)%2))%70)-35);if(b<6)return q(rO,.4+(ruido(X*.5,Y*.5)-.5)*.2,i,j);return mW(X,Y,i,j,b<9?-.1:-.02)});
 L.sdeg(0,0,FW,70,'arr',.9);
 const P=[],DD=[];
 /* zócalo (su moldura queda a 1 m: y=150) */
 P.push(['r',0,150,FW,128,'#3e281c',{rr:0}]);for(let x=-40;x<FW;x+=154)P.push(['r',x+10,170,134,120,'#523624']);P.push(['r',0,144,FW,15,'#6a462e',{rr:0}]);DD.push(['r',0,144,FW,1,'#a87a52',1],['r',0,157,FW,1,'#2a1a10',.15],...rep(5,i=>['r',-28+i*154,173,130,1,'#7a5638',.95]));
 /* cortinas recogidas a los lados del rincón */
 P.push(['r',226,-4,332,16,LAT,{rr:0}],['p',[232,12,354,12,310,110,270,236,258,300,226,300],'#5a1420'],['p',[552,12,430,12,474,110,514,236,526,300,558,300],'#5a1420'],['r',250,226,36,11,LAT,{rr:3}],['r',498,226,36,11,LAT,{rr:3}]);
 DD.push(...rep(6,i=>['l',246+i*18,16,238+i*7,290,.8,'#3a0c14',.2]),...rep(6,i=>['l',538-i*18,16,546-i*7,290,.8,'#3a0c14',.2]),...rep(5,i=>['l',254+i*18,16,244+i*7,222,.8,'#8a2a38',.85]),...rep(5,i=>['l',530-i*18,16,540-i*7,222,.8,'#7a2230',.8]),['r',226,-4,332,1,'#f0d890',1],['r',250,226,36,1,'#f0d890',1],['r',498,226,36,1,'#f0d890',1]);
 /* candelabros de pie (1,5 m): solo se ve la parte de arriba */
 for(const x of[286,498]){P.push(['r',x-3.6,84,7.2,200,LAT,{rr:0}],['e',x,190,9,7,LAT],['r',x-29,78,58,7,LAT,{rr:2}],...[-26,0,26].map(d=>['r',x+d-3.6,52+Math.abs(d)*.25,7.2,26,'#e8dcc0']),...[-26,0,26].map(d=>['e',x+d,45+Math.abs(d)*.25,4.4,7.4,'#ffd34d',{glow:1}]));DD.push(['r',x-2.6,84,1.6,200,'#f0d890',1],['r',x-29,78,58,1,'#f0d890',1],...[-26,0,26].map(d=>['r',x+d-2.6,56+Math.abs(d)*.25,1.4,20,'#fff6e0',1]))}
 /* pedestal: fuste de piedra con filetes de oro y un glifo */
 P.push(['r',xP-27.6,yTp+19,55.2,200,'#5a5a68',{rr:0}],['p',[xP-38,yTp+19,xP+38,yTp+19,xP+45,yTp,xP-45,yTp],'#6a6a7a']);
 DD.push(['r',xP-27.6,yTp+32,55.2,2.4,LAT,.8],['l',xP-16,yTp+44,xP-16,300,1,'#3a3a46',.2],['l',xP+16,yTp+44,xP+16,300,1,'#3a3a46',.2],['e',xP,yTp+76,8.4,8.4,LAT,.7],['e',xP,yTp+76,4,4,'#3a3a46',.2],['l',xP-8.4,yTp+76,xP+8.4,yTp+76,1,LAT,.7],['r',xP-26,yTp+20,1.6,200,'#7a7a8c',.9]);
 L.piezas([...P,...DT(DD)]);
 /* vetas y desconchones de la piedra */
 L.osc(xP-27,yTp+20,xP+27,FH,(X,Y)=>fbm(X*.08,Y*.03)>.62?.9:0,.8);
 L.luz([[286,50,150,.9],[498,50,150,.9]],.34,{ap:1.05});
 /* la tapa del pedestal va aparte: se hunde un dedo al levantar la carta */
 const T=new Lam(100,12);T.piezas([['r',2,2,96,8,'#3a3a46',{rr:0}],...DT([['r',2,2,96,1,'#8a8a9a',1],['r',20,6,60,1,LAT,.7]])]);
 return{im:L.fin(),tapa:T.fin(),s,k:8,suelo:yS,xP,yTp,carta:[xP,yTp-38],velas:[286,498].flatMap(x=>[-26,0,26].map(d=>[x+d,44+Math.abs(d)*.25]))}};

/* ================= la cerradura del camarote, muy de cerca (P06) =================
   Plano detalle. s = 560 px/m: la calavera de hierro mide 17 cm (95 px) y la bocallave, 4 cm. Una mano mide unos 10 cm
   de ancho: 56 px. La hoja se desliza a la izquierda y deja salir la luz de la carta. */
D.cerradura=()=>{const L=new Lam(FW,FH),mH=chapa('#30343f',{pw:330,ph:300,s:8,rem:0,oxi:.7,base:.5}),rB=rampa('#8a6a2a'),rH=rampa('#3a3f4c');
 L.rect(0,0,FW,FH,(X,Y,i,j)=>mH(X+40,Y+12,i,j));
 /* marco a la derecha: la hoja termina en x=520 */
 const P=[],DD=[];
 P.push(['r',512,-4,140,290,'#3e4354',{rr:0}],['r',506,-4,10,290,'#22252e',{rr:0}],['r',560,-4,12,290,'#30343f',{rr:0}]);
 for(let y=14;y<FH;y+=44){DD.push(['e',536,y,3.4,3.4,'#6a7088',.9],['e',535.4,y-.6,1.4,1.4,'#9aa2b8',1],['e',604,y+20,3.4,3.4,'#6a7088',.9],['e',603.4,y+19.4,1.4,1.4,'#9aa2b8',1])}
 /* refuerzos de la hoja con remaches gordos */
 P.push(['r',-4,22,516,20,'#3a3f4c',{rr:0}],['r',-4,236,516,20,'#3a3f4c',{rr:0}]);for(let x=18;x<506;x+=46){for(const y of[32,246]){P.push(['e',x,y,5.4,5.4,'#565c6e']);DD.push(['e',x-1.2,y-1.4,2,2,'#9aa2b8',1])}}
 /* placa de la calavera: 17 cm */
 const cx=250,cy=110;P.push(['e',cx,cy,60,58,'#22252e'],['e',cx,cy,55,53,'#4a4f5e'],['e',cx,cy-6,40,37,'#c8c0b0'],['r',cx-24,cy+14,48,30,'#c8c0b0',{rr:5}],['e',cx-15,cy-5,11,12,'#14101a'],['e',cx+15,cy-5,11,12,'#14101a'],['e',cx+15,cy-5,6.4,6.4,'#ff4d6d',{glow:1}],['p',[cx,cy+8,cx-6,cy+20,cx+6,cy+20],'#14101a'],
  ['l',cx-58,cy+62,cx+58,cy+92,5,'#b8b0a0'],['l',cx+58,cy+62,cx-58,cy+92,5,'#a8a090']);
 DD.push(...rep(5,i=>['l',cx-16+i*8,cy+26,cx-16+i*8,cy+42,1.4,'#14101a',0]),['l',cx-22,cy+33,cx+22,cy+33,1,'#14101a',0],['l',cx-30,cy-28,cx-12,cy-38,1.2,'#f0e8d8',1],['l',cx+26,cy-30,cx+34,cy-14,1,'#8a8478',.2],['l',cx-36,cy,cx-30,cy+18,1,'#8a8478',.2],
  ...rep(12,i=>{const a=i/12*6.283;return['e',cx+Math.cos(a)*57.5,cy+Math.sin(a)*55.5,1.6,1.6,'#9aa2b8',.9]}),['e',cx+13,cy-7,1.6,1.6,'#ffffff',1],['l',cx-10,cy-16,cx-4,cy-12,1,'#8a8478',.25]);
 /* bocallave de latón: 4 cm de ojo */
 const kx=404,ky=150;P.push(['r',kx-26,ky-44,52,96,'#8a6a2a',{rr:10}],['r',kx-21,ky-39,42,86,'#a88438',{rr:8}],['e',kx,ky-8,9.6,9.6,'#0a0a10'],['p',[kx-5,ky-4,kx+5,ky-4,kx+8,ky+24,kx-8,ky+24],'#0a0a10']);
 DD.push(['e',kx-15,ky-33,2,2,'#f0d890',1],['e',kx+15,ky-33,2,2,'#f0d890',1],['e',kx-15,ky+41,2,2,'#f0d890',1],['e',kx+15,ky+41,2,2,'#f0d890',1],['l',kx-19,ky-30,kx-19,ky+36,1,'#d8b860',1],['l',kx+8,ky-20,kx+14,ky-26,.8,'#5a4418',.2],['l',kx-14,ky+16,kx-9,ky+12,.8,'#5a4418',.2]);
 /* tirador */
 P.push(['r',446,96,14,112,'#565c6e',{rr:6}],['r',442,100,22,12,'#3a3f4c',{rr:3}],['r',442,192,22,12,'#3a3f4c',{rr:3}]);DD.push(['r',448.6,104,2,96,'#9aa2b8',1]);
 L.piezas([...P,...DT(DD)]);
 L.selip(cx+6,cy+64,70,10,.8).selip(kx+5,ky+56,30,6,.8).sdeg(476,0,30,FH,'der',.5);
 L.luz([[330,70,330,.8,FRI]],.42,{ap:1});
 /* la mano con la ganzúa: puño de 56 px, manga y puño de la camisa. Se dibuja en su propio lienzo; la punta de la ganzúa está en (4,6) */
 const mano=(manga,piel)=>{const Q=[['l',6,8,70,56,2,'#c8cfe0'],['l',4,6,12,9,2,'#c8cfe0'],['p',[112,60,170,94,170,170,150,170,74,104],manga],['p',[100,54,118,62,84,108,66,98],'#e6e9f5'],
   ['e',76,66,26,22,piel],['e',56,52,10,8,piel],['e',50,62,10,8,piel],['e',50,74,10,8,piel],['e',56,84,9,7.4,piel],['p',[78,44,96,46,100,60,72,58],piel],
   ...DT([['l',6.6,8,70,55.4,.7,'#ffffff',1],['l',60,58,74,54,1,tono(piel,-.2),.2],['l',58,68,74,66,1,tono(piel,-.2),.2],['l',60,79,74,76,1,tono(piel,-.2),.2],['l',104,58,72,100,1,'#b8c0d8',.5],['l',120,66,160,92,1,tono(manga,.14),.9],['e',128,96,2.4,2.4,LAT,.9],['e',140,112,2.4,2.4,LAT,.9]])];
  const[c2,g]=cv2(174,174);g.drawImage(raster(174,174,Q),-1,-1);return c2};
 return{im:L.fin(),mano,ojo:[kx,ky-8],hoja:520}};

/* ================= Puerto Garfio por fuera (P02) =================
   Gran plano general: 1 px ≈ 1,2 m. La roca mide unos 800 m; un caza, 8 px; una ventana, un punto. El «garfio» es el
   cuerno de roca de la derecha. Mide 720 px para el travelling. Fondo transparente: detrás van las estrellas. */
D.garfio=()=>{const Lw=720,L=new Lam(Lw,FH),rnd=azar(41),rp=rampa('#4c4248'),rp2=rampa('#5a4a44');
 const B=[[320,166,262,88],[170,152,150,72],[470,180,180,62],[556,146,74,52],[612,108,40,46],[632,70,26,36],[616,42,22,18],[592,36,17,10]];
 const Fd=(x,y)=>{let m=-9;for(const b of B){const u=(x-b[0])/b[2],v=(y-b[1])/b[3],e=1-u*u-v*v;if(e>m)m=e}return m+(fbm(x*.018+3,y*.018)-.5)*.46+(fbm(x*.07,y*.07+5)-.5)*.14};
 const CR=[[230,120,22],[420,128,15],[120,170,17],[520,196,13],[340,220,18],[610,120,9],[280,196,10],[90,128,9]];
 const Hh=(x,y)=>{const e=Fd(x,y);if(e<=0)return-1;let h=Math.sqrt(Math.min(1,e))*46+fbm(x*.045,y*.045)*18+fbm(x*.16+9,y*.16)*5;for(const c of CR){const d=Math.hypot(x-c[0],(y-c[1])*1.5)/c[2];if(d<1)h-=(1-d*d)*7;else if(d<1.25)h+=(1.25-d)*5}return h};
 /* se calcula la altura en una malla y se sombrea con la luz arriba a la izquierda */
 const G=1.5,GW=Math.ceil(Lw*G)+2,GH=Math.ceil(FH*G)+2,HG=new Float32Array(GW*GH);for(let j=0;j<GH;j++)for(let i=0;i<GW;i++)HG[j*GW+i]=Hh(i/G,j/G);
 L.rect(0,0,Lw,FH,(X,Y,i,j)=>{const gi=Math.min(GW-2,X*G|0),gj=Math.min(GH-2,Y*G|0),h=HG[gj*GW+gi];if(h<0)return null;const hx_=HG[gj*GW+gi+1],hy_=HG[(gj+1)*GW+gi],dx=hx_<0?-3:(hx_-h)*G,dy=hy_<0?-3:(hy_-h)*G,n=1/Math.sqrt(dx*dx+dy*dy+1);
  let t=.16+.62*Math.max(0,(dx*.55+dy*.62+.56)*n)+(ruido(X*1.3,Y*1.3)-.5)*.07;const v=fbm(X*.03+7,Y*.05);return q(v>.6?rp2:rp,t,i,j)});
 let P=[],DD=[];const echa=()=>{L.piezas([...P,...DT(DD)]);P=[];DD=[]},dentro=(x,y,m=.25)=>Fd(x,y)>m;
 const vent=(x,y,w,h,pr=.7)=>{for(let j=0;j<h;j++)for(let i=0;i<w;i++)if(rnd()<pr)DD.push(['r',x+i*2.4,y+j*2.6,1.3,1,rnd()<.2?'#fff0c0':ENG,1])};
 /* cascos desguazados soldados a la roca */
 P.push(['p',[26,150,96,126,150,134,160,160,120,186,40,182],'#5c4c42'],['p',[40,154,96,136,140,142,146,158,116,176,48,172],'#6a584a'],['p',[430,150,520,138,560,150,556,176,470,186,426,172],'#4c4c56'],['p',[224,214,300,206,330,218,318,236,240,238],'#584840']);
 DD.push(...rep(7,i=>['l',50+i*13,150-i*2.4,54+i*13,176-i*1,.5,'#3a2e28',.2]),['l',40,163,146,150,.5,'#8a7460',.8],...rep(8,i=>['l',440+i*14,148-i*.6,442+i*14,180-i*.4,.5,'#33333c',.2]),['l',430,162,556,160,.5,'#70707c',.8],...rep(5,i=>['l',236+i*18,212,240+i*18,236,.5,'#3a2e28',.2]));
 /* la calavera de Ojo Rojo pintada en un casco */
 P.push(['e',492,160,11,10.4,'#c8c0b0'],['r',486,166,12,7,'#c8c0b0']);DD.push(['e',488,160,3,3.2,'#1a1014',0],['e',496,160,3,3.2,'#1a1014',0],['e',496,160,1.4,1.4,'#ff4d6d',1],['l',489,168,489,172,.5,'#1a1014',0],['l',492,168,492,172,.5,'#1a1014',0],['l',495,168,495,172,.5,'#1a1014',0]);
 /* bloque de mando con hileras de ventanas, torres, antenas y parabólicas */
 P.push(['r',236,74,112,36,GM1],['r',262,56,58,20,GM2],['r',280,42,22,15,GM3],['p',[196,88,208,34,220,88],GM2],['p',[372,92,383,46,394,92],GM2],['p',[124,112,132,70,140,112],GM3],
  ['l',291,42,291,14,1,GM4],['l',208,34,208,16,.8,GM4],['l',383,46,383,30,.8,GM4],['l',132,70,132,56,.7,GM4],['e',340,66,9,3.4,GM4],['l',340,66,340,74,1,GM3],['e',246,66,6,2.4,GM4],['l',246,66,246,74,.8,GM3],
  ['r',352,84,40,5,GM3],['r',156,100,42,4,GM3],['r',396,96,34,4,GM3]);
 DD.push(['r',236,74,112,.6,'#9da0a8',.9],['r',262,56,58,.6,'#9da0a8',.9],['l',196,88,208,34,.5,'#7a7d86',.9],['l',372,92,383,46,.5,'#7a7d86',.9],...rep(6,i=>['l',284,44+i*2.2,298,44+i*2.2,.4,'#1c1e26',.2]));
 vent(240,79,44,10,.72);vent(266,60,21,5,.8);vent(204,50,3,12,.6);vent(379,58,3,10,.6);vent(129,82,3,9,.5);
 /* muelles: brazos de celosía que salen de la roca, con cazas amarrados */
 const muelle=(x0,y0,x1,y1)=>{P.push(['l',x0,y0,x1,y1,3.4,GM3]);const n=Math.round(Math.hypot(x1-x0,y1-y0)/7);for(let i=0;i<n;i++){const a=i/n,b=(i+1)/n;DD.push(['l',lerp(x0,x1,a),lerp(y0,y1,a)-1.4,lerp(x0,x1,b),lerp(y0,y1,b)+1.4,.4,'#70737c',.8])}for(let i=0;i<n;i+=3)DD.push(['r',lerp(x0,x1,i/n),lerp(y0,y1,i/n)-2.6,1.2,.9,'#ffd34d',1])};
 muelle(70,206,6,232);muelle(150,228,128,268);muelle(404,236,430,270);muelle(590,200,660,214);muelle(96,120,30,96);
 /* grúas */
 P.push(['l',404,98,446,60,1.6,GM3],['l',446,60,446,84,.7,GM4],['l',430,96,446,60,.7,GM3],['l',170,104,140,70,1.6,GM3],['l',140,70,140,90,.7,GM4],['r',443,84,6,5,'#6a584a'],['r',137,90,6,5,'#5c4c42']);
 /* tuberías por la superficie y andamios en el garfio */
 for(const[a,b,c,d]of[[150,128,236,104],[348,104,430,124],[300,200,420,214],[540,140,600,112]]){const n=8;for(let i=0;i<n;i++){const u=i/n,v=(i+1)/n;P.push(['l',lerp(a,c,u),lerp(b,d,u)+Math.sin(u*9)*2,lerp(a,c,v),lerp(b,d,v)+Math.sin(v*9)*2,1.3,'#5a5038'])}}
 for(let i=0;i<7;i++){const a=i/6,x=lerp(590,628,a),y=lerp(140,66,a);P.push(['l',x-9,y,x+9,y-3,.8,GM3],['l',x-9,y,x-9,y+11,.7,GM3]);DD.push(['r',x+8,y-4.6,1.3,1,i%2?'#ff4d4d':ENG,1])}
 /* boca del hangar: 90 m de ancho, luz ámbar dentro y campo de fuerza */
 P.push(['r',282,150,98,34,GM3,{rr:8}],['r',288,155,86,24,'#0c0a10',{rr:6}],['r',294,170,74,4,'#ff9a3c',{glow:1}],['r',300,160,62,9,'#3a2418',{rr:0}]);
 DD.push(...rep(12,i=>['p',[286+i*7.6,151,289+i*7.6,151,287+i*7.6,154.6,284+i*7.6,154.6],'#c9a227',.85]),...rep(12,i=>['p',[286+i*7.6,180,289+i*7.6,180,287+i*7.6,183.4,284+i*7.6,183.4],'#c9a227',.85]),...rep(9,i=>['r',304+i*6.4,162+((i*7)%5),1.6,1.2,'#ffd99a',.9]),['l',288,156,374,156,.4,'#5ce1ff',.9]);
 /* luces sueltas: ventanas excavadas en la roca */
 for(let i=0;i<260;i++){const x=20+rnd()*680,y=30+rnd()*230;if(dentro(x,y,.3)&&fbm(x*.03,y*.03+2)>.5)DD.push(['r',x,y,1.2,.9,rnd()<.14?'#ff6a5a':rnd()<.3?'#fff0c0':ENG,1])}
 echa();
 /* cazas amarrados en los muelles */
 const cz=CINE.girar(raster(Math.ceil(36*.3)+1,Math.ceil(33*.3)+1,SC(CAZA(),.3)),-Math.PI/2);for(const[x,y]of[[20,214],[44,202],[120,250],[412,250],[430,262],[628,196],[650,206],[40,96]])L.img(cz,x,y);
 L.luz([[331,170,120,1],[292,84,110,.7],[100,160,70,.4],[492,160,60,.4]],.5,{ap:1.1});
 return{im:L.fin(),ancho:Lw,focos:[[208,18],[383,32]],baliza:[291,12],hangar:[331,170]}};

/* ================= el hangar (P04) =================
   Plano general en picado, como las salas del juego: el suelo llena el cuadro y la nave se ve desde arriba, con su dibujo
   real. s = 10 px/m: una persona mide 17,5 px y el carguero, unos 22 m. La pared del fondo va de y=0 a y=40; a la derecha,
   la boca del hangar con el vacío. nave: el dibujo de la nave del jugador, ya girado con el morro a la derecha. */
D.hangar=(nave,caza)=>{const s=10,yW=40,xB=598,L=new Lam(FW,FH),rnd=azar(5),mS=chapa('#2b2f39',{pw:40,ph:40,s:6,rem:1,oxi:.35}),mW=chapa('#323744',{pw:50,ph:44,s:9,rem:2,oxi:.4}),rY=rampa('#c9a227'),rB=rampa('#b8bcc8');
 L.rect(0,yW,xB,FH-yW,(X,Y,i,j)=>mS(X,Y,i,j));L.rect(0,0,xB+8,yW,(X,Y,i,j)=>mW(X,Y,i,j,-.04));
 /* pintura del suelo, gastada: recuadro de atraque, eje, flechas y franja de peligro en el borde */
 const cx=300,cy=152,gast=(X,Y)=>fbm(X*.09,Y*.09)>.36;
 L.rect(120,56,360,200,(X,Y,i,j)=>{const ex=Math.min(Math.abs(X-150),Math.abs(X-450)),ey=Math.min(Math.abs(Y-62),Math.abs(Y-244)),den=X>148&&X<452&&Y>60&&Y<246;
  if(den&&((ex<1.4&&(Y%12<8))||(ey<1.4&&(X%12<8)))&&gast(X,Y))return q(rY,.5,i,j);if(Math.abs(Y-cy)<.8&&X%16<9&&gast(X,Y))return q(rB,.4,i,j);return null});
 L.rect(xB-12,yW,12,FH-yW,(X,Y,i,j)=>((X+Y)%10<5)?(gast(X,Y)?q(rY,.5,i,j):null):[20,20,24]);
 L.rect(0,yW,xB,5,(X,Y,i,j)=>((X+Y)%10<5&&gast(X,Y))?q(rY,.42,i,j):null);
 /* manchas de aceite y quemaduras de motor */
 L.osc(0,yW,xB,FH,(X,Y)=>{const v=fbm(X*.03+2,Y*.03);return v>.62?(v-.62)*6:0},.7);L.selip(150,cy,60,46,.7,.7);
 let P=[],DD=[];const echa=()=>{L.piezas([...P,...DT(DD)]);P=[];DD=[]};
 /* pared del fondo: sala de control acristalada, puertas, taquillas, tuberías y rótulo */
 P.push(['r',0,2,xB+8,4,'#5a5038',{rr:0}],['r',0,8,xB+8,2.4,'#3c4a5c',{rr:0}],['r',0,yW-3,xB+8,3.4,'#3e4354',{rr:0}],['r',236,10,150,20,GM3],['r',240,13,142,13,'#3a2a14',{rr:0}]);
 for(let x=0;x<xB;x+=100)P.push(['r',x-2,0,4,yW,'#3e4354',{rr:0}]);
 for(const x of[90,520]){P.push(['r',x-8,yW-23,16,23,'#3e4354',{rr:1}],['r',x-6,yW-21,12,21,'#14161c',{rr:0}],['r',x-3,yW-27,6,2.6,'#ff3a3a',{glow:1}]);DD.push(['l',x,yW-21,x,yW,.5,'#07080c',0])}
 for(let i=0;i<5;i++)P.push(['r',420+i*9,yW-19,8,19,i%2?'#3a4a5a':'#42526a']);
 DD.push(...rep(18,i=>['r',243+i*7.8,15,5.6,9,i%5===2?'#5a4a2a':'#ffb35a',.9+(i%3)*.03]),['r',236,10,150,.6,'#9da0a8',1],...rep(5,i=>['r',421+i*9,yW-15,6,.5,'#1c1e26',.2]),...rep(3,i=>['e',268+i*40,22,2,2.6,'#2a1a10',.2]));
 /* depósitos de combustible, bidones y cajas apiladas (vistos en tres cuartos) */
 const cajaT=(x,y,m,c='#9a6c40')=>{const w=m*s;P.push(['r',x-w/2,y-w*1.3,w,w*.62,tono(c,.06),{rr:.4}],['r',x-w/2,y-w*.7,w,w*.7,c,{rr:.4}]);DD.push(['l',x-w/2+1,y-w*.6,x+w/2-1,y-1,.5,tono(c,-.16),.2],['l',x+w/2-1,y-w*.6,x-w/2+1,y-1,.5,tono(c,-.16),.2],['r',x-w/2,y-w*.7,w,.5,tono(c,.2),1]);return[x,y,w]};
 const bidon=(x,y,c='#6a3a2a')=>{P.push(['r',x-3,y-9,6,9,c,{rr:1}],['e',x,y-9,3,1.3,tono(c,.1)]);DD.push(['r',x-3,y-6,6,.5,tono(c,-.14),.2],['r',x-3,y-3,6,.5,tono(c,-.14),.2])};
 const SOM=[];for(const[x,y,m,c]of[[30,236,1.3],[44,236,1.1,'#8a6238'],[36,226,1,'#a0744a'],[58,244,1.2],[30,250,1.4,'#8a6238'],[560,62,1.2],[572,64,1,'#a0744a'],[548,70,1.3,'#8a6238'],[200,264,1,'#8a6238'],[214,262,1.1]])SOM.push(cajaT(x,y,m,c));
 for(const[x,y]of[[70,60],[78,62],[86,60],[74,68],[500,250],[508,252]])bidon(x,y);
 P.push(['r',14,48,24,34,'#3a4a5a',{rr:8}],['r',42,48,24,34,'#42526a',{rr:8}],['r',18,62,16,3,'#c9a227',{rr:0}],['r',46,62,16,3,'#c9a227',{rr:0}],['e',26,48,12,3.4,'#5a6a7e'],['e',54,48,12,3.4,'#62728a']);
 /* manguera de combustible del depósito a la nave */
 {let px=56,py=80;for(let i=1;i<=14;i++){const a=i/14,x=lerp(56,196,a)+Math.sin(a*7)*9,y=lerp(80,112,a)+Math.sin(a*5+1)*7;P.push(['l',px,py,x,y,1.5,'#1c1c22']);px=x;py=y}}
 echa();
 /* sombra del carguero y el carguero */
 const nx=cx-nave.width/2,ny=cy-nave.height/2;L.selip(cx+5,cy+9,nave.width*.5,nave.height*.5,1.2,.5);
 L.img(nave,nx,ny);
 /* mordazas de amarre: cuatro brazos que sujetan el casco */
 const yA=ny+nave.height*.16,yB2=ny+nave.height*.84;
 for(const[x,arr]of[[cx-nave.width*.24,1],[cx+nave.width*.2,1],[cx-nave.width*.24,0],[cx+nave.width*.2,0]]){const y0=arr?yW+2:FH-6,y1=arr?yA:yB2;P.push(['r',x-3,Math.min(y0,y1),6,Math.abs(y1-y0),GM3,{rr:0}],['r',x-7,y1-(arr?0:5),14,5,'#c9a227',{rr:1}],['r',x-5,arr?yW:FH-10,10,6,GM2]);DD.push(['r',x-3,Math.min(y0,y1),1,Math.abs(y1-y0),'#6a6d76',.9],...rep(Math.floor(Math.abs(y1-y0)/6),i=>['l',x-3,Math.min(y0,y1)+i*6,x+3,Math.min(y0,y1)+i*6+4,.4,'#1c1e26',.2]))}
 /* rampa de la escotilla, en la banda de estribor (abajo), y las cajas tras las que espera la tripulación */
 const xE=cx+nave.width*.02,yE=ny+nave.height-6;P.push(['p',[xE-7,yE,xE+7,yE,xE+9,yE+16,xE-9,yE+16],GM2],['r',xE-6,yE-3,12,4,'#0c0a10',{rr:0}]);DD.push(...rep(5,i=>['l',xE-7-i*.4,yE+2+i*3,xE+7+i*.4,yE+2+i*3,.5,'#70737c',.8]),['r',xE-6,yE-3,12,.5,'#ffb35a',1]);
 SOM.push(cajaT(xE-22,yE+22,1.2),cajaT(xE+24,yE+24,1.1,'#8a6238'));
 /* un caza pirata aparcado y una carretilla */
 echa();L.selip(96,150,30,26,1,.6);L.img(caza,96-caza.width/2,146-caza.height/2);
 P.push(['r',470,96,18,11,'#c9a227',{rr:2}],['r',486,99,9,2,GM2],['r',486,104,9,2,GM2],['e',474,108,2.6,2.6,'#14141a'],['e',484,108,2.6,2.6,'#14141a'],['r',473,91,6,6,'#2a2c34']);
 for(const[x,y,w]of SOM)L.selip(x+1,y+.6,w*.7,w*.2);
 echa();
 /* luz: dos charcos cálidos bajo las grúas, el frío del vacío a la derecha y el ámbar de la sala de control */
 L.luz([[300,152,170,.7,FRI],[176,150,120,1],[440,150,120,1],[xB+20,150,150,.7,FRI],[311,22,70,.8],[90,yW-24,26,.7,ROJ],[520,yW-24,26,.7,ROJ]],.42,{ap:1});
 /* primer término: dos puentes grúa que cruzan por encima, a oscuras, con sus focos */
 const Fg=new Lam(FW,FH);Fg.piezas([['r',166,-4,20,290,'#16181e',{rr:0}],['r',430,-4,20,290,'#16181e',{rr:0}],['r',160,140,32,20,'#22252e'],['r',424,140,32,20,'#22252e'],['e',176,150,6,6,'#ffe9a8',{glow:1}],['e',440,150,6,6,'#ffe9a8',{glow:1}],
  ...DT([...rep(30,i=>['l',166,i*10,186,i*10+8,.6,'#2c303a',.7]),...rep(30,i=>['l',430,i*10+8,450,i*10,.6,'#2c303a',.7]),['r',166,-4,1,290,'#3a3f4c',.9],['r',430,-4,1,290,'#3a3f4c',.9],...rep(4,i=>['p',[162+i*8,141,166+i*8,141,163+i*8,146,159+i*8,146],'#c9a227',.8]),...rep(4,i=>['p',[426+i*8,141,430+i*8,141,427+i*8,146,423+i*8,146],'#c9a227',.8])])]);
 return{im:L.fin(),fg:Fg.fin(),s,k:.5,xB,yW,escotilla:[xE,yE+16],trip:[[xE-21,yE+17],[xE+25,yE+19]],carril:[262,271],focos:[[176,150],[440,150]]}};

/* ================= el intercomunicador, de cerca (P12) =================
   Primer plano del aparato de pared del pasillo. s = 480 px/m: la caja mide 70 × 52 cm y la pantalla, 28 cm de alto. */
D.intercom=()=>{const L=new Lam(FW,FH),mW=chapa('#2d313e',{pw:320,ph:300,s:14,rem:1,oxi:.6});
 L.rect(0,0,FW,FH,(X,Y,i,j)=>mW(X+60,Y+30,i,j));const P=[],DD=[];
 P.push(['r',0,-4,FW,16,'#5a5038',{rr:0}],['r',140,12,360,254,GM3,{rr:6}],['r',154,26,332,182,GM2,{rr:4}],['r',168,38,304,158,'#120809',{rr:2}],
  ['r',162,220,120,36,'#22242c',{rr:3}],['e',420,238,11,11,'#3a1a1e'],['e',420,238,8,8,'#ff4d6d',{glow:1}],['e',454,238,11,11,'#3a3018'],['e',454,238,8,8,'#ffd34d',{glow:1}],['r',300,224,92,28,'#2a2c34',{rr:2}],
  ['r',306,264,28,20,'#1c1c22',{rr:0}],['r',30,60,74,150,'#22242c',{rr:3}],['r',540,70,70,120,'#22242c',{rr:3}],['r',556,206,38,50,'#a02a2a',{rr:8}]);
 DD.push(['r',140,12,360,1,'#6a6d76',1],['r',154,26,332,1,'#2a2c34',.2],...rep(9,i=>['l',170+i*12,226,170+i*12,250,2.4,'#0c0a0e',.1]),...[[148,20],[492,20],[148,258],[492,258]].flatMap(([x,y])=>[['e',x,y,3,3,'#9da0a8',.9],['l',x-2,y-2,x+2,y+2,.6,'#35373f',.2]]),
  ['r',306,229,60,1.4,'#5ce1ff',1],['r',306,235,80,1.4,'#2a7a94',1],['r',306,241,44,1.4,'#2a7a94',1],...rep(14,i=>['l',38,70+i*10,96,70+i*10,2,'#0c0a0e',.15]),...rep(11,i=>['l',548,80+i*10,602,80+i*10,2,'#0c0a0e',.15]),['r',562,224,26,14,'#e8e0d0',.8],['r',0,-4,FW,1.4,'#8a7c58',1]);
 L.piezas([...P,...DT(DD)]);
 texto(L,'INTERCOM · CUB. 3',170,22,7,'#9aa2b8',.6);texto(L,'CANAL 1',303,262,6,'#5a6480',.7);
 L.luz([[320,118,260,.8,ROJ]],.4,{ap:1});
 return{im:L.fin(),pant:[168,38,304,158]}};

/* ================= la compuerta (P14) =================
   Cámara a ras de suelo. s = 64 px/m: una persona mide 112 px. El hueco mide 5,3 m × 3,2 m (de x=150 a 490, de y=30 a 236).
   Devuelve el marco (con el hueco transparente) y la hoja, que baja de golpe. */
D.compuerta=()=>{const s=64,yS=236,x0=150,x1=490,y0=30,L=new Lam(FW,FH),mW=chapa('#2d313e',{pw:76,ph:86,s:21,rem:2,oxi:.6}),mF=rejilla('#252830',{pw:56,ph:8});
 L.rect(0,0,FW,yS,(X,Y,i,j)=>X>x0&&X<x1&&Y>y0?null:mW(X,Y,i,j));
 L.rect(0,yS,FW,FH-yS,(X,Y,i,j)=>mF(X+(X-320)*(Y-yS)*.012,30*Math.log(1+(Y-yS)/9),i,j,(Y-yS)/42*.1));
 L.sdeg(0,yS-30,FW,30,'aba',.5).sdeg(0,yS,FW,7,'arr',.9);
 const P=[],DD=[];
 /* marco macizo con franjas de peligro, dintel con baliza y guías de la hoja */
 P.push(['r',x0-34,y0-26,34,yS-y0+26,GM2,{rr:0}],['r',x1,y0-26,34,yS-y0+26,GM2,{rr:0}],['r',x0-34,y0-34,x1-x0+68,34,GM2,{rr:0}],['r',x0-6,y0,6,yS-y0,GM3,{rr:0}],['r',x1,y0,6,yS-y0,GM3,{rr:0}],['r',296,y0-28,48,20,'#3a1416',{rr:3}],['r',304,y0-24,32,12,'#ff3a3a',{glow:1}],
  ['r',40,86,64,96,'#2e3546',{rr:2}],['r',47,94,50,26,'#121a26',{rr:0}],['r',62,134,8,36,GM3,{rr:0}],['l',66,150,84,128,3,'#8a2c2c'],['e',85,127,5,5,'#c84040'],['r',0,22,x0-34,9,'#5a5038',{rr:0}],['r',x1+34,22,FW,9,'#5a5038',{rr:0}],['r',0,36,x0-34,4,'#3c4a5c',{rr:0}],['r',x1+34,36,FW,4,'#3c4a5c',{rr:0}],
  ...U.caja(566,yS+6,s,1.0),...U.caja(612,yS+8,s,.8,'#8a6238'),...U.caja(574,yS+6-52,s,.76,'#a0744a'),...U.barril(22,yS+8,s,'#5e4028'));
 DD.push(...rep(22,i=>['p',[x0-30+i*19,y0-32,x0-22+i*19,y0-32,x0-32+i*19,y0-8,x0-40+i*19,y0-8],'#c9a227',.85]),...rep(11,i=>['p',[x0-32,y0+i*20,x0-8,y0+12+i*20,x0-8,y0+20+i*20,x0-32,y0+8+i*20],'#c9a227',.8]),...rep(11,i=>['p',[x1+8,y0+12+i*20,x1+32,y0+i*20,x1+32,y0+8+i*20,x1+8,y0+20+i*20],'#c9a227',.8]),
  ['r',x0-34,y0-34,x1-x0+68,1,'#7a7d86',1],['r',52,98,12,1.4,'#5ce1ff',1],['r',52,103,30,1.4,'#2a7a94',1],['r',52,108,20,1.4,'#2a7a94',1],['r',52,113,26,1.4,'#2a7a94',1],['e',58,128,2.4,2.4,'#ff4d4d',1],['r',40,86,64,1,'#5a6480',1],['r',0,yS,FW,1,'#565b6c',1]);
 L.piezas([...P,...DT(DD)]);texto(L,'BODEGA ▸',516,84,8,'#c9a227',.5);texto(L,'CIERRE DE EMERGENCIA',36,80,5,'#9aa2b8',.55);
 L.selip(590,yS+8,60,6).selip(22,yS+9,24,4);
 L.luz([[320,y0-18,170,.9,ROJ],[70,110,70,.5,FRI]],.36,{ap:1});
 /* la hoja: una plancha de 340 × 206 con costillas, ventanuco y dientes abajo */
 const Hw=x1-x0,Hh=yS-y0,Hj=new Lam(Hw,Hh),mH=chapa('#3c4150',{pw:68,ph:70,s:31,rem:2,oxi:.5});Hj.rect(0,0,Hw,Hh,(X,Y,i,j)=>mH(X,Y,i,j));
 Hj.piezas([['r',0,Hh-34,Hw,34,'#2a2e38',{rr:0}],['r',0,0,Hw,10,'#2a2e38',{rr:0}],['r',136,66,68,38,'#2a2e38',{rr:3}],['r',144,74,52,22,'#5a1a1a',{rr:2}],...rep(5,i=>['r',i*68+30,10,8,Hh-44,'#444a5a',{rr:0}]),
  ...DT([...rep(17,i=>['p',[4+i*21,Hh-30,14+i*21,Hh-30,4+i*21,Hh-4,-6+i*21,Hh-4],'#c9a227',.85]),['r',0,Hh-34,Hw,1,'#6a7080',1],['r',0,Hh-1.4,Hw,1.4,'#14161c',0],...rep(5,i=>['r',i*68+30,10,1,Hh-44,'#6a7088',.9]),['r',148,78,44,1.4,'#ff6a5a',.8]])]);
 Hj.luz([[Hw/2,-10,200,.8,ROJ]],.4,{ap:1});
 return{im:L.fin(),hoja:Hj.fin(),s,k:3.2,suelo:yS+14,x0,x1,y0,yS}};

/* ================= ante la puerta de la bodega (P15) =================
   Plano americano en contrapicado: detrás del capitán, la compuerta recién cerrada, con la luz naranja colándose por las
   juntas. Delante, a oscuras, el marco de la puerta de la bodega. */
D.bodega=()=>{const L=new Lam(FW,FH),mH=chapa('#30343f',{pw:92,ph:96,s:51,rem:2,oxi:.6}),mT=liso('#14161c',{gr:.3});
 /* la compuerta, vista desde abajo: converge hacia arriba */
 L.rect(0,0,FW,FH,(X,Y,i,j)=>{const k=1+(FH-Y)*.0011,u=320+(X-320)*k;return mH(u+40,Y*1.1,i,j,-.06)});
 const P=[],DD=[];
 P.push(['p',[178,-4,214,-4,196,290,150,290],GM2],['p',[426,-4,462,-4,490,290,444,290],GM2],['r',170,-6,300,26,GM2,{rr:0}],['r',296,2,48,14,'#3a1416',{rr:3}],['r',304,5,32,8,'#ff3a3a',{glow:1}],['p',[214,150,426,150,430,190,210,190],'#262a34']);
 DD.push(...rep(13,i=>['p',[176+i*23,-4,186+i*23,-4,174+i*23,18,164+i*23,18],'#c9a227',.8]),...rep(14,i=>['p',[180-i*2.1,24+i*20,208-i*1.3,36+i*20,208-i*1.3,44+i*20,180-i*2.1,32+i*20],'#c9a227',.75]),...rep(14,i=>['p',[432+i*1.3,36+i*20,460+i*2.1,24+i*20,460+i*2.1,32+i*20,432+i*1.3,44+i*20],'#c9a227',.75]),
  ...rep(11,i=>['p',[216+i*20,154,226+i*20,154,216+i*20,186,206+i*20,186],'#c9a227',.6]));
 L.piezas([...P,...DT(DD)]);
 /* abolladuras de los golpes del otro lado */
 for(const[x,y,r]of[[270,84,16],[352,60,13],[330,118,18],[392,100,12],[254,128,11]]){L.selip(x+2,y+3,r,r*.8,1,.6);L.zona(x-r,y-r,x+r,y+r,(X,Y,i,j,d,a)=>{const e=Math.hypot(X-x+r*.3,Y-y+r*.3)/r;if(e<.5&&dith(i>>1,j>>1,.5-e)){d[a]=Math.min(255,d[a]+40);d[a+1]=Math.min(255,d[a+1]+30);d[a+2]=Math.min(255,d[a+2]+26)}})}
 L.luz([[320,10,200,.9,ROJ],[196,140,60,.9,[255,150,60]],[444,140,60,.9,[255,150,60]],[320,20,90,.8,[255,150,60]]],.3,{ap:1});
 /* primer término: jambas y dintel de la puerta de la bodega, casi negros */
 const Fg=new Lam(FW,FH);Fg.piezas([['p',[-4,-4,112,-4,84,290,-4,290],'#0c0b12'],['p',[644,-4,528,-4,556,290,644,290],'#0c0b12'],['r',-4,-6,648,20,'#0c0b12',{rr:0}],['p',[112,14,128,14,98,290,84,290],'#16161e'],['p',[528,14,512,14,542,290,556,290],'#16161e'],
  ...DT([...rep(9,i=>['e',96-i*2.6,30+i*30,2,2,'#2a2c38',.9]),...rep(9,i=>['e',544+i*2.6,30+i*30,2,2,'#2a2c38',.9]),['l',128,14,98,290,.7,'#3a3040',.9],['l',512,14,542,290,.7,'#3a3040',.9]])]);
 return{im:L.fin(),fg:Fg.fin(),rendijas:[[196,0,150,290],[444,0,490,290]]}};

})();
