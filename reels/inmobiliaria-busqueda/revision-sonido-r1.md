# Revisión de sonido y ritmo · ronda 1 · inmobiliaria-busqueda

Revisor independiente (no construí el reel). Sobre `renders/inmobiliaria-busqueda-final.mp4` (51,17 s, AAC 48 kHz estéreo 198 kb/s).
Herramientas: ffmpeg ebur128 (sonoridad momentánea cada 0,1 s, comparada en ventanas de 0,5 s), astats, los stems
`assets/audio/stem-voz.wav` / `stem-resto.wav` (hechos 04:34, después del render; el perfil del MP4 sigue al stem de voz con
un desfase constante de +4,4 dB, o sea que están al día), Speech-to-Text de Google **sin pistas de frases** (es-UY y es-AR,
3 alternativas) sobre el MP4 por tramos y sobre cada `assets/voice/*.wav`, y hojas de cuadros a 2 fps.
Archivos de trabajo: /tmp/claude-0/-home-user-scalerics-reels/8ed9ad3f-a75e-56ef-b85e-33961c70d3de/scratchpad/qa-inmo-sonido-r1/

## Mediciones (pasan)
| Medida | Valor | Vara |
|---|---|---|
| Sonoridad integrada | -14,0 LUFS | -14 |
| True peak | -6,2 dBTP (pico de muestra -6,8 dBFS) | ≤ -1,5 |
| Clipping en el MP4 | 0 (flat factor 0) | 0 |
| LRA | 5,3 LU | - |
| Voz − resto, ventanas de 0,5 s con voz | mínimo +6,9 LU a 27,5 s (cola de "¿Me avisás?" en Q1, ya sin palabra), después +10,2 (32,0), +13,2 (8,5); el resto +15 a +40 | ≥ 6 |
| Resto sin voz (máx., MP4) | ≈ -31 LUFS (ladrido 22,8 / stinger 23,3 / Q5 46,4) | techo -31 por efecto |
| SFX | todos reales y con fuente CC0 en fuentes.md | sin sintetizados |

## Defectos

| # | Seg. | Defecto | Gravedad |
|---|---|---|---|
| 1 | 0-51,2 | **Duración 51,2 s, tope ~44-45 s** (diálogos). Ver recorte propuesto abajo. | ALTA |
| 2 | 42,35 | "¿El de Pocitos?" (s6) se entiende "el depósito(s)": el STT lo oye así en las 3 alternativas, en es-UY y es-AR, en la toma cruda `12-silvana-c` y en el final. Es la línea que arma el callback del remate. Lo mismo pasa con "el de Pocitos" de don Alberto recortado (al1c, 31,2 s), aunque ahí la misma toma entera (8,3 s) sí la oye bien por contexto. Regenerar s6 marcando "de · PoCItos" (p. ej. texto "¿El de Pocitos, decís?" o "¿El de... Pocitos?") y verificar con STT sin pistas. | MEDIA-ALTA |
| 3 | 3,47 | "Te anoto." (s1) se oye "Ya noto": en el MP4 y en la toma cruda la 1.ª alternativa es "ya noto"; en `assets/voice/s1.wav` el STT ni siquiera la reconoce. El recorte de `procesar.sh` (silenceremove a -38 dB + `atrim=start=0.022`) arranca s1 a -25 dB en los primeros 10 ms y -14 dB a los 10-20 ms: se come el ataque de la "T". Mismo síntoma de arranque cortado en a3 "Ese." (-21,5 dB en 0-10 ms), s6 (-24), a5 (-23,6, el STT oye "Hice me avisaste vos" a 43,6), s2 "¡Divino!" (-23,7), a4 (-27,6). Bajar el umbral del recorte inicial (-50 dB) o dejar 30-40 ms de pre-roll antes del fundido de 25 ms; para s1, otra toma. | MEDIA |
| 4 | 28,84 | "Cuando entre, te llega." (s4): el STT oye "te siga" / "te sigue" / "entretejida" (toma cruda y final). "te llega" queda borroso. Si se recorta como propongo abajo (solo "Cargada."), desaparece; si no, otra toma. | MEDIA |
| 5 | 4,1 / 28,5 | "Apenas entre algo" y "Cuando entre" salen con acento en la última ("entré", pasado) en todas las transcripciones. Leve: con subtítulo se entiende. | BAJA |
| 6 | 47,08 | "Comentá: AVISAME" se transcribe "Comenta avísame" (y una alternativa "menta avísame": el ataque de la "C" también está justo). El STT suele borrar el acento del voseo, así que no prueba nada, pero es la palabra que mide el reel: verificarla de oído (tiene que ser a-vi-SÁ-me, no a-VÍ-sa-me). | BAJA (verificar) |
| 7 | 31,12-34,94 | Q2i: 3,82 s en el mismo encuadre del monitor (cambia el contenido, pero es el plano más largo); y 1,65 s sin voz entre "el de Pocitos." (31,90) y "Cuatro lo buscaban." (33,55) esperando la cascada de "Aviso enviado". | MEDIA |
| 8 | 47,79-51,17 | Cierre (tarjeta "Comentá AVISAME") 3,38 s; la línea chica entra a 49,67. Vara ≤ ~3 s. | MEDIA |
| 9 | 45,6-47,08 | Q5: 1,48 s de ficha verde sin voz antes de que arranque "Comentá" (el plano entero dura 2,2 s y de 46,2 a 47,5 no pasa nada nuevo). | BAJA-MEDIA |
| 10 | 0,00-3,39 | P1 3,4 s en el mismo plano (la burbuja está desde el cuadro 0; Agustina habla todo el plano). Aceptable por ser el gancho, pero pasa los 3 s. | BAJA |
| 11 | 17,0 / 21,5-22,2 | La música está a ~23-28 LU debajo de la voz y en los huecos queda en -36/-42 LUFS en el MP4 (la pausita de antes de "Ese.", 17,0 s: -41,6 LUFS). El efecto pedido en el plan ("la música baja en Ese… se corta seca en esto.") casi no se percibe en un celular: no hay qué cortar. Subir la cama 4-6 dB en los tramos sin voz de la parte 1 (sigue sobrando margen: voz − resto ≥ +15 LU en casi todo). | BAJA |
| 12 | varios | Muestras a fondo de escala en las voces fuente: s5 26, s6 8, a1/a1c 3, s7 2 (pico 0,0 dBFS). En el MP4 no llegan a clipear (limitador + loudnorm), pero conviene rehacerlas con -1 dB de margen si se regeneran. | BAJA |
| 13 | 43,4-45,6 | El ritmo del remate de la parte 2 está bien ("¿El de Pocitos?" → señala → "Ese." → "Me avisaste vos." en contraplano). La pausa de comedia de la parte 1 también: 0,71 s entre "¿Dónde?" (fin 16,53) y "Ese." (17,24) con el señalar + push-in, y 1,28 s entre "inmobiliaria." (19,10) y "Silvana." de Diego (20,38) con el tic gris y el rótulo. | OK |

**SFX contra acciones visibles (hojas a 2 fps):** cubiertos: birome/papel, riiip y pegado del post-it, montaje (tic por mes,
pop por post-it, el que cae), vibra + atender (x2), ficha al panel, puerta + campanita + pasos (x2), señalar (x2), push-ins
(whoosh), ficha que se apaga (tick), silla y papelito de Diego, ladrido (P6 y Q3, dos ladridos), stinger + pops del cartel,
teclas por campo, Guardar + ding, monitor que gira, contador, "Aviso enviado" en cascada + ding, puerta del 3B, notificación,
toque en "Quiero visitarla" + ding, ALQUILADO (riiip + toque + campanita), pops de la tarjeta final. Falta solo el segundo rótulo
de Q5 ("Búsquedas activas: 63 · avisadas esta semana: 11", ~46,5 s) sin pop (BAJA). Muchos whooshes van a -46/-50 de techo
(≈ -42/-46 LUFS en el MP4): en un celular no se oyen; no es defecto, pero si se quiere "sonido de verdad" perceptible, subir
los whooshes de corte 3-4 dB (hay margen de sobra contra la voz).

**Lo que se oye contra guion.txt:** todas las líneas están y en orden (incluida la de don Alberto por el altavoz y la de Diego,
que el STT de corrido salteó pero oyó bien por tramo). "Me avisó otra inmobiliaria" se oye bien (17,5-18,5). Problemas: #2, #3, #4, #6.

## Recorte propuesto a ≤ 44 s (de 51,17 s), plano por plano

Todo se hace en las constantes `T.*` de gen.mjs; ninguna escena nueva. Ahorro estimado por punto:

| Plano | Hoy | Cambio | Ahorro |
|---|---|---|---|
| P1i (inserto post-it) | 0,85 s | 0,70 s (`T.p2 = T.p1i + 0.70`); se sigue leyendo "¡AVISAR!" | 0,15 |
| P3/P3b (don Alberto) | al1 3,23 s | usar **al1c** ("Silvana, te dejo el de Pocitos.") también en la parte 1; "2 dorm. · acepta mascotas" lo cuenta la ficha que pega Diego y el rótulo. Además las dos llamadas quedan idénticas (espejo). P3b arranca al terminar al1c. | 1,70 |
| P5c-P6 (pausa antes de Diego) | 0,78 + 0,42 | 0,55 + 0,30 (la pausa sigue en ~0,95 s, suficiente) | 0,35 |
| Q1 (búsqueda) | campos cada 0,20 s; s4 1,82 s | campos cada 0,12 s (`T.campo` … `i * 0.12`), y s4 solo **"Cargada."** (cortar en `pausa("s4")`): el panel ya dice "Le avisamos apenas entre una que coincida". Elimina el "te llega" borroso (#4). `Q1b` se va. | 1,6 |
| Q2i (el panel) | 3,82 s | filas cada 0,12, avisos cada 0,10 y **s5 arranca cuando el contador llega a 4** (`T.s5 = T.cuenta[1] + 0.05`, "Cuatro lo buscaban." sobre el panel en cascada; "Ya les llegó." con el último "Aviso enviado"). | 1,3 |
| Q3 (palier) | 4,12 s | `q3i = q3 + 0.40`, `toca = q3i + 0.60`, `q3b = visita + 0.35`; después del ladrido, `q4 = ladra2 + 0.30` | 0,9 |
| Q4 (puerta, jueves) | 2,16 s hasta "¿El de Pocitos?" | sin la apertura de puerta: Agustina ya en el umbral, `a2b = q4 + 0.08` (la campanita en q4); "¡Silvana! ¡Conseguí!" se mantiene (motiva "¿El de Pocitos?") | 0,35 |
| Q5 (ALQUILADO) | 2,19 s; s7 a q5 + 1,48 | s7 a `q5 + 0.90` (la ficha ya está verde a q5 + 0,55) | 0,6 |
| Z (cierre) | 3,38 s | con lo anterior la tarjeta cae en "AVISAME" igual; cola final 0,3 → 0,15 s y la línea chica a `DUR - 1.3`. Queda ~3,1 s | 0,15 |
| **Total** | | | **≈ 7,1 s → ≈ 44,0 s** |

El chiste no se toca: P1 entero, el montaje, "¡Silvana! ¡Conseguí!" / "¿Dónde?" / pausita / "Ese. Me avisó otra inmobiliaria." /
pausa / "Silvana. Se te cayó esto." + ladrido, el cartel (2,25 s, lo fija el audio del narrador) y el espejo de la parte 2.
Si hace falta más margen (o el recorte de Q1 no convence), la alternativa es sacar "¡Nos avisaron!" en Q3b (a4 0,99 s + ladrido):
el inserto del chat con "Visita agendada" ya lo cuenta; ahorra ~1,4 s.
Ojo al recortar: rehacer la mezcla (gen.mjs) y volver a medir voz − resto, porque al acercar s5 a la cascada los whooshes y el
ding de `T.env` quedan debajo de la voz (siguen con techo -42, sobra margen).
