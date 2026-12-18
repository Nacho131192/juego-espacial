"""Revisa las voces de juego/audio/voces/cine: transcribe cada archivo (Whisper, en Pollinations) y lo compara con su texto,
y mide duración, silencios de principio y final y volumen medio (con ffmpeg). Guarda el resultado en un JSON.
Uso:  python herramientas/revisar_voces_cine.py salida.json [nombre...]
Necesita POLLINATIONS_API_KEY y ffmpeg. La transcripción cuesta muy poco, pero cuesta."""
import json, os, re, subprocess, sys, unicodedata, uuid, urllib.request
from voces_cine import L, DEST, CLAVE

def norm(t):
    t = re.sub(r'\[[^\]]*\]', '', t).lower()
    t = ''.join(c for c in unicodedata.normalize('NFD', t) if unicodedata.category(c) != 'Mn')
    return re.sub(r'[^a-z0-9 ]', ' ', t).split()

def transcribe(ruta):
    lim = uuid.uuid4().hex
    cuerpo = b''
    for k, v in (('model', 'openai/whisper-large-v3-turbo'), ('language', 'es')):
        cuerpo += f'--{lim}\r\nContent-Disposition: form-data; name="{k}"\r\n\r\n{v}\r\n'.encode()
    cuerpo += f'--{lim}\r\nContent-Disposition: form-data; name="file"; filename="a.mp3"\r\nContent-Type: audio/mpeg\r\n\r\n'.encode()
    cuerpo += open(ruta, 'rb').read() + f'\r\n--{lim}--\r\n'.encode()
    pet = urllib.request.Request('https://gen.pollinations.ai/v1/audio/transcriptions', cuerpo,
                                 {'Authorization': 'Bearer ' + CLAVE, 'Content-Type': 'multipart/form-data; boundary=' + lim, 'User-Agent': 'voces-cine'})
    return json.loads(urllib.request.urlopen(pet, timeout=120).read())['text'].strip()

def mide(ruta):
    e = subprocess.run(['ffmpeg', '-hide_banner', '-i', ruta, '-af', 'silencedetect=noise=-40dB:d=0.15,volumedetect', '-f', 'null', '-'],
                       capture_output=True, text=True, encoding='utf-8', errors='replace').stderr
    h, m, s = re.search(r'Duration: (\d+):(\d+):([\d.]+)', e).groups()
    dur = int(h) * 3600 + int(m) * 60 + float(s)
    ini = [float(x) for x in re.findall(r'silence_start: ([-\d.]+)', e)]
    fin = [float(x) for x in re.findall(r'silence_end: ([-\d.]+)', e)]
    cab = fin[0] if ini and ini[0] <= .05 and fin else 0
    cola = dur - ini[-1] if ini and (len(fin) < len(ini) or fin[-1] >= dur - .05) else 0
    hueco = max([f - i for i, f in zip(ini, fin) if i > .05 and f < dur - .05] or [0])
    return dict(dur=round(dur, 2), cab=round(cab, 2), cola=round(cola, 2), hueco=round(hueco, 2),
                vol=float(re.search(r'mean_volume: ([-\d.]+)', e).group(1)), pico=float(re.search(r'max_volume: ([-\d.]+)', e).group(1)))

if __name__ == '__main__':
    sal, solo = sys.argv[1], sys.argv[2:]
    R = json.load(open(sal, encoding='utf-8')) if os.path.exists(sal) else {}
    for arch, voz, txt in L:
        if solo and arch not in solo: continue
        ruta = os.path.join(DEST, arch + '.mp3')
        if not os.path.exists(ruta): print('FALTA', arch); continue
        d = mide(ruta)
        try: d['oido'] = transcribe(ruta)
        except Exception as e: d['oido'] = 'ERROR ' + str(e)
        d['voz'] = voz; d['igual'] = norm(d['oido']) == norm(txt); d['texto'] = re.sub(r'\[[^\]]*\] ?', '', txt)
        R[arch] = d
        print(('ok  ' if d['igual'] else 'DIF ') + arch, d['dur'], d['cab'], d['cola'], d['hueco'], d['vol'], '' if d['igual'] else '| ' + d['oido'], flush=True)
    json.dump(R, open(sal, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)


def igualar(solo=None, objetivo=-19.0):
    """Recorta el silencio de principio y final y lleva las voces al mismo volumen medio. Se pasa una sola vez por archivo, tras generarlo:
    python -c "import revisar_voces_cine as r; r.igualar(['nombre', ...])"   (sin lista, todas)"""
    for arch, voz, txt in L:
        if solo and arch not in solo: continue
        ruta = os.path.join(DEST, arch + '.mp3'); d = mide(ruta)
        g = min(objetivo - d['vol'], -1.5 - d['pico'] + 6)  # hasta 6 dB por encima del pico: el limitador lo recoge
        corta = 'silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.05'
        af = f'{corta},areverse,{corta},areverse,volume={g:.1f}dB,alimiter=limit=0.89,afade=t=in:d=0.02'
        tmp = ruta + '.tmp.mp3'
        subprocess.run(['ffmpeg', '-hide_banner', '-loglevel', 'error', '-y', '-i', ruta, '-af', af, '-ac', '1', '-b:a', '128k', tmp], check=True)
        os.replace(tmp, ruta); n = mide(ruta); print(arch, d['dur'], '->', n['dur'], '|', d['vol'], '->', n['vol'], flush=True)
