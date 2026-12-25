/* La Sombra del Leviatán: la portada. El ojo del leviatán, a tinta, y una nave diminuta delante.
   Las capas que no cambian (piel, iris, pupila) se pintan una sola vez, a ratos, para no parar el arranque;
   en cada fotograma solo se pegan: el ojo sigue al cursor, respira y parpadea, y la nave se mece con su estela. */
const TITULO=(()=>{
 const CX=436,CY=176,RO=150,AZ={o0:'#0a3560',o1:'#0f5f9a',o2:'#1fa2e0',o3:'#7fe6ff'};
 let piel=null,iris=null,pupila=null,parp=null,nave=null,listo=false,empezado=false,mx=0,my=0,ox=0,oy=0,tA=0,fijo=null;/* fijo: párpado puesto a mano (la intro lo abre) */
 /* cada punto se queda con el color más cercano de una paleta corta: tinta plana, sin suavizados */
 function plano(c,g,pal){const im=g.getImageData(0,0,c.width*R,c.height*R),d=im.data,PA=pal.map(hex),mem=new Map();for(let i=0;i<d.length;i+=4){if(d[i+3]<128){d[i+3]=0;continue}const k=d[i]<<16|d[i+1]<<8|d[i+2];let q=mem.get(k);if(!q){let m=1e9;for(const p of PA){const a=d[i]-p[0],b=d[i+1]-p[1],e=d[i+2]-p[2],s=a*a*.9+b*b*1.2+e*e*.8;if(s<m){m=s;q=p}}mem.set(k,q)}d[i]=q[0];d[i+1]=q[1];d[i+2]=q[2];d[i+3]=255}g.putImageData(im,0,0)}
 const capa=(w,h,pal,fn)=>{const[c,g]=cv2(w,h);g.save();g.lineJoin='round';g.lineCap='round';fn(g);g.restore();plano({width:w,height:h},g,pal);return c};
 const puntos=(g,x0,y0,w,h,p,col,f)=>{g.fillStyle=col;let j=0;for(let y=y0;y<y0+h;y+=p/2,j++)for(let x=x0+(j&1?p/2:0);x<x0+w;x+=p){const v=limT(f(x,y));if(v<.06)continue;g.beginPath();g.arc(x,y,p*.52*Math.sqrt(v),0,6.284);g.fill()}};
 /* arruga de pincel: gorda en medio y afilada en las puntas */
 const tajo=(g,k,a0,a1,gr,col,ex=1.12,ey=.94)=>{g.fillStyle=col;g.beginPath();for(const s of[1,-1])for(let j=0;j<=24;j++){const q=s>0?j/24:1-j/24,a=a0+(a1-a0)*q,w=Math.sin(q*3.1416)*gr*s*.5;g.lineTo(CX+Math.cos(a)*(RO*k*ex+w),CY+Math.sin(a)*(RO*k*ey+w))}g.fill()};
 const estrellas=(g,n,s,w)=>{const r=rngE(s);for(let i=0;i<n;i++){const x=r()*w,y=r()*360,z=r();if(Math.hypot((x-CX)/1.12,(y-CY)/.94)<RO*1.1)continue;g.fillStyle=z>.7?'#7fe6ff':'#ffffff';if(z>.9){const t=3+r()*3;g.beginPath();for(let k=0;k<8;k++){const a=k*Math.PI/4,q=k%2?t*.3:t;g.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q)}g.fill()}else{g.beginPath();g.arc(x,y,z>.6?1.1:.7,0,7);g.fill()}}};
 const PASOS=[
  ()=>{piel=capa(640,360,['#000000','#17131f','#2b2538','#ffffff','#7fe6ff'],g=>{g.fillStyle='#000';g.fillRect(0,0,640,360);
   for(let i=0;i<11;i++){const k=1.17+i*.13,co=i%3===1?'#2b2538':'#17131f';tajo(g,k,.2+h2r(i,1)*.5,1.5+h2r(i,2)*1.5,15,co);tajo(g,k+.05,2.3+h2r(i,3)*.4,3.5+h2r(i,4)*.5,13,co);tajo(g,k,3.4+h2r(i,5)*.3,4.5+h2r(i,6)*.7,15,co)}
   for(let i=0;i<4;i++)tajo(g,1.02+i*.09,3.75+i*.06,5.95-i*.07,9-i,i%2?'#17131f':'#2b2538',1.1,.92+i*.02);estrellas(g,54,8,640)})},
  ()=>{const c=RO+8;iris=capa(c*2,c*2,['#000000',...Object.values(AZ)],g=>{g.translate(c,c);const p=new Path2D();p.arc(0,0,RO,0,7);g.fillStyle=AZ.o2;g.fill(p);g.save();g.clip(p);
   for(let i=0;i<64;i++){const a=i/64*6.283+h2r(i,3)*.05,l=RO*(.45+h2r(i,9)*.5),w=.018+h2r(i,5)*.03,q=i%3?1.05:.34,m=i%3?.55:1;g.fillStyle=i%3?AZ.o1:AZ.o3;g.beginPath();g.moveTo(Math.cos(a-w)*RO*q,Math.sin(a-w)*RO*q);g.lineTo(Math.cos(a)*l*m,Math.sin(a)*l*m);g.lineTo(Math.cos(a+w)*RO*q,Math.sin(a+w)*RO*q);g.fill()}
   puntos(g,-RO,-RO,RO*2,RO*2,8,AZ.o0,(x,y)=>(Math.hypot(x,y)/RO-.66)*2.5);puntos(g,-RO,-RO,RO*2,RO*.9,8,'#000000',(x,y)=>(-RO*.42-y)/60);g.restore();g.strokeStyle='#000';g.lineWidth=11;g.stroke(p)})},
  ()=>{pupila=capa(84,300,['#000000',AZ.o3],g=>{g.translate(42,150);g.fillStyle=AZ.o3;g.beginPath();g.ellipse(0,0,34,RO*.62,0,0,7);g.fill();g.fillStyle='#000';g.beginPath();g.moveTo(0,-RO*.96);g.bezierCurveTo(30,-RO*.3,30,RO*.3,0,RO*.96);g.bezierCurveTo(-30,RO*.3,-30,-RO*.3,0,-RO*.96);g.fill()});
   /* el párpado de arriba tapa siempre un poco del iris; encima van los dos brillos */
   parp=capa(640,360,['#000000','#17131f','#2b2538'],g=>{g.fillStyle='#000';g.beginPath();g.moveTo(CX-RO*1.3,CY-20);g.bezierCurveTo(CX-RO*.8,CY-RO*.92,CX+RO*.5,CY-RO*.98,CX+RO*1.25,CY-RO*.1);g.bezierCurveTo(CX+RO*1.05,CY-RO*.9,CX+RO*.5,CY-RO*1.16,CX,CY-RO*1.16);g.bezierCurveTo(CX-RO*.6,CY-RO*1.16,CX-RO*1.1,CY-RO*.8,CX-RO*1.3,CY-20);g.fill();for(let i=0;i<4;i++)tajo(g,1.02+i*.09,3.75+i*.06,5.95-i*.07,9-i,i%2?'#17131f':'#2b2538',1.1,.92+i*.02)})},
  ()=>{const d=SHIPS[2],s=raster(...tamNave(d),shipP({canon:2,torretas:1,motor:2,escudo:0,blindaje:1,garfio:1},d,undefined,null)),[c,g]=cv2(s.height,s.width);g.translate(s.height,0);g.rotate(Math.PI/2);g.drawImage(s,0,0);nave=filoT(filoT(c,'#ffffff',2),'#000000',3);listo=true}];
 function empezar(){if(empezado)return;empezado=true;let i=0;const paso=()=>{try{PASOS[i++]()}catch(e){console.error(e);return}if(i<PASOS.length)setTimeout(paso,0)};paso()}
 if(typeof addEventListener==='function')addEventListener('pointermove',e=>{mx=e.clientX/innerWidth-.68;my=e.clientY/innerHeight-.49},{passive:true});
 /* estela de dos toberas: lengüetas planas de tinta que tiemblan */
 function estela(g,x,y,l,a,t){for(const[k,c]of[[0,'#000000'],[1,'#ffb52e'],[2,'#ffe35a'],[3,'#ffffff']]){const w=k?a*(1.3-k*.32):a+1.6,L=(k?l*(1.3-k*.3):l+5)*(1+.16*Math.sin(t*31+k*2));g.fillStyle=c;g.beginPath();g.moveTo(x+2,y-w);g.quadraticCurveTo(x-L*.5,y-w*.8,x-L,y);g.quadraticCurveTo(x-L*.5,y+w*.8,x+2,y+w);g.fill()}}
 /* cierre del párpado: 0 abierto, 1 cerrado. Parpadea despacio, y de vez en cuando dos veces */
 const cierre=t=>{const p=t%9.4,q=(a,d)=>p>a&&p<a+d?Math.sin((p-a)/d*Math.PI):0;return Math.max(q(6.2,.62),(t/9.4|0)%3===1?q(7,.5):0)};
 /* dibuja la portada (640 × 360); mientras se pintan las capas, negro */
 function dibuja(g,t,sinNave){g.fillStyle='#000';g.fillRect(0,0,640,360);if(!listo)return true;const dt=Math.min(.1,Math.max(0,t-tA));tA=t;
  const vx=mx*26+Math.sin(t*.31)*5,vy=my*16+Math.sin(t*.23+1)*3;ox+=(Math.max(-17,Math.min(17,vx))-ox)*Math.min(1,dt*3);oy+=(Math.max(-9,Math.min(9,vy))-oy)*Math.min(1,dt*3);
  g.drawImage(piel,0,0);const c=RO+8;g.save();g.beginPath();g.arc(CX,CY,RO-3,0,7);g.save();g.drawImage(iris,CX-c+ox*.35,CY-c+oy*.35);g.clip();
  const an=1+.1*Math.sin(t*.9)+.05*Math.sin(t*2.3);g.drawImage(pupila,CX+ox-42*an,CY+oy-150,84*an,300);
  g.fillStyle='#fff';g.beginPath();g.ellipse(CX-62+ox*.5,CY-74+oy*.5,26,12,-.7,0,7);g.fill();g.beginPath();g.ellipse(CX-92+ox*.5,CY-34+oy*.5,7,4,-.9,0,7);g.fill();g.restore();g.restore();
  const k=fijo!=null?fijo:OPC.calma?0:cierre(t);if(k>.01){const y1=CY-RO*1.05+RO*1.55*k,y2=CY+RO*1.1-RO*.62*k;g.save();g.beginPath();g.arc(CX,CY,RO+7,0,7);g.clip();
   for(const[s,y,q]of[[-1,y1,RO*.5*(1-k*1.3)],[1,y2,RO*.34*(1-k*.6)]]){g.fillStyle='#000';g.beginPath();g.moveTo(CX-RO*1.3,y);g.quadraticCurveTo(CX,y-s*-1*q,CX+RO*1.3,y);g.lineTo(CX+RO*1.3,CY+s*RO*1.4);g.lineTo(CX-RO*1.3,CY+s*RO*1.4);g.fill();g.strokeStyle='#2b2538';g.lineWidth=5;g.beginPath();g.moveTo(CX-RO*1.3,y+s*9);g.quadraticCurveTo(CX,y+s*9+s*q,CX+RO*1.3,y+s*9);g.stroke()}g.restore()}
  g.drawImage(parp,0,0);
  if(sinNave)return true;const x=404+Math.sin(t*.4)*9,y=264+Math.sin(t*.7)*4,e=.62;g.save();g.translate(x,y);g.rotate(-.08+Math.sin(t*.55)*.025);for(const q of[-4,4])estela(g,-nave.width*e/2+7,q,56,3.4,t+q);g.drawImage(nave,-nave.width*e/2,-nave.height*e/2,nave.width*e,nave.height*e);g.restore();return true}
 return{empezar,dibuja,parpado:v=>{fijo=v},get nave(){return nave},get listo(){return listo}}})();
if(typeof document!=='undefined'&&typeof setTimeout==='function')setTimeout(()=>{try{TITULO.empezar()}catch(e){}},60);
