"""Voces nuevas de la cinemática A1 (revisión del 18-12-2026): Ojo Rojo, la cantina y las frases que sonaban mal.
Se generan con ElevenLabs v3 a través de Pollinations y se guardan en juego/audio/voces/prologo/pruebas/.
No sustituyen a las actuales: son pruebas para comparar en herramientas/cinematicas/a1.html.

Uso:  python herramientas/voces_a1.py            genera las que falten
      python herramientas/voces_a1.py nombre...   regenera solo esas
Necesita la variable POLLINATIONS_API_KEY. El servicio cobra por uso: no se regenera lo que ya existe.

Cómo están escritos los prompts (ElevenLabs v3):
- Las etiquetas entre corchetes, en inglés, no se leen: dicen cómo decir lo que viene detrás. Van varias seguidas:
  primero la emoción, después la manera de emitir la voz y, si hace falta, la situación.
- Una etiqueta en mitad de la frase cambia el tono desde ese punto.
- Las MAYÚSCULAS marcan la palabra que lleva el golpe de voz. Los puntos suspensivos son una pausa.
- Las risas se escriben además como texto («ja, ja»), porque solo con la etiqueta a veces no suenan.
- Para una voz grave se elige una voz grave del catálogo y se añade «deep gravelly voice»: la voz pesa más que la etiqueta.
- Lección de la primera tanda: las etiquetas largas que describen la escena («slower», «through clenched teeth»,
  «catching his breath») y los puntos suspensivos meten silencios de hasta dos segundos y doblan la duración.
  Por eso van pocas etiquetas, cortas, y solo las que cambian cómo suena la voz."""
import os, sys, time, urllib.parse, urllib.request
DEST = os.path.join(os.path.dirname(__file__), '..', 'juego', 'audio', 'voces', 'prologo', 'pruebas')
MODELO = 'elevenlabs/eleven-v3'
CLAVE = os.environ.get('POLLINATIONS_API_KEY', '')

# Ojo Rojo: un hombre enorme, de más de cincuenta años, voz de pecho, ronca de ron y de dar órdenes a gritos.
OJO_INTERCOM = ('[furious] [shouting, deep gravelly voice] ¿¡QUIÉN anda en MI camarote!? '
                '[growling, menacing] ¡Que NADIE salga del puerto!')
OJO_RISA = '[deep booming belly laugh, drunk, triumphant] ¡JA, JA, JA, JAAA! [laughing] ¡Ja, ja, ja!'
OJO_BRINDIS = ('[drunk, jubilant, shouting, deep gravelly voice] ¡BEBED, perros! [laughs] '
               '¡Que mañana el Cinturón ENTERO es nuestro!')
# Candidatas para Ojo Rojo. La elegida dice también la risa y el brindis.
# Voces graves del catálogo que no usa ningún otro personaje del juego.
OJO_VOCES = ['james', 'josh', 'onyx']
OJO_ELEGIDA = os.environ.get('OJO_VOZ', 'james')

L = [(f'ojo_{v}', v, OJO_INTERCOM) for v in OJO_VOCES]
L += [('ojo_risa', OJO_ELEGIDA, OJO_RISA), ('ojo_brindis', OJO_ELEGIDA, OJO_BRINDIS)]
# El coro de la cantina: tres piratas distintos dicen lo mismo y la película los superpone con un pequeño desfase.
L += [('coro_1', 'callum', '[shouting, cheering, drunk, hoarse] ¡POR OJO ROJO! [laughs]'),
      ('coro_2', 'sam', '[shouting, cheering, drunk] ¡POR OJO ROJOOO! [whooping] ¡Eeeh!'),
      ('coro_3', 'domi', '[shouting, cheering, drunk, fierce] ¡POR OJO ROJO! [cackling laugh]')]
L += [
      # el jaleo de fondo no es una voz: es un efecto de sonido de taberna llena, sin palabras que se entiendan
      ('jaleo', None, 'Rowdy crowd of about fifteen drunk pirates in a small wooden tavern: loud overlapping laughter, cheering, '
                      'shouting with no intelligible words, tankards clinking and banging on wooden tables, close and lively, no music',
       'elevenlabs/eleven-text-to-sound-v3', '&duration=9')]
# Brask: el tripulante más corpulento. Voz grave y lenta incluso con prisa: no chilla, empuja.
L += [('trip1_brask_m', 'adam', '[urgent, deep low voice, hushed shout] ¡Capitán, por aquí! Los guardias bajan a la bodega.'),
      ('trip1_brask_f', 'adam', '[urgent, deep low voice, hushed shout] ¡Capitana, por aquí! Los guardias bajan a la bodega.'),
      ('trip2_brask', 'adam', '[deep low voice, firm, urgent] Hay que llegar al puente del carguero y soltar amarras. ¡YA!')]
# Capitanes: la frase tiene que durar lo mismo que la de los demás (1,3 a 1,8 s).
L += [('cap1_hessel', 'arnold', '[whispers, satisfied] Ya es mía.'),
      ('cap2_vantor', 'bill', '[resolute, brisk] Pues abrámonos paso.')]
# El guardia: un hombre hecho, aburrido y medio dormido. Voz baja, arrastrada, con el bostezo delante.
L += [('guardia1', 'callum', '[yawns] [bored, sleepy, low mumbling voice] Otra noche de guardia… y el jefe de juerga en la cantina.')]

if __name__ == '__main__':
    if not CLAVE: sys.exit('Falta POLLINATIONS_API_KEY')
    os.makedirs(DEST, exist_ok=True)
    solo = sys.argv[1:]
    for arch, voz, txt, *mas in L:
        if solo and arch not in solo: continue
        ruta = os.path.join(DEST, arch + '.mp3')
        if os.path.exists(ruta) and not solo: print('ya está', arch); continue
        url = f'https://gen.pollinations.ai/audio/{urllib.parse.quote(txt)}?model={urllib.parse.quote(mas[0] if mas else MODELO)}' + (f'&voice={voz}' if voz else '') + (mas[1] if len(mas) > 1 else '')
        for intento in range(3):
            try:
                pet = urllib.request.Request(url, headers={'Authorization': 'Bearer ' + CLAVE, 'User-Agent': 'voces-a1'})
                datos = urllib.request.urlopen(pet, timeout=180).read()
                if len(datos) < 2000: raise ValueError('respuesta demasiado corta: ' + datos[:200].decode('utf-8', 'replace'))
                open(ruta, 'wb').write(datos); print('ok', arch, voz, len(datos)); break
            except urllib.error.HTTPError as e:
                print('error', arch, voz, e.code, e.read()[:200].decode('utf-8', 'replace'))
                if e.code in (400, 401, 402, 403, 404, 422): break
                time.sleep(4 * (intento + 1))
            except Exception as e:
                print('reintento', arch, e); time.sleep(4 * (intento + 1))
