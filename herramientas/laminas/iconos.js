/* Dibuja los iconos de la aplicación (juego/iconos/): la Carta del Vacío delante de la silueta del leviatán, a 64 puntos y ampliada
   sin suavizar. node herramientas/laminas/iconos.js [carpeta]. Usa Playwright. */
const{chromium}=require('playwright'),fs=require('fs'),path=require('path');
const RAIZ=path.join(__dirname,'..','..'),SAL=process.argv[2]||path.join(RAIZ,'juego','iconos');
(async()=>{fs.mkdirSync(SAL,{recursive:true});const b=await chromium.launch(),p=await b.newPage();p.on('pageerror',e=>console.error(e.message));
await p.goto('file://'+path.join(RAIZ,'juego','index.html'));await p.waitForFunction(()=>window.CINE&&CINE.gema);
const dibuja=(tam,adapt)=>p.evaluate(([tam,adapt])=>{const N=64,c=document.createElement('canvas');c.width=c.height=N;const g=c.getContext('2d',{willReadFrequently:true}),k=adapt?.78:1,cx=32,cy=32;
 /* cielo tramado: azul noche con una nebulosa detrás del cristal */
 const pon=(x,y,col)=>{g.fillStyle=col;g.fillRect(x,y,1,1)},rp=['#05070f','#0a1024','#121a3c','#1c2a5c','#2a4480'];
 for(let y=0;y<N;y++)for(let x=0;x<N;x++){const d=Math.hypot(x-cx,(y-cy)*1.05)/(40*k)+Math.sin(x*.21+y*.13)*.07+Math.sin(x*.09-y*.23)*.07,v=Math.max(0,Math.min(3.99,(1-d)*4.6)),i=v|0;pon(x,y,rp[(v-i)*16>BY[((y&3)<<2)|(x&3)]?i+1:i])}
 for(const[x,y,s]of[[9,11,1],[53,8,1],[57,26,0],[6,30,0],[14,20,0],[49,17,0],[22,6,0],[41,5,0],[59,14,0],[4,17,0]]){pon(x,y,'#ffffff');if(s)for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]])pon(x+a,y+b,'#7a90c8')}
 /* el leviatán, abajo, de lado a lado */
 const S=(x,y)=>[32+(x-32)*k,34+(y-34)*k];g.fillStyle='#060a16';const cuerpo=x=>{const u=(x-29)/31;return Math.abs(u)>1?0:9.5*Math.pow(1-u*u,.6)*(u>0?1:1-.25*u*u)};
 for(let x=0;x<N;x++){const X=(x-32)/k+32,h=cuerpo(X)*k,y0=34+(48-34)*k+Math.sin(X*.12)*1.2;for(let y=Math.round(y0-h*.8);y<y0+h*.62;y++)pon(x,y,'#070b18');if(h>1)pon(x,Math.round(y0-h*.8),X%5<4?'#3f62a8':'#28407a')}
 for(const[a,b,q,r]of[[2,44,-3,37],[2,48,-3,56]]){const[x0,y0]=S(a,b),[x1,y1]=S(q,r);for(let i=0;i<=12;i++){const X=x0+(x1-x0)*i/12,Y=y0+(y1-y0)*i/12;g.fillStyle='#070b18';g.fillRect(X|0,Y|0,2,2)}}
 const[ox,oy]=S(51,46);pon(ox|0,oy|0,'#9fe8ff');
 /* el cristal: lo dibuja el mismo código de la película, a tamaño de icono, y se le quita el suavizado */
 const q=document.createElement('canvas');q.width=q.height=N;const x=q.getContext('2d');CINE.gema(x,cx,cy-4*k,15.4*k,.55,{grietas:0,rojaOn:1});const I=x.getImageData(0,0,N,N),d=I.data,O=new Uint8ClampedArray(d),A=(i,j)=>i<0||j<0||i>=N||j>=N?0:O[(j*N+i)*4+3]>110;
 const hl=g.createRadialGradient(cx,cy-3,4,cx,cy-3,26*k);hl.addColorStop(0,'rgba(140,235,255,.5)');hl.addColorStop(1,'rgba(140,235,255,0)');g.globalCompositeOperation='lighter';g.fillStyle=hl;g.fillRect(0,0,N,N);g.globalCompositeOperation='source-over';
 for(let j=0;j<N;j++)for(let i=0;i<N;i++){if(!A(i,j))continue;const n=(j*N+i)*4,bo=!A(i-1,j)||!A(i+1,j)||!A(i,j-1)||!A(i,j+1),li=!bo&&(!A(i-2,j)||!A(i,j-2)),b=((i-cx)+(j-cy)*.7)/(24*k)+((BY[((j&3)<<2)|(i&3)]+.5)/16-.5)*.7,m=b>.42?.78:b<-.4?1.14:1,f=v=>Math.min(255,Math.round(v*m/20)*20+(li?44:0));pon(i,j,bo?'#070a14':`rgb(${f(O[n])},${f(O[n+1])},${f(O[n+2])})`)}
 const s=document.createElement('canvas');s.width=s.height=tam;const z=s.getContext('2d');z.imageSmoothingEnabled=false;z.drawImage(c,0,0,tam,tam);return s.toDataURL('image/png')},[tam,adapt]);
for(const[n,t,a]of[['icono-192',192,0],['icono-512',512,0],['icono-adaptable-512',512,1]]){const u=await dibuja(t,a);fs.writeFileSync(path.join(SAL,n+'.png'),Buffer.from(u.split(',')[1],'base64'))}await b.close()})();
