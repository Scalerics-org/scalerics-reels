# gym-clase-suspendida · fuentes

Sin datos de afuera: el guion no afirma ningún dato externo, así que no hubo nada que verificar con WebSearch. Todos los
números son del caso inventado (ver plan.md): 14 reservados en la de las 7:00, el grupo SOCIOS de 183, el aviso 40 mensajes más arriba, 5 de 14 avisados a mano entre 6:20 y 6:51, 9 en la puerta; en la parte 2,
14/14 avisados a las 6:11, 12 que se pasan a la de las 19 (que tenía 2 reservas y 12 lugares) y 2 que eligen otro día.

Sin marcas: "Estudio Mauro" es inventado (el de `reels/gym-cupo`, `gym-baja` y `gym-prueba`); chat y grupos
genéricos (sin el verde, el logo ni el diseño de ninguna app; "WhatsApp" solo en `descripcion.txt`); el
sticker del perro con la pesa es un dibujo propio.

## Voces
Gemini TTS (`herramientas/voz.mjs`, tomas en `partes/tomas/`, elegidas en `partes/procesar.sh`): Mauro Sadaltager, Graciela
Gacrux, Nacho Achird, Romi Achernar (nueva; filtro de audio de WhatsApp), narrador del cartel Rasalgethi (la toma
`11-narrador-b` de `reels/vete-castracion`, mismo texto "Unos avisos automáticos más tarde.").

## Música y efectos (cada archivo que suena en la mezcla; ver `gen.mjs`)
| archivo | dónde | origen | autor · sitio · licencia |
|---|---|---|---|
| `sfx/bsb-lluvia-vereda.wav` | la vereda (P3, Q3p) | "Rain on concrete" #1289, https://bigsoundbank.com/rain-on-concrete-s1289.html | Joseph Sardin · BigSoundBank · CC0 1.0 |
| `sfx/bsb-lluvia-ventana.wav` | lluvia en las ventanas | "Summer Rain on Terrace" #1019, https://bigsoundbank.com/summer-rain-on-terrace-s1019.html | Joseph Sardin · BigSoundBank · CC0 1.0 |
| `sfx/bsb-ronquido.wav` | Mauro dormido (Q3d) | "Man snoring" #0170, https://bigsoundbank.com/man-snoring-s0170.html | Joseph Sardin · BigSoundBank · CC0 1.0 |
| `sfx/llaves.wav` | las llaves (P3m) | "Keys in a hand" #0445, https://bigsoundbank.com/keys-in-a-hand-s0445.html | Joseph Sardin · BigSoundBank · CC0 1.0 |
| `sfx/gota.wav` | la gota (P3) | "Drops of water #1" #1384, BigSoundBank | Joseph Sardin · BigSoundBank · CC0 1.0 |
| `sfx/vibra.wav` | los celulares que vibran | "Cell phone vibrate, on table hard surface", https://freesound.org/people/SpliceSound/sounds/369839/ | SpliceSound · Freesound · CC0 1.0 |
| `sfx/fs-bici-fija.mp3` | los pedales (P4, Q4) | "Stationary Bike", https://freesound.org/people/Eakoontz/sounds/151732/ | Eakoontz · Freesound · CC0 1.0 |
| `sfx/stinger.wav` | el corte al cartel | "Vibraphone Transition Music Cue" (primeros 2,2 s) | DanJFilms · Freesound · CC0 1.0 |
| `sfx/cero.mp3` | los dings de "Enviado" y "Listo" | "[UI Sound] Approval - High Pitched Bell Synth", https://freesound.org/people/GabFitzgerald/sounds/625174/ | GabFitzgerald · Freesound (en el repo desde gym-cupo; licencia: la de esa página) |
| `sfx/k-tick-1.wav`, `k-cloth_1.wav`, `k-cloth_2.wav`, `k-switch-3.wav`, `k-plastico.wav`, `cruje.wav` ("creak_1"), `paso-0..4.wav` ("footstep_concrete_000..004") | tics, tela, perilla, el bidón, el elástico de la cama, pasos | Kenney, packs "Interface Sounds", "RPG Audio", "Impact Sounds", https://kenney.nl | Kenney · kenney.nl · CC0 1.0 |
| `sfx/pop.mp3`, `whoosh.mp3`, `whoosh-short.mp3`, `click-soft.mp3`, `notification.mp3`, `key-press.mp3` | pops, transiciones, toques, notificaciones, teclas | la biblioteca de sonidos de HyperFrames que trae el molde del repo | HyperFrames (banco del molde) |
| `bgm/spinning.mp3` | la música de la clase (P4, Q4, cierre) | "The Room - 1 Min. EDM Loop", https://freesound.org/people/Cloud-10/sounds/634684/ | Cloud-10 · Freesound · CC0 1.0 |
| `bgm/pizzicato.wav` | el cartel | "Pizzicato Intrigue", https://freesound.org/people/younoise/sounds/569642/ | younoise · Freesound · CC0 |
