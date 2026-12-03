# parrilla-comanda · revisión de arte r3 (FINAL, QA visual independiente sobre el MP4)

Fuente: `renders/parrilla-comanda-final.mp4` (46,08 s, 1080x1920, 30 fps). Solo ffmpeg.
Cuadros en `renders/qa-arte-r3/`: `c/NNNN.jpg` (cada 0,25 s; NNNN = t·4+1), `h/hNN.jpg` (hojas de 4 s: hNN = 4·NN a
4·NN+3,75), `cuts/c_<t>.jpg` (30 fps, de t−0,3 a t+0,37 en cada corte; juntas de a 3 en `cuts/G0-G7.jpg`),
`full/t<t>.jpg` (cuadros a 1080), montajes `m_p5.jpg`, `m_p6.jpg`, `m_q6.jpg`, `m_q.jpg`, recortes `zp6.jpg`, `z412.jpg`,
`portada-s.jpg` (portada con las líneas 285/1635).

Cortes medidos (scene > 0,25): 3,83 · 4,93 · 6,87 · 8,87 · 10,07 · 11,67 · 12,83 · 14,17 · 16,00 · 17,10 · 18,17 · 18,70 ·
20,83 (cartel) · 22,8-23,4 (iris) · 24,20 · 27,57 · 30,37 · 32,97 · 36,00 · 38,63 · 40,40 · 40,93 · 41,53 · 42,63
(tarjeta desde 43,0).

**Veredicto: NO se entrega así. 1 ALTA, 2 MEDIA, 11 BAJA.** La ALTA de r2 (Fabián dentro de la cara de Susana) quedó bien
resuelta, igual que P5b, Q2, Q4 y Q5 de r2. Pero el plano nuevo de Q6 (Q6b, "el mostrador vacío") salió como 0,6 s de
pantalla marrón lisa con una astilla naranja arriba, justo en el callback final. Se corrige en minutos (encuadre o sacar
el inserto) pero necesita otro render (~50 min).

## Verificación de r2, uno por uno

| r2 | Estado | Nota |
|---|---|---|
| 1 ALTA P5 cabeza de Fabián en la cara de Susana (13,5-14,6) | **Corregido** | Fabián a la izquierda de espaldas, Susana a la derecha, aire claro entre las dos cabezas en todo el "Ya sale…" (12,83-14,17). `m_p5.jpg` (1.º-3.º), `cuts/G2.jpg` filas 2-3. |
| 2 P5b Susana tuerta / boca al borde | **Corregido** | Primer plano frontal, los dos ojos, boca centrada (14,17-16,0). `m_p5.jpg` 4.º. Queda BAJA 3. |
| 3 P6 guía del rótulo cruza la cara de Raúl, ceño en V | **Parcial** | Cejas neutras: bien. La guía ya no pasa por ojo ni nariz, pero sigue cruzando el borde derecho de la cara (oreja y mejilla, 17,5-18,15) y la caja tapa la coronilla. MEDIA 2. |
| P6 reveal de la comanda | **Corregido, chico** | La tabla se corre y el papel queda a la vista sobre el mostrador desde 17,5; el inserto 18,17-18,70 lo muestra grande y legible ("M 9 · 2 ENTR. JUG. · 1 PROV." con grasa). En el plano de Raúl el papel mide ~45 px (BAJA 5). |
| 4 Q2 rótulo tapa el encabezado | **Corregido** | Rótulo abajo; "Comandas" y el reloj (21:40 → 21:42) se leen. `h/h07.jpg`. |
| 5 Q5 horario incoherente | **Corregido** | Pantalla en 21:54, "Mesa 9 · 14 min"; al aparecer "Entregada" la mesa 9 sale de la lista (37,75). Queda BAJA 9 (Mesa 12). |
| 6 Q6 pantalla cortada / ceño | **Corregido** (ya no está la pantalla; cejas neutras), pero el plano nuevo Q6b es la ALTA 1. |
| 7 Q4 cliente sin boca | **Corregido** | Tiene boca y la abre con "¿Hay entraña?" (33,3-33,6); cerrada al escuchar (34,5). `m_q.jpg` 3.º. |
| BAJAS r2 1, 5, 7, 10, 11, 12, 13 | Siguen | Ver abajo. BAJA r2 3 (giro de Raúl a 12,0): corregido, ya arranca de frente (11,67). BAJA r2 4 (tabla en el inserto): corregido. BAJA r2 8 ("agotada"): corregido, más grande. BAJA r2 6 (reloj Q3): no se ve más el choque. |

## ALTA

1. **40,93-41,53 · Q6b (inserto "el mostrador vacío", antes de "Costumbre."): 0,6 s de pantalla marrón lisa.** Todo el
   cuadro es la tapa del mostrador de madera en primer plano, sin ningún objeto, y arriba asoma una astilla/media luna
   naranja (parte de la cabeza u oreja de Raúl recortada por el borde del mostrador) que se lee como un glitch.
   `full/t41.2.jpg`, `z412.jpg` (recorte), `m_q6.jpg` 4.º, `cuts/G7.jpg` filas 1-3, `h/h10.jpg` (41,0 y 41,25).
   Es justo lo que CLAUDE.md 8b pide evitar ("pantallas lisas sin objeto", el medio segundo de azul de netflix v1), y está
   en el callback: el que mira no reconoce que es "el mismo lugar donde estaba la comanda, ahora vacío", ve un corte a
   marrón. Esperaría (cualquiera, todas de minutos): mismo encuadre que P6b pero más abierto, con el borde de la tabla
   que se corre, la mano de Raúl y la madera vacía (sin la cabeza recortada atrás); o sacar el inserto y que Q6 muestre
   la madera vacía al correr la tabla; o mantenerlo con un rótulo chico ("Abajo: nada") y sin la astilla naranja.

## MEDIA

2. **17,10-18,15 · P6: la línea guía de "2 entrañas jugosas, listas" sigue cruzando la cara de Raúl** (por la oreja y la
   mejilla derecha, a la altura del ojo a 18,1) y la caja tapa la parte de arriba de la gorra. `zp6.jpg`, `m_p6.jpg`
   (2.º-5.º), `full/t18.1.jpg`. Mucho mejor que r2 (ya no pasa por ojo y nariz). **Se corrige en minutos:** caja más
   abajo y a la derecha (sobre el mostrador, a la altura de la tabla) para que la guía baje casi vertical sin tocar la
   cabeza. Si no se re-renderiza por otra cosa, se puede aceptar.
3. **40,40-40,93 · Q6: las manos de Raúl son dos bultos tipo mitón sobre la parrilla** (dedos fundidos, una mano parece
   apoyada sobre las brasas/rejilla) y el ojo derecho queda tapado por la nariz en 3/4 bajando la vista. Se lee "Raúl
   limpia", pero se ve raro en un plano de 0,5 s antes del callback. `full/t40.5.jpg`, `full/t40.75.jpg`, `m_q6.jpg`
   2.º-3.º. **Se corrige en minutos** si se toca el encuadre por la ALTA: cámara un poco más alta/frontal que deje la
   tabla y una mano, no las dos sobre la rejilla.

## BAJA

1. 3,83-4,93 · P2: riel chico al centro, tercio de arriba navy vacío, cabezas de Raúl y Fabián cortadas por los bordes.
   `h/h01.jpg`.
2. 6,0-6,85 · el papel de la comanda en la esquina de la tabla es chico; se entiende por el rótulo. `h/h01.jpg`.
3. 14,17-16,0 · P5b: a la derecha asoma un bulto blanco cortado (pelo de Nélida) y abajo a la izquierda el puño blanco
   de la manga suelto; la pizarra "SÁBADO" cortada detrás de la burbuja. `m_p5.jpg` 4.º.
4. 16,0-17,1 · P5c: Raúl chico al fondo (~12 % del ancho); el plano vale por el rótulo.
5. 17,5-18,15 · el papel en el mostrador del plano de Raúl mide ~45 px; el inserto siguiente lo resuelve.
6. 27,57-30,37 · Q2: Raúl cortado por el borde izquierdo y pantalla ~35 % del ancho. `h/h06.jpg`, `h/h07.jpg`.
7. 32,97-36,0 · Q4: Fabián cortado por el borde izquierdo (media cara). `m_q.jpg` 3.º.
8. 24,2-27,5 · el celular sigue siendo una tarjeta plana sin marco de teléfono.
9. 36,0-38,6 · Q5: en la pantalla del fondo "Mesa 12" dice 27-28 min a las 21:54, pero a las 21:45 decía 22 min (daría
   31). Ilegible en el celular (pantalla a ~15 % del ancho); detalle de continuidad. `m_q.jpg` 1.º-2.º.
10. 38,63-39,45 · panel de la noche vacío ~0,8 s antes de que entren las filas. `cuts/G6.jpg` fila 4.
11. Portada (`portada.png`, sin cambios desde r2, `portada-s.jpg`): cumple el punto 7 (Susana llena la mitad de arriba,
    fondo limpio, "Sábado, 22:25." / "¿Y lo nuestro?" / PARRILLAS en verde, navy, todo entre 285 y 1635). Detalles ya
    anotados: boca como barra recta, dedo levantado en bulto, "¿Y" solo en su línea, mano suelta en el borde derecho.

## Lo que está bien
Cuadro 0 con "PARRILLAS" gigante y la mesa en curso; ningún cuadro negro; P5 resuelto sin caras encimadas en ningún
cuadro (revisado a 30 fps 12,53-14,5); P5b frontal; el recorrido del papel se sigue (riel → primer plano → caída → esquina
con guía → inserto engrasado a 18,2); cartel con iris que siempre muestra la escena; Q1-Q3 con interfaz grande y legible,
reloj que corre, Mesa 12 pasa a rojo a los 20 min, aviso al celular; Q4 con boca; Q5 coherente en 21:54 / 14 min y la mesa
9 sale de la lista; "Costumbre." en primer plano limpio; tarjeta "Comentá COMANDA…" + "scalerics.com" clara (43,0-46,0).
Ortografía de burbujas, rótulos e interfaces correcta.
