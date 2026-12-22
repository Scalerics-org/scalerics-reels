# dist-un-paquete · revisión de sonido y ritmo · r1 (22-12)

Sobre `renders/dist-un-paquete-final.mp4` (52,67 s, 15 fps), stems, tomas y `medidas.tsv`. Sin STT y sin Chrome. Nadie escuchó el audio: las conclusiones sobre voces salen de mediciones y espectrogramas.

**Resultado: 1 alta, 5 medias, 9 bajas.** La mezcla cumple los números. Lo que falla es el ritmo de lectura de la solución y dos momentos de la comedia.

## Defectos

| gravedad | segundo | qué | arreglo |
|---|---|---|---|
| **ALTA** | 27,7-29,3 y 32,5-34,3 | **La solución no se llega a leer.** Q1i: la respuesta del agente (19 palabras) está 1,57 s en pantalla, y a los 0,85 s le entra encima la voz de Chela con la burbuja "Soy mayor.". Q2i: 4 mensajes (~25 palabras) en 1,8 s; el último ("Va el catálogo. Te llama Nico.") dura 0,60 s. Son 12-14 palabras/s; cómodo es 3-4. | Q1i: "¡Hola! Es por mayor. ¿En qué zona estás?" (8 palabras) y 03 recién 1,2 s después. Q2i: el mensaje de Sergio ya puesto desde el primer cuadro (se vio en la parte 1), "¿Nombre, zona y qué llevás?" y +0,5 s para el último mensaje. |
| **MEDIA** | 17,19-17,8 | **Los nudillos casi no se oyen, y son lo único que anuncia a Chela** (en pantalla sigue el celular). SFX -36,5 LUFS contra -37,0 de la cama: van parejos. Total -34, unos 20 LU bajo la voz. | Subirlos a -31/-32 en el final y bajar la cama 6 dB entre 17,1 y 17,8. |
| **MEDIA** | 17,85-18,7 | **La persiana, el golpe visual de la parte 1, suena a -35,8 LUFS**, a la par de la cama (-36,3). La sincronía está bien. | Subirla a -31/-32, con el golpe de tope a 18,5. |
| **MEDIA** | 22,75-23,27 | **El narrador pisa el remate del remate.** "Moñitas" termina en 22,70; la cara de Rubén con "Vendido hoy: $ 0" dura 0,52 s (el rótulo, 0,44 s) y el narrador entra en 23,19, antes del corte al cartel. | P4r a 0,85-0,9 s y `NAR0` de -0,08 a +0,05. |
| **MEDIA** | 35,35-39,8 | **Plano a dos de 4,45 s casi fijo** (push-in mínimo). Además 12-nico es la voz más apurada del reel: ×1,22, 6,9 sílabas/s. | Usar el recorte previsto en `plan.md`: sacar ", cuatro cantinas" (~0,85 s, ya está en la ficha) y bajar a ×1,12. Contraplano de Rubén o del celular en "Eso. Por mayor." (38,5). |
| **MEDIA** | todo | **52,67 s: pasa el tope duro de 51 s de `plan.md`.** Tramo flojo: 30,5-35,25, 4,7 s sin voz. | Compensar los agregados con: ", cuatro cantinas" (-0,6 neto), Q1s 0,48 s afuera (Chela saliendo) y Q4i 0,5 → 0,35 s. Si no alcanza, que el coordinador decida si acepta ~52 s. |
| baja | 45,4-48,3 | Niveles desparejos en un mismo diálogo: Chela -12,2, Héctor -15,4, Rubén -11,8 LUFS. También 04-ruben -15,1 y 06-nico -15,3 contra Chela -12,6/-13. | h15 +2 dB, n6 y r4 +1,5, r16 y c5b -1. Meta: todas en -13,5 ±1. |
| baja | 25,1-26,7 | Rubén ceba 1,5 s con el termo inclinado y no hay sonido de agua. | Chorrito CC0 bajo, 25,2-26,7. |
| baja | 0,9 y 26,74 | Los dos `sorbo.wav` no corresponden a nada: no se lleva el mate a la boca. A -47 LUFS y bajo la voz tampoco se oyen. | Sacarlos. |
| baja | 47,71 | La música vuelve 0,1 s después de empezar "De nada." y ablanda el remate seco. | Que entre en 48,3, al terminar la línea. |
| baja | 40,65 | La música vuelve a mitad de "Que lo diga otra vez.". | Que entre al terminar (41,8). |
| baja | 18,25-18,6 | Nico sale caminando sin pasos. | 2 pasos a -40. |
| baja | 42,1-43,9 y 48,6-49,45 | Panel: el último renglón ("Sin contestar 0") queda 0,78 s. Rótulo "Súper Héctor repone…": 0,84 s para 7 palabras. | +0,2 s a cada uno si hay lugar. |
| baja | 49,45-52,67 | Cierre de 3,22 s (tope 3,2). | Cola de `DUR` de 0,14 a 0,10. |
| baja | 40,3 | "Que" de 14-c muy cerrado, casi "qui" (ver abajo). | Opcional: empalmar el "Que" de 14-a. |

## Las tres dudas

**1. "Que lo diga otra vez." (40,3): queda 14-c, no hace falta regenerar.**
- La frase está completa: arranca con la explosión de la k, sin ninguna "a" antes. El "aquí" del STT sale de la vocal: F1 ~285 Hz (en 14-a, ~350), entre "e" e "i".
- "Diga" termina en una "a" clara (F1 ~580). En 14-a la "a" se funde con "otra", y por eso el STT oyó "digo". 14-b y 14-d pierden el "Que lo" en el STT.
- Opcional, sin TTS: los primeros ~0,14 s de 14-a pegados a 14-c justo antes de la "l", con fundido de 10 ms.
- Tono: la melodía sube a ~250-290 Hz en "diga" y "vez". Es más enfática que el "bajito" pedido; no es un error.

**2. "Moñitas" (~22,0): la ñ es lo más probable; queda 10-a.**
- Antes de la nasal, F2 sube de ~900 a ~1.950 Hz en 50 ms y F3 baja de ~3.000 a ~2.400: transición hacia el paladar. Con una n común se esperaría que F2 frenara cerca de 1.700.
- El paso a la "i" es gradual. En "canilla", de la misma voz (`ferreteria-encargo` 01-susana-a), la n se suelta de golpe.
- Ante una "i", "ñ" y "n" se parecen mucho: no es una prueba definitiva. La burbuja y el paquete dicen MOÑITAS.
- 10-b no es mejor: suelta la nasal de golpe y agrega "moñitas, claro".

**3. Primera línea de Chela ×1,2 (0 s y 25,2 s): ágil, no apurada; se puede dejar.**
- 6,1 sílabas/s en total y ~6,7 después de "Querido": lado rápido de lo normal. La toma original iba a ~5,8 en ese tramo.
- El espectrograma no muestra ecos ni cortes. Lo recortado era silencio o respiración (-34 dB o menos).
- 01-b no sirve: agrega "un paquete claro". Regenerar no se justifica. Si sobra tiempo, ×1,12 le sienta mejor a los 74 años, pero suma ~0,17 s dos veces.

## Lo que está bien
- **Mezcla:** -14,0 LUFS, pico real -2,0 dBTP (las notas dicen -2,8), sin clipping, LRA 6,0. Voz sobre el resto: mínimo 16,8 LU, mediana 24,3. Sin voz: máximo -32,8 LUFS. Ningún silencio digital (nada bajo -60 dB por 50 ms o más).
- **Tomas:** ningún recorte interno se comió una sílaba; colas y ataques sin clics.
- **"oyó:" contra el guion:** coinciden las elegidas, salvo las dos dudas de arriba.
- **Pausas:** "Nada." 0,66 s con la música cortada; "Que lo diga otra vez." 0,52 s; "De nada." 0,42 s. Nadie habla encima de otro.
- **Sincronía:** los cortes de imagen caen a un cuadro (0,07 s) de los tiempos de `tiempos3d.js`. Las burbujas entran 0,04 s antes de la voz y sus segundas partes caen con la palabra.
- **P1 (0-6,4 s):** es un solo encuadre, pero cambian burbuja, push-in y quien habla cada ~2 s. No lo marco.

Límite: a 15 fps la sincronía se mide con ±0,07 s; repasarla en el render de 30 fps.
