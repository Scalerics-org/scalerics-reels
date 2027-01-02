# dist-el-que-paga · revisión de sonido y guion · ronda 2 (02-01)

Sobre `renders/dist-el-que-paga-final.mp4` (15 fps, 51,47 s), stems, voces, cuadros cada 0,5 s y textos. Sin Speech-to-Text y sin Chrome. **No escuché el audio**: lo de entonación sale de la curva de tono, el nivel y el espectro.

**ALTA 0 · MEDIA 1 · BAJA 5.** Veredicto: **se puede entregar**; conviene arreglar antes la MEDIA (solo texto) y que alguien oiga las voces marcadas.

## MEDIA
1. **48,3-51,4 · El cierre dice el beneficio, pero no qué se compra.** Quedó "Sabés quién pagó / antes de cargar el camión"; de la línea que pedía r1 se cayó "Sistema a medida". Ni en pantalla ni en la voz se nombra el producto: lo único que lo nombra es "Un link de pago más tarde…", y el dueño puede pensar "link de pago ya tengo". Está dicho solo en la descripción.
   **Arreglo:** "Sistema a medida: sabés / quién pagó antes de cargar" (dos renglones del mismo largo que los de ahora, mismo cuerpo y misma tarjeta).

## BAJA
1. **30,33-32,03 · Aviso de pago, 1,7 s para unas 13 palabras.** El monto y "Pagar ahora" se leen; "Tu pedido sale mañana", que explica el "antes", compite con ellos, y el dedo tapa "Ya transferí". Arreglo: +0,3 s antes del toque, si no molesta alargar el tramo mudo.
2. **40,85-42,16 · "$ 26.400 cobrado ✓ / Vueltas de más: 0" dura 1,3 s**, lejos de las caras y con "El que paga." todavía en pantalla. Alcanza justo. Arreglo: +0,2-0,3 s.
3. **39,13-39,83 · La pausa antes de "El que paga." no queda en silencio.** La música se corta, pero sigue la calle: el resto pasa de unos -38 a unos -40 dBFS, casi no se nota. En la pausa de Q5 baja a -46. Arreglo: cortar `calle` de Q4 al final de `u3d` y devolverla en `rotv`.
4. **Para oír:** u10 ("del que pala" según el STT), h11 ("me lo dejo" según el STT; el tono sube a ~200 Hz en la última sílaba, que es a favor de "dejó": confirmar que no suene a pregunta), u1 con el tono cambiado y r18.
5. **ideas.md, línea 381:** sigue diciendo "el camión en la puerta" y "ve la fecha". Es del coordinador, al pasar a Hechos.

## Defectos de r1, uno por uno
### Sonido
- **M1 pozo sin voz:** resuelto en lo posible. Ahora son 7,7 s (28,4-36,1) y las pantallas van a -31/-32,7 LUFS, pegadas al techo.
- **M2 registro del Ruso:** resuelto. Agudos (p90) de u1 en 290 Hz y de u12 en 251: unos 2,5 semitonos, antes 4-5. Contra las tomas originales: duración casi igual (las diferencias de 0,02-0,04 s son recorte de cola), bandas a menos de 2,5 dB (4 dB por encima de 11 kHz, donde casi no hay energía), sin más ruido ni saltos nuevos. Sin señal de artefactos.
- **M3 "Comentá":** resuelto por medición. "co-men" va en 120-156 Hz y "tá" en ~242 Hz. El STT igual oyó "Comenta": oírla.
- **B1 cartel adelantado:** resuelto ("de pago" entra en ~20,65 y "más tarde…" en ~20,93, con la voz).
- **B2 ataque de u1** y **B3 chasquido de "cobra":** resueltos (picos de 0,2-0,3, antes 0,5; 0,27, antes 0,50).
- **B4 pausa de Q4:** a medias (ver BAJA 3).
- **B5 stinger:** resuelto, cae con el gesto de Rubén.
- **B6 final justo:** resuelto, la voz termina en 51,17 y quedan ~0,27 s de cola.
- **B7 u10 y h11:** sin tocar, falta oírlas.

### Guion
- **A1 deuda y días:** resuelto. "Otro lunes" en los dos chips y "6 días sin cobrar" (martes a lunes). `fuentes.md` y `guion.txt` al día.
- **M2 cajas:** resuelto. Se cuentan 12 (3 × 4), 6 (3 × 2) y 0; en Q4, 12.
- **M3 qué se compra:** a medias (ver MEDIA 1).
- **M4 descripción:** resuelto: "queda a confirmar" y la línea de los que pagan en la puerta o a 30 días.
- **B5 18:00 / 18:04:** resuelto.
- **B6, B7, B8 y B9:** se dejan, como decía r1. **B10:** la tablet se recortó 0,4 s. **B11:** pendiente (BAJA 5).

## Lo que está bien
- **Nivel:** -14,0 LUFS, pico real -2,6 dBTP, sin saturación.
- **Voz sobre el resto:** mínimo 11,2 LU (11,1 con los máximos del tramo), mediana 22,3; ningún tramo de 0,5 s por debajo de 6. Las voces van de -10,8 a -13,3 LUFS.
- **Sin voz:** máximo -30,8 LUFS (19,5 · 30,5 · 32,0 · 34,5): 0,2 sobre el techo, inaudible.
- **Clics:** los picos sueltos son oclusivas de las voces o efectos; ninguno de edición.
- **Sincronía:** las 22 entradas de voz de los personajes arrancan 0,01-0,03 s después de su tiempo; el mp4 va a 1 ms de los stems. Las burbujas coinciden con la línea que suena. El rótulo "cobrado" entra al terminar la frase.
- **Textos mudos:** rótulo de P4 (2,5 s), cartel del dueño (1,45 s), "Pagado" (1,2 s) y tablet (2,4 s) alcanzan para lo principal. El cierre está entero desde el primer cuadro (3,1 s).
- **Cuentas y días:** 12 × 2.200 = 26.400 · 2 × 4.200 = 8.400 · 14 + 2 = 16 · lunes 17:00, lunes 18:04, martes 7:50, 10:00 y 11:30. Coinciden pantalla, guion y fuentes; la descripción no lleva números y no contradice nada.
- **Ortografía y voseo:** bien en burbujas, rótulos, pantallas, tarjetas, descripción y portada. Sin marcas ni muletillas prohibidas.
- **Remates:** se sostienen; PAGADO coincide en pantalla, voz y primera línea de la descripción.
