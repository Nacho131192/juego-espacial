#!/usr/bin/env python3
"""La Sombra del Leviatán: control de calidad de un vídeo del tráiler.
Uso:  python3 herramientas/trailer/revisar.py video.mp4 [guion.json]
  Destellos: criterio de la WCAG 2.3.1 y de la norma de radiodifusión (BT.1702), simplificado: no más de tres destellos por segundo
    en más de un cuarto de la imagen. Un destello son dos cambios opuestos de luz de al menos un 10 %, con la parte oscura por debajo de 0,8.
    Los rojos saturados se cuentan aparte.
  Sincronía: el salto de sonido más cercano a cada golpe de la partitura.
  Sonoridad (EBU R128), pico real, duración, tramos negros y ritmo de lectura de los subtítulos.
Necesita ffmpeg y numpy."""
import sys,json,subprocess as sp,re
import numpy as np
V=sys.argv[1];G=json.load(open(sys.argv[2])) if len(sys.argv)>2 else None;mal=0
inf=json.loads(sp.run(['ffprobe','-v','error','-show_streams','-show_format','-of','json',V],capture_output=True,text=True).stdout)
v=[s for s in inf['streams'] if s['codec_type']=='video'][0];fps=eval(v['r_frame_rate']);dur=float(inf['format']['duration'])
print(f"{V}\n  {v['width']}x{v['height']} · {fps:g} cps · {dur:.2f} s · {v['codec_name']} {v.get('profile')} {v['pix_fmt']} · {int(inf['format']['size'])/1e6:.1f} MB · {int(inf['format']['bit_rate'])/1e6:.1f} Mb/s")
AN=64;AL=max(2,round(AN*v['height']/v['width']/2)*2)
d=np.frombuffer(sp.run(['ffmpeg','-v','error','-i',V,'-vf',f'scale={AN}:{AL}:flags=area','-f','rawvideo','-pix_fmt','rgb24','-'],capture_output=True).stdout,np.uint8).reshape(-1,AL,AN,3)/255.
lin=np.where(d<=.04045,d/12.92,((d+.055)/1.055)**2.4);Y=lin@np.array([.2126,.7152,.0722]);R=lin[...,0]/(lin.sum(-1)+1e-6);ro=(R>=.8)&(lin[...,0]>.2)
def cuenta(X,umbral,oscuro=None):
    """instantes en que un cuarto de la imagen cambia de sentido con fuerza"""
    n=len(X);ext=X[0].copy();sen=np.zeros(X[0].shape,int);ult=np.full(X[0].shape,-10**6);E=[]
    for i in range(1,n):
        dif=X[i]-ext;up=(dif>=umbral)&((ext<oscuro) if oscuro else True);dn=(dif<=-umbral)&((X[i]<oscuro) if oscuro else True)
        cam=(up&(sen<=0))|(dn&(sen>=0));ult=np.where(cam,i,ult)
        ext=np.where((sen>0)&~dn,np.maximum(ext,X[i]),np.where((sen<0)&~up,np.minimum(ext,X[i]),ext));ext=np.where(cam,X[i],ext);sen=np.where(up&(sen<=0),1,np.where(dn&(sen>=0),-1,sen))
        f=(cam&(np.ones_like(cam))).mean();E.append(f)
    return np.array([0]+E)
def destellos(E):
    """cambios opuestos juntos (hasta 2 cuadros) que suman un cuarto de la imagen; dos cambios son un destello"""
    c=np.convolve(E,np.ones(3),'same');T=[];i=0
    while i<len(c):
        if c[i]>=.25:
            j=i
            while j<len(c) and c[j]>=.25:j+=1
            T.append((i+j)/2/fps);i=j+1
        else:i+=1
    peor=(0,0)
    for t in T:
        k=sum(1 for q in T if t<=q<t+1)
        if k/2>peor[0]:peor=(k/2,t)
    return peor,len(T)
for nom,X,u,o in(('luz',Y,.1,.8),('rojo',ro.astype(float),.5,None)):
    p,n=destellos(cuenta(X,u,o));ok=p[0]<=3;mal+=not ok;print(f"  destellos ({nom}): como mucho {p[0]:g} por segundo (en {p[1]:.1f} s) · {n} cambios · {'bien' if ok else 'MAL'}")
ne=(Y.mean((1,2))<.004);tr=[];i=0
while i<len(ne):
    if ne[i]:
        j=i
        while j<len(ne) and ne[j]:j+=1
        if (j-i)/fps>.3:tr.append((i/fps,j/fps))
        i=j
    i+=1
print('  negro:',', '.join(f'{a:.2f}-{b:.2f}' for a,b in tr) or 'no hay')
if any(s['codec_type']=='audio' for s in inf['streams']):
    s=sp.run(['ffmpeg','-hide_banner','-i',V,'-af','ebur128=peak=true','-f','null','-'],capture_output=True,text=True).stderr;s=s[s.rindex('Summary'):];I=float(re.search(r'I:\s+(-?[\d.]+)',s)[1]);P=float(re.search(r'Peak:\s+(-?[\d.]+)',s)[1]);L=float(re.search(r'LRA:\s+(-?[\d.]+)',s)[1]);ok=P<=-1;mal+=not ok
    print(f"  sonido: {I:.1f} LUFS · pico real {P:.1f} dBTP · margen {L:.1f} LU · {'bien' if ok else 'MAL'}")
    if G:
        a=np.frombuffer(sp.run(['ffmpeg','-v','error','-i',V,'-ac','1','-ar','48000','-f','f32le','-'],capture_output=True).stdout,np.float32);h=48;e=np.sqrt(np.convolve(a**2,np.ones(240)/240,'same')[::h]+1e-9);lg=20*np.log10(e);on=np.zeros_like(lg);on[8:]=lg[8:]-lg[:-8]
        cam=np.abs(np.diff(Y,axis=0)).mean((1,2));F=[]
        for t,k in sorted({(round(q['t'],3),q['k']) for q in G['S'] if q['k'] in('impacto','impactoG')}):
            i=int(t*1000);z=on[max(0,i-60):i+90]
            if len(z)<100 or z.max()<4:continue
            ds=(z.argmax()-min(i,60)-6)/1000;n=int(round(t*fps));w=cam[max(0,n-4):n+5];di=((w.argmax()-min(4,n)+1)/fps) if len(w) else 0;F.append((t,ds,di))
        x=np.array([f[1] for f in F]);y=np.array([f[2] for f in F])
        if F:print(f"  sincronía de {len(F)} golpes: sonido {np.median(x)*1000:+.0f} ms de mediana, el que más se va {max(x,key=abs)*1000:+.0f} ms; imagen {np.median(y)*1000:+.0f} ms")
if G and G.get('SUB'):
    p=max((len(t)/(b-a),t) for a,b,t,_ in G['SUB']);print(f"  subtítulos: {len(G['SUB'])} · el más rápido, {p[0]:.0f} caracteres por segundo («{p[1]}»)")
sys.exit(1 if mal else 0)
