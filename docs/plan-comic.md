# El juego entero, en cómic

Nacho eligió el estilo C (cómic) para los combates el 25-12-2026, tras ver `herramientas/combate/estilos.html`, y quiere llevarlo a todo el juego.
La rama **`salvavidas-antes-del-comic`** guarda el juego como estaba antes (0.62.2): no se toca.

Cada fase se sube a `main` y tiene que dejar el juego entero y jugable. Mientras dure, habrá partes en cómic y partes sin él.

1. **Guía de estilo y menús** (sin tocar el juego). Tres propuestas con título, mapa, estación y nave en `herramientas/comic/menus.html`: A página de tebeo, B tinta negra, C cartel de piratas. **A la espera de que Nacho elija.**
2. **Personajes, naves, bichos, retratos e iconos.** Contorno y colores planos para los 139 dibujos a la vez y retoque a mano de los que salgan mal. De paso, la prueba inestable de la garra del Arca.
3. **Combate en tierra y abordajes.** Disparos, explosiones, rótulos, golpes, paso de seis fotogramas, muertes y marcador, con los suelos de Ojo Rojo.
4. **Menús.** Las 63 pantallas de `pruebas/pantallas.js`, en sus 19 tamaños.
5. **Título, mapa, láminas y transiciones.** Las 31 láminas, la victoria y la derrota.
6. **Espacio, jefes y el resto de escenarios,** campaña por campaña.
7. **Repaso final.** Rendimiento en el móvil, legibilidad y «Menos destellos».

Aparte, para después: las **cinemáticas**. Propuesta: viñetas con bocadillos en vez de películas, sin voces.

## Lo que ya se sabe
- Un paso automático (quitar texturas, escalonar el color y poner contorno: `vivo` y `contorno` en `herramientas/combate/figuras.js`) deja bien naves, bichos, iconos y personas.
- Los fondos del espacio salen aceptables; los suelos de interior, mal: hay que redibujarlos.
- Las láminas salen a medias: conviene volver a generarlas sin texturas.
- Se dibuja con trazos y luego se ajusta cada punto a una paleta corta (`lamina` en `herramientas/comic/arte.js`): tinta plana, sin suavizados, y rápido.

## Reglas comunes
- **Paletas:** cinco colores por campaña, además de la tinta (`CAMPS` en `herramientas/comic/pagina.js`).
- **Tinta:** contorno grueso en quien juega y en los jefes, medio en el resto, fino en el fondo.
- **Rojo vivo:** solo en las balas enemigas.
- **Rótulos** («¡BUM!»): solo en explosiones grandes, muertes de jefe y golpes que cambian el combate.
- **Letra:** Jersey 10 para títulos, botones y bocadillos; IBM Plex Sans Condensed para lo que se lee despacio.
