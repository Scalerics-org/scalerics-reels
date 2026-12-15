# gym-que-me-toca · revisión de sonido y ritmo · ronda 3 (15-12)

Revisor independiente, ronda 3. Medido sobre `renders/gym-que-me-toca-final.mp4` (06:37 UTC, 45,00 s, AAC 48 kHz estéreo) y
`assets/audio/` con ffmpeg (ebur128, astats, silencedetect), numpy (envolvente, f0 por autocorrelación y cepstrum, centroide)
y Speech-to-Text con tres configuraciones sin pistas: es-UY (default), es-US `latest_long` y es-US `latest_short`, con 0,4 s
de silencio antes y después. Los scripts están en el scratchpad de la sesión, no en el repo. No se abrió Chrome ni se tocó
nada del reel. Nadie escuchó el audio: lo de pronunciación sale del STT, la envolvente y el pitch.

**Misma tanda:** el audio del mp4 crudo y del final correlaciona 0,9997 / 0,9992 (muestra a muestra) con `mezcla.wav`, desfase 0;
la envolvente de `stem-voz.wav` se alinea con la mezcla (0,993, desfase 0 a 10 ms; 1 ms fino, del decodificador). `tiempos3d.js`
(05:25) es posterior a `procesar.sh`/voces (04:50) y su `ENV` ya trae la boca de "¿Ya?" y de "Graciela, la tuya…".

## Veredicto: SE ENTREGA (sonido y ritmo). Ningún defecto de gravedad alta ni media; quedan 4 bajos.

El alto de la ronda 2 está corregido: "Graciela, la tuya no aparece." y "¿Ya?" suenan, se entienden y tienen su boca.

## Defectos (todos bajos)

1. **[baja] 37,40 · un whoosh de la pesa rusa con la pesa quieta; 38,61 / 39,81 / 41,02 caen fuera de fase.** En `gen.mjs`
   los whoosh van cada 2π/5,2 s desde `T.q4 + 0,35`, pero desde la ronda 2 `tres.js` congela el balanceo arriba de 36,44 a
   38,63 (diálogo "Nacho, ¿y eso?" / "Rutina nueva."). El de 37,40 suena sobre el primer plano de Nacho con la pesa quieta en
   el pecho; los de después quedan corridos medio ciclo (en el punto muerto, no a mitad de la bajada) y desde 38,46 (Q4g)
   Nacho ni está en cuadro. Están a techo -47 con pasabajos y por debajo de la cama: casi inaudibles.
   Corrección: en el `for` de Q4, saltear los `t` entre `a0` y `b0` y, después de `b0`, correr la fase en `b0 - a0`; o
   cortar el bucle en `T.q4g`.
2. **[baja] 17,64 · g8 "Esa la sé de memoria.": la "E" dura ~70 ms.** La toma `08-graciela-c` arranca ya en la vocal (la "E"
   ocupa 0,00-0,07 s, después "s" 0,08-0,15). STT: es-UY "esa la sé de memoria" 0,85-0,89 en el archivo y el stem, pero en el
   mp4 la primera opción es "está la sé de memoria" (0,65) y los modelos `latest` oyen "es a la sede (de) memoria". Es la misma
   toma y el mismo resultado de las rondas 1 y 2; se entiende con la burbuja. Corrección: ninguna obligatoria; si al
   escuchar suena "sa la sé", probar `08-graciela-a`/`b` o regenerar solo esa frase.
3. **[baja] 41,59 · m18 "Comentá RUTINA…": sigue a ×1,12 y la "-tá" salta una octava.** Acento: **"comen-TÁ", con confianza
   alta (~85-90 %)**. La sílaba final (0,28-0,56 s del archivo) dura 0,28 s contra ~0,11 s de "co" y "men" (2,5×), es 3-6 dB
   más fuerte (-11,6 contra -14 a -22 dB) y su f0 sube de ~140 Hz a ~271 Hz (verificado contra error de octava: la
   autocorrelación a 271 Hz da 0,90-0,94 y a 136 Hz 0,62-0,79 en esa sílaba; en "comen" es al revés). Los modelos `latest`
   transcriben "comentar" (0,96-0,98), que en rioplatense se oye igual que "comentá" y no como "coMENta"; es-UY escribe
   "Comenta" sin tilde (0,89-0,90), como siempre. La línea entera se entiende en las tres configuraciones. Lo único dudoso:
   un salto de ~11 semitonos en una voz grave puede sonar exclamativo o "quebrado"; escucharla. Corrección: ninguna
   obligatoria (a ×1,0 el reel pasa de 45 s, ya anotado por el constructor).
4. **[baja] planos de más de 3 s:** P1 0-3,24 (3,24 s) y Q1 22,16-25,48 (3,32 s), sin cambio desde r2, los dos con acción
   adentro (grúa en 1,49; 0:30 ✓ y Nacho que se levanta en 22,46-22,56). Corrección: opcional.

## Los puntos de la ronda 2, verificados

| r2 | estado |
|---|---|
| 1 ALTA · m7 y n12 mudos | **corregido**. `pega()` ya no tiene el `afade`. Stem de voz: m7 suena de 14,40 a 16,15 + 16,41 a 17,19, n12 de 29,13 a 29,60 ("¿Ya?") + 29,90 a 30,65. STT del mp4: m7 "Graciela la tuya no aparece hace la de Nacho" (es-UY 0,89; `latest_long` 0,94; `latest_short` 0,79). n12: "ya cuentas van" (es-UY 0,79), "Ya cuántas van" (`latest_short` 0,73; segunda opción de `latest_long`, 0,82). "¿Ya?" solo (28,95-29,75): es-UY "ya" 0,83 en el mp4 y 0,81 en el stem; los `latest` no devuelven nada con una sola sílaba (igual con "Cuatro."). Acústica de "¿Ya?": "sh" rioplatense de 0,18 s (centroide 4,7 kHz) y vocal de 0,25 s a -17 dB (el mismo nivel que "Cuántas"), con f0 subiendo de 151 a 320 Hz: **pregunta clara**. Pausa "¿Ya?" → "¿Cuántas van?" 0,29 s. |
| 1 · golpe de la caja tapando "Graciela" | **ok**: el tramo 14,0-14,5 da voz muy por encima del resto (no aparece entre los mínimos); el mínimo del reel es otro (ver abajo) |
| 2 · m18 ×1,12 / acento | sigue igual; acento "-tá" confirmado con más medidas (defecto 3) |
| 3 · "Mauro" flojo en n3 | **ok**: el STT del mp4 oye "Mauro me cambias la rutina" en las tres configuraciones (0,84-0,90) |
| 4 · planos | P1 y Q1 siguen en 3,2-3,3 s (defecto 4); P4 0,40 s ya no junta voz ausente: m7 entra en 14,40, después del golpe (14,20-14,30) |

## Medido y bien

- **Final:** -14,0 LUFS integrado, pico verdadero **-2,4 dBFS**, pico de muestra -2,4, flat factor 0 y 2 picos (sin clipping),
  LRA 7,4. `paso10.log`: linear, -13,97, TP -2,37. Audio y video 45,00 s. Sin clics: ningún salto de muestra mayor que 8×
  el RMS local en el stem de voz; el único en la mezcla (11,48) es un tic del contador, a propósito.
- **Voz contra música + SFX** (momentánea 400 ms, tramos de 0,5 s, ventanas pareadas, con la ganancia de `ganancia.txt` + 6
  del bus): 72 tramos con voz, mediana **+27,1 LU**, mínimo **+14,3 LU** (11,0 s, "…Treinta y cinco." sobre la ficha que se
  da vuelta) y +14,7 (26,5 s). Contra el máximo del resto en todo el tramo: mínimo +12,5 LU. Todo ≥ 6 LU.
- **Techo de efectos:** el resto llega como mucho a -30,9 LUFS momentáneos en 7,90 (el tirón de la ficha, que se pisa con
  el arranque de "Acá dice"), medido sobre el stem antes del compresor del bus, que lo baja un poco más: en el límite, bien.
  En tramos sin voz, máximo -31,0 (32,8 s, Guardar y enviar → ding) y -31,5 (41,5 s).
- **Pausas antes de los remates:** antes de "…Treinta y cinco." **0,95 s** (10,74 → 11,69) · entre "no aparece." y "Hacé la
  de Nacho." 0,26 s · antes de "Esa la sé de memoria." **0,46 s** (17,19 → 17,65) · antes de "Dale cuatro semanas." **0,37 s**
  (39,62 → 39,99) · antes del CTA 0,48 s (41,11 → 41,59). "Cuatro." entra 0,28 s después de "¿Cuántas van?": rápido, que
  contrasta con los 0,95 s de la parte 1; funciona como chiste.
- **Cierre:** 42,19-45,00 = **2,81 s**; la voz termina en 44,77. "Comentá" cae todavía sobre el celular de Graciela
  (41,59-42,19) y "RUTINA" justo con la tarjeta y su pop (42,24).
- **Los 18 parlamentos y el cartel, por STT del mp4** (mejor de las tres configuraciones): g1 "Mauro qué me toca hoy" 0,95 ·
  m2 "ya te digo Busco tu ficha" 0,95 · n3 "Mauro me cambias la rutina" 0,90 · m4 "acá dice cambiar en cuatro semanas" 0,95 ·
  n5 "Y cuántas van" 0,95 · m6 "35" 0,98 · m7 "Graciela la tuya no aparece hacela de Nacho" 0,94 · g8 "esa la sé de memoria"
  (segunda opción de es-UY, 0,66; ver defecto 2) · narrador "un sistema más tarde" 0,97 · m9 "Graciela qué te toca hoy" 0,96 ·
  g10 "piernas acá la tengo" 0,96 · m11 "Nacho semana 4 te toca cambio" 0,91 · n12 "Ya cuántas van" 0,73-0,82 · m13 "4" 0,76
  (solo es-UY: los `latest` no devuelven palabras sueltas) · g14 "Nacho y eso" 0,94 · n15 "rutina nueva" 0,97 · g16 "esa no
  la sé" 0,96 · m17 "Dale cuatro semanas" 0,91 · m18 "comentar rutina y te mando cómo funciona para tu gimnasio" 0,98.
  Están todos, en orden y con su burbuja en pantalla al mismo tiempo (burbuja ~0,05 s antes de cada voz).
- **SFX contra las acciones** (cuadros del mp4 cada 0,1-0,5 s en los planos que cambiaron en la ronda 2): P4s, la sentadilla
  a la par con el push-in (19,02-20,42), roces en 19,37 y 19,99; cartel con stinger 20,18 y narrador 20,48; Q1 ding del
  0:30 ✓ en 22,48; Q2 toques de la tablet; Q2e toques, "Guardar y enviar" y ding en 32,67-32,82; Q3 tics del 23 de 23 y ding;
  Q3s (Mauro marca la bajada, Graciela baja) whoosh + pop en 34,95-35,09 y el hierro de la mancuerna en 35,39; Q4g pasos de
  Mauro 38,31-39,82, que entra por la derecha en ~39,2; ✓ del celular de Graciela en 41,36-41,43; pop de RUTINA en 42,24.
  Ninguno desfasado más de ~0,1 s, salvo los whoosh de la pesa (defecto 1).
