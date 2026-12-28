/* Monta la versión para CrazyGames: la carpeta y el zip que se suben a su portal de desarrolladores.
     node herramientas/crazygames/montar.js [carpeta]     (por defecto, entrega/crazygames, que no va a git)
   Sale del mismo código que la web. Lo que cambia dentro del juego está detrás de PORTAL (js/version.js y js/portal.js); aquí se quita lo que
   sobra (voces, instalación como aplicación, la dirección del servidor) y se sube la letra menuda al mínimo que piden.
   Qué piden, por qué y cómo se sube: docs/crazygames.md */
const fs=require('fs'),path=require('path'),zlib=require('zlib'),RAIZ=path.join(__dirname,'../..'),J=path.join(RAIZ,'juego');
const LIM={mb:20,archivos:1500};/* con más de 20 MB no se entra en la portada de los móviles */

/* ---------- la letra ----------
   Piden 11 px como mínimo con el juego a 800 × 450. Cada tamaño de la hoja pasa a ser «el de siempre, pero no menos de --lm», y --lm solo vale
   11 px (en letra.css) cuando el juego mide 780 o más de ancho: en los teléfonos pequeños la letra se queda como está, que es como caben las pantallas.
   Se cambia el valor en su sitio, sin reglas nuevas: así manda la misma regla que mandaba antes */
const TAM=String.raw`(?:max|min|clamp|calc)\((?:[^()]|\((?:[^()]|\([^()]*\))*\))*\)|[\d.]+(?:cqw|px)`;
/* Jersey 10, la letra de los rótulos, es más baja que la otra: con 11 px sus mayúsculas miden 6. Para que se lea igual necesita 13 (--lj) */
const DE_JERSEY=/"Jersey 10"|(?:^|[\s,}])(?:body\S*\s+)?(?:#ui )?\.hud\b/;
function letra(css){return css.replace(/([^{}]*)\{([^{}]*)\}/g,(r,sel,cuerpo)=>{const q=DE_JERSEY.test(sel+'{'+cuerpo)&&!/IBM Plex/.test(cuerpo)?'--lj':'--lm',m=v=>`max(${v},var(${q},0px))`;
  return sel+'{'+cuerpo.replace(new RegExp(`(font-size:\\s*)(${TAM})`,'g'),(_,a,v)=>a+m(v)).replace(new RegExp(`(font:[^;{}"]*?)(${TAM})((?:/[\\d.]+[a-z]*)?\\s+")`,'g'),(_,a,v,z)=>a+m(v)+z)+'}'})
  +fs.readFileSync(path.join(__dirname,'letra.css'),'utf8').replace(/\/\*[\s\S]*?\*\//g,'').split('\n').map(l=>l.trim()).filter(Boolean).join('\n')+'\n'}

/* cambia un trozo de texto que tiene que estar, y una sola vez */
const pon=(t,a,b,q)=>{const n=t.split(a).length-1;if(n!==1)throw new Error('crazygames: «'+q+'» sale '+n+' veces y tenía que salir una');return t.replace(a,()=>b)};
function portada(h){
 h=pon(h,'<meta name="viewport"','<script>window.EN_PORTAL="crazygames"</script>\n<meta name="viewport"','la cabecera');
 h=pon(h,'<link id="manif" rel="manifest" href="manifest.webmanifest">\n','','el manifiesto');
 h=pon(h,";document.getElementById('manif').href='manifest.'+IDI+'.webmanifest'",'','el manifiesto en inglés');
 h=h.replace(/<meta name="(?:mobile-web-app-capable|apple-mobile-web-app-[a-z-]+)"[^>]*>\n/g,'').replace(/<link rel="apple-touch-icon"[^>]*>\n/,'');
 return h}
/* fuera la dirección del servidor y su clave: en un portal no se llama a nadie */
const sinServidor=t=>t.replace(/url:'https:\/\/[a-z0-9]+\.supabase\.co',clave:'[^']*'/,"url:'',clave:''");

function lista(){const L={},dir=(d,no)=>{for(const f of fs.readdirSync(path.join(J,d),{withFileTypes:true})){const r=d+'/'+f.name;if(no&&no.test(r))continue;if(f.isDirectory())dir(r,no);else L[r]=fs.readFileSync(path.join(J,r))}};
 dir('dist',/\.tmp$/);dir('fuentes');dir('img',/ev_casino/);dir('audio',/^audio\/voces/);dir('iconos',/512/);
 L['index.html']=Buffer.from(portada(fs.readFileSync(path.join(J,'index.html'),'utf8').replace(/\r\n/g,'\n')));
 for(const k in L){if(/\.js$/.test(k))L[k]=Buffer.from(sinServidor(L[k].toString()));if(/estilo\.css$/.test(k))L[k]=Buffer.from(letra(L[k].toString()))}
 return L}
function revisa(L){const mal=[],n=Object.keys(L).length,mb=Object.values(L).reduce((a,b)=>a+b.length,0)/1048576;
 if(mb>LIM.mb)mal.push(`pesa ${mb.toFixed(1)} MB (tope: ${LIM.mb})`);if(n>LIM.archivos)mal.push(n+' archivos (tope: '+LIM.archivos+')');
 for(const k in L){if(!/\.(js|css|html)$/.test(k))continue;const t=L[k].toString();for(const u of t.match(/https?:\/\/[\w./-]+/g)||[])if(!/www\.w3\.org/.test(u))mal.push(k+' lleva una dirección de fuera: '+u);
  if(/(?:src|href)="\/|url\(["']?\//.test(t))mal.push(k+' lleva una ruta absoluta')}
 return{mal,n,mb}}

/* ---------- el zip ---------- sin dependencias: cada archivo comprimido, y al final el índice */
const TABLA=Array.from({length:256},(_,n)=>{for(let k=0;k<8;k++)n=n&1?0xedb88320^(n>>>1):n>>>1;return n>>>0}),crc=b=>{let c=0xffffffff;for(let i=0;i<b.length;i++)c=TABLA[(c^b[i])&255]^(c>>>8);return(c^0xffffffff)>>>0};
function zip(L){const P=[],I=[];let o=0;for(const k of Object.keys(L).sort()){const d=L[k],n=Buffer.from(k),z=zlib.deflateRawSync(d,{level:9}),m=z.length<d.length,q=m?z:d,h=Buffer.alloc(30);
  h.writeUInt32LE(0x04034b50,0);h.writeUInt16LE(20,4);h.writeUInt16LE(0x800,6);h.writeUInt16LE(m?8:0,8);h.writeUInt16LE(0,10);h.writeUInt16LE(0x5c21,12);h.writeUInt32LE(crc(d),14);h.writeUInt32LE(q.length,18);h.writeUInt32LE(d.length,22);h.writeUInt16LE(n.length,26);P.push(h,n,q);
  const c=Buffer.alloc(46);c.writeUInt32LE(0x02014b50,0);c.writeUInt16LE(20,4);h.copy(c,6,4,30);c.writeUInt32LE(o,42);I.push(c,n);o+=30+n.length+q.length}
 const i=Buffer.concat(I),f=Buffer.alloc(22),N=Object.keys(L).length;f.writeUInt32LE(0x06054b50,0);f.writeUInt16LE(N,8);f.writeUInt16LE(N,10);f.writeUInt32LE(i.length,12);f.writeUInt32LE(o,16);return Buffer.concat([...P,i,f])}

function monta(dir){const L=lista(),R=revisa(L);if(R.mal.length)throw new Error('No se puede entregar así:\n  '+R.mal.join('\n  '));
 fs.rmSync(dir,{recursive:true,force:true});for(const k in L){const a=path.join(dir,k);fs.mkdirSync(path.dirname(a),{recursive:true});fs.writeFileSync(a,L[k])}return{L,...R}}
module.exports={monta,zip,lista,letra};
if(require.main===module){console.log(require('../juntar.js').escribe());const dir=path.resolve(process.argv[2]||path.join(RAIZ,'entrega','crazygames'));if(!process.argv[2]||/crazygames/.test(path.basename(dir))){const r=monta(dir),z=zip(r.L),v=/VERSION='([^']+)'/.exec(fs.readFileSync(path.join(J,'js/version.js'),'utf8'))[1],a=path.join(path.dirname(dir),`crazygames-${v}.zip`);fs.writeFileSync(a,z);
  console.log(`${dir}\n${r.n} archivos, ${r.mb.toFixed(1)} MB\n${a} (${(z.length/1048576).toFixed(1)} MB)`)}else{console.error('La carpeta tiene que llamarse «crazygames…»: se borra entera antes de escribir');process.exit(1)}}
