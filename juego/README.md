# Capitán del vacío

Juego de piratas espaciales en pixel art. Combate por oleadas con disparo automático, mapa de sector, nave mejorable, tripulación y legado entre partidas.

## Cómo jugarlo

Abre `index.html` en el navegador. No necesita instalar nada ni servidor.

- Mover: WASD o flechas, o mantener pulsado el ratón.
- En móvil: juega en horizontal; pon el dedo en cualquier parte y arrástralo (mando virtual). Botón de pausa abajo a la derecha. En el título hay «Pantalla completa».
- Pausa: Esc.
- La partida se guarda sola en el navegador (localStorage).

## Archivos

| Archivo | Qué contiene |
|---|---|
| `js/gfx.js` | Motor de pixel art: rasterizado, sombreado, densidad x2 |
| `js/arte.js` | Sprites hechos con primitivas (personajes, naves, cazas, jefes) |
| `js/fondos.js` | Fondos de combate y mapa |
| `js/datos.js` | Todos los números de equilibrio: capitanes, armas, objetos, tripulación, nave, enemigos, sectores, eventos |
| `js/estado.js` | Partida, guardado automático y legado |
| `js/registro.js` | Registro de sprites e iconos |
| `js/sonido.js` | Efectos sintetizados con WebAudio |
| `js/mapa.js` | Generación y dibujo del mapa de sector, saltos |
| `js/combate.js` | Motor de combate (a pie, naves y planetas) |
| `js/pantallas.js` | Menús e interfaz |
| `js/principal.js` | Arranque, bucle y controles |

Para retocar el equilibrio, casi todo está en `js/datos.js`.

Fuentes incluidas: Jersey 10 y Silkscreen (licencia SIL Open Font License, uso libre).
