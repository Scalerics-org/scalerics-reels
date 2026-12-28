# taller-la-traje-yo · revisión de sonido, ritmo y guion · ronda 2 (render final, 30 fps, 51,50 s)
Medido con ffmpeg y numpy; mirado a 5 cuadros por segundo todo el reel y a 30 en golpes, foto, toque, palmada, encastre, clics, llaves y cierre (`renders/qa-sonido2/`). NADIE lo escuchó: timbre, acento y gracia quedan sin comprobar. STT no se volvió a correr.

**0 ALTA · 0 MEDIA · 4 BAJAS. Se entrega como está.**

## BAJA (ninguna frena la entrega; solo si se vuelve a renderizar)
1. **24,94-25,66 · el chip "El viernes antes, 18:00." está 0,7 s,** y es lo único que marca la vuelta atrás. Se llega a leer, pero justo. Arreglo: T.q1i = P2 + 1,0.
2. **7,19-7,55 · "El viejo: se partió al salir" entra con el primer golpe,** cuando el disco solo está agrietado; se parte en el segundo. Arreglo: entrada en T.g2, si no queda corto de lectura (hoy 1,1 s; quedaría 0,76).
3. **20,09 · el golpe del rótulo "$ 38.400"** ya cae con el rótulo, pero la voz entra a los 0,06 s y lo tapa. Arreglo: rótulo y golpe 0,12 s antes, dentro de la pausa.
4. **guion.txt no describe exacto lo que se ve en dos acotaciones:** el rótulo de plata no lleva guía al elevador, y en P1 el celular solo muestra "Compatible" (la frase entera se lee en 13,7). Es documentación, no afecta al video.

## Ronda 1: ALTA y MEDIA
| Punto | Estado |
|---|---|
| Guion 1 (ALTA) · llantas de 5 agujeros | Resuelto: 4 en el auto, en Q4 y en la portada |
| Guion 2 · por qué no vuelve el disco viejo | Resuelto: "se partió al salir", mitades en cuadro hasta 8,2 y pedazos al lado de la caja en P2m |
| Guion 3 · "5 agujeros" en la caja | Resuelto: en la caja y la foto, solo código y barras; la tablet dice "La caja trae:" |
| Guion 4 · viernes posterior al jueves | Resuelto: "El viernes antes, 18:00." (ver BAJA 1) |
| Sonido 1 · "Del anterior." no cerraba | Resuelto con 08-d: el tono baja de 173 a 82 Hz |
| Sonido 2 · "qué" sin vocal | Resuelto con 06-f: ~0,1 s de "e" clara; el STT oyó la frase exacta |
| Sonido 3 · cierre de 3,17 s y apurado | Resuelto: 2,69 s, frase corta a 1,06 |
| Sonido 4 · el remate no respiraba | Resuelto: ~0,45 s entre "Del anterior." y "Pido otra" |
| Sonido 5 · llaves tapadas por la voz | Resuelto: suenan en silencio, 46,61 y 48,31; la llave verde ya está arriba en 48,26 |
| Sonido 6 · chapa antes de tiempo | Resuelto: 8,11, con los pedazos saliendo por abajo |

## Voces nuevas
- **08-d "Del anterior.":** completa; baja a silencio (-44 dB en los últimos 20 ms). Sin clic.
- **06-f "¿Esto de qué auto es?":** completa, con la "s" final entera. Los dos huecos recortados no dejan salto. El final es plano (~96 Hz), no sube como pregunta: que lo oiga alguien si se puede.
- **17-e "Comentá PIEZA y te mando cómo funciona.":** completa; acento en "-tá" (~225 Hz contra 120-155) y final que cae de 104 a 72 Hz. Termina ~0,3 s antes del último cuadro. El "Comenta" del STT es error de transcripción.

## Mediciones
- **-14,0 LUFS, pico real -3,1 dBTP,** sin clipping. Audio del mp4 alineado con la mezcla (0 ms).
- **Voz-resto por tramos de 0,5 s:** mínimo 11,9 LU, mediana 21,9. Sin voz, máximo -31,5 LUFS.
- **Clics:** ninguno ajeno. Los saltos son los clics de la llave, toques y golpes, y el ataque de "¿Esto", que ya está en el crudo.
- **Pausas de los remates:** 15,41-16,09 y 46,81-47,41, con la música cortada de verdad (unos 15 dB menos). Después del último "Del anterior.", 0,5 s con las llaves.
- **Sincronía:** golpes 7,19 y 7,53, foto 28,08, toque 32,71, palmadas 35,58 y 35,81, encastre 41,71, clics 43,73 y 43,99 con el candado: todos dentro de ~2 cuadros de su imagen.

## Textos
Ortografía, tildes y voseo bien. Voces de guion.txt, burbujas y descripcion.txt coinciden. Coinciden también SBC 4127, D4-256 / 4, D5-280 / 5, lunes a jueves = 3 días, 9:00 a 10:30 = 1 h 30, y PIEZA en voz, pantalla y primera línea de la descripción. "para tu taller" va solo en la tarjeta, a propósito. Sin marcas, cifras externas ni promesas nuevas.
