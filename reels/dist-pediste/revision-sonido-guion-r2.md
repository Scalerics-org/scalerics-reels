# dist-pediste · revisión de SONIDO Y RITMO + GUION Y DATOS · ronda 2

Sobre `renders/r2/dist-pediste-final.mp4` (46,9 s, 1080x1920, 30 fps). Revisor independiente; no se tocó nada del reel.
Herramientas: ffmpeg (ebur128 con true peak, astats, silencedetect), `medir.py`, `medir-sfx.py`, envolvente por tramos de
0,1 s de `stem-voz.wav`, `stem-resto.wav`, `mezcla.wav` y el audio del mp4, cuadros cada 0,5 s de todo el reel y tiras
cada 0,1-0,25 s en 16,8-17,7 y 36,5-39,0, y el STT del repo (`herramientas/tiempos.mjs`) sobre las 17 voces finales de
`assets/voice/` (ya con su atempo). Sin Chrome ni hyperframes.

Los stems corresponden al render: la envolvente del audio del mp4 correlaciona 0,99997 con `mezcla.wav` y 0,994 con
`stem-voz.wav`, y los tres duran 46,9 s.

## Veredicto

**Sonido: APROBADO** (todas las medidas cumplen, ningún defecto ALTA ni MEDIA de mezcla).
**Guion, datos y ritmo: PASA CON CORRECCIONES. Ninguna ALTA; 3 MEDIA** (un plano quieto de 6 a 8 s justo en el remate
del remate, las tres órdenes que no se llegan a leer, y la solución en 43 % del reel contra "la mitad o más").
Lo marcado como ALTA y MEDIA en `revision-sonido-r1.md` y `revision-guion-r1.md` quedó resuelto, salvo un BAJA (r1
sonido 10, ver B4).

## Medidas (cumplen)

| | medido | meta |
|---|---|---|
| Integrado final | **-14,0 LUFS** | -14 ± 0,5 |
| True peak | **-1,9 dBTP** (astats: pico -2,3 dBFS, flat factor 0, 2 muestras en el pico) | ≤ -1,5, sin clipping |
| LRA | 4,3 LU | |
| Voz sobre música + SFX (tramos de 0,5 s, ventanas pareadas) | mínimo **+7,3 LU** (27,0 s, arranque suave de "¿Doscientos?"), el siguiente +12,6 (10,5 s); mediana +24,1 | ≥ 6 LU |
| Máximo en tramos sin voz (`medir-sfx.py` sobre el mp4) | **-32,3 LUFS** (35,5 s, panel Q3) | techo -31 |
| Cierre | 43,93-46,9 = **2,97 s**; la tarjeta arranca sobre "Comentá" | ≤ ~3 s |

Nivel por línea en el mp4 (RMS): todas entre -14,5 y -18,0 dB. "No." -14,6 y "Es un equipo." -16,7 (en r1 era la
línea más baja: resuelto); "No hay." -16,6; "Hay." -18,0 (la más baja, se entiende con la burbuja).

Pausas medidas en el stem de voz:
- Triángulo, después de "Pensé que pedía Darío.": 9,25-10,80 = **1,55 s** (picado 9,32-10,64 = 1,32 s). Bien.
- Antes de "Quince empleados.": 13,33-13,97 = **0,64 s**. Bien.
- Antes de "No.": 20,80-21,44 = **0,64 s**. Bien.
- Entre "No." y "Es un equipo.": 21,7-22,55 = **~0,85 s** (NOTAS dice 0,45; la envolvente de r10 tiene 0,93 s casi mudos,
  con respiración a -42/-53 dB). Ver M1.
- Entre "Quince empleados." y "Y el stock lo lleva Héctor.": ~0,2-0,27 s. Corta pero aceptable (B6).

"Oyó:" de las 17 voces finales (STT del repo, con el guion como pista) contra guion y burbuja en pantalla: coinciden
todas. r2 "Darío cárgale 20" · h7 "Rubén el papel se te acaba todo(s) los primeros lunes" · r8 "15 empleados y el stock
lo lleva a Héctor" (unión de vocales) · p9 "Rubén 3 pedidos iguales es un error" · r10 "no es un equipo" · r14 "pidió
este yo dije que sí" · d5 y d13 "pensé que pedía vos" (la s se une con "vos") · n6 "pedí a Darío" (igual al oído) · r17
"comentar reponer…" (aguda, correcto) · d15 "hay" · d3 "no hay" · r11 "doscientos Dale" · n1, r4, n12, r16 exactas.
Las burbujas del video dicen lo mismo que `partes/*.txt`.

## Correcciones de r1: verificadas

Sonido r1: 1 duración 46,9 s ✓ · 2 aire en "No. Es un equipo." ✓ (ahora sobra un poco, M1) · 3 nivel de r10, d3, d15 ✓ ·
4 rollo de P1 más arriba ✓ nominal (ver B1) · 5 Q4b con el rollo en primer plano en el frenazo ✓ · 6 sin marcha atrás,
ring + vibra antes de la papelera y "Papelera · llamando…" en pantalla (17,5-18,0) ✓ · 7 P1 con inserto del celular
(1,27-2,12), Q4 partido en tres planos, P4r con corte en 15,22 ✓ · 8 cierre 2,97 s ✓ · 9 02-ruben nueva (toma c) ✓ ·
10 Rubén pisa a Nico: **no resuelto** (B4) · 11 limitador 0,75, TP -1,9 ✓.
Guion r1: 1 Héctor ahora dice el patrón ("todos los primeros lunes") y el remate cierra ✓ · 2 portada.png y
fondo-limpio.png existen, `t` 10,3 (triángulo) ✓ · 3 rótulo "PAPEL HIGIÉNICO · 0" desde el cuadro 0 ✓ · 4 orden
invertido (órdenes → llamada → "Cinco días después" → montaña) ✓ · 6 rótulo de $ 630.000 1,42 s y triángulo 1,32 s ✓ ·
7 Q4 arranca en "Darío, cargale veinte." ✓ · 8 Q2f con el celular grande y legible ✓ · 9 calendario MAYO 27 (miércoles
27/05/2026 → lunes 1/06/2026, correcto) ✓ · 10 "Un sistema que avisa antes de que se acabe" ✓.

## Defectos

### ALTA
Ninguno.

### MEDIA

**M1 · 15,22-23,60 · Ocho segundos con el mismo plano medio de Rubén de frente, y 6,06 s sin un solo corte
(P5r, 17,54-23,60).** P4c (15,22-17,54) y P5r tienen casi el mismo encuadre (Rubén de frente con el mate; en P5r
suma el celular), así que de "Y el stock lo lleva Héctor." hasta la montaña el cuadro no cambia: solo entran y salen
burbujas. Es el tramo más largo sin cambio del reel (la vara es 3 s) y cae justo en el remate del remate. Dentro hay
además 0,62 s mudos antes de la voz de la papelera (17,54-18,16) y ~0,85 s entre "No." y "Es un equipo." con la burbuja
"No." sola (21,5-22,5): con el plano quieto, se siente lento más que con timing.
Sugerencia: partir P5r con un corte motivado. Lo que mejor rinde es un inserto de las tres órdenes a pantalla (o de Nico
y Darío mirando) sobre "tres pedidos iguales" (18,7-20,0), que resuelve también M2, y volver a un primer plano más
cerrado de Rubén para "No." con push-in. Y bajar el silencio interno de r10 a ~0,5 s (`acorta r10 0 0.5`) y el
pre-roll del ring a ~0,3 s. Ahorra ~0,6 s que ayudan a M3.

**M2 · 16,92-17,54 · Las tres órdenes "200 fardos de papel · Enviado" duran 0,6 s y la de Darío ~0,25 s.** Entran
escalonadas (Rubén 16,9, Nico 17,1, Darío 17,3) y desaparecen en 17,54 con el corte al celular; además comparten cuadro
con la burbuja "Quince empleados. Y el stock lo lleva Héctor." que sigue arriba (la voz terminó en 16,8). Es la premisa
de "No. Es un equipo." y de los $ 630.000 ("del susto piden los tres", como dice `descripcion.txt`): sin sonido, o a
velocidad normal, no se llega a leer que cada uno pidió por su lado; queda solo la burbuja de la papelera.
Sugerencia: las tres órdenes juntas ≥ 1,2 s en pantalla, sin la burbuja anterior encima; lo más barato es dejarlas
durante la llamada (17,54-20,7) como inserto fijo debajo del celular, o el inserto de M1.

**M3 · 0-46,9 · La solución ocupa 43 % del reel (47 % contando el cartel); la regla pide "la mitad del reel o más".**
Parte 1 0-25,10 (25,1 s) · cartel 25,10-26,72 · parte 2 + cierre 26,72-46,90 (20,18 s). En r1 era 49 % / 53 %: las
correcciones alargaron la parte 1 en 2,3 s (línea nueva de Héctor, triángulo, pausas, rótulo de la plata) y acortaron la
parte 2 en 3,6 s (Q4 sin la línea de Nico, Q3 1,5 s). Además 46,9 s está por encima del "~45 s con diálogos".
Sugerencia: recortar la parte 1, no alargar la 2: lo de M1 (~0,6 s), el silencio interno de r2 "Darío, [0,5 s] cargale
veinte." (3,28-3,79; bajarlo a 0,25 s ahorra 0,25 s en P1 y otros 0,25 s en Q4) y el tramo 2,12-2,67 después del
inserto del celular (~0,2 s). Con ~1,2 s menos queda en ~45,7 s y 44 % / 48 %. Llegar al 50 % exigiría sacar un beat
entero de la parte 1 (p. ej. el plano P4c o la línea de Nico del cuadro 0); lo decide el coordinador. No lo considero
bloqueante por sí solo porque el aviso, la orden aprobada, el panel y el resumen de la semana se ven enteros y se
entienden sin sonido.

### BAJA

**B1 · 0,0-4,91 y 37,82-38,82 · El rollo que rueda y sus dos frenazos siguen sin destacarse.** El stem de música + SFX
es prácticamente plano (-37 a -42 dB RMS por tramos de 0,1 s en 0-5,2 s y 37,6-39,2 s): el frenazo de 4,91 sube ~1 dB
sobre la cama y cae encima de "No hay." (la voz arranca en 4,81); el de 38,82 sube ~2 dB en el hueco antes de "Hay.".
Cumple el techo, pero como acción visible casi no suena. Sugerencia: agachar la cama 0,3 s alrededor de cada frenazo y
poner el de P1 en 4,70, antes de la voz.

**B2 · 36,59-38,63 · Camión de la papelera en el audio (`bsb-camion`, techo -46) sin camión visible** en el plano
general de Q4 (en las tiras cada 0,25 s no se lo ve irse por el muelle). Es inaudible en la práctica; o se ve el camión
o se saca. En ese mismo plano el rack lleno apenas asoma en el borde izquierdo: el contraste con el cuadro 0 lo cargan
la burbuja "Hay." y el "Pedido ✓". Sugerencia de guion: repetir en Q4 el rótulo del cuadro 0 en verde ("PAPEL HIGIÉNICO
· 215") para que el callback se lea sin sonido.

**B3 · 46,80-46,90 · El reel termina 0,1 s después de la última sílaba de "distribuidora".** La voz acaba en 46,80 y
el video en 46,90: corte seco, y en el loop de Instagram se pega con "Jefe…". Sugerencia: 0,25-0,3 s de cola (el
cierre queda en ~3,2 s) o r17 0,1 s antes.

**B4 · 2,59-2,67 · Rubén sigue pisando a Nico** (r1 sonido 10, no corregido): quedan 0,08 s entre "…de papel." y
"Darío,". Sugerencia: `T.r2` +0,15 s.

**B5 · 35,44-36,59 · Panel "A reponer": el aceite dice "4 días" de demora y "En camino · viernes".** Aprobado un
miércoles, 4 días da domingo (el papel usa días corridos: miércoles + 5 = lunes). Texto chico y 1,1 s en pantalla, pero
es incoherente con el propio panel. Sugerencia: "2 días" en la fila del aceite (y en `fuentes.md`), o "domingo".

**B6 · 15,1-15,3 · "Quince empleados." / "Y el stock lo lleva Héctor." con 0,2-0,27 s entre las dos frases.** El
corte de plano en 15,22 hace de pausa; si se regenera algo, 0,4 s le darían más golpe a "Héctor".

**B7 · 25,10 → 26,72 · El cartel dice "Un sistema más tarde…" y el chip siguiente "Miércoles, 9:00 · Cinco días
antes".** "Más tarde" seguido de "antes" choca un instante; se entiende como la misma semana contada con el sistema.
Si se quiere limpiar: chip "Miércoles, 9:00 · Con el sistema".

**B8 · 21,4-23,3 · Lectura literal del remate del remate.** La papelera pregunta "¿Es un error?" y Rubén contesta
"No.", o sea que confirma los tres pedidos y los 600 fardos llegan porque él dijo que no era un error. Como chiste seco
funciona (y fue el arreglo pedido en r1), pero el que lo mira con lupa puede pensar "le avisaron y los aceptó". No pide
cambio; anotado para que el coordinador lo decida.

**B9 · Documentación desactualizada (no afecta el video).** El encabezado de `guion.txt` conserva los tiempos estimados
de r1, el montaje P3 que ya no existe, "17 tomas (01 y 02 se oyen dos veces)" (ahora solo 02) y "92 palabras"; NOTAS dice
0,45 s entre "No." y "Es un equipo." (son ~0,85 s) y n1 ×1,22 (procesar.sh usa 1,28; la papelera va a ×1,3, la más
acelerada: conviene escucharla). `partes/rec/medidas.tsv` no tiene las filas de 02-ruben-c/d/e (están en
`partes/tmp/voces-r2.log`: c "Darío cárgale 20"). En `fuentes.md`, parte 1 pierde 240 fardos en 5 días con una venta
de 200 por semana y el lunes hay ≈ 215 para "14 de 14": no se ve en pantalla (240 no aparece), no hace falta tocar el
video.

## Guion y datos: lo que cumple

- **Rubro en el primer segundo:** "DISTRIBUIDORAS" grande en el cuadro 0, con chip "Lunes 1, 8:00 · Primera semana del
  mes", el rótulo "PAPEL HIGIÉNICO · 0" y el rollo rodando: el dolor ya está en curso.
- **Dolor con plata, números coherentes en pantalla:** Héctor pide 20 fardos (burbuja, inserto del celular "20 fardos"
  y "Pedido ✓ · Súper Héctor · 20 fardos · al camión" en 39,7). "La papelera tarda 5 días · 14 pedidos sin papel ·
  $ 312.000 · a otra distribuidora" (10,6-13,4) ↔ "14 de 14 · Sin stock 0 · Pedidos dobles 0 · $ 312.000 que se quedaron
  en casa" (41,3-42,9). 3 × 200 = "600 fardos · $ 630.000 parados" y "200 fardos · $ 210.000" (mismo costo, $ 1.050).
  "Quedan 160 · Venta semanal 200 · Demora 5 días · Llega: lunes 7:00" ↔ "Llega el lunes 7:00" (Q2f) ↔ "Lunes 1, 8:00"
  (Q4). Miércoles 27 de mayo + 5 días = lunes 1 de junio de 2026 ✓. "Todos los primeros lunes" ↔ "Lunes 1" ✓.
- **`descripcion.txt` coincide:** "La papelera tarda cinco días, los pedidos se van a otro, y del susto piden los tres."
  Primera línea "Comentá REPONER y te mando cómo funciona para tu distribuidora." ✓ · línea "Agendá una videollamada
  gratis en scalerics.com (link en el perfil)" antes de los hashtags ✓ · 6 hashtags ✓ · "Hacemos" en plural, voseo
  ("vendés", "aprobás") ✓.
- **Cierre:** "Comentá REPONER" en la voz (43,99), en la tarjeta (recuadro verde, desde 44,2) y en la descripción ✓;
  línea chica "Un sistema que avisa antes de que se acabe · scalerics.com" 1,45 s ✓.
- **Sin** "bot", "chatbot" ni "agente"; sin rayas largas en `descripcion.txt`, burbujas ni rótulos; sin emojis; sin
  marcas reales ("Súper Héctor", "Papelera", "PAPEL HIG. · 48"); sin estadísticas (todo es del caso, `fuentes.md` lo
  dice); el cartel no nombra a Scalerics.
- **Tono:** el picante va contra la situación. Darío y Nico actúan de buena fe, Rubén está en la ronda de culpas y "Es un
  equipo" lo incluye; Héctor de buena onda. No hay burla al que mira.
- **Promesa:** avisa en el punto de pedido, arma la orden, el dueño aprueba con un toque y le llega al proveedor; panel
  de lo que está por pedirse y en camino. Todo dentro de "sistemas a medida". "Pidió este. Yo dije que sí." deja claro
  que no compra solo.
- **¿El remate pega, se lo mandaría un dueño a otro?** Sí. "Pensé que pedías vos." / "Pensé que pedía Darío." con el
  triángulo es reconocible para cualquiera con empleados; "Y el stock lo lleva Héctor." ahora cierra de lógica, y "No. Es
  un equipo." con la montaña de 600 fardos es el cuadro que se comparte. El callback de la parte 2 ("Pensé que pedías
  vos." → "Pidió este.", "Darío, cargale veinte." → "Hay.", "Quince empleados. Y nadie se tiene que acordar.") contesta
  cada golpe de la parte 1.
