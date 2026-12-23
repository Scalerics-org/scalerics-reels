# taller-la-de-diez · revisión de sonido y ritmo · r1

Medido sobre `renders/taller-la-de-diez-final.mp4` y los stems (los stems calzan con el mp4: 1 ms de corrimiento, 0,02 dB de diferencia).
"hp400" = pasaaltos de 400 Hz, parecido a un parlante de celular; RMS de 30 ms. Nadie escuchó el audio: todo es medición y lectura de cuadros.

## Lo que está bien
- Integrado -14,0 LUFS · pico real -2,7 dBTP · sin clipping (factor de aplanado 0) · LRA 11,3.
- Voz contra resto en tramos de 0,5 s: mínimo 9,0 LU, mediana 25 LU (se piden 6).
- Máximo sin voz: -31,3 LUFS (34,0 s), dentro del techo.
- El audio arranca en el cuadro 0 (-40 dBFS en los primeros 50 ms, con ambiente y música) y la voz a los 0,12 s.
- Pausa del capó: música cortada en 15,34; entre 15,5 y 16,6 queda aire de taller a -42/-49 dBFS, sin mudo digital. Pausa de "¿Será grave?": 0,8 s entre voces, a -35/-42 dBFS.
- Sincronía: los 3 "clinc" con su globo, la llave que cae (visual 17,60 / sonido 17,60-17,63), lector con el haz (26,15), [Cerrar orden] (33,88), aviso (34,0), capó que baja (33,43, cierra 33,49).
- Ningún plano pasa de 3 s sin cambio (el más largo, el cierre, tiene 3,08 s y tres cambios).
- Tramos por debajo de -50 dBFS: solo 50 ms sueltos en 16,20, 24,25 y 52,95.
- "oyó:" (medidas.tsv): coinciden las tomas elegidas, salvo M5 y las observaciones del final.

## ALTAS
**A1 · 8,98-10,44 s · el rótulo de la plata no se llega a leer.** "Este año: 7 llaves de diez / $ 1.400 / 10 h 30 de elevador parado / $ 16.800" son unas 17 palabras y números en 1,46 s (~11 por segundo; cómodo es 3-4). No hay voz que lo diga y es el único lugar donde aparece lo que cuesta el problema.
Arreglo: acortar a dos renglones ("7 llaves: $ 1.400" / "Elevador parado: $ 16.800") y llevar P2r de 1,52 a ~2,6 s, con el segundo renglón entrando a mitad de camino con su tic. Parte 2 + cierre queda en ~51 %.

## MEDIAS
**M1 · 18,04-19,88 s · "Jefe… la de diez." es la línea más fuerte del reel y el plan la pide "bajito".** -11,6 LUFS; "¡Pará, Walter!" (35,95) -11,7; el resto entre -12,5 y -16,2. Viene de casi un silencio y la respuesta "¿Cuál?" queda 4,3 LU abajo (-15,9).
Arreglo: m10 de +1 a -2 dB; m16 de +0,5 a -1,5; o18 (-12,5) -1; o8 (-16,2) +1,5; o11 +1. Objetivo: todas a ±1,5 LU de -14, y m10 en -14,5. m16 además llega a +3,5 dBFS antes del limitador (~7 dB de limitación).

**M2 · 10,66 / 10,94 / 11,26 s · el clinc, del que depende el chiste, está muy pegado al motor.** hp400: -32,4 / -31,7 / -33,0 dBFS, solo +7,1 / +4,9 / +4,2 dB sobre lo que suena justo antes, y ~19 dB bajo las voces. Los picos (-21 dBFS) lo salvan, pero en la calle con un celular se puede perder.
Arreglo: no subir el techo; bajar `auto-entra.wav` 6 dB y la música 6 dB entre 10,6 y 11,6, y pasarle al clinc un pasaaltos de ~800 Hz para que el techo se gaste en el tintineo. Objetivo: ≥ +10 dB en hp400.

**M3 · 20,59-20,86 s · "¿Cuál?" no tiene aire.** Quedan 0,27 s hasta "¿No venían con el auto?", y el plano cambia a los 0,15 s. Es el remate principal.
Arreglo: sostener a Óscar 0,3 s más, sin música (la música entra recién con Walter).

**M4 · 22,31-22,77 s · la mirada a cámara dura 0,46 s y el stinger queda tapado.** El stinger mide -35,9 dBFS en hp400 y a los 0,4 s le entra encima el whoosh del cartel (-29,1).
Arreglo: P3x a 0,75 s y whoosh del cartel -4 dB.

**M5 · 39,65-40,89 s · "Esa es mía, Walter." no se entiende en ninguna de las 4 tomas** ("mi agua", "mi abuelita", "mi abuela", "mi abuelita"). La burbuja lo cubre con la vista, no con el oído.
Arreglo: una toma nueva con otra escritura ("Esa es la mía, Walter.") o con pausa ("Esa… es mía. Walter."), medida una sola vez. Hay margen: 107 s de los 300 de tope. Si cambia el texto, cambiar la burbuja.

**M6 · 41,84-43,54 s · Q4 tiene demasiado texto para 1,7 s.** Título, tres filas con herramienta, persona y matrícula, y un rótulo de 10 palabras: más de 25 palabras; después del cambio 3 → 2 (42,29) quedan 1,25 s. Es una de las pantallas que explican el producto.
Arreglo: Q4 a 2,3 s, o sacar las matrículas de las filas de criquet y torquímetro.

**M7 · 25,2-28,2, 31,4-35,9 y 41,0-44,3 s · las escenas de la solución suenan vacías.** Son 11 s sin voz a -31/-35 LUFS, 17-20 LU por debajo de las voces, con la música casi inaudible; el tramo más largo dura 4,5 s.
Arreglo: subir solo la música 3-4 dB en esos huecos (HUECO_K más bajo desde P2), sin tocar los efectos. Ojo: la mezcla total pasaría de -31 y `medir-sfx.py` lo va a marcar; el techo de 8c es por efecto, así que lo decide el coordinador. No aplicarlo en las dos pausas de comedia ni en P3.

## BAJAS
- **34,0 s · el aviso "Falta devolver"** sobresale solo +3,3 dB en hp400, porque lo pisan el toque y la vibración de 33,86. Correr la vibración a 34,05 o sacarla.
- **41,41 s · "Orden cerrada ✓"**: el ding sobresale +0,5 dB (cola del ding de 41,16) y el texto se ve 0,43 s. Sacar el primer ding y dar 0,25 s más.
- **43,54 s · el motor de la salida** mide -36,2 dBFS en hp400 (pasabajos a 2200). Tiene que oírse un motor parejo para notar que falta el clinc: +3 dB y pasabajos a 3500.
- **10,94 s · el segundo clinc** llega ~45 ms tarde: `fs-clinc-2.wav` tiene el ataque a los 40-50 ms. Arrancarlo con `desde: 0.04`.
- **17,28 s · el contador dice "7"** ~0,3 s antes de que caiga la séptima llave (17,60). Mejor que el 7 entre con el clinc.
- **32,78 s · suena un clinc** con la llave ya quieta sobre la batería. Sacarlo, o que la llave se apoye en ese momento.
- **44,2 s · el auto frena en el portón** sin sonido de freno.
- **24,3-25,1 s · "más tarde…"** se lee entero ~0,5 s. Con 0,2 s más de cartel alcanza.
- **51,35-53,0 s · línea final**: 10 palabras y la web en 1,65 s, mientras Óscar habla. Cumple el plan, pero está justo; la voz termina en 52,90, a 0,1 s del corte.

## Observaciones, sin arreglo pedido
- w19: el STT oye "Buscar no hace ruido" en las dos tomas, por "Óscar… no hace ruido". Conviene que alguien lo escuche.
- 16-maxi-b, 21-oscar-b y 22-oscar-a difieren solo en acentos ("para Walter", "Andá a Walter", "Comenta 10").
