# parrilla-no-quedo · revisión de sonido, ritmo y guion · r2 (26-12)

Medido sobre `renders/parrilla-no-quedo-final.mp4` (15 fps) y los stems regenerados en una copia fuera del repo (su `mezcla.wav` salió idéntica a la del reel).
Cuadros cada 0,2 s de punta a punta y los 15 por segundo en 15,0-15,9 · 28,4-31,2 · 32,2-33,1. Nadie escuchó el audio: todo es medición y lectura de cuadros. Sin STT. "hp400" = pasaaltos de 400 Hz.

**Veredicto: 0 ALTAS · 0 MEDIAS · 7 BAJAS. De mi parte se puede entregar.** Las 11 medias de la r1 (6 de sonido y 5 de guion) están resueltas.

## Mediciones
- -14,1 LUFS · pico -2,2 dBTP · sin clipping (factor de aplanado 0) · LRA 7,6.
- Voz contra resto: mínimo 8,9 LU (39,5 s, cola de "la tira"), mediana 23,9 (se piden 6). Hay solo tres tramos por debajo de 14, todos en el arranque o la cola de una frase.
- Sin voz: máximo -31,1 LUFS (30,5-31,0 s), bajo el techo por 0,1.
- Silencios de remates, voz a voz: "Dos horas." 1,25 s · "De comer." 0,53 · "No quedó." (al pan) 0,57 · coro 1,06 · "Les recomiendo la tira." 1,84 · "Ah. Media hora." 0,97 · "Media hora." a "Comentá" 0,49.
- Las burbujas entran con su voz (±0,07 s, un cuadro). La voz arranca a los 0,12 s. Cierre 3,16 s.

## Los de la r1
| | estado | qué se ve o se mide |
|---|---|---|
| Sonido M1 · rótulo de Q2 | resuelto | 30,67-32,41 = 1,74 s, entra con "se terminó" en gris |
| Sonido M2 · resumen del domingo | resuelto | rótulo desde 40,5; el 32 en 41,42, solo, y queda 1,5 s |
| Sonido M3 · pasos y pinza de Raúl | resuelto | pasos desde 15,11 y 32,27, con la entrada; pinza en 15,52 y 32,68, 0,15 s antes de la voz |
| Sonido M4 · silla | resuelto | 19,43, sobre la cara de Raúl; pico hp400 -33,6 (antes -29,8) |
| Sonido M5 · escalada de "No quedó." | resuelto | f2 -12,0 · f4 -13,3 · f6 -11,8 · f12 -14,5 LUFS |
| Sonido M6 · aire de "Media hora." | resuelto | 0,49 s (antes 0,33) y Fabián sonríe |
| Sonido, bajas | 6 resueltas, 1 a medias, 2 sin poder confirmar | bien: iris, línea final 1,9 s, golpe de CARTA, chasquido de r23, ding de "¡Quedó!" en las tarjetas, huecos sin voz (4,5 y 4,0 s, no crecieron). A medias: notificación y ding del 32 (B1). Sin confirmar: f12 y cola del coro (B7) |
| Guion M1 · reloj para atrás | resuelto | chip "Sábado, 23:40." |
| Guion M2 · "¡Quedó!" sin explicación | resuelto | "El mozo ve cuánto queda", 25,6-28,5 |
| Guion M3 · 3 → 2 sin causa | resuelto | aviso 28,63 "22:11 · Mesa 5 / Entrecot × 1" y el 2 en 29,13 |
| Guion M4 · aviso dentro del celular | resuelto | los avisos van sobre el mantel |
| Guion M5 · falta "carta" | resuelto | "Se terminó: sale de la carta / en todas las mesas" |
| Guion B1 a B7 | resueltos | "× 2", sin coma, cola de "¿Vacío?" hacia afuera, "Próxima compra", nombre de la tira separado, descripción, portada |
| Guion B8 y B9 | pendientes del coordinador | `ideas.md` sigue prometiendo "avisa las últimas porciones" y "panel de lo que más se pide y falta": corregir al pasarlo a Hechos. No publicarlo pegado a `dist-licencia`, `parrilla-la-cuenta` ni `parrilla-comanda` |

## ALTAS
Ninguna.

## MEDIAS
Ninguna.

## BAJAS
- **B1 · 29,75 y 41,78 s · la notificación de la mesa 9 y el ding del 32 casi no sobresalen** (+2,4 y +4,2 dB en hp400; los demás efectos, entre 5 y 17). El pop (29,63) y la tecla (41,42) ya
  marcan las dos acciones. Si se tocan, correrlos ~0,1 s más tarde: subirlos no, porque ese tramo está en -31,6 y el techo es -31.
- **B2 · 19,39-19,81 s · la cara de Raúl después del coro dura 0,42 s** (6 cuadros a 15 fps): es la reacción al remate más fuerte de la parte 1 y apenas se registra.
  Sugerencia: +0,1 s (el total queda en 53,0) o sacárselos al rótulo de la plata, que tiene 2,06 s.
- **B3 · 31,0 s · "Ensalada $ 480" aparece de la nada.** Antes la carta termina justo en Flan, sin señal de que siga, y el entrecot parece reemplazado por la ensalada. Además va después del postre.
  Los datos no se contradicen. Sugerencia: que la ensalada asome cortada abajo desde 28,5, o ponerla antes del Flan.
- **B4 · 35,1-36,1 s · la carta de Susana termina en Flan**, sin la ensalada que la mesa 5 vio un minuto antes. Se lee como pantalla recortada. Se arregla solo si se saca la ensalada, o dejando asomar un renglón más.
- **B5 · 40,2-42,9 s · "Qué se terminó el sábado" incluye "Vacío · sobraron 2 ✓"**, que no se terminó. El tilde verde lo aclara. Sugerencia: título "Cómo cerró / el sábado"; el rótulo ya dice "Qué faltó y a qué hora".
- **B6 · guion.txt · quedó viejo en Q3**: dice "Susana y Pérez" y Pérez ya no está. No se ve en el reel.
- **B7 · oído humano:** f12 (14,41 s, el STT oyó "noqueó") y la cola del coro (19,0-19,3 s) no se pueden confirmar midiendo la mezcla.

## Datos y stock
- **Entrecot:** quedan 3 (22:10) - 1 (mesa 5, 22:11) = 2 - 2 (mesa 9, 22:13) = 0. Se termina 22:13 en los avisos, el celular de Raúl y el resumen. Raúl lo recomienda 22:14.
- **Vacío:** quedan 6 - 1 (Graciela) = 5 a las 22:14; sobraron 2. El aviso de la mesa 5 muestra solo el entrecot, que es lo que se está siguiendo: no confunde.
- **Provoleta:** en la carta de Susana a las 22:14 y se termina 23:25. **Flan:** en la carta, quedan dos a las 23:40. **Tira:** quedan 9 y "Disponible".
- **Plata:** 950 + 850 + 800 + 450 + 280 = 3.330. **Horas:** 22:10 + 2 h = 23:40 + 30 min = 0:10; el reloj marca lo mismo que los chips.
- `fuentes.md` cubre lo que se afirma y no hay promesas de más.

## Textos, lectura y sin sonido
- Ortografía, tildes, signos de apertura y voseo: bien en burbujas, carteles, pantallas, descripción y portada. Sin marcas, "bot", rayas largas ni emojis; el cartel no dice Scalerics.
- Lectura: los más cortos son "¿Flan?" (0,45 s), "De comer." y "A vos." (~0,7) y los dos avisos de Q2 (~0,95 cada uno): cortos pero alcanzan. El cartel completo, ~0,6 s, con la voz.
- Sin sonido se entiende: el reloj entero antes de "Dos horas." y de "Media hora.", la carta tachada, la plata, la carta que se achica y el resumen.
- CARTA está en la voz, en la tarjeta y en la primera línea de la descripción; la línea de videollamada está. Parte 2 + cierre = 54 %.
