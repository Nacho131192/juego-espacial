# El juego entero, en cómic: «tinta negra»

Nacho eligió el estilo cómic para los combates el 25-12-2026 (`herramientas/combate/estilos.html`, opción C) y, para todo lo demás, la **opción B, «tinta negra»** (`herramientas/comic/menus.html`). Pidió hacer todas las fases seguidas, sin paradas. **Está hecho entero en la versión 0.63.1.**

La rama **`salvavidas-antes-del-comic`** guarda el juego como estaba antes (0.62.2): no se toca.

## Las reglas del estilo
- **Base negra y un color por campaña:** naranja (Ojo Rojo), azul (Leviatán), verde bilis (Enjambre), violeta (Velo) y turquesa (Arca). Están en `ACENTOS` (`js/tinta.js`) y en las variables `--a`, `--a2` y `--a3` de `css/tinta.css`.
- **Amarillo:** solo lo elegido y el botón principal.
- **Rojo vivo:** solo las balas enemigas.
- **Diagonales** en losas, botones y títulos; el texto que se lee, siempre recto.
- **Tinta:** contorno grueso en quien juega y en los jefes, medio en el resto, fino en el fondo. Sombras con trama de puntos, no con degradados.
- **Rótulos** («¡BUM!»): solo en explosiones grandes, muertes de jefe y golpes que cambian el combate.
- **Letra:** Jersey 10 en títulos, botones y bocadillos; IBM Plex Sans Condensed en lo que se lee despacio. Mayúsculas solo al empezar la frase.

## Qué se hizo en cada fase
1. **Guía de estilo y propuestas.** Las dos páginas de `herramientas/` de arriba.
2. **Dibujos y piezas.** Un motor de tinta (`entinta` en `js/gfx.js`) repasa todos los dibujos al crearlos: contorno, colores planos y trama. Iconos, retratos y botones, rehechos.
3. **Combate en tierra y abordajes.** Disparos, golpes, explosiones, rótulos, muertes, bocadillos y marcador (`js/tinta-combate.js`).
4. **Menús.** Todas las pantallas (`css/tinta.css`), la portada con el ojo (`js/titulo.js`), la carta del sector, los tenderos (`js/tenderos.js`) y las 31 láminas (`img/`).
5. **Momentos grandes.** La presentación de cada jefe a página completa, el cambio de sector, la victoria, la derrota, los cofres y el barrido entre pantallas (`js/tinta-momentos.js`, `js/transicion.js`).
6. **Escenarios.** Los fondos pasan por `js/tinta-fondos.js`: suelos, espacio y fondos de jefe.
7. **Repaso.** Rendimiento (si el aparato baja de 37 cuadros por segundo, el combate quita solo los adornos que más pintan: `mideLigero`), «Texto grande», «Menos destellos», 19 tamaños de pantalla y controles táctiles en tabletas y móviles 16:9.
8. **Cinemáticas en viñetas.** Las 18 películas se leen como páginas de cómic con bocadillos (`js/comic.js`), y el prólogo jugable y la intro van a tinta.

## Decisiones tomadas sin preguntar (se pueden cambiar)
- **Las cinemáticas ya no llevan voces,** solo música, ambiente y efectos. El prólogo jugable sí las conserva. Las voces siguen guardadas en `audio/voces/` y las películas animadas siguen funcionando: `cinematicaA1(fin,{peli:'a2',video:1})`. Si se prefieren las películas, basta con quitar una condición en `js/cine-a1.js`.
- La presentación del jefe dura 2,6 s, se acorta con un toque y no sale si están apagadas las «Escenas de historia».
- La pausa táctil está ahora arriba a la derecha, lejos del botón de habilidad.
- El Archivo del Velo tiene siempre sus tres memorias (antes, uno de cada veinte mapas salía con menos).
- Se quitó la opción «Efecto de monitor»: no pinta nada con este estilo.

## Las viñetas, contadas de nuevo (0.64.0)
Nacho pidió revisar que todo quedara bien contado, sin perder historia y sin agobiar. La primera versión repartía cada película sola: no se perdía ninguna frase, pero sí los gestos (la mano que coge la carta, Hask huyendo, el reflejo que cambia), el encuadre lo elegía el ordenador y la tinta dejaba caras y colores irreconocibles. Ahora:
- **El guion gráfico está escrito a mano** en `js/comic-guion.js`: página a página, qué momento se pinta, desde dónde se mira, qué frase lleva y quién la dice. Las reglas están arriba del archivo.
- **Medida:** cuatro viñetas por página como mucho (cinco o seis si casi todas son mudas), dos textos por viñeta y nunca más de 60 palabras por página. Las frases largas se parten entre viñetas.
- **Los bocadillos salen de quien habla** y se colocan solos (`coloca`, en `js/comic.js`): no tapan su cara, no se pisan y respetan el orden de lectura en cualquier tamaño.
- **Quien aparece por primera vez lleva su nombre** (Ámbar, Tobías, Salmodia, Venn, Hask, el Comprador), y el narrador dice en una línea lo que antes contaba el movimiento. Son 19 frases cortas nuevas, marcadas con `tx`.
- **Zhe escribe en su pizarra** hasta que recupera la voz, como pedía la biblia, y el diario del final se lee en su página.
- **Otra tinta para las viñetas** (`entintaVineta`, en `js/tinta-fondos.js`): respeta el color y las caras.
- Si una partida trae un plano o una frase que el guion no nombra, entra igualmente detrás de lo suyo.

## Lo que falta
- **Que Nacho lo juegue.** Sobre todo en su móvil: el rendimiento solo se ha medido en un ordenador sin tarjeta gráfica y con la CPU frenada. Ahí, los combates a pie van un tercio más lentos que en la 0.62.2 (32 cuadros por segundo frente a 47); con la gráfica de un móvil debería notarse mucho menos, pero no está comprobado.
- El menú provisional «Revisar cinemáticas» enseña ahora las páginas, no las películas.
