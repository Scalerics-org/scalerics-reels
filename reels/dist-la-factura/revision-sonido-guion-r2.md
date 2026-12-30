# dist-la-factura · sonido, ritmo y guion · ronda 2

Sobre `renders/dist-la-factura-final.mp4` (revisión a 15 fps, 789 cuadros, 52,6 s). Stems regenerados con `MEDIR=1` en una copia aparte: la mezcla sale idéntica byte a byte a la del reel. Cuadros cada 0,5 s y, a 15 fps, los toques, las dos lonas, el cartel, la tablet y el cierre. Sin STT ni Chrome. **Nadie escuchó el audio: todo sale de medidas y de `medidas.tsv`.**

## Alta
Ninguna.

## Media
Ninguna.

## Baja
- **28,56-30,06 · portal:** saldo, dos facturas y "Ya estaba acá: aparece sola" se ven 1,5 s (antes, cerca de 1,1). Mejoró, pero sigue siendo la pantalla más cargada y la que vende. Arreglo opcional: `T.toc1` +0,3 s más. Corre todo lo que sigue.
- **48,5 · "Se nubló." (r19m):** la "S" ya está (unos 19 dB por debajo de la vocal y 40 por encima del fondo, porque no hay música), pero sigue suave. La burbuja lo cubre. Escucharla; si no se oye, `ap r19 r19m 3500 0`.
- **`fuentes.md`, créditos:** siguen `notification.mp3` y `vibra.wav`, que ya no suenan en el reel. Sacarlos.
- **Voces para que alguien las oiga antes de publicar:** "Más chica." (el STT oyó "machika"), "Es que…" en h3 (oyó "de qué") y "Comentá" (oyó "Comenta"). Son las dudas de r1, sin cambios: las medidas no las resuelven.

## Puntos de r1: sonido
| punto | estado |
|---|---|
| A1 "factura" mutilada (h3) | **Resuelto.** Contra la toma b: están la "f", la "a" entera (0,62-0,68 s), el cierre de "ct" y el golpe de la "t" (0,76). El recorte cae en el silencio |
| M1 cartel a destiempo | **Resuelto.** "de" suena en 22,59 y se ve desde 22,57; "más" suena en 23,3 y aparece en ese cuadro. "más tarde…" se lee entero unos 0,75 s (antes 0,3) |
| M2 "Se nubló." final | **Resuelto en nivel:** -11,8 LUFS (era -9,8), en línea con las demás voces. La "S" vuelve, suave (ver Baja). En h6m también se mide |
| P5, lectura | Resuelto: Nico entra a 1,2 s y habla a 1,6 s; el rótulo dura 2,8 s |
| Portal, 1 s | Parcial: 1,5 s (ver Baja) |
| Pasos en P3 | Resuelto: tres, desde 9,07 s, con la entrada de Nico y Rubén |
| "veces" sibilante | Resuelto: a la par de "viernes" y "vez" (0,1-0,2 dB) |
| Notificación | No aplica: se sacó de la imagen y del sonido |
| Lona sobre el techo | Resuelto: -31,1 y -31,9 LUFS |
| Cierre 3,07 s | Resuelto: 2,99 s (en este mp4, 3,02 por el redondeo a 15 fps) |

## Puntos de r1: guion
| punto | estado |
|---|---|
| Media 1, misma factura | **Resuelto.** Chip "Otro pedido. Lunes, 9:00.", 2,1 s |
| Media 2, parece que la manda Nico | **Resuelto.** Sin notificación; el rótulo nuevo está desde el primer cuadro del portal |
| Baja 1, "Vence hoy" con "Pagada" | Resuelto: "Pagada hoy" cambia en el mismo cuadro que el botón |
| Baja 2, 19 días | Resuelto: "Vence en 18 días", lunes a viernes |
| Baja 3, portada | Resuelto: Rubén con la boca cerrada y cara de cansado |
| Baja 4, "Quinta vez" | Resuelto: la nota cuenta lo que se ve |
| Baja 5, voces | Sigue: falta oírlas |
| Baja 6, publicación | Sigue: no pegarlo a `dist-es-urgente` ni a `dist-quien-debe` |

## Medido y bien
- Integrado -14,0 LUFS, pico real -2,9 dBTP. Audio del mp4 alineado con la mezcla (0 ms).
- Voz sobre el resto: mínimo 15,1 LU en ventanas pareadas (7,6 con el criterio más duro), mediana 22,8; ningún tramo por debajo de 6. Todas las voces entre -10,5 y -12,6 LUFS. Sin voz, máximo -31,1.
- Sin clics: los saltos detectados en r2, r9 y r14 son ataques de consonante de varias muestras, no saltos sueltos. Los demás recortes (r4, h6, r9, r20) caen en silencio. Los finales secos de "ves" y "linda" vienen así de la toma.
- Las pausas de remate siguen: antes de "Más grande" 0,44 s, P4 0,70 y 0,52 s, Q2h 0,55 s, Q3 0,50 s, Q4 0,72 s. La música se corta en P4 y en Q4 (de ~-34 a ~-49 LUFS).
- Toques, "PDF bajado", "Pagada", los tres renglones de la tablet y las dos lonas caen con su sonido, a menos de un cuadro de 15 fps. Repetir el control a 30.
- Cuentas: 120 × $ 1.200 = $ 144.000; + $ 84.000 = $ 228.000; al pagar baja a $ 84.000 y queda quieto unos 0,8 s. Lunes 9:00 → 9:02, martes 13:40, jueves 23:15 → viernes 10:00 → 11:00.
- Burbujas iguales al guion; tildes, signos y voseo bien; sin rayas largas. Descripción: FACTURA en la primera línea, videollamada y 6 hashtags. Ningún otro reel usa esa palabra en la descripción.
- Parte 2 + cierre: 54 %. La línea final se lee 1,75 s. Sin consumo nuevo de STT (83 s).

## Veredicto
**Aprobado en sonido, ritmo, guion y datos.** Nada de lo que queda obliga a otra ronda. Falta el render a 30 fps y que alguien escuche las voces dudosas.
