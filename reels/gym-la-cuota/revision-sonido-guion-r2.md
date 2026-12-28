# gym-la-cuota · revisión de sonido, ritmo y guion · ronda 2 (28-12, sobre renders/gym-la-cuota-final.mp4, 30 fps, 51,2 s, 1536 cuadros)
Medido con ffmpeg y numpy; cuadros en renders/qa-sonido2/. NADIE lo escuchó. STT no se corrió: se leyó partes/rec/medidas.tsv.
**Resultado: 0 ALTA · 0 MEDIA · 4 BAJA. Se entrega como está.**

## Lo de r1
| r1 | Estado |
|---|---|
| ALTA · última palabra cortada | Resuelto. 18-c ("…cómo funciona."): el crudo termina en silencio (-71 dB, última muestra 0) y la voz final decae -24 → -55 dB, completa. En el mp4 termina en ~50,9. |
| MEDIA · cierre 3,38 s | Resuelto: 2,86 s, 0,3 s de cola. |
| MEDIA · "Descansá" cortada | Resuelto. 12-a: el crudo decae a silencio; la final baja de -11 a -62 dB, termina en 0. |
| MEDIA · ding del 10 ✓ tapado | Resuelto: verde, tilde y ding en 39,34, en el hueco entre "Diez." y "Descansá.". |
| MEDIA · pausa antes de "Por las dudas," | Resuelto: el cuaderno golpea en 19,72, la voz entra en 20,20 (~0,5 s, música cortada). |
| MEDIA · el "1" corto | Resuelto: 0,70 s (22,55-23,25); el stinger cae solo de -30 a -46 dB antes del cartel. |
| MEDIA · cartel adelantado | Resuelto: "automático" desde ~24,15 (voz calculada en r1: 24,19). |
| MEDIA guion · "Vencen esta semana", "aviso automático", portada con "la cuota" | Resueltos los tres. |

## Medidas
- -14,0 LUFS, pico real -2,7 dBTP, sin clipping.
- Voz-resto (medir.py, por tramos de 0,5 s): mínimo 6,3 LU, mediana 22,2. **El 6,3 no es un problema:** es la ventana de 33,0 s, que toma la cola de "debo" (la voz terminó en 32,71) junto con el ding de "Pagada ✓", que en r1 se pidió correr justo ahí. Voz a -27,7, resto a -34,0. El siguiente más bajo es 10,9 (17,5 s, cola de "al día?" con el cuaderno que se abre) y después 16,4. Mientras hay habla plena, 16 LU o más.
- Clics: los saltos más grandes que revisé caen en ataques de consonante ("Qué", "Te", "qué"); ninguno en cortes ni finales de toma.
- Pausas con la música cortada: 3,98-4,50, 12,42-13,00, 19,8-20,2, 43,5-43,95 (-41 a -51 dB).
- Sincronía mirada: "la cuota" con la gota (1,86), cuaderno (19,72), toque y "Pagada ✓" de Leandro (27,68 / 27,95), "Pagada ✓" de Graciela después de "debo" (32,83), filas del panel (34,14 / 34,64), 10 ✓ (39,34), mancuerna (47,82, después de "Listo.").

## BAJA (ninguna frena la entrega)
1. **22,5-23,0 · stinger del "1" a -30,8 LUFS** en el mp4, 0,2 sobre el techo de -31. Es un remate y está sin voz: no se nota. Arreglo, si se vuelve a mezclar: extra 4 → 3,5.
2. **47,84 · la mancuerna de Graciela pasa de la mano al cajón y gira en un solo cuadro.** El golpe cae en ese momento y lo disimula. Arreglo: 3-4 cuadros de transición.
3. **guion.txt · la voz "Comentá SENTADILLA y te mando cómo funciona." no dice "para tu gimnasio"**, que está en la tarjeta y en la descripción. Es la decisión de r1, coherente. No tocar.
4. **A oír por una persona:** "¿Diez qué?" (STT "10 kg"), "Descansá" ("descansar"), "Comentá" ("Comenta"). Las burbujas y la tarjeta cubren el sentido.

## Texto y coherencia
Voseo, tildes y signos bien en pantalla, portada y descripción. guion.txt, pantalla y descripción coinciden. 171 + 6 + 3 = 180; 11 × 1.900 = 20.900; fechas 7 / 10 / 13 / 20 coherentes. SENTADILLA en voz, tarjeta y primera línea de la descripción; "por el link" corregido; línea de videollamada presente. Sin marcas, rayas largas ni emojis.
