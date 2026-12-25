# Fichas de voz · Cinemáticas

Todas las frases dichas en voz alta en las cinemáticas del juego, agrupadas **por personaje** y no por campaña. Sirven para elegir voz, dirigir una grabación o escribir los prompts de una voz sintética.

**Qué entra y qué no**
- Entran todas las películas con voz: el prólogo A1 y las cinemáticas A2, A3, B1, B2, C1, C2, D1, D2, D3, E1, E2 y E5. Las películas F1–F4 y E3/E4 no tienen voz: solo música y rótulos.
- No entran los avisos gritados del prólogo jugable (J1 y J2) ni el jaleo de la cantina, que es un efecto de sonido sin palabras.
- **Capitán y tripulantes:** no hay una voz por personaje. Hay una **voz masculina** y una **voz femenina** para el capitán, y otra masculina y otra femenina para el tripulante. Cuando una frase cambia con el género del capitán («capitán» / «capitana»), va escrita una vez, con las dos formas.
- El texto es el del subtítulo, que es lo que se dice. Fuentes: `herramientas/voces_prologo.py`, `herramientas/voces_cine.py` y los textos de `juego/js/cine-*.js`.

**Cómo leer cada frase**
- **Dónde:** la película y el plano (por ejemplo, *B2 P08 · Salmodia*).
- **Edad vocal aparente:** la edad que debe parecer que tiene la voz, no la del personaje en la historia.
- **Género.**
- **Timbre:** el color de la voz (oscuro, claro, rasgado, aireado, metálico…).
- **Tesitura:** la zona en la que se mueve la voz (bajo, barítono, tenor; contralto, mezzosoprano, soprano).
- **Extensión expresiva:** cuánto sube y baja la voz en ese momento concreto. *Estrecha* es casi monótona; *amplia* va del murmullo al grito.
- **Pronunciación:** dicción, acento y ritmo. Todo el juego está en castellano de España, con «vosotros».
- **Personalidad vocal:** cómo suena el personaje por dentro.
- **Cómo lo dice:** la emoción y la intención (enfadado, amenazante, borracho, susurrando…).
- **Acción / motivo:** qué hace mientras habla o por qué lo dice.
- **Voz actual:** la voz del catálogo de ElevenLabs con la que se grabó. Los audios se borraron en la 0.68.0, porque las películas se leen como un cómic; `herramientas/voces_cine2.py` los volvería a generar.

## Índice

1. [El Narrador](#1-el-narrador)
2. [Ojo Rojo](#2-ojo-rojo)
3. [Los guardias pirata](#3-los-guardias-pirata)
4. [Los piratas de la cantina (coro)](#4-los-piratas-de-la-cantina-coro)
5. [El capitán · voz masculina](#5-el-capitán--voz-masculina)
6. [La capitana · voz femenina](#6-la-capitana--voz-femenina)
7. [El tripulante · voz masculina](#7-el-tripulante--voz-masculina)
8. [La tripulante · voz femenina](#8-la-tripulante--voz-femenina)
9. [El Comprador](#9-el-comprador)
10. [El almirante Hask](#10-el-almirante-hask)
11. [Madre Salmodia](#11-madre-salmodia)
12. [Los cristales del Velo](#12-los-cristales-del-velo)
13. [El Archivero](#13-el-archivero)
14. [El Guardián del Arca](#14-el-guardián-del-arca)

---

## 1. El Narrador

### La voz de narrador que quiero

- **Una sola voz para todo el juego.** El narrador es el hilo que une las cinco campañas: si cambia de voz, el jugador pierde ese hilo.
- **Hombre maduro, entre 55 y 65 años aparentes.** Ha visto mucho y no tiene prisa. No es un anciano: la voz está entera, con aire y con cuerpo.
- **Grave, de barítono bajo.** Suena en el pecho, cálida y oscura, con un poco de grano, pero nunca ronca ni rota. Tiene que sonar bien bajito, casi al oído, porque muchas frases van en susurro.
- **Habla de tú al jugador** («Llevas meses siendo su contramaestre»). No narra un cuento a un público: le cuenta al capitán lo que le está pasando. Es cercano y nunca teatral.
- **Pausado y sobrio.** Frases cortas, pausas largas entre ellas y el golpe de voz en la palabra clave. Nunca subraya lo que ya enseña la imagen. Si una frase pide asombro, lo da bajando el volumen, no subiendo el tono.
- **Castellano de España, de dicción limpia.** Distingue la s de la z, sin acento regional marcado. Ninguna sílaba se le come, ni siquiera susurrando.
- **Tres registros a lo largo del juego**, siempre con la misma voz:
  - **Base** (Ojo Rojo, Leviatán, Enjambre, Velo): grave y tranquilo, con un punto de misterio.
  - **Grave y tenso:** cuando algo va mal (la cuarentena, los balleneros, «alguien más lo sabe»). Baja medio tono y aprieta un poco.
  - **El Arca** (E1, E2, E5): más grave y más lento que nunca, casi solemne, con silencios largos. Es el final: el narrador también está impresionado.
- **Referencias de tono:** la voz de un documental de naturaleza nocturno, o la de un viejo marino que cuenta una historia junto al fuego a una sola persona.
- **Voz actual:** daniel.

### Ficha base

| Rasgo | Valor |
|---|---|
| Edad vocal aparente | 55–65 años |
| Género | Masculino |
| Timbre | Oscuro, cálido, de pecho, con algo de grano; nada metálico |
| Tesitura | Barítono bajo (habla hacia el Do2–Sol2, sin subir del Re3) |
| Pronunciación | Castellano de España, dicción limpia, ritmo lento, pausas largas, consonantes suaves |
| Personalidad vocal | Sereno, sabio, cómplice con el jugador; misterioso sin ser siniestro |

### Frases

#### A1 P02 · Puerto Garfio
> «Puerto Garfio. La guarida de Ojo Rojo, el pirata más temido del Cinturón de Kessa.»
- **Edad vocal aparente:** 60 · **Género:** masculino
- **Timbre:** oscuro y cálido · **Tesitura:** barítono bajo
- **Extensión expresiva:** estrecha. Apertura de la historia: tono plano y grave, con un leve peso en «Ojo Rojo» y en «más temido».
- **Pronunciación:** muy pausada; silencio claro tras «Puerto Garfio», que suena casi como un título.
- **Personalidad vocal:** el narrador que abre el libro.
- **Cómo lo dice:** grave, pausado y con respeto, como quien nombra un sitio peligroso.
- **Acción / motivo:** presenta el lugar mientras la cámara se acerca a la estación pirata. Primera frase del juego.

#### A1 P04 · El hangar
> «Llevas meses siendo su contramaestre. Esta noche, por fin, te vas… y no piensas irte con las manos vacías.»
- **Edad vocal aparente:** 60 · **Género:** masculino
- **Timbre:** oscuro y cálido · **Tesitura:** barítono bajo
- **Extensión expresiva:** media. Empieza llano y sube un poco en «por fin». En «con las manos vacías» se le escapa media sonrisa.
- **Pronunciación:** pausa en los puntos suspensivos, pero corta (no más de medio segundo).
- **Personalidad vocal:** cómplice: está del lado del jugador.
- **Cómo lo dice:** grave, con un punto de picardía al final.
- **Acción / motivo:** le cuenta al jugador quién es y qué va a hacer esta noche.

#### A1 P08 · La Carta del Vacío
> «La Carta del Vacío. Un cristal que marca la ruta al tesoro del Leviatán.»
- **Edad vocal aparente:** 60 · **Género:** masculino
- **Timbre:** oscuro y aireado (más aire que en las anteriores) · **Tesitura:** barítono bajo, en la zona más grave
- **Extensión expresiva:** estrecha y baja, casi a media voz.
- **Pronunciación:** lenta. «La Carta del Vacío» suena como un nombre propio, con pausa detrás.
- **Personalidad vocal:** misterioso, como quien revela un secreto.
- **Cómo lo dice:** en voz baja y con misterio.
- **Acción / motivo:** la cámara se acerca al cristal, que brilla sobre su pedestal.

#### A2 P03 · La salida
> «Eras el contramaestre de Ojo Rojo. Ahora eres capitán.» / «Eras la contramaestre de Ojo Rojo. Ahora eres capitana.»
- **Edad vocal aparente:** 60 · **Género:** masculino
- **Timbre:** oscuro y cálido · **Tesitura:** barítono bajo
- **Extensión expresiva:** estrecha, con un pequeño ascenso solemne en «Ahora eres capitán».
- **Pronunciación:** pausa larga entre las dos frases; «capitán/capitana» acentuada y rotunda.
- **Personalidad vocal:** el narrador que da paso a un nuevo capítulo.
- **Cómo lo dice:** grave y tranquilo, con un orgullo contenido.
- **Acción / motivo:** el carguero suelta amarras y sale de Puerto Garfio. Va según el género del capitán.

#### A3 P02 · El Acorazado se parte
> «El Acorazado se parte en dos.»
- **Edad vocal aparente:** 60 · **Género:** masculino
- **Timbre:** oscuro y seco · **Tesitura:** barítono bajo
- **Extensión expresiva:** muy estrecha: una sola línea, sin adornos.
- **Pronunciación:** dicción muy clara, cada palabra separada. «En dos» cae seco.
- **Personalidad vocal:** testigo que no se inmuta.
- **Cómo lo dice:** grave y constatando un hecho, sin celebrarlo.
- **Acción / motivo:** el buque insignia del almirante Hask revienta y se parte por la mitad.

#### A3 P06 · La grieta
> «Al cruzar la Frontera, la Carta del Vacío cruje…»
- **Edad vocal aparente:** 60 · **Género:** masculino
- **Timbre:** oscuro, algo tenso · **Tesitura:** barítono bajo
- **Extensión expresiva:** estrecha, baja, con tensión.
- **Pronunciación:** «cruje» alargada, dejando la frase abierta (sigue en el plano siguiente).
- **Personalidad vocal:** el que intuye que algo va a pasar.
- **Cómo lo dice:** bajo y tenso.
- **Acción / motivo:** la nave cruza la Frontera y el cristal empieza a agrietarse.

#### A3 P07 · Tres luces
> «…y su luz se divide en tres: un zumbido, un reflejo y un eco frío.»
- **Edad vocal aparente:** 60 · **Género:** masculino
- **Timbre:** oscuro y aireado · **Tesitura:** barítono bajo
- **Extensión expresiva:** media. Abre con asombro y enumera las tres luces bajando el tono en cada una. «Eco frío» acaba casi en un susurro.
- **Pronunciación:** pausas iguales entre «un zumbido», «un reflejo» y «un eco frío», como tres golpes.
- **Personalidad vocal:** asombrado, sin perder la calma.
- **Cómo lo dice:** con asombro contenido.
- **Acción / motivo:** la luz del cristal se parte en tres haces de colores. Presenta las tres campañas siguientes.

#### A3 P08 · Las marcas
> «En el cristal se encienden caras que nunca habías visto. Y bajo la luz aparecen marcas grabadas: la carta ya tuvo otros dueños.»
- **Edad vocal aparente:** 60 · **Género:** masculino
- **Timbre:** oscuro y aireado · **Tesitura:** barítono bajo
- **Extensión expresiva:** estrecha y baja. Inquietud creciente; la última cláusula, más lenta.
- **Pronunciación:** pausa antes de «la carta ya tuvo otros dueños», que suena como una revelación.
- **Personalidad vocal:** misterioso.
- **Cómo lo dice:** bajo y misterioso, con un escalofrío al final.
- **Acción / motivo:** aparecen grabados en el cristal: primera pista de que otros llevaron la carta antes.

#### B1 P01 · La luz del Eco
> «Más allá de la Frontera, la Carta del Vacío guarda un eco frío…»
- **Edad vocal aparente:** 60 · **Género:** masculino
- **Timbre:** oscuro y aireado · **Tesitura:** barítono bajo
- **Extensión expresiva:** estrecha y baja. Frase abierta, en suspenso.
- **Pronunciación:** lenta; «eco frío» alargado, dejando que resuene.
- **Personalidad vocal:** misterioso, contemplativo.
- **Cómo lo dice:** bajo y misterioso.
- **Acción / motivo:** el cristal brilla en cian. Abre la campaña del Leviatán.

#### B1 P02 · El que duerme
> «…el canto del Leviatán que duerme. Y ese canto apunta a la migración.»
- **Edad vocal aparente:** 60 · **Género:** masculino
- **Timbre:** oscuro y cálido · **Tesitura:** barítono bajo
- **Extensión expresiva:** estrecha. «Que duerme» se dice casi con respeto, más bajo; la segunda frase vuelve al registro normal.
- **Pronunciación:** pausada, con el canto del leviatán sonando debajo.
- **Personalidad vocal:** sereno, con reverencia.
- **Cómo lo dice:** grave y tranquilo.
- **Acción / motivo:** se oye por primera vez el canto, una voz grave y lejana.

#### B1 P04 · La migración
> «Por la Corriente de los Ecos nadan los leviatanes moribundos, camino de su cementerio.»
- **Edad vocal aparente:** 60 · **Género:** masculino
- **Timbre:** oscuro y cálido, con un poco de tristeza · **Tesitura:** barítono bajo
- **Extensión expresiva:** estrecha, de cadencia descendente: termina más bajo de lo que empieza.
- **Pronunciación:** lenta, como el movimiento de los leviatanes. «Moribundos» con peso.
- **Personalidad vocal:** contemplativo y algo melancólico.
- **Cómo lo dice:** grave, con pena serena.
- **Acción / motivo:** una manada de leviatanes viejos cruza la pantalla, despacio.

#### B1 P05 · Los balleneros
> «Detrás de ellos, siempre, van los balleneros.»
- **Edad vocal aparente:** 60 · **Género:** masculino
- **Timbre:** oscuro, más duro · **Tesitura:** barítono bajo, en lo más grave
- **Extensión expresiva:** estrecha y baja, amenazante.
- **Pronunciación:** «siempre» aislado entre pausas. «Balleneros» cae con desprecio.
- **Personalidad vocal:** sombrío.
- **Cómo lo dice:** ominoso, como quien anuncia un peligro.
- **Acción / motivo:** aparecen las naves balleneras, de hueso y hierro, siguiendo a la manada.

#### B2 P02 · Se parte
> «El arpón de oro se parte.»
- **Edad vocal aparente:** 60 · **Género:** masculino
- **Timbre:** oscuro y seco · **Tesitura:** barítono bajo
- **Extensión expresiva:** muy estrecha. Una constatación.
- **Pronunciación:** clara y cortante, con «se parte» seco.
- **Personalidad vocal:** testigo firme.
- **Cómo lo dice:** grave y tranquilo.
- **Acción / motivo:** se rompe el arpón que tenía preso al leviatán Anciano. Hay silencio antes y después.

#### B2 P04 · Canta
> «El Anciano deja de gritar y, por primera vez en siglos, canta.»
- **Edad vocal aparente:** 60 · **Género:** masculino
- **Timbre:** cálido y aireado · **Tesitura:** barítono bajo
- **Extensión expresiva:** media. Sube poco a poco hasta «canta», que se dice suave, con la voz abierta y emocionada.
- **Pronunciación:** pausa corta antes de «canta».
- **Personalidad vocal:** conmovido, con ternura.
- **Cómo lo dice:** con asombro suave y emoción contenida.
- **Acción / motivo:** el leviatán, libre, deja de gritar de dolor y canta.

#### B2 P06 · Te devuelve
> «Te devuelve al vacío con suavidad.»
- **Edad vocal aparente:** 60 · **Género:** masculino
- **Timbre:** cálido, muy suave · **Tesitura:** barítono bajo
- **Extensión expresiva:** muy estrecha, a media voz.
- **Pronunciación:** lenta; «suavidad» se dice como lo que describe.
- **Personalidad vocal:** tierno.
- **Cómo lo dice:** suave y cálido, casi una nana.
- **Acción / motivo:** el leviatán empuja con cuidado la nave del jugador fuera del cementerio.

#### B2 P07 · El fragmento del Eco
> «La Carta del Vacío arde: el fragmento del Eco se funde con ella.»
- **Edad vocal aparente:** 60 · **Género:** masculino
- **Timbre:** oscuro y cálido · **Tesitura:** barítono bajo
- **Extensión expresiva:** media. «Arde» con algo de fuerza; después, calma.
- **Pronunciación:** pausa en los dos puntos.
- **Personalidad vocal:** solemne.
- **Cómo lo dice:** grave, con solemnidad.
- **Acción / motivo:** el fragmento cian entra en el cristal.

#### B2 P09 · El hueco
> «Al marcharte ves un hueco entre los huesos: un leviatán que debería estar aquí y no está. El que duerme en la Frontera.»
- **Edad vocal aparente:** 60 · **Género:** masculino
- **Timbre:** oscuro y aireado · **Tesitura:** barítono bajo
- **Extensión expresiva:** estrecha y baja, en un misterio que crece. La última frase, más lenta y más baja.
- **Pronunciación:** pausa larga antes de «El que duerme en la Frontera».
- **Personalidad vocal:** misterioso.
- **Cómo lo dice:** bajo, con inquietud.
- **Acción / motivo:** entre los esqueletos del cementerio falta uno. Gancho para la campaña del Arca.

#### C1 P02 · La Reina cae
> «La Reina cayó en las afueras del Velo. Y al morir, cantó.»
- **Edad vocal aparente:** 60 · **Género:** masculino
- **Timbre:** oscuro y cálido · **Tesitura:** barítono bajo
- **Extensión expresiva:** estrecha. «Cantó», más bajo y lento.
- **Pronunciación:** pausa entre las dos frases.
- **Personalidad vocal:** sereno, con un fondo de amenaza.
- **Cómo lo dice:** grave y tranquilo.
- **Acción / motivo:** la reina del Enjambre muere y lanza su última llamada. Abre la campaña del Enjambre.

#### C1 P03 · La colmena abre los ojos
> «Desde entonces, la colmena entera está despierta.»
- **Edad vocal aparente:** 60 · **Género:** masculino
- **Timbre:** oscuro, tenso · **Tesitura:** barítono bajo
- **Extensión expresiva:** estrecha, en tensión.
- **Pronunciación:** «despierta» con un golpe suave.
- **Personalidad vocal:** inquieto.
- **Cómo lo dice:** bajo y tenso.
- **Acción / motivo:** miles de ojos de insecto se encienden en la oscuridad.

#### C1 P04 · La colonia
> «Las colonias de la Frontera han dejado de contestar.»
- **Edad vocal aparente:** 60 · **Género:** masculino
- **Timbre:** oscuro y duro · **Tesitura:** barítono bajo
- **Extensión expresiva:** muy estrecha.
- **Pronunciación:** lenta; el final cae.
- **Personalidad vocal:** sombrío.
- **Cómo lo dice:** grave, como quien da una mala noticia.
- **Acción / motivo:** una colonia a oscuras, con la radio en silencio.

#### C1 P05 · La cuarentena
> «La Armada las ha puesto en cuarentena.»
- **Edad vocal aparente:** 60 · **Género:** masculino
- **Timbre:** oscuro y duro · **Tesitura:** barítono bajo
- **Extensión expresiva:** muy estrecha, fría.
- **Pronunciación:** «cuarentena» separada en sílabas, seca.
- **Personalidad vocal:** sombrío, con un deje de reproche.
- **Cómo lo dice:** grave y seco.
- **Acción / motivo:** las naves grises de la Armada cercan las colonias.

#### C1 P06 · El puente
> «Y la Carta del Vacío zumba como un panal.»
- **Edad vocal aparente:** 60 · **Género:** masculino
- **Timbre:** oscuro y aireado · **Tesitura:** barítono bajo
- **Extensión expresiva:** estrecha y baja.
- **Pronunciación:** «zumba» con la z marcada, casi imitando el sonido.
- **Personalidad vocal:** misterioso.
- **Cómo lo dice:** bajo y misterioso.
- **Acción / motivo:** en el puente del carguero, el cristal vibra en verde.

#### C2 P01 · El corazón se rompe
> «El corazón se rompe y el fragmento cae en tu mano. Está caliente, y zumba.»
- **Edad vocal aparente:** 60 · **Género:** masculino
- **Timbre:** oscuro y cálido · **Tesitura:** barítono bajo
- **Extensión expresiva:** media. Primera frase con algo de fuerza; la segunda, íntima, como una sensación en la piel.
- **Pronunciación:** pausa antes de «y zumba».
- **Personalidad vocal:** cercano: describe lo que el jugador siente.
- **Cómo lo dice:** grave y tranquilo.
- **Acción / motivo:** se rompe el núcleo de la colmena y el fragmento verde cae en la mano del capitán.

#### C2 P02 · Se funden
> «La Carta del Vacío lo reconoce y se funde con él.»
- **Edad vocal aparente:** 60 · **Género:** masculino
- **Timbre:** oscuro y cálido · **Tesitura:** barítono bajo
- **Extensión expresiva:** estrecha.
- **Pronunciación:** pausada.
- **Personalidad vocal:** solemne.
- **Cómo lo dice:** grave y tranquilo.
- **Acción / motivo:** el fragmento entra en el cristal.

#### C2 P03 · La jaula (1)
> «Y entonces lo entiendes: el Enjambre no quería la luz. Quería la llave.»
- **Edad vocal aparente:** 60 · **Género:** masculino
- **Timbre:** oscuro y duro · **Tesitura:** barítono bajo, en lo más grave
- **Extensión expresiva:** estrecha. «Quería la llave» cae como una losa.
- **Pronunciación:** pausa larga antes de «Quería la llave».
- **Personalidad vocal:** grave, revelador.
- **Cómo lo dice:** bajo y grave, como quien entiende algo terrible.
- **Acción / motivo:** revelación: el Enjambre buscaba abrir su jaula.

#### C2 P03 · La jaula (2)
> «Los que hicieron la carta lo crearon como un arma… y lo encerraron. La carta es parte de la llave de su jaula.»
- **Edad vocal aparente:** 60 · **Género:** masculino
- **Timbre:** oscuro y duro · **Tesitura:** barítono bajo
- **Extensión expresiva:** estrecha y baja.
- **Pronunciación:** pausa corta en los puntos suspensivos; «jaula», al final, con peso.
- **Personalidad vocal:** revelador, inquietante.
- **Cómo lo dice:** bajo y grave.
- **Acción / motivo:** se ve a los creadores encerrando al Enjambre.

#### C2 P04 · Dos luces (si es el primer fragmento que ganas)
> «El fragmento del Eco, el de los leviatanes, vibra al lado del nuevo. Dos luces de tres. La carta pesa más que nunca.»
- **Edad vocal aparente:** 60 · **Género:** masculino
- **Timbre:** oscuro y cálido · **Tesitura:** barítono bajo
- **Extensión expresiva:** estrecha. «Pesa más que nunca», más lento y más grave.
- **Pronunciación:** pausa tras «Dos luces de tres».
- **Personalidad vocal:** sereno, con el peso de la responsabilidad.
- **Cómo lo dice:** grave y tranquilo, cansado al final.
- **Acción / motivo:** dos caras del cristal encendidas.

#### C2 P04 · Ya son tres (si ya tenías los otros dos)
> «Los otros dos fragmentos vibran al lado del nuevo. Dos luces más. Ya son tres.»
- **Edad vocal aparente:** 60 · **Género:** masculino
- **Timbre:** oscuro y cálido · **Tesitura:** barítono bajo
- **Extensión expresiva:** media. «Ya son tres» con un pequeño ascenso solemne.
- **Pronunciación:** pausa antes de «Ya son tres».
- **Personalidad vocal:** solemne.
- **Cómo lo dice:** grave, con solemnidad.
- **Acción / motivo:** se completan las tres luces.

#### C2 P08 · Hay otra que canta
> «Al fondo de la radio, muy débil, algo responde. Otro zumbido. Hay otra que canta.»
- **Edad vocal aparente:** 60 · **Género:** masculino
- **Timbre:** aireado, casi susurrado · **Tesitura:** barítono bajo
- **Extensión expresiva:** muy estrecha, en susurro.
- **Pronunciación:** lenta, con pausas largas entre las tres frases. Ninguna sílaba se pierde.
- **Personalidad vocal:** inquieto.
- **Cómo lo dice:** susurrando, con desasosiego.
- **Acción / motivo:** por la radio se oye otra reina. Cierre amenazante de la campaña.

#### D1 P01 · La luz del Reflejo
> «Al cruzar la Frontera, una de las luces de la carta se volvió reflejo.»
- **Edad vocal aparente:** 60 · **Género:** masculino
- **Timbre:** oscuro y cálido · **Tesitura:** barítono bajo
- **Extensión expresiva:** estrecha.
- **Pronunciación:** pausada; «reflejo» suave.
- **Personalidad vocal:** sereno.
- **Cómo lo dice:** grave y tranquilo.
- **Acción / motivo:** el cristal se enciende en azul. Abre la campaña del Velo.

#### D1 P02 · El Velo
> «Apunta al corazón del Velo, donde los cristales hablan.»
- **Edad vocal aparente:** 60 · **Género:** masculino
- **Timbre:** oscuro y aireado · **Tesitura:** barítono bajo
- **Extensión expresiva:** estrecha y baja.
- **Pronunciación:** «hablan» suave, alargado.
- **Personalidad vocal:** misterioso.
- **Cómo lo dice:** bajo y misterioso.
- **Acción / motivo:** se ve la nebulosa del Velo.

#### D2 P04 · El primero (si el capitán es Varo)
> «El cristal enseña al primero. Tiene la cara de Varo, y su cicatriz.»
- **Edad vocal aparente:** 60 · **Género:** masculino
- **Timbre:** oscuro y duro · **Tesitura:** barítono bajo
- **Extensión expresiva:** estrecha. «Y su cicatriz», más lento.
- **Pronunciación:** pausa antes de «Tiene la cara de Varo».
- **Personalidad vocal:** grave y revelador.
- **Cómo lo dice:** bajo y grave.
- **Acción / motivo:** el Archivo enseña que Varo ya llevó la carta en otra vida.

#### D2 P04 · El primero (si la capitana es Zhe)
> «Del fondo del Archivo sale una voz de mujer, y vuelve a su dueña.»
- **Edad vocal aparente:** 60 · **Género:** masculino
- **Timbre:** cálido y suave · **Tesitura:** barítono bajo
- **Extensión expresiva:** media, de asombro tierno.
- **Pronunciación:** «vuelve a su dueña», lento y suave.
- **Personalidad vocal:** conmovido.
- **Cómo lo dice:** con asombro suave.
- **Acción / motivo:** Zhe recupera la voz que perdió.

#### D2 P05 · El fragmento del Reflejo
> «El fragmento del Reflejo se funde con la carta.»
- **Edad vocal aparente:** 60 · **Género:** masculino
- **Timbre:** oscuro y cálido · **Tesitura:** barítono bajo
- **Extensión expresiva:** estrecha.
- **Pronunciación:** pausada.
- **Personalidad vocal:** solemne.
- **Cómo lo dice:** grave y tranquilo.
- **Acción / motivo:** final cálido del Velo: el fragmento azul entra en el cristal.

#### D2 P06 · Alguien más lo sabe
> «Ya sabes qué llevas. Y que alguien más lo sabe.»
- **Edad vocal aparente:** 60 · **Género:** masculino
- **Timbre:** aireado, apagado · **Tesitura:** barítono bajo
- **Extensión expresiva:** muy estrecha, a media voz.
- **Pronunciación:** pausa larga antes de «Y que alguien más lo sabe».
- **Personalidad vocal:** inquieto.
- **Cómo lo dice:** bajo, en voz queda, con desasosiego.
- **Acción / motivo:** cierre del final cálido. Alude al Comprador.

#### D3 P03 · Dos siluetas
> «El Archivo enseña dos siluetas que llevaron la carta antes que tú. No dice quiénes eran.»
- **Edad vocal aparente:** 60 · **Género:** masculino
- **Timbre:** oscuro y duro · **Tesitura:** barítono bajo
- **Extensión expresiva:** estrecha.
- **Pronunciación:** «No dice quiénes eran», seco.
- **Personalidad vocal:** grave, con un punto de reproche.
- **Cómo lo dice:** bajo y grave.
- **Acción / motivo:** final frío del Velo: el Archivo, roto, solo enseña sombras.

#### D3 P04 · El fragmento
> «El fragmento del Reflejo se funde con la carta. Ya sabes qué llevas. Y que alguien más lo sabe.»
- **Edad vocal aparente:** 60 · **Género:** masculino
- **Timbre:** oscuro, apagado · **Tesitura:** barítono bajo
- **Extensión expresiva:** estrecha, más fría que en el final cálido.
- **Pronunciación:** pausas entre las tres frases.
- **Personalidad vocal:** sombrío.
- **Cómo lo dice:** bajo y grave, sin calidez.
- **Acción / motivo:** cierre del final frío del Velo.

#### E1 P01 · Tres luces
> «Con los tres fragmentos, la carta deja de ser un mapa.»
- **Edad vocal aparente:** 60 · **Género:** masculino
- **Timbre:** muy oscuro y cálido · **Tesitura:** barítono bajo, en lo más grave
- **Extensión expresiva:** muy estrecha y solemne.
- **Pronunciación:** más lento que nunca, con silencios largos.
- **Personalidad vocal:** solemne: empieza el final.
- **Cómo lo dice:** muy grave y pausado.
- **Acción / motivo:** abre la campaña del Arca.

#### E1 P02 · Oro
> «Las tres luces se juntan en una sola, dorada, y apuntan más allá del cementerio de los leviatanes. La llave está entera.»
- **Edad vocal aparente:** 60 · **Género:** masculino
- **Timbre:** muy oscuro y cálido · **Tesitura:** barítono bajo
- **Extensión expresiva:** media. Va creciendo hasta «dorada» y baja después; «La llave está entera», tras una pausa, solemne.
- **Pronunciación:** lenta; pausa larga antes de la última frase.
- **Personalidad vocal:** asombrado y solemne.
- **Cómo lo dice:** muy grave, con asombro creciente.
- **Acción / motivo:** las tres luces se funden en una dorada.

#### E1 P03 · Canta
> «Y canta tan fuerte que la oye toda la Frontera.»
- **Edad vocal aparente:** 60 · **Género:** masculino
- **Timbre:** muy oscuro y aireado · **Tesitura:** barítono bajo
- **Extensión expresiva:** estrecha, a media voz.
- **Pronunciación:** lenta.
- **Personalidad vocal:** ominoso.
- **Cómo lo dice:** muy grave, en voz baja y amenazante.
- **Acción / motivo:** la llamada de la carta llega a Hask, a Ojo Rojo, al leviatán dormido y al Comprador.

#### E1 P06c · El Reflejo late (si acabaste el Velo con el final cálido)
> «En la carta, el Reflejo late con calma: los cristales del Velo están contigo.»
- **Edad vocal aparente:** 60 · **Género:** masculino
- **Timbre:** cálido y suave · **Tesitura:** barítono bajo
- **Extensión expresiva:** estrecha y amable.
- **Pronunciación:** pausada.
- **Personalidad vocal:** tranquilizador.
- **Cómo lo dice:** grave, calmado, reconfortante.
- **Acción / motivo:** recompensa por el final cálido: los cristales apoyan al capitán.

#### E2 P01 · El coloso se arrodilla
> «El coloso se arrodilla. Las tres gemas de su pecho se apagan, y detrás de él la puerta empieza a abrirse.»
- **Edad vocal aparente:** 60 · **Género:** masculino
- **Timbre:** muy oscuro y cálido · **Tesitura:** barítono bajo
- **Extensión expresiva:** estrecha y solemne.
- **Pronunciación:** muy lenta, con pausas entre cada imagen.
- **Personalidad vocal:** solemne, reverente.
- **Cómo lo dice:** muy grave y pausado.
- **Acción / motivo:** cae el Guardián del Arca.

#### E2 P02 · La rendija
> «Por la rendija sale una luz blanca, sin forma y sin fondo. La carta deja de cantar.»
- **Edad vocal aparente:** 60 · **Género:** masculino
- **Timbre:** muy aireado, casi susurrado · **Tesitura:** barítono bajo
- **Extensión expresiva:** muy estrecha, en susurro.
- **Pronunciación:** pausa larga antes de «La carta deja de cantar».
- **Personalidad vocal:** sobrecogido.
- **Cómo lo dice:** casi susurrando, con asombro.
- **Acción / motivo:** la puerta del Arca se entreabre.

#### E2 P03 · Otra vez (si el capitán es Varo)
> «Los glifos del marco se encienden todos a la vez al ver a Varo. De la luz sale una voz sin boca.»
- **Edad vocal aparente:** 60 · **Género:** masculino
- **Timbre:** muy oscuro y aireado · **Tesitura:** barítono bajo
- **Extensión expresiva:** estrecha, inquieta.
- **Pronunciación:** pausa antes de «De la luz sale una voz sin boca».
- **Personalidad vocal:** inquieto.
- **Cómo lo dice:** muy grave, en voz baja, con desasosiego.
- **Acción / motivo:** la puerta reconoce a Varo. Da paso a la voz del Guardián.

#### E5 P01 · El diario (si cruzas la puerta)
> «La última entrada del diario de a bordo, escrita ante la puerta, antes de entrar en la luz:»
- **Edad vocal aparente:** 60 · **Género:** masculino
- **Timbre:** muy oscuro y cálido · **Tesitura:** barítono bajo
- **Extensión expresiva:** estrecha; acaba en suspenso, abriendo la entrada del diario.
- **Pronunciación:** muy lenta.
- **Personalidad vocal:** solemne y despedido.
- **Cómo lo dice:** muy grave y pausado.
- **Acción / motivo:** epílogo del final «cruzar». Después lee el capitán.

#### E5 P01 · El diario (si sellas la puerta)
> «La puerta se cierra con un sonido de campana. La carta se enfría en la mano del capitán y ya no canta. Diario de a bordo, días después:»
- **Edad vocal aparente:** 60 · **Género:** masculino
- **Timbre:** muy oscuro y cálido · **Tesitura:** barítono bajo
- **Extensión expresiva:** estrecha; un poco de alivio en «ya no canta».
- **Pronunciación:** muy lenta; pausa larga antes de «Diario de a bordo».
- **Personalidad vocal:** solemne, en paz.
- **Cómo lo dice:** muy grave y sereno.
- **Acción / motivo:** epílogo del final «sellar».

#### E5 P01 · El diario (si el capitán no tiene entrada)
> «El capitán guarda silencio ante la puerta. Lo que vivió antes de la carta se queda, por ahora, sin contar.»
- **Edad vocal aparente:** 60 · **Género:** masculino
- **Timbre:** muy oscuro y cálido · **Tesitura:** barítono bajo
- **Extensión expresiva:** estrecha.
- **Pronunciación:** muy lenta; «por ahora» entre pausas.
- **Personalidad vocal:** solemne, con un punto de promesa.
- **Cómo lo dice:** muy grave y pausado.
- **Acción / motivo:** sustituye a la entrada del diario cuando el capitán no ha resuelto su historia.

#### E5 P02 · El Comprador (1)
> «El comunicador se enciende solo. En la pantalla, una silueta a contraluz y dos puntos de luz dorada.»
- **Edad vocal aparente:** 60 · **Género:** masculino
- **Timbre:** muy oscuro y aireado · **Tesitura:** barítono bajo
- **Extensión expresiva:** muy estrecha, en voz baja.
- **Pronunciación:** lenta.
- **Personalidad vocal:** receloso.
- **Cómo lo dice:** muy grave y en voz baja, con cautela.
- **Acción / motivo:** aparece el Comprador.

#### E5 P02 · El Comprador (2)
> «El comunicador se apaga. Los dos puntos dorados tardan un momento en irse.»
- **Edad vocal aparente:** 60 · **Género:** masculino
- **Timbre:** muy oscuro y aireado · **Tesitura:** barítono bajo
- **Extensión expresiva:** muy estrecha; la última palabra se queda flotando.
- **Pronunciación:** lenta; «en irse» alargado.
- **Personalidad vocal:** inquieto.
- **Cómo lo dice:** muy grave y en voz baja.
- **Acción / motivo:** última frase del juego. El Comprador se va, pero no del todo.

---

## 2. Ojo Rojo

### Ficha base

| Rasgo | Valor |
|---|---|
| Edad vocal aparente | 45–55 años |
| Género | Masculino |
| Timbre | Oscuro, rasgado, de pecho; voz de cantina, gastada por el grito y el alcohol |
| Tesitura | Bajo-barítono (habla hacia el La1–Mi2 y sube a gritos hasta el Do3) |
| Pronunciación | Castellano de España, rotundo, con las erres muy marcadas; palabras mordidas cuando grita |
| Personalidad vocal | Un hombre enorme y temido, bravucón y fanfarrón; cuando se enfada da miedo de verdad |
| Voz actual | james (antes fin, que sonaba demasiado aguda) |

### Frases

#### A1 P03 · La cantina (el brindis)
> «¡Bebed, perros! ¡Que mañana el Cinturón entero es nuestro!»
- **Edad vocal aparente:** 50 · **Género:** masculino
- **Timbre:** rasgado y oscuro, con la voz suelta por el alcohol · **Tesitura:** bajo-barítono, gritando hacia arriba
- **Extensión expresiva:** amplia: grito de fiesta, con los picos en «¡BEBED!» y en «ENTERO».
- **Pronunciación:** borracho pero entendible; arrastra un poco las vocales.
- **Personalidad vocal:** jefe pirata eufórico y chulo.
- **Cómo lo dice:** borracho, jubiloso, gritando a toda la sala.
- **Acción / motivo:** de pie junto a la mesa, alza la jarra y la estampa contra la madera para brindar con su banda.

#### A1 P03 · La cantina (la carcajada, sin subtítulo)
> «¡Ja, ja, ja, jaaa! ¡Ja, ja, ja!»
- **Edad vocal aparente:** 50 · **Género:** masculino
- **Timbre:** muy de pecho, resonante y rasgado · **Tesitura:** bajo-barítono
- **Extensión expresiva:** amplia: carcajada que retumba y se apaga.
- **Pronunciación:** risa abierta, en «a»; que suene a risa y no a texto leído.
- **Personalidad vocal:** fanfarrón, triunfal.
- **Cómo lo dice:** carcajada de barriga, borracho y satisfecho.
- **Acción / motivo:** se ríe con el coro de piratas. El plano se corta en mitad de la risa.

#### A1 P12 · El intercomunicador
> «¿¡Quién anda en mi camarote!? ¡Que nadie salga del puerto!»
- **Edad vocal aparente:** 50 · **Género:** masculino
- **Timbre:** rasgado, oscuro, saturado por el altavoz · **Tesitura:** bajo-barítono, gritando
- **Extensión expresiva:** amplia. La primera frase es un rugido; la segunda baja a un gruñido amenazante.
- **Pronunciación:** muy marcada: «QUIÉN», «MI» y «NADIE» son golpes de voz.
- **Personalidad vocal:** furioso, temible.
- **Cómo lo dice:** furioso, gritando; después, gruñendo y amenazante.
- **Acción / motivo:** ha saltado la alarma del camarote y grita por el intercomunicador de toda la estación. Se le oye a través de un altavoz.

#### A2 P04 · El holograma
> «¿Me oyes, contramaestre? Me has robado una nave y mi carta. Te voy a colgar del mástil por las dos cosas.»
- **Edad vocal aparente:** 50 · **Género:** masculino
- **Timbre:** rasgado y oscuro, con un filtro de holograma · **Tesitura:** bajo-barítono, en la zona grave
- **Extensión expresiva:** media. Frío al principio, sube en «MI carta» y vuelve a bajar a un gruñido en la amenaza.
- **Pronunciación:** lenta y masticada, cada palabra separada. «MI» marcado.
- **Personalidad vocal:** rabia fría, más peligrosa que el grito.
- **Cómo lo dice:** amenazante, con furia contenida; gruñe la última frase.
- **Acción / motivo:** aparece en un holograma en el puente del carguero y amenaza al capitán que le ha robado.

---

## 3. Los guardias pirata

Son dos guardias distintos: el del pasillo y el de la persecución. Pueden tener la misma voz.

### Ficha base

| Rasgo | Valor |
|---|---|
| Edad vocal aparente | 35–45 años |
| Género | Masculino |
| Timbre | Medio, algo áspero, de hombre de tropa; nada agudo |
| Tesitura | Barítono |
| Pronunciación | Castellano de España, coloquial y descuidado |
| Personalidad vocal | Pirata de a pie: aburrido cuando vigila y bruto cuando persigue |
| Voz actual | callum (el del pasillo antes era sam, que sonaba agudo) |

### Frases

#### A1 P05 · El pasillo (el guardia que bosteza)
> «Otra noche de guardia… y el jefe de juerga en la cantina.»
- **Edad vocal aparente:** 40 · **Género:** masculino
- **Timbre:** apagado, adormilado · **Tesitura:** barítono, en la zona baja
- **Extensión expresiva:** muy estrecha: un murmullo para sí.
- **Pronunciación:** arrastrada y medio comida, de quien se está durmiendo.
- **Personalidad vocal:** aburrido, quejica.
- **Cómo lo dice:** bostezando y murmurando, con fastidio.
- **Acción / motivo:** bosteza al empezar. Hace la ronda sin ganas mientras el capitán se esconde tras unas cajas.

#### A1 P13 · La huida (el guardia que da la alarma)
> «¡Ahí está! ¡Es el contramaestre! ¡Cogedlo!» / «¡Ahí está! ¡Es la contramaestre! ¡Cogedla!»
- **Edad vocal aparente:** 40 · **Género:** masculino
- **Timbre:** áspero, abierto · **Tesitura:** barítono, gritando hacia arriba
- **Extensión expresiva:** amplia: tres gritos seguidos, cada uno más alto.
- **Pronunciación:** rápida y cortada, sin aliento.
- **Personalidad vocal:** bruto y excitado por la caza.
- **Cómo lo dice:** gritando, alarmado, dando la voz de alerta.
- **Acción / motivo:** ve al capitán huyendo por el hangar y avisa a los demás mientras corre detrás. Va según el género del capitán.

---

## 4. Los piratas de la cantina (coro)

Tres piratas gritan el mismo brindis casi a la vez, con un pequeño desfase. Solo se subtitula el primero.

### Ficha base

| Rasgo | Valor |
|---|---|
| Edad vocal aparente | 30–45 años |
| Género | Dos hombres y una mujer |
| Timbre | Roncos, abiertos, gastados de gritar |
| Tesitura | Barítono, tenor y mezzosoprano grave |
| Pronunciación | Castellano de España, borrachos, a gritos |
| Personalidad vocal | Banda pirata eufórica y fiel a su jefe |
| Voz actual | callum, sam y domi |

### Frases

#### A1 P03 · La cantina (pirata 1)
> «¡Por Ojo Rojo!»
- **Edad vocal aparente:** 40 · **Género:** masculino
- **Timbre:** ronco y grave · **Tesitura:** barítono, gritando
- **Extensión expresiva:** amplia, un solo grito.
- **Pronunciación:** borracho, con la erre de «Rojo» arrastrada.
- **Personalidad vocal:** pirata veterano y leal.
- **Cómo lo dice:** gritando, vitoreando, borracho; acaba con una risa.
- **Acción / motivo:** responde al brindis de Ojo Rojo alzando la jarra.

#### A1 P03 · La cantina (pirata 2, sin subtítulo)
> «¡Por Ojo Rojooo! ¡Eeeh!»
- **Edad vocal aparente:** 30 · **Género:** masculino
- **Timbre:** más claro y chillón · **Tesitura:** tenor, gritando
- **Extensión expresiva:** amplia, con un alarido final.
- **Pronunciación:** alarga la última vocal.
- **Personalidad vocal:** el joven exaltado de la banda.
- **Cómo lo dice:** gritando, eufórico, aullando.
- **Acción / motivo:** se suma al brindis un instante después.

#### A1 P03 · La cantina (pirata 3, sin subtítulo)
> «¡Por Ojo Rojo!» (con una risa cacareante)
- **Edad vocal aparente:** 35 · **Género:** femenino
- **Timbre:** ronco, cortante · **Tesitura:** mezzosoprano grave, gritando
- **Extensión expresiva:** amplia.
- **Pronunciación:** borracha, rápida.
- **Personalidad vocal:** pirata fiera y descarada.
- **Cómo lo dice:** gritando con fiereza; termina con una carcajada cacareante.
- **Acción / motivo:** se suma al brindis la última.

---

## 5. El capitán · voz masculina

El capitán que elige el jugador, si es un hombre (hoy: Varo, Marrow, Hessel y Vantor). Una sola voz para todos. Hay frases que solo dice uno de ellos: van marcadas.

### Ficha base

| Rasgo | Valor |
|---|---|
| Edad vocal aparente | 35–45 años |
| Género | Masculino |
| Timbre | Medio-oscuro, firme, con algo de grano; voz de mando sin necesidad de gritar |
| Tesitura | Barítono |
| Pronunciación | Castellano de España, seco y claro; frases cortas que terminan en firme |
| Personalidad vocal | Habla poco y lo que dice se recuerda. Humor seco, bravuconería tranquila, y debajo, cansancio y conciencia |
| Voz actual | brian (una sola para todos los capitanes) |

### Frases

#### A1 P09 · El capitán
> «Ya es mía.»
- **Edad vocal aparente:** 40 · **Género:** masculino
- **Timbre:** oscuro, a media voz · **Tesitura:** barítono, en la zona grave
- **Extensión expresiva:** muy estrecha: un susurro.
- **Pronunciación:** lenta, las dos palabras separadas.
- **Personalidad vocal:** contenido y satisfecho.
- **Cómo lo dice:** susurrando, con satisfacción y media sonrisa.
- **Acción / motivo:** primer plano del capitán, iluminado desde abajo por la carta que acaba de coger.

#### A1 P15 · A contraluz
> «Pues abrámonos paso.»
- **Edad vocal aparente:** 40 · **Género:** masculino
- **Timbre:** firme · **Tesitura:** barítono
- **Extensión expresiva:** estrecha, decidida.
- **Pronunciación:** rápida y resuelta; «abrámonos» con fuerza.
- **Personalidad vocal:** resuelto, de acción.
- **Cómo lo dice:** con determinación, enérgico.
- **Acción / motivo:** a contraluz en la compuerta del hangar, listo para pelear hasta el carguero.

#### A2 P04 · El holograma
> «Ven a buscarla, Ojo Rojo. El vacío es muy grande.»
- **Edad vocal aparente:** 40 · **Género:** masculino
- **Timbre:** firme, con sorna · **Tesitura:** barítono
- **Extensión expresiva:** estrecha; la segunda frase, con una sonrisa que se oye.
- **Pronunciación:** clara, sin prisa.
- **Personalidad vocal:** chulo, tranquilo ante la amenaza.
- **Cómo lo dice:** desafiante, con burla seca.
- **Acción / motivo:** contesta a la amenaza de Ojo Rojo y corta la comunicación.

#### A3 P09 · Tres rutas
> «Tres rutas. Y un tesoro al final de todas.»
- **Edad vocal aparente:** 40 · **Género:** masculino
- **Timbre:** cálido · **Tesitura:** barítono
- **Extensión expresiva:** estrecha, con una sonrisa.
- **Pronunciación:** pausa entre las dos frases.
- **Personalidad vocal:** confiado, con apetito de aventura.
- **Cómo lo dice:** seguro, a media voz, sonriendo.
- **Acción / motivo:** mira los tres haces de luz que salen del cristal.

#### B1 P07 · El puente
> «Si los leviatanes saben adónde van, nosotros también. Seguid la corriente.»
- **Edad vocal aparente:** 40 · **Género:** masculino
- **Timbre:** firme · **Tesitura:** barítono
- **Extensión expresiva:** media: razona la primera frase y da la orden en la segunda.
- **Pronunciación:** «Seguid la corriente», marcada, de orden.
- **Personalidad vocal:** líder.
- **Cómo lo dice:** resuelto, dando una orden.
- **Acción / motivo:** en el puente, con la manada de leviatanes al otro lado del ventanal.

#### B2 P10 · El capitán
> «Uno que no quiso morir. Ya iremos a saludarlo.»
- **Edad vocal aparente:** 40 · **Género:** masculino
- **Timbre:** oscuro, a media voz · **Tesitura:** barítono
- **Extensión expresiva:** estrecha.
- **Pronunciación:** lenta; «saludarlo» con ironía.
- **Personalidad vocal:** humor seco.
- **Cómo lo dice:** irónico y tranquilo, en voz baja.
- **Acción / motivo:** responde a la noticia del leviatán que falta en el cementerio.

#### C1 P06 · El puente
> «La carta los llama, y ellos tienen algo nuestro. Vamos a buscarlo antes de que la marea se lo trague todo.»
- **Edad vocal aparente:** 40 · **Género:** masculino
- **Timbre:** oscuro y firme · **Tesitura:** barítono
- **Extensión expresiva:** media: sombrío al principio y resuelto en «Vamos a buscarlo».
- **Pronunciación:** clara, sin prisa.
- **Personalidad vocal:** decidido ante el peligro.
- **Cómo lo dice:** grave y decidido.
- **Acción / motivo:** en el puente, con la carta zumbando, decide entrar en territorio del Enjambre.

#### C2 P06 · Los colonos (si los salvaste a todos)
> «Están vivos. La Armada quería quemarlos. Que vengan a contarlos.»
- **Edad vocal aparente:** 40 · **Género:** masculino
- **Timbre:** firme y abierto · **Tesitura:** barítono
- **Extensión expresiva:** media, con orgullo; «Que vengan a contarlos», desafiante.
- **Pronunciación:** frases cortas, separadas.
- **Personalidad vocal:** orgulloso y desafiante.
- **Cómo lo dice:** con orgullo y desafío.
- **Acción / motivo:** mira a los colonos que ha rescatado de la cuarentena.

#### C2 P06 · Los colonos (si salvaste a algunos)
> «Hemos sacado de ahí a los que hemos podido. No son todos. Pero son.»
- **Edad vocal aparente:** 40 · **Género:** masculino
- **Timbre:** cansado, a media voz · **Tesitura:** barítono
- **Extensión expresiva:** estrecha.
- **Pronunciación:** pausas largas; «Pero son», muy corto.
- **Personalidad vocal:** agotado y digno.
- **Cómo lo dice:** cansado y en voz baja, con un orgullo pequeño.
- **Acción / motivo:** mira a los pocos colonos que ha podido sacar.

#### C2 P06 · Los colonos (si no salvaste a ninguno)
> «No hemos salvado a nadie. Que esta luz valga lo que ha costado.»
- **Edad vocal aparente:** 40 · **Género:** masculino
- **Timbre:** apagado y oscuro · **Tesitura:** barítono, en lo grave
- **Extensión expresiva:** muy estrecha.
- **Pronunciación:** lenta, pesada.
- **Personalidad vocal:** culpable, sombrío.
- **Cómo lo dice:** sombrío, en voz baja, con peso.
- **Acción / motivo:** mira el fragmento en la mano, sabiendo lo que ha costado.

#### D1 P07 · El puente
> «Entonces que nos examinen. Y rápido: la Armada también ha visto la luz.»
- **Edad vocal aparente:** 40 · **Género:** masculino
- **Timbre:** seco · **Tesitura:** barítono
- **Extensión expresiva:** estrecha, cortante.
- **Pronunciación:** rápida y tajante.
- **Personalidad vocal:** práctico, impaciente.
- **Cómo lo dice:** seco y decidido.
- **Acción / motivo:** acepta el examen de los cristales, con la Armada pisándole los talones.

#### E1 P07 · A sus puestos
> «Ni hablar. Todo el mundo a sus puestos: vamos a la Antesala.»
- **Edad vocal aparente:** 40 · **Género:** masculino
- **Timbre:** oscuro y firme · **Tesitura:** barítono
- **Extensión expresiva:** estrecha: no levanta la voz.
- **Pronunciación:** pausa después de «Ni hablar»; el resto, claro y sin prisa.
- **Personalidad vocal:** inquebrantable.
- **Cómo lo dice:** tranquilo, en voz baja y sin margen de duda.
- **Acción / motivo:** se niega a entregar la llave a Hask y da la orden de ir al Arca.

#### D2 P04 · El primero (solo Varo, 1)
> «…Entonces la baliza decía la verdad. No otra vez.»
- **Edad vocal aparente:** 40 · **Género:** masculino
- **Timbre:** apagado, casi sin voz · **Tesitura:** barítono, en lo grave
- **Extensión expresiva:** muy estrecha, casi un susurro.
- **Pronunciación:** lenta; «No otra vez» se le escapa.
- **Personalidad vocal:** conmocionado.
- **Cómo lo dice:** muy bajo, temblando, casi susurrando.
- **Acción / motivo:** descubre en el Archivo que ya llevó la carta en otra vida y fracasó.

#### D2 P04 · El primero (solo Varo, 2)
> «La marca de la carta y la de mi mano. Siempre fueron la misma.»
- **Edad vocal aparente:** 40 · **Género:** masculino
- **Timbre:** apagado · **Tesitura:** barítono
- **Extensión expresiva:** muy estrecha.
- **Pronunciación:** lenta, pausada.
- **Personalidad vocal:** aturdido.
- **Cómo lo dice:** en voz baja, aturdido.
- **Acción / motivo:** se mira la cicatriz de la mano, que tiene la misma forma que el grabado de la carta.

#### E2 P03 · Otra vez (solo Varo)
> «Otra vez. Ya lo sé.»
- **Edad vocal aparente:** 40 · **Género:** masculino
- **Timbre:** cálido y suave · **Tesitura:** barítono
- **Extensión expresiva:** muy estrecha.
- **Pronunciación:** pausa con un suspiro suave entre las dos frases.
- **Personalidad vocal:** en paz, resignado.
- **Cómo lo dice:** sereno y bajo, resignado sin amargura.
- **Acción / motivo:** contesta al Guardián, que lo ha reconocido.

#### E5 P01 · El diario · Varo (opción A)
> «La baliza decía: no otra vez. A lo mejor esta es la última. O a lo mejor es la primera que cuenta.»
- **Edad vocal aparente:** 40 · **Género:** masculino
- **Timbre:** cálido, cansado · **Tesitura:** barítono
- **Extensión expresiva:** estrecha, reflexiva.
- **Pronunciación:** pausa larga después de la cita de la baliza.
- **Personalidad vocal:** reflexivo, cansado pero entero.
- **Cómo lo dice:** en voz baja, leyendo su propio diario, pensativo.
- **Acción / motivo:** escribe y lee la última entrada del diario ante la puerta.

#### E5 P01 · El diario · Varo (opción B)
> «Nunca escuché lo que me dejé dicho. Mejor así: esta vez lo he decidido yo, sin consejos de nadie. Ni siquiera míos.»
- **Edad vocal aparente:** 40 · **Género:** masculino
- **Timbre:** cálido · **Tesitura:** barítono
- **Extensión expresiva:** estrecha; «Ni siquiera míos», seco.
- **Pronunciación:** clara y pausada.
- **Personalidad vocal:** resuelto, con humor seco.
- **Cómo lo dice:** en voz baja, decidido, con media sonrisa al final.
- **Acción / motivo:** lee la entrada del diario. Decidió no escuchar el mensaje de su vida anterior.

#### E5 P01 · El diario · Marrow (opción A)
> «El implante que le puse a aquel almirante brillaba igual que esta puerta. Ahora sé de dónde salió. Y lo que costó.»
- **Edad vocal aparente:** 60 (Marrow es mayor: envejecer la voz para él) · **Género:** masculino
- **Timbre:** oscuro y gastado · **Tesitura:** barítono
- **Extensión expresiva:** estrecha y baja.
- **Pronunciación:** lenta; pausa antes de «Y lo que costó».
- **Personalidad vocal:** viejo cirujano atormentado.
- **Cómo lo dice:** grave, con culpa.
- **Acción / motivo:** lee la entrada del diario. Recuerda el implante que puso a Hask.

#### E5 P01 · El diario · Marrow (opción B)
> «Para la Armada ya no existo. Un viejo cirujano sin expediente ante el final del mapa. No está mal para acabar.»
- **Edad vocal aparente:** 60 · **Género:** masculino
- **Timbre:** oscuro y gastado · **Tesitura:** barítono
- **Extensión expresiva:** estrecha, con una risa suave al final.
- **Pronunciación:** pausada.
- **Personalidad vocal:** humor seco, en paz.
- **Cómo lo dice:** irónico y tranquilo; una risita antes de «No está mal».
- **Acción / motivo:** lee la entrada del diario. Borró su expediente de la Armada.

#### E5 P01 · El diario · Hessel (opción A)
> «El chip que me arranqué guardaba una ruta. Acababa aquí. El Comprador sabía dónde iba a terminar todo esto.»
- **Edad vocal aparente:** 40 · **Género:** masculino
- **Timbre:** oscuro, amargo · **Tesitura:** barítono
- **Extensión expresiva:** estrecha; «Acababa aquí» cae.
- **Pronunciación:** pausa antes de la última frase.
- **Personalidad vocal:** amargo, lúcido.
- **Cómo lo dice:** bajo, con amargura, dándose cuenta.
- **Acción / motivo:** lee la entrada del diario. Entiende para qué servía el chip.

#### E5 P01 · El diario · Hessel (opción B)
> «El chip sigue dentro. Que mire. Que vea que he llegado antes que él.»
- **Edad vocal aparente:** 40 · **Género:** masculino
- **Timbre:** frío, firme · **Tesitura:** barítono
- **Extensión expresiva:** estrecha.
- **Pronunciación:** frases muy cortas, cortantes.
- **Personalidad vocal:** desafiante.
- **Cómo lo dice:** frío y desafiante.
- **Acción / motivo:** lee la entrada del diario. Sabe que el Comprador lo vigila por el chip.

#### E5 P01 · El diario · Vantor (opción A)
> «La Orden me paga un diezmo por mis tierras y la profecía dice que mi sangre cantará. Que espere. Primero, esta puerta.»
- **Edad vocal aparente:** 45 · **Género:** masculino
- **Timbre:** pulido, aristocrático · **Tesitura:** barítono
- **Extensión expresiva:** estrecha, altiva.
- **Pronunciación:** muy cuidada, de noble.
- **Personalidad vocal:** orgulloso, seco.
- **Cómo lo dice:** orgulloso y seco, con desdén hacia la Orden.
- **Acción / motivo:** lee la entrada del diario.

#### E5 P01 · El diario · Vantor (opción B)
> «Interrumpí el rito en mis propias tierras. Si la sangre de Vantor tiene que cantar algo, que cante esto: no.»
- **Edad vocal aparente:** 45 · **Género:** masculino
- **Timbre:** pulido, aristocrático · **Tesitura:** barítono
- **Extensión expresiva:** media: solemne y con el golpe final en «no».
- **Pronunciación:** pausa antes de «no», que suena firme y seco.
- **Personalidad vocal:** orgulloso, rebelde.
- **Cómo lo dice:** solemne, desafiante en la última palabra.
- **Acción / motivo:** lee la entrada del diario. Rompió con la profecía de su familia.

---

## 6. La capitana · voz femenina

La capitana que elige el jugador, si es una mujer (hoy: Nera, Ilse, Okoro y Zhe). Una sola voz para todas. Hay frases que solo dice una de ellas: van marcadas.

### Ficha base

| Rasgo | Valor |
|---|---|
| Edad vocal aparente | 35–45 años |
| Género | Femenino |
| Timbre | Medio-oscuro, firme, con algo de grano; voz de mando sin necesidad de gritar |
| Tesitura | Mezzosoprano grave (habla en la zona baja) |
| Pronunciación | Castellano de España, seco y claro; frases cortas que terminan en firme |
| Personalidad vocal | Habla poco y lo que dice se recuerda. Humor seco, bravuconería tranquila, y debajo, cansancio y conciencia |
| Voz actual | domi (una sola para todas las capitanas) |

### Frases

#### A1 P09 · El capitán
> «Ya es mía.»
- **Edad vocal aparente:** 40 · **Género:** femenino
- **Timbre:** oscuro, a media voz · **Tesitura:** mezzosoprano, en la zona grave
- **Extensión expresiva:** muy estrecha: un susurro.
- **Pronunciación:** lenta, las dos palabras separadas.
- **Personalidad vocal:** contenida y satisfecha.
- **Cómo lo dice:** susurrando, con satisfacción y media sonrisa.
- **Acción / motivo:** primer plano de la capitana, iluminada desde abajo por la carta que acaba de coger.

#### A1 P15 · A contraluz
> «Pues abrámonos paso.»
- **Edad vocal aparente:** 40 · **Género:** femenino
- **Timbre:** firme · **Tesitura:** mezzosoprano
- **Extensión expresiva:** estrecha, decidida.
- **Pronunciación:** rápida y resuelta.
- **Personalidad vocal:** resuelta, de acción.
- **Cómo lo dice:** con determinación, enérgica.
- **Acción / motivo:** a contraluz en la compuerta del hangar, lista para pelear hasta el carguero.

#### A2 P04 · El holograma
> «Ven a buscarla, Ojo Rojo. El vacío es muy grande.»
- **Edad vocal aparente:** 40 · **Género:** femenino
- **Timbre:** firme, con sorna · **Tesitura:** mezzosoprano
- **Extensión expresiva:** estrecha; la segunda frase, con una sonrisa que se oye.
- **Pronunciación:** clara, sin prisa.
- **Personalidad vocal:** chula, tranquila ante la amenaza.
- **Cómo lo dice:** desafiante, burlona.
- **Acción / motivo:** contesta a la amenaza de Ojo Rojo y corta la comunicación.

#### A3 P09 · Tres rutas
> «Tres rutas. Y un tesoro al final de todas.»
- **Edad vocal aparente:** 40 · **Género:** femenino
- **Timbre:** cálido · **Tesitura:** mezzosoprano
- **Extensión expresiva:** estrecha, con una sonrisa.
- **Pronunciación:** pausa entre las dos frases.
- **Personalidad vocal:** confiada, con apetito de aventura.
- **Cómo lo dice:** segura, a media voz, sonriendo.
- **Acción / motivo:** mira los tres haces de luz que salen del cristal.

#### B1 P07 · El puente
> «Si los leviatanes saben adónde van, nosotros también. Seguid la corriente.»
- **Edad vocal aparente:** 40 · **Género:** femenino
- **Timbre:** firme · **Tesitura:** mezzosoprano
- **Extensión expresiva:** media: razona la primera frase y da la orden en la segunda.
- **Pronunciación:** «Seguid la corriente», marcada, de orden.
- **Personalidad vocal:** líder.
- **Cómo lo dice:** resuelta, dando una orden.
- **Acción / motivo:** en el puente, con la manada de leviatanes al otro lado del ventanal.

#### B2 P10 · El capitán
> «Uno que no quiso morir. Ya iremos a saludarlo.»
- **Edad vocal aparente:** 40 · **Género:** femenino
- **Timbre:** oscuro, a media voz · **Tesitura:** mezzosoprano
- **Extensión expresiva:** estrecha.
- **Pronunciación:** lenta; «saludarlo» con ironía.
- **Personalidad vocal:** humor seco.
- **Cómo lo dice:** irónica y tranquila, en voz baja.
- **Acción / motivo:** responde a la noticia del leviatán que falta en el cementerio.

#### C1 P06 · El puente
> «La carta los llama, y ellos tienen algo nuestro. Vamos a buscarlo antes de que la marea se lo trague todo.»
- **Edad vocal aparente:** 40 · **Género:** femenino
- **Timbre:** oscuro y firme · **Tesitura:** mezzosoprano
- **Extensión expresiva:** media: sombría al principio y resuelta en «Vamos a buscarlo».
- **Pronunciación:** clara, sin prisa.
- **Personalidad vocal:** decidida ante el peligro.
- **Cómo lo dice:** grave y decidida.
- **Acción / motivo:** en el puente, con la carta zumbando, decide entrar en territorio del Enjambre.

#### C2 P06 · Los colonos (si los salvaste a todos)
> «Están vivos. La Armada quería quemarlos. Que vengan a contarlos.»
- **Edad vocal aparente:** 40 · **Género:** femenino
- **Timbre:** firme y abierto · **Tesitura:** mezzosoprano
- **Extensión expresiva:** media, con orgullo; «Que vengan a contarlos», desafiante.
- **Pronunciación:** frases cortas, separadas.
- **Personalidad vocal:** orgullosa y desafiante.
- **Cómo lo dice:** con orgullo y desafío.
- **Acción / motivo:** mira a los colonos que ha rescatado de la cuarentena.

#### C2 P06 · Los colonos (si salvaste a algunos)
> «Hemos sacado de ahí a los que hemos podido. No son todos. Pero son.»
- **Edad vocal aparente:** 40 · **Género:** femenino
- **Timbre:** cansado, a media voz · **Tesitura:** mezzosoprano
- **Extensión expresiva:** estrecha.
- **Pronunciación:** pausas largas; «Pero son», muy corto.
- **Personalidad vocal:** agotada y digna.
- **Cómo lo dice:** cansada y en voz baja, con un orgullo pequeño.
- **Acción / motivo:** mira a los pocos colonos que ha podido sacar.

#### C2 P06 · Los colonos (si no salvaste a ninguno)
> «No hemos salvado a nadie. Que esta luz valga lo que ha costado.»
- **Edad vocal aparente:** 40 · **Género:** femenino
- **Timbre:** apagado y oscuro · **Tesitura:** mezzosoprano, en lo grave
- **Extensión expresiva:** muy estrecha.
- **Pronunciación:** lenta, pesada.
- **Personalidad vocal:** culpable, sombría.
- **Cómo lo dice:** sombría, en voz baja, con peso.
- **Acción / motivo:** mira el fragmento en la mano, sabiendo lo que ha costado.

#### D1 P07 · El puente
> «Entonces que nos examinen. Y rápido: la Armada también ha visto la luz.»
- **Edad vocal aparente:** 40 · **Género:** femenino
- **Timbre:** seco · **Tesitura:** mezzosoprano
- **Extensión expresiva:** estrecha, cortante.
- **Pronunciación:** rápida y tajante.
- **Personalidad vocal:** práctica, impaciente.
- **Cómo lo dice:** seca y decidida.
- **Acción / motivo:** acepta el examen de los cristales, con la Armada pisándole los talones.

#### E1 P07 · A sus puestos
> «Ni hablar. Todo el mundo a sus puestos: vamos a la Antesala.»
- **Edad vocal aparente:** 40 · **Género:** femenino
- **Timbre:** oscuro y firme · **Tesitura:** mezzosoprano
- **Extensión expresiva:** estrecha: no levanta la voz.
- **Pronunciación:** pausa después de «Ni hablar»; el resto, claro y sin prisa.
- **Personalidad vocal:** inquebrantable.
- **Cómo lo dice:** tranquila, en voz baja y sin margen de duda.
- **Acción / motivo:** se niega a entregar la llave a Hask y da la orden de ir al Arca.

#### D2 P04 · El primero (solo Zhe, 1)
> «…¿Me oís? Es mi voz. Me la han devuelto.»
- **Edad vocal aparente:** 40 · **Género:** femenino
- **Timbre:** ronco, rasposo, de voz que no se ha usado en años · **Tesitura:** mezzosoprano grave
- **Extensión expresiva:** media, frágil: la voz se le quiebra en «Es mi voz».
- **Pronunciación:** insegura al principio, como quien vuelve a probar a hablar.
- **Personalidad vocal:** incrédula y emocionada.
- **Cómo lo dice:** ronca, incrédula, con la voz rompiéndose.
- **Acción / motivo:** Zhe recupera la voz en el Archivo. Es la primera vez que se la oye en la campaña.

#### D2 P04 · El primero (solo Zhe, 2)
> «Hablaba sin mí. Ahora habla conmigo.»
- **Edad vocal aparente:** 40 · **Género:** femenino
- **Timbre:** ronco · **Tesitura:** mezzosoprano grave
- **Extensión expresiva:** estrecha.
- **Pronunciación:** lenta, saboreando cada palabra.
- **Personalidad vocal:** conmovida, serena.
- **Cómo lo dice:** ronca, en voz baja, emocionada.
- **Acción / motivo:** sigue la escena anterior.

#### E2 P03 · Hablo yo (solo Zhe, si recuperó la voz en el Velo)
> «La carta se ha callado. Por una vez, soy yo la que habla primero.»
- **Edad vocal aparente:** 40 · **Género:** femenino
- **Timbre:** ronco pero firme · **Tesitura:** mezzosoprano grave
- **Extensión expresiva:** estrecha, con una pequeña sonrisa.
- **Pronunciación:** clara y tranquila.
- **Personalidad vocal:** serena y orgullosa.
- **Cómo lo dice:** en voz baja, firme, con orgullo pequeño.
- **Acción / motivo:** ante la puerta abierta del Arca.

#### E5 P01 · El diario · Nera (opción A)
> «El mascarón de la Viuda Roja mira hacia la puerta. Os he traído hasta el final, chicos. Solo queda cobrarle la cuenta al Comprador.»
- **Edad vocal aparente:** 40 · **Género:** femenino
- **Timbre:** oscuro, con garra · **Tesitura:** mezzosoprano grave
- **Extensión expresiva:** media: tierna en «chicos» y fría en la última frase.
- **Pronunciación:** pausa antes de la última frase.
- **Personalidad vocal:** fiera, leal a sus muertos.
- **Cómo lo dice:** baja, con cariño fiero; fría al final.
- **Acción / motivo:** lee la entrada del diario. Habla a su antigua tripulación, que murió.

#### E5 P01 · El diario · Nera (opción B)
> «Ya no les debo nada a los muertos. Lo que haga a partir de hoy, lo hago por los vivos de esta nave.»
- **Edad vocal aparente:** 40 · **Género:** femenino
- **Timbre:** cálido y firme · **Tesitura:** mezzosoprano
- **Extensión expresiva:** estrecha.
- **Pronunciación:** clara.
- **Personalidad vocal:** en paz, firme.
- **Cómo lo dice:** tranquila, aliviada y firme.
- **Acción / motivo:** lee la entrada del diario. Ha dejado atrás la venganza.

#### E5 P01 · El diario · Ilse (opción A)
> «La dueña de la Fortuna quería este cristal para cobrarse mi deuda. Que venga a buscarlo aquí. Hoy el precio lo pongo yo.»
- **Edad vocal aparente:** 35 · **Género:** femenino
- **Timbre:** claro, pícaro · **Tesitura:** mezzosoprano
- **Extensión expresiva:** media, juguetona.
- **Pronunciación:** ágil; «Hoy el precio lo pongo yo», con sonrisa.
- **Personalidad vocal:** pícara, desafiante.
- **Cómo lo dice:** desafiante y divertida.
- **Acción / motivo:** lee la entrada del diario. Se ríe de su acreedora.

#### E5 P01 · El diario · Ilse (opción B)
> «Llevo toda la vida huyendo de una deuda. Hoy he llegado a un sitio adonde no llega ningún cobrador.»
- **Edad vocal aparente:** 35 · **Género:** femenino
- **Timbre:** suave, aireado · **Tesitura:** mezzosoprano
- **Extensión expresiva:** muy estrecha, en susurro.
- **Pronunciación:** lenta.
- **Personalidad vocal:** aliviada.
- **Cómo lo dice:** susurrando para sí, aliviada.
- **Acción / motivo:** lee la entrada del diario.

#### E5 P01 · El diario · Okoro (opción A)
> «Jugué la partida con mi aprendiz. Gane quien gane, la próxima mano la repartimos delante de esta puerta.»
- **Edad vocal aparente:** 55 (Okoro es mayor: envejecer la voz para ella) · **Género:** femenino
- **Timbre:** cálido, con grano · **Tesitura:** contralto
- **Extensión expresiva:** estrecha, socarrona.
- **Pronunciación:** pausada, de jugadora de cartas.
- **Personalidad vocal:** vieja jugadora, irónica.
- **Cómo lo dice:** cálida y socarrona.
- **Acción / motivo:** lee la entrada del diario.

#### E5 P01 · El diario · Okoro (opción B)
> «Me levanté de aquella mesa con la mano ganadora. Saber cuándo plantarse es lo único que no le enseñé a nadie.»
- **Edad vocal aparente:** 55 · **Género:** femenino
- **Timbre:** cálido, con grano · **Tesitura:** contralto
- **Extensión expresiva:** estrecha, nostálgica.
- **Pronunciación:** pausada.
- **Personalidad vocal:** satisfecha, nostálgica.
- **Cómo lo dice:** cálida, con nostalgia.
- **Acción / motivo:** lee la entrada del diario.

#### E5 P01 · El diario · Zhe (opción A)
> «Rompí el eco que hablaba con mi voz. Lo que haya que decir aquí, lo digo yo.»
- **Edad vocal aparente:** 40 · **Género:** femenino
- **Timbre:** ronco · **Tesitura:** mezzosoprano grave
- **Extensión expresiva:** estrecha.
- **Pronunciación:** clara, firme.
- **Personalidad vocal:** firme.
- **Cómo lo dice:** ronca, baja y firme.
- **Acción / motivo:** lee la entrada del diario.

#### E5 P01 · El diario · Zhe (opción B)
> «Llevo la esquirla junto al pecho. Suena bajito, como si ella también quisiera ver la puerta.»
- **Edad vocal aparente:** 40 · **Género:** femenino
- **Timbre:** ronco y suave · **Tesitura:** mezzosoprano grave
- **Extensión expresiva:** muy estrecha.
- **Pronunciación:** lenta y suave.
- **Personalidad vocal:** tierna.
- **Cómo lo dice:** ronca, tierna, en voz baja.
- **Acción / motivo:** lee la entrada del diario.

---

## 7. El tripulante · voz masculina

El tripulante que habla en la película es el primero o el segundo de la tripulación del jugador. Si es un hombre (hoy: Ondo, el mecánico mayor, o Brask, el más corpulento), usa esta voz. Cualquier frase de tripulante tiene que poder decirla cualquiera.

### Ficha base

| Rasgo | Valor |
|---|---|
| Edad vocal aparente | 30–40 años |
| Género | Masculino |
| Timbre | Medio, llano, de compañero de a bordo; un poco más claro que el del capitán para que no se confundan |
| Tesitura | Barítono alto / tenor grave |
| Pronunciación | Castellano de España, natural y directa, sin formalidades |
| Personalidad vocal | Leal y práctico; el que avisa, pregunta y pone los pies en el suelo |
| Voz actual | antoni (para cualquier tripulante de voz masculina) |

### Frases

#### A1 P13 · La huida (tripulante 1)
> «¡Capitán, por aquí! Los guardias bajan a la bodega.» / «¡Capitana, por aquí! …»
- **Edad vocal aparente:** 35 · **Género:** masculino
- **Timbre:** tenso · **Tesitura:** barítono alto
- **Extensión expresiva:** media: grito ahogado y después información rápida.
- **Pronunciación:** rápida, con prisa, jadeando.
- **Personalidad vocal:** leal, alerta.
- **Cómo lo dice:** con urgencia, gritando en voz baja para no ser oído.
- **Acción / motivo:** sale de un escondite y llama al capitán con la mano mientras huyen por el hangar.

#### A1 P13 · La huida (tripulante 2)
> «Hay que llegar al puente del carguero y soltar amarras. ¡Ya!»
- **Edad vocal aparente:** 35 · **Género:** masculino
- **Timbre:** firme · **Tesitura:** barítono alto
- **Extensión expresiva:** media, con el golpe en «¡YA!».
- **Pronunciación:** rápida.
- **Personalidad vocal:** práctico.
- **Cómo lo dice:** con urgencia, firme.
- **Acción / motivo:** corre detrás del capitán y explica el plan de huida.

#### A2 P05 · La carta proyecta la ruta
> «Capitán, la carta marca tres sectores. Si la banda nos alcanza, nos emboscará. No perdamos el tiempo.» / «Capitana, …»
- **Edad vocal aparente:** 35 · **Género:** masculino
- **Timbre:** serio · **Tesitura:** barítono alto
- **Extensión expresiva:** estrecha.
- **Pronunciación:** clara y algo rápida, informando.
- **Personalidad vocal:** práctico, preocupado.
- **Cómo lo dice:** serio y con urgencia.
- **Acción / motivo:** señala la ruta que proyecta la carta en el puente.

#### A3 P09 · Tres rutas
> «¿Tres rutas, capitán?» / «¿Tres rutas, capitana?»
- **Edad vocal aparente:** 35 · **Género:** masculino
- **Timbre:** aireado · **Tesitura:** barítono alto
- **Extensión expresiva:** media: subida de pregunta sorprendida.
- **Pronunciación:** a media voz.
- **Personalidad vocal:** sorprendido.
- **Cómo lo dice:** sorprendido, en voz baja.
- **Acción / motivo:** mira los tres haces de luz del cristal.

#### C2 P07 · La radio
> «Capitán… la señal que llamaba a la colmena no venía de la carta. Venía de mucho más lejos.» / «Capitana… …»
- **Edad vocal aparente:** 35 · **Género:** masculino
- **Timbre:** apagado · **Tesitura:** barítono alto
- **Extensión expresiva:** estrecha y baja.
- **Pronunciación:** pausa después de «Capitán»; «mucho más lejos», lento.
- **Personalidad vocal:** inquieto.
- **Cómo lo dice:** en voz baja, inquieto.
- **Acción / motivo:** junto a la radio, ha captado algo que no le gusta.

#### E1 P06a · Una señal amiga (si salvaste colonos)
> «Capitán, una señal amiga: los colonos que sacamos de las Colonias Caídas. Nos esperan en la Antesala.» / «Capitana, …»
- **Edad vocal aparente:** 35 · **Género:** masculino
- **Timbre:** cálido · **Tesitura:** barítono alto
- **Extensión expresiva:** media, aliviada.
- **Pronunciación:** clara, un poco sin aliento.
- **Personalidad vocal:** alegre, aliviado.
- **Cómo lo dice:** aliviado y cálido.
- **Acción / motivo:** recibe la llamada de los colonos rescatados en el Enjambre.

#### E2 P04 · ¿Y ahora qué?
> «¿Y ahora qué, capitán?» / «¿Y ahora qué, capitana?»
- **Edad vocal aparente:** 35 · **Género:** masculino
- **Timbre:** aireado, casi susurrado · **Tesitura:** barítono alto
- **Extensión expresiva:** muy estrecha.
- **Pronunciación:** lenta, en susurro.
- **Personalidad vocal:** sobrecogido.
- **Cómo lo dice:** casi susurrando, con asombro.
- **Acción / motivo:** ante la puerta abierta del Arca, antes de la decisión final.

---

## 8. La tripulante · voz femenina

Igual que la anterior, cuando el tripulante que habla es una mujer (hoy: Rook o Ixa).

### Ficha base

| Rasgo | Valor |
|---|---|
| Edad vocal aparente | 25–35 años |
| Género | Femenino |
| Timbre | Medio-claro, ágil; más joven y más claro que el de la capitana para que no se confundan |
| Tesitura | Mezzosoprano |
| Pronunciación | Castellano de España, natural y directa, sin formalidades |
| Personalidad vocal | Leal y despierta; la que avisa, pregunta y pone los pies en el suelo |
| Voz actual | matilda (para cualquier tripulante de voz femenina) |

### Frases

#### A1 P13 · La huida (tripulante 1)
> «¡Capitán, por aquí! Los guardias bajan a la bodega.» / «¡Capitana, por aquí! …»
- **Edad vocal aparente:** 30 · **Género:** femenino
- **Timbre:** tenso · **Tesitura:** mezzosoprano
- **Extensión expresiva:** media: grito ahogado y después información rápida.
- **Pronunciación:** rápida, con prisa, jadeando.
- **Personalidad vocal:** leal, alerta.
- **Cómo lo dice:** con urgencia, gritando en voz baja para no ser oída.
- **Acción / motivo:** sale de un escondite y llama al capitán con la mano mientras huyen por el hangar.

#### A1 P13 · La huida (tripulante 2)
> «Hay que llegar al puente del carguero y soltar amarras. ¡Ya!»
- **Edad vocal aparente:** 30 · **Género:** femenino
- **Timbre:** firme · **Tesitura:** mezzosoprano
- **Extensión expresiva:** media, con el golpe en «¡YA!».
- **Pronunciación:** rápida.
- **Personalidad vocal:** práctica.
- **Cómo lo dice:** con urgencia, firme.
- **Acción / motivo:** corre detrás del capitán y explica el plan de huida.

#### A2 P05 · La carta proyecta la ruta
> «Capitán, la carta marca tres sectores. Si la banda nos alcanza, nos emboscará. No perdamos el tiempo.» / «Capitana, …»
- **Edad vocal aparente:** 30 · **Género:** femenino
- **Timbre:** serio · **Tesitura:** mezzosoprano
- **Extensión expresiva:** estrecha.
- **Pronunciación:** clara y algo rápida, informando.
- **Personalidad vocal:** práctica, preocupada.
- **Cómo lo dice:** seria y con urgencia.
- **Acción / motivo:** señala la ruta que proyecta la carta en el puente.

#### A3 P09 · Tres rutas
> «¿Tres rutas, capitán?» / «¿Tres rutas, capitana?»
- **Edad vocal aparente:** 30 · **Género:** femenino
- **Timbre:** aireado · **Tesitura:** mezzosoprano
- **Extensión expresiva:** media: subida de pregunta sorprendida.
- **Pronunciación:** a media voz.
- **Personalidad vocal:** sorprendida.
- **Cómo lo dice:** sorprendida, en voz baja.
- **Acción / motivo:** mira los tres haces de luz del cristal.

#### C2 P07 · La radio
> «Capitán… la señal que llamaba a la colmena no venía de la carta. Venía de mucho más lejos.» / «Capitana… …»
- **Edad vocal aparente:** 30 · **Género:** femenino
- **Timbre:** apagado · **Tesitura:** mezzosoprano
- **Extensión expresiva:** estrecha y baja.
- **Pronunciación:** pausa después de «Capitán»; «mucho más lejos», lento.
- **Personalidad vocal:** inquieta.
- **Cómo lo dice:** en voz baja, inquieta.
- **Acción / motivo:** junto a la radio, ha captado algo que no le gusta.

#### E1 P06a · Una señal amiga (si salvaste colonos)
> «Capitán, una señal amiga: los colonos que sacamos de las Colonias Caídas. Nos esperan en la Antesala.» / «Capitana, …»
- **Edad vocal aparente:** 30 · **Género:** femenino
- **Timbre:** cálido · **Tesitura:** mezzosoprano
- **Extensión expresiva:** media, aliviada.
- **Pronunciación:** clara, un poco sin aliento.
- **Personalidad vocal:** alegre, aliviada.
- **Cómo lo dice:** aliviada y cálida.
- **Acción / motivo:** recibe la llamada de los colonos rescatados en el Enjambre.

#### E2 P04 · ¿Y ahora qué?
> «¿Y ahora qué, capitán?» / «¿Y ahora qué, capitana?»
- **Edad vocal aparente:** 30 · **Género:** femenino
- **Timbre:** aireado, casi susurrado · **Tesitura:** mezzosoprano
- **Extensión expresiva:** muy estrecha.
- **Pronunciación:** lenta, en susurro.
- **Personalidad vocal:** sobrecogida.
- **Cómo lo dice:** casi susurrando, con asombro.
- **Acción / motivo:** ante la puerta abierta del Arca, antes de la decisión final.

---

## 9. El Comprador

Nunca se le ve la cara: es una silueta a contraluz con dos puntos de luz dorada. Siempre se le oye por un comunicador.

### Ficha base

| Rasgo | Valor |
|---|---|
| Edad vocal aparente | Indefinida, entre 50 y 70 años |
| Género | Masculino |
| Timbre | Suave, aterciopelado, con poco aire; muy limpio y sin grano. Tras un filtro de comunicador |
| Tesitura | Barítono, en la zona media; nunca sube |
| Pronunciación | Castellano de España impecable, lento, con cada consonante en su sitio |
| Personalidad vocal | Calma absoluta. Amable en la forma y helador en el fondo: sabe más que nadie y no tiene prisa |
| Voz actual | josh |

### Frases

#### A3 P11 · Coda: el Comprador
> «La carta ha cruzado la Frontera. Se ha abierto.»
- **Edad vocal aparente:** indefinida · **Género:** masculino
- **Timbre:** suave y frío, filtrado · **Tesitura:** barítono
- **Extensión expresiva:** muy estrecha: casi monótona.
- **Pronunciación:** lenta, sin énfasis.
- **Personalidad vocal:** observador paciente.
- **Cómo lo dice:** frío, tranquilo, en voz baja, como quien toma nota.
- **Acción / motivo:** se encienden dos puntos dorados en la oscuridad después del título de victoria. Habla para sí o para alguien que no se ve.

#### E5 P02 · El Comprador
> «Buen trabajo, capitán. Yo también estuve delante de esa puerta, hace mucho. Algún día te contaré qué elegí.» / «Buen trabajo, capitana. …»
- **Edad vocal aparente:** indefinida · **Género:** masculino
- **Timbre:** suave, casi cálido, filtrado · **Tesitura:** barítono
- **Extensión expresiva:** estrecha; la última frase, más baja.
- **Pronunciación:** lenta; pausas después de «Buen trabajo, capitán» y de «hace mucho».
- **Personalidad vocal:** casi amable, inquietante por esa misma amabilidad.
- **Cómo lo dice:** sereno, casi cariñoso, con media sonrisa; la última frase, en voz suave.
- **Acción / motivo:** llama al capitán al final del juego. Promete una historia que no cuenta.

---

## 10. El almirante Hask

### Ficha base

| Rasgo | Valor |
|---|---|
| Edad vocal aparente | 60–70 años |
| Género | Masculino |
| Timbre | Seco, gastado, con autoridad; algo de aire de viejo, pero nada tembloroso |
| Tesitura | Barítono |
| Pronunciación | Castellano de España militar: dicción muy clara, ritmo medido, nunca atropellado |
| Personalidad vocal | Viejo almirante cortés y helado. No levanta la voz: no le hace falta |
| Voz actual | george (antes fin, demasiado aguda para un almirante de 65 años) |

### Frases

#### E1 P06b · Hask (si no le entregaste a los colonos)
> «Aquí el almirante Hask. Sabía que vendrías. Entrégame la llave y nadie más tendrá que morir por ella.»
- **Edad vocal aparente:** 65 · **Género:** masculino
- **Timbre:** seco, cansado, filtrado por holograma · **Tesitura:** barítono
- **Extensión expresiva:** estrecha.
- **Pronunciación:** medida y muy clara; pausa antes de «Entrégame la llave».
- **Personalidad vocal:** cansado pero firme.
- **Cómo lo dice:** firme y tranquilo, con un suspiro; razonable en la forma y amenazante en el fondo.
- **Acción / motivo:** aparece en holograma y pide la llave.

#### E1 P06b · Hask (si le entregaste a los colonos)
> «Gracias por los colonos que nos entregaste, capitán. Sirvieron de mucho. Ahora entrégame la llave.» / «…, capitana. …»
- **Edad vocal aparente:** 65 · **Género:** masculino
- **Timbre:** seco y frío, filtrado · **Tesitura:** barítono
- **Extensión expresiva:** estrecha; «Ahora entrégame la llave», más duro.
- **Pronunciación:** cortés y lenta; «Sirvieron de mucho», con crueldad tranquila. Pausa antes de la orden.
- **Personalidad vocal:** cortés y helado, cruel sin gritar.
- **Cómo lo dice:** educado, gélido y cruel en voz baja; la orden, dura.
- **Acción / motivo:** le recuerda al capitán que entregó a los colonos a la Armada.

---

## 11. Madre Salmodia

### Ficha base

| Rasgo | Valor |
|---|---|
| Edad vocal aparente | 60–70 años |
| Género | Femenino |
| Timbre | Cálido, suave, con aire; un leve eco de holograma |
| Tesitura | Contralto |
| Pronunciación | Castellano de España, lento y cantado, casi litúrgico |
| Personalidad vocal | Sacerdotisa sabia y serena; habla como quien recita |
| Voz actual | rachel |

### Frases

#### B2 P08 · Salmodia
> «El cementerio es solo la antesala, capitán. Más allá duerme el Arca, sellada hasta que reúnas los tres fragmentos.» / «…, capitana. …»
- **Edad vocal aparente:** 65 · **Género:** femenino
- **Timbre:** cálido y aireado, con eco · **Tesitura:** contralto
- **Extensión expresiva:** estrecha, con la cadencia de una salmodia.
- **Pronunciación:** lenta, casi cantada; pausa después de «capitán».
- **Personalidad vocal:** sabia, solemne.
- **Cómo lo dice:** serena y solemne, como una profecía.
- **Acción / motivo:** aparece en holograma en el puente y anuncia el Arca.

---

## 12. Los cristales del Velo

Muchas voces a la vez que dicen lo mismo, sin emoción. Se graba una y después se multiplica con efectos (coro, desfase, reverberación).

### Ficha base

| Rasgo | Valor |
|---|---|
| Edad vocal aparente | Sin edad |
| Género | Femenino de base, que al multiplicarse se vuelve neutro |
| Timbre | Claro, cristalino, frío; casi sin aire |
| Tesitura | Mezzosoprano media-alta |
| Pronunciación | Castellano de España, lenta, plana, sin acentos de emoción; cada sílaba igual de larga |
| Personalidad vocal | Una memoria colectiva que observa y examina; ni amiga ni enemiga |
| Voz actual | emily (multiplicada en coro con `herramientas/voces_cine2.py --efectos`) |

### Frases

#### D1 P04 · Los cristales hablan
> «Llega la llave rota. La conocemos. La hemos visto antes, en otras manos.»
- **Edad vocal aparente:** sin edad · **Género:** neutro (coro de voces femeninas)
- **Timbre:** cristalino, frío · **Tesitura:** mezzosoprano media-alta
- **Extensión expresiva:** mínima: plana del todo.
- **Pronunciación:** lenta, uniforme, con pausas iguales entre las tres frases.
- **Personalidad vocal:** memoria impasible.
- **Cómo lo dice:** sin emoción, calmada, lenta.
- **Acción / motivo:** los cristales de la niebla se iluminan al paso de la nave.

#### D1 P05 · Pesa, ¿verdad? (si ya tienes el Eco)
> «Trae el Eco de los leviatanes. Una luz más. Pesa, ¿verdad?»
- **Edad vocal aparente:** sin edad · **Género:** neutro
- **Timbre:** cristalino, frío · **Tesitura:** mezzosoprano media-alta
- **Extensión expresiva:** mínima; la pregunta final, apenas sube.
- **Pronunciación:** lenta y plana.
- **Personalidad vocal:** examinadora, con una curiosidad fría.
- **Cómo lo dice:** sin emoción; la pregunta, como un examinador que ya sabe la respuesta.
- **Acción / motivo:** los cristales notan el fragmento del Eco en la carta.

#### D1 P05 · Pesa, ¿verdad? (si ya tienes el Zumbido)
> «Trae el Zumbido del Enjambre. Una luz más. Pesa, ¿verdad?»
- **Edad vocal aparente:** sin edad · **Género:** neutro
- **Timbre:** cristalino, frío · **Tesitura:** mezzosoprano media-alta
- **Extensión expresiva:** mínima; la pregunta final, apenas sube.
- **Pronunciación:** lenta y plana.
- **Personalidad vocal:** examinadora, con una curiosidad fría.
- **Cómo lo dice:** sin emoción; la pregunta, como un examinador que ya sabe la respuesta.
- **Acción / motivo:** los cristales notan el fragmento del Zumbido en la carta.

---

## 13. El Archivero

La inteligencia de cristal que guarda la memoria del Velo. Una sola voz, sin edad. En el final cálido (D2) es sereno; en el frío (D3), la misma voz, rota y débil; en el Arca (E2), herida y dura.

### Ficha base

| Rasgo | Valor |
|---|---|
| Edad vocal aparente | Sin edad (suena antiguo, pero no viejo) |
| Género | Masculino suave, casi andrógino |
| Timbre | Limpio, cristalino, con mucha resonancia; un poco de reverberación de sala grande |
| Tesitura | Tenor grave / barítono alto |
| Pronunciación | Castellano de España, muy lento y solemne, como quien lee de un libro antiguo |
| Personalidad vocal | Guardián del saber: justo, sereno, distante. Recuerda todo y no perdona fácilmente |
| Voz actual | charlie |

### Frases

#### D2 P01 · Los anillos se paran
> «Has escuchado, has recordado y has dicho la verdad. Te diremos lo que guardamos.»
- **Edad vocal aparente:** sin edad · **Género:** masculino suave
- **Timbre:** limpio y resonante · **Tesitura:** tenor grave
- **Extensión expresiva:** estrecha, solemne.
- **Pronunciación:** muy lenta; las tres acciones («has escuchado, has recordado y has dicho la verdad»), con el mismo peso.
- **Personalidad vocal:** juez benévolo.
- **Cómo lo dice:** sereno, solemne y lento.
- **Acción / motivo:** final cálido: el capitán ha superado el examen y los anillos del Archivo se detienen.

#### D2 P02 / D3 P02 · La llave
> «Esa carta no es un mapa. Es un pedazo de una llave: la llave del Arca. La hicieron los que vinieron antes de todos, y la partieron para que nadie abriera la puerta solo.»
- **Edad vocal aparente:** sin edad · **Género:** masculino suave
- **Timbre:** limpio y resonante (en D3, más apagado) · **Tesitura:** tenor grave
- **Extensión expresiva:** estrecha, de revelación.
- **Pronunciación:** muy lenta; pausa antes de «la llave del Arca».
- **Personalidad vocal:** guardián que revela un secreto antiguo.
- **Cómo lo dice:** sereno y solemne (en el final frío, la misma frase cansada y sin calidez).
- **Acción / motivo:** sale en los dos finales del Velo. Revela qué es la carta.

#### D2 P03 · Los que la llevaron
> «No eres el primero que la lleva. Uno llegó a la puerta y falló, y empezó de nuevo sin recordar nada. Otro la llevó después, sigue vivo y aún la busca.»
- **Edad vocal aparente:** sin edad · **Género:** masculino suave
- **Timbre:** limpio y resonante · **Tesitura:** tenor grave
- **Extensión expresiva:** estrecha; «sigue vivo y aún la busca», más bajo, como advertencia.
- **Pronunciación:** muy lenta; pausa entre los dos portadores.
- **Personalidad vocal:** sabio, advierte.
- **Cómo lo dice:** sereno y solemne, con una advertencia al final.
- **Acción / motivo:** final cálido. Habla de Varo (el que falló) y del Comprador (el que la busca).

#### D3 P01 · El Archivo roto
> «Has roto lo que guardábamos. Aun así, te diremos lo que es tuyo.»
- **Edad vocal aparente:** sin edad · **Género:** masculino suave
- **Timbre:** débil, apagado, con la resonancia rota · **Tesitura:** tenor grave
- **Extensión expresiva:** mínima.
- **Pronunciación:** muy lenta, con esfuerzo, sin reproche.
- **Personalidad vocal:** herido, digno.
- **Cómo lo dice:** débil, cansado, en voz baja, sin rabia.
- **Acción / motivo:** final frío: el capitán ha destruido parte del Archivo para llegar hasta aquí.

#### E2 P03 · El Archivero (si acabaste el Velo con el final frío)
> «Rompiste lo que guardábamos para llegar hasta aquí. Ahora veremos qué haces tú con lo que guarda ella.»
- **Edad vocal aparente:** sin edad · **Género:** masculino suave
- **Timbre:** frío, duro, resonante · **Tesitura:** tenor grave
- **Extensión expresiva:** estrecha; «ella», al final, señalada.
- **Pronunciación:** lenta; pausa antes de «Ahora veremos».
- **Personalidad vocal:** herido y severo.
- **Cómo lo dice:** frío, duro, dolido.
- **Acción / motivo:** ante la puerta del Arca, le pide cuentas al capitán. «Ella» es el Arca.

---

## 14. El Guardián del Arca

Un coloso de piedra y oro que custodia la puerta. Habla una sola vez, después de caer.

### Ficha base

| Rasgo | Valor |
|---|---|
| Edad vocal aparente | Milenaria |
| Género | Masculino |
| Timbre | Inmenso, de piedra que roza piedra; muy grave, con mucha sala. Se procesa: se baja el tono y se le añade reverberación |
| Tesitura | Bajo profundo (por debajo del Mi1 tras el procesado) |
| Pronunciación | Lentísima, cada sílaba como un bloque |
| Personalidad vocal | Antiguo, cansado de esperar; reconoce a quien vuelve |
| Voz actual | callum (con el tono bajado y sala) |

### Frases

#### E2 P03 · Otra vez (si el capitán es Varo)
> «…Otra vez.»
- **Edad vocal aparente:** milenaria · **Género:** masculino
- **Timbre:** piedra, inmenso · **Tesitura:** bajo profundo
- **Extensión expresiva:** mínima.
- **Pronunciación:** lentísima; «Otra… vez», con una pausa en medio.
- **Personalidad vocal:** antiguo, hastiado.
- **Cómo lo dice:** con un reconocimiento cansado, como un suspiro de piedra.
- **Acción / motivo:** la voz sale de la luz al ver a Varo, que ya cruzó esa puerta en otra vida.

