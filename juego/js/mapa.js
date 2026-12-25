/* La Sombra del Leviatán: generación y dibujo del mapa de sector */
function generarSector(s){
 const nodos=[],enl=[],COLS=8;
 const add=(col,y,tipo)=>{const n={id:nodos.length,col,x:26+col*57+(col>0&&col<COLS-1?(Math.random()-.5)*12:0),y,tipo,hecho:0,visto:0};nodos.push(n);return n};
 const ini=add(0,190,'estacion');ini.hecho=1;
 const tienda=3+rnd(2);
 for(let c=1;c<COLS-1;c++){const n=c===1?2:2+rnd(2);const ys=[...Array(n)].map((_,k)=>70+(k+.5)*(250/n)+(Math.random()-.5)*26);
  const rep=P?P.rep:{piratas:0,armada:0};
  const pesos={mercante:3,pecio:2.3,planeta:2,evento:2.6,base:c>=3?1.3:0,tormenta:1,negro:c>=2?.6:0,astillero:c>=2?.5:0,refugio:c>=2?.4+(rep.piratas>=0?.4:0):0,patrulla:s>=2||rep.armada<-10?.9:0,arena:c>=2?.5:0,faro:.45,contrab:c>=2?.5:0,nebciega:.55};
  ys.forEach((y,k)=>{let t=pesoAl(pesos);if(['negro','astillero','refugio','arena','faro','contrab','nebciega'].includes(t)&&nodos.some(q=>q.tipo===t))t='mercante';if(c===tienda&&k===0)t='estacion';if(c===COLS-2&&k===n-1)t='estacion';add(c,y,t)})}
 /* un lugarteniente por sector, en mitad del mapa */
 const cand=nodos.filter(q=>(q.col===4||q.col===5)&&q.tipo!=='estacion');if(cand.length)pick(cand).tipo='elite';
 const jefe=add(COLS-1,190,'jefe');
 const col=c=>nodos.filter(n=>n.col===c).sort((a,b)=>a.y-b.y);
 for(let c=0;c<COLS-1;c++){const A=col(c),B=col(c+1);
  A.forEach((a,i)=>{const j=A.length===1?null:Math.round(i*(B.length-1)/(A.length-1));if(j===null){B.forEach(b=>enl.push([a.id,b.id]));return}
   enl.push([a.id,B[j].id]);const k=j+(Math.random()<.5?1:-1);if(B[k]&&Math.random()<.45)enl.push([a.id,B[k].id])});
  B.forEach(b=>{if(!enl.some(([x,y])=>y===b.id)){const a=A.reduce((m,q)=>Math.abs(q.y-b.y)<Math.abs(m.y-b.y)?q:m);enl.push([a.id,b.id])}})}
 dosRutas(nodos,enl,COLS-1);
 /* atajos: saltan una columna a cambio de más combustible y riesgo */
 for(let i=0;i<1+rnd(2);i++){const c=1+rnd(4),a=pick(col(c)),b=pick(col(c+2));if(a&&b&&!enl.some(([x,y])=>x===a.id&&y===b.id))enl.push([a.id,b.id,1])}
 nodos.forEach(n=>{if(n.tipo==='evento')n.ev=null});
 /* la corriente (ruta del Leviatán): un camino de rutas del inicio al jefe a favor de la migración; saltar por ellas no gasta combustible */
 /* destinos especiales del sector (templos, manada…) */
 if(P&&secDe(s)&&secDe(s).destinos)secDe(s).destinos(nodos);
 if(P&&secDe(s)&&secDe(s).corriente){let cur=ini;while(cur.col<COLS-1){const sal=enl.filter(l=>l[0]===cur.id&&!l[2]);if(!sal.length)break;const l=pick(sal);l[3]=1;cur=nodos[l[1]]}}
 const M={s,nodos,enl,inicio:ini.id,jefe:jefe.id,lejano:CARTA.lejanoNuevo(P&&P.mapa&&P.mapa.lejano,s)};colocarCaido(M,s);colocarLeviatan(M,s);
 /* la campaña puede tocar el mapa ya hecho (rutas ocultas, cerradas…) */
 if(P&&secDe(s)&&secDe(s).mapaListo)secDe(s).mapaListo(M);ponCondiciones(nodos,s);return M}

const vecinos=id=>P.mapa.enl.filter(l=>l[0]===id&&rutaOk(l)).map(([,b])=>b);
const esAtajo=(a,b)=>P.mapa.enl.some(([x,y,t])=>x===a&&y===b&&t);
const esCorriente=(a,b)=>P.mapa.enl.some(([x,y,,c])=>x===a&&y===b&&c);

/* iconos de nodo (se generan una vez por sector) */
let ICONOS_MAPA=null,FONDO_MAPA={};
/* iconos de destino de cada campaña y marcas que se dibujan encima de un destino (infestado, niebla…) */
const ICONOS_EXTRA=[],MARCAS_MAPA={};
/* destino oculto por la niebla: se ve que hay algo, no qué es */
const iconoOculto=()=>raster(22,22,[['e',11,11,9,9,'#2a3040'],['e',11,11,7,7,'#3a4258'],['r',9.6,5,2.8,8,'#8a96b0'],['r',9.6,14.6,2.8,2.6,'#8a96b0']]);
function iconosMapa(){const sec=secDe(P.sector),k=(P.campana||CAMPANA)+P.sector;if(ICONOS_MAPA&&ICONOS_MAPA.k===k)return ICONOS_MAPA;
 const merc=SC(RE(shipP({canon:1,torretas:0,blindaje:0,garfio:0},SHIPS[0],undefined,null),{'#74777f':'#8a7a5a','#7a6548':'#8a6a3a','#4e6163':'#6a5a40','#6c3b33':'#7a5a3a'}),.42/ESC_NAVE);
 const pec=[...SC(greyP(shipP({canon:1,torretas:0,blindaje:0,garfio:0},SHIPS[1],undefined,null)),.36/ESC_NAVE),['e',14,20,2,2,'#ff9a3c',{glow:1}]];
 const jefeP={ojo:()=>raster(34,40,T(SC(ENE_OJO(0),.44),.3,4.8)),reina:()=>raster(48,36,SC(T(REINA2(0),0,3),.58)),acorazado:()=>raster(64,42,SC(ACORAZADO(),.5))};
 ICONOS_MAPA={k,estacion:rICN(ICN.estacion),mercante:raster(28,44,merc),pecio:raster(28,40,pec),caido:raster(28,40,[...pec.slice(0,-1),['e',14,20,2.4,2.4,'#6cc8dc',{glow:1}]]),planeta:planet(13,sec.pc),base:rICN(ICN.base),evento:rICN(ICN.evento),jefe:(jefeP[sec.jefe]||JEFE_ICONO[sec.jefe]||(()=>big(spr[sec.jefe][0],48,40)))(),
  tormenta:rICN(ICN.tormenta),negro:rICN(ICN.negro),astillero:rICN(ICN.astillero),refugio:rICN(ICN.refugio),elite:rICN(ICN.elite),patrulla:raster(30,28,SC(CAZA_A(),.8))};
 for(const k of DESTINOS_NUEVOS)ICONOS_MAPA[k]=rICN(ICN[k]);
 Object.assign(ICONOS_MAPA,ICONOS_LEV());for(const f of ICONOS_EXTRA)Object.assign(ICONOS_MAPA,f());
 /* el Cinturón de Kessa ya tiene sus destinos redibujados (carta.js); el jefe y el lugarteniente se ven como su lugar, no como su figura */
 if(sec.n==='Cinturón de Kessa')Object.assign(ICONOS_MAPA,CARTA.iconosKessa());
 /* las campañas Leviatán, Enjambre, Velo y Arca, igual: destinos redibujados y lugares del jefe y del lugarteniente */
 const camp=CARTA.iconosCampana(P.campana||CAMPANA,P.sector);if(camp)Object.assign(ICONOS_MAPA,camp);
 return ICONOS_MAPA}
/* el fondo de la carta: negro, dos brochazos de nebulosa del color de la campaña y, encima, el espacio de ese sector a tinta */
function brochazoT(g,x,y,l,a,an,col,s){const r=rngE(s);g.save();g.translate(x,y);g.rotate(an);g.fillStyle=col;g.beginPath();g.moveTo(-l,0);for(let i=0;i<=16;i++)g.lineTo(-l+i*l/8,-a*(.6+r()*.5)*Math.sin((i+.6)/17*3.1416));for(let i=16;i>=0;i--)g.lineTo(-l+i*l/8+(r()-.5)*l*.1,a*(.6+r()*.5)*Math.sin((i+.6)/17*3.1416));g.fill();g.restore()}
function fondoMapa(){const s=P.sector,camp=campTinta(),lj=P.mapa.lejano||'',k=camp+'|'+s+'|'+lj;if(FONDO_MAPA[k])return FONDO_MAPA[k];
 const[a,a2,a3]=acentoDe(camp),base=escenaEspacio(estiloSector(s),'mapa',s),[m,mx]=cv2(W,H);mx.drawImage(base,0,0);if(lj)CARTA.pintaLejano(mx,lj);
 const tin=entintaFondo(m,{...TINTA_ESC.esp,neg:.42,medio:.07}),[c,g]=cv2(W,H),q=s*17+camp.length*5,an=-.44+(s%3-1)*.2,y0=134+(s*53)%70;
 g.fillStyle='#050409';g.fillRect(0,0,W,H);brochazoT(g,230,y0,300,82,an,a3,q);brochazoT(g,254,y0-22,225,40,an,a2,q+3);brochazoT(g,120,y0+196,210,44,an,a3,q+9);brochazoT(g,330,y0-50,120,13,an,a,q+7);
 /* los bordes del brochazo se deshacen en trama */
 g.fillStyle='#050409';let j=0;for(let y=0;y<H;y+=4.5,j++)for(let x=j&1?4.5:0;x<W;x+=9){const v=limT((Math.abs((y-y0)-(x-230)*Math.tan(an))/82-.5)*1.5);if(v>.06){g.beginPath();g.arc(x,y,4.7*Math.sqrt(v),0,6.284);g.fill()}}
 g.globalCompositeOperation='lighten';g.drawImage(tin,0,0);g.globalCompositeOperation='source-over';return FONDO_MAPA[k]=c}

let mapaSel=null,mapaHover=null;
/* posición en pantalla de un destino: la carta se encoge un poco para caber dentro del monitor de la consola */
const mapaPos=n=>[32+n.x*.86,27+n.y*.86];
/* lo que ves desde donde estás: los destinos a tantos saltos como el nivel del motor (1 a 3) */
const saltosVista=()=>Math.max(1,Math.min(3,P.nave.up.motor||1));
function enVista(){const v=new Set([P.nodo]);let fr=[P.nodo];for(let i=0;i<saltosVista();i++){fr=fr.flatMap(vecinos);fr.forEach(x=>v.add(x))}return v}
/* lo que conoces: lo que ves ahora, lo que viste antes y lo visitado. Del jefe, hasta tenerlo a la vista, solo se ve su resplandor */
const conocido=n=>n.conocido||n.visto||n.hecho;
/* la tinta de lo desconocido: oscurece el espacio y se abre en puntos de imprenta alrededor de lo que conoces.
   huecos: [[x, y, radio, fuerza], …]. Solo se rehace cuando cambia lo que conoces */
let NIEBLA_T=null,NIEBLA_K='';
function nieblaT(hue,clave){if(NIEBLA_T&&NIEBLA_K===clave)return NIEBLA_T;NIEBLA_K=clave;const F=160,A=90,v=new Float32Array(F*A);for(let j=0;j<A;j++)for(let i=0;i<F;i++){const X=i*4+2,Y=j*4+2;let m=0;for(const[x,y,r,f]of hue){const d=Math.hypot(X-x,Y-y)/r;if(d<1.35){const q=limT(1.35-d)*1.6*f;if(q>m)m=q}}v[j*F+i]=Math.min(1,m+(ruidoR(X*.05,Y*.05)-.5)*.22)}
 const c=NIEBLA_T?NIEBLA_T.c:document.createElement('canvas');c.width=960;c.height=540;const x=c.getContext('2d'),im=x.createImageData(960,540),d=im.data;
 for(let j=0;j<540;j++){const fy=Math.min(A-1.001,Math.max(0,j/6-.5)),y0=fy|0,ty=fy-y0;for(let i=0;i<960;i++){const fx=Math.min(F-1.001,Math.max(0,i/6-.5)),x0=fx|0,tx=fx-x0,n=y0*F+x0,q=(v[n]*(1-tx)+v[n+1]*tx)*(1-ty)+(v[n+F]*(1-tx)+v[n+F+1]*tx)*ty;if(q*1.25-.12<punto(i,j)){const k=(j*960+i)*4;d[k]=5;d[k+1]=4;d[k+2]=9;d[k+3]=205}}}
 x.putImageData(im,0,0);NIEBLA_T={c,get width(){return 640}};return NIEBLA_T}
/* un trazo de tinta entre dos destinos, con su borde negro */
function rutaT(g,ax,ay,bx,by,o){const d=Math.hypot(bx-ax,by-ay)||1,ux=(bx-ax)/d,uy=(by-ay)/d,m0=o.m0??20,m1=o.m1??20;if(d<m0+m1+2)return;const linea=(w,c)=>{g.lineWidth=w;g.strokeStyle=c;g.beginPath();if(o.zig){const n=Math.max(4,(d-m0-m1)/7|0);for(let i=0;i<=n;i++){const t=m0+(d-m0-m1)*i/n,s=i%n?(i&1?3:-3):0;g.lineTo(ax+ux*t-uy*s,ay+uy*t+ux*s)}}else{g.moveTo(ax+ux*m0,ay+uy*m0);g.lineTo(bx-ux*m1,by-uy*m1)}g.stroke()};
 g.save();g.lineCap='butt';g.lineJoin='miter';if(o.guion){g.setLineDash(o.guion);g.lineDashOffset=-(o.pasa||0)}linea(o.an+2.4,'#050409');linea(o.an,o.col);g.restore()}
/* pinchos alrededor de un destino importante */
const pinchosT=(g,x,y,r,n,l,col,giro)=>{g.fillStyle=col;for(let i=0;i<n;i++){const a=i/n*6.2832+giro;g.beginPath();g.moveTo(x+Math.cos(a-.11)*r,y+Math.sin(a-.11)*r);g.lineTo(x+Math.cos(a)*(r+l),y+Math.sin(a)*(r+l));g.lineTo(x+Math.cos(a+.11)*r,y+Math.sin(a+.11)*r);g.fill()}};
/* el nombre del destino elegido, en una tira amarilla; los demás, en letra con tinta */
function tiraT(g,t,x,y,col='#ffd91a',tx='#000000',tam=13){g.save();g.font=tam+'px "Jersey 10"';const w=g.measureText(t).width+14;x=Math.max(w/2+4,x);g.fillStyle=col;g.beginPath();g.moveTo(x-w/2+4,y-tam*.82);g.lineTo(x+w/2+2,y-tam*.82);g.lineTo(x+w/2-3,y+tam*.3);g.lineTo(x-w/2-2,y+tam*.3);g.closePath();g.lineWidth=2.4;g.strokeStyle='#050409';g.lineJoin='round';g.stroke();g.fill();g.fillStyle=tx;g.textAlign='center';g.textBaseline='alphabetic';g.fillText(t,x,y);g.restore()}
function dibujaMapa(g,t){const M=P.mapa,I=iconosMapa(),cur=M.nodos[P.nodo],vec=vecinos(P.nodo),[cx,cy]=mapaPos(cur),vista=enVista(),[a,a2]=acentoDe(),calma=OPC.calma;
 for(const id of vista)M.nodos[id].conocido=1;
 g.drawImage(fondoMapa(),0,0);
 /* la tinta de lo desconocido deja ver alrededor de la nave, de lo que conoces y del camino recorrido */
 const rr=vec.reduce((m,i)=>{const[x,y]=mapaPos(M.nodos[i]);return Math.max(m,Math.hypot(x-cx,y-cy))},40)+18,hue=[[cx,cy,rr+16,1]],cl=[P.nodo];
 for(const n of M.nodos)if(conocido(n)){const[x,y]=mapaPos(n);hue.push([x,y,n.tipo==='jefe'?56:40,vista.has(n.id)?1:.8]);cl.push(n.id)}
 for(const n of pistasMapa()){const[x,y]=mapaPos(n);hue.push([x,y,30,.75]);cl.push('p'+n.id)}
 for(const[p,b]of M.enl){const A=M.nodos[p],B=M.nodos[b];if(!(A.hecho&&B.visto))continue;const[ax,ay]=mapaPos(A),[bx,by]=mapaPos(B);for(let k=0;k<=4;k++)hue.push([ax+(bx-ax)*k/4,ay+(by-ay)*k/4,24,.7])}
 g.imageSmoothingEnabled=false;_di.call(g,nieblaT(hue,P.sector+'|'+cl.join(',')+'|'+rr).c,0,0,960,540,0,0,W,H);
 /* lo desconocido: solo se sabe que hay algo */
 for(const n of M.nodos)if(!conocido(n)&&n.tipo!=='jefe'){const[x,y]=mapaPos(n);g.fillStyle='#2b2438';g.beginPath();g.arc(x,y,4.6,0,6.284);g.fill();g.fillStyle='#050409';g.beginPath();g.arc(x,y,2.2,0,6.284);g.fill()}
 /* rutas: las que salen de donde estás, las recorridas y la corriente */
 for(const l of M.enl){const[p,b,at,co]=l,A=M.nodos[p],B=M.nodos[b],on=p===P.nodo,hecho=A.hecho&&B.visto;if(!on&&!hecho&&!(co&&conocido(A)&&conocido(B)))continue;
  if(!rutaOk(l)){ganchoSec('dibujaRuta',g,l,t);continue}const[ax,ay]=mapaPos(A),[bx,by]=mapaPos(B),sel=on&&b===mapaSel,cri=l[4]&&l[4].cristal;
  if(sel)rutaT(g,ax,ay,bx,by,{an:3,col:'#ffd91a',m0:22,m1:23,zig:at});
  else rutaT(g,ax,ay,bx,by,{an:on?1.8:1.3,col:co?'#5fd0ff':cri?'#c9a2ff':at&&on?'#c9a2ff':on?'#ffffff':'#4a4260',zig:at,guion:on?(at?0:[6,4]):co?[2,3]:[2,4],pasa:on&&!calma?t*9%10:0})}
 /* lo que se intuye: si más allá hay combate, tienda o suceso (js/condiciones.js) */
 dibujaRutasPista(g);dibujaPistas(g,t);
 /* destinos conocidos: el que se puede pisar lleva aro; el elegido, amarillo y con pinchos */
 for(const n of M.nodos){if(!conocido(n))continue;const mk=n.id===P.nodo?null:ganchoSec('marcaNodo',n),s=mk&&mk.oculto?(I.oculto||(I.oculto=iconoOculto())):I[n.tipo],alc=vec.includes(n.id),[x,y]=mapaPos(n),r=Math.min(27,Math.max(18,Math.max(s.width,s.height)/2+3)),lejos=!vista.has(n.id),yo=n.id===P.nodo,sel=n.id===mapaSel,h=n.id===mapaHover,grande=n.tipo==='jefe'||n.tipo==='elite',apagado=n.hecho&&!yo||mk&&mk.gris,e=Math.min(1,(r*2+8)/Math.max(s.width,s.height));
  if(sel)pinchosT(g,x,y,r+4,14,7,'#ffd91a',calma?0:t*.35);else if(grande&&!n.hecho)pinchosT(g,x,y,r+(alc?3:-2),16,6+(calma?0:Math.sin(t*3)*1.2),a,.1);
  if(alc||yo||grande&&!n.hecho){g.beginPath();g.arc(x,y,r+3.4,0,6.284);g.fillStyle='#050409';g.fill();g.beginPath();g.arc(x,y,r,0,6.284);g.fillStyle=yo?a2:'#0d0a14';g.fill();g.lineWidth=sel?3.4:h?3:2;g.strokeStyle=sel?'#ffd91a':yo?a:alc?'#ffffff':a;g.stroke()}
  const w=s.width*e,q=s.height*e;if(apagado)g.drawImage(siluetaT(s,'#4a4260'),x-w/2,y-q/2,w,q);else{g.globalAlpha=lejos?.75:1;g.drawImage(filoT(s,'#050409',3),x-w/2-M_FILO*e,y-q/2-M_FILO*e,w+M_FILO*2*e,q+M_FILO*2*e);g.globalAlpha=1}
  if(mk&&mk.icono&&MARCAS_MAPA[mk.icono])MARCAS_MAPA[mk.icono](g,x,y,r,t);
  if(!(mk&&mk.oculto))dibujaCond(g,n,x,y,r,t);
  if(apagado&&n.hecho){g.lineWidth=4.4;g.strokeStyle='#050409';g.lineJoin='miter';for(const[an,c]of[[5,'#050409'],[2.2,'#6ce39a']]){g.lineWidth=an;g.strokeStyle=c;g.beginPath();g.moveTo(x-5,y+1);g.lineTo(x-1,y+5);g.lineTo(x+7,y-5);g.stroke()}}
  if(n.objetivo&&!n.hecho){const fx=x+6,fy=y-r-11+(calma?0:Math.sin(t*3)*1.5);g.fillStyle='#050409';g.fillRect(fx-1.6,fy-1.6,4,17);g.beginPath();g.moveTo(fx,fy-2);g.lineTo(fx+17,fy+3.5);g.lineTo(fx,fy+10);g.fill();g.fillStyle='#ffffff';g.fillRect(fx,fy,1.4,14);g.fillStyle='#ffd91a';g.beginPath();g.moveTo(fx+1.4,fy);g.lineTo(fx+13,fy+3.7);g.lineTo(fx+1.4,fy+7.6);g.fill()}
  if(alc||grande&&!n.hecho){const nom=mk&&mk.oculto?'¿?':nombreDestino(n);if(sel)tiraT(g,nom,x,y+r+16);else{g.font='11px "Jersey 10"';letraT(g,nom,Math.max(g.measureText(nom).width/2+3,x),y+r+14,11,alc?'#ffffff':a)}}}
 /* el jefe sin descubrir: una mancha con pinchos del color de la campaña, sin decir qué es */
 const J=M.nodos[M.jefe];if(J&&!conocido(J)){const[jx,jy]=mapaPos(J),q=calma?0:Math.sin(t*1.6)*2;pinchosT(g,jx,jy,17+q,18,11,a2,calma?0:t*.12);g.fillStyle=a2;g.beginPath();g.arc(jx,jy,18.5+q,0,6.284);g.fill();g.fillStyle='#050409';g.beginPath();g.arc(jx,jy,15+q,0,6.284);g.fill();letraT(g,'?',jx,jy+9,27,a);letraT(g,secDe(P.sector).n==='Cinturón de Kessa'?'¿Ojo Rojo?':'¿Jefe del sector?',jx,jy+43,12,a)}
 /* nuestra nave, de lado: mirando a la derecha */
 const me=spr.ship[0],q=.5/ESC_NAVE,mw=me.width*q,mh=me.height*q,my=cy-mw/2-(cur.tipo==='jefe'||cur.tipo==='elite'?34:26)+(calma?0:Math.sin(t*2)*1.4),f=filoT(me,'#ffffff',4),m=M_FILO*q;g.save();g.translate(Math.max(mh/2+6,cx),Math.max(46,my));g.rotate(Math.PI/2);g.drawImage(f,-mw/2-m,-mh/2-m,mw+2*m,mh+2*m);g.restore();
 /* lo que cada campaña quiera añadir a la carta (la resonancia del Velo…) */
 ganchoSec('dibujaMapaExtra',g,t)}
/* nombre de un destino en la carta: en Kessa, el jefe y el lugarteniente se nombran por su lugar */
function nombreDestino(n){const sec=secDe(P.sector);if(sec.n==='Cinturón de Kessa'){if(n.tipo==='jefe')return'El Ojo Rojo';if(n.tipo==='elite')return'La Forja'}return TIPOS[n.tipo].n}
function nodoEn(x,y){const M=P.mapa;let b=null,bd=24;for(const n of M.nodos){if(!conocido(n))continue;const[nx,ny]=mapaPos(n),d=Math.hypot(nx-x,ny-y);if(d<bd){bd=d;b=n}}return b}

/* coste y efectos de un salto */
/* rasgos de nave: el Almirante gasta el doble; la Golondrina cruza las tormentas sin gastar de más; Bandera Negra paga más sueldos y la Peregrina la mitad */
function costeSalto(dest){const n=P.trip.length+1,atajo=dest!=null&&esAtajo(P.nodo,dest),id=P.nave.id,ks=id==='bandera'?1.25:id==='peregrina'?.5:1;
 const corriente=dest!=null&&esCorriente(P.nodo,dest);
 return{combustible:corriente||naveEs('ballenavacio')?0:(id==='almirante'?2:1)+(atajo&&id!=='golondrina'?1:0),atajo,corriente,raciones:Math.ceil(n/2),sueldos:CAPITANES[P.cap.id].bonus.mecenas?0:Math.round(P.trip.reduce((a,c)=>a+c.sueldo,0)*ks)}}
/* daño de las tormentas: la Golondrina, tan ligera, recibe el doble */
const danoTormenta=()=>naveEs('golondrina')?2:1;
function avancePersecucion(){let v=16-stNave(P).Velocidad*1.6-P.nave.up.motor*1.2;v*=[1,1,.75,.5][P.nave.salas.puente];if(P.nave.up.garfio)v*=.85;if(P.trip.some(c=>c.rama==='navegante'))v*=.75;if(P.rep.piratas>30)v*=.6;if(ventaja('fama'))v*=.85;v*=marcaPersecucion();if(naveEs('morsa'))v*=1.15;if(naveEs('sombra'))v*=.5;return Math.max(3,Math.round(v))}
function saltar(id){const c=costeSalto(id),msgs=[];
 if(c.atajo&&Math.random()<.3){const d=Math.round(cascoMax(P)*.08*danoTormenta());P.nave.casco=Math.max(1,P.nave.casco-d);msgs.push('La ruta por la tormenta castiga el casco: −'+d+'.')}
 for(let i=1;i<c.combustible;i++)if(P.rec.combustible>=1)P.rec.combustible--;
 if(c.corriente||!c.combustible){}else if(P.rec.combustible>=1)P.rec.combustible--;else{const d=Math.round(cascoMax(P)*.15);P.nave.casco=Math.max(1,P.nave.casco-d);moral(P,-10);msgs.push('Sin combustible: avanzas a la deriva. −'+d+' casco y −moral.')}
 if(P.rec.raciones>=c.raciones)P.rec.raciones-=c.raciones;else{P.rec.raciones=0;moral(P,-15);P.cap.vida=Math.max(1,P.cap.vida-4);msgs.push('No hay raciones para todos: −moral y −4 vida.')}
 if(c.sueldos){if(P.rec.cr>=c.sueldos)P.rec.cr-=c.sueldos;else{P.rec.cr=0;moral(P,-10);msgs.push('No puedes pagar los sueldos: −moral.')}}
 if(CAPITANES[P.cap.id].bonus.curaSalto)P.trip.forEach(x=>{if(x.herida&&Math.random()<.3){x.herida=0;msgs.push('Doc Marrow cura la herida de '+x.n+'.')}});
 if(naveEs('samaritana'))P.trip.forEach(x=>{if(x.herida){x.herida=0;msgs.push('El quirófano de la Samaritana cura a '+x.n+'.')}});
 if(P.trip.some(x=>x.rol==='mecanico'&&!x.herida))P.nave.casco=Math.min(cascoMax(P),P.nave.casco+3);
 /* la Semilla del Enjambre: casco vivo que se cura al saltar */
 if(naveEs('semilla'))P.nave.casco=Math.min(cascoMax(P),P.nave.casco+2);
 if(!naveEs('peregrina'))for(const x of[...P.trip])if(x.moral<20&&Math.random()<.35){P.trip=P.trip.filter(y=>y!==x);msgs.push(x.n+' deserta en una cápsula de escape.')}
 P.amenaza+=avancePersecucion();P.stats.saltos++;
 P.nodo=id;const n=P.mapa.nodos[id];n.visto=1;moverManada();ganchoSec('trasSalto',msgs,n);
 let emb=false;if(P.amenaza>=100){P.amenaza=35;emb=true;msgs.push(pers().alcanza)}
 if((P.contratos||[]).some(k=>k.tipo==='escolta')&&Math.random()<.18&&!emb){emb=true;msgs.push('Piratas atraídos por el carguero que escoltas.')}
 if(P.rep.armada<-40&&Math.random()<.2&&!emb){emb=true;msgs.push('Una patrulla de la Armada te intercepta.')}
 P.pendiente={nodo:id,emboscada:emb};guardar();return msgs}
