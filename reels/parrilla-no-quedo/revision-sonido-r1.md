# parrilla-no-quedo · revisión de sonido y ritmo · r1

Medido sobre `renders/parrilla-no-quedo-final.mp4` (15 fps) y los stems, regenerados con `MEDIR=1` en una copia fuera del repo (la `mezcla.wav` de la copia
salió idéntica byte a byte; 0 ms de corrimiento contra el mp4). "hp400" = pasaaltos de 400 Hz, parecido a un parlante de celular. Nadie escuchó el audio:
todo es medición y lectura de cuadros (uno cada 0,2 s, y los 15 por segundo en 15,2-15,8 · 18,3-18,9 · 23,4-24,8 · 31,4-32,0). STT no usado.

## Lo que está bien
- -14,1 LUFS · pico real -2,6 dBTP · sin clipping (factor de aplanado 0) · LRA 7,4.
- Voz contra resto en tramos de 0,5 s: mínimo 12,6 LU, mediana 23,9 (se piden 6). Máximo sin voz: -31,2 LUFS (32,0-33,0 s), bajo el techo.
- La voz arranca a los 0,13 s. Todas las líneas entre -10,9 y -13,2 LUFS de máxima momentánea.
- **Coro:** los ataques de "que" están alineados por construcción (la diferencia entre las explosiones de la "q" es de ~40 ms, el tope del plan). "No" arranca con 75 ms
  de dispersión (Leandro último).
- **Silencios antes de los remates (voz a voz):** "Dos horas." 1,27 s · "De comer." 0,63 · "No quedó." (al pan) 0,59 · coro 1,10 · "Les recomiendo la tira." 1,91 (con el inserto en el
  medio) · "Ah. Media hora." 1,01. "¿Flan?" / "No quedó." casi encima, 0,06, como pide el plan.
- En esas pausas queda ambiente audible (-41 a -47 dBFS en hp400, con el tic del reloj 9-12 dB por encima): no parece un corte de audio.
- Empalmes de voz (f10, f20, w21, r23): caen en silencio, sin palabras comidas (un chasquido mínimo en r23, ver bajas). Las burbujas de dos tiempos cambian con la voz (±0,05 s).
- Tempo parejo: 5,6-6 sílabas por segundo; narrador 4,2; cierre 6,7 (a 1,12), el más rápido pero entendible.
- En sincronía: tachones (4,10 y 4,90), tictac, 3 → 2, gris, cierre del renglón, pip, 24 → 32.
- Ningún plano pasa de 3 s sin cambio. Cierre 3,14 s, con cambios en 49,86, 50,11 y 51,38.

## ALTAS
Ninguna.

## MEDIAS
**M1 · 31,60-32,76 s · "Se terminó: desaparece de todas las mesas" dura 1,16 s.** Son 7 palabras, sin voz, y aparecen mientras el renglón se está cerrando (31,46-31,8): el
ojo está arriba y quedan ~0,9 s para leer la frase que explica el producto.
Arreglo sin costo: sacar la tarjeta de la mesa 9 en 31,05 y entrar el rótulo en 31,10 (con "se terminó" en gris): 1,65 s.

**M2 · 40,57-43,19 s · el resumen del domingo no se llega a leer.** 2,62 s sin voz para título, tres renglones, la compra y el rótulo; "Qué faltó y a qué hora" entra en 42,12, 0,3 s después
del "32", y dura 1,07 s compitiendo con él.
Arreglo: el rótulo desde 40,85 (explica lo que se mira) y el "32" solo en 41,95; Q4 +0,2 s si entra en el presupuesto.

**M3 · 15,27-15,87 y 32,78-33,38 s · los pasos y la pinza de Raúl suenan tarde.** Raúl ya está casi quieto en ~15,45, y los pasos suenan en 15,27 / 15,43 / 15,59; la pinza
cae en 15,67, encima de "Les" (15,69), ~20 dB por debajo de la voz: no se oye. Igual en Q3.
Arreglo: en `entraRaul`, pasos en t - 0,14 / 0,02 / 0,18 y pinza en t + 0,27.

**M4 · 19,96 s · silla sin silla.** Es el efecto que más salta de todo el reel (+17 dB sobre lo anterior, -29,8 dBFS en hp400) y en cuadro las sillas ya están vacías y quietas.
Arreglo: adelantarla a 19,55, sobre la cara de Raúl (se oye que se van y el corte lo confirma), 4 dB más baja. De paso llena P5r, que hoy no tiene sonido.

**M5 · 2,81, 5,99 y 14,41 s · la escalada de los "No quedó." no está en el volumen.** Quedan en -12,1 / -12,4 / -11,9 / -13,2 LUFS: la normalización por línea emparejó lo que el
plan pide "más bajito" y "casi un susurro".
Arreglo en `gen.mjs`: f4 de 0 a -1,5 dB; f12 de -1 a -3 dB (siguen de sobra sobre el resto).

**M6 · 49,50-49,83 s · "Media hora." no respira.** Es el remate final: 0,33 s de voz a voz y 0,29 hasta el corte, y arranca "Comentá".
Arreglo: +0,2 s de Fabián sonriendo, sin música.

**Presupuesto (tope del plan 53 s; hoy 52,93):** M2 +0,2 y M6 +0,2. Sacar 0,15 del arranque quieto de Q2 (28,74-29,52), 0,1 de P5r y 0,1 de la mirada al celular antes de "¡Quedó!" (25,63-26,05):
52,98 s. Si no entra, M6 va antes que el +0,2 de M2.

## BAJAS
- **14,41 s · f12 "No quedó."**: el STT oyó "noqueó" (y en la toma d también): la "d" es muy suave. La burbuja lo salva; conviene que una persona la escuche.
- **24,33-24,52 s · el iris se abre sobre "más tarde…"** con el narrador todavía hablando; el texto completo se ve ~0,5 s. Abrirlo 0,1 s después.
- **19,0-19,3 s · la cola del coro se deshilacha:** Walter termina 150 ms antes que Graciela (0,33 s contra 0,48 después de la "q"). Fundir a Graciela y Leandro ~80 ms antes.
- **51,38 s · "Lo que se termina, desaparece de la carta / scalerics.com"** dura 1,55 s mientras Raúl dice otra cosa. Entrarla en DUR - 1,9.
- **50,11 s · el golpe de "CARTA"** cae sobre "-tá" de "Comentá"; en la onda "CARTA" empieza en ~50,26. El STT dio mal el tiempo (0,09 s). Fijar `T.palabra` = r23 + 0,45.
- **50,76 s · chasquido de 10 ms** (-36 dBFS, 28 dB bajo el pico) justo antes del recorte de r23, entre "CARTA" e "y". Empezar el recorte en 1,05 en vez de 1,09 (`1.05:1.18:0.07`).
- **26,07 y 27,98 s · los ding de "¡Quedó!"** quedan ~24 dB debajo de la voz: no se oyen. Pasarlos a las tarjetas (25,73 y 27,74), en lugar del pop.
- **30,09 s · la notificación de la mesa 9 y 42,06 s · el ding del "32"** no sobresalen de lo que ya suena (-0,5 y -0,9 dB en hp400). Correrlos 0,12 s o subirlos 3 dB dentro del techo.
- **28,54-33,20 s · 4,7 s sin voz** (y 39,54-43,44, 3,9 s): los dos huecos más largos, en plena solución. Se sostienen por los cambios en pantalla; no alargarlos.

## Oído contra guion.txt (de `medidas.tsv`, tomas elegidas)
- Coinciden: f2, g3, f4, l5, f6, w7, f8, w9, l11, r13, f16, f17, s18, r19, f20, w21, r23, narrador.
- Sin la primera palabra: w1 ("entrecot"), f10 ("un chorizo"), f22 ("media hora"): en la onda "Un" y "Ah" están. f12 "noqueó" (ver bajas).
- Coro: Graciela "no quedó"; Walter y Leandro "no quedó quedó", se usa solo la primera vez.
