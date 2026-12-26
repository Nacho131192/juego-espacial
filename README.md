# Juego espacial

Juego de un capitán que viaja por el espacio abordando naves, planetas y bases para conseguir botín y materiales. Combate por oleadas en arena (estilo Brotato), mejoras de equipo, nave y armas, y contratación de tripulación. Pixel art.

## Historia

La ambientación, las campañas previstas y los ganchos abiertos están en [docs/historia.md](docs/historia.md). El plan de la campaña del Leviatán (la principal, en preparación) está en [docs/campana-leviatan.md](docs/campana-leviatan.md). Antes de escribir diálogos, eventos o campañas nuevas, hay que revisarla. Lo que queda pendiente (cinemáticas, resolución de los píxeles, abordajes nuevos, revisión y equilibrio) está en [docs/pendientes.md](docs/pendientes.md).

## Idiomas

El juego se escribe en español y se publica también en inglés. Al añadir o cambiar un texto hay que poner su traducción en `herramientas/idiomas/en/`: `node herramientas/idiomas/revisa.js` dice qué falta. Está todo explicado en [docs/idiomas.md](docs/idiomas.md).

## Maquetas

`maquetas/index.html`: se abre directamente en el navegador. Incluye tres variantes jugables del combate, el mapa de sector y la pantalla de taller y tripulación.

## Versión

El juego usa versiones `0.MENOR.PARCHE` mientras esté en desarrollo; no pasa a 1.0 hasta que se decida publicarlo. La versión se ve en la pantalla de inicio y va en cada archivo de `juego/index.html` (`?v=0.5.0`), para que el navegador descargue siempre la versión nueva entera y no mezcle archivos viejos con nuevos.

Antes de cada subida:

```
node herramientas/juntar.js            # junta juego/js y juego/css en juego/dist: hay que pasarlo tras cada cambio para verlo
node herramientas/version.js parche    # arreglos y ajustes: 0.5.0 → 0.5.1
node herramientas/version.js menor     # algo nuevo: 0.5.3 → 0.6.0
```

Hay una prueba que falla si algún archivo se queda sin la versión actual.

## Pruebas automáticas

`pruebas/ejecutar.js` abre el juego en un Chromium sin ventana, juega los flujos importantes (partida nueva, guardado, los tres tipos de combate, los seis jefes, legado, destinos, mejoras de la nave, escenarios y pantallas de móvil) y falla si algo se atasca o salta un error.

Preparación, una sola vez (necesita Node.js; Playwright es gratuito):

```
npm install
npx playwright install chromium
```

Uso:

```
npm run pruebas                         todas
node pruebas/ejecutar.js combate        solo las que contienen «combate»
npm run pruebas:lento                   además, tiempo de los escenarios con la CPU 4 veces más lenta
```

En GitHub se ejecutan solas en cada subida a `main` (pestaña Actions), repartidas en cuatro tandas a la vez (`--parte=1/4`…).

### Adaptación a pantallas

`node pruebas/pantallas.js [tamaños] [pantallas]` recorre todas las pantallas del juego en 19 tamaños (móviles, tabletas, ordenadores y texto grande) y dice qué botón queda fuera, tapado o pequeño para el dedo, qué texto se sale de su caja y qué controles se pisan. Con `FOTOS=carpeta` guarda además una captura de cada una.

## Simulador de equilibrio

`node pruebas/equilibrio.js [partidas]` juega combates enteros con el piloto automático (sin dibujar y a toda velocidad) con equipos típicos de cada sector, y muestra victorias, duración, vida restante y botín de cada tipo de combate. También mide las cuotas y los objetivos cumplidos. Con `--presion` saca la tabla de presión del espacio; con `MODO=quieto` y `MODO=pacifista` comprueba que no se gana sin moverse ni sin disparar. Sirve para comprobar el efecto de cambiar números en `juego/js/datos.js`. Es un bot: juega peor que una persona en unas cosas y mejor en otras, así que vale más para comparar que como cifra absoluta.

## Láminas e iconos

Las imágenes de `juego/img/` (estaciones y eventos) y de `juego/iconos/` no se dibujan a mano: salen del código del juego. Solo hay que rehacerlas si cambian los decorados o las figuras (usan Playwright):

```
node herramientas/laminas/genera.js              las 31 láminas (unos 40 s)
node herramientas/laminas/genera.js est_velo     solo una
node herramientas/laminas/iconos.js              los iconos de la aplicación
node herramientas/sonido/nivelar.js              mide todo el sonido y escribe sus volúmenes (1 minuto)
node herramientas/sonido/grabar.js pelea.wav leviatan jefe 3 40   graba lo que suena en una pelea
```

## El tráiler

Se monta con el propio juego: una cámara que controla el reloj rueda peleas de verdad y cinemáticas fotograma a fotograma, y una partitura única dice qué se ve, qué se lee y qué se oye. El plan completo, con guion técnico, formatos y control de calidad, está en [docs/trailer.md](docs/trailer.md). Necesita Playwright, ffmpeg y Python con numpy:

```
bash herramientas/trailer/todo.sh carpeta                 todo: tomas, sonido, los 12 vídeos, subtítulos y revisión (unos 9 GB y media hora)
bash herramientas/trailer/todo.sh carpeta vertical        solo una pieza
IDIOMA=en bash herramientas/trailer/todo.sh carpeta master    en inglés y sin voces: master.en.mp4
node herramientas/trailer/rodar.js carpeta --prueba       las tomas en pequeño, para elegir
node herramientas/trailer/montar.js master tomas hoja.jpg --cada .5     hoja de contactos
```

Los vídeos no se guardan en el repositorio. Las trece voces sí, en `herramientas/trailer/voces/`: se piden, se miden y se montan con `herramientas/trailer/voces.py` (ElevenLabs a través de Pollinations; cobra por uso), y su ficha está en [docs/voces/trailer-voces.md](docs/voces/trailer-voces.md).

## Voces del prólogo

Las voces de la cinemática del prólogo están en `juego/audio/voces/prologo/` (41 archivos MP3). Se generaron una sola vez con ElevenLabs v3 a través de Pollinations con `herramientas/voces_prologo.py`, que tiene el guion y el reparto de voces. Para regenerar una frase: `python herramientas/voces_prologo.py nombre_del_archivo` (necesita la variable `POLLINATIONS_API_KEY`; el servicio cobra por uso). El script explica cómo escribir los prompts.
