/* Genera juego/css/texto-grande.css, la opción «Texto grande»: repasa todas las reglas de juego.css, consola.css y tinta.css que ponen
   un tamaño de letra y escribe la misma regla para body.txt-grande con la letra mayor. La letra menuda crece un 22 % (--g1), la
   media un 12 % (--g2) y los títulos se quedan igual. En pantallas pequeñas, donde la letra ya va a su mínimo, crece menos, y
   hay zonas con el sitio justo que casi no crecen (CABECERA). Lo llama herramientas/version.js; a mano: node herramientas/texto-grande.js */
const fs=require('fs'),path=require('path'),DIR=path.join(__dirname,'..','juego','css');
/* parte un CSS en [selector, cuerpo] a primer nivel, sin comentarios */
function bloques(t){const out=[];let i=0;while(i<t.length){const a=t.indexOf('{',i);if(a<0)break;const sel=t.slice(i,a);const pc=sel.lastIndexOf(';');let n=1,j=a+1;while(j<t.length&&n){if(t[j]==='{')n++;else if(t[j]==='}')n--;j++}out.push([sel.slice(pc+1).trim(),t.slice(a+1,j-1)]);i=j}return out}
const TAM=String.raw`(?:max|min|clamp|calc)\((?:[^()]|\([^()]*\))*\)|[\d.]+(?:cqw|px)`;
const factor=v=>{const c=v.match(/([\d.]+)cqw/),n=c?+c[1]:(+v.match(/([\d.]+)px/)[1])/8.5;return n<=1.65?'--g1,1.22':n<=2.4?'--g2,1.12':0};
const CABECERA=`body.txt-grande #ui{--g1:1.22;--g2:1.12}
body.txt-grande #ui .expediente.cap{--g1:1.12;--g2:1.05}
body.txt-grande #ui :is(.barra-rec,.persec,.cap-equipo,.casilla.nav,.posturas,.ini-pie,.est-lado .tabs){--g1:1.05;--g2:1.03}
@container (max-width:900px){
body.txt-grande #ui{--g1:1.1;--g2:1.05}
body.txt-grande #ui :is(.barra-rec,.persec,.cap-equipo,.dificultad,.ficha,.tabs,.nv-dos,.lado-mapa .acciones,.casilla){--g1:1;--g2:1}
}
`;
/* las comas de primer nivel separan selectores; las de dentro de :is() o :where(), no */
const parte=s=>{const o=[];let n=0,k=0;for(let i=0;i<s.length;i++){if(s[i]==='(')n++;else if(s[i]===')')n--;else if(s[i]===','&&!n){o.push(s.slice(k,i));k=i+1}}o.push(s.slice(k));return o.map(q=>q.trim())};
function trata(css){let out='';for(const[sel,cuerpo]of bloques(css)){
 if(/^@(container|media|supports)/.test(sel)){const d=trata(cuerpo);if(d)out+=`${sel}{\n${d}}\n`;continue}if(sel[0]==='@')continue;
 let m=cuerpo.match(new RegExp(`(?:^|;)\\s*font-size:\\s*(${TAM})\\s*(!important)?`)),v=m&&m[1],imp=m&&m[2];
 if(!v){m=cuerpo.match(new RegExp(`(?:^|;)\\s*font:[^;]*?(${TAM})(?:/[\\d.]+[a-z]*)?\\s+["A-Za-z]`));v=m&&m[1]}if(!v)continue;const f=factor(v);if(!f)continue;
 const S=parte(sel).filter(s=>!/^(html|:root)/.test(s)).map(s=>s.startsWith('body')?'body.txt-grande'+s.slice(4):'body.txt-grande '+s);if(S.length)out+=`${S.join(',')}{font-size:calc(${v}*var(${f}))${imp?'!important':''}}\n`}return out}
function genera(){return'/* Generado por herramientas/texto-grande.js a partir de juego.css, consola.css y tinta.css. No se edita a mano. */\n'+CABECERA+['juego.css','consola.css','tinta.css'].map(f=>trata(fs.readFileSync(path.join(DIR,f),'utf8').replace(/\/\*[\s\S]*?\*\//g,''))).join('')}
module.exports=genera;
if(require.main===module){fs.writeFileSync(path.join(DIR,'texto-grande.css'),genera());console.log('css/texto-grande.css al día')}
