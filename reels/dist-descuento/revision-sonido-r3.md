# dist-descuento · revisión de SONIDO Y RITMO · ronda 3 (06-12)

Material: `renders/dist-descuento-final.mp4` (48,27 s). Stems regenerados en una copia nueva del reel en el scratchpad
(`mezcla.wav` idéntica byte a byte a la del repo). Sin Chrome, sin tocar el reel.

## Medidas obligatorias
- Integrado **-14,1 LUFS** ✓ · true peak **-3,1 dBTP** ✓ · pico de muestra -3,15 dBFS, sin clipping.
- Voz sobre resto por tramos de 0,5 s: mediana **+24,8 LU**, mínimo **+13,2 LU** ✓ (mejor que r2, +7,1).
- Efectos sin voz: máximo **-32,3 LUFS** ✓.
- Cierre 45,26-48,27 = **3,01 s** (1 cuadro sobre 3,0: aceptable) · parte 2 + cierre 24,15 s = **50,0 %** ✓ (justo).
- Pausa antes de "Por eso hay que venderle más.": **0,70 s** ✓ · antes de "Entonces vendamos menos.": **1,01 s** ✓.
- r2, pausa antes de "Y ganamos menos.": **0,25 s** a -45 dB (≈ 0,29 a -38 dB, el umbral de procesar.sh) ✓, igual que la
  toma original: vuelve el contraste. "Nico. ··· Vendimos": 0,22 ✓.
- "…Con el quince." → "Con el ocho.": **0,34 s** ✓ · "Con el ocho." → "Mandá.": **0,41 s** ✓.
- Resto de pausas entre parlamentos: 0,33 / 0,33 / 0,38 / 0,32 / 0,44 ✓; 0,22 y 0,23 solo en cortes de plano (baja, ya
  informado).

## Atempo nuevos
- **r2 (1,1, 3,05 s):** STT con y sin pista "Nico vendimos más que nunca y ganamos menos" ✓. ~5,6 sílabas/s de habla: natural,
  no suena acelerado.
- **r7 (1,13, 2,95 s):** STT con y sin pista, la frase entera ✓; "Comentá" sigue agudo. ~7,5 sílabas/s (en r2 7,7): sigue
  siendo la línea más rápida, dentro de lo que pide su tono ("Rápido"). Baja, aceptable.

## Defectos
1. **45,22-45,29 · media · "Mandá." → "Comentá…" pegados: 0,07 s** (en r2 0,17). `T.c = fin("h3") + 0.02` y la voz de r7
   arranca en el mismo cuadro del corte: el remate final de Héctor no tiene un respiro para que pegue antes del CTA. No es alto
   (hay corte de plano y se entiende), pero es el remate. Opciones: (a) `T.r7 = T.c + 0.25` con la tarjeta entrando en
   `T.c` (cierre ≈ 3,26 s, pasa el 3,0 por 0,26); (b) cortar al cierre en `fin("h3") + 0.3` y compensar con r7 sin la cola de
   0,08 y sus micro-pausas internas (≈ 3,1 s); (c) dejarlo. Yo elegiría (a) o (b): un remate pisado pesa más que 0,2 s de
   tarjeta.
2. **Baja · parte 2 + cierre al 50,0 % justo:** cualquier recorte futuro de la parte 2 lo baja; cualquier aire nuevo en la
   parte 1 también. La opción (a) del punto 1 lo sube.
3. Bajas de r2 sin cambio: rótulo "El quince ya es su precio." corto antes del cartel; huecos de 0,22-0,23 s en cortes.

## Veredicto
**Nada de gravedad alta.** Mezcla, niveles, pausas de los remates y atempo aprobados. Queda una media (punto 1: "Mandá."
pegado al CTA), que no frena la entrega pero conviene arreglar si hay otra pasada.
