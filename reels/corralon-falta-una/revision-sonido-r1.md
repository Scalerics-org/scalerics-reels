# corralon-falta-una · revisión de sonido y ritmo · r1

Medido sobre `renders/corralon-falta-una-r1.mp4` y `renders/stems/`. Sin STT y sin oído humano: lo de las voces sale de forma de onda,
espectrograma, energía por bandas y F0. Altas: 0 · medias: 5 · bajas: 6.

| gravedad | segundo | qué | arreglo |
|---|---|---|---|
| media | 9,60-9,69 | **"Es prima." (m5): la "s" no está.** La "E" está fuerte (9,51-9,60, igual o más alta que "prima"), pero después hay 90 ms de silencio (de -65 dB para abajo, también en 3,5-11 kHz) y arranca "prima". Suena "E' prima". Se entiende con la burbuja, pero es el remate. | Regenerar 2-3 tomas pidiendo la "s" marcada ("Es… prima.") y exigir ruido de "s" visible (≥ -40 dB sobre 3,5 kHz). NO usar la toma b: Gemini la entregó cortada en la "a" final (termina a -19 dB; por eso el STT oyó "Spring"). |
| media | 10,07-10,35 | Después de "Es prima." Gustavo entra a los 0,27 s: pisa la risa. La pausa previa (0,78 s reales) está bien. | T.p2e = fin(m5) + 0,40 a 0,45. Se recupera en P1z (3,93-5,28). |
| media | 10,6-14,0 y 19,18-20,02 | La cama desaparece: bajo las voces de P2e/P3 el resto cae a -60/-80 dB, y hay silencio digital (-139 dB) en 19,18-19,28 y 19,94-20,02, con el pie en el aire. El pizzicato es ralo y el living no tiene ambiente propio: los cortes de P2e a P4b suenan a agujero. | Ambiente continuo de interior en todo el living (techo ~-47), sin cortarlo cuando la música se corta. En 19,1-20,1 alcanza con ese ambiente. |
| media | 6,76-6,84 y 35,68-35,74 | El "clac" llega tarde: la baldosa ya está apoyada en el cuadro 6,67 y el golpe pica en 6,82 (~0,15 s); en Q3 está cerrada en 35,60 y pica en 35,74 (~0,14 s). | Adelantar `baldosa()` ~0,10-0,12 s en las dos, o que la baldosa termine de bajar en T.clac. Remedir a 30 fps. |
| media | toda la voz | Niveles desparejos: de -13,6 LUFS (m1), -13,2 (g18) y -12,8 (g4, m5) a -10,2 (g14, m20) y -9,5 (p19). 4 LU, y el remate y el gancho quedan entre los más bajos. | Llevar cada línea a -11,5 ± 1 (momentánea máxima); m1 y m5 +1,5 dB, p19 y m20 -1,5 dB. |
| baja | 8,09-8,15 | "Es la misma." (g4): está completa y se entiende. La "s" es aspirada y sonora ("eh la mihma", ~-41 dB en agudos), natural en el Río de la Plata. La "e" es cerrada, de ahí el "y" del STT. La toma b es peor: no hay "s" entre "e" y "la". | Dejar la a. Si se regenera m5, pedir una toma más de esta en el mismo viaje. |
| baja | 28,78-28,85 | "Te faltan los cortes." (p13): el "Te" está (explosión de la "t" y "e" de ~50 ms, al nivel de "faltan"). Corto pero normal. La "s" de "los" va aspirada. | Dejar la a. La b dice el "Te" más largo (90 ms), pero dura 0,46 s más. |
| baja | 12,09-12,35 | "¿Y si me paro acá?" entra a 0,26 s de "no queda": la ocurrencia pide un respiro. | +0,10 a 0,15 s con Pepe callado mirando la baldosa. |
| baja | 41,56-44,68 | Plano de Tito de 3,12 s, casi quieto (el más largo del reel fuera del cierre). | Push-in más marcado o corte 0,2 s antes. |
| baja | 4,1-7,9 | 3,8 s sin voz a -31/-35 LUFS, ~20 LU bajo la voz, dentro de los primeros 8 s. Cumple el techo y pasan cosas en pantalla. | Si hace falta tiempo para las pausas, sacarlo de acá (P1z 1,35 → 1,05). |
| baja | 51,58-51,73 | Quedan 0,15 s después de "corralón": el final es seco. | +0,07 s como máximo (el cierre ya dura 3,12 s y el tope es 3,2). |

## Lo que está bien
- Integrado -14,0 LUFS, pico real -2,9 dBTP, LRA 5,9, sin muestras saturadas. Audio y stems alineados (1 ms).
- Voz sobre el resto: mínimo 11,4 LU (8,9 con el criterio de máximos), mediana 25,7. Ningún tramo por debajo de 6.
- Tramos sin voz: máximo -31,0 LUFS (7,0 s), justo en el techo.
- Sin clics: los transitorios que saltan son tics, toques y consonantes. Ninguna toma elegida está cortada en el borde.
- En sincronía (± 0,05 s): botas (13,68 y 13,88), pie que baja (20,02), maza (35,94), subrayados del cartón, contador 11-12-13, compra y ✓.
- Burbujas con la voz, incluidas las que se completan a la mitad (16,9 · 27,5 · 33,2 · 43,5).
- Pausa antes de "No lo muevas." 0,67 s. Cierre 3,12 s. Línea final 2,1 s.
- "oyó:" contra guion: sin frases salteadas. "Comentá" (oyó "Comenta") lleva el acento al final (F0 132 → 219 Hz) y "Guardalas" en "da".
  "paro" (oyó "paró" en las dos tomas): el acento no se pudo confirmar por análisis; con la burbuja no se confunde.
