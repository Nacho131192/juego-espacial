/* Traduce el código del juego al juntarlo: busca los textos en español dentro de juego/js y pone los de otro idioma, sin tocar los archivos.
     unidades(código)            la lista de textos traducibles, con los huecos numerados: «Te quedan {0} saltos»
     traduce(código, diccionario) el mismo código con los textos cambiados; lo que no está en el diccionario se queda como estaba
   Entiende las tres formas en que el juego escribe: 'texto', `texto ${valor}` y 'texto '+valor+' más texto'. En las tres, la frase entera es una sola
   unidad, así que la traducción puede cambiar los huecos de orden, repetirlos o quitarlos («herid{0}» → «wounded»).
   El HTML se parte por sus etiquetas: cada trozo de texto es una unidad, y dentro solo quedan las de letra (<b>, <i>…). */
const PALABRAS=new Set('return case throw yield else do in of instanceof default extends'.split(' ')),SEPARA=new Set(', ; ? : && || ?? = += -= *= /= %= **= &&= ||= ??= => == === != !== < > <= >= ... | & ^ << >> >>> ?.'.split(' ').filter(q=>q!=='?.'));
const OPS=['>>>=','...','===','!==','**=','<<=','>>=','>>>','&&=','||=','??=','=>','==','!=','<=','>=','&&','||','??','?.','++','--','+=','-=','*=','/=','%=','&=','|=','^=','<<','>>','**'];
const cocido=s=>(0,eval)(s);
/* de código a árbol: s cadena · p plantilla · r expresión regular · x palabra o número · o operador · g grupo entre paréntesis, corchetes o llaves */
function lee(S){let i=0;const n=S.length;
 const lista=(cierra)=>{const L=[];let ant=null;const pon=t=>{L.push(t);ant=t};
  for(;;){while(i<n&&/\s/.test(S[i]))i++;if(i>=n){if(cierra)throw new Error('falta '+cierra);return L}
   const c=S[i],d=S[i+1],a=i;
   if(c==='/'&&d==='/'){while(i<n&&S[i]!=='\n')i++;continue}
   if(c==='/'&&d==='*'){i=S.indexOf('*/',i+2)+2;continue}
   if(c===cierra){return L}
   if(c==='"'||c==="'"){i++;while(S[i]!==c){if(S[i]==='\\')i++;i++}i++;pon({t:'s',a,b:i,v:cocido(S.slice(a,i))});continue}
   if(c==='`'){pon(plantilla());continue}
   if(c==='('||c==='['||c==='{'){i++;const h=lista({'(':')','[':']','{':'}'}[c]);i++;pon({t:'g',a,b:i,ab:c,h});continue}
   if(/[\w$\u00a1-\uffff#@]/.test(c)){if(/\d/.test(c)){const m=/^(?:0[xXbBoO][\da-fA-F]+|\d*\.?\d*(?:[eE][+-]?\d+)?)n?/.exec(S.slice(i,i+40));i+=m[0].length}else while(i<n&&/[\w$\u00a1-\uffff#@]/.test(S[i]))i++;pon({t:'x',a,b:i,v:S.slice(a,i)});continue}
   if(c==='.'&&/\d/.test(d)){const m=/^\.\d+(?:[eE][+-]?\d+)?/.exec(S.slice(i,i+40));i+=m[0].length;pon({t:'x',a,b:i,v:m[0]});continue}
   if(c==='/'&&regex(ant)){let cl=false;i++;while(cl||S[i]!=='/'){if(S[i]==='\\')i++;else if(S[i]==='[')cl=true;else if(S[i]===']')cl=false;i++}i++;while(/[a-z]/.test(S[i]))i++;pon({t:'r',a,b:i,v:S.slice(a,i)});continue}
   const op=OPS.find(q=>S.startsWith(q,i))||c;i+=op.length;pon({t:'o',a,b:i,v:op})}};
 const regex=ant=>{if(!ant)return true;if(ant.t==='x')return PALABRAS.has(ant.v)||/^(?:typeof|delete|void|new|await)$/.test(ant.v);if(ant.t==='o')return ant.v!=='++'&&ant.v!=='--';if(ant.t==='g')return ant.ab==='('&&/^\/(?:[^\/\\\n\[]|\\.|\[(?:[^\]\\\n]|\\.)*\])+\/[a-z]*\.(?:test|exec)\(/.test(S.slice(i,i+300));return false};
 const plantilla=()=>{const a=i;i++;const q=[],e=[];let q0=i;for(;;){const c=S[i];if(c==='\\'){i+=2;continue}if(c==='`'){q.push(cocido('`'+S.slice(q0,i)+'`'));i++;return{t:'p',a,b:i,q,e}}
   if(c==='$'&&S[i+1]==='{'){q.push(cocido('`'+S.slice(q0,i)+'`'));i+=2;const ea=i,h=lista('}');e.push({a:ea,b:i,h});i++;q0=i;continue}i++}};
 return lista(null)}

/* ---------- de una frase con huecos a sus unidades ---------- */
const H0=0xE000,HUECO=/[\ue000-\uf0ff]/g,LETRA='b|i|em|strong|u|small|kbd',TAG=/<\/?([a-zA-Z][\w-]*)(?:[^<>"']|"[^"]*"|'[^']*')*>/g,ATR=/\b(title|aria-label|placeholder|alt)="([^"]+)"/g,HAY=/[a-záéíóúüñ]/i;
/* devuelve [{a,b,clave,huecos}]: trozos [a,b) del texto t, que lleva un carácter reservado por hueco */
function trozos(t){const R=[],mete=(a,b)=>{
  /* recorta espacios y etiquetas de letra sueltas en las puntas */
  for(let sigue=true;sigue;){sigue=false;while(a<b&&/\s/.test(t[a]))a++;while(b>a&&/\s/.test(t[b-1]))b--;const s=t.slice(a,b);let m;
   if(m=new RegExp('^</(?:'+LETRA+')>').exec(s)){a+=m[0].length;sigue=true}else if(m=new RegExp('<(?:'+LETRA+')(?: [^<>]*)?>$').exec(s)){b-=m[0].length;sigue=true}
   else if(m=new RegExp('^<('+LETRA+')((?: [^<>]*)?)>((?:(?!</?\\1[ >])[^])*)</\\1>$').exec(s)){a+=m[1].length+m[2].length+2;b-=m[1].length+3;sigue=true}
   else if((m=new RegExp('^<('+LETRA+')(?: [^<>]*)?>').exec(s))&&!s.includes('</'+m[1]+'>')){a+=m[0].length;sigue=true}
   else if((m=new RegExp('</('+LETRA+')>$').exec(s))&&!new RegExp('<'+m[1]+'[ >]').test(s)){b-=m[0].length;sigue=true}}
  const s=t.slice(a,b),limpio=s.replace(HUECO,'').replace(/<[^>]*>/g,'').replace(/&\w+;/g,'');if(!HAY.test(limpio))return;const hu=[];const clave=s.replace(HUECO,c=>{const k=c.charCodeAt(0)-H0;let j=hu.indexOf(k);if(j<0){j=hu.length;hu.push(k)}return'{'+j+'}'});R.push({a,b,clave,hu})};
 const tag=(a,b)=>{const s=t.slice(a,b);for(const m of s.matchAll(ATR)){const x=a+m.index+m[0].indexOf('"')+1;mete(x,x+m[2].length)}};
 let p=0;
 /* un trozo que empieza a mitad de una etiqueta: …data-v="' + x + '">Texto */
 const m0=/^[^<>]*"[^<>]*>/.exec(t);if(m0){tag(0,m0[0].length);p=m0[0].length}
 let fin=t.length;const mf=/<[a-zA-Z/][^<>]*$/.exec(t.slice(p));if(mf)fin=p+mf.index;
 const re=new RegExp(TAG.source,'g');re.lastIndex=p;let m;while((m=re.exec(t))&&m.index<fin){if(new RegExp('^(?:'+LETRA+')$','i').test(m[1])){if(ATR.test(m[0]))tag(m.index,re.lastIndex);ATR.lastIndex=0;continue}mete(p,m.index);tag(m.index,re.lastIndex);p=re.lastIndex}
 mete(p,fin);if(fin<t.length)tag(fin,t.length);return R}

/* recorre el árbol y llama a fn(frase) por cada texto; fn devuelve null (se deja) o la lista de trozos nuevos */
function recorre(S,L,fn,ctx){/* → código de S con los cambios, desde L[0].a hasta el final de L */
 const trad=(h,a,b)=>{let o='',p=a;for(const[x,y,z]of cambios(h)){o+=S.slice(p,x)+z;p=y}return o+S.slice(p,b)};
 const cambios=h=>{const C=[];let k=0;while(k<h.length){let f=k;while(f<h.length&&!(h[f].t==='o'&&SEPARA.has(h[f].v)||h[f].t==='x'&&PALABRAS.has(h[f].v)))f++;if(f>k)C.push(...segmento(h.slice(k,f),h[k-1],h[f]));k=f+1}return C};
 const hondo=h=>{const C=[];for(const t of h){if(t.t==='g')C.push(...cambios(t.h));else if(t.t==='p'||t.t==='s'){const r=texto(t);if(r)C.push(r)}else if(t.t==='r'){const r=fn({regex:t.v,a:t.a});if(r)C.push([t.a,t.b,r])}}return C};
 /* una cadena o una plantilla sueltas */
 const texto=(t,antes,desp,h)=>{const P=t.t==='s'?[t.v]:[];if(t.t==='p')t.q.forEach((q,i)=>{P.push(q);if(i<t.e.length)P.push({e:t.e[i]})});const r=frase(P,{a:t.a,antes,desp,h});
  if(r){if(t.t==='s')return[t.a,t.b,cita(r.map(q=>q).join(''))];return[t.a,t.b,'`'+r.map(q=>typeof q==='string'?q.replace(/[\\`]/g,'\\$&').replace(/\$\{/g,'\\${'):'${'+trad(q.e.h,q.e.a,q.e.b)+'}').join('')+'`']}
  if(t.t==='p'){const C=t.e.flatMap(e=>cambios(e.h));if(C.length){let o='',p=t.a;for(const[x,y,z]of C){o+=S.slice(p,x)+z;p=y}return[t.a,t.b,o+S.slice(p,t.b)]}}return null};
 const segmento=(h,antes,desp)=>{/* ¿es una suma con algún texto? */const ops=[[]];h.forEach((t,i)=>{if(t.t==='o'&&t.v==='+'&&i&&h[i-1].t!=='o'&&ops[ops.length-1].length)ops.push([]);else ops[ops.length-1].push(t)});
  const es=o=>o.length===1&&(o[0].t==='s'||o[0].t==='p');if(ops.length<2||!ops.some(es)||ops.some(o=>!o.length)){if(h.length===1&&(h[0].t==='s'||h[0].t==='p')){const r=texto(h[0],antes,desp,h);return r?[r]:[]}return hondoCtx(h)}
  const k=ops.findIndex(es),P=[],ex=(a,b,h)=>P.push({e:{a,b,h}});if(k>0)ex(ops[0][0].a,ops[k-1][ops[k-1].length-1].b,h.slice(0,h.indexOf(ops[k][0])-1));
  for(const o of ops.slice(k)){if(!es(o))ex(o[0].a,o[o.length-1].b,o);else if(o[0].t==='s')P.push(o[0].v);else o[0].q.forEach((q,i)=>{P.push(q);if(i<o[0].e.length)P.push({e:o[0].e[i],p:1})})}
  const r=frase(P,{a:h[0].a,antes,desp,suma:1});if(!r)return hondoCtx(h);const L=r.filter(q=>q!=='');let o=L.map(q=>typeof q==='string'?cita(q):simple(q.e.h)?trad(q.e.h,q.e.a,q.e.b):'('+trad(q.e.h,q.e.a,q.e.b)+')').join('+');if(!L.length)o="''";else if(typeof L[0]!=='string'&&typeof L[1]!=='string')o="''+"+o;return[[h[0].a,h[h.length-1].b,o]]};
 const hondoCtx=h=>{const C=[];h.forEach((t,i)=>{if(t.t==='g')C.push(...cambios(t.h));else if(t.t==='p'||t.t==='s'){const r=texto(t,h[i-1],h[i+1],h);if(r)C.push(r)}else if(t.t==='r'){const r=fn({regex:t.v,a:t.a});if(r)C.push([t.a,t.b,r])}});return C};
 const simple=h=>h.every(t=>t.t!=='o'||t.v==='.'||t.v==='?.')&&!h.some(t=>t.t==='x'&&/^(?:typeof|new|await|void|delete)$/.test(t.v));
 /* une textos y huecos, pide las unidades y las cambia */
 const frase=(P,c)=>{const E=[];let t='';for(const q of P){if(typeof q==='string')t+=q;else{t+=String.fromCharCode(H0+E.length);E.push(q)}}
  const T=trozos(t),N=T.map(u=>fn({clave:u.clave,huecos:u.hu.length,...c}));if(!N.some(x=>x!=null))return null;
  let o='',p=0;T.forEach((u,i)=>{if(N[i]==null)return;o+=t.slice(p,u.a)+N[i].replace(/\{(\d+)\}/g,(m,k)=>{if(!(k in u.hu))throw new Error('hueco '+m+' que no existe en «'+u.clave+'»');return String.fromCharCode(H0+u.hu[k])});p=u.b});o+=t.slice(p);
  const R=[];let q=0;for(const m of o.matchAll(HUECO)){R.push(o.slice(q,m.index));R.push(E[m[0].charCodeAt(0)-H0]);q=m.index+1}R.push(o.slice(q));return R};
 return trad(L,0,S.length)}
const cita=s=>"'"+s.replace(/[\\']/g,'\\$&').replace(/\n/g,'\\n').replace(/\r/g,'\\r').replace(/\u2028/g,'\\u2028')+"'";

/* contextos en los que un texto no es para leer, sino una clave: se compara, se busca o nombra algo */
const CLAVE=t=>t&&(t.t==='o'&&/^(?:===|!==|==|!=)$/.test(t.v)||t.t==='x'&&t.v==='case');
function unidades(S){const U=[];recorre(S,lee(S),u=>{if(u.regex)U.push({regex:u.regex,a:u.a});else{let k='';if(CLAVE(u.antes)||CLAVE(u.desp))k='compara';else if(u.desp&&u.desp.t==='o'&&u.desp.v===':'&&(!u.antes||u.antes.v===','||u.antes.v==='{'))k='nombre';U.push({clave:u.clave,a:u.a,k,suma:!!u.suma});return u.clave}return null});return U}
/* dic: {textos:{es:en}, parches:[[busca,pon]]}. usados: Set donde se apuntan las claves encontradas */
function traduce(S,dic,usados){for(const[b,p]of dic.parches||[]){const n=S.split(b).length-1;if(n!==1)throw new Error('el parche aparece '+n+' veces: '+b.slice(0,80));S=S.replace(b,()=>p)}
 const T=dic.textos||{};return recorre(S,lee(S),u=>{const c=u.regex||u.clave;if(Object.prototype.hasOwnProperty.call(T,c)){usados&&usados.add(c);return T[c]===c?null:T[c]}return null})}
module.exports={lee,unidades,traduce,trozos};
