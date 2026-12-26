# Idiomas: cómo funciona la versión en inglés

El juego se escribe en español, en `juego/js`. El inglés no toca esos archivos: sale al juntar el código, cambiando los textos por los del diccionario.

```
juego/js/*.js  ─┬─ juntar.js ──────────────→  juego/dist/juego.js, luego.js         (español)
                └─ juntar.js + diccionario ─→  juego/dist/en/juego.js, luego.js      (inglés)
herramientas/idiomas/en/<archivo>.json
```

Quien juega solo descarga su idioma. No hay consultas a ningún diccionario mientras se juega: en la versión inglesa los textos ya están escritos en inglés dentro del código.

## Cuando cambias o añades un texto

1. Escribe el texto en español en `juego/js`, como siempre.
2. `node herramientas/idiomas/revisa.js` dice qué falta por traducir y qué traducciones se han quedado sin su texto.
3. Añade o corrige la línea en `herramientas/idiomas/en/<el mismo archivo>.json`.
4. `node herramientas/juntar.js`.

La prueba «inglés: cada texto tiene su traducción» falla si te saltas el paso 3, así que no se puede publicar a medias.

## El diccionario

```json
{
 "textos": { "Te quedan {0} saltos": "{0} jumps left" },
 "parches": [ ["código en español", "código en inglés"] ],
 "deja": [ "Meteor Wake Studio" ]
}
```

- **textos.** La clave es la frase española entera, con los huecos numerados por orden: da igual que en el código sea `` `Te quedan ${n} saltos` `` o `'Te quedan '+n+' saltos'`. En inglés los huecos se pueden cambiar de orden o quitar. El HTML se parte por sus etiquetas; dentro de la frase solo quedan las de letra (`<b>`, `<i>`…).
- **parches.** Para lo que no es una frase: plurales, artículos, una palabra que también es el nombre de algo en el código. Cada uno tiene que aparecer exactamente una vez; si no, juntar el código da error y dice cuál.
- **deja.** Textos que se quedan como están a propósito.

Comillas “ ” y apóstrofo ’ de imprenta, nunca rectos.

## Reglas que hay que respetar

- **Cómic.** Las frases se reparten entre las viñetas por su número (`v:['0:1']` en `comic-guion.js`), así que la traducción tiene que tener las mismas frases que el original. Lo comprueba la prueba.
- **Sitios con preposición.** `conPrep('en', sector)` escribe «en la Nebulosa del Velo» o «in the Veil Nebula». No escribas «del» o «al» delante de un nombre que venga de los datos.
- **Fechas y cifras.** Siempre con `LOCAL` (`es-ES` o `en-US`), nunca con el idioma escrito a mano.
- **Voces.** `VOZ_DIR`, en `prologo.js`, dice qué carpeta tiene cada idioma. Un idioma sin carpeta se juega con los bocadillos y sin voces; en Opciones no sale su volumen. Para ponerle voces al inglés basta con dejar los mismos archivos en `juego/audio/voces/prologo-en` y añadir `en:` ahí.

## Cómo se elige

Lo decide `index.html` antes de pedir el código: el que se dejó puesto en Opciones; si no, el del navegador (español, catalán, gallego, euskera y asturiano → español; el resto → inglés). Un enlace con `?idioma=en` abre el juego en inglés y lo deja apuntado: sirve para enviarlo a prensa o a jugadores de fuera.

El progreso, la nube y la tabla del reto del día son los mismos en los dos idiomas. Lo que ya estaba escrito en el diario de la partida en curso se queda en el idioma en que se escribió.

## Comprobaciones

```
node herramientas/idiomas/revisa.js                 textos que faltan o sobran
IDIOMA=en node pruebas/pantallas.js                 las 19 medidas en inglés, y si queda español suelto
IDIOMA=en FOTOS=carpeta node pruebas/pantallas.js pc    además, una captura de cada pantalla
node pruebas/ejecutar.js idioma                     cambio de idioma con la misma partida
```

## Glosario

| Español | Inglés | | Español | Inglés |
|---|---|---|---|---|
| La Sombra del Leviatán | The Leviathan’s Shadow | | Ojo Rojo | Red Eye |
| La Carta del Vacío | the Void Chart | | Madre Brasa | Mother Ember |
| La ruta del Leviatán | The Leviathan Route | | Escarcha | Rime |
| El canto del Enjambre | Song of the Swarm | | Madre Salmodia | Mother Psalm |
| El corazón del Velo | Heart of the Veil | | la capitana Ámbar | Captain Amber |
| El Arca | the Ark | | el Contramaestre (jefe) | the Bosun |
| Puerto Garfio | Port Grapple | | contramaestre (Varo) | first mate |
| el Comprador | the Buyer | | los Cantores | the Cantors |
| Antesala / Anillos / Corazón | Antechamber / Rings / Heart | | el Anciano | the Elder |
| el Zumbido / el Reflejo / el Eco | the Hum / the Reflection / the Echo | | manada / cría | pod / calf |
| repuestos | parts | | renombre | renown |
| lugarteniente | lieutenant | | maestría | mastery |
| postura: Fuego, Defensa, Huida | stance: Fire, Defense, Evade | | legado | legacy |
| partida | run | | taquilla | wardrobe |

## Otro idioma

Copiar la carpeta `en`, traducir los valores, añadir el código a `IDIOMAS` (`herramientas/juntar.js`) y a `IDIOMAS_J` (`juego/js/instalar.js`), y repetir en `index.html` y `manifest.<idioma>.webmanifest` lo que hay para el inglés. Son unas 4.500 frases y 28.000 palabras.
