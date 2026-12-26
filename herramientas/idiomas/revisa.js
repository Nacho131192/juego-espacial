/* Repasa los diccionarios de cada idioma (herramientas/idiomas/<idioma>/<archivo>.json) contra el código del juego:
     falta   texto que parece para leer y no tiene traducción (ni está en «deja», la lista de lo que se queda como está a propósito)
     sobra   traducción de un texto que ya no existe: casi siempre es que se ha retocado la frase en español
   Uso: node herramientas/idiomas/revisa.js        (lo mira también la prueba «inglés: textos») */
const fs=require('fs'),path=require('path'),X=require('./traduce.js'),J=require('../juntar.js'),JS=path.join(__dirname,'../../juego/js');
/* de uso interno: no los ve quien juega. En los de las campañas solo hay textos que describen cada dibujo */
const INTERNOS=new Set(['modopruebas','revision-cine','carta-campanas','escenarios-campanas','escenarios-jefes']);
/* ¿es un texto para leer, o el nombre de algo dentro del código? */
const leible=t=>{if(/^\d+px |^[\w-]+$/.test(t)&&!/^[A-ZÁÉÍÓÚÑ]/.test(t)&&!/[áéíóúñ]/.test(t))return false;const s=t.replace(/<[^>]*>/g,' ').replace(/\{\d+\}/g,' ');
 return/[áéíóúñ¿¡«»]/i.test(s)&&!/^[a-záéíóúñ]+$/.test(s.trim())||/(?:^|[\s(«¡¿])[A-ZÁÉÍÓÚÑ][a-záéíóúñ]{2,}/.test(s)&&!/[={};]/.test(s)||/(?:^| )(?:de|la|el|los|las|un|una|y|a|en|con|por|que|no|se|al|del|para|sin|tu|te|es|más|tus|su|sus|o|ya|si) /.test(' '+s+' ')&&/[a-z]{3}/.test(s)&&!/[={};]/.test(s)||/^[A-ZÁÉÍÓÚÑ .·:0-9!¡?¿%×+-]{4,}$/.test(s.trim())&&/[A-ZÁÉÍÓÚÑ]{3}/.test(s)};
/* las teclas y los tipos de letra se escriben igual en todas partes */
const IGUAL=/^(?:Enter|Escape|Esc|Tab|Arrow(?:Up|Down|Left|Right)|INPUT|BUTTON|POST|Content-Type|\d+px (?:Silkscreen|"Jersey 10"))$/;
function revisa(l){const falta=[],sobra=[];for(const f of J.ORDEN){if(INTERNOS.has(f))continue;const D=J.dicDe(f,l)||{},T=D.textos||{},N=new Set(D.deja||[]);
  let S=fs.readFileSync(path.join(JS,f+'.js'),'utf8').replace(/\r\n/g,'\n');const U=X.unidades(S);const hay=new Set(U.map(u=>u.regex||u.clave));
  /* los rótulos de los planos («A2 P01 · Las amarras») solo se ven en la página de revisión */
  for(const c of new Set(U.filter(u=>!u.regex).map(u=>u.clave)))if(leible(c)&&!IGUAL.test(c)&&!/^(?:[A-F]\d )?P\d\d\w? · /.test(c)&&!Object.prototype.hasOwnProperty.call(T,c)&&!N.has(c))falta.push(f+': '+c);
  /* con los parches ya puestos, que también cambian frases */const us=new Set();X.traduce(S,D,us);for(const c of Object.keys(T))if(!us.has(c))sobra.push(f+': '+c);for(const c of N)if(!hay.has(c))sobra.push(f+': '+c)}
 return{falta,sobra}}
module.exports={revisa,leible};
if(require.main===module)for(const l of J.IDIOMAS){const r=revisa(l);for(const k of['falta','sobra'])if(r[k].length)console.log(l+' · '+k+' ('+r[k].length+')\n  '+r[k].join('\n  '));if(!r.falta.length&&!r.sobra.length)console.log(l+': todo al día')}
