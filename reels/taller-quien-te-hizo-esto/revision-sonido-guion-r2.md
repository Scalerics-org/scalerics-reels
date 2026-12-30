# taller-quien-te-hizo-esto · sonido, ritmo y guion · ronda 2

Sobre `renders/taller-quien-te-hizo-esto-final.mp4` (revisión a 15 fps, 788 cuadros, 52,5 s). Stems regenerados con `MEDIR=1` en una copia aparte: la mezcla sale idéntica byte a byte a la del reel. Cuadros cada 0,5 s y, a 15 fps, ocho tramos: moñito de Graciela, frente y tablet, mensaje, reserva, corte, llavero, panel y cierre. Sin STT ni Chrome. **Nadie escuchó el audio: todo sale de medidas y de `medidas.tsv`.**

## Alta
Ninguna.

## Media
Ninguna.

## Baja
- **37,55-38,30 · "$ 2.600 / Cobrado ✓"** se ve 0,75 s. Se entiende (el precio ya salió dos veces), pero es la plata que entra. Arreglo opcional: `T.q4 = T.q3s + 1.2` (+0,25 s; corre todo lo que sigue), o que el rótulo entre en `T.q3s + 0.05`, sin mover nada.
- **`ideas.md`:** la línea de En curso dice "Óscar abre el capó"; el reel es un escape en el elevador. Corregirla al pasarla a Hechos.
- **Voces para que alguien las oiga antes de publicar:** "moñito" (g9, w11, w15: el STT oyó "monito" en todas las tomas), "Aguantó, ¿eh?" (oyó "aguantó e") y "Comentá" (oyó "Comenta"). Son las dudas de r1; las medidas no las resuelven.

## Puntos de r1: sonido
| punto | estado |
|---|---|
| M1 burbuja del moñito | **Resuelto.** Entera desde 13,4 y sigue sobre el primer plano hasta 14,8: 1,4 s (antes 0,7). La plata entra después |
| M2 final de "El moñito." (w11) | **Resuelto en medida:** la cola baja de corrido, de -22 a -41 dB en unos 60 ms, antes del silencio. Oírla con las otras |
| Pausa antes de "Se nota." | Resuelto: el fondo baja de -36,1 a -39,8 dB (antes subía) |
| Picos de `k-tick-1` | Resuelto: en la mezcla en mono, -19,3 dBFS en 28,83 y -16,1 en 41,08. El de 10,93 cae junto con "Acá." |
| Mensaje en el celular | Resuelto: 2,4 s, completo desde 32,2 (1,75 s; antes 1,4) |
| Tic en la frente (Q1o) | Resuelto: suena en 28,83, con el dedo en la frente desde 28,80 |
| Tiempos en `guion.txt` | Resuelto |

## Puntos de r1: guion
| punto | estado |
|---|---|
| 1, Graciela sin fecha | **Resuelto.** "Diciembre." desde que aparece y sigue en el panel |
| 2, vuelta a diciembre | **Resuelto.** "Diciembre, 9:00." en P3, P3o y P5, sin pisar burbujas ni la matrícula |
| 3, un soporte o dos | **Resuelto.** Plural en tablet, WhatsApp y `fuentes.md`; entra bien en los dos anchos |
| 4, portada | **Resuelto.** "¿Quién hizo esto?", ningún otro `portada.json` la usa; el moñito se ve entero |
| 5, cobrado a la misma hora | Resuelto: "Lunes, 9:30." |
| 6, 7 y 8, descripción | Resueltos los tres |
| 9, foto de Graciela | Resuelto: el moñito se ve entero en su celular |

## Medido y bien
- Integrado -14,1 LUFS, pico real -3,0 dBTP. Audio del mp4 alineado con la mezcla (0 ms).
- Voz sobre el resto: mínimo 11,7 LU en ventanas pareadas (8,2 con el criterio más duro), mediana 26,4; ningún tramo por debajo de 6. Voces entre -11,1 y -13,1 LUFS. Sin voz, máximo -31,1.
- Sílabas: principio y final de las 15 voces comparados con su toma, sin nada comido; los tres recortes internos (o5, g9, w11) caen en silencio o casi.
- Clics: sin muestras sueltas en las voces. Los saltos más marcados (22,26, 45,02, 44,00 y 13,89) están igual en la toma original y son de varias muestras.
- Cada voz arranca a menos de 0,04 s de su tiempo y las burbujas entran con ella. Toque de reserva, corte del alicate, soporte, panel y llavero caen con su sonido, a un cuadro o dos de 15 fps. Repetir el control a 30.
- Cuentas: 47.600 + 13.800 = 61.400; 10 + 2 = 12; $ 2.600 igual en tablet, WhatsApp y cobro.
- Fechas: viernes 18:30 → sábado 10:00 → lunes 16, 8:30 → 9:30 → diciembre. Tablet, botón y reserva coinciden. Matrícula SBC 4127 igual en el auto y en la ficha.
- Lectura: plata sin cobrar 2,05 s; panel completo unos 1,3 s; línea final 1,85 s.
- Burbujas iguales al guion; tildes, signos y voseo bien; sin rayas largas. Descripción: PENDIENTES en la primera línea, videollamada y 6 hashtags; ningún otro reel usa esa palabra ahí.
- Cierre 2,86 s. Parte 2 + cierre: 54 %. Sin consumo nuevo de STT.

## Veredicto
**Aprobado en sonido, ritmo, guion y datos.** Nada de lo que queda obliga a otra ronda. Falta el render a 30 fps y que alguien escuche las voces dudosas.
