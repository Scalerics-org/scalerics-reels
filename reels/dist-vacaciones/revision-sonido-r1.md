# dist-vacaciones · revisión de sonido y ritmo · ronda 1 (revisor independiente, 09-12)

Medido sobre assets/audio/mezcla.wav y los stems stem-voz / stem-resto (12:46, misma corrida que la mezcla). Sin Chrome.
Voces: tiempos.mjs (STT Google) sobre cada assets/voice/*.wav, y además cada archivo con 0,6 s de silencio adelante y
atrás y con 4 alternativas, con y sin pista de frase (script en el scratchpad), para separar defectos reales de
artefactos del STT.

## Lo que pasa (sin defecto)
- Voz sobre resto: medir.py (ventanas pareadas de 400 ms por tramo de 0,5 s) mínimo +8,3 LU, mediana +23,1. Mi medición
  RMS por tramos de 0,5 s: mínimo +12,6 dB (17,0 s), ningún tramo con voz por debajo de 6.
- Huecos sin voz (efectos y cama): máximo -31,5 LUFS (10,5-11,0 s, el montaje). Pasa, con solo 0,5 LU de margen.
- Mezcla: -14,1 LUFS integrado, LRA 6,5, true peak -3,6 dBTP, pico de muestra -4,44 dBFS (el alimiter de 0,6 actúa en
  315 muestras, es limitación suave, no clipping), 0 muestras por encima de 0,99.
- Pausas antes de los remates: "Que está acá." 0,60 s (8,20 → 8,80) · "¡No! ¡Molestame!" 0,70 s (15,00 → 15,70), con la
  cama cortada seca en 15,07 (solo olas a ~-37 dB en la pausa: bien).
- Q1 (callback): 1,8 s de silencio con olas después de la frase (25,38 → 27,18). El chiste se oye.
- Cierre: 42,34 → 45,70 = 3,36 s; la tarjeta "Comentá PLAYA" entra a 42,72, sobre la palabra.
- Burbujas: textos idénticos a las tomas y entradas en el inicio de cada voz (-0,04 s); cartel "Un sistema más tarde…"
  = lo que se oye (STT 0,97).
- "Molestame" (r5): NO hay que regenerar. Con pista el STT da "no molestame" (0,97) y sin pista está entre las
  alternativas ("no molestame" 0,90); "molestarme" es sesgo del modelo de lenguaje.
- n1 "Jefe…", r2 "Al precio…", n3 "¿No eran…", g2 "¿Estás de…": el STT se comía la primera palabra solo porque el
  archivo arranca sin silencio; con 0,6 s adelante las oye enteras. No es un defecto.

## Defectos

1. **Media · 19,08-19,24 · sin pausa antes del remate del remate.** "¿No eran diez días?" termina 19,08 y "Acá descanso
   más." arranca 19,24: 0,16 s (pedido: ≥ 0,5). El corte a P5r cae en 19,14, encima. Corrección: en gen.mjs
   `T.p5r = fin("n3") + 0.15; T.r6 = fin("n3") + 0.6` (Rubén sigue sin levantar la vista en ese aire).

2. **Media · 20,53-21,00 · el rótulo "Vacaciones: 3 de 10" (con stinger) dura 0,47 s** antes del corte al cartel: no se
   llega a leer y el stinger se corta con el whoosh del cartel (20,96). Corrección: `P1 = fin("r6") + 1.0` (rótulo ≥ 0,85 s).

3. **Media · 10,25-11,40 · montaje P3 de 1,15 s (el plan pedía 1,8).** En 1,15 s entran 3 burbujas mudas (~0,38 s cada una,
   no se leen), el contador 3 → 17 → 41, 4 pops, 3 vibraciones, 2 ticks y el whoosh: los SFX se amontonan y es el único
   tramo que llega al techo (-31,5 LUFS). Es el gag visual de "la playa se vuelve oficina". Corrección: `T.p4 = T.p3 + 1.8`
   (o 1,6) y repartir los SFX en ese largo; para compensar la duración, acortar el silencio de Q1 al 1,2 s del guion
   (`T.levanta = fin("r1b") + 0.6`, `T.q2 = T.levanta + 0.7`). Volver a correr medir-sfx.py: que quede ≤ -31.

4. **Media · 29,67-30,75 · Héctor "¿Sin llamar a Rubén?" suena "¿Sí, llamar a Rubén?".** No es la primera sílaba
   cortada: la /n/ se funde con la "ll" (sheísmo). Las 3 tomas (a, b, c), con silencio adelante y 4 alternativas, dan "sí
   llamar a Rubén" arriba; "sin" aparece solo como alternativa 4 con pista. Con la burbuja se entiende, sin ella no.
   Corrección: regenerar 12-hector con el tono pidiendo "SIN" marcado y un corte mínimo ("¿Sin… llamar a Rubén?"), o
   cambiar la línea a "¿Y no lo llamás a Rubén?" (cambia burbuja y guion.txt). Volver a pasar el STT con silencio adelante.

5. **Baja · 8,80-9,80 · r4 "Que está acá."** El "Que" está (0-0,26 s del archivo); "Estaca" era el STT sin silencio
   adelante. Con silencio oye "que está acá" (0,87, con pista) o "Qué es taka" (sin pista): la sinalefa "está acá" es
   natural. No hace falta regenerar. Solo si al escucharla el "Qué" suena a pregunta, regenerar 06-ruben.

6. **Baja · 37,12-37,24 · 0,12 s entre "Le pido a Nico." y "Eso. Molestalo a él."** Es el remate de la parte 2 (callback
   del "¡Molestame!", que tuvo 0,7 s). Corrección: `T.r7 = fin("g2") + 0.4`.

7. **Baja · 34,31-39,30 · Q4 pantalla partida 5,0 s con el mismo encuadre** (las burbujas cambian cada ~1 s y la
   tarjeta entra a 38,55, así que no queda muerto). Sugerencia: push-in lento en la cámara de abajo desde r7 (37,24).
   P2 (3,81-8,26, 4,45 s) y Q1 (22,85-27,18, 4,33 s, el silencio es el chiste) están bien por lo mismo.

8. **Baja · ~38,8 · Graciela corta en Q4 sin el tono de cortado** que sí tiene P4 (17,26, k-tono). Por simetría del
   callback, un k-tono suave (techo -44) al final de r7, antes del noti del pedido.

9. **Baja · 41,49 · el celular entra al hielo con k-plastico.** Un tintineo de hielo real CC0 (anotar en fuentes.md)
   vende mejor la acción. Opcional.

10. **Baja · 42,42 · r9 "Comentá":** el STT escribe "Comenta" (no distingue el acento). Escuchar que sea aguda (voseo);
    si suena "comenta", regenerar 17-ruben.

## Respuesta a las dudas del constructor
- "Que está acá.": no regenerar (defecto 5).
- "¿Sin llamar a Rubén?": sí regenerar o reescribir (defecto 4).
- "Molestame": no regenerar (está bien).
