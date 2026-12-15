# gym-que-me-toca · fuentes

Sin datos de afuera: el guion no afirma ningún dato externo, así que no hubo nada que verificar con WebSearch. Todos los
números son del caso inventado (ver plan.md): 180 socios y 180 fichas en la caja; 23 socios en el turno de las 19 y 23
"¿qué me toca?" (uno por socio); 35 minutos buscando fichas (19:00 a 19:35; 23 × 1,5 min ≈ 35); la ficha de Nacho del
13/4 con "Cambiar en 4 semanas" y 35 semanas tildadas (del 13 de abril al 14 de diciembre hay 245 días = 35 semanas, 8
meses); 4 socios que se fueron en el año con la rutina del primer día, 4 × $ 1.900 = $ 7.600 por mes (la cuota de
$ 1.900 es la de Estudio Mauro en `gym-baja` y `gym-prueba`). En la parte 2: Graciela en la semana 2 de 4, 5 ejercicios;
"Hoy les toca cambio: 3"; Nacho en la semana 4 de 4, hizo 11 de 12; "¿Qué me toca?: 0"; 23 de 23; rutinas vencidas: 0.

Sin marcas: "Estudio Mauro" es inventado (el de `reels/gym-cupo`, `gym-baja`, `gym-prueba` y `gym-clase-suspendida`);
la app de rutinas y el panel son pantallas genéricas con los colores de Scalerics (sin el diseño, el logo ni los íconos
de ninguna app de entrenamiento ni de mensajería); la caja de zapatos no tiene marca.

## Voces
Gemini TTS (`herramientas/voz.mjs`): Mauro Sadaltager, Graciela Gacrux, Nacho Achird (las de la serie de gimnasios).
Narrador del cartel Rasalgethi: se reusa la toma "Un sistema más tarde." que ya está en el repo
(`reels/dist-pediste/assets/voice/nar.wav`).

## Música y efectos (cada archivo que suena en la mezcla; ver `gen.mjs`)
Todos venían ya en el repo (copiados de `reels/gym-clase-suspendida/assets` y, los `k-book_*`, de `reels/anotamelo`); no se
bajó ni se sintetizó ningún sonido nuevo.
| archivo | dónde | origen | autor · sitio · licencia |
|---|---|---|---|
| `bgm/spinning.mp3` | la música de la sala (baja en la parte 1, más llena en la 2) | "The Room - 1 Min. EDM Loop", https://freesound.org/people/Cloud-10/sounds/634684/ | Cloud-10 · Freesound · CC0 1.0 |
| `bgm/pizzicato.wav` | el cartel | "Pizzicato Intrigue", https://freesound.org/people/younoise/sounds/569642/ | younoise · Freesound · CC0 1.0 |
| `sfx/bsb-murmullo.wav` | el murmullo de la sala | "Small Restaurant Conversations" #3542, https://bigsoundbank.com/small-restaurant-conversations-s3542.html | Joseph Sardin · BigSoundBank · CC0 1.0 |
| `sfx/stinger.wav` | el corte al cartel | "Vibraphone Transition Music Cue" (primeros 2,2 s) | DanJFilms · Freesound · CC0 1.0 |
| `sfx/vibra.wav` | (ya no se usa: el plano del celular de Nacho se sacó en la corrección r1) | "Cell phone vibrate, on table hard surface", https://freesound.org/people/SpliceSound/sounds/369839/ | SpliceSound · Freesound · CC0 1.0 |
| `sfx/cero.mp3` | los dings (0:30 ✓, Enviada ✓, 23 de 23 ✓) | "[UI Sound] Approval - High Pitched Bell Synth", https://freesound.org/people/GabFitzgerald/sounds/625174/ | GabFitzgerald · Freesound · CC0 1.0 (como en reels/anotamelo/fuentes.md) |
| `sfx/papel.wav` | la ficha que sale de un tirón, las fichas volcadas | "Paper slide", https://freesound.org/people/Kingofgamers_cz/sounds/352914/ | Kingofgamers_cz · Freesound · CC0 1.0 |
| `sfx/k-book_flip_1.wav`, `k-book_place_1.wav`, `k-page-turn.wav`, `k-tick-1.wav`, `k-cloth_1.wav`, `k-cloth_2.wav`, `k-metal-pesado-0/2.wav`, `k-metal-medio-1/3.wav`, `paso-0..4.wav` | el cartón de cada ficha, el golpe de Nacho en la colchoneta y la caja volcada, la ficha que se da vuelta, tics (cronómetro, contador, tildes), tela, hierros lejos, pasos de Mauro | Kenney, packs "RPG Audio", "Interface Sounds", "Impact Sounds", https://kenney.nl | Kenney · kenney.nl · CC0 1.0 |
| `sfx/pop.mp3`, `whoosh.mp3`, `whoosh-short.mp3`, `click-soft.mp3`, `notification.mp3`, `glitch-1.mp3` | pops, transiciones, el aire de la pesa rusa, toques, la notificación, el rótulo de la plata | la biblioteca de sonidos de HyperFrames que trae el molde del repo | HyperFrames (banco del molde) |
