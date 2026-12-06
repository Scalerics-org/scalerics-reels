# dist-descuento · revisión de SONIDO Y RITMO · ronda 1 (06-12)

Material: `renders/dist-descuento-final.mp4` (52,2 s). Stems regenerados en una copia del reel en el scratchpad
(`MEDIR=1 node gen.mjs`; la `mezcla.wav` salió idéntica byte a byte a la del repo). Sin Chrome, sin tocar el reel.

## Lo que pasa (medido)
- Integrado **-14,0 LUFS** · true peak **-2,8 dBTP** (≤ -1,5 ✓) · pico de muestra -3,0 dBFS, sin clipping · LRA 4,1 LU.
- Voz sobre música + SFX, por tramos de 0,5 s (ventanas pareadas): mediana **+24,9 LU**, mínimo **+12,5 LU** (39,5 s). Ningún
  tramo con voz por debajo de +6 ✓. También medido contra el máximo del resto en el tramo: mínimo +11,2 ✓.
- Tramos sin voz en el MP4 final: máximo **-32,0 LUFS** (≤ -31 ✓). Huecos: 9,0-10,7 (-32,6), 22,2-22,9, 29,7-31,4 (-33,5),
  37,0-38,9 (-32,7), 43,5 (-33,6).
- Pausa antes de "Por eso hay que venderle más.": **0,77 s** ✓ (≥ 0,6). Antes de "Entonces vendamos menos.": **1,25 s** ✓.
- SFX: hay sonido en cada sticker (cinta + pop 3,49 / 7,07 / 8,6), en las tres notificaciones, en las cajas y fajos que crecen
  (book_place + ticks), grúa (whoosh), rótulos rojos (glitch/pop), stinger, cartel (pops por palabra), slider (ticks), tope
  (glitch), Pedir aprobación (click + noti), Aprobar (click + cero), rojo −$ 4.200 (glitch), Contraoferta/Enviar (clicks),
  Aceptado (noti), fajos que pasan la marca (ticks + cero), panel (ticks + cero), tarjeta y línea chica (pop).
- Lo que se oye coincide con guion y burbujas (STT de cada archivo de voz, con y SIN el guion como pista; ver 7-9).

## Defectos y sugerencias
1. **48,91-52,2 · media · cierre de 3,29 s (meta ≤ 3,0).** La línea r7 sola dura 3,16 s, así que no alcanza con recortar la
   cola. Sugerencia: r7 con atempo 1,07-1,08 (→ ~2,93 s) y arrancar la tarjeta/voz 0,1 s antes (h3 → r7 tiene 0,13 s de aire,
   puede ir pegado al corte); cola 0,05 s.
2. **6,52-6,63 · media · Nico pisa a Héctor: 0,11 s entre "Yo, quince." y "Quince. Y el flete…".** Muy por debajo de 0,35. El
   eco "quince/quince" necesita aire para que se entienda que Nico repite. Sugerencia: T.n2 = fin(h1) + 0,35.
3. **2,29-2,45 · media · 0,17 s entre Graciela "…te lo cierro." y Nico "Hecho."** Sugerencia: +0,2 (Nico sin pensarlo puede
   quedar en 0,3, pero no 0,17). Lo mismo en la parte 2: **27,51-27,73 · media · 0,22 s** entre g1b y "Diez, si el jefe…"
   (ahí Nico SÍ mira el celular antes de contestar: el plan pide la pausa; sugerencia 0,4).
4. **47,13-48,80 · baja · Q5 en ráfaga: 0,15 s ("…Con el quince." → "Con el ocho."), 0,20 s ("Con el ocho." → "Mandá.").**
   Es el remate final: una pausa de 0,35-0,45 antes de "Mandá." (Héctor "después de un segundo, resignado", como pide su
   tono) hace que el "Mandá." pegue. La primera puede quedar corta (Rubén contesta seco).
5. **4,18-4,43 · baja · 0,25 s** entre n1 y h1 (cambio de plano P1 → P2). Aceptable por el corte; 0,35 si sobra.
6. **9,35-10,3 · media (ritmo) · la burbuja muda "Este Nico es un fenómeno." dura ~0,95 s** (se ve en los cuadros de 9,5 y
   10,0, no en 10,5): 5 palabras en menos de 1 s no se leen, y en audio es 1,9 s sin voz (8,78-10,71) solo con notis. O se
   saca la burbuja y P3 queda en ~0,8 s (las tres notis), o se deja ≥ 1,2 s. Ver recortes.
7. **14,18 · baja · r3 "Con Héctor": STT oye "conector"** en las 3 tomas y también sin pista. Medido: el pico de tono cae en
   "-héc-" (151 Hz, sube desde 92) con el cierre de /kt/ y "tor" más fuerte pero cayendo; y hay 0,24 s antes de "perdemos".
   Es la h muda del rioplatense, no un error de lectura. La burbuja lo dice escrito. Escuchar una vez; no regenerar salvo que
   al oído suene a "conector".
8. **34,66 · baja · r4 "Quince, ni a mi madre.": STT "quince Miami madre" / sin pista "15 mi a mi madre".** Medido: "Quince"
   0,06-0,62 (la /s/ sorda en 0,38-0,48 y la "e" en voz rasposa), pausa 0,26 s, "ni a mi madre" desde 0,92 con el tono
   subiendo a 276 Hz. La pausa está en el lugar correcto; "ni a mi" se liga ("nia mi"), por eso el STT. Escuchar; parece bien.
9. **48,06 / 48,96 · ok · "Mandá." y "Comentá" con la tilde.** El STT nunca marca acento, así que lo medí: en h3 la segunda
   sílaba es 6,5 dB más fuerte y más aguda (205 vs ~135 Hz); en r7 "-tá" sube a 225-232 Hz contra ~160 de "-men-". Las dos
   suenan agudas (voseo) ✓.
10. **g1 · baja · sin pista el STT oye "Pico con un 10…"** (la N de "Nico" floja); con pista "Nico". r6: sin pista "Pon el 8".
    Ataques blandos, se entienden con la burbuja. Sin acción.
11. **38,57-42,93 · baja · Q4 de 4,4 s en el mismo plano:** los fajos crecen hasta ~39,5 y después ~3,4 s sin cambio
    visual (solo la burbuja que suma "Y ganamos casi el doble." ~41,3). Un push-in lento o un tilt a la marca de octubre en
    "doble" (con whoosh suave) lo resuelve; o el recorte de abajo.
12. **29,4-31,4 / 36,6-38,9 / 9,0-10,7 · baja · huecos sin voz muy por debajo de la voz** (-33 a -35 LUFS contra -12): 2 s de
    casi silencio con un click. Cumplen el techo de -31; acortarlos (recortes de abajo) es mejor que subirlos.
13. **37,12 · baja · la hoja de contraoferta entra sin sonido** (hay click en 36,97 y 37,77). Un whoosh-short a -48 o un
    pop suave en T.hoja3.
14. **10,3 / 38,57 · baja · el chip "30 de noviembre, 19:00." entra sin sonido** (el pop de 10,66 es de la burbuja). Un
    tick o el k-book_place del calendario si se ve el 30.

## Duración: 52,2 s → ~46,5-47 s, con la parte 2 + cierre ≥ 50 %
Hoy: parte 1 + cartel 25,22 s · parte 2 + cierre 26,98 s (52 %). Para mantener ≥ 50 %: lo que se corta de la parte 2 + cierre
no puede pasar lo que se corta de la parte 1 + cartel + 1,76 s.

Parte 1 + cartel (−2,1 s):
- P3: sacar la burbuja muda y dejar el plano en 0,8 s (notis en +0,05/+0,2/+0,35): **−0,5** (o sacar P3 y poner las tres
  notis sobre el último medio segundo de P2 abajo: −1,3).
- P1 n1: pausa interna "Hecho. ··· Para cerrarlo." 0,44 → 0,25: **−0,2**.
- P4 r2: pausa interna "Nico. ··· Vendimos" 0,37 → 0,25: **−0,12**.
- P4n: pausa 0,77 → 0,65 (sigue ≥ 0,6): **−0,12**.
- P5: de fin de h2 al cartel 1,29 s → 1,0 (el rótulo "El quince ya es su precio." queda ~1,0 s, ya lo leen desde 21,84): **−0,3**.
- Cartel: narrador con atempo 1,08 (2,26 → 2,09) y P2 = fin(narrador) + 0,05: **−0,2**.
- Si se toma la opción larga de P3: total −2,1 s (corta solo −1,3).
Parte 2 + cierre (−3,3 s):
- Q1r: tocar Aprobar a q1r + 0,45 (no + 0,8) y Q2 = ok2 + 0,3: **−0,55**.
- Q2r: que r4 "Quince, ni a mi madre." arranque sobre el celular rojo (q2r + 0,35) y cortar a Rubén a mitad de la línea, o
  q2b = q2r + 0,6: **−0,4 a −0,65**.
- Q2c: toca3 +0,2, Enviar a hoja3 + 0,45, ok3 = env3 + 0,3, Q4 = ok3 + 0,3: **−0,6**.
- Q4: r5 a q4 + 0,25 y su pausa interna 0,41 → 0,3: **−0,2**; panel Q4m 0,95 → 0,75 (el panel vuelve a verse en Q5): **−0,2**
  (pausa antes de "Entonces vendamos menos." queda ~1,0 ✓).
- Cierre: r7 atempo 1,08 + arranque 0,1 antes (punto 1): **−0,35**.
- Total parte 2 + cierre ≈ −2,3 a −2,6 s.
Ensanchar los pisados (2, 3, 4) suma ≈ +0,9 s (+0,25 h1→n2, +0,15 g1→n1, +0,18 g1b→n4, +0,2 antes de "Mandá.", +0,1 extra).
Neto: 52,2 − 2,1 − 2,5 + 0,9 ≈ **48,5 s**. Para bajar a ~47: atempo 1,05 en r2 y r5 (las dos líneas largas, −0,35), y
cartel P1 que arranque 0,2 s antes sobre el stinger (−0,2), y la opción "P3 fuera". Con eso ≈ 46,9-47,3 s y parte 2 + cierre
≈ 24,6 / 47,1 = **52 %** ✓ (la regla se cumple con holgura porque la mayor parte del corte viene de la parte 2, pero sin
pasar de X + 1,76).

## Veredicto de sonido
Mezcla y niveles: aprobados (-14,0 LUFS, TP -2,8, voz ≥ +12,5 LU, huecos ≤ -32,0). Nada de gravedad alta. Para entregar:
1 (cierre > 3 s), 2-3 (parlamentos pisados), 6 (burbuja muda ilegible) y el recorte de duración.
