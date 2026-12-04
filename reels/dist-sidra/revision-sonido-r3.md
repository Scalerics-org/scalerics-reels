# dist-sidra · revisión de sonido y ritmo · ronda 3 (revisor independiente)

**Qué medí:**
- MP4: `renders/dist-sidra-final.mp4` (52,1 s con el relleno del AAC; DUR 51,97) y el render previo, `renders/dist-sidra.mp4`.
- Stems: los saqué de una COPIA del reel en el scratchpad (`MEDIR=1 STEMS=1 node gen.mjs`). La `mezcla.wav` de la copia es idéntica bit a bit a la del reel.
- Ganancia en el tiempo: comparé mezcla.wav → render → final por tramos de 0,5 s, alineados a la muestra.
- STT de Google es-UY: 4 alternativas, sin `speechContexts`, sobre cada parlamento cortado del MP4 final.
- Cuadros: hojas cada 0,5 s y tiras a 30 fps en los cortes.
- **No escuché el audio.** Lo que depende del oído va marcado "ESCUCHAR".

## Números
| Medida | MP4 final | Vara |
|---|---|---|
| Integrado | -14,0 LUFS | -14 |
| True peak | -1,6 dBTP (pico de muestra -1,8) | ≤ -1,5 |
| Clipping | ninguno (flat factor 0) | sin clipping |
| LRA | 7,0 LU | ≤ 11 |
| Voz contra música + SFX, por tramos de 0,5 s | mediana +25,0 LU · mínimo +14,8 LU | ≥ 6 |
| Tramos sin voz | **máximo -26,8 LUFS: 7 tramos pasan -31** | ≤ -31 |
| Tramos sin voz en mezcla.wav y en el render previo | máximo -31,9 LUFS | ≤ -31 |

## Defectos

### 1. ALTA · 11,0 y 39,5-42,5 (P3o, y Q3i → Q4 → Q4m) · loudnorm en modo "dynamic" sube los huecos sin voz por encima de -31

**Qué pasa.** El paso10 pidió `linear=true`, pero loudnorm cayó a modo dinámico (`normalization_type: dynamic`).

**Por qué.**
- El render de hyperframes re-codifica a AAC el audio de mezcla.wav, y en 31,39 s (r1b, "Es tuyo") el pico pasa de -3,4 a -1,4 dBFS: es un sobrepico del AAC.
- Entonces la primera pasada mide `measured_TP` -1,29 e `I` -14,26.
- Lineal haría falta +0,26 dB, y eso daría -1,03 dBTP, que es mayor que -1,5. loudnorm no puede hacerlo en lineal y pasa a dinámico.

**Qué hace el modo dinámico.** Corre la ganancia con ventanas de unos 3 s y sube los tramos bajos:
- Final contra render: +2,3 a +4,4 dB en 9,5-11,5 s y **+4,1 a +5,4 dB en 40,0-42,0 s**.
- En el resto queda en +0,1 a +0,3 dB.
- Primeros 6 s: +0,8 dB.

**Los tramos que pasan -31 en el final:**

| Tramo | LUFS |
|---|---|
| 11,0 | -30,2 |
| 39,5 | -30,9 |
| 40,0 | -30,2 |
| 40,5 | -28,4 |
| 41,0 | -28,2 |
| 41,5 | -26,8 |
| 42,0 | -28,0 |

En el render previo y en mezcla.wav, los mismos tramos están todos en -31,9 o menos.

**Efecto sobre la mezcla:**
- La relación voz/resto no cambia, porque la ganancia es de banda ancha y lenta.
- La cama de pizzicato, los pasos, los whoosh y los ticks del panel suben hasta 5 dB justo en el tramo mudo de Q4.
- Además hay un leve bombeo al entrar h2b (42,5: +0,5 dB).

**Cambiar** (probado):
- **Opción A (la recomendada).** En paso10.sh, el audio sale de `assets/audio/mezcla.wav`, no del AAC del render: `-i renders/dist-sidra.mp4 -i assets/audio/mezcla.wav -map 0:v -map 1:a`.
  - Ganancia lineal pura: `-af volume=<-14 - I medido>dB` (hoy +0,2 dB), sin loudnorm.
  - Lo probé: mezcla.wav +0,2 dB → AAC 192k da **-14,1 LUFS y TP -2,4 dBTP**.
  - De paso se evita la doble codificación AAC.
- **Opción B.** Si se queda loudnorm, que paso10.sh **falle** cuando `normalization_type` no sea `linear`, y bajar el limitador de gen.mjs de `limit=0.675` a `0.6` para dejar margen al sobrepico del AAC del render.
- **En los dos casos:**
  - En gen.mjs, bajar la tolerancia del lazo de 0,2 a 0,1 LU: hoy mezcla.wav queda en -14,2.
  - Volver a correr `python3 medir-sfx.py <wav del MP4 final> assets/audio/stem-voz.wav` sobre el final, no sobre la mezcla.

### 2. MEDIA-BAJA (ESCUCHAR) · 20,26-21,54 y 42,78-44,06 · h2 "Rubén, ¿y mi sidra?"
- **STT sin contexto, en el MP4 y en las dos apariciones:**
  - "Rubén y me sidra" (0,66) · "Rubén y Mi sidra" · "Rubén y me cidra" · "Rubén y **misi bra**".
  - "misi bra" es la alternativa de mayor confianza (0,83-0,84).
- "sidra" ya aparece en 3 de 4 alternativas, y el empalme ya no tiene hueco: la envolvente es pareja en 0,90 s.
- "me" en lugar de "mi" es una confusión normal del STT. Lo que preocupa es "misi bra": la "s" sigue sonando larga o pegada.
- Hay 0,18 s de cero digital entre "Rubén," y "¿y mi" (0,48-0,66 s del wav). Es una pausa natural, no un defecto.
- **Cambiar:** escucharlo. Si suena "misi-dra", acortar 30-40 ms de la "s" en el empalme. Si suena bien, dejarlo: el globo lo aclara.

### 3. BAJA (ESCUCHAR) · 36,51 · d3 "De Héctor." se oye "vector"
- STT: "vector de los cuatro lados" en 2 de 4. Las otras 2 dicen "de Héctor".
- Es igual que en la ronda 2, con algo de mejora. El globo lo aclara.

### 4. BAJA (ESCUCHAR) · 48,76 · r5 "Comentá" se oye "Comenta"/"comentar"
- STT: "Comenta reserva…" en 4 de 4.
- Es la misma toma de siempre. RESERVA y el resto de la línea se oyen bien, y la palabra está en la tarjeta.

### 5. BAJA · voces con muestras clavadas en ±1 antes de la mezcla
- h2.wav tiene 24, n4.wav 24 y h1.wav 12. El `adeclip` no las saca del wav, porque reconstruye por encima de 1 y vuelve a recortar al escribir en s16.
- El MP4 final no tiene clipping. Si se toca, bajar 1-2 dB antes del adeclip.

### 6. BAJA (opcional) · turnos sin aire
- h1 → r1 0,07 s (2,29 → 2,36).
- n1 después de g1: 0,08 s.
- h2b → r4 0,09 s (44,06 → 44,15).
- Funcionan como respuestas rápidas. Opcional.

### 7. BAJA · cierre de 3,30 s
- C va de 48,67 a 51,97, la voz termina en 51,78 y la cola es de 0,19 s.
- Está en el límite, igual que en la ronda 2.

## Verificación de la ronda 2
| # r2 | Qué era | Estado |
|---|---|---|
| 1 | n4 arrancaba raro y el globo salía 0,28 s antes | **RESUELTO.** La voz arranca 0,01 s después del globo (33,52 → 33,53). STT "esa es de Héctor te reservo otra" (0,88), con "de Héctor" en 4 de 4. |
| 2 | La "s" doble de h2 | **MEJOR.** El empalme ya no tiene hueco, pero el STT todavía da "misi bra" (punto 2, ESCUCHAR). |
| 3 | Héctor recortado desde Gemini | Se pasó adeclip, pero quedan muestras en ±1 en el wav. El final está sin clipping (punto 5). |
| 4 | d3 "vector" | Igual: 2 de 4 (punto 3). |
| 5 | r5 "Comentá" | Igual (punto 4). |
| 6 | Rótulo "avisa" | **RESUELTO.** Ahora es "Te avisa el 9, no el 23". |
| 7 | Crédito de k-cloth | **RESUELTO.** Está en la línea 69 de fuentes.md. |
| 8 | h1 → r1 sin aire | Igual, opcional (punto 6). |
| 9 | Corte Q1p → Q2 sin sonido | **RESUELTO.** Hay un whoosh en 33,37. |

## Ritmo y sincronía
- **Globos contra voz:** todos los parlamentos arrancan entre +0,01 y +0,03 s después de su T. Q5: el globo h2b sale en 42,73 y la voz en 42,78.
- **Pausas de los remates:**
  - 1,29 s antes de "Tranquilo, jefe." (la grúa).
  - 0,52 s entre "¿y mi sidra?" y "Conseguí…".
  - 0,59 s antes de "¿Te vendo?", con la palmada adentro (23,44).
- **Planos de más de 3 s:** P1 (4,26 s), P2 (3,93 s) y Q5 (4,84 s). En ninguno pasa más de unos 2,1 s sin un cambio (globo, escritura, cinta, camión, "Mandame dos cajas.").
- **Tramo mudo:** Q3i, Q4 y Q4m van de 38,4 a 42,7 sin voz, pero con vibra, glitch, click, cero, whoosh, pasos, ticks y cero.
- **Cartel:** 2,09 s, con el narrador adentro. STT: "un sistema de reservas más tarde" (0,95).
- **SFX:** hay en todas las acciones visibles que revisé en las hojas: fibra, cinta y pop por cartón, órbita, grúa con glitch, pasos, vibras, palmada y caja, stinger, toques y notificaciones, ticks y cero del panel, camión, pop de la tarjeta y de la línea chica. No falta ninguno.
- **STT bien** (sin contexto): h1, r1, g1, n1 ("Tusa/chucha" en las alternativas, "tuya" en la primera), r2 "Darío carga la de Héctor", d2, n2, n3, h3, h4, nar, r4 y h5.

Archivos de trabajo: /tmp/claude-0/-home-user-scalerics-reels/e9d2f830-263c-5d57-a3d4-840dc00d4528/scratchpad/sonido-dist-sidra-r3/ (cmp-render-final.txt, stt-final.txt, sfx-lista.txt, hoja-1.png, hoja-2.png).
