/* La Sombra del Leviatán: los seis tenderos, recortados a lo grande sobre una losa del color de la campaña, con sus herramientas en negro detrás.
   El juego los dibuja al entrar en la estación (unos 60 ms) y los guarda. */
const TENDEROS=(()=>{const P2={glow:1};
const MARGA=()=>{const B='#b8303a',P=sinPieza(RE(PER_OPERADORA(0),{'#b8b0a0':'#c87a34','#5a5a4a':'#5a3a24','#4a3020':'#8a3a22','#6a4a30':'#b85a34'}),'cascos');
 return SOB([...P,['p',[14,5.2,14.6,2.6,17.4,1.2,20.4,2,21.3,4.6,18,4.2],B,{m:'tela',g:'pan',s:.8}],['p',[14.4,4.6,12,5.4,11.4,8.4,13.2,7],B,{m:'tela',g:'nudo',s:.6}],pxl(15.4,2.8,18.6,1.9,'#e8606a',.9),['r',18,2.6,.6,.6,'#ffe0d8',{n:1,t:1}],['r',16.2,2.9,.6,.6,'#ffe0d8',{n:1,t:1}],
  ['l',14.2,4.6,21.4,4.9,.9,'#3a2618',{g:'cinta'}],['e',17.6,4.5,1.55,1.3,'#c9a227',{g:'g1'}],['e',20.3,4.6,1.2,1.25,'#c9a227',{g:'g2'}],['e',17.6,4.5,1,.8,'#7de8ff',P2],['e',20.4,4.6,.75,.8,'#7de8ff',P2],pxr(17.1,4,.5,.4,'#ffffff',1)])};
const SALMA=()=>SOB(sinPieza(RE([...PER_CANTOR(0),...labios2('#b0584a')],{'#4a3a5a':'#33587a','#32283e':'#1f3a54','#5a4a6a':'#40698c','#7a6a8a':'#6a94b8','#d0a07a':'#9a6446','#2a2030':'#1a2634'}),'barba','arma'));
const DOVO=()=>SOB(sinPieza(RE(PER_GASERO(0),{'#9a6a2a':'#7c8c72','#6a4620':'#56644e','#c8984a':'#b4c4a4'}),'arma','espalda').concat([['r',8.2,14.2,4,2.4,'#c8323a',{g:'braz',rr:.2}],pxr(9.6,14.6,1.2,1.6,'#f0e8e0',1)]));
const ILO=()=>SOB([...sinPieza(RE(PER_CIENTIFICO(0),{'#a8b0ba':'#c8c0b0','#7a828e':'#8a7a6a','#e0b49a':'#c89a7a'}),'gorra','arma','espalda','gafas'),
 /* pelo blanco recogido y media cara de cristal */
 ['p',[13.4,4.4,14.4,1.8,17.4,.8,20.4,1.8,21,4.2,18,3.4,15.6,4.6,15,8.8,13.4,8.4],'#e8e4dc',{m:'cuero',g:'pelo',s:.8}],['e',12.9,7.4,1.7,1.9,'#d8d4cc',{g:'cola'}],
 ['p',[17.9,3.6,20.8,4,21.1,8.6,19.8,11.2,18.4,11,18.9,7.4],'#7ac8f0',{g:'cri1'}],['p',[19.4,3.9,20.8,4,21.1,8.6,20,9.4],'#4a90c8',{g:'cri2'}],['e',19.95,6.95,.7,.8,'#ffffff',P2],pxl(18.4,4.2,18.9,7.4,'#eafaff',1),pxl(19,10.6,20.6,8.8,'#eafaff',.9)]);
const CUSTODIO=()=>SOB(RE(PER_GUARDIANP(0),{[K1]:'#5a4420',[K2]:'#7a5e2c',[K3]:'#a8843c',[K4]:'#c8a452',[KO]:'#e8e2d0',[KO2]:'#b8b09a',[KO3]:'#fffaf0'}),.9);
const MUDO=()=>SOB(sinPieza(RE([...PER_CANTOR(0),['e',17.8,6.9,1.3,1.2,'#22242c',{g:'oj'}],['e',17.8,6.9,.85,.8,'#ff4a5a',P2],['e',20,6.9,.7,.8,'#ff4a5a',P2],['p',[16,8.4,21,8.2,20.6,11,17,11.6,15.6,10.4],'#4a3a2a',{m:'tela',g:'panuelo'}]],{'#4a3a5a':'#3a3630','#32283e':'#262420','#5a4a6a':'#46403a','#7a6a8a':'#6e665a','#c8a040':'#5a4a34','#e8c860':'#4a3e2c','#ffe3a0':'#5a5a60'}),'arma','barba'));
/* ---------- las herramientas de cada sitio, en silueta ---------- */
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
/* figura: [piezas, ancho, alto, escala, x, cuánto se ve por abajo] · fondo(g, color): las siluetas */
return{
 ojorojo:{fig:[MARGA,CW2,CH2,7.4,.46,.72],fondo(g,a){llave(g,58,70,2.5,.5);martillo(g,250,80,2.1,-.5);rueda(g,30,280,52,9,a);rueda(g,214,300,34,8,a)}},
 leviatan:{fig:[SALMA,CW2,CH2,7.2,.47,.72],fondo(g,a){for(const[x,h,ab]of[[-6,330,80],[64,300,64],[276,340,-90],[216,300,-60]])costilla(g,x,360,h,ab,9);vela(g,34,360,96,a);vela(g,56,360,64,a);vela(g,14,360,54,a);vela(g,246,360,70,a)}},
 enjambre:{fig:[DOVO,CW2,CH2,7.2,.46,.72],fondo(g,a){fusil(g,120,56,2.3,-.12);bidon(g,40,360,2.3,a);bidon(g,232,360,1.9,a);caja(g,186,250,62,52,a)}},
 velo:{fig:[ILO,CW2,CH2,7.2,.47,.72],fondo(g,a){cristal(g,30,370,300,44,-.12,a);cristal(g,96,370,180,26,.1,a);cristal(g,226,370,240,34,.12,a);cristal(g,170,370,330,22,.02,a);martillo(g,262,96,1.5,.5)}},
 arca:{fig:[CUSTODIO,64,62,4,.45,.8],fondo(g,a){g.strokeStyle='#000';arco(g,140,150,150,20);arco(g,140,150,112,6);for(let i=0;i<12;i++){const n=i/12*6.283;g.beginPath();g.arc(140+Math.cos(n)*131,150+Math.sin(n)*131,i%3?6:12,0,7);g.fill()}g.fillRect(0,300,330,60)}},
 negro:{fig:[MUDO,CW2,CH2,7.2,.46,.72],fondo(g,a){g.strokeStyle='#000';cadena(g,40,150);cadena(g,238,96);caja(g,-6,360,104,92,a);caja(g,196,360,86,70,a);caja(g,206,290,54,48,a);en(g,238,120,1.6,0,()=>{fig(g,'M-10,-16 L10,-16 L15,0 L12,22 L-12,22 L-15,0 Z');g.fillStyle=a;g.fillRect(-6,-6,12,20)});g.fillStyle='#000'}}}})();
const CORTES={};
/* la losa con el tendero: 330 × 360, transparente por fuera del corte */
function tenderoT(id,camp){const k=id+camp;if(CORTES[k])return CORTES[k];const D=TENDEROS[id]||TENDEROS.ojorojo,[a,b]=acentoDe(camp),w=330,h=360,[c,g]=cv2(w,h),[fn,fw,fh,e,x,v]=D.fig,losa=()=>{g.beginPath();g.moveTo(0,0);g.lineTo(w,0);g.lineTo(w-96,h);g.lineTo(0,h);g.closePath()};
 g.save();losa();g.clip();g.fillStyle=a;g.fillRect(0,0,w,h);g.fillStyle=b;let j=0;for(let y=30;y<h;y+=5.5,j++)for(let X=j&1?5.5:0;X<w;X+=11){const q=limT((y-90)/330);if(q>.06){g.beginPath();g.arc(X,y,5.7*Math.sqrt(q),0,6.284);g.fill()}}g.fillStyle='#000';D.fondo(g,a);g.restore();
 const s=raster(Math.ceil(fw*e),Math.ceil(fh*e),SCN(fn(),e)),f=filoT(s,'#ffffff',5);g.drawImage(f,w*x-f.width/2,h-f.height*v);return CORTES[k]=c}
