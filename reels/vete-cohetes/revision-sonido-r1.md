# vete-cohetes · revisión independiente de sonido y ritmo · r1

Sobre `renders/vete-cohetes-final.mp4` (15 fps, 53,0 s) y los stems, puestos a nivel final (ajuste contra la mezcla: +4,0 dB).
Revisión por medición y cuadros: no hay escucha humana. "oyó:" leído de `medidas.tsv`; no se corrió Speech-to-Text ni Chrome.
"Teléfono" = momentánea con pasaaltos en 400 Hz, una aproximación al parlante de un celular.

## Lo que está bien
- Integrado -14,1 LUFS, pico real -3,0 dBFS, 0 muestras recortadas, LRA 9,4. Audio y video duran lo mismo (53,0 s).
- Voz contra resto por tramos de 0,5 s: mínimo 15,1 LU (34,5 s, cola de "Ahora sí."); hablando, casi siempre 20 a 47. Pide 6.
- SFX y música sin voz: máximo -32,2 LUFS (13,0 s). Nada pasa el techo de -31.
- Sin tramos mudos digitales. Cohetes en sincronía: imagen y sonido a 15,85 y 43,2 s. "más tarde…" entra con la voz (22,8 s).
- Pausas: 0,88 s antes de "¡Vine antes!", 0,71 s antes del primer "Simón.", 1,05 s antes de "Gracias.".
- Todas las tomas elegidas coinciden con el guion según "oyó:", salvo la M7.

## ALTA
**A1 · 15,85 y 43,2 s · el cohete casi no existe en un celular.** El 91 % de su energía está por debajo de 150 Hz (pasabajos en
2600 y archivo grave). Teléfono: -36,9 LUFS, más bajo que la música de P3 (-35,7) y que la tarjeta de la plata (-33,8), y 20 LU
debajo de la voz de Inés. Es la acción que dispara el remate, dos veces, y la música se corta para que se oiga.
Arreglo: pasaaltos en 150-200 Hz, subir el pasabajos a 5-6 kHz y normalizarlo después de filtrar; que en teléfono quede al
menos 6 LU sobre la música de P3, sin pasar -31 LUFS de banda completa. La cola del archivo (1,5 s) ayuda a que se lea como cohete.

## MEDIA
**M1 · 16,25-17,3 s · el bostezo no se oye.** Resto a -44,4 LUFS (16,5-17,0). `bsb-suspiro` se usa de 0 a 0,95 s y su pico está
en 1,87 s: suena solo el principio. Arreglo: `desde` ~1,0, pico sobre la boca abierta (~16,8 s), cerca de -34 LUFS.
**M2 · 20,9-21,3 s · el stinger del remate no pega.** Resto entre -41,6 y -38,2 LUFS. Se usan los primeros 0,6 s de un archivo cuyo
pico está en 1,43 s: entra la subida y se corta antes del golpe. Arreglo: `desde` ~1,35, golpe a ~20,95 s, techo -32.
**M3 · 20,2 y 46,3 s · "Simón." es la voz más fuerte del reel.** -9,5 y -9,3 LUFS contra -11 a -13,6 del resto (dif. máxima 4,3 LU);
el plan pide "bajito, tapado por el perro". "¡Vine antes!" (6,7 y 32,2 s) es de las más bajas: -13,6. Arreglo: w9 de +2 a -2 dB
(y opcional pasabajos suave), w5 +1,5 dB; rango entre voces de 2 LU, salvo "Simón." a propósito por debajo.
**M4 · 29,2-32,1 s · el WhatsApp no se puede leer.** Unas 25 palabras más dos botones, 1,8 s hasta el toque, sin voz que lo diga; a los
30,5 se suma "Reserva con un toque". Arreglo: "Hola, Walter. Simón les tiene miedo a los cohetes. ¿Te reservo consulta?"
y tocar a los 2,2 s.
**M5 · 13,63-15,43 s · la plata del dolor, 1,8 s para cuatro renglones** (unas 14 unidades de lectura, ~8 por segundo), sin voz. Además el
contador llega a 9 a los 13,21 y desaparece a los 13,63 (0,42 s). Arreglo: sacar "Consultas a tiempo: 0" o llevarlo a 2,6 s;
dejar el 9 al menos 0,7 s.
**M6 · 48,91-49,56 s · "Próximo aviso: noviembre" dura 0,65 s.** Es el remate final y la prueba del producto. Arreglo: que entre a
0,35 s del corte (tilde a 0,2) o alargar el inserto 0,4 s.
**M7 · 47,34 s · "Te abro ficha." se oyó "abro ficha" en las dos tomas.** La burbuja dice "Te". Arreglo: escucharla; si no se
distingue, una toma nueva de "Te abro una ficha." (medida una vez) y la burbuja igual.
**M8 · 35,46-38,11 s · panel de diciembre.** El renglón de los $ 31.500 está solo 0,95 s (37,16) y compite con el rótulo "Repartidas, no
todas juntas" (36,51). Arreglo: barras en 0,7 s en vez de 1,1 y el renglón de la plata a los ~36,6 s.
**M9 · 38,9 s · la puerta se abre a la vista y no suena**: solo campanita y pasos. Y en 32,05 s suena `puerta-abre` en el
consultorio, donde no se ve ninguna puerta. Arreglo: pasar ese sonido a 38,85 s; en Q3, un paso o tela.

## BAJA
- **B1 · 0-0,25 s:** el cuadro 0 tiene sonido pero tenue (-35 a -45 dBFS RMS); la voz entra a 0,27. Campanita de -37 a -33.
- **B2 · 28,15-28,38 s:** 0,23 s entre "noviembre." y "Por eso.". Pausa de 0,45 s para el chiste.
- **B3 · 34,83-35,46 s:** "Consulta hecha ✓" 0,63 s. Tildarla a 0,1 s del corte.
- **B4 · 52,77-52,97 s:** 0,2 s desde la última palabra hasta el corte, con la música fundida debajo de la voz. Dejar 0,4 s.
- **B5 · 49,56-52,97 s:** cierre de 3,4 s (tope 3); lo ocupa la voz (3,15 s). La línea con scalerics.com está 1,7 s. Aceptable.
- **B6 · total 53,0 s:** en el tope del plan (53) y sobre los ~45 s de CLAUDE.md. Lo que se alargue por M4-M6 hay que sacarlo
  de otro lado: 40,0-41,7 s (Q5) y 19,5-20,2 s no, que son pausas de comedia; sí Q1 (23,7-24,5) y P2 (7,9-8,65).
- **B7 · `medir.py`:** aplica solo -1,7 dB a los stems, que no pasaron por el +6 del bus: sus valores absolutos salen
  unos 6 dB bajos y su umbral de -30 deja tramos afuera. La diferencia voz-resto sigue bien.

Planos: ninguno pasa 3 s sin cambio interno (Q5, 38,1-41,7, cambia con contador, puerta y burbuja). Cartel 2,36 s, bien.

**Total: 1 ALTA, 9 MEDIAS, 7 BAJAS.**
