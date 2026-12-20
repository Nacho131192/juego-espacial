# Pendientes

Lista de cosas que se dejan para más adelante, apuntada el 16-12-2026, al terminar la campaña del Leviatán (versión 0.14.0). El detalle de lo hecho está en [campana-leviatan.md](campana-leviatan.md) y la historia general, en [historia.md](historia.md).

## Para cuando estén todas las campañas
1. **Cinemáticas** acordes con la historia y con cada campaña. El guion de las que hay y la lista de las que faltan están en [guion-cinematicas.md](guion-cinematicas.md). El guion nuevo de todas, plano a plano y por validar, está en [guion/00-biblia.md](guion/00-biblia.md). Por dónde va el trabajo: [seguir-cinematicas.md](seguir-cinematicas.md).
2. ~~**Abordajes nuevos:** diseñar interiores de abordaje acordes con cada campaña. Por ejemplo: balleneras y factorías, templos de los Cantores o el interior del leviatán. Ahora se usan los de siempre.~~ Hecho en la versión 0.45.0 (escenarios nuevos de abordaje, tierra y espacio de todas las campañas).
3. **Revisión paso a paso** de todo. El punto que había apuntado (que el jefe no saliera en la carta como un personaje flotando) se resolvió en las versiones 0.42 a 0.44: ahora se ve su lugar.

## Hecho desde que se apuntó la lista
- **Resolución de los píxeles** (versión 0.15.0): se adelantó antes de seguir con las campañas, para que los diseños nuevos ya se hagan con el aspecto final. La densidad pasa de R=2 a R=3 (`juego/js/gfx.js`): cada píxel lógico se pinta con 3×3 píxeles reales, y el juego sigue midiendo 640×360. Personajes y naves ganan detalle fino, y el tramado de fondos y luces sale más fino. R=4 se descartó porque en un móvil de gama media el escenario más lento tardaba unos 3 s (el límite de la prueba es 2,5 s). Con R=3 tarda unos 1,8 s.

- **El canto del Enjambre** (versiones 0.16.0 a 0.18.0, rama `campanas/enjambre-velo`): la campaña entera, con sus tres sectores, la marea, las colonias, la oscuridad, el latido, sus enemigos, jefes, armas «Colmena», escenarios, el fragmento del Zumbido y la Semilla. Detalle en [campana-enjambre.md](campana-enjambre.md). Adelanta el abordaje propio de esa campaña (la nave colonial infestada).
- **El corazón del Velo** (versiones 0.19.0 a 0.21.0, misma rama): la campaña entera, con las pruebas, la resonancia, la expedición de Venn, sus enemigos, jefes, armas de cristal, escenarios, los dos finales, el fragmento del Reflejo y la Prisma. Detalle en [campana-velo.md](campana-velo.md).

- **Estilo de dibujo, «motor B»** (versión 0.23.0): elegido por Nacho en una prueba con tres versiones (`herramientas/estilo/prueba.html`). El motor (`raster` en `juego/js/gfx.js`) redondea las esquinas de los rectángulos, da volumen a los bordes de rectángulos y polígonos, suaviza las juntas entre piezas y tinta el contorno del lado de la luz. Afecta a todos los dibujos sin redibujarlos. Cuesta un 11 % más de tiempo de carga (3,7 s frente a 3,3 s con la CPU cuatro veces más lenta). Un rectángulo que deba quedar recto lleva `rr:0`. La versión C de la prueba (dibujos rehechos con curvas) queda como referencia por si se quiere más adelante.

## Más adelante, sin fecha
- **Equilibrio:** probar jugando la vida y el daño de los enemigos y jefes nuevos de la ruta del Leviatán, del Enjambre y del Velo (también la marea, la defensa de colonias, el radio de luz de las Galerías y la resonancia). Ahora son una primera estimación. El simulador (`CAMPANA=enjambre node pruebas/equilibrio.js 4 1-1-jefe`) ayuda con los combates normales, pero pierde siempre contra los jefes con mecánica (el Pastor y la Colmena Madre, que exigen romper protecciones; el Faro, que solo se hiere de espaldas; el Coro, que exige un orden), así que esos hay que probarlos jugando.
- ~~**Armas «Colmena» en cofres y nidos**~~: hecho en la 0.46.0 para los nidos (30 % al ganar un combate infestado); en cofres se decidió que no.
- ~~**Campaña que falta:** el Arca~~: terminada en la versión 0.27.0. Plan en [campana-arca.md](campana-arca.md).
- **Equilibrio de la nave cazadora del Comprador** (0.45.0): probar jugando sus números.

## Reglas de trabajo que siguen en pie
- Antes de empezar cualquier trabajo, se explica el plan y se espera a que se valide.
- Cada mecánica o enemigo nuevo se explica jugando, con un **aviso gritado**: un bocadillo de la tripulación en el momento justo. Nada de pantallas de instrucciones. El sistema está en `juego/js/enemigos.js` (`grito`, `avisosCombate`).
- Se trabaja por fases. En cada fase se pasan las pruebas (`npm run pruebas`), se sube la versión con `node herramientas/version.js` y se hace commit. Se sube a GitHub solo cuando se pide.
