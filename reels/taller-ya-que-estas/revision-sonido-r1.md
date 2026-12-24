# taller-ya-que-estas · revisión de sonido y ritmo · r1

Medido sobre `renders/taller-ya-que-estas-final.mp4` y los stems (calzan con el mp4: 0 ms de corrimiento, 0,1 dB de diferencia).
"hp400" = pasaaltos de 400 Hz, parecido a un parlante de celular. Nadie escuchó el audio: todo es medición, lectura de código y cuadros
(cada 0,33 s en todo el reel; a 15 fps, lo que tiene este render, en 9,3-10,6, 22,4-23,7, 45,3-47,3 y 48,3-49,7). No se corrió STT.

## Lo que está bien
- Integrado -14 LUFS · pico -3,1 dBFS · sin clipping (factor de aplanado 0).
- Voz contra resto en tramos de 0,5 s: mínimo 17,7 LU (14,7 con el criterio viejo), mediana 24,8. Se piden 6.
- Máximo sin voz: -30,6 LUFS en 29,5 s, 0,4 sobre el techo de -31. Todo lo demás, por debajo.
- Pausa del bidón: 1,00 s entre voces (19,98-20,98), sin música, con aire a -42/-47 dBFS. No hay mudo digital.
- Pausa antes de "Pagame.": 0,86 s entre voces (45,38-46,24), sin música; Walter frena y se da vuelta en 45,70-46,06. El plan pide 0,7.
- Las burbujas entran 0,04 s antes de su voz y la segunda mitad cae con su palabra. En el cierre, "Comentá" entra con la voz y SUMA salta en 50,34, donde lo dice.
- Recortes internos de 11, 13, 21 y 24: caen en silencio (de -45 dBFS para abajo), no comen palabras. El de la 23 no (M1).
- Ninguna toma elegida viene truncada de origen, salvo la cola de la 15-b (ver BAJAS).
- Ningún plano pasa de 3 s sin que cambie algo (P1 dura 4,17 s, con burbuja, giro y push-in).
- Solución + cierre: 26,92 s de 53 = 50,8 %. Cierre: 3,22 s.

## ALTAS
Ninguna.

## MEDIAS
**M1 · 46,94 s · "Y sí." arranca cortada.** `procesar.sh` recorta la 23-d desde 0,2 s (`atrim=0.2`), pero la "Y" va de 0,02 a 0,28 s: se come
unos 180 de sus 260 ms y entra de golpe a -22 dBFS, sin fundido. Es la respuesta al remate final.
Arreglo: `atrim=0` (o 0,02 con fundido de entrada de 10 ms) y correr el final y el fundido de salida para que la frase termine en el mismo punto. Suma ~0,2 s. Sin STT.

**M2 · 8,58 s (el peor), y 0,12 · 31,62 · 46,24 s · chasquido al empezar la voz.** Hay UNA muestra en cero metida en plena vocal, a los 30 ms de cada toma de
`partes/rec/`. La mete `silenceremove` con `start_silence=0.03` en `medir-tomas.sh`: en `partes/tomas/` no está. En 8,58 el salto es de 0,16 (-16 dBFS) en
"Ya que estás…"; también están w1, w16, o22 y w7.
Arreglo: en `procesar.sh`, interpolar esa muestra con sus vecinas (o recortar desde `partes/tomas/` con `atrim`). Es el mismo audio: no hay que volver a medir.
Conviene corregir `medir-tomas.sh` también en el molde que se copia.

**M3 · 10,89-12,58 y 35,80-37,49 s · detrás del vidrio Walter no suena tapado.** Es la línea más fuerte de Walter en la parte 1 (-11,0 LUFS; las
otras, -11,8 a -13,6), aunque el plan pide -3 dB. El pasabajos de 520 Hz es suave: entre 600 y 1.000 Hz tiene 4 a 8 dB MÁS que la 02 y la 04, y entre 1 y 2 kHz
solo 7-8 dB menos. Es probable que se entienda "ya que estás… la ventanilla", y entonces "¿Qué dice?" pierde la gracia. Además pisa 0,37 s a Maxi.
Arreglo: dos pasabajos en cadena a ~420 Hz, -4 dB, y bajarla otros 6 dB desde que habla Maxi (12,21 y 37,04).

**M4 · 7,54-8,48 s · la bocina casi no suena y la burbuja no llega a leerse.** El bocinazo queda en -31/-34 dBFS, igual que la música; en hp400 asoma ~120 ms, y el
pop del contador (7,94) sale más fuerte que él. La burbuja muda "Ya que estás… la bocina." son 5 palabras en 0,84 s, sin voz que ayude, junto con el × 3.
Arreglo: dos toques cortos (o `vel` 1,2, para que llene los 0,42 s que tiembla el auto), la música abajo durante el bocinazo, el pop a -44 y P2b de 0,94 a ~1,2 s.
En 33,54 pasa lo mismo con el sonido.

**M5 · 46,81-46,94 s · "Pagame." no tiene aire.** Es el remate final: a los 0,09 s de la última sílaba corta a Walter, que contesta a los 0,13 s.
Arreglo: sostener a Óscar 0,3 s más, todavía sin música (`T.q5w = fin(o22) + 0.35`).

**M6 · 22,72-23,60 s · "Cobrado: $ 0" dura 0,88 s.** Es el remate de la parte 1. Óscar termina de girar a cámara recién en ~22,96: la mirada con el rótulo queda en ~0,6 s.
Arreglo: P3x de 0,9 a ~1,2 s.

**M7 · 29,02-30,88 s · la orden que suma va apurada.** Es la primera vez que se ve el producto, sin voz: unas 20 palabras y números en 1,86 s. El total queda quieto en
29,96 y hay 0,92 s para leer la fila, el total y el rótulo.
Arreglo: 0,4 s más después de que asienta el total (Q1t a ~2,25 s).

**M8 · 37,88 s · "Que dale." conviene cambiarla.** De la 18-d (la elegida) el STT oyó "Qué vale", y no se ve separación entre "Que" y "dale". De la 18-c oyó "Dale", y la toma tiene
dos golpes de voz separados: un "Que" corto y "dale" claro.
Arreglo: usar `18-oscar-c`, que ya está medida. Si no convence, regenerar.

**M9 · 13,05 s · "Que ya que estoy.": falta el "Que".** El STT no lo oyó en ninguna de las dos tomas. En la elegida (09-b) los primeros 0,16 s están a -30 dBFS, ~15 dB por debajo de "estoy".
Sin el "Que" no se entiende que Óscar está traduciendo.
Arreglo: regenerar la 09 (dos tomas) con "Que" marcado. Mientras tanto, subir 6 dB esos 0,16 s.

**Tiempo.** Los arreglos suman ~1,5 s (0,6 en la parte 1 y 0,9 en la 2): 54,5 s, con la solución en 51 %. Se puede recuperar: ~0,35 s de la risita de la 23 (47,3-47,8), 0,1 s del hueco
"ya que / estás" de la 21, 0,15 s de la pausa de Q5e y 0,2 s de la pausa del bidón (sin bajar de 0,8). Queda en ~53,7 s.

## BAJAS
- **28,94-35,01 s · 6 s con una sola palabra ("Dale.")** en plena solución: el programa cae a -31/-33 LUFS, contra -11/-14 de las voces. Es lo que da el techo y se sigue por la
  pantalla, pero en el celular es un pozo. Opción para el coordinador: una línea corta de Maxi sobre la fila ("Quince minutos, cuatrocientos."). Pide toma nueva.
- **9,44 y 34,58 s · el crac llega tarde:** `k-metal-click.wav` tiene el primer golpe a los 100 ms y el más fuerte a los 270; Walter ya desapareció a los 200. Usar `desde: 0.09`.
- **29,56-29,84 s · los cinco tics del total** tienen picos de 0,30 (-10 dBFS) de menos de 5 ms y son el tramo que pasa el techo. Bajarlos 3-4 dB.
- **38,20-38,82 s · "+ Ventanilla · $ 2.000 / Total $ 12.100"** se ve 0,62 s. La orden de Q4 lo repite enseguida.
- **48,84-49,78 s · "Sin cobrar: $ 0"** se ve 0,94 s, con la voz de Walter terminando encima (48,96). Alcanza, justo; en el cierre queda medio tapado por la tarjeta.
- **13,84-13,97 s · "Que ya que estoy."** tiene 0,13 s de aire antes del corte. Con 0,15 s más, el chiste respira.
- **44,7-45,0 s · "ya que / estás":** 0,13 s de hueco dentro de la frase que imita a Walter.
- **28,94 s · "Sumala, Maxi."** (15-b): la cola termina a -39 y el corte llega a los 0,08 s. La 15-a cierra más limpia, si hiciera falta.
- **21,6 s · "¿Entonces…"** llega a +4,7 dBFS antes del limitador, y 11 a +3,0: ahí el limitador come 6-8 dB. Bajar 13 y 11 ~1,5 dB.
- **32,58-33,4 s · limpiaparabrisas de Q3a:** el brazo barre cada 0,38 s y el sonido va cada 0,30.
- **51,35-53,0 s · línea final:** ocho palabras y la web en 1,65 s, mientras Óscar habla. Cumple el plan, justo.
- **52,93-53,0 s · la voz termina a 0,07 s del final.** Con 0,15 s más no se siente cortada; el cierre quedaría en ~3,3 s.

## Toma por toma (lo oído en medidas.tsv contra el guion)
| línea | toma | oyó | veredicto |
|---|---|---|---|
| 01 | b | el aceite Óscar nada más | bien (chasquido, M2) |
| 02 | a | ya que estás la luz de atrás | bien |
| 03 | a | pavada | falta "Una" en las dos tomas; se ve un golpe claro de 0,13 s antes. Escuchar |
| 04 | a | ya que estás el limpiaparabrisas | bien |
| 05 | arranque de 04-b | ya que estás… | bien (chasquido, M2) |
| 06 | c | el asiento | bien |
| 07 | a | ya que está la ventanilla | bien; taparla más (M3) |
| 08 | b | qué dice | bien |
| **09** | b | ya que estoy | **regenerar** (M9) |
| 10 | b | cuánto es | bien |
| 11 | b | el aceite welter lotro pavadas | bien |
| 12 | a | jefe el aceite No lo hicimos | bien |
| 13 | c | Entonces no te debo nada | falta "Ah."; hay 0,25 s de vocal a buen nivel antes de la pausa |
| 14 | a | una orden al día más tarde | bien |
| 15 | b | sumala Maxi | bien |
| 16 · 17 | b · a | Dale · Dale | bien (chasquido en la 16, M2) |
| **18** | d | Qué vale | **cambiar por la c** (M8) |
| 19 | b | jefe el aceite lo hicimos primero | bien |
| 20 | b | bárbaro Óscar nos vemos | falta "Quedó" (en la a lo oye, pero pierde "Óscar"). Hay voz clara desde el arranque. Escuchar |
| 21 | b | Walter ya que estás | bien |
| 22 | d | pagame | bien, es la única que oye con ese acento (chasquido, M2) |
| 23 | d | Y si ya que estoy ya que estoy | bien; el recorte se come la "Y" (M1) |
| 24 | b | Comenta suma y te mando… | bien; el STT escribe "Comenta" en la mayoría de los reels |
