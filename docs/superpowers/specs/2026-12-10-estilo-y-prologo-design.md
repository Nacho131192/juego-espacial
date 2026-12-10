# Rediseño del pixel art y viñetas del prólogo

## Intención
Nacho quiere que el juego deje de verse infantil y tenga un aspecto más trabajado, inspirado en el lenguaje visual de EVE Online, adaptado al tamaño actual de los sprites. También quiere que el prólogo tenga animaciones que acompañen a los textos.

## Objetivos
- Rehacer **todo** el pixel art con un acabado más adulto, sin aumentar la resolución:
  - naves del jugador, cazas y naves enemigas;
  - jefes y torretas;
  - personajes, criaturas y retratos;
  - iconos, objetos del escenario e iconos del mapa.
- Dar a cada facción su propio lenguaje de diseño:
  - **Industrial curtido**: metal gastado, óxido, piezas atornilladas y siluetas asimétricas. Lo usan los cargueros del jugador (Mula, Ballena, Cuervo y Tortuga) y los piratas de Ojo Rojo (drones, minador, kamikaze y torretas piratas).
  - **Militar anguloso**: cuñas de blindaje gris azulado, líneas limpias y franja de facción dorada. Lo usa la Armada (fragata, Centinela, Acorazado y las patrullas).
  - **Pulido**: cascos curvos de bronce y marfil con ribetes dorados. Lo usan los contrabandistas (Garza), los élites y los objetos ligados a la Carta del Vacío.
- Añadir viñetas animadas detrás de cada frase de las escenas `prologo` e `inicio`.

## Lo que no se hace
- No se copian naves concretas de EVE, solo su estilo general.
- No cambian los tamaños de los sprites ni las cajas de colisión. El equilibrio del juego no se toca.
- No hay librerías nuevas: todo sigue dibujado por código con `raster`.

## Lo que lo haría un fracaso
- Que se pierda la lectura en combate: los enemigos tienen que seguir distinguiéndose del suelo y unos de otros.
- Que el estilo quede gris y apagado de más. El color se reserva para las luces, los motores y las franjas de facción.

## Enfoques considerados
1. Un solo estilo para todo el juego (industrial, militar o pulido). Es uniforme, pero las facciones se confunden.
2. **Un estilo por facción (elegido)**. Hace que cada bando se reconozca de un vistazo, que es justo lo que caracteriza a EVE.
3. Aplicar solo un filtro de paleta al arte actual. Es barato, pero no arregla las formas infantiles: simetrías, burbujas y bloques.

## Cómo se hace
- **Motor (`gfx.js`)**:
  - ajustes mínimos en `ramp`, con algo menos de saturación en las sombras;
  - contorno más sutil;
  - cualquier cambio se comprueba con la hoja de sprites para que nada se rompa.
- **Naves**:
  - se rediseñan las siluetas con los tres lenguajes de la muestra aprobada (`muestra.png`);
  - se mantienen los puntos de anclaje (`eng`, `tur`, `nose`, `hook`) y las mejoras visibles de `shipP`.
- **Personajes**:
  - mismo tamaño de sprite, cabeza algo más pequeña y proporciones menos cabezonas;
  - paleta sobria y ropa con más pliegues y detalles de equipo.
- **Criaturas del Enjambre**: quitina más orgánica y oscura, con brillos bioluminiscentes.
- **Retratos**: más sombreado y facciones más marcadas.
- **Iconos y objetos del escenario**: materiales apagados y un brillo de acento.
- **Viñetas** (`vinetas.js`, nuevo):
  - un lienzo animado encima del cuadro de diálogo de `charla`, una escena por frase;
  - se salta con «Saltar escena» y no aparece si las escenas están desactivadas en Opciones;
  - en el **prólogo**:
    1. Puerto Garfio de noche: asteroide-guarida, naves amarradas y focos que barren.
    2. Pasillo con la alarma roja girando: el tripulante con la carta brillando y las sombras de los guardias bajando.
    3. El capitán desenfunda, a contraluz.
  - en el **inicio**:
    1. El carguero suelta amarras y enciende motores.
    2. Holograma parpadeante de Ojo Rojo.
    3. El capitán en el puente, con las estrellas al fondo.
    4. La carta proyecta tres sectores.

## Lo que decide quien lo construya
- La paleta exacta de cada facción y el detalle de cada sprite.
- El orden de trabajo. Se recomienda empezar por el motor y las naves, que es lo más visible, y luego personajes, criaturas, iconos y viñetas.
- Al terminar cada bloque se envía una hoja de comparación de antes y después para que Nacho la revise.

## Pruebas
- Hoja de sprites sin errores.
- Las partidas automáticas existentes (p1–p4, c1, m1, t7, t8) sin errores de JS.
- Capturas de combate para comprobar que todo se lee bien.
