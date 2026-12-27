# ferreteria-que-blanco · revisión de sonido y ritmo · ronda 2 (sobre renders/ferreteria-que-blanco-final.mp4, 30 fps, 1560 cuadros, 52,0 s)
Medido con ffmpeg y numpy (MP4, mezcla y stems) y cuadros del MP4: uno cada 0,5 s en todo el reel y uno cada 2 a 4 cuadros en los tramos con burbujas, bocas y acciones. NADIE lo escuchó: lo que depende del oído va marcado (oído). STT no se volvió a correr.

**ALTA: ninguna. MEDIA: ninguna.**

## Lo de la ronda 1
1. **"¿Qué blanco?" (g2, 2,01 y 31,12): cambiada por la 02-c.** Entre "qué" y "-anco" la banda de la vocal (400-1200 Hz) baja unos 14 dB y los agudos casi desaparecen (2,14-2,20); el "Qué" está en la onda. Ya no es la toma que el STT oyó "manco". La "b" es suave, sin golpe (oído).
2. **Rótulos de la plata: hecho.** 14,61-15,91 (1,3 s) y 15,91-17,51 (1,6 s). Dan para leer los dos renglones.
3. **Sin voz ≤ -31 LUFS: hecho.** Máximo -31,3 en el MP4 (12,1 · 29,4 · 34,2), también cuadro a cuadro y no solo por tramo.
4 y 5. **Tarro y rodillo de Q3: resueltos.** Ahora es la tablet: el toque y el ding caen con "Listo" (37,17); sin pasada de rodillo.
6. **Cruce de Susana (39,47-39,87): hecho.** Roce en 39,42 y pasos en 39,54 y 39,76.
7. **Tarro al mostrador (35,33): hecho,** en el corte.
8. **Aire al final: sin hacer,** queda como BAJA (abajo).

## BAJA (ninguna frena la entrega)
1. **39,04 · Gustavo apoya el rodillo en la pared sin sonido** (llega entre 39,00 y 39,04, justo con "Ahí."). Arreglo: un toque apagado o el comienzo de `fs-rodillo` a -44 en 39,02.
2. **13,59 · la "P" de "Pistacho." es un pico de ~2 ms muy por encima del resto de la palabra** (en el stem de voz, 1,63 contra ~0,6); el limitador lo baja ~16 dB en esos 5 ms. No satura, pero sale justo después de la pausa muda y podría oírse como un chasquido (oído). Arreglo: bajar 8 dB esos 5 ms en `g11.wav` antes de la mezcla.
3. **51,84-52,0 · la voz termina 0,16 s antes del final.** Entra completa y la boca cierra; 0,2 s más quedarían más cómodos, si alguna vez sobra tiempo.
4. **47,78-49,05 · la ficha "Nueva ficha" es rápida:** "Graciela / Dormitorio" queda completa ~0,5 s. Lo salva la etiqueta del tarro del cierre, que repite el nombre 2,9 s.

## Lo que está bien
- **Nivel:** -14,0 LUFS, pico -2,5 dBFS, sin clipping. Audio del MP4 alineado con la mezcla (0 muestras).
- **Voz contra el resto:** mínimo 8,6 LU con ventanas pareadas (8,1 con los máximos del tramo), mediana 21,4. Ningún tramo de 0,5 s por debajo de 6. Voces parejas entre sí (3 dB entre la más fuerte y la más baja).
- **Clics:** ninguno fuera de los tics puestos a propósito; todas las tomas entran y salen con fundido.
- **Pausas de los remates:** la música se corta en las tres. En 250-4000 Hz queda ~30 dB o más por debajo de la voz: "Pistacho." 0,50 s (con el tic a propósito), P3 0,80 s, Q4 0,65 s.
- **Sincronía a 30 fps:** las burbujas aparecen con la voz (a no más de 2 cuadros), las bocas abren y cierran con ella y no se mueven en las pausas. Los cortes caen en su cuadro. Tecleo, tarjetas, toque, guardado, etiqueta, foto y letras del cartel, en su acción. La burbuja "Blanco tiza." ya no asoma en 35,33.
- **Ritmo:** P2 (6,5 s) y Q3l (3,2 s) tienen la cámara fija a propósito, con cambios por debajo de 2 s. Ningún tramo quieto pasa de 1 s. "Litros que no eran: 5 → 0" se lee 1,8 s; la línea chica del cierre, 1,65 s.
- **Cierre:** 2,95 s. **Solución + cierre:** 26,2 s de 52,0 = 50,4 %, justo por encima de la mitad: no sumarle tiempo a la parte 1.
- **"oyó:" contra guion:** c12-a y c21-b siguen sin el "Qué" en el STT; la sílaba está en la onda.

No comprobado: timbre, acento y gracia de las voces (hace falta oído).
