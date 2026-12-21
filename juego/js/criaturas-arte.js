/* La Sombra del Leviatán: arte de las criaturas (dibujo nuevo: más piezas, materiales y sombras de una pieza sobre otra).
   - Las criaturas comunes salen de un bicho base (BUG2) con los mismos colores clave que el anterior (BUG, en arte.js):
     los recoloreados de la nodriza, la larva, el escupidor, la reina y Escarcha valen tal cual.
   - Las de cada campaña usan los colores de su archivo (Q… del Enjambre, V… del Velo, L… del Leviatán).
   - Cada una se apunta en NUEVO2 (personas-arte.js) con [ancho, alto, dibujo, sobriedad].
   Los dibujos anteriores siguen en sus archivos: los usan aún algunos planos de las películas y los iconos. */

/* ---------- el bicho base ---------- */
/* colores clave (los del bicho de siempre) */
const B_ABD='#6a40b0',B_TOR='#8e5be0',B_CAB='#a070f0',B_PATA='#4a2a80',B_PIE='#2a1650',B_RAYA='#5a3a9a',B_GARRA='#f0d8ff',B_OJO='#ffe94a',B_LUZ='#c0a0ff',B_ROSA='#ff7ab6';
/* una pata en tres tramos: muslo alzado, tibia y garra. (x,y) donde nace, (dx,dy) hasta el pie, w: cuánto se mueve el pie */
const pataB2=(x,y,dx,dy,w,g)=>{const kx=x+dx*.45,ky=y+dy*.45-2.6,fx=x+dx,fy=y+dy+w,s=Math.sign(dx);
 return[['l',x,y,kx,ky,1.8,B_PATA,{g,m:'cuero'}],['l',kx,ky,fx-s*.4,fy-.6,1.1,B_PATA,{g:g+'b'}],['p',[fx-s*.9,fy-1.2,fx+s*.5,fy-.4,fx+s*.1,fy+.6,fx-s*.6,fy+.2],B_PIE,{g:g+'p'}],
  ['e',kx,ky,.9,.9,B_PATA,{g:g+'r'}],pxl(x,y-.5,kx,ky-.5,B_PATA,.8),pxr(kx-.3,ky-.6,.5,.5,B_LUZ,.8),pxl(kx+s*.4,ky+.5,kx+s*1.6,ky+.2,B_PATA,.1)]};
/* el bicho: tres pares de patas, abdomen de anillos con tres luces, tórax de placas, cabeza con cuatro ojos,
   antenas y dos garras de siega plegadas a los lados. f: fotograma (las patas alternas se mueven) */
const BUG2=f=>{const s=f?1.4:-1.4;
 const patas=[[11,13,-9,-6],[10,16,-10,0],[11,19,-9,5],[25,13,9,-6],[26,16,10,0],[25,19,9,5]].flatMap(([x,y,dx,dy],i)=>pataB2(x,y,dx,dy,((x<18)===(y===16))?s:-s,'pata'+i));
 return[...nomb('patas',patas),
  ...nomb('abdomen',[['e',18,18.8,9,5.8,B_ABD,{m:'cuero',g:'abd',s:.8}],['e',18,17.8,8.2,4.6,B_ABD,{m:'cuero',g:'anillo1',s:.5}],['e',18,16.8,7,3.4,B_ABD,{m:'cuero',g:'anillo2',s:.5}],
   pxl(11,20.6,13,22.6,B_LUZ,.6),pxl(25,20.6,23,22.6,B_RAYA,.05),
   ['e',13.6,19.9,1.3,.9,B_ROSA,{glow:1}],['e',22.4,19.9,1.3,.9,B_ROSA,{glow:1}],['e',18,22.2,1.1,.8,B_ROSA,{glow:1}],
   pxr(15.8,21.4,.5,.5,B_ROSA,1),pxr(20,21.4,.5,.5,B_ROSA,1),pxl(10,17,12,14.4,B_LUZ,.9),pxl(25.6,21.6,22,24,B_RAYA,.05)]),
  ...nomb('torax',[['p',[9,11,27,11,28.6,14.8,24.6,18.6,11.4,18.6,7.4,14.8],B_TOR,{m:'cuero',g:'tor',s:.9}],
   ['p',[12.4,12,17.4,12,17.4,17.4,12.6,17.4,10.4,14.8],B_CAB,{g:'placa1',m:'cuero'}],['p',[18.6,12,23.6,12,25.6,14.8,23.4,17.4,18.6,17.4],B_TOR,{g:'placa2',m:'cuero'}],
   pxl(9.4,11.3,26.6,11.3,B_LUZ,.95),pxl(7.8,14.8,9.2,11.4,B_LUZ,.9),pxl(18,11.4,18,18.4,B_RAYA,.05),pxl(12.4,12.3,17,12.3,'#ffffff',.85),pxl(24.6,18.2,28.2,14.8,B_RAYA,.05)]),
  ...nomb('garras',[['p',[14.4,10.2,11.6,12.2,9,15.8,9.8,17.6,11,15.8,12.8,13.8,15.6,12.4],B_GARRA,{g:'gar1',s:.5}],['p',[21.6,10.2,24.4,12.2,27,15.8,26.2,17.6,25,15.8,23.2,13.8,20.4,12.4],B_GARRA,{g:'gar2',s:.5}],
   pxl(13.8,10.8,9.6,15.6,'#ffffff',1),pxl(11.6,16.8,13.2,14.6,B_RAYA,.2),pxl(24.6,16.8,22.8,14.6,B_RAYA,.2),...[0,1,2].map(i=>pxr(12.8-i*1.1,12.6+i*1.2,.4,.4,B_RAYA,.1))]),
  ...nomb('cabeza',[['p',[13,4,23,4,25,8,22,11.6,14,11.6,11,8],B_CAB,{m:'cuero',g:'cab',s:.8}],
   ['p',[15,10.8,17.6,10.4,17.2,12.6,15.6,12.8],B_GARRA,{g:'mand1'}],['p',[21,10.8,18.4,10.4,18.8,12.6,20.4,12.8],B_GARRA,{g:'mand2'}],
   ['l',15,4.6,12.2,1.6,.8,B_ABD,{g:'ant1'}],['l',12.2,1.6,10.6,.4,.6,B_ABD,{g:'ant1b'}],['l',21,4.6,23.8,1.6,.8,B_ABD,{g:'ant2'}],['l',23.8,1.6,25.4,.4,.6,B_ABD,{g:'ant2b'}],
   ['e',15,7.4,1.4,1.3,B_OJO,{glow:1}],['e',21,7.4,1.4,1.3,B_OJO,{glow:1}],['r',16.6,5.2,.9,.9,B_OJO,{glow:1}],['r',18.5,5.2,.9,.9,B_OJO,{glow:1}],
   pxl(13.2,4.3,22.8,4.3,B_LUZ,.95),pxl(11.4,8,13,4.4,B_LUZ,.9),pxl(14.2,11.2,21.8,11.2,B_RAYA,.1),pxl(18,8.6,18,11,B_RAYA,.15),pxr(14.6,7,.4,.4,'#ffffff',1),pxr(20.6,7,.4,.4,'#ffffff',1)])]};

/* ---------- las comunes ---------- */
/* nodriza: el bicho grande, verde, con el saco de huevos a la espalda (se ven las larvas dentro) */
const NODRIZA2=f=>{const P=SCN(RE(BUG2(f),{[B_ABD]:'#2a6a4a',[B_TOR]:'#3a9a5a',[B_CAB]:'#5ac87a',[B_PATA]:'#1a4a2a',[B_RAYA]:'#2a5a3a',[B_GARRA]:'#e8ffd0',[B_OJO]:'#ff7ab6',[B_LUZ]:'#9fffb0'}),1.4);
 return conEsc([...P,...nomb('saco',[['e',25.2,27.6,7.6,4.6,'#c8e8a8',{g:'saco',s:.6}],['e',25.2,27.2,6.2,3.6,'#e8ffd0',{g:'saco2'}],
  ...[[21.4,27.4],[25.2,26.2],[29,27.6],[23.4,29.2],[27.2,29.4]].flatMap(([x,y],i)=>[['e',x,y,1.5,1.1,'#5ac87a',{g:'hue'+i,t:.5}],['e',x-.3,y-.2,.5,.4,'#ff7ab6',{glow:1}]]),
  pxl(19,26,23,24,'#ffffff',.9),pxl(18,28.6,19.4,30.4,'#5a8a4a',.2),pxl(31,30,32.6,28,'#5a8a4a',.2)])],P,1)};
/* larva: el bicho en pequeño, verde claro */
const LARVA2=f=>SC(RE(BUG2(f),{[B_ABD]:'#3a8a5a',[B_TOR]:'#5ac87a',[B_CAB]:'#8ae8a0',[B_PATA]:'#2a5a3a',[B_RAYA]:'#3a7a4a'}),.62);
/* escupidor: verde ácido, con el saco de ácido brillando en el lomo y el tubo de la boca */
const ESCUPIDOR2=f=>[...RE(BUG2(f),{[B_ABD]:'#6a7a2a',[B_TOR]:'#8aa03a',[B_CAB]:'#a8c048',[B_PATA]:'#4a5a1e',[B_RAYA]:'#5a6a24',[B_GARRA]:'#e8f8c0',[B_LUZ]:'#d0e890'}),
 ...nomb('saco',[['e',18,14.6,7.4,5.6,'#4a8a2a',{g:'saco',s:.6}],['e',18,14,6,4.4,'#7ad84a',{g:'saco2',m:'cuero'}],['e',18,13.6,4.2,3,'#9fff6a',{glow:1}],['e',16,12.6,2,1.4,'#e8ffc0',{glow:1}],
  ...[[14.2,15.8],[21.4,16],[19.6,11.8]].map(([x,y])=>['e',x,y,.6,.5,'#e8ffc0',{glow:1}]),pxl(12,14.6,14,11.2,'#e8ffc0',.9),pxl(13.4,18.6,22.6,18.6,'#3a5a1e',.1)]),
 ...nomb('tubo',[['p',[16.4,5.2,16.8,1.4,19.2,1.4,19.6,5.2],'#4a5a1e',{m:'cuero',g:'tubo'}],['e',18,1.4,1.7,1,'#5a6a24',{g:'boca'}],['e',18,1.3,1.1,.6,'#9fff6a',{glow:1}],
  pxl(16.9,1.8,17.2,4.8,'#a8c048',.9),pxl(16.6,3.2,19.4,3.2,'#3a4a14',.1),['e',19.6,-.2+f*.4,.5,.5,'#9fff6a',{glow:1}]])];
/* la Reina del Enjambre: el bicho a lo grande, rojo y anaranjado, con corona de púas de oro y el ojo de la frente */
const ESC_REINA=2.2;
const REINA2=f=>{const P=SCN(T(RE(BUG2(f),{[B_ABD]:'#8a2a20',[B_TOR]:'#c8482a',[B_CAB]:'#e86a3a',[B_PATA]:'#5a1a14',[B_RAYA]:'#7a2418',[B_GARRA]:'#ffe9a8',[B_OJO]:'#5cff9a',[B_LUZ]:'#ffb08a'}),0,1.4),ESC_REINA);
 return conEsc([...P,...nomb('corona',[['p',[30,7.4,33.6,-.2,36.6,7.2],AU,{m:'metal',g:'pu1',s:.5}],['p',[37,6.8,40,-1.6,43,6.8],AU,{m:'metal',g:'pu2',s:.5}],['p',[43.4,7.2,46.4,-.2,50,7.4],AU,{m:'metal',g:'pu3',s:.5}],
  ['p',[28.4,8.4,51.6,8.4,50.4,10.4,29.6,10.4],'#c9a227',{m:'metal',g:'aro'}],['e',40,4.2,1.4,1.4,'#ff4d6d',{glow:1}],['e',40,4,.6,.6,'#ffffff',{glow:1}],
  pxl(30.6,7,33.4,.6,'#fff0b0',1),pxl(37.6,6.6,39.8,-.8,'#fff0b0',1),pxl(44,7,46.2,.6,'#fff0b0',1),pxl(28.8,8.7,51.2,8.7,'#fff0b0',.9),...[33,36.6,43.4,47].map(x=>pxr(x,9,.6,.6,'#5cff9a',1))])],P,1)};
/* excavador: gusano de anillos de cuero con corona de dientes de taladro alrededor de la boca, ojos que brillan y cuatro patas cortas */
const EXCAVADOR2=f=>{const C1='#7e5a3e',C2='#6e4a34',C3='#5a3a28',D='#d8d0c0',g=f?.8:0;
 return[...nomb('patas',[['l',10.4,15.4,5.4,18.6+f,1.6,'#4a2e1e',{g:'p1',m:'cuero'}],['l',25.6,15.4,30.6,18.6-f,1.6,'#4a2e1e',{g:'p2',m:'cuero'}],['l',11,22,6,25.6-f,1.6,'#4a2e1e',{g:'p3',m:'cuero'}],['l',25,22,30,25.6+f,1.6,'#4a2e1e',{g:'p4',m:'cuero'}],
   ...[[5.4,18.6+f],[30.6,18.6-f],[6,25.6-f],[30,25.6+f]].map(([x,y],i)=>['p',[x-1,y-.4,x+1,y-.4,x,y+1.2],'#2a1a10',{g:'u'+i}])]),
  ...nomb('cuerpo',[['e',18,21,9,6.6,C3,{m:'cuero',g:'a3',s:.8}],['e',18,14.6,8.2,6.2,C2,{m:'cuero',g:'a2',s:.8}],['e',18,9.2,7.2,5.4,C1,{m:'cuero',g:'a1',s:.8}],
   pxl(10.4,13.4,14,11.4,'#a07a58',.9),pxl(9.6,19.6,13,17.2,'#8a6a48',.9),pxl(11.4,13.6,24.6,13.6,'#3a2418',.1),pxl(10.2,19.6,25.8,19.6,'#3a2418',.1),pxl(24,11,25,14,'#3a2418',.1),
   ...[[13,16],[22.6,17],[15.4,23],[21,23.6],[24.4,9.4]].map(([x,y])=>pxr(x,y,.6,.6,'#3a2418',.15)),pxr(14.4,24.6,.6,.6,'#8a6a48',.9)]),
  ...nomb('corona',[...[0,1,2,3,4,5,6,7,8].map(i=>{const a=Math.PI+i*Math.PI/8+g*.06;return['p',[18+Math.cos(a)*5,6.4+Math.sin(a)*4,18+Math.cos(a+.18)*8.8,6.4+Math.sin(a+.18)*7,18+Math.cos(a+.36)*5,6.4+Math.sin(a+.36)*4],i%2?'#c8c0b0':D,{g:'d'+i,m:'metal'}]}),
   ['e',18,5.8,3.8,2.8,'#2a1410',{g:'boca'}],['e',18,6,2.4,1.6,'#4a1a14',{g:'garg'}],...[0,1,2,3,4].map(i=>pxr(15.6+i*1.1,4.6,.5,.7,D,1)),
   ['e',15.2,9.8,1,1,'#ffb35a',{glow:1}],['e',20.8,9.8,1,1,'#ffb35a',{glow:1}],pxr(14.9,9.5,.4,.4,'#ffffff',1),pxl(11.4,7,14,4,'#fff0e0',.9)])]};
/* montículo: la tierra que levanta el excavador bajo el suelo, con piedras y terrones que tiemblan */
const MONTICULO2=f=>[['e',14,9.4,13,5.4,'#2a2016',{t:.05,g:'sombra'}],['e',14,8.2,11.2,4.6,'#4a3a28',{m:'cuero',g:'tierra',s:.6}],['e',13,6.8,7.6,3,'#5e4a34',{m:'cuero',g:'tierra2'}],
 ['e',9.4,6.6,2.6,1.6,'#6e5a40',{g:'t1'}],['e',18.4,7,2.4,1.5,'#6e5a40',{g:'t2'}],['e',14,5.2+f*.4,2,1.2,'#7e6a4a',{g:'t3'}],['e',21.6,9.4,1.4,.9,'#8a8478',{m:'metal',g:'piedra1'}],['e',5.6,9.6,1.2,.8,'#7a746a',{g:'piedra2'}],
 pxl(6,7,10,5,'#8a7458',.9),pxl(11,4.6,16,4.4,'#8a7458',.9),pxr(5,9,1,1,'#6e5a40',1),pxr(22,8,1,1,'#6e5a40',1),pxr(8,11,.8,.8,'#1a140c',.1),pxr(19,11,.8,.8,'#1a140c',.1),pxr(14,8.6,.6,.6,'#1a140c',.1),
 pxl(3.6,10.8,8,12.4,'#1a140c',.1),pxl(20.4,12,24.6,10.6,'#1a140c',.1)];


/* ---------- Leviatán ---------- */
/* rémora «lamprea»: gusano de anillos que ondula, aletas finas, branquias y la boca redonda con tres coronas de dientes */
const REMORA2=f=>{const C='#6e7a6a',C2='#8a9a84',V='#a8b8a0',y=i=>9+Math.sin(i*.9+f*1.6)*1.8;
 return[...nomb('cuerpo',[['p',[1,y(0)-1,4.4,y(0)-.4,1.6,y(0)+2.6],'#5a6658',{g:'cola'}],
   ...[0,1,2,3,4,5].map(i=>['e',3+i*3.6,y(i),3,2.8-i*.05,i%2?C:'#748070',{m:'cuero',g:'seg'+i,s:.4}]),
   ...[0,1,2,3,4,5].map(i=>pxl(1.6+i*3.6,y(i)-1.6,4+i*3.6,y(i)-2.2,V,.9)),...[1,2,3,4].map(i=>pxl(2.4+i*3.6,y(i)+2,4.4+i*3.6,y(i)+2.2,'#3a4438',.1)),
   ['p',[8,y(2)-2.4,10.6,y(2)-4.6,12.4,y(3)-2.4],'#8a9a84',{g:'aleta1'}],['p',[14.6,y(4)+2.2,17,y(4)+4.2,18.4,y(4)+2],'#5a6658',{g:'aleta2'}]]),
  ...nomb('cabeza',[['e',24.6,8,3.8,3.9,C2,{m:'cuero',g:'cab',s:.6}],['e',25.8,8,2.6,2.8,'#4a2424',{g:'boca'}],['e',26.2,8,1.6,1.7,'#2a0e0e',{g:'garg'}],
   ...dientesCirc(25.8,8,1.8,9,LHU).map(p=>[...p,{g:'diente'}]),...[0,1,2,3,4,5].map(i=>{const a=i*Math.PI/3+.5;return pxr(26.2+Math.cos(a)*1.1-.2,8+Math.sin(a)*1.1-.2,.4,.4,LHU,1)}),
   ['e',22.4,5.6,.85,.85,LOJO,{glow:1}],...[0,1,2].map(i=>pxl(21+i*.9,8.6,21.2+i*.9,10.4,'#3a4438',.1)),pxl(21.6,4.8,24.6,4.2,'#c8d8c0',.9)])]};
/* cría acorazada: piel oscura, escudos de hueso en el lomo, aleta y cola de ballena, un cuerno corto y el ojo azul */
const CRIA2=f=>{const P1='#8e8670',P2='#6e6858';
 return[...nomb('cola',[['p',[1.4,4.6+f,8.4,9.6,1.4,15.4-f,4.6,10],P1,{m:'cuero',g:'cola',s:.4}],pxl(2,5.4+f,6.6,9.6,LCAR1,.9),pxl(2,14.4-f,6.6,10.6,P2,.1)]),
  ...nomb('cuerpo',[['e',16,11.2,11,6,LCAR3,{m:'cuero',g:'cuerpo',s:.8}],['e',16,13.6,9.6,3.4,LCAR1,{m:'cuero',g:'vientre'}],['e',25,10.6,7,5.6,LCAR2,{m:'cuero',g:'cabeza',s:.6}],
   ['p',[13.8,14,9.8,20,18.6,15.8],P1,{m:'cuero',g:'aleta',s:.5}],pxl(10.6,19.2,13.6,15,LCAR1,.9),
   ...[0,1,2,3,4].map(i=>['p',[8.6+i*4,6.6-Math.sin(i*.8)*.6,10+i*4,3.6-Math.sin(i*.8)*.6,12.6+i*4,4.6-Math.sin(i*.8)*.6,12.4+i*4,6.8-Math.sin(i*.8)*.6],i%2?'#e0d8c6':'#ece6da',{g:'esc'+i,s:.4}]),
   ...[0,1,2,3,4].map(i=>pxl(9+i*4,4.4-Math.sin(i*.8)*.6,10.6+i*4,3.8-Math.sin(i*.8)*.6,'#ffffff',.95)),
   ['p',[29.6,7,35.4,4.4,31.8,9.6],LHU,{g:'cuerno',s:.4}],pxl(30,7.2,34.4,4.8,'#ffffff',.9),
   ['e',27.4,9.2,1.4,1.3,'#1a2a34',{g:'cuenca'}],['e',27.5,9.2,.9,.9,LOJO,{glow:1}],['l',26.4,13,31.6,12.4,.7,'#4a3428',{g:'boca'}],...[0,1,2].map(i=>pxr(27+i*1.4,12.5,.4,.5,LHU,1)),
   pxl(6.4,9,14,5.6,LCAR1,.9),pxl(20,15.6,27,15,P2,.1),pxl(22.6,6.4,26,5.4,LCAR1,.95),...[[13,11],[18,9.6],[21,12.4]].map(([x,y])=>pxr(x,y,.6,.6,'#5a5040',.15))])]};
/* pólipo flotante: campana translúcida con el ojo dentro, faldón de flecos y cinco tentáculos de puntas encendidas */
const POLIPO2=f=>{const M='#7a6a8a',M2='#9a8aaa',T='#6a5a7a',ten=[4,7.4,10.5,13.6,17];
 return[...nomb('tentaculos',[...ten.flatMap((x,i)=>ondaL(x,12,9,.8+f*.4+(i%2)*.3,4,.8,T).map(p=>[...p,{g:'t'+i}])),
   ...ten.map((x,i)=>['e',x+Math.sin(5.2)*(.8+f*.4+(i%2)*.3),21,.75,.75,'#c79bff',{glow:1}]),...ten.map(x=>pxl(x-.3,13,x-.5,16,'#a89ab8',.8))]),
  ...nomb('campana',[['p',[3.4,11.6,4.2,13.4,6,12.4,7.6,13.8,9.4,12.6,11.4,13.8,13.2,12.6,15,13.8,16.8,12.4,18.4,13.4,18,11.6],T,{g:'falda',m:'tela'}],
   ['e',10.5,8,7.2,6.4,M,{m:'cuero',g:'bulbo',s:.6}],['e',10.5,10.4,6.4,2.4,T,{g:'borde'}],['e',9.2,6.4,3.4,2.6,M2,{g:'brillo',t:.75}],
   ['e',10.6,8.8,2.6,2.2,'#2a1a3a',{g:'cuenca'}],['e',10.6,8.8,1.8,1.5,LOJO,{glow:1}],['e',10.9,8.6,.6,.6,'#ffffff',{glow:1}],
   pxl(6,3.4,9.4,2,'#d8c8e8',.95),pxl(4,8,4.6,5,'#c8b8d8',.8),pxl(14.6,4,16.6,7,'#5a4a6a',.15),...[[6.4,9],[14.4,9.4],[12.6,4.6]].map(([x,y])=>pxr(x,y,.5,.5,'#c79bff',1))])]};
/* pez de hueso «espina»: calavera, espinazo, costillas y la cola, con el ojo azul */
const PEZ2=f=>{const x=3,y=4.5+f*.4;
 return[['p',[x-2.4,y-1.8,x+.2,y,x-2.4,y+1.8,x-1.4,y],LHU2,{g:'cola'}],['l',x,y,x+6,y,.7,LHU,{g:'espinazo'}],
  ...[1.4,2.8,4.2].map((d,i)=>['l',x+d,y-1.9+i*.15,x+d+.3,y+1.9-i*.15,.5,LHU,{g:'cost'+i}]),
  ['p',[x+5.4,y-1.9,x+8.4,y-.8,x+9.4,y+.2,x+8,y+1.2,x+5.4,y+1.8],LHU,{g:'cabeza'}],['e',x+7.2,y-.4,.65,.65,LOJO,{glow:1}],pxl(x+5.8,y-1.5,x+8.2,y-.8,'#ffffff',.9),pxl(x+8.2,y+.6,x+9,y+.4,LHU2,.1)]};
/* redondea un polígono cerrando sus esquinas (Chaikin): n pasadas. Quita lo geométrico sin cambiar la silueta */
const suave=(a,n=2)=>{let P=a;for(let k=0;k<n;k++){const Q=[],m=P.length;for(let i=0;i<m;i+=2){const x1=P[i],y1=P[i+1],x2=P[(i+2)%m],y2=P[(i+3)%m];Q.push(x1*.75+x2*.25,y1*.75+y2*.25,x1*.25+x2*.75,y1*.25+y2*.75)}P=Q}return P};
/* una mancha redonda e irregular: escudos de hueso, verrugas */
const manchaR=(cx,cy,rx,ry,sem,n=7)=>{const a=[];for(let i=0;i<n;i++){const t=i/n*6.283,k=.82+h2r(sem,i)*.32;a.push(cx+Math.cos(t)*rx*k,cy+Math.sin(t)*ry*k)}return suave(a,2)};
/* el Leviatán Anciano (morro abajo): piel de cuero viejo, escudos de hueso de tamaños desiguales, la cresta de placas a lo largo
   del lomo, aletas con radios, cicatrices de arpones viejos (con sus cabos), el arpón de oro del Comprador clavado y la cabeza
   con cuatro ojos y barbas. Todo redondeado: es un animal, no una nave */
const ANCIANO2=f=>{const C1=LCAR1,C2=LCAR2,C3=LCAR3,C4='#968c76',HU='#ece6da',SO='#6a6250';
 const escudos=[[36.6,22,4,3.4],[37.4,30.4,4.4,3.6],[36.4,38.6,3.8,3.2],[38,46.4,3.4,3],[61.4,22.4,3.6,3.2],[62.6,30.6,4.2,3.6],[61.6,38.8,3.8,3.4],[60.2,46.6,3.2,2.8],[30.6,27,2.4,2.2],[69.6,34,2.4,2]]
  .flatMap(([x,y,rx,ry],i)=>[['p',manchaR(x,y,rx,ry,i+3),x<50?(i%2?'#d8d0ba':C1):(i%2?C2:'#c9c1aa'),{g:'esc'+i,s:.6}],
   pxl(x-rx*.7,y-ry*.4,x-rx*.1,y-ry*.9,'#ffffff',x<50?.9:.75),pxl(x+rx*.2,y+ry*.8,x+rx*.8,y+ry*.3,SO,.12),...(i%3===0?[pxr(x+.4,y-.2,.8,.8,LOJO,.9)]:[])]);
 const cresta=[0,1,2,3,4,5].map(i=>{const y=14+i*6.4,w=4.4-Math.abs(i-2.4)*.35;return['p',suave([50-w,y,50,y-3.4,50+w,y,50,y+3.8],1),HU,{g:'cresta'+i,s:.5}]});
 return[...nomb('cola',[['p',suave([50,13,44,9,36+f,1.4,30+f,0,31,4,36,9,44,15,50,19,56,15,64,9,69,4,70-f,0,64-f,1.4,56,9],2),C3,{m:'cuero',g:'cola',s:.6}],
   pxl(31.6+f,1.4,47,11.6,C1,.95),pxl(68.4-f,1.4,53,11.6,SO,.15),pxl(40,6.4,46,11.4,C4,.25),pxl(60,6.4,54,11.4,C4,.25)]),
  ...nomb('aletas',[['p',suave([29,31,18,33,8,37+f,3,41+f,5,46,12,49,22,46,30,42],2),C3,{m:'cuero',g:'aI',s:.6}],['p',suave([71,31,82,33,92,37+f,97,41+f,95,46,88,49,78,46,70,42],2),C4,{m:'cuero',g:'aD',s:.6}],
   ...[0,1,2].map(i=>pxl(27-i*.6,34+i*2.6,9+i*2,41+f+i*2.2,C1,.8)),...[0,1,2].map(i=>pxl(73+i*.6,34+i*2.6,91-i*2,41+f+i*2.2,SO,.2))]),
  ...nomb('cuerpo',[['p',suave([50,10,60,12,68,17,74,25,76.4,34,75,44,70,52,62,58.4,50,61.6,38,58.4,30,52,25,44,23.6,34,26,25,32,17,40,12],2),C3,{m:'cuero',g:'c',s:1}],
   ['p',suave([66,17,72,24,75.6,33,74.4,43,70,51,63,57,66,46,68,34,67,24],2),C4,{m:'cuero',g:'sombra',t:.25}],
   ...escudos,...cresta,...[0,1,2,3,4,5].map(i=>pxl(46.6+Math.abs(i-2.4)*.35,14+i*6.4,50,10.8+i*6.4,'#ffffff',1)),
   pxl(27,24,33,16,'#f0ead8',.95),pxl(24.6,30,24.4,40,'#f0ead8',.85),pxl(68,17.6,74.6,26.6,SO,.15),...[[29.6,40.6],[71,40],[43,50.6],[57,52.6],[29,33]].map(([x,y])=>pxr(x,y,1,1,'#5a5040',.15)),
   pxl(38,41,43,44,'#8e8670',.3),pxl(57,27,62,30,'#8e8670',.3),pxl(64,44,69,46.4,'#8e8670',.3),pxl(44,53,48,55,'#8e8670',.25)]),
  ...nomb('arpones',[['l',22,30,32,36,1.2,LHIE,{g:'arp1'}],['l',76,46,68,50,1.2,LHIE,{g:'arp2'}],['l',36,50,30,58,1.2,LHIE,{g:'arp3'}],
   ['l',22,30,16,26.4,.6,LCAB,{g:'cabo1'}],['l',16,26.4,12,27.6,.6,LCAB,{g:'cabo1b'}],['l',76,46,81,45,.6,LCAB,{g:'cabo2'}],['l',36,50,41,46.4,.6,LCAB,{g:'cabo3'}],
   pxl(22.4,29.6,31.6,35.4,'#a8aeb8',.9),pxr(32,35.6,.8,.8,'#5a2a20',.3),pxr(67.6,49.6,.8,.8,'#5a2a20',.3),
   ['l',60,40,71,29,1.5,'#c8a040',{g:'oro',m:'metal'}],['p',[57.6,41,60.6,38.2,61.6,41.6],'#e0c060',{g:'oroP'}],['e',71,29,1.3,1.3,'#ffd34d',{glow:1}],['e',64.6,35.6,.7,.7,'#ffd34d',{glow:1}],pxl(60.2,39.4,70.6,28.6,'#fff0b0',.9)]),
  ...nomb('cabeza',[['p',suave([38,52.6,46,51.6,54,51.6,62,52.6,66.4,58,65.4,64.4,60.6,70,54,72.8,50,73.2,46,72.8,39.4,70,34.6,64.4,33.6,58],2),C1,{m:'cuero',g:'cab',s:.8}],
   ['p',suave([59,53,64.6,55,66.2,60,64.6,65.6,60,70.4,55,72.6,61,64,62,57],2),C2,{m:'cuero',g:'cabS',t:.3}],
   ['p',suave([36.8,55,42,54.2,48,55.6,47,57.8,41,57.4,36.4,57.6],1),'#d8d0ba',{g:'ceja1'}],['p',suave([52,55.6,58,54.2,63.2,55,63.6,57.6,59,57.4,53,57.8],1),C2,{g:'ceja2'}],
   ['e',42,60,2,1.9,'#1a2a34',{g:'c1'}],['e',58,60,2,1.9,'#1a2a34',{g:'c2'}],['e',42,60,1.4,1.4,LOJO,{glow:1}],['e',58,60,1.4,1.4,LOJO,{glow:1}],
   ['e',45,65,1.3,1.3,LOJO,{glow:1}],['e',55,65,1.3,1.3,LOJO,{glow:1}],pxr(41.6,59.4,.6,.6,'#ffffff',1),pxr(57.6,59.4,.6,.6,'#ffffff',1),
   ['p',suave([40.6,68.4,50,67.6,59.4,68.4,58.4,70.6,50,71.4,41.6,70.6],2),'#3a2a20',{g:'boca'}],...[0,1,2,3,4,5,6].map(i=>pxl(42+i*2.65,68.6+Math.abs(i-3)*.12,41.8+i*2.65,70.6-Math.abs(i-3)*.1,HU,.9)),
   pxl(38,53.2,48,52.2,'#ffffff',.9),pxl(35,61,40.6,69,'#f0ead8',.8),pxl(64.8,61.6,59.6,69.6,SO,.15),pxl(50,62.6,50,66.6,C3,.2)])]};

/* ---------- Enjambre ---------- */
/* una pata de quitina en tres tramos (como las del bicho), del color que se diga. k: grosor */
const pataQ2=(x,y,dx,dy,w,g,C=Q3,P=Q5,k=1)=>{const kx=x+dx*.45,ky=y+dy*.45-2.6*k,fx=x+dx,fy=y+dy+w,s=Math.sign(dx)||1;
 return[['l',x,y,kx,ky,1.7*k,C,{g,m:'cuero'}],['l',kx,ky,fx-s*.4,fy-.6,1.1*k,C,{g:g+'b'}],['p',[fx-s*.9*k,fy-1.2*k,fx+s*.5*k,fy-.4,fx+s*.1,fy+.6*k,fx-s*.6*k,fy+.2],P,{g:g+'p'}],
  ['e',kx,ky,.85*k,.85*k,C,{g:g+'r'}],pxl(x,y-.5,kx,ky-.5,C,.8),pxr(kx-.3,ky-.6,.5,.5,QL,.75)]};
const patasQ2=(pares,f,C,P,k)=>pares.flatMap(([x,y,dx,dy],i)=>pataQ2(x,y,dx,dy,(i%2?1:-1)*(f?1.2:-1.2),'pata'+i,C,P,k));
/* un ala de membrana (con sus nervios) desde (x,y) hasta la punta (px,py), hacia el lado s */
const alaQ2=(x,y,px,py,s,c,g)=>[['p',[x,y,px,py,px+s*1.6,py+2.6,x+(px-x)*.7,y+3.4],c,{g,t:.82}],
 pxl(x,y+.4,px,py+.4,QB,.95),pxl(x+s*.6,y+1.4,px-s*1.6,py+2.4,'#8a70c8',.5),pxl(x+s*1,y+2.6,px-s*3.4,py+3.6,'#8a70c8',.5)];

/* zángano: avispa del Enjambre. Alas de membrana que baten, cabeza con antenas, tórax y abdomen de anillos con el aguijón verde */
const ZANGANO2=f=>{const w=f?2:-1;
 return[...nomb('alas',[...alaQ2(12,8.4,2,2+w,-1,'#b8a0e8','alaI'),...alaQ2(14,8.4,24,2+w,1,'#a890d8','alaD')]),
  ...nomb('patas',[[11.4,11.6,-2.6,3],[14.6,11.6,2.6,3],[11.8,13,-1.6,4.4],[14.2,13,1.6,4.4]].map(([x,y,dx,dy],i)=>['l',x,y,x+dx,y+dy,.6,Q5,{g:'pz'+i}])),
  ...nomb('cuerpo',[['e',13,11,3.4,3.4,Q3,{m:'cuero',g:'torax',s:.5}],['p',[10,13.6,16,13.6,15.2,19.6,13,21.6,10.8,19.6],Q1,{m:'cuero',g:'abd',s:.5}],
   ...[15.4,17.4,19.2].map((y,i)=>['l',10.4+i*.4,y,15.6-i*.4,y,.6,Q5,{g:'anillo'+i}]),['p',[12.3,20.6,13,23.4,13.7,20.6],QVE,{g:'aguijon'}],['e',13,22.6,.5,.5,QVE,{glow:1}],
   pxl(10.4,14,11,18.6,QL,.9),pxl(10.6,9.4,12,8,QL,.9)]),
  ...nomb('cabeza',[['e',13,5.8,3.1,2.9,Q4,{m:'cuero',g:'cab',s:.4}],...ojosQ([[11.6,5.4],[14.4,5.4]],.95),pxl(12.2,3.4,10.4,.8,QL,.9),pxl(13.8,3.4,15.6,.8,QL,.9),
   pxr(10.1,.4,.6,.6,QVE,1),pxr(15.3,.4,.6,.6,QVE,1),['p',[12,8.2,12.6,9.6,13.2,8.4],QB,{g:'mand1'}],['p',[14,8.2,13.4,9.6,12.8,8.4],QB,{g:'mand2'}],pxl(10.4,5,11.4,3.6,QL,.85)])]};

/* ariete (de lado, mirando a la derecha): escarabajo de embestida. Caparazón de placas con la luz verde, cabeza-ariete
   de quitina dura con el cuerno y las mandíbulas, y tres patas que trotan */
const ARIETE2=f=>{const pat=[10,16,22].flatMap((x,i)=>{const a=(i+f)%2?1.6:-1.6;return[['l',x,18.6,x+a,22.4,1.7,Q3,{g:'pa'+i,m:'cuero'}],['l',x+a,22.4,x+a*1.5,25.2,1.1,Q3,{g:'pb'+i}],['p',[x+a*1.5-.8,25,x+a*1.5+.9,25,x+a*1.5+.4,25.8],Q5,{g:'pc'+i}],pxr(x+a-.3,21.9,.5,.5,QL,.7)]});
 return[...nomb('patas',pat),
  ...nomb('cuerpo',[['e',19,15.2,13,6.8,Q3,{m:'cuero',g:'vientre',s:.6}],['p',[8,12,22,6,31,9,30,19,10,20],Q1,{m:'cuero',g:'capa',s:1}],['p',[12,9,22,6,31,9,22,11],Q2,{m:'cuero',g:'capa2'}],
   ...[15,20.6,26].map((x,i)=>['l',x,7.6+i*.2,x-1,19.6,.6,Q5,{g:'junta'+i}]),...luzV(18,14,1),pxl(12,10,28,7.4,QB,.9),pxl(8.6,12.4,10.4,19.4,QL,.8),pxl(10.4,19.6,29.6,18.8,Q5,.1),
   ...[[13,15],[24,15.6],[27,12]].map(([x,y])=>pxr(x,y,.6,.6,Q5,.15))]),
  ...nomb('cabeza',[['p',[29,6,38,3,39.4,8,36.6,14,35,18.4,30,19],Q4,{m:'metal',g:'ariete',s:.6}],['p',[33,4,40,-.2,38.4,6],QL,{g:'cuerno',s:.4}],
   ['p',[36.6,13.4,40,14.4,39,16.4,36.2,15.8],QB,{g:'mand1'}],['p',[35.8,15.4,38.8,17.2,37.4,18.2,35.2,16.8],'#c8b0f0',{g:'mand2'}],
   ['e',33.4,14.6,1.3,1.1,QOJ,{glow:1}],pxr(33.1,14.3,.4,.4,'#ffffff',1),pxl(30,7,36,4,QB,.8),pxl(31,10,37,8,Q5,.15),pxl(33.6,4.2,39.2,.6,'#ffffff',.9),...[0,1,2].map(i=>pxl(34+i*1.4,3.6-i*.6,34.6+i*1.4,5.2-i*.6,'#8a70c8',.3))])]};
const volteaY2=(P,h)=>volteaY(P,h);

/* portaesporas: bicho que lleva tres vainas de esporas a cuestas (la cabeza, abajo) */
const PORTAESPORAS2=f=>[...nomb('patas',patasQ2([[11,16,-9,-5],[10,19,-10,1],[11,22,-9,5],[25,16,9,-5],[26,19,10,1],[25,22,9,5]],f,Q3,Q5,1)),
 ...nomb('cuerpo',[['e',18,21,9,5.4,Q1,{m:'cuero',g:'abd',s:.6}],['p',[9,14,27,14,28.5,18,24.5,21.5,11.5,21.5,7.5,18],Q2,{m:'cuero',g:'tor',s:.8}],
  pxl(9.4,14.4,26.6,14.4,QB,.85),pxl(18,14.4,18,21.2,Q5,.1),...ojosQ([[14,22.4],[22,22.4],[16.4,23.4],[19.6,23.4]],.75),
  ['p',[15.6,25,17.4,24.6,17,27.4],QB,{g:'mand1'}],['p',[20.4,25,18.6,24.6,19,27.4],QB,{g:'mand2'}]]),
 ...nomb('vainas',[[12,10],[18,8],[24,10]].flatMap(([x,y],i)=>[['l',x,y+3.4,x+(18-x)*.2,14.6,.9,QVE2,{g:'tallo'+i}],['e',x,y,4,4.4,QVE2,{m:'cuero',g:'vaina'+i,s:.5}],['e',x,y-.6,2.6,2.8,'#5ac87a',{g:'carne'+i}],
  ['e',x-.8,y-1.6,.85,.85,'#e8ffd0',{glow:1}],['e',x+1,y+.6,.5,.5,'#9fff6a',{glow:1}],pxl(x-3.2,y-1,x-2,y-3.4,'#8ae8a0',.9),pxl(x+2.8,y+1.6,x+1.4,y+3.6,'#1a3a24',.15)]))];

/* brote: vaina de carne que late sobre su charco de membrana, con la grieta verde y raicillas */
const BROTE2=f=>{const r=f*.4;
 return[['e',8,14.6,7,2.8,QMEM2,{m:'cuero',g:'charco',s:.3}],['p',[2.4,14,4.6,12.6,5.4,15.4],'#2a5a3a',{g:'raiz1'}],['p',[13.6,14,11.4,12.4,10.8,15.6],'#2a5a3a',{g:'raiz2'}],
  ['e',8,10,5.6+r,6.4+r,'#3a7a4a',{m:'cuero',g:'vaina',s:.6}],['e',7,8.4,3.4,3.6,'#5ac87a',{g:'luz',t:.7}],['l',8,4,8,16,.8,'#1a3a24',{g:'grieta'}],['e',8,10,1+r,3,QVE,{glow:1}],
  pxl(4,8,6,14,'#8ae8a0',.9),pxl(12,7,11,13,'#1a3a24',.2),pxl(5.6,4.6,7.4,3.8,'#c8ffd8',.95),...[[5.2,11.6],[10.8,8],[10.4,12.6]].map(([x,y])=>pxr(x,y,.5,.5,'#1a3a24',.15)),pxl(1.6,15.2,3.6,16.4,'#4a3a4a',.2)]};

/* tejedora: araña de ocho patas con la gema verde en el lomo, cuatro ojos, el abdomen marcado y el hilo que cuelga */
const TEJEDORA2=f=>{const sw=f?.6:-.4;
 return[...nomb('hilo',[pxl(19,22.4,19+sw,27.8,'#e8e0f0',.95)]),
  ...nomb('patas',patasQ2([[13,12,-10,-7],[12,15,-11,-2],[12,18,-11,3],[13,20,-9,7],[25,12,10,-7],[26,15,11,-2],[26,18,11,3],[25,20,9,7]],f,Q3,Q5,1)),
  ...nomb('abdomen',[['e',19,18.2,5.2,4.6,Q3,{m:'cuero',g:'abd',s:.6}],['p',[16.8,21.4,18,25,19,22,20,25,21.2,21.4],QL,{g:'hilera'}],
   ...[0,1].map(i=>pxl(16.4+i,16.4+i*1.6,19,18+i*1.6,QL,.6)).concat([0,1].map(i=>pxl(21.6-i,16.4+i*1.6,19,18+i*1.6,QL,.6))),...ojosQ([[16.6,17],[21.4,17],[18,15.6],[20,15.6]],.7)]),
  ...nomb('cefalo',[['e',19,9,8,6.6,Q1,{m:'cuero',g:'cef',s:.8}],['e',19,8,5.6,4.2,Q2,{m:'cuero',g:'cef2'}],['e',19,3.8,1.6,1.6,QVE2,{g:'engaste'}],['e',19,3.6,1.1,1.1,QVE,{glow:1}],
   pxl(13,7,25,7,QB,.7),...[0,1,2].map(i=>pxl(15+i*4,10.4,17+i*4,13,Q5,.15)),pxl(12,9,13.4,5,QL,.9),pxr(18.6,3.2,.4,.4,'#ffffff',1)])]};

/* nido: colmena de cera ámbar con diez celdas (en algunas late una larva verde), la membrana del suelo y una gota que cuelga */
const NIDO2=f=>{const C=[[12,10],[19,8],[26,10],[9,17],[16,15],[23,15],[30,17],[12,24],[19,22],[26,24]];
 return[['e',19,33,17,2.8,QMEM2,{m:'cuero',g:'membrana',s:.3}],['p',[6,32,4,14,12,4,26,4,34,14,32,32],QAMB2,{m:'cuero',g:'cera',s:.8}],['p',[19,4,26,4,34,14,32,32,19,32],'#986624',{m:'cuero',g:'cera2'}],
  ...C.flatMap(([x,y],i)=>{const vive=i%3===f;return[['e',x,y,3.3,3.1,QAMB,{m:'cuero',g:'celda'+i,s:.4}],['e',x,y+.2,2,1.9,vive?QVE2:'#4a2a10',{g:'hueco'+i}],
   vive?['e',x,y+.2,1.2,1.1,QVE,{glow:1}]:pxl(x-.8,y+.4,x+.6,y-.4,'#7a5a2a',.5),pxl(x-2.4,y-1.4,x-.6,y-2.6,'#ffe0a0',.9)]}),
  ['p',[18,32,19,36,20,32],QAMB,{g:'gota'}],pxl(8,30,6,15,'#f0c070',.9),pxl(13,5,25,5,'#f0c070',.8),pxl(32.4,15,31,31,'#5a3a14',.2),pxl(22,27.6,24,31,'#5a3a14',.2),pxr(18.8,33.6,.5,.8,'#ffe0a0',1)]};

/* langosta (nave-bicho; morro abajo): alas de membrana con nervios, patas recogidas, cuerpo de anillos, la luz verde y la cabeza con los ojos */
const LANGOSTA2=f=>[...nomb('alas',[['p',[11,10,0,16,2,22,11,17],'#a890d8',{g:'alaI',t:.8}],['p',[15,10,26,16,24,22,15,17],'#a890d8',{g:'alaD',t:.8}],
  pxl(10.6,10.6,1,16.6,QB,.95),pxl(10.6,12.6,2.4,19.6,'#7a60b8',.5),pxl(10.6,14.6,4.6,20.6,'#7a60b8',.5),pxl(15.4,10.6,25,16.6,QB,.7),pxl(15.4,12.6,23.6,19.6,'#7a60b8',.5),pxl(15.4,14.6,21.4,20.6,'#7a60b8',.5)]),
 ...nomb('patas',[['l',10,20,4,28,1.4,Q3,{g:'p1',m:'cuero'}],['l',16,20,22,28,1.4,Q3,{g:'p2',m:'cuero'}],['l',10.4,16,6.4,13,1,Q3,{g:'p3'}],['l',15.6,16,19.6,13,1,Q3,{g:'p4'}],pxr(3.6,27.6,.8,.8,Q5,.1),pxr(21.6,27.6,.8,.8,Q5,.1)]),
 ...nomb('cuerpo',[['e',13,15,4,10,Q3,{m:'cuero',g:'cuerpo',s:.6}],['p',[9,8,17,8,16,22,13,27,10,22],Q1,{m:'cuero',g:'lomo',s:.6}],...[11,14,17,20].map((y,i)=>pxl(9.6+i*.2,y,16.4-i*.2,y,Q5,.1)),
  ...luzV(13,12,1),pxl(10,9,10.4,20,QB,.9)]),
 ...nomb('cabeza',[['e',13,24.4,3.1,3.4,Q4,{m:'cuero',g:'cab',s:.4}],...ojosQ([[11.4,25.2],[14.6,25.2]],.9),pxl(11.6,27.4,10,29.6,QL,.9),pxl(14.4,27.4,16,29.6,QL,.9),pxl(10.8,22.4,12.4,21.6,QL,.85)])];

/* saco de esporas: bolsa translúcida que flota, con las esporas encendidas dentro, venas y tres zarcillos */
const SACOESP2=f=>[...nomb('zarcillos',[6,11,16].flatMap((x,i)=>ondaQ(x,15,8,1+f*.6+i*.2,3,.7,i===1?Q3:Q4).map(p=>[...p,{g:'z'+i}]))),
 ...nomb('saco',[['e',11,10,8,8,'#4a7a5a',{g:'membrana',t:.82}],['e',11,10.4,6.2,6,'#3a6a4a',{m:'cuero',g:'carne'}],
  ...[[8,8],[13,7],[10,12],[14,11],[11.6,9.4]].map(([x,y],i)=>['e',x,y,i===4?.8:1.2,i===4?.8:1.2,QVE,{glow:1}]),
  pxl(6,6,9,3.6,'#c8ffd8',.95),pxl(4,9,4.6,13,'#c8ffd8',.7),pxl(8,14,11,16,'#2a4a34',.2),pxl(15,6,17,9,'#2a4a34',.2),['p',[9.6,17.4,12.4,17.4,11,19.2],Q3,{g:'boca'}]])];

/* colmena flotante: roca hueca invadida por el Enjambre; cuatro bocas de quitina con la luz dentro, grietas y zarcillos */
const COLMENAFLOT2=f=>[['p',[4,20,10,6,24,2,38,8,42,22,34,36,18,38,6,32],'#3a3430',{m:'cuero',g:'roca',s:.8}],['p',[8,20,12,8,24,5,36,10,38,22,24,24],'#4a423a',{m:'cuero',g:'roca2'}],
 ['p',[24,24,38,22,34,36,18,38],'#2e2824',{m:'cuero',g:'roca3'}],
 ...[[14,14,4],[28,12,3.4],[30,26,4.4],[16,28,3]].flatMap(([x,y,r],i)=>[['e',x,y,r+1.6,r+1.2,Q3,{m:'cuero',g:'labio'+i,s:.4}],['e',x,y,r,r*.8,Q5,{g:'boca'+i}],['e',x,y,r*.5,r*.4+f*.3,QVE,{glow:1}],
  pxl(x-r-.6,y-.6,x-r*.4,y-r-.4,QL,.85),...[0,1,2].map(k=>{const a=k*2.1+i;return pxr(x+Math.cos(a)*(r+1.6)-.2,y+Math.sin(a)*(r+1.2)-.2,.5,.5,Q2,.9)})]),
 ...[[20,9],[22.6,19.4],[9,23],[35.6,18]].map(([x,y],i)=>['e',x,y,1.6,1.1,Q3,{g:'costra'+i,m:'cuero'}]),
 pxl(10,10,22,4,'#6a6058',.95),pxl(36,30,40,22,'#2a2420',.2),pxl(7,24,10,29,'#2a2420',.2),pxl(34,9,37,14,'#2a2420',.3),...[[21,32],[37,17],[8,15]].map(([x,y])=>pxr(x,y,.7,.7,'#6a6058',.9))];
const NIDOSUP2=f=>SC(COLMENAFLOT2(f),.5);

/* ---------- jefes del Enjambre ---------- */
/* la Reina Hiladora: araña enorme de patas gruesas, gema y boca verdes, cinco ojos en el abdomen y la corona de púas de oro */
const HILADORA2=f=>[...nomb('patas',patasQ2([[30,24,-24,-16],[28,30,-26,-4],[28,36,-26,8],[30,42,-22,16],[46,24,24,-16],[48,30,26,-4],[48,36,26,8],[46,42,22,16]],f,Q3,Q5,1.7)),
 ...nomb('abdomen',[['e',38,38,11,10,Q3,{m:'cuero',g:'abd',s:.8}],['e',38,36.4,8.4,7,Q3,{m:'cuero',g:'abd2',s:.4}],['p',[30,44,34,54,37,46,39,46,42,54,46,44],QL,{g:'hileras',s:.5}],
  ...ojosQ([[33,37],[43,37],[35.4,34],[40.6,34],[38,40]],1.1),pxl(28.6,34,31,30,QL,.85),pxl(46,44,43,47,Q5,.1),...[0,1,2].map(i=>pxl(33+i*2.6,44.4,34+i*2.6,46.6,Q5,.15))]),
 ...nomb('cefalo',[['e',38,18,15,12,Q1,{m:'cuero',g:'cef',s:1}],['e',38,16,10,7.6,Q2,{m:'cuero',g:'cef2'}],['e',38,9.2,3.4,3.4,QVE2,{g:'engaste'}],['e',38,9,2.6,2.6,QVE,{glow:1}],['e',37.4,8.4,.9,.9,'#ffffff',{glow:1}],
  ['e',38,20.4,4.4,3.2,QVE2,{g:'boca'}],['e',38,20.4,2,1.6,QVE,{glow:1}],['p',[33.4,21,35.4,20,35,25.4],QB,{g:'quel1'}],['p',[42.6,21,40.6,20,41,25.4],QB,{g:'quel2'}],
  pxl(26,14,50,14,QB,.8),pxl(24,18,27,10,QL,.9),...[0,1,2].map(i=>pxl(31+i*7,20,33+i*7,26,Q5,.15)),pxl(30,10.6,34,8.4,'#ffffff',.85)]),
 ...nomb('corona',[[31.4,25.4],[35.8,22],[40.2,22],[44.6,25.4]].flatMap(([c,p],i)=>[['p',[c-1.8,30,c,p,c+1.8,30],AU,{m:'metal',g:'pua'+i,s:.4}],pxl(c-1.2,29.6,c-.1,p+.6,'#fff0b0',.95)]))];
/* la Reina Zumbadora: polilla gigante. Cuatro alas de escamas con dos ocelos de ámbar, cuerpo peludo de anillos y antenas de pluma */
const ZUMBADORA2=f=>{const a=f?6:-2.4,b=f?3:-1.2;
 return[...nomb('alasB',[['p',[33,28,14,36-b,12,48-b,32,34],Q4,{m:'tela',g:'abI',s:.5}],['p',[37,28,56,36-b,58,48-b,38,34],Q4,{m:'tela',g:'abD',s:.5}],pxl(32,30,15,46-b,'#6a4aa8',.6),pxl(38,30,55,46-b,Q5,.3)]),
  ...nomb('alas',[['p',[35,18,4,4+a,0,24,10,36,33,28],Q3,{m:'tela',g:'aI',s:.8}],['p',[35,18,66,4+a,70,24,60,36,37,28],Q3,{m:'tela',g:'aD',s:.8}],
   ['p',[30,20,9,8+a,5,20,12,31,30,26],Q1,{m:'tela',g:'aI2',t:.45}],['p',[40,20,61,8+a,65,20,58,31,40,26],Q1,{m:'tela',g:'aD2',t:.35}],
   ...[[16,18],[54,18]].flatMap(([x,y],i)=>[['e',x,y+a*.3,6,5,QAMB2,{g:'oc'+i,s:.3}],['e',x,y+a*.3,4.4,3.6,Q5,{g:'oc2'+i}],['e',x,y+a*.3,3.4,3,QVE,{glow:1}],['e',x-.8,y+a*.3-.8,1.2,1.2,'#ffffff',{glow:1}]]),
   pxl(8,10+a*.7,30,20,QL,.7),pxl(62,10+a*.7,40,20,QL,.5),pxl(4,18,28,22,'#8a70c8',.5),pxl(66,18,42,22,'#8a70c8',.4),pxl(10,34,30,26,'#2a1650',.2),pxl(60,34,40,26,'#2a1650',.2),
   ...[0,1,2,3,4].map(i=>pxr(3+i*1.4,6+a+i*3.4,.6,.6,QB,.9))]),
  ...nomb('cuerpo',[['e',35,24.4,5,12,Q1,{m:'tela',g:'cuerpo',s:.6}],...[18,22,26,30,34].map((y,i)=>pxl(31+i*.3,y,39-i*.3,y,Q5,.15)),['p',[33.4,34.6,35,38.6,36.6,34.6],QVE2,{g:'cola'}],
   ['e',35,12.4,4.2,3.8,Q2,{m:'tela',g:'cab',s:.4}],...ojosQ([[33,12.2],[37,12.2]],1.1),pxl(31.4,20,31.8,30,QB,.85),
   ['l',33,9,28,2,.6,QL,{g:'ant1'}],['l',37,9,42,2,.6,QL,{g:'ant2'}],...[0,1,2,3].map(i=>pxl(31.8-i*1.1,7.4-i*1.4,30.2-i*1.1,7.6-i*1.4,QL,.8)),...[0,1,2,3].map(i=>pxl(38.2+i*1.1,7.4-i*1.4,39.8+i*1.1,7.6-i*1.4,QL,.6))])]};
/* el Gusano de las Galerías: sale de su agujero con cinco anillos y abre la boca en cinco pétalos de dientes */
const GUSANO2=f=>{const g=f*2;
 return[['e',28,60,24,6,'#2a1e18',{m:'cuero',g:'agujero',s:.3}],['e',28,59,18,3.6,'#120c0a',{g:'hondo'}],pxl(6,58,12,55,'#4a3a2a',.9),
  ...nomb('anillos',[0,1,2,3,4].flatMap(i=>[['e',28,54-i*9,14-i*.8,6,i%2?Q1:Q3,{m:'cuero',g:'an'+i,s:.6}],['e',28,52.6-i*9,11-i*.8,3.4,i%2?Q2:Q1,{m:'cuero',g:'anl'+i,t:.62}],
   pxl(15+i*.8,53-i*9,18+i*.8,50-i*9,QB,.85),pxl(40-i*.8,56-i*9,36-i*.8,59-i*9,Q5,.1),pxr(20+i*2,55-i*9,.6,.6,QVE,.9)])),
  ...nomb('petalos',[0,1,2,3,4].flatMap(i=>{const a=-Math.PI/2+(i-2)*.62,c=Math.cos,s=Math.sin,R=18+g;return[['p',[28,14,28+c(a-.3)*10,14+s(a-.3)*10,28+c(a)*R,14+s(a)*R,28+c(a+.3)*10,14+s(a+.3)*10],i%2?Q2:QMEM,{m:'cuero',g:'pet'+i,s:.5}],
   pxl(28+c(a)*4,14+s(a)*4,28+c(a)*(R-2),14+s(a)*(R-2),i%2?QB:'#c89ab8',.7),['p',[28+c(a-.12)*8,14+s(a-.12)*8,28+c(a)*11,14+s(a)*11,28+c(a+.12)*8,14+s(a+.12)*8],QB,{g:'dp'+i}]]})),
  ...nomb('boca',[['e',28,14,8,5,'#2a0a1a',{g:'boca'}],['e',28,14.6,5,3,'#4a0a2a',{g:'garg'}],...[0,1,2,3,4,5].map(i=>['p',[22+i*2.4,12,23.2+i*2.4,16,24.4+i*2.4,12],QB,{g:'d'+i}]),['e',28,15.4,3,2,QVE,{glow:1}]])]};
/* la Colmena Madre: el ojo enorme de la colmena (iris amarillo y pupila de rendija) en su cerco de quitina, con ocho púas y cuatro nodos verdes */
const COLMENAMADRE2=(f,an=0)=>{const g=f*2+an*1.6;
 return[...nomb('puas',[0,1,2,3,4,5,6,7].flatMap(i=>{const a=i*Math.PI/4,c=Math.cos,s=Math.sin;return[['p',[52+c(a-.35)*16,42+s(a-.35)*14,52+c(a)*(46+g),42+s(a)*(38+g),52+c(a+.35)*16,42+s(a+.35)*14],i%2?Q1:Q3,{m:'cuero',g:'pua'+i,s:.6}],
   pxl(52+c(a-.2)*18,42+s(a-.2)*16,52+c(a)*(44+g),42+s(a)*(36+g),i<4?Q5:QL,i<4?.15:.8)]})),
  ...nomb('nodos',[0,2,4,6].flatMap(i=>{const a=i*Math.PI/4,x=52+Math.cos(a)*(34+an*.8),y=42+Math.sin(a)*(28+an*.8);return[['e',x,y,3.6,3.6,QVE2,{g:'nodo'+i}],['e',x,y,2.6+an*.5,2.6+an*.5,QVE,{glow:1}],['e',x-.8,y-.8,.9,.9,'#ffffff',{glow:1}]]})),
  ...nomb('ojo',[['e',52,42,23,20,Q4,{m:'cuero',g:'cerco',s:1}],...[0,1,2,3,4,5,6,7,8,9,10,11].map(i=>{const a=i*Math.PI/6+.26;return['p',[52+Math.cos(a-.2)*18,42+Math.sin(a-.2)*15.6,52+Math.cos(a)*22.6,42+Math.sin(a)*19.6,52+Math.cos(a+.2)*18,42+Math.sin(a+.2)*15.6],i%2?Q3:Q1,{g:'pl'+i}]}),
   ['e',52,42,16,13.6,'#2a1040',{g:'parpado'}],['e',52,42,14,12,'#f0e0a0',{g:'blanco'}],['e',52,42,8.4,10,QOJ,{glow:1}],['e',52,42,6+an*.4,8+an*.4,'#ffb83a',{glow:1}],['e',52,42,2.6+Math.max(0,f)*.4-an*.5,8,'#1a1020',{g:'pupila'}],
   ['e',48.6,37.4,1.6,1.6,'#ffffff',{glow:1}],pxl(40,34,46,30,'#ffffff',.9),pxl(38,48,42,52,'#a89060',.3),...[0,1,2,3].map(i=>pxl(44+i*5,33.4,45+i*5,35.4,'#c8a060',.4)),
   pxl(30.6,30,36,24,QL,.85),pxl(70,56,74,50,Q5,.1)])]};
/* el Corazón de la Colmena: corazón de carne con venas, el núcleo verde y el rombo de luz que late dentro */
const CORAZONCOLMENA2=(f,an=0)=>[...nomb('venas',[0,1,2,3,4,5].flatMap(i=>{const a=i*1.05+.3,c=Math.cos,s=Math.sin;return[['l',28+c(a)*14,26+s(a)*12,28+c(a)*21,26+s(a)*18,1.8,QMEM2,{g:'v'+i,m:'cuero'}],['l',28+c(a)*21,26+s(a)*18,28+c(a+.2)*27,26+s(a+.2)*24,1.1,QMEM2,{g:'vb'+i}],
  ['l',28+c(a)*21,26+s(a)*18,28+c(a-.25)*26,26+s(a-.25)*23,.8,QMEM2,{g:'vc'+i}],pxl(28+c(a)*15,26+s(a)*13-.5,28+c(a)*20,26+s(a)*17-.5,'#b08aa8',.7)]})),
 ...nomb('corazon',[['e',28,26,20+f+an*.8,18+f+an*.8,'#7a3a5a',{m:'cuero',g:'carne',s:1}],['e',25,23,13,11,'#9a4a6a',{m:'cuero',g:'carne2',t:.62}],
  ['p',[14,22,18,14,24,10,22,16,18,22],'#a85a7a',{m:'cuero',g:'lobulo'}],...[[12,28],[20,38],[38,36],[44,22]].map(([x,y],i)=>pxl(x,y,x+3,y+1+i%2,'#4a1a34',.15)),
  ['e',28,26,10.4,9.4,QVE2,{g:'nucleo',s:.4}],['e',28,26,8,7.4,'#1a3a24',{g:'nucleo2'}],['p',[28,17-an*.6,33+an*.6,26,28,35+an*.6,23-an*.6,26],'#ffe08a',{glow:1}],['p',[28,20,31,26,28,32,25,26],'#ffffff',{glow:1}],
  pxl(14,20,20,12,'#e0a8c8',.9),...[0,1,2].map(i=>pxl(18+i*8,38+f,20+i*8,44+f,QVE,.6)),pxr(16,17,1,1,'#f0c8d8',1)])];

/* ---------- Velo ---------- */
/* un cristal tallado (rombo alargado) con su cara de luz, su cara de sombra y el filo blanco. a: inclinación */
const cristal2=(cx,cy,w,h,c1,c2,g,a=0)=>{const R=(x,y)=>[cx+x*Math.cos(a)-y*Math.sin(a),cy+x*Math.sin(a)+y*Math.cos(a)],A=R(0,-h),B=R(w,0),C=R(0,h),D=R(-w,0),M=R(-w*.2,-h*.1);
 return[['p',[...A,...B,...C,...D],c1,{g,m:'metal',s:.5}],['p',[...A,...C,...D],c2,{g:g+'s'}],['p',[...A,...M,...D],VB,{g:g+'l',t:.85}],pxl(...A,...D,VB,1),pxl(...A,...B,c1,.95),pxl(...C,...B,V4,.15)]};
/* astilla: tres esquirlas de cristal que giran alrededor de su núcleo */
const ASTILLA2=f=>[...[0,1,2].flatMap(i=>{const a=i*2.09+f*.3,x=10+Math.cos(a)*5,y=9+Math.sin(a)*4;return cristal2(x,y,2.5,5.2,i%2?V1:V5,V2,'esq'+i,Math.cos(a)*.35)}),
 ['e',10,9,2.4,2.4,VO,{g:'cuenco',t:.3}],...nucleoV(10,9,1.6),pxr(9.4,8.4,.5,.5,'#ffffff',1)];
/* prismático: obelisco de cristal con la corona tallada, el núcleo en el pecho y tres losas que orbitan (las de atrás, tapadas) */
const PRISMATICO2=f=>{const losas=[0,1,2].map(i=>{const a=i*2.09+f*.5;return{a,x:15+Math.cos(a)*11,y:18+Math.sin(a)*4,c:i?V5:V3,i}}),
 losa=l=>[['p',[l.x-2,l.y-6,l.x+2,l.y-5.4,l.x+2,l.y+6,l.x-2,l.y+5.4],l.c,{g:'losa'+l.i,m:'metal',s:.4}],['p',[l.x+.6,l.y-5.6,l.x+2,l.y-5.4,l.x+2,l.y+6,l.x+.6,l.y+5.8],V4,{g:'losaS'+l.i}],pxl(l.x-1.8,l.y-5.6,l.x-1.8,l.y+5,VB,.95)];
 return[['e',15,33.4,9,2.4,VO,{g:'sombra',t:.1}],...losas.filter(l=>Math.sin(l.a)<0).flatMap(losa),
  ['p',[11,6,19,6,21,32,9,32],V1,{m:'metal',g:'torre',s:1}],['p',[15.6,6,19,6,21,32,16,32],V4,{m:'metal',g:'torreS'}],['p',[9,30.6,21,30.6,22.4,33,7.6,33],V2,{g:'peana',m:'metal'}],
  ...[12,18,24].map((y,i)=>pxl(9.6+i*.2,y,20.4-i*.2,y+.4,V4,.2)),pxl(11.2,6.4,9.4,31.6,VB,1),pxl(13.4,9,12.6,28,'#ffffff',.6),
  ...cristal2(15,5,5,5.4,V3,V2,'corona'),['p',[11.4,4,12.6,-.6,13.8,4],V5,{g:'pico1'}],['p',[16.2,4,17.4,-1.2,18.6,4],V3,{g:'pico2'}],
  ['e',15,18,2.6,2.6,VO,{g:'cuenco'}],...nucleoV(15,18,1.7),...losas.filter(l=>Math.sin(l.a)>=0).flatMap(losa)]};
/* lente: un ojo de cristal en su corona de seis pétalos que gira, con el iris en anillos y la pupila rosa */
const LENTE2=f=>[...[0,1,2,3,4,5].flatMap(i=>{const a=i*Math.PI/3+f*.2,c=Math.cos,s=Math.sin;return[['p',[11+c(a)*6.6,11+s(a)*6.6,11+c(a+.3)*10.4,11+s(a+.3)*10.4,11+c(a+.55)*6.6,11+s(a+.55)*6.6],i%2?V1:V2,{g:'pet'+i,m:'metal',s:.4}],
  pxl(11+c(a)*7,11+s(a)*7,11+c(a+.3)*10,11+s(a+.3)*10,i<3?V4:VB,i<3?.2:.95)]}),
 ['e',11,11,7,7,V4,{m:'metal',g:'aro',s:.6}],['e',11,11,5.4,5.4,V3,{g:'iris'}],['e',11,11,4,4,V5,{g:'iris2'}],['e',11,11,2.6,2.6,VO,{g:'pupila'}],...nucleoV(11,11,1.4,'#ff7ab6'),
 pxl(6,8.6,8.6,5.6,VB,1),pxl(13.4,15.6,16,13.2,'#3a5a7a',.2),pxr(8.6,8.4,.8,.8,'#ffffff',1),...[0,1,2,3,4,5,6,7].map(i=>{const a=i*Math.PI/4;return pxr(11+Math.cos(a)*6.2-.2,11+Math.sin(a)*6.2-.2,.4,.4,i<4?VB:V2,.9)})];
/* cascarón: cerrado es una concha de piedra con estrías (no recibe daño); abierto levanta la tapa y enseña sus cristales y el núcleo */
const CASCARON2=f=>{const P='#5a5a66',P2='#4a4a56',P3='#3a3a46',L='#8a8a96';
 const base=[['e',15,20.4,13,3.6,VO,{g:'sombra',t:.1}],['p',[3,16,4.6,19.6,15,21.6,25.4,19.6,27,16,15,17.6],P2,{m:'cuero',g:'valva',s:.6}],
  ...[7,11,15,19,23].map((x,i)=>pxl(x,17+Math.abs(x-15)*.06,x+(x-15)*.08,20.2-Math.abs(x-15)*.08,P3,.2)),pxl(3.6,16.6,6,19.2,L,.8)];
 const tapa=dy=>[['p',[3,16+dy,6,8+dy,15,4+dy,24,8+dy,27,16+dy,22,19+dy,8,19+dy],P,{m:'cuero',g:'tapa',s:.8}],['p',[15,4+dy,24,8+dy,27,16+dy,22,19+dy,15,18+dy],P2,{m:'cuero',g:'tapaS'}],
  ...[[9,9.6],[12,7.4],[18,7.4],[21,9.6]].map(([x,y],i)=>pxl(x,y+dy,x+(x-15)*.3,y+8.6+dy,i<2?L:P3,i<2?.85:.2)),pxl(6,8+dy,15,4+dy,L,.95),pxl(3.4,16+dy,6,8.6+dy,L,.85),...[[10,13],[19,12],[15,9]].map(([x,y])=>pxr(x,y+dy,.6,.6,P3,.15))];
 return f?[...base,['p',[6,16.4,9,12.6,15,11,21,12.6,24,16.4,15,18.6],'#3a2a5a',{g:'interior'}],
   ...[0,1,2,3,4].flatMap(i=>cristal2(9+i*3,13.4,1.5,3.4,i%2?VV:V6,V2,'cr'+i,(i-2)*.18)),...nucleoV(15,14.4,1.7,VV),...tapa(-5.6)]
  :[...base,...tapa(0),['l',6,14.6,24,14.6,1,P3,{g:'junta'}],pxl(6.4,14.2,23.6,14.2,L,.6)]};
/* fantasma: campana de niebla translúcida, con la luz dentro, dos ojos cian y cuatro jirones que ondean */
const FANTASMA2=f=>{const w=f?1:-1;
 return[...[6,10,14,18].flatMap((x,i)=>{const d=w*(i%2?1:-1);return[['l',x,12,x+d*.6,18,.9,'#8a9ab0',{g:'j'+i,t:.6}],['l',x+d*.6,18,x+d*1.2,24,.6,'#8a9ab0',{g:'jb'+i,t:.45}]]}),
  ['e',12,10,10,8,'#a8b8c8',{g:'campana',t:.85}],['e',12,8,7.4,5.4,'#d0dce8',{g:'luz',t:.92}],
  ['e',9,10,1.6,1.8,'#2a3a58',{g:'c1'}],['e',15,10,1.4,1.8,'#2a3a58',{g:'c2'}],...nucleoV(9,10,1,VN),...nucleoV(15,10,.9,VN),pxl(5,5.6,9,3,'#ffffff',.95),pxl(4,9,4.4,12,'#ffffff',.7),pxr(11.6,13.4,.8,.5,'#2a3a58',.2)]};
/* espina (nave del Velo): estrella de tres hojas de cristal que gira con el núcleo rosa en el centro */
const ESPINA2=f=>[...[0,1,2].flatMap(i=>{const a=i*2.09+f*.2,c=Math.cos,s=Math.sin,x=12+c(a)*6,y=12+s(a)*6,px=12+c(a)*12,py=12+s(a)*12,n1=[x+c(a+1.57)*3,y+s(a+1.57)*3],n2=[x-c(a+1.57)*3,y-s(a+1.57)*3];
  return[['p',[12,12,...n1,px,py,...n2],i?V1:V5,{g:'hoja'+i,m:'metal',s:.4}],['p',[12,12,...n1,px,py],i?V3:V3,{g:'hojaL'+i,t:.8}],pxl(12,12,px,py,VB,.95),pxl(...n2,px,py,V4,.2)]}),
 ['e',12,12,2.8,2.8,VO,{g:'cubo'}],...nucleoV(12,12,2,'#ff7ab6')];
/* Escarcha: el bicho a lo grande, de hielo, con la corona de carámbanos y la escarcha que le cae del lomo */
const ESCARCHA2=f=>{const P=SCN(RE(BUG2(f),{[B_ABD]:'#3a6a9a',[B_TOR]:'#6aa8d8',[B_CAB]:'#a8d8f8',[B_PATA]:'#2a4a78',[B_RAYA]:'#3a5a8a',[B_GARRA]:'#ffffff',[B_OJO]:'#5ce1ff',[B_LUZ]:'#dff4ff'}),1.8);
 return conEsc([...P,...nomb('corona',[...cristal2(25.6,1,2,4.6,'#dff4ff','#a8d8f8','c1',-.25),...cristal2(32.4,-.6,2.4,5.6,'#ffffff','#a8d8f8','c2'),...cristal2(39.2,1,2,4.6,'#dff4ff','#a8d8f8','c3',.25),
   ['e',32.4,1.4,1.3,1.3,'#5ce1ff',{glow:1}],['e',32.2,1.2,.5,.5,'#ffffff',{glow:1}]]),
  ...nomb('escarcha',[...[[14,28],[22,33],[44,33],[51,27],[33,38]].map(([x,y],i)=>['p',[x-1,y,x+1,y,x,y+2.4+(i%2)],'#dff4ff',{g:'caramb'+i}]),
   ...[[18,22],[47,22],[29,30],[38,30]].map(([x,y])=>pxr(x,y,.6,.6,'#ffffff',1))])],P,1)};

Object.assign(NUEVO2,{bug:[36,26,BUG2,.72],nodriza:[51,40,NODRIZA2,.72],larva:[23,17,LARVA2,.72],escupidor:[36,26,ESCUPIDOR2,.72],excavador:[36,28,EXCAVADOR2,.72],monticulo:[28,15,MONTICULO2,0],
 reina:[80,62,f=>T(REINA2(f),0,3),.72],
 remora:[30,17,REMORA2,.72],cria:[37,21,CRIA2,.72],polipo:[21,23,POLIPO2,.72],pez:[13,9,PEZ2,.72],anciano:[Math.ceil(100*ESC_ANCIANO),Math.ceil(74*ESC_ANCIANO),f=>SCN(ANCIANO2(f),ESC_ANCIANO),0,1],
 zangano:[26,24,ZANGANO2,.72],ariete:[41,26,ARIETE2,.72],arieteV:[41,26,f=>volteaY(ARIETE2(f),26),.72],portaesporas:[36,28,PORTAESPORAS2,.72],brote:[16,18,BROTE2,.72],
 tejedora:[38,28,TEJEDORA2,.72],nido:[42,37,NIDO2,.72],langosta:[Math.ceil(26*ESC_CAZA),Math.ceil(30*ESC_CAZA),f=>SCN(LANGOSTA2(f),ESC_CAZA),.85],
 sacoesp:[Math.ceil(22*ESC_NAVE),Math.ceil(24*ESC_NAVE),f=>SCN(SACOESP2(f),ESC_NAVE),.8],colmenaflot:[Math.ceil(44*ESC_NAVE),Math.ceil(40*ESC_NAVE),f=>SCN(COLMENAFLOT2(f),ESC_NAVE),.85],
 nidosup:[Math.ceil(22*ESC_NAVE),Math.ceil(20*ESC_NAVE),f=>SCN(NIDOSUP2(f),ESC_NAVE),0],
 hiladora:[76,58,HILADORA2,.72],zumbadora:[70,54,ZUMBADORA2,.72],gusano:[56,66,GUSANO2,.72],
 colmenamadre:[Math.ceil(110*ESC_COLMENA),Math.ceil(84*ESC_COLMENA),f=>SCN(COLMENAMADRE2(0,f),ESC_COLMENA),0],colmenamadreL:[Math.ceil(110*ESC_COLMENA),Math.ceil(84*ESC_COLMENA),f=>SCN(COLMENAMADRE2(1,f),ESC_COLMENA),0],
 corazoncolmena:[56,52,f=>CORAZONCOLMENA2(0,f),0],corazonL:[56,52,f=>CORAZONCOLMENA2(1,f),0],
 astilla:[20,18,ASTILLA2,.72],astillaM:[12,11,f=>SC(ASTILLA2(f),.6),.72],prismatico:[32,36,PRISMATICO2,.78],lente:[22,22,LENTE2,.72],
 cascaron:[30,24,()=>CASCARON2(0),.72],cascaronA:[30,24,()=>CASCARON2(1),.72],fantasma:[24,26,FANTASMA2,.72],
 espina:[Math.ceil(24*ESC_NAVE),Math.ceil(24*ESC_NAVE),f=>SCN(ESPINA2(f),ESC_NAVE),0],espinaM:[Math.ceil(13*ESC_NAVE),Math.ceil(13*ESC_NAVE),f=>SCN(SC(ESPINA2(f),.6),ESC_NAVE),0],
 escarcha:[66,52,f=>T(ESCARCHA2(f),0,6),.72]});
