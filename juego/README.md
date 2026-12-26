# La Sombra del Leviatán

Juego de piratas espaciales en pixel art. Combate por oleadas con disparo automático, mapa de sector, nave mejorable, tripulación y legado entre partidas.

## Cómo jugarlo

Abre `index.html` en el navegador. No necesita instalar nada ni servidor.

- Mover: WASD o flechas, o mantener pulsado el ratón.
- En móvil: juega en horizontal; pon el dedo en cualquier parte y arrástralo (mando virtual). La pausa está arriba a la derecha y el botón de la habilidad, abajo a la derecha (en los móviles alargados, en las bandas de los lados). En el título hay «Pantalla completa».
- Habilidad especial: Espacio (o el botón redondo en móvil).
- Pausa: Esc.
- Cuatro recursos: **créditos** (abordajes; para comprar, contratar y pagar los sueldos), **repuestos** (duelos de naves; para la nave, los cazas y el casco), **artefactos** (uno en cada planeta y otro por lugarteniente; suben de rango el arma que elijas, en las estaciones) y **combustible** (se compra; cada salto gasta). Al tocar la barra de arriba se explica cada uno.
- La primera partida empieza siempre con un prólogo guiado, sin preguntar; una vez dentro, en cuanto se sabe andar, sale el botón «Saltar tutorial». La primera vez que se llega a la carta, a una estación o a la nave, una guía enseña qué hacer paso a paso; a quien se salta el prólogo, también en su primer combate a pie, duelo, planeta y jefe. Se puede saltar, repetir o desactivar en Opciones.
- En español y en inglés: sale el idioma del navegador y se cambia en Opciones o en la portada. `index.html?idioma=en` lo abre en inglés.
- La partida se guarda sola en el navegador (localStorage).
- Con una cuenta (botón «Entrar o crear cuenta» en el título) también se guarda en Supabase y se sincroniza entre dispositivos. Ver `../supabase/README.md`.

## Archivos

| Archivo | Qué contiene |
|---|---|
| `js/version.js` | Versión del juego (0.x en desarrollo); la sube `herramientas/version.js` |
| `js/gfx.js` | Motor de pixel art: rasterizado, tinta (`entinta`) y letra en el lienzo, densidad x3 |
| `js/arte.js` | Sprites hechos con primitivas (personajes, naves, cazas, jefes) |
| `js/capitanes-arte.js` | Dibujo de los capitanes en tres cuartos, con piezas nombradas, arma propia y rasgos de cada uno |
| `js/tripulantes-arte.js` | Dibujo de los tripulantes: cinco plantillas en tres cuartos y los rasgos de cada uno |
| `js/enemigos-arte.js` | Dibujo de los enemigos a pie comunes: un pirata base en tres cuartos y sus ocho variantes |
| `js/cazas-enemigos.js` | Cazas enemigos propios de cada campaña, ligeros y pesados |
| `js/personas-arte.js` | Dibujo de las personas a pie de las campañas (balleneros, colonos, soldados de la Armada, jefes y lugartenientes) y la lista NUEVO2 con el tamaño de cada sprite redibujado |
| `js/criaturas-arte.js` | Dibujo de las criaturas: el bicho base y sus variantes, y las del Leviatán, el Enjambre y el Velo |
| `js/fondos.js` | Fondos de combate y mapa |
| `js/tinta-fondos.js` | Pasa a tinta los fondos de combate y del mapa |
| `js/datos.js` | Todos los números de equilibrio: capitanes, armas, objetos, tripulación, nave, enemigos, sectores, eventos |
| `js/estado.js` | Partida, guardado automático y legado |
| `js/escenarios.js` | Escenarios de combate por facción (normal y de jefe), salas de abordaje, espacio según el encuentro y planetas |
| `js/escenarios-jefes.js` | Fondo propio de cada jefe del espacio |
| `js/mejoras.js` | Piezas que se montan en las naves según sus mejoras (motor, escudo, blindaje, salas, pintura) y niveles de los cazas |
| `js/cazas.js` | Cazas con el estilo de su nave: dibujo, nombre y piezas de mejora de los nueve estilos (cinco humanos y cuatro alienígenas) |
| `js/legado.js` | Mecánicas de legado: marcas de Ojo Rojo, pecio del caído, reliquias, astillero, maestría, bitácora, veteranos, condiciones y habilidades alternativas |
| `js/arcos.js` | Arcos personales de los capitanes: capítulos por maestría, evento final y pestaña «Historias» de la bitácora |
| `js/destinos.js` | Destinos del mapa (arena, faro, contrabandistas, nebulosa ciega), armas de la reserva del mercado y cadena del Leviatán |
| `js/nube.js` | Cuentas y guardado en la nube (Supabase) |
| `js/registro.js` | Registro de sprites e iconos |
| `js/sonido.js` | Motor de sonido: mezcla, prioridades, bajada automática, salida para altavoces pequeños y ambientes por lugar |
| `js/efectos.js` | Los 175 efectos, por capas; `js/efectos-nivel.js` lleva el volumen medido de cada uno (lo escribe `node herramientas/sonido/nivelar.js`) |
| `js/musica.js` | La música: temas del mapa, combates, jefes, finales y películas, y los remates |
| `js/mapa.js` | Generación y dibujo del mapa de sector, saltos |
| `js/condiciones.js` | Lo que se decide en la carta: dos rutas, pistas y condiciones de los combates; y la moral |
| `js/combate.js` | Motor de combate (a pie, naves y planetas) |
| `js/tinta-combate.js` | Lo que da aire de cómic al combate: ribetes, explosiones, rótulos y salpicaduras |
| `js/poses.js` | Atacar, recibir un golpe y morir: busca el esqueleto en las piezas de cada personaje y las gira |
| `js/impacto.js` | Que los golpes pesen: parada de unas centésimas, empujón de la imagen y vibración (móvil y mando) |
| `js/reto-dia.js` | El reto del día: qué toca, el azar con semilla, el legado neutro, los puntos y el envío a la tabla |
| `js/reto-pantallas.js` | Las pantallas del reto: la portada con la tabla y el final con las cuentas |
| `js/tinta-momentos.js` | Losas, rayos y títulos a lo grande; la presentación de los jefes y el barrido entre pantallas |
| `js/cartas.js` | Subir de nivel: cartas con rareza, ramas y evoluciones de las armas y mejoras de habilidad |
| `js/terreno.js` | Terreno de los combates a pie: sólidos, bidones, cristales y membranas, con sus dibujos por escenario |
| `js/objetivos.js` | Cuotas de bajas por oleada y los cinco objetivos de combate |
| `js/nave-combate.js` | La nave en combate: posturas, habilidad de cada estilo, experiencia y cartas de nave |
| `js/balas-arte.js` | Dibujo del botín (una forma por tipo) y de las balas; el ribete rojo es solo de lo que te hace daño |
| `js/laminas.js` | Láminas de las estaciones y los eventos: cuál va en cada sitio, los tenderos con sus frases y los retratos |
| `js/tinta.js` | Los colores de cada campaña (`ACENTOS`) y cuál toca en cada pantalla |
| `js/tenderos.js` | Los tenderos de cuerpo entero |
| `js/controles.js` | Teclas configurables, mando, foco en los menús y controles táctiles en las bandas |
| `js/instalar.js`, `sw.js`, `manifest.webmanifest`, `iconos/` | El juego como aplicación: instalarlo y jugar sin conexión. También, cambiar de idioma |
| `dist/en/`, `manifest.en.webmanifest` | La versión en inglés, que genera `herramientas/juntar.js` (ver [docs/idiomas.md](../docs/idiomas.md)) |
| `css/texto-grande.css` | Opción «Texto grande». Generado: `node herramientas/texto-grande.js` |
| `css/tinta.css` | La piel del juego: «tinta negra». Va encima de `juego.css` y `consola.css` |
| `js/pantallas.js` | Menús e interfaz |
| `js/campana.js` | Historia y diálogos, contratos, nodos especiales, eventos encadenados, prólogo y consejos |
| `js/guia.js` | La guía paso a paso: qué se explica en cada sitio la primera vez, el velo con la cinta y los pasos, y la oleada que espera mientras se aprende |
| `js/titulo.js` | La portada: el ojo del Leviatán |
| `js/intro.js` | La intro de doce segundos. Su música y sus dibujos vienen ya hechos (`audio/intro.mp3`, `img/intro-jefes.webp`, `img/puerta.webp`): los rehace `node herramientas/intro/previos.js` |
| `dist/` | El código y los estilos juntos, que es lo que carga `index.html`. **Generado**: `node herramientas/juntar.js` |
| `js/transicion.js` | Cambio de sector, victoria y derrota |
| `js/comic-guion.js` | El guion gráfico de las cinemáticas, a mano: páginas, encuadres, frases y quién habla |
| `js/comic.js` | El lector de cómic: pinta las viñetas, coloca los bocadillos y pasa las páginas |
| `js/principal.js` | Arranque, bucle y controles |
| `js/revision-cine.js` | PROVISIONAL: menú «Revisar cinemáticas» de la pantalla de inicio, para ver cada película y apuntar notas (se quita al acabar la revisión) |
| `audio/cine-sonido/` | Ambientes y efectos de las películas, hechos con chirp (`herramientas/sonido-cine/`) |
| `img/` | Láminas de estaciones y eventos. Las genera `herramientas/laminas/genera.js` con los decorados de las películas |

Para retocar el equilibrio, casi todo está en `js/datos.js`.

Fuentes incluidas: Jersey 10 y Silkscreen (licencia SIL Open Font License, uso libre).
