# Juego espacial

Juego de un capitán que viaja por el espacio abordando naves, planetas y bases para conseguir botín y materiales. Combate por oleadas en arena (estilo Brotato), mejoras de equipo, nave y armas, y contratación de tripulación. Pixel art.

## Maquetas

`maquetas/index.html`: se abre directamente en el navegador. Incluye tres variantes jugables del combate, el mapa de sector y la pantalla de taller y tripulación.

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

En GitHub se ejecutan solas en cada subida a `main` (pestaña Actions).
