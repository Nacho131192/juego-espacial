/* La Sombra del Leviatán: cinemáticas A2 «Soltar amarras» y A3 «La carta se agrieta» (campaña de Ojo Rojo)
   Usan el motor de cine-base.js y el reproductor de cine-a1.js: cinematicaPeli('a2a'|'a2b'|'a2'|'a3', cb).
   A2 tiene dos partes (a2a antes del combate con los cazas, a2b después); 'a2' las reproduce seguidas.
   Guion: docs/guion/01-ojo-rojo.md. Las voces están en audio/voces/cine2 (herramientas/voces_cine2.py). */
(()=>{
const{FW,FH,cl,lerp,ease,rep,azar,h2,ruido,fbm,rampa,tono,q,Lam,chapa,rejilla,liso,U,figura,tinte,figTinte,sn,pisa,D}=CINE;
const FRI=[150,190,255],ROJ=[255,70,60],CIA=[92,225,255];

/* ================= decorados ================= */
/* El puente del carguero. Alzado: s = 50 px/m (una persona, 87,5 px). Ventanal de 8,3 × 2 m, transparente: lo de fuera
   lo pinta cada plano. El primer término (brazos del sillón, consolas) tapa de cintura para abajo a quien está en su puesto. */
/* vis=[ox,oy,e]: el mismo puente visto más de cerca (plano medio). Cada punto se calcula en las coordenadas del plano general y las piezas
   se rasterizan ya a su tamaño: no es una ampliación del dibujo. Lo que devuelve (ventanal, puestos, escala k) va en píxeles de esa vista. */
const puente=(vis=[0,0,1])=>{const[ox,oy,e]=vis,vw=Q=>e===1&&!ox&&!oy?Q:SCN(T(Q,-ox,-oy),e),px=x=>(x-ox)*e,py=y=>(y-oy)*e,s=50,yT=40,yS=212,V=[112,52,416,100],L=new Lam(FW,FH),mW=chapa('#2a303c',{pw:54,ph:58,s:71,rem:2,oxi:.25}),mF=rejilla('#23272f',{pw:44,ph:9}),rT=rampa('#171a22');
 L.rect(0,0,FW,FH,(Xs,Ys,i,j)=>{const X=ox+Xs/e,Y=oy+Ys/e;
  if(Y<yT){const u=X%106;let t=.3+Y/yT*.28+(fbm(X*.05,Y*.2)-.5)*.16;if(u<8)t-=.12;else if(u<9.2)t+=.16;return q(rT,t,i,j)}
  if(Y<yS)return(X>V[0]&&X<V[0]+V[2]&&Y>V[1]&&Y<V[1]+V[3])?null:mW(X,Y,i,j);
  return mF(X,44*Math.log(1+(Y-yS)/22),i,j,(Y-yS)/66*.06)});
 L.sdeg(0,py(yT),FW,20*e,'arr',.8).sdeg(0,py(yS),FW,9*e,'arr',.9);
 const P=[],DD=[],x0=V[0],y0=V[1],x1=V[0]+V[2],y1=V[1]+V[3];
 /* marco del ventanal con dos parteluces, conductos y fluorescentes */
 P.push(['r',x0-9,y0-9,V[2]+18,9,GM2,{rr:0}],['r',x0-9,y1,V[2]+18,7,GM2,{rr:0}],['r',x0-9,y0-9,9,V[3]+16,GM2,{rr:0}],['r',x1,y0-9,9,V[3]+16,GM2,{rr:0}],['r',x0+136,y0,6,V[3],GM3,{rr:0}],['r',x0+274,y0,6,V[3],GM3,{rr:0}],
  ['r',0,28,FW,5,'#5a5038',{rr:0}],['r',0,35,FW,2.6,'#3c4a5c',{rr:0}],...[150,490].flatMap(x=>[['r',x-22,yT-1,44,5,'#3a3f4c'],['r',x-18,yT+3,36,2.4,'#cfe6ff',{glow:1}]]));
 for(let i=0;i<22;i++)DD.push(['e',x0-4.5,y0+i*5,.8,.8,'#7a8096',.9],['e',x1+4.5,y0+i*5,.8,.8,'#7a8096',.9]);for(let i=0;i<40;i++)DD.push(['e',x0+i*10.6,y0-4.5,.8,.8,'#7a8096',.9]);
 DD.push(['r',x0-9,y0-9,V[2]+18,.7,'#7a7d86',1],['r',x0+136,y0,.8,V[3],'#5a5f6c',.9],['r',x0+274,y0,.8,V[3],'#5a5f6c',.9]);
 /* consola corrida bajo el ventanal: tablero inclinado con pantallas, y frente con trampillas */
 P.push(['p',[98,160,542,160,550,178,90,178],'#3a4152'],['r',90,178,460,34,'#262b37',{rr:0}],...rep(7,i=>['r',112+i*61,163,46,11,'#0b151c',{rr:1}]),...rep(8,i=>['r',96+i*57,184,50,22,i%2?'#2c3240':'#293039']));
 for(let i=0;i<7;i++){const x=114+i*61,c=i%3===1?'#ffb35a':'#5ce1ff',c2=i%3===1?'#8a5a2a':'#2a7a94';DD.push(['r',x,165,10+i%4*5,.7,c,1],['r',x,167.4,30,.7,c2,1],['r',x,169.8,18+i%3*6,.7,c2,1],['r',x+36,165,4,6,i%2?'#5cff9a':'#ff4d6d',.9])}
 DD.push(['r',98,160,444,.7,'#6a7088',1],...rep(8,i=>[['r',100+i*57,188,10,1,'#c9a227',.8],['e',140+i*57,202,1.2,1.2,'#6a7088',.9]]),...rep(30,i=>['r',104+i*14.6,174.6,5,1.6,['#8a90a4','#ff4d6d','#ffd34d','#5cff9a'][i%4],.8]));
 /* pared izquierda: pantalla de navegación; pared derecha: indicadores, tuberías y extintor */
 P.push(['r',16,66,76,58,GM3,{rr:3}],['r',21,71,66,48,'#08131a',{rr:1}],['r',24,134,60,40,'#2c3240'],['r',30,140,22,28,'#232832'],['r',56,140,22,28,'#232832'],
  ['r',552,62,72,70,GM3,{rr:3}],...rep(4,i=>['e',572+(i%2)*32,82+(i>>1)*30,11,11,'#0b151c']),['r',606,140,7,72,'#5a5038',{rr:0}],['r',596,140,5,72,'#3c4a5c',{rr:0}],['r',560,150,11,28,'#a02a2a',{rr:3}],['r',563,145,5,6,GM2]);
 DD.push(...rep(6,i=>['l',21,75+i*8,87,75+i*8,.4,'#12333e',.4]),...rep(8,i=>['l',25+i*8,71,25+i*8,119,.4,'#12333e',.4]),['e',54,95,14,10,'#1c6a7c',.5],['e',54,95,7,5,'#2a9ab4',.6],['r',70,84,2,2,'#ff4d6d',1],['r',38,106,2,2,'#5cff9a',1],['l',54,95,70,85,.5,'#ffd34d',.9],
  ...rep(4,i=>{const cx=572+(i%2)*32,cy=82+(i>>1)*30,a=-2.2+i*.9;return[['e',cx,cy,9,9,'#12333e',.4],['l',cx,cy,cx+Math.cos(a)*7,cy+Math.sin(a)*7,.7,i===2?'#ff4d6d':'#5ce1ff',1]]}),['r',16,66,76,.7,'#6a6d76',1],['r',552,62,72,.7,'#6a6d76',1],['r',562,156,2,16,'#e06a6a',.9]);
 /* el sillón del capitán: respaldo alto y columna (lo de delante va en el primer término) */
 P.push(['r',298,150,44,66,'#5a2028',{rr:7}],['r',304,156,32,40,'#6a2a32',{rr:4}],['r',313,214,14,20,GM3,{rr:0}],['e',320,236,20,4,GM2]);DD.push(...rep(6,i=>['e',310+(i%3)*10,166+(i/3|0)*14,.9,.9,'#3a1218',.2]),['r',298,150,44,.8,'#8a3a44',1]);
 L.piezas(vw([...P,...DT(DD)]));L.selip(px(320),py(238),26*e,3.4*e);
 const lamps=[[150,44,170,.85,FRI],[490,44,170,.85,FRI],[320,172,190,.5,CIA],[54,95,60,.6,CIA],[588,96,60,.5,CIA]].map(l=>[px(l[0]),py(l[1]),l[2]*e,l[3],l[4]]);L.luz(lamps,.36,{ap:1.05});
 /* primer término: brazos y asiento del sillón, las dos consolas de la tripulación y el plinto donde se deja la carta */
 const F2=new Lam(FW,FH),Q=[],E=[];
 Q.push(['r',290,198,11,30,'#4a1a22',{rr:3}],['r',339,198,11,30,'#4a1a22',{rr:3}],['r',299,214,42,14,'#4a1a22',{rr:3}],['r',288,196,15,5,GM2,{rr:2}],['r',337,196,15,5,GM2,{rr:2}]);
 for(const x of[176,470]){Q.push(['p',[x-30,206,x+30,206,x+34,218,x-34,218],'#3a4152'],['r',x-34,218,68,34,'#262b37',{rr:0}],['r',x-22,208,44,8,'#0b151c',{rr:1}]);E.push(['r',x-20,209.6,14,.7,'#5ce1ff',1],['r',x-20,212,30,.7,'#2a7a94',1],['r',x+12,209.6,6,4,'#ffb35a',.9],['r',x-30,206,60,.7,'#6a7088',1],['r',x-28,226,18,1,'#c9a227',.8])}
 Q.push(['r',380,214,26,30,'#2c3240',{rr:1}],['p',[376,208,410,208,406,214,380,214],'#454c5e'],['e',393,209,8,2,'#0b151c']);E.push(['e',393,209,5,1.2,'#2a7a94',.8],['r',376,208,34,.7,'#6a7088',1]);
 F2.piezas(vw([...Q,...DT(E)]));F2.luz(lamps,.36,{ap:1.05});
 return{im:L.fin(),fg:F2.fin(),s:s*e,e,k:2.5*e,vent:[px(V[0]),py(V[1]),V[2]*e,V[3]*e],cap:[px(320),py(242)],trip:[[px(176),py(240)],[px(470),py(240)]],carta:[px(393),py(186)],lamps}};

/* Las amarras, muy de cerca: el casco del carguero, las dos bitas y, aparte, el garfio. s ≈ 90 px/m: cada garfio mide 1,3 m. */
const amarras=hull=>{const Fo=new Lam(FW,FH),mB=liso('#0f131b',{gr:.34,s:4}),Ca=new Lam(FW,FH),mC=chapa(hull,{pw:118,ph:64,s:5,rem:2,oxi:.5});
 Fo.rect(0,0,FW,FH,(X,Y,i,j)=>mB(X,Y,i,j,-Y/FH*.1));
 Fo.piezas([['r',0,30,FW,10,'#1c212c',{rr:0}],['r',0,96,FW,6,'#1a1e28',{rr:0}],...rep(9,i=>['r',40+i*70,-4,8,110,'#161a23',{rr:0}]),...DT([...rep(26,i=>['r',14+i*24.6,58+(i%3)*9,3,1.6,i%5?'#ffb35a':'#ff5a4a',.9]),...rep(9,i=>['r',40+i*70,-4,1,110,'#2c3444',.9])])]);
 Fo.luz([[320,60,300,.6,FRI]],.4);
 const ye=X=>172-X*.03;Ca.pol([0,ye(0),FW,ye(FW),FW,FH,0,FH],(X,Y,i,j)=>mC(X,Y-ye(X)+6,i,j));
 const P=[['p',[0,ye(0)-5,FW,ye(FW)-5,FW,ye(FW)+5,0,ye(0)+5],tono(hull,-.12)]],DD=[['l',0,ye(0)-5,FW,ye(FW)-5,.8,tono(hull,.2),1]],BIT=[[196,ye(196)-6],[452,ye(452)-6]];
 for(const[x,y]of BIT){P.push(['r',x-30,y-4,60,12,GM2,{rr:3}],['r',x-8,y-20,16,18,GM3,{rr:3}],['r',x-16,y-24,32,7,GM2,{rr:3}]);DD.push(['r',x-30,y-4,60,.8,'#8a8d96',1],...rep(4,i=>['e',x-22+i*14.6,y+3,1.6,1.6,'#9da0a8',.9]))}
 for(let i=0;i<9;i++)DD.push(['p',[40+i*70,ye(40+i*70)+12,56+i*70,ye(56+i*70)+12,44+i*70,ye(44+i*70)+30,28+i*70,ye(28+i*70)+30],'#c9a227',.8]);
 Ca.piezas([...P,...DT(DD)]);Ca.luz([[196,150,150,.9],[452,150,150,.9]],.4);
 /* el garfio: caña, uña y argolla. Su punto de giro es la argolla, en (40,14) */
 const G=cv2(80,130),c='#7a6a44';G[1].drawImage(raster(80,130,[['e',40,14,13,13,c],['e',40,14,6.4,6.4,'#0f131b'],['l',40,26,40,92,13,c],['l',40,92,62,110,13,c],['l',62,110,68,84,11,c],['p',[62,80,74,80,68,68],c],
  ...DT([['l',36,28,36,90,1.2,tono(c,.2),1],['l',44.5,30,44.5,90,1,tono(c,-.2),.2],['e',40,14,13,13,tono(c,.14),.8],['e',40,14,10,10,c,.5],...rep(5,i=>['l',34,36+i*12,46,40+i*12,.8,tono(c,-.22),.2]),['e',40,60,2.4,2.4,'#b8a060',.9]])]),-1,-1);
 return{fondo:Fo.fin(),casco:Ca.fin(),garfio:G[0],bitas:BIT,de:[[60,-20],[590,-20]]}};

/* una roca suelta, sombreada con la luz arriba a la izquierda */
const roca=(L,cx,cy,rx,ry,sd,rp,osc=0)=>{const Hh=(x,y)=>{const u=(x-cx)/rx,v=(y-cy)/ry,e=1-u*u-v*v+(fbm(x*.9/Math.sqrt(rx)+sd,y*.9/Math.sqrt(rx))-.5)*.8;return e<=0?-1:Math.sqrt(Math.min(1,e))*rx*.55+fbm(x*.12+sd,y*.12)*rx*.2};
 L.zona(cx-rx*1.5,cy-ry*1.5,cx+rx*1.5,cy+ry*1.5,(X,Y,i,j)=>{const h=Hh(X,Y);if(h<0)return null;const a=Hh(X+.6,Y),b=Hh(X,Y+.6),dx=a<0?-3:(a-h)/.6,dy=b<0?-3:(b-h)/.6,n=1/Math.sqrt(dx*dx+dy*dy+1);
  return q(rp,.14+.62*Math.max(0,(dx*.55+dy*.62+.56)*n)-osc+(ruido(X*1.3,Y*1.3)-.5)*.06,i,j)})};
/* el Cinturón de Kessa: un campo de asteroides en tres términos */
const cinturon=()=>{const rnd=azar(77),L=new Lam(FW,FH),rp=rampa('#4a444c'),rp2=rampa('#5a4c44'),Fg=new Lam(FW,FH),rp3=rampa('#1c1a22');
 for(let i=0;i<90;i++){const u=rnd(),x=rnd()*FW,y=70+(x/FW)*-30+(rnd()-.5)*(60+u*90)+u*40,r=1.6+rnd()*rnd()*9;roca(L,x,y,r,r*(.6+rnd()*.4),i*7.3,rnd()<.3?rp2:rp,.14)}
 for(const[x,y,r,k]of[[130,96,30,.7],[250,60,20,.8],[372,104,44,.62],[476,70,26,.75],[560,120,36,.7],[60,150,22,.8],[610,54,18,.8]])roca(L,x,y,r,r*k,x*.37,rp,.04);
 L.luz([[420,40,360,.7,FRI]],.5);
 for(const[x,y,r,k]of[[-20,250,96,.7],[640,236,110,.62],[300,330,120,.5]])roca(Fg,x,y,r,r*k,x*.21+9,rp3,.1);
 return{im:L.fin(),fg:Fg.fin()}};

/* ================= herramientas comunes a las dos películas ================= */
function comunes(K,lugar='kessa'){const{f,A,nec,fg,suma,halo,estrellas,gira90,cap}=K;
 /* la nave del jugador vista desde arriba, de largo `lg` píxeles. dir: 'der' morro a la derecha, 'arr' morro arriba */
 const nave=(lg,dir='der')=>nec('nave:'+lg+dir,()=>{const NV=P.nave||{},sh=SHIPS.find(x=>x.id===NV.id)||SHIPS[0],[w,h]=tamNave(sh),kk=lg/h,im=raster(Math.ceil(w*kk),Math.ceil(h*kk),SCN(shipP(NV.up||{canon:1,torretas:0,motor:1,escudo:0,blindaje:0,garfio:0},sh,NV.salas),kk));return dir==='der'?gira90(im):im});
 const casco=()=>(SHIPS.find(x=>x.id===(P.nave||{}).id)||SHIPS[0]).hull||'#74777f';
 /* fuego azul de las toberas, detrás de una nave que mira a la derecha (x,y = centro de la popa) */
 const tobera=(x,y,an,t,fu=1)=>suma(()=>{for(const d of[-.3,.3]){const Y=y+d*an,l2=(18+Math.sin(t*31+d*9)*4)*fu;f.fillStyle='rgba(120,200,255,.55)';f.fillRect(x-l2,Y-2,l2,4);f.fillStyle='rgba(220,245,255,.8)';f.fillRect(x-l2*.5,Y-1,l2*.5,2);halo(x-4,Y,12*fu,'rgba(90,170,255,.6)')}});
 const tobArr=(x,y,an,t,fu=1)=>suma(()=>{for(const d of[-.3,.3]){const X=x+d*an,l2=(16+Math.sin(t*31+d*9)*4)*fu;f.fillStyle='rgba(120,200,255,.55)';f.fillRect(X-2,y,4,l2);f.fillStyle='rgba(220,245,255,.8)';f.fillRect(X-1,y,2,l2*.5);halo(X,y+4,11*fu,'rgba(90,170,255,.6)')}});
 const caza=k=>nec('caza:'+k,()=>gira90(raster(Math.ceil(36*k)+1,Math.ceil(33*k)+1,SCN(CAZA(),k)),1));
 /* lo que se ve por el ventanal del puente: fn pinta dentro del hueco */
 const ventanal=(d,fn)=>{const[x,y,w,h]=d.vent;f.save();f.beginPath();f.rect(x,y,w,h);f.clip();f.fillStyle='#04050b';f.fillRect(x,y,w,h);fn(x,y,w,h);f.restore()};
 /* la tripulación del puente en sus puestos, el capitán en su sillón (sentado = hundido tras el asiento) */
 const dotacion=(d,o={})=>{const C=fg('cap',d.k),TA=fg('triA',d.k),TB=fg('triB',d.k),sen=o.sentado??1;
  pisa(f,TA[0],d.trip[0][0],d.trip[0][1],{so:0});pisa(f,TB[0],d.trip[1][0],d.trip[1][1],{so:0,fl:1});
  pisa(f,C[0],d.cap[0]+(o.cx||0)*(d.e||1),d.cap[1],{dy:sen*13*(d.e||1),rec:d.cap[1]-(12*sen-1)*(d.e||1),so:0});f.drawImage(d.fg,0,0)};
 /* PLANO MEDIO del capitán en el puente: `medio()` da el puente del encuadre PM, dibujado a su tamaño (no ampliado). Devuelve lo mismo que
    `puente` (ventanal, puestos, escala) en píxeles de esa vista, con `e` = cuántas veces más cerca; los planos multiplican por d.e sus medidas */
 const PM=[160,136,2],medio=()=>{const d=nec('puenteM',()=>puente(PM));for(const n of['cap','triA','triB'])fg(n,d.k);return d};
 /* el cielo del lugar (CINE.cieloLugar), desplazado sin costuras; el planeta, si lo hay, va en su propia capa */
 const cielo=(sx,sy,lg=lugar)=>CINE.pintaCielo(f,lg,sx,sy);
 const tinta=(col,a)=>{f.save();f.globalCompositeOperation='multiply';f.fillStyle=col;f.globalAlpha=a;f.fillRect(0,0,FW,FH);f.restore()};
 /* letras que caen una a una */
 const letras=(txt,cx,y,px,t,t0,col,cada=.09)=>{f.font=px+'px "Jersey 10"';f.textAlign='left';const w=f.measureText(txt).width;let x=cx-w/2;[...txt].forEach((ch,i)=>{const k=ease((t-t0-i*cada)/.35);if(k>0){f.globalAlpha=k;f.fillStyle='#0f0e16';f.fillText(ch,x+1,y+1-(1-k)*26);f.fillStyle=col;f.fillText(ch,x,y-(1-k)*26)}x+=f.measureText(ch).width});f.globalAlpha=1};
 return{nave,casco,tobera,tobArr,caza,ventanal,dotacion,tinta,letras,cielo,medio}}

/* ================= A2 · Soltar amarras ================= */
function planosA2(K,parte){const{f,F,A,nec,fg,luz,cono,suma,halo,estrellas,motas,paso,gema,motivo,golpe,nota,sacudir,cap,fem,TR0}=K,{nave,casco,tobera,caza,ventanal,dotacion,tinta,letras,cielo}=comunes(K);
 const PL=[];
 /* P01 · el puente: el capitán se deja caer en el sillón; por el ventanal, el hangar lleno de piratas que corren hacia la nave */
 PL[0]={n:'A2 P01 · El puente del carguero',dur:5.6,musica:2,son:[[.75,'golpeMetal'],[.9,'fx_salto',.7],[1,'fx_consola',.5],[1.7,'pistola'],[2.5,'pistola'],[3.1,'pistola'],[3.9,'pistola'],[4.6,'pistola']],ton:[[.9,()=>{for(let i=0;i<9;i++)nota(46+i*5+(i%2)*9,i*.3,.5,.12,'sawtooth')}]],
  pre(){const d=nec('puente',puente);for(const n of['cap','triA','triB'])fg(n,d.k);fg('pir',1.1)},
  dib(t){const d=A.puente,PI=fg('pir',1.1),sen=ease((t-.45)/.3);
   ventanal(d,(x,y,w,h)=>{const g=f.createLinearGradient(0,y,0,y+h);g.addColorStop(0,'#0d1119');g.addColorStop(1,'#1b202b');f.fillStyle=g;f.fillRect(x,y,w,h);
    /* la pared del hangar al fondo, puentes grúa y el suelo */
    f.fillStyle='#232936';f.fillRect(x,y+22,w,30);f.fillStyle='#151922';for(let i=0;i<7;i++)f.fillRect(x+20+i*66,y,7,60);f.fillStyle='#2a303c';f.fillRect(x,y+62,w,h);
    for(let i=0;i<24;i++){f.fillStyle=i%5?'#ffb35a':'#ff5a4a';f.fillRect(x+8+i*17.4,y+30+(i%3)*5,2,1.34)}
    for(let i=0;i<9;i++){f.fillStyle='#c9a227';f.fillRect(x+i*50-(t*6%50),y+64,24,1.34)}
    /* los piratas: vienen de los dos lados y disparan */
    for(let i=0;i<8;i++){const iz=i%2,X=iz?x-20+t*(26+i*3)+i*12:x+w+20-t*(26+i*3)-i*12,Y=y+h-3-(i%3)*5;pisa(f,PI[paso(t+i*.13,7)],X,Y,{fl:!iz,so:.3});
     if(Math.sin(t*7.3+i*2.1)>.93)suma(()=>{halo(X+(iz?12:-12),Y-16,12,'rgba(255,220,120,.9)');f.strokeStyle='rgba(255,220,110,.8)';f.lineWidth=.67;f.beginPath();f.moveTo(X+(iz?12:-12),Y-16);f.lineTo(x+w/2+(i-4)*20,y+h+30);f.stroke()})}});
   f.drawImage(d.im,0,0);dotacion(d,{sentado:sen});
   if(t>.72&&t<.8)sacudir(.12);for(const ts of[1.7,2.5,3.1,3.9,4.6])if(t>ts&&t<ts+.06)sacudir(.1);
   /* las pantallas parpadean al arrancar los motores */
   const arr=cl((t-.9)/2.4);luz(.34-arr*.08+(Math.sin(t*37)>.6&&arr<1?.12:0),[{x:320,y:150,r:330,f:.9},{x:320,y:176,r:150,col:'rgba(92,225,255,.4)',a:.3*arr,f:0},{x:320,y:10,r:260,col:'rgba(255,60,40,.3)',a:.3+.2*Math.sin(t*6.4),f:0}])}};

 /* P02 · las amarras: las cadenas se tensan, chirrían y revientan una detrás de otra */
 const TB1=1.5,TB2=2.7;
 PL[1]={n:'A2 P02 · Las amarras',dur:4.8,musica:3,amb:'amb_hangar',son:[[.1,'fx_cruje',.6],[TB1,'golpeMetal'],[TB1,'fx_amarras'],[TB1+.04,'explosion'],[TB2,'golpeMetal'],[TB2,'fx_amarras'],[TB2+.04,'explosion']],ton:[[.1,()=>{for(let i=0;i<14;i++)nota(900+Math.sin(i*2.1)*300,i*.09,.12,.025,'sawtooth')}],[TB1,()=>golpe(.3)],[TB2,()=>golpe(.34)]],
  pre(){nec('amarras',()=>amarras(casco()))},
  dib(t){const d=A.amarras,sal=ease((t-3.1)/1.5),cy=sal*sal*150,tens=t<TB2?Math.sin(t*46)*(.6+t*.5):0;
   f.drawImage(d.fondo,0,0);
   /* eslabones: de la argolla del garfio al muelle. Al reventar, un tramo cae con el garfio y el otro da un latigazo */
   const eslab=(x1,y1,x2,y2,n,rot)=>{for(let i=0;i<n;i++){const u=(i+.5)/n,X=lerp(x1,x2,u),Y=lerp(y1,y2,u),a=Math.atan2(y2-y1,x2-x1)+(i%2?0:1.57)*.0;f.save();f.translate(sn(X),sn(Y));f.rotate(a+(rot||0)*i);f.fillStyle='#0f0e16';f.beginPath();f.ellipse(0,0,i%2?9:7,i%2?4.4:6,0,0,6.283);f.fill();f.fillStyle=i%2?'#8a7a52':'#6e6040';f.beginPath();f.ellipse(0,0,i%2?7.6:5.6,i%2?3:4.6,0,0,6.283);f.fill();f.fillStyle='#0f131b';f.beginPath();f.ellipse(0,0,i%2?4.6:2.4,i%2?1:2.4,0,0,6.283);f.fill();f.restore()}};
   d.bitas.forEach(([bx,by],i)=>{const tb=i?TB2:TB1,rt=t-tb,[dx,dy]=d.de[i],ax=bx+(i?-4:4),ay=by-96+tens*(i?-1:1);
    if(rt<0){eslab(ax,ay,dx,dy,9);f.drawImage(d.garfio,sn(ax-40),sn(ay-14))}
    else{const q2=Math.min(rt,2),mx=lerp(ax,dx,.45),my=lerp(ay,dy,.45),lat=Math.sin(rt*9)*Math.exp(-rt*1.6)*60*(i?1:-1);
     eslab(mx+lat,my-rt*40,dx,dy,5,.0);eslab(ax,ay+cy,mx+q2*30*(i?1:-1),my+q2*q2*90+cy*.4,4,q2*.5);
     /* el garfio se queda en la bita y se va con el casco, bailando */
     f.save();f.translate(sn(ax),sn(ay+cy));f.rotate(Math.sin(rt*7)*Math.exp(-rt*1.2)*.5*(i?-1:1));f.drawImage(d.garfio,-40,-14);f.restore();
     if(rt<.5)suma(()=>{halo(mx,my,50*(1-rt*2),'rgba(255,230,160,.9)');for(let k=0;k<16;k++){const a=k*1.7+i,v=60+k*17;f.fillStyle='#ffe9a8';f.fillRect(mx+Math.cos(a)*v*rt,my+Math.sin(a)*v*rt+rt*rt*160,1,1)}});
     if(rt<.08)sacudir(.45)}});
   f.drawImage(d.casco,0,sn(cy));
   if(sal>0)suma(()=>halo(320,FH+40-cy*.2,260*sal,'rgba(90,170,255,.5)'));
   luz(.3,[{x:320,y:140,r:360,f:.95},{x:320,y:FH,r:240,col:'rgba(90,170,255,.5)',a:.5*sal,f:0}])}};

 /* P03 · la salida: el carguero sale disparado por la boca del hangar; después, la cámara lo ve alejarse con los cazas detrás */
 PL[2]={n:'A2 P03 · La salida',dur:8,musica:3,amb:'amb_espacio',voz:[['a2_narr',1.1,'voz',{d:3.8}]],son:[[.2,'salto'],[3,'fx_paso_nave',.8],[6.2,'laser'],[6.6,'laser'],[7,'laser'],[7.3,'laser']],
  pre(){nec('garfio',D.garfio);CINE.cieloLugar('kessa');nave(22);nave(170);caza(.3);caza(1.25);nec('garfioP',()=>{const g=A.garfio.im,[c,x]=cv2(Math.ceil(g.width/3),Math.ceil(g.height/3));x.imageSmoothingEnabled=true;x.drawImage(g,0,0,g.width/3,g.height/3);return c})},
  dib(t){const d=A.garfio;
   if(t<3.3){/* lejos: la roca entera; la nave es una chispa azul que sale de la boca */
    const pan=t*10,gx=-20-pan;cielo(pan*.25,40);estrellas(t,2.2);f.drawImage(d.im,gx,0);
    suma(()=>halo(gx+d.hangar[0],d.hangar[1],60,'rgba(255,150,60,.3)'));
    const k=ease(t/2.6),nv=nave(22),X=gx+d.hangar[0]+k*k*420,Y=d.hangar[1]-4+k*46;suma(()=>{for(let i=1;i<14;i++){f.fillStyle=`rgba(120,200,255,${.4*(1-i/14)})`;f.fillRect(X-i*(3+k*9),Y+nv.height/2-1+i*.4*-k,3+k*9,2)}halo(X,Y+nv.height/2,14,'rgba(90,170,255,.8)')});
    f.drawImage(nv,sn(X),sn(Y));
    /* trozos de cadena que arrastra */
    for(let i=0;i<5;i++){f.fillStyle='#8a7a52';f.fillRect(sn(X-8-i*5-k*i*6),sn(Y+6+Math.sin(t*9+i)*3+i),1.6,1)}
    /* los tres cazas despegan, tarde */
    if(t>1.9){const cz=caza(.3);for(let i=0;i<3;i++){const u=cl((t-1.9-i*.25)/1.6),X2=gx+[40,130,410][i]+u*u*300,Y2=[214,250,250][i]-u*30+u*u*10;f.drawImage(cz,sn(X2),sn(Y2));f.fillStyle='rgba(255,170,90,.8)';f.fillRect(sn(X2-3-u*8),sn(Y2+4),3+u*8,.67)}}
    luz(.3,[{x:gx+d.hangar[0],y:130,r:340},{x:FW/2,y:FH/2,r:440,f:.55}])}
   else{/* cerca: la nave cruza; Puerto Garfio, ya pequeño, se queda atrás */
    const u=t-3.3,nv=nave(170),X=120+u*34,Y=118-nv.height/2+Math.sin(t*.9)*2;cielo(60+u*6,60);
    f.save();f.translate(-u*30,0);estrellas(t,26);f.restore();f.drawImage(A.garfioP,sn(30-u*22),sn(150-u*4));
    for(let i=0;i<7;i++){const a=t*3+i*2.3;f.fillStyle='#0f0e16';f.fillRect(sn(X-20-i*16-u*5),sn(Y+nv.height/2+Math.sin(a)*16+i*2)-1,5,3.4);f.fillStyle='#8a7a52';f.fillRect(sn(X-19-i*16-u*5),sn(Y+nv.height/2+Math.sin(a)*16+i*2),3,1.6)}
    tobera(X+4,Y+nv.height/2,nv.height*.5,t,1.6);f.drawImage(nv,sn(X),sn(Y));
    /* los cazas lo alcanzan y abren fuego */
    const cz=caza(1.25);for(let i=0;i<3;i++){const k=ease((u-.9-i*.3)/2.6),X2=-80+k*(X-40-i*46)+60*k,Y2=[40,186,226][i]+Math.sin(t*2+i)*4;f.drawImage(cz,sn(X2),sn(Y2));suma(()=>{f.fillStyle='rgba(255,170,90,.7)';f.fillRect(X2-14,Y2+cz.height/2-1,14,2);
      if(u>2.8&&Math.sin(t*19+i*2)>.5){f.strokeStyle='rgba(255,90,70,.9)';f.lineWidth=1.34;const tx=X+40+i*30,ty=Y+nv.height/2+(i-1)*14;f.beginPath();f.moveTo(X2+cz.width,Y2+cz.height/2);f.lineTo(tx,ty);f.stroke();halo(tx,ty,12,'rgba(255,200,150,.9)')}});if(u>2.8&&Math.sin(t*19+i*2)>.93)sacudir(.08)}
    luz(.26,[{x:X+80,y:120,r:300,f:.95},{x:X,y:Y+nv.height/2,r:120,col:'rgba(90,170,255,.6)',a:.5,f:0}])}}};

 /* P04 · el holograma: Ojo Rojo jura venganza; el capitán ni se levanta */
 const kO=1.8;
 PL[3]={n:'A2 P04 · El holograma',dur:10.4,musica:1,voz:[['a2_ojo',1.2,'ojoH',{d:6}],['a2_cap',7.6,'cap',{d:2.4}]],son:[[.5,'fx_holo_on',.8],[1.1,'fx_radio',.4],[10,'click'],[10,'fx_holo_off']],
  pre(){const d=nec('puente',puente);for(const n of['cap','triA','triB'])fg(n,d.k);nec('ojoHolo',()=>fg('ojo',kO).map(F2=>{const G=figTinte(F2,'#ff2a3a',.5),x=G.im.getContext('2d');x.globalCompositeOperation='destination-out';for(let y=0;y<G.im.height;y+=1.34){x.fillStyle='rgba(0,0,0,.4)';x.fillRect(0,y,G.im.width,.45)}return G}))},
  dib(t){const d=A.puente,en=ease((t-.5)/.5),fu=1-ease((t-10)/.2),hx=250,hy=264,par=(Math.sin(t*23)>.86?.5:1)*(Math.sin(t*5.1)>.97?.3:1);
   ventanal(d,(x,y,w,h)=>{estrellas(t,.5,x,y,w,h,150);suma(()=>halo(x+w*.7,y+h*.3,90,'rgba(60,80,160,.18)'))});
   f.drawImage(d.im,0,0);
   /* el proyector del suelo y la figura de luz, de cuerpo entero */
   dotacion(d);
   const al=en*fu;if(al>0){suma(()=>{cono(hx,hy,-1.57,.5,150,`rgba(255,50,60,${.07*al})`);halo(hx,hy,26,`rgba(255,70,80,${.7*al})`)});
    f.save();f.translate(0,hy);f.scale(1,Math.max(.02,fu));f.translate(0,-hy);pisa(f,A.ojoHolo[0],hx+(Math.sin(t*31)>.95?2:0),hy-4,{al:.92*al*par,so:0});f.restore();suma(()=>halo(hx,hy-70,70,`rgba(255,40,50,${.3*al*par})`))}
   if(t>10&&t<10.2)suma(()=>halo(hx,hy-60,140*(t-10)/.2,'rgba(255,200,200,.7)'));
   tinta('rgb(255,150,150)',.5*al);
   luz(.4,[{x:320,y:150,r:320,f:.85},{x:hx,y:hy-60,r:150,col:'rgba(255,50,60,.6)',a:.45*al,f:al}])}};

 /* P05 · la carta proyecta la ruta: un mapa de luz sobre todo el puente */
 const MAPA=rep(46,i=>{const g=i%3,cx=[-150,0,150][g],cy=[10,-26,6][g];return[cx+(h2(i,5)-.5)*90,cy+(h2(i,6)-.5)*50,(h2(i,7)-.5)*70,h2(i,8)>.8]});
 PL[4]={n:'A2 P05 · La carta proyecta la ruta',dur:9.6,musica:2,voz:[['a2_trip_'+(fem?'f':'m'),2.6,'tripA',{d:6.4}]],son:[[.4,'fx_fragmento',.8],[1.2,'fx_holo_on',.6]],ton:[[.9,()=>motivo(.09)],[2,()=>motivo(.06)]],
  pre(){const d=nec('puente',puente);for(const n of['cap','triA','triB'])fg(n,d.k)},
  dib(t){const d=A.puente,sube=ease((t-.4)/1.2),pr=ease((t-1.2)/1.6),gx=d.carta[0],gy=d.carta[1]-sube*14+Math.sin(t*1.6)*1.4,gl=.5+.5*Math.sin(t*3);
   ventanal(d,(x,y,w,h)=>estrellas(t,.5,x,y,w,h,150));f.drawImage(d.im,0,0);dotacion(d);
   tinta('rgb(150,220,255)',.5*pr);
   /* el mapa: tres regiones de puntos unidas por una línea roja, girando despacio sobre las cabezas */
   if(pr>0)suma(()=>{cono(gx,gy,-1.57,1.25,260,`rgba(92,225,255,${.05*pr})`);cono(gx,gy,-1.57,.7,260,`rgba(92,225,255,${.05*pr})`);const a=t*.22,ca=Math.cos(a),sa=Math.sin(a),cx=320,cy=96,pt=([X,Y,Z])=>[cx+(X*ca-Z*sa)*pr,cy+Y*pr+(X*sa+Z*ca)*.12];
    for(const m of MAPA){const[X,Y]=pt(m),b=.5+.5*Math.sin(t*2+m[0]);f.fillStyle=`rgba(190,245,255,${(.5+.5*b)*pr})`;f.fillRect(sn(X),sn(Y),m[3]?1.34:.67,m[3]?1.34:.67);if(m[3])halo(X,Y,6,`rgba(92,225,255,${.5*pr})`)}
    const R3=[[-150,10,0],[0,-26,0],[150,6,0]].map(pt);f.strokeStyle=`rgba(255,70,90,${.9*pr})`;f.lineWidth=1;f.beginPath();R3.forEach(([X,Y],i)=>i?f.lineTo(X,Y):f.moveTo(X,Y));f.stroke();
    R3.forEach(([X,Y],i)=>{f.strokeStyle=`rgba(190,245,255,${.5*pr})`;f.lineWidth=.5;f.beginPath();f.ellipse(X,Y,40*pr,14*pr,0,0,6.283);f.stroke();halo(X,Y,10+gl*4,`rgba(255,70,90,${(i===0?.9:.5)*pr})`)});
    halo(gx,gy,40+gl*8,'rgba(92,225,255,.6)')});
   if(sube>0)gema(f,gx,gy,8,t*.9,{});
   motas(t,'160,235,255',60,.5*pr);
   luz(.46,[{x:gx,y:gy,r:150+pr*220,col:'rgba(92,225,255,.5)',a:.4,f:.9},{x:320,y:96,r:240*pr,f:.6}])}};

 /* P06 · título: el carguero, diminuto, hacia el Cinturón de Kessa */
 PL[5]={n:'A2 P06 · Título',dur:7,musica:3,amb:'amb_espacio',son:[[1.6,'fx_subida'],[3.2,'fx_golpe_titulo']],ton:[[3.2,()=>golpe(.4)]],
  pre(){nec('cinturon',cinturon);CINE.cieloLugar('kessa');nave(30)},
  dib(t){const d=A.cinturon,nv=nave(30),u=ease(t/7);cielo(20+t*2,30);estrellas(t,1.2);f.drawImage(d.im,sn(-t*2.4),0);
   const X=150+u*190,Y=196-u*70;K.suma(()=>{for(let i=1;i<10;i++){f.fillStyle=`rgba(120,200,255,${.5*(1-i/10)})`;f.fillRect(X-i*4,Y+nv.height/2-.6+i*1.2,4,1.34)}halo(X,Y+nv.height/2,8,'rgba(90,170,255,.8)')});f.drawImage(nv,sn(X),sn(Y));
   f.drawImage(d.fg,sn(-t*9),0);
   luz(.3,[{x:420,y:60,r:420,f:.9}]);
   letras('LA SOMBRA DEL',FW/2,92,24,t,1.5,'#e8d6a8',.06);letras('LEVIATÁN',FW/2,132,50,t,2.4,'#f2c14e');const a=ease((t-3.8)/.8);f.globalAlpha=a;f.textAlign='center';f.fillStyle='#2a5a6a';f.fillRect(FW/2-90,144,180,.34);f.font='9px Silkscreen';f.fillStyle='#9fe8f8';f.fillText('L A   C A R T A   D E L   V A C Í O',FW/2,158);f.globalAlpha=1}};
 return parte==='a'?PL.slice(0,3):parte==='b'?PL.slice(3):PL}

/* ================= A3 · Final: la carta se agrieta ================= */
function planosA3(K){const{f,F,A,nec,fg,luz,cono,suma,halo,estrellas,motas,paso,gema,motivo,golpe,nota,sacudir,cap,fem,gira90,TR0}=K,{nave,tobera,tobArr,ventanal,dotacion,tinta,letras,cielo}=comunes(K);
 const PL=[],rnd=azar(9),RESTOS=rep(90,i=>({a:h2(i,1)*6.283,v:.3+h2(i,2),r:1+h2(i,3)*3.4,p:h2(i,4)*9}));
 const acor=k=>nec('acor:'+k,()=>CINE.curte(raster(Math.ceil(128*k),Math.ceil(84*k),SCN(ACORAZADO(),k)),{tipo:'chapa',pw:6.5*k,ph:3.6*k,s:3}));
 const fuego=(x,y,r,t,ph=0)=>suma(()=>{const b=.6+.4*Math.sin(t*17+ph);halo(x,y,r*(1+.2*b),'rgba(255,120,40,.55)');halo(x,y,r*.5,'rgba(255,230,150,.8)')});
 /* los tres haces en que se parte la luz: verde (zumbido), azul (reflejo) y cian frío (eco) */
 const HAZ=[['120,255,150',-2.2],['110,150,255',-1.57],['170,245,255',-.95]];
 const haces=(x,y,t,pr,lg=420,ab=.05)=>suma(()=>HAZ.forEach(([c,a],i)=>{const k=cl(pr*3-i);if(k<=0)return;const a2=a+(i===0?Math.sin(t*38)*.012:i===1?Math.sin(t*1.3)*.03:0),pu=i===2?.6+.4*Math.sin(t*1.6):1;cono(x,y,a2,ab*2.2,lg*k,`rgba(${c},${.07*pu})`);cono(x,y,a2,ab,lg*k,`rgba(${c},${.2*pu})`);cono(x,y,a2,ab*.3,lg*k,`rgba(${c},${.5*pu})`)}));
 const CARAS3={2:'v',4:'b',5:'f',1:'n',6:'n'};

 /* P01 · el golpe final: el Acorazado llena la pantalla y una línea de fuego lo recorre de proa a popa */
 PL[0]={n:'A3 P01 · El golpe final',dur:4.8,musica:3,mudo:[2.6,9],son:[[.9,'explosion'],[1.5,'explosion'],[1,'fx_subida',.8],[2.1,'explosion'],[2.6,'explosionG']],
  pre(){acor(5.4);nave(34);CINE.cieloLugar('kessa')},
  dib(t){const ac=acor(5.4),nv=nave(34),ax=FW/2-ac.width/2+Math.sin(t*.4)*3,ay=-96;cielo(0,40);estrellas(t,1);f.drawImage(ac,sn(ax),sn(ay));
   const X=-40+t*150,Y=206+Math.sin(t*2)*3;tobera(X+2,Y+nv.height/2,nv.height*.5,t,.6);f.drawImage(nv,sn(X),sn(Y));
   const av=cl((t-.7)/1.9);for(let i=0;i<14;i++){const u=i/13,ed=t-.7-u*1.9;if(ed<0)break;const fx=ax+ac.width*(.14+u*.72),fy=ay+ac.height*(.5+Math.sin(i*2.3)*.12);fuego(fx,fy,10+Math.min(24,ed*40)+Math.sin(t*9+i)*3,t,i);if(ed<.1)sacudir(.14)}
   if(t>2.6){const k=cl((t-2.6)/.5);suma(()=>halo(FW/2,ay+ac.height*.5,500*k,`rgba(255,240,210,${.9*(1-k*.6)})`));if(t<2.7)sacudir(.6)}
   luz(.24,[{x:FW/2,y:110,r:420,f:.95},{x:ax+ac.width*(.14+av*.72),y:120,r:200,col:'rgba(255,130,50,.6)',a:.5,f:0}])}};

 /* P02 · el Acorazado se parte en dos, muy despacio */
 PL[1]={n:'A3 P02 · El Acorazado se parte',dur:9.6,musica:1,voz:[['a3_narr1',3,'voz',{d:3}]],son:[[1.4,'explosionG'],[2,'fx_cruje'],[4.5,'explosion'],[5.6,'fx_cruje',.7],[6.8,'explosion']],ton:[[1.5,()=>{for(let i=0;i<10;i++)nota(60-i*3,i*.3,.7,.12,'sawtooth')}]],
  pre(){const ac=acor(2.5);CINE.cieloLugar('kessa');nec('mitades',()=>{const w=ac.width,h=ac.height,cor=[];for(let y=-4;y<=h+4;y+=9)cor.push([w*.5+(h2(y,3)-.5)*22,y]);
    return[0,1].map(m=>{const[c,x]=cv2(w,h);x.beginPath();x.moveTo(m?w+4:-4,-4);cor.forEach(([X,Y])=>x.lineTo(X,Y));x.lineTo(m?w+4:-4,h+4);x.closePath();x.clip();x.drawImage(ac,0,0);return[c,tinte(c,'#07080d',.8)]})})},
  dib(t){const ac=acor(2.5),w=ac.width,h=ac.height,u=ease(t/9.6),cx=FW/2,cy=132;cielo(0,30);estrellas(t,.6);
   suma(()=>halo(cx,cy,150+u*60,'rgba(255,120,40,.3)'));
   /* restos que salen del corte */
   for(const r of RESTOS){const d2=u*(40+r.v*210),X=cx+Math.cos(r.a)*d2*.5,Y=cy+Math.sin(r.a)*d2*.9;f.fillStyle=r.p>6?'#8a97a6':'#424d5c';f.save();f.translate(sn(X),sn(Y));f.rotate(t*r.v+r.p);f.fillRect(-r.r,-r.r*.5,r.r*2,r.r);f.restore();if(r.p<1.5)fuego(X,Y,3,t,r.p)}
   A.mitades.forEach(([im,osc],m)=>{const sg=m?1:-1;f.save();f.translate(sn(cx+sg*u*46),sn(cy+sg*u*10));f.rotate(sg*u*.2);f.drawImage(im,-w/2,-h/2);
    /* las luces se apagan por secciones */
    f.globalAlpha=Math.floor(cl((t-2-m*1.4)/4.5)*5)/5;f.drawImage(osc,-w/2,-h/2);f.restore()});
   for(let i=0;i<9;i++){const y=cy-h*.42+i*h*.105;for(const sg of[-1,1])fuego(cx+sg*(u*46+4)+Math.sin(i*3.1)*7,y+sg*u*10,(9+Math.sin(t*7+i*2)*3)*(1-u*.5),t,i+sg)}
   if(t>1.4&&t<1.5)sacudir(.3);
   luz(.26,[{x:cx,y:cy,r:300,f:.95},{x:cx,y:cy,r:240,col:'rgba(255,120,40,.5)',a:.5*(1-u*.5),f:0}])}};

 /* P03 · Hask escapa en una cápsula con la insignia del almirante */
 PL[2]={n:'A3 P03 · Hask escapa',dur:5.6,musica:1,son:[[.2,'vapor'],[2,'fx_paso_nave',.6]],
  pre(){CINE.cieloLugar('kessa');nec('capsula',()=>{const k=2,[c,x]=cv2(170,74);x.drawImage(raster(170,74,[['p',[10,22,22,12,30,22],AR3],['p',[10,52,22,62,30,52],AR3],['r',14,20,116,34,AR1,{rr:15}],['p',[128,22,150,30,158,37,150,44,128,52],AR4],['r',30,34,96,6,ARY,{rr:0}],['e',96,37,16,16,AR3],['e',96,37,13,13,'#0a1016'],['r',4,28,12,18,AR3,{rr:3}],
     ['p',[44,24,50,24,52,30,47,33,42,30],ARY],...DT([['r',14,20,116,1,'#b5c0cc',1],['r',20,50,104,1,AR3,.15],...rep(8,i=>['e',34+i*12,26,.9,.9,'#b5c0cc',.9]),...rep(8,i=>['e',34+i*12,48,.9,.9,AR3,.2]),['l',132,26,154,37,.7,'#b5c0cc',.9],['r',30,34,96,.8,'#f0d060',1],['e',96,37,16,16,'#8a97a6',.3]])]),-1,-1);
    /* la cara de Hask en la ventanilla */
    const H2=raster(...NUEVO2.haskarm.slice(0,2),SOB(PER_HASKARM(0)));x.save();x.beginPath();x.arc(96,37,12.4,0,6.283);x.clip();x.drawImage(H2,96-18.2*ESC_HASKA-1,37-11.2*ESC_HASKA-1);x.fillStyle='rgba(60,90,140,.28)';x.fillRect(80,20,34,34);x.restore();x.strokeStyle='rgba(220,240,255,.5)';x.lineWidth=.8;x.beginPath();x.arc(96,37,10,3.6,4.8);x.stroke();return c})},
  dib(t){const X=120+t*54,Y=110+Math.sin(t*1.1)*5,c=A.capsula;cielo(t*30,50);f.save();f.translate(-t*26,0);estrellas(t,30);f.restore();
   /* los restos del Acorazado, que quedan atrás, y chatarra que pasa por delante */
   suma(()=>halo(60-t*40,170,200,'rgba(255,120,40,.3)'));for(const r of RESTOS){const XX=((r.a*140-t*(60+r.v*150))%900+900)%900-120,YY=r.p*30;f.fillStyle=r.p>6?'#8a97a6':'#2e3642';f.save();f.translate(sn(XX),sn(YY));f.rotate(t*r.v*2+r.p);f.fillRect(-r.r*1.6,-r.r*.8,r.r*3.2,r.r*1.6);f.restore()}
   suma(()=>{f.fillStyle='rgba(159,232,255,.6)';f.fillRect(X-24-Math.sin(t*30)*5,Y+31,28,12);halo(X+4,Y+37,24,'rgba(159,232,255,.8)')});f.drawImage(c,sn(X),sn(Y));
   for(let i=0;i<5;i++){const r=RESTOS[i],XX=((r.a*300-t*(260+i*60))%1100+1100)%1100-200;f.fillStyle='#0b0c12';f.save();f.translate(XX,40+i*52);f.rotate(t*(1+i*.3));f.fillRect(-16-i*4,-7,32+i*8,14);f.restore()}
   luz(.3,[{x:X+96,y:Y+37,r:200,f:.95},{x:0,y:170,r:260,col:'rgba(255,120,40,.4)',a:.4,f:.4}])}};

 /* P04 · fuegos artificiales: la tripulación celebra con bengalas */
 const BENG=rep(9,i=>({t:.7+i*.56,x:120+h2(i,11)*400,y:36+h2(i,12)*110,c:['255,210,90','255,120,180','110,235,255'][i%3]}));
 PL[3]={n:'A3 P04 · Fuegos artificiales',dur:6.6,musica:2,son:[[.45,'fx_fuegos',.9],[2.13,'fx_fuegos',.7],[3.81,'fx_fuegos',.8]],ton:BENG.map(b=>[b.t+.5,()=>{nota(140+b.x*.3,0,.5,.1,'triangle');nota(1200+b.y*6,.02,.5,.03)}]),
  pre(){nave(110,'arr');CINE.cieloLugar('kessa')},
  dib(t){const nv=nave(110,'arr'),X=FW/2-nv.width/2,Y=190-t*8;cielo(0,60-t*4);estrellas(t,.4);
   suma(()=>halo(FW/2,FH+80,300,'rgba(255,120,40,.35)'));for(const r of RESTOS){const d2=120+r.v*200+t*8;f.fillStyle='#2e3642';f.fillRect(sn(FW/2+Math.cos(r.a)*d2),sn(FH+60+Math.sin(r.a)*d2*.6+t*5),r.r,r.r*.6)}
   let lz=[];for(const b of BENG){const u=t-b.t;if(u<0)continue;const x0=X+nv.width/2,y0=Y+nv.height*.4;
    if(u<.5){const k=u/.5;f.fillStyle=`rgb(${b.c})`;f.fillRect(sn(lerp(x0,b.x,k)),sn(lerp(y0,b.y,k*k*.4+k*.6)),1.34,1.34)}
    else{const e=u-.5,k=cl(e/1.6);suma(()=>{halo(b.x,b.y,110*(1-k)+14,`rgba(${b.c},${.7*(1-k)})`);if(e<.2)halo(b.x,b.y,40,'rgba(255,255,255,.9)');for(let i=0;i<60;i++){const a=i/60*6.283+b.x,vm=(40+(i%4)*17),v=vm*(1-Math.exp(-e*2.6));for(let s2=0;s2<4;s2++){const vv=vm*(1-Math.exp(-Math.max(0,e-s2*.05)*2.6));f.fillStyle=`rgba(${b.c},${(1-k)*(1-s2*.24)})`;f.fillRect(sn(b.x+Math.cos(a)*vv),sn(b.y+Math.sin(a)*vv+e*e*12),s2?1:2,s2?1:2)}}});if(k<1)lz.push({x:b.x,y:b.y,r:150*(1-k),col:`rgba(${b.c},.5)`,a:.4*(1-k),f:.5*(1-k)})}}
   tobArr(X+nv.width/2,Y+nv.height-4,nv.width*.5,t,.8);f.drawImage(nv,sn(X),sn(Y));
   luz(.3,[{x:FW/2,y:Y+50,r:200,f:.9},...lz])}};

 /* P05 · la Frontera: una línea de boyas apagadas; más allá, solo estrellas más frías */
 PL[4]={n:'A3 P05 · La Frontera',dur:8.6,musica:1,mudo:[5.2,20],son:[[3.6,'fx_paso_nave',.6]],
  pre(){nave(120);CINE.cieloLugar('kessa');nec('boya',()=>[1,.62,.36].map(k=>{const s2=k*1.5,[c,x]=cv2(Math.ceil(30*s2)+2,Math.ceil(70*s2)+2);x.drawImage(raster(Math.ceil(30*s2),Math.ceil(70*s2),SCN([['l',15,0,15,16,1.4,AR4],['p',[8,16,22,16,26,30,4,30],AR2],['r',5,30,20,22,AR1,{rr:2}],['p',[4,52,26,52,20,66,10,66],AR3],['r',7,36,16,4,ARY,{rr:0}],['e',15,23,3.4,3.4,'#16181e'],['l',4,30,-2,44,1,AR3],['l',26,30,32,44,1,AR3],
     ...DT([['r',5,30,20,.8,'#b5c0cc',1],['l',8,17,5,29,.6,'#9aa6b4',.9],['r',9,44,12,.6,AR3,.15],['r',9,47,8,.6,AR3,.15],['e',15,23,3.4,3.4,'#2a2f3a',.3]])],s2)),-1,-1);return tinte(c,'#080a12',.3+(1-k)*.3)}))},
  dib(t){const nv=nave(120),X=-150+t*84,Y=150-nv.height/2,xf=350,cr=cl((X+nv.width-xf)/120);
   /* a la izquierda, los restos ardiendo; a la derecha, azul oscuro */
   cielo(40,60);const g=f.createLinearGradient(xf-140,0,xf+40,0);g.addColorStop(0,'rgba(60,24,10,.5)');g.addColorStop(1,'rgba(4,8,24,.7)');f.fillStyle=g;f.fillRect(0,0,FW,FH);
   estrellas(t,.3,0,0,xf,FH,120);for(let i=0;i<70;i++){f.fillStyle=i%4?'#3a4a7a':'#9ab4ff';f.fillRect(sn(xf+10+h2(i,21)*(FW-xf)),sn(h2(i,22)*FH),.34,.34)}
   suma(()=>halo(-40,200,260,'rgba(255,120,40,.4)'));for(let i=0;i<30;i++){const r=RESTOS[i];f.fillStyle='#2e3642';f.fillRect(sn(40+Math.cos(r.a)*r.v*130),sn(200+Math.sin(r.a)*r.v*90),r.r*1.4,r.r)}
   /* las boyas: se pierden hacia arriba y hacia abajo */
   const B=A.boya;for(const[k,y]of[[2,20],[2,52],[1,92],[0,170],[1,258],[2,300]]){const im=B[k];if(y>100&&y<200)continue;f.drawImage(im,sn(xf-im.width/2+(k-1)*-3),sn(y-im.height/2))}
   tobera(X+3,Y+nv.height/2,nv.height*.5,t,.8);f.drawImage(nv,sn(X),sn(Y));
   f.drawImage(B[0],sn(xf-B[0].width/2+3),sn(176-B[0].height/2+Math.sin(t*.7)*2));
   luz(.3+cr*.14,[{x:X+60,y:150,r:190,f:.9},{x:0,y:200,r:300,col:'rgba(255,120,40,.4)',a:.4,f:.5}])}};

 /* P06 · la grieta: la carta cruje sobre la consola */
 PL[5]={n:'A3 P06 · La grieta',dur:6.8,musica:0,amb:'amb_puente',voz:[['a3_narr2',2.6,'voz',{d:3.6}]],son:[[.9,'click'],[.9,'fx_cristal_rompe',.6],[1.9,'click'],[1.9,'fx_cristal_rompe',.9],[2.3,'golpeMetal']],ton:[[.9,()=>{nota(3200,0,.12,.1,'square');nota(180,0,.3,.12,'triangle')}],[1.9,()=>{nota(2600,0,.14,.1,'square');nota(150,0,.3,.12,'triangle')}]],
  pre(){const d=nec('puente',puente);nec('capDes',()=>figTinte(figura(SOB(capArte2(cap,0,undefined,'base')),FIG2[0],FIG2[1],5,FIG2[2]),'#05060c',.72))},
  dib(t){const d=A.puente,gr=cl((t-.9)/2.2)*(t>.9?1:0),roja=t<2.6,cx=FW/2,cy=124,lev=ease((t-3.4)/1.2);
   f.fillStyle='#04060a';f.fillRect(0,0,FW,FH);
   /* el puente al fondo, fuera de foco, y el capitán que se levanta */
   f.save();f.globalAlpha=.32;f.drawImage(d.im,-60,-10);f.restore();suma(()=>{for(const[X,Y,r]of[[90,170,30],[200,176,22],[470,172,26],[560,150,20],[150,44,30],[500,44,30]])halo(X,Y,r,'rgba(92,200,255,.14)')});
   pisa(f,A.capDes,150,330-lev*40,{so:0,al:.8});
   f.fillStyle='#0d1118';f.fillRect(0,236,FW,42);f.fillStyle='#2a303c';f.fillRect(0,236,FW,1.34);f.fillStyle='#161b25';f.beginPath();f.ellipse(cx,246,90,10,0,0,6.283);f.fill();
   const gl=.5+.5*Math.sin(t*3);suma(()=>{halo(cx,cy,150+gl*10,`rgba(92,225,255,${.35+gr*.25})`);if(gr>0)for(let i=0;i<5;i++)cono(cx,cy-20+i*14,-2.6+i*.5,.04,300*gr,`rgba(220,250,255,${.08*gr})`)});
   gema(f,cx+(t>.9&&t<1||t>1.9&&t<2?2:0),cy,58,t*.25,{grietas:gr,rojaOn:roja?1:0,enc:1});
   if((t>.9&&t<.98)||(t>1.9&&t<1.98))sacudir(.16);
   luz(.5,[{x:cx,y:cy,r:230,col:'rgba(92,225,255,.5)',a:.4}])}};

 /* P07 · tres luces: el cian se parte en tres haces que atraviesan el ventanal */
 PL[6]={n:'A3 P07 · Tres luces',dur:10.4,musica:0,amb:'amb_puente',voz:[['a3_narr3',2.4,'voz',{d:5.4}]],son:[[1,'fx_fragmento',.8],[3.4,'fx_cristal',.6]],ton:[[1.2,()=>{for(let i=0;i<8;i++)nota(98,i*.07,.2,.07,'sawtooth')}],[3.4,()=>{nota(1568,0,1.6,.07);nota(2093,.1,1.6,.05)}],[5.6,()=>{nota(82,0,2.4,.14,'sine');nota(123,.2,2,.07,'sine')}]],
  pre(){const d=nec('puente',puente);for(const n of['cap','triA','triB'])fg(n,d.k)},
  dib(t){const d=A.puente,pr=cl((t-1)/6.6),gx=d.carta[0],gy=d.carta[1]-14+Math.sin(t*1.6)*1.4;
   ventanal(d,(x,y,w,h)=>{estrellas(t,.3,x,y,w,h,150);for(let i=0;i<50;i++){f.fillStyle='#5a78c8';f.fillRect(sn(x+h2(i,41)*w),sn(y+h2(i,42)*h),.34,.34)}haces(gx,gy,t,pr,700,.03)});
   f.drawImage(d.im,0,0);dotacion(d,{sentado:0,cx:-34});
   haces(gx,gy,t,pr,150,.05);
   suma(()=>halo(gx,gy,34,'rgba(200,250,255,.7)'));gema(f,gx,gy,9,t*.5,{grietas:1,rojaOn:0,caras:pr>.34?(pr>.67?CARAS3:{2:'v',4:'b',1:'n',6:'n'}):{2:'v',1:'n',6:'n'}});
   /* el puente, a oscuras, pintado de tres colores */
   suma(()=>HAZ.forEach(([c],i)=>{if(pr*3>i)halo([200,320,450][i],150,170,`rgba(${c},${.1+(i===2?.05*Math.sin(t*1.6):0)})`)}));
   motas(t,'200,245,255',50,.5);
   luz(.62,[{x:gx,y:gy,r:200,f:.9},{x:320,y:110,r:300*pr,f:.5}])}};

 /* P08 · las marcas: bajo la luz nueva, el cristal enseña que ya tuvo otros dueños */
 PL[7]={n:'A3 P08 · Las marcas',dur:8.4,musica:1,amb:'amb_puente',voz:[['a3_narr4',.6,'voz',{d:7.2}]],son:[[1,'fx_cristal',.6]],
  dib(t){const cx=FW/2+60-t*14,cy=150-t*5,ap=ease((t-1)/2),varo=cap==='varo'&&t>4.6&&t<5.6;f.fillStyle='#04060a';f.fillRect(0,0,FW,FH);
   suma(()=>{halo(cx,cy,300,'rgba(92,225,255,.22)');HAZ.forEach(([c,a],i)=>cono(cx,cy,a,.2,500,`rgba(${c},.05)`))});
   gema(f,cx,cy,118,.5+Math.sin(t*.25)*.12,{grietas:1,rojaOn:0,caras:CARAS3});
   /* marcas grabadas: arañazos, iniciales, un símbolo y una fecha tachada */
   f.save();f.globalAlpha=ap*.85;f.strokeStyle='#eafcff';f.fillStyle='#eafcff';f.lineWidth=.67;f.lineCap='round';f.translate(cx,cy);
   for(let i=0;i<5;i++){f.beginPath();f.moveTo(-58+i*5,40);f.lineTo(-52+i*5,62);f.stroke()}f.beginPath();f.moveTo(-62,54);f.lineTo(-30,46);f.stroke();
   f.font='9px Silkscreen';f.fillText('R. K.',14,-36);f.fillText('M+V',-70,-12);f.font='7px Silkscreen';f.fillText('3-11-08',22,92);f.beginPath();f.moveTo(20,89);f.lineTo(66,90);f.stroke();
   f.beginPath();f.arc(40,24,11,0,6.283);f.moveTo(40,10);f.lineTo(40,38);f.moveTo(32,18);f.lineTo(48,30);f.stroke();
   /* la marca con la forma de la cicatriz de Varo */
   f.lineWidth=varo?1.6:.8;f.strokeStyle=varo?'#ffffff':'#eafcff';f.beginPath();f.moveTo(-24,96);f.lineTo(-14,108);f.lineTo(-20,118);f.lineTo(-8,132);f.stroke();f.restore();
   if(varo)suma(()=>halo(cx-16,cy+114,30,'rgba(255,255,255,.5)'));
   luz(.4,[{x:cx,y:cy,r:330,col:'rgba(92,225,255,.4)',a:.3}])}};

 /* P09 · tres rutas: el tripulante y el capitán, ante los tres haces */
 PL[8]={n:'A3 P09 · Tres rutas',dur:8.2,musica:2,amb:'amb_puente',voz:[['a3_trip_'+(fem?'f':'m'),.8,'tripA',{d:2.4}],['a3_cap',3.8,'cap',{d:3.4}]],son:[[5.8,'fx_subida',.8],[7.4,'fx_golpe_titulo',.9]],ton:[[7.4,()=>golpe(.35)]],
  pre(){nec('bust',()=>[figura(artTrip2(K.tA,0),FIG2[0],FIG2[1],6.4,FIG2[2]),figura(SOB(capArte2(cap,0,undefined,'base')),FIG2[0],FIG2[1],6.4,FIG2[2])])},
  dib(t){const[TA,C]=A.bust,z=ease(t/8.2)*6;f.fillStyle='#04050b';f.fillRect(0,0,FW,FH);estrellas(t,.3);
   haces(320,300,t,1,520,.04);
   /* los parteluces del ventanal, entre ellos y el vacío */
   f.fillStyle='#12151d';f.fillRect(206-z,0,14,FH);f.fillRect(424+z,0,14,FH);f.fillRect(0,0,FW,12);f.fillStyle='#232936';f.fillRect(206-z,0,1.34,FH);f.fillRect(424+z,0,1.34,FH);
   pisa(f,TA,178-z,FH+34,{so:0});pisa(f,C,452+z,FH+34,{so:0,fl:1});
   /* la carta, en la mano del capitán */
   const gx=392+z,gy=176;suma(()=>halo(gx,gy,46,'rgba(170,245,255,.6)'));gema(f,gx,gy,13,t*.4,{grietas:1,rojaOn:0,caras:CARAS3});
   suma(()=>{halo(170,120,200,'rgba(120,255,150,.1)');halo(320,90,200,'rgba(110,150,255,.12)');halo(480,120,200,'rgba(170,245,255,.1)')});
   luz(.44,[{x:320,y:140,r:380,f:.8},{x:gx,y:gy,r:150,col:'rgba(170,245,255,.5)',a:.4}])}};

 /* P10 · victoria: la nave, parada ante los tres haces que se abren como un abanico */
 PL[9]={n:'A3 P10 · Victoria',dur:10,musica:3,son:[[0,'fx_subida',.6],[1.2,'victoria'],[1.2,'fx_golpe_titulo',.8]],
  pre(){nave(96,'arr');CINE.cieloLugar('kessa')},
  dib(t){const nv=nave(96,'arr'),X=FW/2-nv.width/2,Y=178+Math.sin(t*.8)*2;cielo(0,40);estrellas(t,.3);
   haces(FW/2,Y+20,t,cl(t/2.4),520,.06);tobArr(FW/2,Y+nv.height-4,nv.width*.5,t,.5);f.drawImage(nv,sn(X),sn(Y));
   luz(.3,[{x:FW/2,y:120,r:400,f:.9}]);
   letras('VICTORIA',FW/2,98,64,t,1.2,'#f2c14e',.16);const a=ease((t-3.4)/.8);f.globalAlpha=a;f.textAlign='center';f.fillStyle='#8a6a1a';f.fillRect(FW/2-150,110,300,.34);f.font='8px Silkscreen';f.fillStyle='#f4e8c0';f.fillText('EL ALMIRANTE HA CAÍDO · LOS TRES SECTORES SON TUYOS',FW/2,124);f.globalAlpha=1;
   if(t>1.2)motas(t,'255,220,120',60,.7)}};

 /* P11 · coda: el Comprador. Nunca se le ve la cara: una silueta a contraluz y dos puntos de luz dorada */
 PL[10]={n:'A3 P11 · Coda: el Comprador',dur:8.6,musica:0,mudo:[0,20],amb:null,voz:[['a3_com',2.2,'com',{d:3.6}]],son:[[1.5,'click'],[2.1,'fx_radio',.35],[5,'fx_comprador',.8]],ton:[[.6,()=>{nota(55,0,1.6,.2,'sine');nota(41,1,2.2,.2,'sine')}]],
  dib(t){const en=ease((t-1.5)/.6),oj=ease((t-5)/.5)*(1-ease((t-7.6)/.5)),cx=FW/2;f.fillStyle='#020203';f.fillRect(0,0,FW,FH);
   /* una ventana alta al fondo, apenas luz */
   suma(()=>{f.fillStyle=`rgba(30,34,52,${.5*en})`;f.fillRect(cx-90,20,180,150);halo(cx,90,220,`rgba(40,46,80,${.3*en})`)});f.fillStyle='#020203';f.fillRect(cx-2,20,4,150);f.fillRect(cx-90,92,180,3);
   /* la silueta, sentada tras la mesa */
   f.fillStyle='#030306';f.beginPath();f.moveTo(cx-70,236);f.lineTo(cx-62,150);f.quadraticCurveTo(cx-56,120,cx-24,112);f.lineTo(cx-18,96);f.quadraticCurveTo(cx-22,62,cx,58);f.quadraticCurveTo(cx+22,62,cx+18,96);f.lineTo(cx+24,112);f.quadraticCurveTo(cx+56,120,cx+62,150);f.lineTo(cx+70,236);f.fill();
   f.fillStyle='#07070b';f.fillRect(0,214,FW,64);f.fillStyle='#14141c';f.fillRect(0,214,FW,1.34);
   /* el comunicador sobre la mesa */
   f.fillStyle='#15161e';f.fillRect(cx-150,204,44,12);f.fillStyle='#0a0b10';f.fillRect(cx-146,206,26,7);const pp=en*(.5+.5*Math.sin(t*9));suma(()=>{f.fillStyle=`rgba(255,190,80,${pp})`;f.fillRect(cx-116,207,5,5);halo(cx-113,209,30,`rgba(255,190,80,${.5*pp})`);for(let i=0;i<5;i++){f.fillStyle=`rgba(255,190,80,${.6*en})`;f.fillRect(cx-144+i*5,212-(2+Math.abs(Math.sin(t*14+i*1.3))*4*(t>2.2&&t<5.8?1:0)),3,1)}});
   /* los dos puntos dorados */
   if(oj>0)suma(()=>{for(const d2 of[-8,8]){halo(cx+d2,82,12,`rgba(255,200,90,${.9*oj})`);f.fillStyle=`rgba(255,236,170,${oj})`;f.fillRect(cx+d2-1,81,2,2)}})}};
 return PL}

/* ================= registro ================= */
const TEX=fem=>({a2_narr:'Eras '+(fem?'la':'el')+' contramaestre de Ojo Rojo. Ahora eres '+(fem?'capitana':'capitán')+'.',
 a2_ojo:'¿Me oyes, contramaestre? Me has robado una nave y mi carta. Te voy a colgar del mástil por las dos cosas.',a2_cap:'Ven a buscarla, Ojo Rojo. El vacío es muy grande.',
 a2_trip_m:'Capitán, la carta marca tres sectores. Si la banda nos alcanza, nos emboscará. No perdamos el tiempo.',a2_trip_f:'Capitana, la carta marca tres sectores. Si la banda nos alcanza, nos emboscará. No perdamos el tiempo.',
 a3_narr1:'El Acorazado se parte en dos.',a3_narr2:'Al cruzar la Frontera, la Carta del Vacío cruje…',a3_narr3:'…y su luz se divide en tres: un zumbido, un reflejo y un eco frío.',
 a3_narr4:'En el cristal se encienden caras que nunca habías visto. Y bajo la luz aparecen marcas grabadas: la carta ya tuvo otros dueños.',
 a3_trip_m:'¿Tres rutas, capitán?',a3_trip_f:'¿Tres rutas, capitana?',a3_cap:'Tres rutas. Y un tesoro al final de todas.',a3_com:'La carta ha cruzado la Frontera. Se ha abierto.'});
const QU={ojoH:['Ojo Rojo · holograma','#ff4d6d'],com:['Voz del comunicador','#c8a04a']};
/* lo que reutilizan las cinemáticas de las otras campañas */
CINE.X={puente,roca,comunes};
CINE.PELIS=Object.assign(CINE.PELIS||{},{
 a2:K=>({planos:planosA2(K),textos:TEX(K.fem),quien:QU,amb:null,ambC:'amb_puente'}),a2a:K=>({planos:planosA2(K,'a'),textos:TEX(K.fem),quien:QU,amb:null,ambC:'amb_puente'}),a2b:K=>({planos:planosA2(K,'b'),textos:TEX(K.fem),quien:QU,amb:null,ambC:'amb_puente'}),
 a3:K=>({planos:planosA3(K),textos:TEX(K.fem),quien:QU,amb:null,ambC:'amb_espacio'})});
/* Ojo Rojo: A2 abre la campaña en cada partida (en lugar de la escena de diálogo «inicio») y A3 la cierra.
   En la primera partida, el prólogo (A1 → J1 → A2 → J2 → A2) ya la incluye y no se repite. */
if(typeof CAMP_DATOS!=='undefined'&&CAMP_DATOS.ojorojo)Object.assign(CAMP_DATOS.ojorojo,{cineInicio:'a2',cineFinal:'a3'});
})();
