/* La Sombra del Leviatán: versión del juego.
   0.MENOR.PARCHE mientras el juego esté en desarrollo (no llega a 1.0 hasta que se decida publicarlo).
   No se edita a mano: «node herramientas/version.js parche|menor» la sube aquí y en index.html,
   donde cada archivo lleva ?v=VERSIÓN para que el navegador descargue siempre la versión nueva entera. */
const VERSION='0.79.0';
/* el idioma de este código. En inglés lo cambia herramientas/juntar.js con los textos de herramientas/idiomas/en; aquí siempre es español */
const IDIOMA='es',LOCAL='es-ES';
/* el portal de juegos donde se publica ('crazygames') o nada, en la web propia. Lo pone la página que monta herramientas/crazygames/montar.js.
   Qué cambia y por qué: docs/crazygames.md */
const PORTAL=window.EN_PORTAL||'';
