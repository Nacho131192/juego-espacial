/* Generado por herramientas/juntar.js a partir de juego/js y juego/css. No se edita a mano. */
const CARTA_CAMP=(()=>{
const C=(g,x,y,r,col)=>{g.fillStyle=col;g.beginPath();g.arc(x,y,r,0,7);g.fill()};
const E=(g,x,y,rx,ry,col,rot=0)=>{g.fillStyle=col;g.beginPath();g.ellipse(x,y,rx,ry,rot,0,7);g.fill()};
const R=(g,x,y,w,h,col)=>{g.fillStyle=col;g.fillRect(x,y,w,h)};
const PL=(g,pts,col)=>{g.fillStyle=col;g.beginPath();pts.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.fill()};
const L=(g,x1,y1,x2,y2,col,w=1.4)=>{g.strokeStyle=col;g.lineWidth=w;g.lineCap='round';g.beginPath();g.moveTo(x1,y1);g.lineTo(x2,y2);g.stroke()};
const A=(g,x,y,r,a0,a1,col,w=1.4)=>{g.strokeStyle=col;g.lineWidth=w;g.beginPath();g.arc(x,y,r,a0,a1);g.stroke()};
function roca2(g,x,y,r,cols=['#5a5048','#776a5e','#3e3630','#8a7c6e'],sem=1){const pts=[];for(let i=0;i<14;i++){const a=i/14*6.283,k=.8+.2*Math.abs(Math.sin(i*1.7+sem))-.06*Math.abs(Math.cos(i*3.1+sem));pts.push([x+Math.cos(a)*r*k,y+Math.sin(a)*r*k*.86])}
PL(g,pts,cols[0]);g.save();g.clip();E(g,x-r*.25,y-r*.3,r*.8,r*.5,cols[1]);E(g,x+r*.4,y+r*.45,r*.7,r*.4,cols[2]);
[[.3,-.05,.17],[-.35,.3,.12],[.05,.45,.1],[-.1,-.45,.09]].forEach(([dx,dy,rr],i)=>{const cx=x+dx*r,cy=y+dy*r;C(g,cx,cy,r*rr,cols[2]);A(g,cx,cy,r*rr,3.6,5.6,cols[3],1)});g.restore()}
const CAMPANAS=[];

(()=>{
const HI0='#e8f6ff',HI1='#9ac8e8',HI2='#6a9ac8',HI3='#4a7aa8',HI4='#2a4a6a',HI5='#1a2c3c';
const ICE=[HI0,HI1,HI3],ICE2=['#c8e4f4','#6a9ac8','#2a4a6a'];
const RE1='#e86a3a',RE2='#c8482a',RE3='#8a2a20',RE4='#5a1a14',RE5='#ffb08a',VER='#5cff9a';
const ES1='#a8d8f8',ES2='#6aa8d8',ES3='#3a6a9a',ES4='#2a4a78',CIA='#5ce1ff';
const AU='#f2c14e',AU2='#a87a20',AUL='#fff0a0';
const AR1='#5f6c7c',AR2='#424d5c',AR3='#2e3642',AR4='#8a97a6',ARY='#d0a82a',ARE='#9fe8ff';
const MINA1='#3a3040',MINA2='#5a4a5a';
const SEL=['#18241c','#2a3c2e','#3a7a4a','#5a9a5a','#8ac87a'];
const aguja=(g,x,y,w,h,c=ICE)=>{PL(g,[[x-w,y],[x,y-h],[x+w,y]],c[1]);PL(g,[[x-w,y],[x,y-h],[x-w*.1,y]],c[0]);PL(g,[[x+w*.4,y],[x,y-h],[x+w,y]],c[2])};
const hielo=(g,x,y,rx,ry,sem=1)=>{E(g,x,y+ry*.45,rx*.96,ry*1.15,HI4);E(g,x,y,rx,ry,HI3);E(g,x-rx*.12,y-ry*.3,rx*.8,ry*.5,HI2);E(g,x-rx*.34,y-ry*.45,rx*.3,ry*.18,HI1);
for(let i=0;i<4;i++){const px=x+(i-1.5)*rx*.42+Math.sin(i*2.3+sem)*rx*.08;L(g,px,y-ry*.2,px+rx*.12,y+ry*.35,HI5,1);L(g,px+rx*.12,y+ry*.35,px+rx*.04,y+ry*.7,HI5,1)}};
const geiser=(g,x,y,h,k=1)=>{E(g,x,y,5*k,2*k,HI5);for(let i=0;i<6;i++){const t=i/5,r=(2+t*4.4)*k;C(g,x+Math.sin(i*1.7)*1.6*k,y-t*h,r,i%2?'#c8e4f4':HI0)}
C(g,x-2*k,y-h-2*k,3*k,HI0);C(g,x+3*k,y-h+1*k,3.4*k,'#c8e4f4');R(g,x-1*k,y-3*k,2*k,2*k,CIA)};
const ojoV=(g,x,y,r=1.8)=>{C(g,x,y,r+1,'#0a1a10');C(g,x,y,r,VER);C(g,x-r*.35,y-r*.35,r*.42,'#ffffff')};
const ojoC=(g,x,y,r=1.8)=>{C(g,x,y,r+1,'#0a1420');C(g,x,y,r,CIA);C(g,x-r*.35,y-r*.35,r*.42,'#ffffff')};
const coronaR=(g,x,y,w,h)=>{R(g,x-w/2,y-h*.22,w,h*.32,AU2);[[-.36,.7],[0,1],[.36,.7]].forEach(([dx,k])=>{const px=x+dx*w;PL(g,[[px-w*.17,y],[px,y-h*k],[px+w*.17,y]],AU);L(g,px-w*.04,y-h*k+1.6,px-w*.1,y-1,AUL,.9)});
C(g,x,y-h*.42,Math.max(1.4,h*.14),'#ff4d6d');C(g,x-.4,y-h*.45,.7,'#ffd0d8')};
const coronaE=(g,x,y,w,h)=>{[[-.36,.7],[0,1],[.36,.7]].forEach(([dx,k],i)=>aguja(g,x+dx*w,y,w*.17,h*k,i===1?['#ffffff',ES1,ES3]:ICE));C(g,x,y-h*.55,Math.max(1.3,h*.12),CIA)};
const bicho=(g,x,y,k=1,c=[RE4,RE3,RE2],ojo=VER)=>{[-1,1].forEach(s=>{L(g,x+s*2*k,y+.5*k,x+s*5*k,y+3*k,c[0],1.1*k);L(g,x+s*2*k,y-1*k,x+s*5*k,y-3.4*k,c[0],1.1*k)});
E(g,x,y,3.2*k,2.6*k,c[0]);E(g,x-.4*k,y-.6*k,2.4*k,1.8*k,c[1]);E(g,x-1.1*k,y-1.2*k,1.1*k,.7*k,c[2]);R(g,x-1.8*k,y-.6*k,1.2*k,1.2*k,ojo);R(g,x+.6*k,y-.6*k,1.2*k,1.2*k,ojo)};
const celdas=(g,x0,y0,w,h,r,c1,c2)=>{for(let j=0;j*r*1.7<h;j++)for(let i=0;i*r*2<w;i++){const cx=x0+i*r*2+(j%2?r:0),cy=y0+j*r*1.7;C(g,cx,cy,r*.9,c1);C(g,cx+.3*r,cy+.35*r,r*.5,c2)}};
const copos=(g,pts,c=HI0)=>pts.forEach(([x,y])=>R(g,x,y,1.6,1.6,c));
const larva=(g,x,y,k=1)=>{E(g,x,y,3.4*k,2*k,'#2a5a3a');E(g,x-.4*k,y-.5*k,2.6*k,1.3*k,'#5ac87a');R(g,x-2.4*k,y-.8*k,1*k,1*k,'#e8ffd0')};
function corbeta(g,x,y,k=1,rot=0){g.save();g.translate(x,y);g.rotate(rot);g.scale(k,k);
R(g,-13,-3.4,4,2.4,ARE);R(g,-13,1,4,2.4,ARE);
PL(g,[[-10,-6],[5,-6],[11,0],[5,6],[-10,6]],AR3);PL(g,[[-9,-5],[5,-5],[10,0],[-9,0]],AR1);PL(g,[[-9,0],[10,0],[5,5],[-9,5]],AR2);
R(g,-8,-.6,14,1.4,ARY);R(g,-5,-9,7,4,AR3);R(g,-4,-8,4,1.4,ARE);C(g,0,-9.6,1.4,'#ff4d4d');g.restore()}
const mina=(g,x,y,r=3)=>{for(let i=0;i<6;i++){const a=i/6*6.283+.3;L(g,x,y,x+Math.cos(a)*r*1.55,y+Math.sin(a)*r*1.55,AR3,Math.max(1,r*.4))}
C(g,x,y,r,MINA1);C(g,x-r*.2,y-r*.25,r*.65,MINA2);C(g,x,y,Math.max(.9,r*.32),'#ff4d6d')};
const balizaA=(g,x,y,k=1)=>{R(g,x-2*k,y-1*k,4*k,9*k,AR2);R(g,x-2*k,y-1*k,1.4*k,9*k,AR1);R(g,x-2.4*k,y+2.6*k,4.8*k,1.6*k,ARY);R(g,x-3*k,y+7*k,6*k,2*k,AR3);
C(g,x,y-2.4*k,2.4*k,'#ff3a2a');C(g,x-.7*k,y-3*k,.9*k,'#ffd0c0')};
function acorazado(g,cx,cy,k=1){g.save();g.translate(cx,cy);g.scale(k,k);
[-13,-4.5,4.5,13].forEach(y=>{R(g,34,y-2.6,8,5.2,ARE);R(g,40,y-1.4,4,2.8,'#ffffff')});
PL(g,[[-8,-17],[18,-26],[28,-26],[30,-16]],AR2);PL(g,[[-8,17],[18,26],[28,26],[30,16]],AR3);L(g,18,-26,28,-26,ARY,1.4);L(g,18,26,28,26,ARY,1.4);
PL(g,[[-43,0],[-29,-11],[-10,-19],[30,-20],[37,-14],[37,14],[30,20],[-10,19],[-29,11]],AR3);
PL(g,[[-40,0],[-28,-9.6],[-10,-17],[29,-18],[35,-12.6],[35,0]],AR1);PL(g,[[-40,0],[35,0],[35,12.6],[29,18],[-10,17],[-28,9.6]],AR2);
PL(g,[[-30,-7.6],[-12,-14],[10,-14.6],[10,-9],[-12,-8]],AR4);
L(g,-28,-9.6,-10,-17,ARY,1.4);L(g,-28,9.6,-10,17,ARY,1.4);L(g,-10,-17,29,-18,'#b5c0cc',1);
R(g,-42,-2.2,30,4.4,AR3);R(g,-41,-1.2,26,1.4,AR4);C(g,-43,0,2.6,'#fff3a0');C(g,-43,0,1.2,'#ffffff');
R(g,-4,-9.6,22,19.2,AR3);R(g,-2,-7.6,18,15.2,AR2);R(g,2,-5.4,11,10.8,AR1);R(g,3,-3.4,9,1.8,'#7fe6ff');R(g,3,.4,9,1.4,'#7fe6ff');R(g,-2,-7.6,18,1.6,AR4);
[[-19,-9.4],[-19,9.4],[22,-12],[22,12]].forEach(([x,y])=>{R(g,x-10,y-2.2,9,1.4,AR3);R(g,x-10,y+.8,9,1.4,AR3);C(g,x,y,4.4,AR3);C(g,x-.4,y-.4,3.2,AR4);C(g,x,y,1.3,'#ff4d4d')});
R(g,-12,-20,2,2,'#ff5a4a');R(g,-12,18,2,2,'#6aff9a');g.restore()}
function centinela(g,cx,cy,k=1,rot=0){g.save();g.translate(cx,cy);g.rotate(rot);g.scale(k,k);
R(g,-10,-29,7,5,ARE);R(g,3,-29,7,5,ARE);R(g,-9,-30,5,2,'#ffffff');R(g,4,-30,5,2,'#ffffff');
PL(g,[[-14,-18],[-28,-8],[-27,2],[-13,-1]],AR2);PL(g,[[14,-18],[28,-8],[27,2],[13,-1]],AR3);L(g,-27,1,-14,-2,ARY,1.2);L(g,27,1,14,-2,ARY,1.2);
PL(g,[[-12,5],[-20,27],[-15,30],[-5,14]],AR2);PL(g,[[12,5],[20,27],[15,30],[5,14]],AR3);L(g,-17,24,-12,17,ARY,1.2);L(g,17,24,12,17,ARY,1.2);
PL(g,[[-11,-25],[11,-25],[15,-12],[13,7],[7,14],[-7,14],[-13,7],[-15,-12]],AR1);PL(g,[[0,-22],[7,-22],[8,-2],[0,4]],AR2);PL(g,[[-7,-22],[0,-22],[0,4],[-7,-2]],AR4);
R(g,-6,-17,12,2.4,'#7fe6ff');
C(g,0,19,8,AR3);C(g,0,19,5.8,'#1a3a4a');C(g,0,19,4.4,CIA);C(g,-1,18,1.9,'#ffffff');g.restore()}
const nube=(g,cs,c1,c2,c3)=>{cs.forEach(([x,y,r])=>C(g,x,y+r*.25,r,c2));cs.forEach(([x,y,r])=>C(g,x,y,r*.9,c1));cs.forEach(([x,y,r])=>C(g,x-r*.3,y-r*.3,r*.42,c3))};
const s2={
n:'Nebulosa del Velo',d:'Hielo, niebla iónica y algo que anida en los planetas.',
cielo:['#0b1622','#03060a','rgba(106,154,200,.15)'],
planeta:{n:'Planeta helado con nido',f:g=>{C(g,24,25,17,HI4);g.save();g.beginPath();g.arc(24,25,17,0,7);g.clip();C(g,21,22,16,HI3);C(g,19,20,12,HI2);
E(g,17,10,14,5,HI0);E(g,15,10,8,2.4,'#ffffff');
[[30,30,4,2.4],[12,30,3,1.8]].forEach(([x,y,rx,ry])=>{E(g,x,y,rx,ry,HI5);A(g,x,y,rx,3.6,5.6,HI1,1)});
L(g,6,22,16,26,HI5,1);L(g,16,26,22,24,HI5,1);L(g,26,18,36,20,HI5,1);
E(g,30,19,5,3.6,RE4);E(g,29.4,18.4,3.6,2.4,RE2);C(g,30,19,1.4,VER);
C(g,35,35,14,'rgba(6,14,26,.5)');g.restore();
[[42,8],[6,42],[43,40]].forEach(([x,y],i)=>aguja(g,x,y+2,1.8,5-i,ICE))}},
propios:[],
jefe:{n:'La Reina del Enjambre',ops:{
a:{n:'A · El nido en el hielo',d:'Un montículo de quitina roja ha reventado la capa de hielo de un planeta. En su boca brillan ojos verdes y arriba asoma la corona de oro de la Reina. Alrededor, géiseres.',f:g=>{
aguja(g,12,76,7,30,ICE2);aguja(g,86,78,6,24,ICE2);
hielo(g,48,80,46,11,2);
g.fillStyle=RE4;g.beginPath();g.moveTo(18,82);g.bezierCurveTo(20,50,32,32,48,30);g.bezierCurveTo(64,32,76,50,78,82);g.closePath();g.fill();
g.save();g.clip();g.fillStyle=RE3;g.beginPath();g.moveTo(20,82);g.bezierCurveTo(22,52,33,34,47,33);g.bezierCurveTo(60,35,70,52,72,82);g.closePath();g.fill();
celdas(g,18,34,62,50,4.2,RE3,RE2);E(g,34,48,6,16,'rgba(255,176,138,.28)',-.3);g.restore();
[[22,80,6,9],[30,82,4,6],[66,82,5,8],[74,80,6,10]].forEach(([x,y,w,h])=>aguja(g,x,y,w,h,ICE));
E(g,48,60,12,9,'#1a0806');E(g,48,58,9,5,'#2a0a08');ojoV(g,43,58,2.2);ojoV(g,53,58,2.2);ojoV(g,48,63,1.8);ojoV(g,48,54,1.4);
coronaR(g,48,30,22,14);
geiser(g,8,90,22,.9);geiser(g,90,90,26,1);
bicho(g,30,90,1.5);bicho(g,66,91,1.4);copos(g,[[30,14],[70,18],[18,40],[82,46]])}},
b:{n:'B · El planeta anidado',d:'Un planeta helado visto entero: desde el cráter del nido, venas rojas se extienden por el hielo. En el borde asoma la corona de oro y las crías dan vueltas alrededor.',f:g=>{
C(g,48,52,36,HI4);g.save();g.beginPath();g.arc(48,52,36,0,7);g.clip();C(g,44,48,34,HI3);C(g,40,44,27,HI2);E(g,36,22,28,8,HI0);E(g,32,21,16,3.4,'#ffffff');
[[58,46,22,40],[58,46,30,70],[58,46,46,86],[58,46,84,60],[58,46,80,30],[58,46,52,20],[40,58,22,58],[70,54,78,74]].forEach(([a,b,c,d],i)=>{
const mx=(a+c)/2+(i%2?6:-6),my=(b+d)/2+(i%2?-4:4);g.strokeStyle=RE4;g.lineWidth=3.4;g.beginPath();g.moveTo(a,b);g.quadraticCurveTo(mx,my,c,d);g.stroke();g.strokeStyle=RE2;g.lineWidth=1.4;g.beginPath();g.moveTo(a,b);g.quadraticCurveTo(mx,my,c,d);g.stroke()});
E(g,58,46,12,9,RE4);E(g,57,45,9.4,6.6,RE3);E(g,58,47,6,4,'#1a0806');ojoV(g,55,46.4,1.8);ojoV(g,61,46.4,1.8);ojoV(g,58,49,1.4);
E(g,26,74,5,2.6,HI5);A(g,26,74,5,3.6,5.6,HI1,1);
C(g,66,70,34,'rgba(4,10,20,.55)');g.restore();
coronaR(g,60,18,18,12);
g.strokeStyle='rgba(200,72,42,.55)';g.lineWidth=1;g.beginPath();g.ellipse(48,52,44,12,-.35,3.4,6.4);g.stroke();
bicho(g,10,62,1.4);bicho(g,86,34,1.3);bicho(g,20,30,1.1);copos(g,[[84,82],[10,88],[90,12]])}},
c:{n:'C · La corona de hielo',d:'Un témpano a la deriva en la niebla, con un círculo de agujas de hielo como una corona gigante. En el centro late la cámara roja de la Reina, con sus ojos verdes.',f:g=>{
[[6,84,30,84],[64,88,92,86],[18,92,40,94]].forEach(([a,b,c,d])=>{L(g,a,b+1,c,d+1,'#8aa6bc',4);L(g,a,b,c,d,'#c8dce8',2.4)});
PL(g,[[10,56],[86,56],[74,72],[56,90],[44,92],[26,74]],HI3);PL(g,[[10,56],[44,56],[40,70],[44,92],[26,74]],HI2);PL(g,[[56,56],[86,56],[74,72],[56,90]],HI4);
E(g,48,56,38,8,HI2);E(g,44,54,32,5,HI1);
[[24,54,5,26],[40,50,5,34],[58,50,5,34],[72,54,5,26]].forEach(([x,y,w,h])=>aguja(g,x,y,w,h,ICE2));
E(g,48,52,14,10,RE4);E(g,47,50,11,7.4,RE3);celdas(g,36,44,24,14,3,RE3,RE2);E(g,48,54,7,4.4,'#1a0806');ojoV(g,45,53.4,1.8);ojoV(g,51,53.4,1.8);
C(g,48,40,3,RE2);coronaR(g,48,40,12,8);
[[14,62,6,22],[30,64,6,30],[66,64,6,30],[82,62,6,22],[48,66,5,14]].forEach(([x,y,w,h])=>aguja(g,x,y,w,h,ICE));
[[22,44],[74,44]].forEach(([x,y])=>{R(g,x,y,2,2,RE5)});copos(g,[[10,20],[86,14],[60,10]])}}}},
elite:{n:'Escarcha',ops:{
a:{n:'A · El campo de géiseres',d:'Una llanura helada llena de géiseres. Por un agujero del hielo asoma el lomo azul de Escarcha, con su corona de agujas y los ojos cian; las larvas se arrastran alrededor.',f:g=>{
hielo(g,48,72,46,20,4);
geiser(g,14,70,40,1.2);geiser(g,82,66,46,1.3);geiser(g,62,84,18,.8);
E(g,46,74,24,9,HI5);E(g,46,73,21,7,'#06080c');
[[26,72,18,80],[66,72,74,80],[30,66,20,70],[62,66,72,70]].forEach(([a,b,c,d])=>{L(g,a,b,c,d,'#0a1420',4);L(g,a,b,c,d,ES3,2)});
g.fillStyle='#0a1420';g.beginPath();g.ellipse(46,74,23,27,0,Math.PI,0);g.fill();g.fillStyle=ES3;g.beginPath();g.ellipse(46,74,21,25,0,Math.PI,0);g.fill();
g.fillStyle=ES2;g.beginPath();g.ellipse(43,73,16,20,0,Math.PI,0);g.fill();
[[33,64],[46,56],[59,64],[40,52],[52,52]].forEach(([x,y])=>{E(g,x,y,5,3.4,'#0a1420');E(g,x-.4,y-.6,4,2.4,ES1)});E(g,34,58,3,6,'#dff4ff',-.5);
ojoC(g,38,68,3.2);ojoC(g,54,68,3.2);ojoC(g,46,64,2);
coronaE(g,46,49,24,20);
larva(g,20,86,1.3);larva(g,74,80,1.2);larva(g,34,90,1.1);copos(g,[[24,26],[56,20],[40,34],[90,30]])}},
b:{n:'B · La mina helada',d:'La mina de hielo que abandonaron con prisa: la torre de perforación medio congelada, un foco aún encendido y, en la boca del pozo, arañazos y ojos cian.',f:g=>{
hielo(g,48,80,46,12,1);
[[28,80,40,22],[60,80,48,22]].forEach(([a,b,c,d])=>L(g,a,b,c,d,'#8a6a3a',3.4));for(let y=30;y<78;y+=10){const w=(y-22)/58*10+4;L(g,44-w,y,44+w,y+10,'#6a4a2a',1.4);L(g,44+w,y,44-w,y+10,'#6a4a2a',1.4)}
R(g,38,18,12,5,'#c8a040');R(g,38,18,12,1.6,'#e8c860');franjaN(g,30,76,28,4);
[[36,24],[50,24],[33,50],[55,50]].forEach(([x,y])=>{E(g,x,y,4,2,HI0);PL(g,[[x-2,y+1],[x-1,y+6],[x,y+1]],HI1);PL(g,[[x+1,y+1],[x+2,y+4],[x+3,y+1]],HI1)});
R(g,64,60,18,14,'#5a5a52');R(g,64,60,18,2.4,'#7a7a6e');E(g,73,59,10,3,HI0);R(g,67,64,5,4,'#2a2420');R(g,74,64,5,4,'#ffe9a0');
R(g,80,52,4,4,'#4a4a42');PL(g,[[84,53],[95,47],[95,61],[84,55]],'#8a8460');PL(g,[[84,53.4],[95,51],[95,57],[84,54.6]],'#ffe9a0');C(g,83,54,2,'#fff6d8');
E(g,44,82,14,5,HI5);E(g,44,82,11,3.6,'#06080c');ojoC(g,40,82,1.8);ojoC(g,48,82,1.8);
[[22,84],[26,88],[62,86]].forEach(([x,y])=>{for(let i=0;i<3;i++)L(g,x+i*2.6,y-3,x+i*2.6+3,y+3,HI5,1.2)});
copos(g,[[14,20],[70,14],[86,34],[20,50]])}},
c:{n:'C · El capullo de escarcha',d:'Un capullo de hielo enorme, de pie sobre una aguja helada. Dentro se ve a Escarcha encogida, con los ojos cian abiertos; por las grietas sale vaho frío y abajo se mueven sus larvas.',f:g=>{
hielo(g,48,84,40,9,3);aguja(g,48,86,20,24,ICE2);
E(g,48,46,22,32,HI4);E(g,46,44,19,29,HI3);E(g,44,40,14,22,HI2);
E(g,49,50,12,15,ES4);E(g,48,48,9,11,ES3);[[44,40],[52,40]].forEach(([x,y])=>L(g,x,y,x+(x<48?-5:5),y-6,ES4,2));ojoC(g,45,48,2.2);ojoC(g,52,48,2.2);
coronaE(g,48,38,12,9);
E(g,36,32,4,12,'rgba(232,246,255,.55)',-.25);[[58,26,64,40],[64,40,60,52],[30,58,38,66]].forEach(([a,b,c,d])=>L(g,a,b,c,d,HI0,1.4));
[[66,40,5],[72,34,6],[78,26,4.6],[28,64,4],[22,58,5]].forEach(([x,y,r])=>C(g,x,y,r,'#c8e4f4'));
larva(g,22,88,1.3);larva(g,74,90,1.2);larva(g,62,94,1);copos(g,[[12,14],[86,12],[14,40]])}}}}};
function franjaN(g,x,y,w,h,paso=3){R(g,x,y,w,h,'#1a1a1a');g.save();g.beginPath();g.rect(x,y,w,h);g.clip();for(let i=-h;i<w;i+=paso*2)PL(g,[[x+i,y+h],[x+i+h,y],[x+i+h+paso,y],[x+i+paso,y+h]],'#e8c040');g.restore()}
const s3={
n:'Frontera de la Armada',d:'Patrullas, minas y el Acorazado del Almirante.',
cielo:['#0f131b','#040507','rgba(150,170,200,.11)'],
planeta:{n:'Mundo selvático vigilado',f:g=>{C(g,24,25,17,SEL[1]);g.save();g.beginPath();g.arc(24,25,17,0,7);g.clip();C(g,21,22,16,SEL[2]);
[[14,16,7,5],[28,26,8,6],[18,32,5,3.6],[32,12,4,3]].forEach(([x,y,rx,ry])=>{E(g,x,y,rx,ry,SEL[3]);E(g,x-rx*.25,y-ry*.3,rx*.5,ry*.45,SEL[4])});
[[18,13,10,1.6],[26,22,12,1.4],[20,36,9,1.4]].forEach(([x,y,rx,ry])=>E(g,x,y,rx,ry,'#e0eee6'));
C(g,34,34,14,'rgba(4,12,6,.5)');g.restore();
R(g,36,4,10,4,AR2);R(g,36,4,10,1.4,AR4);R(g,33,4.6,3,2.6,'#3a6a9a');R(g,46,4.6,3,2.6,'#3a6a9a');R(g,38,7.4,6,1.2,ARY);C(g,41,3,1.4,'#ff4d4d');
mina(g,6,8,2.2);mina(g,43,40,2.2)}},
propios:[],
jefe:{n:'El Acorazado del Almirante',ops:{
a:{n:'A · El Acorazado',d:'La nave insignia de Hask tal cual: un casco gris enorme con franjas de oro, cuatro torretas dobles, la torre de mando escalonada y el cañón espinal brillando en la proa.',f:g=>{
acorazado(g,46,50,1);mina(g,10,16,3);mina(g,86,84,3);mina(g,14,86,2.4)}},
b:{n:'B · La fortaleza de la Frontera',d:'Una estación de la Armada en forma de cruz, con el escudo de oro del Almirante. Amarrado en su muelle, el Acorazado; alrededor, corbetas de guardia.',f:g=>{
R(g,8,40,80,10,AR3);R(g,8,40,80,4,AR1);R(g,43,8,10,74,AR3);R(g,43,8,4,74,AR1);
[[10,36],[78,36]].forEach(([x,y])=>{R(g,x,y,10,18,AR2);R(g,x,y,10,2,AR4);R(g,x+3,y+6,4,2,ARE)});
C(g,48,45,17,AR3);C(g,47,44,15,AR2);C(g,46,43,11,AR1);
PL(g,[[38,40],[48,50],[58,40],[58,45],[48,55],[38,45]],ARY);PL(g,[[48,32],[50,37],[55,37],[51,40],[52,45],[48,42],[44,45],[45,40],[41,37],[46,37]],AU);
[[12,44],[20,44],[28,44],[66,44],[74,44],[82,44],[47,14],[47,22],[47,70],[47,78]].forEach(([x,y],i)=>R(g,x,y,2,2,i%3?ARE:'#ff4d4d'));
L(g,48,8,48,2,AR4,1.4);C(g,48,2,1.8,'#ff4d4d');
acorazado(g,58,82,.42);L(g,52,62,54,74,AR4,1.4);L(g,68,62,68,74,AR4,1.4);
corbeta(g,18,20,.9,.2);corbeta(g,80,20,.9,-.2)}},
c:{n:'C · La puerta de la Frontera',d:'Dos torres de balizas cierran el paso con una cortina roja de energía y minas delante. Detrás de la cortina asoma la proa del Acorazado con sus focos.',f:g=>{
g.save();g.globalAlpha=.85;acorazado(g,78,48,.9);g.restore();
PL(g,[[38,48],[18,38],[18,58]],'#8a8460');PL(g,[[38,48],[22,43],[22,53]],'#fff3a0');
for(let y=16;y<86;y+=12){L(g,16,y,76,y+3,'#ff3a2a',1.2)}
[[12,8],[80,10]].forEach(([x,y],i)=>{R(g,x-4,y,8,82,AR3);R(g,x-4,y,3,82,AR1);for(let k=0;k<5;k++)R(g,x-5,y+10+k*16,10,2.4,ARY);C(g,x,y-1,4,'#ff3a2a');C(g,x-1,y-2,1.6,'#ffd0c0')});
[[30,26],[34,66],[56,86]].forEach(([x,y])=>mina(g,x,y,4.6))}}}},
elite:{n:'Corbeta Centinela',ops:{
a:{n:'A · La Corbeta Centinela',d:'La corbeta tal cual: un casco gris en herradura alrededor de un ojo láser cian, que barre el espacio con su rayo. Dos kamikazes la escoltan.',f:g=>{
L(g,36,64,2,92,'rgba(92,225,255,.5)',5);L(g,36,64,2,92,CIA,2);L(g,36,64,2,92,'#ffffff',.8);
centinela(g,52,44,1.15,.6);
[[14,22],[84,80]].forEach(([x,y])=>{C(g,x,y,4.4,'#6a3a34');C(g,x-.8,y-.8,3,'#8a5a50');C(g,x,y,1.6,'#ffcf5a');PL(g,[[x-2,y-4],[x,y-8],[x+2,y-4]],'#d0a82a')})}},
b:{n:'B · El campo de minas',d:'Minas en hilera unidas por cables láser rojos. En medio, quieta como una araña en su tela, la Centinela con el ojo encendido.',f:g=>{
const M=[[12,14],[48,8],[84,14],[8,48],[88,50],[14,84],[48,90],[84,84]];
M.forEach(([x,y],i)=>{const[x2,y2]=M[(i+1)%M.length];L(g,x,y,x2,y2,'rgba(255,58,42,.7)',1.2)});[[12,14,84,84],[84,14,14,84],[48,8,48,90],[8,48,88,50]].forEach(([a,b,c,d])=>L(g,a,b,c,d,'rgba(255,58,42,.45)',1));
M.forEach(([x,y])=>mina(g,x,y,4.2));
centinela(g,48,46,.85,0);C(g,48,62,9,'rgba(92,225,255,.18)')}},
c:{n:'C · El ojo en la nebulosa',d:'Una nube de la nebulosa y, dentro, el ojo cian de la Centinela mirando. De la nube salen sus cazas.',f:g=>{
centinela(g,48,47,1,0);
nube(g,[[18,34,13],[36,24,15],[58,22,15],[78,32,13],[28,46,11],[48,42,13],[68,46,11]],'#3e3868','#241f40','#4e4884');
L(g,44,70,6,92,'#0a1420',3.4);L(g,44,70,6,92,CIA,1.8);L(g,44,70,6,92,'#ffffff',.6);
corbeta(g,14,20,.7,-.5);corbeta(g,84,24,.7,.4);corbeta(g,86,82,.6,.8)}}}}};
const adaptados={
patrulla:{n:'Puesto de control',d:'Un aro de control de la Armada con sus luces y una corbeta que escanea a quien pasa. Las patrullas solo salen desde el sector 2, así que vale para los dos.',f:g=>{
g.strokeStyle=AR3;g.lineWidth=5;g.beginPath();g.ellipse(30,22,9,15,0,0,7);g.stroke();g.strokeStyle=AR1;g.lineWidth=2.4;g.beginPath();g.ellipse(30,22,9,15,0,0,7);g.stroke();
g.strokeStyle=AR4;g.lineWidth=1.4;g.beginPath();g.ellipse(30,22,9,15,0,3.4,4.6);g.stroke();R(g,26,5,8,3,ARY);R(g,26,36,8,3,ARY);
C(g,30,7,1.8,'#ff4d4d');C(g,30,37.4,1.8,'#6aff9a');C(g,21,22,1.4,ARE);C(g,39,22,1.4,ARE);
g.globalAlpha=.4;PL(g,[[16,34],[30,10],[30,34]],ARE);g.globalAlpha=1;
corbeta(g,13,36,.95,-.3);balizaA(g,44,30,.8)}},
pecio:{n:'Corbeta escarchada',d:'Los restos de una corbeta de la Armada partida en dos y cubierta de escarcha, con carámbanos. Pega sobre todo en el Velo; en la Frontera valdría igual el de Kessa.',f:g=>{
g.save();g.translate(30,18);g.rotate(.25);PL(g,[[-8,-7],[8,-7],[16,0],[8,7],[-8,7],[-5,2],[-9,-1]],AR2);PL(g,[[-8,-7],[8,-7],[15,-1],[-8,-1]],AR1);R(g,-6,-1.4,14,1.6,ARY);R(g,-2,-10,6,3.6,AR3);
E(g,2,-7,8,2,HI0);E(g,10,-4,4,1.4,'#c8e4f4');g.restore();
g.save();g.translate(14,34);g.rotate(-.35);PL(g,[[-10,-6],[6,-6],[9,-2],[5,1],[8,5],[-10,6]],AR3);PL(g,[[-10,-6],[6,-6],[8,-3],[-10,-3]],AR1);R(g,-13,-4,3,2.4,'#3a4a5a');R(g,-13,1,3,2.4,'#3a4a5a');
E(g,-2,-6,8,1.8,HI0);g.restore();
[[24,26,4],[28,27,6],[33,27,3]].forEach(([x,y,h])=>PL(g,[[x-1.2,y],[x,y+h],[x+1.2,y]],HI1));
aguja(g,22,30,2,7,ICE);aguja(g,19,24,1.6,5,ICE);
[[40,8],[8,10],[42,40]].forEach(([x,y])=>R(g,x,y,2,2,HI0));L(g,36,40,42,44,AR2,1.4)}},
tormenta:{n:'Niebla iónica',d:'En el Velo la tormenta es un banco de niebla azul con rayos cian dentro. En la Frontera encaja peor: ahí se podría dejar la tormenta de Kessa.',f:g=>{
nube(g,[[14,22,9],[26,16,11],[37,23,9],[24,28,10]],'#5a7a92','#34506a','#a8c4d4');E(g,24,33,18,4,'#2a4258');
PL(g,[[25,22],[19,33],[24,32],[20,44],[31,29],[26,30],[29,22]],CIA);PL(g,[[25,24],[21,32],[25,31],[23,38],[28,30]],'#ffffff');
PL(g,[[38,28],[36,34],[39,33],[37,39],[42,31],[40,31],[41,28]],'#8ae8ff');[[8,32],[42,12],[6,12],[44,40]].forEach(([x,y])=>R(g,x,y,1.6,1.6,'#c8f4ff'))}},
faro:{n:'Baliza de la Armada',d:'Una baliza de navegación de la Armada, abandonada sobre una roca, que todavía emite. Vale para los dos sectores: en el Velo guiaba entre la niebla; en la Frontera marca la raya.',f:g=>{
roca2(g,24,41,12,['#4a5260','#6a7484','#2e3440','#8a94a4'],2);
PL(g,[[19,38],[29,38],[27,12],[21,12]],AR2);PL(g,[[19,38],[23,38],[23,12],[21,12]],AR1);[16,24,32].forEach(y=>R(g,20.5-(y-12)*.04,y,8+(y-12)*.08,2,ARY));
R(g,18,9,12,4,AR3);R(g,18,9,12,1.4,AR4);R(g,21,3,6,6,AR3);C(g,24,5.6,3,'#ff3a2a');C(g,23,4.6,1.2,'#ffd0c0');
[6,10,14].forEach((r,i)=>A(g,24,6,r,-.7,.5,`rgba(255,90,70,${.75-i*.2})`,1.4));L(g,24,3,24,0,AR4,1)}}};
const lejanos={
cortinas:{n:'Las cortinas iónicas',d:'Para el Velo: cortinas de luz como auroras, en cian, azul y violeta, colgando a lo lejos sobre la niebla.',f:g=>{let s=53;const r=()=>{s=(s*9301+49297)%233280;return s/233280};
g.save();const cols=['120,230,210','130,180,255','180,140,255'];
for(let b=0;b<3;b++){const x0=200+b*80;for(let i=0;i<150;i++){const t=i/150,x=x0+t*150+Math.sin(t*6+b)*16,y=18+b*10+Math.sin(t*9+b*2)*10,h=60+Math.sin(t*5+b*1.3)*24+r()*8;
const gr=g.createLinearGradient(0,y,0,y+h);gr.addColorStop(0,`rgba(${cols[b]},0)`);gr.addColorStop(.75,`rgba(${cols[b]},${.09+.05*Math.sin(t*20)})`);gr.addColorStop(1,`rgba(${cols[b]},.2)`);g.fillStyle=gr;g.fillRect(x,y,1.2,h)}}
for(let i=0;i<12;i++){const x=180+r()*330,y=110+r()*40,rad=40+r()*50,h=g.createRadialGradient(x,y,0,x,y,rad);h.addColorStop(0,'rgba(140,180,210,.07)');h.addColorStop(1,'rgba(140,180,210,0)');g.fillStyle=h;g.fillRect(x-rad,y-rad,rad*2,rad*2)}
g.restore()}},
balizas:{n:'La muralla de balizas',d:'Para la Frontera: una hilera de balizas rojas de la Armada que cruza el cielo de punta a punta, unida por un hilo de luz. Muy al fondo, una estación con luces de oro.',f:g=>{
g.save();const P=(t,dy=0)=>[t*512,138-t*58+Math.sin(t*3.14)*20+dy];
for(let fila=1;fila>=0;fila--){const a=fila?.5:1,dy=fila?-26:0;
g.strokeStyle=`rgba(255,70,60,${.1*a})`;g.lineWidth=fila?.6:1;g.beginPath();for(let i=0;i<=60;i++){const[x,y]=P(i/60,dy);i?g.lineTo(x,y):g.moveTo(x,y)}g.stroke();
const n=fila?30:22;for(let i=0;i<=n;i++){const t=i/n,[x,y]=P(t,dy),k=(1.5-t*.8)*(fila?.6:1);
const h=g.createRadialGradient(x,y,0,x,y,7*k);h.addColorStop(0,`rgba(255,80,60,${.28*a})`);h.addColorStop(1,'rgba(255,80,60,0)');g.fillStyle=h;g.fillRect(x-7*k,y-7*k,14*k,14*k);
g.fillStyle=`rgba(150,160,175,${.35*a})`;g.fillRect(x-.5*k,y,1*k,4*k);g.fillStyle=`rgba(255,110,90,${.7*a})`;g.fillRect(x-.8*k,y-.8*k,1.6*k,1.6*k)}}
const sx=420,sy=46;g.globalAlpha=.4;g.fillStyle='#6a7686';g.fillRect(sx-22,sy-2,44,4);g.fillRect(sx-2,sy-14,4,28);g.beginPath();g.arc(sx,sy,6,0,7);g.fill();
g.fillStyle='#d0a82a';[[-18,0],[-10,0],[10,0],[18,0],[0,-10],[0,10]].forEach(([dx,dy])=>g.fillRect(sx+dx-.6,sy+dy-.6,1.2,1.2));g.restore()}}};
CAMPANAS.push({id:'ojorojo',n:'La Carta del Vacío',col:'#ff6a5a',desde:2,sectores:[s2,s3],propios:{},adaptados,lejanos});
})();

(()=>{
const LB1='#a85a32',LB2='#7a3e22',LB3='#4e2414',LCUE='#5a3a24',LCAB='#8a7a5a',MAD='#6b4a30',HIE='#4a4e56',HIE2='#2a2c32',ACE='#c8ccd4',LLAM='#ffcf5a',OJO='#7fe3ff',
H1='#ece6da',H2='#d8d0ba',H3='#b5ad95',H4='#968c76',H5='#6a6250',VIO='#c79bff',VIO2='#6a5a7a',VIO3='#4a3a5a',ROJ='#a83a2a',ORO='#c8a040',ORO2='#ffd34d';
const Q=(g,x1,y1,cx,cy,x2,y2,col,w=1.4)=>{g.strokeStyle=col;g.lineWidth=w;g.lineCap='round';g.beginPath();g.moveTo(x1,y1);g.quadraticCurveTo(cx,cy,x2,y2);g.stroke()};
const BZ=(g,p,col,w)=>{g.strokeStyle=col;g.lineWidth=w;g.lineCap='round';g.beginPath();g.moveTo(p[0],p[1]);g.bezierCurveTo(p[2],p[3],p[4],p[5],p[6],p[7]);g.stroke()};
const T=(g,x,y,s,f,fn)=>{g.save();g.translate(x,y);g.scale(s*(f||1),s);fn();g.restore()};
const hueso=(g,x1,y1,cx,cy,x2,y2,w)=>{Q(g,x1,y1,cx,cy,x2,y2,H5,w+1.6);Q(g,x1,y1,cx,cy,x2,y2,H3,w);Q(g,x1-w*.18,y1-w*.18,cx-w*.25,cy-w*.25,x2-w*.18,y2-w*.18,H2,w*.42)};
const rayos=(g,x,y,r1,r2,n,col,w=1)=>{for(let i=0;i<n;i++){const a=i/n*6.283+.3;L(g,x+Math.cos(a)*r1,y+Math.sin(a)*r1,x+Math.cos(a)*r2,y+Math.sin(a)*r2,col,w)}};
function lev(g,x,y,s,f=1,o={}){const c=o.c||[H4,H3,H2,'#7a7260'],ojo=o.ojo||OJO;T(g,x,y,s,f,()=>{
PL(g,[[-16,-1.4],[-27,-8.6],[-24.6,-.6],[-28,7.4],[-16,2.8]],c[0]);PL(g,[[-25.6,-7.4],[-21,-3.6],[-24,-1.2]],c[1]);
E(g,-2,0,16,6.6,c[0]);E(g,-3,-2,14,4,c[1]);E(g,9,.4,8.4,6,c[0]);E(g,8.4,-1.2,7.2,4.2,c[1]);
E(g,0,4,13,2.2,c[3]);E(g,10,3.6,6,1.8,c[3]);
for(let i=0;i<6;i++){const xx=-12+i*4.4;PL(g,[[xx-1.8,-5.4],[xx+.4,-8.8-(i%2)*1.2],[xx+2,-5.4]],c[2])}
PL(g,[[0,4],[-6.6,10.8],[-1,10],[4,5]],c[0]);
L(g,12.4,3,17.4,1.2,c[3],.9);if(!o.sinMarcas)[-10,-5.4,-.8].forEach(xx=>E(g,xx,.8,1.2,.8,o.marca||'#5ac8e8'));
if(o.ojos!==0){C(g,13.6,-1,1.7,'#14202a');C(g,13.8,-1.2,1.1,ojo)}})}
function ball(g,x,y,s,f=1,o={}){const c=o.c||[LB2,LB1];T(g,x,y,s,f,()=>{
R(g,-21.6,-1.4,3,4.4,'#ffb547');R(g,-23,-.4,2,2.4,'#fff0c0');
PL(g,[[-19,-3],[13,-3],[19,0],[14,5],[-15,5.6],[-19.4,2]],c[0]);PL(g,[[-19,-3],[13,-3],[16.6,-1.2],[-19,-1.2]],c[1]);L(g,-17,2.6,15,2.6,LB3,.8);
[-12,-7,-2,3,8].forEach(xx=>R(g,xx,.1,1.8,1.5,o.luz?LLAM:'#24140c'));
R(g,-15,-9.4,10,6.4,'#5a4c3e');R(g,-15,-9.4,10,1.6,'#7a6a58');R(g,-13.6,-7.2,7.4,2,'#3a3e46');[-13,-10.8,-8.6].forEach(xx=>R(g,xx,-7,1.2,1.4,LLAM));
L(g,0,-3,5,-14,HIE,1.5);L(g,5,-14,10.6,-7.6,'#8a8f98',.7);R(g,9.6,-7.6,2,1.6,ACE);
C(g,-1,-4.8,2.7,LCAB);C(g,-1,-4.8,1.2,HIE2);
if(o.canon!==0){R(g,10,-6.8,5,3.8,HIE);R(g,10,-6.8,5,1,'#6a7078');L(g,12.6,-5,21,-6.6,ACE,1.4);PL(g,[[20,-8.6],[24.6,-6.8],[20,-5]],ACE)}
if(o.flag){L(g,-10,-9.4,-10,-18.6,'#9a9488',1.1);PL(g,[[-10,-18.6],[-2.4,-17],[-4,-15.4],[-10,-14]],ROJ);C(g,-6.6,-16.4,.9,H2)}})}
function craneo(g,x,y,s,f=1,o={}){T(g,x,y,s,f,()=>{
if(o.boca)PL(g,[[-6,1],[16,0],[22,6],[2,8]],o.boca);
PL(g,[[-18,-5],[-8,-11.4],[8,-10.6],[19,-5],[23,.4],[10,1.6],[-4,2.6],[-16,4]],H4);PL(g,[[-17,-5],[-8,-10.4],[8,-9.6],[17,-5.4],[-15,-3]],H3);
PL(g,[[-14,4.6],[-2,4],[22,8.4],[20,12],[-4,11],[-15,8.6]],H4);PL(g,[[-13,5.4],[-2,5],[20,9],[-4,7.6]],H3);
for(let i=0;i<6;i++){const xx=-1+i*3.8;PL(g,[[xx,1.8-i*.2],[xx+1,5-i*.1],[xx+2,1.6-i*.2]],H1);PL(g,[[xx+1,7.6+i*.4],[xx+2,4.8+i*.4],[xx+3,7.8+i*.4]],H2)}
E(g,-7,-4.4,4.4,3.2,'#2a2620');if(o.ojo){C(g,-7,-4.4,1.8,o.ojo);C(g,-7.6,-5,.7,'#ffffff')}
L(g,-14,-6,-8,-9.4,H2,.8);L(g,4,-7,14,-6,'#7a7260',.7);L(g,-16,0,-10,1.6,'#7a7260',.7)})}
const IC=['#7aa0bc','#b8d8ea','#4a6a88','#e0f4ff'];
const planeta1=g=>{
C(g,22,26,16,'#24425a');g.save();g.beginPath();g.arc(22,26,16,0,7);g.clip();C(g,18,22,15,'#4a7a98');C(g,16,20,12,'#8ac0d8');E(g,18,12,15,4.6,'#e8f6ff');E(g,15,11,8,2.4,'#ffffff');
E(g,22,30,17,1.8,'#6a9ab8');E(g,24,36,17,1.4,'#5a8aa8');L(g,8,22,13,25,'#3a6a88',.9);L(g,13,25,12,30,'#3a6a88',.9);L(g,20,22,27,24,'#3a6a88',.9);L(g,27,24,30,30,'#3a6a88',.9);
C(g,32,35,13,'rgba(8,16,30,.5)');g.restore();
hueso(g,30,15,44,12,43,32,3);[[38,9],[44,36]].forEach(([x,y],i)=>roca2(g,x,y,2.6,IC,i+2));C(g,6,6,2.4,'#9ab8d0');C(g,5.4,5.4,1,'#e0f4ff')};
const planeta2=g=>{
C(g,24,25,17,'#24142e');g.save();g.beginPath();g.arc(24,25,17,0,7);g.clip();C(g,20,21,16,'#4a3a68');C(g,18,19,13,'#6a4a88');
[[12,16,4,'#8a6aa8'],[22,12,3.6,'#b89ad8'],[28,20,4.4,'#8a6aa8'],[16,28,4,'#5a3a78'],[30,30,3.4,'#7a5a98'],[20,22,3,'#9a7ac0'],[9,24,2.6,'#b89ad8']].forEach(([x,y,r,c])=>{C(g,x,y,r,c);C(g,x-r*.3,y-r*.35,r*.45,'#d8c0f0')});
E(g,24,32,5,2.2,'#2a6a7a');E(g,24,31.6,3.4,1.2,OJO);Q(g,10,32,16,30,20,33,'#3a2a5a',1);
C(g,34,35,14,'rgba(16,6,24,.5)');g.restore();C(g,24,8,1.2,ORO2);C(g,42,9,3.6,'#7a6a8a');C(g,41,8,1.8,'#a89ac0');[[5,40],[43,40]].forEach(([x,y],i)=>roca2(g,x,y,2.4,['#4a3a5a','#6a5a7a','#2a2232','#8a7aa0'],i))};
const planeta3=g=>{
g.strokeStyle='#4a6a88';g.lineWidth=2;g.beginPath();g.ellipse(24,26,23,6,-.25,3.3,6.1);g.stroke();
C(g,24,25,16,'#1a3048');g.save();g.beginPath();g.arc(24,25,16,0,7);g.clip();C(g,20,21,15,'#3a5a78');C(g,18,19,12,'#5a7a98');
[[10,14,18,18],[18,18,16,26],[18,18,28,16],[16,26,26,30],[26,30,34,24],[8,30,16,26]].forEach(([a,b,c,d])=>L(g,a,b,c,d,'#8aaac8',.8));
lev(g,25,25,.42,1,{c:['#22384e','#28405a','#22384e','#1a2c40'],sinMarcas:1});C(g,30.8,24.6,.9,OJO);
C(g,33,34,13,'rgba(4,10,20,.5)');g.restore();
g.strokeStyle='#8aaac8';g.lineWidth=2;g.beginPath();g.ellipse(24,26,23,6,-.25,-.2,3.3);g.stroke();g.strokeStyle='#c8e0f0';g.lineWidth=.7;g.beginPath();g.ellipse(24,25.6,22,5.6,-.25,.2,2.4);g.stroke()};
const planeta4=g=>{
C(g,22,26,16,'#4a4438');g.save();g.beginPath();g.arc(22,26,16,0,7);g.clip();C(g,18,22,15,H4);C(g,16,20,12,H3);E(g,14,14,6,3.4,H2);
E(g,15,25,4,3.4,'#3a3428');E(g,26,23,3.6,3,'#3a3428');C(g,15,25,1.2,OJO);C(g,26,23,1,OJO);L(g,8,32,20,34,'#5e5848',1);L(g,20,34,28,31,'#5e5848',1);L(g,28,14,32,20,'#5e5848',.8);
C(g,32,35,13,'rgba(10,8,4,.5)');g.restore();
E(g,41,12,4.6,3,H4);E(g,40.4,11.2,3.4,2,H2);PL(g,[[39,9],[40.6,3],[42.4,9]],H3);PL(g,[[37,12],[32.6,10],[37,10.6]],H3);PL(g,[[45,12],[47,10],[45,10.4]],H3);C(g,41,12,1,'#5e5848');
C(g,40,40,2.6,H4);C(g,39.4,39.4,1.2,H2);C(g,5,41,1.8,H4)};
const ambar1a=g=>{
ball(g,68,17,.9,1,{luz:1});ball(g,30,82,.95,1,{luz:1});
ball(g,46,52,1.65,1,{flag:1,luz:1});
rayos(g,55,28,3.6,6.6,8,'#ffcf5a',1);C(g,55,28,3,'#7a4a1a');C(g,55,28,2.2,'#ffb547');C(g,54.4,27.4,1,'#fff4d0')};
const ambar1b=g=>{
Q(g,6,22,48,6,90,24,H5,6);Q(g,6,22,48,6,90,24,H3,4);Q(g,6,20.6,48,4.6,90,22.6,H2,1.6);
[10,22,34,46,58,70,82].forEach(x=>{const y0=14+Math.abs(x-48)*.2;C(g,x,y0+1,2.6,H4);C(g,x-.6,y0+.4,1.4,H2)});
[[14,8],[28,4],[42,2],[56,2],[70,4],[84,8]].forEach(([x,dx])=>{const y0=15+Math.abs(x-48)*.2;hueso(g,x,y0+3,x+dx+8,52,x+dx-2,84-Math.abs(x-48)*.25,3.4)});
R(g,8,48,80,3.4,MAD);R(g,8,48,80,1,'#8a6a4a');[16,32,48,64,80].forEach(x=>R(g,x,51,1.6,6,LCUE));
R(g,20,40,10,8,LCUE);R(g,20,40,10,1.6,'#7a5a3a');R(g,23,43,3,3,LLAM);R(g,60,38,14,10,LB2);R(g,60,38,14,2,LB1);[62,66,70].forEach(x=>R(g,x,42,2,2.4,LLAM));
[[12,46],[44,46],[86,46]].forEach(([x,y])=>{L(g,x,y,x,y-6,'#3a3e46',.8);C(g,x,y-7,1.8,'#ffb547');C(g,x-.4,y-7.4,.8,'#fff4d0')});
L(g,40,51,40,62,'#8a8f98',.7);ball(g,50,70,1.05,1,{luz:1})};
const ambar1c=g=>{
for(let i=0;i<5;i++){const y=74+i*4;g.strokeStyle=i%2?'#5a5e66':'#7a7e88';g.lineWidth=1.3;g.beginPath();g.ellipse(48+Math.sin(i)*1.2,y,1.6,2.2,0,0,7);g.stroke()}
E(g,48,68,22,8,LB3);E(g,48,66,22,6.6,LB2);E(g,44,64.6,15,3,LB1);R(g,26,66,44,2,ROJ);[30,38,58,66].forEach(x=>C(g,x,69,1,'#24140c'));
[[24,70,12,88],[72,70,84,88],[34,73,30,92],[62,73,66,92]].forEach(([a,b,c,d])=>{L(g,a,b,c,d,MAD,1.2);PL(g,[[c-2,d-2],[c+(c<48?-1:1)*1.2,d+2.6],[c+2,d-2]],ACE)});
PL(g,[[38,64],[42,34],[54,34],[58,64]],'#3e3436');PL(g,[[38,64],[42,34],[46,34],[44,64]],'#5e5456');L(g,41,60,55,40,'#2a2428',1);L(g,55,60,41,40,'#2a2428',1);R(g,38,46,20,1.4,'#2a2428');
rayos(g,48,24,11,17,12,'#ffcf5a',1.2);
R(g,39,15,18,18,'#3e3436');C(g,48,24,8,'#7a4a1a');C(g,48,24,6.6,'#ffb547');C(g,47,23,4.2,'#ffe08a');C(g,46,22,1.8,'#fff8e0');[42,48,54].forEach(x=>R(g,x-.7,16,1.4,16,'#2a2428'));
PL(g,[[36,15],[48,6],[60,15]],LB2);PL(g,[[36,15],[48,6],[48,15]],LB1);L(g,48,6,48,1.6,'#9a9488',1);C(g,48,2.4,1.4,H2)};
const tobias1a=g=>{
L(g,12,54,12,34,'#9a9488',1.8);C(g,12,33,2.6,'#ffb547');C(g,11.4,32.4,1.1,'#fff4d0');rayos(g,12,33,3.6,6,6,'#ffcf5a',.9);
ball(g,40,60,1.75,1,{c:[LCUE,'#7a5434'],canon:0});
[[14,58,8,5,'#8a6a4a'],[36,62,7,4,'#9a7a54'],[56,57,6,5,'#a8885c']].forEach(([x,y,w,h,c])=>{R(g,x,y,w,h,c);R(g,x,y,w,1,'#c8a878');[0,w-1.2].forEach(d=>{R(g,x+d+.2,y+1.4,1,1,'#2a1a10');R(g,x+d+.2,y+h-1.4,1,1,'#2a1a10')})});
L(g,10,67,64,67,'#3a2a1a',1);for(let i=0;i<10;i++)PL(g,[[11+i*5.2,67],[13.2+i*5.2,73],[15.4+i*5.2,67]],H1);
L(g,30,48,84,34,'#2a1810',5);L(g,30,48,84,34,MAD,3);L(g,30,47,84,33,'#8a6a48',1);PL(g,[[82,29],[95,34],[84,39.4]],H2);PL(g,[[82,29],[95,34],[84,34]],H1);PL(g,[[83,30],[78,24],[82,31.4]],H3);PL(g,[[83.6,38.4],[79,44],[83,37]],H3);
R(g,26,44,8,7,HIE);R(g,26,44,8,1.4,'#6a7078');C(g,30,47.5,2,LCAB);
Q(g,86,38,92,54,80,66,H2,1.2)};
const tobias1b=g=>{
hueso(g,14,90,6,30,62,22,9);C(g,14,88,4.6,H4);C(g,13,87,2.4,H2);
R(g,44,10,28,14,LCUE);R(g,44,10,28,2,'#7a5a3a');[48,54,60,66].forEach(x=>R(g,x,12,.8,12,'#3a2418'));R(g,52,15,6,5,'#24140c');R(g,53,16,4,3,LLAM);
PL(g,[[40,11],[58,2],[76,11]],LB2);PL(g,[[40,11],[58,2],[58,11]],LB1);
[[76,4],[80,6],[84,8]].forEach(([x,y])=>{L(g,x,y+22,x,y,MAD,1.2);PL(g,[[x-1.6,y+1],[x,y-4],[x+1.6,y+1]],H2)});R(g,74,20,12,2,'#3a2418');
L(g,36,26,36,60,'#8a7a5a',1.3);L(g,41,26,41,60,'#8a7a5a',1.3);for(let y=30;y<60;y+=5)L(g,36,y,41,y,'#8a7a5a',1.2);
ball(g,56,72,.85,1,{c:[LCUE,'#7a5434'],canon:0});L(g,38,60,46,68,'#c8b898',1.1);
L(g,28,20,28,27,'#3a3e46',1.2);C(g,28,29,2.4,'#ffb547');C(g,27.4,28.4,1,'#fff4d0');rayos(g,28,29,3.4,5.8,6,'#ffcf5a',.9)};
const tobias1c=g=>{
const U=[16,12,8,94,88,94,80,12];
for(let i=0;i<13;i++){const t=.1+i*.067,mt=1-t,x=mt*mt*mt*U[0]+3*mt*mt*t*U[2]+3*mt*t*t*U[4]+t*t*t*U[6],y=mt*mt*mt*U[1]+3*mt*mt*t*U[3]+3*mt*t*t*U[5]+t*t*t*U[7],nx=48-x,ny=-Math.max(0,y-58)*1.4,k=Math.hypot(nx,ny);
const ux=nx/k,uy=ny/k;PL(g,[[x-uy*3,y+ux*3],[x+ux*13,y+uy*13],[x+uy*3,y-ux*3]],H1);PL(g,[[x-uy*3,y+ux*3],[x+ux*13,y+uy*13],[x+ux*4,y+uy*4]],H2)}
BZ(g,U,H5,15);BZ(g,U,H4,12);BZ(g,U,H3,9);BZ(g,[14,11,6,90,86,90,78,11],H2,2.6);
[[16,10],[80,10]].forEach(([x,y])=>{C(g,x,y,6.4,H4);C(g,x-1,y-1,4.6,H3);C(g,x-2,y-2,2,H2)});
[[10,30,24,40,LB1],[86,36,70,44,ROJ],[18,62,32,58,LB1],[80,66,66,60,LB1],[40,86,46,72,ROJ],[60,88,56,74,LB1],[6,48,22,50,ROJ]].forEach(([a,b,c,d,cin])=>{L(g,a,b,c,d,MAD,1.6);
const ang=Math.atan2(d-b,c-a);PL(g,[[c+Math.cos(ang)*4,d+Math.sin(ang)*4],[c+Math.cos(ang+2)*2,d+Math.sin(ang+2)*2],[c+Math.cos(ang-2)*2,d+Math.sin(ang-2)*2]],ACE);L(g,a+Math.cos(ang)*2,b+Math.sin(ang)*2,a+Math.cos(ang)*2-2,b+Math.sin(ang)*2+3,cin,1.2)});
L(g,48,92,48,40,'#3a2418',3);L(g,48,92,48,40,MAD,1.8);PL(g,[[44,42],[48,28],[52,42]],H1);PL(g,[[44,42],[48,28],[48,42]],H2);PL(g,[[44.6,41],[41,46],[45.6,43]],H3);PL(g,[[51.4,41],[55,46],[50.4,43]],H3)};
const contra2a=g=>{
lev(g,55,66,1.72,1,{ojo:'#3a5a6a'});
R(g,32,46,32,5,H3);R(g,32,46,32,1.4,H2);[35,43,51,59].forEach(x=>R(g,x,34,3,12,'#5a4a6a'));R(g,34,32,28,3,VIO3);PL(g,[[30,32],[48,20],[66,32]],VIO2);PL(g,[[30,32],[48,20],[48,32]],'#8a7a9a');
R(g,45,38,6,8,'#ffe3a0');R(g,46,39,4,6,'#fff6d8');[39,56].forEach(x=>R(g,x,37,2.4,4,VIO));C(g,48,17,1.6,VIO);
[[60,26],[38,30],[64,42]].forEach(([x,y])=>{PL(g,[[x-3,y+2],[x-1.4,y-4],[x,y-1],[x+1.4,y-6],[x+3,y+2]],'#ff7a2a');PL(g,[[x-1.4,y+2],[x,y-2],[x+1.4,y+2]],'#ffd34d')});
ball(g,16,16,.7,1);ball(g,82,12,.7,-1);
L(g,33,11,36,34,'#c8b898',1.2);L(g,65,8,60,30,'#c8b898',1.2);L(g,24,22,32,46,'#c8b898',1.2);
[[35,34],[60,30],[32,46]].forEach(([x,y])=>{L(g,x-2,y-1,x+2,y-1,ACE,1.2);L(g,x,y-1,x,y+1.4,ACE,1.2)})};
const contra2b=g=>{
R(g,4,36,4,8,'#ffb547');R(g,2.4,38,2,4,'#fff0c0');R(g,4,52,4,8,'#ffb547');R(g,2.4,54,2,4,'#fff0c0');
PL(g,[[8,30],[64,30],[72,40],[72,62],[62,70],[10,70],[6,60],[6,36]],LB2);PL(g,[[8,30],[64,30],[69,36],[8,36]],LB1);
[[14,40],[30,40],[46,40]].forEach(([x,y])=>{R(g,x,y,13,10,HIE);R(g,x,y,13,1.6,'#6a7078');[2,10].forEach(d=>{C(g,x+d,y+4,.8,'#8a8f98');C(g,x+d,y+8,.8,'#8a8f98')})});
L(g,8,58,70,58,LB3,1);[14,24,34,44,54].forEach(x=>R(g,x,61,3,3,LLAM));
R(g,16,18,22,12,'#5a4c3e');R(g,16,18,22,2,'#7a6a58');R(g,18,22,18,3,'#3a3e46');[19,23,27,31].forEach(x=>R(g,x,22.6,2,1.8,LLAM));
[[42,30,46,14],[50,30,54,14]].forEach(([a,b,c,d])=>{L(g,a,b,c,d,'#8a7a5a',1.3);L(g,a+4,b,c+4,d,'#8a7a5a',1.3);for(let k=0;k<4;k++)L(g,a+(c-a)*k/4,b+(d-b)*k/4,a+4+(c-a)*k/4,b+(d-b)*k/4,'#8a7a5a',1.2)});
PL(g,[[66,24],[84,30],[90,48],[84,68],[66,74],[74,50]],H4);PL(g,[[67,26],[82,31],[87,46],[76,48]],H3);PL(g,[[68,27],[80,31],[76,38]],H2);[[72,36,84,40],[74,50,88,50],[72,62,84,62]].forEach(([a,b,c,d])=>L(g,a,b,c,d,'#7a7260',.8));
L(g,60,30,76,10,HIE,2);L(g,76,10,84,14,HIE,1.4);for(let i=0;i<7;i++){g.strokeStyle=i%2?'#5a5e66':'#8a8f98';g.lineWidth=1;g.beginPath();g.ellipse(84.6,17+i*3.6,1.2,1.8,0,0,7);g.stroke()}
L(g,85,41,85,88,HIE,2.2);C(g,85,40,2.2,HIE);Q(g,76,80,78,90,85,90,HIE,2.2);Q(g,94,80,92,90,85,90,HIE,2.2);PL(g,[[73,78],[76,76],[77,82]],ACE);PL(g,[[95,78],[92,76],[91.4,82]],ACE);L(g,80,48,90,48,HIE,1.6)};
const contra2c=g=>{
E(g,48,74,44,15,H4);E(g,44,70,38,10,H3);E(g,40,66,24,4,H2);PL(g,[[6,72],[0,62],[2,74],[0,86],[8,78]],H4);E(g,88,76,6,8,H4);C(g,90,74,1.4,'#3a5a6a');
for(let i=0;i<8;i++){const x=14+i*9;PL(g,[[x-2,64+Math.abs(x-48)*.12],[x,58+Math.abs(x-48)*.12],[x+2,64+Math.abs(x-48)*.12]],H2)}
[[60,66,70,70],[60,66,64,74],[60,66,52,72],[60,66,68,62]].forEach(([a,b,c,d])=>L(g,a,b,c,d,'#5e5848',1));
[[14,64],[22,61],[30,59]].forEach(([x,y])=>{R(g,x,y-6,5,6,VIO3);PL(g,[[x-1,y-6],[x+2.5,y-10],[x+6,y-6]],VIO2);R(g,x+1.6,y-4.6,1.8,3,VIO)});
L(g,60,66,52,22,HIE2,7);L(g,60,66,52,22,HIE,5);L(g,58,62,50.6,24,'#6a7078',1.4);L(g,42,32,62,35,HIE2,5);L(g,42,32,62,35,HIE,3.4);
Q(g,44,58,56,78,72,64,HIE2,6);Q(g,44,58,56,78,72,64,HIE,4.4);PL(g,[[39,52],[44,64],[49,58]],ACE);PL(g,[[78,58],[72,70],[67,62]],ACE);
g.strokeStyle=HIE;g.lineWidth=3.4;g.beginPath();g.arc(51,17,5,0,7);g.stroke();
for(let i=0;i<8;i++){const x=55+i*4.6,y=14-i*1.4-Math.sin(i*.5)*1.2;g.strokeStyle=i%2?'#5a5e66':'#8a8f98';g.lineWidth=1.3;g.beginPath();g.ellipse(x,y,2.2,1.4,-.3,0,7);g.stroke()}};
const insig2a=g=>{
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
const insig2b=g=>{
hueso(g,12,92,4,40,22,6,5);hueso(g,84,92,92,40,74,6,5);Q(g,18,10,48,0,78,10,H5,6.4);Q(g,18,10,48,0,78,10,H3,4.6);Q(g,18,8.6,48,-1.4,78,8.6,H2,1.6);
R(g,34,8,28,10,'#1e1a24');R(g,34,8,28,1.4,ORO);[[41,13],[55,13]].forEach(([x,y])=>{C(g,x,y,3.4,'#2a2214');C(g,x,y,2.4,'#fff4c0');C(g,x,y,1.1,'#ffffff');rayos(g,x,y,4,6.4,8,'#ffe9a0',.9)});
ball(g,48,46,1.15,1,{luz:1});L(g,22,42,30,46,'#c8b898',.7);L(g,76,40,70,44,'#c8b898',.7);
R(g,18,72,60,4,MAD);R(g,18,72,60,1.2,'#8a6a4a');[22,74].forEach(x=>R(g,x,76,2,12,LCUE));
[[28,64,8,'#8a5a2a'],[38,66,6,'#a8743a'],[56,64,8,'#8a5a2a'],[66,66,6,'#a8743a']].forEach(([x,y,w,c])=>{R(g,x,y,w,72-y,c);L(g,x,y,x+w,72,'rgba(0,0,0,.35)',.7)});
E(g,48,70,6,2.4,H3);PL(g,[[42,70],[38,66],[44,68]],H2);PL(g,[[54,70],[58,66],[52,68]],H2);[[30,63],[59,63]].forEach(([x,y])=>{C(g,x+2,y,1.4,ORO2)})};
const insig2c=g=>{
const B=[[10,76],[28,62],[48,50],[68,40],[86,30]];
for(let i=0;i<B.length-1;i++)Q(g,B[i][0],B[i][1],(B[i][0]+B[i+1][0])/2,(B[i][1]+B[i+1][1])/2+6,B[i+1][0],B[i+1][1],'#8a7a5a',1.6);
B.forEach(([x,y],i)=>{const r=i===2?8:5;for(let k=0;k<8;k++){const a=k/8*6.283+.2;L(g,x+Math.cos(a)*r,y+Math.sin(a)*r,x+Math.cos(a)*(r+4),y+Math.sin(a)*(r+4),MAD,1);C(g,x+Math.cos(a)*(r+4.4),y+Math.sin(a)*(r+4.4),1,ACE)}
C(g,x,y,r,LB3);C(g,x-r*.15,y-r*.15,r*.85,LB2);C(g,x-r*.35,y-r*.35,r*.4,LB1);R(g,x-r,y-.6,r*2,1.2,'#3a1a10');C(g,x+r*.2,y+r*.3,r*.22,'#ff4d4d')});
L(g,48,42,48,14,'#9a9488',1.4);PL(g,[[48,14],[70,18],[64,22],[70,27],[48,26]],ROJ);PL(g,[[48,14],[70,18],[66,20],[48,19]],'#c84a3a');
PL(g,[[52,22],[56,18.6],[62,18.6],[66,22]],'#2a2420');R(g,55,17,6,2.4,'#2a2420');C(g,58.6,17.8,.9,H2)};
const fauces3a=g=>{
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
const fauces3b=g=>{
[[22,8,5],[28,4,4],[34,6,3],[60,6,4.6],[66,2,3.4]].forEach(([x,y,r])=>{C(g,x,y,r,'#4a4448');C(g,x-r*.3,y-r*.3,r*.55,'#6a6468')});
R(g,22,12,7,12,'#3a3438');R(g,22,12,7,2,ROJ);R(g,58,10,7,14,'#3a3438');R(g,58,10,7,2,ROJ);
R(g,2,26,4,10,'#ffb547');R(g,0.6,28,2,6,'#fff0c0');
PL(g,[[6,22],[80,22],[92,30],[88,42],[8,44]],'#5a5048');PL(g,[[6,22],[80,22],[86,26],[6,27]],'#7a7066');for(let i=0;i<9;i++)L(g,10+i*9,40,13+i*9,43,LB1,1.6);
[12,20,28,36,44,52,60,68,76].forEach(x=>R(g,x,31,3,3,LLAM));E(g,84,34,3,3,'#3a1a10');E(g,84,34,2,2,'#ff9a3c');
L(g,30,44,22,58,HIE,2.4);L(g,64,44,74,58,HIE,2.4);L(g,22,58,30,66,'#8a8f98',1);L(g,74,58,66,66,'#8a8f98',1);
lev(g,48,76,1.4,1,{ojos:0,sinMarcas:1});[[34,70,34,84],[46,68,46,86],[58,70,58,84]].forEach(([a,b,c,d])=>L(g,a,b,c,d,'#7a3a34',1.4));
PL(g,[[26,64],[34,62],[36,68],[28,70]],H3);PL(g,[[62,64],[70,64],[70,70],[63,70]],H3);R(g,28,62,4,1.4,'#7a3a34');R(g,64,62,4,1.4,'#7a3a34');C(g,67.4,74,1.4,'#3a3a40')};
const fauces3c=g=>{
C(g,48,48,42,HIE2);C(g,48,48,39,HIE);C(g,46,46,36,'#5a5e66');
for(let i=0;i<16;i++){const a=i/16*6.283;C(g,48+Math.cos(a)*38,48+Math.sin(a)*38,1.3,'#8a8f98')}
C(g,48,48,30,'#2a1410');C(g,48,48,27,'#7a2a10');C(g,48,50,22,'#c84a1a');C(g,48,52,16,'#ff7a2a');C(g,48,54,10,'#ffb547');C(g,48,56,5,'#fff0b0');
for(let i=0;i<14;i++){const a=i/14*6.283;PL(g,[[48+Math.cos(a-.16)*31,48+Math.sin(a-.16)*31],[48+Math.cos(a)*22,48+Math.sin(a)*22],[48+Math.cos(a+.16)*31,48+Math.sin(a+.16)*31]],i%2?ACE:H1)}
[-12,0,12].forEach(d=>{R(g,48+d-1.2,22,2.4,52,'#3a1a10');R(g,48+d-.4,22,.8,52,'#5a2a1a')});R(g,22,47,52,2.4,'#3a1a10');
[[30,30],[64,34],[40,66]].forEach(([x,y])=>{R(g,x,y,1.4,1.4,'#fff0b0')});A(g,48,48,40,3.6,4.8,'#8a8f98',1.4)};
const ambar3a=g=>{
lev(g,36,60,1.55,1);
[[44,56],[58,60],[30,54]].forEach(([x,y])=>{L(g,x,y,x+3,y-5,MAD,1.2);C(g,x+3,y-5,.9,ACE)});
ball(g,76,22,.78,-1,{luz:1});ball(g,78,84,.78,-1,{luz:1,flag:1});
Q(g,59,17.6,52,36,47,51,'#e8d8a8',1.3);Q(g,61,79.6,62,70,61,55,'#e8d8a8',1.3);Q(g,59,17.6,40,30,33,49,'#e8d8a8',1.3);
[[12,40],[20,80],[86,48]].forEach(([x,y])=>{R(g,x,y,1.4,1.4,'#9fe8ff')})};
const ambar3b=g=>{
PL(g,[[6,30],[66,24],[92,48],[66,72],[6,66]],LB3);PL(g,[[9,32],[65,27],[88,48],[65,69],[9,64]],'#8a6a4a');
for(let y=36;y<64;y+=5)L(g,10,y,80-Math.abs(y-48)*1.2,y,'#6b4a30',.8);
R(g,1,36,6,6,'#ffb547');R(g,1,54,6,6,'#ffb547');
PL(g,[[18,52],[38,46],[58,52],[52,57],[38,54],[24,57]],'#1e1a18');PL(g,[[26,50],[29,36],[38,32],[47,36],[50,50]],'#2a2420');PL(g,[[26,50],[29,36],[38,32],[38,50]],'#3e3632');R(g,27,45,22,3.4,ROJ);R(g,27,45,22,1,'#d85a4a');E(g,38,40,3,2,H1);C(g,35.4,40,1.4,H1);C(g,40.6,40,1.4,H1);
[[16,30],[16,62],[58,30],[58,62]].forEach(([x,y])=>{C(g,x,y,3,LCAB);C(g,x,y,1.2,HIE2)});
R(g,74,44,8,8,HIE);C(g,78,48,2.4,'#6a7078');L(g,78,48,94,48,ACE,1.8);PL(g,[[91,45],[95,48],[91,51]],ACE);
R(g,58,42,6,12,'#5a4c3e');R(g,59,44,4,8,'#3a3e46');[[12,46],[12,50]].forEach(([x,y])=>R(g,x,y,3,2,'#24140c'))};
const ambar3c=g=>{
[[4,80,40,62,92,70],[10,90,50,74,94,82],[2,68,30,56,60,58]].forEach(([a,b,c,d,e,f])=>Q(g,a,b,c,d,e,f,'#3a6a88',1));
[[14,78],[30,68],[52,72],[70,64],[84,78],[40,86]].forEach(([x,y])=>{C(g,x,y,1,OJO)});
PL(g,[[16,70],[26,52],[48,46],[70,52],[80,68],[64,84],[30,84]],'#4a6a88');PL(g,[[18,69],[27,53],[48,47],[69,53],[50,64],[30,66]],'#b8d8ea');PL(g,[[27,53],[48,47],[44,56]],'#e0f4ff');PL(g,[[50,64],[69,53],[78,68],[62,82]],'#7aa0bc');PL(g,[[30,66],[50,64],[62,82],[32,82]],'#9ac0d8');L(g,30,66,50,64,'#e0f4ff',.8);
L(g,34,64,64,10,'#3a2418',3);L(g,34,64,64,10,MAD,1.8);PL(g,[[62,14],[70,2],[67,15]],H2);PL(g,[[62,14],[70,2],[65,10]],H1);
PL(g,[[58,20],[80,26],[74,30],[84,38],[60,32]],ROJ);PL(g,[[58,20],[80,26],[76,28],[59,25]],'#c84a3a');
L(g,50,37,50,43,'#3a3e46',1.2);C(g,50,45,2.6,'#ffb547');C(g,49.4,44.4,1.1,'#fff4d0');rayos(g,50,45,3.6,6,6,'#ffcf5a',.9)};
const anciano4a=g=>{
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
const anciano4b=g=>{
[[10,6,-6,48,10,90],[86,6,102,48,86,90]].forEach(([a,b,c,d,e,f])=>hueso(g,a,b,c,d,e,f,4.4));
[[18,20,6,48,18,76],[78,20,90,48,78,76]].forEach(([a,b,c,d,e,f])=>hueso(g,a,b,c,d,e,f,3));
E(g,50,52,26,23,'#4a1a24');E(g,48,50,24,21,'#7a3a44');E(g,44,45,15,12,'#9a4a56');E(g,40,40,6,4,'#c86a7a');
for(let i=0;i<6;i++){const a=i*1.05+.3;Q(g,50+Math.cos(a)*10,50+Math.sin(a)*8,50+Math.cos(a+.3)*18,50+Math.sin(a+.3)*16,50+Math.cos(a)*26,50+Math.sin(a)*22,'#4a1a24',1.6)}
[[34,18,30,30],[66,18,62,30],[50,14,50,28]].forEach(([a,b,c,d])=>{L(g,a,b,c,d,'#5a2a34',4);L(g,a,b,c,d,'#7a3a44',2.4)});
L(g,12,12,62,62,'#5a4010',4.4);L(g,12,12,62,62,ORO,3);L(g,12,11,61,60,'#fff0b0',.8);PL(g,[[58,54],[74,70],[62,62]],'#e0c060');PL(g,[[66,58],[74,70],[58,66]],ORO);
PL(g,[[6,4],[16,6],[8,16]],'#8a6a2a');[[24,24,2.6],[36,36,1.8]].forEach(([x,y,r])=>{C(g,x,y,r,ORO2);C(g,x-.5,y-.5,r*.4,'#ffffff')})};
const anciano4c=g=>{
const P=[[48,16,.6],[26,22,.7],[70,22,.7],[12,40,.85],[84,40,.85],[22,62,1],[74,62,1]];
const colm=(x,y,k)=>{PL(g,[[x-6*k,y+14*k],[x-5*k,y-4*k],[x+1*k,y-16*k],[x+4*k,y-2*k],[x+6*k,y+14*k]],H4);PL(g,[[x-5*k,y+14*k],[x-4*k,y-4*k],[x+1*k,y-15*k],[x,y+14*k]],H3);L(g,x-3*k,y-2*k,x,y-12*k,H2,1.2*k)};
E(g,48,52,40,16,'#2a2a30');E(g,48,52,32,12,'#1a2a38');
P.slice(0,5).forEach(([x,y,k])=>colm(x,y+8,k));
[[48,50,6],[42,54,4],[55,53,4.4]].forEach(([x,y,r])=>{PL(g,[[x-r*.7,y+r],[x-r*.8,y-r*.3],[x,y-r*1.8],[x+r*.8,y-r*.3],[x+r*.7,y+r]],'#3a98c0');PL(g,[[x-r*.8,y-r*.3],[x,y-r*1.8],[x,y+r],[x-r*.7,y+r]],'#5ac8e8');C(g,x-r*.2,y-r*.5,r*.25,'#e8fbff')});
rayos(g,48,46,12,18,10,'#7fe3ff',.9);
P.slice(5).forEach(([x,y,k])=>colm(x,y+8,k));craneo(g,48,82,.7,1,{ojo:OJO})};
const BUQUE=g=>{g.globalAlpha=.5;PL(g,[[2,44],[12,40],[12,58],[2,54]],'#ff9a3c');g.globalAlpha=1;R(g,8,41,6,6,'#ffb547');R(g,8,51,6,6,'#ffb547');R(g,6,43,3,2,'#fff0c0');R(g,6,53,3,2,'#fff0c0');
PL(g,[[12,36],[24,28],[70,28],[86,40],[90,49],[86,58],[70,68],[24,68],[12,62]],'#4a141a');PL(g,[[16,38],[26,32],[68,32],[82,42],[85,49],[82,56],[68,64],[26,64],[16,60]],'#7a2a30');PL(g,[[16,38],[26,32],[68,32],[82,42],[84,46],[16,46]],'#9a3a3e');
[28,40,52,64].forEach(x=>L(g,x,33,x,63,'#5a1a20',1));L(g,18,52,82,52,'#5a1a20',1);
[24,32,40,48,56,64].forEach(x=>{R(g,x,55,3,3,'#2a0a0e');R(g,x+.5,55.5,2,2,'#ffb547')});
R(g,30,18,22,12,'#3a1014');R(g,30,18,22,2,'#5a2026');[33,38,43,48].forEach(x=>R(g,x,22,3,3,'#ffd34d'));R(g,38,8,8,10,'#4a1a20');R(g,39,11,6,2,'#ff6a4a');L(g,42,0,42,8,'#9a9488',1.4);PL(g,[[42,1],[54,4],[42,8]],'#14080a');R(g,46,3,3,2,'#e8e0d0');
[[24,26],[58,26]].forEach(([x,y])=>{R(g,x,y,8,4,'#3a3038');L(g,x+4,y,x+12,y-5,'#8a8090',2)});[[30,70],[58,70]].forEach(([x,y])=>{R(g,x,y-2,8,4,'#3a3038');L(g,x+4,y+2,x+12,y+7,'#8a8090',2)});
C(g,86,49,9,'#2a0608');C(g,86,49,7,'#8a1018');C(g,86,49,5,'#ff3030');C(g,87,48,2.6,'#ff9a8a');C(g,88,47,1.2,'#ffffff');A(g,86,49,9,-1.2,1.2,'#5a2026',2)};
const ojorec4a=g=>{
BUQUE(g);
[[[18,38],[30,32],[40,32],[38,46],[18,46]],[[52,46],[66,46],[70,58],[54,62]],[[24,56],[36,56],[34,64],[22,62]]].forEach(p=>{PL(g,p,'#6a6e76');PL(g,p.slice(0,3).concat([[p[1][0],p[1][1]+3]]),'#8a8f98');p.forEach(([x,y])=>C(g,x+(x<48?2:-2),y+(y<48?2:-2),.8,'#c8cfd8'))});
PL(g,[[78,38],[92,44],[93,49],[78,49]],'#6a6e76');PL(g,[[78,38],[92,44],[92,46],[78,42]],'#8a8f98');[[82,42],[88,45]].forEach(([x,y])=>C(g,x,y,.8,'#c8cfd8'));
L(g,62,30,74,10,HIE,2.4);L(g,74,10,82,12,HIE,1.6);for(let i=0;i<5;i++){g.strokeStyle=i%2?'#5a5e66':'#8a8f98';g.lineWidth=1;g.beginPath();g.ellipse(82.6,15+i*3.4,1.1,1.7,0,0,7);g.stroke()}
Q(g,80,32,79,38,84,38,ACE,2);Q(g,86,32,87,38,84,38,ACE,2);L(g,83,30,83,34,ACE,2)};
const ojorec4b=g=>{
PL(g,[[20,14],[76,14],[90,34],[90,62],[76,82],[20,82],[6,62],[6,34]],'#1e1a24');PL(g,[[20,14],[76,14],[82,22],[14,22]],'#3a3444');PL(g,[[8,34],[20,16],[22,20],[12,36]],'#2e2836');
[[20,14,76,14],[6,62,20,82],[90,62,76,82]].forEach(([a,b,c,d])=>L(g,a,b,c,d,ORO,1.2));
[[38,30],[58,30]].forEach(([x,y])=>{C(g,x,y,4,'#2a2214');C(g,x,y,2.6,'#fff4c0');C(g,x-.6,y-.6,1.2,'#ffffff');rayos(g,x,y,4.6,7,8,'#ffe9a0',.6)});
R(g,28,52,40,22,'#0e0c12');R(g,30,54,36,18,'#2a1418');E(g,48,66,12,4,'#4a2a30');
L(g,22,40,34,50,HIE,2.4);L(g,34,50,42,58,HIE,1.6);L(g,74,40,62,50,HIE,2.4);L(g,62,50,54,58,HIE,1.6);[[42,58],[54,58]].forEach(([x,y])=>{L(g,x,y,x+(x<48?2:-2),y+3,ACE,1)});
C(g,48,62,5,'#6a6e76');C(g,47,61,3.4,'#8a8f98');C(g,49.6,61.6,1.8,'#ff4d6d');C(g,49.2,61.2,.7,'#ffffff');
[[12,48],[84,48]].forEach(([x,y])=>{R(g,x-2,y-6,4,12,'#3a3444');R(g,x-1,y-4,2,2,'#ff4d6d')});
L(g,48,82,48,92,HIE,1.6);C(g,48,92,2,'#ff4d6d')};
const ojorec4c=g=>{
craneo(g,46,62,2.1,1,{ojo:'#ff4d6d',boca:'#2a1418'});
for(let i=0;i<9;i++){const x=24-i*2,y=34-i*3.4;g.strokeStyle=i%2?'#5a5e66':'#8a8f98';g.lineWidth=1.3;g.beginPath();g.ellipse(x,y,1.4,2.2,.5,0,7);g.stroke()}
L(g,26,36,30,42,HIE,2.6);Q(g,30,42,40,46,38,40,ACE,2.6);PL(g,[[36,36],[40,40],[37,42]],ACE);
PL(g,[[2,4],[18,2],[22,6],[18,10],[2,8]],'#7a2a30');PL(g,[[2,4],[18,2],[20,4],[2,6]],'#9a3a3e');C(g,20,6,2,'#ff3030');R(g,0,4,2,4,'#ffb547');
[[64,48],[76,56],[54,70]].forEach(([x,y])=>{L(g,x-3,y,x+3,y,'#ff4d6d',.7)});E(g,80,82,6,2,'#5a1a20')};
const temploA=g=>{
E(g,24,37,22,7,H4);E(g,22,35,19,5,H3);E(g,18,33,10,2,H2);PL(g,[[2,37],[-2,32],[0,40]],H4);C(g,42,37,1,'#3a5a6a');
R(g,13,29,22,4,H3);R(g,13,29,22,1,H2);[15,21,27,32].forEach(x=>R(g,x,19,2,10,VIO3));R(g,14,18,20,2.4,VIO3);PL(g,[[11,18],[24,8],[37,18]],VIO2);PL(g,[[11,18],[24,8],[24,18]],'#8a7a9a');
R(g,22,21,4,8,'#ffe3a0');R(g,22.6,22,2.8,6,'#fff6d8');R(g,17.4,22,1.8,3,VIO);R(g,28.8,22,1.8,3,VIO);L(g,24,8,24,4,ORO,1);C(g,24,3.4,1.6,VIO);C(g,23.6,3,.6,'#ffffff')};
const temploB=g=>{
PL(g,[[4,30],[8,14],[20,6],[34,6],[44,14],[46,30],[38,40],[10,40]],H4);PL(g,[[6,28],[9,14],[20,7],[34,7],[42,14],[26,18],[8,30]],H3);
E(g,15,20,5,4.4,'#2a2232');E(g,33,20,5,4.4,'#2a2232');E(g,15,21,3,2.6,VIO);E(g,33,21,3,2.6,VIO);C(g,14,20,1,'#ffffff');C(g,32,20,1,'#ffffff');
R(g,16,30,16,10,'#2a2232');PL(g,[[16,30],[24,25],[32,30]],'#2a2232');R(g,21,32,6,8,'#ffe3a0');R(g,22,33,4,7,'#fff6d8');
for(let i=0;i<5;i++){PL(g,[[8+i*2,36],[9+i*2,41],[10+i*2,36]],H1);PL(g,[[34+i*2,36],[35+i*2,41],[36+i*2,36]],H1)}
L(g,24,6,24,1,ORO,1);C(g,24,1.6,1.3,VIO)};
const manadaA=g=>{
lev(g,27,20,.9,1);lev(g,30,38,.42,1,{c:[H3,H2,H1,H4]});Q(g,6,44,20,47,40,44,'#3a6a88',.9)};
const manadaB=g=>{
lev(g,32,11,.5,1);lev(g,30,24,.62,1);lev(g,24,38,.5,1);
[[40,6],[44,8],[42,30],[46,32]].forEach(([x,y],i)=>A(g,x-2,y+4,3+i%2*2,-.9,.9,'#7fe3ff',.8))};
const restosA=g=>{
E(g,24,26,18,8,'#3a3430');C(g,22,26,3,'#3a98c0');C(g,22,26,1.8,OJO);C(g,21.4,25.4,.7,'#ffffff');
Q(g,4,20,24,14,40,20,H4,3);Q(g,4,19,24,13,40,19,H2,1.2);
for(let i=0;i<6;i++){const x=8+i*5.4;Q(g,x,18,x+5,26,x+1,36,H3,2);Q(g,x-.4,18,x+4.4,25,x+.6,34,H2,.8)}
E(g,41,24,6,5,H4);E(g,40.4,22.6,4.6,3,H2);PL(g,[[42,27],[48,30],[40,31]],H4);C(g,42,22,1.1,'#2a2620');L(g,2,40,10,38,H4,1.4);R(g,30,38,2,2,H4)};
const restosB=g=>{
craneo(g,25,26,1.05,1,{boca:'#14303a'});C(g,30,31,3,'#3a98c0');C(g,30,31,1.8,OJO);C(g,29.4,30.4,.7,'#ffffff');
PL(g,[[46,34],[40,30.6],[40,37.4]],'#8a94a4');R(g,46,33,2,2,'#ffb547')};
const baseFact=g=>{
E(g,24,36,21,7,H4);E(g,22,34,18,4.6,H3);for(let i=0;i<5;i++)Q(g,10+i*6,34,12+i*6,40,10+i*6,43,H2,1.4);PL(g,[[3,36],[-1,31],[0,41]],H4);
R(g,10,18,22,14,'#5a5048');R(g,10,18,22,2,'#7a7066');[12,16,20,24,28].forEach(x=>R(g,x,22,2,2,LLAM));R(g,14,27,12,3,'#3a1a10');R(g,15,27.6,10,1.6,'#ff7a2a');
R(g,13,8,4,10,'#3a3438');R(g,13,8,4,1.4,ROJ);R(g,22,11,3,7,'#3a3438');C(g,15,5,3,'#4a4448');C(g,13,2.6,2,'#5e5858');C(g,24,8,2,'#4a4448');
L(g,32,20,42,8,HIE,1.6);L(g,42,8,44,24,'#8a8f98',.8);R(g,43,24,2.4,2,ACE);R(g,36,26,6,6,'#7a3a34');R(g,36,26,6,1.4,'#9a5a4a');
[[8,18],[33,19]].forEach(([x,y])=>R(g,x,y,2,1.6,'#ff4d6d'))};
const mercBall=g=>{
Q(g,6,26,10,36,10,40,'#c8b898',.8);E(g,10,42,7,3,H4);E(g,9,41.4,5.6,1.8,H2);C(g,3.6,42,2,H3);C(g,16.4,42,2,H3);
ball(g,25,24,.86,1,{luz:1})};
const pecioHue=g=>{
hueso(g,6,6,2,30,14,44,2.6);hueso(g,38,4,46,26,40,44,2.6);
T(g,14,26,.8,1,()=>{PL(g,[[-9,-6],[6,-3],[9,3],[5,8],[-10,6]],LB2);PL(g,[[-9,-6],[6,-3],[7,0],[-9,-2]],LB1);R(g,-7,-12,7,6,'#5a4c3e');R(g,-6,-10.6,5,1.6,'#3a3e46');[-6,-2,2].forEach(x=>R(g,x,1,1.6,1.4,'#24140c'))});
T(g,34,30,.8,1,()=>{g.rotate(.5);PL(g,[[-6,-4],[12,-4],[18,0],[13,5],[-6,5],[-3,1]],LB2);PL(g,[[-6,-4],[12,-4],[15,-2],[-6,-2]],LB1);L(g,14,-3,22,-5,ACE,1.4);C(g,4,-5.4,2.2,LCAB)});
C(g,24,28,3,'#ff7a2a');C(g,24,28,1.6,'#ffd34d');C(g,24,28,.7,'#ffffff');[[21,24],[27,25],[22,32],[27,32]].forEach(([x,y])=>R(g,x,y,1,1,'#ffb547'));
Q(g,20,10,26,14,32,10,H4,2);L(g,10,44,16,46,H4,1.4)};
const lejSombra=g=>{
g.save();g.globalAlpha=.11;lev(g,330,96,6,1,{c:['#8ab0d0','#a8c8e0','#9ab8d0','#6a90b0'],ojos:0,sinMarcas:1});g.globalAlpha=.06;lev(g,108,58,2.2,1,{c:['#8ab0d0','#8ab0d0','#8ab0d0','#8ab0d0'],ojos:0,sinMarcas:1});lev(g,150,214,1.6,-1,{c:['#8ab0d0','#8ab0d0','#8ab0d0','#8ab0d0'],ojos:0,sinMarcas:1});
g.globalAlpha=.55;[[412,90,4],[412,90,2]].forEach(([x,y,r],i)=>{const h=g.createRadialGradient(x,y,0,x,y,r*4);h.addColorStop(0,i?'rgba(220,250,255,.9)':'rgba(127,227,255,.7)');h.addColorStop(1,'rgba(127,227,255,0)');g.fillStyle=h;g.beginPath();g.arc(x,y,r*4,0,7);g.fill()});
g.globalAlpha=.08;g.strokeStyle='#7fe3ff';g.lineWidth=1.4;for(let i=0;i<4;i++){g.beginPath();g.arc(430,100,40+i*22,-.7,.7);g.stroke()}
g.globalAlpha=.25;for(let i=0;i<14;i++){g.fillStyle='#7fe3ff';g.fillRect(200+i*14+Math.sin(i)*6,98+Math.cos(i*1.7)*10,1,1)}g.restore()};
const lejCostillas=g=>{
g.save();let s=5;const r=()=>{s=(s*9301+49297)%233280;return s/233280};
g.globalAlpha=.22;const h=g.createRadialGradient(80,60,0,80,60,46);h.addColorStop(0,'#c9c1aa');h.addColorStop(.85,'#7a7260');h.addColorStop(1,'rgba(90,80,70,0)');g.fillStyle=h;g.beginPath();g.arc(80,60,44,0,7);g.fill();
g.globalAlpha=.25;g.fillStyle='#2a2620';g.beginPath();g.ellipse(68,58,9,7,0,0,7);g.fill();g.beginPath();g.ellipse(94,56,8,6.4,0,0,7);g.fill();
g.globalAlpha=.12;g.strokeStyle='#c9c1aa';g.lineCap='round';
g.lineWidth=9;g.beginPath();g.moveTo(170,300);g.quadraticCurveTo(330,150,520,190);g.stroke();
for(let i=0;i<9;i++){const t=i/8,x=190+t*310,y=268-Math.sin(t*2.2)*70-t*20;g.lineWidth=6-t*2;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+30,y+40,x+10+r()*10,y+90);g.stroke()}
g.globalAlpha=.07;g.lineWidth=4;for(let i=0;i<5;i++){const x=20+i*36;g.beginPath();g.moveTo(x,288);g.quadraticCurveTo(x+18,230,x+40,220);g.stroke()}
g.globalAlpha=.3;for(let i=0;i<30;i++){g.fillStyle='#d8d0ba';g.fillRect(150+r()*360,140+r()*140,1,1)}g.restore()};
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
{n:'El Santuario de los Cantores',d:'Temples on the backs of sleeping leviathans. The Cantors pray; the whalers sharpen their harpoons.',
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

(()=>{
const Q1='#6a40b0',Q2='#8e5be0',Q3='#4a2a80',Q4='#3a2470',Q5='#2a1650',QL='#c0a0ff',
OJ='#ffe94a',VE='#7dff9a',VE2='#2a5a3a',ME='#9a6a8a',ME2='#6a4a6a',ME3='#3e2448',AM='#d8a040',AM2='#a87428',AM3='#e8b860',
AR1='#5a6470',AR2='#3e4650',AR3='#2a3038',ARO='#c9a227',SEDA='#e8e0f0',SEDA2='#b8aac8',CRIS='#8ab4c8',TIERRA=['#6a4a22','#8a6430','#4a3418','#a8803e'];
const ojo=(g,x,y,r=1.6)=>{C(g,x,y,r+.9,Q5);C(g,x,y,r,OJ);C(g,x-r*.35,y-r*.35,r*.4,'#ffffff')};
const ojos=(g,pts,r)=>pts.forEach(([x,y])=>ojo(g,x,y,r));
const verde=(g,x,y,r)=>{C(g,x,y,r+1.2,VE2);C(g,x,y,r,VE);C(g,x-r*.3,y-r*.3,r*.45,'#e8ffd0')};
const memb=(g,x,y,rx,ry,sem=1,w=1)=>{E(g,x,y,rx,ry,ME3);E(g,x-rx*.15,y-ry*.2,rx*.75,ry*.6,ME2);E(g,x-rx*.3,y-ry*.35,rx*.35,ry*.25,ME);
for(let k=0;k<4;k++){const a=k*1.6+sem;L(g,x,y,x+Math.cos(a)*rx*.9,y+Math.sin(a)*ry*.9,'#b07ba0',w)}};
const suelo=(g,x,y,rx,ry,cols=TIERRA)=>{E(g,x,y+ry*.5,rx*.92,ry*1.3,cols[2]);E(g,x,y,rx,ry,cols[0]);E(g,x-rx*.1,y-ry*.3,rx*.85,ry*.55,cols[1]);
for(let i=-3;i<=3;i++)L(g,x+i*rx*.24-rx*.08,y-ry*.55,x+i*rx*.24+rx*.08,y+ry*.25,cols[3],1.2)};
function cupula(g,x,y,r,rota,col=CRIS){g.fillStyle='#4a6a7a';g.beginPath();g.arc(x,y,r,Math.PI,0);g.closePath();g.fill();
g.fillStyle=col;g.beginPath();g.arc(x,y,r*.88,Math.PI,0);g.closePath();g.fill();
g.fillStyle='#e8f4fa';g.beginPath();g.arc(x-r*.35,y-r*.45,r*.22,0,7);g.fill();A(g,x,y,r*.6,3.5,4.3,'#e8f4fa',1);
[-.5,0,.5].forEach(k=>L(g,x+k*r*.9,y,x+k*r*.45,y-r*.85,'#5a7a8a',1));
if(rota){PL(g,[[x+r*.1,y-r*.92],[x+r*.75,y-r*.62],[x+r*.5,y-r*.2],[x+r*.25,y-r*.45]],'#1a1014');L(g,x+r*.25,y-r*.45,x-r*.1,y-r*.1,'#1a1014',1)}
R(g,x-r,y,r*2,r*.18,'#5a5a4a')}
const colono=(g,x,y,k=1)=>{E(g,x+1.6*k,y-1*k,3.4*k,4.4*k,Q3);E(g,x+1.2*k,y-1.8*k,2.2*k,2.6*k,Q1);R(g,x-2*k,y-2*k,4*k,6*k,'#5a5a52');C(g,x-.4*k,y-4.4*k,2.2*k,'#8a8a78');
C(g,x-.8*k,y-4.6*k,.8*k,OJ);R(g,x-2*k,y+4*k,1.6*k,2*k,'#3a3a40');R(g,x+.6*k,y+4*k,1.6*k,2*k,'#3a3a40')};
function lanzadera(g,x,y,k=1,rot=0){g.save();g.translate(x,y);g.rotate(rot);g.scale(k,k);
PL(g,[[-12,-8],[8,-8],[14,-2],[14,6],[-12,6]],'#6a6a5a');PL(g,[[-12,-8],[8,-8],[13,-3],[-12,-3]],'#8a8a78');R(g,-12,2,26,4,'#4a4a3e');
R(g,2,-6,9,3.4,CRIS);R(g,3,-5.6,3,1.4,'#e8f4fa');[-9,-5].forEach(px=>R(g,px,-4,2.4,2.4,'#3a3a32'));R(g,-15,-6,3,4,'#5a5a4a');R(g,-15,0,3,4,'#5a5a4a');
R(g,-11,6,3,2,AM);R(g,9,6,3,2,AM);g.restore()}
const hilo=(g,x1,y1,x2,y2,w=1.6)=>{L(g,x1,y1+.6,x2,y2+.6,SEDA2,w);L(g,x1,y1,x2,y2,SEDA,w*.75)};
function tela(g,x,y,r,ry=r,n=8,anillos=[.35,.68,1],w=1.6){for(let i=0;i<n;i++){const a=i/n*6.283+.2;hilo(g,x,y,x+Math.cos(a)*r,y+Math.sin(a)*ry,w)}
anillos.forEach(k=>{for(let i=0;i<n;i++){const a=i/n*6.283+.2,b=(i+1)/n*6.283+.2;hilo(g,x+Math.cos(a)*r*k,y+Math.sin(a)*ry*k,x+Math.cos(b)*r*k,y+Math.sin(b)*ry*k,w*.85)}})}
const corona=(g,x,y,w,h,n=5)=>{for(let i=0;i<n;i++){const px=x-w/2+i*w/(n-1),hh=i%2?h*.65:h;PL(g,[[px-w/(n*1.4),y],[px,y-hh],[px+w/(n*1.4),y]],'#e8b030');L(g,px,y-hh+1,px-.6,y-1,'#fff0a0',.9)}R(g,x-w/2-1,y-1,w+2,2.4,'#a87a20')};
const RV=['#4a3e58','#5e5070','#2e2638','#7a6a8a'],RV2=['#3a3046','#4e425e','#241e2c','#6a5c7a'];
const celdas=(g,x0,y0,w,h,r,c1,c2)=>{for(let j=0;j*r*1.7<h;j++)for(let i=0;i*r*2<w;i++){const cx=x0+i*r*2+(j%2?r:0),cy=y0+j*r*1.7;C(g,cx,cy,r*.92,c1);C(g,cx+.3,cy+.4,r*.55,c2)}};
const llama=(g,pts,k=1)=>{PL(g,pts,'#c83a1a');PL(g,pts.map(([x,y],i)=>[x+(i%2?-1:1)*k*.8,y+k*.6]),'#ff7a2a');PL(g,pts.map(([x,y],i)=>[x+(i%2?-1:1)*k*1.8,y+k*1.4]),'#ffd34d')};
const franjas=(g,x,y,w,h,paso=4)=>{R(g,x,y,w,h,'#1a1a1a');g.save();g.beginPath();g.rect(x,y,w,h);g.clip();for(let i=-h;i<w;i+=paso*2)PL(g,[[x+i,y+h],[x+i+h,y],[x+i+h+paso,y],[x+i+paso,y+h]],ARO);g.restore()};
const baliza=(g,x,y,k=1)=>{R(g,x-2*k,y-1*k,4*k,7*k,AR2);R(g,x-2*k,y+2*k,4*k,1.4*k,ARO);C(g,x,y-2*k,2.2*k,'#ff3a2a');C(g,x-.6*k,y-2.6*k,.9*k,'#ffd0c0')};
const s1={
n:'Las Colonias Caídas',d:'Colonias humanas infestadas: cúpulas rotas, cultivos cubiertos de membrana y una luz ámbar y enferma.',
cielo:['#21160a','#070403','rgba(216,150,60,.15)'],
planeta:{n:'Mundo de cultivo infestado',f:g=>{C(g,24,25,17,'#5a3a14');g.save();g.beginPath();g.arc(24,25,17,0,7);g.clip();C(g,20,21,16,AM2);C(g,18,19,13,'#c8903a');
for(let i=0;i<7;i++)L(g,4+i*4,34,12+i*4,10,i%2?'#e8b860':'#b8822e',1.4);
memb(g,30,31,8,5.5,2,.9);memb(g,13,14,4,3,4,.8);E(g,22,40,14,3,'#4a2a5a');
cupula(g,17,25,4,1);C(g,34,35,14,'rgba(30,10,0,.45)');g.restore();
R(g,37,6,8,3,AR1);R(g,35,6.5,2,2,AR2);R(g,45,6.5,2,2,AR2);C(g,41,5,1.6,'#ff3a2a');
[[4,40],[44,41]].forEach(([x,y],i)=>roca2(g,x,y,2.4,TIERRA,i))}},
propios:['colonia','nido'],
jefe:{n:'La Reina Hiladora',ops:{
a:{n:'A · La torre tejida',d:'La torre de comunicaciones de la colonia, envuelta en una telaraña enorme. Entre los hilos brillan los ojos de la reina y asoma su corona.',f:g=>{
suelo(g,48,82,44,9);cupula(g,16,78,11,1);cupula(g,82,79,8,1);
R(g,44,24,8,56,AR2);R(g,44,24,3,56,AR1);for(let y=28;y<78;y+=8){L(g,44,y,52,y+8,AR3,1.4);L(g,52,y,44,y+8,AR3,1.4)}
E(g,60,20,9,4.5,'#8a94a4',-.5);E(g,60,20,6,2.6,'#5a6470',-.5);L(g,52,24,60,20,AR1,1.6);L(g,48,24,48,8,'#9aa3b4',1.6);C(g,48,8,2.4,'#ff3a2a');
tela(g,48,42,36,30,9,[.3,.6,.9],1.8);
E(g,48,46,10,8,Q3);E(g,48,44,7,5,Q1);ojos(g,[[44,44],[52,44],[46,41],[50,41],[48,47]],1.4);corona(g,48,37,14,6);
E(g,22,46,4.4,7,SEDA2);E(g,21.4,45,3.6,6,SEDA);[42,46,50].forEach(y=>L(g,18,y,26,y+1,SEDA2,1));hilo(g,22,39,26,30)}},
b:{n:'B · La cúpula capullo',d:'La cúpula grande de la colonia, envuelta entera en seda como un capullo. Por un desgarrón se ven el huso verde y los ojos de la reina.',f:g=>{
suelo(g,48,80,44,10);memb(g,18,80,10,4,1);memb(g,80,81,9,3.5,3);
g.fillStyle='#8a7a98';g.beginPath();g.ellipse(48,76,38,48,0,Math.PI,0);g.fill();g.fillStyle='#cfc4da';g.beginPath();g.ellipse(46,76,34,44,0,Math.PI,0);g.fill();
g.fillStyle=SEDA;g.beginPath();g.ellipse(38,52,12,16,-.3,0,7);g.fill();
for(let k=0;k<7;k++){const y=34+k*6.5;g.strokeStyle='#9a8aa8';g.lineWidth=1.6;g.beginPath();g.moveTo(12+k*.8,y+10+k*2);g.quadraticCurveTo(48,y-6,84-k*.8,y+12+k*2);g.stroke()}
PL(g,[[52,48],[64,44],[70,56],[62,66],[52,62]],'#1a0e20');verde(g,60,56,3.6);ojos(g,[[56,51],[65,50],[59,61]],1.4);
corona(g,48,30,16,8);
[[16,62,12,82],[80,60,86,82],[28,48,22,72]].forEach(([a,b,c,d])=>hilo(g,a,b,c,d,1.4));
[[20,74],[74,74]].forEach(([x,y])=>R(g,x,y,3,3,AM3))}},
c:{n:'C · La red entre las lunas',d:'Una telaraña tendida en el espacio entre dos lunas de colonia. En los hilos ha quedado atrapada una lanzadera de colonos.',f:g=>{
C(g,14,16,12,'#7a5420');C(g,12,14,10,'#a8702a');C(g,10,11,4,'#c8903a');memb(g,16,20,5,3,1,.9);cupula(g,9,20,3.4);
C(g,84,80,11,'#6a4a1c');C(g,82,78,9,'#a07028');memb(g,86,82,4.4,3,3,.9);
[[22,24],[76,72],[12,58],[86,30],[50,8],[46,90]].forEach(([x,y])=>hilo(g,48,48,x,y,1.8));tela(g,48,48,28,26,8,[.35,.7,1],1.7);
lanzadera(g,30,62,1,-.35);E(g,26,64,8,5,SEDA2,-.35);E(g,25,63,6.5,3.6,SEDA,-.35);
E(g,48,48,8,7,Q3);E(g,48,46,5.5,4.4,Q1);ojos(g,[[45,47],[51,47],[48,44]],1.3);corona(g,48,40,11,5,3);
[[60,20],[70,52]].forEach(([x,y])=>{E(g,x,y,2.6,3.4,SEDA2);E(g,x-.4,y-.4,2,2.6,SEDA)})}}}},
elite:{n:'El Pastor',ops:{
a:{n:'A · El redil',d:'Un corral de la colonia, con la valla cosida de membrana. Dentro, su rebaño de colonos infestados; en el centro, clavado, su cayado de quitina.',f:g=>{
suelo(g,48,72,44,16);cupula(g,78,52,10);R(g,70,52,16,4,'#5a5a4a');
for(let i=0;i<9;i++){const a=Math.PI+i/8*Math.PI,x=48+Math.cos(a)*36,y=70+Math.sin(a)*12;R(g,x-1.5,y-12,3,12,'#7a5a3a');R(g,x-1.5,y-12,3,2,'#9a7a54')}
L(g,12,62,84,62,'#6a4a2a',1.8);
[[28,70],[40,64],[62,66],[34,80],[66,79]].forEach(([x,y],i)=>colono(g,x,y,1.7+(i%2)*.15));
L(g,50,82,52,26,Q3,3.4);L(g,51,80,53,28,Q1,1.4);g.strokeStyle=Q3;g.lineWidth=3.4;g.beginPath();g.arc(58,26,6,Math.PI,-0.2);g.stroke();PL(g,[[63,24],[67,30],[62,29]],Q1);verde(g,52,22,2.4);
for(let i=0;i<7;i++){const x=16+i*10.6,y=82+Math.sin(i/6*Math.PI)*5;R(g,x-1.6,y-11,3.2,12,'#8a6a44');R(g,x-1.6,y-11,3.2,2,'#aa8a5e')}
L(g,14,76,84,76,'#7a5a3a',1.8);memb(g,26,80,6,3,1,.8);memb(g,70,81,7,3,2,.8)}},
b:{n:'B · La torre del guarda',d:'Era el guarda de la colonia: su torre de vigía sigue con el foco ámbar encendido. La membrana trepa por las patas y abajo brillan los ojos de su rebaño.',f:g=>{
suelo(g,48,84,40,8);
[[30,84,38,38],[66,84,58,38]].forEach(([a,b,c,d])=>L(g,a,b,c,d,'#6a5a46',3.4));L(g,34,64,62,64,'#6a5a46',2.2);L(g,36,64,60,84,'#5a4a3a',1.6);L(g,60,64,36,84,'#5a4a3a',1.6);
R(g,32,26,32,14,'#5a5a52');R(g,32,26,32,3,'#7a7a6e');R(g,36,30,10,6,AM3);R(g,50,30,10,6,'#2a2420');R(g,28,22,40,4,'#4a4a42');PL(g,[[30,22],[48,12],[66,22]],'#6a4a36');
R(g,64,30,6,5,'#4a4a42');PL(g,[[70,30],[94,22],[94,42],[70,35]],'#e8b86088');C(g,69,32.5,2.4,'#fff0c0');
L(g,40,40,40,44,'#4a4a42',1);E(g,40,47,3.4,3.4,AM);R(g,36.6,47,6.8,2,AM2);
memb(g,32,74,7,8,1,.9);memb(g,64,72,6,9,3,.9);memb(g,48,44,8,3,2,.8);
L(g,74,86,68,46,Q3,3);g.strokeStyle=Q3;g.lineWidth=3;g.beginPath();g.arc(72,44,4.4,Math.PI*1.1,-.2);g.stroke();verde(g,68,46,2);
[[22,80],[48,78],[82,80],[14,74]].forEach(([x,y])=>{E(g,x,y,6,3.6,'#1a1020');ojo(g,x-2,y-.4,1.1);ojo(g,x+2,y-.4,1.1)})}},
c:{n:'C · La lanzadera varada',d:'Una lanzadera que no llegó a despegar, clavada de lado en el campo. La membrana sale por la escotilla y en las ventanillas hay ojos; su cayado, clavado al lado como una bandera.',f:g=>{
suelo(g,48,78,44,12);
lanzadera(g,46,56,2.4,-.42);
E(g,70,76,12,3.4,'#4a3418');E(g,24,74,8,2.6,'#8a6430');
memb(g,58,62,10,7,2,1);memb(g,30,66,7,4,4,.9);
ojos(g,[[33,58],[42,54]],1.5);
L(g,80,82,82,26,Q3,3.4);L(g,81,80,83,28,Q1,1.2);g.strokeStyle=Q3;g.lineWidth=3.4;g.beginPath();g.arc(88,26,6,Math.PI,-.3);g.stroke();verde(g,82,22,2.2);
hilo(g,82,40,92,50,1.2);
colono(g,16,80,1.2);colono(g,90,80,1.1);
[[18,44],[60,30]].forEach(([x,y])=>R(g,x,y,3,3,AM3))}}}}};
const s2={
n:'Las Galerías',d:'Asteroides huecos convertidos en nidos: túneles, raíces de colmena y ojos que brillan en la oscuridad.',
cielo:['#110c1a','#030206','rgba(120,80,170,.13)'],
planeta:{n:'Asteroide hueco',f:g=>{roca2(g,24,25,19,RV,3);
[[17,20,4.4,3.4],[30,16,3,2.4],[29,31,5,3.6],[14,32,2.6,2]].forEach(([x,y,rx,ry],i)=>{E(g,x,y+.8,rx+1,ry+.8,'#241e2c');E(g,x,y,rx,ry,'#08060c');if(i<3){R(g,x-2,y-.6,1.4,1.4,OJ);R(g,x+.8,y-.6,1.4,1.4,OJ)}});
[[17,23,11,30],[29,34,34,42],[30,18,38,12]].forEach(([a,b,c,d])=>L(g,a,b,c,d,ME,1.3));verde(g,36,24,1.6);
[[42,8],[6,10],[44,40]].forEach(([x,y],i)=>roca2(g,x,y,2.6,RV2,i+2))}},
propios:[],
jefe:{n:'El Gusano de las Galerías',ops:{
a:{n:'A · La boca del túnel',d:'Un asteroide hueco con la entrada de un túnel enorme. Por ella asoma el Gusano, con su boca abierta en cinco pétalos.',f:g=>{
roca2(g,48,50,44,RV,1);E(g,52,56,26,20,'#241e2c');E(g,52,56,22,17,'#08060c');
[[26,40,14,24],[76,40,90,30],[30,72,16,84],[74,72,86,84]].forEach(([a,b,c,d])=>L(g,a,b,c,d,ME,1.8));
[[52,66,14,8],[52,60,16,9],[51,53,18,10]].forEach(([x,y,rx,ry],i)=>{E(g,x,y,rx,ry,i%2?Q1:Q3);E(g,x-2,y-2,rx*.7,ry*.4,i%2?Q2:Q1)});
for(let i=0;i<5;i++){const a=-Math.PI/2+(i-2)*.72,cx=51,cy=44;PL(g,[[cx+Math.cos(a-.32)*9,cy+Math.sin(a-.32)*7],[cx+Math.cos(a)*26,cy+Math.sin(a)*22],[cx+Math.cos(a+.32)*9,cy+Math.sin(a+.32)*7]],i%2?Q2:ME);
L(g,cx+Math.cos(a)*10,cy+Math.sin(a)*8,cx+Math.cos(a)*22,cy+Math.sin(a)*18,i%2?QL:'#c898b0',1.2)}
E(g,51,45,10,6.5,'#2a0a1a');for(let i=0;i<6;i++)PL(g,[[43+i*3,42],[44.5+i*3,46.5],[46+i*3,42]],'#f0d8ff');verde(g,51,47,2.8);
ojos(g,[[18,58],[82,56]],1.2)}},
b:{n:'B · El asteroide horadado',d:'El Gusano sale de un agujero del asteroide y vuelve a hundirse en otro, como una serpiente de mar. Se ve lo grande que es.',f:g=>{
roca2(g,48,62,40,RV2,4);[[22,58],[74,58]].forEach(([x,y])=>{E(g,x,y,10,7,'#241e2c');E(g,x,y,8,5.4,'#08060c')});
for(let i=0;i<=12;i++){const t=i/12,x=24+t*50,y=56-Math.sin(t*Math.PI)*42;E(g,x,y,8-Math.abs(t-.5)*3,7.4-Math.abs(t-.5)*3,i%2?Q1:Q3);E(g,x-1.4,y-2,4,2,i%2?Q2:Q1)}
PL(g,[[66,46],[82,48],[78,58],[70,58]],ME);PL(g,[[66,46],[76,40],[82,48]],Q2);E(g,74,52,4,3,'#2a0a1a');verde(g,74,52.6,1.4);
[[20,74],[50,84],[70,76]].forEach(([x,y])=>{E(g,x,y,2.6,2,'#08060c');R(g,x-1.6,y-.6,1.2,1.2,OJ);R(g,x+.4,y-.6,1.2,1.2,OJ)});
L(g,40,72,52,80,ME,1.6);L(g,60,70,64,82,ME,1.6);[[10,22],[86,18]].forEach(([x,y],i)=>roca2(g,x,y,4,RV,i))}},
c:{n:'C · El suelo que respira',d:'El fondo de las Galerías visto en corte: túneles bajo la roca y, enroscado en su cámara, el Gusano. Arriba, el suelo brilla donde va a salir.',f:g=>{
PL(g,[[6,28],[22,22],[48,24],[72,20],[90,26],[92,80],[70,88],[30,90],[4,82]],'#2e2638');PL(g,[[6,28],[22,22],[48,24],[72,20],[90,26],[88,34],[48,32],[8,36]],'#5e5070');
PL(g,[[10,38],[88,36],[90,44],[8,46]],'#3a3046');
[[12,52,40,48],[40,48,60,58],[60,58,84,50],[30,70,52,66]].forEach(([a,b,c,d])=>{L(g,a,b,c,d,'#08060c',6);L(g,a,b-1.6,c,d-1.6,'#1a1420',1)});
E(g,52,68,20,12,'#08060c');for(let i=0;i<10;i++){const a=i/10*6.283,x=52+Math.cos(a)*12,y=68+Math.sin(a)*6;E(g,x,y,5,4,i%2?Q1:Q3)}E(g,52,68,7,4,Q3);
PL(g,[[58,64],[66,58],[70,64]],ME);verde(g,52,68,2);
E(g,48,24,12,3,'#c8d040');E(g,48,24,7,1.8,'#ffffa0');[[38,30,44,24],[58,30,52,24],[48,34,48,26]].forEach(([a,b,c,d])=>L(g,a,b,c,d,'#c8d040',1.4));
[[40,12],[56,10],[48,6]].forEach(([x,y],i)=>roca2(g,x,y,2.4,RV,i));
[[20,51],[78,51],[36,69]].forEach(([x,y])=>{R(g,x-2,y-.6,1.6,1.4,OJ);R(g,x+.6,y-.6,1.6,1.4,OJ)})}}}},
elite:{n:'La Reina Zumbadora',ops:{
a:{n:'A · Alas en la galería',d:'La boca de una galería oscura y, dentro, dos alas enormes abiertas, con los ojos pintados que brillan en ámbar y verde.',f:g=>{
roca2(g,48,52,44,RV2,5);E(g,48,54,34,28,'#1a1420');E(g,48,55,31,25,'#07050a');
PL(g,[[46,46],[16,30],[12,52],[22,70],[44,58]],Q3);PL(g,[[50,46],[80,30],[84,52],[74,70],[52,58]],Q3);PL(g,[[46,46],[18,34],[16,48],[44,52]],Q4);PL(g,[[50,46],[78,34],[80,48],[52,52]],Q4);
[[28,46],[68,46]].forEach(([x,y])=>{E(g,x,y,8,6.6,AM2);E(g,x,y,5,4.4,VE);E(g,x,y,2,2,'#ffffff')});[[24,62],[72,62]].forEach(([x,y])=>{E(g,x,y,4,3,AM);C(g,x,y,1.4,'#fff0c0')});
E(g,48,54,5,14,Q1);E(g,48,40,4.4,4,Q2);ojos(g,[[46,40],[50,40]],1.2);L(g,46,37,40,28,QL,1.2);L(g,50,37,56,28,QL,1.2);
corona(g,48,36,9,4,3);
[[10,40,4,26],[86,40,92,26],[20,84,12,92]].forEach(([a,b,c,d])=>L(g,a,b,c,d,ME,1.6))}},
b:{n:'B · El panal del techo',d:'Un panal enorme cuelga del techo de una caverna, entre estalactitas. A su alrededor revolotean los zánganos de la reina.',f:g=>{
PL(g,[[2,4],[94,4],[94,16],[84,22],[78,16],[70,26],[60,16],[36,18],[26,28],[18,16],[2,20]],RV2[0]);PL(g,[[2,4],[94,4],[94,10],[2,12]],RV2[1]);
g.fillStyle=Q4;g.beginPath();g.moveTo(40,16);g.bezierCurveTo(20,30,22,70,48,86);g.bezierCurveTo(74,70,76,30,56,16);g.closePath();g.fill();
g.save();g.clip();celdas(g,22,20,56,70,4.4,Q3,Q1);[[48,40,5],[40,60,4],[56,66,3.6]].forEach(([x,y,r])=>{C(g,x,y,r,'#08060c');R(g,x-2,y-.6,1.6,1.4,OJ);R(g,x+.6,y-.6,1.6,1.4,OJ)});E(g,36,36,6,18,'rgba(255,255,255,.12)');g.restore();
verde(g,48,80,2.4);L(g,48,16,48,6,ME,2.4);
[[16,46],[82,40],[20,74],[78,74],[86,58]].forEach(([x,y],i)=>{const f=i%2?2:-1;PL(g,[[x,y],[x-6,y-4+f],[x-4,y+1]],'#b8a0e8');PL(g,[[x+1,y],[x+7,y-4+f],[x+5,y+1]],'#b8a0e8');E(g,x,y+1,2,3,Q1);R(g,x-1,y,2,1.2,OJ)})}},
c:{n:'C · La lámpara de la mina',d:'Una vieja plataforma minera con el foco encendido. Como las polillas, la reina y su enjambre dan vueltas a la luz, igual que a la de la carta.',f:g=>{
roca2(g,48,80,26,RV,6);
R(g,30,58,36,6,AR2);R(g,30,58,36,2,AR1);L(g,34,64,30,78,AR3,2.4);L(g,62,64,66,78,AR3,2.4);L(g,48,58,48,30,AR1,2.4);L(g,48,40,58,32,AR1,1.6);
franjas(g,30,62,36,3,3);
C(g,48,28,8,'#8a7a5a');C(g,48,28,6,'#ffd88a');C(g,47,27,3.4,'#fff6d8');
for(let i=0;i<16;i++){const a=i/16*6.283,x=48+Math.cos(a)*24,y=30+Math.sin(a)*14;C(g,x,y,1.6,i%3?Q2:QL)}
PL(g,[[78,30],[92,16],[94,36],[82,42]],Q3);PL(g,[[78,30],[64,14],[62,30],[74,40]],Q3);E(g,86,28,3.4,3,AM2);E(g,86,28,1.8,1.6,VE);E(g,68,26,3.4,3,AM2);E(g,68,26,1.8,1.6,VE);E(g,77,34,2.4,7,Q1);
[[14,22],[20,40],[10,54]].forEach(([x,y])=>{PL(g,[[x,y],[x-5,y-3],[x-3,y+1]],'#b8a0e8');E(g,x+1,y+1,1.8,2.4,Q1);R(g,x,y,1.6,1.2,OJ)})}}}}};
const s3={
n:'La Colmena Madre',d:'Una colmena viva del tamaño de una luna: paredes que laten, membranas y luz verde.',
cielo:['#07100b','#010302','rgba(80,190,110,.09)'],
planeta:{n:'Luna-colmena',f:g=>{C(g,24,25,17,'#2a1636');g.save();g.beginPath();g.arc(24,25,17,0,7);g.clip();C(g,21,22,16,'#4a2a5a');
celdas(g,6,8,38,36,2.6,'#3a2048','#6a3a6a');E(g,16,13,10,5,ME);[[20,28,30,40],[28,16,40,22],[12,26,6,36]].forEach(([a,b,c,d])=>L(g,a,b,c,d,VE2,1.4));
verde(g,28,27,2.4);verde(g,15,33,1.4);verde(g,33,14,1.2);C(g,34,34,14,'rgba(0,10,4,.5)');g.restore();
A(g,24,25,20,3.8,5.4,'#3a8a52',1);[[43,10],[5,42]].forEach(([x,y])=>{C(g,x,y,2,Q3);C(g,x-.6,y-.6,.9,VE)})}},
propios:[],
jefe:{n:'La Colmena Madre',ops:{
a:{n:'A · La flor de quitina',d:'La luna entera es una flor cerrada de pétalos acorazados. Entre ellos se escapa la luz verde y, en el centro, el ojo enorme mira.',f:g=>{
for(let i=0;i<8;i++){const a=i*Math.PI/4+.39,cx=48,cy=48;PL(g,[[cx+Math.cos(a-.42)*16,cy+Math.sin(a-.42)*16],[cx+Math.cos(a)*44,cy+Math.sin(a)*44],[cx+Math.cos(a+.42)*16,cy+Math.sin(a+.42)*16]],i%2?Q1:Q3);
L(g,cx+Math.cos(a)*18,cy+Math.sin(a)*18,cx+Math.cos(a)*38,cy+Math.sin(a)*38,i%2?QL:Q2,1.4)}
for(let i=0;i<8;i++){const a=i*Math.PI/4,cx=48,cy=48;verde(g,cx+Math.cos(a)*24,cy+Math.sin(a)*24,1.8)}
C(g,48,48,19,Q4);C(g,48,48,17,Q5);celdas(g,32,34,32,28,2.6,Q4,Q3);
E(g,48,48,12,10,'#2a1a10');E(g,48,48,11,9,'#f0e0a0');E(g,48,48,7,8,OJ);E(g,48,48,2.6,7,'#1a1020');C(g,44,44,2,'#ffffff')}},
b:{n:'B · La luna de los cinco nidos',d:'Una luna de panal que late. Cinco nidos verdes en su superficie la protegen; el latido se ve como ondas alrededor.',f:g=>{
[44,40].forEach((r,i)=>A(g,48,50,r,3.5+i*.2,5.9-i*.2,i?'#3a8a52':VE,1.8));A(g,48,50,44,.5,2.6,'#3a8a52',1.8);
C(g,48,50,34,'#241030');g.save();g.beginPath();g.arc(48,50,34,0,7);g.clip();C(g,44,46,32,'#4a2a5a');celdas(g,12,14,74,74,4.2,'#3a2048','#6a3a6a');
E(g,36,30,18,8,ME,-.4);E(g,34,28,10,4,'#b88aa8',-.4);[[48,50,30,80],[48,50,78,64],[48,50,26,40]].forEach(([a,b,c,d])=>L(g,a,b,c,d,VE2,2));C(g,72,74,30,'rgba(0,8,4,.5)');g.restore();
[[30,38],[62,32],[70,56],[46,72],[24,62]].forEach(([x,y])=>{E(g,x,y+1,7,6,Q5);E(g,x,y,6,5,Q3);E(g,x,y-1,3.6,3,'#08060c');verde(g,x,y-1,2)});
verde(g,48,50,3.4)}},
c:{n:'C · El corazón y el fragmento',d:'Dentro de la colmena: un corazón de membrana colgado de venas, entre celdas de panal. Dentro brilla el fragmento del Zumbido, lo que se viene a buscar.',f:g=>{
g.save();g.beginPath();g.arc(48,48,44,0,7);g.clip();C(g,48,48,46,'#1a0c22');celdas(g,4,4,92,92,6,'#2a1636','#4a2a5a');g.restore();
[[48,48,10,18],[48,48,86,16],[48,48,12,80],[48,48,86,82],[48,48,48,4]].forEach(([a,b,c,d])=>{L(g,a,b,c,d,'#4a1a3a',4);L(g,a,b,c,d,'#8a3a6a',1.6)});
E(g,48,52,22,24,'#5a1a4a');E(g,46,50,19,21,'#8a3a6a');E(g,42,44,9,10,'#b85a8a');L(g,36,58,44,70,'#5a1a4a',1.6);L(g,58,40,62,60,'#5a1a4a',1.6);
E(g,48,54,10,12,'#2a0a2a');PL(g,[[48,42],[55,52],[50,66],[43,56]],'#5ce1ff');PL(g,[[48,42],[55,52],[48,54]],'#c8f8ff');L(g,48,44,47,62,'#ffffff',1);
verde(g,26,30,1.8);verde(g,72,72,1.8);verde(g,70,28,1.4)}}}},
elite:{n:'La incineradora de la cuarentena',ops:{
a:{n:'A · La nave incineradora',d:'La nave de la comandante Vasko: una cuña gris de la Armada con franjas de cuarentena y dos toberas en la proa que escupen fuego.',f:g=>{
[[4,38],[4,54]].forEach(([x,y])=>{R(g,x,y,8,6,'#ff9a3c');R(g,x-2,y+1.4,4,3,'#fff0c0')});
PL(g,[[10,30],[60,30],[80,42],[84,48],[80,54],[60,66],[10,66]],AR3);PL(g,[[12,32],[58,32],[78,43],[80,48],[12,48]],AR1);PL(g,[[12,48],[80,48],[78,53],[58,64],[12,64]],AR2);
franjas(g,14,44,52,5,3.4);[24,38,52].forEach(x=>L(g,x,33,x,62,AR3,1));
R(g,24,20,26,12,AR3);R(g,24,20,26,2,AR1);R(g,28,24,18,3.4,'#9fd8ff');R(g,30,24.6,5,1.4,'#e0f6ff');L(g,38,8,38,20,'#8a96a6',1.4);C(g,38,8,2.2,'#ff3a2a');
R(g,20,30,40,2,ARO);R(g,20,64,40,2,ARO);
[[70,36],[70,58]].forEach(([x,y])=>{R(g,x,y-3,10,6,AR3);R(g,x+8,y-2,3,4,'#1a1a1a');llama(g,[[81,y-3],[90,y-5],[95,y],[90,y+5],[81,y+3]],1)})}},
b:{n:'B · El cordón de cuarentena',d:'Una barrera de balizas rojas de la Armada unidas por rayos, con el aviso de cuarentena. Detrás, pequeña, espera la incineradora.',f:g=>{
PL(g,[[52,12],[78,12],[88,18],[78,24],[52,24]],AR2);PL(g,[[52,12],[78,12],[86,17],[52,17]],AR1);R(g,54,17,22,2,ARO);llama(g,[[88,16],[94,15],[95,18],[94,21],[88,20]],.6);
[[14,36,48,52],[48,52,82,38],[14,36,30,82],[82,38,68,84]].forEach(([a,b,c,d])=>{L(g,a,b,c,d,'#ff3a2a',1.8);L(g,a,b,c,d,'#ffb0a0',.8)});
[[14,36],[48,52],[82,38],[30,82],[68,84]].forEach(([x,y])=>baliza(g,x,y,2.2));
PL(g,[[48,62],[60,74],[48,86],[36,74]],'#1a1a1a');PL(g,[[48,64.5],[57.5,74],[48,83.5],[38.5,74]],ARO);C(g,48,74,3.4,'#1a1a1a');C(g,48,74,1.6,ARO);[0,2.09,4.19].forEach(a=>C(g,48+Math.cos(a-1.57)*4.6,74+Math.sin(a-1.57)*4.6,1.8,'#1a1a1a'));
[[24,58],[74,62]].forEach(([x,y])=>{E(g,x,y,4,3,Q3);R(g,x-2,y-1,1.4,1.2,OJ);R(g,x+.6,y-1,1.4,1.2,OJ)})}},
c:{n:'C · La colmena en llamas',d:'Un trozo de colmena con las franjas de fuego que deja la incineradora a su paso. Así es como la Armada «limpia».',f:g=>{
g.save();PL(g,[[8,56],[20,30],[46,22],[74,28],[90,52],[80,80],[48,90],[16,80]],'#2a1636');g.clip();C(g,44,48,40,'#4a2a5a');celdas(g,6,20,90,74,5,'#3a2048','#6a3a6a');
memb(g,30,40,12,7,1,1.2);verde(g,62,46,2.4);
[[20,54,76,36],[18,72,84,60]].forEach(([a,b,c,d])=>L(g,a,b,c,d,'#140808',9));g.restore();
llama(g,[[14,56],[30,44],[44,48],[60,36],[78,34],[80,40],[62,44],[46,56],[30,54],[16,62]],1.6);
llama(g,[[14,74],[32,64],[50,68],[66,58],[86,58],[86,64],[68,66],[50,76],[32,74],[16,80]],1.6);
[[30,16,6],[40,10,5],[50,12,4]].forEach(([x,y,r])=>C(g,x,y,r,'#3a3434'));C(g,38,12,3,'#5a5252');[[66,20],[72,26],[24,30],[84,46]].forEach(([x,y])=>R(g,x,y,2,2,'#ffd34d'));
PL(g,[[68,6],[86,6],[92,10],[86,14],[68,14]],AR2);R(g,70,9,14,1.6,ARO);R(g,64,7,4,2,'#ff9a3c');R(g,64,11,4,2,'#ff9a3c')}}}}};
const propios={
colonia:{n:'Colonia asediada',t:'RESCATE',col:'#e8b860',ops:{
a:{n:'A · La cúpula con luces',d:'Una cúpula agrietada con las luces encendidas, casas al lado y la antena que aún pide ayuda.',f:g=>{
suelo(g,24,38,21,6);R(g,6,26,9,10,'#6a6a5a');R(g,6,26,9,2,'#8a8a78');R(g,8,29,2.4,2.4,AM3);R(g,11.4,29,2.4,2.4,AM3);
cupula(g,26,36,14);[[20,32],[26,30],[31,33]].forEach(([x,y])=>R(g,x,y,2.6,2.6,AM3));
R(g,38,28,6,8,'#5a5a4a');R(g,39,30,2,2,AM3);L(g,41,28,41,12,'#9aa3b4',1.4);L(g,38,16,44,16,'#9aa3b4',1);C(g,41,11,2,'#7dff9a');C(g,41,11,.9,'#ffffff');
memb(g,8,40,5,2.4,1,.8)}},
b:{n:'B · La lanzadera en la pista',d:'La lanzadera de los colonos, de pie en su pista, con las luces de aviso. Por un lado ya asoma la membrana del Enjambre.',f:g=>{
suelo(g,24,40,21,5);R(g,12,36,26,3,'#5a5a4a');franjas(g,12,37,26,2,2.4);
R(g,32,10,3,26,AR1);[14,20,26].forEach(y=>L(g,32,y,28,y+2,AR1,1));
PL(g,[[20,8],[26,14],[27,34],[17,34],[18,14]],'#8a8a78');PL(g,[[20,8],[26,14],[26,34],[22,34],[22,10]],'#6a6a5a');R(g,19,15,5,3,CRIS);R(g,19.6,15.4,2,1,'#e8f4fa');
PL(g,[[17,28],[12,36],[17,34]],'#5a5a4a');PL(g,[[27,28],[31,36],[27,34]],'#5a5a4a');R(g,14,36,2,1.6,AM);R(g,29,36,2,1.6,AM);
memb(g,6,38,5,4,2,.8);ojo(g,5,36,1.1);ojo(g,9,37,1.1);
[[37,8],[9,14]].forEach(([x,y])=>R(g,x,y,2.4,2.4,'#ffb547'))}}}},
nido:{n:'Colonia perdida',t:'NIDO',col:'#b07bff',ops:{
a:{n:'A · La cúpula tomada',d:'Una colonia que nadie defendió: la cúpula está rota y la membrana se sale por las grietas, con ojos y luz verde.',f:g=>{
suelo(g,24,38,21,6,['#4a3418','#5a4222','#2e2010','#6a5028']);cupula(g,24,36,15,1,'#6a8a98');
memb(g,24,28,10,7,1,1);memb(g,34,22,5,4,2,.8);E(g,24,37,16,3,ME3);ojos(g,[[20,28],[27,27],[23,32]],1.2);verde(g,33,21,1.6);
[[8,38,4,30],[40,38,45,32]].forEach(([a,b,c,d])=>L(g,a,b,c,d,ME,1.4));R(g,6,30,4,6,'#4a4a42')}},
b:{n:'B · La colmena de cera',d:'Sobre las casas caídas ha crecido una colmena de cera del Enjambre, con una boca oscura llena de ojos.',f:g=>{
suelo(g,24,40,21,5,['#4a3418','#5a4222','#2e2010','#6a5028']);R(g,4,32,10,8,'#4a4a42');R(g,36,33,8,7,'#4a4a42');
[[24,36,15,5],[24,30,13,5],[24,24,11,4.6],[24,18,8,4],[24,13,5,3]].forEach(([x,y,rx,ry],i)=>{E(g,x,y,rx,ry,i%2?'#b08038':'#8a5a28');E(g,x-rx*.25,y-ry*.3,rx*.55,ry*.4,i%2?'#d8a850':'#a87430')});
E(g,24,30,5,4,'#1a0c10');ojos(g,[[22,29.6],[26,29.6]],1);E(g,24,37,16,2.4,ME3);memb(g,10,38,4,2,1,.7);verde(g,24,10,1.4)}}}}};
const adaptados={
base:{n:'Colonia tomada',d:'Lo que era una colonia y ahora es del Enjambre: membrana sobre las casas, ojos en las ventanas y un nido en el tejado.',f:g=>{
roca2(g,24,34,19,TIERRA,2);R(g,10,18,28,14,'#4a4a42');R(g,10,18,28,2,'#6a6a5e');R(g,16,10,8,8,'#5a5a4e');R(g,30,13,6,6,'#5a5a4e');
[[12,22],[18,22],[24,26],[32,22],[18,13]].forEach(([x,y])=>{R(g,x,y,3,3,'#1a1014');R(g,x+.4,y+.8,1,1,OJ);R(g,x+1.6,y+.8,1,1,OJ)});
memb(g,30,30,8,4,1,.9);memb(g,14,30,6,3,3,.8);E(g,26,13,6,4,'#8a5a28');E(g,25,12,4,2.4,'#b08038');E(g,26,14,1.8,1.4,'#1a0c10');verde(g,34,9,1.4);
L(g,6,22,2,14,ME,1.4)}},
mercante:{n:'Nave colonial infestada',d:'Un transporte de colonos a la deriva, con capullos pegados al casco, membrana en las escotillas y luces de emergencia.',f:g=>{
R(g,3,22,6,10,'#4a4a42');R(g,1,24,3,2.4,'#ff6a4a');R(g,1,29,3,2.4,'#ff6a4a');
PL(g,[[8,16],[36,16],[44,22],[46,27],[44,32],[36,38],[8,38]],'#5a5a52');PL(g,[[8,16],[36,16],[43,22],[44,25],[8,25]],'#7a7a6e');[16,24,32].forEach(x=>L(g,x,17,x,37,'#3a3a34',1));
R(g,36,22,6,3,CRIS);[[11,28],[19,28],[27,28]].forEach(([x,y])=>R(g,x,y,3,3,'#ff6a4a'));
memb(g,22,34,7,3.4,1,.8);[[14,12],[30,40],[40,14]].forEach(([x,y])=>{E(g,x,y,3,4,SEDA2);E(g,x-.4,y-.4,2.4,3.2,SEDA);R(g,x-.4,y-1,1,2,VE)});
ojo(g,23,33,1.1)}},
patrulla:{n:'Control de cuarentena',d:'Corbetas grises de la Armada con la baliza roja de la cuarentena: buscan a los colonos que llevas.',f:g=>{
const n=(x,y,k)=>{PL(g,[[x-9*k,y-5*k],[x+5*k,y-5*k],[x+10*k,y],[x+5*k,y+5*k],[x-9*k,y+5*k]],AR2);PL(g,[[x-9*k,y-5*k],[x+5*k,y-5*k],[x+9*k,y-1*k],[x-9*k,y-1*k]],AR1);
R(g,x-7*k,y-.6*k,12*k,1.4*k,ARO);R(g,x-3*k,y-8*k,6*k,3*k,AR3);R(g,x-2*k,y-7.4*k,3*k,1.2*k,'#9fd8ff');C(g,x+1*k,y-8.6*k,1.6*k,'#ff3a2a');R(g,x-12*k,y-3*k,3*k,2*k,'#ff9a3c');R(g,x-12*k,y+1*k,3*k,2*k,'#ff9a3c')};
n(18,18,1.1);n(30,34,1.1);baliza(g,41,10,1.2);L(g,41,14,38,26,'#ff3a2a',1)}},
pecio:{n:'Restos entre el Enjambre',d:'Los restos de una nave, cubiertos de sacos de esporas verdes y con langostas del Enjambre posadas encima.',f:g=>{
PL(g,[[4,14],[22,18],[24,24],[20,30],[6,28],[2,20]],'#5a5e66');PL(g,[[4,14],[22,18],[23,21],[4,18]],'#7a7e88');R(g,9,21,2,2,'#2a2e38');R(g,14,22,2,2,'#2a2e38');
PL(g,[[26,26],[40,20],[46,26],[44,36],[30,38]],'#4e525c');PL(g,[[40,20],[46,26],[44,28],[38,23]],'#6a6e78');
[[20,32,4],[34,24,3.4],[12,14,2.6]].forEach(([x,y,r])=>{L(g,x,y+r,x-2,y+r+4,VE2,1);L(g,x,y+r,x+2,y+r+5,VE2,1);C(g,x,y,r+.8,VE2);C(g,x,y,r,'#5ac87a');C(g,x-r*.3,y-r*.3,r*.4,'#e8ffd0')});
PL(g,[[36,8],[28,4],[30,9]],'#b8a0e8');PL(g,[[37,8],[44,3],[43,9]],'#b8a0e8');E(g,37,10,2,4,Q1);R(g,36,8,2,1.2,OJ);
L(g,30,40,34,44,'#5a5e66',1.4)}}};
const lejanos={
lunacolmena:{n:'La luna-colmena a lo lejos',d:'Una luna de panal, morada y en sombra, con puntos de luz verde que laten. Siempre a lo lejos, como un aviso de adónde lleva el canto.',f:g=>{let s=29;const r=()=>{s=(s*9301+49297)%233280;return s/233280};
const cx=410,cy=78,R0=46;g.save();
const h=g.createRadialGradient(cx,cy,R0*.6,cx,cy,R0*2.2);h.addColorStop(0,'rgba(110,220,140,.16)');h.addColorStop(1,'rgba(80,200,120,0)');g.fillStyle=h;g.beginPath();g.arc(cx,cy,R0*2.2,0,7);g.fill();
g.globalAlpha=.5;g.beginPath();g.arc(cx,cy,R0,0,7);g.clip();g.fillStyle='#3a2048';g.fillRect(cx-R0,cy-R0,R0*2,R0*2);
for(let j=0;j<20;j++)for(let i=0;i<20;i++){const x=cx-R0+i*5+(j%2?2.5:0),y=cy-R0+j*4.4;g.fillStyle=(i+j)%3?'#4e2c5e':'#5e3870';g.beginPath();g.arc(x,y,1.9,0,7);g.fill()}
for(let i=0;i<14;i++){const a=r()*6.283,rr=r()*R0*.85,x=cx+Math.cos(a)*rr,y=cy+Math.sin(a)*rr;g.fillStyle='#7dff9a';g.fillRect(x-.6,y-.6,1.4,1.2)}
const sh=g.createRadialGradient(cx-20,cy-24,8,cx,cy,R0);sh.addColorStop(0,'rgba(0,0,0,0)');sh.addColorStop(.7,'rgba(0,0,0,.35)');sh.addColorStop(1,'rgba(0,0,0,.85)');g.fillStyle=sh;g.fillRect(cx-R0,cy-R0,R0*2,R0*2);g.restore();
g.save();g.globalAlpha=.35;g.strokeStyle='#7dff9a';g.lineWidth=.8;g.beginPath();g.arc(cx,cy,R0+7,3.5,5.6);g.stroke();g.globalAlpha=.2;g.beginPath();g.arc(cx,cy,R0+14,3.7,5.4);g.stroke();g.restore()}},
nube:{n:'La nube del Enjambre',d:'Un río de millones de bichos que cruza el cielo como una nube morada, con algún brillo amarillo de ojos.',f:g=>{let s=41;const r=()=>{s=(s*9301+49297)%233280;return s/233280},gau=()=>(r()+r()+r()-1.5)/1.5;
g.save();const P=t=>[30+t*300,210-t*120-Math.sin(t*5)*34];
for(let i=0;i<10;i++){const[x,y]=P(r()),rad=30+r()*40,h=g.createRadialGradient(x,y,0,x,y,rad);h.addColorStop(0,'rgba(110,60,170,.1)');h.addColorStop(1,'rgba(110,60,170,0)');g.fillStyle=h;g.fillRect(x-rad,y-rad,rad*2,rad*2)}
for(let i=0;i<2600;i++){const t=r(),[x,y]=P(t),w=10+Math.sin(t*3.14)*26,dx=gau()*w,dy=gau()*w*.6,d=Math.min(1,Math.hypot(dx,dy)/w);
g.fillStyle=r()<.03?`rgba(255,233,74,${.5-.3*d})`:`rgba(${150+r()*50|0},${110+r()*40|0},${220},${.32-.24*d})`;g.fillRect(x+dx,y+dy,.8,.8)}
g.restore()}}};
CAMPANAS.push({id:'enjambre',n:'El canto del Enjambre',col:'#b07bff',sectores:[s1,s2,s3],propios,adaptados,lejanos});
})();

(()=>{
const HB='#f4fbff',H1='#d8eef8',H2='#a8d4ea',H3='#6a9cbc',H4='#3e6888',H5='#22405c',GL='#7ddcf7',GL2='#e8fbff',
VI1='#e8dcff',VI2='#c79bff',VI3='#8a6ad8',VI4='#4e3a98',VI5='#2a2050',
OR='#c9a227',OR2='#ffd34d',OR3='#8a6a18',G1='#8a94a0',G2='#5a6470',G3='#3e4650',G4='#2a3038',ROSA='#ff7ab6',LUZ='#fff4c8';
const CRI=[H1,H2,H4,HB],CRV=[VI1,VI2,VI4,'#ffffff'],CRA=[H2,H3,H5,H1];
function cris(g,x,y,w,h,c=CRI,rot=0){g.save();g.translate(x,y);g.rotate(rot);const s=Math.min(w*1.1,h*.4);
PL(g,[[0,-h],[-w*.25,-h+s],[-w*.25,w*.2],[-w,0],[-w,-h+s]],c[0]);
PL(g,[[0,-h],[w*.4,-h+s],[w*.4,w*.25],[0,w*.45],[-w*.25,w*.2],[-w*.25,-h+s]],c[1]);
PL(g,[[0,-h],[w,-h+s],[w,0],[w*.4,w*.25],[w*.4,-h+s]],c[2]);
if(h>5)L(g,-w*.62,-h+s+.6,-w*.62,-.8,c[3],Math.max(.7,w*.22));g.restore()}
function luz(g,x,y,r,col=GL,halo){if(halo){C(g,x,y,r*1.7,halo)}C(g,x,y,r,col);C(g,x-r*.15,y-r*.15,r*.55,'#ffffff')}
function bruma(g,cs,c1='#c8dce6',c2='#8aa6b8',c3='#e8f4fa'){cs.forEach(([x,y,r])=>C(g,x,y+r*.25,r,c2));cs.forEach(([x,y,r])=>C(g,x,y,r*.92,c1));cs.forEach(([x,y,r])=>C(g,x-r*.25,y-r*.3,r*.45,c3))}
function figura(g,x,y,k,c1,c2,brillo){E(g,x,y-9*k,2.6*k,2.8*k,c1);PL(g,[[x-3.2*k,y-6*k],[x+3.2*k,y-6*k],[x+4.4*k,y+5*k],[x-4.4*k,y+5*k]],c1);
PL(g,[[x,y-6*k],[x+3.2*k,y-6*k],[x+4.4*k,y+5*k],[x,y+5*k]],c2);R(g,x-3*k,y+5*k,2*k,3*k,c2);R(g,x+1*k,y+5*k,2*k,3*k,c2);
R(g,x+3.6*k,y-3*k,2.6*k,3.6*k,brillo||OR2)}
const HIELO=['#6a8aa0','#9ab8c8','#44607a','#c8e0ec'],ROCAV=['#3a3450','#544a70','#241e36','#7a6a98'];
const planNiebla=g=>{C(g,24,26,16,'#4a6a82');g.save();g.beginPath();g.arc(24,26,16,0,7);g.clip();C(g,21,23,15,'#7aa0b8');C(g,19,21,11,'#a0c4d6');
E(g,16,13,12,4,'#e8f4fa');E(g,24,40,16,3,'#c8dce6');[[30,22,2.4],[18,30,1.8],[28,33,1.5]].forEach(([x,y,r])=>{C(g,x,y,r,'#5a7e96');A(g,x,y,r,3.4,5.8,'#c8e0ec',1)});
C(g,34,35,14,'rgba(10,20,34,.5)');g.restore();
bruma(g,[[5,27,4],[11,25,5],[18,27,4.4],[25,24.5,4.6],[32,26.5,4.4],[39,25,4.8],[44,27,3.4]]);bruma(g,[[29,9,3],[34,8,3.6],[39,10,2.6]]);
luz(g,14,25,1.5,OR2);luz(g,33,25.5,1.5,GL);luz(g,37,8.5,1.1,GL);R(g,8,40,1.4,1.4,H2);R(g,42,40,1.2,1.2,H2)};
const planCristal=g=>{C(g,24,26,15,'#2e5a7a');g.save();g.beginPath();g.arc(24,26,15,0,7);g.clip();
PL(g,[[8,20],[20,9],[28,18],[18,28]],'#8ac0dc');PL(g,[[20,9],[34,10],[28,18]],'#b8e0f0');PL(g,[[28,18],[34,10],[40,22],[32,30]],'#5a92b4');PL(g,[[8,20],[18,28],[12,38]],'#6aa4c4');
PL(g,[[18,28],[32,30],[26,42],[12,38]],'#4a7c9c');PL(g,[[32,30],[40,22],[40,36],[26,42]],'#2a4a68');L(g,20,9,18,28,'#e8fbff',.8);L(g,18,28,32,30,'#c8ecf8',.7);g.restore();
cris(g,12,15,2.6,10,CRI,-.7);cris(g,21,12,2.2,9,CRI,-.15);cris(g,36,14,2.4,9,CRA,.6);cris(g,39,33,2,7,CRA,2.1);
L(g,6,4,6,10,'#ffffff',1);L(g,3,7,9,7,'#ffffff',1);C(g,6,7,1,'#ffffff');R(g,42,6,1.4,1.4,GL)};
const planArchivo=g=>{C(g,24,25,16,'#2a2246');g.save();g.beginPath();g.arc(24,25,16,0,7);g.clip();C(g,21,22,15,'#3e3266');C(g,18,19,10,'#4e4280');
[14,20,26,32,38].forEach((y,i)=>{R(g,4,y,40,1.4,'#1a1430');for(let x=6+i%2*3;x<44;x+=5)R(g,x,y-3.6,3,3.4,(x+i)%3?'#6a5aa8':'#9a8ad8')});
[[13,16.4],[27,22.4],[19,28.4],[34,34.4],[24,10.4]].forEach(([x,y])=>R(g,x,y,1.6,1.8,VI2));C(g,34,34,14,'rgba(8,4,20,.5)');g.restore();
g.save();g.strokeStyle='#8a7ac8';g.lineWidth=1.4;g.beginPath();g.ellipse(24,27,22,5,-.18,.1,3.04);g.stroke();g.restore();
[[5,29],[12,31],[21,32],[30,30.5],[39,27.5],[44,24]].forEach(([x,y],i)=>{R(g,x-1.2,y-1.4,2.4,2.8,i%2?VI2:GL);R(g,x-.4,y-.8,.8,1.6,'#ffffff')})};
const faroA=g=>{g.globalAlpha=.5;PL(g,[[50,16],[95,0],[95,42],[50,30]],'#fff0b0');g.globalAlpha=1;g.globalAlpha=.75;PL(g,[[50,20],[95,13],[95,28],[50,26]],'#fffbe6');g.globalAlpha=1;
PL(g,[[22,84],[58,84],[46,38],[34,38]],H4);PL(g,[[22,84],[40,84],[40,38],[34,38]],H2);PL(g,[[30,84],[40,84],[40,38],[37,38]],H1);
[50,62,74].forEach(y=>L(g,23+(84-y)*.24,y,57-(84-y)*.24,y,H5,1.4));L(g,28,80,36,44,HB,1.6);
cris(g,20,86,5,18,CRI,-.35);cris(g,60,86,5,16,CRA,.35);cris(g,29,88,4,12,CRI,-.1);cris(g,52,88,4,11,CRA,.15);
R(g,30,34,20,5,G3);C(g,40,22,15,'#3a4a64');C(g,40,22,12.5,'#c8ecf8');A(g,40,22,9.5,0,7,'#8ac4e0',1.6);A(g,40,22,6.5,0,7,'#8ac4e0',1.4);C(g,40,22,4.5,'#fff4b0');C(g,39,21,2.2,'#ffffff');
PL(g,[[28,10],[40,3],[52,10]],G3);R(g,39,0,2,4,G1);
bruma(g,[[6,84],[16,88],[30,91],[46,90],[60,91],[74,88],[86,85],[92,90]].map(([x,y],i)=>[x,y,7+i%3]));luz(g,14,82,1.8,OR2);luz(g,80,83,1.8,GL)};
const faroB=g=>{
g.globalAlpha=.5;PL(g,[[52,34],[94,4],[95,30],[60,46]],'#fff0b0');g.globalAlpha=1;
A(g,48,48,42,3.5,4.6,'#8ab0c8',2.4);A(g,48,48,42,4.75,5.0,'#8ab0c8',2.4);PL(g,[[60,4],[67,8],[59,10]],'#8ab0c8');
for(let i=0;i<12;i++){const a=i/12*6.283;L(g,48+Math.cos(a)*22,46+Math.sin(a)*22,48+Math.cos(a)*31,46+Math.sin(a)*31,G2,3)}
C(g,48,46,28,'#2a3a52');C(g,48,46,25,'#4a6a8a');C(g,48,46,23,'#a8dcf0');C(g,45,43,19,'#c8ecf8');
[19,14,9].forEach((r,i)=>A(g,48,46,r,0,7,i%2?'#e8fbff':'#7ab8d8',1.6));C(g,48,46,6.5,OR2);C(g,48,46,4.5,'#fff4b0');C(g,46,44,2.4,'#ffffff');
PL(g,[[30,30],[38,24],[34,34]],'#ffffff');
bruma(g,[[4,74],[14,70],[26,74],[38,70],[50,74],[62,70],[74,74],[86,70],[94,76],[10,86],[30,86],[50,86],[70,86],[88,86]].map(([x,y],i)=>[x,y,8+i%3*2]));
luz(g,20,72,2,OR2);luz(g,66,73,2,GL);luz(g,44,84,1.6,GL)};
const faroC=g=>{
g.globalAlpha=.5;PL(g,[[64,40],[95,26],[95,56],[66,50]],'#fff0b0');g.globalAlpha=1;
PL(g,[[8,60],[16,30],[30,14],[46,6],[60,16],[72,12],[84,34],[80,62],[66,80],[40,86],[20,80]],H4);
PL(g,[[8,60],[16,30],[30,14],[46,6],[52,30],[38,44],[24,62]],H2);PL(g,[[16,30],[30,14],[46,6],[40,22],[26,32]],H1);PL(g,[[52,30],[60,16],[72,12],[84,34],[66,44]],H3);
PL(g,[[24,62],[38,44],[52,30],[66,44],[80,62],[66,80],[40,86],[20,80]],'#4e7898');L(g,22,36,14,56,HB,1.8);L(g,34,18,28,26,HB,1.4);
C(g,46,48,15,'#6aa0c0');C(g,46,48,12,'#c8ecf8');A(g,46,48,8.5,0,7,'#8ac4e0',1.4);C(g,46,48,5.6,'#fff4b0');C(g,45,47,2.6,'#ffffff');
[[46,48,30,74],[46,48,66,44],[46,48,58,24],[46,48,22,56],[46,48,52,80]].forEach(([a,b,c,d])=>{L(g,a,b,c,d,'#ffe9a0',2);L(g,a,b,c,d,'#ffffff',.8)});
bruma(g,[[4,82],[14,86],[24,90],[70,88],[82,86],[92,82]].map(([x,y],i)=>[x,y,6+i%2*2]));bruma(g,[[78,8],[86,6],[92,10]].map(([x,y])=>[x,y,4.5]));
cris(g,88,72,2.6,8,CRI,.5);cris(g,6,24,2.4,8,CRI,-.5)};
function corbeta(g,x,y,k,cristal){g.save();g.translate(x,y);g.scale(k,k);
R(g,-44,-14,8,8,'#ffb547');R(g,-44,4,8,8,'#ffb547');R(g,-47,-12,4,4,'#fff0c0');R(g,-47,6,4,4,'#fff0c0');
PL(g,[[-38,-20],[18,-20],[44,0],[18,18],[-38,18]],G3);PL(g,[[-36,-17],[16,-17],[40,0],[16,15],[-36,15]],G2);PL(g,[[-36,-17],[16,-17],[38,-2],[-36,-2]],G1);
R(g,-36,3,52,3,OR);PL(g,[[16,3],[38,3],[34,6],[16,6]],OR);[-28,-18,-8,2].forEach(x=>{R(g,x,8,4,3,'#1a1e26');R(g,x+.8,8.6,2.4,1.8,'#9ff0ff')});
R(g,-24,-28,26,10,G2);R(g,-24,-28,26,2.4,G1);R(g,-18,-24,16,3,'#2a3a48');[-16,-10,-4].forEach(x=>R(g,x,-23.6,3,2,'#9ff0ff'));
L(g,-16,-28,-22,-40,'#9aa3b4',1.6);L(g,-6,-28,2,-42,'#9aa3b4',1.6);C(g,-22,-40,2,OR2);C(g,2,-42,2,'#ff6a4a');
if(cristal){cris(g,-32,-17,5,16,CRI,-.35);cris(g,-14,-17,4.4,14,CRV,.05);cris(g,6,-16,4,12,CRA,.45);cris(g,-26,17,4.6,14,CRI,3.0);cris(g,-6,17,4.4,13,CRV,3.2);cris(g,12,15,3.6,10,CRA,3.5);
L(g,-30,0,30,0,H2,1.4);C(g,36,-4,6.5,OR);C(g,36,-4,5,'#3a4a64');C(g,36,-4,3.8,GL);C(g,35,-5,1.8,'#ffffff');L(g,40,0,44,10,OR,1.2)}
else{R(g,22,14,4,6,G3);E(g,24,22,10,4,OR3);E(g,24,21,9,3,OR);E(g,24,21,5,1.6,OR2)}
g.restore()}
const venn1A=g=>{g.globalAlpha=.45;PL(g,[[66,58],[82,58],[88,80],[60,80]],GL);g.globalAlpha=1;roca2(g,74,84,8,HIELO,2);corbeta(g,48,38,1,0);
cris(g,10,82,3,9,CRI,-.4);cris(g,30,88,2.4,7,CRI,.3)};
const venn1B=g=>{
roca2(g,48,64,32,HIELO,4);PL(g,[[30,60],[46,70],[58,62],[66,76]],'#2a4058');[[30,60],[46,70],[58,62]].forEach(([x,y])=>cris(g,x,y,3,8,CRI,-.2));
L(g,40,46,47,6,G1,3);L(g,56,46,49,6,G1,3);[16,26,36].forEach(y=>L(g,40+(46-y)*.175,y,56-(46-y)*.175,y,G2,2));
L(g,42,36,54,26,G3,1.6);L(g,54,36,42,26,G3,1.6);R(g,44,2,8,6,G3);R(g,44,2,8,2,OR);L(g,48,8,48,58,'#c8ccd4',2.4);PL(g,[[45,56],[51,56],[48,64]],OR2);
R(g,62,38,22,12,G2);R(g,62,38,22,3,G1);R(g,62,46,22,2,OR);[65,71,77].forEach(x=>R(g,x,41.5,3,3,'#9ff0ff'));
E(g,22,46,11,7,G2);E(g,20,44,8,4,G1);R(g,11,46,22,4,G3);R(g,14,47,3,2,'#ffd34d');R(g,24,47,3,2,'#ffd34d');
L(g,82,38,82,20,'#9aa3b4',1.4);PL(g,[[82,20],[94,23],[82,27]],OR);
[[64,52],[72,54]].forEach(([x,y])=>{R(g,x,y,7,6,'#6a6250');R(g,x+2,y+1.5,3,3,GL)});
luz(g,12,40,1.8,OR2);luz(g,86,48,1.6,OR2);bruma(g,[[4,90],[14,92],[82,92],[92,90]].map(([x,y])=>[x,y,5]))};
const venn1C=g=>{
corbeta(g,56,24,.72,0);g.globalAlpha=.42;PL(g,[[66,40],[78,40],[60,70],[24,70]],GL);g.globalAlpha=1;
cris(g,38,90,10,32,CRI,-.12);cris(g,24,90,5,14,CRI,-.5);cris(g,52,90,5,12,CRA,.5);luz(g,36,70,3,GL);
[16,28,40,52,60].forEach((x,i)=>L(g,x,54+(i%2)*2,x+(i<2?-2:2),92,OR,1.8));L(g,14,56,62,54,OR2,2.4);L(g,12,92,64,92,OR,2.4);L(g,38,54,38,46,OR,1.6);L(g,30,46,48,46,OR,1.6);
bruma(g,[[74,82],[84,86],[92,80]].map(([x,y])=>[x,y,6]));bruma(g,[[4,30],[10,26],[16,31]].map(([x,y])=>[x,y,5]));luz(g,10,28,1.6,OR2)};
const BOCA=[ROSA,GL,OR2];
function cantor(g,x,y,w,h,col,rot=0,c=CRI){cris(g,x,y,w,h,c,rot);g.save();g.translate(x,y);g.rotate(rot);E(g,0,-h*.42,w*.42,w*.7,'#1e2a40');E(g,0,-h*.42,w*.3,w*.5,col);E(g,-w*.08,-h*.46,w*.13,w*.22,'#ffffff');g.restore()}
const ondas=(g,x,y,r,col,a0,a1)=>{A(g,x,y,r,a0,a1,col,2.2);A(g,x,y,r+5,a0+.15,a1-.15,col,2)};
const coroA=g=>{
g.save();g.strokeStyle='#5a8ab0';g.lineWidth=2.2;g.beginPath();g.ellipse(48,52,38,20,0,0,7);g.stroke();g.restore();
L(g,48,26,20,64,'#8ab8d8',1.4);L(g,20,64,76,64,'#8ab8d8',1.4);L(g,76,64,48,26,'#8ab8d8',1.4);luz(g,48,52,6,GL2,'#4a7aa0');
cantor(g,48,38,8,30,BOCA[1]);cantor(g,20,78,7,24,BOCA[0],-.25);cantor(g,76,78,7,24,BOCA[2],.25,CRA);
ondas(g,48,26,9,GL,3.6,5.8);ondas(g,14,62,8,ROSA,3.2,4.9);ondas(g,82,62,8,OR2,4.5,6.2);[[6,10],[90,20],[86,92],[4,92]].forEach(([x,y])=>R(g,x,y,1.6,1.6,H2))};
const coroB=g=>{
g.save();g.beginPath();g.moveTo(2,40);g.arc(48,40,46,0,Math.PI);g.closePath();g.fillStyle='#3a3450';g.fill();g.beginPath();g.moveTo(10,40);g.arc(48,40,38,0,Math.PI);g.closePath();g.fillStyle='#1a2236';g.fill();g.restore();
PL(g,[[2,40],[10,40],[14,60],[6,58]],'#544a70');A(g,48,40,42,.2,2.9,'#6a5e88',2.6);
for(let i=1;i<12;i++){const a=i/12*Math.PI,x=48+Math.cos(a)*37,y=40+Math.sin(a)*37;cris(g,x,y,3,8,i%2?CRI:CRA,a-Math.PI/2)}
[[54,3],[66,4],[74,5]].forEach(([y,i])=>R(g,48-(80-y)*.7,y,(80-y)*1.4,2,'#2e3a54'));
cantor(g,28,64,7,24,BOCA[0],-.2);cantor(g,48,62,8,32,BOCA[1]);cantor(g,68,64,7,24,BOCA[2],.2,CRA);
ondas(g,48,26,10,GL,3.7,5.7);ondas(g,48,26,20,'#5a8ab0',3.9,5.5);[[16,16,ROSA],[80,14,OR2],[48,6,GL]].forEach(([x,y,c])=>PL(g,[[x,y-3],[x+2,y],[x,y+3],[x-2,y]],c))};
const coroC=g=>{
roca2(g,48,84,40,['#3a3450','#544a70','#241e36','#7a6a98'],3);
[[12,20,CRA],[22,34,CRI],[32,50,CRI],[42,64,CRI],[54,70,CRI],[64,54,CRA],[74,40,CRI],[84,26,CRA]].forEach(([x,h,c])=>{PL(g,[[x-4.4,82],[x-4.4,82-h],[x,86-h-4],[x+4.4,82-h],[x+4.4,82]],c[2]);PL(g,[[x-4.4,82],[x-4.4,82-h],[x,86-h-4],[x,82]],c[0]);L(g,x-2.8,80,x-2.8,84-h,c[3],1.2);
R(g,x-4.4,78-h*.35,8.8,1.6,c[2])});
[[32,50,ROSA],[54,70,GL],[74,40,OR2]].forEach(([x,h,col])=>{E(g,x,82-h+12,3,4.6,'#1e2a40');E(g,x,82-h+12,2.1,3.4,col);R(g,x-1,82-h+10,1,1.4,'#ffffff')});
[[30,18,ROSA],[52,6,GL],[76,22,OR2],[40,10,ROSA],[66,12,OR2]].forEach(([x,y,c])=>PL(g,[[x,y-3],[x+2.4,y],[x,y+3],[x-2.4,y]],c))};
const espejoA=g=>{
E(g,48,48,30,40,'#3a4a64');for(let i=0;i<10;i++){const a=i/10*6.283-1.57;cris(g,48+Math.cos(a)*30,48+Math.sin(a)*40,3,9,i%2?CRI:CRA,a+1.57)}
E(g,48,48,25,35,'#8ac0dc');E(g,46,46,22,32,'#a8d8ee');E(g,46,46,18,28,'#c8ecf8');
g.save();g.translate(50,52);g.scale(-1,1);PL(g,[[-6,-6],[2,-20],[8,-20],[4,-6]],'#3a6a90');PL(g,[[-6,6],[2,20],[8,20],[4,6]],'#2a5070');PL(g,[[-14,0],[-8,-7],[12,-5],[18,0],[12,5],[-8,7]],'#5a8ab0');PL(g,[[-14,0],[-8,-7],[12,-5],[18,0]],'#8abede');R(g,2,-2.4,7,4.8,'#1e3a56');R(g,3,-2,3,2,GL);R(g,-18,-5,5,3.4,GL);R(g,-18,1.6,5,3.4,GL);g.restore();
L(g,30,30,40,20,'#ffffff',2.4);L(g,30,40,46,22,'#ffffff',1.2);L(g,58,78,66,68,'#ffffff',1.4);
PL(g,[[40,86],[56,86],[52,94],[44,94]],'#3a4a64');cris(g,48,94,4,8,CRI)};
const espejoB=g=>{
PL(g,[[2,94],[2,30],[14,12],[30,18],[40,4],[56,4],[66,16],[82,10],[94,28],[94,94]],H3);PL(g,[[2,94],[2,30],[14,12],[30,18],[40,4],[48,4],[34,46],[20,94]],H2);PL(g,[[14,12],[30,18],[40,4],[34,26]],H1);PL(g,[[66,16],[82,10],[94,28],[94,94],[76,94]],H4);
L(g,8,40,10,80,HB,1.8);L(g,22,22,18,40,HB,1.4);
g.save();g.beginPath();g.moveTo(26,94);g.lineTo(26,50);g.arc(48,50,22,Math.PI,0);g.lineTo(70,94);g.closePath();g.fillStyle='#1e3a56';g.fill();g.beginPath();g.moveTo(30,94);g.lineTo(30,50);g.arc(48,50,18,Math.PI,0);g.lineTo(66,94);g.closePath();g.fillStyle='#0e1a2c';g.fill();g.restore();
A(g,48,50,20,Math.PI,0,'#c8ecf8',1.6);
figura(g,60,82,1.1,'#2e5070','#24405a',H3);figura(g,36,82,1.1,'#2e5070','#24405a',H3);figura(g,48,80,1.6,'#a8dcf0','#6aa4c8',GL);
luz(g,48,32,2.2,GL)};
const espejoC=g=>{
g.globalAlpha=.6;PL(g,[[0,38],[22,42],[20,48],[0,46]],'#ffffff');g.globalAlpha=1;
PL(g,[[6,88],[40,8],[45,88]],H5);PL(g,[[6,88],[40,8],[32,88]],H4);PL(g,[[6,88],[40,8],[12,88]],H2);L(g,14,80,36,22,H1,1.4);L(g,40,8,45,88,H5,1.4);
PL(g,[[52,88],[57,8],[92,88]],H5);PL(g,[[57,8],[72,88],[52,88]],H3);L(g,57,8,52,88,H2,1.4);
figura(g,28,70,1.6,'#f4fbff','#b8ecff',GL);luz(g,28,48,2.2,GL);figura(g,66,72,1.6,'#4a6a88','#3a5470','#4a6a88');
g.globalAlpha=.65;PL(g,[[74,40],[95,30],[95,37],[77,47]],GL);PL(g,[[80,56],[95,58],[95,65],[83,63]],ROSA);g.globalAlpha=1;
[[48,30],[49,60],[47,80]].forEach(([x,y],i)=>cris(g,x,y,1.8,5,CRI,i-1))};
function anillo(g,cx,cy,rx,ry,rot,n,c1,c2){g.save();g.translate(cx,cy);g.rotate(rot);g.strokeStyle=c2;g.lineWidth=2.6;g.beginPath();g.ellipse(0,0,rx,ry,0,0,7);g.stroke();
for(let k=0;k<n;k++){const a=k/n*6.283,x=Math.cos(a)*rx,y=Math.sin(a)*ry;R(g,x-2.4,y-3,4.8,6,c1);R(g,x-2.4,y-3,4.8,1.2,'#ffffff');R(g,x-.6,y-1.4,1.2,3,k%3?c2:GL)}g.restore()}
const archA=g=>{C(g,48,48,40,'#141a2e');C(g,48,48,32,'#1e2840');
anillo(g,48,48,42,16,-.35,12,H2,H4);anillo(g,48,48,30,30,0,10,VI2,VI4);anillo(g,48,48,22,10,.6,8,H1,H3);
for(let k=0;k<6;k++){const a=k/6*6.283+.3;cris(g,48+Math.cos(a)*11,48+Math.sin(a)*11,2.4,8,k%2?CRI:CRV,a+1.57)}
C(g,48,48,10,'#9aa8d8');C(g,48,48,8,GL);C(g,48,48,5,'#e8fbff');C(g,47,47,2.6,'#ffffff')};
const archB=g=>{
roca2(g,48,52,44,['#3a3844','#56525e','#26242e','#76727e'],6);
g.save();g.beginPath();g.ellipse(50,50,30,24,-.2,0,7);g.fillStyle='#1a1430';g.fill();g.clip();E(g,50,58,30,16,'#2a2050');
for(let i=0;i<18;i++){const a=i/18*6.283,x=50+Math.cos(a)*28,y=50+Math.sin(a)*22;cris(g,x,y,4,12,i%3?CRV:CRI,a-1.57)}
luz(g,50,50,7,VI2,'#4e3a98');C(g,50,50,4,'#ffffff');g.restore();
[0,1,2,3,4,5,6,7].map(i=>{const a=i/8*6.283+.4;return[50+Math.cos(a)*36,52+Math.sin(a)*29]}).forEach(([x,y],i)=>{R(g,x-2.4,y-3,4.8,6,'#24202e');R(g,x-1.2,y-2,2.4,4,i%2?VI2:GL)});
cris(g,6,90,2.6,8,CRV,-.5);cris(g,92,10,2.4,8,CRV,.7)};
const archC=g=>{
PL(g,[[22,92],[74,92],[66,16],[30,16]],'#1e1a34');PL(g,[[22,92],[48,92],[48,16],[30,16]],'#2a2448');
for(let y=24;y<90;y+=11){const w=22+(y-16)*.32;R(g,48-w,y,w*2,2.4,'#5a4a98');for(let x=48-w+2;x<48+w-3;x+=4.6)R(g,x,y-7.6,3.4,7.4,((x*7+y)|0)%3?(x<48?'#8a7ac8':'#5e50a0'):(x<48?H2:H3));
R(g,48-w+3+((y*3)%17),y-6,1.6,4,VI1)}
g.save();g.strokeStyle='#c79bff';g.lineWidth=2.4;g.beginPath();g.ellipse(48,54,40,9,-.15,.15,3.0);g.stroke();g.restore();[[10,56],[28,62],[50,63],[72,60],[86,52]].forEach(([x,y],i)=>{R(g,x-2,y-2.6,4,5.2,i%2?VI1:GL);R(g,x-.6,y-1.4,1.2,2.8,'#ffffff')});
cris(g,48,16,7,14,CRV);luz(g,48,8,5,VI2,'#4e3a98');C(g,48,8,2.4,'#ffffff');PL(g,[[26,16],[70,16],[66,12],[30,12]],'#3a3264')};
const venn3A=g=>{
roca2(g,48,70,32,ROCAV,2);[[22,70,5,22],[34,62,6,28],[50,58,5,20],[64,66,6,24],[76,72,4,14]].forEach(([x,y,w,h],i)=>cris(g,x,y,w,h,i%2?CRV:CRI,(i-2)*.2));
L(g,46,30,40,50,G3,3);L(g,74,30,80,52,G3,3);R(g,38,48,6,4,OR3);R(g,78,50,6,4,OR3);R(g,40,10,40,22,G2);R(g,40,10,40,4,G1);R(g,40,26,40,3,OR);[44,52,60,68].forEach(x=>{R(g,x,16,5,4,'#1a1e26');R(g,x+1,17,3,2,'#9ff0ff')});R(g,76,4,4,8,G3);R(g,46,4,8,6,G3);
L(g,46,32,40,40,G1,3);R(g,36,38,8,6,G3);L(g,38,44,30,56,'#ff5a7a',2.4);L(g,38,44,30,56,'#ffffff',.8);[[28,56],[32,58],[26,52]].forEach(([x,y])=>R(g,x,y,1.6,1.6,OR2));
[[84,40],[84,46],[84,52]].forEach(([x,y],i)=>{PL(g,[[x-8,y],[x+6,y-2],[x+8,y+3],[x-6,y+5]],i%2?H2:VI2);L(g,x-6,y+1,x+4,y-1,'#ffffff',.8)});
L(g,20,8,20,36,'#9aa3b4',1.4);PL(g,[[20,8],[32,11],[20,15]],OR)};
const venn3B=g=>{
PL(g,[[6,92],[6,8],[90,8],[90,92]],'#1e1a34');PL(g,[[6,92],[6,8],[48,8],[48,92]],'#2a2448');
[22,40,58,76].forEach((y,j)=>{R(g,6,y,84,3,'#5a4a98');for(let x=9,k=0;x<86;x+=7,k++){const roto=(k*3+j*5)%7<2;
if(roto){R(g,x,y-12,5,12,'#0e0a18');L(g,x,y-12,x+5,y-6,'#3a3264',.8)}else{R(g,x,y-12,5,12,x<48?'#8a7ac8':'#5e50a0');R(g,x+1,y-11,1.4,9,(k+j)%3?VI1:GL)}}});
L(g,62,92,62,12,G1,2.4);L(g,84,92,84,12,G1,2.4);[30,50,70].forEach(y=>L(g,62,y,84,y,G1,2));L(g,62,30,84,50,G2,1.4);L(g,62,50,84,70,G2,1.4);
R(g,58,6,30,6,G2);R(g,58,6,30,2,OR);L(g,74,6,74,0,'#9aa3b4',1);
[[14,82,'#6a6250'],[26,84,'#5a5446'],[18,74,'#6a6250']].forEach(([x,y,c])=>{R(g,x,y,10,8,c);R(g,x,y,10,2,OR);R(g,x+3,y+3,4,3,VI2)});
L(g,42,92,42,60,'#9aa3b4',1.4);PL(g,[[42,60],[56,64],[42,68]],OR);R(g,46,63,3,2,'#2a3038')};
const venn3C=g=>{
corbeta(g,48,50,1,1);[[10,12],[86,18],[84,86],[14,84]].forEach(([x,y],i)=>cris(g,x,y,2.2,6,i%2?CRV:CRI,i));luz(g,8,12,1.6,VI2)};
const pruebaA=g=>{
roca2(g,24,40,11,HIELO,1);g.save();g.strokeStyle='#5a8ab0';g.lineWidth=1.4;g.beginPath();g.ellipse(24,26,20,7,-.15,0,7);g.stroke();g.restore();
cris(g,24,38,8,32,CRI);E(g,24,22,3.4,3.4,'#1e2a40');luz(g,24,22,2.4,GL);
[[5,28,ROSA],[42,22,OR2],[30,32,VI2]].forEach(([x,y,c])=>{PL(g,[[x,y-3.4],[x+2.6,y],[x,y+3.4],[x-2.6,y]],c);R(g,x-.6,y-1.4,1,1.6,'#ffffff')})};
const pruebaB=g=>{
roca2(g,24,28,21,HIELO,5);g.save();g.beginPath();g.moveTo(15,42);g.lineTo(15,24);g.arc(24,24,9,Math.PI,0);g.lineTo(33,42);g.closePath();g.fillStyle='#1e3450';g.fill();
g.beginPath();g.moveTo(18,42);g.lineTo(18,24);g.arc(24,24,6,Math.PI,0);g.lineTo(30,42);g.closePath();g.fillStyle=GL;g.fill();g.restore();R(g,21,26,6,16,'#c8f6ff');figura(g,24,34,.7,'#1e3450','#1e3450','#1e3450');
cris(g,7,45,3.6,24,CRI,-.08);cris(g,41,45,3.6,24,CRA,.08);g.globalAlpha=.45;PL(g,[[18,42],[30,42],[36,47],[12,47]],GL);g.globalAlpha=1;luz(g,24,11,1.4,GL)};
const memoriaA=g=>{
g.globalAlpha=.42;PL(g,[[22,30],[26,30],[42,3],[6,3]],VI1);g.globalAlpha=1;
figura(g,24,15,1.05,'#3a2a6a','#2a1e50',OR2);
roca2(g,24,42,10,ROCAV,2);cris(g,24,40,5,12,CRV);cris(g,16,42,3,8,CRV,-.4);cris(g,32,42,3,8,CRV,.4);luz(g,24,31,1.6,VI2)};
const memoriaB=g=>{
C(g,24,22,15,'#3a2a6a');C(g,24,22,13,'#6a52b8');C(g,22,20,10,'#8a72d0');figura(g,24,24,.95,'#2a1e50','#1e1640','#2a1e50');PL(g,[[13,15],[17,10],[16,17]],'#e8dcff');
PL(g,[[16,38],[32,38],[28,44],[20,44]],'#3a3264');R(g,22,36,4,3,'#5a4a98');
[[4,10,'#ff4d6d'],[44,12,'#7dff9a'],[44,32,'#7ddcf7'],[4,34,OR2]].forEach(([x,y,c])=>{R(g,x-2.4,y-3,4.8,6,c);R(g,x-1.6,y-2.2,1.4,2,'#ffffff')})};
const baseV=g=>{
roca2(g,24,32,20,HIELO,2);[[12,30],[34,32],[20,38]].forEach(([x,y])=>cris(g,x,y,2.4,7,CRI));
E(g,16,22,8,6,G2);E(g,15,20,6,3.6,G1);R(g,8,22,16,4,G3);R(g,10,23,2,2,'#9ff0ff');R(g,18,23,2,2,'#9ff0ff');
R(g,26,14,14,12,G2);R(g,26,14,14,2,G1);R(g,26,22,14,2,OR);R(g,29,17,2,2,'#ff4d6d');R(g,34,17,2,2,'#ffb547');
L(g,38,14,38,3,'#9aa3b4',1);PL(g,[[38,3],[46,5],[38,8]],OR);
R(g,22,27,5,4,'#6a6250');R(g,23,28,3,2,GL);g.globalAlpha=.45;PL(g,[[10,18],[2,4],[8,2]],LUZ);g.globalAlpha=1;R(g,9,17,3,3,OR2)};
const mercanteV=g=>{
R(g,0,20,4,4,'#ffb547');R(g,0,28,4,4,'#ffb547');PL(g,[[4,16],[34,16],[46,26],[34,36],[4,36]],G3);PL(g,[[5,17],[33,17],[43,25],[5,25]],G1);R(g,5,25,38,2,OR);
[[8,GL],[16,VI2],[24,GL]].forEach(([x,c])=>{R(g,x,18,6,6,'#2a3a48');PL(g,[[x+3,18.6],[x+5,21],[x+3,23.4],[x+1,21]],c)});
[9,15,21,27].forEach(x=>R(g,x,29,3,3,'#9ff0ff'));R(g,12,10,14,6,G2);R(g,12,10,14,1.6,G1);R(g,15,12,8,2,'#9ff0ff');L(g,22,10,26,4,'#9aa3b4',1);C(g,26,4,1.4,OR2);
R(g,34,24,6,2,'#5ce1ff');E(g,36,38,4,1.6,OR)};
const pecioV=g=>{
PL(g,[[4,24],[22,14],[34,18],[40,30],[28,38],[10,36]],G2);PL(g,[[4,24],[22,14],[34,18],[30,24],[8,28]],G1);R(g,12,24,22,2,OR);[[14,30],[22,30]].forEach(([x,y])=>R(g,x,y,3,3,'#1a1e26'));
L(g,26,16,30,10,'#9aa3b4',1);cris(g,20,40,4,22,CRI,-.25);cris(g,34,38,3,14,CRA,.5);cris(g,10,40,2.4,9,CRI,-.7);
C(g,30,26,2.6,'#ff7a2a');C(g,30,26,1.4,'#ffd34d');[[40,10],[6,10],[44,40]].forEach(([x,y])=>R(g,x,y,2,1.6,G1))};
function muro(g){let s=29;const r=()=>{s=(s*9301+49297)%233280;return s/233280};g.save();
for(let i=0;i<34;i++){const t=i/33,x=170+t*360+(r()-.5)*40,y=300-t*120-r()*60,rad=50+r()*60,h=g.createRadialGradient(x,y,0,x,y,rad);h.addColorStop(0,`rgba(${150+r()*30|0},${180+r()*20|0},210,.13)`);h.addColorStop(1,'rgba(150,180,210,0)');g.fillStyle=h;g.fillRect(x-rad,y-rad,rad*2,rad*2)}
for(let i=0;i<40;i++){const t=r(),x=200+t*320,y=260-t*130+(r()-.5)*22,rad=12+r()*20,h=g.createRadialGradient(x,y,0,x,y,rad);h.addColorStop(0,'rgba(210,230,240,.10)');h.addColorStop(1,'rgba(210,230,240,0)');g.fillStyle=h;g.fillRect(x-rad,y-rad,rad*2,rad*2)}
for(let i=0;i<9;i++){const t=r(),x=260+t*240,y=270-t*110+r()*30,col=r()<.4?'255,220,140':'125,220,247',h=g.createRadialGradient(x,y,0,x,y,9);h.addColorStop(0,`rgba(${col},.55)`);h.addColorStop(1,`rgba(${col},0)`);g.fillStyle=h;g.fillRect(x-9,y-9,18,18);g.fillStyle=`rgba(${col},.8)`;g.fillRect(x-.5,y-.5,1.2,1.2)}
g.restore()}
function granCristal(g){let s=41;const r=()=>{s=(s*9301+49297)%233280;return s/233280};const cx=400,cy=96;g.save();
const h=g.createRadialGradient(cx,cy,0,cx,cy,120);h.addColorStop(0,'rgba(170,220,245,.16)');h.addColorStop(1,'rgba(170,220,245,0)');g.fillStyle=h;g.fillRect(cx-120,cy-120,240,240);
g.translate(cx,cy);g.rotate(.35);const cara=(pts,a,col='200,235,250')=>{g.fillStyle=`rgba(${col},${a})`;g.beginPath();pts.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.fill()};
cara([[0,-86],[-26,-50],[-26,50],[0,70]],.2);cara([[0,-86],[26,-50],[26,50],[0,70]],.1);cara([[0,-86],[-8,-50],[-8,56],[0,70]],.12,'240,250,255');
g.strokeStyle='rgba(230,248,255,.32)';g.lineWidth=.8;g.beginPath();g.moveTo(0,-86);g.lineTo(0,70);g.moveTo(-26,-50);g.lineTo(0,-86);g.lineTo(26,-50);g.stroke();g.rotate(-.35);
for(let i=0;i<10;i++){const a=r()*6.283,d=90+r()*70,x=Math.cos(a)*d,y=Math.sin(a)*d*.6,k=3+r()*6;cara([[x,y-k],[x+k*.4,y],[x,y+k*.7],[x-k*.4,y]],.16+r()*.12)}
[[-14,-40],[10,10],[-6,40]].forEach(([x,y])=>{const q=g.createRadialGradient(x,y,0,x,y,10);q.addColorStop(0,'rgba(255,255,255,.7)');q.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=q;g.fillRect(x-10,y-10,20,20)});
g.restore()}
CAMPANAS.push({id:'velo',n:'El corazón del Velo',col:'#7ddcf7',
sectores:[
{n:'Los Bancos de niebla',d:'Las afueras del Velo: niebla iónica, hielo y luces que se mueven dentro de la bruma.',
cielo:['#0e1a26','#05080c','rgba(140,175,205,.17)'],
planeta:{n:'Hielo en la niebla',f:planNiebla},propios:['prueba'],
jefe:{n:'El Faro',ops:{
a:{n:'A · La torre-lente',d:'Una torre de cristal, ancha abajo, que asoma de un banco de niebla. Arriba, una lente enorme lanza un haz dorado.',f:faroA},
b:{n:'B · El ojo en la niebla',d:'Una lente gigante medio hundida en la niebla, como un ojo. Su haz gira, y se ve la estela del giro.',f:faroB},
c:{n:'C · El iceberg encendido',d:'Un témpano con la lente atrapada dentro: la luz se escapa por las grietas del hielo.',f:faroC}}},
elite:{n:'La corbeta del capitán Venn',ops:{
a:{n:'A · La corbeta insignia',d:'La corbeta gris y oro de la expedición, con el plato tractor dorado bajo la proa arrastrando un trozo de hielo.',f:venn1A},
b:{n:'B · La perforadora',d:'La expedición ha clavado una torre de perforación en un témpano para sacarle los cristales. Módulos grises y la bandera de oro.',f:venn1B},
c:{n:'C · El cristal remolcado',d:'La corbeta se lleva a rastras, con su rayo tractor, un cristal enorme metido en una jaula de oro.',f:venn1C}}}},
{n:'Las Salas de Cristal',d:'Salas talladas en cristal vivo, con reflejos por todas partes. Aquí las pruebas son más frecuentes.',
cielo:['#0a1a2c','#04080e','rgba(100,195,240,.16)'],
planeta:{n:'Mundo de cristal',f:planCristal},propios:['prueba'],
jefe:{n:'El Coro',ops:{
a:{n:'A · El trío en órbita',d:'Tres cristales cantores en triángulo, girando alrededor de una luz. Cada uno canta con su color: rosa, azul y oro.',f:coroA},
b:{n:'B · El anfiteatro',d:'Una geoda partida por la mitad, forrada de cristales. En el fondo, los tres cantores, y su canto sale hacia arriba.',f:coroB},
c:{n:'C · El órgano de cristal',d:'Tubos de cristal que salen de una roca, como un órgano. Tres tienen boca de luz y sueltan notas.',f:coroC}}},
elite:{n:'El Espejo',ops:{
a:{n:'A · El espejo flotante',d:'Un espejo ovalado enorme con marco de cristal, flotando. En él se ve tu nave, del revés.',f:espejoA},
b:{n:'B · La sala de los reflejos',d:'Un portal tallado en un acantilado de cristal. Dentro estás tú, en cristal, repetido hacia el fondo.',f:espejoB},
c:{n:'C · El prisma partido',d:'Un prisma gigante roto en dos mitades, con una figura en cada una. Solo una brilla: la buena.',f:espejoC}}}},
{n:'El Archivo',d:'Una biblioteca de cristal del tamaño de una estación: glifos que se encienden y memorias proyectadas en el aire.',
cielo:['#120e24','#06040c','rgba(160,130,235,.17)'],
planeta:{n:'Ala del Archivo',f:planArchivo},propios:['prueba','memoria'],
jefe:{n:'El Archivero',ops:{
a:{n:'A · Los anillos de glifos',d:'El Archivero tal cual: un núcleo de luz dentro de tres anillos de glifos que se cruzan, con una corona de esquirlas.',f:archA},
b:{n:'B · La geoda',d:'El Archivo visto desde fuera: una roca del tamaño de una estación, abierta, llena de cristales y con una luz dentro.',f:archB},
c:{n:'C · La torre de estanterías',d:'Estantes de cristal que suben como una torre. Un anillo de glifos la rodea y arriba brilla una luz violeta.',f:archC}}},
elite:{n:'Venn, en armadura de cristal',ops:{
a:{n:'A · El taller de tallado',d:'Un módulo de la Armada clavado en una veta de cristal, cortándola con un láser. Al lado, las placas ya talladas.',f:venn3A},
b:{n:'B · La estantería saqueada',d:'Un trozo del Archivo con huecos donde han arrancado los cristales, un andamio gris y cajas con lo robado.',f:venn3B},
c:{n:'C · La corbeta acorazada',d:'La corbeta de Venn, ahora cubierta de cristal robado, con un monóculo de cristal en la proa.',f:venn3C}}}}],
propios:{
prueba:{n:'Sala de prueba',t:'PRUEBA',col:'#7ddcf7',ops:{
a:{n:'A · El cristal que examina',d:'Un cristal alto con un ojo de luz; a su alrededor giran las tres pruebas: destreza, memoria y verdad.',f:pruebaA},
b:{n:'B · La sala tallada',d:'Una puerta de luz abierta en un témpano, entre dos columnas de cristal.',f:pruebaB}}},
memoria:{n:'Memoria del Archivo',t:'MEMORIA',col:'#c79bff',ops:{
a:{n:'A · La proyección',d:'Un cristal violeta proyecta en el aire a alguien que llevaba la carta antes que tú.',f:memoriaA},
b:{n:'B · El orbe de recuerdos',d:'Una esfera violeta con una silueta dentro y las caras de la carta alrededor.',f:memoriaB}}}},
adaptados:{
base:{n:'Campamento de la expedición',d:'Módulos grises y oro de la Armada en un témpano, con cristales en cajas.',f:baseV},
mercante:{n:'Nave laboratorio',d:'Una nave de la expedición con cápsulas llenas de cristales.',f:mercanteV},
pecio:{n:'Restos entre los cristales',d:'Una nave de la Armada atravesada por cristales.',f:pecioV}},
lejanos:{
muro:{n:'A · Muro de niebla',d:'Un muro de niebla iónica que sube desde una esquina, con luces que se mueven dentro.',f:muro},
cristal:{n:'B · El gran cristal',d:'Un cristal del tamaño de una luna a lo lejos, con esquirlas alrededor y estrellas reflejadas en sus caras.',f:granCristal}}
});
})();

(()=>{
const OB0='#16131c',OB1='#221e2a',OB2='#302a3a',OB3='#433b52',OB4='#5c5270';
const G0='#4a3818',G1='#7a5c24',G2='#a8842e',G3='#e0b84a',G4='#ffd86a',GB='#fff4d0';
const A0='#262c34',A1='#3a424e',A2='#56606e',A3='#7a8696',AO='#c9a227',AL='#9fd8ff';
const N0='#100e14',N1='#1c1a22',N2='#2a2732',N3='#3a3644';
const R0='#3a1016',R1='#5a1c22',R2='#7a2a30',R3='#9a3a3e',RO='#ff3a3a';
const HU0='#6a604e',HU1='#9a8e74',HU2='#c8bc9c',HU3='#e6dcc0';
const GZ=['#1e6a38','#3cc06a','#7dff9a'],GR=['#1e3e94','#3a7ae0','#7ddcf7'],GE=['#0e6a70','#2ab4bc','#7fe3ff'];
const FR={zumbido:GZ,reflejo:GR,eco:GE};
const ring=(g,x,y,rx,ry,col,w,rot=0,a0=0,a1=7)=>{g.strokeStyle=col;g.lineWidth=w;g.beginPath();g.ellipse(x,y,rx,ry,rot,a0,a1);g.stroke()};
const luz=(g,x,y,r,col=G4)=>{C(g,x,y,r,col);C(g,x-r*.2,y-r*.2,r*.45,'#ffffff')};
const glifo=(g,x,y,w,h,col=G3,fondo=OB0)=>{R(g,x,y,w,h,col);R(g,x+w/2-w*.14,y+h*.22,w*.28,h*.56,fondo)};
const gema=(g,x,y,s,F)=>{PL(g,[[x,y-s*1.35],[x+s*1.05,y],[x,y+s*1.35],[x-s*1.05,y]],OB0);PL(g,[[x,y-s],[x+s*.8,y],[x,y+s],[x-s*.8,y]],F[1]);PL(g,[[x,y-s],[x-s*.8,y],[x,y]],F[2]);R(g,x-s*.3,y-s*.55,s*.3,s*.3,'#ffffff')};
const hexa=(cx,cy,r,rot=0)=>[...Array(6)].map((_,i)=>[cx+Math.cos(i*1.0472+rot)*r,cy+Math.sin(i*1.0472+rot)*r]);
function simbolo(g,f,x,y,s){const F=FR[f];
if(f==='zumbido'){PL(g,hexa(x,y,s*1.25),OB0);PL(g,hexa(x,y,s),F[1]);PL(g,hexa(x-s*.15,y-s*.15,s*.72),F[2]);PL(g,hexa(x,y,s*.38),F[0]);
[[-1,-1],[1,-1],[0,1]].forEach(([dx,dy])=>R(g,x+dx*s*.55-s*.08,y+dy*s*.5-s*.08,s*.16,s*.16,F[0]))}
if(f==='reflejo'){PL(g,[[x,y-s*1.5],[x+s*1.05,y-s*.3],[x+s*.7,y+s*1.2],[x-s*.7,y+s*1.2],[x-s*1.05,y-s*.3]],OB0);
PL(g,[[x,y-s*1.2],[x+s*.8,y-s*.25],[x+s*.5,y+s*.95],[x-s*.5,y+s*.95],[x-s*.8,y-s*.25]],F[1]);PL(g,[[x,y-s*1.2],[x-s*.8,y-s*.25],[x-s*.25,y+s*.2],[x,y-s*.1]],F[2]);
PL(g,[[x,y-s*.1],[x+s*.8,y-s*.25],[x+s*.5,y+s*.95],[x+s*.1,y+s*.6]],F[0]);R(g,x-s*.45,y-s*.6,s*.24,s*.24,'#ffffff')}
if(f==='eco'){C(g,x,y,s*1.25,OB0);C(g,x,y,s*.45,F[2]);C(g,x-s*.1,y-s*.1,s*.18,'#ffffff');
[[.75,F[1]],[1.1,F[2]]].forEach(([k,c])=>{A(g,x,y,s*k,-.85,.85,c,s*.22);A(g,x,y,s*k,2.29,3.99,c,s*.22)})}}
function naveA(g,x,y,k,proa=1){const P=pts=>pts.map(([a,b])=>[x+a*k*proa,y+b*k]);
PL(g,P([[-10,-3],[4,-4],[11,0],[4,3],[-10,3]]),A1);PL(g,P([[-10,-3],[4,-4],[11,0],[-10,0]]),A2);R(g,Math.min(x-6*k*proa,x-2*k*proa),y-6*k,4*k,3*k,A1);
R(g,x+(proa>0?-12*k:10*k),y-2*k,2*k,4*k,AL);L(g,x-8*k*proa,y+1*k,x+4*k*proa,y+1*k,AO,.9*k)}

const planetaAntesala=g=>{C(g,24,26,17,'#2e2826');g.save();g.beginPath();g.arc(24,26,17,0,7);g.clip();C(g,21,23,16,'#5a5046');C(g,18,20,12,'#7a705e');C(g,15,17,6,'#968a72');
E(g,24,30,18,1.8,'#4a4238');[[31,22,2.6],[14,32,2]].forEach(([x,y,r])=>{C(g,x,y,r,'#3e3630');A(g,x,y,r,3.4,5.8,'#a89c82',1)});
L(g,8,35,40,30,HU1,2);[12,18,24,30,36].forEach((x,i)=>{const y=34.4-i*1;A(g,x+4,y,5,3.3,5.2,HU1,2);A(g,x+4,y,5,3.5,4.4,HU3,.9)});
[[9,21],[13,20],[17,19.4],[21,19],[25,19]].forEach(([x,y],i)=>{R(g,x,y,2.6,2,i%2?G2:G3);R(g,x+.9,y+.5,.8,1,OB0)});
C(g,36,37,16,'rgba(14,8,14,.55)');g.restore();
PL(g,[[13,15],[14,4],[17,1.5],[19,5],[20,15]],OB2);PL(g,[[13,15],[14,4],[17,1.5],[16,15]],OB4);
[5,10].forEach(y=>{R(g,15,y,3,2.4,G3);R(g,16.2,y+.5,.8,1.4,OB0)});C(g,17,3,1,G4);PL(g,[[30,12],[32,5],[35,7],[35,13]],OB2);R(g,32,8,2,2,G2);
[[43,8],[4,42],[44,41]].forEach(([x,y],i)=>roca2(g,x,y,2.2,['#2a2630','#3e3750','#1e1a26','#5c5270'],i))};
const insBloqueo=g=>{
L(g,4,84,92,74,'#2a5a8a',1.6);[[6,84],[28,81.5],[50,79],[72,76.5],[90,74.5]].forEach(([x,y])=>{PL(g,[[x,y-4],[x+3,y],[x,y+4],[x-3,y]],A2);PL(g,[[x,y-4],[x-3,y],[x,y]],A3);luz(g,x,y-5,1.6,AL)});
naveA(g,24,18,1.5);naveA(g,70,90,1.2);
g.globalAlpha=.55;PL(g,[[2,40],[12,38],[12,56],[2,54]],'#5aa8e8');g.globalAlpha=1;R(g,8,40,6,5,AL);R(g,8,50,6,5,AL);R(g,6,42,3,2,'#eaf8ff');R(g,6,52,3,2,'#eaf8ff');
PL(g,[[12,32],[18,28],[60,28],[88,45],[62,62],[18,62],[12,58]],A0);PL(g,[[14,34],[19,31],[59,31],[83,45],[61,59],[19,59],[14,56]],A1);
PL(g,[[14,34],[19,31],[59,31],[80,43],[14,43]],A2);L(g,59,31,83,45,A3,1.2);[26,38,50,62].forEach(x=>L(g,x,32,x,60,A0,1));R(g,16,48,60,2,AO);
[22,30,38,46,54].forEach(x=>{R(g,x,53,4,3,A0);R(g,x+.6,53.6,2.8,1.8,AL)});
R(g,32,18,20,11,A1);R(g,32,18,20,2.4,A3);[35,40,45].forEach(x=>R(g,x,22,3,3,AL));R(g,38,10,7,8,A0);R(g,39,12,5,2,AO);L(g,41,2,41,10,A3,1.6);PL(g,[[41,2],[51,4],[41,7]],A1);R(g,44,3.4,3,2,AO);
[[24,26],[56,26]].forEach(([x,y])=>{R(g,x,y,8,4,A0);L(g,x+4,y,x+12,y-5,A3,2)});
R(g,58,60,30,5,G1);R(g,58,60,30,2.4,G3);[64,70,76].forEach(x=>R(g,x,60,1.4,5,G0));PL(g,[[88,59],[94,62.5],[88,66]],G4);luz(g,92,62.5,2.2,GB)};
const insDique=g=>{
const costilla=(x,col,w,lado)=>{g.strokeStyle=col;g.lineWidth=w;g.lineCap='round';g.beginPath();g.moveTo(x,16+Math.abs(x-48)*.12);g.quadraticCurveTo(x+lado*16,40,x+lado*4,84);g.stroke()};
[14,26,38,58,70,82].forEach(x=>costilla(x,HU0,4,x<48?-1:1));
g.strokeStyle=HU1;g.lineWidth=6;g.beginPath();g.moveTo(4,22);g.quadraticCurveTo(48,6,92,22);g.stroke();g.strokeStyle=HU3;g.lineWidth=2;g.beginPath();g.moveTo(8,19);g.quadraticCurveTo(48,4,88,19);g.stroke();
[16,28,40,52,64,76].forEach(x=>{const y=19-Math.sin((x-4)/88*Math.PI)*7;C(g,x,y,3,HU2);R(g,x-1,y-2,2,1.4,HU3)});
PL(g,[[0,24],[6,16],[14,18],[14,28],[6,30]],HU2);C(g,7,23,2,'#2a2420');
g.globalAlpha=.5;PL(g,[[34,20],[24,62],[42,62]],'#2e4a6a');PL(g,[[62,20],[56,62],[74,62]],'#2e4a6a');g.globalAlpha=1;[34,62].forEach(x=>{R(g,x-2,15,4,4,A1);luz(g,x,19,1.6,AL)});
PL(g,[[16,54],[22,48],[58,48],[80,56],[60,66],[22,66],[16,62]],A0);PL(g,[[18,55],[23,50.5],[57,50.5],[75,56],[18,56]],A2);R(g,18,59,54,1.6,AO);
[24,32,40,48].forEach(x=>{R(g,x,61,3,2.4,A0);R(g,x+.5,61.4,2,1.4,AL)});R(g,32,40,16,8,A1);R(g,32,40,16,2,A3);[35,40].forEach(x=>R(g,x,43,3,2.4,AL));L(g,40,32,40,40,A3,1.4);
R(g,60,63,24,3.4,G2);R(g,60,63,24,1.4,G4);luz(g,86,64.7,1.8,GB);R(g,11,54,5,8,AL);
L(g,24,48,22,24,A3,1);L(g,58,48,60,20,A3,1);
[20,76].forEach(x=>costilla(x,HU2,4.4,x<48?-1:1));[20,76].forEach(x=>costilla(x,HU3,1.4,x<48?-1:1))};
const insArco=g=>{
g.strokeStyle=OB1;g.lineWidth=14;g.beginPath();g.arc(48,58,38,Math.PI,0);g.stroke();g.strokeStyle=OB3;g.lineWidth=5;g.beginPath();g.arc(48,58,42,Math.PI*1.05,Math.PI*1.6);g.stroke();
A(g,48,58,32,Math.PI,0,G2,2.4);A(g,48,58,32,Math.PI*1.08,Math.PI*1.55,G4,1.2);
for(let i=0;i<9;i++){const a=Math.PI+(i+.5)/9*Math.PI,x=48+Math.cos(a)*38,y=58+Math.sin(a)*38;glifo(g,x-2,y-2,4,4,i%2?G2:G3)}
R(g,4,58,16,30,OB1);R(g,76,58,16,30,OB2);R(g,4,58,16,3,G2);R(g,76,58,16,3,G2);R(g,4,58,4,30,OB3);R(g,76,58,4,30,OB3);[66,74].forEach(y=>{glifo(g,10,y,4,5);glifo(g,82,y,4,5)});
L(g,6,56,22,28,A3,1.6);L(g,90,56,74,28,A3,1.6);L(g,10,46,20,46,A3,1.2);L(g,86,46,76,46,A3,1.2);
[[14,20],[82,20]].forEach(([x,y])=>{R(g,x-3,y,6,5,A1);luz(g,x,y+2.5,1.8,AL)});L(g,48,20,48,6,A3,1.6);PL(g,[[48,6],[60,9],[48,12]],A2);R(g,51,8,4,2,AO);
PL(g,[[34,62],[40,52],[56,52],[62,62],[56,74],[40,74]],A0);PL(g,[[36,62],[41,54.5],[55,54.5],[60,62],[55,72],[41,72]],A2);PL(g,[[36,62],[41,54.5],[55,54.5],[60,62]],A3);
R(g,44,46,8,7,A1);R(g,45,48,6,2,AL);R(g,36,63,24,1.8,AO);[[39,67],[54,67]].forEach(([x,y])=>R(g,x,y,3,3,AL));
R(g,46.5,70,3,14,G2);R(g,47.2,70,1.4,14,G4);luz(g,48,86,2.2,GB);
L(g,36,58,12,50,A3,1);L(g,60,58,84,50,A3,1)};
function heraldo(g,x,y,k,abierto=1){const brazos=abierto?[[-1,-6,-17,-12],[1,-6,17,-12],[-1,4,-15,10],[1,4,15,10]]:[[-1,-6,-8,4],[1,-6,8,4],[-1,4,-7,12],[1,4,7,12]];
brazos.forEach(([s,y0,dx,dy],i)=>{L(g,x+s*5*k,y+y0*k,x+dx*k,y+dy*k,OB3,2.6*k);ring(g,x+dx*k,y+dy*k,4*k,4*k,i%2?G3:G2,1.6*k);C(g,x+dx*k,y+dy*k,1.2*k,G4)});
PL(g,[[x-6*k,y-9*k],[x+6*k,y-9*k],[x+5*k,y+14*k],[x-5*k,y+14*k]],OB1);PL(g,[[x-6*k,y-9*k],[x,y-9*k],[x,y+14*k],[x-5*k,y+14*k]],OB3);R(g,x-5*k,y+1*k,10*k,1.6*k,G3);glifo(g,x-1.6*k,y+5*k,3.2*k,5*k);
C(g,x,y-15*k,6*k,OB2);C(g,x-1.5*k,y-16.5*k,3.4*k,OB4);luz(g,x,y-15*k,2.8*k);A(g,x,y-15*k,7.4*k,3.6,5.8,G3,1.4*k)}
const herNicho=g=>{roca2(g,48,86,26,['#2a2630','#3e3750','#1e1a26','#5c5270'],2);
PL(g,[[20,82],[22,14],[48,4],[74,14],[76,82]],OB1);PL(g,[[20,82],[22,14],[48,4],[46,82]],OB2);PL(g,[[22,14],[48,4],[48,9],[25,17]],OB4);
L(g,22,14,48,4,G3,1.6);L(g,48,4,74,14,G2,1.6);L(g,21,30,75,30,G1,1);
PL(g,[[32,78],[32,40],[48,26],[64,40],[64,78]],OB0);A(g,48,44,16,Math.PI*1.12,Math.PI*1.88,G3,1.8);
heraldo(g,48,56,1.05,0);
[[26,38],[26,50],[26,62],[66,38],[66,50],[66,62]].forEach(([x,y],i)=>glifo(g,x,y,4,6,i%3===1?G4:G2));
};
const herPortales=g=>{
PL(g,[[6,70],[48,56],[90,70],[48,86]],OB1);PL(g,[[6,70],[48,56],[90,70],[48,74]],OB3);PL(g,[[6,70],[48,86],[48,92],[6,75]],OB0);PL(g,[[90,70],[48,86],[48,92],[90,75]],OB1);
L(g,10,70,48,58,G2,1.2);L(g,48,58,86,70,G1,1.2);[[30,68],[48,72],[66,68]].forEach(([x,y])=>glifo(g,x-2,y-1,4,3,G2));
[[22,52,9],[48,44,11],[74,52,9]].forEach(([x,y,r])=>{E(g,x,y+r*1.25,r*.9,2.4,OB0);ring(g,x,y,r,r*1.3,G1,4);E(g,x,y,r*.75,r*1.05,'#2a1e0c');E(g,x,y,r*.55,r*.85,G4);E(g,x,y,r*.28,r*.5,'#ffffff');ring(g,x,y,r,r*1.3,G3,1.6,0,3.4,5.6)});
[[38,58],[58,60]].forEach(([x,y])=>{PL(g,[[x-3,y-3],[x+3,y-3],[x+2,y+4],[x-2,y+4]],OB2);C(g,x,y-1,1.4,G4)});
C(g,48,14,8,OB1);C(g,46,12,5,OB3);luz(g,48,14,3.4);
[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([sx,sy],i)=>{const x=48+sx*16,y=14+sy*8;L(g,48+sx*6,14+sy*3,x,y,OB3,2);ring(g,x,y,3.6,3.6,i%2?G3:G2,1.6)})};
const herTorre=g=>{roca2(g,48,84,24,['#2a2630','#3e3750','#1e1a26','#5c5270'],6);
[[12,.32],[19,.26]].forEach(([r,k])=>{A(g,48,16,r,-k,k,G2,1.6);A(g,48,16,r,Math.PI-k,Math.PI+k,G2,1.6)});
[[30,20,5],[46,17,4.4],[62,14,3.8]].forEach(([y,rx,ry])=>ring(g,48,y,rx,ry,G1,2.2,-.12,Math.PI,Math.PI*2));
PL(g,[[38,80],[42,24],[48,8],[54,24],[58,80]],OB1);PL(g,[[38,80],[42,24],[48,8],[48,80]],OB3);L(g,42,24,48,8,G3,1.4);
[34,44,54,66].forEach((y,i)=>glifo(g,45.5,y,5,5,i%2?G2:G3));R(g,40,72,16,2,G2);
[[30,20,5],[46,17,4.4],[62,14,3.8]].forEach(([y,rx,ry],i)=>{ring(g,48,y,rx,ry,G3,2.2,-.12,0,Math.PI);C(g,48+rx*.7,y+ry*.6,1.4,G4)});
C(g,48,16,5.4,OB2);luz(g,48,16,2.8)};
const ctlCorbeta=g=>{
[[7,30],[41,30]].forEach(([x,y],i)=>{PL(g,[[x,y+8],[x+5,y],[x+4,y-5],[x-4,y-5],[x-5,y]],i?A1:A2);R(g,x-4,y-2,8,1.2,AO);R(g,x-1,y+3,2,2,AL)});
[[20,38],[24,40],[28,38]].forEach(([x,y])=>L(g,24,30,x,y+6,'#5a8ab8',1));
PL(g,[[24,32],[37,16],[35,6],[13,6],[11,16]],A1);PL(g,[[24,32],[35,6],[24,6]],A0);PL(g,[[13,6],[24,6],[24,14],[12,14]],A3);
R(g,12,13,24,1.8,AO);R(g,20,2,8,4,A1);R(g,21,3,6,1.4,AL);R(g,8,16,4,5,A0);R(g,36,16,4,5,A0);luz(g,24,26,2.2,AL);[16,30].forEach(x=>R(g,x,9,2,2,AL))};
const ctlBarrera=g=>{[8,40].forEach((x,i)=>{R(g,x-3,8,6,32,i?A1:A2);R(g,x-3,8,2,32,A3);R(g,x-4,38,8,4,A0);PL(g,[[x-4,8],[x,3],[x+4,8]],A2);luz(g,x,6,1.6,AL);[14,22,30].forEach(y=>R(g,x-1,y,2,2,AL))});
[15,23,31].forEach(y=>{L(g,11,y,37,y,'#3a7ac8',1.6);L(g,11,y,37,y,AL,.6)});
R(g,17,17,14,12,A0);R(g,18,18,12,10,A2);PL(g,[[24,19.5],[28,23],[24,26.5],[20,23]],AO);C(g,24,23,1.2,'#fff0b0')};

const planetaAnillos=g=>{
ring(g,24,38,20,5,G1,1.6,-.3,Math.PI*1.05,Math.PI*1.95);
const cx=24,cy=58,a0=4.0,a1=5.42;A(g,cx,cy,28,a0,a1,G0,12);A(g,cx,cy,28,a0,a1,G1,9);A(g,cx,cy,32,a0+.03,a1-.03,G3,2);A(g,cx,cy,23,a0,a1,OB1,4);A(g,cx,cy,23,a0,4.6,OB3,1.4);
for(let i=0;i<8;i++){const a=4.06+i*.185;L(g,cx+Math.cos(a)*25,cy+Math.sin(a)*25,cx+Math.cos(a)*32,cy+Math.sin(a)*32,G0,1)}
[[4.3,3.6],[4.71,4.4],[5.12,3.6]].forEach(([a,r])=>{const x=cx+Math.cos(a)*30,y=cy+Math.sin(a)*30-r*.7;E(g,x,y+r*.5,r+1.4,r*.5+1,OB0);C(g,x,y,r,OB2);C(g,x-r*.35,y-r*.35,r*.45,OB4);R(g,x-1,y,2,r*.6,G4);ring(g,x,y+r*.4,r+1.8,r*.45,G3,1)});
[[4.1],[5.32]].forEach(([a])=>{const x=cx+Math.cos(a)*28,y=cy+Math.sin(a)*28;glifo(g,x-1.6,y-1.6,3.2,3.2,G4,G0)});
[[42,6],[6,8],[44,44]].forEach(([x,y],i)=>roca2(g,x,y,2,['#4a3e30','#6a5a44','#2e261e','#8a7658'],i))};
function raya(g,x,y,k){const P=pts=>pts.map(([a,b])=>[x+a*k,y+b*k]);
PL(g,P([[0,-14],[28,4],[18,12],[4,12],[0,36],[-4,12],[-18,12],[-28,4]]),N1);PL(g,P([[0,-14],[28,4],[18,12],[4,12],[0,36],[0,-14]]),N0);PL(g,P([[0,-14],[-28,4],[-20,4],[0,-6]]),N3);
L(g,x-28*k,y+4*k,x-18*k,y+12*k,G2,1*k);L(g,x+28*k,y+4*k,x+18*k,y+12*k,G1,1*k);L(g,x,y+12*k,x,y+34*k,G1,.8*k);
[-1,1].forEach(s=>{C(g,x+s*2.6*k,y,1.7*k,G4);C(g,x+s*2.6*k,y,.8*k,'#ffffff')})}
const cazAnillo=g=>{
A(g,48,-60,96,.62,2.52,G0,22);A(g,48,-60,96,.62,2.52,G1,16);A(g,48,-60,104,.7,2.44,G3,2.4);A(g,48,-60,86,.62,2.52,OB1,4);
for(let i=0;i<12;i++){const a=.7+i*.155;L(g,48+Math.cos(a)*88,-60+Math.sin(a)*88,48+Math.cos(a)*103,-60+Math.sin(a)*103,G0,1.2)}
[[.95,1],[1.35,2],[1.8,1],[2.2,2]].forEach(([a,k])=>{const x=48+Math.cos(a)*96,y=-60+Math.sin(a)*96;glifo(g,x-2,y-2,4,4,k===2?G4:G3,G0)});
g.globalAlpha=.5;E(g,48,56,34,12,'#000000');g.globalAlpha=1;
raya(g,48,52,1.25);
[[14,78,1],[82,76,-1]].forEach(([x,y,s])=>{PL(g,[[x-8,y-4],[x,y+2],[x+8,y-4],[x+5,y+3],[x,y+6],[x-5,y+3]],N2);C(g,x-6,y-3,1,G4);C(g,x+6,y-3,1,G4)})};
const cazRed=g=>{
[[10,30],[86,62]].forEach(([x,y],i)=>{C(g,x,y,9,OB0);C(g,x,y,8,OB2);C(g,x-2,y-2,4,OB4);ring(g,x,y,11,3.6,G3,1.6,i?.2:-.2);C(g,x,y,2,G4)});
const P=(u,v)=>[14+u*68+v*-6,26+u*34+v*26];
for(let i=0;i<=6;i++){const[a,b]=P(i/6,0),[c,d]=P(i/6,1);L(g,a,b,c,d,G2,1.1)}for(let j=0;j<=4;j++){const[a,b]=P(0,j/4),[c,d]=P(1,j/4);L(g,a,b,c,d,G2,1.1)}
L(g,10,30,14,26,G3,1.6);L(g,86,62,82,60,G3,1.6);
PL(g,[[34,40],[52,34],[60,40],[58,48],[40,52],[30,48]],'#5a5e68');PL(g,[[34,40],[52,34],[56,38],[36,44]],'#7a7e88');R(g,40,44,3,3,'#2a2e38');R(g,48,42,3,3,'#2a2e38');C(g,56,44,2.4,'#ff7a2a');C(g,56,44,1.2,'#ffd34d');
const[nx,ny]=P(.75,.75);C(g,nx,ny,6,N0);ring(g,nx,ny,6,6,G3,1.2);[-1,1].forEach(s=>{C(g,nx+s*2.2,ny,1.5,G4);C(g,nx+s*2.2,ny,.7,'#ffffff')});
PL(g,[[66,10],[74,16],[82,10],[79,18],[74,22],[69,18]],N2);C(g,68,11,1,G4);C(g,80,11,1,G4)};
const cazEscucha=g=>{roca2(g,48,78,22,['#2a2630','#3a3442','#1a1820','#4a4452'],4);
L(g,30,60,8,52,N3,2.4);L(g,66,60,88,52,N3,2.4);[[8,52],[88,52]].forEach(([x,y])=>{PL(g,[[x-7,y-2],[x,y+3],[x+7,y-2],[x+4,y+4],[x,y+7],[x-4,y+4]],N2);C(g,x-5,y-1,1,G4);C(g,x+5,y-1,1,G4)});
PL(g,[[34,72],[36,30],[60,30],[62,72]],N1);PL(g,[[34,72],[36,30],[46,30],[44,72]],N2);R(g,36,30,24,2,G2);R(g,34,52,28,1.6,G1);
R(g,40,36,16,12,N0);ring(g,48,42,7,5,G1,1);[-1,1].forEach(s=>{C(g,48+s*3.4,42,2.2,G4);C(g,48+s*3.4,42,1,'#ffffff')});
L(g,48,30,48,22,N3,2);g.save();g.translate(48,18);g.rotate(-.5);E(g,0,0,18,7,N2);E(g,0,-1.5,15,4.6,N3);E(g,0,-2,10,2.4,N1);g.restore();L(g,48,18,58,6,G2,1.2);luz(g,58,6,1.8);
[[8,.5],[13,.4]].forEach(([r])=>A(g,58,6,r,-1.2,.2,G1,1.6));
[[40,62],[52,62],[40,66],[52,66]].forEach(([x,y])=>R(g,x,y,4,2,G1))};
const ojoNuevo=(g,x,y,r)=>{C(g,x,y,r+1.4,OB0);ring(g,x,y,r,r,G3,2.2);C(g,x,y,r-1.4,'#2a0608');C(g,x,y,r*.6,RO);C(g,x+r*.12,y-r*.12,r*.3,'#ffb0a0');C(g,x+r*.2,y-r*.25,r*.12,'#ffffff');A(g,x,y,r,3.6,4.6,G4,1.2)};
const ojoBuque=g=>{
g.globalAlpha=.55;PL(g,[[2,42],[12,40],[12,58],[2,56]],'#ff9a3c');g.globalAlpha=1;R(g,8,42,6,5,'#ffb547');R(g,8,51,6,5,'#ffd86a');
PL(g,[[12,36],[22,30],[46,30],[46,66],[22,66],[12,60]],N1);PL(g,[[14,38],[23,33],[46,33],[46,46],[14,46]],N3);R(g,14,48,32,1.6,G2);[22,30,38].forEach(x=>{R(g,x,54,4,4,N0);C(g,x+2,56,1.2,G4)});
PL(g,[[46,30],[68,30],[82,40],[86,48],[82,58],[68,66],[46,66]],R0);PL(g,[[46,33],[67,33],[79,42],[82,48],[79,55],[67,63],[46,63]],R2);PL(g,[[46,33],[67,33],[79,42],[81,46],[46,46]],R3);
[[52,50,6,5],[62,38,5,4]].forEach(([x,y,w,h])=>{R(g,x,y,w,h,'#6a6e78');R(g,x,y,w,1,'#9a9ea8');[[x+1,y+1],[x+w-2,y+h-2]].forEach(([a,b])=>R(g,a,b,1,1,'#2a2e38'))});
L(g,46,30,46,66,G3,1.8);[34,42,50,58].forEach(y=>R(g,44.6,y,2.8,2,G4));
R(g,30,20,14,10,N2);R(g,30,20,14,2,G1);L(g,50,30,58,14,'#8a8e98',2);PL(g,[[58,14],[66,10],[62,18]],'#9a9ea8');A(g,62,10,4,2.4,4.6,'#b8bcc6',1.6);
L(g,38,66,32,78,N3,2);L(g,32,78,40,84,N3,2);C(g,40,84,2,G2);
ojoNuevo(g,84,48,8)};
const ojoGuarida=g=>{
A(g,110,110,92,3.3,4.45,G0,24);A(g,110,110,92,3.3,4.45,G1,18);A(g,110,110,81,3.3,4.45,OB1,4);A(g,110,110,102,3.35,4.4,G3,2.4);
for(let i=0;i<8;i++){const a=3.38+i*.14;glifo(g,110+Math.cos(a)*96-2,110+Math.sin(a)*96-2,4,4,i%3?G2:G3,G0)}
[[3.55,12,10,R1],[3.85,14,12,'#6a5040'],[4.15,12,9,R2]].forEach(([a,w,h,c],i)=>{const x=110+Math.cos(a)*79,y=110+Math.sin(a)*79;g.save();g.translate(x,y);g.rotate(a+Math.PI/2);w+=4;h+=4;
R(g,-w/2,0,w,h,c);R(g,-w/2,0,w,2,'#9a6a50');R(g,-w/2,h-2,w,2,R0);R(g,-w/2+2,4,3,3,'#ffb547');R(g,w/2-5,4,3,3,'#ffb547');if(i===1){C(g,1,h/2+1,4,'#2a0608');C(g,1,h/2+1,2.6,RO);C(g,1.8,h/2,.9,'#ffffff')}g.restore()});
L(g,36,30,36,8,'#9a948a',1.4);PL(g,[[36,8],[54,10],[50,15],[54,20],[36,20]],'#1a1014');C(g,44,14,3,'#5a1a1a');C(g,44,14,1.8,RO);
L(g,60,40,70,26,'#8a8e98',1.6);ojoNuevo(g,72,22,5.4);
PL(g,[[52,76],[60,70],[78,70],[86,76],[78,82],[60,82]],R1);PL(g,[[54,76],[61,72],[77,72],[83,76]],R3);C(g,85,76,2.2,RO);L(g,52,76,46,70,'#8a8e98',1);
[[66,58],[20,70]].forEach(([x,y])=>R(g,x,y,2,2,'#ffb547'))};
const ojoCazadero=g=>{
for(let i=0;i<8;i++){const x=4+i*5.4,y=86-i*4.6;ring(g,x,y,2.6,1.6,'#8a8e98',1.4,-.7)}
ring(g,56,42,36,9,G1,3,-.18,Math.PI,Math.PI*2);
C(g,56,42,26,OB0);C(g,56,42,24,OB2);C(g,50,36,16,OB3);C(g,46,32,7,OB4);
for(let i=0;i<6;i++){const a=-2.6+i*.55;glifo(g,56+Math.cos(a)*17-2,42+Math.sin(a)*17-2,4,4,G2)}A(g,56,42,24,3.4,5.4,G3,1.6);
C(g,62,48,6,'#2a0608');C(g,62,48,4,'#c21a1a');C(g,61,47,1.6,'#ffb0a0');
L(g,42,52,26,66,'#6a6e78',4);L(g,42,52,26,66,'#a8acb6',1.6);PL(g,[[38,50],[46,46],[48,56]],'#c8ccd4');PL(g,[[40,52],[44,46],[46,48]],'#e8ecf0');
L(g,46,50,54,58,OB0,1.4);L(g,48,46,58,40,OB0,1.2);[[48,44],[52,54],[44,58],[36,46]].forEach(([x,y],i)=>R(g,x,y,2,2,i%2?'#ffb547':RO));
ring(g,56,42,36,9,G3,3,-.18,0,Math.PI);C(g,90,36,2,G4);
[[70,80],[78,76],[86,72]].forEach(([x,y],i)=>{R(g,x,y,4-i,1.6,i%2?RO:G4)})};

const planetaCorazon=g=>{
g.globalAlpha=.5;PL(g,[[20,2],[28,2],[34,26],[14,26]],'#fff4d0');g.globalAlpha=1;
PL(g,[[3,30],[24,20],[45,30],[24,40]],G1);PL(g,[[3,30],[24,20],[45,30],[24,36]],G2);PL(g,[[3,30],[24,40],[24,44],[3,34]],G0);PL(g,[[45,30],[24,40],[24,44],[45,34]],'#36280e');
[[14,28],[24,25],[34,28],[24,32],[19,30.5],[29,30.5]].forEach(([x,y],i)=>{PL(g,[[x,y-2],[x+3.4,y],[x,y+2],[x-3.4,y]],i%3===1?G4:G3)});
[[10,27],[38,27],[24,21]].forEach(([x,y],i)=>{R(g,x-2.4,y-17,4.8,17,OB2);R(g,x-2.4,y-17,1.6,17,OB4);R(g,x-3,y-18.5,6,2,G3);R(g,x-3,y-1,6,1.6,G2);R(g,x-.6,y-12,1.2,4,G4)});
[[6,42],[42,44],[44,10]].forEach(([x,y])=>{R(g,x,y,2,2.4,G2);R(g,x+.6,y+.6,.8,1.2,OB0)})};
const guaPuerta=g=>{
g.globalAlpha=.5;PL(g,[[38,88],[58,88],[76,94],[20,94]],'#fff4d0');g.globalAlpha=1;
R(g,26,22,44,66,G0);R(g,28,24,19,62,G1);R(g,49,24,19,62,G1);R(g,28,24,19,2,G3);R(g,49,24,19,2,G2);
[[32,34],[32,52],[32,70],[53,34],[53,52],[53,70]].forEach(([x,y])=>{R(g,x,y,11,10,G0);R(g,x+1,y+1,9,1.4,G2);glifo(g,x+3.6,y+3,4,5,G3,G0)});
R(g,46.6,22,2.8,66,GB);R(g,47.4,22,1.2,66,'#ffffff');
[[8,0],[70,1]].forEach(([x,s])=>{R(g,x,14,18,78,s?OB1:OB2);R(g,x,14,5,78,OB3);R(g,x-2,10,22,5,OB3);R(g,x-2,10,22,1.6,G3);R(g,x-2,88,22,5,OB1);R(g,x-2,88,22,1.6,G2);
[28,42,56,70].forEach((y,i)=>glifo(g,x+7,y,5,7,i%2?G2:G4))});
g.strokeStyle=OB2;g.lineWidth=9;g.beginPath();g.arc(48,24,26,Math.PI,0);g.stroke();A(g,48,24,30,Math.PI*1.05,Math.PI*1.95,G3,1.8);A(g,48,24,22,Math.PI,0,G2,1.4);
gema(g,30,14,3.4,GZ);gema(g,48,4.8,3.8,GR);gema(g,66,14,3.4,GE)};
const guaLuna=g=>{
ring(g,48,48,44,12,G1,3.4,-.22,Math.PI,Math.PI*2);ring(g,48,48,34,28,G1,2.2,.5,Math.PI*1.1,Math.PI*1.9);
C(g,48,48,28,OB0);C(g,48,48,27,OB1);C(g,44,44,22,OB2);C(g,40,40,13,OB3);C(g,37,37,5,OB4);
for(let i=0;i<10;i++){const a=i*.628+.2;glifo(g,48+Math.cos(a)*20-2,48+Math.sin(a)*20-2.4,4,4.8,i%3?G2:G3)}
A(g,48,48,27,3.5,5.3,G3,1.6);C(g,48,48,9,OB0);ring(g,48,48,9,9,G2,1.6);luz(g,48,48,5);
ring(g,48,48,44,12,G3,3.4,-.22,0,Math.PI);ring(g,48,48,34,28,G3,2.2,.5,Math.PI*.1,Math.PI*.9);
[[10,22],[86,70],[80,14]].forEach(([x,y])=>{ring(g,x,y,3.4,3.4,G2,1.6);C(g,x,y,1.2,G4)})};
const guaColoso=g=>{
R(g,18,6,60,72,G0);R(g,20,8,27,70,G1);R(g,49,8,27,70,G1);[[23,12],[53,12]].forEach(([x,y])=>{R(g,x,y,21,8,G0);glifo(g,x+8,y+1.6,4,5,G3,G0)});R(g,46,6,4,72,GB);R(g,47.2,6,1.6,72,'#ffffff');
PL(g,[[4,84],[48,76],[92,84],[48,92]],G1);PL(g,[[4,84],[48,76],[92,84],[48,86]],G2);[[26,82],[48,80],[70,82]].forEach(([x,y])=>glifo(g,x-2,y-1,4,3,G4,G0));
E(g,30,76,10,6,OB1);E(g,66,76,10,6,OB2);R(g,22,70,16,8,OB1);R(g,58,70,16,8,OB2);
PL(g,[[24,34],[72,34],[66,70],[30,70]],OB1);PL(g,[[24,34],[48,34],[48,70],[30,70]],OB3);R(g,28,60,40,2,G3);
PL(g,[[16,38],[24,34],[28,62],[18,72]],OB2);PL(g,[[80,38],[72,34],[68,62],[78,72]],OB1);E(g,17,74,5,3.6,G2);E(g,79,74,5,3.6,G1);
gema(g,36,48,3.2,GZ);gema(g,48,48,3.6,GR);gema(g,60,48,3.2,GE);
PL(g,[[36,12],[60,12],[62,24],[48,34],[34,24]],G3);PL(g,[[48,12],[60,12],[62,24],[48,34]],G2);R(g,39,20,6,2,OB0);R(g,51,20,6,2,OB0);L(g,48,12,48,32,G1,1);
PL(g,[[36,12],[48,12],[46,15],[37,15]],GB)};
const hasCampamento=g=>{
PL(g,[[2,72],[48,58],[94,72],[48,88]],G1);PL(g,[[2,72],[48,58],[94,72],[48,82]],G2);PL(g,[[2,72],[48,88],[48,93],[2,77]],G0);PL(g,[[94,72],[48,88],[48,93],[94,77]],'#36280e');
[[22,72],[48,66],[74,72],[48,80]].forEach(([x,y])=>glifo(g,x-2,y-1.4,4,3,G4,G0));
[[14,52,18,14],[34,46,20,18]].forEach(([x,y,w,h])=>{R(g,x,y,w,h,A1);R(g,x,y,w,2.4,A3);R(g,x,y+h-3,w,3,A0);R(g,x+3,y+5,4,3,AL);R(g,x+w-7,y+5,4,3,AL);R(g,x,y+h*.55,w,1.4,AO)});
PL(g,[[58,62],[74,46],[90,60],[84,66],[64,66]],A1);PL(g,[[58,62],[74,46],[76,60],[62,62]],A3);R(g,70,54,6,3,AL);L(g,64,66,62,72,A3,1.6);L(g,84,66,86,72,A3,1.6);R(g,72,60,2,6,AO);
L(g,30,46,30,14,A3,1.6);PL(g,[[30,14],[52,16],[52,30],[30,28]],A2);PL(g,[[30,14],[52,16],[52,19],[30,17]],A3);R(g,30,23,22,2,AO);PL(g,[[40,18],[44,22],[40,26],[36,22]],AO);
L(g,10,52,10,22,A3,1.4);R(g,6,18,8,5,A0);luz(g,10,20.5,2,AL);g.globalAlpha=.45;PL(g,[[12,22],[30,44],[20,48]],'#9fd8ff');g.globalAlpha=1;
R(g,40,54,8,10,A0);R(g,41,56,6,1.6,'#7fe3ff')};
const hasArmeria=g=>{
PL(g,[[20,82],[48,74],[76,82],[48,90]],OB2);PL(g,[[20,82],[48,90],[48,94],[20,86]],OB0);PL(g,[[76,82],[48,90],[48,94],[76,86]],OB1);[[34,82],[48,79],[62,82]].forEach(([x,y])=>glifo(g,x-2,y-1,4,3,G3));
[[30,30,8],[56,28,7]].forEach(([y,rx,ry])=>ring(g,48,y,rx,ry,G1,3,0,Math.PI,Math.PI*2));
const B0='#4a3420',B1='#7a5a34',B2='#a8804a',B3='#d0a868';
R(g,36,58,9,20,B0);R(g,51,58,9,20,B1);R(g,35,74,11,5,B1);R(g,50,74,11,5,B2);
PL(g,[[32,30],[64,30],[61,60],[35,60]],B1);PL(g,[[32,30],[48,30],[48,60],[35,60]],B2);R(g,34,46,28,2,G3);C(g,48,40,3.4,B0);C(g,48,40,2,'#7fe3ff');
E(g,28,34,6,7,B1);E(g,68,34,6,7,B0);R(g,23,38,7,16,B2);R(g,66,38,7,16,B1);E(g,26,56,4,3.4,B3);E(g,70,56,4,3.4,B2);
R(g,40,14,16,15,B1);R(g,40,14,16,3,B3);R(g,42,19,12,5,'#10242c');R(g,42,20,12,1.6,'#7fe3ff');R(g,42,23,12,1,'#3ab0c8');
L(g,32,30,35,60,B3,1.2);
[[30,30,8],[56,28,7]].forEach(([y,rx,ry])=>ring(g,48,y,rx,ry,G3,3,0,0,Math.PI));
L(g,14,84,18,20,OB3,3);L(g,82,84,78,20,OB2,3);[20,40,60].forEach(y=>{glifo(g,14.4,y,4,6,G2);glifo(g,77.6,y,4,6,G2)});luz(g,18,18,2);luz(g,78,18,2)};
const hasBarricada=g=>{
R(g,40,20,16,30,'#fff4d0');R(g,45,20,6,30,'#ffffff');
for(let i=0;i<4;i++){const k=1-i*.22,w=46*k,h=44*k,cy=36+i*1;g.strokeStyle=i%2?G1:G2;g.lineWidth=5*k+1;g.beginPath();g.moveTo(48-w,cy+h);g.lineTo(48-w,cy-h*.3);g.quadraticCurveTo(48,cy-h*1.1,48+w,cy-h*.3);g.lineTo(48+w,cy+h);g.stroke()}
g.strokeStyle=G3;g.lineWidth=1.6;g.beginPath();g.moveTo(4,80);g.lineTo(4,22);g.quadraticCurveTo(48,-12,92,22);g.lineTo(92,80);g.stroke();
PL(g,[[6,82],[40,50],[56,50],[90,82]],G0);PL(g,[[16,82],[42,54],[54,54],[80,82]],G1);[[48,60],[48,70]].forEach(([x,y],i)=>glifo(g,x-2,y,4,3+i,G3,G0));
[[14,66],[30,64],[46,63],[62,64],[78,66]].forEach(([x,y],i)=>{PL(g,[[x-7,y],[x+7,y],[x+6,y+18],[x-6,y+18]],i%2?A1:A2);R(g,x-7,y,14,2,A3);R(g,x-6,y+8,12,1.6,AO)});
[[22,61],[38,60],[58,60],[70,61]].forEach(([x,y])=>{R(g,x-3,y-3,6,4,A0);R(g,x-2.4,y-2,4.8,1.4,'#7fe3ff')});
R(g,42,52,12,9,'#4a3420');R(g,43,54,10,2.4,'#7fe3ff');R(g,44,50,8,2,AO)};

const cerrRanura=f=>g=>{const F=FR[f];C(g,24,24,21,G0);C(g,24,24,19.6,G2);C(g,23,23,19,G3);C(g,24,24,17,OB1);C(g,22,22,13,OB2);
for(let i=0;i<12;i++){const a=i*.5236;R(g,24+Math.cos(a)*18.3-.8,24+Math.sin(a)*18.3-.8,1.6,1.6,G1)}
['zumbido','reflejo','eco'].forEach((k,i)=>{const a=-1.5708+i*2.094,x=24+Math.cos(a)*11.5,y=24+Math.sin(a)*11.5;C(g,x,y,3.6,OB0);if(k===f){C(g,x,y,2.8,F[1]);C(g,x-.6,y-.6,1.2,F[2])}else C(g,x,y,2.2,OB3)});
g.globalAlpha=.6;C(g,24,25,9,F[0]);g.globalAlpha=1;simbolo(g,f,24,25,6)};
const cerrAltar=f=>g=>{const F=FR[f];
PL(g,[[8,40],[24,34],[40,40],[24,46]],OB2);PL(g,[[8,40],[24,46],[24,47.5],[8,42]],OB0);PL(g,[[40,40],[24,46],[24,47.5],[40,42]],OB1);
PL(g,[[14,36],[34,36],[32,26],[16,26]],OB1);PL(g,[[14,36],[24,36],[24,26],[16,26]],OB3);R(g,15,26,18,1.6,G3);R(g,14,34,20,1.4,G2);gema(g,24,31,2.4,F);
if(f==='zumbido'){E(g,24,21,11,7,'#24402a');E(g,22,19,9,5.4,'#3a6a40');
[[18,18],[24,16],[30,19],[21,23],[27,23]].forEach(([x,y])=>{PL(g,hexa(x,y,2.6),'#1a2a1c');PL(g,hexa(x,y,1.8),F[1]);R(g,x-.6,y-.6,1,1,F[2])});
[[10,10],[38,8],[34,4]].forEach(([x,y],i)=>{E(g,x,y,2.2,1.6,'#2a4a2e');R(g,x-.4,y-.4,1,1,F[2]);L(g,x-2,y-1,x-3,y-3,'#7a9a7e',.8);L(g,x+2,y-1,x+3,y-3,'#7a9a7e',.8)})}
if(f==='reflejo'){[[24,4,30,26,18,26,F[1]],[15,12,20,26,11,26,F[0]],[34,10,38,26,29,26,F[1]],[29,16,32,26,26,26,F[2]]].forEach(([x,y,x1,y1,x2,y2,c])=>{PL(g,[[x,y],[x1,y1],[x2,y2]],c);PL(g,[[x,y],[(x1+x2)/2,y1],[x2,y2]],'rgba(255,255,255,.35)')});
R(g,21.4,10,1.4,6,'#ffffff');[[8,18],[40,16]].forEach(([x,y])=>{PL(g,[[x,y-2.4],[x+1.6,y],[x,y+2.4],[x-1.6,y]],F[2])})}
if(f==='eco'){A(g,24,30,13,3.3,6.12,HU1,3.4);A(g,24,30,13,3.5,4.6,HU3,1.2);
[[6,F[2]],[10,F[1]]].forEach(([r,c])=>{A(g,24,20,r,-.9,.9,c,1.6);A(g,24,20,r,2.24,4.04,c,1.6)});C(g,24,20,2.4,F[2]);C(g,23.4,19.4,1,'#ffffff');
[[6,8],[42,10]].forEach(([x,y])=>{E(g,x,y,2.4,1.2,GE[0]);R(g,x+1,y-.4,.8,.8,F[2])})}};

const basePuesto=g=>{roca2(g,24,34,18,['#2a2630','#3e3750','#1e1a26','#5c5270'],2);
PL(g,[[6,30],[8,14],[12,10],[14,30]],OB2);R(g,9,16,3,3,G3);R(g,9,22,3,3,G2);PL(g,[[34,30],[36,8],[40,4],[42,30]],OB1);R(g,37,12,3,3,G3);R(g,37,19,3,3,G2);
R(g,13,18,22,13,A1);R(g,13,18,22,2,A3);R(g,13,28,22,3,A0);[[15,22],[20,22],[25,22],[30,22]].forEach(([x,y],i)=>R(g,x,y,3,2.4,i===1?'#ff4d6d':AL));R(g,13,25.6,22,1.2,AO);
R(g,18,10,8,8,A2);R(g,18,10,8,1.6,A3);R(g,20,12,4,2,AL);L(g,22,10,22,2,A3,1);PL(g,[[22,2],[30,3.6],[22,6]],A2);R(g,25,3,2,1.6,AO);
E(g,24,33,5,2.4,A0);E(g,24,33.4,3.4,1.4,AL)};
const patrullaA=g=>{const n=(x,y,k)=>{PL(g,[[x,y-9*k],[x+7*k,y+6*k],[x+3*k,y+4*k],[x,y+5*k],[x-3*k,y+4*k],[x-7*k,y+6*k]],A2);PL(g,[[x,y-9*k],[x+7*k,y+6*k],[x+3*k,y+4*k],[x,y-2*k]],A1);
R(g,x-5*k,y+2.6*k,10*k,1.2*k,AO);E(g,x,y-2*k,1.6*k,3*k,A0);R(g,x-.6,y-3.6*k,1.2,1.4*k,AL);R(g,x-2*k,y+5*k,4*k,2*k,AL);R(g,x-1*k,y+6*k,2*k,2.4*k,'#eaf8ff');C(g,x,y+.6*k,1*k,G4)};
n(14,20,1);n(34,28,1);n(24,10,.7)};
const mercanteA=g=>{R(g,3,20,8,16,A1);R(g,4,22,5,3,AL);R(g,6,14,4,6,A0);L(g,8,14,8,9,A3,1);C(g,8,9,1.2,AL);R(g,10,26,26,4,A0);
[[11,A2],[19,'#4a6a8a'],[27,A2]].forEach(([x,c])=>{R(g,x,18,7.5,8,c);R(g,x+1,19,5.5,1,'rgba(255,255,255,.25)');R(g,x,22,7.5,1.2,AO)});
[[11,'#4a6a8a'],[19,A2],[27,'#3a5268']].forEach(([x,c])=>{R(g,x,30,7.5,7,c);R(g,x+2,32,3.4,2.4,A0)});
PL(g,[[35,19],[42,22],[46,27],[42,33],[35,37]],A2);PL(g,[[35,19],[42,22],[44,25],[35,25]],A3);R(g,39,24,4,2,AL);R(g,0,22,3,4,AL);R(g,0,30,3,4,AL)};
const pecioLev=g=>{
PL(g,[[2,22],[10,14],[20,14],[24,20],[22,28],[12,30],[4,28]],HU1);PL(g,[[2,22],[10,14],[20,14],[22,18],[6,20]],HU3);C(g,13,21,2.6,'#2a2420');C(g,13,21,1,'#7fe3ff');
[[6,28],[10,30],[14,30],[18,29]].forEach(([x,y])=>PL(g,[[x,y],[x+2,y],[x+1,y+3.4]],HU2));
L(g,24,22,46,26,HU1,2.4);L(g,24,21.4,46,25.4,HU3,.8);[28,33,38,43].forEach((x,i)=>{const y=22.6+i*1.1;A(g,x,y+8,8-i,3.5,5.9,HU1,1.8);A(g,x,y-6,7-i,.4,2.8,HU0,1.4)});
ring(g,34,40,7,2.4,G1,1.2,0,Math.PI,Math.PI*2);C(g,34,40,4.4,OB1);C(g,33,39,2.4,OB3);luz(g,34,40,1.6);ring(g,34,40,7,2.4,G3,1.2,0,0,Math.PI);
[[40,8],[6,40],[22,44]].forEach(([x,y])=>R(g,x,y,2,1.4,HU0))};

function azarL(sem){let s=sem;return()=>{s=(s*9301+49297)%233280;return s/233280}}
const lejArca=g=>{const cx=410,cy=78,r=azarL(29);g.save();
const h=g.createRadialGradient(cx,cy,10,cx,cy,120);h.addColorStop(0,'rgba(255,230,160,.16)');h.addColorStop(1,'rgba(255,200,100,0)');g.fillStyle=h;g.fillRect(cx-130,cy-130,260,260);
g.globalAlpha=.55;g.strokeStyle='#8a6a2a';g.lineWidth=2;g.beginPath();g.ellipse(cx,cy,96,24,-.2,Math.PI,Math.PI*2);g.stroke();
g.fillStyle='#0e0c12';g.beginPath();g.arc(cx,cy,44,0,7);g.fill();g.strokeStyle='#5a4a2a';g.lineWidth=1;g.beginPath();g.arc(cx,cy,44,0,7);g.stroke();
for(let i=0;i<24;i++){const a=i/24*6.283;g.fillStyle='rgba(224,184,74,.5)';g.fillRect(cx+Math.cos(a)*36-1,cy+Math.sin(a)*36-1,2,2)}
g.fillStyle='rgba(255,244,208,.7)';g.fillRect(cx-.6,cy-38,1.2,76);const sl=g.createLinearGradient(cx-14,0,cx+14,0);sl.addColorStop(0,'rgba(255,244,208,0)');sl.addColorStop(.5,'rgba(255,244,208,.22)');sl.addColorStop(1,'rgba(255,244,208,0)');g.fillStyle=sl;g.fillRect(cx-14,cy-40,28,80);
g.strokeStyle='#c9a24a';g.lineWidth=2;g.beginPath();g.ellipse(cx,cy,96,24,-.2,0,Math.PI);g.stroke();g.strokeStyle='#6a5428';g.lineWidth=1;g.beginPath();g.ellipse(cx,cy,74,62,.6,.3,2.4);g.stroke();
for(let i=0;i<14;i++){const x=cx-150+r()*120,y=cy+40+r()*60;g.fillStyle=`rgba(159,216,255,${.25+r()*.35})`;g.fillRect(x,y,1,1)}
g.restore()};
const lejAnillos=g=>{const r=azarL(41);g.save();
[[620,420,470,26,.4,'rgba(168,132,46,.2)'],[620,420,420,10,.3,'rgba(224,184,74,.16)'],[-120,-260,420,14,.35,'rgba(122,92,36,.2)']].forEach(([cx,cy,R,w,a,col])=>{g.strokeStyle=col;g.lineWidth=w;g.beginPath();g.arc(cx,cy,R,0,7);g.stroke()});
g.strokeStyle='rgba(255,216,106,.25)';g.lineWidth=1;g.beginPath();g.arc(620,420,483,3.4,4.7);g.stroke();
for(let i=0;i<30;i++){const a=3.3+r()*1.5,R=462+r()*16,x=620+Math.cos(a)*R,y=420+Math.sin(a)*R;g.fillStyle=`rgba(255,216,106,${.2+r()*.35})`;g.fillRect(x,y,2,2)}
for(let i=0;i<12;i++){const a=.5+r()*1.2,R=415+r()*10,x=-120+Math.cos(a)*R,y=-260+Math.sin(a)*R;g.fillStyle=`rgba(255,216,106,${.2+r()*.3})`;g.fillRect(x,y,2,2)}
g.restore()};

CAMPANAS.push({
id:'arca',n:'El Arca',col:'#e0b84a',
sectores:[
{n:'La Antesala',d:'Más allá del cementerio: ruinas precursoras de obsidiana y oro, y la flota de la Armada bloqueando el paso.',
cielo:['#120f18','#05040a','rgba(201,162,74,.12)'],
planeta:{n:'Las ruinas de la Antesala',f:planetaAntesala},
propios:['control'],
jefe:{n:'La nave insignia de Hask',ops:{
a:{n:'A · El bloqueo',d:'La insignia atravesada en el paso, con su lanza de oro bajo la proa, dos fragatas de escolta y una fila de balizas azules de lado a lado.',f:insBloqueo},
b:{n:'B · El dique de hueso',d:'Fondeada dentro del costillar de un leviatán muerto, como en un dique seco, con los focos de la Armada encendidos sobre el hueso.',f:insDique},
c:{n:'C · El arco tomado',d:'La flota ha convertido un gran arco precursor en su puerta: andamios y focos sobre la obsidiana, y la insignia de frente, amarrada en medio.',f:insArco}}},
elite:{n:'El Heraldo',ops:{
a:{n:'A · El nicho',d:'Un monolito de obsidiana con un nicho. Dentro duerme el Heraldo, con los cuatro brazos recogidos, y su ojo se enciende al oír la llave.',f:herNicho},
b:{n:'B · Los tres portales',d:'Una losa de obsidiana que flota, con tres portales de oro abiertos de los que salen vigías. El ojo del Heraldo los vigila desde arriba.',f:herPortales},
c:{n:'C · La torre que canta',d:'Una aguja de obsidiana con cuatro anillos de oro alrededor y el ojo en la punta, que suelta ondas: «que se abran los caminos».',f:herTorre}}}},
{n:'Los Anillos',d:'Anillos gigantes giran alrededor del Arca. Dentro hay estaciones precursoras abandonadas, y Ojo Rojo caza entre ellas.',
cielo:['#15110a','#060504','rgba(224,184,74,.13)'],
planeta:{n:'Dentro de los anillos',f:planetaAnillos},
propios:[],
jefe:{n:'El Cazador del Comprador',ops:{
a:{n:'A · Bajo el anillo',d:'La raya negra pegada a la cara de abajo de un anillo, en su sombra. Solo se le ven los dos puntos de oro del Comprador y dos naves cazadoras.',f:cazAnillo},
b:{n:'B · La red dorada',d:'Una trampa: una red de hilos de oro tendida entre dos estaciones, con un pecio atrapado y la marca del Comprador en el nudo.',f:cazRed},
c:{n:'C · El puesto de escucha',d:'Una torre negra con una gran antena y los dos puntos de oro en la cara, y naves cazadoras amarradas. Desde aquí habla el Comprador.',f:cazEscucha}}},
elite:{n:'Ojo Rojo, con piezas precursoras',ops:{
a:{n:'A · El buque remendado',d:'Su crucero granate, rehecho por el Comprador: la mitad de atrás es negra y oro, lleva parches y un garfio, y en la proa, el ojo nuevo de oro.',f:ojoBuque},
b:{n:'B · La guarida del anillo',d:'Chabolas piratas colgadas de la cara de dentro de un anillo de oro, con su bandera del ojo rojo y el ojo nuevo vigilando en lo alto.',f:ojoGuarida},
c:{n:'C · El cazadero',d:'Una estación precursora abandonada, atravesada por su garfio, con el ojo rojo pintado y rastros de luz alrededor: así caza entre los anillos.',f:ojoCazadero}}}},
{n:'El Corazón del Arca',d:'Dentro del Arca: salas doradas, glifos que se encienden y, al fondo, la puerta.',
cielo:['#1a1408','#070503','rgba(255,232,170,.12)'],
planeta:{n:'Las salas doradas',f:planetaCorazon},
propios:['cerrZ','cerrR','cerrE'],
jefe:{n:'El Guardián del Arca',ops:{
a:{n:'A · La puerta',d:'La puerta del Arca entre dos columnas de obsidiana con glifos, las tres gemas en el arco y una rendija de luz blanca. No se ve qué hay detrás.',f:guaPuerta},
b:{n:'B · La luna de anillos',d:'El Guardián de fuera: una esfera de obsidiana del tamaño de una luna, con glifos, un ojo de oro y anillos que giran y barren.',f:guaLuna},
c:{n:'C · El coloso dormido',d:'El coloso de la máscara de oro, arrodillado ante la luz de la puerta, con las tres gemas de los fragmentos en el pecho.',f:guaColoso}}},
elite:{n:'Hask, con armadura precursora',ops:{
a:{n:'A · El campamento',d:'La Armada ha acampado sobre las losas de oro: módulos grises, la bandera del almirante, un foco y la lanzadera en la que huyó.',f:hasCampamento},
b:{n:'B · La armería precursora',d:'La exoarmadura de bronce, vacía, en su cuna de anillos de oro, con el visor cian encendido. Hask viene a por ella.',f:hasArmeria},
c:{n:'C · La barricada',d:'Un pasillo dorado que lleva a la luz de la puerta, cerrado por los escudos de su guardia. En medio, el visor de Hask.',f:hasBarricada}}}}],
propios:{
control:{n:'Control de la Armada',t:'CONTROL',col:'#c9a227',ops:{
a:{n:'A · Corbeta de guardia',d:'Una corbeta de la Armada con dos fragatas al lado y el foco de inspección encendido. Es el dibujo del juego, con más detalle.',f:ctlCorbeta},
b:{n:'B · Barrera de balizas',d:'Dos torres de balizas con rayos azules de una a otra y la placa del almirante en medio, como un paso fronterizo.',f:ctlBarrera}}},
cerrZ:{n:'Cerradura del Zumbido',t:'CERRADURA',col:'#7dff9a',ops:{
a:{n:'A · La ranura con su símbolo',d:'Placa redonda de obsidiana y oro con su gema verde encendida (las otras dos, apagadas) y el panal del Enjambre en el centro.',f:cerrRanura('zumbido')},
b:{n:'B · El altar con su eco',d:'Un altar de obsidiana con su gema; encima ha crecido una colmena de quitina verde, con bichos alrededor.',f:cerrAltar('zumbido')}}},
cerrR:{n:'Cerradura del Reflejo',t:'CERRADURA',col:'#7ddcf7',ops:{
a:{n:'A · La ranura con su símbolo',d:'La misma placa, con su gema azul encendida y un cristal tallado del Velo en el centro.',f:cerrRanura('reflejo')},
b:{n:'B · El altar con su eco',d:'El mismo altar, coronado por un manojo de cristales azules del Velo.',f:cerrAltar('reflejo')}}},
cerrE:{n:'Cerradura del Eco',t:'CERRADURA',col:'#7fe3ff',ops:{
a:{n:'A · La ranura con su símbolo',d:'La misma placa, con su gema cian encendida y las ondas del canto del Leviatán en el centro.',f:cerrRanura('eco')},
b:{n:'B · El altar con su eco',d:'El mismo altar, con un arco de hueso de leviatán encima y las ondas cian que canta.',f:cerrAltar('eco')}}}},
adaptados:{
base:{n:'Puesto de la Armada',d:'Un puesto de la Armada atornillado a unas ruinas de obsidiana (en los Anillos sería la guarida de Ojo Rojo, y en el Corazón, un campamento).',f:basePuesto},
patrulla:{n:'Patrulla de la Armada',d:'Cazas grises de Hask con piezas precursoras de oro.',f:patrullaA},
mercante:{n:'Carguero de la Armada',d:'Un carguero de suministros de la flota, gris y azul.',f:mercanteA},
pecio:{n:'Restos de leviatán',d:'El cráneo y el costillar de un leviatán muerto ante el Arca, con un orbe precursor de guardia.',f:pecioLev}},
lejanos:{
arca:{n:'El Arca, a lo lejos',d:'Una puerta del tamaño de una luna, oscura, con su anillo de oro, glifos y una rendija de luz blanca; delante, las lucecitas de la flota.',f:lejArca},
anillos:{n:'Los anillos',d:'Arcos de oro gigantescos que cruzan el cielo de lado a lado, con glifos encendidos.',f:lejAnillos}}
});
})();
return CAMPANAS})();
;
const ESC_CAMP=(()=>{
const ESCENARIOS=[];

(()=>{
const SC=1.5;
function campo(x,X0,Y0,w,h,fn){X0=Math.floor(X0*SC)/SC;Y0=Math.floor(Y0*SC)/SC;const cw=Math.ceil(w*SC),ch=Math.ceil(h*SC),I0=Math.round(X0*SC),J0=Math.round(Y0*SC);
const c=document.createElement('canvas');c.width=cw;c.height=ch;const g=c.getContext('2d'),im=g.createImageData(cw,ch),d=im.data;
for(let j=0;j<ch;j++)for(let i=0;i<cw;i++){const col=fn(X0+(i+.5)/SC,Y0+(j+.5)/SC,i+I0,j+J0);if(col){const v=hx(col),a=(j*cw+i)*4;d[a]=v[0];d[a+1]=v[1];d[a+2]=v[2];d[a+3]=255}}
g.putImageData(im,0,0);x.drawImage(c,X0,Y0,cw/SC,ch/SC)}
const tx=f=>Float32Array.from({length:W*SC},(_,i)=>f((i+.5)/SC)),ty=f=>Float32Array.from({length:H*SC},(_,j)=>f((j+.5)/SC));
const onda=(fx,fy,ph)=>{const a=tx(X=>Math.sin(fx*X+ph)),b=tx(X=>Math.cos(fx*X+ph)),c=ty(Y=>Math.cos(fy*Y)),d=ty(Y=>Math.sin(fy*Y));return(i,j)=>a[i]*c[j]+b[i]*d[j]};
const tono=(rp,v,i,j)=>{v=Math.max(0,Math.min(rp.length-1.001,v));let k=v|0;if(dith(i,j,v-k)&&k<rp.length-1)k++;return rp[k]};
function cielo(x,rnd,c0='#0a0d13',c1='#06080b',n=650){campo(x,0,0,W,H,(X,Y,i,j)=>dith(i,j,Y/H*.8)?c0:c1);
for(let k=0;k<n;k++){const X=rnd()*W,Y=rnd()*H,g=k%11===0?1:.5;x.fillStyle=['#2a3040','#4a5464','#8a96a6','#d8e0e8','#e8d0a0'][rnd()*5|0];x.fillRect((X*2|0)/2,(Y*2|0)/2,g,g)}}
function nube(x,NX,NY,NR,rp,rnd,ey=1.3){const s=rnd()*10,o1=onda(.06,.035,s-.06*NX-.035*NY),o2=onda(.022,-.08,s-.022*NX+.08*NY),o3=onda(.18,.15,-.18*NX-.15*NY),o4=onda(.5,-.37,-.5*NX+.37*NY),o5=onda(.2,.55,-.2*NX-.55*NY);
campo(x,NX-NR,NY-NR/ey,NR*2,NR*2/ey,(X,Y,i,j)=>{const a=X-NX,b=(Y-NY)*ey,n=o1(i,j)*.15+o2(i,j)*.15+o3(i,j)*.04+o4(i,j)*o5(i,j)*.03,d=Math.sqrt(a*a+b*b)/NR+n;
if(d>=1)return null;const v=(1-d)*rp.length;let k=v|0;if(dith(i,j,v-k))k++;return k>0?rp[Math.min(rp.length-1,k-1)]:null})}
function disco(x,PX,PY,PR,rp,{lx=-1,ly=-1,ruido=0,sem=0,borde='#07080a',extra=null}={}){const L=Math.hypot(lx,ly);lx/=L;ly/=L;
campo(x,Math.max(0,PX-PR-4),Math.max(0,PY-PR-4),Math.min(W,PX+PR+4)-Math.max(0,PX-PR-4),Math.min(H,PY+PR+4)-Math.max(0,PY-PR-4),(X,Y,i,j)=>{const dx=X-PX,dy=Y-PY,d=Math.sqrt(dx*dx+dy*dy);if(d>PR*(1+ruido*.95))return null;const an=ruido?Math.atan2(dy,dx):0,
r=ruido?PR*(1+ruido*(Math.sin(an*3+sem)*.5+Math.sin(an*7+sem*2)*.3+Math.sin(an*17+sem)*.12)):PR;if(d>r)return null;if(d>r-1)return borde;
let l=(dx*lx+dy*ly)/r*.55+.5-d/r*.18;if(extra){const e=extra(X,Y,dx,dy,d,r);if(e&&e[0]==='#')return e;if(typeof e==='number')l+=e}
return tono(rp,l*rp.length,i,j)})}
const pol=(x,pts,col)=>{x.fillStyle=col;x.beginPath();pts.forEach(([a,b],k)=>k?x.lineTo(a,b):x.moveTo(a,b));x.closePath();x.fill()};
const lin=(x,x1,y1,x2,y2,col,w)=>{x.strokeStyle=col;x.lineWidth=w;x.beginPath();x.moveTo(x1,y1);x.lineTo(x2,y2);x.stroke()};
const sitios=(rnd,n,fuera)=>sitiosE(rnd,n*3).filter(([X,Y])=>!fuera(X,Y)).slice(0,n);
const ORO='#c9a227',ORO2='#8a6e1e',ORO3='#e8c860',AZL='#9fd8ff',ARE='#9fe8ff';
const caja2=(x,X,Y,w,h,col,p)=>{cajaE(x,X,Y,w,h,col,p);x.fillStyle=ORO;alfa(x,.8,()=>x.fillRect(X+2,Y+h/2-1,w-4,1.5));x.fillStyle='#d8dce4';alfa(x,.5,()=>{x.fillRect(X+3,Y+2.5,4,.8);x.fillRect(X+3,Y+4,6,.8)})};
function emblema(x,X,Y,k,col,fondo){x.fillStyle=fondo;x.beginPath();x.moveTo(X-5*k,Y-5*k);x.lineTo(X+5*k,Y-5*k);x.lineTo(X+5*k,Y+1*k);x.lineTo(X,Y+6*k);x.lineTo(X-5*k,Y+1*k);x.closePath();x.fill();
x.strokeStyle=col;x.lineWidth=.6*k;x.stroke();x.fillStyle=col;x.beginPath();x.moveTo(X-3.6*k,Y-1.6*k);x.lineTo(X,Y-3.6*k);x.lineTo(X+3.6*k,Y-1.6*k);x.lineTo(X,Y+.4*k);x.closePath();x.fill();x.fillRect(X-.5*k,Y+.8*k,1*k,3*k)}
function estandarteA(x,X){x.fillStyle='#07080a';x.fillRect(X-.5,WTE-1,15,27);x.fillStyle='#3a4658';x.fillRect(X,WTE-1,14,25);x.beginPath();x.moveTo(X,WTE+24);x.lineTo(X+7,WTE+20);x.lineTo(X+14,WTE+24);x.fill();
x.fillStyle=ORO;x.fillRect(X,WTE-1,14,1);x.fillRect(X+1,WTE+1,.6,20);x.fillRect(X+12.4,WTE+1,.6,20);emblema(x,X+7,WTE+9,1.1,ORO,'#2a3444')}
const PCA={s:['#3b424c','#383f48','#343b44'],junta:'#1a1e25',brillo:'#525c69',rem:'#6e7a8a',pared:'#20262e',pared2:'#2b323c',tubo:'#465262',luz:'#dcecff',alerta:ORO,acento:AZL,caja:['#4e5866','#56606e','#5a5444'],mancha:'#15191f'};
function corbetaRevista(s){const rnd=rngE(s*977+4211),p=PCA,[c,x]=cv2(W,H),pools=[];
sueloE(x,p,rnd);
const t=22,X0=W/2,Y0=H/2;x.fillStyle='#252d3a';x.fillRect(X0-t,WTE,2*t,H-2*WTE);x.fillRect(WTE,Y0-t,W-2*WTE,2*t);
x.fillStyle='#2b3444';x.fillRect(X0-t+3,WTE,2*t-6,H-2*WTE);x.fillRect(WTE,Y0-t+3,W-2*WTE,2*t-6);
alfa(x,.8,()=>{x.fillStyle=ORO2;for(const sg of[-1,1]){x.fillRect(X0+sg*t-(sg>0?1:0),WTE,1,Y0-t-WTE);x.fillRect(X0+sg*t-(sg>0?1:0),Y0+t,1,H-WTE-Y0-t);x.fillRect(WTE,Y0+sg*t-(sg>0?1:0),X0-t-WTE,1);x.fillRect(X0+t,Y0+sg*t-(sg>0?1:0),W-WTE-X0-t,1)}});
alfa(x,.35,()=>{x.fillStyle=ORO2;for(let k=WTE+14;k<Y0-t-20;k+=20){for(const[a,b,d]of[[X0,k,1],[X0,H-k,-1]]){x.beginPath();x.moveTo(a-6,b);x.lineTo(a,b+4*d);x.lineTo(a+6,b);x.lineTo(a+6,b+1.4*d);x.lineTo(a,b+5.4*d);x.lineTo(a-6,b+1.4*d);x.fill()}}
for(let k=WTE+16;k<X0-t-30;k+=24){for(const[a,b,d]of[[k,Y0,1],[W-k,Y0,-1]]){x.beginPath();x.moveTo(a,b-6);x.lineTo(a+4*d,b);x.lineTo(a,b+6);x.lineTo(a+1.4*d,b+6);x.lineTo(a+5.4*d,b);x.lineTo(a+1.4*d,b-6);x.fill()}}});
x.fillStyle='#232a36';x.beginPath();x.arc(X0,Y0,30,0,6.283);x.fill();alfa(x,.55,()=>{x.strokeStyle=ORO2;x.lineWidth=1;x.beginPath();x.arc(X0,Y0,30,0,6.283);x.stroke();x.lineWidth=.5;x.beginPath();x.arc(X0,Y0,26,0,6.283);x.stroke();emblema(x,X0,Y0-1,3,ORO2,'#2b3444')});
for(const sd of[0,1])for(const Y of[44,H-44-74]){const X=sd?W-WTE-14:WTE+2;x.fillStyle='#07080a';x.fillRect(X-.5,Y-.5,13,75);x.fillStyle='#2a313b';x.fillRect(X,Y,12,74);x.fillStyle=p.brillo;x.fillRect(X,Y,12,.5);
for(let k=4;k<72;k+=6){const vac=rnd()<.15;if(vac)continue;x.fillStyle='#181c22';x.fillRect(X+1,Y+k-1,10,3);x.fillStyle='#6a7482';x.fillRect(sd?X+1:X+3,Y+k-.5,8,1.6);x.fillStyle='#5a4632';x.fillRect(sd?X+8:X+1,Y+k-.8,3,2.2);x.fillStyle=ORO;x.fillRect(X+5.5,Y+k,.8,.8)}
pools.push([sd?X-4:X+16,Y+37,30,AZL,.18])}
for(const[a,b]of[[54,250],[W-250,W-54]])for(let X=a;X<b;X+=13){x.fillStyle='#07080a';x.fillRect(X-.5,H-WTE-15,13,15);const ab=rnd()<.12;x.fillStyle=ab?'#12161c':'#46505c';x.fillRect(X,H-WTE-14.5,12,14);
if(ab){x.fillStyle='#46505c';x.fillRect(X+9,H-WTE-14.5,3,14);x.fillStyle='#2a3038';x.fillRect(X+2,H-WTE-12,6,4)}else{x.fillStyle='#56606e';x.fillRect(X,H-WTE-14.5,12,.5);x.fillStyle='#2a3038';for(let k=0;k<3;k++)x.fillRect(X+3,H-WTE-12+k*1.6,6,.5);x.fillStyle=ORO;x.fillRect(X+5,H-WTE-5,2,1)}}
{const izq=rnd()<.5,X=izq?82:W-82-62,Y=52;x.fillStyle='#07080a';x.fillRect(X-1,Y-1,64,36);x.fillStyle='#2b323c';x.fillRect(X,Y,62,34);x.fillStyle='#0a1420';x.fillRect(X+3,Y+3,56,28);
x.strokeStyle='#2a5a7a';x.lineWidth=.4;for(let k=0;k<56;k+=7){x.beginPath();x.moveTo(X+3+k,Y+3);x.lineTo(X+3+k,Y+31);x.stroke()}for(let k=0;k<28;k+=7){x.beginPath();x.moveTo(X+3,Y+3+k);x.lineTo(X+59,Y+3+k);x.stroke()}
x.fillStyle=AZL;for(let k=0;k<6;k++)x.fillRect(X+8+rnd()*46,Y+7+rnd()*20,1,1);x.fillStyle='#ff5a4a';x.fillRect(X+14+rnd()*30,Y+10+rnd()*12,1.4,1.4);x.strokeStyle=AZL;x.lineWidth=.5;alfa(x,.7,()=>{x.beginPath();x.arc(X+31,Y+17,9,0,6.283);x.stroke()});
x.fillStyle=ORO;x.fillRect(X,Y,62,.8);pools.push([X+31,Y+17,48,AZL,.5]);
consolaE(x,izq?W-104-22:104,Y-2,p,AZL,pools)}
for(const[X,Y]of sitios(rnd,3,(X,Y)=>Math.abs(X+22-W/2)<t+34||Math.abs(Y+9-H/2)<t+22||Y<92||Y>H-80))pilaE2(x,X,Y,rnd,p);
paredesE(x,p);puertasE(x,p);lamparasE(x,p,pools);
for(const X of[60,200,W-214,W-74])estandarteA(x,X);
for(const X of[30,W-30])for(const Y of[H/2-40,H/2+40]){x.fillStyle=AZL;x.fillRect(X-1,Y-1,2,2);pools.push([X,Y,16,AZL,.4])}
light(x,W,H,pools,.5);return c}
function pilaE2(x,X,Y,rnd,p){const n=2+(rnd()*3|0);for(let i=0;i<n;i++)caja2(x,X+(i%2)*23,Y+((i/2)|0)*18,22,17,p.caja[rnd()*3|0],p)}
const PCB={s:['#30353d','#2d3239','#2a2e35'],junta:'#121519',brillo:'#4a515c',rem:'#5e6876',pared:'#1a1e24',pared2:'#252a31',tubo:'#3e4856',luz:'#ff8a6a',alerta:'#d0a82a',acento:'#ff5a4a',caja:['#4a5260','#525a46','#3e4652'],mancha:'#0e1014'};
function torpedo(x,X,Y,L){x.fillStyle='#07080a';x.fillRect(X-1,Y-3.5,L+2,7);x.fillStyle='#5f6c7c';x.fillRect(X,Y-3,L-8,6);x.fillStyle='#8a97a6';x.fillRect(X,Y-3,L-8,1);x.fillStyle='#424d5c';x.fillRect(X,Y+1.6,L-8,1.4);
x.fillStyle=ORO;x.beginPath();x.moveTo(X+L-8,Y-3);x.lineTo(X+L,Y);x.lineTo(X+L-8,Y+3);x.fill();x.fillStyle='#b8322a';x.fillRect(X+L-14,Y-3,2.5,6);x.fillStyle='#2e3642';x.fillRect(X-2,Y-5,4,10);x.fillStyle=ORO2;x.fillRect(X+6,Y-3,.8,6)}
function santabarbara(s){const rnd=rngE(s*977+7717),p=PCB,[c,x]=cv2(W,H),pools=[];
x.fillStyle='#0d0f13';x.fillRect(WTE,WTE,W-2*WTE,H-2*WTE);
for(let k=0;k<5;k++){const Y=WTE+20+rnd()*(H-2*WTE-40),w=3+rnd()*4;x.fillStyle='#1c2128';x.fillRect(WTE,Y,W-2*WTE,w);x.fillStyle='#262c35';x.fillRect(WTE,Y,W-2*WTE,.8)}
for(let k=0;k<4;k++){const X=WTE+20+rnd()*(W-2*WTE-40),w=3+rnd()*3;x.fillStyle='#1a1e25';x.fillRect(X,WTE,w,H-2*WTE)}
for(let k=0;k<3;k++){const Y=WTE+30+rnd()*(H-2*WTE-60);x.strokeStyle=['#3a1a1a','#3a3214','#14283a'][k];x.lineWidth=1.2;x.beginPath();x.moveTo(WTE,Y);for(let X=WTE;X<=W-WTE;X+=40)x.lineTo(X,Y+Math.sin(X*.02+k*2)*14);x.stroke()}
x.fillStyle='#2a2f37';for(let X=WTE;X<W-WTE;X+=4)x.fillRect(X,WTE,1.4,H-2*WTE);for(let Y=WTE;Y<H-WTE;Y+=4)x.fillRect(WTE,Y,W-2*WTE,1.4);
for(let X=WTE;X<W-WTE;X+=40){x.fillStyle='#3a4049';x.fillRect(X,WTE,2,H-2*WTE);x.fillStyle='#4a515c';x.fillRect(X,WTE,.5,H-2*WTE)}for(let Y=WTE;Y<H-WTE;Y+=40){x.fillStyle='#3a4049';x.fillRect(WTE,Y,W-2*WTE,2);x.fillStyle='#4a515c';x.fillRect(WTE,Y,W-2*WTE,.5)}
const chapa=(X,Y,w,h)=>{x.fillStyle='#07080a';x.fillRect(X-1,Y-1,w+2,h+2);for(let i=0;i<w;i+=26)for(let j=0;j<h;j+=26){x.fillStyle=p.s[rnd()*3|0];x.fillRect(X+i,Y+j,Math.min(26,w-i),Math.min(26,h-j));x.fillStyle=p.brillo;x.fillRect(X+i,Y+j,Math.min(26,w-i),.5);x.fillStyle=p.junta;x.fillRect(X+i+Math.min(26,w-i)-.5,Y+j,.5,Math.min(26,h-j))}
alfa(x,.5,()=>{x.fillStyle=p.brillo;for(let k=0;k<(w*h)/700;k++)x.fillRect(X+rnd()*w,Y+rnd()*h,2+rnd()*8,.5)})};
const rx=168,ry=104,an=24;
chapa(W/2-12,WTE,24,H/2-ry-WTE);chapa(W/2-12,H/2+ry,24,H-WTE-H/2-ry);chapa(WTE,H/2-12,W/2-rx-WTE,24);chapa(W/2+rx,H/2-12,W-WTE-W/2-rx,24);
chapa(W/2-rx,H/2-ry,2*rx,an);chapa(W/2-rx,H/2+ry-an,2*rx,an);chapa(W/2-rx,H/2-ry+an,an,2*ry-2*an);chapa(W/2+rx-an,H/2-ry+an,an,2*ry-2*an);
alfa(x,.85,()=>{franjasE(x,W/2-rx,H/2-ry-1.5,2*rx,1.5,p);franjasE(x,W/2-rx,H/2+ry,2*rx,1.5,p)});
alfa(x,.09,()=>{x.fillStyle=ORO;x.font='bold 30px monospace';x.textAlign='center';x.textBaseline='middle';x.fillText('B-'+(2+(s%7)),W/2,H/2)});
for(const[a,b]of[[44,262],[W-262,W-44]]){x.fillStyle='#07080a';x.fillRect(a-1,WTE+4,b-a+2,38);x.fillStyle='#1a1e24';x.fillRect(a,WTE+5,b-a,36);alfa(x,.8,()=>{franjasE(x,a,WTE+5,b-a,1.6,p);franjasE(x,a,WTE+39.4,b-a,1.6,p)});
const L=(b-a-16)/2;for(const[k,Y]of[[0,WTE+14],[1,WTE+32]])for(let q=0;q<2;q++)if(rnd()>.12)torpedo(x,a+6+q*(L+4),Y,L);}
for(const[a,b]of[[44,250],[W-250,W-44]]){const Y=H-WTE-34;x.fillStyle='#07080a';x.fillRect(a-1,Y-1,b-a+2,30);x.fillStyle='#1a1e24';x.fillRect(a,Y,b-a,28);
for(let X=a+6;X<b-4;X+=9)for(let j=0;j<3;j++){if(rnd()<.1)continue;const cx=X,cy=Y+5+j*9;x.fillStyle='#07080a';x.beginPath();x.arc(cx,cy,3.6,0,6.283);x.fill();x.fillStyle=rnd()<.2?'#8a97a6':ORO;x.beginPath();x.arc(cx,cy,3.1,0,6.283);x.fill();x.fillStyle=ORO3;x.fillRect(cx-1.6,cy-1.6,1.2,1.2);x.fillStyle='#5a3a14';x.fillRect(cx-.5,cy-.5,1,1)}}
for(const sd of[0,1])for(const Y of[64,H-110]){const X=sd?W-WTE-50:WTE+8;for(let i=0;i<2;i++)caja2(x,X+i*23,Y+(rnd()<.5?0:2),22,17,p.caja[rnd()*3|0],p);if(rnd()<.6)caja2(x,X+(rnd()<.5?0:23),Y+20,22,17,p.caja[rnd()*3|0],p)}
paredesE(x,p);puertasE(x,p);lamparasE(x,p,pools);
for(const[X,Y]of[[WTE+8,WTE+8],[W-WTE-8,WTE+8],[WTE+8,H-WTE-8],[W-WTE-8,H-WTE-8]]){x.fillStyle='#07080a';x.beginPath();x.arc(X,Y,5,0,6.283);x.fill();x.fillStyle='#8a1a14';x.beginPath();x.arc(X,Y,4.2,0,6.283);x.fill();x.fillStyle='#ff5a4a';x.beginPath();x.arc(X,Y,2.4,0,6.283);x.fill();x.fillStyle='#ffd0c0';x.fillRect(X-.6,Y-.6,1.2,1.2);
const a=rnd()*6.28;alfa(x,.1,()=>{x.fillStyle='#ff4a3a';x.beginPath();x.moveTo(X,Y);x.arc(X,Y,80,a,a+.5);x.fill()});pools.push([X,Y,70,'#ff3a2a',.45])}
for(const X of[30,W-30])for(const Y of[H/2-40,H/2+40]){x.fillStyle='#ff5a4a';x.fillRect(X-1,Y-1,2,2);pools.push([X,Y,18,'#ff3a2a',.4])}
light(x,W,H,pools,.7);return c}
const GEO='#b07bff';
function grietas(x,pools,col='#120810'){for(const[X,Y]of CRACKS){if(MOTOR.tinta)x.canvas._gr=1;else for(let k=-14;k<15;k++){x.fillStyle=col;x.fillRect(X+k,Y+Math.round(Math.sin(k*.5)*3),2,3)}pools.push([X,Y,30,GEO,.4])}}
const ROCA=['#2e2723','#352d28','#3c332d','#433932','#4b4038'];
function minaGaleria(s){const rnd=rngE(s*313+9001),[c,x]=cv2(W,H),pools=[];const s0=rnd()*10;
{const A=tx(X=>Math.sin(X*.045+s0)),B=ty(Y=>Math.cos(Y*.06)),o2=onda(.02,-.02,s0),o3=onda(.23,.17,0),o4=onda(.9,.4,0),o5=onda(-.3,.8,0);
campo(x,0,0,W,H,(X,Y,i,j)=>tono(ROCA,(A[i]*B[j]+o2(i,j)*.7+o3(i,j)*.22+o4(i,j)*o5(i,j)*.14+2)/4*5,i,j))}
for(let k=0;k<160;k++){const X=WTE+rnd()*(W-2*WTE),Y=WTE+rnd()*(H-2*WTE),a=rnd()*3;alfa(x,.5,()=>{x.strokeStyle=rnd()<.5?'#1a1512':'#54483c';x.lineWidth=.6;x.beginPath();x.moveTo(X,Y);x.lineTo(X+Math.cos(a)*(2+rnd()*4),Y+Math.sin(a)*(2+rnd()*4));x.stroke()})}
for(let k=0;k<90;k++){x.fillStyle=rnd()<.5?'#4a4038':'#1c1714';x.fillRect(rnd()*W,rnd()*H,1+rnd(),1)}
const vx=188+rnd()*18,via=[];for(let Y=-4;Y<=H+4;Y+=4)via.push([vx+Math.sin(Y*.012+s0)*6,Y]);
const ram=[];{const y0=236+rnd()*14;for(let t=0;t<=1;t+=.04){const a=t*Math.PI/2;ram.push([vx+Math.sin(y0*.012+s0)*6+70*(1-Math.cos(a)),y0+70*Math.sin(a)])}const[ex,ey]=ram[ram.length-1];for(let X=ex+4;X<470;X+=4)ram.push([X,ey])}
for(const P of[via,ram])railes(x,P);
vagoneta(x,via[(H*.12/4|0)+(rnd()*6|0)][0],via[(H*.12/4|0)][1]+rnd()*20,true,rnd,pools);
{const[ex,ey]=ram[ram.length-1];vagoneta(x,ex-12,ey,false,rnd,pools);if(rnd()<.6)vagoneta(x,ex-40,ey,false,rnd,pools)}
const pared=(pts)=>{pol(x,pts,'#120f0d');x.strokeStyle='#5a4c40';x.lineWidth=.8;x.beginPath();pts.slice(1,-1).forEach(([a,b],k)=>k?x.lineTo(a,b):x.moveTo(a,b));x.stroke()};
const ondas=(L,base,amp,sm)=>{const o=[];for(let t=0;t<=L;t+=10)o.push([t,base+Math.max(0,(Math.sin(t*.05+sm)*.5+Math.sin(t*.13+sm*2)*.3+.4)*amp)+(t<70||t>L-70?(70-Math.min(t,L-t))*.5:0)]);return o};
{const a=ondas(W,12,14,s0);pared([[0,-2],...a.map(([t,d])=>[t,d]),[W,-2]]);const b=ondas(W,12,14,s0+3);pared([[0,H+2],...b.map(([t,d])=>[t,H-d]),[W,H+2]]);
const l=ondas(H,8,10,s0+5);pared([[-2,0],...l.map(([t,d])=>[d,t]),[-2,H]]);const r=ondas(H,8,10,s0+7);pared([[W+2,0],...r.map(([t,d])=>[W-d,t]),[W+2,H]])}
for(let k=0;k<7;k++){const lado=k%4,t=.1+rnd()*.8,X=lado===2?14:lado===3?W-14:t*W,Y=lado===0?14:lado===1?H-14:t*H;if(Math.abs(X-W/2)<40)continue;
for(let q=0;q<7;q++){const a=X+(rnd()-.5)*22,b=Y+(rnd()-.5)*12;x.fillStyle=q%3?'#c87a2a':'#ffc070';x.beginPath();x.moveTo(a,b-2.4);x.lineTo(a+1.6,b);x.lineTo(a,b+2.4);x.lineTo(a-1.6,b);x.fill()}pools.push([X,Y,30,'#ffa040',.4])}
for(let X=70+rnd()*30;X<W-60;X+=118){for(const[Y,sg]of[[28,1],[H-28,-1]]){if(Math.abs(X-W/2)<36)continue;x.fillStyle='#07080a';x.fillRect(X-4,Y-4,8,8);x.fillStyle='#6a4a2a';x.fillRect(X-3.5,Y-3.5,7,7);x.fillStyle='#8a643a';x.fillRect(X-3.5,Y-3.5,7,1.2);x.fillStyle='#3a2614';x.fillRect(X-1.5,Y-1.5,3,3);
const lx=X+9,ly=Y+sg*4;x.fillStyle='#07080a';x.fillRect(lx-2,ly-2,4,4);x.fillStyle='#ffd08a';x.fillRect(lx-1.4,ly-1.4,2.8,2.8);x.fillStyle='#fff4d0';x.fillRect(lx-.5,ly-.5,1,1);pools.push([lx,ly+sg*10,58,'#ffb050',.5])}}
for(const[X,Y]of sitios(rnd,4,(X,Y)=>Math.abs(X-vx)<30||Math.abs(X-W/2)<120&&Math.abs(Y-H/2)<110)){const q=rnd();
if(q<.35){for(let k=0;k<4;k++){x.fillStyle='#07080a';x.fillRect(X-.5,Y+k*3.4-.5,31,3.4);x.fillStyle=k%2?'#6a4a2a':'#7a5632';x.fillRect(X,Y+k*3.4,30,2.6)}}
else if(q<.7){for(let k=0;k<2;k++){const a=X+k*15;x.fillStyle='#07080a';x.fillRect(a-.5,Y-.5,14,11);x.fillStyle='#8a2a20';x.fillRect(a,Y,13,10);x.fillStyle='#ffd08a';x.fillRect(a+2,Y+4,9,1.6);x.fillStyle='#5a1a14';x.fillRect(a,Y+8,13,2)}}
else for(let k=0;k<3;k++)bidonE(x,X+k*13,Y+(k%2)*5,['#5a4a36','#4a4a42','#6c3b33'][k],{junta:'#1a1512',alerta:'#a8662a'})}
for(const[X,Y]of sitios(rnd,2,(X,Y)=>Math.abs(X-vx)<34)){const r=10+rnd()*8;x.fillStyle='#1e2228';x.beginPath();x.ellipse(X,Y,r,r*.5,0,0,6.283);x.fill();x.fillStyle='#2a3038';x.beginPath();x.ellipse(X-r*.15,Y-r*.08,r*.7,r*.3,0,0,6.283);x.fill();x.fillStyle='#3a4450';x.fillRect(X-r*.5,Y-r*.2,r*.5,.6);
x.strokeStyle='#5a4c40';x.lineWidth=.5;x.beginPath();x.ellipse(X,Y,r,r*.5,0,3.3,6);x.stroke();x.fillStyle='#ffd08a';x.fillRect(X-r*.3,Y-1,2,.6)}
for(const[X,Y]of sitios(rnd,3,(X,Y)=>Math.abs(X-vx)<34))for(let k=0;k<4;k++)x.drawImage(ROCKS[[0,2,0,1][k]],X+(k%2)*12+rnd()*4,Y+(k>>1)*9+rnd()*3);
grietas(x,pools);
light(x,W,H,pools,.75);return c}
function railes(x,P){const N=P.length;
for(let k=1;k<N;k+=2){const[a,b]=P[k],[c2,d]=P[Math.min(N-1,k+1)],[e,f]=P[k-1],tx=c2-e,ty=d-f,L=Math.hypot(tx,ty)||1,nx=-ty/L,ny=tx/L;x.strokeStyle='#07080a';x.lineWidth=3.4;x.beginPath();x.moveTo(a-nx*8,b-ny*8);x.lineTo(a+nx*8,b+ny*8);x.stroke();x.strokeStyle='#4a3424';x.lineWidth=2.4;x.stroke()}
for(const o of[-4.5,4.5]){const Q=P.map(([a,b],k)=>{const[c2,d]=P[Math.min(N-1,k+1)],[e,f]=P[Math.max(0,k-1)],tx=c2-e,ty=d-f,L=Math.hypot(tx,ty)||1;return[a-ty/L*o,b+tx/L*o]});
for(const[col,w]of[['#07080a',2.6],['#7a7a80',1.5],['#b0b0b6',.5]]){x.strokeStyle=col;x.lineWidth=w;x.beginPath();Q.forEach(([a,b],k)=>k?x.lineTo(a,b):x.moveTo(a,b));x.stroke()}}}
function vagoneta(x,X,Y,vert,rnd,pools){const w=vert?18:26,h=vert?26:18;X-=w/2;Y-=h/2;x.fillStyle='#07080a';x.fillRect(X-1,Y-1,w+2,h+2);x.fillStyle='#4a4e54';x.fillRect(X,Y,w,h);x.fillStyle='#6a6e74';x.fillRect(X,Y,w,1);x.fillRect(X,Y,1,h);x.fillStyle='#24262a';x.fillRect(X+2,Y+2,w-4,h-4);
for(let k=0;k<9;k++){const a=X+3+rnd()*(w-6),b=Y+3+rnd()*(h-6),r=1.4+rnd()*1.6;x.fillStyle=rnd()<.35?'#d08a3a':'#5a5048';x.beginPath();x.arc(a,b,r,0,6.283);x.fill();x.fillStyle='#ffffff20';x.fillRect(a-r*.5,b-r*.5,r*.6,r*.6)}
pools.push([X+w/2,Y+h/2,16,'#ffa040',.3])}
const REG=['#34302c','#3b3631','#423c36','#49423b','#504840'];
function minaCantera(s){const rnd=rngE(s*313+5113),[c,x]=cv2(W,H),pools=[];const s0=rnd()*10,der=rnd()<.5,
CX=der?160:W-160,CY=H+700,CR=1095;
const PX=W/2,PY=H/2,PAS=30,F0=78,LX=-.6,LY=-.8;
const A=tx(X=>Math.sin(X*.05+s0)*.5),B=ty(Y=>Math.cos(Y*.07)),o2=onda(.31,.23,0),o3=onda(1.1,-.7,0),w1=onda(.03,.04,s0),w2=onda(.08,-.06,s0*2),CR2=CR*CR;
campo(x,0,0,W,H,(X,Y,i,j)=>{if((X-CX)*(X-CX)+(Y-CY)*(Y-CY)>CR2)return dith(i,j,.3)?'#0a0d13':'#06080b';
const dx=(X-PX)/1.45,dy=Y-PY,r=Math.sqrt(dx*dx+dy*dy)||1,e=r+w1(i,j)*6+w2(i,j)*2.5,n=A[i]*B[j]+o2(i,j)*.18+o3(i,j)*.1;
if(e<F0)return tono(REG,1.2+n,i,j);
const k=(e-F0)/PAS,f=k%1;
if(f<.12){const luz=(dx*LX+dy*LY)/r;return luz>0?tono(REG,3+n+luz,i,j):tono(['#2a2622','#302b26','#37312b'],1.6+n+luz,i,j)}
return tono(REG,1.6+Math.min(1.4,k*.35)+n+(f<.3?-.4:0),i,j)});
for(let k=0;k<160;k++){const X=rnd()*W,Y=rnd()*H*.5;if(Math.hypot(X-CX,Y-CY)<=CR+2)continue;x.fillStyle=['#4a5464','#8a96a6','#d8e0e8'][rnd()*3|0];x.fillRect(X,Y,k%9?.5:1,k%9?.5:1)}
x.strokeStyle='#7a6e60';x.lineWidth=1;x.beginPath();x.arc(CX,CY,CR,-Math.PI/2-.8,-Math.PI/2+.8);x.stroke();x.strokeStyle='#07080a';x.lineWidth=.6;x.beginPath();x.arc(CX,CY,CR+.8,-Math.PI/2-.8,-Math.PI/2+.8);x.stroke();
for(let k=0;k<10;k++){const a=-Math.PI/2+(der?1:-1)*(.2+rnd()*.32),R=CR-2-rnd()*10,X=CX+Math.cos(a)*R,Y=CY+Math.sin(a)*R;if(X<0||X>W||Y<0)continue;x.drawImage(ROCKS[rnd()*3|0],X-8,Y-8)}
{const sx=der?W:0;for(let k=0;k<26;k++){const t=rnd(),X=sx+(der?-1:1)*t*220,Y=4+t*40+(rnd()-.5)*20;if(Math.hypot(X-CX,Y-CY)<=CR+3)continue;const r=.6+rnd()*1.8;x.fillStyle='#3a3228';x.beginPath();x.arc(X,Y,r,0,6.283);x.fill()}}
{const pts=[];for(let t=0;t<=1;t+=.01){const a=(der?3.6:-.6)+(der?-1:1)*t*4.2,r=F0-6+t*(PAS*4.4);pts.push([PX+Math.cos(a)*r*1.45,PY+Math.sin(a)*r])}
for(const o of[-3.2,3.2]){alfa(x,.55,()=>{x.strokeStyle='#26221e';x.lineWidth=1.6;x.beginPath();pts.forEach(([a,b],k)=>k?x.lineTo(a+o*.4,b+o):x.moveTo(a+o*.4,b+o));x.stroke()})}}
{const X=der?14:W-80,Y=H-58;x.fillStyle='#07080a';x.fillRect(X-1,Y-1,66,46);x.fillStyle='#24201c';x.fillRect(X,Y,64,8);x.fillRect(X,Y+36,64,8);for(let k=2;k<64;k+=4){x.fillStyle='#3a342e';x.fillRect(X+k,Y+1,2,6);x.fillRect(X+k,Y+37,2,6)}
x.fillStyle='#b08a2a';x.fillRect(X+4,Y+8,56,28);x.fillStyle='#d0a84a';x.fillRect(X+4,Y+8,56,1.2);x.fillStyle='#7a5e1a';x.fillRect(X+4,Y+31,56,5);franjasE(x,X+4,Y+31,56,2,{alerta:'#d0a82a'});
x.fillStyle='#2a3038';x.fillRect(X+8,Y+12,14,12);x.fillStyle='#7fd8ff';x.fillRect(X+10,Y+14,10,4);
x.fillStyle='#07080a';x.fillRect(X+34,Y+2,10,40);x.fillStyle='#5a5a60';x.fillRect(X+35,Y+3,8,38);for(let k=4;k<38;k+=5){x.fillStyle='#3a3a40';x.fillRect(X+35,Y+3+k,8,.8)}
x.fillStyle='#ff5a4a';x.fillRect(X+38,Y+3,2,2);pools.push([X+39,Y+4,16,'#ff4a3a',.5],[X+15,Y+16,40,'#e8eef8',.3])}
{const x1=der?W-60:60,y1=H-150,x2=der?W-178:178,y2=H-198,an=Math.atan2(y2-y1,x2-x1),L=Math.hypot(x2-x1,y2-y1);x.save();x.translate(x1,y1);x.rotate(an);
x.fillStyle='#07080a';x.fillRect(-1,-6,L+2,12);x.fillStyle='#3a3632';x.fillRect(0,-5,L,10);x.fillStyle='#1e1c1a';x.fillRect(0,-3,L,6);for(let k=4;k<L;k+=7){x.fillStyle='#55504a';x.fillRect(k,-5,1.2,10)}
for(let k=6;k<L-4;k+=5+rnd()*5){x.fillStyle=rnd()<.3?'#c87a2a':'#6a6056';x.fillRect(k,-2+rnd()*2,2.2,2)}x.restore();
x.fillStyle='#07080a';x.fillRect(x1-13,y1-13,26,26);x.fillStyle='#5a5048';x.fillRect(x1-12,y1-12,24,24);x.fillStyle='#2a2622';x.fillRect(x1-8,y1-8,16,16);x.fillStyle='#d0a82a';x.fillRect(x1-12,y1-12,24,1.4);for(let k=0;k<5;k++){x.fillStyle='#c87a2a';x.fillRect(x1-6+rnd()*10,y1-6+rnd()*10,2,2)}}
for(const[X,Y]of[[der?70:W-70,70],[W/2+(der?-150:150),36],[der?240:W-240,H-36]]){if(Math.hypot(X-CX,Y-CY)>CR-6)continue;x.fillStyle='#07080a';x.fillRect(X-3,Y-3,6,6);x.fillStyle='#5a5a60';x.fillRect(X-2.5,Y-2.5,5,5);x.fillStyle='#f0f6ff';x.fillRect(X-1.5,Y-1.5,3,3);pools.push([X,Y+8,90,'#e8eef8',.4])}
for(const[X,Y]of sitiosE(rnd,7)){if(Math.hypot(X-CX,Y-CY)>CR-10)continue;if(rnd()<.45){for(let k=0;k<3;k++){const a=X+k*7,b=Y+(k%2)*3;x.fillStyle='#2a2622';x.fillRect(a,b-6,.8,7);x.fillStyle='#e84a2a';x.beginPath();x.moveTo(a+.8,b-6);x.lineTo(a+4,b-4.6);x.lineTo(a+.8,b-3.2);x.fill()}pools.push([X+7,Y-4,12,'#ff6a3a',.3])}
else x.drawImage(ROCKS[rnd()*4|0],X,Y)}
grietas(x,pools,'#0e0a0c');
light(x,W,H,pools,.55);return c}
function kessaRoca(s){const rnd=rngE(s*131+17+11),[c,x]=cv2(W,H),pools=[];
cielo(x,rnd);nube(x,W*.72+rnd()*40,H*.28+rnd()*30,W*.22,['#16120e','#1c1712','#231c16','#2a221a'],rnd);
for(let i=0;i<60;i++){const t=rnd(),X=W-t*W,Y=H*.1+t*H*.55+(rnd()-.5)*70,r=.8+rnd()*3.2;x.fillStyle='#14110e';x.beginPath();x.ellipse(X,Y,r,r*.8,rnd()*3,0,6.283);x.fill();x.fillStyle='#29231c';x.beginPath();x.ellipse(X-r*.25,Y-r*.25,r*.5,r*.4,0,0,6.283);x.fill()}
for(let i=0;i<5;i++){const X=rnd()*W,Y=rnd()*H*.7,r=4+rnd()*7;disco(x,X,Y,r,['#100e0c','#16130f','#1e1914','#27211a'],{lx:1,ly:-1,ruido:.25,sem:i*3})}
const izq=rnd()<.5,AX=izq?50:W-50,AY=H+40,AR=190,sem=rnd()*6;
disco(x,AX,AY,AR,['#0d0b09','#14110e','#1c1713','#251f19','#302820','#3d3328','#4a3e30'],{lx:izq?1:-1,ly:-1.2,ruido:.07,sem,extra:(X,Y)=>Math.sin(X*.09+Y*.05+sem)*Math.sin(Y*.11-X*.04)*.08});
for(let k=0;k<9;k++){const a=-Math.PI/2+(izq?1:-1)*(rnd()*1.3)-(izq?0:0),r=AR*(.2+rnd()*.7),X=AX+Math.cos(a)*r,Y=AY+Math.sin(a)*r,R=4+rnd()*12;if(Y>H)continue;
const o=izq?-1:1;alfa(x,.5,()=>{x.fillStyle='#0c0a08';x.beginPath();x.ellipse(X,Y,R,R*.7,0,0,6.283);x.fill()});alfa(x,.45,()=>{x.fillStyle='#3d3328';x.beginPath();x.ellipse(X+o*R*.25,Y+R*.18,R*.6,R*.42,0,0,6.283);x.fill()});x.strokeStyle='#4a3e30';x.lineWidth=.6;x.beginPath();x.ellipse(X,Y,R,R*.7,0,izq?.2:1.2,izq?2:2.9);x.stroke()}
{const bx=izq?AX+86:AX-86,by=AY-AR+66;
lin(x,bx-22,by+2,bx+22,by+2,'#07080a',3.4);lin(x,bx-22,by+2,bx+22,by+2,'#4a4640',2.2);
for(let k=0;k<3;k++){const X=bx+(k-1)*20*(izq?1:-1),Y=by+(k%2)*6,r=8+k*1.6;x.fillStyle='#07080a';x.beginPath();x.arc(X,Y,r+.8,Math.PI,0);x.fill();x.fillRect(X-r-.8,Y,2*r+1.6,2.4);x.fillStyle='#5a5650';x.beginPath();x.arc(X,Y,r,Math.PI,0);x.fill();x.fillStyle='#3a3630';x.fillRect(X-r,Y,2*r,1.6);x.fillStyle='#7a766e';x.beginPath();x.arc(X-r*.25,Y,r*.6,Math.PI,Math.PI*1.5);x.fill();
for(let q=0;q<4;q++){x.fillStyle=q%2?'#ffc070':'#ffe0a0';x.fillRect(X-r*.7+q*r*.42,Y-r*.3,1,1)}pools.push([X,Y-2,14,'#ffb050',.45])}
const px=bx+(izq?-50:50),py=by+24;x.fillStyle='#07080a';x.fillRect(px-13,py-9,26,18);x.fillStyle='#3a3630';x.fillRect(px-12,py-8,24,16);x.strokeStyle='#d0a82a';x.lineWidth=.5;x.strokeRect(px-9,py-5,18,10);
for(const[a,b]of[[-12,-8],[12,-8],[-12,8],[12,8]]){x.fillStyle='#7fd8ff';x.fillRect(px+a-.5,py+b-.5,1,1);pools.push([px+a,py+b,8,'#7fd8ff',.5])}
const tx=bx+(izq?36:-36),ty=by-8;lin(x,tx,ty,tx,ty-30,'#07080a',3);lin(x,tx,ty,tx,ty-30,'#4a4640',2);for(let k=0;k<30;k+=5)lin(x,tx-2,ty-k,tx+2,ty-k-4,'#3a3630',.6);x.fillStyle='#ff4a3a';x.fillRect(tx-1,ty-32,2,2);pools.push([tx,ty-31,14,'#ff4a3a',.6]);
const cx=tx+(izq?90:-90),cy=ty-70;alfa(x,.5,()=>lin(x,tx,ty-30,cx,cy,'#4a4640',.6));siluetaE(x,[[cx-12,cy-4],[cx+12,cy-4],[cx+15,cy],[cx+12,cy+4],[cx-12,cy+4]],'#1a1714','#4a3e30');x.fillStyle='#ffc070';x.fillRect(cx+12,cy-.5,1,1);x.fillStyle='#c87a2a';for(let k=0;k<4;k++)x.fillRect(cx-9+k*5,cy-2,3,4)}
light(x,W,H,pools,.45);return c}
function kessaDesguace(s){const rnd=rngE(s*131+17+29),[c,x]=cv2(W,H),pools=[];
cielo(x,rnd);nube(x,W*.25+rnd()*50,H*.7,W*.24,['#18100c','#20150f','#281a12','#302016'],rnd);nube(x,W*.8,H*.25,W*.16,['#141214','#1a171a','#201c20','#262226'],rnd);
const der=rnd()<.5,SX=der?W-130:130,SY=78;
const viga=(x1,y1,x2,y2)=>{lin(x,x1,y1,x2,y2,'#07080a',3);lin(x,x1,y1,x2,y2,'#3a3028',2);lin(x,x1,y1-.6,x2,y2-.6,'#5a4a3a',.5)};
const fx=SX-95,fy=SY-58,fw=190,fh=116;viga(fx,fy,fx+fw,fy);viga(fx,fy+fh,fx+fw,fy+fh);viga(fx,fy,fx,fy+fh);viga(fx+fw,fy,fx+fw,fy+fh);for(let k=1;k<4;k++)viga(fx+k*fw/4,fy,fx+k*fw/4,fy+fh);
alfa(x,.6,()=>{for(let k=0;k<4;k++){lin(x,fx+k*fw/4,fy,fx+(k+1)*fw/4,fy+fh,'#2e261e',1);}});
siluetaE(x,[[SX-70,SY-6],[SX-40,SY-24],[SX+30,SY-22],[SX+64,SY-4],[SX+30,SY+20],[SX-10,SY+16],[SX-22,SY+26],[SX-40,SY+18]],'#1e1a16','#4a3e30');
for(let k=0;k<6;k++){x.fillStyle='#0c0a08';x.fillRect(SX-50+k*16,SY-10+rnd()*8,8+rnd()*6,4+rnd()*6)}x.fillStyle='#3a3026';for(let k=0;k<8;k++)x.fillRect(SX-55+k*14,SY-18,.6,34);
lin(x,SX-10,fy,SX-10,SY-22,'#4a4640',.8);lin(x,SX+20,fy,SX+20,SY-20,'#4a4640',.8);
for(let k=0;k<3;k++){const X=SX-50+rnd()*100,Y=SY-14+rnd()*28;x.fillStyle='#e8f4ff';x.fillRect(X-.6,Y-.6,1.2,1.2);for(let q=0;q<5;q++){x.fillStyle=q%2?'#ffd08a':'#9fd8ff';x.fillRect(X+(rnd()-.5)*8,Y+(rnd()-.5)*8,.5,.5)}pools.push([X,Y,14,'#9fd8ff',.55])}
for(const[a,b]of[[fx,fy],[fx+fw,fy],[fx,fy+fh],[fx+fw,fy+fh]]){x.fillStyle='#ff5a3a';x.fillRect(a-1,b-1,2,2);pools.push([a,b,12,'#ff4a3a',.5])}
for(let i=0;i<16;i++){const X=rnd()*W,Y=rnd()*H;if(X>fx-10&&X<fx+fw+10&&Y<fy+fh+10)continue;const q=rnd();
if(q<.55){const sz=4+rnd()*10,a=rnd()*6.28,pts=[];for(let k=0;k<5;k++){const r=sz*(.5+rnd()*.6),an=a+k*1.25;pts.push([X+Math.cos(an)*r,Y+Math.sin(an)*r*.7])}siluetaE(x,pts,['#1a1612','#1e1814','#16161a'][rnd()*3|0],'#3e3226')}
else{const w=8+rnd()*6;x.save();x.translate(X,Y);x.rotate(rnd()*3);x.fillStyle='#07080a';x.fillRect(-w/2-.5,-3.5,w+1,7);x.fillStyle=['#3a2420','#2e3430','#3a3424'][rnd()*3|0];x.fillRect(-w/2,-3,w,6);x.fillStyle='#00000040';for(let k=2;k<w;k+=2.4)x.fillRect(-w/2+k,-3,.5,6);x.restore()}
if(rnd()<.3)alfa(x,.4,()=>lin(x,X,Y,SX+(rnd()-.5)*fw,fy+fh,'#4a4036',.5))}
{const X=der?70+rnd()*60:W-70-rnd()*60,Y=H-60-rnd()*40;x.fillStyle='#07080a';x.beginPath();x.arc(X,Y,7,0,6.283);x.fill();x.fillStyle='#2a2220';x.beginPath();x.arc(X,Y,6,0,6.283);x.fill();
x.fillStyle='#c8b890';x.beginPath();x.ellipse(X,Y,4.4,2.6,0,0,6.283);x.fill();x.fillStyle='#ff3a2a';x.beginPath();x.arc(X,Y,1.8,0,6.283);x.fill();x.fillStyle='#1a0a0a';x.fillRect(X-.4,Y-.4,.8,.8);
for(const a of[0,2.1,4.2])lin(x,X+Math.cos(a)*6,Y+Math.sin(a)*6,X+Math.cos(a)*10,Y+Math.sin(a)*10,'#3a3028',1.2);pools.push([X,Y,28,'#ff3a2a',.5])}
for(let i=0;i<24;i++){const X=rnd()*W,Y=rnd()*H,r=.8+rnd()*2.4;x.fillStyle='#16130f';x.beginPath();x.arc(X,Y,r,0,6.283);x.fill();x.fillStyle='#2e2820';x.fillRect(X-r*.4,Y-r*.4,r*.5,r*.5)}
light(x,W,H,pools,.45);return c}
function veloCortinas(s){const rnd=rngE(s*131+34+11),[c,x]=cv2(W,H),pools=[];
cielo(x,rnd,'#0a0e16','#06080d');nube(x,W*.3,H*.78,W*.26,['#0e1620','#121c28','#162230','#1a2838'],rnd);
for(let k=0;k<3;k++){const Y0=60+k*58+rnd()*20,A=14+rnd()*14,f=.008+rnd()*.008,ph=rnd()*6,Hc=70+rnd()*40,f2=.07+rnd()*.05,ph2=rnd()*6,x0=rnd()*W*.3,x1=W-rnd()*W*.3;
const COL=[[92,225,255],[106,138,255],[176,123,255]][(k+(s|0))%3],rgba=a=>`rgba(${COL[0]},${COL[1]},${COL[2]},${a})`;
for(let X=x0;X<x1;X+=1.5){const yb=Y0+Math.sin(X*f+ph)*A+Math.sin(X*f*2.7+ph)*A*.3,ed=Math.max(0,Math.min(1,(X-x0)/60,(x1-X)/60)),st=.5+.3*Math.sin(X*f2+ph2)+.2*Math.sin(X*.031+ph),
ray=.55+.25*Math.sin(X*.7+ph2)+.2*Math.sin(X*1.9+ph),h=Hc*(.45+.55*st)*(.8+.2*ray),a=.33*ed*st*(.7+.3*ray);
const g=x.createLinearGradient(0,yb-h,0,yb);g.addColorStop(0,rgba(0));g.addColorStop(.75,rgba(a*.6));g.addColorStop(1,rgba(a));x.fillStyle=g;x.fillRect(X,yb-h,1.52,h);x.fillStyle=rgba(Math.min(.6,a*1.8));x.fillRect(X,yb-.5,1.52,1.2)}
for(let q=0;q<4;q++){const X=x0+rnd()*(x1-x0);pools.push([X,Y0+Math.sin(X*f+ph)*A,26,['#5ce1ff','#6a8aff','#b07bff'][(k+(s|0))%3],.1])}}
for(let i=0;i<30;i++){const X=rnd()*W,Y=rnd()*H,r=1+rnd()*(i<6?6:2.4),a=rnd()*3;x.save();x.translate(X,Y);x.rotate(a);x.fillStyle='#07080a';x.beginPath();x.moveTo(0,-r*1.6-.6);x.lineTo(r*.7+.6,0);x.lineTo(0,r*1.6+.6);x.lineTo(-r*.7-.6,0);x.fill();
x.fillStyle='#4a7aa8';x.beginPath();x.moveTo(0,-r*1.6);x.lineTo(r*.7,0);x.lineTo(0,r*1.6);x.lineTo(-r*.7,0);x.fill();x.fillStyle='#9ac8e8';x.beginPath();x.moveTo(0,-r*1.6);x.lineTo(-r*.7,0);x.lineTo(0,0);x.fill();x.restore();if(r>3)pools.push([X,Y,r*4,'#9ac8e8',.3])}
for(let i=0;i<12;i++){const X=rnd()*W,Y=rnd()*H;x.fillStyle='#e8f6ff';x.fillRect(X,Y,.8,.8);pools.push([X,Y,8,'#5ce1ff',.4])}
light(x,W,H,pools,.45);return c}
function veloPlaneta(s){const rnd=rngE(s*131+34+29),[c,x]=cv2(W,H),pools=[];
cielo(x,rnd,'#0a0e16','#06080d');nube(x,W*.25,H*.3,W*.2,['#16122a','#1c1634','#221a3e','#281e48'],rnd);
const PX=W*(.4+rnd()*.2),PY=H+300,PR=400;
const rot=-.12+rnd()*.24,RX=640,RY=440;
const anillo=(delante)=>{for(let k=0;k<3200;k++){const a=rnd()*6.283,ba=rnd()<.6?0:22,sp=ba+(rnd()-.5)*(rnd()<.8?12:20),u=Math.cos(a)*(RX+sp),v=Math.sin(a)*(RY+sp*.7),X=PX+u*Math.cos(rot)-v*Math.sin(rot),Y=PY+u*Math.sin(rot)+v*Math.cos(rot);
if((Math.sin(a)>0)!==delante)continue;if(X<0||X>W||Y<0||Y>H)continue;if(!delante&&Math.hypot(X-PX,Y-PY)<PR)continue;
const q=rnd();x.fillStyle=q<.14?'#9ac8e8':q<.55?'#4a7aa8':'#2a4a6a';x.fillRect(X,Y,q<.05?1:.6,q<.05?1:.6)}};
anillo(false);
const VN=[];{const nx=PX+(rnd()-.5)*160,ny=PY-PR+30+rnd()*14;VN.push([nx,ny])}
disco(x,PX,PY,PR,['#101820','#16202c','#1c2a38','#243444','#2c3e50','#364a5c'],{lx:-.6,ly:-1,extra:(X,Y,dx,dy,d,r)=>(d>r-5?.25:0)+Math.sin(X*.05+Y*.21)*Math.sin(X*.13-Y*.07)*.1+(Math.sin(X*.4+Y*.9)>.93?.15:0)});
x.save();x.beginPath();x.arc(PX,PY,PR-1,0,6.283);x.clip();
const[nx,ny]=VN[0];
for(let k=0;k<9;k++){let X=nx,Y=ny,a=-Math.PI+.2+k*(Math.PI-.4)/8+(rnd()-.5)*.3,w=2;const pts=[[X,Y]];for(let q=0;q<14;q++){a+=(rnd()-.5)*.7;X+=Math.cos(a)*9;Y+=Math.abs(Math.sin(a))*4+2;pts.push([X,Y])}
for(const[col,lw]of[['#2a1214',1.8],['#5a1c16',.9],['#a83a26',.35]]){x.strokeStyle=col;x.lineWidth=lw;x.beginPath();pts.forEach(([a2,b],q)=>q?x.lineTo(a2,b):x.moveTo(a2,b));x.stroke()}
if(rnd()<.5)pools.push([pts[6][0],pts[6][1],14,'#e86a3a',.25])}
x.fillStyle='#07080a';x.beginPath();x.ellipse(nx,ny+3,18,7,0,0,6.283);x.fill();x.fillStyle='#4a1410';x.beginPath();x.ellipse(nx,ny+3,16,6,0,0,6.283);x.fill();x.fillStyle='#1a0808';x.beginPath();x.ellipse(nx,ny+4,10,3.4,0,0,6.283);x.fill();
for(const k of[-4,-1.5,1.5,4]){x.fillStyle='#5cff9a';x.fillRect(nx+k*1.6-.4,ny+3.4,.8,.8)}x.restore();pools.push([nx,ny+3,40,'#e86a3a',.45],[nx,ny+4,12,'#5cff9a',.3]);
alfa(x,.35,()=>{x.strokeStyle='#6a9ac8';x.lineWidth=1;x.beginPath();x.arc(PX,PY,PR+1.5,Math.PI*1.15,Math.PI*1.85);x.stroke()});
anillo(true);
for(let k=0;k<2;k++){const X=60+rnd()*(W-120),Y=40+rnd()*120,r=4+rnd()*6;disco(x,X,Y,r,['#16202c','#22303e','#344a5c','#4a6478'],{lx:-.6,ly:-1,ruido:.15,sem:k*5})}
for(let k=0;k<7;k++){const a=rnd()*6.28,r=30+rnd()*50,X=nx+Math.cos(a)*r*1.8,Y=ny-20+Math.sin(a)*r*.5;x.fillStyle='#e86a3a';x.fillRect(X,Y,1,.8);x.fillStyle='#5cff9a';x.fillRect(X+.6,Y,.4,.4)}
light(x,W,H,pools,.45);return c}
function baliza(x,X,Y,pools,on=true){x.fillStyle='#07080a';x.beginPath();for(let k=0;k<6;k++){const a=k*1.047;x.lineTo(X+Math.cos(a)*7.4,Y+Math.sin(a)*7.4)}x.fill();x.fillStyle='#2e3642';x.beginPath();for(let k=0;k<6;k++){const a=k*1.047;x.lineTo(X+Math.cos(a)*6.6,Y+Math.sin(a)*5)}x.fill();
x.fillStyle='#424d5c';x.beginPath();for(let k=3;k<6;k++){const a=k*1.047;x.lineTo(X+Math.cos(a)*6.6,Y+Math.sin(a)*5)}x.lineTo(X,Y);x.fill();x.fillStyle=ORO;x.fillRect(X-6.6,Y-.5,13.2,1);lin(x,X,Y-6.6,X,Y-13,'#5f6c7c',.6);
x.fillStyle=on?'#ff4a3a':'#5a1a14';x.fillRect(X-1,Y-1,2,2);if(on)pools.push([X,Y,18,'#ff3a2a',.45])}
function fronteraBalizas(s){const rnd=rngE(s*131+51+11),[c,x]=cv2(W,H),pools=[];
cielo(x,rnd,'#0a0d13','#06080b');nube(x,W*.3,H*.7,W*.24,['#0e141e','#121c2a','#182636','#1e3042'],rnd);nube(x,W*.8,H*.25,W*.16,['#141a22','#1a222c','#222c38','#2a3644'],rnd);
const y0=60+rnd()*40,y1=110+rnd()*50,P=[];for(let k=0;k<8;k++){const t=k/7;P.push([-10+t*(W+20),y0+(y1-y0)*t+Math.sin(t*6+s)*6])}
alfa(x,.4,()=>{x.strokeStyle='#ff4a3a';x.lineWidth=.6;x.setLineDash([3,2]);x.beginPath();P.forEach(([a,b],k)=>k?x.lineTo(a,b):x.moveTo(a,b));x.stroke();x.setLineDash([])});
alfa(x,.1,()=>{x.strokeStyle='#ff4a3a';x.lineWidth=5;x.beginPath();P.forEach(([a,b],k)=>k?x.lineTo(a,b):x.moveTo(a,b));x.stroke()});
for(let k=0;k<22;k++){const t=rnd(),X=t*W,Y=y0+(y1-y0)*t-14-rnd()*50;if(Y<6)continue;x.fillStyle='#07080a';x.beginPath();x.arc(X,Y,2.6,0,6.283);x.fill();x.fillStyle='#3a424e';x.beginPath();x.arc(X,Y,2,0,6.283);x.fill();
x.fillStyle='#56606e';for(let q=0;q<4;q++){const a=q*1.57+.78;x.fillRect(X+Math.cos(a)*3-.4,Y+Math.sin(a)*3-.4,.8,.8)}if(rnd()<.4){x.fillStyle='#ff4a3a';x.fillRect(X-.4,Y-.4,.8,.8);pools.push([X,Y,6,'#ff3a2a',.4])}}
P.forEach(([a,b],k)=>baliza(x,a,b,pools,k%3!==2||rnd()<.5));
{const X=rnd()<.5?W*.8:W*.2,Y=Math.max(26,y0-34);x.fillStyle='#07080a';x.fillRect(X-27,Y-3.5,54,7);x.fillRect(X-3.5,Y-21,7,42);x.fillStyle='#1a2028';x.fillRect(X-26,Y-3,52,6);x.fillRect(X-3,Y-20,6,40);
x.fillStyle='#222a34';x.beginPath();x.arc(X,Y,7,0,6.283);x.fill();x.fillStyle='#2e3642';x.fillRect(X-26,Y-3,52,.8);x.fillStyle=ORO2;x.fillRect(X-26,Y+1.6,52,.6);
for(const[a,b]of[[-25,0],[25,0],[0,-19],[0,19]]){x.fillStyle='#ff4a3a';x.fillRect(X+a-.5,Y+b-.5,1,1);pools.push([X+a,Y+b,6,'#ff3a2a',.4])}
for(let k=-20;k<=20;k+=4){if(Math.abs(k)<8)continue;x.fillStyle=ORO3;x.fillRect(X+k-.3,Y-.8,.6,.6)}pools.push([X,Y,16,ORO,.35])}
{const X=W*(.2+rnd()*.6),Y=y1+80+rnd()*60;siluetaE(x,[[X-16,Y-4],[X+12,Y-3],[X+20,Y],[X+12,Y+3],[X-16,Y+4],[X-12,Y]],'#141c26','#2a3644');x.fillStyle=ORO;x.fillRect(X-8,Y-.4,14,.8);x.fillStyle=AZL;x.fillRect(X-17,Y-1,1,2);pools.push([X-17,Y,12,AZL,.5])}
{const der=rnd()<.5,PR=44+rnd()*16;disco(x,der?W-30:30,H-24,PR,['#141e18','#18241c','#1e2c22','#243428'],{lx:der?-1:1,ly:-1})}
light(x,W,H,pools,.45);return c}
function fronteraFortaleza(s){const rnd=rngE(s*131+51+29),[c,x]=cv2(W,H),pools=[];
cielo(x,rnd,'#0a0d13','#06080b');nube(x,W*.62,H*.55,W*.26,['#0e141e','#121c2a','#182636','#1e3042'],rnd);
const izq=rnd()<.5,M=v=>izq?v:W-v,F=(a)=>a.map(([u,v])=>[M(u),v]);
const PX=M(W-40),PY=40,PR=70;disco(x,PX,PY,PR,['#121a14','#16201a','#1c2a20','#223226','#283a2c'],{lx:izq?-1:1,ly:1,extra:(X,Y)=>Math.sin(X*.15+Y*.1)*Math.sin(Y*.2)*.12});
for(let k=0;k<3;k++){const a=(izq?2.2:.9)+k*.5,r=PR+18+k*12,X=PX+Math.cos(a)*r*(izq?1:1),Y=PY+Math.sin(a)*r;if(Y<4)continue;x.fillStyle='#3a6a9a';x.fillRect(X-5,Y-1,3,2);x.fillRect(X+2,Y-1,3,2);x.fillStyle='#5f6c7c';x.fillRect(X-2,Y-1.5,4,3);x.fillStyle=ORO;x.fillRect(X-2,Y+.8,4,.6);x.fillStyle='#ff4d4d';x.fillRect(X-.4,Y-2.2,.8,.8);pools.push([X,Y,12,'#ff4d4d',.4])}
for(const[a,b]of[[.16,.25],[-.26,-.18]])alfa(x,.035,()=>{x.fillStyle='#9fd8ff';x.beginPath();x.moveTo(M(96),H*.5);const A=izq?a:Math.PI-b,B=izq?b:Math.PI-a;x.arc(M(96),H*.5,520,A,B);x.fill()});
const casco=F([[-4,-4],[70,-4],[70,40],[92,52],[92,130],[110,140],[110,220],[92,230],[92,308],[70,320],[70,H+4],[-4,H+4]]);pol(x,casco,'#07080a');
const casco2=F([[-4,-4],[68,-4],[68,41],[90,53],[90,131],[108,141],[108,219],[90,229],[90,307],[68,319],[68,H+4],[-4,H+4]]);pol(x,casco2,'#1a2028');
pol(x,F([[-4,-4],[58,-4],[58,46],[80,58],[80,136],[98,146],[98,214],[80,224],[80,302],[58,314],[58,H+4],[-4,H+4]]),'#222a34');
for(let Y=14;Y<H;Y+=22){x.fillStyle='#14181e';x.fillRect(M(izq?0:58),Y,58,.6)}
x.fillStyle=ORO2;x.fillRect(M(izq?88:92),56,4,74);x.fillRect(M(izq?88:92),230,4,74);alfa(x,.9,()=>emblema(x,M(52),H*.5,3.2,ORO,'#2a3444'));
for(let Y=20;Y<H-10;Y+=9)for(let u=10;u<56;u+=6){if(rnd()<.45)continue;x.fillStyle=rnd()<.25?ORO3:'#9fc8e8';x.fillRect(M(u),Y,1.2,.8)}
for(let k=0;k<6;k++)pools.push([M(30+rnd()*40),20+rnd()*(H-40),30,rnd()<.5?ORO:AZL,.22]);
for(const my of[92,268]){const L=110+rnd()*40;x.fillStyle='#07080a';x.fillRect(M(izq?90:90+L),my-4,L,8);x.fillStyle='#2a3240';x.fillRect(M(izq?90:90+L),my-3,L,6);x.fillStyle='#3a4452';x.fillRect(M(izq?90:90+L),my-3,L,1);
for(let k=10;k<L;k+=16){x.fillStyle=AZL;x.fillRect(M(90+k),my-.5,1,1);pools.push([M(90+k),my,8,AZL,.4])}
for(const side of[-1,1]){if(rnd()<.25)continue;const cx=M(90+L*.55),cy=my+side*14,d=izq?1:-1;siluetaE(x,[[cx-18*d,cy-5],[cx+14*d,cy-4],[cx+24*d,cy],[cx+14*d,cy+4],[cx-18*d,cy+5],[cx-14*d,cy]],'#1c2430','#3a4656');
x.fillStyle=ORO;x.fillRect(Math.min(cx-8*d,cx+12*d),cy-.4,20,.8);x.fillStyle=AZL;x.fillRect(cx-19*d-.5,cy-1,1,2);pools.push([cx-19*d,cy,10,AZL,.45])}
x.fillStyle='#ff4a3a';x.fillRect(M(90+L)-1,my-1,2,2);pools.push([M(90+L),my,14,'#ff3a2a',.5])}
for(const[u,v]of[[92,52],[110,140],[110,220],[92,308]]){x.fillStyle='#ff4a3a';x.fillRect(M(u)-.6,v-.6,1.2,1.2);pools.push([M(u),v,10,'#ff3a2a',.45])}
light(x,W,H,pools,.45);return c}
ESCENARIOS.push(
{camp:'ojorojo',tipo:'abordaje',id:'corbeta',n:'Nave de la Armada (corbeta)',
rol:'Dónde saldría: abordajes a corbetas de la Armada (las patrullas y la Frontera, sectores 2 y 3). Hoy la Armada solo se combate en el espacio; la referencia es el convoy blindado, el interior que usan hoy los abordajes del sector 3.',
actual:s=>escenaCubierta('mercante_f',null,s),
alts:{a:{n:'La cubierta de revista',d:'Todo en orden: una alfombra azul marino con ribete de oro cruza de puerta a puerta y lleva al escudo de la Armada pintado en el centro. Armeros en las paredes, taquillas, mesa de cartas y estandartes grises y oro.',f:corbetaRevista},
b:{n:'La santabárbara en alerta',d:'El polvorín de la corbeta con la alarma puesta: suelo de rejilla con tuberías debajo, una pasarela de chapa en anillo, torpedos en sus cunas, proyectiles de pie y balizas rojas girando en las esquinas.',f:santabarbara}}},
{camp:'ojorojo',tipo:'tierra',id:'mina',n:'Mina en un asteroide',
rol:'Dónde sale: desembarcos del sector 1, el Cinturón de Kessa. Hoy usan el planeta rojo de siempre.',
actual:s=>escenaPlaneta('rojo',false,s),
alts:{a:{n:'La galería',d:'Dentro de la roca: suelo picado, paredes de cueva, vías de vagonetas con mineral, puntales de madera con farolillos y vetas ámbar brillando en la pared.',f:minaGaleria},
b:{n:'La cantera a cielo abierto',d:'Un tajo en la superficie: bancales en anillo que bajan a un fondo llano, la perforadora, la cinta con mineral y focos blancos. En una esquina se acaba el asteroide y se ve el espacio.',f:minaCantera}}},
{camp:'ojorojo',tipo:'espacio',id:'esp1',n:'Sector 1 · Cinturón de Kessa',
rol:'Dónde sale: combates de naves del sector 1 (pecios y emboscadas). Hoy: nebulosas, una banda de rocas lejanas y un planeta rojo.',
actual:s=>escenaEspacio(1,'emboscada',s),
alts:{a:{n:'La roca minada',d:'Un asteroide enorme asoma por una esquina con su base minera: cúpulas con ventanas, una pista con luces, la torre de perforación y un carguero de mineral amarrado a un cable.',f:kessaRoca},
b:{n:'El desguace de los chatarreros',d:'Un armazón de vigas con un casco a medio despiezar, chispas de soldadura, chatarra a la deriva y la boya roja con el ojo de la banda de Ojo Rojo.',f:kessaDesguace}}},
{camp:'ojorojo',tipo:'espacio',id:'esp2',n:'Sector 2 · Nebulosa del Velo',
rol:'Dónde sale: combates de naves del sector 2 (pecios, emboscadas y patrullas). Hoy: nebulosas violeta y verde azulado y un planeta azul.',
actual:s=>escenaEspacio(2,'emboscada',s),
alts:{a:{n:'Las cortinas iónicas',d:'Auroras de luz cian, azul y violeta colgando sobre la niebla, y esquirlas de hielo flotando con destellos.',f:veloCortinas},
b:{n:'El planeta anidado',d:'Abajo, el borde de un planeta helado con un anillo de hielo. Del cráter del nido de la Reina salen venas rojas por el hielo y brillan ojos verdes.',f:veloPlaneta}}},
{camp:'ojorojo',tipo:'espacio',id:'esp3',n:'Sector 3 · Frontera de la Armada',
rol:'Dónde sale: combates de naves del sector 3 (pecios, emboscadas y patrullas de la Armada). Hoy: nebulosas gris azulado, balizas azules y, con la Armada, un crucero al fondo.',
actual:s=>escenaEspacio(3,'emboscada',s),
alts:{a:{n:'La muralla de balizas',d:'La raya de la Frontera: una hilera de balizas rojas de la Armada unida por un hilo de luz, minas al otro lado, una estación con luces de oro a lo lejos y una corbeta de patrulla.',f:fronteraBalizas},
b:{n:'Bajo la fortaleza',d:'El costado de una estación de la Armada cierra un borde: casco escalonado con el escudo de oro, ventanas encendidas, dos muelles con corbetas amarradas y focos. Al otro lado, el planeta selvático con sus satélites.',f:fronteraFortaleza}}}
);
})();

(()=>{
const NEG='#07080a',OXI='#a85a32',OXI2='#7a3e22',AZ='#7fe3ff',VIO='#c79bff',VELA='#ffe3a0';
const HU1='#c9c1aa',HU2='#b5ad95',HU3='#a89e86',HU4='#d8d0ba',HU0='#6a604e';
const el=(x,X,Y,rx,ry,col,a=0)=>{x.fillStyle=col;x.beginPath();x.ellipse(X,Y,Math.max(.1,rx),Math.max(.1,ry),a,0,6.283);x.fill()};
const re=(x,X,Y,w,h,col)=>{x.fillStyle=col;x.fillRect(X,Y,w,h)};
const ln=(x,x1,y1,x2,y2,lw,col)=>{x.strokeStyle=col;x.lineWidth=lw;x.beginPath();x.moveTo(x1,y1);x.lineTo(x2,y2);x.stroke()};
const cu=(x,x1,y1,cx,cy,x2,y2,lw,col)=>{x.strokeStyle=col;x.lineWidth=lw;x.beginPath();x.moveTo(x1,y1);x.quadraticCurveTo(cx,cy,x2,y2);x.stroke()};
const sombra=(x,X,Y,rx,ry)=>alfa(x,.35,()=>el(x,X+3,Y+4,rx,ry,'#000'));
const lejosGrietas=([X,Y])=>CRACKS.every(([a,b])=>Math.hypot(X-a,Y-b)>34);
const libreCentro=(X,Y,m=0)=>Math.hypot(X-W/2,Y-H/2)>95+m;
function ruido(x,RP,rnd,f=1){const s0=rnd()*10,r=x.canvas._r||1,BW=W*r,BH=H*r,im=x.createImageData(BW,BH),d=im.data,C=RP.map(hex),V=new Float32Array(W*H);
for(let b=0;b<H;b++)for(let a=0;a<W;a++){const n=Math.sin(a*.035*f+s0)*Math.cos(b*.05*f)+Math.sin((a+b)*.014*f+s0)*.8+Math.sin(a*.2+b*.12)*.22+Math.sin(a*.8+b*.33)*Math.sin(b*.7-a*.3)*.1;V[b*W+a]=(n+2)/4*4}
for(let j=0;j<BH;j++){const fila=((j/r)|0)*W;for(let i=0;i<BW;i++){const v=V[fila+((i/r)|0)];let k=v|0;if(dith(i,j,v-k))k++;const c=C[k<0?0:k>4?4:k],o=(j*BW+i)*4;d[o]=c[0];d[o+1]=c[1];d[o+2]=c[2];d[o+3]=255}}
x.putImageData(im,0,0)}
function nebula(x,NX,NY,NR,ramp,rnd){const s=rnd()*10,w=Math.ceil(NR*2)+2,M=new Float32Array(w*w).fill(-9),X0=Math.floor(NX-NR),Y0=Math.floor(NY-NR);
pixR(x,NX-NR,NY-NR,NR*2,NR*2,(X,Y,I,J)=>{const a=X|0,b=Y|0,q=(b-Y0)*w+(a-X0);let d=M[q];if(d===-9){const i=a+.5-NX,j=b+.5-NY,n=Math.sin(i*.06+j*.035+s)*.15+Math.sin(i*.022-j*.08+s)*.15+Math.sin(i*.18+j*.15)*.04+Math.sin(i*.5-j*.37)*Math.sin(j*.55+i*.2)*.03;d=M[q]=Math.hypot(i,j*1.3)/NR+n}
if(d>=1)return null;const v=(1-d)*ramp.length;let k=v|0;if(dith(I>>1,J>>1,v-k))k++;return k>0?ramp[Math.min(ramp.length-1,k-1)]:null})}
function fondoEsp(x,rnd,neb,n1=[W*.24,H*.3],n2=[W*.7,H*.66],estrellas=700){{const r=x.canvas._r||1,BW=W*r,BH=H*r,im=x.createImageData(BW,BH),d=im.data;for(let j=0;j<BH;j++){const v=(j+.5)/BH*.8;for(let i=0;i<BW;i++){const o=(j*BW+i)*4,cl=dith(i>>1,j>>1,v);d[o]=cl?10:6;d[o+1]=cl?13:8;d[o+2]=cl?19:11;d[o+3]=255}}x.putImageData(im,0,0)}
nebula(x,n1[0]+rnd()*60,n1[1]+rnd()*40,W*.2,neb[0],rnd);nebula(x,n2[0]-rnd()*60,n2[1],W*.24,neb[1],rnd);
for(let i=0;i<estrellas;i++){const X=rnd()*W,Y=rnd()*H;x.fillStyle=['#2a3040','#4a5464','#8a96a6','#d8e0e8','#e8d0a0'][rnd()*5|0];x.fillRect((X*2|0)/2,(Y*2|0)/2,i%11===0?1:.5,i%11===0?1:.5)}}
const NEB={4:[['#0a141c','#0e1c26','#132632','#18303e'],['#0c1a22','#10222c','#152c38','#1a3644']],5:[['#1a1224','#221830','#2c1f3e','#36264c'],['#1c1a12','#262214','#302a18','#3a321c']],
6:[['#08121e','#0c1a2a','#102236','#142a42'],['#0a1620','#0e1e2c','#122838','#163244']],7:[['#0e0e12','#141418','#1a1a20','#202028'],['#121210','#181816','#1e1e1a','#24241e']]};
function hueso(x,x1,y1,cx,cy,x2,y2,g){cu(x,x1,y1,cx,cy,x2,y2,g+1.6,NEG);cu(x,x1,y1,cx,cy,x2,y2,g,HU3);cu(x,x1-g*.15,y1-g*.15,cx-g*.15,cy-g*.15,x2-g*.15,y2-g*.15,g*.55,HU1);
cu(x,x1-g*.3,y1-g*.3,cx-g*.3,cy-g*.3,x2-g*.3,y2-g*.3,Math.max(.5,g*.15),HU4)}
function colmillo(x,x1,y1,cx,cy,x2,y2,g){const P=t=>[(1-t)*(1-t)*x1+2*(1-t)*t*cx+t*t*x2,(1-t)*(1-t)*y1+2*(1-t)*t*cy+t*t*y2];x.lineCap='round';
for(const[c,k,o,n]of[[NEG,1,0,8],[HU3,.8,0,8],[HU1,.45,.12,7],[HU4,.14,.2,6]]){for(let i=0;i<n;i++){const[a,b]=P(i/8),[d,e]=P((i+1)/8),gg=Math.max(.5,g*(1-i/9)*k+(c===NEG?1.4:0));x.strokeStyle=c;x.lineWidth=gg;x.beginPath();x.moveTo(a-o*g,b-o*g);x.lineTo(d-o*g,e-o*g);x.stroke()}}x.lineCap='butt'}
function cristales(x,X,Y,rnd,n,pools,c1='#3a98c0',c2='#a8f0ff',g=1){for(let k=0;k<n;k++){const a=X+(k-(n-1)/2)*5*g+(rnd()-.5)*2,h=(5+rnd()*9)*g,w=2*g;
siluetaE(x,[[a-w-.6,Y+.6],[a,Y-h-.8],[a+w+.6,Y+.6]],NEG);siluetaE(x,[[a-w,Y],[a,Y-h],[a+w,Y]],c1,c2);siluetaE(x,[[a,Y],[a,Y-h],[a+w,Y]],'#2a7aa0');alfa(x,.6,()=>re(x,a-w*.5,Y-h*.7,.5,h*.5,'#e8fbff'))}
if(pools)pools.push([X,Y-4*g,26*g,AZ,.4])}
function paredCarne(x,rnd,RP){const M=new Float32Array(W*H).fill(-9),f=(X,Y,I,J)=>{const a=X|0,b=Y|0,q=b*W+a;let v=M[q];if(v===-9){const n=Math.sin(a*.3+b*.05)*.5+Math.sin(b*.4-a*.07)*.4+Math.sin(a*.9+b*.7)*.2;v=M[q]=(n+1.1)/2.2*3}let k=v|0;if(dith(I,J,v-k))k++;return RP[Math.max(0,Math.min(3,k))]};
pixR(x,0,0,W,WTE,f);pixR(x,0,H-WTE,W,WTE,f);pixR(x,0,WTE,WTE,H-2*WTE,f);pixR(x,W-WTE,WTE,WTE,H-2*WTE,f);
alfa(x,.55,()=>{for(let X=4;X<W;X+=8+rnd()*7){cu(x,X,1,X+3,WTE/2,X+1,WTE-1,1,'#0c0408');cu(x,X,H-1,X+3,H-WTE/2,X+1,H-WTE+1,1,'#0c0408')}
for(let Y=WTE;Y<H-WTE;Y+=8+rnd()*7){cu(x,1,Y,WTE/2,Y+3,WTE-1,Y+1,1,'#0c0408');cu(x,W-1,Y,W-WTE/2,Y+3,W-WTE+1,Y+1,1,'#0c0408')}});
x.strokeStyle=NEG;x.lineWidth=2;x.strokeRect(WTE-1,WTE-1,W-2*WTE+2,H-2*WTE+2);x.strokeStyle=RP[3];x.lineWidth=.8;x.strokeRect(WTE-1.4,WTE-1.4,W-2*WTE+2.8,H-2*WTE+2.8)}
function glifoLev(x,X,Y,s,col,a=1){alfa(x,a,()=>{x.strokeStyle=col;x.fillStyle=col;x.lineWidth=Math.max(.5,s*.12);x.lineJoin='round';x.beginPath();
x.moveTo(X+s,Y+s*.1);x.quadraticCurveTo(X+s,Y-s*.45,X,Y-s*.4);x.quadraticCurveTo(X-s*.7,Y-s*.35,X-s*1.05,Y-s*.05);x.lineTo(X-s*1.4,Y-s*.42);
x.moveTo(X-s*1.05,Y-s*.05);x.lineTo(X-s*1.5,Y+s*.02);x.moveTo(X+s,Y+s*.1);x.quadraticCurveTo(X+s*.6,Y+s*.38,X,Y+s*.3);x.quadraticCurveTo(X-s*.7,Y+s*.2,X-s*1.05,Y-s*.05);
x.moveTo(X+s*.15,Y+s*.3);x.lineTo(X-s*.2,Y+s*.62);x.stroke();x.fillRect(X+s*.6,Y-s*.12,s*.13,s*.13);
for(const r of[.28,.5]){x.beginPath();x.arc(X+s*1.15,Y-s*.1,s*r,-.9,.9);x.stroke()}x.lineJoin='miter'})}

const PB={s:['#3a3028','#362c25','#322821'],junta:'#1a130e',brillo:'#4e4134',rem:'#6a5a48',pared:'#211a15',pared2:'#2c231c',tubo:'#5a4636',luz:'#ffcf8a',alerta:OXI,acento:AZ,caja:['#6a4a30','#5a4a36','#4a3a2a'],mancha:'#140f0c'};
const PF={s:['#33302e','#2f2c2a','#2b2826'],junta:'#161311',brillo:'#46413c',rem:'#625a52',pared:'#1c1816',pared2:'#28221e',tubo:'#5a4232',luz:'#ffb878',alerta:OXI,acento:'#ffa040',caja:['#5a3a26','#4a3e30','#3e3a34'],mancha:'#110e0c',oxido:'#7a4a2e',parche:['#3e3632','#38302c','#40342a']};
function tablas(x,rnd,cols,junta,veta){for(let j=WTE;j<H-WTE;j+=10){let i=WTE-rnd()*70;while(i<W-WTE){const L=46+rnd()*90;re(x,i,j,L,10,cols[rnd()*cols.length|0]);
alfa(x,.45,()=>{x.fillStyle=veta;for(let k=0;k<3;k++)x.fillRect(i+rnd()*L*.6,j+1.5+rnd()*7,8+rnd()*L*.4,.5)});
re(x,i,j+9.4,L,.6,junta);re(x,i+L-.6,j,.6,10,junta);re(x,i,j,L,.5,veta);x.fillStyle=junta;for(const[a,b]of[[2,2],[2,7],[L-3,2],[L-3,7]])x.fillRect(i+a,j+b,.8,.8);i+=L}}}
function rollo(x,X,Y,r,rnd){sombra(x,X,Y,r,r*.9);el(x,X,Y,r+.7,r+.7,NEG);for(let k=r;k>1.6;k-=1.5){x.strokeStyle=(k/1.5|0)%2?'#8a6a44':'#6a5034';x.lineWidth=1.3;x.beginPath();x.arc(X,Y,k-.6,0,6.283);x.stroke()}
el(x,X,Y,1.6,1.6,'#1a130e');const a=rnd()*6.28;cu(x,X+Math.cos(a)*r,Y+Math.sin(a)*r,X+Math.cos(a)*(r+10),Y+Math.sin(a)*(r+2),X+Math.cos(a+.6)*(r+16),Y+Math.sin(a+.6)*(r+12),1.3,'#7a5c3c')}
function barril(x,X,Y,r=6.5){sombra(x,X,Y,r,r);el(x,X,Y,r+.7,r+.7,NEG);el(x,X,Y,r,r,'#5a3e28');x.strokeStyle='#7a7470';x.lineWidth=.8;x.beginPath();x.arc(X,Y,r-.8,0,6.283);x.stroke();
x.strokeStyle='#3a281a';x.lineWidth=.5;for(let k=-r+3;k<r-2;k+=2.6){x.beginPath();x.moveTo(X+k,Y-Math.sqrt(r*r-k*k)+1.6);x.lineTo(X+k,Y+Math.sqrt(r*r-k*k)-1.6);x.stroke()}
el(x,X+r*.3,Y+r*.2,1.3,1.3,'#2a1c12');alfa(x,.18,()=>el(x,X-r*.35,Y-r*.4,r*.4,r*.25,'#fff'))}
function gancho(x,X,Y,a,s=1){x.save();x.translate(X,Y);x.rotate(a);x.scale(s,s);const camino=()=>{x.beginPath();x.moveTo(0,-9);x.lineTo(0,3);x.arc(3.6,3,3.6,Math.PI,0,true);x.lineTo(7.2,-.5)};
x.strokeStyle=NEG;x.lineWidth=2.8;camino();x.stroke();x.strokeStyle='#8a9098';x.lineWidth=1.5;camino();x.stroke();x.strokeStyle='#c8ccd4';x.lineWidth=.5;camino();x.stroke();
for(let k=0;k<4;k++){x.strokeStyle=NEG;x.lineWidth=1.4;x.beginPath();x.ellipse(0,-11-k*3,1,1.6,0,0,6.283);x.stroke();x.strokeStyle='#6a6e74';x.lineWidth=.6;x.stroke()}x.restore()}
function arpon(x,X,Y,L,a){const c=Math.cos(a),s=Math.sin(a),tx=X+c*L,ty=Y+s*L;ln(x,X,Y,tx,ty,2.4,NEG);ln(x,X,Y,tx,ty,1.4,'#8a7050');ln(x,X,Y-.3,tx,ty-.3,.5,'#b89a70');
siluetaE(x,[[tx-s*2.4,ty+c*2.4],[tx+c*7,ty+s*7],[tx+s*2.4,ty-c*2.4]],'#c8ccd4',NEG);for(const k of[-1,1])ln(x,tx+c*1.5,ty+s*1.5,tx-c*1.5+k*s*3.2,ty-s*1.5-k*c*3.2,.7,'#c8ccd4');
re(x,X+c*L*.1-1,Y+s*L*.1-1,2,2,OXI2)}
function losa(x,X,Y,rnd,pools,k=1){const pts=[];for(let i=0;i<11;i++){const a=i/11*6.283,r=1+(rnd()-.5)*.28;pts.push([X+Math.cos(a)*38*k*r,Y+Math.sin(a)*21*k*r])}
alfa(x,.5,()=>{el(x,X+10,Y+14,48*k,17*k,'#0e3440');el(x,X+30*k,Y+22*k,20*k,6*k,'#0e3440')});alfa(x,.45,()=>{el(x,X+16,Y+16,18*k,4*k,'#2a7a8a');el(x,X+42*k,Y+23*k,6*k,1.5,'#4ab8c8')});
siluetaE(x,pts.map(([a,b])=>[a+2,b+3]),'#00000070');siluetaE(x,pts,'#2c363e',NEG);
alfa(x,.6,()=>{for(let i=0;i<18;i++){const a=rnd()*6.28,r=.75+rnd()*.2;re(x,X+Math.cos(a)*36*k*r,Y+Math.sin(a)*19*k*r,1,1,'#3e4a54')}});
const sc=(f,dx)=>pts.map(([a,b])=>[X+dx+(a-X)*f,Y+(b-Y)*f]);siluetaE(x,sc(.8,3),'#c8b898');siluetaE(x,sc(.62,5),'#6a3a44');
x.strokeStyle='#8a5058';x.lineWidth=.6;for(let i=-3;i<=3;i++){x.beginPath();x.moveTo(X-14*k+5,Y+i*3.2*k);x.quadraticCurveTo(X+5,Y+i*3.2*k+2,X+20*k,Y+i*2.6*k);x.stroke()}
el(x,X+12*k,Y-3*k,6*k,5*k,NEG);el(x,X+12*k,Y-3*k,5.2*k,4.3*k,HU1);el(x,X+12*k,Y-3*k,2.6*k,2.2*k,'#8a6a5a');pools.push([X,Y+8,44*k,AZ,.14])}
function cabrestante(x,X,Y,rnd){sombra(x,X,Y,13,12);const a0=rnd();for(let k=0;k<6;k++){const a=a0+k*1.047;ln(x,X,Y,X+Math.cos(a)*19,Y+Math.sin(a)*19,3,NEG);ln(x,X,Y,X+Math.cos(a)*18,Y+Math.sin(a)*18,1.8,'#7a5a3a')}
el(x,X,Y,11.6,11.6,NEG);el(x,X,Y,11,11,'#4a3a2c');for(let r=10;r>5;r-=1.4){x.strokeStyle=r%2.8<1.4?'#8a6a44':'#6a5034';x.lineWidth=1.1;x.beginPath();x.arc(X,Y,r,0,6.283);x.stroke()}
el(x,X,Y,4.6,4.6,NEG);el(x,X,Y,4,4,'#5a5450');el(x,X-1,Y-1,1.6,1.6,'#8a8480')}
function rejilla(x,X0,X1,Y){re(x,X0-.5,Y-.5,X1-X0+1,6,NEG);re(x,X0,Y,X1-X0,5,'#141618');for(let X=X0+1;X<X1;X+=2.5)re(x,X,Y,1,5,'#3e3a36');alfa(x,.5,()=>re(x,X0,Y+3,X1-X0,1.5,'#1e6a7a'))}
function soporteArpones(x,X0,X1,Y,rnd){re(x,X0-1,Y-1,X1-X0+2,11,NEG);re(x,X0,Y,X1-X0,9,'#3a2c20');re(x,X0,Y,X1-X0,.6,'#5a4836');for(let X=X0+10;X<X1-6;X+=22)re(x,X,Y,2,9,'#2a1e14');
for(let k=0;k<3;k++){const L=(X1-X0)*(.55+rnd()*.3);arpon(x,X0+3+rnd()*(X1-X0-L-12),Y+2+k*2.6,L,0)}}
function caldera(x,X,Y,r,rnd,pools){sombra(x,X,Y,r+2,r+1);el(x,X,Y,r+1.3,r+1.3,NEG);el(x,X,Y,r,r,'#4a3e36');el(x,X-r*.12,Y-r*.12,r*.9,r*.9,'#5a4c42');
for(let a=0;a<6.28;a+=.36)re(x,X+Math.cos(a)*(r-2)-.6,Y+Math.sin(a)*(r-2)-.6,1.2,1.2,'#7a6a5a');el(x,X,Y,r-4.4,r-4.4,NEG);
el(x,X,Y,r-5,r-5,'#5a4418');el(x,X+.6,Y+.6,r-7.5,r-7.5,'#6e521e');el(x,X+1.2,Y+1.2,r-11,r-11,'#8a6a28');el(x,X+1.6,Y+1.6,Math.max(1,r-15),Math.max(1,r-15),'#a07a30');
for(let k=0;k<9;k++){const a=rnd()*6.28,d=rnd()*(r-8),bx=X+Math.cos(a)*d,by=Y+Math.sin(a)*d;x.strokeStyle='#e0b850';x.lineWidth=.5;alfa(x,.8,()=>{x.beginPath();x.arc(bx,by,.8+rnd()*1.8,0,6.283);x.stroke()})}
for(let k=0;k<3;k++){const a=rnd()*6.28,d=rnd()*(r-9);el(x,X+Math.cos(a)*d,Y+Math.sin(a)*d,2.6,1.8,'#c8b898',rnd()*3)}
ln(x,X+r-2,Y,X+r+8,Y+3,2.6,NEG);ln(x,X+r-2,Y,X+r+8,Y+3,1.4,'#6a6460');pools.push([X,Y,r*3.2,'#ffa040',.55],[X,Y,r,'#ffd08a',.45])}
function horno(x,X0,X1,pools){const Y=H-WTE-22;re(x,X0-1,Y-1,X1-X0+2,23,NEG);re(x,X0,Y,X1-X0,22,'#2a2420');re(x,X0,Y,X1-X0,.6,'#4a403a');
for(let X=X0+6;X<X1-10;X+=16){re(x,X-.5,Y+5.5,11,11,NEG);re(x,X,Y+6,10,10,'#ff7a2a');re(x,X+1.5,Y+7.5,7,5,'#ffb860');re(x,X+3,Y+9,4,2,'#fff0c0');for(let k=1;k<10;k+=3)re(x,X,Y+6+k,10,.7,'#2a1a14');pools.push([X+5,Y+11,30,'#ff8a3a',.55])}
for(let X=X0+2;X<X1;X+=8)re(x,X,Y+2,4,1,'#6a5a50')}
function railGanchos(x,X0,X1,Y,rnd){alfa(x,.35,()=>re(x,X0+4,Y+3,X1-X0,6,'#000'));re(x,X0,Y-3.5,X1-X0,7,NEG);re(x,X0,Y-3,X1-X0,6,'#4a423a');re(x,X0,Y-3,X1-X0,.8,'#6a6056');re(x,X0,Y,X1-X0,.6,'#2a2420');
for(const X of[X0,X1-4]){re(x,X-.5,Y-6.5,5,13,NEG);re(x,X,Y-6,4,12,'#5a524a')}
for(let X=X0+14;X<X1-10;X+=26+rnd()*16){re(x,X-3,Y-3,6,6,NEG);re(x,X-2.4,Y-2.4,4.8,4.8,'#5a524a');gancho(x,X,Y+15,(rnd()-.5)*.5,.9);if(rnd()<.25){el(x,X+3,Y+24,5,4,NEG);el(x,X+3,Y+24,4.4,3.4,'#6a3a44');el(x,X+2,Y+23,2,1.4,'#c8b898')}}}
const balleneraA=s=>{const rnd=rngE(s*977+31),[c,x]=cv2(W,H),pools=[],p=PB;
tablas(x,rnd,['#3e3228','#3a2e25','#362b22','#413429'],'#17110c','#4c3f33');
for(let k=0;k<10;k++){const X=40+rnd()*(W-80),Y=40+rnd()*(H-80);alfa(x,.2,()=>el(x,X,Y,6+rnd()*14,3+rnd()*6,rnd()<.5?'#0e2a34':'#120d0a',rnd()*3))}
rejilla(x,40,W/2-42,74);rejilla(x,W/2+42,W-40,74);rejilla(x,40,W/2-42,H-80);rejilla(x,W/2+42,W-40,H-80);
const izq=rnd()<.5,LX=izq?135:W-140,LY=rnd()<.5?255:110;losa(x,LX,LY,rnd,pools);
for(let k=0;k<5;k++)alfa(x,.4,()=>el(x,LX+(izq?1:-1)*(46+k*9),LY+(LY>180?14:-14)+(rnd()-.5)*6,2+rnd()*2,1.2,'#1e6a7a'));
gancho(x,LX+(izq?-6:6),LY-30,izq?-.4:.4);gancho(x,LX+(izq?44:-44),LY+(LY>180?-26:26),izq?.9:-.9,.9);
const OX=izq?W-140:135,OY=LY>180?255:110;cabrestante(x,OX,OY,rnd);
const cx=izq?W-210:210,cy=LY>180?110:255;
const QX=LX+(izq?-10:10),QY=LY>180?112:250;hueso(x,QX-52,QY+10,QX-4,QY-20,QX+50,QY+4,7);for(let k=0;k<4;k++)alfa(x,.45,()=>el(x,QX-40+k*26,QY+12+rnd()*4,2.4,1.2,'#1e6a7a'));for(let k=0;k<5;k++)barril(x,cx+(k%3)*14-(k>2?7:0)+(rnd()-.5)*2,cy+(k>2?13:0));
alfa(x,.3,()=>el(x,cx+14,cy+24,18,5,'#3a2a14'));
for(const[X,Y]of sitiosE(rnd,6).filter(([a,b])=>Math.hypot(a-LX,b-LY)>70&&Math.hypot(a-QX,b-QY)>70&&Math.hypot(a-OX,b-OY)>50&&Math.hypot(a-cx,b-cy)>50).slice(0,3))rollo(x,X,Y,8+rnd()*3,rnd);
paredesE(x,p);puertasE(x,p);
soporteArpones(x,44,W/2-48,WTE+2,rnd);soporteArpones(x,W/2+48,W-44,WTE+2,rnd);
for(const X of[60,W-60])for(const Y of[H-WTE-12])barril(x,X+(X<W/2?20:-20),Y,5);
lamparasE(x,p,pools);for(const X of[160,W-160])pools.push([X,H-60,60,'#ffcf8a',.3]);
light(x,W,H,pools,.6);return c};
const balleneraB=s=>{const rnd=rngE(s*977+57),[c,x]=cv2(W,H),pools=[],p=PF;
sueloE(x,p,rnd);
for(let k=0;k<14;k++){const X=40+rnd()*(W-80),Y=40+rnd()*(H-80);alfa(x,.22,()=>el(x,X,Y,8+rnd()*16,4+rnd()*8,rnd()<.6?'#0c0a08':'#4a3812',rnd()*3))}
const dch=rnd()<.5,C1=[dch?W-112:112,122],C2=[dch?112:W-112,124];
if(dch)tuboSuelo(x,C1[0]+28,C1[1],W-WTE,C1[1],p);else tuboSuelo(x,WTE,C1[1],C1[0]-28,C1[1],p);tuboSuelo(x,C2[0],WTE,C2[0],C2[1]-22,p);
caldera(x,C1[0],C1[1],27,rnd,pools);caldera(x,C2[0],C2[1],22,rnd,pools);
const hx=rnd()<.5,BX=hx?W-150:150;alfa(x,.35,()=>{el(x,BX,H-100,34,10,'#5a4418');el(x,BX+20,H-92,12,4,'#7a5a1e')});
for(let k=0;k<7;k++)barril(x,BX-20+(k%4)*13+(k>3?6:0),H-112+(k>3?13:0));
for(const[X,Y]of sitiosE(rnd,8).filter(([a,b])=>b>170&&b<H-100&&Math.abs(a-BX)>70).slice(0,2))gancho(x,X,Y,rnd()*6,1.1);
railGanchos(x,WTE+30,W/2-48,52,rnd);railGanchos(x,W/2+48,W-WTE-30,52,rnd);
paredesE(x,p);puertasE(x,p);
horno(x,hx?44:W/2+46,hx?W/2-46:W-44,pools);
lamparasE(x,p,pools);for(const[X,Y]of[[60,60],[W-60,60]])pools.push([X,Y,40,'#ff6a3a',.25]);
light(x,W,H,pools,.68);return c};
ESCENARIOS.push({camp:'leviatan',tipo:'abordaje',id:'ballenera',n:'Ballenera y factoría',
rol:'Dónde sale: «Abordaje a la ballenera» (destinos de carguero, los 4 sectores) y «Asalto a la factoría ballenera» (destinos de base); también los lugartenientes Tobías y Ámbar (otra vez). Hoy usan el carguero mercante (convoy blindado desde el sector 3) y la base pirata.',
actual:s=>escenaCubierta('mercante',null,s),
alts:{a:{n:'Cubierta de despiece',d:'Tablones con brea, rejillas de desagüe con sangre azul y un trozo de leviatán a medio despiezar; arpones en la pared, rollos de cable y un cabrestante. Luz cálida de farol.',f:balleneraA},
b:{n:'Sala de calderas',d:'Planchas de hierro con hollín: dos calderas de grasa hirviendo, un horno al rojo pegado a la pared y un raíl de ganchos en el techo. Todo naranja y caliente.',f:balleneraB}}});

const PT={s:['#2e2a36','#2b2733','#28242f'],junta:'#16131c',brillo:'#433c4e',rem:'#5a5068',pared:'#1c1822',pared2:'#272130',tubo:'#4a3a5a',luz:VELA,alerta:'#8a6ab0',acento:VIO,caja:['#4a3a5a','#5a4a36','#3a3442'],mancha:'#120f16'};
const PW={s:['#2a2420','#26201c','#221d1a'],junta:'#140e0a',brillo:'#4a3a2c',rem:'#7a6248',pared:'#221812',pared2:'#2e2218',tubo:'#6a5236',luz:'#ffd8a0',alerta:'#8a6ab0',acento:VIO,caja:['#5a4630','#4a3a2a','#3a2e22'],mancha:'#120c08'};
function losas(x,rnd){const T=30;for(let j=WTE;j<H-WTE;j+=T)for(let i=WTE;i<W-WTE;i+=T){re(x,i,j,T,T,PT.s[rnd()*3|0]);re(x,i,j,T,.5,PT.brillo);re(x,i,j,.5,T,PT.brillo);re(x,i,j+T-.6,T,.6,PT.junta);re(x,i+T-.6,j,.6,T,PT.junta);
if(rnd()<.18){let X=i+rnd()*T,Y=j+rnd()*T;x.strokeStyle=PT.junta;x.lineWidth=.5;x.beginPath();x.moveTo(X,Y);for(let k=0;k<3;k++){X+=(rnd()-.5)*14;Y+=(rnd()-.5)*14;x.lineTo(X,Y)}x.stroke()}
if(rnd()<.25)alfa(x,.25,()=>el(x,i+T/2+(rnd()-.5)*10,j+T/2+(rnd()-.5)*10,4+rnd()*6,3+rnd()*4,'#3a3446'))}}
function columna(x,X,Y,r=8){alfa(x,.4,()=>el(x,X+5,Y+6,r+4,r+3,'#000'));re(x,X-r-3.5,Y-r-3.5,2*r+7,2*r+7,NEG);re(x,X-r-3,Y-r-3,2*r+6,2*r+6,'#463e52');re(x,X-r-3,Y-r-3,2*r+6,.6,'#6a6078');re(x,X-r-3,Y-r-3,.6,2*r+6,'#5a5068');
el(x,X,Y,r+.8,r+.8,NEG);el(x,X,Y,r,r,'#544a64');el(x,X-r*.18,Y-r*.18,r*.78,r*.78,'#665c78');el(x,X-r*.36,Y-r*.36,r*.36,r*.36,'#7a7090');
x.strokeStyle='#b8943a';x.lineWidth=.6;x.beginPath();x.arc(X,Y,r-1.6,0,6.283);x.stroke()}
function cojin(x,X,Y,col){re(x,X-.5,Y-.5,10,8,NEG);re(x,X,Y,9,7,col);re(x,X,Y,9,.8,'#8a6aa0');re(x,X+.5,Y+6,8,1,'#2a1e34');re(x,X-.5,Y-.5,1.2,1.2,'#c9a24a');re(x,X+8.3,Y-.5,1.2,1.2,'#c9a24a')}
function incensario(x,X,Y,rnd,pools){sombra(x,X,Y,5,5);el(x,X,Y,5.6,5.6,NEG);el(x,X,Y,5,5,'#8a6a3a');el(x,X,Y,3.4,3.4,'#3a2a1a');el(x,X,Y,2,2,'#ff9a5a');el(x,X,Y,.9,.9,'#ffe0a0');
for(let k=0;k<3;k++){let a=X,b=Y;alfa(x,.22,()=>{x.strokeStyle='#c8b8e0';x.lineWidth=1.2;x.beginPath();x.moveTo(a,b);for(let i=0;i<5;i++){a+=4+rnd()*3;b+=-4+(rnd()-.5)*6;x.lineTo(a,b)}x.stroke()})}pools.push([X,Y,34,'#ffb878',.4])}
function velas(x,X,Y,rnd,pools,col=VELA){for(let k=0;k<5;k++){const a=X+(rnd()-.5)*12,b=Y+(rnd()-.5)*8,h=2+rnd()*2;re(x,a-1.1,b-1.1,2.2,2.2+h*.2,NEG);re(x,a-.8,b-.8,1.6,1.6,'#e8dcc0');re(x,a-.4,b-.5,.8,.8,col)}pools.push([X,Y,26,col,.5])}
function tapiz(x,X){re(x,X-.5,0,15,WTE+15,NEG);re(x,X,0,14,WTE+13,'#3e2a56');x.beginPath();x.moveTo(X,WTE+13);x.lineTo(X+7,WTE+9);x.lineTo(X+14,WTE+13);x.fillStyle='#3e2a56';x.fill();
re(x,X,0,14,.8,'#c9a24a');re(x,X+1,0,.6,WTE+12,'#5a3e7a');glifoLev(x,X+7.5,WTE+2,3.6,'#e0c070',.95)}
function vidriera(x,X,Y,rnd,pools){const cols=[VIO,VELA,AZ,'#ff8aa8'],o=rnd()*4|0,n=10;
for(let k=0;k<n;k++){const a=k/n*6.283,c=cols[(k+o)%4];for(const[r,s,al]of[[22,6,.16],[12,4,.2]]){const cx=X+Math.cos(a)*r*1.2,cy=Y+Math.sin(a)*r*.8;alfa(x,al,()=>{x.fillStyle=r>20?c:cols[(k+o+1)%4];x.beginPath();x.moveTo(cx+Math.cos(a)*s,cy+Math.sin(a)*s*.7);x.lineTo(cx-Math.sin(a)*s*.5,cy+Math.cos(a)*s*.35);x.lineTo(cx-Math.cos(a)*s,cy-Math.sin(a)*s*.7);x.lineTo(cx+Math.sin(a)*s*.5,cy-Math.cos(a)*s*.35);x.fill()})}}
alfa(x,.22,()=>el(x,X,Y,5,3.6,VELA));pools.push([X,Y,44,VIO,.3],[X,Y,16,VELA,.35])}
const temploA=s=>{const rnd=rngE(s*977+83),[c,x]=cv2(W,H),pools=[],p=PT;
losas(x,rnd);
for(const[y0,y1]of[[WTE,H/2-82],[H/2+82,H-WTE]]){re(x,W/2-16,y0,32,y1-y0,'#2e2238');re(x,W/2-16,y0,1.2,y1-y0,'#8a6a30');re(x,W/2+14.8,y0,1.2,y1-y0,'#8a6a30');for(let j=y0+6;j<y1-4;j+=12)alfa(x,.35,()=>{x.fillStyle='#6a4a8a';x.beginPath();x.moveTo(W/2,j);x.lineTo(W/2+5,j+5);x.lineTo(W/2,j+10);x.lineTo(W/2-5,j+5);x.fill()})}
alfa(x,.22,()=>{x.strokeStyle='#c9a24a';x.lineWidth=1;for(const r of[44,62,78]){x.beginPath();x.ellipse(W/2,H/2,r,r*.82,0,0,6.283);x.stroke()}
for(let k=0;k<24;k++){const a=k/24*6.283;ln(x,W/2+Math.cos(a)*62,H/2+Math.sin(a)*62*.82,W/2+Math.cos(a)*78,H/2+Math.sin(a)*78*.82,.6,'#c9a24a')}});
glifoLev(x,W/2+4,H/2,22,VIO,.2);
for(const Y of[74,H-74])for(const X of[100,196,W-196,W-100])columna(x,X,Y,8+rnd()*.6);
const col=['#4a3460','#523a6a','#44305a'];for(const lado of[-1,1])for(const Y0 of[H/2-66,H/2+40])for(let k=0;k<4;k++)for(let f=0;f<2;f++){const X=W/2+lado*(132+k*13)-(lado<0?9:0);if(rnd()<.88)cojin(x,X,Y0+f*12,col[rnd()*3|0])}
for(const[X,Y]of[[150,H/2],[W-150,H/2]])incensario(x,X,Y,rnd,pools);
const vx=rnd()<.5?1:-1;vidriera(x,W/2+vx*150,112,rnd,pools);vidriera(x,W/2-vx*170,H-112,rnd,pools);
paredesE(x,p);puertasE(x,p);
for(const X of[W/2-60,W/2+46])velas(x,X+7,WTE+8,rnd,pools);
for(const X of[60,140,W-154,W-74])tapiz(x,X);
for(const[X,Y]of[[WTE+8,80],[WTE+8,H-80],[W-WTE-8,80],[W-WTE-8,H-80]])velas(x,X,Y,rnd,pools);
pools.push([W/2,H/2,110,VIO,.16]);
light(x,W,H,pools,.6);return c};
function pasarela(x,X0,Y0,X1,Y1,rnd){const v=X1-X0<Y1-Y0;const L=v?Y1-Y0:X1-X0,ancho=v?X1-X0:Y1-Y0;
for(let t=0;t<L;t+=5){const col=['#4a3a2c','#46362a','#504030'][rnd()*3|0];if(v){re(x,X0-.5,Y0+t-.5,ancho+1,5,NEG);re(x,X0+(rnd()-.5),Y0+t,ancho,4,col);re(x,X0,Y0+t,ancho,.5,'#6a5440')}else{re(x,X0+t-.5,Y0-.5,5,ancho+1,NEG);re(x,X0+t,Y0+(rnd()-.5),4,ancho,col);re(x,X0+t,Y0,.5,ancho,'#6a5440')}}
x.strokeStyle='#8a7a5a';x.lineWidth=.7;if(v){ln(x,X0-1,Y0,X0-1,Y1,.7,'#8a7a5a');ln(x,X1+1,Y0,X1+1,Y1,.7,'#8a7a5a')}else{ln(x,X0,Y0-1,X1,Y0-1,.7,'#8a7a5a');ln(x,X0,Y1+1,X1,Y1+1,.7,'#8a7a5a')}}
function campanilla(x,X,Y){el(x,X,Y,2.6,2.6,NEG);el(x,X,Y,2.1,2.1,'#c9a24a');el(x,X-.5,Y-.5,.8,.8,'#ffe9a8');el(x,X+.4,Y+.6,.6,.6,'#5a4418')}
const temploB=s=>{const rnd=rngE(s*977+109),[c,x]=cv2(W,H),pools=[],p=PW;
ruido(x,['#1c1e28','#20222d','#242632','#282a37','#2d2f3d'],rnd,1.3);
for(let j=WTE;j<H;j+=22)for(let i=WTE-((j/22|0)%2)*14;i<W;i+=28){alfa(x,.35,()=>{x.strokeStyle='#14161e';x.lineWidth=.8;x.beginPath();x.arc(i,j,15,.3,2.84);x.stroke()});alfa(x,.18,()=>{x.strokeStyle='#3e4256';x.lineWidth=.5;x.beginPath();x.arc(i,j-1,15,.5,2.6);x.stroke()})}
for(const[X,Y]of sitiosE(rnd,9)){el(x,X,Y,3,2,NEG);el(x,X,Y,2.2,1.4,'#1e4a5a');el(x,X,Y,1,.7,AZ);pools.push([X,Y,18,AZ,.35])}
pasarela(x,W/2-13,WTE,W/2+13,H/2-58,rnd);pasarela(x,W/2-13,H/2+58,W/2+13,H-WTE,rnd);pasarela(x,WTE,H/2-11,W/2-70,H/2+11,rnd);pasarela(x,W/2+70,H/2-11,W-WTE,H/2+11,rnd);
el(x,W/2,H/2,72,60,NEG);x.save();x.beginPath();x.ellipse(W/2,H/2,71,59,0,0,6.283);x.clip();for(let X=W/2-72;X<W/2+72;X+=6){re(x,X,H/2-60,6,120,['#4a3a2c','#46362a','#4e3e2e'][rnd()*3|0]);re(x,X,H/2-60,.6,120,'#2a2018')}x.restore();
x.strokeStyle='#8a7a5a';x.lineWidth=.8;x.beginPath();x.ellipse(W/2,H/2,69,57,0,0,6.283);x.stroke();
alfa(x,.3,()=>{x.strokeStyle=VIO;x.lineWidth=1;x.beginPath();x.ellipse(W/2,H/2,48,40,0,0,6.283);x.stroke()});glifoLev(x,W/2+3,H/2,16,'#c9a24a',.28);
for(const[X,Y]of[[90,95],[W-90,95],[90,H-95],[W-90,H-95]]){velas(x,X,Y,rnd,pools,VIO);el(x,X+16,Y-8,4.2,4.2,NEG);el(x,X+16,Y-8,3.6,3.6,'#d8a050');el(x,X+16,Y-8,1.6,1.6,'#fff0c0');pools.push([X+16,Y-8,30,'#ffcf8a',.4])}
paredesE(x,p);puertasE(x,p);
const xs=[70,150,230,W-230,W-150,W-70];for(const X of xs){colmillo(x,X,WTE-8,X+4,WTE+16,X+(X<W/2?18:-18),WTE+28,6);colmillo(x,X,H-WTE+8,X+4,H-WTE-16,X+(X<W/2?18:-18),H-WTE-28,6)}
for(const[Y,d]of[[WTE+22,1],[H-WTE-22,-1]])for(let i=0;i<xs.length-1;i++){if(i===2)continue;const a=xs[i]+(xs[i]<W/2?14:-14),b=xs[i+1]+(xs[i+1]<W/2?14:-14);cu(x,a,Y,(a+b)/2,Y+d*9,b,Y,.6,'#8a7a5a');for(let k=1;k<4;k++){const t=k/4;campanilla(x,a+(b-a)*t,Y+d*9*2*t*(1-t)+d*2)}}
pools.push([W/2,H/2,90,'#ffcf8a',.2]);
light(x,W,H,pools,.62);return c};
ESCENARIOS.push({camp:'leviatan',tipo:'abordaje',id:'templo',n:'Templo de los Cantores',
rol:'Nuevo: hoy ningún combate pasa dentro de un templo. Encaja en «El asalto al santuario» (jefe del sector 2, el Contramaestre), que hoy se juega en tierra con el fondo selvático de nido, y en una defensa del templo si los balleneros lo asaltan.',
actual:s=>escenaPlaneta('selva',true,s),
alts:{a:{n:'Nave de piedra',d:'Losas lilas, dos filas de columnas, cojines de rezo y tapices con el leviatán; luz de vidriera en el suelo y velas junto a las puertas.',f:temploA},
b:{n:'Claustro sobre la piel',d:'El templo está encima del leviatán: pasarelas de madera sobre su piel, que respira luz azul, y costillas viejas como arcos, con cuerdas y campanillas.',f:temploB}}});

const PC={s:['#3a1e28','#361c25','#321a22'],junta:'#14080c',brillo:'#4e2a36',rem:'#6a3a48',pared:'#1e0e14',pared2:'#2a141c',tubo:'#5a2836',luz:'#9ae8ff',alerta:HU3,acento:AZ,caja:['#4a2a34','#3a2a30','#2a2028'],mancha:'#12080c'};
function labios(x){for(const[X,Y]of LOCKS){const hz=X===W/2,w=hz?58:22,h=hz?22:58;for(const s of[-1,1]){const cx=hz?X+s*(w/2+3):X,cy=hz?Y:Y+s*(h/2+3);
el(x,cx,cy,hz?7:w/2+5,hz?h/2+5:7,NEG);el(x,cx,cy,hz?6:w/2+4,hz?h/2+4:6,'#4a2430');el(x,cx-1,cy-1,hz?3:w/2,hz?h/2:3,'#6a3444')}}}
function vena(x,X,Y,rnd,L=60){let a=rnd()*6.28;const pts=[[X,Y]];for(let k=0;k<6;k++){a+=(rnd()-.5)*.9;const[px,py]=pts[pts.length-1];pts.push([px+Math.cos(a)*L/6,py+Math.sin(a)*L/6])}
alfa(x,.55,()=>{x.strokeStyle='#1a080e';x.lineWidth=2.4;x.beginPath();pts.forEach(([a,b],i)=>i?x.lineTo(a,b):x.moveTo(a,b));x.stroke();x.strokeStyle='#6a2a3a';x.lineWidth=.8;x.stroke()});
const[mx,my]=pts[3];alfa(x,.45,()=>{x.strokeStyle='#1a080e';x.lineWidth=1.2;x.beginPath();x.moveTo(mx,my);x.lineTo(mx+(rnd()-.5)*30,my+(rnd()-.5)*30);x.stroke()})}
const dentroA=s=>{const rnd=rngE(s*977+131),[c,x]=cv2(W,H),pools=[],p=PC;
ruido(x,['#2a1620','#301a24','#361e28','#3c222d','#432832'],rnd,1.2);
for(let k=0;k<16;k++){const X=rnd()*W,Y=rnd()*H,L=30+rnd()*50,a=rnd()*3;alfa(x,.35,()=>{cu(x,X,Y,X+Math.cos(a)*L*.5+8,Y+Math.sin(a)*L*.5-8,X+Math.cos(a)*L,Y+Math.sin(a)*L,1.6,'#1c0c12')});alfa(x,.25,()=>cu(x,X,Y-1.4,X+Math.cos(a)*L*.5+8,Y+Math.sin(a)*L*.5-9.4,X+Math.cos(a)*L,Y+Math.sin(a)*L-1.4,.6,'#5a3040'))}
for(let k=0;k<11;k++)vena(x,40+rnd()*(W-80),40+rnd()*(H-80),rnd,50+rnd()*60);
for(const[X,Y]of sitiosE(rnd,4)){alfa(x,.16,()=>el(x,X,Y,16+rnd()*10,9+rnd()*6,'#a86a7a',rnd()));x.strokeStyle='#a86a7a';x.lineWidth=.5;alfa(x,.4,()=>{for(let k=0;k<5;k++)ln(x,X,Y,X+Math.cos(k*1.3)*16,Y+Math.sin(k*1.3)*9,.5,'#a86a7a')})}
for(const[X,Y]of sitiosE(rnd,5))cristales(x,X,Y,rnd,3+(rnd()*2|0),pools,undefined,undefined,1.4+rnd()*.5);
paredesE(x,p);paredCarne(x,rnd,['#1a0a10','#221016','#2c141c','#3a1c26']);puertasE(x,p);labios(x);
for(const X of[60,140,220,W-220,W-140,W-60]){const d=X<W/2?1:-1;colmillo(x,X,WTE-12,X+d*4,WTE+22,X+d*24,WTE+40,9);colmillo(x,X,H-WTE+12,X+d*4,H-WTE-22,X+d*24,H-WTE-40,9)}
for(const Y of[110,H-110]){colmillo(x,WTE-10,Y,WTE+22,Y+(Y<H/2?-4:4),WTE+36,Y+(Y<H/2?-20:20),8);colmillo(x,W-WTE+10,Y,W-WTE-22,Y+(Y<H/2?-4:4),W-WTE-36,Y+(Y<H/2?-20:20),8)}
for(const[X,Y]of[[60,60],[W-60,60],[60,H-60],[W-60,H-60]])pools.push([X,Y,50,'#ff6a8a',.18]);
light(x,W,H,pools,.72);return c};
function barbas(x,X0,X1,Y,d,rnd){for(let X=X0+1;X<X1-2;X+=3.2){const L=16+rnd()*8+Math.sin(X*.06)*4;siluetaE(x,[[X-1.6,Y],[X+1.6,Y],[X+2.2,Y+d*L*.7],[X+1.2,Y+d*L]],NEG);siluetaE(x,[[X-1.1,Y],[X+1.1,Y],[X+1.6,Y+d*L*.7],[X+1,Y+d*(L-1)]],rnd()<.5?'#4a4234':'#5a5040');if(rnd()<.4)ln(x,X-.4,Y+d,X+.6,Y+d*L*.7,.4,'#8a8068')}}
function arponClavado(x,X,Y,a,rnd,pools){alfa(x,.55,()=>{el(x,X,Y,12,6,'#0e3440',a);el(x,X+Math.cos(a+1.6)*10,Y+Math.sin(a+1.6)*10,4,2,'#0e3440',a)});el(x,X,Y,4,3,NEG,a);el(x,X,Y,3,2,'#6a2a3a',a);const L=30+rnd()*12,ex=X+Math.cos(a)*L,ey=Y+Math.sin(a)*L;
ln(x,X,Y,ex,ey,3.6,NEG);ln(x,X,Y,ex,ey,2.2,'#6a5a48');ln(x,X,Y-.4,ex,ey-.4,.5,'#9a8a70');el(x,ex,ey,2.4,2.4,NEG);el(x,ex,ey,1.8,1.8,'#7a7470');
cu(x,ex,ey,ex+Math.cos(a+.8)*20,ey+Math.sin(a+.8)*20,ex+Math.cos(a+.3)*34,ey+Math.sin(a+.3)*34,.8,'#5a4a36');pools.push([X,Y,16,AZ,.2])}
const dentroB=s=>{const rnd=rngE(s*977+157),[c,x]=cv2(W,H),pools=[],p=Object.assign({},PC,{s:['#30242e','#2d222b','#2a1f28'],pared:'#1a1218',pared2:'#261a22',brillo:'#463440',tubo:'#3a5a6a'});
ruido(x,['#2a2028','#2f232d','#342732','#392b37','#3f303c'],rnd,.9);
alfa(x,.3,()=>ln(x,W/2,WTE,W/2,H-WTE,1.2,'#1a1018'));
for(let Y=WTE-30;Y<H;Y+=15){const ph=rnd()*6,f=X=>Y+Math.abs(X-W/2)*.28+Math.sin(X*.05+ph)*2;for(const sg of[-1,1]){const xs=[];for(let X=W/2+sg*2;sg>0?X<=W-WTE:X>=WTE;X+=sg*8)xs.push(X);
alfa(x,.45,()=>{x.strokeStyle='#170e16';x.lineWidth=2.4;x.beginPath();xs.forEach((X,i)=>x[i?'lineTo':'moveTo'](X,f(X)));x.stroke()});
alfa(x,.3,()=>{x.strokeStyle='#5e4a5c';x.lineWidth=.7;x.beginPath();xs.forEach((X,i)=>x[i?'lineTo':'moveTo'](X,f(X)-1.8));x.stroke()})}}
for(const[X0,Y0]of[[WTE,WTE],[W-WTE,WTE],[WTE,H-WTE],[W-WTE,H-WTE]])for(let k=0;k<3;k++){let X=X0,Y=Y0,a=Math.atan2(H/2-Y0,W/2-X0)+(rnd()-.5)*1.4;alfa(x,.75,()=>{x.strokeStyle='#3a8aa8';x.lineWidth=.9;x.beginPath();x.moveTo(X,Y);
for(let i=0;i<8;i++){a+=(rnd()-.5)*.8;X+=Math.cos(a)*14;Y+=Math.sin(a)*14;if(!libreCentro(X,Y,10))break;x.lineTo(X,Y)}x.stroke()});pools.push([X,Y,14,AZ,.3])}
for(const[X,Y]of[[70,96],[W-70,96],[70,H-58],[W-70,H-58]]){cristales(x,X-10,Y,rnd,3,null,undefined,undefined,1.6);cristales(x,X+8,Y+6,rnd,4,null,'#2a7aa8','#c8f8ff',2);pools.push([X,Y-10,56,AZ,.5])}
for(const[X,Y]of sitiosE(rnd,7).filter(([a,b])=>Math.abs(a-64)>40&&Math.abs(a-W+64)>40).slice(0,3))arponClavado(x,X,Y,rnd()*6.28,rnd,pools);
paredesE(x,p);paredCarne(x,rnd,['#140c12','#1c1018','#24141e','#2e1a26']);puertasE(x,p);labios(x);
for(const[y,h]of[[WTE,6],[H-WTE-6,6]]){re(x,WTE,y,W/2-38-WTE,h,'#4a2430');re(x,W/2+38,y,W/2-38-WTE,h,'#4a2430')}
barbas(x,WTE,W/2-38,WTE-2,1,rnd);barbas(x,W/2+38,W-WTE,WTE-2,1,rnd);barbas(x,WTE,W/2-38,H-WTE+2,-1,rnd);barbas(x,W/2+38,W-WTE,H-WTE+2,-1,rnd);
light(x,W,H,pools,.75);return c};
ESCENARIOS.push({camp:'leviatan',tipo:'abordaje',id:'dentro',n:'Dentro del leviatán',
rol:'Donde mejor encaja: «El corazón del Anciano» (segundo combate del jefe del sector 4: el Anciano te traga y luchas dentro de él). Hoy es un combate en tierra con el fondo «hueso» (el leviatán muerto, con nido); con este fondo pasaría a ser un abordaje, con paredes y puertas.',
actual:s=>escenaPlaneta('hueso',true,s),
alts:{a:{n:'Bajo las costillas',d:'Carne oscura con pliegues y venas, membranas y racimos de cristal azul; las costillas salen de las paredes y las puertas son labios de carne.',f:dentroA},
b:{n:'La garganta de cristal',d:'Suelo de surcos como un paladar, barbas de ballena colgando de las paredes, cristales grandes en las esquinas con venas de luz y arpones viejos clavados.',f:dentroB}}});

function espiraculo(x,X,Y,pools,escarcha){alfa(x,.5,()=>el(x,X,Y+2,20,10,'#0c1216'));el(x,X,Y,17,9,escarcha?'#4e5e6a':'#34424e');el(x,X-1,Y-1,15,7,escarcha?'#5e707c':'#3e4c58');
for(const s of[-1,1]){const cx=X+s*4.2;x.save();x.translate(cx,Y);x.rotate(1.57+s*.22);el(x,0,0,6.4,2.6,escarcha?'#7a8c98':'#4e5e6a');el(x,0,0,5.6,1.9,NEG);el(x,.6,0,4.6,1.2,'#05070a');x.restore()}
alfa(x,.28,()=>{for(let k=0;k<4;k++)el(x,X+(k-1.5)*5,Y-6-k*2.5,4+k,2.6+k*.5,'#d8f0ff')});pools.push([X,Y,30,'#bfe8ff',.4])}
function percebes(x,X,Y,rnd,n){for(let k=0;k<n;k++){const a=X+(rnd()-.5)*22,b=Y+(rnd()-.5)*14,r=1.6+rnd()*2.4;el(x,a+.6,b+.8,r+.6,r*.85+.6,NEG);el(x,a,b,r,r*.85,HU3);el(x,a-r*.25,b-r*.25,r*.6,r*.5,HU1);el(x,a+.2,b+.2,r*.35,r*.3,'#1a1c20')}}
function placa(x,X,Y,rx,ry,a,d=1){x.save();x.translate(X,Y);x.rotate(a);const P=[[-rx,0],[-rx*.6,-ry*d],[rx*.2,-ry*1.25*d],[rx*.9,-ry*.4*d],[rx,ry*.3*d],[0,ry*.5*d],[-rx*.8,ry*.4*d]];
siluetaE(x,P.map(([a,b])=>[a+2,b+3]),'#00000070');siluetaE(x,P,'#4a4436',NEG);siluetaE(x,P.map(([a,b])=>[a*.8-1,b*.7-d]),'#6e6654');siluetaE(x,P.map(([a,b])=>[a*.45-3,b*.4-2*d]),'#847a64');
x.strokeStyle='#3a3428';x.lineWidth=.5;for(let k=1;k<4;k++){x.beginPath();x.moveTo(-rx*.7,0);x.quadraticCurveTo(0,-ry*k*.3*d,rx*.8,-ry*.2*d+k);x.stroke()}x.restore()}
const lomoA=s=>{const rnd=rngE(s*313+11),[c,x]=cv2(W,H),pools=[];
ruido(x,['#1a222c','#1e2731','#222c37','#27323d','#2d3844'],rnd);
for(let j=0;j<H+20;j+=24)for(let i=-((j/24|0)%2)*16;i<W+20;i+=32){alfa(x,.4,()=>{x.strokeStyle='#121820';x.lineWidth=.9;x.beginPath();x.arc(i,j,18,.35,2.8);x.stroke()});alfa(x,.2,()=>{x.strokeStyle='#3a4856';x.lineWidth=.5;x.beginPath();x.arc(i,j-1.2,18,.5,2.6);x.stroke()})}
for(let k=0;k<5;k++){const X=40+rnd()*(W-80),Y=40+rnd()*(H-80),L=14+rnd()*20,a=rnd()*3;if(!libreCentro(X,Y,10))continue;alfa(x,.5,()=>{ln(x,X,Y,X+Math.cos(a)*L,Y+Math.sin(a)*L,2,'#3a4654');ln(x,X,Y+.8,X+Math.cos(a)*L,Y+Math.sin(a)*L+.8,.6,'#0e1216')})}
const arriba=rnd()<.5,yc=arriba?16:H-16,d=arriba?-1:1;
alfa(x,.5,()=>el(x,W/2,arriba?0:H,W*.6,34,'#141a22'));for(let X=-10;X<W+30;X+=34+rnd()*8)placa(x,X,yc+(rnd()-.5)*5,20,13,(rnd()-.5)*.25,d);
for(let X=30;X<W;X+=90+rnd()*40)placa(x,X,arriba?H-4:4,11,6,(rnd()-.5)*.4,-d);
for(const[X,Y]of sitiosE(rnd,9).filter(lejosGrietas).slice(0,6))percebes(x,X,Y,rnd,6+(rnd()*6|0));
for(const[X,Y]of sitiosE(rnd,7).filter(lejosGrietas).slice(0,5)){el(x,X,Y,4,3,NEG);el(x,X,Y,3.2,2.3,'#5a2a3a');el(x,X,Y,2,1.4,'#0a0608')}
for(const[X,Y]of CRACKS)espiraculo(x,X,Y,pools,false);
for(let i=0;i<5;i++)pools.push([rnd()*W,rnd()*H,60,'#7fb8d8',.18]);
light(x,W,H,pools,.5);return c};
const lomoB=s=>{const rnd=rngE(s*313+37),[c,x]=cv2(W,H),pools=[];
ruido(x,['#283440','#2d3945','#323f4b','#384551','#3e4b57'],rnd,.8);
const ES=[];for(let k=0;k<10;k++)ES.push([rnd()*W,rnd()*H,14+rnd()*26]);
for(const[a,b,r]of ES)pixR(x,a-r,b-r/1.5,r*2,r*2/1.5,(X,Y,i,j)=>{const d=Math.hypot(X-a,(Y-b)*1.5)/r;return d<1&&dith(i,j,(1-d)*.55)?((i+j)%5?'#4e5e6a':'#6a7c88'):null});
x.strokeStyle='#b8d4e0';for(let k=0;k<16;k++){let X=rnd()*W,Y=rnd()*H;alfa(x,.35,()=>{x.lineWidth=.5;x.beginPath();x.moveTo(X,Y);for(let s=0;s<4;s++){X+=(rnd()-.5)*30;Y+=(rnd()-.5)*20;x.lineTo(X,Y)}x.stroke()})}
for(let k=0;k<220;k++)alfa(x,.4,()=>re(x,rnd()*W,rnd()*H,.6,.6,'#d8ecf4'));
const ph=rnd()*6;for(const[Y0,d]of[[64,1],[H-60,-1]]){for(let X=-6;X<W+6;X+=7){const Y=Y0+Math.sin(X*.012+ph)*14*d;el(x,X,Y,1.6,1.2,NEG);el(x,X,Y,1.1,.8,(X/7|0)%3?'#3a98c0':AZ);if((X/7|0)%6===0)pools.push([X,Y,18,AZ,.3])}}
for(const[X,Y]of sitiosE(rnd,8).filter(([a,b])=>b>90&&b<H-90&&lejosGrietas([a,b])).slice(0,4)){const a=rnd()*6.28;alfa(x,.5,()=>{el(x,X+3,Y+3,10,4,'#1e6a7a',a);el(x,X-6,Y+5,3,1.5,'#2a8a9a')});el(x,X,Y,2.4,1.8,NEG);el(x,X,Y,1.6,1.1,'#5a2a3a');
const L=28+rnd()*10,ex=X+Math.cos(a)*L,ey=Y+Math.sin(a)*L;sombra(x,(X+ex)/2,(Y+ey)/2,L*.4,2);ln(x,X,Y,ex,ey,3.6,NEG);ln(x,X,Y,ex,ey,2.2,'#8a7050');ln(x,X,Y-.5,ex,ey-.5,.6,'#b89a70');el(x,ex,ey,2.8,2.8,NEG);el(x,ex,ey,2,2,OXI);el(x,ex-.5,ey-.5,.8,.8,'#d8905a');
const lado=[[X,0],[X,H],[0,Y],[W,Y]].sort((p,q)=>Math.hypot(p[0]-ex,p[1]-ey)-Math.hypot(q[0]-ex,q[1]-ey))[0];const qx=(ex+lado[0])/2+(rnd()-.5)*50,qy=(ey+lado[1])/2+(rnd()-.5)*50;alfa(x,.8,()=>{cu(x,ex,ey,qx,qy,lado[0],lado[1],1.6,NEG);cu(x,ex,ey,qx,qy,lado[0],lado[1],.9,'#6a5a44')})}
for(const[X,Y]of sitiosE(rnd,5).filter(lejosGrietas).slice(0,3))percebes(x,X,Y,rnd,5);
for(const[X,Y]of CRACKS)espiraculo(x,X,Y,pools,true);
for(let i=0;i<5;i++)pools.push([rnd()*W,rnd()*H,70,'#c8e4f0',.2]);
light(x,W,H,pools,.5);return c};
ESCENARIOS.push({camp:'leviatan',tipo:'tierra',id:'lomo',n:'Lomo de un leviatán',
rol:'Dónde sale: «Desembarcar en su lomo» en los leviatanes de la manada (sector 3, la Migración). Hoy se usa el planeta helado del sector. Los géiseres del combate salen de los espiráculos (mismas posiciones que las grietas).',
actual:s=>escenaPlaneta('hielo',false,s),
alts:{a:{n:'Piel y placas',d:'Piel oscura de escamas grandes con una cresta de placas de hueso en un borde, racimos de percebes, cicatrices viejas, parásitos y los espiráculos echando vaho.',f:lomoA},
b:{n:'Escarcha y arpones',d:'La piel helada, más clara, cruzada por dos hileras de luces azules; arpones balleneros clavados con su sangre azul y los cables que se pierden.',f:lomoB}}});

function vertebra(x,X,Y,k,a){x.save();x.translate(X,Y);x.rotate(a);x.scale(k,k);sombra(x,0,0,14,9);
for(const s of[-1,1]){siluetaE(x,[[s*5,-4.5],[s*14,-5],[s*16,-1.5],[s*15,3],[s*5,4.5]],HU3,NEG);siluetaE(x,[[s*6,-3.5],[s*13,-4],[s*14,-1.5],[s*6,0]],HU1)}
siluetaE(x,[[-3.4,-5],[-1.2,-15],[1.6,-15],[3.4,-5]],HU2,NEG);el(x,0,0,8.6,7.6,NEG);el(x,0,0,8,7,HU3);el(x,-1,-1,6,5,HU1);el(x,-2.4,-2.4,2.4,1.8,HU4);el(x,.5,1,3,2.4,'#4a4234');el(x,.5,1.3,2,1.5,'#2a2620');x.restore()}
function costillar(x,X,Y,a,n,rnd){x.save();x.translate(X,Y);x.rotate(a);for(let i=0;i<n;i++){const cx=i*16-n*8,L=26-Math.abs(i-n/2)*2.4;for(const s of[-1,1]){hueso(x,cx,s*3,cx+5,s*L*.7,cx+2,s*L,3.2);alfa(x,.7,()=>el(x,cx+2,s*L,4,2.2,'#4e473c'))}}
for(let i=0;i<n;i++){const cx=i*16-n*8;el(x,cx,0,5.6,4.4,NEG);el(x,cx,0,5,3.8,HU3);el(x,cx-.8,-.8,3,2.2,HU1)}x.restore()}
function craneo(x,X,Y,k,izq,pools){x.save();x.translate(X,Y);x.scale(izq?k:-k,k);sombra(x,0,0,70,40);
const P=[[-70,-30],[-20,-44],[40,-38],[80,-18],[96,0],[80,18],[40,36],[-20,42],[-70,28],[-84,0]];siluetaE(x,P.map(([a,b])=>[a*1.02,b*1.04]),NEG);siluetaE(x,P,HU0);
siluetaE(x,P.map(([a,b])=>[a*.92-4,b*.86-4]),HU3);siluetaE(x,P.map(([a,b])=>[a*.6-14,b*.5-10]),HU2);
for(const s of[-1,1]){el(x,30,s*20,15,10,NEG);el(x,30,s*20,13,8.4,'#1a1814');el(x,32,s*20,4,3,'#1e4a5a');el(x,32,s*20,1.6,1.2,AZ)}
x.strokeStyle='#4a4234';x.lineWidth=.8;x.beginPath();x.moveTo(-60,-6);x.lineTo(-20,0);x.lineTo(10,-4);x.moveTo(-40,18);x.lineTo(-10,10);x.stroke();
for(let i=0;i<7;i++){const a=88-i*3;re(x,a,-14+i*4.4,4,2,HU4)}x.restore();for(const s of[-1,1])pools.push([X+(izq?1:-1)*30*k,Y+s*20*k,20,AZ,.45])}
const playaA=s=>{const rnd=rngE(s*313+61),[c,x]=cv2(W,H),pools=[];
ruido(x,['#38332c','#3e3831','#443e36','#4a443b','#504940'],rnd,.9);
for(let k=0;k<12;k++){const Y0=20+rnd()*(H-60),ph=rnd()*6;alfa(x,.35,()=>{x.strokeStyle='#2a2620';x.lineWidth=.8;x.beginPath();for(let X=0;X<=W;X+=8)x[X?'lineTo':'moveTo'](X,Y0+Math.sin(X*.025+ph)*7);x.stroke()});
alfa(x,.25,()=>{x.strokeStyle='#6a6252';x.lineWidth=.5;x.beginPath();for(let X=0;X<=W;X+=8)x[X?'lineTo':'moveTo'](X,Y0-1.2+Math.sin(X*.025+ph)*7);x.stroke()})}
const ph=rnd()*6,ola=X=>H-34+Math.sin(X*.018+ph)*7+Math.sin(X*.05)*3;
const OL=new Float32Array(W+1);for(let X=0;X<=W;X++)OL[X]=ola(X);
pixR(x,0,H-80,W,80,(X,Y,i,j)=>{const d=OL[X|0]-Y;if(d>0)return d<40&&dith(i>>1,j>>1,(1-d/40)*.6)?'#36312a':null;return-d<10&&dith(i>>1,j>>1,(1+d/10)*.5)?'#2a2a2e':'#1a1a1e'});
for(const[o,a]of[[0,.55],[-6,.25]])alfa(x,a,()=>{x.strokeStyle='#8a8270';x.lineWidth=.8;x.beginPath();for(let X=0;X<=W;X+=6)x[X?'lineTo':'moveTo'](X,ola(X)+o+Math.sin(X*.2)*.6);x.stroke()});
const izq=rnd()<.5,KX=izq?70:W-70;for(const s of[-1,1])hueso(x,KX+(izq?50:-50),62+s*22,KX+(izq?110:-110),62+s*44,KX+(izq?150:-150),62+s*36,6);craneo(x,KX,62,.62,izq,pools);
const CX=izq?W-150:150,CY=H-110;costillar(x,CX,CY,(rnd()-.5)*.4,5,rnd);
const libre=([a,b])=>!(Math.abs(a-KX)<200&&b<140)&&Math.hypot(a-CX,b-CY)>80&&b<H-80;
const SS=sitiosE(rnd,14).filter(libre);for(const[X,Y]of SS.slice(0,3))vertebra(x,X,Y,.8+rnd()*.3,rnd()*6.28);
for(const[X,Y]of SS.slice(3,4)){hueso(x,X-28,Y+5,X,Y-20,X+28,Y+3,5);for(const e of[-28,28])alfa(x,.7,()=>el(x,X+e,Y+5,6,3,'#4e473c'))}
for(let k=0;k<70;k++){const X=rnd()*W,Y=rnd()*(H-50);if(!libreCentro(X,Y,-20))continue;alfa(x,.6,()=>re(x,X,Y,1+rnd()*3,.7,rnd()<.5?HU3:HU2))}
for(const[X,Y]of SS.slice(4,7))cristales(x,X,Y,rnd,2+(rnd()*2|0),pools);
for(let i=0;i<4;i++)pools.push([rnd()*W,rnd()*(H-60),70,'#e8dcc0',.15]);
light(x,W,H,pools,.5);return c};
function ofrenda(x,X,Y,pools,rnd){for(let k=0;k<7;k++){const a=k/7*6.283;el(x,X+Math.cos(a)*18,Y+Math.sin(a)*11,2.6,1.8,NEG);el(x,X+Math.cos(a)*18,Y+Math.sin(a)*11,2,1.3,'#4a4a52')}
sombra(x,X,Y,12,7);for(const[r,dy,col]of[[12,0,'#34343a'],[9,-3,'#44444c'],[6.6,-5.4,'#55555e'],[4.4,-7.4,'#66666f']]){el(x,X,Y+dy,r+.7,r*.6+.7,NEG);el(x,X,Y+dy,r,r*.6,col);el(x,X-r*.25,Y+dy-r*.15,r*.45,r*.2,'#7a7a84')}
for(const[dx,dy]of[[0,-12],[-8,-4],[7,-3]]){re(x,X+dx-1,Y+dy-1,2,4,NEG);re(x,X+dx-.7,Y+dy-.6,1.4,3.4,'#e8dcc0');el(x,X+dx,Y+dy-1.4,.9,1.3,VIO)}
cu(x,X+10,Y-2,X+22,Y+4,X+30,Y-4,1,'#6a4a8a');pools.push([X,Y-8,36,VIO,.5])}
function poza(x,X,Y,rx,ry,pools){el(x,X,Y+1,rx+1.5,ry+1.5,'#14181c');el(x,X,Y,rx,ry,'#0c141a');el(x,X,Y,rx*.8,ry*.75,'#123040');el(x,X+rx*.1,Y,rx*.45,ry*.4,'#1a4a5a');
alfa(x,.6,()=>{x.strokeStyle='#4ab8c8';x.lineWidth=.5;x.beginPath();x.ellipse(X,Y,rx*.9,ry*.85,0,3.5,5.6);x.stroke()});pools.push([X,Y,rx*1.8,AZ,.42])}
const playaB=s=>{const rnd=rngE(s*313+89),[c,x]=cv2(W,H),pools=[];
ruido(x,['#1e2328','#23282d','#282d33','#2d3238','#33383e'],rnd,1.1);
for(let k=0;k<14;k++){const Y0=rnd()*H,ph=rnd()*6;alfa(x,.3,()=>{x.strokeStyle='#14181c';x.lineWidth=.8;x.beginPath();for(let X=0;X<=W;X+=10)x[X?'lineTo':'moveTo'](X,Y0+Math.sin(X*.04+ph)*4);x.stroke()})}
const PZ=sitiosE(rnd,7).slice(0,4);for(const[X,Y]of PZ)poza(x,X,Y,12+rnd()*12,6+rnd()*5,pools);
const off=rnd()*30;for(const X of[40,150,260,380,490,600].map(v=>v+off-15)){const d=X<W/2?1:-1;
alfa(x,.6,()=>el(x,X+d*30,40,14,5,'#3a4048'));colmillo(x,X,-14,X+d*14,26,X+d*40,46,12);
alfa(x,.6,()=>el(x,X+d*30,H-38,14,5,'#3a4048'));colmillo(x,X,H+14,X+d*14,H-26,X+d*40,H-46,12)}
const SB=sitiosE(rnd,12).filter(([a,b])=>b>80&&b<H-80&&PZ.every(([c,d])=>Math.hypot(a-c,b-d)>50));for(const[X,Y]of SB.slice(0,3))ofrenda(x,X,Y,pools,rnd);
for(const[X,Y]of SB.slice(3,5)){const a=rnd()*6.28;hueso(x,X-Math.cos(a)*20,Y-Math.sin(a)*10,X,Y-8,X+Math.cos(a)*20,Y+Math.sin(a)*10,4);vertebra(x,X+24,Y+10,.6,rnd()*6)}
for(let k=0;k<50;k++){const X=rnd()*W,Y=rnd()*H;if(!libreCentro(X,Y,-20))continue;alfa(x,.5,()=>re(x,X,Y,1+rnd()*2.5,.7,HU3))}
for(let i=0;i<4;i++)pools.push([rnd()*W,rnd()*H,80,'#7fb8d8',.15]);
light(x,W,H,pools,.6);return c};
ESCENARIOS.push({camp:'leviatan',tipo:'tierra',id:'playa',n:'Playa de huesos',
rol:'Dónde sale: combates en tierra del Cementerio (sector 4). Hoy los restos de leviatán usan el fondo «hueso» (dentro del cadáver); la playa serviría para alternarlo o para un desembarco «fuera» del cadáver.',
actual:s=>escenaPlaneta('hueso',false,s),
alts:{a:{n:'La arena de marfil',d:'Arena de hueso molido con ondas, un cráneo enorme en una esquina con los ojos azules, costillas medio enterradas y vértebras; abajo, la orilla de polvo oscuro.',f:playaA},
b:{n:'Las costillas varadas',d:'Limo gris azulado con pozas que brillan; costillas gigantes clavadas arriba y abajo como una columnata, y montones de piedras de los Cantores con velas violetas.',f:playaB}}});

function leviatanLejos(x,X,Y,L,a,cuerpo='#101a24',lomo='#182634',ojo=AZ,pools){x.save();x.translate(X,Y);x.rotate(a);
x.fillStyle=cuerpo;x.beginPath();x.ellipse(0,0,L,L*.26,0,0,6.283);x.fill();x.beginPath();x.moveTo(-L*.92,0);x.lineTo(-L-L*.28,-L*.2);x.lineTo(-L-L*.16,0);x.lineTo(-L-L*.28,L*.2);x.fill();
x.beginPath();x.moveTo(L*.1,L*.18);x.lineTo(-L*.15,L*.42);x.lineTo(-L*.25,L*.2);x.fill();x.fillStyle=lomo;x.beginPath();x.ellipse(0,-L*.06,L*.85,L*.14,0,3.14,6.283);x.fill();
x.fillStyle=ojo;x.fillRect(L*.7,-1.5,1.2,1.2);x.restore();if(pools)pools.push([X+Math.cos(a)*L*.7,Y+Math.sin(a)*L*.7,12+L*.1,ojo,.3])}
const esp1A=s=>{const rnd=rngE(s*131+401),[c,x]=cv2(W,H),pools=[];fondoEsp(x,rnd,NEB[4]);
const inc=.25+rnd()*.2;for(let k=0;k<26;k++){const y0=-H*.4+rnd()*H*1.4,ph=rnd()*6,am=10+rnd()*16;const f=X=>y0+X*inc+Math.sin(X*.011+ph)*am;
alfa(x,.55,()=>{x.strokeStyle='#0f1e28';x.lineWidth=2.4;x.beginPath();for(let X=-10;X<=W+10;X+=8)x[X<0?'moveTo':'lineTo'](X,f(X));x.stroke()});
alfa(x,.35,()=>{x.strokeStyle='#1e3c4c';x.lineWidth=.5;x.beginPath();for(let X=-10;X<=W+10;X+=8)x[X<0?'moveTo':'lineTo'](X,f(X)-.6);x.stroke()});
for(let i=0;i<4;i++){const X=rnd()*W;alfa(x,.7,()=>re(x,X,f(X)-.4,2+rnd()*4,.6,rnd()<.3?AZ:'#4a8aa8'))}}
for(let i=0;i<2;i++){const X=60+rnd()*(W-120),Y=50+rnd()*(H-100);for(let r=14;r<90;r+=13)alfa(x,.45*(1-r/100),()=>{x.strokeStyle='#3a7a98';x.lineWidth=.6;x.beginPath();x.arc(X,Y,r,rnd()*6,rnd()*6+2.4);x.stroke()});pools.push([X,Y,24,AZ,.3])}
for(let i=0;i<5;i++){const X=rnd()*W,Y=rnd()*H,r=6+rnd()*8,a=rnd()*6;x.strokeStyle='#16222c';x.lineWidth=1.6;x.beginPath();x.arc(X,Y,r,a,a+2);x.stroke();x.strokeStyle='#2a3c48';x.lineWidth=.5;x.stroke()}
light(x,W,H,pools,.45);return c};
const esp1B=s=>{const rnd=rngE(s*131+433),[c,x]=cv2(W,H),pools=[];const izq=rnd()<.5;fondoEsp(x,rnd,NEB[4],[izq?W*.6:W*.2,H*.3]);
const X=izq?110:W-110,Y=H*.3+rnd()*40,k=izq?-1:1;x.save();x.translate(X,Y);x.scale(k,1);x.rotate(.15);
const P=[[-110,-34],[-40,-56],[40,-48],[96,-22],[118,0],[96,24],[40,44],[-40,52],[-110,30],[-130,0]];siluetaE(x,P,'#161c22','#343e48');siluetaE(x,P.map(([a,b])=>[a*.82-6,b*.7-6]),'#1a2128');
for(const s of[-1,1]){x.strokeStyle='#161c22';x.lineWidth=7;x.beginPath();x.moveTo(60,s*30);x.quadraticCurveTo(150,s*60,200,s*40);x.stroke();x.strokeStyle='#343e48';x.lineWidth=.6;x.stroke();
for(let t=.15;t<.95;t+=.08){const bx=(1-t)*(1-t)*60+2*(1-t)*t*150+t*t*200,by=s*((1-t)*(1-t)*30+2*(1-t)*t*60+t*t*40);x.fillStyle='#2a323a';x.fillRect(bx-.6,by-s*5,1.2,s*-3)}}
for(const s of[-1,1]){x.fillStyle='#070a0e';x.beginPath();x.ellipse(40,s*24,17,11,0,0,6.283);x.fill();x.fillStyle='#16384a';x.fillRect(41,s*24-1.5,3,3);x.fillStyle=AZ;x.fillRect(42,s*24-.5,1,1)}
for(let i=0;i<9;i++){x.fillStyle='#1c2a34';x.fillRect(110-i*3,-16+i*4,3,2)}
x.strokeStyle='#22323e';x.lineWidth=1.4;x.beginPath();x.moveTo(-120,-20);x.quadraticCurveTo(-60,-60,30,-46);x.stroke();for(const s of[-1,1]){x.beginPath();x.arc(40,s*24,20,s>0?.3:3.6,s>0?2.6:5.9);x.stroke()}
x.strokeStyle='#0a1016';x.lineWidth=.8;x.beginPath();x.moveTo(-90,-10);x.lineTo(-40,0);x.lineTo(0,-8);x.moveTo(-70,20);x.lineTo(-30,12);x.lineTo(-10,24);x.moveTo(60,0);x.lineTo(110,0);x.stroke();
x.fillStyle='#070a0e';x.beginPath();x.ellipse(-60,0,10,6,0,0,6.283);x.fill();x.restore();
for(const s of[-1,1])pools.push([X+k*40,Y+s*24+6,20,AZ,.35]);
let vx=X-k*125,vy=Y+10,a=Math.atan2(H*.8-vy,(izq?W*.85:W*.15)-vx);for(let i=0;i<14;i++){const r=9-i*.45;a+=(rnd()-.5)*.25;vx+=Math.cos(a)*r*2.4;vy+=Math.sin(a)*r*2.4;
x.fillStyle='#0e161c';x.beginPath();x.ellipse(vx,vy,r,r*.8,a,0,6.283);x.fill();x.strokeStyle='#22323c';x.lineWidth=.5;x.stroke();x.strokeStyle='#121c24';x.lineWidth=1.4;x.beginPath();x.moveTo(vx-Math.sin(a)*r*1.8,vy+Math.cos(a)*r*1.8);x.lineTo(vx+Math.sin(a)*r*1.8,vy-Math.cos(a)*r*1.8);x.stroke()}
for(let i=0;i<80;i++){alfa(x,.6,()=>re(x,rnd()*W,rnd()*H,.8,.6,rnd()<.5?'#2a3c48':'#3a4a54'))}
for(let i=0;i<3;i++)pools.push([rnd()*W,rnd()*H,50,AZ,.15]);
light(x,W,H,pools,.45);return c};
function templete(x,X,Y,h,pools,rnd){x.fillStyle='#1c1828';x.fillRect(X-h*.4,Y-h,h*.8,h);x.beginPath();x.moveTo(X-h*.55,Y-h);x.lineTo(X,Y-h*1.7);x.lineTo(X+h*.55,Y-h);x.fill();
x.fillStyle='#241e34';x.fillRect(X-h*.4,Y-h,h*.15,h);for(let k=0;k<2;k++){x.fillStyle=k?VIO:VELA;x.fillRect(X-h*.15+k*h*.18,Y-h*.7,1.2,2)}pools.push([X,Y-h*.6,5+h*.6,rnd()<.5?VIO:VELA,.35])}
const esp2A=s=>{const rnd=rngE(s*131+467),[c,x]=cv2(W,H),pools=[];fondoEsp(x,rnd,NEB[5],[W*.25,H*.25],[W*.75,H*.3]);
{const X=90+rnd()*120,Y=60+rnd()*40;leviatanLejos(x,X,Y,46,0,'#100e16','#18141f','#3a2e4a');templete(x,X-4,Y-9,5,pools,rnd)}
const cy=H+95+rnd()*20,rx=480,ry=210;el(x,W/2,cy,rx,ry,'#0e0c14');x.strokeStyle='#1e1a2a';x.lineWidth=2;x.beginPath();x.ellipse(W/2,cy,rx,ry,0,3.5,5.93);x.stroke();
x.strokeStyle='#2a2438';x.lineWidth=.6;x.beginPath();x.ellipse(W/2,cy-2,rx,ry,0,3.6,5.82);x.stroke();
const top=X=>cy-ry*Math.sqrt(Math.max(0,1-((X-W/2)/rx)**2));
for(let X=40;X<W-30;X+=34+rnd()*14){const Y=top(X);x.fillStyle='#16121e';x.beginPath();x.ellipse(X,Y+3,9,4,0,3.14,6.283);x.fill()}
const cx=W/2+(rnd()-.5)*200;for(let k=-4;k<=4;k++){const X=cx+k*19+(rnd()-.5)*4,Y=top(X)+3,h=7+(4-Math.abs(k))*3.4+rnd()*2;templete(x,X,Y,h,pools,rnd)}
for(let X=30;X<W;X+=24+rnd()*20){const Y=top(X)+14+rnd()*40;x.strokeStyle='#16121e';x.lineWidth=.8;x.beginPath();x.arc(X,Y,6+rnd()*10,3.6,5.8);x.stroke()}
for(let k=0;k<10;k++){const X=cx-110+rnd()*220,Y=top(X)+6+rnd()*20;x.fillStyle=rnd()<.5?VELA:VIO;x.fillRect(X,Y,.8,.8)}
for(let k=0;k<2;k++){const X=cx+(k?1:-1)*(70+rnd()*30),Y=top(X)+4;for(let i=0;i<5;i++){x.fillStyle='#1c1828';x.fillRect(X-3+i*.5,Y+i*2,6,1)}}
pools.push([cx,top(cx)-10,60,VIO,.16]);
light(x,W,H,pools,.45);return c};
const esp2B=s=>{const rnd=rngE(s*131+491),[c,x]=cv2(W,H),pools=[];fondoEsp(x,rnd,NEB[5]);
const der=rnd()<.5,TX=der?W*.8:W*.2,TY=H*.24+rnd()*20;for(let r=20;r<110;r+=16)alfa(x,.4*(1-r/120),()=>{x.strokeStyle='#5a3e7a';x.lineWidth=.8;x.beginPath();x.arc(TX,TY,r,0,6.283);x.stroke()});
siluetaE(x,[[TX-46,TY+4],[TX-30,TY-6],[TX+30,TY-6],[TX+48,TY+2],[TX+30,TY+10],[TX-30,TY+10]],'#16121e','#2a2438');siluetaE(x,[[TX-6,TY-6],[TX,TY-26],[TX+6,TY-6]],'#1c1828','#2a2438');
for(let k=0;k<5;k++){x.fillStyle=[VIO,VELA,AZ,'#ff8aa8',VIO][k];x.fillRect(TX-14+k*6,TY-1,2,3)}pools.push([TX,TY,50,VIO,.35],[TX,TY-20,14,VELA,.5]);
const P0=[der?20:W-20,H*.9],P1=[W*.5,H*.75],P2=[TX,TY+14];const B=t=>[(1-t)**2*P0[0]+2*(1-t)*t*P1[0]+t*t*P2[0],(1-t)**2*P0[1]+2*(1-t)*t*P1[1]+t*t*P2[1]];
for(let i=0;i<=22;i++){const t=i/22,[X,Y]=B(t),[X2,Y2]=B(Math.min(1,t+.01)),a=Math.atan2(Y2-Y,X2-X),w=(1-t)*22+5;for(const sg of[-1,1]){const lx=X-Math.sin(a)*w*sg,ly=Y+Math.cos(a)*w*sg,sz=1.6-t;
x.fillStyle='#1c1828';x.fillRect(lx-sz,ly-sz,sz*2,sz*2);x.fillStyle=VELA;x.fillRect(lx-sz*.4,ly-sz*.4,sz*.8,sz*.8);if(i%3===0)pools.push([lx,ly,9-t*5,VELA,.35])}}
for(let i=0;i<5;i++){const X=rnd()*W,Y=rnd()*H,a=rnd()*6;alfa(x,.5,()=>cu(x,X,Y,X+Math.cos(a)*20,Y+Math.sin(a)*20+8,X+Math.cos(a)*36,Y+Math.sin(a)*36,.8,rnd()<.5?'#5a3e7a':'#6a5a2a'))}
light(x,W,H,pools,.45);return c};
const esp3A=s=>{const rnd=rngE(s*131+523),[c,x]=cv2(W,H),pools=[];fondoEsp(x,rnd,NEB[6]);
const inv=rnd()<.5,P0=[inv?W+50:-50,H*.85],P1=[W*.5,-H*.15+rnd()*40],P2=[inv?-10:W+10,H*.62];const B=t=>[(1-t)**2*P0[0]+2*(1-t)*t*P1[0]+t*t*P2[0],(1-t)**2*P0[1]+2*(1-t)*t*P1[1]+t*t*P2[1]];
for(let t=0;t<=1;t+=.004){const[X,Y]=B(t);if(rnd()<.5)alfa(x,.5,()=>re(x,X+(rnd()-.5)*30*(1-t),Y+(rnd()-.5)*30*(1-t),.6,.6,'#2a4a60'))}
for(let i=0;i<10;i++){const t=.06+i*.095+(rnd()-.5)*.02,[X,Y]=B(t),[X2,Y2]=B(t+.01),a=Math.atan2(Y2-Y,X2-X),L=46*(1-t)+8,off=(rnd()-.5)*30*(1-t);
leviatanLejos(x,X-Math.sin(a)*off,Y+Math.cos(a)*off,L,a,'#0e1822','#162434',AZ,pools);if(rnd()<.35)leviatanLejos(x,X-Math.sin(a)*(off+L*.6),Y+Math.cos(a)*(off+L*.6),L*.4,a,'#0e1822','#162434',AZ)}
light(x,W,H,pools,.45);return c};
const esp3B=s=>{const rnd=rngE(s*131+557),[c,x]=cv2(W,H),pools=[];fondoEsp(x,rnd,NEB[6],[W*.2,H*.7],[W*.75,H*.75]);
const d=rnd()<.5?1:-1,cy=-40-rnd()*20;el(x,W/2,cy,W*.75,120,'#0c141c');x.strokeStyle='#18242e';x.lineWidth=2;x.beginPath();x.ellipse(W/2,cy,W*.75,120,0,.25,2.9);x.stroke();
for(let i=0;i<7;i++){const X=60+i*90+rnd()*20;alfa(x,.6,()=>{x.strokeStyle='#121c26';x.lineWidth=1;x.beginPath();x.moveTo(X,cy+60);x.quadraticCurveTo(X+10,cy+90,X+4,cy+112);x.stroke()})}
const fx=W/2-d*120;x.fillStyle='#0c141c';x.beginPath();x.moveTo(fx-30,cy+110);x.quadraticCurveTo(fx-d*10,cy+190,fx-d*70,cy+200);x.quadraticCurveTo(fx-d*40,cy+150,fx+30,cy+110);x.fill();x.strokeStyle='#18242e';x.lineWidth=.8;x.stroke();
const ox=W/2+d*210,oy=cy+88;el(x,ox,oy,16,9,'#070a0e');el(x,ox,oy,10,6,'#0e2a3a');el(x,ox+d*2,oy,4,4,'#1e5a70');el(x,ox+d*2,oy,1.6,1.6,AZ);pools.push([ox,oy,40,AZ,.45]);
for(let k=0;k<6;k++){const X=W/2-d*40+(rnd()-.5)*300,Y=cy+100+rnd()*14;for(let i=0;i<4;i++){x.fillStyle=i%2?'#1e262c':'#262e34';x.beginPath();x.arc(X+(rnd()-.5)*10,Y+(rnd()-.5)*5,1+rnd()*1.5,0,6.283);x.fill()}}
for(let k=0;k<3;k++){const X=80+rnd()*(W-160),Y=cy+80+rnd()*26;alfa(x,.7,()=>{ln(x,X,Y,X+10,Y+5,1,'#2a3640');re(x,X+9,Y+4,1.4,1.4,'#5a4a36')})}
leviatanLejos(x,W/2+d*(60+rnd()*80),H*.62+rnd()*30,30,d>0?0:Math.PI,'#0e1822','#18283a',AZ,pools);
light(x,W,H,pools,.45);return c};
const esp4A=s=>{const rnd=rngE(s*131+601),[c,x]=cv2(W,H),pools=[];fondoEsp(x,rnd,NEB[7]);
const inv=rnd()<.5,P0=[inv?W+30:-30,H*.2+rnd()*30],P1=[W*.5,H*.95],P2=[inv?W*.08:W*.92,H*.1];const B=t=>[(1-t)**2*P0[0]+2*(1-t)*t*P1[0]+t*t*P2[0],(1-t)**2*P0[1]+2*(1-t)*t*P1[1]+t*t*P2[1]];
for(let i=0;i<26;i++){const t=i/26,[X,Y]=B(t),[X2,Y2]=B(t+.01),a=Math.atan2(Y2-Y,X2-X),r=16*(1-t*.7);if(rnd()<.08)continue;
x.save();x.translate(X,Y);x.rotate(a);x.fillStyle='#16161b';x.beginPath();x.moveTo(-2,-r*.5);x.lineTo(-r*.4,-r*2.2);x.lineTo(r*.3,-r*2.1);x.lineTo(2,-r*.5);x.fill();
for(const sg of[-1,1]){x.beginPath();x.moveTo(-r*.2,sg*r*.3);x.lineTo(-r*.5,sg*r*1.7);x.lineTo(r*.3,sg*r*1.6);x.lineTo(r*.3,sg*r*.3);x.fill()}
x.fillStyle='#1c1c22';x.beginPath();x.ellipse(0,0,r*.5,r*.62,0,0,6.283);x.fill();x.strokeStyle='#30303a';x.lineWidth=.6;x.beginPath();x.ellipse(0,0,r*.5,r*.62,0,3.4,5.6);x.stroke();x.restore()}
for(let i=0;i<6;i++){const X=rnd()*W,Y=rnd()*H,r=3+rnd()*6;x.fillStyle='#141418';x.beginPath();x.ellipse(X,Y,r,r*.7,rnd()*3,0,6.283);x.fill();x.strokeStyle='#22222a';x.lineWidth=.5;x.stroke()}
for(let i=0;i<4;i++){const X=rnd()*W,Y=rnd()*H;x.fillStyle='#3a98c0';x.fillRect(X,Y,.8,1.2);pools.push([X,Y,12,AZ,.3])}
light(x,W,H,pools,.45);return c};
const esp4B=s=>{const rnd=rngE(s*131+643),[c,x]=cv2(W,H),pools=[];fondoEsp(x,rnd,NEB[7],[W*.3,H*.7],[W*.4,H*.3]);
const der=rnd()<.5,PX=der?W-40:40,PY=H*.3+rnd()*30,PR=120,inc=.28,ang=der?-.32:.32;
const anillo=(delante)=>{const a0=delante?0:Math.PI,a1=delante?Math.PI:2*Math.PI;
for(let r=PR*1.35;r<PR*2.25;r+=2.2){const v=Math.sin((r-PR*1.35)/(PR*.9)*Math.PI);alfa(x,.18+.3*v*(.6+.4*Math.sin(r*.7)),()=>{x.strokeStyle=r%9<4?'#2a2a30':'#34343a';x.lineWidth=1.6;x.beginPath();x.ellipse(PX,PY,r,r*inc,ang,a0,a1);x.stroke()})}
for(let i=0;i<900;i++){const t=a0+rnd()*Math.PI,r=PR*1.35+rnd()*PR*.9,ex=Math.cos(t)*r,ey=Math.sin(t)*r*inc;
const X=PX+ex*Math.cos(ang)-ey*Math.sin(ang),Y=PY+ex*Math.sin(ang)+ey*Math.cos(ang);x.fillStyle=['#2a2a2e','#3a3a40','#4a4a50'][rnd()*3|0];x.fillRect(X,Y,rnd()<.06?1.4:.6,rnd()<.06?1:.6)}};
anillo(false);pixR(x,PX-PR,PY-PR,PR*2,PR*2,(X,Y,i,j)=>{const dx=X-PX,dy=Y-PY,d=Math.hypot(dx,dy);if(d>PR)return null;const l=(-dx*(der?1:-1)*.2-dy)/(PR*2)+.4-d/PR*.35+Math.sin(dx*.08+dy*.03)*.04;const v=Math.max(0,Math.min(2.99,l*3));let k=v|0;if(dith(i,j,v-k)&&k<2)k++;return d>PR-1?'#0a0c10':['#141416','#1a1a1e','#222226'][k]});
for(let k=0;k<6;k++){const a=rnd()*6.28,d=rnd()*PR*.8;x.strokeStyle='#121214';x.lineWidth=1;x.beginPath();x.ellipse(PX+Math.cos(a)*d,PY+Math.sin(a)*d,4+rnd()*8,3+rnd()*5,0,0,6.283);x.stroke()}
anillo(true);
for(let i=0;i<7;i++){const X=rnd()*W,Y=rnd()*H,L=8+rnd()*20,a=rnd()*6.28;x.strokeStyle='#18181c';x.lineWidth=2.4;x.beginPath();x.moveTo(X,Y);x.lineTo(X+Math.cos(a)*L,Y+Math.sin(a)*L);x.stroke();x.strokeStyle='#26262c';x.lineWidth=.6;x.stroke()}
for(let i=0;i<5;i++){const X=rnd()*W,Y=rnd()*H;x.fillStyle='#3a98c0';x.fillRect(X,Y,.8,1);pools.push([X,Y,10,AZ,.3])}
light(x,W,H,pools,.45);return c};
const ESP=[['La Corriente de los Ecos',4,{n:'La corriente',d:'La corriente se ve: líneas azuladas que arrastran polvo en diagonal y anillos de eco donde canta un leviatán. Pocos huesos.',f:esp1A},{n:'El cráneo a la deriva',d:'Un cráneo de leviatán enorme, cortado por el borde, con un brillo azul en los ojos; su columna se aleja entre la escarcha.',f:esp1B}],
['El Santuario de los Cantores',5,{n:'El lomo de cerca',d:'El lomo de un leviatán dormido cruza la parte de abajo con una ciudad-templo encima, de luces violetas y doradas.',f:esp2A},{n:'El camino de faroles',d:'Dos hileras de faroles dorados llevan a una nave-templo con vidriera y anillos de canto; cintas de oración a la deriva.',f:esp2B}],
['La Migración',6,{n:'La manada en fila',d:'Diez leviatanes nadan en fila por una curva, de cerca a lejos, con sus crías y la estela de la migración.',f:esp3A},{n:'El costado que pasa',d:'Un leviatán pasa tan cerca que solo se ve su costado por arriba: el ojo azul, una aleta, percebes y arpones viejos. Su cría nada debajo.',f:esp3B}],
['El Cementerio',7,{n:'La columna',d:'Una columna vertebral del tamaño de una cordillera se aleja en curva por todo el cielo; algún cristal azul suelto.',f:esp4A},{n:'El anillo de marfil',d:'Un astro muerto y pálido con un anillo hecho de polvo de hueso que lo rodea; huesos sueltos alrededor.',f:esp4B}]];
ESP.forEach(([nom,est,A,B],i)=>ESCENARIOS.push({camp:'leviatan',tipo:'espacio',id:'esp'+(i+1),n:'Sector '+(i+1)+' · '+nom,
rol:`Dónde sale: los combates en el espacio del sector ${i+1} (emboscadas, pecios, patrullas${i===1?', la insignia de Ámbar':i===2?', las Fauces':i===3?', el Leviatán Anciano':''}) y el fondo del mapa. Hoy: estilo ${est}.`,
actual:s=>escenaEspacio(est,'emboscada',s),alts:{a:A,b:B}}));
})();

(()=>{
const TAU=6.283;
const hexPath=(x,X,Y,r,k=1,rot=0)=>{x.beginPath();for(let i=0;i<6;i++){const a=rot+i*Math.PI/3;x[i?'lineTo':'moveTo'](X+Math.cos(a)*r,Y+Math.sin(a)*r*k)}x.closePath()};
const dCentro=(X,Y)=>Math.hypot(X-W/2,(Y-H/2)*1.25);
const cercaPuerta=(X,Y,m)=>LOCKS.some(([a,b])=>a===W/2?Math.abs(X-a)<29+m&&Math.abs(Y-b)<11+m:Math.abs(X-a)<11+m&&Math.abs(Y-b)<29+m);
const RGB={};const rgbDe=c=>RGB[c]||(RGB[c]=hex(c));
function pixD(x,X0,Y0,w,h,fl,fc){const r=x.canvas._r||1,BW=W*r,BH=H*r,L0=Math.max(0,Math.floor(X0)),T0=Math.max(0,Math.floor(Y0)),L1=Math.min(W,Math.ceil(X0+w)),T1=Math.min(H,Math.ceil(Y0+h));if(L1<=L0||T1<=T0)return;
const LW=L1-L0,LH=T1-T0,V=new Float32Array(LW*LH);for(let Y=0;Y<LH;Y++)for(let X=0;X<LW;X++)V[Y*LW+X]=fl(L0+X+.5,T0+Y+.5);
const i0=L0*r,j0=T0*r,IW=LW*r,IH=LH*r,im=x.getImageData(i0,j0,IW,IH),d=im.data;
for(let j=0;j<IH;j++){const Yl=(j/r)|0;for(let i=0;i<IW;i++){const Xl=(i/r)|0,c=fc(V[Yl*LW+Xl],i0+i,j0+j,L0+Xl,T0+Yl);if(c){const v=rgbDe(c),a=(j*IW+i)*4;d[a]=v[0];d[a+1]=v[1];d[a+2]=v[2];d[a+3]=255}}}
x.putImageData(im,i0,j0)}
const tramaRampa=RP=>{const n1=RP.length-1;return(v,I,J)=>{let k=v|0;if(dith(I,J,v-k))k++;return RP[k<0?0:k>n1?n1:k]}};
const nRuido=(X,Y,s0,esc)=>Math.sin(X*.035*esc+s0)*Math.cos(Y*.05*esc)+Math.sin((X+Y)*.014*esc+s0)*.8+Math.sin(X*.2+Y*.12)*.22+Math.sin(X*.8+Y*.33)*Math.sin(Y*.7-X*.3)*.1;
function ruido(x,RP,rnd,X0=0,Y0=0,w=W,h=H,esc=1){const s0=rnd()*10,n1=RP.length-1;pixD(x,X0,Y0,w,h,(X,Y)=>(nRuido(X,Y,s0,esc)+2)/4*n1,tramaRampa(RP))}
function nebD(x,NX,NY,NR,ramp,rnd){const s=rnd()*10,n=ramp.length;pixD(x,NX-NR,NY-NR,NR*2,NR*2,(X,Y)=>{const i=X-NX,j=Y-NY,q=Math.sin(i*.06+j*.035+s)*.15+Math.sin(i*.022-j*.08+s)*.15+Math.sin(i*.18+j*.15)*.04+Math.sin(i*.5-j*.37)*Math.sin(j*.55+i*.2)*.03,d=Math.hypot(i,j*1.3)/NR+q;return d>=1?-1:(1-d)*n},
(v,I,J)=>{if(v<0)return null;let k=v|0;if(dith(I>>1,J>>1,v-k))k++;return k>0?ramp[Math.min(n-1,k-1)]:null})}
function grietas(x,pools){for(const[X,Y]of CRACKS){if(MOTOR.tinta)x.canvas._gr=1;else for(let k=-14;k<15;k++){x.fillStyle='#120810';x.fillRect(X+k,Y+Math.round(Math.sin(k*.5)*3),2,3)}pools.push([X,Y,30,'#b07bff',.4])}}
function vena(x,pts,g,c1,c2,c3){x.lineCap='round';x.lineJoin='round';for(const[lw,col]of[[g+1.2,c1],[g,c2],[g*.3,c3]]){x.strokeStyle=col;x.lineWidth=lw;x.beginPath();pts.forEach(([a,b],i)=>i?x.lineTo(a,b):x.moveTo(a,b));x.stroke()}x.lineCap='butt';x.lineJoin='miter'}
function baseEsp(sec,rnd,nebs){const[c,x]=cv2(W,H),NB=(ESP_EXTRA[sec]&&ESP_EXTRA[sec].neb)||[['#14121c','#1c1826','#262032','#30283e'],['#10181c','#152228','#1c2e34','#243a40']];
pixD(x,0,0,W,H,(X,Y)=>Y/H*.8,(v,i,j)=>dith(i>>1,j>>1,v)?'#0a0d13':'#06080b');
nebs.forEach(([a,b,r],k)=>nebD(x,a+(rnd()-.5)*50,b+(rnd()-.5)*30,r,NB[k%2],rnd));
for(let i=0;i<700;i++){const X=rnd()*W,Y=rnd()*H;x.fillStyle=['#2a3040','#4a5464','#8a96a6','#d8e0e8','#e8d0a0'][rnd()*5|0];x.fillRect((X*2|0)/2,(Y*2|0)/2,i%11===0?1:.5,i%11===0?1:.5)}
return[c,x]}
function roca(x,X,Y,R,rnd,c0='#16121a',c1='#221c28',borde='#2e2836'){x.fillStyle='#07060a';x.beginPath();x.ellipse(X,Y,R+.6,R*.8+.6,0,0,TAU);x.fill();x.fillStyle=c0;x.beginPath();x.ellipse(X,Y,R,R*.8,0,0,TAU);x.fill();
x.fillStyle=c1;x.beginPath();x.ellipse(X-R*.2,Y-R*.2,R*.62,R*.46,0,0,TAU);x.fill();x.strokeStyle=borde;x.lineWidth=.6;x.beginPath();x.ellipse(X,Y,R,R*.8,0,3.5,5.3);x.stroke();
if(R>9)for(let k=0;k<2;k++){const a=X+(rnd()-.5)*R,b=Y+(rnd()-.5)*R*.6,r=R*.12;x.fillStyle='#0c0a10';x.beginPath();x.ellipse(a,b,r,r*.7,0,0,TAU);x.fill()}}

function vientre(s){const rnd=rngE(s*977+4101),[c,x]=cv2(W,H),pools=[];
ruido(x,['#281820','#2d1b24','#321e28','#37212c'],rnd,WTE,WTE,W-2*WTE,H-2*WTE,1.2);
for(let k=0;k<9;k++){const lado=k%4,X=lado<2?60+rnd()*(W-120):lado===2?45+rnd()*50:W-45-rnd()*50,Y=lado===0?45+rnd()*40:lado===1?H-45-rnd()*40:60+rnd()*(H-120),rx=26+rnd()*30,ry=rx*(.5+rnd()*.3),an=rnd()*3;
alfa(x,.4,()=>{x.fillStyle='#1c0e16';x.beginPath();x.ellipse(X+3,Y+3,rx,ry,an,0,TAU);x.fill()});alfa(x,.3,()=>{x.fillStyle='#4a2a3a';x.beginPath();x.ellipse(X-2,Y-2,rx*.85,ry*.8,an,0,TAU);x.fill()})}
for(let j=WTE-4,f=0;j<H-WTE+12;j+=21,f++)for(let i=WTE-8+(f%2)*12;i<W-WTE+12;i+=24){const X=i+(rnd()-.5)*8,Y=j+(rnd()-.5)*7,R0=9+rnd()*6,pts=[];
for(let k=0;k<7;k++){const a=k*TAU/7+rnd()*.35,r=R0*(.85+rnd()*.3);pts.push([X+Math.cos(a)*r*1.1,Y+Math.sin(a)*r*.85])}
x.beginPath();pts.forEach(([a,b],k)=>k?x.lineTo(a,b):x.moveTo(a,b));x.closePath();
alfa(x,.3,()=>{x.fillStyle=['#3e2432','#2a1620','#36202c','#2e1a26'][rnd()*4|0];x.fill()});alfa(x,.75,()=>{x.strokeStyle='#1a0c14';x.lineWidth=.9;x.stroke()});
alfa(x,.5,()=>{x.strokeStyle='#4e2e3e';x.lineWidth=.5;x.beginPath();x.ellipse(X,Y,R0*.75,R0*.55,0,3.3,4.9);x.stroke()});
if(rnd()<.1){x.fillStyle='#46283a';x.beginPath();x.ellipse(X+(rnd()-.5)*6,Y+(rnd()-.5)*4,2,1.4,0,0,TAU);x.fill()}}
for(let v=0;v<16;v++){const lado=v%4;let X=lado<2?40+rnd()*(W-80):lado===2?WTE:W-WTE,Y=lado===0?WTE:lado===1?H-WTE:40+rnd()*(H-80);if(cercaPuerta(X,Y,14))continue;
let a=Math.atan2(H/2-Y,W/2-X)+(rnd()-.5)*1.2;const pts=[[X,Y]];
for(let k=0;k<12;k++){a+=(rnd()-.5)*.9;X+=Math.cos(a)*11;Y+=Math.sin(a)*11;if(dCentro(X,Y)<125)break;pts.push([X,Y]);
if(rnd()<.18){const b=a+(rnd()<.5?1:-1)*(.7+rnd()*.5);vena(x,[[X,Y],[X+Math.cos(b)*14,Y+Math.sin(b)*14],[X+Math.cos(b+.3)*24,Y+Math.sin(b+.3)*24]],.7,'#1a0c14','#5a2440','#8a3e5e')}}
vena(x,pts,1.6,'#1a0c14','#5e2644','#9a4a6c')}
for(const top of[1,0])for(let X=62+rnd()*20;X<W-50;X+=84+rnd()*20){if(Math.abs(X-W/2)<72)continue;const Y0=top?WTE:H-WTE,d=top?1:-1,L=40+rnd()*16,cx=X+(X<W/2?1:-1)*(8+rnd()*12);
const band=(w,col)=>{x.fillStyle=col;x.beginPath();x.moveTo(X-w,Y0);x.quadraticCurveTo(cx-w*.6,Y0+d*L*.6,cx,Y0+d*L);x.quadraticCurveTo(cx+w*.6,Y0+d*L*.6,X+w,Y0);x.closePath();x.fill()};
band(9,'#0e0812');band(8,'#24142e');band(5.6,'#30203e');alfa(x,.8,()=>{x.strokeStyle='#5a4278';x.lineWidth=.6;x.beginPath();x.moveTo(X-4,Y0);x.quadraticCurveTo(cx-3,Y0+d*L*.6,cx,Y0+d*(L-2));x.stroke()});
for(let k=1;k<5;k++){x.fillStyle='#160a1e';x.fillRect(X+(cx-X)*k/5-5+k*.8,Y0+d*L*k/5.6,10-k*2,.8)}}
const sit=sitiosE(rnd,8);
for(const[X,Y]of sit.slice(0,4)){const n=3+(rnd()*3|0);for(let k=0;k<n;k++){const a=X+(k%3)*8+rnd()*3,b=Y+((k/3)|0)*8+rnd()*3,r=3.4+rnd()*2;
x.fillStyle='#0e0812';x.beginPath();x.ellipse(a,b+1,r+.8,r*.85+.8,0,0,TAU);x.fill();x.fillStyle='#5a3048';x.beginPath();x.ellipse(a,b,r,r*.85,0,0,TAU);x.fill();
x.fillStyle='#7a4a62';x.beginPath();x.ellipse(a-r*.3,b-r*.3,r*.45,r*.35,0,0,TAU);x.fill();x.fillStyle='#b8d860';x.fillRect(a-.7,b-.2,1.4,1.4)}pools.push([X+8,Y+4,26,'#a8e060',.28])}
for(const[X,Y]of sit.slice(4,7)){x.fillStyle='#0e0812';x.beginPath();x.ellipse(X,Y,9,6,0,0,TAU);x.fill();x.fillStyle='#6a3048';x.beginPath();x.ellipse(X,Y,8,5.2,0,0,TAU);x.fill();
x.fillStyle='#120810';x.beginPath();x.ellipse(X,Y+.4,4.4,2.4,0,0,TAU);x.fill();x.strokeStyle='#9a5070';x.lineWidth=.5;for(let k=0;k<8;k++){const a=k*TAU/8;x.beginPath();x.moveTo(X+Math.cos(a)*5,Y+Math.sin(a)*3);x.lineTo(X+Math.cos(a)*7.6,Y+Math.sin(a)*4.8);x.stroke()}
alfa(x,.5,()=>{x.fillStyle='#3a1a2a';x.beginPath();x.ellipse(X,Y,14,9,0,0,TAU);x.fill()});x.fillStyle='#120810';x.beginPath();x.ellipse(X,Y+.4,4.4,2.4,0,0,TAU);x.fill()}
x.fillStyle='#120a16';x.fillRect(0,0,W,WTE);x.fillRect(0,H-WTE,W,WTE);x.fillRect(0,0,WTE,H);x.fillRect(W-WTE,0,WTE,H);
const placa=(X,Y,w,h)=>{x.fillStyle='#07040a';x.beginPath();x.roundRect(X-.5,Y-.5,w+1,h+1,4);x.fill();x.fillStyle='#1e1228';x.beginPath();x.roundRect(X,Y,w,h,4);x.fill();x.fillStyle='#281a36';x.beginPath();x.roundRect(X+1.5,Y+1.5,w-3,h-4,3);x.fill();
alfa(x,.7,()=>{x.fillStyle='#3e2a5a';x.fillRect(X+3,Y+1.5,w-6,.6)});alfa(x,.35,()=>{x.fillStyle='#8a70b8';x.fillRect(X+3,Y+2,w*.35,.5)})};
for(let i=0;i<W;i+=26){placa(i+1,2,24,14);placa(i+1,H-16,24,14)}for(let j=WTE;j<H-WTE;j+=26){placa(2,j+1,14,24);placa(W-16,j+1,14,24)}
x.fillStyle='#4a2236';for(let i=WTE;i<W-WTE;i+=5){const a=1.5+rnd()*2;x.beginPath();x.ellipse(i+2.5,WTE,3,a,0,0,TAU);x.ellipse(i+2.5,H-WTE,3,a,0,0,TAU);x.fill()}
for(let j=WTE;j<H-WTE;j+=5){const a=1.5+rnd()*2;x.beginPath();x.ellipse(WTE,j+2.5,a,3,0,0,TAU);x.ellipse(W-WTE,j+2.5,a,3,0,0,TAU);x.fill()}
x.fillStyle='#07040a';x.fillRect(WTE-1,WTE-1,W-2*WTE+2,.8);x.fillRect(WTE-1,H-WTE+.2,W-2*WTE+2,.8);x.fillRect(WTE-1,WTE-1,.8,H-2*WTE+2);x.fillRect(W-WTE+.2,WTE-1,.8,H-2*WTE+2);
for(let i=110;i<W-80;i+=140){for(const Y of[WTE-4,H-WTE+4]){x.fillStyle='#07040a';x.beginPath();x.arc(i+5,Y,4,0,TAU);x.fill();x.fillStyle=QVE2;x.beginPath();x.arc(i+5,Y,3.2,0,TAU);x.fill();x.fillStyle=QVE;x.beginPath();x.arc(i+4.4,Y-.6,1.6,0,TAU);x.fill();pools.push([i+5,Y<H/2?44:H-44,50,'#7dff9a',.3])}}
for(const Y of[90,H-90])for(const X of[WTE-4,W-WTE+4]){x.fillStyle=QVE2;x.beginPath();x.arc(X,Y,2.6,0,TAU);x.fill();x.fillStyle=QVE;x.fillRect(X-.8,Y-.8,1.6,1.6);pools.push([X<W/2?44:W-44,Y,40,'#7dff9a',.3])}
for(const[X,Y]of LOCKS){const hz=X===W/2,w=hz?58:22,h=hz?22:58;
x.fillStyle='#07040a';x.beginPath();x.roundRect(X-w/2-2,Y-h/2-2,w+4,h+4,9);x.fill();x.fillStyle='#6a3048';x.beginPath();x.roundRect(X-w/2-.5,Y-h/2-.5,w+1,h+1,9);x.fill();
x.fillStyle='#0a0508';x.beginPath();x.roundRect(X-w/2+3,Y-h/2+3,w-6,h-6,7);x.fill();x.fillStyle='#1a0c14';x.beginPath();x.roundRect(X-w/2+6,Y-h/2+6,w-12,h-12,5);x.fill();
x.strokeStyle='#a05878';x.lineWidth=.6;x.beginPath();x.roundRect(X-w/2-.5,Y-h/2-.5,w+1,h+1,9);x.stroke();
x.strokeStyle='#3a1626';x.lineWidth=.6;for(let k=6;k<(hz?w:h)-4;k+=5){hz?(x.beginPath(),x.moveTo(X-w/2+k,Y-h/2),x.lineTo(X-w/2+k+1,Y-h/2+3),x.moveTo(X-w/2+k,Y+h/2),x.lineTo(X-w/2+k+1,Y+h/2-3),x.stroke()):(x.beginPath(),x.moveTo(X-w/2,Y-h/2+k),x.lineTo(X-w/2+3,Y-h/2+k+1),x.moveTo(X+w/2,Y-h/2+k),x.lineTo(X+w/2-3,Y-h/2+k+1),x.stroke())}
pools.push([X,Y,26,'#c05080',.25])}
for(const[X,Y]of[[70,70],[W-70,70],[70,H-70],[W-70,H-70]])pools.push([X,Y,70,'#b0406a',.18]);
light(x,W,H,pools,.65);return c}
function panal(s){const rnd=rngE(s*977+5303),[c,x]=cv2(W,H),pools=[];
x.fillStyle='#17121a';x.fillRect(0,0,W,H);
const r=17,dx=r*1.5,dy=r*Math.sqrt(3);
for(let i=0,col=0;i<W+r;i+=dx,col++)for(let j=(col%2)*dy/2;j<H+r;j+=dy){const X=i+WTE-6,Y=j+WTE-10;
hexPath(x,X,Y,r-1);x.fillStyle=['#2c2430','#29212d','#2f2733','#2b2330'][rnd()*4|0];x.fill();
x.strokeStyle='#40354a';x.lineWidth=.6;x.beginPath();for(let k=3;k<=5;k++){const a=k*Math.PI/3,b=(k+1)*Math.PI/3;x.moveTo(X+Math.cos(a)*(r-1.6),Y+Math.sin(a)*(r-1.6));x.lineTo(X+Math.cos(b)*(r-1.6),Y+Math.sin(b)*(r-1.6))}x.stroke();
x.strokeStyle='#1d1722';x.beginPath();for(let k=0;k<=2;k++){const a=k*Math.PI/3,b=(k+1)*Math.PI/3;x.moveTo(X+Math.cos(a)*(r-1.6),Y+Math.sin(a)*(r-1.6));x.lineTo(X+Math.cos(b)*(r-1.6),Y+Math.sin(b)*(r-1.6))}x.stroke();
const q=rnd();if(q<.3)alfa(x,.4,()=>{hexPath(x,X,Y,r*.55);x.strokeStyle='#3a3042';x.lineWidth=.5;x.stroke()});
else if(q<.38){x.strokeStyle='#17121a';x.lineWidth=.6;x.beginPath();let a=X+(rnd()-.5)*8,b=Y+(rnd()-.5)*8;x.moveTo(a,b);for(let k=0;k<3;k++){a+=(rnd()-.5)*12;b+=(rnd()-.5)*12;x.lineTo(a,b)}x.stroke()}
if(rnd()<.12)alfa(x,.35,()=>{x.fillStyle=QAMB2;x.beginPath();x.ellipse(X+Math.cos(.5)*r*.9,Y+Math.sin(.5)*r*.9,3+rnd()*3,1.6,.5,0,TAU);x.fill()})}
const sit=sitiosE(rnd,7);
for(const[X,Y]of sit.slice(0,3)){const R=12+rnd()*4;alfa(x,.2,()=>{x.fillStyle=QAMB2;x.beginPath();x.ellipse(X+2,Y+3,R+8+rnd()*6,R*.7+5,rnd()*.6,0,TAU);x.fill()});
alfa(x,.5,()=>{x.fillStyle='#0e0a06';x.beginPath();x.ellipse(X+4,Y+5,R,R*.8,0,0,TAU);x.fill()});x.fillStyle='#07080a';x.beginPath();x.arc(X,Y,R+1,0,TAU);x.fill();x.fillStyle='#6a4a24';x.beginPath();x.arc(X,Y,R,0,TAU);x.fill();x.fillStyle='#8a6230';x.beginPath();x.arc(X-R*.2,Y-R*.2,R*.7,0,TAU);x.fill();
x.fillStyle='#c89448';x.beginPath();x.arc(X-R*.35,Y-R*.35,R*.25,0,TAU);x.fill();x.strokeStyle='#4a3018';x.lineWidth=.6;hexPath(x,X,Y,R*.6,1,Math.PI/6);x.stroke();for(let k=0;k<4;k++){const a=.3+k*.5;x.fillStyle='#6a4a24';x.beginPath();x.ellipse(X+Math.cos(a)*(R+1),Y+Math.sin(a)*(R+1),1.6,2.4,a,0,TAU);x.fill()}pools.push([X,Y,34,'#d8a040',.4])}
for(const[X,Y]of sit.slice(3,7)){for(let k=0;k<2;k++){const a=X+k*10,b=Y+k*5,an=rnd()*3;x.save();x.translate(a,b);x.rotate(an);x.fillStyle='#07080a';x.beginPath();x.ellipse(0,0,6.6,3.4,0,0,TAU);x.fill();
x.fillStyle='#8a7a68';x.beginPath();x.ellipse(0,0,6,2.8,0,0,TAU);x.fill();x.fillStyle='#5a4c40';for(let q=-4;q<=4;q+=2)x.fillRect(q,-2.6,.6,5.2);x.fillStyle='#2a2028';x.beginPath();x.ellipse(1,0,3,1,0,0,TAU);x.fill();x.restore()}}
const celda=(X,Y)=>{if(cercaPuerta(X,Y,7))return;const rr=5.9;hexPath(x,X,Y,rr,1,Math.PI/6);x.fillStyle='#0e0a06';x.fill();hexPath(x,X,Y,rr-.7,1,Math.PI/6);x.fillStyle='#5a3e1c';x.fill();
x.fillStyle='#7a5a2a';x.fillRect(X-3,Y-rr+1.2,4,.5);hexPath(x,X,Y,rr-1.9,1,Math.PI/6);
const q=rnd();if(q<.18){x.fillStyle='#8a6026';x.fill();x.fillStyle='#b88a3a';x.beginPath();x.arc(X-1,Y-1,1.4,0,TAU);x.fill();if(rnd()<.35)pools.push([X,Y,16,'#d8a040',.3])}
else{x.fillStyle='#140c0a';x.fill();if(q<.5){const an=rnd()*3;x.fillStyle='#b8ac90';x.beginPath();x.ellipse(X,Y,3,2.2,an,0,TAU);x.fill();x.fillStyle='#d8ccb0';x.beginPath();x.ellipse(X-.5,Y-.5,2,1.3,an,0,TAU);x.fill();x.fillStyle='#8a7c64';x.fillRect(X-.3,Y-1.6,.5,3.2);x.fillRect(X+1.1,Y-1.4,.5,2.8);x.fillStyle='#5a3e1c';x.fillRect(X+Math.cos(an)*2.4-.5,Y+Math.sin(an)*2.4-.5,1,1)}}};
const dxh=5.9*Math.sqrt(3),dyh=5.9*1.5;
for(let f=0;f<2;f++)for(let i=WTE+6+(f%2)*dxh/2;i<W-WTE-3;i+=dxh){celda(i,WTE+6+f*dyh);celda(i,H-WTE-6-f*dyh)}
for(let f=0;f*dyh<H-2*WTE-36;f++){const Y=WTE+6+2*dyh+f*dyh;if(Y>H-WTE-6-2*dyh)break;for(const c2 of[0,1]){const o=(f%2)*dxh/2+c2*dxh;celda(WTE+6+o,Y);celda(W-WTE-6-o,Y)}}
x.fillStyle='#1c140e';x.fillRect(0,0,W,WTE);x.fillRect(0,H-WTE,W,WTE);x.fillRect(0,0,WTE,H);x.fillRect(W-WTE,0,WTE,H);
const hp=(X,Y)=>{hexPath(x,X,Y,5.4,1,Math.PI/6);x.fillStyle='#2e2214';x.fill();x.strokeStyle='#0e0a06';x.lineWidth=.7;x.stroke();alfa(x,.5,()=>{x.fillStyle='#4a3620';x.fillRect(X-2.5,Y-3.4,4,.6)})};
for(let i=0,k=0;i<W+6;i+=9.4,k++){hp(i,5+(k%2)*5.4);hp(i,H-5-(k%2)*5.4)}for(let j=16,k=0;j<H-14;j+=9.4,k++){hp(5+(k%2)*5.4,j);hp(W-5-(k%2)*5.4,j)}
x.fillStyle='#07080a';x.fillRect(WTE-1,WTE-1,W-2*WTE+2,1);x.fillRect(WTE-1,H-WTE,W-2*WTE+2,1);x.fillRect(WTE-1,WTE-1,1,H-2*WTE+2);x.fillRect(W-WTE,WTE-1,1,H-2*WTE+2);
const gota=(X,Y,dx2,dy2,L)=>{if(cercaPuerta(X,Y,10))return;x.fillStyle=QAMB2;x.fillRect(dx2?X:X-1,dy2?Y:Y-1,dx2?L*dx2:2,dy2?L*dy2:2);x.beginPath();x.arc(X+dx2*L,Y+dy2*L,1.6,0,TAU);x.fill();x.fillStyle=QAMB;x.fillRect(X+dx2*L-.8,Y+dy2*L-.8,.8,.8)};
for(let k=0;k<14;k++){const X=WTE+10+rnd()*(W-2*WTE-20);gota(X,WTE,0,1,2+rnd()*5);gota(WTE+10+rnd()*(W-2*WTE-20),H-WTE,0,-1,2+rnd()*5)}
for(let k=0;k<6;k++){gota(WTE,WTE+10+rnd()*(H-2*WTE-20),1,0,2+rnd()*5);gota(W-WTE,WTE+10+rnd()*(H-2*WTE-20),-1,0,2+rnd()*5)}
for(const[X,Y]of LOCKS){const hz=X===W/2,w=hz?58:22,h=hz?22:58;x.fillStyle='#07080a';x.fillRect(X-w/2-1,Y-h/2-1,w+2,h+2);x.fillStyle='#140e12';x.fillRect(X-w/2+3,Y-h/2+3,w-6,h-6);
x.fillStyle='#21181c';for(let k=6;k<(hz?w:h)-6;k+=6)hz?x.fillRect(X-w/2+k,Y-h/2+4,.6,h-8):x.fillRect(X-w/2+4,Y-h/2+k,w-8,.6);
for(const sg of[-1,1]){x.save();x.translate(X,Y);if(!hz)x.rotate(Math.PI/2);x.scale(sg,1);const m=(col,c2,dy)=>{x.fillStyle=col;x.beginPath();x.moveTo(-50,dy-6);x.quadraticCurveTo(-38,dy-12,-27,dy-3);x.lineTo(-31,dy+2);x.quadraticCurveTo(-40,dy-4,-50,dy+3);x.closePath();x.fill();if(c2){x.strokeStyle=c2;x.lineWidth=.5;x.beginPath();x.moveTo(-48,dy-6.4);x.quadraticCurveTo(-38,dy-11,-28.6,dy-3.6);x.stroke();x.fillStyle='#24163e';for(let k=0;k<3;k++)x.fillRect(-46+k*5,dy-3+k*.6,.6,3)}};
const dy=X===W/2?(Y<H/2?-1:1)*0:0;m('#07080a',null,dy+.6);m('#3a2468','#8a6ac8',dy);x.fillStyle='#e8e0c8';x.fillRect(-29.5,dy-3,1.2,1.2);x.restore()}
pools.push([X,Y,24,'#d8a040',.25])}
for(let i=110;i<W-80;i+=140){x.fillStyle='#07080a';x.fillRect(i-1,WTE-4,12,5);x.fillStyle=QAMB;x.fillRect(i,WTE-3,10,3);x.fillStyle='#ffe0a0';x.fillRect(i+2,WTE-3,6,.8);pools.push([i+5,52,62,'#e8b860',.4])}
light(x,W,H,pools,.6);return c}

function bancales(s){const rnd=rngE(s*313+7707),[c,x]=cv2(W,H),pools=[];
ruido(x,['#3a2c1a','#3f301c','#44341e','#4a3820','#4e3c22'],rnd);
const xs=[0],ys=[0];for(let i=1;i<4;i++)xs.push(i*W/4+(rnd()-.5)*50);xs.push(W);for(let j=1;j<3;j++)ys.push(j*H/3+(rnd()-.5)*30);ys.push(H);
const cam=8,esq=rnd()*4|0,EX=esq%2?W:0,EY=esq<2?0:H;
for(let i=0;i<4;i++)for(let j=0;j<3;j++){const X0=xs[i]+cam/2,Y0=ys[j]+cam/2,w=xs[i+1]-xs[i]-cam,h=ys[j+1]-ys[j]-cam,t=rnd();
x.save();x.beginPath();x.rect(X0,Y0,w,h);x.clip();
if(t<.3){const vert=rnd()<.5,paso=6+rnd()*2;x.fillStyle='#2e2214';
for(let k=2;k<(vert?w:h);k+=paso){vert?x.fillRect(X0+k,Y0,1.4,h):x.fillRect(X0,Y0+k,w,1.4)}
x.fillStyle='#5a4630';for(let k=2;k<(vert?w:h);k+=paso){vert?x.fillRect(X0+k-1,Y0,.6,h):x.fillRect(X0,Y0+k-1,w,.6)}
for(let k=0;k<w*h/180;k++){const a=X0+rnd()*w,b=Y0+rnd()*h;x.fillStyle=rnd()<.5?'#4a5228':'#5a5230';x.fillRect(a,b-2,1,2.4);x.fillRect(a-1,b-1.4,3,.8)}}
else if(t<.55){const vert=rnd()<.5,paso=11;
for(let k=5;k<(vert?w:h);k+=paso)for(let q=4;q<(vert?h:w);q+=8+rnd()*3){const a=vert?X0+k:X0+q,b=vert?Y0+q:Y0+k,r=2+rnd()*1.4,seca=rnd()<.45;
x.fillStyle='#2a2014';x.beginPath();x.arc(a+.8,b+.8,r,0,TAU);x.fill();x.fillStyle=seca?'#5a4a2a':'#3e4a26';x.beginPath();x.arc(a,b,r,0,TAU);x.fill();x.fillStyle=seca?'#6a5a34':'#4e5a2e';x.beginPath();x.arc(a-.6,b-.6,r*.5,0,TAU);x.fill()}}
else if(t<.78){const paso=7;for(let b=Y0+3;b<Y0+h;b+=paso)for(let a=X0+2+(b%2)*3;a<X0+w;a+=5){x.fillStyle=rnd()<.6?'#6a5a34':'#5a4a2c';x.fillRect(a,b,.8,1.8)}
alfa(x,.25,()=>{x.fillStyle='#6a5834';x.fillRect(X0,Y0,w,h)})}
else{alfa(x,.3,()=>{x.fillStyle='#5a4428';x.fillRect(X0,Y0,w,h)});x.strokeStyle='#2a1e12';x.lineWidth=.6;
for(let k=0;k<w*h/900;k++){let a=X0+rnd()*w,b=Y0+rnd()*h;x.beginPath();x.moveTo(a,b);for(let q=0;q<4;q++){a+=(rnd()-.5)*18;b+=(rnd()-.5)*18;x.lineTo(a,b)}x.stroke()}}
x.restore();
x.strokeStyle='#2a1e12';x.lineWidth=1;x.strokeRect(X0+.5,Y0+.5,w-1,h-1);x.strokeStyle='#64502e';x.lineWidth=.5;x.beginPath();x.moveTo(X0,Y0+h);x.lineTo(X0,Y0);x.lineTo(X0+w,Y0);x.stroke()}
alfa(x,.55,()=>{x.fillStyle='#5e4a2e';for(const X of xs.slice(1,-1))x.fillRect(X-cam/2,0,cam,H);for(const Y of ys.slice(1,-1))x.fillRect(0,Y-cam/2,W,cam)});
x.fillStyle='#3a2c1a';for(const X of xs.slice(1,-1)){x.fillRect(X-2.4,0,.6,H);x.fillRect(X+1.8,0,.6,H)}
const canalY=ys[1+(rnd()*2|0)];{const Y=canalY;x.fillStyle='#1a140c';x.fillRect(0,Y-3,W,6);x.fillStyle='#1c2a28';x.fillRect(0,Y-2,W,4);x.fillStyle='#3a5a50';for(let X=rnd()*20;X<W;X+=14+rnd()*20)x.fillRect(X,Y-1,4+rnd()*6,.6);
for(const X of xs.slice(1,-1)){x.fillStyle='#07080a';x.fillRect(X-6,Y-4,12,8);x.fillStyle='#5a5a54';x.fillRect(X-5.5,Y-3.5,11,7);x.fillStyle='#7a7a70';x.fillRect(X-5.5,Y-3.5,11,.6);x.fillStyle='#3a3a36';for(let k=-4;k<5;k+=2)x.fillRect(X+k,Y-3,.6,6)}}
{const px=esq%2?58:W-58,py=esq<2?H-58:58,a0=Math.atan2(H/2-py,W/2-px)+(rnd()<.5?.6:-.6);
alfa(x,.55,()=>{for(const R of[44,88,132]){x.strokeStyle='#2a2014';x.lineWidth=1.2;for(const d of[-2.4,2.4]){x.beginPath();x.arc(px,py,R+d,0,TAU);x.stroke()}x.strokeStyle='#5e4a2e';x.lineWidth=.5;x.beginPath();x.arc(px,py,R,0,TAU);x.stroke()}});
x.fillStyle='#07080a';x.beginPath();x.arc(px,py,6,0,TAU);x.fill();x.fillStyle='#6a6a60';x.beginPath();x.arc(px,py,5,0,TAU);x.fill();x.fillStyle='#9a9a88';x.beginPath();x.arc(px-1,py-1,2,0,TAU);x.fill();
const tramo=(ax,ay,bx,by)=>{for(const[lw,col]of[[4.4,'#07080a'],[2.8,'#76766a'],[.6,'#b8b8a0']]){x.strokeStyle=col;x.lineWidth=lw;x.beginPath();x.moveTo(ax,ay);x.lineTo(bx,by);x.stroke()}
const n=Math.hypot(bx-ax,by-ay)/6|0;x.strokeStyle='#4a4a40';x.lineWidth=.5;for(let k=1;k<n;k++){const t=k/n,mx=ax+(bx-ax)*t,my=ay+(by-ay)*t,nx=-(by-ay)/Math.hypot(bx-ax,by-ay)*3;const ny=(bx-ax)/Math.hypot(bx-ax,by-ay)*3;x.beginPath();x.moveTo(mx-nx,my-ny);x.lineTo(mx+nx,my+ny);x.stroke()}};
const torre=(X,Y)=>{x.fillStyle='#07080a';x.fillRect(X-4.5,Y-5.5,9,11);x.fillStyle='#2a2420';x.fillRect(X-4,Y-5,3,10);x.fillRect(X+1,Y-5,3,10);x.fillStyle='#4a4038';x.fillRect(X-4,Y-5,3,.6);x.fillRect(X+1,Y-5,3,.6);x.fillStyle='#8a8a78';x.fillRect(X-1,Y-1,2,2)};
let ax=px,ay=py;for(let k=0;k<3;k++){const bx=px+Math.cos(a0)*44*(k+1),by=py+Math.sin(a0)*44*(k+1);tramo(ax,ay,bx,by);torre(bx,by);ax=bx;ay=by}
const a1=a0+(rnd()<.5?.9:-.9),bx=ax+Math.cos(a1)*34,by=ay+Math.sin(a1)*34;tramo(ax,ay,bx,by);alfa(x,.4,()=>{x.fillStyle='#1c2a28';x.beginPath();x.ellipse(bx,by,10,6,a1,0,TAU);x.fill()})}
for(let k=0;k<4;k++){const d=26+k*30+rnd()*20,a=(esq%2?Math.PI:0)+(esq%2?-1:1)*(esq<2?1:-1)*(rnd()*1.5);const X=EX+(esq%2?-1:1)*Math.abs(Math.cos(a))*d,Y=EY+(esq<2?1:-1)*Math.abs(Math.sin(a))*d;membranaE(x,X,Y,13+rnd()*12,rnd)}
for(let v=0;v<6;v++){let X=EX+(esq%2?-1:1)*(20+rnd()*60),Y=EY+(esq<2?1:-1)*(20+rnd()*40);const pts=[[X,Y]];let a=Math.atan2(H/2-Y,W/2-X)+(rnd()-.5)*1.4;
for(let k=0;k<10;k++){a+=(rnd()-.5)*.8;X+=Math.cos(a)*12;Y+=Math.sin(a)*12;if(dCentro(X,Y)<130)break;pts.push([X,Y])}vena(x,pts,1,'#1a0e1a','#4a2a52','#8a5a8a')}
for(let k=0;k<3;k++)capulloE(x,EX+(esq%2?-1:1)*(40+rnd()*70),EY+(esq<2?1:-1)*(36+rnd()*50),rnd,pools);
{const X=xs[1+(rnd()*3|0)];for(let Y=12;Y<H;Y+=22){if(Math.abs(Y-H/2)<60&&Math.abs(X-W/2)<120)continue;x.fillStyle='#07080a';x.fillRect(X+5,Y-1,3,4);x.fillStyle='#6a5030';x.fillRect(X+5.4,Y-.6,2.2,3.2)}}
{const px=esq%2?58:W-58,py=esq<2?H-58:58,[X,Y]=sitiosE(rnd,12).find(([a,b])=>Math.hypot(a-px,b-py)>190&&Math.hypot(a-EX,b-EY)>150&&Math.abs(b-canalY)>18&&xs.every(q=>Math.abs(a-q)>16))||[W/2,60],Rt=11;alfa(x,.45,()=>{x.fillStyle='#1c2a28';x.beginPath();x.ellipse(X+14,Y+10,13,6,.3,0,TAU);x.fill()});alfa(x,.5,()=>{x.fillStyle='#1a140c';x.beginPath();x.ellipse(X+3,Y+4,Rt,Rt*.9,0,0,TAU);x.fill()});
x.fillStyle='#07080a';x.beginPath();x.arc(X,Y,Rt+.8,0,TAU);x.fill();x.fillStyle='#4e5a60';x.beginPath();x.arc(X,Y,Rt,0,TAU);x.fill();x.strokeStyle='#38424a';x.lineWidth=.6;for(let k=0;k<8;k++){const a=k*TAU/8;x.beginPath();x.moveTo(X,Y);x.lineTo(X+Math.cos(a)*Rt,Y+Math.sin(a)*Rt);x.stroke()}
x.strokeStyle='#7a8a90';x.beginPath();x.arc(X,Y,Rt-.6,3.4,4.8);x.stroke();x.fillStyle='#2a3036';x.beginPath();x.arc(X,Y,2.2,0,TAU);x.fill();x.fillStyle='#07080a';x.fillRect(X+Rt-1,Y-2,5,4);x.fillStyle='#6a6a60';for(let k=0;k<3;k++)x.fillRect(X+Rt+k*1.5,Y-1.6,.6,3.2)}
grietas(x,pools);
for(let i=0;i<4;i++)pools.push([40+rnd()*(W-80),40+rnd()*(H-80),70,'#d8a040',.22]);
light(x,W,H,pools,.5);return c}
function quemada(s){const rnd=rngE(s*313+9101),[c,x]=cv2(W,H),pools=[];
const sg=rnd()<.5?1:-1,o=rnd()*40-20;
const fr=(X,Y)=>(sg>0?X:W-X)*.62+Y-(W*.31+H*.5+o)+Math.sin(X*.04+Y*.03)*14+Math.sin(X*.11-Y*.07)*5;
const CEN=['#1e1a19','#221d1c','#26201f','#2a2422','#2e2725'],TRI=['#40351e','#443820','#483c22','#4c4024','#504426'],s0=rnd()*10;
const FR=new Float32Array(W*H);for(let Y=0;Y<H;Y++)for(let X=0;X<W;X++)FR[Y*W+X]=fr(X+.5,Y+.5);
pixD(x,0,0,W,H,(X,Y)=>(nRuido(X,Y,s0,1)+2)/4*4,(v,I,J,X,Y)=>{const f=FR[Y*W+X];let k=v|0;if(dith(I,J,v-k))k++;k=k<0?0:k>4?4:k;
if(f<-10)return CEN[k];if(f>10)return TRI[k];return dith(I>>1,J>>1,(f+10)/20)?(k>2?'#3a2a1a':'#33251a'):(k>2?'#2e2420':'#2a201c')});
const lado=(X,Y)=>fr(X,Y)<0;
const calvas=[];for(let k=0;k<3;k++){for(let g=0;g<30;g++){const X=40+rnd()*(W-80),Y=40+rnd()*(H-80);if(fr(X,Y)>40&&dCentro(X,Y)>130){calvas.push([X,Y,16+rnd()*12]);break}}}
for(const[X,Y,r]of calvas)alfa(x,.45,()=>{x.fillStyle='#2e2618';x.beginPath();x.ellipse(X,Y,r,r*.8,0,0,TAU);x.fill()});
const camF=95+rnd()*40;for(let Y=0;Y<H;Y++)for(let X=0;X<W;X++){const f=FR[Y*W+X];if(Math.abs(f-camF)<.8||Math.abs(f-camF-9)<.8){x.fillStyle='#2a2214';x.fillRect(X,Y,1,1)}else if(Math.abs(f-camF-4.5)<2.5){x.fillStyle='#4a3e26';x.fillRect(X,Y,1,1)}}
for(let Y=WTE;Y<H;Y+=5)for(let X=(Y%10)?2:5;X<W;X+=4.2){const f0=fr(X,Y);if(f0<14||(f0>camF-3&&f0<camF+12))continue;const cv=calvas.find(([a,b,r])=>Math.hypot(X-a,Y-b)<r);
if(cv){const an=Math.atan2(Y-cv[1],X-cv[0])+1.4;x.fillStyle='#6a5830';x.fillRect(X,Y,Math.cos(an)*3+.6,Math.sin(an)*3+.6);continue}
const h=2.4+rnd()*1.6,ld=Math.sin(Y*.05+X*.01)*.8;x.fillStyle=rnd()<.5?'#5e5030':'#56482a';x.fillRect(X,Y-h,.7,h);x.fillStyle='#6e5e36';x.fillRect(X+ld-.4,Y-h-1,1.3,1.4)}
for(const[X,Y,r]of calvas){alfa(x,.3,()=>{x.strokeStyle='#3a2a18';x.lineWidth=.6;for(let k=0;k<3;k++){x.beginPath();x.arc(X,Y,r*(.4+k*.25),k,k+4);x.stroke()}})}
for(let Y=WTE+2;Y<H;Y+=7)for(let X=3+(Y%14?0:3);X<W;X+=6){if(!lado(X,Y)||fr(X,Y)>-12)continue;x.fillStyle=rnd()<.7?'#120e0e':'#3a3230';x.fillRect(X,Y,.9,1.4)}
for(let k=0;k<40;k++){const X=rnd()*W,Y=rnd()*H;if(!lado(X,Y))continue;alfa(x,.35,()=>{x.fillStyle='#5a5450';x.fillRect(X,Y,4+rnd()*16,.5)})}
for(let k=0;k<3;k++){const X0=(sg>0?0:W)+sg*(10+k*60+rnd()*30),Y0=WTE+rnd()*H*.2,an=(sg>0?.9:Math.PI-.9)+(rnd()-.5)*.2,L=420,ca=Math.cos(an),sa=Math.sin(an);
for(let t=0;t<L;t+=3){const X=X0+ca*t,Y=Y0+sa*t;if(X<0||X>W||Y<0||Y>H)break;if(fr(X,Y)>-14)continue;
alfa(x,.5,()=>{x.fillStyle='#0e0a0a';x.beginPath();x.arc(X,Y,6,0,TAU);x.fill()});
if(rnd()<.35)for(const d of[-6.4,6.4]){x.fillStyle=rnd()<.7?'#4a2414':'#8a3a18';x.fillRect(X-sa*d,Y+ca*d,.8,.8)}}}
for(let g=0,n=0;g<80&&n<7;g++){const X=40+rnd()*(W-80),Y=40+rnd()*(H-80);if(!lado(X,Y)||fr(X,Y)>-20||dCentro(X,Y)<120)continue;n++;
if(rnd()<.5){x.fillStyle='#07080a';x.beginPath();x.ellipse(X,Y,6.6,9.6,rnd(),0,TAU);x.fill();x.fillStyle='#2a2224';x.beginPath();x.ellipse(X,Y,5.6,8.6,0,0,TAU);x.fill();x.fillStyle='#3a2a3a';x.beginPath();x.ellipse(X-1,Y-2,2.6,4,0,0,TAU);x.fill();x.strokeStyle='#120e10';x.lineWidth=.6;x.beginPath();x.moveTo(X-3,Y-4);x.lineTo(X+2,Y+5);x.stroke()}
else{x.strokeStyle='#120e0e';x.lineWidth=1.1;for(let k=0;k<6;k++){const a=k*1.05+.3;x.beginPath();x.moveTo(X,Y);x.quadraticCurveTo(X+Math.cos(a)*6,Y+Math.sin(a)*4-2,X+Math.cos(a)*9,Y+Math.sin(a)*6);x.stroke()}
x.fillStyle='#07080a';x.beginPath();x.ellipse(X,Y,5.2,3.6,0,0,TAU);x.fill();x.fillStyle='#2c2228';x.beginPath();x.ellipse(X,Y,4.6,3,0,0,TAU);x.fill();x.fillStyle='#4a3448';x.fillRect(X-2,Y-1.2,1.4,.8)}}
for(let k=0;k<700;k++){const X=rnd()*W,Y=rnd()*H,f=fr(X,Y);if(Math.abs(f)>12)continue;if(dCentro(X,Y)<120){if(rnd()<.6)continue}
if(rnd()<.75){x.fillStyle=rnd()<.5?'#ff7a2a':'#c84a1a';x.fillRect(X,Y,.8,.8);if(rnd()<.12)pools.push([X,Y,18,'#ff7a2a',.35])}
else if(dCentro(X,Y)>120){const h=3+rnd()*4;x.fillStyle='#07080a';x.beginPath();x.moveTo(X-2.4,Y+.6);x.lineTo(X,Y-h-.6);x.lineTo(X+2.4,Y+.6);x.fill();x.fillStyle='#ff8a3a';x.beginPath();x.moveTo(X-2,Y);x.lineTo(X,Y-h);x.lineTo(X+2,Y);x.fill();x.fillStyle='#ffd08a';x.beginPath();x.moveTo(X-.8,Y);x.lineTo(X,Y-h*.5);x.lineTo(X+.8,Y);x.fill();pools.push([X,Y,24,'#ff8a3a',.45])}}
for(let k=0;k<9;k++){let X=rnd()*W,Y=rnd()*H;for(let g=0;g<20&&Math.abs(fr(X,Y))>20;g++){X=rnd()*W;Y=rnd()*H}if(dCentro(X,Y)<110)continue;
for(let q=0;q<5;q++)alfa(x,.16,()=>{x.fillStyle='#8a8480';x.beginPath();x.ellipse(X+q*9*sg,Y-q*6,6+q*2,4+q*1.4,0,0,TAU);x.fill()})}
for(let g=0,n=0;g<200&&n<6;g++){const X=30+rnd()*(W-60),Y=30+rnd()*(H-60);if(!lado(X,Y)||dCentro(X,Y)<140)continue;n++;
x.fillStyle='#07080a';x.fillRect(X-1.6,Y-12,3.2,13);for(let k=0;k<6;k++){x.fillStyle=k%2?'#d8d0c8':'#b02a22';x.fillRect(X-1.1,Y-11.5+k*2,2.2,2)}x.fillStyle='#ff3a2a';x.fillRect(X-1,Y-14,2,2);pools.push([X,Y-13,16,'#ff3a2a',.35])}
{const X=sg>0?40:W-130,Y=H-74;x.fillStyle='#07080a';x.fillRect(X-1,Y-1,92,34);x.fillStyle='#2a2422';x.fillRect(X,Y,90,32);x.fillStyle='#3a302a';x.fillRect(X+2,Y+2,52,20);x.fillStyle='#4a3020';alfa(x,.7,()=>x.fillRect(X+56,Y+2,30,28));
x.fillStyle='#1a1414';for(let k=0;k<8;k++)x.fillRect(X+4+k*6,Y+4,2,16);x.fillStyle='#07080a';x.fillRect(X+(sg>0?90:-14),Y-6,14,44);x.fillStyle='#3a2e26';for(let k=0;k<6;k++)x.fillRect(X+(sg>0?91:-13),Y-4+k*7,12,3);
for(const k of[10,70]){x.fillStyle='#07080a';x.fillRect(X+k-2,Y+30,14,6);x.fillStyle='#1a1616';x.fillRect(X+k-1,Y+31,12,4)}x.fillStyle='#6a3a1a';alfa(x,.5,()=>x.fillRect(X+20,Y+8,30,3));x.fillStyle='#ff7a2a';x.fillRect(X+30,Y+12,1.4,1.4);pools.push([X+30,Y+12,26,'#ff7a2a',.4])}
grietas(x,pools);
pools.push([sg>0?W-60:60,50,90,'#d8a040',.2]);
light(x,W,H,pools,.55);return c}

function orbitaColonia(s){const rnd=rngE(s*131+8*17+501),[c,x]=baseEsp(8,rnd,[[W*.7,H*.26,W*.2],[W*.2,H*.4,W*.17]]),pools=[];
const R=900,CX=W*.5+(rnd()-.5)*220,CY=H+R-92,noche=rnd()<.5?1:-1,PC=['#2a2016','#33271a','#3c2e1e','#46361f'],s0=rnd()*10;
pixR(x,0,H-100,W,100,(X,Y,i,j)=>{const dx=X-CX,dy=Y-CY,d=Math.hypot(dx,dy);if(d>R+1.2)return null;if(d>R)return'#9a6c32';
const t=(R-d);let l=.5+(dx*noche)/W*-1.1-Math.max(0,8-t)*.02+(((X/16|0)+(Y/5|0)*3)%4-1.5)*.05,mem=Math.sin(X*.05+s0)*Math.sin(Y*.13+X*.02)+Math.sin(X*.017-s0)*.6;
const v=Math.max(0,Math.min(3.99,l*4));let k=v|0;if(dith(i,j,v-k)&&k<3)k++;if(t<2.5)return k>1?'#6a4e30':'#4a3826';
if(mem>1.05)return dith(i>>1,j>>1,.6)?'#2e2032':'#261a2a';if(mem>.9&&dith(i,j,.5))return'#2a1e2a';return PC[k]});
for(let k=0;k<14;k++){const X=noche>0?W*.55+rnd()*W*.45:rnd()*W*.45,a=Math.asin((X-CX)/R),Y=CY-Math.cos(a)*R+6+rnd()*60;if(Y>H-4)continue;
if(rnd()<.6){x.fillStyle=rnd()<.7?'#ffcf5a':'#ff9a3c';x.fillRect(X,Y,.8,.8);if(rnd()<.5){x.fillRect(X+2,Y+.5,.5,.5);x.fillRect(X-1.5,Y+1,.5,.5);x.fillRect(X+.5,Y-1.5,.5,.5)}}
else{x.fillStyle='#ff3a2a';x.fillRect(X,Y,.8,.8)}}
for(let k=0;k<5;k++){const X=rnd()*W,a=Math.asin(Math.max(-1,Math.min(1,(X-CX)/R))),Y=CY-Math.cos(a)*R+12+rnd()*40;for(let q=0;q<6;q++)alfa(x,.18,()=>{x.fillStyle='#1a1612';x.beginPath();x.ellipse(X+q*5,Y-q*2,4+q*1.5,2+q*.5,-.3,0,TAU);x.fill()})}
x.strokeStyle='#c8903a';alfa(x,.1,()=>{x.lineWidth=4;x.beginPath();x.arc(CX,CY,R+3,Math.PI*1.3,Math.PI*1.7);x.stroke()});
for(let k=0;k<2;k++){const X=k?W*.12+rnd()*60:W*.8+rnd()*60,Y=40+rnd()*60,an=rnd()*3;x.save();x.translate(X,Y);x.rotate(an);
x.fillStyle='#07080a';x.fillRect(-15,-4.5,30,9);x.fillStyle='#2a3440';x.fillRect(-14,-4,12,8);x.fillRect(4,-4,10,8);x.fillStyle='#3e4e5e';for(let q=-13;q<14;q+=3)if(q<-2||q>3)x.fillRect(q,-4,.6,8);
x.fillStyle='#4a4a54';x.fillRect(-2,-1,6,2);x.fillStyle='#ff3a2a';x.fillRect(1,-.5,1,1);x.restore();pools.push([X,Y,12,'#ff3a2a',.3])}
light(x,W,H,pools,.45);return c}
function caravana(s){const rnd=rngE(s*131+8*17+733),[c,x]=baseEsp(8,rnd,[[W*.3,H*.7,W*.22],[W*.78,H*.3,W*.18]]),pools=[];
const sg=rnd()<.5?1:-1,AX=sg>0?W*.2:W*.8,AY=58+rnd()*14;
const casco=(X0,X1,Y,mirar)=>{siluetaE(x,[[X0,Y-12],[X1,Y-10],[X1+mirar*4,Y],[X1,Y+10],[X0,Y+12],[X0-mirar*6,Y]],'#14161c','#2e343e');
for(let X=Math.min(X0,X1)+8;X<Math.max(X0,X1)-6;X+=14){x.fillStyle='#1a1e26';x.fillRect(X,Y-15,8,30);x.strokeStyle='#2e343e';x.lineWidth=.5;x.strokeRect(X,Y-15,8,30);if(rnd()<.5){x.fillStyle=rnd()<.7?'#ffcf5a':'#ff9a3c';x.fillRect(X+3.5,Y-12+rnd()*24,.8,.8)}}};
casco(AX-sg*110,AX-sg*20,AY,-sg);x.save();x.translate(AX+sg*30,AY+10);x.rotate(sg*.22);casco(-sg*0,sg*80,0,sg);x.restore();
for(let k=0;k<20;k++){x.fillStyle=rnd()<.5?'#3a3a44':'#5a4a3a';x.fillRect(AX-10+rnd()*30*sg,AY-8+rnd()*26,.8+rnd()*1.4,.6)}
pools.push([AX,AY+4,40,'#ff9a3c',.3]);
for(let k=0;k<4;k++)alfa(x,.2,()=>{x.fillStyle='#8a8a90';x.beginPath();x.ellipse(AX+sg*(5+k*8),AY+4+k*5,3+k*2,2+k,0,0,TAU);x.fill()});
const a0=Math.atan2((AY-H/2)/150,(AX-W/2)/270);let n=0;
for(let g=0;g<200&&n<24;g++){const t=rnd(),ang=a0+sg*t*2.4,rr=1+(rnd()-.5)*.28,X=W/2+Math.cos(ang)*270*rr,Y=H/2+Math.sin(ang)*150*rr;if(dCentro(X,Y)<120||X<8||X>W-8||Y<8||Y>H-8||Math.hypot(X-AX,Y-AY)<40)continue;n++;
const an=rnd()*3;if(rnd()<.55){x.save();x.translate(X,Y);x.rotate(an);x.fillStyle='#07080a';x.fillRect(-4.5,-2.5,9,5);x.fillStyle=['#3a3e46','#4a3e30','#34403e'][rnd()*3|0];x.fillRect(-4,-2,8,4);x.fillStyle='#5a606a';x.fillRect(-4,-2,8,.5);x.restore()}
else{x.fillStyle='#07080a';x.beginPath();x.arc(X,Y,3.2,0,TAU);x.fill();x.fillStyle='#4a505a';x.beginPath();x.arc(X,Y,2.6,0,TAU);x.fill();x.fillStyle='#ffcf5a';x.fillRect(X-.5,Y-.5,1,1);pools.push([X,Y,10,'#ffcf5a',.35])}
if(rnd()<.3){x.fillStyle='#2e1c34';x.beginPath();x.ellipse(X+1,Y,5+rnd()*3,3.6+rnd()*2,an,0,TAU);x.fill();x.strokeStyle='#4a2e58';x.lineWidth=.5;for(let q=0;q<3;q++){x.beginPath();x.moveTo(X,Y);x.quadraticCurveTo(X+(rnd()-.5)*10,Y+(rnd()-.5)*10,X+(rnd()-.5)*22,Y+(rnd()-.5)*16);x.stroke()}x.fillStyle=QVE;x.fillRect(X+1,Y-.4,.8,.8)}}
{const X=sg>0?W*.84:W*.16,Y=H*.2;x.fillStyle='#07080a';x.fillRect(X-3,Y-3,6,6);x.fillStyle='#3a3e46';x.fillRect(X-2.4,Y-2.4,4.8,4.8);x.fillStyle='#ff3a2a';x.fillRect(X-.6,Y-.6,1.2,1.2);
alfa(x,.12,()=>{x.strokeStyle='#ff3a2a';x.lineWidth=.6;x.beginPath();x.arc(X,Y,14,0,TAU);x.stroke();x.beginPath();x.arc(X,Y,24,0,TAU);x.stroke()});pools.push([X,Y,20,'#ff3a2a',.5])}
light(x,W,H,pools,.45);return c}

function bocaGaleria(s){const rnd=rngE(s*131+9*17+211),[c,x]=baseEsp(9,rnd,[[W*.5,H*.25,W*.2],[W*.4,H*.75,W*.2]]),pools=[];
const sg=rnd()<.5?1:-1,R=260,CX=sg>0?-R+120:W+R-120,CY=H*.5+(rnd()-.5)*60,RP=['#100c14','#16121a','#1c1722','#221c2a','#28222f'],s0=rnd()*10;
const X0=sg>0?0:W-125;
pixR(x,X0,0,125,H,(X,Y,i,j)=>{const dx=X-CX,dy=Y-CY,d=Math.hypot(dx,dy)+Math.sin(Y*.07+s0)*5+Math.sin(Y*.23)*2;if(d>R)return null;if(d>R-1.4)return'#3a3448';
const l=.5+(-dx-dy)/(R*2)*.9+Math.sin(X*.09+Y*.05+s0)*.12+Math.sin(X*.3-Y*.21)*.06;const v=Math.max(0,Math.min(4.99,l*5));let k=v|0;if(dith(i,j,v-k)&&k<4)k++;return RP[k]});
for(let k=0;k<9;k++){const Y=20+rnd()*(H-40),dx=Math.sqrt(Math.max(0,R*R-(Y-CY)**2)),Xb=CX+sg*dx,X=Xb-sg*(12+rnd()*80);if(sg>0?X<4:X>W-4)continue;const r=3+rnd()*9;
x.fillStyle='#0c0910';x.beginPath();x.ellipse(X,Y,r,r*.8,0,0,TAU);x.fill();x.strokeStyle='#2e2838';x.lineWidth=.6;x.beginPath();x.ellipse(X,Y,r,r*.8,0,.2,2.2);x.stroke()}
const BY=CY+(rnd()-.5)*80,bdx=Math.sqrt(Math.max(0,R*R-(BY-CY)**2)),BX=CX+sg*bdx-sg*26;
x.fillStyle='#07060a';x.beginPath();x.ellipse(BX,BY,22,30,0,0,TAU);x.fill();x.fillStyle='#0a1a10';x.beginPath();x.ellipse(BX-sg*2,BY,16,23,0,0,TAU);x.fill();
x.fillStyle='#123a1e';x.beginPath();x.ellipse(BX-sg*4,BY,9,14,0,0,TAU);x.fill();x.fillStyle='#2a6a3a';x.beginPath();x.ellipse(BX-sg*5,BY,4,7,0,0,TAU);x.fill();
x.strokeStyle='#3a2448';x.lineWidth=2;x.beginPath();x.ellipse(BX,BY,23,31,0,0,TAU);x.stroke();x.strokeStyle='#6a4a7a';x.lineWidth=.6;x.beginPath();x.ellipse(BX,BY,23,31,0,3.6,5.6);x.stroke();
pools.push([BX,BY,34,'#7dff9a',.45],[BX+sg*30,BY,44,'#7dff9a',.15]);
for(let k=0;k<7;k++){let X=BX+sg*10,Y=BY+(rnd()-.5)*40;const pts=[[X,Y]];let a=(sg>0?0:Math.PI)+(rnd()-.5)*2.4;for(let q=0;q<6;q++){a+=(rnd()-.5)*.7;X+=Math.cos(a)*9;Y+=Math.sin(a)*9;if(dCentro(X,Y)<140)break;pts.push([X,Y])}vena(x,pts,1.2,'#0c0810','#4a2e5a','#8a6a9a')}
for(let k=0;k<40;k++){const t=k/40,X=BX+sg*(24+t*130)+(rnd()-.5)*12,Y=BY-t*90+Math.sin(t*7)*14*t+(rnd()-.5)*10;if(dCentro(X,Y)<110)continue;x.fillStyle='#07060a';x.fillRect(X-.4,Y-.4,1.8,1.4);x.fillStyle=rnd()<.6?'#8a6ab8':'#b89ae0';x.fillRect(X,Y,1.2,.8);if(k%4===0){x.fillStyle=QOJ;x.fillRect(X+.6,Y,.4,.4)}}
for(let g=0,n=0;g<60&&n<6;g++){const X=rnd()*W,Y=rnd()*H;if(dCentro(X,Y)<130||(sg>0?X<140:X>W-140))continue;n++;roca(x,X,Y,3+rnd()*7,rnd)}
light(x,W,H,pools,.45);return c}
function redes(s){const rnd=rngE(s*131+9*17+977),[c,x]=baseEsp(9,rnd,[[W*.3,H*.3,W*.2],[W*.72,H*.7,W*.2]]),pools=[];
const R=[];for(let g=0;g<300&&R.length<10;g++){const X=20+rnd()*(W-40),Y=16+rnd()*(H-32),r=5+rnd()*15;if(dCentro(X,Y)<150+r)continue;if(R.some(([a,b,q])=>Math.hypot(a-X,b-Y)<q+r+40))continue;R.push([X,Y,r])}
const hilos=[];for(let i=0;i<R.length;i++){const v=R.map((q,j)=>[j,Math.hypot(q[0]-R[i][0],q[1]-R[i][1])]).filter(([j])=>j!==i).sort((a,b)=>a[1]-b[1]).slice(0,2);
for(const[j,d]of v){if(j<i&&hilos.some(h=>h[0]===j&&h[1]===i))continue;if(d>260)continue;const[a,b]=R[i],[e,f]=R[j];if(segd(W/2,H/2,a,b,e,f)<120)continue;hilos.push([i,j])}}
for(const[i,j]of hilos){const[a,b,r1]=R[i],[e,f,r2]=R[j],mx=(a+e)/2,my=(b+f)/2+12;
for(let k=0;k<3;k++)alfa(x,k?.18:.35,()=>{x.strokeStyle='#a8a4b8';x.lineWidth=.5;x.beginPath();x.moveTo(a,b+(k-1)*r1*.5);x.quadraticCurveTo(mx,my+(k-1)*6,e,f+(k-1)*r2*.5);x.stroke()});
if(rnd()<.6){const t=.3+rnd()*.4,X=(1-t)*(1-t)*a+2*(1-t)*t*mx+t*t*e,Y=(1-t)*(1-t)*b+2*(1-t)*t*my+t*t*f;for(let k=0;k<3;k++){x.fillStyle='#07080a';x.beginPath();x.ellipse(X+k*3-3,Y+1,1.9,2.4,0,0,TAU);x.fill();x.fillStyle='#8a7aa0';x.beginPath();x.ellipse(X+k*3-3,Y+1,1.4,1.9,0,0,TAU);x.fill()}pools.push([X,Y,10,'#c0a0ff',.3])}}
for(const[X,Y,r]of R.slice(0,2)){const a0=Math.atan2(H/2-Y,W/2-X)+Math.PI;alfa(x,.25,()=>{x.strokeStyle='#a8a4b8';x.lineWidth=.4;for(let k=0;k<7;k++){const a=a0-1.2+k*.4;x.beginPath();x.moveTo(X,Y);x.lineTo(X+Math.cos(a)*(r+30),Y+Math.sin(a)*(r+30));x.stroke()}
for(let q=1;q<4;q++){x.beginPath();for(let k=0;k<7;k++){const a=a0-1.2+k*.4,d=r+q*8;x[k?'lineTo':'moveTo'](X+Math.cos(a)*d,Y+Math.sin(a)*d)}x.stroke()}})}
for(const[X,Y,r]of R)roca(x,X,Y,r,rnd);
for(let k=0;k<6;k++){const X0=rnd()*W,Y0=rnd()*H;for(let q=0;q<50;q++){const X=X0+(rnd()-.5)*90,Y=Y0+(rnd()-.5)*50;x.fillStyle=rnd()<.7?'#2a3a2a':'#4a7a4a';x.fillRect(X,Y,.6,.6)}}
light(x,W,H,pools,.45);return c}

function rasColmena(s){const rnd=rngE(s*131+10*17+313),[c,x]=baseEsp(10,rnd,[[W*.25,H*.3,W*.2],[W*.75,H*.35,W*.2]]),pools=[];
const R=1100,CX=W*.5+(rnd()-.5)*200,CY=H+R-96,RP=['#140c18','#1a1020','#201428','#261830'],s0=rnd()*10;
const sup=X=>CY-Math.sqrt(Math.max(0,R*R-(X-CX)**2));
pixR(x,0,H-110,W,110,(X,Y,i,j)=>{const dx=X-CX,dy=Y-CY,d=Math.hypot(dx,dy)+Math.sin(X*.08+s0)*3;if(d>R)return null;if(d>R-1.4)return'#4a2a52';
const l=.75-(R-d)/110*.6+Math.sin(X*.05+s0)*.1;const v=Math.max(0,Math.min(3.99,l*4));let k=v|0;if(dith(i,j,v-k)&&k<3)k++;return RP[k]});
for(let X=-10,col=0;X<W+10;X+=13,col++){for(let q=0;q<6;q++){const Y=sup(X)+8+q*12+(col%2)*6;if(Y>H+6)break;hexPath(x,X,Y,6.4,.75);x.strokeStyle='#3a2244';x.lineWidth=.7;x.stroke();if(rnd()<.025){hexPath(x,X,Y,4,.75);x.fillStyle='#1e3a22';x.fill();x.fillStyle=QVE;x.fillRect(X-.6,Y-.5,1.2,1);pools.push([X,Y,10,'#7dff9a',.3])}}}
for(let k=0;k<4;k++){const X=rnd()*W,Y=sup(X);x.fillStyle='#07060a';x.beginPath();x.moveTo(X-16,Y+4);x.quadraticCurveTo(X-4,Y-14,X+2,Y-22);x.quadraticCurveTo(X+6,Y-8,X+16,Y+4);x.fill();
x.fillStyle='#1e1228';x.beginPath();x.moveTo(X-14,Y+4);x.quadraticCurveTo(X-3,Y-12,X+2,Y-20);x.quadraticCurveTo(X+5,Y-7,X+14,Y+4);x.fill();x.strokeStyle='#3e2a5a';x.lineWidth=.6;x.beginPath();x.moveTo(X-8,Y+2);x.quadraticCurveTo(X-1,Y-8,X+2,Y-18);x.stroke()}
for(let k=0;k<3;k++){const X=W*(.15+k*.35)+(rnd()-.5)*60,Y=sup(X)+18;x.fillStyle='#07060a';x.beginPath();x.ellipse(X,Y,15,7,0,0,TAU);x.fill();x.fillStyle='#123a1e';x.beginPath();x.ellipse(X,Y+1,9,4,0,0,TAU);x.fill();x.fillStyle='#4aa060';x.beginPath();x.ellipse(X,Y+1,4,1.8,0,0,TAU);x.fill();
x.strokeStyle='#6a3a6a';x.lineWidth=1;x.beginPath();x.ellipse(X,Y,15,7,0,3.3,6.1);x.stroke();pools.push([X,Y,30,'#7dff9a',.45]);
const cu=(X<W/2?-1:1)*(.6+rnd());for(let q=0;q<110;q++){const t=q/110,Xp=X+cu*t*t*130+(rnd()-.5)*(6+t*30),Yp=Y-8-t*150;if(dCentro(Xp,Yp)<110)continue;x.fillStyle=rnd()<.5?'#7a5aa0':rnd()<.7?'#4a8a56':'#a888d0';x.fillRect(Xp,Yp,1,.8)}}
{const X=rnd()<.5?W*.12:W*.86,Y=40+rnd()*30;siluetaE(x,[[X-16,Y],[X-8,Y-3],[X+12,Y-2],[X+18,Y],[X+12,Y+2],[X-8,Y+3]],'#121820','#2a3644');x.fillStyle='#7fd8ff';x.fillRect(X-17,Y-.3,.8,.6);pools.push([X-17,Y,12,'#7fd8ff',.4])}
light(x,W,H,pools,.45);return c}
function restosCuarentena(s){const rnd=rngE(s*131+10*17+919),[c,x]=baseEsp(10,rnd,[[W*.3,H*.68,W*.22],[W*.7,H*.3,W*.18]]),pools=[];
{const X=rnd()<.5?W*.1:W*.9,Y=H*.18,Rr=20;x.fillStyle='#160e1a';x.beginPath();x.arc(X,Y,Rr,0,TAU);x.fill();x.fillStyle='#1e1424';x.beginPath();x.arc(X-4,Y-4,Rr*.78,0,TAU);x.fill();x.strokeStyle='#3a2244';x.lineWidth=.5;x.beginPath();x.arc(X,Y,Rr,3.4,5.6);x.stroke();
for(let k=0;k<6;k++){const a=rnd()*6.28,r=rnd()*Rr*.8;x.fillStyle='#7dff9a';x.fillRect(X+Math.cos(a)*r,Y+Math.sin(a)*r,.6,.6)}pools.push([X,Y,20,'#7dff9a',.15])}
for(let k=0;k<3;k++){const Y0=rnd()*H,an=(rnd()-.5)*.6,X1=W,Y1=Y0+Math.tan(an)*W;for(let q=0;q<26;q++){const t=q/26,X=t*W,Y=Y0+(Y1-Y0)*t;if(dCentro(X,Y)<110)continue;alfa(x,.1,()=>{x.fillStyle='#4a2a24';x.beginPath();x.ellipse(X,Y,14+rnd()*8,4+rnd()*3,an,0,TAU);x.fill()})}
for(let q=0;q<20;q++){const t=rnd(),X=t*W,Y=Y0+(Y1-Y0)*t+(rnd()-.5)*8;if(dCentro(X,Y)<100)continue;x.fillStyle=rnd()<.5?'#ff7a2a':'#6a3018';x.fillRect(X,Y,.7,.7)}}
const sitios=[[W*.2,H*.26],[W*.78,H*.74],[W*.2,H*.8],[W*.8,H*.24]].sort(()=>rnd()-.5).slice(0,3);
for(const[X0,Y0]of sitios){const X=X0+(rnd()-.5)*40,Y=Y0+(rnd()-.5)*30,k=.75+rnd()*.25,an=(rnd()-.5)*.7;x.save();x.translate(X,Y);x.rotate(an);x.scale(k,k);
siluetaE(x,[[-90,0],[-50,-14],[10,-13],[16,-4],[8,3],[14,12],[-50,14]],'#121820','#2a3644');siluetaE(x,[[-20,-14],[6,-24],[14,-13]],'#141c26','#2a3644');
x.save();x.translate(34,6);x.rotate(.35);siluetaE(x,[[-6,-8],[50,-10],[66,0],[50,10],[-4,9]],'#121820','#2a3644');x.restore();
for(let q=0;q<6;q++){x.fillStyle=q===2?'#ff3a2a':'#2a3644';x.fillRect(-70+q*13,-.3,.8,.6)}
x.strokeStyle='#1c2430';x.lineWidth=.5;for(let q=-80;q<10;q+=12){x.beginPath();x.moveTo(q,-12);x.lineTo(q,12);x.stroke()}
for(let q=0;q<3;q++){x.fillStyle='#07080a';x.beginPath();x.ellipse(-70+rnd()*80,(rnd()-.5)*14,3+rnd()*3,2,rnd(),0,TAU);x.fill()}
x.fillStyle='#22142a';for(let q=0;q<3;q++){x.beginPath();x.ellipse(-60+q*28+rnd()*10,(rnd()-.5)*8,9+rnd()*7,6+rnd()*4,rnd(),0,TAU);x.fill()}
for(let q=0;q<4;q++){const a=-80+rnd()*120,b=a+(rnd()-.5)*30;for(const[lw,col]of[[3,'#1a0e20'],[2,'#2e1c38'],[.5,'#5a3a6a']]){x.strokeStyle=col;x.lineWidth=lw;x.beginPath();x.moveTo(a,-17);x.quadraticCurveTo((a+b)/2+8,0,b,17);x.stroke()}}
x.fillStyle=QVE;for(let q=0;q<3;q++)x.fillRect(-60+rnd()*100,(rnd()-.5)*12,1.2,1.2);x.restore()}
for(let k=0;k<50;k++){const X=rnd()*W,Y=rnd()*H;if(dCentro(X,Y)<100)continue;x.fillStyle=rnd()<.5?'#2a3644':'#3a2a44';x.fillRect(X,Y,.8+rnd(),.6)}
light(x,W,H,pools,.45);return c}

ESCENARIOS.push({camp:'enjambre',tipo:'abordaje',id:'colmenaviva',n:'Nave colmena viva',
rol:'Propuesta: abordajes a naves del propio Enjambre (sector 3, la Colmena Madre, y destinos infestados). Hoy todos los abordajes de la campaña usan la nave colonial infestada.',
actual:s=>escenaCubierta('colonial',null,s),
alts:{a:{n:'El vientre de carne',d:'Suelo de tejido blando en placas, venas que salen de las paredes, costillas de quitina y sacos con yema verde. Las puertas son esfínteres abiertos; luz verde de nódulos.',f:vientre},
b:{n:'La bodega de cera',d:'Suelo de placas hexagonales de quitina, celdas de cera con larvas junto a las paredes, columnas de resina y luz ámbar. Las puertas se abren entre dos mandíbulas.',f:panal}}});
ESCENARIOS.push({camp:'enjambre',tipo:'tierra',id:'cultivo',n:'Campo de cultivo arrasado',
rol:'Combates en tierra del sector 1, las Colonias Caídas («Desembarco en la colonia»). Hoy usan «la colonia»; en el juego se alternaría con ella.',
actual:s=>escenaPlaneta('colonia',false,s),
alts:{a:{n:'Bancales y regadío',d:'Parcelas de cultivo distintas (surcos, rastrojo, tierra seca), una acequia, el brazo del riego caído y la membrana comiéndose una esquina.',f:bancales},
b:{n:'La cosecha quemada',d:'Las incineradoras de la Armada quemaron medio campo: ceniza con bichos carbonizados y postes de cuarentena a un lado, trigo aplastado al otro y el frente de brasas entre los dos.',f:quemada}}});
ESCENARIOS.push({camp:'enjambre',tipo:'espacio',id:'esp1',n:'Espacio · Las Colonias Caídas',
rol:'Combates de naves del sector 1 (estilo 8, ESP_EXTRA[8]). Hoy: colonias en órbita con humo y balizas rojas de la cuarentena.',
actual:s=>escenaEspacio(8,'emboscada',s),
alts:{a:{n:'La colonia desde la órbita',d:'El borde del planeta asoma abajo: campos ámbar con manchas de membrana, humo y las luces de las cúpulas en la cara de noche. Espejos solares rotos en órbita.',f:orbitaColonia},
b:{n:'La caravana de evacuación',d:'Una nave arca partida en dos y el rastro de cápsulas y contenedores que huían, algunos ya envueltos en membrana. Una baliza de cuarentena vigila.',f:caravana}}});
ESCENARIOS.push({camp:'enjambre',tipo:'espacio',id:'esp2',n:'Espacio · Las Galerías',
rol:'Combates de naves del sector 2 (estilo 9, ESP_EXTRA[9]). Hoy: el cinturón de asteroides huecos con luz verde por las bocas.',
actual:s=>escenaEspacio(9,'emboscada',s),
alts:{a:{n:'La boca de la galería',d:'Un asteroide hueco enorme ocupa un lado: su túnel abierto brilla en verde, con raíces de colmena y una bandada de langostas saliendo.',f:bocaGaleria},
b:{n:'Las redes entre las rocas',d:'Las tejedoras han unido las rocas con hilos de seda, con huevos pegados; polvo de esporas verde flotando entre ellas.',f:redes}}});
ESCENARIOS.push({camp:'enjambre',tipo:'espacio',id:'esp3',n:'Espacio · La Colmena Madre',
rol:'Combates de naves del sector 3 (estilo 10, ESP_EXTRA[10]). Hoy: la colmena del tamaño de una luna, con enjambres como humo.',
actual:s=>escenaEspacio(10,'emboscada',s),
alts:{a:{n:'A ras de la colmena',d:'Muy cerca de la colmena: su superficie de celdas y pétalos de quitina abajo, con bocas verdes de las que sube el enjambre en columnas.',f:rasColmena},
b:{n:'Los restos de la cuarentena',d:'Cruceros de la Armada muertos y atrapados en membrana, estelas apagadas de las incineradoras y la colmena pequeña al fondo.',f:restosCuarentena}}});
})();

(()=>{
const NEG='#07080a',ORO=VARO,ORO2='#8a6e1e',ORO3='#e8c860';
function cristal(x,X,Y,w,h,c1=V1,c2=V4,borde=true){x.fillStyle=NEG;x.beginPath();x.moveTo(X,Y-h-1);x.lineTo(X+w+1,Y);x.lineTo(X,Y+h+1);x.lineTo(X-w-1,Y);x.fill();
x.fillStyle=c1;x.beginPath();x.moveTo(X,Y-h);x.lineTo(X+w,Y);x.lineTo(X,Y+h);x.lineTo(X-w,Y);x.fill();
x.fillStyle=c2;x.beginPath();x.moveTo(X,Y-h);x.lineTo(X-w,Y);x.lineTo(X,Y+h);x.fill();
if(borde){x.strokeStyle=VB;x.lineWidth=.5;alfa(x,.8,()=>{x.beginPath();x.moveTo(X-w*.9,Y-.5);x.lineTo(X,Y-h+.5);x.stroke()})}}
function racimo(x,X,Y,rnd,n,cols,pools,luz=VN){for(let k=0;k<n;k++){const a=X+(k-(n-1)/2)*5+(rnd()-.5)*3,h=7+rnd()*12,w=2.4+rnd()*1.6,c=cols[k%cols.length];
x.fillStyle=NEG;x.beginPath();x.moveTo(a-w-.6,Y+.5);x.lineTo(a,Y-h-.8);x.lineTo(a+w+.6,Y+.5);x.fill();
x.fillStyle=c[0];x.beginPath();x.moveTo(a-w,Y);x.lineTo(a,Y-h);x.lineTo(a+w,Y);x.fill();x.fillStyle=c[1];x.beginPath();x.moveTo(a-w,Y);x.lineTo(a,Y-h);x.lineTo(a,Y);x.fill();
x.fillStyle=VB;alfa(x,.7,()=>x.fillRect(a-.25,Y-h+2,.5,h*.45))}if(pools)pools.push([X,Y-6,24,luz,.35])}
function glifo(x,X,Y,s,rnd,col,a=.5){const t=rnd()*5|0;alfa(x,a,()=>{x.strokeStyle=col;x.fillStyle=col;x.lineWidth=.6;x.beginPath();
if(t===0){x.arc(X,Y,s,0,4.2);x.moveTo(X-s,Y+s*1.6);x.lineTo(X+s,Y+s*1.6)}
else if(t===1){x.moveTo(X-s,Y+s);x.lineTo(X,Y-s);x.lineTo(X+s,Y+s);x.moveTo(X,Y+s*.2);x.lineTo(X,Y+s*1.6)}
else if(t===2){x.arc(X,Y,s*.7,0,6.283);x.moveTo(X-s*1.4,Y);x.lineTo(X-s*.7,Y);x.moveTo(X+s*.7,Y);x.lineTo(X+s*1.4,Y)}
else if(t===3){x.moveTo(X-s,Y-s);x.lineTo(X+s,Y-s);x.lineTo(X-s,Y+s);x.lineTo(X+s,Y+s)}
else{x.arc(X,Y-s*.4,s*.6,3.14,6.283);x.moveTo(X,Y-s*.4);x.lineTo(X,Y+s*1.4)}x.stroke();x.fillRect(X-.4,Y+s*2.1,.8,.8)})}
function fondoEsp(x,rnd,neb){pixR(x,0,0,W,H,(X,Y,i,j)=>dith(i>>1,j>>1,Y/H*.8)?'#0a0d13':'#06080b');
nebulaE(x,W*.24+rnd()*60,H*.3+rnd()*40,W*.2,neb[0],rnd);nebulaE(x,W*.7-rnd()*60,H*.66,W*.24,neb[1],rnd);
for(let i=0;i<700;i++){const X=rnd()*W,Y=rnd()*H;x.fillStyle=['#2a3040','#4a5464','#8a96a6','#d8e0e8','#e8d0a0'][rnd()*5|0];x.fillRect((X*2|0)/2,(Y*2|0)/2,i%11===0?1:.5,i%11===0?1:.5)}}
function bruma(x,X,Y,R,col,a,e=.6){x.save();x.translate(X,Y);x.scale(1,e);const gr=x.createRadialGradient(0,0,0,0,0,R);gr.addColorStop(0,`rgba(${col},${a})`);gr.addColorStop(.6,`rgba(${col},${a*.45})`);gr.addColorStop(1,`rgba(${col},0)`);x.fillStyle=gr;x.beginPath();x.arc(0,0,R,0,6.283);x.fill();x.restore()}

const PV={s:['#35373d','#323439','#2f3136'],junta:'#18191d',brillo:'#484b53',rem:'#7a6a3a',pared:'#1d1f24',pared2:'#2a2c32',tubo:'#4a4e58',luz:'#ffe2a8',alerta:ORO,acento:VN,caja:['#4e535c','#454a52','#5a5448'],mancha:'#16171b'};
function vitrina(x,X,Y,w,h,rnd,pools){x.fillStyle=NEG;x.fillRect(X-1,Y-1,w+2,h+2);x.fillStyle=ORO2;x.fillRect(X,Y,w,h);x.fillStyle='#141c26';x.fillRect(X+1.5,Y+1.5,w-3,h-3);
alfa(x,.35,()=>{x.fillStyle='#8ab4c8';x.fillRect(X+1.5,Y+1.5,w-3,h-3)});x.fillStyle=ORO3;x.fillRect(X,Y,w,.6);
const n=Math.max(1,(w/14)|0);for(let k=0;k<n;k++){const cx=X+w*(k+.5)/n,cy=Y+h/2;x.fillStyle='#2a2c32';x.fillRect(cx-3,cy+2,6,2);cristal(x,cx,cy-.5,2.4+rnd()*1.2,4.2,rnd()<.5?V1:V6,rnd()<.5?V4:V2);pools.push([cx,cy,14,rnd()<.5?VN:VV,.4])}
alfa(x,.55,()=>{x.strokeStyle='#e8fbff';x.lineWidth=.5;x.beginPath();x.moveTo(X+3,Y+h-3);x.lineTo(X+8,Y+3);x.stroke()})}
function emblemaArmada(x,X,Y,r,a){alfa(x,a,()=>{x.strokeStyle=ORO;x.lineWidth=1;x.beginPath();x.arc(X,Y,r,0,6.283);x.stroke();x.lineWidth=.6;x.beginPath();x.arc(X,Y,r*.82,0,6.283);x.stroke();
x.fillStyle=ORO;for(let k=0;k<8;k++){const a0=k*Math.PI/4,L=k%2?r*.5:r*.74;x.beginPath();x.moveTo(X+Math.cos(a0)*L,Y+Math.sin(a0)*L);x.lineTo(X+Math.cos(a0+.22)*r*.16,Y+Math.sin(a0+.22)*r*.16);x.lineTo(X+Math.cos(a0-.22)*r*.16,Y+Math.sin(a0-.22)*r*.16);x.fill()}})}
function camarote(s){const p=PV,rnd=rngE(s*977+41),[c,x]=cv2(W,H),pools=[];
sueloE(x,p,rnd);
alfa(x,.32,()=>{x.strokeStyle=ORO;x.lineWidth=.8;x.strokeRect(54,54,W-108,H-108);x.lineWidth=.5;x.strokeRect(58,58,W-116,H-116)});
for(const[X,Y]of[[54,54],[W-54,54],[54,H-54],[W-54,H-54]])alfa(x,.4,()=>{x.fillStyle=ORO;x.beginPath();x.moveTo(X,Y-4);x.lineTo(X+4,Y);x.lineTo(X,Y+4);x.lineTo(X-4,Y);x.fill()});
emblemaArmada(x,W/2,H/2,46,.16);
for(const X of[46,140,W-46-74,W-140-74])vitrina(x,X,26,74,20,rnd,pools);
{const X=52,Y=236;x.fillStyle=NEG;x.fillRect(X-1,Y-1,112,78);x.fillStyle='#1c2236';x.fillRect(X,Y,110,76);alfa(x,.8,()=>{x.strokeStyle=ORO;x.lineWidth=.8;x.strokeRect(X+3,Y+3,104,70)});
for(let k=8;k<104;k+=8)alfa(x,.25,()=>{x.fillStyle=ORO;x.fillRect(X+k,Y+5,.6,66)});
const dx=X+18,dy=Y+16;x.fillStyle=NEG;x.fillRect(dx-1,dy-1,76,26);x.fillStyle='#3a3c44';x.fillRect(dx,dy,74,24);x.fillStyle=ORO;x.fillRect(dx,dy,74,.8);x.fillRect(dx,dy+23.2,74,.8);x.fillStyle='#2a2c32';x.fillRect(dx,dy+18,74,5.2);
x.fillStyle='#d8d0b8';x.save();x.translate(dx+12,dy+9);x.rotate(-.15);x.fillRect(-6,-4,12,8);x.restore();x.fillStyle='#c8c0a8';x.fillRect(dx+20,dy+4,9,7);
x.fillStyle='#0a1218';x.fillRect(dx+36,dy+4,14,9);x.fillStyle=VN;for(let k=0;k<4;k++)x.fillRect(dx+38,dy+6+k*1.8,6+((k*5)%4),.6);pools.push([dx+43,dy+8,22,VN,.4]);
x.fillStyle=ORO;x.fillRect(dx+59,dy+10,6,2);cristal(x,dx+62,dy+6,2.6,4.6,V6,V2);pools.push([dx+62,dy+6,16,VV,.4]);
x.fillStyle=NEG;x.beginPath();x.arc(dx+37,dy+34,7.5,0,6.283);x.fill();x.fillStyle='#4a2a2a';x.beginPath();x.arc(dx+37,dy+34,6.8,0,6.283);x.fill();x.fillStyle='#6a3a34';x.beginPath();x.arc(dx+37,dy+33,4.6,0,6.283);x.fill();x.fillStyle=ORO;x.fillRect(dx+30,dy+39,14,1)}
{const X=W-104,Y=H-86,r=24;x.fillStyle=NEG;x.beginPath();x.arc(X,Y,r+1,0,6.283);x.fill();x.fillStyle='#2a2c32';x.beginPath();x.arc(X,Y,r,0,6.283);x.fill();x.strokeStyle=ORO;x.lineWidth=1;x.beginPath();x.arc(X,Y,r-1,0,6.283);x.stroke();
x.fillStyle='#0c1420';x.beginPath();x.arc(X,Y,r-4,0,6.283);x.fill();alfa(x,.6,()=>{x.strokeStyle=VN;x.lineWidth=.5;for(const k of[6,12,18]){x.beginPath();x.arc(X,Y,k,0,6.283);x.stroke()}});
for(let k=0;k<9;k++){const a=rnd()*6.28,d=rnd()*17;x.fillStyle=k%3?VN:VV;x.fillRect(X+Math.cos(a)*d-.5,Y+Math.sin(a)*d-.5,1,1)}x.fillStyle=ORO3;x.fillRect(X+5,Y-7,1.4,1.4);pools.push([X,Y,46,VN,.45])}
for(const Y of[44,104]){x.fillStyle=NEG;x.fillRect(W-50,Y-1,28,32);x.fillStyle='#262830';x.fillRect(W-49,Y,26,30);for(const k of[9,19]){x.fillStyle=ORO2;x.fillRect(W-49,Y+k,26,1)}
for(let k=0;k<3;k++)for(let j=0;j<2;j++){const cx=W-44+k*8,cy=Y+5+j*10;x.fillStyle='#3a4a58';x.fillRect(cx-2,cy-1,4,6);x.fillStyle=rnd()<.6?V5:VV;x.fillRect(cx-1,cy+1,2,3)}pools.push([W-36,Y+14,22,VN,.3])}
const ld=rnd()<.5,SX=ld?W-196:150,SY=76;
{x.fillStyle=NEG;x.fillRect(SX-1,SY-1,52,36);x.fillStyle='#1c2236';x.fillRect(SX,SY,50,34);alfa(x,.7,()=>{x.strokeStyle=ORO;x.lineWidth=.6;x.strokeRect(SX+2,SY+2,46,30)});
for(const dx of[8,42]){x.fillStyle=NEG;x.fillRect(SX+dx-8,SY+6,16,20);x.fillStyle='#5a2a2e';x.fillRect(SX+dx-7.5,SY+6.5,15,19);x.fillStyle='#6e3a3a';x.fillRect(SX+dx-5,SY+9,10,14);x.fillStyle='#4a2226';x.fillRect(SX+dx+(dx<25?-7.5:4.5),SY+6.5,3,19);x.fillStyle=ORO;x.fillRect(SX+dx-7.5,SY+6.5,15,.6)}
x.fillStyle=NEG;x.beginPath();x.arc(SX+25,SY+16,6,0,6.283);x.fill();x.fillStyle='#3a3c44';x.beginPath();x.arc(SX+25,SY+16,5.4,0,6.283);x.fill();x.strokeStyle=ORO;x.lineWidth=.6;x.beginPath();x.arc(SX+25,SY+16,5,0,6.283);x.stroke();
x.fillStyle='#c8d8e8';x.fillRect(SX+23,SY+14,2,3);x.fillStyle='#8a5a3a';x.fillRect(SX+26,SY+15,2,2);pools.push([SX+25,SY+16,30,'#ffd89a',.3])}
for(const[X,Y]of[[44,118],[44,H-118],[W-44,118],[W-44,H-118]]){if((X>W-60&&Y<H/2)||Math.hypot(X-SX-25,Y-SY-16)<40||Math.hypot(X-W+104,Y-H+86)<40||(X<100&&Y>H/2))continue;x.fillStyle=NEG;x.fillRect(X-8,Y-6,16,12);x.fillStyle=ORO2;x.fillRect(X-7.5,Y-5.5,15,11);x.fillStyle='#1a1418';x.fillRect(X-6,Y-4,12,8);racimo(x,X,Y+2,rnd,3,[[V1,V4],[V6,V2]],pools)}
for(const[X,Y]of sitiosE(rnd,9).filter(([X,Y])=>Math.hypot(X-SX-25,Y-SY-16)>50&&!(X<170&&Y>220)&&Math.hypot(X-W+104,Y-H+86)>50&&Y>60).slice(0,4)){if(rnd()<.5){x.fillStyle=NEG;x.beginPath();x.arc(X,Y,6.5,0,6.283);x.fill();x.fillStyle='#3a3c44';x.beginPath();x.arc(X,Y,6,0,6.283);x.fill();x.strokeStyle=ORO;x.lineWidth=.8;x.beginPath();x.arc(X,Y,5,0,6.283);x.stroke();
cristal(x,X,Y-1,3,5.6,rnd()<.5?V1:V6,V4);pools.push([X,Y,22,VN,.4])}
else{x.fillStyle=NEG;x.fillRect(X-1,Y-1,30,18);x.fillStyle='#454a52';x.fillRect(X,Y,28,16);x.fillStyle='#3a3e46';x.fillRect(X,Y+11,28,5);x.fillStyle=ORO;x.beginPath();x.moveTo(X+9,Y+4);x.lineTo(X+14,Y+8);x.lineTo(X+19,Y+4);x.lineTo(X+19,Y+6);x.lineTo(X+14,Y+10);x.lineTo(X+9,Y+6);x.fill();x.fillStyle=PV.brillo;x.fillRect(X,Y,28,.5)}}
paredesE(x,p);puertasE(x,p);lamparasE(x,p,pools);
for(const[X,Y]of[[3,40],[3,H-78],[W-17,40],[W-17,H-78]]){x.fillStyle=NEG;x.fillRect(X-.5,Y-.5,15,40);x.fillStyle='#3e4650';x.fillRect(X,Y,14,38);x.fillStyle=ORO;x.fillRect(X,Y,14,1);x.beginPath();x.moveTo(X+3,Y+12);x.lineTo(X+7,Y+18);x.lineTo(X+11,Y+12);x.lineTo(X+11,Y+15);x.lineTo(X+7,Y+21);x.lineTo(X+3,Y+15);x.fill();x.fillStyle='#3e4650';x.beginPath();x.moveTo(X,Y+38);x.lineTo(X+7,Y+33);x.lineTo(X+14,Y+38);x.fill()}
light(x,W,H,pools,.6);return c}
const PB={s:['#2d3137','#2a2e34','#272b31'],junta:'#15171b',brillo:'#3e444c',rem:'#525860',pared:'#1b1e23',pared2:'#262a30',tubo:'#3a4a5a',luz:'#bfe8ff',alerta:ORO,acento:VN,caja:['#4e555e','#444a53','#55524a'],mancha:'#121418'};
function rejilla(x,p,rnd){for(let j=WTE;j<H-WTE;j+=20)for(let i=WTE;i<W-WTE;i+=20){x.fillStyle=p.s[rnd()*3|0];x.fillRect(i,j,20,20);const hz=((i+j)/20)%2;x.fillStyle=p.junta;
alfa(x,.5,()=>{for(let k=3;k<20;k+=4)hz?x.fillRect(i+1,j+k,18,1):x.fillRect(i+k,j+1,1,18)});x.fillStyle=p.brillo;alfa(x,.6,()=>{x.fillRect(i,j,20,.5);x.fillRect(i,j,.5,20)})}
for(let k=0;k<8;k++){const X=40+rnd()*(W-80),Y=40+rnd()*(H-80),r=6+rnd()*12;alfa(x,.25,()=>{x.fillStyle=p.mancha;x.beginPath();x.ellipse(X,Y,r,r*.5,rnd()*3,0,6.283);x.fill()})}}
function cajaArmada(x,X,Y,w,h,rnd,pools,abierta){x.fillStyle=NEG;x.fillRect(X-.5,Y-.5,w+1,h+1);x.fillStyle=PB.caja[rnd()*3|0];x.fillRect(X,Y,w,h);x.fillStyle=PB.brillo;x.fillRect(X,Y,w,.5);x.fillStyle='#00000040';x.fillRect(X,Y+h-1.5,w,1.5);
if(abierta){x.fillStyle='#10161e';x.fillRect(X+2,Y+2,w-4,h-4);for(let k=0;k<3;k++){const cx=X+4+rnd()*(w-8),cy=Y+4+rnd()*(h-8);cristal(x,cx,cy,1.6+rnd(),3+rnd()*1.5,rnd()<.5?V1:V6,V4,false)}pools.push([X+w/2,Y+h/2,18,rnd()<.5?VN:VV,.45])}
else{x.fillStyle=ORO;x.fillRect(X+w/2-.6,Y,1.2,h);x.fillRect(X,Y+h/2-.6,w,1.2);x.fillStyle='#c84a3a';x.fillRect(X+w/2-1.5,Y+h/2-1.5,3,3)}}
function cuna(x,X,Y,w,h,rnd,pools){
x.fillStyle=NEG;x.fillRect(X-w/2-2,Y-h/2-2,w+4,h+4);x.fillStyle='#1a1d22';x.fillRect(X-w/2,Y-h/2,w,h);franjasE(x,X-w/2,Y-h/2,w,2.4,PB);franjasE(x,X-w/2,Y+h/2-2.4,w,2.4,PB);
for(const[a,b]of[[-1,-1],[1,-1],[-1,1],[1,1]]){x.fillStyle='#5a5e66';x.fillRect(X+a*(w/2-3)-2,Y+b*(h/2-3)-2,4,4);x.strokeStyle='#6a6e76';x.lineWidth=.8;x.setLineDash([1.4,1]);x.beginPath();x.moveTo(X+a*(w/2-3),Y+b*(h/2-3));x.lineTo(X+a*w*.14,Y+b*h*.16);x.stroke();x.setLineDash([])}
const cs=[[0,0,w*.24,h*.42,V6,V2],[-w*.2,h*.08,w*.12,h*.26,V1,V4],[w*.2,-h*.04,w*.13,h*.3,V5,V4]];for(const[dx,dy,a,b,c1,c2]of cs)cristal(x,X+dx,Y+dy,a,b,c1,c2);
x.strokeStyle='#f0e0ff';x.lineWidth=.6;alfa(x,.8,()=>{x.beginPath();x.moveTo(X-3,Y-h*.3);x.lineTo(X+2,Y-h*.1);x.lineTo(X-2,Y+h*.05);x.lineTo(X+3,Y+h*.25);x.stroke()});
for(const s of[-1,1]){x.fillStyle='#3a3020';x.fillRect(X-w*.32,Y+s*h*.2-1.5,w*.64,3);x.fillStyle=ORO;x.fillRect(X-2,Y+s*h*.2-2,4,4)}
pools.push([X,Y,62,VV,.5],[X,Y,26,VB,.35])}
function bodega(s){const p=PB,rnd=rngE(s*977+43),[c,x]=cv2(W,H),pools=[];
rejilla(x,p,rnd);
for(const Y of[100,H-100])for(let X=46;X<W-46;X+=16)alfa(x,.45,()=>{x.fillStyle=ORO;x.fillRect(X,Y,8,1.4)});
const dcha=rnd()<.5;cuna(x,dcha?W-122:122,96,74,62,rnd,pools);cuna(x,dcha?112:W-112,H-88,52,44,rnd,pools);
const sit=sitiosE(rnd,14).filter(([X,Y])=>Math.hypot(X-(dcha?W-122:122),Y-96)>70&&Math.hypot(X-(dcha?112:W-112),Y-(H-88))>60);
{const GX=dcha?W-122:122;alfa(x,.3,()=>{x.fillStyle='#000';x.fillRect(GX-3+6,WTE,6,58)});x.fillStyle=NEG;x.fillRect(GX-4,WTE-2,8,44);franjasE(x,GX-3.5,WTE-2,7,42,PB);x.fillStyle=NEG;x.fillRect(GX-6,WTE+38,12,6);x.fillStyle='#5a5e66';x.fillRect(GX-5.5,WTE+38.5,11,5);
x.strokeStyle='#8a8e96';x.lineWidth=.6;x.beginPath();x.moveTo(GX-2,WTE+44);x.lineTo(GX-2,WTE+50);x.moveTo(GX+2,WTE+44);x.lineTo(GX+2,WTE+50);x.stroke()}
{const EX=dcha?W-150:58,EY=H-110;x.fillStyle=NEG;x.fillRect(EX-1,EY-1,94,58);franjasE(x,EX,EY,92,56,PB);x.fillStyle='#1e2228';x.fillRect(EX+4,EY+4,84,48);x.fillStyle=PB.junta;x.fillRect(EX+45.5,EY+4,1,48);
x.fillStyle=PB.brillo;for(let k=8;k<84;k+=8)x.fillRect(EX+4+k,EY+6,.5,44);x.fillStyle='#c84a3a';x.fillRect(EX+2,EY+2,2,2);x.fillRect(EX+88,EY+2,2,2);pools.push([EX+3,EY+3,18,'#ff5a4a',.35],[EX+89,EY+3,18,'#ff5a4a',.35])}
for(const[X,Y]of sit.filter(([X,Y])=>!(Math.abs(X-(dcha?W-104:104))<80&&Y>H-150)).slice(0,6)){const n=2+(rnd()*4|0);for(let k=0;k<n;k++)cajaArmada(x,X+(k%2)*20,Y+((k/2)|0)*15,19,14,rnd,pools,rnd()<.3)}
for(let i=0;i<26;i++){const X=40+rnd()*(W-80),Y=40+rnd()*(H-80);if(Math.hypot(X-W/2,Y-H/2)<90)continue;x.fillStyle=rnd()<.5?V3:VV;alfa(x,.7,()=>x.fillRect(X,Y,1,1))}
tuboSuelo(x,40,H-46,W/2-40,H-46,p);tuboSuelo(x,W/2+40,H-46,W-40,H-46,p);
paredesE(x,p);puertasE(x,p);
for(let i=110;i<W-80;i+=140){x.fillStyle=NEG;x.fillRect(i-1,WTE-4,12,5);x.fillStyle=p.luz;x.fillRect(i,WTE-3,10,3);pools.push([i+5,52,62,p.luz,.32])}
for(const[X,Y]of[[40,40],[W-40,40],[40,H-40],[W-40,H-40]])pools.push([X,Y,34,ORO,.25]);
light(x,W,H,pools,.65);return c}
ESCENARIOS.push({camp:'velo',tipo:'abordaje',id:'venn',n:'La nave de Venn',
rol:'Abordajes a la expedición de la Armada (hoy siempre la nave laboratorio). La nueva saldría al azar en su lugar, sobre todo cerca de Venn.',
actual:s=>escenaCubierta('laboratorio',null,s),
alts:{a:{n:'El camarote del capitán',d:'Suelo gris con marquetería de oro y el emblema de la Armada, vitrinas con cristal robado, el escritorio de Venn sobre una alfombra azul y la mesa con el mapa del Velo.',f:camarote},
b:{n:'La bodega del cristal robado',d:'Rejilla fría de carga, cajas precintadas en oro (algunas abiertas, con astillas dentro) y cristales enormes atados con cadenas en sus cunas.',f:bodega}}});

function claustro(s){const rnd=rngE(s*313+71),[c,x]=cv2(W,H),pools=[];
const L=['#26324a','#2a3852','#2e3e5a','#344662','#3a4c6a','#40546f'],T=40,ox=W/2-T/2,oy=H/2-T/2;
pixR(x,0,0,W,H,(X,Y,I,J)=>{const u=((X-ox)%T+T)%T,v=((Y-oy)%T+T)%T,ti=Math.floor((X-ox)/T),tj=Math.floor((Y-oy)/T);if(u<.7||v<.7)return'#18203a';
const h=Math.sin(ti*12.9+tj*78.2)*43758.5,f=h-Math.floor(h),dg=((ti+tj)&1)?u>v:u+v<T,w=1.6+f*1.2+(dg?.75:0)-(u+v)/T*.3;let k=w|0;if(dith(I,J,w-k))k++;return L[Math.max(0,Math.min(5,k))]});
for(let i=0;i<16;i++){const ti=Math.floor(rnd()*W/T),tj=Math.floor(rnd()*H/T),X=ox%T-T+ti*T,Y=oy%T-T+tj*T;alfa(x,.28,()=>{x.strokeStyle=V3;x.lineWidth=.5;x.beginPath();x.moveTo(X+4+rnd()*10,Y+3);x.lineTo(X+14+rnd()*10,Y+18+rnd()*8);x.lineTo(X+22+rnd()*14,Y+T-4);x.stroke()})}
for(let i=0;i<30;i++){x.fillStyle=VB;alfa(x,.5,()=>x.fillRect(rnd()*W,rnd()*H,.6,.6))}
alfa(x,.06,()=>{x.fillStyle=V3;x.fillRect(W/2-22,44,44,H-88)});
alfa(x,.2,()=>{x.strokeStyle=V3;x.lineWidth=.7;for(const r of[40,64]){x.beginPath();x.arc(W/2,H/2,r,0,6.283);x.stroke()}for(let k=0;k<12;k++){const a=k*Math.PI/6;x.beginPath();x.moveTo(W/2+Math.cos(a)*40,H/2+Math.sin(a)*40);x.quadraticCurveTo(W/2+Math.cos(a+.26)*58,H/2+Math.sin(a+.26)*58,W/2+Math.cos(a+.52)*40,H/2+Math.sin(a+.52)*40);x.stroke()}});
for(const[Y0,Y1]of[[0,48],[H-48,H]]){alfa(x,.5,()=>{x.fillStyle='#10162a';x.fillRect(0,Y0,W,Y1-Y0)});x.fillStyle='#5a7a9a';alfa(x,.55,()=>x.fillRect(0,Y0?Y0:Y1-1,W,1))}
for(let X=40;X<W;X+=64){if(Math.abs(X-W/2)<40)continue;for(const Y of[44,H-44]){
alfa(x,.4,()=>{x.fillStyle='#080c18';x.beginPath();x.ellipse(X+7,Y+(Y<H/2?9:-9),13,6,0,0,6.283);x.fill()});
const hx=(r,e)=>{x.beginPath();for(let k=0;k<6;k++){const a=k*Math.PI/3;x[k?'lineTo':'moveTo'](X+Math.cos(a)*r,Y+Math.sin(a)*r*e)}x.closePath()};
x.fillStyle=NEG;hx(12.6,.85);x.fill();
for(let k=0;k<6;k++){const a=k*Math.PI/3;x.fillStyle=[V3,V1,V4,V2,V4,V1][k];x.beginPath();x.moveTo(X,Y);x.lineTo(X+Math.cos(a)*11.8,Y+Math.sin(a)*10);x.lineTo(X+Math.cos(a+1.047)*11.8,Y+Math.sin(a+1.047)*10);x.fill()}
x.strokeStyle=VB;alfa(x,.6,()=>{x.lineWidth=.6;hx(6.5,.85);x.stroke()});x.fillStyle=VB;x.fillRect(X-1,Y-1,2,2);pools.push([X,Y,24,VN,.3])}}
for(const X of[0,W-16]){x.fillStyle='#161e32';x.fillRect(X,0,16,H);x.fillStyle='#3a4a68';x.fillRect(X?X:15,0,1,H);for(let Y=64;Y<H-64;Y+=58){
x.fillStyle=NEG;x.fillRect(X+3,Y,10,28);x.fillStyle=NEG;x.beginPath();x.arc(X+8,Y,5,3.14,6.283);x.fill();for(let k=0;k<5;k++){x.fillStyle=[V6,V5,V3,VV,V1][(k+(Y/58|0))%5];x.fillRect(X+4,Y+.5+k*5.4,8,4.8)}
x.fillStyle=VV;x.beginPath();x.arc(X+8,Y,4,3.14,6.283);x.fill();pools.push([X?X-14:30,Y+14,34,(Y/58|0)%2?VV:VN,.35])}}
const sit=sitiosE(rnd,14).filter(([X,Y])=>Y>76&&Y<H-76&&X>44&&X<W-44);
for(const[X,Y]of sit.slice(0,2)){for(let k=0;k<5;k++){const a=k/5*6.283+.3,cx=X+Math.cos(a)*17,cy=Y+Math.sin(a)*13;x.fillStyle=NEG;x.beginPath();x.ellipse(cx,cy,5.4,4.4,0,0,6.283);x.fill();x.fillStyle=k%2?'#5a4a7a':'#4a5a7a';x.beginPath();x.ellipse(cx,cy,4.8,3.8,0,0,6.283);x.fill();x.fillStyle='#8a7ab0';x.beginPath();x.ellipse(cx-1,cy-1,2.2,1.5,0,0,6.283);x.fill()}
x.fillStyle=NEG;x.beginPath();x.arc(X,Y,6.4,0,6.283);x.fill();x.fillStyle=V4;x.beginPath();x.arc(X,Y,5.8,0,6.283);x.fill();x.fillStyle='#1a2a40';x.beginPath();x.arc(X,Y,3.8,0,6.283);x.fill();
x.strokeStyle=VB;alfa(x,.7,()=>{x.lineWidth=.5;x.beginPath();x.arc(X,Y,5.8,3.6,5.2);x.stroke()});alfa(x,.35,()=>{x.strokeStyle=VN;x.lineWidth=.5;for(const r of[9,12]){x.beginPath();x.arc(X,Y,r,3.8,5.6);x.stroke()}});pools.push([X,Y,30,VN,.45])}
for(const[X,Y]of sit.slice(2,4)){x.fillStyle=NEG;x.fillRect(X-8,Y-5,16,11);x.fillStyle=V4;x.fillRect(X-7.5,Y-4.5,15,10);x.fillStyle=V1;x.fillRect(X-7.5,Y-4.5,15,2);x.fillStyle='#d8e4f0';x.fillRect(X-6,Y-3,5.6,6);x.fillStyle='#c8d4e4';x.fillRect(X+.4,Y-3,5.6,6);
x.fillStyle='#6a7a9a';for(let k=0;k<3;k++){x.fillRect(X-5,Y-1.6+k*1.6,4,.4);x.fillRect(X+1.4,Y-1.6+k*1.6,4,.4)}x.fillStyle=VV;x.fillRect(X-.3,Y-3,.6,6);pools.push([X,Y,20,'#e8fbff',.35])}
for(const[X,Y]of sit.slice(4,7))racimo(x,X,Y,rnd,5,[[V1,V4],[V6,V2],[V3,V1]],pools,VV);
for(let i=0;i<3;i++)pools.push([60+rnd()*(W-120),70+rnd()*(H-140),70,'#c8e4f0',.15]);
light(x,W,H,pools,.5);return c}
function terraza(s){const rnd=rngE(s*313+73),[c,x]=cv2(W,H),pools=[];
const L=['#282834','#2e2e3c','#343444','#3a3a4c','#424256'],s0=rnd()*10,esc=[118+(rnd()*10|0),252+(rnd()*10|0)];
pixR(x,0,0,W,H,(X,Y,I,J)=>{const n=Math.sin(X*.04+s0)*Math.cos(Y*.06)+Math.sin((X-Y)*.02+s0)*.6+Math.sin(X*.5+Y*.3)*.12,banda=Y<esc[0]?.45:Y<esc[1]?0:-.3,w=1.9+n*.55+banda;let k=w|0;if(dith(I,J,w-k))k++;return L[Math.max(0,Math.min(4,k))]});
{const CW=38,CH=30,nx=Math.ceil(W/CW)+1,ny=Math.ceil((H-70)/CH)+1,P=[];for(let i=0;i<=nx;i++){P[i]=[];for(let j=0;j<=ny;j++)P[i][j]=[i*CW-10+(i&&i<nx?(rnd()-.5)*20:0),46+j*CH+(j?(rnd()-.5)*14:0)]}
for(let i=0;i<nx;i++)for(let j=0;j<ny;j++){const q=[P[i][j],P[i+1][j],P[i+1][j+1],P[i][j+1]],cx=q.reduce((a,b)=>a+b[0],0)/4,cy=q.reduce((a,b)=>a+b[1],0)/4;
x.beginPath();q.forEach(([a,b],k)=>x[k?'lineTo':'moveTo'](a+(cx-a)*.03,b+(cy-b)*.04));x.closePath();alfa(x,.22,()=>{x.fillStyle=rnd()<.5?'#4a4a60':'#20202c';x.fill()});x.strokeStyle='#18181f';x.lineWidth=.7;x.stroke();
x.strokeStyle='#5a5a70';alfa(x,.35,()=>{x.lineWidth=.5;x.beginPath();x.moveTo(q[0][0]+1,q[0][1]+1);x.lineTo(q[1][0]-1,q[1][1]+1);x.stroke()})}}
for(let i=0;i<10;i++){let X=rnd()*W,Y=60+rnd()*(H-90);x.strokeStyle='#18181f';alfa(x,.6,()=>{x.lineWidth=.5;x.beginPath();x.moveTo(X,Y);for(let k=0;k<4;k++){X+=(rnd()-.5)*14;Y+=rnd()*7;x.lineTo(X,Y)}x.stroke()})}
for(const Y of esc){x.fillStyle='#121218';x.fillRect(0,Y,W,4);x.fillStyle='#62627a';x.fillRect(0,Y-1,W,1);x.fillStyle='#20202a';x.fillRect(0,Y+4,W,2)}
for(const Y of esc){x.fillStyle='#c8d4e4';alfa(x,.2,()=>{x.beginPath();x.moveTo(0,Y+6);for(let X=0;X<=W;X+=6)x.lineTo(X,Y+6+Math.max(0,Math.sin(X*.045+Y)*4+Math.sin(X*.13)*2+1.5));x.lineTo(W,Y+6);x.fill()})}
for(let i=0;i<180;i++){x.fillStyle='#d8e4f0';alfa(x,.35,()=>x.fillRect(rnd()*W,rnd()*H,.6,.6))}
pixR(x,0,0,W,56,(X,Y,I,J)=>{const b=40+Math.sin(X*.05+s0)*5+Math.sin(X*.17)*3;if(Y>b)return null;const f=Math.sin(X*.09+Y*.2)+Math.sin(X*.031-Y*.11+s0),v=1.4+f*.6-Y/60;let k=v|0;if(dith(I,J,v-k))k++;return['#1a2032','#222a40','#2a3450','#34405e'][Math.max(0,Math.min(3,k))]});
for(let i=0;i<14;i++){const X=rnd()*W,Y=rnd()*30;x.strokeStyle=V3;alfa(x,.35,()=>{x.lineWidth=.6;x.beginPath();x.moveTo(X,Y);x.lineTo(X+6+rnd()*10,Y+6+rnd()*8);x.stroke()})}
for(let X=48;X<W-30;X+=78){if(Math.abs(X-W/2)<40)continue;const Y=20+rnd()*6;x.fillStyle=NEG;x.beginPath();x.moveTo(X-8,Y+10);x.lineTo(X-8,Y);x.arc(X,Y,8,3.14,6.283);x.lineTo(X+8,Y+10);x.fill();
x.fillStyle='#3a2a1a';x.beginPath();x.moveTo(X-6.5,Y+10);x.lineTo(X-6.5,Y);x.arc(X,Y,6.5,3.14,6.283);x.lineTo(X+6.5,Y+10);x.fill();x.fillStyle='#ffc070';x.fillRect(X-2,Y+1,4,6);x.fillStyle='#6a5a4a';x.fillRect(X-8,Y+10,16,1.4);pools.push([X,Y+6,34,'#ffb35a',.5])}
{const X=W/2;x.fillStyle='#14141c';x.fillRect(X-30,30,60,28);for(let k=0;k<5;k++){x.fillStyle=k%2?'#3c3c4e':'#46465c';x.fillRect(X-28,32+k*5,56,4);x.fillStyle='#d8e4f0';alfa(x,.25,()=>x.fillRect(X-28,32+k*5,56,.8))}x.fillStyle=NEG;x.fillRect(X-12,0,24,32);x.fillStyle='#2a2040';x.fillRect(X-10,0,20,30);
x.fillStyle=VV;alfa(x,.5,()=>x.fillRect(X-1,6,2,22));for(const s of[-1,1])cristal(x,X+s*20,14,5,13,V6,V2);pools.push([X,26,50,VV,.4])}
{const Y=H-20;pixR(x,0,Y,W,20,(X,Y2,I,J)=>dith(I>>1,J>>1,(Y2-Y)/20)?'#0e0e16':null);x.fillStyle='#14141c';x.fillRect(0,Y-4,W,4);x.fillStyle='#4a4a5e';x.fillRect(0,Y-4,W,1.2);
for(let X=12;X<W;X+=28){x.fillStyle=NEG;x.fillRect(X-3,Y-7,6,7);x.fillStyle='#4e4e62';x.fillRect(X-2.5,Y-6.5,5,6);x.fillStyle='#d8e4f0';alfa(x,.5,()=>x.fillRect(X-2.5,Y-6.5,5,1))}
for(let i=0;i<5;i++)bruma(x,rnd()*W,H-4,60+rnd()*40,'180,196,214',.14,.3)}
for(const Y of esc){const pos=[];for(let X=40+rnd()*20;X<W-30;X+=70+rnd()*30){if(Math.abs(X-W/2)<110)continue;pos.push(X)}
for(let i=0;i+1<pos.length;i++){const a=pos[i],b=pos[i+1];if(b-a>130)continue;x.strokeStyle='#6a6a80';x.lineWidth=.4;x.beginPath();x.moveTo(a,Y-12);x.quadraticCurveTo((a+b)/2,Y-2,b,Y-12);x.stroke();
for(let k=1;k<8;k++){const t=k/8,fx=a+(b-a)*t,fy=(1-t)*(1-t)*(Y-12)+2*t*(1-t)*(Y-2)+t*t*(Y-12);x.fillStyle=['#8a7ab0','#7a9ab0','#b0a07a','#9a7a8a'][k%4];x.beginPath();x.moveTo(fx-1.6,fy);x.lineTo(fx+1.6,fy);x.lineTo(fx,fy+3);x.fill()}}
for(const X of pos){const P=Y-2;x.fillStyle=NEG;x.fillRect(X-1.5,P-12,3,14);x.fillStyle='#4a4a5a';x.fillRect(X-1,P-12,2,13);x.fillStyle='#5a5a70';x.fillRect(X-8,P-12,16,1.6);
for(let k=0;k<4;k++){const cx=X-6+k*4,Lc=4+((k*3+(X|0))%4);x.strokeStyle='#6a6a80';x.lineWidth=.4;x.beginPath();x.moveTo(cx,P-10.4);x.lineTo(cx,P-10+Lc*.5);x.stroke();x.fillStyle=k%2?V3:VV;x.fillRect(cx-.7,P-10+Lc*.5,1.4,Lc)}pools.push([X,P-6,22,VN,.35])}}
for(const[X,Y]of sitiosE(rnd,8).filter(([X,Y])=>Y>66&&Y<H-50&&esc.every(e=>Math.abs(Y-e)>16)).slice(0,4)){if(rnd()<.55){x.fillStyle=NEG;x.fillRect(X-7,Y-7,14,14);x.fillStyle='#3e3e50';x.fillRect(X-6.5,Y-6.5,13,13);
x.strokeStyle='#5a5a70';x.lineWidth=.6;x.beginPath();x.moveTo(X-6.5,Y-6.5);x.lineTo(X+6.5,Y+6.5);x.moveTo(X+6.5,Y-6.5);x.lineTo(X-6.5,Y+6.5);x.stroke();x.fillStyle='#d8e4f0';alfa(x,.5,()=>x.fillRect(X-6.5,Y-6.5,13,1.2));
x.fillStyle='#ffd08a';for(const[a,b]of[[-1,-8],[-1,7],[-8,-1],[7,-1]])x.fillRect(X+a,Y+b,2,1);pools.push([X,Y,34,'#ffb35a',.45])}
else racimo(x,X,Y,rnd,4,[[V1,V4],[V3,V1]],pools)}
for(let i=0;i<3;i++)bruma(x,rnd()*W,80+rnd()*(H-140),70+rnd()*40,'200,214,228',.1);
light(x,W,H,pools,.55);return c}
ESCENARIOS.push({camp:'velo',tipo:'tierra',id:'monasterio',n:'El monasterio de cristal',
rol:'Nuevo: desembarcos y salas de prueba del Velo. Hoy usan el suelo de su sector (hielo en la niebla, sala de cristal o Archivo); como referencia, la sala de cristal del sector 2.',
actual:s=>escenaPlaneta('cristal',false,s),
alts:{a:{n:'El claustro',d:'Losas de cristal pulido con un rosetón grabado, galerías de columnas de cristal arriba y abajo, vidrieras en los muros, cojines de meditación y cuencos que cantan.',f:claustro},
b:{n:'La terraza de las campanas',d:'Fuera del monasterio: losas de piedra con escarcha en dos alturas, el acantilado de cristal con las celdas iluminadas, la escalinata a la puerta y carillones de cristal.',f:terraza}}});

function faroLejos(s){const rnd=rngE(s*131+11*17+3),[c,x]=cv2(W,H),pools=[];fondoEsp(x,rnd,ESP_EXTRA[11].neb);
for(let i=0;i<6;i++)bruma(x,rnd()*W,rnd()*H,60+rnd()*70,'140,170,200',.13);
const izq=rnd()<.5,X=izq?58+rnd()*30:W-58-rnd()*30,Y=50+rnd()*40,a=(izq?.3:Math.PI-.3)+(rnd()-.5)*.35;
x.save();x.translate(X,Y-10);x.rotate(a);for(const[L,w,al]of[[600,80,.07],[460,30,.065],[300,8,.08]]){const gr=x.createLinearGradient(0,0,L,0);gr.addColorStop(0,`rgba(214,238,255,${al})`);gr.addColorStop(1,'rgba(214,238,255,0)');x.fillStyle=gr;x.beginPath();x.moveTo(0,-2);x.lineTo(L,-w);x.lineTo(L,w);x.lineTo(0,2);x.fill()}x.restore();
siluetaE(x,[[X-30,Y+14],[X-20,Y+4],[X-6,Y+2],[X+10,Y+3],[X+26,Y+8],[X+32,Y+16],[X+18,Y+24],[X-14,Y+24]],'#10161e','#33465a');
x.fillStyle='#18222e';x.beginPath();x.ellipse(X-2,Y+10,18,5,0,0,6.283);x.fill();
siluetaE(x,[[X-7,Y+10],[X-4,Y-8],[X+4,Y-8],[X+7,Y+10]],'#1a2430','#46607a');x.fillStyle='#2a3a4c';x.fillRect(X,Y-8,4,18);
for(const k of[-2,4])x.fillStyle='#2e3e50',x.fillRect(X-5,Y+k,10,1);
x.fillStyle=NEG;x.beginPath();x.arc(X,Y-11,5.4,0,6.283);x.fill();x.fillStyle='#4a7a9a';x.beginPath();x.arc(X,Y-11,4.6,0,6.283);x.fill();x.fillStyle=V3;x.beginPath();x.arc(X+Math.cos(a)*1.6,Y-11+Math.sin(a)*1.6,2.4,0,6.283);x.fill();x.fillStyle=VB;x.fillRect(X+Math.cos(a)*2-.6,Y-11+Math.sin(a)*2-.6,1.2,1.2);
pools.push([X,Y-11,46,'#c8e8ff',.5],[X,Y-11,16,VB,.6]);
for(let i=0;i<22;i++){const px=rnd()*W,py=rnd()*H,r=1+rnd()*3;x.fillStyle='#1c2836';x.beginPath();x.ellipse(px,py,r,r*.7,rnd()*3,0,6.283);x.fill();x.fillStyle='#4a6a88';x.fillRect(px-r*.4,py-r*.5,r*.6,.5)}
light(x,W,H,pools,.45);return c}
function tempanos(s){const rnd=rngE(s*131+11*17+5),[c,x]=cv2(W,H),pools=[];fondoEsp(x,rnd,ESP_EXTRA[11].neb);
for(let i=0;i<5;i++)bruma(x,rnd()*W,30+rnd()*(H-60),120+rnd()*80,'150,180,210',.1,.22);
const tem=[];for(let i=0;i<40&&tem.length<15;i++){const X=rnd()*W,Y=rnd()*H,sz=tem.length<4?16+rnd()*16:5+rnd()*9;if(Math.hypot(X-W/2,(Y-H/2)*1.6)<110&&sz>12)continue;tem.push([X,Y,sz])}
for(const[X,Y,sz]of tem){const n=6+(rnd()*3|0),pts=[];for(let k=0;k<n;k++){const an=k/n*6.283+rnd()*.3,r=sz*(.65+rnd()*.35);pts.push([X+Math.cos(an)*r,Y+Math.sin(an)*r*.72])}
siluetaE(x,pts,'#131b25','#2e4256');x.fillStyle='#1b2734';x.beginPath();pts.forEach(([a,b],k)=>k?x.lineTo(X+(a-X)*.6-sz*.08,Y+(b-Y)*.6-sz*.12):x.moveTo(X+(a-X)*.6-sz*.08,Y+(b-Y)*.6-sz*.12));x.closePath();x.fill();
x.strokeStyle='#7a9ab8';alfa(x,.55,()=>{x.lineWidth=.6;x.beginPath();const k0=(n*.55)|0;x.moveTo(pts[k0][0],pts[k0][1]);for(let k=k0+1;k<n;k++)x.lineTo(pts[k][0],pts[k][1]);x.stroke()});
for(let k=0;k<sz/3;k++){x.fillStyle='#a8c4dc';alfa(x,.5,()=>x.fillRect(X+(rnd()-.6)*sz*.8,Y+(rnd()-.6)*sz*.5,.6,.6))}if(sz>14)pools.push([X,Y,sz*1.3,'#bfe8ff',.1])}
const y0=40+rnd()*80,y1=H-40-rnd()*80,yb=t=>y0+(y1-y0)*t+Math.sin(t*6+s)*14;
x.setLineDash([1,3]);x.strokeStyle='#5a4a2a';x.lineWidth=.5;x.beginPath();for(let t=0;t<=1;t+=.02)x[t?'lineTo':'moveTo'](30+t*(W-60),yb(t));x.stroke();x.setLineDash([]);
for(let k=0;k<9;k++){const t=k/8,X=30+t*(W-60),Y=yb(t);x.fillStyle=NEG;x.fillRect(X-2.5,Y-2.5,5,5);x.fillStyle='#3a3c44';x.fillRect(X-2,Y-2,4,4);x.fillStyle=ORO3;x.fillRect(X-.6,Y-.6,1.2,1.2);pools.push([X,Y,14,ORO,.5])}
light(x,W,H,pools,.45);return c}
function catedral(s){const rnd=rngE(s*131+12*17+3),[c,x]=cv2(W,H),pools=[];fondoEsp(x,rnd,ESP_EXTRA[12].neb);
const izq=rnd()<.5,BX=izq?120:W-120,BY=H+6;
siluetaE(x,[[BX-150,BY],[BX-120,BY-34],[BX-60,BY-52],[BX+10,BY-58],[BX+80,BY-48],[BX+140,BY-26],[BX+160,BY]],'#0c0e16','#22263a');
const ag=[];for(let k=0;k<11;k++){const t=k/10,X=BX-104+t*208+(rnd()-.5)*10,h=22+Math.sin(t*3.14)*74+rnd()*16,w=5+rnd()*5;ag.push([X,BY-50+Math.abs(t-.5)*36,h,w])}
ag.sort((a,b)=>a[2]-b[2]);for(const[X,Y,h,w]of ag){x.fillStyle='#0e1422';x.beginPath();x.moveTo(X-w,Y);x.lineTo(X,Y-h);x.lineTo(X+w,Y);x.fill();x.fillStyle='#162036';x.beginPath();x.moveTo(X,Y);x.lineTo(X,Y-h);x.lineTo(X+w,Y);x.fill();
x.strokeStyle='#3a5a82';alfa(x,.55,()=>{x.lineWidth=.5;x.beginPath();x.moveTo(X-w,Y);x.lineTo(X,Y-h);x.stroke()});
if(rnd()<.7){const wy=Y-h*(.25+rnd()*.4),col=rnd()<.5?VN:VV;x.fillStyle=col;x.fillRect(X+1,wy,1,1.4);pools.push([X+1.5,wy,8,col,.35])}}
pools.push([BX,BY-60,80,VV,.16],[BX,BY-30,60,VN,.12]);
for(let i=0;i<12;i++){const X=rnd()*W,Y=rnd()*H*.75,sz=2+rnd()*4;x.save();x.translate(X,Y);x.rotate(rnd()*3);x.fillStyle='#16243a';x.beginPath();x.moveTo(0,-sz);x.lineTo(sz*.5,0);x.lineTo(0,sz);x.lineTo(-sz*.5,0);x.fill();x.restore();if(rnd()<.3){x.fillStyle=VB;x.fillRect(X,Y-sz*.5,.6,.6)}}
light(x,W,H,pools,.45);return c}
function espejos(s){const rnd=rngE(s*131+12*17+5),[c,x]=cv2(W,H),pools=[];fondoEsp(x,rnd,ESP_EXTRA[12].neb);
const ls=[];for(let g=0;g<60&&ls.length<7;g++){const X=40+rnd()*(W-80),Y=30+rnd()*(H-60);if(Math.hypot(X-W/2,(Y-H/2)*1.5)<110||ls.some(([a,b])=>Math.hypot(a-X,b-Y)<80))continue;ls.push([X,Y])}
ls.forEach(([X,Y],i)=>{const w=16+rnd()*34,h=6+rnd()*10,a=rnd()*3.14;
if(i<3){const b=a+(rnd()-.5)*.8,L=110+rnd()*60;x.save();x.translate(X,Y);x.rotate(b);['255,106,106','255,208,106','106,255,154','106,200,255','168,106,255'].forEach((col,k)=>{const gr=x.createLinearGradient(w/2,0,w/2+L,0);gr.addColorStop(0,`rgba(${col},.1)`);gr.addColorStop(1,`rgba(${col},0)`);x.fillStyle=gr;x.beginPath();x.moveTo(w/2,-1);x.lineTo(w/2+L,(k-2.5)*9);x.lineTo(w/2+L,(k-1.5)*9);x.lineTo(w/2,1);x.fill()});x.restore()}
x.save();x.translate(X,Y);x.rotate(a);x.transform(1,0,(rnd()-.5)*.8,1,0,0);
x.fillStyle=NEG;x.fillRect(-w/2-1,-h/2-1,w+2,h+2);x.fillStyle='#2a3a58';x.fillRect(-w/2,-h/2,w,h);const gr=x.createLinearGradient(-w/2,-h/2,w/2,h/2);gr.addColorStop(0,'#16223a');gr.addColorStop(.5,'#24365a');gr.addColorStop(1,'#121a30');x.fillStyle=gr;x.fillRect(-w/2+1,-h/2+1,w-2,h-2);
for(let k=0;k<5;k++){x.fillStyle=rnd()<.5?'#d8e0e8':'#8a96a6';x.fillRect(-w/2+1+rnd()*(w-2),-h/2+1+rnd()*(h-2),.6,.6)}
alfa(x,.18,()=>{x.fillStyle=VB;x.beginPath();x.moveTo(-w*.2,-h/2+1);x.lineTo(-w*.05,-h/2+1);x.lineTo(-w*.25,h/2-1);x.lineTo(-w*.4,h/2-1);x.fill()});
x.strokeStyle='#9ac8f0';alfa(x,.6,()=>{x.lineWidth=.5;x.beginPath();x.moveTo(-w/2,-h/2);x.lineTo(w/2,-h/2);x.stroke()});x.restore();pools.push([X,Y,w*.7,VN,.15])});
light(x,W,H,pools,.45);return c}
function anillos(s){const rnd=rngE(s*131+13*17+3),[c,x]=cv2(W,H),pools=[];fondoEsp(x,rnd,ESP_EXTRA[13].neb);
const dcha=rnd()<.5,CX=dcha?W-30:30,CY=H*.12+rnd()*30,inc=(dcha?-.32:.32)+(rnd()-.5)*.15;
const gr=x.createRadialGradient(CX,CY,0,CX,CY,110);gr.addColorStop(0,'rgba(199,155,255,.24)');gr.addColorStop(1,'rgba(199,155,255,0)');x.fillStyle=gr;x.beginPath();x.arc(CX,CY,110,0,6.283);x.fill();
x.fillStyle='#16121e';x.beginPath();x.arc(CX,CY,30,0,6.283);x.fill();x.strokeStyle='#3a3050';x.lineWidth=1;x.stroke();for(let k=0;k<10;k++){const t=k/10*6.283;cristal(x,CX+Math.cos(t)*16,CY+Math.sin(t)*16,3,6,k%2?V6:V2,'#3a2c66',false)}pools.push([CX,CY,40,VV,.5]);
for(const[R,e]of[[90,.5],[180,.42],[290,.38],[420,.34],[560,.3]]){x.save();x.translate(CX,CY);x.rotate(inc);x.strokeStyle='#1c1830';x.lineWidth=5;x.beginPath();x.ellipse(0,0,R,R*e,0,0,6.283);x.stroke();
x.strokeStyle='#332a58';x.lineWidth=.5;x.beginPath();x.ellipse(0,0,R-2,(R-2)*e,0,0,6.283);x.stroke();x.beginPath();x.ellipse(0,0,R+2,(R+2)*e,0,0,6.283);x.stroke();
const n=R/5|0;for(let k=0;k<n;k++){const t=k/n*6.283,gx=Math.cos(t)*R,gy=Math.sin(t)*R*e;x.fillStyle=k%9===0?VV:'#5a4a90';x.fillRect(gx-.4,gy-.4,k%3?.8:1.2,.8);if(k%11===0)glifo(x,gx,gy-.5,1.4,rnd,'#a88ae8',.55)}x.restore()}
for(let i=0;i<8;i++){const R=[180,290,420][i%3],e=[.42,.38,.34][i%3],t=rnd()*6.283,ux=Math.cos(t)*R,uy=Math.sin(t)*R*e,gx=CX+ux*Math.cos(inc)-uy*Math.sin(inc),gy=CY+ux*Math.sin(inc)+uy*Math.cos(inc);if(gx>0&&gx<W&&gy>0&&gy<H)pools.push([gx,gy,18,VV,.35])}
light(x,W,H,pools,.45);return c}
function rioMemorias(s){const rnd=rngE(s*131+13*17+5),[c,x]=cv2(W,H),pools=[];fondoEsp(x,rnd,ESP_EXTRA[13].neb);
const y0=rnd()*H*.35,y1=H*.65+rnd()*H*.35,cy1=y0+H*.7,yr=t=>{const u=1-t;return u*u*y0+2*u*t*cy1+t*t*y1};
for(const[lw,col,al]of[[70,'106,90,160',.05],[40,'140,110,220',.05],[16,'199,155,255',.06],[4,'232,220,255',.08]]){x.strokeStyle=`rgba(${col},${al})`;x.lineWidth=lw;x.lineCap='round';x.beginPath();for(let t=-.05;t<=1.05;t+=.02)x[t>-.05?'lineTo':'moveTo'](t*W,yr(t));x.stroke()}x.lineCap='butt';
for(let i=0;i<1100;i++){const t=rnd(),X=t*W,Y=yr(t)+(rnd()+rnd()-1)*34;x.fillStyle=rnd()<.6?'#3a2c66':rnd()<.5?'#6a5aa0':'#c79bff';alfa(x,.55,()=>x.fillRect(X,Y,.6+rnd()*1.8,.5))}
for(let i=0;i<8;i++){const t=(i+.5)/8+(rnd()-.5)*.05,X=t*W,Y=yr(t)+(rnd()-.5)*44;if(Math.hypot(X-W/2,Y-H/2)<55)continue;const w=11+rnd()*9,h=w*1.35;
x.save();x.translate(X,Y);x.rotate((rnd()-.5)*1.4);x.fillStyle=NEG;x.fillRect(-w/2-1,-h/2-1,w+2,h+2);x.fillStyle='#1e1a36';x.fillRect(-w/2,-h/2,w,h);x.fillStyle='#2a2448';x.fillRect(-w/2,-h/2,w/2,h);x.fillStyle='#8a7ac8';x.fillRect(-w/2,-h/2,w,.6);
x.strokeStyle='#7a6ab0';x.lineWidth=.5;for(let k=3;k<h-2;k+=2.6){x.beginPath();x.moveTo(-w/2+2,-h/2+k);x.lineTo(-w/2+2+(w-4)*(.4+rnd()*.6),-h/2+k);x.stroke()}
if(rnd()<.4){x.fillStyle='#d8c8ff';alfa(x,.7,()=>{x.beginPath();x.moveTo(-4,2.5);x.lineTo(4,0);x.lineTo(-4,-2.5);x.lineTo(-2,0);x.fill()})}x.restore();pools.push([X,Y,22,VV,.4])}
light(x,W,H,pools,.45);return c}
const ESP=[[11,'Los Bancos de niebla',[faroLejos,'El Faro a lo lejos','Una torre de hielo con su lente en una esquina; el haz pálido cruza la sala entre bancos de niebla.'],[tempanos,'Témpanos y boyas','Bloques de hielo a la deriva y la fila de boyas doradas que va dejando la expedición de Venn.']],
[12,'Las Salas de Cristal',[catedral,'La catedral de cristal','Las Salas vistas desde fuera: un islote con agujas de cristal y ventanas que brillan, asomando por abajo.'],[espejos,'Los espejos','Losas de espejo flotando que reflejan las estrellas y parten la luz en arcos iris muy tenues.']],
[13,'El Archivo',[anillos,'Los anillos de glifos','Anillos enormes cubiertos de glifos que giran alrededor del corazón del Archivo, en una esquina.'],[rioMemorias,'El río de memorias','Una corriente violeta cruza la sala arrastrando tablillas de cristal grabadas; en algunas se ve una nave antigua.']]];
ESP.forEach(([n,nom,A,B],i)=>ESCENARIOS.push({camp:'velo',tipo:'espacio',id:'esp'+(i+1),n:'Sector '+(i+1)+' · '+nom,
rol:`Combates en el espacio del sector ${i+1} (emboscadas de la expedición, restos y la corbeta de Venn). Hoy: el estilo ${n} de siempre.`,
actual:s=>escenaEspacio(n,'emboscada',s),
alts:{a:{n:A[1],d:A[2],f:A[0]},b:{n:B[1],d:B[2],f:B[0]}}}));
})();

(()=>{
const O='#07080a',TAU=6.283;
const rc=(x,X,Y,w,h,c)=>{x.fillStyle=c;x.fillRect(X,Y,w,h)};
const ci=(x,X,Y,r,c)=>{x.fillStyle=c;x.beginPath();x.arc(X,Y,r,0,TAU);x.fill()};
const el=(x,X,Y,rx,ry,c,a=0)=>{x.fillStyle=c;x.beginPath();x.ellipse(X,Y,rx,ry,a,0,TAU);x.fill()};
const ln=(x,x1,y1,x2,y2,w,c)=>{x.strokeStyle=c;x.lineWidth=w;x.beginPath();x.moveTo(x1,y1);x.lineTo(x2,y2);x.stroke()};
function glifo(x,X,Y,w,h,col,rnd,fondo=K2){rc(x,X,Y,w,h,col);const t=rnd()*4|0;x.fillStyle=fondo;
if(t===0)x.fillRect(X+w/2-.3,Y+.7,.6,h-1.4);else if(t===1){x.fillRect(X+.7,Y+h/2-.3,w-1.4,.6);x.fillRect(X+w/2-.3,Y+.7,.6,h/2)}
else if(t===2){x.fillRect(X+.7,Y+.7,.6,h-1.4);x.fillRect(X+w-1.3,Y+.7,.6,h-1.4)}else{x.fillRect(X+w/2-.6,Y+h/2-.6,1.2,1.2)}}
const libre=(X,Y,m=0)=>!(Math.hypot(X-W/2,Y-H/2)<95+m||(Math.abs(X-W/2)<70+m&&(Y<70+m||Y>H-70-m))||(Math.abs(Y-H/2)<45+m&&(X<70+m||X>W-70-m)));
function cub(p,s,sal,o){const rnd=rngE(s*977+sal),[c,x]=cv2(W,H),pools=[];
o.suelo?o.suelo(x,p,rnd,pools):sueloE(x,p,rnd);o.deco(x,p,rnd,pools);paredesE(x,p);puertasE(x,p);if(o.lamp!==false)lamparasE(x,p,pools);
if(o.encima)o.encima(x,p,rnd,pools);light(x,W,H,pools,o.vig??.6);return c}
function losas(x,p,rnd,T,f){for(let j=WTE;j<H-WTE;j+=T)for(let i=WTE;i<W-WTE;i+=T){rc(x,i,j,T,T,p.s[rnd()*p.s.length|0]);
rc(x,i,j,T,.5,p.brillo);rc(x,i,j,.5,T,p.brillo);rc(x,i,j+T-.5,T,.5,p.junta);rc(x,i+T-.5,j,.5,T,p.junta);if(f)f(i,j,T)}}
const baraja=(a,rnd)=>{for(let i=a.length-1;i>0;i--){const j=rnd()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
function polvo(x,rnd,n,col,a=.3){for(let k=0;k<n;k++)alfa(x,a,()=>{x.fillStyle=col;x.fillRect(WTE+rnd()*(W-2*WTE),WTE+rnd()*(H-2*WTE),2+rnd()*10,.5)})}

const PH={s:['#383c44','#343840','#30343b'],junta:'#1a1c22',brillo:'#4a505a',rem:'#5c626c',pared:'#20232a',pared2:'#2a2e36',tubo:'#464e5a',luz:'#ffe6b8',alerta:'#c9a227',acento:'#6cc8dc',caja:[AA1,AA2,'#4e545c'],mancha:'#14161a'};
function celulaH(x,X,Y,rnd,pools){rc(x,X-23,Y-23,46,46,O);rc(x,X-22,Y-22,44,44,PH.pared2);rc(x,X-22,Y-22,44,.6,PH.brillo);
for(const[a,b]of[[-19,-19],[16,-19],[-19,16],[16,16]]){rc(x,X+a,Y+b,3,3,PH.tubo);rc(x,X+a+1,Y+b+1,1,1,PH.rem)}
ci(x,X,Y,18,O);ci(x,X,Y,17,K2);x.strokeStyle=KO2;x.lineWidth=1.6;x.beginPath();x.arc(X,Y,14,0,TAU);x.stroke();
for(let k=0;k<12;k++){const a=k*TAU/12;if(rnd()<.8)glifo(x,X+Math.cos(a)*14-1.2,Y+Math.sin(a)*14-1.6,2.4,3.2,KO,rnd)}
ci(x,X,Y,8,K1);ci(x,X,Y,6,KO);ci(x,X,Y,3.4,KL);ci(x,X,Y,1.6,'#ffffff');
for(const a of[0,1.57,3.14,4.71])rc(x,X+Math.cos(a)*20-2,Y+Math.sin(a)*20-2,4,4,AAO);pools.push([X,Y,60,KO,.5],[X,Y,20,'#ffffff',.4])}
function canalH(x,x1,y1,x2,y2,pools){const hz=y1===y2,L=hz?x2-x1:y2-y1;
hz?(rc(x,x1,y1-6,L,12,O),rc(x,x1,y1-5,L,10,K2),rc(x,x1,y1-1.4,L,2.8,KO2),rc(x,x1,y1-.5,L,1,KL)):(rc(x,x1-6,y1,12,L,O),rc(x,x1-5,y1,10,L,K2),rc(x,x1-1.4,y1,2.8,L,KO2),rc(x,x1-.5,y1,1,L,KL));
for(let t=10;t<L-4;t+=26){hz?(rc(x,x1+t,y1-7,4,14,PH.tubo),rc(x,x1+t,y1-7,4,.6,PH.brillo)):(rc(x,x1-7,y1+t,14,4,PH.tubo),rc(x,x1-7,y1+t,.6,4,PH.brillo))}
for(let t=24;t<L;t+=52)pools.push(hz?[x1+t,y1,22,KO,.32]:[x1,y1+t,22,KO,.32])}
function banderaH(x,X){rc(x,X-.5,WTE-1,15,27,O);rc(x,X,WTE-1,14,25,'#2c3646');x.fillStyle='#2c3646';x.beginPath();x.moveTo(X,WTE+24);x.lineTo(X+7,WTE+29);x.lineTo(X+14,WTE+24);x.fill();
x.strokeStyle=AAO;x.lineWidth=1;x.beginPath();x.arc(X+7,WTE+10,3.6,0,TAU);x.stroke();rc(x,X+3,WTE+16,8,.8,AAO);rc(x,X+5,WTE+18.5,4,.8,AAO);rc(x,X,WTE-1,14,.8,'#9aa4b4')}
const insigniaA=s=>cub(PH,s,11,{deco(x,p,rnd,pools){
const yA=74+(rnd()*10|0),yB=H-74-(rnd()*10|0);canalH(x,WTE,yA,W-WTE,yA,pools);canalH(x,WTE,yB,W-WTE,yB,pools);
for(const Y of[yA-12,yA+11,yB-12,yB+11])for(let X=30;X<W-30;X+=14)alfa(x,.4,()=>rc(x,X,Y,7,1.2,p.alerta));
const izq=rnd()<.5;for(const[X,Y]of[[izq?78:W-78,H-120],[izq?W-78:78,120]]){celulaH(x,X,Y,rnd,pools);const lado=X<W/2?-1:1;
for(const d of[-8,8]){x.strokeStyle=O;x.lineWidth=3;x.beginPath();x.moveTo(X+lado*22,Y+d);x.quadraticCurveTo(X+lado*34,Y+d*2.4,lado<0?WTE:W-WTE,Y+d*1.6);x.stroke();x.strokeStyle='#2a2e36';x.lineWidth=2;x.stroke()}}
for(const[X,Y]of[[36,30],[W-106,30],[36,H-56],[W-106,H-56]]){if(rnd()<.2)continue;pilaE(x,X+rnd()*30,Y+(Y<H/2?0:4),rnd,p,2+(rnd()*2|0))}
for(const[X,Y]of[[180,30],[W-220,H-56]]){rc(x,X-1,Y-1,42,22,O);rc(x,X,Y,40,20,p.pared2);for(let k=0;k<6;k++){ci(x,X+5+k*6,Y+6,2.4,'#5a5040');ci(x,X+5+k*6,Y+6,1,AAO);ci(x,X+5+k*6,Y+14,2.4,'#5a5040');ci(x,X+5+k*6,Y+14,1,AAO)}}
consolaE(x,140,yA+18,p,KO,pools);consolaE(x,W-162,yB-30,p,KO,pools);
for(let k=0;k<5;k++){const X=60+rnd()*(W-120),Y=rnd()<.5?yA:yB;alfa(x,.5,()=>ln(x,X,Y+8,X+6+rnd()*14,Y+10+rnd()*8,.6,KO2))}},
encima(x,p,rnd,pools){
for(const X of[70,190,W-250,W-130]){rc(x,X-1,2,42,16,O);rc(x,X,3,40,14,K3);rc(x,X,3,40,.6,KO2);for(let k=0;k<6;k++)glifo(x,X+3+k*6.2,7,3,5,k%2?KO2:KO,rnd,K3);pools.push([X+20,12,20,KO,.25])}
for(const X of[W/2-90,W/2+70])banderaH(x,X)}});
const PH2={...PH,s:['#30343c','#2d3139','#2a2e35'],brillo:'#40464f',junta:'#181a20'};
function vitrinaH(x,X,Y,tipo,rnd,pools){rc(x,X-1,Y-1,30,42,O);rc(x,X,Y,28,40,PH.pared2);rc(x,X+2,Y+2,24,36,'#141a22');
if(tipo===0){x.strokeStyle=KO;x.lineWidth=2;x.beginPath();x.ellipse(X+14,Y+20,8,11,0,0,TAU);x.stroke();x.strokeStyle=KL;x.lineWidth=.6;x.stroke()}
else if(tipo===1){rc(x,X+7,Y+7,14,24,K3);rc(x,X+7,Y+7,14,.6,K4);for(let k=0;k<4;k++)glifo(x,X+11,Y+10+k*5,6,3.4,KO,rnd,K3)}
else{x.fillStyle=K4;x.beginPath();x.moveTo(X+9,Y+35);x.lineTo(X+10,Y+14);x.lineTo(X+14,Y+6);x.lineTo(X+18,Y+14);x.lineTo(X+19,Y+35);x.fill();rc(x,X+10,Y+14,2,20,'#4a4452');
for(const k of[16,24,31])rc(x,X+9.5,Y+k,9,1.6,KO);for(const d of[-4,0,4])rc(x,X+13.4+d,Y+3,1.2,5,K4);ci(x,X+14,Y+11,1.4,KL)}
alfa(x,.18,()=>{rc(x,X+2,Y+2,24,36,'#9fc4d8')});alfa(x,.5,()=>{ln(x,X+4,Y+6,X+10,Y+2,.8,'#cfe4f0');ln(x,X+4,Y+12,X+16,Y+2,.5,'#cfe4f0')});rc(x,X,Y,28,.6,PH.brillo);rc(x,X+2,Y+38,24,1,AAO);pools.push([X+14,Y+20,28,KL,.35])}
function mesaH(x,X,Y,rnd,pools){rc(x,X-1,Y-1,66,30,O);rc(x,X,Y,64,28,PH.pared2);rc(x,X+3,Y+3,58,22,'#0c1620');
for(let k=0;k<26;k++){x.fillStyle=k%5?'#4a8aa8':'#7fd8ff';x.fillRect(X+4+rnd()*56,Y+4+rnd()*20,.8,.8)}
x.strokeStyle='#4a8aa8';x.lineWidth=.4;alfa(x,.7,()=>{x.beginPath();x.arc(X+32,Y+14,8,0,TAU);x.stroke();ln(x,X+3,Y+14,X+61,Y+14,.3,'#2a5a70');ln(x,X+32,Y+3,X+32,Y+25,.3,'#2a5a70')});
ci(x,X+46+rnd()*8,Y+8+rnd()*8,1.4,KL);rc(x,X,Y,64,.6,PH.brillo);for(let k=0;k<5;k++)rc(x,X+6+k*12,Y+26,6,1,k%2?'#5cd48a':AAO);pools.push([X+32,Y+14,40,'#7fd8ff',.3])}
const insigniaB=s=>cub(PH2,s,23,{
suelo(x,p,rnd){losas(x,p,rnd,30,(i,j)=>{if(((i-WTE)/30+(j-WTE)/30)%2)alfa(x,.35,()=>rc(x,i,j,30,30,'#262a31'))});
const X=W/2,Y=H/2;alfa(x,.55,()=>{x.strokeStyle='#3e444e';x.lineWidth=7;x.beginPath();x.arc(X,Y,62,0,TAU);x.stroke()});alfa(x,.4,()=>{x.strokeStyle=AAO;x.lineWidth=.8;x.beginPath();x.arc(X,Y,66.5,0,TAU);x.stroke();x.beginPath();x.arc(X,Y,57.5,0,TAU);x.stroke()});
alfa(x,.35,()=>{x.fillStyle='#454b56';for(const d of[-1,1]){x.beginPath();x.moveTo(X+d*70,Y-4);x.lineTo(X+d*130,Y-14);x.lineTo(X+d*120,Y-2);x.lineTo(X+d*130,Y+8);x.lineTo(X+d*70,Y+4);x.fill()}
x.beginPath();for(let k=0;k<10;k++){const a=-1.571+k*.628,r=k%2?9:22;x.lineTo(X+Math.cos(a)*r,Y+Math.sin(a)*r)}x.fill()});
alfa(x,.35,()=>{x.strokeStyle=AAO;x.lineWidth=.8;x.strokeRect(WTE+14,WTE+14,W-2*WTE-28,H-2*WTE-28);x.strokeRect(WTE+17,WTE+17,W-2*WTE-34,H-2*WTE-34)});
for(const[a,b]of[[WTE,Y-70],[Y+70,H-WTE]]){alfa(x,.6,()=>rc(x,X-16,a,32,b-a,'#2a3442'));rc(x,X-16,a,.8,b-a,AAO);rc(x,X+15.2,a,.8,b-a,AAO)}},
deco(x,p,rnd,pools){const orden=[0,1,2].sort(()=>rnd()-.5);
vitrinaH(x,WTE+4,56,orden[0],rnd,pools);vitrinaH(x,WTE+4,H-102,orden[1],rnd,pools);vitrinaH(x,W-WTE-32,56,orden[2],rnd,pools);vitrinaH(x,W-WTE-32,H-102,(orden[0]+1)%3,rnd,pools);
mesaH(x,118+rnd()*20,H-70,rnd,pools);mesaH(x,W-182-rnd()*20,H-70,rnd,pools);
for(const X of[120,190,W-212,W-142])consolaE(x,X,48,p,'#7fd8ff',pools);
const sx=rnd()<.5?W/2-150:W/2+132;rc(x,sx-1,H/2-13,20,26,O);rc(x,sx,H/2-12,18,24,'#2a3442');rc(x,sx+2,H/2-10,14,16,'#3a4658');rc(x,sx,H/2-12,18,1,AAO);rc(x,sx+3,H/2+8,12,2,AAO);pools.push([sx+9,H/2,30,KL,.25])},
encima(x,p,rnd,pools){
for(const[X,w]of[[60,200],[W/2+50,200]]){rc(x,X-1,1,w+2,18,O);rc(x,X,2,w,16,'#060a10');for(let k=0;k<40;k++){x.fillStyle=['#ffffff','#9fb4c4','#5a6a7a'][k%3];x.fillRect(X+rnd()*w,3+rnd()*14,.6,.6)}
for(let k=40;k<w;k+=40)rc(x,X+k,2,2,16,PH.pared2);rc(x,X,2,w,.6,PH.brillo)}
const ax=rnd()<.5?140:W-140;x.save();x.beginPath();x.rect(60,2,W-120,16);x.clip();x.strokeStyle=KO2;x.lineWidth=1.4;x.beginPath();x.ellipse(ax,40,60,32,0,3.3,6.1);x.stroke();x.restore();pools.push([ax,12,40,KO,.3]);
for(const X of[30,W-44])banderaH(x,X)}});

const PE={s:['#27242d','#24212a','#212027'],junta:'#121016',brillo:'#37333f',rem:'#4a4030',pared:'#18161c',pared2:'#221f28',tubo:'#3a3442',luz:KL,alerta:KO2,acento:KO,caja:[K3,K4,'#3e3628'],mancha:'#0e0c12'};
function columnaE(x,X,Y,r,rota,rnd,pools){el(x,X+3,Y+4,r+2,r*.8+2,'#0a090d');const oct=k=>[X+Math.cos(k*.785+.39)*r,Y+Math.sin(k*.785+.39)*r];
x.fillStyle=O;x.beginPath();for(let k=0;k<8;k++){const[a,b]=oct(k);x.lineTo(a+Math.sign(a-X)*.7,b+Math.sign(b-Y)*.7)}x.fill();x.fillStyle=K3;x.beginPath();for(let k=0;k<8;k++)x.lineTo(...oct(k));x.fill();
x.strokeStyle=KO2;x.lineWidth=1.2;x.beginPath();for(let k=0;k<=8;k++)x.lineTo(X+Math.cos(k*.785+.39)*(r-2.5),Y+Math.sin(k*.785+.39)*(r-2.5));x.stroke();
ci(x,X-r*.25,Y-r*.25,r*.35,K4);
if(rota){ci(x,X,Y,r*.55,K1);for(let k=0;k<5;k++){const a=rnd()*TAU,d=r+4+rnd()*12;x.fillStyle=K3;x.beginPath();x.moveTo(X+Math.cos(a)*d,Y+Math.sin(a)*d);x.lineTo(X+Math.cos(a+.2)*(d+5),Y+Math.sin(a+.2)*(d+5));x.lineTo(X+Math.cos(a-.1)*(d+7),Y+Math.sin(a-.1)*(d+3));x.fill()}}
else{ci(x,X,Y,r*.35,KO2);ci(x,X,Y,r*.2,KL);pools.push([X,Y,r*2.4,KO,.3])}}
function bordeOroE(x,rnd,pools,apagados){rc(x,WTE-1,WTE-1,W-2*WTE+2,1.2,KO2);rc(x,WTE-1,H-WTE-.2,W-2*WTE+2,1.2,KO2);rc(x,WTE-1,WTE-1,1.2,H-2*WTE+2,KO2);rc(x,W-WTE-.2,WTE-1,1.2,H-2*WTE+2,KO2);
for(let X=40;X<W-40;X+=48){if(Math.abs(X-W/2)<52)continue;for(const Y of[3,H-17]){rc(x,X-1,Y-.5,30,15,O);rc(x,X,Y,28,14,K3);const vivo=rnd()>apagados;for(let k=0;k<4;k++)glifo(x,X+3+k*6.4,Y+4,3.4,6,vivo?KO:'#4a4030',rnd,K3);if(vivo)pools.push([X+14,Y+7,18,KL,.3])}}
for(let Y=40;Y<H-40;Y+=48){if(Math.abs(Y-H/2)<52)continue;for(const X of[3,W-17]){rc(x,X-.5,Y-1,15,30,O);rc(x,X,Y,14,28,K3);const vivo=rnd()>apagados;for(let k=0;k<4;k++)glifo(x,X+4,Y+3+k*6.4,6,3.4,vivo?KO:'#4a4030',rnd,K3);if(vivo)pools.push([X+7,Y+14,18,KL,.3])}}}
function sueloObs(x,p,rnd,T,f){losas(x,p,rnd,T,(i,j,t)=>{if(rnd()<.28)alfa(x,.09,()=>{x.fillStyle='#6a6080';x.beginPath();x.moveTo(i+4,j+t-4);x.lineTo(i+t*.55,j+4);x.lineTo(i+t*.55+3,j+4);x.lineTo(i+7,j+t-4);x.fill()});if(f)f(i,j,t)})}
const estacionA=s=>cub(PE,s,37,{lamp:false,vig:.75,
suelo(x,p,rnd,pools){sueloObs(x,p,rnd,40,(i,j,t)=>{if(rnd()<.18){glifo(x,i+t/2-2,j+t/2-3,4,6,KO2,rnd,p.s[0]);if(rnd()<.5)pools.push([i+t/2,j+t/2,14,KO,.25])}});
for(let X=WTE+40;X<W-WTE;X+=80)alfa(x,.4,()=>rc(x,X-.4,WTE,.8,H-2*WTE,KO2));for(let Y=WTE+40;Y<H-WTE;Y+=80)alfa(x,.4,()=>rc(x,WTE,Y-.4,W-2*WTE,.8,KO2));
const X=W/2,Y=H/2;alfa(x,.6,()=>{x.strokeStyle='#17151b';x.lineWidth=9;x.beginPath();x.arc(X,Y,92,0,TAU);x.stroke()});
alfa(x,.55,()=>{x.strokeStyle=KO2;x.lineWidth=.8;for(const r of[87,97,58]){x.beginPath();x.arc(X,Y,r,0,TAU);x.stroke()}});
for(let k=0;k<28;k++){const a=k*TAU/28;if(rnd()<.25)continue;alfa(x,.7,()=>glifo(x,X+Math.cos(a)*92-1.5,Y+Math.sin(a)*92-2,3,4,KO2,rnd,'#17151b'))}
for(let k=0;k<9;k++){const px=40+rnd()*(W-80),py=40+rnd()*(H-80);alfa(x,.16,()=>{el(x,px,py,20+rnd()*30,6+rnd()*8,'#6a6458',rnd()*.6-.3)})}
polvo(x,rnd,40,'#5a5448',.25)},
deco(x,p,rnd,pools){
const pos=[[110,96],[W-110,96],[110,H-96],[W-110,H-96],[205,60],[W-205,H-60]];
pos.forEach(([X,Y],k)=>{if(k>=4&&rnd()<.4)return;columnaE(x,X+(rnd()-.5)*10,Y+(rnd()-.5)*8,k>=4?9:13,rnd()<.3,rnd,pools)});
const[ax,ay]=rnd()<.5?[175,H-58]:[W-175,58];x.strokeStyle=O;x.lineWidth=4.6;x.beginPath();x.ellipse(ax,ay,26,9,.15,0,TAU);x.stroke();x.strokeStyle=KO2;x.lineWidth=3;x.stroke();x.strokeStyle=KL;x.lineWidth=.6;x.beginPath();x.ellipse(ax,ay,26,9,.15,3.4,5.4);x.stroke();
alfa(x,.3,()=>el(x,ax,ay+6,30,6,'#6a6458'));pools.push([ax,ay,30,KO,.3]);
for(const[X,Y]of[[WTE+2,WTE+2],[W-WTE-26,WTE+2],[WTE+2,H-WTE-26],[W-WTE-26,H-WTE-26]]){rc(x,X,Y,24,24,K1);rc(x,X+3,Y+3,18,18,'#0e0c12');x.strokeStyle=KO2;x.lineWidth=.8;x.strokeRect(X+1.5,Y+1.5,21,21)}},
encima(x,p,rnd,pools){bordeOroE(x,rnd,pools,.25)}});
const PE2={...PE,s:['#24212a','#211f27','#1e1c24'],brillo:'#332f3a'};
function hueco(x,X,Y,T,rnd,pools){rc(x,X,Y,T,T,'#141218');for(let k=4;k<T;k+=6){rc(x,X+k,Y,.8,T,'#2a2630');rc(x,X,Y+k,T,.8,'#2a2630')}
const vy=Y+6+rnd()*(T-12);rc(x,X,vy-1.2,T,2.4,'#4a3a20');rc(x,X,vy-.4,T,.8,KO2);if(rnd()<.5){rc(x,X+T*.3,Y,2,T,'#2a3038')}
rc(x,X,Y,T,1.4,'#0a090d');rc(x,X,Y,1.4,T,'#0a090d');rc(x,X,Y+T-.6,T,.6,'#3a3442');pools.push([X+T/2,vy,14,KO,.2])}
function panelCaidoE(x,X,Y,a,rnd){x.save();x.translate(X,Y);x.rotate(a);rc(x,-15,-8,30,16,O);rc(x,-14,-7,28,14,K3);for(let k=0;k<4;k++)glifo(x,-11+k*6.4,-3,3.4,6,rnd()<.7?KO2:'#4a4030',rnd,K3);rc(x,-14,-7,28,.6,KO2);
x.strokeStyle='#4a4450';x.lineWidth=.6;x.beginPath();x.moveTo(-14,-7);x.lineTo(-10,-2);x.lineTo(-14,3);x.stroke();x.restore()}
function ojoPintado(x,X,Y,r){alfa(x,.6,()=>{x.strokeStyle='#a83a2e';x.lineWidth=1.4;x.beginPath();x.ellipse(X,Y,r,r*.55,0,0,TAU);x.stroke();ci(x,X,Y,r*.3,'#c8402e');
ln(x,X+r*.8,Y-r*.6,X+r*1.5,Y-r*1.1,1,'#a83a2e');ln(x,X-r*1.1,Y+r*.7,X-r*1.5,Y+r*.9,1,'#a83a2e')})}
const estacionB=s=>cub(PE2,s,41,{vig:.7,
suelo(x,p,rnd,pools){const T=40,quitar=new Set();for(let k=0;k<7;k++){const i=(rnd()*15|0),j=(rnd()*8|0),X=WTE+i*T+T/2,Y=WTE+j*T+T/2;if(libre(X,Y,10))quitar.add(i+','+j)}
sueloObs(x,p,rnd,T,(i,j,t)=>{const k=((i-WTE)/T)+','+((j-WTE)/T);if(quitar.has(k))hueco(x,i,j,t,rnd,pools);else if(rnd()<.08)glifo(x,i+t/2-2,j+t/2-3,4,6,'#4a4030',rnd,p.s[0])});
for(let k=0;k<6;k++){const X=60+rnd()*(W-120),Y=60+rnd()*(H-120);alfa(x,.14,()=>{for(let q=0;q<3;q++)el(x,X+(rnd()-.5)*12,Y+(rnd()-.5)*6,4+rnd()*7,2+rnd()*3,'#0a0808',rnd())})}
for(let k=0;k<4;k++){const X=W/2-50+rnd()*100;alfa(x,.18,()=>{rc(x,X,H/2+40,1.4,H/2-60,'#4a4030');rc(x,X+6,H/2+40,1.4,H/2-60,'#4a4030')})}
polvo(x,rnd,30,'#4a4440',.25)},
deco(x,p,rnd,pools){const PP=PAL.pirata;
for(const[X,Y]of[[150,68],[W-150,H-68]]){for(let k=0;k<3;k++)panelCaidoE(x,X+(rnd()-.5)*14,Y-k*4+(rnd()-.5)*4,(rnd()-.5)*.5,rnd)}
for(let k=0;k<3;k++){const X=80+rnd()*(W-160),Y=50+rnd()*(H-100);if(libre(X,Y,20))panelCaidoE(x,X,Y,rnd()*3,rnd)}
for(const[X,Y]of[[38,38],[W-104,H-74]])pilaE(x,X,Y,rnd,PP,3+(rnd()*2|0));
for(const[X,Y]of[[W-70,64],[64,H-64]])for(let k=0;k<3;k++)bidonE(x,X+(k%2)*11-5,Y+(k>1?10:0),PP.caja[k%3],PP);
const cx=fx0=>fx0<W/2?200:W-200;const fx0=rnd()<.5?W-120:120,fy0=rnd()<.5?H-110:110;
for(let k=0;k<2;k++){const X=cx(fx0)-30+k*34,Y=fy0>H/2?H-62:44;rc(x,X-1,Y-1,26,14,O);rc(x,X,Y,24,12,k?'#4a3a2c':'#3a4038');rc(x,X+1,Y+1,7,10,'#5a4a38');for(let q=10;q<24;q+=4)rc(x,X+q,Y,.5,12,'#2a2420')}
{const X=cx(fx0)-34,Y=fy0>H/2?H-112:72;alfa(x,.85,()=>{x.fillStyle='#5a3a2a';x.beginPath();x.moveTo(X,Y);x.lineTo(X+60,Y-4);x.lineTo(X+64,Y+26);x.lineTo(X+4,Y+30);x.fill()});x.strokeStyle='#2a1a14';x.lineWidth=.6;x.beginPath();x.moveTo(X,Y);x.lineTo(X+64,Y+26);x.moveTo(X+60,Y-4);x.lineTo(X+4,Y+30);x.stroke()}
for(const[X,Y]of sitiosE(rnd,3)){if(!libre(X,Y,15))continue;rc(x,X-1,Y-1,24,16,O);rc(x,X,Y,22,14,PP.caja[rnd()*3|0]);rc(x,X+2,Y+2,18,10,'#120e0c');for(let q=0;q<4;q++){ci(x,X+5+q*4,Y+6+(q%2)*3,1.6,KO2);rc(x,X+4+q*4,Y+5+(q%2)*3,.8,.8,KL)}pools.push([X+11,Y+7,16,KO,.3])}
const fx=fx0,fy=fy0;braseroE(x,fx,fy,pools);for(const[a,b]of[[-16,6],[14,8],[0,-15]])rc(x,fx+a-5,fy+b-2,10,4,'#3a2a24');
for(let k=0;k<3;k++){const X=WTE+rnd()*(W-2*WTE),Y=rnd()<.5?WTE+30+rnd()*40:H-WTE-30-rnd()*40;x.strokeStyle=O;x.lineWidth=1.8;x.beginPath();x.moveTo(X,Y);x.bezierCurveTo(X+40,Y+20,X+60,Y-20,X+90+rnd()*40,Y+rnd()*10);x.stroke();x.strokeStyle='#6a3a2a';x.lineWidth=.8;x.stroke()}},
encima(x,p,rnd,pools){
rc(x,WTE-1,WTE-1,W-2*WTE+2,1,KO2);rc(x,WTE-1,H-WTE,W-2*WTE+2,1,KO2);
for(let X=40;X<W-40;X+=48){if(Math.abs(X-W/2)<52)continue;for(const Y of[3,H-17]){rc(x,X-1,Y-.5,30,15,O);if(rnd()<.7){rc(x,X,Y,28,14,'#0c0b0e');x.strokeStyle='#3a3442';x.lineWidth=.5;x.strokeRect(X+.5,Y+.5,27,13);ln(x,X+4,Y+3,X+10,Y+12,.5,'#2a2630')}
else{rc(x,X,Y,28,14,K3);for(let k=0;k<4;k++)glifo(x,X+3+k*6.4,Y+4,3.4,6,KO,rnd,K3);pools.push([X+14,Y+7,18,KL,.3])}}}
for(const[X,Y]of[[W/2-110,10],[W/2+110,H-10]])ojoPintado(x,X,Y,5);ojoPintado(x,rnd()<.5?90:W-90,H/2+70,9);
for(const[X,Y]of[[WTE+6,WTE+6],[W-WTE-6,WTE+6],[WTE+6,H-WTE-6],[W-WTE-6,H-WTE-6]]){rc(x,X-2,Y-2,4,4,'#ff5a3a');pools.push([X,Y,44,'#ff5a3a',.3])}}});

const PC={s:['#232127','#211f25','#1e1c22'],junta:'#0e0d11',brillo:'#312e36',rem:'#3c3744',pared:'#121115',pared2:'#1b1a1f',tubo:'#2a2730',luz:'#ffe2a0',alerta:CNO,acento:KL,caja:[CN2,CN3,'#2e2a24'],mancha:'#0a090c'};
function marcaE(x,X,Y,s,pools,f=.45){ci(x,X-s,Y,s*.55+.3,'#4a3a18');ci(x,X+s,Y,s*.55+.3,'#4a3a18');ci(x,X-s,Y,s*.4,KL);ci(x,X+s,Y,s*.4,KL);if(pools)pools.push([X,Y,s*7,KL,f])}
function jaulaC(x,X,Y,w,h,abajo,dentro,rnd,pools){rc(x,X-1,Y-1,w+2,h+2,O);rc(x,X,Y,w,h,'#0e0d11');
if(dentro===0){el(x,X+w/2,Y+h/2+2,6,4,'#3a2c44');ci(x,X+w/2,Y+h/2-3,3.2,'#c8a888');rc(x,X+w/2-3.4,Y+h/2-6.4,6.8,2,'#c8324e')}
else if(dentro===1){rc(x,X+w/2-6,Y+h/2-4,12,8,AA2);rc(x,X+w/2-6,Y+h/2-4,12,.6,AA1);ci(x,X+w/2,Y+h/2,1.6,'#2a3038');rc(x,X+w/2-10,Y+h/2-1,4,2,AA3);rc(x,X+w/2+6,Y+h/2-1,4,2,AA3)}
else if(dentro===2){x.fillStyle='#7ddcf7';x.beginPath();x.moveTo(X+w/2,Y+h/2-8);x.lineTo(X+w/2+5,Y+h/2);x.lineTo(X+w/2,Y+h/2+8);x.lineTo(X+w/2-5,Y+h/2);x.fill();pools.push([X+w/2,Y+h/2,24,'#7ddcf7',.35])}
else{el(x,X+w/2,Y+h/2,5,6.4,'#6a5a48');el(x,X+w/2-1.6,Y+h/2-2,1.6,2.2,'#8a7a62');pools.push([X+w/2,Y+h/2,16,'#b07bff',.3])}
for(let k=3;k<w;k+=5){rc(x,X+k,Y,1.2,h,KO2);rc(x,X+k,Y,.4,h,KL)}rc(x,X,abajo?Y:Y+h-2,w,2,KO2);rc(x,X,abajo?Y+h-1:Y,w,1,CN3)}
function redC(x,X,Y,r,rnd){alfa(x,.85,()=>{x.strokeStyle=KO2;x.lineWidth=.6;for(let k=0;k<4;k++){x.beginPath();x.ellipse(X,Y,r-k*2.2,(r-k*2.2)*.6,rnd()*.4,0,TAU);x.stroke()}
for(let k=0;k<8;k++){const a=k*.785;ln(x,X,Y,X+Math.cos(a)*r,Y+Math.sin(a)*r*.6,.4,KO2)}});for(let k=0;k<6;k++){const a=k*1.05;ci(x,X+Math.cos(a)*r,Y+Math.sin(a)*r*.6,.8,'#5a5040')}}
const cazadoraA=s=>cub(PC,s,53,{vig:.7,
suelo(x,p,rnd,pools){
losas(x,p,rnd,24,(i,j,t)=>{if(((i-WTE)/24+(j-WTE)/24)%2)alfa(x,.4,()=>rc(x,i+2,j+2,t-4,t-4,'#1c1a20'));alfa(x,.18,()=>{rc(x,i,j+t-.6,t,.6,KO2)})});
for(const Y of[H/2-108,H/2+106]){rc(x,WTE,Y,W-2*WTE,2,O);rc(x,WTE,Y+.4,W-2*WTE,1.2,'#3a3442');rc(x,WTE,Y+.4,W-2*WTE,.4,'#6a6070')}
for(const X of[W/2-150,W/2+150]){alfa(x,.3,()=>{x.strokeStyle=KO2;x.lineWidth=1.6;for(const d of[-9,9]){x.beginPath();x.arc(X+d,H/2,6,0,TAU);x.stroke()}});alfa(x,.18,()=>{ci(x,X-9,H/2,3,KO);ci(x,X+9,H/2,3,KO)})}},
deco(x,p,rnd,pools){
const cont=baraja([0,1,2,3,0,1,2,3],rnd);let n=0;
for(const abajo of[0,1]){const Y=abajo?H-WTE-41:WTE+1;for(const[a,b]of[[30,W/2-46],[W/2+46,W-30]]){let X=a;while(X<b-30){const w=Math.min(b-X,[44,56,70][rnd()*3|0]);if(w<30)break;
if(rnd()<.62){jaulaC(x,X,Y,w-4,40,abajo,cont[n++%8],rnd,pools);pools.push([X+w/2,Y+20,30,KL,.22])}else if(rnd()<.5){rc(x,X,Y,w-4,40,'#16151a');rc(x,X,abajo?Y:Y+38,w-4,2,KO2);for(let k=3;k<12;k+=5)rc(x,X+k,Y,1.2,40,KO2)}
else{for(let k=8;k<w-8;k+=12){const gy=abajo?H-WTE-14:WTE+6;rc(x,X+k,abajo?gy:WTE,.8,8,'#4a4450');x.strokeStyle=KO2;x.lineWidth=.8;x.beginPath();x.arc(X+k+.4,abajo?gy:gy+8,2.4,0,3.14,!abajo);x.stroke()}}X+=w}}}
for(const[X,Y]of[[130,H/2-50],[W-130,H/2+50],[W-150,H/2-60]])if(rnd()<.85)redC(x,X+(rnd()-.5)*20,Y,10+rnd()*5,rnd);
for(const[X,Y]of[[90,H/2+56],[W-90,H/2-56]]){for(let k=0;k<12;k++){x.strokeStyle=k%2?'#5a5040':'#3a3442';x.lineWidth=1.2;x.beginPath();x.ellipse(X+k*3.2,Y+Math.sin(k*.8)*2,1.8,1.1,0,0,TAU);x.stroke()}ci(x,X+40,Y,2.4,KO2)}
for(const[X,Y]of[[W/2-160,H/2+70],[W/2+128,H/2-82]]){rc(x,X-1,Y-1,34,12,O);rc(x,X,Y,32,10,CN2);for(let k=0;k<3;k++){rc(x,X+2,Y+2+k*3,28,1.2,'#4a4450');rc(x,X+26,Y+1.6+k*3,4,2,KO)}}},
encima(x,p,rnd,pools){
for(const[X,Y]of LOCKS){const hz=X===W/2;marcaE(x,hz?X:X,hz?(Y<H/2?Y-9:Y+9):Y-36,2.2,pools,.35)}
for(const X of[200,W-200])marcaE(x,X,10,2.6,pools,.35)}});
const PC2={...PC,s:['#2a282f','#27252c','#242229'],brillo:'#36333c'};
const cazadoraB=s=>cub(PC2,s,59,{lamp:false,vig:.9,
suelo(x,p,rnd,pools){rc(x,WTE,WTE,W-2*WTE,H-2*WTE,p.s[0]);
const dir=rnd()<.5?1:-1;for(let j=WTE;j<H-WTE;j+=12)for(let i=WTE-24;i<W-WTE;i+=16){const o=((j-WTE)/12|0)%2?8:0,X=i+o,Y=j;
x.fillStyle=p.s[rnd()*3|0];x.beginPath();x.moveTo(X,Y);x.lineTo(X+dir*8,Y+6);x.lineTo(X,Y+12);x.lineTo(X+16,Y+12);x.lineTo(X+16+dir*8,Y+6);x.lineTo(X+16,Y);x.fill();
x.strokeStyle=p.junta;x.lineWidth=.5;x.beginPath();x.moveTo(X,Y);x.lineTo(X+dir*8,Y+6);x.lineTo(X,Y+12);x.stroke();alfa(x,.6,()=>{x.strokeStyle=p.brillo;x.beginPath();x.moveTo(X+1,Y+.5);x.lineTo(X+dir*8+1,Y+6);x.stroke()})}
for(let X=WTE+30;X<W-WTE-30;X+=26){if(Math.abs(X-W/2)<30)continue;alfa(x,.4,()=>{x.strokeStyle=KO2;x.lineWidth=1.2;x.beginPath();x.moveTo(X-dir*3,H/2-4);x.lineTo(X+dir*3,H/2);x.lineTo(X-dir*3,H/2+4);x.stroke()})}
polvo(x,rnd,20,'#3a3442',.3);x.cdir=dir},
deco(x,p,rnd,pools){const dir=x.cdir;
for(const[X,Y,a0]of[[WTE,WTE,0],[W-WTE,WTE,1.571],[W-WTE,H-WTE,3.142],[WTE,H-WTE,4.712]]){x.fillStyle=O;x.beginPath();x.moveTo(X,Y);x.arc(X,Y,58,a0,a0+1.571);x.fill();x.fillStyle=CN1;x.beginPath();x.moveTo(X,Y);x.arc(X,Y,56,a0,a0+1.571);x.fill();
x.strokeStyle=CN3;x.lineWidth=.6;for(const r of[44,30]){x.beginPath();x.arc(X,Y,r,a0+.1,a0+1.47);x.stroke()}x.strokeStyle=KO2;x.lineWidth=.8;x.beginPath();x.arc(X,Y,53,a0+.12,a0+1.45);x.stroke();marcaE(x,X+Math.cos(a0+.785)*38,Y+Math.sin(a0+.785)*38,1.6,pools,.4)}
const xs=[100,170,240,W-240,W-170,W-100];
for(const s of[1,-1]){const Y0=s>0?WTE:H-WTE;
for(let k=0;k<xs.length-1;k++){if(k===2)continue;const X=(xs[k]+xs[k+1])/2;if(rnd()<.25){rc(x,X-12,s>0?Y0:Y0-10,24,10,'#141317');continue}
el(x,X,Y0+s*12,13,9,O);el(x,X,Y0+s*12,12,8,CN2);el(x,X,Y0+s*11,9,5,'#3a3442');el(x,X-2,Y0+s*10,4,2,'#4a4652');x.strokeStyle=KO2;x.lineWidth=.6;x.beginPath();x.ellipse(X,Y0+s*12,12,8,0,0,TAU);x.stroke();ci(x,X+9,Y0+s*12,.9,KL);pools.push([X,Y0+s*12,18,KL,.25])}
for(const X of xs){const prof=34+rnd()*8;x.fillStyle=O;x.beginPath();x.moveTo(X-10,Y0);x.quadraticCurveTo(X,Y0+s*(prof+3),X+10,Y0);x.fill();x.fillStyle=CN2;x.beginPath();x.moveTo(X-8,Y0);x.quadraticCurveTo(X,Y0+s*prof,X+8,Y0);x.fill();
x.strokeStyle=CN3;x.lineWidth=.8;x.beginPath();x.moveTo(X-6,Y0);x.quadraticCurveTo(X-1,Y0+s*(prof-4),X+5,Y0);x.stroke();marcaE(x,X,Y0+s*(prof*.42),1.5,pools,.45)}}
const cx=W/2+dir*175,cy=H/2+(rnd()<.5?-1:1)*(40+rnd()*20);el(x,cx+2,cy+4,15,8,'#08070a');ci(x,cx,cy,13,O);ci(x,cx,cy,12,CN1);x.strokeStyle=KO2;x.lineWidth=.8;x.beginPath();x.arc(cx,cy,9,0,TAU);x.stroke();
marcaE(x,cx,cy,3,null);pools.push([cx,cy,60,KL,.5]);alfa(x,.3,()=>{x.strokeStyle=KL;x.lineWidth=.5;for(const r of[17,22,27]){x.beginPath();x.arc(cx,cy,r,-.6,.6);x.stroke();x.beginPath();x.arc(cx,cy,r,2.54,3.74);x.stroke()}});
const px=W/2-dir*190;for(const Y of[H/2-70,H/2+52]){for(let k=0;k<2;k++){const X=px+k*24-12;rc(x,X-1,Y-1,20,18,O);rc(x,X,Y,18,16,CN2);rc(x,X+2,Y+2,14,9,CN3);rc(x,X,Y,18,.6,KO2)}}
{const X=W/2+dir*150-16,Y=H/2+(cy<H/2?55:-70);rc(x,X-1,Y-1,34,14,O);rc(x,X,Y,32,12,CN2);for(let k=0;k<3;k++){rc(x,X+2,Y+2+k*3.4,28,1.2,'#4a4450');rc(x,X+26,Y+1.6+k*3.4,4,2,KO)}}
for(const[X,Y]of[[W/2-dir*120,H/2+(rnd()<.5?-75:75)]])redC(x,X,Y,9,rnd)},
encima(x,p,rnd,pools){
for(let X=90;X<W-80;X+=36){if(Math.abs(X-W/2)<50)continue;marcaE(x,X,9,1.2,pools,.3);marcaE(x,X,H-9,1.2,pools,.3)}
for(let Y=90;Y<H-80;Y+=36){if(Math.abs(Y-H/2)<50)continue;marcaE(x,9,Y,1.2,pools,.3);marcaE(x,W-9,Y,1.2,pools,.3)}}});

function terreno(x,rp,rnd,fr=1){const s0=rnd()*10;pixR(x,0,0,W,H,(X,Y,I,J)=>{const n=Math.sin(X*.035*fr+s0)*Math.cos(Y*.05*fr)+Math.sin((X+Y)*.014+s0)*.8+Math.sin(X*.2+Y*.12)*.22+Math.sin(X*.8+Y*.33)*Math.sin(Y*.7-X*.3)*.1;
const v=(n+2)/4*4;let k=v|0;if(dith(I,J,v-k))k++;return rp[Math.max(0,Math.min(4,k))]})}
function arbolJ(x,X,Y,r,rnd,pools,seco){el(x,X+r*.3,Y+r*.35,r*1.05,r*.8,'#0c140f');const cs=seco?['#3a3424','#4a4230','#5a5038']:['#1e3a30','#28483a','#345a48'];
for(let k=0;k<9;k++){const a=rnd()*TAU,d=rnd()*r*.55;ci(x,X+Math.cos(a)*d,Y+Math.sin(a)*d,r*(.45+rnd()*.2),cs[0])}
for(let k=0;k<9;k++){const a=rnd()*TAU,d=rnd()*r*.45;ci(x,X+Math.cos(a)*d-r*.12,Y+Math.sin(a)*d-r*.12,r*(.3+rnd()*.15),cs[1])}
for(let k=0;k<7;k++){const a=rnd()*TAU,d=rnd()*r*.4;ci(x,X+Math.cos(a)*d-r*.25,Y+Math.sin(a)*d-r*.25,r*(.14+rnd()*.1),cs[2])}
if(!seco)for(let k=0;k<6;k++){const a=rnd()*TAU,d=r*(.3+rnd()*.5);ci(x,X+Math.cos(a)*d,Y+Math.sin(a)*d,1.2,KL);pools.push([X+Math.cos(a)*d,Y+Math.sin(a)*d,10,KL,.35])}
if(!seco)pools.push([X,Y,r*1.6,'#9affd0',.15])}
function florJ(x,X,Y,r,pools){for(let k=0;k<6;k++){const a=k*1.047;el(x,X+Math.cos(a)*r*.6,Y+Math.sin(a)*r*.6,r*.55,r*.28,'#d8d0b0',a)}
for(let k=0;k<6;k++){const a=k*1.047+.52;el(x,X+Math.cos(a)*r*.35,Y+Math.sin(a)*r*.35,r*.35,r*.18,KB,a)}ci(x,X,Y,r*.22,KO);pools.push([X,Y,r*4,KB,.4])}
const jardinA=s=>{const rnd=rngE(s*313+71),[c,x]=cv2(W,H),pools=[];
terreno(x,['#18261f','#1c2c24','#20322a','#25382f','#2a3e34'],rnd);
const X0=W/2,Y0=H/2,PIEDRA=['#3e3828','#433c2c','#4a4230'];
const banc=[[34,30,W/2-78,H/2-58],[W/2+44,30,W/2-78,H/2-58],[34,H/2+28,W/2-78,H/2-58],[W/2+44,H/2+28,W/2-78,H/2-58]];
for(const[a,b,w,h]of banc){alfa(x,.5,()=>rc(x,a,b,w,h,'#14201a'));for(let j=b+10;j<b+h-4;j+=14)for(let i=a+8;i<a+w-6;i+=9+rnd()*4){const v=rnd();if(v<.3)continue;
x.strokeStyle=v<.6?'#30584a':'#3a6656';x.lineWidth=.9;x.beginPath();x.moveTo(i,j);x.lineTo(i-1.6,j-4);x.moveTo(i,j);x.lineTo(i+1.6,j-4);x.moveTo(i,j);x.lineTo(i,j-5);x.stroke();if(v>.9){rc(x,i-.5,j-5.6,1,1,KL)}}
x.strokeStyle=O;x.lineWidth=3.4;x.strokeRect(a-2,b-2,w+4,h+4);x.strokeStyle='#5a8a98';x.lineWidth=2;x.strokeRect(a-2,b-2,w+4,h+4);x.strokeStyle='#bfe8f0';x.lineWidth=.5;alfa(x,.7,()=>x.strokeRect(a-2.5,b-2.5,w+5,h+5));
x.strokeStyle=KO2;x.lineWidth=.6;x.strokeRect(a-4.2,b-4.2,w+8.4,h+8.4);pools.push([a+w/2,b-2,50,'#9fe0ec',.18],[a+w/2,b+h+2,50,'#9fe0ec',.18])}
for(const[a,b,w,h]of[[X0-22,0,44,H],[0,Y0-15,W,30]]){rc(x,a,b,w,h,PIEDRA[1]);for(let k=0;k<(w>h?w:h);k+=12){const P=PIEDRA[rnd()*3|0];w>h?rc(x,a+k+.5,b+.5,11,h-1,P):rc(x,a+.5,b+k+.5,w-1,11,P)}
w>h?(rc(x,a,b,w,.8,KO2),rc(x,a,b+h-.8,w,.8,KO2)):(rc(x,a,b,.8,h,KO2),rc(x,a+w-.8,b,.8,h,KO2))}
ci(x,X0,Y0,74,'#2a2618');ci(x,X0,Y0,73,PIEDRA[0]);for(let r=72;r>20;r-=13)for(let a=0;a<TAU;a+=10/r){x.fillStyle=PIEDRA[rnd()*3|0];x.beginPath();x.arc(X0,Y0,r,a,a+9/r);x.arc(X0,Y0,r-12,a+9/r,a,true);x.fill()}
alfa(x,.5,()=>{x.strokeStyle=KO2;x.lineWidth=.8;for(const r of[72,46,20]){x.beginPath();x.arc(X0,Y0,r,0,TAU);x.stroke()}});
for(let k=0;k<16;k++){const a=k*TAU/16;alfa(x,.6,()=>glifo(x,X0+Math.cos(a)*59-1.5,Y0+Math.sin(a)*59-2,3,4,KO2,rnd,PIEDRA[0]))}
alfa(x,.55,()=>{x.fillStyle=KO2;x.beginPath();for(let k=0;k<12;k++){const a=-1.571+k*.524,r=k%2?7:16;x.lineTo(X0+Math.cos(a)*r,Y0+Math.sin(a)*r)}x.fill()});alfa(x,.5,()=>ci(x,X0,Y0,4,KO));pools.push([X0,Y0,70,KB,.18]);
for(const[a,b]of[[70,62],[W-70,62],[70,H-62],[W-70,H-62],[W/2-130,72],[W/2+130,H-72]])if(rnd()<.9)arbolJ(x,a+(rnd()-.5)*14,b+(rnd()-.5)*10,16+rnd()*7,rnd,pools,false);
for(const[a,b]of[[X0-30,22],[X0+30,22],[X0-30,H-22],[X0+30,H-22],[22,Y0-22],[22,Y0+22],[W-22,Y0-22],[W-22,Y0+22]]){ci(x,a,b,3.4,O);ci(x,a,b,2.8,K3);ci(x,a,b,1.6,KL);pools.push([a,b,26,KL,.35])}
pools.push([W/2,-40,260,KB,.16]);light(x,W,H,pools,.5);return c};
function raiz(x,X,Y,a,L,w,rnd,n=0){const X2=X+Math.cos(a)*L,Y2=Y+Math.sin(a)*L,cx=(X+X2)/2+(rnd()-.5)*L*.5,cy=(Y+Y2)/2+(rnd()-.5)*L*.5;
for(const[k,col]of[[1.5,'#0c0c08'],[1,'#3e3020'],[.45,'#6a5634']]){x.strokeStyle=col;x.lineCap='round';
for(let t=0;t<1;t+=.1){const P=u=>[(1-u)*(1-u)*X+2*(1-u)*u*cx+u*u*X2,(1-u)*(1-u)*Y+2*(1-u)*u*cy+u*u*Y2],[a1,b1]=P(t),[a2,b2]=P(t+.1);x.lineWidth=Math.max(.5,w*(1-t*.8)*k);x.beginPath();x.moveTo(a1,b1);x.lineTo(a2,b2);x.stroke()}}
x.lineCap='butt';if(n<2)for(let k=0;k<2;k++)if(rnd()<.7){const t=.3+rnd()*.5,u=t,px=(1-u)*(1-u)*X+2*(1-u)*u*cx+u*u*X2,py=(1-u)*(1-u)*Y+2*(1-u)*u*cy+u*u*Y2;raiz(x,px,py,a+(rnd()-.5)*1.6,L*.45,w*.5,rnd,n+1)}}
const jardinB=s=>{const rnd=rngE(s*313+97),[c,x]=cv2(W,H),pools=[];
terreno(x,['#161c16','#1a221a','#1e281e','#232e22','#283426'],rnd,1.4);
const T=44;for(let j=-10;j<H;j+=T)for(let i=-20+(((j+10)/T|0)%2)*22;i<W;i+=T){if(rnd()<.38)continue;const c0=['#24252a','#272830','#222328'][rnd()*3|0];
alfa(x,.7,()=>rc(x,i+1,j+1,T-2,T-2,c0));rc(x,i+1,j+1,T-2,.6,'#30313a');if(rnd()<.3)alfa(x,.5,()=>rc(x,i+1,j+T/2,T-2,.6,KO2));
if(rnd()<.35){x.strokeStyle='#131512';x.lineWidth=.6;x.beginPath();x.moveTo(i+rnd()*T,j+1);x.lineTo(i+T*.5+(rnd()-.5)*8,j+T*.5);x.lineTo(i+rnd()*T,j+T-1);x.stroke()}
if(rnd()<.6)alfa(x,.5,()=>{const cx0=i+(rnd()<.5?1:T-1),cy0=j+(rnd()<.5?1:T-1);for(let k=0;k<4;k++)ci(x,cx0+(rnd()-.5)*8,cy0+(rnd()-.5)*8,1.4+rnd()*2.2,k%2?'#2e4a2a':'#365834')})}
const ax=rnd()<.5?-10:W+10,ay=rnd()<.5?-10:H+10,ang=Math.atan2(H/2-ay,W/2-ax);
for(let k=0;k<7;k++)raiz(x,ax,ay,ang+(k-3)*.28+(rnd()-.5)*.1,150+rnd()*110,9,rnd);
const tx=ax+Math.cos(ang)*45,ty=ay+Math.sin(ang)*45;alfa(x,.5,()=>el(x,tx+10,ty+12,62,56,'#0c100a'));
for(let k=0;k<7;k++){const a=rnd()*TAU,d=rnd()*36;ci(x,tx+Math.cos(a)*d,ty+Math.sin(a)*d,34+rnd()*18,['#2a2a1c','#34321e','#3e3a22'][k%3])}
for(let k=0;k<16;k++){const a=rnd()*TAU,d=10+rnd()*50;ci(x,tx+Math.cos(a)*d-8,ty+Math.sin(a)*d-8,7+rnd()*9,['#4a4224','#5a4e2a','#6a5a30'][k%3])}
for(let k=0;k<10;k++){const a=ang+(rnd()-.5)*1.4,d=40+rnd()*70,X=ax+Math.cos(a)*d,Y=ay+Math.sin(a)*d;ci(x,X,Y,1.4,KL);pools.push([X,Y,12,KL,.35])}
for(let k=0;k<340;k++){const cerca=rnd()<.55,a=ang+(rnd()-.5)*1.6,d=cerca?60+rnd()*170:0,X=cerca?ax+Math.cos(a)*d:rnd()*W,Y=cerca?ay+Math.sin(a)*d:rnd()*H;
alfa(x,.75,()=>el(x,X,Y,1.4,.7,['#8a6a2a','#a8842e','#6a5022','#c9a24a'][rnd()*4|0],rnd()*3))}
const px=W-ax<W/2?110:W-110,py=H-ay<H/2?95:H-95;el(x,px,py,62,34,'#0c0c0a');el(x,px,py,60,32,'#3a3a40');el(x,px,py,56,29,'#0e1a1e');el(x,px-10,py-6,30,12,'#122428');
alfa(x,.6,()=>{x.strokeStyle=KO2;x.lineWidth=.6;x.beginPath();x.ellipse(px,py,58,30.5,0,0,TAU);x.stroke()});
for(let k=0;k<5;k++){const a=rnd()*TAU,d=rnd()*.7,X=px+Math.cos(a)*44*d,Y=py+Math.sin(a)*22*d;el(x,X,Y,5,3.4,'#1e3a26');florJ(x,X+1,Y-1,3+rnd()*1.6,pools)}
for(const[X,Y]of sitiosE(rnd,3)){if(Math.hypot(X-px,Y-py)<80||Math.hypot(X-ax,Y-ay)<110)continue;const a=rnd()*3.14,L=44+rnd()*20;x.save();x.translate(X,Y);x.rotate(a);rc(x,-L/2+2,-4,L,13,'#0a0c0a');
for(const[a0,a1]of[[-L/2,-4],[0,L/2]]){rc(x,a0,-6,a1-a0,12,K3);rc(x,a0,-6,a1-a0,2.4,K4);rc(x,a0,4,a1-a0,2,K1);for(let k=a0+5;k<a1-2;k+=9)rc(x,k,-6,1.4,12,KO2)}
alfa(x,.8,()=>{for(let k=0;k<6;k++)el(x,-L/2+rnd()*L,-6+rnd()*12,2+rnd()*2,1.4,'#3a6a40',rnd()*3)});x.restore()}
for(const[X,Y]of sitiosE(rnd,5))if(Math.hypot(X-ax,Y-ay)>120)florJ(x,X,Y,3.4+rnd()*2,pools);
for(let k=0;k<24;k++){const X=rnd()*W,Y=rnd()*H;rc(x,X,Y,.8,.8,KL);pools.push([X,Y,6,KL,.3])}
light(x,W,H,pools,.75);return c};

function espacio(s,sal,neb,dib,vig=.45){const rnd=rngE(s*131+sal),[c,x]=cv2(W,H),pools=[];
pixR(x,0,0,W,H,(X,Y,i,j)=>dith(i>>1,j>>1,Y/H*.8)?'#0a0d13':'#06080b');
nebulaE(x,W*.24+rnd()*60,H*.3+rnd()*40,W*.2,neb[0],rnd);nebulaE(x,W*.7-rnd()*60,H*.66,W*.24,neb[1],rnd);
for(let i=0;i<700;i++){const X=rnd()*W,Y=rnd()*H;x.fillStyle=['#2a3040','#4a5464','#8a96a6','#d8e0e8','#e8d0a0'][rnd()*5|0];x.fillRect((X*2|0)/2,(Y*2|0)/2,i%11===0?1:.5,i%11===0?1:.5)}
dib(x,rnd,pools);light(x,W,H,pools,vig);return c}
const NEB14=ESP_EXTRA[14].neb,NEB15=ESP_EXTRA[15].neb,NEB16=ESP_EXTRA[16].neb;
function crucero(x,X,Y,k,d,pools){const P=(a,b)=>[X+a*k*d,Y+b*k];siluetaE(x,[P(-40,0),P(-26,-7),P(20,-6),P(42,0),P(20,6),P(-26,7)],'#121820','#2a3644');siluetaE(x,[P(-12,-7),P(4,-12),P(12,-6)],'#141c26','#2a3644');siluetaE(x,[P(-12,7),P(4,12),P(12,6)],'#141c26','#2a3644');
x.fillStyle='#7fd8ff';for(let i=0;i<5;i++)x.fillRect(...P(-28+i*12,-.3),.6,.5);x.fillStyle='#ff6a4a';x.fillRect(...P(42,-.3),.7,.7);pools.push([...P(-42,0),14*k+6,'#7fd8ff',.35])}
const esp1A=s=>espacio(s,301,NEB14,(x,rnd,pools)=>{
const d=rnd()<.5?1:-1,y0=H*(.18+rnd()*.1),y1=H*(.38+rnd()*.12);
for(let i=0;i<7;i++){const t=i/6,X=W*.08+t*W*.84,Y=y0+(y1-y0)*t+(rnd()-.5)*14,k=.55+t*.35*(d>0?1:-1)+(d>0?0:.35);
if(i%2===0)alfa(x,.045,()=>{x.fillStyle='#9fd8ff';x.beginPath();x.moveTo(X,Y);const a=.9+rnd()*1.3,L=220+rnd()*120;x.lineTo(X+Math.cos(a-.07)*L,Y+Math.sin(a-.07)*L);x.lineTo(X+Math.cos(a+.07)*L,Y+Math.sin(a+.07)*L);x.fill()});crucero(x,X,Y,k,d,pools)}
for(let i=0;i<14;i++){const X=rnd()*W,Y=rnd()*H;x.fillStyle=rnd()<.7?'#9fd8ff':'#ff6a4a';x.fillRect(X,Y,.8,.8);pools.push([X,Y,7,'#9fd8ff',.3])}
alfa(x,.18,()=>{x.strokeStyle='#7fd8ff';x.lineWidth=.4;x.setLineDash([3,4]);x.beginPath();x.moveTo(W*.08,y0);x.lineTo(W*.92,y1);x.stroke();x.setLineDash([])})});
function bloqueR(x,X,Y,L,a,rnd,pools){x.save();x.translate(X,Y);x.rotate(a);const h=L*(.28+rnd()*.12);siluetaE(x,[[-L/2,-h/2],[L/2-rnd()*L*.2,-h/2],[L/2,-h*.1],[L/2-L*.1,h/2],[-L/2+rnd()*L*.15,h/2]],'#0e0c12','#2a2630');
rc(x,-L/2+3,-h/2+1,L*.7,h*.22,'#1a1820');const bx=-L*.1+rnd()*L*.2;alfa(x,.7,()=>rc(x,bx,-h/2,2,h,KO2));for(let k=0;k<3;k++)if(rnd()<.7){alfa(x,.6,()=>glifo(x,-L/2+5+k*5,-1.5,2.4,3,KO,rnd,'#0e0c12'))}x.restore();if(rnd()<.6)pools.push([X,Y,L*.6,KO,.15])}
const esp1B=s=>espacio(s,307,NEB14,(x,rnd,pools)=>{
const sube=rnd()<.5,fy=t=>sube?H*.85-t*H*.7:H*.15+t*H*.7;
for(let i=0;i<1400;i++){const t=rnd(),X=t*W,Y=fy(t)+(rnd()+rnd()-1)*60+Math.sin(t*8)*14;x.fillStyle=rnd()<.6?'#2e2c26':'#4a4638';x.fillRect(X,Y,rnd()<.15?1:.5,.5)}
for(let i=0;i<9;i++){const t=rnd(),X=t*W,Y=fy(t)+(rnd()-.5)*220,L=i<3?50+rnd()*30:12+rnd()*22;bloqueR(x,X,Y,L,rnd()*3.14,rnd,pools)}
const ax=rnd()<.5?W*.86:W*.14,ay=H*(.14+rnd()*.12);ci(x,ax,ay,2,KL);ci(x,ax,ay,.8,'#ffffff');alfa(x,.35,()=>{rc(x,ax-26,ay-.25,52,.5,KL);rc(x,ax-.25,ay-16,.5,32,KL)});alfa(x,.25,()=>{x.strokeStyle=KO2;x.lineWidth=.6;x.beginPath();x.ellipse(ax,ay,12,4,.2,0,TAU);x.stroke()});pools.push([ax,ay,60,KO,.22])});
const esp2A=s=>espacio(s,401,NEB15,(x,rnd,pools)=>{
const arriba=rnd()<.5,cy=arriba?-H*1.55:H*2.55,cx=W*(.35+rnd()*.3),R=H*1.75,a0=arriba?.2:3.34;const dA=(a,b,rr,w,col,al)=>alfa(x,al,()=>{x.strokeStyle=col;x.lineWidth=w;x.beginPath();x.arc(cx,cy,rr,a,b);x.stroke()});
dA(a0,a0+2.74,R,46,'#0e0c12',1);dA(a0,a0+2.74,R-14,14,'#19171e',1);dA(a0,a0+2.74,R+12,6,'#131118',1);dA(a0,a0+2.74,R+23,1,KO2,.6);dA(a0,a0+2.74,R-23,1,KO2,.6);dA(a0,a0+2.74,R+5,.5,'#2a2630',.8);
for(let a=a0;a<a0+2.74;a+=.016){const c=Math.cos(a),s=Math.sin(a),X1=cx+c*(R-23),Y1=cy+s*(R-23),X2=cx+c*(R+23),Y2=cy+s*(R+23);if(X1<-20||X1>W+20)continue;alfa(x,.5,()=>ln(x,X1,Y1,X2,Y2,.6,'#24222a'));
if(rnd()<.35){const X=cx+c*(R+18),Y=cy+s*(R+18);rc(x,X,Y,.8,.8,KL);pools.push([X,Y,6,KL,.3])}if(rnd()<.12){const X=cx+c*(R-8),Y=cy+s*(R-8);alfa(x,.6,()=>glifo(x,X-1,Y-1.5,2,3,KO2,rnd,'#16141a'))}}
alfa(x,.3,()=>{x.strokeStyle=KO2;x.lineWidth=1.4;x.beginPath();x.ellipse(W*.5,arriba?H*1.8:-H*.8,W*.9,H*1.2,(rnd()-.5)*.3,0,TAU);x.stroke()});
for(let a=a0+.1+rnd()*.1;a<a0+2.7;a+=.14+rnd()*.12){const X=cx+Math.cos(a)*(R-30),Y=cy+Math.sin(a)*(R-30);if(X<0||X>W||Y<0||Y>H)continue;x.save();x.translate(X,Y);x.rotate(a+1.571);rc(x,-5,-3,10,6,'#141218');rc(x,-5,-3,10,.6,'#2a2630');rc(x,-1,-1,2,2,KL);x.restore();pools.push([X,Y,10,KL,.35])}});
function estacionR(x,X,Y,r,rota,rnd,pools){for(const a of[-.2,2.94]){const c=Math.cos(a),s=Math.sin(a);x.strokeStyle='#1a1820';x.lineWidth=2;x.beginPath();x.moveTo(X+c*r*.8,Y+s*r*.6);x.lineTo(X+c*r*1.9,Y+s*r*1.4);x.stroke();
x.save();x.translate(X+c*r*1.9,Y+s*r*1.4);x.rotate(a);rc(x,-3,-r*.5,6,r,'#16141a');for(let k=0;k<3;k++)rc(x,-2.4,-r*.45+k*r*.33,4.8,r*.26,rota?'#1e1c22':'#2a2438');rc(x,-3,-r*.5,6,.6,KO2);x.restore()}
const oct=k=>[X+Math.cos(k*.785+.39)*r,Y+Math.sin(k*.785+.39)*r*.8];siluetaE(x,[0,1,2,3,4,5,6,7].map(oct),'#100e14','#2a2630');
alfa(x,.7,()=>{x.strokeStyle=KO2;x.lineWidth=1;x.beginPath();x.ellipse(X,Y,r*1.35,r*.42,-.2,0,TAU);x.stroke()});ci(x,X,Y,r*.3,'#1a1820');
for(let k=0;k<8;k++){const[a,b]=oct(k);rc(x,a-.4,b-.4,.8,.8,rota?'#4a4030':KL)}
for(const s of[-1,1]){rc(x,X+s*r-(s<0?r*.5:0),Y-1,r*.5,2,'#16141a')}
if(rota){x.fillStyle='#06070a';x.beginPath();x.moveTo(X+r*.2,Y-r*.8);x.lineTo(X+r*.7,Y-r*.2);x.lineTo(X+r*.1,Y);x.fill();for(let k=0;k<8;k++){rc(x,X+r*.4+(rnd()-.2)*r,Y-r*.4-(rnd())*r*.6,1,1,'#3a3442')}
for(let k=0;k<3;k++){const a=rnd()*TAU;rc(x,X+Math.cos(a)*r*.7,Y+Math.sin(a)*r*.5,.8,.8,'#ff5a3a');pools.push([X+Math.cos(a)*r*.7,Y+Math.sin(a)*r*.5,10,'#ff5a3a',.4])}}
else{ci(x,X,Y,r*.14,KL);pools.push([X,Y,r*1.6,KO,.2])}}
const esp2B=s=>espacio(s,409,NEB15,(x,rnd,pools)=>{
for(let k=0;k<3;k++)alfa(x,.22,()=>{x.strokeStyle=KO2;x.lineWidth=.8;x.beginPath();x.ellipse(W*(.3+rnd()*.4),H*(rnd()<.5?-1.2:2.2),W*(.8+rnd()*.3),H*(1.4+rnd()*.3),(rnd()-.5)*.3,0,TAU);x.stroke()});
const sitios=[[W*.16,H*.22],[W*.82,H*.3],[W*.24,H*.8],[W*.76,H*.82]].sort(()=>rnd()-.5),rota=rnd()*3|0;
sitios.slice(0,3).forEach(([X,Y],k)=>estacionR(x,X+(rnd()-.5)*30,Y+(rnd()-.5)*20,k===0?30+rnd()*8:16+rnd()*10,k===rota,rnd,pools));
{const[X,Y]=sitios[rota];for(let k=0;k<14;k++){const a=rnd()*TAU,d=30+rnd()*60;rc(x,X+Math.cos(a)*d,Y+Math.sin(a)*d*.7,1+rnd()*2,.8,rnd()<.5?'#3a3442':'#4a4030')}}
for(let i=0;i<40;i++){x.fillStyle=rnd()<.5?'#3a3442':'#4a4030';x.fillRect(rnd()*W,rnd()*H,.8,.6)}});
const esp3A=s=>espacio(s,503,NEB16,(x,rnd,pools)=>{
const d=rnd()<.5?1:-1,PX=d>0?W*.9:W*.1;
for(let k=0;k<5;k++){const X=PX-d*(30+k*34),h=H*(.9-k*.12);alfa(x,.5-k*.07,()=>{rc(x,X-3,H/2-h/2,6,h,'#1a140c');rc(x,X-.5,H/2-h/2,1,h,KO2)})}
alfa(x,.55,()=>rc(x,PX-6,0,12,H,'#2a2014'));alfa(x,.7,()=>rc(x,PX-2,0,4,H,'#c9a24a'));rc(x,PX-.6,0,1.2,H,KB);
{const g=x.createLinearGradient(PX,0,PX-d*260,0);g.addColorStop(0,'rgba(255,244,208,.16)');g.addColorStop(1,'rgba(255,244,208,0)');x.fillStyle=g;x.fillRect(Math.min(PX,PX-d*260),0,260,H)}
for(let k=0;k<4;k++){const y0=H*(.15+rnd()*.7),a=(d>0?3.14:0)+(rnd()-.5)*.5,L=160+rnd()*140;alfa(x,.03,()=>{x.fillStyle=KB;x.beginPath();x.moveTo(PX,y0-3);x.lineTo(PX+Math.cos(a-.06)*L,y0+Math.sin(a-.06)*L);x.lineTo(PX+Math.cos(a+.06)*L,y0+Math.sin(a+.06)*L);x.lineTo(PX,y0+3);x.fill()})}
for(let k=0;k<5;k++)pools.push([PX,H*(.1+k*.2),70,KB,.3]);
for(let k=0;k<5;k++){const X=W*(.1+rnd()*.8),Y=H*(.1+rnd()*.5),n=4+(rnd()*6|0);if(Math.abs(X-PX)<60)continue;for(let i=0;i<n;i++)alfa(x,.55,()=>glifo(x,X,Y+i*5,2.4,3.4,i%2?KO:KO2,rnd,'#0a0d13'));pools.push([X,Y+n*2.5,14,KL,.22])}});
const esp3B=s=>espacio(s,509,NEB16,(x,rnd,pools)=>{
const vx=W*(.35+rnd()*.3),vy=H*(.35+rnd()*.3);
alfa(x,.22,()=>{x.strokeStyle=KO2;x.lineWidth=.6;for(let k=0;k<16;k++){const a=k*TAU/16+.1;x.beginPath();x.moveTo(vx,vy);x.lineTo(vx+Math.cos(a)*900,vy+Math.sin(a)*900);x.stroke()}});
const arco=(f,w)=>{x.lineWidth=w;x.beginPath();x.moveTo(vx-f*1.5,vy+f);x.lineTo(vx-f*1.5,vy-f*.2);x.ellipse(vx,vy-f*.2,f*1.5,f*.9,0,3.142,6.283);x.lineTo(vx+f*1.5,vy+f);x.stroke()};
for(let k=1;k<8;k++){const f=Math.pow(1.55,k)*7;x.strokeStyle='#0c0a08';alfa(x,.5,()=>arco(f,1.2+k*.7));x.strokeStyle=k%2?KO2:'#5a4a30';alfa(x,.14+k*.035,()=>arco(f,.4+k*.18));
for(let q=-2;q<=2;q++){const a=-1.571+q*.5,X=vx+Math.cos(a)*f*1.5,Y=vy-f*.2+Math.sin(a)*f*.9;if(X>0&&X<W&&Y>0&&Y<H&&(q+k)%2===0){rc(x,X-.5,Y-.5,1,1,KL);pools.push([X,Y,3+k*1.6,KL,.3])}}
alfa(x,.15,()=>rc(x,vx-f*1.5,vy+f,f*3,.6,KO2))}
pools.push([vx,vy,46,KB,.2]);ci(x,vx,vy,1.2,KB)});

ESCENARIOS.push(
{camp:'arca',tipo:'abordaje',id:'insignia',n:'Nave insignia de Hask',
rol:'Nuevo. Para los abordajes a la Armada en la Antesala (sector 1: «Abordaje a un carguero de la Armada»). Hoy se usa el carguero genérico.',
actual:s=>escenaCubierta('mercante',null,s),
alts:{a:{n:'La sala de la lanza',d:'Cubierta gris de la Armada cruzada por dos canales de oro que alimentan la lanza de proa, con células precursoras atornilladas en las esquinas y munición en sus soportes.',f:insigniaA},
b:{n:'El puente del almirante',d:'Suelo pulido con el emblema de la Armada, ventanales con las estrellas y el arco del Arca, mesas tácticas y vitrinas con los trofeos precursores de Hask.',f:insigniaB}}},
{camp:'arca',tipo:'abordaje',id:'estacion',n:'Estación precursora abandonada',
rol:'Nuevo. Para «Una estación precursora abandonada» de los Anillos (sector 2) y, si quieres, «Una sala de guardia precursora» del Corazón (sector 3). Hoy se usa el carguero genérico.',
actual:s=>escenaCubierta('mercante',null,s),
alts:{a:{n:'La galería de glifos',d:'Losas de obsidiana con vetas de oro, un gran círculo de glifos a ras de suelo, columnas octogonales y hornacinas vacías. Polvo de siglos y paneles que aún brillan.',f:estacionA},
b:{n:'Saqueada por Ojo Rojo',d:'La misma estación después de los piratas: losas arrancadas que dejan ver las vetas de debajo, paneles de oro apilados, cajas, un bidón de fuego y el ojo rojo pintado.',f:estacionB}}},
{camp:'arca',tipo:'abordaje',id:'cazadora',n:'Nave cazadora del Comprador',
rol:'Nuevo. Para abordar a los cazadores del Comprador (sectores 2 y 3); hoy no hay abordajes a sus naves y lo más parecido es el carguero blindado.',
actual:s=>escenaCubierta('mercante_f',null,s),
alts:{a:{n:'La bodega de capturas',d:'Placas negras con juntas de oro, jaulas de barrotes dorados en las paredes con lo que han cazado (un pirata, un dron, un cristal, un huevo), redes enrolladas y la marca de dos puntos sobre las puertas.',f:cazadoraA},
b:{n:'La cabina en penumbra',d:'Un casco en forma de huso con costillas negras, suelo de escamas en flecha y casi sin luz: solo filas de dos puntos dorados que parecen ojos, y el comunicador del Comprador.',f:cazadoraB}}},
{camp:'arca',tipo:'tierra',id:'jardin',n:'Jardín precursor',
rol:'Nuevo. Para los combates en tierra dentro del Arca (sector 3: «Las salas doradas») o en sus ruinas. Hoy se usan las salas doradas del Corazón.',
actual:s=>escenaPlaneta('corazon',false,s),
alts:{a:{n:'El jardín cuidado',d:'Dentro del Arca, todo sigue en orden: una plaza de piedra dorada con una fuente, caminos en cruz, bancales de plantas de cristal rodeados de canales de luz y árboles con frutos de oro.',f:jardinA},
b:{n:'El jardín asilvestrado',d:'Un jardín olvidado: losas de obsidiana sueltas entre raíces, hojarasca dorada, columnas caídas y flores blancas que son la única luz.',f:jardinB}}},
{camp:'arca',tipo:'espacio',id:'esp1',n:'Sector 1 · La Antesala',
rol:'Una vista nueva del espacio de la Antesala (estilo 14), para alternar con el de ahora en emboscadas, restos y patrullas del sector 1.',
actual:s=>escenaEspacio(14,'emboscada',s),
alts:{a:{n:'La línea del bloqueo',d:'Una fila de cruceros de la Armada cierra el paso en diagonal, con focos azules que barren el espacio y luces de patrulla sueltas.',f:esp1A},
b:{n:'Las ruinas a la deriva',d:'Bloques de obsidiana con glifos flotando en una corriente de polvo de hueso, y el Arca muy lejos, como una estrella de oro.',f:esp1B}}},
{camp:'arca',tipo:'espacio',id:'esp2',n:'Sector 2 · Los Anillos',
rol:'Una vista nueva del espacio de los Anillos (estilo 15), para alternar con el de ahora en emboscadas, restos y patrullas del sector 2.',
actual:s=>escenaEspacio(15,'emboscada',s),
alts:{a:{n:'Bajo el anillo',d:'Un solo anillo, muy cerca, cruza la vista por arriba o por abajo: una banda oscura con segmentos, glifos y luces; otro anillo fino se ve lejos.',f:esp2A},
b:{n:'Estaciones a la deriva',d:'Tres estaciones precursoras flotan entre anillos finos, unidas por un cable de luz; en una ya han entrado los piratas y tiene luces rojas.',f:esp2B}}},
{camp:'arca',tipo:'espacio',id:'esp3',n:'Sector 3 · El Corazón del Arca',
rol:'Una vista nueva del interior del Arca (estilo 16), para alternar con el de ahora en emboscadas, restos y patrullas del sector 3.',
actual:s=>escenaEspacio(16,'emboscada',s),
alts:{a:{n:'Ante la puerta',d:'A un lado, la raja de luz blanca de la puerta en un muro de oro, con rayos que entran en la sala y columnas de glifos que flotan.',f:esp3A},
b:{n:'Las galerías',d:'Una galería interior que se pierde a lo lejos: marcos de oro cada vez más pequeños, hileras de luces y un brillo blanco en el fondo.',f:esp3B}}});
})();
const M={};for(const e of ESCENARIOS)M[e.camp+'.'+e.id]=e;return M})();
;
const FONDO_JEFE=(()=>{
const linea=(x,pts,col,an)=>{x.strokeStyle=col;x.lineWidth=an;x.lineJoin='round';x.beginPath();pts.forEach(([a,b],i)=>i?x.lineTo(a,b):x.moveTo(a,b));x.stroke()};
const curva=(x,a,b,c,col,an)=>{x.strokeStyle=col;x.lineWidth=an;x.beginPath();x.moveTo(a[0],a[1]);x.quadraticCurveTo(b[0],b[1],c[0],c[1]);x.stroke()};
const punto=(x,X,Y,col,t=1)=>{x.fillStyle=col;x.fillRect(X-t/2,Y-t/2,t,t)};
function ballenera(x,X,Y,s,d,pools){const q=(a,b)=>[X+a*s*d,Y+b*s];
siluetaE(x,[q(-70,-6),q(-58,-16),q(20,-13),q(52,-6),q(74,0),q(46,10),q(-30,15),q(-64,9)],'#12100e','#33281c');
siluetaE(x,[q(-52,-16),q(-50,-30),q(-30,-30),q(-26,-15)],'#171310','#33281c');siluetaE(x,[q(-6,-14),q(-3,-24),q(10,-24),q(13,-13)],'#171310','#33281c');
linea(x,[q(60,-3),q(100,-8)],'#2a221a',1.6);linea(x,[q(94,-11),q(102,-8),q(95,-4)],'#4a3a28',1);
for(let i=0;i<9;i++){const[a,b]=q(-50+i*11,-2);punto(x,a,b,i%3?'#c98a3c':'#ffcf7a',1)}for(let i=0;i<3;i++){const[a,b]=q(-46+i*7,-24);punto(x,a,b,'#ffcf7a',1)}
const[lx,ly]=q(-40,-20);pools.push([lx,ly,44*s,'#ffb35a',.32]);const[mx,my]=q(-74,2);pools.push([mx,my,20*s,'#ff8a3c',.4])}
return{
insignia(x,rnd,pools){ballenera(x,104,62,1.15,1,pools);ballenera(x,548,46,.95,-1,pools);
const X=330,Y=316;x.fillStyle='#0e1620';x.beginPath();x.ellipse(X,Y,150,34,0,0,6.283);x.fill();x.beginPath();x.moveTo(X-140,Y);x.lineTo(X-196,Y-26);x.lineTo(X-184,Y+22);x.fill();
x.fillStyle='#172434';x.beginPath();x.ellipse(X,Y-7,132,22,0,3.14,6.283);x.fill();for(let i=0;i<9;i++)curva(x,[X-92+i*22,Y-26],[X-86+i*22,Y-4],[X-92+i*22,Y+20],'#1f3040',1);
punto(x,X+112,Y-6,'#7fe3ff',2.5);pools.push([X+112,Y-6,26,'#7fe3ff',.5]);
for(const[a,b,c]of[[[210,54],[230,190],[X-60,Y-28]],[[214,56],[290,200],[X+10,Y-32]],[[452,40],[440,190],[X+70,Y-26]]]){curva(x,a,b,c,'#4a3a28',1);punto(x,c[0],c[1],'#d8b070',2.5)}},
fauces(x,rnd,pools){siluetaE(x,[[0,0],[W,0],[W,40],[W-40,40],[W-58,26],[420,26],[404,16],[236,16],[220,26],[58,26],[40,40],[0,40]],'#110e0c','#33261a');
for(const[X,h]of[[34,150],[96,96],[W-34,160],[W-100,104]]){x.fillStyle='#14100d';x.fillRect(X-7,24,14,h);x.fillStyle='#241b13';x.fillRect(X-7,24,2,h);for(let y=30;y<h+16;y+=12)linea(x,[[X-7,y],[X+7,y+12]],'#2c2118',1);
x.fillStyle='#2c2118';x.fillRect(X-12,h+20,24,5)}
for(const[X,L]of[[96,120],[W-100,132]]){const d=X<W/2?1:-1;linea(x,[[X,104],[X+d*56,92]],'#2c2118',3);linea(x,[[X+d*54,92],[X+d*54,L+22]],'#4a3a28',1);curva(x,[X+d*54,L+22],[X+d*62,L+34],[X+d*50,L+34],'#6a5236',1.6)}
for(const X of[150,W-150]){x.fillStyle='#1a120c';x.fillRect(X-22,16,44,20);x.fillStyle='#e8762a';x.fillRect(X-16,26,32,6);x.fillStyle='#ffc46a';x.fillRect(X-12,28,24,3);pools.push([X,32,90,'#ff8a3c',.42])}
const X=W/2+190,Y=236;for(const k of[-40,40])linea(x,[[X+k,40],[X+k*.8,Y-18]],'#3a2e20',1);linea(x,[[X-56,Y-16],[X+56,Y-16]],'#8a8268',2.4);for(let i=0;i<8;i++)curva(x,[X-50+i*14,Y-16],[X-58+i*14,Y+18],[X-44+i*14,Y+34],'#6a6450',1.6);
for(let i=0;i<26;i++){const a=rnd()*W,b=rnd()*60+30;x.fillStyle='#2a2119';alfa(x,.4,()=>x.fillRect(a,b,8+rnd()*22,3+rnd()*4))}
for(const X2 of[34,W-34])pools.push([X2,60,60,'#ffb35a',.25])},
anciano(x,rnd,pools){const R=[['#14181e',9],['#262c34',5],['#3a424c',1.4]];
for(const[col,an]of R)linea(x,[[W*.12,-6],[W*.5,14],[W*.88,-6]],col,an+3);
for(let i=0;i<5;i++)for(const s of[-1,1]){const X=W/2+s*(70+i*56),Y=6+i*2,q=[W/2+s*(210+i*34),70+i*26],f=[W/2+s*(214+i*22),H-40+i*22];for(const[col,an]of R){x.strokeStyle=col;x.lineWidth=an*(1.1-i*.1);x.beginPath();x.moveTo(X,Y);x.quadraticCurveTo(q[0],q[1],f[0],f[1]);x.stroke()}}
for(let i=0;i<9;i++){const X=W*.18+i*W*.08,Y=Math.abs(i-4)*-3+10;x.fillStyle='#20262e';x.beginPath();x.ellipse(X,Y,13,9,0,0,6.283);x.fill();x.fillStyle='#39424c';x.beginPath();x.ellipse(X-2,Y-3,8,3,0,0,6.283);x.fill()}
for(let i=0;i<26;i++){const X=rnd()*W,Y=H*.35+rnd()*H*.6;punto(x,X,Y,rnd()<.4?'#9fe8ff':'#4a7a90',rnd()<.3?1.5:.8);if(i%4===0)pools.push([X,Y,16,'#7fe3ff',.28])}
pools.push([W/2,30,170,'#7fd8ff',.22],[60,H-40,90,'#5a9ac0',.2],[W-60,H-60,90,'#5a9ac0',.2])},
colmenamadre(x,rnd,pools){
x.fillStyle='#160d1c';x.beginPath();x.moveTo(0,0);x.lineTo(W,0);x.lineTo(W,150);x.quadraticCurveTo(W-70,120,W-120,64);x.quadraticCurveTo(W/2,22,120,64);x.quadraticCurveTo(70,120,0,160);x.fill();
const hx=(X,Y,r,c,b)=>{x.beginPath();for(let k=0;k<6;k++){const a=k*Math.PI/3+.52;x[k?'lineTo':'moveTo'](X+Math.cos(a)*r,Y+Math.sin(a)*r)}x.closePath();x.fillStyle=c;x.fill();x.strokeStyle=b;x.lineWidth=1;x.stroke()};
for(let j=0;j<11;j++)for(let i=0;i<46;i++){const X=i*14.6+(j%2)*7.3,Y=4+j*12.6,bord=X<120?160-X*.8:X>W-120?150-(W-X)*.72:64-Math.sin((X-120)/(W-240)*Math.PI)*38;if(Y>bord-6)continue;const luz=rnd()<.09;
hx(X,Y,7,luz?'#1c4a2a':rnd()<.5?'#20122a':'#1a0f22','#33203f');if(luz){hx(X,Y,3.4,'#5cff9a','#2a8a5a');pools.push([X,Y,26,'#5cff9a',.3])}}
for(let i=0;i<14;i++){const X=i<7?8+rnd()*130:W-8-rnd()*130,Y=(X<W/2?150-X*.6:150-(W-X)*.6),L=30+rnd()*70,k=(rnd()-.5)*26;curva(x,[X,Y-10],[X+k,Y+L*.5],[X+k*.4,Y+L],'#2a1834',3);curva(x,[X,Y-10],[X+k,Y+L*.5],[X+k*.4,Y+L],'#4a2c58',1);punto(x,X+k*.4,Y+L,'#9fff6a',2);pools.push([X+k*.4,Y+L,12,'#9fff6a',.35])}},
incineradora(x,rnd,pools){const X0=W/2,Y0=H+330,R=430;x.fillStyle='#0b0908';x.beginPath();x.arc(X0,Y0,R+2,0,6.283);x.fill();
pixR(x,0,H-104,W,104,(X,Y,i,j)=>{const d=Math.hypot(X-X0,Y-Y0);if(d>R)return null;const v=(R-d)/90+Math.sin(X*.09+Math.sin(Y*.13)*2)*.18+Math.sin(X*.31+Y*.2)*.08,k=v<.12?0:v<.45?1:2;return['#5a2c18','#2c1a12','#1a110d'][dith(i>>1,j>>1,v%1)&&k<2?k+1:k]});
for(let i=0;i<16;i++){const X=60+rnd()*(W-120),Y=Y0-Math.sqrt(Math.max(0,R*R-(X-X0)**2))+6+rnd()*46,h=6+rnd()*16;siluetaE(x,[[X-6,Y],[X-3,Y-h*.6],[X,Y-h],[X+3,Y-h*.5],[X+6,Y]],'#c8501c');siluetaE(x,[[X-3,Y],[X,Y-h*.6],[X+3,Y]],'#ffb04a');pools.push([X,Y-4,34,'#ff7a2a',.42]);
alfa(x,.35,()=>{x.fillStyle='#1c1512';for(let k=0;k<5;k++)x.fillRect(X-4+rnd()*6+k*3,Y-h-8-k*9,7+k*2,5)})}
for(let i=0;i<9;i++){const X=30+i*(W-60)/8,Y=30+Math.sin(i*1.3)*12;linea(x,[[X-5,Y],[X+5,Y]],'#3a3028',2);x.fillStyle='#2a221c';x.fillRect(X-1.5,Y-6,3,12);punto(x,X,Y-7,'#ffb35a',1.6);pools.push([X,Y-7,18,'#ff9a3c',.5]);if(i)alfa(x,.18,()=>linea(x,[[X-(W-60)/8,30+Math.sin((i-1)*1.3)*12],[X,Y]],'#ff9a3c',1))}},
corbetavenn(x,rnd,pools){
for(const[X,Y,h,d]of[[20,H,190,1],[64,H,130,1],[108,H,74,1],[W-18,H,210,-1],[W-66,H,140,-1],[W-112,H,82,-1],[150,-4,-64,1],[W-160,-4,-80,-1]]){const a=h*.16;siluetaE(x,[[X-Math.abs(a),Y],[X-Math.abs(a)*.5,Y-h*.8],[X+d*4,Y-h],[X+Math.abs(a)*.7,Y-h*.72],[X+Math.abs(a),Y]],'#16203a','#33487a');
siluetaE(x,[[X-Math.abs(a)*.5,Y-h*.8],[X+d*4,Y-h],[X+d*2,Y]],'#22315a');linea(x,[[X+d*4,Y-h],[X+Math.abs(a)*.3,Y-h*.5]],'#7a9ae0',.8);pools.push([X,Y-h*.8,40,'#8ab4ff',.3])}
const X=W/2,Y=16;siluetaE(x,[[X-150,-4],[X+150,-4],[X+118,20],[X+40,28],[X-40,28],[X-118,20]],'#10141e','#2c3a56');for(let i=0;i<13;i++)punto(x,X-108+i*18,12+(i%2)*5,i%4?'#a8c8ff':'#e0c0ff',1.2);
for(const s of[-1,1]){linea(x,[[X+s*92,22],[X+s*92,46]],'#24304a',3);x.fillStyle='#8ab4ff';x.fillRect(X+s*92-4,46,8,3);pools.push([X+s*92,48,34,'#8ab4ff',.42]);alfa(x,.07,()=>siluetaE(x,[[X+s*92-4,49],[X+s*92+4,49],[X+s*150+26,H],[X+s*150-26,H]],'#a8c8ff'))}
for(let i=0;i<40;i++)punto(x,rnd()*W,rnd()*H,rnd()<.5?'#5a78b8':'#9a78c8',1)},
guardianF(x,rnd,pools){const X=W/2,Y=-26;for(const[r,an,c,b]of[[330,9,'#1a1510','#4a3a1c'],[262,6,'#1e1810','#5a4622'],[196,12,'#16120e','#6a5428'],[132,5,'#221a10','#7a6230']]){x.strokeStyle=c;x.lineWidth=an;x.beginPath();x.arc(X,Y,r,0,3.1416);x.stroke();x.strokeStyle=b;x.lineWidth=1;x.beginPath();x.arc(X,Y,r+an/2,0,3.1416);x.arc(X,Y,r-an/2,3.1416,0,true);x.stroke()}
for(let i=1;i<18;i++){const a=i/18*3.1416,c=Math.cos(a),s=Math.sin(a);if(i%3===0){linea(x,[[X+c*138,Y+s*138],[X+c*324,Y+s*324]],'#2c2214',4);linea(x,[[X+c*138,Y+s*138],[X+c*324,Y+s*324]],'#5a4622',.8)}
const r=196;x.save();x.translate(X+c*r,Y+s*r);x.rotate(a);x.fillStyle=i%2?'#ffd86a':'#8a6a2a';x.fillRect(-3,-1,6,2);x.fillRect(-1,-3,2,6);x.restore();if(i%2)pools.push([X+c*r,Y+s*r,20,'#ffd86a',.4])}
pools.push([X,20,150,'#ffe3a0',.26])},
cazadorJ(x,rnd,pools){for(const[cx,cy,rx,ry,g,an]of[[W*.5,H*.1,430,96,-.32,9],[W*.5,H*.14,350,70,-.32,4],[W*.52,H*1.02,470,120,.2,8],[W*.52,H*1.04,390,88,.2,3]]){for(const[c,a]of[['#17130e',an+3],['#4a3a1c',an],['#7a6230',1]]){x.strokeStyle=c;x.lineWidth=a;x.beginPath();x.ellipse(cx,cy-(a===1?an/2:0),rx,ry,g,0,6.283);x.stroke()}
for(let i=0;i<26;i++){const t=i/26*6.283,X=Math.cos(t)*rx,Y=Math.sin(t)*ry,a=cx+X*Math.cos(g)-Y*Math.sin(g),b=cy+X*Math.sin(g)+Y*Math.cos(g);punto(x,a,b,i%4?'#c9a24a':'#ffe08a',i%4?1.2:2);if(i%4===0)pools.push([a,b,14,'#ffd86a',.35])}}
for(let i=0;i<7;i++){const a=i/7*6.283+.4,X=W/2+Math.cos(a)*290,Y=H/2+Math.sin(a)*150;x.fillStyle='#1a1620';x.fillRect(X-4,Y-2,8,4);x.fillRect(X-1,Y-6,2,12);punto(x,X,Y,'#5ce1ff',1.6);pools.push([X,Y,20,'#5ce1ff',.4]);alfa(x,.1,()=>linea(x,[[X,Y],[W/2+Math.cos(a+.9)*290,H/2+Math.sin(a+.9)*150]],'#5ce1ff',1))}}}})();
;
const TENDEROS=(()=>{const P2={glow:1};
const MARGA=()=>{const B='#b8303a',P=sinPieza(RE(PER_OPERADORA(0),{'#b8b0a0':'#c87a34','#5a5a4a':'#5a3a24','#4a3020':'#8a3a22','#6a4a30':'#b85a34'}),'cascos');
return SOB([...P,['p',[14,5.2,14.6,2.6,17.4,1.2,20.4,2,21.3,4.6,18,4.2],B,{m:'tela',g:'pan',s:.8}],['p',[14.4,4.6,12,5.4,11.4,8.4,13.2,7],B,{m:'tela',g:'nudo',s:.6}],pxl(15.4,2.8,18.6,1.9,'#e8606a',.9),['r',18,2.6,.6,.6,'#ffe0d8',{n:1,t:1}],['r',16.2,2.9,.6,.6,'#ffe0d8',{n:1,t:1}],
['l',14.2,4.6,21.4,4.9,.9,'#3a2618',{g:'cinta'}],['e',17.6,4.5,1.55,1.3,'#c9a227',{g:'g1'}],['e',20.3,4.6,1.2,1.25,'#c9a227',{g:'g2'}],['e',17.6,4.5,1,.8,'#7de8ff',P2],['e',20.4,4.6,.75,.8,'#7de8ff',P2],pxr(17.1,4,.5,.4,'#ffffff',1)])};
const SALMA=()=>SOB(sinPieza(RE([...PER_CANTOR(0),...labios2('#b0584a')],{'#4a3a5a':'#33587a','#32283e':'#1f3a54','#5a4a6a':'#40698c','#7a6a8a':'#6a94b8','#d0a07a':'#9a6446','#2a2030':'#1a2634'}),'barba','arma'));
const DOVO=()=>SOB(sinPieza(RE(PER_GASERO(0),{'#9a6a2a':'#7c8c72','#6a4620':'#56644e','#c8984a':'#b4c4a4'}),'arma','espalda').concat([['r',8.2,14.2,4,2.4,'#c8323a',{g:'braz',rr:.2}],pxr(9.6,14.6,1.2,1.6,'#f0e8e0',1)]));
const ILO=()=>SOB([...sinPieza(RE(PER_CIENTIFICO(0),{'#a8b0ba':'#c8c0b0','#7a828e':'#8a7a6a','#e0b49a':'#c89a7a'}),'gorra','arma','espalda','gafas'),
['p',[13.4,4.4,14.4,1.8,17.4,.8,20.4,1.8,21,4.2,18,3.4,15.6,4.6,15,8.8,13.4,8.4],'#e8e4dc',{m:'cuero',g:'pelo',s:.8}],['e',12.9,7.4,1.7,1.9,'#d8d4cc',{g:'cola'}],
['p',[17.9,3.6,20.8,4,21.1,8.6,19.8,11.2,18.4,11,18.9,7.4],'#7ac8f0',{g:'cri1'}],['p',[19.4,3.9,20.8,4,21.1,8.6,20,9.4],'#4a90c8',{g:'cri2'}],['e',19.95,6.95,.7,.8,'#ffffff',P2],pxl(18.4,4.2,18.9,7.4,'#eafaff',1),pxl(19,10.6,20.6,8.8,'#eafaff',.9)]);
const CUSTODIO=()=>SOB(RE(PER_GUARDIANP(0),{[K1]:'#5a4420',[K2]:'#7a5e2c',[K3]:'#a8843c',[K4]:'#c8a452',[KO]:'#e8e2d0',[KO2]:'#b8b09a',[KO3]:'#fffaf0'}),.9);
const MUDO=()=>SOB(sinPieza(RE([...PER_CANTOR(0),['e',17.8,6.9,1.3,1.2,'#22242c',{g:'oj'}],['e',17.8,6.9,.85,.8,'#ff4a5a',P2],['e',20,6.9,.7,.8,'#ff4a5a',P2],['p',[16,8.4,21,8.2,20.6,11,17,11.6,15.6,10.4],'#4a3a2a',{m:'tela',g:'panuelo'}]],{'#4a3a5a':'#3a3630','#32283e':'#262420','#5a4a6a':'#46403a','#7a6a8a':'#6e665a','#c8a040':'#5a4a34','#e8c860':'#4a3e2c','#ffe3a0':'#5a5a60'}),'arma','barba'));
const en=(g,x,y,e,a,fn)=>{g.save();g.translate(x,y);g.rotate(a);g.scale(e,e);fn();g.restore()},fig=(g,s)=>g.fill(new Path2D(s));
const llave=(g,x,y,e,a)=>en(g,x,y,e,a,()=>fig(g,'M-3,-4 L-3,34 C-3,40 3,40 3,34 L3,-4 C10,-8 11,-18 5,-23 L4,-14 L-4,-14 L-5,-23 C-11,-18 -10,-8 -3,-4 Z'));
const martillo=(g,x,y,e,a)=>en(g,x,y,e,a,()=>{fig(g,'M-2.4,-14 L2.4,-14 L3,40 L-3,40 Z');fig(g,'M-13,-24 L10,-24 L14,-19 L10,-13 L-13,-13 Z')});
const rueda=(g,x,y,r,n,ac)=>{g.beginPath();for(let i=0;i<n*4;i++){const a=(i+.5)/(n*4)*6.283,q=i%4<2?r:r*.76;g.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q)}g.fill();const f=g.fillStyle;g.fillStyle=ac;g.beginPath();g.arc(x,y,r*.32,0,7);g.fill();g.fillStyle=f};
const costilla=(g,x,y,h,ab,an)=>{g.beginPath();g.moveTo(x-an,y);g.quadraticCurveTo(x+ab*1.5,y-h*.5,x+ab*.4,y-h);g.quadraticCurveTo(x+ab*1.1,y-h*.5,x+an,y);g.fill()};
const vela=(g,x,y,h,ac)=>{g.fillRect(x-4,y-h,8,h);const f=g.fillStyle;g.fillStyle=ac;g.beginPath();g.ellipse(x,y-h-8,3,7,0,0,7);g.fill();g.fillStyle=f};
const bidon=(g,x,y,e,ac)=>en(g,x,y,e,0,()=>{g.fillRect(-20,-60,40,60);g.fillRect(-23,-44,46,4);g.fillRect(-23,-20,46,4);const f=g.fillStyle;g.fillStyle=ac;g.beginPath();g.moveTo(0,-40);g.lineTo(9,-25);g.lineTo(-9,-25);g.fill();g.fillStyle=f});
const fusil=(g,x,y,e,a)=>en(g,x,y,e,a,()=>fig(g,'M-60,0 L-34,-6 L-30,-9 L20,-9 L22,-6 L62,-6 L62,-2 L22,-2 L20,3 L-4,3 L-8,16 L-15,16 L-12,3 L-30,3 L-54,10 Z'));
const cristal=(g,x,y,h,w,a,ac)=>en(g,x,y,1,a,()=>{fig(g,`M${-w},0 L${-w*.8},${-h*.7} L0,${-h} L${w*.8},${-h*.62} L${w},0 Z`);const f=g.fillStyle;g.fillStyle=ac;g.fillRect(-w*.5,-h*.62,3,h*.4);g.fillStyle=f});
const arco=(g,x,y,r,an)=>{g.lineWidth=an;g.beginPath();g.arc(x,y,r,0,7);g.stroke()};
const caja=(g,x,y,w,h,ac)=>{g.fillRect(x,y-h,w,h);g.strokeStyle=ac;g.lineWidth=2.4;g.strokeRect(x+7,y-h+7,w-14,h-14);g.beginPath();g.moveTo(x+7,y-h+7);g.lineTo(x+w-7,y-7);g.stroke();g.strokeStyle='#000'};
const cadena=(g,x,l)=>{for(let y=0;y<l;y+=11){g.lineWidth=3;g.beginPath();g.ellipse(x,y+5,(y/11|0)%2?2:4,6.4,0,0,7);g.stroke()}};
return{
ojorojo:{fig:[MARGA,CW2,CH2,7.4,.46,.72],fondo(g,a){llave(g,58,70,2.5,.5);martillo(g,250,80,2.1,-.5);rueda(g,30,280,52,9,a);rueda(g,214,300,34,8,a)}},
leviatan:{fig:[SALMA,CW2,CH2,7.2,.47,.72],fondo(g,a){for(const[x,h,ab]of[[-6,330,80],[64,300,64],[276,340,-90],[216,300,-60]])costilla(g,x,360,h,ab,9);vela(g,34,360,96,a);vela(g,56,360,64,a);vela(g,14,360,54,a);vela(g,246,360,70,a)}},
enjambre:{fig:[DOVO,CW2,CH2,7.2,.46,.72],fondo(g,a){fusil(g,120,56,2.3,-.12);bidon(g,40,360,2.3,a);bidon(g,232,360,1.9,a);caja(g,186,250,62,52,a)}},
velo:{fig:[ILO,CW2,CH2,7.2,.47,.72],fondo(g,a){cristal(g,30,370,300,44,-.12,a);cristal(g,96,370,180,26,.1,a);cristal(g,226,370,240,34,.12,a);cristal(g,170,370,330,22,.02,a);martillo(g,262,96,1.5,.5)}},
arca:{fig:[CUSTODIO,64,62,4,.45,.8],fondo(g,a){g.strokeStyle='#000';arco(g,140,150,150,20);arco(g,140,150,112,6);for(let i=0;i<12;i++){const n=i/12*6.283;g.beginPath();g.arc(140+Math.cos(n)*131,150+Math.sin(n)*131,i%3?6:12,0,7);g.fill()}g.fillRect(0,300,330,60)}},
negro:{fig:[MUDO,CW2,CH2,7.2,.46,.72],fondo(g,a){g.strokeStyle='#000';cadena(g,40,150);cadena(g,238,96);caja(g,-6,360,104,92,a);caja(g,196,360,86,70,a);caja(g,206,290,54,48,a);en(g,238,120,1.6,0,()=>{fig(g,'M-10,-16 L10,-16 L15,0 L12,22 L-12,22 L-15,0 Z');g.fillStyle=a;g.fillRect(-6,-6,12,20)});g.fillStyle='#000'}}}})();
const CORTES={};
function tenderoT(id,camp){const k=id+camp;if(CORTES[k])return CORTES[k];const D=TENDEROS[id]||TENDEROS.ojorojo,[a,b]=acentoDe(camp),w=330,h=360,[c,g]=cv2(w,h),[fn,fw,fh,e,x,v]=D.fig,losa=()=>{g.beginPath();g.moveTo(0,0);g.lineTo(w,0);g.lineTo(w-96,h);g.lineTo(0,h);g.closePath()};
g.save();losa();g.clip();g.fillStyle=a;g.fillRect(0,0,w,h);g.fillStyle=b;let j=0;for(let y=30;y<h;y+=5.5,j++)for(let X=j&1?5.5:0;X<w;X+=11){const q=limT((y-90)/330);if(q>.06){g.beginPath();g.arc(X,y,5.7*Math.sqrt(q),0,6.284);g.fill()}}g.fillStyle='#000';D.fondo(g,a);g.restore();
const s=raster(Math.ceil(fw*e),Math.ceil(fh*e),SCN(fn(),e)),f=filoT(s,'#ffffff',5);g.drawImage(f,w*x-f.width/2,h-f.height*v);return CORTES[k]=c}
;
const CMC_GUION={
A1:[
[[[.95,[1]],[1.5,[1]]],{p:'P01',losa:1,tit:['Escape from Port Grapple','Prologue'],ta:.94,tp:[.5,.62]},{p:'P02',t:3.5,f:[.5,.5],z:1.04,v:['0'],n:.1}],
[[[1.15,[1]],[1,[.9,1.1]]],{p:'P03',t:3,f:[.5,.42],z:1.3,v:['0'],m:[.497,.3,.045],n:.1},{p:'P03',t:9.2,f:[.2,.45],z:2,v:['1'],m:[.08,.36,.04],n:.1},{p:'P04',t:2.2,f:[.45,.5],z:1.12,v:['0:0'],n:.08,luz:1.25}],
[[[1,[.75,1.25]],[1,[1]]],{p:'P05',t:.8,f:[.1,.52],z:2.1,v:['P04.0:1'],b:'a',luz:1.35,n:.12},{p:'P05',t:4,f:[.53,.6],z:1.6,v:['0'],m:[.742,.52,.03],ev:[[.335,.62,.03]],luz:1.35,n:.12},{p:'P06',t:1.9,f:[.5,.55],z:1.08,rot:['Click!',.84,.24,.8],n:.1}],
[[[1,[1.25,.75]],[1,[.8,1.2]]],{p:'P07',t:6.4,f:[.68,.6],z:1.6,luz:1.3,n:.1},{p:'P08',t:2,f:[.5,.42],z:1.05,v:['0'],b:'b',l:'c'},{p:'P09',t:1.3,f:[.5,.5],z:1.12,v:['0'],m:[.525,.53,.09]},{p:'P10',t:1.2,f:[.42,.45],z:1.3,n:.12}],
[[[1,[1.1,.9]],[1,[.85,1.15]]],{p:'P10',t:3.6,f:[.44,.42],z:1.3,rot:['Wooo!',.78,.26]},{p:'P11',t:1.3,f:[.5,.38],z:2.1},{p:'P12',t:2.1,f:[.5,.42],z:1.12,v:['0'],m:[.5,.45,.06],b:'b'},{p:'P13',t:1.1,f:[.5,.55],z:2,v:['0'],m:[.585,.53,.03],ev:[[.44,.52,.035]],b:'a',an:200}],
[[[1,[1]],[1.15,[1.1,.9]]],{p:'P13',t:5.4,f:[.32,.47],z:1.4,v:['1'],m:[.14,.53,.03],ev:[[.44,.52,.03]],b:'a',l:'i',rot:['Bang!',.5,.42,.9]},{p:'P14',t:1.1,f:[.55,.52],z:1.25,v:['P13.2'],m:[.71,.62,.03],ev:[[.62,.6,.03],[.54,.62,.03]],rot:['Pow!',.2,.76,.8],n:.12},{p:'P15',t:2.3,f:[.5,.45],z:1.15,v:['0'],m:[.525,.33,.07]}]],
A2:[
[[[1.1,[1]],[1,[.7,1.1,1.1]]],{p:'P01',t:3.3,f:[.5,.5],z:1.2,n:.1,luz:1.15},{p:'P02',t:2.8,f:[.66,.42],z:1.6,rot:['Crack!',.34,.3],n:.12},{p:'P03',t:3.3,f:[.3,.5],z:1.4,v:['0'],n:.12},{p:'P03',t:7,f:[.36,.55],z:1.2,tx:'Three fighters give chase. The jump leaves them far behind.',b:'a',n:.12}],
[[[1.05,[1.15,.85]],[1,[1]]],{p:'P04',t:2.6,f:[.42,.45],z:1.55,v:['0'],m:[.4,.52,.04],ev:[[.5,.6,.03]]},{p:'P04',t:8,f:[.5,.55],z:2.9,v:['1'],m:[.5,.61,.025]},{p:'P05',t:4,f:[.5,.46],z:1.15,v:['0'],m:[.275,.62,.025],b:'a',l:'i',an:300}],
[[[1,[1]]],{p:'P06',t:4.3,tp:[.5,.3],th:88}]],
A2A:[[[[1.1,[1]],[1,[.7,1.1,1.1]]],{p:'P01',t:3.3,f:[.5,.5],z:1.2,n:.1,luz:1.15},{p:'P02',t:2.8,f:[.66,.42],z:1.6,rot:['Crack!',.34,.3],n:.12},{p:'P03',t:3.3,f:[.3,.5],z:1.4,v:['0'],n:.12},{p:'P03',t:7.3,f:[.42,.5],z:1.3,rot:['Ratatat!',.7,.74,.9],n:.12}]],
A3:[
[[[1,[1]],[1.1,[1.1,.9]]],{p:'P01',t:2.8,f:[.55,.5],z:1.05,rot:['Vrooom!',.24,.3]},{p:'P02',t:4,f:[.5,.48],z:1.25,v:['0'],b:'b'},{p:'P03',t:2.3,f:[.5,.53],z:2.4,tx:'Admiral Hask escapes through the wreckage.'}],
[[[1,[.85,1.15]],[1.1,[.75,1.25]]],{p:'P04',t:3.8,f:[.42,.52],z:1.25,n:.12},{p:'P05',t:5,f:[.52,.5],z:1.25,tx:'The Frontier. Beyond it there are no buoys, no routes, no maps.',n:.08},{p:'P06',t:1.7,f:[.5,.45],z:1.15,v:['0'],b:'a',rot:['Crack!',.8,.56,.8]},{p:'P07',t:7.8,f:[.53,.45],z:1.35,v:['0'],luz:1.2}],
[[[1,[1]],[1.05,[1]]],{p:'P08',t:6.3,f:[.38,.45],z:1.3,v:['0'],l:'i',b:'a',an:190},{p:'P09',t:2,f:[.5,.35],z:1.12,v:['0','1'],m:[[.28,.33,.05],[.7,.28,.05]],ev:[[.28,.33,.05],[.7,.28,.05]],b:['a','b'],l:['i','d']}],
[[[1,[1]]],{p:'P10',t:6.2,tp:[.5,.3]}],
[[[1,[1]]],{p:'P11',t:6.4,f:[.45,.5],z:1.1,v:['0'],m:[.33,.735,.02],b:'b',l:'i',luz:1.4,n:.06,li:70}]],
B1:[
[[[1,[.8,1.2]],[1.1,[.8,1.2]]],{p:'P01',t:3.8,f:[.45,.42],z:1.05,v:['0'],b:'b'},{p:'P02',t:7.9,f:[.6,.5],z:1.15,v:['0'],luz:1.25,n:.08,b:'a'},{p:'P03',t:3.9,f:[.42,.55],z:1.5,n:.12},{p:'P04',t:7.2,f:[.6,.5],z:1.15,v:['0'],b:'b',n:.12}],
[[[1,[.8,1.2]],[1.1,[1,1]]],{p:'P05',t:4.3,f:[.3,.6],z:1.5,v:['0'],n:.12},{p:'P05',t:7.8,f:[.5,.5],z:1.55,et:[['Captain Amber',.33,.86],['Tobias',.7,.86]],n:.1},{p:'P06',t:2.3,f:[.68,.52],z:1.3,rot:['Thunk!',.27,.24]},{p:'P07',t:3.5,f:[.5,.3],z:1.7,v:['0'],m:[.5,.22,.035],ev:[[.57,.33,.03]],b:'b'}],
[[[1,[1]]],{p:'P08',t:5.2,tp:[.5,.34]}]],
B2:[
[[[1.1,[1]],[1,[1,1]]],{p:'P01',t:3.7,f:[.5,.45],z:1.15,tx:'The golden harpoon, driven into the Elder’s heart.',n:.12},{p:'P02',t:2.3,f:[.45,.5],z:1.5,v:['0'],b:'b',l:'d',rot:['Crack!',.74,.24]},{p:'P03',t:5.5,f:[.5,.6],z:1.2,tx:'Silence. And the heart beats again.',b:'a',n:.1}],
[[[1.25,[1]],[1,[1,1,1]]],{p:'P04',t:5.3,f:[.5,.5],z:1.05,v:['0'],b:'b',l:'i',an:230,n:.1},{p:'P05',t:1.9,f:[.5,.55],z:1.5,tx:'The Cantors hear it.',et:[['Mother Psalm',.5,.93]],n:.08},{p:'P05',t:4.4,f:[.4,.5],z:1.45,tx:'The whalers hear it.',et:[['Captain Amber',.42,.9]],n:.1},{p:'P05',t:7,f:[.62,.5],z:1.4,tx:'And the pod answers.',n:.12}],
[[[1,[1,1]],[1,[1]]],{p:'P06',t:2.1,f:[.55,.5],z:1.15,v:['0'],n:.08},{p:'P07',t:7.8,f:[.5,.56],z:2,v:['0'],b:'a',l:'i',an:128},{p:'P08',t:4,f:[.47,.52],z:1.7,v:['0'],m:[.387,.66,.035],ev:[[.5,.6,.03]],an:250,n:.12}],
[[[1,[1]],[1.05,[1.1,.9]]],{p:'P09',t:7.2,f:[.45,.5],z:1.15,v:['0'],b:'b',l:'d',an:220,luz:1.35,n:.06},{p:'P10',t:2.3,f:[.5,.5],z:1.1,v:['0'],m:[.525,.52,.09]},{p:'P11',t:3.5,f:[.5,.55],z:1.2,n:.1}]],
C1:[
[[[1,[.8,1.2]],[1.05,[1,1,1]]],{p:'P01',t:2.7,f:[.42,.5],z:1.4,rot:['Bzzzz!',.7,.78,.8]},{p:'P02',t:4.1,f:[.5,.6],z:1.25,v:['0'],b:'a',l:'i',an:112,n:.1},{p:'P03',t:2.5,f:[.5,.5],z:1.4,v:['0'],luz:1.4,n:.06},{p:'P03',t:5.8,f:[.5,.6],z:2.3,rot:['Crash!',.68,.8,.9]},{p:'P03',t:9.2,f:[.5,.5],z:1.4,n:.08}],
[[[1,[1.1,.9]],[1.1,[1]]],{p:'P04',t:3.2,f:[.55,.5],z:1.05,tx:'A colony on the Frontier, on an ordinary afternoon.',n:.08},{p:'P04',t:7.5,f:[.55,.5],z:1.6,n:.1},{p:'P04',t:9.6,f:[.5,.5],z:1.1,v:['0'],n:.12}],
[[[1,[1]],[1.05,[.75,1.25]]],{p:'P05',t:6.2,f:[.45,.45],z:1.1,v:['0'],b:'b',l:'i',rot:['Bang!',.76,.34,.8]},{p:'P06',t:5.8,f:[.565,.33],z:3.4,v:['0'],b:'a'},{p:'P06',t:5.8,f:[.5,.3],z:1.6,v:['1'],m:[.5,.22,.035],ev:[[.57,.33,.03]],b:'b',an:240}],
[[[1,[1]]],{p:'P07',t:5.5,tp:[.5,.34]}]],
C2:[
[[[1,[1.15,.85]],[1.1,[1]]],{p:'P01',t:2.8,f:[.4,.55],z:1.4,v:['0'],b:'a',l:'i',an:190},{p:'P02',t:3.2,f:[.52,.45],z:1.3,v:['0'],b:'b'},{p:'P03',t:3.4,f:[.5,.6],z:1.15,v:['0:0'],b:'a',l:'i',an:170,n:.1}],
[[[1,[1]]],{p:'P03',t:10.1,f:[.5,.5],z:1,v:['0:1','1'],b:['a','b'],l:['i','d'],n:.1}],
[{3:[[1,[1,1]],[1.05,[1]]],4:[[1,[1.2,.8,.8]],[1.05,[1]]]},{p:'P04',t:3.4,f:[.5,.45],z:1.2,v:['0'],b:'b'},{p:'P05',t:2.5,f:[.52,.5],z:1.3,tx:'Without its heart, the Mother Hive closes.',n:.1},{p:'P05',t:5.7,f:[.5,.5],z:1.6,n:.08},{p:'P06',t:5.4,f:[.55,.46],z:1.08,v:['0'],m:[.4,.52,.03],b:'a',n:.1}],
[[[1,[1,1]],[1.05,[1]]],{p:'P07',t:2.7,f:[.3,.5],z:1.8,v:['0:0'],m:[.275,.62,.03]},{p:'P07',t:8.1,f:[.45,.42],z:1.25,v:['0:1'],b:'b',n:.08},{p:'P08',t:9.2,f:[.55,.5],z:1.1,v:['0'],b:'b',l:'d',luz:1.4,n:.05}]],
D1:T=>[
[[[1,[1]],[1.05,[1,1]]],{p:'P01',t:5.6,f:[.5,.5],z:1.1,v:['0'],n:.1,b:'a',l:'c'},{p:'P02',t:4.2,f:[.45,.5],z:1.2,v:['0'],n:.1},{p:'P03',t:7.1,f:[.5,.55],z:1.2,n:.08}],
[{2:[[1,[1]],[1,[1]]],3:[[1,[1,1]],[1,[1]]],4:[[1,[1,1]],[1,[1,1]]]},{p:'P04',t:4.6,f:[.45,.55],z:T('P05')?1.25:1.1,v:['0:0-1'],luz:1.4,n:.06},{p:'P04',t:7.8,f:[.45,.55],z:T('P05')?1.25:1.1,v:['0:2'],luz:1.4,n:.06},{p:'P05',t:2.3,f:[.5,.42],z:1.15,v:['0'],b:'b'},{p:'P05+',t:3.2,f:[.5,.42],z:1.15,v:['0'],b:'b'}],
[[[1,[1.1,.9]],[1.05,[1]]],{p:'P06',t:2.5,f:[.45,.5],z:1.15,tx:'The Armada is searching too. And it doesn’t ask.',b:'b',rot:['Craaack!',.72,.3,.9],n:.08},{p:'P06',t:7.5,f:[.52,.55],z:2.1,et:[['Captain Venn, of the Armada',.52,.92]],n:.08},{p:'P07',t:4.8,f:[.5,.3],z:1.5,v:['0'],m:[.5,.22,.035],an:230}],
[[[1,[1]]],{p:'P08',t:5.2,tp:[.5,.34]}]],
D2:T=>[
[[[1,[.85,1.15]],[1.15,[1]]],{p:'P01',t:.7,f:[.5,.5],z:1,v:['0'],m:[.5,.38,.06],b:'a',l:'i',an:122,n:.12},{p:'P02',t:1.2,f:[.5,.5],z:1.35,v:['0:0'],b:'a',l:'i'},{p:'P02',t:10.5,f:[.5,.55],z:1.05,v:['0:1-2'],b:'a',l:'i',an:200,n:.12}],
[[[1,[1]],[1.05,[1.05,.7,.95]]],{p:'P03',t:1.2,f:[.5,.55],z:1.1,v:['0:0'],l:'c',luz:1.3,n:.08},{p:'P03',t:5.9,f:[.56,.52],z:1.3,v:['0:1'],an:140,l:'i',luz:1.2,n:.08},{p:'P03',t:8.3,f:[.5,.5],z:1.2,luz:1.3,n:.06},{p:'P03',t:10.7,f:[.5,.5],z:1.25,v:['0:2'],b:'b',luz:1.2,n:.08}],
...(T('(Varo)')?[[{2:[[1,[1.2,.8]]],3:[[1,[1]],[1.05,[1,1]]]},{p:'P04',t:4.1,f:[.55,.55],z:1.1,v:['0'],b:'a',l:'i',luz:1.15},{p:'P04',t:9.6,f:[.35,.6],z:2,v:['1'],m:[.315,.66,.05]},{p:'P04',t:12.3,f:[.7,.62],z:2,v:['2'],b:'a'}]]:[]),
...(T('(Zhe)')?[[{2:[[1.05,[1]],[1,[1]]],3:[[1,[1]],[1.05,[1,1]]]},{p:'P04',t:6.9,f:[.52,.5],z:1.1,v:['0'],b:'b',l:'i',an:220},{p:'P04',t:9.7,f:[.49,.62],z:1.9,v:['1'],m:[.5,.68,.05]},{p:'P04',t:13.8,f:[.49,.66],z:2.7,v:['2'],m:[.5,.68,.05]}]]:[]),
[[[1,[1,1]],[1.05,[1]]],{p:'P05',t:4.2,f:[.54,.4],z:1.12,v:['0'],b:'b'},{p:'P06',t:6.9,f:[.66,.6],z:2,v:['0'],luz:1.25,n:.08},{p:'P07',t:5.8,f:[.55,.52],z:1.1,n:.08}]],
D3:[
[[[1.1,[1]],[1,[1,1]]],{p:'P01',t:3.8,f:[.5,.52],z:1.1,v:['0'],m:[.5,.5,.06],b:'a',l:'i',n:.12},{p:'P02',t:5.8,f:[.5,.55],z:1.3,v:['0:0-1'],b:'b'},{p:'P02',t:7.5,f:[.5,.55],z:1.05,v:['0:2'],b:'b',luz:.95}],
[[[1,[1]],[1.1,[1,1,1.1]]],{p:'P03',t:4.8,f:[.5,.6],z:1.12,v:['0'],luz:1.6,n:.05},{p:'P04',t:5.4,f:[.55,.6],z:1.5,v:['0:0'],n:.1},{p:'P05',t:3.1,f:[.6,.6],z:1.3,v:['P04.0:1-2'],luz:1.35,n:.06},{p:'P05',t:10,f:[.5,.5],z:1.15,tx:'Outside, the fog doesn’t part.',b:'a',n:.08}]],
E1:T=>[
[[[1,[1,1]],[1.05,[1.15,.85]]],{p:'P01',t:3.3,f:[.5,.42],z:1.1,v:['0'],b:'b'},{p:'P02',t:2.4,f:[.5,.42],z:1.1,v:['0:0'],b:'b'},{p:'P02',t:7.1,f:[.5,.5],z:1.35,v:['0:1'],n:.1,luz:1.15},{p:'P03',t:3.1,f:[.5,.5],z:1.1,v:['0'],b:'b',n:.12}],
[[[1,[1.1,.9]],[1,[.9,1.1]]],{p:'P04a',t:3.3,f:[.5,.55],z:1.3,et:[['Admiral Hask',.48,.93]],luz:1.35,n:.08},{p:'P04b',t:4,f:[.52,.58],z:2,et:[['Red Eye',.52,.94]],luz:1.2,n:.1},{p:'P04c',t:3.3,f:[.62,.52],z:1.35,et:[['The one who sleeps at the Frontier',.6,.9]],n:.08},{p:'P04d',t:3.8,f:[.45,.5],z:1.15,et:[['The Buyer',.5,.88]],luz:1.4,n:.06,li:80}],
...(T('P06a')?[[[[1.1,[1]],[1,[1]]],{p:'P05',t:9.3,f:[.55,.5],z:1.05,tx:'Where there weren’t even stars, the Ark.',l:'i',n:.08},{p:'P06a',t:3.7,f:[.45,.5],z:1.3,v:['0'],m:[.275,.62,.03],luz:1.15}],
[{2:[[1.2,[1]],[.9,[1]]],3:[[1.2,[1]],[.9,[.8,1.2]]]},{p:'P06b',t:3.8,f:[.46,.76],z:1.06,v:['0'],m:[.4,.52,.035],ev:[[.51,.72,.03]],b:'a',l:'d',an:250,n:.12},{p:'P06c',t:3.3,f:[.5,.42],z:1.1,v:['0'],b:'b'},{p:'P07',t:3.8,f:[.5,.42],z:1.2,v:['0'],m:[.475,.33,.055]}]]
:[[{3:[[.85,[1]],[1.25,[1.2,.8]]],4:[[.85,[1]],[1.25,[1.2,.7,1]]]},{p:'P05',t:9.3,f:[.55,.5],z:1.05,tx:'Where there weren’t even stars, the Ark.',l:'i',n:.08},{p:'P06b',t:3.8,f:[.52,.76],z:1.2,v:['0'],m:[.4,.52,.035],ev:[[.51,.72,.03]],b:'a',l:'d',an:200,n:.12},{p:'P06c',t:3.3,f:[.5,.42],z:1.1,v:['0'],b:'b'},{p:'P07',t:3.8,f:[.52,.42],z:1.2,v:['0'],m:[.475,.33,.055]}]]),
[[[1,[1]]],{p:'P08',t:5.8,tp:[.27,.34],ta:.5}]],
E2:T=>[
[[[1.3,[1]],[.9,[.85,1.15]]],{p:'P01',t:3.9,f:[.46,.72],z:1.02,v:['0'],b:'a',l:'d',an:230,n:.1,luz:1.2},{p:'P02',t:1.6,f:[.53,.64],z:1.36,v:['0:0'],n:.12},{p:'P02',t:8.5,f:[.68,.6],z:1.35,v:['0:1'],b:'a',l:'d',n:.1}],
...(T('(Varo)')?[[[[1.3,[1]],[.9,[1,1]]],{p:'P03',t:5.3,f:[.5,.74],z:1.02,v:['0'],b:'a',l:'d',an:230,n:.1},{p:'P03',t:7.6,f:[.24,.38],z:1.9,v:['1'],m:[.222,.37,.06],n:.1},{p:'P03',t:11.5,f:[.67,.76],z:3,v:['2'],m:[.67,.8,.02],n:.1}]]:[]),
...(T('(Zhe)')?[[[[1,[1]]],{p:'P03',t:3.7,f:[.5,.45],z:1.1,v:['0'],m:[.45,.36,.06],n:.1}]]:[]),
...(T('El Archivero')?[[[[1,[1]]],{p:T('(Varo)')||T('(Zhe)')?'P03+':'P03',t:3.6,f:[.5,.5],z:1.05,v:['0'],m:[.5,.5,.06],l:'i',n:.1}]]:[]),
[[[1.2,[1]],[1,[1]]],{p:'P04',t:3.3,f:[.42,.45],z:1.05,v:['0'],m:[.33,.5,.04],ev:[[.6,.4,.05],[.14,.45,.04]],n:.12},{p:'P04',t:6,f:[.66,.45],z:2.2,n:.1}]],
E3:[
[[[1,[1,1]],[1.05,[1,1,1]]],{p:'P01',t:2.1,f:[.55,.6],z:2,tx:'You leave the ship’s log in a beacon, in case anyone asks.',n:.1},{p:'P01',t:7.2,f:[.45,.5],z:1.2,n:.12},{p:'P02',t:2.1,f:[.5,.42],z:1.6,n:.12},{p:'P02',t:4.9,f:[.5,.42],z:1.6,n:.12},{p:'P02',t:7.7,f:[.5,.62],z:3,n:.12}],
[[[1,[1]]],{p:'P03',t:5.8,f:[.5,.5],n:.12}],
[[[1.3,[1]],[1,[1]]],{p:'P04',t:3.5,f:[.5,.42],z:1.15,n:.1},{p:'P05',t:.9,f:[.5,.52],z:1.6}],
[[[1,[.75,1.25]]],{p:'E5 P01',t:6.5,f:[.24,.5],z:1.05,v:['0'],n:.12},{p:'E5 P01',t:9,papel:1,v:['1'],b:'b',l:'c'}],
[[[1,[.8,1.2]]],{p:'E5 P02',t:1.9,f:[.5,.5],z:1.05,v:['0:0'],b:'b',luz:1.3,n:.1,li:60},{p:'E5 P02',t:13.1,f:[.5,.42],z:1.5,v:['1','2:1'],m:[.5,.42,.05],b:['a','b'],luz:1.4,n:.05,li:90}],
[[[1,[1]]],{p:'E5 P03',t:6.4}]],
E4:[
[[[1.05,[1]],[1,[1.1,.9]]],{p:'P01',t:4.9,f:[.6,.84],z:2.8,tx:'You fit the key into the frame. And the door obeys.',l:'i',b:'a',an:180,n:.12},{p:'P02',t:4.6,f:[.4,.64],z:1.15,n:.1,luz:1.15},{p:'P02',t:8.4,f:[.41,.64],z:1.2,rot:['Dooong!',.77,.15,.74],n:.08,luz:1.15}],
[[[1,[1,1,1,1]],[1.15,[1,1]]],{p:'P03',t:.9,f:[.5,.42],z:1.1,tx:'The lights go out.',b:'b'},{p:'P03',t:2.6,f:[.5,.42],z:1.1},{p:'P03',t:6.2,f:[.5,.42],z:1.1,tx:'One by one.',b:'b'},{p:'P03',t:8.4,f:[.5,.42],z:1.1,luz:1.15,n:.1},{p:'P04',t:2.1,f:[.5,.62],z:1.18,tx:'The Guardian bows.',l:'d',n:.1},{p:'P05',t:4.2,f:[.5,.5],z:1.05,tx:'Behind you, the Ark goes dark.',b:'b',n:.08,luz:1.2}],
[{2:[[1,[1]],[1.25,[1]]],3:[[1,[1]],[1.25,[.6,1.4]]]},{p:'E5 P01',t:4.9,f:[.36,.76],z:1.3,v:['0'],b:'a',l:'d',an:240,n:.1},{p:'E5 P01',t:14.7,f:[.6,.84],z:2,pluma:1,n:.1},{p:'E5 P01',t:15,papel:1,v:['1'],b:'b',l:'c'}],
[[[1,[.8,1.2]]],{p:'E5 P02',t:1.9,f:[.5,.5],z:1.05,v:['0:0'],b:'b',luz:1.3,n:.1,li:60},{p:'E5 P02',t:13.1,f:[.5,.42],z:1.5,v:['1','2:1'],m:[.5,.42,.05],b:['a','b'],luz:1.4,n:.05,li:90}],
[[[1,[1]]],{p:'E5 P03',t:6.4,tp:[.5,.6]}]],
F4:[[[[1,[1]]],{p:'P02',t:4.1,tp:[.64,.36],ta:.6,oye:'F4 P01'}],[[[1,[1]]],{p:'P03',t:3.5,f:[.5,.5],z:1.05,tit:['Something new awakens','The chart now has all three of its lights'],tp:[.5,.82],ta:.95,th:58}]]};
CMC_GUION.A2B=CMC_GUION.A2.slice(1);CMC_GUION.E5=CMC_GUION.E4.slice(2);
const CMC_OMITE=['E5 P02.0.1','E5 P02.2.0'];
;
const CMC_X0=8,CMC_X1=632,CMC_Y0=8,CMC_Y1=336,CMC_G=6;
const CMC_REJ={1:[[1,[1]]],2:[[1,[1,1]]],3:[[1,[1]],[1,[1,1]]],4:[[1,[4,5]],[1,[5,4]]],5:[[1,[1,1]],[1,[1,1,1]]]};
function cmcRejilla(G,n){const P=[],suma=L=>L.reduce((a,b)=>a+b,0),ta=suma(G.map(f=>f[0])),AL=CMC_Y1-CMC_Y0,AN=CMC_X1-CMC_X0;let y=CMC_Y0,ya=[CMC_Y0,CMC_Y0];
G.forEach(([al,W2],i)=>{y+=AL*al/ta;const fin=i===G.length-1,s=(n+i)%2?9:-9,yb=fin?[CMC_Y1,CMC_Y1]:[y+s-CMC_G/2,y-s-CMC_G/2],en=(q,X)=>q[0]+(q[1]-q[0])*(X-CMC_X0)/AN,ta2=suma(W2),in0=G.length===1?24:11;let x=CMC_X0,xa=[CMC_X0,CMC_X0];
W2.forEach((w,j)=>{x+=AN*w/ta2;const ult=j===W2.length-1,c=(n+i+j)%2?in0:-in0,xb=ult?[CMC_X1,CMC_X1]:[x+c-CMC_G/2,x-c-CMC_G/2];P.push([xa[0],en(ya,xa[0]),xb[0],en(ya,xb[0]),xb[1],en(yb,xb[1]),xa[1],en(yb,xa[1])]);xa=[xb[0]+CMC_G,xb[1]+CMC_G]});ya=[yb[0]+CMC_G,yb[1]+CMC_G]});return P}
const cmcId=(peli,p)=>{const m=p.n.match(/^([A-F]\d) (P\d+\w?)/);return m?m[1]+' '+m[2]:peli+' '+((p.n.match(/P\d+/)||[''])[0])};
const cmcFrases=t=>t.split(/(?<=[.!?…»”])\s+(?=[A-ZÁÉÍÓÚÑ¿¡«“])/);
const cmcMuda=K=>K.cap==='zhe'&&!(K.opc&&K.opc.voz)&&!((typeof LEG!=='undefined'&&LEG.arcos||{}).zhe||{}).voz;
function cmcPaginas(K){const POR=new Map(),ID=new Map();for(const p of K.LISTA){let k=cmcId(K.peli,p);while(POR.has(k))k+='+';POR.set(k,p);ID.set(p,k)}
const TXT=new Map([...POR].map(([k,p])=>[k,p.voces.filter(v=>!(v[3]&&v[3].sub===0)).map(v=>({q:v[2],F:cmcFrases(K.textoDe(v[0])||''),t:v[1]})).filter(l=>l.F[0])])),HECHO=new Set(CMC_OMITE),PG=[],muda=cmcMuda(K),HABLA=/^(D2 P04|E2 P03|E5)/;
const pid=q=>/^[A-F]\d /.test(q)?q:K.peli.slice(0,2)+' '+q,tiene=t=>K.LISTA.some(p=>p.n.includes(t));
const linea=(q,propio)=>{const m=String(q).match(/^(?:(.+)\.)?(\d+)(?::(\d+)(?:-(\d+))?)?$/),k=m[1]?pid(m[1]):propio,l=(TXT.get(k)||[])[+m[2]];if(!l)return null;const a=m[3]!=null?+m[3]:0,b=m[3]!=null?+(m[4]??m[3]):l.F.length-1;for(let i=a;i<=b;i++)HECHO.add(k+'.'+m[2]+'.'+i);const x=l.F.slice(a,b+1).join(' ');return x?{q:l.q,x,tiza:muda&&l.q==='cap'&&!HABLA.test(k)}:null};
const nueva=(A,p,k)=>{const V=[];for(const t of[].concat(A.tx||[]))V.push({q:'voz',x:t,anade:1});for(const q of A.v||[]){const l=linea(q,k);if(l)V.push(l)}
if(A.papel&&!V.length&&typeof EPILOGOS!=='undefined'){const n=(K.opc&&K.opc.fin)??(((LEG.arcos||{})[K.cap]||{}).fin||0),x=(EPILOGOS[K.cap]||[])[n-1];if(x)V.push({q:'cap',x})}return{p,t:A.t??p.dur*.62,A,V,k}};
const G=CMC_GUION[K.peli]||[];for(const[g,...L]of typeof G==='function'?G(tiene):G){const U=L.filter(A=>POR.has(pid(A.p))&&!(A.pluma&&muda)).map(A=>nueva(A,POR.get(pid(A.p)),pid(A.p))).filter(v=>!v.A.v||v.V.length);if(U.length)PG.push({U,g:Array.isArray(g)?(U.length===L.length?g:null):g[U.length]})}
K.LISTA.forEach((p,ix)=>{const k=ID.get(p),falta=[];(TXT.get(k)||[]).forEach((l,i)=>{const F=l.F.filter((_,j)=>!HECHO.has(k+'.'+i+'.'+j));if(F.length)falta.push({q:l.q,x:F.join(' '),t:l.t})});if(!falta.length)return;const ya=PG.flatMap(q=>q.U).filter(v=>v.k===k);if(ya.length){ya[ya.length-1].V.push(...falta);return}
const ant=K.LISTA.slice(0,ix).map(q=>ID.get(q));let d=-1;PG.forEach((q,i)=>{if(q.U.some(v=>ant.includes(v.k)))d=i});PG.splice(d+1,0,{U:falta.map(l=>({p,t:Math.min(p.dur-.1,l.t+.9),A:{},V:[l],k})),g:null})});
const ANT={},CUAL={};return PG.map(({U,g},i)=>{const T=cmcRejilla(g||CMC_REJ[Math.min(5,U.length)],i);return U.map((v,j)=>{const a=ANT[v.k]||0;ANT[v.k]=v.t;const otro=PG.flatMap(q=>q.U).filter(q=>q.k===v.k);const n0=CUAL[v.k]=(CUAL[v.k]??-1)+1;return{...v,n0,pol:T[j],ini:Math.min(a,v.t),ult:otro[otro.length-1]===v}})})}
const cmcCaja=p=>{let a=1e9,b=1e9,c=-1e9,d=-1e9;for(let i=0;i<p.length;i+=2){a=Math.min(a,p[i]);c=Math.max(c,p[i]);b=Math.min(b,p[i+1]);d=Math.max(d,p[i+1])}return[a,b,c-a,d-b]};
function cmcEncuadre(FW,FH,w,h,A){const esc=Math.max(w/FW,h/FH)*(A.z||1.02),vw=w/esc,vh=h/esc,f=A.f||[.5,.5];return{x:limT(f[0]*FW-vw/2,0,FW-vw),y:limT(f[1]*FH-vh/2,0,FH-vh),vw,vh}}
const CMC_NP=/(?<![’'])\b(?!(?:of|the|in|into|and|to|a|by|on)\b)[a-z]\w*/gi;
const cmcFrase=t=>t===t.toUpperCase()?t.split(' · ').map(q=>aFrase(q.trim()).replace(CMC_NP,m=>/^(i{1,3}|iv)$/i.test(m)?m.toUpperCase():/^carta/i.test(m)?'Void Chart':m[0].toUpperCase()+m.slice(1).toLowerCase())).join(' · '):t;
function cmcPapel(w,h,tiza){const[c,g]=cv2(w,h),q=(a,b,l,al,col)=>{g.fillStyle=col;g.fillRect(a,b,l,al)};q(0,0,w,h,tiza?'#4a3020':'#5a3c26');for(let i=0;i<46;i++)q(h2r(i,3)*w,h2r(i,7)*h,20+h2r(i,9)*70,1,tiza?'#5f4029':'#6d4a2f');
const x=w*.09,y=h*.07,an=w*.82,al=h*.86;q(x+5,y+6,an,al,'#0009');q(x-2,y-2,an+4,al+4,'#050409');if(tiza){q(x,y,an,al,'#8a5c38');q(x+7,y+7,an-14,al-14,'#050409');q(x+9,y+9,an-18,al-18,'#1d2a2a');for(let i=0;i<26;i++){g.globalAlpha=.05;q(x+12+h2r(i,1)*(an-90),y+12+h2r(i,2)*(al-30),60,2,'#fff')}g.globalAlpha=1;return c}
q(x,y,an,al,'#f1e7c9');for(let j=0;j<al;j+=2)for(let i=0;i<16;i+=2)if(punto(i*2,j*2)<.5-i/34)q(x+i,y+j,2,2,'#cdbd92');for(let i=0;y+34+i*15<y+al-8;i++)q(x+20,y+34+i*15,an-34,.67,'#c9b98f');q(x+17,y,.9,al,'#d8552e88');letraT&&(g.font='11px "Jersey 10"',g.fillStyle='#8a7858',g.fillText('Ship’s log',x+24,y+20));return c}
async function cmcVineta(K,v){const p=v.p,A=v.A;if(!p._pre){p._pre=1;try{p.pre&&await p.pre()}catch(e){console.error('recursos',p.n,e)}}
const{F,f,FW,FH}=K;f.setTransform(R,0,0,R,0,0);f.globalAlpha=1;f.globalCompositeOperation='source-over';f.filter='none';f.save();K.alarma.on=0;K.callado(1);
const TX=[],ft=f.fillText;f.fillText=(t,x,y)=>{TX.push([String(t),x,y,parseFloat((f.font.match(/([\d.]+)px/)||[0,8])[1]),f.globalAlpha])};const dib=()=>{try{p.dib(v.t)}catch(e){console.error(p.n,e)}};dib();delete f.fillText;const gr=TX.filter((q,i)=>q[3]>=20&&!TX.some((o,j)=>j<i&&o[0]===q[0]&&o[3]===q[3]&&Math.abs(o[1]-q[1])<5&&Math.abs(o[2]-q[2])<5));if(TX.length&&!gr.length&&!A.tit){f.setTransform(R,0,0,R,0,0);f.globalAlpha=1;dib()}
if(A.tit)v.tit=A.tit;else if(gr.length&&A.tit!==0){const F2=new Map();for(const q of gr){const k=Math.round(q[2]/8);F2.set(k,[...(F2.get(k)||[]),q])}const lin=[...F2.entries()].sort((a,b)=>a[0]-b[0]).map(([,l])=>l.sort((a,b)=>a[1]-b[1]).map(q=>q[0]).join('').trim().replace(/ +/g,' ')),junta=t=>/^(\S {1,3})+\S$/.test(t)?t.replace(/ {2,}/g,'_').replace(/ /g,'').replace(/_/g,' '):t,peq=[...new Set(TX.filter(q=>q[3]<20).map(q=>junta(q[0])))];v.tit=[cmcFrase(lin.join(' ')),peq.map(t=>t===t.toUpperCase()?t.split(' · ').map(q=>aFrase(q.trim())).join(' · '):t).join('\n')]}
K.callado(0);f.restore();K.alarma.on=0;
const[bx,by,bw,bh]=cmcCaja(v.pol),E=v.E=cmcEncuadre(FW,FH,bw,bh,A);v.caja=[bx,by,bw,bh];
if(A.papel)v.im=cmcPapel(bw,bh,cmcMuda(K));
else if(!A.losa){const s=document.createElement('canvas');s.width=Math.ceil(bw*R);s.height=Math.ceil(bh*R);const g=s.getContext('2d');g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';const r=F._r||R;_di.call(g,F,E.x*r,E.y*r,E.vw*r,E.vh*r,0,0,s.width,s.height);v.im=entintaVineta(s,{neg:A.n??.15,luz:A.luz,sat:A.sat,bor:1.2,b:A.li||20})}
const suyo=q=>q[0]>=v.ini-.01&&(v.ult||q[0]<=v.t+.4);v.son=(p.son||[]).filter(suyo);v.ton=(p.ton||[]).filter(suyo);if(A.oye){const o=K.LISTA.find(q=>q.n.includes(A.oye));if(o){v.son=[...(o.son||[]),...v.son];v.ton=[...(o.ton||[]),...v.ton]}}v.lista=1}
let CALLADO_CMC=0;
function leeComic(K){window.CMC_LISTO=0;const{c,x,JU}=K,PG=cmcPaginas(K),capa=document.createElement('div');capa.className='cmc';JU.appendChild(capa);
let pag=0,vin=-1,vivo=1,anim=null,tm=0,fase='carga',raf=0,puestos=[];const base=document.createElement('canvas');base.width=W*R;base.height=H*R;const b=base.getContext('2d');b.setTransform(R,0,0,R,0,0);
const pie=document.createElement('div');pie.className='cmc-pie';capa.appendChild(pie);const zona=document.createElement('div');zona.className='cmc-txt';capa.appendChild(zona);
const mar=document.createElement('div');mar.className='cmc-mar';capa.appendChild(mar);const marcas=()=>{mar.innerHTML=PG.map((_,i)=>`<i${i<=pag?' class="on"':''}></i>`).join('')};
const fin=salt=>{if(!vivo)return;vivo=0;clearTimeout(tm);cancelAnimationFrame(raf);removeEventListener('keydown',tecla,true);removeEventListener('resize',coloca);capa.remove();K.cerrar(salt===true)};
const cola=PG.flat();(async()=>{for(const v of cola){if(!vivo)return;try{await cmcVineta(K,v)}catch(e){console.error('viñeta',v.p.n,e);v.lista=1}if(fase==='carga')intenta();await new Promise(r=>setTimeout(r,anim?90:12))}window.CMC_LISTO=1})();
const cartel=()=>{x.setTransform(R,0,0,R,0,0);x.fillStyle='#050409';x.fillRect(0,0,W,H);const n=PG[pag]?PG[pag].filter(v=>v.lista).length:0,m=PG[pag]?PG[pag].length:1;for(let i=0;i<m;i++){figT(x,[W/2-m*11+i*22+5,H/2-7,W/2-m*11+i*22+20,H/2-7,W/2-m*11+i*22+15,H/2+7,W/2-m*11+i*22,H/2+7]);x.fillStyle=i<n?acentoDe()[0]:'#2b2438';x.fill()}};
const limpia=()=>{zona.innerHTML='<svg class="cmc-col" viewBox="0 0 640 360" preserveAspectRatio="none" aria-hidden="true"></svg>';puestos=[]};
const intenta=()=>{if(PG[pag].every(v=>v.lista)){fase='lee';marcas();b.fillStyle='#050409';b.fillRect(0,0,W,H);limpia();vin=-1;sigue()}else cartel()};
const dibV=(g,v,k)=>{const[bx,by,bw,bh]=v.caja;g.save();figT(g,v.pol);g.clip();if(v.A.losa){losaT(g,v.pol,acentoDe());rayasT(g,bx+bw*.5,by+bh*.5,40,Math.min(bw,bh)*.62,Math.max(bw,bh),acentoDe()[1],7,0,1.4)}if(v.im){const z=1+(1-k)*.12;g.drawImage(v.im,0,0,v.im.width,v.im.height,bx-(z-1)*bw/2,by-(z-1)*bh/2,bw*z,bh*z)}g.restore();figT(g,v.pol);g.strokeStyle='#5d5478';g.lineWidth=1;g.stroke()};
const aPag=(v,q)=>{const[bx,by,bw,bh]=v.caja,E=v.E;return[bx+(q[0]*K.FW-E.x)/E.vw*bw,by+(q[1]*K.FH-E.y)/E.vh*bh]};
const rotulo=(g,v,k)=>{const[bx,by,bw,bh]=v.caja;if(v.tit&&k>0){const tp=v.A.tp||[.5,.38],an=v.A.ta||.86,[tam,L]=encajaT(g,v.tit[0],bw*an,v.A.th||Math.min(104,bh*(v.A.losa?.42:.5)),3),al=tam*.74,cy=by+bh*tp[1]-(L.length-1)*al/2+tam*.2,X=bx+bw*tp[0],e=k<1?1.6-.6*k:1;g.save();g.globalAlpha=Math.min(1,k*3);L.forEach((l,i)=>tituloT(g,l,X,cy+i*al,tam,{ali:'center',giro:-.05,e,borde:tam*.12,som:v.A.losa?'#050409':acentoDe()[0]}));if(v.tit[1]){const t2=Math.max(11,Math.min(17,tam*.26)),D=v.tit[1].split('\n').flatMap(q=>lineasT(g,q,t2,bw*an)),y=v.A.losa?cy-tam*.86:cy+(L.length-1)*al+tam*.36+t2*.5;D.forEach((l,i)=>letraT(g,l,X,y+i*t2*1.1,t2,'#ffffff'))}g.restore()}
if(!v.A.rot)return;const[t,rx,ry,rz]=v.A.rot,s=rotuloT(t,Math.round(Math.min(64,bw*.17,bh*.36)*(rz||1))),e=k<1?1.7-.7*k:1;g.save();g.translate(bx+bw*rx,by+bh*ry);g.rotate(-.13);g.globalAlpha=k;g.drawImage(s,-s.width*e/2,-s.height*e/2,s.width*e,s.height*e);g.restore()};
const texto=v=>{const A=v.A,M=A.m?(Array.isArray(A.m[0])?A.m:[A.m]):[];let hab=0;const pon=(cl,l,ret)=>{const d=document.createElement('div');d.className='cmc-b '+cl;if(l.nom){const n=document.createElement('span');n.className='nom';n.textContent=l.nom;d.appendChild(n)}const t=document.createElement('p');t.textContent=l.x;d.appendChild(t);d.style.animationDelay=ret+'s';zona.appendChild(d);puestos.push({d,v,...l,ret,cl})};
v.V.forEach((l,i)=>{const narra=l.q==='voz'||!l.q,q=K.QUIEN[l.q]||['',''],diario=A.papel&&!narra,hb=!narra&&!diario,ant=puestos.filter(o=>o.cl!=='et').pop(),mismo=ant&&ant.q===l.q&&ant.v!==v;pon(diario?'diario'+(cmcMuda(K)?' tiza':''):narra?'narra':'globo'+(l.tiza?' tiza':''),{q:l.q,x:l.x,nom:hb&&!mismo?q[0].split(' · ')[0]:'',m:hb?M[hab++]||null:null,b:[].concat(A.b||[])[i],lado:[].concat(A.l||[])[i]},.1+i*.45)});
(A.et||[]).forEach(e=>{const d=document.createElement('div');d.className='cmc-et';d.textContent=e[0];d.style.animationDelay='.25s';zona.appendChild(d);puestos.push({d,v,et:e,cl:'et'})});coloca()};
const suenaTexto=v=>{for(const q of puestos)if(q.v===v&&q.cl!=='et')setTimeout(()=>{if(vivo&&!CALLADO_CMC)sfx(q.cl.startsWith('globo')?/^¡|!$/.test(q.x||'')?'bocadilloGrito':'bocadillo':'cartela')},q.ret*1000)};
const cruce=(a,b)=>Math.max(0,Math.min(a[2],b[2])-Math.max(a[0],b[0]))*Math.max(0,Math.min(a[3],b[3])-Math.max(a[1],b[1]));

const coloca=()=>{const kz=640/(zona.clientWidth||640),svg=zona.querySelector('svg');let col='';const OC=new Map();
for(const q of[...puestos].sort((a,b)=>(a.cl==='et')-(b.cl==='et'))){const v=q.v,A=v.A,P=v.pol,xi=Math.max(P[0],P[6])+6,xd=Math.min(P[2],P[4])-6,yi=Math.max(P[1],P[3])+6,yd=Math.min(P[5],P[7])-6,d=q.d,an=xd-xi,oc=OC.get(v)||[];OC.set(v,oc);
if(q.cl==='et'){const[X,Y]=aPag(v,q.et.slice(1)),w=d.offsetWidth*kz,h=d.offsetHeight*kz;d.style.left=limT(X-w/2,xi,xd-w)/6.4+'%';d.style.top=limT(Y-h/2,yi,yd-h)/3.6+'%';continue}
const papel=q.cl.startsWith('diario');if(papel){const[bx,by,bw,bh]=v.caja;d.style.left=(bx+bw*.17)/6.4+'%';d.style.top=(by+bh*.2)/3.6+'%';d.style.width=bw*.68/6.4+'%';continue}
const tope=Math.min(A.an||(q.cl==='narra'?300:262),an);d.style.maxWidth=tope/6.4+'%';let w=d.offsetWidth*kz;const h=d.offsetHeight*kz,no=q.nom?8:0,esc=K.FW*v.caja[2]/v.E.vw,ci=o=>{const c=aPag(v,o),r=(o[2]||.03)*esc;return[c[0]-r,c[1]-r*1.35,c[0]+r,c[1]+r*.75]};w=Math.min(w,an);
const Mq=q.m?aPag(v,q.m):null,rc=Mq?(q.m[2]||.03)*esc:0,cara=Mq?[Mq[0]-rc,Mq[1]-rc*1.9,Mq[0]+rc,Mq[1]+rc*.55]:null,cuerpo=Mq?[Mq[0]-rc*1.2,Mq[1]+rc*.5,Mq[0]+rc*1.2,yd]:null,EV=(A.ev||[]).map(ci),ro=A.rot?[v.caja[0]+v.caja[2]*(A.rot[1]-.16),v.caja[1]+v.caja[3]*(A.rot[2]-.15),v.caja[0]+v.caja[2]*(A.rot[1]+.16),v.caja[1]+v.caja[3]*(A.rot[2]+.15)]:null;
const XS=q.lado==='i'?[xi]:q.lado==='d'?[xd-w]:q.lado==='c'?[(xi+xd-w)/2]:[xi,xd-w,(xi+xd-w)/2,...(Mq?[.15,.35,.5,.65,.85].map(f=>Mq[0]-w*f):[]),...(Mq?[Mq[0]+rc+7,Mq[0]-rc-7-w]:[])],ya=yi+no,yb=Math.max(ya,yd-h),YS=q.b==='a'?[ya]:q.b==='b'?[yb]:[ya,yb,...oc.map(o=>o[3]+no+4)];let me=null;
for(const y0 of YS)for(const x0 of XS){const X=limT(x0,xi,Math.max(xi,xd-w)),y=limT(y0,ya,yb),c=[X,y-no,X+w,y+h],ar=w*(h+no);let p=0;for(const o of oc)p+=cruce([c[0]-3,c[1]-3,c[2]+3,c[3]+3],o)/ar*4000+(c[1]<o[1]-2||c[1]<o[3]-4&&c[0]<o[0]?160:0);
if(cara)p+=cruce(c,cara)/ar*1600+cruce(c,cuerpo)/ar*150+Math.hypot(limT(Mq[0],c[0],c[2])-Mq[0],limT(Mq[1],c[1],c[3])-Mq[1])*.55;for(const e of EV)p+=cruce(c,e)/ar*900;if(ro)p+=cruce(c,ro)/ar*700;p+=(y>ya+2?Mq?42:10:0)+(X-xi)*(Mq?.01:.035);if(!me||p<me[0]-.01)me=[p,X,y]}
const[,X,y]=me;oc.push([X,y-no,X+w,y+h]);d.style.left=X/6.4+'%';d.style.top=y/3.6+'%';
if(Mq){const enc=Mq[1]>y+h-1,deb=Mq[1]<y+1,n1=v=>v.toFixed(1),tz=q.cl.includes('tiza');let a,b2,tx,ty;
if(enc||deb){const s=enc?1:-1,X2=limT(Mq[0]+(Mq[0]<X+w/2?7:-7),X+13,X+w-13),Y2=enc?y+h-2.6:y+2.6,dy=Math.abs(Mq[1]-Y2)||1,L=limT(dy-(enc?rc*1.7:rc*.7),12,27);a=[X2-5.5,Y2];b2=[X2+5.5,Y2];d.classList.toggle('nd',!!(deb&&no&&X2-8<X+8+d.firstChild.offsetWidth*kz));ty=Y2+s*L;tx=X2+limT((Mq[0]-X2)*L/dy,-15,15)}
else{const s=Mq[0]>X+w/2?1:-1,X2=s>0?X+w-2.6:X+2.6,Y2=limT(Mq[1],y+9,y+h-9),dx=Math.abs(Mq[0]-X2)||1,L=limT(dx-rc,12,27);a=[X2,Y2-5];b2=[X2,Y2+5];tx=X2+s*L;ty=Y2+limT((Mq[1]-Y2)*L/dx,-10,10)}
col+=`<g style="animation-delay:${q.ret}s"><path d="M${n1(a[0])} ${n1(a[1])}L${n1(tx)} ${n1(ty)}L${n1(b2[0])} ${n1(b2[1])}" fill="${tz?'#1d2a2a':'#fff'}" stroke="#000" stroke-width="1.8" stroke-linejoin="round"/></g>`}}
if(svg)svg.innerHTML=col};
addEventListener('resize',coloca);
const pinta=()=>{raf=0;if(!vivo)return;const t=performance.now();x.setTransform(R,0,0,R,0,0);if(anim){const k=limT((t-anim.t0)/anim.d);if(anim.vuelve){_di.call(x,base,0,0,base.width,base.height,0,0,W,H);tapaT(x,k);if(k>=1){anim=null;pag++;if(pag>=PG.length){fin();return}fase='carga';intenta()}else raf=requestAnimationFrame(pinta);return}
const e=OPC.calma?1:entraT(k);_di.call(x,base,0,0,base.width,base.height,0,0,W,H);x.save();x.globalAlpha=Math.min(1,k*4);x.translate((1-e)*anim.dx,(1-e)*anim.dy);dibV(x,anim.v,e);rotulo(x,anim.v,limT((k-.3)/.5));x.restore();if(k>=1){dibV(b,anim.v,1);rotulo(b,anim.v,1);anim=null;_di.call(x,base,0,0,base.width,base.height,0,0,W,H)}else raf=requestAnimationFrame(pinta)}};
const largo=v=>{const q=partituraDe(v),L=largoTx(v);return q&&q.dura?Math.max(L,q.dura):L};
const largoTx=v=>v.V.length?800+v.V.reduce((a,l)=>a+l.x.length*44,0):1400;
const sigue=()=>{clearTimeout(tm);if(!vivo||fase!=='lee')return;const P=PG[pag];if(vin+1<P.length){vin++;const v=P[vin];anim={v,t0:performance.now(),d:OPC.calma?120:260,dx:vin%2?46:-46,dy:vin%3?14:-14};sfx('vineta');if(v.tit)setTimeout(()=>vivo&&sfx('trazo'),90);if(v.A.rot)setTimeout(()=>vivo&&sfx('salpica'),120);K.suena(v);texto(v);suenaTexto(v);pie.className='cmc-pie';if(!raf)raf=requestAnimationFrame(pinta);if(vin+1<P.length)tm=setTimeout(sigue,largo(v));else tm=setTimeout(()=>{pie.textContent=pag+1<PG.length?'Turn the page':'Next';pie.className='cmc-pie on'},Math.min(1400,largo(v)*.5))}
else{fase='pasa';pie.className='cmc-pie';marcas();limpia();sfx('pagina');anim={vuelve:1,t0:performance.now(),d:OPC.calma?120:240};if(!raf)raf=requestAnimationFrame(pinta)}};
const atras=()=>{if(fase!=='lee'||!pag&&vin<=0)return;clearTimeout(tm);anim=null;if(vin<=0||pag&&vin===PG[pag].length-1)pag=Math.max(0,pag-1);intenta()};
const tecla=e=>{if(e.key==='Escape'){e.preventDefault();e.stopPropagation();fin(true)}else if([' ','Enter','ArrowRight'].includes(e.key)){e.preventDefault();e.stopPropagation();if(!e.repeat)sigue()}else if(e.key==='ArrowLeft'){e.preventDefault();e.stopPropagation();atras()}};
c.addEventListener('pointerdown',sigue);capa.addEventListener('pointerdown',e=>{e.preventDefault();sigue()});addEventListener('keydown',tecla,true);cartel();
window.CMC={PG,K,fin,get pag(){return pag},get puestos(){return puestos},pon:async n=>{clearTimeout(tm);pag=n;marcas();fase='x';anim=null;for(const v of PG[n])while(!v.lista)await new Promise(r=>setTimeout(r,30));b.fillStyle='#050409';b.fillRect(0,0,W,H);limpia();for(const v of PG[n]){dibV(b,v,1);rotulo(b,v,1);texto(v)}x.setTransform(R,0,0,R,0,0);_di.call(x,base,0,0,base.width,base.height,0,0,W,H);fase='lee';vin=PG[n].length-1}};
return K.LISTA.map(p=>p.n)}
;
function sostI(d,t,dur,notas,v,o={}){const a=AC,g=a.createGain(),fl=a.createBiquadFilter(),en=Math.min(o.a??.25,dur*.8),sa=o.r??.35,fin=t+dur+sa;let sal=g;
fl.type='lowpass';fl.Q.value=.6;fl.frequency.setValueAtTime(o.filt||1800,t);if(o.filt2)fl.frequency.linearRampToValueAtTime(o.filt2,t+dur);
g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+en);g.gain.linearRampToValueAtTime(v*(o.crece||1),t+dur);g.gain.linearRampToValueAtTime(.0001,fin);fl.connect(g);
if(o.trem){const h=a.createGain(),l=a.createOscillator(),lg=a.createGain(),p=o.hondo??.6;h.gain.value=1-p/2;l.type='triangle';l.frequency.value=o.trem;lg.gain.value=p/2;l.connect(lg);lg.connect(h.gain);g.connect(h);sal=h;l.start(t);l.stop(fin+.02)}
conecta(sal,d);for(const n of[].concat(notas))for(const det of o.det||[-7,6]){const s=a.createOscillator();if(ONDAS[o.onda||'calida'])s.setPeriodicWave(ONDAS[o.onda||'calida']);else s.type='sawtooth';s.frequency.value=mf(n);s.detune.value=det+deriva();s.connect(fl);s.start(t);s.stop(fin+.02)}}
const acordeonI=(d,t,dur,notas,v)=>sostI(d,t,dur,notas,v,{onda:'pulso',a:.018,r:.05,filt:2700,det:[-13,1,12]});
const pizzI=(d,t,n,v)=>{const f=mf(n);osc(d,t,.3,'calida',f,f,v,{a:.002,filt:2800,filt2:320});ruido(d,t,.018,v*.35,{ft:'bandpass',f:1300,q:1.2,a:.001})};
const arpaI=(d,t,n,v,dur=1.5)=>{const f=mf(n);osc(d,t,dur,'suave',f,f,v,{a:.003,filt:3800,filt2:800});osc(d,t,dur*.5,'sine',f*2,f*2,v*.3,{a:.002})};
const campanonI=(d,t,f,v,L=6)=>{for(const[k,a,q]of[[.5,.8,1],[1,1,.85],[1.19,.55,.6],[1.5,.35,.5],[2,.5,.45],[2.52,.26,.3],[3.01,.2,.24],[4.1,.13,.14],[5.4,.08,.08]])osc(d,t,L*q,'sine',f*k,f*k*.999,v*a,{a:.003,desliz:L})};
Object.assign(SFX,{
cnCartel:{c:'cine',db:-17,d:3.2,s:.6,az:0,var:1,f:(D,t)=>{metalI(D,t,1.5,[38,45,50],.1,{brillo:1700});trompaI(D,t,2,38,.12);golpeK(D,t,'timbal',.7,.85);golpeK(D,t,'taiko',.6,.75);cristalI(D,t+.06,1.8,81,.05)}},
cnBrindis:{c:'cine',db:-20,d:1.2,s:.35,az:0,var:1,f:(D,t)=>{coroI(D,t,.42,[45,50,57,62],.32);golpeK(D,t,'taiko',.35);[.1,.13,.19,.3,.36].forEach((k,i)=>{tin(D,t+k,.1-.012*i,2350+i*330,.32);tin(D,t+k,.05,3900+i*210,.2)});golpeK(D,t+.34,'bombo',.3)}},
cnSobresalto:{c:'cine',db:-16,d:1.8,s:.3,az:0,var:1,f:(D,t)=>{metalI(D,t,.95,[38,45,50,51],.12,{brillo:4000});golpeK(D,t,'bombo',.9);golpeK(D,t,'taiko',.8,.8);golpeK(D,t,'choque',.35);osc(D,t,1.1,'calida',mf(26)*1.5,mf(26),.25,{desliz:.1,filt:700})}},
cnAcordeon:{c:'cine',db:-19.5,d:1.5,s:.4,az:0,var:1,f:(D,t)=>{for(const n of[62,65,69])for(const det of[-13,12])osc(D,t,1.35,'pulso',mf(n),mf(n-9),.12,{a:.01,det,desliz:1.2,filt:2600,filt2:420});tin(D,t+1.28,.12,2750,.35)}},
cnEstruendo:{c:'cine',db:-14.5,d:2.8,s:.45,az:0,var:1,f:(D,t)=>{ruido(D,t,.03,.9,{ft:'highpass',f:1800,a:.0006});ruido(D,t,2.1,.95,{f:3600,f2:70});ruido(D,t+.05,1,.35,{ft:'bandpass',f:480,f2:160,q:.8});osc(D,t,2,'sine',96,27,1,{desliz:1.1});golpeK(D,t,'bombo',1,.7);golpeK(D,t,'choque',.4,.8);for(let i=0;i<7;i++)metal(D,t+.35+i*.13,.05,420+(i*137)%500,.3)}},
cnCampana:{c:'cine',db:-14.5,d:6.4,s:.7,az:0,var:1,f:(D,t)=>{campanonI(D,t,146.8,.34,6.2);golpeK(D,t,'timbal',.9,.8);golpeK(D,t,'taiko',.9,.65);metalI(D,t,1.6,[26,38,45],.1,{brillo:1300});coroI(D,t+.02,2.4,[38,50,57],.14);ruido(D,t,1.6,.3,{f:900,f2:60})}},
cnGolpe:{c:'cine',db:-16.5,d:3,s:.6,az:0,var:1,f:(D,t)=>{metalI(D,t,1.9,[38,45,50,53,57],.09,{brillo:2900});trompaI(D,t,2.2,38,.12);coroI(D,t,1.9,[50,53,57],.09);golpeK(D,t,'timbal',.9);golpeK(D,t,'bombo',.9,.8);golpeK(D,t,'choque',.4)}}});

Object.assign(ESCALAS,{mixolidio:[0,2,4,5,7,9,10]});
const leeEscena=(txt,cp)=>{const o={};let st=0;for(const c of(txt||'').split('|')){let b=0;for(const k of c.trim().split(/\s+/)){if(!k)continue;const[d,l]=k.split(':'),n=+l||1;if(d!=='.')o[st+b]=[+d,n];b+=n}st+=cp}return o};
const SAL1=ch=>[ch.seco,ch.rev],SAL2=ch=>[ch.seco,ch.rev,ch.eco],MOTIVO_PELI='4:8 2:4 0:4|1:8 2:8|5:8 4:4 2:4|4:16|4:8 6:4 7:4|6:8 4:8|8:8 7:4 6:4|4:16';
const enOctava=(n,lo)=>{while(n>=lo+12)n-=12;while(n<lo)n+=12;return n};
const camaI=(D,t,dur,A,v,o)=>sostI(D,t,dur,[0,1,2].map(k=>enOctava(A[k],57)),v,{a:.1,r:.55,filt:1500,filt2:2000,...o});
const duraAcorde=(M,b)=>{const P=M.prog;if(b&&P[b-1]===P[b])return 0;let k=1;while(b+k<P.length&&P[b+k]===P[b])k++;return k};
const VOCES_PELI={
trompa:(D,E,t,l,n,v)=>{trompaI(D,t,l*1.05,n,v);sostI(D,t,l,n,v*.22,{a:.05,r:.2,filt:1600})},metal:(D,E,t,l,n,v)=>metalI(D,t,l*.95,n,v*.66,{brillo:2600}),
cristal:(D,E,t,l,n,v)=>{cristalI(E,t,l*1.3,n,v*.55);sostI(D,t,l,n,v*.26,{a:.08,r:.25,filt:2400})},coro:(D,E,t,l,n,v)=>{coroI(D,t,l,[n],v*1.1);sostI(D,t,l,n,v*.34,{a:.1,r:.3,filt:2200})},
cuerda:(D,E,t,l,n,v)=>sostI(D,t,l,n,v*.62,{a:.06,r:.25,filt:2800}),acordeon:(D,E,t,l,n,v)=>acordeonI(D,t,l*.93,[n],v*.6),
zumbido:(D,E,t,l,n,v)=>{osc(E,t,l,'pulso',mf(n),mf(n),v*.6,{a:.04,filt:1900,vib:13,vibP:.008,vibD:.1});sostI(D,t,l,n,v*.26,{a:.05,r:.15,onda:'pulso',filt:1500,trem:11,hondo:.4})}};
const ARPEGIO_PELI={arpa:(D,E,t,d,n,v)=>arpaI(E,t,n,v,.9),cristal:(D,E,t,d,n,v)=>cristalI(E,t,.9,n,v*.6),pizz:(D,E,t,d,n,v)=>pizzI(D,t,n,v*1.4),cuerda:(D,E,t,d,n,v)=>cuerdaI(D,t,d*1.7,n,v*1.2)};
function tocaSeccion(M,p,t,ch,d,I){const cp=M.cp,s=p%M.L,i=s%cp,b=s/cp|0,A=acorde(M,M.prog[b]),D=SAL1(ch),E=SAL2(ch);
if(M.arp){const[k,q,cada,v,oc=12]=M.arp;if(i%cada===0){const z=q[(s/cada)%q.length|0];if(z!=null)ARPEGIO_PELI[k](D,E,t+humo(5),d*cada,A[z%4]+oc+12*(z>>2),v*(i%(cada*4)?.85:1))}}
if(M.bajo&&I){const c=M.bajo[i];if(c&&c!=='.'){let l=1;while(i+l<cp&&M.bajo[i+l]==='.')l++;const r=enOctava(A[0],33),n=c==='q'?enOctava(A[2],33):c==='o'?r+12:r;if(l>3)sostI(D,t,l*d,[n,n+12],.045,{a:.04,r:.2,filt:800});else{cuerdaI(D,t+humo(4),d*l*.95,n,.075);cuerdaI(D,t+humo(4),d*l*.95,n+12,.045)}}}
for(const[k,q,v,de=1,to=1]of M.perc||[])if(I>=de){const f=fuerzaG(q[s%q.length]);if(f)golpeK(D,t+humo(4),k,vari(v*f,.12),to)}
if(M.coro&&I>=M.coro&&i===0){const k=duraAcorde(M,b);if(k)coroI(D,t,k*cp*d,[0,1,2].map(j=>enOctava(A[j],60)),.05)}
if(I>=3&&s===0)golpeK(D,t,'choque',.2);
const m=M.melo[s];if(m){const n=gradoMidi(M,m[0],M.oct),tt=t+humo(6),l=m[1]*d;VOCES_PELI[M.voz](D,E,tt,l,n,[.06,.075,.08,.085][I]);if(I>=2&&M.doble)VOCES_PELI[M.doble](D,E,tt,l,n-12,.055)}}
Object.assign(ESCENAS_CINE,{
cine_hu_puerto:{n:'Port Grapple',db:-26.5,bpm:78,modo:'eolico',prog:[0,0,5,5,2,2,6,6],m:MOTIVO_PELI,cama:.024,f(M,p,t,ch,d,I){const s=p%128,i=s%16,A=acorde(M,M.prog[s>>4]),D=SAL1(ch);
if(s%32===0){sostI(D,t,32*d,[A[0]-12,A[2]-12],.05,{a:.1,r:.9,filt:700});golpeK(D,t,'timbal',.36,.9)}
if(i%2===0)arpaI(SAL2(ch),t+humo(6),A[[0,2,1,2,3,2,1,2][i/2]]+12,.028,.9);if(I>=2&&(i===0||i===10))golpeK(D,t,'taiko',i?.16:.26,.85);
const m=M.melo[s];if(m){const n=gradoMidi(M,m[0],12);trompaI(D,t+humo(8),m[1]*d*1.05,n,.085);if(I>=2)sostI(D,t,m[1]*d,n+12,.035,{a:.1,filt:2400})}}},
cine_hu_taberna:{n:'The tavern song',db:-27,bpm:168,cp:12,modo:'dorico',prog:[0,0,0,6,0,3,0,0, 3,3,0,0,6,6,0,0],cama:.012,m:'4:2 4:2 2:2 0:2 1:2 2:2|3:2 2:2 1:2 0:6|4:2 4:2 2:2 0:2 1:2 2:2|1:2 -1:2 1:2 3:6|4:2 5:2 6:2 7:4 6:2|5:2 3:2 5:2 7:6|4:2 2:2 0:2 3:2 1:2 -1:2|0:6 0:6|5:4 5:2 6:4 5:2|3:6 5:6|4:4 4:2 5:4 4:2|2:6 4:6|6:4 6:2 8:4 6:2|5:2 4:2 3:2 1:6|4:2 3:2 2:2 3:2 1:2 -1:2|0:6 0:6',
f(M,p,t,ch,d,I){const s=p%M.L,i=s%12,bar=s/12|0,A=acorde(M,bar%8===6&&i>=6?6:M.prog[bar]),D=SAL1(ch);
if(i===0||i===6){const n=(i&&bar%8!==6?A[2]-12:A[0])-12;osc(D,t,.3,'calida',mf(n),mf(n),.16,{a:.004,filt:900,filt2:300});golpeK(D,t,'bombo',i?.16:.34)}
if(i===4||i===10)acordeonI(D,t,d*1.5,[A[0],A[1],A[2]],.02);if(i===6)golpeK(D,t+humo(5),I>=2?'palma':'aro',I>=2?.3:.12);if(I>=2&&(i===2||i===8))golpeK(D,t,'maraca',.12);
const m=M.melo[s];if(m){const N=[gradoMidi(M,m[0],24)];if(I>=2)N.push(gradoMidi(M,m[0]-2,24));acordeonI(D,t+humo(6),m[1]*d*.9,N,.045);if(I>=2)osc(D,t,m[1]*d,'suave',mf(N[0]+12),mf(N[0]+12),.02,{a:.01,vib:5.5,vibP:.006,vibD:.1})}
if(p%5===0)coroI([ch.rev],t+Math.random()*.1,.1+Math.random()*.16,[43+Math.random()*14],.035);if(Math.random()<.02)tin(D,t,.02,2500+Math.random()*900,.3)}},
cine_hu_sigilo:{n:'On tiptoe',db:-26.5,bpm:104,modo:'armonica',prog:[0,0,5,4,0,3,5,4],cama:.026,trem:7,m:'4:2 .:2 2:2 .:2 0:2 .:2 1:2 2:2|3:2 .:6 0:2 .:6|5:2 .:2 4:2 .:2 2:2 .:2 1:2 2:2|1:2 .:2 -1:2 .:10|4:2 .:2 7:2 .:2 4:2 .:2 2:2 0:2|3:2 .:2 5:2 .:2 7:2 .:6|5:2 .:2 4:2 .:2 2:2 .:2 0:2 2:2|1:2 .:2 4:2 .:2 6:2 .:6',f(M,p,t,ch,d,I){const s=p%128,i=s%16,b=s>>4,A=acorde(M,M.prog[b]),D=SAL1(ch);
if(i===0||i===8)pizzI(D,t+humo(6),A[0]-12,.2);if(i===6)pizzI(D,t+humo(6),A[2]-24,.15);if(i===14)pizzI(D,t+humo(6),acorde(M,M.prog[(b+1)%8])[0]-13,.13);
if(i%2===0)cuerdaI(D,t+humo(4),d*1.3,A[[0,2,1,2][(i>>1)%4]]+(I>=2?0:12),.026);
if(i===4||i===12)golpeK(D,t+humo(4),'aro',.13);if(I>=2&&i%4===2)golpeK(D,t,'plato',.05);
const m=M.melo[s];if(m)pizzI(SAL2(ch),t+humo(8),gradoMidi(M,m[0],24),.12);if(I>=2&&i===0){sostI(D,t,16*d,[50,51],.02,{a:.1,r:.4,filt:900,trem:6,hondo:.5});golpeK(D,t,'timbal',.2,.8)}}},
cine_hu_carta:{n:'The Void Chart',db:-26,bpm:74,modo:'eolico',prog:[0,5,2,6,0,5,3,4],cama:.026,m:'4:4 2:2 0:2 1:4 2:4|5:6 4:2 2:8|4:4 6:4 9:8|8:4 7:4 6:8|7:4 6:2 4:2 2:4 4:4|5:6 7:2 9:8|7:4 5:4 3:4 5:4|4:8 8:8',f(M,p,t,ch,d,I){const s=p%128,i=s%16,A=acorde(M,M.prog[s>>4]),D=SAL1(ch),E=SAL2(ch);
if(i===0){sostI(D,t,16*d,[A[0]+24,A[2]+24],.011,{a:.3,r:.8,filt:4200,trem:5,hondo:.25});sostI(D,t,16*d,[A[0]-12,A[0]],.045,{a:.1,r:.8,filt:800});if(I>=2)coroI(D,t,16*d,[A[0],A[1],A[2]],.06)}
if(i%2===0)cristalI(E,t+humo(6),.9,A[[0,2,3,1,2,3,1,2][i>>1]]+24,.014);
const m=M.melo[s];if(m){const n=gradoMidi(M,m[0],24);cristalI(E,t+humo(8),m[1]*d*1.3,n,.045);trompaI(D,t+humo(8),m[1]*d,n-12,I>=2?.08:.065)}}},
cine_hu_alarma:{n:'The alarm',db:-27.5,bpm:138,modo:'frigio',prog:[0,0,1,1,0,0,6,1],cama:.018,trem:13,m:'0:8 1:4 0:4|2:12 1:4|1:8 3:4 1:4|4:16|0:8 1:4 0:4|4:12 2:4|3:8 1:8|1:8 3:8',f(M,p,t,ch,d,I){const s=p%128,i=s%16,b=s>>4,D=SAL1(ch),r=enOctava(acorde(M,M.prog[b])[0],38);
if(i===0)sostI(D,t,16*d,[62,63,69],.02,{a:.04,r:.2,filt:3200,trem:13,hondo:.6});if(i%2===0){const n=r+[0,0,1,0,0,0,1,b%2?-2:3][i/2];cuerdaI(D,t,d*1.6,n+12,.075);cuerdaI(D,t,d*1.6,n,.06)}
if('x..x..x.x..x..x.'[i]==='x')golpeK(D,t,'taiko',i%8?.32:.5,.9);if(I>=2&&(i===4||i===12))golpeK(D,t,'caja',.2);if(I>=2&&s>=124)golpeK(D,t,'tom',.2+.05*(s-124),1-.08*(s-124));
const m=M.melo[s];if(m)metalI(D,t+humo(4),m[1]*d*.9,gradoMidi(M,m[0],12),I>=2?.05:.035,{brillo:2200})}},
cine_hu_ojorojo:{n:'The voice of Red Eye',db:-27,bpm:96,modo:'frigio',prog:[0,0,0,1,0,6,1,0],cama:.022,trem:12,m:'0:4 .:2 0:2 1:6 .:2|0:4 .:2 -1:2 -3:6 .:2|0:4 .:2 0:2 3:6 .:2|1:8 3:8|4:4 .:2 4:2 5:6 .:2|3:4 .:2 1:2 -1:6 .:2|1:4 3:4 5:4 3:4|1:8 0:8',f(M,p,t,ch,d,I){const s=p%128,i=s%16,D=SAL1(ch),A=acorde(M,M.prog[s>>4]);
if(s%32===0)sostI(D,t,32*d,[62,63],.014,{a:.1,r:.4,filt:2600,trem:12,hondo:.6});if(i%2===0)cuerdaI(D,t+humo(4),d*1.6,A[0]+(i%8===6?1:0),.045);if(i===0||i===6||i===8)golpeK(D,t,'taiko',i===6?.3:.5,.8);if(i>=13)golpeK(D,t+humo(3),'caja',.07+.04*(i-13));if(i===8)golpeK(D,t,'yunque',.1,.7);
const m=M.melo[s];if(m){const n=gradoMidi(M,m[0],12);metalI(D,t,m[1]*d*.9,[n-12,n-5,n],.075,{brillo:2100});osc(D,t,m[1]*d,'calida',mf(n-12),mf(n-12),.12,{a:.006,filt:600})}}},
cine_hu_caza:{n:'Get them!',db:-27,bpm:196,cp:12,modo:'eolico',prog:[0,0,5,6,0,3,4,0, 3,3,0,0,5,6,4,4],cama:.02,m:'4:2 4:2 2:2 0:2 1:2 2:2|3:2 2:2 1:2 0:6|5:2 5:2 4:2 2:2 4:2 5:2|6:6 8:6|7:4 6:2 4:2 2:2 0:2|3:2 5:2 7:2 5:6|4:2 5:2 4:2 1:6|0:12|3:2 3:2 5:2 7:4 5:2|3:2 2:2 3:2 5:6|4:2 4:2 7:2 9:4 7:2|4:6 2:6|5:2 5:2 7:2 9:4 7:2|6:2 8:2 10:2 8:6|4:2 5:2 4:2 8:4 4:2|1:6 4:6',f(M,p,t,ch,d,I){const s=p%M.L,i=s%12,bar=s/12|0,A=acorde(M,M.prog[bar]),D=SAL1(ch);
if(i%2===0){const n=A[[0,0,2,0,0,1][i/2]]-12,a=i%6?.75:1;cuerdaI(D,t+humo(4),d*1.7,n,.085*a);cuerdaI(D,t+humo(4),d*1.7,n+12,.045*a)}
if('x.....x.x...'[i]==='x')golpeK(D,t,'taiko',i===8?.26:.46,.9);if(i===0)golpeK(D,t,'bombo',.5);if(I>=2&&i===6)golpeK(D,t,'caja',.26);if(I>=2&&bar%4===3&&i>=8&&i%2===0)golpeK(D,t,'caja',.16);if(I>=2&&i%4===0)golpeK(D,t,'platoA',.05);if(I>=3&&s===0)golpeK(D,t,'choque',.24);
const m=M.melo[s];if(m){const n=gradoMidi(M,m[0],24);metalI(D,t+humo(4),m[1]*d*.9,I>=3?[n,n-12]:n-12,.055,{brillo:3000});sostI(D,t,m[1]*d*.95,n,.03,{a:.015,r:.06,filt:3200})}}},
cine_hu_contraluz:{n:'Against the light',db:-27,bpm:104,modo:'eolico',prog:[0,0,5,6,0,5,6,6],cama:.024,m:'4:8 2:4 0:4|1:8 2:8|2:4 4:4 5:8|6:6 4:2 6:8|7:8 4:4 2:4|5:8 7:8|8:6 7:2 6:8|8:16',f(M,p,t,ch,d,I){const s=p%128,i=s%16,A=acorde(M,M.prog[s>>4]),D=SAL1(ch);
if(i%2===0){const n=A[0]-12;cuerdaI(D,t,d*1.6,n,.08*(i%8?.75:1));cuerdaI(D,t,d*1.6,n+(i%4?12:19),.04)}if(i===0||i===8)golpeK(D,t,'taiko',i?.3:.46,.85);if(i===14||i===15)golpeK(D,t,'taiko',.2,.95);
if(i===0)golpeK(D,t,'timbal',.4);if(I>=3&&i===0)coroI(D,t,16*d,[A[0]+12,A[1]+12,A[2]+12],.05);if(I>=2&&(i===4||i===12))golpeK(D,t,'caja',.16);if(I>=3&&s===0)golpeK(D,t,'choque',.22);
const m=M.melo[s];if(m){const n=gradoMidi(M,m[0],12);metalI(D,t+humo(4),m[1]*d*.95,I>=2?[n,n+12]:n,.06,{brillo:2700});trompaI(D,t,m[1]*d,n,.07)}}},
cine_sa_salida:{n:'The way out',db:-27.5,bpm:126,modo:'dorico',prog:[0,0,3,3,6,6,0,0],cama:.022,voz:'metal',oct:12,doble:'trompa',coro:3,m:'0:4 4:8 5:4|4:4 2:4 0:8|3:4 7:8 8:4|7:12 5:4|6:4 8:4 10:8|9:4 8:4 6:8|7:8 4:4 2:4|0:12 2:4',
arp:['cuerda',[0,2,1,2,3,2,1,2],2,.03,0],bajo:'x.x.x.x.x.x.x.q.',perc:[['taiko','x..x..x.x..x..x.',.4,1,.9],['caja','....x.......x...',.24,2],['platoA','..x...x...x...x.',.05,2],['timbal','x...............',.3,3]]},
cine_tr_triunfo:{n:'Victory',db:-27,bpm:116,modo:'jonico',prog:[0,3,4,0,5,3,4,0],cama:.024,voz:'metal',oct:12,doble:'trompa',coro:3,m:'0:4 0:2 2:2 4:8|5:4 3:4 5:8|4:4 4:2 6:2 8:8|7:12 4:4|5:4 5:2 7:2 9:8|7:4 5:4 3:8|4:4 6:4 8:4 6:4|7:12 4:4',
arp:['cuerda',[0,1,2,1],2,.03,12],bajo:'x...q...x...q...',perc:[['timbal','x.......x.......',.34],['caja','x.ggx.g.x.ggx.gg',.16,2],['platoA','....x.......x...',.06,2]]},
cine_tr_frontera:{n:'Three lights',db:-26,bpm:84,modo:'eolico',prog:[0,0,5,5,2,2,6,6],cama:.026,voz:'cristal',oct:24,doble:'trompa',coro:2,m:MOTIVO_PELI,arp:['arpa',[0,2,1,2,3,2,1,2],2,.03],bajo:'x.......q.......',perc:[['taiko','x..g............',.3,2,.8]]},
cine_lv_eco:{n:'The one who sleeps',db:-26.5,bpm:80,modo:'eolico',prog:[0,0,5,5,3,3,4,4],cama:.028,voz:'trompa',oct:12,doble:'coro',coro:2,m:'0:12 2:4|4:12 2:4|5:8 7:8|4:12 2:4|3:8 5:8|7:12 5:4|8:6 7:2 4:8|1:12 4:4',arp:['arpa',[0,2,3,2,5,3,2,1],2,.03,0],bajo:'x...............',perc:[['timbal','x...............x.......g.......',.34,1,.85],['taiko','..........x.....',.2,3,.8]]},
cine_lv_balleneros:{n:'The whalers’ song',db:-27,bpm:138,cp:12,modo:'eolico',prog:[0,0,6,0,0,3,4,0, 2,2,6,6,3,3,4,4],cama:.02,voz:'acordeon',oct:24,doble:'trompa',coro:3,m:'0:4 0:2 2:4 2:2|4:4 2:2 0:6|1:4 1:2 3:4 1:2|0:12|4:4 4:2 7:4 6:2|5:4 3:2 5:6|4:4 1:2 4:4 1:2|0:12|4:4 4:2 6:4 4:2|2:6 4:6|3:4 3:2 6:4 3:2|1:6 3:6|5:4 5:2 7:4 5:2|3:4 5:2 7:6|4:2 3:2 1:2 4:4 1:2|4:12',
arp:['cuerda',[0,2,1],2,.03,0],bajo:'x.....q.....',perc:[['taiko','x...........',.46,1,.8],['bombo','x.....g.....',.4],['yunque','......x.....',.1,2,.8],['palma','......x.....',.22,3]]},
cine_lv_corazon:{n:'The Elder’s heart',db:-26,bpm:76,modo:'eolico',prog:[0,0,3,3,5,5,4,4],cama:.028,voz:'cuerda',oct:24,doble:'trompa',coro:2,m:'0:8 1:4 2:4|1:4 0:12|3:8 5:4 3:4|7:12 5:4|5:8 4:4 2:4|5:12 4:4|4:8 1:8|1:12 4:4',arp:['cuerda',[0,2,1,2],2,.028,0],bajo:'x.......x.......',perc:[['taiko','x..g....x..g....',.4,1,.72],['timbal','x...............',.24,2,.8]]},
cine_lv_canto:{n:'It sings',db:-26.5,bpm:78,modo:'dorico',prog:[0,3,3,6,0,2,6,4],cama:.028,voz:'coro',oct:12,doble:'trompa',coro:2,m:'7:8 9:8|5:12 7:4|7:8 5:8|3:12 4:4|4:8 7:8|9:12 8:4|8:8 6:8|4:16',arp:['arpa',[0,2,3,5,3,2,1,2],2,.03],bajo:'x.......q.......',perc:[['timbal','x...............',.34,1,.9],['taiko','x.........x.....',.26,3,.85]]},
cine_en_marea:{n:'The tide',db:-27,bpm:96,modo:'frigio',prog:[0,0,1,1,0,0,6,1],cama:.022,trem:11,voz:'zumbido',oct:24,doble:'metal',coro:3,m:'0:4 1:4 0:4 1:4|4:8 2:8|1:4 3:4 5:4 3:4|3:12 1:4|4:4 5:4 4:4 2:4|6:8 4:8|6:4 5:4 3:4 1:4|1:12 3:4',arp:['cuerda',[0,3,0,2,0,3,1,2],2,.034,0],bajo:'x..x..x..x..x.x.',perc:[['sonajero','x..x..x..x..x.x.',.13],['taiko','x.....x.........',.34],['caja','....g.......x...',.14,3]]},
cine_en_colonia:{n:'An ordinary afternoon',db:-26,bpm:96,raiz:41,modo:'jonico',prog:[0,5,3,4,0,5,1,4],cama:.024,voz:'cristal',oct:24,doble:'cuerda',m:'4:4 2:4 4:4 7:4|5:8 4:4 2:4|3:4 5:4 7:4 5:4|4:12 1:4|4:4 2:4 4:4 7:4|9:8 7:4 5:4|8:4 7:4 5:4 3:4|4:16',arp:['arpa',[0,2,1,2],2,.034,0],bajo:'x.......q.......',perc:[['maraca','..g...g...g...g.',.1,2]]},
cine_en_cuarentena:{n:'The Navy',db:-27,bpm:112,modo:'armonica',prog:[0,0,3,4,0,5,4,0],cama:.02,voz:'metal',oct:12,doble:'trompa',m:'0:6 0:2 2:4 4:4|4:8 2:8|3:6 3:2 5:4 7:4|6:12 4:4|7:6 7:2 4:4 2:4|5:8 7:8|6:4 4:4 1:4 6:4|7:12 4:4',arp:['cuerda',[0,0,2,0,1,0,2,0],2,.03,0],bajo:'x...x...x...x.q.',perc:[['caja','x.ggx.ggx.ggxgxg',.2],['timbal','x.......x.......',.34],['bombo','x.......x.......',.3,2]]},
cine_en_jaula:{n:'The cage',db:-26,bpm:80,modo:'frigio',prog:[0,0,5,5,1,1,0,0],cama:.026,trem:9,voz:'coro',oct:12,doble:'zumbido',coro:3,m:'4:8 2:8|4:12 5:4|7:8 5:8|7:12 5:4|5:8 3:8|1:12 3:4|2:12 1:4|0:16',arp:['cuerda',[0,2,1,2,3,2,1,2],2,.03,0],bajo:'x.....x.........',perc:[['taiko','x.....g.........',.34,1,.8],['sonajero','x..x..x..x..x.x.',.1,2]]},
cine_en_colonos:{n:'Those who were left',db:-26,bpm:76,modo:'eolico',prog:[0,5,2,6,3,0,4,4],cama:.028,voz:'cuerda',oct:24,doble:'trompa',coro:3,m:'2:6 1:2 0:8|5:6 4:2 2:8|4:6 5:2 4:4 2:4|1:12 3:4|3:6 4:2 5:8|4:6 2:2 0:8|1:8 4:8|4:16',arp:['arpa',[0,2,1,2,3,2,1,2],2,.032],bajo:'x.......q.......',perc:[['timbal','x...............',.24,2,.9]]},
cine_ve_niebla:{n:'Heavy, isn’t it?',db:-26,bpm:84,modo:'frigio',prog:[0,0,1,1,3,3,0,0],cama:.028,voz:'cristal',oct:24,doble:'trompa',coro:2,m:'7:6 8:2 7:8|4:12 7:4|5:6 8:2 5:8|3:12 5:4|7:6 10:2 7:8|5:12 3:4|4:6 3:2 2:8|0:16',arp:['cristal',[0,2,3,2,1,2,3,2],2,.03],bajo:'x.......x.......',perc:[['taiko','x..g............',.3,2,.8],['timbal','x...............',.3,3,.9]]},
cine_ve_archivo:{n:'Those who carried it',db:-26,bpm:80,modo:'dorico',prog:[0,0,3,3,6,6,4,4],cama:.028,voz:'cristal',oct:24,doble:'cuerda',coro:2,m:'0:4 4:4 7:8|9:12 7:4|7:4 5:4 3:8|5:12 7:4|9:4 8:4 6:8|8:12 6:4|8:4 6:4 4:8|4:16',arp:['arpa',[0,2,1,2,3,2,1,2],2,.032,0],bajo:'x.......q.......',perc:[['timbal','x...............',.28,3,.9]]},
cine_ve_roto:{n:'The lights go out',db:-26,bpm:72,modo:'frigio',prog:[0,0,1,1,5,5,1,0],cama:.03,voz:'trompa',oct:12,doble:'cuerda',coro:2,m:'4:12 2:4|2:12 0:4|1:12 3:4|5:8 3:8|2:12 4:4|0:12 2:4|1:8 3:8|0:16',arp:['cuerda',[0,2,1,2],2,.03,0],bajo:'x.......x.......',perc:[['timbal','x...............',.3,1,.8],['taiko','..........g.....',.4,2,.7]]},
cine_ar_luces:{n:'The whole key',db:-26.5,bpm:84,modo:'dorico',prog:[0,0,3,3,0,0,4,4],cama:.028,voz:'trompa',oct:12,doble:'coro',coro:2,m:'0:8 2:8|4:12 7:4|5:8 4:8|3:12 2:4|0:8 2:8|4:8 7:8|6:8 4:8|4:16',arp:['cristal',[0,2,1,3,2,3,1,2],2,.032],bajo:'x.......q.......',perc:[['timbal','x...............',.34],['taiko','x.....x...x.....',.24,3,.85]]},
cine_ar_rendija:{n:'The crack',db:-26,bpm:76,modo:'dorico',prog:[0,0,6,6,3,3,0,0],cama:.03,voz:'coro',oct:12,doble:'cristal',coro:3,m:'4:8 6:8|7:12 6:4|8:8 6:8|3:12 6:4|5:8 7:8|10:12 7:4|9:8 7:8|4:16',arp:['arpa',[0,2,3,2,1,2,3,2],2,.03],bajo:'x...............',perc:[['timbal','x...............',.26,2,.85]]},
cine_ar_cruzar:{n:'Into the light',db:-25.5,bpm:88,raiz:41,modo:'lidio',prog:[0,0,1,1,4,4,0,0],cama:.028,voz:'coro',oct:12,doble:'trompa',coro:2,m:'4:8 7:8|9:12 7:4|8:8 10:8|12:12 10:4|11:8 8:8|6:8 8:8|9:8 7:8|7:16',arp:['arpa',[0,2,3,5,3,2,1,2],2,.032],bajo:'x.......q.......',perc:[['timbal','x...............',.34],['taiko','x.........x.....',.24,3,.9]]},
cine_se_llave:{n:'The key turns',db:-26,bpm:80,modo:'dorico',prog:[0,3,0,6,0,3,6,4],cama:.028,voz:'trompa',oct:12,doble:'coro',coro:2,m:'0:4 2:4 4:8|5:4 4:4 3:8|0:4 2:4 4:4 7:4|6:12 8:4|9:4 7:4 4:8|5:4 7:4 5:8|6:4 8:4 6:8|4:16',arp:['arpa',[0,2,1,2],2,.03],bajo:'x.......q.......',perc:[['timbal','x...............',.26,2,.9]]},
cine_se_hojas:{n:'The doors close',db:-26.5,bpm:76,L:64,f(M,p,t,ch,d){const D=SAL1(ch),k=Math.min(1,.35+p/26),n=33+Math.min(4,p>>2);
if(p%4===0){sostI(D,t,4*d,[n,n+7,n+12],.06,{a:.04,r:.16,filt:700+1100*k,trem:p>=12?9:0,hondo:.4});sostI(D,t,4*d,[n+24,n+31],.03,{a:.04,r:.2,filt:1200+1200*k,trem:p>=12?9:0,hondo:.4});coroI(D,t,4*d,p>=8?[n+24,n+25]:[n+24],.03+.03*k);golpeK(D,t,'taiko',.3+.35*k,.7);golpeK(D,t+d*.5,'taiko',.14+.16*k,.75)}if(p%2===0)golpeK(D,t,'timbal',.1+.2*k);if(p>=16)golpeK(D,t,'caja',.05+.09*k)}},
cine_se_sellada:{n:'The door, sealed',db:-26.5,bpm:76,modo:'eolico',prog:[0,0,5,5,3,3,4,4],cama:.03,voz:'trompa',oct:12,doble:'metal',coro:1,m:'0:8 4:8|7:12 4:4|5:8 7:8|9:12 7:4|7:8 5:8|3:12 5:4|4:8 1:8|4:16',arp:['cuerda',[0,2,1,2],2,.03,0],bajo:'x.......x.......',perc:[['timbal','x.......g.......',.4,1,.85],['taiko','x...............',.36,2,.7]]},
cine_se_gemas:{n:'One by one',db:-26,bpm:80,L:128,m:'4:8 2:4 0:4|1:8 2:8|5:8 4:4 2:4|4:16|4:8 2:4 0:4|1:8 2:8|3:8 1:8|0:16',modo:'jonico',f(M,p,t,ch,d,I){const D=SAL1(ch),E=SAL2(ch),s=p%128,i=s%16,b=s>>4,g=[0,0,3,3,0,0,4,0][b],A=I?acorde(M,g):[50,53,57,60].map(n=>n+[0,0,-2,-2,0,0,-5,0][b]);
if(i===0){camaI(D,t,16*d,A,.03);sostI(D,t,16*d,[enOctava(A[0],38),enOctava(A[2],38)],.035,{a:.08,r:.4,filt:800})}if(i%2===0)arpaI(E,t+humo(6),A[[0,2,1,2][(i>>1)%4]]+12,I?.034:.026);if(I>=2&&i%4===2)cristalI(E,t+humo(8),1.2,A[[1,2,0,3][i>>2]]+24,.024);
const m=M.melo[s];if(m&&I!==0){const n=gradoMidi(M,m[0],24);if(I>=3)cristalI(E,t,m[1]*d*1.2,n,.04);sostI(D,t,m[1]*d,I>=2?n:n-12,.032,{a:.07,r:.25,filt:2300})}else if(m)sostI(D,t,m[1]*d,A[2]+(m[1]>8?0:12),.03,{a:.1,r:.3,filt:1700})}},
cine_se_guardian:{n:'The Guardian bows',db:-25.5,bpm:80,modo:'mixolidio',prog:[3,6,0,0,3,6,0,4],cama:.03,voz:'trompa',oct:12,doble:'coro',coro:1,m:'7:8 5:8|6:8 8:8|9:12 7:4|9:16|10:8 12:8|8:8 6:8|7:12 4:4|4:16',arp:['arpa',[0,2,1,2,3,2,1,2],2,.028],bajo:'x.......x.......',perc:[['timbal','x...............',.36,1,.85]]},
cine_se_negro:{n:'Black',db:-26,bpm:76,modo:'eolico',prog:[0,6,5,4,0,6,5,4],cama:.03,voz:'cuerda',oct:12,doble:'trompa',coro:2,m:'7:12 8:4|6:12 7:4|5:12 4:4|4:12 1:4|9:12 8:4|8:8 6:8|7:8 5:8|4:16',arp:['arpa',[0,2,1,2],2,.03],bajo:'x.......x.......',perc:[['timbal','x...............',.24,2,.8]]},
cine_di_diario:{n:'Days later',db:-26,bpm:84,raiz:41,modo:'jonico',prog:[0,4,5,3,0,2,3,4],cama:.026,voz:'cristal',oct:24,doble:'cuerda',m:'4:8 2:4 0:4|1:8 2:8|0:8 2:4 4:4|3:12 5:4|4:8 7:8|6:8 4:8|5:4 4:4 3:4 0:4|1:12 4:4',arp:['arpa',[0,2,1,2,4,2,1,2],2,.036,0],bajo:'x.......q.......'},
cine_di_comprador:{n:'The one who waits',db:-26.5,bpm:88,modo:'frigio',prog:[0,0,1,1,0,0,6,1],cama:.026,trem:5,voz:'cristal',oct:24,doble:'trompa',m:'4:6 4:2 1:8|2:8 1:8|3:6 3:2 1:8|1:12 3:4|4:6 4:2 1:8|2:8 4:8|6:6 5:2 3:8|1:16',arp:['cuerda',[0,2,0,1],2,.034,0],bajo:'x.....x.........',perc:[['aro','x...x...x...x...',.1],['taiko','x..g............',.32,2,.7]]},
cine_di_final:{n:'The Leviathan’s Shadow',db:-27,bpm:86,modo:'eolico',prog:[0,0,5,5,2,2,6,6],cama:.024,m:MOTIVO_PELI,f(M,p,t,ch,d,I){const s=p%128,i=s%16,A=acorde(M,M.prog[s>>4]),D=SAL1(ch);
if(i===0){sostI(D,t,16*d,[A[0]-12,A[0]],.03,{a:.08,r:.4,filt:1500});golpeK(D,t,'timbal',.42,.9);if(I>=2)coroI(D,t,16*d,[A[0]+12,A[1]+12,A[2]+12],.055)}if(s%32===0)golpeK(D,t,'choque',.2);if(i===8||i===11)golpeK(D,t,'taiko',.3,.85);if(i%2===0)cuerdaI(D,t,d*1.6,A[i%4?2:0]-(i%8?0:12),.05);
const m=M.melo[s];if(m){const n=gradoMidi(M,m[0],12);metalI(D,t+humo(4),m[1]*d*.95,[n,n+12],.055,{brillo:2500});trompaI(D,t,m[1]*d,n,.08)}}}});
for(const k in ESCENAS_CINE){const q=ESCENAS_CINE[k];q.cp=q.cp||16;q.L=q.L||q.prog.length*q.cp;q.melo=leeEscena(q.m,q.cp);q.E=ESCALAS[q.modo||'eolico'];q.raiz=q.raiz||38;
const f=q.f||tocaSeccion;q.f=(M,p,t,ch,d,I)=>{if(M.cama){const s=p%M.L;if(s%M.cp===0){const b=s/M.cp,k=duraAcorde(M,b);if(k)camaI(SAL1(ch),t,k*M.cp*d,acorde(M,M.prog[b]),M.cama,{filt:1400+200*I,filt2:1800+250*I,trem:M.trem||0,hondo:.35})}}f(M,p,t,ch,d,I)}}

const PARTITURA={
'A1 P01':[{m:'cine_hu_puerto',n:1,fx:[[.12,'cnCartel']],dura:3500}],
'A1 P02':[{m:'cine_hu_puerto',n:2,fx:[[.9,'caza',.7],[1.15,'caza',.5]]}],
'A1 P03':[{m:'cine_hu_taberna',n:1,s:.25,e:.02},{m:'cine_hu_taberna',n:2,fx:[[.08,'cnBrindis'],[1.15,'golpeM',.6]]}],
'A1 P04':[{m:'cine_hu_taberna',n:1,fx:[[.25,'puertaLejos'],[1.5,'golpeB',.5]]}],
'A1 P05':[{m:'cine_hu_sigilo',n:1},{m:'cine_hu_sigilo',n:2,fx:[[.15,'golpeM',.4]]}],
'A1 P06':[{m:'cine_hu_sigilo',n:2,fx:[[.3,'click'],[.95,'click'],[1.35,'puerta']],y:[[1.7,{m:'cine_hu_carta',n:1,s:.6}]],dura:3000}],
'A1 P07':[{m:'cine_hu_carta',n:1,dura:2600}],
'A1 P08':[{m:'cine_hu_carta',n:2,fx:[[.05,'escudo',.6]]}],
'A1 P09':[{m:'cine_hu_carta',n:2}],
'A1 P10':[{m:'cine_hu_carta',n:2,fx:[[.9,'click',.7]],dura:1900},{m:'cine_hu_alarma',n:2,s:.12,e:.01,fx:[[0,'cnSobresalto'],[.45,'alarma'],[1.35,'alarma'],[2.25,'alarma',.8]],dura:3000}],
'A1 P11':[{m:'cine_hu_alarma',n:1,fx:[[.02,'cnAcordeon'],[1.6,'alarma',.4]],dura:2400}],
'A1 P12':[{m:'cine_hu_ojorojo',n:2,s:.2,e:.02,fx:[[0,'megafono'],[.05,'ruidoTV'],[.1,'golpeM']]}],
'A1 P13':[{m:'cine_hu_caza',n:2,s:.2,e:.02},{m:'cine_hu_caza',n:3,fx:[[.12,'rifle',.8],[.5,'enBala'],[.8,'enBala']]}],
'A1 P14':[{m:'cine_hu_caza',n:3,fx:[[0,'cnEstruendo'],[1.3,'golpeB'],[1.75,'golpeB'],[2.1,'golpeB'],[2.5,'golpeB']]}],
'A1 P15':[{m:'cine_hu_contraluz',n:3,s:.2,e:.01,fx:[[0,'cnGolpe',.8],[1.6,'click']]}],
'A2 P01':[{m:'cine_sa_salida',n:2}],'A2 P02':[{m:'cine_sa_salida',n:3}],'A2 P03':[{m:'cine_sa_salida',n:3}],
'A2 P04':[{m:'cine_hu_ojorojo',n:2,s:.25},{m:'cine_hu_contraluz',n:2,s:.3}],
'A2 P05':[{m:'cine_hu_carta',n:2}],
'A2 P06':[{m:'cine_di_final',n:3,s:.25,e:.01,fx:[[0,'cnGolpe'],[.02,'fx_golpe_titulo']]}],
'A3 P01':[{m:'cine_sa_salida',n:3}],
'A3 P02':[{m:'cine_tr_triunfo',n:2,s:.3}],'A3 P03':[{m:'cine_tr_triunfo',n:2}],'A3 P04':[{m:'cine_tr_triunfo',n:3,dura:2400}],
'A3 P05':[{m:'cine_tr_frontera',n:1}],'A3 P06':[{m:'cine_tr_frontera',n:2}],'A3 P07':[{m:'cine_tr_frontera',n:3}],'A3 P08':[{m:'cine_tr_frontera',n:2}],'A3 P09':[{m:'cine_tr_frontera',n:3}],
'A3 P10':[{m:'cine_tr_triunfo',n:3,s:.25,e:.01,fx:[[0,'victoria'],[.02,'fx_golpe_titulo',.8]]}],
'A3 P11':[{m:'cine_di_comprador',n:2}],
'B1 P01':[{m:'cine_lv_eco',n:1}],'B1 P02':[{m:'cine_lv_eco',n:2}],'B1 P03':[{m:'cine_lv_eco',n:2,dura:2400}],'B1 P04':[{m:'cine_lv_eco',n:3}],
'B1 P05':[{m:'cine_lv_balleneros',n:2},{m:'cine_lv_balleneros',n:2,dura:2400}],'B1 P06':[{m:'cine_lv_balleneros',n:3,dura:2400}],
'B1 P07':[{m:'cine_lv_eco',n:2}],'B1 P08':[{m:'cine_lv_eco',n:3,otra:1,s:.3,e:.01,fx:[[0,'cnGolpe'],[.02,'fx_golpe_titulo']]}],
'B2 P01':[{m:'cine_lv_corazon',n:1}],'B2 P02':[{m:'cine_lv_corazon',n:2}],'B2 P03':[{m:'cine_lv_corazon',n:2}],
'B2 P04':[{m:'cine_lv_canto',n:2,s:.4}],'B2 P05':[{m:'cine_lv_canto',n:2},{m:'cine_lv_canto',n:2},{m:'cine_lv_canto',n:3}],
'B2 P06':[{m:'cine_lv_canto',n:2}],'B2 P07':[{m:'cine_lv_canto',n:3}],'B2 P08':[{m:'cine_lv_eco',n:1}],'B2 P09':[{m:'cine_lv_eco',n:2}],'B2 P10':[{m:'cine_lv_eco',n:2}],
'B2 P11':[{m:'cine_lv_canto',n:3,s:.4}],
'F4 P02':[{m:'cine_lv_canto',n:3}],'F4 P03':[{m:'cine_lv_canto',n:3}],
'C1 P01':[{m:'cine_en_marea',n:1,dura:2200}],'C1 P02':[{m:'cine_en_marea',n:2}],'C1 P03':[{m:'cine_en_marea',n:2},{m:'cine_en_marea',n:3,dura:2200},{m:'cine_en_marea',n:3}],
'C1 P04':[{m:'cine_en_colonia',n:2},{m:'cine_en_colonia',n:2,dura:2600},{m:'cine_en_marea',n:2,s:.25,e:.02}],
'C1 P05':[{m:'cine_en_cuarentena',n:2,s:.3}],'C1 P06':[{m:'cine_en_marea',n:1},{m:'cine_en_marea',n:2}],
'C1 P07':[{m:'cine_en_marea',n:3,otra:1,s:.25,e:.01,fx:[[0,'cnGolpe'],[.02,'fx_golpe_titulo'],[.3,'fx_enjambre',.6]]}],
'C2 P01':[{m:'cine_en_marea',n:3}],'C2 P02':[{m:'cine_en_marea',n:2}],
'C2 P03':[{m:'cine_en_jaula',n:2},{m:'cine_en_jaula',n:3}],'C2 P04':[{m:'cine_en_jaula',n:3}],'C2 P05':[{m:'cine_en_jaula',n:2},{m:'cine_en_jaula',n:1,dura:2400}],
'C2 P06':[{m:'cine_en_colonos',n:2}],'C2 P07':[{m:'cine_en_jaula',n:1},{m:'cine_en_jaula',n:2}],'C2 P08':[{m:'cine_en_jaula',n:3}],
'D1 P01':[{m:'cine_ve_niebla',n:1}],'D1 P02':[{m:'cine_ve_niebla',n:2}],'D1 P03':[{m:'cine_ve_niebla',n:2,dura:2400}],'D1 P04':[{m:'cine_ve_niebla',n:2},{m:'cine_ve_niebla',n:3}],'D1 P05':[{m:'cine_ve_niebla',n:2}],
'D1 P06':[{m:'cine_en_cuarentena',n:2,s:.25,e:.02},{m:'cine_en_cuarentena',n:3,dura:2400}],'D1 P07':[{m:'cine_ve_niebla',n:2}],
'D1 P08':[{m:'cine_ve_niebla',n:3,otra:1,s:.25,e:.01,fx:[[0,'cnGolpe'],[.02,'fx_golpe_titulo']]}],
'D2 P01':[{m:'cine_ve_archivo',n:1}],'D2 P02':[{m:'cine_ve_archivo',n:1},{m:'cine_ve_archivo',n:2}],'D2 P03':[{m:'cine_ve_archivo',n:2},{m:'cine_ve_archivo',n:2},{m:'cine_ve_archivo',n:2,dura:2200},{m:'cine_ve_archivo',n:2}],
'D2 P04':[{m:'cine_ve_archivo',n:1},{m:'cine_ve_archivo',n:2}],'D2 P05':[{m:'cine_ve_archivo',n:3}],'D2 P06':[{m:'cine_ve_archivo',n:2}],'D2 P07':[{m:'cine_ve_archivo',n:3}],
'D3 P01':[{m:'cine_ve_roto',n:1}],'D3 P02':[{m:'cine_ve_roto',n:1},{m:'cine_ve_roto',n:2}],'D3 P03':[{m:'cine_ve_roto',n:2}],'D3 P04':[{m:'cine_ve_roto',n:3}],'D3 P05':[{m:'cine_ve_roto',n:2},{m:'cine_ve_roto',n:3}],
'E1 P01':[{m:'cine_ar_luces',n:1}],'E1 P02':[{m:'cine_ar_luces',n:2},{m:'cine_ar_luces',n:2}],'E1 P03':[{m:'cine_ar_luces',n:3}],
'E1 P04a':[{m:'cine_en_cuarentena',n:2,s:.3,dura:3200}],'E1 P04b':[{m:'cine_hu_ojorojo',n:2,s:.3,dura:3200}],'E1 P04c':[{m:'cine_lv_canto',n:2,s:.3,dura:3200}],'E1 P04d':[{m:'cine_di_comprador',n:2,s:.3}],
'E1 P05':[{m:'cine_ar_luces',n:3}],'E1 P06a':[{m:'cine_ar_luces',n:2}],'E1 P06b':[{m:'cine_en_cuarentena',n:2,s:.3}],'E1 P06c':[{m:'cine_ve_archivo',n:2}],'E1 P07':[{m:'cine_hu_contraluz',n:3,s:.3}],
'E1 P08':[{m:'cine_ar_luces',n:3,s:.3,e:.01,fx:[[0,'cnGolpe'],[.02,'fx_golpe_titulo']]}],
'E2 P01':[{m:'cine_se_guardian',n:2}],'E2 P02':[{m:'cine_ar_rendija',n:1},{m:'cine_ar_rendija',n:2}],'E2 P03':[{m:'cine_ar_rendija',n:2},{m:'cine_ar_rendija',n:3},{m:'cine_ar_rendija',n:2}],'E2 P04':[{m:'cine_ar_rendija',n:2},{m:'cine_ar_rendija',n:3}],
'E3 P01':[{m:'cine_ar_cruzar',n:1},{m:'cine_ar_cruzar',n:1,dura:2400}],'E3 P02':[{m:'cine_ar_cruzar',n:2,dura:2200}],'E3 P03':[{m:'cine_ar_cruzar',n:3}],'E3 P04':[{m:'cine_ar_cruzar',n:3,dura:3000}],'E3 P05':[{m:'cine_ar_cruzar',n:2}],
'E4 P01':[{m:'cine_se_llave',n:2,fx:[[2.1,'fx_llave',.9],[2.4,'golpeMetal']],ton:[[0,0],[2.4,1]],dura:4400}],
'E4 P02':[{m:'cine_se_hojas',n:1,s:.3,e:.02,fx:[[.05,'puertaLejos'],[.3,'fx_puerta',.8]],dura:4600},{m:'cine_se_sellada',n:3,s:.12,e:.01,fx:[[0,'cnCampana'],[.02,'golpeMetal']],dura:5200}],
'E4 P03':[{m:'cine_se_gemas',n:3,dura:3600},{m:'cine_se_gemas',n:3,ton:[[.25,0]],dura:2800},
{m:'cine_se_gemas',n:3,fx:[[.4,'click'],[.4,'fx_gema_apaga',.8],[1.9,'click'],[1.9,'fx_gema_apaga',.8]],ton:[[.4,0],[1.9,1]],y:[[.4,{n:2}],[1.9,{n:1}]],dura:3400},{m:'cine_se_gemas',n:1,fx:[[.7,'click'],[.7,'fx_gema_apaga',.9]],ton:[[.7,0]],y:[[.7,{n:0}]],dura:3000}],
'E4 P04':[{m:'cine_se_guardian',n:3,fx:[[1.4,'fx_guardian',.9],[1.5,'golpeMetal']],ton:[[1.5,1]],dura:6000}],
'E4 P05':[{m:'cine_se_negro',n:2,fx:[[.1,'fx_anillos_paran']],ton:[[.1,0]],dura:9000}],
'E5 P01':[{m:'cine_di_diario',n:1},{m:'cine_di_diario',n:2,ton:[[.1,0]]},{m:'cine_di_diario',n:2}],
'E5 P02':[{m:'cine_di_comprador',n:1,fx:[[.25,'click'],[.25,'fx_radio',.4]],ton:[[.8,0]]},{m:'cine_di_comprador',n:2,fx:[[8.2,'click'],[8.2,'fx_holo_off',.6]]}],
'E5 P03':[{m:'cine_di_final',n:3,s:.25,e:.01,fx:[[0,'cnGolpe'],[.02,'fx_golpe_titulo']]}]};
const partituraDe=v=>{const L=PARTITURA[v.k.replace('+','')];return L?L[Math.min(v.n0||0,L.length-1)]:null};
const grabadosDe=k=>(PARTITURA[k]||[]).flatMap(q=>(q.fx||[]).map(f=>f[1])).filter(n=>/^fx_/.test(n));
let RELOJ_CINE=[];
function callaPartitura(){for(const r of RELOJ_CINE)clearTimeout(r);RELOJ_CINE=[]}
function musicaCine(q){const n0=MUS.intForzado;if(q.n!=null)MUS.intForzado=q.n;const otra=q.m&&(q.m!==MUS.forzado||q.otra);if(otra){MUS.fund={sale:q.s??.45,espera:0,entra:q.e??.12};MUS.forzado=q.m;if(q.otra&&MUS.id===q.m)ponMusica(q.m,true)}
musicaSegunEscena();MUS.fund=null;if(!otra&&MUS.intForzado!==n0)replanea();if(AC&&AC.state==='running')planificar(AC.currentTime+adelanto())}
function abreMusicaCine(v){const q=partituraDe(v);MUS.intForzado=q.n;MUS.forzado=null;musicaCine({m:q.m,n:q.n,e:.25})}
function tocaPartitura(q,v,K){callaPartitura();const en=(s,f)=>{const r=setTimeout(()=>{if(K.vivo())try{f()}catch(e){console.error('partitura',v.k,e)}},s*1000);if(s>.15)RELOJ_CINE.push(r)};
musicaCine(q);for(const[s,k]of q.y||[])en(s,()=>musicaCine(k));if(!q.fx)K.deSerie(v,en,!q.ton);for(const[s,n,vo]of q.fx||[])en(s,()=>K.efecto(n,vo));for(const[s,i]of q.ton||[])en(s,()=>v.ton[i]&&v.ton[i][1]())}
;
(()=>{
const FW=640,FH=278;
const cl=(v,a=0,b=1)=>v<a?a:v>b?b:v,lerp=(a,b,k)=>a+(b-a)*k,ease=k=>k<=0?0:k>=1?1:k*k*(3-2*k);
const rep=(n,fn)=>{const a=[];for(let i=0;i<n;i++){const r=fn(i);if(!r)continue;if(Array.isArray(r[0]))a.push(...r);else a.push(r)}return a};
function azar(s){return()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const h2=(x,y)=>{let n=Math.imul(x|0,374761393)+Math.imul(y|0,668265263)|0;n=Math.imul(n^n>>>13,1274126177);return((n^n>>>16)>>>0)/4294967296};
const ruido=(x,y)=>{const xi=Math.floor(x),yi=Math.floor(y),fx=x-xi,fy=y-yi,u=fx*fx*(3-2*fx),v=fy*fy*(3-2*fy);
return lerp(lerp(h2(xi,yi),h2(xi+1,yi),u),lerp(h2(xi,yi+1),h2(xi+1,yi+1),u),v)};
const fbm=(x,y)=>ruido(x,y)*.5+ruido(x*2.13+7,y*2.13+3)*.3+ruido(x*4.31+1,y*4.31+9)*.2;
const RMP={};
function rampa(c){if(RMP[c])return RMP[c];const[h,s,l]=rgb2hsl(hex(c));
return RMP[c]=[-.36,-.26,-.17,-.08,0,.08,.16,.25].map(d=>hex(hsl2hex(d<0?toward(h,235,-d*40):toward(h,50,d*35),s*(d<0?1:.85),cl(l+d,.015,.97))))}
const tono=(c,d,ds=1)=>{const[h,s,l]=rgb2hsl(hex(c));return hsl2hex(h,cl(s*ds),cl(l+d,.01,.98))};
const q=(rp,v,i,j)=>{const n=rp.length-1,t=v*n;if(t<=0)return rp[0];if(t>=n)return rp[n];const k=t|0;return rp[(t-k)*16>BY[(((j>>1)&3)<<2)|((i>>1)&3)]?k+1:k]};
class Lam{
constructor(w,h){[this.c,this.x]=cv2(w,h);this.w=w;this.h=h;this.W=w*R;this.H=h*R;this.im=null}
get d(){if(!this.im)this.im=this.x.getImageData(0,0,this.W,this.H);return this.im.data}
vuelca(){if(this.im){this.x.putImageData(this.im,0,0)}}
zona(x0,y0,x1,y1,fn){const d=this.d,W=this.W,i0=Math.max(0,Math.floor(x0*R)),j0=Math.max(0,Math.floor(y0*R)),i1=Math.min(W,Math.ceil(x1*R)),j1=Math.min(this.H,Math.ceil(y1*R));
for(let j=j0;j<j1;j++)for(let i=i0;i<i1;i++){const a=(j*W+i)*4,r=fn((i+.5)/R,(j+.5)/R,i,j,d,a);if(r){d[a]=r[0];d[a+1]=r[1];d[a+2]=r[2];d[a+3]=255}}return this}
rect(x,y,w,h,fn){return this.zona(x,y,x+w,y+h,fn)}
pol(p,fn){let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(let i=0;i<p.length;i+=2){x0=Math.min(x0,p[i]);x1=Math.max(x1,p[i]);y0=Math.min(y0,p[i+1]);y1=Math.max(y1,p[i+1])}
return this.zona(x0,y0,x1,y1,(X,Y,i,j,d,a)=>pip(X,Y,p)?fn(X,Y,i,j,d,a):null)}
piezas(P){if(!P.length)return this;this.vuelca();this.im=null;this.x.drawImage(raster(this.w,this.h,P),-1,-1);return this}
img(im,x,y){this.vuelca();this.im=null;this.x.drawImage(im,x,y);return this}
osc(x0,y0,x1,y1,k,f=.58){return this.zona(x0,y0,x1,y1,(X,Y,i,j,d,a)=>{if(!d[a+3])return;const v=k(X,Y);if(v>0&&(v>=1||dith(i>>1,j>>1,v))){d[a]*=f;d[a+1]*=f;d[a+2]=Math.min(255,d[a+2]*f*1.1)}})}
selip(cx,cy,rx,ry,fu=1,f=.58){return this.osc(cx-rx,cy-ry,cx+rx,cy+ry,(X,Y)=>{const nx=(X-cx)/rx,ny=(Y-cy)/ry;return(1-nx*nx-ny*ny)*1.5*fu},f)}
spol(p,fu=1,f=.58){let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(let i=0;i<p.length;i+=2){x0=Math.min(x0,p[i]);x1=Math.max(x1,p[i]);y0=Math.min(y0,p[i+1]);y1=Math.max(y1,p[i+1])}
return this.osc(x0,y0,x1,y1,(X,Y)=>pip(X,Y,p)?fu:0,f)}
sdeg(x,y,w,h,de,k0=.9,f=.6){return this.osc(x,y,x+w,y+h,(X,Y)=>{const u=de==='arr'?1-(Y-y)/h:de==='aba'?(Y-y)/h:de==='izq'?1-(X-x)/w:(X-x)/w;return u*u*k0},f)}

luz(lamps,amb=.42,o={}){const d=this.d,W=this.W,H=this.H,L=lamps.map(l=>[l[0]*R,l[1]*R,l[2]*R,l[3]??1,l[4]||[255,170,80]]),ap=o.ap??1.15,os=o.osc??[.72,.48],fr=o.frio??1.12;
for(let j=0;j<H;j++)for(let i=0;i<W;i++){const k=(j*W+i)*4;if(!d[k+3])continue;let v=amb,cr=0,cg=0,cb=0,cw=0;
for(let n=0;n<L.length;n++){const l=L[n],dx=i-l[0],dy=(j-l[1])*ap;if(dx>l[2]||dx<-l[2]||dy>l[2]||dy<-l[2])continue;const dd=Math.sqrt(dx*dx+dy*dy);if(dd<l[2]){const e=1-dd/l[2],w=e*e*l[3];v+=w;cr+=l[4][0]*w;cg+=l[4][1]*w;cb+=l[4][2]*w;cw+=w}}
if(v<1){const lv=v*2,t=dith(i>>1,j>>1,lv>1?lv-1:lv),m=lv>1?(t?1:os[0]):(t?os[0]:os[1]);d[k]*=m;d[k+1]*=m*.96;d[k+2]=Math.min(255,d[k+2]*m*fr)}
else if(v>1.25&&cw>0&&dith(i>>1,j>>1,Math.min(1,(v-1.25)*1.3))){const g=.09;d[k]=Math.min(255,d[k]*1.06+cr/cw*g);d[k+1]=Math.min(255,d[k+1]*1.06+cg/cw*g);d[k+2]=Math.min(255,d[k+2]*1.06+cb/cw*g)}}
return this}
fin(){this.vuelca();this.im=null;return this.c}}
function madera(col,o={}){const rp=rampa(col),an=o.an||10,la=o.la||110,sd=o.s||1,con=o.con??1,base=o.base??.52,junta=o.junta??.45,fu_=o.fu||1;
return(u,v,i,j,ex=0,jn=0)=>{const jt=jn||junta;const iu=Math.floor(u/an),fu=u-iu*an,off=h2(iu,sd)*la,jv=Math.floor((v+off)/la),fv=v+off-jv*la;
let t=base+(h2(iu*7+jv*13,sd+3)-.5)*.2*con;
t+=(ruido(u*1.9*fu_+iu*31,v*.085*fu_+jv*17)-.5)*.26*con+(ruido(u*4.7*fu_,v*.6*fu_)-.5)*.07;
if(h2(iu+9,jv+sd)>.7){const kx=(.25+h2(iu,jv*5+sd)*.5)*an,ky=(.15+h2(iu*3,jv+sd)*.7)*la,d=Math.hypot((fu-kx)*1.5,(fv-ky)*.45);if(d<3.2/fu_)t-=.2*(1-d*fu_/3.2)+(Math.sin(d*fu_*4.2)>.2?.05:0)}
if(fu<jt)t=.1;else if(fu<jt*2.1)t+=.13;else if(fu>an-jt)t-=.1;
if(fv<jt*1.1)t=.12;else if(fv<jt*2.4)t+=.08;
if(((fv>jt*5&&fv<jt*7)||(fv>la-jt*7&&fv<la-jt*5))&&(Math.abs(fu-an*.28)<jt||Math.abs(fu-an*.74)<jt))t=.08;
return q(rp,t+ex,i,j)}}
function chapa(col,o={}){const rp=rampa(col),ro=rampa(o.oxido||'#6a3e26'),pw=o.pw||60,ph=o.ph||60,sd=o.s||1,rem=o.rem??1,base=o.base??.5,oxi=o.oxi??.5;
return(u,v,i,j,ex=0)=>{const iu=Math.floor(u/pw),fu=u-iu*pw,jv=Math.floor(v/ph),fv=v-jv*ph,e=Math.min(fu,pw-fu,fv,ph-fv);
let t=base+(h2(iu*5+sd,jv*11)-.5)*.1+(ruido(u*.95,v*.05+iu*3.3)-.5)*.2+(fbm(u*.07+sd,v*.07)-.5)*.2-.08*(fv/ph);
const ar=ruido(u*.21+v*.13+sd,v*.31-u*.07);if(ar>.82&&ruido(u*3.1,v*3.3)>.45)t+=.14;
let R2=rp;
const ox=fbm(u*.045+sd*3,v*.03)+(fv<ph*.3?.1:0)-(e>8?.06:0);if(ox>1-.36*oxi-.08){R2=ro;t=.42+(ox-.6)*.6+(ruido(u*1.3,v*.2)-.5)*.2}
if(e<.42)t=.1;else if(e<1.05)t+=(fu<1.05||fv<1.05)?.16:-.12;
if(rem){const rx=Math.min(fu,pw-fu)-3.4,ry=Math.min(fv,ph-fv)-3.4,mx=((fu+pw*.5)%(pw/2))-pw/4,dd=Math.hypot(rx,ry),d2=Math.hypot(mx,ry);const dm=Math.min(dd,rem>1?d2:9);
if(dm<.95){t=dm<.5?.78:.3;R2=rp}else if(dm<1.5&&ry>0)t-=.12}
return q(R2,t+ex,i,j)}}
function rejilla(col,o={}){const rp=rampa(col),pw=o.pw||40,ph=o.ph||14,sd=o.s||2;
return(u,v,i,j,ex=0)=>{const jv=Math.floor(v/ph),iu=Math.floor((u+(jv%2)*pw/2)/pw),fu=u+(jv%2)*pw/2-iu*pw,fv=v-jv*ph;
let t=.46+(h2(iu+sd,jv*3)-.5)*.12+(fbm(u*.05,v*.12+sd)-.5)*.24;
const a=(u+v*1.6)%4.5,b=(u-v*1.6+900)%4.5;if(a<.75||b<.75)t+=.1;
if(fu<.5||fv<.5)t=.1;else if(fu<1.1||fv<1.1)t+=.14;
if(fbm(u*.06+3,v*.2+sd)>.66)t-=.14;
return q(rp,t+ex,i,j)}}
function piedra(col,o={}){const rp=rampa(col),e=o.e||1,sd=o.s||1,con=o.con??1;
return(u,v,i,j,ex=0)=>{let t=.5+(fbm(u*.03*e+sd,v*.03*e)-.5)*.5*con+(fbm(u*.13*e,v*.13*e+sd)-.5)*.28*con+(ruido(u*.9,v*.9)-.5)*.09;return q(rp,t+ex,i,j)}}
function tela(col,o={}){const rp=rampa(col),sd=o.s||1;
return(u,v,i,j,ex=0)=>{let t=.52+Math.sin(u*(o.pl||.42)+ruido(v*.02,sd)*4)*.11+(ruido(u*.2+sd,v*.03)-.5)*.2+(((i>>1)+(j>>1))&1?.02:-.02);return q(rp,t+ex,i,j)}}
const liso=(col,o={})=>{const rp=rampa(col),b=o.base??.5,g=o.gr??.1,sd=o.s||1;return(u,v,i,j,ex=0)=>q(rp,b+(fbm(u*.06+sd,v*.06)-.5)*g+ex,i,j)};
const MAD='#6b4a30',MAD2='#7a5234',MADO='#3a2418',LAT='#b8923a',HIE=GM2;
const BOT=['#2f6b3a','#7a4a22','#245a7a','#8a2a36','#a8842a','#3a3a52','#5a7a3a','#6a3a5a','#9a5a2a','#2a5a5a'];
const U={};
U.botella=(x,yb,s,col,hm=.3)=>{const h=hm*s,w=Math.max(1.6,.085*s*(hm/.3+1)/2),X=x-w/2;
return[['r',X,yb-h*.62,w,h*.62,col],['r',x-w*.2,yb-h,w*.4,h*.42,col],['r',x-w*.3,yb-h-.5,w*.6,Math.max(.7,h*.07),'#c8b890',{n:1,t:.8}],['r',X+w*.14,yb-h*.55,Math.max(.4,w*.16),h*.36,'#f4ecd8',{n:1,t:1}],
...(s>40?[['r',X,yb-h*.4,w,h*.18,'#d8cfb0',{n:1,t:.7}]]:[])]};
U.jarra=(x,yb,s,col='#b8a880')=>{const h=.17*s,w=.12*s;return[['r',x-w/2,yb-h,w,h,col],['r',x+w/2-.3,yb-h*.78,w*.42,h*.55,col],['r',x+w/2,yb-h*.62,w*.2,h*.26,'#2a1c14',{n:1,t:.2}],...DT([['r',x-w/2,yb-h,w,Math.max(.6,h*.14),'#f0e8d0',1],['r',x-w/2,yb-h*.3,w,.5,'#8a7858',.3]])]};
U.barril=(x,yb,s,c=MAD,o={})=>{const w=(o.w||.62)*s,h=(o.h||.9)*s,X=x-w/2,Y=yb-h,n=Math.max(4,Math.round(w/5.5)),ar=h*.055;
return[['p',[X+w*.1,Y,X+w*.9,Y,X+w,Y+h*.3,X+w,Y+h*.7,X+w*.9,yb,X+w*.1,yb,X,Y+h*.7,X,Y+h*.3],c,{g:'ba'}],
['e',x,Y+w*.03,w*.41,Math.max(1,w*.09),tono(c,.07),{g:'ba'}],['e',x,Y+w*.04,w*.33,Math.max(.7,w*.06),tono(c,-.08),{g:'ba'}],
['p',[X+w*.065,Y+h*.1,X+w*.935,Y+h*.1,X+w*.955,Y+h*.1+ar,X+w*.045,Y+h*.1+ar],HIE,{g:'ar'}],['p',[X-.2,Y+h*.34,X+w+.2,Y+h*.34,X+w+.2,Y+h*.34+ar,X-.2,Y+h*.34+ar],HIE,{g:'ar'}],
['p',[X-.2,Y+h*.62,X+w+.2,Y+h*.62,X+w+.2,Y+h*.62+ar,X-.2,Y+h*.62+ar],HIE,{g:'ar'}],['p',[X+w*.045,Y+h*.86,X+w*.955,Y+h*.86,X+w*.935,Y+h*.86+ar,X+w*.065,Y+h*.86+ar],HIE,{g:'ar'}],
...DT([...rep(n-1,i=>{const u=(i+1)/n,bx=(u-.5)*w*.16;return['p',[X+w*(.1+u*.8),Y+1,X+w*u+bx*.2,Y+h*.3,X+w*u+bx*.2,Y+h*.7,X+w*(.1+u*.8),yb-1,X+w*(.1+u*.8)+.5,yb-1,X+w*u+bx*.2+.5,Y+h*.7,X+w*u+bx*.2+.5,Y+h*.3,X+w*(.1+u*.8)+.5,Y+1],tono(c,-.16),.2]}),
...[.1,.34,.62,.86].map(u=>['r',X+w*.08,Y+h*u,w*.84,.5,'#9da0a8',1]),['r',X+w*.12,Y+h*.18,.7,h*.14,tono(c,.16),.95],['r',X+w*.1,Y+h*.42,.7,h*.18,tono(c,.16),.95],
['e',x+w*.05,Y+h*.5,Math.max(.7,w*.045),Math.max(.7,w*.045),'#2a1810',.15]])]};
U.barrilT=(x,yb,s,c=MAD)=>{const r=.33*s;return[['e',x,yb-r,r,r,c],['e',x,yb-r,r*.86,r*.86,tono(c,.05)],['e',x,yb-r,r*.16,r*.16,'#2a1810'],...DT([['e',x,yb-r,r*.93,r*.93,'#7d8088',.5],['e',x,yb-r,r*.86,r*.86,tono(c,.05),.6],...rep(5,i=>['l',x-r*.8+i*r*.4,yb-r-Math.sqrt(Math.max(0,r*r*.72-(r*.8-i*r*.4)**2)),x-r*.8+i*r*.4,yb-r+Math.sqrt(Math.max(0,r*r*.72-(r*.8-i*r*.4)**2)),.5,tono(c,-.14),.2]),['e',x,yb-r,r*.16,r*.16,'#2a1810',.1]])]};
U.taburete=(x,yb,s,c=MAD2)=>{const h=.62*s,w=.36*s,Y=yb-h,g=Math.max(.9,.045*s);
return[['l',x-w*.36,Y+2,x-w*.52,yb-g/2,g,MADO],['l',x+w*.36,Y+2,x+w*.52,yb-g/2,g,MADO],['l',x,Y+2,x,yb-g*.9,g,tono(MADO,-.03)],['l',x-w*.46,Y+h*.6,x+w*.46,Y+h*.6,g*.75,MADO],
['e',x,Y+.02*s,w/2,Math.max(1,.05*s),c],['r',x-w/2,Y+.02*s,w,.045*s,tono(c,-.1),{rr:0}],...DT([['e',x-w*.06,Y+.012*s,w*.36,Math.max(.5,.028*s),tono(c,.14),.9]])]};
U.mesa=(x,yb,s,o={})=>{const w=(o.w||1.6)*s,h=(o.h||.76)*s,X=x-w/2,Y=yb-h,g=.07*s,p=Math.max(1.4,.09*s),c=o.c||MAD2;
return[['r',X+w*.1,Y+g,p,h-g,MADO],['r',X+w*.9-p,Y+g,p,h-g,MADO],['l',X+w*.1+p,Y+h*.62,X+w*.9-p,Y+h*.62,p*.6,tono(MADO,-.03)],['r',X+w*.1-p*.7,yb-p*.6,p*2.4,p*.6,MADO],['r',X+w*.9-p*1.7,yb-p*.6,p*2.4,p*.6,MADO],
['r',X,Y,w,g,c,{rr:.4}],...DT([['r',X,Y,w,Math.max(.5,g*.22),tono(c,.16),1],['r',X,Y+g-.5,w,.5,tono(c,-.2),.15],...rep(Math.round(w/14),i=>['r',X+7+i*14+h2(i,3)*4,Y+g*.45,3+h2(i,9)*5,.4,tono(c,-.14),.25])])]};
U.silla=(x,yb,s,o={})=>{const fl=o.fl?-1:1,a=.46*s,r=1.0*s,w=.44*s,g=Math.max(1,.05*s),c=o.c||MAD2,X=x-w/2*fl;
return[['r',Math.min(X,X+g*fl),yb-r,g,r,MADO],['r',Math.min(X+w*fl,X+w*fl-g*fl),yb-a,g,a,MADO],['r',Math.min(X,X+w*fl),yb-a-g,w,g*1.2,c],
['r',Math.min(X,X+g*1.6*fl),yb-r,g*1.6,(r-a)*.26,c],['r',Math.min(X,X+g*1.3*fl),yb-r+(r-a)*.42,g*1.3,(r-a)*.2,c],...DT([['r',Math.min(X,X+w*fl),yb-a-g,w,.5,tono(c,.16),1]])]};
U.farol=(x,y,s)=>{const w=.2*s,h=.3*s,t=Math.max(1,.035*s);
return[['p',[x-w*.28,y+t,x+w*.28,y+t,x+w*.55,y+t*2.6,x-w*.55,y+t*2.6],'#3a2618'],['r',x-w*.6,y+t*2.6,w*1.2,t*.9,'#2a1c16'],
['r',x-w*.46,y+t*3.5,w*.92,h,'#ff9a3c',{glow:1}],['r',x-w*.2,y+t*3.5+h*.22,w*.4,h*.6,'#ffe9a8',{glow:1}],
['r',x-w*.6,y+t*3.5+h,w*1.2,t*.9,'#2a1c16'],['r',x-w*.22,y+t*4.4+h,w*.44,t*.8,'#2a1c16'],
...DT([['e',x,y+t*.4,t*.9,t*.9,'#5a4a3a',.6],['l',x-w*.48,y+t*3.5,x-w*.48,y+t*3.5+h,.6,'#2a1c16',0],['l',x+w*.48,y+t*3.5,x+w*.48,y+t*3.5+h,.6,'#2a1c16',0],['l',x,y+t*3.5,x,y+t*3.5+h,.4,'#7a3a16',.2],['l',x-w*.46,y+t*3.5+h*.5,x+w*.46,y+t*3.5+h*.5,.4,'#7a3a16',.2]])]};
U.cofre=(x,yb,s,o={})=>{const w=(o.w||.8)*s,h=(o.h||.5)*s,X=x-w/2,Y=yb-h,c=o.c||'#5a3a20',t=h*.36;
return[['r',X,Y+t,w,h-t,c,{rr:.5}],['p',[X,Y+t,X+w*.04,Y+t*.3,X+w*.2,Y,X+w*.8,Y,X+w*.96,Y+t*.3,X+w,Y+t],tono(c,.05)],
['r',X+w*.12,Y,w*.07,h,LAT,{rr:0}],['r',X+w*.81,Y,w*.07,h,LAT,{rr:0}],['r',X,Y+t-.6,w,1.2,tono(c,-.14),{rr:0}],['r',x-w*.07,Y+t-1,w*.14,h*.26,LAT],
...DT([['r',x-.5,Y+t+h*.07,1,h*.1,'#1a1010',0],['r',X+w*.2,Y+.4,w*.6,.5,tono(c,.2),1],...rep(4,i=>['r',X+w*.03,Y+t+2+i*(h-t-3)/3.4,w*.94,.4,tono(c,-.12),.25]),['e',X+w*.155,Y+t*.6,.6,.6,'#f4e8a0',1],['e',X+w*.845,Y+t*.6,.6,.6,'#f4e8a0',1],['e',X+w*.155,yb-2,.6,.6,'#f4e8a0',1],['e',X+w*.845,yb-2,.6,.6,'#f4e8a0',1]])]};
U.caja=(x,yb,s,m=.8,c='#9a6c40')=>{const w=m*s,X=x-w/2,Y=yb-w*.82,h=w*.82,b=Math.max(1.4,w*.13);
return[['r',X,Y,w,h,c,{rr:.6}],['r',X+b,Y+b,w-2*b,h-2*b,tono(c,-.1),{g:'cj',rr:0}],['l',X+b+1,Y+b+1,X+w-b-1,Y+h-b-1,b*.8,tono(c,.06),{g:'cj'}],['l',X+w-b-1,Y+b+1,X+b+1,Y+h-b-1,b*.8,tono(c,.06),{g:'cj'}],
['r',X,Y,b,b,STEEL,{rr:0}],['r',X+w-b,Y,b,b,STEEL,{rr:0}],['r',X,Y+h-b,b,b,STEEL,{rr:0}],['r',X+w-b,Y+h-b,b,b,STEEL,{rr:0}],
...DT([['r',X+b,Y+.4,w-2*b,.5,tono(c,.2),1],['r',X+b,Y+h*.36,w-2*b,.4,tono(c,-.2),.2],['r',X+b,Y+h*.64,w-2*b,.4,tono(c,-.2),.2],['r',X+b*.4,Y+b*.4,.5,.5,'#2a2f48',0],['r',X+w-b*.6,Y+b*.4,.5,.5,'#2a2f48',0],['r',X+b*.4,Y+h-b*.6,.5,.5,'#2a2f48',0],['r',X+w-b*.6,Y+h-b*.6,.5,.5,'#2a2f48',0]])]};
U.saco=(x,yb,s,c='#8a7858')=>{const w=.55*s,h=.42*s;return[['p',[x-w/2,yb,x-w*.46,yb-h*.7,x-w*.2,yb-h,x+w*.26,yb-h*.94,x+w*.5,yb-h*.6,x+w/2,yb],c],['p',[x-w*.08,yb-h*.98,x+w*.12,yb-h*.98,x+w*.16,yb-h*1.2,x-w*.1,yb-h*1.16],tono(c,.04)],...DT([['l',x-w*.3,yb-h*.3,x+w*.1,yb-h*.4,.5,tono(c,-.14),.25],['l',x+w*.1,yb-h*.7,x+w*.3,yb-h*.2,.5,tono(c,-.14),.25],['r',x-w*.1,yb-h,w*.24,.6,'#4a3a28',.2]])]};
U.cuerda=(x,yb,s)=>{const r=.24*s;return[['e',x,yb-r*.32,r,r*.34,'#9a8458'],['e',x,yb-r*.5,r*.86,r*.3,'#a89462'],['e',x,yb-r*.66,r*.7,r*.26,'#9a8458'],['e',x,yb-r*.7,r*.36,r*.13,'#2a2018'],...DT([['e',x,yb-r*.4,r*.94,r*.32,'#6a5a3a',.2]])]};
function vContraluz(spr,flash,luz){const w=spr.width,h=spr.height,[c,x]=cv2(w+2,h);
const[t,tx]=cv2(w,h);tx.drawImage(flash,0,0);tx.globalCompositeOperation='source-atop';tx.fillStyle=luz;tx.fillRect(0,0,w,h);
x.drawImage(t,2,0);x.drawImage(t,0,0);x.drawImage(spr,1,0);x.globalCompositeOperation='source-atop';x.globalAlpha=.86;x.fillStyle='#08070d';x.fillRect(1,0,w,h);x.globalAlpha=1;x.globalCompositeOperation='source-over';
return c}
function figura(prims,w,h,k,o={}){const im=raster(Math.ceil(w*k)+1,Math.ceil(h*k)+1,SCN(prims,k));return{im,k,ax:(o.ax??13.2)*k+1,ay:(o.ay??35)*k+1,w:im.width,h:im.height,an:(o.an??7.4)*k}}
const tinte=(im,col,a)=>{const[c,x]=cv2(im.width,im.height);x.drawImage(im,0,0);x.globalCompositeOperation='source-atop';x.globalAlpha=a;x.fillStyle=col;x.fillRect(0,0,im.width,im.height);return c};
const figTinte=(F,col,a)=>({...F,im:tinte(F.im,col,a)});
const girar=(s,a)=>{const d=Math.ceil(Math.hypot(s.width,s.height)),[c,x]=cv2(d,d);x.translate(d/2,d/2);x.rotate(a);x.drawImage(s,-s.width/2,-s.height/2);return c};
const sn=v=>Math.round(v*3)/3;
function pisa(g,F,x,y,o={}){const so=o.so??.42;
if(so>0){g.fillStyle=`rgba(4,3,9,${so})`;g.beginPath();g.ellipse(sn(x),sn(y+.3),F.an*(o.sa||1),Math.max(1,F.an*(o.sy??.2)),0,0,6.283);g.fill()}
const X=sn(x-(o.fl?F.w-F.ax:F.ax)),Y=sn(y-F.ay+(o.dy||0));
g.save();if(o.rec!=null){g.beginPath();g.rect(X-2,Y-2,F.w+4,o.rec-Y+2);g.clip()}
if(o.al!=null)g.globalAlpha=o.al;
if(o.ex!=null){g.translate(sn(x),0);g.scale(o.ex,1);g.translate(-sn(x),0)}
if(o.fl){g.translate(X+F.w,Y);g.scale(-1,1);g.drawImage(F.im,0,0)}else g.drawImage(F.im,X,Y);g.restore()}

const SKY_W=960,SKY_H=360,LUGARES={
kessa:{base:['#05061a','#0b0d2a'],neb:[[141,108,128,['#1c1040','#2e1858','#46226e','#5e3088'],0],[448,234,154,['#0a2238','#0f3a5a','#18557a','#2a7098'],0],[822,118,96,['#1a1038','#281650','#3a2064','#4c2a78'],2.3]],
pl:[580,390,125,['#7a3a5a','#9a4a62','#b85e6a','#8a405e'],'#ffb0c0','#d88a9c'],est:['#3a4070','#5a6090','#9aa3d4','#ffffff','#ffd34d','#ffb0c0']},
eco:{base:['#04080f','#081624'],neb:[[150,104,132,['#0a1c2c','#0f3044','#16485e','#24647a'],1.3],[470,236,160,['#0c1436','#141e50','#1e2c6a','#2c4086'],4.1],[826,110,100,['#0a2426','#103a3a','#18524e','#266c64'],7.7]],
pl:[92,330,44,['#7d98ac','#98b2c4','#b8cedb','#8aa4b8'],'#eaf6ff','#c0d6e4'],est:['#2a4a60','#4a7088','#9ac8dc','#ffffff','#c8f0ff','#a0b8ff']},
cementerio:{base:['#060609','#0e0e16'],neb:[[160,112,130,['#14121c','#1e1a28','#2a2436','#383046'],2.2],[480,240,156,['#101418','#181e24','#222a32','#2e3842'],5.5],[820,124,92,['#16141a','#201c22','#2a262c','#36323a'],8.1]],
est:['#3a3a48','#5a5a6a','#9a9aa8','#e8e8f0','#d8d0b8','#b0b0c8'],polvo:['#3a3640','#4a4650','#6a6670']},
colonias:{base:['#0a0705','#180f09'],neb:[[146,100,126,['#24140a','#3a200e','#523014','#6a421c'],3.1],[466,238,150,['#12160a','#1c2410','#283416','#36461e'],6.3],[818,126,98,['#1e1210','#2e1a14','#40241a','#523022'],9.4]],
est:['#4a3a2a','#7a6248','#c8a880','#ffffff','#ffd9a0','#e0b890']},
colmena:{base:['#08050f','#120920'],neb:[[150,106,130,['#1a0c2a','#2a1240','#3c1a56','#50246c'],1.9],[472,236,152,['#0c1a10','#122a18','#1a3c22','#24502e'],5.2],[824,116,96,['#1c0c22','#2c1232','#3e1a44','#502456'],7.3]],
est:['#3a2a50','#5a4878','#a890c8','#ffffff','#b8ffc8','#d8b0ff']},
velo:{base:['#050818','#0a1030'],neb:[[144,108,128,['#161040','#221858','#32226e','#443088'],0.7],[462,232,156,['#0c1c3c','#122c58','#1a4074','#285a94'],3.9],[820,120,100,['#141a3a','#1e2850','#2a3866','#3a4c80'],6.6]],
est:['#3a4070','#5a6a98','#a0b4e0','#ffffff','#d8e8ff','#b0c0ff']}};
const SKY={};
function cieloLugar(id){if(SKY[id])return SKY[id];const L=LUGARES[id]||LUGARES.kessa,rnd=azar(id.length*977+id.charCodeAt(0)*31),[c,x]=cv2(SKY_W,SKY_H);
pixR(x,0,0,SKY_W,SKY_H,(X,Y,i,j)=>dith(i>>1,j>>1,Y/SKY_H)?L.base[1]:L.base[0]);
for(const[NX,NY,NR,rp,s]of L.neb)pixR(x,NX-NR,NY-NR,NR*2,NR*2,(X,Y,I,J)=>{const i=X-NX,j=Y-NY,n=Math.sin(i*.07+j*.04+s)*.15+Math.sin(i*.025-j*.09+s*1.7)*.15+Math.sin(i*.2+j*.17)*.04+Math.sin(i*.55-j*.4)*Math.sin(j*.6+i*.2)*.035,d=Math.hypot(i,j*1.3)/NR+n;
if(d>=1)return null;const v=(1-d)*4,k=Math.min(3,v|0),fr=v-k;if(k===0)return dith(I>>1,J>>1,fr+.1)?rp[0]:null;return fr>.6||(fr>.3&&(((I>>1)+(J>>1))&1))?rp[Math.min(3,k)]:rp[k-1]});
if(L.polvo)for(let i=0;i<420;i++){const u=rnd(),X=u*SKY_W,Y=SKY_H*(.25+.5*Math.sin(u*5.1+1)*.5+.25)+(rnd()-.5)*70,s=rnd()<.15?1:.5;x.fillStyle=L.polvo[rnd()*3|0];x.fillRect((X*2|0)/2,(Y*2|0)/2,s,s)}
for(let i=0;i<1350;i++){const X=(rnd()*SKY_W*2|0)/2,Y=(rnd()*SKY_H*2|0)/2,s=i%9===0?1:.5;x.fillStyle=L.est[rnd()*6|0];x.fillRect(X,Y,s,s);
if(i%45===0){x.fillStyle='#ffffff55';x.fillRect(X-2.5,Y+.25,6,.5);x.fillRect(X+.25,Y-2.5,.5,6);x.fillStyle='#ffffffaa';x.fillRect(X-1,Y+.25,3,.5);x.fillRect(X+.25,Y-1,.5,3)}}
let planeta=null;
if(L.pl){const[PX,PY,PR,bd,b1,b2]=L.pl,[pc,px]=cv2(PR*2+2,PR*2+2),C=PR+1;
pixR(px,0,0,PR*2+2,PR*2+2,(X,Y,I,J)=>{const i=X-C,j=Y-C,d=Math.hypot(i,j);if(d>=PR)return null;const yy=j+PR+Math.sin(i*.05)*4+Math.sin(i*.17+j*.05)*1.2,band=(yy/10|0)%4,base=bd[band],l=(-i-j)/PR*.6+.3+(yy%10<.8?.12:0);
return d>PR-1?b1:d>PR-2.5?b2:(dith(I,J,1-l)?sh(base,-.55):base)});
planeta={im:pc,x:PX-C,y:PY-C}}
return SKY[id]={fondo:c,planeta}}
function pintaCielo(g,id,sx,sy){const S=cieloLugar(id),b=S.fondo,x=sn(((sx%SKY_W)+SKY_W)%SKY_W),y=sn(cl(sy,0,SKY_H-FH));g.drawImage(b,-x,-y);if(x>SKY_W-FW)g.drawImage(b,-x+SKY_W,-y);
if(S.planeta){const T=SKY_W*1.5,px=sn((((sx*1.5)%T)+T)%T),X=S.planeta.x-px;for(const k of[0,T]){if(X+k<FW&&X+k+S.planeta.im.width>0)g.drawImage(S.planeta.im,X+k,S.planeta.y-y)}}}

function curte(im,o={}){const r=im._r||1,w=im.width,h=im.height,Wr=Math.round(w*r),Hr=Math.round(h*r),[c,x]=cv2(w,h);x.drawImage(im,0,0);
const D=x.getImageData(0,0,Wr,Hr),d=D.data,src=new Uint8ClampedArray(d),tipo=o.tipo||'chapa',pw=Math.max(6,Math.round((o.pw||24)*r)),ph=Math.max(4,Math.round((o.ph||13)*r)),sd=o.s||7,fu=o.fu??1;
const al=(i,j)=>i<0||j<0||i>=Wr||j>=Hr?0:src[(j*Wr+i)*4+3];
const cu={};let tot=0;for(let k=0;k<src.length;k+=16){if(src[k+3]<200)continue;const q2=(src[k]>>3)<<10|(src[k+1]>>3)<<5|(src[k+2]>>3);cu[q2]=(cu[q2]||0)+1;tot++}
const mat=new Set(Object.entries(cu).filter(e=>e[1]>tot*(o.min??.035)).map(e=>+e[0]));
for(let j=0;j<Hr;j++)for(let i=0;i<Wr;i++){const k=(j*Wr+i)*4;if(src[k+3]<200)continue;const R0=src[k],G0=src[k+1],B0=src[k+2],lum=R0*.3+G0*.59+B0*.11,X=i/r,Y=j/r;
const esMat=mat.has((R0>>3)<<10|(G0>>3)<<5|(B0>>3));let m=1,az=0;
if(esMat){
if(tipo==='chapa'){const fila=Math.floor(j/ph),ox=Math.floor(h2(fila,sd)*pw),u=(i+ox)%pw,v=j%ph,col=Math.floor((i+ox)/pw);
m*=.93+h2(col*3+1,fila*5+sd)*.14;
if(u<1||v<1)m*=.62;else if(u<2||v<2)m*=1.16;else if(u>=pw-1||v>=ph-1)m*=.86;
else if((u===3||u===4||u===pw-5||u===pw-4)&&(v===3||v===4)){m*=v===3?1.3:.7}
const g=fbm(X*.11+sd,Y*.11)*.6+fbm(X*.4+sd*2,Y*.4)*.4,ch=fbm(X*.05+sd*3,Y*.22);
const su=(g-.42)*1.5+(ch>.62?(ch-.62)*1.6:0);if(su>0&&dith(i>>1,j>>1,Math.min(1,su*fu))){m*=.8;az=.04}}
else{const g=fbm(X/pw*r*3+sd,Y/ph*r*3)*.55+fbm(X/pw*r*9+sd*2,Y/ph*r*9)*.45;
if(g>.56){if(g>.63||dith(i>>1,j>>1,(g-.56)/.07))m*=1.13}else if(g<.44){if(g<.37||dith(i>>1,j>>1,(.44-g)/.07)){m*=.84;az=.04}}
if(h2(i>>1,(j>>1)+sd)<.022)m*=.7;else if(h2((i>>1)+9,(j>>1)+sd)<.012)m*=1.22}
const vol=(i/Wr*.4+j/Hr*.6-.38)*1.5*fu;if(vol>0&&dith(i>>1,j>>1,Math.min(1,vol))){m*=.8;az+=.03}}
else if(lum<170){const vol=(i/Wr*.4+j/Hr*.6-.5)*1.3*fu;if(vol>0&&dith(i>>1,j>>1,Math.min(1,vol)))m*=.84}
if(lum<215){if(!al(i-2,j)||!al(i,j-2))m*=esMat?1.3:1.12;else if(!al(i+3,j)||!al(i,j+3))m*=.66}
d[k]=Math.min(255,R0*m*(1-az));d[k+1]=Math.min(255,G0*m*(1-az*.4));d[k+2]=Math.min(255,B0*m*(1+az))}
x.putImageData(D,0,0);return c}

const TRANS={};
for(const n of['A2 P05','A2 P06','A3 P07','A3 P08','A3 P09','B1 P02','B1 P04','B1 P05','B1 P08','B2 P03','B2 P05','B2 P08','B2 P10','C1 P02','C1 P03','C1 P07','C2 P02','C2 P03','C2 P08',
'D1 P02','D1 P04','D1 P08','D2 P02','D2 P03','D2 P05','D3 P02','D3 P03','D3 P04'])TRANS[n]='tramado';
for(const n of['A2 P02','A3 P02','A3 P03','B1 P06','B2 P02','C1 P05'])TRANS[n]='corte';
window.CINE={FW,FH,TRANS,curte,cieloLugar,pintaCielo,LUGARES,cl,lerp,ease,rep,azar,h2,ruido,fbm,rampa,tono,q,Lam,madera,chapa,rejilla,piedra,tela,liso,U,BOT,MAD,MAD2,MADO,LAT,HIE,figura,vContraluz,tinte,figTinte,girar,sn,pisa};
})();
;
(()=>{
const{FW,FH,cl,lerp,rep,azar,h2,ruido,fbm,rampa,tono,q,Lam,madera,chapa,rejilla,piedra,tela,liso,U,BOT,MAD,MAD2,MADO,LAT,HIE}=CINE;
const D=CINE.D={};
const texto=(L,t,x,y,px,col,al=1,fu='Silkscreen',ali='left')=>{L.vuelca();L.im=null;const g=L.x;g.save();g.globalAlpha=al;g.font=px+'px '+fu;g.textAlign=ali;g.fillStyle=col;g.fillText(t,x,y);g.restore()};
const AMB=[255,176,90],FRI=[150,190,255],ROJ=[255,70,60],CIA=[92,225,255];

D.pasillo=()=>{const Lw=1280,s=56,yT=64,yW=70,yS=222,yF=228,L=new Lam(Lw,FH),rnd=azar(11);
const mW=chapa('#2d313e',{pw:67,ph:76,s:3,rem:2,oxi:.6}),mF=rejilla('#252830',{pw:46,ph:9}),rT=rampa('#181a22');
L.rect(0,0,Lw,yT,(X,Y,i,j)=>{const u=X%134,v=Y/yT;let t=.34+v*.26+(fbm(X*.05,Y*.2)-.5)*.2;if(u<9)t=.2+v*.2;else if(u<10.2)t+=.16;if(Math.abs(Y-22)<.5||Math.abs(Y-44)<.5)t-=.14;return q(rT,t,i,j)});
L.rect(0,yW,Lw,yS-yW,(X,Y,i,j)=>mW(X,Y-yW,i,j));
L.rect(0,yF,Lw,FH-yF,(X,Y,i,j)=>mF(X,46*Math.log(1+(Y-yF)/24),i,j,(Y-yF)/50*.07));
L.sdeg(0,yS-40,Lw,40,'aba',.7).sdeg(0,yW,Lw,34,'arr',.85).sdeg(0,yF,Lw,12,'arr',.9);
const P=[],DD=[];
P.push(['r',0,yT,Lw,6.4,'#3c4152',{rr:0}],['r',0,yS,Lw,6.4,'#30333d',{rr:0}]);
for(let x=0;x<Lw;x+=268){P.push(['r',x-5.5,yW,11,yS-yW,'#383d4c',{rr:0}]);for(let y=yW+8;y<yS;y+=19)DD.push(['e',x-2.6,y,.8,.8,'#6a7088',.9],['e',x+2.6,y,.8,.8,'#6a7088',.9]);DD.push(['r',x-5.5,yW,1,yS-yW,'#5a6076',.95],['r',x+4.5,yW,1,yS-yW,'#1c1e26',.1])}
P.push(['r',0,75,Lw,10,'#5a5038',{rr:0}],['r',0,88.5,Lw,4.4,'#3c4a5c',{rr:0}],['r',0,96,Lw,3,'#6a3030',{rr:0}]);
for(let x=40;x<Lw;x+=134){P.push(['r',x-1.6,72,3.2,29,GM3,{rr:0}],['r',x-3,73.6,6,2.4,GM2],['r',x-3,86.6,6,2,GM2],['r',x-3,99.4,6,2,GM2])}
for(let x=107;x<Lw;x+=201)P.push(['r',x-1.7,73.6,3.4,12.8,'#6c6046']);
for(const x of[352,992]){P.push(['r',x-2,88,4,5.4,GM1],['l',x,88,x,82,1.2,GM4],['e',x,80,5.4,5.4,'#8a2c2c'],['e',x,80,3.4,3.4,'#2d313e'],['l',x-4.6,80,x+4.6,80,1,'#8a2c2c'],['l',x,75.4,x,84.6,1,'#8a2c2c'],['e',x,80,1.2,1.2,GM4])}
DD.push(['r',0,75,Lw,.7,'#8a7c58',1],['r',0,88.5,Lw,.6,'#6a7c92',1],['r',0,96,Lw,.5,'#a85050',1],['r',0,yT,Lw,.7,'#5c6480',1],['r',0,yS,Lw,.7,'#565b6c',1]);
for(let x=40;x<Lw;x+=134){const n=10,cae=4+rnd()*7;for(let i=0;i<n;i++){const a=i/n,b=(i+1)/n,y=u=>101.5+Math.sin(u*Math.PI)*cae;DD.push(['l',x+a*134,y(a),x+b*134,y(b),.7,'#14151b',.2])}
if(rnd()<.5){const c2=3+rnd()*5;for(let i=0;i<n;i++){const a=i/n,b=(i+1)/n,y=u=>102.4+Math.sin(u*Math.PI)*c2;DD.push(['l',x+a*134,y(a),x+b*134,y(b),.5,'#3a2a1e',.3])}}}
for(let x=0;x<Lw;x+=160)for(let i=0;i<6;i++)DD.push(['p',[x+24+i*6,yS+1,x+27+i*6,yS+1,x+24.4+i*6,yS+5.6,x+21.4+i*6,yS+5.6],'#c9a227',.85]);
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
const cuadro=x=>{P.push(['r',x,126,30,40,'#2e3546'],['r',x+3,130,24,12,'#121a26',{rr:0}],['l',x+15,126,x+15,101,1.4,'#3a2a1e'],['r',x+5,147,6,6,GM3],['r',x+13,147,6,6,GM3],['r',x+21,147,5,14,GM2]);
DD.push(['r',x+5,132,5,.7,'#5ce1ff',1],['r',x+12,132,9,.7,'#2a7a94',1],['r',x+5,134.6,12,.7,'#2a7a94',1],['r',x+5,137.2,7,.7,'#2a7a94',1],['r',x+6.6,148.6,2.6,2.6,'#ffd34d',1],['r',x+14.6,148.6,2.6,2.6,'#5cff9a',1],['r',x,126,30,.7,'#5a6480',1],['l',x+23.5,149,x+23.5,159,.7,'#c8324e',.7])};
const venti=(x,y,w=34,h=13)=>{P.push(['r',x,y,w,h,'#1a1c24']);for(let i=0;i<5;i++)DD.push(['r',x+2,y+2+i*2.3,w-4,.9,'#3c4152',.7]);DD.push(['e',x+1.6,y+1.6,.6,.6,'#6a7088',1],['e',x+w-1.6,y+1.6,.6,.6,'#6a7088',1],['e',x+1.6,y+h-1.6,.6,.6,'#6a7088',1],['e',x+w-1.6,y+h-1.6,.6,.6,'#6a7088',1])};
cuadro(292);cuadro(930);venti(22,196);venti(596,196);venti(660,196);venti(1210,196);
for(const x of[60,700]){P.push(['r',x-5,150,10,26,'#a02a2a',{rr:3}],['r',x-2,145,4,6,GM2],['l',x+2,147,x+8,152,1.2,'#1a1a1e'],['r',x-7,160,14,2.4,GM3,{rr:0}]);DD.push(['r',x-3.4,153,1,18,'#e06a6a',.9],['r',x-3,163,6,5,'#e8e0d0',.8])}
for(const x of[556,1196]){P.push(['r',x,128,34,30,GM3],['r',x+3,131,28,17,GM2],['r',x+5,133,24,13,'#160a0c',{rr:0}],['r',x+4,151,9,4,'#2a2c34'],['r',x+22,151.4,3.4,3.4,'#ff4d6d',{glow:1}],['r',x+27,151.4,3.4,3.4,'#ffd34d',{glow:1}]);DD.push(['r',x,128,34,.7,'#6a6d76',1],['l',x+5.6,153,x+11.6,153,.6,'#5ce1ff',1],['l',x+8,158,x+8,222,.9,'#16171d',.2])}
L.piezas([...P,...DT(DD)]);
texto(L,'DECK 3',196,150,8,'#9aa2b8',.42);texto(L,'CABINS ▸',824,122,7,'#c9a227',.5);texto(L,'◂ HANGAR',1136,150,7,'#c9a227',.5);texto(L,'C-07',139,104,6,'#8a90a4',.45);texto(L,'C-12',1089,104,6,'#8a90a4',.45);
texto(L,'B-2',460,96,6,'#8a90a4',.45);texto(L,'B-3',790,96,6,'#8a90a4',.45);
L.piezas([['r',372,128,26,34,'#c8b890',{rr:.5}],['e',385,141,6,6.4,'#3a3028'],['r',380,146,10,5,'#3a3028'],...DT([['r',375,131,20,1.4,'#5a2018',.3],['r',376,154,18,1,'#5a4a38',.3],['r',378,157,14,1,'#5a4a38',.3],['r',383,140,1.6,1.6,'#c8b890',.8],['r',386.6,140,1.6,1.6,'#c84040',.7],['e',373.6,129.6,.6,.6,'#3a3028',0],['e',396.4,129.6,.6,.6,'#3a3028',0]])]);
L.vuelca();L.im=null;{const g=L.x;g.save();g.globalAlpha=.34;g.strokeStyle='#b03040';g.lineWidth=1.4;g.lineCap='round';g.beginPath();g.arc(1010,150,9,3.4,6.1);g.lineTo(1017,160);g.lineTo(1003,160);g.closePath();g.stroke();g.beginPath();g.moveTo(1006,150);g.lineTo(1008,152);g.moveTo(1008,150);g.lineTo(1006,152);g.moveTo(1013,149);g.lineTo(1015,152);g.stroke();g.beginPath();g.moveTo(996,166);g.lineTo(1024,172);g.moveTo(1024,165);g.lineTo(996,173);g.stroke();g.restore()}
for(const x of[60,700])L.sdeg(x-8,176,16,8,'arr',.6);
const lamps=[];for(let x=160;x<Lw;x+=320)lamps.push([x,74,150,.62,FRI],[x,236,120,.34,FRI]);for(const[x,y]of pilotos)lamps.push([x,y,58,.8,ROJ]);
L.luz(lamps,.34,{ap:1.05});
return{im:L.fin(),ancho:Lw,s,k:s/20,suelo:238,yS,yF,puertas:PUERTAS,pilotos}};

D.cantina=()=>{const VX=320,VY=112,HC=1.5,F=384,ZB=9,sB=F/ZB,yB=VY+HC*sB,AL=3.4,AN=5.06,yT=VY-(AL-HC)*sB,xL=VX-AN*sB,xR=VX+AN*sB,y0=VY+(yB-VY)*VX/(VX-xL),xT=VX-(VX-xL)*VY/(VY-yT);
const sY=y=>(y-VY)/HC,pr=(X,h,Z)=>{const s2=F/Z;return[VX+X*s2,VY+(HC-h)*s2,s2]};
const L=new Lam(FW,FH),rnd=azar(7);
const mS=madera('#4c3424',{an:17,la:230,s:4,fu:.3,con:1.15}),mT=madera('#38261a',{an:26,la:500,s:9,fu:.3}),mP=madera('#3e2b20',{an:20,la:420,s:5,fu:.4,con:.9}),mZ=madera('#4a3324',{an:14,la:300,s:6,fu:.4}),rV=rampa('#2c1c14'),rR=rampa('#5a3c28');
L.rect(0,0,FW,FH,()=>[12,9,8]);
L.pol([xL,yT,xR,yT,FW-xT,0,xT,0],(X,Y,i,j)=>{const s2=(VY-Y)/(AL-HC),Xw=(X-VX)/s2,Z=F/s2,zb=(Z+.5)%1.5;
if(zb<.26)return q(rV,zb<.04?.72:.4+(ruido(Xw*9,Z*40)-.5)*.2,i,j);return mT(Xw*100+2000,Z*100,i,j,zb<.42?-.2:-.04,100/s2*.4)});
const lado=(X,Y,i,j,sg)=>{const s2=sg*(X-VX)/AN,Z=F/s2,hh=HC-(Y-VY)/s2;if(hh<0||hh>AL)return null;
if(Math.abs(hh-1.02)<.035)return q(rR,.62,i,j);if(hh<.1)return q(rR,.3,i,j);return hh<1?mZ(Z*100,hh*100+500,i,j,-.12,100/s2*.4):mP(Z*100+sg*700,hh*100+900,i,j,-.1,100/s2*.4)};
L.pol([0,0,xT,0,xL,yT,xL,yB,0,y0],(X,Y,i,j)=>lado(X,Y,i,j,-1));L.pol([FW,0,FW-xT,0,xR,yT,xR,yB,FW,y0],(X,Y,i,j)=>lado(X,Y,i,j,1));
L.rect(xL,yT,xR-xL,yB-yT,(X,Y,i,j)=>{const u=(X-xL)/sB*100,hh=(yB-Y)/sB;if(Math.abs(hh-1.02)<.035)return q(rR,.66,i,j);return hh<1?mZ(u,hh*100+500,i,j,0,.9):mP(u,hh*100+900,i,j,.02,.9)});
L.pol([0,y0,xL,yB,xR,yB,FW,y0,FW,FH,0,FH],(X,Y,i,j)=>{const s2=(Y-VY)/HC,Xw=(X-VX)/s2,Z=F/s2;return mS(Xw*100+3000,Z*100,i,j,(fbm(Xw*.9,Z*.9)-.5)*.16,100/s2*.36)});
L.sdeg(xL,yB-16,xR-xL,16,'aba',.6).sdeg(xL,yB,xR-xL,9,'arr',.9).sdeg(xL,yT,xR-xL,16,'arr',.8).sdeg(xL,yT,16,yB-yT,'izq',.7).sdeg(xR-16,yT,16,yB-yT,'der',.7);
let P=[],DD=[];const echa=()=>{L.piezas([...P,...DT(DD)]);P=[];DD=[]};
P.push(['r',xL-2,yT-3,xR-xL+4,7,'#4e3322',{rr:0}],['r',xL-3,yT,7,yB-yT,'#4a3020',{rr:0}],['r',xR-4,yT,7,yB-yT,'#4a3020',{rr:0}],['r',296,yT,7,yB-yT,'#4a3020',{rr:0}],['r',452,yT,7,yB-yT,'#4a3020',{rr:0}]);
DD.push(['r',xL-2,yT-3,xR-xL+4,.7,'#7a5638',1],['r',296,yT,.8,yB-yT,'#6a4a30',.95],['r',452,yT,.8,yB-yT,'#6a4a30',.95]);
P.push(['r',116,52,176,78,'#1e140e',{rr:0}],['r',113,49,5,82,'#5e3e2a',{rr:0}],['r',290,49,5,82,'#5e3e2a',{rr:0}],['r',113,48,182,4,'#6a462e',{rr:0}],['r',202,52,3,78,'#4a3020',{rr:0}]);
for(const y of[72,90,108,127]){P.push(['r',114,y,180,2.6,'#6a462e',{rr:0}]);DD.push(['r',114,y,180,.6,'#9a6e48',1]);let x=119;
while(x<288){if(x>198&&x<207){x=208;continue}const r=rnd();
if(r<.07){P.push(...U.barril(x+5,y,sB,'#7a5636',{w:.22,h:.26}));x+=12}
else if(r<.14){P.push(...U.jarra(x+2.4,y,sB*1.1),...U.jarra(x+8.6,y,sB*1.1,'#a89870'));x+=13}
else if(r<.18){P.push(['r',x,y-9,9,9,'#8a6a48'],['r',x,y-6,9,1.2,GM2,{rr:0}]);x+=11}
else{const hm=.2+rnd()*.14;P.push(...U.botella(x+2,y,sB,BOT[rnd()*BOT.length|0],hm));x+=4.6+rnd()*2.2}}}
{const cx=374,cy=82,r=21;for(let i=0;i<8;i++){const a=i*Math.PI/4+.2;P.push(['l',cx+Math.cos(a)*4,cy+Math.sin(a)*4,cx+Math.cos(a)*(r+7),cy+Math.sin(a)*(r+7),2,'#6a462e',{g:'tm'}])}
for(let i=0;i<24;i++){const a=i/24*6.283,b=(i+1)/24*6.283;P.push(['l',cx+Math.cos(a)*r,cy+Math.sin(a)*r,cx+Math.cos(b)*r,cy+Math.sin(b)*r,3.4,'#7a5234',{g:'tm'}])}
P.push(['e',cx,cy,5.4,5.4,'#8a6040'],['e',cx,cy,2.2,2.2,LAT]);for(let i=0;i<8;i++){const a=i*Math.PI/4+.2;DD.push(['e',cx+Math.cos(a)*r,cy+Math.sin(a)*r,.8,.8,LAT,.9],['e',cx+Math.cos(a)*(r+7),cy+Math.sin(a)*(r+7),1.4,1.4,'#8a6040',.8])}}
P.push(['l',409,74,443,58,1.6,'#c8cfe0'],['l',443,74,409,58,1.6,'#b8c0d4'],['r',407,73,5,3,LAT],['r',440,73,5,3,LAT],['e',426,66,4.6,4.4,'#d8d0c0'],['r',423.4,68.6,5.2,3.4,'#d8d0c0']);
DD.push(['r',424,65,1.4,1.6,'#1a1014',0],['r',426.8,65,1.4,1.6,'#1a1014',0],['l',425,70,425,71.6,.4,'#1a1014',0],['l',427,70,427,71.6,.4,'#1a1014',0]);
P.push(['l',464,43,528,43,1.6,'#2a1c16'],['p',[468,44,524,44,524,118,510,108,496,121,482,108,468,118],'#7a1a26'],['e',496,74,13,12.4,'#d8d0c0'],['r',488.6,82,14.8,8.6,'#d8d0c0'],['e',490.6,74.6,3.7,3.9,'#1a1014'],['e',501.4,74.6,3.7,3.9,'#1a1014'],['e',501.4,74.6,1.9,1.9,'#ff4d6d',{glow:1}],['p',[496,79,494,83.4,498,83.4],'#1a1014']);
DD.push(['l',492,85,492,90,.6,'#1a1014',0],['l',496,85,496,90.4,.6,'#1a1014',0],['l',500,85,500,90,.6,'#1a1014',0],['l',474,47,474,112,.6,'#4a0e18',.2],['l',518,47,518,112,.6,'#4a0e18',.2],['l',484,46,485,106,.5,'#9a2a38',.8],['l',508,46,507,106,.5,'#5a121c',.2],
['l',480,96,512,104,1,'#d8d0c0',.75],['l',512,96,480,104,1,'#d8d0c0',.75],...rep(4,i=>['e',470+i*17.4,43,1.2,1.2,LAT,.9]));
{const x=404,w=44,h=2.1*sB,y=yB-h;P.push(['r',x-4,y-5,w+8,h+5,'#5a3a26',{rr:1}],['r',x,y,w,h,'#3a2619',{rr:0}],...rep(5,i=>['r',x+.6+i*8.7,y+.6,8.2,h-.6,i%2?'#4a3020':'#44291c',{rr:0}]),
['r',x,y+12,w,4,HIE,{rr:0}],['r',x,y+h-20,w,4,HIE,{rr:0}],['e',x+w/2,y+32,8,8,'#2a1c14'],['e',x+w/2,y+32,6,6,'#0c0a10'],['e',x+w-7,y+h*.52,2.2,2.2,LAT],['r',x+10,y-13,24,7,'#3a2418']);
DD.push(['r',x-4,y-5,w+8,.7,'#8a6040',1],['r',x,y+12,w,.6,'#9da0a8',1],['r',x,y+h-20,w,.6,'#9da0a8',1],...rep(5,i=>[['e',x+4.6+i*8.7,y+14,.6,.6,'#c8cfe0',1],['e',x+4.6+i*8.7,y+h-18,.6,.6,'#c8cfe0',1]]),['l',x+w/2-6,y+32,x+w/2+6,y+32,.6,'#2a1c14',.3],['l',x+w/2,y+26,x+w/2,y+38,.6,'#2a1c14',.3],['e',x+w/2-2,y+30,1.2,1,'#3a4a6a',.5])}
for(const[x,y]of[[306,96],[330,104],[458,132]]){P.push(['r',x,y,13,17,'#c8b890',{rr:.3}],['e',x+6.5,y+7,3.2,3.4,'#4a3a2c']);DD.push(['r',x+2,y+1.6,9,.8,'#6a2018',.3],['r',x+2.4,y+12.6,8,.6,'#6a5a48',.3],['r',x+3.4,y+14.4,6,.6,'#6a5a48',.3])}
P.push(...U.barril(476,yB+1,sB,'#6b4a30'),...U.barril(503,yB+2,sB,'#624428'),...U.barril(489,yB-37,sB,'#7a5636',{w:.5,h:.6}),...U.saco(526,yB+2,sB));
echa();
{const kb=sY(178)/20,T=CINE.figura([...SOB(sinPieza(ENE_PIR(0),'arma')),['r',9,26,3.6,4.2,'#b8a880'],['r',9,26,3.6,.8,'#f0e8d0',{n:1,t:1}]],FIG2[0],FIG2[1],kb,FIG2[2]);L.img(T.im,236-T.ax,178-T.ay)}
{const yb=181,st=sY(yb),h=1.1*st,y=yb-h;P.push(['r',110,y,190,h,'#4a3022',{rr:0}],...rep(9,i=>['r',113+i*20.6,y+6,18.6,h-13,i%2?'#523624':'#4c3221']),['r',110,yb-5,190,5,'#33201a',{rr:0}],['r',106,y-3.2,198,4.6,'#7a5234',{rr:1}],['r',112,yb-12,186,1.5,LAT,{rr:0}]);
DD.push(['r',106,y-3.2,198,.7,'#b08458',1],['r',110,y+1.4,190,.6,'#2e1c12',.1],...rep(9,i=>['r',114.4+i*20.6,y+7.4,15.8,.5,'#6a4a30',.9]),...rep(5,i=>['r',118+i*44,yb-12,1,7,LAT,.5]),['r',112,yb-12,186,.5,'#f0d890',1]);
P.push(...U.jarra(126,y-3.2,st*1.1),...U.jarra(134,y-3.2,st*1.1,'#a89870'),...U.botella(150,y-3.2,st,BOT[0]),...U.botella(156,y-3.2,st,BOT[3],.24),...U.jarra(186,y-3.2,st*1.1),...U.botella(262,y-3.2,st,BOT[4]),...U.jarra(278,y-3.2,st*1.1,'#a89870'),
['r',204,y-19,22,16,'#7a5636',{rr:3}],['r',202,y-5,5,2,MADO],['r',223,y-5,5,2,MADO],['r',213,y-9,3.4,2,LAT],['r',170,y-9,2.4,6,'#e8dcc0'],['e',171.2,y-10.6,1.3,1.9,'#ffd34d',{glow:1}]);
DD.push(['r',204,y-15,22,.8,GM2,.4],['r',204,y-8,22,.8,GM2,.4],['e',215,y-12,5.6,5.6,'#6a4a30',.4]);
P.push(['e',290,y-12,3.2,4.6,'#2f8a4a'],['e',291,y-17,2.6,2.6,'#3aa85a'],['p',[293,y-17.6,296,y-16.6,293,y-15.4],'#e8b040'],['p',[288,y-9,286,y-2,289.6,y-4],'#c8324e']);DD.push(['r',291.4,y-17.8,.7,.7,'#101010',0],['l',289,y-12,290,y-8,.5,'#1e6a36',.25])}
for(const x of[142,178,214,262])P.push(...U.taburete(x,187,sY(187)));
for(const sg of[-1,1]){for(const hh of[1.95,2.5]){const a=pr(sg*AN,hh,6.05),b=pr(sg*AN,hh,8.85);P.push(['p',[a[0],a[1],b[0],b[1],b[0],b[1]+.07*b[2],a[0],a[1]+.07*a[2]],'#6a462e']);
for(let Z=6.15;Z<8.8;Z+=.2+rnd()*.14){const[x,y,s2]=pr(sg*AN,hh,Z);P.push(...U.botella(x,y,s2*.92,BOT[rnd()*BOT.length|0],.22+rnd()*.12))}}}
{
const[x,y,s2]=pr(-AN,1.45,7.3);P.push(['e',x,y,.2*s2,.36*s2,'#5a4a3a'],['e',x,y,.15*s2,.29*s2,'#080a14']);DD.push(['e',x-1,y-3,.6,.6,'#dfe4f3',1],['e',x+1.4,y+4,.5,.5,'#8a96c0',1],['e',x+.4,y-7,.4,.4,'#8a96c0',1]);
const[x2,y2,s3]=pr(AN,1.5,7.4);P.push(['e',x2,y2,.15*s3,.3*s3,'#2a1c14'],['e',x2,y2,.12*s3,.25*s3,'#c8b890'],['e',x2,y2,.08*s3,.17*s3,'#8a2a36'],['e',x2,y2,.04*s3,.09*s3,'#c8b890'],['e',x2,y2,.012*s3,.03*s3,'#8a2a36']);DD.push(['l',x2-1,y2-2,x2-6,y2-5,.5,'#e8d8a0',.9],['l',x2+1,y2+4,x2-4,y2+3,.5,'#e8d8a0',.9])}
const MESAS=[[212,205],[480,211]];
for(const[x,y]of MESAS){const s2=sY(y);P.push(...U.barril(x,y,s2,'#6b4a30',{w:.68,h:.95}),...U.jarra(x-6,y-.95*s2-.6,s2*1.1),...U.jarra(x+7,y-.95*s2+.4,s2*1.1,'#a89870'),...U.botella(x+1,y-.95*s2-1.4,s2,BOT[1]))}
P.push(...U.taburete(120,196,sY(196)),...U.taburete(404,200,sY(200)),...U.taburete(548,219,sY(219)));
{
const y=203,s2=sY(y),x=588;P.push(['l',x-4,y-.5*s2,x-26,y-.62*s2,2.6,MADO],['l',x-2,y-.16*s2,x-25,y-.1*s2,2.6,MADO],['p',[x-6,y-.86*s2,x+3,y-.92*s2,x+7,y,x-2,y+2],'#6a462e'],['p',[x+3,y-.92*s2,x+22,y-.8*s2,x+26,y-6,x+7,y],'#5a3a26']);DD.push(['l',x+8,y-.7*s2,x+22,y-.62*s2,.5,'#3a2418',.2],['l',x+9,y-.4*s2,x+24,y-.34*s2,.5,'#3a2418',.2]);
P.push(...U.jarra(566,208,sY(208)*1.1),['e',556,212,7,1.6,'#2a1c12']);DD.push(['e',555,211.6,3,.6,'#8a7858',.5])}
for(const[x,y]of MESAS)L.selip(x,y+1,.5*sY(y),.11*sY(y));for(const[x,y]of[[120,196],[404,200],[548,219],[142,187],[178,187],[214,187],[262,187]])L.selip(x,y+.6,.26*sY(y),.06*sY(y));
L.selip(590,205,30,5).sdeg(108,181,194,8,'arr',.85).selip(490,yB+3,34,4);
echa();
const FAR=[[-3.3,8.3],[3.3,8.3],[-2.7,5.3],[2.7,5.3]],lamps=[],luces=[];
for(const[X,Z]of FAR){const[x,yc,s2]=pr(X,AL,Z),yl=VY+(HC-2.6)*s2;P.push(['l',x,Math.max(0,yc),x,yl,Math.max(.6,s2*.012),'#2a1c16']);P.push(...U.farol(x,yl,s2));
const cy=yl+.26*s2;lamps.push([x,cy,2.7*s2,1],[x,VY+HC*s2,2.3*s2,.55]);luces.push([x,cy,s2])}
{const[cx,cy,s2]=pr(0,2.62,6.6),rx=.74*s2,ry=rx*.17,N=26,pt=a=>[cx+Math.cos(a)*rx,cy+Math.sin(a)*ry];
for(const a of[.5,2.64,4.6]){const[x,y]=pt(a);P.push(['l',x,y,cx,cy-.9*s2,.8,'#2a1c16'])}P.push(['l',cx,cy-.9*s2,cx,0,1,'#2a1c16']);
for(let i=0;i<N;i++){const[x1,y1]=pt(i/N*6.283),[x2,y2]=pt((i+1)/N*6.283);P.push(['l',x1,y1,x2,y2,3.2,'#5a3a24',{g:'rueda'}])}
for(let i=0;i<8;i++){const[x,y]=pt(i/8*6.283+.39);P.push(['r',x-1.1,y-8,2.2,7,'#e8dcc0'],['e',x,y-10,1.5,2.3,'#ffd34d',{glow:1}]);DD.push(['e',x,y-.6,2.2,.9,LAT,.6])}
lamps.push([cx,cy-6,3.4*s2,1.15],[cx,VY+HC*s2,3*s2,.7]);luces.push([cx,cy-8,s2*1.6])}
echa();
lamps.push([236,120,60,.5],[426,120,50,.3]);
L.luz(lamps,.36);
const M=new Lam(FW,FH);{const y=235,s2=sY(y),x=326,h=.78*s2,yt=y-h;
M.piezas([...U.mesa(x,y,s2,{w:2,h:.78}),...U.jarra(x-58,yt,s2*1.15),...U.jarra(x+52,yt,s2*1.15,'#a89870'),...U.botella(x+66,yt,s2,BOT[0]),...U.botella(x-30,yt,s2,BOT[3],.26),
['p',[x-14,yt-.6,x+30,yt-1.6,x+33,yt,x-12,yt+.6],'#c8b890'],['e',x+44,yt-1,6,1.6,'#c8cfe0'],['e',x+44,yt-2,3.6,1.2,'#8a5a2a'],['r',x-74,yt-9,3,9,'#e8dcc0'],['e',x-72.5,yt-11.4,1.7,2.6,'#ffd34d',{glow:1}],
['l',x+16,yt-1,x+21,yt-13,1.3,'#c8cfe0'],['r',x+18.6,yt-16,4,3.4,'#5a3a24'],...rep(5,i=>['e',x-46+i*3.2,yt-.8-(i%2)*1.2,1.8,.8,'#e8c040']),
...DT([['l',x-8,yt-.6,x+24,yt-1.2,.4,'#8a7858',.3],['l',x-2,yt,x+10,yt-1.6,.4,'#a83030',.5],['e',x+12,yt-1,1.4,.5,'#a83030',.5]])]);
M.luz(lamps,.4)}
const Fg=new Lam(FW,FH);{const s2=118;Fg.piezas([...U.barril(-12,300,s2,'#5a3e28'),...U.barril(52,304,s2,'#6b4a30'),...U.botella(40,304-.9*s2,s2,BOT[1]),...U.jarra(66,304-.9*s2,s2*1.1),...U.caja(606,300,s2,.84,'#7a5634'),...U.saco(596,300-.84*s2*.82,s2),...U.botella(634,300-.84*s2*.82,s2,BOT[0])]);
Fg.luz(lamps,.2)}
const gente=[{x:168,y:204,fl:0,ph:0},{x:256,y:207,fl:1,ph:2},{x:436,y:210,fl:0,ph:1.3},{x:524,y:213,fl:1,ph:.6},{x:160,y:190,fl:1,ph:2.4},{x:590,y:192,fl:1,ph:3},{x:84,y:216,fl:0,ph:3.7},{x:398,y:190,fl:1,ph:4.4}];
return{im:L.fin(),mesa:M.fin(),fg:Fg.fin(),VY,sY,kY:y=>sY(y)/20,gente,ojo:{x:322,y:223},luces,puerta:[426,yB]}};

const estandarte=(x,y,w,h)=>{const cx=x+w/2,k=w/56;return[[['l',x-4,y-1,x+w+4,y-1,1.6,'#2a1c16'],['p',[x,y,x+w,y,x+w,y+h*.94,x+w*.75,y+h*.82,cx,y+h,x+w*.25,y+h*.82,x,y+h*.94],'#7a1a26'],
['e',cx,y+h*.4,13*k,12.4*k,'#d8d0c0'],['r',cx-7.4*k,y+h*.4+8*k,14.8*k,8.6*k,'#d8d0c0'],['e',cx-5.4*k,y+h*.4+.6*k,3.7*k,3.9*k,'#1a1014'],['e',cx+5.4*k,y+h*.4+.6*k,3.7*k,3.9*k,'#1a1014'],['e',cx+5.4*k,y+h*.4+.6*k,1.9*k,1.9*k,'#ff4d6d',{glow:1}],['p',[cx,y+h*.4+5*k,cx-2*k,y+h*.4+9.4*k,cx+2*k,y+h*.4+9.4*k],'#1a1014']],
[['l',cx-4*k,y+h*.4+11*k,cx-4*k,y+h*.4+16*k,.6,'#1a1014',0],['l',cx,y+h*.4+11*k,cx,y+h*.4+16.4*k,.6,'#1a1014',0],['l',cx+4*k,y+h*.4+11*k,cx+4*k,y+h*.4+16*k,.6,'#1a1014',0],['l',x+w*.1,y+3,x+w*.1,y+h*.86,.6,'#4a0e18',.2],['l',x+w*.9,y+3,x+w*.9,y+h*.86,.6,'#4a0e18',.2],['l',x+w*.3,y+2,x+w*.31,y+h*.8,.5,'#9a2a38',.8],
['l',cx-16*k,y+h*.4+22*k,cx+16*k,y+h*.4+30*k,1,'#d8d0c0',.75],['l',cx+16*k,y+h*.4+22*k,cx-16*k,y+h*.4+30*k,1,'#d8d0c0',.75],['r',x,y,w,1.4,LAT,.8],...rep(5,i=>['e',x+3+i*(w-6)/4,y-1,1.2,1.2,LAT,.9])]]};
D.camarote=()=>{const Lw=760,s=50,yT=58,yZ=168,yS=218,L=new Lam(Lw,FH),rnd=azar(23),rV=rampa('#2a1a14');
const mT=madera('#33221a',{an:19,la:300,s:2}),mW=tela('#4a1c26',{s:3,pl:.5}),mS=madera('#523828',{an:9,la:170,s:5,con:1.1}),rO=rampa('#8a6a2a'),mA=tela('#6a1a24',{s:8,pl:.2}),rA=rampa('#b8923a'),rAz=rampa('#1e2a4a');
L.rect(0,0,Lw,yT,(X,Y,i,j)=>{const u=(X+30)%96;if(u<11)return q(rV,u<1.2?.7:.3+Y/yT*.26,i,j);return mT(Y*1.5+((X+30)/96|0)*40,X,i,j,-.16+Y/yT*.14)});
L.rect(0,yT,Lw,yZ-yT,(X,Y,i,j)=>{const a=Math.abs(((X+Y*.5)%22)-11)+Math.abs(((Y*1.0-X*.0)%22)-11),b=Math.abs((X%22)-11)+Math.abs(((Y+11*((X/22|0)%2))%22)-11);if(b<2.2)return q(rO,.42+(ruido(X,Y)-.5)*.2,i,j);return mW(X,Y,i,j,b<3.4?-.1:0)});
L.rect(0,yZ,Lw,yS-yZ,()=>[46,30,22]);
L.rect(0,yS,Lw,FH-yS,(X,Y,i,j)=>mS(42*Math.log(1+(Y-yS)/20),X,i,j,(Y-yS)/60*.05));
const AX0=236,AX1=648,AY0=229,AY1=270;L.pol([AX0+12,AY0,AX1-12,AY0,AX1+4,AY1,AX0-4,AY1],(X,Y,i,j)=>{const v=(Y-AY0)/(AY1-AY0),xa=AX0+12-16*v,xb=AX1-12+16*v,u=(X-xa)/(xb-xa),e=Math.min(u*(xb-xa),(1-u)*(xb-xa),v*90,(1-v)*90*.9);
if(e<1.2)return q(rA,.3,i,j);if(e<4.5)return q(rAz,.5+(ruido(X*.9,Y*.9)-.5)*.2,i,j);if(e<5.8)return q(rA,.5,i,j);
const m=Math.abs((((u*(xb-xa))+900)%30)-15)/15+Math.abs(v-.5)*2.4;if(m<.42)return q(rA,.44+(ruido(X,Y)-.5)*.2,i,j);if(m<.6)return q(rAz,.46,i,j);return mA(X,Y*3,i,j,-.04)});
L.sdeg(0,yT,Lw,26,'arr',.85).sdeg(0,yS,Lw,9,'arr',.9).sdeg(0,yZ-10,Lw,10,'aba',.4);
let P=[],DD=[];const echa=()=>{L.piezas([...P,...DT(DD)]);P=[];DD=[]};
for(let x=-6;x<Lw;x+=48){P.push(['r',x+3,yZ+6,42,yS-yZ-12,'#523624']);DD.push(['r',x+5,yZ+8,38,.6,'#7a5638',.95],['r',x+5,yS-9,38,.6,'#2a1a10',.15])}
P.push(['r',0,yZ-2,Lw,5,'#6a462e',{rr:0}],['r',0,yS-5,Lw,5.6,'#33201a',{rr:0}],['r',0,yT-2,Lw,6,'#4e3322',{rr:0}]);DD.push(['r',0,yZ-2,Lw,.7,'#a87a52',1],['r',0,yT-2,Lw,.7,'#7a5638',1],['r',0,yT+3.4,Lw,.6,LAT,.5]);
echa();
P.push(['r',-4,yS-110,42,110,'#5a3a26',{rr:1}],['r',0,yS-104,32,104,'#0c0d14',{rr:0}],['r',26,yS-104,6,104,'#3e4354',{rr:0}],['r',8,yS-118,18,7,'#3a2418']);DD.push(['r',27,yS-104,.8,104,'#6a7088',1],['r',0,yS-104,26,1,'#1c1e28',1],['e',12,yS-114.6,1.6,1.6,'#ff3a3a',1]);
P.push(...U.cofre(84,yS+1,s,{w:1.0,h:.6}),...U.cofre(132,yS+2,s,{w:.7,h:.44,c:'#4e321c'}),...U.cofre(88,yS-29,s,{w:.6,h:.36,c:'#6a4628'}),...U.saco(52,yS+3,s),...U.cuerda(158,yS+5,s));
for(let i=0;i<14;i++)P.push(['e',104+rnd()*34,yS+4+rnd()*3,1.6,.7,'#e8c040']);
{const[a,b]=estandarte(178,66,70,98);P.push(...a);DD.push(...b)}
{const x=262,w=50,y0=yS-108;P.push(['r',x-3,y0-4,w+6,112,'#4a3022',{rr:1}],['r',x,y0,w,104,'#1e140e',{rr:0}]);const LIB=['#7a2a2a','#2a4a6a','#3a5a3a','#6a5a2a','#4a2a5a','#8a6a48','#2a3a3a','#5a2a1a'];
for(let r=0;r<4;r++){const yb=y0+26+r*26;P.push(['r',x,yb,w,2.4,'#6a462e',{rr:0}]);DD.push(['r',x,yb,w,.6,'#9a6e48',1]);let xx=x+2;
if(r===1){P.push(['e',x+12,yb-6,5,5.4,'#d8d0c0'],['r',x+9,yb-4,6,4,'#d8d0c0'],...U.botella(x+26,yb,s,BOT[0]),...U.botella(x+32,yb,s,BOT[3],.24),['r',x+38,yb-4,10,4,LAT]);DD.push(['r',x+10,yb-7,1.6,1.8,'#1a1014',0],['r',x+13,yb-7,1.6,1.8,'#1a1014',0],['r',x+38,yb-4,10,.6,'#f0d890',1]);continue}
while(xx<x+w-4){const bw=2.4+rnd()*2.4,bh=13+rnd()*8,inc=rnd()<.1;P.push(inc?['p',[xx,yb,xx+bw,yb,xx+bw+4,yb-bh,xx+4,yb-bh],LIB[rnd()*8|0]]:['r',xx,yb-bh,bw,bh,LIB[rnd()*8|0],{rr:0}]);if(!inc)DD.push(['r',xx+.4,yb-bh+3,bw-.8,.6,'#e8c040',.8]);xx+=bw+(inc?4.6:.5)}}}
P.push(['r',336,84,62,42,'#6a462e'],['r',339,87,56,36,'#c8b890',{rr:0}],['p',[346,96,356,92,366,98,372,108,362,114,350,110],'#a8946a'],['p',[376,94,386,96,388,106,380,110],'#a8946a'],['l',418,116,458,86,1.6,'#c8cfe0'],['l',458,116,418,86,1.6,'#b8c0d4'],['r',415,114,6,3.4,LAT],['r',455,114,6,3.4,LAT]);
DD.push(['r',336,84,62,.7,'#a87a52',1],...rep(7,i=>['l',350+i*5,100+(i%2)*3,354+i*5,102-(i%3),.5,'#8a3030',.4]),['e',384,102,1.2,1.2,'#a83030',.4],['l',342,90,392,90,.4,'#8a7858',.3],['l',342,120,392,120,.4,'#8a7858',.3]);
P.push(['l',430,0,430,66,.9,'#2a1c16'],...U.farol(430,66,s*1.15));
{const x=512,w=112,yb=yS+2;P.push(['r',x,yb-46,6,46,MADO],['r',x+w-6,yb-34,6,34,MADO],['r',x+4,yb-20,w-8,12,'#4a3022'],['r',x+5,yb-28,w-10,9,'#d8d0c0',{rr:2}],['p',[x+34,yb-29,x+w-5,yb-29,x+w-5,yb-12,x+30,yb-12],'#8a2030'],['r',x+8,yb-33,22,7,'#e8e0d0',{rr:3}],['r',x+6,yb-8,5,8,MADO],['r',x+w-11,yb-8,5,8,MADO],['e',x+3,yb-48,3.4,3.4,LAT],['e',x+w-3,yb-36,3,3,LAT]);
DD.push(['l',x+40,yb-27,x+w-8,yb-27,.5,'#b04050',.9],['l',x+36,yb-20,x+w-6,yb-20,.5,'#5a1420',.2],['r',x+34,yb-25,w-39,1.2,LAT,.6])}
P.push(['e',566,128,25,25,'#8a6a2a'],['e',566,128,21,21,'#4a3a1e'],['e',566,128,19,19,'#05060c']);for(let i=0;i<10;i++){const a=i/10*6.283+.3;DD.push(['e',566+Math.cos(a)*23,128+Math.sin(a)*23,.9,.9,'#f0d890',1])}
P.push(['r',650,yT+4,104,5,LAT,{rr:0}],['p',[652,yT+9,690,yT+9,676,110,664,150,660,yS-6,650,yS-6],'#5a1420'],['p',[752,yT+9,714,yT+9,728,110,740,150,744,yS-6,754,yS-6],'#5a1420'],['r',657,146,11,3.4,LAT],['r',736,146,11,3.4,LAT]);
DD.push(...rep(5,i=>['l',656+i*6,yT+12,654+i*2.4,yS-10,.5,'#3a0c14',.2]),...rep(5,i=>['l',748-i*6,yT+12,750-i*2.4,yS-10,.5,'#3a0c14',.2]),...rep(4,i=>['l',659+i*6,yT+12,657+i*2.4,140,.5,'#8a2a38',.85]),['r',650,yT+4,104,.7,'#f0d890',1]);
for(const x of[668,738]){P.push(['e',x,yS+3,8,2.2,LAT],['r',x-1.2,yS-70,2.4,72,LAT,{rr:0}],['e',x,yS-36,3,2.4,LAT],['r',x-9,yS-72,18,2.4,LAT],...[-8,0,8].map(d=>['r',x+d-1.2,yS-80+Math.abs(d)*.25,2.4,8,'#e8dcc0']),...[-8,0,8].map(d=>['e',x+d,yS-82.6+Math.abs(d)*.25,1.5,2.4,'#ffd34d',{glow:1}]));DD.push(['r',x-.9,yS-70,.6,70,'#f0d890',1])}
{const x=486,yb=yS+3;P.push(['r',x-13,yb-64,26,44,'#6a1a24',{rr:3}],['r',x-16,yb-26,32,10,'#5a1620',{rr:2}],['r',x-15,yb-16,4,16,MADO],['r',x+11,yb-16,4,16,MADO],['r',x-18,yb-36,5,14,'#4a3022'],['r',x+13,yb-36,5,14,'#4a3022']);DD.push(...rep(6,i=>['e',x-8+(i%3)*8,yb-56+(i/3|0)*14,.9,.9,LAT,.8]),['r',x-13,yb-64,26,.7,'#9a3a44',1])}
echa();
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
const xP=702,yP=229,hP=.95*s;L.pol(rep(20,i=>{const a=i/20*6.283;return[xP+Math.cos(a)*40,yP+2+Math.sin(a)*7]}).flat(),(X,Y,i,j)=>{const e=Math.hypot((X-xP)/40,(Y-yP-2)/7);return e>.86?q(rA,.36,i,j):e>.7?q(rAz,.5,i,j):mA(X*2,Y*5,i,j,.03)});
L.selip(xP,yP+1,18,3.4);
P.push(['p',[xP-15,yP,xP+15,yP,xP+12,yP-5,xP-12,yP-5],'#4a4a56'],['r',xP-8.6,yP-hP+6,17.2,hP-11,'#5a5a68',{rr:0}],['p',[xP-12,yP-hP+6,xP+12,yP-hP+6,xP+14,yP-hP,xP-14,yP-hP],'#6a6a7a'],['r',xP-14,yP-hP-2.4,28,2.6,'#3a3a46',{rr:0}]);
DD.push(['r',xP-8.6,yP-hP+10,17.2,.8,LAT,.8],['r',xP-8.6,yP-12,17.2,.8,LAT,.8],['l',xP-5,yP-hP+14,xP-5,yP-14,.5,'#3a3a46',.2],['l',xP+5,yP-hP+14,xP+5,yP-14,.5,'#3a3a46',.2],['e',xP,yP-hP/2,2.6,2.6,LAT,.7],['e',xP,yP-hP/2,1.2,1.2,'#3a3a46',.2],['r',xP-14,yP-hP-2.4,28,.6,'#8a8a9a',1]);
echa();
L.luz([[xE-66,yt-16,96,1],[430,84,110,.9],[430,232,110,.4],[668,134,80,.8],[738,134,80,.8],[566,128,56,.5,FRI],[14,150,70,.5,[255,90,80]]],.3,{ap:1.08});
return{im:L.fin(),ancho:Lw,s,k:s/20,suelo:241,vela:[xE-66.4,yt-14],ojo:[566,128,19],ped:[xP,yP-hP-2.4],carta:[xP,yP-hP-21],xPara:xP-42,velas:[668,738].flatMap(x=>[-8,0,8].map(d=>[x+d,yS-83+Math.abs(d)*.25]))}};

D.pedestal=()=>{const s=160,yS=310,L=new Lam(FW,FH),mW=tela('#4a1c26',{s:3,pl:.16}),rO=rampa('#8a6a2a'),xP=392,yTp=yS-.95*s;
L.rect(0,0,FW,FH,(X,Y,i,j)=>{const b=Math.abs((X%70)-35)+Math.abs(((Y+35*((X/70|0)%2))%70)-35);if(b<6)return q(rO,.4+(ruido(X*.5,Y*.5)-.5)*.2,i,j);return mW(X,Y,i,j,b<9?-.1:-.02)});
L.sdeg(0,0,FW,70,'arr',.9);
const P=[],DD=[];
P.push(['r',0,150,FW,128,'#3e281c',{rr:0}]);for(let x=-40;x<FW;x+=154)P.push(['r',x+10,170,134,120,'#523624']);P.push(['r',0,144,FW,15,'#6a462e',{rr:0}]);DD.push(['r',0,144,FW,1,'#a87a52',1],['r',0,157,FW,1,'#2a1a10',.15],...rep(5,i=>['r',-28+i*154,173,130,1,'#7a5638',.95]));
P.push(['r',226,-4,332,16,LAT,{rr:0}],['p',[232,12,354,12,310,110,270,236,258,300,226,300],'#5a1420'],['p',[552,12,430,12,474,110,514,236,526,300,558,300],'#5a1420'],['r',250,226,36,11,LAT,{rr:3}],['r',498,226,36,11,LAT,{rr:3}]);
DD.push(...rep(6,i=>['l',246+i*18,16,238+i*7,290,.8,'#3a0c14',.2]),...rep(6,i=>['l',538-i*18,16,546-i*7,290,.8,'#3a0c14',.2]),...rep(5,i=>['l',254+i*18,16,244+i*7,222,.8,'#8a2a38',.85]),...rep(5,i=>['l',530-i*18,16,540-i*7,222,.8,'#7a2230',.8]),['r',226,-4,332,1,'#f0d890',1],['r',250,226,36,1,'#f0d890',1],['r',498,226,36,1,'#f0d890',1]);
for(const x of[286,498]){P.push(['r',x-3.6,84,7.2,200,LAT,{rr:0}],['e',x,190,9,7,LAT],['r',x-29,78,58,7,LAT,{rr:2}],...[-26,0,26].map(d=>['r',x+d-3.6,52+Math.abs(d)*.25,7.2,26,'#e8dcc0']),...[-26,0,26].map(d=>['e',x+d,45+Math.abs(d)*.25,4.4,7.4,'#ffd34d',{glow:1}]));DD.push(['r',x-2.6,84,1.6,200,'#f0d890',1],['r',x-29,78,58,1,'#f0d890',1],...[-26,0,26].map(d=>['r',x+d-2.6,56+Math.abs(d)*.25,1.4,20,'#fff6e0',1]))}
P.push(['r',xP-27.6,yTp+19,55.2,200,'#5a5a68',{rr:0}],['p',[xP-38,yTp+19,xP+38,yTp+19,xP+45,yTp,xP-45,yTp],'#6a6a7a']);
DD.push(['r',xP-27.6,yTp+32,55.2,2.4,LAT,.8],['l',xP-16,yTp+44,xP-16,300,1,'#3a3a46',.2],['l',xP+16,yTp+44,xP+16,300,1,'#3a3a46',.2],['e',xP,yTp+76,8.4,8.4,LAT,.7],['e',xP,yTp+76,4,4,'#3a3a46',.2],['l',xP-8.4,yTp+76,xP+8.4,yTp+76,1,LAT,.7],['r',xP-26,yTp+20,1.6,200,'#7a7a8c',.9]);
L.piezas([...P,...DT(DD)]);
L.osc(xP-27,yTp+20,xP+27,FH,(X,Y)=>fbm(X*.08,Y*.03)>.62?.9:0,.8);
L.luz([[286,50,150,.9],[498,50,150,.9]],.34,{ap:1.05});
const T=new Lam(100,12);T.piezas([['r',2,2,96,8,'#3a3a46',{rr:0}],...DT([['r',2,2,96,1,'#8a8a9a',1],['r',20,6,60,1,LAT,.7]])]);
return{im:L.fin(),tapa:T.fin(),s,k:8,suelo:yS,xP,yTp,carta:[xP,yTp-38],velas:[286,498].flatMap(x=>[-26,0,26].map(d=>[x+d,44+Math.abs(d)*.25]))}};

D.cerradura=()=>{const L=new Lam(FW,FH),mH=chapa('#30343f',{pw:330,ph:300,s:8,rem:0,oxi:.7,base:.5}),rB=rampa('#8a6a2a'),rH=rampa('#3a3f4c');
L.rect(0,0,FW,FH,(X,Y,i,j)=>mH(X+40,Y+12,i,j));
const P=[],DD=[];
P.push(['r',512,-4,140,290,'#3e4354',{rr:0}],['r',506,-4,10,290,'#22252e',{rr:0}],['r',560,-4,12,290,'#30343f',{rr:0}]);
for(let y=14;y<FH;y+=44){DD.push(['e',536,y,3.4,3.4,'#6a7088',.9],['e',535.4,y-.6,1.4,1.4,'#9aa2b8',1],['e',604,y+20,3.4,3.4,'#6a7088',.9],['e',603.4,y+19.4,1.4,1.4,'#9aa2b8',1])}
P.push(['r',-4,22,516,20,'#3a3f4c',{rr:0}],['r',-4,236,516,20,'#3a3f4c',{rr:0}]);for(let x=18;x<506;x+=46){for(const y of[32,246]){P.push(['e',x,y,5.4,5.4,'#565c6e']);DD.push(['e',x-1.2,y-1.4,2,2,'#9aa2b8',1])}}
const cx=250,cy=110;P.push(['e',cx,cy,60,58,'#22252e'],['e',cx,cy,55,53,'#4a4f5e'],['e',cx,cy-6,40,37,'#c8c0b0'],['r',cx-24,cy+14,48,30,'#c8c0b0',{rr:5}],['e',cx-15,cy-5,11,12,'#14101a'],['e',cx+15,cy-5,11,12,'#14101a'],['e',cx+15,cy-5,6.4,6.4,'#ff4d6d',{glow:1}],['p',[cx,cy+8,cx-6,cy+20,cx+6,cy+20],'#14101a'],
['l',cx-58,cy+62,cx+58,cy+92,5,'#b8b0a0'],['l',cx+58,cy+62,cx-58,cy+92,5,'#a8a090']);
DD.push(...rep(5,i=>['l',cx-16+i*8,cy+26,cx-16+i*8,cy+42,1.4,'#14101a',0]),['l',cx-22,cy+33,cx+22,cy+33,1,'#14101a',0],['l',cx-30,cy-28,cx-12,cy-38,1.2,'#f0e8d8',1],['l',cx+26,cy-30,cx+34,cy-14,1,'#8a8478',.2],['l',cx-36,cy,cx-30,cy+18,1,'#8a8478',.2],
...rep(12,i=>{const a=i/12*6.283;return['e',cx+Math.cos(a)*57.5,cy+Math.sin(a)*55.5,1.6,1.6,'#9aa2b8',.9]}),['e',cx+13,cy-7,1.6,1.6,'#ffffff',1],['l',cx-10,cy-16,cx-4,cy-12,1,'#8a8478',.25]);
const kx=404,ky=150;P.push(['r',kx-26,ky-44,52,96,'#8a6a2a',{rr:10}],['r',kx-21,ky-39,42,86,'#a88438',{rr:8}],['e',kx,ky-8,9.6,9.6,'#0a0a10'],['p',[kx-5,ky-4,kx+5,ky-4,kx+8,ky+24,kx-8,ky+24],'#0a0a10']);
DD.push(['e',kx-15,ky-33,2,2,'#f0d890',1],['e',kx+15,ky-33,2,2,'#f0d890',1],['e',kx-15,ky+41,2,2,'#f0d890',1],['e',kx+15,ky+41,2,2,'#f0d890',1],['l',kx-19,ky-30,kx-19,ky+36,1,'#d8b860',1],['l',kx+8,ky-20,kx+14,ky-26,.8,'#5a4418',.2],['l',kx-14,ky+16,kx-9,ky+12,.8,'#5a4418',.2]);
P.push(['r',446,96,14,112,'#565c6e',{rr:6}],['r',442,100,22,12,'#3a3f4c',{rr:3}],['r',442,192,22,12,'#3a3f4c',{rr:3}]);DD.push(['r',448.6,104,2,96,'#9aa2b8',1]);
L.piezas([...P,...DT(DD)]);
L.selip(cx+6,cy+64,70,10,.8).selip(kx+5,ky+56,30,6,.8).sdeg(476,0,30,FH,'der',.5);
L.luz([[330,70,330,.8,FRI]],.42,{ap:1});
const mano=(manga,piel)=>{const Q=[['l',6,8,70,56,2,'#c8cfe0'],['l',4,6,12,9,2,'#c8cfe0'],['p',[112,60,170,94,170,170,150,170,74,104],manga],['p',[100,54,118,62,84,108,66,98],'#e6e9f5'],
['e',76,66,26,22,piel],['e',56,52,10,8,piel],['e',50,62,10,8,piel],['e',50,74,10,8,piel],['e',56,84,9,7.4,piel],['p',[78,44,96,46,100,60,72,58],piel],
...DT([['l',6.6,8,70,55.4,.7,'#ffffff',1],['l',60,58,74,54,1,tono(piel,-.2),.2],['l',58,68,74,66,1,tono(piel,-.2),.2],['l',60,79,74,76,1,tono(piel,-.2),.2],['l',104,58,72,100,1,'#b8c0d8',.5],['l',120,66,160,92,1,tono(manga,.14),.9],['e',128,96,2.4,2.4,LAT,.9],['e',140,112,2.4,2.4,LAT,.9]])];
const[c2,g]=cv2(174,174);g.drawImage(raster(174,174,Q),-1,-1);return c2};
return{im:L.fin(),mano,ojo:[kx,ky-8],hoja:520}};

D.garfio=()=>{const Lw=720,L=new Lam(Lw,FH),rnd=azar(41),rp=rampa('#4c4248'),rp2=rampa('#5a4a44');
const B=[[320,166,262,88],[170,152,150,72],[470,180,180,62],[556,146,74,52],[612,108,40,46],[632,70,26,36],[616,42,22,18],[592,36,17,10]];
const Fd=(x,y)=>{let m=-9;for(const b of B){const u=(x-b[0])/b[2],v=(y-b[1])/b[3],e=1-u*u-v*v;if(e>m)m=e}return m+(fbm(x*.018+3,y*.018)-.5)*.46+(fbm(x*.07,y*.07+5)-.5)*.14};
const CR=[[230,120,22],[420,128,15],[120,170,17],[520,196,13],[340,220,18],[610,120,9],[280,196,10],[90,128,9]];
const Hh=(x,y)=>{const e=Fd(x,y);if(e<=0)return-1;let h=Math.sqrt(Math.min(1,e))*46+fbm(x*.045,y*.045)*18+fbm(x*.16+9,y*.16)*5;for(const c of CR){const d=Math.hypot(x-c[0],(y-c[1])*1.5)/c[2];if(d<1)h-=(1-d*d)*7;else if(d<1.25)h+=(1.25-d)*5}return h};
const G=1.5,GW=Math.ceil(Lw*G)+2,GH=Math.ceil(FH*G)+2,HG=new Float32Array(GW*GH);for(let j=0;j<GH;j++)for(let i=0;i<GW;i++)HG[j*GW+i]=Hh(i/G,j/G);
L.rect(0,0,Lw,FH,(X,Y,i,j)=>{const gi=Math.min(GW-2,X*G|0),gj=Math.min(GH-2,Y*G|0),h=HG[gj*GW+gi];if(h<0)return null;const hx_=HG[gj*GW+gi+1],hy_=HG[(gj+1)*GW+gi],dx=hx_<0?-3:(hx_-h)*G,dy=hy_<0?-3:(hy_-h)*G,n=1/Math.sqrt(dx*dx+dy*dy+1);
let t=.16+.62*Math.max(0,(dx*.55+dy*.62+.56)*n)+(ruido(X*1.3,Y*1.3)-.5)*.07;const v=fbm(X*.03+7,Y*.05);return q(v>.6?rp2:rp,t,i,j)});
let P=[],DD=[];const echa=()=>{L.piezas([...P,...DT(DD)]);P=[];DD=[]},dentro=(x,y,m=.25)=>Fd(x,y)>m;
const vent=(x,y,w,h,pr=.7)=>{for(let j=0;j<h;j++)for(let i=0;i<w;i++)if(rnd()<pr)DD.push(['r',x+i*2.4,y+j*2.6,1.3,1,rnd()<.2?'#fff0c0':ENG,1])};
P.push(['p',[26,150,96,126,150,134,160,160,120,186,40,182],'#5c4c42'],['p',[40,154,96,136,140,142,146,158,116,176,48,172],'#6a584a'],['p',[430,150,520,138,560,150,556,176,470,186,426,172],'#4c4c56'],['p',[224,214,300,206,330,218,318,236,240,238],'#584840']);
DD.push(...rep(7,i=>['l',50+i*13,150-i*2.4,54+i*13,176-i*1,.5,'#3a2e28',.2]),['l',40,163,146,150,.5,'#8a7460',.8],...rep(8,i=>['l',440+i*14,148-i*.6,442+i*14,180-i*.4,.5,'#33333c',.2]),['l',430,162,556,160,.5,'#70707c',.8],...rep(5,i=>['l',236+i*18,212,240+i*18,236,.5,'#3a2e28',.2]));
P.push(['e',492,160,11,10.4,'#c8c0b0'],['r',486,166,12,7,'#c8c0b0']);DD.push(['e',488,160,3,3.2,'#1a1014',0],['e',496,160,3,3.2,'#1a1014',0],['e',496,160,1.4,1.4,'#ff4d6d',1],['l',489,168,489,172,.5,'#1a1014',0],['l',492,168,492,172,.5,'#1a1014',0],['l',495,168,495,172,.5,'#1a1014',0]);
P.push(['r',236,74,112,36,GM1],['r',262,56,58,20,GM2],['r',280,42,22,15,GM3],['p',[196,88,208,34,220,88],GM2],['p',[372,92,383,46,394,92],GM2],['p',[124,112,132,70,140,112],GM3],
['l',291,42,291,14,1,GM4],['l',208,34,208,16,.8,GM4],['l',383,46,383,30,.8,GM4],['l',132,70,132,56,.7,GM4],['e',340,66,9,3.4,GM4],['l',340,66,340,74,1,GM3],['e',246,66,6,2.4,GM4],['l',246,66,246,74,.8,GM3],
['r',352,84,40,5,GM3],['r',156,100,42,4,GM3],['r',396,96,34,4,GM3]);
DD.push(['r',236,74,112,.6,'#9da0a8',.9],['r',262,56,58,.6,'#9da0a8',.9],['l',196,88,208,34,.5,'#7a7d86',.9],['l',372,92,383,46,.5,'#7a7d86',.9],...rep(6,i=>['l',284,44+i*2.2,298,44+i*2.2,.4,'#1c1e26',.2]));
vent(240,79,44,10,.72);vent(266,60,21,5,.8);vent(204,50,3,12,.6);vent(379,58,3,10,.6);vent(129,82,3,9,.5);
const muelle=(x0,y0,x1,y1)=>{P.push(['l',x0,y0,x1,y1,3.4,GM3]);const n=Math.round(Math.hypot(x1-x0,y1-y0)/7);for(let i=0;i<n;i++){const a=i/n,b=(i+1)/n;DD.push(['l',lerp(x0,x1,a),lerp(y0,y1,a)-1.4,lerp(x0,x1,b),lerp(y0,y1,b)+1.4,.4,'#70737c',.8])}for(let i=0;i<n;i+=3)DD.push(['r',lerp(x0,x1,i/n),lerp(y0,y1,i/n)-2.6,1.2,.9,'#ffd34d',1])};
muelle(70,206,6,232);muelle(150,228,128,268);muelle(404,236,430,270);muelle(590,200,660,214);muelle(96,120,30,96);
P.push(['l',404,98,446,60,1.6,GM3],['l',446,60,446,84,.7,GM4],['l',430,96,446,60,.7,GM3],['l',170,104,140,70,1.6,GM3],['l',140,70,140,90,.7,GM4],['r',443,84,6,5,'#6a584a'],['r',137,90,6,5,'#5c4c42']);
for(const[a,b,c,d]of[[150,128,236,104],[348,104,430,124],[300,200,420,214],[540,140,600,112]]){const n=8;for(let i=0;i<n;i++){const u=i/n,v=(i+1)/n;P.push(['l',lerp(a,c,u),lerp(b,d,u)+Math.sin(u*9)*2,lerp(a,c,v),lerp(b,d,v)+Math.sin(v*9)*2,1.3,'#5a5038'])}}
for(let i=0;i<7;i++){const a=i/6,x=lerp(590,628,a),y=lerp(140,66,a);P.push(['l',x-9,y,x+9,y-3,.8,GM3],['l',x-9,y,x-9,y+11,.7,GM3]);DD.push(['r',x+8,y-4.6,1.3,1,i%2?'#ff4d4d':ENG,1])}
P.push(['r',282,150,98,34,GM3,{rr:8}],['r',288,155,86,24,'#0c0a10',{rr:6}],['r',294,170,74,4,'#ff9a3c',{glow:1}],['r',300,160,62,9,'#3a2418',{rr:0}]);
DD.push(...rep(12,i=>['p',[286+i*7.6,151,289+i*7.6,151,287+i*7.6,154.6,284+i*7.6,154.6],'#c9a227',.85]),...rep(12,i=>['p',[286+i*7.6,180,289+i*7.6,180,287+i*7.6,183.4,284+i*7.6,183.4],'#c9a227',.85]),...rep(9,i=>['r',304+i*6.4,162+((i*7)%5),1.6,1.2,'#ffd99a',.9]),['l',288,156,374,156,.4,'#5ce1ff',.9]);
for(let i=0;i<260;i++){const x=20+rnd()*680,y=30+rnd()*230;if(dentro(x,y,.3)&&fbm(x*.03,y*.03+2)>.5)DD.push(['r',x,y,1.2,.9,rnd()<.14?'#ff6a5a':rnd()<.3?'#fff0c0':ENG,1])}
echa();
const cz=CINE.girar(raster(Math.ceil(36*.3)+1,Math.ceil(33*.3)+1,SC(CAZA(),.3)),-Math.PI/2);for(const[x,y]of[[20,214],[44,202],[120,250],[412,250],[430,262],[628,196],[650,206],[40,96]])L.img(cz,x,y);
L.luz([[331,170,120,1],[292,84,110,.7],[100,160,70,.4],[492,160,60,.4]],.5,{ap:1.1});
return{im:L.fin(),ancho:Lw,focos:[[208,18],[383,32]],baliza:[291,12],hangar:[331,170]}};

D.hangar=(nave,caza)=>{const s=10,yW=40,xB=598,L=new Lam(FW,FH),rnd=azar(5),mS=chapa('#2b2f39',{pw:40,ph:40,s:6,rem:1,oxi:.35}),mW=chapa('#323744',{pw:50,ph:44,s:9,rem:2,oxi:.4}),rY=rampa('#c9a227'),rB=rampa('#b8bcc8');
L.rect(0,yW,xB,FH-yW,(X,Y,i,j)=>mS(X,Y,i,j));L.rect(0,0,xB+8,yW,(X,Y,i,j)=>mW(X,Y,i,j,-.04));
const cx=300,cy=152,gast=(X,Y)=>fbm(X*.09,Y*.09)>.36;
L.rect(120,56,360,200,(X,Y,i,j)=>{const ex=Math.min(Math.abs(X-150),Math.abs(X-450)),ey=Math.min(Math.abs(Y-62),Math.abs(Y-244)),den=X>148&&X<452&&Y>60&&Y<246;
if(den&&((ex<1.4&&(Y%12<8))||(ey<1.4&&(X%12<8)))&&gast(X,Y))return q(rY,.5,i,j);if(Math.abs(Y-cy)<.8&&X%16<9&&gast(X,Y))return q(rB,.4,i,j);return null});
L.rect(xB-12,yW,12,FH-yW,(X,Y,i,j)=>((X+Y)%10<5)?(gast(X,Y)?q(rY,.5,i,j):null):[20,20,24]);
L.rect(0,yW,xB,5,(X,Y,i,j)=>((X+Y)%10<5&&gast(X,Y))?q(rY,.42,i,j):null);
L.osc(0,yW,xB,FH,(X,Y)=>{const v=fbm(X*.03+2,Y*.03);return v>.62?(v-.62)*6:0},.7);L.selip(150,cy,60,46,.7,.7);
let P=[],DD=[];const echa=()=>{L.piezas([...P,...DT(DD)]);P=[];DD=[]};
P.push(['r',0,2,xB+8,4,'#5a5038',{rr:0}],['r',0,8,xB+8,2.4,'#3c4a5c',{rr:0}],['r',0,yW-3,xB+8,3.4,'#3e4354',{rr:0}],['r',236,10,150,20,GM3],['r',240,13,142,13,'#3a2a14',{rr:0}]);
for(let x=0;x<xB;x+=100)P.push(['r',x-2,0,4,yW,'#3e4354',{rr:0}]);
for(const x of[90,520]){P.push(['r',x-8,yW-23,16,23,'#3e4354',{rr:1}],['r',x-6,yW-21,12,21,'#14161c',{rr:0}],['r',x-3,yW-27,6,2.6,'#ff3a3a',{glow:1}]);DD.push(['l',x,yW-21,x,yW,.5,'#07080c',0])}
for(let i=0;i<5;i++)P.push(['r',420+i*9,yW-19,8,19,i%2?'#3a4a5a':'#42526a']);
DD.push(...rep(18,i=>['r',243+i*7.8,15,5.6,9,i%5===2?'#5a4a2a':'#ffb35a',.9+(i%3)*.03]),['r',236,10,150,.6,'#9da0a8',1],...rep(5,i=>['r',421+i*9,yW-15,6,.5,'#1c1e26',.2]),...rep(3,i=>['e',268+i*40,22,2,2.6,'#2a1a10',.2]));
const cajaT=(x,y,m,c='#9a6c40')=>{const w=m*s;P.push(['r',x-w/2,y-w*1.3,w,w*.62,tono(c,.06),{rr:.4}],['r',x-w/2,y-w*.7,w,w*.7,c,{rr:.4}]);DD.push(['l',x-w/2+1,y-w*.6,x+w/2-1,y-1,.5,tono(c,-.16),.2],['l',x+w/2-1,y-w*.6,x-w/2+1,y-1,.5,tono(c,-.16),.2],['r',x-w/2,y-w*.7,w,.5,tono(c,.2),1]);return[x,y,w]};
const bidon=(x,y,c='#6a3a2a')=>{P.push(['r',x-3,y-9,6,9,c,{rr:1}],['e',x,y-9,3,1.3,tono(c,.1)]);DD.push(['r',x-3,y-6,6,.5,tono(c,-.14),.2],['r',x-3,y-3,6,.5,tono(c,-.14),.2])};
const SOM=[];for(const[x,y,m,c]of[[30,236,1.3],[44,236,1.1,'#8a6238'],[36,226,1,'#a0744a'],[58,244,1.2],[30,250,1.4,'#8a6238'],[560,62,1.2],[572,64,1,'#a0744a'],[548,70,1.3,'#8a6238'],[200,264,1,'#8a6238'],[214,262,1.1]])SOM.push(cajaT(x,y,m,c));
for(const[x,y]of[[70,60],[78,62],[86,60],[74,68],[500,250],[508,252]])bidon(x,y);
P.push(['r',14,48,24,34,'#3a4a5a',{rr:8}],['r',42,48,24,34,'#42526a',{rr:8}],['r',18,62,16,3,'#c9a227',{rr:0}],['r',46,62,16,3,'#c9a227',{rr:0}],['e',26,48,12,3.4,'#5a6a7e'],['e',54,48,12,3.4,'#62728a']);
{let px=56,py=80;for(let i=1;i<=14;i++){const a=i/14,x=lerp(56,196,a)+Math.sin(a*7)*9,y=lerp(80,112,a)+Math.sin(a*5+1)*7;P.push(['l',px,py,x,y,1.5,'#1c1c22']);px=x;py=y}}
echa();
const nx=cx-nave.width/2,ny=cy-nave.height/2;L.selip(cx+5,cy+9,nave.width*.5,nave.height*.5,1.2,.5);
L.img(nave,nx,ny);
const yA=ny+nave.height*.16,yB2=ny+nave.height*.84;
for(const[x,arr]of[[cx-nave.width*.24,1],[cx+nave.width*.2,1],[cx-nave.width*.24,0],[cx+nave.width*.2,0]]){const y0=arr?yW+2:FH-6,y1=arr?yA:yB2;P.push(['r',x-3,Math.min(y0,y1),6,Math.abs(y1-y0),GM3,{rr:0}],['r',x-7,y1-(arr?0:5),14,5,'#c9a227',{rr:1}],['r',x-5,arr?yW:FH-10,10,6,GM2]);DD.push(['r',x-3,Math.min(y0,y1),1,Math.abs(y1-y0),'#6a6d76',.9],...rep(Math.floor(Math.abs(y1-y0)/6),i=>['l',x-3,Math.min(y0,y1)+i*6,x+3,Math.min(y0,y1)+i*6+4,.4,'#1c1e26',.2]))}
const xE=cx+nave.width*.02,yE=ny+nave.height-6;P.push(['p',[xE-7,yE,xE+7,yE,xE+9,yE+16,xE-9,yE+16],GM2],['r',xE-6,yE-3,12,4,'#0c0a10',{rr:0}]);DD.push(...rep(5,i=>['l',xE-7-i*.4,yE+2+i*3,xE+7+i*.4,yE+2+i*3,.5,'#70737c',.8]),['r',xE-6,yE-3,12,.5,'#ffb35a',1]);
SOM.push(cajaT(xE-22,yE+22,1.2),cajaT(xE+24,yE+24,1.1,'#8a6238'));
echa();L.selip(96,150,30,26,1,.6);L.img(caza,96-caza.width/2,146-caza.height/2);
P.push(['r',470,96,18,11,'#c9a227',{rr:2}],['r',486,99,9,2,GM2],['r',486,104,9,2,GM2],['e',474,108,2.6,2.6,'#14141a'],['e',484,108,2.6,2.6,'#14141a'],['r',473,91,6,6,'#2a2c34']);
for(const[x,y,w]of SOM)L.selip(x+1,y+.6,w*.7,w*.2);
echa();
L.luz([[300,152,170,.7,FRI],[176,150,120,1],[440,150,120,1],[xB+20,150,150,.7,FRI],[311,22,70,.8],[90,yW-24,26,.7,ROJ],[520,yW-24,26,.7,ROJ]],.42,{ap:1});
const Fg=new Lam(FW,FH);Fg.piezas([['r',166,-4,20,290,'#16181e',{rr:0}],['r',430,-4,20,290,'#16181e',{rr:0}],['r',160,140,32,20,'#22252e'],['r',424,140,32,20,'#22252e'],['e',176,150,6,6,'#ffe9a8',{glow:1}],['e',440,150,6,6,'#ffe9a8',{glow:1}],
...DT([...rep(30,i=>['l',166,i*10,186,i*10+8,.6,'#2c303a',.7]),...rep(30,i=>['l',430,i*10+8,450,i*10,.6,'#2c303a',.7]),['r',166,-4,1,290,'#3a3f4c',.9],['r',430,-4,1,290,'#3a3f4c',.9],...rep(4,i=>['p',[162+i*8,141,166+i*8,141,163+i*8,146,159+i*8,146],'#c9a227',.8]),...rep(4,i=>['p',[426+i*8,141,430+i*8,141,427+i*8,146,423+i*8,146],'#c9a227',.8])])]);
return{im:L.fin(),fg:Fg.fin(),s,k:.5,xB,yW,escotilla:[xE,yE+16],trip:[[xE-21,yE+17],[xE+25,yE+19]],carril:[262,271],focos:[[176,150],[440,150]]}};

D.intercom=()=>{const L=new Lam(FW,FH),mW=chapa('#2d313e',{pw:320,ph:300,s:14,rem:1,oxi:.6});
L.rect(0,0,FW,FH,(X,Y,i,j)=>mW(X+60,Y+30,i,j));const P=[],DD=[];
P.push(['r',0,-4,FW,16,'#5a5038',{rr:0}],['r',140,12,360,254,GM3,{rr:6}],['r',154,26,332,182,GM2,{rr:4}],['r',168,38,304,158,'#120809',{rr:2}],
['r',162,220,120,36,'#22242c',{rr:3}],['e',420,238,11,11,'#3a1a1e'],['e',420,238,8,8,'#ff4d6d',{glow:1}],['e',454,238,11,11,'#3a3018'],['e',454,238,8,8,'#ffd34d',{glow:1}],['r',300,224,92,28,'#2a2c34',{rr:2}],
['r',306,264,28,20,'#1c1c22',{rr:0}],['r',30,60,74,150,'#22242c',{rr:3}],['r',540,70,70,120,'#22242c',{rr:3}],['r',556,206,38,50,'#a02a2a',{rr:8}]);
DD.push(['r',140,12,360,1,'#6a6d76',1],['r',154,26,332,1,'#2a2c34',.2],...rep(9,i=>['l',170+i*12,226,170+i*12,250,2.4,'#0c0a0e',.1]),...[[148,20],[492,20],[148,258],[492,258]].flatMap(([x,y])=>[['e',x,y,3,3,'#9da0a8',.9],['l',x-2,y-2,x+2,y+2,.6,'#35373f',.2]]),
['r',306,229,60,1.4,'#5ce1ff',1],['r',306,235,80,1.4,'#2a7a94',1],['r',306,241,44,1.4,'#2a7a94',1],...rep(14,i=>['l',38,70+i*10,96,70+i*10,2,'#0c0a0e',.15]),...rep(11,i=>['l',548,80+i*10,602,80+i*10,2,'#0c0a0e',.15]),['r',562,224,26,14,'#e8e0d0',.8],['r',0,-4,FW,1.4,'#8a7c58',1]);
L.piezas([...P,...DT(DD)]);
texto(L,'INTERCOM · DECK 3',170,22,7,'#9aa2b8',.6);texto(L,'CHANNEL 1',303,262,6,'#5a6480',.7);
L.luz([[320,118,260,.8,ROJ]],.4,{ap:1});
return{im:L.fin(),pant:[168,38,304,158]}};

D.compuerta=()=>{const s=64,yS=236,x0=150,x1=490,y0=30,L=new Lam(FW,FH),mW=chapa('#2d313e',{pw:76,ph:86,s:21,rem:2,oxi:.6}),mF=rejilla('#252830',{pw:56,ph:8});
L.rect(0,0,FW,yS,(X,Y,i,j)=>X>x0&&X<x1&&Y>y0?null:mW(X,Y,i,j));
L.rect(0,yS,FW,FH-yS,(X,Y,i,j)=>mF(X+(X-320)*(Y-yS)*.012,30*Math.log(1+(Y-yS)/9),i,j,(Y-yS)/42*.1));
L.sdeg(0,yS-30,FW,30,'aba',.5).sdeg(0,yS,FW,7,'arr',.9);
const P=[],DD=[];
P.push(['r',x0-34,y0-26,34,yS-y0+26,GM2,{rr:0}],['r',x1,y0-26,34,yS-y0+26,GM2,{rr:0}],['r',x0-34,y0-34,x1-x0+68,34,GM2,{rr:0}],['r',x0-6,y0,6,yS-y0,GM3,{rr:0}],['r',x1,y0,6,yS-y0,GM3,{rr:0}],['r',296,y0-28,48,20,'#3a1416',{rr:3}],['r',304,y0-24,32,12,'#ff3a3a',{glow:1}],
['r',40,86,64,96,'#2e3546',{rr:2}],['r',47,94,50,26,'#121a26',{rr:0}],['r',62,134,8,36,GM3,{rr:0}],['l',66,150,84,128,3,'#8a2c2c'],['e',85,127,5,5,'#c84040'],['r',0,22,x0-34,9,'#5a5038',{rr:0}],['r',x1+34,22,FW,9,'#5a5038',{rr:0}],['r',0,36,x0-34,4,'#3c4a5c',{rr:0}],['r',x1+34,36,FW,4,'#3c4a5c',{rr:0}],
...U.caja(566,yS+6,s,1.0),...U.caja(612,yS+8,s,.8,'#8a6238'),...U.caja(574,yS+6-52,s,.76,'#a0744a'),...U.barril(22,yS+8,s,'#5e4028'));
DD.push(...rep(22,i=>['p',[x0-30+i*19,y0-32,x0-22+i*19,y0-32,x0-32+i*19,y0-8,x0-40+i*19,y0-8],'#c9a227',.85]),...rep(11,i=>['p',[x0-32,y0+i*20,x0-8,y0+12+i*20,x0-8,y0+20+i*20,x0-32,y0+8+i*20],'#c9a227',.8]),...rep(11,i=>['p',[x1+8,y0+12+i*20,x1+32,y0+i*20,x1+32,y0+8+i*20,x1+8,y0+20+i*20],'#c9a227',.8]),
['r',x0-34,y0-34,x1-x0+68,1,'#7a7d86',1],['r',52,98,12,1.4,'#5ce1ff',1],['r',52,103,30,1.4,'#2a7a94',1],['r',52,108,20,1.4,'#2a7a94',1],['r',52,113,26,1.4,'#2a7a94',1],['e',58,128,2.4,2.4,'#ff4d4d',1],['r',40,86,64,1,'#5a6480',1],['r',0,yS,FW,1,'#565b6c',1]);
L.piezas([...P,...DT(DD)]);texto(L,'HOLD ▸',516,84,8,'#c9a227',.5);texto(L,'EMERGENCY LOCKDOWN',36,80,5,'#9aa2b8',.55);
L.selip(590,yS+8,60,6).selip(22,yS+9,24,4);
L.luz([[320,y0-18,170,.9,ROJ],[70,110,70,.5,FRI]],.36,{ap:1});
const Hw=x1-x0,Hh=yS-y0,Hj=new Lam(Hw,Hh),mH=chapa('#3c4150',{pw:68,ph:70,s:31,rem:2,oxi:.5});Hj.rect(0,0,Hw,Hh,(X,Y,i,j)=>mH(X,Y,i,j));
Hj.piezas([['r',0,Hh-34,Hw,34,'#2a2e38',{rr:0}],['r',0,0,Hw,10,'#2a2e38',{rr:0}],['r',136,66,68,38,'#2a2e38',{rr:3}],['r',144,74,52,22,'#5a1a1a',{rr:2}],...rep(5,i=>['r',i*68+30,10,8,Hh-44,'#444a5a',{rr:0}]),
...DT([...rep(17,i=>['p',[4+i*21,Hh-30,14+i*21,Hh-30,4+i*21,Hh-4,-6+i*21,Hh-4],'#c9a227',.85]),['r',0,Hh-34,Hw,1,'#6a7080',1],['r',0,Hh-1.4,Hw,1.4,'#14161c',0],...rep(5,i=>['r',i*68+30,10,1,Hh-44,'#6a7088',.9]),['r',148,78,44,1.4,'#ff6a5a',.8]])]);
Hj.luz([[Hw/2,-10,200,.8,ROJ]],.4,{ap:1});
return{im:L.fin(),hoja:Hj.fin(),s,k:3.2,suelo:yS+14,x0,x1,y0,yS}};

D.bodega=()=>{const L=new Lam(FW,FH),mH=chapa('#30343f',{pw:92,ph:96,s:51,rem:2,oxi:.6}),mT=liso('#14161c',{gr:.3});
L.rect(0,0,FW,FH,(X,Y,i,j)=>{const k=1+(FH-Y)*.0011,u=320+(X-320)*k;return mH(u+40,Y*1.1,i,j,-.06)});
const P=[],DD=[];
P.push(['p',[178,-4,214,-4,196,290,150,290],GM2],['p',[426,-4,462,-4,490,290,444,290],GM2],['r',170,-6,300,26,GM2,{rr:0}],['r',296,2,48,14,'#3a1416',{rr:3}],['r',304,5,32,8,'#ff3a3a',{glow:1}],['p',[214,150,426,150,430,190,210,190],'#262a34']);
DD.push(...rep(13,i=>['p',[176+i*23,-4,186+i*23,-4,174+i*23,18,164+i*23,18],'#c9a227',.8]),...rep(14,i=>['p',[180-i*2.1,24+i*20,208-i*1.3,36+i*20,208-i*1.3,44+i*20,180-i*2.1,32+i*20],'#c9a227',.75]),...rep(14,i=>['p',[432+i*1.3,36+i*20,460+i*2.1,24+i*20,460+i*2.1,32+i*20,432+i*1.3,44+i*20],'#c9a227',.75]),
...rep(11,i=>['p',[216+i*20,154,226+i*20,154,216+i*20,186,206+i*20,186],'#c9a227',.6]));
L.piezas([...P,...DT(DD)]);
for(const[x,y,r]of[[270,84,16],[352,60,13],[330,118,18],[392,100,12],[254,128,11]]){L.selip(x+2,y+3,r,r*.8,1,.6);L.zona(x-r,y-r,x+r,y+r,(X,Y,i,j,d,a)=>{const e=Math.hypot(X-x+r*.3,Y-y+r*.3)/r;if(e<.5&&dith(i>>1,j>>1,.5-e)){d[a]=Math.min(255,d[a]+40);d[a+1]=Math.min(255,d[a+1]+30);d[a+2]=Math.min(255,d[a+2]+26)}})}
L.luz([[320,10,200,.9,ROJ],[196,140,60,.9,[255,150,60]],[444,140,60,.9,[255,150,60]],[320,20,90,.8,[255,150,60]]],.3,{ap:1});
const Fg=new Lam(FW,FH);Fg.piezas([['p',[-4,-4,112,-4,84,290,-4,290],'#0c0b12'],['p',[644,-4,528,-4,556,290,644,290],'#0c0b12'],['r',-4,-6,648,20,'#0c0b12',{rr:0}],['p',[112,14,128,14,98,290,84,290],'#16161e'],['p',[528,14,512,14,542,290,556,290],'#16161e'],
...DT([...rep(9,i=>['e',96-i*2.6,30+i*30,2,2,'#2a2c38',.9]),...rep(9,i=>['e',544+i*2.6,30+i*30,2,2,'#2a2c38',.9]),['l',128,14,98,290,.7,'#3a3040',.9],['l',512,14,542,290,.7,'#3a3040',.9]])]);
return{im:L.fin(),fg:Fg.fin(),rendijas:[[196,0,150,290],[444,0,490,290]]}};
})();
;
(()=>{
const{FW,FH,cl,lerp,ease,rep,azar,h2,ruido,figura,vContraluz,tinte,figTinte,girar,sn,pisa,U,D}=CINE;
const Y0=34,VM=.13,$=q=>document.querySelector(q);
function nota(fr,t0,dur,vol=.07,tipo='sine'){if(!AC||!BUS||!OPC.sonido)return;const o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime+t0;o.type=tipo;o.frequency.value=fr;
g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol*OPC.sonido*1.6,t+.02);g.gain.exponentialRampToValueAtTime(.0001,t+dur);o.connect(g);g.connect(BUS.sfx);g.connect(BUS.rev);o.start(t);o.stop(t+dur+.05)}
const motivo=(v=.07)=>{nota(1318.5,0,.9,v);nota(1760,.16,.9,v);nota(2637,.32,1.6,v)};
const golpe=(v=.2)=>{nota(70,0,.5,v,'triangle');nota(46,0,.7,v,'sine')};
const TC=['#0c3442','#17647a','#2fa6c4','#7fe4f8','#d8fbff'],TR=['#3a0a16','#7a1830','#c8324e','#ff6a84','#ffd0d8'],TA=['#101820','#1c2a34','#2a3c48','#3e5462','#5a7482'],
TV=['#0c3a1a','#1c7a3a','#3cc46a','#8af4a8','#dcffe4'],TB=['#0c1c4a','#1c3c9a','#3c6ce0','#8aa8ff','#dce6ff'],TF=['#12404a','#2a7c8c','#6ac8d4','#b4f0f4','#f0ffff'],TN=['#050508','#0a0a10','#12121a','#1a1a24','#262632'],TO=['#4a3408','#9a7214','#e0b030','#ffe07a','#fff6d0'];
const PALG={c:TC,r:TR,a:TA,v:TV,b:TB,f:TF,n:TN,o:TO};
function envolvente(Q){Q=[...Q].sort((a,b)=>a[0]-b[0]||a[1]-b[1]);const cr=(o,a,b)=>(a[0]-o[0])*(b[1]-o[1])-(a[1]-o[1])*(b[0]-o[0]),lo=[],up=[];
for(const p of Q){while(lo.length>1&&cr(lo[lo.length-2],lo[lo.length-1],p)<=0)lo.pop();lo.push(p)}for(const p of[...Q].reverse()){while(up.length>1&&cr(up[up.length-2],up[up.length-1],p)<=0)up.pop();up.push(p)}
return[...lo.slice(0,-1),...up.slice(0,-1)]}
function gema(g,cx,cy,rad,ang,o={}){const N=7,V=[],V2=[],top=[0,-1.35*rad,0],bot=[0,1.75*rad,0],Fc=[],Lz=[-.5,-.62,.6],big=rad>30;
for(let i=0;i<N;i++){const a=ang+i/N*6.283,a2=ang+(i+.5)/N*6.283;V.push([Math.cos(a)*rad,(i%2?-.1:.08)*rad,Math.sin(a)*rad]);V2.push([Math.cos(a2)*rad*.62,-.78*rad,Math.sin(a2)*rad*.62])}
const cara=(pts,i)=>{const c=[0,0,0];for(const q of pts){c[0]+=q[0]/pts.length;c[1]+=q[1]/pts.length;c[2]+=q[2]/pts.length}const l2=Math.hypot(...c)||1;Fc.push({p:pts,z:c[2],s:(c[0]*Lz[0]+c[1]*Lz[1]+c[2]*Lz[2])/l2,i})};
for(let i=0;i<N;i++){const a=V[i],b=V[(i+1)%N];
if(big){cara([a,b,V2[i]],i);cara([V2[i],V2[(i+1)%N],b],i);cara([V2[i],V2[(i+1)%N],top],i)}else cara([a,b,top],i);
cara([a,b,bot],i)}
Fc.sort((a,b)=>a.z-b.z);const enc=o.enc??1;
for(const q of Fc){const front=q.z>0,pc=o.caras&&o.caras[q.i],roja=!pc&&q.i===(o.roja??0)&&o.rojaOn!==0,pal=pc?PALG[pc]:roja?TR:enc>.5?TC:TA;let k=Math.round(cl(.5+q.s*.75)*3)+(front?1:0);k=cl(k,0,4);
g.globalAlpha=front?.94:.5;g.fillStyle=pal[front?k:Math.max(0,k-2)];g.beginPath();q.p.forEach((v,n)=>n?g.lineTo(cx+v[0],cy+v[1]):g.moveTo(cx+v[0],cy+v[1]));g.closePath();g.fill();
if(front){g.globalAlpha=.55;g.strokeStyle=roja?'#ffb0bc':enc>.5?'#c8f6ff':'#5a7482';g.lineWidth=Math.max(.34,rad/90);g.stroke()}}
g.globalAlpha=1;
if(rad>5){const Hh=[];for(const v of[top,...V,...(big?V2:[]),bot])Hh.push([cx+v[0],cy+v[1]]);const hull=envolvente(Hh);g.strokeStyle='#0f0e16';g.lineWidth=Math.max(.67,rad/60);g.beginPath();hull.forEach(([X,Y],i)=>i?g.lineTo(X,Y):g.moveTo(X,Y));g.closePath();g.stroke()}
if(o.grietas>0){const G=[[[-.1,-1.2],[.05,-.7],[-.12,-.2],[.08,.3],[-.05,.9],[.04,1.5]],[[.3,-.6],[.18,-.1],[.34,.4],[.2,.9]],[[-.42,-.3],[-.28,.2],[-.4,.7],[-.2,1.1]],[[-.12,-.2],[-.4,0]],[[.08,.3],[.38,.5]]];
g.lineCap='round';for(const[k,L2]of G.entries()){const av=cl(o.grietas*G.length-k)*(L2.length-1);if(av<=0)continue;for(const[w,c]of[[Math.max(1.2,rad/26),'#05060a'],[Math.max(.4,rad/90),'#eafcff']]){g.strokeStyle=c;g.lineWidth=w;g.beginPath();
L2.forEach(([X,Y],i)=>{if(i>av+1)return;const u=i>av?av-(i-1):1,px=i?L2[i-1]:L2[0],x2=cx+(px[0]+(X-px[0])*u)*rad,y2=cy+(px[1]+(Y-px[1])*u)*rad;i?g.lineTo(x2,y2):g.moveTo(x2,y2)});g.stroke()}}}
if(o.mapa){const pts=[[-.3,-.5,.1],[.2,-.2,-.3],[-.1,.2,.3],[.35,.5,.1],[-.35,.7,-.2],[.05,.95,.2],[.3,-.6,.2],[-.2,-.1,-.3]].map(([X,Y,Z])=>{const c=Math.cos(ang*.6),s2=Math.sin(ang*.6);return[cx+(X*c-Z*s2)*rad,cy+Y*rad]});
g.globalAlpha=.75*o.mapa;g.strokeStyle='#eafcff';g.lineWidth=.5;g.beginPath();pts.slice(0,6).forEach(([X,Y],i)=>i?g.lineTo(X,Y):g.moveTo(X,Y));g.moveTo(pts[6][0],pts[6][1]);g.lineTo(pts[1][0],pts[1][1]);g.lineTo(pts[7][0],pts[7][1]);g.stroke();g.fillStyle='#ffffff';for(const[X,Y]of pts)g.fillRect(X-.67,Y-.67,1.34,1.34);g.globalAlpha=1}}
function cinematicaA1(cb,opc={}){
audio();if(AC&&AC.state==='running')planificar(AC.currentTime+6.5);const cap=P.cap.id,CAP=CAPITANES[cap],fem=!!CAP.fem,TR0=P.trip[0]||{id:'brask',n:TRIPS.brask.n},TR1=P.trip[1]||TR0,tA=TR0.id,tB=TR1.id,vozT=id=>['rook','ondo','ixa','brask'].includes(id)?id:'brask';
const[c,x]=cv2(W,H);c.className='cine-trans';JUEGO.appendChild(c);const escPrev=escena;escena='transicion';
const[F,f]=cv2(FW,FH),[L,l]=cv2(FW,FH);
const btn=document.createElement('button');btn.className='sec saltar-cine';btn.textContent='Skip ▸';if(opc.barra)btn.style.top='calc(1.2cqw + 40px)';JUEGO.appendChild(btn);
const cartel=tx=>{x.fillStyle='#000';x.fillRect(0,0,W,H);x.textAlign='center';x.font='8px Silkscreen';x.fillStyle='#4a5260';x.fillText(tx,W/2,H/2)};cartel('');
const A={},nec=(k,fn)=>A[k]||(A[k]=fn());
const ARTE={cap:n=>SOB(capArte2(cap,n,undefined,'base')),pir:n=>SOB(ENE_PIR(n)),pirN:n=>SOB(pirSin(n)),ojo:n=>SOB(ENE_OJO(n)),triA:n=>artTrip2(tA,n),triB:n=>artTrip2(tB,n),
pirBaja:n=>SOB([...pirSin(n),...JAR(9,26)]),
pirAlza:n=>SOB([...sinBrazo(pirSin(n)),...BRAZO_ALZA(P_CAM,P_PIEL)]),
ojoBaja:n=>SOB([...ENE_OJO(n),...JARO(18,52)]),
ojoAlza:n=>SOB([...sinBrazo(ENE_OJO(n)),['p',[18.4,30,25.6,30,22.4,16,16,17.2],'#8a2030'],...JARO(15.2,6.4),['e',19.2,16,3,3,P_PIEL]]),
ojoEsp:n=>{const O=ENE_OJO(n).filter(p=>!(p[p.length-1]&&p[p.length-1].glow)),es=k=>p=>(p[p.length-1]||{}).k===k;
return SOB([...O.filter(p=>!es('tricornio')(p)),['p',[20.8,27,46.6,27,47.6,48,20,48],'#241a26'],['p',[18.4,47,48.6,47,53,65,14,65],'#241a26'],['r',20,44.4,27.6,3.8,BELT],['e',34.8,18.6,7.8,8.6,'#2a1a20'],
...DT([['l',34,28,34,62,.6,'#140c10',.2],['l',26,28,23,62,.6,'#3a2a30',.8]]),...O.filter(es('tricornio')),...JARO(18,52)])},
capCoge:n=>SOB([...sinPieza(capArte2(cap,n,undefined,'base'),'brazoAtras','pistola','manoAtras'),
['p',[20.8,14.6,24,15,34.2,16.4,34.2,19.4,22.4,18.8],MANGA],['r',33.2,16.2,1,3.4,AU,{t:.8}],['e',35.4,17.9,1.6,1.5,PIEL]]),
capCara:n=>SOB(capArte2(cap,n,undefined,'base')),
guardia:n=>[...SOB(ENE_PIR(n)),['l',11,28.2,11,30.2,.6,'#5a4a3a'],['r',9.3,30,3.6,4.6,'#3a3030'],['r',10,30.8,2.2,3,'#ffd34d',{glow:1}]]};

const mC=mapaCap(cap),MANGA=mC[K_ABR2]||K_ABR2,PIEL=mC[K_PIEL]||K_PIEL;
const pirSin=n=>ENE_PIR(n).filter(p=>(p[p.length-1]||{}).k!=='arma');
const sinBrazo=Q=>sinPieza(Q,'brazoDelante');
const BRAZO_ALZA=(manga,piel)=>[['p',[9.2,15,12.8,15,11.2,8,8,8.6],manga],...JAR(7.6,3.2),['e',9.6,8,1.5,1.5,piel]];
const JAR=(X,Y)=>[['r',X,Y,3.8,4.4,'#b8a880'],['r',X-1,Y+1,1.2,2.4,'#8a7858'],['r',X,Y,3.8,.9,'#f4ecd8',{n:1,t:1}]];
const JARO=(X,Y)=>[['r',X,Y,8,9.4,'#b8a880'],['r',X-2.4,Y+2,2.6,5,'#8a7858'],['r',X,Y,8,1.8,'#f4ecd8',{n:1,t:1}],['r',X,Y+6.4,8,.8,'#8a7858',{n:1,t:.3}]];
const DIM={capCoge:[40,CH2,FIG2[2]],cap:FIG2,pirBaja:FIG2,pirAlza:FIG2,ojoBaja:FIG2_OJO,ojoAlza:FIG2_OJO,ojoEsp:FIG2_OJO,pir:FIG2,pirN:FIG2,guardia:FIG2,ojo:FIG2_OJO,triA:FIG2,triB:FIG2};
const VAR=[null,{'#c8324e':'#2a6a8a','#a8283e':'#1e4e6a','#7a5034':'#4a4a5a'},{'#c8324e':'#3a7a4a','#a8283e':'#2a5a36','#d49a6a':'#a8704a','#3a2418':'#1a1210','#7a5034':'#6a3a2a'},{'#c8324e':'#c8a040','#a8283e':'#a07a2a','#3a2418':'#8a8a90','#3a2c44':'#4a3a2a'},
{'#c8324e':'#6a3a7a','#a8283e':'#4e2a5c','#d49a6a':'#e0b088','#7a5034':'#2a3a4a','#3a2418':'#6a3a1c'},{'#c8324e':'#8a8a94','#a8283e':'#6a6a74','#d49a6a':'#8a5a3a','#7a5034':'#7a2a2a','#3a2c44':'#2a2a30'}];
const pirV=(pose,k,v)=>nec(pose+'#'+v+'@'+k,()=>{const m=VAR[v%VAR.length],base=n=>{let Q=pirSin(n);if(v%3===2)Q=sinPieza(Q,'barba');if(pose==='pirAlza')Q=[...sinBrazo(Q),...BRAZO_ALZA(P_CAM,P_PIEL)];else Q=[...Q,...JAR(9,26)];return SOB(m?RE(Q,m):Q)};
return[0,1].map(i=>figura(base(i),FIG2[0],FIG2[1],k,FIG2[2]))});
const fg=(n,k)=>nec(n+'@'+k,()=>[0,1].map(i=>figura(ARTE[n](i),DIM[n][0],DIM[n][1],k,DIM[n][2])));
const est=Array.from({length:300},()=>({x:Math.random()*FW,y:Math.random()*FH,z:.3+Math.random()*1.4,p:Math.random()*9}));
const estrellas=(t,v,x0=0,y0=0,w=FW,h=FH,n=300)=>{for(let i=0;i<n;i++){const s=est[i],X=x0+((s.x-t*v*s.z)%w+w)%w,Y=y0+s.y%h,tw=Math.sin(t*1.7+s.p)>.93;f.fillStyle=s.z>1.3||tw?'#dfe4f3':s.z>.8?'#6a76a0':'#2e3452';const d=s.z>1.45?.67:.34;f.fillRect(sn(X),sn(Y),d,d)}};
function luz(osc,luces){if(opc.sinLuz)return;l.clearRect(0,0,FW,FH);l.globalCompositeOperation='source-over';l.fillStyle=`rgba(4,5,10,${osc})`;l.fillRect(0,0,FW,FH);l.globalCompositeOperation='destination-out';
for(const q of luces){if(!(q.r>0)||q.f===0)continue;const g=l.createRadialGradient(q.x,q.y,0,q.x,q.y,q.r);g.addColorStop(0,`rgba(0,0,0,${q.f??1})`);g.addColorStop(1,'rgba(0,0,0,0)');l.fillStyle=g;l.fillRect(q.x-q.r,q.y-q.r,q.r*2,q.r*2)}
l.globalCompositeOperation='source-over';f.drawImage(L,0,0);f.save();f.globalCompositeOperation='lighter';
for(const q of luces)if(q.col&&q.r>0){const g=f.createRadialGradient(q.x,q.y,0,q.x,q.y,q.r*.8);g.addColorStop(0,q.col);g.addColorStop(1,'rgba(0,0,0,0)');f.globalAlpha=q.a??.35;f.fillStyle=g;f.fillRect(q.x-q.r,q.y-q.r,q.r*2,q.r*2)}f.restore()}
const cono=(ox,oy,a,ab,Lg,col)=>{f.fillStyle=col;f.beginPath();f.moveTo(ox,oy);f.lineTo(ox+Math.cos(a-ab)*Lg,oy+Math.sin(a-ab)*Lg);f.lineTo(ox+Math.cos(a+ab)*Lg,oy+Math.sin(a+ab)*Lg);f.fill()};
const suma=fn=>{f.save();f.globalCompositeOperation='lighter';fn();f.restore()};
const halo=(X,Y,r,col,a=1)=>{if(!(r>0))return;const g=f.createRadialGradient(X,Y,0,X,Y,r);g.addColorStop(0,col);g.addColorStop(1,'rgba(0,0,0,0)');f.globalAlpha=a;f.fillStyle=g;f.fillRect(X-r,Y-r,r*2,r*2);f.globalAlpha=1};
const paso=(t,v)=>(t*v|0)%2;let pasoT=0,MUDO=0;const pasos=(t,cada,vol)=>{if(!MUDO&&t-pasoT>cada||t<pasoT){pasoT=t;if(AC&&BUS&&OPC.sonido)PASO.metal(BUS.sfx,AC.currentTime+.01,vol)}};
const alarma={on:0,ult:-9};const sonarAlarma=t=>{if(alarma.on&&(t-alarma.ult>1.1||t<alarma.ult)){alarma.ult=t;sfx('alarma')}};
const luzAlarma=(t,cx,cy,k=1)=>{const a=t*3.2;cono(cx,cy,a,.35,800,`rgba(255,40,30,${.12*k})`);cono(cx,cy,a+Math.PI,.35,800,`rgba(255,40,30,${.07*k})`);f.fillStyle=`rgba(255,30,30,${(.05+Math.max(0,Math.sin(t*6.4))*.1)*k})`;f.fillRect(0,0,FW,FH)};
const polvo=Array.from({length:70},(_,i)=>({x:h2(i,1)*FW,y:h2(i,2)*FH,v:.5+h2(i,3),p:h2(i,4)*9}));
const motas=(t,col='255,230,190',n=70,a=.5)=>{for(let i=0;i<n;i++){const p=polvo[i],X=((p.x+t*4*p.v+Math.sin(t*.6+p.p)*6)%FW+FW)%FW,Y=((p.y-t*2.4*p.v)%FH+FH)%FH,b=.5+.5*Math.sin(t*1.3+p.p);f.fillStyle=`rgba(${col},${a*b*p.v*.6})`;f.fillRect(sn(X),sn(Y),p.v>1.2?.67:.34,p.v>1.2?.67:.34)}};
let sacude=0;const disp={on:0},comp={on:0};
const gira90=(im,izq)=>{const[c2,g]=cv2(im.height,im.width);if(izq){g.translate(0,im.width);g.rotate(-Math.PI/2)}else{g.translate(im.height,0);g.rotate(Math.PI/2)}g.drawImage(im,0,0);return c2};
const PLANOS=[];
PLANOS[0]={n:'P01 · Cartón de título',dur:4.6,musica:0,ton:[[.7,()=>motivo(.03)],[1.6,()=>motivo(.05)]],
dib(t){f.fillStyle='#000';f.fillRect(0,0,FW,FH);const cx=FW/2,cy=92,lat=Math.max(0,Math.sin((t-.5)*3.5))*(t>.5&&t<2.3?1:0),vivo=t<4.1?1:1-(t-4.1)/.4,ap=ease(t/.5);
suma(()=>{halo(cx,cy,24+lat*34,`rgba(92,225,255,${(.3+lat*.6)*vivo*ap})`);halo(cx,cy,90+lat*60,`rgba(40,120,160,${.16*vivo*ap*(.4+lat)})`);
f.fillStyle=`rgba(160,240,255,${.5*lat*vivo})`;f.fillRect(cx-30*lat,cy-.17,60*lat,.34);f.fillRect(cx-.17,cy-16*lat,.34,32*lat)});
f.fillStyle=`rgba(225,250,255,${vivo*ap})`;f.fillRect(cx-.67,cy-.67,1.34,1.34);
motas(t,'120,220,255',30,.35*vivo);
const a=ease((t-1.4)/.7)*(1-ease((t-3.4)/.6));f.globalAlpha=a;f.textAlign='center';f.font='7px Silkscreen';f.fillStyle='#6cc8dc';f.fillText('P R O L O G U E',cx,148);
f.fillStyle='#2a5a6a';f.fillRect(cx-70,154,140,.34);f.font='26px "Jersey 10"';f.fillStyle='#e8eef2';f.fillText('Escape from Port Grapple',cx,178);f.globalAlpha=1}};
PLANOS[1]={n:'P02 · Puerto Garfio',dur:8.4,voz:['narr1',.6,'voz'],musica:1,son:[[4.7,'caza']],
pre(){nec('garfio',D.garfio);nec('bgEsp',()=>fondo('espacio'));nec('cazP',()=>gira90(raster(Math.ceil(36*.5)+1,Math.ceil(33*.5)+1,SC(CAZA(),.5)),1));
nec('cazG',()=>gira90(tinte(raster(36*6,33*6,SCN(CAZA('#3a7a72',1),6)),'#06060b',.62),1));
nec('rocas',()=>Array.from({length:14},(_,i)=>({x:h2(i,31)*900,y:h2(i,32)*FH,r:1+h2(i,33)*3.4,v:9+h2(i,34)*26})))},
dib(t){const d=A.garfio,pan=t*7,gx=-10-pan;f.drawImage(A.bgEsp,pan*.25,40,FW,FH,0,0,FW,FH);estrellas(t,2.2);
suma(()=>d.focos.forEach(([X,Y],i)=>{const a=Math.sin(t*.5+i*1.7)*.7-1.57+(i?.5:-.5);cono(gx+X,Y,a,.1,460,'rgba(255,236,170,.07)');cono(gx+X,Y,a,.035,460,'rgba(255,240,190,.1)')}));
f.drawImage(d.im,gx,0);
suma(()=>{halo(gx+d.hangar[0],d.hangar[1],60+Math.sin(t*2)*3,'rgba(255,150,60,.3)');d.focos.forEach(([X,Y])=>halo(gx+X,Y,9,'rgba(255,240,190,.7)'));if((t*1.6|0)%2)halo(gx+d.baliza[0],d.baliza[1],12,'rgba(255,60,60,.9)')});
if((t*1.6|0)%2){f.fillStyle='#ff5a5a';f.fillRect(gx+d.baliza[0]-.67,d.baliza[1]-.67,1.34,1.34)}
for(let i=0;i<3;i++){const q2=((t*.05+i*.37)%1),X=gx+d.hangar[0]+(i%2?1:-1)*q2*260,Y=d.hangar[1]+18+q2*(40+i*14);f.fillStyle=i%2?'#ffd99a':'#9fd8ff';f.fillRect(sn(X),sn(Y),.67,.67);f.fillStyle='rgba(255,180,90,.5)';f.fillRect(sn(X-(i%2?2:-2)),sn(Y),.67,.34)}
const px=-30+t*46,py=238+Math.sin(t)*3;f.drawImage(A.cazP,sn(px),sn(py));f.fillStyle='rgba(127,216,255,.8)';f.fillRect(sn(px-4),sn(py+8),4,.67);
for(const r of A.rocas){const X=((r.x-t*r.v)%900+900)%900-130;f.fillStyle='#0b0a10';f.beginPath();f.ellipse(sn(X),sn(r.y),r.r,r.r*.7,0,0,6.283);f.fill()}
const k=(t-4.7)/1.1;if(k>0&&k<1){const X=-320+k*1200,Y=40+k*26;f.drawImage(A.cazG,sn(X),sn(Y));suma(()=>{f.fillStyle='rgba(127,216,255,.5)';f.fillRect(X-90,Y+52,96,9);f.fillRect(X-90,Y+122,96,9);halo(X,Y+56,30,'rgba(127,216,255,.6)');halo(X,Y+126,30,'rgba(127,216,255,.6)')})}
luz(.3,[{x:gx+d.hangar[0],y:130,r:340},{x:FW/2,y:FH/2,r:440,f:.55}])}};
PLANOS[3]={n:'P04 · El hangar',dur:8.8,voz:['narr2',.5,'voz'],musica:1,son:[[3.2,'golpeB']],
pre(){const NV=P.nave||{},sh=SHIPS.find(q2=>q2.id===NV.id)||SHIPS[0],[w,h]=tamNave(sh),kk=276/h;
const nave=gira90(raster(Math.ceil(w*kk),Math.ceil(h*kk),SCN(shipP(NV.up||{canon:1,torretas:0,motor:1,escudo:0,blindaje:0,garfio:0},sh,NV.salas),kk))),caza=gira90(raster(36*2.1|0,33*2.1|0,SCN(CAZA(),2.1)));
const d=nec('hangar',()=>D.hangar(nave,caza));fg('pirN',d.k);nec('tripH',()=>[fg('triA',d.k)[0],fg('triB',d.k)[0]].map(F2=>figTinte(F2,'#06070c',.5)));
nec('cajaH',()=>{const[c2,g]=cv2(12,12);g.drawImage(raster(12,12,U.caja(6,11,10,.85)),-1,-1);return c2})},
dib(t){const d=A.hangar,cam=ease((t-5.4)/3.2),P2=fg('pirN',d.k);
f.fillStyle='#04050b';f.fillRect(d.xB-2,0,FW-d.xB+2,FH);estrellas(t,1.4,d.xB,0,FW-d.xB,FH,60);f.drawImage(d.im,0,0);
suma(()=>{const g2=f.createLinearGradient(d.xB-14,0,d.xB+10,0);g2.addColorStop(0,'rgba(92,225,255,0)');g2.addColorStop(.6,`rgba(92,225,255,${.2+.06*Math.sin(t*9)})`);g2.addColorStop(1,'rgba(92,225,255,0)');f.fillStyle=g2;f.fillRect(d.xB-14,d.yW,24,FH);
for(let i=0;i<6;i++){const Y=((t*40+i*53)%240)+d.yW;f.fillStyle='rgba(180,245,255,.5)';f.fillRect(d.xB-1,Y,.67,5)}});
d.trip.forEach(([X,Y],i)=>pisa(f,A.tripH[i],X,Y,{fl:i,dy:4,rec:Y,so:.3}));
for(let i=0;i<4;i++){const q2=((t*.052+i*.26+.05)%1),X=-30+q2*660,Y=d.carril[i%2],dr=i===3?-1:1,XX=dr>0?X:FW-X-40;if(XX>d.xB-30)continue;pisa(f,P2[paso(t+i*.3,4.2)],XX,Y,{fl:dr<0});f.drawImage(A.cajaH,sn(XX+dr*5-5),sn(Y-15))}
f.drawImage(d.fg,0,0,300,FH,-cam*8,0,300,FH);f.drawImage(d.fg,300,0,340,FH,300+cam*8,0,340,FH);
suma(()=>d.focos.forEach(([X,Y],i)=>{const XX=X+(i?1:-1)*cam*8;halo(XX,Y,90,'rgba(255,200,120,.16)');halo(XX,Y,14+Math.sin(t*7+i)*1,'rgba(255,230,170,.7)')}));
motas(t,'200,220,255',40,.35);
luz(.4,[{x:300,y:150,r:230,f:.7},{x:176,y:150,r:150,f:.85},{x:440,y:150,r:150,f:.85},{x:d.xB+20,y:150,r:170,col:'rgba(120,160,255,.3)',f:.6},{x:311,y:22,r:90,f:.6},{x:d.escotilla[0],y:d.escotilla[1]+4,r:34+cam*44,f:.5+cam*.4}])}};
PLANOS[11]={n:'P12 · El intercomunicador',dur:5,voz:['ojo',.2,'ojo'],musica:2,son:[[3.9,'golpeM'],[4,'ruidoTV']],
pre(){nec('intercom',D.intercom);fg('ojo',4.6)},
dib(t){const d=A.intercom,[px,py,pw,ph]=d.pant,gT=t-3.9,O=fg('ojo',4.6)[0],sx=(Math.random()-.5)*(gT>0&&gT<.3?9:1.4),sy=(Math.random()-.5)*1.4;
f.drawImage(d.im,sn(sx*.4),sn(sy*.4));f.save();f.beginPath();f.rect(px,py,pw,ph);f.clip();f.fillStyle='#1a0608';f.fillRect(px,py,pw,ph);
if(gT<.12){const z=gT>0?1+gT*5:1+Math.sin(t*2.3)*.015;f.save();f.translate(px+pw/2+sx,py+ph/2+14+sy+Math.sin(t*14)*1.2);f.scale(z,z);f.drawImage(O.im,-(1+34.8*4.6),-(1+19*4.6));f.restore();
f.fillStyle='rgba(255,50,50,.22)';f.fillRect(px,py,pw,ph);
for(let i=0;i<3;i++)if(Math.sin(t*(7+i*3.1)+i)>.82){const Y=py+((t*37*(i+1))%ph),hh=3+i*2;f.drawImage(F,px,Y,pw,hh,px+(i%2?7:-7),Y,pw,hh)}}
else for(let i=0;i<1100;i++){const v=Math.random()*210|0;f.fillStyle=`rgb(${v},${v*.9|0},${v*.9|0})`;f.fillRect(px+Math.random()*pw,py+Math.random()*ph,2+Math.random()*5,.67)}
for(let y=py;y<py+ph;y+=2){f.fillStyle='rgba(0,0,0,.24)';f.fillRect(px,y,pw,.67)}const by=py+((t*46)%(ph+30))-30;f.fillStyle='rgba(255,255,255,.06)';f.fillRect(px,by,pw,22);
const vg=f.createRadialGradient(px+pw/2,py+ph/2,ph*.3,px+pw/2,py+ph/2,pw*.62);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.6)');f.fillStyle=vg;f.fillRect(px,py,pw,ph);f.restore();
suma(()=>halo(px+pw/2,py+ph/2,250,`rgba(255,60,50,${.16+.05*Math.sin(t*20)})`));
luzAlarma(t+3,FW/2,-10);luz(.44,[{x:320,y:118,r:260,col:'rgba(255,70,60,.4)',a:.3},{x:320,y:130,r:360,f:.7}])}};
PLANOS[12]={n:'P13 · La huida',dur:13,voz:[['trip1_'+vozT(tA)+'_'+(fem?'f':'m'),.4,'tripA'],['guardia2_'+(fem?'f':'m'),4.8,'guardia'],['trip2_'+vozT(tB),8.6,'tripB']],musica:3,
pre(){const d=nec('pasillo',D.pasillo);for(const n of['cap','triA','triB','pir'])fg(n,d.k);
nec('marco13',()=>{const[c2,g]=cv2(120,FH);g.drawImage(raster(120,FH,[['r',20,56,22,172,GM2,{rr:0}],['r',20,50,96,16,GM2,{rr:0}],['r',42,66,74,162,'#0a0a10',{rr:0}],['r',42,66,74,40,'#3c4150',{rr:0}],['r',60,54,22,8,'#ff3a3a',{glow:1}],
...DT([...rep(9,i=>['p',[22,60+i*19,40,70+i*19,40,78+i*19,22,68+i*19],'#c9a227',.85]),...rep(6,i=>['p',[44+i*13,92,52+i*13,92,46+i*13,104,38+i*13,104],'#c9a227',.85]),['r',20,50,96,1,'#7a7d86',1],['r',42,105,74,1.4,'#14161c',0]])]),-1,-1);return c2})},
dib(t){const d=A.pasillo,ys=d.suelo,C=fg('cap',d.k),TA=fg('triA',d.k),TB=fg('triB',d.k),PI=fg('pir',d.k);
const fin=cl((t-10.2)/2.4),u=Math.max(0,t-10.2),uf=Math.min(u,2.4),camX=Math.min(t,10.2)*210+210*uf-210*uf*uf/4.8,cam=((camX%1280)+1280)%1280,corre=fin<1;
f.drawImage(d.im,-cam,0);f.drawImage(d.im,-cam+1280,0);
const fr=corre?paso(t,9):0,px=280+fin*90;
if(t>9.4){const dx=FW+40-ease((t-9.4)/3.2)*190;f.drawImage(A.marco13,sn(dx),0);pisa(f,TB[paso(t,3)],dx-10,ys-2,{fl:1})}
if(t>3.6){const k=cl((t-3.6)/1.5);for(let g=4;g>=0;g--){if(g>2&&t<7)continue;pisa(f,PI[(fr+g)%2],-96-g*40+k*190+Math.sin(t*2.3+g)*9-fin*60,ys+(g%2)*5-2)}
const sd=Math.sin(t*9.1)>.84&&corre;if(sd){const y=ys-70+Math.sin(t*40)*26,xe=380+((t*977)%220),ye=100+((t*613)%90);suma(()=>{f.strokeStyle='rgba(255,220,110,.9)';f.lineWidth=1.34;f.beginPath();f.moveTo(110,y);f.lineTo(xe,ye);f.stroke();halo(xe,ye,16,'rgba(255,230,150,.9)');halo(110,y,22,'rgba(255,200,100,.6)');
for(let i=0;i<5;i++){f.fillStyle='#ffe9a8';f.fillRect(xe+Math.cos(i*1.3+t)*7,ye+Math.sin(i*1.3+t)*7,.67,.67)}});if(!disp.on){disp.on=1;sfx('pistola');sacude=.12}}else disp.on=0}
suma(()=>{for(let i=1;i<10;i++){f.fillStyle=`rgba(92,225,255,${.2*(1-i/10)*(corre?1:.3)})`;f.fillRect(px-4-i*13,ys-56+Math.sin(t*14-i*.7)*3,13,5)}halo(px+4,ys-54,22,'rgba(92,225,255,.5)')});
if(t>.25){const e=ease((t-.25)/.7);pisa(f,TA[fr],px+92,ys-7+e*5,{al:e})}
pisa(f,C[fr],px,ys);if(corre)pasos(t,.18,.8);
luzAlarma(t,FW/2,-10);luz(.5,[{x:px+50,y:ys-50,r:170,f:.9},{x:px,y:ys-56,r:70,col:'rgba(92,225,255,.6)',a:.5},{x:160,y:60,r:70,col:'rgba(255,60,60,.4)',f:.4},{x:480,y:60,r:70,col:'rgba(255,60,60,.4)',f:.4}])}};
PLANOS[13]={n:'P14 · La compuerta',dur:4.4,musica:3,mudo:[1.15,9],son:[[1.12,'explosion'],[2,'golpeB'],[2.5,'golpeB'],[2.9,'golpeB'],[3.4,'golpeB']],ton:[[1.12,()=>golpe(.3)]],
pre(){const d=nec('compuerta',D.compuerta);for(const n of['cap','triA','triB'])fg(n,d.k);nec('pirRojo',()=>fg('pir',2.6).map(F2=>figTinte(F2,'#30060a',.7)))},
dib(t){const d=A.compuerta,Hh=d.yS-d.y0,pc=t<.9?t/.9*.5:lerp(.5,1,cl((t-.9)/.22)**2),hy=d.y0-Hh*(1-pc);
const g2=f.createLinearGradient(0,d.y0,0,d.yS);g2.addColorStop(0,'#2a0608');g2.addColorStop(1,'#5a1012');f.fillStyle=g2;f.fillRect(d.x0,d.y0,d.x1-d.x0,Hh);
f.strokeStyle='rgba(255,90,80,.2)';f.lineWidth=.67;for(let i=0;i<7;i++){f.beginPath();f.moveTo(d.x0+i*56,d.yS);f.lineTo(290+i*10,d.y0+90);f.stroke()}f.fillStyle='#16060a';f.fillRect(288,d.y0+40,64,56);
if(pc<1)for(let g=0;g<3;g++)pisa(f,A.pirRojo[paso(t+g*.2,9)],236+g*74+t*18,d.yS+2,{so:.3});
f.save();f.beginPath();f.rect(d.x0,d.y0,d.x1-d.x0,Hh);f.clip();f.drawImage(d.hoja,d.x0,sn(hy));
for(const[td,X,Y]of[[2,260,110],[2.5,380,90],[2.9,300,150],[3.4,410,140]])if(t>td){const k=cl((t-td)/.25);f.fillStyle='rgba(8,8,14,.5)';f.beginPath();f.ellipse(X,Y,11,9,0,0,6.283);f.fill();f.fillStyle='rgba(150,160,180,.25)';f.beginPath();f.ellipse(X-2,Y-2,5,4,0,0,6.283);f.fill();if(k<1){f.fillStyle=`rgba(255,240,200,${.5*(1-k)})`;f.beginPath();f.ellipse(X,Y,16,12,0,0,6.283);f.fill();sacude=Math.max(sacude,.12*(1-k))}}
f.restore();f.drawImage(d.im,0,0);
[['triA',0,214],['cap',.16,300],['triB',.32,386]].forEach(([n,d0,X0])=>{const k=(t-d0)/.8;if(k<=0)return;const X=X0+Math.min(k,1)*80+Math.max(0,k-1)*.8*330,Y=lerp(d.yS+3,d.suelo+6,ease(k)),ey=lerp(.6,1,ease((k-.75)/.4));if(X>FW+60)return;
f.save();f.translate(0,Y);f.scale(1,ey);f.translate(0,-Y);pisa(f,fg(n,d.k)[paso(t,9)],X,Y,{so:0});f.restore();f.fillStyle='rgba(4,3,9,.4)';f.beginPath();f.ellipse(X,Y+.4,24,4,0,0,6.283);f.fill()});
if(t>1.12&&!comp.on){comp.on=1;sacude=.5}
if(t>1.12)for(let i=0;i<16;i++){const k=cl((t-1.12)/1.4);f.fillStyle=`rgba(180,170,160,${.4*(1-k)})`;f.beginPath();f.ellipse(160+i*21,d.yS+2-k*24*(1+(i%3)),10+k*16,5+k*7,0,0,6.283);f.fill()}
luzAlarma(t,FW/2,-6,.8);luz(.5,[{x:320,y:120,r:300,f:.85},{x:320,y:130,r:pc<1?170:0,col:'rgba(255,50,40,.5)',a:.5,f:.5},{x:320,y:d.suelo,r:200,f:.5}])}};
PLANOS[14]={n:'P15 · A contraluz',dur:5.4,voz:['cap2_'+cap,.9,'cap'],musica:3,ton:[[4.8,()=>golpe(.35)]],son:[[3.1,'click']],
pre(){nec('bodega',D.bodega);nec('sil',()=>{const k=6.4,Q=SCN(SOB(capArte2(cap,0,undefined,'base')),k);return tinte(vContraluz(raster(Math.ceil(CW2*k),Math.ceil(CH2*k),Q),raster(Math.ceil(CW2*k),Math.ceil(CH2*k),Q,true),'#ffb35a'),'#05040a',.0)})},
dib(t){const d=A.bodega,k=6.4,z=ease(t/5.4);f.drawImage(d.im,0,0);
suma(()=>{for(const[x1,y1,x2,y2]of d.rendijas)for(let i=0;i<7;i++){const u=(i+.5)/7,X=lerp(x1,x2,u),Y=lerp(y1,y2,u),iz=X<320?-1:1;cono(X,Y,iz>0?.25:Math.PI-.25,.12+.03*Math.sin(t*3+i),300,`rgba(255,150,60,${.035+.012*Math.sin(t*5+i*2)})`)}
halo(320,130,330,'rgba(255,150,70,.6)');halo(320,150,170,'rgba(255,200,120,.45)');halo(320,12,120,`rgba(255,60,40,${.3+.2*Math.sin(t*6.4)})`)});
motas(t,'255,190,120',70,.6);
const S=A.sil,sx=FW/2-S.width/2,sy=FH+26-S.height+Math.round((1-ease(t/1.2))*8)-z*6;f.drawImage(S,sn(sx),sn(sy));
const ap=1-ease((t-.4)/1.4);if(ap>0)suma(()=>halo(sx+1+13*k,sy+17*k,60*ap+4,`rgba(92,225,255,${.85*ap})`));
const ar=ease((t-3.1)/.3);if(ar>0)suma(()=>{halo(sx+1+35.6*k,sy+22.8*k,10+ar*8+Math.sin(t*9)*1.5,`rgba(92,225,255,${.9*ar})`);f.fillStyle=`rgba(210,250,255,${ar})`;f.fillRect(sx+1+35.1*k,sy+22.2*k,k*1.2,k*1.2)});
f.drawImage(d.fg,0,0,320,FH,sn(-z*10),0,320,FH);f.drawImage(d.fg,320,0,320,FH,sn(320+z*10),0,320,FH);
luzAlarma(t,FW/2,-10,.7);luz(.3,[{x:320,y:130,r:330,f:.9}])}};
PLANOS[4]={n:'P05 · El pasillo',dur:9.6,voz:['guardia1',1,'guardia'],musica:1,
pre(){const d=nec('pasillo',D.pasillo);fg('cap',d.k);fg('guardia',d.k);fg('pir',d.k);
nec('cajasP05',()=>{const s=d.s,[c2,g]=cv2(150,110);g.drawImage(raster(150,110,[...U.caja(34,108,s,1),...U.caja(87,108,s,.84,'#8a6238'),...U.caja(88,69.4,s,.7,'#a0744a'),...U.barril(128,108,s,'#5e4028')]),-1,-1);return c2})},
dib(t){const d=A.pasillo,cam=40,ys=d.suelo,C=fg('cap',d.k),G=fg('guardia',d.k);f.drawImage(d.im,-cam,0);
const gira=t>5.6,gx=478+Math.max(0,t-6.1)*40,alza=ease((t-2.3)/.5)*(1-ease((t-4.6)/.6));
const quieto=t>2.6&&t<6.7,cx=t<2.6?-26+t*98:t<6.7?229:229+(t-6.7)*92,ag=ease((t-2.6)/.3)*(1-ease((t-6.5)/.3));
pisa(f,C[quieto?0:paso(t,4.6)],cx,ys-2,{dy:ag*34,rec:ys-1,so:.42*(1-ag)});if(!quieto)pasos(t,.34,.5);
f.drawImage(A.cajasP05,196,ys+3-108);
if(gira)pisa(f,fg('pir',d.k)[paso(t,4.4)],gx,ys);else pisa(f,G[0],gx,ys,{fl:1});
if(gira&&t>6.1)pasos(t+.17,.36,.3);
const fx=gira?gx+26:gx+22,fy=ys-30-alza*10;
luz(.74,[{x:fx,y:fy,r:104+alza*30+Math.sin(t*11)*2,col:'rgba(255,200,100,.7)',a:.5,f:gira?.6:1},{x:fx,y:ys+6,r:80+alza*22,f:.6},
...d.pilotos.map(([X,Y])=>({x:X-cam,y:Y,r:46,col:'rgba(255,50,50,.5)',a:.4,f:.5})),{x:120,y:150,r:150,f:.22},{x:cx,y:ys-60,r:quieto?30:44,f:.4}])}};
const kR=v=>Math.round(v*100)/100;
const preCantina=()=>{const d=nec('cantina',D.cantina);d.gente.forEach((g,i)=>{pirV('pirBaja',kR(d.kY(g.y)),i);pirV('pirAlza',kR(d.kY(g.y)),i)});const kO=kR(d.kY(d.ojo.y)*.625);fg('ojoBaja',kO);fg('ojoAlza',kO);fg('ojoEsp',kO);
nec('pirSomb',()=>[0,1].map(i=>figTinte(figura(SOB(pirSin(i)),FIG2[0],FIG2[1],6.2,FIG2[2]),'#06050a',.93)));
nec('humo',()=>Array.from({length:10},(_,i)=>({x:h2(i,7)*FW,y:44+h2(i,8)*96,r:34+h2(i,9)*44,v:4+h2(i,10)*6,p:i})))};
const TG=8.1;
function cantina(t,frio){const d=A.cantina,kO=kR(d.kY(d.ojo.y)*.625);f.drawImage(d.im,0,0);
for(const[g,i]of d.gente.map((g,i)=>[g,i]).sort((a,b)=>a[0].y-b[0].y)){const k=kR(d.kY(g.y)),alza=frio?g.ph>2:(t>TG+.3&&t<TG+3.2)||Math.sin(t*1.7+g.ph*2.3)>.25;pisa(f,pirV(alza?'pirAlza':'pirBaja',k,i)[0],g.x,g.y,{fl:g.fl,sy:.26})}
const o=d.ojo,giro=frio?1:cl((t-2.1)/.5),deEsp=giro<.5,golpeT=t-TG,alza=frio?t<.9:!deEsp&&(golpeT<0?Math.sin(t*2.2)>-.75:golpeT>.9);
const O=fg(deEsp?'ojoEsp':alza?'ojoAlza':'ojoBaja',kO)[0];pisa(f,O,o.x,o.y,{fl:deEsp,sy:.26,ex:frio?1:Math.max(.12,Math.abs(Math.cos(giro*Math.PI)))});
f.drawImage(d.mesa,0,golpeT>0&&golpeT<.12&&!frio?1:0);
for(const h of A.humo){const X=((h.x+t*h.v)%(FW+160))-80;f.globalAlpha=.045;f.fillStyle=frio?'#ffb0a0':'#e8d8c0';f.beginPath();f.ellipse(X,h.y+Math.sin(t*.4+h.p)*6,h.r,h.r*.36,0,0,6.283);f.fill()}f.globalAlpha=1;
return{ex:o.x-.3*kO,ey:o.y-60.4*kO,ojoVisto:!deEsp,golpeT}}
PLANOS[2]={n:'P03 · La cantina',dur:12.2,musica:1,pre:preCantina,son:[[TG+.02,'golpeM']],
voz:[['jaleo',0,'',{sub:0,cola:1,vol:.5,baja:0}],['jaleo',7.6,'',{sub:0,cola:1,vol:.5,baja:0}],['ojo_brindis',2.5,'ojoC',{vol:1.1}],
['coro_1',TG+.25,'coro',{vol:.9,baja:0}],['coro_2',TG+.38,'coro',{sub:0,vol:.8,baja:0}],['coro_3',TG+.5,'coro',{sub:0,vol:.8,baja:0}],['ojo_risa',TG+1.6,'',{sub:0,cola:1,vol:.9,baja:0}]],
ton:[[.1,()=>{for(let i=0;i<9;i++)nota([196,247,294,330,392,330,294,247,294][i],.2+i*.4,.36,.04,'triangle')}]],
dib(t){const d=A.cantina,{ex,ey,ojoVisto,golpeT}=cantina(t,0),k=ease(t/12);
if(golpeT>0&&golpeT<.1)sacude=Math.max(sacude,.1);
f.drawImage(d.fg,-k*14,k*4);
pisa(f,A.pirSomb[paso(t,2.6)],-12-k*40,FH+40,{so:0});pisa(f,A.pirSomb[paso(t+.4,2.6)],FW+16+k*40,FH+46,{so:0,fl:1});
motas(t,'255,220,160',60,.5);
luz(.2,[{x:320,y:150,r:400,f:.92},...d.luces.map(([X,Y,s],i)=>({x:X,y:Y,r:s*1.5+Math.sin(t*9+i*2)*2,col:'rgba(255,170,80,.75)',a:.5,f:0})),ojoVisto?{x:ex,y:ey,r:12+k*8+Math.sin(t*5)*1.5,col:'rgba(255,60,70,.95)',a:.9,f:0}:{x:0,y:0,r:0}])}};
PLANOS[10]={n:'P11 · La cantina se calla',dur:3.2,musica:2,pre:preCantina,voz:[['jaleo',0,'',{sub:0,cola:1,vol:.45,baja:0,hasta:.45}]],
dib(t){const d=A.cantina,{ex,ey}=cantina(t,1);f.drawImage(d.fg,-14,4);
f.save();f.globalCompositeOperation='multiply';f.fillStyle='rgb(255,150,140)';f.fillRect(0,0,FW,FH);f.restore();
luzAlarma(t+1,FW/2,6,1.3);
luz(.46,[{x:320,y:140,r:330,f:.8},{x:ex,y:ey,r:26-Math.min(13,t*8),col:'rgba(255,40,50,1)',a:1,f:.6},{x:320,y:10,r:320,col:'rgba(255,40,30,.4)',a:.4,f:0}])}};
PLANOS[5]={n:'P06 · La cerradura',dur:4.6,musica:1,son:[[2.2,'click'],[2.75,'puerta']],ton:[[3,()=>motivo(.08)]],
pre(){const d=nec('cerradura',D.cerradura);nec('mano',()=>d.mano(sobC(MANGA,.78),sobC(PIEL,.78)))},
dib(t){const d=A.cerradura,ab=ease((t-2.75)/1.5)*300,gl=.5+.5*Math.sin(t*3);
const g=f.createLinearGradient(d.hoja-ab,0,d.hoja,0);g.addColorStop(0,'#d8fbff');g.addColorStop(.35,'#5ce1ff');g.addColorStop(1,'#0c3442');f.fillStyle='#0c3442';f.fillRect(0,0,FW,FH);f.fillStyle=g;f.fillRect(d.hoja-ab-2,0,ab+4,FH);
if(ab>0)suma(()=>{for(let i=0;i<9;i++){const a=3.14+(i-4)*.16+Math.sin(t*.7+i)*.03;cono(d.hoja+30,FH/2+(i-4)*8,a,.035,700,`rgba(160,240,255,${.05+gl*.02})`)}});
f.drawImage(d.im,0,0,d.hoja-14,FH,-ab,0,d.hoja-14,FH);f.drawImage(d.im,d.hoja-14,0,FW-d.hoja+14,FH,d.hoja-14,0,FW-d.hoja+14,FH);
if(t<3.1){const tan=t<2.2,j=tan?Math.sin(t*21)*1.1+Math.sin(t*7.3)*.8:0,r=ease((t-2.25)/.55),en=1-ease(t/.5);
f.drawImage(A.mano,sn(d.ojo[0]-4+j*.6+r*110+en*70-ab*.2),sn(d.ojo[1]-6+Math.abs(j)*.5+r*90+en*60))}
if(t>2.2&&t<2.5)suma(()=>halo(d.ojo[0],d.ojo[1],30*(1-(t-2.2)/.3),'rgba(255,240,200,.8)',.7));
luz(.42,[{x:300,y:120,r:300,f:.95},{x:d.hoja-ab*.5,y:FH/2,r:ab*1.6,col:'rgba(92,225,255,.75)',a:.6,f:ab>0?1:0}])}};
const llamas=(t,vs,cam,r=7)=>suma(()=>vs.forEach(([X,Y],i)=>halo(X-cam,Y,r+Math.sin(t*13+i*2.1)*1.2+Math.sin(t*5.3+i)*.8,'rgba(255,190,90,.55)',.8)));
PLANOS[6]={n:'P07 · El camarote',dur:8.6,musica:1,ton:[[1.5,()=>motivo(.04)],[4.4,()=>motivo(.06)],[7,()=>motivo(.08)]],
pre(){const d=nec('camarote',D.camarote);fg('cap',d.k)},
dib(t){const d=A.camarote,C=fg('cap',d.k),cx=Math.min(d.xPara,44+t*78),parado=cx>=d.xPara,cam=cl(cx-250,0,d.ancho-FW),gl=.5+Math.sin(t*4)*.5;
f.drawImage(d.im,-cam,0);
f.save();f.beginPath();f.arc(d.ojo[0]-cam,d.ojo[1],d.ojo[2],0,6.283);f.clip();estrellas(t,2.4,d.ojo[0]-cam-20,d.ojo[1]-20,40,40,70);f.restore();
llamas(t,[d.vela,...d.velas],cam);
const gy=d.carta[1]+Math.sin(t*1.5)*1.4;suma(()=>halo(d.carta[0]-cam,gy,34+gl*4,'rgba(92,225,255,.5)',.8));gema(f,d.carta[0]-cam,gy,7.5,t*.8,{});
pisa(f,C[parado?0:paso(t,3.7)],cx-cam,d.suelo);if(!parado)pasos(t,.27,.45);
motas(t,'200,240,255',40,.4);
luz(.5,[{x:d.vela[0]-cam,y:d.vela[1],r:96,col:'rgba(255,190,90,.6)',a:.45},{x:430-cam,y:84,r:90,col:'rgba(255,200,120,.5)',a:.35,f:.8},{x:d.carta[0]-cam,y:gy,r:150+gl*12,col:'rgba(92,225,255,.65)',a:.55},{x:d.ojo[0]-cam,y:d.ojo[1],r:60,col:'rgba(120,140,255,.3)',f:.5},{x:cx-cam,y:d.suelo-50,r:54,f:.5},{x:20-cam,y:160,r:90,f:.6}])}};
PLANOS[7]={n:'P08 · La Carta del Vacío',dur:8,voz:['narr3',.6,'voz'],musica:1,son:[[.1,'escudo']],
dib(t){f.fillStyle='#04060a';f.fillRect(0,0,FW,FH);const cx=FW/2,cy=128+Math.sin(t*1.5)*3,gl=.5+Math.sin(t*3)*.5;
suma(()=>{for(const[X,Y,r]of[[70,96,26],[112,84,18],[538,90,24],[584,104,18],[30,120,14]])halo(X+Math.sin(t*.3)*2,Y,r+Math.sin(t*9+X)*1.2,'rgba(255,170,80,.22)',1)});
suma(()=>{for(let i=0;i<14;i++){const a=i/14*6.283+t*.2;cono(cx,cy,a,.06+.02*Math.sin(t+i),420,'rgba(92,225,255,.05)')}});
luz(.5,[{x:cx,y:cy,r:200+gl*16,col:'rgba(92,225,255,.6)',a:.4}]);
gema(f,cx,cy,64,t*.55,{mapa:ease((t-1)/2)});
suma(()=>{halo(cx+Math.cos(t*.55+.45)*30,cy+6,26+gl*6,'rgba(255,60,80,.4)',Math.max(0,Math.sin(t*.55+.45+1.57)));
for(let i=0;i<3;i++){const ph=(t*.5+i*.37)%1,X=cx+Math.cos(i*2.4+t*.3)*40,Y=cy-50+i*40,a=Math.sin(ph*3.14);f.fillStyle=`rgba(255,255,255,${a*.9})`;f.fillRect(X-6*a,Y-.34,12*a,.67);f.fillRect(X-.34,Y-6*a,.67,12*a)}});
for(let i=0;i<46;i++){const k=(t*.22+i/46)%1,a=i*2.4,X=cx+Math.cos(a)*(50+k*130),Y=cy+40-k*170+Math.sin(a)*20;f.fillStyle='#9ff0ff';f.globalAlpha=(1-k)*.8;f.fillRect(sn(X),sn(Y),i%4?.34:.67,i%4?.34:.67)}f.globalAlpha=1}};
PLANOS[8]={n:'P09 · El capitán',dur:3,voz:['cap1_'+cap,.6,'cap'],musica:1,
pre(){nec('capCara',()=>{const k=13,im=raster(CW2*k,21*k,SCN(SOB(capArte2(cap,0,undefined,'base')),k)),[c2,g]=cv2(im.width,im.height);g.drawImage(im,0,0);
g.globalCompositeOperation='source-atop';const gr=g.createLinearGradient(0,40,0,im.height);gr.addColorStop(0,'rgba(8,10,20,.5)');gr.addColorStop(.55,'rgba(20,60,80,.35)');gr.addColorStop(1,'rgba(92,225,255,.5)');g.fillStyle=gr;g.fillRect(0,0,im.width,im.height);return c2})},
dib(t){const k=13,z=ease(t/3)*6,X=FW/2-5-17.4*k,Y=14-z;f.fillStyle='#07060b';f.fillRect(0,0,FW,FH);
suma(()=>{halo(90,70,60,'rgba(255,170,80,.16)',1);halo(560,90,50,'rgba(255,170,80,.14)',1);halo(FW/2,FH+60,300,'rgba(92,225,255,.3)',1)});
f.drawImage(A.capCara,sn(X),sn(Y+Math.sin(t*1.3)*.8));
const gl=.6+.4*Math.sin(t*3);f.fillStyle=`rgba(150,240,255,${gl})`;for(const ux of[17.84,20]){f.fillRect(sn(X+1+ux*k-1.4),sn(Y+1+9*k+Math.sin(t*1.3)*.8),2.8,2.8)}
luz(.5,[{x:FW/2+30,y:330,r:330+gl*14,col:'rgba(92,225,255,.7)',a:.5},{x:FW/2,y:120,r:190,f:.8}])}};
PLANOS[9]={n:'P10 · Coge la carta',dur:4.8,musica:2,mudo:[0,2.7],son:[[2.35,'click'],[2.7,'alarma']],
pre(){const d=nec('pedestal',D.pedestal);fg('cap',d.k);fg('capCoge',d.k)},
dib(t){const d=A.pedestal,cxC=250,k1=ease((t-.5)/.45),k2=ease((t-1.05)/.5),guarda=ease((t-1.3)/.4),coge=t>.35&&t<1.25,hund=t>2.35?4:0,rojo=t>2.7;
f.drawImage(d.im,0,0);f.drawImage(d.tapa,d.xP-50,d.yTp-9+hund);
if(guarda<1)llamas(t,d.velas,0,16);else llamas(t,d.velas,0,9);
pisa(f,fg(coge?'capCoge':'cap',d.k)[0],cxC,d.suelo,{so:0});
const gx=lerp(lerp(d.carta[0],d.carta[0]-4,k1),cxC+26,k2),gy=lerp(lerp(d.carta[1]+Math.sin(t*1.5)*2,d.carta[1]+5,k1),d.suelo-150,k2),gr=18*(1-guarda*.7);
if(guarda<1){suma(()=>halo(gx,gy,70*(1-guarda),'rgba(92,225,255,.5)',1));gema(f,gx,gy,gr,t*.8,{})}
if(rojo){alarma.on=1;luzAlarma(t,FW/2,-10,1.2)}
luz(lerp(.4,.9,guarda)-(rojo?.3:0),[{x:gx,y:gy,r:260*(1-guarda),col:'rgba(92,225,255,.6)',a:.5*(1-guarda)},{x:286,y:50,r:110,f:.5},{x:498,y:50,r:110,f:.5},{x:FW/2,y:0,r:rojo?340:0,col:'rgba(255,40,30,.45)',a:.5,f:.4}])}};
const K={f,F,A,nec,fg,pirV,luz,cono,suma,halo,estrellas,motas,paso,pasos,luzAlarma,alarma,gira90,llamas,gema,motivo,golpe,nota,cap,CAP,fem,tA,tB,TR0,TR1,vozT,MANGA,PIEL,ARTE,DIM,opc,sacudir:v=>{sacude=Math.max(sacude,v)}};
const DEF=opc.peli&&CINE.PELIS&&CINE.PELIS[opc.peli]?CINE.PELIS[opc.peli](K):null;
if(DEF){PLANOS.length=0;DEF.planos.forEach((p,i)=>PLANOS[i]=p)}
const QUIEN={'':['',''],ojoC:['Red Eye','#ff4d6d'],coro:['The pirates','#c88a6a'],voz:['','#aab4be'],cap:[CAP.n,'#e0a040'],ojo:['Red Eye · over the intercom','#ff4d6d'],guardia:['Pirate guard','#c88a6a'],tripA:[TR0.n,'#6cc8dc'],tripB:[TR1.n,'#6cc8dc']};
const TEXTO={narr1:'Port Grapple. The lair of Red Eye, the most feared pirate in the Kessa Belt.',narr2:'You’ve been his first mate for months. Tonight, at last, you’re leaving… and you don’t plan to go empty-handed.',
narr3:'The Void Chart. A crystal that marks the route to the Leviathan’s treasure.',guardia1:'Another night on guard… and the boss living it up in the canteen.',ojo:'Who’s in my cabin!? Nobody leaves this port!',ojo_brindis:'Drink up, dogs! Tomorrow the whole Belt is ours!',coro_1:'To Red Eye!',
guardia2_m:'There he is! It’s the first mate! Grab him!',guardia2_f:'There she is! It’s the first mate! Grab her!'};
const textoDe=n=>TEXTO[n]||(n.startsWith('cap1')?'It’s mine.':n.startsWith('cap2')?'Then let’s fight our way through.':n.startsWith('trip1')?(fem?'Captain':'Captain')+', this way! The guards are heading down to the hold.':'We have to reach the freighter’s bridge and cast off. Now!');
if(DEF){Object.assign(TEXTO,DEF.textos||{});Object.assign(QUIEN,DEF.quien||{})}
const LISTA=PLANOS.filter(Boolean);
LISTA.forEach(p=>{p.voces=!p.voz?[]:Array.isArray(p.voz[0])?p.voz:[p.voz]});

const necesarias=LISTA.some(p=>p.voces.some(v=>v[0]==='jaleo'))?['jaleo']:[],VOCES={};

const SND={},VAMB=.9,VFX=.9,ambDe=p=>p.amb!==undefined?p.amb:(DEF&&DEF.ambC)||null;
const sndNec=[...new Set(LISTA.flatMap(p=>[ambDe(p),...(p.son||[]).map(s=>s[1]).filter(s=>/^fx_/.test(s))]).filter(Boolean))];
const cargaSnd=n=>(!AC||location.protocol==='file:')?Promise.resolve():fetch('audio/cine-sonido/'+n+'.mp3').then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).then(b=>new Promise((ok,ko)=>AC.decodeAudioData(b,ok,ko))).then(buf=>{SND[n]=/^amb_/.test(n)?cierraBucle(buf):buf}).catch(()=>{});
const cierraBucle=q=>{const s=q.sampleRate,a=Math.round(.5*s),z=Math.min(q.length,Math.round(12.5*s)),x=Math.round(.4*s),n=z-a-x,o=AC.createBuffer(q.numberOfChannels,n,s);for(let c=0;c<q.numberOfChannels;c++){const e=q.getChannelData(c),d=o.getChannelData(c);for(let i=0;i<n;i++){const k=i/x;d[i]=k<1?e[a+i]*Math.sqrt(k)+e[a+n+i]*Math.sqrt(1-k):e[a+i]}}return o};
let ambA=null;const fxVivos=[];
const ponAmb=n=>{if(!AC||!BUS||(ambA&&ambA.n===n))return;const t=AC.currentTime;
if(ambA){const v=ambA;v.g.gain.setTargetAtTime(0,t,.35);setTimeout(()=>{try{v.src.stop()}catch(e){}},2500);ambA=null}
if(!n||!SND[n])return;const src=AC.createBufferSource(),g=AC.createGain();src.buffer=SND[n];src.loop=true;
g.gain.value=0;g.gain.setTargetAtTime(VAMB*(NIVEL_CINE[n]??1),t,.4);src.connect(g);g.connect(BUS.sfx);src.start(t);ambA={n,src,g}};
const fxSnd=(n,v=1)=>{if(!AC||!BUS||!SND[n])return;const src=AC.createBufferSource(),g=AC.createGain();src.buffer=SND[n];g.gain.value=v*VFX*(NIVEL_CINE[n]??1);if(/cristal/.test(n)){const fl=AC.createBiquadFilter();fl.type='highshelf';fl.frequency.value=5200;fl.gain.value=-9;src.connect(fl);fl.connect(g)}else src.connect(g);g.connect(BUS.sfx);src.start();fxVivos.push({src,g});src.onended=()=>{const i=fxVivos.findIndex(o=>o.src===src);if(i>=0)fxVivos.splice(i,1)}};
const callaFx=()=>{for(const{src,g}of fxVivos)try{g.gain.setTargetAtTime(0,AC.currentTime,.05);src.stop(AC.currentTime+.3)}catch(e){}fxVivos.length=0};
const TEMA0=DEF&&DEF.mus!==undefined?DEF.mus:DEF?temaPeli(opc.peli):'prologo';
let vivo=1,iP=Math.max(0,LISTA.indexOf(PLANOS[opc.plano||0])),t0=0,activas=[],sonados={},pausaT=opc.t;
const volM=k=>{if(BUS)BUS.mus.gain.setTargetAtTime(volMus()*VM*k,AC.currentTime,.08)};
const parar=()=>{for(const s of activas)try{s.parar()}catch(e){}activas=[];volM(1)};
const cerrar=salt=>{if(!vivo)return;vivo=0;parar();ponAmb(null);callaFx();callaPartitura();MUS.forzado=null;AMB.forzado=null;if(BUS)volumenes();c.remove();btn.remove();removeEventListener('keydown',tecla);escena=escPrev;cb&&cb(salt===true)};
const dv=(n,o)=>(VOCES[n]&&VOCES[n].dur)||(o&&o.d)||Math.max(1.6,textoDe(n).length*.062);

const encadena=()=>{if(DEF)for(const p of LISTA){let k=1,ant=null;for(const v of p.voces){if(v[3]&&(v[3].cola||v[3].sub===0))continue;const d=dv(v[0],v[3]);
if(p.dur>v[1]+.5)k=Math.max(k,(d+.5)/(p.dur-v[1]));if(ant&&v[1]>ant[0])k=Math.max(k,(ant[1]+.3)/(v[1]-ant[0]));ant=[v[1],d];if(p.a0==null)p.a0=v[1]}p.k=Math.min(2,k);p.a0=p.a0||0}};
const real=(p,t)=>{const k=p.k||1,a0=p.a0||0;return t<a0?t:a0+(t-a0)*k};
const durDe=p=>Math.max(real(p,p.dur),...p.voces.filter(v=>!(v[3]&&v[3].cola)).map(([n,a,,o])=>real(p,a)+dv(n,o)+.5));
const entra=()=>{t0=performance.now();sonados={};pasoT=0;disp.on=0;comp.on=0;if(pausaT==null&&LISTA[iP])ponAmb(ambDe(LISTA[iP]));const st=$('#estado');if(st&&LISTA[iP])st.textContent=LISTA[iP].n};

const transDe=p=>p?(p.trans||(CINE.TRANS&&CINE.TRANS[p.n.split(' ·')[0]])||''):'',T_TRAMA=.7;
const[SNAP,snap]=cv2(FW,FH),[MASC,masc]=cv2(FW,FH),TRAMAS=[];let haySnap=0;
const tramaN=n=>TRAMAS[n]||(TRAMAS[n]=(()=>{const c2=document.createElement('canvas');c2.width=c2.height=8;const g=c2.getContext('2d');g.fillStyle='#000';for(let j=0;j<4;j++)for(let i=0;i<4;i++)if(BY[(j<<2)|i]>=n)g.fillRect(i*2,j*2,2,2);const pt=f.createPattern(c2,'repeat');pt.setTransform(new DOMMatrix().scale(1/R));return pt})());
const siguiente=()=>{parar();if(transDe(LISTA[iP+1])==='tramado'){snap.drawImage(F,0,0);haySnap=1}else haySnap=0;iP++;if(iP>=LISTA.length){cerrar();return}entra()};
const tecla=e=>{if(e.key==='Escape'){e.preventDefault();cerrar(true)}else if([' ','Enter'].includes(e.key)){e.preventDefault();siguiente()}};
if(!opc.video&&opc.t==null&&opc.plano==null&&typeof leeComic==='function'){let CM=null;const cierraC=salt=>cerrar(salt);btn.addEventListener('click',e=>{e.stopPropagation();window.CMC&&window.CMC.fin?window.CMC.fin(true):cerrar(true)});btn.textContent='Skip';
const PELI=(opc.peli||'a1').toUpperCase();[...new Set([...sndNec,...LISTA.flatMap(p=>grabadosDe(cmcId(PELI,p)))])].forEach(cargaSnd);AMB.forzado=DEF?DEF.amb||'nada':'pirata';if(BUS)volumenes();
const efecto=(n,vo)=>{if(n==='ruidoTV'){for(let k=0;k<6;k++)nota(2000+Math.random()*4000,k*.05,.12,.03,'sawtooth')}else if(/^fx_/.test(n))fxSnd(n,vo);else sfx(n,null,vo?{v:vo}:undefined)};
const deSerie=(v,en,conTon)=>{v.son.slice(0,3).forEach(([,n,vo],i)=>en(i*.26,()=>efecto(n,vo)));if(conTon)v.ton.slice(0,2).forEach(([,fn],i)=>en(.12+i*.5,fn));if(v.alarma)sfx('alarma')};
const lee=leeComic({c,x,F,f,FW,FH,LISTA,textoDe,cap,fem,opc,QUIEN,JU:JUEGO,alarma,peli:PELI,callado:v=>{MUDO=v},cerrar:cierraC,suena(v){ponAmb(ambDe(v.p));tocaPartitura(partituraDe(v)||{},v,{vivo:()=>vivo,efecto,deSerie})}});
abreMusicaCine(CMC.PG[0][0]);return lee}
c.addEventListener('pointerdown',siguiente);btn.addEventListener('click',e=>{e.stopPropagation();cerrar(true)});addEventListener('keydown',tecla);
window.A1cerrar=cerrar;window.A1snd=()=>({amb:ambA&&ambA.n,cargados:Object.keys(SND).length,nec:sndNec.length,faltan:sndNec.filter(n=>!SND[n]),fx:fxVivos.length});window.A1ir=(p,t)=>{parar();iP=Math.max(0,LISTA.indexOf(PLANOS[p]));pausaT=t;alarma.on=0;entra()};window.A1A=A;window.A1irL=(i,t)=>{parar();iP=i;pausaT=t;alarma.on=0;entra()};window.A1dur=LISTA.map(p=>[p.n,p.dur]);window.A1F=c;
let rafP=0;const pide=()=>{if(!rafP){rafP=1;requestAnimationFrame(()=>{rafP=0;cuadro()})}};window.A1cuadro=()=>cuadro();
function cuadro(){if(!vivo)return;const tC=performance.now(),p=LISTA[iP],kp=p.k||1,a0=p.a0||0,tr=pausaT!=null?real(p,pausaT):(performance.now()-t0)/1000,t=tr<a0?tr:a0+(tr-a0)/kp,Dd=durDe(p);
MUS.intForzado=p.musica;if(p.tema!==undefined||TEMA0!==MUS.forzado)MUS.forzado=p.tema!==undefined?p.tema:TEMA0;
if(pausaT==null){
p.voces.forEach(([n,a,,o={}],k)=>{if(t>=a&&!sonados['v'+k]){sonados['v'+k]=1;const v=VOCES[n];if(v&&v.dur){const pa=v.play(o.vol??1);activas.push({parar:pa});if(o.hasta)setTimeout(pa,o.hasta*1000);if(o.baja!==0){volM(.35);setTimeout(()=>{if(vivo)volM(1)},v.dur*1000)}}}});
(p.son||[]).forEach(([a,s,v],k)=>{if(t>=a&&!sonados['s'+k]){sonados['s'+k]=1;if(s==='ruidoTV'){for(let i=0;i<6;i++)nota(2000+Math.random()*4000,i*.05,.12,.03,'sawtooth')}else if(/^fx_/.test(s))fxSnd(s,v);else sfx(s)}});
(p.ton||[]).forEach(([a,fn],k)=>{if(t>=a&&!sonados['t'+k]){sonados['t'+k]=1;fn()}});
if(p.mudo){const m=t>=p.mudo[0]&&t<p.mudo[1];if(m!==!!sonados.mudo){sonados.mudo=m;volM(m?0:1)}}
sonarAlarma(t)}
f.setTransform(R,0,0,R,0,0);f.globalAlpha=1;f.globalCompositeOperation='source-over';
const sh=sacude>0?[(Math.random()-.5)*sacude*30,(Math.random()-.5)*sacude*30]:[0,0];sacude=Math.max(0,sacude-.03);
f.save();f.translate(Math.round(sh[0]),Math.round(sh[1]));try{p.dib(t)}catch(e){if(!p._err){p._err=1;window.A1err=p.n+': '+e.message;console.error(p.n,e)}}f.restore();
const tra=transDe(p),traS=transDe(LISTA[iP+1]),nT=pausaT==null&&tra==='tramado'&&haySnap?Math.floor(tr/T_TRAMA*16)+1:99;
if(nT<16){masc.globalCompositeOperation='source-over';masc.clearRect(0,0,FW,FH);masc.drawImage(SNAP,0,0);masc.globalCompositeOperation='destination-in';masc.fillStyle=tramaN(nT);masc.fillRect(0,0,FW,FH);f.drawImage(MASC,0,0)}
x.fillStyle='#000';x.fillRect(0,0,W,H);if(opc.lupa){const[lx,ly,lw]=opc.lupa;x.imageSmoothingEnabled=false;x.drawImage(F,lx,ly,lw,lw*H/W,0,0,W,H);pide();return}x.drawImage(F,0,Y0);
const hab=p.voces.filter(([n,a,,o])=>!(o&&o.sub===0)&&t>=a&&(t-a)*kp<dv(n,o)+.4).pop();
if(hab){const[n,,qn]=hab,[nom,col]=QUIEN[qn],txt=textoDe(n);x.textAlign='center';if(nom){x.font='7px Silkscreen';x.fillStyle=col;x.fillText(nom.toUpperCase(),W/2,Y0+FH+11)}
x.font=(qn==='voz'?'italic ':'')+'13px "Jersey 10"';x.fillStyle=qn==='voz'?'#aab4be':'#e8eef2';const pal=txt.split(' ');let l1='',l2='';for(const w of pal){if(!l2&&x.measureText(l1+' '+w).width<W-90)l1+=(l1?' ':'')+w;else l2+=(l2?' ':'')+w}
x.fillText(l1,W/2,Y0+FH+(nom?24:20));if(l2)x.fillText(l2,W/2,Y0+FH+(nom?37:33))}
if(pausaT==null){const fi=p.sinFundido||tra?0:Math.max(0,1-tr/.35),fo=p.sinSalida||traS?0:Math.max(0,(tr-(Dd-.35))/.35);if(fi||fo){x.globalAlpha=Math.min(1,Math.max(fi,fo));x.fillStyle='#000';x.fillRect(0,0,W,H);x.globalAlpha=1}
if(tr>=Dd){siguiente();if(!vivo)return}}
const ms=performance.now()-tC;(window.A1ms=window.A1ms||{})[p.n.slice(0,3)]=Math.max(ms|0,(window.A1ms[p.n.slice(0,3)]||0)*.98|0);
pide()}
(async()=>{const T0=performance.now(),lista=pausaT!=null?[LISTA[iP]]:LISTA;window.A1tiempos={};
for(let i=0;i<lista.length;i++){const a=performance.now();try{lista[i].pre&&await lista[i].pre()}catch(e){window.A1err='recursos '+lista[i].n+': '+e.message;console.error('recursos',lista[i].n,e)}window.A1tiempos[lista[i].n]=Math.round(performance.now()-a);
cartel('PREPARING THE SCENE… '+Math.round((i+1)/lista.length*100)+' %');await new Promise(r=>setTimeout(r,0));if(!vivo)return}
window.A1carga=Math.round(performance.now()-T0);
if(pausaT==null)await Promise.race([Promise.all([...necesarias.map(n=>cargarVoz(n).then(v=>{VOCES[n]=v})),...sndNec.map(cargaSnd)]),new Promise(r=>setTimeout(r,6000))]);encadena();
window.A1voces=LISTA.map(p=>[p.n,+(p.k||1).toFixed(2),+durDe(p).toFixed(1),...p.voces.map(v=>v[0]+(VOCES[v[0]]&&VOCES[v[0]].dur?' '+VOCES[v[0]].dur.toFixed(1):' NO'))]);
if(!vivo)return;MUS.forzado=TEMA0;MUS.intForzado=0;AMB.forzado=DEF?DEF.amb||'nada':'pirata';if(BUS)volM(1);entra();window.A1lista=1;pide()})();
return LISTA.map(p=>p.n)}
window.cinematicaA1=cinematicaA1;
CINE.gema=gema;CINE.motivo=motivo;
window.cinematicaPeli=(peli,cb,opc={})=>cinematicaA1(cb,{...opc,peli});
})();
;
(()=>{
const{FW,FH,cl,lerp,ease,rep,azar,h2,ruido,fbm,rampa,tono,q,Lam,chapa,rejilla,liso,U,figura,tinte,figTinte,sn,pisa,D}=CINE;
const FRI=[150,190,255],ROJ=[255,70,60],CIA=[92,225,255];


const puente=(vis=[0,0,1])=>{const[ox,oy,e]=vis,vw=Q=>e===1&&!ox&&!oy?Q:SCN(T(Q,-ox,-oy),e),px=x=>(x-ox)*e,py=y=>(y-oy)*e,s=50,yT=40,yS=212,V=[112,52,416,100],L=new Lam(FW,FH),mW=chapa('#2a303c',{pw:54,ph:58,s:71,rem:2,oxi:.25}),mF=rejilla('#23272f',{pw:44,ph:9}),rT=rampa('#171a22');
L.rect(0,0,FW,FH,(Xs,Ys,i,j)=>{const X=ox+Xs/e,Y=oy+Ys/e;
if(Y<yT){const u=X%106;let t=.3+Y/yT*.28+(fbm(X*.05,Y*.2)-.5)*.16;if(u<8)t-=.12;else if(u<9.2)t+=.16;return q(rT,t,i,j)}
if(Y<yS)return(X>V[0]&&X<V[0]+V[2]&&Y>V[1]&&Y<V[1]+V[3])?null:mW(X,Y,i,j);
return mF(X,44*Math.log(1+(Y-yS)/22),i,j,(Y-yS)/66*.06)});
L.sdeg(0,py(yT),FW,20*e,'arr',.8).sdeg(0,py(yS),FW,9*e,'arr',.9);
const P=[],DD=[],x0=V[0],y0=V[1],x1=V[0]+V[2],y1=V[1]+V[3];
P.push(['r',x0-9,y0-9,V[2]+18,9,GM2,{rr:0}],['r',x0-9,y1,V[2]+18,7,GM2,{rr:0}],['r',x0-9,y0-9,9,V[3]+16,GM2,{rr:0}],['r',x1,y0-9,9,V[3]+16,GM2,{rr:0}],['r',x0+136,y0,6,V[3],GM3,{rr:0}],['r',x0+274,y0,6,V[3],GM3,{rr:0}],
['r',0,28,FW,5,'#5a5038',{rr:0}],['r',0,35,FW,2.6,'#3c4a5c',{rr:0}],...[150,490].flatMap(x=>[['r',x-22,yT-1,44,5,'#3a3f4c'],['r',x-18,yT+3,36,2.4,'#cfe6ff',{glow:1}]]));
for(let i=0;i<22;i++)DD.push(['e',x0-4.5,y0+i*5,.8,.8,'#7a8096',.9],['e',x1+4.5,y0+i*5,.8,.8,'#7a8096',.9]);for(let i=0;i<40;i++)DD.push(['e',x0+i*10.6,y0-4.5,.8,.8,'#7a8096',.9]);
DD.push(['r',x0-9,y0-9,V[2]+18,.7,'#7a7d86',1],['r',x0+136,y0,.8,V[3],'#5a5f6c',.9],['r',x0+274,y0,.8,V[3],'#5a5f6c',.9]);
P.push(['p',[98,160,542,160,550,178,90,178],'#3a4152'],['r',90,178,460,34,'#262b37',{rr:0}],...rep(7,i=>['r',112+i*61,163,46,11,'#0b151c',{rr:1}]),...rep(8,i=>['r',96+i*57,184,50,22,i%2?'#2c3240':'#293039']));
for(let i=0;i<7;i++){const x=114+i*61,c=i%3===1?'#ffb35a':'#5ce1ff',c2=i%3===1?'#8a5a2a':'#2a7a94';DD.push(['r',x,165,10+i%4*5,.7,c,1],['r',x,167.4,30,.7,c2,1],['r',x,169.8,18+i%3*6,.7,c2,1],['r',x+36,165,4,6,i%2?'#5cff9a':'#ff4d6d',.9])}
DD.push(['r',98,160,444,.7,'#6a7088',1],...rep(8,i=>[['r',100+i*57,188,10,1,'#c9a227',.8],['e',140+i*57,202,1.2,1.2,'#6a7088',.9]]),...rep(30,i=>['r',104+i*14.6,174.6,5,1.6,['#8a90a4','#ff4d6d','#ffd34d','#5cff9a'][i%4],.8]));
P.push(['r',16,66,76,58,GM3,{rr:3}],['r',21,71,66,48,'#08131a',{rr:1}],['r',24,134,60,40,'#2c3240'],['r',30,140,22,28,'#232832'],['r',56,140,22,28,'#232832'],
['r',552,62,72,70,GM3,{rr:3}],...rep(4,i=>['e',572+(i%2)*32,82+(i>>1)*30,11,11,'#0b151c']),['r',606,140,7,72,'#5a5038',{rr:0}],['r',596,140,5,72,'#3c4a5c',{rr:0}],['r',560,150,11,28,'#a02a2a',{rr:3}],['r',563,145,5,6,GM2]);
DD.push(...rep(6,i=>['l',21,75+i*8,87,75+i*8,.4,'#12333e',.4]),...rep(8,i=>['l',25+i*8,71,25+i*8,119,.4,'#12333e',.4]),['e',54,95,14,10,'#1c6a7c',.5],['e',54,95,7,5,'#2a9ab4',.6],['r',70,84,2,2,'#ff4d6d',1],['r',38,106,2,2,'#5cff9a',1],['l',54,95,70,85,.5,'#ffd34d',.9],
...rep(4,i=>{const cx=572+(i%2)*32,cy=82+(i>>1)*30,a=-2.2+i*.9;return[['e',cx,cy,9,9,'#12333e',.4],['l',cx,cy,cx+Math.cos(a)*7,cy+Math.sin(a)*7,.7,i===2?'#ff4d6d':'#5ce1ff',1]]}),['r',16,66,76,.7,'#6a6d76',1],['r',552,62,72,.7,'#6a6d76',1],['r',562,156,2,16,'#e06a6a',.9]);
P.push(['r',298,150,44,66,'#5a2028',{rr:7}],['r',304,156,32,40,'#6a2a32',{rr:4}],['r',313,214,14,20,GM3,{rr:0}],['e',320,236,20,4,GM2]);DD.push(...rep(6,i=>['e',310+(i%3)*10,166+(i/3|0)*14,.9,.9,'#3a1218',.2]),['r',298,150,44,.8,'#8a3a44',1]);
L.piezas(vw([...P,...DT(DD)]));L.selip(px(320),py(238),26*e,3.4*e);
const lamps=[[150,44,170,.85,FRI],[490,44,170,.85,FRI],[320,172,190,.5,CIA],[54,95,60,.6,CIA],[588,96,60,.5,CIA]].map(l=>[px(l[0]),py(l[1]),l[2]*e,l[3],l[4]]);L.luz(lamps,.36,{ap:1.05});
const F2=new Lam(FW,FH),Q=[],E=[];
Q.push(['r',290,198,11,30,'#4a1a22',{rr:3}],['r',339,198,11,30,'#4a1a22',{rr:3}],['r',299,214,42,14,'#4a1a22',{rr:3}],['r',288,196,15,5,GM2,{rr:2}],['r',337,196,15,5,GM2,{rr:2}]);
for(const x of[176,470]){Q.push(['p',[x-30,206,x+30,206,x+34,218,x-34,218],'#3a4152'],['r',x-34,218,68,34,'#262b37',{rr:0}],['r',x-22,208,44,8,'#0b151c',{rr:1}]);E.push(['r',x-20,209.6,14,.7,'#5ce1ff',1],['r',x-20,212,30,.7,'#2a7a94',1],['r',x+12,209.6,6,4,'#ffb35a',.9],['r',x-30,206,60,.7,'#6a7088',1],['r',x-28,226,18,1,'#c9a227',.8])}
Q.push(['r',380,214,26,30,'#2c3240',{rr:1}],['p',[376,208,410,208,406,214,380,214],'#454c5e'],['e',393,209,8,2,'#0b151c']);E.push(['e',393,209,5,1.2,'#2a7a94',.8],['r',376,208,34,.7,'#6a7088',1]);
F2.piezas(vw([...Q,...DT(E)]));F2.luz(lamps,.36,{ap:1.05});
return{im:L.fin(),fg:F2.fin(),s:s*e,e,k:2.5*e,vent:[px(V[0]),py(V[1]),V[2]*e,V[3]*e],cap:[px(320),py(242)],trip:[[px(176),py(240)],[px(470),py(240)]],carta:[px(393),py(186)],lamps}};
const amarras=hull=>{const Fo=new Lam(FW,FH),mB=liso('#0f131b',{gr:.34,s:4}),Ca=new Lam(FW,FH),mC=chapa(hull,{pw:118,ph:64,s:5,rem:2,oxi:.5});
Fo.rect(0,0,FW,FH,(X,Y,i,j)=>mB(X,Y,i,j,-Y/FH*.1));
Fo.piezas([['r',0,30,FW,10,'#1c212c',{rr:0}],['r',0,96,FW,6,'#1a1e28',{rr:0}],...rep(9,i=>['r',40+i*70,-4,8,110,'#161a23',{rr:0}]),...DT([...rep(26,i=>['r',14+i*24.6,58+(i%3)*9,3,1.6,i%5?'#ffb35a':'#ff5a4a',.9]),...rep(9,i=>['r',40+i*70,-4,1,110,'#2c3444',.9])])]);
Fo.luz([[320,60,300,.6,FRI]],.4);
const ye=X=>172-X*.03;Ca.pol([0,ye(0),FW,ye(FW),FW,FH,0,FH],(X,Y,i,j)=>mC(X,Y-ye(X)+6,i,j));
const P=[['p',[0,ye(0)-5,FW,ye(FW)-5,FW,ye(FW)+5,0,ye(0)+5],tono(hull,-.12)]],DD=[['l',0,ye(0)-5,FW,ye(FW)-5,.8,tono(hull,.2),1]],BIT=[[196,ye(196)-6],[452,ye(452)-6]];
for(const[x,y]of BIT){P.push(['r',x-30,y-4,60,12,GM2,{rr:3}],['r',x-8,y-20,16,18,GM3,{rr:3}],['r',x-16,y-24,32,7,GM2,{rr:3}]);DD.push(['r',x-30,y-4,60,.8,'#8a8d96',1],...rep(4,i=>['e',x-22+i*14.6,y+3,1.6,1.6,'#9da0a8',.9]))}
for(let i=0;i<9;i++)DD.push(['p',[40+i*70,ye(40+i*70)+12,56+i*70,ye(56+i*70)+12,44+i*70,ye(44+i*70)+30,28+i*70,ye(28+i*70)+30],'#c9a227',.8]);
Ca.piezas([...P,...DT(DD)]);Ca.luz([[196,150,150,.9],[452,150,150,.9]],.4);
const G=cv2(80,130),c='#7a6a44';G[1].drawImage(raster(80,130,[['e',40,14,13,13,c],['e',40,14,6.4,6.4,'#0f131b'],['l',40,26,40,92,13,c],['l',40,92,62,110,13,c],['l',62,110,68,84,11,c],['p',[62,80,74,80,68,68],c],
...DT([['l',36,28,36,90,1.2,tono(c,.2),1],['l',44.5,30,44.5,90,1,tono(c,-.2),.2],['e',40,14,13,13,tono(c,.14),.8],['e',40,14,10,10,c,.5],...rep(5,i=>['l',34,36+i*12,46,40+i*12,.8,tono(c,-.22),.2]),['e',40,60,2.4,2.4,'#b8a060',.9]])]),-1,-1);
return{fondo:Fo.fin(),casco:Ca.fin(),garfio:G[0],bitas:BIT,de:[[60,-20],[590,-20]]}};
const roca=(L,cx,cy,rx,ry,sd,rp,osc=0)=>{const Hh=(x,y)=>{const u=(x-cx)/rx,v=(y-cy)/ry,e=1-u*u-v*v+(fbm(x*.9/Math.sqrt(rx)+sd,y*.9/Math.sqrt(rx))-.5)*.8;return e<=0?-1:Math.sqrt(Math.min(1,e))*rx*.55+fbm(x*.12+sd,y*.12)*rx*.2};
L.zona(cx-rx*1.5,cy-ry*1.5,cx+rx*1.5,cy+ry*1.5,(X,Y,i,j)=>{const h=Hh(X,Y);if(h<0)return null;const a=Hh(X+.6,Y),b=Hh(X,Y+.6),dx=a<0?-3:(a-h)/.6,dy=b<0?-3:(b-h)/.6,n=1/Math.sqrt(dx*dx+dy*dy+1);
return q(rp,.14+.62*Math.max(0,(dx*.55+dy*.62+.56)*n)-osc+(ruido(X*1.3,Y*1.3)-.5)*.06,i,j)})};
const cinturon=()=>{const rnd=azar(77),L=new Lam(FW,FH),rp=rampa('#4a444c'),rp2=rampa('#5a4c44'),Fg=new Lam(FW,FH),rp3=rampa('#1c1a22');
for(let i=0;i<90;i++){const u=rnd(),x=rnd()*FW,y=70+(x/FW)*-30+(rnd()-.5)*(60+u*90)+u*40,r=1.6+rnd()*rnd()*9;roca(L,x,y,r,r*(.6+rnd()*.4),i*7.3,rnd()<.3?rp2:rp,.14)}
for(const[x,y,r,k]of[[130,96,30,.7],[250,60,20,.8],[372,104,44,.62],[476,70,26,.75],[560,120,36,.7],[60,150,22,.8],[610,54,18,.8]])roca(L,x,y,r,r*k,x*.37,rp,.04);
L.luz([[420,40,360,.7,FRI]],.5);
for(const[x,y,r,k]of[[-20,250,96,.7],[640,236,110,.62],[300,330,120,.5]])roca(Fg,x,y,r,r*k,x*.21+9,rp3,.1);
return{im:L.fin(),fg:Fg.fin()}};
function comunes(K,lugar='kessa'){const{f,A,nec,fg,suma,halo,estrellas,gira90,cap}=K;
const nave=(lg,dir='der')=>nec('nave:'+lg+dir,()=>{const NV=P.nave||{},sh=SHIPS.find(x=>x.id===NV.id)||SHIPS[0],[w,h]=tamNave(sh),kk=lg/h,im=raster(Math.ceil(w*kk),Math.ceil(h*kk),SCN(shipP(NV.up||{canon:1,torretas:0,motor:1,escudo:0,blindaje:0,garfio:0},sh,NV.salas),kk));return dir==='der'?gira90(im):im});
const casco=()=>(SHIPS.find(x=>x.id===(P.nave||{}).id)||SHIPS[0]).hull||'#74777f';
const tobera=(x,y,an,t,fu=1)=>suma(()=>{for(const d of[-.3,.3]){const Y=y+d*an,l2=(18+Math.sin(t*31+d*9)*4)*fu;f.fillStyle='rgba(120,200,255,.55)';f.fillRect(x-l2,Y-2,l2,4);f.fillStyle='rgba(220,245,255,.8)';f.fillRect(x-l2*.5,Y-1,l2*.5,2);halo(x-4,Y,12*fu,'rgba(90,170,255,.6)')}});
const tobArr=(x,y,an,t,fu=1)=>suma(()=>{for(const d of[-.3,.3]){const X=x+d*an,l2=(16+Math.sin(t*31+d*9)*4)*fu;f.fillStyle='rgba(120,200,255,.55)';f.fillRect(X-2,y,4,l2);f.fillStyle='rgba(220,245,255,.8)';f.fillRect(X-1,y,2,l2*.5);halo(X,y+4,11*fu,'rgba(90,170,255,.6)')}});
const caza=k=>nec('caza:'+k,()=>gira90(raster(Math.ceil(36*k)+1,Math.ceil(33*k)+1,SCN(CAZA(),k)),1));
const ventanal=(d,fn)=>{const[x,y,w,h]=d.vent;f.save();f.beginPath();f.rect(x,y,w,h);f.clip();f.fillStyle='#04050b';f.fillRect(x,y,w,h);fn(x,y,w,h);f.restore()};
const dotacion=(d,o={})=>{const C=fg('cap',d.k),TA=fg('triA',d.k),TB=fg('triB',d.k),sen=o.sentado??1;
pisa(f,TA[0],d.trip[0][0],d.trip[0][1],{so:0});pisa(f,TB[0],d.trip[1][0],d.trip[1][1],{so:0,fl:1});
pisa(f,C[0],d.cap[0]+(o.cx||0)*(d.e||1),d.cap[1],{dy:sen*13*(d.e||1),rec:d.cap[1]-(12*sen-1)*(d.e||1),so:0});f.drawImage(d.fg,0,0)};

const PM=[160,136,2],medio=()=>{const d=nec('puenteM',()=>puente(PM));for(const n of['cap','triA','triB'])fg(n,d.k);return d};
const cielo=(sx,sy,lg=lugar)=>CINE.pintaCielo(f,lg,sx,sy);
const tinta=(col,a)=>{f.save();f.globalCompositeOperation='multiply';f.fillStyle=col;f.globalAlpha=a;f.fillRect(0,0,FW,FH);f.restore()};
const letras=(txt,cx,y,px,t,t0,col,cada=.09)=>{f.font=px+'px "Jersey 10"';f.textAlign='left';const w=f.measureText(txt).width;let x=cx-w/2;[...txt].forEach((ch,i)=>{const k=ease((t-t0-i*cada)/.35);if(k>0){f.globalAlpha=k;f.fillStyle='#0f0e16';f.fillText(ch,x+1,y+1-(1-k)*26);f.fillStyle=col;f.fillText(ch,x,y-(1-k)*26)}x+=f.measureText(ch).width});f.globalAlpha=1};
return{nave,casco,tobera,tobArr,caza,ventanal,dotacion,tinta,letras,cielo,medio}}
function planosA2(K,parte){const{f,F,A,nec,fg,luz,cono,suma,halo,estrellas,motas,paso,gema,motivo,golpe,nota,sacudir,cap,fem,TR0}=K,{nave,casco,tobera,caza,ventanal,dotacion,tinta,letras,cielo}=comunes(K);
const PL=[];
PL[0]={n:'A2 P01 · El puente del carguero',dur:5.6,musica:2,son:[[.75,'golpeMetal'],[.9,'fx_salto',.7],[1,'fx_consola',.5],[1.7,'pistola'],[2.5,'pistola'],[3.1,'pistola'],[3.9,'pistola'],[4.6,'pistola']],ton:[[.9,()=>{for(let i=0;i<9;i++)nota(46+i*5+(i%2)*9,i*.3,.5,.12,'sawtooth')}]],
pre(){const d=nec('puente',puente);for(const n of['cap','triA','triB'])fg(n,d.k);fg('pir',1.1)},
dib(t){const d=A.puente,PI=fg('pir',1.1),sen=ease((t-.45)/.3);
ventanal(d,(x,y,w,h)=>{const g=f.createLinearGradient(0,y,0,y+h);g.addColorStop(0,'#0d1119');g.addColorStop(1,'#1b202b');f.fillStyle=g;f.fillRect(x,y,w,h);
f.fillStyle='#232936';f.fillRect(x,y+22,w,30);f.fillStyle='#151922';for(let i=0;i<7;i++)f.fillRect(x+20+i*66,y,7,60);f.fillStyle='#2a303c';f.fillRect(x,y+62,w,h);
for(let i=0;i<24;i++){f.fillStyle=i%5?'#ffb35a':'#ff5a4a';f.fillRect(x+8+i*17.4,y+30+(i%3)*5,2,1.34)}
for(let i=0;i<9;i++){f.fillStyle='#c9a227';f.fillRect(x+i*50-(t*6%50),y+64,24,1.34)}
for(let i=0;i<8;i++){const iz=i%2,X=iz?x-20+t*(26+i*3)+i*12:x+w+20-t*(26+i*3)-i*12,Y=y+h-3-(i%3)*5;pisa(f,PI[paso(t+i*.13,7)],X,Y,{fl:!iz,so:.3});
if(Math.sin(t*7.3+i*2.1)>.93)suma(()=>{halo(X+(iz?12:-12),Y-16,12,'rgba(255,220,120,.9)');f.strokeStyle='rgba(255,220,110,.8)';f.lineWidth=.67;f.beginPath();f.moveTo(X+(iz?12:-12),Y-16);f.lineTo(x+w/2+(i-4)*20,y+h+30);f.stroke()})}});
f.drawImage(d.im,0,0);dotacion(d,{sentado:sen});
if(t>.72&&t<.8)sacudir(.12);for(const ts of[1.7,2.5,3.1,3.9,4.6])if(t>ts&&t<ts+.06)sacudir(.1);
const arr=cl((t-.9)/2.4);luz(.34-arr*.08+(Math.sin(t*37)>.6&&arr<1?.12:0),[{x:320,y:150,r:330,f:.9},{x:320,y:176,r:150,col:'rgba(92,225,255,.4)',a:.3*arr,f:0},{x:320,y:10,r:260,col:'rgba(255,60,40,.3)',a:.3+.2*Math.sin(t*6.4),f:0}])}};
const TB1=1.5,TB2=2.7;
PL[1]={n:'A2 P02 · Las amarras',dur:4.8,musica:3,amb:'amb_hangar',son:[[.1,'fx_cruje',.6],[TB1,'golpeMetal'],[TB1,'fx_amarras'],[TB1+.04,'explosion'],[TB2,'golpeMetal'],[TB2,'fx_amarras'],[TB2+.04,'explosion']],ton:[[.1,()=>{for(let i=0;i<14;i++)nota(900+Math.sin(i*2.1)*300,i*.09,.12,.025,'sawtooth')}],[TB1,()=>golpe(.3)],[TB2,()=>golpe(.34)]],
pre(){nec('amarras',()=>amarras(casco()))},
dib(t){const d=A.amarras,sal=ease((t-3.1)/1.5),cy=sal*sal*150,tens=t<TB2?Math.sin(t*46)*(.6+t*.5):0;
f.drawImage(d.fondo,0,0);
const eslab=(x1,y1,x2,y2,n,rot)=>{for(let i=0;i<n;i++){const u=(i+.5)/n,X=lerp(x1,x2,u),Y=lerp(y1,y2,u),a=Math.atan2(y2-y1,x2-x1)+(i%2?0:1.57)*.0;f.save();f.translate(sn(X),sn(Y));f.rotate(a+(rot||0)*i);f.fillStyle='#0f0e16';f.beginPath();f.ellipse(0,0,i%2?9:7,i%2?4.4:6,0,0,6.283);f.fill();f.fillStyle=i%2?'#8a7a52':'#6e6040';f.beginPath();f.ellipse(0,0,i%2?7.6:5.6,i%2?3:4.6,0,0,6.283);f.fill();f.fillStyle='#0f131b';f.beginPath();f.ellipse(0,0,i%2?4.6:2.4,i%2?1:2.4,0,0,6.283);f.fill();f.restore()}};
d.bitas.forEach(([bx,by],i)=>{const tb=i?TB2:TB1,rt=t-tb,[dx,dy]=d.de[i],ax=bx+(i?-4:4),ay=by-96+tens*(i?-1:1);
if(rt<0){eslab(ax,ay,dx,dy,9);f.drawImage(d.garfio,sn(ax-40),sn(ay-14))}
else{const q2=Math.min(rt,2),mx=lerp(ax,dx,.45),my=lerp(ay,dy,.45),lat=Math.sin(rt*9)*Math.exp(-rt*1.6)*60*(i?1:-1);
eslab(mx+lat,my-rt*40,dx,dy,5,.0);eslab(ax,ay+cy,mx+q2*30*(i?1:-1),my+q2*q2*90+cy*.4,4,q2*.5);
f.save();f.translate(sn(ax),sn(ay+cy));f.rotate(Math.sin(rt*7)*Math.exp(-rt*1.2)*.5*(i?-1:1));f.drawImage(d.garfio,-40,-14);f.restore();
if(rt<.5)suma(()=>{halo(mx,my,50*(1-rt*2),'rgba(255,230,160,.9)');for(let k=0;k<16;k++){const a=k*1.7+i,v=60+k*17;f.fillStyle='#ffe9a8';f.fillRect(mx+Math.cos(a)*v*rt,my+Math.sin(a)*v*rt+rt*rt*160,1,1)}});
if(rt<.08)sacudir(.45)}});
f.drawImage(d.casco,0,sn(cy));
if(sal>0)suma(()=>halo(320,FH+40-cy*.2,260*sal,'rgba(90,170,255,.5)'));
luz(.3,[{x:320,y:140,r:360,f:.95},{x:320,y:FH,r:240,col:'rgba(90,170,255,.5)',a:.5*sal,f:0}])}};
PL[2]={n:'A2 P03 · La salida',dur:8,musica:3,amb:'amb_espacio',voz:[['a2_narr',1.1,'voz',{d:3.8}]],son:[[.2,'salto'],[3,'fx_paso_nave',.8],[6.2,'laser'],[6.6,'laser'],[7,'laser'],[7.3,'laser']],
pre(){nec('garfio',D.garfio);CINE.cieloLugar('kessa');nave(22);nave(170);caza(.3);caza(1.25);nec('garfioP',()=>{const g=A.garfio.im,[c,x]=cv2(Math.ceil(g.width/3),Math.ceil(g.height/3));x.imageSmoothingEnabled=true;x.drawImage(g,0,0,g.width/3,g.height/3);return c})},
dib(t){const d=A.garfio;
if(t<3.3){
const pan=t*10,gx=-20-pan;cielo(pan*.25,40);estrellas(t,2.2);f.drawImage(d.im,gx,0);
suma(()=>halo(gx+d.hangar[0],d.hangar[1],60,'rgba(255,150,60,.3)'));
const k=ease(t/2.6),nv=nave(22),X=gx+d.hangar[0]+k*k*420,Y=d.hangar[1]-4+k*46;suma(()=>{for(let i=1;i<14;i++){f.fillStyle=`rgba(120,200,255,${.4*(1-i/14)})`;f.fillRect(X-i*(3+k*9),Y+nv.height/2-1+i*.4*-k,3+k*9,2)}halo(X,Y+nv.height/2,14,'rgba(90,170,255,.8)')});
f.drawImage(nv,sn(X),sn(Y));
for(let i=0;i<5;i++){f.fillStyle='#8a7a52';f.fillRect(sn(X-8-i*5-k*i*6),sn(Y+6+Math.sin(t*9+i)*3+i),1.6,1)}
if(t>1.9){const cz=caza(.3);for(let i=0;i<3;i++){const u=cl((t-1.9-i*.25)/1.6),X2=gx+[40,130,410][i]+u*u*300,Y2=[214,250,250][i]-u*30+u*u*10;f.drawImage(cz,sn(X2),sn(Y2));f.fillStyle='rgba(255,170,90,.8)';f.fillRect(sn(X2-3-u*8),sn(Y2+4),3+u*8,.67)}}
luz(.3,[{x:gx+d.hangar[0],y:130,r:340},{x:FW/2,y:FH/2,r:440,f:.55}])}
else{
const u=t-3.3,nv=nave(170),X=120+u*34,Y=118-nv.height/2+Math.sin(t*.9)*2;cielo(60+u*6,60);
f.save();f.translate(-u*30,0);estrellas(t,26);f.restore();f.drawImage(A.garfioP,sn(30-u*22),sn(150-u*4));
for(let i=0;i<7;i++){const a=t*3+i*2.3;f.fillStyle='#0f0e16';f.fillRect(sn(X-20-i*16-u*5),sn(Y+nv.height/2+Math.sin(a)*16+i*2)-1,5,3.4);f.fillStyle='#8a7a52';f.fillRect(sn(X-19-i*16-u*5),sn(Y+nv.height/2+Math.sin(a)*16+i*2),3,1.6)}
tobera(X+4,Y+nv.height/2,nv.height*.5,t,1.6);f.drawImage(nv,sn(X),sn(Y));
const cz=caza(1.25);for(let i=0;i<3;i++){const k=ease((u-.9-i*.3)/2.6),X2=-80+k*(X-40-i*46)+60*k,Y2=[40,186,226][i]+Math.sin(t*2+i)*4;f.drawImage(cz,sn(X2),sn(Y2));suma(()=>{f.fillStyle='rgba(255,170,90,.7)';f.fillRect(X2-14,Y2+cz.height/2-1,14,2);
if(u>2.8&&Math.sin(t*19+i*2)>.5){f.strokeStyle='rgba(255,90,70,.9)';f.lineWidth=1.34;const tx=X+40+i*30,ty=Y+nv.height/2+(i-1)*14;f.beginPath();f.moveTo(X2+cz.width,Y2+cz.height/2);f.lineTo(tx,ty);f.stroke();halo(tx,ty,12,'rgba(255,200,150,.9)')}});if(u>2.8&&Math.sin(t*19+i*2)>.93)sacudir(.08)}
luz(.26,[{x:X+80,y:120,r:300,f:.95},{x:X,y:Y+nv.height/2,r:120,col:'rgba(90,170,255,.6)',a:.5,f:0}])}}};
const kO=1.8;
PL[3]={n:'A2 P04 · El holograma',dur:10.4,musica:1,voz:[['a2_ojo',1.2,'ojoH',{d:6}],['a2_cap',7.6,'cap',{d:2.4}]],son:[[.5,'fx_holo_on',.8],[1.1,'fx_radio',.4],[10,'click'],[10,'fx_holo_off']],
pre(){const d=nec('puente',puente);for(const n of['cap','triA','triB'])fg(n,d.k);nec('ojoHolo',()=>fg('ojo',kO).map(F2=>{const G=figTinte(F2,'#ff2a3a',.5),x=G.im.getContext('2d');x.globalCompositeOperation='destination-out';for(let y=0;y<G.im.height;y+=1.34){x.fillStyle='rgba(0,0,0,.4)';x.fillRect(0,y,G.im.width,.45)}return G}))},
dib(t){const d=A.puente,en=ease((t-.5)/.5),fu=1-ease((t-10)/.2),hx=250,hy=264,par=(Math.sin(t*23)>.86?.5:1)*(Math.sin(t*5.1)>.97?.3:1);
ventanal(d,(x,y,w,h)=>{estrellas(t,.5,x,y,w,h,150);suma(()=>halo(x+w*.7,y+h*.3,90,'rgba(60,80,160,.18)'))});
f.drawImage(d.im,0,0);
dotacion(d);
const al=en*fu;if(al>0){suma(()=>{cono(hx,hy,-1.57,.5,150,`rgba(255,50,60,${.07*al})`);halo(hx,hy,26,`rgba(255,70,80,${.7*al})`)});
f.save();f.translate(0,hy);f.scale(1,Math.max(.02,fu));f.translate(0,-hy);pisa(f,A.ojoHolo[0],hx+(Math.sin(t*31)>.95?2:0),hy-4,{al:.92*al*par,so:0});f.restore();suma(()=>halo(hx,hy-70,70,`rgba(255,40,50,${.3*al*par})`))}
if(t>10&&t<10.2)suma(()=>halo(hx,hy-60,140*(t-10)/.2,'rgba(255,200,200,.7)'));
tinta('rgb(255,150,150)',.5*al);
luz(.4,[{x:320,y:150,r:320,f:.85},{x:hx,y:hy-60,r:150,col:'rgba(255,50,60,.6)',a:.45*al,f:al}])}};
const MAPA=rep(46,i=>{const g=i%3,cx=[-150,0,150][g],cy=[10,-26,6][g];return[cx+(h2(i,5)-.5)*90,cy+(h2(i,6)-.5)*50,(h2(i,7)-.5)*70,h2(i,8)>.8]});
PL[4]={n:'A2 P05 · La carta proyecta la ruta',dur:9.6,musica:2,voz:[['a2_trip_'+(fem?'f':'m'),2.6,'tripA',{d:6.4}]],son:[[.4,'fx_fragmento',.8],[1.2,'fx_holo_on',.6]],ton:[[.9,()=>motivo(.09)],[2,()=>motivo(.06)]],
pre(){const d=nec('puente',puente);for(const n of['cap','triA','triB'])fg(n,d.k)},
dib(t){const d=A.puente,sube=ease((t-.4)/1.2),pr=ease((t-1.2)/1.6),gx=d.carta[0],gy=d.carta[1]-sube*14+Math.sin(t*1.6)*1.4,gl=.5+.5*Math.sin(t*3);
ventanal(d,(x,y,w,h)=>estrellas(t,.5,x,y,w,h,150));f.drawImage(d.im,0,0);dotacion(d);
tinta('rgb(150,220,255)',.5*pr);
if(pr>0)suma(()=>{cono(gx,gy,-1.57,1.25,260,`rgba(92,225,255,${.05*pr})`);cono(gx,gy,-1.57,.7,260,`rgba(92,225,255,${.05*pr})`);const a=t*.22,ca=Math.cos(a),sa=Math.sin(a),cx=320,cy=96,pt=([X,Y,Z])=>[cx+(X*ca-Z*sa)*pr,cy+Y*pr+(X*sa+Z*ca)*.12];
for(const m of MAPA){const[X,Y]=pt(m),b=.5+.5*Math.sin(t*2+m[0]);f.fillStyle=`rgba(190,245,255,${(.5+.5*b)*pr})`;f.fillRect(sn(X),sn(Y),m[3]?1.34:.67,m[3]?1.34:.67);if(m[3])halo(X,Y,6,`rgba(92,225,255,${.5*pr})`)}
const R3=[[-150,10,0],[0,-26,0],[150,6,0]].map(pt);f.strokeStyle=`rgba(255,70,90,${.9*pr})`;f.lineWidth=1;f.beginPath();R3.forEach(([X,Y],i)=>i?f.lineTo(X,Y):f.moveTo(X,Y));f.stroke();
R3.forEach(([X,Y],i)=>{f.strokeStyle=`rgba(190,245,255,${.5*pr})`;f.lineWidth=.5;f.beginPath();f.ellipse(X,Y,40*pr,14*pr,0,0,6.283);f.stroke();halo(X,Y,10+gl*4,`rgba(255,70,90,${(i===0?.9:.5)*pr})`)});
halo(gx,gy,40+gl*8,'rgba(92,225,255,.6)')});
if(sube>0)gema(f,gx,gy,8,t*.9,{});
motas(t,'160,235,255',60,.5*pr);
luz(.46,[{x:gx,y:gy,r:150+pr*220,col:'rgba(92,225,255,.5)',a:.4,f:.9},{x:320,y:96,r:240*pr,f:.6}])}};
PL[5]={n:'A2 P06 · Título',dur:7,musica:3,amb:'amb_espacio',son:[[1.6,'fx_subida'],[3.2,'fx_golpe_titulo']],ton:[[3.2,()=>golpe(.4)]],
pre(){nec('cinturon',cinturon);CINE.cieloLugar('kessa');nave(30)},
dib(t){const d=A.cinturon,nv=nave(30),u=ease(t/7);cielo(20+t*2,30);estrellas(t,1.2);f.drawImage(d.im,sn(-t*2.4),0);
const X=150+u*190,Y=196-u*70;K.suma(()=>{for(let i=1;i<10;i++){f.fillStyle=`rgba(120,200,255,${.5*(1-i/10)})`;f.fillRect(X-i*4,Y+nv.height/2-.6+i*1.2,4,1.34)}halo(X,Y+nv.height/2,8,'rgba(90,170,255,.8)')});f.drawImage(nv,sn(X),sn(Y));
f.drawImage(d.fg,sn(-t*9),0);
luz(.3,[{x:420,y:60,r:420,f:.9}]);
letras('THE LEVIATHAN’S',FW/2,92,24,t,1.5,'#e8d6a8',.06);letras('SHADOW',FW/2,132,50,t,2.4,'#f2c14e');const a=ease((t-3.8)/.8);f.globalAlpha=a;f.textAlign='center';f.fillStyle='#2a5a6a';f.fillRect(FW/2-90,144,180,.34);f.font='9px Silkscreen';f.fillStyle='#9fe8f8';f.fillText('T H E   V O I D   C H A R T',FW/2,158);f.globalAlpha=1}};
return parte==='a'?PL.slice(0,3):parte==='b'?PL.slice(3):PL}
function planosA3(K){const{f,F,A,nec,fg,luz,cono,suma,halo,estrellas,motas,paso,gema,motivo,golpe,nota,sacudir,cap,fem,gira90,TR0}=K,{nave,tobera,tobArr,ventanal,dotacion,tinta,letras,cielo}=comunes(K);
const PL=[],rnd=azar(9),RESTOS=rep(90,i=>({a:h2(i,1)*6.283,v:.3+h2(i,2),r:1+h2(i,3)*3.4,p:h2(i,4)*9}));
const acor=k=>nec('acor:'+k,()=>CINE.curte(raster(Math.ceil(128*k),Math.ceil(84*k),SCN(ACORAZADO(),k)),{tipo:'chapa',pw:6.5*k,ph:3.6*k,s:3}));
const fuego=(x,y,r,t,ph=0)=>suma(()=>{const b=.6+.4*Math.sin(t*17+ph);halo(x,y,r*(1+.2*b),'rgba(255,120,40,.55)');halo(x,y,r*.5,'rgba(255,230,150,.8)')});
const HAZ=[['120,255,150',-2.2],['110,150,255',-1.57],['170,245,255',-.95]];
const haces=(x,y,t,pr,lg=420,ab=.05)=>suma(()=>HAZ.forEach(([c,a],i)=>{const k=cl(pr*3-i);if(k<=0)return;const a2=a+(i===0?Math.sin(t*38)*.012:i===1?Math.sin(t*1.3)*.03:0),pu=i===2?.6+.4*Math.sin(t*1.6):1;cono(x,y,a2,ab*2.2,lg*k,`rgba(${c},${.07*pu})`);cono(x,y,a2,ab,lg*k,`rgba(${c},${.2*pu})`);cono(x,y,a2,ab*.3,lg*k,`rgba(${c},${.5*pu})`)}));
const CARAS3={2:'v',4:'b',5:'f',1:'n',6:'n'};
PL[0]={n:'A3 P01 · El golpe final',dur:4.8,musica:3,mudo:[2.6,9],son:[[.9,'explosion'],[1.5,'explosion'],[1,'fx_subida',.8],[2.1,'explosion'],[2.6,'explosionG']],
pre(){acor(5.4);nave(34);CINE.cieloLugar('kessa')},
dib(t){const ac=acor(5.4),nv=nave(34),ax=FW/2-ac.width/2+Math.sin(t*.4)*3,ay=-96;cielo(0,40);estrellas(t,1);f.drawImage(ac,sn(ax),sn(ay));
const X=-40+t*150,Y=206+Math.sin(t*2)*3;tobera(X+2,Y+nv.height/2,nv.height*.5,t,.6);f.drawImage(nv,sn(X),sn(Y));
const av=cl((t-.7)/1.9);for(let i=0;i<14;i++){const u=i/13,ed=t-.7-u*1.9;if(ed<0)break;const fx=ax+ac.width*(.14+u*.72),fy=ay+ac.height*(.5+Math.sin(i*2.3)*.12);fuego(fx,fy,10+Math.min(24,ed*40)+Math.sin(t*9+i)*3,t,i);if(ed<.1)sacudir(.14)}
if(t>2.6){const k=cl((t-2.6)/.5);suma(()=>halo(FW/2,ay+ac.height*.5,500*k,`rgba(255,240,210,${.9*(1-k*.6)})`));if(t<2.7)sacudir(.6)}
luz(.24,[{x:FW/2,y:110,r:420,f:.95},{x:ax+ac.width*(.14+av*.72),y:120,r:200,col:'rgba(255,130,50,.6)',a:.5,f:0}])}};
PL[1]={n:'A3 P02 · El Acorazado se parte',dur:9.6,musica:1,voz:[['a3_narr1',3,'voz',{d:3}]],son:[[1.4,'explosionG'],[2,'fx_cruje'],[4.5,'explosion'],[5.6,'fx_cruje',.7],[6.8,'explosion']],ton:[[1.5,()=>{for(let i=0;i<10;i++)nota(60-i*3,i*.3,.7,.12,'sawtooth')}]],
pre(){const ac=acor(2.5);CINE.cieloLugar('kessa');nec('mitades',()=>{const w=ac.width,h=ac.height,cor=[];for(let y=-4;y<=h+4;y+=9)cor.push([w*.5+(h2(y,3)-.5)*22,y]);
return[0,1].map(m=>{const[c,x]=cv2(w,h);x.beginPath();x.moveTo(m?w+4:-4,-4);cor.forEach(([X,Y])=>x.lineTo(X,Y));x.lineTo(m?w+4:-4,h+4);x.closePath();x.clip();x.drawImage(ac,0,0);return[c,tinte(c,'#07080d',.8)]})})},
dib(t){const ac=acor(2.5),w=ac.width,h=ac.height,u=ease(t/9.6),cx=FW/2,cy=132;cielo(0,30);estrellas(t,.6);
suma(()=>halo(cx,cy,150+u*60,'rgba(255,120,40,.3)'));
for(const r of RESTOS){const d2=u*(40+r.v*210),X=cx+Math.cos(r.a)*d2*.5,Y=cy+Math.sin(r.a)*d2*.9;f.fillStyle=r.p>6?'#8a97a6':'#424d5c';f.save();f.translate(sn(X),sn(Y));f.rotate(t*r.v+r.p);f.fillRect(-r.r,-r.r*.5,r.r*2,r.r);f.restore();if(r.p<1.5)fuego(X,Y,3,t,r.p)}
A.mitades.forEach(([im,osc],m)=>{const sg=m?1:-1;f.save();f.translate(sn(cx+sg*u*46),sn(cy+sg*u*10));f.rotate(sg*u*.2);f.drawImage(im,-w/2,-h/2);
f.globalAlpha=Math.floor(cl((t-2-m*1.4)/4.5)*5)/5;f.drawImage(osc,-w/2,-h/2);f.restore()});
for(let i=0;i<9;i++){const y=cy-h*.42+i*h*.105;for(const sg of[-1,1])fuego(cx+sg*(u*46+4)+Math.sin(i*3.1)*7,y+sg*u*10,(9+Math.sin(t*7+i*2)*3)*(1-u*.5),t,i+sg)}
if(t>1.4&&t<1.5)sacudir(.3);
luz(.26,[{x:cx,y:cy,r:300,f:.95},{x:cx,y:cy,r:240,col:'rgba(255,120,40,.5)',a:.5*(1-u*.5),f:0}])}};
PL[2]={n:'A3 P03 · Hask escapa',dur:5.6,musica:1,son:[[.2,'vapor'],[2,'fx_paso_nave',.6]],
pre(){CINE.cieloLugar('kessa');nec('capsula',()=>{const k=2,[c,x]=cv2(170,74);x.drawImage(raster(170,74,[['p',[10,22,22,12,30,22],AR3],['p',[10,52,22,62,30,52],AR3],['r',14,20,116,34,AR1,{rr:15}],['p',[128,22,150,30,158,37,150,44,128,52],AR4],['r',30,34,96,6,ARY,{rr:0}],['e',96,37,16,16,AR3],['e',96,37,13,13,'#0a1016'],['r',4,28,12,18,AR3,{rr:3}],
['p',[44,24,50,24,52,30,47,33,42,30],ARY],...DT([['r',14,20,116,1,'#b5c0cc',1],['r',20,50,104,1,AR3,.15],...rep(8,i=>['e',34+i*12,26,.9,.9,'#b5c0cc',.9]),...rep(8,i=>['e',34+i*12,48,.9,.9,AR3,.2]),['l',132,26,154,37,.7,'#b5c0cc',.9],['r',30,34,96,.8,'#f0d060',1],['e',96,37,16,16,'#8a97a6',.3]])]),-1,-1);
const H2=raster(...NUEVO2.haskarm.slice(0,2),SOB(PER_HASKARM(0)));x.save();x.beginPath();x.arc(96,37,12.4,0,6.283);x.clip();x.drawImage(H2,96-18.2*ESC_HASKA-1,37-11.2*ESC_HASKA-1);x.fillStyle='rgba(60,90,140,.28)';x.fillRect(80,20,34,34);x.restore();x.strokeStyle='rgba(220,240,255,.5)';x.lineWidth=.8;x.beginPath();x.arc(96,37,10,3.6,4.8);x.stroke();return c})},
dib(t){const X=120+t*54,Y=110+Math.sin(t*1.1)*5,c=A.capsula;cielo(t*30,50);f.save();f.translate(-t*26,0);estrellas(t,30);f.restore();
suma(()=>halo(60-t*40,170,200,'rgba(255,120,40,.3)'));for(const r of RESTOS){const XX=((r.a*140-t*(60+r.v*150))%900+900)%900-120,YY=r.p*30;f.fillStyle=r.p>6?'#8a97a6':'#2e3642';f.save();f.translate(sn(XX),sn(YY));f.rotate(t*r.v*2+r.p);f.fillRect(-r.r*1.6,-r.r*.8,r.r*3.2,r.r*1.6);f.restore()}
suma(()=>{f.fillStyle='rgba(159,232,255,.6)';f.fillRect(X-24-Math.sin(t*30)*5,Y+31,28,12);halo(X+4,Y+37,24,'rgba(159,232,255,.8)')});f.drawImage(c,sn(X),sn(Y));
for(let i=0;i<5;i++){const r=RESTOS[i],XX=((r.a*300-t*(260+i*60))%1100+1100)%1100-200;f.fillStyle='#0b0c12';f.save();f.translate(XX,40+i*52);f.rotate(t*(1+i*.3));f.fillRect(-16-i*4,-7,32+i*8,14);f.restore()}
luz(.3,[{x:X+96,y:Y+37,r:200,f:.95},{x:0,y:170,r:260,col:'rgba(255,120,40,.4)',a:.4,f:.4}])}};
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
PL[4]={n:'A3 P05 · La Frontera',dur:8.6,musica:1,mudo:[5.2,20],son:[[3.6,'fx_paso_nave',.6]],
pre(){nave(120);CINE.cieloLugar('kessa');nec('boya',()=>[1,.62,.36].map(k=>{const s2=k*1.5,[c,x]=cv2(Math.ceil(30*s2)+2,Math.ceil(70*s2)+2);x.drawImage(raster(Math.ceil(30*s2),Math.ceil(70*s2),SCN([['l',15,0,15,16,1.4,AR4],['p',[8,16,22,16,26,30,4,30],AR2],['r',5,30,20,22,AR1,{rr:2}],['p',[4,52,26,52,20,66,10,66],AR3],['r',7,36,16,4,ARY,{rr:0}],['e',15,23,3.4,3.4,'#16181e'],['l',4,30,-2,44,1,AR3],['l',26,30,32,44,1,AR3],
...DT([['r',5,30,20,.8,'#b5c0cc',1],['l',8,17,5,29,.6,'#9aa6b4',.9],['r',9,44,12,.6,AR3,.15],['r',9,47,8,.6,AR3,.15],['e',15,23,3.4,3.4,'#2a2f3a',.3]])],s2)),-1,-1);return tinte(c,'#080a12',.3+(1-k)*.3)}))},
dib(t){const nv=nave(120),X=-150+t*84,Y=150-nv.height/2,xf=350,cr=cl((X+nv.width-xf)/120);
cielo(40,60);const g=f.createLinearGradient(xf-140,0,xf+40,0);g.addColorStop(0,'rgba(60,24,10,.5)');g.addColorStop(1,'rgba(4,8,24,.7)');f.fillStyle=g;f.fillRect(0,0,FW,FH);
estrellas(t,.3,0,0,xf,FH,120);for(let i=0;i<70;i++){f.fillStyle=i%4?'#3a4a7a':'#9ab4ff';f.fillRect(sn(xf+10+h2(i,21)*(FW-xf)),sn(h2(i,22)*FH),.34,.34)}
suma(()=>halo(-40,200,260,'rgba(255,120,40,.4)'));for(let i=0;i<30;i++){const r=RESTOS[i];f.fillStyle='#2e3642';f.fillRect(sn(40+Math.cos(r.a)*r.v*130),sn(200+Math.sin(r.a)*r.v*90),r.r*1.4,r.r)}
const B=A.boya;for(const[k,y]of[[2,20],[2,52],[1,92],[0,170],[1,258],[2,300]]){const im=B[k];if(y>100&&y<200)continue;f.drawImage(im,sn(xf-im.width/2+(k-1)*-3),sn(y-im.height/2))}
tobera(X+3,Y+nv.height/2,nv.height*.5,t,.8);f.drawImage(nv,sn(X),sn(Y));
f.drawImage(B[0],sn(xf-B[0].width/2+3),sn(176-B[0].height/2+Math.sin(t*.7)*2));
luz(.3+cr*.14,[{x:X+60,y:150,r:190,f:.9},{x:0,y:200,r:300,col:'rgba(255,120,40,.4)',a:.4,f:.5}])}};
PL[5]={n:'A3 P06 · La grieta',dur:6.8,musica:0,amb:'amb_puente',voz:[['a3_narr2',2.6,'voz',{d:3.6}]],son:[[.9,'click'],[.9,'fx_cristal_rompe',.6],[1.9,'click'],[1.9,'fx_cristal_rompe',.9],[2.3,'golpeMetal']],ton:[[.9,()=>{nota(3200,0,.12,.1,'square');nota(180,0,.3,.12,'triangle')}],[1.9,()=>{nota(2600,0,.14,.1,'square');nota(150,0,.3,.12,'triangle')}]],
pre(){const d=nec('puente',puente);nec('capDes',()=>figTinte(figura(SOB(capArte2(cap,0,undefined,'base')),FIG2[0],FIG2[1],5,FIG2[2]),'#05060c',.72))},
dib(t){const d=A.puente,gr=cl((t-.9)/2.2)*(t>.9?1:0),roja=t<2.6,cx=FW/2,cy=124,lev=ease((t-3.4)/1.2);
f.fillStyle='#04060a';f.fillRect(0,0,FW,FH);
f.save();f.globalAlpha=.32;f.drawImage(d.im,-60,-10);f.restore();suma(()=>{for(const[X,Y,r]of[[90,170,30],[200,176,22],[470,172,26],[560,150,20],[150,44,30],[500,44,30]])halo(X,Y,r,'rgba(92,200,255,.14)')});
pisa(f,A.capDes,150,330-lev*40,{so:0,al:.8});
f.fillStyle='#0d1118';f.fillRect(0,236,FW,42);f.fillStyle='#2a303c';f.fillRect(0,236,FW,1.34);f.fillStyle='#161b25';f.beginPath();f.ellipse(cx,246,90,10,0,0,6.283);f.fill();
const gl=.5+.5*Math.sin(t*3);suma(()=>{halo(cx,cy,150+gl*10,`rgba(92,225,255,${.35+gr*.25})`);if(gr>0)for(let i=0;i<5;i++)cono(cx,cy-20+i*14,-2.6+i*.5,.04,300*gr,`rgba(220,250,255,${.08*gr})`)});
gema(f,cx+(t>.9&&t<1||t>1.9&&t<2?2:0),cy,58,t*.25,{grietas:gr,rojaOn:roja?1:0,enc:1});
if((t>.9&&t<.98)||(t>1.9&&t<1.98))sacudir(.16);
luz(.5,[{x:cx,y:cy,r:230,col:'rgba(92,225,255,.5)',a:.4}])}};
PL[6]={n:'A3 P07 · Tres luces',dur:10.4,musica:0,amb:'amb_puente',voz:[['a3_narr3',2.4,'voz',{d:5.4}]],son:[[1,'fx_fragmento',.8],[3.4,'fx_cristal',.6]],ton:[[1.2,()=>{for(let i=0;i<8;i++)nota(98,i*.07,.2,.07,'sawtooth')}],[3.4,()=>{nota(1568,0,1.6,.07);nota(2093,.1,1.6,.05)}],[5.6,()=>{nota(82,0,2.4,.14,'sine');nota(123,.2,2,.07,'sine')}]],
pre(){const d=nec('puente',puente);for(const n of['cap','triA','triB'])fg(n,d.k)},
dib(t){const d=A.puente,pr=cl((t-1)/6.6),gx=d.carta[0],gy=d.carta[1]-14+Math.sin(t*1.6)*1.4;
ventanal(d,(x,y,w,h)=>{estrellas(t,.3,x,y,w,h,150);for(let i=0;i<50;i++){f.fillStyle='#5a78c8';f.fillRect(sn(x+h2(i,41)*w),sn(y+h2(i,42)*h),.34,.34)}haces(gx,gy,t,pr,700,.03)});
f.drawImage(d.im,0,0);dotacion(d,{sentado:0,cx:-34});
haces(gx,gy,t,pr,150,.05);
suma(()=>halo(gx,gy,34,'rgba(200,250,255,.7)'));gema(f,gx,gy,9,t*.5,{grietas:1,rojaOn:0,caras:pr>.34?(pr>.67?CARAS3:{2:'v',4:'b',1:'n',6:'n'}):{2:'v',1:'n',6:'n'}});
suma(()=>HAZ.forEach(([c],i)=>{if(pr*3>i)halo([200,320,450][i],150,170,`rgba(${c},${.1+(i===2?.05*Math.sin(t*1.6):0)})`)}));
motas(t,'200,245,255',50,.5);
luz(.62,[{x:gx,y:gy,r:200,f:.9},{x:320,y:110,r:300*pr,f:.5}])}};
PL[7]={n:'A3 P08 · Las marcas',dur:8.4,musica:1,amb:'amb_puente',voz:[['a3_narr4',.6,'voz',{d:7.2}]],son:[[1,'fx_cristal',.6]],
dib(t){const cx=FW/2+60-t*14,cy=150-t*5,ap=ease((t-1)/2),varo=cap==='varo'&&t>4.6&&t<5.6;f.fillStyle='#04060a';f.fillRect(0,0,FW,FH);
suma(()=>{halo(cx,cy,300,'rgba(92,225,255,.22)');HAZ.forEach(([c,a],i)=>cono(cx,cy,a,.2,500,`rgba(${c},.05)`))});
gema(f,cx,cy,118,.5+Math.sin(t*.25)*.12,{grietas:1,rojaOn:0,caras:CARAS3});
f.save();f.globalAlpha=ap*.85;f.strokeStyle='#eafcff';f.fillStyle='#eafcff';f.lineWidth=.67;f.lineCap='round';f.translate(cx,cy);
for(let i=0;i<5;i++){f.beginPath();f.moveTo(-58+i*5,40);f.lineTo(-52+i*5,62);f.stroke()}f.beginPath();f.moveTo(-62,54);f.lineTo(-30,46);f.stroke();
f.font='9px Silkscreen';f.fillText('R. K.',14,-36);f.fillText('M+V',-70,-12);f.font='7px Silkscreen';f.fillText('3-11-08',22,92);f.beginPath();f.moveTo(20,89);f.lineTo(66,90);f.stroke();
f.beginPath();f.arc(40,24,11,0,6.283);f.moveTo(40,10);f.lineTo(40,38);f.moveTo(32,18);f.lineTo(48,30);f.stroke();
f.lineWidth=varo?1.6:.8;f.strokeStyle=varo?'#ffffff':'#eafcff';f.beginPath();f.moveTo(-24,96);f.lineTo(-14,108);f.lineTo(-20,118);f.lineTo(-8,132);f.stroke();f.restore();
if(varo)suma(()=>halo(cx-16,cy+114,30,'rgba(255,255,255,.5)'));
luz(.4,[{x:cx,y:cy,r:330,col:'rgba(92,225,255,.4)',a:.3}])}};
PL[8]={n:'A3 P09 · Tres rutas',dur:8.2,musica:2,amb:'amb_puente',voz:[['a3_trip_'+(fem?'f':'m'),.8,'tripA',{d:2.4}],['a3_cap',3.8,'cap',{d:3.4}]],son:[[5.8,'fx_subida',.8],[7.4,'fx_golpe_titulo',.9]],ton:[[7.4,()=>golpe(.35)]],
pre(){nec('bust',()=>[figura(artTrip2(K.tA,0),FIG2[0],FIG2[1],6.4,FIG2[2]),figura(SOB(capArte2(cap,0,undefined,'base')),FIG2[0],FIG2[1],6.4,FIG2[2])])},
dib(t){const[TA,C]=A.bust,z=ease(t/8.2)*6;f.fillStyle='#04050b';f.fillRect(0,0,FW,FH);estrellas(t,.3);
haces(320,300,t,1,520,.04);
f.fillStyle='#12151d';f.fillRect(206-z,0,14,FH);f.fillRect(424+z,0,14,FH);f.fillRect(0,0,FW,12);f.fillStyle='#232936';f.fillRect(206-z,0,1.34,FH);f.fillRect(424+z,0,1.34,FH);
pisa(f,TA,178-z,FH+34,{so:0});pisa(f,C,452+z,FH+34,{so:0,fl:1});
const gx=392+z,gy=176;suma(()=>halo(gx,gy,46,'rgba(170,245,255,.6)'));gema(f,gx,gy,13,t*.4,{grietas:1,rojaOn:0,caras:CARAS3});
suma(()=>{halo(170,120,200,'rgba(120,255,150,.1)');halo(320,90,200,'rgba(110,150,255,.12)');halo(480,120,200,'rgba(170,245,255,.1)')});
luz(.44,[{x:320,y:140,r:380,f:.8},{x:gx,y:gy,r:150,col:'rgba(170,245,255,.5)',a:.4}])}};
PL[9]={n:'A3 P10 · Victoria',dur:10,musica:3,son:[[0,'fx_subida',.6],[1.2,'victoria'],[1.2,'fx_golpe_titulo',.8]],
pre(){nave(96,'arr');CINE.cieloLugar('kessa')},
dib(t){const nv=nave(96,'arr'),X=FW/2-nv.width/2,Y=178+Math.sin(t*.8)*2;cielo(0,40);estrellas(t,.3);
haces(FW/2,Y+20,t,cl(t/2.4),520,.06);tobArr(FW/2,Y+nv.height-4,nv.width*.5,t,.5);f.drawImage(nv,sn(X),sn(Y));
luz(.3,[{x:FW/2,y:120,r:400,f:.9}]);
letras('VICTORY',FW/2,98,64,t,1.2,'#f2c14e',.16);const a=ease((t-3.4)/.8);f.globalAlpha=a;f.textAlign='center';f.fillStyle='#8a6a1a';f.fillRect(FW/2-150,110,300,.34);f.font='8px Silkscreen';f.fillStyle='#f4e8c0';f.fillText('THE ADMIRAL HAS FALLEN · ALL THREE SECTORS ARE YOURS',FW/2,124);f.globalAlpha=1;
if(t>1.2)motas(t,'255,220,120',60,.7)}};
PL[10]={n:'A3 P11 · Coda: el Comprador',dur:8.6,musica:0,mudo:[0,20],amb:null,voz:[['a3_com',2.2,'com',{d:3.6}]],son:[[1.5,'click'],[2.1,'fx_radio',.35],[5,'fx_comprador',.8]],ton:[[.6,()=>{nota(55,0,1.6,.2,'sine');nota(41,1,2.2,.2,'sine')}]],
dib(t){const en=ease((t-1.5)/.6),oj=ease((t-5)/.5)*(1-ease((t-7.6)/.5)),cx=FW/2;f.fillStyle='#020203';f.fillRect(0,0,FW,FH);
suma(()=>{f.fillStyle=`rgba(30,34,52,${.5*en})`;f.fillRect(cx-90,20,180,150);halo(cx,90,220,`rgba(40,46,80,${.3*en})`)});f.fillStyle='#020203';f.fillRect(cx-2,20,4,150);f.fillRect(cx-90,92,180,3);
f.fillStyle='#030306';f.beginPath();f.moveTo(cx-70,236);f.lineTo(cx-62,150);f.quadraticCurveTo(cx-56,120,cx-24,112);f.lineTo(cx-18,96);f.quadraticCurveTo(cx-22,62,cx,58);f.quadraticCurveTo(cx+22,62,cx+18,96);f.lineTo(cx+24,112);f.quadraticCurveTo(cx+56,120,cx+62,150);f.lineTo(cx+70,236);f.fill();
f.fillStyle='#07070b';f.fillRect(0,214,FW,64);f.fillStyle='#14141c';f.fillRect(0,214,FW,1.34);
f.fillStyle='#15161e';f.fillRect(cx-150,204,44,12);f.fillStyle='#0a0b10';f.fillRect(cx-146,206,26,7);const pp=en*(.5+.5*Math.sin(t*9));suma(()=>{f.fillStyle=`rgba(255,190,80,${pp})`;f.fillRect(cx-116,207,5,5);halo(cx-113,209,30,`rgba(255,190,80,${.5*pp})`);for(let i=0;i<5;i++){f.fillStyle=`rgba(255,190,80,${.6*en})`;f.fillRect(cx-144+i*5,212-(2+Math.abs(Math.sin(t*14+i*1.3))*4*(t>2.2&&t<5.8?1:0)),3,1)}});
if(oj>0)suma(()=>{for(const d2 of[-8,8]){halo(cx+d2,82,12,`rgba(255,200,90,${.9*oj})`);f.fillStyle=`rgba(255,236,170,${oj})`;f.fillRect(cx+d2-1,81,2,2)}})}};
return PL}
const TEX=fem=>({a2_narr:'You were Red Eye’s first mate. Now you’re '+(fem?'a captain':'a captain')+'.',
a2_ojo:'Can you hear me, first mate? You stole a ship from me, and my chart. I’m going to hang you from the mast for both.',a2_cap:'Come and get it, Red Eye. The void is a big place.',
a2_trip_m:'Captain, the chart marks three sectors. If the gang catches up with us, they’ll ambush us. Let’s not waste time.',a2_trip_f:'Captain, the chart marks three sectors. If the gang catches up with us, they’ll ambush us. Let’s not waste time.',
a3_narr1:'The Dreadnought breaks in two.',a3_narr2:'As you cross the Frontier, the Void Chart creaks…',a3_narr3:'…and its light splits into three: a hum, a reflection and a cold echo.',
a3_narr4:'Faces you’ve never seen light up in the crystal. And beneath the light, engraved marks appear: the chart has had other owners.',
a3_trip_m:'Three routes, Captain?',a3_trip_f:'Three routes, Captain?',a3_cap:'Three routes. And a treasure at the end of them all.',a3_com:'The chart has crossed the Frontier. It has opened.'});
const QU={ojoH:['Red Eye · hologram','#ff4d6d'],com:['Voice on the comm','#c8a04a']};
CINE.X={puente,roca,comunes};
CINE.PELIS=Object.assign(CINE.PELIS||{},{
a2:K=>({planos:planosA2(K),textos:TEX(K.fem),quien:QU,amb:null,ambC:'amb_puente'}),a2a:K=>({planos:planosA2(K,'a'),textos:TEX(K.fem),quien:QU,amb:null,ambC:'amb_puente'}),a2b:K=>({planos:planosA2(K,'b'),textos:TEX(K.fem),quien:QU,amb:null,ambC:'amb_puente'}),
a3:K=>({planos:planosA3(K),textos:TEX(K.fem),quien:QU,amb:null,ambC:'amb_espacio'})});

if(typeof CAMP_DATOS!=='undefined'&&CAMP_DATOS.ojorojo)Object.assign(CAMP_DATOS.ojorojo,{cineInicio:'a2',cineFinal:'a3'});
})();
;
(()=>{
const{FW,FH,cl,lerp,ease,rep,azar,h2,ruido,fbm,rampa,tono,q,Lam,chapa,rejilla,liso,tela,U,figura,tinte,figTinte,sn,pisa}=CINE,{puente,roca,comunes}=CINE.X;
const FRI=[150,190,255],CIA=[150,235,255],NAR=[255,150,70],HUE='#c9c1aa',HUA='#9aa6b4';

const perfil=(u,al)=>{const k=(u+1)/2;return al*.5*Math.pow(Math.max(0,1-u*u),.55)*(.42+.58*k)};
const lomoY=(u,cy,al,cv)=>cy+Math.sin(u*1.5+cv)*al*.07;
function pintaLev(L,cx,cy,lg,al,o={}){const col=o.col||'#66707a',rp=rampa(col),rv=rampa(o.vientre||'#9aa0a0'),rB=rampa('#dfe8f0'),sd=o.s||1,a=lg/2,cv=o.cv||0,P=[],DD=[];
const yt=lomoY(-1,cy,al,cv),c2=tono(col,-.07);
P.push(['p',[cx-a+lg*.04,yt,cx-a-al*.3,yt-al*.42,cx-a-al*.12,yt-al*.04,cx-a-al*.34,yt+al*.36],c2],['p',[cx+a*.3,cy+al*.2,cx-a*.02,cy+al*.72,cx+a*.12,cy+al*.24],c2]);
L.piezas(P);
L.zona(cx-a,cy-al*.75,cx+a,cy+al*.75,(X,Y,i,j)=>{const u=(X-cx)/a,th=perfil(u,al);if(th<=.4)return null;const v=(Y-lomoY(u,cy,al,cv))/th;if(v<-1||v>1)return null;
let t=.52-v*.36+u*.05+(fbm(X*.045+sd,Y*.11)-.5)*.3+(ruido(X*.7,Y*.7+sd)-.5)*.07,R2=rp;
if(v>.3){R2=rv;const pl=((v-.3)*al*.5+Math.sin(X*.02+sd)*2)%5;t=.46-(v-.3)*.4+(pl<1.1?-.2:pl<2?.08:0)+(fbm(X*.05,Y*.2+sd)-.5)*.16}
const ci=ruido(X*.035+Y*.05+sd*3,Y*.16-X*.02);if(ci>.8&&v<.3)t-=.2;if(v<.1&&fbm(X*.09+sd*5,Y*.09)>.68&&ruido(X*1.1,Y*1.1)>.55){R2=rB;t=.45}
if(o.escarcha&&v<.2&&fbm(X*.06+9,Y*.06+sd)+(-v)*.25>.72&&((i>>1)+(j>>1))%2){R2=rB;t=.62}
if(Math.abs(v)>.93)t-=.2;
if(o.borde){t=.1+(v<-.72?(-.72-v)*2.4:0)+(fbm(X*.05,Y*.05+sd)-.5)*.06;if(R2===rB)t+=.12}
return q(R2,t,i,j)});
const at=u=>[cx+u*a,lomoY(u,cy,al,cv),perfil(u,al)],[ex,ey,eth]=at(.66);
for(let i=0;i<12;i++){const u0=.98-i*.04,u1=u0-.04,[x0,y0,t0]=at(u0),[x1,y1,t1]=at(u1);DD.push(['l',x0,y0+t0*.34,x1,y1+t1*.36,Math.max(.7,al*.012),tono(col,-.22),.15])}
DD.push(['e',ex,ey-eth*.12,Math.max(1.4,al*.035),Math.max(1,al*.02),tono(col,-.25),.1]);
for(const u of o.arpones||[]){const[x,y,th]=at(u),hx=x-al*.1,hy=y-th-al*.22;DD.push(['l',x,y-th*.86,hx,hy,Math.max(.8,al*.014),'#4a3a30',.3],['l',hx,hy,hx-al*.05,hy+al*.02,.6,'#8a7a5a',.6],['l',hx,hy,hx-al*.16,hy+al*.3,.5,'#3a302a',.2])}
L.piezas(DT(DD));
return{ojo:[ex,ey-eth*.12],at}}
const costilla=(x,y,h,ab,g,c=HUE,n=10,gr='co')=>rep(n,i=>{const A=a=>[x+Math.sin(a*2.5)*ab,y-h*a],[p,q2]=[A(i/n),A((i+1)/n)];return['l',p[0],p[1],q2[0],q2[1],Math.max(.8,g*(1-i/n*.62)),c,{g:gr}]});
const esqueleto=(x,y,lg,c=HUE,id=0)=>{const P=[['l',x-lg/2,y,x+lg*.3,y,lg*.022,c,{g:'e'+id}],['p',[x+lg*.3,y-lg*.06,x+lg*.5,y-lg*.035,x+lg*.52,y+lg*.02,x+lg*.44,y+lg*.03,x+lg*.3,y+lg*.06],c,{g:'e'+id}],['e',x+lg*.38,y-lg*.01,lg*.02,lg*.016,'#0a0c14']];
for(let i=0;i<11;i++){const u=i/10,xx=x-lg*.42+u*lg*.66,hh=lg*.17*Math.sin(.5+u*2.3);P.push(...costilla(xx,y,hh,lg*.03,lg*.014,c,6,'e'+id),...costilla(xx,y,-hh*.9,lg*.03,lg*.013,tono(c,-.08),6,'e'+id))}
for(let i=0;i<7;i++)P.push(['l',x-lg/2-i*lg*.03,y+Math.sin(i*.6)*lg*.012,x-lg/2-(i+1)*lg*.03,y+Math.sin((i+1)*.6)*lg*.012,lg*.016*(1-i/8),c,{g:'e'+id}]);return P};
const durmiente=()=>{const L=new Lam(FW,FH),r=pintaLev(L,318,150,610,176,{col:'#3c4a5c',vientre:'#4a5868',borde:1,escarcha:1,s:4,cv:.3});L.luz([[330,40,330,.5,FRI]],.6);return{im:L.fin(),ojo:r.ojo}};
const manada=(e=1)=>{const Lw=Math.ceil(1160*e),L=new Lam(Lw,Math.ceil(FH*e)),ojos=[];
for(const[x0,y0,lg0,al0,s,ar]of[[1040,70,170,46,3,[.1]],[930,222,150,40,5,[]],[470,84,210,58,7,[-.1,.3]],[180,150,300,86,2,[.2,-.3]],[560,212,180,50,9,[0]],[790,146,390,112,1,[-.4,.05,.35]],[330,236,120,32,11,[]],[60,60,130,36,13,[.2]]])
{const x=x0*e,y=y0*e,lg=lg0*e,al=al0*e;ojos.push(pintaLev(L,x,y,lg,al,{s,arpones:ar,col:['#66707a','#5c6672','#707880'][s%3],cv:s*.4}).ojo)}
ojos.push(pintaLev(L,870*e,232*e,74*e,22*e,{s:21,col:'#7a8690',vientre:'#b4bcc0'}).ojo);
L.luz([[600*e,-40*e,700*e,.5,FRI]],.6,{ap:.8});return{im:L.fin(),ancho:Lw,ojos,grande:[790*e,146*e]}};
const huesos=()=>[[90,250,26],[60,170,17],[40,110,11]].map(([w,h,g],i)=>{const[c,x]=cv2(w+40,h+20);x.drawImage(raster(w+40,h+20,[...costilla(20,h+10,h,w*.5,g,i?HUA:'#7a8490',12),...DT(rep(6,k=>['l',22+Math.sin((k+1)/7*2.5)*w*.5-2,h+10-h*(k+1)/7,26+Math.sin((k+1)/7*2.5)*w*.5,h+12-h*(k+1)/7,.6,'#4a525c',.2]))]),-1,-1);return tinte(CINE.curte(c,{tipo:'piel',pw:10,ph:16,s:i+3,fu:.7}),'#0a1420',i?.2:.5)});
const puenteBall=()=>{const yS=214,V=[150,50,340,110],L=new Lam(FW,FH),mW=chapa('#2a2420',{pw:60,ph:54,s:44,rem:2,oxi:.8,oxido:'#5a3018'}),mF=rejilla('#221e1c',{pw:40,ph:9}),P=[],DD=[];
L.rect(0,0,FW,yS,(X,Y,i,j)=>(X>V[0]&&X<V[0]+V[2]&&Y>V[1]&&Y<V[1]+V[3])?null:mW(X,Y,i,j));L.rect(0,yS,FW,FH-yS,(X,Y,i,j)=>mF(X,44*Math.log(1+(Y-yS)/22),i,j));L.sdeg(0,0,FW,40,'arr',.9).sdeg(0,yS,FW,9,'arr',.9);
P.push(['r',V[0]-10,V[1]-10,V[2]+20,10,'#3a322c',{rr:0}],['r',V[0]-10,V[1]+V[3],V[2]+20,8,'#3a322c',{rr:0}],...costilla(V[0]-4,V[1]+V[3]+6,V[3]+30,26,11,HUE,12,'a'),...costilla(V[0]+V[2]+4,V[1]+V[3]+6,V[3]+30,-26,11,HUE,12,'b'),...costilla(V[0]+112,V[1]+V[3]+4,V[3]+8,5,6,'#b0a890',8,'c'),...costilla(V[0]+228,V[1]+V[3]+4,V[3]+8,-5,6,'#b0a890',8,'d'));
P.push(['r',22,120,84,94,'#1c1816',{rr:4}],['r',34,150,60,44,'#0c0806',{rr:8}],['r',40,158,48,30,'#ff9a3c',{glow:1}],['r',48,166,32,16,'#ffe9a8',{glow:1}],['r',52,40,16,82,'#2a2420',{rr:0}],
['r',540,96,80,118,'#1c1816',{rr:2}],...rep(5,i=>['l',552+i*15,104,552+i*15,206,2.2,'#6a5a48']),...rep(5,i=>['p',[548+i*15,104,552+i*15,90,556+i*15,104],'#b8c0cc']),['r',540,150,80,5,'#3a322c',{rr:0}],
['r',150,172,340,42,'#221c18',{rr:0}],['p',[156,162,484,162,490,174,150,174],'#3a322c'],...rep(5,i=>['r',170+i*64,164,40,8,'#0c0806',{rr:1}]));
for(let i=0;i<8;i++){const a=i*Math.PI/4;P.push(['l',320+Math.cos(a)*5,188+Math.sin(a)*5,320+Math.cos(a)*22,188+Math.sin(a)*22,2.2,HUE,{g:'t'}])}for(let i=0;i<20;i++){const a=i/20*6.283,b=(i+1)/20*6.283;P.push(['l',320+Math.cos(a)*16,188+Math.sin(a)*16,320+Math.cos(b)*16,188+Math.sin(b)*16,3,'#b0a890',{g:'t'}])}
for(const x of[124,516,470])for(let i=0;i<11;i++)DD.push(['e',x+(i%2?.8:-.8),4+i*7,1.8,3,'#5a4a3a',.4]);
DD.push(...rep(5,i=>[['r',173+i*64,166,12+i%3*8,.7,'#ffb35a',1],['r',173+i*64,168.4,26,.7,'#8a5a2a',1]]),['r',22,120,84,.8,'#5a4a3a',1],['r',540,96,80,.8,'#5a4a3a',1],['r',150,172,340,.8,'#5a4a3a',1]);
L.piezas([...P,...DT(DD)]);L.luz([[64,172,190,1.1,NAR],[320,60,200,.4,NAR],[580,120,90,.4,NAR]],.3,{ap:1});
return{im:L.fin(),vent:V,s:50,suelo:242}};
const entrana=()=>{const L=new Lam(FW,FH),rM=rampa('#2a3a52'),rM2=rampa('#3a2a48'),rC=rampa('#7a2a3c'),cor=[330,128,74],P=[],DD=[],rnd=azar(31),cris=[];
L.rect(0,0,FW,FH,(X,Y,i,j)=>{const v=fbm(X*.012,Y*.02),ve=Math.abs(ruido(X*.03+v*4,Y*.02)-.5);let t=.34+(v-.5)*.5+(ve<.03?.2:0)+(fbm(X*.08,Y*.08)-.5)*.14-Math.abs(Y-140)/400;return q(v>.52?rM2:rM,t,i,j)});
L.zona(cor[0]-90,cor[1]-90,cor[0]+90,cor[1]+96,(X,Y,i,j)=>{const dx=(X-cor[0])/cor[2],dy=(Y-cor[1])/(cor[2]*1.12),e=1-dx*dx-dy*dy+(fbm(X*.03,Y*.03)-.5)*.3+(dy<0?Math.abs(dx)*.2-.06:0);if(e<=0)return null;
const ve=Math.abs(ruido(X*.05+dy*2,Y*.04)-.5);return q(rC,.3+Math.sqrt(Math.min(1,e))*.42-dx*.12-dy*.1+(ve<.035?.2:0)+(fbm(X*.1,Y*.1)-.5)*.12,i,j)});
for(const[x1,y1,x2,y2]of[[290,70,230,0],[350,62,400,0],[272,160,150,210],[392,156,520,200],[330,200,330,278]]){for(let i=0;i<8;i++){const a=i/8,b=(i+1)/8,w=Math.sin(a*3)*8;P.push(['l',lerp(x1,x2,a)+w,lerp(y1,y2,a),lerp(x1,x2,b)+Math.sin(b*3)*8,lerp(y1,y2,b),9-i*.6,'#6a2434',{g:'ar'}])}}
for(let i=0;i<5;i++){const x=40+i*52,k=1+i*.16;P.push(...costilla(x,280,250/k,90/k,16/k,tono(HUA,-.06*i),14,'L'+i),...costilla(FW-x,280,250/k,-90/k,16/k,tono(HUA,-.06*i),14,'R'+i))}
P.push(['p',[0,236,150,226,330,240,500,226,640,236,640,278,0,278],'#1c2638']);DD.push(['l',0,236,150,226,.8,'#4a5a78',.9],['l',150,226,330,240,.8,'#4a5a78',.9],['l',330,240,500,226,.8,'#4a5a78',.9],['l',500,226,640,236,.8,'#4a5a78',.9]);
for(const[x,y,n,k]of[[96,214,4,1],[176,238,3,.8],[470,236,3,.8],[556,216,4,1.1],[60,96,3,.7],[584,90,3,.7],[236,250,2,.6],[420,252,2,.6]]){for(let i=0;i<n;i++){const xx=x+(i-n/2)*9*k,h=(16+rnd()*18)*k,w=4.6*k,ix=(i-n/2)*3*k;P.push(['p',[xx-w,y,xx+ix,y-h,xx+w,y],'#2a6a9a',{g:'cr'}],['p',[xx,y,xx+ix,y-h,xx+w,y],'#1c4a78',{g:'cr'}]);cris.push([xx+ix*.5,y-h*.5,h])}}
L.piezas([...P,...DT(DD)]);L.luz([[cor[0],cor[1],230,.9,[255,120,120]],[96,200,90,.5,CIA],[556,200,90,.5,CIA]],.3,{ap:1});
const G=raster(260,180,[['l',30,26,214,150,9,'#c8a040'],['p',[204,132,250,172,226,154,214,170,210,148],'#e8c860'],['l',16,16,44,36,15,'#8a6a2a'],['e',14,14,11,11,'#a8842c'],['r',36,28,10,10,'#e8c860',{rr:2}],
...DT([['l',34,25,208,143,1.4,'#fff0b0',1],['l',30,31,206,152,1.2,'#7a5a18',.2],...rep(7,i=>['l',60+i*20,44+i*13.6,66+i*20,54+i*13.6,1,'#8a6a1c',.25]),['e',14,14,11,11,'#c8a040',.5]])]),trozo=m=>{const[c,x]=cv2(262,182);x.beginPath();if(m){x.moveTo(132,0);x.lineTo(262,0);x.lineTo(262,182);x.lineTo(112,182);x.lineTo(124,120);x.lineTo(108,96);x.lineTo(130,70)}else{x.moveTo(0,0);x.lineTo(132,0);x.lineTo(130,70);x.lineTo(108,96);x.lineTo(124,120);x.lineTo(112,182);x.lineTo(0,182)}x.closePath();x.clip();x.drawImage(G,0,0);return c};
return{im:L.fin(),cor,cris,arpon:[trozo(0),trozo(1)],apos:[cor[0]-226,cor[1]-150],puntos:[[cor[0]-214,cor[1]-138],[cor[0]-206,cor[1]-128]],grieta:[cor[0]-110,cor[1]-62]}};
const cementerio=(e=1)=>{const Lw=Math.ceil(900*e),L=new Lam(Lw,Math.ceil(FH*e)),rp=rampa('#8a94a4'),P=[];
for(const[x,y,r,k]of[[90,70,46,.8],[800,214,60,.7],[690,50,30,.9],[210,236,36,.7]])roca(L,x*e,y*e,r*e,r*k*e,x*.3,rp,.1);
for(const[x,y,h,ab,g]of[[120,300,250,110,22],[250,320,210,-80,17],[640,300,240,90,20],[790,330,270,-120,24],[40,-30,-200,60,15],[560,-40,-170,-70,14],[860,-20,-190,50,15],[350,-30,-120,40,10]])P.push(...costilla(x*e,y*e,h*e,ab*e,g*e,HUA,16,'c'+x));
P.push(...esqueleto(180*e,150*e,150*e,'#7a8494',1),...esqueleto(760*e,110*e,120*e,'#7a8494',2),...esqueleto(640*e,190*e,90*e,'#6a7484',3),...esqueleto(330*e,60*e,80*e,'#6a7484',4));
L.piezas(P);L.luz([[450*e,130*e,380*e,.5,CIA]],.42,{ap:1});if(e!==1)return{im:L.fin(),ancho:Lw,centro:[450*e,138*e]};
const Fg=new Lam(FW,FH);Fg.piezas([...costilla(-20,330,330,150,34,'#2a3442',16,'f1'),...costilla(660,340,340,-170,36,'#2a3442',16,'f2')]);Fg.luz([],.5);
return{im:L.fin(),ancho:Lw,fg:Fg.fin(),centro:[450,138]}};
const panteon=()=>{const Lw=1240,L=new Lam(Lw,FH),P=[],xh=930,rB=rampa('#dfe8f0');
for(let i=0;i<7;i++){const x=120+i*162;if(Math.abs(x-xh)<60)continue;P.push(...esqueleto(x+(i%2)*10,96+(i%2)*8,150,i%2?'#8a94a4':'#9aa4b2',i),...esqueleto(x-40,214-(i%2)*8,130,'#7a8494',i+10))}
P.push(...esqueleto(xh-60,214,130,'#7a8494',30));L.piezas(P);
const lg=170,al=52,cy=100;L.zona(xh-lg/2-6,cy-al,xh+lg/2+6,cy+al,(X,Y,i,j)=>{const u=(X-xh)/(lg/2),th=perfil(u,al);if(th<=.4)return null;const v=Math.abs((Y-cy)/th);if(v>1.12||v<.84)return null;return((i>>1)+(j>>1))%2&&fbm(X*.2,Y*.2)>.36?q(rB,.5+(1-Math.abs(v-1)*6)*.2,i,j):null});
L.luz([[xh,100,220,.6,CIA],[300,140,300,.3,FRI]],.44,{ap:1});return{im:L.fin(),ancho:Lw,hueco:[xh,cy]}};
const ojoGrande=()=>{const L=new Lam(FW,FH),rp=rampa('#5a6470'),rI=rampa('#2a8aa8'),cx=360,cy=132;
L.rect(0,0,FW,FH,(X,Y,i,j)=>{const dx=(X-cx)/250,dy=(Y-cy)/108,e=dx*dx+dy*dy,an=Math.atan2(dy,dx);
if(e<1){const d=Math.hypot(X-cx,(Y-cy)*1.05);if(d<104){if(Math.abs(X-cx)<10*(1-((Y-cy)/92)**2)&&Math.abs(Y-cy)<92)return[4,6,10];return q(rI,.3+(1-d/104)*.45+(ruido(an*22,d*.06)-.5)*.3+(d>96?-.3:0),i,j)}return q(rp,.2+(fbm(X*.02,Y*.02)-.5)*.2,i,j)}
return q(rp,.44-Math.min(.3,(e-1)*.5)+Math.sin(Math.sqrt(e)*26+fbm(X*.02,Y*.02)*6)*.09+(fbm(X*.05,Y*.1)-.5)*.2+(e<1.08?-.2:0),i,j)});
L.luz([[cx,cy,170,.9,CIA]],.4,{ap:1});return{im:L.fin(),c:[cx,cy]}};
const templo=()=>{const L=new Lam(FW,FH),mW=liso('#1c1826',{gr:.3,s:6}),mT=tela('#5a3a7a',{s:4,pl:.2}),P=[],DD=[];L.rect(0,0,FW,FH,(X,Y,i,j)=>Y>222?q(rampa('#2a2436'),.4+(fbm(X*.05,Y*.3)-.5)*.2,i,j):mW(X,Y,i,j));
for(const[x,c]of[[170,'#5cc8e8'],[320,'#e8c860'],[470,'#5cc8e8']]){P.push(['r',x-34,30,68,160,'#0c0a14',{rr:30}],['r',x-28,36,56,150,c,{rr:26,glow:1}]);for(let i=0;i<5;i++)DD.push(['l',x-28,60+i*26,x+28,60+i*26,1.2,'#0c0a14',0],['l',x-14+i*7,36,x-14+i*7,186,.8,'#0c0a14',0]);DD.push(['e',x,74,12,12,'#0c0a14',0],['e',x,74,8,8,c,1])}
for(const x of[90,245,395,550])P.push(['r',x-9,0,18,224,'#3a3448',{rr:0}],['r',x-13,206,26,18,'#4a4458']);P.push(['r',0,222,FW,3,'#4a4458',{rr:0}]);
L.piezas([...P,...DT(DD)]);L.rect(250,226,140,52,(X,Y,i,j)=>mT(X,Y*3,i,j));L.luz([[170,110,150,.8,CIA],[320,110,160,.9,[255,220,140]],[470,110,150,.8,CIA]],.3,{ap:1});return{im:L.fin(),suelo:246}};
function comunesB(K){const{f,A,nec,suma,halo,nota,gira90}=K;
const RIO=rep(90,i=>[h2(i,51),h2(i,52),h2(i,53),h2(i,54)]);
const corriente=(t,yc,alto,fu=1,x0=0,w=FW,on=0)=>suma(()=>{for(let i=0;i<9;i++){const X=x0+(i+.5)*w/9,Y=yc+Math.sin(X*.008+on)*alto*.3;halo(X,Y,alto*1.1,`rgba(120,190,255,${.07*fu})`)}
for(const[a,b,c,d]of RIO){const X=x0+((a*w*1.3-t*(40+c*90))%(w*1.3)+w*1.3)%(w*1.3)-w*.15,Y=yc+Math.sin(X*.008+on)*alto*.3+(b-.5)*alto,k=1-Math.abs(b-.5)*2;f.fillStyle=`rgba(${d>.7?'230,245,255':'140,200,255'},${(.18+.5*k)*fu})`;f.fillRect(sn(X),sn(Y),10+c*46,d>.7?.67:.34)}});
const ballenera=k=>nec('ball:'+k,()=>gira90(raster(Math.ceil(54*k),Math.ceil(56*k),SCN(BALLENERA(),k))));
const anciano=k=>nec('anc:'+k,()=>CINE.curte(raster(Math.ceil(100*k),Math.ceil(74*k),SCN(ANCIANO2(0),k)),{tipo:'piel',pw:9*k,ph:7*k,s:11}));
const canto=(v=.1)=>{nota(98,0,2.6,v,'sine');nota(147,.5,2.2,v*.6,'sine');nota(82,1.5,3,v,'sine');nota(196,1.9,1.6,v*.3,'sine')};
const anillo=(x,y,r,a,ap=.42)=>{if(r<=0||a<=0)return;suma(()=>{for(const[w,al]of[[5,.16],[2,.4],[.67,.9]]){f.strokeStyle=`rgba(150,235,255,${al*a})`;f.lineWidth=w;f.beginPath();f.ellipse(x,y,r,r*ap,0,0,6.283);f.stroke()}})};
const CAR={2:'v',4:'b',5:'f',1:'n',6:'n'};
return{corriente,ballenera,anciano,canto,anillo,CAR}}
function planosB1(K){const{f,A,nec,fg,luz,cono,suma,halo,estrellas,motas,paso,gema,motivo,golpe,nota,sacudir,cap,fem}=K,{nave,tobera,ventanal,dotacion,tinta,letras,cielo,medio}=comunes(K,'eco'),{corriente,ballenera,canto,CAR}=comunesB(K),PL=[];
const bg=()=>{CINE.cieloLugar('eco');CINE.cieloLugar('kessa')};
PL[0]={n:'B1 P01 · La luz del Eco',amb:'amb_puente',son:[[2.4,'fx_fragmento',.7]],dur:6.6,musica:0,voz:[['b1_narr1',1.4,'voz',{d:4.2}]],ton:[[.8,()=>canto(.07)],[3.6,()=>canto(.09)]],
pre(){nec('puente',puente)},
dib(t){const d=A.puente,cx=250,cy=140,la=.5+.5*Math.sin(t*1.7),es=ease((t-2.4)/3);f.fillStyle='#03050a';f.fillRect(0,0,FW,FH);
f.save();f.globalAlpha=.3;f.drawImage(d.im,-40,-14);f.restore();f.fillStyle='#0a0e16';f.fillRect(0,238,FW,40);f.fillStyle='#1c2430';f.fillRect(0,238,FW,1.34);
suma(()=>{cono(cx,cy,-2.5,.03,150,'rgba(120,255,150,.1)');cono(cx,cy,-1.7,.03,150,'rgba(110,150,255,.12)');
const a=-.42,lg=190+es*420;cono(cx,cy,a,.09,lg,`rgba(170,245,255,${.06+.06*la})`);cono(cx,cy,a,.035,lg,`rgba(170,245,255,${.16+.2*la})`);cono(cx,cy,a,.01,lg,`rgba(230,252,255,${.4+.4*la})`);halo(cx,cy,120+la*20,'rgba(150,235,255,.3)')});
gema(f,cx,cy,50,.9,{grietas:1,rojaOn:0,caras:CAR});
luz(.5,[{x:cx,y:cy,r:200+la*20,col:'rgba(150,235,255,.5)',a:.35},{x:cx+300*es,y:cy-130*es,r:160*es,f:.7}])}};
PL[1]={n:'B1 P02 · El que duerme',amb:'amb_espacio',son:[[6.2,'fx_canto',.8]],dur:10.6,musica:0,voz:[['b1_narr2',3.6,'voz',{d:5.4}]],ton:[[.4,()=>{nota(41,0,3.4,.2,'sine')}],[4.6,()=>{nota(38,0,3.6,.2,'sine')}],[6.4,()=>canto(.12)]],
pre(){nec('durmiente',durmiente);bg();nave(11)},
dib(t){const d=A.durmiente,nv=nave(11),ab=ease((t-.8)/7),X=70+t*17,Y=196+Math.sin(t*.5)*2,oj=ease((t-6.2)/.9)*(1-ease((t-8.4)/.9)),re=Math.sin(t*.55)*1.2;cielo(40,50,'kessa');estrellas(t,.2);
f.drawImage(d.im,0,sn(re));
if(oj>0){const[ox,oy]=d.ojo;f.fillStyle='#04060c';f.beginPath();f.ellipse(ox,oy+re,13,6*oj+.6,0,0,6.283);f.fill();suma(()=>{f.fillStyle=`rgba(150,240,255,${.9*oj})`;f.beginPath();f.ellipse(ox,oy+re,8*oj,4.4*oj,0,0,6.283);f.fill();halo(ox,oy+re,44*oj,`rgba(120,230,255,${.6*oj})`)});f.fillStyle='#04060c';f.fillRect(ox-.8,oy+re-4*oj,1.6,8*oj)}
suma(()=>{f.fillStyle='rgba(120,200,255,.6)';f.fillRect(X-5,Y+nv.height/2-.3,5,.67)});f.drawImage(nv,sn(X),sn(Y));
luz(.94,[{x:X+6,y:Y,r:60+ab*120,f:1},{x:330,y:140,r:ab*520,f:.9*ab},{x:d.ojo[0],y:d.ojo[1],r:90*oj,col:'rgba(120,230,255,.6)',a:.5*oj,f:oj}])}};
PL[2]={n:'B1 P03 · La Corriente de los Ecos',son:[[2,'fx_paso_nave',.6]],dur:9.4,musica:1,ton:[[1,()=>canto(.08)]],
pre(){nec('huesos',huesos);bg();nave(64)},
dib(t){const nv=nave(64),H=A.huesos,k=ease(t/5),X=-90+k*330+t*6,Y=lerp(210,146,k)+Math.sin(t)*2;cielo(60+t*6,40);estrellas(t,3);
for(let i=0;i<5;i++){const im=H[2],x=((i*190+60-t*14)%900+900)%900-120;f.drawImage(im,sn(x),sn(30+(i%2)*150))}
corriente(t,150,58,1);
for(let i=0;i<4;i++){const im=H[1],x=((i*260+140-t*34)%1040+1040)%1040-160;f.save();f.translate(sn(x),sn(40+(i%2)*40));f.rotate(Math.sin(t*.2+i)*.1);f.drawImage(im,0,0);f.restore()}
tobera(X+2,Y+nv.height/2,nv.height*.5,t,.7);f.drawImage(nv,sn(X),sn(Y));
for(let i=0;i<3;i++){const im=H[0],x=((i*420+300-t*86)%1260+1260)%1260-260;f.save();f.translate(sn(x),sn(20+i*8));f.rotate(Math.sin(t*.15+i*2)*.08+(i%2?.2:-.1));f.drawImage(im,0,0);f.restore()}
luz(.34,[{x:320,y:150,r:440,f:.9},{x:X+30,y:Y+10,r:90,f:.6}])}};
PL[3]={n:'B1 P04 · La migración',son:[[6.4,'fx_canto',.7]],dur:12.4,musica:1,voz:[['b1_narr3',4,'voz',{d:5.6}]],ton:[[.5,()=>canto(.1)],[3.2,()=>{nota(73,0,3,.1,'sine');nota(110,.8,2.4,.06,'sine')}],[7.4,()=>canto(.1)],[10,()=>{nota(65,0,3,.1,'sine')}]],
pre(){nec('manada',manada);bg()},
dib(t){const d=A.manada,cam=ease(t/12.4)*(d.ancho-FW),nd=Math.sin(t*.7);cielo(80+cam*.2,50);estrellas(t,2);corriente(t,150,90,.8,0,FW,cam*.004);
f.drawImage(d.im,sn(-cam),sn(nd*1.5));
const[ox,oy]=d.ojos[5],mi=ease((t-6.6)/.6)*(1-ease((t-9)/.7));if(mi>0)suma(()=>{f.fillStyle=`rgba(200,245,255,${mi})`;f.beginPath();f.ellipse(ox-cam,oy+nd*1.5,3.4,2.2*mi,0,0,6.283);f.fill();halo(ox-cam,oy+nd*1.5,18,`rgba(150,235,255,${.6*mi})`)});
motas(t,'200,230,255',60,.5);luz(.3,[{x:320,y:140,r:460,f:.92}])}};
PL[4]={n:'B1 P05 · Los balleneros',amb:'amb_ballenera',dur:10.4,musica:2,voz:[['b1_narr4',1.6,'voz',{d:3.2}]],son:[[1.4,'fx_paso_nave',.6],[6.4,'fx_cruje',.6],[5,'golpeMetal']],ton:[[.2,()=>{for(let i=0;i<8;i++)nota(52+i%3*7,i*.4,.6,.1,'sawtooth')}]],
pre(){nec('manada',manada);nec('manadaL',()=>manada(.62));nec('manadaV',()=>manada(.4));nec('puenteBall',puenteBall);bg();ballenera(1.3);ballenera(.6);nec('ambar',()=>figura(SOB(PER_AMBAR(0)),...NUEVO2.ambar.slice(0,2),2.2,{ax:18*ESC_AMBAR,ay:(37.2+9)*ESC_AMBAR,an:14}));nec('tobias',()=>figura(SOB(PER_TOBIAS(0)),...NUEVO2.tobias.slice(0,2),2.7,{ax:18*ESC_TOBIAS,ay:(37.2+9)*ESC_TOBIAS,an:11}))},
dib(t){if(t<5){
const d=A.manada,B=ballenera(1.3),b=ballenera(.6),k=ease(t/5);cielo(100,50);estrellas(t,1.5);corriente(t,150,90,.6);f.drawImage(A.manadaL.im,sn(54+k*120),sn(20));
for(const[x,y,im,v,ph]of[[-150,170,B,62,0],[-230,96,b,44,1],[-200,226,b,48,2],[-330,150,b,40,3],[-380,60,b,36,4]]){const X=x+t*v,Y=y+Math.sin(t*1.3+ph)*2;suma(()=>{f.fillStyle='rgba(255,150,60,.5)';f.fillRect(X-16,Y+im.height/2-2,18,4);halo(X,Y+im.height/2,im===B?26:14,'rgba(255,150,60,.7)');halo(X+im.width*.7,Y+im.height/2,im===B?40:20,'rgba(255,140,50,.25)')});f.drawImage(im,sn(X),sn(Y))}
luz(.4,[{x:500,y:120,r:300,f:.8},{x:t*62-90,y:190,r:170,col:'rgba(255,140,50,.5)',a:.4,f:.9}])}
else{
const d=A.puenteBall,u=t-5,[vx,vy,vw,vh]=d.vent;f.save();f.beginPath();f.rect(vx,vy,vw,vh);f.clip();f.fillStyle='#04050b';f.fillRect(vx,vy,vw,vh);estrellas(t,1,vx,vy,vw,vh,120);corriente(t,vy+60,50,.8,vx,vw);f.drawImage(A.manadaV.im,sn(vx-100),sn(vy+4));f.restore();
f.drawImage(d.im,0,0);pisa(f,A.tobias,440,d.suelo,{fl:1});
pisa(f,A.ambar,300,d.suelo+2);
suma(()=>halo(64,172,90+Math.sin(t*9)*4,'rgba(255,150,60,.3)'));motas(t,'255,180,110',40,.5);
luz(.36,[{x:64,y:172,r:240,col:'rgba(255,150,60,.5)',a:.4,f:.9},{x:300+u*4,y:160,r:150,f:.7},{x:320,y:100,r:240,f:.5}])}}};
PL[5]={n:'B1 P06 · El arpón',dur:5.4,musica:2,mudo:[2.3,9],son:[[.5,'fx_arpon'],[2.2,'fx_arpon_clava']],ton:[[0,()=>canto(.1)]],
pre(){nec('levUno',()=>{const L=new Lam(420,200),r=pintaLev(L,220,100,380,112,{s:17,arpones:[-.3],col:'#66707a',cv:.2});L.luz([[220,-20,300,.5,FRI]],.6);return{im:L.fin(),lomo:r.at(.1)}});bg();ballenera(1.6)},
dib(t){const d=A.levUno,B=ballenera(1.6),lx=250,ly=70,k=cl((t-.5)/1.7),gol=t>2.2,ar=gol?Math.sin((t-2.2)*8)*Math.exp(-(t-2.2)*1.6)*.07:0,[tx,ty,th]=d.lomo,X1=lx+tx,Y1=ly+ty-th*.8,X0=70,Y0=228,hx=lerp(X0,X1,k),hy=lerp(Y0,Y1,k)-Math.sin(k*3.14)*30;
cielo(140,40);estrellas(t,1);corriente(t,170,90,gol?.35:.7);
f.save();f.translate(lx+220,ly+100);f.rotate(ar);f.drawImage(d.im,-220,-100);f.restore();
f.drawImage(B,sn(-30),sn(200));suma(()=>{halo(-20,228,40,'rgba(255,150,60,.6)');if(t>.5&&t<.7)halo(X0,Y0,60,'rgba(255,220,160,.9)')});
if(t>.5){f.strokeStyle='#6a5a48';f.lineWidth=.9;f.beginPath();f.moveTo(X0,Y0);f.quadraticCurveTo(lerp(X0,hx,.5),lerp(Y0,hy,.5)+18*(1-k)+(gol?6:0),hx,hy);f.stroke();const a=Math.atan2(Y1-Y0,X1-X0)-(1-k)*.3;f.save();f.translate(hx,hy);f.rotate(a);f.fillStyle='#3a302a';f.fillRect(-26,-1.2,26,2.4);f.fillStyle='#c8cfe0';f.beginPath();f.moveTo(0,-3.4);f.lineTo(9,0);f.lineTo(0,3.4);f.fill();f.restore()}
if(gol){const e=t-2.2;if(e<.1)sacudir(.4);if(e<.5)suma(()=>{halo(X1,Y1,60*(1-e*2),'rgba(255,240,220,.9)');for(let i=0;i<14;i++){f.fillStyle='#dfe8f0';f.fillRect(X1+Math.cos(i*1.9)*e*90,Y1+Math.sin(i*1.9)*e*70-e*20,1,1)}})}
luz(.34,[{x:lx+220,y:ly+100,r:330,f:.9},{x:0,y:228,r:150,col:'rgba(255,150,60,.5)',a:.4,f:.6}])}};
PL[6]={n:'B1 P07 · El puente',amb:'amb_puente',son:[[.4,'fx_consola',.5]],dur:8.4,musica:1,voz:[['b1_cap',1.4,'cap',{d:5.2}]],
pre(){const d=nec('puente',puente);for(const n of['cap','triA','triB'])fg(n,d.k);nec('manadaV',()=>manada(.4));medio()},
dib(t){const med=t>1.2&&t<6.9,d=med?medio():A.puente,e=d.e,la=.5+.5*Math.sin(t*1.7);
ventanal(d,(x,y,w,h)=>{estrellas(t,.6,x,y,w,h,150);corriente(t,y+62*e,54*e,.9,x,w);if(!med)f.drawImage(A.manadaV.im,sn(x-20),sn(y-2))});
f.drawImage(d.im,0,0);dotacion(d,{sentado:0});
const gx=d.cap[0]+24*e,gy=d.cap[1]-50*e;suma(()=>halo(gx,gy,(30+la*8)*e,'rgba(150,235,255,.6)'));gema(f,gx,gy,6*e,t*.6,{grietas:1,rojaOn:0,caras:CAR});
tinta('rgb(170,215,255)',.4);luz(.44,[{x:d.cap[0],y:d.cap[1]-102*e,r:340*e,f:.8},{x:gx,y:gy,r:(120+la*14)*e,col:'rgba(150,235,255,.5)',a:.4}])}};
PL[7]={n:'B1 P08 · Título',son:[[.1,'fx_subida'],[1.6,'fx_golpe_titulo']],dur:8.4,musica:3,ton:[[1.2,()=>canto(.12)],[3,()=>golpe(.35)]],
pre(){nec('manada',manada);bg();nave(90);ballenera(.7)},
dib(t){const d=A.manada,nv=nave(90),b=ballenera(.7),cam=200+t*26,X=120+ease(t/8.4)*330,Y=176+Math.sin(t)*2;cielo(60+t*10,50);estrellas(t,6);corriente(t,150,96,1);f.drawImage(d.im,sn(-cam),0);
for(const[x,y]of[[-60,40],[-140,236]]){const XX=x+t*20;suma(()=>halo(XX,y+b.height/2,14,'rgba(255,150,60,.7)'));f.drawImage(b,sn(XX),sn(y))}
tobera(X+2,Y+nv.height/2,nv.height*.5,t,1.5);f.drawImage(nv,sn(X),sn(Y));
luz(.3,[{x:320,y:140,r:460,f:.9}]);
letras('THE LEVIATHAN ROUTE',FW/2,112,40,t,1.6,'#dff4ff',.07);const a=ease((t-3.8)/.8);f.globalAlpha=a;f.textAlign='center';f.fillStyle='#3a6a8a';f.fillRect(FW/2-110,122,220,.34);f.font='8px Silkscreen';f.fillStyle='#9fd8f8';f.fillText('SECTOR I · THE ECHO CURRENT',FW/2,136);f.globalAlpha=1}};
return PL}
function planosB2(K){const{f,A,nec,fg,luz,cono,suma,halo,estrellas,motas,paso,gema,motivo,golpe,nota,sacudir,cap,fem,ARTE}=K,{nave,tobera,tobArr,ventanal,dotacion,tinta,letras,cielo}=comunes(K,'cementerio'),{corriente,ballenera,anciano,canto,anillo,CAR}=comunesB(K),PL=[];
const bg=()=>{CINE.cieloLugar('cementerio');CINE.cieloLugar('eco')},CARF={2:'v',4:'b',5:'f',1:'n',6:'n'};
const latido=(d,t,irr,fu=1)=>{const p=irr?Math.max(0,Math.sin(t*5.2))*Math.max(0,Math.sin(t*1.9+1))+.3*Math.max(0,Math.sin(t*13)):Math.pow(Math.max(0,Math.sin(t*2.6)),3);suma(()=>{halo(d.cor[0],d.cor[1],90+p*40,`rgba(255,90,110,${(.2+.3*p)*fu})`);halo(d.cor[0]-10,d.cor[1]-14,40+p*20,`rgba(255,200,190,${.3*p*fu})`)});return p};
const cristales=(d,t,n)=>suma(()=>d.cris.forEach(([x,y,h],i)=>{if(i>=n)return;halo(x,y,h*1.1+Math.sin(t*3+i)*2,'rgba(110,200,255,.5)');f.fillStyle='rgba(220,245,255,.8)';f.fillRect(x-.34,y-h*.3,.67,h*.5)}));
PL[0]={n:'B2 P01 · El arpón de oro',son:[[.3,'fx_latido',.8]],dur:6.4,musica:1,ton:[[.2,()=>{for(let i=0;i<5;i++)nota(60+i%2*9,i*1.1,.9,.14,'sawtooth')}]],
pre(){nec('entrana',entrana)},
dib(t){const d=A.entrana,p=latido(d,t,1),tr=Math.sin(t*31)*p*1.2;f.drawImage(d.im,0,0);latido(d,t,1);cristales(d,t,3);
f.drawImage(d.arpon[0],sn(d.apos[0]+tr),sn(d.apos[1]));f.drawImage(d.arpon[1],sn(d.apos[0]+tr),sn(d.apos[1]));
f.strokeStyle='#2a1c08';f.lineWidth=1;f.beginPath();f.moveTo(d.grieta[0]+18+tr,d.grieta[1]-22);f.lineTo(d.grieta[0]+2+tr,d.grieta[1]);f.lineTo(d.grieta[0]+14+tr,d.grieta[1]+18);f.stroke();
suma(()=>{for(const[x,y]of d.puntos){halo(x+tr,y,10+Math.sin(t*4)*2,'rgba(255,200,90,.9)');f.fillStyle='#fff0c0';f.fillRect(x+tr-1,y-1,2,2)}halo(d.cor[0]-110,d.cor[1]-70,120,'rgba(255,200,90,.16)')});
motas(t,'160,210,255',50,.5);luz(.46,[{x:d.cor[0]-60,y:d.cor[1]-30,r:260,f:.95},{x:d.cor[0],y:d.cor[1],r:200,col:'rgba(255,90,110,.4)',a:.3+.2*p,f:0}])}};
PL[1]={n:'B2 P02 · Se parte',dur:5.6,musica:1,mudo:[1.5,9],voz:[['b2_narr1',2.4,'voz',{d:2.6}]],son:[[0,'fx_latido',.6],[1.45,'golpeMetal'],[1.5,'tajo']],ton:[[1.5,()=>{nota(2400,0,.3,.12,'square');nota(1200,.02,.5,.1,'triangle')}]],
pre(){nec('entrana',entrana);fg('cap',1.7)},
dib(t){const d=A.entrana,C=fg('cap',1.7),rt=t-1.5,roto=rt>0,p=roto?0:latido(d,t,1);f.drawImage(d.im,0,0);if(!roto)latido(d,t,1);cristales(d,t,3);
const q2=Math.max(0,rt),ca=q2*q2*150;
f.save();f.translate(d.apos[0]+60,d.apos[1]+50+ca*.7);f.rotate(-q2*.9);f.drawImage(d.arpon[0],-60,-50);f.restore();f.save();f.translate(d.apos[0]+190,d.apos[1]+130+ca*.25);f.rotate(q2*.25);f.drawImage(d.arpon[1],-190,-130);f.restore();
if(!roto)suma(()=>{for(const[x,y]of d.puntos)halo(x,y,10,`rgba(255,200,90,${.9*(Math.sin(t*20)>0||t<1?1:.3)})`)});
const sx=d.cor[0]-150,salto=t<1.5?Math.sin(cl((t-.9)/.6)*3.14)*26:0;pisa(f,C[t>.9&&t<1.5?1:0],sx+cl((t-.9)/.6)*26,236-salto,{so:salto?0:.4});
if(roto&&rt<.5)suma(()=>{halo(d.grieta[0],d.grieta[1],120*(1-rt*2),'rgba(255,240,200,.9)');for(let i=0;i<22;i++){f.fillStyle='#ffe9a8';f.fillRect(d.grieta[0]+Math.cos(i*1.3)*rt*190,d.grieta[1]+Math.sin(i*1.3)*rt*150+rt*rt*220,1.34,1.34)}});if(roto&&rt<.08)sacudir(.5);
luz(.46,[{x:d.cor[0]-60,y:d.cor[1]-10,r:280,f:.95}])}};
PL[2]={n:'B2 P03 · Silencio',amb:null,dur:6,musica:0,mudo:[0,2.2],ton:[[2.3,()=>nota(55,0,.5,.2,'sine')],[3.5,()=>nota(55,0,.5,.2,'sine')],[4.7,()=>nota(55,0,.5,.2,'sine')]],
pre(){nec('entrana',entrana);fg('cap',1.7)},
dib(t){const d=A.entrana,C=fg('cap',1.7),vivo=t>2.2,n=vivo?Math.floor((t-2.4)*6):0;f.drawImage(d.im,0,0);if(vivo)latido(d,t-2.2,0,1.2);cristales(d,t,Math.max(vivo?0:2,n));
pisa(f,C[0],d.cor[0]-124,236,{fl:t>1&&t<2.2});motas(t,'160,220,255',60,vivo?.7:.3);
luz(vivo?.4:.62,[{x:d.cor[0],y:d.cor[1],r:260,f:.9},...d.cris.slice(0,Math.max(0,n)).map(([x,y,h])=>({x,y,r:h*3,col:'rgba(110,200,255,.5)',a:.4,f:.7}))])}};
PL[3]={n:'B2 P04 · Canta',son:[[1.6,'fx_canto'],[8.6,'fx_canto',.6]],dur:12.6,musica:0,voz:[['b2_narr2',6.6,'voz',{d:5}]],ton:[[1.6,()=>canto(.16)],[4.4,()=>canto(.16)],[7.4,()=>canto(.14)],[10,()=>canto(.14)]],
pre(){nec('cementerio',cementerio);bg();anciano(2.3);nec('anc2',()=>tinte(anciano(2.3),'#0a1420',.3))},
dib(t){const d=A.cementerio,an=A.anc2,cam=130+Math.sin(t*.1)*10,[cx0,cy]=d.centro,cx=cx0-cam,ret=Math.max(0,Math.sin(t*14))*(t<1.4?1:0)*2,vib=t>1.6?Math.sin(t*40)*.5:0;cielo(30,40);estrellas(t,.3);
f.drawImage(d.im,sn(-cam),sn(vib));f.drawImage(an,sn(cx-an.width/2+ret),sn(cy-an.height/2));
f.strokeStyle='#2a2420';f.lineWidth=.8;for(let i=0;i<26;i++){const a=i*.41+1,r=30+h2(i,3)*50;f.beginPath();f.moveTo(cx+Math.cos(a)*r*.8,cy+Math.sin(a)*r*.5);f.lineTo(cx+Math.cos(a)*(r+14),cy+Math.sin(a)*(r+14)*.5-8);f.stroke()}
for(let i=0;i<4;i++){const e=t-1.6-i*2.8;if(e>0&&e<7)anillo(cx,cy+18,e*90,(1-e/7)*.9)}
suma(()=>halo(cx,cy+18,50+Math.sin(t*3)*6,`rgba(150,235,255,${t>1.6?.6:0})`));
f.drawImage(d.fg,0,0,320,FH,sn(-ease(t/12.6)*30),0,320,FH);f.drawImage(d.fg,320,0,320,FH,sn(320+ease(t/12.6)*30),0,320,FH);
luz(.52-cl((t-1.6)/3)*.22,[{x:cx,y:cy,r:200+cl((t-1.6)/4)*320,f:.9}])}};
PL[4]={n:'B2 P05 · Los que escuchan',amb:'amb_eco',dur:7.6,musica:0,son:[[2.5,'fx_radio',.6],[5,'fx_canto',.7],[4.6,'click']],ton:[[.2,()=>canto(.12)],[3,()=>canto(.1)],[5.2,()=>canto(.14)]],
pre(){nec('templo',templo);nec('puenteBall',puenteBall);nec('manada',manada);bg();nec('cantores',()=>figura(SOB(PER_CANTOR(0)),36,CH2,2.4,FIG2[2]));nec('salm',()=>{const k=1.7,im=raster(Math.ceil(32*k),Math.ceil(30*k),SCN(SOB(BUSTO({piel:'#b98a6a',pelo:'#c8c0d0',fem:1,ropa:'#4a3a5a',ropa2:'#32283e',cuello:'#c8a040',som:'capucha',somC:'#6a5a7a'})),k));return im});nec('ambar',()=>figura(SOB(PER_AMBAR(0)),...NUEVO2.ambar.slice(0,2),2.2,{ax:18*ESC_AMBAR,ay:(37.2+9)*ESC_AMBAR,an:14}))},
dib(t){if(t<2.5){
const d=A.templo,C=A.cantores,ar=ease((t-.5)/.5);f.drawImage(d.im,0,0);for(let i=0;i<8;i++){const x=70+i*72+(i>3?40:0);pisa(f,C,x,d.suelo+(i%2)*8,{dy:ar*22,rec:d.suelo+(i%2)*8+1,fl:i>3})}
f.fillStyle='#0f0e16';f.beginPath();f.moveTo(299,d.suelo-62);f.lineTo(341,d.suelo-62);f.lineTo(349,d.suelo+1);f.lineTo(291,d.suelo+1);f.fill();f.fillStyle='#3a2e48';f.beginPath();f.moveTo(300,d.suelo-62);f.lineTo(340,d.suelo-62);f.lineTo(347,d.suelo);f.lineTo(293,d.suelo);f.fill();f.fillStyle='#2a2036';f.fillRect(318,d.suelo-60,4,60);f.fillStyle='#c8a040';f.fillRect(300,d.suelo-34,40,1.34);f.fillStyle='rgba(4,3,9,.4)';f.beginPath();f.ellipse(320,d.suelo+1,30,3,0,0,6.283);f.fill();f.drawImage(A.salm,sn(320-A.salm.width/2),sn(d.suelo-56-A.salm.height));
K.suma(()=>halo(320,110,200,'rgba(150,235,255,.2)'));luz(.36,[{x:320,y:130,r:340,f:.85},{x:320,y:170,r:90,f:1}])}
else if(t<5){
const d=A.puenteBall,[vx,vy,vw,vh]=d.vent,ap=t>4.6;f.save();f.beginPath();f.rect(vx,vy,vw,vh);f.clip();f.fillStyle='#04050b';f.fillRect(vx,vy,vw,vh);estrellas(t,4,vx,vy,vw,vh,120);f.restore();f.drawImage(d.im,0,0);pisa(f,A.ambar,300,d.suelo+2,{fl:1});
f.fillStyle='#1c1816';f.fillRect(210,196,34,18);f.fillStyle=ap?'#3a1a10':'#ffb35a';f.fillRect(236,200,4,4);if(!ap)K.suma(()=>{halo(238,202,20,'rgba(150,235,255,.5)');for(let i=0;i<3;i++){const e=((t*1.4+i/3)%1);f.strokeStyle=`rgba(150,235,255,${.6*(1-e)})`;f.lineWidth=.67;f.beginPath();f.arc(227,196,6+e*30,-2.4,-.7);f.stroke()}});
luz(.4,[{x:64,y:172,r:240,col:'rgba(255,150,60,.5)',a:.4,f:.9},{x:300,y:160,r:150,f:.7}])}
else{
const d=A.manada,u=t-5;cielo(100,50,'eco');estrellas(t,1);corriente(t,150,90,.7);f.drawImage(d.im,sn(-420-u*14),0);d.ojos.forEach(([x,y],i)=>{const e=u-i*.22;if(e>0)anillo(x-420-u*14,y,e*50,Math.max(0,1-e/2.2)*.7,.6)});luz(.3,[{x:320,y:140,r:460,f:.92}])}}};
PL[5]={n:'B2 P06 · Te devuelve',son:[[.4,'fx_paso_nave',.6]],dur:8.4,musica:1,voz:[['b2_narr3',2,'voz',{d:3.4}]],ton:[[.6,()=>canto(.1)]],
pre(){nec('ojoG',ojoGrande);nave(120)},
dib(t){const d=A.ojoG,nv=nave(120),k=ease(t/5),X=lerp(520,150,k),Y=lerp(60,170,k)+Math.sin(t)*2,par=ease((t-6.2)/.25)*(1-ease((t-6.6)/.3));f.drawImage(d.im,sn(Math.sin(t*.3)*3),0);
suma(()=>halo(d.c[0],d.c[1],150,'rgba(120,230,255,.18)'));if(par>0){f.fillStyle='#3a444e';f.fillRect(0,0,FW,d.c[1]*par+10);f.fillRect(0,FH-(FH-d.c[1])*par-10,FW,FH)}
suma(()=>{for(let i=0;i<30;i++){const e=((t*.3+i/30)%1);f.fillStyle=`rgba(200,240,255,${.5*(1-e)})`;f.fillRect(sn(lerp(560,X+60,e)+Math.sin(i*2.1)*20),sn(lerp(40,Y+20,e)+Math.cos(i*1.7)*14),8,.34)}});
tobera(X+2,Y+nv.height/2,nv.height*.5,t,.3);f.drawImage(nv,sn(X),sn(Y));luz(.34,[{x:d.c[0],y:d.c[1],r:330,f:.9},{x:X+60,y:Y+20,r:110,f:.6}])}};
PL[6]={n:'B2 P07 · El fragmento del Eco',amb:'amb_puente',son:[[.3,'fx_cristal',.5],[4.6,'fx_fragmento']],dur:10.4,musica:2,voz:[['b2_narr4',5.4,'voz',{d:4.2}]],ton:[[4.8,()=>{motivo(.1);canto(.1)}]],
pre(){const d=nec('puente',puente);for(const n of['cap','triA','triB'])fg(n,d.k);nec('cementerioV',()=>cementerio(.7));anciano(1.1)},
dib(t){const d=A.puente,gx=d.cap[0]+24,gy=d.cap[1]-50,k=ease(t/4.6),fl=ease((t-4.6)/.3)*(1-ease((t-5)/1.6)),hecho=t>4.6,ex=lerp(d.vent[0]+250,gx,k),ey=lerp(d.vent[1]+44,gy,k)-Math.sin(k*3.14)*24;
ventanal(d,(x,y,w,h)=>{estrellas(t,.3,x,y,w,h,150);f.drawImage(A.cementerioV.im,sn(x-65),sn(y-45));const an=anciano(1.1);f.drawImage(an,sn(x+250-an.width/2),sn(y+52-an.height/2))});
f.drawImage(d.im,0,0);dotacion(d,{sentado:0});
if(!hecho){suma(()=>{for(let i=1;i<9;i++){const kk=ease(Math.max(0,t-i*.05)/4.6);halo(lerp(d.vent[0]+250,gx,kk),lerp(d.vent[1]+44,gy,kk)-Math.sin(kk*3.14)*24,6,`rgba(170,245,255,${.3*(1-i/9)})`)}halo(ex,ey,22,'rgba(200,250,255,.8)')});f.save();f.translate(ex,ey);f.rotate(t*2);f.fillStyle='#0f0e16';f.beginPath();f.moveTo(0,-7);f.lineTo(3.4,0);f.lineTo(0,7);f.lineTo(-2.4,0);f.fill();f.fillStyle='#b4f0f4';f.beginPath();f.moveTo(0,-6);f.lineTo(2.4,0);f.lineTo(0,6);f.lineTo(-1.6,0);f.fill();f.restore()}
const la=.5+.5*Math.sin(t*2);suma(()=>halo(gx,gy,(hecho?44:26)+la*8,'rgba(170,245,255,.7)'));gema(f,gx,gy,7,t*.6,{grietas:hecho?.6:1,rojaOn:0,caras:CARF});
if(fl>0){f.fillStyle=`rgba(235,252,255,${fl*.92})`;f.fillRect(0,0,FW,FH)}
tinta('rgb(170,225,255)',.4);luz(.44,[{x:320,y:140,r:340,f:.8},{x:gx,y:gy,r:140+la*14+(hecho?80:0),col:'rgba(170,245,255,.55)',a:.45}])}};
PL[7]={n:'B2 P08 · Salmodia',amb:'amb_puente',dur:9.6,musica:1,voz:[['b2_sal_'+(fem?'f':'m'),1,'salm',{d:7.4}]],son:[[.4,'fx_holo_on']],
pre(){const d=nec('puente',puente);for(const n of['cap','triA','triB'])fg(n,d.k);nec('cementerioV',()=>cementerio(.7));nec('salmH',()=>{const k=3.2,im=raster(Math.ceil(32*k),Math.ceil(30*k),SCN(SOB(BUSTO({piel:'#b98a6a',pelo:'#c8c0d0',fem:1,ropa:'#4a3a5a',ropa2:'#32283e',cuello:'#c8a040',som:'capucha',somC:'#6a5a7a'})),k)),c=tinte(im,'#7ad8ff',.55),x=c.getContext('2d');x.globalCompositeOperation='destination-out';for(let y=0;y<c.height;y+=1.34){x.fillStyle='rgba(0,0,0,.4)';x.fillRect(0,y,c.width,.45)}return c})},
dib(t){const d=A.puente,en=ease((t-.4)/.5),hx=250,hy=236,S=A.salmH,pan=ease((t-5)/3),par=Math.sin(t*23)>.9?.6:1;
ventanal(d,(x,y,w,h)=>{estrellas(t,.3,x,y,w,h,150);f.drawImage(A.cementerioV.im,sn(x-210+pan*140),sn(y-47));
const g=f.createRadialGradient(x+w*.78,y+h*.4,4,x+w*.78,y+h*.4,90);g.addColorStop(0,`rgba(0,0,0,${pan})`);g.addColorStop(1,'rgba(0,0,0,0)');f.fillStyle=g;f.fillRect(x,y,w,h)});
f.drawImage(d.im,0,0);dotacion(d);
suma(()=>{cono(hx,hy+20,-1.57,.42,130,`rgba(120,210,255,${.07*en})`);halo(hx,hy+20,24,`rgba(120,210,255,${.7*en})`)});f.globalAlpha=.9*en*par;f.drawImage(S,sn(hx-S.width/2),sn(hy-S.height));f.globalAlpha=1;
tinta('rgb(170,215,255)',.4*en);luz(.4,[{x:320,y:150,r:320,f:.85},{x:hx,y:hy-50,r:150,col:'rgba(120,210,255,.6)',a:.4*en,f:en}])}};
PL[8]={n:'B2 P09 · El hueco',son:[[6,'fx_cristal',.4]],dur:9.6,musica:0,voz:[['b2_narr5',1.6,'voz',{d:7.4}]],
pre(){nec('panteon',panteon);bg();nave(60)},
dib(t){const d=A.panteon,nv=nave(60),k=ease(t/6.4),cam=k*(d.hueco[0]-FW/2),la=.5+.5*Math.sin(t*1.6);cielo(40+cam*.15,50);estrellas(t,.4);f.drawImage(d.im,sn(-cam),0);
const X=60+cam*.22+t*12,Y=148;tobera(X+2,Y+nv.height/2,nv.height*.5,t,.5);f.drawImage(nv,sn(X),sn(Y));
suma(()=>halo(d.hueco[0]-cam,d.hueco[1],100,`rgba(200,240,255,${.1*k+.06*la*k})`));motas(t,'220,240,255',50,.5);
luz(.4,[{x:320,y:140,r:420,f:.85},{x:d.hueco[0]-cam,y:d.hueco[1],r:160,f:.6*k}])}};
PL[9]={n:'B2 P10 · El capitán',amb:'amb_puente',dur:5.4,musica:1,voz:[['b2_cap',.8,'cap',{d:3.8}]],
pre(){nec('capCaraB',()=>{const k=13,im=raster(CW2*k,21*k,SCN(SOB(capArte2(cap,0,undefined,'base')),k)),[c2,g]=cv2(im.width,im.height);g.drawImage(im,0,0);g.globalCompositeOperation='source-atop';const gr=g.createLinearGradient(0,40,0,im.height);gr.addColorStop(0,'rgba(8,10,20,.5)');gr.addColorStop(.55,'rgba(30,70,90,.35)');gr.addColorStop(1,'rgba(150,235,255,.5)');g.fillStyle=gr;g.fillRect(0,0,im.width,im.height);return c2})},
dib(t){const k=13,z=ease(t/5.4)*6,X=FW/2-5-17.4*k,Y=14-z,gl=.6+.4*Math.sin(t*2);f.fillStyle='#05070c';f.fillRect(0,0,FW,FH);estrellas(t,.3);
f.fillStyle='#10141c';f.fillRect(96,0,12,FH);f.fillRect(530,0,12,FH);suma(()=>halo(FW/2,FH+60,300,'rgba(150,235,255,.3)'));f.drawImage(A.capCaraB,sn(X),sn(Y+Math.sin(t*1.3)*.8));
f.fillStyle=`rgba(190,245,255,${gl})`;for(const ux of[17.84,20])f.fillRect(sn(X+1+ux*k-1.4),sn(Y+1+9*k+Math.sin(t*1.3)*.8),2.8,2.8);
luz(.5,[{x:FW/2+30,y:330,r:330+gl*14,col:'rgba(150,235,255,.7)',a:.5},{x:FW/2,y:120,r:190,f:.8}])}};
PL[10]={n:'B2 P11 · Cierre',son:[[.4,'fx_canto',.7],[8.2,'fx_golpe_titulo',.7]],dur:8.4,musica:3,ton:[[.4,()=>canto(.14)],[3.6,()=>canto(.14)]],
pre(){nec('cementerio',cementerio);bg();anciano(1.5);nave(100,'arr')},
dib(t){const d=A.cementerio,an=anciano(1.5),nv=nave(100,'arr'),cam=130,cx=d.centro[0]-cam,cy=96,Y=150+t*6;cielo(30,40);estrellas(t,.3);f.drawImage(d.im,sn(-cam),sn(-30-t*2));f.drawImage(an,sn(cx-an.width/2),sn(cy-an.height/2-t*2));
for(let i=0;i<3;i++){const e=t-.4-i*2.8;if(e>0&&e<7)anillo(cx,cy+10-t*2,e*90,(1-e/7)*.9)}
tobArr(FW/2,Y+nv.height-4,nv.width*.5,t,1.2);f.drawImage(nv,sn(FW/2-nv.width/2),sn(Y));
luz(.3,[{x:cx,y:cy,r:440,f:.9}]);const ng=ease((t-7.4)/1);if(ng>0){f.fillStyle=`rgba(0,0,0,${ng})`;f.fillRect(0,0,FW,FH)}}};
return PL}
const TEX=fem=>({b1_narr1:'Beyond the Frontier, the Void Chart keeps a cold echo…',b1_narr2:'…the song of the Leviathan that sleeps. And that song points to the migration.',
b1_narr3:'Dying leviathans swim along the Echo Current, on their way to their graveyard.',b1_narr4:'Behind them, always, come the whalers.',b1_cap:'If the leviathans know where they’re going, so do we. Follow the current.',
b2_narr1:'The golden harpoon breaks.',b2_narr2:'The Elder stops screaming and, for the first time in centuries, sings.',b2_narr3:'It returns you gently to the void.',b2_narr4:'The Void Chart burns: the fragment of the Echo melts into it.',
b2_sal_m:'The graveyard is only the threshold, Captain. Beyond it sleeps the Ark, sealed until you gather all three fragments.',b2_sal_f:'The graveyard is only the threshold, Captain. Beyond it sleeps the Ark, sealed until you gather the three fragments.',
b2_narr5:'As you leave, you see a gap among the bones: a leviathan that should be here and isn’t. The one that sleeps at the Frontier.',b2_cap:'One that didn’t want to die. We’ll go and say hello someday.'});
const QU={salm:['Mother Psalm · hologram','#7ad8ff']};
if(typeof CAMP_DATOS!=='undefined'&&CAMP_DATOS.leviatan)Object.assign(CAMP_DATOS.leviatan,{cineInicio:'b1',cineFinal:'b2'});
CINE.B={pintaLev,durmiente};
Object.assign(CINE.PELIS,{b1:K=>({planos:planosB1(K),textos:TEX(K.fem),quien:QU,amb:null,ambC:'amb_eco'}),b2:K=>({planos:planosB2(K),textos:TEX(K.fem),quien:QU,amb:null,ambC:'amb_cementerio'})});
})();
;
(()=>{
const{FW,FH,cl,lerp,ease,rep,azar,h2,ruido,fbm,rampa,tono,q,Lam,chapa,rejilla,liso,figura,tinte,sn,pisa}=CINE,{puente,roca,comunes}=CINE.X;
const VER=[125,255,154],AMB=[255,170,80],ORO=[255,210,120],FRI=[200,215,255];
const CAR={2:'v',4:'b',5:'f',1:'n',6:'n'};
const membrana=(c1='#4a2a5a',c2='#6a3a6a',sd=0)=>{const r1=rampa(c1),r2=rampa(c2);return(X,Y,i,j,ex=0)=>{const v=fbm(X*.012+sd,Y*.02),ve=Math.abs(ruido(X*.03+v*4+sd,Y*.02)-.5);
return q(v>.52?r2:r1,.36+(v-.5)*.5+(ve<.03?.22:0)+(fbm(X*.08,Y*.08+sd)-.5)*.14+ex,i,j)}};
const cupula=(x,y,r,col,al=.8)=>['p',rep(13,i=>[[x-Math.cos(i/12*Math.PI)*r,y-Math.sin(i/12*Math.PI)*r*al]]).flat(),col];
const LANZ=()=>[['p',[6,2,14,2,17,10,15,21,5,21,3,10],'#8a8478'],['p',[10,2,14,2,17,10,15,21,10,21],'#6a655a'],['r',5,13,5,4,'#7a5a3a'],['r',7,5,6,3,'#ffd98a',{glow:1}],['r',5.4,10,2,1.6,'#ffd98a',{glow:1}],['r',12.6,10,2,1.6,'#ffd98a',{glow:1}],['r',12,15,2,1.6,'#ffd98a',{glow:1}],['r',7,21,6,2,'#ffb35a',{glow:1}],
...DT([['l',6,2,3,10,.5,'#c8c2b0',.9],['l',5,13,10,13,.4,'#3a2a1a',.2],['l',5,17,10,17,.4,'#3a2a1a',.2]])];
const mole=(L,cx,cy,rx,ry,sd,rp,o={})=>L.zona(cx-rx*1.3,cy-ry*1.3,cx+rx*1.3,cy+ry*1.3,(X,Y,i,j)=>{const dx=(X-cx)/rx,dy=(Y-cy)/ry,an=Math.atan2(dy,dx),rr=Math.hypot(dx,dy),lim=1+(fbm(Math.cos(an)*1.7+sd,Math.sin(an)*1.7+sd)-.5)*(o.irr??.5);if(rr>lim)return null;
const h=Math.sqrt(1-(rr/lim)**2),ca=fbm(X*.022+sd,Y*.022);let t=.34+(-dx*.3-dy*.34)*(1-h*.4)+(ca-.5)*(o.ca??.5)+(ruido(X*.13,Y*.13+sd)-.5)*.1-(1-h)*.22+(o.fn?o.fn(dx/lim,dy/lim,X,Y):0);return q(rp,t,i,j)});
const nidoHielo=()=>{const L=new Lam(FW,FH),rH=rampa('#7a8a98'),rS=rampa('#5a6878'),P=[],yS=206;
L.rect(0,0,FW,FH,(X,Y,i,j)=>{const c=28+(1-Math.abs(X-320)/320)*66+(fbm(X*.02,3)-.5)*60+(ruido(X*.11,1)-.5)*10;if(Y<c)return null;
if(Y>yS)return q(rS,.52-(Y-yS)/190+(fbm(X*.03,Y*.12)-.5)*.3+(ruido(X*.5,Y*.5)-.5)*.06,i,j);
const fa=Math.abs(ruido(X*.035+fbm(X*.01,Y*.01)*3,Y*.012)-.5);return q(rH,.52-(Y-c)/260+(fa<.04?.24:0)+(fbm(X*.05,Y*.03)-.5)*.3+(Y-c<3?.3:0),i,j)});
for(const[x,h,w]of[[60,76,18],[130,40,12],[520,60,16],[590,88,20],[226,24,9],[430,30,10]])P.push(['p',[x-w,yS+2,x,yS+2-h,x+w,yS+2],'#8a9aa8'],['p',[x,yS+2,x,yS+2-h,x+w,yS+2],'#6a7a8a']);
for(const[x,y]of[[196,216],[446,220],[150,240],[500,244],[96,226],[560,232]])P.push(['e',x,y,13,8,QAMB2],['e',x+1,y-1,8,4.6,'#3a2a1a']);
L.piezas(P);L.sdeg(0,yS,FW,8,'arr',.8);L.luz([[320,150,310,.7,FRI]],.5,{ap:1});return{im:tinte(L.fin(),'#6a7078',.3),suelo:232}};
const hueco=()=>{const L=new Lam(FW,FH),rp=rampa('#3a3640'),rN=rampa('#0c0a12'),rnd=azar(9),ojos=[];mole(L,320,140,236,118,3.1,rp);
L.zona(190,70,462,222,(X,Y,i,j)=>{const u=(X-325)/120,v=(Y-146)/64,e=1-u*u-v*v+(fbm(X*.05,Y*.05)-.5)*.5;return e>0?q(rN,.2+(e<.12?.34:0),i,j):null});
while(ojos.length<150){const u=rnd()*2-1,v=rnd()*2-1;if(u*u+v*v<.78)ojos.push([325+u*106,146+v*52,rnd()])}
L.luz([[120,30,320,.5,FRI]],.4);return{im:L.fin(),ojos}};
const capullos=()=>{const L=new Lam(FW,FH),mm=membrana('#3a2248','#4a2a50',4),rC=rampa('#a87a48');L.rect(0,0,FW,FH,(X,Y,i,j)=>mm(X,Y,i,j));
for(let r=0;r<4;r++)for(let c=0;c<9;c++){const x=40+c*72+(r%2)*36,y=40+r*66,rx=22,ry=30;
L.zona(x-rx,y-ry,x+rx,y+ry,(X,Y,i,j)=>{const u=(X-x)/rx,v=(Y-y)/ry,e=1-u*u-v*v;if(e<=0)return null;const ve=Math.abs(ruido(X*.09+c,Y*.05+r)-.5);return q(rC,.26+Math.sqrt(e)*.4-u*.14-v*.12+(ve<.04?-.16:0)+(fbm(X*.12,Y*.12)-.5)*.14+(e<.1?-.14:0),i,j)})}
L.luz([[330,150,270,.6,VER]],.34,{ap:1});return{im:L.fin(),uno:[328,172]}};
const luna=()=>{const L=new Lam(FW,FH),rp=rampa('#4a2c5c'),P=[],c=[330,138];
mole(L,c[0],c[1],78,98,5.5,rp,{irr:.1,ca:.24,fn:(u,v)=>{const m=u/Math.sqrt(Math.max(.02,1-v*v)),g=((m*2.5+50.5)%1);return g<.07?-.26:g<.16?.1:-(g-.16)*.14}});L.luz([[230,60,270,.6,FRI]],.4);return{im:L.fin(),c}};
const colonia=()=>{const L=new Lam(FW,FH),rC=rampa('#c87a3a'),rT=rampa('#6a4a30'),rM=rampa('#5a3a3a'),rV=rampa('#5a6a34'),P=[],DD=[],yH=176;
L.rect(0,0,FW,FH,(X,Y,i,j)=>{if(Y<yH){const m=yH-30-fbm(X*.012,2)*46-(ruido(X*.06,5)-.5)*8,ds=Math.hypot(X-470,Y-142);if(Y>m)return q(rM,.3+(Y-m)/130+(fbm(X*.05,Y*.05)-.5)*.14,i,j);
if(ds<17)return[255,236,180];return q(rC,.2+Y/yH*.56+(fbm(X*.006,Y*.03)-.5)*.18-ds/2300+(ds<40?.2:0),i,j)}
const d=(Y-yH)/(FH-yH),cu=X>70-d*110&&X<400+d*70&&Y>yH+10,fi=((X-235)/(d+.3))*.045;if(cu)return q(rV,.42+(Math.sin(fi*6.283)>.1?.14:-.1)+(fbm(X*.2,Y*.3)-.5)*.2-d*.06,i,j);
return q(rT,.5-d*.1+(fbm(X*.05,Y*.2)-.5)*.24+(ruido(X*.6,Y*.6)-.5)*.06,i,j)});
for(const[x,r,c]of[[116,56,'#9a9488'],[236,34,'#a8a294'],[560,44,'#9a9488'],[330,20,'#8a8478']]){P.push(cupula(x,yH+4,r,c),cupula(x+r*.3,yH+4,r*.7,tono(c,.08),.76),['r',x-r,yH+2,r*2,4,tono(c,-.2),{rr:0}]);
for(let i=0;i<Math.round(r/9);i++)P.push(['r',x-r*.6+i*r*.42,yH-r*.36,4,3,'#ffd98a',{glow:1}]);for(let i=1;i<4;i++)DD.push(['l',x-r+i*r/2,yH+2,x-r*.7+i*r*.35,yH+4-Math.sqrt(Math.max(0,1-((i-2)/2.2)**2))*r*.8,.5,tono(c,-.2),.2])}
P.push(['l',396,yH+6,402,yH-44,2,'#4a3a30'],['l',428,yH+6,422,yH-44,2,'#4a3a30'],['l',400,yH-18,424,yH-22,1.2,'#4a3a30'],['r',394,yH-70,36,28,'#7a8088',{rr:4}],['r',394,yH-60,36,3,'#5a6068',{rr:0}],
['l',486,yH+4,486,yH-62,1.6,'#3a3030'],['l',478,yH-52,494,yH-52,1,'#3a3030'],['l',481,yH-40,491,yH-40,1,'#3a3030'],['e',486,yH-64,2,2,'#ff4d4d',{glow:1}],['r',474,yH-12,24,16,'#8a8478'],['r',480,yH-7,6,4,'#ffd98a',{glow:1}]);
L.piezas([...P,...DT(DD)]);
for(const[x,r]of[[116,56],[236,34],[560,44],[330,20],[412,20]])L.spol([x-r,yH+6,x+r*.6,yH+6,x-r*.4-r*2.4,yH+6+r*.5,x-r-r*2.6,yH+6+r*.34],.7);
L.luz([[470,142,330,.9,AMB]],.5,{ap:1});return{im:L.fin(),yH}};
const salaRadio=inf=>{const L=new Lam(FW,FH),V=[340,50,232,106],yS=214,mW=chapa('#4a463c',{pw:70,ph:60,s:12,rem:1,oxi:.3}),mF=rejilla('#33302a',{pw:44,ph:9}),mm=membrana('#5a3270','#7a4a86',7),P=[],DD=[];
const cub=(X,Y)=>fbm(X*.016+2,Y*.022)+(ruido(X*.07,Y*.05)-.5)*.16+(Y>yS?.05:0)+(Y<40?.08:0);
L.rect(0,0,FW,FH,(X,Y,i,j)=>{if(X>V[0]&&X<V[0]+V[2]&&Y>V[1]&&Y<V[1]+V[3])return inf&&cub(X,Y)>.6?mm(X,Y,i,j,-.1):null;return Y<yS?mW(X,Y,i,j):mF(X,44*Math.log(1+(Y-yS)/22),i,j)});
L.sdeg(0,0,FW,30,'arr',.8).sdeg(0,yS,FW,9,'arr',.9);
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
if(inf){
L.zona(0,0,FW,FH,(X,Y,i,j,d,a)=>{if(!d[a+3])return null;const m=cub(X,Y);return m>.46?mm(X,Y,i,j,m<.49?-.22:0):null});
const Q2=[];for(const[x,y,r]of[[150,228,17],[430,236,20],[560,222,14],[72,128,12],[600,60,12],[250,26,13]])Q2.push(['e',x,y,r,r*.72,QAMB2],['e',x-r*.2,y-r*.2,r*.6,r*.4,QAMB],['e',x,y,r*.26,r*.2,'#5a3a1a']);
for(const[x1,y1,x2,y2]of[[0,40,150,0],[640,30,470,0],[90,214,40,278],[330,160,300,214],[572,156,600,214]])for(let i=0;i<6;i++){const a=i/6,b=(i+1)/6;Q2.push(['l',lerp(x1,x2,a)+Math.sin(a*4)*5,lerp(y1,y2,a),lerp(x1,x2,b)+Math.sin(b*4)*5,lerp(y1,y2,b),4-i*.3,'#6a3a7a',{g:'h'+x1}])}
L.piezas(Q2);L.luz([[V[0]+V[2]/2,V[1]+50,230,.55,[230,170,90]],[150,170,110,.5,VER],[220,60,200,.4,[200,170,220]]],.4,{ap:1})}
else L.luz([[220,44,230,.95,AMB],[V[0]+V[2]/2,V[1]+50,220,.6,AMB],[156,170,60,.4,VER]],.4,{ap:1});
return{im:L.fin(),vent:V,suelo:238,micro:[268,174],alt:[74,160]}};
const planeta=(col='#b8743a',osc=0)=>{const Lw=900,L=new Lam(Lw,FH),rp=rampa(col),cx=450,cy=930,r=760;
L.zona(0,150,Lw,FH,(X,Y,i,j)=>{const d=Math.hypot(X-cx,Y-cy);if(d>r)return null;const e=r-d;return q(rp,.64-e/170+(fbm(X*.012,Y*.03)-.5)*.34+(fbm(X*.05,Y*.1)-.5)*.12+(e<2.5?.3:0)-osc,i,j)});
L.luz([[650,150,540,.8,AMB]],osc?.3:.5,{ap:1});return{im:L.fin(),ancho:Lw}};
const marea=()=>{const Lw=560,L=new Lam(Lw,FH),r1=rampa('#3a1e5a'),r2=rampa('#5a2a6a');
L.rect(0,0,Lw,FH,(X,Y,i,j)=>{const b=110+(fbm(X*.01,Y*.012)-.5)*200+(fbm(X*.04,Y*.04+3)-.5)*50,k=(X-b)/70;if(k<=0)return null;if(k<1&&!dith(i>>1,j>>1,k))return null;
const v=fbm(X*.014,Y*.02+5),ve=Math.abs(ruido(X*.04+v*4,Y*.03)-.5);return q(v>.5?r2:r1,.3+(v-.5)*.5+(ve<.03?.22:0),i,j)});
return{im:L.fin(),ancho:Lw}};
const camara=()=>{const L=new Lam(FW,FH),mm=membrana('#3a2450','#5a2a5a',2),rC=rampa('#7a3a5a'),rV=rampa('#2a6a3e'),cor=[330,114,56],P=[],yS=236;
L.rect(0,0,FW,FH,(X,Y,i,j)=>mm(X,Y,i,j,-Math.abs(Y-130)/420));
for(const[x1,y1,x2,y2]of[[292,68,200,0],[366,64,450,0],[284,148,120,216],[378,148,540,212],[330,172,330,240],[290,84,0,56],[370,84,640,66]])for(let i=0;i<8;i++){const a=i/8,b=(i+1)/8;P.push(['l',lerp(x1,x2,a)+Math.sin(a*3)*7,lerp(y1,y2,a),lerp(x1,x2,b)+Math.sin(b*3)*7,lerp(y1,y2,b),7-i*.5,'#6a3a6a',{g:'h'+x2}])}
P.push(['p',[0,yS-6,140,yS-14,330,yS,520,yS-14,640,yS-6,640,FH,0,FH],'#2a1a38']);
for(const[x,y,r]of[[70,120,13],[112,172,9],[560,110,14],[602,168,9],[190,58,8],[472,54,8],[40,204,8],[612,214,8]])P.push(['e',x,y,r,r*1.2,'#2a1a30'],['e',x,y,r*.6,r*.74,'#2a5a3a'],['e',x,y,r*.3,r*.4,'#7dff9a',{glow:1}]);
L.piezas(P);
L.zona(cor[0]-82,cor[1]-82,cor[0]+82,cor[1]+86,(X,Y,i,j)=>{const dx=(X-cor[0])/cor[2],dy=(Y-cor[1])/(cor[2]*1.15),e=1-dx*dx-dy*dy+(fbm(X*.04,Y*.04)-.5)*.3;if(e<=0)return null;
const ve=Math.abs(ruido(X*.06+dy*2,Y*.05)-.5),nu=Math.hypot(dx,dy)<.4;return q(nu?rV:rC,.3+Math.sqrt(Math.min(1,e))*.4-dx*.12-dy*.1+(ve<.035?.2:0)+(nu?.18:0)+(e<.08?-.16:0),i,j)});
L.luz([[cor[0],cor[1],250,.9,VER],[70,130,90,.5,VER],[570,120,90,.5,VER]],.3,{ap:1});return{im:L.fin(),cor,suelo:246}};
const jaula=()=>{const L=new Lam(FW,FH),rO=rampa('#1c1826'),rG=rampa('#9a7428'),yS=230,gl=[],P=[],rnd=azar(5);
L.rect(0,0,FW,FH,(X,Y,i,j)=>{if(Y>yS){const d=(Y-yS)/48,lo=((X-320)/(d*1.6+.5)+900)%60;return q(rO,.42-d*.1+(lo<1.2?-.2:0)+(fbm(X*.03,Y*.3)-.5)*.16+(Math.abs(((X+23)%46)-23)<5?.12*(1-d):0),i,j)}
const u=(X+23)%46,b=Math.abs(u-23);if(b<5)return q(rG,.5-(b/5)*.3+(u<23?.12:-.1)+(fbm(X*.3,Y*.02)-.5)*.2+(Y%38<1.4?-.3:0),i,j);
const re=Math.abs(ruido(X*.01+Y*.004,Y*.006)-.5);return q(rO,.4+(re<.05?.2:0)+(fbm(X*.02,Y*.02)-.5)*.2,i,j)});
for(let n=0;n<14;n++)for(const y of[66,106,146,184]){const x=23+46*n;gl.push([x,y]);for(let k=0;k<4;k++){const a=(rnd()*4|0)*Math.PI/4,r=3+rnd()*5,ox=(rnd()-.5)*8,oy=(rnd()-.5)*10;P.push(['l',x+ox,y+oy,x+ox+Math.cos(a)*r,y+oy+Math.sin(a)*r,1.4,'#6a5220'])}P.push(['e',x,y,1.6,1.6,'#6a5220'])}
P.push(['r',0,32,FW,6,'#7a5c22',{rr:0}],['r',0,204,FW,6,'#7a5c22',{rr:0}],['r',0,yS-2,FW,3,'#5a4418',{rr:0}]);L.piezas(P);L.sdeg(0,0,FW,40,'arr',.9);
L.luz([[320,120,380,.7,ORO]],.36,{ap:1});return{im:L.fin(),gl,suelo:244}};
const radioPant=()=>{const L=new Lam(FW,FH),mW=chapa('#2a303c',{pw:80,ph:70,s:23,rem:2,oxi:.3}),S=[150,40,340,154],P=[],DD=[];L.rect(0,0,FW,FH,(X,Y,i,j)=>mW(X,Y,i,j));
P.push(['r',S[0]-14,S[1]-14,S[2]+28,S[3]+28,GM2,{rr:8}],['r',S[0]-4,S[1]-4,S[2]+8,S[3]+8,'#0a0c10',{rr:5}],['r',S[0],S[1],S[2],S[3],'#06140e',{rr:4}],
...rep(6,i=>['e',180+i*56,236,11,11,'#1c2028']),...rep(6,i=>['e',180+i*56,236,7,7,i%2?'#3a4152':'#4a5266']),
['r',30,56,90,134,'#1c2028',{rr:4}],['r',520,56,90,62,'#1c2028',{rr:4}],['r',530,66,70,14,'#ffb35a',{glow:1}],['r',530,90,40,10,'#0b151c'],['r',520,140,90,50,'#1c2028',{rr:4}]);
for(let i=0;i<12;i++)DD.push(['r',38,66+i*10,74,3,'#0a0c10',.2]);for(let i=0;i<6;i++){const a=-2+i*.5;DD.push(['l',180+i*56,236,180+i*56+Math.cos(a)*6,236+Math.sin(a)*6,1,'#dfe4f3',1])}
for(let i=1;i<8;i++)DD.push(['l',S[0]+i*S[2]/8,S[1],S[0]+i*S[2]/8,S[1]+S[3],.4,'#12402a',.4]);for(let i=1;i<4;i++)DD.push(['l',S[0],S[1]+i*S[3]/4,S[0]+S[2],S[1]+i*S[3]/4,.4,'#12402a',.4]);
DD.push(...rep(4,i=>['r',530,148+i*9,30+i%2*30,2,'#5cff9a',.9]),['r',S[0]-14,S[1]-14,S[2]+28,.8,'#7a7d86',1]);
L.piezas([...P,...DT(DD)]);L.luz([[320,118,270,.8,VER],[565,73,70,.5,AMB]],.34,{ap:1});return{im:L.fin(),pant:S}};
function comunesC(K){const{f,nec,suma,halo,nota,gira90}=K;
const zum=(v=.04,dur=2,fr=110)=>{for(let i=0;i<dur*16;i++)nota(fr+(i%2)*4,i/16,.08,v,'sawtooth')};
const onda=(x,y,r,a,ap=.42,c='125,255,154')=>{if(r<=0||a<=0)return;suma(()=>{for(const[w,al]of[[5,.16],[2,.4],[.67,.9]]){f.strokeStyle=`rgba(${c},${al*a})`;f.lineWidth=w;f.beginPath();f.ellipse(x,y,r,r*ap,0,0,6.283);f.stroke()}})};
const traza=(x0,x1,y,amp,fr,t,col,gr=1)=>suma(()=>{for(const[w,al]of[[gr*3,.25],[gr,.95]]){f.strokeStyle=`rgba(${col},${al})`;f.lineWidth=w;f.beginPath();for(let x=x0;x<=x1;x+=2){const u=(x-x0)/(x1-x0),Y=y+Math.sin(x*fr-t*9)*amp*Math.sin(u*3.14)*(.7+.3*Math.sin(x*fr*.31+t*3));x===x0?f.moveTo(x,Y):f.lineTo(x,Y)}f.stroke()}});
const esq=(x,y,rot,k=1)=>{f.save();f.translate(x,y);f.rotate(rot);f.scale(k,k);for(const[c,p]of[['#0f0e16',[0,-7,3.4,0,0,7,-2.4,0]],['#3cc46a',[0,-6,2.4,0,0,6,-1.6,0]],['#dcffe4',[0,-6,.5,0,0,6,-1.6,0]]]){f.fillStyle=c;f.beginPath();f.moveTo(p[0],p[1]);for(let i=2;i<8;i+=2)f.lineTo(p[i],p[i+1]);f.fill()}f.restore()};
const fragA=(k,g)=>nec('fragA:'+k+g,()=>{const im=raster(Math.ceil(54*k),Math.ceil(51*k),SCN(FRAGATA_A(),k));return g?gira90(im):im});
const inc=(k,g)=>nec('inc:'+k+g,()=>{const im=raster(Math.ceil(56*k),Math.ceil(56*k),SCN(INCINERADORA(0),k));return g?gira90(im):im});
const lanz=(k,g)=>nec('lanz:'+k+g,()=>{const im=raster(Math.ceil(20*k),Math.ceil(24*k),SCN(LANZ(),k));return g?gira90(im):im});
return{zum,onda,traza,esq,fragA,inc,lanz}}
function planosC1(K){const{f,A,nec,fg,luz,cono,suma,halo,estrellas,motas,paso,gema,golpe,nota}=K,{nave,tobera,ventanal,dotacion,tinta,letras,cielo,medio}=comunes(K,'colmena'),{zum,onda,fragA,inc,lanz}=comunesC(K),PL=[];
const bg=()=>{CINE.cieloLugar('colmena');CINE.cieloLugar('colonias')};
PL[0]={n:'C1 P01 · La carta zumba',amb:'amb_puente',son:[[.4,'fx_cristal',.5]],dur:6.4,musica:0,ton:[[.2,()=>{for(let i=0;i<42;i++)nota(2500+h2(i,1)*900,i*.14+h2(i,2)*.05,.03,.035,'square')}],[.2,()=>zum(.03,3)],[3,()=>zum(.06,3.4)]],
pre(){nec('puente',puente)},
dib(t){const d=A.puente,fu=.5+t*.2,cx=236+t*7+Math.sin(t*70)*fu,cy=150+Math.sin(t*53)*.5,la=.5+.5*Math.sin(t*38),vx=430+Math.sin(t*61)*.6;f.fillStyle='#03050a';f.fillRect(0,0,FW,FH);
f.save();f.globalAlpha=.3;f.drawImage(d.im,-40,-14);f.restore();f.fillStyle='#0a0e16';f.fillRect(0,238,FW,40);f.fillStyle='#1c2430';f.fillRect(0,238,FW,1.34);
f.fillStyle='rgba(125,255,154,.12)';f.fillRect(236,238.6,cx-236,.67);
suma(()=>{cono(cx,cy,-1.7,.03,150,'rgba(110,150,255,.08)');cono(cx,cy,-.42,.03,150,'rgba(170,245,255,.08)');
const a=-2.5+Math.sin(t*38)*.02;cono(cx,cy,a,.1,330,`rgba(125,255,154,${.06+.06*la})`);cono(cx,cy,a,.04,330,`rgba(125,255,154,${.16+.2*la})`);cono(cx,cy,a,.012,330,`rgba(220,255,230,${.4+.4*la})`);halo(cx,cy,120+la*24,'rgba(125,255,154,.32)')});
gema(f,cx,cy,50,-.67,{grietas:1,rojaOn:0,caras:CAR});
f.fillStyle='rgba(150,190,210,.16)';f.fillRect(sn(vx-8),214,16,24);f.fillStyle='rgba(170,220,235,.34)';f.fillRect(sn(vx-7),224+Math.sin(t*44)*.6,14,13.4);f.fillStyle='#8aa4b4';f.fillRect(sn(vx-8),214,.67,24);f.fillRect(sn(vx+7.4),214,.67,24);f.fillRect(sn(vx-8),237.4,16,.67);
f.fillStyle='#dfeef6';f.fillRect(sn(vx-5+Math.sin(t*31)*2),224+Math.sin(t*44)*.6,5,.34);
luz(.5,[{x:cx,y:cy,r:210+la*20,col:'rgba(125,255,154,.5)',a:.36},{x:vx,y:226,r:60,f:.6}])}};
PL[1]={n:'C1 P02 · La Reina cae',amb:'amb_velo',dur:9.8,musica:0,voz:[['c1_narr1',2.4,'voz',{d:5}]],ton:[[1.3,()=>golpe(.3)],[3.2,()=>{nota(1568,0,4.6,.07,'sine');nota(1577,0,4.6,.05,'sine');nota(784,.4,3.8,.04,'sine')}]],
pre(){nec('nidoH',nidoHielo);bg();nec('reinaC',()=>[0,1].map(n=>tinte(CINE.curte(raster(Math.ceil(80*2.6),Math.ceil(62*2.6),SCN(SOB(T(REINA2(n),0,3),.55),2.6)),{tipo:'piel',pw:16,ph:12,s:2}),'#6a7078',.28)))},
dib(t){const d=A.nidoH,sub=ease((t-5.4)/4.2)*150,cae=ease(t/1.5),alza=ease((t-2.6)/.6)*(1-ease((t-6)/1.2)),R2=A.reinaC[t<1.4?paso(t,8):t>3&&t<6?paso(t,3):0],cx=320,cy=d.suelo+sub,can=cl((t-3.2)/.4)*(1-ease((t-6.6)/1.2));
cielo(20,40);estrellas(t,.2);f.drawImage(d.im,0,sn(sub));
f.fillStyle='rgba(4,3,9,.42)';f.beginPath();f.ellipse(cx,cy+2,96,9,0,0,6.283);f.fill();
f.save();f.translate(cx,cy);f.rotate(cae*.2-alza*.26);f.drawImage(R2,sn(-R2.width/2),sn(-R2.height+18+cae*22-alza*8));f.restore();
if(can>0)suma(()=>halo(cx+4,cy-70,40+Math.sin(t*20)*4,`rgba(125,255,154,${.7*can})`));
for(let i=0;i<4;i++){const e=t-3.2-i*1.3;if(e>0&&e<5)onda(cx,cy-70-e*46+sub*.2,20+e*84,(1-e/5)*.95,.36)}
tinta('rgb(176,186,196)',.34);luz(.42,[{x:cx,y:cy-60,r:270,f:.9},{x:cx,y:cy-70,r:200,col:'rgba(125,255,154,.5)',a:.4*can,f:0}])}};
PL[2]={n:'C1 P03 · La colmena abre los ojos',amb:null,son:[[7.4,'fx_latido',.7]],dur:10,musica:1,voz:[['c1_narr2',3.6,'voz',{d:4.6}]],ton:[[.2,()=>zum(.03,3)],[3.2,()=>{zum(.04,3.2);zum(.03,3.2,165)}],[6.4,()=>{zum(.05,3.4);zum(.04,3.4,165);zum(.04,3.4,82)}],[4.6,()=>nota(300,0,.5,.1,'sawtooth')]],
pre(){nec('hueco',hueco);nec('capullos',capullos);nec('luna',luna);bg()},
dib(t){const barre=(u,dur=1.5)=>{const X=-80+u/dur*(FW+160);if(u>0&&u<dur)suma(()=>{const g=f.createLinearGradient(X-90,0,X+20,0);g.addColorStop(0,'rgba(125,255,154,0)');g.addColorStop(.8,'rgba(125,255,154,.3)');g.addColorStop(1,'rgba(220,255,230,.7)');f.fillStyle=g;f.fillRect(X-90,0,110,FH)});return X};
if(t<3.2){
const d=A.hueco,n=t<1.1?0:t<1.7?1:t<2.2?10:Math.round(10+ease((t-2.2)/.8)*140);cielo(120,0);estrellas(t,.2);f.drawImage(d.im,0,0);const X=barre(t-.2);
suma(()=>{for(let i=0;i<n;i++){const[x,y,p]=d.ojos[i],b=Math.sin(t*2+p*9)>-.9?1:0;if(!b)continue;f.fillStyle='#ffe94a';f.fillRect(sn(x-1.5),sn(y),.67,.67);f.fillRect(sn(x+1),sn(y),.67,.67);if(i<11)halo(x,y,7,'rgba(255,233,74,.5)')}});
luz(.5,[{x:325,y:146,r:230,f:.8},{x:X,y:140,r:160,f:.8}])}
else if(t<6.4){
const d=A.capullos,u=t-3.2,[x,y]=d.uno,ra=ease((u-1.3)/.5),ga=ease((u-1.9)/.5);f.drawImage(d.im,0,0);const X=barre(u,1.2);
if(ra>0){suma(()=>halo(x,y,46*ra,`rgba(125,255,154,${.6*ra})`));f.fillStyle='#0a0610';f.beginPath();f.moveTo(x-1,y-24*ra);f.lineTo(x+4*ra,y-8);f.lineTo(x+1,y+2);f.lineTo(x+5*ra,y+22*ra);f.lineTo(x-4*ra,y+8);f.lineTo(x-1,y-4);f.lineTo(x-5*ra,y-12*ra);f.fill();
suma(()=>{f.fillStyle=`rgba(125,255,154,${.8*ra})`;f.fillRect(x-.5,y-14*ra,1,28*ra)})}
if(ga>0){f.strokeStyle='#2a1650';f.lineWidth=1.6;for(const[s,o]of[[-1,-6],[1,4]]){f.beginPath();f.moveTo(x,y+o);f.lineTo(x+s*10*ga,y+o-6*ga);f.lineTo(x+s*16*ga,y+o+2*ga);f.stroke()}suma(()=>{f.fillStyle='#ffe94a';f.fillRect(x-2,y-2,.67,.67);f.fillRect(x+1,y-2,.67,.67)})}
luz(.46,[{x:330,y:150,r:330,f:.9},{x:X,y:140,r:170,f:.6}])}
else{
const d=A.luna,u=t-6.4,[x,y]=d.c,ab=ease((u-1.2)/2);cielo(260,0);estrellas(t,.1);f.drawImage(d.im,0,0);onda(-60,140,u*230,(1-u/2)*.8,1.1);
if(ab>0)suma(()=>{halo(x,y,110*ab,`rgba(125,255,154,${.45*ab})`);for(const[w,al]of[[7*ab,.2],[3*ab,.5],[1+ab,.95]]){f.fillStyle=`rgba(${al>.9?'225,255,235':'125,255,154'},${al})`;f.beginPath();f.ellipse(x,y,w,78*ab,0,0,6.283);f.fill()}});
luz(.5,[{x,y,r:230,f:.85},{x,y,r:170*ab,col:'rgba(125,255,154,.5)',a:.4*ab,f:0}])}}};
const fuera=(V,t,nb,enf)=>{const[x,y,w,h]=V;f.save();f.beginPath();f.rect(x,y,w,h);f.clip();const g=f.createLinearGradient(0,y,0,y+h);g.addColorStop(0,enf?'#3a2438':'#8a522c');g.addColorStop(1,enf?'#8a6a3a':'#eca858');f.fillStyle=g;f.fillRect(x,y,w,h);
f.fillStyle=enf?'#241a2a':'#5a3c28';for(const[dx,r]of[[40,15],[100,9],[176,12]]){f.beginPath();f.arc(x+dx,y+h-15,r,Math.PI,0);f.fill()}f.fillStyle=enf?'#1c1420':'#4a3020';f.fillRect(x,y+h-16,w,16);
if(nb>0){for(let i=0;i<30;i++){const bx=x+w+50-nb*w*(.35+h2(i,1)*.9)+h2(i,2)*40+Math.sin(t*2+i)*2,by=y+h2(i,3)*(h-20),r=14+h2(i,4)*44*nb,g2=f.createRadialGradient(bx,by,0,bx,by,r);g2.addColorStop(0,'rgba(34,16,52,.95)');g2.addColorStop(.6,'rgba(40,20,60,.7)');g2.addColorStop(1,'rgba(40,20,60,0)');f.fillStyle=g2;f.fillRect(bx-r,by-r,r*2,r*2)}
f.fillStyle='#1a0c28';for(let i=0;i<150;i++){const bx=x+w+10-nb*w*h2(i,5)*1.15+Math.sin(t*5+i)*4,by=y+h2(i,6)*(h-16)+Math.cos(t*4+i*2)*3;if(bx<x+w)f.fillRect(sn(bx),sn(by),1.34,.67)}}
f.restore()};
PL[3]={n:'C1 P04 · La colonia',amb:null,dur:12.8,musica:1,mudo:[8.4,13],voz:[['c1_narr3',8.8,'voz',{d:3.5}]],son:[[3.6,'fx_radio',.5],[4.8,'fx_enjambre',.7],[8.4,'ruidoTV'],[9.5,'ruidoTV'],[10.5,'ruidoTV'],[11.6,'ruidoTV']],ton:[[.3,()=>{for(const[n,a]of[[392,0],[494,.5],[587,1],[494,1.6],[440,2.2]])nota(n,a,.5,.05,'triangle')}],[6.6,()=>zum(.05,1.8,82)]],
pre(){nec('colonia',colonia);nec('sala0',()=>salaRadio(0));nec('sala1',()=>salaRadio(1));nec('oper',()=>figura(SOB(PER_OPERADORA(0)),FIG2[0],FIG2[1],2.6,FIG2[2]))},
dib(t){if(t<3.6){
const d=A.colonia;f.drawImage(d.im,0,0);for(let i=0;i<5;i++){const x=470+i*24+Math.sin(t*1.6+i*2)*16,y=206+(i%3)*12+Math.abs(Math.sin(t*5+i))*-3;f.fillStyle='rgba(20,10,10,.4)';f.fillRect(sn(x-9),sn(206+(i%3)*12+4),9,.67);f.fillStyle='#2a1c1c';f.fillRect(sn(x),sn(y),1.34,4);f.fillStyle=['#c84a3a','#3a7a8a','#c8a040'][i%3];f.fillRect(sn(x-.34),sn(y+1.34),2,1.67)}
motas(t,'255,220,160',60,.5);luz(.16,[{x:470,y:142,r:420,col:'rgba(255,170,80,.4)',a:.3}])}
else if(t<8.4){
const d=A.sala0,u=t-3.6,nb=ease((u-1.1)/3.2),gira=u>3.7,O=A.oper,[mx,my]=d.micro;fuera(d.vent,t,nb,0);f.drawImage(d.im,0,0);
pisa(f,O,gira?318:312,d.suelo,{fl:!gira});
if(u<3.3)suma(()=>{for(let i=0;i<3;i++){const e=(t*1.3+i/3)%1;f.strokeStyle=`rgba(255,220,160,${.5*(1-e)})`;f.lineWidth=.67;f.beginPath();f.arc(mx,my,4+e*14,2.2,4.1);f.stroke()}});
tinta('rgb(200,170,210)',nb*.26);luz(.1+nb*.2,[{x:220,y:60,r:260,f:.9},{x:456,y:104,r:200,f:.7*(1-nb*.5)}])}
else{
const d=A.sala1,pe=Math.sin(t*1.4)*.12,[ax,ay]=d.alt,hx=296+Math.sin(pe)*34,hy=198+Math.cos(pe)*34;fuera(d.vent,t,.55,1);f.drawImage(d.im,0,0);
f.strokeStyle='#1a1c22';f.lineWidth=1;f.beginPath();f.moveTo(296,198);f.lineTo(hx,hy);f.stroke();f.fillStyle='#0f0e16';f.beginPath();f.ellipse(hx,hy+4,4.4,5.6,0,0,6.283);f.fill();f.fillStyle='#4a4f58';f.beginPath();f.ellipse(hx,hy+4,3.4,4.6,0,0,6.283);f.fill();
suma(()=>{for(let i=0;i<14;i++){const a=h2(i,(t*24)|0)*6.283,r=h2(i+9,(t*24)|0)*12;f.fillStyle='rgba(220,235,230,.5)';f.fillRect(sn(ax+Math.cos(a)*r),sn(ay+Math.sin(a)*r),.67,.67)}});
motas(t,'200,160,230',50,.5);luz(.26,[{x:456,y:104,r:220,f:.7},{x:150,y:170,r:120,col:'rgba(125,255,154,.4)',a:.3+.1*Math.sin(t*5),f:.5}])}}};
PL[4]={n:'C1 P05 · La cuarentena',amb:'amb_espacio',dur:10.6,musica:2,voz:[['c1_narr4',1.6,'voz',{d:3.2}]],son:[[2.6,'fx_paso_nave',.5],[5.4,'canon'],[5.95,'canon']],ton:[[.3,()=>{for(let i=0;i<11;i++){nota(98,i*.9,.3,.12,'triangle');nota(147,i*.9+.45,.2,.07,'triangle')}}]],
pre(){nec('planA',()=>planeta());bg();fragA(1.5,0);inc(1.9,0);lanz(1.3,0)},
dib(t){const d=A.planA,cam=40+ease(t/10.6)*210,Fr=fragA(1.5,0),In=inc(1.9,0),Lz=lanz(1.3,0),ix=250+t*17-cam,iy=64;cielo(60+cam*.2,40,'colonias');estrellas(t,.3);f.drawImage(d.im,sn(-cam),0);
const sub=ease((t-2.6)/3),baj=ease((t-6.6)/3.2),cxv=602-cam,cyv=250-sub*86+baj*96,vu=t>6.4;f.save();f.translate(sn(cxv),sn(cyv));if(vu)f.scale(1,-1);suma(()=>halo(0,Lz.height/2+3,9,'rgba(255,170,80,.7)'));f.drawImage(Lz,sn(-Lz.width/2),sn(-Lz.height/2));f.restore();
for(let i=0;i<9;i++){const X=30+i*104-cam,Y=40+Math.sin(t*.8+i)*1.2;f.drawImage(Fr,sn(X-Fr.width/2),sn(Y));suma(()=>{for(const dx of[-9,0,9])halo(X+dx,Y+2,5,'rgba(110,190,255,.7)')})}
suma(()=>{for(const dx of[-19,19])halo(ix+dx,iy+In.height-4,16+Math.sin(t*23+dx)*3,'rgba(255,150,60,.7)')});f.drawImage(In,sn(ix-In.width/2),sn(iy));
for(const[ts,wx]of[[5.4,550],[5.95,654]]){const e=t-ts;if(e>0&&e<.22)suma(()=>{const X0=wx-cam,Y0=116,X1=cxv+(wx<600?-14:14),Y1=cyv-26;f.strokeStyle=`rgba(255,230,150,${1-e*4})`;f.lineWidth=1.4;f.beginPath();f.moveTo(X0,Y0);f.lineTo(X1,Y1);f.stroke();halo(X0,Y0,24,'rgba(255,220,150,.9)');halo(X1,Y1,16,'rgba(255,240,200,.9)')})}
tinta('rgb(226,222,206)',.3);luz(.3,[{x:320,y:120,r:470,f:.9}])}};
PL[5]={n:'C1 P06 · El puente',amb:'amb_puente',son:[[2.4,'fx_fragmento',.6]],dur:10,musica:1,voz:[['c1_narr5',.8,'voz',{d:3}],['c1_cap',4.4,'cap',{d:5.2}]],ton:[[.2,()=>zum(.05,2.6)],[3,()=>zum(.02,6)]],
pre(){const d=nec('puente',puente);for(const n of['cap','triA','triB'])fg(n,d.k);medio()},
dib(t){const med=t>4.1,d=med?medio():A.puente,e=d.e,qui=ease((t-2.4)/.6),la=.5+.5*Math.sin(t*(30-qui*24)),[vx,vy,vw,vh]=d.vent,px=vx+vw*.72,py=vy+vh*.42;
ventanal(d,(x,y,w,h)=>{estrellas(t,.5,x,y,w,h,150);suma(()=>halo(px,py,(20+la*6)*e,`rgba(125,255,154,${.5*qui})`))});
f.drawImage(d.im,0,0);dotacion(d,{sentado:0});
const gx=d.cap[0]+(24+(1-qui)*Math.sin(t*60)*1.4)*e,gy=d.cap[1]+(-50+(1-qui)*Math.sin(t*47)*.8)*e,a=Math.atan2(py-gy,px-gx),lg=Math.hypot(px-gx,py-gy)*qui;
suma(()=>{halo(gx,gy,(30+la*8)*e,'rgba(125,255,154,.6)');cono(gx,gy,a,.05,lg,'rgba(125,255,154,.14)');cono(gx,gy,a,.014,lg,'rgba(210,255,225,.4)')});gema(f,gx,gy,6*e,t*.6,{grietas:1,rojaOn:0,caras:CAR});
tinta('rgb(186,246,200)',.34);luz(.44,[{x:d.cap[0],y:d.cap[1]-102*e,r:340*e,f:.8},{x:gx,y:gy,r:(120+la*14)*e,col:'rgba(125,255,154,.5)',a:.4}])}};
PL[6]={n:'C1 P07 · La marea',amb:'amb_espacio',son:[[.1,'fx_subida'],[.3,'fx_enjambre',.6],[1.6,'fx_golpe_titulo']],dur:8.8,musica:3,ton:[[.3,()=>zum(.05,4)],[4,()=>{zum(.07,4);zum(.05,4,165)}],[3,()=>golpe(.35)]],
pre(){nec('marea',marea);bg();nave(90)},
dib(t){const d=A.marea,nv=nave(90),X=70+ease(t/8.8)*170,Y=176+Math.sin(t)*2,mx=FW-70-ease(t/8.4)*330;cielo(60+t*10,50,'colonias');estrellas(t,5);
for(const[x,y,r]of[[470,84,9],[546,152,6],[424,196,5],[596,58,4],[512,232,7],[372,60,4]]){const xx=x-t*3;f.fillStyle='#5a3a22';f.beginPath();f.arc(xx,y,r,0,6.283);f.fill();f.fillStyle='#c8843a';f.beginPath();f.arc(xx-r*.22,y-r*.22,r*.74,0,6.283);f.fill()}
f.drawImage(d.im,sn(mx),0);
suma(()=>{for(let i=0;i<60;i++){const x=mx+150+h2(i,1)*400,y=h2(i,2)*FH;if(x<FW&&Math.sin(t*1.6+i*3)>-.4){f.fillStyle='rgba(255,233,74,.8)';f.fillRect(sn(x),sn(y),.67,.67);f.fillRect(sn(x+2.4),sn(y),.67,.67)}}});
tobera(X+2,Y+nv.height/2,nv.height*.5,t,1.3);f.drawImage(nv,sn(X),sn(Y));luz(.3,[{x:300,y:140,r:460,f:.9}]);
letras('SONG OF THE SWARM',FW/2,112,40,t,1.6,'#e4ffd8',.07);const a=ease((t-3.9)/.8);f.globalAlpha=a;f.textAlign='center';f.fillStyle='#3a7a4a';f.fillRect(FW/2-110,122,220,.34);f.font='8px Silkscreen';f.fillStyle='#0f0e16';f.fillText('SECTOR I · THE FALLEN COLONIES',FW/2+.67,136.67);f.fillStyle='#a8f0b4';f.fillText('SECTOR I · THE FALLEN COLONIES',FW/2,136);f.globalAlpha=1}};
return PL}
function planosC2(K){const{f,A,nec,fg,luz,cono,suma,halo,estrellas,motas,paso,gema,motivo,golpe,nota,sacudir,fem,opc}=K,{nave,tobera,ventanal,dotacion,tinta,cielo}=comunes(K,'colonias'),{zum,onda,traza,esq,fragA,inc,lanz}=comunesC(K),PL=[];
const bg=()=>{CINE.cieloLugar('colonias');CINE.cieloLugar('colmena')},fr=(typeof LEG!=='undefined'&&LEG.fragmentos)||[],o=opc||{},eco=o.eco??fr.includes('eco'),ref=o.reflejo??fr.includes('reflejo'),kc=o.colonos??colonos();
const late=(d,t,fu=1)=>{const p=Math.pow(Math.max(0,Math.sin(t*3.4)),3);suma(()=>halo(d.cor[0],d.cor[1],80+p*36,`rgba(125,255,154,${(.16+.3*p)*fu})`));return p};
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
PL[1]={n:'C2 P02 · Se funden',amb:null,son:[[3.2,'fx_llave']],dur:7.6,musica:2,voz:[['c2_narr2',1.2,'voz',{d:4}]],ton:[[.3,()=>zum(.04,2.8,220)],[3.3,()=>{motivo(.1);nota(659,0,2.4,.06,'sine');nota(988,.2,2.2,.05,'sine')}]],
pre(){nec('camara',camara)},
dib(t){const d=A.camara,k=ease(t/3.2),hecho=t>3.2,fl=ease((t-3.2)/.25)*(1-ease((t-3.5)/1.8)),cx=350,cy=134,ex=lerp(130,cx-34,k*k),ey=cy+14+Math.sin(t*3)*4*(1-k),la=.5+.5*Math.sin(t*(hecho?2:26)),gx=cx-(hecho?0:k*k*8+Math.sin(t*40)*k);
f.fillStyle='#04030a';f.fillRect(0,0,FW,FH);f.save();f.globalAlpha=.34;f.drawImage(d.im,0,0);f.restore();
suma(()=>halo(cx,cy,130+la*16,`rgba(125,255,154,${hecho?.42:.14+.1*k})`));
gema(f,gx,cy,50,-.72+t*.02,{grietas:hecho?lerp(1,.6,ease((t-3.2)/1.6)):1,rojaOn:0,caras:hecho?CAR:{...CAR,2:'a'}});
if(!hecho){suma(()=>{halo(ex,ey,28,'rgba(160,255,190,.8)');for(let i=0;i<5;i++){f.strokeStyle=`rgba(160,255,190,${.34*k})`;f.lineWidth=.67;f.beginPath();f.moveTo(ex,ey);f.quadraticCurveTo(lerp(ex,gx,.5),ey+Math.sin(t*9+i*1.3)*16,gx-30,cy+(i-2)*9);f.stroke()}});esq(ex,ey,t*2.4,2.4)}
if(fl>0){f.fillStyle=`rgba(215,255,228,${fl*.92})`;f.fillRect(0,0,FW,FH)}
luz(.5,[{x:cx,y:cy,r:220+la*20+(hecho?90:0),col:'rgba(125,255,154,.5)',a:.4},{x:ex,y:ey,r:hecho?0:80,f:.8}])}};
PL[2]={n:'C2 P03 · La jaula',amb:null,son:[[7,'fx_subida',.6]],dur:13.4,musica:0,mudo:[0,14],voz:[['c2_narr3a',.8,'voz',{d:4.6}],['c2_narr3b',6,'voz',{d:6.8}]],ton:[[.4,()=>{for(let i=0;i<30;i++)nota(170+h2(i,3)*420,i*.3+h2(i,4)*.2,.05,.05,'sawtooth')}],[8.6,()=>golpe(.25)]],
pre(){nec('camara',camara);nec('jaula',jaula);fg('cap',1.3)},
dib(t){const d=A.jaula,m=A.camara,C=fg('cap',1.3),px=320,py=140,r=ease(t/8.6)*470,N=44,pt=i=>{const a=i/N*6.283,rr=r*(.84+.3*h2(i%N,7));return[px+Math.cos(a)*rr,py+Math.sin(a)*rr*.72]};
f.drawImage(d.im,0,0);
suma(()=>{for(const[x,y]of d.gl){const dd=Math.hypot(x-px,(y-py)*1.4);if(dd<r*.9){const a=cl((r*.9-dd)/70)*(.6+.4*Math.sin(t*2+x));halo(x,y,13,`rgba(255,210,120,${.55*a})`);f.fillStyle=`rgba(255,236,170,${a})`;f.fillRect(x-1,y-1,2,2)}}});
f.save();f.beginPath();f.rect(0,0,FW,FH);for(let i=N;i>=0;i--){const[X,Y]=pt(i);i===N?f.moveTo(X,Y):f.lineTo(X,Y)}f.closePath();f.clip('evenodd');f.drawImage(m.im,0,0);f.restore();
if(r<460){f.strokeStyle='#1a0e22';f.lineWidth=2;f.beginPath();for(let i=0;i<=N;i++){const[X,Y]=pt(i);i?f.lineTo(X,Y):f.moveTo(X,Y)}f.stroke();suma(()=>{f.strokeStyle=`rgba(190,255,210,${.7*(1-r/470)})`;f.lineWidth=1;f.beginPath();for(let i=0;i<=N;i++){const[X,Y]=pt(i);i?f.lineTo(X,Y):f.moveTo(X,Y)}f.stroke()})}
for(let i=0;i<70;i++){const a=h2(i,21)*6.283,ri=h2(i,22)*440,e=(r-ri)/64;if(e>0&&e<1.7){const x=px+Math.cos(a)*ri,y=py+Math.sin(a)*ri*.72+e*e*70;f.globalAlpha=1-e/1.7;f.fillStyle=i%2?'#5a2a5a':'#3a2450';f.fillRect(sn(x+Math.sin(e*6+i)*3),sn(y),1.67,5+h2(i,23)*6);f.globalAlpha=1}}
pisa(f,C[0],px,d.suelo,{fl:Math.floor(t/1.7)%2});
const ab=ease(t/9);luz(.6-ab*.2,[{x:px,y:py+30,r:110+ab*420,f:.92},{x:px,y:py,r:200+r*.5,col:`rgba(${t<5?'125,255,154':'255,210,120'},.4)`,a:.3,f:0}])}};
if(eco)PL[3]={n:'C2 P04 · Dos luces',amb:null,son:[[.4,'fx_fragmento',.6]],dur:5.8,musica:1,voz:[[ref?'c2_narr4b':'c2_narr4',.6,'voz',{d:4.8}]],ton:[[.4,()=>{motivo(.06);nota(98,0,2.6,.08,'sine')}],[3,()=>motivo(.05)]],
pre(){nec('camara',camara)},
dib(t){const cx=320,cy=134,p=Math.pow(.5+.5*Math.sin(t*4.2),2);f.fillStyle='#04030a';f.fillRect(0,0,FW,FH);f.save();f.globalAlpha=.14;f.drawImage(A.camara.im,0,0);f.restore();
suma(()=>{halo(cx+34,cy,90+p*30,`rgba(125,255,154,${.26+.2*p})`);halo(cx-34,cy,90+p*30,`rgba(150,235,255,${.26+.2*p})`);if(ref)halo(cx,cy-40,90+p*30,`rgba(110,150,255,${.26+.2*p})`);
cono(cx,cy,-.42,.03,220,`rgba(125,255,154,${.1+.2*p})`);cono(cx,cy,-2.72,.03,220,`rgba(170,245,255,${.1+.2*p})`);if(ref)cono(cx,cy,-1.57,.03,200,`rgba(110,150,255,${.1+.2*p})`)});
gema(f,cx,cy,50,-2.02+Math.sin(t*.8)*.08,{grietas:ref?.3:.6,rojaOn:0,caras:{0:'a',1:'n',2:'v',3:'a',4:ref?'b':'a',5:'f',6:'n'}});
luz(.5,[{x:cx,y:cy,r:230+p*30,col:'rgba(150,245,210,.5)',a:.3+.1*p}])}};

const trama=()=>nec('tramaSombra',()=>{const c=document.createElement('canvas');c.width=c.height=4;const g=c.getContext('2d');g.fillStyle='rgba(12,8,24,.5)';g.fillRect(0,0,2,2);g.fillRect(2,2,2,2);const p=f.createPattern(c,'repeat');p.setTransform(new DOMMatrix().scale(1/3));return p});
const KC=3.3,cm=()=>nec('cmadre',()=>CINE.curte(raster(Math.ceil(110*KC),Math.ceil(84*KC),SCN(COLMENAMADRE2(-15),KC)),{tipo:'piel',pw:8*KC,ph:6*KC,s:5})),cmG=()=>nec('cmadreG',()=>tinte(cm(),'#3a3842',.74)),mez=(a,b,k)=>`rgb(${a.map((v,i)=>Math.round(lerp(v,b[i],k))).join(',')})`;
PL[4]={n:'C2 P05 · La colmena se cierra',amb:null,son:[[.6,'fx_paso_nave',.6],[3,'fx_gema_apaga',.8]],dur:9.8,musica:0,mudo:[5,10],ton:[[0,()=>zum(.06,4.6)],[0,()=>zum(.04,4.2,165)]],
pre(){bg();cm();cmG();nave(28)},
dib(t){const im=cm(),nv=nave(28),cx=300,cy=138,gr=ease((t-1.6)/5),qd=ease((t-3)/3.4),ta=Math.min(t,3)+(1-(1-cl((t-3)/3.4))**2)*1.7,X0=cx-52*KC-1,Y0=cy-42*KC-1,k=ease((t-.6)/3.4),ci=ease((t-1.2)/5.4),Rt=lerp(47,-3,ci)*KC;
cielo(40,0,'colmena');estrellas(t,.2);
for(let i=0;i<300;i++){const a=h2(i,31)*6.283+ta*(.3+h2(i,32)*.5)*(i%2?1:-1),rr=170+h2(i,33)*200,x=cx+Math.cos(a)*rr*1.2+Math.sin(ta*3+i)*5,y=cy+Math.sin(a)*rr*.6+Math.cos(ta*4+i*2)*4;f.fillStyle=mez(i%3?[142,91,224]:[192,160,255],[88,86,98],qd);f.fillRect(sn(x),sn(y),h2(i,34)>.7?1.67:1,1)}
f.drawImage(im,sn(X0),sn(Y0));if(gr>0){f.globalAlpha=gr;f.drawImage(cmG(),sn(X0),sn(Y0));f.globalAlpha=1}
const oj=ease((t-3)/2.6);suma(()=>halo(cx,cy,80,`rgba(255,233,74,${.3*(1-oj)})`));if(oj>0){f.fillStyle=`rgba(22,16,30,${oj})`;f.beginPath();f.ellipse(cx,cy,15*KC,13*KC,0,0,6.283);f.fill()}
if(t>.6){const X=cx+14+k*300,Y=cy+12+k*84;tobera(X+1,Y+nv.height/2,nv.height*.5,t,.6);f.drawImage(nv,sn(X),sn(Y))}
for(const par of[1,0])for(let i=0;i<8;i++){if(i%2!==par)continue;const a=i*Math.PI/4,b0=16*KC,P2=[cx+Math.cos(a-.4)*b0,cy+Math.sin(a-.4)*b0*.875,cx+Math.cos(a)*Rt,cy+Math.sin(a)*Rt*.83,cx+Math.cos(a+.4)*b0,cy+Math.sin(a+.4)*b0*.875];
f.fillStyle=mez(par?[106,64,176]:[74,42,128],par?[70,68,80]:[50,48,58],gr);f.strokeStyle='#0f0e16';f.lineWidth=1.34;f.beginPath();f.moveTo(P2[0],P2[1]);f.lineTo(P2[2],P2[3]);f.lineTo(P2[4],P2[5]);f.closePath();f.fill();f.stroke();
f.save();f.beginPath();f.moveTo(P2[0],P2[1]);f.lineTo(P2[2],P2[3]);f.lineTo(P2[4],P2[5]);f.closePath();f.clip();
const bx=(P2[0]+P2[4])/2,by=(P2[1]+P2[5])/2,so=Math.cos(a)-Math.sin(a)>0?4:0;
f.fillStyle=trama();f.beginPath();f.moveTo(bx,by);f.lineTo(P2[2],P2[3]);f.lineTo(P2[so],P2[so+1]);f.closePath();f.fill();
for(const u of[.2,.38,.55,.7,.83]){const x1=lerp(P2[0],P2[2],u),y1=lerp(P2[1],P2[3],u),x2=lerp(P2[4],P2[2],u),y2=lerp(P2[5],P2[3],u),mx=lerp(bx,P2[2],u+.07),my=lerp(by,P2[3],u+.07);
f.strokeStyle='rgba(15,10,26,.7)';f.lineWidth=.67;f.beginPath();f.moveTo(x1,y1);f.lineTo(mx,my);f.lineTo(x2,y2);f.stroke();
f.strokeStyle=mez([170,130,240],[130,128,140],gr);f.globalAlpha=.5;f.lineWidth=.34;f.beginPath();f.moveTo(x1,y1+.67);f.lineTo(mx,my+.67);f.lineTo(x2,y2+.67);f.stroke();f.globalAlpha=1}
f.restore();
f.strokeStyle=mez([192,160,255],[120,118,130],gr);f.lineWidth=.67;f.beginPath();f.moveTo(bx,by);f.lineTo(P2[2],P2[3]);f.stroke()}
luz(.3+gr*.16,[{x:cx,y:cy,r:340,f:.9}])}};
const ver=kc>=20?'A':kc>0?'B':'C';
PL[5]={n:'C2 P06 · Los colonos',amb:'amb_espacio',son:[[2,'fx_paso_nave',.5]],dur:9.8,musica:kc>=20?2:1,voz:[['c2_cap'+ver,1.6,'cap',{d:5.8}]],ton:kc>=20?[[3.6,()=>golpe(.2)]]:[],
pre(){nec('plan'+ver,()=>planeta('#b8743a',kc?0:.36));bg();nave(70);fragA(.95,1);inc(1.25,1);lanz(1.1,1)},
dib(t){const d=A['plan'+ver],nv=nave(70),Fr=fragA(.95,1),In=inc(1.25,1),Lz=lanz(1.1,1),ab=kc>=20?ease((t-3.6)/4):0,av=ease(t/9.8),X=kc>=20?130+av*250:kc?120+av*110:150+av*40,Y=124+Math.sin(t)*2,n=kc>=20?9:Math.min(3,kc),cy0=139;
cielo(80+t*4,40);estrellas(t,.5);f.drawImage(d.im,sn(-130),sn(34));
for(let i=0;i<5;i++){if(i===2)continue;const dy=(i-2)*56,Yc=cy0+dy+Math.sign(dy)*ab*70,Xc=548+Math.abs(i-2)*8;f.drawImage(Fr,sn(Xc-Fr.width/2),sn(Yc-Fr.height/2));suma(()=>halo(Xc+Fr.width/2-2,Yc,6,'rgba(110,190,255,.7)'))}
const Yi=cy0-ab*150,Xi=540;suma(()=>{for(const dy of[-12,12])halo(Xi-In.width/2+4,Yi+dy,(kc?10:15)+Math.sin(t*23+dy)*3,'rgba(255,150,60,.7)')});f.drawImage(In,sn(Xi-In.width/2),sn(Yi-In.height/2));
for(let i=0;i<n;i++){const lx=X-36-i*30,ly=Y+nv.height/2-Lz.height/2+(i%2?17:-15)+Math.sin(t*1.4+i)*1.5;suma(()=>halo(lx-1,ly+Lz.height/2,8,'rgba(255,170,80,.6)'));f.drawImage(Lz,sn(lx),sn(ly))}
tobera(X+2,Y+nv.height/2,nv.height*.5,t,kc?.8:.3);f.drawImage(nv,sn(X),sn(Y));
luz(kc?.3:.5,[{x:320,y:130,r:470,f:.9}])}};
PL[6]={n:'C2 P07 · La radio',amb:'amb_puente',dur:10.8,musica:0,voz:[['c2_trip_'+(fem?'f':'m'),3.2,'tripA',{d:6.2}]],son:[[4.8,'fx_consola',.5],[.4,'ruidoTV'],[2,'ruidoTV'],[5,'ruidoTV']],ton:[[4.8,()=>zum(.015,5.6,196)]],
pre(){const d=nec('puente',puente);for(const n of['cap','triA','triB'])fg(n,d.k);nec('radioP',radioPant)},
dib(t){const g1=30*(1-ease((t-5)/4.4))+1.2;
if(t<4.8){
const d=A.puente,[tx,ty]=d.trip[0];ventanal(d,(x,y,w,h)=>estrellas(t,.3,x,y,w,h,150));f.drawImage(d.im,0,0);dotacion(d);
f.strokeStyle='#14161c';f.lineWidth=2.4;f.beginPath();f.arc(tx,ty-78,10.6,Math.PI*1.04,Math.PI*1.96);f.stroke();for(const s2 of[-1,1]){f.fillStyle='#14161c';f.fillRect(sn(tx+s2*10.6-2.4),sn(ty-82),4.8,9);f.fillStyle='#4a5266';f.fillRect(sn(tx+s2*10.6-1.4),sn(ty-81),2.8,7)}suma(()=>{f.fillStyle='#7dff9a';f.fillRect(sn(tx-11.6),sn(ty-78),1,1)});
traza(23,85,88,7,.5,t,'125,255,154',.67);traza(23,85,108,1.6,.9,t,'255,200,110',.67);
luz(.44,[{x:320,y:140,r:340,f:.8},{x:tx-60,y:ty-120,r:150,col:'rgba(125,255,154,.4)',a:.3,f:.7}])}
else{
const d=A.radioP,[x,y,w,h]=d.pant;f.drawImage(d.im,0,0);traza(x+10,x+w-10,y+h*.36,g1,.09,t,'125,255,154',1.2);traza(x+10,x+w-10,y+h*.8,4.6,.21,t*1.3,'255,200,110',1);
f.font='7px Silkscreen';f.textAlign='left';f.fillStyle='rgba(125,255,154,.7)';f.fillText('HIVE',x+10,y+13);f.fillStyle='rgba(255,200,110,.8)';f.fillText('ORIGIN UNKNOWN',x+10,y+h*.8-14);
luz(.4,[{x:320,y:118,r:300,f:.9,col:'rgba(125,255,154,.3)',a:.2}])}}};
PL[7]={n:'C2 P08 · Hay otra que canta',amb:'amb_espacio',son:[[2.4,'fx_radio',.4]],dur:10,musica:0,mudo:[0,11],voz:[['c2_narr5',1.4,'voz',{d:6.2}]],ton:[[1,()=>zum(.02,3,196)],[4,()=>zum(.04,3,196)],[7,()=>zum(.08,1.9,196)]],
pre(){bg();nave(54)},
dib(t){const nv=nave(54),X=250-ease(t/7)*330,Y=150+Math.sin(t)*1.5,ng=ease((t-8.9)/.9),os=ease(t/7);cielo(60+ease(t/9)*260,0);estrellas(t,2+t);
tobera(X+2,Y+nv.height/2,nv.height*.5,t,.2);f.drawImage(nv,sn(X),sn(Y));
const g=f.createLinearGradient(0,0,FW,0);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(.75,`rgba(0,0,0,${.9*os})`);g.addColorStop(1,`rgba(0,0,0,${os})`);f.fillStyle=g;f.fillRect(0,0,FW,FH);
const a=ease((t-2.4)/1.6);if(a>0){f.globalAlpha=a;traza(360,560,140,5+Math.sin(t*2.2)*2+ease((t-6)/2.6)*5,.21,t*1.3,'255,200,110',1);f.globalAlpha=1}
luz(.34,[{x:X+30,y:Y+10,r:150,f:.8},{x:460,y:140,r:160,f:.5*a}]);if(ng>0){f.fillStyle=`rgba(0,0,0,${ng})`;f.fillRect(0,0,FW,FH)}}};
return PL}
const TEX=K=>{const fem=K.fem,o=K.opc||{},k=o.colonos??colonos();return{
c1_narr1:'The Queen fell on the outskirts of the Veil. And as she died, she sang.',c1_narr2:'Since then, the whole hive has been awake.',c1_narr3:'The colonies of the Frontier have stopped answering.',
c1_narr4:'The Armada has put them under quarantine.',c1_narr5:'And the Void Chart buzzes like a honeycomb.',c1_cap:'The chart is calling them, and they have something of ours. Let’s go and get it before the tide swallows everything.',
c2_narr1:'The heart breaks and the fragment falls into your hand. It’s warm, and it hums.',c2_narr2:'The Void Chart recognizes it and melts into it.',
c2_narr3a:'And then you understand: the Swarm didn’t want the light. It wanted the key.',c2_narr3b:'Those who made the chart created it as a weapon… and locked it away. The chart is part of the key to its cage.',
c2_narr4:'The fragment of the Echo, the leviathans’ one, vibrates beside the new one. Two lights out of three. The chart weighs more than ever.',c2_narr4b:'The other two fragments vibrate beside the new one. Two more lights. That makes three.',
c2_capA:'They’re alive. The Armada wanted to burn them. Let them come and count them.',c2_capB:'We got out as many as we could. Not all of them. But we got them out.',c2_capC:'We didn’t save anyone. This light had better be worth what it cost.',
c2_trip_m:'Captain… the signal calling the hive didn’t come from the chart. It came from much farther away.',c2_trip_f:'Captain… the signal calling the hive didn’t come from the chart. It came from much farther away.',
c2_narr5:'Deep in the radio, very faint, something answers. Another hum. There’s another one singing.'}};
if(typeof CAMP_DATOS!=='undefined'&&CAMP_DATOS.enjambre)Object.assign(CAMP_DATOS.enjambre,{cineInicio:'c1',cineFinal:'c2'});
Object.assign(CINE.PELIS,{c1:K=>({planos:planosC1(K),textos:TEX(K),quien:{},amb:null,ambC:'amb_espacio'}),c2:K=>({planos:planosC2(K),textos:TEX(K),quien:{},amb:null,ambC:null})});
})();
;
(()=>{
const{FW,FH,cl,lerp,ease,azar,h2,ruido,fbm,rampa,q,Lam,figura,tinte,figTinte,sn,pisa}=CINE,{puente,comunes}=CINE.X;
const AZU='110,160,255',CIA='125,220,247',VIO='184,168,232';
const CAR={2:'v',4:'b',5:'f',1:'n',6:'n'};
const PENTA=[784,880,1047,1175,1319,1568,1760,2093];
const PALE={b:['#1c3c9a','#3c6ce0','#dce6ff'],v:['#1c7a3a','#3cc46a','#dcffe4'],f:['#2a7c8c','#6ac8d4','#f0ffff']};
const HUECO=[176,26,468,18,548,146,452,262,196,256,104,142];
const PAN_I=[62,56,160,176],PAN_D=[418,56,160,176];
const VIS={ancha:[0,0,1],arc:[160,34,2],cap:[160,109,2],capI:[102,109,2],panI:[-30,104,2],panD:[345,104,2],suelo:[150,109,2]};
const muro=()=>{const L=new Lam(FW,FH),rp=rampa('#a4c0dc');
L.rect(0,0,FW,FH,(X,Y,i,j)=>{const b=230+(fbm(X*.003+1,Y*.011)-.5)*240+(fbm(X*.03,Y*.03+2)-.5)*40,k=(X-b)/110;if(k<=0)return null;if(k<1&&!dith(i>>1,j>>1,k*k))return null;
const v=fbm(X*.009,Y*.013+5),w=fbm(X*.03+3,Y*.04);return q(rp,.44+(v-.5)*.5+(w-.5)*.16+Math.min(.26,k*.05),i,j)});
return{im:L.fin()}};
const bosque=(sd=1,osc=0)=>{const L=new Lam(FW,FH),rp=rampa(osc?'#56628a':'#9ab6d6'),rnd=azar(sd*13+5),P=[],DD=[],tips=[];
const nie=(X,Y,i,j,ex=0)=>q(rp,.5+(fbm(X*.008+sd,Y*.012)-.5)*.44+(fbm(X*.035,Y*.04+sd)-.5)*.14-(Y/FH-.5)*.16+ex,i,j);
L.rect(0,0,FW,FH,(X,Y,i,j)=>nie(X,Y,i,j));
const TON=osc?[['#5a6694','#4c5884'],['#48569a','#3a4684'],['#3a48a0','#2c3880'],['#5a4aa8','#463a8a']]:[['#9db4d4','#8ea6c8'],['#7a94c8','#6680b4'],['#5a74c0','#4a5ea4'],['#8a80d0','#6e64b4']];
const N=26;for(let n=0;n<N;n++){const d=n/N,x=16+rnd()*608,arr=rnd()<.4,h=40+d*120+rnd()*40,w=4+d*11+rnd()*3,yb=arr?-4:FH+4,s=arr?1:-1,yt=yb+s*h,[c1,c2]=TON[d<.34?0:d<.67?1:rnd()<.3?3:2];
P.push(['p',[x-w,yb,x-w*.35,yb+s*h*.78,x,yt,x+w*.4,yb+s*h*.72,x+w,yb],c1],['p',[x,yb,x,yt,x+w*.4,yb+s*h*.72,x+w,yb],c2]);DD.push(['l',x-w*.35,yb+s*h*.78,x,yt,.5,'#e8fbff',.9]);tips.push([x,yt,d,arr])}
L.piezas([...P,...DT(DD)]);
L.zona(0,0,FW,FH,(X,Y,i,j)=>{const m=fbm(X*.012+sd*2,Y*.02+7)-.7+Math.abs(Y-FH/2)/FH*.7;return m>0&&dith(i>>1,j>>1,Math.min(1,m*3.4))?nie(X,Y,i,j,.06):null});
if(osc)L.luz([[320,140,330,.6,[150,170,255]]],.4,{ap:1});
return{im:L.fin(),tips}};
const caraCristal=()=>{const L=new Lam(FW,FH),r1=rampa('#3a4a8a'),r2=rampa('#5a4a9a'),P=[];
L.rect(0,0,FW,FH,(X,Y,i,j)=>{if(pip(X,Y,HUECO))return null;const a=Math.atan2(Y-140,X-326),s=Math.floor((a+3.1416)/6.2832*9),v=h2(s,3);return q(s%2?r1:r2,.3+v*.3+(fbm(X*.02,Y*.02)-.5)*.2-Math.hypot(X-326,Y-140)/1400,i,j)});
for(let k=0;k<HUECO.length;k+=2){const x=HUECO[k],y=HUECO[k+1],x2=HUECO[(k+2)%12],y2=HUECO[(k+3)%12];P.push(['l',x,y,326+(x-326)*3,140+(y-140)*3,1.2,'#8aa4e0'],['l',x,y,x2,y2,2,'#c8e4ff'])}
L.piezas(P);L.luz([[326,140,330,.7,[150,170,255]]],.4,{ap:1});return{im:L.fin()}};

const archivo=(roto,V=[0,0,1])=>{const[ox,oy,e]=V,L=new Lam(FW,FH),rC=rampa(roto?'#4a3a86':'#3a5a9a'),rF=rampa(roto?'#1c1634':'#16203c'),rN=rampa('#0a0c1c'),yS=228,cols=[],porC=[];
for(let c=0;c<10;c++){const x=32+c*64;if(Math.abs(x-320)<70)continue;const o={x,alto:roto&&h2(c,9)>.45?60+h2(c,4)*110:0};cols.push(o);porC[c]=o}
L.rect(0,0,FW,FH,(Xs,Ys,i,j)=>{const X=ox+Xs/e,Y=oy+Ys/e;if(Y>yS){const d=(Y-yS)/50;return q(rF,.44-d*.14+(fbm(X*.02,Y*.3)-.5)*.14+(Math.abs(((X+32)%64)-32)<22?.1*(1-d):0),i,j)}
const c=Math.floor(X/64),u=X-(32+c*64),col=porC[c];
if(!col||Math.abs(u)>22)return q(rN,.3+(fbm(X*.02,Y*.02)-.5)*.3,i,j);
if(col.alto&&Y<yS-col.alto+(ruido(X*.3,c)-.5)*18)return q(rN,.3,i,j);
const fy=Y%22,cu=Math.floor((u+22)/5.5),hh=h2(cu+c*31,Math.floor(Y/22));
let t=.3+hh*.34-(yS-Y)/520;if(fy<1.6)t=.12;else if(fy<3)t+=.2;if(Math.abs(u)>20.4)t=.62;if(((u+22)%5.5)<.6)t-=.12;if(hh>.9)t+=.3;
if(e>1){const lu=(u+22)%5.5;if(fy>9&&fy<10.2&&lu>1.6&&lu<4.2)t+=.16;else if(fy>12.4&&fy<13.2&&lu>2.2&&lu<3.6&&hh>.4)t+=.12;t+=(ruido(X*2.3,Y*2.3)-.5)*.07}
return q(rC,t,i,j)});
L.sdeg(0,(0-oy)*e,FW,50*e,'arr',.9).sdeg(0,(yS-oy)*e,FW,8*e,'arr',.8);
L.luz([[(320-ox)*e,(112-oy)*e,290*e,.85,[150,180,255]]],roto?.3:.38,{ap:1});return{im:L.fin(),cols,ySuelo:yS,suelo:242,c:[320,108]}};
function comunesD(K){const{f,A,nec,fg,suma,halo,nota}=K;
const cri=(fr,at=0,vol=.05,dur=1.6)=>{nota(fr,at,dur,vol,'sine');nota(fr*2.01,at,dur*.6,vol*.4,'sine')};
const esq=(x,y,rot,k=1,pal='b',al=1)=>{f.save();f.globalAlpha=al;f.translate(x,y);f.rotate(rot);f.scale(k,k);const C=PALE[pal];for(const[c,p]of[['#0f0e16',[0,-7,3.4,0,0,7,-2.4,0]],[C[1],[0,-6,2.4,0,0,6,-1.6,0]],[C[2],[0,-6,.5,0,0,6,-1.6,0]]]){f.fillStyle=c;f.beginPath();f.moveTo(p[0],p[1]);for(let i=2;i<8;i+=2)f.lineTo(p[i],p[i+1]);f.fill()}f.restore()};

const AN=[[34,18,'#8ab8d0','#6a98b8',.5],[26,14,'#6ad0f0','#9aa8d8',-.7],[18,10,'#a8e0f4','#8ab8d0',1]];
const arch=(cx,cy,sc,t,o={})=>{const al=o.alin||0,rot=o.rotos||[],nu=o.nuc??1;f.save();if(o.al!=null)f.globalAlpha=o.al;
f.fillStyle='rgba(18,24,48,.6)';f.beginPath();f.ellipse(cx,cy,44*sc,38*sc,0,0,6.283);f.fill();
AN.forEach(([r,n,c1,c2,v],i)=>{const g=lerp(t*v*.5,0,al)+i*.3*(1-al),br=rot.includes(i);
if(!br){f.strokeStyle='#0f0e16';f.lineWidth=Math.max(1.6,sc*1.3);f.beginPath();f.ellipse(cx,cy,r*1.2*sc,r*sc,0,0,6.283);f.stroke();f.strokeStyle=c2;f.lineWidth=Math.max(1,sc*.7);f.beginPath();f.ellipse(cx,cy,r*1.2*sc,r*sc,0,0,6.283);f.stroke()}
for(let k=0;k<n;k++){if(br&&h2(k,i+5)<.4)continue;const a=k/n*6.283+g;if(o.abre&&i===2&&Math.abs(((a-1.571)%6.283+9.4248)%6.283-3.1416)<o.abre*.95)continue;
let x=cx+Math.cos(a)*r*1.2*sc,y=cy+Math.sin(a)*r*sc;if(br){x+=(h2(k,i)-.5)*30*sc+Math.sin(t*.6+k)*3;y+=(h2(k,i+2)-.3)*26*sc+Math.cos(t*.5+k)*3}
const w=(i?3.8:4.4)*sc*.9,h=(i?4.8:5.6)*sc*.9;f.fillStyle='#0f0e16';f.fillRect(sn(x-w/2-.67),sn(y-h/2-.67),w+1.34,h+1.34);f.fillStyle=c1;f.fillRect(sn(x-w/2),sn(y-h/2),w,h);f.fillStyle='#e8fbff';f.fillRect(sn(x-w/2),sn(y-h/2),w,.67);
if(k%3===0){f.fillStyle=br?'#4a5a8a':'#7ddcf7';f.fillRect(sn(x-sc*.25),sn(y-h*.25),sc*.5,h*.5)}}});
for(let k=0;k<6;k++){const a=k/6*6.283+t*.4,x=cx+Math.cos(a)*11*sc,y=cy+Math.sin(a)*10*sc;f.fillStyle=k%2?'#a8e0f4':'#8ab8d0';f.beginPath();f.moveTo(x+Math.cos(a)*5*sc,y+Math.sin(a)*5*sc);f.lineTo(x+Math.cos(a+1.6)*1.8*sc,y+Math.sin(a+1.6)*1.8*sc);f.lineTo(x-Math.cos(a)*1.5*sc,y-Math.sin(a)*1.5*sc);f.lineTo(x+Math.cos(a-1.6)*1.8*sc,y+Math.sin(a-1.6)*1.8*sc);f.fill()}
f.fillStyle='#5a6aa8';f.beginPath();f.ellipse(cx,cy,10*sc,9*sc,0,0,6.283);f.fill();
f.fillStyle=`rgba(125,220,247,${nu})`;f.beginPath();f.ellipse(cx,cy,7*sc,6.4*sc,0,0,6.283);f.fill();f.fillStyle=`rgba(255,255,255,${nu})`;f.beginPath();f.ellipse(cx,cy,3.6*sc,3.2*sc,0,0,6.283);f.fill();
f.restore();if(nu>0)suma(()=>halo(cx,cy,60*sc*(.6+.4*nu),`rgba(${CIA},${.5*nu*(o.al??1)})`))};
const sil=(quien,k)=>nec('sil'+quien+'@'+k,()=>[0,1].map(n=>figTinte(figura(SOB(quien==='v'?capArte2('varo',n,'base','base'):sinPieza(ENE_PIR(n),'arma')),FIG2[0],FIG2[1],k,FIG2[2]),'#070c26',.95)));
const panel=([x,y,w,h],a,fn,col=AZU)=>{f.fillStyle='#060a1e';f.fillRect(x,y,w,h);suma(()=>{const g=f.createLinearGradient(0,y,0,y+h);g.addColorStop(0,`rgba(${col},${.16*a})`);g.addColorStop(1,`rgba(${col},${.5*a})`);f.fillStyle=g;f.fillRect(x,y,w,h)});
f.fillStyle='rgba(4,8,24,.4)';for(let yy=Math.ceil(y/22)*22;yy<y+h;yy+=22)f.fillRect(x,yy,w,1);f.fillStyle=`rgba(200,222,255,${.04+.06*a})`;for(let xx=x+2.67;xx<x+w;xx+=5.34)f.fillRect(xx,y,.67,h);
f.save();f.beginPath();f.rect(x,y,w,h);f.clip();fn(x,y,w,h);f.restore();
f.fillStyle='#0f0e16';f.fillRect(x-2.67,y-2.67,w+5.34,2.67);f.fillRect(x-2.67,y+h,w+5.34,2.67);f.fillRect(x-2.67,y,2.67,h);f.fillRect(x+w,y,2.67,h);
f.fillStyle=`rgba(200,228,255,${.3+.6*a})`;f.fillRect(x-1.34,y-1.34,w+2.67,.67);f.fillRect(x-1.34,y+h+.67,w+2.67,.67);f.fillRect(x-1.34,y,.67,h);f.fillRect(x+w+.67,y,.67,h)};
const piezas=(cx,cy,t,R,a,rota)=>{for(let i=0;i<3;i++){const an=t*1.2+i*2.094,pa='bvf'[i],fl=rota?(h2((t*14)|0,i)>.34?1:.25):1,x=cx+Math.cos(an)*R+(rota?(h2((t*30)|0,i+3)-.5)*5:0),y=cy+Math.sin(an)*R*.6+(rota?(h2((t*30)|0,i+7)-.5)*5:0);
if(a*fl<=0)continue;suma(()=>halo(x,y,20,`rgba(${[AZU,'125,255,154',CIA][i]},${.6*a*fl})`));esq(x,y,an*1.6,1.7,pa,a*fl)}};
return{cri,esq,arch,sil,panel,piezas}}
function planosD1(K){const{f,A,nec,fg,luz,cono,suma,halo,estrellas,motas,paso,gema,motivo,golpe,nota,sacudir,opc}=K,{nave,tobera,tobArr,ventanal,dotacion,tinta,letras,cielo,medio}=comunes(K,'velo'),{cri,esq,sil}=comunesD(K),PL=[];
const bg=()=>{CINE.cieloLugar('velo')},fr=(typeof LEG!=='undefined'&&LEG.fragmentos)||[],o=opc||{},llevo=[['eco',o.eco??fr.includes('eco')],['zumbido',o.zumbido??fr.includes('zumbido')]].filter(x=>x[1]).map(x=>x[0]);
const orden=(d,ox,oy)=>d.ord||(d.ord=d.tips.map((p,i)=>i).sort((a,b)=>Math.hypot(d.tips[a][0]-ox,d.tips[a][1]-oy)-Math.hypot(d.tips[b][0]-ox,d.tips[b][1]-oy)));
const camino=(d,n,t,ox,oy)=>{const O=orden(d,ox,oy);suma(()=>{let px=ox,py=oy;for(let k=0;k<Math.min(n,O.length);k++){const[x,y,dd]=d.tips[O[k]],b=.6+.4*Math.sin(t*2.4+k);f.strokeStyle=`rgba(${AZU},${.3*b})`;f.lineWidth=.67;f.beginPath();f.moveTo(px,py);f.lineTo(x,y);f.stroke();halo(x,y,10+dd*14,`rgba(${AZU},${.7*b})`);f.fillStyle='#e8f0ff';f.fillRect(sn(x-.67),sn(y-.67),1.34,1.34);px=x;py=y}})};
PL[0]={n:'D1 P01 · La luz del Reflejo',dur:7.4,musica:0,amb:'amb_puente',son:[[.4,'fx_fragmento',.6]],voz:[['d1_narr1',1.4,'voz',{d:5}]],ton:[[.5,()=>cri(784)],[1.3,()=>cri(1047)],[2.1,()=>cri(880)],[2.9,()=>cri(1319)],[4.1,()=>{for(let i=0;i<10;i++)cri(PENTA[i%8],i*.12,.03,1)}]],
pre(){nec('puente',puente)},
dib(t){const d=A.puente,cx=150,cy=152,PT=[[cx,cy],[446,74],[560,206],[262,231],[604,40]],la=.5+.5*Math.sin(t*5);
f.fillStyle='#03050a';f.fillRect(0,0,FW,FH);f.save();f.globalAlpha=.3;f.drawImage(d.im,-40,-14);f.restore();f.fillStyle='#0a0e16';f.fillRect(0,238,FW,40);f.fillStyle='#1c2430';f.fillRect(0,238,FW,1.34);
f.fillStyle='#0f0e16';f.fillRect(552,197,16,41.4);f.fillRect(556,183,8,15);f.fillStyle='#2f6b3a';f.fillRect(553.34,198.34,13.34,39.67);f.fillRect(557.34,184.34,5.34,14);f.fillStyle='#7ab88a';f.fillRect(554.67,202,1.34,28);
f.fillStyle='#0f0e16';f.fillRect(214,229,96,9);f.fillStyle='#4a3424';f.fillRect(215.34,230.34,93.34,6.34);f.fillStyle='#0f0e16';f.fillRect(254,226,16,12);f.fillStyle='#b8923a';f.fillRect(255.34,227.34,13.34,9.34);f.fillStyle='#4a3424';f.fillRect(258.67,230,6.67,4);
suma(()=>{for(let s=0;s<4;s++){const e=cl((t-.5-s*.8)/.25);if(e<=0)break;const a=PT[s],b=PT[s+1],x=lerp(a[0],b[0],e),y=lerp(a[1],b[1],e);
for(const[w,al]of[[4,.14],[1.6,.4],[.67,.95]]){f.strokeStyle=`rgba(${w<1?'220,232,255':AZU},${al})`;f.lineWidth=w;f.beginPath();f.moveTo(a[0],a[1]);f.lineTo(x,y);f.stroke()}
if(e>=1&&s<3)halo(b[0],b[1],14+la*4,`rgba(${AZU},.8)`)}
halo(cx,cy,110+la*20,`rgba(${AZU},.34)`);
const k=ease((t-3.9)/1.6);if(k>0)for(let i=0;i<34;i++){const x=40+h2(i,1)*560,y=20+h2(i,2)*210,a=Math.atan2(40-y,604-x),al=k*(.5+.5*Math.sin(t*3+i));if(al<=0)continue;f.fillStyle=`rgba(200,220,255,${al})`;f.fillRect(sn(x),sn(y),1,1);f.strokeStyle=`rgba(${AZU},${al*.5})`;f.lineWidth=.67;f.beginPath();f.moveTo(x,y);f.lineTo(x+Math.cos(a)*(8+k*10),y+Math.sin(a)*(8+k*10));f.stroke()}});
gema(f,cx,cy,48,-.67+t*.03,{grietas:1,rojaOn:0,caras:CAR});
luz(.5,[{x:cx,y:cy,r:210,col:`rgba(${AZU},.5)`,a:.36},{x:446,y:74,r:90,f:.5},{x:560,y:206,r:70,f:.6},{x:262,y:231,r:60,f:.6}])}};
PL[1]={n:'D1 P02 · El Velo',dur:10,musica:1,voz:[['d1_narr2',3.4,'voz',{d:4.6}]],ton:[[.4,()=>{for(let i=0;i<7;i++)cri(PENTA[(i*5)%8]*2,i*1.3,.018,2.4)}]],
pre(){nec('muro',muro);bg();nave(46)},
dib(t){const nv=nave(46),e=ease(t/9),X=40+e*300,Y=150-e*8,s=lerp(1,.5,e),al=1-cl((X-250)/80);cielo(40+t*3,30);estrellas(t,.3);
f.drawImage(A.muro.im,0,0);
suma(()=>{for(let i=0;i<5;i++){const x=340+h2(i,1)*260+Math.sin(t*.3+i*2)*30,y=40+h2(i,2)*200+Math.cos(t*.24+i)*18;halo(x,y,40+h2(i,3)*30,`rgba(${i%2?VIO:CIA},.2)`)}
for(let i=0;i<4;i++){const ph=(t*.55+h2(i,9))%1,b=ph<.06?1:ph<.1?.4:ph<.13?.8:0;if(b)halo(380+h2(i,5)*230,50+h2(i,6)*180,70+h2(i,7)*50,`rgba(240,248,255,${.5*b})`)}});
if(al>0){f.save();f.globalAlpha=al;tobera(X+1,Y+nv.height*s/2,nv.height*.5*s,t,.7*s);f.drawImage(nv,sn(X),sn(Y),nv.width*s,nv.height*s);f.restore()}
luz(.1,[{x:460,y:140,r:400,f:.9}])}};
PL[2]={n:'D1 P03 · Dentro de la niebla',dur:9.4,musica:1,ton:[[2,()=>{for(let i=0;i<22;i++)cri(PENTA[(i*3)%8],.2+i*.2,.03,1.4)}],[7,()=>{for(const n of[523,784,1047,1319])cri(n,0,.04,2.2)}]],
pre(){nec('bos1',()=>bosque(1));nave(64,'arr')},
dib(t){const d=A.bos1,nv=nave(64,'arr'),X=320,Y=206+Math.sin(t*.8)*2-t*1.4,ox=X,oy=Y+4,n=t<2?0:Math.round((t-2)/.2)+1;f.drawImage(d.im,0,0);
camino(d,n,t,ox,oy);
tobArr(X,Y+nv.height-2,nv.width*.5,t,.7);f.drawImage(nv,sn(X-nv.width/2),sn(Y));
suma(()=>halo(ox,oy,26,`rgba(${AZU},.6)`));
motas(t,'232,244,255',60,.6);luz(.12,[{x:320,y:150,r:420,f:.9}])}};
PL[3]={n:'D1 P04 · Los cristales hablan',dur:11,musica:0,son:[[7.15,'fx_latido',.7]],voz:[['d1_cri1',2.6,'cri',{d:6.6}]],ton:[[2.4,()=>{for(const n of[196,294,392,587])nota(n,0,6.4,.03,'sine')}],[7.2,()=>cri(2093,0,.05,1)]],
pre(){nec('puente',puente);nec('cara',caraCristal);fg('cap',2.2);nec('otroR',()=>figTinte(fg('pirN',2.2)[0],'#9a7af0',.62));nec('capEsp',()=>figTinte(fg('cap',4.4)[0],'#03040a',.94))},
dib(t){const d=A.puente,otro=t>7.2&&t<8.3,C=otro?A.otroR:fg('cap',2.2)[0],la=.5+.5*Math.sin(t*3),gx=otro?310:342,gy=188;
f.fillStyle='#04050c';f.fillRect(0,0,FW,FH);
f.save();f.beginPath();for(let k=0;k<12;k+=2)k?f.lineTo(HUECO[k],HUECO[k+1]):f.moveTo(HUECO[k],HUECO[k+1]);f.closePath();f.clip();
f.fillStyle='#060a1c';f.fillRect(0,0,FW,FH);f.save();if(otro){f.translate(652,0);f.scale(-1,1)}f.globalAlpha=.8;f.drawImage(d.im,326-FW*.31,140-FH*.31-12,FW*.62,FH*.62);f.restore();
pisa(f,C,326,236,{so:0,fl:otro});
suma(()=>halo(gx,gy,26+la*6,`rgba(${AZU},.7)`));gema(f,gx,gy,6,t*.5,{grietas:1,rojaOn:0,caras:CAR});
f.fillStyle=`rgba(${otro?'150,110,230':AZU},${otro?.3:.2})`;f.fillRect(0,0,FW,FH);
suma(()=>{for(let i=0;i<3;i++){const x=120+i*150+Math.sin(t*.3+i)*20;f.fillStyle='rgba(220,235,255,.07)';f.beginPath();f.moveTo(x,10);f.lineTo(x+40,10);f.lineTo(x-50,270);f.lineTo(x-90,270);f.fill()}});
f.restore();f.drawImage(A.cara.im,0,0);
pisa(f,A.capEsp,112,338,{so:0});
luz(.36,[{x:326,y:140,r:300,f:.9,col:`rgba(${AZU},.4)`,a:.24}])}};
llevo.forEach((fgm,n)=>{const pa=fgm==='eco'?'f':'v',cara=fgm==='eco'?5:2,rgb=fgm==='eco'?CIA:'125,255,154';
PL[4+n]={n:'D1 P05 · Pesa, ¿verdad? ('+fgm+')',dur:5.4,musica:0,son:[[.5,'fx_fragmento',.6]],voz:[['d1_cri_'+fgm,.7,'cri',{d:4.2}]],ton:[[.5,()=>cri(fgm==='eco'?392:659,0,.06,2.6)]],
pre(){nec('puente',puente)},
dib(t){const cx=320,cy=132,p=ease((t-.5)/.5)*(.6+.4*Math.sin(t*4));f.fillStyle='#04030a';f.fillRect(0,0,FW,FH);f.save();f.globalAlpha=.16;f.drawImage(A.puente.im,0,0);f.restore();
suma(()=>{halo(cx,cy,120,`rgba(${AZU},.2)`);halo(cx+(pa==='f'?-30:30),cy,90+p*30,`rgba(${rgb},${.5*p})`);cono(cx,cy,pa==='f'?-2.72:-.42,.03,220,`rgba(${rgb},${.3*p})`)});
gema(f,cx,cy,50,(pa==='f'?-2.02:-.72)+Math.sin(t*.8)*.06,{grietas:.6,rojaOn:0,caras:{0:'a',1:'n',2:'a',3:'a',4:'b',5:'a',6:'n',[cara]:pa}});
luz(.5,[{x:cx,y:cy,r:230+p*30,col:`rgba(${rgb},.5)`,a:.3*p}])}}});
PL[6]={n:'D1 P06 · La expedición',dur:10,musica:2,mudo:[2.4,5.6],son:[[1.2,'laser'],[1.9,'laser'],[2.6,'laser'],[3.6,'laser'],[4.6,'laser'],[5.6,'click'],[2.4,'fx_cristal_rompe',.9],[5.7,'fx_consola',.5]],ton:[[2.4,()=>{nota(2794,0,3,.07,'sawtooth');nota(2811,0,3,.05,'sawtooth');nota(1397,.1,2.8,.04,'square')}]],
pre(){const d=nec('bos2',()=>bosque(2));if(!d.diana){const c=d.tips.filter(p=>!p[3]&&p[2]>.5).sort((a,b)=>Math.abs(a[0]-330)-Math.abs(b[0]-330))[0]||[330,170];d.diana=[c[0],c[1]+34]}
nec('corb',()=>CINE.curte(raster(Math.ceil(64*2.4),Math.ceil(60*2.4),SCN(CORBETAVENN(0),2.4)),{tipo:'chapa',pw:15,ph:8.5,s:4}));const p=nec('puente',puente);nec('puenteA',()=>tinte(p.im,'#dfe8f0',.42));nec('puenteAfg',()=>tinte(p.fg,'#dfe8f0',.42));nec('venn',()=>[0,1].map(n=>figura(SOB(PER_VENN(n,'nada')),CW2,CH2,p.k,FIG2[2])))},
dib(t){if(t<5.6){const d=A.bos2,Cb=A.corb,[dx,dy]=d.diana,X=96+Math.sin(t*.5)*2,Y=14,nx=X+32*2.4,ny=Y+56*2.4,on=t>1.2,gr=t>2.4;f.drawImage(d.im,0,0);
suma(()=>{cono(nx,ny-20,Math.atan2(dy-ny,dx-nx),.5,460,'rgba(255,255,255,.1)');cono(nx,ny-20,Math.atan2(dy-ny,dx-nx),.24,460,'rgba(255,255,255,.12)')});
f.drawImage(Cb,sn(X),sn(Y));
if(on){suma(()=>{for(const[w,al]of[[5,.2],[2,.6],[.67,1]]){f.strokeStyle=`rgba(${w<1?'255,255,255':'255,90,80'},${al*(.7+.3*Math.sin(t*60))})`;f.lineWidth=w;f.beginPath();f.moveTo(nx,ny);f.lineTo(dx,dy);f.stroke()}halo(dx,dy,22+Math.sin(t*40)*5,'rgba(255,220,200,.9)')});
for(let i=0;i<14;i++){const e=((t*2.2+h2(i,1))%1),a=h2(i,2)*6.283;f.fillStyle=i%2?'#fff0d0':'#e8fbff';f.fillRect(sn(dx+Math.cos(a)*e*30),sn(dy+Math.sin(a)*e*22+e*e*16),1.34,1.34)}}
if(gr){sacudir(.09);suma(()=>{for(let i=0;i<4;i++){const e=((t-2.4)*.9+i/4)%1;for(const[w,al]of[[3,.2],[.67,.8]]){f.strokeStyle=`rgba(232,251,255,${al*(1-e)})`;f.lineWidth=w;f.beginPath();f.ellipse(dx,dy,10+e*230,(10+e*230)*.5,0,0,6.283);f.stroke()}}})}
luz(.06,[{x:320,y:140,r:460,f:.9}]);f.fillStyle='rgba(255,255,255,.07)';f.fillRect(0,0,FW,FH)}
else{
const d=A.puente,V=A.venn,u=t-5.6;ventanal(d,(x,y,w,h)=>{f.fillStyle='#b9cde0';f.fillRect(x,y,w,h);suma(()=>halo(x+w*.3,y+h*.6,90,'rgba(255,255,255,.6)'))});
f.drawImage(A.puenteA,0,0);pisa(f,V[0],d.cap[0]+34,d.cap[1],{so:.3});
const tx=d.cap[0]+54,ty=d.cap[1]-41;f.fillStyle='#0f0e16';f.fillRect(tx,ty,12,9);f.fillStyle='#dfe8f0';f.fillRect(tx+1.34,ty+1.33,9.34,6.34);f.fillStyle='#5a6470';for(let i=0;i<Math.min(3,1+(u*1.2|0));i++)f.fillRect(tx+2.67,ty+2.66+i*1.67,4+h2(i,3)*3,.67);
f.drawImage(A.puenteAfg,0,0);luz(.05,[{x:320,y:140,r:460,f:.9}])}}};
PL[7]={n:'D1 P07 · El puente',dur:8.2,musica:1,amb:'amb_puente',son:[[0,'fx_cruje',.8],[1.9,'fx_gema_apaga',.5]],voz:[['d1_cap',2.6,'cap',{d:5}]],ton:[[0,()=>{nota(2794,0,1.6,.05,'sawtooth');nota(1397,0,1.4,.03,'square')}]],
pre(){const d=nec('puente',puente);for(const n of['cap','triA','triB'])fg(n,d.k);medio()},
dib(t){const med=t>2.45,d=med?medio():A.puente,e=d.e,te=1-cl(t/1.6),gu=1-ease((t-1.8)/1),la=.5+.5*Math.sin(t*5),gx=d.cap[0]+24*e,gy=d.cap[1]+(-50+ease((t-1.8)/1)*16)*e;if(te>0)sacudir(.08*te);
ventanal(d,(x,y,w,h)=>{f.fillStyle='#8aa6c4';f.fillRect(x,y,w,h);for(let i=0;i<6;i++){const X=x+((h2(i,1)*w+t*6*e*(1+h2(i,2)))%w),hh=(30+h2(i,3)*60)*e;f.fillStyle=i%2?'#6a84b8':'#7a94c8';f.beginPath();f.moveTo(X-8*e,y+h);f.lineTo(X,y+h-hh);f.lineTo(X+8*e,y+h);f.fill()}suma(()=>halo(x+w*.5,y+h*.4,160*e,'rgba(232,244,255,.34)'))});
f.drawImage(d.im,0,0);dotacion(d,{sentado:te>.1?1.3:0});
if(gu>0){suma(()=>{halo(gx,gy,(26+la*6)*gu*e,`rgba(${AZU},${.7*gu})`)});f.save();f.globalAlpha=gu;gema(f,gx,gy,6*e,t*.6,{grietas:1,rojaOn:0,caras:CAR});f.restore()}
tinta('rgb(206,222,246)',.3);luz(.4,[{x:d.cap[0],y:d.cap[1]-102*e,r:340*e,f:.8},{x:gx,y:gy,r:110*gu*e,col:`rgba(${AZU},.5)`,a:.4*gu,f:0}])}};
PL[8]={n:'D1 P08 · Título',dur:8.4,musica:3,son:[[1.4,'fx_subida']],ton:[[.3,()=>{for(let i=0;i<14;i++)cri(PENTA[(i*3)%8],i*.5,.035,2)}],[3,()=>golpe(.3)]],
pre(){nec('bos1',()=>bosque(1));nave(64,'arr')},
dib(t){const d=A.bos1,nv=nave(64,'arr'),X=320,Y=214-t*5;f.drawImage(d.im,0,0);camino(d,26,t,X,Y+4);
tobArr(X,Y+nv.height-2,nv.width*.5,t,.9);f.drawImage(nv,sn(X-nv.width/2),sn(Y));motas(t,'232,244,255',60,.6);
luz(.2,[{x:320,y:150,r:420,f:.9}]);
letras('HEART OF THE VEIL',FW/2,112,40,t,1.6,'#eaf6ff',.07);const a=ease((t-3.7)/.8);f.globalAlpha=a;f.textAlign='center';f.fillStyle='#1c2c5a';f.fillRect(FW/2-110,122,220,.67);f.font='8px Silkscreen';f.fillStyle='#eaf6ff';f.fillText('SECTOR I · THE FOG BANKS',FW/2+.67,136.67);f.fillStyle='#16244a';f.fillText('SECTOR I · THE FOG BANKS',FW/2,136);f.globalAlpha=1}};
return PL}
function planosFinal(K,frio){const{f,A,nec,fg,luz,cono,suma,halo,estrellas,motas,paso,pasos,gema,motivo,golpe,nota,sacudir,cap,opc}=K,{nave,tobera,tinta,cielo}=comunes(K,'velo'),{cri,esq,arch,sil,panel,piezas}=comunesD(K),PL=[];
const bg=()=>{CINE.cieloLugar('velo')},o=opc||{},frL=(typeof LEG!=='undefined'&&LEG.fragmentos)||[],nF=[o.eco??frL.includes('eco'),o.zumbido??frL.includes('zumbido')].filter(Boolean).length,
vis=o.vis??(((typeof LEG!=='undefined'&&LEG.arcos||{})[cap]||{}).vis||0),dec=(v='ancha')=>nec('archivo'+(frio?1:0)+v,()=>archivo(frio,VIS[v])),ROT=frio?[0,1]:[],G0=[1,.6,.3][nF],G1=[.6,.3,0][nF],CAR0={...CAR,4:'a'};

let E=1;
const mundo=(v,fn)=>{const[ox,oy,e]=VIS[v];f.drawImage(dec(v).im,0,0);E=e;f.save();f.scale(e,e);f.translate(-ox,-oy);try{fn(dec())}finally{f.restore();E=1}};
const luzV=(v,amb,lamps)=>{const[ox,oy,e]=VIS[v];luz(amb,lamps.map(l=>({...l,x:(l.x-ox)*e,y:(l.y-oy)*e,r:l.r*e})))};
const pz=(F2,x,y,o={})=>{if(E===1)return pisa(f,F2,x,y,o);f.save();f.scale(1/E,1/E);pisa(f,F2,x*E,y*E,{...o,dy:(o.dy||0)*E,rec:o.rec!=null?o.rec*E:o.rec});f.restore()};
const kC=1.5,capF=()=>fg('cap',kC*E),silE=q2=>sil(q2,2*E),pre2=(...vs)=>{for(const v of vs)dec(v);fg('cap',kC*2);sil('v',4);sil('p',4)};
const cascada=(d,k,fu=1)=>{if(k>0)suma(()=>{for(const c of d.cols){if(frio&&c.alto)continue;const h=d.ySuelo*k;f.fillStyle=`rgba(${AZU},${.15*fu})`;f.fillRect(c.x-22,d.ySuelo-h,44,h);f.fillStyle=`rgba(210,228,255,${.5*fu*(1-k)})`;f.fillRect(c.x-22,d.ySuelo-h,44,1.34)}})};
const restos=t=>{for(let i=0;i<34;i++){const x=40+h2(i,1)*560+Math.sin(t*.3+i)*6,y=24+h2(i,2)*190+Math.cos(t*.26+i*2)*5;esq(x,y,t*(.3+h2(i,3)*.5)+i,.5+h2(i,4)*.8,'b',.8)}};
PL[0]=frio?{n:'D3 P01 · El Archivo roto',dur:9.2,musica:0,mudo:[0,10],voz:[['d3_arc1',1.8,'arch',{d:6}]],ton:[[.3,()=>{for(let i=0;i<16;i++)cri(1568+h2(i,1)*1800,i*.55+h2(i,2)*.3,.025,.5)}]],
pre(){dec();capF();pre2('arc','capI')},
dib(t){const v=t<1.8?'ancha':t<6?'arc':'capI',nu=.34+.3*Math.max(0,Math.sin(t*7))*(Math.sin(t*2.3)>0?1:.2);
mundo(v,d=>{const[cx,cy]=d.c;arch(cx,cy,2.3,t,{rotos:ROT,nuc:nu});restos(t);pz(capF()[0],cx-96,d.suelo,{so:.5});tinta('rgb(190,170,230)',.3)});
luzV(v,.5,[{x:320,y:108,r:230,col:`rgba(${VIO},.4)`,a:.24*nu,f:.8},{x:224,y:222,r:90,f:.5}])}}
:{n:'D2 P01 · Los anillos se paran',dur:8.4,musica:0,son:[[.6,'fx_anillos_paran',.9]],voz:[['d2_arc1',2.2,'arch',{d:5.6}]],ton:[[.2,()=>{for(let i=0;i<8;i++)cri(PENTA[(i*3)%8]/2,i*.3*(1+i*.12),.04,1.2)}],[3,()=>{cri(523,0,.06,3);cri(784,.1,.05,3)}]],
pre(){dec();capF();pre2('arc','cap')},
dib(t){const v=t<1.6?'ancha':t<5.4?'arc':'cap',al=ease((t-.6)/2.4);
mundo(v,d=>{const[cx,cy]=d.c;arch(cx,cy,2.3,t+2,{alin:al,nuc:.6+.4*al});pz(capF()[0],cx,d.suelo,{so:.5});motas(t,'190,210,255',50,.5)});
luzV(v,.4,[{x:320,y:108,r:260+al*60,col:`rgba(${CIA},.4)`,a:.3,f:.9},{x:320,y:222,r:90,f:.6}])}};
PL[1]=frio?{n:'D3 P02 · La llave',dur:10,musica:0,mudo:[0,11],son:[[7.4,'fx_gema_apaga',.6]],voz:[['d_arc2',.8,'arch',{d:8.6}]],ton:[[1.5,()=>{for(let i=0;i<5;i++)cri(PENTA[i]/2,i*.9,.03,.7)}]],
pre(){dec();capF();pre2('arc')},
dib(t){const v=t<4?'ancha':'arc',a=ease((t-1.5)/1)*(1-ease((t-7.4)/1.5)),R=lerp(84,44,ease((t-4)/3));
mundo(v,d=>{const[cx,cy]=d.c;arch(cx,cy,2.3,t,{rotos:ROT,nuc:.3+.2*Math.sin(t*9),al:.6});restos(t);pz(capF()[0],cx-96,d.suelo,{so:.5});
cascada(d,cl((t-1)/3)*.4,.5*a);piezas(cx,cy,t,R,a,1);suma(()=>halo(cx,cy,30,`rgba(${AZU},${.4*a})`));f.save();f.globalAlpha=.5+.5*a;gema(f,cx,cy,12,t*.4,{grietas:G0,rojaOn:0,caras:CAR0});f.restore();
tinta('rgb(190,170,230)',.3)});
luzV(v,.52,[{x:320,y:108,r:200,f:.8},{x:224,y:222,r:90,f:.5}])}}
:{n:'D2 P02 · La llave',dur:14,musica:1,son:[[8.5,'fx_llave'],[9.3,'fx_luz_blanca',.6],[11,'fx_cristal_rompe']],voz:[['d_arc2',1.6,'arch',{d:9.4}]],ton:[[2,()=>{for(let i=0;i<12;i++)cri(PENTA[i%8]/2,i*.2,.03,1.2)}],[4.4,()=>{nota(98,0,3,.07,'sawtooth');cri(1568,1.2,.05,2);nota(98,2.4,3,.08,'sine')}],[8.8,()=>motivo(.1)],[11,()=>golpe(.3)]],
pre(){dec();capF();pre2('arc','cap')},
dib(t){const v=t<2.6?'cap':t<8.4?'ancha':t<11?'arc':'ancha',sube=ease((t-.4)/2.2),a=ease((t-4.2)/1),jn=ease((t-7)/1.8),ll=ease((t-8.6)/.5)*(1-cl((t-11)/.15)),pu=ease((t-9.3)/.5)*(1-ease((t-10.5)/.5)),e=t-11;
mundo(v,d=>{const[cx,cy]=d.c,gx=cx+lerp(10,0,sube),gy=lerp(d.suelo-34,cy,sube);
arch(cx,cy,2.3,t*.3,{alin:1,nuc:.5,al:.55});cascada(d,ease((t-2)/2.6));pz(capF()[0],cx,d.suelo,{so:.5});
if(pu>0)suma(()=>{for(const[w,al]of[[8,.12],[3,.3],[1,.9]]){f.strokeStyle=`rgba(255,255,255,${al*pu})`;f.lineWidth=w;f.strokeRect(cx-34,12,68,216)}f.fillStyle=`rgba(255,255,255,${.1*pu})`;f.fillRect(cx-34,12,68,216)});
if(e<0)piezas(cx,cy,t,lerp(84,0,jn),a,0);
else for(let i=0;i<3;i++){const an=-2.2+i*1.7,x=cx+Math.cos(an)*e*300,y=cy+Math.sin(an)*e*190;suma(()=>{f.strokeStyle=`rgba(${[AZU,'125,255,154',CIA][i]},${.7*(1-cl(e/1.2))})`;f.lineWidth=1.34;f.beginPath();f.moveTo(cx,cy);f.lineTo(x,y);f.stroke()});esq(x,y,e*9,1.7,'bvf'[i])}
if(ll>0)suma(()=>{halo(cx,cy+10,90,`rgba(255,226,150,${.5*ll})`);f.fillStyle=`rgba(255,240,190,${.9*ll})`;f.fillRect(cx-2.67,cy+12,5.34,66);f.fillRect(cx+2.67,cy+56,12,5.34);f.fillRect(cx+2.67,cy+68,8,5.34);f.strokeStyle=`rgba(255,240,190,${.9*ll})`;f.lineWidth=4;f.beginPath();f.arc(cx,cy,17,0,6.283);f.stroke()});
suma(()=>halo(gx,gy,30+a*20,`rgba(${AZU},.5)`));gema(f,gx,gy,lerp(6,12,sube),t*.5,{grietas:ll>0?0:G0,rojaOn:0,caras:ll>.5?{0:'o',1:'o',2:'o',3:'o',4:'o',5:'o',6:'o'}:CAR0});
const fl=e>0?1-ease(e/.8):0;if(fl>0){f.fillStyle=`rgba(235,244,255,${fl*.8})`;f.fillRect(0,0,FW,FH)}
motas(t,'190,210,255',50,.5)});
luzV(v,.46,[{x:320,y:108,r:250,col:`rgba(${AZU},.4)`,a:.3,f:.9},{x:320,y:222,r:90,f:.6}])}};

const camina=(x,y,w,h,t)=>{const S=silE('v'),yb=y+h-10,x0=x+26,x1=x+w-34;
suma(()=>{f.fillStyle='rgba(255,255,255,.5)';f.fillRect(x+w-22,yb-58,13,58);halo(x+w-16,yb-30,36,'rgba(255,255,255,.5)')});
if(t<5)pz(S[paso(t,5)],lerp(x0,x1,cl((t-1)/4)),yb,{so:0});
else if(t<6.5)pz(S[0],x1,yb,{so:0,dy:ease((t-5)/1.2)*24,rec:yb+1});
else if(t<10){const u=t-6.5,va=u<1.5,k=va?cl(u/1.5):cl((u-1.5)/2),X=va?x1:x0;
pz(S[0],X,yb,{so:0,dy:va?24:0,rec:yb+1,al:va?1-k:k});
suma(()=>{for(let i=0;i<46;i++){const px=va?x1+(h2(i,1)-.5)*20*(1+k*2):lerp(x1+(h2(i,1)-.5)*60,x0+(h2(i,3)-.5)*14,k),py=va?yb-30-h2(i,2)*30-k*40*h2(i,4):lerp(yb-70-h2(i,2)*60,yb-h2(i,5)*66,k);f.fillStyle=`rgba(200,225,255,${va?k:1-k*.8})`;f.fillRect(sn(px),sn(py),1,1)}})}
else pz(S[0],x0,yb,{so:0,fl:Math.floor((t-10)/.9)%2});
gemita(lerp(x0,x1,t<5?cl((t-1)/4):t<10?1:0)+8,yb-34,t<6.5||t>=9.6)};
const gemita=(x,y,on)=>{if(on)suma(()=>halo(x,y,8,`rgba(${AZU},.8)`))};
const quieta=(P,quien,t,o={})=>{const[x,y,w,h]=P,S=silE(quien),yb=y+h-10;pz(S[0],x+w/2,yb+Math.sin(t*1.6)*.5,{so:0,fl:o.fl});gemita(x+w/2+(o.fl?-8:8),yb-34,1)};
PL[2]=frio?{n:'D3 P03 · Dos siluetas',dur:8.2,musica:0,mudo:[0,9],son:[[.6,'fx_holo_on',.6],[5.8,'fx_holo_off',.6]],voz:[['d3_narr1',1,'voz',{d:5.4}]],ton:[[.6,()=>cri(880,0,.04,2)],[5.8,()=>cri(440,0,.04,2)]],
pre(){dec();capF();sil('v',2);sil('p',2)},
dib(t){const d=dec(),a=ease((t-.6)/1)*(1-ease((t-5.8)/1))*(.4+.2*(h2((t*9)|0,1)>.3?1:0));f.drawImage(d.im,0,0);restos(t);
panel(PAN_I,a,()=>{f.globalAlpha=cl(a*2.4);quieta(PAN_I,'v',0)},VIO);panel(PAN_D,a,()=>{f.globalAlpha=cl(a*2.4);quieta(PAN_D,'p',0,{fl:1})},VIO);
pisa(f,capF()[0],320,d.suelo,{so:.5});tinta('rgb(190,170,230)',.3);luz(.5,[{x:320,y:140,r:300,f:.8}])}}
:{n:'D2 P03 · Los que la llevaron',dur:14.2,musica:1,son:[[.4,'fx_holo_on',.6]],voz:[['d2_arc3',1.4,'arch',{d:11}]],ton:[[.6,()=>cri(880,0,.04,2)],[5,()=>nota(110,0,1.6,.08,'sine')],[6.5,()=>{for(let i=0;i<12;i++)cri(2093-i*110,i*.1,.02,.5)}],[8.2,()=>{for(let i=0;i<12;i++)cri(880+i*110,i*.14,.02,.5)}]],
pre(){dec();capF();sil('v',2);sil('p',2);pre2('panI','panD')},
dib(t){const v=t<1.8?'ancha':t<10?'panI':'panD',a=ease((t-.4)/1);
mundo(v,d=>{panel(PAN_I,a,(x,y,w,h)=>camina(x,y,w,h,t));panel(PAN_D,a,()=>quieta(PAN_D,'p',t,{fl:1}));pz(capF()[0],320,d.suelo,{so:.5});motas(t,'190,210,255',40,.5)});
luzV(v,.44,[{x:142,y:144,r:150,f:.9},{x:498,y:144,r:150,f:.9},{x:320,y:222,r:100,f:.6}])}};
if(frio){
PL[3]={n:'D3 P04 · El fragmento',dur:9.2,musica:0,mudo:[0,10],voz:[['d3_narr2',4.6,'voz',{d:6.6}]],son:[[1.75,'golpeMetal'],[1.75,'fx_cristal',.6],[4.6,'fx_fragmento',.7]],ton:[[5,()=>{for(const[n,a]of[[659,0],[784,.3],[988,.6]])cri(n,a,.06,1.6)}]],
pre(){dec();capF();pre2('suelo')},
dib(t){const v=t<2.2?'ancha':'suelo',cx=320,cy=108,su=242,ab=ease((t-.3)/.8),ca=cl((t-1.1)/.65),ex=cx+18,yS=su-3,ey=lerp(cy+34,yS,ca*ca),X=t<2.2?cx-96:lerp(cx-96,ex-12,ease((t-2.2)/1.4)),ag=ease((t-3.6)/.5)*(1-ease((t-4.3)/.5)),cog=t>4.2,fu=ease((t-4.6)/.4),gx=X+10,gy=su-34;
mundo(v,d=>{const C=capF();arch(cx,cy,2.3,t,{rotos:ROT,nuc:.3*(1-ease((t-2)/3)),abre:ab});restos(t);
if(!cog){suma(()=>halo(ex,ey,14,`rgba(${AZU},.7)`));esq(ex,ey,ca<1?t*8:.9,1.5,'b');if(t>1.75&&t<2.2)for(let i=0;i<8;i++){const e=(t-1.75)/.45;f.fillStyle='#e8fbff';f.fillRect(sn(ex+Math.cos(i*.8)*e*18),sn(yS-Math.abs(Math.sin(i*.8))*e*12+e*e*8),1,1)}}
pz(C[t>2.2&&t<3.6?paso(t,6):0],X,su,{so:.5,dy:ag*10});
if(cog){suma(()=>halo(gx,gy,18+fu*16,`rgba(${AZU},${.6+.3*fu})`));gema(f,gx,gy,6,t*.5,{grietas:lerp(G0,G1,fu),rojaOn:0,caras:fu>.5?CAR:CAR0})}
tinta('rgb(190,170,230)',.3)});
luzV(v,.52,[{x:cx,y:cy,r:200,f:.7*(1-ease((t-2)/3))},{x:X,y:su-24,r:100+fu*40,f:.7,col:`rgba(${AZU},.4)`,a:cog?.3:0}])}};
PL[4]={n:'D3 P05 · Las luces se apagan',dur:12.4,musica:0,mudo:[0,13],son:[[4.6,'fx_gema_apaga',.8]],
pre(){dec();capF();nec('bos3',()=>bosque(3,1));nave(50)},
dib(t){if(t<7.4){const d=dec(),[cx,cy]=d.c,X=lerp(cx-70,FW+30,ease(t/6.6)),nu=.3*(1-ease((t-4.6)/1.6));f.drawImage(d.im,0,0);arch(cx,cy,2.3,t,{rotos:ROT,nuc:nu,abre:1});restos(t);
pisa(f,capF()[paso(t,5)],X,d.suelo,{so:.5});pasos(t,.42,.5);
const g=f.createLinearGradient(X-200,0,X-40,0);g.addColorStop(0,'rgba(2,2,8,.94)');g.addColorStop(1,'rgba(2,2,8,0)');f.fillStyle='rgba(2,2,8,.94)';f.fillRect(0,0,Math.max(0,X-200),FH);f.fillStyle=g;f.fillRect(X-200,0,160,FH);
if(nu>0&&X>cx+140)suma(()=>halo(cx,cy,40,`rgba(${CIA},${nu})`));
luz(.5,[{x:X,y:d.suelo-30,r:150,f:.8}]);const ng=ease((t-6.6)/.7);if(ng>0){f.fillStyle=`rgba(0,0,0,${ng})`;f.fillRect(0,0,FW,FH)}}
else{const d=A.bos3,nv=nave(50),u=t-7.4,X=150+u*30,Y=140+Math.sin(u)*2;f.drawImage(d.im,0,0);
tobera(X+1,Y+nv.height/2,nv.height*.5,t,.6);f.drawImage(nv,sn(X),sn(Y));
for(let i=0;i<16;i++){const bx=X-20-i*26-h2(i,1)*14+Math.sin(u+i)*3,by=Y+nv.height/2+(h2(i,2)-.5)*70,r=30+h2(i,3)*36,g2=f.createRadialGradient(bx,by,0,bx,by,r),al=cl(u/1.4+i*.06-.1)*.9;g2.addColorStop(0,`rgba(78,88,128,${al})`);g2.addColorStop(1,'rgba(78,88,128,0)');f.fillStyle=g2;f.fillRect(bx-r,by-r,r*2,r*2)}
luz(.4,[{x:X+40,y:Y+10,r:170,f:.8}]);const en=1-ease(u/.6),ng=ease((u-3.9)/1);for(const a of[en,ng])if(a>0){f.fillStyle=`rgba(0,0,0,${a})`;f.fillRect(0,0,FW,FH)}}}};
return PL}
if(cap==='varo')PL[3]={n:'D2 P04 · El primero (Varo)',dur:vis>=3?16.4:13.6,musica:0,mudo:[0,20],voz:[['d2_narrV',.8,'voz',{d:4.8}],['d2_varo1',6.4,'cap',{d:4}],...(vis>=3?[['d2_varo2',11.4,'cap',{d:4.4}]]:[])],son:[[1.6,'fx_holo_on',.5],[5.4,'fx_latido',.6]],ton:[[5.6,()=>cri(1319,0,.05,3)]],
pre(){dec();nec('capG',()=>fg('cap',5));nec('capR',()=>figTinte(fg('cap',5)[0],'#9fc4ff',.34))},
dib(t){const d=dec(),C=A.capG[0],ac=ease((t-5)/2.4),gi=ease((t-1.6)/1.2);f.fillStyle='#04050c';f.fillRect(0,0,FW,FH);f.save();f.globalAlpha=.4;f.drawImage(d.im,0,0);f.restore();
const cic=(x0,s2,col)=>{f.strokeStyle='#0f0e16';f.lineWidth=2.67;f.beginPath();f.moveTo(x0+s2*84,196);f.lineTo(x0+s2*90,211);f.stroke();f.strokeStyle=col;f.lineWidth=1.34;f.beginPath();f.moveTo(x0+s2*84,196);f.lineTo(x0+s2*90,211);f.stroke()};
panel([372,10,230,268],.5+.5*gi,()=>{f.globalAlpha=.3+.6*gi;pisa(f,A.capR,470-ac*8,330,{so:0,fl:1});cic(470-ac*8+C.ax,-1,'#ffd0d8')});
pisa(f,C,196+ac*8,330,{so:0});cic(196+ac*8-C.ax,1,'#e88a8a');
if(ac>0)suma(()=>halo(366,184,20+ac*20,`rgba(${AZU},${.7*ac})`));
luz(.4,[{x:487,y:130,r:230,f:.9,col:`rgba(${AZU},.4)`,a:.26},{x:210,y:150,r:190,f:.8}])}};
else if(cap==='zhe')PL[3]={n:'D2 P04 · El primero (Zhe)',dur:vis>=3?16.6:13.8,musica:0,mudo:[0,20],voz:[['d2_narrZ',.8,'voz',{d:4.8}],['d2_zhe1',8.6,'cap',{d:4}],...(vis>=3?[['d2_zhe2',13,'cap',{d:3.2}]]:[])],son:[[6.6,'fx_fragmento',.5],[7.9,'golpeMetal']],ton:[[.4,()=>{for(let i=0;i<10;i++)nota(440+i*22,i*.6,.9,.02+i*.004,'sine')}],[6.6,()=>cri(880,0,.06,2.4)]],
pre(){dec();fg('cap',2.2);nec('capG',()=>fg('cap',5))},
dib(t){const d=dec(),Z=[430,d.suelo],gar=[Z[0]+2,Z[1]-52],cerca=t>8.2,u=ease(t/5),N=60;
if(!cerca){f.drawImage(d.im,0,0);arch(320,d.c[1],2.3,t*.3,{alin:1,nuc:.8,al:.7});pisa(f,fg('cap',2.2)[0],Z[0],Z[1],{so:.5,fl:1});
const pt=k=>{if(k<.7){const v=k/.7;return[lerp(-10,Z[0]-40,v),lerp(40,gar[1]-10,v)+Math.sin(v*14)*24*(1-v*.5)]}const v=(k-.7)/.3,an=3.4+v*6.283;return[Z[0]+Math.cos(an)*lerp(40,3,v),gar[1]-10*(1-v)+Math.sin(an)*lerp(16,2,v)]},k1=cl(t/6.6),k0=Math.max(0,k1-.5-ease((t-6.6)/.8)*.5);
suma(()=>{for(const[w,al]of[[4,.14],[1.6,.4],[.67,.95]]){f.strokeStyle=`rgba(${w<1?'225,236,255':AZU},${al})`;f.lineWidth=w;f.beginPath();for(let i=0;i<=N;i++){const[x,y]=pt(lerp(k0,k1,i/N));i?f.lineTo(x,y):f.moveTo(x,y)}f.stroke()}const[hx,hy]=pt(k1);if(t<7.4)halo(hx,hy,12,`rgba(${AZU},.9)`);
const en=ease((t-6.6)/.6)*(1-ease((t-7.4)/.8));if(en>0)halo(gar[0],gar[1],30*en,`rgba(${AZU},.9)`)});
const ca=cl((t-7.4)/.5),py=lerp(Z[1]-36,Z[1]-3,ca*ca);if(ca<1){f.fillStyle='#0f0e16';f.fillRect(sn(Z[0]-9),sn(py-1),14,10);f.fillStyle='#3a4048';f.fillRect(sn(Z[0]-8),sn(py),12,8);f.fillStyle='#dfe4f3';f.fillRect(sn(Z[0]-6),sn(py+2),6,.67);f.fillRect(sn(Z[0]-6),sn(py+4),4,.67)}
else for(const[dx,w]of[[-14,6],[-5,5],[3,7]]){f.fillStyle='#0f0e16';f.fillRect(Z[0]+dx-.67,Z[1]-4.67,w+1.34,4.67);f.fillStyle='#3a4048';f.fillRect(Z[0]+dx,Z[1]-4,w,3.34)}
motas(t,'190,210,255',40,.5);luz(.44,[{x:Z[0],y:Z[1]-40,r:150,f:.8},{x:320,y:d.c[1],r:200,f:.8}])}
else{
f.fillStyle='#04050c';f.fillRect(0,0,FW,FH);f.save();f.globalAlpha=.4;f.drawImage(d.im,0,0);f.restore();pisa(f,A.capG[0],320,340,{so:0});
const p=.5+.5*Math.sin(t*6);suma(()=>halo(322,228,26+p*10,`rgba(${AZU},${.5+.3*p})`));luz(.4,[{x:320,y:150,r:230,f:.85,col:`rgba(${AZU},.4)`,a:.2}])}}};
else PL[3]={n:'D2 P04 · El primero',dur:5.2,musica:0,son:[[.6,'fx_holo_off',.5]],ton:[[.6,()=>cri(440,0,.04,3)]],
pre(){dec();capF();sil('v',2);sil('p',2)},
dib(t){const d=dec(),a=1-ease((t-.6)/2.4)*.8;f.drawImage(d.im,0,0);panel(PAN_I,a,()=>quieta(PAN_I,'v',t));panel(PAN_D,a,()=>quieta(PAN_D,'p',t,{fl:1}));
pisa(f,capF()[0],320,d.suelo,{so:.5,fl:Math.floor(t/1.7)%2});luz(.44+.1*(1-a),[{x:142,y:144,r:150,f:.9*a},{x:498,y:144,r:150,f:.9*a},{x:320,y:d.suelo-20,r:100,f:.6}])}};
PL[4]={n:'D2 P05 · El fragmento del Reflejo',dur:10,musica:2,son:[[4.4,'fx_fragmento',.9],[4.4,'fx_luz_blanca',.5]],voz:[['d2_narr1',5,'voz',{d:3.6}]],ton:[[.3,()=>cri(1047,0,.05,2.6)],[4.4,()=>{for(const[n,a]of[[659,0],[784,.3],[988,.6],[1319,.9]])cri(n,a,.06,2)}]],
pre(){dec()},
dib(t){const d=dec(),cx=350,cy=140,k=ease((t-.6)/3.8),hecho=t>4.4,fl=ease((t-4.4)/.25)*(1-ease((t-4.7)/1.8)),ex=cx+Math.sin(t*1.6)*10*(1-k),ey=lerp(-6,cy-58,k),la=.5+.5*Math.sin(t*(hecho?2:5)),bar=cl((t-4.4)/1.6);
f.fillStyle='#04050c';f.fillRect(0,0,FW,FH);f.save();f.globalAlpha=.34;f.drawImage(d.im,0,0);f.restore();arch(cx,-10,1.8,t*.3,{alin:1,nuc:.7,abre:ease(t/1),al:.8});
if(hecho&&bar<1)suma(()=>{for(const c of d.cols){const dd=Math.abs(c.x-cx)/320,a=cl(1-Math.abs(bar-dd)*4);if(a>0){f.fillStyle=`rgba(${AZU},${.4*a})`;f.fillRect(c.x-22,0,44,d.ySuelo)}}});
suma(()=>halo(cx,cy,130+la*16,`rgba(${AZU},${hecho?.42:.14+.1*k})`));
gema(f,cx,cy,50,-1.4+t*.02,{grietas:hecho?lerp(G0,G1,ease((t-4.4)/1.6)):G0,rojaOn:0,caras:hecho?CAR:CAR0});
if(!hecho){suma(()=>halo(ex,ey,28,`rgba(170,200,255,.8)`));esq(ex,ey,Math.sin(t*1.2)*.5,2.4,'b')}
if(fl>0){f.fillStyle=`rgba(220,232,255,${fl*.92})`;f.fillRect(0,0,FW,FH)}
luz(.5,[{x:cx,y:cy,r:220+la*20+(hecho?90:0),col:`rgba(${AZU},.5)`,a:.4},{x:ex,y:ey,r:hecho?0:80,f:.8}])}};
PL[5]={n:'D2 P06 · Alguien más lo sabe',dur:9.2,musica:0,mudo:[0,10],son:[[5.6,'fx_latido',.7]],voz:[['d2_narr2',2.2,'voz',{d:4.6}]],ton:[[5.6,()=>cri(1568,0,.07,3.4)]],
pre(){dec();capF();sil('p',2)},
dib(t){const d=dec(),cam=ease(t/5)*70,X=lerp(300,-40,ease(t/4.6))-cam,gira=t>5.6&&t<7.6,a=1-ease((t-7.4)/1),PN=[PAN_D[0]-cam,PAN_D[1],PAN_D[2],PAN_D[3]];f.drawImage(d.im,sn(-cam),0);f.drawImage(d.im,sn(FW-cam),0);
panel(PN,a,()=>{f.globalAlpha=cl(a*2);quieta(PN,'p',t,{fl:!gira})});
pisa(f,capF()[paso(t,5)],X,d.suelo,{so:.5,fl:1});if(t<4.4)pasos(t,.42,.4);
luz(.5+.14*(1-a),[{x:PN[0]+80,y:144,r:160,f:.9*a},{x:X,y:d.suelo-24,r:90,f:.6}])}};
PL[6]={n:'D2 P07 · La niebla se abre',dur:10,musica:3,amb:'amb_velo',son:[[3.4,'fx_subida',.6]],ton:[[.4,()=>{for(let i=0;i<16;i++)cri(PENTA[(i*3)%8],i*.5,.04,2.2)}],[5,()=>{for(const n of[523,659,784,1047])cri(n,0,.05,4)}]],
pre(){nec('bos1',()=>bosque(1));bg();nave(56)},
dib(t){const d=A.bos1,nv=nave(56),X=40+ease(t/9.4)*440,Y=140+Math.sin(t)*2,cyN=Y+nv.height/2,k=ease(t/5),ng=ease((t-9)/.9);cielo(80+t*5,30);estrellas(t,1);
const NB=18,bor=(i,s2)=>{const u=i/NB,x=lerp(X-30,FW+4,u);return[x,cyN+s2*(u*(20+110*k)+Math.sin(u*9+t*.5+s2)*7*u+Math.sin(u*23+s2*2)*4*u)]};
f.save();f.beginPath();f.rect(0,0,FW,FH);f.moveTo(X-30,cyN);for(let i=1;i<=NB;i++)f.lineTo(...bor(i,-1));for(let i=NB;i>=1;i--)f.lineTo(...bor(i,1));f.closePath();f.clip('evenodd');f.drawImage(d.im,0,0);f.restore();
for(const s2 of[-1,1])for(let i=1;i<=NB;i++){const[bx,by]=bor(i,s2),r=14+h2(i,s2+3)*18,g2=f.createRadialGradient(bx,by,0,bx,by,r);g2.addColorStop(0,'rgba(176,200,228,.55)');g2.addColorStop(1,'rgba(176,200,228,0)');f.fillStyle=g2;f.fillRect(bx-r,by-r,r*2,r*2)}
suma(()=>{for(const[x,y,dd]of d.tips){if(x>X+90)continue;const b=cl((X+90-x)/60)*(.6+.4*Math.sin(t*2.4+x));halo(x,y,12+dd*16,`rgba(${AZU},${.8*b})`);f.fillStyle='#e8f0ff';f.fillRect(sn(x-.67),sn(y-.67),1.34,1.34)}});
tobera(X+2,cyN,nv.height*.5,t,1.1);f.drawImage(nv,sn(X),sn(Y));motas(t,'232,244,255',50,.5);
luz(.14,[{x:320,y:140,r:460,f:.9}]);if(ng>0){f.fillStyle=`rgba(0,0,0,${ng})`;f.fillRect(0,0,FW,FH)}}};
return PL}
const TEX=()=>({d1_narr1:'When you crossed the Frontier, one of the chart’s lights turned into a reflection.',d1_narr2:'It points to the heart of the Veil, where the crystals speak.',
d1_cri1:'The broken key arrives. We know it. We have seen it before, in other hands.',d1_cri_eco:'It brings the Echo of the leviathans. One more light. Heavy, isn’t it?',d1_cri_zumbido:'It brings the Hum of the Swarm. One more light. Heavy, isn’t it?',
d1_cap:'Then let them test us. And quickly: the Armada has seen the light too.',
d2_arc1:'You have listened, you have remembered and you have told the truth. We will tell you what we keep.',
d_arc2:'That chart is not a map. It is a piece of a key: the key to the Ark. It was made by those who came before everyone, and they broke it so that nobody would open the door alone.',
d2_arc3:'You are not the first to carry it. One reached the door and failed, and started over remembering nothing. Another carried it afterwards, still lives, and is still looking for it.',
d2_narrV:'The crystal shows the first one. He has Varo’s face, and his scar.',d2_varo1:'…So the beacon was telling the truth. Not again.',d2_varo2:'The mark on the chart and the one on my hand. They were always the same.',
d2_narrZ:'From the depths of the Archive comes a woman’s voice, and it returns to its owner.',d2_zhe1:'…Can you hear me? It’s my voice. They’ve given it back.',d2_zhe2:'It used to speak without me. Now it speaks with me.',
d2_narr1:'The fragment of the Reflection melts into the chart.',d2_narr2:'Now you know what you carry. And that someone else knows too.',
d3_arc1:'You have broken what we kept. Even so, we will tell you what is yours.',d3_narr1:'The Archive shows two silhouettes who carried the chart before you. It doesn’t say who they were.',
d3_narr2:'The fragment of the Reflection melts into the chart. Now you know what you carry. And that someone else knows too.'});
const QU={cri:['The crystals of the Veil','#7ddcf7'],arch:['The Archivist','#b8a8e8']};
if(typeof CAMP_DATOS!=='undefined'&&CAMP_DATOS.velo){CAMP_DATOS.velo.cineInicio='d1';Object.defineProperty(CAMP_DATOS.velo,'cineFinal',{enumerable:true,configurable:true,get:()=>typeof P!=='undefined'&&P&&P.finalVelo==='calido'?'d2':'d3'})}
Object.assign(CINE.PELIS,{d1:K=>({planos:planosD1(K),textos:TEX(),quien:QU,amb:null,ambC:'amb_velo'}),d2:K=>({planos:planosFinal(K,0),textos:TEX(),quien:QU,amb:null,ambC:'amb_archivo'}),d3:K=>({planos:planosFinal(K,1),textos:TEX(),quien:QU,amb:null,ambC:'amb_archivo'})});
})();
;
(()=>{
const{FW,FH,cl,lerp,ease,azar,h2,ruido,fbm,rampa,q,Lam,chapa,rejilla,piedra,figura,tinte,figTinte,sn,pisa}=CINE,{puente,comunes}=CINE.X;
const ORO='255,216,106',VER='125,255,154',AZU='110,160,255',CIA='125,220,247',TRES=[VER,AZU,CIA];
const CAR3={2:'v',4:'b',5:'f',1:'n',6:'n'},CARO={0:'o',1:'n',2:'o',3:'o',4:'o',5:'o',6:'n'},CARG={0:'a',1:'n',2:'a',3:'a',4:'a',5:'a',6:'n'};
const PU=[250,22,140,212];

const arcaDec=()=>{const cx=412,cy=139,Rr=98,N=10,L=new Lam(FW,FH),V=new Lam(FW,FH),rp=rampa('#24212c'),ro=rampa('#e0b84a'),PN=3.1416/N,Lz=[-.62,-.5,.6];
const geo=(X,Y)=>{const dx=X-cx,dy=Y-cy,a=Math.atan2(dy,dx)+3.1416+.31,m=a%(2*PN),e=Math.hypot(dx,dy)/(Rr*Math.cos(PN)/Math.cos(m-PN));if(e>1)return null;
const b=e<.34?0:e<.7?1:2,nf=b===2?2*N:N,af=b?(Math.floor(a/(6.2832/nf))+.5)*6.2832/nf-3.1416-.31:0,fr=b?(a%(6.2832/nf))/(6.2832/nf):.5;return{e,b,af,fr,k:Math.floor(a/(6.2832/nf))}};
const oro=(g,X,Y)=>Math.abs(g.e-.34)<.011||Math.abs(g.e-.7)<.009||(g.b===1&&(g.fr<.03||g.fr>.97)&&g.k%2===0)||(Math.abs(X-cx)<.7&&g.e<.3)||(Math.abs(Y-cy)<.7&&g.e<.14)||(g.b===2&&Math.abs(fbm(X*.05+9,Y*.05+2)-.5)<.0045);
L.rect(cx-Rr-6,cy-Rr-6,Rr*2+12,Rr*2+12,(X,Y,i,j)=>{const g=geo(X,Y);if(!g)return null;if(oro(g,X,Y))return q(ro,.1,i,j);
const T=[.12,.62,1.12][g.b],n=[Math.cos(g.af)*Math.sin(T),Math.sin(g.af)*Math.sin(T),Math.cos(T)];let t=.1+.82*Math.max(0,n[0]*Lz[0]+n[1]*Lz[1]+n[2]*Lz[2])+(h2(g.k,g.b)-.5)*.1+(fbm(X*.07,Y*.07)-.5)*.08;
if(g.b&&(g.fr<.025||g.fr>.975))t-=.14;else if(g.b&&g.fr<.06)t+=.1;if(g.e>.975)t-=.12;return q(rp,t,i,j)});
V.rect(cx-Rr-6,cy-Rr-6,Rr*2+12,Rr*2+12,(X,Y,i,j)=>{const g=geo(X,Y);return g&&oro(g,X,Y)?q(ro,.56+h2(i>>2,j>>2)*.3,i,j):null});
return{im:L.fin(),oro:V.fin(),c:[cx,cy],R:Rr}};

const salaDec=()=>{const L=new Lam(FW,FH),yS=234,mP=piedra('#1e1c26',{e:1.4,s:5}),rO=rampa('#e0b84a'),rF=rampa('#22202a'),rM=rampa('#2a2630'),glifos=[],marco=[],[px,py,pw,ph]=PU;
L.rect(0,0,FW,yS,(X,Y,i,j)=>{const by=Math.floor(Y/46),bx=Math.floor((X+(by%2)*40)/80),fx=X+(by%2)*40-bx*80,fy=Y-by*46;let ex=(h2(bx,by)-.5)*.1-.1;if(fx<1||fy<1)ex-=.2;else if(fx<2.2||fy<2.2)ex+=.07;return mP(X,Y,i,j,ex)});
for(const cx of[40,138,502,600]){L.rect(cx-20,0,40,yS,(X,Y,i,j)=>{const u=(X-cx)/20;let ex=.12-Math.abs(u+.3)*.3;if(Math.abs(u)>.92)ex-=.2;if(Math.abs(((X-cx+20)%8)-4)<.8)ex-=.12;if(Y<7||Y>yS-9)ex+=.1;return mP(X*1.3,Y*.4,i,j,ex)});
for(let g=0;g<7;g++)glifos.push([cx-4,26+g*28,8,11])}
for(const[x,y,w,h]of glifos)L.rect(x,y,w,h,(X,Y,i,j)=>{const u=X-x,v=Y-y;return u>3&&u<5&&v>2&&v<h-2?q(rF,.2,i,j):q(rO,.14+h2(x,y)*.05,i,j)});
for(let g=0;g<10;g++){marco.push([px-13,py+8+g*20,8,8],[px+pw+5,py+8+g*20,8,8])}
L.rect(px-18,py-14,pw+36,ph+14,(X,Y,i,j)=>{if(X>px&&X<px+pw&&Y>py)return q(rF,.05,i,j);const e=Math.min(X-(px-18),px+pw+18-X,Y-(py-14)),ei=Math.max(px-X,X-(px+pw),py-Y);
if(e<1.4)return q(rO,.42,i,j);if(ei>0&&ei<1.6)return q(rO,.5,i,j);return q(rM,.5+(fbm(X*.08,Y*.08)-.5)*.22-(ei>14?.1:0),i,j)});
for(const[x,y,w,h]of marco)L.rect(x,y,w,h,(X,Y,i,j)=>{const u=X-x,v=Y-y;return(u>3&&u<5&&v>1.6&&v<h-1.6)||(v>3&&v<5&&u>1.6&&u<w-1.6)?q(rF,.2,i,j):q(rO,.16,i,j)});
L.rect(0,yS,FW,FH-yS,(X,Y,i,j)=>{const d=(Y-yS)/(FH-yS),u=(X-320)/(34+d*280),fu=u-Math.floor(u),row=Math.pow(d,.6)*4,fr=row-Math.floor(row);
if(fu<.035||fr<.07)return q(rO,.12+d*.16,i,j);return q(rF,.34+d*.22+(fbm(X*.04,Y*.2)-.5)*.14+(h2(Math.floor(u),Math.floor(row))-.5)*.1,i,j)});
L.sdeg(0,0,FW,70,'arr',.9).sdeg(0,yS,FW,9,'arr',.7);
L.luz([[320,120,300,.55,[255,216,106]]],.4,{ap:1});return{im:L.fin(),yS,suelo:250,glifos,marco}};
const hojaDec=()=>{const L=new Lam(70,212),rp=rampa('#1a1820'),rO=rampa('#e0b84a');
L.rect(0,0,70,212,(X,Y,i,j)=>{const pan=Math.floor(Y/53),fy=Y-pan*53,gx=Math.abs(X-32),gy=Math.abs(fy-27);if(X>65.4&&X<67.4)return q(rO,.46,i,j);
if((gx<10&&gy<1)||(gx<1&&gy<13)||(Math.abs(gx-10)<1&&gy<7))return q(rO,.24+h2(pan,3)*.08,i,j);
let t=.36+(fbm(X*.05,Y*.02)-.5)*.3+(ruido(X*.9,Y*.06)-.5)*.1-X/70*.12;if(fy<1)t=.06;else if(fy<2.2)t+=.14;if(X<1.4)t=.08;return q(rp,t,i,j)});
return L.fin()};
const puenteHask=()=>{const L=new Lam(FW,FH),V=[56,26,528,160],mW=chapa('#3a4452',{pw:66,ph:40,s:9,rem:1,oxi:.08}),mC=chapa('#2a323e',{pw:44,ph:26,s:4,rem:2,oxi:.05}),rS=rampa('#161b24');
L.rect(0,0,FW,FH,(X,Y,i,j)=>{if(X>V[0]&&X<V[0]+V[2]&&Y>V[1]&&Y<V[1]+V[3]){const m=Math.abs(((X-V[0])%132)-66);return m>64.5?q(rS,.5,i,j):null}
if(Y>204)return mC(X,Y,i,j,Y<206.4?.2:-(Y-204)/300);if(Y>V[1]+V[3]&&Y<=204)return q(rS,.3+(204-Y)/60,i,j);return mW(X,Y,i,j,-.08)});
for(let n=0;n<9;n++){const x=38+n*66,c=n%3===1?rampa('#c9a227'):rampa('#4a8ab0');L.rect(x,214,34,14,(X,Y,i,j)=>{const e=Math.min(X-x,x+34-X,Y-214,228-Y);if(e<1)return q(rS,.2,i,j);return q(c,.22+(((Y-214)|0)%3===0?.14:0)+(h2(n,(X/4)|0)>.6?.16:0),i,j)})}
L.sdeg(0,0,FW,26,'arr',.8);L.luz([[320,110,330,.5,[170,200,240]]],.46,{ap:1});return{im:L.fin(),vent:V}};
const taller=()=>{const L=new Lam(FW,FH),yS=226,mW=chapa('#3a2e2a',{pw:70,ph:52,s:33,rem:2,oxi:.95}),mF=rejilla('#221e1e',{pw:44,ph:10}),rN=rampa('#141012'),rH=rampa('#5a5048'),P=[];
L.rect(0,0,FW,yS,(X,Y,i,j)=>(X>52&&X<128&&Y>22&&Y<70)?(Math.abs(X-90)<1.6||Math.abs(Y-46)<1.6?q(rN,.3,i,j):null):mW(X,Y,i,j,-.06));
L.rect(0,yS,FW,FH-yS,(X,Y,i,j)=>mF(X,(Y-yS)*2.2,i,j,-(Y-yS)/160));
for(const[x,l]of[[196,96],[232,70],[452,112],[486,60],[560,88]]){for(let y=0;y<l;y+=5)P.push(['r',x-1,y,2,3.4,'#4a4440']);P.push(['p',[x-4,l,x+1,l,x+1,l+8,x-3,l+11,x-6,l+7,x-3,l+6],'#6a625a'])}
P.push(['r',438,186,170,7,'#4a3a2c'],['r',446,193,8,34,'#2e2420'],['r',592,193,8,34,'#2e2420'],['r',470,176,34,10,'#5a5a62'],['r',504,170,40,6,'#6a6a72'],['e',548,173,6,6,'#7a7a82'],['r',552,166,28,5,'#5a5a62'],['r',452,180,12,6,'#8a2030'],['r',520,180,22,6,'#3a3a42']);
L.piezas(P);L.sdeg(0,0,FW,60,'arr',.9).sdeg(0,yS,FW,8,'arr',.8);L.luz([[90,46,170,.5,[255,216,106]]],.26,{ap:1});return{im:L.fin(),yS,suelo:246,vent:[52,22,76,48]}};
const camarote=()=>{const{madera}=CINE,L=new Lam(FW,FH),mW=madera('#5a3e2a',{an:26,la:300,s:7}),mM=madera('#6b4a30',{an:17,la:220,s:3,con:.8}),rN=rampa('#141018'),rP=rampa('#d8ccb0'),P=[],oj=[500,84,34];
L.rect(0,0,FW,FH,(X,Y,i,j)=>{if(Math.hypot(X-oj[0],Y-oj[1])<oj[2])return null;const r=Math.hypot(X-oj[0],Y-oj[1]);if(r<oj[2]+6)return q(rampa('#b8923a'),.3+(oj[2]+6-r)/14,i,j);
if(Y>196){const u=X+(Y-196)*.2;return mM(Y*2.6,u,i,j,Y<198.4?.16:-(Y-196)/260)}return mW(X,Y,i,j,-.1-(Y<30?.1:0))});
L.pol([196,214,318,208,322,270,188,278],(X,Y,i,j)=>q(rP,.52+(fbm(X*.1,Y*.1)-.5)*.12-(318-X)/900,i,j)).pol([322,208,448,214,456,278,322,270],(X,Y,i,j)=>q(rP,.56+(fbm(X*.1,Y*.1+4)-.5)*.12-(X-322)/900,i,j));
L.rect(320,208,3,64,(X,Y,i,j)=>q(rN,.4,i,j));
P.push(['r',118,222,26,22,'#1c2230'],['r',124,216,14,7,'#2a3244'],['e',131,222,8,2.4,'#0a0c14'],['r',560,236,44,6,'#4a3424'],['l',566,234,600,226,2,'#b8923a']);
L.piezas(P);L.sdeg(0,0,FW,50,'arr',.9);L.luz([[150,150,210,.75,[255,180,90]],[oj[0],oj[1],120,.3,[120,140,255]]],.3,{ap:1});return{im:L.fin(),oj,pag:[330,216,112,50],pag0:[200,216,112,50],carta:[92,224]}};
const HASK=n=>T(RE(CAPT2(n,{arma:'nada'}),{[K_ABR]:'#e6e8f0',[K_ABR2]:'#a8b0cc',[K_GORRA]:'#1a2a5a',[K_CINTA]:'#0e1a3a',[K_PELO]:'#e6e0d0',[K_PANT]:'#1a2a5a'}),0,2);
const holoFig=(F,os,cl)=>{const[c,x]=cv2(F.w,F.h),L=F.w*R,H=F.h*R;x.drawImage(F.im,0,0);const a=x.getImageData(0,0,L,H),b=x.createImageData(L,H),d=a.data,e=b.data;
for(let j=0;j<H;j++){const v=j/H,dx=v>.3&&v<.335?9:v>.6&&v<.625?-7:0,fr=j%9<2?.3:1,pie=v>.8?1-(v-.8)*3.6:1;for(let i=0;i<L;i++){const q=i-dx;if(q<0||q>=L)continue;const k=(j*L+q)*4,n=(j*L+i)*4;if(!d[k+3])continue;
const l=Math.pow((d[k]*.3+d[k+1]*.55+d[k+2]*.15)/255,1.1);for(let u=0;u<3;u++)e[n+u]=os[u]+(cl[u]-os[u])*l;e[n+3]=255*fr*Math.max(.1,pie)}}
x.putImageData(b,0,0);return{...F,im:c}};
const HOLO_HASK=[[96,40,0],[255,240,170]],haskLuz=k=>holoFig(figura(HASK(0),FIG2[0],FIG2[1],k,FIG2[2]),...HOLO_HASK);

const GUARD_W=100,GUARD_H=64,GUARD_X=16,GUARD_CAD=[28,45],GUARD_CUE=[31,17];
const GUARD_POSE=[{},{tr:13,dx:2,dy:3.6,cab:22,cy:3,rod:1},{tr:4,dx:1,dy:3.6,cab:-2,rod:1},{tr:21,dx:-1,dy:1.4,cab:26,cy:3,rev:1},{tr:21,dx:0,dy:1.6,cab:-1,cy:3.4,an:.72,emp:1}];
const giro=(a,[cx,cy],dx=0,dy=0)=>{const c=Math.cos(a*Math.PI/180),q=Math.sin(a*Math.PI/180);return(x,y)=>[cx+(x-cx)*c-(y-cy)*q+dx,cy+(x-cx)*q+(y-cy)*c+dy]};
const girPz=(P,F)=>P.map(p=>{const q=[...p],t=p[0];if(t==='p'){q[1]=[];for(let i=0;i<p[1].length;i+=2)q[1].push(...F(p[1][i],p[1][i+1]))}else if(t==='l'){[q[1],q[2]]=F(p[1],p[2]);[q[3],q[4]]=F(p[3],p[4])}else if(t==='e')[q[1],q[2]]=F(p[1],p[2]);
else{const[x,y,w,h]=p.slice(1,5);return['p',[...F(x,y),...F(x+w,y),...F(x+w,y+h),...F(x,y+h)],...p.slice(5)]}return q});
const guardTr=pose=>{const o=GUARD_POSE[pose],F=giro(o.tr||0,GUARD_CAD,o.dx,o.dy),c=GUARD_CAD[0];return(x,y)=>F(c+(x-c)*(o.an||1),y)};
const GUARD_MANO=(80-32)*3;
const guardGema=(pose,i)=>{const[x,y]=guardTr(pose)(GEMAS_GUARD2[i],30);return[x+GUARD_X,y]};
const GUARD=pose=>{const o=GUARD_POSE[pose],de=p=>{const q=p[p.length-1]||{},g=q.g||'';if(q.k==='sombra'||q.k==='piernas'||q.k==='cabeza')return q.k;if(/^(brazoB|manoB)/.test(g))return'bb';if(/^(brazoD|manoD)/.test(g))return'bd';
if(p[0]==='l'&&(p[1]+p[3])/2<12&&(p[2]+p[4])/2>21)return'bd';return'tronco'};
const G={sombra:[],piernas:[],cabeza:[],bb:[],bd:[],tronco:[]};for(const p of PER_GUARDIANP(0))if(!((p[p.length-1]||{}).k==='gemas'&&p[p.length-1].glow))G[de(p)].push(p);
const tr=guardTr(pose),cu0=giro(o.cab||0,GUARD_CUE,0,o.cy||0),en=o.an?.86/o.an:1,cu=(x,y)=>cu0(GUARD_CUE[0]+(x-GUARD_CUE[0])*en,y),cab=girPz(girPz(G.cabeza,cu),tr),tro=girPz(G.tronco,tr),hom=q=>/^homD/.test((q[q.length-1]||{}).g||'');let P;
if(o.rod){const alta=pose===2;
const pB=[['p',[34,42,60,39.6,69,43,68,51,42,54],K2,{g:'musB',s:.8}],['p',[59.4,45,71,45,71.4,58,59,58],K2,{g:'espB'}],['r',57.8,56.6,19,2.8,K3,{g:'pieB',rr:.5}],['p',[59,40.8,64.6,38.4,71.4,41,71.6,47,59,47],K3,{g:'rodB2',s:.4}],['p',[58.6,46.8,72,46.8,71.8,50.4,65.4,51.8,58.8,50.4],KO2,{m:'metal',g:'rodB',s:.6}],pxl(59.2,47.2,71.4,47.2,KL,.9),pxl(60.4,52.4,60.2,57.4,K4,.7)];
const pD=[['p',[20,50.4,4,51.4,-7,53,-7.6,58.8,22,59.4],K3,{g:'espD'}],['p',[-12.6,48.4,-6.8,47,-4,49.6,-3.6,59,-10.4,59.4,-13.2,54],K4,{g:'pieD',s:.4}],pxl(-11.6,49.4,-7,48.2,KO3,.8),pxl(-3,53.6,17,51.6,K4,.95),
['p',[13,42,31,42.6,33.4,51,31.4,59.2,17.4,59.2,13,52],K3,{g:'musD',s:.8}],['p',[15.6,52.6,32,52,33.4,55.6,31.6,59.4,17.4,59.4,14.8,56.6],KO,{m:'metal',g:'rodD',s:.4}],pxl(16.2,53,31.6,52.5,KL,1),pxl(14.4,44,15,51,K4,.95)];
const bB=alta?[['p',[52,24,60.4,25.6,67.4,37,59.6,40.4],K2,{g:'brazoB'}],['p',[58.8,36,67,33.6,73.4,38.8,70,43.8,60.4,42.6],KO2,{m:'metal',g:'manoB',s:.5}],pxl(59.6,36.4,66.8,34.4,KL,.8)]
:[['p',[55,27.6,63.4,30,69,37.4,60.6,40.6],K2,{g:'brazoB'}],['p',[59.8,36.4,68.4,34.6,74.4,39.4,70.8,44.2,61.6,43],KO2,{m:'metal',g:'manoB',s:.5}],pxl(60.6,36.8,68,35.4,KL,.8)];
const h=alta?[5,21.4]:[9.6,20.4],bD=[['p',[h[0]-3.4,h[1]+1.6,h[0]+7.6,h[1]-1.4,h[0]+7,38,3.4,42,-.4,36.4],K3,{g:'brazoD',s:1}],pxl(h[0]-2.6,h[1]+3,.6,35.6,K4,.95),
['p',[1.6,35.4,8.6,33.4,20.6,41,18.4,47.2,10,45.4,2.4,41.6],KO,{m:'metal',g:'antD',s:.6}],['p',[16.4,39.6,24.4,40.6,27.4,45.6,25.4,49.6,17.4,49],KO,{m:'metal',g:'manoD',s:.6}],pxl(2.4,35.8,8.8,34,KL,1),pxl(8.8,34,19.6,40.6,KL,.95),...[0,1,2].map(i=>pxl(21.4,42.4+i*2,25.6+i*.2,43.2+i*2,KO2,.2))];
P=[...pB,...bB,...pD,...tro.filter(q=>!hom(q)),...bD,...tro.filter(hom),...cab]}
else if(o.rev){
const br=girPz([['p',[2.6,21.6,12,19,15.6,22.6,14.6,36,6.4,39.6,2.4,36],K3,{g:'brazoD',s:1}],pxl(3.4,22.6,3.6,35,K4,.95),['p',[4.6,33.6,12.4,30.6,27,25.6,29.6,31.4,14.6,38.4,7,40],KO,{m:'metal',g:'antD',s:.8}],['p',[25.4,23.6,32.6,22.6,34.6,28.6,31.6,33,26,32.6],KO,{m:'metal',g:'manoD',s:.6}],pxl(12.4,31.2,26.6,26.2,KL,1),...[0,1,2].map(i=>pxl(31.4,24.6+i*2.4,34,24.8+i*2.4,KO2,.2))],tr),
bb=girPz(girPz(G.bb,giro(-26,[55,21])),tr);P=[...G.piernas,...bb,...tro.filter(q=>!hom(q)),...br,...tro.filter(hom),...cab]}
else if(o.emp){
const pD=[['p',[14.6,42.6,30.4,46.6,8.6,58.8,-3.4,54.4],K3,{g:'piernaD',s:.8}],['p',[-9.4,55,1.6,52.2,9.4,59.4,-10.4,59.4],K4,{g:'pieD',s:.4}],['p',[10.8,44.6,17.6,55.4,15.2,56.8,8.4,46],KO,{m:'metal',g:'rodD',s:.4}],pxl(12.6,43.8,-1.6,53.6,K4,.95),pxl(-8.4,55.6,1.2,53.2,KO3,.8)],
pB=[['p',[30,44,46,42.4,58.6,47.4,56,55,38,55.4],K3,{g:'musB',s:.8}],['p',[46.4,49,58.4,48.4,57.8,58,45.4,58],K3,{g:'espB'}],['r',44.2,56.2,18,3.2,K4,{g:'pieB',rr:.5}],pxl(47,52.4,46.4,56,K4,.95),pxl(45,56.6,61.6,56.6,KO3,.7),['p',[46,48.4,58.8,47.8,58.6,51,46,51.6],KO2,{m:'metal',g:'rodB',s:.4}],pxl(46.6,48.8,58.2,48.2,KL,.9)],
bB=[['p',[49,23.6,57.4,22.6,66.4,31.6,61.4,39,50,35.6],K2,{g:'brazoB'}],['p',[59.6,30.6,63.4,38.4,75.4,36.6,74.6,28.4],KO2,{m:'metal',g:'antB',s:.5}],['p',[73.6,23.4,79.2,22.6,80.4,38.6,74.8,39.6],KO2,{m:'metal',g:'manoB',s:.5}],...[0,1,2].map(i=>pxl(75.2,26.6+i*3.4,79.6,26+i*3.4,K2,.2))],
bD=[['p',[17.6,17.4,27.4,12.6,46,25,41,35.6,23,28.4],K3,{g:'brazoD',s:1}],pxl(19,17.6,27,13.8,K4,.95),pxl(27.6,13.8,45,25.6,K4,.95),['p',[38,26.2,43.4,35.8,62.6,27.8,60.6,17.8],KO,{m:'metal',g:'antD',s:.8}],['p',[59.8,12.4,66.4,11.2,68.2,28.6,61.6,30],KO,{m:'metal',g:'manoD',s:.6}],pxl(38.8,26.6,60.4,18.4,KL,1),pxl(60.6,13,66,12,KL,1),...[0,1,2].map(i=>pxl(62.2,16.4+i*3.6,67,15.6+i*3.6,KO2,.2))];
P=[...pB,...bB,...pD,...tro.filter(q=>!hom(q)),...bD,...tro.filter(hom),...cab]}
else P=[...G.sombra,...G.piernas,...G.bb,...tro,...G.bd,...cab];
return T(P,GUARD_X,0)};
const GUARD_GX=140;
const GEMAS=[[VER,GEMAS_GUARD2[0]],[AZU,GEMAS_GUARD2[1]],[CIA,GEMAS_GUARD2[2]]];
function comunesE(K){const{f,A,nec,fg,suma,halo,cono,nota,gema,fem,opc,ARTE,DIM}=K,o=opc||{},Lg=typeof LEG!=='undefined'?LEG:{},fin=Lg.finales||{};
const V={salvados:o.salvados??((Lg.colonosMax||0)>0),entregados:o.entregados??((Lg.entregados||0)>0),velo:o.velo??fin.velo,zheVoz:o.voz??!!((Lg.arcos||{}).zhe||{}).voz,
arco:o.fin??(((Lg.arcos||{})[K.cap]||{}).fin||0),final:o.final??((typeof P!=='undefined'&&P&&P.finalArca)||'sellar')};
const tim=[(fr,at=0,v=.05,d=1.6)=>{nota(fr/2,at,d,v*.8,'sawtooth');nota(fr/2*1.012,at,d,v*.6,'sawtooth')},(fr,at=0,v=.05,d=1.6)=>{nota(fr*2,at,d,v,'sine');nota(fr*4.02,at,d*.5,v*.3,'sine')},(fr,at=0,v=.05,d=1.6)=>{nota(fr/4,at,d*1.3,v*1.7,'sine');nota(fr/4*1.5,at+.08,d,v*.5,'sine')}];
const acorde=(at=0,v=.05,d=4,afin=1)=>{[293.66,afin?369.99:381,afin?440:452].forEach((n,i)=>tim[i](n,at,v,d))};
const campana=(at=0,v=.12)=>{for(const[m,a,d]of[[1,1,9],[2,.5,7],[2.76,.4,5],[5.4,.2,3],[8.9,.1,2]])nota(73.4*m,at,d,v*a,'sine')};
const blanco=(at,d,v=.012)=>{nota(3136,at,d,v,'sine');nota(3143,at,d,v,'sine');nota(4699,at,d,v*.5,'sine')};
const dosNotas=(at=0)=>{nota(55,at,1.6,.2,'sine');nota(41,at+1,2.2,.2,'sine')};

const ANI=[[134,.2,-.32,.05,56],[176,.3,.18,-.035,72],[224,.14,-.1,.025,92]];
const anillos=(cx,cy,tt,lx,mitad)=>{ANI.forEach(([rx,ach,tilt,v,n],ri)=>{const ct=Math.cos(tilt),st=Math.sin(tilt);
f.strokeStyle='#0b0a10';f.lineWidth=2;f.beginPath();f.ellipse(cx,cy,rx,rx*ach,tilt,mitad>0?0:3.1416,mitad>0?3.1416:6.2832);f.stroke();
for(let k=0;k<n;k++){const a=k/n*6.2832+tt*v,de=Math.sin(a);if((de>0?1:-1)!==mitad)continue;const x0=Math.cos(a)*rx,y0=de*rx*ach,X=cx+x0*ct-y0*st,Y=cy+x0*st+y0*ct,w=ri===2?5:4;
f.fillStyle='#0b0a10';f.fillRect(sn(X-w/2-.67),sn(Y-2.17),w+1.34,4.34);f.fillStyle=de>0?'#2e2a36':'#1a1820';f.fillRect(sn(X-w/2),sn(Y-1.5),w,3);f.fillStyle=de>0?'#4a4452':'#2a2630';f.fillRect(sn(X-w/2),sn(Y-1.5),w,.67);
if(k%4===0){const on=X<lx;f.fillStyle=on?'#ffd86a':'#4a3810';f.fillRect(sn(X-.67),sn(Y-.5),1.34,1.34)}}})};
const arca=(t,o2={})=>{const d=A.arca,[cx,cy]=d.c,lx=o2.lx??9999,tt=o2.tt??t,or=o2.oro??1;anillos(cx,cy,tt,lx,-1);f.drawImage(d.im,0,0);
if(or>0){f.save();f.beginPath();f.rect(0,0,Math.max(0,lx-8),FH);f.clip();f.globalAlpha=or*(.8+.2*Math.sin(t*1.7));f.drawImage(d.oro,0,0);f.restore();suma(()=>{f.save();f.beginPath();f.rect(0,0,Math.max(0,lx-8),FH);f.clip();halo(cx,cy,d.R*1.5,`rgba(${ORO},${.16*or})`);f.restore()})}
anillos(cx,cy,tt,lx,1);
if(lx<FW+60){const g=f.createLinearGradient(lx-70,0,lx,0);g.addColorStop(0,'rgba(2,2,5,0)');g.addColorStop(1,'rgba(2,2,5,1)');f.fillStyle=g;f.fillRect(lx-70,0,70,FH);f.fillStyle='rgb(2,2,5)';f.fillRect(lx,0,FW,FH)}};
const flota=(t,lx=9999,enc=1)=>{for(let i=0;i<17;i++){const x=258+(i%2)*9+h2(i,3)*4,y=44+i*11.6;if(x>lx)continue;f.fillStyle='#0b0a10';f.fillRect(sn(x-.67),sn(y-.67),4,2.67);f.fillStyle=i%5===2?'#aeb8c6':'#7c8794';f.fillRect(sn(x),sn(y),2.67,1.34);
if(enc)suma(()=>{f.fillStyle=`rgba(140,200,255,${.5+.3*Math.sin(t*9+i)})`;f.fillRect(sn(x+2.67),sn(y+.34),1.34,.67)})}};
const puertaD=(d,ab,luzS=1)=>{const[px,py,pw,ph]=PU,g=pw/2*ab,H=A.hoja;f.save();f.beginPath();f.rect(px,py,pw,ph);f.clip();
if(g>0){f.fillStyle='#ffffff';f.fillRect(320-g,py,g*2,ph)}f.drawImage(H,sn(px-g),py);f.translate(sn(px+pw+g),py);f.scale(-1,1);f.drawImage(H,0,0);f.restore();
if(g>0&&luzS>0)suma(()=>{halo(320,py+ph*.5,(70+g*3.4)*luzS,`rgba(255,255,255,${(.34+.4*ab)*luzS})`);const e=(FH-d.yS)*(1.1+ab*2.4);
f.fillStyle=`rgba(255,255,255,${(.14+.26*ab)*luzS})`;f.beginPath();f.moveTo(320-g,d.yS);f.lineTo(320+g,d.yS);f.lineTo(320+g+e,FH);f.lineTo(320-g-e,FH);f.fill()})};
const enciende=(lista,fn)=>suma(()=>lista.forEach(([x,y,w,h],i)=>{const a=fn(i);if(a<=0)return;f.fillStyle=`rgba(${ORO},${.8*a})`;f.fillRect(x,y,w,h);halo(x+w/2,y+h/2,14,`rgba(${ORO},${.4*a})`)}));
const kG=3,guard=pose=>nec('guard'+pose,()=>figura(SOB(GUARD(pose),.9),GUARD_W,GUARD_H,kG,{ax:32+GUARD_X,ay:60.4,an:pose===1||pose===2||pose===4?40:27}));
const guardian=(x,y,pose,gem=[1,1,1],o2={})=>{const F=guard(pose);pisa(f,F,x,y,{so:o2.so??.5,sy:.16,fl:o2.fl,al:o2.al});
suma(()=>GEMAS.forEach(([c],i)=>{const a=gem[i]*(o2.al??1);if(a<=0)return;const[qx,qy]=guardGema(pose,i),X=x-F.ax+1+(o2.fl?GUARD_W-qx:qx)*kG,Y=y-F.ay+1+qy*kG;halo(X,Y,7.4*kG,`rgba(${c},${.8*a})`);f.fillStyle=`rgba(${c},${a})`;f.fillRect(sn(X-1.5*kG),sn(Y-1.5*kG),3*kG,3*kG);f.fillStyle=`rgba(255,255,255,${a})`;f.fillRect(sn(X-.6*kG),sn(Y-1*kG),.8*kG,.8*kG)}))};
const capMano=(brazo=0)=>nec('capMano'+brazo,()=>figura(poseaT(ARTE.cap(0),{sinArma:1,...(brazo?{hom:-64}:{})}),DIM.cap[0],DIM.cap[1],1.5,DIM.cap[2]));
const capPuerta=(brazo=0)=>nec('capPuerta'+brazo,()=>{const F=capMano(brazo),G=figTinte(F,'#0a0814',.34),[c,x]=cv2(F.w,F.h);x.drawImage(F.im,0,0);x.globalCompositeOperation='source-in';x.fillStyle='#fff4d6';x.fillRect(0,0,F.w,F.h);x.globalCompositeOperation='destination-out';x.drawImage(F.im,-1.67,.67);G.im.getContext('2d').globalCompositeOperation='source-over';G.im.getContext('2d').drawImage(c,0,0);return G});
const llave=(cx,cy,rad,ang,a=1,caras=CARO)=>{if(a>0)suma(()=>halo(cx,cy,rad*4.2,`rgba(${ORO},${.5*a})`));gema(f,cx,cy,rad,ang,{grietas:caras===CAR3?1:.22,rojaOn:0,caras})};
const ola=(t,t0=0,d=1.2)=>{const k=(t-t0)/d;if(k<=0||k>=1)return;const x=lerp(-160,FW+160,k);suma(()=>{const g=f.createLinearGradient(x-160,0,x+60,0);g.addColorStop(0,`rgba(${ORO},0)`);g.addColorStop(.8,`rgba(${ORO},.5)`);g.addColorStop(1,`rgba(${ORO},0)`);f.fillStyle=g;f.fillRect(x-160,0,220,FH)})};

const comprador=(cx,cy,s,oj,ven=1)=>{const X=x=>cx+x*s,Y=y=>cy+(y-82)*s;if(ven>0){suma(()=>{f.fillStyle=`rgba(30,34,52,${.5*ven})`;f.fillRect(X(-90),Y(20),180*s,150*s);halo(cx,Y(90),220*s,`rgba(40,46,80,${.3*ven})`)});f.fillStyle='#020203';f.fillRect(X(-2),Y(20),4*s,150*s);f.fillRect(X(-90),Y(92),180*s,3*s)}
f.fillStyle='#030306';f.beginPath();f.moveTo(X(-70),Y(236));f.lineTo(X(-62),Y(150));f.quadraticCurveTo(X(-56),Y(120),X(-24),Y(112));f.lineTo(X(-18),Y(96));f.quadraticCurveTo(X(-22),Y(62),X(0),Y(58));f.quadraticCurveTo(X(22),Y(62),X(18),Y(96));f.lineTo(X(24),Y(112));f.quadraticCurveTo(X(56),Y(120),X(62),Y(150));f.lineTo(X(70),Y(236));f.fill();
if(oj>0)suma(()=>{for(const d2 of[-8,8]){halo(X(d2),cy,12*s,`rgba(255,200,90,${.9*oj})`);f.fillStyle=`rgba(255,236,170,${oj})`;f.fillRect(sn(X(d2)-Math.max(.67,s)),sn(cy-Math.max(.67,s)),Math.max(1.34,2*s),Math.max(1.34,2*s))}})};
return{V,tim,acorde,campana,blanco,dosNotas,anillos,arca,flota,puertaD,enciende,guardian,capMano,capPuerta,guard,kG,llave,ola,comprador}}
function planosE1(K){const{f,A,nec,fg,luz,cono,suma,halo,estrellas,motas,paso,gema,motivo,golpe,nota,sacudir,fem}=K,{nave,tobera,ventanal,dotacion,tinta,letras,cielo}=comunes(K),{V,tim,acorde,dosNotas,arca,flota,llave,ola,comprador}=comunesE(K),PL=[];
const bg=()=>{CINE.cieloLugar('kessa');return nec('bgEsp',()=>fondo('espacio'))},elArca=()=>nec('arca',arcaDec);
PL.push({n:'E1 P01 · Tres luces',dur:8,musica:0,mudo:[0,9],voz:[['e1_narr1',2.6,'voz',{d:4.6}]],son:[[6.6,'fx_cristal',.6]],ton:[[.5,()=>tim[0](293.66,0,.06,2.4)],[1.4,()=>tim[1](381,0,.06,2.4)],[2.3,()=>tim[2](452,0,.06,2.6)],[6.7,()=>motivo(.06)]],
pre(){nec('puente',puente)},
dib(t){const cx=320,cy=158,k=ease((t-1.2)/5.4),toc=ease((t-6.6)/.5),A0=[-2.5,-1.571,-.64],la=.5+.5*Math.sin(t*4);f.fillStyle='#04040a';f.fillRect(0,0,FW,FH);f.save();f.globalAlpha=.22;f.drawImage(A.puente.im,0,-10);f.restore();
f.fillStyle='#0a0c14';f.fillRect(0,232,FW,46);f.fillStyle='#1c2230';f.fillRect(0,232,FW,1.34);
suma(()=>{TRES.forEach((c,i)=>{const a=lerp(A0[i],-1.571+(i-1)*.012,k)+Math.sin(t*.9+i*2)*.02*(1-k),en=ease((t-.4-i*.9)/.6);if(en<=0)return;
cono(cx,cy-18,a,.05,300,`rgba(${c},${.16*en})`);cono(cx,cy-18,a,.014,300,`rgba(${c},${.5*en})`);halo(cx+Math.cos(a)*60,cy-18+Math.sin(a)*60,34,`rgba(${c},${.22*en})`)});
halo(cx,cy,120+la*10,`rgba(${CIA},.16)`);if(toc>0){halo(cx,cy-150,90*toc,`rgba(255,246,208,${.8*toc})`);halo(cx,cy,200*toc,`rgba(${ORO},${.3*toc})`)}});
gema(f,cx,cy,52,-.67+t*.03,{grietas:1,rojaOn:0,caras:CAR3});
luz(.5,[{x:cx,y:cy,r:210+toc*60,col:`rgba(${toc>0?ORO:CIA},.5)`,a:.3+.2*toc}])}});

PL.push({n:'E1 P02 · Oro',dur:9.4,musica:0,mudo:[0,4.4],voz:[['e1_narr2',1,'voz',{d:8}]],son:[[.3,'fx_llave',.8],[4.5,'fx_fragmento',.6]],ton:[[.2,()=>{for(let i=0;i<9;i++)nota(900+i*170,.3+i*.36,.3,.03,'triangle')}],[4.5,()=>acorde(0,.07,5)],[4.6,()=>golpe(.24)]],
pre(){const d=nec('puente',puente);for(const n of['cap','triA','triB'])fg(n,d.k)},
dib(t){if(t<4.5){const cx=320,cy=158-ease((t-1)/3.4)*26,gr=1-ease((t-.4)/3.4)*.78,la=.5+.5*Math.sin(t*3),oro=ease(t/.5);f.fillStyle='#06050a';f.fillRect(0,0,FW,FH);f.save();f.globalAlpha=.22;f.drawImage(A.puente.im,0,-10);f.restore();f.fillStyle='#0a0c14';f.fillRect(0,232,FW,46);f.fillStyle='#2a2414';f.fillRect(0,232,FW,1.34);
suma(()=>{cono(cx,cy-18,-1.571,.05,300,`rgba(${ORO},${.2*oro})`);cono(cx,cy-18,-1.571,.016,300,`rgba(255,246,208,${.5*oro})`);halo(cx,cy,150+la*14,`rgba(${ORO},.34)`)});
gema(f,cx,cy,52,-.67+t*.05,{grietas:gr,rojaOn:0,caras:CARO});
suma(()=>{for(let i=0;i<9;i++){const u=(t-.3-i*.36)/.3;if(u<0||u>1)continue;const a=i*2.4,x=cx+Math.cos(a)*30,y=cy+Math.sin(a)*40-8;halo(x,y,16*(1-u),'rgba(255,255,255,.9)');f.fillStyle=`rgba(255,255,255,${1-u})`;f.fillRect(sn(x-8*(1-u)),sn(y-.34),16*(1-u),.67)}});
luz(.46,[{x:cx,y:cy,r:240,col:`rgba(${ORO},.55)`,a:.4}]);const fl=1-cl(t/.4);if(fl>0){f.fillStyle=`rgba(255,246,208,${fl*.8})`;f.fillRect(0,0,FW,FH)}}
else{const d=A.puente,u=t-4.5,gx=d.carta[0],gy=d.carta[1]-22-ease(u/3)*26+Math.sin(u*1.3)*1.4,la=.5+.5*Math.sin(u*2.4);
ventanal(d,(x,y,w,h)=>{estrellas(t,.3,x,y,w,h,150);suma(()=>halo(x+w*.8,y+h*.4,120,`rgba(${ORO},.14)`))});f.drawImage(d.im,0,0);dotacion(d,{sentado:0});
tinta('rgb(255,222,150)',.5);suma(()=>{for(let i=0;i<12;i++){const a=i/12*6.283+u*.14;cono(gx,gy,a,.05,360,`rgba(${ORO},.035)`)}});llave(gx,gy,9,u*.5);
luz(.36,[{x:gx,y:gy,r:300+la*20,col:`rgba(${ORO},.6)`,a:.42},{x:320,y:150,r:330,f:.7}]);const fl=1-cl(u/.5);if(fl>0){f.fillStyle=`rgba(255,246,208,${fl})`;f.fillRect(0,0,FW,FH)}}}});
PL.push({n:'E1 P03 · Canta',dur:7.4,amb:'amb_espacio',musica:0,mudo:[0,8],voz:[['e1_narr3',1.6,'voz',{d:3.8}]],ton:[[.5,()=>{acorde(0,.06,6.4);for(const n of[587.33,739.99,880])nota(n,.2,6,.03,'sine')}]],
pre(){bg();nave(20)},
dib(t){const nv=nave(20),X=310,Y=139-nv.height/2;cielo(120+t*2,40);estrellas(t,.15);
suma(()=>{for(let i=0;i<5;i++){const u=(t-.5-i*1.25)/5.2;if(u<=0||u>1)continue;const r=u*520,a=(1-u)*(1-u);for(const[w,al]of[[9,.1],[3.4,.3],[1,.9]]){f.strokeStyle=`rgba(${w<2?'255,240,190':ORO},${al*a})`;f.lineWidth=w;f.beginPath();f.arc(X+10,139,r,0,6.2832);f.stroke()}}
halo(X+10,139,40+Math.sin(t*3)*4,`rgba(${ORO},.7)`)});
tobera(X+1,Y+nv.height/2,nv.height*.5,t,.5);f.drawImage(nv,sn(X),sn(Y));luz(.2,[{x:X+10,y:139,r:420,f:.9,col:`rgba(${ORO},.3)`,a:.2}])}});
PL.push({n:'E1 P04a · La oye Hask',dur:4.4,musica:1,son:[[2.5,'nave']],ton:[[.2,()=>golpe(.24)],[.9,()=>nota(1760,0,1.4,.03,'sine')]],
pre(){nec('puenteH',puenteHask);bg();nec('insig',()=>tinte(raster(Math.ceil(60*.62),Math.ceil(92*.62),SCN(INSIGNIAH(0),.62)),'#0c1420',.5));nec('haskEsp',()=>figTinte(figura(SOB(HASK(0)),FIG2[0],FIG2[1],3.5,FIG2[2]),'#05070c',.94))},
dib(t){const d=A.puenteH,[vx,vy,vw,vh]=d.vent,I=A.insig,man=ease((t-1.9)/.5),enc=ease((t-2.5)/.5),H=A.haskEsp,hx=300,hy=258;
f.save();f.beginPath();f.rect(vx,vy,vw,vh);f.clip();f.drawImage(A.bgEsp,-200,-60);estrellas(t,.1,vx,vy,vw,vh,120);
[[.5,vy+24,9],[.72,vy+52,7],[1,vy+92,5]].forEach(([s,y,n],r)=>{for(let i=0;i<n;i++){const x=vx+30+i*(vw-60)/(n-1)+(r%2?18:0)-I.width*s/2;f.drawImage(I,sn(x),sn(y),I.width*s,I.height*s);
if(enc>0)suma(()=>{for(const ex of[18,28,36,44]){const X=x+(ex+2.5)*.62*s,Y2=y+2*s;halo(X,Y2,9*s*enc,`rgba(140,200,255,${.8*enc})`);f.fillStyle=`rgba(220,240,255,${enc})`;f.fillRect(sn(X-s),sn(Y2-6*s*enc),2*s,6*s*enc)}})}});
f.restore();f.drawImage(d.im,0,0);
const ob=ease((t-.75)/.3);f.fillStyle='#0b0a10';f.fillRect(425.3,196.3,23.4,12.4);f.fillStyle='#1c1a22';f.fillRect(426.67,197.67,20.67,9.67);f.fillStyle='#2e2a36';f.fillRect(426.67,197.67,20.67,1.34);f.fillStyle=ob>0?'#ffd86a':'#5a4418';f.fillRect(429.34,202,15.34,1.34);if(ob>0)suma(()=>halo(437,202,26+Math.sin(t*6)*3,`rgba(${ORO},${.7*ob})`));
pisa(f,H,hx,hy,{so:.5});if(man>0){const bx=hx+13,by=hy-84,a=lerp(1.2,-.9,man),ex=bx+Math.cos(a)*34,ey=by+Math.sin(a)*34;f.strokeStyle='#05070c';f.lineWidth=11;f.lineCap='round';f.beginPath();f.moveTo(bx,by);f.lineTo(ex,ey);f.stroke();f.lineCap='butt';f.fillStyle='#0a0e16';f.fillRect(sn(ex-5),sn(ey-9),10,10)}
ola(t,0,1.1);luz(.36,[{x:320,y:100,r:340,f:.85},{x:437,y:202,r:80*ob,col:`rgba(${ORO},.6)`,a:.5*ob,f:ob}])}});
PL.push({n:'E1 P04b · La oye Ojo Rojo',dur:4.4,amb:'amb_hangar',musica:1,son:[[1.2,'click'],[1.9,'click'],[2.9,'golpeMetal'],[3.3,'golpeMetal']],ton:[[.2,()=>golpe(.24)],[2.8,()=>{nota(62,0,1.4,.2,'sawtooth');nota(93,.05,1,.1,'square')}]],
pre(){nec('taller',taller);nec('ojoR',()=>figura(SOB(PER_OJOREC2(0)),FIG2_OJO[0],FIG2_OJO[1],2.1,FIG2_OJO[2]))},
dib(t){const d=A.taller,F=A.ojoR,x=330,up=ease((t-2.8)/.9),dy=30*(1-up),o1=ease((t-1.2)/.12),o2=ease((t-1.9)/.12),E=[[35.6,17.8],[40,16.8]].map(([gx,gy])=>[x-F.ax+1+gx*F.k,d.suelo-F.ay+1+gy*F.k+dy]);if(t>2.8&&t<3.5)sacudir(.05);
f.drawImage(d.im,0,0);pisa(f,F,x,d.suelo,{dy,rec:d.suelo+1,so:.5});
if(up<.6){f.fillStyle='#0b0a10';f.fillRect(x-30,d.suelo-22,60,5);f.fillRect(x-24,d.suelo-17,6,17);f.fillRect(x+18,d.suelo-17,6,17)}
ola(t,0,1.1);luz(.74,[{x:90,y:46,r:170,f:.6},{x:520,y:170,r:120,f:.4},{x:x,y:d.suelo-70,r:120*up,f:.5*up},...[[o1,0],[o2,1]].map(([a,i])=>({x:E[i][0],y:E[i][1],r:(34+Math.sin(t*7+i)*3)*a,col:'rgba(255,50,60,.95)',a:.9*a,f:.7*a}))]);
suma(()=>{[[o1,0],[o2,1]].forEach(([a,i])=>{if(a>0){f.fillStyle=`rgba(255,220,220,${a})`;f.fillRect(sn(E[i][0]-1),sn(E[i][1]-1),2,2)}})})}});
PL.push({n:'E1 P04c · La oye el que duerme',dur:4.4,amb:'amb_espacio',musica:1,son:[[1.6,'fx_canto',.8]],ton:[[.2,()=>golpe(.24)],[1.7,()=>{tim[2](440,0,.08,3);nota(82,0,3,.1,'sine')}]],
pre(){nec('durmiente',CINE.B.durmiente);bg()},
dib(t){const d=A.durmiente,oj=ease((t-1.7)/.9),re=Math.sin(t*.55)*1.2,[ox,oy]=d.ojo;cielo(40,50);estrellas(t,.2);f.drawImage(d.im,0,sn(re));
if(oj>0){f.fillStyle='#04060c';f.beginPath();f.ellipse(ox,oy+re,13,7*oj+.6,0,0,6.283);f.fill();suma(()=>{f.fillStyle=`rgba(150,240,255,${.9*oj})`;f.beginPath();f.ellipse(ox,oy+re,9*oj,5.4*oj,0,0,6.283);f.fill();halo(ox,oy+re,54*oj,`rgba(120,230,255,${.6*oj})`)});f.fillStyle='#04060c';f.fillRect(ox-.8,oy+re-5*oj,1.6,10*oj)}
ola(t,0,1.5);luz(.6,[{x:330,y:140,r:520,f:.8},{x:ox,y:oy,r:100*oj,col:'rgba(120,230,255,.6)',a:.5*oj,f:oj}])}});
PL.push({n:'E1 P04d · La oye el Comprador',dur:5,amb:null,musica:0,mudo:[0,6],son:[[.9,'click']],ton:[[.2,()=>golpe(.24)],[1.3,()=>dosNotas()]],
dib(t){const cx=FW/2,en=ease((t-.9)/.5),oj=ease((t-2.6)/.6),pp=en*(.5+.5*Math.sin(t*9));f.fillStyle='#020203';f.fillRect(0,0,FW,FH);comprador(cx,82,1,oj,en);
f.fillStyle='#07070b';f.fillRect(0,214,FW,64);f.fillStyle='#14141c';f.fillRect(0,214,FW,1.34);
f.fillStyle='#15161e';f.fillRect(cx-150,204,44,12);f.fillStyle='#0a0b10';f.fillRect(cx-146,206,26,7);suma(()=>{f.fillStyle=`rgba(255,190,80,${pp})`;f.fillRect(cx-116,207,5,5);halo(cx-113,209,30,`rgba(255,190,80,${.5*pp})`)});
ola(t,0,1.3)}});
PL.push({n:'E1 P05 · El Arca',dur:12.4,amb:'amb_arca',musica:2,son:[[8.4,'fx_paso_nave',.5]],ton:[[1,()=>{for(let i=0;i<8;i++)nota([146.8,220,293.7,370,440,587,740,880][i],i*.9,3,.025,'sine')}],[8.6,()=>golpe(.3)]],
pre(){elArca();bg();nave(14)},
dib(t){const lx=lerp(-40,FW+80,ease((t-.8)/7.6)),nv=nave(14),X=-20+ease((t-8.6)/3.6)*74,Y=236;f.fillStyle='#020205';f.fillRect(0,0,FW,FH);
f.save();f.beginPath();f.rect(0,0,200,FH);f.clip();estrellas(t,.1,0,0,200,FH,70);f.restore();const g0=f.createLinearGradient(90,0,210,0);g0.addColorStop(0,'rgba(2,2,5,0)');g0.addColorStop(1,'rgba(2,2,5,1)');f.fillStyle=g0;f.fillRect(90,0,120,FH);
for(let i=0;i<5;i++){const bx=10+i*26,by=268-i*5,r=60-i*8;for(const[w,c]of[[4.6,'#0b0a10'],[2,'#5a6676'],[.67,'#9aa6b6']]){f.strokeStyle=c;f.lineWidth=w;f.beginPath();f.arc(bx+r*.7,by,r,3.5,4.9);f.stroke()}}
arca(t,{lx,oro:ease((t-2)/3)});flota(t,lx-20,1);
if(t>8.4){suma(()=>{f.fillStyle='rgba(120,200,255,.6)';f.fillRect(X-4,Y+nv.height/2-.3,4,.67);halo(X+nv.width*.5,Y+nv.height/2,18,`rgba(${ORO},.6)`)});f.drawImage(nv,sn(X),sn(Y))}
luz(.1,[{x:320,y:140,r:500,f:.9}])}});
if(V.salvados)PL.push({n:'E1 P06a · Una señal amiga',dur:6.4,musica:1,voz:[['e1_trip_'+(fem?'f':'m'),1.2,'tripA',{d:5}]],son:[[.4,'radar'],[1,'fx_radio',.5],[1.4,'radar'],[2.4,'radar']],
pre(){const d=nec('puente',puente);for(const n of['cap','triA','triB'])fg(n,d.k)},
dib(t){const d=A.puente,gx=d.carta[0],gy=d.carta[1]-46+Math.sin(t*1.3)*1.4;
ventanal(d,(x,y,w,h)=>{f.fillStyle='#04120c';f.fillRect(x,y,w,h);f.fillStyle='rgba(60,200,120,.14)';for(let X=x;X<x+w;X+=26)f.fillRect(X,y,.67,h);for(let Y=y;Y<y+h;Y+=20)f.fillRect(x,Y,w,.67);
const bar=((t*.5)%1)*w;suma(()=>{f.fillStyle='rgba(90,255,150,.12)';f.fillRect(x+bar-30,y,30,h)});
for(let i=0;i<9;i++){const r=Math.ceil(i/2),s=i%2?1:-1,X=x+w*.5+(i?s*r*38:0),Y=y+24+r*14,a=cl((t-.4-i*.18)/.3)*(.7+.3*Math.sin(t*4+i));if(a<=0)continue;f.fillStyle=`rgba(120,255,170,${a})`;f.fillRect(sn(X-3),sn(Y),6,8);f.fillRect(sn(X-1),sn(Y-4),2,4);f.fillRect(sn(X-6),sn(Y+4),3,4);f.fillRect(sn(X+3),sn(Y+4),3,4);suma(()=>halo(X,Y+4,12,`rgba(90,255,150,${.4*a})`))}
f.globalAlpha=cl((t-.6)/.4);f.font='8px Silkscreen';f.textAlign='left';f.fillStyle='#7dff9a';f.fillText('FRIENDLY SIGNAL · FALLEN COLONIES',x+10,y+12);f.globalAlpha=1});
f.drawImage(d.im,0,0);dotacion(d,{sentado:1});llave(gx,gy,7,t*.5);tinta('rgb(255,232,180)',.24);
luz(.4,[{x:320,y:110,r:300,f:.8,col:'rgba(90,255,150,.3)',a:.2},{x:gx,y:gy,r:150,col:`rgba(${ORO},.5)`,a:.34,f:.6}])}});
PL.push({n:'E1 P06b · Hask',dur:9,musica:1,voz:[[V.entregados?'e1_hask2':'e1_hask1',1.3,'hask',{d:7}]],son:[[.5,'fx_holo_on',.8]],
pre(){const d=nec('puente',puente);for(const n of['cap','triA','triB'])fg(n,d.k);nec('haskHolo',()=>haskLuz(3.3))},
dib(t){const d=A.puente,en=ease((t-.5)/.5),hx=250,hy=264,par=(Math.sin(t*23)>.9?.6:1)*(Math.sin(t*5.1)>.975?.3:1),gx=d.carta[0],gy=d.carta[1]-46+Math.sin(t*1.3)*1.4;
ventanal(d,(x,y,w,h)=>{estrellas(t,.3,x,y,w,h,150);suma(()=>halo(x+w*.8,y+h*.4,120,`rgba(${ORO},.12)`))});f.drawImage(d.im,0,0);dotacion(d);llave(gx,gy,7,t*.5);
if(en>0){suma(()=>{cono(hx,hy+2,-1.57,.46,176,`rgba(255,170,40,${.13*en})`);for(const[a,l]of[[34,.5],[24,.8],[13,1]]){f.strokeStyle=`rgba(255,196,80,${l*en})`;f.lineWidth=1.34;f.beginPath();f.ellipse(hx,hy+2,a,a*.2,0,0,6.283);f.stroke()}halo(hx,hy,34,`rgba(255,180,60,${.7*en})`)});
pisa(f,A.haskHolo,hx+(Math.sin(t*31)>.96?2:0),hy-6,{al:.7*en*par,so:0});suma(()=>{pisa(f,A.haskHolo,hx,hy-6,{al:.24*en*par,so:0});halo(hx,hy-66,84,`rgba(255,160,40,${.24*en*par})`)})}
tinta('rgb(255,214,140)',.34);luz(.4,[{x:320,y:150,r:320,f:.85},{x:hx,y:hy-60,r:150,col:'rgba(255,170,50,.6)',a:.45*en,f:en},{x:gx,y:gy,r:150,col:`rgba(${ORO},.5)`,a:.34,f:.6}])}});
if(V.velo==='calido')PL.push({n:'E1 P06c · El Reflejo late',dur:5.6,musica:1,voz:[['e1_narr4',.8,'voz',{d:4.4}]],son:[[.5,'fx_latido',.6]],ton:[[.6,()=>tim[1](369.99,0,.05,3)],[2.6,()=>tim[1](369.99,0,.04,3)]],
pre(){nec('puente',puente)},
dib(t){const cx=320,cy=136,p=.5+.5*Math.sin(t*2.1);f.fillStyle='#06050a';f.fillRect(0,0,FW,FH);f.save();f.globalAlpha=.2;f.drawImage(A.puente.im,0,0);f.restore();llave(cx,cy,54,-.6+t*.04);
suma(()=>{halo(cx-6,cy+8,30+p*16,`rgba(${AZU},${.5+.3*p})`);f.fillStyle=`rgba(220,232,255,${.5+.4*p})`;f.fillRect(sn(cx-7.34),sn(cy+6.67),2.67,2.67)});
luz(.46,[{x:cx,y:cy,r:240,col:`rgba(${ORO},.5)`,a:.36}])}});
PL.push({n:'E1 P07 · A sus puestos',dur:6.6,musica:2,voz:[['e1_cap',1.7,'cap',{d:4.4}]],son:[[.3,'fx_holo_off',.8],[.5,'click']],ton:[[1.2,()=>motivo(.07)]],
pre(){nec('puente',puente);nec('capP',()=>fg('cap',8));nec('haskHolo2',()=>haskLuz(6))},
dib(t){const C=A.capP[0],co=ease((t-.9)/.6),gx=lerp(486,420,co),gy=lerp(70,150,co)+Math.sin(t*1.4)*1.5*(1-co),ho=1-ease((t-.3)/.3),ba=(t-.6)/2.2;
f.fillStyle='#06050a';f.fillRect(0,0,FW,FH);f.save();f.globalAlpha=.3;f.drawImage(A.puente.im,-30,-30);f.restore();
if(ho>0){f.save();f.translate(0,300);f.scale(1,Math.max(.03,ho));f.translate(0,-300);pisa(f,A.haskHolo2,110,300,{al:.6*ho*(Math.sin(t*40)>0?1:.5),so:0});f.restore()}
pisa(f,C,300,338,{so:0});llave(gx,gy,lerp(12,9,co),t*.6);
if(ba>0&&ba<1)suma(()=>{const x=lerp(140,520,ba),g=f.createLinearGradient(x-60,0,x+60,0);g.addColorStop(0,`rgba(${ORO},0)`);g.addColorStop(.5,`rgba(${ORO},.3)`);g.addColorStop(1,`rgba(${ORO},0)`);f.fillStyle=g;f.beginPath();f.moveTo(x-60,0);f.lineTo(x+60,0);f.lineTo(x-20,FH);f.lineTo(x-140,FH);f.fill()});
luz(.4,[{x:gx,y:gy,r:230,col:`rgba(${ORO},.6)`,a:.44},{x:300,y:130,r:220,f:.8}])}});
PL.push({n:'E1 P08 · Título',dur:9.4,amb:'amb_espacio',musica:3,son:[[.1,'fx_subida',.7],[1.5,'fx_golpe_titulo']],ton:[[1.5,()=>golpe(.3)],[1.6,()=>acorde(0,.05,6)]],
pre(){elArca();bg();nave(22)},
dib(t){const nv=nave(22),X=24+t*9,Y=208;f.fillStyle='#020205';f.fillRect(0,0,FW,FH);f.save();f.beginPath();f.rect(0,0,230,FH);f.clip();estrellas(t,.1,0,0,230,FH,80);f.restore();
arca(t,{});flota(t,9999,1);suma(()=>halo(X+nv.width*.5,Y+nv.height/2,24,`rgba(${ORO},.5)`));tobera(X+1,Y+nv.height/2,nv.height*.5,t,.6);f.drawImage(nv,sn(X),sn(Y));
luz(.12,[{x:320,y:140,r:500,f:.9}]);
letras('THE ARK',150,116,46,t,1.6,'#ffe07a',.14);const a=ease((t-3.4)/.8);f.globalAlpha=a;f.textAlign='center';f.fillStyle='#a8842e';f.fillRect(72,126,156,.67);f.font='8px Silkscreen';f.fillStyle='#0b0a10';f.fillText('SECTOR I · THE ANTECHAMBER',150.67,140.67);f.fillStyle='#ffe9a8';f.fillText('SECTOR I · THE ANTECHAMBER',150,140);f.globalAlpha=1}});
return PL}
function planosE2(K){const{f,A,nec,fg,luz,cono,suma,halo,motas,paso,gema,motivo,golpe,nota,sacudir,cap,fem}=K,{tinta}=comunes(K),{V,tim,acorde,blanco,puertaD,enciende,guardian,guard,capMano,capPuerta,llave}=comunesE(K),PL=[];
const sala=()=>{nec('hoja',hojaDec);return nec('sala',salaDec)},GX=GUARD_GX;
const latido=(d,t,fu=1)=>enciende(d.glifos,i=>fu*(.25+.2*Math.sin(t*1.6+i*.7)));
PL.push({n:'E2 P01 · El coloso se arrodilla',dur:9.4,musica:0,mudo:[0,10],voz:[['e2_narr1',2.6,'voz',{d:6.4}]],son:[[1.7,'fx_guardian'],[1.7,'golpeMetal'],[2,'golpeMetal'],[4.6,'click'],[4.6,'fx_gema_apaga',.8],[5.7,'click'],[5.7,'fx_gema_apaga',.8],[6.8,'click'],[6.8,'fx_gema_apaga',.9]],ton:[[1.8,()=>golpe(.34)],[4.6,()=>tim[0](293.66,0,.05,1.4)],[5.7,()=>tim[1](369.99,0,.05,1.4)],[6.8,()=>tim[2](440,0,.05,1.6)]],
pre(){sala();guard(0);guard(1);capPuerta()},
dib(t){const d=sala(),rod=t>1.8,g=[4.6,5.7,6.8].map(a=>1-ease((t-a)/.5));if(t>1.75&&t<2.2)sacudir(.1);
f.drawImage(d.im,0,0);puertaD(d,0);latido(d,t);guardian(GX,d.suelo-4+(rod?0:-ease((t-1)/.8)*-6),rod?1:0,g);
if(t>1.8&&t<3)for(let i=0;i<16;i++){const e=(t-1.8)/1.2,x=GX+(h2(i,1)-.5)*120*(.4+e),y=d.suelo-2-h2(i,2)*20*e;f.fillStyle=`rgba(200,190,170,${.5*(1-e)})`;f.fillRect(sn(x),sn(y),1.34,1.34)}
pisa(f,capPuerta(),440,266,{so:.4,fl:1});motas(t,ORO,40,.4);
luz(.46,[{x:320,y:110,r:300,f:.8},{x:GX,y:d.suelo-90,r:190,f:.6}])}});
PL.push({n:'E2 P02 · La rendija',dur:10.4,musica:0,mudo:[0,11],voz:[['e2_narr2',2.4,'voz',{d:6}]],son:[[.4,'puertaLejos'],[6.4,'fx_gema_apaga',.6]],ton:[[0,()=>acorde(0,.035,6.4)],[.5,()=>nota(49,0,5,.1,'sine')],[6.4,()=>blanco(0,4.4)]],
pre(){sala();guard(1);capPuerta()},
dib(t){const d=sala(),ab=ease((t-.5)/9)*.34,ca=t<6.4,la=ca?.5+.5*Math.sin(t*5):.3,gx=424,gy=244;
f.drawImage(d.im,0,0);puertaD(d,ab);latido(d,t,1-ab);guardian(GX,d.suelo-4,1,[0,0,0]);
pisa(f,capPuerta(),440,266,{so:.4,fl:1});llave(gx,gy,3.4,ca?t*.6:3.84,.4+.6*la);
f.fillStyle=`rgba(255,255,255,${ab*.5})`;f.fillRect(0,0,FW,FH);
luz(.46-ab*.5,[{x:320,y:128,r:300+ab*300,f:.9},{x:gx,y:gy,r:60,col:`rgba(${ORO},.5)`,a:.3*la,f:.5}])}});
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
suma(()=>{halo(cx-6,cy+8,44*fl,`rgba(${AZU},${.8*fl})`);for(let i=0;i<6;i++){const a=h2((t*11)|0,i)*6.283,r0=10,r1=24+h2((t*11)|0,i+9)*30*fl;f.strokeStyle=`rgba(190,214,255,${.7*fl})`;f.lineWidth=.67;f.beginPath();f.moveTo(cx-6+Math.cos(a)*r0,cy+8+Math.sin(a)*r0);f.lineTo(cx-6+Math.cos(a)*r1,cy+8+Math.sin(a)*r1);f.stroke()}f.fillStyle=`rgba(230,240,255,${fl})`;f.fillRect(sn(cx-8),sn(cy+6),4,4)});
luz(.5,[{x:cx,y:cy,r:230,col:`rgba(${AZU},.45)`,a:.3*fl}])}});
PL.push({n:'E2 P04 · ¿Y ahora qué?',dur:8,amb:'amb_blanco',musica:0,mudo:[0,9],voz:[['e2_trip_'+(fem?'f':'m'),2.5,'tripA',{d:2.6}]],ton:[[0,()=>blanco(0,8.4)]],
pre(){sala();nec('capM',()=>fg('cap',6));nec('triAG',()=>fg('triA',5));nec('triBG',()=>fg('triB',5))},
dib(t){const d=sala(),pa=ease((t-1.2)/.9),mi=t>5.4,gx=462,gy=196;f.fillStyle='#0a0910';f.fillRect(0,0,FW,FH);f.save();f.globalAlpha=.36;f.drawImage(d.im,-180,0);f.restore();
suma(()=>{halo(700,130,520,'rgba(255,255,255,.75)');halo(640,130,260,'rgba(255,255,255,.4)')});
pisa(f,A.triBG[0],92,286,{so:0});pisa(f,A.triAG[pa>0&&pa<1?paso(t,5):0],200+pa*26,292,{so:0});pisa(f,A.capM[0],388,304,{so:0});
llave(gx,gy+(mi?0:Math.sin(t)*.6),8,3.84,.55);
f.fillStyle='rgba(255,255,255,.1)';f.fillRect(0,0,FW,FH);luz(.36,[{x:560,y:130,r:460,f:.95,col:'rgba(255,255,255,.4)',a:.22},{x:gx,y:gy,r:70,col:`rgba(${ORO},.5)`,a:.3,f:.4}])}});
return PL}
const TEX=fem=>({e1_narr1:'With all three fragments, the chart stops being a map.',e1_narr2:'The three lights merge into one, golden, and point beyond the leviathans’ graveyard. The key is whole.',
e1_narr3:'And it sings so loud the whole Frontier can hear it.',e1_narr4:'In the chart, the Reflection pulses calmly: the crystals of the Veil are with you.',
e1_trip_m:'Captain, a friendly signal: the colonists we got out of the Fallen Colonies. They’re waiting for us in the Antechamber.',e1_trip_f:'Captain, a friendly signal: the colonists we got out of the Fallen Colonies. They’re waiting for us in the Antechamber.',
e1_hask1:'Admiral Hask speaking. I knew you’d come. Hand me the key and nobody else will have to die for it.',e1_hask2:'Thank you for the colonists you handed over, '+(fem?'Captain':'Captain')+'. They were very useful. Now hand me the key.',
e1_cap:'Not a chance. All hands to stations: we’re going into the Antechamber.',
e2_narr1:'The colossus kneels. The three gems on its chest go dark, and behind it the door begins to open.',e2_narr2:'A white light comes through the crack, with no shape and no end. The chart stops singing.',
e2_narrV:'The glyphs on the frame all light up at once at the sight of Varo. From the light comes a voice with no mouth.',e2_guar:'…Again.',e2_varo:'Again. I know.',
e2_zhe:'The chart has gone quiet. For once, I’m the one who speaks first.',e2_arc:'You broke what we kept to get this far. Now we shall see what you do with what it keeps.',
e2_trip_m:'What now, Captain?',e2_trip_f:'What now, Captain?'});
const QU={hask:['Admiral Hask · hologram','#c9a227'],guar:['The Guardian','#e0b84a'],arch:['The Archivist','#b8a8e8'],com:['The Buyer','#c8a04a']};
CINE.E={comunesE,GUARD_GX,GUARD_W,GUARD_H,GUARD_MANO,haskLuz,arcaDec,salaDec,hojaDec,camarote,GUARD,HASK,CAR3,CARO,CARG,PU,ORO,VER,AZU,CIA,TRES,TEX,QU};
Object.assign(CINE.PELIS,{e1:K=>({planos:planosE1(K),textos:TEX(K.fem),quien:QU,amb:null,ambC:'amb_puente',mus:'arca'}),e2:K=>({planos:planosE2(K),textos:TEX(K.fem),quien:QU,amb:null,ambC:'amb_arca'})});
if(typeof CAMP_DATOS!=='undefined'&&CAMP_DATOS.arca)Object.assign(CAMP_DATOS.arca,{cineInicio:'e1',cineFinal:'e2'});
})();
;
(()=>{
const{FW,FH,cl,lerp,ease,h2,ruido,fbm,figura,tinte,figTinte,sn,pisa}=CINE,{puente,comunes}=CINE.X,{comunesE,arcaDec,salaDec,hojaDec,camarote,CAR3,CARO,CARG,PU,ORO,VER,AZU,CIA,TRES,GUARD_GX:GX,GUARD_MANO}=CINE.E;
const BLA='255,255,255';
function piezasFin(K){const{f,A,nec,fg,suma,halo}=K;
const sala=()=>{nec('hoja',hojaDec);return nec('sala',salaDec)};
const baliza=(x,y,s,t,o={})=>{const R=(dx,dy,w,h,c)=>{f.fillStyle=c;f.fillRect(sn(x+dx*s),sn(y+dy*s),w*s,h*s)},on=o.luz??(((t*1.1)%1)<.22?1:0);
R(-9,-14,18,29,'#0b0a10');R(-8,-13,16,27,'#5a6470');R(-8,-13,4,27,'#7c8794');R(4,-13,4,27,'#3e4650');R(-8,-13,16,2,'#8a96a6');R(-8,-3,16,1.4,'#2a3038');R(-8,8,16,1.4,'#2a3038');
R(-5,-1,10,7,'#0b0a10');R(-4,0,8,5,'#3a2c18');R(-3,1,2.6,3,'#d8ccb0');R(.4,1,2.6,3,'#d8ccb0');R(-.2,1,.5,3,'#6b4a30');
R(-10,14,5,4,'#2a3038');R(5,14,5,4,'#2a3038');R(-.7,-22,1.4,8,'#0b0a10');R(-2,-25,4,4,'#0b0a10');R(-1.2,-24.2,2.4,2.4,on?'#ffd86a':'#6a4a14');
if(on)suma(()=>halo(x,y-23*s,16*s,`rgba(255,200,90,.8)`))};
return{sala,baliza}}
function planosE3(K){const{f,A,nec,fg,luz,cono,suma,halo,estrellas,motas,paso,gema,motivo,golpe,nota,sacudir}=K,{nave,tobArr,ventanal,dotacion,tinta}=comunes(K),{blanco,puertaD,enciende,guardian,guard,llave}=comunesE(K),{sala,baliza}=piezasFin(K),PL=[];
const luzV=(x,y,w,h,t)=>{f.fillStyle='#e8e6f0';f.fillRect(x,y,w,h);suma(()=>halo(x+w/2,y+h/2,230+Math.sin(t)*8,'rgba(255,255,255,.8)'))};
PL.push({n:'E3 P01 · La baliza',dur:8.4,amb:'amb_puente',musica:0,mudo:[0,9],son:[[2.7,'click'],[4.1,'puertaLejos']],ton:[[0,()=>blanco(0,8.6)],[4.6,()=>{for(let i=0;i<5;i++)nota(1320,i*.9,.12,.03,'sine')}]],
pre(){const d=nec('puente',puente);for(const n of['cap','triA','triB'])fg(n,d.k);sala();guard(2)},
dib(t){if(t<4.3){const d=A.puente,cx=d.carta[0],by=d.carta[1]-8,me=ease((t-1)/1.2),ci=t>2.7;
ventanal(d,(x,y,w,h)=>luzV(x,y,w,h,t));f.drawImage(d.im,0,0);dotacion(d,{sentado:0,cx:44});
baliza(cx,by-10,1,t,{luz:ci?undefined:0});
if(!ci){const x=lerp(cx-34,cx-4,me),y=lerp(by-24,by-12,me);f.fillStyle='#0b0a10';f.fillRect(sn(x-.67),sn(y-.67),9.34,7.34);f.fillStyle='#6b4a30';f.fillRect(sn(x),sn(y),8,6);f.fillStyle='#b8923a';f.fillRect(sn(x+3.34),sn(y),1.34,6)}
tinta('rgb(240,240,255)',.3);luz(.3,[{x:320,y:110,r:360,f:.95,col:'rgba(255,255,255,.4)',a:.3}])}
else{const d=sala(),u=t-4.3,y=lerp(-30,150,ease(u/3.4))+Math.sin(u*1.2)*2;f.drawImage(d.im,0,0);puertaD(d,1);enciende(d.glifos,i=>.3);guardian(GX,d.suelo-4,2,[0,0,0]);
baliza(300+Math.sin(u*.5)*3,y,1.34,t);f.fillStyle='rgba(255,255,255,.2)';f.fillRect(0,0,FW,FH);luz(.2,[{x:320,y:128,r:460,f:.95}])}}});
PL.push({n:'E3 P02 · La tripulación',dur:8.4,amb:'amb_puente',musica:1,
pre(){const d=nec('puente',puente);for(const n of['cap','triA','triB'])fg(n,d.k);nec('triAP',()=>fg('triA',8));nec('triBP',()=>fg('triB',8))},
dib(t){const d=A.puente,fondo=()=>{f.fillStyle='#0a0a12';f.fillRect(0,0,FW,FH);f.save();f.globalAlpha=.4;f.drawImage(d.im,-30,-30);f.restore();suma(()=>halo(320,60,330,'rgba(255,255,255,.3)'))};
if(t<2.7){fondo();pisa(f,A.triAP[0],300,338+Math.max(0,Math.sin((t-1)*4.2))*(t>1&&t<2.5?5:0),{so:0});luz(.34,[{x:320,y:110,r:300,f:.9,col:'rgba(255,255,255,.4)',a:.24}])}
else if(t<5.4){const u=t-2.7,h=u>1&&u<1.8?Math.sin((u-1)/.8*3.1416)*5:0;fondo();pisa(f,A.triBP[0],330,338-h,{so:0,fl:1});luz(.34,[{x:320,y:110,r:300,f:.9,col:'rgba(255,255,255,.4)',a:.24}])}
else{const u=t-5.4;ventanal(d,(x,y,w,h)=>luzV(x,y,w,h,t));f.drawImage(d.im,0,0);dotacion(d,{sentado:ease((u-.4)/1)});tinta('rgb(240,240,255)',.3);luz(.3,[{x:320,y:110,r:360,f:.95,col:'rgba(255,255,255,.4)',a:.3}])}}});
PL.push({n:'E3 P03 · Hacia la luz',dur:14,musica:1,son:[[.2,'nave'],[9.5,'fx_luz_blanca',.7]],ton:[[.3,()=>{nota(98,0,13,.06,'sawtooth');nota(147,0,11,.03,'sine')}]],
pre(){sala();guard(2);nave(74,'arr')},
dib(t){const d=sala(),nv=nave(74,'arr'),k=ease(t/12.6),s=lerp(1.1,.26,k),X=320,Y=lerp(300,138,k),w=nv.width*s,h=nv.height*s,cr=k*k;
f.drawImage(d.im,0,0);puertaD(d,1,1+cr*.8);enciende(d.glifos,i=>.3+.2*Math.sin(t*1.4+i));guardian(GX,d.suelo-4,2,[0,0,0]);
tobArr(X,Y+h-2*s,w*.5,t,.9*s);f.drawImage(nv,sn(X-w/2),sn(Y),w,h);
suma(()=>halo(320,128,120+cr*460,`rgba(255,255,255,${.3+.5*cr})`));f.fillStyle=`rgba(255,255,255,${.16+.4*cr})`;f.fillRect(0,0,FW,FH);luz(.2*(1-cr),[{x:320,y:128,r:460,f:.95}])}});
PL.push({n:'E3 P04 · El umbral',dur:8.4,amb:'amb_blanco',musica:1,mudo:[5.5,9],son:[[1.6,'fx_gema_apaga',.6]],ton:[[0,()=>{blanco(0,8.6,.014);nota(1568,2,6.6,.012,'sine');nota(2093,4,4.6,.014,'sine')}]],
pre(){nec('puente',puente);nec('capP',()=>fg('cap',8))},
dib(t){const C=A.capP[0],su=ease(t/7.4),gx=430,gy=176,de=ease((t-1.6)/4.6);f.fillStyle='#16161e';f.fillRect(0,0,FW,FH);f.save();f.globalAlpha=.3;f.drawImage(A.puente.im,-30,-30);f.restore();
pisa(f,C,300,338,{so:0});
if(de<1){f.save();f.globalAlpha=1-de;llave(gx,gy,10,t*.4,1-de);f.restore()}
suma(()=>{for(let i=0;i<70;i++){const u=(t*.22+h2(i,1))%1,a=de*(1-u)*(t<7.4?1:0),x=gx+(h2(i,2)-.5)*30+Math.sin(u*6+i)*10*u,y=gy+(h2(i,3)-.5)*30-u*120;if(a<=0)continue;f.fillStyle=`rgba(${ORO},${a})`;f.fillRect(sn(x),sn(y),h2(i,4)>.7?1.34:.67,h2(i,4)>.7?1.34:.67)}});
const yl=lerp(FH+40,-120,su),g=f.createLinearGradient(0,yl,0,yl+160);g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(1,'rgba(255,255,255,.92)');f.fillStyle=g;f.fillRect(0,yl,FW,160);f.fillStyle='rgba(255,255,255,.92)';f.fillRect(0,yl+160,FW,FH);
f.fillStyle=`rgba(255,255,255,${su*.3})`;f.fillRect(0,0,FW,FH);luz(.3*(1-su),[{x:300,y:140,r:260,f:.9}])}});
PL.push({n:'E3 P05 · Blanco',dur:10.4,amb:'amb_blanco',musica:0,mudo:[0,20],sinFundido:1,sinSalida:1,ton:[[8.2,()=>motivo(.03)]],
pre(){nec('naveSil',()=>tinte(nave(74,'arr'),'#16141c',.9))},
dib(t){const nv=A.naveSil,k=ease(t/3.2),s=lerp(.26,.05,k),w=nv.width*s*(1-k*.7),h=nv.height*s,a=1-ease((t-1.4)/1.8);f.fillStyle='#ffffff';f.fillRect(0,0,FW,FH);
if(a>0){f.save();f.globalAlpha=a*.8;f.drawImage(nv,sn(320-w/2),sn(lerp(138,126,k)),Math.max(.67,w),h);f.restore()}}});
return PL}
function planosE4(K){const{f,A,nec,fg,luz,cono,suma,halo,estrellas,motas,paso,pasos,gema,motivo,golpe,nota,sacudir}=K,{nave,tobera,cielo}=comunes(K),{tim,campana,blanco,arca,flota,puertaD,enciende,guardian,guard,capMano,capPuerta,llave}=comunesE(K),{sala}=piezasFin(K),PL=[];
const HU=[404,226];
const hueco=(a=0)=>{f.fillStyle='#050408';f.beginPath();f.moveTo(HU[0],HU[1]-7);f.lineTo(HU[0]+4,HU[1]);f.lineTo(HU[0],HU[1]+8);f.lineTo(HU[0]-4,HU[1]);f.fill();f.strokeStyle=`rgba(${ORO},${.5+.5*a})`;f.lineWidth=.67;f.stroke()};
PL.push({n:'E4 P01 · La llave',dur:8.4,musica:0,mudo:[0,9],son:[[6.3,'fx_llave',.9],[6.5,'golpeMetal']],ton:[[0,()=>blanco(0,6.6)],[6.5,()=>{nota(62,0,2,.2,'sine');nota(1760,0,.5,.04,'sine')}]],
pre(){sala();guard(2);capPuerta(0);capPuerta(1)},
dib(t){const d=sala(),anda=t<3.2,X=lerp(470,428,ease(t/3.2)),su=ease((t-3.4)/1.1),C=capPuerta(su>.3?1:0),en=ease((t-6.3)/.25),gx=lerp(X-16,lerp(HU[0]+4,HU[0],en),su),gy=lerp(245,HU[1],su),la=.5+.5*Math.sin(t*3);
f.drawImage(d.im,0,0);puertaD(d,1);enciende(d.glifos,i=>.3+.2*Math.sin(t*1.4+i));guardian(GX,d.suelo-4,2,[0,0,0]);hueco(su);
pisa(f,C,X,266,{so:.4,fl:1});if(anda)pasos(t,.5,.3);
llave(gx,gy,3.4,en>=1?3.84:t*.5,.5+.3*la);if(en>0&&en<1)suma(()=>halo(HU[0],HU[1],60*en,'rgba(255,246,208,.9)'));
f.fillStyle='rgba(255,255,255,.18)';f.fillRect(0,0,FW,FH);luz(.24,[{x:320,y:128,r:460,f:.95}])}});
PL.push({n:'E4 P02 · Las hojas se cierran',dur:12.4,musica:0,mudo:[0,13],son:[[1,'puertaLejos'],[6.1,'fx_puerta'],[9.6,'golpeMetal']],ton:[[1,()=>{nota(41,0,8.6,.12,'sawtooth');nota(55,0,8.6,.07,'triangle')}],[9.6,()=>{campana(0,.16);golpe(.4)}]],
pre(){sala();guard(0);guard(4);capPuerta(1)},
dib(t){const d=sala(),ab=1-ease((t-1)/8.6),ce=t>9.6,emp=t>1.2&&t<11,xE=320-PU[2]/2*ab-5-GUARD_MANO,gxG=t<1.2?lerp(GX,xE,ease((t-.6)/.6)):lerp(xE,214,ease((t-11)/1.2)),os=ease((t-9.6)/2.2);if(t>9.6&&t<10.2)sacudir(.16);
f.drawImage(d.im,0,0);puertaD(d,ab);enciende(d.glifos,i=>ce?.4*(1-os):.3+.5*Math.max(0,Math.sin(t*(2+t*.9)+i)));enciende(d.marco,i=>ce?0:.4*Math.max(0,Math.sin(t*(2+t*.9)+i*.5)));
guardian(gxG,d.suelo-4,t<.6?2:emp?4:0,[0,0,0]);
f.fillStyle='#050408';f.fillRect(400,219,8,16);llave(404,226,3.4,3.84,.6);
if(!ce)suma(()=>{f.fillStyle=`rgba(255,246,220,${.16+.12*(1-ab)})`;f.beginPath();f.moveTo(316,d.yS);f.lineTo(324,d.yS);f.lineTo(470,272);f.lineTo(392,272);f.fill()});
pisa(f,capPuerta(1),428,266,{so:.4,fl:1});
f.fillStyle=`rgba(255,255,255,${.18*ab})`;f.fillRect(0,0,FW,FH);luz(.24+.2*(1-ab)+.26*os,[{x:320,y:128,r:460-(1-ab)*160,f:.95},{x:424,y:238,r:92,f:.96*(1-os*.5),col:'rgba(255,240,200,.5)',a:.2}])}});
PL.push({n:'E4 P03 · Las tres gemas',dur:10.6,musica:0,mudo:[0,11],son:[[3.4,'click'],[3.4,'fx_gema_apaga',.8],[5,'click'],[5,'fx_gema_apaga',.8],[6.6,'click'],[6.6,'fx_gema_apaga',.9]],ton:[[1.5,()=>motivo(.05)],[3.4,()=>tim[0](293.66,0,.07,1.6)],[5,()=>tim[1](369.99,0,.07,1.6)],[6.6,()=>tim[2](440,0,.07,2)]],
pre(){sala()},
dib(t){const d=sala(),cx=320,cy=134,T=[3.4,5,6.6],on=T.map(a=>1-ease((t-a)/.4)),tres=t>1.5,sa=ease((t-8.4)/1.6),X=cx+sa*120,Y=cy+sa*90,rad=lerp(50,34,sa);
const car=!tres?CARO:{0:'a',1:'n',3:'a',6:'n',2:on[0]>.5?'v':'a',4:on[1]>.5?'b':'a',5:on[2]>.5?'f':'a'};
f.fillStyle='#07060b';f.fillRect(0,0,FW,FH);f.save();f.globalAlpha=.34;f.drawImage(d.im,-130,-20);f.restore();
if(sa>0){f.fillStyle='#030305';f.beginPath();f.moveTo(cx,cy-68);f.lineTo(cx+38,cy+4);f.lineTo(cx,cy+88);f.lineTo(cx-38,cy+4);f.fill();f.strokeStyle='#4a3810';f.lineWidth=1.34;f.stroke()}
suma(()=>{if(!tres)halo(cx,cy,150,`rgba(${ORO},.4)`);else TRES.forEach((c,i)=>{if(on[i]>0)halo(cx+(i-1)*26,cy,90,`rgba(${c},${.3*on[i]})`)});const fl=1-cl(Math.abs(t-1.5)/.3);if(fl>0)halo(cx,cy,220,`rgba(255,246,208,${.6*fl})`)});
gema(f,X,Y,rad,lerp(-.72,-2.02,ease((t-3.6)/3)),{grietas:tres?.6:.22,rojaOn:0,caras:car});
const br=tres?Math.max(...on):1;luz(.5+.24*(1-br),[{x:cx,y:cy,r:230,col:`rgba(${ORO},.4)`,a:.3*(tres?0:1),f:.5+.5*br}])}});
PL.push({n:'E4 P04 · El Guardián',dur:8.6,musica:0,mudo:[0,9],son:[[5.9,'fx_guardian',.9],[6,'golpeMetal']],ton:[[0,()=>campana(0,.03)],[6,()=>golpe(.3)]],
pre(){sala();guard(0);guard(3);guard(2);capMano()},
dib(t){const d=sala(),rev=t>1.6&&t<4,sen=t>6,X=lerp(214,320,ease((t-4.2)/1.7)),ap=ease((t-5)/3.2);if(t>6&&t<6.4)sacudir(.08);
f.drawImage(d.im,0,0);puertaD(d,0);enciende(d.glifos,i=>.4*cl(1-ap*1.6+(i%7)/7*.6));
guardian(X,d.suelo-4,sen?2:rev?3:0,[0,0,0]);pisa(f,capMano(),430,266,{so:.4,fl:1});gema(f,414,244,3.4,3.84,{grietas:.6,rojaOn:0,caras:CARG});
luz(.46+.34*ap,[{x:320,y:120,r:300,f:.8*(1-ap*.6)},{x:430,y:244,r:60,f:.4}])}});
PL.push({n:'E4 P05 · Negro',dur:12.4,amb:'amb_espacio',musica:0,mudo:[0,13],son:[[.3,'fx_anillos_paran']],ton:[[.2,()=>campana(0,.07)]],
pre(){nec('arca',arcaDec);(CINE.cieloLugar('kessa'),nec('bgEsp',()=>fondo('espacio')));nave(22)},
dib(t){const nv=nave(22),tt=t<7?t-t*t/14:3.5,X=230-t*15,Y=206+Math.sin(t*.6)*1.5,os=ease((t-5)/5.4);f.fillStyle='#020205';f.fillRect(0,0,FW,FH);f.save();f.beginPath();f.rect(0,0,230,FH);f.clip();estrellas(t,.1,0,0,230,FH,80);f.restore();
arca(t,{tt,oro:1-ease((t-2)/4.4)});
if(os>0){const g=f.createRadialGradient(412,139,10,412,139,300);g.addColorStop(0,`rgba(2,2,5,${os})`);g.addColorStop(.75,`rgba(2,2,5,${os})`);g.addColorStop(1,'rgba(2,2,5,0)');f.fillStyle=g;f.fillRect(100,0,FW,FH)}
f.save();f.translate(sn(X),sn(Y));f.scale(-1,1);suma(()=>{f.fillStyle='rgba(120,200,255,.6)';f.fillRect(-8,nv.height/2-.67,8,1.34);halo(-4,nv.height/2,10,'rgba(90,170,255,.5)')});f.drawImage(nv,0,0);f.restore();
luz(.12,[{x:320,y:140,r:500,f:.9}]);const ng=ease((t-10.2)/2);if(ng>0){f.fillStyle=`rgba(0,0,0,${ng})`;f.fillRect(0,0,FW,FH)}}});
return PL}
function planosE5(K,final){const{f,A,nec,fg,luz,cono,suma,halo,estrellas,motas,gema,motivo,golpe,nota,cap,fem,MANGA,PIEL}=K,{tinta,letras}=comunes(K),{V,dosNotas,puertaD,comprador}=comunesE(K),{sala,baliza}=piezasFin(K),PL=[],cruza=(final||V.final)==='cruzar';
const txtD=(typeof EPILOGOS!=='undefined'&&EPILOGOS[cap]||[])[V.arco-1]||'',muda=cap==='zhe'&&!V.zheVoz&&V.arco>0,T1=cruza?6.6:10.6;
const letra=([x,y,w,h],k,n=7,col='#2a2018')=>{let pl=[x,y];f.fillStyle=col;for(let r=0;r<n;r++){const yy=y+6+r*(h-8)/n,fin=r===n-1?.55:.86+h2(r,5)*.12,kk=cl(k*n-r);if(kk<=0)break;const lim=x+4+(w-8)*fin*kk;
for(let X=x+4;X<lim;X+=1.34){const g=h2(X|0,r),pal=ruido(X*.21+r*7,r)>.26;if(!pal)continue;f.fillRect(sn(X),sn(yy+Math.sin(X*.9+r)*1.1+(g>.8?-1.6:0)),1.34,g>.86?2.6:.9)}pl=[lim,yy]}return pl};
const pizarra=(x,y,w,h,k)=>{f.fillStyle='#0b0a10';f.fillRect(x-3,y-3,w+6,h+6);f.fillStyle='#6b4a30';f.fillRect(x-2,y-2,w+4,h+4);f.fillStyle='#22282c';f.fillRect(x,y,w,h);f.font='11px "Jersey 10"';f.textAlign='left';f.fillStyle='#dfe4e8';
const pal=txtD.split(' ');let lin='',yy=y+14,n=0;const tot=txtD.length,hasta=Math.floor(tot*k);for(const p of pal){if(f.measureText(lin+' '+p).width>w-12){f.fillText(lin.slice(0,Math.max(0,hasta-n)),x+6,yy);n+=lin.length+1;lin=p;yy+=12}else lin+=(lin?' ':'')+p}f.fillText(lin.slice(0,Math.max(0,hasta-n)),x+6,yy)};
const pluma=T0=>[[T0,()=>{for(let i=0;i<26;i++)nota(2200+h2(i,1)*2200,i*.31+h2(i,2)*.1,.05,.01,'sawtooth')}]];
const vozD=muda?[]:V.arco?[['e5_cap'+'AB'[V.arco-1],T1,'cap',{d:8}]]:[['e5_narrG',T1,'voz',{d:7}]];
PL.push(cruza?{n:'E5 P01 · El diario (ante la puerta)',dur:T1+9,amb:'amb_blanco',musica:0,sinFundido:1,voz:[['e5_narrC',1.4,'voz',{d:5}],...vozD],ton:pluma(T1),
pre(){sala()},
dib(t){const d=sala(),k=cl((t-T1)/7.4),PG=[352,44,226,176],en=ease((t-.4)/1.6),bx=196+Math.sin(t*.4)*4,by=132+Math.sin(t*.7)*3;
f.drawImage(d.im,0,0);puertaD(d,1,1.6);f.fillStyle='rgba(255,255,255,.6)';f.fillRect(0,0,FW,FH);
baliza(bx,by,3.34,t);
const pa=ease((t-2.6)/1);if(pa>0){f.save();f.globalAlpha=pa;f.fillStyle='rgba(20,18,26,.25)';f.fillRect(PG[0]+4,PG[1]+5,PG[2],PG[3]);f.fillStyle='#0b0a10';f.fillRect(PG[0]-1.34,PG[1]-1.34,PG[2]+2.67,PG[3]+2.67);f.fillStyle='#e4d8bc';f.fillRect(...PG);f.fillStyle='#d2c4a4';f.fillRect(PG[0],PG[1]+PG[3]-8,PG[2],8);f.fillStyle='#c8b890';f.fillRect(PG[0],PG[1],5,PG[3]);
f.font='8px Silkscreen';f.textAlign='left';f.fillStyle='#8a7858';f.fillText('SHIP’S LOG · LAST ENTRY',PG[0]+12,PG[1]+14);
if(muda)pizarra(PG[0]+14,PG[1]+26,PG[2]-28,PG[3]-40,k);else letra([PG[0]+8,PG[1]+22,PG[2]-16,PG[3]-30],k);f.restore()}
luz(.06,[{x:320,y:140,r:500,f:.9}]);const bl=1-en;if(bl>0){f.fillStyle=`rgba(255,255,255,${bl})`;f.fillRect(0,0,FW,FH)}}}
:{n:'E5 P01 · El diario (días después)',dur:T1+9,amb:'amb_puente',musica:0,voz:[['e5_narrS',1,'voz',{d:9}],...vozD],ton:pluma(T1),
pre(){nec('camarote',camarote)},
dib(t){const d=A.camarote,k=cl((t-T1)/7.4),fl=.5+.5*Math.sin(t*9)*.3+Math.sin(t*23)*.1,[ox,oy,or]=d.oj;
f.save();f.beginPath();f.arc(ox,oy,or,0,6.283);f.clip();f.fillStyle='#04050b';f.fillRect(ox-or,oy-or,or*2,or*2);estrellas(t,.4,ox-or,oy-or,or*2,or*2,60);f.restore();f.drawImage(d.im,0,0);
letra(d.pag0,1,6,'#3a2e22');const pl=muda?[0,0]:letra(d.pag,k,6);
if(muda)pizarra(470,196,150,74,k);
f.fillStyle='rgba(4,3,9,.5)';f.beginPath();f.ellipse(d.carta[0]+3,d.carta[1]+17,13,4,0,0,6.283);f.fill();gema(f,d.carta[0],d.carta[1],9,.4,{grietas:.6,rojaOn:0,caras:CARG});
if(!muda&&t>T1-.6&&k<1){const[hx,hy]=pl;f.strokeStyle='#0b0a10';f.lineWidth=3;f.beginPath();f.moveTo(hx,hy);f.lineTo(hx+16,hy-26);f.stroke();f.strokeStyle='#e8e0d0';f.lineWidth=1.6;f.beginPath();f.moveTo(hx,hy);f.lineTo(hx+16,hy-26);f.stroke();
const pol=(c,p)=>{f.fillStyle=c;f.beginPath();f.moveTo(hx+p[0],hy+p[1]);for(let i=2;i<p.length;i+=2)f.lineTo(hx+p[i],hy+p[i+1]);f.fill()};
pol('#0b0a10',[13,-3,34,-9,130,34,130,74,96,74,10,16]);pol(MANGA,[15,-1,33,-7,130,37,130,72,97,72,13,15]);pol('rgba(4,3,9,.3)',[13,15,97,72,130,72,130,60,20,8]);pol('#e0b84a',[15,-1,19,-2.4,17,14.6,13,15]);
f.fillStyle='#0b0a10';f.fillRect(sn(hx+1.6),sn(hy-5),15,15);f.fillStyle=PIEL;f.fillRect(sn(hx+3),sn(hy-3.67),12.34,12.34);f.fillStyle='rgba(4,3,9,.25)';f.fillRect(sn(hx+3),sn(hy+4.67),12.34,4);f.fillStyle='#0b0a10';f.fillRect(sn(hx+3),sn(hy+.34),8,1)}
suma(()=>{halo(150,150,60+fl*8,'rgba(255,180,90,.5)');halo(150,150,16,'rgba(255,230,170,.9)')});f.fillStyle='#0b0a10';f.fillRect(142,128,16,4);f.fillRect(144,164,12,5);f.fillRect(141,132,2,32);f.fillRect(157,132,2,32);
luz(.34,[{x:150,y:150,r:330+fl*14,col:'rgba(255,180,90,.5)',a:.3,f:.95},{x:ox,y:oy,r:80,f:.4}])}});
PL.push({n:'E5 P02 · El Comprador',dur:22.4,amb:null,musica:0,mudo:[0,23],voz:[['e5_narr3',1.6,'voz',{d:6}],['e5_com_'+(fem?'f':'m'),8.6,'com',{d:8}],['e5_narr4',17.6,'voz',{d:4.4}]],son:[[.9,'click'],[.9,'fx_radio',.4],[17,'click'],[17,'fx_holo_off',.6]],ton:[[1.2,()=>dosNotas()]],
pre(){if(cruza)sala();else nec('camarote',camarote)},
dib(t){const en=ease((t-.9)/.6),ap=t>17,fu=1-ease((t-17)/.25),oj=ease((t-1.8)/.8)*(1-ease((t-18)/.9)),z=1+ease(t/20)*.1,PX=[196,40,248,172],cx=FW/2,cy=PX[1]+PX[3]/2;
if(cruza){const d=sala();f.drawImage(d.im,0,0);puertaD(d,1,1.6);f.fillStyle='rgba(255,255,255,.72)';f.fillRect(0,0,FW,FH)}
else{f.fillStyle='#07060b';f.fillRect(0,0,FW,FH);f.save();f.globalAlpha=.3;f.drawImage(A.camarote.im,0,0);f.restore()}
f.save();f.translate(cx,cy);f.scale(z,z);f.translate(-cx,-cy);
f.fillStyle='#0b0a10';f.fillRect(PX[0]-14,PX[1]-14,PX[2]+28,PX[3]+44);f.fillStyle='#2a3038';f.fillRect(PX[0]-12,PX[1]-12,PX[2]+24,PX[3]+40);f.fillStyle='#3e4650';f.fillRect(PX[0]-12,PX[1]-12,PX[2]+24,2);f.fillStyle='#0b0a10';f.fillRect(PX[0]-2,PX[1]-2,PX[2]+4,PX[3]+4);
for(let i=0;i<4;i++){f.fillStyle='#161b24';f.fillRect(PX[0]+8+i*22,PX[1]+PX[3]+10,16,8)}f.fillStyle=en>0&&!ap?'#ffd86a':'#4a3810';f.fillRect(PX[0]+PX[2]-14,PX[1]+PX[3]+11,6,6);if(en>0&&!ap)suma(()=>halo(PX[0]+PX[2]-11,PX[1]+PX[3]+14,16,`rgba(${ORO},.6)`));
f.save();f.beginPath();f.rect(...PX);f.clip();f.fillStyle='#020203';f.fillRect(...PX);
if(en>0&&fu>0){f.save();f.translate(0,cy);f.scale(1,Math.max(.02,fu*en));f.translate(0,-cy);suma(()=>{f.fillStyle='rgba(30,34,52,.5)';f.fillRect(...PX)});comprador(cx,cy-22,.62,0,1);f.fillStyle='#07070b';f.fillRect(PX[0],PX[1]+PX[3]-22,PX[2],22);f.restore()}
comprador(cx,cy-22,.62,oj,0);
for(let y=PX[1];y<PX[1]+PX[3];y+=2.67){f.fillStyle='rgba(0,0,0,.22)';f.fillRect(PX[0],y,PX[2],.67)}if(t>.9&&t<1.3)for(let i=0;i<40;i++){f.fillStyle=`rgba(200,200,220,${h2(i,(t*40)|0)*.5})`;f.fillRect(PX[0]+h2(i,(t*30)|0)*PX[2],PX[1]+h2(i+9,(t*30)|0)*PX[3],6,.67)}
f.restore();f.restore();
if(!cruza)luz(.4,[{x:cx,y:cy,r:260,f:.9,col:'rgba(60,66,110,.4)',a:.24*en*fu}])}});
PL.push(cruza?{n:'E5 P03 · Cruzas la puerta',dur:10.4,amb:null,musica:1,tema:'titulo',son:[[1,'fx_golpe_titulo']],
dib(t){f.fillStyle='#ffffff';f.fillRect(0,0,FW,FH);letras('THROUGH THE DOOR',FW/2,128,44,t,1,'#1c1a22',.08);const a=ease((t-3.2)/1);f.globalAlpha=a;f.fillStyle='#a8842e';f.fillRect(FW/2-130,140,260,.67);f.font='14px "Jersey 10"';f.textAlign='center';f.fillStyle='#3a3442';f.fillText('Nobody will ever know what was on the other side. You will.',FW/2,160);f.globalAlpha=1}}
:{n:'E5 P03 · La puerta, sellada',dur:10.4,amb:null,musica:1,tema:'titulo',son:[[1,'fx_golpe_titulo']],
dib(t){f.fillStyle='#020203';f.fillRect(0,0,FW,FH);const a0=ease((t-.4)/1);f.save();f.globalAlpha=a0;gema(f,FW/2,64,14,t*.12,{grietas:.6,rojaOn:0,caras:CARG});f.restore();
letras('THE DOOR, SEALED',FW/2,140,44,t,1,'#a8842e',.08);const a=ease((t-3.4)/1);f.globalAlpha=a;f.fillStyle='#4a3810';f.fillRect(FW/2-130,152,260,.67);f.font='14px "Jersey 10"';f.textAlign='center';f.fillStyle='#8a7858';f.fillText('The chart no longer sings. What lies beyond is still waiting.',FW/2,172);f.globalAlpha=1}});
return PL}
const TEX5=K=>{const E=(typeof EPILOGOS!=='undefined'&&EPILOGOS[K.cap])||['',''],tr=K.fem?'Captain':'Captain';return{...CINE.E.TEX(K.fem),
e5_narrC:'The last entry in the ship’s log, written before the door, before entering the light:',e5_narrS:'The door closes with the sound of a bell. The chart grows cold in '+(K.fem?'the captain’s':'the captain’s')+' hand and no longer sings. Ship’s log, days later:',
e5_narrG:(K.fem?'The captain':'The captain')+' stands silent before the door. What came before the chart remains, for now, untold.',e5_capA:E[0],e5_capB:E[1],
e5_narr3:'The comm turns itself on. On the screen, a backlit silhouette and two points of golden light.',e5_narr4:'The comm shuts off. The two golden points take a moment to fade.',
e5_com_m:'Good work, Captain. I stood before that door too, a long time ago. Someday I’ll tell you what I chose.',e5_com_f:'Good work, Captain. I stood before that door too, a long time ago. Someday I’ll tell you what I chose.'}};
const peli=(fn,ambC)=>K=>({planos:fn(K).map(p=>{if(/^E5/.test(p.n)&&p.tema===undefined)p.tema='cine_e5';return p}),textos:TEX5(K),quien:CINE.E.QU,amb:null,ambC});
Object.assign(CINE.PELIS,{e3:peli(K=>[...planosE3(K),...planosE5(K,'cruzar')],'amb_arca'),e4:peli(K=>[...planosE4(K),...planosE5(K,'sellar')],'amb_arca'),e5:peli(K=>planosE5(K),'amb_puente')});
})();
;
(()=>{
const{FW,FH,cl,lerp,ease,h2,sn}=CINE,{comunes}=CINE.X;
const FR={leviatan:['eco',5,'f','125,220,247',-2.02,'THE ELDER SINGS','The graveyard is only the threshold.'],enjambre:['zumbido',2,'v','125,255,154',-.72,'THE HIVE FALLS SILENT','But there’s another one singing.'],velo:['reflejo',4,'b','110,160,255',-1.4,'THE VEIL HAS SPOKEN','Now you know what you carry.']};
const CARA={zumbido:[2,'v'],reflejo:[4,'b'],eco:[5,'f']};
function planosF4(K){const{f,suma,halo,cono,gema,motivo,golpe,nota,opc}=K,{letras}=comunes(K),o=opc||{},Pp=typeof P!=='undefined'?P:null,camp=FR[o.camp]?o.camp:(Pp&&FR[Pp.campana]?Pp.campana:'leviatan'),[frag,cara,pal,rgb,A0,T0,F0]=FR[camp],PL=[];
const frio=camp==='velo'&&(o.velo??(Pp&&Pp.finalVelo))!=='calido',tit=frio?'THE ARCHIVE, IN THE DARK':T0,fra=frio?'Now you know what you carry. You don’t know what you’ve broken.':F0;
const otros=['eco','zumbido','reflejo'].filter(x=>x!==frag),ya=new Set(o.luces?otros.slice(0,o.luces-1):((typeof LEG!=='undefined'&&LEG.fragmentos)||[]).filter(x=>x!==frag)),n=ya.size+1;
const caras=on=>{const c={0:'a',1:'n',3:'a',6:'n',2:'a',4:'a',5:'a'};for(const k of ya)c[CARA[k][0]]=CARA[k][1];if(on)c[cara]=pal;return c};
const timbre=(at=0)=>{const fr=frag==='eco'?[110,146.8,220]:frag==='zumbido'?[146.8,196,293.7]:[1318.5,1760,2637];fr.forEach((q,i)=>{nota(q,at+i*.18,2.4,frag==='reflejo'?.05:.07,frag==='zumbido'?'sawtooth':'sine');if(frag!=='reflejo')nota(q*2.005,at+i*.18,1.6,.02,'sine')})};
const cristal=(cx,cy,rad,t,on,br=1)=>{const la=.5+.5*Math.sin(t*2.2);suma(()=>{halo(cx,cy,rad*2.6,`rgba(120,160,200,.1)`);if(on>0)halo(cx,cy,rad*(2.6+la*.4),`rgba(${rgb},${.4*on*br})`)});gema(f,cx,cy,rad,A0+Math.sin(t*.35)*.16,{grietas:.8,rojaOn:0,caras:caras(on>.5)})};
const polvo=t=>{for(let i=0;i<40;i++){const x=(h2(i,1)*FW+t*3*(1+h2(i,2)))%FW,y=h2(i,3)*FH,b=.5+.5*Math.sin(t*1.4+i);f.fillStyle=`rgba(200,214,240,${.3*b})`;f.fillRect(sn(x),sn(y),.67,.67)}};
PL.push({n:'F4 P01 · El cristal',dur:6.2,musica:0,mudo:[0,7],son:[[2.3,'fx_fragmento']],ton:[[2.4,()=>timbre()],[2.5,()=>golpe(.16)]],
dib(t){const on=ease((t-2.4)/.9),fl=1-cl(Math.abs(t-2.5)/.35);f.fillStyle='#020204';f.fillRect(0,0,FW,FH);polvo(t);
if(on>0)suma(()=>{for(let i=0;i<10;i++){const a=i/10*6.283+t*.16;cono(320,139,a,.04,300,`rgba(${rgb},${.05*on})`)}if(fl>0)halo(320,139,220*fl,`rgba(255,255,255,${.5*fl})`)});
cristal(320,139,56,t,on)}});
PL.push({n:'F4 P02 · El título',dur:6.6,musica:0,mudo:[0,7],son:[[1.2,'fx_golpe_titulo',.7]],ton:[[.8,()=>motivo(.05)]],
dib(t){const cx=lerp(320,170,ease(t/1.4)),a=ease((t-3)/.8),b=ease((t-4)/.8);f.fillStyle='#020204';f.fillRect(0,0,FW,FH);polvo(t+6.2);cristal(cx,139,56,t+6.2,1);
letras(tit,430,122,frio?30:34,t,1.2,'#eaf2ff',.06);
f.globalAlpha=a;f.textAlign='center';f.fillStyle=`rgba(${rgb},.7)`;f.fillRect(318,132,224,.67);f.font='14px "Jersey 10"';f.fillStyle='#0b0a10';f.fillText(fra,430.67,150.67);f.fillStyle='#c8d4e6';f.fillText(fra,430,150);
f.globalAlpha=b;f.font='8px Silkscreen';f.fillStyle=`rgb(${rgb})`;f.fillText('THE CHART HOLDS ONE MORE LIGHT · '+n+' OF 3',430,178);
for(let i=0;i<3;i++){f.fillStyle=i<n?`rgb(${rgb})`:'#2a3040';f.fillRect(414+i*12,186,8,3)}f.globalAlpha=1}});
if(n>=3)PL.push({n:'F4 P03 · La tercera luz',dur:5.8,musica:0,mudo:[0,7],son:[[2,'fx_cristal',.5]],ton:[[.6,()=>{nota(146.8,0,3.4,.05,'sawtooth');nota(762,.3,3,.05,'sine');nota(113,.6,3.4,.08,'sine')}]],
dib(t){const k=ease((t-.6)/3),or=ease((t-2)/2.6),a=ease((t-2.6)/.8),A1=[-2.5,-1.571,-.64],cx=320,cy=150;f.fillStyle='#020204';f.fillRect(0,0,FW,FH);polvo(t+13);
suma(()=>{['125,255,154','110,160,255','125,220,247'].forEach((c,i)=>{const an=lerp(A1[i],-1.571+(i-1)*.3,k);cono(cx,cy-18,an,.05,260,`rgba(${c},.16)`);cono(cx,cy-18,an,.014,260,`rgba(${c},.5)`)});halo(cx+16,cy+6,40+or*30,`rgba(255,216,106,${.5*or})`)});
gema(f,cx,cy,52,-.3+Math.sin(t*.35)*.1,{grietas:.8,rojaOn:0,caras:{0:'a',1:'n',3:'a',6:'n',2:'v',4:'b',5:'f'}});
if(or>0){f.save();f.globalAlpha=or*.6;gema(f,cx,cy,52,-.3+Math.sin(t*.35)*.1,{grietas:.8,rojaOn:0,caras:{0:'o',1:'n',3:'o',6:'n',2:'v',4:'b',5:'f'}});f.restore()}
f.globalAlpha=a;f.textAlign='center';f.font='8px Silkscreen';f.fillStyle='#ffd86a';f.fillText('3 OF 3',cx,236);f.font='14px "Jersey 10"';f.fillStyle='#e8dcc0';f.fillText('Something new awakens in the chart.',cx,254);f.globalAlpha=1}});
return PL}
Object.assign(CINE.PELIS,{f4:K=>({planos:planosF4(K),textos:{},quien:{},amb:null,ambC:'amb_espacio'})});
if(typeof CAMP_DATOS!=='undefined')for(const c of['leviatan','enjambre','velo'])if(CAMP_DATOS[c])CAMP_DATOS[c].cineLuz='f4';
})();
;
(()=>{
const PJG={};
const rndI=n=>Math.random()*n|0;

function pilaPJ(x,p,rnd,X,Y,n,alto){const fil=Math.ceil(n/3),col=Math.min(n,3);
alfa(x,.42,()=>{x.fillStyle='#000';x.fillRect(X+3,Y+4,col*23,fil*18)});pilaE(x,X,Y,rnd,p,n);
for(let i=0;i<(alto||0);i++){const cx=rndI(Math.max(1,col-1)),cy=rndI(fil),ax=X+cx*23-1,ay=Y+cy*18-6;
alfa(x,.5,()=>{x.fillStyle='#000';x.fillRect(ax+3,ay+5,22,17)});cajaE(x,ax,ay,22,17,p.caja[rnd()*3|0],p);alfa(x,.28,()=>{x.fillStyle='#fff';x.fillRect(ax,ay,22,.8);x.fillRect(ax,ay,.8,17)})}}
const zonaPJ=(x,p,X,Y,w,h)=>alfa(x,.42,()=>{x.strokeStyle=p.alerta;x.lineWidth=.8;x.setLineDash([5,3]);x.strokeRect(X,Y,w,h);x.setLineDash([])});
const lamparaPJ=(x,p,X,pools)=>{x.fillStyle='#07080a';x.fillRect(X-1,WTE-4,12,5);x.fillStyle=p.luz;x.fillRect(X,WTE-3,10,3);x.fillStyle='#ffffff';x.fillRect(X+2,WTE-3,6,.8);pools.push([X+5,52,62,p.luz,.42])};
const balizaPJ=(x,X,Y)=>{x.fillStyle='#07080a';x.beginPath();x.arc(X,Y,4.2,0,6.283);x.fill();x.fillStyle='#4a1216';x.beginPath();x.arc(X,Y,3.4,0,6.283);x.fill();x.fillStyle='#8a2a2e';x.fillRect(X-1.6,Y-2,1.4,1.4)};
const altavozPJ=(x,X,Y)=>{x.fillStyle='#07080a';x.fillRect(X-6.5,Y-3.5,13,8);x.fillStyle='#4e463e';x.fillRect(X-6,Y-3,12,7);x.fillStyle='#1c1814';x.fillRect(X-4.4,Y-1.6,8.8,4.2);
for(let k=0;k<4;k++){x.fillStyle='#6a5e52';x.fillRect(X-3.6+k*2.3,Y-1.2,.7,3.4)}x.fillStyle='#8a7c6c';x.fillRect(X-6,Y-3,12,.6)};
function pjBodega(){const p=PAL.pirata,rnd=rngE(7741),[c,x]=cv2(W,H),pools=[];
sueloE(x,p,rnd);
for(const X of[W/2-45,W/2+43.4])for(let j=WTE+12;j<H-WTE-8;j+=14)alfa(x,.5,()=>{x.fillStyle=p.alerta;x.fillRect(X,j,1.6,8)});
alfa(x,.6,()=>{x.fillStyle='#d8b84a';x.font='15px "Jersey 10"';x.textAlign='center';x.fillText('Dock 3',W/2,134);
for(let k=0;k<3;k++){const y=100+k*7;x.beginPath();x.moveTo(W/2-10,y+5.5);x.lineTo(W/2,y);x.lineTo(W/2+10,y+5.5);x.lineTo(W/2+10,y+8);x.lineTo(W/2,y+2.5);x.lineTo(W/2-10,y+8);x.fill()}});
const PIL=[[50,44,6,2],[130,50,3,1],[458,44,6,2],[540,52,3,1],[48,244,6,2],[132,268,3,0],[452,248,6,2],[538,262,3,1],[104,144,3,1],[468,148,3,1]];
for(const[X,Y,n]of PIL)zonaPJ(x,p,X-5,Y-5,79,Math.ceil(n/3)*18+10);
for(const[X,Y,n,a]of PIL)pilaPJ(x,p,rnd,X,Y,n,a);
for(const[X,Y,k]of[[206,58,0],[220,64,1],[212,73,2],[420,300,1],[434,307,0],[226,302,2],[404,62,0],[560,206,1],[84,206,2]])bidonE(x,X,Y,p.caja[k],p);
pixR(x,WTE,86,W-2*WTE,10,(X,Y,i,j)=>dith(i>>1,j>>1,.42)?'#0d0b0a':null);
paredesE(x,p);puertasE(x,p);
const gx=W/2-44,gw=88;x.fillStyle='#07080a';x.fillRect(gx-1,0,gw+2,WTE+1);franjasE(x,gx,0,gw,3,p);franjasE(x,gx,WTE-3,gw,3,p);
x.fillStyle=p.pared2;x.fillRect(gx,3,gw,WTE-6);x.fillStyle=p.brillo;x.fillRect(gx,3,gw,.5);for(let k=4;k<gw-2;k+=6){x.fillStyle=p.junta;x.fillRect(gx+k,5,.6,WTE-10)}
x.fillStyle='#07080a';x.fillRect(W/2-.6,3,1.2,WTE-6);
for(const X of[gx-32,gx+gw+8]){x.fillStyle='#07080a';x.fillRect(X-1,4,26,12);x.fillStyle='#2a2018';x.fillRect(X,5,24,10);x.fillStyle='#d8b84a';x.font='9px "Jersey 10"';x.textAlign='center';x.fillText('M-3',X+12,13)}
for(const X of[84,196,434,546])lamparaPJ(x,p,X,pools);
PJG.altav=[[150,WTE+3],[490,WTE+3]];for(const[X,Y]of PJG.altav)altavozPJ(x,X,Y);
PJG.bal=[[WTE+8,WTE+8],[W-WTE-8,WTE+8],[WTE+8,H-WTE-8],[W-WTE-8,H-WTE-8]];for(const[X,Y]of PJG.bal)balizaPJ(x,X,Y);
pools.push([W/2,H/2,210,'#ff3a2a',.1],[W/2,30,60,'#ffd99a',.3]);
light(x,W,H,pools,.6);
{const[g2,y]=cv2(W-2*WTE,24),w=W-2*WTE;y.fillStyle='#07080a';y.fillRect(0,1,w,12);y.fillStyle='#4a4038';y.fillRect(0,2,w,10);y.fillStyle='#6a5c50';y.fillRect(0,2,w,1);y.fillStyle='#2e2822';y.fillRect(0,10,w,2);
for(let k=0;k<w;k+=14){y.strokeStyle='#2e2822';y.lineWidth=.8;y.beginPath();y.moveTo(k,3.5);y.lineTo(k+7,9.5);y.lineTo(k+14,3.5);y.stroke()}
for(const X of[0,w-10])for(let k=0;k<10;k+=3){y.fillStyle=(k/3)%2?'#121212':p.alerta;y.fillRect(X+k,2,3,10)}
const cx=392;y.fillStyle='#07080a';y.fillRect(cx-12,0,24,15);y.fillStyle='#8a6a22';y.fillRect(cx-11,1,22,13);y.fillStyle='#b08a2e';y.fillRect(cx-11,1,22,1.2);y.fillStyle='#5a4416';y.fillRect(cx-11,11,22,3);
y.fillStyle='#1c1814';y.fillRect(cx-5,4,10,6);y.fillStyle='#07080a';y.fillRect(cx-.9,14,1.8,6);y.fillStyle='#9a8a72';y.fillRect(cx-.4,14,.8,6);y.fillStyle='#07080a';y.fillRect(cx-3,19,6,5);y.fillStyle='#b08a2e';y.fillRect(cx-2.4,19.6,4.8,3.6);PJG.grua=g2}
PJG.cob=[[118,226],[200,210],[476,230],[558,238],[96,130],[504,132],[214,90],[424,318],[244,150],[400,224]];
return c}
const bordeIzq=(im,y0,y1)=>{const r=im._r||1,w=im.width*r,j0=Math.max(0,Math.round(y0*r)),h=Math.max(1,Math.round((y1-y0)*r)),d=im.getContext('2d').getImageData(0,j0,w,h).data;let m=w;
for(let j=0;j<h;j+=2)for(let i=0;i<m;i++)if(d[(j*w+i)*4+3]>40){m=i;break}return m/r};
function puertaLat(x,p,X,Y){const w=22,h=58,ox=X-w/2,oy=Y-h/2;x.fillStyle='#07080a';x.fillRect(ox-1,oy-1,w+2,h+2);
for(let k=0;k<h;k+=2){x.fillStyle=((k/4|0)%2)?p.alerta:'#121212';x.fillRect(ox,oy+k,3,2);x.fillRect(ox+w-3,oy+k,3,2)}
x.fillStyle=p.pared2;x.fillRect(ox+3,oy,w-6,h);x.fillStyle=p.junta;x.fillRect(ox+3,Y-.25,w-6,.5);x.fillStyle=p.brillo;for(let k=6;k<h-6;k+=5)x.fillRect(ox+5,oy+k,w-10,.5)}
function pjMuelle(){const p=PAL.pirata,rnd=rngE(9127),[c,x]=cv2(W,H),pools=[],D0=24,DY0=96,D1=470,DY1=264;
pixR(x,0,0,W,H,(X,Y,i,j)=>{const v=Math.max(0,1-Math.hypot((X-410)/440,(Y-190)/250));return dith(i>>1,j>>1,v*.55)?'#12151f':'#080a10'});
alfa(x,.55,()=>{x.fillStyle='#1a1f2c';for(let j=18;j<H;j+=58)x.fillRect(0,j,W,.6);for(let i=46;i<W;i+=92)x.fillRect(i,0,.6,H)});
alfa(x,.5,()=>{x.fillStyle='#2c2a22';for(let i=30;i<W;i+=18)x.fillRect(i,330,9,.8);x.fillStyle='#232a38';for(let i=40;i<W;i+=30)x.fillRect(i,46,14,.6)});
x.fillStyle='#0d1018';x.fillRect(150,296,330,15);x.fillStyle='#1a1f2c';x.fillRect(150,296,330,.8);x.fillStyle='#07080c';x.fillRect(150,310,330,1.4);
siluetaE(x,[[250,288],[262,281],[274,288],[278,300],[268,297],[262,304],[256,297],[246,300]],'#161a24','#2a3040');
for(let i=0;i<54;i++){const X=30+rnd()*(W-40),Y=rnd()*H;if(Y>DY0-12&&Y<DY1+16&&X<D1+8)continue;const col=['#ffb35a','#5ce1ff','#ff4d4d','#e8e0c0'][rnd()*4|0];x.fillStyle=col;x.fillRect((X*2|0)/2,(Y*2|0)/2,.7,.7);if(i%7===0)pools.push([X,Y,5+rnd()*4,col,.3])}
pixR(x,D0+10,DY1+8,D1-D0+6,30,(X,Y,i,j)=>dith(i>>1,j>>1,.6*(1-(Y-DY1-8)/30))?'#05060a':null);
x.fillStyle='#07080a';x.fillRect(D0,DY0-1,D1-D0+1,DY1-DY0+11);x.fillStyle=p.pared;x.fillRect(D0,DY1,D1-D0,9);x.fillStyle=p.pared2;x.fillRect(D0,DY1,D1-D0,2);x.fillStyle=p.brillo;x.fillRect(D0,DY1+2,D1-D0,.5);
for(let i=D0+6;i<D1;i+=16){x.fillStyle=p.rem;x.fillRect(i,DY1+4.5,1,1);x.fillStyle=p.junta;x.fillRect(i+8,DY1+2.5,.5,6.5)}
for(const X of[80,210,340,452]){x.fillStyle='#07080a';x.fillRect(X-4,DY1+9,8,14);x.fillStyle=p.tubo;x.fillRect(X-3,DY1+9,6,13);x.fillStyle=p.brillo;x.fillRect(X-3,DY1+9,.8,13);pixR(x,X-3,DY1+15,6,8,(a,b,i,j)=>dith(i>>1,j>>1,(b-DY1-15)/8)?'#080a10':null)}
x.save();x.beginPath();x.rect(D0,DY0,D1-D0,DY1-DY0);x.clip();sueloE(x,p,rnd,32);x.restore();
for(let X=66;X<430;X+=16)alfa(x,.45,()=>{x.fillStyle=p.alerta;x.fillRect(X,179.3,8,1.4)});
alfa(x,.58,()=>{x.fillStyle='#d8b84a';x.font='15px "Jersey 10"';x.textAlign='left';x.fillText('Dock 3',140,160);
for(let k=0;k<3;k++){const X=372+k*8;x.beginPath();x.moveTo(X,170);x.lineTo(X+5.5,180);x.lineTo(X,190);x.lineTo(X+2.6,190);x.lineTo(X+8.1,180);x.lineTo(X+2.6,170);x.fill()}});
franjasE(x,D0,DY0,D1-D0,2.4,p);franjasE(x,D0,DY1-2.4,D1-D0,2.4,p);
for(let j=DY0;j<DY1;j+=4){if(j>161&&j<197)continue;x.fillStyle=((j/4|0)%2)?p.alerta:'#121212';x.fillRect(D1-2.4,j,2.4,2)}
x.fillStyle='#07080a';x.fillRect(D0,DY0-5.2,D1-D0,1.6);x.fillStyle='#6a5e52';x.fillRect(D0,DY0-5,D1-D0,.8);
for(let X=D0+12;X<D1;X+=38){x.fillStyle='#07080a';x.fillRect(X-1.5,DY0-6,3,7);x.fillStyle='#8a7c6c';x.fillRect(X-1,DY0-5.5,2,6);x.fillStyle='#07080a';x.fillRect(X-1.5,DY1-5,3,6);x.fillStyle='#8a7c6c';x.fillRect(X-1,DY1-4.5,2,5)}
for(const[X,Y,n,a]of[[92,104,3,1],[246,238,3,1],[322,104,3,0]]){zonaPJ(x,p,X-4,Y-4,77,26);pilaPJ(x,p,rnd,X,Y,n,a)}
for(const[X,Y,k]of[[200,248,0],[214,252,1],[412,112,2],[60,246,1]])bidonE(x,X,Y,p.caja[k],p);
x.fillStyle=p.pared;x.fillRect(0,0,D0,H);for(let j=4;j<H;j+=32){x.fillStyle=p.pared2;x.fillRect(3,j+1,D0-7,30);x.fillStyle=p.junta;x.fillRect(2,j,D0-4,.5);x.fillStyle=p.brillo;x.fillRect(3,j+1,.5,30)}
x.fillStyle='#07080a';x.fillRect(D0-1,0,1,H);puertaLat(x,p,12,180);
PJG.balM=[[D0+5,138],[D0+5,222]];for(const[X,Y]of PJG.balM)balizaPJ(x,X,Y);PJG.altavM=[[9,104]];altavozPJ(x,9,104);
const d=SHIPS.find(q=>q.id===P.nave.id)||SHIPS[0],[w0,h0]=tamNave(d),k=336/h0,nv=raster(Math.ceil(w0*k),Math.ceil(h0*k),SCN(shipP(P.nave.up,d,P.nave.salas),k));
const Y0=10,mi=bordeIzq(nv,170-Y0,190-Y0),X0=Math.round(508-mi),hx=X0+mi;
for(const Y of[92,262]){x.fillStyle='#07080a';x.fillRect(hx-14,Y-4,W-hx+14,9);x.fillStyle='#2a2e38';x.fillRect(hx-14,Y-3,W-hx+14,7);x.fillStyle='#3e4452';x.fillRect(hx-14,Y-3,W-hx+14,1);for(let i=hx-10;i<W;i+=9){x.fillStyle='#1a1d26';x.fillRect(i,Y-2,1,5)}}
const cad=[];for(const[by,hy]of[[108,84],[252,276]]){const tx=X0+bordeIzq(nv,hy-Y0-4,hy-Y0+4)+5;cad.push([454,by,tx,hy])}
for(const[ax,ay,bx,by]of cad){const L=Math.hypot(bx-ax,by-ay),n=Math.round(L/3.4);for(let i=0;i<=n;i++){const t=i/n,X=ax+(bx-ax)*t,Y=ay+(by-ay)*t+Math.sin(t*Math.PI)*5;x.fillStyle='#07080a';x.fillRect(X-1.5,Y-1.5,3,3);x.fillStyle=i%2?'#8a7c6c':'#5a4e44';x.fillRect(X-1,Y-1,2,2)}}
x.drawImage(nv,X0,Y0);
for(const[ax,ay,bx,by]of cad){for(const[w,col]of[[4.6,'#07080a'],[2.6,'#9a8a72']]){x.strokeStyle=col;x.lineWidth=w;x.beginPath();x.arc(bx+1,by,6.5,1.9,5.6);x.stroke()}x.fillStyle='#07080a';x.fillRect(bx-6.5,by-1.5,5,3);x.fillStyle='#c8b68e';x.fillRect(bx-6,by-1,4,2)}
for(const[bx,by]of[[454,108],[454,252]]){x.fillStyle='#07080a';x.beginPath();x.arc(bx,by,7.5,0,6.283);x.fill();x.fillStyle='#4a4038';x.beginPath();x.arc(bx,by,6.7,0,6.283);x.fill();x.fillStyle='#2a2420';x.beginPath();x.arc(bx,by,3.6,0,6.283);x.fill();x.fillStyle='#7a6c5c';x.fillRect(bx-4.6,by-4.6,3,1.6)}
const px0=D1-1,px1=hx+6;x.fillStyle='#07080a';x.fillRect(px0,162,px1-px0,36);x.fillStyle='#4a4238';x.fillRect(px0,163,px1-px0,34);for(let i=px0+2;i<px1;i+=3){x.fillStyle='#2e2822';x.fillRect(i,165,1,30)}
for(let i=px0;i<px1;i+=4){x.fillStyle=((i/4|0)%2)?p.alerta:'#121212';x.fillRect(i,163,2.4,2);x.fillRect(i,195,2.4,2)}
const ex=hx+5;x.fillStyle='#07080a';x.fillRect(ex-1.5,166,10,28);x.fillStyle='#252a34';x.fillRect(ex-.5,167,8,26);x.fillStyle='#3e4654';x.fillRect(ex-.5,167,8,.7);x.fillStyle='#12151c';x.fillRect(ex+3.2,167,.7,26);
for(const Y of[171,188]){x.fillStyle='#5a6474';x.fillRect(ex+.6,Y,1.4,1.4);x.fillRect(ex+5,Y,1.4,1.4)}
PJG.esc=[ex+3.5,180];PJG.pas=[px0,px1];PJG.dock=[D0,DY0,D1,DY1];
PJG.eng=motoresNave(d,P.nave.up).map(([a,b])=>[X0+1+((a+1)*ESC_NAVE-1)*k,Y0+1+((b+9)*ESC_NAVE-1)*k]);PJG.k=k*ESC_NAVE;
for(const X of[110,250,390]){x.fillStyle='#07080a';x.fillRect(X-1,DY0-9,12,5);x.fillStyle=p.luz;x.fillRect(X,DY0-8,10,3);x.fillStyle='#fff';x.fillRect(X+2,DY0-8,6,.8);pools.push([X+5,DY0+30,62,p.luz,.42])}
pools.push([D0+12,180,70,'#ff3a2a',.3],[D1-6,180,56,'#ffd99a',.3],[X0+nv.width/2,H+6,120,'#5ab4ff',.4]);
light(x,W,H,pools,.5);return c}
function pjEspacio(){const rnd=rngE(4411),[c,x]=cv2(W,H);
pixR(x,0,0,W,H,(X,Y,i,j)=>dith(i>>1,j>>1,Y/H*.8)?'#0a0d13':'#06080b');
nebulaE(x,W*.26,H*.3,W*.22,['#14121c','#1c1826','#262032','#30283e'],rnd);nebulaE(x,W*.74,H*.56,W*.26,['#10181c','#152228','#1c2e34','#243a40'],rnd);
for(let i=0;i<700;i++){const X=rnd()*W,Y=rnd()*H;x.fillStyle=['#2a3040','#4a5464','#8a96a6','#d8e0e8','#e8d0a0'][rnd()*5|0];x.fillRect((X*2|0)/2,(Y*2|0)/2,i%11===0?1:.5,i%11===0?1:.5)}
for(let i=0;i<60;i++){const t=rnd(),X=t*W,Y=H*.1+t*H*.42+(rnd()-.5)*80,r=1+rnd()*4.4;x.fillStyle='#16130f';x.beginPath();x.ellipse(X,Y,r,r*.8,rnd()*3,0,6.283);x.fill();x.fillStyle='#2e2820';x.beginPath();x.ellipse(X-r*.25,Y-r*.25,r*.5,r*.4,0,0,6.283);x.fill()}
for(let i=0;i<6;i++){const X=50+rnd()*(W-100),Y=24+rnd()*(H*.62),L=24+rnd()*46,a=rnd()*6.28,ca=Math.cos(a),sa=Math.sin(a),pt=(u,v)=>[X+u*ca-v*sa,Y+u*sa+v*ca];
siluetaE(x,[pt(-L,-L*.2),pt(-L*.4,-L*.3),pt(L*.5,-L*.24),pt(L,-L*.06),pt(L*.62,L*.2),pt(L*.12,L*.1),pt(-L*.3,L*.28),pt(-L,L*.16)],'#14130f','#3a2e22');
x.strokeStyle='#2a221a';x.lineWidth=.6;for(let q=0;q<6;q++){const u=-L*.8+q*L*.3;x.beginPath();x.moveTo(...pt(u,-L*.2));x.lineTo(...pt(u,L*.12));x.stroke()}
siluetaE(x,[pt(L*.1,-L*.1),pt(L*.4,-L*.12),pt(L*.36,L*.04),pt(L*.14,L*.02)],'#06080b','#241c16');
x.fillStyle='#4a3c2c';for(let q=0;q<4;q++){const[a2,b2]=pt((rnd()-.5)*L*1.4,(rnd()-.5)*L*.3);x.fillRect(a2,b2,L*.12,.6)}}
for(let i=0;i<90;i++){x.fillStyle=rnd()<.5?'#3a2e22':'#4a4a4a';x.fillRect(rnd()*W,rnd()*H,.8,.6)}
light(x,W,H,[],.45);return c}
window.fondoPJ=k=>k==='muelle'?pjMuelle():k==='espacio'?pjEspacio():pjBodega();

const CTRL_P='WALK TO ';
const LIN={
mueve:{q:1,g:1,t:f=>`Don’t just stand there, ${f?'Captain':'Captain'}! Move!`,ctrl:'mov'},
armas:{q:2,t:'Your weapons fire by themselves! Just get close and aim with your boots!'},
botin:{q:1,t:'Grab that! We’ll need it!',ctrl:'WALK OVER IT'},
nivel:{q:2,t:'That’s it! Choose well: you keep it for the whole voyage.'},
puerta:{q:1,t:'Room clear! Through the hatch!',ctrl:CTRL_P+'THE HATCH'},
escot:{q:2,t:'It’s locked from the inside! Give me half a minute!'},
bruto:{q:1,g:1,t:f=>`That one’s too big! Use your special, ${f?'Captain':'Captain'}!`,ctrl:'hab'},
dentro:{q:2,t:'Inside! Inside!',ctrl:CTRL_P+'THE HATCHWAY'},
tengo:{q:1,g:1,t:f=>`I’ve got you, ${f?'Captain':'Captain'}!`},
mandos:{q:1,g:1,t:f=>`The controls are yours, ${f?'Captain':'Captain'}! Get us out of his sights!`,ctrl:'mov'},
torretas:{q:2,t:'The turrets fire by themselves! Get them in range!'},
escudo:{q:1,t:'The shield stopped that one! It takes a while to come back: don’t count on it!'},
chatarra:{q:2,t:'Pick up that scrap! At the workshop it’s worth its weight in gold.',ctrl:'WALK OVER IT'},
salto:{q:1,t:'Jump drive charging! Hold on for twenty seconds!'},
desvio:{q:2,t:'Diverting power to the hull!'}};
const MEG={1:'A hundred credits to whoever brings me that head! Two hundred if the rest comes with it!',2:'Close the hangar! And somebody tell me why my freighter has its engines running!'};
const VOCES4=['rook','ondo','ixa','brask'],vozId=id=>VOCES4.includes(id)?id:(VOCES4[TRIPS[id]&&TRIPS[id].arte]||'brask');
const VJ={};
const archVoz=(k,c,fem)=>'j_'+k+(LIN[k].g?'_'+(fem?'f':'m'):'')+'_'+vozId(c.id);
function dosTripulantes(){const tr=(P.trip||[]).slice(0,2);for(const id of['brask','ondo','rook','ixa']){if(tr.length>=2)break;if(tr.some(c=>c.id===id))continue;const c={id,n:TRIPS[id].n,rol:TRIPS[id].rol};registrarTrip(c);tr.push(c)}return tr}
function cargaVocesJ(){if(typeof cargarVoz!=='function')return;const fem=!!CAPITANES[P.cap.id].fem,tr=dosTripulantes(),pide=n=>{if(!VJ[n])cargarVoz(n).then(v=>{VJ[n]=v}).catch(()=>{})};
for(const k in LIN)pide(archVoz(k,tr[LIN[k].q-1],fem));pide('j_ojo_meg1');pide('j_ojo_meg2')}
const tocaVoz=n=>{const v=VJ[n];if(!v||!v.dur||!volVoz())return[0,null];try{return[v.dur,v.play()]}catch(e){return[0,null]}};
function decir(k,o={}){const pj=C.pj,it={k,fija:!!o.fija,paso:pj.paso};if(o.urg){pj.colaV.length=0;habla(it)}else pj.colaV.push(it)}
function megaf(n){C.pj.colaV.push({meg:n})}
function habla(it){const pj=C.pj;if(pj.vozPara){try{pj.vozPara()}catch(e){}pj.vozPara=null}
if(it.meg){const[d,para]=tocaVoz('j_ojo_meg'+it.meg),dur=Math.max(4.6,d+.5);pj.meg={txt:MEG[it.meg],t:0,dur};pj.vozPara=para;pj.vozFin=pj.T+dur+.25;sfx('megafono');return}
const L=LIN[it.k],q=L.q===1?pj.T1:pj.T2,[d,para]=tocaVoz(archVoz(it.k,q.c,pj.fem));pj.vozPara=para;
pj.boc={k:it.k,q,quien:q.c.n.split(' ')[0],txt:typeof L.t==='function'?L.t(pj.fem):L.t,ctrl:L.ctrl||null,t:0,dur:Math.max(2.5,d+.9),fija:it.fija&&it.paso===pj.paso,lin:null};
pj.vozFin=pj.T+Math.max(1.3,d)+.2;if(!d)sfx('comunicado')}
function pasoVoces(dt){const pj=C.pj;if(pj.boc){pj.boc.t+=dt;if(!pj.boc.fija&&pj.boc.t>pj.boc.dur)pj.boc=null}
if(pj.meg){pj.meg.t+=dt;if(pj.meg.t>pj.meg.dur){pj.meg=null;sfx('megafonoFin')}}
if(pj.colaV.length&&pj.T>=pj.vozFin)habla(pj.colaV.shift())}
function pasa(n,moneda=1){const pj=C.pj;if(moneda)sfx('nota');if(pj.boc&&pj.boc.fija){pj.boc.fija=0;pj.boc.dur=Math.max(pj.boc.t+.3,1.5)}pj.paso=n;pj.t=0;pj.ini=1}

function nuevoPJ(tramo){const tr=dosTripulantes();
return{tramo,fem:!!CAPITANES[P.cap.id].fem,tr,T1:{c:tr[0]},T2:{c:tr[1]},paso:0,t:0,T:0,ini:1,bajas:0,boc:null,meg:null,rot:null,resc:0,cola:[],colaV:[],vozFin:0,vozPara:null,dist:0,px:C.pl.x,py:C.pl.y,fin:0,abre:0,ret:{}}}
const totalBotin=()=>{let n=0;for(const k in C.botin)n+=C.botin[k];return n};
const dAl=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
function comun(dt){const pj=C.pj,p=C.pl;pj.t+=dt;pj.T+=dt;const d=Math.hypot(p.x-pj.px,p.y-pj.py);pj.px=p.x;pj.py=p.y;if(d<40)pj.dist+=d;
if(pj.rot)pj.rot.t+=dt;pasoVoces(dt);
for(const q of pj.cola){q.t-=dt;if(q.t<=0){q.hecho=1;q.f()}}if(pj.cola.some(q=>q.hecho))pj.cola=pj.cola.filter(q=>!q.hecho);
pj.resc-=dt;if(p.hp<=1.01&&pj.resc<=0&&!pj.fin){pj.resc=5;p.hp=Math.min(p.max,1+Math.ceil(p.max/3));p.inv=Math.max(p.inv,1.6);C.eb=[];
for(const e of C.en){const dd=dAl(e,p)||1;if(dd<140&&!e.E.fija){e.x+=(e.x-p.x)/dd*46;e.y+=(e.y-p.y)/dd*46;e.aturdido=1.1}}
for(let i=0;i<26;i++){const a=Math.random()*6.28;C.fx.push({x:p.x,y:p.y,vx:Math.cos(a)*70,vy:Math.sin(a)*70-20,life:.5,col:C.ship?'#6cc8dc':'#5cff9a'})}
C.nums.push({x:p.x,y:p.y-30,v:Math.ceil(p.max/3),life:.8,col:'#9fffb0'});sfx('rescate');
if(C.ship){C.burbuja=.45;decir('desvio',{urg:1})}else{const a=pj.T1;a.x=p.x-16*(p.face||1);a.y=p.y+5;a.tx=a.x;a.ty=a.y;a.quieto=1.4;decir('tengo',{urg:1})}}
const tc=document.querySelector('.hud .tc'),v=C.rotulo||C.cuenta?'':'none';if(tc&&tc.style.display!==v)tc.style.display=v;
if(pj.fin&&!pj.sinHud){pj.sinHud=1;const h=document.querySelector('.hud');if(h)h.style.visibility='hidden'}}

const J1={modo:'A',guion:'j1',fondoPJ:'bodegaG',salas:['bodegaG','muelle'],oleadas:1,dur:999,en:{},botin:'cr',titulo:'Fight your way through',sector:1,tipo:'prologo',seguro:1};
function pirata(L,k='pir'){const e=spawnEn(k,L[0]+(Math.random()-.5)*10,L[1]+(Math.random()-.5)*10);sfx('puerta',e.x);return e}
function iniJ1(){const pj=C.pj=nuevoPJ('j1'),p=C.pl;C.limite=null;C.meta=null;C.rotulo='';C.cuenta='';
C.al=pj.tr.map((c,i)=>({c,k:'c_'+c.id,rol:c.rol,x:p.x+(i?24:-24),y:p.y+20,tx:p.x+(i?40:-40),ty:p.y-6,cd:0,ang:0,face:i?-1:1,hp:1,max:1,ko:0,inv:0,guion:1,mv:0,vel:104,cob:-1}));
pj.T1=C.al[0];pj.T2=C.al[1];fondo(C.fondoK);pj.rot={a:'Port Grapple',b:'Cargo hold',t:0};pj.intro=1;pj.ab=0;pj.esc=0;sfx('golpePro');sfx('puerta')}
function entraMuelle(){const pj=C.pj,p=C.pl;fondo(C.fondoK);pj.boc=null;sfx('nota');pj.paso=6;pj.t=0;pj.ini=1;C.puerta=null;p.x=74;p.y=180;p.face=1;pj.px=p.x;pj.py=p.y;
pj.T1.x=52;pj.T1.y=160;pj.T2.x=54;pj.T2.y=202;for(const a of C.al){a.tx=a.x;a.ty=a.y;a.cob=-1}
C.limite=limMuelle;pj.rot={a:'Port Grapple',b:'Dock 3 · your freighter',t:0};pj.cuenta=25;pj.cont=0;pj.osp=0;pj.bruto=null}
function limMuelle(o){const[ex]=PJG.esc,ab=C.pj&&C.pj.paso>=9,R=[[36,108,458,254],[440,171,ab?ex+3:ex-11,189]];let bx=o.x,by=o.y,bd=1e9;
for(const[a,b,c2,d]of R){const cx=Math.max(a,Math.min(c2,o.x)),cy=Math.max(b,Math.min(d,o.y)),dd=Math.hypot(o.x-cx,o.y-cy);if(dd<bd){bd=dd;bx=cx;by=cy}}o.x=bx;o.y=by}
function mueveAl(a,dt){if(a.quieto>0){a.quieto-=dt;a.mv=0;return}const dx=a.tx-a.x,dy=a.ty-a.y,d=Math.hypot(dx,dy);
if(d>2.5){const v=Math.min(d,a.vel*dt);a.x+=dx/d*v;a.y+=dy/d*v;a.mv=1;if(Math.abs(dx)>1)a.face=dx>0?1:-1}else{a.mv=0;const e=near(a.x,a.y,C.en,400);if(e)a.face=e.x>a.x?1:-1;else if(a.mira)a.face=a.mira}}
function cubrirse(a,otro,pegado){const p=C.pl,pel=s=>{let m=170;for(const e of C.en)m=Math.min(m,Math.hypot(e.x-s[0],e.y-s[1]));return m};
a.rev=(a.rev||0)-1;const act=a.cob>=0?PJG.cob[a.cob]:null;if(act&&a.rev>0&&pel(act)>58&&!(pegado&&Math.hypot(act[0]-p.x,act[1]-p.y)>230))return;
a.rev=45;let best=-1,bv=-1e9;PJG.cob.forEach((s,i)=>{if(otro.cob===i)return;const v=pel(s)*1.2-Math.hypot(s[0]-p.x,s[1]-p.y)*(pegado?.5:.12)-Math.hypot(s[0]-a.x,s[1]-a.y)*.15;if(v>bv){bv=v;best=i}});
a.cob=best;[a.tx,a.ty]=PJG.cob[best]}
function actJ1(dt){const pj=C.pj,p=C.pl,[T1,T2]=C.al;comun(dt);
if(pj.intro>0)pj.intro=Math.max(0,pj.intro-dt/.95);
if(pj.paso<=4&&!pj.nivelHecho){const cap=xpCap(P.cap.nivel),n=C.dr.length;if(pj.paso<4||pj.pend>0||C.en.length)P.cap.xp=Math.min(P.cap.xp,Math.max(0,cap-n-2));else if(n)P.cap.xp=Math.max(0,cap-n)}
switch(pj.paso){
case 0:if(pj.t>1)pasa(1,0);break;
case 1:if(pj.ini){pj.ini=0;pj.dist=0;decir('mueve',{fija:1});sfx('botas')}if(pj.dist>90)pasa(2);break;
case 2:if(pj.ini){pj.ini=0;pj.n2=0;pj.sig=.7;pj.tsp=9;pj.b0=pj.bajas;decir('armas',{fija:1})}pj.tsp+=dt;pj.sig-=dt;
if(pj.n2<3&&pj.sig<=0&&(!C.en.length||pj.tsp>6)){pirata([LOCKS[1],LOCKS[2],LOCKS[3]][pj.n2]);pj.n2++;pj.sig=1.1;pj.tsp=0}
for(const d of C.dr)d.espera=1;if(pj.n2>=3&&pj.bajas-pj.b0>=3&&!C.en.length)pasa(3);break;
case 3:if(pj.ini){pj.ini=0;if(!C.dr.length)C.dr.push({x:CW/2,y:CH/2,tipo:'cr',v:2});for(const d of C.dr)d.espera=0;pj.b0=totalBotin();decir('botin',{fija:1})}
if(totalBotin()>pj.b0&&pj.t>.5)pasa(4);break;
case 4:if(pj.ini){pj.ini=0;pj.pend=4;pj.sinEn=0;megaf(1);[[LOCKS[2],1],[LOCKS[3],1.7],[LOCKS[2],2.9],[LOCKS[3],3.6]].forEach(([L,t])=>pj.cola.push({t,f:()=>{pirata(L);pj.pend--}}))}
if(pj.subio){pj.subio=0;pasa(5,0)}
else if(!pj.pend&&!C.en.length){pj.sinEn+=dt;if(pj.sinEn>6)for(const d of C.dr)d.atr=1;if(!C.dr.length&&C.nivPend<=0&&pj.sinEn>.4){P.cap.xp=0;P.cap.nivel++;C.nivPend++}}
break;
case 5:if(pj.ini){pj.ini=0;sfx('compuerta');decir('puerta',{fija:1});T1.tx=W/2-34;T1.ty=52;T2.tx=W/2+34;T2.ty=52;T1.vel=T2.vel=120}
pj.ab=Math.min(1,pj.ab+dt/1.05);if(pj.ab>=.7&&!C.puerta&&C.trans<=0)C.puerta={t:0};break;
case 6:if(pj.ini){pj.ini=0;const[ex,ey]=PJG.esc;T2.tx=ex-12;T2.ty=ey;T2.vel=150;T2.mira=1;T1.tx=ex-64;T1.ty=ey-24;T1.vel=120}
if(Math.hypot(T2.x-T2.tx,T2.y-T2.ty)<4){pj.cont=1;pj.osp=.4;decir('escot');pasa(6.5)}break;
case 6.5:if(pj.cuenta<=17)pasa(7,0);break;
case 7:if(pj.ini){pj.ini=0;const e=pirata([28,180],'bruto');e.tgFijo=T2;e.mulDano=.12;e.sp=46;pj.bruto=e;pj.avB=0}
if(!pj.avB&&pj.t>1.5){pj.avB=1;C.habUsada=0;p.hab=Math.min(p.hab,0);decir('bruto',{fija:1})}
if(pj.avB&&C.habUsada){const b=pj.bruto;if(b&&b.hp>0){b.aturdido=3.2;b.hp=Math.min(b.hp,b.max*.5);b.mulDano=null;b.tgFijo=null;b.fl=.25;boom(b.x,b.y-6,12);
for(let i=0;i<10;i++){const a=i/10*6.283;C.fx.push({x:b.x+Math.cos(a)*14,y:b.y-22+Math.sin(a)*5,vx:-Math.sin(a)*40,vy:0,life:.7,col:'#ffd34d'})}}pasa(8)}break;
case 8:if(pj.ini){pj.ini=0;megaf(2)}if(pj.cuenta<=0)pasa(9);break;
case 9:if(pj.ini){pj.ini=0;pj.abre=1;C.rotulo='';C.cuenta='';C.meta=PJG.esc.slice();sfx('escotilla');decir('dentro',{fija:1});const[ex,ey]=PJG.esc;T2.tx=ex+4;T2.ty=ey;T2.vel=150;T2.dentro=1;T2.quieto=.5;T1.tx=ex-20;T1.ty=ey-13;T1.vel=150;T1.mira=-1}
{const[ex,ey]=PJG.esc;pj.esc=Math.min(1,pj.esc+dt/.5);for(const a of C.al)if(a.dentro&&Math.hypot(a.x-a.tx,a.y-a.ty)<5)a.alfa=Math.max(0,(a.alfa??1)-dt*5);
if(!pj.fin&&pj.esc>=1&&Math.hypot(p.x-ex,p.y-ey)<13){pj.fin=.001;p.inv=99;C.eb=[];sfx('puerta')}}break}
if(pj.cont&&pj.paso<9){const b=pj.bruto,para=!!(b&&b.hp>0&&b.tgFijo&&dAl(b,T2)<74);pj.parada=para;if(!para)pj.cuenta=Math.max(pj.paso===7?6:0,pj.cuenta-dt);
C.cuenta=String(Math.ceil(pj.cuenta));C.rotulo=para?'HATCH LOCKED!':'FORCING THE HATCH';
if(para){pj.gol=(pj.gol||0)-dt;if(pj.gol<=0){pj.gol=.85;sfx('porrazo',b.x);if(OPC.sacudida)C.shake=.12;C.fx.push({x:b.x+12,y:b.y-8,vx:0,vy:0,life:.14,col:'#fff',ring:1})}}
else if(Math.random()<dt*7){const[ex,ey]=PJG.esc;C.fx.push({x:ex-3,y:ey-6+Math.random()*4,vx:-30-Math.random()*50,vy:(Math.random()-.5)*70,life:.25+Math.random()*.2,col:Math.random()<.5?'#ffd34d':'#fff3a0'});sfx('chispa',ex)}
pj.osp-=dt;const n=C.en.filter(e=>e!==b).length,tope=pj.paso>=8?6:pj.paso===7?3:4;
if(pj.osp<=0&&n<tope){pirata([30,172+Math.random()*16]);pj.osp=(pj.paso>=8?1.25:1.9)+Math.random()*.8}}
if(pj.bruto&&pj.bruto.hp<=0)pj.bruto=null;
if(pj.paso<5){cubrirse(T1,T2,1);cubrirse(T2,T1,0)}
else if(pj.paso>=6.5&&pj.paso<9){const[ex,ey]=PJG.esc;T1.tx=ex-58;T1.ty=ey+(p.y>ey?-24:24);T1.vel=110}
for(const a of C.al)mueveAl(a,dt);
if(C.limite){for(const e of C.en)if(e.x>36)C.limite(e);for(const d of C.dr)C.limite(d)}
if(pj.fin){pj.fin+=dt;if(pj.fin>.62&&C.estado==='jugando')terminar(true)}}

const J2={modo:'B',guion:'j2',fondoPJ:'espacio',oleadas:1,dur:999,en:{},botin:'repuestos',titulo:'Red Eye’s fighters',sector:1,tipo:'prologo',seguro:1,sinCazas:1};
IA_NUEVAS.pjcaza=(e,dt,tg,dT,ang,vel)=>{const pj=C.pj,p=C.pl;if(!pj)return[ang,vel];
const ox=p.x+Math.sin(C.t*.7)*70,oy=Math.min(CH-14,p.y+214),dx=ox-e.x,dy=oy-e.y,d=Math.hypot(dx,dy);
const obj=Math.atan2(p.y-e.y,p.x-e.x);if(e.mira===undefined)e.mira=obj;const da=((obj-e.mira+Math.PI*3)%(Math.PI*2))-Math.PI;e.mira+=Math.max(-3*dt,Math.min(3*dt,da));
if(e.fase==null){e.fase=0;e.ft=1.1}e.ft-=dt;
if(e.fase===0&&e.ft<=0){e.fase=1;e.ft=.75;sfx('avMira',e.x)}
else if(e.fase===1&&e.ft<=0){e.fase=2;e.ft=.42;e.n=0;pj.raf={hp:p.hp,d0:pj.dist}}
else if(e.fase===2){const k=Math.min(2,Math.floor((.42-e.ft)/.14));while(e.n<=k){const[bx,by]=bocaFuego(e,e.n);disparoEn(bx,by,p.x,p.y,e.dano,'#ff4d6d',175);e.n++}if(e.ft<=0){e.fase=3;e.ft=1.2;if(pj.raf)pj.raf.fin=1}}
else if(e.fase===3&&e.ft<=0&&!C.eb.length){e.fase=0;e.ft=.35}
return[Math.atan2(dy,dx),d>5?Math.min(e.sp*1.7,d*2.2):0]};
const borde=()=>{const s=rndI(3),t=Math.random();return[[t*CW,-26],[-26,t*CH*.7],[CW+26,t*CH*.7]][s]};
function cazaJ2(k,pos){const[x,y]=pos||borde();return spawnEn(k,x,y)}
function iniJ2(){const pj=C.pj=nuevoPJ('j2');C.combos=[];C.limite=null;C.meta=null;C.rotulo='';C.cuenta='';
pj.rot={a:'Kessa Belt',b:'Off Port Grapple',t:0};pj.intro=1;pj.gy=118;pj.escF=0;
pj.deb=[...Array(38)].map(()=>({x:Math.random()*W,y:Math.random()*H,z:.4+Math.random()*1.7,w:1+rndI(3),h:1+rndI(2),c:['#3a2e22','#4a4a4a','#5a4a3a','#2e3440'][rndI(4)]}));
try{if(window.CINE&&CINE.D&&CINE.D.garfio){const im=CINE.D.garfio().im,x=im.getContext('2d');x.save();x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='source-atop';x.globalAlpha=.34;x.fillStyle='#06080b';x.fillRect(0,0,im.width*(im._r||1),im.height*(im._r||1));x.restore();pj.garfio=MOTOR.tinta?entintaCapa(im,{g:1.2,b:.1,s:1.2,neg:.1,medio:.3}):im}}catch(e){}
sfx('golpePro')}
function actJ2(dt){const pj=C.pj,p=C.pl;comun(dt);
if(pj.intro>0)pj.intro=Math.max(0,pj.intro-dt/.6);
pj.gy=Math.min([150,170,205,245,285,330,520][Math.min(6,pj.paso)],pj.gy+dt*(pj.paso>=6?260:6.5));
for(const q of pj.deb){q.y+=dt*(9+17*q.z)*(1+(pj.fin?pj.fin*18:0));if(q.y>H+4){q.y=-4;q.x=Math.random()*W}}
if(pj.paso<4){let n=0;for(const d of C.dr){if(++n>4)d.got=1;else d.espera=1}}
for(const b of C.eb)if(b.pj){const d=Math.hypot(p.x-b.x,p.y-b.y)||1;b.vx=(p.x-b.x)/d*240;b.vy=(p.y-b.y)/d*240}
const hay=k=>C.en.filter(e=>e.k===k&&e.hp>0).length;
switch(pj.paso){
case 0:if(pj.t>.8)pasa(1,0);break;
case 1:if(pj.ini){pj.ini=0;const e=cazaJ2('caza2',[p.x+30,CH+24]);e.E={...ENEM.caza2,ia:'pjcaza'};e.bajo=1;e.dano*=.5;pj.S=e;pj.raf=null;decir('mandos',{fija:1})}
if(pj.raf&&pj.raf.fin&&!C.eb.length){const ok=p.hp>=pj.raf.hp-.01&&pj.dist-pj.raf.d0>36;pj.raf=null;if(ok)pasa(2)}break;
case 2:if(pj.ini){pj.ini=0;const e=pj.S;if(e&&e.hp>0){e.bajo=0;e.E=ENEM.caza2;e.cd=1.6;e.dano*=2}pj.b0=pj.bajas;pj.cola.push({t:.3,f:()=>cazaJ2('caza',[-24,90])},{t:1.1,f:()=>cazaJ2('caza',[CW+24,130])});decir('torretas',{fija:1})}
if(pj.bajas>pj.b0)pasa(3);else if(pj.t>3&&!C.en.length)cazaJ2('caza');break;
case 3:if(pj.ini){pj.ini=0;pj.escF=1;pj.t3=0;pj.sp3=0;p.shield=0}
if(pj.escF===1){p.shield=Math.min(1,p.shield+dt/1.1);if(p.shield>=1){pj.escF=2;sfx('escudoListo')}}
else if(pj.escF===2){pj.t3+=dt;pj.sp3-=dt;if(pj.sp3<=0&&C.en.length<3){cazaJ2(hay('caza2')?'caza':'caza2');pj.sp3=2}
if(pj.t3>1.1&&p.inv<=0&&!C.eb.some(b=>b.pj)){const e=C.en.find(q=>q.hp>0&&q.x>10&&q.x<CW-10&&q.y>10&&q.y<CH-10);if(e){C.eb.push({x:e.x,y:e.y,vx:0,vy:0,dmg:e.dano,col:'#ff4d6d',life:8,pj:1});sfx('enBala',e.x);pj.t3=0}}
if(p.shield<1){pj.escF=3;decir('escudo',{fija:1})}}
else if(pj.escF===3){p.shield=Math.min(1,p.shield+dt/5.5);if(p.shield>=1){sfx('escudo');pasa(4)}}break;
case 4:if(pj.ini){pj.ini=0;for(const d of C.dr)d.espera=0;const n=C.dr.filter(d=>d.tipo==='repuestos').length;
for(let i=n;i<3;i++){const a=Math.random()*6.28,r=120+Math.random()*60;C.dr.push({x:Math.max(40,Math.min(CW-40,p.x+Math.cos(a)*r)),y:Math.max(40,Math.min(CH-40,p.y+Math.sin(a)*r)),tipo:'repuestos',v:1})}
pj.b0=C.botin.repuestos;pj.sp3=2;decir('chatarra',{fija:1})}
pj.sp3-=dt;if(pj.sp3<=0&&C.en.length<3){cazaJ2(hay('caza2')?'caza':'caza2');pj.sp3=2.2}
if(C.botin.repuestos>pj.b0&&pj.t>.5)pasa(5);break;
case 5:if(pj.ini){pj.ini=0;pj.cuenta=20;pj.osp=1.2;decir('salto');sfx('cargaSalto')}
pj.cuenta-=dt;C.cuenta=String(Math.max(0,Math.ceil(pj.cuenta)));C.rotulo='JUMP DRIVE';pj.osp-=dt;
if(pj.osp<=0&&C.en.length<9){cazaJ2('caza');cazaJ2(hay('caza2')<3?'caza2':'caza');pj.osp=2.6}
pj.zum=(pj.zum||0)-dt;if(pj.zum<=0&&pj.cuenta>1.4){pj.zum=4.6;sfx('cargaSalto')}
if(pj.cuenta<=0)pasa(6,0);break;
case 6:if(pj.ini){pj.ini=0;pj.fin=.001;p.inv=99;C.eb=[];C.rotulo='';C.cuenta='';sfx('saltoPro')}break}
if(pj.paso>3&&pj.paso<6)p.shield=Math.min(1,(p.shield||0)+dt/8);
if(pj.fin){pj.fin+=dt;const k=pj.fin*pj.fin;for(const e of C.en){e.y+=dt*(140+900*k);e.aturdido=1}C.eb=[];if(pj.fin>1){C.fx.length=0;C.nums.length=0}if(pj.fin>1.25&&C.estado==='jugando')terminar(true)}}

const BAY8=[0,32,8,40,2,34,10,42,48,16,56,24,50,18,58,26,12,44,4,36,14,46,6,38,60,28,52,20,62,30,54,22,3,35,11,43,1,33,9,41,51,19,59,27,49,17,57,25,15,47,7,39,13,45,5,37,63,31,55,23,61,29,53,21];
const TRAMAS={};
function trama(g,nivel,col,x=0,y=0,w=W,h=H){const n=Math.max(0,Math.min(16,Math.round(nivel*16)));if(!n)return;if(n>=16){g.fillStyle=col;g.fillRect(x,y,w,h);return}
const k=col+n;let pt=TRAMAS[k];if(!pt){const c=document.createElement('canvas');c.width=c.height=8*R;const q=c.getContext('2d');q.fillStyle=col;for(let i=0;i<64;i++)if(BAY8[i]<n*4)q.fillRect((i%8)*R,(i>>3)*R,R,R);pt=TRAMAS[k]=g.createPattern(c,'repeat')}
g.save();g.setTransform(1,0,0,1,0,0);g.fillStyle=pt;g.fillRect(x*R,y*R,w*R,h*R);g.restore()}
const facil=t=>t<0?0:t>1?1:t*t*(3-2*t);
const pant=(g,f)=>{g.save();g.globalCompositeOperation='source-over';g.globalAlpha=1;if(ZM!==1)g.scale(1/ZM,1/ZM);f();g.restore()};
function partir(g,t,max){const out=[];let l='';for(const w of t.split(' ')){const q=l?l+' '+w:w;if(g.measureText(q).width>max&&l){out.push(l);l=w}else l=q}if(l)out.push(l);return out}
function tecla(g,x,y,t){g.font='10px "Jersey 10"';const w=Math.max(12,Math.ceil(g.measureText(t).width)+8);figT(g,[x+2,y,x+w,y,x+w-2,y+11,x,y+11]);g.fillStyle='#050409';g.fill();g.fillStyle='#ffd91a';g.textAlign='center';g.fillText(t,x+w/2,y+8.6);g.textAlign='left';return w}
function control(g,x,y,ctrl,pinta){let w=0;const f='10px "Jersey 10"',txt=t=>{g.font=f;const a=g.measureText(t).width;if(pinta){g.fillStyle='#5a5268';g.fillText(t,x+w,y+8.6)}w+=a},tk=t=>{if(pinta)w+=tecla(g,x+w,y,t)+1.4;else{g.font=f;w+=Math.max(12,Math.ceil(g.measureText(t).width)+8)+1.4}};
if(ctrl==='mov'){if(TACTIL&&!PAD.on)txt(document.body.classList.contains('bandas')?`Drag the circle on the ${OPC.zurdo?'right':'left'}`:'Drag your finger across the screen');else if(PAD.on)txt('Move the stick');else{for(const a of['arr','izq','aba','der'])tk(aFrase(nomTecla(teclaDe(a))));w+=3;txt('or arrows')}}
else if(ctrl==='hab'){if(TACTIL&&!PAD.on)txt('Tap the yellow button');else tk(aFrase(etiquetaCtl('hab')))}
else txt(aFrase(ctrl));return w}
function globoT(g,x,y,w,h,punta){const forma=()=>{g.beginPath();g.roundRect(x,y,w,h,7)};g.lineJoin='round';g.strokeStyle='#050409';g.lineWidth=4;forma();g.stroke();figT(g,punta);g.stroke();g.fillStyle='#ffffff';forma();g.fill();figT(g,punta);g.fill()}
const nombreT=(g,t,x,y,col='#ffd91a',tx='#050409')=>{g.font='10px "Jersey 10"';const w=g.measureText(t).width+12;figT(g,[x+2.5,y,x+w,y,x+w-2.5,y+11,x,y+11]);g.fillStyle=col;g.fill();g.fillStyle=tx;g.textAlign='left';g.fillText(t,x+6,y+8.6);return w};
function bocadillo(g){const pj=C.pj,B=pj.boc;if(!B)return;const ship=C.ship,S=TACTIL?1.25:1,F='12px "Jersey 10"';
g.font=F;if(!B.lin||B.linS!==S){B.linS=S;B.lin=partir(g,B.txt,(ship?250:196)/(S>1?1.12:1))}
let w=0;for(const l of B.lin)w=Math.max(w,g.measureText(l).width);if(B.ctrl)w=Math.max(w,control(g,0,0,B.ctrl,false));g.font='10px "Jersey 10"';w=Math.max(w,g.measureText(B.quien).width+12);
const w1=Math.ceil(w)+18,h1=13+B.lin.length*11+(B.ctrl?15:0),k=Math.min(1,B.t/.1),sal=B.fija?1:Math.min(1,(B.dur-B.t)/.18);g.globalAlpha=Math.max(0,Math.min(k,sal));
w=Math.ceil(w1*S);const h=Math.ceil(h1*S);let x,y;
if(ship){
const id=B.q.c.id,ret=pj.ret[id]||(pj.ret[id]=RETR.trip(TRIPS[id]?id:vozId(id))),X=10,Y=H-78,A=acentoDe();figT(g,[X+5,Y,X+46,Y,X+41,Y+40,X,Y+40]);g.lineWidth=4;g.strokeStyle='#050409';g.lineJoin='round';g.stroke();g.save();figT(g,[X+5,Y,X+46,Y,X+41,Y+40,X,Y+40]);g.clip();losaT(g,[X,Y,X+46,Y,X+46,Y+40,X,Y+40],A);g.drawImage(ret,X+4,Y+5,ret.width*1.15,ret.height*1.15);g.restore();
x=X+58;y=Y+36-h;globoT(g,x,y,w,h,[x+3,y+h-16,x-8,y+h-7,x+3,y+h-7])}
else{const o=B.q;x=Math.max(8,Math.min(W-w-8,o.x-w/2));y=o.y-40-h;const yMin=x<236?62:34;if(y<yMin)y=o.y<yMin+h+40?Math.min(H-h-30,o.y+30):yMin;
const b=pj.bruto;if(b&&b.hp>0&&y<o.y&&b.x>x-12&&b.x<x+w+12&&b.y>y-14&&b.y<y+h+30)y=Math.min(H-h-30,o.y+30);
const ab=y>o.y,cx=Math.max(x+14,Math.min(x+w-14,o.x));globoT(g,x,y,w,h,ab?[cx-6,y+2,cx+5,y+2,o.x,y-9]:[cx-6,y+h-2,cx+5,y+h-2,o.x,Math.min(o.y-22,y+h+11)])}
g.save();g.translate(x,y);g.scale(S,S);nombreT(g,B.quien,6,-6);g.fillStyle='#050409';g.font=F;B.lin.forEach((l,i)=>g.fillText(l,9,16+i*11));
if(B.ctrl)control(g,9,h1-15,B.ctrl,true);g.restore();g.globalAlpha=1}
function megafonia(g){const M=C.pj.meg;if(!M)return;const S=TACTIL?1.2:1,F='13px "Jersey 10"';g.font=F;if(!M.lin)M.lin=partir(g,M.txt,270);let w=0;for(const l of M.lin)w=Math.max(w,g.measureText(l).width);w=Math.ceil(Math.max(w,130))+30;
const h=17+M.lin.length*12,k=Math.min(1,M.t/.12,(M.dur-M.t)/.2);if(k<=0)return;g.save();g.translate(((W-w*S)/2|0),46);g.scale(S,S);g.globalAlpha=k;const tb=OPC.calma?0:(C.t*9|0)%3,P=[],n=22;
for(let i=0;i<n*2;i++){const a=i/(n*2)*6.2832,q=i&1?0:7+h2r(i,tb+3)*6,c=Math.cos(a),s=Math.sin(a),e=1/Math.max(Math.abs(c)/(w/2),Math.abs(s)/(h/2));P.push(w/2+c*(e+q),h/2+s*(e+q*.8))}
figT(g,P);g.lineJoin='miter';g.lineWidth=5;g.strokeStyle='#050409';g.stroke();g.fillStyle='#ffffff';g.fill();nombreT(g,'Red Eye, over the loudspeaker',10,-6,acentoDe()[0],'#ffffff');g.fillStyle='#050409';g.font=F;g.textAlign='center';M.lin.forEach((l,i)=>g.fillText(l,w/2,19+i*12));g.textAlign='left';g.restore();g.globalAlpha=1}
function rotuloLugar(g){const r=C.pj.rot;if(!r||r.t>4.2)return;const k=facil(Math.min(r.t/.35,(4.2-r.t)/.35)),y=C.ship?62:H-118,A=acentoDe();g.save();g.font='30px "Jersey 10"';const w=g.measureText(r.b).width+46;g.translate(-(1-k)*(w+20),0);figT(g,[-6,y,w+12,y-4,w-2,y+42,-6,y+48]);g.lineWidth=5;g.strokeStyle='#050409';g.stroke();losaT(g,[-6,y,w+12,y-4,w-2,y+42,-6,y+48],A);g.fillStyle='#050409';g.font='11px "Jersey 10"';g.textAlign='left';g.fillText(r.a,14,y+12);tituloT(g,r.b,13,y+36,30,{giro:-.03});g.restore()}
function alarmas(g,pts,L=190){const A=acentoDe();g.save();pts.forEach(([X,Y],i)=>{const a=C.t*2.6+i*1.7;g.globalAlpha=OPC.calma?.12:.2;g.fillStyle=A[0];g.beginPath();g.moveTo(X,Y);g.lineTo(X+Math.cos(a-.24)*L,Y+Math.sin(a-.24)*L);g.lineTo(X+Math.cos(a+.24)*L,Y+Math.sin(a+.24)*L);g.fill();g.globalAlpha=1;g.fillStyle='#050409';g.fillRect(X-3,Y-3,6,6);g.fillStyle=(C.t*5.2+i|0)%2&&!OPC.calma?'#ffffff':A[0];g.fillRect(X-2,Y-2,4,4)});g.restore()}
function flecha(g,X,Y,dir){g.save();g.translate(X|0,Y|0);if(dir)g.rotate(Math.PI/2);for(let i=0;i<9;i++){g.fillStyle=OUT;g.fillRect(-i-1,i-1,2*i+3,3)}for(let i=0;i<9;i++){g.fillStyle=i<2?'#ffffff':'#5cff9a';g.fillRect(-i,i,2*i+1,1)}
g.fillStyle=OUT;g.fillRect(-4,8,9,11);g.fillStyle='#5cff9a';g.fillRect(-3,9,7,9);g.restore()}
function sueloJ1(g){const pj=C.pj;
if(C.fondoK.includes('bodegaG')){alarmas(g,PJG.bal);
if(pj.ab>0){const a=facil(pj.ab)*40,X=W/2;g.fillStyle='#05060c';g.fillRect(X-a,3,a*2,WTE-6);g.fillStyle='#1c2436';g.fillRect(X-a,3,a*2,2);trama(g,.5*pj.ab,'#2a3852',X-a,5,a*2,WTE-8);
const b=(C.t*4|0)%2;g.fillStyle=b?'#5cff9a':'#2a8a5a';g.fillRect(X-50,8,3,3);g.fillRect(X+47,8,3,3)}
if(C.puerta)flecha(g,W/2,30+Math.sin(C.t*6)*3,0)}
else{alarmas(g,PJG.balM,150);
const k=PJG.k,fl=(3+((C.t*30|0)%3)*1.2)*k,LL=P.nave.up.motor>=3?['#2a6ad8','#7fd8ff','#e8fbff']:['#d8641e','#ffb35a','#ffe6b8'];
for(const[ex,ey]of PJG.eng){g.fillStyle=LL[0];g.fillRect(ex-2*k,ey,4*k,fl);g.fillStyle=LL[1];g.fillRect(ex-2*k,ey,4*k,fl*.6);g.fillStyle=LL[2];g.fillRect(ex-k,ey,2*k,fl*.3)}
if(pj.esc>0){const[ex,ey]=PJG.esc,a=facil(pj.esc);g.fillStyle='#ffe2a8';g.fillRect(ex-4,ey-13*a,8,26*a);g.fillStyle='#fff6dc';g.fillRect(ex-2,ey-9*a,5,18*a);
g.save();g.globalCompositeOperation='lighter';g.fillStyle='#ffb860';for(const[an,al]of[[26,.1],[16,.12]]){g.globalAlpha=al*a;g.beginPath();g.moveTo(ex-4,ey-11);g.lineTo(ex-96,ey-11-an);g.lineTo(ex-96,ey+11+an);g.lineTo(ex-4,ey+11);g.fill()}g.restore()}}}
function aireJ1(g){const pj=C.pj;
if(C.fondoK.includes('bodegaG')){if(PJG.grua)g.drawImage(PJG.grua,WTE,62)}
else{const[ex,ey]=PJG.esc;
if(pj.cont&&pj.paso<9){const x=ex-34,y=ey-50,w=52,k=1-pj.cuenta/25,par=pj.parada;g.fillStyle=OUT;g.fillRect(x-1,y-1,w+2,19);g.fillStyle='#12141c';g.fillRect(x,y,w,17);g.fillStyle=par?'#c8324e':'#d8b84a';g.fillRect(x,y,w,.8);
g.fillStyle='#262a36';g.fillRect(x+3,y+12,w-6,3);g.fillStyle=par?((C.t*6|0)%2?'#ff4d6d':'#7a1a2a'):'#ffd34d';g.fillRect(x+3,y+12,(w-6)*k,3);
const n=Math.ceil(pj.cuenta);num(g,n,x+w/2-(n>9?8:4),y+1.6,par&&(C.t*6|0)%2?'#ff4d6d':'#f0ead8');
g.fillStyle=OUT;g.beginPath();g.moveTo(x+w/2-4,y+18);g.lineTo(x+w/2+4,y+18);g.lineTo(x+w/2,y+23);g.fill()}
if(pj.paso===9&&pj.esc>=1&&!pj.fin)flecha(g,ex-26+Math.sin(C.t*6)*3,ey,1)}
rotuloLugar(g);megafonia(g);bocadillo(g);
if(pj.intro>0){const a=facil(pj.intro)*(W/2+2);for(const s of[-1,1]){const x0=s<0?0:W-a;g.fillStyle='#0b0c12';g.fillRect(x0,0,a,H);g.fillStyle='#1b1e2a';for(let j=10;j<H;j+=44)g.fillRect(x0,j,a,1);
const xb=s<0?a-7:W-a;for(let j=0;j<H;j+=8){g.fillStyle=((j/8)|0)%2?'#c9a227':'#121212';g.fillRect(xb,j,7,8)}g.fillStyle='#05060a';g.fillRect(s<0?a-1:W-a,0,1,H)}}
if(pj.fin){trama(g,Math.min(1,pj.fin/.26),'#ffe8b8');const c=facil((pj.fin-.3)/.3)*(H/2+1);if(c>0){g.fillStyle='#05060a';g.fillRect(0,0,W,c);g.fillRect(0,H-c,W,c)}}}
function sueloJ2(g){const pj=C.pj,p=C.pl;pant(g,()=>{
if(pj.garfio)g.drawImage(pj.garfio,Math.round(-46-pj.gy*.12),Math.round(pj.gy));
for(const q of pj.deb){g.fillStyle=q.c;g.fillRect(q.x|0,q.y|0,q.w,pj.fin?q.h+pj.fin*pj.fin*40*q.z:q.h)}
if(pj.fin){const L=pj.fin*pj.fin*210;for(const s of STARS){const x=((s.x-C.t*3*s.z)%W+W)%W,y=(s.y+C.t*1.5*s.z)%H;g.fillStyle=s.z===3?'#ffffff':s.z===2?'#bcd4ff':'#6a82c0';g.fillRect(x,y,s.z===3?1:.67,L*(.4+s.z*.3))}}});
if(pj.paso===2){g.fillStyle='#ffd34d';g.globalAlpha=.6;const n=150,o=C.t*.2;for(let a=0;a<n;a++){if(a%3===2)continue;const an=a/n*6.283+o;g.fillRect(p.x+Math.cos(an)*260-1,p.y+Math.sin(an)*260-1,2,2)}g.globalAlpha=1}
if(pj.paso===4)for(const d of C.dr)if(d.tipo==='repuestos'&&(C.t*5|0)%2){g.fillStyle='#fff';g.fillRect(d.x-7,d.y-.5,14,1);g.fillRect(d.x-.5,d.y-7,1,14)}}
function aireJ2(g){const pj=C.pj,p=C.pl,e=pj.S;g.save();g.globalCompositeOperation='source-over';g.globalAlpha=1;
if(e&&e.hp>0&&e.fase===1&&(C.t*14|0)%2){g.fillStyle='#ff4d6d';const dx=p.x-e.x,dy=p.y-e.y,d=Math.hypot(dx,dy)||1;for(let r=22;r<d-10;r+=5)g.fillRect(e.x+dx/d*r-.75,e.y+dy/d*r-.75,1.5,1.5)}
g.restore();
pant(g,()=>{rotuloLugar(g);bocadillo(g);
if(pj.intro>0)trama(g,pj.intro,'#fff0d8');
if(pj.fin>.86)trama(g,(pj.fin-.86)/.3,'#f4fbff')})}

const tramo=()=>C&&C.cfg&&C.cfg.guion;
GANCHOS.push({
sala(k){if(tramo()!=='j1')return;if(k==='muelle')entraMuelle();else iniJ1()},
inicio(){const t=tramo();if(t==='j2')iniJ2();if(t)C.combos=[]},
actualiza(dt){const t=tramo();if(!t||!C.pj)return;t==='j1'?actJ1(dt):actJ2(dt)},
baja(e){if(tramo()&&C.pj)C.pj.bajas++},
dibujaSuelo(g){const t=tramo();if(!t||!C.pj)return;t==='j1'?sueloJ1(g):sueloJ2(g)},
dibujaAire(g){const t=tramo();if(!t||!C.pj)return;if(t==='j1'){g.save();g.globalCompositeOperation='source-over';g.globalAlpha=1;aireJ1(g);g.restore()}else aireJ2(g)}});
{const _ms=mostrarSubida;mostrarSubida=function(op,cb,o){_ms(op,cb,o);if(tramo()!=='j1'||!C.pj||C.pj.nivelHecho)return;const pj=C.pj;pj.nivelHecho=1;pj.subio=1;C.topeXp=1;
const q=pj.T2,L=LIN.nivel,[d,para]=tocaVoz(archVoz('nivel',q.c,pj.fem));if(pj.vozPara){try{pj.vozPara()}catch(e){}}pj.vozPara=para;pj.colaV.length=0;pj.boc=null;pj.vozFin=pj.T+.4;
const m=UI.querySelector('.capa:last-child .modal');if(m){const e=document.createElement('p');e.className='grito-pj';e.innerHTML=`<b>${q.c.n.split(' ')[0].toUpperCase()}</b> ${L.t}`;m.insertBefore(e,m.querySelector('.grid'))}}}

function jugar(cfg,cb){cerrarModales();escena='combate';iniciarCombate({...cfg},cb)}
window.prologoJugable=function(fin){cargaVocesJ();let entero=1;
const cierra=()=>{MUS.forzado=null;if(P){P.cap.vida=statsCap(P).vidaMax;P.nave.casco=cascoMax(P);P.trip.forEach(c=>c.ko=0)}
if(entero){LEG.huida=1;guardarLegado()}fin()};
const j2=()=>jugar(J2,()=>cinematica('a2b',cierra,cierra));
MUS.forzado='prologo';MUS.intForzado=3;
jugar(J1,r=>{MUS.forzado=null;if(r.cfg.saltado){entero=0;cinematica('a2',cierra,cierra);return}cinematica('a2a',j2,j2)})};
window.PROLOGO_J={J1,J2,jugar,LIN,MEG,PJG,archVoz,dosTripulantes,cargaVocesJ};
})();
;
const K_REVCINE='lsl_revision_cine';
const REVCINE=[['a1','A1 · Prólogo: la huida de Puerto Garfio'],['a2','A2 · Soltar amarras'],['a3','A3 · La carta se agrieta'],
['b1','B1 · El eco frío'],['b2','B2 · El Anciano canta'],['c1','C1 · La colmena despierta'],['c2','C2 · Hay otra que canta'],
['d1','D1 · La llave rota'],['d2','D2 · Lo que guardamos (final cálido)'],['d3','D3 · Lo que es tuyo (final frío)'],
['e1','E1 · La llave entera'],['e2','E2 · La puerta se abre'],['e3','E3 · Cruzar (con el epílogo)'],['e4','E4 · Sellar (con el epílogo)'],
['e5','E5 · Epílogo y el Comprador'],['f4','F4 · Una luz más']];
let revCap='varo';
const notasRev=()=>leer(K_REVCINE,{});
const textoNotasRev=()=>{const N=notasRev();return'Revisión de cinemáticas · versión '+VERSION+'\n\n'+REVCINE.map(([id,n])=>`## ${n}\n${(N[id]||'').trim()||'(sin notas)'}`).join('\n\n')+'\n'};
const partidaRev=cap=>({cap:{id:cap,vida:20,nivel:1,xp:0},trip:[{id:'rook',n:TRIPS.rook.n,rol:'artillera',ko:0},{id:'ondo',n:TRIPS.ondo.n,rol:'mecanico',ko:0}],sector:1,
nave:{id:'mula',casco:0,up:{canon:1,torretas:0,motor:1,escudo:0,blindaje:0,garfio:0},salas:{camarotes:1,esclusa:1,armeria:1,bodega:1,enfermeria:0,puente:1}}});
function verRevCine(id){try{audio()}catch(e){}
const prevP=P,prevD=OPC.dialogos;P=partidaRev(revCap);OPC.dialogos=true;cerrarModales();
const fin=()=>{P=prevP;OPC.dialogos=prevD;irTitulo();abrirRevisionCine(id)};
if(id==='a1')cinematicaA1(fin);else cinematicaPeli(id,fin)}
function abrirRevisionCine(foco){const N=notasRev(),esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;');
const filas=REVCINE.map(([id,n])=>`<div class="rc-fila" data-id="${id}"><div class="rc-cab"><b>${n}</b><button class="btnf" data-a="ver_${id}">▶ Ver</button></div>
  <textarea class="rc-nota" data-id="${id}" rows="2" placeholder="Qué está bien y qué no…">${esc(N[id]||'')}</textarea></div>`).join('');
const caps=Object.entries(CAPITANES).map(([id,c])=>`<option value="${id}"${id===revCap?' selected':''}>${c.n}</option>`).join('');
const acc={cerrar:cerrarModales,copiar:()=>{const t=textoNotasRev();(navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(()=>avisoRev('Notas copiadas')).catch(()=>avisoRev('No se ha podido copiar: usa «Ver todas las notas»'))},
todas:()=>{const v=modal(`<h3>Todas las notas</h3><span class="dim">Selecciónalo todo, cópialo y pégalo donde quieras.</span><textarea class="rc-todo" readonly rows="16">${esc(textoNotasRev())}</textarea>
   <div class="fila"><button data-a="volver">Volver</button></div>`,{volver:()=>v.remove()},'modal panel rc-modal');const t=v.querySelector('textarea');t.focus();t.select()}};
for(const[id]of REVCINE)acc['ver_'+id]=()=>verRevCine(id);
const d=modal(`<div class="rc"><span class="lbl">Provisional · solo para revisar</span><h3>Revisar cinemáticas</h3>
  <div class="fila rc-top"><label class="lbl">Capitán <select class="rc-cap">${caps}</select></label><span class="dim rc-aviso">Las notas se guardan solas en este navegador.</span></div>
  <div class="rc-lista">${filas}</div>
  <div class="fila"><button class="sec" data-a="copiar">Copiar notas</button><button class="sec" data-a="todas">Ver todas las notas</button><button data-a="cerrar">Cerrar</button></div></div>`,acc,'modal panel rc-modal');
d.querySelector('.rc-cap').onchange=e=>{revCap=e.target.value};
d.querySelectorAll('.rc-nota').forEach(t=>{t.addEventListener('keydown',e=>e.stopPropagation());t.addEventListener('input',()=>{const M=notasRev();M[t.dataset.id]=t.value;localStorage.setItem(K_REVCINE,JSON.stringify(M))})});
if(foco){const f=d.querySelector(`.rc-fila[data-id="${foco}"]`);if(f){f.scrollIntoView({block:'center'});const t=f.querySelector('textarea');t&&t.focus()}}
return d}
function avisoRev(t){const s=document.querySelector('.rc-aviso');if(s){s.textContent=t;setTimeout(()=>{if(s.isConnected)s.textContent='Las notas se guardan solas en este navegador.'},2500)}}
;
