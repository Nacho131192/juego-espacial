#!/usr/bin/env python3
"""La Sombra del Leviatán: las 13 frases del tráiler. Una frase, un archivo, en seco y en mono.
Uso:  python3 herramientas/trailer/voces.py genera carpeta [tomas]     pide tomas nuevas al motor (cuesta dinero: menos de 0,01 $ cada una)
      python3 herramientas/trailer/voces.py mide carpeta               transcribe y mide cada toma, y la puntúa con las marcas del guion
      python3 herramientas/trailer/voces.py monta carpeta [destino]    con las tomas de ELEGIDAS: ajusta pausas y techo, y saca los WAV y el manifiesto
      python3 herramientas/trailer/voces.py revisa [destino]           comprueba los WAV: formato, techo, texto, picos y silencios
Motor: ElevenLabs v4 a través de Pollinations. Solo admite voz, texto con etiquetas, semilla y formato; ni estabilidad ni parecido ni estilo.
Las marcas del guion se escriben así:  *palabra* golpe de voz · / pausa corta (0,15-0,30 s) · // pausa larga (0,45-0,80 s) · < sube · > cae · = se queda plana
Con las claves del entorno conectadas no hace falta clave; si no, POLLINATIONS_API_KEY. Necesita ffmpeg (con rubberband) y numpy."""
import json,os,re,subprocess as sp,sys,time,unicodedata,urllib.error,urllib.request,uuid
from concurrent.futures import ThreadPoolExecutor
import numpy as np
API='https://gen.pollinations.ai/v1/audio/';MODELO='elevenlabs/eleven-v4';FR=32000
AQUI=os.path.dirname(os.path.abspath(__file__));DESTINO=AQUI+'/voces'
# reparto: los mismos actores que en las cinemáticas del juego. TONO, en Hz: cuanto más se aleja una toma del tono de su personaje, menos nota
VOZ={'OjoRojo':'james','Nera':'domi','Narrador':'daniel','Guardian':'callum'}
TONO={'OjoRojo':105,'Nera':195,'Narrador':102,'Guardian':100}
# número, quién, segundo del máster, techo en segundos, marcas, texto exacto para el motor, semilla de la toma buena
# Lo aprendido: [quickly] es la única etiqueta de ritmo que de verdad acorta (un 20-25 %); con «smile» o «sighing» mete risas y suspiros;
# «slow» se pasa del techo; una coma da una pausa corta y un punto o unos puntos suspensivos, una larga; una interrogación en medio la hace subir antes de la pausa,
# pero hay que escucharla: a veces deja de sonar a afirmación
GUION=[
 (1,'OjoRojo','0m02s',2.0,'¿Me *oyes*, < / *contramaestre*? >','[Castilian Spanish accent] [deep gravelly voice, low, cold contempt] ¿Me oyes... contramaestre?',1006),
 (2,'OjoRojo','0m05s',1.4,'Me has robado una *nave*… =','[Castilian Spanish accent] [deep gravelly voice, low, cold, flat] [quickly] Me has robado una nave...',1008),
 (3,'OjoRojo','0m06s',1.2,'…y *MI* carta. >','[anger slipping out, deep gravelly voice] [quickly] Y MI carta.',1003),
 (4,'OjoRojo','0m08s',2.8,'Te voy a *colgar* del *mástil* > // por las *dos* cosas. >','[low, menacing] [quickly] Te voy a colgar del mástil, por las dos cosas.',2004),
 (5,'Nera','0m11s',1.7,'Ven a *buscarla*, < / Ojo Rojo. >','[Castilian Spanish accent] [dry, mocking, unbothered] [quickly] Ven a buscarla, Ojo Rojo.',6002),
 (6,'Nera','0m13s',1.5,'El vacío es *muy* grande. >','[calm, low] [very quickly] El vacío es muy grande.',1002),
 (7,'Nera','0m32s',1.0,'*Tres* rutas. >','[quiet, to herself, mature woman] [quickly] Tres rutas.',1007),
 (8,'Nera','0m33s',2.0,'Y un *tesoro* < / al final de *todas*. >','[calm, low] [quickly] Y un tesoro... al final de todas.',2002),
 (9,'Narrador','0m36s',3.0,'Detrás de ellos, = / *siempre*, = / van los *balleneros*. >','[low, ominous] [quickly] Detrás de ellos, SIEMPRE, van los BALLENEROS.',2001),
 (10,'Narrador','0m40s',3.0,'Desde *entonces*, = / la colmena *entera* < está *despierta*. >','[low, tense, old deep warm narrator] [quickly] Desde entonces, la colmena entera está despierta.',1003),
 (11,'Narrador','0m44s',3.7,'Apunta al *corazón* del Velo, = // donde los cristales *hablan*. >','[hushed, mysterious] [quickly] Apunta al corazón del Velo... donde los cristales hablan.',2001),
 (12,'Narrador','0m48s',4.0,'Y canta tan *fuerte* = // que la oye *toda* la Frontera. >','[hushed, awed, old deep warm narrator] Y canta tan fuerte... que la oye toda la Frontera.',1003),
 (13,'Guardian','1m01s',1.6,'…*Otra*… // *vez*. >','[deep, tired] [quickly] Otra... vez.',1003)]
# la toma buena de cada frase y la de reserva (archivo dentro de la carpeta de tomas)
ELEGIDAS={1:('01_james_06','01_james_03'),2:('02_james_08','02_james_00'),3:('03_james_03','03_james_00'),4:('04_james_204','04_james_210'),5:('05_domi_612','05_domi_303'),6:('06_domi_112','06_domi_121'),7:('07_domi_07','07_domi_09'),8:('08_domi_212','08_domi_201'),9:('09_daniel_201','09_daniel_202'),10:('10_daniel_03','10_daniel_01'),11:('11_daniel_201','11_daniel_204'),12:('12_daniel_03','12_daniel_05'),13:('13_callum_123','13_callum_205')}
# qué frases lleva cada pieza; las que no salen aquí van sin una sola voz
PIEZAS={'master':range(1,14),'sin_textos':range(1,14),'teaser':range(1,6),'vertical':range(1,6),'A_9x16':range(1,5),'A_4x5':range(1,5),'A_1x1':range(1,5),'B_9x16':[],'B_4x5':[],'B_1x1':[],'bucle':[],'limpia':[]}
CORTA,LARGA,ESTIRA=(.15,.30),(.45,.80),.08
FRENA={3:.93}  # frases a las que les sobra hueco y se entienden mejor algo más lentas
nombre=lambda n,q,t:f'VO_{n:02d}_{q}_{t}'
def clave():
    c=os.environ.get('POLLINATIONS_API_KEY');return {'Authorization':'Bearer '+c} if c else {}
def pide(ruta,cuerpo,cab):
    r=urllib.request.Request(API+ruta,cuerpo,{**cab,**clave(),'User-Agent':'voces-trailer'})
    for i in range(5):
        try:return urllib.request.urlopen(r,timeout=180).read()
        except urllib.error.HTTPError as e:
            t=e.read()[:300].decode('utf8','replace')
            if e.code in(400,401,403,404,422) or i==4:raise RuntimeError(f'{e.code} {t}')
        except Exception:
            if i==4:raise
        time.sleep(4*(i+1))
def genera(car,n,solo=None):
    """n tomas por frase: la primera, con la semilla buena; las demás, con otras"""
    os.makedirs(car,exist_ok=True);T=[(f,i) for f in GUION if not solo or f[0] in solo for i in range(n)]
    def una(a):
        f,i=a;v=VOZ[f[1]];p=f'{car}/{f[0]:02d}_{v}_{f[6]+i}.wav'
        if os.path.exists(p):return 0
        d=pide('speech',json.dumps({'model':MODELO,'input':f[5],'voice':v,'response_format':'wav','seed':f[6]+i}).encode(),{'Content-Type':'application/json'});open(p,'wb').write(d);return len(f[5])
    with ThreadPoolExecutor(6) as ex:c=sum(ex.map(una,T))
    print(f'{len(T)} tomas, {c} caracteres nuevos, unos {c*8e-5:.2f} $')
def le(p,fr=FR):return np.frombuffer(sp.run(['ffmpeg','-v','error','-i',p,'-ac','1','-ar',str(fr),'-f','f32le','-'],capture_output=True).stdout,np.float32)
def transcribe(p):
    lim=uuid.uuid4().hex;c=b''.join(f'--{lim}\r\nContent-Disposition: form-data; name="{k}"\r\n\r\n{v}\r\n'.encode() for k,v in(('model','elevenlabs/scribe-v2'),('language','es'),('response_format','verbose_json'),('timestamp_granularities[]','word')))
    c+=f'--{lim}\r\nContent-Disposition: form-data; name="file"; filename="a.wav"\r\nContent-Type: audio/wav\r\n\r\n'.encode()+open(p,'rb').read()+f'\r\n--{lim}--\r\n'.encode()
    return json.loads(pide('transcriptions',c,{'Content-Type':'multipart/form-data; boundary='+lim}))
def plano(t):
    t=''.join(c for c in unicodedata.normalize('NFD',t.lower()) if unicodedata.category(c)!='Mn');return re.sub(r'[^a-z ]',' ',t).split()
def tono(x):
    """tono cada 10 ms (0 donde no hay voz)"""
    F=[]
    for i in range(0,max(0,len(x)-1600),320):
        w=x[i:i+1600]*np.hanning(1600);e=np.sqrt((w**2).mean())
        if e<.012:F.append(0);continue
        S=np.fft.rfft(w,4096);a=np.fft.irfft(abs(S)**2);k=np.argmax(a[80:520])+80
        while k//2>=80 and a[k//2]>.86*a[k]:k//=2
        F.append(FR/k if a[k]>.42*a[0] else 0)
    return np.array(F)
def sobres(x):return np.sqrt(np.convolve(x**2,np.ones(320)/320,'same')[::320]+1e-10)
def marcas(m):
    """de las marcas a: palabras (con golpe o sin él) y, tras qué palabra, qué pausa y qué cadencia"""
    P=[];Q={}
    for t in m.split():
        if t in('/','//','<','>','='):Q.setdefault(len(P)-1,{})['pausa' if '/' in t else 'cad']=t
        elif plano(t):P.append((plano(t)[0],'*' in t))
    return P,Q
def tramos(x,umbral=.05):
    """dónde hay voz, a 5 ms"""
    e=sobres(x);u=max(e)*umbral;v=e>u;return v
def mide(p,f):
    try:j=transcribe(p)
    except Exception as e:return{'p':p,'error':str(e)[:120]}
    T=[w for w in j['words'] if plano(w['word'])];W=[w for w in T if '[' not in w['word'] and ']' not in w['word']];P,Q=marcas(f[4]);d={'p':p,'oido':j['text'],'exacto':[plano(w['word'])[0] for w in W]==[q[0] for q in P] and not re.search('ris|laugh|m[uú]sica',' '.join(w['word'] for w in T if w not in W).lower())}
    if not d['exacto']:return d
    x=le(p);e=sobres(x);F=tono(x);v=np.where(e>max(e)*.045)[0]*.01;d['ini'],d['fin']=float(v[0]),float(v[-1]+.01)
    if T[0] is not W[0]:d['ini']=max(d['ini'],W[0]['start']-.05)  # un suspiro antes o después se queda fuera
    if T[-1] is not W[-1]:d['fin']=min(d['fin'],W[-1]['end']+.12)
    med=np.median(F[F>0]) if (F>0).any() else 1;d['tono']=round(float(med),1)
    # pausas de verdad: el silencio medido alrededor del hueco que marca la transcripción
    d['pausas']=[]
    for k,q in Q.items():
        if 'pausa' not in q:continue
        a,b=W[k]['end'],W[k+1]['start'];c=int((a+b)/2*100);u=max(e)*.05
        if e[min(c,len(e)-1)]>u:d['pausas'].append([a,b,0.,q['pausa']]);continue
        i=c
        while i>0 and e[i]<=u:i-=1
        k2=c
        while k2<len(e)-1 and e[k2]<=u:k2+=1
        d['pausas'].append([i*.01+.01,k2*.01,round((k2-i-1)*.01,2),q['pausa']])
    # golpe de voz: energía, tono y duración de las palabras marcadas frente a las demás con contenido
    r=[]
    for w,(t,g) in zip(W,P):
        a,b=int(w['start']*100),max(int(w['end']*100),int(w['start']*100)+3);fz=F[a:b];r.append((g,20*np.log10(e[a:b].max()+1e-9),12*np.log2(np.percentile(fz[fz>0],85)/med) if (fz>0).any() else 0,(b-a)/len(t)))
    si=[q for q in r if q[0]];no=[q for q in r if not q[0]];d['golpe']=round(float(np.mean([q[1] for q in si])-np.mean([q[1] for q in no])+.8*(np.mean([q[2] for q in si])-np.mean([q[2] for q in no]))),1) if no and si else 0.
    # cadencias: hacia dónde va el tono en los últimos 0,3 s de voz antes de cada marca, en semitonos
    d['cad']=[]
    for k,q in Q.items():
        if 'cad' not in q:continue
        a,b=int(W[k]['start']*100),int(W[k]['end']*100)+4;z=F[max(0,min(a,b-34)):b];z=12*np.log2(np.where(z>0,z,1e-3)/med);z=z[abs(z)<9]
        s=0. if len(z)<8 else float(np.median(z[len(z)//2:])-np.median(z[:len(z)//2]));bien=1 if q['cad']=='>' and s<-.4 or q['cad']=='<' and s>.4 or q['cad']=='=' and abs(s)<2 else .5 if abs(s)<1.2 else 0;d['cad'].append([q['cad'],round(s,1),bien])
    # lo que dura con las pausas llevadas a su sitio, y cuánto habría que estirar para no pasar del techo
    hab=d['fin']-d['ini']-sum(q[2] for q in d['pausas']);mn=sum((CORTA if q[3]=='/' else LARGA)[0] for q in d['pausas']);mx=sum((CORTA if q[3]=='/' else LARGA)[1] for q in d['pausas'])
    d['habla']=round(hab,2);d['tope']=f[3];d['libre']=round(f[3]-.04-hab-mn,2);d['estira']=round(max(0,1-(f[3]-.04-mn)/hab),3)
    return d
def puntua(D):
    """0 a 100. Lo que no dice el texto exacto o no cabe ni estirando un 8 %, fuera"""
    for d in D:
        med=TONO[next(q for q,v in VOZ.items() if GUION[int(os.path.basename(d['p'])[:2])-1][1]==q)]
        if not d.get('exacto') or d['estira']>ESTIRA:d['nota']=0;continue
        c=np.mean([q[2] for q in d['cad']]) if d['cad'] else .5;g=max(0,min(1,(d['golpe']+1)/6));t=max(0,1-abs(12*np.log2(d['tono']/med))/5);d['nota']=round(100*(.34*c+.26*g+.22*(1-d['estira']/ESTIRA)+.18*t),1)
def todo(car,solo=None):
    F={f[0]:f for f in GUION};L=sorted(p for p in os.listdir(car) if p.endswith('.wav') and (not solo or int(p[:2]) in solo));J=f'{car}/medidas.json';M=json.load(open(J)) if os.path.exists(J) else {}
    with ThreadPoolExecutor(8) as ex:
        for p,d in zip([q for q in L if q not in M or 'error' in M[q]],ex.map(lambda q:mide(f'{car}/{q}',F[int(q[:2])]),[q for q in L if q not in M or 'error' in M[q]])):M[p]=d
    for n in F:
        for v in {p.split('_')[1] for p in M if int(p[:2])==n}:puntua([d for p,d in M.items() if int(p[:2])==n and p.split('_')[1]==v])
    json.dump(M,open(J,'w'),ensure_ascii=False,indent=1);return M
def tabla(M):
    for n in sorted({p[:2] for p in M}):
        for v in sorted({p.split('_')[1] for p in M if p[:2]==n}):
            D=[(p,d) for p,d in M.items() if p[:2]==n and p.split('_')[1]==v];ok=[q for q in D if q[1].get('nota')]
            print(n,v.ljust(8),f'{len(ok)} válidas de {len(D)} (texto exacto {sum(bool(d.get("exacto")) for _,d in D)})')
            for p,d in sorted(ok,key=lambda q:-q[1]['nota'])[:3]:print('    ',p,'nota',d['nota'],'habla',d['habla'],'techo',d['tope'],'estira',f"{d['estira']*100:.0f}%",'pausas',[q[2] for q in d['pausas']],'golpe',d['golpe'],'cad',[q[0]+str(q[1]) for q in d['cad']],'tono',d['tono'])
            if not ok:print('     ',[(d.get('oido') if not d.get('exacto') else f"habla {d['habla']}") for _,d in D][:4])
def monta(car,des=DESTINO):
    """cada toma elegida: se recorta, se le llevan las pausas a su sitio, se estira lo justo si no cabe, y sale a 48 kHz y 24 bits"""
    F48=48000;os.makedirs(des,exist_ok=True);F={f[0]:f for f in GUION};MAN=[]
    ff=lambda *a,e=None:sp.run(['ffmpeg','-v','error','-y',*a],input=e,capture_output=True,check=True).stdout
    lee=lambda p,*fil:np.frombuffer(ff('-i',p,'-ac','1','-af',','.join([*fil,'aresample=48000:resampler=soxr:precision=28']) if fil else 'aresample=48000:resampler=soxr:precision=28','-f','f32le','-'),np.float32).astype(np.float64)
    def saca(x,p,*fil):ff('-f','f32le','-ar','48000','-ac','1','-i','-',*(('-filter_complex',fil[0]) if fil else ()),'-ac','1','-ar','48000','-c:a','pcm_s24le','-map_metadata','-1','-fflags','+bitexact',p,e=x.astype(np.float32).tobytes())
    for n,(buena,res) in ELEGIDAS.items():
        f=F[n];tope=f[3]
        for toma,suf in((buena,'DRY_M'),(res,'RESERVA_DRY_M')):
            p=f'{car}/{toma}.wav';d=mide(p,f);assert d.get('exacto'),(toma,d);x=lee(p,'highpass=f=55');Q=d['pausas'];mn=[(CORTA if q[3]=='/' else LARGA)[0] for q in Q];mx=[(CORTA if q[3]=='/' else LARGA)[1] for q in Q]
            # las pausas: la que traía, dentro de su margen; si no cabe, se recortan por igual hasta el mínimo; si aún no cabe, se estira la voz
            pa=[min(max(q[2],a+.03 if a>.3 else a),b) for q,a,b in zip(Q,mn,mx)];util=tope-.05;sob=d['habla']+sum(pa)-util
            if sob>0 and Q:
                hueco=sum(a-b for a,b in zip(pa,mn));k=min(1,sob/hueco) if hueco>0 else 0;pa=[a-(a-b)*k for a,b in zip(pa,mn)]
            vel=max(FRENA.get(n,1),d['habla']/(util-sum(pa)));assert vel<=1+ESTIRA+.02,(toma,vel)
            sobra=max(0,util-d['habla']/vel-sum(pa));pre=.012+min(.03,sobra/3);cortes=[];a=max(0,d['ini']-pre)  # un poco de aire delante, para no comerse el arranque
            for q in Q:cortes.append((a,q[0]+.03));a=q[1]-.012
            cola=min(.14,max(.02,sobra-pre+.012));cortes.append((a,d['fin']+cola*vel));Y=[]
            for j,(a,b) in enumerate(cortes):
                y=x[int(a*F48):int(b*F48)].copy();m=min(int(pre*F48*.6) if j==0 else 240,len(y)//4);y[:m]*=np.linspace(0,1,m);m=int(.03*F48) if j<len(cortes)-1 else int(min(.06,max(.035,cola))*F48);y[-m:]*=np.linspace(1,0,m)**1.5
                if abs(vel-1)>.002:y=np.frombuffer(ff('-f','f32le','-ar','48000','-ac','1','-i','-','-af',f'rubberband=tempo={vel:.5f}:formant=preserved:pitchq=quality:transients=smooth','-f','f32le','-',e=y.astype(np.float32).tobytes()),np.float32).astype(np.float64)
                Y.append(y)
                if j<len(cortes)-1:Y.append(np.zeros(max(0,int((pa[j]-.042/vel)*F48))))
            y=np.concatenate(Y)[:int(tope*F48)];e=np.array([np.sqrt((y[k:k+960]**2).mean()) for k in range(0,len(y)-960,960)]);act=np.sqrt((np.sort(e)[::-1][:max(1,int(len(e)*.6))]**2).mean());y*=min(10**(-20/20)/act,10**(-3/20)/abs(y).max())
            s=f'{des}/{nombre(n,f[1],f[2])}_{suf}.wav';saca(y,s);r=dict(archivo=os.path.basename(s),linea=n,personaje=f[1],voz=VOZ[f[1]],texto=re.sub(r'\s+',' ',re.sub(r'[*/<>=]','',f[4])).replace(' ,',',').strip(),dura=round(len(y)/F48,3),techo=tope,margen=round(tope-len(y)/F48,3),ritmo=f'{(vel-1)*100:+.1f} %',pausas=[round(q,2) for q in pa],toma=toma,tono=d['tono'])
            if suf=='DRY_M':r['piezas']=[k for k,v in PIEZAS.items() if n in v]
            MAN.append(r);print(r['archivo'].ljust(46),f"{r['dura']:.2f} de {tope} s",'ritmo',r['ritmo'],'pausas',r['pausas'])
            if suf!='DRY_M':continue
            if f[1]=='OjoRojo':saca(y,s.replace('DRY','RADIO'),'[0:a]volume=6dB,highpass=f=420,highpass=f=420,lowpass=f=3300,lowpass=f=3300,equalizer=f=1700:t=q:w=0.9:g=6,asoftclip=type=tanh:threshold=0.7,acompressor=threshold=-20dB:ratio=3:attack=4:release=120,volume=-1dB,alimiter=limit=0.7:level=disabled')
            # la piedra: baja una tercera mayor sin alargar la frase, una octava más por debajo y el eco de la sala, corto para que se entienda; solo la cola pasa del techo
            if f[1]=='Guardian':saca(np.concatenate([y,np.zeros(F48)]),s.replace('DRY','PIEDRA'),'[0:a]rubberband=pitch=0.84:formant=shifted:pitchq=quality,asplit=2[a][b];[b]rubberband=pitch=0.5:formant=shifted:pitchq=quality,volume=0.4[c];[a][c]amix=inputs=2:normalize=0,aecho=0.8:0.8:160|380|700:0.22|0.15|0.09,lowpass=f=5200,volume=3dB,alimiter=limit=0.7:level=disabled')
    json.dump({'formato':'WAV, 48 kHz, 24 bits, mono, sin música ni efectos','motor':MODELO+' (Pollinations)','piezas_sin_voz':[k for k,v in PIEZAS.items() if not len(v)],'archivos':MAN},open(des+'/manifiesto.json','w'),ensure_ascii=False,indent=1)
def revisa(des=DESTINO):
    F={f[0]:f for f in GUION};mal=0
    def una(q):
        p=f'{des}/{q}';n=int(q[3:5]);j=json.loads(sp.run(['ffprobe','-v','error','-show_streams','-of','json',p],capture_output=True).stdout)['streams'][0];x=le(p,48000);d=float(j['duration']);M=[]
        if (j['sample_rate'],j['channels'],j['codec_name'])!=('48000',1,'pcm_s24le'):M.append('formato')
        if 'PIEDRA' not in q and d>F[n][3]+1e-3:M.append(f'se pasa del techo: {d:.2f}')
        if abs(x).max()>.96:M.append('satura')
        if abs(x[:48]).max()>.02 or abs(x[-48:]).max()>.02:M.append('chasquido en un borde')
        o=[plano(w['word'])[0] for w in transcribe(p)['words'] if plano(w['word']) and '[' not in w['word']]
        if o!=[k[0] for k in marcas(F[n][4])[0]]:M.append('se oye «'+' '.join(o)+'»')
        return q,d,20*np.log10(abs(x).max()),20*np.log10(np.sqrt((x**2).mean())),M
    L=sorted(q for q in os.listdir(des) if q.endswith('.wav'))
    with ThreadPoolExecutor(8) as ex:
        for q,d,pk,r,M in ex.map(una,L):mal+=bool(M);print('MAL ' if M else 'bien',q.ljust(48),f'{d:.2f} s  pico {pk:.1f}  media {r:.1f} dB',' · '.join(M))
    print(f'{len(L)} archivos, {mal} con avisos');return mal
if __name__=='__main__':
    a=sys.argv[1:]
    if not a:print(__doc__)
    elif a[0]=='genera':genera(a[1],int(a[2]) if len(a)>2 else 1)
    elif a[0]=='mide':tabla(todo(a[1]))
    elif a[0]=='monta':monta(*a[1:3])
    elif a[0]=='revisa':sys.exit(1 if revisa(*a[1:2]) else 0)
