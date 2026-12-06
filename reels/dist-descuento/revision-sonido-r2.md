# dist-descuento · revisión de SONIDO Y RITMO · ronda 2 (06-12)

Material: `renders/dist-descuento-final.mp4` (47,23 s). Stems regenerados en una copia nueva del reel en el scratchpad
(`MEDIR=1 node gen.mjs`; `mezcla.wav` idéntica byte a byte a la del repo). Sin Chrome, sin tocar el reel.

## Medidas
- Integrado **-14,1 LUFS** (tolerancia ±0,3 ✓) · true peak **-3,0 dBTP** ✓ · pico de muestra -2,99 dBFS, sin clipping · LRA 3,0.
- Voz sobre resto por tramos de 0,5 s: mediana **+24,8 LU**, mínimo **+7,1 LU** (20,5 s) ✓. Los dos tramos más bajos
  (20,5 s +7,1 y 33,5 s +8,6) son colas de la ventana de 400 ms después de que terminó la palabra ("quince" de Héctor con el
  stinger; "madre" con el whoosh de la contraoferta): no tapan habla. Todo el resto, ≥ +16.
- Tramos sin voz en el final: máximo **-32,3 LUFS** ✓ (stinger: -35 LUFS después de la cola de la voz).
- Duración 47,23 s ✓ · parte 2 + cierre 23,99 s = **51 %** ✓ · cierre 44,30-47,23 = **2,93 s** ✓.
- Pausa antes de "Por eso hay que venderle más.": **0,70 s** ✓. Antes de "Entonces vendamos menos.": **1,01 s** ✓.

## Pausas entre parlamentos (habla real, stem de voz a -45 dB)
| entre | r1 | r2 | |
|---|---|---|---|
| Graciela → "Hecho." (2,3) | 0,17 | **0,37** | ✓ |
| "Hecho." → Héctor (4,1, corte) | 0,25 | 0,27 | baja, por el corte |
| Héctor → "Quince. Y el flete" (6,5) | 0,11 | **0,37** | ✓ |
| r2 → r3 (12,9, corte a la grúa) | 0,33 | 0,27 | baja, por el corte |
| r3 → "Por eso…" (15,4) | 0,77 | **0,70** | ✓ |
| "Por eso…" → Héctor (17,5) | 0,40 | 0,37 | ✓ |
| Graciela → "Diez, si el jefe…" (25,5) | 0,22 | **0,38** | ✓ |
| Héctor → "Quince, ni a mi madre" (31,0) | 1,19 | 0,33 | ✓ (casi) |
| r5 → "Entonces vendamos menos." (38,5) | 1,25 | 1,01 | ✓ |
| n5 → "…Con el quince." (41,3) | 0,50 | 0,44 | ✓ |
| "…Con el quince." → "Con el ocho." (42,4) | 0,15 | **0,18** | baja (sin cambio) |
| "Con el ocho." → "Mandá." (43,2) | 0,20 | **0,41** | ✓ |
| "Mandá." → "Comentá…" (44,2, corte al cierre) | 0,13 | 0,17 | baja, por el corte |

## Transcripción de nuevo (STT con el guion como pista y SIN pista), voces con atempo y pausas recortadas
Todas dicen el texto del guion, igual que en r1: r2 (atempo 1,15 + 2 pausas acortadas) "Nico vendimos más que nunca y
ganamos menos" · r3 (1,1) "conector perdemos en cada caja" (h muda, ver r1-7) · n2 (1,1) "quince y el flete te lo regalo" ·
h2 (1,08 + pausa) "Rubén mándame lo mismo con el 15" · r5 (1,2 + 2 pausas) "Nico vendimos lo mismo y ganamos casi el doble"
· r7 (1,17) "Comenta descuento y te mando cómo funciona para tu distribuidora" · narrador (1,08) "un sistema más tarde" ·
n1 (pausa acortada) "hecho para cerrarlo". Los cortes de pausa (`saca`/`acorta` en procesar.sh) caen en el centro de
silencios de -38 dB con fundido de 10 ms: no hay palabra cortada (ninguna palabra perdida en el STT sin pista).

## Puntos de r1
1. Cierre > 3 s → **resuelto** (2,93 s).
2. Nico pisa a Héctor → **resuelto** (0,37).
3. Graciela → Nico (P1 y Q1) → **resueltos** (0,37 y 0,38).
4. Ráfaga de Q5 → "Mandá." **resuelto** (0,41); "Con el ocho." sigue pegado (0,18): queda como respuesta seca, baja.
5. n1 → h1 0,27 por el corte: sin cambio, baja.
6. Burbuja muda ilegible → **resuelto** (se sacó; P3 en 0,72 s con las tres notis).
7-10. Voces dudosas: sin cambio, siguen bien.
11. Q4 sin cambio → **resuelto** (push-in en "Y ganamos casi el doble", ~37,0-38,0).
12. Huecos casi mudos → **acortados** (Aprobar 1,36 s; contraoferta 1,84 s; P3 1,17 s).
13. Hoja de contraoferta sin sonido → **resuelto** (whoosh-short en 33,67).
14. Chip "30 de noviembre" sin sonido → **resuelto** (tick en 9,85 y 34,89).
Duración → **resuelto** (47,23 s, 51 %).

## Defectos nuevos o restantes
1. **11,79-11,93 · media · r2: la pausa antes de "Y ganamos menos." quedó en 0,14 s** (en r1 era 0,25; atempo 1,15 + acorta
   0,07). Es la frase que plantea el problema y el tono pedía "pausa breve": ahora "más que nunca-y ganamos menos" sale de
   corrido y el contraste pierde fuerza. Sugerencia: no acortar esa pausa (sacar `acorta r2 1 0.07`) → +0,1 s; o atempo 1,1
   en r2. "Nico. ··· Vendimos" (0,21) está bien.
2. **44,32-47,13 · media (escuchar) · r7 con atempo 1,17: ~7,7 sílabas/s** (22 sílabas en 2,85 s), la línea más rápida del
   reel, justo el CTA. El STT la entiende entera y "descuento" está claro, pero el tono pedido es "invitación de dueño a dueño,
   media sonrisa" y a esa velocidad puede sonar a locución apurada. Escuchar; si suena apurado, atempo 1,1 (~3,02 s) y
   arrancar el cierre 0,1 s antes (h3 → r7 tiene 0,17 s) para quedar en ≤ 3,0.
3. **20,33-21,21 · baja · rótulo "El quince ya es su precio." ~0,88 s** antes del cartel (el plan pide ≥ 1,0 y los rótulos
   ≥ 1,2): con el stinger encima se lee justo. +0,15 s en P1 si sobra (la parte 2 sigue en ≥ 50 %).
4. **42,41-42,58 · baja · "…Con el quince." → "Con el ocho." 0,18 s.** Aceptable como réplica seca; 0,3 si se quiere el beat.
5. r5 con atempo 1,2 (el más alto): ~5,5 sílabas/s de habla, no suena acelerado por números; atempo conserva el tono. Sin
   acción (escuchar junto con el punto 2).

## Veredicto
Mezcla y niveles aprobados. Nada de gravedad alta. Todos los puntos de r1 de gravedad media resueltos. Quedan dos medias
para escuchar o retocar (1: pausa de "Y ganamos menos."; 2: velocidad del CTA) y tres bajas. Se puede entregar si al oído
1 y 2 están bien.
