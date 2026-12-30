# dist-la-factura · revisión de sonido y ritmo · ronda 1

Medido sobre `renders/dist-la-factura-final.mp4` (15 fps, de revisión). Los stems se regeneraron con `MEDIR=1` en una copia aparte (la mezcla sale idéntica byte a byte). Sin STT y sin Chrome. **Nadie escuchó el audio: todo sale de medidas, espectrogramas, F0 y `medidas.tsv`.**

## Alta
**A1 · 3,70-3,80 · "factura" sale mutilada en "Es que sin factura no te puedo pagar" (h3).** El recorte `0.70:0.94:0.05` de `procesar.sh` no cae en un silencio: en la toma b la "a" de "fac-" va de 0,67 a 0,77 (-12/-17 dB), el cierre "ct" de 0,78 a 0,90 y el golpe de la "t" está en ~0,91. El corte se lleva casi toda la "a" (quedan unos 25 ms, en fundido) y la "t": suena algo como "f…ura". Es la palabra del reel y la primera vez que se explica el problema. El "oyó:" es de la toma sin cortar, así que el STT no lo delató.
Arreglo: la toma b está bien; cambiar el recorte. `v 03-hector-b h3 1.12 0.81:0.89:0.03` (probado: vuelven la "a" y la "t", 2,36 s en vez de 2,22), o sin recorte (2,40 s). Todo lo que sigue se corre ~0,14 s.

## Media
**M1 · 23,0-23,5 · El cartel va a destiempo y "más tarde…" no se llega a leer.** `CON` y `MAS` no corresponden a esta toma: en `narrador.wav` "de" arranca en ~0,78 y "más" en ~1,47; el código usa 0,56 y 1,695. "De clientes" entra ~0,2 s antes que la voz y "más tarde…" ~0,17 s después: se ve entero unos 0,3 s hasta que el texto sale (23,52).
Arreglo: `CON = 0.06 + 0.76`, `MAS = 0.06 + 1.47` y cartel 0,25 s más largo (`LEN.nar + 0.37`). Los pops siguen solos.

**M2 · 47,82 · "Se nubló." de Rubén (r19m), el remate final: es la línea más fuerte del reel y perdió la "S".** Llega a -9,8 LUFS momentáneos (el resto, -10,6 a -12,4) cuando debería venir de atrás de la lona; y el doble pasabajos a 1900 Hz deja la "S" ~30-40 dB por debajo de la vocal: queda "…e nubló". La burbuja lo salva sin sonido.
Arreglo: `ap r19 r19m 2800 0` (pasabajos más alto, sin los +3 dB) y medir que quede en -12/-13. A h6m "Se nubló." (13,43) le pasa lo mismo con la "S": subirla a 2600.

## Baja
- **18,89-21,47 · P5:** 11 palabras y cifras en el rótulo + la burbuja de Nico (2) en 2,58 s; Nico habla a los 1,3 s. Atrasar `T.asoma` 0,3 s.
- **28,13-29,25 · portal:** saldo, dos facturas y "Cada factura aparece sola" (visible ~1 s) antes de que se abra la factura. Es la pantalla que vende: +0,4 s a `T.toc1`.
- **8,95-9,4 · P3:** Nico y Rubén entran al cuadro y no suena nada (Héctor en P4 y Nico en P5 sí tienen pasos). Dos o tres pasos a -42.
- **35,92 · "veces" (r14):** la "c" es la sibilante más alta del reel (-15,2 dB en 5-12 kHz; la siguiente, -17,5). `deesser` suave o -3 dB sobre 5 kHz en esa línea.
- **27,85 · notificación:** solo ~4 dB sobre la música, y es lo que dispara la solución. Bajar la música 4 dB de 27,6 a 28,1 en vez de subir el efecto.
- **8,0 y 47,0 · la lona:** -30,9 LUFS, 0,1 sobre el techo. Inaudible; bajar 0,3 dB si se toca.
- **48,93 · cierre:** 3,07 s (tope 3,0).

## Tomas dudosas
| línea | veredicto |
|---|---|
| "Más chica." (r9) | **dejar la b.** La "ch" está entera y fuerte (1,21-1,28) y "chica" completa; la "s" de "Más" se aspira contra la "ch", y eso explica el "machika" del STT. En la a la "ch" casi no está ("makica"): peor |
| "Es que sin factura…" (h3) | **dejar la b, arreglar el recorte (A1).** "Es que" está: vocal, cierre y "k" separados, con la "s" aspirada ("e' que"). La a tiene el mismo principio y se oyó "parar" |
| "Es que quedó linda." (h15) | **dejar la b.** "Es", "que" y "quedó" se ven separados, y "linda" cae al final (270 a 75 Hz). La a se oyó "quiero". La última "a" termina en seco, pero así viene la toma y tiene fundido |
| "La abriste…" (r14), "Es viernes." (r17) | dejar: hay voz antes de "abriste" y una "e" larga antes de "viernes" |

## Está bien (medido)
- Integrado -14,0 LUFS, pico real -2,8 dBTP, sin recorte. Audio del mp4 alineado con la mezcla (0 ms).
- Voz sobre el resto: mínimo 6,1 LU (9,0 s, ataque sobre la cola de la lona), mediana 22,8.
- No se detectaron clics. Los otros recortes internos (r4, h6, r9, r20) caen en silencio.
- Pausas: antes de "Más grande" 0,44 s · P4 0,70 y 0,52 s, música de ~-33 a ~-46 dB · Q2h 0,55 s · Q3 0,50 s · Q4 0,72 s, a ~-44 dB. "Nico." y su segunda mitad entran con la voz.
- Toques, tildes, golpecitos en la lona, las dos caídas, los tres tics de la tablet y el saldo caen con su acción (±60 ms; el mp4 es de 15 fps: repetir a 30).
- Burbujas iguales al guion. Ningún plano queda más de 3 s sin un cambio (P1b dura 6 s, con tres burbujas).
- "Oyó": aparte de la tabla, la única diferencia es "Comenta" por "Comentá" (r20); que alguien la oiga.
