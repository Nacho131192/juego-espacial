/* Laboratorio de estilos de combate · marcadores.
   Tres maneras de enseñar lo mismo: vida, nivel, oleada, tiempo, bajas, botín, tripulación y habilidad.
   Cada uno se monta una vez y luego solo cambia números y anchos. */
const MARC={
 /* A · consola de puente: la chapa, los biseles y el fósforo de los menús nuevos */
 A:()=>`<div class="mA k">
  <div class="yo chapa"><div class="foto bisel"><i data-h="cap" data-w="6.4"></i></div><div class="datos">
    <div class="fila"><span class="lbl">Vida</span><b class="jt" data-t="vida"></b></div><div class="cinta v"><i data-w="vida"></i></div>
    <div class="fila"><span class="lbl" data-t="nivel"></span></div><div class="cinta n"><i data-w="nivel"></i></div></div></div>
  <div class="centro chapa"><span class="lbl" data-t="ola"></span><b class="jt fo" data-t="tiempo"></b><div class="cinta c"><i data-w="bajas"></i><span data-t="bajas"></span></div></div>
  <div class="botin" data-g="botin"></div>
  <div class="gente" data-g="gente"></div>
  <div class="hab chapa" data-c="hab"><span class="rel"></span><span class="jt" data-t="hab"></span></div></div>`,
 /* B · casi nada: líneas de luz sobre la escena; lo que no cambia se apaga */
 B:()=>`<div class="mB">
  <div class="yo"><i data-h="cap" data-w="5.4"></i><div><b data-t="vidaN"></b><div class="hilo v"><i data-w="vida"></i></div><div class="hilo n"><i data-w="nivel"></i></div></div></div>
  <div class="centro"><b data-t="tiempo"></b><span data-t="olaC"></span><div class="hilo c"><i data-w="bajas"></i></div></div>
  <div class="botin" data-g="botin"></div>
  <div class="gente" data-g="gente"></div>
  <div class="hab" data-c="hab"><span class="rel"></span></div></div>`,
 /* C · viñeta: paneles torcidos, tinta gruesa y el retrato saliéndose del marco */
 C:()=>`<div class="mC">
  <div class="yo"><div class="foto"><i data-h="cap" data-w="10.4"></i></div><div class="barra v"><i data-w="vida"></i><b data-t="vida"></b></div><div class="barra n"><i data-w="nivel"></i></div><span class="niv" data-t="niv"></span></div>
  <div class="centro"><b data-t="tiempo"></b><span data-t="ola"></span></div><div class="bajas"><i data-w="bajas"></i><span data-t="bajas"></span></div>
  <div class="botin" data-g="botin"></div>
  <div class="gente" data-g="gente"></div>
  <div class="hab" data-c="hab"><span class="rel"></span><b data-t="hab"></b></div></div>`};
const CARAS={};const cara=k=>{const c=CARAS[k]||(CARAS[k]=k==='cap'?RETR.cap():RETR.trip(k)),n=document.createElement('canvas'),w=Math.ceil(c.width*c._r),h=Math.ceil(c.height*c._r);n.width=w;n.height=h;const x=n.getContext('2d');x.imageSmoothingEnabled=false;x.drawImage(c,0,0,w,h);return n};
let hudEst=null;
function ponMarcador(est){hudEst=est;const caja=document.getElementById('marc');if(est==='0'){UI.hidden=false;caja.innerHTML='';hudCombate(true);document.getElementById('consejo')?.remove();return}
 UI.hidden=!COMPARA;caja.innerHTML=MARC[est]();caja.querySelectorAll('[data-h]').forEach(e=>{const c=cara(e.dataset.h);c.style.width=e.dataset.w+'cqw';e.replaceWith(c)});actMarcador()}
function actMarcador(){if(!C)return;const caja=document.getElementById('marc'),p=C.pl;if(!UI.hidden)hudCombate(false);if(hudEst==='0'||!caja.firstChild)return;
 const xp=(C.t*.021+.34)%1,D={vida:Math.ceil(p.hp)+' / '+Math.round(p.max),vidaN:Math.ceil(p.hp),nivel:'Nivel '+P.cap.nivel,niv:'NV '+P.cap.nivel,ola:'Oleada '+C.ola+' de 3',olaC:'Oleada '+C.ola+' / 3',tiempo:Math.max(0,Math.ceil(C.timer)),bajas:'Bajas '+C.bajasOla+' / 60',hab:HAB[p.habK].n},w={vida:p.hp/p.max,nivel:xp,bajas:Math.min(1,C.bajasOla/60)};
 caja.querySelectorAll('[data-t]').forEach(e=>{const v=String(D[e.dataset.t]);if(e.textContent!==v)e.textContent=v});caja.querySelectorAll('i[data-w]').forEach(e=>e.style.width=lim(w[e.dataset.w])*100+'%');
 const c=lim(1-p.hab/p.habMax);caja.querySelectorAll('[data-c]').forEach(e=>{e.style.setProperty('--c',c);e.classList.toggle('lista',c>=1)});caja.firstChild.classList.toggle('peligro',p.hp/p.max<.5);
 const b=caja.querySelector('[data-g=botin]'),hb=Object.keys(C.botin).filter(k=>C.botin[k]).map(k=>`<span style="--k:${RCOL[k]}"><em>${RNOM[k].toLowerCase()}</em><b>${C.botin[k]}</b></span>`).join('');if(b.dataset.h!==hb){b.dataset.h=hb;b.innerHTML=hb}
 const g=caja.querySelector('[data-g=gente]');if(!g.children.length)for(const a of C.al){const d=document.createElement('div');d.style.setProperty('--k',ROLES[a.rol].col);const f=cara(a.c.id);d.append(f);d.insertAdjacentHTML('beforeend',`<span>${a.c.n.split(' ')[0]}</span><u><i></i></u>`);g.append(d)}
 [...g.children].forEach((d,i)=>{const a=C.al[i];if(a)d.querySelector('i').style.width=lim(a.hp/a.max)*100+'%'})}
