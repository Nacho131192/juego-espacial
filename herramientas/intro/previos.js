/* Deja hechos los dibujos y la música del arranque, para que abrir el juego no tenga que fabricarlos cada vez:
     juego/img/puerta.webp        el fondo de la puerta de entrada (el ojo cerrado de la portada)
     juego/img/intro-jefes.webp   los cinco jefes de las tiras de la intro, en fila
     juego/audio/intro.mp3        la banda sonora de la intro, sintetizada por js/intro.js
   Salen del propio juego: si cambian la portada, esos jefes o la música de la intro, hay que volver a pasarlo (una prueba avisa).
   Uso: node herramientas/intro/previos.js     (necesita playwright y ffmpeg) */
const fs=require('fs'),path=require('path'),{execFileSync}=require('child_process'),{chromium}=require('playwright'),J=path.join(__dirname,'..','..','juego');
require('../juntar.js').escribe();
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:1280,height:720}});await p.goto('file://'+J.replace(/\\/g,'/')+'/index.html?sinIntro');await p.waitForFunction(()=>window.RESTO_LISTO&&document.querySelector('[data-a="nueva"]'));
 const TMP=require('os').tmpdir(),guarda=(f,url)=>{const t=path.join(TMP,'leviatan-previo.png'),d=path.join(J,f);fs.writeFileSync(t,Buffer.from(url.split(',')[1],'base64'));execFileSync('ffmpeg',['-y','-loglevel','error','-i',t,'-c:v','libwebp','-lossless','1','-compression_level','6','-quality','100','-map_metadata','-1',d]);fs.unlinkSync(t);console.log(f,(fs.statSync(d).size/1024).toFixed(1)+' KB')};
 guarda('img/puerta.webp',await p.evaluate(async()=>{TITULO.empezar();while(!TITULO.listo)await new Promise(r=>setTimeout(r,20));const[c,g]=cv2(640,360);g.setTransform(R,0,0,R,0,0);TITULO.parpado(1);TITULO.dibuja(g,1,true);TITULO.parpado(null);
  /* a 1280×720 y con los cinco colores planos de la portada */
  const q=document.createElement('canvas');q.width=1280;q.height=720;const x=q.getContext('2d');x.drawImage(c,0,0,1280,720);const im=x.getImageData(0,0,1280,720),D=im.data,PA=[[0,0,0],[23,19,31],[43,37,56],[255,255,255],[127,230,255]];
  for(let i=0;i<D.length;i+=4){let m=1e9,k;for(const p of PA){const s=(D[i]-p[0])**2+(D[i+1]-p[1])**2+(D[i+2]-p[2])**2;if(s<m){m=s;k=p}}D[i]=k[0];D[i+1]=k[1];D[i+2]=k[2]}x.putImageData(im,0,0);return q.toDataURL('image/png')}));
 guarda('img/intro-jefes.webp',await p.evaluate(async()=>{const L=await INTRO.pintaJefes();const w=Math.ceil(Math.max(...L.map(c=>c.width)))*R,h=Math.ceil(Math.max(...L.map(c=>c.height)))*R,q=document.createElement('canvas');q.width=w*L.length;q.height=h;const x=q.getContext('2d');x.imageSmoothingEnabled=false;
  /* cada uno, centrado en su casilla y a su tamaño real (los lienzos del juego tienen R píxeles por punto) */
  L.forEach((c,i)=>{const a=Math.round(c.width*c._r),b=Math.round(c.height*c._r);x.drawImage(c,i*w+(w-a>>1),h-b>>1,a,b)});return q.toDataURL('image/png')}));
 const wav=path.join(TMP,'leviatan-intro.f32'),[l,r]=await p.evaluate(async()=>{const[l,r]=await INTRO.banda();let pk=0;for(let i=0;i<l.length;i++)pk=Math.max(pk,Math.abs(l[i]),Math.abs(r[i]));const a=c=>{const u=new Uint8Array(Float32Array.from(c,v=>v*.89/pk).buffer);let s='';for(let i=0;i<u.length;i+=32768)s+=String.fromCharCode.apply(null,u.subarray(i,i+32768));return btoa(s)};return[a(l),a(r)]});await b.close();
 const L=Buffer.from(l,'base64'),Q=Buffer.from(r,'base64'),o=Buffer.alloc(L.length*2);for(let i=0;i<L.length;i+=4){L.copy(o,i*2,i,i+4);Q.copy(o,i*2+4,i,i+4)}fs.writeFileSync(wav,o);
 execFileSync('ffmpeg',['-y','-loglevel','error','-f','f32le','-ar','48000','-ac','2','-i',wav,'-c:a','libmp3lame','-b:a','128k','-map_metadata','-1',path.join(J,'audio','intro.mp3')]);fs.unlinkSync(wav);console.log('audio/intro.mp3',(fs.statSync(path.join(J,'audio','intro.mp3')).size/1024|0)+' KB')})().catch(e=>{console.error(e);process.exit(1)});
