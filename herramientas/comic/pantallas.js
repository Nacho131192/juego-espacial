/* Propuestas de menús en cómic · las doce pantallas. Todo el texto y los números son los de una partida real. */
const REC_=[['cr','Créditos',2480,'#ffd23f'],['chatarra','Chatarra',312,'#c9d6e0'],['piezas','Piezas',86,'#4fd0f0'],['mineral','Mineral',44,'#b07bff'],['artefactos','Artefactos',3,'#4be08a'],['combustible','Combustible',12,'#ff9a3c'],['raciones','Raciones',28,'#9adf7a']];
const TIENDA=[['arco','Arco voltaico I','Un rayo que salta a 3 enemigos cercanos.',75,0],['puls','Cañón de pulsos I','Onda expansiva a tu alrededor que daña y empuja.',80,0],['lati','Látigo de plasma I','Un latigazo largo y estrecho que golpea a todo lo que alcanza en línea.',61,0],['colm','Colmillo de vampiro','Cada baja te cura 1.',71,1],['relo','Reloj de bolsillo','La habilidad activa recarga un 30 % más rápido.',52,1],['loro','Loro mecánico','Una mascota que picotea al enemigo más cercano.',66,1]];
const PESTE=['Mercado','Suministros','Contratar','Contratos','Vender'],PESTN=['Nave','Hangar','Tripulación','Capitán'];
const EXTER=[['Cañón de proa',2,3],['Torretas laterales',2,2],['Motor',2,3],['Escudo deflector',2,3],['Blindaje de casco',1,2],['Garfio de abordaje',1,1]];
const CAPAC=[['Camarotes','10/7'],['Abordaje','3 contigo'],['Hangar','2/2'],['Armería','4/4']];
const DICE_MARGA='A ti te hago precio: los mercantes hablan bien de ti.';
const art=(f,w='100%',c='')=>`<i data-art="${f}" data-w="${w}" data-c="${c}"></i>`,icnH=(k,w)=>art(`icnC('${k}')`,w,'ic');
const letras=t=>[...t].map(l=>`<span>${l}</span>`).join('');
const niv=(a,b)=>`<em class="niv">${Array.from({length:b},(_,i)=>`<i${i<a?' class="on"':''}></i>`).join('')}</em>`;
const recur=cls=>`<div class="rec ${cls||''}"><strong>Sector I · Cinturón de Kessa</strong>${REC_.map(([,n,v,c])=>`<span style="--k:${c}"><b>${v}</b><i>${n}</i></span>`).join('')}<span class="vit" style="--k:#4fd0f0"><b>85/100</b><i>Casco</i></span><span class="vit" style="--k:#7ee0a0"><b>31/39</b><i>Vida</i></span></div>`;
const pest=(L,on=0,n)=>`<nav class="pest">${L.map((t,i)=>`<button${i===on?' class="on"':''}>${t}${n&&n[i]?`<sup>${n[i]}</sup>`:''}</button>`).join('')}</nav>`;
const salasH=(clase,fn)=>Object.entries(PLANO_SITIOS).map(([k,[x,y]],i)=>`<button class="${clase}${k==='camarotes'?' on':''}" style="left:${(x+3)/214*100}%;top:${(y+2)/112*100}%;width:${44/214*100}%;height:${30/112*100}%">${fn(NOMSALA[k][0]+NOMSALA[k].slice(1).toLowerCase(),i,k)}</button>`).join('');

const PANTALLAS={
/* ---------- A · página de tebeo ---------- */
A:{
titulo:()=>`<div class="pA tit"><div class="lam">${art('PORT.A()')}</div>
 <div class="masthead"><div class="sello"><b>Núm. 15</b><span>Sector I</span></div><h1 class="logo"><small>La sombra del</small><span class="big">${letras('LEVIATÁN')}</span></h1></div>
 <div class="abajo"><div class="hojaS vi"><span class="cart">Hoja de servicio</span><p><i>Renombre</i><b>1445</b></p><p><i>Partidas</i><b>14</b></p><p><i>Victorias</i><b>4</b></p></div>
  <div class="menu"><button class="bt pri">Continuar<small>Sector 1</small></button><button class="bt">Nueva partida</button><button class="bt peq">Legado</button><button class="bt peq">Bitácora</button><button class="bt peq">Cómo se juega</button><button class="bt peq">Opciones</button></div>
  <div class="hojaS vi cta"><span class="cart az">Cuenta</span><p>Sin sesión: se guarda solo en este dispositivo.</p><button class="bt peq">Entrar o registrarse</button></div></div></div>`,
mapa:()=>`<div class="pA map">${recur()}<div class="vi carta">${art('MAPA.A()')}<span class="cart">Carta del sector</span>
  <span class="lugar" style="left:29%;top:76%">Planeta</span><span class="lugar" style="left:29%;top:24%">Señal desconocida</span><span class="duda">¿?</span>
  <div class="acoso vi">${art('ojoC()','9.4cqw')}<div class="medio"><b>60 %</b><i style="width:60%"></i></div></div><div class="globo acosoG">¡Ya casi te tengo, contramaestre!</div></div>
 <div class="vi sect"><div class="splash">${art('SPLASH()')}</div><span class="cart">Sector 1 de 3</span><h2>Cinturón de Kessa</h2></div>
 <div class="vi texto"><p>Rocas, chatarreros y la banda de Ojo Rojo.</p><p class="nota">Elige un destino de la carta para ver qué hay y cuánto cuesta el salto.</p><button class="bt pri">Visitar la estación</button></div>
 <div class="pie"><button class="bt">Tu nave<sup>16</sup></button><div class="cart diario"><b>Diario</b> Sin novedades.</div><button class="bt">Menú</button></div></div>`,
estacion:()=>`<div class="pA est">${recur()}<div class="vi marga">${art('TALLER.A()')}<span class="cart">Taller de Marga</span><div class="globo">${DICE_MARGA}</div><span class="cart az quien">Marga Tuercas, mecánica del Cinturón</span></div>
 <div class="lado"><div class="fila">${pest(PESTE)}<button class="bt pri zar">Zarpar</button></div><div class="puestos">${TIENDA.map(([k,n,d,p,ok],i)=>`<article class="vi pu${ok?'':' no'}"><div class="ray r${i}">${icnH(k,'6.6cqw')}</div><h3>${n}</h3><p>${d}</p><button class="precio"${ok?'':' disabled'}><b>${p}</b></button>${ok?'':'<span class="nohay">Sin hueco</span>'}</article>`).join('')}</div>
 <div class="cart pienota">Armas: 4 de 4 huecos. Si compras un arma que ya tienes con el hueco lleno, se fusionan y suben de rango.</div></div></div>`,
nave:()=>`<div class="pA nav">${recur()}<div class="fila">${pest(PESTN,0,[6,0,10])}<button class="bt pri zar">Volver</button></div>
 <div class="vi mula"><div class="ray r1">${art('naveC(0,4)','15cqw')}</div><span class="cart">Mula</span><div class="barra"><i style="width:85%"></i><b>Casco 85/100</b></div><button class="bt peq">Reparar con chatarra</button></div>
 <div class="vi capac">${CAPAC.map(([a,b])=>`<p><i>${a}</i><b>${b}</b></p>`).join('')}</div>
 <div class="vi capi"><div class="ray r3">${art('retC()','7.6cqw')}</div><h3>Zhe la Silente</h3><small>Capitana, nivel 2</small></div>
 <div class="vi corte"><div class="plano">${art("planoC('A')")}${salasH('sala',n=>`<span>${n}</span>`)}</div><span class="cart">Pulsa una sala</span></div>
 <div class="vi sala1"><div class="ray r2">${art("muebleC('camarotes',3,TIN)",'11cqw')}</div><h3>Camarotes</h3>${niv(3,3)}<p>7 tripulantes</p><span class="cart az">Al máximo</span></div>
 <div class="exter">${EXTER.map(([n,a,b])=>`<button class="vi ex">${n}${niv(a,b)}</button>`).join('')}</div></div>`},
/* ---------- B · tinta negra ---------- */
B:{
titulo:()=>`<div class="pB tit"><div class="fondo">${art('PORT.B()')}</div><h1><small>La sombra del</small><b>Leviatán</b></h1>
 <nav class="menuB"><button class="on">Continuar<em>Sector 1</em></button><button>Nueva partida</button><button>Legado</button><button>Bitácora</button><button>Cómo se juega</button><button>Opciones</button></nav>
 <div class="linea"><span><b>1445</b> renombre</span><span><b>14</b> partidas</span><span><b>4</b> victorias</span><button>Entrar o registrarse</button></div></div>`,
mapa:()=>`<div class="pB map"><div class="fondo">${art('MAPA.B()')}</div>${recur()}
 <span class="lugar sel" style="left:35.5%;top:73%">Planeta</span><span class="lugar" style="left:35.5%;top:22%">Señal desconocida</span>
 <div class="losa"><small>Sector 1 de 3</small><h2>Cinturón<br>de Kessa</h2><p>Rocas, chatarreros y la banda de Ojo Rojo.</p><button class="on">Visitar la estación</button></div>
 <div class="acoso"><b>60</b><span>Ojo Rojo<br>te persigue</span></div><nav class="pieB"><button>Tu nave<sup>16</sup></button><button>Diario</button><button>Menú</button></nav></div>`,
estacion:()=>`<div class="pB est"><div class="marga">${art('TALLER.B()','auto','alto')}</div>${recur()}<h2 class="grande">Taller<br>de Marga</h2><p class="dice">${DICE_MARGA}</p>
 <div class="ladoB">${pest(PESTE)}<div class="lista">${TIENDA.map(([k,n,d,p,ok],i)=>`<button class="${i===3?'on':''}${ok?'':' no'}"><span class="ico">${icnH(k,'4.6cqw')}</span><span class="tx"><b>${n}</b><small>${ok?d:'Sin hueco en la armería'}</small></span><em>${p}</em></button>`).join('')}</div></div><button class="on zar">Zarpar</button></div>`,
nave:()=>`<div class="pB nav">${recur()}<div class="corteB"></div><h2 class="grande">Mula</h2><div class="plano">${art("planoC('B')")}${salasH('sala',n=>`<span>${n}</span>`)}</div>${pest(PESTN,0,[6,0,10])}<button class="on zar">Volver</button>
 <div class="cascoB"><b>85</b><span>de 100<br>de casco</span><button>Reparar con chatarra</button></div>
 <div class="losa"><small>Sala interior</small><h3>Camarotes</h3>${niv(3,3)}<p>7 tripulantes. Al máximo.</p></div>
 <div class="exB">${EXTER.map(([n,a,b])=>`<button>${n}${niv(a,b)}</button>`).join('')}</div>
 <div class="capB">${art('retC()','8cqw')}<p><b>Zhe la Silente</b><small>Capitana, nivel 2</small></p></div></div>`},
/* ---------- C · cartel de piratas ---------- */
C:{
titulo:()=>`<div class="pC tit"><div class="fondo">${art('PORT.C()')}</div><div class="marcoC"></div><h1><small>La sombra del</small><b>Leviatán</b><span class="filete">Sector I · Cinturón de Kessa</span></h1>
 <nav class="menuC"><button class="on">Continuar</button><button>Nueva partida</button><button>Legado</button><button>Bitácora</button><button>Cómo se juega</button><button>Opciones</button></nav>
 <div class="hojaC"><span>Renombre <b>1445</b></span><span>Partidas <b>14</b></span><span>Victorias <b>4</b></span></div><button class="lacre">Entrar</button></div>`,
mapa:()=>`<div class="pC map"><div class="fondo">${art('MAPA.C()')}</div>${recur()}<span class="hic">Aquí hay leviatanes</span>
 <span class="lugar der" style="left:35.2%;top:74.2%">Planeta</span><span class="lugar" style="left:29%;top:33.6%">Señal desconocida</span><span class="lugar jefe" style="left:62.5%;top:50.5%">Ojo Rojo</span>
 <div class="papel nota1"><small>Sector 1 de 3</small><h2>Cinturón de Kessa</h2><p>Rocas, chatarreros y la banda de Ojo Rojo.</p><p class="t2">Elige un destino de la carta para ver qué hay y cuánto cuesta el salto.</p><div class="acosoC"><span>Ojo Rojo te persigue</span><i><u style="width:60%"></u></i><b>60 %</b></div><button class="on">Visitar la estación</button></div>
 <div class="pieC"><button>Tu nave<sup>16</sup></button><span class="diarioC"><b>Diario</b> Sin novedades.</span><button>Menú</button></div></div>`,
estacion:()=>`<div class="pC est"><div class="fondo">${art('PAPEL()')}</div>${recur()}<div class="cartelM"><h2>Taller de Marga</h2>${art('TALLER.C()')}<p>«${DICE_MARGA}»</p></div>
 <div class="ladoC"><div class="fila">${pest(PESTE)}<button class="on zar">Zarpar</button></div><div class="bandos">${TIENDA.map(([k,n,d,p,ok],i)=>`<article class="papel b${i}${ok?'':' no'}"><u></u><div class="gra">${art(`icnD('${k}')`,'7cqw')}</div><h3>${n}</h3><p>${d}</p><button${ok?'':' disabled'}><b>${p}</b> créditos</button></article>`).join('')}</div></div></div>`,
nave:()=>`<div class="pC nav"><div class="fondo">${art('PAPEL()')}</div>${recur()}<div class="fila">${pest(PESTN,0,[6,0,10])}<button class="on zar">Volver</button></div>
 <div class="grabC"><h2>Corte de la nave «Mula»</h2><div class="plano">${art("planoC('C')")}${salasH('sala',(n,i)=>`<b>${'ABCDEFG'[i]}</b>`)}</div><ol>${Object.keys(PLANO_SITIOS).map((k,i)=>`<li${k==='camarotes'?' class="on"':''}><b>${'ABCDEFG'[i]}</b> ${NOMSALA[k][0]+NOMSALA[k].slice(1).toLowerCase()}</li>`).join('')}</ol></div>
 <div class="papel fichaC"><small>Sala A</small><h3>Camarotes</h3>${art('icoSalaD()','13cqw')}${niv(3,3)}<p>7 tripulantes. Al máximo.</p></div>
 <div class="papel cascoC"><h3>Casco 85/100</h3><i class="rega"><u style="width:85%"></u></i><button>Reparar con chatarra</button></div>
 <div class="extC">${EXTER.map(([n,a,b])=>`<button>${n}${niv(a,b)}</button>`).join('')}</div></div>`}};
/* piezas sueltas que piden las pantallas */
const ojoC=()=>entintado('ojoC',()=>RETR.ojo(),4),retC=()=>entintado('retC',()=>RETR.cap(),4),icnD=k=>SPC['d'+k]||(SPC['d'+k]=contorno(duotono(icnC(k),undefined,undefined,undefined,.1),[['#2a1a1c',2]])),icoSalaD=()=>SPC.salaD||(SPC.salaD=contorno(duotono(raster(44,30,salaArte('camarotes',3)),undefined,undefined,undefined,.12),[['#2a1a1c',2]]));
const PAPEL=()=>SPC.papel||(SPC.papel=lamina(640,360,['#ecd9ac','#dcc48e'],g=>papel(g,640,360,3)));
const SPLASH=()=>SPC.splash||(SPC.splash=lamina(190,120,[TIN,'#1d1746','#2c2170','#4a35a8','#7a2a4a','#c8443a','#f08a3c','#ffc46a','#4a2438','#a85a3a','#e8a05a','#ffffff'],g=>{g.fillStyle='#2c2170';g.fillRect(0,0,190,120);puntos(g,0,0,190,120,8,'#4a35a8',(x,y)=>(x/190-y/160)*1.1+.2);cielo(g,190,120,'#ffffff',26,4);planeta(g,138,44,62,['#7a2a4a','#c8443a','#f08a3c','#ffc46a'],2.8,-2.2);for(const[x,y,r,s]of[[34,96,22,1],[70,106,13,2],[96,92,8,3],[12,70,9,4],[150,108,16,5],[118,110,6,6],[56,74,6,7]])rocaI(g,x,y,r,['#4a2438','#a85a3a','#e8a05a'],2.4,s+90)}));
