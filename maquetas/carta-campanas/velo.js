/* Maqueta · cartas de las campañas: El corazón del Velo (juego/js/velo.js, docs/campana-velo.md).
   Paleta «hielo blanco» elegida para el Velo: cristal casi blanco con reflejos azules; violeta en el Archivo;
   gris y oro para la expedición de la Armada del capitán Venn. Destinos en diseño 48, lugares en diseño 96. */
(()=>{
/* colores */
const HB='#f4fbff',H1='#d8eef8',H2='#a8d4ea',H3='#6a9cbc',H4='#3e6888',H5='#22405c',GL='#7ddcf7',GL2='#e8fbff',
 VI1='#e8dcff',VI2='#c79bff',VI3='#8a6ad8',VI4='#4e3a98',VI5='#2a2050',
 OR='#c9a227',OR2='#ffd34d',OR3='#8a6a18',G1='#8a94a0',G2='#5a6470',G3='#3e4650',G4='#2a3038',ROSA='#ff7ab6',LUZ='#fff4c8';
const CRI=[H1,H2,H4,HB],CRV=[VI1,VI2,VI4,'#ffffff'],CRA=[H2,H3,H5,H1];
/* cristal de tres caras (base en x,y; w medio ancho; h alto), cara izquierda iluminada */
function cris(g,x,y,w,h,c=CRI,rot=0){g.save();g.translate(x,y);g.rotate(rot);const s=Math.min(w*1.1,h*.4);
 PL(g,[[0,-h],[-w*.25,-h+s],[-w*.25,w*.2],[-w,0],[-w,-h+s]],c[0]);
 PL(g,[[0,-h],[w*.4,-h+s],[w*.4,w*.25],[0,w*.45],[-w*.25,w*.2],[-w*.25,-h+s]],c[1]);
 PL(g,[[0,-h],[w,-h+s],[w,0],[w*.4,w*.25],[w*.4,-h+s]],c[2]);
 if(h>5)L(g,-w*.62,-h+s+.6,-w*.62,-.8,c[3],Math.max(.7,w*.22));g.restore()}
/* punto de luz: halo, color y centro blanco */
function luz(g,x,y,r,col=GL,halo){if(halo){C(g,x,y,r*1.7,halo)}C(g,x,y,r,col);C(g,x-r*.15,y-r*.15,r*.55,'#ffffff')}
/* banco de niebla: círculos unidos, con la parte de abajo más oscura */
function bruma(g,cs,c1='#c8dce6',c2='#8aa6b8',c3='#e8f4fa'){cs.forEach(([x,y,r])=>C(g,x,y+r*.25,r,c2));cs.forEach(([x,y,r])=>C(g,x,y,r*.92,c1));cs.forEach(([x,y,r])=>C(g,x-r*.25,y-r*.3,r*.45,c3))}
/* silueta de un capitán (de pie, gabán) */
function figura(g,x,y,k,c1,c2,brillo){E(g,x,y-9*k,2.6*k,2.8*k,c1);PL(g,[[x-3.2*k,y-6*k],[x+3.2*k,y-6*k],[x+4.4*k,y+5*k],[x-4.4*k,y+5*k]],c1);
 PL(g,[[x,y-6*k],[x+3.2*k,y-6*k],[x+4.4*k,y+5*k],[x,y+5*k]],c2);R(g,x-3*k,y+5*k,2*k,3*k,c2);R(g,x+1*k,y+5*k,2*k,3*k,c2);
 R(g,x+3.6*k,y-3*k,2.6*k,3.6*k,brillo||OR2)}
/* roca helada */
const HIELO=['#6a8aa0','#9ab8c8','#44607a','#c8e0ec'],ROCAV=['#3a3450','#544a70','#241e36','#7a6a98'];

/* ===================== destinos: el planeta de cada sector (diseño 48) ===================== */
const planNiebla=g=>{C(g,24,26,16,'#4a6a82');g.save();g.beginPath();g.arc(24,26,16,0,7);g.clip();C(g,21,23,15,'#7aa0b8');C(g,19,21,11,'#a0c4d6');
 E(g,16,13,12,4,'#e8f4fa');E(g,24,40,16,3,'#c8dce6');[[30,22,2.4],[18,30,1.8],[28,33,1.5]].forEach(([x,y,r])=>{C(g,x,y,r,'#5a7e96');A(g,x,y,r,3.4,5.8,'#c8e0ec',1)});
 C(g,34,35,14,'rgba(10,20,34,.5)');g.restore();
 /* bandas de niebla que envuelven el planeta, con luces dentro */
 bruma(g,[[5,27,4],[11,25,5],[18,27,4.4],[25,24.5,4.6],[32,26.5,4.4],[39,25,4.8],[44,27,3.4]]);bruma(g,[[29,9,3],[34,8,3.6],[39,10,2.6]]);
 luz(g,14,25,1.5,OR2);luz(g,33,25.5,1.5,GL);luz(g,37,8.5,1.1,GL);R(g,8,40,1.4,1.4,H2);R(g,42,40,1.2,1.2,H2)};
const planCristal=g=>{C(g,24,26,15,'#2e5a7a');g.save();g.beginPath();g.arc(24,26,15,0,7);g.clip();
 PL(g,[[8,20],[20,9],[28,18],[18,28]],'#8ac0dc');PL(g,[[20,9],[34,10],[28,18]],'#b8e0f0');PL(g,[[28,18],[34,10],[40,22],[32,30]],'#5a92b4');PL(g,[[8,20],[18,28],[12,38]],'#6aa4c4');
 PL(g,[[18,28],[32,30],[26,42],[12,38]],'#4a7c9c');PL(g,[[32,30],[40,22],[40,36],[26,42]],'#2a4a68');L(g,20,9,18,28,'#e8fbff',.8);L(g,18,28,32,30,'#c8ecf8',.7);g.restore();
 /* agujas de cristal que salen de la superficie */
 cris(g,12,15,2.6,10,CRI,-.7);cris(g,21,12,2.2,9,CRI,-.15);cris(g,36,14,2.4,9,CRA,.6);cris(g,39,33,2,7,CRA,2.1);
 L(g,6,4,6,10,'#ffffff',1);L(g,3,7,9,7,'#ffffff',1);C(g,6,7,1,'#ffffff');R(g,42,6,1.4,1.4,GL)};
const planArchivo=g=>{C(g,24,25,16,'#2a2246');g.save();g.beginPath();g.arc(24,25,16,0,7);g.clip();C(g,21,22,15,'#3e3266');C(g,18,19,10,'#4e4280');
 /* estanterías talladas en la superficie, con glifos encendidos */
 [14,20,26,32,38].forEach((y,i)=>{R(g,4,y,40,1.4,'#1a1430');for(let x=6+i%2*3;x<44;x+=5)R(g,x,y-3.6,3,3.4,(x+i)%3?'#6a5aa8':'#9a8ad8')});
 [[13,16.4],[27,22.4],[19,28.4],[34,34.4],[24,10.4]].forEach(([x,y])=>R(g,x,y,1.6,1.8,VI2));C(g,34,34,14,'rgba(8,4,20,.5)');g.restore();
 /* anillo de glifos */
 g.save();g.strokeStyle='#8a7ac8';g.lineWidth=1.4;g.beginPath();g.ellipse(24,27,22,5,-.18,.1,3.04);g.stroke();g.restore();
 [[5,29],[12,31],[21,32],[30,30.5],[39,27.5],[44,24]].forEach(([x,y],i)=>{R(g,x-1.2,y-1.4,2.4,2.8,i%2?VI2:GL);R(g,x-.4,y-.8,.8,1.6,'#ffffff')})};

/* ===================== sector 1 · los Bancos de niebla ===================== */
/* el Faro */
const faroA=g=>{/* el haz dorado */g.globalAlpha=.5;PL(g,[[50,16],[95,0],[95,42],[50,30]],'#fff0b0');g.globalAlpha=1;g.globalAlpha=.75;PL(g,[[50,20],[95,13],[95,28],[50,26]],'#fffbe6');g.globalAlpha=1;
 /* la torre de cristal, ancha abajo */PL(g,[[22,84],[58,84],[46,38],[34,38]],H4);PL(g,[[22,84],[40,84],[40,38],[34,38]],H2);PL(g,[[30,84],[40,84],[40,38],[37,38]],H1);
 [50,62,74].forEach(y=>L(g,23+(84-y)*.24,y,57-(84-y)*.24,y,H5,1.4));L(g,28,80,36,44,HB,1.6);
 cris(g,20,86,5,18,CRI,-.35);cris(g,60,86,5,16,CRA,.35);cris(g,29,88,4,12,CRI,-.1);cris(g,52,88,4,11,CRA,.15);
 /* la lente */R(g,30,34,20,5,G3);C(g,40,22,15,'#3a4a64');C(g,40,22,12.5,'#c8ecf8');A(g,40,22,9.5,0,7,'#8ac4e0',1.6);A(g,40,22,6.5,0,7,'#8ac4e0',1.4);C(g,40,22,4.5,'#fff4b0');C(g,39,21,2.2,'#ffffff');
 PL(g,[[28,10],[40,3],[52,10]],G3);R(g,39,0,2,4,G1);
 /* la niebla tapa el pie */bruma(g,[[6,84],[16,88],[30,91],[46,90],[60,91],[74,88],[86,85],[92,90]].map(([x,y],i)=>[x,y,7+i%3]));luz(g,14,82,1.8,OR2);luz(g,80,83,1.8,GL)};
const faroB=g=>{/* el ojo de la niebla: una lente gigante medio hundida en un banco de niebla, con el haz girando */
 g.globalAlpha=.5;PL(g,[[52,34],[94,4],[95,30],[60,46]],'#fff0b0');g.globalAlpha=1;
 A(g,48,48,42,3.5,4.6,'#8ab0c8',2.4);A(g,48,48,42,4.75,5.0,'#8ab0c8',2.4);PL(g,[[60,4],[67,8],[59,10]],'#8ab0c8');
 /* el marco con sus radios */for(let i=0;i<12;i++){const a=i/12*6.283;L(g,48+Math.cos(a)*22,46+Math.sin(a)*22,48+Math.cos(a)*31,46+Math.sin(a)*31,G2,3)}
 C(g,48,46,28,'#2a3a52');C(g,48,46,25,'#4a6a8a');C(g,48,46,23,'#a8dcf0');C(g,45,43,19,'#c8ecf8');
 [19,14,9].forEach((r,i)=>A(g,48,46,r,0,7,i%2?'#e8fbff':'#7ab8d8',1.6));C(g,48,46,6.5,OR2);C(g,48,46,4.5,'#fff4b0');C(g,46,44,2.4,'#ffffff');
 PL(g,[[30,30],[38,24],[34,34]],'#ffffff');
 /* la niebla */bruma(g,[[4,74],[14,70],[26,74],[38,70],[50,74],[62,70],[74,74],[86,70],[94,76],[10,86],[30,86],[50,86],[70,86],[88,86]].map(([x,y],i)=>[x,y,8+i%3*2]));
 luz(g,20,72,2,OR2);luz(g,66,73,2,GL);luz(g,44,84,1.6,GL)};
const faroC=g=>{/* el iceberg encendido: la lente atrapada dentro de un témpano, la luz sale por las grietas */
 g.globalAlpha=.5;PL(g,[[64,40],[95,26],[95,56],[66,50]],'#fff0b0');g.globalAlpha=1;
 PL(g,[[8,60],[16,30],[30,14],[46,6],[60,16],[72,12],[84,34],[80,62],[66,80],[40,86],[20,80]],H4);
 PL(g,[[8,60],[16,30],[30,14],[46,6],[52,30],[38,44],[24,62]],H2);PL(g,[[16,30],[30,14],[46,6],[40,22],[26,32]],H1);PL(g,[[52,30],[60,16],[72,12],[84,34],[66,44]],H3);
 PL(g,[[24,62],[38,44],[52,30],[66,44],[80,62],[66,80],[40,86],[20,80]],'#4e7898');L(g,22,36,14,56,HB,1.8);L(g,34,18,28,26,HB,1.4);
 /* la lente dentro del hielo */C(g,46,48,15,'#6aa0c0');C(g,46,48,12,'#c8ecf8');A(g,46,48,8.5,0,7,'#8ac4e0',1.4);C(g,46,48,5.6,'#fff4b0');C(g,45,47,2.6,'#ffffff');
 /* grietas por las que sale la luz */[[46,48,30,74],[46,48,66,44],[46,48,58,24],[46,48,22,56],[46,48,52,80]].forEach(([a,b,c,d])=>{L(g,a,b,c,d,'#ffe9a0',2);L(g,a,b,c,d,'#ffffff',.8)});
 /* jirones de niebla */bruma(g,[[4,82],[14,86],[24,90],[70,88],[82,86],[92,82]].map(([x,y],i)=>[x,y,6+i%2*2]));bruma(g,[[78,8],[86,6],[92,10]].map(([x,y])=>[x,y,4.5]));
 cris(g,88,72,2.6,8,CRI,.5);cris(g,6,24,2.4,8,CRI,-.5)};
/* la corbeta de Venn: cuña gris y oro de la Armada, con el plato tractor dorado bajo la proa */
function corbeta(g,x,y,k,cristal){g.save();g.translate(x,y);g.scale(k,k);
 R(g,-44,-14,8,8,'#ffb547');R(g,-44,4,8,8,'#ffb547');R(g,-47,-12,4,4,'#fff0c0');R(g,-47,6,4,4,'#fff0c0');
 PL(g,[[-38,-20],[18,-20],[44,0],[18,18],[-38,18]],G3);PL(g,[[-36,-17],[16,-17],[40,0],[16,15],[-36,15]],G2);PL(g,[[-36,-17],[16,-17],[38,-2],[-36,-2]],G1);
 R(g,-36,3,52,3,OR);PL(g,[[16,3],[38,3],[34,6],[16,6]],OR);[-28,-18,-8,2].forEach(x=>{R(g,x,8,4,3,'#1a1e26');R(g,x+.8,8.6,2.4,1.8,'#9ff0ff')});
 R(g,-24,-28,26,10,G2);R(g,-24,-28,26,2.4,G1);R(g,-18,-24,16,3,'#2a3a48');[-16,-10,-4].forEach(x=>R(g,x,-23.6,3,2,'#9ff0ff'));
 L(g,-16,-28,-22,-40,'#9aa3b4',1.6);L(g,-6,-28,2,-42,'#9aa3b4',1.6);C(g,-22,-40,2,OR2);C(g,2,-42,2,'#ff6a4a');
 if(cristal){cris(g,-32,-17,5,16,CRI,-.35);cris(g,-14,-17,4.4,14,CRV,.05);cris(g,6,-16,4,12,CRA,.45);cris(g,-26,17,4.6,14,CRI,3.0);cris(g,-6,17,4.4,13,CRV,3.2);cris(g,12,15,3.6,10,CRA,3.5);
  L(g,-30,0,30,0,H2,1.4);C(g,36,-4,6.5,OR);C(g,36,-4,5,'#3a4a64');C(g,36,-4,3.8,GL);C(g,35,-5,1.8,'#ffffff');L(g,40,0,44,10,OR,1.2)}
 else{/* el plato tractor */R(g,22,14,4,6,G3);E(g,24,22,10,4,OR3);E(g,24,21,9,3,OR);E(g,24,21,5,1.6,OR2)}
 g.restore()}
const venn1A=g=>{g.globalAlpha=.45;PL(g,[[66,58],[82,58],[88,80],[60,80]],GL);g.globalAlpha=1;roca2(g,74,84,8,HIELO,2);corbeta(g,48,38,1,0);
 cris(g,10,82,3,9,CRI,-.4);cris(g,30,88,2.4,7,CRI,.3)};
const venn1B=g=>{/* la perforadora: la expedición taladrando un témpano para sacar cristales */
 roca2(g,48,64,32,HIELO,4);PL(g,[[30,60],[46,70],[58,62],[66,76]],'#2a4058');[[30,60],[46,70],[58,62]].forEach(([x,y])=>cris(g,x,y,3,8,CRI,-.2));
 /* la torre de la perforadora */L(g,40,46,47,6,G1,3);L(g,56,46,49,6,G1,3);[16,26,36].forEach(y=>L(g,40+(46-y)*.175,y,56-(46-y)*.175,y,G2,2));
 L(g,42,36,54,26,G3,1.6);L(g,54,36,42,26,G3,1.6);R(g,44,2,8,6,G3);R(g,44,2,8,2,OR);L(g,48,8,48,58,'#c8ccd4',2.4);PL(g,[[45,56],[51,56],[48,64]],OR2);
 /* módulo de la expedición y su bandera */R(g,62,38,22,12,G2);R(g,62,38,22,3,G1);R(g,62,46,22,2,OR);[65,71,77].forEach(x=>R(g,x,41.5,3,3,'#9ff0ff'));
 E(g,22,46,11,7,G2);E(g,20,44,8,4,G1);R(g,11,46,22,4,G3);R(g,14,47,3,2,'#ffd34d');R(g,24,47,3,2,'#ffd34d');
 L(g,82,38,82,20,'#9aa3b4',1.4);PL(g,[[82,20],[94,23],[82,27]],OR);
 /* cajas de muestras con cristales */[[64,52],[72,54]].forEach(([x,y])=>{R(g,x,y,7,6,'#6a6250');R(g,x+2,y+1.5,3,3,GL)});
 /* focos */luz(g,12,40,1.8,OR2);luz(g,86,48,1.6,OR2);bruma(g,[[4,90],[14,92],[82,92],[92,90]].map(([x,y])=>[x,y,5]))};
const venn1C=g=>{/* el cristal remolcado: la corbeta arrastra con el rayo tractor un cristal enjaulado */
 corbeta(g,56,24,.72,0);g.globalAlpha=.42;PL(g,[[66,40],[78,40],[60,70],[24,70]],GL);g.globalAlpha=1;
 cris(g,38,90,10,32,CRI,-.12);cris(g,24,90,5,14,CRI,-.5);cris(g,52,90,5,12,CRA,.5);luz(g,36,70,3,GL);
 /* la jaula de oro */[16,28,40,52,60].forEach((x,i)=>L(g,x,54+(i%2)*2,x+(i<2?-2:2),92,OR,1.8));L(g,14,56,62,54,OR2,2.4);L(g,12,92,64,92,OR,2.4);L(g,38,54,38,46,OR,1.6);L(g,30,46,48,46,OR,1.6);
 bruma(g,[[74,82],[84,86],[92,80]].map(([x,y])=>[x,y,6]));bruma(g,[[4,30],[10,26],[16,31]].map(([x,y])=>[x,y,5]));luz(g,10,28,1.6,OR2)};

/* ===================== sector 2 · las Salas de Cristal ===================== */
/* el Coro: tres cristales que cantan una secuencia (rosa, azul y oro) */
const BOCA=[ROSA,GL,OR2];
function cantor(g,x,y,w,h,col,rot=0,c=CRI){cris(g,x,y,w,h,c,rot);g.save();g.translate(x,y);g.rotate(rot);E(g,0,-h*.42,w*.42,w*.7,'#1e2a40');E(g,0,-h*.42,w*.3,w*.5,col);E(g,-w*.08,-h*.46,w*.13,w*.22,'#ffffff');g.restore()}
const ondas=(g,x,y,r,col,a0,a1)=>{A(g,x,y,r,a0,a1,col,2.2);A(g,x,y,r+5,a0+.15,a1-.15,col,2)};
const coroA=g=>{/* el trío en órbita: tres cristales en triángulo alrededor de una luz, unidos por su canto */
 g.save();g.strokeStyle='#5a8ab0';g.lineWidth=2.2;g.beginPath();g.ellipse(48,52,38,20,0,0,7);g.stroke();g.restore();
 L(g,48,26,20,64,'#8ab8d8',1.4);L(g,20,64,76,64,'#8ab8d8',1.4);L(g,76,64,48,26,'#8ab8d8',1.4);luz(g,48,52,6,GL2,'#4a7aa0');
 cantor(g,48,38,8,30,BOCA[1]);cantor(g,20,78,7,24,BOCA[0],-.25);cantor(g,76,78,7,24,BOCA[2],.25,CRA);
 ondas(g,48,26,9,GL,3.6,5.8);ondas(g,14,62,8,ROSA,3.2,4.9);ondas(g,82,62,8,OR2,4.5,6.2);[[6,10],[90,20],[86,92],[4,92]].forEach(([x,y])=>R(g,x,y,1.6,1.6,H2))};
const coroB=g=>{/* el anfiteatro: una geoda partida, forrada de cristales, con los tres cantores en el fondo */
 g.save();g.beginPath();g.moveTo(2,40);g.arc(48,40,46,0,Math.PI);g.closePath();g.fillStyle='#3a3450';g.fill();g.beginPath();g.moveTo(10,40);g.arc(48,40,38,0,Math.PI);g.closePath();g.fillStyle='#1a2236';g.fill();g.restore();
 PL(g,[[2,40],[10,40],[14,60],[6,58]],'#544a70');A(g,48,40,42,.2,2.9,'#6a5e88',2.6);
 for(let i=1;i<12;i++){const a=i/12*Math.PI,x=48+Math.cos(a)*37,y=40+Math.sin(a)*37;cris(g,x,y,3,8,i%2?CRI:CRA,a-Math.PI/2)}
 [[54,3],[66,4],[74,5]].forEach(([y,i])=>R(g,48-(80-y)*.7,y,(80-y)*1.4,2,'#2e3a54'));
 cantor(g,28,64,7,24,BOCA[0],-.2);cantor(g,48,62,8,32,BOCA[1]);cantor(g,68,64,7,24,BOCA[2],.2,CRA);
 ondas(g,48,26,10,GL,3.7,5.7);ondas(g,48,26,20,'#5a8ab0',3.9,5.5);[[16,16,ROSA],[80,14,OR2],[48,6,GL]].forEach(([x,y,c])=>PL(g,[[x,y-3],[x+2,y],[x,y+3],[x-2,y]],c))};
const coroC=g=>{/* el órgano: tubos de cristal que salen de una roca; tres tienen boca de luz */
 roca2(g,48,84,40,['#3a3450','#544a70','#241e36','#7a6a98'],3);
 [[12,20,CRA],[22,34,CRI],[32,50,CRI],[42,64,CRI],[54,70,CRI],[64,54,CRA],[74,40,CRI],[84,26,CRA]].forEach(([x,h,c])=>{PL(g,[[x-4.4,82],[x-4.4,82-h],[x,86-h-4],[x+4.4,82-h],[x+4.4,82]],c[2]);PL(g,[[x-4.4,82],[x-4.4,82-h],[x,86-h-4],[x,82]],c[0]);L(g,x-2.8,80,x-2.8,84-h,c[3],1.2);
  R(g,x-4.4,78-h*.35,8.8,1.6,c[2])});
 [[32,50,ROSA],[54,70,GL],[74,40,OR2]].forEach(([x,h,col])=>{E(g,x,82-h+12,3,4.6,'#1e2a40');E(g,x,82-h+12,2.1,3.4,col);R(g,x-1,82-h+10,1,1.4,'#ffffff')});
 [[30,18,ROSA],[52,6,GL],[76,22,OR2],[40,10,ROSA],[66,12,OR2]].forEach(([x,y,c])=>PL(g,[[x,y-3],[x+2.4,y],[x,y+3],[x-2.4,y]],c))};
/* el Espejo: tu capitán en cristal; a media vida se divide en dos y solo uno es el bueno */
const espejoA=g=>{/* el espejo flotante: un óvalo enorme con marco de cristal que refleja tu nave */
 E(g,48,48,30,40,'#3a4a64');for(let i=0;i<10;i++){const a=i/10*6.283-1.57;cris(g,48+Math.cos(a)*30,48+Math.sin(a)*40,3,9,i%2?CRI:CRA,a+1.57)}
 E(g,48,48,25,35,'#8ac0dc');E(g,46,46,22,32,'#a8d8ee');E(g,46,46,18,28,'#c8ecf8');
 /* la nave reflejada, del revés y en cristal */g.save();g.translate(50,52);g.scale(-1,1);PL(g,[[-6,-6],[2,-20],[8,-20],[4,-6]],'#3a6a90');PL(g,[[-6,6],[2,20],[8,20],[4,6]],'#2a5070');PL(g,[[-14,0],[-8,-7],[12,-5],[18,0],[12,5],[-8,7]],'#5a8ab0');PL(g,[[-14,0],[-8,-7],[12,-5],[18,0]],'#8abede');R(g,2,-2.4,7,4.8,'#1e3a56');R(g,3,-2,3,2,GL);R(g,-18,-5,5,3.4,GL);R(g,-18,1.6,5,3.4,GL);g.restore();
 L(g,30,30,40,20,'#ffffff',2.4);L(g,30,40,46,22,'#ffffff',1.2);L(g,58,78,66,68,'#ffffff',1.4);
 /* el pie */PL(g,[[40,86],[56,86],[52,94],[44,94]],'#3a4a64');cris(g,48,94,4,8,CRI)};
const espejoB=g=>{/* la sala de los reflejos: un portal tallado en un acantilado de cristal; dentro, tu figura repetida */
 PL(g,[[2,94],[2,30],[14,12],[30,18],[40,4],[56,4],[66,16],[82,10],[94,28],[94,94]],H3);PL(g,[[2,94],[2,30],[14,12],[30,18],[40,4],[48,4],[34,46],[20,94]],H2);PL(g,[[14,12],[30,18],[40,4],[34,26]],H1);PL(g,[[66,16],[82,10],[94,28],[94,94],[76,94]],H4);
 L(g,8,40,10,80,HB,1.8);L(g,22,22,18,40,HB,1.4);
 /* el arco */g.save();g.beginPath();g.moveTo(26,94);g.lineTo(26,50);g.arc(48,50,22,Math.PI,0);g.lineTo(70,94);g.closePath();g.fillStyle='#1e3a56';g.fill();g.beginPath();g.moveTo(30,94);g.lineTo(30,50);g.arc(48,50,18,Math.PI,0);g.lineTo(66,94);g.closePath();g.fillStyle='#0e1a2c';g.fill();g.restore();
 A(g,48,50,20,Math.PI,0,'#c8ecf8',1.6);
 /* tres reflejos que se alejan */figura(g,60,82,1.1,'#2e5070','#24405a',H3);figura(g,36,82,1.1,'#2e5070','#24405a',H3);figura(g,48,80,1.6,'#a8dcf0','#6aa4c8',GL);
 luz(g,48,32,2.2,GL)};
const espejoC=g=>{/* el prisma partido: un prisma enorme roto en dos mitades; en cada una, una figura; solo una brilla de verdad */
 g.globalAlpha=.6;PL(g,[[0,38],[22,42],[20,48],[0,46]],'#ffffff');g.globalAlpha=1;
 PL(g,[[6,88],[40,8],[45,88]],H5);PL(g,[[6,88],[40,8],[32,88]],H4);PL(g,[[6,88],[40,8],[12,88]],H2);L(g,14,80,36,22,H1,1.4);L(g,40,8,45,88,H5,1.4);
 PL(g,[[52,88],[57,8],[92,88]],H5);PL(g,[[57,8],[72,88],[52,88]],H3);L(g,57,8,52,88,H2,1.4);
 figura(g,28,70,1.6,'#f4fbff','#b8ecff',GL);luz(g,28,48,2.2,GL);figura(g,66,72,1.6,'#4a6a88','#3a5470','#4a6a88');
 /* el rayo sale partido en dos */g.globalAlpha=.65;PL(g,[[74,40],[95,30],[95,37],[77,47]],GL);PL(g,[[80,56],[95,58],[95,65],[83,63]],ROSA);g.globalAlpha=1;
 [[48,30],[49,60],[47,80]].forEach(([x,y],i)=>cris(g,x,y,1.8,5,CRI,i-1))};

/* ===================== sector 3 · el Archivo ===================== */
/* el Archivero: un núcleo de luz dentro de tres anillos de glifos */
function anillo(g,cx,cy,rx,ry,rot,n,c1,c2){g.save();g.translate(cx,cy);g.rotate(rot);g.strokeStyle=c2;g.lineWidth=2.6;g.beginPath();g.ellipse(0,0,rx,ry,0,0,7);g.stroke();
 for(let k=0;k<n;k++){const a=k/n*6.283,x=Math.cos(a)*rx,y=Math.sin(a)*ry;R(g,x-2.4,y-3,4.8,6,c1);R(g,x-2.4,y-3,4.8,1.2,'#ffffff');R(g,x-.6,y-1.4,1.2,3,k%3?c2:GL)}g.restore()}
const archA=g=>{C(g,48,48,40,'#141a2e');C(g,48,48,32,'#1e2840');
 anillo(g,48,48,42,16,-.35,12,H2,H4);anillo(g,48,48,30,30,0,10,VI2,VI4);anillo(g,48,48,22,10,.6,8,H1,H3);
 for(let k=0;k<6;k++){const a=k/6*6.283+.3;cris(g,48+Math.cos(a)*11,48+Math.sin(a)*11,2.4,8,k%2?CRI:CRV,a+1.57)}
 C(g,48,48,10,'#9aa8d8');C(g,48,48,8,GL);C(g,48,48,5,'#e8fbff');C(g,47,47,2.6,'#ffffff')};
const archB=g=>{/* la geoda: el Archivo visto desde fuera, una roca del tamaño de una estación partida por la mitad */
 roca2(g,48,52,44,['#3a3844','#56525e','#26242e','#76727e'],6);
 g.save();g.beginPath();g.ellipse(50,50,30,24,-.2,0,7);g.fillStyle='#1a1430';g.fill();g.clip();E(g,50,58,30,16,'#2a2050');
 for(let i=0;i<18;i++){const a=i/18*6.283,x=50+Math.cos(a)*28,y=50+Math.sin(a)*22;cris(g,x,y,4,12,i%3?CRV:CRI,a-1.57)}
 luz(g,50,50,7,VI2,'#4e3a98');C(g,50,50,4,'#ffffff');g.restore();
 /* banda de glifos tallada en la corteza */[0,1,2,3,4,5,6,7].map(i=>{const a=i/8*6.283+.4;return[50+Math.cos(a)*36,52+Math.sin(a)*29]}).forEach(([x,y],i)=>{R(g,x-2.4,y-3,4.8,6,'#24202e');R(g,x-1.2,y-2,2.4,4,i%2?VI2:GL)});
 cris(g,6,90,2.6,8,CRV,-.5);cris(g,92,10,2.4,8,CRV,.7)};
const archC=g=>{/* la torre de estanterías: estantes de cristal que suben en espiral alrededor de una luz */
 PL(g,[[22,92],[74,92],[66,16],[30,16]],'#1e1a34');PL(g,[[22,92],[48,92],[48,16],[30,16]],'#2a2448');
 for(let y=24;y<90;y+=11){const w=22+(y-16)*.32;R(g,48-w,y,w*2,2.4,'#5a4a98');for(let x=48-w+2;x<48+w-3;x+=4.6)R(g,x,y-7.6,3.4,7.4,((x*7+y)|0)%3?(x<48?'#8a7ac8':'#5e50a0'):(x<48?H2:H3));
  R(g,48-w+3+((y*3)%17),y-6,1.6,4,VI1)}
 /* el anillo que da vueltas a la torre */g.save();g.strokeStyle='#c79bff';g.lineWidth=2.4;g.beginPath();g.ellipse(48,54,40,9,-.15,.15,3.0);g.stroke();g.restore();[[10,56],[28,62],[50,63],[72,60],[86,52]].forEach(([x,y],i)=>{R(g,x-2,y-2.6,4,5.2,i%2?VI1:GL);R(g,x-.6,y-1.4,1.2,2.8,'#ffffff')});
 /* la luz de arriba */cris(g,48,16,7,14,CRV);luz(g,48,8,5,VI2,'#4e3a98');C(g,48,8,2.4,'#ffffff');PL(g,[[26,16],[70,16],[66,12],[30,12]],'#3a3264')};
/* Venn, en armadura de cristal robado */
const venn3A=g=>{/* el taller de tallado: un módulo de la Armada clavado en una veta de cristal, cortándola con láser */
 roca2(g,48,70,32,ROCAV,2);[[22,70,5,22],[34,62,6,28],[50,58,5,20],[64,66,6,24],[76,72,4,14]].forEach(([x,y,w,h],i)=>cris(g,x,y,w,h,i%2?CRV:CRI,(i-2)*.2));
 L(g,46,30,40,50,G3,3);L(g,74,30,80,52,G3,3);R(g,38,48,6,4,OR3);R(g,78,50,6,4,OR3);R(g,40,10,40,22,G2);R(g,40,10,40,4,G1);R(g,40,26,40,3,OR);[44,52,60,68].forEach(x=>{R(g,x,16,5,4,'#1a1e26');R(g,x+1,17,3,2,'#9ff0ff')});R(g,76,4,4,8,G3);R(g,46,4,8,6,G3);
 /* el brazo y el láser */L(g,46,32,40,40,G1,3);R(g,36,38,8,6,G3);L(g,38,44,30,56,'#ff5a7a',2.4);L(g,38,44,30,56,'#ffffff',.8);[[28,56],[32,58],[26,52]].forEach(([x,y])=>R(g,x,y,1.6,1.6,OR2));
 /* placas de cristal cortadas, apiladas */[[84,40],[84,46],[84,52]].forEach(([x,y],i)=>{PL(g,[[x-8,y],[x+6,y-2],[x+8,y+3],[x-6,y+5]],i%2?H2:VI2);L(g,x-6,y+1,x+4,y-1,'#ffffff',.8)});
 L(g,20,8,20,36,'#9aa3b4',1.4);PL(g,[[20,8],[32,11],[20,15]],OR)};
const venn3B=g=>{/* la estantería saqueada: un trozo del Archivo con huecos donde arrancaron los cristales */
 PL(g,[[6,92],[6,8],[90,8],[90,92]],'#1e1a34');PL(g,[[6,92],[6,8],[48,8],[48,92]],'#2a2448');
 [22,40,58,76].forEach((y,j)=>{R(g,6,y,84,3,'#5a4a98');for(let x=9,k=0;x<86;x+=7,k++){const roto=(k*3+j*5)%7<2;
  if(roto){R(g,x,y-12,5,12,'#0e0a18');L(g,x,y-12,x+5,y-6,'#3a3264',.8)}else{R(g,x,y-12,5,12,x<48?'#8a7ac8':'#5e50a0');R(g,x+1,y-11,1.4,9,(k+j)%3?VI1:GL)}}});
 /* el andamio de la Armada */L(g,62,92,62,12,G1,2.4);L(g,84,92,84,12,G1,2.4);[30,50,70].forEach(y=>L(g,62,y,84,y,G1,2));L(g,62,30,84,50,G2,1.4);L(g,62,50,84,70,G2,1.4);
 R(g,58,6,30,6,G2);R(g,58,6,30,2,OR);L(g,74,6,74,0,'#9aa3b4',1);
 /* cajas con lo robado */[[14,82,'#6a6250'],[26,84,'#5a5446'],[18,74,'#6a6250']].forEach(([x,y,c])=>{R(g,x,y,10,8,c);R(g,x,y,10,2,OR);R(g,x+3,y+3,4,3,VI2)});
 L(g,42,92,42,60,'#9aa3b4',1.4);PL(g,[[42,60],[56,64],[42,68]],OR);R(g,46,63,3,2,'#2a3038')};
const venn3C=g=>{/* la corbeta acorazada: la misma corbeta, ahora cubierta de cristal robado; en la proa, su monóculo */
 corbeta(g,48,50,1,1);[[10,12],[86,18],[84,86],[14,84]].forEach(([x,y],i)=>cris(g,x,y,2.2,6,i%2?CRV:CRI,i));luz(g,8,12,1.6,VI2)};

/* ===================== destinos propios ===================== */
const pruebaA=g=>{/* el cristal que examina, con las tres pruebas girando a su alrededor */
 roca2(g,24,40,11,HIELO,1);g.save();g.strokeStyle='#5a8ab0';g.lineWidth=1.4;g.beginPath();g.ellipse(24,26,20,7,-.15,0,7);g.stroke();g.restore();
 cris(g,24,38,8,32,CRI);E(g,24,22,3.4,3.4,'#1e2a40');luz(g,24,22,2.4,GL);
 [[5,28,ROSA],[42,22,OR2],[30,32,VI2]].forEach(([x,y,c])=>{PL(g,[[x,y-3.4],[x+2.6,y],[x,y+3.4],[x-2.6,y]],c);R(g,x-.6,y-1.4,1,1.6,'#ffffff')})};
const pruebaB=g=>{/* la sala tallada: una puerta de luz en un témpano, entre dos columnas de cristal */
 roca2(g,24,28,21,HIELO,5);g.save();g.beginPath();g.moveTo(15,42);g.lineTo(15,24);g.arc(24,24,9,Math.PI,0);g.lineTo(33,42);g.closePath();g.fillStyle='#1e3450';g.fill();
 g.beginPath();g.moveTo(18,42);g.lineTo(18,24);g.arc(24,24,6,Math.PI,0);g.lineTo(30,42);g.closePath();g.fillStyle=GL;g.fill();g.restore();R(g,21,26,6,16,'#c8f6ff');figura(g,24,34,.7,'#1e3450','#1e3450','#1e3450');
 cris(g,7,45,3.6,24,CRI,-.08);cris(g,41,45,3.6,24,CRA,.08);g.globalAlpha=.45;PL(g,[[18,42],[30,42],[36,47],[12,47]],GL);g.globalAlpha=1;luz(g,24,11,1.4,GL)};
const memoriaA=g=>{/* la proyección: un cristal violeta proyecta en el aire a alguien que llevaba la carta */
 g.globalAlpha=.42;PL(g,[[22,30],[26,30],[42,3],[6,3]],VI1);g.globalAlpha=1;
 figura(g,24,15,1.05,'#3a2a6a','#2a1e50',OR2);
 roca2(g,24,42,10,ROCAV,2);cris(g,24,40,5,12,CRV);cris(g,16,42,3,8,CRV,-.4);cris(g,32,42,3,8,CRV,.4);luz(g,24,31,1.6,VI2)};
const memoriaB=g=>{/* el orbe de recuerdos: una esfera violeta con una silueta dentro y las caras de la carta alrededor */
 C(g,24,22,15,'#3a2a6a');C(g,24,22,13,'#6a52b8');C(g,22,20,10,'#8a72d0');figura(g,24,24,.95,'#2a1e50','#1e1640','#2a1e50');PL(g,[[13,15],[17,10],[16,17]],'#e8dcff');
 PL(g,[[16,38],[32,38],[28,44],[20,44]],'#3a3264');R(g,22,36,4,3,'#5a4a98');
 [[4,10,'#ff4d6d'],[44,12,'#7dff9a'],[44,32,'#7ddcf7'],[4,34,OR2]].forEach(([x,y,c])=>{R(g,x-2.4,y-3,4.8,6,c);R(g,x-1.6,y-2.2,1.4,2,'#ffffff')})};

/* ===================== destinos de siempre, adaptados ===================== */
const baseV=g=>{/* el campamento de la expedición en un témpano */
 roca2(g,24,32,20,HIELO,2);[[12,30],[34,32],[20,38]].forEach(([x,y])=>cris(g,x,y,2.4,7,CRI));
 E(g,16,22,8,6,G2);E(g,15,20,6,3.6,G1);R(g,8,22,16,4,G3);R(g,10,23,2,2,'#9ff0ff');R(g,18,23,2,2,'#9ff0ff');
 R(g,26,14,14,12,G2);R(g,26,14,14,2,G1);R(g,26,22,14,2,OR);R(g,29,17,2,2,'#ff4d6d');R(g,34,17,2,2,'#ffb547');
 L(g,38,14,38,3,'#9aa3b4',1);PL(g,[[38,3],[46,5],[38,8]],OR);
 R(g,22,27,5,4,'#6a6250');R(g,23,28,3,2,GL);g.globalAlpha=.45;PL(g,[[10,18],[2,4],[8,2]],LUZ);g.globalAlpha=1;R(g,9,17,3,3,OR2)};
const mercanteV=g=>{/* la nave laboratorio: casco gris de la Armada con cápsulas de cristales */
 R(g,0,20,4,4,'#ffb547');R(g,0,28,4,4,'#ffb547');PL(g,[[4,16],[34,16],[46,26],[34,36],[4,36]],G3);PL(g,[[5,17],[33,17],[43,25],[5,25]],G1);R(g,5,25,38,2,OR);
 [[8,GL],[16,VI2],[24,GL]].forEach(([x,c])=>{R(g,x,18,6,6,'#2a3a48');PL(g,[[x+3,18.6],[x+5,21],[x+3,23.4],[x+1,21]],c)});
 [9,15,21,27].forEach(x=>R(g,x,29,3,3,'#9ff0ff'));R(g,12,10,14,6,G2);R(g,12,10,14,1.6,G1);R(g,15,12,8,2,'#9ff0ff');L(g,22,10,26,4,'#9aa3b4',1);C(g,26,4,1.4,OR2);
 R(g,34,24,6,2,'#5ce1ff');E(g,36,38,4,1.6,OR)};
const pecioV=g=>{/* restos de una nave de la Armada atravesada por cristales */
 PL(g,[[4,24],[22,14],[34,18],[40,30],[28,38],[10,36]],G2);PL(g,[[4,24],[22,14],[34,18],[30,24],[8,28]],G1);R(g,12,24,22,2,OR);[[14,30],[22,30]].forEach(([x,y])=>R(g,x,y,3,3,'#1a1e26'));
 L(g,26,16,30,10,'#9aa3b4',1);cris(g,20,40,4,22,CRI,-.25);cris(g,34,38,3,14,CRA,.5);cris(g,10,40,2.4,9,CRI,-.7);
 C(g,30,26,2.6,'#ff7a2a');C(g,30,26,1.4,'#ffd34d');[[40,10],[6,10],[44,40]].forEach(([x,y])=>R(g,x,y,2,1.6,G1))};

/* ===================== fondos lejanos (512×288, tenues) ===================== */
function muro(g){let s=29;const r=()=>{s=(s*9301+49297)%233280;return s/233280};g.save();
 /* un muro de niebla iónica que sube desde abajo a la derecha */
 for(let i=0;i<34;i++){const t=i/33,x=170+t*360+(r()-.5)*40,y=300-t*120-r()*60,rad=50+r()*60,h=g.createRadialGradient(x,y,0,x,y,rad);h.addColorStop(0,`rgba(${150+r()*30|0},${180+r()*20|0},210,.13)`);h.addColorStop(1,'rgba(150,180,210,0)');g.fillStyle=h;g.fillRect(x-rad,y-rad,rad*2,rad*2)}
 /* el borde del muro, más claro */for(let i=0;i<40;i++){const t=r(),x=200+t*320,y=260-t*130+(r()-.5)*22,rad=12+r()*20,h=g.createRadialGradient(x,y,0,x,y,rad);h.addColorStop(0,'rgba(210,230,240,.10)');h.addColorStop(1,'rgba(210,230,240,0)');g.fillStyle=h;g.fillRect(x-rad,y-rad,rad*2,rad*2)}
 /* luces que se mueven dentro de la bruma */for(let i=0;i<9;i++){const t=r(),x=260+t*240,y=270-t*110+r()*30,col=r()<.4?'255,220,140':'125,220,247',h=g.createRadialGradient(x,y,0,x,y,9);h.addColorStop(0,`rgba(${col},.55)`);h.addColorStop(1,`rgba(${col},0)`);g.fillStyle=h;g.fillRect(x-9,y-9,18,18);g.fillStyle=`rgba(${col},.8)`;g.fillRect(x-.5,y-.5,1.2,1.2)}
 g.restore()}
function granCristal(g){let s=41;const r=()=>{s=(s*9301+49297)%233280;return s/233280};const cx=400,cy=96;g.save();
 const h=g.createRadialGradient(cx,cy,0,cx,cy,120);h.addColorStop(0,'rgba(170,220,245,.16)');h.addColorStop(1,'rgba(170,220,245,0)');g.fillStyle=h;g.fillRect(cx-120,cy-120,240,240);
 g.translate(cx,cy);g.rotate(.35);const cara=(pts,a,col='200,235,250')=>{g.fillStyle=`rgba(${col},${a})`;g.beginPath();pts.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.fill()};
 cara([[0,-86],[-26,-50],[-26,50],[0,70]],.2);cara([[0,-86],[26,-50],[26,50],[0,70]],.1);cara([[0,-86],[-8,-50],[-8,56],[0,70]],.12,'240,250,255');
 g.strokeStyle='rgba(230,248,255,.32)';g.lineWidth=.8;g.beginPath();g.moveTo(0,-86);g.lineTo(0,70);g.moveTo(-26,-50);g.lineTo(0,-86);g.lineTo(26,-50);g.stroke();g.rotate(-.35);
 /* esquirlas que lo acompañan y estrellas reflejadas */for(let i=0;i<10;i++){const a=r()*6.283,d=90+r()*70,x=Math.cos(a)*d,y=Math.sin(a)*d*.6,k=3+r()*6;cara([[x,y-k],[x+k*.4,y],[x,y+k*.7],[x-k*.4,y]],.16+r()*.12)}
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
