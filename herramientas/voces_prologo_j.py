"""Genera las voces del prólogo jugable (J1 «Abrirse paso» y J2 «Los cazas de Ojo Rojo») con Pollinations (ElevenLabs v3)
y las guarda en juego/audio/voces/prologo/ con el prefijo j_. Las usa juego/js/prologo-j.js.
Uso:  python herramientas/voces_prologo_j.py              genera las que falten
      python herramientas/voces_prologo_j.py nombre...     regenera solo esas
      python herramientas/voces_prologo_j.py --lista       enseña archivo, voz y texto, sin generar
      python herramientas/voces_prologo_j.py --igualar [nombre...]   recorta silencios, iguala el volumen y da a Ojo Rojo el sonido de megafonía
      python herramientas/voces_prologo_j.py --revisa [nombre...]    transcribe cada archivo y lo compara con su texto; mide duración y volumen
Necesita la variable POLLINATIONS_API_KEY (y ffmpeg para --igualar y --revisa). El servicio cobra por uso: no se regenera lo que ya existe.

Nombres de archivo:  j_<aviso>[_<m|f>]_<rook|ondo|ixa|brask>   (m/f es el género del capitán al que se habla)   ·   j_ojo_meg1, j_ojo_meg2
Cada aviso lo grita siempre el mismo tripulante (el 1 o el 2 de la tripulación), que puede ser cualquiera de los cuatro: por eso se graba con las cuatro voces.
Son avisos gritados en mitad de un combate: cortos, con prisa y por encima del ruido. Cómo escribir los prompts: ver voces_prologo.py."""
import os, subprocess, sys, time, urllib.error, urllib.parse, urllib.request
DEST = os.path.join(os.path.dirname(__file__), '..', 'juego', 'audio', 'voces', 'prologo')
MODELO = 'elevenlabs/eleven-v3'
TRIP = {'rook': 'lily', 'ondo': 'antoni', 'ixa': 'matilda', 'brask': 'adam'}
# Brask es el más corpulento: voz grave incluso gritando. Ondo, el mecánico, es el mayor
MATIZ = {'rook': '', 'ondo': 'gruff older man, ', 'ixa': '', 'brask': 'deep low voice, '}
CAP = {'m': 'capitán', 'f': 'capitana'}
# (aviso, tripulante 1 o 2, cambia con el género, etiqueta, texto)
AVISOS = [
    # ---------- J1 · Abrirse paso ----------
    ('mueve', 1, 1, 'shouting, urgent', '¡No te quedes ahí, {cap}! ¡MUÉVETE!'),
    ('armas', 2, 0, 'shouting, fast, instructing', '¡Tus armas disparan solas! ¡Tú acércate y apunta con las botas!'),
    ('botin', 1, 0, 'shouting, quick, eager', '¡Coge eso! ¡Nos hará falta!'),
    ('nivel', 2, 0, 'pleased, encouraging, quick', '¡Eso es! Elige bien: te lo quedas para todo el viaje.'),
    ('puerta', 1, 0, 'shouting, relieved, urgent', '¡Sala despejada! ¡Por la compuerta!'),
    ('escot', 2, 0, 'shouting, frustrated, straining', '¡Está cerrada por dentro! ¡Dame medio minuto!'),
    ('bruto', 1, 1, 'shouting, alarmed', '¡Ese es demasiado grande! ¡Usa lo tuyo, {cap}!'),
    ('dentro', 2, 0, 'shouting, frantic', '¡DENTRO! ¡DENTRO!'),
    ('tengo', 1, 1, 'urgent, strained, close', '¡Te tengo, {cap}!'),
    # ---------- J2 · Los cazas de Ojo Rojo ----------
    ('mandos', 1, 1, 'shouting, urgent', '¡Los mandos son tuyos, {cap}! ¡Sácanos de su mira!'),
    ('torretas', 2, 0, 'shouting, urgent', '¡Las torretas disparan solas! ¡Ponlos a tiro!'),
    ('escudo', 1, 0, 'shouting, relieved, then warning', '¡El escudo ha parado ese! Tarda un poco en volver: ¡no te fíes!'),
    ('chatarra', 2, 0, 'shouting, eager', '¡Recoge esa chatarra! En el taller vale su peso en oro.'),
    ('salto', 1, 0, 'shouting, tense', '¡Motor de salto cargando! ¡Aguanta veinte segundos!'),
    ('desvio', 2, 0, 'shouting, urgent', '¡Desvío energía al casco!')]
L = []  # (archivo, voz, texto con etiquetas)
for k, q, g, tag, txt in AVISOS:
    for t, voz in TRIP.items():
        for s in (('m', 'f') if g else ('',)):
            L.append((f'j_{k}' + (f'_{s}' if s else '') + f'_{t}', voz, f'[{MATIZ[t]}{tag}] ' + txt.format(cap=CAP.get(s, ''))))
# Ojo Rojo por la megafonía del puerto: la misma voz de A1 y A2 ('james'), gritando. El sonido de altavoz se le da después (--igualar)
L += [('j_ojo_meg1', 'james', '[furious, shouting, deep gravelly voice] ¡CIEN créditos al que me traiga su cabeza! [growling] ¡Doscientos si viene con el resto!'),
      ('j_ojo_meg2', 'james', '[furious, shouting, deep gravelly voice] ¡Cerrad el hangar! [roaring, exasperated] ¡Y que alguien me diga por qué MI carguero tiene los motores encendidos!')]
# frases rehechas tras escucharlas o medirlas: sustituyen a las de arriba
REHECHAS = {  # «MI» en mayúsculas lo deletreaba («eme i»): el enfado ya lo pone la etiqueta
    'j_ojo_meg2': ('james', '[furious, shouting, deep gravelly voice] ¡Cerrad el hangar! [roaring, exasperated] ¡Y que alguien me diga por qué mi carguero tiene los motores encendidos!')}
L = [(a, *REHECHAS[a]) if a in REHECHAS else (a, v, t) for a, v, t in L]
CLAVE = os.environ.get('POLLINATIONS_API_KEY', '')


def genera(solo):
    if not CLAVE: sys.exit('Falta POLLINATIONS_API_KEY')
    os.makedirs(DEST, exist_ok=True)
    for arch, voz, txt in L:
        if solo and arch not in solo: continue
        ruta = os.path.join(DEST, arch + '.mp3')
        if os.path.exists(ruta) and not solo: continue
        url = f'https://gen.pollinations.ai/audio/{urllib.parse.quote(txt)}?model={urllib.parse.quote(MODELO)}&voice={voz}'
        for intento in range(3):
            try:
                pet = urllib.request.Request(url, headers={'Authorization': 'Bearer ' + CLAVE, 'User-Agent': 'voces-prologo'})
                datos = urllib.request.urlopen(pet, timeout=180).read()
                if len(datos) < 2000: raise ValueError('respuesta demasiado corta')
                open(ruta, 'wb').write(datos); print('ok', arch, voz, len(datos), flush=True); break
            except urllib.error.HTTPError as e:
                print('error', arch, voz, e.code, e.read()[:200].decode('utf-8', 'replace'), flush=True)
                if e.code in (400, 401, 402, 403, 404, 422): break
                time.sleep(4 * (intento + 1))
            except Exception as e:
                print('reintento', arch, e, flush=True); time.sleep(4 * (intento + 1))


def igualar(solo, objetivo=-17.0):
    """Recorta el silencio de principio y final y lleva todas las voces al mismo volumen medio (los avisos van un poco por encima de
    las voces de las cinemáticas: suenan sobre un combate). A Ojo Rojo le da, además, el sonido de la megafonía del puerto:
    banda estrecha, saturación y el eco de un hangar. Se pasa una sola vez por archivo, tras generarlo."""
    import revisar_voces_cine as r
    for arch, voz, txt in L:
        if solo and arch not in solo: continue
        ruta = os.path.join(DEST, arch + '.mp3')
        if not os.path.exists(ruta): print('FALTA', arch); continue
        d = r.mide(ruta); meg = arch.startswith('j_ojo_meg')
        corta = 'silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.05'
        pre = f'{corta},areverse,{corta},areverse'
        if meg:  # altavoz de bocina: sin graves ni agudos, apretado y con rebote
            pre += ',highpass=f=480,lowpass=f=2900,acompressor=threshold=-24dB:ratio=6:attack=3:release=80:makeup=6,' \
                   'asoftclip=type=tanh:threshold=0.6,apad=pad_dur=0.7,aecho=0.85:0.5:95|230|410:0.34|0.2|0.1'
        tmp = ruta + '.tmp.mp3'
        subprocess.run(['ffmpeg', '-hide_banner', '-loglevel', 'error', '-y', '-i', ruta, '-af', pre, '-ac', '1', '-b:a', '128k', tmp], check=True)
        m = r.mide(tmp); g = min(objetivo - m['vol'], -1.5 - m['pico'] + 6)  # hasta 6 dB por encima del pico: el limitador lo recoge
        tmp2 = ruta + '.tmp2.mp3'
        subprocess.run(['ffmpeg', '-hide_banner', '-loglevel', 'error', '-y', '-i', tmp, '-af', f'volume={g:.1f}dB,alimiter=limit=0.89,afade=t=in:d=0.02',
                        '-ac', '1', '-b:a', '128k', tmp2], check=True)
        os.remove(tmp); os.replace(tmp2, ruta); n = r.mide(ruta)
        print(arch, d['dur'], '->', n['dur'], '|', d['vol'], '->', n['vol'], flush=True)


def revisa(solo):
    import re
    import revisar_voces_cine as r
    mal = 0
    for arch, voz, txt in L:
        if solo and arch not in solo: continue
        ruta = os.path.join(DEST, arch + '.mp3')
        if not os.path.exists(ruta): print('FALTA', arch); mal += 1; continue
        d = r.mide(ruta); limpio = re.sub(r'\[[^\]]*\] ?', '', txt)
        try: oido = r.transcribe(ruta)
        except Exception as e: oido = 'ERROR ' + str(e)
        igual = r.norm(oido) == r.norm(limpio); mal += not igual
        print(('ok  ' if igual else 'DIF ') + arch, d['dur'], d['vol'], d['pico'], '' if igual else '| ' + oido + ' | ' + limpio, flush=True)
    print('distintas o que faltan:', mal)


if __name__ == '__main__':
    a = sys.argv[1:]
    if a[:1] == ['--lista']:
        for arch, voz, txt in L: print(arch, '|', voz, '|', txt)
        print(len(L), 'archivos')
    elif a[:1] == ['--igualar']: igualar(a[1:])
    elif a[:1] == ['--revisa']: revisa(a[1:])
    else: genera(a)
