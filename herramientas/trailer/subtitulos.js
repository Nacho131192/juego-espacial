/* La Sombra del Leviatán: saca los subtítulos (.srt) de una pieza del tráiler, en español y en inglés.
   Uso:  node herramientas/trailer/montar.js pieza - guion.json --datos   y luego   node herramientas/trailer/subtitulos.js guion.json salida-sin-extension */
const fs=require('fs'),[G,SAL]=process.argv.slice(2),P=JSON.parse(fs.readFileSync(G));
const EN=JSON.parse(fs.readFileSync(require('path').join(__dirname,'en.json'),'utf8')).textos,QN=EN;
const h=t=>{const m=Math.round(t*1000);return[m/3600000,m/60000%60,m/1000%60].map(x=>String(Math.floor(x)).padStart(2,'0')).join(':')+','+String(m%1000).padStart(3,'0')};
/* cada línea se queda al menos un segundo, sin pisar la siguiente */
const L=[...P.SUB].sort((a,b)=>a[0]-b[0]).map(([a,b,t,q],i,A)=>[a,Math.min(Math.max(b,a+1),(A[i+1]||[1e9])[0]-.04),t,q]);
if(!L.length){console.log(SAL,'no tiene voces: sin subtítulos');process.exit()}
/* la pieza montada en inglés ya trae sus frases en inglés */const YA=L.some(l=>Object.values(EN).includes(l[2]));
for(const[c,f]of YA?[['en',(t,q)=>q+': '+t]]:[['es',(t,q)=>q+': '+t],['en',(t,q)=>{if(!EN[t])console.log('Sin traducir: '+t);return(QN[q]||q)+': '+(EN[t]||t)}]])fs.writeFileSync(SAL+'.'+c+'.srt',L.map(([a,b,t,q],i)=>`${i+1}\n${h(a)} --> ${h(b)}\n${f(t,q)}\n`).join('\n'));console.log(SAL,L.length,'líneas');
