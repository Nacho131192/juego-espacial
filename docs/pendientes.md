# Pendientes

Lista de cosas que se dejan para más adelante, apuntada el 16-12-2026, al terminar la campaña del Leviatán (versión 0.14.0). El detalle de lo hecho está en [campana-leviatan.md](campana-leviatan.md) y la historia general, en [historia.md](historia.md).

## Para cuando estén todas las campañas
1. **Cinemáticas** acordes con la historia y con cada campaña.
2. **Resolución de los píxeles:** revisar el tamaño de todas las imágenes, por si se sube un poco la calidad del grafismo sin dejar de ser pixel art. Si se cambia, hay que hacerlo para todo a la vez, para no mezclar resoluciones.
3. **Abordajes nuevos:** diseñar interiores de abordaje acordes con cada campaña. Por ejemplo: balleneras y factorías, templos de los Cantores o el interior del leviatán. Ahora se usan los de siempre.
4. **Revisión paso a paso** de todo. Ya hay un punto apuntado: en el mapa del sector, el jefe final no debe salir como el personaje flotando en el espacio. Debe salir su nave si el combate es en el espacio, o un planeta si es en tierra.

## Más adelante, sin fecha
- **Equilibrio:** probar jugando la vida y el daño de los enemigos y jefes nuevos de la ruta del Leviatán. Ahora son una primera estimación. El simulador `node pruebas/equilibrio.js` puede ayudar.
- **Campañas que faltan:** el canto del Enjambre, el corazón del Velo y el Arca (ver historia.md §4).

## Reglas de trabajo que siguen en pie
- Antes de empezar cualquier trabajo, se explica el plan y se espera a que se valide.
- Cada mecánica o enemigo nuevo se explica jugando, con un **aviso gritado**: un bocadillo de la tripulación en el momento justo. Nada de pantallas de instrucciones. El sistema está en `juego/js/enemigos.js` (`grito`, `avisosCombate`).
- Se trabaja por fases. En cada fase se pasan las pruebas (`npm run pruebas`), se sube la versión con `node herramientas/version.js` y se hace commit. Se sube a GitHub solo cuando se pide.
