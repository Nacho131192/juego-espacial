/* Capitán del vacío: campañas como datos
   Cada campaña tiene sus sectores (con su lugarteniente, su jefe y su estilo de fondo), su perseguidor,
   su dificultad por sector, sus escenas y sus trofeos. La partida guarda en P.campana cuál se juega.
   Añadir una campaña es añadir una entrada a CAMP_DATOS y encender su cara en CAMPANAS (js/estado.js).
   Campos de cada sector:
     n, d: nombre y descripción · planeta, pc: tipo y colores de sus planetas · jefe: clave del jefe (ENEM y spr)
     esp: estilo de espacio para fondos (1 Kessa, 2 Velo, 3 Frontera) · elite(s,sec) y combJefe(s,sec): combates
   Campos de la campaña:
     sectores · escala: vida de los enemigos por sector · perseguidor: n, corto, de, barra, alcanza, emboscada (opcional)
     esc: prefijo de sus escenas en ESCENAS (vacío = las de siempre) · victoria: cinemática final (opcional) */
const CAMP_DATOS={
 ojorojo:{n:'La Carta del Vacío',sectores:SECTORES,escala:[1,1.5,1.85],esc:'',victoria:'acorazado',
  fin:{t:'El Almirante ha caído',d:'Eres la leyenda más temida de los tres sectores. Las cantinas cantarán tu nombre.'},
  perseguidor:{n:'La banda de Ojo Rojo',corto:'Ojo Rojo',de:'de Ojo Rojo',barra:'Ojo Rojo te persigue',alcanza:'¡La banda de Ojo Rojo te ha alcanzado!'}}};
/* texto de la pantalla de victoria si la campaña no trae el suyo */
const FIN_GENERICO={t:'Campaña superada',d:'La carta guarda una luz más.'};
for(const c of Object.values(CAMP_DATOS))c.fin=c.fin||FIN_GENERICO;
const campDe=id=>CAMP_DATOS[id||CAMPANA]||CAMP_DATOS[CAMPANA];
/* la campaña de la partida en curso (o la de Ojo Rojo si no hay partida) */
const campActual=()=>campDe(P&&P.campana);
const sectoresDe=(Q=P)=>campDe(Q&&Q.campana).sectores;
const secDe=(s,Q=P)=>sectoresDe(Q)[s-1];
const numSectores=(Q=P)=>sectoresDe(Q).length;
const ultimoSector=(Q=P)=>!!Q&&Q.sector>=numSectores(Q);
/* estilo de espacio del sector (los fondos y la carta de navegación solo saben dibujar tres) */
const estiloSector=s=>(P&&secDe(s)&&secDe(s).esp)||Math.max(1,Math.min(3,s));
const pers=()=>{const s=P&&secDe(P.sector);return(s&&s.perseguidor)||campActual().perseguidor};
const minus=t=>t[0].toLowerCase()+t.slice(1);
/* clave de una escena de la campaña: «jefe1» es «jefe1» en la de Ojo Rojo y, por ejemplo, «lev_jefe1» en otra */
const escId=k=>campActual().esc+k;
