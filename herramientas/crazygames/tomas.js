/* Las tomas del vídeo de muestra de CrazyGames, en el orden en que salen. Son las del tráiler (herramientas/trailer/tomas.js), más cortas.
   cam: a quién sigue la cámara, 'yo' el jugador, 'jefe' el jefe, 'dos' el punto medio · z: acercamiento (2: cada píxel del juego son dos) */
const T=require('../trailer/tomas.js');
const L=[['ab2',2.6,'yo',2],['ar_granada',2.4,'yo',2],['es1',2.5,'yo',1.5],['ar_singu',2.3,'yo',2],['je_colmenamadre',2.4,'dos',1],['ab5',2.5,'yo',2],['ca_acorazado',2.5,'dos',1]];
module.exports=L.map(([id,dur,cam,z])=>Object.assign(T.find(t=>t.id===id),{dur,cam,z}));
