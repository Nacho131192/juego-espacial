# Intro «LA SOMBRA DEL LEVIATÁN» · diseño corto

19-12-2026. Aprobado por Nacho en el chat («arranca, pero que sea menos de 20 segundos, a modo de presentación»).

## Para qué
Una intro de estudio para abrir el juego o colgar como presentación: en menos de 20 segundos debe dejar claro el universo (vacío, la Carta, criaturas enormes, piratas) y terminar con el título LA SOMBRA DEL LEVIATÁN y el sello SINGLE SEATER GAMES.

## Decidido
- Vídeo MP4 16:9: 1920×1080 a 60 fps y copia 3840×2160 (cada punto, duplicado sin suavizar). 19 segundos. Sin voz; el único texto, el título y el estudio, en inglés.
- Se dibuja a 640×360 con el píxel del juego (R = 3 → 1920×1080 nativo), con las piezas del motor de cinemáticas: la Carta (`CINE.gema`), el leviatán (`CINE.B.pintaLev`), la Mula y los cazas del juego. Las letras son propias, en píxel con chaflanes, a la misma densidad.
- Música y efectos sintetizados en el propio navegador (OfflineAudioContext), leídos del mismo guion de tiempos que la imagen.
- Nada que destripe: ni el Arca ni el Comprador.

## Planos
| s | Plano | Sonido |
|---|---|---|
| 0–5,2 | Negro; una estrella se enciende; aparecen estrellas y nebulosa; amanece sobre el borde de un planeta; la Mula lo cruza a contraluz | zumbido grave, «ping» de la estrella, el acorde se abre al amanecer |
| 5,2–7,6 | La Carta en primer plano; tres caras se encienden con el motivo; sale un rayo: la ruta | motivo de tres notas, barrido del rayo |
| 7,6–9,6 | La ruta sigue; la nave pequeña bajo un leviatán que pasa a contraluz | canto grave de ballena |
| 9,6–10,85 | Tres cazas de Ojo Rojo pasan rozando; luz roja | metales, tres silbidos, timbales que aceleran |
| 10,85–11,6 | Negro | silencio total |
| 11,6–15,2 | El rayo cruza la pantalla y revela LA SOMBRA DEL LEVIATÁN; un destello lo recorre | golpe, acorde grande, motivo |
| 15,2–19 | Sello del estudio: una estela se posa en un anillo; SINGLE SEATER GAMES | campanada y acorde mayor final |

## Para quien lo haga
La intro vive en `juego/js/intro.js` (dibujo `renderAt(t)`, música `banda()` y `introJuego(cb)`, que la enseña al abrir el juego tras «Pulsa para empezar»; un clic salta al sello del estudio, que no se salta). En `herramientas/intro/`: `intro.html` y `pagina.js` (la enseñan sola) y `grabar.js` (Playwright → ffmpeg). Salida en `herramientas/intro/salida/`.
