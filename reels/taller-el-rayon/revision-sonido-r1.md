# taller-el-rayon · revisión de sonido y ritmo · ronda 1 (22-12)

Revisor independiente. No arreglé nada. Medí sobre `renders/taller-el-rayon-final.mp4` (56,38 s, 06:15) y sobre los stems
`assets/audio/stem-voz.wav` / `stem-resto.wav` (04:07, los de `gen.mjs`). No corrí `tiempos.mjs`, `medir-tomas.sh` ni Chrome:
el "oyó:" sale de `partes/rec/medidas.tsv`. Las tomas dudosas las juzgué por análisis acústico de las tomas
(`partes/rec/*.wav` y `assets/voice/*.wav`): centroide espectral y relación de bandas de cada fricativa, f0 y energía por
sílaba cada 10-20 ms. Cuadros cada 0,5 s del mp4 y tiras de 0,1 s en los cortes dudosos. Temporales en
/tmp/claude-0/rev/taller-el-rayon-sonido-r1/ (hoja1-5.png, tabla.txt con mp4/resto/voz cada 0,1 s, scripts fric.py y f0.py).

## Números

| Medida | Valor | Vara | |
|---|---|---|---|
| Integrada (mp4 final) | -14,1 LUFS | -14 | pasa |
| True peak / sample peak | -2,6 / -2,56 dBFS | ≤ -1,5 | pasa |
| Clipping | 0 (flat factor 0) | 0 | pasa |
| LRA | 8,4 LU | — | (los huecos de la pausa y del room tone) |
| Voz sobre resto, `medir.py` (ventanas pareadas) | mínimo 19,9 LU, mediana 31,1 | ≥ 6 | pasa, pero ver #6: está inflado ~6 LU |
| Voz sobre resto, real en el mp4 (mp4 − resto, mismo cuadro) | **mínimo 15,9 LU (37,5 s, "Confirmo." sobre toque + ding)**, mediana 24,7 | ≥ 6 | pasa |
| Máximo sin voz (`medir-sfx.py` sobre el mp4) | -31,4 LUFS (36,5 s notificación; 40,0 s el panel) | ≤ -31 | pasa, justo |
| Duración | 56,33 s · parte 1 24,79 · cartel 2,98 · parte 2 25,56 · cierre 3,00 | ~45 s con diálogo | **no pasa** (#1) |
| Solución + cierre | 28,56 s = 50,7 % | ≥ 50 % | pasa, justo |
| Pausa antes del remate ("¿Y los lentes?" → "Walter…") | 0,90 s (16,05 → 16,95), música cortada en 16,13 | ≥ 0,8 | pasa |
| Pausa antes de "…Qué buena foto." | 0,72 s (45,84 → 46,56) | ≥ 0,6 | pasa |
| Inserto de la llave que raya | 1,20 s (20,87-22,07), chirrido en 20,99 | ≥ 1,0 | pasa |
| Cierre | 3,00 s (53,33-56,33) | ≤ 3 | pasa |

Loudness por línea (integrada en el mp4): w1 **-15,3** · o2 -13,5 · w3 -13,4 · w4 -13,1 · o5 -14,9 · w3b -13,3 · w6 -14,7 ·
o7 -12,9 · w8 -15,1 · m9 -13,0 · **w10 "Ah." -18,9** · m11 -13,3 · narrador -13,3 · o13 -13,1 · o14 -15,3 · m15 -14,6 ·
**w16 "Confirmo." -16,1** · w1b **-15,2** · o17 -15,4 · w18 -13,3 · m19 -13,1 · w20 -14,5 · o21 -13,0.

## Las dudas del constructor (voces)

| Toma | STT oyó | Lo que muestra el análisis | Veredicto |
|---|---|---|---|
| **o2** (02-oscar-a) "Ese rayón ya estaba, Walter." | "ese **razón** ya estaba" | La /s/ de "Ese" (0,12-0,19 s de la toma) tiene centroide **7.250 Hz** y +22 dB de banda alta (4,5-10 kHz) sobre la media (2-4,5 kHz): una /s/ normal. La consonante del medio de "rayón" (0,42-0,49) tiene centroide **3.730 Hz** y -4 dB: es una **[ʃ] rioplatense** ("rashón"), **idéntica a la de "ya"** dos sílabas después (0,68-0,76: 3.755 Hz, -5 dB). Una "razón" con /s/ daría ~7 kHz. El STT (que no es rioplatense) traduce [ʃ] → "z"; pasa lo mismo con 21-oscar-b. Un oyente uruguayo oye "rashón sha estaba" = "rayón ya estaba", y la burbuja lo escribe con "rayón" en verde. | **No regenerar.** |
| **o21** (21-oscar-a ×1,08) "Comentá RAYÓN…" | "comenta rayón…" | La única con "rayón" en el STT: la "y" es más suave (fricativa sonora débil a ~2,8 kHz, 0,59-0,62), sin rasgo de /s/. Bien. El final no se corta: "taller" cae a -50 dB en 56,28 y el video termina en 56,33 (ver #8). | Bien. |
| **m9** (09-maxi-a) "Walter… los tenés puestos." | "los **tienes** puestos" (la b: "tenis") | Primera sílaba "te" (1,34-1,42) de solo 80 ms, f0 ~210 Hz, sin espacio para un diptongo "tie"; la segunda (1,44-1,54) lleva el pico de energía y el salto de f0 (~210 → ~380 Hz): **acento en "-NÉ"** = voseo "tenés". La -s final se aspira antes de "puestos" (rioplatense), por eso el STT no la oye y completa con "tienes". | **No regenerar.** Si el coordinador puede, una escucha humana de 3 s. |
| **w10** (10-walter-a) "Ah." | (nada) | Hay voz: 0,37 s sonora, f0 127 → 115 Hz (rango de Umbriel), descendente, cae sola. El STT no transcribe interjecciones. La toma b (0,64 s) arranca en ~260 Hz con cola soplada: suena a "aaah" más largo; la a es la buena para "chiquito". **Pero en la mezcla queda a -18,9 LUFS, 4-6 LU debajo del resto de las líneas** (#3). | Toma bien; subirla. |
| w1 (01-walter-b) | "este **rayo** no estaba" | La "n" de "rayón" se funde con "no" ("rayó-nno"): acústicamente no se separa. La burbuja dice "rayón" en verde desde 1,0 s. | Bien. |
| o17 (17-oscar-b) | "lo confirmaste **o los**" | "vos" está (1,18-1,42) con la -s aspirada (fricativa débil a -35 dB, 1,44-1,50): "vo'" uruguayo. | Bien. |

## Defectos

| # | Segundo | Gravedad | Defecto | Propuesta |
|---|---|---|---|---|
| 1 | todo | **alta (ritmo)** | **56,3 s**: el más largo de la serie de talleres (45-53 s) y 11 s por encima de la vara de CLAUDE.md (~45 s con diálogo). El plan estimaba 50,8 s; la parte 1 salió +2,8 s y la parte 2 +2,4 s. La solución está en 50,7 %, así que hay que recortar **de las dos partes** (más de la 1). | Ver "Recortes" abajo: −3,2 s → ~53,1 s con la solución en ~51 %. Para llegar a ~50 s hace falta sacar una línea más en cada parte. |
| 2 | 33,52-42,17 | media (ritmo) | **8,7 s casi sin diálogo** (solo "Confirmo.", 0,58 s): inserto de la orden 2,35 s → Walter en la oficina 0,8 → el chat 1,95 → la tablet "Confirmado" 1,0 → el panel 2,3. Cada plano tiene su SFX y algo cambia, pero es el tramo más lento del reel en un formato donde el ritmo es el diálogo. | Q1t 2,35 → 1,9 (`T.envia = T.q1t + 1.35`, `T.q2 = T.q1t + 1.9`); Q2c `T.w16 = T.q2c + 0.7`; Q2t 1,0 → 0,8; Q3 2,3 → 1,8 (como ya dice el plan). **−1,45 s.** |
| 3 | 19,68-20,05 | media | **"Ah." casi no se oye**: -18,9 LUFS integrada, Mmax -16,6, contra -13/-15 de las otras líneas de Walter. Es la reacción del remate; en el parlante del celular se pierde, y encima el `k-plastico` (se toca los lentes) entra 0,05 s antes. | `voz("w10", T.w10, 4)` (+3,5 dB) y `k-plastico` a `T.toca + 0.3` (que suene después del "Ah.", cuando la mano llega a los lentes) o techo -48. |
| 4 | 15,4-16,6 | media | **El "corte seco" de la música casi no se siente.** Debajo de "¿Y los lentes?" la cama está a -38/-41 LUFS (ducked, ~25 LU debajo de la voz) y en 16,13 baja a -49,5 (room tone): un escalón de ~9 dB desde algo que ya casi no se oía. En el celular el silencio de la pausa está, pero no se nota que "se cortó" algo. Es el efecto que pide 8d para el remate. | Que la cama llegue llena al corte: sin duck en el tramo de w8 (es una línea de 0,64 s; con la cama a -32 la voz sigue ≥ 15 LU arriba) o un `extra: +5` en los últimos 0,8 s antes de `T.p3p`, y `fin: 0.02`. Volver a medir `medir-sfx`. |
| 5 | 0,15-2,05 y 42,17-44,07 | media-baja | **La línea del gancho ("Óscar. Este rayón no estaba.") es de las más bajas** (-15,3), 2 LU debajo de las otras de Walter. Es el cuadro 0 y el callback de Q4. También bajas: "Confirmo." (w16, -16,1), "Estaba. Lo confirmaste vos." (o17, -15,4, el giro de la parte 2), "Rayón atrás. Foto." (o14, -15,3), "¿Y los lentes?" (w8, -15,1, la preparación del remate). | `voz("w1", …, 2)` (las dos), `voz("w16", T.w16, 2.5)`, `voz("o17", T.o17, 2)`, `voz("o14", T.o14, 2)`, `voz("w8", T.w8, 2)`. El mínimo voz-resto no depende de estas. |
| 6 | — (herramienta) | media-baja | **`medir.py` infla la voz ~6 LU**: los stems salen antes del compresor del bus (`acompressor` ratio 1,5 desde -24 dB, línea 460 de gen.mjs), que baja la voz unos 6 dB y casi no toca la cama. Comparando con el mp4, la voz de `stem-voz.wav` (+ganancia +6) queda 4,8-7,9 dB (mediana 6,2) arriba de lo que suena en el final; el resto coincide al décimo. El mínimo real es **15,9 LU**, no 19,9: pasa igual, pero si alguien sube la cama confiando en `medir.py` puede quedar por debajo de 6 sin enterarse. | Medir voz-resto sobre el mp4: voz = 10·log10(10^(mp4/10) − 10^(resto/10)), como hice acá (`tab.py` en los temporales), o pasar los stems por el mismo compresor. |
| 7 | 20,99-21,9 y 50,98 | baja | Los dos SFX nuevos suenan bien y donde tienen que sonar (la raya: el chirrido arranca en 21,0, con el roce de la llave a la vista; el pip pip: dos pitidos en 0,02-0,16 y 0,26-0,40 del archivo, justo después de "mejor."), pero quedan **bajos para ser el remate del remate y el cierre del chiste**: la raya a -36 LUFS momentánea y el pip a ~-38, cuando el techo permite -31 y no hay voz encima. | `fs-llave-raya` techo -36 → -33; `pip` techo -40 → -36. Volver a correr `medir-sfx.py` (que el máximo sin voz siga ≤ -31). |
| 8 | 56,28-56,33 | baja | "taller." termina 0,05 s antes del último cuadro: no hay cola. No se corta (la sílaba cae sola a -50 dB), pero el reel termina pegado a la voz y en el loop de Instagram "taller" se pega con el "Óscar." del cuadro 0. | Arrancar o21 en `T.c` (hoy `T.c + 0.05`) y o21 ×1,1 en vez de ×1,08 → ~0,2 s de cola sin pasar los 3,0 s. |
| 9 | 12,96-16,13 | baja | P3 (plano a dos, "Está bien, Walter. Lo pago yo." + "¿Y los lentes?") dura 3,17 s con la misma cámara. Lo salvan el rótulo rojo en 14,59 y las burbujas. | Aceptable. Si se busca recortar: `T.rot1 = T.o7 + CORTE.o7` (−0,1) o un push-in lento al rótulo. |
| 10 | 8,43-8,65 | — | "Entró en reserva." (en off sobre el tablero): la burbuja aparece ~0,2 s antes de la voz. Dentro de lo normal. | Nada. |

## SFX contra lo que se ve (cuadros cada 0,5 s)

Hay efecto en cada acción visible: whoosh en los cortes; neumática de fondo en el cuadro 0; Walter se para (tela); Maxi se
encoge (tela); hoja de ingreso (papel); puerta del auto al sentarse; tic + glitch en la luz de reserva; guantera (plástico +
cajón) y papeles; billetera (tela) y glitch del rótulo rojo; **silencio en la pausa (bien: sin whoosh en P3p/P3v)**; room
tone bajo "Walter… los tenés puestos."; se toca los lentes (plástico); pasos hacia la puerta; **el chirrido de la llave**
alineado con la raya que se dibuja; stinger en Óscar a cámara; whoosh + pops del cartel; llaves en Q1; pasos alrededor del
auto; **los dos flashes justo sobre "Foto."** (31,41 y 32,99); tic de la marca, pop del rótulo, toque y ding de "Enviado ✓";
vibración + notificación del celular; toque en [Confirmo] y ding; ding de "Confirmado por Walter"; tics del panel y ding de
Daniel ✓; tablet que gira (whoosh + plástico); llaves en Q4k; tela al alejar la llave; **pip pip**; plástico al bajarse los
lentes; puerta + motor del auto que sale; pop del rótulo "$ 0"; pop en RAYÓN (53,72, con la palabra) y en la línea chica.
No encontré acciones mudas.

Burbujas contra lo dicho: el texto coincide con el guion en todas; "Walter…" aparece en 17,0 con la voz (16,95) y "los tenés
puestos" en 18,0 (voz en 18,11); "Este rayón no estaba." completa en 1,0 (voz 0,91); "Confirmo." en 37,7 (voz 37,77). Ninguna
burbuja durante la pausa de 16,05-16,95. Bien.

## Recortes (56,3 → ~53,1 s sin tocar remates ni pausas)

Lo que NO se toca: pausa 16,05-16,95 y el corte de música, P3l (1,2 s de la llave), pausa antes de "…Qué buena foto."
(0,72), el cartel (el narrador dura 2,88), el mismo audio de w1 en P1 y Q4.

Parte 1 (−1,6 s):
- R1. Sacar el segundo "¿Y quién lo dice?" (w3b + P2q, 9,70-10,79): es la segunda opción del plan para parte 1 larga;
  "Entró en reserva." queda sin respuesta y Walter va directo a la guantera → **−1,1 s**. (Si se quiere guardar la regla
  de tres, este es el único recorte grande de la parte 1; sin él la parte 1 baja solo ~0,5 s.)
- R2. P1h hoja de ingreso 0,85 → 0,7 → **−0,15 s**.
- R3. P3k (pasos a la puerta) 0,7 → 0,5 → **−0,2 s**.
- R4. P3x (Óscar a cámara) 0,6 → 0,45 → **−0,15 s**.

Parte 2 (−1,6 s):
- R5. El tramo de interfaz (#2) → **−1,45 s**.
- R6. Q4s (el auto sale) 1,4 → 1,25 → **−0,15 s**.

Total ≈ **−3,2 s → ~53,1 s**, solución + cierre ≈ 27,0 / 53,1 = **51 %**. Para bajar a ~50 s: sacar también "Antes de
entrarlo, le damos la vuelta." (o13, 2,3 s; primera opción del plan para parte 2) **y** compensar en la parte 1, si no la
solución cae a ~47 %.

## Resumen

Mezcla dentro de la vara (-14,1 LUFS, pico -2,6, voz ≥ 15,9 LU reales, efectos ≤ -31,4). Las cuatro voces dudosas están
bien: "razón" es la [ʃ] rioplatense de "rayón" (igual que la "y" de "ya" en la misma toma), "tenés" lleva el acento en la
segunda sílaba y "Ah." existe; no hace falta regenerar nada. Lo que hay que corregir: la duración (56,3 s, **alta**), el
tramo de 8,7 s de interfaz casi sin diálogo, "Ah." 4-6 LU abajo, el corte de música que casi no se nota y el gancho más
bajo que el resto.
