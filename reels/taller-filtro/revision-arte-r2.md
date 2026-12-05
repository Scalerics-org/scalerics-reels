# taller-filtro · revisión de arte r2 (QA visual independiente, sobre el MP4)

Fuente: `renders/taller-filtro-final.mp4` (46,19 s, 1080x1920, 30 fps). Solo ffmpeg, sin Chrome.
Cuadros en `renders/qa-arte-r2/`: `c/NNNN.jpg` (cada 0,25 s, con tiempo), `h/hNN.jpg` (hojas de 16 cuadros = 4 s:
hNN = segundos 4·(NN-1) a 4·(NN-1)+3,75), `cuts/c_<t>.jpg` (14 cuadros a 30 fps desde t-0,23 en cada uno de los 24 cortes,
con el tiempo impreso), `cuts/cartel_21.4.jpg` (28 cuadros 21,40-22,30), `full/t<seg>.jpg` (cuadros a 1080) y montajes
`m1` (P1/Q1), `m4` (P6), `m5` (P5w/Q4/Q4w), `m6` (Q5/Q5t), `z/` (recortes: `osc_mano`, `walter_P1`, `casco`, `p2_caja`,
`q1m_caja`, `walter_espalda`), `portada_m.jpg` (portada + recorte 4:5).

Cortes medidos (coinciden con NOTAS-constructor): 3,10 · 5,62 · 6,46 · 7,83 · 8,73 · 9,29 · 9,86 · 11,70 · 13,09 · 14,09 ·
16,09 · 17,79 · 19,00 · 19,99 (cartel) · 21,77-22,00 (iris) · 24,36 · 27,40 · 29,03 · 32,26 · 34,13 · 36,87 · 38,83 · 40,63 ·
41,83 · 43,23. Sin cuadros negros, sin texto fantasma en ningún corte, sin pantallas lisas.

## Veredicto

**0 ALTA · 4 MEDIA · 7 BAJA. Se puede entregar** (no queda ningún defecto de gravedad alta: los 3 ALTA de r1 están
resueltos). Si hay ronda 3, vale la pena arreglar las 4 MEDIA, sobre todo la caja que vuela sola a las manos de Maxi (n.º 1),
que aparece justo en la preparación del chiste y otra vez en el callback.

## Estado de los puntos de r1

| # | r1 | Estado |
|---|---|---|
| 1 ALTA | Brazo de Óscar en la cara (P1/Q1) | **Resuelto.** El brazo sube por fuera de la cabeza, el puño queda arriba, la cara limpia; sin mancha en el ojo; la mano con el filtro baja a la cintura. `z/osc_mano.jpg`, `full/m1.jpg`. |
| 2 ALTA | P6: cabezas encimadas, no se ve el pase | **Resuelto.** Plano lateral con aire entre los dos; 18,0-18,25 se ve la caja pasar de Maxi a Óscar y 18,5 entrar al hueco. `full/m4.jpg`. (Ver BAJA n.º 9 por bordes.) |
| 3 ALTA | Q5t: cara cortada, burbuja en la boca | **Resuelto.** Cara entera, burbuja arriba a la derecha, tablet grande y legible ("46 en el estante", "Bajo el mínimo 0", "En camino 2", "Comprado de apuro $ 0"). `full/t42.5.jpg`. |
| 4 | P2o mano en la mejilla / brazo del elevador en la sien | **Resuelto.** `cuts/c_5.62.jpg`. |
| 5 | P2k manga cortada en el aire | **Resuelto** (el brazo entra desde abajo desde el primer cuadro). El puño se ve chico (ver BAJA n.º 7). |
| 6 | P4c Walter de espaldas, contador sin auto | **Resuelto.** P4b muestra el auto arriba con la guía del contador; P4c Walter de frente, burbuja sin tocarlo. (Auto cortado en P4b: BAJA n.º 6.) |
| 7 | P1/Q1 Walter de espaldas, sin balde | **Resuelto.** Walter a ¾ con ojos; balde e hilo de aceite en el cuadro 0. (Nuevo: cola de burbuja y borde, MEDIA n.º 4.) |
| 8 | P5 Maxi sin cara, silla, bolsita chica | **Resuelto.** Ojos a la vista, sin silla, bolsita grande. `z/casco.jpg`. |
| 9 | Q4 auto abajo y llave no se ven, plano de 4,7 s | **Mayormente resuelto.** Partido en Q4 + Q4w; el auto abajo asoma a la derecha con "SBC 41" cortado. El corte Q4 → Q4w trae un problema nuevo (MEDIA n.º 2). |
| 10 | Q5 aplastado ilegible | **Resuelto.** La caja queda como placa plana 41,0-41,5. (Maxi cortado: MEDIA n.º 3.) |
| 11 | Portada: sello pisa la caja, pelo cortado en 4:5 | **Resuelto.** Sello debajo de la escena, caja con boca vacía y "FILTRO DE ACEITE" legibles, pelo de Maxi dentro del 4:5 (justo: ~10 px). `portada_m.jpg`. |
| 12 | Burbuja tapa el auto / cola en la frente de Óscar | **Resuelto** para el auto y Óscar; la cola de la de Walter ahora le cae en la cara (MEDIA n.º 4). |
| 13 | Etiquetas cortadas en P2k | **Resuelto.** |
| 14 | Astilla en el casco | **Resuelto.** `z/casco.jpg`. |
| 15 | P4a piso vacío | **Sigue** (aceptado por el constructor). BAJA. |
| 16 | Chip vs contador | **Resuelto** (9:30 → 9:45 parejo con 1:10 → 1:30; 9:50 al volver Maxi). |
| 17 | Flecha diminuta del turno | **Resuelto** (texto de tres líneas). |
| 18 | "Usado" sin dedo / salto Q2-Q2o | **Resuelto.** El dedo toca a 29,25; un solo plano. |
| 19 | Dos yemas en el índice | **Resuelto.** |
| 20 | Rectángulo con punto en el pecho | **Resuelto** (no aparece). |
| 21 | Cola de "Dejala." ambigua | **Resuelto** (apunta a Óscar). |

**Cartel (21,60-21,77, reportado por el constructor):** medido a 30 fps (`cuts/cartel_21.4.jpg`): las letras se desvanecen en
21,667, quedan **2 cuadros** (21,700 y 21,733) de verde con manchas sin letras y a 21,767 ya abre el iris con el auto. Son
~0,07 s, no ~0,15: no se percibe como hueco; el fondo sigue con manchas y burbujas, no es una pantalla lisa. **Aceptable**, no
lo cuento como defecto.

## Defectos nuevos o que quedan

### MEDIA

1. **3,27-3,60 (P2) y 24,50-24,65 (Q1m): la caja vuela sola del estante a las manos de Maxi.** Las manos de Maxi quedan
   quietas a la altura del pecho y la caja sale del estante, cruza flotando (a 3,33-3,37 pasa pegada al mentón/mejilla) y
   recién después aterriza en las manos. Se ve como levitación justo en el plano que arma el chiste y otra vez en el callback.
   `z/p2_caja.jpg`, `z/q1m_caja.jpg`, `cuts/c_3.1.jpg`, `cuts/c_24.34.jpg`. Sugerencia: que la mano se estire al estante y
   la caja viaje pegada a la mano (o arrancar el plano con la caja ya en las manos y que sólo la levante); que no cruce la cara.
2. **36,87 (Q4 → Q4w): corte con salto (jump cut).** Q4w tiene casi el mismo ángulo y tamaño que Q4 (Óscar y Walter apenas
   corridos y un 10 % más grandes), así que el corte se lee como un tirón de imagen, no como un cambio de plano.
   `cuts/c_36.75.jpg`. Sugerencia: o un plano claramente distinto (más cerrado sobre Walter y la mano a la estantería, o el
   contraplano real desde atrás de Óscar), o sin corte: push-in continuo de Q4 a Q4w.
3. **40,63-41,80 (Q5): la cara de Maxi cortada por el borde izquierdo.** El ojo izquierdo queda en el borde y media cabeza
   afuera durante todo el aplastado; abajo a la izquierda el tacho también entra cortado y la placa sale de cuadro por abajo
   (41,53-41,70) en vez de verse entrar al tacho. `full/m6.jpg` (1.º-3.º), `cuts/c_41.74.jpg`. Sugerencia: cámara ~15 cm a
   la izquierda o Maxi corrido a la derecha, cara entera; el tacho entero en cuadro para que la placa caiga adentro a la vista.
4. **0,10-1,20 y 22,25-23,40 (P1/Q1, "Son veinte minutos, ¿no?"): la punta de la cola de la burbuja cae sobre la nariz/ojo
   de Walter; y 1,25-3,10 / 23,45-24,35, con el push-in, la cabeza de Walter queda cortada por el borde derecho** (nuca y oreja
   afuera, cara pegada al borde). Es el plano del cuadro 0. `z/walter_P1.jpg`, `full/m1.jpg` (2.º y 3.º). Sugerencia: burbuja
   un poco más arriba/izquierda para que la punta quede encima del pelo; push-in más corto o centrado más a la derecha.

### BAJA

5. **8,73-9,28 (P4a):** mitad inferior vacía detrás de la moto (r1 n.º 15, sigue). `cuts/c_8.73.jpg`.
6. **9,29-9,85 (P4b):** el auto arriba del elevador entra sólo a medias, cortado por el borde izquierdo; la columna del
   elevador domina el centro y abajo hay pared navy y piso vacíos. Se entiende (0,55 s), pero el auto podría entrar entero.
   `cuts/c_9.28.jpg`.
7. **6,46-7,82 (P2k):** el puño es un muñón marrón chico en la punta de una manga verde muy larga: se lee como un palo verde
   tocando la caja. Además el punto de la línea guía tapa la "R" de "CORREA" ("CO○REA"). `cuts/c_6.45.jpg`, `cuts/c_7.83.jpg`.
8. **13,09-14,08 (P5):** la mano de Maxi que levanta la bolsita queda pegada al mentón. `z/casco.jpg` (der.).
9. **17,79-18,00 (P6):** Maxi entra cortado por el borde izquierdo (hombro y brazo) y Óscar roza el borde derecho; abajo
   ~25 % de piso vacío. El pase se ve bien. `full/m4.jpg` (1.º).
10. **34,13-36,86 (Q4) y 14,09-16,08 (P5w):** el faro del auto (un disco blanco) queda pegado a la mano de Walter / a su
    rodilla, como si sostuviera una pelota; la matrícula del auto abajo cortada ("SBC 41"). `full/m5.jpg`.
11. **43,23 (Q5t → cierre):** la tablet desaparece entre planos (Óscar la tenía en las manos y en el plano de cierre tiene los
    brazos caídos), en el mismo eje. Leve salto de continuidad. `cuts/c_43.22.jpg`.

Ortografía de burbujas, rótulos, interfaces y tarjeta: correcta. Cuadro 0 con "TALLERES MECÁNICOS" gigante, chip, auto en el
elevador, balde con hilo y los dos personajes. Texto chico: los rótulos de las cajas del estante son decorado; todo texto de
lectura supera ~36 px.
