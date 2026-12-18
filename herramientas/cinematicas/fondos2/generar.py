"""Genera los decorados de la prueba «opción 2» con AI Horde (stablehorde.net), un servicio comunitario gratuito.
Usa la clave anónima pública (0000000000): no cuesta nada, pero va por una cola lenta.
Uso:  python generar.py [nombre ...]      (sin nombres, genera los que falten)
Las imágenes quedan en crudo/<nombre>.webp. Luego la página las adapta al píxel del juego."""
import json, os, sys, time, urllib.request

API = 'https://stablehorde.net/api/v2'
CAB = {'apikey': '0000000000', 'Content-Type': 'application/json', 'Client-Agent': 'prueba-fondos:1:anonimo'}
DEST = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'crudo')
ESTILO = ('detailed 16-bit pixel art game background, crisp pixels, limited dark palette, side-scrolling view, flat front view, '
          'cinematic moody lighting, deep shadows, science fiction pirate setting, no characters, no people, no text')
NEG = 'people, person, character, figure, text, watermark, signature, logo, blurry, photo, 3d render, frame, border, ocean, sea, water, landscape, mountains, planet surface'
# nombre: (ancho, alto, descripción)
FONDOS = {
    # las que empiezan por «!» no llevan el estilo común: la palabra «pirata» hacía que el modelo pintara un barco en el mar
    'garfio': (1216, 576, '!detailed 16-bit pixel art, crisp pixels, dark palette, one single giant irregular grey rock asteroid alone in the middle of black starry outer space, '
               'the rock is covered with industrial metal structures, antenna towers, cranes and rusty scrap metal plates bolted to the stone, many tiny yellow lit windows, '
               'one glowing orange cave opening carved in the rock, searchlight beams, faint purple nebula far behind, pure black space all around, no ground'),
    'cantina': (1216, 576, 'interior of a rowdy pirate tavern inside a space station, long wooden bar with shelves of colored bottles, stacked barrels, '
                'hanging oil lanterns, tattered red flag with a white skull on the wall, wooden tables, plank floor across the lower third of the image, warm amber light'),
    'hangar': (1216, 576, 'interior of a large dark spaceship hangar bay, steel wall panels, gantry cranes with hanging chains, hazard stripes, stacked cargo crates, '
               'fuel tanks, a big open bay door in the back wall showing stars, wide empty metal floor across the lower third of the image, cold blue light with amber lamps'),
    'pasillo': (1216, 576, '!detailed 16-bit pixel art game background, crisp pixels, dark palette, flat side-on view of a science fiction space station interior wall, '
                'riveted steel bulkhead panels, closed metal hatches, pipes and cables along the ceiling, small red lamps, fuse boxes, steel grating floor across the lower third of the image, empty, dim'),
    'camarote': (1216, 576, 'interior of a pirate captain cabin on a space station, dark red wooden wall, big round porthole window showing stars, '
                 'red banner with a white skull, a desk with maps and a lit candle, treasure chests, shelves of bottles, an armchair, wooden plank floor across the lower third of the image, candle light'),
    'cerradura': (1216, 576, 'extreme close-up of a heavy riveted steel door, in the center a bone white skull emblem with one glowing red eye, '
                  'below it a round brass keyhole lock, scratched dark metal, dramatic low light'),
}


def llama(ruta, datos=None):
    req = urllib.request.Request(API + ruta, data=json.dumps(datos).encode() if datos else None, headers=CAB)
    return json.loads(urllib.request.urlopen(req, timeout=60).read())


def pide(nombre, modelo, semilla):
    w, h, desc = FONDOS[nombre]
    texto = desc[1:] if desc.startswith('!') else f'{ESTILO}, {desc}'
    cuerpo = {'prompt': f'{texto} ### {NEG}', 'models': [modelo], 'nsfw': False, 'censor_nsfw': True, 'r2': True, 'shared': False,
              'params': {'width': w, 'height': h, 'steps': 28, 'cfg_scale': 6.5, 'sampler_name': 'k_euler_a', 'n': 1, 'seed': str(semilla), 'karras': True}}
    return llama('/generate/async', cuerpo)['id']


if __name__ == '__main__':
    modelo = os.environ.get('MODELO', 'AlbedoBase XL (SDXL)')
    semilla = int(os.environ.get('SEMILLA', '11'))
    sufijo = os.environ.get('SUFIJO', '')
    nombres = sys.argv[1:] or [n for n in FONDOS if not os.path.exists(os.path.join(DEST, n + sufijo + '.webp'))]
    os.makedirs(DEST, exist_ok=True)
    cola = {}
    for n in nombres:
        try:
            cola[n] = pide(n, modelo, semilla)
            print('pedido', n, cola[n], flush=True)
        except Exception as e:
            print('no se pudo pedir', n, getattr(e, 'read', lambda: b'')()[:300], e, flush=True)
        time.sleep(1.5)
    t0 = time.time()
    while cola and time.time() - t0 < 5400:
        time.sleep(8)
        for n, i in list(cola.items()):
            try:
                e = llama('/generate/check/' + i)
            except Exception as ex:
                print('reintento', n, ex, flush=True)
                continue
            if e.get('faulted'):
                print('falló', n, flush=True)
                del cola[n]
            elif e.get('done'):
                g = llama('/generate/status/' + i)['generations'][0]
                datos = urllib.request.urlopen(urllib.request.Request(g['img'], headers={'User-Agent': 'curl'}), timeout=120).read()
                open(os.path.join(DEST, n + sufijo + '.webp'), 'wb').write(datos)
                print('ok', n, len(datos), g.get('model'), 'censurada' if g.get('censored') else '', flush=True)
                del cola[n]
            else:
                print(f"  {n}: cola {e.get('queue_position')} espera {e.get('wait_time')} s", flush=True)
    if cola:
        print('sin terminar:', list(cola), flush=True)
