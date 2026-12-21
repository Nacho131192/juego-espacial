# Redibujado de personajes: estado y lo que falta

Apuntado el 21 de diciembre de 2026 y puesto al día con el juego en la versión 0.53.2. Sirve para retomar el trabajo en otra sesión.

## Por dónde seguir (apuntado el 21 de diciembre de 2026, versión 0.53.2)

En orden de prioridad. El detalle de cada punto está más abajo, en «Otras cosas pendientes».

1. **Ver los jefes en combate.** El bruto, el escudero, el granadero, Ojo Rojo y todos los jefes y lugartenientes de campaña solo se han visto como sprites sueltos y en los iconos, nunca peleando. Es lo siguiente que el usuario tenía en la lista.
2. **Que el usuario revise la tanda 0.53.0.** ~~Primera ronda de correcciones~~ (aplicada en la 0.53.2). Quedan por enseñarle sobre todo las decisiones que se tomaron sin preguntar: Venn sin barba, la comandante como mujer con gorra, Hask con la cara a la vista tras el visor y la máscara del Guardián más grande. Él va dictando correcciones por nombre de personaje.
3. ~~**Planos de película sin mirar:** E3 P01 y P03 y E4 P01 y P02 y los dos del holograma de Hask en E1 P06.~~ Vistos el 21-12-2026: se dibujan sin errores. Notas para el usuario: el holograma de Hask se ve casi sólido, el Guardián arrodillado parece un busto sin piernas y en E4 P02 el capitán casi no se ve en la oscuridad del final.
4. **Sombreros de la taquilla:** los tres que hay son provisionales; faltan los diseños y los precios definitivos.
5. **Limpieza de código:** que el tirador de la tripulación (`TRIP_TIR2`) salga del pirata base (`PIR2`), y borrar los dibujos antiguos cuando nada los use.
6. **Fuera del plan por decisión del usuario:** naves, drones y estructuras de jefe.

Además: ~~todo está en commits locales~~, subido a GitHub (`main`) el 21-12-2026 con la versión 0.54.0, sin pasar `npm run pruebas` porque el usuario pidió subir sin pasarlas; siguen pendientes.

Herramientas de arte instaladas el mismo día, fuera del juego, en `C:\Users\nache\Documents\PROYECTOS\herramientas-arte` y registradas como habilidades de Claude Code: pxl (pixel art, con `pxl lint` para revisar sprites y un modo para anotar encima), vex (vectorial), kiln (3D), loom (texturas) y chirp (sonido). No están enganchadas al juego, que dibuja con su propio motor (`gfx.js`).

## Qué se está haciendo

Todos los personajes del juego se están redibujando con más detalle, sin dejar de dibujarlos por código: en tres cuartos, con el doble de piezas, con materiales (tela, cuero, metal) y con sombras de una pieza sobre otra.

## Lo que ya está hecho y en el juego

| Qué | Dónde está | Versión |
|---|---|---|
| Motor ampliado: materiales, sombras arrojadas, rampa de seis tonos, piel con su sombreado | `juego/js/gfx.js` | 0.49.0 |
| Los 8 capitanes, con silueta femenina, arma propia y rasgos de cada uno | `juego/js/capitanes-arte.js` | 0.50.0 |
| Sombreros en la taquilla del legado (tres diseños provisionales) | `juego/js/cosmeticos.js` | 0.50.1 |
| Los 16 tripulantes: cinco plantillas y un rasgo propio por tripulante | `juego/js/tripulantes-arte.js` | 0.51.0 |
| Los 8 enemigos a pie comunes: pirata, tirador, escudero, curandero, francotirador, granadero, bruto y Ojo Rojo | `juego/js/enemigos-arte.js` | 0.52.0 |
| Las películas, pasadas a los dibujos nuevos de capitán, tripulantes, piratas, Ojo Rojo y Hask | `juego/js/cine-*.js` | 0.52.1 |
| Las 23 personas a pie de las campañas (balleneros, colonos, soldados de la Armada, lugartenientes y jefes) | `juego/js/personas-arte.js` | 0.53.0 |
| Las 40 criaturas: las comunes, las del Leviatán, las del Enjambre y las del Velo (63 sprites contando variantes) | `juego/js/criaturas-arte.js` | 0.53.0 |
| Iconos de jefe del mapa, retratos de diálogo y películas de los personajes de campaña, con el dibujo nuevo | campañas y `cine-*.js` | 0.53.0 |

Todo está en commits locales, sin subir. Las pruebas (`npm run pruebas`) no se han pasado: quedan para cuando se pida subir.

La tanda 0.53.0 se hizo de una vez, sin revisión previa en maqueta, porque el usuario pidió hacerla entera y que se le informara después. Está para revisar en `localhost:8642/maquetas/personajes.html` (con `?solo=Leviatán`, `?solo=Enjambre`, `?solo=Criaturas`… se ve un grupo solo).

## Cómo se trabaja cada tanda

1. Se dibuja en una maqueta, en `maquetas/personajes/<tanda>.js`, y se añade a la lista `ARCHIVOS` de `maquetas/personajes.html`. La maqueta enseña cada personaje con el dibujo de antes al lado, andando. Se ve en `localhost:8642/maquetas/personajes.html` con el servidor local.
   Para los de campaña y las criaturas, `maquetas/personajes/campanas.js` ya tiene la lista de comparación (dibujo de antes y el de `NUEVO2`).
2. El usuario la revisa y pide cambios.
3. Cuando da el visto bueno, el archivo pasa a `juego/js/`, se engancha en `registro.js`, se añade a `juego/index.html`, a las cuatro páginas de `herramientas/` que cargan el juego y al `juego/README.md`, se sube la versión con `node herramientas/version.js menor` y se hace un commit local.

## Reglas del dibujo nuevo

- **Tamaño:** una figura normal mide 38 × 40 (`CW2`, `CH2`). El apoyo para las películas es `FIG2` (pies en x 18, y 39,2). Los grandes se amplían con `SCN`: el bruto a 1,4 y Ojo Rojo a 2. En `personas-arte.js`, `grande2(P, k, dy)` baja la figura dy (para lo que asoma por arriba, como lanzas) y la amplía k; sus pies quedan en x 18·k, y (37,2 + dy)·k.
- **Cuerpo común:** `CUERPO2` (en `tripulantes-arte.js`) da piernas, brazos, torso y cabeza, con variantes `fem` y `fuerte`.
- **Bases de campaña:** `BALL2` (ballenero con chaquetón de hule), `SOLDADO2` (soldado de la Armada con coraza y casco) y `CAPT2` recoloreado (Ámbar, Venn). Las criaturas comunes salen de `BUG2`, con los mismos colores clave que el bicho de antes, así que los recoloreados (nodriza, larva, escupidor, reina, Escarcha) valen tal cual.
- **Registro:** `NUEVO2[k]` guarda `[ancho, alto, dibujo, sobriedad, un solo fotograma]` de cada sprite; `regN(k)` lo registra e `iconoN(k, w, h)` saca su icono para el mapa.
- **Piezas con nombre:** cada grupo lleva su nombre en `o.k` (se pone con `nomb`). Para quitar una pieza se usa `sinPieza(P,'nombre')`, nunca coordenadas. El Guardián tiene `cabeza`, `piernas`, `gemas`, `sombra` y `cuerpo` para que las películas lo arrodillen; sus gemas están en `GEMAS_GUARD2`.
- **Colores clave:** el dibujo nuevo usa los mismos colores clave que el antiguo, para que los recoloreados (`RE` con su mapa) sigan valiendo.
- **Cuerpo girado:** la abertura de la ropa va corrida a la derecha (el paño de delante ancho, el de atrás estrecho). En el pirata es `o.giro`, 2 por defecto. Sin esto la figura parece puesta de frente.
- **Detalle fino:** `pxl` y `pxr` dibujan a un píxel real de grosor con tono fijo.
- **Luz:** viene de arriba a la izquierda. Nada de brillos en el lado derecho.
- **Cosas que el usuario ya corrigió y hay que respetar:** ojos de 3 × 4 píxeles (no más pequeños), cabeza con forma (mandíbula y mentón, no un óvalo), hombros estrechos, la hombrera de atrás solo asoma por arriba, los sombreros ajustados al ancho de la cabeza, nada de piezas de metal redondas y grandes en los hombros.

## Lo que falta por redibujar

~~Personas a pie y criaturas~~: ya no queda ninguna. Lo que sigue sin redibujar es lo que el usuario dejó fuera del plan.

### Fuera del plan por ahora: drones, naves y objetos

El usuario decidió dejarlos como están, para más adelante si se decide hacerlos.

- **Drones y torretas:** `dron`, `kami`, `torreta`, `mina`, `vigia`, `garra`, `selloP`, `orbe`, `portalK`.
- **Naves enemigas:** `caza`, `caza2`, `cazaA`, `caza2A`, `fragata`, `fragataA`, `bombardero`, `minador`, `reparador`, `acorazado`, `centinela`, `ballenera`, `insignia`, `fauces`, `faucesA`, `incineradora`, `corbeta`, `corbetavenn`, `lanzaderaCi`, `heraldom`, `fragluz`, `navecaz`, `cazadorJ`, `insigniaH`, `guardianF`.
- **Estructuras jefe:** el Faro (`faro`), el Coro (`coro`, `coroL`), el Archivero (`archivero`), el Arpón del Comprador (`arponcomp`), el cristal (`cristal`).
- **Las del jugador:** las 19 naves con sus mejoras y los cazas (12 sprites por estilo, 9 estilos).

## Otras cosas pendientes

- ~~**Primera ronda de correcciones del usuario**~~ (hecha en la 0.53.2): Brasa enseña los dos ojos (el mechón pasa al otro lado), el ancla del Contramaestre va del revés, hombrera de Venn con armadura más pegada al hombro, capucha nueva del cazador, núcleo de Hask corrido a la derecha, Guardián de obsidiana lisa con gorjal de oro, copia del Guardián más grande (a 0,62) y con destellos, Anciano redondeado (`suave`, `manchaR`), ala izquierda del zángano, corona de cuatro púas centrada en la Hiladora, alas de la Zumbadora que baten más, y la Colmena Madre y el Corazón con dos fotogramas en cada estado.
- **Revisar la tanda 0.53.0 con el usuario (apuntado a petición suya, para después):** se hizo sin su revisión previa. Ver el resumen de cambios en el commit de la versión 0.53.0. Lo que conviene que mire, por grupos en la maqueta (`?solo=Leviatán`, `Enjambre`, `Velo`, `Arca`, `Criaturas`):
  - las decisiones que se tomaron sin preguntar: Venn sin barba (como su retrato), la comandante como mujer con gorra (como su retrato), Hask con la cara a la vista tras el visor, la máscara del Guardián más grande;
  - los que más cambian respecto al dibujo de antes: Hask con armadura (de robot a armadura sobre el almirante), el Guardián y su copia, Madre Brasa;
  - los jefes en combate, que solo se han visto como sprites sueltos.
- **Películas:** ~~repasarlas con los dibujos nuevos~~, hecho en la 0.53.1 con todas las que estaban cambiadas sin ver. Se arregló el plano «A contraluz» de A1 (faltaba `vContraluz`, borrada en la 0.38.3; ahora está en `cine-base.js`) y el brillo de su pistola; la operadora de radio de C1 tiene dibujo propio (`PER_OPERADORA`; antes era el pirata con parche); Venn toma notas en D1 con la tablilla en la mano; Hask en E1 P04a se ve a contraluz de verdad y levanta el brazo desde su hombro; los ojos de Ojo Rojo en E1 P04b se encienden sobre la cara. Del Guardián se vieron E2 P01 a P03 y E4 P04; ~~quedan sin mirar E3 P01 y P03 y E4 P01 y P02 y los dos planos del holograma de E1 (P06)~~: vistos el 21-12-2026, sin errores.
- **Enemigos sin ver en combate:** el bruto, el escudero, el granadero y Ojo Rojo como jefe solo se han visto como sprites sueltos. De la tanda 0.53.0 se vieron en un combate de prueba los balleneros, los soldados, el colono, el cazador y las criaturas pequeñas; los jefes solo como sprites y en los iconos.
- **Sombreros de la taquilla:** los tres que hay (tricornio, pañuelo, gorro) son provisionales; faltan los diseños y los precios definitivos.
- **Tirador de la tripulación y pirata base:** `TRIP_TIR2` (Zek, Vex) y `PIR2` son casi el mismo dibujo en dos archivos. Convendría que el tirador saliera de `PIR2`.
- **Dibujos antiguos que ya no usa el juego:** `CAPT`, `CREWP`, `PIR`, `TIR`, `BRUTO`, `OJO` y compañía siguen en `arte.js`, y los de campaña (`ARPONERO`, `BUG`, `HILADORA`…) en sus archivos, porque los catálogos de `herramientas/` (`disenos.js` de cada campaña, `estilo/`), las maquetas y algún recoloreado antiguo aún salen de ellos. Se podrán borrar cuando no quede nada que los use.
