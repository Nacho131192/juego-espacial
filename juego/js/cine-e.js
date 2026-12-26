/* La Sombra del Leviatán: cinemáticas de «El Arca» · E1 «La llave entera» y E2 «La puerta se abre».
   (E3 «Cruzar», E4 «Sellar» y E5 «Epílogo y el Comprador» están en cine-e2.js y usan las piezas de este archivo: CINE.E.)
   Usan el motor de cine-base.js, el reproductor de cine-a1.js y el puente del carguero de cine-a2a3.js:
   cinematicaPeli('e1', cb) y cinematicaPeli('e2', cb). Guion: docs/guion/05-arca.md.
   Colores de la campaña: obsidiana y oro. La luz de la carta es dorada: los tres timbres a la vez y, por primera vez, afinados.
   La regla que no se rompe: nunca se ve lo que hay al otro lado de la puerta. Solo luz blanca.
   E1 cambia con la partida: los colonos que salvaste o entregaste y el final del Velo. E2, con Varo, con Zhe (si recuperó
   la voz) y con el final frío del Velo. En la página de pruebas se fuerzan con ?salvados=1&entregados=1&velo=calido|frio&voz=1. */
(()=>{
const{FW,FH,cl,lerp,ease,azar,h2,ruido,fbm,rampa,q,Lam,chapa,rejilla,piedra,figura,tinte,figTinte,sn,pisa}=CINE,{puente,comunes}=CINE.X;
const ORO='255,216,106',VER='125,255,154',AZU='110,160,255',CIA='125,220,247',TRES=[VER,AZU,CIA];
/* las caras de la carta: con los tres fragmentos, entera y dorada, y apagada. Las dos agrietadas, siempre negras */
const CAR3={2:'v',4:'b',5:'f',1:'n',6:'n'},CARO={0:'o',1:'n',2:'o',3:'o',4:'o',5:'o',6:'n'},CARG={0:'a',1:'n',2:'a',3:'a',4:'a',5:'a',6:'n'};
const PU=[250,22,140,212];/* la puerta: más alta que una nave */

/* ================= decorados ================= */
/* el Arca, de lejos: una mole de obsidiana tallada en facetas, del tamaño de un mundo pequeño. Las vetas de oro van en
   otra lámina (oro), para encenderlas a medida que les llega la luz. Los anillos se pintan en cada cuadro, para que giren */
const arcaDec=()=>{const cx=412,cy=139,Rr=98,N=10,L=new Lam(FW,FH),V=new Lam(FW,FH),rp=rampa('#24212c'),ro=rampa('#e0b84a'),PN=3.1416/N,Lz=[-.62,-.5,.6];
 /* un poliedro de diez lados tallado en tres coronas: la mesa del centro, diez facetas y veinte más en el borde */
 const geo=(X,Y)=>{const dx=X-cx,dy=Y-cy,a=Math.atan2(dy,dx)+3.1416+.31,m=a%(2*PN),e=Math.hypot(dx,dy)/(Rr*Math.cos(PN)/Math.cos(m-PN));if(e>1)return null;
  const b=e<.34?0:e<.7?1:2,nf=b===2?2*N:N,af=b?(Math.floor(a/(6.2832/nf))+.5)*6.2832/nf-3.1416-.31:0,fr=b?(a%(6.2832/nf))/(6.2832/nf):.5;return{e,b,af,fr,k:Math.floor(a/(6.2832/nf))}};
 const oro=(g,X,Y)=>Math.abs(g.e-.34)<.011||Math.abs(g.e-.7)<.009||(g.b===1&&(g.fr<.03||g.fr>.97)&&g.k%2===0)||(Math.abs(X-cx)<.7&&g.e<.3)||(Math.abs(Y-cy)<.7&&g.e<.14)||(g.b===2&&Math.abs(fbm(X*.05+9,Y*.05+2)-.5)<.0045);
 L.rect(cx-Rr-6,cy-Rr-6,Rr*2+12,Rr*2+12,(X,Y,i,j)=>{const g=geo(X,Y);if(!g)return null;if(oro(g,X,Y))return q(ro,.1,i,j);
  const T=[.12,.62,1.12][g.b],n=[Math.cos(g.af)*Math.sin(T),Math.sin(g.af)*Math.sin(T),Math.cos(T)];let t=.1+.82*Math.max(0,n[0]*Lz[0]+n[1]*Lz[1]+n[2]*Lz[2])+(h2(g.k,g.b)-.5)*.1+(fbm(X*.07,Y*.07)-.5)*.08;
  if(g.b&&(g.fr<.025||g.fr>.975))t-=.14;else if(g.b&&g.fr<.06)t+=.1;if(g.e>.975)t-=.12;return q(rp,t,i,j)});
 V.rect(cx-Rr-6,cy-Rr-6,Rr*2+12,Rr*2+12,(X,Y,i,j)=>{const g=geo(X,Y);return g&&oro(g,X,Y)?q(ro,.56+h2(i>>2,j>>2)*.3,i,j):null});
 return{im:L.fin(),oro:V.fin(),c:[cx,cy],R:Rr}};
/* la sala de la puerta: sillares de obsidiana, cuatro columnas con glifos, el marco y un suelo de losas con vetas de oro.
   La sala es enorme: el Guardián mide media puerta y una persona le llega al tobillo. Las hojas se pintan aparte */
const salaDec=()=>{const L=new Lam(FW,FH),yS=234,mP=piedra('#1e1c26',{e:1.4,s:5}),rO=rampa('#e0b84a'),rF=rampa('#22202a'),rM=rampa('#2a2630'),glifos=[],marco=[],[px,py,pw,ph]=PU;
 L.rect(0,0,FW,yS,(X,Y,i,j)=>{const by=Math.floor(Y/46),bx=Math.floor((X+(by%2)*40)/80),fx=X+(by%2)*40-bx*80,fy=Y-by*46;let ex=(h2(bx,by)-.5)*.1-.1;if(fx<1||fy<1)ex-=.2;else if(fx<2.2||fy<2.2)ex+=.07;return mP(X,Y,i,j,ex)});
 for(const cx of[40,138,502,600]){L.rect(cx-20,0,40,yS,(X,Y,i,j)=>{const u=(X-cx)/20;let ex=.12-Math.abs(u+.3)*.3;if(Math.abs(u)>.92)ex-=.2;if(Math.abs(((X-cx+20)%8)-4)<.8)ex-=.12;if(Y<7||Y>yS-9)ex+=.1;return mP(X*1.3,Y*.4,i,j,ex)});
  for(let g=0;g<7;g++)glifos.push([cx-4,26+g*28,8,11])}
 for(const[x,y,w,h]of glifos)L.rect(x,y,w,h,(X,Y,i,j)=>{const u=X-x,v=Y-y;return u>3&&u<5&&v>2&&v<h-2?q(rF,.2,i,j):q(rO,.14+h2(x,y)*.05,i,j)});
 /* el marco: obsidiana más clara, con dos filetes de oro y una fila de glifos a cada lado */
 for(let g=0;g<10;g++){marco.push([px-13,py+8+g*20,8,8],[px+pw+5,py+8+g*20,8,8])}
 L.rect(px-18,py-14,pw+36,ph+14,(X,Y,i,j)=>{if(X>px&&X<px+pw&&Y>py)return q(rF,.05,i,j);const e=Math.min(X-(px-18),px+pw+18-X,Y-(py-14)),ei=Math.max(px-X,X-(px+pw),py-Y);
  if(e<1.4)return q(rO,.42,i,j);if(ei>0&&ei<1.6)return q(rO,.5,i,j);return q(rM,.5+(fbm(X*.08,Y*.08)-.5)*.22-(ei>14?.1:0),i,j)});
 for(const[x,y,w,h]of marco)L.rect(x,y,w,h,(X,Y,i,j)=>{const u=X-x,v=Y-y;return(u>3&&u<5&&v>1.6&&v<h-1.6)||(v>3&&v<5&&u>1.6&&u<w-1.6)?q(rF,.2,i,j):q(rO,.16,i,j)});
 /* el suelo, en perspectiva hacia la puerta */
 L.rect(0,yS,FW,FH-yS,(X,Y,i,j)=>{const d=(Y-yS)/(FH-yS),u=(X-320)/(34+d*280),fu=u-Math.floor(u),row=Math.pow(d,.6)*4,fr=row-Math.floor(row);
  if(fu<.035||fr<.07)return q(rO,.12+d*.16,i,j);return q(rF,.34+d*.22+(fbm(X*.04,Y*.2)-.5)*.14+(h2(Math.floor(u),Math.floor(row))-.5)*.1,i,j)});
 L.sdeg(0,0,FW,70,'arr',.9).sdeg(0,yS,FW,9,'arr',.7);
 L.luz([[320,120,300,.55,[255,216,106]]],.4,{ap:1});return{im:L.fin(),yS,suelo:250,glifos,marco}};
/* una hoja de la puerta (la izquierda; la derecha es su espejo): obsidiana en cuatro paneles, con un glifo en cada uno y una veta de oro en el canto */
const hojaDec=()=>{const L=new Lam(70,212),rp=rampa('#1a1820'),rO=rampa('#e0b84a');
 L.rect(0,0,70,212,(X,Y,i,j)=>{const pan=Math.floor(Y/53),fy=Y-pan*53,gx=Math.abs(X-32),gy=Math.abs(fy-27);if(X>65.4&&X<67.4)return q(rO,.46,i,j);
  if((gx<10&&gy<1)||(gx<1&&gy<13)||(Math.abs(gx-10)<1&&gy<7))return q(rO,.24+h2(pan,3)*.08,i,j);
  let t=.36+(fbm(X*.05,Y*.02)-.5)*.3+(ruido(X*.9,Y*.06)-.5)*.1-X/70*.12;if(fy<1)t=.06;else if(fy<2.2)t+=.14;if(X<1.4)t=.08;return q(rp,t,i,j)});
 return L.fin()};
/* el puente de la nave insignia de Hask: acero azul, ordenado, con un ventanal de lado a lado (sin pintar: detrás va la flota) */
const puenteHask=()=>{const L=new Lam(FW,FH),V=[56,26,528,160],mW=chapa('#3a4452',{pw:66,ph:40,s:9,rem:1,oxi:.08}),mC=chapa('#2a323e',{pw:44,ph:26,s:4,rem:2,oxi:.05}),rS=rampa('#161b24');
 L.rect(0,0,FW,FH,(X,Y,i,j)=>{if(X>V[0]&&X<V[0]+V[2]&&Y>V[1]&&Y<V[1]+V[3]){const m=Math.abs(((X-V[0])%132)-66);return m>64.5?q(rS,.5,i,j):null}
  if(Y>204)return mC(X,Y,i,j,Y<206.4?.2:-(Y-204)/300);if(Y>V[1]+V[3]&&Y<=204)return q(rS,.3+(204-Y)/60,i,j);return mW(X,Y,i,j,-.08)});
 /* las pantallas de la consola */
 for(let n=0;n<9;n++){const x=38+n*66,c=n%3===1?rampa('#c9a227'):rampa('#4a8ab0');L.rect(x,214,34,14,(X,Y,i,j)=>{const e=Math.min(X-x,x+34-X,Y-214,228-Y);if(e<1)return q(rS,.2,i,j);return q(c,.22+(((Y-214)|0)%3===0?.14:0)+(h2(n,(X/4)|0)>.6?.16:0),i,j)})}
 L.sdeg(0,0,FW,26,'arr',.8);L.luz([[320,110,330,.5,[170,200,240]]],.46,{ap:1});return{im:L.fin(),vent:V}};
/* el taller donde reconstruyeron a Ojo Rojo: chapa oxidada, cadenas, un banco con herramientas y una ventana alta */
const taller=()=>{const L=new Lam(FW,FH),yS=226,mW=chapa('#3a2e2a',{pw:70,ph:52,s:33,rem:2,oxi:.95}),mF=rejilla('#221e1e',{pw:44,ph:10}),rN=rampa('#141012'),rH=rampa('#5a5048'),P=[];
 L.rect(0,0,FW,yS,(X,Y,i,j)=>(X>52&&X<128&&Y>22&&Y<70)?(Math.abs(X-90)<1.6||Math.abs(Y-46)<1.6?q(rN,.3,i,j):null):mW(X,Y,i,j,-.06));
 L.rect(0,yS,FW,FH-yS,(X,Y,i,j)=>mF(X,(Y-yS)*2.2,i,j,-(Y-yS)/160));
 /* cadenas y ganchos */
 for(const[x,l]of[[196,96],[232,70],[452,112],[486,60],[560,88]]){for(let y=0;y<l;y+=5)P.push(['r',x-1,y,2,3.4,'#4a4440']);P.push(['p',[x-4,l,x+1,l,x+1,l+8,x-3,l+11,x-6,l+7,x-3,l+6],'#6a625a'])}
 /* el banco de trabajo, con un brazo mecánico a medio montar */
 P.push(['r',438,186,170,7,'#4a3a2c'],['r',446,193,8,34,'#2e2420'],['r',592,193,8,34,'#2e2420'],['r',470,176,34,10,'#5a5a62'],['r',504,170,40,6,'#6a6a72'],['e',548,173,6,6,'#7a7a82'],['r',552,166,28,5,'#5a5a62'],['r',452,180,12,6,'#8a2030'],['r',520,180,22,6,'#3a3a42']);
 L.piezas(P);L.sdeg(0,0,FW,60,'arr',.9).sdeg(0,yS,FW,8,'arr',.8);L.luz([[90,46,170,.5,[255,216,106]]],.26,{ap:1});return{im:L.fin(),yS,suelo:246,vent:[52,22,76,48]}};
/* el camarote del capitán, de noche: mamparo de madera, un ojo de buey, la mesa con el diario, el tintero y un farol */
const camarote=()=>{const{madera}=CINE,L=new Lam(FW,FH),mW=madera('#5a3e2a',{an:26,la:300,s:7}),mM=madera('#6b4a30',{an:17,la:220,s:3,con:.8}),rN=rampa('#141018'),rP=rampa('#d8ccb0'),P=[],oj=[500,84,34];
 L.rect(0,0,FW,FH,(X,Y,i,j)=>{if(Math.hypot(X-oj[0],Y-oj[1])<oj[2])return null;const r=Math.hypot(X-oj[0],Y-oj[1]);if(r<oj[2]+6)return q(rampa('#b8923a'),.3+(oj[2]+6-r)/14,i,j);
  if(Y>196){/* la mesa, vista desde arriba y de cerca */const u=X+(Y-196)*.2;return mM(Y*2.6,u,i,j,Y<198.4?.16:-(Y-196)/260)}return mW(X,Y,i,j,-.1-(Y<30?.1:0))});
 /* el diario abierto: dos páginas */
 L.pol([196,214,318,208,322,270,188,278],(X,Y,i,j)=>q(rP,.52+(fbm(X*.1,Y*.1)-.5)*.12-(318-X)/900,i,j)).pol([322,208,448,214,456,278,322,270],(X,Y,i,j)=>q(rP,.56+(fbm(X*.1,Y*.1+4)-.5)*.12-(X-322)/900,i,j));
 L.rect(320,208,3,64,(X,Y,i,j)=>q(rN,.4,i,j));
 /* el tintero y un portaplumas */
 P.push(['r',118,222,26,22,'#1c2230'],['r',124,216,14,7,'#2a3244'],['e',131,222,8,2.4,'#0a0c14'],['r',560,236,44,6,'#4a3424'],['l',566,234,600,226,2,'#b8923a']);
 L.piezas(P);L.sdeg(0,0,FW,50,'arr',.9);L.luz([[150,150,210,.75,[255,180,90]],[oj[0],oj[1],120,.3,[120,140,255]]],.3,{ap:1});return{im:L.fin(),oj,pag:[330,216,112,50],pag0:[200,216,112,50],carta:[92,224]}};

/* ================= personajes ================= */
/* el almirante Hask: uniforme blanco, gorra azul con galón dorado y barba blanca, como en su retrato */
/* sale del dibujo de los capitanes: abrigo y gorra de oficial, hombreras y la mano vacía */
const HASK=n=>T(RE(CAPT2(n,{arma:'nada'}),{[K_ABR]:'#e6e8f0',[K_ABR2]:'#a8b0cc',[K_GORRA]:'#1a2a5a',[K_CINTA]:'#0e1a3a',[K_PELO]:'#e6e0d0',[K_PANT]:'#1a2a5a'}),0,2);
/* una figura de luz: un solo color, de lo oscuro (os) a lo claro (cl), sin líneas negras, con las franjas del proyector, dos cortes de interferencia y los pies que se deshacen */
const holoFig=(F,os,cl)=>{const[c,x]=cv2(F.w,F.h),L=F.w*R,H=F.h*R;x.drawImage(F.im,0,0);const a=x.getImageData(0,0,L,H),b=x.createImageData(L,H),d=a.data,e=b.data;
 for(let j=0;j<H;j++){const v=j/H,dx=v>.3&&v<.335?9:v>.6&&v<.625?-7:0,fr=j%9<2?.3:1,pie=v>.8?1-(v-.8)*3.6:1;for(let i=0;i<L;i++){const q=i-dx;if(q<0||q>=L)continue;const k=(j*L+q)*4,n=(j*L+i)*4;if(!d[k+3])continue;
  const l=Math.pow((d[k]*.3+d[k+1]*.55+d[k+2]*.15)/255,1.1);for(let u=0;u<3;u++)e[n+u]=os[u]+(cl[u]-os[u])*l;e[n+3]=255*fr*Math.max(.1,pie)}}
 x.putImageData(b,0,0);return{...F,im:c}};
/* el almirante, por holograma, en el ámbar de la Armada (el de su nombre en los diálogos) */
const HOLO_HASK=[[96,40,0],[255,240,170]],haskLuz=k=>holoFig(figura(HASK(0),FIG2[0],FIG2[1],k,FIG2[2]),...HOLO_HASK);
/* el Guardián sin las gemas encendidas (se pintan aparte, para apagarlas), en cinco poses. Mira hacia la derecha.
   0 de pie · 1 una rodilla en tierra y la cabeza baja · 2 lo mismo, con la cabeza alta · 3 de pie, la reverencia: el puño en el pecho y la máscara inclinada · 4 empujando la hoja con las dos manos
   Las poses giran el tronco (tr, en grados) alrededor de la cadera y la cabeza (cab) alrededor del cuello; los brazos y las piernas dobladas se dibujan aparte. an: lo que se estrecha el tronco al ponerse de lado */
const GUARD_W=100,GUARD_H=64,GUARD_X=16,GUARD_CAD=[28,45],GUARD_CUE=[31,17];
const GUARD_POSE=[{},{tr:13,dx:2,dy:3.6,cab:22,cy:3,rod:1},{tr:4,dx:1,dy:3.6,cab:-2,rod:1},{tr:21,dx:-1,dy:1.4,cab:26,cy:3,rev:1},{tr:21,dx:0,dy:1.6,cab:-1,cy:3.4,an:.72,emp:1}];
const giro=(a,[cx,cy],dx=0,dy=0)=>{const c=Math.cos(a*Math.PI/180),q=Math.sin(a*Math.PI/180);return(x,y)=>[cx+(x-cx)*c-(y-cy)*q+dx,cy+(x-cx)*q+(y-cy)*c+dy]};
/* gira piezas con una función de punto; los rectángulos pasan a polígonos */
const girPz=(P,F)=>P.map(p=>{const q=[...p],t=p[0];if(t==='p'){q[1]=[];for(let i=0;i<p[1].length;i+=2)q[1].push(...F(p[1][i],p[1][i+1]))}else if(t==='l'){[q[1],q[2]]=F(p[1],p[2]);[q[3],q[4]]=F(p[3],p[4])}else if(t==='e')[q[1],q[2]]=F(p[1],p[2]);
 else{const[x,y,w,h]=p.slice(1,5);return['p',[...F(x,y),...F(x+w,y),...F(x+w,y+h),...F(x,y+h)],...p.slice(5)]}return q});
const guardTr=pose=>{const o=GUARD_POSE[pose],F=giro(o.tr||0,GUARD_CAD,o.dx,o.dy),c=GUARD_CAD[0];return(x,y)=>F(c+(x-c)*(o.an||1),y)};
/* hasta dónde llegan sus manos cuando empuja (x, desde los pies y ya a la escala de las películas) */
const GUARD_MANO=(80-32)*3;
/* dónde queda la gema i en cada pose */
const guardGema=(pose,i)=>{const[x,y]=guardTr(pose)(GEMAS_GUARD2[i],30);return[x+GUARD_X,y]};
const GUARD=pose=>{const o=GUARD_POSE[pose],de=p=>{const q=p[p.length-1]||{},g=q.g||'';if(q.k==='sombra'||q.k==='piernas'||q.k==='cabeza')return q.k;if(/^(brazoB|manoB)/.test(g))return'bb';if(/^(brazoD|manoD)/.test(g))return'bd';
   if(p[0]==='l'&&(p[1]+p[3])/2<12&&(p[2]+p[4])/2>21)return'bd';return'tronco'};
 const G={sombra:[],piernas:[],cabeza:[],bb:[],bd:[],tronco:[]};for(const p of PER_GUARDIANP(0))if(!((p[p.length-1]||{}).k==='gemas'&&p[p.length-1].glow))G[de(p)].push(p);
 const tr=guardTr(pose),cu0=giro(o.cab||0,GUARD_CUE,0,o.cy||0),/* la cabeza se estrecha menos que el tronco */en=o.an?.86/o.an:1,cu=(x,y)=>cu0(GUARD_CUE[0]+(x-GUARD_CUE[0])*en,y),cab=girPz(girPz(G.cabeza,cu),tr),tro=girPz(G.tronco,tr),/* el hombro de delante va por encima de su brazo */hom=q=>/^homD/.test((q[q.length-1]||{}).g||'');let P;
 if(o.rod){const alta=pose===2;
  /* pierna de detrás: el muslo adelantado, la rodilla en alto con su placa y la espinilla a plomo */
  const pB=[['p',[34,42,60,39.6,69,43,68,51,42,54],K2,{g:'musB',s:.8}],['p',[59.4,45,71,45,71.4,58,59,58],K2,{g:'espB'}],['r',57.8,56.6,19,2.8,K3,{g:'pieB',rr:.5}],['p',[59,40.8,64.6,38.4,71.4,41,71.6,47,59,47],K3,{g:'rodB2',s:.4}],['p',[58.6,46.8,72,46.8,71.8,50.4,65.4,51.8,58.8,50.4],KO2,{m:'metal',g:'rodB',s:.6}],pxl(59.2,47.2,71.4,47.2,KL,.9),pxl(60.4,52.4,60.2,57.4,K4,.7)];
  /* la de delante: la rodilla clavada en el suelo y la espinilla tendida hacia atrás, con la punta del pie apoyada */
  const pD=[['p',[20,50.4,4,51.4,-7,53,-7.6,58.8,22,59.4],K3,{g:'espD'}],['p',[-12.6,48.4,-6.8,47,-4,49.6,-3.6,59,-10.4,59.4,-13.2,54],K4,{g:'pieD',s:.4}],pxl(-11.6,49.4,-7,48.2,KO3,.8),pxl(-3,53.6,17,51.6,K4,.95),
   ['p',[13,42,31,42.6,33.4,51,31.4,59.2,17.4,59.2,13,52],K3,{g:'musD',s:.8}],['p',[15.6,52.6,32,52,33.4,55.6,31.6,59.4,17.4,59.4,14.8,56.6],KO,{m:'metal',g:'rodD',s:.4}],pxl(16.2,53,31.6,52.5,KL,1),pxl(14.4,44,15,51,K4,.95)];
  /* el brazo de detrás descansa en la rodilla */
  const bB=alta?[['p',[52,24,60.4,25.6,67.4,37,59.6,40.4],K2,{g:'brazoB'}],['p',[58.8,36,67,33.6,73.4,38.8,70,43.8,60.4,42.6],KO2,{m:'metal',g:'manoB',s:.5}],pxl(59.6,36.4,66.8,34.4,KL,.8)]
   :[['p',[55,27.6,63.4,30,69,37.4,60.6,40.6],K2,{g:'brazoB'}],['p',[59.8,36.4,68.4,34.6,74.4,39.4,70.8,44.2,61.6,43],KO2,{m:'metal',g:'manoB',s:.5}],pxl(60.6,36.8,68,35.4,KL,.8)];
  /* el de delante, con la mano en el muslo */
  const h=alta?[5,21.4]:[9.6,20.4],bD=[['p',[h[0]-3.4,h[1]+1.6,h[0]+7.6,h[1]-1.4,h[0]+7,38,3.4,42,-.4,36.4],K3,{g:'brazoD',s:1}],pxl(h[0]-2.6,h[1]+3,.6,35.6,K4,.95),
   ['p',[1.6,35.4,8.6,33.4,20.6,41,18.4,47.2,10,45.4,2.4,41.6],KO,{m:'metal',g:'antD',s:.6}],['p',[16.4,39.6,24.4,40.6,27.4,45.6,25.4,49.6,17.4,49],KO,{m:'metal',g:'manoD',s:.6}],pxl(2.4,35.8,8.8,34,KL,1),pxl(8.8,34,19.6,40.6,KL,.95),...[0,1,2].map(i=>pxl(21.4,42.4+i*2,25.6+i*.2,43.2+i*2,KO2,.2))];
  P=[...pB,...bB,...pD,...tro.filter(q=>!hom(q)),...bD,...tro.filter(hom),...cab]}
 else if(o.rev){/* el brazo de delante, doblado con el puño en el pecho; el otro, atrás */
  const br=girPz([['p',[2.6,21.6,12,19,15.6,22.6,14.6,36,6.4,39.6,2.4,36],K3,{g:'brazoD',s:1}],pxl(3.4,22.6,3.6,35,K4,.95),['p',[4.6,33.6,12.4,30.6,27,25.6,29.6,31.4,14.6,38.4,7,40],KO,{m:'metal',g:'antD',s:.8}],['p',[25.4,23.6,32.6,22.6,34.6,28.6,31.6,33,26,32.6],KO,{m:'metal',g:'manoD',s:.6}],pxl(12.4,31.2,26.6,26.2,KL,1),...[0,1,2].map(i=>pxl(31.4,24.6+i*2.4,34,24.8+i*2.4,KO2,.2))],tr),
   bb=girPz(girPz(G.bb,giro(-26,[55,21])),tr);P=[...G.piernas,...bb,...tro.filter(q=>!hom(q)),...br,...tro.filter(hom),...cab]}
 else if(o.emp){
  /* la pierna de atrás, tendida y clavada; la de delante, doblada bajo el peso */
  const pD=[['p',[14.6,42.6,30.4,46.6,8.6,58.8,-3.4,54.4],K3,{g:'piernaD',s:.8}],['p',[-9.4,55,1.6,52.2,9.4,59.4,-10.4,59.4],K4,{g:'pieD',s:.4}],['p',[10.8,44.6,17.6,55.4,15.2,56.8,8.4,46],KO,{m:'metal',g:'rodD',s:.4}],pxl(12.6,43.8,-1.6,53.6,K4,.95),pxl(-8.4,55.6,1.2,53.2,KO3,.8)],
   pB=[['p',[30,44,46,42.4,58.6,47.4,56,55,38,55.4],K3,{g:'musB',s:.8}],['p',[46.4,49,58.4,48.4,57.8,58,45.4,58],K3,{g:'espB'}],['r',44.2,56.2,18,3.2,K4,{g:'pieB',rr:.5}],pxl(47,52.4,46.4,56,K4,.95),pxl(45,56.6,61.6,56.6,KO3,.7),['p',[46,48.4,58.8,47.8,58.6,51,46,51.6],KO2,{m:'metal',g:'rodB',s:.4}],pxl(46.6,48.8,58.2,48.2,KL,.9)],
  /* los dos brazos hacia delante, con las palmas abiertas contra la hoja */
   bB=[['p',[49,23.6,57.4,22.6,66.4,31.6,61.4,39,50,35.6],K2,{g:'brazoB'}],['p',[59.6,30.6,63.4,38.4,75.4,36.6,74.6,28.4],KO2,{m:'metal',g:'antB',s:.5}],['p',[73.6,23.4,79.2,22.6,80.4,38.6,74.8,39.6],KO2,{m:'metal',g:'manoB',s:.5}],...[0,1,2].map(i=>pxl(75.2,26.6+i*3.4,79.6,26+i*3.4,K2,.2))],
   bD=[['p',[17.6,17.4,27.4,12.6,46,25,41,35.6,23,28.4],K3,{g:'brazoD',s:1}],pxl(19,17.6,27,13.8,K4,.95),pxl(27.6,13.8,45,25.6,K4,.95),['p',[38,26.2,43.4,35.8,62.6,27.8,60.6,17.8],KO,{m:'metal',g:'antD',s:.8}],['p',[59.8,12.4,66.4,11.2,68.2,28.6,61.6,30],KO,{m:'metal',g:'manoD',s:.6}],pxl(38.8,26.6,60.4,18.4,KL,1),pxl(60.6,13,66,12,KL,1),...[0,1,2].map(i=>pxl(62.2,16.4+i*3.6,67,15.6+i*3.6,KO2,.2))];
  P=[...pB,...bB,...pD,...tro.filter(q=>!hom(q)),...bD,...tro.filter(hom),...cab]}
 else P=[...G.sombra,...G.piernas,...G.bb,...tro,...G.bd,...cab];
 return T(P,GUARD_X,0)};
/* a un lado de la puerta, donde se arrodilla */
const GUARD_GX=140;
const GEMAS=[[VER,GEMAS_GUARD2[0]],[AZU,GEMAS_GUARD2[1]],[CIA,GEMAS_GUARD2[2]]];

/* ================= lo común a las cinco películas ================= */
function comunesE(K){const{f,A,nec,fg,suma,halo,cono,nota,gema,fem,opc,ARTE,DIM}=K,o=opc||{},Lg=typeof LEG!=='undefined'?LEG:{},fin=Lg.finales||{};
 /* lo que cambia con la partida */
 const V={salvados:o.salvados??((Lg.colonosMax||0)>0),entregados:o.entregados??((Lg.entregados||0)>0),velo:o.velo??fin.velo,zheVoz:o.voz??!!((Lg.arcos||{}).zhe||{}).voz,
  arco:o.fin??(((Lg.arcos||{})[K.cap]||{}).fin||0),final:o.final??((typeof P!=='undefined'&&P&&P.finalArca)||'sellar')};
 /* los tres timbres: el zumbido (cuerda grave), el reflejo (cristal) y el eco (una voz grave y lejana) */
 const tim=[(fr,at=0,v=.05,d=1.6)=>{nota(fr/2,at,d,v*.8,'sawtooth');nota(fr/2*1.012,at,d,v*.6,'sawtooth')},(fr,at=0,v=.05,d=1.6)=>{nota(fr*2,at,d,v,'sine');nota(fr*4.02,at,d*.5,v*.3,'sine')},(fr,at=0,v=.05,d=1.6)=>{nota(fr/4,at,d*1.3,v*1.7,'sine');nota(fr/4*1.5,at+.08,d,v*.5,'sine')}];
 const acorde=(at=0,v=.05,d=4,afin=1)=>{[293.66,afin?369.99:381,afin?440:452].forEach((n,i)=>tim[i](n,at,v,d))};
 const campana=(at=0,v=.12)=>{for(const[m,a,d]of[[1,1,9],[2,.5,7],[2.76,.4,5],[5.4,.2,3],[8.9,.1,2]])nota(73.4*m,at,d,v*a,'sine')};
 const blanco=(at,d,v=.012)=>{nota(3136,at,d,v,'sine');nota(3143,at,d,v,'sine');nota(4699,at,d,v*.5,'sine')};
 const dosNotas=(at=0)=>{nota(55,at,1.6,.2,'sine');nota(41,at+1,2.2,.2,'sine')};
 /* los anillos del Arca: tres aros de bloques de obsidiana con glifos de oro, inclinados cada uno a su manera.
    tt: su tiempo (para pararlos); lx: hasta dónde ha llegado la luz; mitad: -1 la de detrás, 1 la de delante */
 const ANI=[[134,.2,-.32,.05,56],[176,.3,.18,-.035,72],[224,.14,-.1,.025,92]];
 const anillos=(cx,cy,tt,lx,mitad)=>{ANI.forEach(([rx,ach,tilt,v,n],ri)=>{const ct=Math.cos(tilt),st=Math.sin(tilt);
   f.strokeStyle='#0b0a10';f.lineWidth=2;f.beginPath();f.ellipse(cx,cy,rx,rx*ach,tilt,mitad>0?0:3.1416,mitad>0?3.1416:6.2832);f.stroke();
   for(let k=0;k<n;k++){const a=k/n*6.2832+tt*v,de=Math.sin(a);if((de>0?1:-1)!==mitad)continue;const x0=Math.cos(a)*rx,y0=de*rx*ach,X=cx+x0*ct-y0*st,Y=cy+x0*st+y0*ct,w=ri===2?5:4;
    f.fillStyle='#0b0a10';f.fillRect(sn(X-w/2-.67),sn(Y-2.17),w+1.34,4.34);f.fillStyle=de>0?'#2e2a36':'#1a1820';f.fillRect(sn(X-w/2),sn(Y-1.5),w,3);f.fillStyle=de>0?'#4a4452':'#2a2630';f.fillRect(sn(X-w/2),sn(Y-1.5),w,.67);
    if(k%4===0){const on=X<lx;f.fillStyle=on?'#ffd86a':'#4a3810';f.fillRect(sn(X-.67),sn(Y-.5),1.34,1.34)}}})};
 /* el Arca entera. lx: la luz que la descubre; tt: el giro; oro: brillo de las vetas (0..1) */
 const arca=(t,o2={})=>{const d=A.arca,[cx,cy]=d.c,lx=o2.lx??9999,tt=o2.tt??t,or=o2.oro??1;anillos(cx,cy,tt,lx,-1);f.drawImage(d.im,0,0);
  if(or>0){f.save();f.beginPath();f.rect(0,0,Math.max(0,lx-8),FH);f.clip();f.globalAlpha=or*(.8+.2*Math.sin(t*1.7));f.drawImage(d.oro,0,0);f.restore();suma(()=>{f.save();f.beginPath();f.rect(0,0,Math.max(0,lx-8),FH);f.clip();halo(cx,cy,d.R*1.5,`rgba(${ORO},${.16*or})`);f.restore()})}
  anillos(cx,cy,tt,lx,1);
  if(lx<FW+60){const g=f.createLinearGradient(lx-70,0,lx,0);g.addColorStop(0,'rgba(2,2,5,0)');g.addColorStop(1,'rgba(2,2,5,1)');f.fillStyle=g;f.fillRect(lx-70,0,70,FH);f.fillStyle='rgb(2,2,5)';f.fillRect(lx,0,FW,FH)}};
 /* la flota de la Armada: una línea de puntos grises que cierra el paso. enc: con los motores encendidos */
 const flota=(t,lx=9999,enc=1)=>{for(let i=0;i<17;i++){const x=258+(i%2)*9+h2(i,3)*4,y=44+i*11.6;if(x>lx)continue;f.fillStyle='#0b0a10';f.fillRect(sn(x-.67),sn(y-.67),4,2.67);f.fillStyle=i%5===2?'#aeb8c6':'#7c8794';f.fillRect(sn(x),sn(y),2.67,1.34);
   if(enc)suma(()=>{f.fillStyle=`rgba(140,200,255,${.5+.3*Math.sin(t*9+i)})`;f.fillRect(sn(x+2.67),sn(y+.34),1.34,.67)})}};
 /* la puerta: las dos hojas se apartan (ab: 0 cerrada … 1 abierta del todo). Detrás solo hay blanco */
 const puertaD=(d,ab,luzS=1)=>{const[px,py,pw,ph]=PU,g=pw/2*ab,H=A.hoja;f.save();f.beginPath();f.rect(px,py,pw,ph);f.clip();
  if(g>0){f.fillStyle='#ffffff';f.fillRect(320-g,py,g*2,ph)}f.drawImage(H,sn(px-g),py);f.translate(sn(px+pw+g),py);f.scale(-1,1);f.drawImage(H,0,0);f.restore();
  if(g>0&&luzS>0)suma(()=>{halo(320,py+ph*.5,(70+g*3.4)*luzS,`rgba(255,255,255,${(.34+.4*ab)*luzS})`);const e=(FH-d.yS)*(1.1+ab*2.4);
   f.fillStyle=`rgba(255,255,255,${(.14+.26*ab)*luzS})`;f.beginPath();f.moveTo(320-g,d.yS);f.lineTo(320+g,d.yS);f.lineTo(320+g+e,FH);f.lineTo(320-g-e,FH);f.fill()})};
 /* enciende glifos (los de las columnas o los del marco). fn(i) → brillo 0..1 */
 const enciende=(lista,fn)=>suma(()=>lista.forEach(([x,y,w,h],i)=>{const a=fn(i);if(a<=0)return;f.fillStyle=`rgba(${ORO},${.8*a})`;f.fillRect(x,y,w,h);halo(x+w/2,y+h/2,14,`rgba(${ORO},${.4*a})`)}));
 /* el Guardián. pose: la de GUARD. gem: brillo de cada gema */
 const kG=3,guard=pose=>nec('guard'+pose,()=>figura(SOB(GUARD(pose),.9),GUARD_W,GUARD_H,kG,{ax:32+GUARD_X,ay:60.4,an:pose===1||pose===2||pose===4?40:27}));
 const guardian=(x,y,pose,gem=[1,1,1],o2={})=>{const F=guard(pose);pisa(f,F,x,y,{so:o2.so??.5,sy:.16,fl:o2.fl,al:o2.al});
  suma(()=>GEMAS.forEach(([c],i)=>{const a=gem[i]*(o2.al??1);if(a<=0)return;const[qx,qy]=guardGema(pose,i),X=x-F.ax+1+(o2.fl?GUARD_W-qx:qx)*kG,Y=y-F.ay+1+qy*kG;halo(X,Y,7.4*kG,`rgba(${c},${.8*a})`);f.fillStyle=`rgba(${c},${a})`;f.fillRect(sn(X-1.5*kG),sn(Y-1.5*kG),3*kG,3*kG);f.fillStyle=`rgba(255,255,255,${a})`;f.fillRect(sn(X-.6*kG),sn(Y-1*kG),.8*kG,.8*kG)}))};
 /* el capitán con la carta: guarda el arma. brazo: 1 con la mano tendida hacia el marco. Mirando a la izquierda, la mano queda en x-16, y-21 (con el brazo tendido, en x-24, y-39) */
 const capMano=(brazo=0)=>nec('capMano'+brazo,()=>figura(poseaT(ARTE.cap(0),{sinArma:1,...(brazo?{hom:-64}:{})}),DIM.cap[0],DIM.cap[1],1.5,DIM.cap[2]));
 /* el capitán ante la puerta: a contraluz, pero con sus colores y un filo de luz por delante, para que no se pierda en la sala. Mira a la izquierda (fl:1) */
 const capPuerta=(brazo=0)=>nec('capPuerta'+brazo,()=>{const F=capMano(brazo),G=figTinte(F,'#0a0814',.34),[c,x]=cv2(F.w,F.h);x.drawImage(F.im,0,0);x.globalCompositeOperation='source-in';x.fillStyle='#fff4d6';x.fillRect(0,0,F.w,F.h);x.globalCompositeOperation='destination-out';x.drawImage(F.im,-1.67,.67);G.im.getContext('2d').globalCompositeOperation='source-over';G.im.getContext('2d').drawImage(c,0,0);return G});
 /* la carta entera, dorada, con su halo */
 const llave=(cx,cy,rad,ang,a=1,caras=CARO)=>{if(a>0)suma(()=>halo(cx,cy,rad*4.2,`rgba(${ORO},${.5*a})`));gema(f,cx,cy,rad,ang,{grietas:caras===CAR3?1:.22,rojaOn:0,caras})};
 /* la ola dorada que cruza la pantalla de izquierda a derecha (el canto de la llave llega a otro sitio) */
 const ola=(t,t0=0,d=1.2)=>{const k=(t-t0)/d;if(k<=0||k>=1)return;const x=lerp(-160,FW+160,k);suma(()=>{const g=f.createLinearGradient(x-160,0,x+60,0);g.addColorStop(0,`rgba(${ORO},0)`);g.addColorStop(.8,`rgba(${ORO},.5)`);g.addColorStop(1,`rgba(${ORO},0)`);f.fillStyle=g;f.fillRect(x-160,0,220,FH)})};
 /* el Comprador: nunca se le ve la cara. Una silueta a contraluz, sentada, y dos puntos de luz dorada.
    (cx,cy): los ojos; s: tamaño; oj: brillo de los puntos; ven: la ventana de detrás */
 const comprador=(cx,cy,s,oj,ven=1)=>{const X=x=>cx+x*s,Y=y=>cy+(y-82)*s;if(ven>0){suma(()=>{f.fillStyle=`rgba(30,34,52,${.5*ven})`;f.fillRect(X(-90),Y(20),180*s,150*s);halo(cx,Y(90),220*s,`rgba(40,46,80,${.3*ven})`)});f.fillStyle='#020203';f.fillRect(X(-2),Y(20),4*s,150*s);f.fillRect(X(-90),Y(92),180*s,3*s)}
  f.fillStyle='#030306';f.beginPath();f.moveTo(X(-70),Y(236));f.lineTo(X(-62),Y(150));f.quadraticCurveTo(X(-56),Y(120),X(-24),Y(112));f.lineTo(X(-18),Y(96));f.quadraticCurveTo(X(-22),Y(62),X(0),Y(58));f.quadraticCurveTo(X(22),Y(62),X(18),Y(96));f.lineTo(X(24),Y(112));f.quadraticCurveTo(X(56),Y(120),X(62),Y(150));f.lineTo(X(70),Y(236));f.fill();
  if(oj>0)suma(()=>{for(const d2 of[-8,8]){halo(X(d2),cy,12*s,`rgba(255,200,90,${.9*oj})`);f.fillStyle=`rgba(255,236,170,${oj})`;f.fillRect(sn(X(d2)-Math.max(.67,s)),sn(cy-Math.max(.67,s)),Math.max(1.34,2*s),Math.max(1.34,2*s))}})};
 return{V,tim,acorde,campana,blanco,dosNotas,anillos,arca,flota,puertaD,enciende,guardian,capMano,capPuerta,guard,kG,llave,ola,comprador}}

/* ================= E1 · Apertura: la llave entera ================= */
function planosE1(K){const{f,A,nec,fg,luz,cono,suma,halo,estrellas,motas,paso,gema,motivo,golpe,nota,sacudir,fem}=K,{nave,tobera,ventanal,dotacion,tinta,letras,cielo}=comunes(K),{V,tim,acorde,dosNotas,arca,flota,llave,ola,comprador}=comunesE(K),PL=[];
 const bg=()=>{CINE.cieloLugar('kessa');return nec('bgEsp',()=>fondo('espacio'))},elArca=()=>nec('arca',arcaDec);

 /* P01 · tres luces: siempre habían apuntado a sitios distintos. Se inclinan unas hacia otras, despacio, y se tocan */
 PL.push({n:'E1 P01 · Tres luces',dur:8,musica:0,mudo:[0,9],voz:[['e1_narr1',2.6,'voz',{d:4.6}]],son:[[6.6,'fx_cristal',.6]],ton:[[.5,()=>tim[0](293.66,0,.06,2.4)],[1.4,()=>tim[1](381,0,.06,2.4)],[2.3,()=>tim[2](452,0,.06,2.6)],[6.7,()=>motivo(.06)]],
  pre(){nec('puente',puente)},
  dib(t){const cx=320,cy=158,k=ease((t-1.2)/5.4),toc=ease((t-6.6)/.5),A0=[-2.5,-1.571,-.64],la=.5+.5*Math.sin(t*4);f.fillStyle='#04040a';f.fillRect(0,0,FW,FH);f.save();f.globalAlpha=.22;f.drawImage(A.puente.im,0,-10);f.restore();
   f.fillStyle='#0a0c14';f.fillRect(0,232,FW,46);f.fillStyle='#1c2230';f.fillRect(0,232,FW,1.34);
   suma(()=>{TRES.forEach((c,i)=>{const a=lerp(A0[i],-1.571+(i-1)*.012,k)+Math.sin(t*.9+i*2)*.02*(1-k),en=ease((t-.4-i*.9)/.6);if(en<=0)return;
     cono(cx,cy-18,a,.05,300,`rgba(${c},${.16*en})`);cono(cx,cy-18,a,.014,300,`rgba(${c},${.5*en})`);halo(cx+Math.cos(a)*60,cy-18+Math.sin(a)*60,34,`rgba(${c},${.22*en})`)});
    halo(cx,cy,120+la*10,`rgba(${CIA},.16)`);if(toc>0){halo(cx,cy-150,90*toc,`rgba(255,246,208,${.8*toc})`);halo(cx,cy,200*toc,`rgba(${ORO},${.3*toc})`)}});
   gema(f,cx,cy,52,-.67+t*.03,{grietas:1,rojaOn:0,caras:CAR3});
   luz(.5,[{x:cx,y:cy,r:210+toc*60,col:`rgba(${toc>0?ORO:CIA},.5)`,a:.3+.2*toc}])}});

 /* P02 · oro: las tres luces son una sola. Las grietas se cierran, con un sonido de hielo al revés, y la carta se eleva.
    Corte al puente entero, bañado en oro */
 PL.push({n:'E1 P02 · Oro',dur:9.4,musica:0,mudo:[0,4.4],voz:[['e1_narr2',1,'voz',{d:8}]],son:[[.3,'fx_llave',.8],[4.5,'fx_fragmento',.6]],ton:[[.2,()=>{for(let i=0;i<9;i++)nota(900+i*170,.3+i*.36,.3,.03,'triangle')}],[4.5,()=>acorde(0,.07,5)],[4.6,()=>golpe(.24)]],
  pre(){const d=nec('puente',puente);for(const n of['cap','triA','triB'])fg(n,d.k)},
  dib(t){if(t<4.5){const cx=320,cy=158-ease((t-1)/3.4)*26,gr=1-ease((t-.4)/3.4)*.78,la=.5+.5*Math.sin(t*3),oro=ease(t/.5);f.fillStyle='#06050a';f.fillRect(0,0,FW,FH);f.save();f.globalAlpha=.22;f.drawImage(A.puente.im,0,-10);f.restore();f.fillStyle='#0a0c14';f.fillRect(0,232,FW,46);f.fillStyle='#2a2414';f.fillRect(0,232,FW,1.34);
    suma(()=>{cono(cx,cy-18,-1.571,.05,300,`rgba(${ORO},${.2*oro})`);cono(cx,cy-18,-1.571,.016,300,`rgba(255,246,208,${.5*oro})`);halo(cx,cy,150+la*14,`rgba(${ORO},.34)`)});
    gema(f,cx,cy,52,-.67+t*.05,{grietas:gr,rojaOn:0,caras:CARO});
    /* los destellos de cada grieta al cerrarse */
    suma(()=>{for(let i=0;i<9;i++){const u=(t-.3-i*.36)/.3;if(u<0||u>1)continue;const a=i*2.4,x=cx+Math.cos(a)*30,y=cy+Math.sin(a)*40-8;halo(x,y,16*(1-u),'rgba(255,255,255,.9)');f.fillStyle=`rgba(255,255,255,${1-u})`;f.fillRect(sn(x-8*(1-u)),sn(y-.34),16*(1-u),.67)}});
    luz(.46,[{x:cx,y:cy,r:240,col:`rgba(${ORO},.55)`,a:.4}]);const fl=1-cl(t/.4);if(fl>0){f.fillStyle=`rgba(255,246,208,${fl*.8})`;f.fillRect(0,0,FW,FH)}}
   else{const d=A.puente,u=t-4.5,gx=d.carta[0],gy=d.carta[1]-22-ease(u/3)*26+Math.sin(u*1.3)*1.4,la=.5+.5*Math.sin(u*2.4);
    ventanal(d,(x,y,w,h)=>{estrellas(t,.3,x,y,w,h,150);suma(()=>halo(x+w*.8,y+h*.4,120,`rgba(${ORO},.14)`))});f.drawImage(d.im,0,0);dotacion(d,{sentado:0});
    tinta('rgb(255,222,150)',.5);suma(()=>{for(let i=0;i<12;i++){const a=i/12*6.283+u*.14;cono(gx,gy,a,.05,360,`rgba(${ORO},.035)`)}});llave(gx,gy,9,u*.5);
    luz(.36,[{x:gx,y:gy,r:300+la*20,col:`rgba(${ORO},.6)`,a:.42},{x:320,y:150,r:330,f:.7}]);const fl=1-cl(u/.5);if(fl>0){f.fillStyle=`rgba(255,246,208,${fl})`;f.fillRect(0,0,FW,FH)}}}});

 /* P03 · canta: tu nave, pequeña en el vacío. De ella sale una onda dorada que se abre hasta salirse de la pantalla */
 PL.push({n:'E1 P03 · Canta',dur:7.4,amb:'amb_espacio',musica:0,mudo:[0,8],voz:[['e1_narr3',1.6,'voz',{d:3.8}]],ton:[[.5,()=>{acorde(0,.06,6.4);for(const n of[587.33,739.99,880])nota(n,.2,6,.03,'sine')}]],
  pre(){bg();nave(20)},
  dib(t){const nv=nave(20),X=310,Y=139-nv.height/2;cielo(120+t*2,40);estrellas(t,.15);
   suma(()=>{for(let i=0;i<5;i++){const u=(t-.5-i*1.25)/5.2;if(u<=0||u>1)continue;const r=u*520,a=(1-u)*(1-u);for(const[w,al]of[[9,.1],[3.4,.3],[1,.9]]){f.strokeStyle=`rgba(${w<2?'255,240,190':ORO},${al*a})`;f.lineWidth=w;f.beginPath();f.arc(X+10,139,r,0,6.2832);f.stroke()}}
    halo(X+10,139,40+Math.sin(t*3)*4,`rgba(${ORO},.7)`)});
   tobera(X+1,Y+nv.height/2,nv.height*.5,t,.5);f.drawImage(nv,sn(X),sn(Y));luz(.2,[{x:X+10,y:139,r:420,f:.9,col:`rgba(${ORO},.3)`,a:.2}])}});

 /* P04 · los que la oyen: cuatro planos cortos. Cada uno empieza cuando la luz dorada entra en el sitio */
 /* 1 · Hask: ni se gira. Levanta una mano y toda la flota, detrás del ventanal, enciende motores a la vez */
 PL.push({n:'E1 P04a · La oye Hask',dur:4.4,musica:1,son:[[2.5,'nave']],ton:[[.2,()=>golpe(.24)],[.9,()=>nota(1760,0,1.4,.03,'sine')]],
  pre(){nec('puenteH',puenteHask);bg();nec('insig',()=>tinte(raster(Math.ceil(60*.62),Math.ceil(92*.62),SCN(INSIGNIAH(0),.62)),'#0c1420',.5));nec('haskEsp',()=>figTinte(figura(SOB(HASK(0)),FIG2[0],FIG2[1],3.5,FIG2[2]),'#05070c',.94))},
  dib(t){const d=A.puenteH,[vx,vy,vw,vh]=d.vent,I=A.insig,man=ease((t-1.9)/.5),enc=ease((t-2.5)/.5),H=A.haskEsp,hx=300,hy=258;
   f.save();f.beginPath();f.rect(vx,vy,vw,vh);f.clip();f.drawImage(A.bgEsp,-200,-60);estrellas(t,.1,vx,vy,vw,vh,120);
   /* la flota, en tres filas que se pierden */
   [[.5,vy+24,9],[.72,vy+52,7],[1,vy+92,5]].forEach(([s,y,n],r)=>{for(let i=0;i<n;i++){const x=vx+30+i*(vw-60)/(n-1)+(r%2?18:0)-I.width*s/2;f.drawImage(I,sn(x),sn(y),I.width*s,I.height*s);
     if(enc>0)suma(()=>{for(const ex of[18,28,36,44]){const X=x+(ex+2.5)*.62*s,Y2=y+2*s;halo(X,Y2,9*s*enc,`rgba(140,200,255,${.8*enc})`);f.fillStyle=`rgba(220,240,255,${enc})`;f.fillRect(sn(X-s),sn(Y2-6*s*enc),2*s,6*s*enc)}})}});
   f.restore();f.drawImage(d.im,0,0);
   /* el objeto que no es de la Armada: obsidiana con una veta de oro */
   const ob=ease((t-.75)/.3);f.fillStyle='#0b0a10';f.fillRect(425.3,196.3,23.4,12.4);f.fillStyle='#1c1a22';f.fillRect(426.67,197.67,20.67,9.67);f.fillStyle='#2e2a36';f.fillRect(426.67,197.67,20.67,1.34);f.fillStyle=ob>0?'#ffd86a':'#5a4418';f.fillRect(429.34,202,15.34,1.34);if(ob>0)suma(()=>halo(437,202,26+Math.sin(t*6)*3,`rgba(${ORO},${.7*ob})`));
   /* Hask, de espaldas, a contraluz. El brazo */
   pisa(f,H,hx,hy,{so:.5});if(man>0){const bx=hx+13,by=hy-84,a=lerp(1.2,-.9,man),ex=bx+Math.cos(a)*34,ey=by+Math.sin(a)*34;f.strokeStyle='#05070c';f.lineWidth=11;f.lineCap='round';f.beginPath();f.moveTo(bx,by);f.lineTo(ex,ey);f.stroke();f.lineCap='butt';f.fillStyle='#0a0e16';f.fillRect(sn(ex-5),sn(ey-9),10,10)}
   ola(t,0,1.1);luz(.36,[{x:320,y:100,r:340,f:.85},{x:437,y:202,r:80*ob,col:`rgba(${ORO},.6)`,a:.5*ob,f:ob}])}});
 /* 2 · Ojo Rojo: mitad hombre, mitad máquina. Se enciende un ojo. Después, el otro. Se pone de pie */
 PL.push({n:'E1 P04b · La oye Ojo Rojo',dur:4.4,amb:'amb_hangar',musica:1,son:[[1.2,'click'],[1.9,'click'],[2.9,'golpeMetal'],[3.3,'golpeMetal']],ton:[[.2,()=>golpe(.24)],[2.8,()=>{nota(62,0,1.4,.2,'sawtooth');nota(93,.05,1,.1,'square')}]],
  pre(){nec('taller',taller);nec('ojoR',()=>figura(SOB(PER_OJOREC2(0)),FIG2_OJO[0],FIG2_OJO[1],2.1,FIG2_OJO[2]))},
  dib(t){const d=A.taller,F=A.ojoR,x=330,up=ease((t-2.8)/.9),dy=30*(1-up),o1=ease((t-1.2)/.12),o2=ease((t-1.9)/.12),E=[[35.6,17.8],[40,16.8]].map(([gx,gy])=>[x-F.ax+1+gx*F.k,d.suelo-F.ay+1+gy*F.k+dy])/* la lente de la placa y el otro ojo, en el dibujo nuevo */;if(t>2.8&&t<3.5)sacudir(.05);
   f.drawImage(d.im,0,0);pisa(f,F,x,d.suelo,{dy,rec:d.suelo+1,so:.5});
   /* el taburete de hierro donde estaba sentado */
   if(up<.6){f.fillStyle='#0b0a10';f.fillRect(x-30,d.suelo-22,60,5);f.fillRect(x-24,d.suelo-17,6,17);f.fillRect(x+18,d.suelo-17,6,17)}
   ola(t,0,1.1);luz(.74,[{x:90,y:46,r:170,f:.6},{x:520,y:170,r:120,f:.4},{x:x,y:d.suelo-70,r:120*up,f:.5*up},...[[o1,0],[o2,1]].map(([a,i])=>({x:E[i][0],y:E[i][1],r:(34+Math.sin(t*7+i)*3)*a,col:'rgba(255,50,60,.95)',a:.9*a,f:.7*a}))]);
   suma(()=>{[[o1,0],[o2,1]].forEach(([a,i])=>{if(a>0){f.fillStyle=`rgba(255,220,220,${a})`;f.fillRect(sn(E[i][0]-1),sn(E[i][1]-1),2,2)}})})}});
 /* 3 · el leviatán que duerme en la Frontera: la onda le pasa por encima y abre el ojo del todo */
 PL.push({n:'E1 P04c · La oye el que duerme',dur:4.4,amb:'amb_espacio',musica:1,son:[[1.6,'fx_canto',.8]],ton:[[.2,()=>golpe(.24)],[1.7,()=>{tim[2](440,0,.08,3);nota(82,0,3,.1,'sine')}]],
  pre(){nec('durmiente',CINE.B.durmiente);bg()},
  dib(t){const d=A.durmiente,oj=ease((t-1.7)/.9),re=Math.sin(t*.55)*1.2,[ox,oy]=d.ojo;cielo(40,50);estrellas(t,.2);f.drawImage(d.im,0,sn(re));
   if(oj>0){f.fillStyle='#04060c';f.beginPath();f.ellipse(ox,oy+re,13,7*oj+.6,0,0,6.283);f.fill();suma(()=>{f.fillStyle=`rgba(150,240,255,${.9*oj})`;f.beginPath();f.ellipse(ox,oy+re,9*oj,5.4*oj,0,0,6.283);f.fill();halo(ox,oy+re,54*oj,`rgba(120,230,255,${.6*oj})`)});f.fillStyle='#04060c';f.fillRect(ox-.8,oy+re-5*oj,1.6,10*oj)}
   ola(t,0,1.5);luz(.6,[{x:330,y:140,r:520,f:.8},{x:ox,y:oy,r:100*oj,col:'rgba(120,230,255,.6)',a:.5*oj,f:oj}])}});
 /* 4 · el Comprador: un comunicador se enciende sobre una mesa. Detrás, dos puntos de luz dorada */
 PL.push({n:'E1 P04d · La oye el Comprador',dur:5,amb:null,musica:0,mudo:[0,6],son:[[.9,'click']],ton:[[.2,()=>golpe(.24)],[1.3,()=>dosNotas()]],
  dib(t){const cx=FW/2,en=ease((t-.9)/.5),oj=ease((t-2.6)/.6),pp=en*(.5+.5*Math.sin(t*9));f.fillStyle='#020203';f.fillRect(0,0,FW,FH);comprador(cx,82,1,oj,en);
   f.fillStyle='#07070b';f.fillRect(0,214,FW,64);f.fillStyle='#14141c';f.fillRect(0,214,FW,1.34);
   f.fillStyle='#15161e';f.fillRect(cx-150,204,44,12);f.fillStyle='#0a0b10';f.fillRect(cx-146,206,26,7);suma(()=>{f.fillStyle=`rgba(255,190,80,${pp})`;f.fillRect(cx-116,207,5,5);halo(cx-113,209,30,`rgba(255,190,80,${.5*pp})`)});
   ola(t,0,1.3)}});

 /* P05 · el Arca: la luz dorada descubre, de izquierda a derecha, lo que había en la zona sin estrellas */
 PL.push({n:'E1 P05 · El Arca',dur:12.4,amb:'amb_arca',musica:2,son:[[8.4,'fx_paso_nave',.5]],ton:[[1,()=>{for(let i=0;i<8;i++)nota([146.8,220,293.7,370,440,587,740,880][i],i*.9,3,.025,'sine')}],[8.6,()=>golpe(.3)]],
  pre(){elArca();bg();nave(14)},
  dib(t){const lx=lerp(-40,FW+80,ease((t-.8)/7.6)),nv=nave(14),X=-20+ease((t-8.6)/3.6)*74,Y=236;f.fillStyle='#020205';f.fillRect(0,0,FW,FH);
   /* las últimas estrellas y los últimos huesos del cementerio, a la izquierda */
   f.save();f.beginPath();f.rect(0,0,200,FH);f.clip();estrellas(t,.1,0,0,200,FH,70);f.restore();const g0=f.createLinearGradient(90,0,210,0);g0.addColorStop(0,'rgba(2,2,5,0)');g0.addColorStop(1,'rgba(2,2,5,1)');f.fillStyle=g0;f.fillRect(90,0,120,FH);
   for(let i=0;i<5;i++){const bx=10+i*26,by=268-i*5,r=60-i*8;for(const[w,c]of[[4.6,'#0b0a10'],[2,'#5a6676'],[.67,'#9aa6b6']]){f.strokeStyle=c;f.lineWidth=w;f.beginPath();f.arc(bx+r*.7,by,r,3.5,4.9);f.stroke()}}
   arca(t,{lx,oro:ease((t-2)/3)});flota(t,lx-20,1);
   if(t>8.4){suma(()=>{f.fillStyle='rgba(120,200,255,.6)';f.fillRect(X-4,Y+nv.height/2-.3,4,.67);halo(X+nv.width*.5,Y+nv.height/2,18,`rgba(${ORO},.6)`)});f.drawImage(nv,sn(X),sn(Y))}
   luz(.1,[{x:320,y:140,r:500,f:.9}])}});

 /* P06 · lo que hiciste: hasta tres planos cortos, según la partida */
 if(V.salvados)PL.push({n:'E1 P06a · Una señal amiga',dur:6.4,musica:1,voz:[['e1_trip_'+(fem?'f':'m'),1.2,'tripA',{d:5}]],son:[[.4,'radar'],[1,'fx_radio',.5],[1.4,'radar'],[2.4,'radar']],
  pre(){const d=nec('puente',puente);for(const n of['cap','triA','triB'])fg(n,d.k)},
  dib(t){const d=A.puente,gx=d.carta[0],gy=d.carta[1]-46+Math.sin(t*1.3)*1.4;
   /* el ventanal hace de pantalla: las naves de los colonos, remendadas, esperando en formación */
   ventanal(d,(x,y,w,h)=>{f.fillStyle='#04120c';f.fillRect(x,y,w,h);f.fillStyle='rgba(60,200,120,.14)';for(let X=x;X<x+w;X+=26)f.fillRect(X,y,.67,h);for(let Y=y;Y<y+h;Y+=20)f.fillRect(x,Y,w,.67);
    const bar=((t*.5)%1)*w;suma(()=>{f.fillStyle='rgba(90,255,150,.12)';f.fillRect(x+bar-30,y,30,h)});
    for(let i=0;i<9;i++){const r=Math.ceil(i/2),s=i%2?1:-1,X=x+w*.5+(i?s*r*38:0),Y=y+24+r*14,a=cl((t-.4-i*.18)/.3)*(.7+.3*Math.sin(t*4+i));if(a<=0)continue;f.fillStyle=`rgba(120,255,170,${a})`;f.fillRect(sn(X-3),sn(Y),6,8);f.fillRect(sn(X-1),sn(Y-4),2,4);f.fillRect(sn(X-6),sn(Y+4),3,4);f.fillRect(sn(X+3),sn(Y+4),3,4);suma(()=>halo(X,Y+4,12,`rgba(90,255,150,${.4*a})`))}
    f.globalAlpha=cl((t-.6)/.4);f.font='8px Silkscreen';f.textAlign='left';f.fillStyle='#7dff9a';f.fillText('SEÑAL AMIGA · COLONIAS CAÍDAS',x+10,y+12);f.globalAlpha=1});
   f.drawImage(d.im,0,0);dotacion(d,{sentado:1});llave(gx,gy,7,t*.5);tinta('rgb(255,232,180)',.24);
   luz(.4,[{x:320,y:110,r:300,f:.8,col:'rgba(90,255,150,.3)',a:.2},{x:gx,y:gy,r:150,col:`rgba(${ORO},.5)`,a:.34,f:.6}])}});
 PL.push({n:'E1 P06b · Hask',dur:9,musica:1,voz:[[V.entregados?'e1_hask2':'e1_hask1',1.3,'hask',{d:7}]],son:[[.5,'fx_holo_on',.8]],
  pre(){const d=nec('puente',puente);for(const n of['cap','triA','triB'])fg(n,d.k);nec('haskHolo',()=>haskLuz(3.3))},
  dib(t){const d=A.puente,en=ease((t-.5)/.5),hx=250,hy=264,par=(Math.sin(t*23)>.9?.6:1)*(Math.sin(t*5.1)>.975?.3:1),gx=d.carta[0],gy=d.carta[1]-46+Math.sin(t*1.3)*1.4;
   ventanal(d,(x,y,w,h)=>{estrellas(t,.3,x,y,w,h,150);suma(()=>halo(x+w*.8,y+h*.4,120,`rgba(${ORO},.12)`))});f.drawImage(d.im,0,0);dotacion(d);llave(gx,gy,7,t*.5);
   /* el proyector del suelo, su cono de luz y la figura, por la que se ve el puente */
   if(en>0){suma(()=>{cono(hx,hy+2,-1.57,.46,176,`rgba(255,170,40,${.13*en})`);for(const[a,l]of[[34,.5],[24,.8],[13,1]]){f.strokeStyle=`rgba(255,196,80,${l*en})`;f.lineWidth=1.34;f.beginPath();f.ellipse(hx,hy+2,a,a*.2,0,0,6.283);f.stroke()}halo(hx,hy,34,`rgba(255,180,60,${.7*en})`)});
    pisa(f,A.haskHolo,hx+(Math.sin(t*31)>.96?2:0),hy-6,{al:.7*en*par,so:0});suma(()=>{pisa(f,A.haskHolo,hx,hy-6,{al:.24*en*par,so:0});halo(hx,hy-66,84,`rgba(255,160,40,${.24*en*par})`)})}
   tinta('rgb(255,214,140)',.34);luz(.4,[{x:320,y:150,r:320,f:.85},{x:hx,y:hy-60,r:150,col:'rgba(255,170,50,.6)',a:.45*en,f:en},{x:gx,y:gy,r:150,col:`rgba(${ORO},.5)`,a:.34,f:.6}])}});
 if(V.velo==='calido')PL.push({n:'E1 P06c · El Reflejo late',dur:5.6,musica:1,voz:[['e1_narr4',.8,'voz',{d:4.4}]],son:[[.5,'fx_latido',.6]],ton:[[.6,()=>tim[1](369.99,0,.05,3)],[2.6,()=>tim[1](369.99,0,.04,3)]],
  pre(){nec('puente',puente)},
  dib(t){const cx=320,cy=136,p=.5+.5*Math.sin(t*2.1);f.fillStyle='#06050a';f.fillRect(0,0,FW,FH);f.save();f.globalAlpha=.2;f.drawImage(A.puente.im,0,0);f.restore();llave(cx,cy,54,-.6+t*.04);
   suma(()=>{halo(cx-6,cy+8,30+p*16,`rgba(${AZU},${.5+.3*p})`);f.fillStyle=`rgba(220,232,255,${.5+.4*p})`;f.fillRect(sn(cx-7.34),sn(cy+6.67),2.67,2.67)});
   luz(.46,[{x:cx,y:cy,r:240,col:`rgba(${ORO},.5)`,a:.36}])}});

 /* P07 · a sus puestos: el capitán corta el holograma con la mano y coge la carta del aire */
 PL.push({n:'E1 P07 · A sus puestos',dur:6.6,musica:2,voz:[['e1_cap',1.7,'cap',{d:4.4}]],son:[[.3,'fx_holo_off',.8],[.5,'click']],ton:[[1.2,()=>motivo(.07)]],
  pre(){nec('puente',puente);nec('capP',()=>fg('cap',8));nec('haskHolo2',()=>haskLuz(6))},
  dib(t){const C=A.capP[0],co=ease((t-.9)/.6),gx=lerp(486,420,co),gy=lerp(70,150,co)+Math.sin(t*1.4)*1.5*(1-co),ho=1-ease((t-.3)/.3),ba=(t-.6)/2.2;
   f.fillStyle='#06050a';f.fillRect(0,0,FW,FH);f.save();f.globalAlpha=.3;f.drawImage(A.puente.im,-30,-30);f.restore();
   if(ho>0){f.save();f.translate(0,300);f.scale(1,Math.max(.03,ho));f.translate(0,-300);pisa(f,A.haskHolo2,110,300,{al:.6*ho*(Math.sin(t*40)>0?1:.5),so:0});f.restore()}
   pisa(f,C,300,338,{so:0});llave(gx,gy,lerp(12,9,co),t*.6);
   /* la luz dorada le cruza la cara */
   if(ba>0&&ba<1)suma(()=>{const x=lerp(140,520,ba),g=f.createLinearGradient(x-60,0,x+60,0);g.addColorStop(0,`rgba(${ORO},0)`);g.addColorStop(.5,`rgba(${ORO},.3)`);g.addColorStop(1,`rgba(${ORO},0)`);f.fillStyle=g;f.beginPath();f.moveTo(x-60,0);f.lineTo(x+60,0);f.lineTo(x-20,FH);f.lineTo(x-140,FH);f.fill()});
   luz(.4,[{x:gx,y:gy,r:230,col:`rgba(${ORO},.6)`,a:.44},{x:300,y:130,r:220,f:.8}])}});

 /* P08 · título: tu nave avanza hacia la línea de la Armada y, detrás, el Arca */
 PL.push({n:'E1 P08 · Título',dur:9.4,amb:'amb_espacio',musica:3,son:[[.1,'fx_subida',.7],[1.5,'fx_golpe_titulo']],ton:[[1.5,()=>golpe(.3)],[1.6,()=>acorde(0,.05,6)]],
  pre(){elArca();bg();nave(22)},
  dib(t){const nv=nave(22),X=24+t*9,Y=208;f.fillStyle='#020205';f.fillRect(0,0,FW,FH);f.save();f.beginPath();f.rect(0,0,230,FH);f.clip();estrellas(t,.1,0,0,230,FH,80);f.restore();
   arca(t,{});flota(t,9999,1);suma(()=>halo(X+nv.width*.5,Y+nv.height/2,24,`rgba(${ORO},.5)`));tobera(X+1,Y+nv.height/2,nv.height*.5,t,.6);f.drawImage(nv,sn(X),sn(Y));
   luz(.12,[{x:320,y:140,r:500,f:.9}]);
   letras('EL ARCA',150,116,46,t,1.6,'#ffe07a',.14);const a=ease((t-3.4)/.8);f.globalAlpha=a;f.textAlign='center';f.fillStyle='#a8842e';f.fillRect(72,126,156,.67);f.font='8px Silkscreen';f.fillStyle='#0b0a10';f.fillText('SECTOR I · LA ANTESALA',150.67,140.67);f.fillStyle='#ffe9a8';f.fillText('SECTOR I · LA ANTESALA',150,140);f.globalAlpha=1}});
 return PL}

/* ================= E2 · La puerta se abre ================= */
function planosE2(K){const{f,A,nec,fg,luz,cono,suma,halo,motas,paso,gema,motivo,golpe,nota,sacudir,cap,fem}=K,{tinta}=comunes(K),{V,tim,acorde,blanco,puertaD,enciende,guardian,guard,capMano,capPuerta,llave}=comunesE(K),PL=[];
 const sala=()=>{nec('hoja',hojaDec);return nec('sala',salaDec)},GX=GUARD_GX;
 const latido=(d,t,fu=1)=>enciende(d.glifos,i=>fu*(.25+.2*Math.sin(t*1.6+i*.7)));

 /* P01 · el coloso se arrodilla: las tres gemas de su pecho se apagan una tras otra */
 PL.push({n:'E2 P01 · El coloso se arrodilla',dur:9.4,musica:0,mudo:[0,10],voz:[['e2_narr1',2.6,'voz',{d:6.4}]],son:[[1.7,'fx_guardian'],[1.7,'golpeMetal'],[2,'golpeMetal'],[4.6,'click'],[4.6,'fx_gema_apaga',.8],[5.7,'click'],[5.7,'fx_gema_apaga',.8],[6.8,'click'],[6.8,'fx_gema_apaga',.9]],ton:[[1.8,()=>golpe(.34)],[4.6,()=>tim[0](293.66,0,.05,1.4)],[5.7,()=>tim[1](369.99,0,.05,1.4)],[6.8,()=>tim[2](440,0,.05,1.6)]],
  pre(){sala();guard(0);guard(1);capPuerta()},
  dib(t){const d=sala(),rod=t>1.8,g=[4.6,5.7,6.8].map(a=>1-ease((t-a)/.5));if(t>1.75&&t<2.2)sacudir(.1);
   f.drawImage(d.im,0,0);puertaD(d,0);latido(d,t);guardian(GX,d.suelo-4+(rod?0:-ease((t-1)/.8)*-6),rod?1:0,g);
   /* el polvo que levanta la rodilla */
   if(t>1.8&&t<3)for(let i=0;i<16;i++){const e=(t-1.8)/1.2,x=GX+(h2(i,1)-.5)*120*(.4+e),y=d.suelo-2-h2(i,2)*20*e;f.fillStyle=`rgba(200,190,170,${.5*(1-e)})`;f.fillRect(sn(x),sn(y),1.34,1.34)}
   pisa(f,capPuerta(),440,266,{so:.4,fl:1});motas(t,ORO,40,.4);
   luz(.46,[{x:320,y:110,r:300,f:.8},{x:GX,y:d.suelo-90,r:190,f:.6}])}});

 /* P02 · la rendija: una línea de luz blanca entre las dos hojas. No se ve nada al otro lado. La carta se calla */
 PL.push({n:'E2 P02 · La rendija',dur:10.4,musica:0,mudo:[0,11],voz:[['e2_narr2',2.4,'voz',{d:6}]],son:[[.4,'puertaLejos'],[6.4,'fx_gema_apaga',.6]],ton:[[0,()=>acorde(0,.035,6.4)],[.5,()=>nota(49,0,5,.1,'sine')],[6.4,()=>blanco(0,4.4)]],
  pre(){sala();guard(1);capPuerta()},
  dib(t){const d=sala(),ab=ease((t-.5)/9)*.34,ca=t<6.4,la=ca?.5+.5*Math.sin(t*5):.3,gx=424,gy=244;
   f.drawImage(d.im,0,0);puertaD(d,ab);latido(d,t,1-ab);guardian(GX,d.suelo-4,1,[0,0,0]);
   pisa(f,capPuerta(),440,266,{so:.4,fl:1});llave(gx,gy,3.4,ca?t*.6:3.84,.4+.6*la);
   /* el blanco borra el oro y la obsidiana, poco a poco */
   f.fillStyle=`rgba(255,255,255,${ab*.5})`;f.fillRect(0,0,FW,FH);
   luz(.46-ab*.5,[{x:320,y:128,r:300+ab*300,f:.9},{x:gx,y:gy,r:60,col:`rgba(${ORO},.5)`,a:.3*la,f:.5}])}});

 /* P03 · lo que cada uno trae: un plano por cada condición que se cumpla */
 if(cap==='varo')PL.push({n:'E2 P03 · Otra vez (Varo)',dur:12.6,musica:0,mudo:[0,13],voz:[['e2_narrV',.6,'voz',{d:6}],['e2_guar',7.2,'guar',{d:2}],['e2_varo',9.8,'cap',{d:2.4}]],ton:[[.5,()=>{for(let i=0;i<10;i++)nota(880+i*88,i*.05,1.6,.02,'sine')}],[6.9,()=>{nota(49,0,2.6,.16,'sine');nota(73,0,2.4,.08,'triangle')}]],
  pre(){sala();guard(1);guard(2);capMano()},
  dib(t){const d=sala(),ab=.34,on=ease((t-.5)/.4),mi=t>6.6;f.drawImage(d.im,0,0);puertaD(d,ab);enciende(d.glifos,i=>.3+.5*on);enciende(d.marco,i=>on*(.7+.3*Math.sin(t*3+i)));
   guardian(GX,d.suelo-4,mi?2:1,[0,0,0]);pisa(f,capMano(),430,266,{so:.4,fl:1});llave(414,244,3.4,3.84,.5);
   f.fillStyle='rgba(255,255,255,.16)';f.fillRect(0,0,FW,FH);luz(.3,[{x:320,y:128,r:400,f:.9},{x:430,y:244,r:70,f:.5}])}});
 if(cap==='zhe'&&V.zheVoz)PL.push({n:'E2 P03 · Hablo yo (Zhe)',dur:6.4,musica:0,mudo:[0,7],voz:[['e2_zhe',1.2,'cap',{d:4.4}]],ton:[[.8,()=>tim[1](369.99,0,.04,2)]],
  pre(){sala();nec('capP',()=>fg('cap',8))},
  dib(t){const d=sala();f.fillStyle='#0a0910';f.fillRect(0,0,FW,FH);f.save();f.globalAlpha=.4;f.drawImage(d.im,-150,0);f.restore();
   suma(()=>{halo(700,130,520,'rgba(255,255,255,.75)');halo(640,130,260,'rgba(255,255,255,.4)')});pisa(f,A.capP[0],300,338,{so:0});
   f.fillStyle='rgba(255,255,255,.12)';f.fillRect(0,0,FW,FH);luz(.34,[{x:520,y:130,r:420,f:.95,col:'rgba(255,255,255,.4)',a:.24}])}});
 if(V.velo==='frio')PL.push({n:'E2 P03 · El Archivero',dur:8.6,amb:'amb_archivo',musica:0,mudo:[0,9],voz:[['e2_arc',1,'arch',{d:7}]],ton:[[.5,()=>{nota(1568,0,.5,.05,'sine');nota(1661,.04,.5,.04,'sine')}],[.9,()=>tim[1](415,0,.05,3)]],
  pre(){sala()},
  dib(t){const d=sala(),cx=320,cy=136,fl=h2((t*11)|0,3)>.3?1:.4;f.fillStyle='#07060b';f.fillRect(0,0,FW,FH);f.save();f.globalAlpha=.22;f.drawImage(d.im,0,0);f.restore();llave(cx,cy,54,-.6,.6);
   /* el destello azul dentro del oro: áspero, a tirones */
   suma(()=>{halo(cx-6,cy+8,44*fl,`rgba(${AZU},${.8*fl})`);for(let i=0;i<6;i++){const a=h2((t*11)|0,i)*6.283,r0=10,r1=24+h2((t*11)|0,i+9)*30*fl;f.strokeStyle=`rgba(190,214,255,${.7*fl})`;f.lineWidth=.67;f.beginPath();f.moveTo(cx-6+Math.cos(a)*r0,cy+8+Math.sin(a)*r0);f.lineTo(cx-6+Math.cos(a)*r1,cy+8+Math.sin(a)*r1);f.stroke()}f.fillStyle=`rgba(230,240,255,${fl})`;f.fillRect(sn(cx-8),sn(cy+6),4,4)});
   luz(.5,[{x:cx,y:cy,r:230,col:`rgba(${AZU},.45)`,a:.3*fl}])}});

 /* P04 · ¿y ahora qué?: la tripulación, detrás del capitán, con la luz blanca en la cara. Uno da un paso */
 PL.push({n:'E2 P04 · ¿Y ahora qué?',dur:8,amb:'amb_blanco',musica:0,mudo:[0,9],voz:[['e2_trip_'+(fem?'f':'m'),2.5,'tripA',{d:2.6}]],ton:[[0,()=>blanco(0,8.4)]],
  pre(){sala();nec('capM',()=>fg('cap',6));nec('triAG',()=>fg('triA',5));nec('triBG',()=>fg('triB',5))},
  dib(t){const d=sala(),pa=ease((t-1.2)/.9),mi=t>5.4,gx=462,gy=196;f.fillStyle='#0a0910';f.fillRect(0,0,FW,FH);f.save();f.globalAlpha=.36;f.drawImage(d.im,-180,0);f.restore();
   suma(()=>{halo(700,130,520,'rgba(255,255,255,.75)');halo(640,130,260,'rgba(255,255,255,.4)')});
   pisa(f,A.triBG[0],92,286,{so:0});pisa(f,A.triAG[pa>0&&pa<1?paso(t,5):0],200+pa*26,292,{so:0});pisa(f,A.capM[0],388,304,{so:0});
   llave(gx,gy+(mi?0:Math.sin(t)*.6),8,3.84,.55);
   f.fillStyle='rgba(255,255,255,.1)';f.fillRect(0,0,FW,FH);luz(.36,[{x:560,y:130,r:460,f:.95,col:'rgba(255,255,255,.4)',a:.22},{x:gx,y:gy,r:70,col:`rgba(${ORO},.5)`,a:.3,f:.4}])}});
 return PL}

/* ================= registro ================= */
const TEX=fem=>({e1_narr1:'Con los tres fragmentos, la carta deja de ser un mapa.',e1_narr2:'Las tres luces se juntan en una sola, dorada, y apuntan más allá del cementerio de los leviatanes. La llave está entera.',
 e1_narr3:'Y canta tan fuerte que la oye toda la Frontera.',e1_narr4:'En la carta, el Reflejo late con calma: los cristales del Velo están contigo.',
 e1_trip_m:'Capitán, una señal amiga: los colonos que sacamos de las Colonias Caídas. Nos esperan en la Antesala.',e1_trip_f:'Capitana, una señal amiga: los colonos que sacamos de las Colonias Caídas. Nos esperan en la Antesala.',
 e1_hask1:'Aquí el almirante Hask. Sabía que vendrías. Entrégame la llave y nadie más tendrá que morir por ella.',e1_hask2:'Gracias por los colonos que nos entregaste, '+(fem?'capitana':'capitán')+'. Sirvieron de mucho. Ahora entrégame la llave.',
 e1_cap:'Ni hablar. Todo el mundo a sus puestos: vamos a la Antesala.',
 e2_narr1:'El coloso se arrodilla. Las tres gemas de su pecho se apagan, y detrás de él la puerta empieza a abrirse.',e2_narr2:'Por la rendija sale una luz blanca, sin forma y sin fondo. La carta deja de cantar.',
 e2_narrV:'Los glifos del marco se encienden todos a la vez al ver a Varo. De la luz sale una voz sin boca.',e2_guar:'…Otra vez.',e2_varo:'Otra vez. Ya lo sé.',
 e2_zhe:'La carta se ha callado. Por una vez, soy yo la que habla primero.',e2_arc:'Rompiste lo que guardábamos para llegar hasta aquí. Ahora veremos qué haces tú con lo que guarda ella.',
 e2_trip_m:'¿Y ahora qué, capitán?',e2_trip_f:'¿Y ahora qué, capitana?'});
const QU={hask:['Almirante Hask · holograma','#c9a227'],guar:['El Guardián','#e0b84a'],arch:['El Archivero','#b8a8e8'],com:['El Comprador','#c8a04a']};
CINE.E={comunesE,GUARD_GX,GUARD_W,GUARD_H,GUARD_MANO,haskLuz,arcaDec,salaDec,hojaDec,camarote,GUARD,HASK,CAR3,CARO,CARG,PU,ORO,VER,AZU,CIA,TRES,TEX,QU};
Object.assign(CINE.PELIS,{e1:K=>({planos:planosE1(K),textos:TEX(K.fem),quien:QU,amb:null,ambC:'amb_puente',mus:'arca'}),e2:K=>({planos:planosE2(K),textos:TEX(K.fem),quien:QU,amb:null,ambC:'amb_arca'})});
/* enganche en el juego: E1 al empezar la campaña y E2 al vencer al Guardián (después viene la decisión de la puerta) */
if(typeof CAMP_DATOS!=='undefined'&&CAMP_DATOS.arca)Object.assign(CAMP_DATOS.arca,{cineInicio:'e1',cineFinal:'e2'});
})();
