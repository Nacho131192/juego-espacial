/* Maqueta · cartas de las campañas: el Arca (docs/campana-arca.md, juego/js/arca.js)
   Estética precursora: obsidiana casi negra con vetas y anillos de oro, luz dorada y la luz blanca de la puerta.
   La Armada de Hask en gris acero con luces azules, el Comprador en negro con sus dos puntos de oro,
   Ojo Rojo en granate. Las tres gemas de la llave: verde (Zumbido), azul (Reflejo) y cian (Eco); como el azul y el
   cian se parecen, cada fragmento lleva además su símbolo: panal (Zumbido), cristal (Reflejo) y ondas (Eco). */
(()=>{
/* ---------- colores ---------- */
const OB0='#16131c',OB1='#221e2a',OB2='#302a3a',OB3='#433b52',OB4='#5c5270';          /* obsidiana, de sombra a luz */
const G0='#4a3818',G1='#7a5c24',G2='#a8842e',G3='#e0b84a',G4='#ffd86a',GB='#fff4d0';  /* oro */
const A0='#262c34',A1='#3a424e',A2='#56606e',A3='#7a8696',AO='#c9a227',AL='#9fd8ff';  /* la Armada de Hask */
const N0='#100e14',N1='#1c1a22',N2='#2a2732',N3='#3a3644';                             /* el Comprador */
const R0='#3a1016',R1='#5a1c22',R2='#7a2a30',R3='#9a3a3e',RO='#ff3a3a';               /* Ojo Rojo */
const HU0='#6a604e',HU1='#9a8e74',HU2='#c8bc9c',HU3='#e6dcc0';                        /* hueso de leviatán */
const GZ=['#1e6a38','#3cc06a','#7dff9a'],GR=['#1e3e94','#3a7ae0','#7ddcf7'],GE=['#0e6a70','#2ab4bc','#7fe3ff'];
const FR={zumbido:GZ,reflejo:GR,eco:GE};

/* ---------- utilidades propias ---------- */
const ring=(g,x,y,rx,ry,col,w,rot=0,a0=0,a1=7)=>{g.strokeStyle=col;g.lineWidth=w;g.beginPath();g.ellipse(x,y,rx,ry,rot,a0,a1);g.stroke()};
const luz=(g,x,y,r,col=G4)=>{C(g,x,y,r,col);C(g,x-r*.2,y-r*.2,r*.45,'#ffffff')};
const glifo=(g,x,y,w,h,col=G3,fondo=OB0)=>{R(g,x,y,w,h,col);R(g,x+w/2-w*.14,y+h*.22,w*.28,h*.56,fondo)};
const gema=(g,x,y,s,F)=>{PL(g,[[x,y-s*1.35],[x+s*1.05,y],[x,y+s*1.35],[x-s*1.05,y]],OB0);PL(g,[[x,y-s],[x+s*.8,y],[x,y+s],[x-s*.8,y]],F[1]);PL(g,[[x,y-s],[x-s*.8,y],[x,y]],F[2]);R(g,x-s*.3,y-s*.55,s*.3,s*.3,'#ffffff')};
/* los símbolos de los fragmentos: panal, cristal y ondas */
const hexa=(cx,cy,r,rot=0)=>[...Array(6)].map((_,i)=>[cx+Math.cos(i*1.0472+rot)*r,cy+Math.sin(i*1.0472+rot)*r]);
function simbolo(g,f,x,y,s){const F=FR[f];
 if(f==='zumbido'){PL(g,hexa(x,y,s*1.25),OB0);PL(g,hexa(x,y,s),F[1]);PL(g,hexa(x-s*.15,y-s*.15,s*.72),F[2]);PL(g,hexa(x,y,s*.38),F[0]);
  [[-1,-1],[1,-1],[0,1]].forEach(([dx,dy])=>R(g,x+dx*s*.55-s*.08,y+dy*s*.5-s*.08,s*.16,s*.16,F[0]))}
 if(f==='reflejo'){PL(g,[[x,y-s*1.5],[x+s*1.05,y-s*.3],[x+s*.7,y+s*1.2],[x-s*.7,y+s*1.2],[x-s*1.05,y-s*.3]],OB0);
  PL(g,[[x,y-s*1.2],[x+s*.8,y-s*.25],[x+s*.5,y+s*.95],[x-s*.5,y+s*.95],[x-s*.8,y-s*.25]],F[1]);PL(g,[[x,y-s*1.2],[x-s*.8,y-s*.25],[x-s*.25,y+s*.2],[x,y-s*.1]],F[2]);
  PL(g,[[x,y-s*.1],[x+s*.8,y-s*.25],[x+s*.5,y+s*.95],[x+s*.1,y+s*.6]],F[0]);R(g,x-s*.45,y-s*.6,s*.24,s*.24,'#ffffff')}
 if(f==='eco'){C(g,x,y,s*1.25,OB0);C(g,x,y,s*.45,F[2]);C(g,x-s*.1,y-s*.1,s*.18,'#ffffff');
  [[.75,F[1]],[1.1,F[2]]].forEach(([k,c])=>{A(g,x,y,s*k,-.85,.85,c,s*.22);A(g,x,y,s*k,2.29,3.99,c,s*.22)})}}
/* naves de la Armada vistas de lado (proa a la derecha) */
function naveA(g,x,y,k,proa=1){const P=pts=>pts.map(([a,b])=>[x+a*k*proa,y+b*k]);
 PL(g,P([[-10,-3],[4,-4],[11,0],[4,3],[-10,3]]),A1);PL(g,P([[-10,-3],[4,-4],[11,0],[-10,0]]),A2);R(g,Math.min(x-6*k*proa,x-2*k*proa),y-6*k,4*k,3*k,A1);
 R(g,x+(proa>0?-12*k:10*k),y-2*k,2*k,4*k,AL);L(g,x-8*k*proa,y+1*k,x+4*k*proa,y+1*k,AO,.9*k)}

/* =====================================================================================
   SECTOR 1 · LA ANTESALA
   ===================================================================================== */
/* el planeta: ruinas de obsidiana sobre polvo de hueso, con un costillar de leviatán medio enterrado */
const planetaAntesala=g=>{C(g,24,26,17,'#2e2826');g.save();g.beginPath();g.arc(24,26,17,0,7);g.clip();C(g,21,23,16,'#5a5046');C(g,18,20,12,'#7a705e');C(g,15,17,6,'#968a72');
 E(g,24,30,18,1.8,'#4a4238');[[31,22,2.6],[14,32,2]].forEach(([x,y,r])=>{C(g,x,y,r,'#3e3630');A(g,x,y,r,3.4,5.8,'#a89c82',1)});
 /* un costillar de leviatán tendido sobre el suelo */L(g,8,35,40,30,HU1,2);[12,18,24,30,36].forEach((x,i)=>{const y=34.4-i*1;A(g,x+4,y,5,3.3,5.2,HU1,2);A(g,x+4,y,5,3.5,4.4,HU3,.9)});
 /* línea de glifos de oro */[[9,21],[13,20],[17,19.4],[21,19],[25,19]].forEach(([x,y],i)=>{R(g,x,y,2.6,2,i%2?G2:G3);R(g,x+.9,y+.5,.8,1,OB0)});
 C(g,36,37,16,'rgba(14,8,14,.55)');g.restore();
 /* pilar de obsidiana roto en el borde de arriba */PL(g,[[13,15],[14,4],[17,1.5],[19,5],[20,15]],OB2);PL(g,[[13,15],[14,4],[17,1.5],[16,15]],OB4);
 [5,10].forEach(y=>{R(g,15,y,3,2.4,G3);R(g,16.2,y+.5,.8,1.4,OB0)});C(g,17,3,1,G4);PL(g,[[30,12],[32,5],[35,7],[35,13]],OB2);R(g,32,8,2,2,G2);
 [[43,8],[4,42],[44,41]].forEach(([x,y],i)=>roca2(g,x,y,2.2,['#2a2630','#3e3750','#1e1a26','#5c5270'],i))};

/* ---------- la nave insignia de Hask (crucero con lanza) ---------- */
/* A · El bloqueo: la insignia atravesada en el paso, con dos fragatas y una línea de balizas */
const insBloqueo=g=>{
 /* balizas del bloqueo, de lado a lado */L(g,4,84,92,74,'#2a5a8a',1.6);[[6,84],[28,81.5],[50,79],[72,76.5],[90,74.5]].forEach(([x,y])=>{PL(g,[[x,y-4],[x+3,y],[x,y+4],[x-3,y]],A2);PL(g,[[x,y-4],[x-3,y],[x,y]],A3);luz(g,x,y-5,1.6,AL)});
 /* fragatas de escolta */naveA(g,24,18,1.5);naveA(g,70,90,1.2);
 /* estela */g.globalAlpha=.55;PL(g,[[2,40],[12,38],[12,56],[2,54]],'#5aa8e8');g.globalAlpha=1;R(g,8,40,6,5,AL);R(g,8,50,6,5,AL);R(g,6,42,3,2,'#eaf8ff');R(g,6,52,3,2,'#eaf8ff');
 /* casco */PL(g,[[12,32],[18,28],[60,28],[88,45],[62,62],[18,62],[12,58]],A0);PL(g,[[14,34],[19,31],[59,31],[83,45],[61,59],[19,59],[14,56]],A1);
 PL(g,[[14,34],[19,31],[59,31],[80,43],[14,43]],A2);L(g,59,31,83,45,A3,1.2);[26,38,50,62].forEach(x=>L(g,x,32,x,60,A0,1));R(g,16,48,60,2,AO);
 [22,30,38,46,54].forEach(x=>{R(g,x,53,4,3,A0);R(g,x+.6,53.6,2.8,1.8,AL)});
 /* puente de mando */R(g,32,18,20,11,A1);R(g,32,18,20,2.4,A3);[35,40,45].forEach(x=>R(g,x,22,3,3,AL));R(g,38,10,7,8,A0);R(g,39,12,5,2,AO);L(g,41,2,41,10,A3,1.6);PL(g,[[41,2],[51,4],[41,7]],A1);R(g,44,3.4,3,2,AO);
 /* baterías laterales */[[24,26],[56,26]].forEach(([x,y])=>{R(g,x,y,8,4,A0);L(g,x+4,y,x+12,y-5,A3,2)});
 /* la lanza de oro bajo la proa */R(g,58,60,30,5,G1);R(g,58,60,30,2.4,G3);[64,70,76].forEach(x=>R(g,x,60,1.4,5,G0));PL(g,[[88,59],[94,62.5],[88,66]],G4);luz(g,92,62.5,2.2,GB)};
/* B · El dique de hueso: la insignia fondeada dentro del costillar de un leviatán muerto */
const insDique=g=>{
 const costilla=(x,col,w,lado)=>{g.strokeStyle=col;g.lineWidth=w;g.lineCap='round';g.beginPath();g.moveTo(x,16+Math.abs(x-48)*.12);g.quadraticCurveTo(x+lado*16,40,x+lado*4,84);g.stroke()};
 /* costillas de detrás */[14,26,38,58,70,82].forEach(x=>costilla(x,HU0,4,x<48?-1:1));
 /* espinazo */g.strokeStyle=HU1;g.lineWidth=6;g.beginPath();g.moveTo(4,22);g.quadraticCurveTo(48,6,92,22);g.stroke();g.strokeStyle=HU3;g.lineWidth=2;g.beginPath();g.moveTo(8,19);g.quadraticCurveTo(48,4,88,19);g.stroke();
 [16,28,40,52,64,76].forEach(x=>{const y=19-Math.sin((x-4)/88*Math.PI)*7;C(g,x,y,3,HU2);R(g,x-1,y-2,2,1.4,HU3)});
 /* cráneo al principio del espinazo */PL(g,[[0,24],[6,16],[14,18],[14,28],[6,30]],HU2);C(g,7,23,2,'#2a2420');
 /* focos de la Armada colgados del hueso */g.globalAlpha=.5;PL(g,[[34,20],[24,62],[42,62]],'#2e4a6a');PL(g,[[62,20],[56,62],[74,62]],'#2e4a6a');g.globalAlpha=1;[34,62].forEach(x=>{R(g,x-2,15,4,4,A1);luz(g,x,19,1.6,AL)});
 /* la insignia, de lado */
 PL(g,[[16,54],[22,48],[58,48],[80,56],[60,66],[22,66],[16,62]],A0);PL(g,[[18,55],[23,50.5],[57,50.5],[75,56],[18,56]],A2);R(g,18,59,54,1.6,AO);
 [24,32,40,48].forEach(x=>{R(g,x,61,3,2.4,A0);R(g,x+.5,61.4,2,1.4,AL)});R(g,32,40,16,8,A1);R(g,32,40,16,2,A3);[35,40].forEach(x=>R(g,x,43,3,2.4,AL));L(g,40,32,40,40,A3,1.4);
 R(g,60,63,24,3.4,G2);R(g,60,63,24,1.4,G4);luz(g,86,64.7,1.8,GB);R(g,11,54,5,8,AL);
 /* amarras al hueso */L(g,24,48,22,24,A3,1);L(g,58,48,60,20,A3,1);
 /* costillas de delante */[20,76].forEach(x=>costilla(x,HU2,4.4,x<48?-1:1));[20,76].forEach(x=>costilla(x,HU3,1.4,x<48?-1:1))};
/* C · El arco tomado: la flota ha convertido un gran arco precursor en su puerta de control */
const insArco=g=>{
 /* el arco de obsidiana con su anillo de oro */
 g.strokeStyle=OB1;g.lineWidth=14;g.beginPath();g.arc(48,58,38,Math.PI,0);g.stroke();g.strokeStyle=OB3;g.lineWidth=5;g.beginPath();g.arc(48,58,42,Math.PI*1.05,Math.PI*1.6);g.stroke();
 A(g,48,58,32,Math.PI,0,G2,2.4);A(g,48,58,32,Math.PI*1.08,Math.PI*1.55,G4,1.2);
 for(let i=0;i<9;i++){const a=Math.PI+(i+.5)/9*Math.PI,x=48+Math.cos(a)*38,y=58+Math.sin(a)*38;glifo(g,x-2,y-2,4,4,i%2?G2:G3)}
 R(g,4,58,16,30,OB1);R(g,76,58,16,30,OB2);R(g,4,58,16,3,G2);R(g,76,58,16,3,G2);R(g,4,58,4,30,OB3);R(g,76,58,4,30,OB3);[66,74].forEach(y=>{glifo(g,10,y,4,5);glifo(g,82,y,4,5)});
 /* andamios y focos de la Armada sobre la piedra */L(g,6,56,22,28,A3,1.6);L(g,90,56,74,28,A3,1.6);L(g,10,46,20,46,A3,1.2);L(g,86,46,76,46,A3,1.2);
 [[14,20],[82,20]].forEach(([x,y])=>{R(g,x-3,y,6,5,A1);luz(g,x,y+2.5,1.8,AL)});L(g,48,20,48,6,A3,1.6);PL(g,[[48,6],[60,9],[48,12]],A2);R(g,51,8,4,2,AO);
 /* la insignia, de frente y fondeada en el arco */
  PL(g,[[34,62],[40,52],[56,52],[62,62],[56,74],[40,74]],A0);PL(g,[[36,62],[41,54.5],[55,54.5],[60,62],[55,72],[41,72]],A2);PL(g,[[36,62],[41,54.5],[55,54.5],[60,62]],A3);
 R(g,44,46,8,7,A1);R(g,45,48,6,2,AL);R(g,36,63,24,1.8,AO);[[39,67],[54,67]].forEach(([x,y])=>R(g,x,y,3,3,AL));
 R(g,46.5,70,3,14,G2);R(g,47.2,70,1.4,14,G4);luz(g,48,86,2.2,GB);
 /* amarras */L(g,36,58,12,50,A3,1);L(g,60,58,84,50,A3,1)};

/* ---------- el Heraldo (autómata precursor de cuatro brazos) ---------- */
/* el Heraldo en pequeño: cuerpo, ojo y cuatro brazos con su anillo */
function heraldo(g,x,y,k,abierto=1){const brazos=abierto?[[-1,-6,-17,-12],[1,-6,17,-12],[-1,4,-15,10],[1,4,15,10]]:[[-1,-6,-8,4],[1,-6,8,4],[-1,4,-7,12],[1,4,7,12]];
 brazos.forEach(([s,y0,dx,dy],i)=>{L(g,x+s*5*k,y+y0*k,x+dx*k,y+dy*k,OB3,2.6*k);ring(g,x+dx*k,y+dy*k,4*k,4*k,i%2?G3:G2,1.6*k);C(g,x+dx*k,y+dy*k,1.2*k,G4)});
 PL(g,[[x-6*k,y-9*k],[x+6*k,y-9*k],[x+5*k,y+14*k],[x-5*k,y+14*k]],OB1);PL(g,[[x-6*k,y-9*k],[x,y-9*k],[x,y+14*k],[x-5*k,y+14*k]],OB3);R(g,x-5*k,y+1*k,10*k,1.6*k,G3);glifo(g,x-1.6*k,y+5*k,3.2*k,5*k);
 C(g,x,y-15*k,6*k,OB2);C(g,x-1.5*k,y-16.5*k,3.4*k,OB4);luz(g,x,y-15*k,2.8*k);A(g,x,y-15*k,7.4*k,3.6,5.8,G3,1.4*k)}
/* A · El nicho: un monolito con el Heraldo dormido dentro, que abre el ojo al oír la llave */
const herNicho=g=>{roca2(g,48,86,26,['#2a2630','#3e3750','#1e1a26','#5c5270'],2);
 PL(g,[[20,82],[22,14],[48,4],[74,14],[76,82]],OB1);PL(g,[[20,82],[22,14],[48,4],[46,82]],OB2);PL(g,[[22,14],[48,4],[48,9],[25,17]],OB4);
 L(g,22,14,48,4,G3,1.6);L(g,48,4,74,14,G2,1.6);L(g,21,30,75,30,G1,1);
 /* el nicho arqueado */PL(g,[[32,78],[32,40],[48,26],[64,40],[64,78]],OB0);A(g,48,44,16,Math.PI*1.12,Math.PI*1.88,G3,1.8);
 heraldo(g,48,56,1.05,0);
 /* glifos que se encienden por los lados */[[26,38],[26,50],[26,62],[66,38],[66,50],[66,62]].forEach(([x,y],i)=>glifo(g,x,y,4,6,i%3===1?G4:G2));
};
/* B · Los tres portales: una losa de obsidiana flotante con tres portales de oro abiertos y el ojo encima */
const herPortales=g=>{
 /* losa */PL(g,[[6,70],[48,56],[90,70],[48,86]],OB1);PL(g,[[6,70],[48,56],[90,70],[48,74]],OB3);PL(g,[[6,70],[48,86],[48,92],[6,75]],OB0);PL(g,[[90,70],[48,86],[48,92],[90,75]],OB1);
 L(g,10,70,48,58,G2,1.2);L(g,48,58,86,70,G1,1.2);[[30,68],[48,72],[66,68]].forEach(([x,y])=>glifo(g,x-2,y-1,4,3,G2));
 /* portales */[[22,52,9],[48,44,11],[74,52,9]].forEach(([x,y,r])=>{E(g,x,y+r*1.25,r*.9,2.4,OB0);ring(g,x,y,r,r*1.3,G1,4);E(g,x,y,r*.75,r*1.05,'#2a1e0c');E(g,x,y,r*.55,r*.85,G4);E(g,x,y,r*.28,r*.5,'#ffffff');ring(g,x,y,r,r*1.3,G3,1.6,0,3.4,5.6)});
 /* vigías saliendo por el portal del centro */[[38,58],[58,60]].forEach(([x,y])=>{PL(g,[[x-3,y-3],[x+3,y-3],[x+2,y+4],[x-2,y+4]],OB2);C(g,x,y-1,1.4,G4)});
 /* el ojo del Heraldo encima, con sus cuatro anillos */C(g,48,14,8,OB1);C(g,46,12,5,OB3);luz(g,48,14,3.4);
 [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([sx,sy],i)=>{const x=48+sx*16,y=14+sy*8;L(g,48+sx*6,14+sy*3,x,y,OB3,2);ring(g,x,y,3.6,3.6,i%2?G3:G2,1.6)})};
/* C · La torre que canta: una aguja de obsidiana con cuatro anillos de oro que giran y el ojo arriba */
const herTorre=g=>{roca2(g,48,84,24,['#2a2630','#3e3750','#1e1a26','#5c5270'],6);
 /* ondas del canto */[[12,.32],[19,.26]].forEach(([r,k])=>{A(g,48,16,r,-k,k,G2,1.6);A(g,48,16,r,Math.PI-k,Math.PI+k,G2,1.6)});
 /* mitad de atrás de los anillos */[[30,20,5],[46,17,4.4],[62,14,3.8]].forEach(([y,rx,ry])=>ring(g,48,y,rx,ry,G1,2.2,-.12,Math.PI,Math.PI*2));
 PL(g,[[38,80],[42,24],[48,8],[54,24],[58,80]],OB1);PL(g,[[38,80],[42,24],[48,8],[48,80]],OB3);L(g,42,24,48,8,G3,1.4);
 [34,44,54,66].forEach((y,i)=>glifo(g,45.5,y,5,5,i%2?G2:G3));R(g,40,72,16,2,G2);
 /* mitad de delante de los anillos */[[30,20,5],[46,17,4.4],[62,14,3.8]].forEach(([y,rx,ry],i)=>{ring(g,48,y,rx,ry,G3,2.2,-.12,0,Math.PI);C(g,48+rx*.7,y+ry*.6,1.4,G4)});
 /* el ojo */C(g,48,16,5.4,OB2);luz(g,48,16,2.8)};

/* ---------- control de la Armada ---------- */
/* A · La corbeta de guardia, con dos fragatas y el foco de inspección */
const ctlCorbeta=g=>{
 /* fragatas a los lados, de cara */[[7,30],[41,30]].forEach(([x,y],i)=>{PL(g,[[x,y+8],[x+5,y],[x+4,y-5],[x-4,y-5],[x-5,y]],i?A1:A2);R(g,x-4,y-2,8,1.2,AO);R(g,x-1,y+3,2,2,AL)});
 /* rayos de inspección */[[20,38],[24,40],[28,38]].forEach(([x,y])=>L(g,24,30,x,y+6,'#5a8ab8',1));
 PL(g,[[24,32],[37,16],[35,6],[13,6],[11,16]],A1);PL(g,[[24,32],[35,6],[24,6]],A0);PL(g,[[13,6],[24,6],[24,14],[12,14]],A3);
 R(g,12,13,24,1.8,AO);R(g,20,2,8,4,A1);R(g,21,3,6,1.4,AL);R(g,8,16,4,5,A0);R(g,36,16,4,5,A0);luz(g,24,26,2.2,AL);[16,30].forEach(x=>R(g,x,9,2,2,AL))};
/* B · La barrera de balizas: dos torres con rayos azules y la placa del almirante en medio */
const ctlBarrera=g=>{[8,40].forEach((x,i)=>{R(g,x-3,8,6,32,i?A1:A2);R(g,x-3,8,2,32,A3);R(g,x-4,38,8,4,A0);PL(g,[[x-4,8],[x,3],[x+4,8]],A2);luz(g,x,6,1.6,AL);[14,22,30].forEach(y=>R(g,x-1,y,2,2,AL))});
 [15,23,31].forEach(y=>{L(g,11,y,37,y,'#3a7ac8',1.6);L(g,11,y,37,y,AL,.6)});
 R(g,17,17,14,12,A0);R(g,18,18,12,10,A2);PL(g,[[24,19.5],[28,23],[24,26.5],[20,23]],AO);C(g,24,23,1.2,'#fff0b0')};

/* =====================================================================================
   SECTOR 2 · LOS ANILLOS
   ===================================================================================== */
/* el destino planeta: un tramo de anillo con estaciones precursoras en su cara */
const planetaAnillos=g=>{
 /* otro anillo, más lejos y más fino */ring(g,24,38,20,5,G1,1.6,-.3,Math.PI*1.05,Math.PI*1.95);
 /* el tramo de anillo: cara de dentro de obsidiana, borde de oro */
 const cx=24,cy=58,a0=4.0,a1=5.42;A(g,cx,cy,28,a0,a1,G0,12);A(g,cx,cy,28,a0,a1,G1,9);A(g,cx,cy,32,a0+.03,a1-.03,G3,2);A(g,cx,cy,23,a0,a1,OB1,4);A(g,cx,cy,23,a0,4.6,OB3,1.4);
 for(let i=0;i<8;i++){const a=4.06+i*.185;L(g,cx+Math.cos(a)*25,cy+Math.sin(a)*25,cx+Math.cos(a)*32,cy+Math.sin(a)*32,G0,1)}
 /* estaciones precursoras sobre el anillo */[[4.3,3.6],[4.71,4.4],[5.12,3.6]].forEach(([a,r])=>{const x=cx+Math.cos(a)*30,y=cy+Math.sin(a)*30-r*.7;E(g,x,y+r*.5,r+1.4,r*.5+1,OB0);C(g,x,y,r,OB2);C(g,x-r*.35,y-r*.35,r*.45,OB4);R(g,x-1,y,2,r*.6,G4);ring(g,x,y+r*.4,r+1.8,r*.45,G3,1)});
 [[4.1],[5.32]].forEach(([a])=>{const x=cx+Math.cos(a)*28,y=cy+Math.sin(a)*28;glifo(g,x-1.6,y-1.6,3.2,3.2,G4,G0)});
 [[42,6],[6,8],[44,44]].forEach(([x,y],i)=>roca2(g,x,y,2,['#4a3e30','#6a5a44','#2e261e','#8a7658'],i))};

/* el Cazador del Comprador: la raya negra con los dos puntos de oro */
function raya(g,x,y,k){const P=pts=>pts.map(([a,b])=>[x+a*k,y+b*k]);
 PL(g,P([[0,-14],[28,4],[18,12],[4,12],[0,36],[-4,12],[-18,12],[-28,4]]),N1);PL(g,P([[0,-14],[28,4],[18,12],[4,12],[0,36],[0,-14]]),N0);PL(g,P([[0,-14],[-28,4],[-20,4],[0,-6]]),N3);
 L(g,x-28*k,y+4*k,x-18*k,y+12*k,G2,1*k);L(g,x+28*k,y+4*k,x+18*k,y+12*k,G1,1*k);L(g,x,y+12*k,x,y+34*k,G1,.8*k);
 [-1,1].forEach(s=>{C(g,x+s*2.6*k,y,1.7*k,G4);C(g,x+s*2.6*k,y,.8*k,'#ffffff')})}
/* A · Bajo el anillo: la raya negra pegada a la cara de abajo de un anillo, solo se le ven los dos puntos */
const cazAnillo=g=>{
 /* el anillo por encima */A(g,48,-60,96,.62,2.52,G0,22);A(g,48,-60,96,.62,2.52,G1,16);A(g,48,-60,104,.7,2.44,G3,2.4);A(g,48,-60,86,.62,2.52,OB1,4);
 for(let i=0;i<12;i++){const a=.7+i*.155;L(g,48+Math.cos(a)*88,-60+Math.sin(a)*88,48+Math.cos(a)*103,-60+Math.sin(a)*103,G0,1.2)}
 [[.95,1],[1.35,2],[1.8,1],[2.2,2]].forEach(([a,k])=>{const x=48+Math.cos(a)*96,y=-60+Math.sin(a)*96;glifo(g,x-2,y-2,4,4,k===2?G4:G3,G0)});
 /* la sombra que proyecta */g.globalAlpha=.5;E(g,48,56,34,12,'#000000');g.globalAlpha=1;
 raya(g,48,52,1.25);
 /* naves cazadoras a los lados, en media luna */[[14,78,1],[82,76,-1]].forEach(([x,y,s])=>{PL(g,[[x-8,y-4],[x,y+2],[x+8,y-4],[x+5,y+3],[x,y+6],[x-5,y+3]],N2);C(g,x-6,y-3,1,G4);C(g,x+6,y-3,1,G4)})};
/* B · La red dorada: una trampa tendida entre dos estaciones, con un pecio atrapado y la marca del Comprador */
const cazRed=g=>{
 [[10,30],[86,62]].forEach(([x,y],i)=>{C(g,x,y,9,OB0);C(g,x,y,8,OB2);C(g,x-2,y-2,4,OB4);ring(g,x,y,11,3.6,G3,1.6,i?.2:-.2);C(g,x,y,2,G4)});
 /* la red: dos haces de hilos de oro cruzados */
 const P=(u,v)=>[14+u*68+v*-6,26+u*34+v*26];
 for(let i=0;i<=6;i++){const[a,b]=P(i/6,0),[c,d]=P(i/6,1);L(g,a,b,c,d,G2,1.1)}for(let j=0;j<=4;j++){const[a,b]=P(0,j/4),[c,d]=P(1,j/4);L(g,a,b,c,d,G2,1.1)}
 L(g,10,30,14,26,G3,1.6);L(g,86,62,82,60,G3,1.6);
 /* el pecio atrapado */PL(g,[[34,40],[52,34],[60,40],[58,48],[40,52],[30,48]],'#5a5e68');PL(g,[[34,40],[52,34],[56,38],[36,44]],'#7a7e88');R(g,40,44,3,3,'#2a2e38');R(g,48,42,3,3,'#2a2e38');C(g,56,44,2.4,'#ff7a2a');C(g,56,44,1.2,'#ffd34d');
 /* el nudo con los dos puntos de oro */const[nx,ny]=P(.75,.75);C(g,nx,ny,6,N0);ring(g,nx,ny,6,6,G3,1.2);[-1,1].forEach(s=>{C(g,nx+s*2.2,ny,1.5,G4);C(g,nx+s*2.2,ny,.7,'#ffffff')});
 /* una nave cazadora esperando */PL(g,[[66,10],[74,16],[82,10],[79,18],[74,22],[69,18]],N2);C(g,68,11,1,G4);C(g,80,11,1,G4)};
/* C · El puesto de escucha: una estación negra con una gran antena; desde aquí habla el Comprador */
const cazEscucha=g=>{roca2(g,48,78,22,['#2a2630','#3a3442','#1a1820','#4a4452'],4);
 /* brazos con naves cazadoras amarradas */L(g,30,60,8,52,N3,2.4);L(g,66,60,88,52,N3,2.4);[[8,52],[88,52]].forEach(([x,y])=>{PL(g,[[x-7,y-2],[x,y+3],[x+7,y-2],[x+4,y+4],[x,y+7],[x-4,y+4]],N2);C(g,x-5,y-1,1,G4);C(g,x+5,y-1,1,G4)});
 /* la torre */PL(g,[[34,72],[36,30],[60,30],[62,72]],N1);PL(g,[[34,72],[36,30],[46,30],[44,72]],N2);R(g,36,30,24,2,G2);R(g,34,52,28,1.6,G1);
 /* la cara de la torre con los dos puntos */R(g,40,36,16,12,N0);ring(g,48,42,7,5,G1,1);[-1,1].forEach(s=>{C(g,48+s*3.4,42,2.2,G4);C(g,48+s*3.4,42,1,'#ffffff')});
 /* la antena parabólica */L(g,48,30,48,22,N3,2);g.save();g.translate(48,18);g.rotate(-.5);E(g,0,0,18,7,N2);E(g,0,-1.5,15,4.6,N3);E(g,0,-2,10,2.4,N1);g.restore();L(g,48,18,58,6,G2,1.2);luz(g,58,6,1.8);
 /* señal que sale */[[8,.5],[13,.4]].forEach(([r])=>A(g,58,6,r,-1.2,.2,G1,1.6));
 [[40,62],[52,62],[40,66],[52,66]].forEach(([x,y])=>R(g,x,y,4,2,G1))};

/* ---------- Ojo Rojo reconstruido ---------- */
/* el ojo nuevo: anillo de oro precursor con el iris rojo */
const ojoNuevo=(g,x,y,r)=>{C(g,x,y,r+1.4,OB0);ring(g,x,y,r,r,G3,2.2);C(g,x,y,r-1.4,'#2a0608');C(g,x,y,r*.6,RO);C(g,x+r*.12,y-r*.12,r*.3,'#ffb0a0');C(g,x+r*.2,y-r*.25,r*.12,'#ffffff');A(g,x,y,r,3.6,4.6,G4,1.2)};
/* A · El buque remendado: el crucero de Ojo Rojo, rehecho por el Comprador: la mitad de atrás es negra y oro */
const ojoBuque=g=>{
 /* estela */g.globalAlpha=.55;PL(g,[[2,42],[12,40],[12,58],[2,56]],'#ff9a3c');g.globalAlpha=1;R(g,8,42,6,5,'#ffb547');R(g,8,51,6,5,'#ffd86a');
 /* la mitad de atrás, del Comprador */PL(g,[[12,36],[22,30],[46,30],[46,66],[22,66],[12,60]],N1);PL(g,[[14,38],[23,33],[46,33],[46,46],[14,46]],N3);R(g,14,48,32,1.6,G2);[22,30,38].forEach(x=>{R(g,x,54,4,4,N0);C(g,x+2,56,1.2,G4)});
 /* la mitad de delante, el granate de siempre, con parches */PL(g,[[46,30],[68,30],[82,40],[86,48],[82,58],[68,66],[46,66]],R0);PL(g,[[46,33],[67,33],[79,42],[82,48],[79,55],[67,63],[46,63]],R2);PL(g,[[46,33],[67,33],[79,42],[81,46],[46,46]],R3);
 [[52,50,6,5],[62,38,5,4]].forEach(([x,y,w,h])=>{R(g,x,y,w,h,'#6a6e78');R(g,x,y,w,1,'#9a9ea8');[[x+1,y+1],[x+w-2,y+h-2]].forEach(([a,b])=>R(g,a,b,1,1,'#2a2e38'))});
 /* la costura entre las dos mitades */L(g,46,30,46,66,G3,1.8);[34,42,50,58].forEach(y=>R(g,44.6,y,2.8,2,G4));
 /* el garfio encima y brazos mecánicos */R(g,30,20,14,10,N2);R(g,30,20,14,2,G1);L(g,50,30,58,14,'#8a8e98',2);PL(g,[[58,14],[66,10],[62,18]],'#9a9ea8');A(g,62,10,4,2.4,4.6,'#b8bcc6',1.6);
 L(g,38,66,32,78,N3,2);L(g,32,78,40,84,N3,2);C(g,40,84,2,G2);
 /* el ojo: oro precursor con el iris rojo */ojoNuevo(g,84,48,8)};
/* B · La guarida del anillo: chabolas piratas colgadas de la cara de dentro de un anillo de oro */
const ojoGuarida=g=>{
 /* el anillo, curvado, de abajo a la izquierda a arriba a la derecha */A(g,110,110,92,3.3,4.45,G0,24);A(g,110,110,92,3.3,4.45,G1,18);A(g,110,110,81,3.3,4.45,OB1,4);A(g,110,110,102,3.35,4.4,G3,2.4);
 for(let i=0;i<8;i++){const a=3.38+i*.14;glifo(g,110+Math.cos(a)*96-2,110+Math.sin(a)*96-2,4,4,i%3?G2:G3,G0)}
 /* chabolas de chatarra pegadas al anillo */[[3.55,12,10,R1],[3.85,14,12,'#6a5040'],[4.15,12,9,R2]].forEach(([a,w,h,c],i)=>{const x=110+Math.cos(a)*79,y=110+Math.sin(a)*79;g.save();g.translate(x,y);g.rotate(a+Math.PI/2);w+=4;h+=4;
  R(g,-w/2,0,w,h,c);R(g,-w/2,0,w,2,'#9a6a50');R(g,-w/2,h-2,w,2,R0);R(g,-w/2+2,4,3,3,'#ffb547');R(g,w/2-5,4,3,3,'#ffb547');if(i===1){C(g,1,h/2+1,4,'#2a0608');C(g,1,h/2+1,2.6,RO);C(g,1.8,h/2,.9,'#ffffff')}g.restore()});
 /* la bandera: negra con el ojo rojo */L(g,36,30,36,8,'#9a948a',1.4);PL(g,[[36,8],[54,10],[50,15],[54,20],[36,20]],'#1a1014');C(g,44,14,3,'#5a1a1a');C(g,44,14,1.8,RO);
 /* el ojo nuevo de vigía en lo alto */L(g,60,40,70,26,'#8a8e98',1.6);ojoNuevo(g,72,22,5.4);
 /* la nave de Ojo Rojo amarrada abajo */PL(g,[[52,76],[60,70],[78,70],[86,76],[78,82],[60,82]],R1);PL(g,[[54,76],[61,72],[77,72],[83,76]],R3);C(g,85,76,2.2,RO);L(g,52,76,46,70,'#8a8e98',1);
 [[66,58],[20,70]].forEach(([x,y])=>R(g,x,y,2,2,'#ffb547'))};
/* C · El cazadero: una estación precursora abandonada, atravesada por el garfio de Ojo Rojo */
const ojoCazadero=g=>{
 /* la cadena del garfio, que viene de fuera */for(let i=0;i<8;i++){const x=4+i*5.4,y=86-i*4.6;ring(g,x,y,2.6,1.6,'#8a8e98',1.4,-.7)}
 /* la estación: una esfera de obsidiana con su anillo */ring(g,56,42,36,9,G1,3,-.18,Math.PI,Math.PI*2);
 C(g,56,42,26,OB0);C(g,56,42,24,OB2);C(g,50,36,16,OB3);C(g,46,32,7,OB4);
 for(let i=0;i<6;i++){const a=-2.6+i*.55;glifo(g,56+Math.cos(a)*17-2,42+Math.sin(a)*17-2,4,4,G2)}A(g,56,42,24,3.4,5.4,G3,1.6);
 /* el ojo rojo pintado */C(g,62,48,6,'#2a0608');C(g,62,48,4,'#c21a1a');C(g,61,47,1.6,'#ffb0a0');
 /* el garfio clavado */L(g,42,52,26,66,'#6a6e78',4);L(g,42,52,26,66,'#a8acb6',1.6);PL(g,[[38,50],[46,46],[48,56]],'#c8ccd4');PL(g,[[40,52],[44,46],[46,48]],'#e8ecf0');
 /* chispas y grietas */L(g,46,50,54,58,OB0,1.4);L(g,48,46,58,40,OB0,1.2);[[48,44],[52,54],[44,58],[36,46]].forEach(([x,y],i)=>R(g,x,y,2,2,i%2?'#ffb547':RO));
 ring(g,56,42,36,9,G3,3,-.18,0,Math.PI);C(g,90,36,2,G4);
 /* rastros de luz del ojo nuevo */[[70,80],[78,76],[86,72]].forEach(([x,y],i)=>{R(g,x,y,4-i,1.6,i%2?RO:G4)})};

/* =====================================================================================
   SECTOR 3 · EL CORAZÓN DEL ARCA
   ===================================================================================== */
/* el destino planeta: una sala dorada que flota, con losas, glifos y columnas */
const planetaCorazon=g=>{
 g.globalAlpha=.5;PL(g,[[20,2],[28,2],[34,26],[14,26]],'#fff4d0');g.globalAlpha=1;
 PL(g,[[3,30],[24,20],[45,30],[24,40]],G1);PL(g,[[3,30],[24,20],[45,30],[24,36]],G2);PL(g,[[3,30],[24,40],[24,44],[3,34]],G0);PL(g,[[45,30],[24,40],[24,44],[45,34]],'#36280e');
 [[14,28],[24,25],[34,28],[24,32],[19,30.5],[29,30.5]].forEach(([x,y],i)=>{PL(g,[[x,y-2],[x+3.4,y],[x,y+2],[x-3.4,y]],i%3===1?G4:G3)});
 [[10,27],[38,27],[24,21]].forEach(([x,y],i)=>{R(g,x-2.4,y-17,4.8,17,OB2);R(g,x-2.4,y-17,1.6,17,OB4);R(g,x-3,y-18.5,6,2,G3);R(g,x-3,y-1,6,1.6,G2);R(g,x-.6,y-12,1.2,4,G4)});
 [[6,42],[42,44],[44,10]].forEach(([x,y])=>{R(g,x,y,2,2.4,G2);R(g,x+.6,y+.6,.8,1.2,OB0)})};

/* ---------- el Guardián del Arca ---------- */
/* A · La puerta: dos columnas de obsidiana, el arco con las tres gemas y la luz blanca por la rendija */
const guaPuerta=g=>{
 g.globalAlpha=.5;PL(g,[[38,88],[58,88],[76,94],[20,94]],'#fff4d0');g.globalAlpha=1;
 /* las hojas de la puerta */R(g,26,22,44,66,G0);R(g,28,24,19,62,G1);R(g,49,24,19,62,G1);R(g,28,24,19,2,G3);R(g,49,24,19,2,G2);
 [[32,34],[32,52],[32,70],[53,34],[53,52],[53,70]].forEach(([x,y])=>{R(g,x,y,11,10,G0);R(g,x+1,y+1,9,1.4,G2);glifo(g,x+3.6,y+3,4,5,G3,G0)});
 /* la rendija de luz */R(g,46.6,22,2.8,66,GB);R(g,47.4,22,1.2,66,'#ffffff');
 /* columnas */[[8,0],[70,1]].forEach(([x,s])=>{R(g,x,14,18,78,s?OB1:OB2);R(g,x,14,5,78,OB3);R(g,x-2,10,22,5,OB3);R(g,x-2,10,22,1.6,G3);R(g,x-2,88,22,5,OB1);R(g,x-2,88,22,1.6,G2);
  [28,42,56,70].forEach((y,i)=>glifo(g,x+7,y,5,7,i%2?G2:G4))});
 /* el arco con las tres gemas */g.strokeStyle=OB2;g.lineWidth=9;g.beginPath();g.arc(48,24,26,Math.PI,0);g.stroke();A(g,48,24,30,Math.PI*1.05,Math.PI*1.95,G3,1.8);A(g,48,24,22,Math.PI,0,G2,1.4);
 gema(g,30,14,3.4,GZ);gema(g,48,4.8,3.8,GR);gema(g,66,14,3.4,GE)};
/* B · La luna de anillos: el Guardián de fuera, del tamaño de una luna, con sus anillos que barren */
const guaLuna=g=>{
 ring(g,48,48,44,12,G1,3.4,-.22,Math.PI,Math.PI*2);ring(g,48,48,34,28,G1,2.2,.5,Math.PI*1.1,Math.PI*1.9);
 C(g,48,48,28,OB0);C(g,48,48,27,OB1);C(g,44,44,22,OB2);C(g,40,40,13,OB3);C(g,37,37,5,OB4);
 for(let i=0;i<10;i++){const a=i*.628+.2;glifo(g,48+Math.cos(a)*20-2,48+Math.sin(a)*20-2.4,4,4.8,i%3?G2:G3)}
 A(g,48,48,27,3.5,5.3,G3,1.6);C(g,48,48,9,OB0);ring(g,48,48,9,9,G2,1.6);luz(g,48,48,5);
 ring(g,48,48,44,12,G3,3.4,-.22,0,Math.PI);ring(g,48,48,34,28,G3,2.2,.5,Math.PI*.1,Math.PI*.9);
 /* drones a su alrededor */[[10,22],[86,70],[80,14]].forEach(([x,y])=>{ring(g,x,y,3.4,3.4,G2,1.6);C(g,x,y,1.2,G4)})};
/* C · El coloso dormido: arrodillado ante la luz de la puerta, con la máscara de oro y las tres gemas */
const guaColoso=g=>{
 /* la puerta, detrás, entreabierta */R(g,18,6,60,72,G0);R(g,20,8,27,70,G1);R(g,49,8,27,70,G1);[[23,12],[53,12]].forEach(([x,y])=>{R(g,x,y,21,8,G0);glifo(g,x+8,y+1.6,4,5,G3,G0)});R(g,46,6,4,72,GB);R(g,47.2,6,1.6,72,'#ffffff');
 /* el suelo */PL(g,[[4,84],[48,76],[92,84],[48,92]],G1);PL(g,[[4,84],[48,76],[92,84],[48,86]],G2);[[26,82],[48,80],[70,82]].forEach(([x,y])=>glifo(g,x-2,y-1,4,3,G4,G0));
 /* rodillas y piernas */E(g,30,76,10,6,OB1);E(g,66,76,10,6,OB2);R(g,22,70,16,8,OB1);R(g,58,70,16,8,OB2);
 /* cuerpo */PL(g,[[24,34],[72,34],[66,70],[30,70]],OB1);PL(g,[[24,34],[48,34],[48,70],[30,70]],OB3);R(g,28,60,40,2,G3);
 /* brazos apoyados */PL(g,[[16,38],[24,34],[28,62],[18,72]],OB2);PL(g,[[80,38],[72,34],[68,62],[78,72]],OB1);E(g,17,74,5,3.6,G2);E(g,79,74,5,3.6,G1);
 /* las tres gemas del pecho */gema(g,36,48,3.2,GZ);gema(g,48,48,3.6,GR);gema(g,60,48,3.2,GE);
 /* la máscara */PL(g,[[36,12],[60,12],[62,24],[48,34],[34,24]],G3);PL(g,[[48,12],[60,12],[62,24],[48,34]],G2);R(g,39,20,6,2,OB0);R(g,51,20,6,2,OB0);L(g,48,12,48,32,G1,1);
 PL(g,[[36,12],[48,12],[46,15],[37,15]],GB)};

/* ---------- Hask con armadura precursora ---------- */
/* A · El campamento: módulos de la Armada sobre las losas de oro, la lanzadera de Hask y su bandera */
const hasCampamento=g=>{
 /* losas del Arca */PL(g,[[2,72],[48,58],[94,72],[48,88]],G1);PL(g,[[2,72],[48,58],[94,72],[48,82]],G2);PL(g,[[2,72],[48,88],[48,93],[2,77]],G0);PL(g,[[94,72],[48,88],[48,93],[94,77]],'#36280e');
 [[22,72],[48,66],[74,72],[48,80]].forEach(([x,y])=>glifo(g,x-2,y-1.4,4,3,G4,G0));
 /* módulos */[[14,52,18,14],[34,46,20,18]].forEach(([x,y,w,h])=>{R(g,x,y,w,h,A1);R(g,x,y,w,2.4,A3);R(g,x,y+h-3,w,3,A0);R(g,x+3,y+5,4,3,AL);R(g,x+w-7,y+5,4,3,AL);R(g,x,y+h*.55,w,1.4,AO)});
 /* la lanzadera */PL(g,[[58,62],[74,46],[90,60],[84,66],[64,66]],A1);PL(g,[[58,62],[74,46],[76,60],[62,62]],A3);R(g,70,54,6,3,AL);L(g,64,66,62,72,A3,1.6);L(g,84,66,86,72,A3,1.6);R(g,72,60,2,6,AO);
 /* la bandera de la Armada */L(g,30,46,30,14,A3,1.6);PL(g,[[30,14],[52,16],[52,30],[30,28]],A2);PL(g,[[30,14],[52,16],[52,19],[30,17]],A3);R(g,30,23,22,2,AO);PL(g,[[40,18],[44,22],[40,26],[36,22]],AO);
 /* foco */L(g,10,52,10,22,A3,1.4);R(g,6,18,8,5,A0);luz(g,10,20.5,2,AL);g.globalAlpha=.45;PL(g,[[12,22],[30,44],[20,48]],'#9fd8ff');g.globalAlpha=1;
 /* el visor de Hask, en la puerta del módulo */R(g,40,54,8,10,A0);R(g,41,56,6,1.6,'#7fe3ff')};
/* B · La armería precursora: la exoarmadura vacía en su cuna de anillos, esperando a Hask */
const hasArmeria=g=>{
 /* pedestal */PL(g,[[20,82],[48,74],[76,82],[48,90]],OB2);PL(g,[[20,82],[48,90],[48,94],[20,86]],OB0);PL(g,[[76,82],[48,90],[48,94],[76,86]],OB1);[[34,82],[48,79],[62,82]].forEach(([x,y])=>glifo(g,x-2,y-1,4,3,G3));
 /* mitad de atrás de los anillos de la cuna */[[30,30,8],[56,28,7]].forEach(([y,rx,ry])=>ring(g,48,y,rx,ry,G1,3,0,Math.PI,Math.PI*2));
 /* la armadura de bronce */const B0='#4a3420',B1='#7a5a34',B2='#a8804a',B3='#d0a868';
 R(g,36,58,9,20,B0);R(g,51,58,9,20,B1);R(g,35,74,11,5,B1);R(g,50,74,11,5,B2);
 PL(g,[[32,30],[64,30],[61,60],[35,60]],B1);PL(g,[[32,30],[48,30],[48,60],[35,60]],B2);R(g,34,46,28,2,G3);C(g,48,40,3.4,B0);C(g,48,40,2,'#7fe3ff');
 E(g,28,34,6,7,B1);E(g,68,34,6,7,B0);R(g,23,38,7,16,B2);R(g,66,38,7,16,B1);E(g,26,56,4,3.4,B3);E(g,70,56,4,3.4,B2);
 R(g,40,14,16,15,B1);R(g,40,14,16,3,B3);R(g,42,19,12,5,'#10242c');R(g,42,20,12,1.6,'#7fe3ff');R(g,42,23,12,1,'#3ab0c8');
 L(g,32,30,35,60,B3,1.2);
 /* mitad de delante de los anillos */[[30,30,8],[56,28,7]].forEach(([y,rx,ry])=>ring(g,48,y,rx,ry,G3,3,0,0,Math.PI));
 /* brazos de la cuna */L(g,14,84,18,20,OB3,3);L(g,82,84,78,20,OB2,3);[20,40,60].forEach(y=>{glifo(g,14.4,y,4,6,G2);glifo(g,77.6,y,4,6,G2)});luz(g,18,18,2);luz(g,78,18,2)};
/* C · La barricada del pasillo: un pasillo dorado hacia la puerta, cerrado por los escudos de la guardia de Hask */
const hasBarricada=g=>{
 /* la luz de la puerta, al fondo */R(g,40,20,16,30,'#fff4d0');R(g,45,20,6,30,'#ffffff');
 /* el pasillo: costillas de oro que se acercan */for(let i=0;i<4;i++){const k=1-i*.22,w=46*k,h=44*k,cy=36+i*1;g.strokeStyle=i%2?G1:G2;g.lineWidth=5*k+1;g.beginPath();g.moveTo(48-w,cy+h);g.lineTo(48-w,cy-h*.3);g.quadraticCurveTo(48,cy-h*1.1,48+w,cy-h*.3);g.lineTo(48+w,cy+h);g.stroke()}
 g.strokeStyle=G3;g.lineWidth=1.6;g.beginPath();g.moveTo(4,80);g.lineTo(4,22);g.quadraticCurveTo(48,-12,92,22);g.lineTo(92,80);g.stroke();
 /* suelo */PL(g,[[6,82],[40,50],[56,50],[90,82]],G0);PL(g,[[16,82],[42,54],[54,54],[80,82]],G1);[[48,60],[48,70]].forEach(([x,y],i)=>glifo(g,x-2,y,4,3+i,G3,G0));
 /* la barricada: escudos de la Armada */[[14,66],[30,64],[46,63],[62,64],[78,66]].forEach(([x,y],i)=>{PL(g,[[x-7,y],[x+7,y],[x+6,y+18],[x-6,y+18]],i%2?A1:A2);R(g,x-7,y,14,2,A3);R(g,x-6,y+8,12,1.6,AO)});
 /* los visores de la guardia y el de Hask, más grande */[[22,61],[38,60],[58,60],[70,61]].forEach(([x,y])=>{R(g,x-3,y-3,6,4,A0);R(g,x-2.4,y-2,4.8,1.4,'#7fe3ff')});
 R(g,42,52,12,9,'#4a3420');R(g,43,54,10,2.4,'#7fe3ff');R(g,44,50,8,2,AO)};

/* =====================================================================================
   DESTINOS PROPIOS (diseño 48): el control de la Armada y las tres cerraduras
   ===================================================================================== */
/* A · La ranura con su símbolo: placa de obsidiana con su gema grande y las otras dos apagadas */
const cerrRanura=f=>g=>{const F=FR[f];C(g,24,24,21,G0);C(g,24,24,19.6,G2);C(g,23,23,19,G3);C(g,24,24,17,OB1);C(g,22,22,13,OB2);
 for(let i=0;i<12;i++){const a=i*.5236;R(g,24+Math.cos(a)*18.3-.8,24+Math.sin(a)*18.3-.8,1.6,1.6,G1)}
 /* las tres ranuras: la suya, encendida; las otras, apagadas */
 ['zumbido','reflejo','eco'].forEach((k,i)=>{const a=-1.5708+i*2.094,x=24+Math.cos(a)*11.5,y=24+Math.sin(a)*11.5;C(g,x,y,3.6,OB0);if(k===f){C(g,x,y,2.8,F[1]);C(g,x-.6,y-.6,1.2,F[2])}else C(g,x,y,2.2,OB3)});
 /* el símbolo grande en el centro */g.globalAlpha=.6;C(g,24,25,9,F[0]);g.globalAlpha=1;simbolo(g,f,24,25,6)};
/* B · El altar con su eco: un pedestal de obsidiana y, encima, algo de su campaña */
const cerrAltar=f=>g=>{const F=FR[f];
 /* pedestal */PL(g,[[8,40],[24,34],[40,40],[24,46]],OB2);PL(g,[[8,40],[24,46],[24,47.5],[8,42]],OB0);PL(g,[[40,40],[24,46],[24,47.5],[40,42]],OB1);
 PL(g,[[14,36],[34,36],[32,26],[16,26]],OB1);PL(g,[[14,36],[24,36],[24,26],[16,26]],OB3);R(g,15,26,18,1.6,G3);R(g,14,34,20,1.4,G2);gema(g,24,31,2.4,F);
 if(f==='zumbido'){/* una colmena de quitina verde con su panal */E(g,24,21,11,7,'#24402a');E(g,22,19,9,5.4,'#3a6a40');
  [[18,18],[24,16],[30,19],[21,23],[27,23]].forEach(([x,y])=>{PL(g,hexa(x,y,2.6),'#1a2a1c');PL(g,hexa(x,y,1.8),F[1]);R(g,x-.6,y-.6,1,1,F[2])});
  [[10,10],[38,8],[34,4]].forEach(([x,y],i)=>{E(g,x,y,2.2,1.6,'#2a4a2e');R(g,x-.4,y-.4,1,1,F[2]);L(g,x-2,y-1,x-3,y-3,'#7a9a7e',.8);L(g,x+2,y-1,x+3,y-3,'#7a9a7e',.8)})}
 if(f==='reflejo'){/* un manojo de cristales azules del Velo */[[24,4,30,26,18,26,F[1]],[15,12,20,26,11,26,F[0]],[34,10,38,26,29,26,F[1]],[29,16,32,26,26,26,F[2]]].forEach(([x,y,x1,y1,x2,y2,c])=>{PL(g,[[x,y],[x1,y1],[x2,y2]],c);PL(g,[[x,y],[(x1+x2)/2,y1],[x2,y2]],'rgba(255,255,255,.35)')});
  R(g,21.4,10,1.4,6,'#ffffff');[[8,18],[40,16]].forEach(([x,y])=>{PL(g,[[x,y-2.4],[x+1.6,y],[x,y+2.4],[x-1.6,y]],F[2])})}
 if(f==='eco'){/* un arco de hueso de leviatán y las ondas cian que canta */A(g,24,30,13,3.3,6.12,HU1,3.4);A(g,24,30,13,3.5,4.6,HU3,1.2);
  [[6,F[2]],[10,F[1]]].forEach(([r,c])=>{A(g,24,20,r,-.9,.9,c,1.6);A(g,24,20,r,2.24,4.04,c,1.6)});C(g,24,20,2.4,F[2]);C(g,23.4,19.4,1,'#ffffff');
  [[6,8],[42,10]].forEach(([x,y])=>{E(g,x,y,2.4,1.2,GE[0]);R(g,x+1,y-.4,.8,.8,F[2])})}};

/* =====================================================================================
   DESTINOS DE SIEMPRE ADAPTADOS (diseño 48)
   ===================================================================================== */
/* base: un puesto de la Armada atornillado a unas ruinas de obsidiana */
const basePuesto=g=>{roca2(g,24,34,18,['#2a2630','#3e3750','#1e1a26','#5c5270'],2);
 PL(g,[[6,30],[8,14],[12,10],[14,30]],OB2);R(g,9,16,3,3,G3);R(g,9,22,3,3,G2);PL(g,[[34,30],[36,8],[40,4],[42,30]],OB1);R(g,37,12,3,3,G3);R(g,37,19,3,3,G2);
 R(g,13,18,22,13,A1);R(g,13,18,22,2,A3);R(g,13,28,22,3,A0);[[15,22],[20,22],[25,22],[30,22]].forEach(([x,y],i)=>R(g,x,y,3,2.4,i===1?'#ff4d6d':AL));R(g,13,25.6,22,1.2,AO);
 R(g,18,10,8,8,A2);R(g,18,10,8,1.6,A3);R(g,20,12,4,2,AL);L(g,22,10,22,2,A3,1);PL(g,[[22,2],[30,3.6],[22,6]],A2);R(g,25,3,2,1.6,AO);
 E(g,24,33,5,2.4,A0);E(g,24,33.4,3.4,1.4,AL)};
/* patrulla: tres cazas de la Armada con piezas precursoras */
const patrullaA=g=>{const n=(x,y,k)=>{PL(g,[[x,y-9*k],[x+7*k,y+6*k],[x+3*k,y+4*k],[x,y+5*k],[x-3*k,y+4*k],[x-7*k,y+6*k]],A2);PL(g,[[x,y-9*k],[x+7*k,y+6*k],[x+3*k,y+4*k],[x,y-2*k]],A1);
  R(g,x-5*k,y+2.6*k,10*k,1.2*k,AO);E(g,x,y-2*k,1.6*k,3*k,A0);R(g,x-.6,y-3.6*k,1.2,1.4*k,AL);R(g,x-2*k,y+5*k,4*k,2*k,AL);R(g,x-1*k,y+6*k,2*k,2.4*k,'#eaf8ff');C(g,x,y+.6*k,1*k,G4)};
 n(14,20,1);n(34,28,1);n(24,10,.7)};
/* mercante: un carguero de suministros de la Armada */
const mercanteA=g=>{R(g,3,20,8,16,A1);R(g,4,22,5,3,AL);R(g,6,14,4,6,A0);L(g,8,14,8,9,A3,1);C(g,8,9,1.2,AL);R(g,10,26,26,4,A0);
 [[11,A2],[19,'#4a6a8a'],[27,A2]].forEach(([x,c])=>{R(g,x,18,7.5,8,c);R(g,x+1,19,5.5,1,'rgba(255,255,255,.25)');R(g,x,22,7.5,1.2,AO)});
 [[11,'#4a6a8a'],[19,A2],[27,'#3a5268']].forEach(([x,c])=>{R(g,x,30,7.5,7,c);R(g,x+2,32,3.4,2.4,A0)});
 PL(g,[[35,19],[42,22],[46,27],[42,33],[35,37]],A2);PL(g,[[35,19],[42,22],[44,25],[35,25]],A3);R(g,39,24,4,2,AL);R(g,0,22,3,4,AL);R(g,0,30,3,4,AL)};
/* pecio: los restos de un leviatán muerto ante el Arca, con un orbe precursor de guardia */
const pecioLev=g=>{
 /* cráneo */PL(g,[[2,22],[10,14],[20,14],[24,20],[22,28],[12,30],[4,28]],HU1);PL(g,[[2,22],[10,14],[20,14],[22,18],[6,20]],HU3);C(g,13,21,2.6,'#2a2420');C(g,13,21,1,'#7fe3ff');
 [[6,28],[10,30],[14,30],[18,29]].forEach(([x,y])=>PL(g,[[x,y],[x+2,y],[x+1,y+3.4]],HU2));
 /* espinazo y costillas */L(g,24,22,46,26,HU1,2.4);L(g,24,21.4,46,25.4,HU3,.8);[28,33,38,43].forEach((x,i)=>{const y=22.6+i*1.1;A(g,x,y+8,8-i,3.5,5.9,HU1,1.8);A(g,x,y-6,7-i,.4,2.8,HU0,1.4)});
 /* el orbe de guardia */ring(g,34,40,7,2.4,G1,1.2,0,Math.PI,Math.PI*2);C(g,34,40,4.4,OB1);C(g,33,39,2.4,OB3);luz(g,34,40,1.6);ring(g,34,40,7,2.4,G3,1.2,0,0,Math.PI);
 [[40,8],[6,40],[22,44]].forEach(([x,y])=>R(g,x,y,2,1.4,HU0))};

/* =====================================================================================
   FONDOS LEJANOS (512×288, tenues)
   ===================================================================================== */
function azarL(sem){let s=sem;return()=>{s=(s*9301+49297)%233280;return s/233280}}
/* el Arca entera, lejos: una puerta del tamaño de una luna, con sus anillos y la rendija de luz */
const lejArca=g=>{const cx=410,cy=78,r=azarL(29);g.save();
 const h=g.createRadialGradient(cx,cy,10,cx,cy,120);h.addColorStop(0,'rgba(255,230,160,.16)');h.addColorStop(1,'rgba(255,200,100,0)');g.fillStyle=h;g.fillRect(cx-130,cy-130,260,260);
 g.globalAlpha=.55;g.strokeStyle='#8a6a2a';g.lineWidth=2;g.beginPath();g.ellipse(cx,cy,96,24,-.2,Math.PI,Math.PI*2);g.stroke();
 g.fillStyle='#0e0c12';g.beginPath();g.arc(cx,cy,44,0,7);g.fill();g.strokeStyle='#5a4a2a';g.lineWidth=1;g.beginPath();g.arc(cx,cy,44,0,7);g.stroke();
 for(let i=0;i<24;i++){const a=i/24*6.283;g.fillStyle='rgba(224,184,74,.5)';g.fillRect(cx+Math.cos(a)*36-1,cy+Math.sin(a)*36-1,2,2)}
 g.fillStyle='rgba(255,244,208,.7)';g.fillRect(cx-.6,cy-38,1.2,76);const sl=g.createLinearGradient(cx-14,0,cx+14,0);sl.addColorStop(0,'rgba(255,244,208,0)');sl.addColorStop(.5,'rgba(255,244,208,.22)');sl.addColorStop(1,'rgba(255,244,208,0)');g.fillStyle=sl;g.fillRect(cx-14,cy-40,28,80);
 g.strokeStyle='#c9a24a';g.lineWidth=2;g.beginPath();g.ellipse(cx,cy,96,24,-.2,0,Math.PI);g.stroke();g.strokeStyle='#6a5428';g.lineWidth=1;g.beginPath();g.ellipse(cx,cy,74,62,.6,.3,2.4);g.stroke();
 /* la flota, lucecitas azules delante */for(let i=0;i<14;i++){const x=cx-150+r()*120,y=cy+40+r()*60;g.fillStyle=`rgba(159,216,255,${.25+r()*.35})`;g.fillRect(x,y,1,1)}
 g.restore()};
/* los anillos: arcos de oro gigantescos que cruzan el cielo, con glifos encendidos */
const lejAnillos=g=>{const r=azarL(41);g.save();
 [[620,420,470,26,.4,'rgba(168,132,46,.2)'],[620,420,420,10,.3,'rgba(224,184,74,.16)'],[-120,-260,420,14,.35,'rgba(122,92,36,.2)']].forEach(([cx,cy,R,w,a,col])=>{g.strokeStyle=col;g.lineWidth=w;g.beginPath();g.arc(cx,cy,R,0,7);g.stroke()});
 g.strokeStyle='rgba(255,216,106,.25)';g.lineWidth=1;g.beginPath();g.arc(620,420,483,3.4,4.7);g.stroke();
 for(let i=0;i<30;i++){const a=3.3+r()*1.5,R=462+r()*16,x=620+Math.cos(a)*R,y=420+Math.sin(a)*R;g.fillStyle=`rgba(255,216,106,${.2+r()*.35})`;g.fillRect(x,y,2,2)}
 for(let i=0;i<12;i++){const a=.5+r()*1.2,R=415+r()*10,x=-120+Math.cos(a)*R,y=-260+Math.sin(a)*R;g.fillStyle=`rgba(255,216,106,${.2+r()*.3})`;g.fillRect(x,y,2,2)}
 g.restore()};

/* =====================================================================================
   REGISTRO
   ===================================================================================== */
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
