/* Capitán del vacío: viñetas animadas de las escenas (prólogo e inicio) */
const VW=320,VH=110;let VIN_ACTIVAS=0;
/* utilidades */
const vEstrellas=(n,s=7)=>{const a=[];let r=s;const rnd=()=>(r=(r*9301+49297)%233280)/233280;for(let i=0;i<n;i++)a.push({x:rnd()*VW,y:rnd()*VH,b:rnd(),v:.3+rnd()*.7});return a};
const vPintaEstrellas=(g,E,t,vel=4)=>{for(const s of E){const x=((s.x-t*vel*s.v)%VW+VW)%VW,tw=Math.sin(t*2+s.b*9)>.6;g.fillStyle=s.b>.85||tw?'#dfe4f3':s.b>.5?'#6a76a0':'#2e3452';g.fillRect(x|0,s.y|0,1,1)}};
const vFondo=(k,sx,sy)=>{const bg=fondo(k),[c,x]=cv2(VW,VH);x.drawImage(bg,sx,sy,VW,VH,0,0,VW,VH);return c};
/* silueta a contraluz: cuerpo oscuro con borde de luz */
function vContraluz(spr,flash,luz){const w=spr.width,h=spr.height,[c,x]=cv2(w+2,h);
 const[t,tx]=cv2(w,h);tx.drawImage(flash,0,0);tx.globalCompositeOperation='source-atop';tx.fillStyle=luz;tx.fillRect(0,0,w,h);
 x.drawImage(t,2,0);x.drawImage(t,0,0);x.drawImage(spr,1,0);x.globalCompositeOperation='source-atop';x.globalAlpha=.86;x.fillStyle='#08070d';x.fillRect(1,0,w,h);x.globalAlpha=1;x.globalCompositeOperation='source-over';
 return c}
/* holograma: tinte cian */
function vHolo(spr){const w=spr.width,h=spr.height,[c,x]=cv2(w,h);x.drawImage(spr,0,0);x.globalCompositeOperation='source-atop';x.globalAlpha=.6;x.fillStyle='#5ce1ff';x.fillRect(0,0,w,h);x.globalAlpha=1;
 for(let y=0;y<h;y+=2){x.fillStyle='#05060f66';x.fillRect(0,y,w,.5)}return c}
const vRot=(s,a)=>{const d=Math.ceil(Math.hypot(s.width,s.height)),[c,x]=cv2(d,d);x.translate(d/2,d/2);x.rotate(a);x.drawImage(s,-s.width/2|0,-s.height/2|0);return c};
/* guarida de Ojo Rojo: asteroide con hangar y torres */
const vGuarida=()=>raster(150,86,[['p',[4,60,14,40,34,30,58,24,92,26,120,32,140,44,148,62,136,78,104,85,60,84,24,80],'#3a3236'],['p',[16,48,36,34,62,28,94,30,122,38,132,50,96,46,56,46,26,54],'#4a4044'],['e',40,40,14,6,'#544a4e'],['e',108,42,16,6,'#52484c'],['e',30,66,8,4,'#2e282c'],['e',122,68,9,4,'#2e282c'],
 ['p',[44,30,52,10,60,30],GM2],['p',[96,32,103,14,110,32],GM2],['r',62,22,26,14,GM1],['r',70,14,10,8,GM2],['l',75,14,75,4,.8,GM4],['l',52,10,52,3,.7,GM4],['l',103,14,103,6,.7,GM4],
 ['e',76,58,22,9,'#0c0a10'],['e',76,60,16,5,'#1a1220'],
 ...DT([['l',6,52,30,36,.5,'#6e6266',.9],['l',20,36,60,26,.5,'#6e6266',.8],['e',30,64,4,1.6,'#2a2428',.2],['e',118,62,5,2,'#2a2428',.2],['e',100,72,3,1.2,'#2a2428',.2],['e',46,74,4,1.4,'#2a2428',.2],
  ...[0,1,2,3,4].map(i=>['r',64+i*4.6,26,1.6,1.2,ENG,1]),...[0,1,2].map(i=>['r',64+i*4.6,31,1.6,1.2,ENG,.4]),['r',72,17,6,1,'#ffd99a',1],['l',62,22,88,22,.5,'#9da0a8',.85],
  ['r',47,22,1.4,1,ENG,1],['r',99,24,1.4,1,ENG,1],['l',60,58,92,58,.5,'#ff9a3c',.6],['r',66,57.5,20,.6,'#ff9a3c',1],['l',48,10,56,30,.5,'#2a2c32',.1]])]);
const VINETAS={
 /* prólogo 1: Puerto Garfio de noche, focos que barren */
 garfio:()=>{const bg=vFondo('espacio',120,40),E=vEstrellas(60,3),G=vGuarida(),caz=vRot(raster(16,15,SC(CAZA(),.42)),-Math.PI/2),caz2=vRot(raster(16,15,SC(CAZA('#3a7a72',1),.42)),-Math.PI/2),
  d=SHIPS.find(s=>s.id===(P&&P.nave?P.nave.id:'mula'))||SHIPS[0],nv=vRot(raster(d.w*.5|0,(d.h+20)*.5|0,SC(shipP({canon:1,torretas:0,motor:1,escudo:0,blindaje:0,garfio:0},d),.5)),Math.PI/2);
  return(g,t)=>{g.drawImage(bg,0,0);vPintaEstrellas(g,E,t,1.2);
   const gx=86,gy=26;
   for(const[ox,oy,ph]of[[gx+52,gy+10,0],[gx+103,gy+14,1.7]]){const a=Math.sin(t*.55+ph)*.55-1.57,L=150;g.fillStyle='rgba(255,236,170,.07)';g.beginPath();g.moveTo(ox,oy);g.lineTo(ox+Math.cos(a-.12)*L,oy+Math.sin(a-.12)*L);g.lineTo(ox+Math.cos(a+.12)*L,oy+Math.sin(a+.12)*L);g.fill();
    g.fillStyle='rgba(255,240,190,.09)';g.beginPath();g.moveTo(ox,oy);g.lineTo(ox+Math.cos(a-.04)*L,oy+Math.sin(a-.04)*L);g.lineTo(ox+Math.cos(a+.04)*L,oy+Math.sin(a+.04)*L);g.fill()}
   g.drawImage(G,gx,gy);g.drawImage(nv,gx+52,gy+50);g.drawImage(caz,gx+14,gy+52);g.drawImage(caz,gx+118,gy+56);g.drawImage(caz,gx+26,gy+62);
   if((t*2|0)%2){g.fillStyle='#ff4d4d';g.fillRect(gx+74.5,gy+3,1.5,1.5)}if((t*1.5|0)%2){g.fillStyle='#ffb35a';g.fillRect(gx+51.5,gy+2.5,1,1);g.fillRect(gx+102.5,gy+5.5,1,1)}
   const px=((t*38)%460)-60;g.drawImage(caz2,px|0,12+Math.sin(t)*2|0);
   g.fillStyle='rgba(5,6,15,.35)';g.fillRect(0,0,VW,VH)}},
 /* prólogo 2: pasillo con alarma, la carta brilla, bajan los guardias */
 bodega:()=>{const fondoP=raster(VW,VH,[['r',0,0,VW,82,'#2a2e3a'],['r',0,82,VW,28,'#1c1f27'],['r',0,0,VW,10,'#1a1d26'],['r',0,10,VW,3,GM2],['r',0,18,VW,2,GM3],
   ...[0,1,2,3,4,5,6,7,8,9].map(i=>['r',i*34,20,32,58,'#30343f',{g:'p'+i}]),['p',[214,20,300,20,320,82,260,82],'#23262f'],
   ...[0,1,2,3,4,5,6].map(i=>['p',[220+i*12,26+i*8,240+i*12,26+i*8,242+i*12,30+i*8,222+i*12,30+i*8],GM2]),['r',10,30,26,52,'#15171d'],['r',8,28,30,3,GM1],
   ...DT([...[0,1,2,3,4,5,6,7,8,9].map(i=>['l',i*34+32,20,i*34+32,78,.5,'#1a1d24',.1]),...[0,1,2,3,4,5,6,7,8,9].map(i=>['r',i*34+2,22,28,.5,'#4a4f5c',.8]),
    ...[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15].map(i=>['l',i*20,84,i*20-8,110,.5,'#2a2e38',.2]),['r',0,82,VW,.6,'#4a4f5c',1],['r',0,11,VW,.6,'#5a5f6c',1],
    ...[0,1,2,3,4].map(i=>['r',40+i*60,24,6,3,HAZ,.7]),['r',12,32,22,1,'#ff4d4d',.4]])]),
   tr=P&&P.trip&&P.trip[0]?P.trip[0].id:'rook',cr=raster(31,35,artTrip(tr,0)),pi=raster(29,35,SOB(PIR(0))),pi2=raster(29,35,SOB(PIR(1))),cris=raster(16,18,CRYS('#5ce1ff'));
  return(g,t)=>{g.drawImage(fondoP,0,0);
   const a=t*3.2;g.fillStyle='rgba(255,50,40,.16)';g.beginPath();g.moveTo(160,10);g.lineTo(160+Math.cos(a-.35)*260,10+Math.abs(Math.sin(a-.35))*200);g.lineTo(160+Math.cos(a+.35)*260,10+Math.abs(Math.sin(a+.35))*200);g.fill();
   g.fillStyle='#3a1418';g.fillRect(155,4,10,6);g.fillStyle=Math.sin(t*6.4)>0?'#ff4d4d':'#8a1a1a';g.fillRect(157,5,6,4);
   for(let k=0;k<3;k++){const q=((t*.32+k/3)%1),x=226+q*78,y=12+q*58;g.globalAlpha=Math.min(1,q*5,(1-q)*5);g.drawImage(q*7%1>.5?pi:pi2,x|0,y|0);g.globalAlpha=1}
   g.fillStyle='rgba(5,6,15,.45)';g.fillRect(214,20,106,62);
   const s=2;g.drawImage(cr,52,108-cr.height*s|0,cr.width*s,cr.height*s);
   const gl=.5+Math.sin(t*4)*.5;g.globalAlpha=.25+gl*.35;g.fillStyle='#5ce1ff';g.beginPath();g.arc(96,80,7+gl*4,0,7);g.fill();g.globalAlpha=1;g.drawImage(cris,90,70,12,13);
   g.fillStyle=`rgba(255,30,30,${.06+Math.max(0,Math.sin(t*6.4))*.1})`;g.fillRect(0,0,VW,VH)}},
 /* prólogo 3: el capitán desenfunda a contraluz */
 contraluz:()=>{const id=P&&P.cap?P.cap.id:'varo',c=CAPITANES[id],Pc=SOB(RE(CAPT(0,c.fem),mapaCap(id))),s=raster(28,36,Pc),fl=raster(28,36,Pc,true),sil=vContraluz(s,fl,'#ffb35a'),E=vEstrellas(30,11);
  return(g,t)=>{g.fillStyle='#07070c';g.fillRect(0,0,VW,VH);
   const fk=.85+Math.sin(t*13)*.05+(Math.sin(t*2.3)>.97?-.3:0);g.globalAlpha=fk;
   g.fillStyle='#3a2414';g.fillRect(118,0,84,VH);g.fillStyle='#8a5424';g.fillRect(128,0,64,VH);g.fillStyle='#e8a060';g.fillRect(138,0,44,VH);g.fillStyle='#fff0c8';g.fillRect(148,0,24,VH);
   for(let y=0;y<VH;y+=2)for(let x=100;x<220;x+=2){const d=Math.abs(x-160)/60;if(d>.55&&d<1&&((x+y)&3)===0&&Math.random()>d){g.fillStyle='#5a3418';g.fillRect(x,y,1,1)}}
   g.globalAlpha=1;g.fillStyle='#0c0b12';g.fillRect(0,96,VW,14);g.fillStyle='#2a1a10';g.fillRect(118,96,84,1);
   const k=2.4,bob=(t*1.4|0)%2;g.drawImage(sil,160-sil.width*k/2|0,96-sil.height*k+bob,sil.width*k,sil.height*k);
   const gx=160-sil.width*k/2+(26.5+1)*k,gy=96-sil.height*k+bob+22*k,p=.5+Math.sin(t*5)*.5;g.globalAlpha=.35+p*.5;g.fillStyle='#5ce1ff';g.fillRect(gx-2,gy-2,6,5);g.globalAlpha=1;g.fillStyle='#dff8ff';g.fillRect(gx,gy,2,1);
   for(let i=0;i<14;i++){const x=(130+i*37+t*6*(1+i%3))%80+120,y=(i*23+t*(4+i%4)*2)%VH;g.fillStyle=i%3?'#c88a50':'#fff0c8';g.globalAlpha=.5;g.fillRect(x|0,y|0,1,1)}g.globalAlpha=1}},
 /* inicio 1: el carguero huye de la guarida */
 huida:()=>{const bg=vFondo('nebulosa',200,90),E=vEstrellas(70,5),G=vGuarida(),d=SHIPS.find(s=>s.id===(P&&P.nave?P.nave.id:'mula'))||SHIPS[0],
  nv=vRot(raster(d.w*.6|0,(d.h+20)*.6|0,SC(shipP(P&&P.nave?P.nave.up:{canon:1,torretas:0,blindaje:0,garfio:0},d),.6)),Math.PI/2),caz=vRot(raster(16,15,SC(CAZA(),.42)),-Math.PI/2);
  return(g,t)=>{g.drawImage(bg,0,0);vPintaEstrellas(g,E,t,6);
   const T=t%9,gx=-20-T*3;g.drawImage(G,gx|0,30);
   const sx=70+T*24,sy=44+Math.sin(T*1.3)*3;
   for(let i=0;i<18;i++){const q=i/18,x=sx-q*70-(i%2),y=sy+nv.height/2+((i*7)%5-2)*q;g.globalAlpha=(1-q)*.6;g.fillStyle=i%3?'#ff9a3c':'#ffd34d';g.fillRect(x|0,y|0,2,1)}g.globalAlpha=1;
   const fl=6+((t*30|0)%3)*2;g.fillStyle='#ff9a3c';g.fillRect(sx-fl|0,sy+nv.height/2-2|0,fl,4);g.fillStyle='#fff3a0';g.fillRect(sx-fl*.5|0,sy+nv.height/2-1|0,fl*.5,2);
   g.drawImage(nv,sx|0,sy|0);
   if(T>4){for(let k=0;k<2;k++){const cx=gx+76+(T-4)*30-k*16,cy=70+k*10;g.drawImage(caz,cx|0,cy|0);g.fillStyle='#ffb35a';g.fillRect(cx-3|0,cy+caz.height/2|0,3,1)}}}},
 /* inicio 2: holograma de Ojo Rojo */
 holo:()=>{const b=RETR.ojo(),h=vHolo(b),E=vEstrellas(30,9);
  return(g,t)=>{g.fillStyle='#090b14';g.fillRect(0,0,VW,VH);g.fillStyle='#141826';g.fillRect(0,84,VW,26);for(let i=0;i<8;i++){g.fillStyle='#1c2132';g.fillRect(i*42,84,40,1)}
   g.fillStyle='rgba(92,225,255,.08)';g.beginPath();g.moveTo(146,96);g.lineTo(174,96);g.lineTo(206,10);g.lineTo(114,10);g.fill();
   g.fillStyle='#2a3248';g.fillRect(140,94,40,5);g.fillStyle='#5ce1ff';g.fillRect(146,93,28,1);
   const fk=Math.random()<.06?.35:.85+Math.sin(t*20)*.08,k=2.6,w=h.width*k,hh=h.height*k,x0=160-w/2|0,y0=14;g.globalAlpha=fk;
   for(let y=0;y<h.height;y++){const gl=Math.sin(t*3+y*.7)>.985?(Math.random()-.5)*10:0;g.drawImage(h,0,y,h.width,1,x0+gl|0,y0+y*k|0,w|0,Math.ceil(k))}
   g.globalAlpha=.18;g.fillStyle='#5ce1ff';g.fillRect(x0,(y0+((t*40)%hh))|0,w,2);g.globalAlpha=1}},
 /* inicio 3: el puente, rumbo al vacío */
 puente:()=>{const id=P&&P.cap?P.cap.id:'varo',c=CAPITANES[id],cap=raster(28,36,SOB(RE(CAPT(0,c.fem),mapaCap(id)))),E=vEstrellas(90,21),
  marco=raster(VW,VH,[['p',[0,0,60,0,40,70,0,80],GM3],['p',[320,0,260,0,280,70,320,80],GM3],['r',0,0,VW,8,GM2],['p',[0,80,40,70,280,70,320,80,320,110,0,110],'#1a1d26'],
   ['r',60,74,60,14,GM2],['r',200,74,60,14,GM2],...DT([['l',60,0,40,70,.5,'#8f929a',.9],['l',260,0,280,70,.5,'#5a5d66',.3],['r',0,7,VW,.6,'#6a6d76',1],['r',60,74,60,.6,'#8f929a',1],['r',200,74,60,.6,'#8f929a',1]])]);
  return(g,t)=>{g.fillStyle='#04050b';g.fillRect(0,0,VW,VH);
   for(const s of E){const z=((s.b+t*.25*s.v)%1),x=160+(s.x-160)*z*1.8,y=38+(s.y-55)*z*1.4;if(x<0||x>VW||y<0||y>80)continue;g.fillStyle=z>.7?'#dfe4f3':'#6a76a0';g.fillRect(x|0,y|0,1+(z>.8),1)}
   g.drawImage(marco,0,0);for(let i=0;i<10;i++){const on=Math.sin(t*3+i*1.7)>0;g.fillStyle=on?['#5ce1ff','#ffb35a','#6aff9a'][i%3]:'#2a2e3a';g.fillRect((i<5?66:206)+(i%5)*11,79,4,2)}
   const gr=g.createRadialGradient(238,82,2,238,82,44);gr.addColorStop(0,'rgba(92,225,255,.22)');gr.addColorStop(1,'rgba(92,225,255,0)');g.fillStyle=gr;g.fillRect(190,38,100,60);g.drawImage(cap,228,96-cap.height*1.5|0,cap.width*1.5|0,cap.height*1.5|0)}},
 /* inicio 4: la Carta del Vacío proyecta tres sectores */
 carta:()=>{const cr=raster(16,18,CRYS('#5ce1ff')),cr2=raster(16,18,CRYS('#b07bff')),E=vEstrellas(50,13),N=[[60,70,'#b08a5a'],[160,30,'#b07bff'],[262,66,'#8a97a6']];
  return(g,t)=>{g.fillStyle='#06070e';g.fillRect(0,0,VW,VH);vPintaEstrellas(g,E,t,.6);
   const T=t%7;for(let i=0;i<3;i++){const[x,y,c]=N[i];if(T<i*1.2+.3)continue;const a=Math.min(1,(T-i*1.2-.3)*2);
    if(i>0){const[px,py]=N[i-1];g.globalAlpha=a*.8;g.strokeStyle='#5ce1ff';g.setLineDash([3,3]);g.lineDashOffset=-t*8;g.beginPath();g.moveTo(px,py);g.lineTo(px+(x-px)*a,py+(y-py)*a);g.stroke();g.setLineDash([])}
    g.globalAlpha=a;g.fillStyle=c;g.beginPath();g.arc(x,y,5+Math.sin(t*3+i)*1,0,7);g.fill();g.fillStyle='#dfe4f3';g.fillRect(x-1,y-1,2,2);
    g.strokeStyle=c;g.beginPath();g.arc(x,y,9+((t*6+i*3)%6),0,7);g.globalAlpha=a*(.6-((t*6+i*3)%6)/10);g.stroke();g.globalAlpha=1}
   const p=.5+Math.sin(t*2.4)*.5;g.globalAlpha=.18+p*.2;g.fillStyle='#5ce1ff';g.beginPath();g.arc(160,82,16+p*5,0,7);g.fill();g.globalAlpha=1;
   g.strokeStyle='rgba(92,225,255,.5)';g.beginPath();g.ellipse(160,90,26,5,0,t%6.28,t%6.28+4.2);g.stroke();
   g.drawImage(cr,144,64,32,36);g.globalAlpha=.4+p*.4;g.drawImage(cr2,148,70,24,27);g.globalAlpha=1}}};
/* monta la viñeta en un contenedor; devuelve la función que la para */
function vineta(nombre,host){const v=VINETAS[nombre];if(!v||!host)return()=>{};let draw;try{draw=v()}catch(e){console.warn(e);return()=>{}}
 const[c,x]=cv2(VW,VH);c.className='vin';host.appendChild(c);let vivo=1,raf=0;const t0=performance.now();VIN_ACTIVAS++;
 const parar=()=>{if(!vivo)return;vivo=0;cancelAnimationFrame(raf);VIN_ACTIVAS--};
 const loop=n=>{if(!vivo)return;if(!c.isConnected){parar();return}x.save();try{draw(x,(n-t0)/1000)}catch(e){console.warn(e);parar()}x.restore();raf=requestAnimationFrame(loop)};
 raf=requestAnimationFrame(loop);return parar}
