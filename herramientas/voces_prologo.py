"""Genera las voces del prólogo con Pollinations (ElevenLabs v3) y las guarda en juego/audio/voces/prologo/.
Se ejecuta una sola vez: los archivos quedan en el repositorio y el juego los carga como cualquier otro recurso.
Uso:  python herramientas/voces_prologo.py            genera las que falten
      python herramientas/voces_prologo.py nombre...   regenera solo esas
Necesita la variable POLLINATIONS_API_KEY. El servicio cobra por uso: no se regenera lo que ya existe.

Cómo escribir los prompts (ElevenLabs v3), aprendido en la revisión del 18-12-2026:
- Las etiquetas entre corchetes no se leen: dicen cómo decir lo que viene detrás. Funcionan mejor en inglés.
- Pocas etiquetas, cortas, y solo las que cambian cómo suena la voz. Las que describen la escena («slower»,
  «through clenched teeth») y los puntos suspensivos meten silencios de hasta dos segundos.
- Una etiqueta en mitad de la frase cambia el tono desde ese punto. Las MAYÚSCULAS marcan el golpe de voz.
- Las risas se escriben además como texto («ja, ja»): solo con la etiqueta a veces no suenan.
- Para una voz grave se elige una voz grave del catálogo: la voz pesa más que la etiqueta. Gritar sube el tono.
- Voces del catálogo: adam, antoni, arnold, bill, brian, callum, charlie, daniel, fin, george, james, josh, liam, sam,
  onyx… y, de mujer, bella, charlotte, domi, dorothy, elli, emily, lily, matilda, rachel, sarah.
Las frases con etiquetas en castellano son las de la primera tanda y no se han regenerado."""
import os, sys, time, urllib.error, urllib.parse, urllib.request
DEST = os.path.join(os.path.dirname(__file__), '..', 'juego', 'audio', 'voces', 'prologo')
MODELO = 'elevenlabs/eleven-v3'
CAPS = {'varo': ('brian', 'm'), 'nera': ('domi', 'f'), 'ilse': ('charlotte', 'f'), 'marrow': ('george', 'm'),
        'hessel': ('arnold', 'm'), 'okoro': ('dorothy', 'f'), 'zhe': ('sarah', 'f'), 'vantor': ('bill', 'm')}
TRIP = {'rook': 'lily', 'ondo': 'antoni', 'ixa': 'matilda', 'brask': 'adam'}
L = []  # (archivo, voz, texto)
L += [('narr1', 'daniel', '[grave, pausado] Puerto Garfio. La guarida de Ojo Rojo, el pirata más temido del Cinturón de Kessa.'),
      ('narr2', 'daniel', '[grave] Llevas meses siendo su contramaestre. Esta noche, por fin, te vas… y no piensas irte con las manos vacías.'),
      ('narr3', 'daniel', '[en voz baja, con misterio] La Carta del Vacío. Un cristal que marca la ruta al tesoro del Leviatán.'),
      # el guardia que bosteza: un hombre hecho, aburrido y medio dormido (antes era 'sam' y sonaba agudo)
      ('guardia1', 'callum', '[yawns] [bored, sleepy, low mumbling voice] Otra noche de guardia… y el jefe de juerga en la cantina.'),
      ('guardia2_m', 'callum', '[gritando] ¡Ahí está! ¡Es el contramaestre! ¡Cogedlo!'),
      ('guardia2_f', 'callum', '[gritando] ¡Ahí está! ¡Es la contramaestre! ¡Cogedla!'),
      # Ojo Rojo: un hombre enorme, voz de pecho y rasgada. Antes era 'fin' y sonaba a niño (343 Hz); con 'james', 145 Hz.
      ('ojo', 'james', '[furious] [shouting, deep gravelly voice] ¿¡QUIÉN anda en MI camarote!? [growling, menacing] ¡Que NADIE salga del puerto!'),
      ('ojo_brindis', 'james', '[drunk, jubilant, shouting, deep gravelly voice] ¡BEBED, perros! [laughs] ¡Que mañana el Cinturón ENTERO es nuestro!'),
      ('ojo_risa', 'james', '[deep booming belly laugh, drunk, triumphant] ¡JA, JA, JA, JAAA! [laughing] ¡Ja, ja, ja!'),
      # el coro de la cantina: tres piratas dicen lo mismo y la película los superpone con un pequeño desfase
      ('coro_1', 'callum', '[shouting, cheering, drunk, hoarse] ¡POR OJO ROJO! [laughs]'),
      ('coro_2', 'sam', '[shouting, cheering, drunk] ¡POR OJO ROJOOO! [whooping] ¡Eeeh!'),
      ('coro_3', 'domi', '[shouting, cheering, drunk, fierce] ¡POR OJO ROJO! [cackling laugh]'),
      # el jaleo de fondo no es una voz: es un efecto de sonido, sin palabras que se entiendan
      ('jaleo', None, 'Rowdy crowd of about fifteen drunk pirates in a small wooden tavern: loud overlapping laughter, cheering, '
                      'shouting with no intelligible words, tankards clinking and banging on wooden tables, close and lively, no music',
       'elevenlabs/eleven-text-to-sound-v3', '&duration=9')]
# frases rehechas el 18-12-2026 por tono o por ritmo; sustituyen a las que salen de los bucles de abajo
REHECHAS = {'cap1_hessel': ('arnold', '[whispers, satisfied] Ya es mía.'), 'cap2_vantor': ('bill', '[resolute, brisk] Pues abrámonos paso.'),
            # Brask es el más corpulento: voz grave incluso con prisa
            'trip1_brask_m': ('adam', '[urgent, deep low voice, hushed shout] ¡Capitán, por aquí! Los guardias bajan a la bodega.'),
            'trip1_brask_f': ('adam', '[urgent, deep low voice, hushed shout] ¡Capitana, por aquí! Los guardias bajan a la bodega.'),
            'trip2_brask': ('adam', '[deep low voice, firm, urgent] Hay que llegar al puente del carguero y soltar amarras. ¡YA!')}
for c, (voz, g) in CAPS.items():
    frase = 'Por fin… ya es mía.' if c in ('okoro', 'vantor') else 'Ya es mía.'  # a estas dos voces «Ya es mía» les salía con acento
    L += [(f'cap1_{c}', voz, '[en voz baja, satisfecho] ' + frase), (f'cap2_{c}', voz, '[con determinación] Pues abrámonos paso.')]
for t, voz in TRIP.items():
    L += [(f'trip1_{t}_m', voz, '[jadeando, con prisa] ¡Capitán, por aquí! Los guardias bajan a la bodega.'),
          (f'trip1_{t}_f', voz, '[jadeando, con prisa] ¡Capitana, por aquí! Los guardias bajan a la bodega.'),
          (f'trip2_{t}', voz, '[con urgencia] Hay que llegar al puente del carguero y soltar amarras. ¡Ya!')]
L = [(a, *REHECHAS[a]) if a in REHECHAS else (a, *r) for a, *r in L]
CLAVE = os.environ.get('POLLINATIONS_API_KEY', '')
if __name__ == '__main__':
    if not CLAVE: sys.exit('Falta POLLINATIONS_API_KEY')
    os.makedirs(DEST, exist_ok=True)
    solo = sys.argv[1:]
    for arch, voz, txt, *mas in L:
        if solo and arch not in solo: continue
        ruta = os.path.join(DEST, arch + '.mp3')
        if os.path.exists(ruta) and not solo: continue
        url = f'https://gen.pollinations.ai/audio/{urllib.parse.quote(txt)}?model={urllib.parse.quote(mas[0] if mas else MODELO)}' + (f'&voice={voz}' if voz else '') + (mas[1] if len(mas) > 1 else '')
        for intento in range(3):
            try:
                pet = urllib.request.Request(url, headers={'Authorization': 'Bearer ' + CLAVE, 'User-Agent': 'voces-prologo'})
                datos = urllib.request.urlopen(pet, timeout=180).read()
                if len(datos) < 2000: raise ValueError('respuesta demasiado corta')
                open(ruta, 'wb').write(datos); print('ok', arch, voz, len(datos)); break
            except urllib.error.HTTPError as e:
                print('error', arch, voz, e.code, e.read()[:200].decode('utf-8', 'replace'))
                if e.code in (400, 401, 402, 403, 404, 422): break
                time.sleep(4 * (intento + 1))
            except Exception as e:
                print('reintento', arch, e); time.sleep(4 * (intento + 1))
