/* La Sombra del Leviatán: cinemáticas de «La ruta del Leviatán» · B1 «El eco frío» y B2 «El Anciano canta»
   Usan el motor de cine-base.js, el reproductor de cine-a1.js y el puente del carguero de cine-a2a3.js:
   cinematicaPeli('b1', cb) y cinematicaPeli('b2', cb). Guion: docs/guion/02-leviatan.md.
   Colores de la campaña: azul hueso y blanco frío; el único color cálido es el naranja de los balleneros (y el oro del arpón).
   Las voces están en audio/voces/cine2 (herramientas/voces_cine2.py). */
(()=>{
const{FW,FH,cl,lerp,ease,rep,azar,h2,ruido,fbm,rampa,tono,q,Lam,chapa,rejilla,liso,tela,U,figura,tinte,figTinte,sn,pisa}=CINE,{puente,roca,comunes}=CINE.X;
const FRI=[150,190,255],CIA=[150,235,255],NAR=[255,150,70],HUE='#c9c1aa',HUA='#9aa6b4';

/* ================= criaturas y huesos ================= */
/* Un leviatán de perfil, mirando a la derecha: cuerpo de ballena con el vientre a pliegues, cicatrices, percebes y escarcha.
   (cx,cy) centro, lg largo, al alto. o: {col, s semilla, borde: solo se dibuja el contorno iluminado, escarcha, arpones, cria} */
const perfil=(u,al)=>{const k=(u+1)/2;return al*.5*Math.pow(Math.max(0,1-u*u),.55)*(.42+.58*k)};
const lomoY=(u,cy,al,cv)=>cy+Math.sin(u*1.5+cv)*al*.07;
function pintaLev(L,cx,cy,lg,al,o={}){const col=o.col||'#66707a',rp=rampa(col),rv=rampa(o.vientre||'#9aa0a0'),rB=rampa('#dfe8f0'),sd=o.s||1,a=lg/2,cv=o.cv||0,P=[],DD=[];
 /* aleta de la cola y aleta pectoral, por detrás del cuerpo */
 const yt=lomoY(-1,cy,al,cv),c2=tono(col,-.07);
 P.push(['p',[cx-a+lg*.04,yt,cx-a-al*.3,yt-al*.42,cx-a-al*.12,yt-al*.04,cx-a-al*.34,yt+al*.36],c2],['p',[cx+a*.3,cy+al*.2,cx-a*.02,cy+al*.72,cx+a*.12,cy+al*.24],c2]);
 L.piezas(P);
 L.zona(cx-a,cy-al*.75,cx+a,cy+al*.75,(X,Y,i,j)=>{const u=(X-cx)/a,th=perfil(u,al);if(th<=.4)return null;const v=(Y-lomoY(u,cy,al,cv))/th;if(v<-1||v>1)return null;
  let t=.52-v*.36+u*.05+(fbm(X*.045+sd,Y*.11)-.5)*.3+(ruido(X*.7,Y*.7+sd)-.5)*.07,R2=rp;
  if(v>.3){R2=rv;const pl=((v-.3)*al*.5+Math.sin(X*.02+sd)*2)%5;t=.46-(v-.3)*.4+(pl<1.1?-.2:pl<2?.08:0)+(fbm(X*.05,Y*.2+sd)-.5)*.16}
  /* cicatrices y percebes */
  const ci=ruido(X*.035+Y*.05+sd*3,Y*.16-X*.02);if(ci>.8&&v<.3)t-=.2;if(v<.1&&fbm(X*.09+sd*5,Y*.09)>.68&&ruido(X*1.1,Y*1.1)>.55){R2=rB;t=.45}
  if(o.escarcha&&v<.2&&fbm(X*.06+9,Y*.06+sd)+(-v)*.25>.72&&((i>>1)+(j>>1))%2){R2=rB;t=.62}
  if(Math.abs(v)>.93)t-=.2;
  if(o.borde){t=.1+(v<-.72?(-.72-v)*2.4:0)+(fbm(X*.05,Y*.05+sd)-.5)*.06;if(R2===rB)t+=.12}
  return q(R2,t,i,j)});
 /* boca, ojo cerrado y arpones rotos clavados en el lomo */
 const at=u=>[cx+u*a,lomoY(u,cy,al,cv),perfil(u,al)],[ex,ey,eth]=at(.66);
 for(let i=0;i<12;i++){const u0=.98-i*.04,u1=u0-.04,[x0,y0,t0]=at(u0),[x1,y1,t1]=at(u1);DD.push(['l',x0,y0+t0*.34,x1,y1+t1*.36,Math.max(.7,al*.012),tono(col,-.22),.15])}
 DD.push(['e',ex,ey-eth*.12,Math.max(1.4,al*.035),Math.max(1,al*.02),tono(col,-.25),.1]);
 for(const u of o.arpones||[]){const[x,y,th]=at(u),hx=x-al*.1,hy=y-th-al*.22;DD.push(['l',x,y-th*.86,hx,hy,Math.max(.8,al*.014),'#4a3a30',.3],['l',hx,hy,hx-al*.05,hy+al*.02,.6,'#8a7a5a',.6],['l',hx,hy,hx-al*.16,hy+al*.3,.5,'#3a302a',.2])}
 L.piezas(DT(DD));
 return{ojo:[ex,ey-eth*.12],at}}
/* una costilla: un arco de segmentos que se afila hacia la punta */
const costilla=(x,y,h,ab,g,c=HUE,n=10,gr='co')=>rep(n,i=>{const A=a=>[x+Math.sin(a*2.5)*ab,y-h*a],[p,q2]=[A(i/n),A((i+1)/n)];return['l',p[0],p[1],q2[0],q2[1],Math.max(.8,g*(1-i/n*.62)),c,{g:gr}]});
/* un esqueleto de leviatán de perfil: espinazo, costillas a los dos lados y cráneo a la derecha */
const esqueleto=(x,y,lg,c=HUE,id=0)=>{const P=[['l',x-lg/2,y,x+lg*.3,y,lg*.022,c,{g:'e'+id}],['p',[x+lg*.3,y-lg*.06,x+lg*.5,y-lg*.035,x+lg*.52,y+lg*.02,x+lg*.44,y+lg*.03,x+lg*.3,y+lg*.06],c,{g:'e'+id}],['e',x+lg*.38,y-lg*.01,lg*.02,lg*.016,'#0a0c14']];
 for(let i=0;i<11;i++){const u=i/10,xx=x-lg*.42+u*lg*.66,hh=lg*.17*Math.sin(.5+u*2.3);P.push(...costilla(xx,y,hh,lg*.03,lg*.014,c,6,'e'+id),...costilla(xx,y,-hh*.9,lg*.03,lg*.013,tono(c,-.08),6,'e'+id))}
 for(let i=0;i<7;i++)P.push(['l',x-lg/2-i*lg*.03,y+Math.sin(i*.6)*lg*.012,x-lg/2-(i+1)*lg*.03,y+Math.sin((i+1)*.6)*lg*.012,lg*.016*(1-i/8),c,{g:'e'+id}]);return P};

/* ================= decorados ================= */
/* el que duerme en la Frontera: del tamaño de una estación. Solo se dibuja su borde */
const durmiente=()=>{const L=new Lam(FW,FH),r=pintaLev(L,318,150,610,176,{col:'#3c4a5c',vientre:'#4a5868',borde:1,escarcha:1,s:4,cv:.3});L.luz([[330,40,330,.5,FRI]],.6);return{im:L.fin(),ojo:r.ojo}};
/* la migración: una docena de leviatanes viejos, de todos los tamaños, y una cría. 1160 px para el travelling */
const manada=(e=1)=>{const Lw=Math.ceil(1160*e),L=new Lam(Lw,Math.ceil(FH*e)),ojos=[];/* e: escala, para verla de lejos dibujada a su tamaño (sin encoger el dibujo) */
 for(const[x0,y0,lg0,al0,s,ar]of[[1040,70,170,46,3,[.1]],[930,222,150,40,5,[]],[470,84,210,58,7,[-.1,.3]],[180,150,300,86,2,[.2,-.3]],[560,212,180,50,9,[0]],[790,146,390,112,1,[-.4,.05,.35]],[330,236,120,32,11,[]],[60,60,130,36,13,[.2]]])
  {const x=x0*e,y=y0*e,lg=lg0*e,al=al0*e;ojos.push(pintaLev(L,x,y,lg,al,{s,arpones:ar,col:['#66707a','#5c6672','#707880'][s%3],cv:s*.4}).ojo)}
 /* la cría, pegada al costado del más grande */
 ojos.push(pintaLev(L,870*e,232*e,74*e,22*e,{s:21,col:'#7a8690',vientre:'#b4bcc0'}).ojo);
 L.luz([[600*e,-40*e,700*e,.5,FRI]],.6,{ap:.8});return{im:L.fin(),ancho:Lw,ojos,grande:[790*e,146*e]}};
/* costillas a la deriva, para pasar en primer término */
const huesos=()=>[[90,250,26],[60,170,17],[40,110,11]].map(([w,h,g],i)=>{const[c,x]=cv2(w+40,h+20);x.drawImage(raster(w+40,h+20,[...costilla(20,h+10,h,w*.5,g,i?HUA:'#7a8490',12),...DT(rep(6,k=>['l',22+Math.sin((k+1)/7*2.5)*w*.5-2,h+10-h*(k+1)/7,26+Math.sin((k+1)/7*2.5)*w*.5,h+12-h*(k+1)/7,.6,'#4a525c',.2]))]),-1,-1);return tinte(CINE.curte(c,{tipo:'piel',pw:10,ph:16,s:i+3,fu:.7}),'#0a1420',i?.2:.5)});
/* el puente de una ballenera: hierro negro y hueso, con la luz de horno. Mismo esquema que el del carguero (ventanal transparente) */
const puenteBall=()=>{const yS=214,V=[150,50,340,110],L=new Lam(FW,FH),mW=chapa('#2a2420',{pw:60,ph:54,s:44,rem:2,oxi:.8,oxido:'#5a3018'}),mF=rejilla('#221e1c',{pw:40,ph:9}),P=[],DD=[];
 L.rect(0,0,FW,yS,(X,Y,i,j)=>(X>V[0]&&X<V[0]+V[2]&&Y>V[1]&&Y<V[1]+V[3])?null:mW(X,Y,i,j));L.rect(0,yS,FW,FH-yS,(X,Y,i,j)=>mF(X,44*Math.log(1+(Y-yS)/22),i,j));L.sdeg(0,0,FW,40,'arr',.9).sdeg(0,yS,FW,9,'arr',.9);
 /* el ventanal, entre costillas que hacen de arco y de parteluces */
 P.push(['r',V[0]-10,V[1]-10,V[2]+20,10,'#3a322c',{rr:0}],['r',V[0]-10,V[1]+V[3],V[2]+20,8,'#3a322c',{rr:0}],...costilla(V[0]-4,V[1]+V[3]+6,V[3]+30,26,11,HUE,12,'a'),...costilla(V[0]+V[2]+4,V[1]+V[3]+6,V[3]+30,-26,11,HUE,12,'b'),...costilla(V[0]+112,V[1]+V[3]+4,V[3]+8,5,6,'#b0a890',8,'c'),...costilla(V[0]+228,V[1]+V[3]+4,V[3]+8,-5,6,'#b0a890',8,'d'));
 /* horno a la izquierda, cadenas, timón de hueso y armero de arpones a la derecha */
 P.push(['r',22,120,84,94,'#1c1816',{rr:4}],['r',34,150,60,44,'#0c0806',{rr:8}],['r',40,158,48,30,'#ff9a3c',{glow:1}],['r',48,166,32,16,'#ffe9a8',{glow:1}],['r',52,40,16,82,'#2a2420',{rr:0}],
  ['r',540,96,80,118,'#1c1816',{rr:2}],...rep(5,i=>['l',552+i*15,104,552+i*15,206,2.2,'#6a5a48']),...rep(5,i=>['p',[548+i*15,104,552+i*15,90,556+i*15,104],'#b8c0cc']),['r',540,150,80,5,'#3a322c',{rr:0}],
  ['r',150,172,340,42,'#221c18',{rr:0}],['p',[156,162,484,162,490,174,150,174],'#3a322c'],...rep(5,i=>['r',170+i*64,164,40,8,'#0c0806',{rr:1}]));
 for(let i=0;i<8;i++){const a=i*Math.PI/4;P.push(['l',320+Math.cos(a)*5,188+Math.sin(a)*5,320+Math.cos(a)*22,188+Math.sin(a)*22,2.2,HUE,{g:'t'}])}for(let i=0;i<20;i++){const a=i/20*6.283,b=(i+1)/20*6.283;P.push(['l',320+Math.cos(a)*16,188+Math.sin(a)*16,320+Math.cos(b)*16,188+Math.sin(b)*16,3,'#b0a890',{g:'t'}])}
 for(const x of[124,516,470])for(let i=0;i<11;i++)DD.push(['e',x+(i%2?.8:-.8),4+i*7,1.8,3,'#5a4a3a',.4]);
 DD.push(...rep(5,i=>[['r',173+i*64,166,12+i%3*8,.7,'#ffb35a',1],['r',173+i*64,168.4,26,.7,'#8a5a2a',1]]),['r',22,120,84,.8,'#5a4a3a',1],['r',540,96,80,.8,'#5a4a3a',1],['r',150,172,340,.8,'#5a4a3a',1]);
 L.piezas([...P,...DT(DD)]);L.luz([[64,172,190,1.1,NAR],[320,60,200,.4,NAR],[580,120,90,.4,NAR]],.3,{ap:1});
 return{im:L.fin(),vent:V,s:50,suelo:242}};
/* dentro del Anciano: una caverna de costillas y membranas, cristales azules y el corazón, del tamaño de una casa */
const entrana=()=>{const L=new Lam(FW,FH),rM=rampa('#2a3a52'),rM2=rampa('#3a2a48'),rC=rampa('#7a2a3c'),cor=[330,128,74],P=[],DD=[],rnd=azar(31),cris=[];
 L.rect(0,0,FW,FH,(X,Y,i,j)=>{const v=fbm(X*.012,Y*.02),ve=Math.abs(ruido(X*.03+v*4,Y*.02)-.5);let t=.34+(v-.5)*.5+(ve<.03?.2:0)+(fbm(X*.08,Y*.08)-.5)*.14-Math.abs(Y-140)/400;return q(v>.52?rM2:rM,t,i,j)});
 /* el corazón: un órgano con venas, iluminado desde dentro */
 L.zona(cor[0]-90,cor[1]-90,cor[0]+90,cor[1]+96,(X,Y,i,j)=>{const dx=(X-cor[0])/cor[2],dy=(Y-cor[1])/(cor[2]*1.12),e=1-dx*dx-dy*dy+(fbm(X*.03,Y*.03)-.5)*.3+(dy<0?Math.abs(dx)*.2-.06:0);if(e<=0)return null;
  const ve=Math.abs(ruido(X*.05+dy*2,Y*.04)-.5);return q(rC,.3+Math.sqrt(Math.min(1,e))*.42-dx*.12-dy*.1+(ve<.035?.2:0)+(fbm(X*.1,Y*.1)-.5)*.12,i,j)});
 /* arterias que salen del corazón, arcos de costillas a los lados y el suelo de membrana */
 for(const[x1,y1,x2,y2]of[[290,70,230,0],[350,62,400,0],[272,160,150,210],[392,156,520,200],[330,200,330,278]]){for(let i=0;i<8;i++){const a=i/8,b=(i+1)/8,w=Math.sin(a*3)*8;P.push(['l',lerp(x1,x2,a)+w,lerp(y1,y2,a),lerp(x1,x2,b)+Math.sin(b*3)*8,lerp(y1,y2,b),9-i*.6,'#6a2434',{g:'ar'}])}}
 for(let i=0;i<5;i++){const x=40+i*52,k=1+i*.16;P.push(...costilla(x,280,250/k,90/k,16/k,tono(HUA,-.06*i),14,'L'+i),...costilla(FW-x,280,250/k,-90/k,16/k,tono(HUA,-.06*i),14,'R'+i))}
 P.push(['p',[0,236,150,226,330,240,500,226,640,236,640,278,0,278],'#1c2638']);DD.push(['l',0,236,150,226,.8,'#4a5a78',.9],['l',150,226,330,240,.8,'#4a5a78',.9],['l',330,240,500,226,.8,'#4a5a78',.9],['l',500,226,640,236,.8,'#4a5a78',.9]);
 /* cristales azules en racimos */
 for(const[x,y,n,k]of[[96,214,4,1],[176,238,3,.8],[470,236,3,.8],[556,216,4,1.1],[60,96,3,.7],[584,90,3,.7],[236,250,2,.6],[420,252,2,.6]]){for(let i=0;i<n;i++){const xx=x+(i-n/2)*9*k,h=(16+rnd()*18)*k,w=4.6*k,ix=(i-n/2)*3*k;P.push(['p',[xx-w,y,xx+ix,y-h,xx+w,y],'#2a6a9a',{g:'cr'}],['p',[xx,y,xx+ix,y-h,xx+w,y],'#1c4a78',{g:'cr'}]);cris.push([xx+ix*.5,y-h*.5,h])}}
 L.piezas([...P,...DT(DD)]);L.luz([[cor[0],cor[1],230,.9,[255,120,120]],[96,200,90,.5,CIA],[556,200,90,.5,CIA]],.3,{ap:1});
 /* el arpón de oro, en dos trozos: se parte por la grieta. Punta abajo a la derecha (clavada en el corazón), empuñadura arriba a la izquierda */
 const G=raster(260,180,[['l',30,26,214,150,9,'#c8a040'],['p',[204,132,250,172,226,154,214,170,210,148],'#e8c860'],['l',16,16,44,36,15,'#8a6a2a'],['e',14,14,11,11,'#a8842c'],['r',36,28,10,10,'#e8c860',{rr:2}],
  ...DT([['l',34,25,208,143,1.4,'#fff0b0',1],['l',30,31,206,152,1.2,'#7a5a18',.2],...rep(7,i=>['l',60+i*20,44+i*13.6,66+i*20,54+i*13.6,1,'#8a6a1c',.25]),['e',14,14,11,11,'#c8a040',.5]])]),trozo=m=>{const[c,x]=cv2(262,182);x.beginPath();if(m){x.moveTo(132,0);x.lineTo(262,0);x.lineTo(262,182);x.lineTo(112,182);x.lineTo(124,120);x.lineTo(108,96);x.lineTo(130,70)}else{x.moveTo(0,0);x.lineTo(132,0);x.lineTo(130,70);x.lineTo(108,96);x.lineTo(124,120);x.lineTo(112,182);x.lineTo(0,182)}x.closePath();x.clip();x.drawImage(G,0,0);return c};
 return{im:L.fin(),cor,cris,arpon:[trozo(0),trozo(1)],apos:[cor[0]-226,cor[1]-150],puntos:[[cor[0]-214,cor[1]-138],[cor[0]-206,cor[1]-128]],grieta:[cor[0]-110,cor[1]-62]}};
/* el Cementerio: huesos del tamaño de lunas. 900 px; el Anciano va en el centro (lo pinta el plano) */
const cementerio=(e=1)=>{const Lw=Math.ceil(900*e),L=new Lam(Lw,Math.ceil(FH*e)),rp=rampa('#8a94a4'),P=[];/* e: escala, para verlo por el ventanal dibujado a su tamaño */
 for(const[x,y,r,k]of[[90,70,46,.8],[800,214,60,.7],[690,50,30,.9],[210,236,36,.7]])roca(L,x*e,y*e,r*e,r*k*e,x*.3,rp,.1);
 for(const[x,y,h,ab,g]of[[120,300,250,110,22],[250,320,210,-80,17],[640,300,240,90,20],[790,330,270,-120,24],[40,-30,-200,60,15],[560,-40,-170,-70,14],[860,-20,-190,50,15],[350,-30,-120,40,10]])P.push(...costilla(x*e,y*e,h*e,ab*e,g*e,HUA,16,'c'+x));
 P.push(...esqueleto(180*e,150*e,150*e,'#7a8494',1),...esqueleto(760*e,110*e,120*e,'#7a8494',2),...esqueleto(640*e,190*e,90*e,'#6a7484',3),...esqueleto(330*e,60*e,80*e,'#6a7484',4));
 L.piezas(P);L.luz([[450*e,130*e,380*e,.5,CIA]],.42,{ap:1});if(e!==1)return{im:L.fin(),ancho:Lw,centro:[450*e,138*e]};
 const Fg=new Lam(FW,FH);Fg.piezas([...costilla(-20,330,330,150,34,'#2a3442',16,'f1'),...costilla(660,340,340,-170,36,'#2a3442',16,'f2')]);Fg.luz([],.5);
 return{im:L.fin(),ancho:Lw,fg:Fg.fin(),centro:[450,138]}};
/* el panteón: los esqueletos, ordenados, cada uno en su sitio. Entre dos de ellos, un hueco con la forma de un leviatán, dibujado por la escarcha */
const panteon=()=>{const Lw=1240,L=new Lam(Lw,FH),P=[],xh=930,rB=rampa('#dfe8f0');
 for(let i=0;i<7;i++){const x=120+i*162;if(Math.abs(x-xh)<60)continue;P.push(...esqueleto(x+(i%2)*10,96+(i%2)*8,150,i%2?'#8a94a4':'#9aa4b2',i),...esqueleto(x-40,214-(i%2)*8,130,'#7a8494',i+10))}
 P.push(...esqueleto(xh-60,214,130,'#7a8494',30));L.piezas(P);
 /* el contorno del que falta: escarcha a puntos */
 const lg=170,al=52,cy=100;L.zona(xh-lg/2-6,cy-al,xh+lg/2+6,cy+al,(X,Y,i,j)=>{const u=(X-xh)/(lg/2),th=perfil(u,al);if(th<=.4)return null;const v=Math.abs((Y-cy)/th);if(v>1.12||v<.84)return null;return((i>>1)+(j>>1))%2&&fbm(X*.2,Y*.2)>.36?q(rB,.5+(1-Math.abs(v-1)*6)*.2,i,j):null});
 L.luz([[xh,100,220,.6,CIA],[300,140,300,.3,FRI]],.44,{ap:1});return{im:L.fin(),ancho:Lw,hueco:[xh,cy]}};
/* un ojo del Anciano, llenando el fondo: párpados de piel arrugada, iris cian y pupila rasgada */
const ojoGrande=()=>{const L=new Lam(FW,FH),rp=rampa('#5a6470'),rI=rampa('#2a8aa8'),cx=360,cy=132;
 L.rect(0,0,FW,FH,(X,Y,i,j)=>{const dx=(X-cx)/250,dy=(Y-cy)/108,e=dx*dx+dy*dy,an=Math.atan2(dy,dx);
  if(e<1){const d=Math.hypot(X-cx,(Y-cy)*1.05);if(d<104){if(Math.abs(X-cx)<10*(1-((Y-cy)/92)**2)&&Math.abs(Y-cy)<92)return[4,6,10];return q(rI,.3+(1-d/104)*.45+(ruido(an*22,d*.06)-.5)*.3+(d>96?-.3:0),i,j)}return q(rp,.2+(fbm(X*.02,Y*.02)-.5)*.2,i,j)}
  return q(rp,.44-Math.min(.3,(e-1)*.5)+Math.sin(Math.sqrt(e)*26+fbm(X*.02,Y*.02)*6)*.09+(fbm(X*.05,Y*.1)-.5)*.2+(e<1.08?-.2:0),i,j)});
 L.luz([[cx,cy,170,.9,CIA]],.4,{ap:1});return{im:L.fin(),c:[cx,cy]}};
/* la nave templo de los Cantores, por dentro: tres vidrieras altas y columnas */
const templo=()=>{const L=new Lam(FW,FH),mW=liso('#1c1826',{gr:.3,s:6}),mT=tela('#5a3a7a',{s:4,pl:.2}),P=[],DD=[];L.rect(0,0,FW,FH,(X,Y,i,j)=>Y>222?q(rampa('#2a2436'),.4+(fbm(X*.05,Y*.3)-.5)*.2,i,j):mW(X,Y,i,j));
 for(const[x,c]of[[170,'#5cc8e8'],[320,'#e8c860'],[470,'#5cc8e8']]){P.push(['r',x-34,30,68,160,'#0c0a14',{rr:30}],['r',x-28,36,56,150,c,{rr:26,glow:1}]);for(let i=0;i<5;i++)DD.push(['l',x-28,60+i*26,x+28,60+i*26,1.2,'#0c0a14',0],['l',x-14+i*7,36,x-14+i*7,186,.8,'#0c0a14',0]);DD.push(['e',x,74,12,12,'#0c0a14',0],['e',x,74,8,8,c,1])}
 for(const x of[90,245,395,550])P.push(['r',x-9,0,18,224,'#3a3448',{rr:0}],['r',x-13,206,26,18,'#4a4458']);P.push(['r',0,222,FW,3,'#4a4458',{rr:0}]);
 L.piezas([...P,...DT(DD)]);L.rect(250,226,140,52,(X,Y,i,j)=>mT(X,Y*3,i,j));L.luz([[170,110,150,.8,CIA],[320,110,160,.9,[255,220,140]],[470,110,150,.8,CIA]],.3,{ap:1});return{im:L.fin(),suelo:246}};

/* ================= lo común a las dos películas ================= */
function comunesB(K){const{f,A,nec,suma,halo,nota,gira90}=K;
 /* la Corriente de los Ecos: un río de luz azul pálida que cruza el vacío */
 const RIO=rep(90,i=>[h2(i,51),h2(i,52),h2(i,53),h2(i,54)]);
 const corriente=(t,yc,alto,fu=1,x0=0,w=FW,on=0)=>suma(()=>{for(let i=0;i<9;i++){const X=x0+(i+.5)*w/9,Y=yc+Math.sin(X*.008+on)*alto*.3;halo(X,Y,alto*1.1,`rgba(120,190,255,${.07*fu})`)}
  for(const[a,b,c,d]of RIO){const X=x0+((a*w*1.3-t*(40+c*90))%(w*1.3)+w*1.3)%(w*1.3)-w*.15,Y=yc+Math.sin(X*.008+on)*alto*.3+(b-.5)*alto,k=1-Math.abs(b-.5)*2;f.fillStyle=`rgba(${d>.7?'230,245,255':'140,200,255'},${(.18+.5*k)*fu})`;f.fillRect(sn(X),sn(Y),10+c*46,d>.7?.67:.34)}});
 const ballenera=k=>nec('ball:'+k,()=>gira90(raster(Math.ceil(54*k),Math.ceil(56*k),SCN(BALLENERA(),k))));
 const anciano=k=>nec('anc:'+k,()=>CINE.curte(raster(Math.ceil(100*k),Math.ceil(74*k),SCN(ANCIANO2(0),k)),{tipo:'piel',pw:9*k,ph:7*k,s:11}));
 /* el canto: una voz grave y lejana */
 const canto=(v=.1)=>{nota(98,0,2.6,v,'sine');nota(147,.5,2.2,v*.6,'sine');nota(82,1.5,3,v,'sine');nota(196,1.9,1.6,v*.3,'sine')};
 /* el anillo de luz del canto */
 const anillo=(x,y,r,a,ap=.42)=>{if(r<=0||a<=0)return;suma(()=>{for(const[w,al]of[[5,.16],[2,.4],[.67,.9]]){f.strokeStyle=`rgba(150,235,255,${al*a})`;f.lineWidth=w;f.beginPath();f.ellipse(x,y,r,r*ap,0,0,6.283);f.stroke()}})};
 const CAR={2:'v',4:'b',5:'f',1:'n',6:'n'};
 return{corriente,ballenera,anciano,canto,anillo,CAR}}

/* ================= B1 · Apertura: el eco frío ================= */
function planosB1(K){const{f,A,nec,fg,luz,cono,suma,halo,estrellas,motas,paso,gema,motivo,golpe,nota,sacudir,cap,fem}=K,{nave,tobera,ventanal,dotacion,tinta,letras,cielo,medio}=comunes(K,'eco'),{corriente,ballenera,canto,CAR}=comunesB(K),PL=[];
 const bg=()=>{CINE.cieloLugar('eco');CINE.cieloLugar('kessa')}/* los cielos se pintan durante la preparación */;
 /* P01 · la luz del Eco: de las tres luces de la carta, la cian fría late y se estira hacia el ventanal */
 PL[0]={n:'B1 P01 · La luz del Eco',amb:'amb_puente',son:[[2.4,'fx_fragmento',.7]],dur:6.6,musica:0,voz:[['b1_narr1',1.4,'voz',{d:4.2}]],ton:[[.8,()=>canto(.07)],[3.6,()=>canto(.09)]],
  pre(){nec('puente',puente)},
  dib(t){const d=A.puente,cx=250,cy=140,la=.5+.5*Math.sin(t*1.7),es=ease((t-2.4)/3);f.fillStyle='#03050a';f.fillRect(0,0,FW,FH);
   f.save();f.globalAlpha=.3;f.drawImage(d.im,-40,-14);f.restore();f.fillStyle='#0a0e16';f.fillRect(0,238,FW,40);f.fillStyle='#1c2430';f.fillRect(0,238,FW,1.34);
   suma(()=>{cono(cx,cy,-2.5,.03,150,'rgba(120,255,150,.1)');cono(cx,cy,-1.7,.03,150,'rgba(110,150,255,.12)');
    const a=-.42,lg=190+es*420;cono(cx,cy,a,.09,lg,`rgba(170,245,255,${.06+.06*la})`);cono(cx,cy,a,.035,lg,`rgba(170,245,255,${.16+.2*la})`);cono(cx,cy,a,.01,lg,`rgba(230,252,255,${.4+.4*la})`);halo(cx,cy,120+la*20,'rgba(150,235,255,.3)')});
   gema(f,cx,cy,50,.9,{grietas:1,rojaOn:0,caras:CAR});
   luz(.5,[{x:cx,y:cy,r:200+la*20,col:'rgba(150,235,255,.5)',a:.35},{x:cx+300*es,y:cy-130*es,r:160*es,f:.7}])}};

 /* P02 · el que duerme: lo que parecía una nube oscura es un leviatán. Un ojo se entreabre */
 PL[1]={n:'B1 P02 · El que duerme',amb:'amb_espacio',son:[[6.2,'fx_canto',.8]],dur:10.6,musica:0,voz:[['b1_narr2',3.6,'voz',{d:5.4}]],ton:[[.4,()=>{nota(41,0,3.4,.2,'sine')}],[4.6,()=>{nota(38,0,3.6,.2,'sine')}],[6.4,()=>canto(.12)]],
  pre(){nec('durmiente',durmiente);bg();nave(11)},
  dib(t){const d=A.durmiente,nv=nave(11),ab=ease((t-.8)/7),X=70+t*17,Y=196+Math.sin(t*.5)*2,oj=ease((t-6.2)/.9)*(1-ease((t-8.4)/.9)),re=Math.sin(t*.55)*1.2;cielo(40,50,'kessa');estrellas(t,.2);
   f.drawImage(d.im,0,sn(re));
   if(oj>0){const[ox,oy]=d.ojo;f.fillStyle='#04060c';f.beginPath();f.ellipse(ox,oy+re,13,6*oj+.6,0,0,6.283);f.fill();suma(()=>{f.fillStyle=`rgba(150,240,255,${.9*oj})`;f.beginPath();f.ellipse(ox,oy+re,8*oj,4.4*oj,0,0,6.283);f.fill();halo(ox,oy+re,44*oj,`rgba(120,230,255,${.6*oj})`)});f.fillStyle='#04060c';f.fillRect(ox-.8,oy+re-4*oj,1.6,8*oj)}
   suma(()=>{f.fillStyle='rgba(120,200,255,.6)';f.fillRect(X-5,Y+nv.height/2-.3,5,.67)});f.drawImage(nv,sn(X),sn(Y));
   /* la cámara retrocede: al principio solo se ve la nave; el resto sale de lo negro */
   luz(.94,[{x:X+6,y:Y,r:60+ab*120,f:1},{x:330,y:140,r:ab*520,f:.9*ab},{x:d.ojo[0],y:d.ojo[1],r:90*oj,col:'rgba(120,230,255,.6)',a:.5*oj,f:oj}])}};

 /* P03 · la Corriente de los Ecos, entre costillas a la deriva */
 PL[2]={n:'B1 P03 · La Corriente de los Ecos',son:[[2,'fx_paso_nave',.6]],dur:9.4,musica:1,ton:[[1,()=>canto(.08)]],
  pre(){nec('huesos',huesos);bg();nave(64)},
  dib(t){const nv=nave(64),H=A.huesos,k=ease(t/5),X=-90+k*330+t*6,Y=lerp(210,146,k)+Math.sin(t)*2;cielo(60+t*6,40);estrellas(t,3);
   for(let i=0;i<5;i++){const im=H[2],x=((i*190+60-t*14)%900+900)%900-120;f.drawImage(im,sn(x),sn(30+(i%2)*150))}
   corriente(t,150,58,1);
   for(let i=0;i<4;i++){const im=H[1],x=((i*260+140-t*34)%1040+1040)%1040-160;f.save();f.translate(sn(x),sn(40+(i%2)*40));f.rotate(Math.sin(t*.2+i)*.1);f.drawImage(im,0,0);f.restore()}
   tobera(X+2,Y+nv.height/2,nv.height*.5,t,.7);f.drawImage(nv,sn(X),sn(Y));
   for(let i=0;i<3;i++){const im=H[0],x=((i*420+300-t*86)%1260+1260)%1260-260;f.save();f.translate(sn(x),sn(20+i*8));f.rotate(Math.sin(t*.15+i*2)*.08+(i%2?.2:-.1));f.drawImage(im,0,0);f.restore()}
   luz(.34,[{x:320,y:150,r:440,f:.9},{x:X+30,y:Y+10,r:90,f:.6}])}};

 /* P04 · la migración: los leviatanes moribundos, todos en la misma dirección */
 PL[3]={n:'B1 P04 · La migración',son:[[6.4,'fx_canto',.7]],dur:12.4,musica:1,voz:[['b1_narr3',4,'voz',{d:5.6}]],ton:[[.5,()=>canto(.1)],[3.2,()=>{nota(73,0,3,.1,'sine');nota(110,.8,2.4,.06,'sine')}],[7.4,()=>canto(.1)],[10,()=>{nota(65,0,3,.1,'sine')}]],
  pre(){nec('manada',manada);bg()},
  dib(t){const d=A.manada,cam=ease(t/12.4)*(d.ancho-FW),nd=Math.sin(t*.7);cielo(80+cam*.2,50);estrellas(t,2);corriente(t,150,90,.8,0,FW,cam*.004);
   f.drawImage(d.im,sn(-cam),sn(nd*1.5));
   /* uno de ellos mira a cámara al pasar: el ojo del grande se abre un instante */
   const[ox,oy]=d.ojos[5],mi=ease((t-6.6)/.6)*(1-ease((t-9)/.7));if(mi>0)suma(()=>{f.fillStyle=`rgba(200,245,255,${mi})`;f.beginPath();f.ellipse(ox-cam,oy+nd*1.5,3.4,2.2*mi,0,0,6.283);f.fill();halo(ox-cam,oy+nd*1.5,18,`rgba(150,235,255,${.6*mi})`)});
   motas(t,'200,230,255',60,.5);luz(.3,[{x:320,y:140,r:460,f:.92}])}};

 /* P05 · los balleneros: luces naranjas a lo lejos; después, el puente de la ballenera, con Ámbar y Tobías */
 PL[4]={n:'B1 P05 · Los balleneros',amb:'amb_ballenera',dur:10.4,musica:2,voz:[['b1_narr4',1.6,'voz',{d:3.2}]],son:[[1.4,'fx_paso_nave',.6],[6.4,'fx_cruje',.6],[5,'golpeMetal']],ton:[[.2,()=>{for(let i=0;i<8;i++)nota(52+i%3*7,i*.4,.6,.1,'sawtooth')}]],
  pre(){nec('manada',manada);nec('manadaL',()=>manada(.62));nec('manadaV',()=>manada(.4));nec('puenteBall',puenteBall);bg();ballenera(1.3);ballenera(.6);nec('ambar',()=>figura(SOB(PER_AMBAR(0)),...NUEVO2.ambar.slice(0,2),2.2,{ax:18*ESC_AMBAR,ay:(37.2+9)*ESC_AMBAR,an:14}));nec('tobias',()=>figura(SOB(PER_TOBIAS(0)),...NUEVO2.tobias.slice(0,2),2.7,{ax:18*ESC_TOBIAS,ay:(37.2+9)*ESC_TOBIAS,an:11}))},
  dib(t){if(t<5){/* fuera: la manada se aleja y, detrás, llegan las balleneras */
    const d=A.manada,B=ballenera(1.3),b=ballenera(.6),k=ease(t/5);cielo(100,50);estrellas(t,1.5);corriente(t,150,90,.6);f.drawImage(A.manadaL.im,sn(54+k*120),sn(20));
    for(const[x,y,im,v,ph]of[[-150,170,B,62,0],[-230,96,b,44,1],[-200,226,b,48,2],[-330,150,b,40,3],[-380,60,b,36,4]]){const X=x+t*v,Y=y+Math.sin(t*1.3+ph)*2;suma(()=>{f.fillStyle='rgba(255,150,60,.5)';f.fillRect(X-16,Y+im.height/2-2,18,4);halo(X,Y+im.height/2,im===B?26:14,'rgba(255,150,60,.7)');halo(X+im.width*.7,Y+im.height/2,im===B?40:20,'rgba(255,140,50,.25)')});f.drawImage(im,sn(X),sn(Y))}
    luz(.4,[{x:500,y:120,r:300,f:.8},{x:t*62-90,y:190,r:170,col:'rgba(255,140,50,.5)',a:.4,f:.9}])}
   else{/* el puente de la ballenera: Ámbar, mirando al frente; Tobías, apoyado en su arpón */
    const d=A.puenteBall,u=t-5,[vx,vy,vw,vh]=d.vent;f.save();f.beginPath();f.rect(vx,vy,vw,vh);f.clip();f.fillStyle='#04050b';f.fillRect(vx,vy,vw,vh);estrellas(t,1,vx,vy,vw,vh,120);corriente(t,vy+60,50,.8,vx,vw);f.drawImage(A.manadaV.im,sn(vx-100),sn(vy+4));f.restore();
    f.drawImage(d.im,0,0);pisa(f,A.tobias,440,d.suelo,{fl:1});
    pisa(f,A.ambar,300,d.suelo+2);
    suma(()=>halo(64,172,90+Math.sin(t*9)*4,'rgba(255,150,60,.3)'));motas(t,'255,180,110',40,.5);
    luz(.36,[{x:64,y:172,r:240,col:'rgba(255,150,60,.5)',a:.4,f:.9},{x:300+u*4,y:160,r:150,f:.7},{x:320,y:100,r:240,f:.5}])}}};

 /* P06 · el arpón: se clava en el lomo del último de la manada y el canto se corta */
 PL[5]={n:'B1 P06 · El arpón',dur:5.4,musica:2,mudo:[2.3,9],son:[[.5,'fx_arpon'],[2.2,'fx_arpon_clava']],ton:[[0,()=>canto(.1)]],
  pre(){nec('levUno',()=>{const L=new Lam(420,200),r=pintaLev(L,220,100,380,112,{s:17,arpones:[-.3],col:'#66707a',cv:.2});L.luz([[220,-20,300,.5,FRI]],.6);return{im:L.fin(),lomo:r.at(.1)}});bg();ballenera(1.6)},
  dib(t){const d=A.levUno,B=ballenera(1.6),lx=250,ly=70,k=cl((t-.5)/1.7),gol=t>2.2,ar=gol?Math.sin((t-2.2)*8)*Math.exp(-(t-2.2)*1.6)*.07:0,[tx,ty,th]=d.lomo,X1=lx+tx,Y1=ly+ty-th*.8,X0=70,Y0=228,hx=lerp(X0,X1,k),hy=lerp(Y0,Y1,k)-Math.sin(k*3.14)*30;
   cielo(140,40);estrellas(t,1);corriente(t,170,90,gol?.35:.7);
   f.save();f.translate(lx+220,ly+100);f.rotate(ar);f.drawImage(d.im,-220,-100);f.restore();
   f.drawImage(B,sn(-30),sn(200));suma(()=>{halo(-20,228,40,'rgba(255,150,60,.6)');if(t>.5&&t<.7)halo(X0,Y0,60,'rgba(255,220,160,.9)')});
   /* el cable y el arpón */
   if(t>.5){f.strokeStyle='#6a5a48';f.lineWidth=.9;f.beginPath();f.moveTo(X0,Y0);f.quadraticCurveTo(lerp(X0,hx,.5),lerp(Y0,hy,.5)+18*(1-k)+(gol?6:0),hx,hy);f.stroke();const a=Math.atan2(Y1-Y0,X1-X0)-(1-k)*.3;f.save();f.translate(hx,hy);f.rotate(a);f.fillStyle='#3a302a';f.fillRect(-26,-1.2,26,2.4);f.fillStyle='#c8cfe0';f.beginPath();f.moveTo(0,-3.4);f.lineTo(9,0);f.lineTo(0,3.4);f.fill();f.restore()}
   if(gol){const e=t-2.2;if(e<.1)sacudir(.4);if(e<.5)suma(()=>{halo(X1,Y1,60*(1-e*2),'rgba(255,240,220,.9)');for(let i=0;i<14;i++){f.fillStyle='#dfe8f0';f.fillRect(X1+Math.cos(i*1.9)*e*90,Y1+Math.sin(i*1.9)*e*70-e*20,1,1)}})}
   luz(.34,[{x:lx+220,y:ly+100,r:330,f:.9},{x:0,y:228,r:150,col:'rgba(255,150,60,.5)',a:.4,f:.6}])}};

 /* P07 · tu puente: el capitán mira la carta, que late cian en su mano, y después la corriente */
 PL[6]={n:'B1 P07 · El puente',amb:'amb_puente',son:[[.4,'fx_consola',.5]],dur:8.4,musica:1,voz:[['b1_cap',1.4,'cap',{d:5.2}]],
  pre(){const d=nec('puente',puente);for(const n of['cap','triA','triB'])fg(n,d.k);nec('manadaV',()=>manada(.4));medio()},
  /* general con la manada por el ventanal; plano medio del capitán mientras habla; y otra vez general */
  dib(t){const med=t>1.2&&t<6.9,d=med?medio():A.puente,e=d.e,la=.5+.5*Math.sin(t*1.7);
   ventanal(d,(x,y,w,h)=>{estrellas(t,.6,x,y,w,h,150);corriente(t,y+62*e,54*e,.9,x,w);if(!med)f.drawImage(A.manadaV.im,sn(x-20),sn(y-2))});
   f.drawImage(d.im,0,0);dotacion(d,{sentado:0});
   const gx=d.cap[0]+24*e,gy=d.cap[1]-50*e;suma(()=>halo(gx,gy,(30+la*8)*e,'rgba(150,235,255,.6)'));gema(f,gx,gy,6*e,t*.6,{grietas:1,rojaOn:0,caras:CAR});
   tinta('rgb(170,215,255)',.4);luz(.44,[{x:d.cap[0],y:d.cap[1]-102*e,r:340*e,f:.8},{x:gx,y:gy,r:(120+la*14)*e,col:'rgba(150,235,255,.5)',a:.4}])}};

 /* P08 · título: tu nave acelera corriente adentro, entre los leviatanes y las balleneras */
 PL[7]={n:'B1 P08 · Título',son:[[.1,'fx_subida'],[1.6,'fx_golpe_titulo']],dur:8.4,musica:3,ton:[[1.2,()=>canto(.12)],[3,()=>golpe(.35)]],
  pre(){nec('manada',manada);bg();nave(90);ballenera(.7)},
  dib(t){const d=A.manada,nv=nave(90),b=ballenera(.7),cam=200+t*26,X=120+ease(t/8.4)*330,Y=176+Math.sin(t)*2;cielo(60+t*10,50);estrellas(t,6);corriente(t,150,96,1);f.drawImage(d.im,sn(-cam),0);
   for(const[x,y]of[[-60,40],[-140,236]]){const XX=x+t*20;suma(()=>halo(XX,y+b.height/2,14,'rgba(255,150,60,.7)'));f.drawImage(b,sn(XX),sn(y))}
   tobera(X+2,Y+nv.height/2,nv.height*.5,t,1.5);f.drawImage(nv,sn(X),sn(Y));
   luz(.3,[{x:320,y:140,r:460,f:.9}]);
   letras('LA RUTA DEL LEVIATÁN',FW/2,112,40,t,1.6,'#dff4ff',.07);const a=ease((t-3.8)/.8);f.globalAlpha=a;f.textAlign='center';f.fillStyle='#3a6a8a';f.fillRect(FW/2-110,122,220,.34);f.font='8px Silkscreen';f.fillStyle='#9fd8f8';f.fillText('SECTOR I · LA CORRIENTE DE LOS ECOS',FW/2,136);f.globalAlpha=1}};
 return PL}

/* ================= B2 · Final: el Anciano canta ================= */
function planosB2(K){const{f,A,nec,fg,luz,cono,suma,halo,estrellas,motas,paso,gema,motivo,golpe,nota,sacudir,cap,fem,ARTE}=K,{nave,tobera,tobArr,ventanal,dotacion,tinta,letras,cielo}=comunes(K,'cementerio'),{corriente,ballenera,anciano,canto,anillo,CAR}=comunesB(K),PL=[];
 const bg=()=>{CINE.cieloLugar('cementerio');CINE.cieloLugar('eco')},CARF={2:'v',4:'b',5:'f',1:'n',6:'n'};
 /* el corazón late: un resplandor que crece y se encoge. irregular = enfermo */
 const latido=(d,t,irr,fu=1)=>{const p=irr?Math.max(0,Math.sin(t*5.2))*Math.max(0,Math.sin(t*1.9+1))+.3*Math.max(0,Math.sin(t*13)):Math.pow(Math.max(0,Math.sin(t*2.6)),3);suma(()=>{halo(d.cor[0],d.cor[1],90+p*40,`rgba(255,90,110,${(.2+.3*p)*fu})`);halo(d.cor[0]-10,d.cor[1]-14,40+p*20,`rgba(255,200,190,${.3*p*fu})`)});return p};
 const cristales=(d,t,n)=>suma(()=>d.cris.forEach(([x,y,h],i)=>{if(i>=n)return;halo(x,y,h*1.1+Math.sin(t*3+i)*2,'rgba(110,200,255,.5)');f.fillStyle='rgba(220,245,255,.8)';f.fillRect(x-.34,y-h*.3,.67,h*.5)}));
 /* P01 · el arpón de oro, clavado en el corazón */
 PL[0]={n:'B2 P01 · El arpón de oro',son:[[.3,'fx_latido',.8]],dur:6.4,musica:1,ton:[[.2,()=>{for(let i=0;i<5;i++)nota(60+i%2*9,i*1.1,.9,.14,'sawtooth')}]],
  pre(){nec('entrana',entrana)},
  dib(t){const d=A.entrana,p=latido(d,t,1),tr=Math.sin(t*31)*p*1.2;f.drawImage(d.im,0,0);latido(d,t,1);cristales(d,t,3);
   f.drawImage(d.arpon[0],sn(d.apos[0]+tr),sn(d.apos[1]));f.drawImage(d.arpon[1],sn(d.apos[0]+tr),sn(d.apos[1]));
   /* la grieta y los dos puntos dorados de la empuñadura */
   f.strokeStyle='#2a1c08';f.lineWidth=1;f.beginPath();f.moveTo(d.grieta[0]+18+tr,d.grieta[1]-22);f.lineTo(d.grieta[0]+2+tr,d.grieta[1]);f.lineTo(d.grieta[0]+14+tr,d.grieta[1]+18);f.stroke();
   suma(()=>{for(const[x,y]of d.puntos){halo(x+tr,y,10+Math.sin(t*4)*2,'rgba(255,200,90,.9)');f.fillStyle='#fff0c0';f.fillRect(x+tr-1,y-1,2,2)}halo(d.cor[0]-110,d.cor[1]-70,120,'rgba(255,200,90,.16)')});
   motas(t,'160,210,255',50,.5);luz(.46,[{x:d.cor[0]-60,y:d.cor[1]-30,r:260,f:.95},{x:d.cor[0],y:d.cor[1],r:200,col:'rgba(255,90,110,.4)',a:.3+.2*p,f:0}])}};

 /* P02 · se parte: el capitán, pequeño ante el corazón, da el último golpe */
 PL[1]={n:'B2 P02 · Se parte',dur:5.6,musica:1,mudo:[1.5,9],voz:[['b2_narr1',2.4,'voz',{d:2.6}]],son:[[0,'fx_latido',.6],[1.45,'golpeMetal'],[1.5,'tajo']],ton:[[1.5,()=>{nota(2400,0,.3,.12,'square');nota(1200,.02,.5,.1,'triangle')}]],
  pre(){nec('entrana',entrana);fg('cap',1.7)},
  dib(t){const d=A.entrana,C=fg('cap',1.7),rt=t-1.5,roto=rt>0,p=roto?0:latido(d,t,1);f.drawImage(d.im,0,0);if(!roto)latido(d,t,1);cristales(d,t,3);
   const q2=Math.max(0,rt),ca=q2*q2*150;
   f.save();f.translate(d.apos[0]+60,d.apos[1]+50+ca*.7);f.rotate(-q2*.9);f.drawImage(d.arpon[0],-60,-50);f.restore();f.save();f.translate(d.apos[0]+190,d.apos[1]+130+ca*.25);f.rotate(q2*.25);f.drawImage(d.arpon[1],-190,-130);f.restore();
   if(!roto)suma(()=>{for(const[x,y]of d.puntos)halo(x,y,10,`rgba(255,200,90,${.9*(Math.sin(t*20)>0||t<1?1:.3)})`)});
   /* el capitán salta al golpe */
   const sx=d.cor[0]-150,salto=t<1.5?Math.sin(cl((t-.9)/.6)*3.14)*26:0;pisa(f,C[t>.9&&t<1.5?1:0],sx+cl((t-.9)/.6)*26,236-salto,{so:salto?0:.4});
   if(roto&&rt<.5)suma(()=>{halo(d.grieta[0],d.grieta[1],120*(1-rt*2),'rgba(255,240,200,.9)');for(let i=0;i<22;i++){f.fillStyle='#ffe9a8';f.fillRect(d.grieta[0]+Math.cos(i*1.3)*rt*190,d.grieta[1]+Math.sin(i*1.3)*rt*150+rt*rt*220,1.34,1.34)}});if(roto&&rt<.08)sacudir(.5);
   luz(.46,[{x:d.cor[0]-60,y:d.cor[1]-10,r:280,f:.95}])}};

 /* P03 · silencio: el corazón se para un instante, vuelve a latir, lento y regular, y los cristales se encienden uno tras otro */
 PL[2]={n:'B2 P03 · Silencio',amb:null,dur:6,musica:0,mudo:[0,2.2],ton:[[2.3,()=>nota(55,0,.5,.2,'sine')],[3.5,()=>nota(55,0,.5,.2,'sine')],[4.7,()=>nota(55,0,.5,.2,'sine')]],
  pre(){nec('entrana',entrana);fg('cap',1.7)},
  dib(t){const d=A.entrana,C=fg('cap',1.7),vivo=t>2.2,n=vivo?Math.floor((t-2.4)*6):0;f.drawImage(d.im,0,0);if(vivo)latido(d,t-2.2,0,1.2);cristales(d,t,Math.max(vivo?0:2,n));
   pisa(f,C[0],d.cor[0]-124,236,{fl:t>1&&t<2.2});motas(t,'160,220,255',60,vivo?.7:.3);
   luz(vivo?.4:.62,[{x:d.cor[0],y:d.cor[1],r:260,f:.9},...d.cris.slice(0,Math.max(0,n)).map(([x,y,h])=>({x,y,r:h*3,col:'rgba(110,200,255,.5)',a:.4,f:.7}))])}};

 /* P04 · canta: fuera, en el Cementerio, el Anciano abre la boca y el canto se ve */
 PL[3]={n:'B2 P04 · Canta',son:[[1.6,'fx_canto'],[8.6,'fx_canto',.6]],dur:12.6,musica:0,voz:[['b2_narr2',6.6,'voz',{d:5}]],ton:[[1.6,()=>canto(.16)],[4.4,()=>canto(.16)],[7.4,()=>canto(.14)],[10,()=>canto(.14)]],
  pre(){nec('cementerio',cementerio);bg();anciano(2.3);nec('anc2',()=>tinte(anciano(2.3),'#0a1420',.3))},
  dib(t){const d=A.cementerio,an=A.anc2,cam=130+Math.sin(t*.1)*10,[cx0,cy]=d.centro,cx=cx0-cam,ret=Math.max(0,Math.sin(t*14))*(t<1.4?1:0)*2,vib=t>1.6?Math.sin(t*40)*.5:0;cielo(30,40);estrellas(t,.3);
   f.drawImage(d.im,sn(-cam),sn(vib));f.drawImage(an,sn(cx-an.width/2+ret),sn(cy-an.height/2));
   /* los cien arpones del lomo */
   f.strokeStyle='#2a2420';f.lineWidth=.8;for(let i=0;i<26;i++){const a=i*.41+1,r=30+h2(i,3)*50;f.beginPath();f.moveTo(cx+Math.cos(a)*r*.8,cy+Math.sin(a)*r*.5);f.lineTo(cx+Math.cos(a)*(r+14),cy+Math.sin(a)*(r+14)*.5-8);f.stroke()}
   for(let i=0;i<4;i++){const e=t-1.6-i*2.8;if(e>0&&e<7)anillo(cx,cy+18,e*90,(1-e/7)*.9)}
   suma(()=>halo(cx,cy+18,50+Math.sin(t*3)*6,`rgba(150,235,255,${t>1.6?.6:0})`));
   f.drawImage(d.fg,0,0,320,FH,sn(-ease(t/12.6)*30),0,320,FH);f.drawImage(d.fg,320,0,320,FH,sn(320+ease(t/12.6)*30),0,320,FH);
   luz(.52-cl((t-1.6)/3)*.22,[{x:cx,y:cy,r:200+cl((t-1.6)/4)*320,f:.9}])}};

 /* P05 · los que escuchan: los Cantores, Ámbar y la manada */
 PL[4]={n:'B2 P05 · Los que escuchan',amb:'amb_eco',dur:7.6,musica:0,son:[[2.5,'fx_radio',.6],[5,'fx_canto',.7],[4.6,'click']],ton:[[.2,()=>canto(.12)],[3,()=>canto(.1)],[5.2,()=>canto(.14)]],
  pre(){nec('templo',templo);nec('puenteBall',puenteBall);nec('manada',manada);bg();nec('cantores',()=>figura(SOB(PER_CANTOR(0)),36,CH2,2.4,FIG2[2]));nec('salm',()=>{const k=1.7,im=raster(Math.ceil(32*k),Math.ceil(30*k),SCN(SOB(BUSTO({piel:'#b98a6a',pelo:'#c8c0d0',fem:1,ropa:'#4a3a5a',ropa2:'#32283e',cuello:'#c8a040',som:'capucha',somC:'#6a5a7a'})),k));return im});nec('ambar',()=>figura(SOB(PER_AMBAR(0)),...NUEVO2.ambar.slice(0,2),2.2,{ax:18*ESC_AMBAR,ay:(37.2+9)*ESC_AMBAR,an:14}))},
  dib(t){if(t<2.5){/* 1 · los fieles caen de rodillas; Madre Salmodia, de pie, cierra los ojos */
    const d=A.templo,C=A.cantores,ar=ease((t-.5)/.5);f.drawImage(d.im,0,0);for(let i=0;i<8;i++){const x=70+i*72+(i>3?40:0);pisa(f,C,x,d.suelo+(i%2)*8,{dy:ar*22,rec:d.suelo+(i%2)*8+1,fl:i>3})}
    /* de pie: el busto sobre su hábito, que cae hasta el suelo */f.fillStyle='#0f0e16';f.beginPath();f.moveTo(299,d.suelo-62);f.lineTo(341,d.suelo-62);f.lineTo(349,d.suelo+1);f.lineTo(291,d.suelo+1);f.fill();f.fillStyle='#3a2e48';f.beginPath();f.moveTo(300,d.suelo-62);f.lineTo(340,d.suelo-62);f.lineTo(347,d.suelo);f.lineTo(293,d.suelo);f.fill();f.fillStyle='#2a2036';f.fillRect(318,d.suelo-60,4,60);f.fillStyle='#c8a040';f.fillRect(300,d.suelo-34,40,1.34);f.fillStyle='rgba(4,3,9,.4)';f.beginPath();f.ellipse(320,d.suelo+1,30,3,0,0,6.283);f.fill();f.drawImage(A.salm,sn(320-A.salm.width/2),sn(d.suelo-56-A.salm.height));
    K.suma(()=>halo(320,110,200,'rgba(150,235,255,.2)'));luz(.36,[{x:320,y:130,r:340,f:.85},{x:320,y:170,r:90,f:1}])}
   else if(t<5){/* 2 · Ámbar oye el canto por la radio, sin querer, y la apaga */
    const d=A.puenteBall,[vx,vy,vw,vh]=d.vent,ap=t>4.6;f.save();f.beginPath();f.rect(vx,vy,vw,vh);f.clip();f.fillStyle='#04050b';f.fillRect(vx,vy,vw,vh);estrellas(t,4,vx,vy,vw,vh,120);f.restore();f.drawImage(d.im,0,0);pisa(f,A.ambar,300,d.suelo+2,{fl:1});
    f.fillStyle='#1c1816';f.fillRect(210,196,34,18);f.fillStyle=ap?'#3a1a10':'#ffb35a';f.fillRect(236,200,4,4);if(!ap)K.suma(()=>{halo(238,202,20,'rgba(150,235,255,.5)');for(let i=0;i<3;i++){const e=((t*1.4+i/3)%1);f.strokeStyle=`rgba(150,235,255,${.6*(1-e)})`;f.lineWidth=.67;f.beginPath();f.arc(227,196,6+e*30,-2.4,-.7);f.stroke()}});
    luz(.4,[{x:64,y:172,r:240,col:'rgba(255,150,60,.5)',a:.4,f:.9},{x:300,y:160,r:150,f:.7}])}
   else{/* 3 · la manada, llegando al cementerio, contesta al canto */
    const d=A.manada,u=t-5;cielo(100,50,'eco');estrellas(t,1);corriente(t,150,90,.7);f.drawImage(d.im,sn(-420-u*14),0);d.ojos.forEach(([x,y],i)=>{const e=u-i*.22;if(e>0)anillo(x-420-u*14,y,e*50,Math.max(0,1-e/2.2)*.7,.6)});luz(.3,[{x:320,y:140,r:460,f:.92}])}}};

 /* P06 · te devuelve al vacío: la nave, ante uno de los cuatro ojos */
 PL[5]={n:'B2 P06 · Te devuelve',son:[[.4,'fx_paso_nave',.6]],dur:8.4,musica:1,voz:[['b2_narr3',2,'voz',{d:3.4}]],ton:[[.6,()=>canto(.1)]],
  pre(){nec('ojoG',ojoGrande);nave(120)},
  dib(t){const d=A.ojoG,nv=nave(120),k=ease(t/5),X=lerp(520,150,k),Y=lerp(60,170,k)+Math.sin(t)*2,par=ease((t-6.2)/.25)*(1-ease((t-6.6)/.3));f.drawImage(d.im,sn(Math.sin(t*.3)*3),0);
   /* la pupila la sigue; un parpadeo lento */
   suma(()=>halo(d.c[0],d.c[1],150,'rgba(120,230,255,.18)'));if(par>0){f.fillStyle='#3a444e';f.fillRect(0,0,FW,d.c[1]*par+10);f.fillRect(0,FH-(FH-d.c[1])*par-10,FW,FH)}
   suma(()=>{for(let i=0;i<30;i++){const e=((t*.3+i/30)%1);f.fillStyle=`rgba(200,240,255,${.5*(1-e)})`;f.fillRect(sn(lerp(560,X+60,e)+Math.sin(i*2.1)*20),sn(lerp(40,Y+20,e)+Math.cos(i*1.7)*14),8,.34)}});
   tobera(X+2,Y+nv.height/2,nv.height*.5,t,.3);f.drawImage(nv,sn(X),sn(Y));luz(.34,[{x:d.c[0],y:d.c[1],r:330,f:.9},{x:X+60,y:Y+20,r:110,f:.6}])}};

 /* P07 · el fragmento del Eco: una esquirla de cristal cruza el ventanal y se funde con la carta */
 PL[6]={n:'B2 P07 · El fragmento del Eco',amb:'amb_puente',son:[[.3,'fx_cristal',.5],[4.6,'fx_fragmento']],dur:10.4,musica:2,voz:[['b2_narr4',5.4,'voz',{d:4.2}]],ton:[[4.8,()=>{motivo(.1);canto(.1)}]],
  pre(){const d=nec('puente',puente);for(const n of['cap','triA','triB'])fg(n,d.k);nec('cementerioV',()=>cementerio(.7));anciano(1.1)},
  dib(t){const d=A.puente,gx=d.cap[0]+24,gy=d.cap[1]-50,k=ease(t/4.6),fl=ease((t-4.6)/.3)*(1-ease((t-5)/1.6)),hecho=t>4.6,ex=lerp(d.vent[0]+250,gx,k),ey=lerp(d.vent[1]+44,gy,k)-Math.sin(k*3.14)*24;
   ventanal(d,(x,y,w,h)=>{estrellas(t,.3,x,y,w,h,150);f.drawImage(A.cementerioV.im,sn(x-65),sn(y-45));const an=anciano(1.1);f.drawImage(an,sn(x+250-an.width/2),sn(y+52-an.height/2))});
   f.drawImage(d.im,0,0);dotacion(d,{sentado:0});
   /* la esquirla, con su estela */
   if(!hecho){suma(()=>{for(let i=1;i<9;i++){const kk=ease(Math.max(0,t-i*.05)/4.6);halo(lerp(d.vent[0]+250,gx,kk),lerp(d.vent[1]+44,gy,kk)-Math.sin(kk*3.14)*24,6,`rgba(170,245,255,${.3*(1-i/9)})`)}halo(ex,ey,22,'rgba(200,250,255,.8)')});f.save();f.translate(ex,ey);f.rotate(t*2);f.fillStyle='#0f0e16';f.beginPath();f.moveTo(0,-7);f.lineTo(3.4,0);f.lineTo(0,7);f.lineTo(-2.4,0);f.fill();f.fillStyle='#b4f0f4';f.beginPath();f.moveTo(0,-6);f.lineTo(2.4,0);f.lineTo(0,6);f.lineTo(-1.6,0);f.fill();f.restore()}
   const la=.5+.5*Math.sin(t*2);suma(()=>halo(gx,gy,(hecho?44:26)+la*8,'rgba(170,245,255,.7)'));gema(f,gx,gy,7,t*.6,{grietas:hecho?.6:1,rojaOn:0,caras:CARF});
   if(fl>0){f.fillStyle=`rgba(235,252,255,${fl*.92})`;f.fillRect(0,0,FW,FH)}
   tinta('rgb(170,225,255)',.4);luz(.44,[{x:320,y:140,r:340,f:.8},{x:gx,y:gy,r:140+la*14+(hecho?80:0),col:'rgba(170,245,255,.55)',a:.45}])}};

 /* P08 · Salmodia, por holograma: el cementerio es solo la antesala */
 PL[7]={n:'B2 P08 · Salmodia',amb:'amb_puente',dur:9.6,musica:1,voz:[['b2_sal_'+(fem?'f':'m'),1,'salm',{d:7.4}]],son:[[.4,'fx_holo_on']],
  pre(){const d=nec('puente',puente);for(const n of['cap','triA','triB'])fg(n,d.k);nec('cementerioV',()=>cementerio(.7));nec('salmH',()=>{const k=3.2,im=raster(Math.ceil(32*k),Math.ceil(30*k),SCN(SOB(BUSTO({piel:'#b98a6a',pelo:'#c8c0d0',fem:1,ropa:'#4a3a5a',ropa2:'#32283e',cuello:'#c8a040',som:'capucha',somC:'#6a5a7a'})),k)),c=tinte(im,'#7ad8ff',.55),x=c.getContext('2d');x.globalCompositeOperation='destination-out';for(let y=0;y<c.height;y+=1.34){x.fillStyle='rgba(0,0,0,.4)';x.fillRect(0,y,c.width,.45)}return c})},
  dib(t){const d=A.puente,en=ease((t-.4)/.5),hx=250,hy=236,S=A.salmH,pan=ease((t-5)/3),par=Math.sin(t*23)>.9?.6:1;
   ventanal(d,(x,y,w,h)=>{estrellas(t,.3,x,y,w,h,150);f.drawImage(A.cementerioV.im,sn(x-210+pan*140),sn(y-47));
    /* más allá de los últimos huesos, una zona donde no se ve ninguna estrella */
    const g=f.createRadialGradient(x+w*.78,y+h*.4,4,x+w*.78,y+h*.4,90);g.addColorStop(0,`rgba(0,0,0,${pan})`);g.addColorStop(1,'rgba(0,0,0,0)');f.fillStyle=g;f.fillRect(x,y,w,h)});
   f.drawImage(d.im,0,0);dotacion(d);
   suma(()=>{cono(hx,hy+20,-1.57,.42,130,`rgba(120,210,255,${.07*en})`);halo(hx,hy+20,24,`rgba(120,210,255,${.7*en})`)});f.globalAlpha=.9*en*par;f.drawImage(S,sn(hx-S.width/2),sn(hy-S.height));f.globalAlpha=1;
   tinta('rgb(170,215,255)',.4*en);luz(.4,[{x:320,y:150,r:320,f:.85},{x:hx,y:hy-50,r:150,col:'rgba(120,210,255,.6)',a:.4*en,f:en}])}};

 /* P09 · el hueco: entre los esqueletos, un sitio vacío con la forma exacta de un leviatán */
 PL[8]={n:'B2 P09 · El hueco',son:[[6,'fx_cristal',.4]],dur:9.6,musica:0,voz:[['b2_narr5',1.6,'voz',{d:7.4}]],
  pre(){nec('panteon',panteon);bg();nave(60)},
  dib(t){const d=A.panteon,nv=nave(60),k=ease(t/6.4),cam=k*(d.hueco[0]-FW/2),la=.5+.5*Math.sin(t*1.6);cielo(40+cam*.15,50);estrellas(t,.4);f.drawImage(d.im,sn(-cam),0);
   const X=60+cam*.22+t*12,Y=148;tobera(X+2,Y+nv.height/2,nv.height*.5,t,.5);f.drawImage(nv,sn(X),sn(Y));
   suma(()=>halo(d.hueco[0]-cam,d.hueco[1],100,`rgba(200,240,255,${.1*k+.06*la*k})`));motas(t,'220,240,255',50,.5);
   luz(.4,[{x:320,y:140,r:420,f:.85},{x:d.hueco[0]-cam,y:d.hueco[1],r:160,f:.6*k}])}};

 /* P10 · el capitán mira el hueco por el ventanal */
 PL[9]={n:'B2 P10 · El capitán',amb:'amb_puente',dur:5.4,musica:1,voz:[['b2_cap',.8,'cap',{d:3.8}]],
  pre(){nec('capCaraB',()=>{const k=13,im=raster(CW2*k,21*k,SCN(SOB(capArte2(cap,0,undefined,'base')),k)),[c2,g]=cv2(im.width,im.height);g.drawImage(im,0,0);g.globalCompositeOperation='source-atop';const gr=g.createLinearGradient(0,40,0,im.height);gr.addColorStop(0,'rgba(8,10,20,.5)');gr.addColorStop(.55,'rgba(30,70,90,.35)');gr.addColorStop(1,'rgba(150,235,255,.5)');g.fillStyle=gr;g.fillRect(0,0,im.width,im.height);return c2})},
  dib(t){const k=13,z=ease(t/5.4)*6,X=FW/2-5-17.4*k,Y=14-z,gl=.6+.4*Math.sin(t*2);f.fillStyle='#05070c';f.fillRect(0,0,FW,FH);estrellas(t,.3);
   f.fillStyle='#10141c';f.fillRect(96,0,12,FH);f.fillRect(530,0,12,FH);suma(()=>halo(FW/2,FH+60,300,'rgba(150,235,255,.3)'));f.drawImage(A.capCaraB,sn(X),sn(Y+Math.sin(t*1.3)*.8));
   f.fillStyle=`rgba(190,245,255,${gl})`;for(const ux of[17.84,20])f.fillRect(sn(X+1+ux*k-1.4),sn(Y+1+9*k+Math.sin(t*1.3)*.8),2.8,2.8);
   luz(.5,[{x:FW/2+30,y:330,r:330+gl*14,col:'rgba(150,235,255,.7)',a:.5},{x:FW/2,y:120,r:190,f:.8}])}};

 /* P11 · cierre: la nave se aleja; detrás, el Anciano sigue cantando */
 PL[10]={n:'B2 P11 · Cierre',son:[[.4,'fx_canto',.7],[8.2,'fx_golpe_titulo',.7]],dur:8.4,musica:3,ton:[[.4,()=>canto(.14)],[3.6,()=>canto(.14)]],
  pre(){nec('cementerio',cementerio);bg();anciano(1.5);nave(100,'arr')},
  dib(t){const d=A.cementerio,an=anciano(1.5),nv=nave(100,'arr'),cam=130,cx=d.centro[0]-cam,cy=96,Y=150+t*6;cielo(30,40);estrellas(t,.3);f.drawImage(d.im,sn(-cam),sn(-30-t*2));f.drawImage(an,sn(cx-an.width/2),sn(cy-an.height/2-t*2));
   for(let i=0;i<3;i++){const e=t-.4-i*2.8;if(e>0&&e<7)anillo(cx,cy+10-t*2,e*90,(1-e/7)*.9)}
   tobArr(FW/2,Y+nv.height-4,nv.width*.5,t,1.2);f.drawImage(nv,sn(FW/2-nv.width/2),sn(Y));
   luz(.3,[{x:cx,y:cy,r:440,f:.9}]);const ng=ease((t-7.4)/1);if(ng>0){f.fillStyle=`rgba(0,0,0,${ng})`;f.fillRect(0,0,FW,FH)}}};
 return PL}

/* ================= registro ================= */
const TEX=fem=>({b1_narr1:'Más allá de la Frontera, la Carta del Vacío guarda un eco frío…',b1_narr2:'…el canto del Leviatán que duerme. Y ese canto apunta a la migración.',
 b1_narr3:'Por la Corriente de los Ecos nadan los leviatanes moribundos, camino de su cementerio.',b1_narr4:'Detrás de ellos, siempre, van los balleneros.',b1_cap:'Si los leviatanes saben adónde van, nosotros también. Seguid la corriente.',
 b2_narr1:'El arpón de oro se parte.',b2_narr2:'El Anciano deja de gritar y, por primera vez en siglos, canta.',b2_narr3:'Te devuelve al vacío con suavidad.',b2_narr4:'La Carta del Vacío arde: el fragmento del Eco se funde con ella.',
 b2_sal_m:'El cementerio es solo la antesala, capitán. Más allá duerme el Arca, sellada hasta que reúnas los tres fragmentos.',b2_sal_f:'El cementerio es solo la antesala, capitana. Más allá duerme el Arca, sellada hasta que reúnas los tres fragmentos.',
 b2_narr5:'Al marcharte ves un hueco entre los huesos: un leviatán que debería estar aquí y no está. El que duerme en la Frontera.',b2_cap:'Uno que no quiso morir. Ya iremos a saludarlo.'});
const QU={salm:['Madre Salmodia · holograma','#7ad8ff']};
/* enganche en el juego: apertura y final de la campaña del Leviatán */
if(typeof CAMP_DATOS!=='undefined'&&CAMP_DATOS.leviatan)Object.assign(CAMP_DATOS.leviatan,{cineInicio:'b1',cineFinal:'b2'});
/* piezas que usan otras películas (el leviatán dormido sale en E1) */
CINE.B={pintaLev,durmiente};
Object.assign(CINE.PELIS,{b1:K=>({planos:planosB1(K),textos:TEX(K.fem),quien:QU,amb:null,ambC:'amb_eco'}),b2:K=>({planos:planosB2(K),textos:TEX(K.fem),quien:QU,amb:null,ambC:'amb_cementerio'})});
})();
