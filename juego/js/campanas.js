/* La Sombra del Leviatán: campañas como datos
   Cada campaña tiene sus sectores (con su lugarteniente, su jefe y su estilo de fondo), su perseguidor,
   su dificultad por sector, sus escenas y sus trofeos. La partida guarda en P.campana cuál se juega.
   Añadir una campaña es añadir una entrada a CAMP_DATOS y encender su cara en CAMPANAS (js/estado.js).
   Campos de cada sector:
     n, d: nombre y descripción · planeta, pc: tipo y colores de sus planetas · jefe: clave del jefe (ENEM y spr)
     esp: estilo de espacio para fondos (1 Kessa, 2 Velo, 3 Frontera) · elite(s,sec) y combJefe(s,sec): combates
   Campos de la campaña:
     sectores · escala: vida de los enemigos por sector · perseguidor: n, corto, de, barra, alcanza, emboscada (opcional)
     esc: prefijo de sus escenas en ESCENAS (vacío = las de siempre) · victoria: cinemática final (opcional) */
/* un sitio con su preposición y su artículo: «en la Nebulosa del Velo», «del Cinturón de Kessa», «a las Salas de Cristal» */
const conPrep=(p,n)=>{const m=/^(El|La|Los|Las) (.+)$/.exec(n),a=m?m[1].toLowerCase():/^\S*a\b/.test(n)?'la':'el',r=m?m[2]:n;return(a==='el'&&p!=='en'?(p==='a'?'al ':'del '):p+' '+a+' ')+r};
const CAMP_DATOS={
 ojorojo:{n:'La Carta del Vacío',sectores:SECTORES,escala:[1,1.5,1.85],escEsp:[.95,1.15,1.75],escPie:[1,1.1,1.35],esc:'',victoria:'acorazado',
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
/* ---------- enganches de las campañas (todos opcionales) ----------
   De sector: trasSalto(msgs,n) tras cada salto · marcaNodo(n) → {icono, oculto, gris} para dibujar el destino ·
              rutaVisible(l) → false si la ruta no se ve ni se puede usar.
   De campaña: actualiza(dt), dibujaSuelo(g) y dibujaAire(g) en cada fotograma de combate.
   GANCHOS: lo mismo, pero de cada archivo de campaña y en todos los combates (enemigos y peligros que pueden salir en cualquiera).
   Las rutas del mapa son [a, b, atajo, corriente, marcas]; marcas es un objeto (oculta, vista, cerrada, cristal…) que se guarda con la partida. */
const GANCHOS=[];
const ganchoSec=(k,...a)=>{const s=P&&P.mapa&&secDe(P.sector);return s&&typeof s[k]==='function'?s[k](...a):undefined};
const ganchoCamp=(k,...a)=>{const c=P&&campActual();return c&&typeof c[k]==='function'?c[k](...a):undefined};
function ganchosCombate(k,a){ganchoCamp(k,a);for(const G of GANCHOS)if(G[k])G[k](a)}
const marcasRuta=l=>l[4]||(l[4]={});
const rutaOk=l=>ganchoSec('rutaVisible',l)!==false;
/* tipos de arma de las campañas: ARMA_TIPOS[tipo](A,w,p,cs,cad,dmg,alc,pb) dispara el arma en combate */
const ARMA_TIPOS={};
