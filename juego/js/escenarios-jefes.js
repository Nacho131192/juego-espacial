/* La Sombra del Leviatán: fondo propio de cada jefe del espacio.
   Antes todos compartían la silueta del buque de la Armada, con sus focos rojos; ahora solo la llevan el Acorazado y la Centinela.
   Cada función pinta sobre las nebulosas del sector (escenaEspacio, js/escenarios.js) y deja libre el centro, que es donde se juega.
   x: contexto · rnd: azar con semilla · pools: luces [x, y, radio, color, fuerza] */
const FONDO_JEFE=(()=>{
 const linea=(x,pts,col,an)=>{x.strokeStyle=col;x.lineWidth=an;x.lineJoin='round';x.beginPath();pts.forEach(([a,b],i)=>i?x.lineTo(a,b):x.moveTo(a,b));x.stroke()};
 const curva=(x,a,b,c,col,an)=>{x.strokeStyle=col;x.lineWidth=an;x.beginPath();x.moveTo(a[0],a[1]);x.quadraticCurveTo(b[0],b[1],c[0],c[1]);x.stroke()};
 const punto=(x,X,Y,col,t=1)=>{x.fillStyle=col;x.fillRect(X-t/2,Y-t/2,t,t)};
 /* casco de ballenera visto de lado: proa con arpón, castillo a popa y ventanas de ámbar */
 function ballenera(x,X,Y,s,d,pools){const q=(a,b)=>[X+a*s*d,Y+b*s];
  siluetaE(x,[q(-70,-6),q(-58,-16),q(20,-13),q(52,-6),q(74,0),q(46,10),q(-30,15),q(-64,9)],'#12100e','#33281c');
  siluetaE(x,[q(-52,-16),q(-50,-30),q(-30,-30),q(-26,-15)],'#171310','#33281c');siluetaE(x,[q(-6,-14),q(-3,-24),q(10,-24),q(13,-13)],'#171310','#33281c');
  linea(x,[q(60,-3),q(100,-8)],'#2a221a',1.6);linea(x,[q(94,-11),q(102,-8),q(95,-4)],'#4a3a28',1);
  for(let i=0;i<9;i++){const[a,b]=q(-50+i*11,-2);punto(x,a,b,i%3?'#c98a3c':'#ffcf7a',1)}for(let i=0;i<3;i++){const[a,b]=q(-46+i*7,-24);punto(x,a,b,'#ffcf7a',1)}
  const[lx,ly]=q(-40,-20);pools.push([lx,ly,44*s,'#ffb35a',.32]);const[mx,my]=q(-74,2);pools.push([mx,my,20*s,'#ff8a3c',.4])}
 return{
 /* La insignia de Ámbar: su flota, con un leviatán joven sujeto por los arpones */
 insignia(x,rnd,pools){ballenera(x,104,62,1.15,1,pools);ballenera(x,548,46,.95,-1,pools);
  const X=330,Y=316;x.fillStyle='#0e1620';x.beginPath();x.ellipse(X,Y,150,34,0,0,6.283);x.fill();x.beginPath();x.moveTo(X-140,Y);x.lineTo(X-196,Y-26);x.lineTo(X-184,Y+22);x.fill();
  x.fillStyle='#172434';x.beginPath();x.ellipse(X,Y-7,132,22,0,3.14,6.283);x.fill();for(let i=0;i<9;i++)curva(x,[X-92+i*22,Y-26],[X-86+i*22,Y-4],[X-92+i*22,Y+20],'#1f3040',1);
  punto(x,X+112,Y-6,'#7fe3ff',2.5);pools.push([X+112,Y-6,26,'#7fe3ff',.5]);
  for(const[a,b,c]of[[[210,54],[230,190],[X-60,Y-28]],[[214,56],[290,200],[X+10,Y-32]],[[452,40],[440,190],[X+70,Y-26]]]){curva(x,a,b,c,'#4a3a28',1);punto(x,c[0],c[1],'#d8b070',2.5)}},
 /* La factoría «Las Fauces»: astillero de despiece, con grúas, hornos y un costillar colgado */
 fauces(x,rnd,pools){siluetaE(x,[[0,0],[W,0],[W,40],[W-40,40],[W-58,26],[420,26],[404,16],[236,16],[220,26],[58,26],[40,40],[0,40]],'#110e0c','#33261a');
  for(const[X,h]of[[34,150],[96,96],[W-34,160],[W-100,104]]){x.fillStyle='#14100d';x.fillRect(X-7,24,14,h);x.fillStyle='#241b13';x.fillRect(X-7,24,2,h);for(let y=30;y<h+16;y+=12)linea(x,[[X-7,y],[X+7,y+12]],'#2c2118',1);
   x.fillStyle='#2c2118';x.fillRect(X-12,h+20,24,5)}
  for(const[X,L]of[[96,120],[W-100,132]]){const d=X<W/2?1:-1;linea(x,[[X,104],[X+d*56,92]],'#2c2118',3);linea(x,[[X+d*54,92],[X+d*54,L+22]],'#4a3a28',1);curva(x,[X+d*54,L+22],[X+d*62,L+34],[X+d*50,L+34],'#6a5236',1.6)}
  /* hornos en las esquinas y su resplandor */
  for(const X of[150,W-150]){x.fillStyle='#1a120c';x.fillRect(X-22,16,44,20);x.fillStyle='#e8762a';x.fillRect(X-16,26,32,6);x.fillStyle='#ffc46a';x.fillRect(X-12,28,24,3);pools.push([X,32,90,'#ff8a3c',.42])}
  /* costillar de leviatán colgado de cadenas */
  const X=W/2+190,Y=236;for(const k of[-40,40])linea(x,[[X+k,40],[X+k*.8,Y-18]],'#3a2e20',1);linea(x,[[X-56,Y-16],[X+56,Y-16]],'#8a8268',2.4);for(let i=0;i<8;i++)curva(x,[X-50+i*14,Y-16],[X-58+i*14,Y+18],[X-44+i*14,Y+34],'#6a6450',1.6);
  for(let i=0;i<26;i++){const a=rnd()*W,b=rnd()*60+30;x.fillStyle='#2a2119';alfa(x,.4,()=>x.fillRect(a,b,8+rnd()*22,3+rnd()*4))}
  for(const X2 of[34,W-34])pools.push([X2,60,60,'#ffb35a',.25])},
 /* El Anciano: dentro de la caja torácica de un muerto aún mayor que él */
 anciano(x,rnd,pools){const R=[['#14181e',9],['#262c34',5],['#3a424c',1.4]];
  for(const[col,an]of R)linea(x,[[W*.12,-6],[W*.5,14],[W*.88,-6]],col,an+3);
  for(let i=0;i<5;i++)for(const s of[-1,1]){const X=W/2+s*(70+i*56),Y=6+i*2,q=[W/2+s*(210+i*34),70+i*26],f=[W/2+s*(214+i*22),H-40+i*22];for(const[col,an]of R){x.strokeStyle=col;x.lineWidth=an*(1.1-i*.1);x.beginPath();x.moveTo(X,Y);x.quadraticCurveTo(q[0],q[1],f[0],f[1]);x.stroke()}}
  for(let i=0;i<9;i++){const X=W*.18+i*W*.08,Y=Math.abs(i-4)*-3+10;x.fillStyle='#20262e';x.beginPath();x.ellipse(X,Y,13,9,0,0,6.283);x.fill();x.fillStyle='#39424c';x.beginPath();x.ellipse(X-2,Y-3,8,3,0,0,6.283);x.fill()}
  for(let i=0;i<26;i++){const X=rnd()*W,Y=H*.35+rnd()*H*.6;punto(x,X,Y,rnd()<.4?'#9fe8ff':'#4a7a90',rnd()<.3?1.5:.8);if(i%4===0)pools.push([X,Y,16,'#7fe3ff',.28])}
  pools.push([W/2,30,170,'#7fd8ff',.22],[60,H-40,90,'#5a9ac0',.2],[W-60,H-60,90,'#5a9ac0',.2])},
 /* La Colmena Madre: la pared de la colmena, con celdillas que respiran luz verde y raíces colgando */
 colmenamadre(x,rnd,pools){
  x.fillStyle='#160d1c';x.beginPath();x.moveTo(0,0);x.lineTo(W,0);x.lineTo(W,150);x.quadraticCurveTo(W-70,120,W-120,64);x.quadraticCurveTo(W/2,22,120,64);x.quadraticCurveTo(70,120,0,160);x.fill();
  const hx=(X,Y,r,c,b)=>{x.beginPath();for(let k=0;k<6;k++){const a=k*Math.PI/3+.52;x[k?'lineTo':'moveTo'](X+Math.cos(a)*r,Y+Math.sin(a)*r)}x.closePath();x.fillStyle=c;x.fill();x.strokeStyle=b;x.lineWidth=1;x.stroke()};
  for(let j=0;j<11;j++)for(let i=0;i<46;i++){const X=i*14.6+(j%2)*7.3,Y=4+j*12.6,bord=X<120?160-X*.8:X>W-120?150-(W-X)*.72:64-Math.sin((X-120)/(W-240)*Math.PI)*38;if(Y>bord-6)continue;const luz=rnd()<.09;
   hx(X,Y,7,luz?'#1c4a2a':rnd()<.5?'#20122a':'#1a0f22','#33203f');if(luz){hx(X,Y,3.4,'#5cff9a','#2a8a5a');pools.push([X,Y,26,'#5cff9a',.3])}}
  for(let i=0;i<14;i++){const X=i<7?8+rnd()*130:W-8-rnd()*130,Y=(X<W/2?150-X*.6:150-(W-X)*.6),L=30+rnd()*70,k=(rnd()-.5)*26;curva(x,[X,Y-10],[X+k,Y+L*.5],[X+k*.4,Y+L],'#2a1834',3);curva(x,[X,Y-10],[X+k,Y+L*.5],[X+k*.4,Y+L],'#4a2c58',1);punto(x,X+k*.4,Y+L,'#9fff6a',2);pools.push([X+k*.4,Y+L,12,'#9fff6a',.35])}},
 /* La incineradora: la colonia arde debajo, dentro del cordón de balizas */
 incineradora(x,rnd,pools){const X0=W/2,Y0=H+330,R=430;x.fillStyle='#0b0908';x.beginPath();x.arc(X0,Y0,R+2,0,6.283);x.fill();
  pixR(x,0,H-104,W,104,(X,Y,i,j)=>{const d=Math.hypot(X-X0,Y-Y0);if(d>R)return null;const v=(R-d)/90+Math.sin(X*.09+Math.sin(Y*.13)*2)*.18+Math.sin(X*.31+Y*.2)*.08,k=v<.12?0:v<.45?1:2;return['#5a2c18','#2c1a12','#1a110d'][dith(i>>1,j>>1,v%1)&&k<2?k+1:k]});
  for(let i=0;i<16;i++){const X=60+rnd()*(W-120),Y=Y0-Math.sqrt(Math.max(0,R*R-(X-X0)**2))+6+rnd()*46,h=6+rnd()*16;siluetaE(x,[[X-6,Y],[X-3,Y-h*.6],[X,Y-h],[X+3,Y-h*.5],[X+6,Y]],'#c8501c');siluetaE(x,[[X-3,Y],[X,Y-h*.6],[X+3,Y]],'#ffb04a');pools.push([X,Y-4,34,'#ff7a2a',.42]);
   alfa(x,.35,()=>{x.fillStyle='#1c1512';for(let k=0;k<5;k++)x.fillRect(X-4+rnd()*6+k*3,Y-h-8-k*9,7+k*2,5)})}
  for(let i=0;i<9;i++){const X=30+i*(W-60)/8,Y=30+Math.sin(i*1.3)*12;linea(x,[[X-5,Y],[X+5,Y]],'#3a3028',2);x.fillStyle='#2a221c';x.fillRect(X-1.5,Y-6,3,12);punto(x,X,Y-7,'#ffb35a',1.6);pools.push([X,Y-7,18,'#ff9a3c',.5]);if(i)alfa(x,.18,()=>linea(x,[[X-(W-60)/8,30+Math.sin((i-1)*1.3)*12],[X,Y]],'#ff9a3c',1))}},
 /* La corbeta del capitán Venn: su laboratorio entre agujas de cristal */
 corbetavenn(x,rnd,pools){
  for(const[X,Y,h,d]of[[20,H,190,1],[64,H,130,1],[108,H,74,1],[W-18,H,210,-1],[W-66,H,140,-1],[W-112,H,82,-1],[150,-4,-64,1],[W-160,-4,-80,-1]]){const a=h*.16;siluetaE(x,[[X-Math.abs(a),Y],[X-Math.abs(a)*.5,Y-h*.8],[X+d*4,Y-h],[X+Math.abs(a)*.7,Y-h*.72],[X+Math.abs(a),Y]],'#16203a','#33487a');
   siluetaE(x,[[X-Math.abs(a)*.5,Y-h*.8],[X+d*4,Y-h],[X+d*2,Y]],'#22315a');linea(x,[[X+d*4,Y-h],[X+Math.abs(a)*.3,Y-h*.5]],'#7a9ae0',.8);pools.push([X,Y-h*.8,40,'#8ab4ff',.3])}
  const X=W/2,Y=16;siluetaE(x,[[X-150,-4],[X+150,-4],[X+118,20],[X+40,28],[X-40,28],[X-118,20]],'#10141e','#2c3a56');for(let i=0;i<13;i++)punto(x,X-108+i*18,12+(i%2)*5,i%4?'#a8c8ff':'#e0c0ff',1.2);
  for(const s of[-1,1]){linea(x,[[X+s*92,22],[X+s*92,46]],'#24304a',3);x.fillStyle='#8ab4ff';x.fillRect(X+s*92-4,46,8,3);pools.push([X+s*92,48,34,'#8ab4ff',.42]);alfa(x,.07,()=>siluetaE(x,[[X+s*92-4,49],[X+s*92+4,49],[X+s*150+26,H],[X+s*150-26,H]],'#a8c8ff'))}
  for(let i=0;i<40;i++)punto(x,rnd()*W,rnd()*H,rnd()<.5?'#5a78b8':'#9a78c8',1)},
 /* El guardián del Arca: la puerta del Arca, hecha de anillos y marcas de luz */
 guardianF(x,rnd,pools){const X=W/2,Y=-26;for(const[r,an,c,b]of[[330,9,'#1a1510','#4a3a1c'],[262,6,'#1e1810','#5a4622'],[196,12,'#16120e','#6a5428'],[132,5,'#221a10','#7a6230']]){x.strokeStyle=c;x.lineWidth=an;x.beginPath();x.arc(X,Y,r,0,3.1416);x.stroke();x.strokeStyle=b;x.lineWidth=1;x.beginPath();x.arc(X,Y,r+an/2,0,3.1416);x.arc(X,Y,r-an/2,3.1416,0,true);x.stroke()}
  for(let i=1;i<18;i++){const a=i/18*3.1416,c=Math.cos(a),s=Math.sin(a);if(i%3===0){linea(x,[[X+c*138,Y+s*138],[X+c*324,Y+s*324]],'#2c2214',4);linea(x,[[X+c*138,Y+s*138],[X+c*324,Y+s*324]],'#5a4622',.8)}
   const r=196;x.save();x.translate(X+c*r,Y+s*r);x.rotate(a);x.fillStyle=i%2?'#ffd86a':'#8a6a2a';x.fillRect(-3,-1,6,2);x.fillRect(-1,-3,2,6);x.restore();if(i%2)pools.push([X+c*r,Y+s*r,20,'#ffd86a',.4])}
  pools.push([X,20,150,'#ffe3a0',.26])},
 /* El Cazador del Comprador: los Anillos al sesgo y sus balizas de caza cerrando el cerco */
 cazadorJ(x,rnd,pools){for(const[cx,cy,rx,ry,g,an]of[[W*.5,H*.1,430,96,-.32,9],[W*.5,H*.14,350,70,-.32,4],[W*.52,H*1.02,470,120,.2,8],[W*.52,H*1.04,390,88,.2,3]]){for(const[c,a]of[['#17130e',an+3],['#4a3a1c',an],['#7a6230',1]]){x.strokeStyle=c;x.lineWidth=a;x.beginPath();x.ellipse(cx,cy-(a===1?an/2:0),rx,ry,g,0,6.283);x.stroke()}
   for(let i=0;i<26;i++){const t=i/26*6.283,X=Math.cos(t)*rx,Y=Math.sin(t)*ry,a=cx+X*Math.cos(g)-Y*Math.sin(g),b=cy+X*Math.sin(g)+Y*Math.cos(g);punto(x,a,b,i%4?'#c9a24a':'#ffe08a',i%4?1.2:2);if(i%4===0)pools.push([a,b,14,'#ffd86a',.35])}}
  for(let i=0;i<7;i++){const a=i/7*6.283+.4,X=W/2+Math.cos(a)*290,Y=H/2+Math.sin(a)*150;x.fillStyle='#1a1620';x.fillRect(X-4,Y-2,8,4);x.fillRect(X-1,Y-6,2,12);punto(x,X,Y,'#5ce1ff',1.6);pools.push([X,Y,20,'#5ce1ff',.4]);alfa(x,.1,()=>linea(x,[[X,Y],[W/2+Math.cos(a+.9)*290,H/2+Math.sin(a+.9)*150]],'#5ce1ff',1))}}}})();
