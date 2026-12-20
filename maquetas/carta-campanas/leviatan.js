/* Maqueta · carta de la campaña «La ruta del Leviatán» (docs/campana-leviatan.md, juego/js/leviatan.js).
   Mismo estilo que el Cinturón de Kessa: trazos de canvas que luego se pixelan (contorno oscuro, luz arriba a la izquierda).
   Destinos en diseño 48, lugares de jefe y lugarteniente en diseño 96, fondos lejanos en 512×288. */
(()=>{
/* ---------- colores de la campaña (los del juego) ---------- */
const LB1='#a85a32',LB2='#7a3e22',LB3='#4e2414',LCUE='#5a3a24',LCAB='#8a7a5a',MAD='#6b4a30',HIE='#4a4e56',HIE2='#2a2c32',ACE='#c8ccd4',LLAM='#ffcf5a',OJO='#7fe3ff',
 H1='#ece6da',H2='#d8d0ba',H3='#b5ad95',H4='#968c76',H5='#6a6250',VIO='#c79bff',VIO2='#6a5a7a',VIO3='#4a3a5a',ROJ='#a83a2a',ORO='#c8a040',ORO2='#ffd34d';
/* ---------- utilidades propias ---------- */
const Q=(g,x1,y1,cx,cy,x2,y2,col,w=1.4)=>{g.strokeStyle=col;g.lineWidth=w;g.lineCap='round';g.beginPath();g.moveTo(x1,y1);g.quadraticCurveTo(cx,cy,x2,y2);g.stroke()};
const BZ=(g,p,col,w)=>{g.strokeStyle=col;g.lineWidth=w;g.lineCap='round';g.beginPath();g.moveTo(p[0],p[1]);g.bezierCurveTo(p[2],p[3],p[4],p[5],p[6],p[7]);g.stroke()};
/* dibuja fn en coordenadas locales: origen en x,y, escala s, f=-1 lo voltea */
const T=(g,x,y,s,f,fn)=>{g.save();g.translate(x,y);g.scale(s*(f||1),s);fn();g.restore()};
/* hueso curvo con volumen: sombra, cuerpo y brillo */
const hueso=(g,x1,y1,cx,cy,x2,y2,w)=>{Q(g,x1,y1,cx,cy,x2,y2,H5,w+1.6);Q(g,x1,y1,cx,cy,x2,y2,H3,w);Q(g,x1-w*.18,y1-w*.18,cx-w*.25,cy-w*.25,x2-w*.18,y2-w*.18,H2,w*.42)};
/* rayos de luz alrededor de un punto (brillo sin manchar de color todo el fondo) */
const rayos=(g,x,y,r1,r2,n,col,w=1)=>{for(let i=0;i<n;i++){const a=i/n*6.283+.3;L(g,x+Math.cos(a)*r1,y+Math.sin(a)*r1,x+Math.cos(a)*r2,y+Math.sin(a)*r2,col,w)}};
/* un leviatán de perfil, la cabeza a la derecha (unos 46×19 a escala 1) */
function lev(g,x,y,s,f=1,o={}){const c=o.c||[H4,H3,H2,'#7a7260'],ojo=o.ojo||OJO;T(g,x,y,s,f,()=>{
 PL(g,[[-16,-1.4],[-27,-8.6],[-24.6,-.6],[-28,7.4],[-16,2.8]],c[0]);PL(g,[[-25.6,-7.4],[-21,-3.6],[-24,-1.2]],c[1]);
 E(g,-2,0,16,6.6,c[0]);E(g,-3,-2,14,4,c[1]);E(g,9,.4,8.4,6,c[0]);E(g,8.4,-1.2,7.2,4.2,c[1]);
 E(g,0,4,13,2.2,c[3]);E(g,10,3.6,6,1.8,c[3]);
 for(let i=0;i<6;i++){const xx=-12+i*4.4;PL(g,[[xx-1.8,-5.4],[xx+.4,-8.8-(i%2)*1.2],[xx+2,-5.4]],c[2])}
 PL(g,[[0,4],[-6.6,10.8],[-1,10],[4,5]],c[0]);
 L(g,12.4,3,17.4,1.2,c[3],.9);if(!o.sinMarcas)[-10,-5.4,-.8].forEach(xx=>E(g,xx,.8,1.2,.8,o.marca||'#5ac8e8'));
 if(o.ojos!==0){C(g,13.6,-1,1.7,'#14202a');C(g,13.8,-1.2,1.1,ojo)}})}
/* una ballenera de perfil, la proa a la derecha (unos 47×23 a escala 1) */
function ball(g,x,y,s,f=1,o={}){const c=o.c||[LB2,LB1];T(g,x,y,s,f,()=>{
 R(g,-21.6,-1.4,3,4.4,'#ffb547');R(g,-23,-.4,2,2.4,'#fff0c0');
 PL(g,[[-19,-3],[13,-3],[19,0],[14,5],[-15,5.6],[-19.4,2]],c[0]);PL(g,[[-19,-3],[13,-3],[16.6,-1.2],[-19,-1.2]],c[1]);L(g,-17,2.6,15,2.6,LB3,.8);
 [-12,-7,-2,3,8].forEach(xx=>R(g,xx,.1,1.8,1.5,o.luz?LLAM:'#24140c'));
 R(g,-15,-9.4,10,6.4,'#5a4c3e');R(g,-15,-9.4,10,1.6,'#7a6a58');R(g,-13.6,-7.2,7.4,2,'#3a3e46');[-13,-10.8,-8.6].forEach(xx=>R(g,xx,-7,1.2,1.4,LLAM));
 L(g,0,-3,5,-14,HIE,1.5);L(g,5,-14,10.6,-7.6,'#8a8f98',.7);R(g,9.6,-7.6,2,1.6,ACE);
 C(g,-1,-4.8,2.7,LCAB);C(g,-1,-4.8,1.2,HIE2);
 if(o.canon!==0){R(g,10,-6.8,5,3.8,HIE);R(g,10,-6.8,5,1,'#6a7078');L(g,12.6,-5,21,-6.6,ACE,1.4);PL(g,[[20,-8.6],[24.6,-6.8],[20,-5]],ACE)}
 if(o.flag){L(g,-10,-9.4,-10,-18.6,'#9a9488',1.1);PL(g,[[-10,-18.6],[-2.4,-17],[-4,-15.4],[-10,-14]],ROJ);C(g,-6.6,-16.4,.9,H2)}})}
/* cráneo de leviatán de perfil, mirando a la derecha (unos 40×24 a escala 1) */
function craneo(g,x,y,s,f=1,o={}){T(g,x,y,s,f,()=>{
 if(o.boca)PL(g,[[-6,1],[16,0],[22,6],[2,8]],o.boca);
 PL(g,[[-18,-5],[-8,-11.4],[8,-10.6],[19,-5],[23,.4],[10,1.6],[-4,2.6],[-16,4]],H4);PL(g,[[-17,-5],[-8,-10.4],[8,-9.6],[17,-5.4],[-15,-3]],H3);
 PL(g,[[-14,4.6],[-2,4],[22,8.4],[20,12],[-4,11],[-15,8.6]],H4);PL(g,[[-13,5.4],[-2,5],[20,9],[-4,7.6]],H3);
 for(let i=0;i<6;i++){const xx=-1+i*3.8;PL(g,[[xx,1.8-i*.2],[xx+1,5-i*.1],[xx+2,1.6-i*.2]],H1);PL(g,[[xx+1,7.6+i*.4],[xx+2,4.8+i*.4],[xx+3,7.8+i*.4]],H2)}
 E(g,-7,-4.4,4.4,3.2,'#2a2620');if(o.ojo){C(g,-7,-4.4,1.8,o.ojo);C(g,-7.6,-5,.7,'#ffffff')}
 L(g,-14,-6,-8,-9.4,H2,.8);L(g,4,-7,14,-6,'#7a7260',.7);L(g,-16,0,-10,1.6,'#7a7260',.7)})}
/* témpano de hielo */
const IC=['#7aa0bc','#b8d8ea','#4a6a88','#e0f4ff'];

/* ================= DESTINOS «PLANETA» DE CADA SECTOR (diseño 48) ================= */
const planeta1=g=>{/* hielo con una costilla helada que sale de la superficie */
 C(g,22,26,16,'#24425a');g.save();g.beginPath();g.arc(22,26,16,0,7);g.clip();C(g,18,22,15,'#4a7a98');C(g,16,20,12,'#8ac0d8');E(g,18,12,15,4.6,'#e8f6ff');E(g,15,11,8,2.4,'#ffffff');
 E(g,22,30,17,1.8,'#6a9ab8');E(g,24,36,17,1.4,'#5a8aa8');L(g,8,22,13,25,'#3a6a88',.9);L(g,13,25,12,30,'#3a6a88',.9);L(g,20,22,27,24,'#3a6a88',.9);L(g,27,24,30,30,'#3a6a88',.9);
 C(g,32,35,13,'rgba(8,16,30,.5)');g.restore();
 hueso(g,30,15,44,12,43,32,3);[[38,9],[44,36]].forEach(([x,y],i)=>roca2(g,x,y,2.6,IC,i+2));C(g,6,6,2.4,'#9ab8d0');C(g,5.4,5.4,1,'#e0f4ff')};
const planeta2=g=>{/* selva violeta de los Cantores, con un lago que brilla */
 C(g,24,25,17,'#24142e');g.save();g.beginPath();g.arc(24,25,17,0,7);g.clip();C(g,20,21,16,'#4a3a68');C(g,18,19,13,'#6a4a88');
 [[12,16,4,'#8a6aa8'],[22,12,3.6,'#b89ad8'],[28,20,4.4,'#8a6aa8'],[16,28,4,'#5a3a78'],[30,30,3.4,'#7a5a98'],[20,22,3,'#9a7ac0'],[9,24,2.6,'#b89ad8']].forEach(([x,y,r,c])=>{C(g,x,y,r,c);C(g,x-r*.3,y-r*.35,r*.45,'#d8c0f0')});
 E(g,24,32,5,2.2,'#2a6a7a');E(g,24,31.6,3.4,1.2,OJO);Q(g,10,32,16,30,20,33,'#3a2a5a',1);
 C(g,34,35,14,'rgba(16,6,24,.5)');g.restore();C(g,24,8,1.2,ORO2);C(g,42,9,3.6,'#7a6a8a');C(g,41,8,1.8,'#a89ac0');[[5,40],[43,40]].forEach(([x,y],i)=>roca2(g,x,y,2.4,['#4a3a5a','#6a5a7a','#2a2232','#8a7aa0'],i))};
const planeta3=g=>{/* luna helada con la sombra de un leviatán bajo el hielo y un anillo */
 g.strokeStyle='#4a6a88';g.lineWidth=2;g.beginPath();g.ellipse(24,26,23,6,-.25,3.3,6.1);g.stroke();
 C(g,24,25,16,'#1a3048');g.save();g.beginPath();g.arc(24,25,16,0,7);g.clip();C(g,20,21,15,'#3a5a78');C(g,18,19,12,'#5a7a98');
 [[10,14,18,18],[18,18,16,26],[18,18,28,16],[16,26,26,30],[26,30,34,24],[8,30,16,26]].forEach(([a,b,c,d])=>L(g,a,b,c,d,'#8aaac8',.8));
 lev(g,25,25,.42,1,{c:['#22384e','#28405a','#22384e','#1a2c40'],sinMarcas:1});C(g,30.8,24.6,.9,OJO);
 C(g,33,34,13,'rgba(4,10,20,.5)');g.restore();
 g.strokeStyle='#8aaac8';g.lineWidth=2;g.beginPath();g.ellipse(24,26,23,6,-.25,-.2,3.3);g.stroke();g.strokeStyle='#c8e0f0';g.lineWidth=.7;g.beginPath();g.ellipse(24,25.6,22,5.6,-.25,.2,2.4);g.stroke()};
const planeta4=g=>{/* luna de hueso con cuencas como de calavera y una vértebra que flota */
 C(g,22,26,16,'#4a4438');g.save();g.beginPath();g.arc(22,26,16,0,7);g.clip();C(g,18,22,15,H4);C(g,16,20,12,H3);E(g,14,14,6,3.4,H2);
 E(g,15,25,4,3.4,'#3a3428');E(g,26,23,3.6,3,'#3a3428');C(g,15,25,1.2,OJO);C(g,26,23,1,OJO);L(g,8,32,20,34,'#5e5848',1);L(g,20,34,28,31,'#5e5848',1);L(g,28,14,32,20,'#5e5848',.8);
 C(g,32,35,13,'rgba(10,8,4,.5)');g.restore();
 /* vértebra */E(g,41,12,4.6,3,H4);E(g,40.4,11.2,3.4,2,H2);PL(g,[[39,9],[40.6,3],[42.4,9]],H3);PL(g,[[37,12],[32.6,10],[37,10.6]],H3);PL(g,[[45,12],[47,10],[45,10.4]],H3);C(g,41,12,1,'#5e5848');
 C(g,40,40,2.6,H4);C(g,39.4,39.4,1.2,H2);C(g,5,41,1.8,H4)};

/* ================= SECTOR 1 · la capitana Ámbar y el viejo Tobías ================= */
const ambar1a=g=>{/* su flota: la ballenera de la capitana y dos chalupas de escolta */
 ball(g,68,17,.9,1,{luz:1});ball(g,30,82,.95,1,{luz:1});
 ball(g,46,52,1.65,1,{flag:1,luz:1});
 /* farol de ámbar en la grúa de proa */rayos(g,55,28,3.6,6.6,8,'#ffcf5a',1);C(g,55,28,3,'#7a4a1a');C(g,55,28,2.2,'#ffb547');C(g,54.4,27.4,1,'#fff4d0')};
const ambar1b=g=>{/* su muelle bajo un costillar a la deriva */
 Q(g,6,22,48,6,90,24,H5,6);Q(g,6,22,48,6,90,24,H3,4);Q(g,6,20.6,48,4.6,90,22.6,H2,1.6);
 [10,22,34,46,58,70,82].forEach(x=>{const y0=14+Math.abs(x-48)*.2;C(g,x,y0+1,2.6,H4);C(g,x-.6,y0+.4,1.4,H2)});
 [[14,8],[28,4],[42,2],[56,2],[70,4],[84,8]].forEach(([x,dx])=>{const y0=15+Math.abs(x-48)*.2;hueso(g,x,y0+3,x+dx+8,52,x+dx-2,84-Math.abs(x-48)*.25,3.4)});
 R(g,8,48,80,3.4,MAD);R(g,8,48,80,1,'#8a6a4a');[16,32,48,64,80].forEach(x=>R(g,x,51,1.6,6,LCUE));
 R(g,20,40,10,8,LCUE);R(g,20,40,10,1.6,'#7a5a3a');R(g,23,43,3,3,LLAM);R(g,60,38,14,10,LB2);R(g,60,38,14,2,LB1);[62,66,70].forEach(x=>R(g,x,42,2,2.4,LLAM));
 [[12,46],[44,46],[86,46]].forEach(([x,y])=>{L(g,x,y,x,y-6,'#3a3e46',.8);C(g,x,y-7,1.8,'#ffb547');C(g,x-.4,y-7.4,.8,'#fff4d0')});
 L(g,40,51,40,62,'#8a8f98',.7);ball(g,50,70,1.05,1,{luz:1})};
const ambar1c=g=>{/* la boya de ámbar con la que marca la ruta de la migración */
 for(let i=0;i<5;i++){const y=74+i*4;g.strokeStyle=i%2?'#5a5e66':'#7a7e88';g.lineWidth=1.3;g.beginPath();g.ellipse(48+Math.sin(i)*1.2,y,1.6,2.2,0,0,7);g.stroke()}
 E(g,48,68,22,8,LB3);E(g,48,66,22,6.6,LB2);E(g,44,64.6,15,3,LB1);R(g,26,66,44,2,ROJ);[30,38,58,66].forEach(x=>C(g,x,69,1,'#24140c'));
 [[24,70,12,88],[72,70,84,88],[34,73,30,92],[62,73,66,92]].forEach(([a,b,c,d])=>{L(g,a,b,c,d,MAD,1.2);PL(g,[[c-2,d-2],[c+(c<48?-1:1)*1.2,d+2.6],[c+2,d-2]],ACE)});
 PL(g,[[38,64],[42,34],[54,34],[58,64]],'#3e3436');PL(g,[[38,64],[42,34],[46,34],[44,64]],'#5e5456');L(g,41,60,55,40,'#2a2428',1);L(g,55,60,41,40,'#2a2428',1);R(g,38,46,20,1.4,'#2a2428');
 rayos(g,48,24,11,17,12,'#ffcf5a',1.2);
 R(g,39,15,18,18,'#3e3436');C(g,48,24,8,'#7a4a1a');C(g,48,24,6.6,'#ffb547');C(g,47,23,4.2,'#ffe08a');C(g,46,22,1.8,'#fff8e0');[42,48,54].forEach(x=>R(g,x-.7,16,1.4,16,'#2a2428'));
 PL(g,[[36,15],[48,6],[60,15]],LB2);PL(g,[[36,15],[48,6],[48,15]],LB1);L(g,48,6,48,1.6,'#9a9488',1);C(g,48,2.4,1.4,H2)};
const tobias1a=g=>{/* su chalupa vieja y remendada, con un arpón de hueso más largo que el barco */
 L(g,12,54,12,34,'#9a9488',1.8);C(g,12,33,2.6,'#ffb547');C(g,11.4,32.4,1.1,'#fff4d0');rayos(g,12,33,3.6,6,6,'#ffcf5a',.9);
 ball(g,40,60,1.75,1,{c:[LCUE,'#7a5434'],canon:0});
 [[14,58,8,5,'#8a6a4a'],[36,62,7,4,'#9a7a54'],[56,57,6,5,'#a8885c']].forEach(([x,y,w,h,c])=>{R(g,x,y,w,h,c);R(g,x,y,w,1,'#c8a878');[0,w-1.2].forEach(d=>{R(g,x+d+.2,y+1.4,1,1,'#2a1a10');R(g,x+d+.2,y+h-1.4,1,1,'#2a1a10')})});
 L(g,10,67,64,67,'#3a2a1a',1);for(let i=0;i<10;i++)PL(g,[[11+i*5.2,67],[13.2+i*5.2,73],[15.4+i*5.2,67]],H1);
 L(g,30,48,84,34,'#2a1810',5);L(g,30,48,84,34,MAD,3);L(g,30,47,84,33,'#8a6a48',1);PL(g,[[82,29],[95,34],[84,39.4]],H2);PL(g,[[82,29],[95,34],[84,34]],H1);PL(g,[[83,30],[78,24],[82,31.4]],H3);PL(g,[[83.6,38.4],[79,44],[83,37]],H3);
 R(g,26,44,8,7,HIE);R(g,26,44,8,1.4,'#6a7078');C(g,30,47.5,2,LCAB);
 Q(g,86,38,92,54,80,66,H2,1.2)};
const tobias1b=g=>{/* su puesto de vigía en lo alto de una costilla suelta */
 hueso(g,14,90,6,30,62,22,9);C(g,14,88,4.6,H4);C(g,13,87,2.4,H2);
 R(g,44,10,28,14,LCUE);R(g,44,10,28,2,'#7a5a3a');[48,54,60,66].forEach(x=>R(g,x,12,.8,12,'#3a2418'));R(g,52,15,6,5,'#24140c');R(g,53,16,4,3,LLAM);
 PL(g,[[40,11],[58,2],[76,11]],LB2);PL(g,[[40,11],[58,2],[58,11]],LB1);
 [[76,4],[80,6],[84,8]].forEach(([x,y])=>{L(g,x,y+22,x,y,MAD,1.2);PL(g,[[x-1.6,y+1],[x,y-4],[x+1.6,y+1]],H2)});R(g,74,20,12,2,'#3a2418');
 L(g,36,26,36,60,'#8a7a5a',1.3);L(g,41,26,41,60,'#8a7a5a',1.3);for(let y=30;y<60;y+=5)L(g,36,y,41,y,'#8a7a5a',1.2);
 ball(g,56,72,.85,1,{c:[LCUE,'#7a5434'],canon:0});L(g,38,60,46,68,'#c8b898',1.1);
 L(g,28,20,28,27,'#3a3e46',1.2);C(g,28,29,2.4,'#ffb547');C(g,27.4,28.4,1,'#fff4d0');rayos(g,28,29,3.4,5.8,6,'#ffcf5a',.9)};
const tobias1c=g=>{/* la mandíbula de un leviatán llena de arpones: cuarenta años de trofeos */
 const U=[16,12,8,94,88,94,80,12];
 for(let i=0;i<13;i++){const t=.1+i*.067,mt=1-t,x=mt*mt*mt*U[0]+3*mt*mt*t*U[2]+3*mt*t*t*U[4]+t*t*t*U[6],y=mt*mt*mt*U[1]+3*mt*mt*t*U[3]+3*mt*t*t*U[5]+t*t*t*U[7],nx=48-x,ny=-Math.max(0,y-58)*1.4,k=Math.hypot(nx,ny);
  const ux=nx/k,uy=ny/k;PL(g,[[x-uy*3,y+ux*3],[x+ux*13,y+uy*13],[x+uy*3,y-ux*3]],H1);PL(g,[[x-uy*3,y+ux*3],[x+ux*13,y+uy*13],[x+ux*4,y+uy*4]],H2)}
 BZ(g,U,H5,15);BZ(g,U,H4,12);BZ(g,U,H3,9);BZ(g,[14,11,6,90,86,90,78,11],H2,2.6);
 [[16,10],[80,10]].forEach(([x,y])=>{C(g,x,y,6.4,H4);C(g,x-1,y-1,4.6,H3);C(g,x-2,y-2,2,H2)});
 [[10,30,24,40,LB1],[86,36,70,44,ROJ],[18,62,32,58,LB1],[80,66,66,60,LB1],[40,86,46,72,ROJ],[60,88,56,74,LB1],[6,48,22,50,ROJ]].forEach(([a,b,c,d,cin])=>{L(g,a,b,c,d,MAD,1.6);
  const ang=Math.atan2(d-b,c-a);PL(g,[[c+Math.cos(ang)*4,d+Math.sin(ang)*4],[c+Math.cos(ang+2)*2,d+Math.sin(ang+2)*2],[c+Math.cos(ang-2)*2,d+Math.sin(ang-2)*2]],ACE);L(g,a+Math.cos(ang)*2,b+Math.sin(ang)*2,a+Math.cos(ang)*2-2,b+Math.sin(ang)*2+3,cin,1.2)});
 L(g,48,92,48,40,'#3a2418',3);L(g,48,92,48,40,MAD,1.8);PL(g,[[44,42],[48,28],[52,42]],H1);PL(g,[[44,42],[48,28],[48,42]],H2);PL(g,[[44.6,41],[41,46],[45.6,43]],H3);PL(g,[[51.4,41],[55,46],[50.4,43]],H3)};

/* ================= SECTOR 2 · el Contramaestre y la insignia de Ámbar ================= */
const contra2a=g=>{/* el asalto: balleneras enganchadas al templo de un leviatán dormido */
 lev(g,55,66,1.72,1,{ojo:'#3a5a6a'});
 R(g,32,46,32,5,H3);R(g,32,46,32,1.4,H2);[35,43,51,59].forEach(x=>R(g,x,34,3,12,'#5a4a6a'));R(g,34,32,28,3,VIO3);PL(g,[[30,32],[48,20],[66,32]],VIO2);PL(g,[[30,32],[48,20],[48,32]],'#8a7a9a');
 R(g,45,38,6,8,'#ffe3a0');R(g,46,39,4,6,'#fff6d8');[39,56].forEach(x=>R(g,x,37,2.4,4,VIO));C(g,48,17,1.6,VIO);
 [[60,26],[38,30],[64,42]].forEach(([x,y])=>{PL(g,[[x-3,y+2],[x-1.4,y-4],[x,y-1],[x+1.4,y-6],[x+3,y+2]],'#ff7a2a');PL(g,[[x-1.4,y+2],[x,y-2],[x+1.4,y+2]],'#ffd34d')});
 ball(g,16,16,.7,1);ball(g,82,12,.7,-1);
 L(g,33,11,36,34,'#c8b898',1.2);L(g,65,8,60,30,'#c8b898',1.2);L(g,24,22,32,46,'#c8b898',1.2);
 [[35,34],[60,30],[32,46]].forEach(([x,y])=>{L(g,x-2,y-1,x+2,y-1,ACE,1.2);L(g,x,y-1,x,y+1.4,ACE,1.2)})};
const contra2b=g=>{/* su barcaza de abordaje, con el escudo de omóplato y el ancla-garfio */
 R(g,4,36,4,8,'#ffb547');R(g,2.4,38,2,4,'#fff0c0');R(g,4,52,4,8,'#ffb547');R(g,2.4,54,2,4,'#fff0c0');
 PL(g,[[8,30],[64,30],[72,40],[72,62],[62,70],[10,70],[6,60],[6,36]],LB2);PL(g,[[8,30],[64,30],[69,36],[8,36]],LB1);
 [[14,40],[30,40],[46,40]].forEach(([x,y])=>{R(g,x,y,13,10,HIE);R(g,x,y,13,1.6,'#6a7078');[2,10].forEach(d=>{C(g,x+d,y+4,.8,'#8a8f98');C(g,x+d,y+8,.8,'#8a8f98')})});
 L(g,8,58,70,58,LB3,1);[14,24,34,44,54].forEach(x=>R(g,x,61,3,3,LLAM));
 R(g,16,18,22,12,'#5a4c3e');R(g,16,18,22,2,'#7a6a58');R(g,18,22,18,3,'#3a3e46');[19,23,27,31].forEach(x=>R(g,x,22.6,2,1.8,LLAM));
 [[42,30,46,14],[50,30,54,14]].forEach(([a,b,c,d])=>{L(g,a,b,c,d,'#8a7a5a',1.3);L(g,a+4,b,c+4,d,'#8a7a5a',1.3);for(let k=0;k<4;k++)L(g,a+(c-a)*k/4,b+(d-b)*k/4,a+4+(c-a)*k/4,b+(d-b)*k/4,'#8a7a5a',1.2)});
 PL(g,[[66,24],[84,30],[90,48],[84,68],[66,74],[74,50]],H4);PL(g,[[67,26],[82,31],[87,46],[76,48]],H3);PL(g,[[68,27],[80,31],[76,38]],H2);[[72,36,84,40],[74,50,88,50],[72,62,84,62]].forEach(([a,b,c,d])=>L(g,a,b,c,d,'#7a7260',.8));
 L(g,60,30,76,10,HIE,2);L(g,76,10,84,14,HIE,1.4);for(let i=0;i<7;i++){g.strokeStyle=i%2?'#5a5e66':'#8a8f98';g.lineWidth=1;g.beginPath();g.ellipse(84.6,17+i*3.6,1.2,1.8,0,0,7);g.stroke()}
 L(g,85,41,85,88,HIE,2.2);C(g,85,40,2.2,HIE);Q(g,76,80,78,90,85,90,HIE,2.2);Q(g,94,80,92,90,85,90,HIE,2.2);PL(g,[[73,78],[76,76],[77,82]],ACE);PL(g,[[95,78],[92,76],[91.4,82]],ACE);L(g,80,48,90,48,HIE,1.6)};
const contra2c=g=>{/* el ancla clavada en el lomo de un leviatán dormido */
 E(g,48,74,44,15,H4);E(g,44,70,38,10,H3);E(g,40,66,24,4,H2);PL(g,[[6,72],[0,62],[2,74],[0,86],[8,78]],H4);E(g,88,76,6,8,H4);C(g,90,74,1.4,'#3a5a6a');
 for(let i=0;i<8;i++){const x=14+i*9;PL(g,[[x-2,64+Math.abs(x-48)*.12],[x,58+Math.abs(x-48)*.12],[x+2,64+Math.abs(x-48)*.12]],H2)}
 [[60,66,70,70],[60,66,64,74],[60,66,52,72],[60,66,68,62]].forEach(([a,b,c,d])=>L(g,a,b,c,d,'#5e5848',1));
 [[14,64],[22,61],[30,59]].forEach(([x,y])=>{R(g,x,y-6,5,6,VIO3);PL(g,[[x-1,y-6],[x+2.5,y-10],[x+6,y-6]],VIO2);R(g,x+1.6,y-4.6,1.8,3,VIO)});
 L(g,60,66,52,22,HIE2,7);L(g,60,66,52,22,HIE,5);L(g,58,62,50.6,24,'#6a7078',1.4);L(g,42,32,62,35,HIE2,5);L(g,42,32,62,35,HIE,3.4);
 Q(g,44,58,56,78,72,64,HIE2,6);Q(g,44,58,56,78,72,64,HIE,4.4);PL(g,[[39,52],[44,64],[49,58]],ACE);PL(g,[[78,58],[72,70],[67,62]],ACE);
 g.strokeStyle=HIE;g.lineWidth=3.4;g.beginPath();g.arc(51,17,5,0,7);g.stroke();
 for(let i=0;i<8;i++){const x=55+i*4.6,y=14-i*1.4-Math.sin(i*.5)*1.2;g.strokeStyle=i%2?'#5a5e66':'#8a8f98';g.lineWidth=1.3;g.beginPath();g.ellipse(x,y,2.2,1.4,-.3,0,7);g.stroke()}};
const insig2a=g=>{/* la insignia: más grande que una ballenera, con castillo de dos pisos, tres cañones arponeros y el emblema rojo en la proa */
 [[44,'#ffb547'],[58,'#ffb547']].forEach(([y,c])=>{R(g,2,y,5,6,c);R(g,1,y+1.6,2,2.8,'#fff0c0')});
 PL(g,[[6,40],[72,40],[94,52],[80,68],[12,70],[6,62]],LB3);PL(g,[[7,41],[72,41],[92,52],[78,66],[13,68],[7,61]],LB2);PL(g,[[7,41],[72,41],[84,47],[7,47]],LB1);
 L(g,8,58,86,58,LB3,1.2);[12,20,28,36,44,52,60,68].forEach(x=>R(g,x,61,3,2.4,LLAM));
 R(g,14,22,30,18,'#5a4c3e');R(g,14,22,30,2,'#7a6a58');R(g,17,26,24,3,'#3a3e46');[18,22,26,30,34,38].forEach(x=>R(g,x,26.6,2,1.8,LLAM));
 R(g,20,10,18,12,'#4a3e34');R(g,20,10,18,1.8,'#6a5a48');R(g,22,14,14,3,'#3a3e46');[23,27,31].forEach(x=>R(g,x,14.6,2.4,1.8,'#ffe08a'));
 L(g,29,10,29,2,'#9a9488',1.2);PL(g,[[29,2],[40,4],[37,6],[29,7]],ROJ);C(g,33.6,4.6,1,H2);
 [[48,36,-.3],[62,36,-.2],[74,40,-.15]].forEach(([x,y,a])=>{R(g,x-3,y,7,4,HIE);R(g,x-3,y,7,1,'#6a7078');L(g,x,y+1.6,x+Math.cos(a)*12,y+1.6+Math.sin(a)*12,ACE,1.6)});
 C(g,56,46,2.8,LCAB);C(g,56,46,1.2,HIE2);
 C(g,80,54,6,'#3a1a10');C(g,80,54,5,ROJ);C(g,80,54,2.8,LLAM);C(g,79.2,53.2,1.1,'#fff4d0');
 const caza=(x,y)=>{PL(g,[[x+8,y],[x-5,y-5],[x-3,y],[x-5,y+5]],LB2);PL(g,[[x+8,y],[x-5,y-5],[x-3,y]],LB1);R(g,x-7,y-1,2.4,2,'#ffb547');C(g,x+2,y,1,'#9ff0ff')};
 caza(62,14);caza(78,24);caza(30,84)};
const insig2b=g=>{/* el muelle del Comprador: hecho con huesos de leviatán, la insignia amarrada */
 hueso(g,12,92,4,40,22,6,5);hueso(g,84,92,92,40,74,6,5);Q(g,18,10,48,0,78,10,H5,6.4);Q(g,18,10,48,0,78,10,H3,4.6);Q(g,18,8.6,48,-1.4,78,8.6,H2,1.6);
 R(g,34,8,28,10,'#1e1a24');R(g,34,8,28,1.4,ORO);[[41,13],[55,13]].forEach(([x,y])=>{C(g,x,y,3.4,'#2a2214');C(g,x,y,2.4,'#fff4c0');C(g,x,y,1.1,'#ffffff');rayos(g,x,y,4,6.4,8,'#ffe9a0',.9)});
 ball(g,48,46,1.15,1,{luz:1});L(g,22,42,30,46,'#c8b898',.7);L(g,76,40,70,44,'#c8b898',.7);
 R(g,18,72,60,4,MAD);R(g,18,72,60,1.2,'#8a6a4a');[22,74].forEach(x=>R(g,x,76,2,12,LCUE));
 [[28,64,8,'#8a5a2a'],[38,66,6,'#a8743a'],[56,64,8,'#8a5a2a'],[66,66,6,'#a8743a']].forEach(([x,y,w,c])=>{R(g,x,y,w,72-y,c);L(g,x,y,x+w,72,'rgba(0,0,0,.35)',.7)});
 E(g,48,70,6,2.4,H3);PL(g,[[42,70],[38,66],[44,68]],H2);PL(g,[[54,70],[58,66],[52,68]],H2);[[30,63],[59,63]].forEach(([x,y])=>{C(g,x+2,y,1.4,ORO2)})};
const insig2c=g=>{/* el bloqueo: boyas-mina erizadas de arpones, unidas por cable, con la bandera de Ámbar */
 const B=[[10,76],[28,62],[48,50],[68,40],[86,30]];
 for(let i=0;i<B.length-1;i++)Q(g,B[i][0],B[i][1],(B[i][0]+B[i+1][0])/2,(B[i][1]+B[i+1][1])/2+6,B[i+1][0],B[i+1][1],'#8a7a5a',1.6);
 B.forEach(([x,y],i)=>{const r=i===2?8:5;for(let k=0;k<8;k++){const a=k/8*6.283+.2;L(g,x+Math.cos(a)*r,y+Math.sin(a)*r,x+Math.cos(a)*(r+4),y+Math.sin(a)*(r+4),MAD,1);C(g,x+Math.cos(a)*(r+4.4),y+Math.sin(a)*(r+4.4),1,ACE)}
  C(g,x,y,r,LB3);C(g,x-r*.15,y-r*.15,r*.85,LB2);C(g,x-r*.35,y-r*.35,r*.4,LB1);R(g,x-r,y-.6,r*2,1.2,'#3a1a10');C(g,x+r*.2,y+r*.3,r*.22,'#ff4d4d')});
 L(g,48,42,48,14,'#9a9488',1.4);PL(g,[[48,14],[70,18],[64,22],[70,27],[48,26]],ROJ);PL(g,[[48,14],[70,18],[66,20],[48,19]],'#c84a3a');
 PL(g,[[52,22],[56,18.6],[62,18.6],[66,22]],'#2a2420');R(g,55,17,6,2.4,'#2a2420');C(g,58.6,17.8,.9,H2)};

/* ================= SECTOR 3 · las Fauces y la capitana Ámbar, otra vez ================= */
const fauces3a=g=>{/* las Fauces de frente: boca de cuchillas abierta y el horno al fondo */
 [18,32,58,72].forEach(x=>{R(g,x,4,7,6,'#2e3036');R(g,x+1.4,4.4,4.2,2,'#ffb547')});
 L(g,8,30,3,58,HIE,2.6);L(g,88,30,93,58,'#3e4248',2.6);PL(g,[[3,58],[1,66],[5,62]],ACE);PL(g,[[3,58],[7,66],[8,60]],ACE);PL(g,[[93,58],[95,66],[91,62]],ACE);PL(g,[[93,58],[89,66],[88,60]],ACE);
 PL(g,[[12,9],[84,9],[90,18],[90,42],[78,50],[18,50],[6,42],[6,18]],'#5a5048');PL(g,[[48,9],[84,9],[90,18],[90,42],[78,50],[48,50]],'#4c443e');PL(g,[[12,9],[84,9],[86,12],[10,12]],'#7a7066');
 for(let i=0;i<9;i++)L(g,10+i*9,46,13+i*9,49,LB1,1.6);
 R(g,38,14,20,9,'#3a3e46');R(g,40,16.4,16,2.6,'#9ad8f0');[41,44,47,50,53].forEach(x=>R(g,x,16.8,1.2,.8,'#ffe0a0'));
 [[18,24],[78,24]].forEach(([x,y])=>{E(g,x,y,6,4.4,'#3a2420');E(g,x,y,4,2.8,'#ff9a3c');E(g,x-1,y-1,1.6,1,'#fff0a0')});
 [[14,36],[82,36],[32,34],[64,34]].forEach(([x,y])=>{C(g,x,y,3.6,HIE2);C(g,x,y,2.4,HIE);R(g,x-.6,y+1,1.2,5,ACE);C(g,x,y,.9,'#ff5a3a')});
 E(g,48,66,13,11,'#3a1a10');E(g,48,66,9.4,7.6,'#ff6a2a');E(g,48,66,6,4.8,'#ffb547');E(g,48,66,3,2.4,'#fff4c0');[42,48,54].forEach(x=>R(g,x-.6,58,1.2,16,'#5a2a1a'));
 PL(g,[[16,46],[42,50],[38,78],[24,74],[12,60]],HIE);PL(g,[[16,46],[42,50],[40,58],[14,52]],'#6a7078');PL(g,[[80,46],[54,50],[58,78],[72,74],[84,60]],'#3e4248');
 for(let i=0;i<5;i++){PL(g,[[40-i*3.6,52+i*5],[45-i*3.2,54+i*5],[40.4-i*3.6,56.4+i*5]],H1);PL(g,[[56+i*3.6,52+i*5],[51+i*3.2,54+i*5],[55.6+i*3.6,56.4+i*5]],H1)}
 [[36,78],[60,78]].forEach(([x,y])=>{PL(g,[[x-3,y],[x,y+12],[x+3,y]],H2)})};
const fauces3b=g=>{/* despiezando un leviatán: la factoría de perfil, con grúas y chimeneas */
 [[22,8,5],[28,4,4],[34,6,3],[60,6,4.6],[66,2,3.4]].forEach(([x,y,r])=>{C(g,x,y,r,'#4a4448');C(g,x-r*.3,y-r*.3,r*.55,'#6a6468')});
 R(g,22,12,7,12,'#3a3438');R(g,22,12,7,2,ROJ);R(g,58,10,7,14,'#3a3438');R(g,58,10,7,2,ROJ);
 R(g,2,26,4,10,'#ffb547');R(g,0.6,28,2,6,'#fff0c0');
 PL(g,[[6,22],[80,22],[92,30],[88,42],[8,44]],'#5a5048');PL(g,[[6,22],[80,22],[86,26],[6,27]],'#7a7066');for(let i=0;i<9;i++)L(g,10+i*9,40,13+i*9,43,LB1,1.6);
 [12,20,28,36,44,52,60,68,76].forEach(x=>R(g,x,31,3,3,LLAM));E(g,84,34,3,3,'#3a1a10');E(g,84,34,2,2,'#ff9a3c');
 L(g,30,44,22,58,HIE,2.4);L(g,64,44,74,58,HIE,2.4);L(g,22,58,30,66,'#8a8f98',1);L(g,74,58,66,66,'#8a8f98',1);
 lev(g,48,76,1.4,1,{ojos:0,sinMarcas:1});[[34,70,34,84],[46,68,46,86],[58,70,58,84]].forEach(([a,b,c,d])=>L(g,a,b,c,d,'#7a3a34',1.4));
 PL(g,[[26,64],[34,62],[36,68],[28,70]],H3);PL(g,[[62,64],[70,64],[70,70],[63,70]],H3);R(g,28,62,4,1.4,'#7a3a34');R(g,64,62,4,1.4,'#7a3a34');C(g,67.4,74,1.4,'#3a3a40')};
const fauces3c=g=>{/* el horno: su corazón de fuego y su punto débil */
 C(g,48,48,42,HIE2);C(g,48,48,39,HIE);C(g,46,46,36,'#5a5e66');
 for(let i=0;i<16;i++){const a=i/16*6.283;C(g,48+Math.cos(a)*38,48+Math.sin(a)*38,1.3,'#8a8f98')}
 C(g,48,48,30,'#2a1410');C(g,48,48,27,'#7a2a10');C(g,48,50,22,'#c84a1a');C(g,48,52,16,'#ff7a2a');C(g,48,54,10,'#ffb547');C(g,48,56,5,'#fff0b0');
 for(let i=0;i<14;i++){const a=i/14*6.283;PL(g,[[48+Math.cos(a-.16)*31,48+Math.sin(a-.16)*31],[48+Math.cos(a)*22,48+Math.sin(a)*22],[48+Math.cos(a+.16)*31,48+Math.sin(a+.16)*31]],i%2?ACE:H1)}
 [-12,0,12].forEach(d=>{R(g,48+d-1.2,22,2.4,52,'#3a1a10');R(g,48+d-.4,22,.8,52,'#5a2a1a')});R(g,22,47,52,2.4,'#3a1a10');
 [[30,30],[64,34],[40,66]].forEach(([x,y])=>{R(g,x,y,1.4,1.4,'#fff0b0')});A(g,48,48,40,3.6,4.8,'#8a8f98',1.4)};
const ambar3a=g=>{/* a la caza: dos balleneras arponean a un leviatán de la manada */
 lev(g,36,60,1.55,1);
 [[44,56],[58,60],[30,54]].forEach(([x,y])=>{L(g,x,y,x+3,y-5,MAD,1.2);C(g,x+3,y-5,.9,ACE)});
 ball(g,76,22,.78,-1,{luz:1});ball(g,78,84,.78,-1,{luz:1,flag:1});
 Q(g,59,17.6,52,36,47,51,'#e8d8a8',1.3);Q(g,61,79.6,62,70,61,55,'#e8d8a8',1.3);Q(g,59,17.6,40,30,33,49,'#e8d8a8',1.3);
 [[12,40],[20,80],[86,48]].forEach(([x,y])=>{R(g,x,y,1.4,1.4,'#9fe8ff')})};
const ambar3b=g=>{/* la cubierta: su ballenera vista desde arriba, con su emblema pintado */
 PL(g,[[6,30],[66,24],[92,48],[66,72],[6,66]],LB3);PL(g,[[9,32],[65,27],[88,48],[65,69],[9,64]],'#8a6a4a');
 for(let y=36;y<64;y+=5)L(g,10,y,80-Math.abs(y-48)*1.2,y,'#6b4a30',.8);
 R(g,1,36,6,6,'#ffb547');R(g,1,54,6,6,'#ffb547');
 PL(g,[[18,52],[38,46],[58,52],[52,57],[38,54],[24,57]],'#1e1a18');PL(g,[[26,50],[29,36],[38,32],[47,36],[50,50]],'#2a2420');PL(g,[[26,50],[29,36],[38,32],[38,50]],'#3e3632');R(g,27,45,22,3.4,ROJ);R(g,27,45,22,1,'#d85a4a');E(g,38,40,3,2,H1);C(g,35.4,40,1.4,H1);C(g,40.6,40,1.4,H1);
 [[16,30],[16,62],[58,30],[58,62]].forEach(([x,y])=>{C(g,x,y,3,LCAB);C(g,x,y,1.2,HIE2)});
 R(g,74,44,8,8,HIE);C(g,78,48,2.4,'#6a7078');L(g,78,48,94,48,ACE,1.8);PL(g,[[91,45],[95,48],[91,51]],ACE);
 R(g,58,42,6,12,'#5a4c3e');R(g,59,44,4,8,'#3a3e46');[[12,46],[12,50]].forEach(([x,y])=>R(g,x,y,3,2,'#24140c'))};
const ambar3c=g=>{/* su lanza clavada en un témpano, en la estela de la manada */
 [[4,80,40,62,92,70],[10,90,50,74,94,82],[2,68,30,56,60,58]].forEach(([a,b,c,d,e,f])=>Q(g,a,b,c,d,e,f,'#3a6a88',1));
 [[14,78],[30,68],[52,72],[70,64],[84,78],[40,86]].forEach(([x,y])=>{C(g,x,y,1,OJO)});
 PL(g,[[16,70],[26,52],[48,46],[70,52],[80,68],[64,84],[30,84]],'#4a6a88');PL(g,[[18,69],[27,53],[48,47],[69,53],[50,64],[30,66]],'#b8d8ea');PL(g,[[27,53],[48,47],[44,56]],'#e0f4ff');PL(g,[[50,64],[69,53],[78,68],[62,82]],'#7aa0bc');PL(g,[[30,66],[50,64],[62,82],[32,82]],'#9ac0d8');L(g,30,66,50,64,'#e0f4ff',.8);
 L(g,34,64,64,10,'#3a2418',3);L(g,34,64,64,10,MAD,1.8);PL(g,[[62,14],[70,2],[67,15]],H2);PL(g,[[62,14],[70,2],[65,10]],H1);
 PL(g,[[58,20],[80,26],[74,30],[84,38],[60,32]],ROJ);PL(g,[[58,20],[80,26],[76,28],[59,25]],'#c84a3a');
 L(g,50,37,50,43,'#3a3e46',1.2);C(g,50,45,2.6,'#ffb547');C(g,49.4,44.4,1.1,'#fff4d0');rayos(g,50,45,3.6,6,6,'#ffcf5a',.9)};

/* ================= SECTOR 4 · el Leviatán Anciano y Ojo Rojo reconstruido ================= */
const anciano4a=g=>{/* el Anciano visto desde arriba: coraza de hueso, cristales azules, cuatro ojos y cien arpones */
 T(g,-1,4,1,1,()=>{
  PL(g,[[50,12],[30,0],[34,8],[50,18],[66,8],[70,0]],H4);
  PL(g,[[28,32],[4,40],[8,50],[30,42]],H4);PL(g,[[72,32],[96,40],[92,50],[70,42]],'#857c66');
  PL(g,[[50,10],[66,16],[76,32],[74,48],[66,58],[50,62],[34,58],[26,48],[24,32],[34,16]],H3);PL(g,[[50,10],[66,16],[76,32],[74,48],[66,58],[50,62]],'#9a917a');
  PL(g,[[36,52],[64,52],[66,62],[58,71],[50,73],[42,71],[34,62]],H2);PL(g,[[50,52],[64,52],[66,62],[58,71],[50,73]],H3);
  for(let i=0;i<6;i++)PL(g,[[46,14+i*6.4],[50,11+i*6.4],[54,14+i*6.4],[50,17.6+i*6.4]],H1);
  for(let i=0;i<4;i++){E(g,38,22+i*8,3.4,2,H2);E(g,62,22+i*8,3.4,2,'#c9c1aa')}
  [[30,30],[70,36],[34,46],[66,22]].forEach(([x,y])=>{PL(g,[[x-2.4,y+3],[x-3,y-1],[x,y-5],[x+3,y-1],[x+2.4,y+3]],'#3a98c0');PL(g,[[x-3,y-1],[x,y-5],[x,y+3],[x-2.4,y+3]],'#5ac8e8');C(g,x-.8,y-1.6,.9,'#e8fbff')});
  [[42,60,2],[58,60,2],[45,65,1.4],[55,65,1.4]].forEach(([x,y,r])=>{C(g,x,y,r+.8,'#14202a');C(g,x,y,r,OJO)});R(g,40,69,20,2,'#5a4030');
  [[22,30,32,36],[78,46,68,50],[36,50,28,58],[58,26,66,18],[44,36,36,30]].forEach(([a,b,c,d])=>{L(g,a,b,c,d,HIE,1.4);L(g,a,b,a-(c-a)*.3,b-(d-b)*.3,'#8a7a5a',.6)});
  L(g,60,40,72,28,ORO,1.8);PL(g,[[71,26],[75,24],[73,29]],ORO2);C(g,60,40,1.2,ORO2)})};
const anciano4b=g=>{/* el corazón del Anciano, con el arpón de oro del Comprador clavado */
 [[10,6,-6,48,10,90],[86,6,102,48,86,90]].forEach(([a,b,c,d,e,f])=>hueso(g,a,b,c,d,e,f,4.4));
 [[18,20,6,48,18,76],[78,20,90,48,78,76]].forEach(([a,b,c,d,e,f])=>hueso(g,a,b,c,d,e,f,3));
 E(g,50,52,26,23,'#4a1a24');E(g,48,50,24,21,'#7a3a44');E(g,44,45,15,12,'#9a4a56');E(g,40,40,6,4,'#c86a7a');
 for(let i=0;i<6;i++){const a=i*1.05+.3;Q(g,50+Math.cos(a)*10,50+Math.sin(a)*8,50+Math.cos(a+.3)*18,50+Math.sin(a+.3)*16,50+Math.cos(a)*26,50+Math.sin(a)*22,'#4a1a24',1.6)}
 [[34,18,30,30],[66,18,62,30],[50,14,50,28]].forEach(([a,b,c,d])=>{L(g,a,b,c,d,'#5a2a34',4);L(g,a,b,c,d,'#7a3a44',2.4)});
 L(g,12,12,62,62,'#5a4010',4.4);L(g,12,12,62,62,ORO,3);L(g,12,11,61,60,'#fff0b0',.8);PL(g,[[58,54],[74,70],[62,62]],'#e0c060');PL(g,[[66,58],[74,70],[58,66]],ORO);
 PL(g,[[6,4],[16,6],[8,16]],'#8a6a2a');[[24,24,2.6],[36,36,1.8]].forEach(([x,y,r])=>{C(g,x,y,r,ORO2);C(g,x-.5,y-.5,r*.4,'#ffffff')})};
const anciano4c=g=>{/* el trono de huesos: un corro de colmillos gigantes con una luz azul en medio */
 const P=[[48,16,.6],[26,22,.7],[70,22,.7],[12,40,.85],[84,40,.85],[22,62,1],[74,62,1]];
 const colm=(x,y,k)=>{PL(g,[[x-6*k,y+14*k],[x-5*k,y-4*k],[x+1*k,y-16*k],[x+4*k,y-2*k],[x+6*k,y+14*k]],H4);PL(g,[[x-5*k,y+14*k],[x-4*k,y-4*k],[x+1*k,y-15*k],[x,y+14*k]],H3);L(g,x-3*k,y-2*k,x,y-12*k,H2,1.2*k)};
 E(g,48,52,40,16,'#2a2a30');E(g,48,52,32,12,'#1a2a38');
 P.slice(0,5).forEach(([x,y,k])=>colm(x,y+8,k));
 [[48,50,6],[42,54,4],[55,53,4.4]].forEach(([x,y,r])=>{PL(g,[[x-r*.7,y+r],[x-r*.8,y-r*.3],[x,y-r*1.8],[x+r*.8,y-r*.3],[x+r*.7,y+r]],'#3a98c0');PL(g,[[x-r*.8,y-r*.3],[x,y-r*1.8],[x,y+r],[x-r*.7,y+r]],'#5ac8e8');C(g,x-r*.2,y-r*.5,r*.25,'#e8fbff')});
 rayos(g,48,46,12,18,10,'#7fe3ff',.9);
 P.slice(5).forEach(([x,y,k])=>colm(x,y+8,k));craneo(g,48,82,.7,1,{ojo:OJO})};
/* el buque de Ojo Rojo (de juego/js/carta.js), para remendarlo */
const BUQUE=g=>{g.globalAlpha=.5;PL(g,[[2,44],[12,40],[12,58],[2,54]],'#ff9a3c');g.globalAlpha=1;R(g,8,41,6,6,'#ffb547');R(g,8,51,6,6,'#ffb547');R(g,6,43,3,2,'#fff0c0');R(g,6,53,3,2,'#fff0c0');
 PL(g,[[12,36],[24,28],[70,28],[86,40],[90,49],[86,58],[70,68],[24,68],[12,62]],'#4a141a');PL(g,[[16,38],[26,32],[68,32],[82,42],[85,49],[82,56],[68,64],[26,64],[16,60]],'#7a2a30');PL(g,[[16,38],[26,32],[68,32],[82,42],[84,46],[16,46]],'#9a3a3e');
 [28,40,52,64].forEach(x=>L(g,x,33,x,63,'#5a1a20',1));L(g,18,52,82,52,'#5a1a20',1);
 [24,32,40,48,56,64].forEach(x=>{R(g,x,55,3,3,'#2a0a0e');R(g,x+.5,55.5,2,2,'#ffb547')});
 R(g,30,18,22,12,'#3a1014');R(g,30,18,22,2,'#5a2026');[33,38,43,48].forEach(x=>R(g,x,22,3,3,'#ffd34d'));R(g,38,8,8,10,'#4a1a20');R(g,39,11,6,2,'#ff6a4a');L(g,42,0,42,8,'#9a9488',1.4);PL(g,[[42,1],[54,4],[42,8]],'#14080a');R(g,46,3,3,2,'#e8e0d0');
 [[24,26],[58,26]].forEach(([x,y])=>{R(g,x,y,8,4,'#3a3038');L(g,x+4,y,x+12,y-5,'#8a8090',2)});[[30,70],[58,70]].forEach(([x,y])=>{R(g,x,y-2,8,4,'#3a3038');L(g,x+4,y+2,x+12,y+7,'#8a8090',2)});
 C(g,86,49,9,'#2a0608');C(g,86,49,7,'#8a1018');C(g,86,49,5,'#ff3030');C(g,87,48,2.6,'#ff9a8a');C(g,88,47,1.2,'#ffffff');A(g,86,49,9,-1.2,1.2,'#5a2026',2)};
const ojorec4a=g=>{/* su buque de Kessa, reconstruido por el Comprador: placas de metal, el ojo medio tapado y un garfio de grúa */
 BUQUE(g);
 [[[18,38],[30,32],[40,32],[38,46],[18,46]],[[52,46],[66,46],[70,58],[54,62]],[[24,56],[36,56],[34,64],[22,62]]].forEach(p=>{PL(g,p,'#6a6e76');PL(g,p.slice(0,3).concat([[p[1][0],p[1][1]+3]]),'#8a8f98');p.forEach(([x,y])=>C(g,x+(x<48?2:-2),y+(y<48?2:-2),.8,'#c8cfd8'))});
 PL(g,[[78,38],[92,44],[93,49],[78,49]],'#6a6e76');PL(g,[[78,38],[92,44],[92,46],[78,42]],'#8a8f98');[[82,42],[88,45]].forEach(([x,y])=>C(g,x,y,.8,'#c8cfd8'));
 L(g,62,30,74,10,HIE,2.4);L(g,74,10,82,12,HIE,1.6);for(let i=0;i<5;i++){g.strokeStyle=i%2?'#5a5e66':'#8a8f98';g.lineWidth=1;g.beginPath();g.ellipse(82.6,15+i*3.4,1.1,1.7,0,0,7);g.stroke()}
 Q(g,80,32,79,38,84,38,ACE,2);Q(g,86,32,87,38,84,38,ACE,2);L(g,83,30,83,34,ACE,2)};
const ojorec4b=g=>{/* el taller del Comprador, donde lo reconstruyeron: brazos de grúa y los dos puntos de luz */
 PL(g,[[20,14],[76,14],[90,34],[90,62],[76,82],[20,82],[6,62],[6,34]],'#1e1a24');PL(g,[[20,14],[76,14],[82,22],[14,22]],'#3a3444');PL(g,[[8,34],[20,16],[22,20],[12,36]],'#2e2836');
 [[20,14,76,14],[6,62,20,82],[90,62,76,82]].forEach(([a,b,c,d])=>L(g,a,b,c,d,ORO,1.2));
 [[38,30],[58,30]].forEach(([x,y])=>{C(g,x,y,4,'#2a2214');C(g,x,y,2.6,'#fff4c0');C(g,x-.6,y-.6,1.2,'#ffffff');rayos(g,x,y,4.6,7,8,'#ffe9a0',.6)});
 R(g,28,52,40,22,'#0e0c12');R(g,30,54,36,18,'#2a1418');E(g,48,66,12,4,'#4a2a30');
 L(g,22,40,34,50,HIE,2.4);L(g,34,50,42,58,HIE,1.6);L(g,74,40,62,50,HIE,2.4);L(g,62,50,54,58,HIE,1.6);[[42,58],[54,58]].forEach(([x,y])=>{L(g,x,y,x+(x<48?2:-2),y+3,ACE,1)});
 C(g,48,62,5,'#6a6e76');C(g,47,61,3.4,'#8a8f98');C(g,49.6,61.6,1.8,'#ff4d6d');C(g,49.2,61.2,.7,'#ffffff');
 [[12,48],[84,48]].forEach(([x,y])=>{R(g,x-2,y-6,4,12,'#3a3444');R(g,x-1,y-4,2,2,'#ff4d6d')});
 L(g,48,82,48,92,HIE,1.6);C(g,48,92,2,'#ff4d6d')};
const ojorec4c=g=>{/* su garfio de grúa clavado en un cráneo de leviatán, que arrastra como escudo */
 craneo(g,46,62,2.1,1,{ojo:'#ff4d6d',boca:'#2a1418'});
 for(let i=0;i<9;i++){const x=24-i*2,y=34-i*3.4;g.strokeStyle=i%2?'#5a5e66':'#8a8f98';g.lineWidth=1.3;g.beginPath();g.ellipse(x,y,1.4,2.2,.5,0,7);g.stroke()}
 L(g,26,36,30,42,HIE,2.6);Q(g,30,42,40,46,38,40,ACE,2.6);PL(g,[[36,36],[40,40],[37,42]],ACE);
 PL(g,[[2,4],[18,2],[22,6],[18,10],[2,8]],'#7a2a30');PL(g,[[2,4],[18,2],[20,4],[2,6]],'#9a3a3e');C(g,20,6,2,'#ff3030');R(g,0,4,2,4,'#ffb547');
 [[64,48],[76,56],[54,70]].forEach(([x,y])=>{L(g,x-3,y,x+3,y,'#ff4d6d',.7)});E(g,80,82,6,2,'#5a1a20')};

/* ================= DESTINOS PROPIOS (diseño 48) ================= */
const temploA=g=>{/* sobre el lomo de un leviatán dormido */
 E(g,24,37,22,7,H4);E(g,22,35,19,5,H3);E(g,18,33,10,2,H2);PL(g,[[2,37],[-2,32],[0,40]],H4);C(g,42,37,1,'#3a5a6a');
 R(g,13,29,22,4,H3);R(g,13,29,22,1,H2);[15,21,27,32].forEach(x=>R(g,x,19,2,10,VIO3));R(g,14,18,20,2.4,VIO3);PL(g,[[11,18],[24,8],[37,18]],VIO2);PL(g,[[11,18],[24,8],[24,18]],'#8a7a9a');
 R(g,22,21,4,8,'#ffe3a0');R(g,22.6,22,2.8,6,'#fff6d8');R(g,17.4,22,1.8,3,VIO);R(g,28.8,22,1.8,3,VIO);L(g,24,8,24,4,ORO,1);C(g,24,3.4,1.6,VIO);C(g,23.6,3,.6,'#ffffff')};
const temploB=g=>{/* dentro de un cráneo de leviatán, con luz violeta en las cuencas */
 PL(g,[[4,30],[8,14],[20,6],[34,6],[44,14],[46,30],[38,40],[10,40]],H4);PL(g,[[6,28],[9,14],[20,7],[34,7],[42,14],[26,18],[8,30]],H3);
 E(g,15,20,5,4.4,'#2a2232');E(g,33,20,5,4.4,'#2a2232');E(g,15,21,3,2.6,VIO);E(g,33,21,3,2.6,VIO);C(g,14,20,1,'#ffffff');C(g,32,20,1,'#ffffff');
 R(g,16,30,16,10,'#2a2232');PL(g,[[16,30],[24,25],[32,30]],'#2a2232');R(g,21,32,6,8,'#ffe3a0');R(g,22,33,4,7,'#fff6d8');
 for(let i=0;i<5;i++){PL(g,[[8+i*2,36],[9+i*2,41],[10+i*2,36]],H1);PL(g,[[34+i*2,36],[35+i*2,41],[36+i*2,36]],H1)}
 L(g,24,6,24,1,ORO,1);C(g,24,1.6,1.3,VIO)};
const manadaA=g=>{/* un leviatán grande con su cría */
 lev(g,27,20,.9,1);lev(g,30,38,.42,1,{c:[H3,H2,H1,H4]});Q(g,6,44,20,47,40,44,'#3a6a88',.9)};
const manadaB=g=>{/* la manada en fila, cantando */
 lev(g,32,11,.5,1);lev(g,30,24,.62,1);lev(g,24,38,.5,1);
 [[40,6],[44,8],[42,30],[46,32]].forEach(([x,y],i)=>A(g,x-2,y+4,3+i%2*2,-.9,.9,'#7fe3ff',.8))};
const restosA=g=>{/* el cadáver abierto: costillas al aire y algo azul que brilla dentro */
 E(g,24,26,18,8,'#3a3430');C(g,22,26,3,'#3a98c0');C(g,22,26,1.8,OJO);C(g,21.4,25.4,.7,'#ffffff');
 Q(g,4,20,24,14,40,20,H4,3);Q(g,4,19,24,13,40,19,H2,1.2);
 for(let i=0;i<6;i++){const x=8+i*5.4;Q(g,x,18,x+5,26,x+1,36,H3,2);Q(g,x-.4,18,x+4.4,25,x+.6,34,H2,.8)}
 E(g,41,24,6,5,H4);E(g,40.4,22.6,4.6,3,H2);PL(g,[[42,27],[48,30],[40,31]],H4);C(g,42,22,1.1,'#2a2620');L(g,2,40,10,38,H4,1.4);R(g,30,38,2,2,H4)};
const restosB=g=>{/* un cráneo enorme con la boca abierta; dentro brilla algo azul */
 craneo(g,25,26,1.05,1,{boca:'#14303a'});C(g,30,31,3,'#3a98c0');C(g,30,31,1.8,OJO);C(g,29.4,30.4,.7,'#ffffff');
 PL(g,[[46,34],[40,30.6],[40,37.4]],'#8a94a4');R(g,46,33,2,2,'#ffb547')};

/* ================= DESTINOS DE SIEMPRE ADAPTADOS (diseño 48) ================= */
const baseFact=g=>{/* factoría ballenera montada sobre un cadáver de leviatán */
 E(g,24,36,21,7,H4);E(g,22,34,18,4.6,H3);for(let i=0;i<5;i++)Q(g,10+i*6,34,12+i*6,40,10+i*6,43,H2,1.4);PL(g,[[3,36],[-1,31],[0,41]],H4);
 R(g,10,18,22,14,'#5a5048');R(g,10,18,22,2,'#7a7066');[12,16,20,24,28].forEach(x=>R(g,x,22,2,2,LLAM));R(g,14,27,12,3,'#3a1a10');R(g,15,27.6,10,1.6,'#ff7a2a');
 R(g,13,8,4,10,'#3a3438');R(g,13,8,4,1.4,ROJ);R(g,22,11,3,7,'#3a3438');C(g,15,5,3,'#4a4448');C(g,13,2.6,2,'#5e5858');C(g,24,8,2,'#4a4448');
 L(g,32,20,42,8,HIE,1.6);L(g,42,8,44,24,'#8a8f98',.8);R(g,43,24,2.4,2,ACE);R(g,36,26,6,6,'#7a3a34');R(g,36,26,6,1.4,'#9a5a4a');
 [[8,18],[33,19]].forEach(([x,y])=>R(g,x,y,2,1.6,'#ff4d6d'))};
const mercBall=g=>{/* ballenera de carga, remolcando un hueso */
 Q(g,6,26,10,36,10,40,'#c8b898',.8);E(g,10,42,7,3,H4);E(g,9,41.4,5.6,1.8,H2);C(g,3.6,42,2,H3);C(g,16.4,42,2,H3);
 ball(g,25,24,.86,1,{luz:1})};
const pecioHue=g=>{/* una ballenera partida, enganchada entre costillas */
 hueso(g,6,6,2,30,14,44,2.6);hueso(g,38,4,46,26,40,44,2.6);
 T(g,14,26,.8,1,()=>{PL(g,[[-9,-6],[6,-3],[9,3],[5,8],[-10,6]],LB2);PL(g,[[-9,-6],[6,-3],[7,0],[-9,-2]],LB1);R(g,-7,-12,7,6,'#5a4c3e');R(g,-6,-10.6,5,1.6,'#3a3e46');[-6,-2,2].forEach(x=>R(g,x,1,1.6,1.4,'#24140c'))});
 T(g,34,30,.8,1,()=>{g.rotate(.5);PL(g,[[-6,-4],[12,-4],[18,0],[13,5],[-6,5],[-3,1]],LB2);PL(g,[[-6,-4],[12,-4],[15,-2],[-6,-2]],LB1);L(g,14,-3,22,-5,ACE,1.4);C(g,4,-5.4,2.2,LCAB)});
 C(g,24,28,3,'#ff7a2a');C(g,24,28,1.6,'#ffd34d');C(g,24,28,.7,'#ffffff');[[21,24],[27,25],[22,32],[27,32]].forEach(([x,y])=>R(g,x,y,1,1,'#ffb547'));
 Q(g,20,10,26,14,32,10,H4,2);L(g,10,44,16,46,H4,1.4)};

/* ================= FONDOS LEJANOS (512×288, tenues) ================= */
const lejSombra=g=>{/* la sombra enorme de un leviatán que cruza a lo lejos */
 g.save();g.globalAlpha=.11;lev(g,330,96,6,1,{c:['#8ab0d0','#a8c8e0','#9ab8d0','#6a90b0'],ojos:0,sinMarcas:1});g.globalAlpha=.06;lev(g,108,58,2.2,1,{c:['#8ab0d0','#8ab0d0','#8ab0d0','#8ab0d0'],ojos:0,sinMarcas:1});lev(g,150,214,1.6,-1,{c:['#8ab0d0','#8ab0d0','#8ab0d0','#8ab0d0'],ojos:0,sinMarcas:1});
 g.globalAlpha=.55;[[412,90,4],[412,90,2]].forEach(([x,y,r],i)=>{const h=g.createRadialGradient(x,y,0,x,y,r*4);h.addColorStop(0,i?'rgba(220,250,255,.9)':'rgba(127,227,255,.7)');h.addColorStop(1,'rgba(127,227,255,0)');g.fillStyle=h;g.beginPath();g.arc(x,y,r*4,0,7);g.fill()});
 g.globalAlpha=.08;g.strokeStyle='#7fe3ff';g.lineWidth=1.4;for(let i=0;i<4;i++){g.beginPath();g.arc(430,100,40+i*22,-.7,.7);g.stroke()}
 g.globalAlpha=.25;for(let i=0;i<14;i++){g.fillStyle='#7fe3ff';g.fillRect(200+i*14+Math.sin(i)*6,98+Math.cos(i*1.7)*10,1,1)}g.restore()};
const lejCostillas=g=>{/* un campo de costillas gigantes y una luna de hueso */
 g.save();let s=5;const r=()=>{s=(s*9301+49297)%233280;return s/233280};
 g.globalAlpha=.22;const h=g.createRadialGradient(80,60,0,80,60,46);h.addColorStop(0,'#c9c1aa');h.addColorStop(.85,'#7a7260');h.addColorStop(1,'rgba(90,80,70,0)');g.fillStyle=h;g.beginPath();g.arc(80,60,44,0,7);g.fill();
 g.globalAlpha=.25;g.fillStyle='#2a2620';g.beginPath();g.ellipse(68,58,9,7,0,0,7);g.fill();g.beginPath();g.ellipse(94,56,8,6.4,0,0,7);g.fill();
 g.globalAlpha=.12;g.strokeStyle='#c9c1aa';g.lineCap='round';
 g.lineWidth=9;g.beginPath();g.moveTo(170,300);g.quadraticCurveTo(330,150,520,190);g.stroke();
 for(let i=0;i<9;i++){const t=i/8,x=190+t*310,y=268-Math.sin(t*2.2)*70-t*20;g.lineWidth=6-t*2;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+30,y+40,x+10+r()*10,y+90);g.stroke()}
 g.globalAlpha=.07;g.lineWidth=4;for(let i=0;i<5;i++){const x=20+i*36;g.beginPath();g.moveTo(x,288);g.quadraticCurveTo(x+18,230,x+40,220);g.stroke()}
 g.globalAlpha=.3;for(let i=0;i<30;i++){g.fillStyle='#d8d0ba';g.fillRect(150+r()*360,140+r()*140,1,1)}g.restore()};

/* ================= REGISTRO ================= */
CAMPANAS.push({
 id:'leviatan',n:'La ruta del Leviatán',col:'#7fd8e8',
 sectores:[
  {n:'La Corriente de los Ecos',d:'Costillas de leviatán a la deriva, luz fría y la flota ballenera tras la migración.',
   cielo:['#0a1824','#03070c','rgba(90,170,210,.17)'],planeta:{n:'Planeta helado',f:planeta1},propios:[],
   jefe:{n:'La capitana Ámbar',ops:{
    a:{n:'A · Su flota',d:'La ballenera de la capitana, con su bandera roja y un farol de ámbar en la grúa, escoltada por dos chalupas.',f:ambar1a},
    b:{n:'B · El muelle del costillar',d:'Su base: un costillar de leviatán a la deriva con pasarelas, casetas y faroles colgados. Debajo, su ballenera amarrada.',f:ambar1b},
    c:{n:'C · La boya de ámbar',d:'La señal con la que marca la ruta de la migración a su flota: una boya de hierro erizada de arpones con un farol de ámbar enorme.',f:ambar1c}}},
   elite:{n:'El viejo Tobías Espina',ops:{
    a:{n:'A · Su vieja chalupa',d:'Una chalupa de cuero remendada, con un collar de dientes de leviatán colgando del casco y un arpón de hueso más largo que el barco.',f:tobias1a},
    b:{n:'B · El puesto de vigía',d:'Una caseta de tablas en lo alto de una costilla suelta, con su estante de arpones y su chalupa atada abajo.',f:tobias1b},
    c:{n:'C · La mandíbula de los trofeos',d:'La mandíbula de un leviatán con decenas de arpones clavados: cuarenta años de caza. En medio, su arpón de hueso.',f:tobias1c}}}},
  {n:'El Santuario de los Cantores',d:'Templos sobre lomos de leviatanes dormidos. Los Cantores rezan; los balleneros afilan los arpones.',
   cielo:['#170e24','#06040c','rgba(170,120,220,.16)'],planeta:{n:'Planeta selvático',f:planeta2},propios:['templo'],
   jefe:{n:'El Contramaestre',ops:{
    a:{n:'A · El asalto al templo',d:'Un templo de los Cantores sobre un leviatán dormido, en llamas, con dos balleneras enganchadas por cables de abordaje.',f:contra2a},
    b:{n:'B · Su barcaza de abordaje',d:'Una nave pesada y blindada con su escudo de omóplato de leviatán en la proa, escalas de abordaje y el ancla-garfio colgando.',f:contra2b},
    c:{n:'C · El ancla en el lomo',d:'Su ancla-garfio clavada en el lomo de un leviatán dormido, con la cadena tensa. Al fondo, las capillas de los Cantores.',f:contra2c}}},
   elite:{n:'La insignia de Ámbar',ops:{
    a:{n:'A · La insignia',d:'La nave de la capitana: una ballenera enorme con su emblema rojo encendido, más cañones arponeros y cazas de escolta.',f:insig2a},
    b:{n:'B · El muelle del Comprador',d:'«La pagó el Comprador con huesos de leviatán»: la insignia amarrada en un muelle de huesos, bajo los dos puntos de luz del Comprador y su paga en cajas.',f:insig2b},
    c:{n:'C · El bloqueo de arpones',d:'Una fila de boyas-mina erizadas de arpones, unidas por cable, cierra el paso al santuario. En la del medio ondea la bandera de Ámbar.',f:insig2c}}}},
  {n:'La Migración',d:'Leviatanes vivos nadan por todas partes. Donde va la manada, van los balleneros… y su factoría.',
   cielo:['#08141f','#02050a','rgba(110,170,230,.15)'],planeta:{n:'Luna helada',f:planeta3},propios:['manada','templo'],
   jefe:{n:'Las Fauces',ops:{
    a:{n:'A · Las Fauces',d:'La factoría de frente, como en el combate: un casco del tamaño de una estación con la boca de cuchillas abierta y el horno brillando al fondo.',f:fauces3a},
    b:{n:'B · Despiezando',d:'La factoría de perfil, con chimeneas humeando y dos grúas que despiezan un leviatán muerto bajo su casco.',f:fauces3b},
    c:{n:'C · El horno',d:'Su corazón y su punto débil: la gran puerta redonda del horno, con un anillo de cuchillas y el fuego dentro.',f:fauces3c}}},
   elite:{n:'La capitana Ámbar, otra vez',ops:{
    a:{n:'A · A la caza',d:'Ámbar en plena caza: dos de sus balleneras tiran con cables de un leviatán de la manada arponeado. (En el sector 1 era su flota; aquí la vemos cazando.)',f:ambar3a},
    b:{n:'B · Su cubierta',d:'La cubierta de su ballenera vista desde arriba, con su sombrero pintado en grande: es donde se pelea con ella en este combate.',f:ambar3b},
    c:{n:'C · La lanza en el témpano',d:'Su lanza-arpón clavada en un témpano, con un trapo rojo y un farol, en la estela de la manada: Ámbar deja su marca y espera.',f:ambar3c}}}},
  {n:'El Cementerio',d:'Huesos del tamaño de lunas y un silencio que pesa. Aquí vienen a morir los leviatanes; aquí manda el Anciano.',
   cielo:['#15130f','#050403','rgba(200,190,160,.12)'],planeta:{n:'Luna de hueso',f:planeta4},propios:['restos'],
   jefe:{n:'El Leviatán Anciano',ops:{
    a:{n:'A · El Anciano',d:'El guardián del cementerio visto desde arriba: coraza de hueso con cristales azules, cuatro ojos y arpones clavados. Uno brilla en oro.',f:anciano4a},
    b:{n:'B · Su corazón',d:'El corazón del Anciano entre sus costillas, con el arpón de oro del Comprador clavado: lo que hay que romper para liberarlo.',f:anciano4b},
    c:{n:'C · El trono de huesos',d:'El centro del cementerio: un corro de colmillos gigantes alrededor de cristales azules que brillan, con un cráneo a la entrada.',f:anciano4c}}},
   elite:{n:'Ojo Rojo, reconstruido',ops:{
    a:{n:'A · Su buque, remendado',d:'El buque del ojo rojo de Kessa, reconstruido por el Comprador: placas de metal, el ojo medio tapado y un garfio de grúa en la proa.',f:ojorec4a},
    b:{n:'B · El taller del Comprador',d:'La estación oscura donde lo reconstruyeron: brazos de grúa sobre una camilla, su ojo rojo nuevo y los dos puntos de luz del Comprador.',f:ojorec4b},
    c:{n:'C · El garfio en el cráneo',d:'Su garfio de grúa clavado en un cráneo de leviatán que arrastra con su nave y usa de escudo; dentro brilla su ojo rojo.',f:ojorec4c}}}}],
 propios:{
  templo:{n:'Templo de los Cantores',t:'SANTUARIO',col:'#c79bff',ops:{
   a:{n:'A · Sobre el lomo',d:'Un templo con tejado violeta y puerta dorada sobre el lomo de un leviatán dormido, como lo cuenta el juego.',f:temploA},
   b:{n:'B · En un cráneo',d:'Un templo construido dentro de un cráneo de leviatán, con luz violeta en las cuencas de los ojos.',f:temploB}}},
  manada:{n:'Leviatán de la manada',t:'MANADA',col:'#7fe3ff',ops:{
   a:{n:'A · Madre y cría',d:'Un leviatán grande de ojos azules nadando con su cría.',f:manadaA},
   b:{n:'B · La manada en fila',d:'Tres leviatanes en fila, cantando: se lee de un vistazo que se mueven en grupo.',f:manadaB}}},
  restos:{n:'Restos de leviatán',t:'CADÁVER',col:'#d8d0ba',ops:{
   a:{n:'A · El cadáver abierto',d:'Un leviatán muerto con las costillas al aire y algo azul que brilla dentro.',f:restosA},
   b:{n:'B · La boca abierta',d:'Un cráneo enorme con la boca abierta por la que se entra; al fondo brilla algo azul y una nave se asoma.',f:restosB}}}},
 adaptados:{
  base:{n:'Factoría ballenera',d:'En esta campaña las bases son factorías balleneras («Asalto a la factoría ballenera»): montadas sobre un leviatán muerto, con chimeneas, horno y grúa.',f:baseFact},
  mercante:{n:'Ballenera',d:'Los abordajes son a balleneras («Abordaje a la ballenera»): una chalupa remolcando un hueso.',f:mercBall},
  pecio:{n:'Pecio entre los huesos',d:'Los pecios llevan balleneros («Balleneros entre los huesos»): una ballenera partida, enganchada entre costillas.',f:pecioHue}},
 lejanos:{
  sombra:{n:'La sombra del leviatán',d:'La silueta enorme y tenue de un leviatán que cruza a lo lejos, con un ojo azul y las ondas de su canto; dos más pequeños detrás.',f:lejSombra},
  costillas:{n:'El campo de costillas',d:'Un espinazo y costillas gigantes muy tenues abajo, y una luna de hueso con dos cuencas arriba.',f:lejCostillas}}
});
})();
