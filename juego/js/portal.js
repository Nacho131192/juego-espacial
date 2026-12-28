/* La Sombra del Leviatán: lo que cambia cuando el juego se publica en un portal (CrazyGames). En la web propia no hace nada.
   El portal pide que valga para mayores de 12 años (PEGI 12) y ahí las apuestas son un riesgo, aunque sean con dinero de mentira: los
   sucesos que apostaban pasan a ser retos de puntería, pulsos y carreras, con la misma suerte y casi las mismas cuentas.
   Lo demás (cuentas, voces, pantalla completa, reto sin tabla, empezar jugando) está en su sitio, detrás de PORTAL. Ver docs/crazygames.md */
if(PORTAL){(()=>{
 const suc=id=>EVENTOS.find(e=>e.id===id),pon=(id,k,o)=>Object.assign(suc(id).op[k],o);
 /* desafío de artilleros: hay premio, pero no se pone dinero */
 pon('artilleros',0,{t:'Aceptar el desafío (premio: 60 créditos)',si:null,ef:P=>Math.random()<.65?(dar(P,{cr:60}),moral(P,8),'¡Gana tu artillera! +60 créditos.'):(moral(P,-6),'Por un pelo. La tripulación vuelve refunfuñando.')});
 pon('artilleros',1,{t:'Rechazarlo'});
 /* la taberna: un pulso */
 suc('taberna').d='Un antro excavado en la roca. Música, historias y canciones de otros mundos.';
 pon('taberna',0,{t:'Echar un pulso al más grande (premio: 40 créditos)',si:null,ef:P=>{if(Math.random()<.48){dar(P,{cr:40});return'¡Ganas! El local entero corea tu nombre. +40 créditos.'}P.cap.vida=Math.max(1,P.cap.vida-4);return'Pierdes, y el brazo te lo recuerda: −4 de vida.'}});
 /* la nave Fortuna: de casino a feria */
 Object.assign(suc('nv_fortuna'),{t:'La feria de la Fortuna',d:'Una nave de feria llena de luces te abre sus puertas. La dueña regala los planos de su nave a quien gane su concurso de tiro… y hace trampas.'});
 pon('nv_fortuna',0,{t:'Participar en el concurso (50 créditos)',ef:P=>{dar(P,{cr:-50});return Math.random()<.5?'¡Todas las dianas! '+rebajaNave('fortuna'):'Las dianas se mueven solas. No ganas nada.'}});
 pon('nv_fortuna',2,{t:'Irse sin participar'});ESCENA_EV.nv_fortuna='cantina';
 ESCENAS.nave_fortuna.splice(0,2,{q:'duena',t:'Te la llevas, sí. Pero la feria siempre vuelve, cariño. Siempre.'},{q:'voz',t:'La rueda del casco sigue girando. Nadie sabe quién la mueve.'});
 {const f=SHIPS.find(s=>s.id==='fortuna');f.cls='Nave de feria';f.d='Una noria con motores. La suerte viaja a bordo… casi siempre.';f.rasgo={v:'La mitad de las veces, el botín de créditos sube un 30%.',c:'La otra mitad, baja un 15%.'}}
 /* Madre Okoro y su aprendiz: una carrera, no una partida de cartas */
 {const A=ARCOS.okoro,E=suc('arco_okoro'),[a,b]=A.ev.op;A.n='La revancha pendiente';
  A.cap[1].lin[1].t='Le enseñé todos los atajos. Y luego los usó contra mí: se quedó con mis rutas y con mi muelle.';
  A.cap[2].lin[0].t='Madre. Una carrera, tú y yo, como en los viejos tiempos. Tus rutas contra las mías.';
  E.t=A.ev.t='La revancha pendiente';E.d=A.ev.d='La dueña de la Fortuna te espera en la línea de salida. Madre Okoro se pone su mejor collar.';
  E.op[0].t=a.t='Correr la carrera (50 créditos en motores)';a.ef=P=>{dar(P,{cr:-50});if(Math.random()<.5){dar(P,{cr:150});return'Okoro cruza la meta con una sonrisa. La dueña no la pierde: sabe que habrá revancha. (+150 créditos)'}return'La dueña gana. Okoro se ríe por primera vez en años. «Por fin aprendiste».'};
  E.op[1].t=b.t='Dejarla con las ganas';b.r='Okoro apaga los motores a un palmo de la meta: iba a ganar. «Que se quede con la duda». La tripulación la adora.'}
 Object.assign(TIPOS.arena,{t:'COMBATES',d:'Combates con premio para quien aguante dos asaltos.'});
})()}
