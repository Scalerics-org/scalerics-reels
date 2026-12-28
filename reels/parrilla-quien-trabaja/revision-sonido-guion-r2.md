# parrilla-quien-trabaja · sonido, ritmo, guion y datos · ronda 2 (render final, 30 fps, 51,88 s)

**0 altas · 0 medias · 2 bajas. Está para entregar.** Medido con ffmpeg, stems y cuadros: hojas cada 1 s, tiras cuadro por cuadro en 22 entradas de voz e hitos, tres tramos a 10 cuadros por segundo. Nadie lo escuchó. "oyó:" leído de `medidas.tsv`, sin STT.

## Defectos que quedan (bajas)
| segundo | gravedad | defecto y medida | qué se espera |
|---|---|---|---|
| 7,10 y 7,38 | baja | La birome y el papel de la flecha siguen tapados: +0,2 y +0,8 dB sobre lo que ya sonaba (el tachón, a 6,82, da +7,1). El rasgueo del tachón todavía suena cuando arranca el segundo | +5 dB, acortando la cola del tachón. No frena la entrega |
| 28,37-29,67 | baja | Celular de Raúl "1 de 2": 1,30 s para unas 18 palabras contando chip, encabezado y rótulo. Lo grande ("1 de 2 / Falta confirmar 1") se lee; "Gastón pidió cambio" compite. Lo salva el celular del atril y la voz "Falta uno el sábado." | ~1,6 s, o sin el rótulo "El celular de Raúl" |

## Correcciones de r1
**Sonido, medias (5 de 5 resueltas)**
- "Todavía no.": 1,95 s (26,42-28,37), sin burbuja ni "Hasta entonces…". Resuelto.
- "Aprobado": 1,42 s (37,06-38,48); el rótulo, ~1,3 s. Resuelto.
- Último "Con el dedo.": la voz termina a 47,98 y el corte es a 48,45: 0,47 s quietos. Resuelto.
- Rótulo de $ 15.000: entre -32,1 y -34,2 LUFS (era -43), y "10 cubiertos × $ 1.500" entra a 18,99 con un pop de +10 dB. Resuelto.
- Cierre: 15 sílabas en 2,3 s = 6,5 por segundo, atempo 1,04 (era 7,0 y 1,14). Resuelto.

**Sonido, bajas (4 de 5):** ding de "2 de 2" +5,3 dB (era +0,1; pedido +6), resuelto en la práctica · primer "¡Yo!" 0,66-0,7 s, resuelto · "Falta tu aprobación" 1,20 s, resuelto · cierre 2,58 s, resuelto · birome y papel: **no** (tabla de arriba).

**Guion, medias (7 de 7 resueltas):** "Lucho cubre a Gastón" · "Mozos confirmados / 1 de 2 / Falta confirmar 1 / Gastón pidió cambio", igual en el atril · celular de Raúl en Q5 "Martes / Falta que Fabián acepte" · chips 19:00 y 19:01 · "LUCHO" en su burbuja · "Sistema de turnos a tu medida / scalerics.com" · portada "Un solo mozo. ¿Y el otro?".

**Guion, bajas:** 1, 2, 3 y 7 resueltas. 4, 5 y 6 eran "no tocar". 8 es de `ideas.md`, al pasarlo a Hechos.

## Verificado, sin defecto
- **Mezcla:** -14,0 LUFS, pico real -3,1 dBTP, sin clipping. Voz sobre el resto, por tramos de 0,5 s: mínimo 10,9 LU (con el criterio más duro, 9,2), mediana 22,9. Sin voz, máximo -31,4 LUFS.
- **Sincronía:** mp4 contra `mezcla.wav`, desfase 0,0 ms en cuatro puntos. Las burbujas entran con su voz o hasta 2 cuadros antes, y ninguna queda puesta sobre la voz de otro.
- **Clics:** seis candidatos en el stem de voz (14,61 · 15,29 · 16,85 · 41,36 · 42,50 · 43,09), vistos muestra por muestra: son curvas continuas de varias muestras, propias del habla, y ninguno cae en una unión de `procesar.sh`.
- **Pantalla, guion y voz:** todas las burbujas, chips y pantallas coinciden con `guion.txt`. En la tarjeta del cierre "para tu parrilla" va solo escrito, como dice el guion; la voz dice el resto igual. EQUIPO está en la voz, la tarjeta y la primera línea de la descripción.
- **Coherencia:** horarios (20:00 a 1:00, chips), 1 de 2 → 2 de 2, Fabián y Lucho, y 10 × $ 1.500 = $ 15.000 cierran entre sí.
- **Datos:** ninguna estadística ni promesa fuera de `fuentes.md`; sin marcas; voseo bien. La fila de "Hasta entonces, el turno es tuyo" de `fuentes.md` ya no está en pantalla, pero sigue respaldando la descripción.
