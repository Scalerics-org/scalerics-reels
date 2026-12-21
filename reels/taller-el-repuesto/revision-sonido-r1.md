# taller-el-repuesto · revisión de sonido y ritmo · ronda 1 (21-12)

Revisor independiente. No arreglé nada. Medido sobre `renders/taller-el-repuesto-final.mp4` (58,58 s, 18:17) y los stems
`assets/audio/stem-voz.wav` / `stem-resto.wav` (17:24, igual que `gen.mjs`). No corrí `tiempos.mjs` ni Chrome: el "oyó:"
sale de `partes/rec/medidas.tsv`; las tomas dudosas las juzgué por la envolvente (RMS cada 25 ms de `assets/voice/*.wav`).
Temporales en /tmp/claude-0/rev/taller-el-repuesto-sonido/ (hojas de cuadros cada 0,5 s).

## Números (pasan)

| Medida | Valor | Vara |
|---|---|---|
| Integrada (mp4 final) | -13,9 LUFS | -14 |
| True peak / sample peak | -2,5 / -3,0 dBFS | ≤ -1,5 |
| Clipping | 0 (flat factor 0) | 0 |
| LRA | 4,1 LU | — |
| Voz sobre resto (medir.py, ventanas pareadas) | mínimo 6,0 LU (37,5 s, cola de "el radiador." contra el pip), mediana 29,6 | ≥ 6 |
| Idem, máximos del tramo | 5,1 LU en 37,5 s (la cola de h18 a -27 contra el pip): no es habla, aceptable | ≥ 6 |
| Máximo sin voz (medir-sfx.py sobre el mp4) | -31,2 LUFS (38,0 s, la tablet/notificación) | ≤ -31 |

Pasa justo en dos lugares (6,0 LU y -31,2): cualquier cambio de mezcla, volver a medir.

Loudness por línea (integrada en el mp4): w1 -13,9 · o2 -13,5 · m3 -13,0 · o4 -13,7 · o5 -12,5 · w6 -11,9 · o7 -12,9 · w8
-12,4 · o9 -13,7 · o10 -13,3 · h11 -14,5 · m12 -12,6 · w6b -11,9 · **o13 -15,3** · **o15 -15,2** · **m16 -10,6** · o17 -14,8 ·
h18 -11,7 · w19 -11,5 · o20 -13,7 · w21 -12,6 · o22 -12,9 · w23 -12,3 · m24 -13,9 · **o25 -15,0** · **o26 -14,8** · narrador -11,8.

## Defectos

| # | Segundo | Gravedad | Defecto | Corrección |
|---|---|---|---|---|
| 1 | 16,30-19,01 | **alta** | **La música NO se corta en la pausa: se acaba antes, sola.** `s("bgm/pizzicato-lleno.wav", T.p1g - 0.02, 0, { desde: 3.0, dur: 11.44 })` pide 11,44 s de un archivo de 12,68 s desde 3,0 → solo hay 9,68 s: la música termina en ~16,3, en medio de "¿Sale o no sale?". Además `calle(0, T.p3h)` corta en 16,66, así que "Te lo dejé el martes." (16,74-18,0) suena sobre **silencio digital** (resto a -inf de 17,3 a 17,9: suena a corte de audio), y en la pausa (18,06-19,01) **vuelve** la calle a -50 y un whoosh. Queda al revés: el silencio está debajo de Hugo y la pausa tiene más sonido que la línea anterior. El "corte seco" no se siente en ningún lado. | `loop: true` (o `desde: 1.2`) en esa cama para que llegue entera a `T.p3p`, con `fin: 0.03` (corte seco justo al terminar "martes"). Debajo de Hugo, ambiente de su mostrador (`calle` o un murmullo a -50, `lp` 1800) hasta `T.p3p`. En la pausa: nada, o room tone a ≤ -55; sacar el `calle(T.p3p, …)` y arrancarlo en `T.p3s` (cuando Óscar se para), y el `whoosh(T.p3m - 0.04, -50)` pasarlo a -56 o sacarlo. |
| 2 | todo (58,58 s) | **alta (ritmo)** | Dura 58,6 s: 8-13 s más que los mejores de la línea (45-50 s) y que la vara de CLAUDE.md (~45 s con diálogo). Ver "Ritmo y recortes" abajo. | Recortes propuestos abajo (−4,5 a −8 s). |
| 3 | 55,34-58,29 | media | El cierre ("Comentá LLEGÓ y te mando…") es de las líneas más bajas del reel (-14,8), 2-3 LU debajo de las de Walter/Hugo. Es la acción del reel: tiene que ser de las más presentes. Igual "Recién, Walter. Recién." (o13, -15,3, el remate del remate), "Radiador para Walter. Pedido." (o15, -15,2) y "Tirala. Me compré un banquito." (o25, -15,0). Al revés, "¿Quién lo pidió?" (m16, -10,6) es la más fuerte de todo el reel, 4 LU arriba del "Yo. Dice acá." que la contesta. | `voz("o26", T.o26, 0.5)`, `voz("o13", T.o13, 0.5)`, `voz("o15", T.o15, 0.5)`, `voz("o25", T.o25, 0.5)` (+1,5 dB cada una), `voz("m16", T.m16, -3)`. Volver a medir medir.py (el mínimo de 6,0 LU no depende de estas). |
| 4 | 33,90-35,46 | media-baja | o17 "Yo. │ Dice acá.": "Dice" sale 8-10 dB debajo de "Yo." (envolvente -24/-32 dB contra -12) y el STT de la toma b oyó "yo dice que". "acá" se ve con energía normal (-16/-23), pero "Dice" queda tragado. La toma a (oyó "dice acá", ya medida) no tiene el "Yo." pero sí un "dice acá" entendible. | Sin STT nuevo: empalmar "Yo." de 17-oscar-b + "Dice acá." de 17-oscar-a (ya medidas) en procesar.sh, con fundido de 10 ms en el empalme. Si no, +3 dB solo al segmento después de CORTE.o17. |
| 5 | 13,42-16,61 | media-baja | Plano P3 (Óscar al teléfono, 13,30-16,66) dura 3,36 s fijo; dentro de o10 hay una pausa de ~0,3 s entre "de Walter." y "¿Sale o no sale?" (CORTE 1,97). Lo único que cambia es la burbuja. | Recortar la pausa interna de o10 a ~0,2 (−0,15/−0,3 s) o un push-in lento / un sorbo de mate con `sorbo.wav` en la pausa. |
| 6 | 55,29-58,57 | baja | Cierre de 3,28 s (vara 2,5-3). La línea o26 sola dura 2,95 s. | Cola después de o26 de ~0,25 a 0,1 s y o26 ×1,1 → ~3,0 s. |
| 7 | 37,6-41,0 | baja | 3,4 s seguidos sin voz (Recibido ✓, avisos, el celular de Walter, la notificación). Tiene SFX y la mezcla queda en -31,5 (bien), pero es el tramo más lento de la parte 2. | Ver recorte R1. |
| 8 | 1,68-3,0 | baja | o2 "Maxi, ¿llegó?": el STT oyó "llevo"/"cielo". La envolvente muestra la energía más alta al FINAL (-13 → -8 dB en la última sílaba), o sea acento en "-GÓ": se oye "llegó" con la g floja, no "llevo". La burbuja lo escribe. | No regenerar. |
| 9 | 0,15-1,62 | baja | w1 "Óscar, ¿llegó el radiador?": STT "rallador" (toma a: "borrador"). Es la primera línea del reel y el tema, pero la burbuja dice "radiador" en el cuadro 1,0. Por envolvente no se puede distinguir "dia" de "ya". | Aceptable con la burbuja. Si se regenera algo, que sea esta (2 tomas con "ra-dia-dor" marcado en el tono; ~4 s de STT). |
| 10 | 52,80 | — (pasa) | o25 "Tirala.": la envolvente da la sílaba "RA" más larga y fuerte (-10/-12 dB, 250 ms) que "ti" (-14/-18, 150 ms): acento en la segunda, voseo correcto. El "tírala" es ortografía del STT. | Nada. |
| 11 | 55,34 | — (pasa, con duda) | o26 "Comentá LLEGÓ": "tá" y "-GÓ" con duración y energía de sílaba tónica (≥ 225 ms a -16/-14 dB). Compatible con el acento agudo; el STT nunca pone la tilde del voseo. | Nada; si el coordinador puede, una escucha humana de 3 s. |

## Pausas, cortes y SFX

- **Pausa antes de "Jefe… está sentado arriba."**: de 18,00 (fin de h11) a 19,01 (m12) = 1,0 s sin voz, y adentro de m12
  "Jefe…" con 0,38 s más. La pausa existe y dura bien. **Pero la música ya se había ido en 16,3 y vuelve la calle en
  18,06** (defecto #1): hay que arreglar el sonido, no el tiempo.
- Las otras pausas de remate están: "Recién, Walter. │ Recién." 0,32 s; "Tirala. │ Me compré…" 0,28 s; "Lo pediste vos." →
  0,5 s + inserto del chat 0,8 s. Bien.
- SFX: hay efecto en cada acción que se ve (whoosh en los cortes, tono de llamada, sorbo, sombrilla, heladerita, cartón que
  cruje en 21,79, push-in, pip 37,37, dings de la tablet, notificación 39,47, puño, toques en la tablet, pasos, llaves,
  motor y auto que entra 49,2-51,0, cinta de la caja aplastada, clic del banquito, pops del cartel y del cierre). No
  encontré acciones mudas. Detalle menor: el audio de 0:42 del inserto P1c (5,84) no suena (podría ir un "play" ahogado
  sin respuesta), opcional.
- Burbujas: cortadas en frase, verdes en la palabra clave, ninguna gris ni fantasma en la hoja cada 0,5 s.
- Planos fijos > 3 s: P3 13,30-16,66 (3,36 s, #5), P3m 18,56-21,69 (3,13 s, es la pausa + remate: correcto), P2c 10,01-13,30
  (3,29 s, con el rótulo en 11,85: pasa), cierre 3,28 s (#6).

## Ritmo y recortes (58,6 → ~53-54 s sin tocar remates)

Ojo con la regla de "la solución la mitad o más": hoy parte 2 + cierre = 29,24 s = 50 %. Si se recorta solo la parte 2 baja
del 50 %, así que hay que sacar de las dos partes. Lo que NO se toca: pausa de P1p, pausa 18,0-19,0, push-in a la caja
(P3k 1,25), P3s, "¿Llegó?"/"Recién", el cartel.

Parte 1 (−1,2 s):
- R5. P2c → P3: `T.p3 = max(fin(o9) + 0.3, T.rot1 + 1.45)` hoy lo manda el rótulo (13,30 vs 12,75 por voz). Rótulo 1,0 s
  (`T.rot1 + 1.0`) → **−0,45 s** (12,85).
- R6. Pausa interna de o10 a 0,2 s → **−0,2 s** (#5).
- R7. P1c inserto del chat 0,8 → 0,7 y P1p 0,5 → 0,4 → **−0,2 s** (sigue habiendo beat).
- R8. P3x (Maxi a cámara, 26,23-26,78) 0,55 → 0,4 y p2a `fin(o5) + 0.42` → +0,3 → **−0,3 s**.

Parte 2 (−3,2 s):
- R1. Q2t / Q2w (37,77-40,87, 3,1 s sin voz): `T.q2w = T.q2t + 1.05`, `T.q2p = T.q2w + 1.25` → **−0,8 s**.
- R2. Q3 sin la línea o20 "Lo de Sergio viene atrasado. Ya le aviso." (el rótulo "Si el proveedor se atrasa, te enterás
  antes que el cliente" y el toque en [Avisar a Sergio] lo cuentan): Q3 de 2,51 a ~1,8 s → **−0,7 s**.
- R3. Q4a los autos (49,21-51,06): `T.q4m = T.q4a + 1.35` → **−0,5 s**.
- R4. Q1t inserto de la orden: `T.q1d = T.q1t + 1.6` → **−0,4 s**.
- Cierre a ~3,0 s (#6) → **−0,3 s**. Q4d/Q4b gaps de 0,05-0,2 ya están justos.

Total ≈ **−4,5 s → ~54 s**, con la parte 2 + cierre ≈ 26,0 / 54,1 = 48 % (51 % sin contar el cartel). Para llegar a 50 s hay
que sacar un intercambio entero; el más prescindible es Q4 "¡Óscar! Vine a las doce." / "Y sale a las doce." (44,99-47,81,
~2,9 s): Walter entra con la sombrilla, Óscar le da la llave en silencio (llaves.wav) y queda "¡A La Paloma!". Eso deja ~51 s
pero baja la parte 2 a ~45 %: decisión del coordinador entre la regla del 50 % y la duración. No recomiendo cortar la caja
/ banquito (Q4m-Q4b): es el callback de la parte 1 y el mejor remate de la parte 2.

## Conclusión

Niveles finales correctos (-13,9 LUFS, TP -2,5, sin clipping, voz ≥ 6 LU). No se entrega así por **#1** (la música no se
corta en la pausa; Hugo sobre silencio digital y la calle vuelve en la pausa) y **#2** (58,6 s). #3 es rápido. De las tomas
dudosas, ninguna pide regenerar con STT nuevo: o17 se arregla empalmando tomas ya medidas; o2, o25 y o26 parecen bien por
envolvente; w1 se apoya en la burbuja.
