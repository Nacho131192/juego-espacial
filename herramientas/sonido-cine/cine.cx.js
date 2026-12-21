/* Sonido de las películas (cinemáticas A2 a F5): ambientes por lugar y efectos por momento.
   Se hace con chirp: node <skill chirp>/bin/chirp.js build herramientas/sonido-cine/cine.cx.js --mono
   Para oírlos: chirp serve herramientas/sonido-cine/cine.cx.js
   Los ambientes (amb_*) son bucles sin costura; los efectos (fx_*) suenan una vez. */

/* azar con semilla, para que cada compilación salga igual */
let _s = 12345
const rnd = () => ((_s = (_s * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff)
const semilla = n => { _s = n }

/* ===================== AMBIENTES (bucles de 12 s) ===================== */
const L = 12

/* El puente del carguero: zumbido del motor, aire de ventilación y algún pitido de consola */
semilla(1)
sfx("amb_puente", { dur: L, loop: true, vol: 0.42, fx: [reverb({ size: 0.3, mix: 0.12 })] },
  tone({ wave: "saw", freq: 55, dur: L + 0.5, env: [0, 0, 1, 0], vol: 0.12, filter: { type: "lp", cutoff: 180 }, tremolo: { rate: 0.5, depth: 0.15 } }),
  tone({ wave: "sine", freq: 110, dur: L + 0.5, env: [0, 0, 1, 0], vol: 0.07, tremolo: { rate: 0.33, depth: 0.3 } }),
  noise({ color: "pink", dur: L + 0.5, env: [0, 0, 1, 0], vol: 0.1, filter: { type: "bp", cutoff: 700, q: 0.6 }, tremolo: { rate: 0.17, depth: 0.3 } }),
  [1.3, 4.1, 6.8, 9.6].map((t, i) => at(t, tone({ wave: "square", duty: 0.25, freq: ["E6", "B5", "G6", "D6"][i], dur: 0.05, env: [0.001, 0.02, 0.4, 0.04], vol: 0.03 }))))

/* El espacio abierto: rumor grave que respira y un brillo lejano */
sfx("amb_espacio", { dur: L, loop: true, vol: 0.29, fx: [reverb({ size: 0.9, mix: 0.3 })] },
  noise({ color: "brown", dur: L + 0.5, env: [0, 0, 1, 0], vol: 0.35, filter: { type: "lp", cutoff: 220 }, tremolo: { rate: 1 / 6, depth: 0.4 } }),
  tone({ wave: "sine", freq: 41, dur: L + 0.5, env: [0, 0, 1, 0], vol: 0.1, tremolo: { rate: 1 / 4, depth: 0.5 } }),
  tone({ wave: "sine", freq: "A5", dur: L + 0.5, env: [0, 0, 1, 0], vol: 0.012, vibrato: { rate: 0.2, depth: 0.3 }, tremolo: { rate: 1 / 3, depth: 0.9 } }))

/* El hangar o un pasillo de metal: zumbido de sala grande y golpes lejanos */
semilla(3)
sfx("amb_hangar", { dur: L, loop: true, vol: 0.8, fx: [reverb({ size: 0.85, damp: 0.5, mix: 0.35 })] },
  tone({ wave: "saw", freq: 49, dur: L + 0.5, env: [0, 0, 1, 0], vol: 0.09, filter: { type: "lp", cutoff: 150 } }),
  noise({ color: "pink", dur: L + 0.5, env: [0, 0, 1, 0], vol: 0.08, filter: { type: "lp", cutoff: 900 } }),
  [2.2, 7.4, 10.1].map(t => at(t, noise({ color: "brown", dur: 0.08, env: [0.001, 0.06, 0.2, 0.3], vol: 0.35, filter: { type: "lp", cutoff: 600 } }),
    tone({ wave: "fm", fm: { ratio: 2.7, index: 3, decay: 0.3 }, freq: 140 + rnd() * 60, dur: 0.1, env: [0.001, 0.1, 0.2, 0.5], vol: 0.06 }))))

/* El cuartel ballenero: motor de pistones que late y crujidos del casco */
semilla(4)
sfx("amb_ballenera", { dur: L, loop: true, vol: 0.68, fx: [reverb({ size: 0.4, mix: 0.15 })] },
  Array.from({ length: 24 }, (_, i) => at(i * 0.5, noise({ color: "brown", dur: 0.12, env: [0.005, 0.08, 0.3, 0.12], vol: i % 2 ? 0.18 : 0.26, filter: { type: "lp", cutoff: 260 } }))),
  tone({ wave: "saw", freq: 62, dur: L + 0.5, env: [0, 0, 1, 0], vol: 0.07, filter: { type: "lp", cutoff: 200 } }),
  [3.1, 8.6].map(t => at(t, tone({ wave: "saw", freq: 180 + rnd() * 40, to: 120, dur: 0.9, env: [0.2, 0.3, 0.5, 0.4], vol: 0.025, filter: { type: "bp", cutoff: 500, q: 4 } }))))

/* La Corriente de los Ecos: viento que va y viene y cantos de leviatán muy lejos */
semilla(5)
sfx("amb_eco", { dur: L, loop: true, vol: 0.55, fx: [reverb({ size: 0.95, damp: 0.3, mix: 0.45 })] },
  noise({ color: "pink", dur: L + 0.5, env: [0, 0, 1, 0], vol: 0.16, filter: { type: "bp", cutoff: 500, q: 0.8 }, tremolo: { rate: 1 / 4, depth: 0.6 } }),
  noise({ color: "brown", dur: L + 0.5, env: [0, 0, 1, 0], vol: 0.2, filter: { type: "lp", cutoff: 300 } }),
  at(1.5, tone({ wave: "sine", freq: "D3", to: "A3", slide: 1.8, dur: 3, env: [0.8, 0.5, 0.7, 1.5], vol: 0.05, vibrato: { rate: 4, depth: 0.25, delay: 0.6 } })),
  at(7, tone({ wave: "sine", freq: "F3", to: "C3", slide: 2.5, dur: 3.2, env: [0.9, 0.5, 0.7, 1.6], vol: 0.04, vibrato: { rate: 3.5, depth: 0.3, delay: 0.8 } })))

/* El Cementerio de leviatanes: hueco, viento bajo y crujido de hueso */
semilla(6)
sfx("amb_cementerio", { dur: L, loop: true, vol: 0.55, fx: [reverb({ size: 0.95, damp: 0.6, mix: 0.45 })] },
  noise({ color: "brown", dur: L + 0.5, env: [0, 0, 1, 0], vol: 0.3, filter: { type: "lp", cutoff: 180 }, tremolo: { rate: 1 / 6, depth: 0.5 } }),
  noise({ color: "pink", dur: L + 0.5, env: [0, 0, 1, 0], vol: 0.06, filter: { type: "bp", cutoff: 1400, q: 2 }, tremolo: { rate: 1 / 3, depth: 0.8 } }),
  [2.7, 9.2].map(t => at(t, Array.from({ length: 6 }, (_, k) => at(k * 0.06 + rnd() * 0.03, noise({ color: "white", dur: 0.015, env: [0.001, 0.01, 0.2, 0.02], vol: 0.08, filter: { type: "bp", cutoff: 900, q: 3 } }))))))

/* La colmena del Enjambre: zumbido de miles de alas, que sube y baja, y un pulso húmedo */
sfx("amb_colmena", { dur: L, loop: true, vol: 1.35, fx: [reverb({ size: 0.7, mix: 0.25 })] },
  tone({ wave: "saw", freq: 118, dur: L + 0.5, env: [0, 0, 1, 0], vol: 0.05, filter: { type: "bp", cutoff: 600, q: 1.5 }, tremolo: { rate: 23, depth: 0.5 }, vibrato: { rate: 0.3, depth: 0.4 } }),
  tone({ wave: "saw", freq: 157, dur: L + 0.5, env: [0, 0, 1, 0], vol: 0.04, filter: { type: "bp", cutoff: 900, q: 1.5 }, tremolo: { rate: 29, depth: 0.5 }, vibrato: { rate: 0.21, depth: 0.5 } }),
  noise({ color: "pink", dur: L + 0.5, env: [0, 0, 1, 0], vol: 0.08, filter: { type: "bp", cutoff: 2500, q: 1 }, tremolo: { rate: 1 / 3, depth: 0.6 } }),
  Array.from({ length: 8 }, (_, i) => at(i * 1.5, tone({ wave: "sine", freq: 58, to: 40, dur: 0.25, env: [0.02, 0.15, 0.3, 0.3], vol: 0.12 }))))

/* La colonia: zumbido eléctrico de red, radio de fondo y viento fuera */
sfx("amb_colonia", { dur: L, loop: true, vol: 1.3, fx: [reverb({ size: 0.35, mix: 0.12 })] },
  tone({ wave: "saw", freq: 50, dur: L + 0.5, env: [0, 0, 1, 0], vol: 0.04, filter: { type: "lp", cutoff: 400 } }),
  noise({ color: "white", dur: L + 0.5, env: [0, 0, 1, 0], vol: 0.025, filter: { type: "bp", cutoff: 3000, q: 1.2 }, tremolo: { rate: 0.7, depth: 0.7 } }),
  noise({ color: "pink", dur: L + 0.5, env: [0, 0, 1, 0], vol: 0.12, filter: { type: "bp", cutoff: 350, q: 0.7 }, tremolo: { rate: 1 / 4, depth: 0.6 } }))

/* El Velo: niebla que sopla bajo y cristales que tintinean solos */
semilla(9)
sfx("amb_velo", { dur: L, loop: true, vol: 0.86, fx: [reverb({ size: 0.95, damp: 0.2, mix: 0.5 }), delay({ time: 0.37, feedback: 0.3, mix: 0.2, pingpong: true })] },
  noise({ color: "pink", dur: L + 0.5, env: [0, 0, 1, 0], vol: 0.12, filter: { type: "lp", cutoff: 700 }, tremolo: { rate: 1 / 6, depth: 0.5 } }),
  tone({ wave: "sine", freq: "E2", dur: L + 0.5, env: [0, 0, 1, 0], vol: 0.04, tremolo: { rate: 1 / 4, depth: 0.5 } }),
  Array.from({ length: 9 }, (_, i) => at(0.4 + i * 1.3 + rnd() * 0.5, tone({ wave: "fm", fm: { ratio: 3.5, index: 3, decay: 0.3 }, freq: ["E6", "B6", "G#6", "C#7", "F#6"][Math.floor(rnd() * 5)], dur: 0.05, env: [0.001, 0.4, 0.1, 1.2], vol: 0.025, pan: rnd() * 1.4 - 0.7 }))))

/* El Archivo: sala enorme y quieta, un coro muy bajo que sostiene una quinta */
sfx("amb_archivo", { dur: L, loop: true, vol: 1.2, fx: [chorus({ mix: 0.5 }), reverb({ size: 0.98, damp: 0.4, mix: 0.55 })] },
  tone({ wave: "triangle", freq: "A2", dur: L + 0.5, env: [0, 0, 1, 0], vol: 0.06, tremolo: { rate: 1 / 6, depth: 0.3 } }),
  tone({ wave: "triangle", freq: "E3", dur: L + 0.5, env: [0, 0, 1, 0], vol: 0.04, tremolo: { rate: 1 / 4, depth: 0.4 } }),
  noise({ color: "pink", dur: L + 0.5, env: [0, 0, 1, 0], vol: 0.04, filter: { type: "lp", cutoff: 500 } }))

/* El Arca: zumbido dorado en re dórico, con un brillo que gira */
sfx("amb_arca", { dur: L, loop: true, vol: 0.45, fx: [chorus({ mix: 0.4 }), reverb({ size: 0.95, damp: 0.3, mix: 0.45 })] },
  tone({ wave: "sine", freq: "D2", dur: L + 0.5, env: [0, 0, 1, 0], vol: 0.1 }),
  tone({ wave: "triangle", freq: "A2", dur: L + 0.5, env: [0, 0, 1, 0], vol: 0.04, tremolo: { rate: 1 / 3, depth: 0.4 } }),
  tone({ wave: "fm", fm: { ratio: 2, index: 1 }, freq: "D4", dur: L + 0.5, env: [0, 0, 1, 0], vol: 0.015, tremolo: { rate: 1 / 2, depth: 0.8 } }),
  tone({ wave: "sine", freq: "F#5", dur: L + 0.5, env: [0, 0, 1, 0], vol: 0.008, tremolo: { rate: 1 / 4, depth: 0.9 } }))

/* El blanco de la puerta: casi nada, un tono muy alto y limpio */
sfx("amb_blanco", { dur: L, loop: true, vol: 1.6, fx: [reverb({ size: 0.98, mix: 0.6 })] },
  tone({ wave: "sine", freq: "D6", dur: L + 0.5, env: [0, 0, 1, 0], vol: 0.015, tremolo: { rate: 1 / 6, depth: 0.6 } }),
  tone({ wave: "sine", freq: "A6", dur: L + 0.5, env: [0, 0, 1, 0], vol: 0.008, tremolo: { rate: 1 / 4, depth: 0.8 } }))

/* ===================== EFECTOS ===================== */

/* golpe seco y grave al cortar a negro o en un título */
sfx("fx_golpe_titulo", { vol: 0.7, fx: [reverb({ size: 0.9, mix: 0.35 })] },
  tone({ wave: "sine", freq: 70, to: 32, dur: 0.6, env: [0.002, 0.4, 0.3, 1.2] }),
  noise({ color: "brown", dur: 0.2, env: [0.001, 0.15, 0.2, 0.6], vol: 0.5, filter: { type: "lp", cutoff: 500 } }))

/* aire que sube antes de un título */
sfx("fx_subida", { vol: 1.0 },
  noise({ color: "pink", dur: 1.6, env: [1.4, 0.05, 1, 0.05], filter: { type: "bp", from: 300, to: 3000, q: 1.5 } }))

/* el arpón: disparo con resorte y cable que corre */
sfx("fx_arpon", { vol: 0.6, fx: [reverb({ size: 0.4, mix: 0.15 })] },
  noise({ color: "white", dur: 0.04, env: [0.001, 0.03, 0.2, 0.05], vol: 0.6, filter: { type: "bp", cutoff: 2000, q: 1 } }),
  tone({ wave: "sine", freq: 90, to: 45, dur: 0.18, env: [0.001, 0.1, 0.3, 0.1], vol: 0.6 }),
  at(0.05, noise({ color: "white", dur: 0.7, env: [0.01, 0.2, 0.5, 0.2], vol: 0.18, filter: { type: "bp", from: 4000, to: 1500, q: 4 } })))

/* el arpón se clava: impacto sordo en carne */
sfx("fx_arpon_clava", { vol: 0.7, fx: [reverb({ size: 0.6, mix: 0.2 })] },
  noise({ color: "brown", dur: 0.15, env: [0.001, 0.12, 0.2, 0.25], filter: { type: "lp", cutoff: 400 } }),
  tone({ wave: "sine", freq: 60, to: 38, dur: 0.3, env: [0.001, 0.2, 0.2, 0.3], vol: 0.6 }))

/* el canto del leviatán: largo, grave, con vibrato y armónico alto */
sfx("fx_canto", { vol: 0.4, fx: [reverb({ size: 0.98, damp: 0.3, mix: 0.5 })] },
  tone({ wave: "triangle", freq: "A2", to: "E3", slide: 1.5, dur: 3, env: [0.5, 0.5, 0.8, 1.5], vibrato: { rate: 4.5, depth: 0.3, delay: 0.5 }, filter: { type: "lp", cutoff: 900 } }),
  at(1.4, tone({ wave: "sine", freq: "E5", to: "B4", slide: 1.2, dur: 1.6, env: [0.4, 0.4, 0.6, 1.2], vol: 0.25, vibrato: { rate: 5, depth: 0.2 } })),
  tone({ wave: "sine", freq: "A1", dur: 3, env: [0.8, 0.5, 0.8, 1.5], vol: 0.5 }))

/* el casco de metal cruje (balleneros, Acorazado) */
sfx("fx_cruje", { vol: 0.8, fx: [reverb({ size: 0.7, mix: 0.3 })] },
  tone({ wave: "saw", freq: 140, to: 90, dur: 1.2, env: [0.1, 0.4, 0.6, 0.6], filter: { type: "bp", cutoff: 500, q: 6 }, vibrato: { rate: 9, depth: 0.6 } }),
  noise({ color: "brown", dur: 1.2, env: [0.1, 0.4, 0.5, 0.6], vol: 0.3, filter: { type: "lp", cutoff: 300 } }))

/* explosión grande, para naves que se parten */
sfx("fx_explosion", { vol: 0.8, fx: [drive({ amount: 1.5 }), reverb({ size: 0.8, mix: 0.3 })] },
  noise({ color: "brown", dur: 0.7, env: [0.002, 0.4, 0.4, 1.4], filter: { type: "lp", from: 3000, to: 120 } }),
  noise({ color: "white", dur: 0.08, env: [0.001, 0.05, 0.2, 0.1], vol: 0.4 }),
  tone({ wave: "sine", freq: 90, to: 28, dur: 0.8, env: [0.002, 0.5, 0.3, 0.8], vol: 0.8 }))

/* salto: el motor carga y las estrellas se estiran */
sfx("fx_salto", { vol: 0.55, fx: [reverb({ size: 0.6, mix: 0.25 })] },
  tone({ wave: "saw", freq: 60, to: 700, slide: 1.6, dur: 1.6, env: [0.4, 0.1, 1, 0.05], vol: 0.35, filter: { type: "lp", from: 300, to: 4000 } }),
  noise({ color: "pink", dur: 1.6, env: [1.2, 0.1, 1, 0.05], vol: 0.3, filter: { type: "bp", from: 400, to: 5000, q: 1 } }),
  at(1.6, tone({ wave: "sine", freq: 220, to: 40, dur: 0.5, env: [0.001, 0.3, 0.3, 0.8], vol: 0.7 }),
    noise({ color: "white", dur: 0.1, env: [0.001, 0.08, 0.2, 0.5], vol: 0.4, filter: { type: "lp", cutoff: 3000 } })))

/* holograma: se enciende con un barrido y chisporroteo, y se apaga al revés */
sfx("fx_holo_on", { vol: 0.4, fx: [crush({ bits: 8, rate: 16000 })] },
  tone({ wave: "square", duty: 0.25, freq: 300, to: 1800, slide: 0.25, dur: 0.25, env: [0.005, 0.05, 0.6, 0.1] }),
  noise({ color: "white", freq: 3000, dur: 0.35, env: [0.005, 0.1, 0.4, 0.15], vol: 0.25, filter: { type: "hp", cutoff: 2000 } }))
sfx("fx_holo_off", { vol: 0.4, fx: [crush({ bits: 8, rate: 16000 })] },
  tone({ wave: "square", duty: 0.25, freq: 1600, to: 200, slide: 0.2, dur: 0.2, env: [0.002, 0.05, 0.6, 0.08] }))

/* estática de radio, con la voz que se corta */
sfx("fx_radio", { vol: 0.5 },
  noise({ color: "white", freq: 6000, dur: 0.6, env: [0.005, 0.1, 0.6, 0.15], filter: { type: "bp", cutoff: 2200, q: 1.2 }, tremolo: { rate: 13, depth: 0.7 } }))

/* latido (Colmena Madre, el Corazón, el Reflejo que late) */
sfx("fx_latido", { vol: 0.75, fx: [reverb({ size: 0.6, mix: 0.25 })] },
  tone({ wave: "sine", freq: 62, to: 40, dur: 0.12, env: [0.003, 0.1, 0.2, 0.15] }),
  at(0.26, tone({ wave: "sine", freq: 55, to: 36, dur: 0.1, env: [0.003, 0.08, 0.2, 0.15], vol: 0.7 })),
  noise({ color: "brown", dur: 0.08, env: [0.002, 0.06, 0.2, 0.1], vol: 0.3, filter: { type: "lp", cutoff: 200 } }))

/* el enjambre que crece: zumbido que sube y se acerca */
sfx("fx_enjambre", { vol: 0.9, fx: [reverb({ size: 0.5, mix: 0.2 })] },
  tone({ wave: "saw", freq: 110, to: 190, slide: 2, dur: 2, env: [1.6, 0.1, 1, 0.3], vol: 0.3, filter: { type: "bp", from: 400, to: 1500, q: 1.5 }, tremolo: { rate: 26, depth: 0.5 } }),
  tone({ wave: "saw", freq: 147, to: 240, slide: 2, dur: 2, env: [1.6, 0.1, 1, 0.3], vol: 0.25, filter: { type: "bp", from: 600, to: 2000, q: 1.5 }, tremolo: { rate: 31, depth: 0.5 } }))

/* cristal: tintineo y cristal que se rompe */
sfx("fx_cristal", { vol: 0.45, fx: [reverb({ size: 0.9, damp: 0.2, mix: 0.45 })] },
  tone({ wave: "fm", fm: { ratio: 3.5, index: 4, decay: 0.4 }, freq: "B6", dur: 0.06, env: [0.001, 0.6, 0.1, 1.4] }),
  at(0.09, tone({ wave: "fm", fm: { ratio: 3.5, index: 4, decay: 0.4 }, freq: "E7", dur: 0.05, env: [0.001, 0.5, 0.1, 1.2], vol: 0.6 })))
sfx("fx_cristal_rompe", { vol: 0.55, fx: [reverb({ size: 0.8, damp: 0.2, mix: 0.35 })] },
  noise({ color: "white", dur: 0.25, env: [0.001, 0.15, 0.3, 0.4], vol: 0.6, filter: { type: "hp", cutoff: 3000 } }),
  Array.from({ length: 7 }, (_, i) => at(i * 0.045, tone({ wave: "fm", fm: { ratio: 4.1, index: 5, decay: 0.2 }, freq: 1800 + i * 430, dur: 0.03, env: [0.001, 0.2, 0.1, 0.5], vol: 0.25 }))))

/* un fragmento de la carta: brillo que sube y queda */
sfx("fx_fragmento", { vol: 0.5, fx: [chorus({ mix: 0.4 }), reverb({ size: 0.95, mix: 0.45 })] },
  tone({ wave: "triangle", freq: "D4", dur: 1.6, env: [0.6, 0.4, 0.7, 1.4], arp: { notes: [0, 7, 12, 16, 19], rate: 0.09 }, vol: 0.4 }),
  tone({ wave: "sine", freq: "D3", dur: 1.6, env: [0.4, 0.4, 0.8, 1.6], vol: 0.5 }),
  noise({ color: "white", dur: 1.2, env: [0.8, 0.2, 0.5, 0.8], vol: 0.08, filter: { type: "hp", cutoff: 6000 } }))

/* la llave encaja (piezas de metal y un acorde) */
sfx("fx_llave", { vol: 0.55, fx: [reverb({ size: 0.85, mix: 0.4 })] },
  noise({ color: "white", dur: 0.03, env: [0.001, 0.02, 0.2, 0.05], vol: 0.6, filter: { type: "bp", cutoff: 3500, q: 2 } }),
  at(0.12, noise({ color: "white", dur: 0.03, env: [0.001, 0.02, 0.2, 0.05], vol: 0.5, filter: { type: "bp", cutoff: 2800, q: 2 } })),
  at(0.2, tone({ wave: "fm", fm: { ratio: 1, index: 2, decay: 0.5 }, freq: "D4", dur: 1.2, env: [0.01, 0.4, 0.6, 1.5], vol: 0.3 }),
    tone({ wave: "fm", fm: { ratio: 1, index: 2, decay: 0.5 }, freq: "A4", dur: 1.2, env: [0.01, 0.4, 0.6, 1.5], vol: 0.25 }),
    tone({ wave: "fm", fm: { ratio: 1, index: 2, decay: 0.5 }, freq: "F#5", dur: 1.2, env: [0.01, 0.4, 0.6, 1.5], vol: 0.2 })))

/* los anillos se paran: giro que pierde velocidad */
sfx("fx_anillos_paran", { vol: 0.85, fx: [reverb({ size: 0.9, mix: 0.35 })] },
  tone({ wave: "saw", freq: 220, to: 50, slide: 2.4, dur: 2.4, env: [0.01, 0.3, 0.8, 0.6], vol: 0.25, filter: { type: "lp", from: 2000, to: 200 }, tremolo: { rate: 8, depth: 0.5 } }),
  noise({ color: "pink", dur: 2.4, env: [0.01, 0.3, 0.6, 0.6], vol: 0.2, filter: { type: "bp", from: 2000, to: 300, q: 2 } }))

/* la puerta del Arca: piedra enorme que se mueve, grave y larga */
sfx("fx_puerta", { vol: 0.7, fx: [reverb({ size: 0.98, damp: 0.5, mix: 0.45 })] },
  noise({ color: "brown", dur: 3.5, env: [0.6, 0.5, 0.8, 1.2], filter: { type: "lp", cutoff: 250 }, tremolo: { rate: 7, depth: 0.3 } }),
  tone({ wave: "saw", freq: 36, dur: 3.5, env: [0.8, 0.5, 0.8, 1.2], vol: 0.25, filter: { type: "lp", cutoff: 120 } }),
  at(3.4, noise({ color: "brown", dur: 0.2, env: [0.002, 0.2, 0.2, 1], vol: 0.8, filter: { type: "lp", cutoff: 300 } }),
    tone({ wave: "sine", freq: 55, to: 30, dur: 0.6, env: [0.002, 0.4, 0.3, 1], vol: 0.6 })))

/* el Guardián se arrodilla: golpe que retumba */
sfx("fx_guardian", { vol: 0.8, fx: [reverb({ size: 0.95, damp: 0.5, mix: 0.4 })] },
  tone({ wave: "sine", freq: 48, to: 26, dur: 0.8, env: [0.003, 0.5, 0.3, 1.5] }),
  noise({ color: "brown", dur: 0.3, env: [0.002, 0.25, 0.3, 1], vol: 0.6, filter: { type: "lp", cutoff: 350 } }),
  at(0.05, noise({ color: "white", dur: 0.4, env: [0.01, 0.2, 0.2, 0.6], vol: 0.1, filter: { type: "bp", cutoff: 1200, q: 1 } })))

/* la luz blanca que lo llena todo */
sfx("fx_luz_blanca", { vol: 0.9, fx: [reverb({ size: 0.98, mix: 0.6 })] },
  noise({ color: "pink", dur: 2.5, env: [2, 0.1, 1, 1.5], vol: 0.4, filter: { type: "hp", from: 200, to: 4000 } }),
  tone({ wave: "sine", freq: "D5", dur: 2.5, env: [1.5, 0.3, 0.8, 2], vol: 0.15 }),
  tone({ wave: "sine", freq: "A5", dur: 2.5, env: [1.8, 0.3, 0.8, 2], vol: 0.1 }))

/* las gemas se apagan (una nota que cae y se ahoga) */
sfx("fx_gema_apaga", { vol: 0.45, fx: [reverb({ size: 0.8, mix: 0.35 })] },
  tone({ wave: "fm", fm: { ratio: 3, index: 2, decay: 0.3 }, freq: "A5", to: "A4", slide: 0.6, dur: 0.6, env: [0.005, 0.4, 0.4, 0.6], filter: { type: "lp", from: 4000, to: 600 } }))

/* consola: pitidos cortos del puente */
sfx("fx_consola", { vol: 0.3 },
  tone({ wave: "square", duty: 0.25, freq: "A5", dur: 0.05, env: [0.001, 0.02, 0.5, 0.03] }),
  at(0.08, tone({ wave: "square", duty: 0.25, freq: "E6", dur: 0.05, env: [0.001, 0.02, 0.5, 0.03] })),
  at(0.16, tone({ wave: "square", duty: 0.25, freq: "A6", dur: 0.07, env: [0.001, 0.02, 0.5, 0.05] })))

/* las amarras revientan: chasquido metálico y cable que azota */
sfx("fx_amarras", { vol: 0.65, fx: [reverb({ size: 0.6, mix: 0.25 })] },
  noise({ color: "white", dur: 0.05, env: [0.001, 0.04, 0.2, 0.08], vol: 0.7 }),
  tone({ wave: "fm", fm: { ratio: 2.3, index: 6, decay: 0.15 }, freq: 260, dur: 0.1, env: [0.001, 0.2, 0.2, 0.5], vol: 0.4 }),
  at(0.05, noise({ color: "white", dur: 0.4, env: [0.005, 0.2, 0.3, 0.2], vol: 0.25, filter: { type: "bp", from: 3000, to: 800, q: 3 } })))

/* paso de una nave cerca de cámara */
sfx("fx_paso_nave", { vol: 0.9, fx: [reverb({ size: 0.5, mix: 0.2 })] },
  noise({ color: "pink", dur: 1.4, env: [0.6, 0.2, 0.8, 0.5], filter: { type: "bp", from: 400, to: 2200, q: 1 } }),
  tone({ wave: "saw", freq: 90, to: 60, dur: 1.4, env: [0.6, 0.2, 0.8, 0.5], vol: 0.15, filter: { type: "lp", cutoff: 300 } }))

/* fuegos artificiales: silbido que sube y estallido con chispas */
sfx("fx_fuegos", { vol: 0.9, fx: [reverb({ size: 0.8, mix: 0.3 })] },
  tone({ wave: "sine", freq: 800, to: 2400, slide: 0.7, dur: 0.7, env: [0.05, 0.1, 0.6, 0.05], vol: 0.12 }),
  at(0.75, noise({ color: "pink", dur: 0.2, env: [0.001, 0.15, 0.3, 0.6], vol: 0.6, filter: { type: "lp", cutoff: 1800 } })),
  Array.from({ length: 10 }, (_, i) => at(0.85 + i * 0.07, noise({ color: "white", dur: 0.01, env: [0.001, 0.01, 0.2, 0.03], vol: 0.12, filter: { type: "hp", cutoff: 4000 } }))))

/* el Comprador: dos notas que no casan, muy bajas */
sfx("fx_comprador", { vol: 0.55, fx: [reverb({ size: 0.95, mix: 0.5 })] },
  tone({ wave: "triangle", freq: "C2", dur: 1.2, env: [0.3, 0.4, 0.7, 1.2], vol: 0.6 }),
  at(0.9, tone({ wave: "triangle", freq: "F#2", dur: 1.4, env: [0.3, 0.4, 0.7, 1.5], vol: 0.6 })))

bank("cine_fx", ["fx_*"])
