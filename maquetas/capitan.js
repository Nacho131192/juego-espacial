/* Maqueta del capitán redibujado: CAP2, el capitán dibujado otra vez con más piezas, en tres cuartos,
   con las mismas primitivas de siempre. Se pinta con el rasterizado del juego (../juego/js/gfx.js). */

/* ---------- el capitán redibujado ---------- */
const CW=38,CH=39;
/* detalle fino de un píxel real de grosor: línea y rectángulo, con el tono fijo (0 oscuro, 1 claro) */
const dl=(x1,y1,x2,y2,c,t)=>['l',x1,y1,x2,y2,.5,c,{n:1,t}],dr=(x,y,w,h,c,t)=>['r',x,y,w,h,c,{n:1,t}];
const CAP2=f=>{const a=f,b=1-f,sw=f?.7:-.3;
 const ROJO='#97323c',ROJO2='#6c2431',FORRO='#42202a',ORO='#e2ac40',CAM='#ddd6c4',CHAL='#353b60',PANT='#2b3050',BOTA='#5a3f2c',BOTA2='#44301f',VUELTA='#76553a',VUELTA2='#584029',SUELA='#1e1612',CUERO='#523828',
  PIEL='#dc9c72',PELO='#5b3423',GORRA='#2a3668',GORRA2='#182048',VIS='#161a2c',ACERO='#8a94b8',ACERO2='#4a5278',CACHA='#3a3148',CIAN='#5ce1ff',NEG='#1a1020';
 /* una bota: caña, pie, suela y vuelta. x: borde izquierdo de la caña, k: cuánto se levanta, c: cuero, v: vuelta, g: grupo */
 const bota=(x,k,c,v,g,t)=>[
  ['p',[x,30.2-k,x+4.6,30.2-k,x+4.7,34.6-k,x,34.6-k],c,{m:'cuero',g}],
  ['p',[x-.2,34.2-k,x+4.8,34.2-k,x+7,35.3-k,x+7.2,36.5-k,x-.2,36.5-k],c,{m:'cuero',g}],
  ['r',x-.4,36.3-k,7.8,.9,SUELA,{g:g+'s',rr:.2}],
  ['p',[x-.7,29.2-k,x+5.3,29.2-k,x+5,31.2-k,x-.4,31.2-k],v,{m:'cuero',g:g+'v',s:.8}],
  dl(x+.2,33.2-k,x+4.6,33.2-k,c,.08),dr(x+2.34,32.84-k,.66,.66,ORO,t),dl(x+3.9,31.6-k,x+4,34-k,c,t),dl(x+5.2,34.9-k,x+6.6,35.5-k,c,t),dl(x-.4,29.5-k,x+5,29.5-k,v,t+.15),dl(x+.6,31.6-k,x+.6,34-k,c,.1)];
 return T([
 /* faldón de atrás: el forro del abrigo */
 ['p',[9,21,24.6,21,26.2,29.8+sw,21.8,31.2,17,29,12.2,31.2,7.4,29.8-sw],FORRO,{m:'tela',g:'forro'}],
 /* piernas y botas: primero la de atrás */
 ['p',[17.7,22.4,22.3,22.4,22.5,30.2-b,18,30.2-b],PANT,{m:'tela',g:'pl'}],...bota(18,b,BOTA2,VUELTA2,'bl',.6),
 ['p',[11.2,22.4,16.7,22.4,16.5,30.2-a,11.6,30.2-a],PANT,{m:'tela',g:'pc'}],...bota(11.6,a,BOTA,VUELTA,'bc',.75),
 /* brazo de atrás, tendido hacia delante con la pistola */
 ['p',[21.4,12.4,24.8,13,26,18,22.4,18.8],ROJO2,{m:'tela',g:'ba'}],
 ['p',[22.4,17.4,26,17,29.2,20.4,27.2,23.2],ROJO2,{m:'tela',g:'ba'}],
 ['p',[26.5,20.3,28,19.3,29.6,21.4,28,22.8],FORRO,{g:'pu1',s:.3}],
 ['r',28.6,19.9,6.6,1.8,ACERO,{m:'metal',g:'pis',rr:.4,s:.3}],
 ['r',28.6,21.5,4.2,1.1,ACERO2,{g:'pis3',rr:.2}],
 ['p',[28.5,22.4,30.7,22.4,30.1,25.8,27.9,25.8],CACHA,{g:'pis2',s:.3}],
 ['p',[27.7,22.2,30.4,22.4,30.2,24.5,27.9,24.7],PIEL,{g:'mano2'}],
 ['r',35.2,20.2,.9,1.2,CIAN,{glow:1}],['r',30.7,20.34,2.4,.66,CIAN,{glow:1,n:1}],
 /* abrigo: cuerpo y faldones de delante */
 ['p',[10.4,11.6,23,11.6,24.2,15.6,23.6,21.8,10,21.8,9.8,15.6],ROJO,{m:'tela',g:'abr',s:1}],
 ['p',[9.9,21.2,14.7,21.2,13.9,26.5,12.2,31.4,7.6,30.2-sw,9,25.5],ROJO,{m:'tela',g:'abr',s:1.2}],
 ['p',[19.4,21.2,23.8,21.2,24.8,25.6,26,30.2+sw,21.8,31.4,20.6,26.5],ROJO,{m:'tela',g:'abr',s:1.2}],
 /* chaleco, camisa y solapas */
 ['p',[14,11.6,20.2,11.6,19.6,21.6,14.5,21.6],CHAL,{m:'tela',g:'chal'}],
 ['p',[15.4,11.4,18.9,11.4,17.1,16.2],CAM,{g:'cam'}],
 ['p',[13.4,11.5,15.5,11.5,16.5,17.2,14.5,19.6],ROJO2,{m:'tela',g:'sol1',s:.8}],
 ['p',[18.8,11.5,20.8,11.5,19.8,19.6,17.9,17.2],ROJO2,{m:'tela',g:'sol2',s:.8}],
 /* bandolera, cinturón, hebilla y bolsa */
 ['l',13.2,12.4,20.6,20.6,1.3,CUERO,{g:'band'}],
 ['r',9.8,20.5,14.2,1.9,CUERO,{m:'cuero',g:'cint',rr:.3}],
 ['r',15.6,20.1,2.9,2.7,ORO,{m:'metal',g:'heb',rr:.4}],
 ['r',20.9,21.4,2.7,2.9,CUERO,{m:'cuero',g:'bolsa',rr:.7}],
 /* sable envainado, colgado del lado de delante */
 ['l',9.6,25.8,5.2,33,1.4,'#241c2c',{g:'vaina'}],['e',4.9,33.4,.9,.9,ORO,{g:'cont'}],
 ['l',8.2,24.8,11.6,26.4,1.1,ORO,{g:'guarda',s:.3}],['e',11.5,23.9,.75,.75,ORO,{g:'pomo',s:.3}],
 /* hombreras */
 ['e',10.9,12.3,2.7,1.5,ORO,{g:'h1',s:.9}],['e',22.5,12.4,2.3,1.3,ORO,{g:'h2'}],
 /* brazo de delante, con la mano en el sable */
 ['p',[8.2,12.6,11.7,12.4,12,17.8,8,18.2],ROJO,{m:'tela',g:'bd',s:1}],
 ['p',[8,17.4,12,17.2,11.8,23.2,8.2,23.4],ROJO,{m:'tela',g:'bd',s:1}],
 ['r',7.8,22.6,4.4,1.7,FORRO,{g:'pu2',rr:.4,s:.3}],
 ['p',[8.6,24.2,11.2,24.2,11.3,26.2,8.7,26.3],PIEL,{g:'mano1'}],
 /* cuello y cabeza */
 ['r',15.7,9.6,3,2.4,PIEL,{g:'cuello',rr:.3}],
 ['e',17.4,7.2,3.3,3.8,PIEL,{g:'cara'}],
 ['p',[15.2,8.6,16.4,8.2,17.6,8.9,19.6,8.9,20.5,8.3,20.6,9.9,19,11.6,16.6,11.4,15.2,10],PELO,{m:'cuero',g:'barba'}],
 ['p',[13.9,3.8,15.6,3.8,15.5,6.4,15.7,8.8,15.2,9.4,14,8.8],PELO,{m:'cuero',g:'barba'}],
 /* gorra: copa, cinta y visera */
 ['p',[13,3.9,21.9,3.9,21.5,1.2,17.7,-.2,13.6,1],GORRA,{m:'tela',g:'gorra',s:1}],
 ['r',12.8,3.1,9.3,1.4,GORRA2,{g:'cinta',rr:.3,s:1}],
 ['p',[16.3,4.4,23.7,4.5,22.9,5.7,16.3,5.5],VIS,{g:'vis',s:.8}],
 ['e',18.9,1.7,1.15,1,ORO,{g:'emb'}],
 /* ---- detalle fino ---- */
 /* abrigo: ribete dorado, pliegues y costuras */
 dl(14.5,21.4,12.5,31.1,ORO,.75),dl(19.6,21.4,21.6,31.1,ORO,.75),dl(7.9,30-sw,12.2,31.2,ORO,.6),dl(21.9,31.2,25.8,30+sw,ORO,.6),
 dl(11,14,10.7,20,ROJO,.05),dl(22.6,14.4,22.9,20,ROJO,.05),dl(11.2,24,10.4,29,ROJO,.05),dl(23,24,23.9,29,ROJO,.05),dl(12.6,23,12.2,27,ROJO,.95),
 dl(13.6,11.7,14.6,19.3,ORO,.7),dl(20.6,11.7,19.7,19.3,ORO,.7),
 dl(10.5,25.5,9.8,28.4,FORRO,.1),dl(24.4,26,24.8,28.6,FORRO,.1),
 /* chaleco: botones y costura */
 ...[0,1,2].map(i=>dr(17,17.34+i*1,.33,.33,ORO,1)),dl(17.5,16.4,17.5,20.2,CHAL,.05),dl(15.9,11.9,17,15.4,'#a8a290',.5),
 /* bandolera y cinturón */
 dl(13.5,12.2,20.9,20.2,CUERO,.7),dr(16.34,15.34,1,1,ORO,.9),dl(10.2,20.7,23.6,20.7,CUERO,.55),dr(16.34,20.84,1.4,1.2,'#3a2410',.1),dr(22,22.34,.66,.66,ORO,1),dl(21,22,23.5,22,CUERO,.05),
 /* hombreras: flecos */
 ...[0,1,2,3,4].map(i=>dl(8.9+i*.95,13.2,8.9+i*.95,14.5,ORO,i%2?.3:.75)),...[0,1,2,3].map(i=>dl(21.2+i*.9,13.3,21.2+i*.9,14.3,ORO,i%2?.3:.7)),dl(9,11.7,12.6,11.6,ORO,1),
 /* mangas: pliegues, puños y ribete */
 dl(9.2,13.4,8.8,17.4,ROJO,.95),dl(11,13.2,11.2,17.2,ROJO,.05),dl(8.6,18.2,11.6,18,ROJO,.05),dl(9.4,19.4,9.2,22,ROJO,.95),dl(7.9,22.84,12.1,22.84,ORO,.8),dr(9,23.5,.34,.34,ORO,1),dr(10.67,23.5,.34,.34,ORO,1),
 dl(23,14,24.4,17.6,ROJO2,.1),dl(24,18.4,27,21.6,ROJO2,.95),dl(26.7,20.4,28.1,19.5,ORO,.75),
 /* manos: nudillos y dedos */
 dl(9.5,24.6,9.5,26,PIEL,.2),dl(10.34,24.6,10.34,26,PIEL,.2),dl(8.8,24.34,11,24.34,PIEL,1),
 dl(28.67,23,28.67,24.4,PIEL,.2),dl(29.5,23,29.5,24.4,PIEL,.2),dl(27.9,22.5,30.2,22.6,PIEL,1),dr(30.34,22.84,.9,.4,PIEL,.6),
 /* pistola */
 dl(28.8,20.1,35,20.1,ACERO,1),dl(28.8,21.6,35,21.6,ACERO,.05),dr(33.67,20.34,.34,1,ACERO2,.1),dr(34.34,20.34,.34,1,ACERO2,.1),dl(29,25.6,30,25.6,CACHA,.9),dl(30.9,22.7,31.9,22.7,ACERO2,.7),dl(32,22.7,32.4,21.8,ACERO2,.7),
 /* sable */
 dl(9.2,26.2,5,32.8,'#3c3050',.7),dr(7,29.4,1,.4,ORO,.8),
 /* pantalones: costura, rodilla y luz */
 dl(13.8,23,13.6,29-a,PANT,.05),dl(12.2,23.5,12.2,28-a,PANT,.95),dl(14.6,26.6-a,16.2,26.8-a,PANT,.05),dl(20,23,20.2,29-b,PANT,.05),dl(20.8,26.6-b,22.2,26.8-b,PANT,.05),
 /* cara: cejas, ojos, nariz, mejilla, oreja, bigote y boca */
 dl(16.9,6.17,18.3,6.17,PELO,.05),dl(19.3,6.17,20.5,6.17,PELO,.05),
 dr(17.34,6.67,.66,.66,NEG,0),dr(19.67,6.67,.66,.66,NEG,0),dr(17.34,6.67,.33,.33,'#ffffff',1),dr(19.67,6.67,.33,.33,'#ffffff',1),
 dr(19,7,.33,1.33,PIEL,.2),dr(18.67,8,.33,.33,PIEL,1),dr(15.9,6.67,.4,1.33,PIEL,.2),
 dl(17.4,8.5,20.4,8.5,PELO,.05),dr(18.34,9.34,1.33,.33,'#8a3a34',.5),dl(15.8,9,16.4,10.8,PELO,.9),dl(17.6,10.2,18.4,11.3,PELO,.05),dl(19.4,9.8,19.9,10.6,PELO,.9),dl(14.4,4.6,14.5,8.2,PELO,.9),
 /* gorra */
 dl(12.9,3.3,22,3.3,ORO,.8),dl(14,1.3,17.6,.2,GORRA,1),dl(20.6,1.6,21.3,3.6,GORRA,.02),dl(16.6,4.7,23.2,4.8,'#4a5488',.9),
 dr(18.5,1.4,.8,.7,'#fff3c0',1),dr(18.67,1.5,.33,.33,NEG,0),dr(19.1,1.5,.33,.33,NEG,0)],0,1)};
