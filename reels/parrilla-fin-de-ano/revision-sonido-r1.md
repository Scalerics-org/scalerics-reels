# parrilla-fin-de-ano · revisión de sonido y ritmo · ronda 1 (revisor independiente)

Material: `renders/parrilla-fin-de-ano-final.mp4` (50,37 s, AAC 48 kHz estéreo), `assets/audio/mezcla.wav`, `stem-voz.wav` /
`stem-resto.wav` (09:45, la mezcla del render 09:49-10:25), `assets/voice/*.wav`, `partes/rec/15-raul-{a,b,c}.wav`,
`partes/rec/17-raul-*.wav`, `gen.mjs`, `assets/tiempos3d.js` (T y LEN reales).
Medido con ffmpeg (ebur128, astats), envolventes RMS de 20-50 ms, f0/centroide/ZCR por cuadros de 20 ms (numpy), STT con
`herramientas/tiempos.mjs` (cada voz suelta con su texto como pista y con un guion neutro sin pista, y tramos sacados del mp4).
Cuadros: hojas a 2 fps y tiras a 10 fps alrededor de cada burbuja de voz y de Q3.
**No se escuchó con oído humano: todo es por niveles, envolvente, tono y STT.**

## Veredicto
Mezcla técnicamente en regla: loudness, picos, voz sobre el resto y techo por efecto cumplen. Ninguna voz mal pronunciada
en el mp4. Lo que no llega: **duración 50,4 s** (CLAUDE.md: diálogos hasta ~45 s). Con los recortes de aire de abajo baja
a ~48,3 s sin tocar el chiste. Para llegar a ~45 hay que sacar una línea, y eso lo decide el coordinador. **"Ya sé."**
anda en contexto, pero la toma c es mejor (ver M2). **Sin defectos ALTOS.**

## Lo que pasa (medido)
- **Integrado -14,0 LUFS**, **true peak -2,2 dBTP**, muestra -2,22 dBFS, flat factor 0, 2 muestras en el pico: sin clipping.
  LRA 9,1 LU. `mezcla.wav` -14,0 LUFS / -2,3 dBTP. El render crudo, -14,1.
- **Voz contra música + SFX** (`medir.py`, ventanas pareadas de 400 ms por tramo de 0,5 s): mínimo **+6,3 LU**, en 35,5 s.
  Ese tramo es la cola de "vegetarianos" (-28 LUFS momentáneo, la voz ya terminó en 35,15) contra el aviso de Q3: no es
  habla. Mientras alguien habla, la voz queda entre **+20 y +41 LU** (peor 28,5 s: +20, el ding de "Seña paga" justo antes de
  "Después te confirmo."). El "criterio viejo" (+2,1) sale del mismo tramo de cola, no de habla.
- **Techo por efecto** (`medir-sfx.py` sobre el mp4, tramos sin voz): máximo **-31,2 LUFS** (14,0 s el contador / campanita;
  31,5 s las confirmaciones de Q2). Ninguno pasa de -31.
- **Nivel por parlamento** (máximo momentáneo en el mp4): de -11,0 (narrador) a -14,2. Parejo.
- **Música:** no se encima. Hay cuatro tramos de pizzicato: 0-18,02, 19,93-21,68, el cartel y 24,38-fin. No hay copias
  dobles como en parrilla-comanda.
- **Pausa antes de "Muchos eran el lunes."**: "¿Hacés precio?" termina en 17,52 y el remate arranca en 18,47, o sea **0,95 s**.
  En el mp4 el tramo 17,50-18,45 queda en -41 a -48 dBFS RMS (solo el salón). La música se va de 17,72 a 18,02, el plano de
  las 12 sillas dura 17,60-18,35 y el corte a Raúl llega 0,12 s antes de la voz. Funciona: **no tocar.**
- **Burbujas contra voz** (tiras a 10 fps): "¿Y la seña?" aparece en 3,70 (voz 3,66), "Muchos eran el lunes." en 18,50
  (voz 18,47), "¡Raúl! ¡Somos dieciocho!" en 38,70 (38,70), "Ya sé." en 40,60 (40,58). Q3: aviso 35,80, cocina 36,20,
  libres 36,65, grupo de 8 37,00 y grupo de 4 37,30, todos con su SFX en el mismo cuadro (±1 cuadro). Todas las burbujas
  dicen lo que se oye.
- **¿Se oyen las acciones?** En los tramos sin voz se oyen todas: tiza P1d, tics y toques del chat P2, whoosh + golpe del
  cajón 7,30, tic del chip, pops de las burbujas de Leandro, trapo 9,2/9,45, campanita 12,90, los tics del contador
  13,1-14,24 (en el agudo quedan ~10 dB sobre el salón: suaves pero se oyen, y frenan en 18), los pops de los rótulos, el
  stinger, los pops del cartel, el toque de "Pagar seña" 28,40 y el ding de "Seña paga" 28,62, vibración + tic de cada
  confirmación en Q2, todo Q3, campanita Q4 38,50, pinza 40,51, toque de Raúl 44,50, vibración + notificación 45,77, pop
  de GRUPOS 47,52 y el de la línea final 49,07. Quedan debajo de una voz, unos 27-31 dB abajo, o sea inaudibles: la
  notificación del link en 27,55 (debajo de "Te mando el link.") y la tiza de "18 / 3 VEG." en 33,67-35,2 (debajo de
  "Dieciocho. Tres vegetarianos."). Ver B3.
- **STT** (con pista / neutro / tramo del mp4):
  - "Raúl, la cena de fin de año. Somos treinta.": ok / ok / ok (P1 y Q1).
  - "Después te confirmo." (v01b): ok / **"tipos de confirmo"** / ok en P1 y en Q1. Ver B4.
  - "¿Y la seña?" ok · "¿Cuántos son?" ok (en Q2b, "Cuánto son") · "Entre veintiocho y vegetarianos." ok ·
    "Raúl, somos muchos. ¿Hacés precio?" ok.
  - **"Muchos eran el lunes."**: suelta ok/ok. **En el mp4: "muchos serán el lunes".** Ver B1.
  - Narrador "Una reserva con seña más tarde." ok en las tres · "Te mando el link." ok · "Confirma cada uno." ok.
  - "Dieciocho. Tres vegetarianos.": "18.3 vegetarianos" en las tres. Ver B2.
  - "¡Raúl! ¡Somos dieciocho!" ok · "¡El año que viene, cuarenta! Después te confirmo." ok · "Ya te llegó el link." ok.
  - **"Ya sé." (v15 = toma b)**: suelta "siase" con y sin pista, y lo mismo en las tres tomas crudas. **En el mp4, con
    "¡Raúl! ¡Somos dieciocho!" antes: "Ya sé."**. Ver M2.
  - **"Comentá GRUPOS…" (v17)**: el STT escribe "Comenta grupos y te mando cómo funciona para tu parrilla" en todos los
    casos (el STT no pone tildes de voseo). El f0 confirma voseo: "co-men" 0,02-0,26 a 130-148 Hz, cierre de la /t/
    0,26-0,28, **"tá" 0,28-0,40 a 242 Hz y el cuadro más fuerte (-12,8 dB)**. "GRUPOS" se oye entero (/gr/ 0,42, "pos"
    0,66-0,90, la /s/ clara). Correcto: **no regenerar.**

## Defectos

### Gravedad alta
Ninguno.

### Gravedad media
M1. **0-50,37 · duración 50,4 s** (CLAUDE.md: "con diálogos y personajes, hasta ~120 palabras y ~45 s"; 03-11: 62 s "muy
   largo", 30 s "me gustó más"). Hay aire mudo que se puede recortar sin perder ningún remate (tabla de abajo, ~2,0 s →
   ~48,3 s). Llegar a ~45 obliga a sacar texto (opciones al final). Escenas de más de 3 s: P1 3,54 (cambia la burbuja en
   2,6), P4d 3,33 (los rótulos en 20,03 y 20,43), Q3 3,00 (cambia algo cada 0,3-0,45 s) y C 3,25. Ninguna queda quieta más
   de ~2,5 s: P3b 10,56-12,85 es un primer plano con burbuja y Q5 41,86-44,40 es Leandro saludando con una línea larga.
M2. **40,58 · "Ya sé." (toma b)**. En el mp4 se entiende, por el contexto y la burbuja, pero la toma tiene dos problemas
   medibles:
   (a) la /ʃ/ del sheísmo ("sha") dura 60 ms y está a -25/-40 dB, contra -12 dB de la vocal: casi no se oye, y por eso el
   STT oye "ia-se" ("siase");
   (b) la entonación: "ya" a **220 Hz** y "sé" a **96-124 Hz**, una octava abajo. Iapetus habla a ~100-150 Hz, así que
   suena a un "¡YA sé!" exclamado, no a la "media sonrisa tranquila" del tono pedido.
   La **toma c** (`partes/rec/15-raul-c.wav`, 0,66 s) tiene la /ʃ/ en 110 ms a -15/-20 dB (centroide 4,1 kHz, un "sha"
   claro), "ya" a 145 Hz y "sé" a 150→130 Hz: llana, seca, tranquila. La toma a sube al final (~195 Hz) y suena a pregunta.
   **Arreglo:** `V15=15-raul-c bash partes/procesar.sh` (ya trae CS, sin atempo) y `node gen.mjs`. Es 0,08 s más corta y
   no corre nada. El STT de la c también va a escribir "siase", porque es sheísmo: el criterio es la /ʃ/ audible, no el
   texto del STT.

### Gravedad baja
B1. **18,47 · "Muchos eran el lunes." se liga en "muchoseran"**. En v07, la /s/ de "muchos" (0,38-0,46) entra directo en
   "eran" (0,48) sin corte, y en el mp4 el STT oye "muchos **serán** el lunes". La burbuja dice el texto y en rioplatense
   la liga es natural, así que se entiende. Pero es el remate: si se regenera por otra cosa, que la toma tenga una
   microcesura (≥ 80 ms) después de "muchos". Las tomas a y c duran 1,73-1,74 s: verificar si traen ese corte antes de
   pagar 0,3 s.
B2. **33,32 · "Dieciocho. Tres vegetarianos." sale "18.3 vegetarianos"** en las tres pasadas de STT. La compresión de
   silencios (CS, 0,12 s) más atempo 1,1 deja el punto en ~0,1 s. Con la tiza escribiendo "18 / 3 VEG." se entiende, pero
   el procesado de v13 podría dejar 0,25 s entre "dieciocho" y "tres" (`stop_silence=0.25` solo para v13): +0,13 s.
B3. **27,55 y 33,67-35,2 · dos acciones inaudibles debajo de la voz**: la notificación del link en el celular de Leandro
   (debajo de "Te mando el link.") y la tiza de "18 / 3 VEG." (debajo de "Dieciocho…"), las dos 27-31 dB por debajo de la
   voz. Hay margen de sobra (+20 LU como mínimo), así que se pueden subir 5-6 dB sin bajar de 6 LU. Otra opción: correr la
   noti a `T.q1i + 0.02` (antes de la voz, que arranca en 27,20) y la tiza a `T.v13 + LEN.v13 - 0.4` (que el último trazo
   caiga después de la voz).
B4. **2,60 y 28,72 · "Después te confirmo." (v01b)**: sin pista el STT oye "tipos de confirmo": "Des" queda débil con el
   atempo 1,1. En el mp4 se oye bien las dos veces. Nada que hacer, salvo bajar el atempo a 1,05 si se regenera.
B5. **40,41 → 40,58 · "¡Somos dieciocho!" / "Ya sé." con 0,17 s entre medio** (el corte en 40,46). El "Ya sé." es el
   remate de la parte 2 y llega pisando. Un tiempo de 0,3-0,35 s (Raúl sin levantar la vista) lo haría pegar más:
   `T.v15 = T.q4b + 0.3` (+0,18 s, que se compensa con los recortes de abajo).
B6. **45,72-47,12 · Q5c: "Fabián se ríe"** (SPEC) no tiene sonido. Una risa corta de Fabián (Achird, 0,4 s, a -6 dB de las
   voces) en 46,0 llenaría el hueco mudo de 45,67-47,22 y remataría "Ya te llegó el link.". Opcional.

## Plan de recorte de aire (sin tocar la pausa de 17,52-18,47 ni el cartel)
| # | tramo (s) | cambio en `gen.mjs` | ahorro | qué se pierde |
|---|---|---|---|---|
| 1 | P2 7,35-8,60 | `T.p3 = T.rotKg + 0.85` (era 1.25) | 0,40 | espera con el rótulo "Asado para 30: 15 kg" (queda 0,85 s, se lee) |
| 2 | P3 8,60-9,90 | `T.v04 = T.p3 + 1.1` (1.3) | 0,20 | nada: la última burbuja (+0,74) y el trapo (+0,55/+1,05) siguen antes de la voz |
| 3 | P4 14,21-15,36 | `T.p4b = T.rot30 + 0.9` (1.25) | 0,35 | espera con el 18 quieto; el rótulo "30 cubiertos / 18 personas" queda 0,9 s |
| 4 | P4d 20,43-21,68 | `P1 = T.rotV2 + 1.0` (1.25) | 0,25 | el segundo rótulo queda 1,0 s y el primero 1,4 |
| | **parte 1** | | **1,20** | 24,38 → 23,18 |
| 5 | Q3 37,65-38,45 | `T.q4 = T.q3 + 2.75` (3.0) | 0,25 | "30 lugares vendidos ✓" queda 0,55 s + el corte (es la frase final del panel: no bajar de 0,5) |
| 6 | Q4b 41,32-41,86 | `T.q5 = T.rotQ4b + 1.1` (1.3) | 0,20 | nada |
| 7 | Q5c 45,72-47,12 | `T.c = T.q5c + 1.2` (1.4) | 0,20 | el aviso "Cena de fin de año 2027" queda 1,0 s (si se suma la risa de B6, dejar 1.4) |
| | **parte 2** | | **0,65** (−0,18 si se hace B5, +0,13 si B2) | 26,0 → ~25,3 |
| | **total** | | **~1,85-2,0** | **50,37 → ~48,4 s** (solución ~52 %) |

Los SFX cuelgan de `T`, así que se corren solos. Revisar los offsets propios de la 3D (cámaras e insertos).

**Para bajar a ~45 s hay que sacar texto** (elige el coordinador; en orden de menos a más costo para el chiste):
- a. Q2b sin repetir "¿Cuántos son?": Fabián escribe y Raúl dice directo "Dieciocho. Tres vegetarianos." (≈ −0,8 s). Se
  pierde el espejo de P3, pero la pizarra lo hace igual.
- b. Q1 con el espejo corto: solo "Somos treinta." (cortar v01a desde "Somos", ≈ −1,3 s). El chip "Lunes 7, 11:00." y el
  mismo encuadre ya dicen "lo mismo de antes".
- c. Sacar "Confirma cada uno." (Q1c, −1,4 s): el rótulo de Q2 lo dice, pero se pierde el contrapunto con "Después te
  confirmo.". No recomendado.
Con 1-4 + a + b: ~46,3 s. Con c también: ~44,9 s.
