# gym-pausa · fuentes

Sin datos de afuera: el guion no afirma ningún dato del rubro ni estadísticas, así que no hay nada que citar. Se hizo
una búsqueda (WebSearch, 22-12: "gimnasio Uruguay congelar cuota membresía vacaciones") solo para chequear que
"congelar la cuota" es como se dice; no se encontró ninguna norma ni dato uruguayo que valga la pena afirmar, y el
guion no afirma ninguno (ni que diciembre sea el pico de pedidos, ni porcentajes de socios que no vuelven).

## Números del caso (inventados, idénticos en plan.md, guion.txt y descripcion.txt)
- Estudio Mauro, 180 socios (como en `gym-que-me-toca`); cuota $ 1.900 por mes (la de la serie: `gym-baja`,
  `gym-prueba`, `gym-que-me-toca`), cobrada el día 1 por débito (como en `gym-baja`; genérico, sin banco ni medio de pago).
- 12 congelados en diciembre, en post-its; Mauro se acordó de 9; a 3 les cobró enero igual: 3 × $ 1.900 = $ 5.700 a
  devolver.
- 5 de los 12 no volvieron y nadie les escribió: 5 × $ 1.900 = $ 9.500 por mes.
- Parte 2: "En pausa: 12"; cuotas de enero: 168 cobradas + 12 en pausa = 180; cobradas de más: 0; vuelven esta semana:
  5, avisados 5 de 5, confirmaron 5; febrero $ 1.900 ✓.
- Fechas del calendario real de 2027: el 1/1/2027 es viernes, el 31/1/2027 domingo, el 1/2/2027 lunes y el 1/3/2027
  lunes.

## Lugares y cosas
- Valizas: balneario de Rocha, Uruguay (lugar real, nombrado como lugar, sin ninguna marca). Las tortas fritas en la
  playa: costumbre, no se afirma nada.
- Sin marcas: "Estudio Mauro" es inventado (el de `gym-cupo`, `gym-baja`, `gym-prueba`, `gym-clase-suspendida` y
  `gym-que-me-toca`); la heladera, las botellas, la canasta, la sombrilla y la bolsa no tienen marca; la app, el panel y
  el chat son pantallas genéricas con los colores de Scalerics (sin el diseño, el logo ni los íconos de ninguna app de
  mensajería, banco o medio de pago).

## Voces
Gemini TTS (`herramientas/voz.mjs`): Mauro Sadaltager, Graciela Gacrux, Nacho Achird (las de la serie de gimnasios);
Sole Aoede (primera vez con voz; el modelo 3D `ELENCO.sole` ya existe). Narrador del cartel Rasalgethi: toma nueva "Un
sistema de socios más tarde." (si no sale, se reusa `reels/dist-pediste/assets/voice/nar.wav`, "Un sistema más tarde.").

## Música y efectos (cada archivo que suena en la mezcla; ver `gen.mjs`)
Todos son grabaciones reales que ya estaban en el repo (copiadas de `reels/gym-que-me-toca/assets` y, las que faltaban,
de otros reels donde ya estaban acreditadas); no se bajó ni se sintetizó ningún sonido nuevo. La puerta de la heladera es
el fallback del plan: tela (`k-cloth_1`) + clic (`click-soft`), no un burlete grabado.
| archivo | dónde | origen | autor · sitio · licencia |
|---|---|---|---|
| `bgm/spinning.mp3` | la música de la sala (baja; casi muda en la pausa del remate) | "The Room - 1 Min. EDM Loop", https://freesound.org/people/Cloud-10/sounds/634684/ | Cloud-10 · Freesound · CC0 1.0 |
| `bgm/pizzicato.wav` | el cartel | "Pizzicato Intrigue", https://freesound.org/people/younoise/sounds/569642/ | younoise · Freesound · CC0 1.0 |
| `sfx/bsb-murmullo.wav` | el murmullo de la sala | "Small Restaurant Conversations" #3542, https://bigsoundbank.com/small-restaurant-conversations-s3542.html | Joseph Sardin · BigSoundBank · CC0 1.0 |
| `sfx/stinger.wav` | el corte al cartel | "Vibraphone Transition Music Cue" (primeros 2,2 s) | DanJFilms · Freesound · CC0 1.0 |
| `sfx/vibra.wav` | el celular de Sole vibra en la reposera (Q4) | "Cell phone vibrate, on table hard surface", https://freesound.org/people/SpliceSound/sounds/369839/ | SpliceSound · Freesound · CC0 1.0 |
| `sfx/cero.mp3` | los dings de las pantallas (En pausa ✓, Cobradas de más 0, 5 de 5 ✓) | "[UI Sound] Approval - High Pitched Bell Synth", https://freesound.org/people/GabFitzgerald/sounds/625174/ | GabFitzgerald · Freesound · CC0 1.0 |
| `sfx/papel.wav` | el bollo mojado que sale de abajo de la heladera, el post-it de Sole que se despega | "Paper slide", https://freesound.org/people/Kingofgamers_cz/sounds/352914/ | Kingofgamers_cz · Freesound · CC0 1.0 |
| `sfx/bsb-papel.wav` | arranca el post-it del taco, los post-its que caen, la bolsa de papel | "Paper" #0785, https://bigsoundbank.com/paper-s0785.html | Joseph Sardin · BigSoundBank · CC0 1.0 (de reels/pizzeria-pedidos) |
| `sfx/bsb-marcador.wav` | Mauro escribe el post-it (cuadro 0) | "Whiteboard marker" #0807, https://bigsoundbank.com/search?q=marker | Joseph Sardin · BigSoundBank · CC0 1.0 (de reels/importadora-dolar) |
| `sfx/gota.wav` | las gotas de la puerta del freezer (enero y el remate) | "Drops of water #1" #1384, BigSoundBank | Joseph Sardin · BigSoundBank · CC0 1.0 (de reels/taller-presupuestos) |
| `sfx/ventilador.wav` | el ventilador de pie en enero | "Electric fan 2" #0079, https://bigsoundbank.com/electric-fan-2-s0079.html | Joseph Sardin · BigSoundBank · CC0 1.0 (de reels/contable-certificado) |
| `sfx/bsb-olas.wav` | Valizas (P4 y Q4) | "Beach - small waves" #0265, BigSoundBank | Joseph Sardin · BigSoundBank · CC0 1.0 (de reels/dist-pediste) |
| `sfx/gaviota.wav` | Valizas, lejos | "Gulls on the Harbor" #2573, BigSoundBank | BigSoundBank · CC0 1.0 (de reels/contable-papeles) |
| `sfx/k-book_place_1.wav`, `k-tick-1.wav`, `k-cloth_1.wav`, `k-cloth_2.wav`, `k-tierra-0.wav`, `k-metal-pesado-0/2.wav`, `k-metal-medio-1.wav`, `paso-0..4.wav` | la palmada de cada post-it, los tics del contador, la puerta de la heladera (tela) y la escoba, el raspado del bollo, hierros lejos, los pasos de Sole | Kenney, packs "RPG Audio", "Interface Sounds", "Impact Sounds", https://kenney.nl | Kenney · kenney.nl · CC0 1.0 |
| `sfx/pop.mp3`, `whoosh.mp3`, `whoosh-short.mp3`, `click-soft.mp3`, `notification.mp3`, `glitch-1.mp3`, `key-press.mp3` | pops, transiciones, toques, la notificación del débito y de los avisos, los rótulos de la plata, Sole tipeando | la biblioteca de sonidos de HyperFrames que trae el molde del repo | HyperFrames (banco del molde) |
