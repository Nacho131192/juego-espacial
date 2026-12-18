"""Genera las voces de las cinemáticas A2, A3, B1, B2, C1, C2, D1, D2 y D3 con Pollinations (ElevenLabs v3)
y las guarda en juego/audio/voces/cine/. Las de A1 están en voces_prologo.py, que explica cómo escribir los prompts.
Uso:  python herramientas/voces_cine.py            genera las que falten
      python herramientas/voces_cine.py nombre...   regenera solo esas
      python herramientas/voces_cine.py --lista     enseña archivo, voz y texto, sin generar
Necesita la variable POLLINATIONS_API_KEY. El servicio cobra por uso: no se regenera lo que ya existe.

Nombres de archivo (los usa juego/js/cine-a1.js, función `archivo`):
  narrador y personajes fijos   a3_narr1, a2_ojo, a3_com, b2_sal_m…
  capitán                       a2_cap_<capitán>
  tripulante                    a2_trip_<m|f>_<rook|ondo|ixa|brask>   (m/f es el género del capitán al que habla)
En el texto que se dice no hay puntos suspensivos (meten silencios largos): el subtítulo sí los lleva."""
import os, sys, time, urllib.error, urllib.parse, urllib.request
DEST = os.path.join(os.path.dirname(__file__), '..', 'juego', 'audio', 'voces', 'cine')
MODELO = 'elevenlabs/eleven-v3'
CAPS = {'varo': 'brian', 'nera': 'domi', 'ilse': 'charlotte', 'marrow': 'george',
        'hessel': 'arnold', 'okoro': 'dorothy', 'zhe': 'sarah', 'vantor': 'bill'}
TRIP = {'rook': 'lily', 'ondo': 'antoni', 'ixa': 'matilda', 'brask': 'adam'}
NARR, OJO, COMPRADOR, SALMODIA, CRISTALES, ARCHIVERO = 'daniel', 'james', 'josh', 'rachel', 'emily', 'charlie'
N = '[deep, calm narrator] '
L = [  # (archivo, voz, texto)
    # ---------- A2 · Soltar amarras ----------
    ('a2_narr_m', NARR, N + 'Eras el contramaestre de Ojo Rojo. Ahora eres capitán.'),
    ('a2_narr_f', NARR, N + 'Eras la contramaestre de Ojo Rojo. Ahora eres capitana.'),
    ('a2_ojo', OJO, '[menacing, deep gravelly voice, cold fury] ¿Me oyes, contramaestre? Me has robado una nave y MI carta. '
                    '[growling] Te voy a colgar del mástil por las dos cosas.'),
    # ---------- A3 · La carta se agrieta ----------
    ('a3_narr1', NARR, N + 'El Acorazado se parte en dos.'),
    ('a3_narr2', NARR, '[low, tense narrator] Al cruzar la Frontera, la Carta del Vacío cruje.'),
    ('a3_narr3', NARR, '[awed narrator] Y su luz se divide en tres: un zumbido, un reflejo y un eco frío.'),
    ('a3_narr4', NARR, '[low, mysterious narrator] En el cristal se encienden caras que nunca habías visto. '
                       'Y bajo la luz aparecen marcas grabadas: la carta ya tuvo otros dueños.'),
    ('a3_com', COMPRADOR, '[cold, calm, quiet, unhurried] La carta ha cruzado la Frontera. Se ha abierto.'),
    # ---------- B1 · El canto ----------
    ('b1_narr1', NARR, '[low, mysterious narrator] Más allá de la Frontera, la Carta del Vacío guarda un eco frío:'),
    ('b1_narr2', NARR, N + 'el canto del Leviatán que duerme. Y ese canto apunta a la migración.'),
    ('b1_narr3', NARR, N + 'Por la Corriente de los Ecos nadan los leviatanes moribundos, camino de su cementerio.'),
    ('b1_narr4', NARR, '[grim narrator] Detrás de ellos, siempre, van los balleneros.'),
    # ---------- B2 · El cementerio ----------
    ('b2_narr1', NARR, N + 'El arpón de oro se parte.'),
    ('b2_narr2', NARR, '[awed, gentle narrator] El Anciano deja de gritar y, por primera vez en siglos, canta.'),
    ('b2_narr3', NARR, '[gentle narrator] Te devuelve al vacío con suavidad.'),
    ('b2_narr4', NARR, N + 'La Carta del Vacío arde: el fragmento del Eco se funde con ella.'),
    ('b2_narr5', NARR, '[low, mysterious narrator] Al marcharte ves un hueco entre los huesos: un leviatán que debería estar aquí y no está. '
                       'El que duerme en la Frontera.'),
    ('b2_sal_m', SALMODIA, '[serene, solemn, wise older woman] El cementerio es solo la antesala, capitán. '
                           'Más allá duerme el Arca, sellada hasta que reúnas los tres fragmentos.'),
    ('b2_sal_f', SALMODIA, '[serene, solemn, wise older woman] El cementerio es solo la antesala, capitana. '
                           'Más allá duerme el Arca, sellada hasta que reúnas los tres fragmentos.'),
    # ---------- C1 · La colmena despierta ----------
    ('c1_narr1', NARR, N + 'La Reina cayó en las afueras del Velo. Y al morir, cantó.'),
    ('c1_narr2', NARR, '[low, tense narrator] Desde entonces, la colmena entera está despierta.'),
    ('c1_narr3', NARR, '[grim narrator] Las colonias de la Frontera han dejado de contestar.'),
    ('c1_narr4', NARR, '[grim narrator] La Armada las ha puesto en cuarentena.'),
    ('c1_narr5', NARR, '[low, mysterious narrator] Y la Carta del Vacío zumba como un panal.'),
    # ---------- C2 · El corazón ----------
    ('c2_narr1', NARR, N + 'El corazón se rompe y el fragmento cae en tu mano. Está caliente, y zumba.'),
    ('c2_narr2', NARR, N + 'La Carta del Vacío lo reconoce y se funde con él.'),
    ('c2_narr3a', NARR, '[low, grave narrator] Y entonces lo entiendes: el Enjambre no quería la luz. Quería la llave.'),
    ('c2_narr3b', NARR, '[low, grave narrator] Los que hicieron la carta lo crearon como un arma, y lo encerraron. '
                        'La carta es parte de la llave de su jaula.'),
    ('c2_narr4', NARR, N + 'El fragmento del Eco, el de los leviatanes, vibra al lado del nuevo. Dos luces de tres. La carta pesa más que nunca.'),
    ('c2_narr4b', NARR, N + 'Los otros dos fragmentos vibran al lado del nuevo. Dos luces más. Ya son tres.'),
    ('c2_narr5', NARR, '[whispering, uneasy narrator] Al fondo de la radio, muy débil, algo responde. Otro zumbido. Hay otra que canta.'),
    # ---------- D1 · La llave rota ----------
    ('d1_narr1', NARR, N + 'Al cruzar la Frontera, una de las luces de la carta se volvió reflejo.'),
    ('d1_narr2', NARR, '[low, mysterious narrator] Apunta al corazón del Velo, donde los cristales hablan.'),
    # los cristales: muchas voces a la vez, sin emoción. Se graba una y revisar_voces_cine.efectos() la multiplica
    ('d1_cri1', CRISTALES, '[flat, emotionless, calm, slow] Llega la llave rota. La conocemos. La hemos visto antes, en otras manos.'),
    ('d1_cri_eco', CRISTALES, '[flat, emotionless, calm, slow] Trae el Eco de los leviatanes. Una luz más. Pesa, ¿verdad?'),
    ('d1_cri_zumbido', CRISTALES, '[flat, emotionless, calm, slow] Trae el Zumbido del Enjambre. Una luz más. Pesa, ¿verdad?'),
    # ---------- D2 y D3 · los dos finales ----------
    # el Archivero: una sola voz, lenta, sin edad. En D3, la misma voz, más débil y sin reproche
    ('d2_arc1', ARCHIVERO, '[serene, slow, solemn, ageless] Has escuchado, has recordado y has dicho la verdad. Te diremos lo que guardamos.'),
    ('d_arc2', ARCHIVERO, '[serene, slow, solemn, ageless] Esa carta no es un mapa. Es un pedazo de una llave: la llave del Arca. '
                          'La hicieron los que vinieron antes de todos, y la partieron para que nadie abriera la puerta solo.'),
    ('d2_arc3', ARCHIVERO, '[serene, slow, solemn, ageless] No eres el primero que la lleva. Uno llegó a la puerta y falló, y empezó de nuevo sin recordar nada. '
                           'Otro la llevó después, sigue vivo y aún la busca.'),
    ('d3_arc1', ARCHIVERO, '[weak, tired, quiet, slow, no anger] Has roto lo que guardábamos. Aun así, te diremos lo que es tuyo.'),
    ('d2_narrV', NARR, '[low, grave narrator] El cristal enseña al primero. Tiene la cara de Varo, y su cicatriz.'),
    ('d2_narrZ', NARR, '[awed, gentle narrator] Del fondo del Archivo sale una voz de mujer, y vuelve a su dueña.'),
    ('d2_narr1', NARR, N + 'El fragmento del Reflejo se funde con la carta.'),
    ('d2_narr2', NARR, '[low, quiet, uneasy narrator] Ya sabes qué llevas. Y que alguien más lo sabe.'),
    ('d3_narr1', NARR, '[low, grave narrator] El Archivo enseña dos siluetas que llevaron la carta antes que tú. No dice quiénes eran.'),
    ('d3_narr2', NARR, '[low, grave narrator] El fragmento del Reflejo se funde con la carta. Ya sabes qué llevas. Y que alguien más lo sabe.'),
    ('d2_varo1', CAPS['varo'], '[very quiet, shaken, almost whispering] Entonces la baliza decía la verdad. No otra vez.'),
    ('d2_varo2', CAPS['varo'], '[quiet, stunned] La marca de la carta y la de mi mano. Siempre fueron la misma.'),
    # es la primera vez que se oye a Zhe en la campaña: ronca, incrédula
    ('d2_zhe1', CAPS['zhe'], '[hoarse, raspy, disbelieving, voice breaking] ¿Me oís? Es mi voz. Me la han devuelto.'),
    ('d2_zhe2', CAPS['zhe'], '[hoarse, quiet, moved] Hablaba sin mí. Ahora habla conmigo.'),
]
CAP_FRASES = [('a2_cap', '[defiant, smirking] Ven a buscarla, Ojo Rojo. El vacío es muy grande.'),
              ('a3_cap', '[confident, quiet smile] Tres rutas. Y un tesoro al final de todas.'),
              ('b1_cap', '[resolute, commanding] Si los leviatanes saben adónde van, nosotros también. Seguid la corriente.'),
              ('b2_cap', '[wry, quiet] Uno que no quiso morir. Ya iremos a saludarlo.'),
              ('c1_cap', '[grim, determined] La carta los llama, y ellos tienen algo nuestro. Vamos a buscarlo antes de que la marea se lo trague todo.'),
              ('d1_cap', '[dry, curt, decisive] Entonces que nos examinen. Y rápido: la Armada también ha visto la luz.'),
              ('c2_capA', '[defiant, proud] Están vivos. La Armada quería quemarlos. Que vengan a contarlos.'),
              ('c2_capB', '[weary, quiet] Hemos sacado de ahí a los que hemos podido. No son todos. Pero son.'),
              ('c2_capC', '[somber, quiet, heavy] No hemos salvado a nadie. Que esta luz valga lo que ha costado.')]
for c, voz in CAPS.items():
    L += [(f'{a}_{c}', voz, t) for a, t in CAP_FRASES]
for t, voz in TRIP.items():
    g = 'deep low voice, ' if t == 'brask' else ''  # Brask es el más corpulento
    for s, cap in (('m', 'capitán'), ('f', 'capitana')):
        L += [(f'a2_trip_{s}_{t}', voz, f'[{g}serious, urgent] {cap.capitalize()}, la carta marca tres sectores. '
                                        'Si la banda nos alcanza, nos emboscará. No perdamos el tiempo.'),
              (f'a3_trip_{s}_{t}', voz, f'[{g}surprised, hushed] ¿Tres rutas, {cap}?'),
              (f'c2_trip_{s}_{t}', voz, f'[{g}uneasy, hushed] {cap.capitalize()}, la señal que llamaba a la colmena no venía de la carta. '
                                        'Venía de mucho más lejos.')]
# frases rehechas tras oírlas o medirlas; sustituyen a las de arriba
REHECHAS = {  # la transcripción no coincidía con el texto (el servicio devuelve lo mismo si el prompt no cambia)
    'a3_narr1': (NARR, '[grave narrator, clear diction] El Acorazado se parte en dos.'),
    'b1_narr4': (NARR, '[ominous narrator] Detrás de ellos, siempre, van los balleneros.'),
    'b2_narr3': (NARR, '[soft, warm narrator] Te devuelve al vacío con suavidad.'),
    'a2_cap_nera': (CAPS['nera'], '[defiant, mocking] Ven a buscarla, Ojo Rojo. El vacío es muy grande.'),
    'a2_cap_marrow': (CAPS['marrow'], '[defiant, dry, clear diction] Ven a buscarla, Ojo Rojo. El vacío es muy grande.'),
    'b1_cap_hessel': (CAPS['hessel'], '[resolute, giving an order] Si los leviatanes saben adónde van, nosotros también. ¡Seguid la corriente!')}
L = [(a, *REHECHAS[a]) if a in REHECHAS else (a, v, t) for a, v, t in L]
CLAVE = os.environ.get('POLLINATIONS_API_KEY', '')
if __name__ == '__main__':
    solo = [a for a in sys.argv[1:] if not a.startswith('--')]
    if '--lista' in sys.argv:
        for a, v, t in L: print(f'{a}\t{v}\t{t}')
        sys.exit()
    if not CLAVE: sys.exit('Falta POLLINATIONS_API_KEY')
    os.makedirs(DEST, exist_ok=True)
    for arch, voz, txt in L:
        if solo and arch not in solo: continue
        ruta = os.path.join(DEST, arch + '.mp3')
        if os.path.exists(ruta) and not solo: continue
        url = f'https://gen.pollinations.ai/audio/{urllib.parse.quote(txt)}?model={urllib.parse.quote(MODELO)}&voice={voz}'
        for intento in range(3):
            try:
                pet = urllib.request.Request(url, headers={'Authorization': 'Bearer ' + CLAVE, 'User-Agent': 'voces-cine'})
                datos = urllib.request.urlopen(pet, timeout=180).read()
                if len(datos) < 2000: raise ValueError('respuesta demasiado corta')
                open(ruta, 'wb').write(datos); print('ok', arch, voz, len(datos), flush=True); break
            except urllib.error.HTTPError as e:
                print('error', arch, voz, e.code, e.read()[:200].decode('utf-8', 'replace'), flush=True)
                if e.code in (400, 401, 402, 403, 404, 422): break
                time.sleep(4 * (intento + 1))
            except Exception as e:
                print('reintento', arch, e, flush=True); time.sleep(4 * (intento + 1))
