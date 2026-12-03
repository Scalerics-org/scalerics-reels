# dist-armado · revisión de sonido y ritmo · ronda 2 (revisor independiente)

Medido sobre `renders/dist-armado-final.mp4` (44,78 s, AAC 48 kHz) y sobre stems regenerados en una copia del reel en el
scratchpad con `MEDIR=1 node gen.mjs` (la `mezcla.wav` que sale es idéntica bit a bit a la del repo, md5 8830070c…, así que
los stems corresponden a este render). STT: Speech-to-Text es-UY y es-AR **sin pistas de frase**, sobre el MP4, sobre la
toma sola y sobre el stem de voz. Cuadros: `renders/qa-r2-sonido/` (hoja1/hoja2 cada 0,5 s, tiras finas p1, q3, g3, h4, c).
Sin Chrome, sin commits.

## Mediciones

| Qué | Resultado | Vara |
|---|---|---|
| Integrado (MP4 final) | **-14,1 LUFS**, LRA 4,8 | -14 ✓ |
| True peak (MP4 final) | **-2,9 dBTP** (pico de muestra -3,0 dBFS) | ≤ -1,5 ✓ |
| Clipping | flat factor 0, 2 muestras en el pico | ✓ |
| Voz contra música + SFX (medir.py, ventanas pareadas de 0,5 s) | mediana **+23,7 LU**, mínimo **+8,1** | ≥ 6 ✓ |
| Voz contra resto en todas las ventanas de 400 ms con voz > -20 LUFS | mínimo **+9,0** (35,2 s, "¿Me hacés…" sobre la calle) · +10,0 (22,0 s, cola del narrador) | ✓ |
| Tramos sin voz (medir-sfx.py sobre el MP4) | máximo **-31,0** (31,5 s y 25,0 s), resto ≤ -31,2 | ≤ -31 ✓ (sin margen) |
| Duración | 44,78 s; parte 2 + cierre 22,52 s (50 %) | ✓ |
| Cierre (tarjeta) | 41,74 → 44,77 = **3,03 s** | 2,5-3 ✓ (al límite) |

Nivel por línea en el MP4 (LUFS integrado del tramo / momentáneo máx.):
Rubén -12,3 a -13,7 · Graciela g1 -12,1 / -11,5 · **g2 "Todo aceite." -15,6 / -14,4** · g3 "Todo arroz." -12,8 / -12,0 ·
Héctor h1 -12,4, h2 -14,2, h3 -13,2, **h4 "Llegó todo. ¿Me hacés descuento?" -15,5 / -13,0**, h5 -12,7 / -11,6 ·
Darío -13,6 a -14,7 · "No." momentáneo -13,7 (vecinas -12,7) · narrador y r6 -12,8.

## Defectos

### ALTA
Ninguno.

### MEDIA
1. **6,41 s "Todo aceite." (g2) queda 3 LU más bajo que su arranque y que su callback** (-15,6 LUFS contra g1 -12,1 y
   g3 "Todo arroz." -12,8; momentáneo -14,4 contra -11,5 / -12,0). Es el primer remate y suena más chico que "Rubén, me
   llegó todo." y que "Todo arroz.". Causa: el arreglo de r1 (`voz("g2", T.g2, -4.5)`) aplica el `volume` **después** del
   `acompressor` (ver `mezcla()`: compresor → `volume=ganancia`), así que solo baja el nivel; el pico sigue entrando al
   limitador final a **+4,3 dBFS (7,7 dB de reducción)**, igual que antes. Lo mismo **h4 (35,09 s) con -4 dB: -15,5 LUFS**,
   2-3 LU debajo de h5 / r3b, cuando su pico antes del limitador ya es solo +0,7 dBFS.
   Arreglo: g2 a ~-1,5 dB y el pico controlado en la toma (un `alimiter` propio antes del compresor, o `suave: false`, o
   recortar a mano los 3 picos de 0,047-0,051 s del wav); h4 a ~-1,5/-2 dB. Objetivo: g2 ≈ g3 (±1 LU), h4 ≈ h5.

### BAJA
2. **Limitador final trabajando fuerte en todas las voces**: picos antes del limitador +2,8 a +4,6 dBFS (r6 8,0 dB de
   reducción, h1 7,5, g3 7,2, r3 6,5). No hay clipping (flat 0) y no se ve en el STT (la voz sola limitada se transcribe
   igual o mejor), pero conviene escuchar si "T"/"P" suenan aplastadas. Si se oye: ataque del compresor por voz más corto
   o 1-2 dB menos de bus.
3. **4,9-5,4 s y 32,3-32,8 s "me llegó" (g1, las dos veces)**: limpia la toma da "Rubén me llegó todo" (0,83), pero con
   cualquier cama debajo (aun 20 dB más baja que la actual) el STT pasa a "Rubén mi cigoto / Messi botó". La "ll"
   rioplatense (sh) es débil en esta toma. La burbuja lo dice; para un oído uruguayo probablemente se entiende.
   Escuchar; si "me shegó" no se oye claro, regenerar g1 con la "ll" más marcada.
4. **33,73 s el pop de la burbuja cae justo sobre la "T" de "Todo arroz."**: en el MP4 el STT oye "puro arroz" primero
   ("todo arroz" segunda); en el stem limpio, "todo arroz" 0,91. Adelantar ese pop ~0,1 s o sacarlo (como se hizo con el de
   "No.").
5. **28,9-29,5 s Q3: Darío camina con la tablet y no hay pasos** (en P1 sí). Dos o tres pasos a -45.
6. **h4.wav trae 6 muestras a fondo de escala (0,74-0,75 s de la toma, en "todo")**: viene así de Gemini; con la ganancia
   actual no llega al limitador fuerte. Inaudible casi seguro; si se regenera h4 por el punto 1, mejor una toma limpia.
7. **17,62 s "De no haberlo pedido." (h3)**: sola, el STT duda entre "de no" y "dilo" (empate 0,92); en contexto la oye
   bien. El "no" es la diferencia con "De haberlo pedido." de la parte 2: escuchar que se oiga.
8. **Huecos sin voz en -31,0 justo** (31,5 s noti + ding del remito; 25,0 s bips + ding del "10 de 10"): dentro de la vara,
   sin margen. Si se toca la mezcla, -1 dB a esos dos.

## Estado de los puntos de r1

| # | r1 | Estado r2 |
|---|---|---|
| 1 | ALTA duración 49,23 s | **Resuelto**: 44,78 s, 50 % parte 2 + cierre. |
| 2 | MEDIA g2 al limitador +4,7 dBFS | **No resuelto como se buscaba**: sigue +4,3 dBFS al limitador y ahora la línea quedó 3 LU baja (MEDIA 1). |
| 3 | MEDIA r3 recortada de Gemini | **Resuelto**: toma nueva, pico -0,75 dBFS, flat 0. STT "descuento de qué" 0,81 (con "de cuánto/cuento" de alternativa: la "s" es corta, se entiende). |
| 4 | MEDIA r4 "Ya lo vi." | **Resuelto**: ahora "Lo vi." (29,9 s); STT "lo vi" 0,97 sola en el MP4 y primera opción en contexto ("Darío está todo todo jefe lo vi"). Burbuja "Lo vi." = audio. |
| 5 | MEDIA h1 "quedo"/"quedó" | **Bajo**: el STT sigue diciendo "quedó" (0,91, "quedo" 0,81-0,84), pero la prosodia de la toma da llana: "QUE" a ~170 Hz y -12 dB, "do" cae 110 → 80 Hz y se apaga (-15 → -33 dB); una aguda tendría el "dó" más fuerte y largo. Escuchar una vez para cerrar. |
| 6 | MEDIA cierre 3,79 s | **Resuelto**: 3,03 s; r6 arranca sobre el panel (41,15) y "ARMADO" coincide con la tarjeta (41,8). |
| 7 | BAJA Darío y "No." bajos | **Resuelto**: Darío -13,6 a -14,7 (Rubén -12,6), "No." momentáneo -13,7. |
| 8 | BAJA pausa de "Todo arroz." | **Resuelto** (0,55 s); queda el pop sobre la "T" (BAJA 4). |
| 9 | BAJA ruedas de la zorra | **Resuelto** (rueditas 0-2,24 s). |
| 10 | BAJA whooshes idénticos | **Resuelto** (`vel` rotando). |
| 11 | BAJA "distribuidora" | **Resuelto**: STT "Comenta armado y te mando cómo funciona para tu distribuidora" 0,94. "Comentá" con acento en -tá (la sílaba más alta, ~215 Hz, y más fuerte); "armado" nunca sale "amado". |
| 12 | BAJA planos largos | OK: P4b 10,34-13,68 (3,34 s, cambia la burbuja a ~11,4 y entra el rótulo a 12,68), Q4 31,75-34,94 (3,19 s, burbuja nueva a 33,70), C 3,03 s. Ningún otro plano pasa 3 s. |

## Sin defecto
- SFX en todas las acciones visibles revisadas en los cuadros: bocina 1,30/3,61 · rueditas + metal de la zorra · caja de
  B-3 · puertas y camión 3,8-4,3 · cinta/rasgado del cúter · botella · papel 10,24 · glitch del cruce 12,68 · vibra 13,43 y
  34,74 · sorbo (alivio, ojos cerrados a 15,0) · stinger · cartel (whoosh, pops, pizzicato) · bip grave + glitch rojo
  22,66/22,78 · 10 bips + ding · click del candado 25,87 · caja + bip + noti "Cargar ✓" 26,56-26,8 · noti del celular de
  Rubén 29,85 · noti + ding del remito 31,3 · ticks + ding del panel 40,6-41,0 · pop de la tarjeta 41,76.
- Burbujas = audio en todas las líneas (STT sin pistas): "Darío, ¿está todo?", "¡Todo, jefe!" (0,97-0,98), "Todo aceite.",
  "Darío. ¿Estaba todo?", "Cambiado. Pero todo." (0,94), "El arroz me lo quedo." (ver 5), "Con descuento." (0,99),
  narrador "Un sistema de armado más tarde" (0,97), "El de al lado." (0,92), "Llegó todo. ¿Me hacés descuento?" (el STT
  oye "sigo todo": es la "ll" rioplatense de 150 ms al arranque, no un recorte; la "gó" lleva el acento), "De haberlo
  pedido." (0,94), "No." (0,97). Las burbujas entran 0,05-0,1 s antes de la voz, nunca después.
- Pausas antes de los remates intactas (aceite 0,6 · cambiado 0,58 + 0,3 · descuento 0,5 · arroz 0,55 · No 0,36).
