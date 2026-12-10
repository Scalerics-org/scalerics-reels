# corralon-camion · revisión de SONIDO Y RITMO + GUION Y DATOS · ronda 2

Revisor independiente. Sobre `renders/corralon-camion-final.mp4` (47,03 s, 30 fps, AAC 48 kHz, render 05:42) y los stems
`assets/audio/stem-voz.wav` / `stem-resto.wav` / `mezcla.wav` (04:41, la misma corrida de gen.mjs: mismas tomas de
`assets/voice`, 04:41). El audio del mp4 es `mezcla.wav` con ganancia 0 dB (paso10-r2.log): la resta mp4 − mezcla queda
27 dB abajo (solo el AAC), así que **los stems están al día con el render**. Cuadros con ffmpeg cada 0,5 s y tiras de
10-30 fps en cada acción con SFX y en cada arranque de voz. Transcripción de cada línea con Speech-to-Text de Google
(es-UY y es-AR, sin pistas y con pistas, sobre el mp4, el stem de voz y la toma cruda). No escuché el audio.

## Medidas
- Final: **I -14,0 LUFS** (loudnorm: -13,98), **true peak -1,51 dBTP** (ebur128 da "-1,5"; astats con 4× de sobremuestreo -1,51),
  pico de muestra -1,81 dB, 0 muestras recortadas, flat factor 0. LRA 5,1 LU. Pasa, por 0,01 dB (ver #7).
- Voz contra resto (medir.py, ventanas pareadas de 0,5 s): mediana **+24,3 LU**, mínimo **+11,5 LU** (criterio viejo +8,4).
  Ningún tramo con voz por debajo de +6 ✓.
- Tramos sin voz (medir-sfx.py sobre el mp4): máximo **-32,2 LUFS** (28,5 s) ✓ techo -31.
- Arranque real de cada línea (stem de voz, -40 dB): m1 0,13 · g2 3,83 · c3 5,28 · g4 9,09/9,77 · c5 11,84 · m6 14,09 ·
  m8 17,40 · t9 18,91 · nar 21,18 · g11 23,91 · m14 29,82 · c16 34,33 · t17 39,05 · g18 42,23 · g19 44,24 (fin 46,95).
- Pausas de remate: "Después del eucalipto." (fin 10,69) → "Son todos eucaliptos." (11,84) = **1,15 s** de grúa con viento y
  motor, la música cortada en 11,52 ✓. "¿Viste?" (fin ~16,60) → "Al de al lado." (17,40) = **0,80 s** con pasos y puntas de
  pie ✓ (r1 #3 resuelto). En c16, "Era este" 34,33-34,99, pausa 0,27 s, "eucalipto" 35,26-36,12 (0,86 s) ✓.
- Cierre: 44,18 → 47,03 = **2,85 s** ✓. Tarjeta "Comentá REPARTO" entra con "Comentá" (44,2) ✓ (r1 #9 resuelto).
- Burbujas en sincronía (tiras a 20 fps): "Gustavo." 5,25 (voz 5,28) ✓; "Son todos eucaliptos." 11,95 (voz 11,84, ya no
  se adelanta: r1 #11 resuelto) ✓; "Era este eucalipto." 34,25 (voz 34,33) ✓; "¡Gracias, Gustavo!" 18,86 (voz 18,91) ✓.
- SFX con acción, verificados en cuadros: vibración + "Cacho llamando…" 4,66 ✓; whoosh al celular y a la cabina ✓; papel en la
  hoja 6,94 ✓; grúa ✓; pasos de Mónica 15,9-16,7 y puntas 16,79 ✓; camión de P5 18,5-20,1 con el camión a la vista detrás de
  la medianera (18,36 y 20,0) ✓; stinger + pops del cartel ✓; tablet: toque, pin (27,67), ding, "Entrega agendada" 28,44 ✓;
  notificación "Tu pedido salió" 28,67 ✓; **la pala cae 31,1-31,4 y el golpe metálico suena en 31,34** ✓ (r1 #2 resuelto);
  camión y ding del pin en Q3 ✓; batea que se inclina 36,6-37,1 con la arena que cae 36,8-37,1 y `k-tierra-4` 37,07 ✓,
  la descarga se corta en 37,22 antes de la firma ✓ (r1 #14); **flash de la foto 37,71 con el obturador en 37,65** ✓ (r1 #4);
  "Entregado" 38,12 ✓; codos de Tito 38,96 ✓; tics y ding del panel ✓; pop en REPARTO y en la línea chica ✓.
- STT de cada línea en el render: todas textuales salvo g4, c16 y g19 (#3, #4, #6). m1 "abrazado a la pala" ✓, m6 "llegó la
  **arena**" ✓, c5 "son todos eucaliptos" ✓, m8 "al de al lado" ✓, nar "un sistema de reparto más tarde" ✓, m12 "después del
  eucalipto" ✓, m14 "Pepe 10:40" ✓, t17 ✓, g18 ✓.

## Guion y datos (verificado)
- Cuadro 0: "CORRALONES" gigante en el recuadro verde + chip "Martes, 10:05." sobre Mónica al teléfono y Pepe con la pala:
  escena en curso ✓ (r1 #6: ya no repite el 9:40 de dist-camion).
- Dolor con plata y horas coherentes: "Salió a las ocho." → chip "10:30." → la arena en lo de Tito; rótulo "Arena regalada:
  $ 7.200 · Segundo viaje: sin cobrar" (54-86 px, visible 19,03-21,11, 2,1 s: r1 #2 resuelto); 3 m³ × $ 2.400 del pizarrón
  (visible en 24,0) = $ 7.200, igual que la tablet. Parte 2: "HOY 8:02" con chip "Martes, 8:00.", "Llega 10:40", chip "10:38.",
  "10:41.", "Entregado 10:41", panel con 10:41 Casa Mónica, Rulo 20 portland y Susana arena 2 m³ igual que la hoja ✓.
  Sin estadísticas de mercado ✓.
- Se entiende qué se compra: ubicación con pin ("Ubicación ✓" apenas cae: r1 #11), contacto, recibe, franja, "Entrega
  agendada", aviso con el camión en el mapa, foto y firma, "Entregado", panel "9 de 9 a la primera · Segundos viajes: 0" ✓.
- Callback: "Después del eucalipto." → "Mandame la ubicación." → el pin en UN eucalipto → "Era este eucalipto." (Cacho de
  3/4: r1 #4 resuelto) → Tito "¿no se te pierde otra arena?" / "Ya no. Mandame la ubicación." ✓. En el panel "13:10 Obra
  Tito · arena 3 m³": ahora la compra ✓.
- "Comentá REPARTO": en pantalla (44,2, recuadro verde), en la voz y en la primera línea de descripcion.txt ✓. Línea de
  videollamada en la descripción ✓, 6 hashtags ✓.
- Cartel "Un sistema de reparto más tarde…" sin Scalerics ✓. Ni "bot" ni "agente de IA" en pantalla, voz ni descripción ✓.
  Sin marcas en pantalla (Materiales Gustavo inventado; "WhatsApp" solo en descripcion.txt, como dice el plan) ✓.
- Voseo ("Mandame", "Comentá", "te mando", "Agendá") ✓. Sin rayas largas en texto visible ni en descripcion/portada ✓.
- Ortografía de globos, rótulos, chips, hoja, tablet, celulares, panel y tarjeta: sin errores ("pedregullo" es el uruguayo) ✓.
- Nadie mal parado: el chiste es contra la hoja de papel; Tito agradece de buena fe y después compra ✓.
- fuentes.md acredita todos los SFX y la música que usa gen.mjs (r1 #1 resuelto), salvo el detalle de #13.
- portada.json: grande "¿Y la arena?" (3 palabras, entre signos), chica "Martes, 10:05.", sello CORRALONES, fondo #0b1220,
  velo 11,18,32, verde #5ce611, fondo_limpio con Pepe y Mónica llenando la mitad de arriba; todo dentro del recorte 4:5 ✓.

## Defectos

| # | Segundo | Gravedad | Defecto | Sugerencia |
|---|---|---|---|---|
| 1 | 0-47,03 | **media** | **Duración 47,0 s**: bajó de 48,4, pero sigue arriba del techo de ~45 s para diálogo con personajes (CLAUDE.md, "El guion"). | Decide el coordinador. Ver #2: si se recorta, que sea en la parte 1. |
| 2 | 0-23,63 / 23,63-47,03 | **media** | **La solución no llega a la mitad.** Problema 0-21,11 (21,1 s, 44,9 %), cartel 2,5 s, solución + cierre 23,63-47,03 = 23,4 s = **49,8 %**. Sin la tarjeta de cierre, la solución es 43,7 %. En r1 daba 51 %, pero los recortes de esta ronda fueron casi todos en la parte 2. Punto 3 de "ANTES QUE TODO": "la mitad del reel o más". | Recortar 1,0-1,5 s de la parte 1 sin tocar las pausas de los remates: la cola de P5 después de "¡Gracias, Gustavo!" (20,08 → 21,11, 1,0 s; el rótulo sigue legible con 0,6), el aire entre m1 y P2, y P3 antes de la hoja (5,11-6,96). Con eso queda en ~52 % y el reel en ~46 s. |
| 3 | 34,33-36,12 | **media (a confirmar a oído)** | **c16 "Era este… eucalipto."** En la toma cruda y en el render, el STT pone primero **"será este eucalipto"**, en es-UY y en es-AR. "era este eucalipto" sale como 3ª alternativa en la toma cruda y como 1ª solo en el stem de voz. El arranque tiene energía de agudos parecida a la "s" de "este". "Eucalipto" ya está bien (0,86 s, separado por 0,27 s): r1 #8 queda resuelto en esa parte. Si se oye "¿Será este eucalipto?", el remate pasa de certeza a duda. | Escuchar 34,3-34,6. Si arranca con "s", recortar los primeros ~40 ms de la toma o regenerar pidiendo "Era este…" con la "E" abierta. |
| 4 | 46,3-47,03 | baja (a confirmar a oído) | **El reel termina pegado a la última palabra.** "corralón" termina en 46,95 y el video en 47,03 (0,08 s de aire): con el loop de Instagram, la última sílaba choca con el cuadro 0. Además, en el render y en el stem de voz el STT oye "para tu **gorra Leona** / Corral Leona". En la toma cruda, y en la cruda con el compresor de la mezcla, oye "corralón": el final de la palabra se ensucia en la mezcla. | Sumar 0,15 s de cola en DUR (el cierre queda en 3,0 s) y escuchar "corralón" en la mezcla. Si se ensucia, bajar 2 dB la cama en los últimos 0,6 s. |
| 5 | 22,82-23,51 | baja | **Cartel:** "más tarde…" se lee completo solo entre 22,82 y 23,10. Se va en 23,15, cuando el narrador todavía dice "tarde" (termina en 23,51), y en 23,26 ya está el iris de Q1. | Que el texto se quede hasta ~23,45 y el iris arranque después del final de la voz. |
| 6 | 9,09-10,69 | baja | **g4 "Sí. Después del eucalipto." por el altavoz:** en el render, el STT oye "Sí, después de **localito**". En el stem de voz solo y en la toma cruda oye bien. La cama de P3 (motor, viento y música, el resto hasta -29 LUFS momentáneo en 10,0) tapa la voz filtrada de teléfono. La burbuja lo cubre sin sonido. Es la línea que arma el remate. | Bajar 2-3 dB la cama (música y motor) mientras habla g4, o hacer menos agresivo el pasaaltos (320 → 250 Hz). |
| 7 | 0-47,03 | baja | **True peak -1,51 dBTP:** pasa el -1,5 por 0,01 dB. La recompresión de Instagram (AAC otra vez) puede dejar overs. | Dejar margen: `alimiter limit` 0,8 → 0,78 (≈ -2,0 dBTP). El loudness no cambia. |
| 8 | 0,4 · 2,3 · 10,0 · 25,0 · 34,6 · 36,3 · 44,9 · 45,9 | baja | Con voz encima, el resto (cama + pops) llega a **-28,5/-29 LUFS** momentáneo (stem resto con la ganancia final). Por la CAMA +9 queda arriba del -31. La voz igual queda ≥ +11,5 LU y los huecos sin voz quedan en -32,2. Es el mismo caso que r1 #12, un poco más alto. | Solo anotarlo. Si se toca #4/#6, CAMA 9 → 7. |
| 9 | 18,43-18,93 | baja | `bsb-pala` (paleada en arena, 0,5 s) suena mientras la cámara cruza la medianera, y después Tito solo levanta la pala y saluda: no hay paleada en cuadro. Es lo mismo que r1 #6, ahora más corto. La hormigonera de P4/P5 (-48, de lejos) tampoco se ve, pero pasa como ambiente. | Moverla a cuando Tito levanta la pala (~18,55) o cambiarla por un golpe corto de pala en arena. |
| 10 | 37,32-37,72 | baja | La birome de la firma suena con la pantalla de firma fuera de cuadro: entre 37,19 y 37,88 Cacho le pasa el celular a Pepe, pero no se ve el dedo firmando. Está a -47 y casi no se oye. | Nada, o atrasarla al gesto de la mano de Pepe sobre el celular. |
| 11 | 0,0-3,64 | baja | P1 dura 3,6 s en un solo plano (push-in, y la burbuja cambia a la segunda mitad en 1,88). Pasa los 3 s por poco, pero hay cambio en pantalla. | Opcional: entra en el recorte de #2 (P2 0,1 s antes). |
| 12 | 31,1-31,49 | baja (opinable) | Pepe suelta la pala (cae entre 31,1 y 31,4, golpe en 31,34 ✓) **antes** de decir "Suelto la pala." (31,49). El gesto se adelanta a la frase. | Que la pala caiga sobre "pala" (~32,2), con el golpe ahí. Si no, dejarlo: se entiende igual. |
| 13 | fuentes.md | baja | `sfx/cero.mp3` no tiene autor ni link: dice "ver fuentes.md de corralon-presupuesto", y allá solo dice "Freesound, CC0". 8c pide autor, sitio y licencia. | Buscar el autor y el link de "[UI Sound] Approved" en Freesound y anotarlos. |
| 14 | portada.json | baja | Cambia zoom (1,08), foco (28 %) y sello_top respecto de `anotamelo` (1,0 / 30 %). El punto 7 dice que se cambien solo t, los textos y fondo_limpio. Igual queda bien y cumple todo lo obligatorio. | Nada (corralon-cuenta también usa sello_top) o volver a 1,0 / 30 % si el encuadre lo permite. |
| 15 | plan.md:3, gen.mjs:129 | trivial | Quedan dos "9:40" en el plan y en un comentario de gen.mjs. No se ven en pantalla. | Cambiar a 10:05 para que no confunda en la próxima corrección. |

## Estado de lo marcado en r1
- Sonido r1: #1 duración (48,4 → 47,0, sigue en #1) · #2 golpe de la pala ✓ · #3 pausa antes de "Al de al lado." ✓ · #4 flash ✓ ·
  #5 camión a la vista ✓ · #6 paleada (más corta, sigue: #9) · #7 push-in en la hoja ✓ (P3h 6,96-9,04, 2,1 s) · #8 c16 (eucalipto ✓,
  arranque: #3) · #9 tarjeta con "Comentá" ✓ · #10 "Comentá" a oído (el STT no marca acentos; sin cambios) · #11 ✓ · #12 sigue (#8) ·
  #13 pasos ✓ · #14 descarga cortada ✓.
- Guion r1: #1 créditos ✓ (salvo #13) · #2 rótulo de la plata ✓ · #3 ícono de teléfono en "Sí. Después del eucalipto." y "¿Viste?" ✓ ·
  #4 Cacho de 3/4 ✓ · #5 a oído (#3, #4) · #6 10:05 ✓ · #7 portada ✓ · #8 panel en la tablet de Q5 ✓ · #9 chip "Martes, 18:00." ✓ ·
  #10 hoja: "m³" entero y "frente a la cancha" visible ✓ · #11 "Ubicación ✓" ✓ · #12 descripción ✓ · #13 duración (#1) · #14 ok.

## Resumen
- Altas: 0.
- Medias: 3. #1 duración de 47 s. #2 la solución en 49,8 %: no llega a la mitad, se arregla recortando la parte 1. #3 "Era
  este" puede sonar "Será este": hay que escucharlo.
- Bajas: 11. Trivial: 1.
- La mezcla pasa en lo técnico: -14 LUFS, -1,51 dBTP, voz ≥ +11,5 LU, huecos ≤ -32,2. Los remates respiran (1,15 s y 0,8 s),
  las burbujas y los SFX van sincronizados, y el guion cumple "ANTES QUE TODO", 8c y 8d. Antes de entregar: decidir #1/#2 y
  escuchar #3 y #4.
