# taller-quien-autorizo · revisión de sonido, ritmo, guion y datos · ronda 2 (16-12)

Revisor independiente. No arreglé nada ni hice commits. No abrí Chrome. No corrí `tiempos.mjs`: el "oyó:" sale de
`partes/rec/medidas.tsv`. Medido sobre `renders/taller-quien-autorizo-final.mp4` (51,008 s). Los stems
`assets/audio/stem-voz.wav` / `stem-resto.wav` y `mezcla.wav` (10:43) están al día con el mp4: correlación del audio
del mp4 contra `mezcla.wav` 0,998-1,000 en cada tramo de 5 s, desfase 0.

## Veredicto
**No se entrega así: hay un defecto ALTO nuevo.** En la corrección r1 un comentario se tragó dos parlamentos:
"Te llamé cinco veces." (o8) y "¿Y por qué no las cambiaste?" (w9) **no suenan en el mp4**. Son el armado del remate.
El resto de lo de r1 quedó bien corregido. Lo de o13 suena a voseo según la forma de onda.

## NUEVO · ALTA · 14,77-18,30 · o8 y w9 mudos en el mp4
`gen.mjs` línea 381:
```
voz("w7", T.w7, 0.5);   // (r1) +1,5 dB: es un llamado voz("o8", T.o8); voz("w9", T.w9);
```
`voz("o8"…)` y `voz("w9"…)` quedaron dentro del comentario `//`. Medido:
- mp4, integrada por parlamento: o8 (14,87-16,18) **-38,9 LUFS**, w9 (16,28-17,42) **-34,6 LUFS** (el resto de las
  líneas, de -11,6 a -15,3). Momentánea del mp4 entre 14,8 y 18,2: de -34 a -43 LUFS: solo música y calle.
- stem-voz: digital silence (-180 dB) de 14,80 a 18,15.
- Por eso `medir-sfx.py` marca 15,5-17,5 como "sin voz", y `medir.py` no lo ve.

Efecto: después de "¡Óscar! ¿Todavía arriba?" hay **3,5 s sin voz** con las bocas moviéndose (ENV de o8/w9 está) y las
burbujas en pantalla. Con sonido, el remate "¡Si yo siempre digo que sí!" llega sin la pregunta que lo arma, y la
pausa de 0,75 s se pierde dentro de un hueco de 3,5 s. Como tampoco entran en `VOZ`, la cama no hace duck ahí y
HUECO_K la baja.
**Corrección:** partir la línea:
```
voz("w7", T.w7, 0.5);   // (r1) +1,5 dB: es un llamado
voz("o8", T.o8); voz("w9", T.w9);
```
Después: `node gen.mjs` (audio), `MEDIR=1 node gen.mjs`, `python3 medir.py`, y el render y `paso10.sh` otra vez. Como
el video no cambia, alcanza con cambiar la pista: el único audio de `index.html` es `assets/audio/mezcla.wav`. Volver a
medir I, TP, el mínimo voz-resto y `medir-sfx.py` sobre el mp4 nuevo. Ojo: `ganancia.txt` va a cambiar porque entran
2,4 s más de voz.

## Números del mp4 final (con el bug)
| Medida | Valor | Vara | |
|---|---|---|---|
| Integrada | -14,0 LUFS | -14 | ✓ |
| True peak / sample peak | -2,7 / -2,7 dBFS | ≤ -1,5 | ✓ |
| Clipping | flat factor 0, 1 muestra en el pico de -2,68 dBFS | 0 | ✓ |
| LRA | 6,6 LU | — | |
| Voz sobre resto (medir.py, tramos de 0,5 s, ventanas pareadas) | mediana 29,1 LU; mínimo 4,7 LU en 30,5 s | ≥ 6 | ✓ (*) |
| Máximo sin voz (medir-sfx.py sobre el mp4) | -31,3 LUFS (35,5 s, el chat) | ≤ -31 | ✓ (justo) |
| Duración | 51,0 s | ~45 | aceptado por el coordinador |
| Parte 2 + cierre | 25,50 / 51,00 = **50,0 %** | ≥ 50 % | ✓ (justo) |
| Cierre | 47,99-51,00 = 3,01 s; tarjeta desde "Comentá" 48,09, 2,91 s | ≤ 3 | ✓ |

(*) Falso positivo en 30,5 s: lo revisé en tramos de 50 ms. o13 termina en 30,20 (stem-voz a -70 dB en 30,20 y digital
silence desde 30,25). La ventana de 400 ms de 30,5 agarra la cola contra el obturador (-31/-34). No hay voz real en
ese tramo.

Loudness por línea en el mp4: m1 -13,0 · o2 -13,0 · m3 -11,7 · w4 -12,9 · o5 -13,0 · m6 -13,7 · w7 -15,1 · **o8 -38,9** ·
**w9 -34,6** · w10 -11,9 · w11 -15,3 · narrador -13,0 · m1b -13,1 · o13 -12,9 · m14 -11,6 · w15 -12,6 · w16 -13,7 ·
o17 -14,6 · w18 -14,0 · o19 -12,7 · o20 -13,6.

## Defectos de r1 (sonido), uno por uno
| # r1 | Estado | Detalle |
|---|---|---|
| 1 duración 54,6 | **Corregido en parte** | 51,0 s. Sigue arriba de ~45; lo aceptó el coordinador. Los planos y la proporción están bien. |
| 2 pops del cartel | **Corregido** | `pop(P1 + d + 0.02)` con d en MAS (1,53) y MAS+0,18 cae junto con las letras de "más tarde…" (`t0 = MAS + …`). |
| 3 SFX del gag casi inaudibles | **Corregido** | vibra -34/-35, tono -36/-37, más el tono de P3l. En el mp4: P1v 3,5 s a -33,5 LUFS (antes -35/-36). |
| 4 pozos en los huecos | **Corregido** | HUECO_K 0,3: los huecos quedan entre -31,3 y -36 LUFS. El máximo -31,3 está a 0,3 LU del techo: no subir más. |
| 5 empalme de o17 | **Corregido** | En `assets/voice/o17.wav`, el silencio de 0,471-0,742 retoma con 1 ms a ≤ 0,0001 y un salto máximo de 0,0000: sin click. |
| 6 empalme de w11 | **Corregido** | Los dos silencios (0,548-0,647 y 1,314-1,545) retoman con fundido: salto ≤ 0,0001, sin click. |
| 7 niveles dispares | **Mejoró, queda leve** | m3 -11,7 (r1: -11,1) y m14 -11,6 siguen 1,5 LU arriba. w7 -15,1 (r1: -16,3) y w11 -15,3 siguen siendo las más bajas, aunque w7 es un llamado. Baja: w7 +1 y w11 +1 más. |
| 8 susurro w15 | **Sin efecto medible** | w15 -12,6 LUFS, lo mismo que en r1. Sigue más fuerte que el diálogo normal (-13). Baja: -1,5 dB más (con el murmullo a -46 sigue > 6 LU). |
| 9 cierre 3,24 s | **Corregido** | 3,01 s. |
| 10 burbuja de Graciela en Q2 | **Corregido** | 32,68-33,45 = 0,77 s. |
| 11 burbujas en dos tiempos | **Corregido** | P3 es un plano solo. Q4i 43,02 = o17 + CORTE 0,75 + 0,02. |
| 12 burbuja de Maxi | Aceptado | Sin cambios; el rótulo lo cubre. |
| 13 salto a las 18:10 sin sonido | **Corregido** | whoosh + 3 tics en Q4 (40,02). |
| 14 el elevador no suena | **Corregido** | `elevador.wav` en q1t + 0,3 (31,13), techo -45, fuera de cuadro. |
| 15 puño y tono saliente | **Corregido** | `k-cloth_2` en w18 - 0,1; `tono(T.tonoW)` en 19,89. |
| 16 el texto del cartel se iba antes de "tarde." | **Corregido** | Sale en dur - 0,14 = 2,49 del cartel; "tarde." termina en ~2,41. |

## Defectos de r1 (guion y datos), uno por uno
| # r1 | Estado | Detalle |
|---|---|---|
| 1 o13 con tuteo | **Corregido (sin oído humano)** | Ver "o13" abajo. |
| 2 Daniel no se leía | **Corregido** | P2d 10,90-11,52 con frenada, burbuja, motor y pop. Su burbuja dura 0,56 s, pero repite el texto de Graciela, que se leyó 1,5 s antes. Baja, aceptable. |
| 3 proporción de la solución | **Corregido** | 50,0 % justo: cualquier recorte de la parte 2 la tira abajo. |
| 4 duración | En parte | 51,0 s (ver sonido #1). |
| 5 talleres saturado | Para Hechos | Anotarlo como pidió r1. |
| 6 línea chica | **Corregido** | "Lo que encontrás en el elevador, / aprobado por WhatsApp, con foto". |
| 7 cierre | **Corregido** | 3,01 s. |
| 8 "queda con hora" | Se dejó | Aceptable: el inserto "10:42" lo explica. |
| 9 "Esperando · 10:35" | **Corregido** | "Enviado 10:35". |
| 10 continuidad de Daniel | **Corregido** | El renglón pasó a Graciela (SAF 2290, filtro de aire $ 1.900, "Solo lo pedido 10:20", entró a las 10:00 ✓). |
| 11 rechazada + 6 perdidas | **Corregido** | "llamando…" con "5 llamadas perdidas", y después "Llamada rechazada" sola. |
| 12 m14 / o8 de oído | Sigue sin oído | m14 sin cambios. o8 hoy no suena (bug nuevo). |
| 13 portada | **json corregido; falta el png** | chica "Pastillas en el hierro.", grande "¿Quién te autorizó?" (3 palabras, entre signos), sello TALLERES, navy, velo, verde, fondo_limpio P1 ✓. **`portada.png` no existe todavía** (paso 10b): generarla y mirarla en el recorte 4:5. |
| 14 guion.txt al día | **Corregido** | Tiene los recortes, Daniel, Q3 sin la reunión, la línea chica nueva y los tiempos r1. |
| 15 cuadro 0 | Es de arte | No lo evalúo acá. |

## o13 "Sacale foto y bajá el auto."
- medidas.tsv: `13-oscar-f 1.69 oyó: sacale foto y baja el auto`. Están las 5 palabras y en orden. La tilde que falta
  es el sesgo de siempre del STT: tampoco la pone en "Comentá". Las tomas d ("bájale Auto") y e ("baja la Auto") se
  descartaron bien.
- Forma de onda y F0 de `assets/voice/o13.wav` (ventanas de 20 ms):
  - "sa-CA-le": la "ca" está en 0,22-0,38 con F0 de 205 Hz (pico de la frase), sobre "sa" a ~125 Hz. Es la llana del
    voseo ✓.
  - "ba-JÁ": la "ba" está en 0,88-1,02 con F0 de **100-113 Hz** (valle). La "j" sorda va de 1,04 a 1,12. La "já" está
    en 1,14-1,22 con F0 que **sube a 161 Hz** y la misma energía que la "ba" (-12 contra -11 dB). Después, "el au-to"
    cae a ~90 Hz.
  - El acento tonal está en la "já", no en la "ba": suena a **"bajá" (voseo)**, no a "baja" (tú/imperativo de baja).
- **Estado: corregido.** Gravedad residual baja: conviene que alguien la escuche, porque no la oyó nadie.
- Burbuja `["Sacale [foto]", "y bajá el auto."]`, guion.txt y partes/13-oscar.txt coinciden ✓.

## Planos, pausas y SFX por acción
- Todos los planos ≤ 3 s: P1 3,02 (con push-in y la etiqueta en 1,99), Q1 2,96 (rótulo adentro), Q3t→Q4 2,70 (panel y
  rótulo adentro). El resto, entre 0,42 y 2,11 s. ✓
- Pausa del remate: con w9 restituido, de 17,42 (fin de w9) a ~18,40 (arranca w10) quedan **~0,98 s**, con la música
  cortada seca en 17,52. Hoy (con el bug) no existe como pausa. Re-verificar después del arreglo.
- Huecos largos sin voz en la parte 2: 30,21-33,45 (3,2 s: foto, tablet, Enviar, Q2) y 37,20-40,12 (2,9 s: tablet,
  panel, rótulo). Tienen SFX en cada cambio y no pasan de -31,3. Baja, aceptable.
- SFX en cada acción visible ✓: linterna, neumática, glitch de la etiqueta, tono y vibra, whoosh del recuerdo, papel
  de la boleta, tics del reloj, motor y pop de Daniel, auto-pasa, pasos de Walter, click al marcar, tono, vibra, click
  al cortar, stinger y pops del cartel, obturador, pops de la tablet, elevador, toque y ding de Enviar, noti, toque y
  ding de Aprobar, ding del atril, plástico del panel, ding del rótulo, whoosh y tics de las 18:10, plástico de la
  tablet que gira, cloth del puño, pop de APROBADO. Faltan dos chicos (baja): Walter que guarda el celular en P3u
  (22,23) y el compañero que gira en Q3w (36,24). Opcional: `k-cloth_1`, techo -46.

## Coherencia de textos y datos
- guion.txt = burbujas = gen.mjs (las 20 líneas): ✓.
- Rótulos: "Elevador parado: 8 h 30 min" (9:40 → 18:10 ✓) · "2 autos que no entraron: $ 31.200" (9.200 + 22.000 ✓) ·
  "Foto, repuesto y precio, en la orden" · "Mientras esperaba, el elevador trabajó / Elevador parado: 0 horas" ✓.
- Orden: $ 7.300 · $ 6.800 + $ 2.400 = $ 9.200 · total $ 16.500 ✓. Chat "Cambio: $ 9.200", "Total con lo pedido:
  $ 16.500" ✓. Enviado 9:42 → Aprobado 10:42 = "diez y cuarenta y dos" ✓. Panel 10:20 / 10:35 antes de las 10:42 ✓.
  Status bar 18:11 en P3i ✓.
- descripcion.txt: la primera línea es "Comentá APROBADO y te mando cómo funciona para tu taller." = voz o20 = tarjeta ✓;
  línea de videollamada ✓; 6 hashtags ✓; plural "Armamos" ✓; voseo ✓; lo que promete = fuentes.md "No se promete
  nada fuera del producto" ✓. Detalle (baja): cita "Jefe, las pastillas: en el hierro." y el guion dice "las
  pastillas de adelante:". Es un recorte aceptable, pero mejor cerrarlo igual: `"Jefe, las pastillas de adelante: en
  el hierro."`.
- Ortografía en pantalla: sin errores (TALLERES / MECÁNICOS, Óscar, autorizó, Está, Pasá, bajá, aprobación,
  Comentá, trabajó, Después, Mecánica, BUJÍAS, "llamando…"). Signos de apertura ✓, sin rayas largas ✓, sin "bot",
  sin muletillas prohibidas ✓.
- **fuentes.md (baja):**
  - Faltan dos SFX que se usan: `sfx/motor.mp3` (la camioneta de Daniel en P2d; es el de looneybits, OpenGameArt,
    CC0, mismo md5 que en contable-*/corralon-camion; anotado en por-que-las-tarjetas/fuentes.md) y
    `sfx/k-cloth_2.wav` (Kenney, CC0; solo está k-cloth_1).
  - Quedó vieja la cita "Óscar: 'bajalo'": ahora es "bajá el auto".

## Resumen de lo que hay que hacer antes de entregar
1. **ALTA:** sacar `voz("o8"…); voz("w9"…)` del comentario de la línea 381 de `gen.mjs`. Rehacer la mezcla, medir
   (medir.py, medir-sfx.py) y re-renderizar o cambiar la pista + `paso10.sh`. Re-medir I, TP y la pausa del remate.
2. Media (paso 10b): generar y mirar `portada.png`.
3. Baja: w15 -1,5 dB; w7 y w11 +1 dB; m3 -1 dB más.
4. Baja: fuentes.md con motor.mp3 y k-cloth_2.wav, y "bajá el auto". descripcion.txt con "de adelante".
5. Baja, opcional: SFX de Walter que guarda el celular (22,23) y del compañero que gira (36,24).
6. Oído humano para o13 y m14.
