# parrilla-a-punto · SONIDO/RITMO y GUION/DATOS · ronda 2 (30-12)
Sobre `renders/parrilla-a-punto-final.mp4` (15 fps, 51,47 s) y stems regenerados en una copia (tiempos idénticos). Sin STT. Nadie escuchó las voces: se juzgan por nivel y curva de tono.

**ALTA: 0 · MEDIA: 0 · BAJA: 3.** Por sonido y guion puede pasar al render de 30 fps.

## BAJA (opcionales)
- **B1 · 41,2-41,4 · "El tuyo está seco.": la última sílaba queda floja.** "se" está en -10/-11 dB y "co" en -17/-20 (en el "Está seco." de 1,06 las dos están parejas, -10/-11). En la toma "co" es casi susurrada, unos 12 dB abajo. En un celular puede oírse "está sé"; la burbuja lo cubre. Arreglo: +7 dB a s21 desde 0,95 s, como se hizo con f12, y volver a correr gen.mjs. No hace falta regrabar.
- **B2 · 33,73-34,53 y ~34,95-35,73 · dos rótulos seguidos de ~0,8 s** ("Cada plato, a su silla" / "Cada uno, su punto"). Se alcanzan a leer, justos. Arreglo: que el segundo entre en `T.q3i + 0.1` en vez de ~+0,4 (0 s de costo).
- **B3 · 40,1-41,5 · Susana mira el plato de Walter con las pupilas convergiendo** (la del ojo de la derecha apunta hacia la nariz). Se entiende igual por el texto y el encuadre. Arreglo, si arte lo toca: las dos pupilas hacia el plato de Walter.

## Toma nueva "El tuyo está seco." (40,22)
- Empalme limpio: sin clic; el silencio de 0,08 s cae en el cierre de la "c" (hueco total ~0,1 s, natural) y lo tapa la cama.
- Curva: "tuyo" arriba (~330-380 Hz), "se" sube hasta 327, "co" cae (~174 al inicio, después sin tono medible). No suena a pregunta. Solo queda B1.
- "El tuyo está crudo." (38,52): baja de 254 a ~95-110 al final, bien. STT de ambas: exacto.

## Puntos de sonido r1
| punto | estado |
|---|---|
| M1 "¿A punto de qué?" | Raúl cambiado a la toma a, "qué" sube. Fabián (45,47) sigue bajando: decisión del coordinador, no se reabre |
| M2 toques | resuelto: clic en 25,70 y 27,54, tilde, y "A punto." 0,28 s después; la mano ya no tapa la burbuja |
| M3 corte de la música | resuelto: el fondo cae ~10 dB antes del coro, ~15 antes de "De irse." y ~12 antes de "De irme." |
| M4 rótulo 0,66 s | mejoró a 0,8 s (ver B2) |
| B1 "De" de "De irse." | subido ~8 dB, se lee en la onda |
| B2 plano largo de la mesa | resuelto con un plano cercano por línea |
| B3 5 s en la parrilla | quedan 4,85 s con la misma cámara, pero con tres burbujas y dos platos que suben; se sostiene |
| B4, B5, B6 y recortes | hechos; el chip "Otro sábado" dura 0,82 s; duración 51,95 → 51,47 s aun con "Buen provecho." de vuelta |

## Mezcla medida
-14,0 LUFS, pico -2,8 dBTP, LRA 5,4. Voz contra resto: mínimo 12,1 LU, mediana 21,1. Sin voz, máximo -31,4. Voces entre -11,0 y -12,8. Sin clics en las 26 voces: los avisos del detector son ataques de consonante, y en el mp4, los toques buscados.
Pausas de remate: 0,78 s (coro), 0,58 ("De irse."), 0,68 ("De irme."). Burbujas 0,04 s antes de la voz; ninguna quema el remate. Cierre 2,83 s.
Zonas lentas: ninguna que recortar. El hueco sin voz más largo es 33,45-35,93 (2,5 s) y tiene tres cosas para mirar.

## Puntos de guion r1
- **A1, resuelto. Sin sonido se entiende.** Llegan los platos al lado de su foto, cada uno prueba y sonríe con "A punto."; después dice "El **tuyo**…" con el plato ajeno en cuadro y sonrisa, no queja; Fabián divertido; vuelven a comer el suyo y "Buen provecho.". Las caras son lo contrario de las del cuadro 0.
- **M1, resuelto:** "$ 1.900 / sin cobrar" = 2 × $ 950, igual en guion y fuentes.
- **M2, resuelto:** "Elegís el punto por foto" y "Le llega así a la parrilla".
- **B1, resuelto:** a las 21:42 los cortes están crudos; hechos recién en 32,1.
- **B2, resuelto:** la pregunta de la descripción ya no invita a contestar JUGOSO.
- **B3, resuelto:** el corte crudo se ve en la parrilla en P2 y P2g.
- **B4, resuelto:** sin restos de "$ 2.850" ni "Eso está…"; "Volvieron: 1" solo figura en `ganchos.md` como descartado.
- **B5, para quien publica:** no pegarlo a `dist-es-urgente` ni a `ferreteria-que-blanco`.

## Texto en pantalla contra guion, fuentes y descripción
Coincide todo: burbujas, horas, precios, puntos, sillas (Susana 1 Jugoso, Walter 2 Apenas rosado), rótulos, cartel, JUGOSO en voz, tarjeta y primera línea de la descripción. Sin rayas largas, emojis, marcas, "bot" ni estadísticas; no promete que la carne salga igual a la foto.
