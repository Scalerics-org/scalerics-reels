# parrilla-la-cuenta · sonido, ritmo, guion y datos · ronda 2 (23-12)

Medido sobre `renders/parrilla-la-cuenta-final.mp4` (52,48 s, 15 fps: es el render de revisión) y los stems, regenerados con `MEDIR=1` en una copia
fuera del repo (la mezcla salió idéntica a la del reel; correlación con el mp4 0,999, sin corrimiento). Cuadros cada 0,5 s y tiras de 15 fps en
`renders/qa-sg-r2/`. hp400 = pasaaltos de 400 Hz. Nadie escuchó el audio. STT no usado.

**Veredicto: 0 ALTAS · 1 MEDIA (solo audio) · 10 BAJAS.**

## Medidas
- -14,0 LUFS · pico real -2,9 dBTP · LRA 4,6.
- Voz contra resto cada 0,5 s: mínimo 14,2 LU, mediana 22,7 (con máximos del tramo: 8,5).
- Entre voces: de -11,1 a -13,4 LUFS momentáneos. Máximo sin voz: -31,6.
- Parte 2 + cierre: 27,0 s = 51 %. Cierre 3,25 s.

## Lo de r1
| r1 | Estado | Medido ahora |
|---|---|---|
| Sonido A1 · "¿sobró vuelto?" | resuelta | "Perdón" 20,79-21,26, pausa 0,34, "¿sobró" 21,60; la segunda línea de la burbuja entra en 21,60 |
| Guion A1 · colas | resuelta | Leandro en 0,0 y 25,6 con la burbuja abajo y la cola a la boca; "Cada uno marca…" y "¿Quién pidió…" (Q5) en planos de Fabián solo |
| Sonido M1 / guion M1 · "¿Y qué comió?" | resuelta | 10,16, Fabián; "Entrecot." 11,02, Susana |
| Sonido M2 · finales cortados | resuelta | l1 baja de -23 a -50 en 40 ms, f2 de -23 a -52 en 60 ms; s12 con fundido |
| Sonido M3 · "Nada. Pasen." | resuelta | pausa 42,45-42,68 (0,23 s) |
| Sonido M4 · la plata | resuelta | un rótulo, 13,89-14,95 (1,06 s), sin la burbuja; la calculadora ya marca 1950 |
| Sonido M5 · respiros | resuelta | 0,34 s después de "Gracias." y 0,23 s después de "Ahora sí." hasta el corte |
| Sonido M6 · niveles | resuelta | f23 -12,4 · r13 -12,9 · w17 -12,9 |
| Sonido M7 · fuego en las pausas | **no; empeoró en una** | ver M1 |
| Guion M2 · Pérez paga antes | resuelta | sentado en 25,5, 31,0 y 35,3; "Marcado ✓"; "Pagado" recién en 40,2 |
| Guion M3 · cómo se entra | resuelta | cartelito grande + "Con el código de la mesa", 1,14 s |
| Guion M4 · corazón del producto | resuelta | 1,90 s; rótulo de 5 palabras, 1,48 s |
| Guion M5 · $ 7.500 | resuelta | "Se fueron los 5 que esperaban / $ 7.500", 1,37 s, y se los ve salir |
| Guion M6 · portada | resuelta | "¿Y la provoleta?", Raúl y los cinco tenedores; sin texto del video asomando |

## MEDIA
**M1 · 18,97-19,79 s (y 7,55-8,8 · 35,3-35,9) · el fuego sigue sin oírse en las pausas.** RMS: -52,7 dBFS en la de Raúl (mediana -56,5, con valles de -64;
r1 medía -50), -49,9 / -47,9 en tenedores y techo, -46,5 en el segundo techo. El objetivo era ~-43. La de Raúl es la más larga y la que prepara el
"Ahora sí.": en un celular es silencio digital.
Causa: el techo se calcula sobre la momentánea más fuerte del tramo, y un solo chasquido fija la ganancia (-1,7 dB en 18,97 contra +4,8 en 35,29).
Arreglo, solo en gen.mjs: usar `extra` en las tres llamadas, +9 dB en 18,97, +6 en 7,1 y +4 en 35,29 (`fuego()` hoy no recibe opciones), con un limitador o un
`desde` que evite el chasquido fuerte; volver a medir RMS (~-43) y que nada pase -31 LUFS. No hay que volver a renderizar la imagen: se cambia la pista.

## BAJAS
- **44,42-45,81 s · Fabián tiene en la mano un rectángulo gris vacío.** Es la libretita (`LIBRETITA` en tres.js), pero parece un celular con la pantalla en blanco, y en 47,91 ya no está.
  Arreglo: dos o tres renglones dibujados, y mantenerlo en "Gracias.".
- **31,13-31,96 s · la tarjeta de Pérez** ("Entrecot y agua / $ 1.100 / Marcado ✓") más el chip "22:43." se ven 0,83 s. Se llega al precio y al tilde; el chip se pierde.
- **30,03-31,01 s · "Leandro, Susana, Walter / Vino: $ 600 cada uno"**: 8 palabras y cifras en 0,98 s, la mitad mientras Walter habla. Alcanza para "$ 600 cada uno".
- **39,2 s · "Entre 6" un cuadro antes** de que aparezca Jimena (se ven cinco avatares).
- **40,16-40,3 s · "Pagado: $ 9.000 / Falta: $ 0" ya está en el primer cuadro:** el paso de pagar no se ve, solo lo dice la línea final ("marca y paga lo suyo").
  Se entiende. Mejora posible: que la cifra suba de $ 0 a $ 9.000 en 0,3 s.
- **30,55-33,94 s · 3,4 s sin voz**, a -32/-35 LUFS. Se sostiene por los cambios de imagen; no alargarlo.
- **25,6-26,6 s · la burbuja de Leandro tapa el cartelito** de la mesa. Se ve 0,15 s antes y grande en 26,65.
- **15,0-22,4 s · Héctor y Pérez se parecen:** los dos con gorra navy y pelo blanco; uno sale por la puerta y 5 s después el otro asoma por la misma. Los separan los
  lentes y la ropa. Si se toca algo, otra gorra para Héctor.
- **fuentes.md** · quedó "Pérez paga 22:43" (ahora marca) y plan.md dice "Pagado ✓" y que se va. No se ve en el reel.
- **portada** · el sello "PARRILLAS" cae sobre las cejas de Raúl. Se lee bien.

## Verificado y bien
- **La cuenta:** ítems 9.000 · puesto 7.050, faltan 1.950 · marcado 8.550, falta 450 · 450 / 6 = 75 · 1.800 / 3 = 600 · 480 + 150 = 630, + 280 = 910 ·
  950 + 150 = 1.100 · finales por persona 9.000 · 5 × 1.500 = 7.500 · 22:40 a 22:46 = 6 min. El pizarrón coincide.
- **Burbujas:** ninguna adelanta el audio más de 0,04 s; las dobles cambian con la voz ("lo probé." 29,93-29,94, "Recién." 46,86-46,88). Ninguna palabra cortada en las colas.
- **Oído contra guion** (`medidas.tsv`, tomas elegidas): coincide salvo f20 "nada pase" (medida antes de abrir la pausa) y s12 "invitaba a la casa", que conviene que oiga una persona.
- **Pérez:** silla vacía y billete en la parte 1, asoma con gorra en 20,71; en la parte 2 está sentado siempre y marca desde su celular.
- **Promesas:** "6 minutos" es del caso; el rótulo dice que el mozo ve qué falta, no que nadie se vaya sin pagar. Nada que fuentes.md niegue.
- **Descripción:** CUENTA en la primera línea, línea de videollamada, cobro "con el medio de pago que ya usa tu local". Sin "bot", rayas largas, emojis ni marcas.
- **Entrega:** falta el render final a 30 fps; este mp4 es de 15.
