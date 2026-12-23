# ferreteria-cosito · revisión de sonido y ritmo · r1

Medido sobre `renders/ferreteria-cosito-final.mp4` y los stems (calzan con el mp4: 1 ms de corrimiento, 0,04 dB de diferencia).
"hp400" = pasaaltos de 400 Hz, parecido a un parlante de celular. Nadie escuchó el audio: todo es medición, lectura de código y cuadros
(cada 0,2 s en todo el reel; a 15 fps, que es lo que tiene este render, en 21,0-22,4, 29,6-31,2 y 33,6-34,2).

## Lo que está bien
- Integrado -13,9 LUFS · pico real -3,1 dBTP · sin clipping (factor de aplanado 0) · LRA 3,9.
- Voz contra resto en tramos de 0,5 s: mínimo 6,1 LU, mediana 26,1 (se piden 6). El mínimo es una cola de voz, no una palabra tapada.
- Máximo sin voz: -31,2 LUFS (27,5 s), dentro del techo.
- Pausa del aro: la música corta en 12,49; 0,94 s entre el segundo rebote y Susana, con aire de local a -45/-54 dBFS. Aro: golpe en 12,47 y rebote en 12,73, clavados con la imagen.
- Pausa del precio: 0,78 s entre voces, sin música ni goteo, a -45/-54 dBFS. No hay mudo digital.
- Goteo de Q3: la gota toca la pileta a los 0,20 s de cada ciclo y suena a los 0,25. Bien.
- Las burbujas entran 0,04 s antes de su voz, salvo M4. La tarjeta: "Comentá" entra con la voz y COSITO salta en 49,30, donde lo dice.
- Recortes internos de 14, 16, 20, 22 y 24: todos caen en silencio (de -41 dBFS para abajo), no comen palabras.
- "oyó:" (medidas.tsv) coincide con el guion, salvo lo de Observaciones. Las cuatro dormidas son balbuceo a propósito.
- Ningún plano pasa de 3 s sin que cambie algo (P2g 3,6 s y Q3p 6,1 s cambian de burbuja y de gesto).

## ALTAS
**A1 · 16,57-18,97 s · la libreta y la plata no se llegan a leer.** En 2,4 s, sin voz que lo diga, hay chip, título, cinco renglones y dos
rótulos: unas 35 palabras y números. Los cinco renglones entran en 0,5 s; "5 clientes que se fueron: $ 3.060" dura 0,80 s y lo reemplaza
"18 mañanas así en el año: $ 55.080", que dura 1,05 s. Es el único lugar donde aparece lo que cuesta el problema.
Arreglo: que el segundo rótulo se SUME debajo del primero en vez de reemplazarlo (el primero pasa a verse 1,85 s), bajar la libreta a tres
renglones ("El cosito del coso", "El caño que hace así", "Eso que gotea") con "… y 2 más", para que siga cerrando con los 5 clientes, y
llevar P4 de 2,4 a ~2,9 s.

## MEDIAS
**M1 · 43,82 s · "¿Y me hace precio?" termina cortada.** La toma `21-dentista-a` viene truncada de origen: el archivo se acaba con la voz a
-10/-14 dBFS, sin cola (las demás terminan entre -35 y -60). La última "o" se corta en seco justo antes de la pausa del remate, donde más se nota.
Arreglo: usar `21-dentista-b` (el STT oyó lo mismo; cola limpia hasta -62), con atempo ~1,1 y recortando la cola. Suma ~0,2 s. No hace falta STT.

**M2 · 33,86 s · la gaveta que se cierra suena 0,9 s tarde y en otro plano.** `bsb-cajon-cierra.wav` tiene el golpe a los 940 ms: se ve cerrar
entre 33,82 y 34,04, y el golpe cae en 34,80, encima de "Y ese otro, para mi nieto". En la imagen el cierre queda mudo.
Arreglo: `desde: 0.88` y arrancar en `T.apoya + 0.24`, para que el golpe caiga en ~34,02. Revisar que no pise el whoosh del corte (34,04).

**M3 · 21,58-22,33 s · el remate del mate está apretado y las gotas chocan con el stinger.** `gota.wav` tiene el ataque a los 250 ms: las tres
gotas suenan en 21,95, 22,08 y 22,21, y el stinger entra en 21,94. En hp400 queda todo a -32/-36 dBFS, mezclado, y a los 0,35 s entra el whoosh del cartel.
La mirada a cámara, ya con la mancha en el baberito, dura ~0,35 s.
Arreglo: gotas con `desde: 0.22`, para que suenen en 21,75-22,00; stinger en 22,15, y P4m de 1,25 a ~1,6 s.

**M4 · 28,32-28,95 s · la burbuja de "¿Cuál de estos cositos?" llega 0,63 s tarde.** La voz arranca sobre el buscador sin burbuja; aparece
recién con el corte y se ve 0,7 s, mientras además gira la tablet. Sin sonido la pregunta se pierde.
Arreglo: mostrarla ya sobre el buscador, arriba, como se hizo con "Gaveta 115." en la ficha (`voff("n15", T.n15, 250)`).

**M5 · 16,38-16,57 s · "Ahí hago pie." no tiene aire.** Es el remate principal y a los 0,19 s de la última sílaba ya corta a la libreta.
Arreglo: sostener a Susana 0,3 s más, sin música (T.p4 = fin(s12) + 0,45).

**M6 · 48,23-48,71 s · el guiño no respira.** Desde el final de "Justo eso no se le entendió." quedan 0,48 s; el ojo se ve cerrado ~0,2 s
y el corte al cierre llega enseguida. Tampoco hay aire entre el murmullo y la respuesta (0,16 s).
Arreglo: 0,3 s antes de "Justo eso…" (hoy 0,16) y guiño + sostén de 0,42 a 0,6 s.

**Tiempo.** Los arreglos suman ~1,9 s y el plan pone tope en 52 s (hoy 52,03). De ahí se puede sacar: ~0,3 s en P2g (06 de atempo 1,2 a 1,25
y pausas), 0,25 s en Q1s (los 0,3 s de silencio que quedan entre "Ese" y "coso") y 0,2 s en la pausa interna de "Ya que está…". Queda en ~53 s:
lo decide el coordinador. Si hay que elegir: A1, M1, M5, y M2 y M4, que son gratis.

## BAJAS
- **30,91 s · el toque de "¡Ese coso!"** suena 0,86 s después de que se elige la tarjeta (código: 30,05) y con Susana quieta. Como toque que abre la ficha funciona; si no, correrlo a "coso" (~30,35).
- **4,13-4,77 s · el celular que vibra** mide -40 dBFS en hp400, solo ~8-10 dB sobre el aire, y es lo que arranca la llamada. Pasabajos del torno a 1800 en ese tramo, o sumarle un tono corto (`k-tono.wav`).
- **44,6-46,4 s · "Ñaj ñoj ñajñaj."** pierde ~5 dB frente a las otras voces en hp400 (-22,6 contra -14/-19). Realce de +3 dB en 1,5-3 kHz.
- **Niveles entre voces:** momentánea máxima de -10,2 ("¡Ah! ¡El flotador!") a -13,4 ("¿Joa?"). n10 -1,5 dB; g5, d20 y n6 +1. "¿Qué coso?" (n2) llega a +2,3 dBFS antes del limitador: -1 dB.
- **28,95-29,4 s · la tablet que gira** y **35,33 s · el aro al hombro** no tienen sonido. Un roce corto y un `k-plastico.wav` bajo.
- **29,7-31,0 s · la burbuja "¡Ese coso!"** muestra las dos palabras desde el principio, y "coso" suena recién ~0,65 s después. Se soluciona acortando el silencio.
- **50,38-52,03 s · línea final:** ocho palabras y la web en 1,65 s, mientras Gustavo habla. Cumple el plan, pero justo.
- **51,96-52,03 s · la voz termina a 0,07 s del corte.** Con 0,15 s más no se siente cortada. El cierre dura 3,32 s, al límite de 3,3: compensar con las pausas internas de g24.

## Observaciones, sin arreglo pedido
- **08 "¿El qué?":** el STT oye "Y qué", "Viki" o nada en las cuatro tomas. Hay dos golpes de voz claros a buen nivel y la burbuja lo cubre. Conviene que alguien la escuche.
- **02 "¿Qué coso?":** la elegida se oye "Qué cosa"; las otras tres, solo "coso".
- **10:** el STT no pone el "¡Ah!", pero está: ~0,55 s de vocal sostenida antes de "El flotador".
- **11:** el STT no oye "Es"; el recorte no lo comió (antes del corte la toma está en -60/-74 dBFS). Si está, es cortito.
- No se puede asegurar por medición que las cuatro dormidas suenen graciosas.
- Render de revisión a 15 fps: la sincronía fina de los golpes se vuelve a mirar en el de 30.
