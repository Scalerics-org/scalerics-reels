# taller-filtro · revisión de arte r3 (QA visual independiente, FINAL, sobre el MP4)

Fuente: `renders/taller-filtro-final.mp4` (46,38 s, 1080x1920, 30 fps, render r2 de las 13:34). Solo ffmpeg, sin Chrome.
Cuadros en `renders/qa-arte-r3/`: `c/NNNN.jpg` (cada 0,25 s, con tiempo), `h/hNN.jpg` (hojas de 16 cuadros = 4 s),
`cuts/c_<t>.jpg` (12 cuadros a 30 fps desde t-0,2 en cada uno de los 25 cortes; montajes `A`-`F`), `cuts/iris_21.5.jpg`
(cartel → Q1, 24 cuadros), `full/t<seg>.jpg` (cuadros a 1080), `m1`-`m3` (montajes a 1080), `z/` (recortes: `p2_mano`,
`p2_cara`, `p2_burbujas_3.567`, `q1m_mano`, `q1m_cara`, `colas`, `tarjeta_q1`, `tablet_C`, `C_43.6_half`, `b_<t>` y
`burbujasA/B` = cada cambio de burbuja a 30 fps), `portada_m.jpg` (portada + recorte 4:5).

Cortes medidos (coinciden con `tiempos3d.js`): 3,10 · 5,62 · 6,45 · 7,83 · 8,73 · 9,28 · 9,86 · 11,70 · 13,09 · 14,09 ·
16,09 · 17,79 · 19,00 · 19,99 (cartel) · 21,77-22,00 (iris) · 25,35 · 27,82 · 29,46 · 32,69 · 34,28 · 37,00 · 38,98 · 40,77 ·
41,99 · 43,38. Sin cuadros negros, sin pantallas lisas, sin texto fantasma en ningún corte.

Audio (ebur128 sobre el mp4): **-14,0 LUFS integrado · true peak -2,6 dBFS** (≤ -1,5) · LRA 4,6 LU. Bien.

## Veredicto

**SE ENTREGA.** 0 ALTA · 1 MEDIA · 8 BAJA. Todos los puntos de r2 que había que verificar están resueltos. Lo que se tocó en
r2 trajo un defecto nuevo de gravedad media (el antebrazo de Óscar que atraviesa la tablet en el cierre, n.º 1): si hay
margen, es un arreglo de una línea (la mano por detrás del borde de la tablet); no frena la entrega.

## Estado de los puntos de r2

| # | r2 | Estado |
|---|---|---|
| M1 | La caja volaba sola a las manos de Maxi (P2 y Q1m) | **Resuelto.** P2: la mano se estira al estante (3,45), agarra la caja y la trae pegada (3,70-3,90); Q1m igual (25,93-26,17). La caja ya no cruza la cara. `z/p2_mano.jpg`, `z/q1m_mano.jpg`. (Ver BAJA n.º 2: 2 cuadros de la mano en el mentón.) |
| M2 | Q4 → Q4w con salto | **Resuelto.** Q4w es otro plano (Walter cerrado, de perfil a ¾, brazo a la estantería): se lee como cambio de plano. `cuts/c_37.0.jpg`. Q4 abierto con el auto y "SBC 4127" entera. |
| M3 | Q5: Maxi cortado, la placa salía por abajo | **Resuelto.** Cara de Maxi entera, tacho entero, la placa entra al tacho a la vista (41,75-41,90). `cuts/c_41.99.jpg`, `full/t41.8.jpg`. |
| M4 | Burbuja de Walter en la cara y push-in que lo cortaba (P1/Q1) | **Resuelto en lo importante.** La cabeza de Walter queda entera en todo el push-in (`m1.jpg`). La punta de la cola todavía apoya en el borde de la nariz (BAJA n.º 3). |
| Son. M5 / B11 | "Maxi, alcanzame un filtro." sin burbuja mientras se oye | **Resuelto.** La burbuja sigue en P2 (3,10-3,55) y en Q1m (25,35-25,80), hasta el fin de la línea. (1 cuadro encimada con "Jefe…" a 3,567: BAJA n.º 4.) |
| M6 | Solución desde el primer cuadro de Q1 | **Resuelto.** La tarjeta "Turno 8:00 · SBC 4127 / Filtro de aceite / Reservado ✓" entra a 22,167 (primer cuadro de Q1), junto con el chip (22,20) y la burbuja (22,23). Texto 34-40 px, legible. Entre 22,00 y 22,13 el iris ya abrió y se ve el taller sin capas: es el fin del iris, no un hueco. `cuts/iris_21.5.jpg`, `z/tarjeta_q1.jpg`. |
| B r2 | P4b auto cortado / P2k puño y punto sobre la R / P5 mano en el mentón / tablet que desaparecía en el cierre | **Resueltos** (P4b el auto casi entero, P2k puño legible y el punto debajo de "CORREA", P5 bolsita lejos del mentón, la tablet sigue en la mano en C). |
| B r2 | P4a piso vacío, bordes del primer cuadro de P6, faro junto a la mano de Walter | **Siguen** (aceptados). BAJA n.º 7-8. |
| Cartel | 2 cuadros verdes sin letras (21,70-21,73) | Igual que en r2: aceptable, el fondo sigue con manchas y burbujas. |

## Defectos nuevos o que quedan

### MEDIA

1. **43,38-44,73 (C, cierre): el antebrazo de Óscar atraviesa la tablet.** Al girar con la tablet en la mano izquierda,
   el puño de la manga navy asoma por la pantalla como un óvalo negro sobre "En camino" ("En c●") y la mano queda delante
   del texto. Se ve claro 1,35 s (después la línea chica de 44,73 tapa casi toda la tablet; el óvalo queda debajo de la
   tarjeta hasta el final). Es el arreglo de r2 ("la tablet sigue en la mano") que dejó la mano del lado equivocado de la
   tablet. `z/tablet_C.jpg`, `z/C_43.6_half.jpg`, `cuts/c_43.38.jpg`. Sugerencia: la mano agarrando el borde lateral o
   inferior de la tablet desde atrás (o la tablet 2-3 cm más adelante del antebrazo), sin que la manga corte la pantalla.

### BAJA

2. **3,667-3,700 (P2): 2 cuadros con la mano de Maxi en el mentón/boca.** Al traer la caja del estante, la manga verde
   asoma por la comisura y el puño queda sobre el mentón; a 3,733 ya baja con la caja. La oclusión es correcta y dura
   0,07 s, pero en pausa se lee como "mano en la boca". En Q1m (25,93-25,97) pasa lo mismo más leve (la caja asoma por
   detrás del mentón). `z/p2_cara.jpg`, `z/q1m_cara.jpg`. Sugerencia: que la trayectoria de la mano pase 5-10 cm más abajo.
3. **0,0-1,2 y 22,23-23,40 (P1/Q1): la punta de la cola de "Son veinte minutos, ¿no?" apoya en el borde de la nariz de
   Walter**; y la de "Veinte. Maxi, alcanzame un filtro." (1,92-3,10 / 24,14-25,35) en el pelo de Óscar. Mucho mejor que en
   r2 (ya no tapa el ojo). `z/colas.jpg`. Sugerencia: acortar la cola 15-20 px.
4. **3,567 (P2): 1 cuadro con las dos burbujas encimadas** ("Jefe…" dibujada encima de "Veinte. Maxi, alcanzame…").
   Es el único cambio de burbuja con superposición; el resto (20 cambios revisados a 30 fps, `z/burbujasA.jpg`, `B`) está
   limpio. `z/p2_burbujas_3.567.jpg`. Sugerencia: que la de o2b termine un cuadro antes de que entre m3.
5. **14,09-14,40 (P5 → P5w): el rótulo "Filtro de apuro: $ 690 / Al proveedor: $ 420" cruza el corte** y queda 0,3 s sobre
   el plano de Óscar y Walter, sin la bolsita a la que apuntaba (sin guía). `h/h04.jpg` (14,0-14,25), `cuts/c_14.09.jpg`.
   Sugerencia: que salga en el corte.
6. **37,00-38,98 (Q4w):** una tira de la cara de Óscar asoma cortada en el borde izquierdo (x 0-25, y 450-800), y el torso
   de Walter en el primer plano se ve inflado (hombro trasero como globo). `full/t37.5.jpg`. Sugerencia: cámara 5° hacia la
   derecha o sacar a Óscar del encuadre.
7. **41,99-43,38 (Q5t):** la tablet flota delante del pecho con las manos abiertas debajo del borde, sin agarrarla.
   `full/t42.5.jpg`. Leve.
8. **Siguen de r2 (aceptados):** P4a (8,73-9,27) mitad inferior vacía detrás de la moto; P6 (17,79-18,00) Maxi cortado por
   el borde izquierdo; Q4 / P5w el faro del auto pegado a la mano de Walter. `cuts/c_8.73.jpg`, `cuts/c_17.79.jpg`,
   `full/t34.6.jpg`.
9. **9,28-9,85 (P4b):** el auto ya entra casi entero, pero la matrícula queda cortada en el borde izquierdo ("127").
   Se entiende. `cuts/c_9.28.jpg`.

## Portada

`portada.png` (1080x1920, `portada_m.jpg`): Maxi con la caja "FILTRO DE ACEITE" abierta y vacía en la mitad de arriba,
sello TALLERES verde sin pisar la caja, "Martes, 8:00." + "¿VEINTE MINUTOS?" grandes; todo dentro del 4:5 (pelo de Maxi
~20 px adentro del corte superior, "MINUTOS?" adentro del inferior). Sin texto del video asomando. Bien.

Ortografía de burbujas, rótulos, interfaces, tarjeta de cierre y portada: correcta. Cuadro 0 con "TALLERES MECÁNICOS"
gigante, chip, auto en el elevador, balde con hilo y los dos personajes. Texto de lectura ≥ ~34 px.
