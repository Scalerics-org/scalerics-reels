# inmobiliaria-alquileres · revisión de sonido y ritmo · ronda 2 (revisor independiente)

Material: `renders/inmobiliaria-alquileres-final.mp4` (47,57 s, AAC 48 kHz estéreo), `assets/audio/mezcla.wav` y stems.
Regeneré la mezcla y los stems con `MEDIR=1 node gen.mjs` en una copia aparte (scratchpad): **md5 idénticos** a los del
repo, o sea que los stems están al día con la mezcla que lleva el MP4. Medido con ffmpeg (ebur128, astats, silencedetect),
numpy (envolventes de 20 ms, f0 por autocorrelación, búsqueda de muestras en cero), STT con `herramientas/tiempos.mjs`
y una hoja de cuadros del MP4 para la sincronía. **No se escuchó.**

## Veredicto
**Pasa en sonido, sin defectos de gravedad alta.** Los 8 de gravedad media de r1 quedaron arreglados salvo dos que
siguen a medias: el tramo de 5,9 s sin voz de Q3/Q4a (2) y el cierre de más de 3 s (6). Queda un defecto bajo de r1 a
medio arreglar (9: 6 clics de una muestra).

## Números
- **Integrado -14,0 LUFS · true peak -4,9 dBTP** (pico de muestra -5,35 dBFS) · LRA 10,4 LU · flat factor 0 · sin clipping.
- **Voz − (música + SFX)**, tramos de 0,5 s, ventanas pareadas (`medir.py`): mínimo **+10,8 LU**. Ningún tramo con voz
  por debajo de 6 LU (el más justo es 43,5 s, el arranque de "Comentá" sobre el pop de la tarjeta: voz -12,3, resto -30,6).
- **Techo por efecto -31:** ningún efecto lo pasa solo (gen.mjs lo limita por archivo). Único tramo sin voz que suma más
  de -31 es **34,5 s: -30,7** (ding del contador + tics + pop de "1 para llamar" sumados). Aceptable.
- Pausas de remate: 0,63 s de silencio antes de "Una." (8,27-8,90, música cortada, dos tics) · 0,26 s entre el final de
  "¡Cómo no!" (18,42) y el ding (18,68), y 0,72 s del ding a "Entró una." (19,41). Aire final: 0,33 s después de la última
  sílaba (47,24 → 47,57).
- Planos (de `T` en gen.mjs): ninguno pasa 3 s salvo **Z 3,42 s**. Q3 dura 2,85 s pero cambia algo cada 0,1-0,9 s.
- Sincronía revisada en cuadros: "Ya le confirmo." 1,88-2,75 y recién después el cartel "Silenciado" (2,78 con su clic);
  "Depositado dos veces" 12,89-13,90 con k-tick + pop; ding y renglón nuevo del extracto en 18,68; "Pago recibido" 25,5
  con su ding; recordatorios 32,88-33,36 con sus whoosh; contador 41 → 45 con tics 33,98-34,48; "18 → 0" en 43,13 con
  `cero.mp3`; tarjeta "Comentá ALQUILER" en 44,15 y "ALQUILER" dicho en 44,19. Todo en su lugar.

## Estado de los defectos de r1
| r1 | Estado |
|---|---|
| M1 contesta con la llamada silenciada | **Arreglado** (frase 1,88-2,75, Silenciar 2,78). |
| M2 Q3 mudo y muy bajo | **A medias**: subió de -36/-45 a -31/-36 LUFS momentáneos, pero el hueco sin voz ahora dura más (ver M-1 abajo). |
| M3 Q1i bajo | **Arreglado** en lo posible: -32/-34 con toque y ding; 2,4 s sin voz (23,90-26,31), aceptable. |
| M4 "para siempre" (s4) | **Arreglado**: toma nueva; STT oye "paga siempre le deposito" en el archivo y sobre la mezcla. |
| M5 "comentálquiler" (s8) | **Arreglado**: "Comentá" con la "tá" como sílaba más fuerte y aguda (0,32-0,50, 281 → 372 Hz, subiendo), corte de 0,12 s, "ALQUILER" 0,64-1,16 separado. STT (archivo y mezcla): "Comenta alquiler y te mando cómo funciona para tu inmobiliaria" (sin tilde, el STT no la pone). |
| M6 cierre 3,6 s | **A medias**: 3,42 s (ver M-2). |
| M7 "Depositado dos veces" 0,5 s | **Arreglado** (1,0 s). |
| M8 créditos en fuentes.md | Arreglado según NOTAS (lo verifica guion). |
| B9 clics de una muestra | **A medias**: quedan 6 de 12 (ver B-1). |
| B10 s5 cortada | Arreglado (fundido 80 ms; cola -15 dB a 0 en 50 ms). |
| B11 Q4s 3,44 s | Arreglado (Q4s 1,44 + Q4t 2,00). |
| B13 "tarde" y la vibración | Arreglado (vibración en P2 + 0,28). |
| B15 don Alberto bajo | Mejoró ~2 LU; sigue 2-4 LU debajo en al1/al2/al4 (ver B-3). |
| B16 "Una." baja | Arreglado (-8,7 LUFS M, la más fuerte del tramo). |
| B17 aire antes del ding | Mejoró poco: 0,26 s (antes 0,19); ding a -31. Pasa. |

## Defectos

### Gravedad alta
Ninguno.

### Gravedad media
**M-1 · 31,74-37,67 s · 5,9 s sin voz en la solución (cola de Q2c, Q3 entero, Q4a, arranque de Q4b), 20-25 LU debajo
del diálogo.** Después de "Esta." (termina 31,74) nadie habla hasta "Silvana, me depositaste." (37,67). La mezcla queda en
-31/-36 LUFS momentáneos (mínimo -35,8 en 32,5) contra -10/-14 del diálogo. Con la corrección r1 subió 5-9 dB, pero el
hueco se alargó (Q3 pasó de 2,30 a 2,85 s): r1 medía 5,3 s, ahora 5,9. Con el techo de -31 por efecto y la cama tope
-32 ya no se puede subir más el "resto": la única salida es una voz. En el celular, con ruido alrededor, es justo el
momento en que se ve el producto y parece que el audio se cortó. Arreglo sugerido: una línea corta sobre Q3 o Q4a, por
ejemplo Diego en 33,9 (día 9, contador a 45): "Ni los llamé." y Silvana en 35,6 (liquidación): "Y a don Alberto, su
liquidación." / o solo una de las dos; o adelantar el llamado de don Alberto ~1 s (Q4b en 36,3) recortando Q4a.

**M-2 · 44,15-47,57 s · el plano de cierre dura 3,42 s** (tope 3,0; la tarjeta de cierre va de 2,5 a 3 s). El constructor
lo dejó así para que la tarjeta caiga en "ALQUILER"; es razonable, pero sigue fuera de la regla. Arreglo sugerido (elegir
uno): (a) acelerar solo la cola "y te mando cómo funciona para tu inmobiliaria" ×1,08 con atempo (sale ~0,2 s) y bajar el
aire final a 0,3 s; (b) sacar 0,06 s del corte entre "Comentá" y "ALQUILER" y correr todo; (c) aceptarlo como excepción
explícita del coordinador. Con (a) queda en ~3,15 s; para llegar a 3,0 hay que combinar (a) y (b).

### Gravedad baja
**B-1 · clic de una muestra en cero a los 20 ms de 6 voces.** El `afade=t=in:d=0.008` de `partes/procesar.sh` no alcanza:
la muestra en cero que deja `silenceremove` (start_silence=0.02) está en la muestra 959 (20 ms), fuera del fundido. Quedan
en d2, s4, d3, narrador, d5 y d6. En la mezcla (salto de 0,2-0,3 de fondo de escala dentro de la voz): **8,923 · 9,753 ·
11,503 · 21,333 · 28,263 · 31,263 s**. Lo tapa el ataque de la voz, pero es un defecto real. Arreglo: `start_silence=0`
en el primer silenceremove de `rec()`, o fundido de entrada de 25 ms, o interpolar esa muestra; y regenerar esas 6.

**B-2 · total 47,57 s** (con diálogo, "hasta ~45 s"; r1 tenía 46,50). Parte 2 + cierre = 50,2 %. Si se toca M-1 adelantando
Q4b, se recupera ~1 s.

**B-3 · don Alberto sigue 2-4 LU debajo de Silvana y Diego** en al1 (0,1-1,8 s: -13,4/-15,3 contra -10/-12), al2
(14,3-15,9: -13,2/-13,9) y al4 (37,7-39,3: -14,3/-17,4). al5 ya está a la par. Es el gancho (primera línea): +2 dB más a
al1, al2 y al4 no rompe nada (la voz más fuerte del reel está en -8,7).

**B-4 · 9,73 s · "Ella" de "Ella paga siempre." dura ~0,12 s** y el STT no la escribe (sí "paga"). Con la burbuja
"Ella paga siempre." se entiende; no hace falta tocarla.

**B-5 · 44,19-44,31 s · el corte de 0,12 s dentro de s8 cae a -67 dB** (silencio digital entre "Comentá" y "ALQUILER").
Debajo hay música y el pop de la tarjeta (44,17), así que no se oye un agujero; solo si se rehace, poner un fundido corto
en vez de corte seco.

## Voces
"oyó:" de las tomas nuevas: s4 "paga siempre le deposito" (archivo y mezcla) · s8 "Comenta alquiler y te mando cómo
funciona para tu inmobiliaria" (archivo y mezcla; acento en la "tá" confirmado por energía y tono). El resto no cambió
desde r1 (ya verificadas). Ninguna a regenerar por inteligibilidad; solo las 6 de B-1 si se arregla el clic.
