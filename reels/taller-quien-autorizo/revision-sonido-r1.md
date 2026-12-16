# taller-quien-autorizo · revisión de sonido y ritmo · ronda 1 (16-12)

Revisor independiente. No arreglé nada. Medido sobre `assets/audio/mezcla.wav` y los stems `stem-voz.wav` /
`stem-resto.wav` (09:52, posteriores al último cambio de `gen.mjs` de 09:30). **El MP4 final no existía al cerrar este
informe** (render en 37 %, 367/1640 cuadros): falta medir `renders/taller-quien-autorizo-final.mp4` (I, TP, y que
loudnorm de `paso10.sh` haya quedado en `"normalization_type": "linear"`). No corrí `tiempos.mjs` ni Chrome: el "oyó:"
sale de `partes/rec/medidas.tsv`.

## Números (pasan)

| Medida | Valor | Vara |
|---|---|---|
| Integrada mezcla.wav | -14,2 LUFS | -14 |
| True peak / sample peak | -2,7 / -3,4 dBFS | ≤ -1,5 |
| Clipping | 0 muestras a escala completa (339 muestras tocan el limitador a -3,4 dBFS, sin aplanar) | 0 |
| LRA | 6,5 LU | — |
| Voz sobre resto, tramos de 0,5 s con voz (medir.py, ventanas pareadas) | mínimo 14,1 LU (3,0 s), mediana 29,2 | ≥ 6 |
| Idem, criterio más duro (voz mínima del tramo contra resto máximo, mío) | ningún tramo < 6 LU; peor 11,1 LU (33,0 s) | ≥ 6 |
| Máximo sin voz (medir-sfx.py) | -32,3 LUFS (37,5 s) | ≤ -31 |

Nota: los stems no pasan por el compresor del bus (ratio 1,5), así que la diferencia real voz/resto en la mezcla es
1-3 LU menor que lo medido; con 14 LU de mínimo no cambia nada.

Loudness por línea dentro de la mezcla (integrada sobre cada parlamento): m1 -13,3 · o2 -14,3 · **m3 -11,1** · w4 -13,3 ·
o5 -14,1 · m6 -15,1 · **w7 -16,3** · o8 -14,2 · w9 -14,1 · w10 -12,5 (remate) · w11 -15,8 · narrador -13,4 · m1b -13,3 ·
o13 -15,3 · m14 -12,3 · w15 -12,6 (susurro) · w16 -14,0 · o17 -15,2 · w18 -14,4 · o19 -14,0 · o20 -13,8.

## Defectos

| # | Segundo | Gravedad | Defecto | Corrección |
|---|---|---|---|---|
| 1 | todo (54,63 s) | **alta (ritmo)** | Dura 54,6 s. CLAUDE.md: "con diálogos y personajes, hasta ~120 palabras y ~45 s"; 8d formato completo "~30 s". Son 95 palabras: lo que sobra son ~14 s sin voz. Tres tramos de 2,6-3 s sin voz seguidos en la parte 2: 32,90-35,92 (foto, tablet, Enviar), 36,88-39,78 (reunión, chat, Aprobar), 40,64-43,64 (tablet del atril, panel, rótulo). Más 12,02-14,34 (2,3 s, montaje). | Llevarlo a ≤ 48 s: Q1t de 1,9 a 1,3 s (T.q2 = q1t + 1.3); Q3 + Q3i de 2,65 a ~1,9 s (q3i = q3 + 0.45, aprueba = q3i + 0.9, q3w = q3i + 1.4); Q3t→Q4 de 2,75 a ~1,9 s (q4 = rotQ3 + 0.75); P2r→P3 de 1,75 a 1,3 s. Eso ahorra ~3 s; si hace falta más, P1m (Maxi encogiéndose, 1,6 s) o el plano de la reunión Q3 (0,7 s) como anota el constructor. |
| 2 | 25,16 / 25,34 / 26,16 / 26,34 | **media** | Los pops del cartel están desfasados de las letras: gen.mjs pone pops en P1 + 0,12 / 0,30 / 1,14 / 1,32, pero la segunda línea "más tarde…" entra en P1 + `MAS` = 1,53 (cartel.html: `t0 = MAS + (i - nABC) * 0.03`). Los dos pops de la segunda línea suenan ~0,4 s ANTES de que aparezca, en el aire. | `for (const d of [0.1, 0.28, MAS, MAS + 0.18]) pop(P1 + d + 0.02, -44);` |
| 3 | 3,25-4,40 · 21,5-22,5 | **media** | Los SFX del chiste quedan casi inaudibles: el inserto del celular que vibra boca abajo y el tono de la llamada (P1v) suenan a -35/-36 LUFS momentánea, 21 LU debajo del diálogo, y sin música (se corta en 3,18). En un celular a volumen medio se oye como un bache de silencio justo en el gag. Igual la vibración en la mano de Walter (21,97, -37,8 LUFS en 22,0) antes de "Uh, el taller". | Subir esos efectos hasta el techo: `vibra(T.vib, 0.42, -34)` ×2, `tono(..., -36)`, `vibra(T.vibW, 0.5, -35)`, `vibra(T.p3i + 0.05, 0.4, -35)` (final ≈ techo + 2 dB, queda ≤ -31). Volver a correr medir-sfx.py. |
| 4 | 33,5-35,9 · 37,3-39,8 · 41,0-43,5 · 10,0-11,1 · 12,5-14,3 | media-baja | Fuera de la voz la mezcla cae a -32/-37 LUFS (HUECO_K 0,42 baja la cama en cada hueco). Con el #1 resuelto se nota menos, pero 2-3 s a -34 LUFS entre líneas a -14 se sienten como pozos. Hay 1,3 LU de margen hasta -31 (máximo sin voz -32,3). | HUECO_K 0,42 → 0,3 (o +1 dB en la cama solo en la parte 2) y verificar con medir-sfx.py que el máximo siga ≤ -31,5. |
| 5 | 45,77 (+0,76 → 46,53) | media-baja | Empalme de o17 ("Vos. │ A las diez…"): la toma 17-oscar-a ya está a -20 dB en el punto de corte b = 1,030 s; el segmento siguiente arranca a -29 dB en los primeros 10 ms, sin fundido. El ataque de la "A" queda comido o duro (posible click). | En procesar.sh: `0.485:1.000:0.32` (b 30 ms antes) y `afade=t=in:d=0.01` en cada segmento intermedio, no solo en el último. |
| 6 | 22,55 + 0,65 (≈ 23,20) | baja | Empalme de w11 ("Uh, │ el taller"): salto de 416/32768 (-38 dBFS) al salir del silencio insertado, arranca a -39 dB → click chico posible, el "el" con ataque recortado. | b 0,779 → 0,76 y fundido de entrada de 10 ms en el segmento. |
| 7 | 5,48-6,96 / 14,34-16,19 | media-baja | Niveles de línea dispares: m3 "Walter siempre dice que sí" es la línea más fuerte del reel (-11,1, +3 LU sobre las vecinas) y w7 "¡Óscar! ¿Todavía arriba?", que es un llamado en voz alta al entrar, es la más baja (-16,3). Se oye al revés de lo que pasa. También w11 (-15,8), o13 (-15,3) y o17 (-15,2) quedan 1,5-2 LU abajo. | `voz("m3", T.m3, -3)`, `voz("w7", T.w7, 1.5)`, w11 +0,5, o13 +0,5, o17 +0,5. |
| 8 | 39,78-40,64 | baja | El susurro w15 "Aprobado." (+2,5 dB en gen.mjs) queda en -12,6, más fuerte que el diálogo normal (-14). Lo que se ve es "en voz baja, tapándose la boca". | Bajar a +0,5 dB (`voz("w15", T.w15, -0.5)`): sigue > 6 LU sobre el murmullo. |
| 9 | 51,39-54,63 | baja | Cierre de 3,24 s (tarjeta s10-palabra 51,49-54,64 = 3,15 s). Vara: tarjeta 2,5-3 s, cierre ≤ 3 s. | En DUR, cola después de o20 de 0,3 a 0,15 s (`T.o20 + LEN.o20 + 0.15`): queda en ~3,0 s. |
| 10 | 35,44-35,90 | media-baja | La burbuja muda de Graciela "¿Hay lugar?" en Q2 dura 0,46 s (en P2g, 10,48-11,16, 0,68 s). No se lee; en Q2 el callback a P1 se pierde. | T.m14 = q2 + 0.85 (y correr Q2 0,35 s) o dejar la burbuja de Graciela visible junto con la de Maxi. |
| 11 | 15,11-15,17 · 46,42-46,50 | baja | Burbujas en dos tiempos que cambian 2 cuadros después del corte de plano: en P3a (15,11) reaparece "¡Óscar!" 0,06 s y salta a "¿Todavía arriba?" en 15,17; en Q4i (46,42) aparece "Vos." arriba 0,08 s y salta a "A las diez y cuarenta y dos." en 46,50. Se ve como un parpadeo. | T.p3a = w7 + CORTE.w7 + 0.02 y T.q4i = o17 + CORTE.o17 + 0.02 (el plano nuevo ya arranca con la segunda mitad). |
| 12 | 0,12-2,86 · 27,89-30,63 | baja | La burbuja de Maxi desaparece en `pas + 0,25` (2,26 / 30,03) mientras él sigue diciendo "en el hierro" hasta 2,86 / 30,63; la reemplaza el rótulo "Pastilla: en el hierro". Funciona porque el rótulo dice lo mismo, pero queda 0,6 s sin burbuja con la boca moviéndose. | Aceptable; si se quiere, `hasta: fin("m1")`. |
| 13 | 43,54 | baja | Salto 10:42 → 18:10 (chip "18:10.") sin ningún sonido; en la parte 1 el mismo salto tenía tictac y pasos. | `whoosh(T.q4 - 0.04, -46)` + 3 `tic` o un paso de Walter. |
| 14 | 32,9-35,4 | baja | Óscar dice "…y bajalo" y el elevador nunca suena (se sacó el plano Q1b). Está `assets/sfx/elevador.wav` (BigSoundBank CC0, ya en fuentes.md) sin usar. | `s("sfx/elevador.wav", T.q1t + 0.4, 0, { dur: 1.2, fi: 0.1, fin: 0.3, techo: -46, lp: 2000 })` debajo de la tablet (fuera de cuadro). |
| 15 | 48,18 · 21,47 | baja | Sin SFX en el puño arriba de "¡Viste!" (Q4w) ni tono de llamada saliente cuando Óscar marca en P3l (sí lo hay en P1v). | `k-cloth_2` en q4w; `tono(T.p3l + 0.35, -46)` antes de la vibración. |
| 16 | 27,24-27,51 | baja | El texto del cartel sale (scale a 0, 2,31 s) cuando el narrador todavía dice "tarde." (termina en ~2,48 s del cartel). | Mover la salida a 2,45 o a `MAS + 0.9`. |

## Pausas, cortes y huecos

- **Pausa del remate:** de 18,97 (fin de w9) a 19,88 (w10) = 0,91 s, con la música cortada seca en 19,05 (resto -44,7 LUFS en
  19,5 con la calle de fondo, sin silencio digital). Existe y no es excesiva. Bien.
- El remate w10 va sin música (vuelve en 21,52, después de la línea): pega.
- Turnos muy pegados en P3: w7→o8 y o8→w9 con 0,10 s entre archivos (~0,18 s reales con las colas). Ritmo de discusión,
  aceptable; no hace falta tocarlo.
- Sin planos de más de 3 s sin cambio (el más largo, Q1 27,77-30,75 = 2,98 s, tiene el rótulo en 29,78; Q3t 2,75 s tiene
  panel y rótulo). El único > 3 s es el cierre (#9).
- Bordes de las voces: ninguna toma arranca ni termina cortada (todas suben desde -50/-60 dB y caen a < -48 dB); los
  -26/-30 dB del primer 20 ms de m3, o2, o5 y narrador son ataques naturales que suben dentro de los 10 ms de pre-roll.
  Empalmes internos: los de m1, w7, w16 y w18 limpios; o17 y w11, ver #5 y #6.

## "Oyó:" contra el guion (de medidas.tsv; sin oído humano)

Todas las tomas elegidas coinciden, con estas notas:
- **o8 (08-oscar-b) "llamé 5 veces"**: la envolvente tiene un tramo sonoro de 0,04-0,14 s, un fricativo en 0,15-0,19
  ("sh" de "llamé") y después "amé": encaja con "Te llamé". Probablemente el STT funde el "Te". Baja; confirmar de oído.
- **o13 (13-oscar-c) "cárgalo y bájalo"**: las tres tomas igual. El STT escribe "sacale" en voseo pero pone tilde en
  "cárgalo/bájalo", lo que puede indicar acento esdrújulo (tuteo). Lo más probable es el sesgo ortográfico del STT, pero es la
  única línea donde no se puede descartar. **Media: confirmar de oído**; si suena a tuteo, cambiar la línea a algo con tilde
  escrita que fuerce el voseo, p. ej. "Sacale foto y bajá el auto." (burbuja y guion igual).
- **m14 (14-maxi-a) "pasa a Graciela"**: "a" de más = "á" estirada, coherente con "Pasá". Baja.
- **o20 (20-oscar-b) "Comenta aprobado…"**: mismo sesgo que en todas las tomas de "Comentá" de otros reels ya entregados
  (contable-*, corralon-*: "Comenta certificado", "Comenta reparto"…). No es tuteo según el STT. Baja.
- w11 (11-walter-c) "el taller Después llamo": no aparece "Uh"; la envolvente sí tiene un sonido de 0,4 s antes del primer
  silencio. Baja.
- w10 "sí Yo siempre digo que sí" = "¡Si yo siempre…!". OK.

## Falta (no lo pude hacer)

- Medir el MP4 final (`renders/taller-quien-autorizo-final.mp4`): I, TP, clipping, que loudnorm quede lineal (la entrada está
  en -14,2 / TP -2,7, así que debería) y repetir `python3 medir-sfx.py renders/taller-quien-autorizo-final.mp4
  assets/audio/stem-voz.wav` (el AAC puede subir 0,2-0,5 dB los picos).
- Escuchar o13, o8 y m14 con oído humano.
