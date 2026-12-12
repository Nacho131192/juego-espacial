"""Genera las voces del prólogo con Pollinations (ElevenLabs v3) y las guarda en juego/audio/voces/prologo/.
Se ejecuta una sola vez: los archivos quedan en el repositorio y el juego los carga como cualquier otro recurso.
Uso:  py herramientas/voces_prologo.py      (necesita acceso a gen.pollinations.ai con una clave)
Las acotaciones entre corchetes ([susurrando], [gritando]…) no se leen: indican cómo decir la frase."""
import os, sys, time, urllib.parse, urllib.request
DEST = os.path.join(os.path.dirname(__file__), '..', 'juego', 'audio', 'voces', 'prologo')
MODELO = 'elevenlabs/eleven-v3'
CAPS = {'varo': ('brian', 'm'), 'nera': ('domi', 'f'), 'ilse': ('charlotte', 'f'), 'marrow': ('george', 'm'),
        'hessel': ('arnold', 'm'), 'okoro': ('dorothy', 'f'), 'zhe': ('sarah', 'f'), 'vantor': ('bill', 'm')}
TRIP = {'rook': 'lily', 'ondo': 'antoni', 'ixa': 'matilda', 'brask': 'adam'}
L = []  # (archivo, voz, texto)
L += [('narr1', 'daniel', '[grave, pausado] Puerto Garfio. La guarida de Ojo Rojo, el pirata más temido del Cinturón de Kessa.'),
      ('narr2', 'daniel', '[grave] Llevas meses siendo su contramaestre. Esta noche, por fin, te vas… y no piensas irte con las manos vacías.'),
      ('narr3', 'daniel', '[en voz baja, con misterio] La Carta del Vacío. Un cristal que marca la ruta al tesoro del Leviatán.'),
      ('guardia1', 'sam', '[bostezando, aburrido] Otra noche de guardia… y el jefe de juerga en la cantina.'),
      ('guardia2_m', 'callum', '[gritando] ¡Ahí está! ¡Es el contramaestre! ¡Cogedlo!'),
      ('guardia2_f', 'callum', '[gritando] ¡Ahí está! ¡Es la contramaestre! ¡Cogedla!'),
      ('ojo', 'fin', '[gritando, furioso] ¿¡Quién anda en mi camarote!? ¡Que nadie salga del puerto!')]
for c, (voz, g) in CAPS.items():
    frase = 'Por fin… ya es mía.' if c in ('okoro', 'vantor') else 'Ya es mía.'  # a estas dos voces «Ya es mía» les salía con acento
    L += [(f'cap1_{c}', voz, '[en voz baja, satisfecho] ' + frase), (f'cap2_{c}', voz, '[con determinación] Pues abrámonos paso.')]
for t, voz in TRIP.items():
    L += [(f'trip1_{t}_m', voz, '[jadeando, con prisa] ¡Capitán, por aquí! Los guardias bajan a la bodega.'),
          (f'trip1_{t}_f', voz, '[jadeando, con prisa] ¡Capitana, por aquí! Los guardias bajan a la bodega.'),
          (f'trip2_{t}', voz, '[con urgencia] Hay que llegar al puente del carguero y soltar amarras. ¡Ya!')]
os.makedirs(DEST, exist_ok=True)
solo = sys.argv[1:]
for arch, voz, txt in L:
    if solo and arch not in solo: continue
    ruta = os.path.join(DEST, arch + '.mp3')
    if os.path.exists(ruta) and not solo: continue
    url = f'https://gen.pollinations.ai/audio/{urllib.parse.quote(txt)}?model={urllib.parse.quote(MODELO)}&voice={voz}'
    for intento in range(4):
        try:
            datos = urllib.request.urlopen(url, timeout=180).read()
            if len(datos) < 2000: raise ValueError('respuesta demasiado corta')
            open(ruta, 'wb').write(datos); print('ok', arch, len(datos)); break
        except Exception as e:
            print('reintento', arch, e); time.sleep(3 * (intento + 1))
