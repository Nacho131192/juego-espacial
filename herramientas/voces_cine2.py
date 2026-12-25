"""Segunda tanda de voces de TODAS las cinemáticas (A1 a E5), dirigida con docs/voces/fichas-voz-cinematicas.md.
Las guarda en juego/audio/voces/cine2/ y no toca las anteriores (audio/voces/prologo y audio/voces/cine).
La carpeta se borró del juego en la 0.68.0 (las películas se leen como un cómic, sin voces); esto se conserva por sus textos y por si volvieran.
Diferencia con la primera tanda: el capitán ya no tiene una voz por personaje, sino una masculina y una femenina;
y lo mismo el tripulante. Cada personaje lleva siempre la misma voz y la misma etiqueta de base, más la de la frase.
Uso:  python herramientas/voces_cine2.py                genera las que falten (4 a la vez)
      python herramientas/voces_cine2.py nombre...       regenera solo esas
      python herramientas/voces_cine2.py --lista         enseña archivo, voz y texto, sin generar
      python herramientas/voces_cine2.py --igualar [n…]  recorta silencios e iguala el volumen (una vez por archivo, tras generarlo)
      python herramientas/voces_cine2.py --efectos [n…]  coro, sala, piedra y canal de radio (una vez por archivo, DESPUÉS de igualar)
      python herramientas/voces_cine2.py --revisa salida.json [n…]   transcribe, compara con el texto y mide duración y volumen
Necesita POLLINATIONS_API_KEY y ffmpeg. El servicio cobra por uso: no se regenera lo que ya existe.
Cómo escribir los prompts: ver voces_prologo.py (etiquetas cortas en inglés, sin puntos suspensivos en lo que se dice).

Nombres de archivo (los usa juego/js/cine-a1.js, función `archivo`):
  capitán, frase común      <frase>_<m|f>                      a2_cap_m, c2_capB_f, cap1_m…
  capitán, frase propia     e5_capA_<capitán>, d2_varo1, e2_zhe…
  tripulante                <frase>_<m|f del capitán>_<tm|tf>   a2_trip_f_tm (habla un tripulante a una capitana)
                            trip1_<tm|tf>_<m|f>, trip2_<tm|tf>  (prólogo)"""
import json, os, re, shutil, subprocess, sys, time, unicodedata, urllib.error, urllib.parse, urllib.request, uuid
from concurrent.futures import ThreadPoolExecutor
DEST = os.path.join(os.path.dirname(__file__), '..', 'juego', 'audio', 'voces', 'cine2')
MODELO = 'elevenlabs/eleven-v3'
CLAVE = os.environ.get('POLLINATIONS_API_KEY', '')
FFMPEG = shutil.which('ffmpeg') or 'ffmpeg'
try:
    if not shutil.which('ffmpeg'):
        import imageio_ffmpeg; FFMPEG = imageio_ffmpeg.get_ffmpeg_exe()
except ImportError: pass

# ---------- reparto (ficha base de cada personaje en docs/voces/fichas-voz-cinematicas.md) ----------
NARR, OJO, GUARDIA = 'daniel', 'james', 'callum'
CAP = {'m': 'brian', 'f': 'domi'}            # una voz de capitán y otra de capitana
TRIP = {'tm': 'antoni', 'tf': 'matilda'}     # una voz de tripulante y otra de tripulanta
COMPRADOR, HASK, SALMODIA, CRISTALES, ARCHIVERO, GUARDIAN = 'josh', 'george', 'rachel', 'emily', 'charlie', 'callum'
# etiquetas de base: la identidad que no cambia entre frases
N = 'deep, warm, calm male narrator'             # registro de base
NT = 'deep, warm male narrator, low and tense'   # cuando algo va mal
NA = 'very deep, grave male narrator, slow'      # el Arca
CB = 'firm, mature'                               # capitán/capitana
TB = 'natural'                                    # tripulante
TRAT = {'m': 'capitán', 'f': 'capitana'}

L = []  # (archivo, voz, texto con etiquetas)
def n(a, tag, txt): L.append((a, NARR, f'[{tag}] {txt}'))

# ================= EL NARRADOR =================
n('narr1', N + ', slow', 'Puerto Garfio. [pause] La guarida de Ojo Rojo, el pirata más temido del Cinturón de Kessa.')
n('narr2', N + ', a hint of mischief at the end', 'Llevas meses siendo su contramaestre. Esta noche, por fin, te vas. Y no piensas irte con las manos vacías.')
n('narr3', N + ', hushed, mysterious', 'La Carta del Vacío. [pause] Un cristal que marca la ruta al tesoro del Leviatán.')
n('a2_narr_m', N + ', quietly proud', 'Eras el contramaestre de Ojo Rojo. [pause] Ahora eres capitán.')
n('a2_narr_f', N + ', quietly proud', 'Eras la contramaestre de Ojo Rojo. [pause] Ahora eres capitana.')
n('a3_narr1', N + ', matter-of-fact, clear diction', 'El Acorazado se parte en dos.')
n('a3_narr2', NT, 'Al cruzar la Frontera, la Carta del Vacío cruje.')
n('a3_narr3', N + ', awed, softer at the end', 'Y su luz se divide en tres: un zumbido, un reflejo y un eco frío.')
n('a3_narr4', N + ', hushed, mysterious', 'En el cristal se encienden caras que nunca habías visto. Y bajo la luz aparecen marcas grabadas: [pause] la carta ya tuvo otros dueños.')
n('b1_narr1', N + ', hushed, mysterious', 'Más allá de la Frontera, la Carta del Vacío guarda un eco frío.')
n('b1_narr2', N + ', reverent', 'El canto del Leviatán que duerme. Y ese canto apunta a la migración.')
n('b1_narr3', N + ', slow, melancholic', 'Por la Corriente de los Ecos nadan los leviatanes moribundos, camino de su cementerio.')
n('b1_narr4', NT + ', ominous', 'Detrás de ellos, siempre, van los balleneros.')
n('b2_narr1', N + ', matter-of-fact', 'El arpón de oro se parte.')
n('b2_narr2', N + ', moved, gentle awe', 'El Anciano deja de gritar y, por primera vez en siglos, [pause] canta.')
n('b2_narr3', N + ', very soft, tender', 'Te devuelve al vacío con suavidad.')
n('b2_narr4', N + ', solemn', 'La Carta del Vacío arde: el fragmento del Eco se funde con ella.')
n('b2_narr5', N + ', hushed, uneasy', 'Al marcharte ves un hueco entre los huesos: un leviatán que debería estar aquí y no está. [pause] El que duerme en la Frontera.')
n('c1_narr1', N, 'La Reina cayó en las afueras del Velo. Y al morir, cantó.')
n('c1_narr2', NT, 'Desde entonces, la colmena entera está despierta.')
n('c1_narr3', NT + ', grim', 'Las colonias de la Frontera han dejado de contestar.')
n('c1_narr4', NT + ', grim, dry', 'La Armada las ha puesto en cuarentena.')
n('c1_narr5', N + ', hushed, mysterious', 'Y la Carta del Vacío zumba como un panal.')
n('c2_narr1', N + ', intimate', 'El corazón se rompe y el fragmento cae en tu mano. Está caliente, y zumba.')
n('c2_narr2', N, 'La Carta del Vacío lo reconoce y se funde con él.')
n('c2_narr3a', NT + ', grave realization', 'Y entonces lo entiendes: el Enjambre no quería la luz. [pause] Quería la llave.')
n('c2_narr3b', NT + ', grave', 'Los que hicieron la carta lo crearon como un arma, y lo encerraron. La carta es parte de la llave de su jaula.')
n('c2_narr4', N + ', weary at the end', 'El fragmento del Eco, el de los leviatanes, vibra al lado del nuevo. Dos luces de tres. La carta pesa más que nunca.')
n('c2_narr4b', N + ', solemn', 'Los otros dos fragmentos vibran al lado del nuevo. Dos luces más. [pause] Ya son tres.')
n('c2_narr5', N + ', whispering, uneasy', 'Al fondo de la radio, muy débil, algo responde. Otro zumbido. [pause] Hay otra que canta.')
n('d1_narr1', N, 'Al cruzar la Frontera, una de las luces de la carta se volvió reflejo.')
n('d1_narr2', N + ', hushed, mysterious', 'Apunta al corazón del Velo, donde los cristales hablan.')
n('d2_narrV', NT + ', grave revelation', 'El cristal enseña al primero. [pause] Tiene la cara de Varo, y su cicatriz.')
n('d2_narrZ', N + ', moved, gentle awe', 'Del fondo del Archivo sale una voz de mujer, y vuelve a su dueña.')
n('d2_narr1', N + ', solemn', 'El fragmento del Reflejo se funde con la carta.')
n('d2_narr2', N + ', quiet, uneasy', 'Ya sabes qué llevas. [pause] Y que alguien más lo sabe.')
n('d3_narr1', NT + ', grave', 'El Archivo enseña dos siluetas que llevaron la carta antes que tú. No dice quiénes eran.')
n('d3_narr2', NT + ', cold', 'El fragmento del Reflejo se funde con la carta. Ya sabes qué llevas. Y que alguien más lo sabe.')
n('e1_narr1', NA + ', solemn', 'Con los tres fragmentos, la carta deja de ser un mapa.')
n('e1_narr2', NA + ', growing awe', 'Las tres luces se juntan en una sola, dorada, y apuntan más allá del cementerio de los leviatanes. [pause] La llave está entera.')
n('e1_narr3', NA + ', hushed, ominous', 'Y canta tan fuerte que la oye toda la Frontera.')
n('e1_narr4', N + ', gentle, reassuring', 'En la carta, el Reflejo late con calma: los cristales del Velo están contigo.')
n('e2_narr1', NA + ', reverent', 'El coloso se arrodilla. Las tres gemas de su pecho se apagan, y detrás de él la puerta empieza a abrirse.')
n('e2_narr2', NA + ', almost whispering, awed', 'Por la rendija sale una luz blanca, sin forma y sin fondo. [pause] La carta deja de cantar.')
n('e2_narrV', NA + ', hushed, uneasy', 'Los glifos del marco se encienden todos a la vez al ver a Varo. [pause] De la luz sale una voz sin boca.')
n('e5_narrC', NA + ', solemn', 'La última entrada del diario de a bordo, escrita ante la puerta, antes de entrar en la luz:')
n('e5_narrS', NA + ', serene, relieved', 'La puerta se cierra con un sonido de campana. La carta se enfría en la mano del capitán y ya no canta. [pause] Diario de a bordo, días después:')
n('e5_narrG', NA + ', solemn', 'El capitán guarda silencio ante la puerta. Lo que vivió antes de la carta se queda, por ahora, sin contar.')
n('e5_narr3', NA + ', hushed, wary', 'El comunicador se enciende solo. En la pantalla, una silueta a contraluz y dos puntos de luz dorada.')
n('e5_narr4', NA + ', hushed, lingering', 'El comunicador se apaga. [pause] Los dos puntos dorados tardan un momento en irse.')

# ================= OJO ROJO · GUARDIAS · CORO =================
L += [('ojo_brindis', OJO, '[drunk, jubilant, shouting, deep gravelly voice] ¡BEBED, perros! [laughs] ¡Que mañana el Cinturón ENTERO es nuestro!'),
      ('ojo_risa', OJO, '[deep booming belly laugh, drunk, triumphant] ¡JA, JA, JA, JAAA! [laughing] ¡Ja, ja, ja!'),
      ('ojo', OJO, '[furious, shouting, deep gravelly voice] ¿¡QUIÉN anda en MI camarote!? [growling, menacing] ¡Que NADIE salga del puerto!'),
      ('a2_ojo', OJO, '[deep gravelly voice, cold fury, menacing, slow] ¿Me oyes, contramaestre? Me has robado una nave y MI carta. [growling] Te voy a colgar del mástil por las dos cosas.'),
      ('guardia1', GUARDIA, '[yawns] [bored, sleepy, low mumbling voice] Otra noche de guardia. Y el jefe de juerga en la cantina.'),
      ('guardia2_m', GUARDIA, '[shouting, alarmed, out of breath] ¡Ahí está! ¡Es el contramaestre! ¡COGEDLO!'),
      ('guardia2_f', GUARDIA, '[shouting, alarmed, out of breath] ¡Ahí está! ¡Es la contramaestre! ¡COGEDLA!'),
      ('coro_1', 'callum', '[shouting, cheering, drunk, hoarse] ¡POR OJO ROJO! [laughs]'),
      ('coro_2', 'sam', '[shouting, cheering, drunk] ¡POR OJO ROJOOO! [whooping] ¡Eeeh!'),
      ('coro_3', 'domi', '[shouting, cheering, drunk, fierce] ¡POR OJO ROJO! [cackling laugh]')]

# ================= CAPITÁN Y CAPITANA =================
COMUNES = [('cap1', 'whispers, satisfied, a small smile', 'Ya es mía.'),
           ('cap2', 'resolute, energetic', 'Pues abrámonos paso.'),
           ('a2_cap', 'defiant, dry mocking smile', 'Ven a buscarla, Ojo Rojo. El vacío es muy grande.'),
           ('a3_cap', 'confident, quiet smile', 'Tres rutas. Y un tesoro al final de todas.'),
           ('b1_cap', 'resolute, giving an order', 'Si los leviatanes saben adónde van, nosotros también. ¡Seguid la corriente!'),
           ('b2_cap', 'wry, quiet, dry humor', 'Uno que no quiso morir. Ya iremos a saludarlo.'),
           ('c1_cap', 'grim, determined', 'La carta los llama, y ellos tienen algo nuestro. Vamos a buscarlo antes de que la marea se lo trague todo.'),
           ('c2_capA', 'proud, defiant', 'Están vivos. La Armada quería quemarlos. Que vengan a contarlos.'),
           ('c2_capB', 'weary, quiet, small pride', 'Hemos sacado de ahí a los que hemos podido. No son todos. Pero son.'),
           ('c2_capC', 'somber, quiet, heavy', 'No hemos salvado a nadie. Que esta luz valga lo que ha costado.'),
           ('d1_cap', 'dry, curt, decisive', 'Entonces que nos examinen. Y rápido: la Armada también ha visto la luz.'),
           ('e1_cap', 'calm, low, unshakeable, clear diction', 'Ni hablar. [pause] Todo el mundo a sus puestos: vamos a la Antesala.')]
for g, voz in CAP.items():
    L += [(f'{a}_{g}', voz, f'[{CB}, {tag}] {t}') for a, tag, t in COMUNES]
M, F = CAP['m'], CAP['f']
L += [  # solo Varo (voz de capitán) y solo Zhe (voz de capitana, ronca: la acaba de recuperar)
      ('d2_varo1', M, f'[{CB}, very quiet, shaken, almost whispering] Entonces la baliza decía la verdad. No otra vez.'),
      ('d2_varo2', M, f'[{CB}, quiet, stunned] La marca de la carta y la de mi mano. Siempre fueron la misma.'),
      ('e2_varo', M, f'[{CB}, serene, quiet, resigned, at peace] Otra vez. [soft exhale] Ya lo sé.'),
      ('d2_zhe1', F, f'[{CB}, hoarse, raspy, disbelieving, voice breaking] ¿Me oís? Es mi voz. Me la han devuelto.'),
      ('d2_zhe2', F, f'[{CB}, hoarse, quiet, moved] Hablaba sin mí. Ahora habla conmigo.'),
      ('e2_zhe', F, f'[{CB}, hoarse, quiet, steady, small proud smile] La carta se ha callado. Por una vez, soy yo la que habla primero.')]
# E5 · el diario: dos entradas por capitán; las lee en voz baja, para sí
DIARIO = {
 'varo': ('m', 'quiet, reflective, tired', 'La baliza decía: no otra vez. [pause] A lo mejor esta es la última. O a lo mejor es la primera que cuenta.',
               'quiet, resolute, faint smile', 'Nunca escuché lo que me dejé dicho. Mejor así: esta vez lo he decidido yo, sin consejos de nadie. [dry] Ni siquiera míos.'),
 'marrow': ('m', 'older, weathered voice, grave, haunted', 'El implante que le puse a aquel almirante brillaba igual que esta puerta. Ahora sé de dónde salió. [pause] Y lo que costó.',
                 'older, weathered voice, dry humor, at peace', 'Para la Armada ya no existo. Un viejo cirujano sin expediente ante el final del mapa. [chuckles softly] No está mal para acabar.'),
 'hessel': ('m', 'low, bitter, realizing', 'El chip que me arranqué guardaba una ruta. Acababa aquí. [pause] El Comprador sabía dónde iba a terminar todo esto.',
                 'cold, defiant, steady', 'El chip sigue dentro. Que mire. Que vea que he llegado antes que él.'),
 'vantor': ('m', 'proud, aristocratic, dry', 'La Orden me paga un diezmo por mis tierras y la profecía dice que mi sangre cantará. Que espere. Primero, esta puerta.',
                 'proud, solemn', 'Interrumpí el rito en mis propias tierras. Si la sangre de Vantor tiene que cantar algo, que cante esto: [pause, firm] no.'),
 'nera': ('f', 'low, fierce, fond', 'El mascarón de la Viuda Roja mira hacia la puerta. Os he traído hasta el final, chicos. [cold] Solo queda cobrarle la cuenta al Comprador.',
               'calm, relieved, firm', 'Ya no les debo nada a los muertos. Lo que haga a partir de hoy, lo hago por los vivos de esta nave.'),
 'ilse': ('f', 'sly, defiant, amused', 'La dueña de la Fortuna quería este cristal para cobrarse mi deuda. Que venga a buscarlo aquí. [smiling] Hoy el precio lo pongo yo.',
               'whispering to herself, relieved', 'Llevo toda la vida huyendo de una deuda. Hoy he llegado a un sitio adonde no llega ningún cobrador.'),
 'okoro': ('f', 'older, weathered voice, warm, wry', 'Jugué la partida con mi aprendiz. Gane quien gane, la próxima mano la repartimos delante de esta puerta.',
                'older, weathered voice, warm, wistful', 'Me levanté de aquella mesa con la mano ganadora. Saber cuándo plantarse es lo único que no le enseñé a nadie.'),
 'zhe': ('f', 'hoarse, quiet, firm', 'Rompí el eco que hablaba con mi voz. Lo que haya que decir aquí, lo digo yo.',
              'hoarse, tender, soft', 'Llevo la esquirla junto al pecho. Suena bajito, como si ella también quisiera ver la puerta.')}
for c, (g, ta, xa, tb, xb) in DIARIO.items():
    L += [(f'e5_capA_{c}', CAP[g], f'[{CB}, {ta}, reading own diary aloud] {xa}'), (f'e5_capB_{c}', CAP[g], f'[{CB}, {tb}, reading own diary aloud] {xb}')]

# ================= TRIPULANTE Y TRIPULANTA =================
for tg, voz in TRIP.items():
    L.append((f'trip2_{tg}', voz, f'[{TB}, urgent, firm] Hay que llegar al puente del carguero y soltar amarras. ¡YA!'))
    for g, cap in TRAT.items():
        C = cap.capitalize()
        L += [(f'trip1_{tg}_{g}', voz, f'[{TB}, urgent, hushed shout, out of breath] ¡{C}, por aquí! Los guardias bajan a la bodega.'),
              (f'a2_trip_{g}_{tg}', voz, f'[{TB}, serious, urgent] {C}, la carta marca tres sectores. Si la banda nos alcanza, nos emboscará. No perdamos el tiempo.'),
              (f'a3_trip_{g}_{tg}', voz, f'[{TB}, surprised, hushed] ¿Tres rutas, {cap}?'),
              (f'c2_trip_{g}_{tg}', voz, f'[{TB}, uneasy, hushed] {C}, [pause] la señal que llamaba a la colmena no venía de la carta. Venía de mucho más lejos.'),
              (f'e1_trip_{g}_{tg}', voz, f'[{TB}, relieved, warm, a little breathless] {C}, una señal amiga: los colonos que sacamos de las Colonias Caídas. Nos esperan en la Antesala.'),
              (f'e2_trip_{g}_{tg}', voz, f'[{TB}, very quiet, awed, almost whispering] ¿Y ahora qué, {cap}?')]

# ================= LOS DEMÁS =================
L += [('a3_com', COMPRADOR, '[smooth, velvety, cold, calm, quiet, unhurried] La carta ha cruzado la Frontera. [pause] Se ha abierto.'),
      ('e5_com_m', COMPRADOR, '[smooth, velvety, calm, warm, unhurried] Buen trabajo, capitán. [pause] Yo también estuve delante de esa puerta, hace mucho. [softly] Algún día te contaré qué elegí.'),
      ('e5_com_f', COMPRADOR, '[smooth, velvety, calm, warm, unhurried] Buen trabajo, capitana. [pause] Yo también estuve delante de esa puerta, hace mucho. [softly] Algún día te contaré qué elegí.'),
      ('e1_hask1', HASK, '[old admiral, dry, tired, firm, measured, clear diction] Aquí el almirante Hask. Sabía que vendrías. [sighs] Entrégame la llave y nadie más tendrá que morir por ella.'),
      ('e1_hask2_m', HASK, '[old admiral, dry, courteous, ice cold, quietly cruel] Gracias por los colonos que nos entregaste, capitán. Sirvieron de mucho. [pause, hard] Ahora entrégame la llave.'),
      ('e1_hask2_f', HASK, '[old admiral, dry, courteous, ice cold, quietly cruel] Gracias por los colonos que nos entregaste, capitana. Sirvieron de mucho. [pause, hard] Ahora entrégame la llave.'),
      ('b2_sal_m', SALMODIA, '[serene, solemn, wise older woman, slow, chant-like] El cementerio es solo la antesala, capitán. Más allá duerme el Arca, sellada hasta que reúnas los tres fragmentos.'),
      ('b2_sal_f', SALMODIA, '[serene, solemn, wise older woman, slow, chant-like] El cementerio es solo la antesala, capitana. Más allá duerme el Arca, sellada hasta que reúnas los tres fragmentos.'),
      ('d1_cri1', CRISTALES, '[flat, emotionless, calm, slow, even] Llega la llave rota. La conocemos. La hemos visto antes, en otras manos.'),
      ('d1_cri_eco', CRISTALES, '[flat, emotionless, calm, slow, even] Trae el Eco de los leviatanes. Una luz más. Pesa, ¿verdad?'),
      ('d1_cri_zumbido', CRISTALES, '[flat, emotionless, calm, slow, even] Trae el Zumbido del Enjambre. Una luz más. Pesa, ¿verdad?'),
      ('d2_arc1', ARCHIVERO, '[serene, slow, solemn, ageless] Has escuchado, has recordado y has dicho la verdad. Te diremos lo que guardamos.'),
      ('d_arc2', ARCHIVERO, '[serene, slow, solemn, ageless] Esa carta no es un mapa. Es un pedazo de una llave: [pause] la llave del Arca. La hicieron los que vinieron antes de todos, y la partieron para que nadie abriera la puerta solo.'),
      ('d2_arc3', ARCHIVERO, '[serene, slow, solemn, ageless] No eres el primero que la lleva. Uno llegó a la puerta y falló, y empezó de nuevo sin recordar nada. [pause] Otro la llevó después, sigue vivo y aún la busca.'),
      ('d3_arc1', ARCHIVERO, '[weak, tired, quiet, slow, no anger] Has roto lo que guardábamos. Aun así, te diremos lo que es tuyo.'),
      ('e2_arc', ARCHIVERO, '[cold, harsh, wounded, slow, ageless] Rompiste lo que guardábamos para llegar hasta aquí. [pause] Ahora veremos qué haces tú con lo que guarda ella.'),
      ('e2_guar', GUARDIAN, '[ancient, immense, extremely deep and slow, weary recognition] Otra vez.')]

# frases rehechas tras transcribirlas (el servicio devuelve el mismo audio si el prompt no cambia: hay que tocarlo)
REHECHAS = {
    'narr1': (NARR, f'[{N}, slow, clear diction] Puerto Garfio. [pause] La guarida de Ojo Rojo, el pirata más temido del Cinturón de Kessa.'),
    'b1_narr4': (NARR, f'[{NT}, ominous, clear diction] Detrás de ellos, siempre, van los balleneros.'),
    'c2_narr2': (NARR, f'[{N}, clear diction] La Carta del Vacío lo reconoce y se funde con él.'),
    'cap1_m': (CAP['m'], f'[whispering, satisfied] Ya es mía.'),
    'b2_cap_m': (CAP['m'], f'[{CB}, wry, quiet, dry humor, clear diction] Uno que no quiso morir. Ya iremos a saludarlo.'),
    'e5_capB_okoro': (CAP['f'], '[older, warm, wistful] Me levanté de aquella mesa con la mano ganadora. Saber cuándo plantarse es lo único que no le enseñé a nadie.'),
    'a3_trip_f_tm': (TRIP['tm'], '[surprised, quiet] ¿Tres rutas, capitana?'),
    'e5_com_f': (COMPRADOR, '[smooth, velvety, calm, warm, unhurried, clear diction] Buen trabajo, capitana. [pause] Yo también estuve delante de esa puerta, hace mucho. [softly] Algún día te contaré qué elegí.'),
    'e1_hask1': (HASK, '[old admiral, dry, tired, firm, measured, clear diction] Aquí el almirante Jask. Sabía que vendrías. [sighs] Entrégame la llave y nadie más tendrá que morir por ella.')}
L = [(a, *REHECHAS[a]) if a in REHECHAS else (a, v, t) for a, v, t in L]

# los efectos: coro para los cristales, sala para el Archivero, piedra para el Guardián, canal de radio para quien habla por un aparato
def efecto(a):
    if a.startswith('d1_cri'): return 'coro'
    if re.match(r'(d\d?|e2)_arc', a): return 'eco'
    if a == 'e2_guar': return 'piedra'
    if a in ('ojo', 'a2_ojo', 'a3_com') or a.startswith(('e1_hask', 'e5_com')): return 'canal'
    if a.startswith('b2_sal'): return 'holo'
    return None

def genera(fila):
    arch, voz, txt = fila
    ruta = os.path.join(DEST, arch + '.mp3')
    url = f'https://gen.pollinations.ai/audio/{urllib.parse.quote(txt)}?model={urllib.parse.quote(MODELO)}&voice={voz}'
    for intento in range(4):
        try:
            pet = urllib.request.Request(url, headers={'Authorization': 'Bearer ' + CLAVE, 'User-Agent': 'voces-cine'})
            datos = urllib.request.urlopen(pet, timeout=180).read()
            if len(datos) < 2000: raise ValueError('respuesta demasiado corta')
            open(ruta, 'wb').write(datos); print('ok', arch, voz, len(datos), flush=True); return True
        except urllib.error.HTTPError as e:
            print('error', arch, voz, e.code, e.read()[:200].decode('utf-8', 'replace'), flush=True)
            if e.code in (400, 401, 402, 403, 404, 422): return False
        except Exception as e:
            print('reintento', arch, e, flush=True)
        time.sleep(5 * (intento + 1))
    return False

def mide(ruta):
    e = subprocess.run([FFMPEG, '-hide_banner', '-i', ruta, '-af', 'silencedetect=noise=-40dB:d=0.15,volumedetect', '-f', 'null', '-'],
                       capture_output=True, text=True, encoding='utf-8', errors='replace').stderr
    h, m, s = re.search(r'Duration: (\d+):(\d+):([\d.]+)', e).groups()
    dur = int(h) * 3600 + int(m) * 60 + float(s)
    ini = [float(x) for x in re.findall(r'silence_start: ([-\d.]+)', e)]
    fin = [float(x) for x in re.findall(r'silence_end: ([-\d.]+)', e)]
    hueco = max([f - i for i, f in zip(ini, fin) if i > .05 and f < dur - .05] or [0])
    return dict(dur=round(dur, 2), hueco=round(hueco, 2),
                vol=float(re.search(r'mean_volume: ([-\d.]+)', e).group(1)), pico=float(re.search(r'max_volume: ([-\d.]+)', e).group(1)))

def ff(*a): subprocess.run([FFMPEG, '-hide_banner', '-loglevel', 'error', '-y', *a], check=True)

def iguala(ruta, objetivo=-19.0, pre=None):
    d = mide(ruta); g = min(objetivo - d['vol'], -1.5 - d['pico'] + 6)
    corta = 'silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.05'
    af = f'{corta},areverse,{corta},areverse,volume={g:.1f}dB,alimiter=limit=0.89,afade=t=in:d=0.02'
    tmp = ruta + '.tmp.mp3'; ff('-i', ruta, '-af', af, '-ac', '1', '-b:a', '128k', tmp); os.replace(tmp, ruta)

FX = {}
def alt(k): return f'asetrate=44100*{k},aresample=44100,atempo={1/k:.5f}'
FX['coro'] = (f'[0:a]aresample=44100,asplit=3[a][b][c];[a]volume=0.9[a1];[b]{alt(0.89)},adelay=45,volume=0.6[b1];'
              f'[c]{alt(1.12)},adelay=85,volume=0.5[c1];[a1][b1][c1]amix=inputs=3:normalize=0,aecho=0.8:0.6:140|290:0.28|0.16')
FX['eco'] = '[0:a]aresample=44100,aecho=0.8:0.7:90|210|430:0.32|0.22|0.12,lowpass=f=7000'
FX['piedra'] = f'[0:a]aresample=44100,asetrate=44100*0.8,aresample=44100,atempo=0.96,asplit=2[a][b];[b]{alt(0.5)},volume=0.5[b1];[a][b1]amix=inputs=2:normalize=0,aecho=0.8:0.8:160|380|700:0.4|0.28|0.16,lowpass=f=4200'
FX['canal'] = '[0:a]aresample=44100,highpass=f=240,lowpass=f=4200,aecho=0.8:0.5:36:0.22'
FX['holo'] = '[0:a]aresample=44100,highpass=f=120,aecho=0.8:0.45:60|140:0.18|0.1'

def efectos(solo):
    for arch, voz, txt in L:
        fx = efecto(arch)
        if not fx or (solo and arch not in solo): continue
        ruta = os.path.join(DEST, arch + '.mp3'); tmp = ruta + '.tmp.mp3'
        ff('-i', ruta, '-filter_complex', FX[fx] + ',apad=pad_dur=0.7', '-ac', '1', '-b:a', '128k', tmp)
        os.replace(tmp, ruta); iguala(ruta, -18.0); print('fx', fx, arch, flush=True)

def norm(t):
    t = re.sub(r'\[[^\]]*\]', '', t).lower()
    t = ''.join(c for c in unicodedata.normalize('NFD', t) if unicodedata.category(c) != 'Mn')
    return re.sub(r'[^a-z0-9 ]', ' ', t).split()

def transcribe(ruta):
    lim = uuid.uuid4().hex; cuerpo = b''
    for k, v in (('model', 'openai/whisper-large-v3-turbo'), ('language', 'es')):
        cuerpo += f'--{lim}\r\nContent-Disposition: form-data; name="{k}"\r\n\r\n{v}\r\n'.encode()
    cuerpo += f'--{lim}\r\nContent-Disposition: form-data; name="file"; filename="a.mp3"\r\nContent-Type: audio/mpeg\r\n\r\n'.encode()
    cuerpo += open(ruta, 'rb').read() + f'\r\n--{lim}--\r\n'.encode()
    pet = urllib.request.Request('https://gen.pollinations.ai/v1/audio/transcriptions', cuerpo,
                                 {'Authorization': 'Bearer ' + CLAVE, 'Content-Type': 'multipart/form-data; boundary=' + lim, 'User-Agent': 'voces-cine'})
    return json.loads(urllib.request.urlopen(pet, timeout=120).read())['text'].strip()

def revisa(fila):
    arch, voz, txt = fila; ruta = os.path.join(DEST, arch + '.mp3')
    if not os.path.exists(ruta): return arch, {'falta': True}
    d = mide(ruta)
    try: d['oido'] = transcribe(ruta)
    except Exception as e: d['oido'] = 'ERROR ' + str(e)
    a, b = norm(d['oido']), norm(txt)
    d['igual'] = a == b; d['parecido'] = round(len(set(a) & set(b)) / max(1, len(set(b))), 2); d['texto'] = re.sub(r'\[[^\]]*\] ?', '', txt)
    return arch, d

if __name__ == '__main__':
    arg = sys.argv[1:]; ops = [a for a in arg if a.startswith('--')]; solo = [a for a in arg if not a.startswith('--') and not a.endswith('.json')]
    if '--lista' in ops:
        for a, v, t in L: print(f'{a}\t{v}\t{t}')
        print(len(L), 'frases'); sys.exit()
    if '--igualar' in ops:
        for a, v, t in L:
            if not solo or a in solo: iguala(os.path.join(DEST, a + '.mp3')); print('igualada', a, flush=True)
        sys.exit()
    if '--efectos' in ops: efectos(solo); sys.exit()
    if not CLAVE: sys.exit('Falta POLLINATIONS_API_KEY')
    if '--revisa' in ops:
        sal = next(a for a in arg if a.endswith('.json'))
        R = json.load(open(sal, encoding='utf-8')) if os.path.exists(sal) else {}
        with ThreadPoolExecutor(4) as ex:
            for a, d in ex.map(revisa, [f for f in L if not solo or f[0] in solo]):
                R[a] = d; print(('ok  ' if d.get('igual') else 'DIF '), a, d.get('dur'), d.get('vol'), '' if d.get('igual') else '| ' + str(d.get('oido')), flush=True)
        json.dump(R, open(sal, 'w', encoding='utf-8'), ensure_ascii=False, indent=1); sys.exit()
    os.makedirs(DEST, exist_ok=True)
    tanda = [f for f in L if f[0] in solo] if solo else [f for f in L if not os.path.exists(os.path.join(DEST, f[0] + '.mp3'))]
    with ThreadPoolExecutor(4) as ex: res = list(ex.map(genera, tanda))
    print(sum(res), 'de', len(tanda), 'generadas')
