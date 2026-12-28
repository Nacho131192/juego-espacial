"""Monta los vídeos de muestra para CrazyGames: 16:9 (1920 × 1080) y 2:3 (1080 × 1620), sin sonido, de 15 a 20 segundos.
   Uso: python3 herramientas/crazygames/videos.py carpeta_de_tomas carpeta_de_portadas idea salida
   Antes: node herramientas/trailer/rodar.js carpeta_de_tomas --lista herramientas/crazygames/tomas.js --idioma en
   El primer cuadro es la portada, como piden. No acelera nada, no hay rótulos, ni fundidos a negro, ni cursor."""
import json,os,subprocess,sys
from concurrent.futures import ProcessPoolExecutor
from PIL import Image
TOM,POR,IDEA,SAL=sys.argv[1:5]
AQUI=os.path.dirname(os.path.abspath(__file__))
L=json.loads(subprocess.check_output(['node','-e',"console.log(JSON.stringify(require('./tomas.js').map(t=>({id:t.id,cam:t.cam,z:t.z}))))"],cwd=AQUI))
FORM={'horizontal':(1920,1080),'vertical':(1080,1620)}
QUIETA=.6  # segundos que se ve la portada
def camino(t,an,al,z):
    """esquina del encuadre en cada cuadro: sigue a la acción con calma y sin salirse"""
    S=json.load(open(f'{TOM}/{t["id"]}.json'))['sitio'];cx=cy=None;w,h=an/z,al/z;out=[];ult=None
    for q in S:
        q=q or ult or [320,180,-1,-1,0];ult=q;x,y=q[0]*3,q[1]*3
        if t['cam']=='dos' and q[2]>=0:x,y=(x+q[2]*6)/3,(y+q[3]*3)/2
        if cx is None:cx,cy=x,y
        cx+=(x-cx)*.055;cy+=(y-cy)*.055
        out.append((min(max(cx-w/2,0),1920-w),min(max(cy-h/2,0),1080-h),w,h))
    return out
def trozo(a):
    n,t,nom,(an,al)=a;z=t['z'] if nom=='horizontal' else max(1.5,t['z']);C=camino(t,an,al,z);d=f'{TOM}/{t["id"]}';F=sorted(os.listdir(d));f=f'{SAL}.{nom}.{n}.mp4'
    p=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s',f'{an}x{al}','-r','60','-i','-','-an','-c:v','libx264','-preset','medium','-crf','19','-maxrate','20M','-bufsize','30M','-pix_fmt','yuv420p','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709',f],stdin=subprocess.PIPE)
    for i,q in enumerate(F):
        im=Image.open(f'{d}/{q}').convert('RGB');x,y,w,h=C[min(i,len(C)-1)]
        # al doble, cada píxel son cuatro: el encuadre va a píxel entero y no hay que suavizar
        if z==2:x,y=round(x),round(y);im=im.crop((x,y,x+int(w),y+int(h))).resize((an,al),Image.NEAREST)
        else:im=im.resize((an,al),Image.LANCZOS,box=(x,y,x+w,y+h)) if z!=1 else im
        p.stdin.write(im.tobytes())
    p.stdin.close();assert p.wait()==0;return f
def trozo_portada(a):
    n,img,nom,(an,al)=a;f=f'{SAL}.{nom}.{n}.mp4'
    subprocess.check_call(['ffmpeg','-v','error','-y','-loop','1','-r','60','-t',str(QUIETA),'-i',img,'-vf',f'scale={an}:{al}:flags=lanczos,format=yuv420p','-an','-c:v','libx264','-preset','medium','-crf','17','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709',f]);return f
if __name__=='__main__':
    os.makedirs(os.path.dirname(os.path.abspath(SAL)),exist_ok=True);T=[(i+1,t,nom,m) for nom,m in FORM.items() for i,t in enumerate(L)]
    with ProcessPoolExecutor(4) as E:list(E.map(trozo,T));list(E.map(trozo_portada,[(0,f'{POR}/{IDEA}-{n}.png',n,m) for n,m in FORM.items()]))
    for nom in FORM:
        F=[f'{SAL}.{nom}.{i}.mp4' for i in range(len(L)+1)];l=f'{SAL}.{nom}.txt';open(l,'w').write(''.join(f"file '{os.path.abspath(f)}'\n" for f in F));o=f'{SAL}-{nom}.mp4'
        subprocess.check_call(['ffmpeg','-v','error','-y','-f','concat','-safe','0','-i',l,'-c','copy','-movflags','+faststart',o])
        for f in F+[l]:os.remove(f)
        d=float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',o]));mb=os.path.getsize(o)/1048576
        assert 15<=d<=20 and mb<=50,(o,d,mb);print(f'{o}: {d:.1f} s, {mb:.1f} MB')
