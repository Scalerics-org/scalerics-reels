# tienda-cambio · revisión de sonido y ritmo · ronda 1 (13-12)

Revisor independiente. Medido sobre `assets/audio/mezcla.wav` + `stem-voz.wav` / `stem-resto.wav` (los de las 11:00, no se
regeneró nada) y sobre `assets/voice/*.wav` y `partes/rec|tomas/*.wav`. STT de Google por parlamento, con y sin
`speechContexts`, con recortes y a velocidad 0,7-0,8. No se escuchó nada (no hay oído): lo de pronunciación sale de STT +
envolvente, f0 y centroide espectral. No se abrió Chrome. No hay MP4 todavía: falta repetir nivel/pico sobre el render final.

## Defectos

1. **25,24-28,18 s · g4 "¡Mirá! Tenía ticket. Y sin precio." · ALTA.** "ticket" sale acentuado al revés. En la toma elegida
   (13-graciela-c, atempo 1,1) la sílaba "ti" (26,18-26,28 s del reel) dura 100 ms a -16 dB y "ket" (26,40-26,66) dura
   260 ms a -9 dB con el tono cayendo de 290 a 110 Hz: suena "tiQUÉT". STT sin contexto: "Mira tenía **que que** y sin
   precio" (0,77), alternativas "Quique" / "Kike"; el recorte de la palabra sola: "Piqué" (0,56). En g2 la misma voz dice
   "ticket" bien (ti -9 dB, ket -13). Es la palabra de la solución. Corrección: usar `13-graciela-a` (STT "Mira tenía
   ticket y sin precio", 0,94; dura 4,02 s, hay que recortar huecos) o `13-graciela-b` (0,83), o regrabar; no pasar de
   atempo 1,07. El "¡Mirá!" SÍ está (0-0,46 s del archivo; el STT lo pierde solo cuando se le pasa el guion como contexto).
2. **0,30-0,74 s · g1 "Pao, vengo a cambiar esto." · MEDIA.** La toma c no tiene la "P": el archivo original arranca de
   silencio digital directo a la vocal (sin explosión), y lo que hay en 0-0,44 s es una vocal a→o de 440 ms ("ao"). El STT
   no oye "Pao" ni entero, ni con la frase de contexto, ni a 0,8x, ni recortado (0-0,75 s: "vengo" / "o vengo"). La toma
   `01-graciela-b` sí: "Pao vengo a cambiar esto" (0,95). Corrección: cambiar a la toma b (1,79 s, +0,10 s) o regrabar.
3. **27,05-29,74 s · el celular · ALTA (ritmo).** La compra entera pasa en 2,69 s y en silencio de voz: lector 0,42 s,
   "Cambiá tu regalo" 0,55 s, "Otro color" (dos productos + "¿Cómo lo querés?" + dos opciones) 0,92 s, "Cambio confirmado"
   0,80 s. No se llega a leer qué compra el dueño, y es el tramo sin voz más largo de la parte 2 (28,18-30,60 = 2,42 s).
   Corrección: ~1,2 s por pantalla (≈ +1,3 s en total) y sacarlos de otro lado (ver 4 y 12).
4. **8,11-9,06 s · montaje · MEDIA (ritmo).** Chat 0,50 s y planilla 0,45 s: son destellos, no se leen ("214 ventas" es el
   dato). El rótulo "18 en la fila · 25 minutos cada cambio" entra en 8,73 y queda 1,28 s para 7 palabras. Corrección:
   chat ≥ 0,8 s, planilla ≥ 0,9 s, o sacar el chat y dejar planilla + reloj.
5. **Huecos entre parlamentos de 0,16-0,18 s, todos iguales · MEDIA.** 1,88→2,04 · 2,90→3,06 · 4,70→4,86 · 5,74→5,92 ·
   11,38→11,56 · 14,04→14,20 · 16,00→16,20 · 34,96→35,14 · 38,74→38,92. La pauta del repo es 0,35-0,6 s; así suena a
   metralleta de TTS, sobre todo 0-7,9 s (cinco réplicas con atempo 1,07 y cuatro huecos idénticos). Corrección: 0,28-0,40 s
   variados; el "¿Qué ticket?" de Graciela puede pisar casi la pregunta (0,15) y el "No se pregunta." pide 0,4 antes.
6. **11,56-12,12 s · pa3 "Después." · MEDIA.** Queda 6,6 LU por debajo de la línea anterior (M máx -17,3 contra -10,7 de
   Mica; RMS -20,2 contra -14,2). Las voces se normalizan por pico (-5,5 dBFS todas), no por sonoridad. Es el remate del
   cartel DESPUÉS y está fuera de cuadro. Corrección: +4 dB a pa3 (o normalizar todas las voces por LUFS, no por pico).
7. **Sonoridad despareja entre personajes · BAJA.** M máx por línea: Graciela/Mica -10,0 a -11,8; Paola -12,0 a -13,6;
   Walter -11,3 a -12,4. Paola (la protagonista) queda ~2 LU debajo de Graciela en cada cruce. Misma corrección que 6.
8. **32,53-33,11 s · g5 "¿Ya está?" · BAJA.** Está, pero comprimido y bajo: "sha" 60-80 ms de vocal a -16,5 dB (el resto de
   la línea a -13). STT del recorte: "Z" / "Zeta" / "cesta" / "se está"; entero: "y mi nuera se entera" (lo pierde). Es la
   única toma con "se entera" bien (a: "sentía", b: "sentirá"). Corrección: +3 dB solo a ese tramo; si se regraba, pedir
   "¿Ya está?" más marcado.
9. **17,3-22,0 s · la música "se corta seca" pero ya no se oía · MEDIA.** Música con techo -35 LUFS; desde 17,3 baja a x0,25
   (-12 dB) y debajo de la voz x0,7 más: llega al stinger en ≈ -47/-50 LUFS. El corte de 22,02 corta algo inaudible: se
   pierde el recurso cómico. En general la cama queda 23-28 dB debajo de la voz (resto integrado -38,3 LUFS, mediana -40,7;
   la norma pide 6 LU): en el celular es voz seca. Corrección: bajar la música recién 0,3 s antes de "Tiene el precio en
   reales." y solo a x0,5; que llegue al stinger en ≈ -38 y ahí se corte.
10. **Ambiente igual con fila y sin fila · MEDIA.** Parte 1 (local lleno, 11 personas) y parte 2 (local vacío) usan el mismo
    `amb()` (zumbido -49 + calle -45). No hay murmullo de gente ni en 0-22 s ni en el montaje. El contraste lleno/vacío
    no existe en el sonido. Corrección: murmullo real CC0 (anotarlo en fuentes.md) en 0-22,0 s, que suba en el montaje
    8,1-10,0 y en P4g cuando la fila se asoma; parte 2 sin él.
11. **28,49 s · segundo toque del celular · BAJA.** `toque(T.toca2 - 0.03, -49)` queda en -44, 5 dB debajo de los otros dos
    (-39 y -37): el toque de "Azul" no se oye. Corrección: -44 como el primero.
12. **47,93 s · final · BAJA.** La última palabra termina en 47,70 y el reel en 47,93: 0,23 s de cola, y el fundido de
    0,8 s de la música pasa entero debajo de "para tu tienda". Corrección: +0,3 s de cola (cierre 2,9 → 3,2 s) o adelantar
    pa10 al corte y acortar el fundido a 0,3 s.
13. **Duración 47,93 s · BAJA.** El tope del repo para diálogos es ~45 s. Si se suma lo de 3 y 5 se va a ~50. De dónde sacar:
    Q2 general 30,24-31,81 (1,57 s de piso vacío antes de la tablet), estante 40,54-41,22, hueco 40,08-41,50 (1,42 s).
14. **22,0-22,5 s · stinger + golpe de la frente · BAJA.** Único tramo donde música+SFX pasa -31: M máx -30,7 LUFS en 22,4 s
    (stinger -33 + `k-book_place_1` -33 sumados). Corrección: -1 dB a cualquiera de los dos.
15. **g2 y g3 con muestras recortadas a 0 dBFS · BAJA.** `assets/voice/g2.wav` 57 muestras (corrida máx 5) y `g3.wav` 31
    (corrida máx 3), pico verdadero 0,0 dBFS: el atempo + resample pasó de escala. En la mezcla quedan a -5,5 (no clipea el
    final), pero la distorsión ya está en la fuente. Corrección: `volume=-3dB` antes de `atempo` en `partes/procesar.sh`.
16. **24,85-25,24 s · BAJA.** El narrador (archivo de 2,40 s) termina de sonar en 24,85; Q1 corta en 25,02 y Graciela entra
    en 25,24, a 0,39 s del final del narrador y 0,22 s del corte, con whoosh (24,82), rasgado (25,04) y papel (25,14)
    encima. Apretado. Corrección: g4 a 25,40.

## No son defectos (verificado)

- **5,7 LU en 28,5 s: artefacto de ventana, no real.** En 28,5-29,0 s el stem de voz es silencio digital (RMS -120 dB); la
  voz termina en 28,18. El -31,4 "de voz" es la cola de la ventana de 400 ms. El peor tramo con voz de verdad: 44,5 s, 11,7
  LU. Los 84 tramos con voz ≥ 11,7 LU salvo ese.
- **pa10 "Comentá CAMBIO…": dice "cambio".** El "cambió" sale solo cuando `tiempos.mjs` le pasa el guion como
  `speechContexts`. Sin contexto, las 7 tomas y la final dan "cambio" primero (0,89 contra 0,87 "cambió"); recorte
  45,45-45,91: "cambio" 0,86. Acústica: "cam" 90 ms, pico -14,3 dB, f0 308→270; "bio" 150 ms, pico -16,0 dB, f0 sube a 314
  en la semivocal y cae a 247. La intensidad está en "cam"; el final largo y agudo es entonación de continuación antes de
  la pausa (45,88-45,93). Ambiguo para una máquina, no hay que regrabar. "Comentá" con la tónica en "tá" (f0 327, -14 dB).
  `T_CAMBIO = 0,42` coincide (arranca en 0,43).
- "¿Y esta dónde la anoto?" (mi1): "es" 140 ms a -8 dB, "ta" 110 ms a -10,4: tónica en la primera, es "esta". El "está" /
  "la noto" del STT es ortografía y sinalefa.
- "¿Tenés el ticket?": sin contexto "tenés" (0,84). "¿El código, Walter?": "wolter" es grafía, primera vocal abierta.
- "El Chuy me queda lejos." y "Me voy al Chuy.": exactos. "Tiene el precio en reales.", "Es un regalo. No se pregunta."
  (g3 y pa7), "Walter. Esto no es de acá.", "¿Segura?", "Ya se anotó sola.", "¿El código, Graciela?", narrador: exactos.
- Sin parlamentos solapados (hueco mínimo 0,13 s). Atempo 1,04-1,10: sin evidencia medible de artefacto salvo el punto 1.

## Lo que está bien (números)

- Integrado **-14,0 LUFS**, LRA 4,2 LU, pico verdadero **-4,7 dBFS**, pico de muestra -4,71 dBFS, 0 muestras ≥ 0,999; el
  limitador (techo -3,4) no actúa nunca. Mezcla = suma de stems (residual -75 dB, 95 muestras de retardo del limitador).
- Tramos sin voz: máximo -31,0 LUFS (9,5 s, el reloj), después 9,0 s -31,3 y 22,5 s -31,4.
- Pausas: "¿Segura?" termina 16,88 → inserto de la etiqueta 17,00-18,15 → "Tiene el precio en reales." 18,35 (0,20 s después
  del corte a Paola; 1,47 s sin voz, con tick en 17,02). "…reales." 19,97 → "El Chuy…" 20,49: **0,52 s**. "…Walter?" 42,67 →
  "Me voy al Chuy." 43,28: **0,61 s**.
- Ningún plano de más de 3 s (el más largo: P1e 5,82-8,11 = 2,29 s y Q2d 35,04-37,37 = 2,33 s). Cierre 45,03-47,93 = 2,90 s.
- Silencios sin voz > 0,8 s, todos con acción y SFX: 7,91-10,11 (montaje), 12,12-13,05 (pila), 16,88-18,35 (etiqueta),
  21,91-22,71 (stinger), 28,18-30,60 (celular), 40,08-41,50 (estante + Walter), 44,25-45,07 (Walter se va).
- SFX presentes y en sincro: caja de Graciela 0,02 · teclas del chat 8,17-8,47 · hoja 8,64 · reloj 5 tics desde 9,18 ·
  verde a la pila 11,52 · cinta 12,17 · pasos y caja de Walter 12,79 / 13,07 · giro de la caja 16,68 + tick 17,02 · stinger
  22,00 · frente de Mica 22,27 (la pose llega en 22,29) · cartel whoosh 22,63 + 5 pops + whoosh 24,82 · tarjeta 25,04 ·
  lector QR 27,29 · toques 27,99 / 28,49 / 28,82 · ding 28,97 · puerta y campanita 30,22 · tablet dos tonos 31,99 + ding
  32,27 · contadores 39,34 / 39,64 / 39,94 · estante 40,82 · caja de Walter 41,48 · lector sin código 42,93 · pasos y
  puerta 44,41-44,75 · pops del cierre 45,06 y 45,49. Ninguno sintetizado.
- Música: loops de 12,0 s y 12,68 s; la parte 2 entra con fundido de 0,6 s. Sin cortes raros salvo el punto 9.

## Para regrabar o cambiar de toma

g4 (obligatorio: "ticket") · g1 (cambiar a la toma b: "Pao") · opcional g5 ("¿Ya está?"). pa10 no.
