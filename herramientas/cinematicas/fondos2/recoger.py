"""Recoge imágenes ya pedidas a AI Horde, por si generar.py se cansó de esperar la cola.
Uso:  python recoger.py nombre=id [nombre=id ...]"""
import os, sys, time, urllib.request
from generar import llama, DEST
cola = dict(a.split('=') for a in sys.argv[1:])
t0 = time.time()
while cola and time.time() - t0 < 5400:
    time.sleep(20)
    for n, i in list(cola.items()):
        try:
            e = llama('/generate/check/' + i)
            if e.get('faulted'): print('falló', n, flush=True); del cola[n]; continue
            if not e.get('done'): continue
            g = llama('/generate/status/' + i)['generations'][0]
            d = urllib.request.urlopen(urllib.request.Request(g['img'], headers={'User-Agent': 'curl'}), timeout=120).read()
            open(os.path.join(DEST, n + '.webp'), 'wb').write(d); print('ok', n, len(d), flush=True); del cola[n]
        except Exception as ex:
            print('reintento', n, ex, flush=True)
print('fin; sin terminar:', list(cola), flush=True)
