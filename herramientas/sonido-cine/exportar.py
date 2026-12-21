"""Pasa los sonidos de las películas (hechos con chirp) a MP3 para el juego.

Uso, desde la raíz del repositorio:
  node <skill chirp>/bin/chirp.js build herramientas/sonido-cine/cine.cx.js --mono
  python herramientas/sonido-cine/exportar.py

Escribe juego/audio/cine-sonido/<nombre>.mp3 (necesita: pip install lameenc numpy).

Los ambientes (amb_*) son bucles de 12 s. El MP3 añade un poco de silencio al principio, así que
se guardan con 1 s más (el principio repetido al final): el juego repite el trozo de 0,5 s a 12,5 s,
que siempre cae dentro del sonido y empalma sin costura.
"""
import pathlib, wave
import numpy as np
import lameenc

RAIZ = pathlib.Path(__file__).resolve().parents[2]
ORIGEN = RAIZ / 'herramientas' / 'sonido-cine' / 'out' / 'sfx'
DESTINO = RAIZ / 'juego' / 'audio' / 'cine-sonido'
DESTINO.mkdir(parents=True, exist_ok=True)


def leer(p):
    with wave.open(str(p)) as w:
        n, canales, tasa = w.getnframes(), w.getnchannels(), w.getframerate()
        d = np.frombuffer(w.readframes(n), dtype=np.int16).reshape(-1, canales)
    return d.mean(axis=1).astype(np.int16), tasa


def mp3(muestras, tasa, kbps):
    e = lameenc.Encoder()
    e.set_bit_rate(kbps)
    e.set_in_sample_rate(tasa)
    e.set_channels(1)
    e.set_quality(2)
    return e.encode(muestras.tobytes()) + e.flush()


total = 0
for p in sorted(ORIGEN.glob('*.wav')):
    m, tasa = leer(p)
    if p.stem.startswith('amb_'):
        m = np.concatenate([m, m[:tasa]])
        datos = mp3(m, tasa, 64)
    else:
        datos = mp3(m, tasa, 96)
    (DESTINO / (p.stem + '.mp3')).write_bytes(datos)
    total += len(datos)
    print(f'{p.stem}: {len(m) / tasa:.1f} s, {len(datos) // 1024} KB')
print(f'en total {total / 1024 / 1024:.1f} MB')
