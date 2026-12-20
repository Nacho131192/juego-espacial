/* Copia al juego los escenarios de combate nuevos del catálogo (herramientas/escenarios/catalogo.html).
   Escribe juego/js/escenarios-campanas.js; lo elegido está en ESC_ELEGIDO y dónde sale cada uno en escNuevo (juego/js/escenarios.js).
   Uso, tras cambiar algún escenario en herramientas/escenarios/disenos-*.js:  node herramientas/escenarios/al-juego.js */
const fs=require('fs'),path=require('path');
const raiz=path.join(__dirname,'..','..');
const campanas=['ojorojo','leviatan','enjambre','velo','arca'].map(c=>fs.readFileSync(path.join(__dirname,'disenos-'+c+'.js'),'utf8').trim());
const salida=`/* La Sombra del Leviatán: escenarios de combate nuevos de cada campaña (abordajes, tierra y espacio).
   GENERADO por herramientas/escenarios/al-juego.js a partir de herramientas/escenarios/disenos-*.js: no se edita a mano.
   Trae las dos alternativas de cada escenario; la que se usa la elige ESC_ELEGIDO en js/escenarios.js. */
const ESC_CAMP=(()=>{
const ESCENARIOS=[];
${campanas.join('\n\n')}
const M={};for(const e of ESCENARIOS)M[e.camp+'.'+e.id]=e;return M})();
`;
fs.writeFileSync(path.join(raiz,'juego/js/escenarios-campanas.js'),salida);
console.log('juego/js/escenarios-campanas.js: '+(salida.length/1024).toFixed(0)+' KB');
