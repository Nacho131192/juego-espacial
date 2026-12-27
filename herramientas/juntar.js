/* Junta el código del juego (juego/js/*.js) en dos archivos y los estilos en uno, que son los que se publican:
     juego/dist/juego.js    lo que hace falta para abrir, enseñar la intro y la portada
     juego/dist/luego.js    lo demás (películas, decorados de las campañas, prólogo jugable…): se pide en cuanto sale la puerta de entrada
     juego/dist/estilo.css  las hojas de estilo, seguidas
     juego/dist/en/…        juego.js y luego.js en inglés: el mismo código con los textos de herramientas/idiomas/en (ver docs/idiomas.md)
   Al juntar se quitan los comentarios y la sangría; el código no se toca. Se edita siempre en juego/js y juego/css, nunca en dist.
   Uso: node herramientas/juntar.js           (lo llaman también herramientas/version.js y las pruebas)
        node herramientas/juntar.js --mira    (solo dice si dist está al día)
   ARCHIVO NUEVO: se añade a ORDEN en el sitio donde deba cargarse. Va a LUEGO solo si nada de lo que se carga antes lo usa al cargarse
   ni en la portada; que el juego queda igual lo comprueba la prueba «código junto». */
const fs=require('fs'),path=require('path'),TR=require('./idiomas/traduce.js'),J=path.join(__dirname,'..','juego');
const ORDEN=`version gfx arte mejoras cazas fondos tinta-fondos escenarios datos estado campanas nube registro sonido efectos-nivel efectos musica carta-campanas
 carta condiciones mapa tinta-combate poses tinta-momentos balas-arte combate cartas terreno nave-combate enemigos objetivos transicion laminas tinta pantallas campana
 leviatan enjambre velo arca escenarios-campanas escenarios-jefes legado arcos cosmeticos logros cofre destinos armas2 capitanes2 capitanes-arte tripulantes-arte
 enemigos-arte cazas-enemigos personas-arte criaturas-arte tenderos legendarios modopruebas prologo comic-guion comic cine-musica cine-base cine-decorados cine-a1 cine-a2a3
 cine-b cine-c cine-d cine-e cine-e2 cine-f prologo-j intro titulo revision-cine controles impacto gesto guia reto-dia reto-pantallas instalar principal`.split(/\s+/);
const LUEGO=new Set('carta-campanas escenarios-campanas escenarios-jefes tenderos comic-guion comic cine-musica cine-base cine-decorados cine-a1 cine-a2a3 cine-b cine-c cine-d cine-e cine-e2 cine-f prologo-j revision-cine'.split(' '));
const HOJAS=['juego','consola','tinta','texto-grande'];
/* además del español, que es en lo que está escrito el juego */
const IDIOMAS=['en'];

/* quita comentarios, sangría y líneas vacías. Entiende textos, plantillas (con código dentro) y expresiones regulares */
function aligera(s){let o='',i=0;const n=s.length,pila=[];/* pila: llaves abiertas dentro de una plantilla */
 const PAL=/(?:^|[^\w$.])(?:return|typeof|case|in|of|do|else|void|delete|instanceof|new|yield|await|throw)$/;
 const antes=()=>{let k=o.length-1;while(k>=0&&/\s/.test(o[k]))k--;return k};
 const esRegex=()=>{const k=antes();if(k<0)return true;const c=o[k];if(/[\w$]/.test(c))return PAL.test(o.slice(Math.max(0,k-12),k+1));if(c===']'||c==='}'||c==='"'||c==="'"||c==='`')return false;
  /* tras un paréntesis casi siempre es dividir; no lo es si lo que sigue es una expresión regular con su método: if(x)/…/.test(y) */
  if(c===')')return /^\/(?:[^\/\\\n\[]|\\.|\[(?:[^\]\\\n]|\\.)*\])+\/[a-z]*\.(?:test|exec)\(/.test(s.slice(i,i+300));return true};
 const plantilla=()=>{/* s[i] está justo después del acento grave o de la llave que cierra */while(i<n){const c=s[i];if(c==='\\'){o+=s.slice(i,i+2);i+=2}else if(c==='`'){o+=c;i++;return}else if(c==='$'&&s[i+1]==='{'){o+='${';i+=2;pila.push(0);return}else{o+=c;i++}}};
 while(i<n){const c=s[i],d=s[i+1];
  if(c==='/'&&d==='/'){while(i<n&&s[i]!=='\n')i++;continue}
  if(c==='/'&&d==='*'){const f=s.indexOf('*/',i+2),t=s.slice(i,f+2);i=f+2;/* separa lo que separaba el comentario */if(t.includes('\n'))o+='\n';else if(/[\w$]$/.test(o)&&/[\w$]/.test(s[i]||''))o+=' ';continue}
  if(c==='"'||c==="'"){let k=i+1;while(s[k]!==c){if(s[k]==='\\')k++;k++}o+=s.slice(i,k+1);i=k+1;continue}
  if(c==='`'){o+=c;i++;plantilla();continue}
  if(c==='/'&&esRegex()){let k=i+1,cl=false;while(cl||s[k]!=='/'){if(s[k]==='\\')k++;else if(s[k]==='[')cl=true;else if(s[k]===']')cl=false;k++}k++;while(/[a-z]/.test(s[k]))k++;o+=s.slice(i,k);i=k;continue}
  if(c==='{'&&pila.length)pila[pila.length-1]++;
  if(c==='}'&&pila.length){if(pila[pila.length-1]===0){pila.pop();o+=c;i++;plantilla();continue}pila[pila.length-1]--}
  if(c==='\n'){o=o.replace(/[ \t]+$/,'');if(o&&!o.endsWith('\n'))o+='\n';i++;while(s[i]===' '||s[i]==='\t')i++;continue}
  o+=c;i++}
 return o.trim()+'\n'}
/* en las hojas, además, los espacios que no hacen falta. No toca lo que va entre comillas ni dentro de url() */
const aligeraCss=s=>s.replace(/\/\*[\s\S]*?\*\//g,'').split('\n').map(l=>l.trim()).filter(Boolean).join('\n')+'\n';
const AVISO='/* Generado por herramientas/juntar.js a partir de juego/js y juego/css. No se edita a mano. */\n';
/* en Windows, git puede dejar los finales de línea como CRLF: lo que se genera tiene que ser igual en todas partes */
const lee=a=>fs.readFileSync(a,'utf8').replace(/\r\n/g,'\n');
/* cada archivo se cierra con punto y coma: así no se pega con el siguiente */
const dicDe=(f,l)=>{try{return JSON.parse(lee(path.join(__dirname,'idiomas',l,f+'.json')))}catch(e){if(e.code==='ENOENT')return null;throw new Error('idiomas/'+l+'/'+f+'.json: '+e.message)}};
const fuente=(f,l)=>{const s=lee(path.join(J,'js',f+'.js')),d=l&&dicDe(f,l);if(!d)return s;try{return TR.traduce(s,d)}catch(e){throw new Error('idiomas/'+l+'/'+f+'.json: '+e.message)}};
const junta=(L,l)=>AVISO+L.map(f=>aligera(fuente(f,l)).replace(/\n$/,'')+'\n;').join('\n')+'\n';
function genera(){const hay=fs.readdirSync(path.join(J,'js')).filter(f=>f.endsWith('.js')).map(f=>f.slice(0,-3)),faltan=hay.filter(f=>!ORDEN.includes(f)),sobran=ORDEN.filter(f=>!hay.includes(f));
 if(faltan.length||sobran.length)throw new Error('ORDEN no cuadra con juego/js. Faltan: '+(faltan.join(', ')||'ninguno')+'. Sobran: '+(sobran.join(', ')||'ninguno'));
 return{'juego.js':junta(ORDEN.filter(f=>!LUEGO.has(f))),'luego.js':junta(ORDEN.filter(f=>LUEGO.has(f))),'estilo.css':AVISO+HOJAS.map(f=>aligeraCss(lee(path.join(J,'css',f+'.css')))).join(''),
  ...Object.fromEntries(IDIOMAS.flatMap(l=>[[l+'/juego.js',junta(ORDEN.filter(f=>!LUEGO.has(f)),l)],[l+'/luego.js',junta(ORDEN.filter(f=>LUEGO.has(f)),l)]]))}}
const DIST=path.join(J,'dist');
const alDia=()=>{const G=genera();return Object.keys(G).every(f=>{try{return lee(path.join(DIST,f))===G[f]}catch(e){return false}})};
function escribe(){const G=genera();for(const l of['',...IDIOMAS])fs.mkdirSync(path.join(DIST,l),{recursive:true});
 /* solo lo que cambia y de un golpe: las pruebas pueden ir en varias ventanas a la vez */
 for(const f in G){const a=path.join(DIST,f);let ya='';try{ya=lee(a)}catch(e){}if(ya===G[f])continue;const t=a+'.'+process.pid+'.tmp';fs.writeFileSync(t,G[f]);fs.renameSync(t,a)}
 return Object.keys(G).map(f=>f+' '+(G[f].length/1024|0)+' KB').join(' · ')}
module.exports={genera,escribe,alDia,aligera,junta,dicDe,ORDEN,LUEGO,IDIOMAS};
if(require.main===module){if(process.argv.includes('--mira')){const s=alDia();console.log(s?'dist está al día':'dist NO está al día: node herramientas/juntar.js');process.exit(s?0:1)}console.log(escribe())}
