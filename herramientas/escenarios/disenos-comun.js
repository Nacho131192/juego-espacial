/* Catálogo de escenarios de combate: registro y CONTRATO (lo usan los archivos disenos-<campaña>.js).
   Se dibuja con el motor del juego (juego/js/gfx.js, fondos.js, escenarios.js…), ya cargado en la página:
   cv2, raster, light, pixR, alfa, rngE, sueloE, paredesE, puertasE, lamparasE, sitiosE, nebulaE, siluetaE, PAL, LOCKS, WTE, W, H,
   escenaCubierta, escenaPlaneta, escenaEspacio, estiloSector…

ESCENARIOS.push({
  camp:'leviatan',                 // ojorojo | leviatan | enjambre | velo | arca
  tipo:'abordaje',                 // abordaje | tierra | espacio
  id:'ballenera',                  // único dentro de la campaña
  n:'Ballenera',                   // nombre que verá Nacho
  rol:'Dónde sale: abordajes a balleneras del sector 1 y 3…',
  actual:s=>escenaCubierta('mercante',null,s),   // el escenario que se usa hoy en ese combate (referencia)
  alts:{a:{n:'Cubierta de despiece',d:'Una o dos frases de lo que se ve.',f:s=>canvas},b:{…}}
});
Cada f(s) devuelve un lienzo de 640×360 lógicos hecho con cv2(W,H) (s = semilla: 1, 2, 3…; lo que varía con ella va con rngE).
REGLAS DEL COMBATE (no se pueden romper):
 - Abordajes: paredes de WTE=20 alrededor (paredesE) y las cuatro puertas de LOCKS (puertasE) libres: arriba y abajo en el centro, izquierda y derecha a media altura.
 - Nada que parezca un obstáculo en el centro (círculo de unos 95 px alrededor de W/2,H/2): ahí empieza el combate. sitiosE(rnd,n) da sitios seguros para decorado.
 - El suelo tiene que dejar leer a los personajes y las balas: contraste medio-bajo, nada de colores chillones en grandes superficies; lo vistoso, en bordes y detalles.
 - Termina con light(x,W,H,pools,viñeta) como el juego (pools: [x,y,radio,color,fuerza]).
 - Tiempo: cada escenario debe generarse en menos de ~150 ms en este ordenador (el juego tiene un límite de carga).
*/
const ESCENARIOS=[];
