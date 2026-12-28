/* La Sombra del Leviatán: arte de los capitanes (dibujo en tres cuartos, con piezas nombradas).
   - Un solo dibujo base (CAPT2) para los ocho, con versión femenina. Usa los colores clave de siempre (abrigo, pelo,
     gorra, piel…), así que el mapa de color de cada capitán y los uniformes de la taquilla valen tal cual.
   - Cada grupo de piezas lleva su nombre en o.k ('gorra', 'pistola', 'barba', 'sable'…): para quitar o cambiar una
     pieza se busca por nombre (sinPieza), nunca por coordenadas.
   - CAP2X guarda lo propio de cada capitán: su arma en la mano, sus rasgos y si lleva tocado propio (tocado:1), que
     solo se cambia por el sombrero a medida de ese capitán (cosmeticos.js). */

const CW2=38,CH2=40;
/* para las películas: [ancho, alto, apoyo] de una figura nueva. El apoyo es el centro de los pies (ax, ay) y el medio ancho de la sombra (an) */
const FIG2=[CW2,CH2,{ax:18,ay:39.2,an:8}],FIG2_OJO=[CW2*2,CH2*2,{ax:36,ay:78.4,an:16}];
/* colores clave: los que recolorean los mapas de los capitanes y los uniformes */
const K_ABR='#a8323e',K_ABR2='#8f2a36',K_PELO='#6b3d2a',K_PANT='#2e3150',K_GORRA='#2b3a7a',K_CINTA='#1a2350',K_CAM='#e6e9f5',K_PIEL='#e8a87c',K_ORO='#f2c14e';
const K_NEG='#1a1020',K_BOTA='#5a3f2c',K_BOTA2='#44301f',K_VUELTA='#76553a',K_VUELTA2='#584029',K_SUELA='#1e1612',K_CUERO='#523828',K_ACERO='#8a94b8',K_ACERO2='#4a5278',K_CACHA='#3a3148',K_CIAN='#5ce1ff';
/* detalle fino de un píxel real de grosor, con el tono fijo (0 oscuro, 1 claro) */
const pxl=(x1,y1,x2,y2,c,t)=>['l',x1,y1,x2,y2,.5,c,{n:1,t}],pxr=(x,y,w,h,c,t)=>['r',x,y,w,h,c,{n:1,t}];
/* pone nombre a un grupo de piezas */
const nomb=(k,L)=>L.map(p=>{const q=[...p],o=q[q.length-1];if(o&&typeof o==='object'&&!Array.isArray(o))q[q.length-1]={...o,k};else q.push({k});return q});
const sinPieza=(P,...ks)=>P.filter(p=>{const o=p[p.length-1];return!(o&&ks.includes(o.k))});
/* una bota: caña, pie, suela y vuelta. x: borde izquierdo de la caña, k: cuánto se levanta, c: cuero, v: vuelta, g: grupo, t: tono de los brillos */
const bota2=(x,k,c,v,g,t)=>[
 ['p',[x,30.2-k,x+4.6,30.2-k,x+4.7,34.6-k,x,34.6-k],c,{m:'cuero',g}],
 ['p',[x-.2,34.2-k,x+4.8,34.2-k,x+7,35.3-k,x+7.2,36.5-k,x-.2,36.5-k],c,{m:'cuero',g}],
 ['r',x-.4,36.3-k,7.8,.9,K_SUELA,{g:g+'s',rr:.2}],
 ['p',[x-.7,29.2-k,x+5.3,29.2-k,x+5,31.2-k,x-.4,31.2-k],v,{m:'cuero',g:g+'v',s:.8}],
 pxl(x+.2,33.2-k,x+4.6,33.2-k,c,.08),pxr(x+2.34,32.84-k,.66,.66,K_ORO,t),pxl(x+3.9,31.6-k,x+4,34-k,c,t),pxl(x+5.2,34.9-k,x+6.6,35.5-k,c,t),pxl(x-.4,29.5-k,x+5,29.5-k,v,t+.15),pxl(x+.6,31.6-k,x+.6,34-k,c,.1)];

/* el arma que lleva en la mano de atrás, tendida hacia delante. La empuñadura queda bajo la mano (27.7–30.4, 22.2–24.7).
   pistola · sable · escopeta · rifle · mortero · dardos · latigo · nada (con la mano vacía) */
function armaCap2(k,ps={}){if(k==='nada')return[];const ac=ps.c||K_ACERO,luz=ps.luz||K_CIAN,MAD='#6a4630',cacha=['p',[28.5,22.4,30.7,22.4,30.1,25.8,27.9,25.8],K_CACHA,{g:'pis2',s:.3}];
 if(k==='sable')return[
  ['l',29.4,22.6,35.4,13.4,1.3,'#cfd6dc',{g:'hoja',s:.3}],['l',27.6,21.4,31,23.2,1.2,K_ORO,{g:'guardaS',s:.3}],['l',28.6,23.6,28,25,1,K_CACHA,{g:'punoS'}],
  pxl(29.8,22.4,35.3,14,'#ffffff',1),pxl(30.4,22.4,35.6,14.4,'#8a94a8',.3),pxr(35.2,13,.5,.5,'#ffffff',1)];
 if(k==='escopeta')return[
  ['p',[24.8,20.8,28.6,20,28.6,22.4,25.6,23.8],MAD,{m:'cuero',g:'culata',s:.3}],
  ['r',28.2,19.7,8.8,1.2,K_ACERO2,{m:'metal',g:'canon1',rr:.3,s:.3}],['r',28.2,20.9,8.8,1.1,K_ACERO2,{m:'metal',g:'canon2',rr:.3}],
  ['r',31.4,21.8,3,1.1,MAD,{m:'cuero',g:'bomba',rr:.3}],cacha,
  pxl(28.4,19.9,36.8,19.9,ac,1),pxl(28.4,20.9,36.8,20.9,K_NEG,0),pxr(36.6,19.9,.4,.6,K_NEG,0),pxr(36.6,21.1,.4,.6,K_NEG,0),pxl(25.4,21.2,28,20.6,MAD,.9),pxl(31.8,22.1,34,22.1,MAD,.9)];
 if(k==='rifle')return[
  ['p',[24.6,20.6,28,20,28,22.2,25.4,23.6],MAD,{m:'cuero',g:'culata',s:.3}],
  ['r',27.8,20.1,9.4,1.4,ac,{m:'metal',g:'riel',rr:.3,s:.3}],['r',29.6,19,2.8,1,K_ACERO2,{g:'mira',rr:.3}],['r',28.4,21.4,3.6,1,K_ACERO2,{g:'caja',rr:.2}],cacha,
  ['r',30.6,20.5,5.6,.5,'#9d84ff',{glow:1,n:1}],['r',37.2,20.3,.7,1,'#9d84ff',{glow:1}],
  pxl(28,20.2,37,20.2,ac,1),pxl(29.8,19.1,32.2,19.1,ac,.9),pxr(32.4,19.3,.34,.5,'#9d84ff',1),pxl(25.2,21,27.6,20.4,MAD,.9)];
 if(k==='mortero')return[
  ['r',28,18.6,5.8,3.6,'#5a5f68',{m:'metal',g:'tubo',rr:.7,s:.3}],['r',33.4,18.2,1.5,4.4,'#3a3f48',{m:'metal',g:'boca',rr:.4}],['r',28.6,22,3,1,'#3a3f48',{g:'caja',rr:.2}],cacha,
  ['r',34.5,19.4,.6,2,'#ff9a3c',{glow:1}],pxl(28.4,18.9,33.2,18.9,'#8a909a',.9),pxl(28.4,21.8,33.2,21.8,'#5a5f68',.05),pxr(29.6,19.8,.5,1.4,'#f2c14e',.8),pxr(30.8,19.8,.5,1.4,'#f2c14e',.8),pxr(32,19.8,.5,1.4,'#1a1020',0)];
 if(k==='dardos')return[
  ['r',28.4,20,6.2,1.4,'#5a4a3a',{m:'cuero',g:'cerb',rr:.4,s:.3}],['r',28.4,21.3,2.6,1,'#3a2e24',{g:'caja',rr:.2}],cacha,
  ['e',31.6,22.2,1,1,'#9fe870',{glow:1}],['r',34.6,20.3,1.6,.7,'#9fe870',{glow:1}],pxl(28.6,20.2,34.4,20.2,'#8a7458',.9),pxr(30.4,20,.4,1.4,K_ORO,.8),pxr(33,20,.4,1.4,K_ORO,.8)];
 if(k==='latigo')return[
  ['r',28,21.5,3,1.3,'#4a4a5a',{m:'metal',g:'mango',rr:.4,s:.3}],
  ...[[30.8,22,33.2,23.2],[33.2,23.2,34.8,26],[34.8,26,33.6,29],[33.6,29,35.2,31.6],[35.2,31.6,36.6,31]].map(([x1,y1,x2,y2])=>['l',x1,y1,x2,y2,.8,luz,{glow:1}]),
  pxl(28.2,21.7,30.8,21.7,'#8a8a9a',.9),pxr(36.6,30.6,.5,.5,'#ffffff',1)];
 return[
  ['r',28.6,19.9,6.6,1.8,ac,{m:'metal',g:'pis',rr:.4,s:.3}],
  ['r',28.6,21.5,4.2,1.1,K_ACERO2,{g:'pis3',rr:.2}],cacha,
  ['r',35.2,20.2,.9,1.2,luz,{glow:1}],['r',30.7,20.34,2.4,.66,luz,{glow:1,n:1}],
  pxl(28.8,20.1,35,20.1,ac,1),pxl(28.8,21.6,35,21.6,ac,.05),pxr(33.67,20.34,.34,1,K_ACERO2,.1),pxr(34.34,20.34,.34,1,K_ACERO2,.1),pxl(29,25.6,30,25.6,K_CACHA,.9),pxl(30.9,22.7,31.9,22.7,K_ACERO2,.7),pxl(32,22.7,32.4,21.8,K_ACERO2,.7)]}

/* el capitán base. f: fotograma de andar (0 o 1).
   o.fem: versión femenina (melena, sin barba; torso más estrecho con cintura, hombros más caídos y abrigo con más vuelo) · o.sinGorra · o.sinPelo
   o.brazo: {c, mano} brazo de delante de otro material (el de metal de Hessel) · o.pistola: {c, luz}
   o.arma: el arma que lleva en la mano (ver armaCap2); con 'sable' la vaina de la cadera va vacía */
function CAPT2(f,o={}){const a=f,b=1-f,sw=f?.7:-.3,A=K_ABR,A2=K_ABR2,bz=o.brazo,ps=o.pistola||{},F=o.fem,
  /* giro del cuerpo: la abertura del abrigo se corre a la derecha (d el borde del lado de delante, e el de atrás, m el centro),
     así el paño de delante se ve ancho y el de atrás estrecho, y la figura se lee girada y no de frente */
  d=1.6,e=F?.8:1.2,m=(d+e)/2;
 const piernas=[
  ['p',F?[10.4,21,23.2,21,27,30+sw,21.9+e*.6,31.4,17+m,29,12+d,31.4,7.7,30.1-sw]:[9,21,24.6,21,26.2,29.8+sw,21.8+e*.6,31.2,17+m,29,12.2+d,31.2,7.4,29.8-sw],A2,{m:'tela',g:'forro'}],
  ['p',[17.7,22.4,22.3,22.4,22.5,30.2-b,18,30.2-b],K_PANT,{m:'tela',g:'pl'}],...bota2(18,b,K_BOTA2,K_VUELTA2,'bl',.6),
  ['p',[11.2,22.4,16.7,22.4,16.5,30.2-a,11.6,30.2-a],K_PANT,{m:'tela',g:'pc'}],...bota2(11.6,a,K_BOTA,K_VUELTA,'bc',.75),
  pxl(13.8,23,13.6,29-a,K_PANT,.05),pxl(12.2,23.5,12.2,28-a,K_PANT,.95),pxl(14.6,26.6-a,16.2,26.8-a,K_PANT,.05),pxl(20,23,20.2,29-b,K_PANT,.05),pxl(20.8,26.6-b,22.2,26.8-b,K_PANT,.05)];
 const brazoAtras=[
  ['p',F?[20.2,12.8,22.9,13.3,24.4,18,21.6,18.8]:[20.6,12.4,23.8,13,25.2,18,21.8,18.8],A2,{m:'tela',g:'ba'}],
  ['p',F?[21.6,17.5,24.5,17.1,29.2,20.6,27.4,23]:[21.8,17.4,25.2,17,29.2,20.4,27.2,23.2],A2,{m:'tela',g:'ba'}],
  ['p',[26.5,20.3,28,19.3,29.6,21.4,28,22.8],A2,{g:'pu1',s:.3}]];
 const pistola=armaCap2(o.arma||'pistola',ps);
 const manoAtras=[['p',[27.7,22.2,30.4,22.4,30.2,24.5,27.9,24.7],K_PIEL,{g:'mano2'}],
  pxl(28.67,23,28.67,24.4,K_PIEL,.2),pxl(29.5,23,29.5,24.4,K_PIEL,.2),pxl(27.9,22.5,30.2,22.6,K_PIEL,1),pxr(30.34,22.84,.9,.4,K_PIEL,.6)];
 const cuerpo=[
  ['p',F?[12,11.9,21.4,11.9,22.3,15,21.5,20.4,22.3,21.8,11.2,21.8,12,20.4,11.3,15]:[11.2,11.6,22.2,11.6,23.4,15.6,23.4,21.8,10.2,21.8,10.4,15.6],A,{m:'tela',g:'abr',s:1}],
  ['p',F?[11.2,21.2,14.9+d,21.2,14+d,26.5,12+d,31.6,7.9,30.5-sw,9.2,25.4]:[9.9,21.2,14.7+d,21.2,13.9+d,26.5,12.2+d,31.4,7.6,30.2-sw,9,25.5],A,{m:'tela',g:'abr',s:1.2}],
  ['p',F?[19.3+e,21.2,22.4,21.2,25.2,25.4,26.8,30.4+sw,21.9+e*.6,31.6,20.5+e,26.5]:[19.4+e,21.2,23.8,21.2,24.8,25.6,26,30.2+sw,21.8+e*.6,31.4,20.6+e,26.5],A,{m:'tela',g:'abr',s:1.2}],
  ['p',[14+d,11.6,20.2+e,11.6,19.6+e,21.6,14.5+d,21.6],K_PANT,{m:'tela',g:'chal'}],
  ['p',[15.4+d,11.4,18.9+e,11.4,17.1+m,16.2],K_CAM,{g:'cam'}],
  ['p',[13.4+d,11.5,15.5+d,11.5,16.5+d,17.2,14.5+d,19.6],A2,{m:'tela',g:'sol1',s:.8}],
  ['p',[18.8+e,11.5,20.5+e,11.5,19.6+e,19.6,17.9+e,17.2],A2,{m:'tela',g:'sol2',s:.8}],
  ['l',13.2,12.4,20.6,20.6,1.3,K_CUERO,{g:'band'}],
  F?['r',11.2,20.4,11.2,1.7,K_CUERO,{m:'cuero',g:'cint',rr:.3}]:['r',9.8,20.5,14.2,1.9,K_CUERO,{m:'cuero',g:'cint',rr:.3}],
  ['r',15.6+m,20.1,2.9,2.7,K_ORO,{m:'metal',g:'heb',rr:.4}],
  ['r',20.9,21.4,2.7,2.9,K_CUERO,{m:'cuero',g:'bolsa',rr:.7}],
  ...(F?[pxl(14.7+d,21.4,12.3+d,31.3,K_ORO,.75),pxl(19.5+e,21.4,21.7+e*.6,31.3,K_ORO,.75),pxl(8.2,30.3-sw,12+d,31.4,K_ORO,.6),pxl(22+e*.6,31.4,26.6,30.2+sw,K_ORO,.6)]:[pxl(14.5+d,21.4,12.5+d,31.1,K_ORO,.75),pxl(19.6+e,21.4,21.6+e*.6,31.1,K_ORO,.75),pxl(7.9,30-sw,12.2+d,31.2,K_ORO,.6),pxl(21.9+e*.6,31.2,25.8,30+sw,K_ORO,.6)]),
  pxl(12.6,14,12.4,20,A,.05),pxl(F?21.4:21.8,14.4,F?21.2:22.2,20,A,.05),pxl(F?11:11.2,24,F?10.2:10.4,29,A,.05),pxl(23,24,F?24.6:23.9,29,A,.05),pxl(12.6,23,12.2,27,A,.95),
  pxl(13.6+d,11.7,14.6+d,19.3,K_ORO,.7),pxl(20.3+e,11.7,19.5+e,19.3,K_ORO,.7),pxl(10.5,25.5,9.8,28.4,A2,.1),pxl(24.4,26,24.8,28.6,A2,.1),
  ...[0,1,2].map(i=>pxr(17+m,17.34+i*1,.33,.33,K_ORO,1)),pxl(17.5+m,16.4,17.5+m,20.2,K_PANT,.05),pxl(15.9+d,11.9,17+m,15.4,'#a8a290',.5),
  pxl(13.5,12.2,20.9,20.2,K_CUERO,.7),pxr(16.34,15.34,1,1,K_ORO,.9),pxl(F?11.5:10.2,20.7,F?22.2:23.6,20.7,K_CUERO,.55),pxr(16.34+m,20.84,1.4,1.2,'#3a2410',.1),pxr(22,22.34,.66,.66,K_ORO,1),pxl(21,22,23.5,22,K_CUERO,.05)];
 /* los pliegues y el puño de la manga: van por encima del cuerpo, pero son del brazo y se mueven con él */
 const manga=[pxl(22.2,14,23.6,17.6,A2,.1),pxl(24,18.4,27,21.6,A2,.95),pxl(26.7,20.4,28.1,19.5,K_ORO,.75)];
 const sable=[
  ['l',9.6,25.8,5.2,33,1.4,'#241c2c',{g:'vaina'}],['e',4.9,33.4,.9,.9,K_ORO,{g:'cont'}],
  ['l',8.2,24.8,11.6,26.4,1.1,K_ORO,{g:'guarda',s:.3}],['e',11.5,23.9,.75,.75,K_ORO,{g:'pomo',s:.3}],
  pxl(9.2,26.2,5,32.8,'#3c3050',.7),pxr(7,29.4,1,.4,K_ORO,.8)];
 const hombreras=[
  /* la de delante, bien dorada; de la de atrás solo asoma la parte de arriba (sus flecos caen por detrás del hombro) */
  ...(F?[['e',12.3,12.5,2,1.2,K_ORO,{m:'metal',g:'h1',s:.9}],['e',21.1,12.25,1.3,.6,K_ORO,{g:'h2',s:.3}],pxl(20.2,12,21.8,12,K_ORO,.9)]:[['e',11.7,12.2,2.2,1.3,K_ORO,{m:'metal',g:'h1',s:.9}],['e',21.6,11.95,1.5,.65,K_ORO,{g:'h2',s:.3}],pxl(20.6,11.7,22.4,11.7,K_ORO,.9)])];
 const brazoDelante=bz?[
  ['p',[8.2,12.6,11.7,12.4,12,17.8,8,18.2],bz.c,{m:'metal',g:'bd',s:1}],
  ['p',[8,17.4,12,17.2,11.8,23.2,8.2,23.4],bz.c,{m:'metal',g:'bd2',s:1}],
  ['e',10,17.8,1.5,1.5,bz.mano,{g:'codo'}],
  ['p',[8.6,23.6,11.2,23.6,11.3,26.2,8.7,26.3],bz.mano,{m:'metal',g:'mano1'}],
  pxl(9.5,24.4,9.5,26,bz.mano,.1),pxl(10.34,24.4,10.34,26,bz.mano,.1),pxl(8.6,13.4,8.6,17,bz.c,1),pxl(11.4,13.2,11.6,17,bz.c,.05),pxl(8.4,19,8.5,22.8,bz.c,1)]:[
  ['p',[8.2,12.6,11.7,12.4,12,17.8,8,18.2],A,{m:'tela',g:'bd',s:1}],
  ['p',[8,17.4,12,17.2,11.8,23.2,8.2,23.4],A,{m:'tela',g:'bd',s:1}],
  ['r',7.8,22.6,4.4,1.7,A2,{g:'pu2',rr:.4,s:.3}],
  ['p',[8.6,24.2,11.2,24.2,11.3,26.2,8.7,26.3],K_PIEL,{g:'mano1'}],
  pxl(9.2,13.4,8.8,17.4,A,.95),pxl(11,13.2,11.2,17.2,A,.05),pxl(8.6,18.2,11.6,18,A,.05),pxl(9.4,19.4,9.2,22,A,.95),pxl(7.9,22.84,12.1,22.84,K_ORO,.8),pxr(9,23.5,.34,.34,K_ORO,1),pxr(10.67,23.5,.34,.34,K_ORO,1),
  pxl(9.5,24.6,9.5,26,K_PIEL,.2),pxl(10.34,24.6,10.34,26,K_PIEL,.2),pxl(8.8,24.34,11,24.34,K_PIEL,1)];
 const flecos=[...[0,1,2,3].map(i=>pxl(10.2+i*.9,13,10.2+i*.9,14.1,K_ORO,i%2?.6:.95)),pxl(10,11.5,13.2,11.4,K_ORO,1),pxl(10.2,12.84,13.2,12.84,K_ORO,.5)];
 /* la melena cae por detrás del cuello y sobre el hombro; se pinta antes que la cabeza */
 const melena=o.fem&&!o.sinPelo?[['p',[13.4,4.2,16.4,3.8,16.8,9.4,16.2,14.2,13.2,15,12.2,12.6,12.6,7.4],K_PELO,{m:'cuero',g:'pelo',s:.9}],
  pxl(13.6,6,13.2,13.6,K_PELO,.9),pxl(14.8,9.4,14.4,14.2,K_PELO,.05),pxl(15.8,10.4,15.6,14,K_PELO,.05)]:[];
 const cabeza=[
  ['r',15.7,9.6,3,2.4,K_PIEL,{g:'cuello',rr:.3}],
  /* cabeza con forma: cráneo algo plano por detrás, frente, pómulo, mandíbula marcada y mentón */
  ['p',[15.4,3.8,17.2,3.3,19.2,3.5,20.4,4.5,20.8,6.2,20.8,8.4,20.2,10.2,18.8,11.1,16.9,10.9,15.4,9.7,14.4,8,14.1,5.8,14.5,4.5],K_PIEL,{g:'cara'}],
  pxr(17.34,6.34,1,1.33,K_NEG,0),pxr(19.67,6.34,.67,1.33,K_NEG,0),pxr(17.34,6.34,.33,.67,'#ffffff',1),pxr(19.67,6.34,.33,.67,'#ffffff',1),
  pxr(18.67,7.34,.33,1,K_PIEL,.2),pxr(19,8,.33,.33,K_PIEL,1),pxr(15.9,6.67,.4,1.33,K_PIEL,.2)];
 const cejas=o.fem?[pxl(17.2,5.84,18.4,5.84,K_PELO,.3),pxl(19.5,5.84,20.4,5.84,K_PELO,.3)]:[pxl(16.9,5.84,18.5,5.84,K_PELO,.05),pxl(19.3,5.84,20.5,5.84,K_PELO,.05)];
 const barba=o.fem?[
  /* cara de mujer: pestañas, labios y un mechón por delante de la oreja */
  pxr(18.34,9.34,1.33,.33,'#b0584a',.5),pxr(18.67,9.67,.66,.33,'#b0584a',.9),pxr(16.67,8.34,.66,.33,'#d8846c',.6)]:[
  ['p',[15.2,8.6,16.4,8.2,17.6,8.9,19.6,8.9,20.5,8.3,20.6,9.9,19,11.6,16.6,11.4,15.2,10],K_PELO,{m:'cuero',g:'barba'}],
  pxl(17.4,8.5,20.4,8.5,K_PELO,.05),pxr(18.34,9.34,1.33,.33,'#8a3a34',.5),pxl(15.8,9,16.4,10.8,K_PELO,.9),pxl(17.6,10.2,18.4,11.3,K_PELO,.05)];
 const pelo=o.sinPelo?[]:o.fem?[
  ['p',[13.6,3.8,16,3.6,15.8,6.4,15.4,9.8,14,9.2],K_PELO,{m:'cuero',g:'pelo'}],['p',[20,5.2,21,5.4,21.1,9.4,20.4,9.8],K_PELO,{g:'pelo'}],pxl(14.4,4.6,14.4,8.6,K_PELO,.9)]:[
  ['p',[13.9,3.8,15.6,3.8,15.5,6.4,15.7,8.8,15.2,9.4,14,8.8],K_PELO,{m:'cuero',g:'barba'}],pxl(14.4,4.6,14.5,8.2,K_PELO,.9)];
 const gorra=o.sinGorra?[]:[
  ['p',[13.8,3.9,21.2,3.9,20.9,1.3,17.6,0,14.3,1.1],K_GORRA,{m:'tela',g:'gorra',s:1}],
  ['r',13.7,3.1,7.7,1.4,K_CINTA,{g:'cinta',rr:.3,s:1}],
  ['p',[16.3,4.4,23.7,4.5,22.9,5.7,16.3,5.5],K_NEG,{g:'vis',s:.8}],
  ['e',18.5,1.8,1.1,.95,K_ORO,{g:'emb'}],
  pxl(13.8,3.3,21.3,3.3,K_ORO,.8),pxl(14.6,1.4,17.5,.4,K_GORRA,1),pxl(20.2,1.7,20.7,3.6,K_GORRA,.02),pxl(16.6,4.7,23.2,4.8,'#4a5488',.9),
  pxr(18.1,1.5,.8,.7,'#f0f0f0',1),pxr(18.27,1.6,.33,.33,K_NEG,0),pxr(18.7,1.6,.33,.33,K_NEG,0)];
 return[...nomb('piernas',piernas),...nomb('brazoAtras',brazoAtras),...nomb('pistola',pistola),...nomb('manoAtras',manoAtras),...nomb('cuerpo',cuerpo),...nomb('brazoAtras',manga),...nomb('sable',T(o.arma==='sable'?sable.filter(q=>!['guarda','pomo'].includes((q[q.length-1]||{}).g)):sable,F?1.6:1,F?.3:0)),
  ...nomb('hombreras',hombreras),...nomb('brazoDelante',T(brazoDelante,F?1.6:1,F?.3:0)),...nomb('hombreras',T(flecos,F?.6:0,F?.3:0)),...nomb('pelo',melena),...nomb('cabeza',cabeza),...nomb('cejas',cejas),...nomb('barba',barba),...nomb('pelo',pelo),...nomb('gorra',gorra)]}

/* lo propio de cada capitán en el dibujo nuevo: opciones del base y piezas añadidas (en las mismas coordenadas que el base) */
const _G2={glow:1};
const CAP2X={
 /* Varo: dos condecoraciones en el pecho y fajín rojo bajo el cinturón */
 varo:{o:{arma:'pistola'},extra:f=>nomb('extra',[
  pxr(12.34,15,1,.67,'#5ce1ff',.6),pxr(12.34,15.67,1,1,K_ORO,.9),pxr(12.67,16,.33,.33,'#fff3c0',1),pxr(12.34,17.34,1,.67,'#c8324e',.7),pxr(12.34,18,1,1,'#c8ccd8',.9),
  ['p',[13.4,21.9,15.8,21.9,16,26.6,14.4,27.4,13.8,25],'#b02a3a',{m:'tela',g:'fajin',s:.6}],pxl(14.4,22.4,14.9,26.8,'#b02a3a',.05),pxl(13.9,25.2,15.9,26.6,K_ORO,.8)])},
 /* Nera: parche en el ojo, pendiente de aro y el sable desenvainado */
 nera:{o:{arma:'sable'},extra:f=>nomb('extra',[
  ['r',17,6.1,1.67,1.9,K_NEG,{g:'parche',rr:.4}],pxl(14.6,5.6,17,6.4,K_NEG,0),pxl(18.6,6.4,20.8,5.9,K_NEG,0),pxr(17.34,6.34,.33,.33,'#4a4458',1),
  pxr(15.67,8.34,.67,.67,K_ORO,.9),pxr(15.9,8.5,.33,.33,K_NEG,0)])},
 /* Ilse: gafas de vuelo sobre la gorra, pañuelo al cuello y la escopeta */
 ilse:{o:{arma:'escopeta'},extra:(f,som)=>nomb('extra',[...(som?[]:[
  ['r',16.2,2.9,5.2,1.5,'#3a2a20',{g:'gafasC',rr:.5}],['e',17.5,3.65,.95,.75,'#7fd6ff',{glow:1}],['e',20,3.65,.9,.75,'#7fd6ff',{glow:1}],pxr(17.2,3.3,.33,.33,'#ffffff',1),pxr(19.7,3.3,.33,.33,'#ffffff',1)]),
  ['p',[15.2,10.6,19.8,10.6,19.4,12.4,18,13.2,17.4,14.8,16.4,13.2,15.4,12.2],'#e8c060',{m:'tela',g:'panu',s:.6}],pxl(15.6,11.6,19.4,11.6,'#e8c060',.05),pxl(17,13,17.3,14.4,'#e8c060',.05)])},
 /* Marrow: anteojos redondos, brazalete de sanitario y el rifle de riel */
 marrow:{o:{arma:'rifle'},extra:f=>nomb('extra',[
  pxl(17,7.84,18.6,7.84,'#aab4c8',.7),pxl(19.5,7.84,20.5,7.84,'#aab4c8',.7),pxl(18.6,7.2,19.5,7.2,'#aab4c8',.7),pxl(15.4,6.8,17,7.2,'#aab4c8',.5),pxr(18.34,6.34,.33,1.5,'#aab4c8',.7),
  ['r',9.1,15,3.9,2,'#f0f0f0',{g:'braz',rr:.2,s:.3}],pxr(10.67,15.2,.67,1.6,'#c8324e',.5),pxr(10.2,15.67,1.6,.67,'#c8324e',.5)])},
 hessel:{o:{arma:'mortero',sinGorra:1,sinPelo:1,brazo:{c:'#7a8290',mano:'#9aa2b0'}},extra:f=>nomb('extra',[
  /* cabeza rapada con cicatriz, implante en el ojo y luces del brazo de metal */
  pxl(15.6,4.4,17.4,6.2,'#8a4a3a',.3),pxl(16.2,4.2,16.8,5,'#8a4a3a',.3),pxl(15,5,17,4,K_PIEL,1),
  ['r',19.1,6,1.7,2,'#2a2a30',{g:'impl',rr:.3}],['r',19.5,6.5,1,1,'#ff3030',_G2],pxl(19.2,6.1,20.7,6.1,'#6a6a78',.9),
  ['r',9.3,14.6,3.5,.7,'#ff4d4d',{glow:1,n:1}],['r',9.3,20,3.4,.7,'#ff4d4d',{glow:1,n:1}],pxr(10.67,17.5,.66,.66,'#ff4d4d',1)])},
 okoro:{tocado:1,o:{arma:'dardos',sinGorra:1},extra:(f,som)=>nomb('extra',[
  /* turbante con su gema y la pipa humeando */
  ...(som?[]:[['e',17.4,3,4.1,2.9,'#e08a2a',{m:'tela',g:'turb',s:1.2}],['e',17,1.9,3,1.7,'#f0a848',{m:'tela',g:'turb2',s:.6}],['e',19.3,4.4,1.1,1.05,'#5cff9a',_G2],
  pxl(13.8,3.8,16.6,5.5,'#e08a2a',.05),pxl(14.6,1.6,20.4,3.4,'#e08a2a',.05),pxl(14.6,1.8,17.2,.5,'#f0a848',1),pxl(18.4,5.5,21,4,'#e08a2a',.05)]),
  ['l',20.2,9.5,23.6,10.7,.7,'#3a2418',{g:'pipa'}],['r',23.2,9.7,1.7,1.5,'#5a3a24',{g:'pipa2',rr:.3}],pxr(23.5,9.7,1,.33,'#ff9a3c',1),
  ['e',24.4,7.6-f*.6,1.2,1,'#c8c8c8',{t:.6}],['e',25.6,5.2-f*.8,1.5,1.2,'#c8c8c8',{t:.45}]])},
 zhe:{tocado:1,o:{arma:'latigo',sinGorra:1,sinPelo:1,pistola:{luz:'#5ce1ff'}},extra:f=>nomb('extra',[
  /* capucha, embozo y ojos encendidos */
  ['p',[13.1,12.6,13.5,4,15.5,.9,19.5,.9,21.4,3.8,21.7,11.6,20.9,12.2,20.7,5.4,15.6,5.2,15.3,12.8],'#2a2a3a',{m:'tela',g:'capu',s:1.4}],
  ['p',[15.2,8.2,20.8,8.2,20.5,10.8,18.4,12.2,15.8,11.4],'#2a2a3a',{m:'tela',g:'emb'}],
  ['r',17,6.34,1.67,1,'#5ce1ff',_G2],['r',19.34,6.34,1.34,1,'#5ce1ff',_G2],
  pxl(14,4.2,15.7,1.6,'#2a2a3a',1),pxl(21,4.2,21.3,11,'#2a2a3a',.02),pxl(13.9,5.6,13.7,12,'#2a2a3a',.95),pxl(15.6,8.5,20.6,8.5,'#2a2a3a',.95),pxl(17.4,9.6,18.2,11.6,'#2a2a3a',.02)])},
 vantor:{tocado:1,o:{arma:'pistola',sinGorra:1},extra:(f,som)=>nomb('extra',[
  /* chistera con su cinta, monóculo con cadena y pañuelo al cuello */
  ...(som?[]:[['r',14.7,-1.2,5.6,4.6,'#1a1a20',{m:'tela',g:'chis',rr:.5,s:1}],['r',13.3,3,8.6,1.3,'#1a1a20',{g:'ala',rr:.5,s:1.2}],['r',14.7,2,5.6,1,'#7a1a2a',{g:'cintaV',rr:0}],
  pxl(15.4,-.5,15.4,1.4,'#2e2e38',.75),pxl(13.9,3.2,18,3.2,'#2e2e38',.75)]),
  ['e',20,7,1.25,1.25,'#ffd34d',{g:'mono'}],['e',20,7,.75,.75,'#bfe8ff',{g:'mono2'}],pxl(20.9,7.9,21.4,11.8,'#ffd34d',.7),pxr(19.67,6.67,.33,.33,'#ffffff',1),
  ['p',[16.9,11.3,20.2,11.3,19.8,14.8,18.6,16.2,17.4,14.8],'#f4f0e8',{m:'tela',g:'panu'}],pxl(17.6,12.6,19.6,12.6,'#f4f0e8',.1),pxr(18.4,13.4,.5,.5,'#ffd34d',1)])}};
/* arte del capitán: combate, retratos, taquilla y películas pasan por aquí (las películas piden el sombrero 'base',
   para que el capitán salga con su gorra o su tocado y no con el sombrero comprado) */
/* som: sombrero de la taquilla (cosmeticos.js); si no se dice, el que lleve puesto. Con sombrero, la gorra del dibujo base se quita y
   las piezas propias saben que va cubierto (extra(f,conSombrero)): Okoro y Vantor se quitan el turbante y la chistera; Zhe no, su capucha */
/* tocado: no usa los sombreros para todos, solo el suyo a medida */
const puedeSombrero=id=>!(CAP2X[id]||{}).tocado;
/* el recuadro que ocupa un grupo de piezas: [x0, y0, x1, y1] */
const cajaPiezas=P=>{let a=1e9,b=1e9,c=-1e9,d=-1e9;const m=(x,y)=>{a=Math.min(a,x);b=Math.min(b,y);c=Math.max(c,x);d=Math.max(d,y)};
 for(const p of P){if(p[0]==='r'){m(p[1],p[2]);m(p[1]+p[3],p[2]+p[4])}else if(p[0]==='e'){m(p[1]-p[3],p[2]-p[4]);m(p[1]+p[3],p[2]+p[4])}else if(p[0]==='p'){for(let i=0;i<p[1].length;i+=2)m(p[1][i],p[1][i+1])}else{const r=p[5]/2;m(Math.min(p[1],p[3])-r,Math.min(p[2],p[4])-r);m(Math.max(p[1],p[3])+r,Math.max(p[2],p[4])+r)}}return[a,b,c,d]};
/* las piezas de un sombrero suelto, para enseñarlo en la taquilla; el «de siempre» es la gorra del capitán id, con sus colores */
const arteSombrero=(som,id='varo')=>{const s=SOMBREROS[som];return s&&s.P?s.P(0):RE(CAPT2(0).filter(p=>(p[p.length-1]||{}).k==='gorra'),mapaCap(id))};
function capArte2(id,f,uni,som){const c=CAPITANES[id],x=CAP2X[id]||{},s=SOMBREROS[som||sombreroDe(id)],hat=s&&s.P&&(s.cap?s.cap===id:!x.tocado)?s.P(f):null,
  b=CAPT2(f,{...(x.o||{}),fem:c.fem,...(hat?{sinGorra:1}:{})});
 return T([...RE(b,mapaCap(id,uni)),...(x.extra?x.extra(f,!!hat):[]),...(hat?nomb('gorra',hat):[])],0,2)}
