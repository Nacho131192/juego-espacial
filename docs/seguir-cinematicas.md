# Seguir aquí · Cinemáticas

Nota para retomar las cinemáticas en otro equipo. Escrita el 18-12-2026. No se ha tocado código del juego: todo lo de esta línea de trabajo está en `docs/guion/` y en `herramientas/cinematicas/`.

## Dónde estamos

1. **El guion nuevo está escrito y por validar.** Las 20 piezas, plano a plano, en [guion/00-biblia.md](guion/00-biblia.md) (índice y reglas) y un archivo por campaña. Incluye el prólogo jugable rediseñado desde cero (J1 a pie y J2 con la nave, en [guion/01-ojo-rojo.md](guion/01-ojo-rojo.md)). Nacho lo ha leído entero y no ha dado correcciones todavía. Las decisiones abiertas están al final de la biblia.
2. **Se empieza por el prólogo**, y antes había que elegir la técnica. Para decidir se hizo la cinemática A1 («La carta», 15 planos) de tres maneras, en una página de prueba.
3. **Decisión de Nacho (18-12-2026): le gusta bastante más la cantina detallada por código.** Es decir: todo por código (opción 1), pero con los decorados dibujados al nivel de detalle de esa cantina. Los decorados generados con IA (opción 2) se conservan como referencia visual; **no borrarlos**.

## La página de prueba

Archivo: `herramientas/cinematicas/a1.html`. Hay que abrirla con un servidor desde la raíz del repositorio (carga los archivos del juego):

- En Claude: vista previa «cinematicas» de `.claude/launch.json` (puerto 8651).
- A mano: `python -m http.server 8651 --bind 127.0.0.1` y abrir `http://localhost:8651/herramientas/cinematicas/a1.html`.

Botones: «Ver opción 1 (todo por código)», «Ver opción 2 (decorados pintados)», «Cantina detallada (por código)» y «Ver la actual». Para ver un plano quieto: `a1.html?plano=N&t=S&cap=id&op=2|d` (plano desde 0; `op=2` decorados pintados, `op=d` cantina detallada). La cantina sale en el plano P03: `?plano=2&t=3&op=d`.

Todo el código está en `herramientas/cinematicas/a1-opcion1.js`:

- `cinematicaA1(cb,opc)` y la lista `PLANOS` (P01 a P15).
- Decorados sencillos: `garfioP`, `pasilloP`, `cajasP`, `camaroteP`, `cantinaP`, `hangarP`, `cerraduraP`…
- **La cantina detallada, que es el modelo a seguir:** `cantinaDetP()` (fondo en perspectiva de un punto de fuga), `cantinaDetF()` (primer término, se pinta por delante de los personajes), `hornea(c,lamps,amb)` (luz y sombra pintadas en el decorado, con tramado) y `LUCES_CANTINA`. Piezas sueltas: `botella`, `barril`, `taburete`, `farol`.
- Opción 2: `fondoPintado()` adapta las imágenes de `fondos2/crudo/` (píxel de 2×2, 44 colores, tramado).

No guarda nada ni cambia la partida: crea una partida de prueba y la deshace al acabar.

## Los decorados generados (opción 2)

En `herramientas/cinematicas/fondos2/crudo/`. En uso: `cantina`, `hangar`, `camarote`, `cerradura`, `pasillo`, `garfio_b`. Guardados por si acaso: `pasillo_b` y los tres `garfio_descartado`. Se hicieron gratis con AI Horde (clave anónima, sin gastar créditos) con `fondos2/generar.py`; `recoger.py` recoge peticiones ya lanzadas. Cada intento tarda 20–30 minutos de cola.

## Qué está comprobado y qué no

- Opción 1: los 15 planos se dibujan sin errores, con Varo y con Nera. Reproducida de verdad, con sonido, solo de P01 a P05. De P06 a P15 solo se han visto como imagen quieta: **el movimiento y el sonido de esos planos están sin comprobar**.
- Opción 2: vistos como imagen quieta ocho planos. Sin reproducir entera.
- Cantina detallada: vista como imagen quieta en P03, sin errores. **Sin ver en movimiento y sin repasar P11**, que usa el mismo decorado.
- La preparación sube de unos 2,4 a unos 3,4 segundos con este único decorado detallado. Con los seis habrá que medirlo (cálculo: entre 5 y 10 segundos).

## Lo siguiente

1. Redibujar al nivel de la cantina los otros decorados de A1: Puerto Garfio, pasillo, camarote, hangar y cerradura. A la cantina aún le cabe más: vetas y manchas en la madera, más objetos sueltos, sombras de los muebles en el suelo.
2. Ver A1 entera en movimiento y con sonido, y medir la preparación.
3. Que Nacho valide A1 y el guion del prólogo (J1, A2, J2, A3) y cierre las decisiones abiertas de la biblia.
4. Pasar A1 al juego (hoy es `cinematicaPrologo` en `juego/js/prologo.js`) y seguir con J1. Eso ya toca código del juego: pruebas, versión y commit.

## Reglas de trabajo

Las de siempre ([seguir-aqui.md](seguir-aqui.md)): se explica el plan y se espera a que Nacho lo valide; todo lo nuevo se enseña jugando con avisos gritados; se sube a GitHub solo cuando Nacho lo pide. Las de historia están en [historia.md](historia.md), apartado 9. Para generar imágenes: solo recursos gratuitos.
