/* La Sombra del Leviatán: el tráiler en otro idioma. Con «--idioma en» el guion (partitura.js) sale con los textos de en.json, el juego se abre en
   inglés (de él salen los nombres y el logotipo) y las voces españolas se callan: lo dicen los bocadillos. La imagen y los cortes no cambian */
const fs=require('fs'),path=require('path'),TR=require('../idiomas/traduce.js');
const A=process.argv,L=A.includes('--idioma')?A[A.indexOf('--idioma')+1]:'es',D=L==='es'?null:JSON.parse(fs.readFileSync(path.join(__dirname,L+'.json'),'utf8'));
/* el código de un archivo de esta carpeta, ya en su idioma */
function lee(f){let s=fs.readFileSync(path.join(__dirname,f),'utf8');if(!D||f!=='partitura.js')return s;
 const usa=new Set();s=TR.traduce(s,{textos:D.textos,parches:[['B.V.push({t,f,n,de:0,dur:d,...p,...o});',''],...D.parches||[]]},usa);
 const no=[...new Set(TR.unidades(s).filter(u=>!u.regex&&/[áéíóúñ¿¡]/i.test(u.clave)).map(u=>u.clave))];if(no.length)console.log('Sin traducir: '+no.join(' | '));return s}
module.exports={L,D,lee,url:u=>L==='es'?u:u+(u.includes('?')?'&':'?')+'idioma='+L};
