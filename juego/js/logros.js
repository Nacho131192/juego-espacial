/* La Sombra del Leviatán: rango de capitán y logros con premio */
/* rango: sube con el renombre total ganado. Cada rango da un premio (renombre o algo de la taquilla) */
const RANGOS=[
 {n:'Grumete',min:0},
 {n:'Marinero',min:60,ren:20},
 {n:'Contramaestre',min:150,cosm:'u:contramaestre'},
 {n:'Corsario',min:350,cosm:'p:sangreoro',extra:'El cofre de botín ofrece un premio más.'},
 {n:'Capitán de presa',min:700,ren:30,cap:'vantor'},
 {n:'Comodoro',min:1200,cosm:'u:almirante'},
 {n:'Almirante pirata',min:2000,ren:120,extra:'El cofre de botín nunca es de madera.'},
 {n:'Leyenda del vacío',min:3200,cosm:'u:leyenda'}];
const rangoDe=t=>{let i=0;RANGOS.forEach((r,k)=>{if(t>=r.min)i=k});return i};
const rangoAct=()=>rangoDe(LEG.total);
const textoPremioRango=r=>[r.ren?`+${r.ren} de renombre`:'',r.cosm?nombreCosm(r.cosm):'',r.cap?'Capitán: '+CAPITANES[r.cap].n:'',r.extra||''].filter(Boolean).join(' · ');
const nombreCosm=k=>{const[t,id]=k.split(':'),o=(COSM_T[t]||{})[id];return o?({u:'Uniforme: ',p:'Pintura: ',s:'Sombrero: '})[t]+o.n:k};

/* tot: combates/bajas sumando la partida en curso (finPartida ya los ha pasado al legado) */
const enCurso=()=>P&&!P.fin;
const totCombates=()=>(LEG.rec.combates||0)+(enCurso()?P.stats.combates:0);
const totBajas=()=>(LEG.rec.kills||0)+(enCurso()?P.stats.kills:0);
const jefesV=()=>LEG.rec.jefesV||[];
const RANURA_MAX=P=>RANURAS.some(R=>R.k!=='garfio'&&P.nave.up[R.k]>=R.ef.length-1);
/* pr: progreso [actual, objetivo] para los que se cuentan */
const LOGROS={
 primera:{n:'Primera sangre',d:'Gana tu primer combate.',ren:10,pr:()=>[totCombates(),1]},
 ojo:{n:'Destronar al rey',d:'Vence a Ojo Rojo.',ren:20,cosm:'u:ojorojo',ok:()=>jefesV().includes('ojo')},
 reina:{n:'Matarreinas',d:'Vence a la Reina del Enjambre.',ren:30,ok:()=>jefesV().includes('reina')},
 victoria:{n:'Fin de la Armada',d:'Gana una partida.',ren:50,cosm:'p:victoriosa',pr:()=>[LEG.rec.victorias||0,1]},
 lugartenientes:{n:'Cazador de lugartenientes',d:'Vence a Madre Brasa, a Escarcha y a la Corbeta Centinela.',ren:30,cap:'zhe',pr:()=>[['brasa','escarcha','centinela'].filter(j=>jefesV().includes(j)).length,3]},
 intacto:{n:'Sin un rasguño',d:'Vence a un jefe con más de la mitad de la vida.',ren:25},
 combates25:{n:'Curtido',d:'Gana 25 combates.',ren:15,pr:()=>[totCombates(),25]},
 combates100:{n:'Perro viejo',d:'Gana 100 combates.',ren:40,cosm:'p:calavera',pr:()=>[totCombates(),100]},
 bajas500:{n:'Azote del cinturón',d:'Acaba con 500 enemigos.',ren:20,pr:()=>[totBajas(),500]},
 bajas2000:{n:'Plaga del vacío',d:'Acaba con 2000 enemigos.',ren:50,pr:()=>[totBajas(),2000]},
 partidas10:{n:'Siempre vuelve',d:'Juega 10 partidas.',ren:20,pr:()=>[LEG.rec.partidas||0,10]},
 sector3:{n:'Hasta la frontera',d:'Llega al tercer sector.',ren:15,pr:()=>[Math.max(LEG.rec.sector||0,enCurso()?P.sector:0),3]},
 capitanes:{n:'Mesa de capitanes',d:'Desbloquea a todos los capitanes.',ren:20,pr:()=>[LEG.caps.length,Object.keys(CAPITANES).length]},
 naves:{n:'Coleccionista de cascos',d:'Juega una partida con cada carguero de serie.',ren:30,pr:()=>[(LEG.rec.naves||[]).filter(id=>SHIPS.some(s=>s.id===id&&!s.precio)).length,SHIPS.filter(s=>!s.precio).length]},
 nivel10:{n:'Lobo de mar',d:'Sube a tu capitán a nivel 10 en una partida.',ren:20,ok:()=>enCurso()&&P.cap.nivel>=10},
 veterano:{n:'Mano derecha',d:'Sube a un tripulante a nivel 5.',ren:20,ok:()=>enCurso()&&P.trip.some(c=>c.nv>=5)},
 tripulacion:{n:'Barco lleno',d:'Lleva 5 tripulantes a la vez.',ren:15,ok:()=>enCurso()&&P.trip.length>=5},
 escuadrilla:{n:'Escuadrilla',d:'Lleva 4 cazas a la vez.',ren:15,ok:()=>enCurso()&&P.flota.length>=4},
 rico:{n:'Bolsillos llenos',d:'Junta 1000 créditos a la vez.',ren:15,ok:()=>enCurso()&&P.rec.cr>=1000},
 astillero:{n:'Obra maestra',d:'Lleva una mejora de la nave al máximo.',ren:15,ok:()=>enCurso()&&RANURA_MAX(P)},
 reto:{n:'Contra las cuerdas',d:'Supera una condición de partida.',ren:20,pr:()=>[(LEG.retos||[]).length,1]},
 retos:{n:'Sin excusas',d:'Supera todas las condiciones de partida.',ren:60,pr:()=>[(LEG.retos||[]).length,Object.keys(RETOS).length]},
 marca1:{n:'Marcado',d:'Desbloquea la primera marca de Ojo Rojo.',ren:20,pr:()=>[LEG.marcaMax||0,1]},
 marca3:{n:'Marcado a fuego',d:'Desbloquea la tercera marca de Ojo Rojo.',ren:60,pr:()=>[LEG.marcaMax||0,3]},
 leviatan:{n:'Lo que duerme abajo',d:'Completa la cadena del Leviatán.',ren:50,pr:()=>[LEG.lev||0,4]}
};
const logroHecho=(l,id)=>l.ok?l.ok():l.pr?l.pr()[0]>=l.pr()[1]:false;

/* dar premios: si ya tienes lo de la taquilla, se cambia por renombre */
function darPremio(o,lista){let ren=o.ren||0;
 if(o.cap){if(LEG.caps.includes(o.cap))ren+=40;else{LEG.caps.push(o.cap);if(lista)lista.push('Capitán: '+CAPITANES[o.cap].n)}}
 if(o.cosm){if(!desbloquearCosm(o.cosm))ren+=40;else if(lista)lista.push(nombreCosm(o.cosm))}
 if(ren){LEG.renombre+=ren;LEG.total+=ren}return ren}
function darLogro(id,silencio){LEG.logros=LEG.logros||[];if(LEG.logros.includes(id)||!LOGROS[id])return;LEG.logros.push(id);
 const l=LOGROS[id],cos=[],ren=darPremio(l,cos);if(P){P.logrosNuevos=P.logrosNuevos||[];P.logrosNuevos.push(id)}
 if(!silencio)avisoLogro('LOGRO',l.n,[ren?'+'+ren+' de renombre':'',...cos].filter(Boolean).join(' · '));comprobarRango(silencio)}
function comprobarLogros(silencio){const antes=(LEG.logros||[]).length+'/'+(LEG.rango||0);
 for(const id in LOGROS){const l=LOGROS[id];if(!(LEG.logros||[]).includes(id)&&logroHecho(l,id))darLogro(id,silencio)}comprobarRango(silencio);
 if(antes!==(LEG.logros||[]).length+'/'+(LEG.rango||0))guardarLegado()}
function comprobarRango(silencio){LEG.rango=LEG.rango||0;let r;
 while((r=rangoAct())>LEG.rango){LEG.rango++;const R=RANGOS[LEG.rango];darPremio(R,[]);if(P){P.rangosNuevos=P.rangosNuevos||[];P.rangosNuevos.push(LEG.rango)}
  if(!silencio)avisoLogro('NUEVO RANGO',R.n,textoPremioRango(R))}}

/* avisos dorados en cola, para que no se pisen */
const COLA_AV=[];let avisando=0;
function avisoLogro(tag,n,premio){COLA_AV.push([tag,n,premio]);if(!avisando)sigAviso()}
function sigAviso(){const a=COLA_AV.shift();if(!a){avisando=0;return}avisando=1;
 const d=document.createElement('div');d.className='logro-aviso';d.innerHTML=`<span class="tag au">${a[0]}</span><b>${a[1]}</b>${a[2]?`<span class="nota">${a[2]}</span>`:''}`;(document.getElementById('juego')||UI).appendChild(d);sfx('logro');
 setTimeout(()=>{d.remove();sigAviso()},3400)}

/* registro de lo que pasa en combate (lo llama terminar) */
function logrosCombate(victoria,jefe,vidaPct){if(!victoria)return;LEG.rec.jefesV=LEG.rec.jefesV||[];
 if(jefe&&!LEG.rec.jefesV.includes(jefe))LEG.rec.jefesV.push(jefe);
 if(jefe&&vidaPct>.5)darLogro('intacto');comprobarLogros()}

/* «Hoja de servicio» del legado (rango, récords y logros) */
/* «Hoja de servicio» del legado: rango con su escala y récords a la izquierda, logros a la derecha */
function htmlHoja(){const r=rangoAct(),R=RANGOS[r],S=RANGOS[r+1],hechos=LEG.logros||[];
 const barra=S?Math.round((LEG.total-R.min)/(S.min-R.min)*100):100;
 return`<div class="leg-hoja"><div class="col" style="gap:.8cqw"><div class="panel rango-panel col" style="align-items:stretch;gap:.3cqw"><span class="tag au">RANGO ${r+1} DE ${RANGOS.length}</span><h3 class="dorado" style="margin:0">${R.n}</h3>
  <div class="barra-rango"><i style="width:${barra}%"></i></div><span class="nota">${S?`${LEG.total} / ${S.min} de renombre total para <b>${S.n}</b>: ${textoPremioRango(S)}.`:'Has llegado a lo más alto.'}</span>
  <div class="leg-escala">${RANGOS.map((x,k)=>`<div class="${k<r?'ya':k===r?'act':''}"><span>${k===r?'▶ ':''}${x.n}</span><span>${x.min}</span></div>`).join('')}</div></div>
  <div class="panel col" style="gap:.3cqw;align-items:stretch"><span class="tag au">RÉCORDS</span><div class="stats"><span class="dim">Partidas</span><span>${LEG.rec.partidas}</span><span class="dim">Victorias</span><span>${LEG.rec.victorias}</span><span class="dim">Sector más lejano</span><span>${LEG.rec.sector}</span><span class="dim">Combates ganados</span><span>${LEG.rec.combates}</span><span class="dim">Renombre total</span><span>${LEG.total}</span><span class="dim">Trofeos</span><span>${trofeos()}</span></div></div></div>
  <div class="col" style="gap:.5cqw"><div class="fila" style="justify-content:space-between"><span class="tag au">LOGROS · ${hechos.length} / ${Object.keys(LOGROS).length}</span><button class="sec" data-a="bit">Abrir la bitácora</button></div>
  <div class="grid g2">${Object.entries(LOGROS).map(([id,l])=>{const h=hechos.includes(id),p=l.pr&&!h?l.pr():null;
  return`<div class="item logro${h?' hecho':''}"><div class="col" style="gap:.1cqw;flex:1"><b${h?' class="au"':''}>${l.n}</b><span class="nota">${l.d}</span><span class="nota ${h?'vd':'dim'}">${[l.ren?'+'+l.ren+' renombre':'',l.cosm?nombreCosm(l.cosm):'',l.cap?'Capitán: '+CAPITANES[l.cap].n:''].filter(Boolean).join(' · ')}</span></div>${h?'<span class="tag vd">HECHO</span>':p&&p[1]>1?`<span class="tag">${Math.min(p[0],p[1])}/${p[1]}</span>`:''}</div>`}).join('')}</div></div></div>`}
/* pantalla final: la barra de rango sube desde donde empezó la partida, y debajo lo conseguido */
function htmlRangoFin(tot0){const r0=rangoDe(tot0),r1=rangoAct(),L=(P.logrosNuevos||[]).map(id=>LOGROS[id]),Rn=(P.rangosNuevos||[]).map(i=>RANGOS[i]);
 return`<div class="rango-fin" data-t0="${tot0}" data-t1="${LEG.total}"><div class="fila" style="justify-content:space-between;flex-wrap:nowrap"><span class="tag au rango-n">${RANGOS[r0].n.toUpperCase()}</span><span class="nota rango-c"></span></div><div class="barra-rango"><i></i></div></div>
 ${Rn.length||L.length?`<div class="logros-fin">${[...Rn.map(R=>['NUEVO RANGO',R.n,textoPremioRango(R),1]),...L.map(l=>['LOGRO',l.n,[l.ren?'+'+l.ren:'',l.cosm?nombreCosm(l.cosm):'',l.cap?'Capitán: '+CAPITANES[l.cap].n:''].filter(Boolean).join(' · ')])].map(([t,n,pr,r],i)=>`<div class="logro-fin${r?' rango':''}" style="animation-delay:${1.6+i*.3}s"><span class="tag${r?' au':''}">${t}</span><b class="au">${n}</b><span class="nota">${pr}</span></div>`).join('')}</div>`:''}`}
function animarRango(){const el=UI.querySelector('.rango-fin');if(!el)return;const t0=+el.dataset.t0,t1=+el.dataset.t1,b=el.querySelector('.barra-rango i'),nm=el.querySelector('.rango-n'),cn=el.querySelector('.rango-c'),ini=performance.now();let rv=rangoDe(t0);
 const pinta=v=>{const r=rangoDe(v),R=RANGOS[r],S=RANGOS[r+1];if(r!==rv){rv=r;nm.textContent=R.n.toUpperCase();el.classList.remove('sube');void el.offsetWidth;el.classList.add('sube');sfx('logro')}
  b.style.width=(S?Math.min(100,(v-R.min)/(S.min-R.min)*100):100)+'%';cn.textContent=S?`${Math.round(v)} / ${S.min} para ${S.n}`:'Rango máximo'};
 pinta(t0);const paso=()=>{const k=Math.min(1,Math.max(0,(performance.now()-ini-900)/1600));pinta(t0+(t1-t0)*(1-Math.pow(1-k,3)));if(k<1&&UI.contains(el))requestAnimationFrame(paso)};requestAnimationFrame(paso)}
/* al cargar: cuenta lo que ya se había hecho antes de que existieran los logros */
/* quien ya tenía el logro o el rango antes de que dieran capitán, lo recibe ahora */
for(const[id,l]of Object.entries(LOGROS))if(l.cap&&(LEG.logros||[]).includes(id)&&!LEG.caps.includes(l.cap))LEG.caps.push(l.cap);
RANGOS.forEach((r,i)=>{if(r.cap&&(LEG.rango||0)>=i&&!LEG.caps.includes(r.cap))LEG.caps.push(r.cap)});
comprobarLogros(true);
