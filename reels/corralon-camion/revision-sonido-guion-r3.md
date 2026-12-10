# corralon-camion · revisión de SONIDO Y RITMO + GUION Y DATOS · ronda 3 (final)

Revisor independiente, revisión desde cero. Sobre `renders/corralon-camion-final.mp4` (46,967 s, 1080x1920, 30 fps, AAC
48 kHz, 07:10) y los stems `assets/audio/stem-voz.wav` / `stem-resto.wav` / `mezcla.wav` (05:56). Las tomas de voz
(05:54) y `gen.mjs` (05:55) no cambiaron después de los stems: lo de las 06:29 (tiempos3d.js, compositions, index.html)
tiene los mismos T y DUR (46,9667, `LIMPIO = false`, `VER = ""`). El audio del mp4 es `mezcla.wav` +0,1 dB
(paso10-r3.log), así que **los stems están al día con el render**. Método: cuadros cada 0,5 s, tiras de 10-15 fps en cada
arranque de voz, en el cartel y en la pala; RMS de 50 ms y momentánea (400 ms) de los stems; Speech-to-Text de Google sin
pistas (es-UY y es-AR, 3 alternativas) sobre el mp4, el stem de voz y la toma cruda. No escuché el audio.

## Medidas
- Final: **I -14,0 LUFS**, **true peak -1,9 dBTP** (ebur128), pico de muestra -2,15 dB, flat factor 0, sin clipping. LRA 5,9 LU ✓.
- Voz contra resto (medir.py, ventanas pareadas de 0,5 s): mediana **+24,6 LU**. Marca dos tramos: 32,0 s (+5,6) y 38,5 s (+5,3).
  **Confirmado: es un artefacto de la ventana, no un problema de mezcla.**
  - 32,0 s: con RMS de 50 ms, "Suelto la pala." termina en 31,68 s (31,60: voz -25,3 / resto -37,7 = +12,3). La ventana de 400 ms
    que termina en 32,0 solo agarra la cola que se apaga. Mientras habla (31,2-31,8) la diferencia es de +13 a +23 LU.
  - 38,5 s (cuadro 38,9): "Gustavo, ¿no…" arranca en 38,85 s y ya está +10,9 en los primeros 50 ms y +23,9 en los siguientes.
    La ventana solo agarra el ataque. De 39,0 en adelante, de +18 a +28 LU.
  - Ninguna palabra queda a menos de +6 LU del resto ✓.
- Tramos sin voz (medir-sfx.py sobre el mp4): máximo **-32,2 LUFS** (27,5 s) ✓ (techo -31). Ningún efecto suelto pasa -31.
  Con voz encima, la cama (+9 dB de CAMA) llega a ~-29,5: es el mismo caso anotado en r2 #8, y la voz queda arriba igual.
- Voz real (stem, -45 dB): m1 0,13-3,49 · g2 3,62 · c3 4,93-8,57 · g4 8,64 / 9,31-10,24 · c5 11,36-12,86 · m6 13,56 · g7 15,42-16,05 ·
  m8 16,83-17,61 · t9 18,14 · nar 20,21-22,55 · g11 23,03 · m12 23,79 · g13 25,29-26,43 · m14 28,95 · p15 30,64-31,68 ·
  c16 33,56-35,97 · t17 38,86 · g18 41,19-41,71 / 42,04-42,87 · g19 44,05-46,78.
- **Pausas antes de los remates:** g4 (fin 10,24) → "Son todos eucaliptos." (11,36) = **1,12 s** de grúa con viento y motor, y la
  música cortada ✓. "¿Viste?" (fin 16,05) → "Al de al lado." (16,83) = **0,78 s** con pasos y puntas de pie ✓.
  "Ya no." → "Mandame la ubicación." = 0,33 s ✓.
- **Proporciones:** parte 1 0-20,15 (42,9 %), cartel 20,15-22,77 (2,62 s), **parte 2 + cierre 22,77-46,97 = 24,2 s = 51,5 %** ✓
  (r2 #2 resuelto). **Cierre 44,00 → 46,97 = 2,97 s** ✓. La tarjeta "Comentá REPARTO" entra en 44,0 y la voz en 44,05 ✓.
  Después de "corralón" quedan 0,19 s antes del loop (r2 #4 resuelto).
- **Planos de más de 3 s:** P1 dura 3,5 s, pero la burbuja cambia en 1,84 y hay push-in. Ningún otro plano pasa 3 s sin cambio
  (P3c 2,4 s · Q3c 2,8 s · cierre 2,97 s, con la línea chica en 44,9) ✓.
- **Burbujas sincronizadas** (tiras a 15 fps): "Sí." 8,67 (voz 8,64) ✓ · "Son todos eucaliptos." 11,47 (voz 11,36) ✓ · "Al de al
  lado." 16,80 (voz 16,83), se va en 17,73 (voz hasta 17,61) ✓ · "Era este eucalipto." 33,53 (voz 33,56) ✓ · "Ya no." se queda
  hasta "Mandame…" (42,04) ✓. Cartel: "más tarde…" entero hasta ~22,6 (el narrador termina en 22,55) y después el iris ✓
  (r2 #5 resuelto).
- **SFX con acción:** vibra con "Cacho llamando…" (4,55) · whoosh al celular y a la cabina · papel en la hoja (6,5) · pop del rótulo
  "La dirección: en un papel" · whoosh de la grúa · pasos y puntas de pie de Mónica · whoosh al cruzar la medianera · camión de P5
  (se ve al fondo) · pop y tics del rótulo de la plata · stinger y pops del cartel · tablet: toque, pin, ding, "Entrega agendada" ·
  notificación "Tu pedido salió" · **golpe metálico de la pala (30,48) cuando cae (30,4-30,5)** · camión, ding y pop del pin en Q3
  (32,5) · descarga de la batea + tierra · toque y obturador con el flash · notificación "Entregado" · madera con los codos de
  Tito (38,74) · tics y ding del panel · pops de REPARTO y de la línea chica ✓. La paleada y la birome ya no están (r2 #9 y #10) ✓.
- **Lo dicho contra el guion (STT sobre el mp4):** m1 ✓ · g2 ✓ · c3 "Gustavo, acá dice: después del eucalipto" ✓ · c5 "son todos
  eucaliptos" ✓ · m6 "llegó la arena" ✓ · g7 ✓ · m8 "al de al lado" ✓ · t9 ✓ · nar "un sistema de reparto más tarde" ✓ ·
  g11, m12, g13 ✓ · m14 "Pepe 10:40" ✓ · p15 "suelto la pala" ✓ · t17 ✓.
  - **c16 "Era este… eucalipto."**: primera alternativa **"era este eucalipto"** en el mp4 (0,92), en el stem y en la toma cruda.
    En el mp4, "será" ya no aparece ni entre las 3 alternativas. **r2 #3 resuelto.** Partes: "Era" 33,56-34,02 · "este"
    34,15-34,50 · "eucalipto" 34,77-35,97.
  - **g19 "Comentá REPARTO… corralón"**: "Comenta reparto y te mando cómo funciona para tu…" ✓ (el STT no marca el acento).
    "corralón" sale bien en la toma cruda y en el stem de voz. En el mp4 sale "corrale Honda / Corral Leona" (ver #3).
  - g4 y g18: ver #2 y #4.

## Guion y datos (verificado)
- **Cuadro 0:** "CORRALONES" gigante en verde y el chip "Martes, 10:05." sobre la escena ya en curso: Mónica al teléfono y Pepe
  abrazado a la pala ✓.
- **Números del caso coherentes:** "Salió a las ocho." → 10:05 → "10:30." la arena en lo de Tito. Rótulo "Arena regalada:
  $ 7.200 · Segundo viaje: sin cobrar": 3 m³ × $ 2.400 del pizarrón (se ve en 25,0) = $ 7.200, igual que la tablet. Parte 2:
  "Lunes, 18:00." encarga → "Martes, 8:00." "HOY 8:02 · Llega 10:40" → "10:38." → "10:41." → "Entregado 10:41" → panel
  "10:41 Casa Mónica · arena 3 m³". Rulo 20 portland y Susana arena 2 m³ igual que en la hoja de papel. "9 de 9 a la primera ·
  Segundos viajes: 0" sale de contar las 9 filas. Obra Tito arena 3 m³ a las 13:10 ✓. Sin estadísticas de mercado ✓.
- **Solución en pantalla y ≥ la mitad (51,5 %):** ubicación con pin, contacto y franja, "Entrega agendada", aviso al cliente con el
  camión en el mapa, el pin sobre UN eucalipto, foto y firma, "Entregado", panel del día. Se entiende qué se compra ✓.
- **Callback:** "Después del eucalipto." (en el mostrador) → "Mandame la ubicación." → el pin en un eucalipto → "Era este
  eucalipto." → Tito "¿no se te pierde otra arena?" / "Ya no. Mandame la ubicación." ✓.
- **"Comentá REPARTO"** en pantalla (44,0, REPARTO en el recuadro verde), en la voz y en la primera línea de descripcion.txt ✓.
  Línea "Agendá una videollamada gratis en scalerics.com (link en el perfil)" ✓. 6 hashtags ✓.
- **Cartel** "Un sistema de reparto más tarde…": no dice Scalerics ✓. Ni "bot", ni "chatbot", ni "agente de IA" en pantalla, voz
  ni descripción ✓. Marcas reales: ninguna en pantalla ni en la voz (Materiales Gustavo es inventado; "WhatsApp" aparece solo
  en el texto de la descripción, como en los reels anteriores de la serie) ✓.
- Voseo ("Mandame", "Comentá", "te mando", "Agendá") ✓. Scalerics en plural en la descripción ("Armamos") ✓. Sin rayas largas
  en compositions, descripcion.txt ni portada.json ✓. Ortografía de burbujas, chips, hoja, tablet, celulares, panel, rótulos y
  tarjeta: sin errores ✓.
- **Nadie mal parado:** el chiste es contra la dirección en un papel. Mónica es irónica sin agredir, Tito agradece de buena fe y
  después compra, y Gustavo queda como el que lo resolvió ✓. 84 palabras habladas ✓.
- **Créditos:** fuentes.md acredita todos los archivos que usa gen.mjs (pizzicato ×2, bsb-viento/camion/descarga/foto/hormigonera,
  calle-tramo, stinger, cero.mp3 con autor y link, vibra, pajaro, papel, zumbido, k-tierra-2/4, paso-0..4, madera-golpe,
  k-metal-medio-1, k-tick-1, k-motor-bajo, whoosh, whoosh-short, pop, notification, click-soft) ✓. También acredita bsb-pala y
  birome, que ya no suenan (sobra, no molesta).
- **portada.json (punto 7):** grande "¿Y la arena?" (3 palabras, entre signos) · chica "Martes, 10:05." · sello CORRALONES ·
  fondo #0b1220 · velo 11,18,32 · acento y sello #5ce611 · fondo_limpio con Pepe y Mónica llenando la mitad de arriba (no es
  un celular solo). Miré portada.png: sin texto del video asomando, todo dentro del recorte 4:5 ✓.

## Defectos

| # | Segundo | Gravedad | Defecto | Sugerencia |
|---|---|---|---|---|
| 1 | 0-46,97 | baja-media (decide el coordinador) | **Duración 47,0 s.** Pasa por 2 s el "~45 s" para diálogo con personajes y está lejos del "~30 s" del formato completo de 8d. Las proporciones y el ritmo están bien: no hay aire de más. | Entregar así (ya se recortó en r2), o anotarlo en "Hechos" para medir si la retención cae. |
| 2 | 8,64-10,24 | baja | **g4 "Sí. Después del eucalipto."** por el altavoz: el STT oye "Sí, después de **localito**" en el mp4 y también en el stem de voz. En la toma cruda empata 0,72/0,72. Es la toma con el filtro de teléfono, no la cama: con RMS de 50 ms la voz queda +23 a +31 LU sobre el resto. La burbuja lo muestra entero y c3 ya lo dijo claro un segundo antes. | Nada. Si se rehace algo de voz, una toma de g4 con "del eu-ca-lipto" más articulado. |
| 3 | 46,0-46,78 | baja | **"corralón"** en el mp4: el STT oye "corrale Honda / Corral Leona". En la toma cruda y en el stem de voz, la primera alternativa es "corralón". Lo ensucian el compresor del bus y el AAC, no la cama: la voz queda +15 a +25 LU sobre el resto. En pantalla está escrito "para tu corralón". | Nada (es la tarjeta y se lee). |
| 4 | 41,19-41,71 | baja | g18 "Ya no.": el STT alterna "ya no" y "Chano", también en la toma cruda. Es corto y rápido. La burbuja "Ya no." lo cubre. | Nada. |
| 5 | 0-46,97 | baja | **True peak -1,9 dBTP:** pasa el -1,5 de CLAUDE.md con 0,4 dB de margen, pero **paso10.sh salió con error** ("TRUE PEAK -1.9 > -2,0", el umbral que puso el propio constructor). El mp4 está completo y es válido (46,967 s, I -14,0). Que el coordinador no lo tome como un render roto. | Aceptar, o bajar `alimiter limit` 0,76 → 0,74 y re-correr solo gen.mjs + paso10 si quiere el margen de -2,0. No hace falta re-renderizar el video. |
| 6 | 30,40-30,64 | baja (opinable) | Pepe suelta la pala (cae 30,4-30,5, golpe 30,48 ✓ sincronizado) **antes** de decir "Suelto la pala." (30,64). Es el r2 #12, sin cambios. | Dejarlo: se entiende. |
| 7 | 26,37 | baja | La vibración "Mónica manda la ubicación" suena sobre Gustavo y la tablet: no se ve el celular de Mónica. Pasa como causa del pin que cae enseguida. | Nada, o moverla al toque de la tablet. |
| 8 | 13,46-20,15 | trivial | La hormigonera de Tito (-48, lejos) suena en P4/P5, pero en cuadro no hay ninguna girando (el plan la tenía). Pasa como ambiente de obra. | Nada. |
| 9 | fuentes.md | trivial | Sigue diciendo "el segundo viaje (2 horas de camión, sin cobrar), Pepe esperando desde las 8". El rótulo ahora es "Segundo viaje: sin cobrar", sin horas. Acredita bsb-pala y birome, que ya no se usan. | Actualizar la frase en la próxima pasada. No se ve. |

## Estado de lo marcado en r2
#1 duración (46,97 s, sigue: #1, ahora baja-media) · #2 solución ≥ mitad ✓ (51,5 %) · #3 "Era este" ✓ · #4 cola del loop ✓
(0,19 s; "corralón" a oído: #3) · #5 cartel ✓ · #6 g4 (cama −3 dB hecho; el STT sigue fallando por la toma: #2) · #7 true peak
(-1,9: #5) · #8 cama bajo voz (sin cambios, aceptable) · #9 paleada ✓ (sacada) · #10 birome ✓ (sacada) · #11 P1 3,5 s (con cambio,
ok) · #12 pala antes de la frase (#6) · #13 crédito de cero.mp3 ✓ · #14 portada (zoom 1,08 / foco 28 % / sello_top: lo
obligatorio se cumple, ok) · #15 "9:40" ✓ (no queda en plan.md ni en gen.mjs).

## Resumen
- Altas: 0. Medias: 0 (la duración, #1, queda como baja-media a criterio del coordinador). Bajas: 6. Triviales: 2.
- Mezcla: -14,0 LUFS, -1,9 dBTP, sin clipping, voz ≥ +6 LU en todos los tramos con habla. Los dos tramos que marca medir.py
  (32,0 y 38,5) son artefactos de la ventana de 400 ms sobre la cola y el ataque de una palabra; con 50 ms, la voz queda
  ≥ +11 LU. Huecos ≤ -32,2. Remates con pausa (1,12 s y 0,78 s), burbujas en sincronía y SFX en cada acción.
- Guion: CORRALONES en el cuadro 0, números del caso coherentes, solución 51,5 %, callback completo, REPARTO en pantalla, en la
  voz y en la descripción, videollamada, cartel sin Scalerics, sin "bot"/"agente de IA"/marcas, créditos completos, portada según
  el punto 7.

**Veredicto: SE ENTREGA** (en sonido y ritmo y en guion y datos). Ningún defecto bloquea. Solo hay que tener en cuenta que
paso10.sh terminó con código de error por el umbral propio de -2,0 dBTP (#5), aunque el mp4 final es válido y cumple CLAUDE.md.
