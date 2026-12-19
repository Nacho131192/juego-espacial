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


def efectos(solo=None, objetivo=-18.0):
    """Coro para los cristales del Velo (la misma toma en tres alturas, algo desfasadas) y eco de sala para el Archivero.
    Se pasa una sola vez por archivo, DESPUÉS de igualar:  python -c "import revisar_voces_cine as r; r.efectos()" """
    def alt(k): return f'asetrate=44100*{k},aresample=44100,atempo={1/k:.5f}'
    coro = (f'[0:a]aresample=44100,asplit=3[a][b][c];[a]volume=0.9[a1];[b]{alt(0.89)},adelay=45,volume=0.6[b1];'
            f'[c]{alt(1.12)},adelay=85,volume=0.5[c1];[a1][b1][c1]amix=inputs=3:normalize=0,aecho=0.8:0.6:140|290:0.28|0.16')
    eco = '[0:a]aresample=44100,aecho=0.8:0.7:90|210|430:0.32|0.22|0.12,lowpass=f=7000'
    # el Guardián: piedra que habla. Más grave, más lento y con la sala enorme de la puerta
    piedra = f'[0:a]aresample=44100,asetrate=44100*0.8,aresample=44100,atempo=0.96,asplit=2[a][b];[b]{alt(0.5)},volume=0.5[b1];[a][b1]amix=inputs=2:normalize=0,aecho=0.8:0.8:160|380|700:0.4|0.28|0.16,lowpass=f=4200'
    # Hask habla por holograma: banda estrecha y un eco corto de canal
    canal = '[0:a]aresample=44100,highpass=f=240,lowpass=f=4200,aecho=0.8:0.5:36:0.22'
    for arch, voz, txt in L:
        fx = coro if arch.startswith('d1_cri') else eco if re.match(r'(d\d?|e2)_arc', arch) else piedra if arch == 'e2_guar' else canal if arch.startswith('e1_hask') else None
        if not fx or (solo and arch not in solo): continue
        ruta = os.path.join(DEST, arch + '.mp3'); tmp = ruta + '.tmp.mp3'
        base = ['ffmpeg', '-hide_banner', '-loglevel', 'error', '-y', '-i', ruta]
        subprocess.run(base + ['-filter_complex', fx + ',apad=pad_dur=0.7', '-ac', '1', '-b:a', '128k', tmp], check=True)
        d = mide(tmp); g = min(objetivo - d['vol'], -1.5 - d['pico'] + 6)
        subprocess.run(['ffmpeg', '-hide_banner', '-loglevel', 'error', '-y', '-i', tmp, '-af',
                        f'volume={g:.1f}dB,alimiter=limit=0.89,afade=t=in:d=0.02', '-ac', '1', '-b:a', '128k', ruta], check=True)
        os.remove(tmp); n = mide(ruta); print(arch, n['dur'], n['vol'], flush=True)
