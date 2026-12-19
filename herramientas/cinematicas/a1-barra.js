/* Página de pruebas de la cinemática A1: barra para elegir capitán, nave y plano. La cinemática está en juego/js/cine-a1.js. */
(()=>{
const $=q=>document.querySelector(q);
const partidaDemo=cap=>({cap:{id:cap,vida:20,nivel:1,xp:0},trip:[{id:'rook',n:TRIPS.rook.n,rol:'artillera',ko:0},{id:'ondo',n:TRIPS.ondo.n,rol:'mecanico',ko:0}],sector:1,
 nave:{id:'mula',casco:0,up:{canon:1,torretas:0,motor:1,escudo:0,blindaje:0,garfio:0},salas:{camarotes:1,esclusa:1,armeria:1,bodega:1,enfermeria:0,puente:1}}});
const NOMBRES=Array.from({length:15});
function lanzar(opc){if(window.A1cerrar)try{window.A1cerrar()}catch(e){}const prev=P;P=partidaDemo($('#selCap').value);const nv=$('#selNave').value;if(SHIPS.find(s=>s.id===nv))P.nave.id=nv;OPC.dialogos=true;
 cinematicaA1(()=>{P=prev;$('#estado').textContent='Fin. Puedes verla otra vez o cambiar de capitán.'},{...opc,barra:1,peli:$('#selPeli').value||undefined})}
addEventListener('load',()=>{const sc=$('#selCap'),sp=$('#selPlano'),sv=$('#selNave');for(const[id,c]of Object.entries(CAPITANES))sc.insertAdjacentHTML('beforeend',`<option value="${id}">${c.n}</option>`);
 for(const s of SHIPS)sv.insertAdjacentHTML('beforeend',`<option value="${s.id}">${s.n}</option>`);
 sp.insertAdjacentHTML('beforeend','<option value="">(desde el principio)</option>'+NOMBRES.map((n,i)=>`<option value="${i}">Plano ${i+1}</option>`).join(''));
 /* variantes de C2: a1.html?peli=c2&eco=1&reflejo=1&colonos=24 · del Velo: a1.html?peli=d1&eco=1&zumbido=1 y a1.html?peli=d2&cap=varo&vis=3 */
 const qv=new URLSearchParams(location.search),VAR=()=>({...(qv.has('eco')?{eco:qv.get('eco')==='1'}:{}),...(qv.has('reflejo')?{reflejo:qv.get('reflejo')==='1'}:{}),...(qv.has('colonos')?{colonos:+qv.get('colonos')}:{}),...(qv.has('zumbido')?{zumbido:qv.get('zumbido')==='1'}:{}),...(qv.has('vis')?{vis:+qv.get('vis')}:{}),...Object.fromEntries(['entregados','velo','fin','voz','final','camp','luces','salvados'].filter(k=>qv.has(k)).map(k=>[k,/^\d+$/.test(qv.get(k))?+qv.get(k):qv.get(k)]))});
 $('#btnVer').onclick=()=>lanzar({plano:+sp.value||0,...VAR()});sp.onchange=()=>{if(sp.value!=='')lanzar({plano:+sp.value,...VAR()})};
 /* para comprobarla sin tocar nada: a1.html?plano=4&t=3.2&cap=nera&nave=garza enseña ese instante, quieto */
 const qs=new URLSearchParams(location.search);if(qs.get('cap'))sc.value=qs.get('cap');if(qs.get('nave'))sv.value=qs.get('nave');if(qs.get('peli'))$('#selPeli').value=qs.get('peli');
 if(qs.has('plano'))setTimeout(()=>lanzar({plano:+qs.get('plano'),t:qs.has('t')?+qs.get('t'):undefined,sinLuz:qs.get('luz')==='0',lupa:qs.get('lupa')?qs.get('lupa').split(',').map(Number):null,...VAR()}),300)});
})();
