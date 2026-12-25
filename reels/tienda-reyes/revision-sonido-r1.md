# tienda-reyes · revisión de sonido y ritmo · r1

Aviso: al listar la carpeta se abrió por error NOTAS-constructor.md (REV.md lo prohíbe). Lo de abajo sale de mediciones propias. Nadie escuchó el audio: es envolvente, espectro, medidas.tsv y cuadros. Sin STT ni Chrome.

## ALTA
Ninguna medida.

## MEDIA
1. **Clic de una muestra en las 20 voces, 45 ms antes del final de cada archivo** (la muestra cae a ~0 en plena vocal). En el MP4: 2,894 · 4,747 · 14,490 · 30,811 · 39,649 · 42,644 · 52,786 (los más fuertes: pa2, me3, pa6, me10, pa14, pa16, pa20). Lo deja el segundo `silenceremove` de `partes/procesar.sh` (colas mudas), que corre después de `deglitch.py`. Arreglo: interpolar esa muestra también a la salida, o recortar con atrim + afade.
2. **41,63 s "Venimos a retirar." termina cortada.** La toma 15-melchor-b viene truncada de origen (últimos 100 ms: -24 -20 -23 -29 -33 dB). Usar **15-melchor-a**, ya medida, mismo texto, cola limpia (-58 a -77 dB), +0,17 s.
3. **Los cortes secos de música no se oyen.** Fondo antes → después: 20,28 s -39,4 → -38/-39,9 LUFS (el viento sube y tapa el hueco); 42,77 s -39,7 → -41/-44; 46,54 s -40 → -41/-43,6. La mediana voz-resto es 26 LU (el mínimo pedido es 6): la cama casi no existe. Arreglo: música +4 a +6 dB bajo la voz (sin pasar -31) y viento de P4c de -40 a cerca de -47.
4. **47,22 s la burbuja "Ese es mío." adelanta el remate:** entera desde 47,22, y "mío" suena en ~48,15. Partirla: "Ese es…" y "mío." en `CORTE.me19` (0,89), que ya está calculado y no se usa ahí.
5. **12,09 s la burbuja "¡Averigüé! A Rivera llega el 7." adelanta el chiste:** "siete" suena en ~14,2 y el cuaderno se revela en 13,43. Mostrar "¡Averigüé!" y pasar a "A Rivera llega…" en `CORTE.pa6` (0,8); el 7 lo da el inserto.
6. **5,41 y 7,80 s "Te averiguo."** El STT oyó "averiguo" en las dos tomas; en el espectro hay arranque de "Te" pero pegado a la "a", y la frase dura 0,68 s. No hay alternativa medida mejor. Es el latiguillo: regenerar 1 o 2 tomas ("Te… averiguo", más pausada).

## BAJA
7. **44,94 s "¿Y el otro a qué departamento va?"** 18-b: el STT no oyó la "a"; en el espectro queda fundida con "otro". Mejor **18-paola-a**, ya medida ("y el otro A qué departamento"; no le oyó "va", pero hay voz ahí), sin el aire del principio: ~+0,5 s. La vocal inicial es larga (~0,45 s): suena a duda, sirve para la escena.
8. **22,63-23,41 s el "no" del camello dura 0,78 s** y ya se mueve en el primer cuarto de segundo. Dejar ~0,3 s de mirada fija antes (plano de ~1,1 s).
9. **30,19 "¡Llega!" y 38,73 "Ya lo leyeron."** entran sin el pop de las demás burbujas. (Que falte en "Ese no se corre.", "Melchor." y "Ese es mío." es correcto.)
10. **El MP4 está a 15 fps:** la boca sigue la voz con pasos de 67 ms. El definitivo, a 30.

## Tomas que medidas.tsv oyó distinto
- 05 mica-b "llega Salto": se queda. "Pao" está (0,3 s de voz y pausa de 0,1 antes de "llega"); la a se oyó "Pao" pero "saito".
- 20 paola-b "comentar Reyes": las dos tomas igual; es la R fuerte de "Reyes". Se queda.
- 11 (d), 14 (d), 17 (a), 03 (b): las elegidas son las que se oyeron bien.
- 04: regenerar. 15: pasar a la a. 18: pasar a la a.

## Bien
- -14,0 LUFS, pico real -2,9 dBTP, sin clipping; MP4 y mezcla alineados (0 muestras).
- Voz-resto: mínimo 11,4 LU. Voces parejas (-10,3 a -12,7 LUFS máx.). SFX máx. -31,0 (36,8 y 40,3 s): justo en el techo, sin margen.
- Los demás inicios y finales de frase caen por debajo de -45 dB; los recortes internos caen en silencio o en valles.
- Contador, marcador, toques, tildes, campanita, monopatín: con sonido y en su lugar.
- Pausas: 0,82 s antes de "Ese no se corre.", 0,6 antes de "Melchor.", 0,72 antes de "Ese es mío.": bien de largo; les falta el silencio (punto 3).
- Ningún plano pasa de 3 s sin cambio (el más largo: 2,65 s, 17,63). Cierre 3,08 s, "REYES" en pantalla con la voz.
- Duración 53,0 s, igual que los cuatro reels recientes, aunque sobre los ~45 s de CLAUDE.md. Los arreglos 2, 7 y 8 suman ~1 s: sacarlo de 9,74-11,14 (rótulo de la plata) o de 32,87-34,42.

Material: /tmp/qa-tienda-reyes-sonido/ (tiras.png, sp.png, h1.png, h2.png).
