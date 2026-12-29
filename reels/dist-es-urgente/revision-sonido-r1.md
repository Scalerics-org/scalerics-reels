# dist-es-urgente · revisión de sonido y ritmo · ronda 1

Medido sobre `renders/dist-es-urgente-final.mp4` (15 fps, de revisión). Los stems no estaban: se regeneraron con `MEDIR=1` en una copia aparte (la mezcla sale idéntica byte a byte). Sin STT y sin Chrome. **Nadie escuchó el audio: todo sale de medidas, F0 y `medidas.tsv`.**

## Alta
**A1 · 6,01 y 48,27 · El ¡paf! no suena, ninguna de las dos veces.** `paf()` usa `bsb-palmada.wav` con `desde: 0.27`, pero la palmada está en 0,024-0,026 s del archivo: lo que se recorta es cola a -65 dB. En la mezcla no hay ningún golpe: el resto sigue plano en -38/-44 dB. En 48,27 es el remate final: quedan 1,37 s (48,09-49,46) casi mudos y la etiqueta aparece en el pecho sin que nada la pegue.
Propuesta: `desde: 0` con el mismo `t - 0.02` (el pico cae ~5 ms después de T.paf). Probado en la copia: golpe de -22 dB (20 ms), 20 dB sobre la cama; máximo sin voz -32,2 LUFS y voz-resto mínimo 13,7 LU, sin cambios.
Además, en P2, `T.paf = T.n4 + CORTE.n4 + 0.74` (6,13): cae en el hueco de la voz (6,10-6,16), entre los dos "urgente", y no tapado por ella; no mueve ningún otro tiempo. La mano y la etiqueta siguen a T.paf solas.

## Media
**M1 · 12,23 · "Ese." (d8): regenerar.** Cuatro tomas y el STT no oyó "Ese" en ninguna: a y b "dijo cuando puedas", c (la usada) "Y sí dijo…", d "y se dijo…". No hay una mejor grabada. "Dijo cuando puedas" de la c sí se entendió: conservarla.
Propuesta: grabar solo el principio, como línea aparte y más larga: "Ese de allá." (cambiar también la burbuja; acompaña al pulgar), y pegarla con 0,30 s de pausa.

**M2 · 44,98 · "Para ayer." (n21): regenerar.** Es el pie del remate final y dura 0,51 s. La usada (d) se oyó "ayer", sin "Para"; a "brasier"; b y c "para hacer". Ninguna salió completa. Si no se regenera, la c (0,60 s) es la alternativa: conserva "para", y "hacer" es una confusión posible con "ayer" dicho con "sh" (inferencia, hay que oírla).
Propuesta: toma nueva de 0,8-0,9 s, "Para… ayer.", con las dos palabras separadas. Correr lo que sigue ~0,3 s.

**M3 · 19,16-21,91 · Demasiado para leer en P5.** Rótulo (9 palabras y cifras) + burbuja (3) = 12 en 2,75 s (4,4 por segundo), mientras Nico se asoma a los 0,72 s con otra etiqueta.
Propuesta: atrasar `T.asoma` de +0,72 a +1,2 (la plata se lee sola) y sumar esos 0,5 s al plano. La parte 2 + cierre queda en ~53 %.

## Baja
- **4,64 · n4 y 44,98 · n21:** las dos líneas de Nico son las más bajas (máxima momentánea -13,3 y -12,9 LUFS; d3 llega a -10,2). Subir n4 ~1,5 dB y bajar d3 ~1 dB.
- **40,04-41,79 · rótulo verde:** 7 palabras + "$ 36.000 ✓" en 1,75 s, con "Pudiste." a la vez. Con 0,3 s más respira.
- **34,31-36,26 · tablet:** ~22 palabras en 1,95 s y solo un pop al entrar. Se alcanza "HOY 4" y "Súper Héctor". Un tic (`k-tick-1`) sobre el renglón 1 a +0,6 s guía el ojo; o sacar la franja de abajo.
- **50,67-52,37 · línea final:** 8 palabras y la web en 1,7 s mientras Rubén todavía habla (hasta 52,03). Adelantarla 0,3 s.
- **49,44 · r23:** el STT oyó "Comenta" en las dos tomas; no alcanza para decir que falta el acento. Que alguien la oiga.
- El mp4 es de 15 fps (±67 ms): repetir el control de sincronía sobre el de 30.

## Tomas: resumen
| línea | veredicto |
|---|---|
| "Ese." | regenerar; ninguna de las 4 sirve para esa palabra |
| "Para ayer." | regenerar; ninguna de las 4 salió completa |
| "El de hoy." | **dejar la d**: el STT la oyó entera, y la curva sube y cae como la de "El urgente." (117→166→80 Hz; r2 92→179→76). La c (0,97 s) también se oyó entera, pero es plana y tiene un hueco al principio |
| el resto | el "oyó:" de la toma elegida coincide con el guion (salvo "Comenta", arriba) |

## Está bien (medido)
- Voz sobre el resto: mínimo 13,7 LU, mediana 23,0. Sin voz, máximo -32,1 LUFS. Integrado -14,0 LUFS, pico real -2,7 dBTP, sin recorte. El limitador pasa de 3 dB en ≤ 4 % de cada línea.
- Pausas: P1 0,55 s · P4 0,83 s, la música cae de ~-33 a ~-47 dB · P5 0,72 s · Q4 0,96 s, cae a ~-45 dB. Las cuatro cumplen el guion.
- Empalmes de voz con fundidos; no se detectaron clics. El audio del mp4 está alineado con la mezcla (0 ms).
- Toques, tildes, "Completo", pasos de Nico, rueditas y giro caen con su acción. Las burbujas dicen lo mismo que el guion y entran con la voz.
- Cierre de 2,95 s. Ningún plano queda más de 3 s sin un cambio.
