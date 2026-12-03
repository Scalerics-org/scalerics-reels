# parrilla-comanda · revisión de sonido y ritmo · ronda 1 (revisor independiente)

Material: `renders/parrilla-comanda-final.mp4` (49,51 s, AAC 48 kHz estéreo), `assets/audio/mezcla.wav`, `stem-voz.wav` /
`stem-resto.wav` (04:09, la mezcla que está en el render de 05:04), `assets/voice/*.wav`, `partes/rec/medidas.tsv`, `gen.mjs`.
Medido con ffmpeg (ebur128, astats, silencedetect), envolventes de 50 ms y f0 en Python puro, STT con `herramientas/tiempos.mjs`
(cada voz suelta con el texto del parlamento como pista y con un guion neutro sin pista, y tramos sacados del mp4 final).
Hojas de cuadros cada 0,5 s en `renders/qa-sonido-r1/hoja-1.png` (0-25 s) y `hoja-2.png` (25-49,5 s).
**No se escuchó con oído humano: todo es por niveles, envolvente, tono y STT.**

## Veredicto
Mezcla técnicamente en regla (loudness, picos, voz sobre el resto, techo por efecto). Lo que no llega: **duración 49,5 s
(techo 46) y tarjeta de cierre de 3,83 s (techo 3)**, **"COMANDA" que el STT oye "con banda"** en las 3 tomas y en la mezcla, y
**dos copias del pizzicato superpuestas en Q3**. Sin defectos ALTOS de sonido; las MEDIAS deberían corregirse antes de entregar.

## Lo que pasa (medido)
- **Integrado -14,0 LUFS**, **true peak -2,1 dBTP**, muestra -2,85 dBFS, flat factor 0, 1 muestra en el pico: sin clipping.
  LRA 12,7 LU. `mezcla.wav` -14,0 LUFS / -1,9 dBTP.
- **Voz contra música + SFX** (`medir.py`, ventanas pareadas de 400 ms por tramo de 0,5 s, con +6 del bus y +7,2 de ganancia):
  mínimo **+12,6 LU**; criterio viejo (máximos del tramo) +9,0. Ningún tramo con voz por debajo de 6 LU.
- **Techo por efecto** (`medir-sfx.py` sobre el mp4, tramos sin voz): máximo **-31,2 LUFS** (18,0 · 30,0 · 32,5 · 42,5 s). Ninguno
  pasa -31. Tramo 21,5 s en -42,6 (casi silencio después de "Ya salió.", ver B4).
- **Nivel por parlamento** (máx. momentánea en el mp4): todos entre -10,9 y -13,8 LUFS. Parejo. r4 "Costumbre." el más bajo
  (-13,8), f4 "Ya sale…" el más alto (-10,9).
- **¿Se oyen las acciones con el techo -43,5?** Pico de cada SFX (RMS 50 ms) contra la cama 0,1-0,6 s antes:
  - En los tramos SIN voz se oyen todas: clic del riel 4,50 (+13,9 dB sobre la cama), papel que se suelta 5,55 (+11,3), tabla
    6,40 (+17), platos Q5 38,87/39,12 (+18), comanda que cae 30,02 (ding, +21,5), agotada 37,82 (+22), entregada 40,81 (+24),
    tabla por costumbre 43,86 (+35), whooshes +15 a +28, pops del cartel +36. La campanita de la puerta 17,98 queda justa
    (+8,6, -31,5 dBFS) y la tabla que se levanta en P6 18,68 (+10,4) también.
  - Brasas: el chisporroteo de las entrañas 13,23 (pico -36,5, +9,5) y Q2 31,74 (-36,3) es de lo más bajo del reel y cae sobre
    la cola de una voz. Se oye apenas.
  - Tapados por la voz (inaudibles, la voz está 25-35 dB arriba): la birome de Fabián (0,35-2,84, +3,3 sobre la cama, debajo
    de "Dos entrañas…"), la hoja que arranca 3,03 (+1,4, debajo de "¡Ya sale!"), los cuatro toques del celular en Q1
    26,13-27,43 (debajo de "Dos entrañas…" repetido) y el ding de "Enviada" 28,27 (0,1 s antes de "¡Ya sale!").
  - La notificación de la pantalla en Q3: "Mesa 12 · espera de más" 32,84/32,94 (+5,6/+7,1) y "Mesa 4 · lista" 33,94/33,99
    (+7,9): las más débiles de las acciones sin voz, porque la cama en Q3 está ~8 dB más alta que en el resto (M2).
- **STT** (pista / neutro / tramo del mp4):
  - s1 "Dos entrañas, jugosas. Y una provoleta.": "entrañas jugosas…" / igual / **"vos entrañas…"**. La toma cruda 01-susana-c
    sí decía "dos"; se perdió con atempo 1,22 (el "Dos" dura ~0,12 s). B1.
  - f1 "¡Ya sale!" ok · s2, s3 "¿Y lo nuestro?" ok · f2 "Ya sale." ok suelto; en el tramo largo de la parte 1 el STT oye "no sale" (B).
  - f3 "Raúl, ¿y la de la nueve?" ok ("9") · r1 "¿Qué nueve?": "nueve" / "9" / "qué 9" en el mp4: ok.
  - **f4 "Ya sale…"** (Fabián, P5): con pista "sale", **sin pista "ya sale", en el mp4 "ya sale"**. Resuelto, no regenerar.
  - s4 "Ya salimos nosotros." (el remate): "salimos nosotros" / "ya salimos nosotros" / mp4 "ya salimos nosotros". Ok.
  - r2 "Ya salió." ok · narrador "Un sistema de comandas más tarde." ok en las dos · r3 "Nueve. Jugosas." ok.
  - f5 "Queda una. ¿Te la marco?": "queda una tela marco" (= te la marco) ok · s5 "¿Ya?": con pista "ya", sin pista vacío;
    en el mp4 con f6: "ya ya salió" ok · f6 "Ya salió." ok sin pista · r4 "Costumbre." ok.
  - **r5 "Comentá COMANDA y te mando cómo funciona para tu parrilla."**: "comentá **con banda** y te mando…" con pista, sin pista
    y en el mp4; las tres tomas crudas (16-raul-a/b/c) también. M1.
  - "Comentá": el STT neutro escribe "Comenta", pero el f0 dice voseo: "co-me-n" 125-148 Hz, cierre de la /t/ 0,26-0,30, "tá"
    **232 Hz** y el más fuerte (0,32-0,40). Correcto, no tocar.
- **Pausa antes del remate:** "Ya sale…" termina 14,98 y "Ya salimos nosotros." arranca 15,58: **0,60 s**, la música se va entre
  15,03 y 15,28. Bien. Antes de "Ya salió.": música afuera 19,87, corte a Raúl 19,84, voz 20,22 (0,38 s de silencio sobre su
  cara después del inserto del papel 19,16). Bien. No tocar ninguna de las dos.
- Turnos: s1→f1 0,06 s (Fabián pisa el final del pedido: funciona como apuro), s2→f2 0,10, f3→r1 0,17, s5→f6 0,15.

## Defectos

### Gravedad alta
Ninguno.

### Gravedad media
M1. **45,72-49,00 · "COMANDA" suena "con banda"** (STT en las 3 tomas, con pista y en el mp4). La palabra para comentar tiene que
   oírse clara (va en pantalla y en la voz). En r5 hay un hueco casi mudo de 40 ms (0,42-0,46, -50 dB) antes de "co" y una zona
   ruidosa sin f0 en 0,66-0,70 dentro de "man": suena a corte entre "com" y "banda". **Arreglo:** regenerar 16-raul (2-3 tomas)
   con el texto en minúscula "Comentá comanda y te mando cómo funciona para tu parrilla." y el tono pidiendo "comanda de corrido,
   co-man-da, sin cortar entre sílabas", **sin atempo** y apuntando a ≤ 2,7 s (resuelve también M3). Aceptar la toma cuyo STT neutro
   escriba "comanda"; si ninguna, 3 tomas más (no cambiar el guion).
M2. **32,19-35,39 · dos pizzicatos a la vez en Q3.** `gen.mjs` l. 346 deja el loop de la parte 2 sonando de P2 a q6i (sin duck en
   Q3 porque no hay voz) y l. 396 suma OTRA copia del mismo `pizzicato.wav` en Q3 (`desde: 6`, sinDuck). En 32,19 el loop principal
   está en su segundo 8,26 y la copia en el 6,0: la misma música corrida 2,26 s, encima de sí misma. La cama en Q3 mide ~8 dB más
   que en el resto de la parte 2 (cama -35 a -37 dBFS contra -44/-47) y tapa a medias el dos-tonos y las dos notificaciones
   (+5,6 a +7,9 dB sobre la cama, las acciones más débiles). **Arreglo:** sacar la l. 396 (o bajar a 0 el loop principal en Q3);
   si se quiere la cama más llena en la demo muda, subir el loop principal ahí con un `duck` negativo, no con una segunda copia.
M3. **45,64-49,47 · tarjeta de cierre de 3,83 s** (techo 3 s): r5 dura 3,28 s (con atempo 1,08) + 0,45 de cola. Ver el plan de recorte.
M4. **Duración 49,5 s (techo 46) y parte 1 en 22,25 s (plan 20,0).** Tramos mudos largos: 3,55-7,30 (3,75 s: riel y papelito),
   31,84-36,39 (4,55 s: Q3 entera + entrada de Q4), 40,76-44,56 (3,8 s: entregada, panel, tabla). Escenas de más de 3 s: P1 3,65,
   Q1i 3,14, Q2 3,07, Q3 3,20, Q4 3,23, Q5 3,09, C 3,83. Ver el plan de recorte.

### Gravedad baja
B1. 0,15 · "Dos" se oye "vos" (atempo 1,22 de s1). s1 tiene una pausa interna de 0,32 s (1,50-1,82, entre "jugosas." y "Y una")
   y otra de 0,14 (0,75-0,89): sacarle 0,15 a la de 0,32 y bajar el atempo a 1,15 da la misma duración con el "Dos" entero.
B2. Q1 26,13-27,43 y 28,27 · los toques del celular y el ding de "Enviada" quedan debajo de la voz (inaudibles). Con +12,6 LU
   de margen se pueden subir 4-5 dB solo esos (y la birome de P1) sin bajar de 6 LU; o correr el ding a 28,02 (con el toque) y
   "¡Ya sale!" a 28,45.
B3. 13,23 y 31,74 · el chisporroteo de las entrañas al caer (la acción "dos entrañas de apuro") es de lo más bajo (pico -36 dBFS,
   +9,5 sobre la cama) y cae sobre la cola de "¿Qué nueve?" / "Nueve. Jugosas.". Subirlo 3-4 dB o empezarlo 0,1 s después de la voz.
B4. 18,43 · el murmullo del salón se corta (fin 0,25) cuando la cámara pasa a la parrilla, en el mismo local lleno; de 21,0 a 22,25
   queda casi silencio (-42 a -62). Si es a propósito para el remate, dejar el salón muy bajo hasta 20,1 en vez de cortarlo
   en 18,4 (el corte se nota como continuidad, no como pausa).
B5. 14,23 · "Ya sale…" es la línea más fuerte del reel (-10,9) y el plan la quiere "que se apaga". Bajarla 2-3 dB con un fundido en
   la última sílaba.
B6. En el tramo largo de la parte 1 el STT oye "no sale" en vez de "Ya sale." (f2, 8,10); suelta está bien. Nada que hacer salvo
   que se regenere por otra cosa.
Nota fuera de rol (arte): en este mp4, 13,0 s, la entraña que tira Raúl cruza por delante de su cara (hoja-1, fila 3); NOTAS dice
que ya está corregido en el código y no en el render.

## Plan de recorte a ≤ 46 s (sin tocar las pausas de 15,0-15,6 ni de 19,84-20,22)
Para que la solución siga siendo la mitad: parte 1 + cartel ≤ 23,0 s y parte 2 + cierre ≥ 22,5 s.

| # | tramo (s) | cambio en `gen.mjs` / voces | ahorro | qué se pierde |
|---|---|---|---|---|
| 1 | P2 3,65-4,65 | `T.clip = p2 + 0.55` (era 0.85) | 0,30 | medio segundo del plano quieto del riel (4,0-4,5 son cuadros casi iguales) |
| 2 | P2b 4,65-6,85 | `T.cae = p2b + 0.6` (0.9), `T.bajo = cae + 0.75` (0.9) | 0,45 | espera antes de que el papel se suelte; el vuelo queda 0,75 s; el rótulo "15 comandas colgadas" sigue ≥ 1,2 s (4,4-5,6) |
| 3 | P3 entrada 6,85 | `T.p3 = bajo + 0.3` (0.4) | 0,10 | la esquinita bajo la tabla 0,3 s en vez de 0,4 |
| 4 | P3→P4 8,84-9,34 | `T.p4 = mira + 0.3` (0.5) | 0,20 | Fabián yéndose |
| 5 | P4b f3 | recortar la coma de f3 de 0,28 a 0,15 s ("Raúl, ¿y la…") | 0,13 | nada |
| 6 | P4c→P5 13,23-14,23 | `T.p5 = tira + 0.4` (0.55), `T.f4 = p5 + 0.35` (0.45) | 0,25 | la cola de las entrañas cayendo (ya se ven en el primer plano) |
| 7 | P5b→P5c | `T.p5c = s4 + LEN.s4 + 0.1` (0.2) | 0,10 | nada (el rótulo de $ 6.000 sigue 1,25 s) |
| 8 | P6c 20,88-22,25 | `T.rotE = r2 + LEN.r2` (+0.12), `P1 = rotE + 1.2` (1.25) | 0,17 | nada; el rótulo "2 entrañas, para nadie" sigue 1,2 s |
| 9 | cartel 22,25-24,93 | narrador con atempo 1,12 (2,58 → 2,30 s); `P2 = P1 + max(2.25, nar + 0.1)` | 0,28 | nada (Rasalgethi caricaturesco aguanta el apuro) |
| | **parte 1 + cartel** | | **1,98** | 24,93 → 22,95 |
| 10 | Q3 32,19-35,39 | Q3 de 3,2 a 2,6 s: `rojo12 +0.45`, `aviso12 +0.75`, `lista4 +1.45`, `aviso4 +1.7`, `T.q4 = q3 + 2.6` | 0,60 | solo espera: los dos avisos y el "Lista" se quedan (y sacar la música doble, M2) |
| 11 | Q5→Q6i 40,81-41,71 | "Entregada ✓" con "Ya salió." (`T.ent9 = f6 + 0.3`) y `T.q6i = f6 + LEN.f6 + 0.6` | 0,25 | nada: la tarjeta sigue ≥ 1,2 s, entra antes |
| 12 | Q6i 41,71-43,56 | `T.panel = q6i + 0.1` (0.2), `T.q6 = panel + 1.4` (1.65) | 0,35 | el panel vacío del primer cuadro (41,5-41,9 se ve la tarjeta en blanco) y 0,25 de espera tras el último renglón |
| 13 | cierre 45,64-49,47 | r5 regenerada (M1) ≤ 2,7 s sin atempo; cola `+0.3` en vez de `+0.45` en `DUR` | 0,85-0,90 | nada; tarjeta ≤ 2,95 s. Si no sale una toma de ≤ 2,7 s: atempo 1,12 sobre la nueva (no sobre la que suena "con banda") |
| | **parte 2 + cierre** | | **~2,07** | 24,54 → ~22,47 |
| | **total** | | **~4,05** | **49,47 → ~45,4 s** (solución ~49,5-50 %) |

Si falta margen: Q2 `T.cae9 = q2 + 0.65` (−0,25) y Q4→Q5 `T.q5 = agotada + 0.6` (−0,2), pero bajan la parte 2 por debajo del 49 %:
compensar con 0,2-0,3 s más de la parte 1 (P1: la pausa interna de s1, B1, ahorra 0,15 en P1 y 0,15 en Q1).
Los `t` de los SFX ya cuelgan de `T`, así que se corren solos; revisar los insertos de la 3D que tengan offsets propios.
