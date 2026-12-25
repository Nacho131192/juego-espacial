# Las voces del tráiler

Las 13 frases que se dicen en los vídeos, rehechas de cero: una frase, un archivo, en seco y en mono. Los textos y las tomas buenas están en [`herramientas/trailer/voces.py`](../../herramientas/trailer/voces.py); lo que suena, en `herramientas/trailer/voces/`.

- **Motor:** ElevenLabs v4 a través de Pollinations (de pago, menos de 0,01 $ por toma).
- **Formato:** WAV, 48 kHz, 24 bits, mono. El motor entrega 44,1 kHz y 16 bits: la conversión no añade calidad, solo evita perderla al mezclar.
- **Techo:** el archivo entero, con su aire de delante y de detrás, cabe en el hueco de cada frase. Ninguna se pasa.
- **Solo texto, sin voz:** «Morirás. Volverás más fuerte.» y «Una vida.»
- **Guía humana de voz a voz:** no hay. Si se graba, vale la columna de notas.

---

## 1 · Parámetros por personaje

Pollinations solo deja elegir **voz, texto, semilla y formato**. Lo demás va marcado para quien use ElevenLabs directamente; son puntos de partida, no valores probados aquí.

| | Ojo Rojo | Nera la Roja | Narrador | El Guardián |
|---|---|---|---|---|
| Frases | 01–04 | 05–08 | 09–12 | 13 |
| Voz | `james` | `domi` | `daniel` | `callum` |
| Tono medido | 92–155 Hz (el 155 es «y MI carta», donde se le escapa la rabia) | 155–210 Hz | 95–109 Hz | 102 Hz; con la piedra, una tercera menor más abajo |
| Etiqueta de base | `deep gravelly voice, low` | `calm`, `mature woman` | `old deep warm narrator` | `deep, tired` |
| Estabilidad `[AJUSTAR SEGÚN MOTOR]` | media-alta: fría, sin sustos | media | alta | alta |
| Expresividad `[AJUSTAR SEGÚN MOTOR]` | baja; solo sube en la 03 | media-baja | baja | mínima |
| Parecido con la voz `[AJUSTAR SEGÚN MOTOR]` | alto | alto | alto | medio: luego se deforma |
| Aire delante / detrás | 10–40 ms / 20–140 ms | igual | igual | igual; la cola de piedra dura 1,7 s más |
| Voz a voz | Mandíbula casi cerrada, sin subir el volumen | Sentada, sin proyectar | Pegado al micro, bajando el volumen en vez de subirlo | Un suspiro que casi no llega a frase |

El reparto es el mismo de las grabaciones de las cinemáticas (hoy el juego no las reproduce). Si vuelven, el tráiler y el juego sonarán a las mismas personas.

**Lo que se ha aprendido del motor**

- `[quickly]` es la única etiqueta de ritmo que de verdad acorta: entre un 20 y un 25 %. `[speaking fast]` y `[rushed]`, casi nada. `[slow]` se sale del techo siempre.
- `smile` y `sighing` meten risas y suspiros de verdad. Para una sonrisa contenida, `calm, low` o `wry`.
- Las pausas se piden con puntuación: coma, corta; punto o puntos suspensivos, larga. Luego se ajustan en el montaje. El motor nunca ve `/`, `//` ni flechas.
- Las MAYÚSCULAS marcan un golpe de voz. En frases de tres palabras, a veces rompen el texto.
- Una interrogación en medio la hace subir antes de la pausa, pero puede acabar sonando a pregunta: hay que escucharla.
- Las frases muy cortas se repiten solas o cambian palabras. Sin transcribir cada toma, no se puede dar ninguna por buena.

---

## 2 · Bloques listos para copiar

Cada bloque es **una petición**. `[…]` son etiquetas de ElevenLabs v3 y v4: con otro motor, se quitan. No hace falta versión fonética: el motor lee bien los trece textos.

**01 · Ojo Rojo · techo 2,0 s · sale en 1,98 s** — ¿Me **oyes**, ↗ / contra**maes**tre? ↘
```
[Castilian Spanish accent] [deep gravelly voice, low, cold contempt] ¿Me oyes... contramaestre?
```
Grave y masticada. Pausa de 0,23 s. «Contramaestre», con desprecio. Semilla 1006. Más corta: coma en vez de puntos suspensivos.

**02 · Ojo Rojo · techo 1,4 s · sale en 1,36 s** — Me has robado una **na**ve… →
```
[Castilian Spanish accent] [deep gravelly voice, low, cold, flat] [quickly] Me has robado una nave...
```
Hace inventario. Se queda colgada: la termina la 03. Semilla 1008.

**03 · Ojo Rojo · techo 1,2 s · sale en 1,01 s** — …y **MI** carta. ↘
```
[anger slipping out, deep gravelly voice] [quickly] Y MI carta.
```
El pico de la llamada, sin gritar. Semilla 1003. Frenada un 7 %, porque le sobraba hueco y la «y» se perdía. La más difícil: la mitad de las tomas cambian el texto.

**04 · Ojo Rojo · techo 2,8 s · sale en 2,76 s** — Te voy a **col**gar del **más**til ↘ // por las **dos** cosas. ↘
```
[low, menacing] [quickly] Te voy a colgar del mástil, por las dos cosas.
```
No es una amenaza: es un aviso. Pausa de 0,48 s, puesta en el montaje. Semilla 2004.

**05 · Nera · techo 1,7 s · sale en 1,68 s** — Ven a bus**car**la, ↗ / Ojo Rojo. ↘
```
[Castilian Spanish accent] [dry, mocking, unbothered] [quickly] Ven a buscarla, Ojo Rojo.
```
Sentada. El nombre, sin darle importancia. Pausa de 0,15 s; acelerada un 3 %. Semilla 6002.

**06 · Nera · techo 1,5 s · sale en 1,46 s** — El vacío es **muy** grande. ↘
```
[calm, low] [very quickly] El vacío es muy grande.
```
Más suave que la anterior. Cierra la conversación. Semilla 1002.

**07 · Nera · techo 1,0 s · sale en 0,87 s** — **Tres** rutas. ↘
```
[quiet, to herself, mature woman] [quickly] Tres rutas.
```
A media voz, contando los rayos. Semilla 1007.

**08 · Nera · techo 2,0 s · sale en 1,98 s** — Y un te**so**ro ↗ / al final de **to**das. ↘
```
[calm, low] [quickly] Y un tesoro... al final de todas.
```
Segura, sin vender nada. Pausa de 0,16 s. Semilla 2002. En esta toma «tesoro» queda en el aire más que subir: las que suben suenan a pregunta.

**09 · Narrador · techo 3,0 s · sale en 2,98 s** — Detrás de ellos, → / **siem**pre, → / van los balle**ne**ros. ↘
```
[low, ominous] [quickly] Detrás de ellos, SIEMPRE, van los BALLENEROS.
```
«Siempre», sola entre dos pausas (0,15 y 0,29 s). Semilla 2001.

**10 · Narrador · techo 3,0 s · sale en 2,98 s** — Desde en**ton**ces, → / la colmena en**te**ra ↗ está des**pier**ta. ↘
```
[low, tense, old deep warm narrator] [quickly] Desde entonces, la colmena entera está despierta.
```
Golpe suave en «despierta». Pausa de 0,15 s; acelerada un 3,6 %. Semilla 1003.

**11 · Narrador · techo 3,7 s · sale en 3,53 s** — Apunta al cora**zón** del Velo, → // donde los cristales **ha**blan. ↘
```
[hushed, mysterious] [quickly] Apunta al corazón del Velo... donde los cristales hablan.
```
Con aire. Pausa de 0,51 s. Semilla 2001.

**12 · Narrador · techo 4,0 s · sale en 3,96 s** — Y canta tan **fuer**te → // que la oye **to**da la Frontera. ↘
```
[hushed, awed, old deep warm narrator] Y canta tan fuerte... que la oye toda la Frontera.
```
La más lenta. El asombro se hace bajando. Pausa de 0,51 s. Semilla 1003. Más corta: añadir `[quickly]`.

**13 · El Guardián · techo 1,6 s · sale en 1,58 s** — …**O**tra… // **vez**. ↘
```
[deep, tired] [quickly] Otra... vez.
```
Cansancio, no amenaza. Pausa de 0,45 s; acelerada un 3,6 %. Semilla 1003. No pedir `sighing`: el suspiro ocupa un segundo entero.

### Capas `[APLICAR EN DAW/POST]`

| Capa | Frases | Cadena |
|---|---|---|
| Radio | 01–04 | Corte por debajo de 420 Hz y por encima de 3.300, +6 dB en 1.700, saturación suave, compresor 3:1. En los vídeos la pone `banda.js` sobre la toma en seco; `RADIO_M` es la muestra ya hecha |
| Piedra | 13 | Tono × 0,84 sin alargar, una octava por debajo al 40 %, eco de sala a 160, 380 y 700 ms, corte en 5.200 Hz. Solo la cola pasa del techo, y ahí hay silencio |

---

## 3 · Nombres y piezas

`VO_<frase>_<personaje>_<minuto del máster>_<capa>_M.wav`. La `M` es de mono.

| Capa | Qué es | Dónde está |
|---|---|---|
| `DRY` | La toma buena, en seco. De aquí sale todo | repositorio y paquete |
| `PIEDRA` | La 13 con su efecto | repositorio y paquete |
| `RADIO` | Muestra de las 01–04 con el intercomunicador | paquete |
| `RESERVA_DRY` | Segunda toma, también dentro del techo | paquete |

| Frase | Máster | Máster sin textos | Teaser | Vertical | Anuncio A (×3) | Anuncio B (×3), bucle y fondo limpio |
|---|---|---|---|---|---|---|
| 01 | 0:02,5 | 0:02,5 | 0:00,3 | 0:00,3 | 0:00,2 | — |
| 02 | 0:05 | 0:05 | 0:02,5 | 0:02,5 | 0:02,25 | — |
| 03 | 0:06,5 | 0:06,5 | 0:04 | 0:04 | 0:03,6 | — |
| 04 | 0:08,05 | 0:08,05 | 0:05,3 | 0:05,3 | 0:04,95 | — |
| 05 | 0:11,55 | 0:11,55 | 0:08,15 | 0:08,15 | — | — |
| 06 | 0:13,75 | 0:13,75 | — | — | — | — |
| 07 | 0:32,5 | 0:32,5 | — | — | — | — |
| 08 | 0:33,75 | 0:33,75 | — | — | — | — |
| 09 | 0:36,2 | 0:36,2 | — | — | — | — |
| 10 | 0:40,2 | 0:40,2 | — | — | — | — |
| 11 | 0:44,2 | 0:44,2 | — | — | — | — |
| 12 | 0:48,2 | 0:48,2 | — | — | — | — |
| 13 | 1:01 | 1:01 | — | — | — | — |
| **Total** | **13** | **13** | **5** | **5** | **4** | **0** |

Es siempre el mismo archivo: no hay versiones por pieza. `manifiesto.json` dice de cada uno cuánto dura, cuánto le sobra, sus pausas, cuánto se ha acelerado o frenado y de qué toma sale.

---

## 4 · Cuándo estirar, cuándo repetir y cómo se comprueba

```
python3 herramientas/trailer/voces.py genera tomas 8      8 tomas por frase, con otras semillas (cuesta dinero)
python3 herramientas/trailer/voces.py mide tomas          transcribe, mide y ordena de mejor a peor
python3 herramientas/trailer/voces.py monta tomas         ajusta y saca los WAV de las elegidas (ELEGIDAS, en el propio archivo)
python3 herramientas/trailer/voces.py revisa              comprueba lo que ha salido
```

`monta` necesita las tomas originales: van en el paquete, en `tomas_originales/`. Con la misma semilla el motor devolvió la misma toma, muestra a muestra, en las dos que se han comprobado; ElevenLabs no lo garantiza.

**Si una toma no cabe, por este orden:**

1. Quitar el aire de delante y de detrás.
2. Llevar las pausas a su mínimo: 0,15 s las cortas y 0,45 s las largas.
3. Acelerar la voz sin cambiar el tono, **hasta un 8 %**. En esta entrega, lo más es un 3,6 % (y un 5,7 % en una de reserva). Lo contrario también vale: la 03 va frenada un 7 % para que se entienda.
4. Si aún no cabe, repetirla con `[quickly]` o con menos puntuación. Nunca recortar una sílaba.

**Se repite siempre** si cambia una palabra, se repite el texto, hay risa o suspiro sin pedirlo, el tono se aleja más de cinco semitonos del de su personaje o suena a otra cosa (una orden que parece pregunta).

| Control | Criterio | Cómo |
|---|---|---|
| Texto | Palabra por palabra | Automático: transcripción de cada archivo |
| Techo | El archivo entero dentro del hueco | Automático |
| Pausas | 0,15–0,30 s y 0,45–0,80 s | Automático: silencio medido, no el que dice la transcripción |
| Chasquidos | Bordes por debajo de −34 dB; fundido de 5 a 60 ms en cada corte | Automático |
| Nivel | −20 dB de media donde hay habla, picos por debajo de −3 dB | Automático |
| Siseo | Entre 5 y 11 kHz, al menos 5 dB por debajo de la vocal más fuerte. Todas cumplen: no se ha usado reductor de eses | Medido una vez |
| Ruido de sala | El motor entrega silencio digital (−87 dB): los huecos se rellenan con silencio. Si entra una voz grabada por una persona, hay que poner debajo su propio fondo | — |
| Voz contra mezcla | Al menos 10 dB por encima de lo demás, de 300 a 4.000 Hz | Medido en las pistas separadas |
| Piezas sin voz | Anuncio B, bucle y fondo limpio: 0 frases y pista de voz en silencio | Automático |
| Acento | Castellano de España | **Indicios, no certeza**: un modelo de escucha las da por peninsulares, pero se equivoca a veces |
| Interpretación | Que dé miedo quien tiene que darlo | **Pendiente: un oído humano** |
