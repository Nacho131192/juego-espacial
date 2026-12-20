/* Copia al juego los dibujos de la carta de las campañas (sectores 2 y 3 de Ojo Rojo, Leviatán, Enjambre, Velo y Arca) que se eligieron
   en maquetas/carta-campanas.html. Escribe juego/js/carta-campanas.js; lo elegido está en ELEGIDO, en juego/js/carta.js.
   Uso, tras cambiar algún dibujo en maquetas/carta-campanas/:  node herramientas/carta-campanas.js */
const fs=require('fs'),path=require('path');
const raiz=path.join(__dirname,'..'),maq=f=>fs.readFileSync(path.join(raiz,'maquetas/carta-campanas',f),'utf8');
const comun=maq('comun.js').split('\n');
/* las utilidades de dibujo (C, E, R, PL, L, A) y la roca, tal cual están en la maqueta */
const util=comun.filter(l=>/^const (C|E|R|PL|L|A)=/.test(l));
const i=comun.findIndex(l=>l.startsWith('function roca2('));
if(util.length!==6||i<0)throw new Error('no encuentro las utilidades de dibujo en comun.js');
const roca=[comun[i],comun[i+1],comun[i+2]].filter(l=>!l.startsWith('const PIX2'));
const campanas=['ojorojo','leviatan','enjambre','velo','arca'].map(c=>maq(c+'.js').trim());
const salida=`/* La Sombra del Leviatán: dibujos de la carta de los sectores 2 y 3 de Ojo Rojo y de las campañas Leviatán, Enjambre, Velo y Arca.
   GENERADO por herramientas/carta-campanas.js a partir de maquetas/carta-campanas/: no se edita a mano.
   Cada campaña trae todas las alternativas de la maqueta; las que se usan las elige ELEGIDO en js/carta.js. */
const CARTA_CAMP=(()=>{
${util.join('\n')}
${roca.join('\n')}
const CAMPANAS=[];
${campanas.join('\n\n')}
return CAMPANAS})();
`;
fs.writeFileSync(path.join(raiz,'juego/js/carta-campanas.js'),salida);
console.log('juego/js/carta-campanas.js: '+(salida.length/1024).toFixed(0)+' KB');
