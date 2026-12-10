# vete-guarderia · revisión de SONIDO Y RITMO · ronda 1

Sobre `renders/vete-guarderia-final.mp4` (52,7 s) y los stems de `assets/audio/` (stem-voz, stem-resto, mezcla y
ganancia, todos de las 04:10, coherentes con la mezcla del render). No faltó ningún stem. Herramientas: ffmpeg
(ebur128 con peak=true, astats, silencedetect), `medir.py`, `medir-sfx.py`, un perfil de momentánea cada 0,1 s
(final, voz y resto), hojas de cuadros cada 0,25 s, tiras a 30 fps en el arranque de cada línea, STT de Google **sin
el sesgo de frases del guion** (tomas cortas con 0,6 s de silencio alrededor) y contorno de f0 y energía para
"Comentá". No se editó ni se regeneró nada.

## Medidas (cumple)
| | medido | meta |
|---|---|---|
| Integrado final | **-14,1 LUFS** | -14 |
| True peak | **-5,7 dBTP** (astats: pico -5,95 dBFS, 2 muestras, flat factor 0) | ≤ -1,5, sin clipping |
| LRA | 7,6 LU | |
| Voz sobre el resto (por tramos de 0,5 s, ventanas pareadas) | mínimo **15,7 LU**, mediana 28,9 LU (criterio viejo, máximos: 10,3 LU) | ≥ 6 LU |
| Máximo sin voz (`medir-sfx.py` sobre el mp4) | **-31,2 LUFS** (34,5 s) | techo -31 |
| Silencio digital | ninguno de 0,25 s o más por debajo de -50 dBFS | |

El TP no es -6,3 como dijo el paso 10 sino -5,7 (igual dentro de la meta). Burbujas sincronizadas con la voz: en
todos los arranques medidos cuadro a cuadro (w1, b2, w3, w4, b5, w6, b7, g8 y P4b, g9, b10, g12, b13, w1b, b14,
i15, b16, b17, i18) la burbuja aparece entre 1 cuadro antes y 1 después (±0,03 s) de la primera sílaba. El texto de
cada burbuja coincide con `guion.txt`.

## Defectos

### Gravedad media
1. **0,0-52,7 · Duración 52,7 s.** CLAUDE.md: formato completo "~30 s"; con diálogos "hasta ~45 s". Pasa por 7,7 s.
   Propuesta de recorte a ~48,5 s sin tocar ningún chiste (todo con los `T.*` de `gen.mjs`):
   - P2 (4,73-6,91: 2,2 s sin voz en los primeros 7 s): `T.p2` a w3 + 0,1 y el inserto del cuaderno de 1,2 a 0,8 s
     (`T.p2v = T.p2i + 0.8`) → **-0,5 s**.
   - Salida de Walter + P3 (10,62-13,34, 2,7 s mudos): `T.p3 = T.vase + 0.35` y el teléfono del mostrador (que casi
     no se ve, ver 9) fuera: el contador 1 → 3 → 4 sobre el chat de Lucía solo → **-0,8 s**.
   - P4c (17,08-18,55): `T.p5 = T.rot + 0.9` (pero ver 6: el rótulo necesita su tiempo; si se recorta acá, el
     rótulo pasa a una línea) → **-0,3 s**.
   - Q1i + Q2 + Q2w (29,94-35,53: **5,6 s seguidos sin voz**, el tramo mudo más largo del reel): link 2,7 → 2,2 s,
     recordatorio 1,5 → 1,2 s, lista de espera 1,55 → 1,2 s → **-1,15 s**.
   - Q4t panel (43,19-45,32, 2,1 s sin voz): `T.q5 = T.q4t + 1.35` → **-0,3 s**.
   - Cierre: ver 2 → **-0,4 s**.
   Total ≈ -3,5 s → ~49,2 s; para bajar a ~48 s, además Q1 (ver 7) -0,4 s y el aire entre "Reservado." de Q5 y la
   tarjeta (`T.c = T.aulla2 + 0.45`) -0,3 s. No tocar: las pausas de "Viene." y de la tiza, el audio de la playa,
   el callback de Walter en Q3, el aullido.
2. **48,59-52,7 · Cierre de 4,1 s** (Inés a cámara con la tarjeta desde 48,75; la línea chica desde 50,7). Vara: 2,5-3 s.
   La línea i18 sola dura 3,65 s, así que no baja de ~3,9 s sin cambiar algo: arrancar i18 encima de la cola del
   aullido (`T.c = T.aulla2 + 0.45`, el aullido de 1,4 s sigue debajo de "Comentá" a -33, voz 18 LU arriba) y dejar
   la cola final en 0,3 s. Queda ~3,6 s. Para llegar a 3 s haría falta una toma más corta de i18 (ver 10).
3. **41,63 · SFX de bolsa que cae (`bsb-bolsa-piso.wav`) sin bolsa en cuadro.** Q4 muestra a Bruno de espaldas y a
   Inés asomándose; no hay bolsa ni nada que caiga. Se oye (pico -23 dBFS, 0,15 s antes de "¿Y Coco?"). Cambiar por
   la puerta del consultorio o pasos de Inés (`puerta-abre.wav` / `paso-*.wav`), o sacarlo.
4. **20,48-21,78 · La tiza y el borrado casi no se oyen.** Es el gag de la pausa antes de "Reservado." (la manga borra
   FIESTAS 20,5-20,75 y la tiza escribe TURISMO 20,9-21,6, bien sincronizados), pero el tramo mide -39,4 a -41,7 LUFS
   (RMS -42,7 dBFS; 20,3-20,5 baja a -55): ~27 LU debajo del diálogo, inaudible en un celular. `tiza.wav` tiene techo
   -35 y sale en -39,5; `k-cloth_2` en -40. Subir los dos al techo (-31/-32): sigue todo dentro de la regla.
5. **10,11 · "Viene." es la línea más baja del reel** (-16,8 LUFS integrados contra -13 a -14,5 del resto; también
   "¿Hasta cuándo?" 3,26 y "Es de Coco." 8,1 en -16). Es el remate de la parte 1, después de la pausa: +2 dB a b7
   (y +1,5 a b2/b5).
6. **17,08-18,4 · Rótulo de la plata en pantalla ~1,1 s útil** ("Canil 6: vacío del 24 al 2 / 9 noches × $ 900 =
   $ 8.100 / y le dijimos que no a 4", visible 17,25-18,3): tres líneas con cuentas no se leen en ese tiempo. Dejarlo
   ≥ 1,8 s (moverlo encima del final del audio de g8) o reducirlo a "$ 8.100 perdidos".

### Gravedad baja
7. **26,28-29,5 · Q1 plano fijo 3,2 s** (OTS de Bruno, el papá de Coco quieto con Coco; lo único que cambia es la
   burbuja en 29,23). Un contraplano o push-in en "para las fiestas" (~27,8), o recortar 0,4 s entre g12 y b13.
8. **Mezcla limitada en -6 dBFS.** El limitador del bus (`alimiter=limit=0.5` después de +6 dB) deja el pico en -5,7
   dBTP con el integrado en -14: PLR 8,4 dB. No hay clipping ni bombeo audible en el perfil, pero se desperdician
   ~4 dB de margen permitido (-1,5) y la voz (que además pasa por compresor 5:1 y limitador a 0,34) suena aplastada.
   Subir el `limit` del bus a ~0,8 (-2 dB) y renormalizar daría PLR ~11-12 sin cambiar nada más. No es bloqueante.
9. **11,37 · Teléfono que suena (`bsb-ring`) sin teléfono visible** (Bruno en primer plano, el tubo no se ve; ya lo
   anota el constructor). O se ve el tubo, o sale con el recorte de P3 (punto 1).
10. **48,74-49,02 · "Comentá" sin confirmar como aguda.** La palabra dura 0,28 s (toma con atempo 1,1); la f0 cae
   de 286 a 216 Hz a lo largo de la palabra y la energía está en "Co-"; "-tá" no tiene prominencia de tono ni de
   duración, y el STT sin sesgo transcribe "Comenta" (Google normaliza, así que no prueba nada por sí solo).
   GUARDERÍA sí arranca con un salto a 333-400 Hz (bien acentuada). Riesgo: se oiga "Coménta". Oírlo; si suena llana,
   regenerar i18 con "Comentá" marcado en el tono (y con eso, si sale más corta, ayuda al punto 2).
11. **Tomas cortas con palabras dudosas** (STT sin sesgo; sin escucha humana, no las puedo confirmar):
    - 6,9 w4 "Ese está vacío.": oyó "St vacío" / "Y si te vacío": el "Ese" parece tragado (0,24 s). Media-baja si
      se confirma: sin "Ese" no señala el canil.
    - 8,1 b5 "Es de Coco.": "he de coco" (0,83) / "es de coco" (0,85). Probable OK.
    - 8,85 w6 y 41,78 i15 "¿Y Coco?": las dos "y Coco". OK.
    - 10,11 b7 "Viene.": "viene" (0,89). OK.
    - 42,69 b16 "Avisó.": "aviso/avisó". OK (el acento no se puede confirmar por STT).
    - 21,68 b10 "Reservado.": "reservado". OK. 46,98 b17 "Reservado.": oyó "preserva" / "preservada": el "-do" final
      sale débil. Oírlo.
    - 0,35 w1 "Bruno, ¿me lo cuidás?": oyó "Bru me lo cuidás"; el contorno muestra dos sílabas sonoras (0,04-0,36 s),
      probablemente "Bruno" con "-no" caído. Oírlo.
    - 38,4 b14 "Nueve. Ya las reservaste.": "9 ya la reserva te" (0,57): la "s" de "las" débil. Probable OK.
    - 13,34 g8 "a Coco": "akuko" / "a Cuco" (con el filtro de teléfono). Probable OK.
12. **4,73-6,91 · 2,2 s sin voz en el arranque** (se abre el cuaderno, inserto, travelling al canil). Con SFX (hoja
    5,1; whoosh 5,54 y 7,04), no está muerto, pero frena el gancho: entra en el recorte del punto 1.
13. **Música casi inaudible debajo del diálogo** (mediana 28,9 LU por debajo de la voz; el resto mide -40 a -53
    LUFS mientras hablan). Está atada al techo de -31 y al duck de 0,38, así que cumple; si se quiere más "cama",
    bajar el duck a 0,25 (la voz sigue > 12 LU arriba). Observación.

### Revisado sin defecto
- Pausa antes de "Viene." (9,49-10,11: 0,62 s, música 10 dB abajo, -47 LUFS) y pausa antes de "Reservado." (19,93-21,68,
  con borrado y tiza): el timing está bien; el problema es solo el volumen de la tiza (punto 4).
- SFX con acción visible y bien sincronizados: campanita y tela 0,0-0,12; ladrido 1,8; hoja del cuaderno 5,1;
  whooshes de cámara 5,54, 7,04, 12,0, 12,9, 17,0, 24,07, 26,08, 29,58, 32,28, 33,78, 40,43, 43,4, 48,59; puerta y
  campanita de la salida de Walter 10,97/11,02; ticks del contador 11,46/12,19/12,59; noti y "Lleno." 12,1/12,44;
  noti del audio 13,17; tick, pop y rótulo 17,2; noti 18,42; fuegos 22,81 y aullido a coro 23,01 (fuegos y perros
  aullando en cuadro desde 22,75); stinger 23,56; pops de las letras del cartel; toques del link 30,18/30,43, ficha
  30,73, Pagar 31,33, ding Reservado 31,58; recordatorio 32,36, "No vamos" 33,03, liberado 33,28; vibración 33,83,
  Reservar 34,38, ding 34,58; campanita de Walter 35,35; Ingresó 41,18/41,23; ticks y ding del 9 → 0 43,5-44,15;
  ding "Nueva reserva" 46,48; aullido 47,84 (perros en cuadro 47,75); pops de la tarjeta 48,81 y de la línea chica 50,75.
- Fuegos de Q5 desde 45,05 sobre el chat (no se ven hasta 47,75): justificado por el chip "00:00.".
- Cola final de 0,31 s después de "veterinaria" (52,39 → 52,7): justa pero no corta la palabra.
- Narrador del cartel ("Una agenda online más tarde.") oído entero por STT sin sesgo; "más tarde…" entra con "más".

**Resumen:** loudness, picos y relación voz/resto cumplen. No hay defectos de gravedad alta de sonido. Para entregar:
recortar a ≤ 48-49 s (1), acortar el cierre (2), sacar la bolsa fantasma de Q4 (3), subir tiza/borrado (4) y "Viene."
(5), y alargar o simplificar el rótulo de la plata (6). Oír de verdad "Comentá", "Ese está vacío" y el segundo
"Reservado." (10-11).
