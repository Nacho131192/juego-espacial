/* La Sombra del Leviatán: tripulantes legendarios.
   Salen en los cofres de hierro (rara vez) y de oro. Una vez conseguidos quedan en el legado y se embarcan en los preparativos.
   Tienen las dos ramas de su rol a la vez, empiezan en nivel 3 y no aparecen en las estaciones. */
const _LG={glow:1};
Object.assign(TRIPS,{
 vesna:{n:'Vesna Ceniza',rol:'artillera',arte:0,leg:1,sueldo:6,precio:0,d:'Ráfagas de cuatro disparos con mucho más alcance que cualquier artillera.',
  map:{'#7a4a2a':'#2a2a30','#8a2a3a':'#1a1a20','#2e4a3a':'#2a2a2a'},
  extra:f=>[['r',9.6,5.4,7.6,1.8,'#ff3030',_LG],['l',6.5,12.6,19,22,1,'#a8781e'],...[0,1,2,3,4].map(i=>['r',8+i*2.3,14+i*1.7,1,1.6,'#ffd34d']),
   ['r',18,21.2,10,3.4,'#3a3f48'],['r',26,21.6,4,1,'#5a6070'],['r',26,23,4,1,'#5a6070'],['r',29,21.4,1,2.8,'#ff9a3c',_LG]]},
 krell:{n:'Krell-7',rol:'mecanico',arte:1,leg:1,sueldo:5,precio:0,d:'Androide de mantenimiento: repara el doble y afina tus armas.',
  map:{'#c98e6e':'#a8b0bc','#f0c8a8':'#dce4f0','#b07a5a':'#7a8290','#8a5a34':'#3a3f48','#6e4628':'#2a2f38'},
  extra:f=>[['r',9.6,5.6,8,1.6,'#2a2a30'],['r',10,6,7.2,.8,'#5ce1ff',_LG],['r',13,.4,.8,2.6,'#8a929e'],['e',13.4,.6,.9,.9,'#ff4d4d',_LG],['r',9.6,8.8,1,1,'#5a6070'],['r',16.6,8.8,1,1,'#5a6070']]},
 ambar:{n:'Hermana Ámbar',rol:'medica',arte:2,leg:1,sueldo:7,precio:0,d:'Cura a la tripulación y a ti, y sus disparos salpican.',
  map:{'#4a3488':'#e8e4dc','#6a4aae':'#f4f0e8','#3a2a5a':'#c8c0b0','#2e1e66':'#a89878'},
  extra:f=>[['e',14,1.2,6,1.3,'#ffd34d',{glow:1,o:.9}],['e',14,1.2,4.4,.6,'#fff0b0',{glow:1,o:.6}],['l',8,13,20,23,.8,'#c8a040']]},
 gorrak:{n:'Gorrak el Muro',rol:'abordador',arte:3,leg:1,sueldo:6,precio:0,d:'Una montaña con escudo: golpea fuerte y rápido, alcanza a los de alrededor y aguanta mucho.',
  map:{'#c98e5e':'#8a6a50','#e0a87a':'#a8886a','#a8704a':'#6a4a38'},
  extra:f=>[['e',13.5,4.2,4.6,3.4,'#7a8290'],['r',9,5.6,9,1.2,'#1a1a20'],['p',[9.2,2.6,6.4,0,8,3.4],'#e8e0d0'],['p',[17.8,2.6,20.6,0,19,3.4],'#e8e0d0'],
   ['e',7,13,3.4,2.4,'#7a8290'],['e',20,13,3.4,2.4,'#7a8290'],['p',[-.5,14,6,14,6,26,2.75,29,-.5,26],'#5a6070'],['p',[.5,15,5,15,5,25.4,2.75,27.6,.5,25.4],'#8a929e'],['e',2.75,20,1.2,1.2,'#ffd34d']]}});
const LEGENDARIOS=Object.keys(TRIPS).filter(k=>TRIPS[k].leg);
const esLeg=c=>!!(c&&TRIPS[c.id]&&TRIPS[c.id].leg);
/* un legendario tiene las dos ramas de su rol */
const tieneRama=(c,id)=>c.rama===id||(esLeg(c)&&ROLES[c.rol].ramas.some(r=>r.id===id));
const legTiene=id=>(LEG.legend||[]).includes(id);
function embarcarLegendario(P,id){if(!TRIPS[id]||!legTiene(id)||P.reto==='solitario'||P.trip.some(c=>c.id===id))return null;
 const c=nuevoTrip(P,id,100);c.nv=3;c.rama='leyenda';registrarTrip(c);return c}
