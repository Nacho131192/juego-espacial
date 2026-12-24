/* La Sombra del Leviatán: cinemáticas de «El canto del Enjambre» · C1 «La colmena despierta» y C2 «Hay otra que canta»
   Usan el motor de cine-base.js, el reproductor de cine-a1.js y el puente del carguero de cine-a2a3.js:
   cinematicaPeli('c1', cb) y cinematicaPeli('c2', cb). Guion: docs/guion/03-enjambre.md.
   Colores de la campaña: ámbar enfermo, violeta de quitina y verde de colmena. La luz de la carta es verde (el Zumbido).
   Las voces están en audio/voces/cine2 (herramientas/voces_cine2.py).
   C2 cambia con la partida: el plano de las dos luces solo sale si ya llevas el fragmento del Eco, y el de los colonos
   tiene tres versiones según cuántos hayas salvado. En la página de pruebas se fuerzan con ?eco=1&reflejo=1&colonos=N. */
(()=>{
const{FW,FH,cl,lerp,ease,rep,azar,h2,ruido,fbm,rampa,tono,q,Lam,chapa,rejilla,liso,figura,tinte,sn,pisa}=CINE,{puente,roca,comunes}=CINE.X;
const VER=[125,255,154],AMB=[255,170,80],ORO=[255,210,120],FRI=[200,215,255];
const CAR={2:'v',4:'b',5:'f',1:'n',6:'n'};

/* ================= materiales y piezas ================= */
/* membrana de colmena: manchas de dos violetas con venas claras */
const membrana=(c1='#4a2a5a',c2='#6a3a6a',sd=0)=>{const r1=rampa(c1),r2=rampa(c2);return(X,Y,i,j,ex=0)=>{const v=fbm(X*.012+sd,Y*.02),ve=Math.abs(ruido(X*.03+v*4+sd,Y*.02)-.5);
 return q(v>.52?r2:r1,.36+(v-.5)*.5+(ve<.03?.22:0)+(fbm(X*.08,Y*.08+sd)-.5)*.14+ex,i,j)}};
/* media cúpula apoyada en el suelo */
const cupula=(x,y,r,col,al=.8)=>['p',rep(13,i=>[[x-Math.cos(i/12*Math.PI)*r,y-Math.sin(i/12*Math.PI)*r*al]]).flat(),col];
/* lanzadera civil remendada (20×24, morro arriba), con luz en las ventanillas */
const LANZ=()=>[['p',[6,2,14,2,17,10,15,21,5,21,3,10],'#8a8478'],['p',[10,2,14,2,17,10,15,21,10,21],'#6a655a'],['r',5,13,5,4,'#7a5a3a'],['r',7,5,6,3,'#ffd98a',{glow:1}],['r',5.4,10,2,1.6,'#ffd98a',{glow:1}],['r',12.6,10,2,1.6,'#ffd98a',{glow:1}],['r',12,15,2,1.6,'#ffd98a',{glow:1}],['r',7,21,6,2,'#ffb35a',{glow:1}],
 ...DT([['l',6,2,3,10,.5,'#c8c2b0',.9],['l',5,13,10,13,.4,'#3a2a1a',.2],['l',5,17,10,17,.4,'#3a2a1a',.2]])];

/* un cuerpo grande y macizo (asteroide o capullo): contorno irregular y caras a golpes de luz, desde arriba a la izquierda */
const mole=(L,cx,cy,rx,ry,sd,rp,o={})=>L.zona(cx-rx*1.3,cy-ry*1.3,cx+rx*1.3,cy+ry*1.3,(X,Y,i,j)=>{const dx=(X-cx)/rx,dy=(Y-cy)/ry,an=Math.atan2(dy,dx),rr=Math.hypot(dx,dy),lim=1+(fbm(Math.cos(an)*1.7+sd,Math.sin(an)*1.7+sd)-.5)*(o.irr??.5);if(rr>lim)return null;
 const h=Math.sqrt(1-(rr/lim)**2),ca=fbm(X*.022+sd,Y*.022);let t=.34+(-dx*.3-dy*.34)*(1-h*.4)+(ca-.5)*(o.ca??.5)+(ruido(X*.13,Y*.13+sd)-.5)*.1-(1-h)*.22+(o.fn?o.fn(dx/lim,dy/lim,X,Y):0);return q(rp,t,i,j)});

/* ================= decorados de C1 ================= */
/* el nido de hielo de la Reina, en las afueras del Velo: un cráter abierto al cielo. Es un recuerdo: colores apagados */
const nidoHielo=()=>{const L=new Lam(FW,FH),rH=rampa('#7a8a98'),rS=rampa('#5a6878'),P=[],yS=206;
 L.rect(0,0,FW,FH,(X,Y,i,j)=>{const c=28+(1-Math.abs(X-320)/320)*66+(fbm(X*.02,3)-.5)*60+(ruido(X*.11,1)-.5)*10;if(Y<c)return null;
  if(Y>yS)return q(rS,.52-(Y-yS)/190+(fbm(X*.03,Y*.12)-.5)*.3+(ruido(X*.5,Y*.5)-.5)*.06,i,j);
  const fa=Math.abs(ruido(X*.035+fbm(X*.01,Y*.01)*3,Y*.012)-.5);return q(rH,.52-(Y-c)/260+(fa<.04?.24:0)+(fbm(X*.05,Y*.03)-.5)*.3+(Y-c<3?.3:0),i,j)});
 for(const[x,h,w]of[[60,76,18],[130,40,12],[520,60,16],[590,88,20],[226,24,9],[430,30,10]])P.push(['p',[x-w,yS+2,x,yS+2-h,x+w,yS+2],'#8a9aa8'],['p',[x,yS+2,x,yS+2-h,x+w,yS+2],'#6a7a8a']);
 for(const[x,y]of[[196,216],[446,220],[150,240],[500,244],[96,226],[560,232]])P.push(['e',x,y,13,8,QAMB2],['e',x+1,y-1,8,4.6,'#3a2a1a']);
 L.piezas(P);L.sdeg(0,yS,FW,8,'arr',.8);L.luz([[320,150,310,.7,FRI]],.5,{ap:1});return{im:tinte(L.fin(),'#6a7078',.3),suelo:232}};
/* un asteroide hueco, a oscuras. Dentro, los ojos (los enciende el plano) */
const hueco=()=>{const L=new Lam(FW,FH),rp=rampa('#3a3640'),rN=rampa('#0c0a12'),rnd=azar(9),ojos=[];mole(L,320,140,236,118,3.1,rp);
 L.zona(190,70,462,222,(X,Y,i,j)=>{const u=(X-325)/120,v=(Y-146)/64,e=1-u*u-v*v+(fbm(X*.05,Y*.05)-.5)*.5;return e>0?q(rN,.2+(e<.12?.34:0),i,j):null});
 while(ojos.length<150){const u=rnd()*2-1,v=rnd()*2-1;if(u*u+v*v<.78)ojos.push([325+u*106,146+v*52,rnd()])}
 L.luz([[120,30,320,.5,FRI]],.4);return{im:L.fin(),ojos}};
/* una pared de capullos */
const capullos=()=>{const L=new Lam(FW,FH),mm=membrana('#3a2248','#4a2a50',4),rC=rampa('#a87a48');L.rect(0,0,FW,FH,(X,Y,i,j)=>mm(X,Y,i,j));
 for(let r=0;r<4;r++)for(let c=0;c<9;c++){const x=40+c*72+(r%2)*36,y=40+r*66,rx=22,ry=30;
  L.zona(x-rx,y-ry,x+rx,y+ry,(X,Y,i,j)=>{const u=(X-x)/rx,v=(Y-y)/ry,e=1-u*u-v*v;if(e<=0)return null;const ve=Math.abs(ruido(X*.09+c,Y*.05+r)-.5);return q(rC,.26+Math.sqrt(e)*.4-u*.14-v*.12+(ve<.04?-.16:0)+(fbm(X*.12,Y*.12)-.5)*.14+(e<.1?-.14:0),i,j)})}
 L.luz([[330,150,270,.6,VER]],.34,{ap:1});return{im:L.fin(),uno:[328,172]}};
/* muy lejos: algo del tamaño de una luna, cerrado como un capullo */
const luna=()=>{const L=new Lam(FW,FH),rp=rampa('#4a2c5c'),P=[],c=[330,138];/* los pétalos cerrados: gajos que van de polo a polo */
 mole(L,c[0],c[1],78,98,5.5,rp,{irr:.1,ca:.24,fn:(u,v)=>{const m=u/Math.sqrt(Math.max(.02,1-v*v)),g=((m*2.5+50.5)%1);return g<.07?-.26:g<.16?.1:-(g-.16)*.14}});L.luz([[230,60,270,.6,FRI]],.4);return{im:L.fin(),c}};
/* una colonia de la Frontera al atardecer: cúpulas, cultivos y un depósito de agua */
const colonia=()=>{const L=new Lam(FW,FH),rC=rampa('#c87a3a'),rT=rampa('#6a4a30'),rM=rampa('#5a3a3a'),rV=rampa('#5a6a34'),P=[],DD=[],yH=176;
 L.rect(0,0,FW,FH,(X,Y,i,j)=>{if(Y<yH){const m=yH-30-fbm(X*.012,2)*46-(ruido(X*.06,5)-.5)*8,ds=Math.hypot(X-470,Y-142);if(Y>m)return q(rM,.3+(Y-m)/130+(fbm(X*.05,Y*.05)-.5)*.14,i,j);
   if(ds<17)return[255,236,180];return q(rC,.2+Y/yH*.56+(fbm(X*.006,Y*.03)-.5)*.18-ds/2300+(ds<40?.2:0),i,j)}
  const d=(Y-yH)/(FH-yH),cu=X>70-d*110&&X<400+d*70&&Y>yH+10,fi=((X-235)/(d+.3))*.045;if(cu)return q(rV,.42+(Math.sin(fi*6.283)>.1?.14:-.1)+(fbm(X*.2,Y*.3)-.5)*.2-d*.06,i,j);
  return q(rT,.5-d*.1+(fbm(X*.05,Y*.2)-.5)*.24+(ruido(X*.6,Y*.6)-.5)*.06,i,j)});
 /* cúpulas, con su sombra larga hacia la izquierda */
 for(const[x,r,c]of[[116,56,'#9a9488'],[236,34,'#a8a294'],[560,44,'#9a9488'],[330,20,'#8a8478']]){P.push(cupula(x,yH+4,r,c),cupula(x+r*.3,yH+4,r*.7,tono(c,.08),.76),['r',x-r,yH+2,r*2,4,tono(c,-.2),{rr:0}]);
  for(let i=0;i<Math.round(r/9);i++)P.push(['r',x-r*.6+i*r*.42,yH-r*.36,4,3,'#ffd98a',{glow:1}]);for(let i=1;i<4;i++)DD.push(['l',x-r+i*r/2,yH+2,x-r*.7+i*r*.35,yH+4-Math.sqrt(Math.max(0,1-((i-2)/2.2)**2))*r*.8,.5,tono(c,-.2),.2])}
 /* depósito de agua, antena de la radio y molino */
 P.push(['l',396,yH+6,402,yH-44,2,'#4a3a30'],['l',428,yH+6,422,yH-44,2,'#4a3a30'],['l',400,yH-18,424,yH-22,1.2,'#4a3a30'],['r',394,yH-70,36,28,'#7a8088',{rr:4}],['r',394,yH-60,36,3,'#5a6068',{rr:0}],
  ['l',486,yH+4,486,yH-62,1.6,'#3a3030'],['l',478,yH-52,494,yH-52,1,'#3a3030'],['l',481,yH-40,491,yH-40,1,'#3a3030'],['e',486,yH-64,2,2,'#ff4d4d',{glow:1}],['r',474,yH-12,24,16,'#8a8478'],['r',480,yH-7,6,4,'#ffd98a',{glow:1}]);
 L.piezas([...P,...DT(DD)]);
 for(const[x,r]of[[116,56],[236,34],[560,44],[330,20],[412,20]])L.spol([x-r,yH+6,x+r*.6,yH+6,x-r*.4-r*2.4,yH+6+r*.5,x-r-r*2.6,yH+6+r*.34],.7);
 L.luz([[470,142,330,.9,AMB]],.5,{ap:1});return{im:L.fin(),yH}};
/* la sala de radio de la colonia. Alzado, s = 52 px/m. inf: la misma sala, cubierta de membrana violeta */
const salaRadio=inf=>{const L=new Lam(FW,FH),V=[340,50,232,106],yS=214,mW=chapa('#4a463c',{pw:70,ph:60,s:12,rem:1,oxi:.3}),mF=rejilla('#33302a',{pw:44,ph:9}),mm=membrana('#5a3270','#7a4a86',7),P=[],DD=[];
 const cub=(X,Y)=>fbm(X*.016+2,Y*.022)+(ruido(X*.07,Y*.05)-.5)*.16+(Y>yS?.05:0)+(Y<40?.08:0);
 L.rect(0,0,FW,FH,(X,Y,i,j)=>{if(X>V[0]&&X<V[0]+V[2]&&Y>V[1]&&Y<V[1]+V[3])return inf&&cub(X,Y)>.6?mm(X,Y,i,j,-.1):null;return Y<yS?mW(X,Y,i,j):mF(X,44*Math.log(1+(Y-yS)/22),i,j)});
 L.sdeg(0,0,FW,30,'arr',.8).sdeg(0,yS,FW,9,'arr',.9);
 /* ventana, mesa con el equipo de radio, altavoz, silla, mapa de la colonia y lámpara */
 P.push(['r',V[0]-8,V[1]-8,V[2]+16,8,'#5a5446',{rr:0}],['r',V[0]-8,V[1]+V[3],V[2]+16,8,'#5a5446',{rr:0}],['r',V[0]-8,V[1]-8,8,V[3]+16,'#5a5446',{rr:0}],['r',V[0]+V[2],V[1]-8,8,V[3]+16,'#5a5446',{rr:0}],['r',V[0]+V[2]/2-3,V[1],6,V[3],'#4a4438',{rr:0}],
  ['r',104,196,196,7,'#6a5a40',{rr:1}],['r',112,203,8,36,'#4a3e2c',{rr:0}],['r',284,203,8,36,'#4a3e2c',{rr:0}],['r',120,214,164,4,'#4a3e2c',{rr:0}],
  ['r',128,150,104,46,'#3a4048',{rr:3}],['r',136,158,40,22,'#0b151c',{rr:2}],['e',200,170,11,11,'#1c2028'],['e',200,170,7,7,'#5a6270'],['r',138,186,84,4,'#262b33',{rr:0}],
  ['r',54,140,40,56,'#3a4048',{rr:3}],['e',74,160,13,13,'#1c2028'],['e',74,160,8,8,'#2a3038'],['r',60,180,28,10,'#262b33'],
  ['r',40,54,84,60,'#8a7a58',{rr:1}],['r',45,59,74,50,'#c8b890',{rr:0}],
  ['l',268,196,268,178,1.4,'#2a2c32'],['e',268,196,6,2,'#2a2c32'],
  ['l',220,0,220,24,1.2,'#2a2c32'],['p',[204,36,236,36,228,24,212,24],'#5a5446'],...(inf?[]:[['r',210,36,20,4,'#ffe9a8',{glow:1}]]));
 DD.push(['r',138,160,30,.7,inf?'#3a5a44':'#5cff9a',1],['r',138,164,22,.7,inf?'#2a3a30':'#2a7a54',1],['r',138,168,34,.7,inf?'#2a3a30':'#2a7a54',1],['l',200,170,205,164,1,'#dfe4f3',1],...rep(5,i=>['r',142+i*16,187,8,1.6,['#8a90a4','#ff4d6d','#ffd34d','#5cff9a','#8a90a4'][i],.8]),
  ...rep(5,i=>['l',48,66+i*9,116,66+i*9,.4,'#8a7a58',.3]),['e',78,82,9,6,'#a85a3a',.5],['e',98,96,5,4,'#a85a3a',.5],['l',60,100,104,70,.5,'#5a4a30',.2],['r',104,196,196,.8,'#9a8a68',1],['r',128,150,104,.8,'#6a7078',1]);
 if(!inf)P.push(['e',268,174,3.6,4.6,'#4a4f58'],['r',296,214,7,26,'#4a3e2c',{rr:0}],['r',322,214,7,26,'#4a3e2c',{rr:0}],['r',292,208,42,7,'#6a5a40',{rr:1}]);
 L.piezas([...P,...DT(DD)]);
 if(inf){/* la membrana lo cubre todo a manchas; después, los capullos */
  L.zona(0,0,FW,FH,(X,Y,i,j,d,a)=>{if(!d[a+3])return null;const m=cub(X,Y);return m>.46?mm(X,Y,i,j,m<.49?-.22:0):null});
  const Q2=[];for(const[x,y,r]of[[150,228,17],[430,236,20],[560,222,14],[72,128,12],[600,60,12],[250,26,13]])Q2.push(['e',x,y,r,r*.72,QAMB2],['e',x-r*.2,y-r*.2,r*.6,r*.4,QAMB],['e',x,y,r*.26,r*.2,'#5a3a1a']);
  for(const[x1,y1,x2,y2]of[[0,40,150,0],[640,30,470,0],[90,214,40,278],[330,160,300,214],[572,156,600,214]])for(let i=0;i<6;i++){const a=i/6,b=(i+1)/6;Q2.push(['l',lerp(x1,x2,a)+Math.sin(a*4)*5,lerp(y1,y2,a),lerp(x1,x2,b)+Math.sin(b*4)*5,lerp(y1,y2,b),4-i*.3,'#6a3a7a',{g:'h'+x1}])}
  L.piezas(Q2);L.luz([[V[0]+V[2]/2,V[1]+50,230,.55,[230,170,90]],[150,170,110,.5,VER],[220,60,200,.4,[200,170,220]]],.4,{ap:1})}
 else L.luz([[220,44,230,.95,AMB],[V[0]+V[2]/2,V[1]+50,220,.6,AMB],[156,170,60,.4,VER]],.4,{ap:1});
 return{im:L.fin(),vent:V,suelo:238,micro:[268,174],alt:[74,160]}};
/* el planeta de la colonia visto desde la órbita: solo el limbo, en una lámina de 900 px para el travelling */
const planeta=(col='#b8743a',osc=0)=>{const Lw=900,L=new Lam(Lw,FH),rp=rampa(col),cx=450,cy=930,r=760;
 L.zona(0,150,Lw,FH,(X,Y,i,j)=>{const d=Math.hypot(X-cx,Y-cy);if(d>r)return null;const e=r-d;return q(rp,.64-e/170+(fbm(X*.012,Y*.03)-.5)*.34+(fbm(X*.05,Y*.1)-.5)*.12+(e<2.5?.3:0)-osc,i,j)});
 L.luz([[650,150,540,.8,AMB]],osc?.3:.5,{ap:1});return{im:L.fin(),ancho:Lw}};
/* la marea: una mancha violeta que cubre las estrellas. El borde izquierdo, deshilachado */
const marea=()=>{const Lw=560,L=new Lam(Lw,FH),r1=rampa('#3a1e5a'),r2=rampa('#5a2a6a');
 L.rect(0,0,Lw,FH,(X,Y,i,j)=>{const b=110+(fbm(X*.01,Y*.012)-.5)*200+(fbm(X*.04,Y*.04+3)-.5)*50,k=(X-b)/70;if(k<=0)return null;if(k<1&&!dith(i>>1,j>>1,k))return null;
  const v=fbm(X*.014,Y*.02+5),ve=Math.abs(ruido(X*.04+v*4,Y*.03)-.5);return q(v>.5?r2:r1,.3+(v-.5)*.5+(ve<.03?.22:0),i,j)});
 return{im:L.fin(),ancho:Lw}};

/* ================= decorados de C2 ================= */
/* la cámara del corazón: paredes de membrana, hebras, alvéolos con luz verde y, en el centro, el corazón */
const camara=()=>{const L=new Lam(FW,FH),mm=membrana('#3a2450','#5a2a5a',2),rC=rampa('#7a3a5a'),rV=rampa('#2a6a3e'),cor=[330,114,56],P=[],yS=236;
 L.rect(0,0,FW,FH,(X,Y,i,j)=>mm(X,Y,i,j,-Math.abs(Y-130)/420));
 for(const[x1,y1,x2,y2]of[[292,68,200,0],[366,64,450,0],[284,148,120,216],[378,148,540,212],[330,172,330,240],[290,84,0,56],[370,84,640,66]])for(let i=0;i<8;i++){const a=i/8,b=(i+1)/8;P.push(['l',lerp(x1,x2,a)+Math.sin(a*3)*7,lerp(y1,y2,a),lerp(x1,x2,b)+Math.sin(b*3)*7,lerp(y1,y2,b),7-i*.5,'#6a3a6a',{g:'h'+x2}])}
 P.push(['p',[0,yS-6,140,yS-14,330,yS,520,yS-14,640,yS-6,640,FH,0,FH],'#2a1a38']);
 for(const[x,y,r]of[[70,120,13],[112,172,9],[560,110,14],[602,168,9],[190,58,8],[472,54,8],[40,204,8],[612,214,8]])P.push(['e',x,y,r,r*1.2,'#2a1a30'],['e',x,y,r*.6,r*.74,'#2a5a3a'],['e',x,y,r*.3,r*.4,'#7dff9a',{glow:1}]);
 L.piezas(P);
 L.zona(cor[0]-82,cor[1]-82,cor[0]+82,cor[1]+86,(X,Y,i,j)=>{const dx=(X-cor[0])/cor[2],dy=(Y-cor[1])/(cor[2]*1.15),e=1-dx*dx-dy*dy+(fbm(X*.04,Y*.04)-.5)*.3;if(e<=0)return null;
  const ve=Math.abs(ruido(X*.06+dy*2,Y*.05)-.5),nu=Math.hypot(dx,dy)<.4;return q(nu?rV:rC,.3+Math.sqrt(Math.min(1,e))*.4-dx*.12-dy*.1+(ve<.035?.2:0)+(nu?.18:0)+(e<.08?-.16:0),i,j)});
 L.luz([[cor[0],cor[1],250,.9,VER],[70,130,90,.5,VER],[570,120,90,.5,VER]],.3,{ap:1});return{im:L.fin(),cor,suelo:246}};
/* lo que había debajo: un muro liso de obsidiana, con barrotes de un metal antiguo y glifos. Una celda como una catedral */
const jaula=()=>{const L=new Lam(FW,FH),rO=rampa('#1c1826'),rG=rampa('#9a7428'),yS=230,gl=[],P=[],rnd=azar(5);
 L.rect(0,0,FW,FH,(X,Y,i,j)=>{if(Y>yS){const d=(Y-yS)/48,lo=((X-320)/(d*1.6+.5)+900)%60;return q(rO,.42-d*.1+(lo<1.2?-.2:0)+(fbm(X*.03,Y*.3)-.5)*.16+(Math.abs(((X+23)%46)-23)<5?.12*(1-d):0),i,j)}
  const u=(X+23)%46,b=Math.abs(u-23);if(b<5)return q(rG,.5-(b/5)*.3+(u<23?.12:-.1)+(fbm(X*.3,Y*.02)-.5)*.2+(Y%38<1.4?-.3:0),i,j);
  const re=Math.abs(ruido(X*.01+Y*.004,Y*.006)-.5);return q(rO,.4+(re<.05?.2:0)+(fbm(X*.02,Y*.02)-.5)*.2,i,j)});
 for(let n=0;n<14;n++)for(const y of[66,106,146,184]){const x=23+46*n;gl.push([x,y]);for(let k=0;k<4;k++){const a=(rnd()*4|0)*Math.PI/4,r=3+rnd()*5,ox=(rnd()-.5)*8,oy=(rnd()-.5)*10;P.push(['l',x+ox,y+oy,x+ox+Math.cos(a)*r,y+oy+Math.sin(a)*r,1.4,'#6a5220'])}P.push(['e',x,y,1.6,1.6,'#6a5220'])}
 P.push(['r',0,32,FW,6,'#7a5c22',{rr:0}],['r',0,204,FW,6,'#7a5c22',{rr:0}],['r',0,yS-2,FW,3,'#5a4418',{rr:0}]);L.piezas(P);L.sdeg(0,0,FW,40,'arr',.9);
 L.luz([[320,120,380,.7,ORO]],.36,{ap:1});return{im:L.fin(),gl,suelo:244}};
/* el equipo de radio del puente, de cerca: una pantalla de ondas */
const radioPant=()=>{const L=new Lam(FW,FH),mW=chapa('#2a303c',{pw:80,ph:70,s:23,rem:2,oxi:.3}),S=[150,40,340,154],P=[],DD=[];L.rect(0,0,FW,FH,(X,Y,i,j)=>mW(X,Y,i,j));
 P.push(['r',S[0]-14,S[1]-14,S[2]+28,S[3]+28,GM2,{rr:8}],['r',S[0]-4,S[1]-4,S[2]+8,S[3]+8,'#0a0c10',{rr:5}],['r',S[0],S[1],S[2],S[3],'#06140e',{rr:4}],
  ...rep(6,i=>['e',180+i*56,236,11,11,'#1c2028']),...rep(6,i=>['e',180+i*56,236,7,7,i%2?'#3a4152':'#4a5266']),
  ['r',30,56,90,134,'#1c2028',{rr:4}],['r',520,56,90,62,'#1c2028',{rr:4}],['r',530,66,70,14,'#ffb35a',{glow:1}],['r',530,90,40,10,'#0b151c'],['r',520,140,90,50,'#1c2028',{rr:4}]);
 for(let i=0;i<12;i++)DD.push(['r',38,66+i*10,74,3,'#0a0c10',.2]);for(let i=0;i<6;i++){const a=-2+i*.5;DD.push(['l',180+i*56,236,180+i*56+Math.cos(a)*6,236+Math.sin(a)*6,1,'#dfe4f3',1])}
 for(let i=1;i<8;i++)DD.push(['l',S[0]+i*S[2]/8,S[1],S[0]+i*S[2]/8,S[1]+S[3],.4,'#12402a',.4]);for(let i=1;i<4;i++)DD.push(['l',S[0],S[1]+i*S[3]/4,S[0]+S[2],S[1]+i*S[3]/4,.4,'#12402a',.4]);
 DD.push(...rep(4,i=>['r',530,148+i*9,30+i%2*30,2,'#5cff9a',.9]),['r',S[0]-14,S[1]-14,S[2]+28,.8,'#7a7d86',1]);
 L.piezas([...P,...DT(DD)]);L.luz([[320,118,270,.8,VER],[565,73,70,.5,AMB]],.34,{ap:1});return{im:L.fin(),pant:S}};

/* ================= lo común a las dos películas ================= */
function comunesC(K){const{f,nec,suma,halo,nota,gira90}=K;
 /* el zumbido: una nota grave, a golpes muy seguidos */
 const zum=(v=.04,dur=2,fr=110)=>{for(let i=0;i<dur*16;i++)nota(fr+(i%2)*4,i/16,.08,v,'sawtooth')};
 /* un anillo de luz (el canto) */
 const onda=(x,y,r,a,ap=.42,c='125,255,154')=>{if(r<=0||a<=0)return;suma(()=>{for(const[w,al]of[[5,.16],[2,.4],[.67,.9]]){f.strokeStyle=`rgba(${c},${al*a})`;f.lineWidth=w;f.beginPath();f.ellipse(x,y,r,r*ap,0,0,6.283);f.stroke()}})};
 /* una onda de radio dibujada en una pantalla */
 const traza=(x0,x1,y,amp,fr,t,col,gr=1)=>suma(()=>{for(const[w,al]of[[gr*3,.25],[gr,.95]]){f.strokeStyle=`rgba(${col},${al})`;f.lineWidth=w;f.beginPath();for(let x=x0;x<=x1;x+=2){const u=(x-x0)/(x1-x0),Y=y+Math.sin(x*fr-t*9)*amp*Math.sin(u*3.14)*(.7+.3*Math.sin(x*fr*.31+t*3));x===x0?f.moveTo(x,Y):f.lineTo(x,Y)}f.stroke()}});
 /* el fragmento del Zumbido: una esquirla verde */
 const esq=(x,y,rot,k=1)=>{f.save();f.translate(x,y);f.rotate(rot);f.scale(k,k);for(const[c,p]of[['#0f0e16',[0,-7,3.4,0,0,7,-2.4,0]],['#3cc46a',[0,-6,2.4,0,0,6,-1.6,0]],['#dcffe4',[0,-6,.5,0,0,6,-1.6,0]]]){f.fillStyle=c;f.beginPath();f.moveTo(p[0],p[1]);for(let i=2;i<8;i+=2)f.lineTo(p[i],p[i+1]);f.fill()}f.restore()};
 /* naves de la Armada (morro abajo; g: giradas, morro a la izquierda) y lanzaderas civiles (morro arriba; g: a la derecha) */
 const fragA=(k,g)=>nec('fragA:'+k+g,()=>{const im=raster(Math.ceil(54*k),Math.ceil(51*k),SCN(FRAGATA_A(),k));return g?gira90(im):im});
 const inc=(k,g)=>nec('inc:'+k+g,()=>{const im=raster(Math.ceil(56*k),Math.ceil(56*k),SCN(INCINERADORA(0),k));return g?gira90(im):im});
 const lanz=(k,g)=>nec('lanz:'+k+g,()=>{const im=raster(Math.ceil(20*k),Math.ceil(24*k),SCN(LANZ(),k));return g?gira90(im):im});
 return{zum,onda,traza,esq,fragA,inc,lanz}}

/* ================= C1 · Apertura: la colmena despierta ================= */
function planosC1(K){const{f,A,nec,fg,luz,cono,suma,halo,estrellas,motas,paso,gema,golpe,nota}=K,{nave,tobera,ventanal,dotacion,tinta,letras,cielo,medio}=comunes(K,'colmena'),{zum,onda,fragA,inc,lanz}=comunesC(K),PL=[];
 const bg=()=>{CINE.cieloLugar('colmena');CINE.cieloLugar('colonias')};
 /* P01 · la carta zumba: la luz verde vibra tan deprisa que el cristal se desplaza solo por la consola. Un vaso tiembla al lado */
 PL[0]={n:'C1 P01 · La carta zumba',amb:'amb_puente',son:[[.4,'fx_cristal',.5]],dur:6.4,musica:0,ton:[[.2,()=>{for(let i=0;i<42;i++)nota(2500+h2(i,1)*900,i*.14+h2(i,2)*.05,.03,.035,'square')}],[.2,()=>zum(.03,3)],[3,()=>zum(.06,3.4)]],
  pre(){nec('puente',puente)},
  dib(t){const d=A.puente,fu=.5+t*.2,cx=236+t*7+Math.sin(t*70)*fu,cy=150+Math.sin(t*53)*.5,la=.5+.5*Math.sin(t*38),vx=430+Math.sin(t*61)*.6;f.fillStyle='#03050a';f.fillRect(0,0,FW,FH);
   f.save();f.globalAlpha=.3;f.drawImage(d.im,-40,-14);f.restore();f.fillStyle='#0a0e16';f.fillRect(0,238,FW,40);f.fillStyle='#1c2430';f.fillRect(0,238,FW,1.34);
   /* el rastro que deja al desplazarse */
   f.fillStyle='rgba(125,255,154,.12)';f.fillRect(236,238.6,cx-236,.67);
   suma(()=>{cono(cx,cy,-1.7,.03,150,'rgba(110,150,255,.08)');cono(cx,cy,-.42,.03,150,'rgba(170,245,255,.08)');
    const a=-2.5+Math.sin(t*38)*.02;cono(cx,cy,a,.1,330,`rgba(125,255,154,${.06+.06*la})`);cono(cx,cy,a,.04,330,`rgba(125,255,154,${.16+.2*la})`);cono(cx,cy,a,.012,330,`rgba(220,255,230,${.4+.4*la})`);halo(cx,cy,120+la*24,'rgba(125,255,154,.32)')});
   gema(f,cx,cy,50,-.67,{grietas:1,rojaOn:0,caras:CAR});
   /* el vaso: el agua hace ondas */
   f.fillStyle='rgba(150,190,210,.16)';f.fillRect(sn(vx-8),214,16,24);f.fillStyle='rgba(170,220,235,.34)';f.fillRect(sn(vx-7),224+Math.sin(t*44)*.6,14,13.4);f.fillStyle='#8aa4b4';f.fillRect(sn(vx-8),214,.67,24);f.fillRect(sn(vx+7.4),214,.67,24);f.fillRect(sn(vx-8),237.4,16,.67);
   f.fillStyle='#dfeef6';f.fillRect(sn(vx-5+Math.sin(t*31)*2),224+Math.sin(t*44)*.6,5,.34);
   luz(.5,[{x:cx,y:cy,r:210+la*20,col:'rgba(125,255,154,.5)',a:.36},{x:vx,y:226,r:60,f:.6}])}};

 /* P02 · la Reina cae: un recuerdo. Antes de quedar quieta, canta: del cuerpo sale una onda verde que sube al cielo */
 PL[1]={n:'C1 P02 · La Reina cae',amb:'amb_velo',dur:9.8,musica:0,voz:[['c1_narr1',2.4,'voz',{d:5}]],ton:[[1.3,()=>golpe(.3)],[3.2,()=>{nota(1568,0,4.6,.07,'sine');nota(1577,0,4.6,.05,'sine');nota(784,.4,3.8,.04,'sine')}]],
  pre(){nec('nidoH',nidoHielo);bg();nec('reinaC',()=>[0,1].map(n=>tinte(CINE.curte(raster(Math.ceil(80*2.6),Math.ceil(62*2.6),SCN(SOB(T(REINA2(n),0,3),.55),2.6)),{tipo:'piel',pw:16,ph:12,s:2}),'#6a7078',.28)))},
  dib(t){const d=A.nidoH,sub=ease((t-5.4)/4.2)*150,cae=ease(t/1.5),alza=ease((t-2.6)/.6)*(1-ease((t-6)/1.2)),R2=A.reinaC[t<1.4?paso(t,8):t>3&&t<6?paso(t,3):0],cx=320,cy=d.suelo+sub,can=cl((t-3.2)/.4)*(1-ease((t-6.6)/1.2));
   cielo(20,40);estrellas(t,.2);f.drawImage(d.im,0,sn(sub));
   f.fillStyle='rgba(4,3,9,.42)';f.beginPath();f.ellipse(cx,cy+2,96,9,0,0,6.283);f.fill();
   f.save();f.translate(cx,cy);f.rotate(cae*.2-alza*.26);f.drawImage(R2,sn(-R2.width/2),sn(-R2.height+18+cae*22-alza*8));f.restore();
   /* el canto: una luz verde en las mandíbulas y ondas que suben */
   if(can>0)suma(()=>halo(cx+4,cy-70,40+Math.sin(t*20)*4,`rgba(125,255,154,${.7*can})`));
   for(let i=0;i<4;i++){const e=t-3.2-i*1.3;if(e>0&&e<5)onda(cx,cy-70-e*46+sub*.2,20+e*84,(1-e/5)*.95,.36)}
   tinta('rgb(176,186,196)',.34);luz(.42,[{x:cx,y:cy-60,r:270,f:.9},{x:cx,y:cy-70,r:200,col:'rgba(125,255,154,.5)',a:.4*can,f:0}])}};

 /* P03 · la colmena abre los ojos: tres planos cortos, cada uno más lejos que el anterior */
 PL[2]={n:'C1 P03 · La colmena abre los ojos',amb:null,son:[[7.4,'fx_latido',.7]],dur:10,musica:1,voz:[['c1_narr2',3.6,'voz',{d:4.6}]],ton:[[.2,()=>zum(.03,3)],[3.2,()=>{zum(.04,3.2);zum(.03,3.2,165)}],[6.4,()=>{zum(.05,3.4);zum(.04,3.4,165);zum(.04,3.4,82)}],[4.6,()=>nota(300,0,.5,.1,'sawtooth')]],
  pre(){nec('hueco',hueco);nec('capullos',capullos);nec('luna',luna);bg()},
  dib(t){const barre=(u,dur=1.5)=>{const X=-80+u/dur*(FW+160);if(u>0&&u<dur)suma(()=>{const g=f.createLinearGradient(X-90,0,X+20,0);g.addColorStop(0,'rgba(125,255,154,0)');g.addColorStop(.8,'rgba(125,255,154,.3)');g.addColorStop(1,'rgba(220,255,230,.7)');f.fillStyle=g;f.fillRect(X-90,0,110,FH)});return X};
   if(t<3.2){/* 1 · un asteroide hueco. La onda lo atraviesa: un ojo, diez, miles */
    const d=A.hueco,n=t<1.1?0:t<1.7?1:t<2.2?10:Math.round(10+ease((t-2.2)/.8)*140);cielo(120,0);estrellas(t,.2);f.drawImage(d.im,0,0);const X=barre(t-.2);
    suma(()=>{for(let i=0;i<n;i++){const[x,y,p]=d.ojos[i],b=Math.sin(t*2+p*9)>-.9?1:0;if(!b)continue;f.fillStyle='#ffe94a';f.fillRect(sn(x-1.5),sn(y),.67,.67);f.fillRect(sn(x+1),sn(y),.67,.67);if(i<11)halo(x,y,7,'rgba(255,233,74,.5)')}});
    luz(.5,[{x:325,y:146,r:230,f:.8},{x:X,y:140,r:160,f:.8}])}
   else if(t<6.4){/* 2 · una pared de capullos. Uno se rasga desde dentro */
    const d=A.capullos,u=t-3.2,[x,y]=d.uno,ra=ease((u-1.3)/.5),ga=ease((u-1.9)/.5);f.drawImage(d.im,0,0);const X=barre(u,1.2);
    if(ra>0){suma(()=>halo(x,y,46*ra,`rgba(125,255,154,${.6*ra})`));f.fillStyle='#0a0610';f.beginPath();f.moveTo(x-1,y-24*ra);f.lineTo(x+4*ra,y-8);f.lineTo(x+1,y+2);f.lineTo(x+5*ra,y+22*ra);f.lineTo(x-4*ra,y+8);f.lineTo(x-1,y-4);f.lineTo(x-5*ra,y-12*ra);f.fill();
     suma(()=>{f.fillStyle=`rgba(125,255,154,${.8*ra})`;f.fillRect(x-.5,y-14*ra,1,28*ra)})}
    if(ga>0){f.strokeStyle='#2a1650';f.lineWidth=1.6;for(const[s,o]of[[-1,-6],[1,4]]){f.beginPath();f.moveTo(x,y+o);f.lineTo(x+s*10*ga,y+o-6*ga);f.lineTo(x+s*16*ga,y+o+2*ga);f.stroke()}suma(()=>{f.fillStyle='#ffe94a';f.fillRect(x-2,y-2,.67,.67);f.fillRect(x+1,y-2,.67,.67)})}
    luz(.46,[{x:330,y:150,r:330,f:.9},{x:X,y:140,r:170,f:.6}])}
   else{/* 3 · muy lejos, algo del tamaño de una luna se abre un poco */
    const d=A.luna,u=t-6.4,[x,y]=d.c,ab=ease((u-1.2)/2);cielo(260,0);estrellas(t,.1);f.drawImage(d.im,0,0);onda(-60,140,u*230,(1-u/2)*.8,1.1);
    if(ab>0)suma(()=>{halo(x,y,110*ab,`rgba(125,255,154,${.45*ab})`);for(const[w,al]of[[7*ab,.2],[3*ab,.5],[1+ab,.95]]){f.fillStyle=`rgba(${al>.9?'225,255,235':'125,255,154'},${al})`;f.beginPath();f.ellipse(x,y,w,78*ab,0,0,6.283);f.fill()}});
    luz(.5,[{x,y,r:230,f:.85},{x,y,r:170*ab,col:'rgba(125,255,154,.5)',a:.4*ab,f:0}])}}};

 /* P04 · la colonia: la vida de una tarde cualquiera, la operadora de radio, la nube… y la misma sala, vacía */
 const fuera=(V,t,nb,enf)=>{const[x,y,w,h]=V;f.save();f.beginPath();f.rect(x,y,w,h);f.clip();const g=f.createLinearGradient(0,y,0,y+h);g.addColorStop(0,enf?'#3a2438':'#8a522c');g.addColorStop(1,enf?'#8a6a3a':'#eca858');f.fillStyle=g;f.fillRect(x,y,w,h);
  f.fillStyle=enf?'#241a2a':'#5a3c28';for(const[dx,r]of[[40,15],[100,9],[176,12]]){f.beginPath();f.arc(x+dx,y+h-15,r,Math.PI,0);f.fill()}f.fillStyle=enf?'#1c1420':'#4a3020';f.fillRect(x,y+h-16,w,16);
  if(nb>0){for(let i=0;i<30;i++){const bx=x+w+50-nb*w*(.35+h2(i,1)*.9)+h2(i,2)*40+Math.sin(t*2+i)*2,by=y+h2(i,3)*(h-20),r=14+h2(i,4)*44*nb,g2=f.createRadialGradient(bx,by,0,bx,by,r);g2.addColorStop(0,'rgba(34,16,52,.95)');g2.addColorStop(.6,'rgba(40,20,60,.7)');g2.addColorStop(1,'rgba(40,20,60,0)');f.fillStyle=g2;f.fillRect(bx-r,by-r,r*2,r*2)}
   f.fillStyle='#1a0c28';for(let i=0;i<150;i++){const bx=x+w+10-nb*w*h2(i,5)*1.15+Math.sin(t*5+i)*4,by=y+h2(i,6)*(h-16)+Math.cos(t*4+i*2)*3;if(bx<x+w)f.fillRect(sn(bx),sn(by),1.34,.67)}}
  f.restore()};
 PL[3]={n:'C1 P04 · La colonia',amb:null,dur:12.8,musica:1,mudo:[8.4,13],voz:[['c1_narr3',8.8,'voz',{d:3.5}]],son:[[3.6,'fx_radio',.5],[4.8,'fx_enjambre',.7],[8.4,'ruidoTV'],[9.5,'ruidoTV'],[10.5,'ruidoTV'],[11.6,'ruidoTV']],ton:[[.3,()=>{for(const[n,a]of[[392,0],[494,.5],[587,1],[494,1.6],[440,2.2]])nota(n,a,.5,.05,'triangle')}],[6.6,()=>zum(.05,1.8,82)]],
  pre(){nec('colonia',colonia);nec('sala0',()=>salaRadio(0));nec('sala1',()=>salaRadio(1));nec('oper',()=>figura(SOB(PER_OPERADORA(0)),FIG2[0],FIG2[1],2.6,FIG2[2]))},
  dib(t){if(t<3.6){/* 1 · la colonia al atardecer: los niños juegan */
    const d=A.colonia;f.drawImage(d.im,0,0);for(let i=0;i<5;i++){const x=470+i*24+Math.sin(t*1.6+i*2)*16,y=206+(i%3)*12+Math.abs(Math.sin(t*5+i))*-3;f.fillStyle='rgba(20,10,10,.4)';f.fillRect(sn(x-9),sn(206+(i%3)*12+4),9,.67);f.fillStyle='#2a1c1c';f.fillRect(sn(x),sn(y),1.34,4);f.fillStyle=['#c84a3a','#3a7a8a','#c8a040'][i%3];f.fillRect(sn(x-.34),sn(y+1.34),2,1.67)}
    motas(t,'255,220,160',60,.5);luz(.16,[{x:470,y:142,r:420,col:'rgba(255,170,80,.4)',a:.3}])}
   else if(t<8.4){/* 2 · la sala de radio. Por la ventana, detrás de ella, el horizonte se oscurece */
    const d=A.sala0,u=t-3.6,nb=ease((u-1.1)/3.2),gira=u>3.7,O=A.oper,[mx,my]=d.micro;fuera(d.vent,t,nb,0);f.drawImage(d.im,0,0);
    pisa(f,O,gira?318:312,d.suelo,{fl:!gira});
    if(u<3.3)suma(()=>{for(let i=0;i<3;i++){const e=(t*1.3+i/3)%1;f.strokeStyle=`rgba(255,220,160,${.5*(1-e)})`;f.lineWidth=.67;f.beginPath();f.arc(mx,my,4+e*14,2.2,4.1);f.stroke()}});
    tinta('rgb(200,170,210)',nb*.26);luz(.1+nb*.2,[{x:220,y:60,r:260,f:.9},{x:456,y:104,r:200,f:.7*(1-nb*.5)}])}
   else{/* 3 · la misma sala, con el mismo encuadre: vacía, cubierta de membrana. El micrófono cuelga */
    const d=A.sala1,pe=Math.sin(t*1.4)*.12,[ax,ay]=d.alt,hx=296+Math.sin(pe)*34,hy=198+Math.cos(pe)*34;fuera(d.vent,t,.55,1);f.drawImage(d.im,0,0);
    f.strokeStyle='#1a1c22';f.lineWidth=1;f.beginPath();f.moveTo(296,198);f.lineTo(hx,hy);f.stroke();f.fillStyle='#0f0e16';f.beginPath();f.ellipse(hx,hy+4,4.4,5.6,0,0,6.283);f.fill();f.fillStyle='#4a4f58';f.beginPath();f.ellipse(hx,hy+4,3.4,4.6,0,0,6.283);f.fill();
    /* la estática del altavoz */
    suma(()=>{for(let i=0;i<14;i++){const a=h2(i,(t*24)|0)*6.283,r=h2(i+9,(t*24)|0)*12;f.fillStyle='rgba(220,235,230,.5)';f.fillRect(sn(ax+Math.cos(a)*r),sn(ay+Math.sin(a)*r),.67,.67)}});
    motas(t,'200,160,230',50,.5);luz(.26,[{x:456,y:104,r:220,f:.7},{x:150,y:170,r:120,col:'rgba(125,255,154,.4)',a:.3+.1*Math.sin(t*5),f:.5}])}}};

 /* P05 · la cuarentena: el cordón de la Armada, la incineradora y una nave civil a la que obligan a volver */
 PL[4]={n:'C1 P05 · La cuarentena',amb:'amb_espacio',dur:10.6,musica:2,voz:[['c1_narr4',1.6,'voz',{d:3.2}]],son:[[2.6,'fx_paso_nave',.5],[5.4,'canon'],[5.95,'canon']],ton:[[.3,()=>{for(let i=0;i<11;i++){nota(98,i*.9,.3,.12,'triangle');nota(147,i*.9+.45,.2,.07,'triangle')}}]],
  pre(){nec('planA',()=>planeta());bg();fragA(1.5,0);inc(1.9,0);lanz(1.3,0)},
  dib(t){const d=A.planA,cam=40+ease(t/10.6)*210,Fr=fragA(1.5,0),In=inc(1.9,0),Lz=lanz(1.3,0),ix=250+t*17-cam,iy=64;cielo(60+cam*.2,40,'colonias');estrellas(t,.3);f.drawImage(d.im,sn(-cam),0);
   /* la nave civil sube desde el planeta; dos cañonazos de aviso; da media vuelta */
   const sub=ease((t-2.6)/3),baj=ease((t-6.6)/3.2),cxv=602-cam,cyv=250-sub*86+baj*96,vu=t>6.4;f.save();f.translate(sn(cxv),sn(cyv));if(vu)f.scale(1,-1);suma(()=>halo(0,Lz.height/2+3,9,'rgba(255,170,80,.7)'));f.drawImage(Lz,sn(-Lz.width/2),sn(-Lz.height/2));f.restore();
   for(let i=0;i<9;i++){const X=30+i*104-cam,Y=40+Math.sin(t*.8+i)*1.2;f.drawImage(Fr,sn(X-Fr.width/2),sn(Y));suma(()=>{for(const dx of[-9,0,9])halo(X+dx,Y+2,5,'rgba(110,190,255,.7)')})}
   suma(()=>{for(const dx of[-19,19])halo(ix+dx,iy+In.height-4,16+Math.sin(t*23+dx)*3,'rgba(255,150,60,.7)')});f.drawImage(In,sn(ix-In.width/2),sn(iy));
   for(const[ts,wx]of[[5.4,550],[5.95,654]]){const e=t-ts;if(e>0&&e<.22)suma(()=>{const X0=wx-cam,Y0=116,X1=cxv+(wx<600?-14:14),Y1=cyv-26;f.strokeStyle=`rgba(255,230,150,${1-e*4})`;f.lineWidth=1.4;f.beginPath();f.moveTo(X0,Y0);f.lineTo(X1,Y1);f.stroke();halo(X0,Y0,24,'rgba(255,220,150,.9)');halo(X1,Y1,16,'rgba(255,240,200,.9)')})}
   tinta('rgb(226,222,206)',.3);luz(.3,[{x:320,y:120,r:470,f:.9}])}};

 /* P06 · el puente: el capitán sujeta la carta para que se esté quieta. La luz verde se le cuela entre los dedos y señala el ventanal */
 PL[5]={n:'C1 P06 · El puente',amb:'amb_puente',son:[[2.4,'fx_fragmento',.6]],dur:10,musica:1,voz:[['c1_narr5',.8,'voz',{d:3}],['c1_cap',4.4,'cap',{d:5.2}]],ton:[[.2,()=>zum(.05,2.6)],[3,()=>zum(.02,6)]],
  pre(){const d=nec('puente',puente);for(const n of['cap','triA','triB'])fg(n,d.k);medio()},
  /* general mientras la carta zumba y se aquieta; plano medio del capitán cuando habla */
  dib(t){const med=t>4.1,d=med?medio():A.puente,e=d.e,qui=ease((t-2.4)/.6),la=.5+.5*Math.sin(t*(30-qui*24)),[vx,vy,vw,vh]=d.vent,px=vx+vw*.72,py=vy+vh*.42;
   ventanal(d,(x,y,w,h)=>{estrellas(t,.5,x,y,w,h,150);suma(()=>halo(px,py,(20+la*6)*e,`rgba(125,255,154,${.5*qui})`))});
   f.drawImage(d.im,0,0);dotacion(d,{sentado:0});
   const gx=d.cap[0]+(24+(1-qui)*Math.sin(t*60)*1.4)*e,gy=d.cap[1]+(-50+(1-qui)*Math.sin(t*47)*.8)*e,a=Math.atan2(py-gy,px-gx),lg=Math.hypot(px-gx,py-gy)*qui;
   suma(()=>{halo(gx,gy,(30+la*8)*e,'rgba(125,255,154,.6)');cono(gx,gy,a,.05,lg,'rgba(125,255,154,.14)');cono(gx,gy,a,.014,lg,'rgba(210,255,225,.4)')});gema(f,gx,gy,6*e,t*.6,{grietas:1,rojaOn:0,caras:CAR});
   tinta('rgb(186,246,200)',.34);luz(.44,[{x:d.cap[0],y:d.cap[1]-102*e,r:340*e,f:.8},{x:gx,y:gy,r:(120+la*14)*e,col:'rgba(125,255,154,.5)',a:.4}])}};

 /* P07 · la marea y el título */
 PL[6]={n:'C1 P07 · La marea',amb:'amb_espacio',son:[[.1,'fx_subida'],[.3,'fx_enjambre',.6],[1.6,'fx_golpe_titulo']],dur:8.8,musica:3,ton:[[.3,()=>zum(.05,4)],[4,()=>{zum(.07,4);zum(.05,4,165)}],[3,()=>golpe(.35)]],
  pre(){nec('marea',marea);bg();nave(90)},
  dib(t){const d=A.marea,nv=nave(90),X=70+ease(t/8.8)*170,Y=176+Math.sin(t)*2,mx=FW-70-ease(t/8.4)*330;cielo(60+t*10,50,'colonias');estrellas(t,5);
   for(const[x,y,r]of[[470,84,9],[546,152,6],[424,196,5],[596,58,4],[512,232,7],[372,60,4]]){const xx=x-t*3;f.fillStyle='#5a3a22';f.beginPath();f.arc(xx,y,r,0,6.283);f.fill();f.fillStyle='#c8843a';f.beginPath();f.arc(xx-r*.22,y-r*.22,r*.74,0,6.283);f.fill()}
   f.drawImage(d.im,sn(mx),0);
   suma(()=>{for(let i=0;i<60;i++){const x=mx+150+h2(i,1)*400,y=h2(i,2)*FH;if(x<FW&&Math.sin(t*1.6+i*3)>-.4){f.fillStyle='rgba(255,233,74,.8)';f.fillRect(sn(x),sn(y),.67,.67);f.fillRect(sn(x+2.4),sn(y),.67,.67)}}});
   tobera(X+2,Y+nv.height/2,nv.height*.5,t,1.3);f.drawImage(nv,sn(X),sn(Y));luz(.3,[{x:300,y:140,r:460,f:.9}]);
   letras('EL CANTO DEL ENJAMBRE',FW/2,112,40,t,1.6,'#e4ffd8',.07);const a=ease((t-3.9)/.8);f.globalAlpha=a;f.textAlign='center';f.fillStyle='#3a7a4a';f.fillRect(FW/2-110,122,220,.34);f.font='8px Silkscreen';f.fillStyle='#0f0e16';f.fillText('SECTOR I · LAS COLONIAS CAÍDAS',FW/2+.67,136.67);f.fillStyle='#a8f0b4';f.fillText('SECTOR I · LAS COLONIAS CAÍDAS',FW/2,136);f.globalAlpha=1}};
 return PL}

/* ================= C2 · Final: hay otra que canta ================= */
function planosC2(K){const{f,A,nec,fg,luz,cono,suma,halo,estrellas,motas,paso,gema,motivo,golpe,nota,sacudir,fem,opc}=K,{nave,tobera,ventanal,dotacion,tinta,cielo}=comunes(K,'colonias'),{zum,onda,traza,esq,fragA,inc,lanz}=comunesC(K),PL=[];
 const bg=()=>{CINE.cieloLugar('colonias');CINE.cieloLugar('colmena')},fr=(typeof LEG!=='undefined'&&LEG.fragmentos)||[],o=opc||{},eco=o.eco??fr.includes('eco'),ref=o.reflejo??fr.includes('reflejo'),kc=o.colonos??colonos();
 const late=(d,t,fu=1)=>{const p=Math.pow(Math.max(0,Math.sin(t*3.4)),3);suma(()=>halo(d.cor[0],d.cor[1],80+p*36,`rgba(125,255,154,${(.16+.3*p)*fu})`));return p};
 /* P01 · el corazón se rompe: el fragmento cae y el capitán lo coge al vuelo. El guante humea */
 PL[0]={n:'C2 P01 · El corazón se rompe',amb:null,dur:6.8,musica:1,mudo:[1,9],voz:[['c2_narr1',1.8,'voz',{d:4.4}]],son:[[0,'fx_latido',.8],[1.4,'fx_fragmento',.6],[.95,'tajo']],ton:[[0,()=>{nota(50,0,.4,.2,'sine');nota(50,.46,.4,.2,'sine')}],[2.9,()=>zum(.04,1.2,220)]],
  pre(){nec('camara',camara);fg('cap',1.7)},
  dib(t){const d=A.camara,C=fg('cap',1.7),[hx,hy,hr]=d.cor,ra=ease((t-.95)/.5),ca=cl((t-1.4)/1.5),mxm=hx-68,mym=d.suelo-27,cog=ca>=1,X=cog?mxm:lerp(hx,mxm,ca),Y=cog?mym:lerp(hy+12,mym,ca*ca);
   f.drawImage(d.im,0,0);if(t<.95)late(d,t);
   if(ra>0){f.fillStyle='#0a0610';f.beginPath();f.moveTo(hx-2,hy-hr*.8*ra);f.lineTo(hx+8*ra,hy-hr*.24);f.lineTo(hx+2,hy+hr*.1);f.lineTo(hx+10*ra,hy+hr*.9*ra);f.lineTo(hx-7*ra,hy+hr*.34);f.lineTo(hx-3,hy-hr*.1);f.lineTo(hx-9*ra,hy-hr*.44);f.fill();
    suma(()=>halo(hx,hy,70*ra*(1-cl((t-1.6)/2.4)),'rgba(125,255,154,.6)'));if(t<1.6)for(let i=0;i<12;i++){const e=t-.95;f.fillStyle='#7a3a5a';f.fillRect(sn(hx+Math.cos(i*1.9)*e*70),sn(hy+Math.sin(i*1.9)*e*40+e*e*120),1.34,2)}}
   pisa(f,C[0],hx-84,d.suelo);
   if(t>1.4){suma(()=>halo(X,Y,(cog?16:22)+Math.sin(t*30)*3,'rgba(125,255,154,.8)'));esq(X,Y,cog?.5:t*6,1.1)}
   if(cog)for(let i=0;i<9;i++){const e=((t-2.9)*.6+i/9)%1;f.fillStyle=`rgba(210,220,210,${.34*(1-e)})`;f.fillRect(sn(X+Math.sin(i*2+e*5)*4),sn(Y-4-e*30),1.34,1.34)}
   motas(t,'150,255,180',50,.5);luz(.46,[{x:hx,y:hy,r:230,f:.9},{x:X,y:Y,r:90,col:'rgba(125,255,154,.5)',a:t>1.4?.4:0,f:t>1.4?.8:0}])}};

 /* P02 · se funden: los dos cristales tiran el uno del otro, se tocan y una grieta se cierra */
 PL[1]={n:'C2 P02 · Se funden',amb:null,son:[[3.2,'fx_llave']],dur:7.6,musica:2,voz:[['c2_narr2',1.2,'voz',{d:4}]],ton:[[.3,()=>zum(.04,2.8,220)],[3.3,()=>{motivo(.1);nota(659,0,2.4,.06,'sine');nota(988,.2,2.2,.05,'sine')}]],
  pre(){nec('camara',camara)},
  dib(t){const d=A.camara,k=ease(t/3.2),hecho=t>3.2,fl=ease((t-3.2)/.25)*(1-ease((t-3.5)/1.8)),cx=350,cy=134,ex=lerp(130,cx-34,k*k),ey=cy+14+Math.sin(t*3)*4*(1-k),la=.5+.5*Math.sin(t*(hecho?2:26)),gx=cx-(hecho?0:k*k*8+Math.sin(t*40)*k);
   f.fillStyle='#04030a';f.fillRect(0,0,FW,FH);f.save();f.globalAlpha=.34;f.drawImage(d.im,0,0);f.restore();
   suma(()=>halo(cx,cy,130+la*16,`rgba(125,255,154,${hecho?.42:.14+.1*k})`));
   gema(f,gx,cy,50,-.72+t*.02,{grietas:hecho?lerp(1,.6,ease((t-3.2)/1.6)):1,rojaOn:0,caras:hecho?CAR:{...CAR,2:'a'}});
   if(!hecho){suma(()=>{halo(ex,ey,28,'rgba(160,255,190,.8)');for(let i=0;i<5;i++){f.strokeStyle=`rgba(160,255,190,${.34*k})`;f.lineWidth=.67;f.beginPath();f.moveTo(ex,ey);f.quadraticCurveTo(lerp(ex,gx,.5),ey+Math.sin(t*9+i*1.3)*16,gx-30,cy+(i-2)*9);f.stroke()}});esq(ex,ey,t*2.4,2.4)}
   if(fl>0){f.fillStyle=`rgba(215,255,228,${fl*.92})`;f.fillRect(0,0,FW,FH)}
   luz(.5,[{x:cx,y:cy,r:220+la*20+(hecho?90:0),col:'rgba(125,255,154,.5)',a:.4},{x:ex,y:ey,r:hecho?0:80,f:.8}])}};

 /* P03 · la jaula: el destello recorre las paredes, la membrana se seca y cae a tiras. Debajo hay obsidiana y oro */
 PL[2]={n:'C2 P03 · La jaula',amb:null,son:[[7,'fx_subida',.6]],dur:13.4,musica:0,mudo:[0,14],voz:[['c2_narr3a',.8,'voz',{d:4.6}],['c2_narr3b',6,'voz',{d:6.8}]],ton:[[.4,()=>{for(let i=0;i<30;i++)nota(170+h2(i,3)*420,i*.3+h2(i,4)*.2,.05,.05,'sawtooth')}],[8.6,()=>golpe(.25)]],
  pre(){nec('camara',camara);nec('jaula',jaula);fg('cap',1.3)},
  dib(t){const d=A.jaula,m=A.camara,C=fg('cap',1.3),px=320,py=140,r=ease(t/8.6)*470,N=44,pt=i=>{const a=i/N*6.283,rr=r*(.84+.3*h2(i%N,7));return[px+Math.cos(a)*rr,py+Math.sin(a)*rr*.72]};
   f.drawImage(d.im,0,0);
   /* los glifos se encienden al paso de la luz */
   suma(()=>{for(const[x,y]of d.gl){const dd=Math.hypot(x-px,(y-py)*1.4);if(dd<r*.9){const a=cl((r*.9-dd)/70)*(.6+.4*Math.sin(t*2+x));halo(x,y,13,`rgba(255,210,120,${.55*a})`);f.fillStyle=`rgba(255,236,170,${a})`;f.fillRect(x-1,y-1,2,2)}}});
   /* la membrana que queda: todo menos lo que la luz ya ha recorrido */
   f.save();f.beginPath();f.rect(0,0,FW,FH);for(let i=N;i>=0;i--){const[X,Y]=pt(i);i===N?f.moveTo(X,Y):f.lineTo(X,Y)}f.closePath();f.clip('evenodd');f.drawImage(m.im,0,0);f.restore();
   if(r<460){f.strokeStyle='#1a0e22';f.lineWidth=2;f.beginPath();for(let i=0;i<=N;i++){const[X,Y]=pt(i);i?f.lineTo(X,Y):f.moveTo(X,Y)}f.stroke();suma(()=>{f.strokeStyle=`rgba(190,255,210,${.7*(1-r/470)})`;f.lineWidth=1;f.beginPath();for(let i=0;i<=N;i++){const[X,Y]=pt(i);i?f.lineTo(X,Y):f.moveTo(X,Y)}f.stroke()})}
   /* tiras de membrana que se desprenden */
   for(let i=0;i<70;i++){const a=h2(i,21)*6.283,ri=h2(i,22)*440,e=(r-ri)/64;if(e>0&&e<1.7){const x=px+Math.cos(a)*ri,y=py+Math.sin(a)*ri*.72+e*e*70;f.globalAlpha=1-e/1.7;f.fillStyle=i%2?'#5a2a5a':'#3a2450';f.fillRect(sn(x+Math.sin(e*6+i)*3),sn(y),1.67,5+h2(i,23)*6);f.globalAlpha=1}}
   /* el capitán gira sobre sí mismo, mirándola */
   pisa(f,C[0],px,d.suelo,{fl:Math.floor(t/1.7)%2});
   const ab=ease(t/9);luz(.6-ab*.2,[{x:px,y:py+30,r:110+ab*420,f:.92},{x:px,y:py,r:200+r*.5,col:`rgba(${t<5?'125,255,154':'255,210,120'},.4)`,a:.3,f:0}])}};

 /* P04 · dos luces: la cara del Eco late al mismo ritmo que la del Zumbido. Solo si ya llevas el fragmento del Eco */
 if(eco)PL[3]={n:'C2 P04 · Dos luces',amb:null,son:[[.4,'fx_fragmento',.6]],dur:5.8,musica:1,voz:[[ref?'c2_narr4b':'c2_narr4',.6,'voz',{d:4.8}]],ton:[[.4,()=>{motivo(.06);nota(98,0,2.6,.08,'sine')}],[3,()=>motivo(.05)]],
  pre(){nec('camara',camara)},
  dib(t){const cx=320,cy=134,p=Math.pow(.5+.5*Math.sin(t*4.2),2);f.fillStyle='#04030a';f.fillRect(0,0,FW,FH);f.save();f.globalAlpha=.14;f.drawImage(A.camara.im,0,0);f.restore();
   suma(()=>{halo(cx+34,cy,90+p*30,`rgba(125,255,154,${.26+.2*p})`);halo(cx-34,cy,90+p*30,`rgba(150,235,255,${.26+.2*p})`);if(ref)halo(cx,cy-40,90+p*30,`rgba(110,150,255,${.26+.2*p})`);
    cono(cx,cy,-.42,.03,220,`rgba(125,255,154,${.1+.2*p})`);cono(cx,cy,-2.72,.03,220,`rgba(170,245,255,${.1+.2*p})`);if(ref)cono(cx,cy,-1.57,.03,200,`rgba(110,150,255,${.1+.2*p})`)});
   /* girada para que se vean a la vez la cara verde (derecha) y la del Eco (izquierda); las demás, apagadas */
   gema(f,cx,cy,50,-2.02+Math.sin(t*.8)*.08,{grietas:ref?.3:.6,rojaOn:0,caras:{0:'a',1:'n',2:'v',3:'a',4:ref?'b':'a',5:'f',6:'n'}});
   luz(.5,[{x:cx,y:cy,r:230+p*30,col:'rgba(150,245,210,.5)',a:.3+.1*p}])}};

 /* P05 · la colmena se cierra: pierde el color, los pétalos se cierran sobre el ojo y el enjambre queda a la deriva, como polvo.
    El cuerpo es el dibujo del juego sin pétalos; los pétalos se pintan aquí para poder cerrarlos */
 /* trama de sombra a puntos reales (celdas de 2×2), para rellenar formas que se mueven */
 const trama=()=>nec('tramaSombra',()=>{const c=document.createElement('canvas');c.width=c.height=4;const g=c.getContext('2d');g.fillStyle='rgba(12,8,24,.5)';g.fillRect(0,0,2,2);g.fillRect(2,2,2,2);const p=f.createPattern(c,'repeat');p.setTransform(new DOMMatrix().scale(1/3));return p});
 const KC=3.3,cm=()=>nec('cmadre',()=>CINE.curte(raster(Math.ceil(110*KC),Math.ceil(84*KC),SCN(COLMENAMADRE2(-15),KC)),{tipo:'piel',pw:8*KC,ph:6*KC,s:5})),cmG=()=>nec('cmadreG',()=>tinte(cm(),'#3a3842',.74)),mez=(a,b,k)=>`rgb(${a.map((v,i)=>Math.round(lerp(v,b[i],k))).join(',')})`;
 PL[4]={n:'C2 P05 · La colmena se cierra',amb:null,son:[[.6,'fx_paso_nave',.6],[3,'fx_gema_apaga',.8]],dur:9.8,musica:0,mudo:[5,10],ton:[[0,()=>zum(.06,4.6)],[0,()=>zum(.04,4.2,165)]],
  pre(){bg();cm();cmG();nave(28)},
  dib(t){const im=cm(),nv=nave(28),cx=300,cy=138,gr=ease((t-1.6)/5),qd=ease((t-3)/3.4),ta=Math.min(t,3)+(1-(1-cl((t-3)/3.4))**2)*1.7,X0=cx-52*KC-1,Y0=cy-42*KC-1,k=ease((t-.6)/3.4),ci=ease((t-1.2)/5.4),Rt=lerp(47,-3,ci)*KC;
   cielo(40,0,'colmena');estrellas(t,.2);
   /* millones de bichos alrededor: dejan de moverse */
   for(let i=0;i<300;i++){const a=h2(i,31)*6.283+ta*(.3+h2(i,32)*.5)*(i%2?1:-1),rr=170+h2(i,33)*200,x=cx+Math.cos(a)*rr*1.2+Math.sin(ta*3+i)*5,y=cy+Math.sin(a)*rr*.6+Math.cos(ta*4+i*2)*4;f.fillStyle=mez(i%3?[142,91,224]:[192,160,255],[88,86,98],qd);f.fillRect(sn(x),sn(y),h2(i,34)>.7?1.67:1,1)}
   f.drawImage(im,sn(X0),sn(Y0));if(gr>0){f.globalAlpha=gr;f.drawImage(cmG(),sn(X0),sn(Y0));f.globalAlpha=1}
   /* el ojo se apaga */
   const oj=ease((t-3)/2.6);suma(()=>halo(cx,cy,80,`rgba(255,233,74,${.3*(1-oj)})`));if(oj>0){f.fillStyle=`rgba(22,16,30,${oj})`;f.beginPath();f.ellipse(cx,cy,15*KC,13*KC,0,0,6.283);f.fill()}
   /* tu nave sale por entre dos pétalos en el último momento */
   if(t>.6){const X=cx+14+k*300,Y=cy+12+k*84;tobera(X+1,Y+nv.height/2,nv.height*.5,t,.6);f.drawImage(nv,sn(X),sn(Y))}
   /* los ocho pétalos acorazados, de la punta abierta a cerrados sobre el ojo */
   for(const par of[1,0])for(let i=0;i<8;i++){if(i%2!==par)continue;const a=i*Math.PI/4,b0=16*KC,P2=[cx+Math.cos(a-.4)*b0,cy+Math.sin(a-.4)*b0*.875,cx+Math.cos(a)*Rt,cy+Math.sin(a)*Rt*.83,cx+Math.cos(a+.4)*b0,cy+Math.sin(a+.4)*b0*.875];
    f.fillStyle=mez(par?[106,64,176]:[74,42,128],par?[70,68,80]:[50,48,58],gr);f.strokeStyle='#0f0e16';f.lineWidth=1.34;f.beginPath();f.moveTo(P2[0],P2[1]);f.lineTo(P2[2],P2[3]);f.lineTo(P2[4],P2[5]);f.closePath();f.fill();f.stroke();
    /* la coraza de cada pétalo: media hoja en sombra tramada, nervio central y anillos de quitina de la base a la punta */
    f.save();f.beginPath();f.moveTo(P2[0],P2[1]);f.lineTo(P2[2],P2[3]);f.lineTo(P2[4],P2[5]);f.closePath();f.clip();
    const bx=(P2[0]+P2[4])/2,by=(P2[1]+P2[5])/2,so=Math.cos(a)-Math.sin(a)>0?4:0;/* la mitad que da la espalda a la luz (arriba a la izquierda) */
    f.fillStyle=trama();f.beginPath();f.moveTo(bx,by);f.lineTo(P2[2],P2[3]);f.lineTo(P2[so],P2[so+1]);f.closePath();f.fill();
    for(const u of[.2,.38,.55,.7,.83]){const x1=lerp(P2[0],P2[2],u),y1=lerp(P2[1],P2[3],u),x2=lerp(P2[4],P2[2],u),y2=lerp(P2[5],P2[3],u),mx=lerp(bx,P2[2],u+.07),my=lerp(by,P2[3],u+.07);
     f.strokeStyle='rgba(15,10,26,.7)';f.lineWidth=.67;f.beginPath();f.moveTo(x1,y1);f.lineTo(mx,my);f.lineTo(x2,y2);f.stroke();
     f.strokeStyle=mez([170,130,240],[130,128,140],gr);f.globalAlpha=.5;f.lineWidth=.34;f.beginPath();f.moveTo(x1,y1+.67);f.lineTo(mx,my+.67);f.lineTo(x2,y2+.67);f.stroke();f.globalAlpha=1}
    f.restore();
    f.strokeStyle=mez([192,160,255],[120,118,130],gr);f.lineWidth=.67;f.beginPath();f.moveTo(bx,by);f.lineTo(P2[2],P2[3]);f.stroke()}
   luz(.3+gr*.16,[{x:cx,y:cy,r:340,f:.9}])}};

 /* P06 · los colonos: tres versiones, según cuántos hayas salvado */
 const ver=kc>=20?'A':kc>0?'B':'C';
 PL[5]={n:'C2 P06 · Los colonos',amb:'amb_espacio',son:[[2,'fx_paso_nave',.5]],dur:9.8,musica:kc>=20?2:1,voz:[['c2_cap'+ver,1.6,'cap',{d:5.8}]],ton:kc>=20?[[3.6,()=>golpe(.2)]]:[],
  pre(){nec('plan'+ver,()=>planeta('#b8743a',kc?0:.36));bg();nave(70);fragA(.95,1);inc(1.25,1);lanz(1.1,1)},
  dib(t){const d=A['plan'+ver],nv=nave(70),Fr=fragA(.95,1),In=inc(1.25,1),Lz=lanz(1.1,1),ab=kc>=20?ease((t-3.6)/4):0,av=ease(t/9.8),X=kc>=20?130+av*250:kc?120+av*110:150+av*40,Y=124+Math.sin(t)*2,n=kc>=20?9:Math.min(3,kc),cy0=139;
   cielo(80+t*4,40);estrellas(t,.5);f.drawImage(d.im,sn(-130),sn(34));
   /* el cordón de la Armada, con la incineradora en el centro. Con muchos colonos detrás, se abre */
   for(let i=0;i<5;i++){if(i===2)continue;const dy=(i-2)*56,Yc=cy0+dy+Math.sign(dy)*ab*70,Xc=548+Math.abs(i-2)*8;f.drawImage(Fr,sn(Xc-Fr.width/2),sn(Yc-Fr.height/2));suma(()=>halo(Xc+Fr.width/2-2,Yc,6,'rgba(110,190,255,.7)'))}
   const Yi=cy0-ab*150,Xi=540;suma(()=>{for(const dy of[-12,12])halo(Xi-In.width/2+4,Yi+dy,(kc?10:15)+Math.sin(t*23+dy)*3,'rgba(255,150,60,.7)')});f.drawImage(In,sn(Xi-In.width/2),sn(Yi-In.height/2));
   /* las lanzaderas, detrás de tu nave, con luz en todas las ventanillas */
   for(let i=0;i<n;i++){const lx=X-36-i*30,ly=Y+nv.height/2-Lz.height/2+(i%2?17:-15)+Math.sin(t*1.4+i)*1.5;suma(()=>halo(lx-1,ly+Lz.height/2,8,'rgba(255,170,80,.6)'));f.drawImage(Lz,sn(lx),sn(ly))}
   tobera(X+2,Y+nv.height/2,nv.height*.5,t,kc?.8:.3);f.drawImage(nv,sn(X),sn(Y));
   luz(kc?.3:.5,[{x:320,y:130,r:470,f:.9}])}};

 /* P07 · la radio: en la pantalla hay dos ondas; una grande, que se apaga, y otra muy pequeña, que sigue */
 PL[6]={n:'C2 P07 · La radio',amb:'amb_puente',dur:10.8,musica:0,voz:[['c2_trip_'+(fem?'f':'m'),3.2,'tripA',{d:6.2}]],son:[[4.8,'fx_consola',.5],[.4,'ruidoTV'],[2,'ruidoTV'],[5,'ruidoTV']],ton:[[4.8,()=>zum(.015,5.6,196)]],
  pre(){const d=nec('puente',puente);for(const n of['cap','triA','triB'])fg(n,d.k);nec('radioP',radioPant)},
  dib(t){const g1=30*(1-ease((t-5)/4.4))+1.2;
   if(t<4.8){/* el puente, en calma. Un tripulante lleva puestos los auriculares */
    const d=A.puente,[tx,ty]=d.trip[0];ventanal(d,(x,y,w,h)=>estrellas(t,.3,x,y,w,h,150));f.drawImage(d.im,0,0);dotacion(d);
    /* los auriculares */
    f.strokeStyle='#14161c';f.lineWidth=2.4;f.beginPath();f.arc(tx,ty-78,10.6,Math.PI*1.04,Math.PI*1.96);f.stroke();for(const s2 of[-1,1]){f.fillStyle='#14161c';f.fillRect(sn(tx+s2*10.6-2.4),sn(ty-82),4.8,9);f.fillStyle='#4a5266';f.fillRect(sn(tx+s2*10.6-1.4),sn(ty-81),2.8,7)}suma(()=>{f.fillStyle='#7dff9a';f.fillRect(sn(tx-11.6),sn(ty-78),1,1)});
    traza(23,85,88,7,.5,t,'125,255,154',.67);traza(23,85,108,1.6,.9,t,'255,200,110',.67);
    luz(.44,[{x:320,y:140,r:340,f:.8},{x:tx-60,y:ty-120,r:150,col:'rgba(125,255,154,.4)',a:.3,f:.7}])}
   else{/* la pantalla de la radio */
    const d=A.radioP,[x,y,w,h]=d.pant;f.drawImage(d.im,0,0);traza(x+10,x+w-10,y+h*.36,g1,.09,t,'125,255,154',1.2);traza(x+10,x+w-10,y+h*.8,4.6,.21,t*1.3,'255,200,110',1);
    f.font='7px Silkscreen';f.textAlign='left';f.fillStyle='rgba(125,255,154,.7)';f.fillText('COLMENA',x+10,y+13);f.fillStyle='rgba(255,200,110,.8)';f.fillText('ORIGEN DESCONOCIDO',x+10,y+h*.8-14);
    luz(.4,[{x:320,y:118,r:300,f:.9,col:'rgba(125,255,154,.3)',a:.2}])}}};

 /* P08 · hay otra que canta: la cámara deja atrás la nave y se va hacia lo oscuro */
 PL[7]={n:'C2 P08 · Hay otra que canta',amb:'amb_espacio',son:[[2.4,'fx_radio',.4]],dur:10,musica:0,mudo:[0,11],voz:[['c2_narr5',1.4,'voz',{d:6.2}]],ton:[[1,()=>zum(.02,3,196)],[4,()=>zum(.04,3,196)],[7,()=>zum(.08,1.9,196)]],
  pre(){bg();nave(54)},
  dib(t){const nv=nave(54),X=250-ease(t/7)*330,Y=150+Math.sin(t)*1.5,ng=ease((t-8.9)/.9),os=ease(t/7);cielo(60+ease(t/9)*260,0);estrellas(t,2+t);
   tobera(X+2,Y+nv.height/2,nv.height*.5,t,.2);f.drawImage(nv,sn(X),sn(Y));
   const g=f.createLinearGradient(0,0,FW,0);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(.75,`rgba(0,0,0,${.9*os})`);g.addColorStop(1,`rgba(0,0,0,${os})`);f.fillStyle=g;f.fillRect(0,0,FW,FH);
   /* la onda pequeña de la radio, sola, latiendo */
   const a=ease((t-2.4)/1.6);if(a>0){f.globalAlpha=a;traza(360,560,140,5+Math.sin(t*2.2)*2+ease((t-6)/2.6)*5,.21,t*1.3,'255,200,110',1);f.globalAlpha=1}
   luz(.34,[{x:X+30,y:Y+10,r:150,f:.8},{x:460,y:140,r:160,f:.5*a}]);if(ng>0){f.fillStyle=`rgba(0,0,0,${ng})`;f.fillRect(0,0,FW,FH)}}};
 return PL}

/* ================= registro ================= */
const TEX=K=>{const fem=K.fem,o=K.opc||{},k=o.colonos??colonos();return{
 c1_narr1:'La Reina cayó en las afueras del Velo. Y al morir cantó.',c1_narr2:'Desde entonces, la colmena entera está despierta.',c1_narr3:'Las colonias de la Frontera han dejado de contestar.',
 c1_narr4:'La Armada las ha puesto en cuarentena.',c1_narr5:'Y la Carta del Vacío zumba como un panal.',c1_cap:'La carta los llama, y ellos tienen algo nuestro. Vamos a buscarlo antes de que la marea se lo trague todo.',
 c2_narr1:'El corazón se rompe y el fragmento cae en tu mano. Está caliente, y zumba.',c2_narr2:'La Carta del Vacío lo reconoce y se funde con él.',
 c2_narr3a:'Y entonces lo entiendes: el Enjambre no quería la luz. Quería la llave.',c2_narr3b:'Los que hicieron la carta lo crearon como un arma… y lo encerraron. La carta es parte de la llave de su jaula.',
 c2_narr4:'El fragmento del Eco, el de los leviatanes, vibra al lado del nuevo. Dos luces de tres. La carta pesa más que nunca.',c2_narr4b:'Los otros dos fragmentos vibran al lado del nuevo. Dos luces más. Ya son tres.',
 c2_capA:'Están vivos. La Armada quería quemarlos. Que vengan a contarlos.',c2_capB:'Hemos sacado de ahí a los que hemos podido. No son todos. Pero son.',c2_capC:'No hemos salvado a nadie. Que esta luz valga lo que ha costado.',
 c2_trip_m:'Capitán… la señal que llamaba a la colmena no venía de la carta. Venía de mucho más lejos.',c2_trip_f:'Capitana… la señal que llamaba a la colmena no venía de la carta. Venía de mucho más lejos.',
 c2_narr5:'Al fondo de la radio, muy débil, algo responde. Otro zumbido. Hay otra que canta.'}};
/* enganche en el juego: apertura y final de la campaña del Enjambre */
if(typeof CAMP_DATOS!=='undefined'&&CAMP_DATOS.enjambre)Object.assign(CAMP_DATOS.enjambre,{cineInicio:'c1',cineFinal:'c2'});
Object.assign(CINE.PELIS,{c1:K=>({planos:planosC1(K),textos:TEX(K),quien:{},amb:null,ambC:'amb_espacio'}),c2:K=>({planos:planosC2(K),textos:TEX(K),quien:{},amb:null,ambC:null})});
})();
