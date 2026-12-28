/* La Sombra del Leviatán: las portadas para CrazyGames, dibujadas con los mismos vectores del juego pero en grande.
   Uso: node herramientas/crazygames/portadas.js carpeta [idea,idea…]     ideas: ojo, abordaje, huida
   Lo que piden: los tres tamaños de abajo, sin bordes ni más texto que el título. Va en inglés, que es el idioma del portal */
const path=require('path'),fs=require('fs');const{chromium}=require('playwright');const SAL=path.resolve(process.argv[2]||'portadas'),IDEAS=(process.argv[3]||'ojo,abordaje,huida').split(',');
const FORMATOS={horizontal:[1920,1080],vertical:[800,1200],cuadrada:[800,800]};
const enPagina=async([idea,nom,L,A,TIT])=>{
 await document.fonts.load('100px "Jersey 10"');const c=document.createElement('canvas');c.width=L;c.height=A;const g=c.getContext('2d');g.imageSmoothingEnabled=false;g.lineJoin='round';g.lineCap='round';
 const N='#050409',hor=L>A*1.2,u=Math.sqrt(L*A)/1440;/* u: 1 en la horizontal */
 const rnd=(s=>()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296})(7);
 /* un personaje en grande: las piezas crecen y se pasan a tinta a esa escala, sin píxeles gordos. k: píxeles por unidad */
 const figura=(P,w,h,k,filo=7)=>{const e=k/3,m=14,Q=SC(T(P,m,m),e),s=raster(Math.ceil((w+2*m)*e),Math.ceil((h+2*m)*e),Q);const f=document.createElement('canvas');f.width=s.width*(s._r||1);f.height=s.height*(s._r||1);_di.call(f.getContext('2d'),s,0,0);return filoGordo(f,filo)};
 const silueta=(s,col)=>{const q=document.createElement('canvas');q.width=s.width;q.height=s.height;const x=q.getContext('2d');x.drawImage(s,0,0);x.globalCompositeOperation='source-in';x.fillStyle=col;x.fillRect(0,0,q.width,q.height);return q};
 const filoGordo=(s,n)=>{if(!n)return s;const q=document.createElement('canvas');q.width=s.width+n*4;q.height=s.height+n*4;const x=q.getContext('2d'),b=silueta(s,'#ffffff'),nn=silueta(s,N);for(const[im,r]of[[nn,n*1.9],[b,n]])for(let a=0;a<28;a++)x.drawImage(im,n*2+Math.cos(a/28*6.2832)*r,n*2+Math.sin(a/28*6.2832)*r);x.drawImage(s,n*2,n*2);return q};
 const pon=(s,x,y,o={})=>{g.save();g.translate(x,y);if(o.gira)g.rotate(o.gira);if(o.vuelta)g.scale(-1,1);g.drawImage(s,-s.width*(o.ax??.5),-s.height*(o.ay??.5));g.restore()};
 const cap=(id,pose,k,o={})=>{let P=capArte2(id,0,o.uni,o.som);if(typeof pose==='number')P=andaT(CORRE,P,pose,1);else if(pose)P=poseaT(P,pose);return figura(P,CW2,CH2,k,o.filo)};
 const ene=(k0,pose,k,o={})=>{const[w,h,fn]=REG_ARTE[k0];let P=fn(0);if(typeof pose==='number')P=andaT(o.anda||CORRE,P,pose,h/CH2);else if(pose)P=poseaT(P,pose);return figura(P,w,h,k,o.filo)};
 const nave=(id,k,o={})=>{const d=SHIPS.find(s=>s.id===id),P=shipP({canon:3,torretas:2,motor:3,escudo:0,blindaje:2,garfio:1},d,undefined,null),[w,h]=tamNave(d);const s=figura(SC(P,1),w,h,k,0);const q=document.createElement('canvas');q.width=s.height;q.height=s.width;const x=q.getContext('2d');x.translate(s.height,0);x.rotate(Math.PI/2);x.drawImage(s,0,0);return filoGordo(q,o.filo??6)};
 /* fondos */
 const trama=(x0,y0,w,h,p,col,f)=>{g.fillStyle=col;let j=0;for(let y=y0;y<y0+h+p;y+=p/2,j++)for(let x=x0+(j&1?p/2:0);x<x0+w+p;x+=p){const v=Math.max(0,Math.min(1,f(x,y)));if(v<.05)continue;g.beginPath();g.arc(x,y,p*.52*Math.sqrt(v),0,6.284);g.fill()}};
 const rayos=(cx,cy,n,c1,c2,giro=0)=>{g.fillStyle=c1;g.fillRect(0,0,L,A);g.fillStyle=c2;const D=L+A;for(let i=0;i<n;i++){const a=i/n*6.2832+giro+(rnd()-.5)*.05,w=3.1416/n*(.8+rnd()*.45);g.beginPath();g.moveTo(cx,cy);g.lineTo(cx+Math.cos(a-w/2)*D,cy+Math.sin(a-w/2)*D);g.lineTo(cx+Math.cos(a+w/2)*D,cy+Math.sin(a+w/2)*D);g.fill()}};
 const estrella=(cx,cy,r,n,cols,giro=0)=>{const F=Array.from({length:n*2},(_,i)=>i%2?.52+rnd()*.12:.8+rnd()*.3);cols.forEach(([k,co])=>{g.fillStyle=co;g.beginPath();F.forEach((f,i)=>{const a=(i+giro)/(n*2)*6.2832;g.lineTo(cx+Math.cos(a)*r*k*f,cy+Math.sin(a)*r*k*f*.92)});g.closePath();g.fill()})};
 const cielo=(col,n)=>{g.fillStyle=col;g.fillRect(0,0,L,A);for(let i=0;i<n;i++){const x=rnd()*L,y=rnd()*A,z=rnd(),t=(z>.9?7+rnd()*7:1.5+z*2)*u*1.3;g.fillStyle=z>.7?'#7fe6ff':'#ffffff';if(z>.9){g.beginPath();for(let k=0;k<8;k++){const a=k*Math.PI/4,r=k%2?t*.24:t;g.lineTo(x+Math.cos(a)*r,y+Math.sin(a)*r)}g.fill()}else g.fillRect(x,y,t,t)}};
 const mancha=(cx,cy,rx,ry,col,p)=>trama(cx-rx,cy-ry,rx*2,ry*2,p,col,(x,y)=>{const d=Math.hypot((x-cx)/rx,(y-cy)/ry);return(1-d)*1.7+(ruidoR(x/90,y/90)-.5)*1.1});
 /* el ojo del leviatán, a cualquier tamaño */
 const ojo=(cx,cy,R0,o={})=>{const AZ=o.rojo?{o0:'#4a0a12',o1:'#a01624',o2:'#f0303a',o3:'#ffd0a0'}:{o0:'#0a3560',o1:'#0f5f9a',o2:'#1fa2e0',o3:'#7fe6ff'};g.save();
  for(let i=0;i<9;i++){const k=1.1+i*.1,co=i%3===1?'#2b2538':'#17131f';g.strokeStyle=co;g.lineWidth=R0*(.1-i*.006);for(const[a,b]of[[.25+rnd()*.4,1.5+rnd()*1.3],[2.3+rnd()*.3,3.5+rnd()*.5],[3.5+rnd()*.3,4.6+rnd()*.7],[4.9+rnd()*.2,5.9+rnd()*.3]]){g.beginPath();g.ellipse(cx,cy,R0*k*1.12,R0*k*.94,0,a,b);g.stroke()}}
  g.beginPath();g.arc(cx,cy,R0,0,7);g.fillStyle=AZ.o2;g.fill();g.save();g.clip();for(let i=0;i<64;i++){const a=i/64*6.283+h2r(i,3)*.05,l=R0*(.45+h2r(i,9)*.5),w=.018+h2r(i,5)*.03,q=i%3?1.05:.34,m=i%3?.55:1;g.fillStyle=i%3?AZ.o1:AZ.o3;g.beginPath();g.moveTo(cx+Math.cos(a-w)*R0*q,cy+Math.sin(a-w)*R0*q);g.lineTo(cx+Math.cos(a)*l*m,cy+Math.sin(a)*l*m);g.lineTo(cx+Math.cos(a+w)*R0*q,cy+Math.sin(a+w)*R0*q);g.fill()}
  trama(cx-R0,cy-R0,R0*2,R0*2,R0*.055,AZ.o0,(x,y)=>(Math.hypot(x-cx,y-cy)/R0-.66)*2.5);trama(cx-R0,cy-R0,R0*2,R0,R0*.055,'#000000',(x,y)=>(cy-R0*.42-y)/(R0*.4));
  const pu=o.pupila??1;g.fillStyle=AZ.o3;g.beginPath();g.ellipse(cx,cy,R0*.23*pu,R0*.64,0,0,7);g.fill();g.fillStyle='#000';g.beginPath();g.moveTo(cx,cy-R0*.97);g.bezierCurveTo(cx+R0*.2*pu,cy-R0*.3,cx+R0*.2*pu,cy+R0*.3,cx,cy+R0*.97);g.bezierCurveTo(cx-R0*.2*pu,cy+R0*.3,cx-R0*.2*pu,cy-R0*.3,cx,cy-R0*.97);g.fill();
  g.fillStyle='#fff';g.beginPath();g.ellipse(cx-R0*.42,cy-R0*.5,R0*.18,R0*.085,-.7,0,7);g.fill();g.beginPath();g.ellipse(cx-R0*.62,cy-R0*.24,R0*.05,R0*.028,-.9,0,7);g.fill();g.restore();g.lineWidth=R0*.075;g.strokeStyle='#000';g.beginPath();g.arc(cx,cy,R0,0,7);g.stroke();g.restore()};
 /* el rótulo del juego */
 const titulo=(x,y,t2,o={})=>{const t1=t2*.36;g.save();g.translate(x,y);g.rotate(o.giro??-.045);g.transform(1,0,-.1,1,0,0);g.textBaseline='alphabetic';const al=o.al||'left';g.textAlign=al;const linea=(t,px,yy,col,gr)=>{g.font=`${px}px "Jersey 10"`;if('letterSpacing'in g)g.letterSpacing=-.01*px+'px';g.lineWidth=gr;g.strokeStyle=N;g.strokeText(t,0,yy+px*.05);g.strokeText(t,0,yy);g.fillStyle=col;g.fillText(t,0,yy)};
  linea(TIT[1],t2,0,'#ffffff',t2*.15);linea(TIT[0],t1,-t2*.64,o.col||'#2fd6ff',t1*.3);g.restore()};
 const estela=(x,y,l,a,gi=0)=>{g.save();g.translate(x,y);g.rotate(gi);for(const[k,co]of[[0,'#000000'],[1,'#ff7a1e'],[2,'#ffd91a'],[3,'#ffffff']]){const w=k?a*(1.3-k*.32):a*1.3,le=k?l*(1.3-k*.3):l*1.08;g.fillStyle=co;g.beginPath();g.moveTo(4,-w);g.quadraticCurveTo(-le*.5,-w*1.1,-le,0);g.quadraticCurveTo(-le*.5,w*1.1,4,w);g.fill()}g.restore()};
 const laser=(x0,y0,x1,y1,col,w)=>{for(const[c2,k]of[[N,2.2],[col,1.4],['#ffffff',.6]]){g.strokeStyle=c2;g.lineWidth=w*k;g.beginPath();g.moveTo(x0,y0);g.lineTo(x1,y1);g.stroke()}};
 const I={
  /* 1 · el ojo mira a los dos capitanes */
  ojo(){const[cx,cy,R0]=hor?[L*.725,A*.46,A*.45]:L===A?[L*.5,A*.42,L*.44]:[L*.5,A*.38,L*.5];cielo('#000',90);ojo(cx,cy,R0,{pupila:1.1});
   const k=hor?17.5:L===A?11.8:14.2,n=cap('varo',{tr:-4,hom:-26,cod:-14,mun:-4,del:-14,pa:-12,pb:14},k),m=cap('nera',{tr:6,hom:-58,cod:-14,mun:30,del:26,pa:-22,pb:20},k*.94);
   if(hor){pon(m,L*.842,A*.68);pon(n,L*.618,A*.67);titulo(L*.028,A*.6,A*.332)}else if(L===A){pon(m,L*.74,A*.56);pon(n,L*.29,A*.56);titulo(L*.5,A*.935,L*.29,{al:'center'})}else{pon(m,L*.69,A*.57);pon(n,L*.275,A*.57);titulo(L*.5,A*.92,L*.32,{al:'center'})}},
  /* 2 · al abordaje: el capitán, en primer plano, y la refriega detrás */
  abordaje(){const cx=hor?L*.68:L*.5,cy=hor?A*.5:A*.42;rayos(cx,cy,26,'#ff5a1f','#ff7d2e',.1);trama(0,0,L,A,26*u,'#d23c1c',(x,y)=>(Math.hypot((x-cx)/L,(y-cy)/A)-.32)*2.2);estrella(cx,cy,(hor?A:L)*.72,13,[[1.07,N],[1,'#ffd91a'],[.72,'#fff6c8']],.4);
   const k=hor?23.5:L===A?17:21,a=cap('varo',{tr:8,cab:-2,hom:-12,cod:-6,mun:-2,del:-30,pa:-28,pb:26,dx:1},k,{filo:9}),b=cap('nera',POSES.tajo1,k*.66),z=ene('pir',{tr:-16,cab:-14,hom:-70,cod:-24,mun:10,del:-40,pa:-16,pb:8},k*.62),br=ene('bruto',{tr:10,hom:-90,cod:-16,mun:40,del:30,pa:-16,pb:18},k*.5);
   if(hor){pon(br,L*.9,A*.36,{vuelta:1});pon(b,L*.435,A*.79);pon(z,L*.9,A*.8,{vuelta:1});pon(a,L*.675,A*.62);titulo(L*.028,A*.47,A*.375,{col:'#ffd91a'})}
   else if(L===A){pon(br,L*.83,A*.27,{vuelta:1});pon(b,L*.17,A*.4);pon(a,L*.48,A*.47);titulo(L*.5,A*.945,L*.29,{al:'center',col:'#ffd91a'})}else{pon(br,L*.8,A*.24,{vuelta:1});pon(b,L*.2,A*.3);pon(a,L*.47,A*.49);titulo(L*.5,A*.925,L*.32,{al:'center',col:'#ffd91a'})}},
  /* 3 · la huida: la nave con los cazas detrás, y el ojo de fondo */
  huida(){cielo('#07040f',120);const cx=hor?L*.75:L*.6,cy=hor?A*.42:A*.36,R0=hor?A*.46:L*.5;mancha(L*.15,A*.85,L*.5,A*.5,'#3a1a6e',22*u);mancha(L*.9,A*.8,L*.4,A*.45,'#6a2a9e',22*u);ojo(cx,cy,R0,{pupila:.9});
   const k=hor?9.4:L===A?6.4:7.4,s=nave('bandera',k),gi=-.2,x=hor?L*.655:L*.55,y=hor?A*.69:L===A?A*.52:A*.5,en=(dx,dy)=>[x+Math.cos(gi)*dx-Math.sin(gi)*dy,y+Math.sin(gi)*dx+Math.cos(gi)*dy];for(const d of[-1,1])estela(...en(-s.width*.3,d*s.height*.115),s.width*.42,s.height*.075,gi);
   const cz=(px,py,kk,ga,q0='caza')=>{const[w,h,fn]=REG_ARTE[q0],q=figura(fn(0),w,h,kk,0),r=document.createElement('canvas');r.width=q.height;r.height=q.width;const X=r.getContext('2d');X.translate(0,q.width);X.rotate(-Math.PI/2);X.drawImage(q,0,0);const f=filoGordo(r,5);estela(px-f.width*.3,py,f.width*.9,f.height*.09,ga);pon(f,px,py,{gira:ga})};
   for(const[a,b,c2,d]of hor?[[.13,.9,.6,.83],[.2,.67,.62,.6]]:[[.02,.72,.5,.6],[.05,.4,.5,.4]])laser(L*a,A*b,L*c2,A*d,'#ff3b30',7*u);pon(s,x,y,{gira:gi});
   if(hor){cz(L*.115,A*.87,k*.62,-.16);cz(L*.33,A*.74,k*.46,-.2,'caza2')}else{cz(L*.13,A*(L===A?.66:.66),k*.55,-.2)}
   titulo(hor?L*.03:L*.5,hor?A*.5:A*(L===A?.94:.925),hor?A*.345:L*(L===A?.29:.32),{al:hor?'left':'center'})}};
 I[idea]();return c.toDataURL('image/png')};
(async()=>{fs.mkdirSync(SAL,{recursive:true});const b=await chromium.launch(),p=await b.newPage();p.on('pageerror',e=>console.log('ERR',e.message));await p.goto('file://'+path.resolve(__dirname,'../../juego/index.html').replace(/\\/g,'/'));await p.waitForFunction(()=>window.RESTO_LISTO&&document.querySelector('[data-a="nueva"]'));
 for(const i of IDEAS)for(const[n,[l,a]]of Object.entries(FORMATOS)){const t=Date.now();try{const d=await p.evaluate(enPagina,[i,n,l,a,['The Leviathan’s','Shadow']]);fs.writeFileSync(path.join(SAL,i+'-'+n+'.png'),Buffer.from(d.split(',')[1],'base64'));console.log(i,n,Date.now()-t,'ms')}catch(e){console.log(i,n,'FALLO',e.message.slice(0,300))}}
 await b.close()})()
