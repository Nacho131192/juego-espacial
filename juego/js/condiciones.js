/* La Sombra del Leviatán: lo que se decide en la carta.
   - Dos rutas: de cada destino salen siempre dos como poco, salvo justo antes del jefe (dosRutas, la llama generarSector).
   - Pistas: dos columnas por delante se sabe si hay combate, tienda o suceso; el motor sigue dando el detalle.
   - Condiciones: uno de cada tres combates trae una. Se ve en la carta: más riesgo y más premio (n.cond). */

/* ---------- dos rutas ---------- */
function dosRutas(nodos,enl,ult){for(const a of nodos){if(a.col>=ult-1)continue;const sal=enl.filter(l=>l[0]===a.id&&!l[2]).map(l=>l[1]);if(sal.length!==1)continue;
 const b0=nodos[sal[0]],c=nodos.filter(n=>n.col===a.col+1&&n.id!==b0.id).sort((p,q)=>Math.abs(p.y-b0.y)-Math.abs(q.y-b0.y)||Math.abs(p.y-a.y)-Math.abs(q.y-a.y))[0];if(c)enl.push([a.id,c.id])}}

/* ---------- pistas ---------- */
const CAT_TIENDA=['estacion','negro','astillero','refugio','contrab'],CAT_COMBATE=['mercante','pecio','planeta','base','patrulla','arena','control','nido','colonia','cazadora'];
const catNodo=t=>t==='elite'?'elite':t==='jefe'?'jefe':CAT_TIENDA.includes(t)?'tienda':CAT_COMBATE.includes(t)?'combate':'suceso';
/* dibujos de 9 × 9, a mano: a color, b sombra */
const GLIFO={
 combate:['a.......a','.a.....a.','..a...a..','...a.a...','....a....','.b.a.a.b.','..b...b..','.b.b.b.b.','b...b...b'],
 tienda:['...aaa...','..a...a..','.aaaaaaa.','aaaaaaaaa','aa.aba.aa','aaaaabaaa','aa.aba.aa','aaaaaaaaa','.bbbbbbb.'],
 suceso:['....a....','....a....','...aba...','.a.aba.a.','aaaabaaaa','.a.aba.a.','...aba...','....a....','....a....'],
 elite:['..aaaaa..','.aaaaaaa.','aaaaaaaaa','a..aaa..a','a..aaa..a','aaaa.aaaa','.aaaaaaa.','..a.a.a..','..a.a.a..'],
 nada:['..aaaaa..','.aa...aa.','.aa...aa.','.....aa..','....aa...','....aa...','.........','....aa...','....aa...'],
 oscuras:['...aaaa..','..aaa....','.aaa.....','.aaa.....','.aaa.....','.aaaa...a','..aaaaaaa','...aaaaa.','.........'],
 llena:['aaaaaaaaa','ab.....ba','a.b...b.a','a..b.b..a','a...b...a','a..b.b..a','a.b...b.a','ab.....ba','aaaaaaaaa'],
 guardia:['.........','a...a...a','aa.aaa.aa','aaaaaaaaa','aaaaaaaaa','aabaabaaa','aaaaaaaaa','.........','aaaaaaaaa'],
 alerta:['....a....','...aaa...','...aba...','..aabaa..','..aabaa..','.aaabaaa.','.aaaaaaa.','aaaabaaaa','aaaaaaaaa'],
 iones:['.....aaa.','....aaa..','...aaa...','..aaaaaa.','....aaa..','...aaa...','..aaa....','..aa.....','..a......'],
 minado:['....a....','.a..a..a.','..aaaaa..','..abbaa..','aaabbaaaa','..aaaaa..','..aaaaa..','.a..a..a.','....a....'],
 polvorin:['.....bb..','....b....','..aaaaa..','.aaaaaaa.','.bbbbbbb.','.aaaaaaa.','.bbbbbbb.','.aaaaaaa.','..aaaaa..']};
const COL_CAT={combate:['#ff9a5c','#8a4a28'],tienda:['#5ce1ff','#1c5a70'],suceso:['#c79bff','#ffffff'],elite:['#ff6464','#7a2424'],nada:['#8a96b0','#4a5468']};
const GLF={};function sprGlifo(k,col,som){const id=k+col;if(GLF[id])return GLF[id];const[c,x]=cv2(9,9);GLIFO[k].forEach((f,j)=>[...f].forEach((q,i)=>{if(q==='.')return;x.fillStyle=q==='a'?col:som;x.fillRect(i,j,1,1)}));return GLF[id]=c}
/* destinos que se intuyen desde aquí: las dos columnas siguientes, sin contar lo que ya se conoce ni el jefe */
const pistasMapa=()=>{const M=P.mapa,cur=M.nodos[P.nodo];return M.nodos.filter(n=>n.tipo!=='jefe'&&!conocido(n)&&n.col>cur.col&&n.col<=cur.col+2)};
function dibujaRutasPista(g){const M=P.mapa;g.save();g.globalAlpha=.5;for(const l of M.enl){if(!vecinos(P.nodo).includes(l[0])||!rutaOk(l)||l[3])continue;const[ax,ay]=mapaPos(M.nodos[l[0]]),[bx,by]=mapaPos(M.nodos[l[1]]),n=Math.hypot(bx-ax,by-ay)/6|0;g.fillStyle=l[2]?'#5a4a7a':'#7a8492';for(let i=2;i<n-1;i++)g.fillRect(ax+(bx-ax)*i/n-.5,ay+(by-ay)*i/n-.5,1,1)}g.restore()}
function dibujaPistas(g,t){g.save();g.textAlign='center';g.font='5px Silkscreen';for(const n of pistasMapa()){const mk=ganchoSec('marcaNodo',n),k=mk&&mk.oculto?'nada':catNodo(n.tipo),[c,s]=COL_CAT[k],[x,y]=mapaPos(n);
  g.globalAlpha=.78;g.fillStyle='#0a0e14';g.beginPath();g.arc(x,y,9.5,0,6.283);g.fill();g.strokeStyle=c;g.lineWidth=.7;g.setLineDash([2,2]);g.beginPath();g.arc(x,y,9.5,0,6.283);g.stroke();g.setLineDash([]);g.drawImage(sprGlifo(k,c,s),x-4.5,y-4.5);
  g.globalAlpha=.85;const nom={combate:'COMBATE',tienda:'TIENDA',suceso:'SUCESO',elite:'LUGARTENIENTE',nada:'¿?'}[k];g.fillStyle='#000a';g.fillText(nom,x+.5,y+16.5);g.fillStyle=c;g.fillText(nom,x,y+16)}g.restore()}

/* ---------- condiciones ---------- */
/* d: qué cambia · p: qué ganas · ap(cfg, sector): lo aplica al combate */
const mulBot=(c,v)=>{c.mult=(c.mult||1)*v};
const CONDICIONES={
 oscuras:{n:'A oscuras',col:'#8ab4ff',modos:'AC',d:'Sin luz: solo ves lo que alumbra tu farol.',p:'+50% botín',ap:c=>{c.oscuridad=1;mulBot(c,1.5)}},
 llena:{n:'Bodega llena',col:'#f2c14e',modos:'ABC',d:'Un 30% más de enemigos.',p:'+60% botín',ap:c=>{c.mas=(c.mas||1)*1.3;c.cuota=(c.cuota||1)*.85;mulBot(c,1.6)}},
 guardia:{n:'Guardia de élite',col:'#ff9a5c',modos:'ABC',d:'Muchos más enemigos con corona.',p:'+8 piezas',ap:(c,s)=>{c.elites=.13;c.premio={piezas:6+2*s}}},
 alerta:{n:'En alerta',col:'#ff6464',modos:'ABC',d:'Los enemigos corren y pegan un 15% más.',p:'+50 créditos',ap:(c,s)=>{c.prisa=1.15;c.premio={cr:35+15*s}}},
 iones:{n:'Tormenta iónica',col:'#7fe3ff',modos:'B',d:'Tu escudo no carga en todo el combate.',p:'+70% botín',ap:c=>{c.sinEscudo=1;mulBot(c,1.7)}},
 minado:{n:'Campo minado',col:'#ff8a7a',modos:'B',d:'Hay minas a la deriva en cada oleada.',p:'+7 piezas',ap:(c,s)=>{c.minado=5+s;c.premio={piezas:5+2*s}}},
 polvorin:{n:'Polvorín',col:'#ffb35a',modos:'AC',d:'Bidones por todas partes. Para bien y para mal.',p:'+30% botín',ap:c=>{c.polvorin=5;mulBot(c,1.3)}}};
/* el premio, con las cifras de este sector */
const premioCond=k=>{const c={};CONDICIONES[k].ap(c,P.sector);return c.premio?'+'+Object.entries(c.premio).map(([q,v])=>v+' '+({cr:'créditos',piezas:'piezas'}[q])).join(', '):CONDICIONES[k].p};
const COND_TIPOS={mercante:'A',base:'A',pecio:'B',planeta:'C'};
function ponCondiciones(nodos,s){for(const n of nodos){const m=COND_TIPOS[n.tipo];if(!m||n.col<(s===1?2:1)||Math.random()>=.36)continue;const L=Object.keys(CONDICIONES).filter(k=>CONDICIONES[k].modos.includes(m)&&(k!=='iones'||P&&P.nave.up.escudo>0/* sin escudo sería un premio regalado */));n.cond=pick(L)}}
function aplicaCondicion(cfg,k){const c=CONDICIONES[k];if(!c||!c.modos.includes(cfg.modo)||cfg.jefe)return cfg;c.ap(cfg,cfg.sector);cfg.cond=k;return cfg}
/* marca en la carta, sobre el destino */
function dibujaCond(g,n,x,y,r,t){if(!n.cond||n.hecho)return;const c=CONDICIONES[n.cond];if(!c)return;const X=x+r*.72,Y=y-r*.72+Math.sin(t*2.4+n.id)*.6;g.save();g.translate(X,Y);g.fillStyle='#05070a';g.beginPath();g.arc(0,0,7.2,0,6.283);g.fill();g.fillStyle='#141a22';g.beginPath();g.arc(0,0,6.4,0,6.283);g.fill();g.strokeStyle=c.col;g.lineWidth=.8;g.beginPath();g.arc(0,0,6.4,0,6.283);g.stroke();g.drawImage(sprGlifo(n.cond,c.col,'#2a2018'),-3.6,-3.6,7.2,7.2);g.restore()}
const htmlCond=k=>{const c=CONDICIONES[k];return c?`<div class="cond" style="--cc:${c.col}">${im(big(sprGlifo(k,c.col,'#2a2018'),27),2.4)}<div class="col"><b>${c.n}</b><span>${c.d}</span><span class="ok">Premio: ${premioCond(k)}</span></div></div>`:''};
/* en el combate: minas del campo minado al empezar cada oleada */
function siembraMinas(){const n=C.cfg.minado||0;for(let i=0;i<n;i++){let x,y,q=0;do{x=40+Math.random()*(CW-80);y=40+Math.random()*(CH-80)}while(Math.hypot(x-C.pl.x,y-C.pl.y)<120&&q++<30);const e=spawnEn('mina',x,y);e.eterna=1}}

/* ---------- moral ---------- */
/* la moral alta o baja mueve un 10% el daño de cada tripulante */
const MORAL_ALTA=70,MORAL_BAJA=35;
const moralDano=c=>c.moral>=MORAL_ALTA?1.1:c.moral<MORAL_BAJA?.9:1;
