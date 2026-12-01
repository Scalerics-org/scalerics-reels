# vete-castracion · revisión de SONIDO Y RITMO · ronda 3 (revisor independiente)

Sobre `renders/vete-castracion-final.mp4` (47,87 s, 1436 cuadros a 30 fps, AAC 48 kHz) y los stems
`assets/audio/stem-voz.wav` / `stem-resto.wav`. Antes de usar los stems verifiqué que son de esta mezcla: voz+resto contra
`mezcla.wav` da una diferencia constante de +5,4 dB (el bus +6 y la ganancia -0,4) con desvío 0,6 dB, y el final contra
`mezcla.wav` -0,08 dB con desvío 0,04 (solo el loudnorm lineal). Nada de lo versionado se tocó: mediciones, cuadros y
scripts propios en el scratchpad de la sesión (`r3/`: `cmp.py`, `rms.py`, `rms2.py`, `stt.mjs`, `w.mjs`, `hoja0-5.png`
con un cuadro cada 0,267 s y tiras a 30 fps en cada burbuja y transición).

## Niveles: en norma
- Integrado **-14,1 LUFS**, true peak **-5,8 dBFS**, astats pico -6,1 dBFS, flat factor 0: **sin clipping**. LRA 7,5 LU.
- Voz sobre música+SFX (`medir.py`, tramos de 0,5 s): mediana **+30,0 LU**, mínimo **+11,9 LU** en ventanas pareadas
  (+11,8 con el criterio de máximos). **Cumple ≥ 6 LU en todos los tramos.**
- Techo por efecto (`medir-sfx.py` sobre el final, y momentánea del stem de resto con la ganancia final): máximo
  **-31,0 / -31,1 LUFS** en el ronquido (16,4 s; va con `libre: true, techo -30.5`, queda justo en el techo con el piso
  incluido), Coco -31,7, ring de 18,67 -31,6, ring de 0,0 -31,9, ronquido del celular -32,3, ladrido -34,0. Nada pasa -31.
- Lo oído contra el guion (Speech-to-Text es-UY SIN pistas, cada línea cortada del mp4): **19 de 19** coinciden, con las dos
  dudas conocidas: "¿Cómo está Toto?" sale "todo" 0,85 / "toto" 0,80 (0,55 s) y "todo" 0,75 / "toto" 0,67 (40,79 s), y
  "quiere/Quiero" (0,92 / 0,91, ahora gana "quiere"). Las dos con la burbuja que lo aclara. Narrador: "unos avisos
  automáticos más tarde" (0,97). Cierre: "Comenta avisos y te mando cómo funciona para tu veterinaria" (0,88).

## Ritmo y sincronía
- Burbujas contra la voz (tiras a 30 fps): "¿Cómo está Toto?" entra en 0,567 (voz 0,58) · "Te estoy viendo." 2,37 (voz
  2,34) · b5 "Sí." 7,07 (voz 7,08) · "Dormido." ~8,1 (voz 8,08) · "Todavía." ~9,2 (voz 9,24): **N1 arreglado** · "Doctora."
  10,46 (voz 10,46) · "¡Guau!" 42,93 (ladrido 42,88) · tarjeta "AVISOS" 44,66 (la palabra arranca 44,65).
- Cartel 21,51-23,83 (2,32 s): "Unos avisos" / "automáticos" / "más tarde…" entran con lo que dice Rasalgethi ("más tarde"
  22,77-23,34; la línea se arma 22,9-23,17).
- Planos: ninguno de más de 3 s sin cambio. P2c (6,76-10,18, 3,4 s) cambia con cada palabra de la burbuja; Q5 (40,09-43,98,
  3,9 s) tiene Vero que entra, dos burbujas, Toto que trota y ladra; el cierre (43,98-47,87) cambia en 44,66 (tarjeta) y
  45,01 (línea chica).
- Tarjeta de cierre: 44,66 → 47,87 = **3,21 s** (ver B4). "…veterinaria" termina en 47,50: cola de 0,37 s.
- Duración 47,87 s (antes 46,87): +1 s por el remate sostenido, el contraplano y la cola (ver B7).

## Tabla de la ronda 2

| # r2 | ¿Arreglado? | Cómo quedó (medido en el mp4 final) |
|---|---|---|
| N1 burbuja de b5 adelantada (MEDIA) | **SÍ** | Sí 7,07 / Dormido ~8,1 / Todavía ~9,2, cada palabra con su audio (7,08 / 8,08 / 9,24). |
| N2 ring del montaje de 0,26 s (BAJA) | NO (decidido no tocar) | Sigue en 4,11 · 5,44 · 6,76 de 0,26 s; el de 0,0 dura 0,42 y el de 18,67 1,0 s. Sigue siendo BAJA. |
| N3 bip de atender casi inaudible (BAJA) | PARCIAL | `desde: 0.08` está en `atender()`, pero en 0,30 / 4,31 / 5,64 / 6,96 cae dentro de la cola del ring (RMS 0,2-0,35: -37/-34/-33 sin un pico propio). No se distingue; BAJA. |
| N4 huecos de silencio casi digital (BAJA) | **NO** (ver M1/B1) | El zumbido "de Q3 al final" no llega al final: `zumbido.wav` dura **8,0 s** y no va con `loop`, así que el piso termina en 37,77 (T.q3 + 8). Además el archivo arranca con ~0,3 s mudos y tiene un hueco en 0,8-1,0 s. Huecos < -60 dBFS en el final: 0,45-0,55 · 10,05-10,15 · 18,50-18,65 (-79) · 24,40-24,55 · 30,10-30,25 · 37,50-37,60 · 38,10-38,20 · 38,40 · 39,50-39,60 · **43,10-43,45 (-64/-73)** · **47,50-47,87 (-73/-91)**. |
| N5 cola cortada (BAJA) | PARCIAL | Hay 0,37 s de cola, pero es casi silencio digital (-73 a -91 dBFS): la música ya fundió (fin 0,8) y el zumbido no llega. Se siente un poco "apagado" más que cortado; BAJA. |
| N6 puerta/uñas antes de que Toto entre (BAJA) | NO (aceptado) | creak 41,68, uñas desde 41,98, Toto en cuadro ~42,3. Sigue aceptable. |
| N7 fuentes.md con dos versiones (BAJA) | **SÍ** | Líneas 9-10 y 14 corregidas (ring = bsb-ring, cortes nuevos del ronquido). |
| N8 "quiere" ambiguo (BAJA) | SÍ de hecho | STT ahora gana "quiere" (0,92 vs 0,91). |
| N9 duración (BAJA) | NO (decisión) | 47,87 s, +1 s sobre r2. Ver B7. |

## Defectos de esta ronda

| # | Segundo | Grav. | Defecto | Arreglo concreto |
|---|---|---|---|---|
| M1 | 42,93-43,98 | **MEDIA** | **El remate sostenido (Toto sentado, "¡Guau!", Vero se ríe con la boca abierta, 1,1 s) no tiene sonido de la risa y deja un hueco casi digital en 43,10-43,45** (final -64/-73 dBFS, resto -70/-79: el ladrido termina en 43,1 y la próxima nota del pizzicato es 43,5). La acción visible principal del plano (Vero riéndose) va muda, y justo en el remate el audio "se cae" 0,35 s antes del cierre. | Una risa corta de Vero (toma Gemini Leda, "¡Ja! ¡Ay, Toto!" o solo la risa, ~0,6 s) en ~43,05, como voz (ella queda ≥ 6 LU arriba solo); y el piso de sala hasta el final (ver B1). Si no hay risa, al menos el zumbido en loop y el ladrido al techo (B5) para que el remate no quede en el aire. |
| B1 | 37,77-47,87 (y los huecos de la tabla) | BAJA | El arreglo N4 no funcionó: `zumbido.wav` dura 8 s y en `gen.mjs:280`, `:315` y `:316` se pide más largo (11,3 s y 18,1 s) sin `loop: true`; desde 37,77 no hay piso. Los huecos de 0,1-0,15 s quedan entre frases y entre notas del pizzicato (38,1 · 38,4 · 39,5) y en cada arranque del zumbido (24,4 · 30,1) por los 0,3 s mudos del archivo. | `loop: true` en los zumbidos (y `desde: 0.35` para saltear el arranque mudo; el hueco interno de 0,8-1,0 s se tapa cruzando dos copias o recortando un tramo continuo del archivo, p. ej. 1,1-7,9 s en loop). |
| B2 | 4,11 · 5,44 · 6,76 | BAJA | N2 sin tocar: el ring del montaje dura 0,26 s, se oye como un "brrp". | Ring de 0,45 s por chip (arrancar 0,2 s antes, sobre el whoosh). |
| B3 | 22,55 | BAJA | El cuarto pop del cartel (`P1 + 1.0 + 0.02`) suena en 22,55, en medio de "automáticos", y la línea "más tarde…" recién se arma en 22,9-23,17: el pop no acompaña a ninguna palabra. | Correr ese pop a P1 + 1,38 (~22,9), cuando entra "más tarde…". |
| B4 | 44,66-47,87 | BAJA | La tarjeta "Comentá AVISOS" dura 3,21 s (CLAUDE.md 8c: 2,5-3 s); el plano de cierre entero 3,89 s. Es por la cola de 0,35 s que pidió N5. | Recortar el final 0,2 s (DUR = fin de i16 + 0,15) o adelantar `palabraR` no: la tarjeta ya cae justo en "AVISOS". Aceptable como está. |
| B5 | 42,88 | BAJA | El ladrido del remate final va a -34 LUFS (techo -34 en `gen.mjs:346`), 3 LU bajo el techo permitido y ~20 LU bajo las voces: es el remate y se oye chico. | Techo -31 para el ladrido. |
| B6 | 11,13 | BAJA | "Vero quiere hablar con él." aparece entera en 11,13; Bruno la retoma en 11,37 (0,24 s antes). Sin importancia, pero es la única burbuja que se adelanta. | Retrasar el segundo tramo de b6 a +0,94 s de `T.b6` (11,37). |
| B7 | todo | BAJA | Duración 47,87 s, ~3 s sobre los ~45 s del techo para reels con diálogos (CLAUDE.md, "El guion"). Creció 1 s en esta ronda. | Decisión del coordinador. Si hay que recortar: el hueco Q2 sin voz (28,27-29,77, 1,5 s) y la cola. |
| B8 | 0,55 · 40,79 | BAJA | "¿Cómo está Toto?" sigue sonando "todo" para el STT (D7/r1). La burbuja lo aclara. | Solo si se rehace la voz. |

## Veredicto
**PASA en sonido, con un MEDIO.** Niveles, picos, techo por efecto y voz ≥ 6 LU, en norma; lo oído coincide con el guion;
N1 (la burbuja de "Todavía.") quedó bien, cada palabra con su audio, y fuentes.md quedó con una sola versión. **Queda
M1:** el remate sostenido de Q5 tiene a Vero riéndose sin sonido y un hueco casi digital de 0,35 s (43,10-43,45). Y el
arreglo de N4 (piso de sala hasta el final) no hace lo que dice: `zumbido.wav` dura 8 s sin loop y el piso se corta en 37,77
(B1). Ninguno es ALTO; si hay re-render, M1 + B1 + B5 son tres líneas en `gen.mjs` (más una toma de risa) y no tocan la
imagen. Los otros BAJOS son opcionales.
