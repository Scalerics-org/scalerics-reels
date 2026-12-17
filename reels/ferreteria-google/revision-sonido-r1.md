# ferreteria-google · revisión de sonido y ritmo · ronda 1 (revisor independiente, 17-12)

Material: `renders/ferreteria-google.mp4` (46,97 s, render previo al paso 10), `assets/audio/mezcla.wav`,
`stem-voz.wav`, `stem-resto.wav`, `assets/tiempos3d.js`, `partes/rec/medidas.tsv` y `partes/tmp/pal-*.json`.
No se corrió `tiempos.mjs` ni ningún STT. No se abrió Chrome (cuadros sacados con ffmpeg del MP4).

## Mediciones (pasan)
- Integrado: mezcla.wav -14,1 LUFS · MP4 -14,1 LUFS (paso10 lo lleva a -14,0). LRA 5,0 LU.
- Pico: -2,4 dBFS (mezcla) / -2,5 dBTP (MP4). Sin clipping (astats: 1 muestra en el pico, -2,57 dBFS).
- Voz contra música+SFX por tramos de 0,5 s (momentánea, ventanas pareadas, con voz > -30): mediana +26,3 LU;
  mínimo por línea: v3 (la señora por el altavoz) +7,2 LU, resto ≥ +16 LU. Único tramo < 6 LU: 27,5 s (+3,0), y es la cola
  de "el mío." apagándose (la voz termina en 27,17 s según la forma de onda): no es un defecto.
- Tramos SIN voz (mezcla.wav, momentánea máx.): 4,45-5,6 -36,2 · 9,05-11,0 -35,0 · 19,35-20,03 -50,7 · 23,66-24,1 -37,8 ·
  27,2-28,42 -33,2 · 30,27-31,0 -33,8 · 32,56-33,58 -33,9 · 34,29-35,45 -34,2 · 37,67-38,98 -34,3 · 41,16-43,67 -35,4.
  Todos ≤ -31 (techo).
- Pausa de comedia antes de "¿Qué señora?": fin de "Avisale a la señora." 19,33 s → "¿Qué…" 20,05 s = **0,72 s**, con
  la música bajada (-50,7 LUFS en el hueco) y Gustavo que parpadea. Bien.
- Burbujas contra voz (cuadros a 10 fps): "No, m'hijo." 5,6 / segunda mitad 6,87 (voz 6,91), "Gustavo, ¿tenés teflón?"
  11,0 (voz 11,02), "Avisale…" 18,27, "¿Qué señora?" 20,0 (voz 20,05), "Gustavo." / "Abierto." 31,0 / 31,9 (voz 31,03 /
  31,95), "Linda bolsa." 35,4 (voz 35,47), tarjeta "Comentá WEB" 43,7 (voz 43,69). Ninguna entra antes de tiempo.
- Acentos (por la envolvente, sin STT): "papá" (g11) con la 2.ª sílaba más larga y fuerte → aguda, bien; "separo" (g15)
  con el pico en "pa" → llana, bien (el "separó" del STT es tilde suya); "Comentá" (g20) con "tá" más fuerte que "men" →
  voseo, bien (aunque el STT escribió "Comenta" en las 3 tomas).

## Defectos

1. **20,89-21,63 s · ALTA · el rótulo de la plata dura 0,74 s.** "En la otra: $ 3.900 / Acá: un teflón, $ 90" (8 palabras,
   dos renglones, es el número del dolor) entra en 20,89 y el cartel verde lo tapa en 21,63. No se llega a leer, y es el
   dato con plata que pide el punto 2 de "ANTES QUE TODO". Sugerencia: que entre con "¿Qué señora?" (20,05) o apenas
   después de "¿Qué" (20,2), y/o correr P1 (el cartel) a fin(g9) + ≥ 1,6 s, sin tocar la pausa de 0,72 s de antes.

2. **46,97 s en total · MEDIA · pasa el máximo de ~45 s** para reels con diálogo (CLAUDE.md, "El guion"; el formato completo
   de 8d apunta a ~30 s). Sugerencia, en el orden que ya fija el plan: sacar 12 "Y el teléfono, el mío." (-1,5 s; el cambio
   de teléfono se ve igual en la tablet), acortar Q4 de 2,15 a ~1,7 s y los huecos de Q3 (37,65 → 39,0 hay 1,35 s de ticket
   sin voz; alcanza con ~1,0). Con eso queda en ~44,5 s.

3. **8,41 s · MEDIA · el chorro a la cara (el remate físico de P2) queda tapado por la voz.** La salpicadura
   (`bsb-salpica`, techo -37) y el riego (-36) caen en medio de "tornillos" (voz hasta 8,98): resto -31,5 contra voz -9,9 en
   ese tramo, o sea, el golpe de agua no se oye. Sugerencia: `T.slip` = fin de la voz de v3 (~8,98) para que el chorro
   llegue justo después de "tornillos" (corre P3 ~0,55 s; compensa con el punto 2), o, si se deja encima, subir solo ese
   efecto al techo (-31) porque es la acción principal del plano.

4. **11,58 s · MEDIA-BAJA · la bolsa contra el mostrador cae sobre "teflón".** `bolsa` (-40) + `madera-golpe` (-46) bajo
   "¿tenés teflón?" (voz 11,02-12,19): no se oye, y es el objeto del chiste ("Linda bolsa."). Sugerencia: apoyar la bolsa
   después de la pregunta (`T.bolsa` ≈ 12,22) para que el golpe sea la puntuación, y que el tilt de Gustavo arranque ahí;
   o subir el golpe a ~-34.

5. **21,66 s · BAJA · el stinger del fin de P4 cae junto con el arranque del narrador** (stinger P1+0,03, narrador
   P1+0,04): el stinger (-38) queda abajo de "Una…". En abren-hoy-completo primero suena el golpe y después habla el
   narrador. Sugerencia: narrador en P1 + 0,35-0,45 (el cartel dura 2,23 s y la voz 2,01: entra si P2 se corre +0,2).

6. **12,19 → 12,87 → 13,85 → 14,07 s · BAJA · "Linda bolsa." sin aire para el remate.** Rulo contesta "Abrías a las diez."
   0,22 s después de "Linda bolsa."; también 0,16 s entre "Abrías…" y "Hace once años…" y 0,18 s entre "…siete y media." y
   "Avisale…". El ritmo rápido está bien, pero "Linda bolsa." es el primer remate y se pisa. Sugerencia: +0,3 s después de
   g5 (`T.p4r = fin("g5") + 0,4`).

7. **43,66-46,93 s · BAJA · cierre de 3,27 s** (vara: 2,5-3 s); además "ferretería." termina en 46,76 y el video corta
   0,17 s después. Sugerencia: g20 a atempo ~1,15 (hoy 1,1) o recortar el silencio interno de 0,14 s después de "web"
   (0,64-0,86 s del wav), y dejar ~0,3 s de cola.

8. **34,77-35,15 s · BAJA · Q3 dura 0,38 s** (el general de "7:55." con la campanita y los pasos de Rulo, que no se ve en
   cuadro) antes del primer plano de la bolsa. Plano de menos de medio segundo: se siente como salto. Sugerencia: ≥ 0,8 s
   (o sacarlo y entrar directo a Q3l con el chip), y que los pasos suenen solo si Rulo entra en cuadro.

9. **13 (28,42-30,28 s) · BAJA · "a esta hora" sin verificar.** El STT oyó "quién Abre hasta ahora" (13-tito-a) y en
   `pal-13-tito-a.json` "a / esta / hora" están interpolados (0,227 s cada una): el STT no los alineó. En rioplatense
   "a esta hora" y "hasta ahora" suenan casi igual y la burbuja dice lo correcto, así que no es grave; pero alguien tiene que
   escucharlo una vez. Si suena "hasta ahora", cambiar el texto de voz a "¿quién abre tan temprano?" (y la burbuja).

10. **BAJA · tomas sin escuchar que sostienen chistes:** g9 "¿Qué señora?" (el "Qué" dura 0,1 s: por la forma de onda
    existe; F0 mediana 86 Hz, desconcierto bajo como pedía el plan) y g16 "Linda bolsa." orgulloso (rango de tono 22,8
    semitonos contra 9,5 de g5: hay contraste, pero falta oírlo). r4 "teflón" quedó en la toma f, la única que el STT oyó
    bien: escucharla.

11. **4,54-9,43 s · BAJA (ritmo) · P2 es un solo plano de 4,9 s.** Tiene cambios cada ~1,4 s (nariz 4,94, burbuja 5,6,
    2.ª mitad 6,87, chorro 8,41, trapo 8,91), así que no es un plano muerto, pero es el más largo del reel. Si se corrige el
    punto 3, un contraplano corto de Susana en "Hace años que me piden tornillos" ayudaría.

12. **BAJA · SFX que faltan en acciones visibles:** gota que cae de la nariz de Rulo mojado en P4 (10,68-19,46: ningún
    `gota`); bombilla del mate en P4 (el plan la pide en P3 y P4; solo suena en P3, 9,98); "Sitio web: agregado ✓" en 27,32
    tiene toque pero no ding (los otros dos ✓ sí).

Nota aparte para el director de arte (no es de sonido): en el living (41,4-43,6 s) una línea vertical fina cruza el teléfono
fijo (parece la guía del rótulo "Llamadas por tornillos: 0").
