/* Catálogo de escenarios de combate: pinta lo registrado en ESCENARIOS (ver disenos-comun.js) */
(()=>{
const CAMPS={ojorojo:'La Carta del Vacío (Ojo Rojo)',leviatan:'La ruta del Leviatán',enjambre:'El canto del Enjambre',velo:'El corazón del Velo',arca:'El Arca'};
const TIPOS={abordaje:'Abordaje',tierra:'Tierra',espacio:'Espacio'};
const S=JSON.parse(localStorage.getItem('catEscenarios')||'{}');S.semilla=S.semilla||1;S.sel=S.sel||{};S.filtro=S.filtro||'todas';
const guarda=()=>localStorage.setItem('catEscenarios',JSON.stringify(S));
const $=q=>document.querySelector(q);
const clave=e=>e.camp+'.'+e.id;
/* dibuja en un lienzo visible (el del motor mide 640×360 lógicos con R píxeles reales por lado; el drawImage del motor ya multiplica el recorte por R) */
function vuelca(dest,f){let src;try{src=f(S.semilla)}catch(err){console.error(err);const g=dest.getContext('2d');g.fillStyle='#300';g.fillRect(0,0,dest.width,dest.height);g.fillStyle='#f88';g.font='20px sans-serif';g.fillText('Error: '+err.message,20,40);return}
 const r=src._r||1;dest.width=640*r;dest.height=360*r;dest.getContext('2d').drawImage(src,0,0,640,360,0,0,640*r,360*r)}
const pendientes=new Map();
const obs=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting&&pendientes.has(x.target)){const f=pendientes.get(x.target);pendientes.delete(x.target);obs.unobserve(x.target);vuelca(x.target,f)}}),{rootMargin:'400px'});
const diferido=(cv,f)=>{pendientes.set(cv,f);obs.observe(cv)};
function grande(f,titulo){const g=$('#grande');g.style.display='grid';g.querySelector('div').textContent=titulo;vuelca(g.querySelector('canvas'),f)}
$('#grande').onclick=()=>$('#grande').style.display='none';
function filtros(){const b=$('#filtros');b.innerHTML='';[['todas','Todas'],...Object.entries(CAMPS)].forEach(([k,n])=>{if(k!=='todas'&&!ESCENARIOS.some(e=>e.camp===k))return;
 const x=document.createElement('button');x.textContent=n;if(S.filtro===k)x.className='on';x.onclick=()=>{S.filtro=k;guarda();pinta()};b.appendChild(x)})}
function tarjeta(cont,f,letra,n,d,ref,e){const a=document.createElement('div');a.className='alt'+(ref?' ref':'')+(!ref&&S.sel[clave(e)]===letra?' sel':'');
 const cv=document.createElement('canvas');a.appendChild(cv);a.insertAdjacentHTML('beforeend',`<b><i>${ref?'Ahora':letra.toUpperCase()}</i>${n}<span class="lupa">lupa ⤢</span></b><small>${d||''}</small>`);
 a.querySelector('.lupa').onclick=ev=>{ev.stopPropagation();grande(f,`${e.n} · ${ref?'Ahora':letra.toUpperCase()+' · '+n}`)};
 a.onclick=()=>{if(ref){grande(f,e.n+' · Ahora');return}S.sel[clave(e)]=letra;guarda();cont.querySelectorAll('.alt').forEach(q=>q.classList.remove('sel'));a.classList.add('sel');resumen()};
 cont.appendChild(a);diferido(cv,f)}
function pinta(){filtros();const L=$('#lista');L.innerHTML='';pendientes.clear();
 for(const camp in CAMPS){if(S.filtro!=='todas'&&S.filtro!==camp)continue;const es=ESCENARIOS.filter(e=>e.camp===camp);if(!es.length)continue;
  L.insertAdjacentHTML('beforeend',`<h2>${CAMPS[camp]}<small>${es.length} escenarios</small></h2>`);
  for(const tipo in TIPOS)for(const e of es.filter(e=>e.tipo===tipo)){const it=document.createElement('section');it.className='item';
   it.innerHTML=`<h3>${TIPOS[tipo]} · ${e.n}</h3><div class="rol">${e.rol||''}</div>`;const al=document.createElement('div');al.className='alts';it.appendChild(al);L.appendChild(it);
   tarjeta(al,e.actual,'','El de ahora','Referencia: lo que se ve hoy en este combate.',true,e);
   for(const k in e.alts)tarjeta(al,e.alts[k].f,k,e.alts[k].n,e.alts[k].d,false,e)}}
 resumen()}
function resumen(){const l=[];for(const camp in CAMPS){const es=ESCENARIOS.filter(e=>e.camp===camp);if(!es.length)continue;l.push(CAMPS[camp]);
 for(const e of es){const k=S.sel[clave(e)];l.push(`  ${TIPOS[e.tipo]} · ${e.n} → ${k?k.toUpperCase()+' · '+e.alts[k].n:'(sin elegir)'}`)}}$('#resumen').textContent=l.join('\n')}
$('#copiar').onclick=()=>{navigator.clipboard.writeText($('#resumen').textContent);$('#copiar').textContent='Copiado'};
$('#semilla').onclick=()=>{S.semilla++;guarda();pinta()};
pinta();
})();
