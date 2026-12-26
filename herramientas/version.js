/* La Sombra del Leviatán: sube la versión del juego antes de publicar.
   Uso:  node herramientas/version.js parche     0.5.0 → 0.5.1  (arreglos y ajustes)
         node herramientas/version.js menor      0.5.3 → 0.6.0  (algo nuevo)
         node herramientas/version.js 0.7.2      versión concreta
   Escribe la versión en juego/js/version.js y en todos los ?v= de juego/index.html, y vuelve a juntar el código y los estilos en juego/dist.
   Mientras el juego esté en desarrollo no pasa de 0.x: llegar a 1.0 hay que pedirlo con --publicar. */
const fs=require('fs'),path=require('path');
const RV=path.join(__dirname,'../juego/js/version.js'),RI=path.join(__dirname,'../juego/index.html');
const txt=fs.readFileSync(RV,'utf8'),act=txt.match(/VERSION='(\d+)\.(\d+)\.(\d+)'/);
if(!act){console.error('No encuentro la versión en juego/js/version.js');process.exit(1)}
let[ma,me,pa]=act.slice(1).map(Number);const arg=process.argv[2]||'';
if(arg==='parche')pa++;else if(arg==='menor'){me++;pa=0}
else if(/^\d+\.\d+\.\d+$/.test(arg))[ma,me,pa]=arg.split('.').map(Number);
else{console.log(`Versión actual: ${ma}.${me}.${pa}\nUso: node herramientas/version.js parche | menor | X.Y.Z`);process.exit(0)}
if(ma>=1&&!process.argv.includes('--publicar')){console.error('El juego sigue en desarrollo: la versión no pasa de 0.x (usa --publicar si de verdad toca la 1.0).');process.exit(1)}
const v=`${ma}.${me}.${pa}`;
fs.writeFileSync(RV,txt.replace(/VERSION='[^']*'/,`VERSION='${v}'`));
let html=fs.readFileSync(RI,'utf8');
html=html.replace(/(<(?:script|link)[^>]+(?:src|href)="dist\/[^"?]+)(?:\?v=[^"]*)?"/g,`$1?v=${v}"`).replace(/(url\(img\/puerta\.webp)(?:\?v=[^)]*)?\)/,`$1?v=${v})`);
fs.writeFileSync(RI,html);
/* el texto grande se rehace por si han cambiado los tamaños, y el service worker cambia de nombre de caché */
fs.writeFileSync(path.join(__dirname,'../juego/css/texto-grande.css'),require('./texto-grande.js')());
const RW=path.join(__dirname,'../juego/sw.js');fs.writeFileSync(RW,fs.readFileSync(RW,'utf8').replace(/VERSION='[^']*'/,`VERSION='${v}'`));
require('./juntar.js').escribe();
console.log(`Versión ${act.slice(1).join('.')} → ${v}`);
