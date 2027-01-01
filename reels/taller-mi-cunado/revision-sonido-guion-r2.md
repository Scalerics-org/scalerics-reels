# taller-mi-cunado · revisión de sonido y guion · ronda 2 (01-01)

Sobre `renders/taller-mi-cunado-final.mp4` (52,97 s, 15 fps; el audio es `mezcla.wav`, desfase 0 ms), los stems, los textos y cuadros cada 0,5 s. **Nadie escuchó el audio con oído humano: es medición.** Sin Speech-to-Text. Cuadros y espectros en `renders/rev/sonido-guion-r2/`.

**ALTA 0 · MEDIA 0 · BAJA 5. Por sonido y guion se puede entregar.** Antes de publicar, oír "¿Es mecánico?" (1,91 y 46,79).

## ¿Está el "¿Es"? A medias: está la "e", no la ese
Espectro de `o2.wav` (`es.png`: voz, onda y el tramo del mp4), en segundos de la voz:

| s | qué hay | sonido |
|---|---|---|
| 0,02-0,08 | vocal, -13 a -16 dB, tan fuerte como el resto | **la "e" de "¿Es"** |
| 0,08-0,17 | casi todo por debajo de 300 Hz | la "m" |
| 0,18-0,23 | vocal, con el mismo dibujo que la primera | la "e" de "me-" |
| 0,24-0,28 | silencio y golpe | la "c" de "-cá-" |
| 0,30 en adelante | | "ánico" |

- **No hay ese:** por encima de 4,5 kHz la energía queda 24 dB o más por debajo del total hasta el golpe de la "c". Lo que se dice es "¿E' mecánico?".
- **La nota del constructor está mal:** la "ese marcada" no existe, y la "pausa de 0,06 s antes de mecánico" es el cierre de la "c", ya dentro de la palabra. El "¿Es" no dura 0,04-0,26 s: dura unos 0,06.
- Las cuatro tomas (`tomas-o2.png`) tienen la misma forma, sin ese. Por eso el STT oyó "mecánico" en todas. La toma nueva no lo resolvió.
- **Gravedad BAJA:** comerse la ese antes de la "m" es habla normal de acá. En el peor caso se oye "¿Mecánico?", que pregunta lo mismo, y la burbuja dice "¿Es mecánico?". El remate no depende de eso.

## BAJA
| # | s | Defecto | Arreglo |
|---|---|---|---|
| 1 | 1,91 · 46,79 | "¿Es" sin ese (arriba). | Oírlo. Si molesta, no pedir otra toma del mismo texto: cambiarlo a **"¿Y es mecánico?"** (voz y burbuja, en los dos lugares). Corregir la nota en `NOTAS-constructor.md` y el comentario de `partes/procesar.sh`. |
| 2 | 31,33-40,51 | El tramo sin voz creció de 8,4 a **9,2 s** (se alargaron las pantallas), con todo entre -31 y -48 LUFS. Se sigue leyendo y el chat mudo es el chiste, pero es donde más fácil se va alguien. | No bloquea. Si se toca: 0,2 s menos de cocina (31,49-32,11). No alargar más las pantallas. |
| 3 | 5,65 | "Ya la miró él.": misma toma; el STT oyó "miro el". | Oírla una vez. |
| 4 | descripcion.txt | "Cargás la prueba en video y el precio, al cliente le llega por WhatsApp y elige qué se hace con un toque." La coma separa mal, y "qué se hace con un toque" es ambiguo. | **"Cargás la prueba en video y el precio. Al cliente le llega por WhatsApp y, con un toque, elige qué se hace."** |
| 5 | 29,1-31,5 | "Lo normal: menos de 0,1" no lleva unidad. Se entiende por el "1,2 A" de arriba. | Opcional: "menos de 0,1 A", si entra sin achicar. |

## Ronda 1, uno por uno
**Sonido**
- M1 "está apagado": **arreglado.** "El auto, apagado. El parlante, no."; el STT la oyó entera.
- M2 cartel: **arreglado.** Texto completo ~0,5 s; el iris empieza en ~23,27 y la voz termina en 23,25 (`cartel.png`).
- M3 remates flojos: **arreglado.** Apagón -31,5 LUFS (era -34,3), rótulo -33,1 (era -38,4), stinger -31,7 (era -36,6), "Yo te dije." -32,0 (era -36,4). El rótulo no llegó a -32, pero se distingue.
- M4 eses: **arreglado.** En m8, w11, w15, o16 y c17 quedan 8 dB por debajo de la vocal. Las más altas ahora son w6 (-5,1) y w10 (-5,9), dentro del objetivo.
- M5 botones: **arreglado.** 1,0 s y 0,42 s antes del toque.
- B1 cierre: **arreglado**, 2,94 s. B3 m8: **arreglado**, -12,7. B4: **mejoró**, el mínimo voz-resto pasó de 8,1 a 10,5. B5 birome: **arreglado.** B7 mensaje: **arreglado**, ~1,9 s.
- B2 "miró": **abierto** (punto 3). B6 tramo sin voz: **abierto y más largo** (punto 2).

**Guion**
- 1 celular de Walter: **arreglado.** Batería, alternador y burro, cada uno en su día.
- 2 batería en la confirmación: **arreglado**, 1,35 s en pantalla, y `fuentes.md` corregido.
- 3 rótulo verde: **arreglado.** Horas y plata, en el mismo orden que el rojo.
- 4 pantalla del producto: **arreglado.**
- 5 "1,2 A": **arreglado** (queda el detalle del punto 5). 6 cuenta de las 5 horas: **arreglado** en `fuentes.md`. 8 cierre: **arreglado**; el total subió a 52,97 s, dentro del tope de 53 del plan.
- 9 voces dudosas: "apagado" resuelto; quedan "¿Es" y "miró". 7, 10 y 11: eran avisos. Sigue en pie no publicarlo pegado a otro reel de taller ni de cuñado.

## Lo que está bien (medido o mirado)
- -14,0 LUFS, pico -3,0 dBTP, sin clipping. Voz sobre el resto: mínimo 10,5 LU, mediana 25,6. Sin voz, máximo -31,0. Voces entre -11,3 y -12,7.
- Ninguna voz cortada ni con saltos; los recortes nuevos de m14 no dejan escalón.
- Silencios de los remates: 0,50 y 0,66 s antes de "Tiene auto." · 1,08 s después de "Me lo puso mi cuñado." · 0,70 s antes de "Sabe, tu cuñado." · 0,99 s antes del cierre.
- Cada burbuja coincide con lo que oyó el STT, salvo "¿Es" y "miró él".
- Cuentas: 5 × 1.600 = 8.000; 1,5 × 1.600 = 2.400. Horas, matrículas, orden y precios coinciden entre pantallas. "Menos de 0,1" está en `fuentes.md` (Autofácil; no la reabrí en esta ronda).
- Se entiende sin sonido, también el final con los dos cuñados. Voseo, tildes y signos correctos en pantalla. Sin marcas ni muletillas. Cierre conectado con la historia.
- Portada: rubro, gancho y personajes legibles, todo lo importante entre y 285 y 1635.
