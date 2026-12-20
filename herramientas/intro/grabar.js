/* Graba la intro (herramientas/intro/intro.html) a vídeo, cuadro a cuadro, sin perder ni duplicar ninguno.
   node herramientas/intro/grabar.js fotos 0.8 3 5.6 …   imágenes sueltas en salida/fotos (para revisar)
   node herramientas/intro/grabar.js hoja                 una hoja con 36 instantes repartidos
   node herramientas/intro/grabar.js audio                solo la banda sonora (salida/banda.wav)
   node herramientas/intro/grabar.js video                todo: 1080p a 60 fps y la copia en 4K
   Necesita Playwright (npm install) y ffmpeg en el PATH. */
const http=require('http'),fs=require('fs'),path=require('path'),{spawn,spawnSync}=require('child_process');
const{chromium}=require('playwright');
const RAIZ=path.resolve(__dirname,'../..'),SAL=path.join(__dirname,'salida'),FPS=60;
const TIPOS={'.html':'text/html','.js':'text/javascript','.css':'text/css','.woff2':'font/woff2','.png':'image/png','.mp3':'audio/mpeg','.json':'application/json'};

function servidor(){return new Promise(ok=>{const s=http.createServer((q,r)=>{const u=decodeURIComponent(q.url.split('?')[0]),p=path.join(RAIZ,u);
  if(!p.startsWith(RAIZ)||!fs.existsSync(p)||fs.statSync(p).isDirectory()){r.writeHead(404);r.end();return}
  r.writeHead(200,{'Content-Type':TIPOS[path.extname(p)]||'application/octet-stream'});fs.createReadStream(p).pipe(r)});s.listen(0,'127.0.0.1',()=>ok(s))})}

async function abrir(){const s=await servidor(),b=await chromium.launch(),pg=await b.newPage({viewport:{width:1920,height:1080}});
 const errores=[];pg.on('pageerror',e=>errores.push(e.message));pg.on('console',m=>{if(m.type()==='error')errores.push(m.text())});
 await pg.goto(`http://127.0.0.1:${s.address().port}/herramientas/intro/intro.html?grabar=1`);
 await pg.waitForFunction(()=>window.INTRO&&window.INTRO.listo,null,{timeout:60000});await pg.evaluate(()=>window.INTRO.listo);
 return{s,b,pg,errores}}
const foto=(pg,t)=>pg.evaluate(t=>{INTRO.renderAt(t);return document.getElementById('intro').toDataURL('image/png').split(',')[1]},t);

async function principal(){const modo=process.argv[2]||'fotos';fs.mkdirSync(SAL,{recursive:true});
 if(modo==='audio'||modo==='video'){await audio()}
 if(modo==='audio')return;
 const{s,b,pg,errores}=await abrir();
 try{
  if(modo==='fotos'){const dir=path.join(SAL,'fotos');fs.mkdirSync(dir,{recursive:true});
   for(const a of process.argv.slice(3)){const t=+a,n=path.join(dir,'t'+t.toFixed(2).padStart(5,'0')+'.png');fs.writeFileSync(n,Buffer.from(await foto(pg,t),'base64'));console.log(n)}}
  if(modo==='hoja'){const dir=path.join(SAL,'hoja');fs.rmSync(dir,{recursive:true,force:true});fs.mkdirSync(dir,{recursive:true});const N=+(process.argv[3]||36),dur=await pg.evaluate(()=>INTRO.DUR);
   for(let k=0;k<N;k++){const t=(k+.5)*dur/N;fs.writeFileSync(path.join(dir,String(k).padStart(3,'0')+'.png'),Buffer.from(await foto(pg,t),'base64'))}
   spawnSync('ffmpeg',['-y','-loglevel','error','-i',path.join(dir,'%03d.png'),'-vf','scale=480:270:flags=area,tile=6x'+Math.ceil(N/6),path.join(SAL,'hoja.png')]);console.log(path.join(SAL,'hoja.png'))}
  if(modo==='video'){const dur=await pg.evaluate(()=>INTRO.DUR),N=Math.round(dur*FPS),mudo=path.join(SAL,'imagen-1080p60.mkv');
   /* la imagen sin pérdida: cada cuadro, tal cual */
   const ff=spawn('ffmpeg',['-y','-loglevel','error','-f','image2pipe','-framerate',String(FPS),'-c:v','png','-i','-','-c:v','ffv1','-level','3','-pix_fmt','bgr0',mudo],{stdio:['pipe','inherit','inherit']});
   const t0=Date.now();for(let k=0;k<N;k++){const buf=Buffer.from(await foto(pg,k/FPS),'base64');if(!ff.stdin.write(buf))await new Promise(r=>ff.stdin.once('drain',r));if(k%60===0)process.stdout.write(`\r${k}/${N} cuadros · ${((Date.now()-t0)/1000).toFixed(0)} s`)}
   ff.stdin.end();await new Promise(r=>ff.on('close',r));console.log(`\rcuadros: ${N} en ${((Date.now()-t0)/1000).toFixed(0)} s`);
   monta(mudo)}
  if(errores.length)console.log('ERRORES EN LA PÁGINA:\n'+[...new Set(errores)].join('\n'))}
 finally{await b.close();s.close()}}

/* la banda sonora: se sintetiza en la página y se iguala a -16 LUFS con pico real de -1,5 dB */
async function audio(){const{s,b,pg,errores}=await abrir();
 try{const d=await pg.evaluate(async()=>{const[l,r]=await INTRO.banda(),n=l.length,i16=new Int16Array(n*2);let pk=0;for(let i=0;i<n;i++)pk=Math.max(pk,Math.abs(l[i]),Math.abs(r[i]));const g=pk>0?.89/pk:1;
   for(let i=0;i<n;i++){i16[i*2]=Math.max(-1,Math.min(1,l[i]*g))*32767;i16[i*2+1]=Math.max(-1,Math.min(1,r[i]*g))*32767}
   let s2='';const u8=new Uint8Array(i16.buffer);for(let i=0;i<u8.length;i+=0x8000)s2+=String.fromCharCode.apply(null,u8.subarray(i,i+0x8000));return{b64:btoa(s2),n,pk}});
  const pcm=Buffer.from(d.b64,'base64'),cab=Buffer.alloc(44);cab.write('RIFF',0);cab.writeUInt32LE(36+pcm.length,4);cab.write('WAVEfmt ',8);cab.writeUInt32LE(16,16);cab.writeUInt16LE(1,20);cab.writeUInt16LE(2,22);
  cab.writeUInt32LE(48000,24);cab.writeUInt32LE(48000*4,28);cab.writeUInt16LE(4,32);cab.writeUInt16LE(16,34);cab.write('data',36);cab.writeUInt32LE(pcm.length,40);
  const crudo=path.join(SAL,'banda-cruda.wav');fs.writeFileSync(crudo,Buffer.concat([cab,pcm]));
  /* dos pasadas de loudnorm */
  const m=spawnSync('ffmpeg',['-hide_banner','-i',crudo,'-af','loudnorm=I=-16:TP=-1.5:LRA=14:print_format=json','-f','null','-'],{encoding:'utf8'}).stderr,j=JSON.parse(m.slice(m.lastIndexOf('{'),m.lastIndexOf('}')+1));
  spawnSync('ffmpeg',['-y','-loglevel','error','-i',crudo,'-af',`loudnorm=I=-16:TP=-1.5:LRA=14:measured_I=${j.input_i}:measured_TP=${j.input_tp}:measured_LRA=${j.input_lra}:measured_thresh=${j.input_thresh}:offset=${j.target_offset}:linear=true,aresample=48000`,'-ar','48000',path.join(SAL,'banda.wav')]);
  console.log(`banda: medida ${j.input_i} LUFS, pico ${j.input_tp} dBTP → -16 LUFS`);if(errores.length)console.log('ERRORES:\n'+errores.join('\n'))}
 finally{await b.close();s.close()}}

function monta(mudo){const wav=path.join(SAL,'banda.wav'),o1=path.join(SAL,'SOMBRA_LEVIATAN_intro_1080p60.mp4'),o4=path.join(SAL,'SOMBRA_LEVIATAN_intro_2160p60.mp4');
 const comun=['-c:a','aac','-b:a','320k','-ar','48000','-movflags','+faststart','-shortest'];
 spawnSync('ffmpeg',['-y','-loglevel','error','-i',mudo,'-i',wav,'-map','0:v','-map','1:a','-c:v','libx264','-preset','slow','-crf','12','-tune','animation','-pix_fmt','yuv420p','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709',...comun,o1],{stdio:'inherit'});
 /* 4K: cada punto se duplica, sin suavizar. A esta resolución el color submuestreado cae justo en un punto de 1080p y no mancha */
 spawnSync('ffmpeg',['-y','-loglevel','error','-i',mudo,'-i',wav,'-map','0:v','-map','1:a','-vf','scale=3840:2160:flags=neighbor','-c:v','libx264','-preset','slow','-crf','14','-tune','animation','-pix_fmt','yuv420p','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709',...comun,o4],{stdio:'inherit'});
 console.log(o1+'\n'+o4)}

principal().catch(e=>{console.error(e);process.exit(1)});
