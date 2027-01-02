# Revisión de sonido y ritmo · ronda 1 · ferreteria-no-lo-use
Sobre `renders/ferreteria-no-lo-use-final.mp4` (15 fps, 53,0 s) y los stems. Sin STT ni oído: onda, espectro, f0, formantes y loudness; "oyó:" leído de `partes/rec/medidas.tsv`.

**ALTA 0 · MEDIA 6 · BAJA 6**

## Lo que está bien (medido)
- -14,0 LUFS, pico real -3,1 dBTP, sin clipping (flat factor 0). Mp4 y `mezcla.wav` alineados (0 ms). Ningún clic de edición: los transitorios que saltan son oclusivas de la voz, gotas y toques.
- Voz sobre el resto por tramos de 0,5 s: mínimo 13,1 LU (7,2 comparando máximos del tramo), mediana 26,2. Ningún tramo bajo 6.
- Sin voz, máximo -31,1 LUFS.
- Todas las líneas entre -11,5 y -12,4 LUFS momentáneos. Las repetidas son el mismo audio y salen parejas: "Vengo a devolver…" ×3 (RMS -13,0 las tres), "¿Lo usaste?" ×3 (-13,7/-13,6/-13,6), "No." ×2 (-11,5 las dos). Mismo tono.
- Burbujas: texto igual al guion en las 14 líneas; entran a ±1 cuadro de su voz y quedan puestas en la pausa.
- Toc, toc (41,98 y 42,22) cae con el puño. Toques del celular (22,05 · 22,75 · 23,99), "Reservado", el total (36,03) y el cartel, en sincronía.
- Pausas de remate: 0,62 s antes de "No.", 1,05 s después, 0,80 s después de "¡Una maravilla!", 0,82 s antes de "El taladro que no usé.", con aire de fondo y sin música. Bien.
- Cierre 2,92 s; la voz termina 0,4 s antes del final.

### Las dos líneas pedidas
- **"El taladro que no usé." (47,46-49,30): completa y aguda.** Están todas las sílabas. La última es una "é" clara (F1 ~400, F2 ~2.000-2.100 Hz, 49,06-49,20), con el mismo nivel que la "u" (-15 contra -15/-16 dB) y el tono vuelve a arrancar arriba (128 → 156 Hz) antes de caer. No es "úse". El "use" del STT es falta de tilde en el texto, no prueba de otra cosa.
- **"¿Quién lo hizo?" (45,67-46,58): completa, pero "Quién" va apretado.** Ver MEDIA 1.

## MEDIA
1. **45,69-45,91 · "¿Quién" casi no se articula.** Está la "k" (45,69), la vocal alta (45,75-45,82) y la nasal, pero "ién" dura ~0,16 s, la vocal se queda en F1 ~355 Hz (se acerca a "Quin") y arranca en 357 Hz para caer a 100 en 0,2 s. El STT no oyó "Quién" en ninguna de las 4 tomas ("hizo" ×3, "lo hizo"). Es el pie del remate final. El acento (en "Quién", con caída) es correcto. **Arreglo:** regenerar solo esa línea pidiendo "¿Quién… lo hizo?" lento y con curiosidad, y elegir la que tenga "Quién" de 0,25 s o más; si no sale, estirar solo los primeros 0,24 s de g13 (`atempo` ~0,75). La burbuja lo cubre: no frena.
2. **42,75-43,95 · "¿Y el agujero?" suena una octava más aguda que el resto de Gustavo** (f0 217-322 Hz, mediana ~250; "¿Lo usaste?" arranca en 96, "¿Y qué tal anda?" en 155, el cierre en 100-195) y además tiene 0,2 s de hueco después de "¿Y". Parece otra persona o un falsete. **Arreglo:** usar la toma `11-gustavo-b`, ya medida ("y el agujero", 0,85 s): arranca en 153-163 Hz, sube a 316 como pregunta y no tiene hueco.
3. **19,80-19,96 · el audio se cae a -63/-66 dB durante 0,16 s**, justo antes y al abrirse el iris: se oye como un corte. El cartel no tiene aire de fondo, su música ya se fue, el `aire` recién entra en 19,97 y `whoosh.mp3` trae 0,06 s mudos al principio. **Arreglo:** extender `aire` a todo el cartel (P1 - 0,1 a P2 + 0,1) y poner `desde: 0.06` al whoosh de P2.
4. **12,0-12,85 · la pared: imagen idéntica cuadro a cuadro y sonido en -44 LUFS.** Después de la etiqueta (11,75) no se mueve nada ni suena nada: parece que se colgó el video. **Arreglo:** que el push-in de `CAM_AG` siga hasta el corte (hoy no se nota) y que caigan uno o dos granitos del agujero con su `tic` hacia 12,2; o subir el aire ahí ~6 dB y recortar el plano 0,3 s.
5. **3,5-4,5 · el polvo que cae después del "No." casi no se oye.** Los tres granitos (3,51 · 3,64 · 3,83) quedan en -42/-45 dB, al nivel del aire (-42), y el roce de la sacudida queda tapado por la voz. Es el chiste del reel y se entiende solo con la vista. Igual en 28,8-29,1. **Arreglo:** subir `granos` a techo ~-34 (hay 10 dB hasta -31) y hacerlos 5 o 6, desparejos, entre 3,45 y 4,2, que es lo que tarda el polvo.
6. **49,92-50,08 · el `tic` de la mota suena en el aire y el plano se corta apenas llega.** La mota toca el mostrador en 50,04, el sonido está en 49,92 y el corte al cierre en 50,08: el último gag tiene un cuadro de reposo. **Arreglo:** `tic` en T.mota + 0,62 y `T.c` = fin de w14 + 1,0 (+0,22 s), para que se vean los dos quietos con la mota apoyada.

## BAJA
1. **4,50-4,56 · 7,64-7,70 · 17,34-17,40 · 41,74-41,82: bajones a -55/-72 dB en los cortes**, porque una cama termina con fundido donde la otra empieza. El de 41,74 es el más expuesto (justo antes del toc, toc). Solapar las camas 0,15 s.
2. **12,86-17,36 · el estante dura 4,5 s en un solo plano.** Tiene dos rótulos y movimiento de cámara, pero de 15,4 a 17,3 solo cambia el polvo. Recortar 0,4-0,5 s del segundo rótulo.
3. **34,9-35,48 y 37,2-37,78 · la tablet queda completamente quieta** ~0,6 s al final de cada pantalla. Mantener un push-in suave.
4. **35,5-36,03 · el contador sube de 1 a 14 alquileres con solo dos `tic`.** Uno cada dos números, acelerando hasta el clinc.
5. **14,1-15,0 · la cámara cruza el estante sin sonido.** Un whoosh muy bajo (~-46).
6. **12,86-17,36 · 20,07-25,5 · 33,0-37,8 · tres tramos sin voz con la cama ~20 LU por debajo de la voz** (-31 a -36 contra -12). No hay corte y respeta el techo, pero en el celular se va a oír casi mudo. Subir la música a -31/-32 parejos; en el estante, sacarle el `HUECO_K` como ya se hizo en la parte 2.

Límite: nadie escuchó las voces. Conviene oír 42,7-49,4 antes de publicar.
