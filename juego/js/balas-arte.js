/* La Sombra del Leviatán: dibujo del botín y de las balas.
   Regla de lectura: el ribete rojo (ROJO_BALA) es solo de lo que te hace daño. Ningún disparo tuyo ni ningún botín lo lleva. */
const ROJO_BALA='#ff2f55';

/* ---------- botín: una forma por tipo ---------- */
/* cr moneda · chatarra plancha rota · piezas engranaje · mineral cristal · artefactos sello con gema. [ancho, alto, dibujo(fotograma)] */
const DIENTES=n=>Array.from({length:n},(_,i)=>{const a=i/n*6.283;return['r',5+Math.cos(a)*3.9-.8,5+Math.sin(a)*3.9-.8,1.6,1.6,'#5f8ea0']});
const BOTIN_ARTE={
 cr:[10,10,f=>f?[['e',5,5,2.1,4,'#a8741c'],['e',4.7,5,1.5,3.4,'#f2c14e'],['r',4.2,2.6,.8,4.6,'#fff0a8']]:[['e',5,5,4,4,'#a8741c'],['e',5,5,3.2,3.2,'#f2c14e'],['r',4.4,3,1.2,4,'#8a5c14'],['r',3.4,4.4,3.2,1.2,'#8a5c14'],['l',2.7,3.8,4.2,2.3,.7,'#fff0a8']]],
 chatarra:[11,9,()=>[['p',[1,3,5,1,6,3,10,2,9.6,6,7,5.6,6,8,2,7],'#6d7480'],['p',[2,3.4,5,2,5.6,3.6,8.8,3,8.6,4.6,5.4,4.8,2.4,5],'#a4acb8'],['r',3,5.6,1,1,'#2a2e36'],['r',7.6,3.6,1,1,'#2a2e36'],['l',4.6,6.8,6.2,5.2,.6,'#a0562c']]],
 piezas:[10,10,f=>[...DIENTES(f?8:8),['e',5,5,3.7,3.7,'#5f8ea0'],['e',5,5,2.9,2.9,'#9fd0dc'],['e',5,5,1.4,1.4,'#16222a'],['l',3.2,3.9,4.6,2.7,.6,'#e4f8fc']]],
 mineral:[9,12,()=>[['p',[4.5,.6,7.6,4,6.6,10.6,3,11,1.4,5],'#5a3a9a'],['p',[4.5,.6,4.6,6,3,11,1.4,5],'#a884ec'],['p',[4.5,.6,7.6,4,4.6,6],'#d4b8ff'],['p',[6.6,7,8.4,9,7.4,11.4,5.6,11],'#7d5cc8']]],
 artefactos:[11,11,f=>[['e',5.5,5.5,4.8,4.8,'#1c4a34'],['e',5.5,5.5,4,4,'#2f7a54'],['p',[5.5,1.8,8.4,5.5,5.5,9.2,2.6,5.5],'#7dffb4'],['p',[5.5,1.8,5.5,9.2,2.6,5.5],'#d8ffe8'],...(f?[['r',5,5,1,1,'#ffffff',{glow:1}]]:[])]]
};
/* los demás iconos de recurso de las estaciones: bidón, lata de raciones, casco y botiquín */
const REC_ARTE={
 combustible:[11,12,()=>[['r',1.5,3,8,8.4,'#d97a24'],['r',1.5,3,3,8.4,'#ffa94a'],['r',2.2,.8,4,2.4,'#2a2433'],['r',7,1.4,2.6,1.8,'#c9c2d8'],['l',3,5,8,10,1.1,'#2a1608'],['l',8,5,3,10,1.1,'#2a1608']]],
 raciones:[11,12,()=>[['r',1.4,1.4,8.2,9.8,'#5fa870'],['r',1.4,1.4,2.8,9.8,'#8fdca0'],['r',1.4,4.2,8.2,4,'#f0e6c8'],['e',5.6,6.2,1.7,1.5,'#d8552e'],['r',1,1,9,1.3,'#d5dce6'],['r',1,10.4,9,1.2,'#9aa6b4']]],
 casco:[12,12,()=>[['p',[1,2,6,.6,11,2,10.4,7,6,11.4,1.6,7],'#5f8ea0'],['p',[1,2,6,.6,6,11.4,1.6,7],'#9fd0dc'],['r',5,3.2,2,5.2,'#fff'],['r',3.4,4.8,5.2,2,'#fff']]],
 medico:[12,11,()=>[['r',4,.6,4,2.4,'#9aa6b4'],['r',.8,2.4,10.4,8,'#e8eef2'],['r',.8,8.4,10.4,2,'#b8c4d0'],['r',5,3.6,2,5.4,'#3fae62'],['r',3.3,5.3,5.4,2,'#3fae62']]]
};
const icoRec=k=>im(big(BOTIN_ARTE[k]?sprBotin(k)[0]:REC_ARTE[k]._s||(REC_ARTE[k]._s=raster(REC_ARTE[k][0],REC_ARTE[k][1],REC_ARTE[k][2]())),48),3.4);
const BOTIN_SPR={};
function sprBotin(t){if(BOTIN_SPR[t])return BOTIN_SPR[t];const[w,h,fn]=BOTIN_ARTE[t];return BOTIN_SPR[t]=[raster(w,h,fn(0)),raster(w,h,fn(1))]}
function dibujaBotin(g){for(const d of C.dr){const S=sprBotin(d.tipo)||sprBotin('chatarra'),q=C.t*(d.tipo==='cr'?4:2.4)+d.x*.13,s=S[Math.sin(q)>.55?1:0],sube=Math.round(Math.sin(C.t*4+d.x)*1.2),X=Math.round(d.x-s.width/2),Y=Math.round(d.y-s.height/2);
 if(!C.ship){g.fillStyle='#0a0810aa';g.fillRect(X+2,Math.round(d.y+s.height/2)+1,s.width-4,2)}g.drawImage(s,X,Y-1+sube)}}

/* ---------- balas enemigas: disco con ribete rojo; el centro, del color de quien dispara ---------- */
const BALA_SPR={};
function sprBala(col){if(BALA_SPR[col])return BALA_SPR[col];const[c,x]=cv2(11,11);
 const d=(r,k)=>{x.fillStyle=k;for(let j=0;j<33;j++)for(let i=0;i<33;i++){const a=(i-16)/3,b=(j-16)/3;if(a*a+b*b<=r*r)x.fillRect(i/3,j/3,1/3,1/3)}};
 d(5.3,TINTA_N);d(4.3,ROJO_BALA);d(2.6,col);d(1.3,'#ffffff');return BALA_SPR[col]=c}
function dibujaBalasEn(g){for(const b of C.eb){const s=sprBala(b.col),q=b.sz||1;
 if(b.frio){g.fillStyle='#dff6ff';g.fillRect(b.x-.5,b.y-6*q,1,12*q);g.fillRect(b.x-6*q,b.y-.5,12*q,1)}
 if(q===1)g.drawImage(s,b.x-5.5,b.y-5.5);else g.drawImage(s,b.x-5.5*q,b.y-5.5*q,11*q,11*q)}}

/* ---------- balas propias: proyectil dibujado por tipo de arma, con dos rayas de velocidad; sin rojo ---------- */
function dibujaBalasProp(g){g.lineCap='butt';for(const b of C.bl){if(b.boom)continue;
 if(b.llama){const s=2.6+(1.4-Math.min(1.4,b.life||0))*3;g.fillStyle=TINTA_N;g.beginPath();g.arc(b.x,b.y,s+1,0,6.283);g.fill();g.fillStyle=(b.x+b.y|0)%3?'#ff7a1e':'#ffd91a';g.beginPath();g.arc(b.x,b.y,s,0,6.283);g.fill();continue}
 const an=Math.atan2(b.vy,b.vx),c=Math.cos(an),n=Math.sin(an),s=proyectilT(b);let al=0;
 if(b.gr){const D=b._d0||(b._d0=Math.hypot(b.tx-b.x,b.ty-b.y)||1);al=-Math.sin(limT(1-Math.hypot(b.tx-b.x,b.ty-b.y)/D)*3.1416)*22;if(!C.ship)sombraT(g,b.x-2,b.y+3,6)}
 else{g.strokeStyle='#ffffff';g.lineWidth=1;g.globalAlpha=.85;g.beginPath();for(const q of[-2.4,2.4]){g.moveTo(b.x-c*9-n*q,b.y-n*9+c*q);g.lineTo(b.x-c*(18+q)-n*q,b.y-n*(18+q)+c*q)}g.stroke();g.globalAlpha=1}
 const z=b.rad?1.5:1;g.save();g.translate(b.x,b.y+al);g.rotate(b.gr?C.t*11:an);g.drawImage(s,-s.width*z/2,-s.height*z/2,s.width*z,s.height*z);g.restore()}}
