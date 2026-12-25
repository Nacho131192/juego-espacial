/* La Sombra del Leviatán: la mesa de montaje del tráiler. Se ejecuta dentro del juego, así que dibuja con su misma tinta.
   Una pieza (partitura.js) es una lista de elementos con su principio y su fin; cuadro(t) pinta el instante t y nada más: es función del tiempo.
   Unidades: las del juego. 16:9 son 640 × 360; 9:16, 360 × 640; 4:5, 360 × 450; 1:1, 360 × 360. Siempre a 3 píxeles por unidad. */
const MESA=(()=>{
 const N='#050409',PLEX='"IBM Plex Sans Condensed",sans-serif',lim=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),sal=k=>1-Math.pow(1-lim(k),3),atras=k=>{k=lim(k);const c=1.9;return 1+(c+1)*Math.pow(k-1,3)+c*Math.pow(k-1,2)};
 let P=null,TOMA={},CACHE=new Map(),W0=640,H0=360,SIN=0;/* SIN: versión sin textos */
 const caja=p=>{let a=1e9,b=1e9,c=-1e9,d=-1e9;for(let i=0;i<p.length;i+=2){a=Math.min(a,p[i]);c=Math.max(c,p[i]);b=Math.min(b,p[i+1]);d=Math.max(d,p[i+1])}return[a,b,c-a,d-b]};
 /* ---------- tomas ---------- */
 async function datos(id){if(TOMA[id])return TOMA[id];const d=await(await fetch('/tomas/'+id+'.json')).json();d.id=id;d.cine=id.startsWith('c_');if(d.sitio){/* la cámara no persigue: acompaña. Media de medio segundo a cada lado */const n=d.sitio.length,A=d.sitio.map((s,i)=>s||[320,180,-1,-1,0]),m=(j,i)=>{let s=0,k=0;for(let q=Math.max(0,i-34);q<=Math.min(n-1,i+34);q++){const v=A[q][j];if(v>=0){s+=v;k++}}return k?s/k:-1};d.sig=A.map((_,i)=>[m(0,i),m(1,i),m(2,i),m(3,i)])}return TOMA[id]=d}
 async function foto(url){let q=CACHE.get(url);if(q){CACHE.delete(url);CACHE.set(url,q);return q}q=(async()=>createImageBitmap(await(await fetch(url)).blob()))();CACHE.set(url,q);if(CACHE.size>26){const[k,v]=CACHE.entries().next().value;CACHE.delete(k);v.then(b=>b.close()).catch(()=>{})}return q}
 /* qué fotograma de la toma toca: c.t0 dónde empieza, c.vel a qué velocidad, c.para segundo (del corte) en que se congela */
 const urlDe=(c,t)=>{if(c.foto)return'/tomas/'+c.foto+'.png';const d=TOMA[c.id];let u=t-c.a;if(c.para!=null)u=Math.min(u,c.para);const i=lim(Math.floor((c.t0+u*(c.vel||1))*d.fps+1e-4),0,d.n-1);c._i=i;return'/tomas/'+c.id+'/'+String(i).padStart(5,'0')+'.jpg'};
 const corteEn=(L,t)=>{let q=L[0];for(const c of L)if(t>=c.a-1e-6)q=c;return q};
 function pintaToma(g,c,bx,by,bw,bh,t){const im=c._im;if(!im)return;const d=c.foto?{}:TOMA[c.id],dur=c.b-c.a,k=lim((t-c.a)/dur),esc=im.width/im.height>bw/bh?bh/im.height:bw/im.width,z=(c.z0||1)+((c.z1??c.z0??1)-(c.z0||1))*(c.lin?k:sal(k)),vw=bw/(esc*z),vh=bh/(esc*z);
  let f=c.f||[.5,.5];if(c.f1)f=[f[0]+(c.f1[0]-f[0])*sal(k),f[1]+(c.f1[1]-f[1])*sal(k)];
  if(c.s&&d.sig){const q=d.sig[c._i]||d.sig[d.sig.length-1],pl=[q[0]/640,q[1]/360],je=q[2]>=0?[q[2]/640,q[3]/360]:pl,m=c.s==='pl'?0:c.s==='je'?1:.5;f=[pl[0]+(je[0]-pl[0])*m+(c.dx||0),pl[1]+(je[1]-pl[1])*m+(c.dy||0)]}
  const x=lim(f[0]*im.width-vw/2,0,im.width-vw),y=lim(f[1]*im.height-vh/2,0,im.height-vh);g.save();if(c.duo)g.filter='grayscale(1) contrast(2.6) brightness(1.35)';g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';if(c.esp){g.translate(bx*2+bw,0);g.scale(-1,1)}g.drawImage(im,x,y,vw,vh,bx,by,bw,bh);g.filter='none';if(c.duo){g.globalCompositeOperation='multiply';g.fillStyle=c.duo;g.fillRect(bx,by,bw,bh)}g.restore()}
 /* ---------- piezas ---------- */
 const DIB={
  /* viñeta: polígono, cortes dentro y entrada (i, d, a, b: de qué lado cae; z: de golpe) */
  v(g,t,e){const u=t-e.a,k=e.en==='no'?1:atras(u/.15),D=70,dx=e.en==='i'?-D:e.en==='d'?D:0,dy=e.en==='a'?-D:e.en==='b'?D:0,[bx,by,bw,bh]=caja(e.pol);g.save();g.translate(dx*(1-k),dy*(1-k));if(e.en==='z'){const q=1.25-.25*k;g.translate(bx+bw/2,by+bh/2);g.scale(q,q);g.translate(-bx-bw/2,-by-bh/2)}
   const c=corteEn(e.c,t);if(!e.lleno){figT(g,e.pol);g.lineJoin='miter';g.strokeStyle=N;g.lineWidth=9;g.stroke()}g.save();figT(g,e.pol);g.clip();if(c.dib)c.dib(g,[bx,by,bw,bh],t-c.a,c);else pintaToma(g,c,bx,by,bw,bh,t);if(c.velo){g.fillStyle=N;g.globalAlpha=c.velo;g.fillRect(bx,by,bw,bh);g.globalAlpha=1}g.restore();if(!e.lleno){figT(g,e.pol);g.strokeStyle=e.filo||'#f4ecd8';g.lineWidth=1.3;g.stroke()}g.restore()},
  /* rótulo grande sobre su losa de color */
  tit(g,t,e){if(SIN&&!e.fijo)return;const u=t-e.a+(e.ya?1:0),/* ya: puesto desde el primer cuadro */k=lim(u/.12),L=[].concat(e.txt),tam=e.tam,al=tam*.8,gi=e.giro??-.05;g.save();g.translate(e.x,e.y);g.rotate(gi);g.font=tam+'px "Jersey 10"';const an=Math.max(...L.map(l=>g.measureText(l).width)),x0=e.ali==='center'?-an/2:e.ali==='right'?-an:0;
   if(e.losa){const m=tam*.34,p=[x0-m,-tam*.72,x0+an+m*1.5,-tam*.78,x0+an+m,al*(L.length-1)+tam*.2,x0-m*1.4,al*(L.length-1)+tam*.26],s=sal(u/.11);g.save();g.beginPath();g.rect(x0-m*2,-tam*2,(an+m*4)*s,tam*2+al*L.length+tam);g.clip();figT(g,p.map((v,i)=>v+(i%2?tam*.07:tam*.07)));g.fillStyle=N;g.fill();losaT(g,p,e.losa);g.restore()}
   const q=1.7-.7*sal(k);g.globalAlpha=lim(k*4);L.forEach((l,i)=>tituloT(g,l,e.ali==='center'?0:x0,i*al,tam,{ali:e.ali==='center'?'center':'left',giro:0,e:q,borde:e.losa?0:tam*.13,som:e.som||N,col:e.col||'#ffffff'}));g.restore()},
  /* línea pequeña: banda negra con letra clara */
  lin(g,t,e){if(SIN&&!e.fijo)return;const s=sal((t-e.a)/.14);g.save();g.translate(e.x,e.y);g.rotate(e.giro??0);g.font=e.tam+'px "Jersey 10"';const an=g.measureText(e.txt).width,x0=e.ali==='center'?-an/2:e.ali==='right'?-an:0,m=e.tam*.5;g.beginPath();g.rect(x0-m*2,-e.tam*2,(an+m*4)*s,e.tam*4);g.clip();figT(g,[x0-m,-e.tam*.8,x0+an+m*1.3,-e.tam*.84,x0+an+m,e.tam*.32,x0-m*1.3,e.tam*.36]);g.fillStyle=e.fondo||N;g.fill();g.fillStyle=e.col||'#ffffff';g.textAlign='left';g.fillText(e.txt,x0,0);g.restore()},
  /* bocadillo (con nombre y pico) o cartela del narrador (narra). x, y: esquina de arriba a la izquierda, o el centro con ali:'center' */
  boc(g,t,e){if(SIN)return;const tam=e.tam||13.5,k=atras((t-e.a)/.16);g.save();g.font=(e.narra?'italic 500 ':'600 ')+tam+'px '+PLEX;const L=[];for(const parte of e.txt.split('\n')){let l='';for(const p of parte.split(' ')){const q=l?l+' '+p:p;if(l&&g.measureText(q).width>e.an){L.push(l);l=p}else l=q}L.push(l)}const w=Math.max(...L.map(l=>g.measureText(l).width))+tam*1.7,h=L.length*tam*1.22+tam*1.05,x=e.ali==='center'?e.x-w/2:e.ali==='right'?e.x-w:e.x,y=e.y,cx=x+w/2,cy=y+h/2;
   g.translate(cx,cy);g.scale(.72+.28*k,.72+.28*k);g.translate(-cx,-cy);g.globalAlpha=lim((t-e.a)/.05);g.lineJoin='round';const cuerpo=()=>{g.beginPath();if(e.narra)g.rect(x,y,w,h);else if(e.radio){/* voz por la radio: borde en dientes */const n=Math.round((w+h)/7),R=[];for(let i=0;i<n*2;i++){const a=i/(n*2)*6.2832,ca=Math.cos(a),sa=Math.sin(a),q=Math.pow(Math.pow(Math.abs(ca),3.2)+Math.pow(Math.abs(sa),3.2),-1/3.2)*(i%2?1:1.055);R.push(cx+ca*q*w/2,cy+sa*q*h/2)}R.forEach((v,i)=>{if(!(i%2))g[i?'lineTo':'moveTo'](v,R[i+1])});g.closePath()}else g.roundRect(x,y,w,h,Math.min(h/2,tam*1.15))};
   const pico=()=>{if(!e.cola)return;const[px,py]=e.cola,ab=py>cy,ax=lim(px,x+tam*1.6,x+w-tam*1.6),yy=ab?y+h-2:y+2;g.beginPath();g.moveTo(ax-tam*.5,yy);g.lineTo(ax+(px-ax)*.5,yy+(py-yy)*.62);g.lineTo(ax+tam*.5,yy)};
   g.fillStyle=e.narra?'#f4ecd2':'#ffffff';g.strokeStyle=N;g.lineWidth=5;cuerpo();g.stroke();pico();g.lineWidth=5;g.stroke();cuerpo();g.fill();pico();g.fill();
   g.fillStyle='#000000';g.textAlign='center';g.textBaseline='alphabetic';L.forEach((l,i)=>g.fillText(l,cx,y+tam*1.32+i*tam*1.22));
   if(e.nom){g.font=tam*.95+'px "Jersey 10"';const nw=g.measureText(e.nom).width+tam*1.1,nx=x+tam*.7,ny=y-tam*.75;figT(g,[nx,ny,nx+nw,ny,nx+nw-3,ny+tam*1.1,nx-3,ny+tam*1.1]);g.lineWidth=3;g.stroke();g.fillStyle=e.col||'#ff5a1f';g.fill();g.fillStyle='#000000';g.textAlign='left';g.fillText(e.nom,nx+tam*.4,ny+tam*.84)}g.restore()},
  /* onomatopeya */
  ono(g,t,e){if(SIN)return;const s=rotuloT(e.txt,e.tam),u=t-e.a,q=1.9-.9*atras(u/.14)+u*.06,sa=e.b-t<.08?lim((e.b-t)/.08):1;g.save();g.translate(e.x,e.y);g.rotate(e.giro??-.14);g.globalAlpha=lim(u/.04)*sa;g.drawImage(s,-s.width*q/2,-s.height*q/2,s.width*q,s.height*q);g.restore()},
  /* golpe de trama: en vez de un destello blanco, puntos del color que se encogen */
  trama(g,t,e){const k=1-lim((t-e.a)/(e.b-e.a)),p=e.p||26;g.fillStyle=e.col;g.beginPath();for(let j=-1;j<H0/p*2+2;j++)for(let i=-1;i<W0/p+2;i++){const x=i*p+(j&1?p/2:0),y=j*p/2,r=p*.62*k*(e.x!=null?lim(1.35-Math.hypot(x-e.x,y-e.y)/(W0*.8)):1);if(r>.4){g.moveTo(x+r,y);g.arc(x,y,r,0,6.2832)}}g.fill()},
  /* rayas de acción en los bordes */
  rayas(g,t,e){const paso=(t*12|0)*7;rayasT(g,e.x??W0/2,e.y??H0/2,e.n||44,e.r||Math.min(W0,H0)*.62,Math.hypot(W0,H0),e.col||N,31+paso,0,e.gr||1.3)},
  /* mancha de tinta que cruza la página. k de 0 a 1 tapa; de 1 a 2 destapa */
  tinta(g,t,e){const m=(e.b-e.a)/2,k=(t-e.a)/m,A=W0+190,f=(x0,x1)=>{figT(g,[x0,-12,x1,-12,x1-150,H0+12,x0-150,H0+12]);g.fillStyle=N;g.fill();g.fillStyle=e.col||acentoDe()[0];figT(g,[x1,-12,x1+9,-12,x1-141,H0+12,x1-150,H0+12]);g.fill()};k<1?f(-200,A*sal(k)):f(-20+A*Math.pow(k-1,2),A+200)},
  negro(g,t,e){g.save();g.globalAlpha=(e.al??1)*(e.fun?lim((t-e.a)/e.fun):1);g.fillStyle=N;g.fillRect(-20,-20,W0+40,H0+40);g.restore()},
  f(g,t,e){if(SIN&&e.txt)return;e.f(g,t-e.a,t,e)}};
 async function prepara(id,sin){SIN=sin?1:0;P=PIEZAS[id]();W0=P.W/3;H0=P.H/3;const ids=new Set();for(const e of P.E)for(const c of e.c||[])if(c.id)ids.add(c.id);await Promise.all([...ids].map(datos));await Promise.all(['40px "Jersey 10"','600 20px '+PLEX,'italic 500 20px '+PLEX,'italic 400 20px '+PLEX].map(f=>document.fonts.load(f,'Añá¡')));if(typeof TITULO!=='undefined'){for(let i=0;i<200&&!TITULO.listo;i++)await new Promise(r=>setTimeout(r,50))}return{W:P.W,H:P.H,dur:P.dur,n:Math.round(P.dur*60)}}
 async function cuadro(g,t){t+=1e-4;const act=P.E.filter(e=>t>=e.a&&t<e.b);await Promise.all(act.filter(e=>e.t==='v').map(async e=>{const c=corteEn(e.c,t);if(c.id||c.foto)c._im=await foto(urlDe(c,t))}));
  g.setTransform(3,0,0,3,0,0);g.globalAlpha=1;g.globalCompositeOperation='source-over';g.filter='none';g.fillStyle=N;g.fillRect(0,0,W0,H0);
  /* la página tiembla en los golpes, cada vez menos */
  let sx=0,sy=0;for(const[a,f]of P.golpes||[]){const u=t-a;if(u>=0&&u<.3){const q=(1-u/.3)*f;sx+=Math.sin(u*95)*q;sy+=Math.cos(u*78)*q*.8}}
  for(const e of act){g.save();if(!e.quieto)g.translate(sx,sy);DIB[e.t](g,t,e);g.restore()}}
 return{prepara,cuadro,datos,get P(){return P},caja,lim,sal,atras,get W0(){return W0},get H0(){return H0}}})();
