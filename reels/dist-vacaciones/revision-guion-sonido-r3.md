# dist-vacaciones · revisión de guion y datos + sonido y ritmo · ronda 3 (revisor independiente, 09-12)

Base: CLAUDE.md (ANTES QUE TODO, 8c, 8d, revisores del paso 4), plan.md, guion.txt, partes/procesar.sh y lineas.tsv,
fuentes.md, descripcion.txt, portada.json/portada.png, NOTAS-constructor.md (ronda 2), revision-guion-sonido-r2.md, textos
de compositions/*.html y assets/tres.js, assets/tiempos3d.js y gen.mjs. Sin Chrome: cuadros sacados con ffmpeg del MP4.
Medido: assets/audio/mezcla.wav + stem-voz/stem-resto (14:16, misma corrida) y renders/dist-vacaciones.mp4 (15:13, render
posterior a tiempos3d.js 14:21 y tres.js 14:21). STT (tiempos.mjs) con 0,6 s de silencio adelante y atrás sobre r9, n4, r7,
r8, g1, g2, h1, n1, n3, r1, r5, r6 y nar. No se escuchó: lo que sigue sale de STT, medidas, código y cuadros.

## Ronda 2: cómo quedó cada punto
1. Rótulo "Cada uno tiene lo suyo en el celular": **resuelto**, 28,88-31,49 (2,6 s) sobre Héctor y Nico; el pop se movió con
   él (gen.mjs:362, `T.rotCada` = Q2h + 0,1): el silencio de Q1 quedó limpio.
2. "Rotisería Graciela · $ 86.000 · a otro": **resuelto**, 16,91-17,75 (0,84 s, visto en el MP4 a 17,0 y 17,7). "Precios,
   saldos, pedidos: acá" 9,15-9,85 (0,7 s): mejor, aceptable.
3. r9 a ×1,15: **resuelto**. 3,01 s, ≈ 7,3 sílabas/s (antes 8,7). STT: "Comenta playa y te mando cómo funciona para tu
   distribuidora" (todas las palabras; el STT no marca tildes finales).
4. n4 toma c ×1,25: **resuelto**. STT: "1150 Héctor y estás al día" exacto.
5. Pausa antes de "Eso. Molestalo a él.": **resuelta**, 0,56 s (36,51 → 37,08).
6. Ficha "Diciembre: 3 pedidos" y resumen "Sin armar: 0": **resueltos** (vistos a 28,0 y 40,5).
7. g1 "le pido otro": sin cambio (ver 3 abajo). 8. r8 "espero": igual que antes (ver 4). 9. Proporción: 50,4 % (ver 6).
10. P3: 1,36 s (más corto que en r2; ver 7). 11. hielo con k-plastico: sin cambio, opcional. 12. Comentarios de tres.js:
   corregidos. 13. fuentes.md "Números del caso": **al día** (arroz $ 1.150, pedido 215 Súper Héctor B-3, "Sin armar: 0",
   "Pedidos que esperaron a Rubén: 0", "3 pedidos en diciembre").

## Medidas (pasan)
- Voz sobre el resto, ventanas pareadas por tramo de 0,5 s (medir.py): **mínimo +10,6 LU**, mediana +23,1. Ningún tramo < 6.
- Tramos sin voz (medir-sfx.py): **máximo -31,9 LUFS** en la mezcla y en el MP4 (10,0-10,5 s, el montaje). Pasa -31.
  Techo por efecto en gen.mjs: TECHO = -38 con `Math.min`, menos 6 antes del bus: ningún efecto suelto cerca de -31.
- Mezcla: -14,1 LUFS integrado, LRA 7,0, true peak -3,6 dBFS, pico de muestra -4,44 dBFS. MP4: -14,1 LUFS, TP -3,6,
  pico -3,97 dBFS. Sin clipping. (Falta el paso 10: no existe todavía renders/dist-vacaciones-final.mp4; el loudnorm a -14
  casi no va a mover nada.)
- Sincronía: correlación del audio del MP4 contra mezcla.wav, desfase **0 ms**, misma duración (45,967 s). Cuadros de
  inicio de línea contra tiempos3d.js: r5 15,42 (burbuja ausente a 15,35, "¡No! ¡Molestame!" a 15,50; voz desde 15,44) ·
  g2 34,12 (burbuja a 34,20; voz desde 34,13) · r7 37,06 ("Eso." a 37,15; voz desde 37,08) · palabra 43,03 (tarjeta
  "Comentá PLAYA" a 43,15, sobre "Comentá"). Todo sincronizado.
- Pausas antes de remates (stem de voz, silencedetect -40 dB): "Que está acá." 0,61 s (7,76 → 8,38) · "¡No! ¡Molestame!"
  0,77 s (14,67 → 15,44) · "Acá descanso más." 0,53 s (18,85 → 19,39) · "Eso. Molestalo a él." 0,56 s · Q1 1,19 s de
  olas después de "Diez días…" (plan: 1,2) · "Dieciocho pedidos…" 0,55 s después de la noti. Todas ≥ 0,5.
- Cierre: C 42,65 → 45,97 = **3,32 s** (≤ 3,5); r9 termina 45,69; tira "scalerics.com" 44,57-45,97.
- SFX: cada acción visible tiene el suyo (sombrero, vibras, atiende, cuaderno, montaje con vibras y ticks, laptop, tono de
  cortado en P4c y Q4, puerta, stinger, cartel, chips, ficha, toque + ding, bip del lector + Armado, noti del pedido de
  Graciela, noti del resumen, tapa / celular / tapa de la heladerita, pops de cada burbuja y de la tarjeta). Ambiente por lugar.

## Guion y datos (pasan)
- Cuadro 0 (visto en el MP4): DISTRIBUIDORAS grande arriba + chip "2 de enero, 10:00. Día 1 de 10" sobre Rubén ya en la
  reposera con el mate. Rubro y dolor en el primer segundo.
- Lógica temporal: 2 de enero = día 1 → montaje Día 1/2/3 → P4 "Día 3" → P5 "5 de enero, 8:00. Día 4 de 10" →
  "Vacaciones: 3 de 10". Parte 2 vuelve al 2 de enero, 10:00 (callback) y cierra a las 19:00 del mismo día con "Resumen de
  hoy". Sin contradicciones.
- Números coherentes y del caso, iguales en fuentes.md: llamadas 3 → 17 → 41; 6 pedidos frenados, $ 380.000; Graciela
  $ 86.000 en las dos partes; Héctor arroz 10 × 1 kg $ 1.150 en voz, ficha y cuaderno; pedido $ 112.000 (40 arroz, 25
  fideos, 10 aceite); Pedido 215 · Súper Héctor · B-3; 18 pedidos · $ 640.000 · Cobrado $ 410.000 · Sin armar 0 · Pedidos
  que esperaron a Rubén 0. Sin estadísticas, años ni datos de mercado: no hacía falta WebSearch.
- Solución clara: el celular no suena; Nico tiene precio y saldo y carga el pedido; Darío lo arma con su lugar; Graciela pide
  a Nico; el resumen del día. Producto (sistema a medida) explicado en descripcion.txt.
- Cierre "Comentá PLAYA y te mando cómo funciona para tu distribuidora": en pantalla (s10, PLAYA en recuadro verde), en la
  voz (r9) y en la 1.ª línea de descripcion.txt, con la línea "Agendá una videollamada gratis en scalerics.com (link en el
  perfil)" y 6 hashtags. Cartel "Un sistema más tarde…" sin "Scalerics".
- Textos visibles (compositions/, tres.js: globos, rótulos, ficha, resumen, tablet, cuaderno, carteles): ortografía y tildes
  bien ("Comentá", "Escaneá", "Rotisería", "depósito", "Súper Héctor", "esperó"); sin rayas largas, emojis, "bot"/"chatbot",
  marcas reales, almacén, fiado, libreta ni vecinas (la única "vecinos" de tres.js es un comentario/función de casas de otra
  escena, no se ve ni se dice). Voseo; Scalerics en plural en la descripción ("Hacemos").
- Portada: sello DISTRIBUIDORAS, "Primer día de playa." / "Jefe, ¿a cuánto?", Rubén al teléfono con el mate llenando la
  mitad de arriba, navy y verde, sin texto del video. Bien.

## Defectos

1. **BAJA · 11,29-12,12 · rótulo de la plata "Día 3 · 41 llamadas / 6 pedidos frenados / $ 380.000" dura 0,83 s**
   (tres.js:1688, `rot("plata", 1600, T.p4 + 0.08, T.p4b)`). Tres renglones en 0,83 s: el "$ 380.000" rojo grande se agarra,
   el resto apenas. Es la plata del dolor. Corrección si sobra tiempo: arrancarlo antes (`T.p4 + 0.0`) y/o correr
   `T.vibra2 = T.p4 + 1.0` (+0,24 s al total); si no, dejarlo: el número se lee.
2. **BAJA · 33,22-34,02 y 41,77-42,65 · rótulos verdes "Cada pedido, con su lugar en el depósito" (0,80 s) y "Te llega lo
   del día, en un mensaje" (0,88 s).** Cortos para 6-7 palabras, aunque la imagen (B-3 + "Armado ✓", el celular a la
   heladerita) ya dice lo mismo. Mismo arreglo opcional: unos 0,3 s más cada uno.
3. **BAJA · 12,18-14,7 · g1 "Le pido a otro.":** el STT sigue oyendo "le pido otro" (g2 sí: "le pido a Nico"). La burbuja
   dice la frase entera. Escuchar; si se come la "a", toma 07-graciela-b o -c.
4. **BAJA · 18,0-18,87 · n3 "¿No eran diez días?" (09-nico-b ×1,15):** con silencio adelante el STT ahora oye "eran 10
   días" (la toma cruda b oye "no eran 10 días"; en r1, a ×1,08, también la oía entera). El "No" quedó de 110 ms. La
   burbuja lo dice entero y el sentido no cambia. Escuchar; si no se oye el "No", volver a ×1,08 (+0,06 s).
5. **BAJA · 39,0 y 42,75 · tildes finales que el STT no distingue:** r8 "esperó" (STT "espero") y r9 "Comentá" (STT
   "Comenta"). Escuchar que las dos sean agudas. r7 sale "molestarlo" (sesgo del STT, como "molestarme" en r5).
6. **BAJA · proporción de la solución:** parte 2 22,82-45,97 = 23,15 s (50,4 %), justo en el límite y contando el callback
   de Q1 y el cierre; si algún arreglo alarga la parte 1, compensar en la parte 2. Duración total 46 s: en el techo de lo que
   CLAUDE.md permite con diálogos (~45 s); no alargar más.
7. **BAJA · 9,85-11,21 · montaje P3 de 1,36 s** (el plan pedía 1,8; las burbujas mudas entran cada ~0,39 s). Se entiende
   como montaje rápido; las tres quedan apiladas hasta el corte. Sin cambio posible sin pasar los 46 s.
8. **BAJA · 42,17 · el celular entra al hielo con k-plastico** (no hay hielo real). Opcional, como en r1 y r2.

**No hay defectos de gravedad alta ni media.** Todos los de la ronda 2 de gravedad media quedaron resueltos y medidos.

## Veredicto
**Se puede entregar** (en guion y datos y en sonido y ritmo): mezcla en regla (voz ≥ +10,6 LU sobre el resto en todo
tramo, huecos ≤ -31,9 LUFS, -14,1 LUFS, sin clipping), audio sincronizado con la imagen, pausas de remate ≥ 0,5 s, cierre
de 3,32 s con PLAYA en pantalla, voz y descripción, números coherentes con fuentes.md y sin nada prohibido. Los 8 puntos son
de gravedad baja y opcionales; falta solo el paso 10 (re-codificación final) y la decisión del director de arte.
