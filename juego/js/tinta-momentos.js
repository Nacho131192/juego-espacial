/* La Sombra del Leviatán: los momentos grandes a tinta. Piezas para dibujar páginas de cómic en movimiento (rayas, losas, títulos),
   la presentación de los jefes y el barrido de tinta entre pantallas. El cambio de sector, la victoria y la derrota están en transicion.js. */
/* trama de imprenta como relleno: puntos de un color cada p unidades */
const PATR_T={};function patronT(g,col,p=9,q=.3){const id=col+p+q;let c=PATR_T[id];if(!c){const L=Math.round(p*R);c=PATR_T[id]=document.createElement('canvas');c.width=c.height=L;const x=c.getContext('2d');x.fillStyle=col;for(const[a,b]of[[.25,.25],[.75,.75]]){x.beginPath();x.arc(L*a,L*b,L*q*.62,0,6.284);x.fill()}}
 const t=g.createPattern(c,'repeat');t.setTransform(new DOMMatrix().scale(1/R));return t}
const figT=(g,p)=>{g.beginPath();for(let i=0;i<p.length;i+=2)i?g.lineTo(p[i],p[i+1]):g.moveTo(p[i],p[i+1]);g.closePath()};
/* losa: mancha del color de la campaña con su trama */
function losaT(g,p,[a,a2]){figT(g,p);g.fillStyle=a;g.fill();g.fillStyle=patronT(g,a2);g.fill()}
/* rayas de acción: cuñas que salen de un punto */
function rayasT(g,x,y,n,r0,r1,col,s,gir=0,gr=1){const r=rngE(s);g.fillStyle=col;g.beginPath();for(let i=0;i<n;i++){const a=(i+r()*.8)/n*6.2832+gir,q=r0*(.8+r()*.7),w=(.006+r()*.02)*gr;g.moveTo(x+Math.cos(a)*q,y+Math.sin(a)*q);g.lineTo(x+Math.cos(a-w)*r1,y+Math.sin(a-w)*r1);g.lineTo(x+Math.cos(a+w)*r1,y+Math.sin(a+w)*r1);g.closePath()}g.fill()}
/* título grande, torcido y con su sombra dura */
function tituloT(g,t,x,y,tam,o={}){g.save();g.translate(x,y);g.rotate(o.giro??-.06);if(o.e)g.scale(o.e,o.e);g.font=tam+'px "Jersey 10"';g.textAlign=o.ali||'left';g.textBaseline='alphabetic';g.lineJoin='round';if(o.borde){g.lineWidth=o.borde;g.strokeStyle='#050409';g.strokeText(t,0,0)}const s=Math.max(1.4,tam*.065);g.fillStyle=o.som||'#050409';g.fillText(t,s,s);g.fillStyle=o.col||'#ffffff';g.fillText(t,0,0);g.restore()}
/* parte un nombre en líneas que quepan en un ancho */
function lineasT(g,t,tam,an){g.save();g.font=tam+'px "Jersey 10"';const L=[];let l='';for(const p of t.split(' ')){const q=l?l+' '+p:p;if(l&&g.measureText(q).width>an){L.push(l);l=p}else l=q}L.push(l);g.restore();return L}
/* el tamaño más grande con el que un nombre cabe en n líneas */
function encajaT(g,t,an,tam,n=2){while(tam>18){const L=lineasT(g,t,tam,an);g.save();g.font=tam+'px "Jersey 10"';const ok=L.length<=n&&L.every(l=>g.measureText(l).width<=an);g.restore();if(ok)return[tam,L];tam-=3}return[tam,lineasT(g,t,tam,an)]}
const entraT=k=>1-Math.pow(1-limT(k),3),saleT=k=>Math.pow(limT(k),3);
/* un enemigo a lo grande: se vuelve a trazar a ese tamaño, no se estira */
const GRAN_T={};function granT(k,an,al){const id=k+an+'x'+al;if(GRAN_T[id])return GRAN_T[id];const A=REG_ARTE[k];let c=null;if(A)try{const e=Math.min(an/A[0],al/A[1]);c=raster(Math.ceil(A[0]*e),Math.ceil(A[1]*e),SCN(A[2](0),e))}catch(x){c=null}
 if(!c){const s=spr[k]&&spr[k][0];if(!s)return null;const e=Math.max(1,Math.min(an/s.width,al/s.height)),[q,x]=cv2(s.width*e,s.height*e);x.imageSmoothingEnabled=false;x.drawImage(s,0,0,s.width*e,s.height*e);c=q}return GRAN_T[id]=c}
/* la ballena en silueta, mirando a la derecha: unos 460 de largo */
const BALLENA_T=['M8,80 C70,46 140,16 226,12 C306,8 366,30 396,62 C404,72 400,86 388,92 C384,124 330,152 254,154 C170,156 84,126 8,96 Z','M22,88 C-6,66 -34,42 -78,30 C-62,54 -56,72 -40,88 C-60,102 -70,126 -72,152 C-38,136 -6,114 22,92 Z','M262,128 C252,168 214,212 158,238 C168,196 186,152 214,120 Z','M128,34 C122,14 104,-2 82,-6 C92,10 94,26 92,46 Z'];
function ballenaT(g,x,y,e,col,borde,giro=0){g.save();g.translate(x,y);g.rotate(giro);g.scale(e,e);const P=BALLENA_T.map(s=>new Path2D(s));if(borde){g.strokeStyle=borde;g.lineWidth=7;g.lineJoin='round';for(const p of P)g.stroke(p)}g.fillStyle=col;for(const p of P)g.fill(p);g.restore()}
/* las toberas: lengüetas planas de tinta detrás de una nave que mira a la derecha */
function estelaT(g,x,y,l,a,t){for(const[k,c]of[[0,'#050409'],[1,'#ff8a2a'],[2,'#ffd91a'],[3,'#ffffff']]){const w=k?a*(1.3-k*.32):a+1.8,L=(k?l*(1.3-k*.3):l+6)*(1+.16*Math.sin(t*31+k*2));g.fillStyle=c;g.beginPath();g.moveTo(x+2,y-w);g.quadraticCurveTo(x-L*.5,y-w*.8,x-L,y);g.quadraticCurveTo(x-L*.5,y+w*.8,x+2,y+w);g.fill()}}
/* la nave del jugador tumbada, mirando a la derecha, con su filo */
function naveT(g,x,y,e,t,o={}){const s=spr.ship&&spr.ship[0];if(!s)return;const f=o.sil?filoT(siluetaT(s,o.sil),o.filo||'#ffffff',3):filoT(s,o.filo||'#ffffff',3),w=f.width*e,h=f.height*e;g.save();g.translate(x,y);g.rotate(o.giro||0);if(o.llama)for(const q of[-4.4,4.4])estelaT(g,-h/2+5*e,q*e,o.llama,3.4*e,t+q);g.rotate(Math.PI/2);g.imageSmoothingEnabled=false;g.drawImage(f,-w/2,-h/2,w,h);g.restore()}
/* el iris de tinta que se cierra sobre un punto, con el borde deshecho en puntos */
function irisT(g,x,y,r,an=640,al=360){g.save();g.fillStyle='#050409';g.beginPath();g.rect(-20,-20,an+40,al+40);g.arc(x,y,Math.max(0,r),0,6.2832,true);g.fill();if(r>4)for(let j=0;j<4;j++){const q=r-3-j*7,n=Math.max(6,Math.round(6.2832*q/9)),z=4.4-j*1.15;if(q<5)break;g.beginPath();for(let i=0;i<n;i++){const a=(i+(j&1)*.5)/n*6.2832,X=x+Math.cos(a)*q,Y=y+Math.sin(a)*q;g.moveTo(X+z,Y);g.arc(X,Y,z,0,6.2832)}g.fill()}g.restore()}

/* ---------- presentación de los jefes ---------- */
/* la silueta entra sobre una losa, un golpe la enciende y el nombre cae a lo grande. El combate espera; con un toque se salta.
   No sale si las escenas de historia están desactivadas en Opciones */
let PRES_J=null;
function presentaJefe(e){if(OPC.dialogos===false||!C||C.cfg.guion||typeof document==='undefined')return;const k=e.sk||e.k,E=e.E,n=(typeof ENOM!=='undefined'&&(ENOM[k]||ENOM[e.k])||[])[0],largo=(E.n||'').split(','),nom=n||aFrase(largo[0]),sub=E.lug?'Lugarteniente':C.cfg.sector?'Jefe del sector '+(ROMANOS[C.cfg.sector]||C.cfg.sector):'Jefe',Cf=C;
 const img=granT(k,330,300);if(!img)return;const[c,g]=cv2(W,H),A=acentoDe(),fl=filoT(img,'#ffffff',4),ne=siluetaT(img,'#050409'),cx=452,cy=182,T_G=.62,T_S=2.3,T_F=2.62;c.className='pres-jefe';JUEGO.appendChild(c);C.estado='presenta';C.ban=0;let t0=performance.now(),golpe=0,copia=null;
 const[tam,L]=encajaT(g,nom,L0(nom),104,3);
 const fin=()=>{if(PRES_J!==fin)return;PRES_J=null;c.remove();removeEventListener('keydown',tecla,true);if(C===Cf&&C.estado==='presenta')C.estado='jugando'},corta=()=>{const t=(performance.now()-t0)/1000;if(t>.3&&t<T_S)t0-=(T_S-t)*1000},tecla=ev=>{if([' ','Enter','Escape'].includes(ev.key)){ev.preventDefault();ev.stopPropagation();if(!ev.repeat)corta()}};
 if(PRES_J)PRES_J();PRES_J=fin;c.addEventListener('pointerdown',corta);addEventListener('keydown',tecla,true);
 const cuadro=t=>{g.clearRect(0,0,W,H);const k=entraT(t/.2),on=t>=T_G,u=t-T_G,paso=OPC.calma?0:(t*12|0),mov=on&&u<.22&&!OPC.calma?(1-u/.22)*6:0;g.save();g.globalAlpha=k;g.fillStyle='#050409';g.fillRect(0,0,W,H);g.globalAlpha=1;g.translate(Math.sin(t*90)*mov,Math.cos(t*74)*mov);
  const b=W*(1-k);figT(g,[-10+b,74,W+10+b,26,W+10+b,318,-10+b,352]);g.save();g.clip();losaT(g,[-10,0,W+10,0,W+10,H,-10,H],A);rayasT(g,cx,cy,46,150,620,on?'#ffffff':A[1],on?11+paso:5,0,on?1:1.6);if(on)rayasT(g,cx,cy,30,190,620,'#050409',31+paso);g.restore();
  const ex=entraT((t-.14)/.34),X=cx+(1-ex)*320,z=on?1+.12*(1-entraT(u/.2)):1;if(on&&u<.3&&!OPC.calma){const s=estrellaT(150,15,'#ffd91a',2),q=.5+entraT(u/.16)*.9;g.drawImage(s,X-s.width*q/2,cy-s.height*q/2,s.width*q,s.height*q)}
  const s=on?fl:ne,w=s.width*z,h=s.height*z;g.drawImage(s,X-w/2,cy-h/2,w,h);
  if(on){const q=1.7-.7*entraT(u/.13),y0=cy+14-(L.length-1)*tam*.36;g.save();g.beginPath();g.rect(-20,-20,W+40,H+40);g.clip();L.forEach((l,i)=>tituloT(g,l,24+i*10,y0+i*tam*.74,tam,{e:q,giro:-.07,borde:tam*.1}));g.restore();
   if(u>.2){const e2=entraT((u-.2)/.18);g.font='15px "Jersey 10"';const an=g.measureText(sub).width+26;figT(g,[-10,300,(an+18)*e2,298,(an+10)*e2,319,-10,322]);g.fillStyle='#050409';g.fill();if(e2>.8){g.fillStyle='#ffffff';g.textAlign='left';g.fillText(sub,14,315)}}}
  g.restore()};
 const paso=()=>{if(PRES_J!==fin)return;if(C!==Cf||escena!=='combate'||!c.isConnected){fin();return}const t=(performance.now()-t0)/1000;try{if(t<T_S){if(t>=T_G&&!golpe){golpe=1;sfx('golpeJefe')}cuadro(t)}else{/* la página se parte en dos y deja ver el combate */if(!copia){cuadro(T_S);const[q,x]=cv2(W,H);x.drawImage(c,0,0);copia=q}const k=saleT((t-T_S)/(T_F-T_S))*W*1.1;g.clearRect(0,0,W,H);for(const[p,s]of[[[0,0,W,0,W,150,0,214],1],[[0,214,W,150,W,H,0,H],-1]]){g.save();g.translate(k*s,-k*s*.1);figT(g,p);g.clip();g.drawImage(copia,0,0);g.restore()}}}catch(x){console.error(x);fin();return}
  if(t>=T_F){fin();return}requestAnimationFrame(paso)};paso()}
/* ancho para el nombre: los cortos, en una línea enorme; los largos, en dos o tres */
const L0=n=>n.length<9?330:300;

/* ---------- barrido de tinta entre pantallas ---------- */
/* la pantalla nueva ya está puesta: una mancha negra con su canto de color la destapa de izquierda a derecha */
let BARR=null;function barridoT(de,a){if(OPC.calma||!de||['intro','transicion'].includes(de)||['intro','transicion'].includes(a))return;if(!BARR){BARR=document.createElement('div');BARR.id='barrido';BARR.innerHTML='<i></i>';JUEGO.appendChild(BARR)}BARR.style.setProperty('--b',acentoDe()[0]);sfx('tinta');BARR.className='';void BARR.offsetWidth;BARR.className='va'}
