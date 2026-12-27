/* La Sombra del Leviatán: andar. Vale para el capitán, su gente y los enemigos a pie.
   El paso avanza con lo que se anda, no con el reloj: igual a un lado que a otro, y quien no se mueve no marca el paso.
   Cada pie hace su ciclo (0 a 1): pisa delante, el suelo lo lleva hacia atrás, levanta el talón, pasa por el aire y vuelve a pisar. El otro va medio ciclo después.
   El cuerpo usa los mismos huesos que las demás poses (poses.js). */
/* Hay dos maneras: ANDA, la de quien va despacio (casi todos los enemigos), y CORRE, la de quien va deprisa (el capitán y los suyos cuando lo siguen).
   por: píxeles que se avanzan en un ciclo · z: zancada · al: lo que sube el pie · apoyo: parte del ciclo que pasa en el suelo (menos de la mitad es correr) ·
   talon, punta: giro del pie al despegar y al pisar · bote: sube y baja del cuerpo · tr, trV: inclinación y su vaivén · cab: la cabeza la compensa ·
   del, delM: braceo y dónde queda el brazo · hom: vaivén del arma · cola, colaV: cuánto se queda atrás el abrigo y cuánto ondea */
const ANDA={por:36,z:5.5,al:4.3,apoyo:.54,talon:.62,punta:-.34,bote:1.8,tr:6,trV:1.4,cab:-3,del:32,delM:3,hom:5,cola:1.2,colaV:.8},
 CORRE={por:42,z:7,al:6.2,apoyo:.38,talon:1.1,punta:-.36,bote:2.4,tr:13,trV:1.5,cab:-9,del:48,delM:-10,hom:7,cola:2.6,colaV:1.3};
/* cada manera tiene N_PASO fotogramas: del 0 al 7, andar; del 8 al 15, correr */
const N_PASO=8,DOSPI=6.2832,maneraT=i=>i<N_PASO?ANDA:CORRE,momentoT=i=>i%N_PASO/N_PASO;
/* un pie en el momento t de su ciclo: cuánto va adelante, cuánto sube y cuánto gira */
function pieT(S,t){t=((t%1)+1)%1;if(t<S.apoyo){const s=t/S.apoyo,q=limT((s-.62)/.38);return[S.z*(1-2*s),0,s<.16?S.punta*(1-s/.16):S.talon*q*q]}
 const s=(t-S.apoyo)/(1-S.apoyo),q=s*s*(3-2*s);return[S.z*(2*q-1),S.al*Math.pow(Math.sin(s*3.1416),.85),S.talon+(S.punta-S.talon)*q]}
/* el cuerpo está más bajo cuando la pierna carga: al pisar si anda, a mitad de apoyo si corre */
const cargaT=(S,t)=>Math.cos(2*DOSPI*(t-(S.apoyo<.5?S.apoyo/2:0))),boteT=(S,t)=>-S.bote*(1-cargaT(S,t))/2;
const claveT=p=>{const o=p[p.length-1];return o&&typeof o==='object'&&!Array.isArray(o)?[o.k||'',o.g||'']:['','']};
const cajaT=p=>{const t=p[0];if(t==='p'){let a=1e9,b=1e9,c=-1e9,d=-1e9;p[1].forEach((v,i)=>{if(i%2){b=Math.min(b,v);d=Math.max(d,v)}else{a=Math.min(a,v);c=Math.max(c,v)}});return[a,b,c,d]}return t==='l'?[Math.min(p[1],p[3]),Math.min(p[2],p[4]),Math.max(p[1],p[3]),Math.max(p[2],p[4])]:t==='r'?[p[1],p[2],p[1]+p[3],p[2]+p[4]]:[p[1]-p[3],p[2]-p[4],p[1]+p[3],p[2]+p[4]]};
/* mueve una pieza punto a punto; las que giran pasan a polígono */
function piezaT(p,f,gira){const q=[...p],t=q[0];if(t==='p'){const L=q[1],N=[];for(let i=0;i<L.length;i+=2)N.push(...f(L[i],L[i+1]));q[1]=N}else if(t==='l'){[q[1],q[2]]=f(p[1],p[2]);[q[3],q[4]]=f(p[3],p[4])}
 else if(t==='r'&&gira){const[x,y,w,h]=p.slice(1,5);return['p',[...f(x,y),...f(x+w,y),...f(x+w,y+h),...f(x,y+h)],...p.slice(5)]}else if(t==='r'){const cx=p[1]+p[3]/2,cy=p[2]+p[4]/2,[a,b]=f(cx,cy);q[1]+=a-cx;q[2]+=b-cy}else[q[1],q[2]]=f(p[1],p[2]);return q}
/* el personaje entero en el momento t. solo: 1, solo las piernas */
function andaT(S,P,t,e,solo){const LP=P.filter(esPierna).filter(p=>!/^forro/.test(claveT(p)[1])),C0=LP.map(cajaT);if(!LP.length)return P;
 const y0=Math.min(...C0.map(c=>c[1]))+.4*e,y1=Math.max(...C0.map(c=>c[3])),med=p=>{const c=cajaT(p);return(c[0]+c[2])/2},todas=(Math.min(...C0.map(c=>c[0]))+Math.max(...C0.map(c=>c[2])))/2;
 const cerca=p=>{const g=claveT(p)[1];return/^(pc|bc)/.test(g)||!/^(pl|bl)/.test(g)&&med(p)<todas},cen=L=>{const c=L.map(cajaT);return c.length?(Math.min(...c.map(q=>q[0]))+Math.max(...c.map(q=>q[2])))/2:todas};
 const x1=cen(LP.filter(cerca)),x2=cen(LP.filter(p=>!cerca(p))),/* las piernas se juntan hacia la cadera para que las dos zancadas abran igual */junta=limT((x2-x1)/2*.72,0,2.4*e),tob=y1-5.6*e,cana=y1-7.6*e,dy=boteT(S,t)*e;
 const pierna=p=>{const c=cerca(p),[dx,su,gi]=pieT(S,c?t:t+.5),X=c?x1:x2,b=cajaT(p),bota=/^b[cl]/.test(claveT(p)[1])||(b[1]+b[3])/2>cana,co=Math.cos(gi),si=Math.sin(gi),/* al girar, ni la puntera ni el tacón atraviesan el suelo */alza=(su+Math.max(0,5.6*co+(gi>0?4.4:4)*Math.abs(si)-5.6))*e,D=dx*e+(c?junta:-junta);
  return piezaT(p,(x,y)=>{if(bota){const u=x-X,v=y-tob;return[X+u*co-v*si+D,tob+u*si+v*co-alza]}const k=limT((y-y0)/(cana-y0));return[x+D*k+Math.sin(k*3.1416)*su*.32*e,y+dy*(1-k)-alza*k]},bota)};
 const ola=(S.cola+S.colaV*Math.sin(2*DOSPI*t+.7))*e,hem=(x,y)=>{const k=limT((y-y0-1.2*e)/(y1-y0-6*e));return[x-ola*k,y-S.cola*.3*k*e]};
 if(solo){const Q=P.filter(esPierna).map(p=>/^forro/.test(claveT(p)[1])?piezaT(p,(x,y)=>{const q=hem(x,y);return[q[0],q[1]+dy]}):pierna(p));Q.esc=P.esc;return Q}
 const c=Math.cos(t*DOSPI),B=huesosT(P),be=B?B.e:e,pose={tr:S.tr+S.trV*Math.cos(2*DOSPI*t),cab:S.cab-S.trV*.6*Math.cos(2*DOSPI*t),del:S.delM+S.del*c,hom:-S.hom*c,dy:dy/be},A=B?poseaT(P,pose,1):P.map(p=>piezaT(p,(x,y)=>[x,y+dy]));
 const Q=P.map((p,i)=>{const[k,g]=claveT(p);if(k==='piernas')return/^forro/.test(g)?piezaT(p,(x,y)=>{const q=hem(x,y);return[q[0],q[1]+dy]}):pierna(p);return k==='cabeza'||/^(brazo|mano)/.test(k)||EN_MANO.test(k)?A[i]:piezaT(A[i],hem)});Q.esc=P.esc;return Q}
/* un dibujo del paso, con margen para la zancada y para lo que se inclina */
function dibujaPasoT(F,i,solo){const m=[Math.ceil(9*F.e),Math.ceil(5*F.e),Math.ceil(3*F.e)],Q=T(andaT(maneraT(i),F.fn(0),momentoT(i),F.e,solo),m[0],m[1]);Q.esc=F.esc;const c=raster(F.w+2*m[0],F.h+m[1]+m[2],Q);c._m=m;return c}
/* en qué momento del paso va cada uno (_fa, 0 a 1) y si corre (_fc): lo que ha andado desde la última vez, entre lo que avanza en un ciclo. Hacia atrás de donde mira, los pies van al revés */
function pasoDe(o,dir,e){const t=C.t,dt=t-(o._ft??t);if(o._ft===undefined||dt<0){o._ft=t;o._fx=o.x;o._fy=o.y;o._fv=0;o._fa=0;o._fc=false;return false}
 if(dt>0){const dx=o.x-o._fx,dy=o.y-o._fy,d=Math.min(Math.hypot(dx,dy),dt*150),quieto=o._fv<8;o._fv+=((d/dt)-o._fv)*Math.min(1,dt*16);if(quieto&&o._fv>=8)o._fa=.1;/* el margen entre las dos cifras evita que cambie de manera a cada momento */o._fc=o._fv/e>(o._fc?44:54);o._fa+=(dx*dir<-.3*Math.abs(d)?-1:1)*d/((o._fc?CORRE:ANDA).por*e);o._fa=((o._fa%1)+1)%1;o._ft=t;o._fx=o.x;o._fy=o.y}
 return o._fv>=8}
