# dist-pediste · revisión de arte r3 (sobre renders/r3/dist-pediste-final.mp4, 45,97 s, 30 fps)

Método: solo ffmpeg. 184 cuadros cada 0,25 s en `renders/qa-arte-r3/f/NNNN.png` (NNNN = t*4+1), 16 hojas de 12 cuadros en
`renders/qa-arte-r3/sheets/h00..h15.png` (etiqueta amarilla = segundo). 28 cortes detectados (1,30 · 2,13 · 4,43 · 5,20 ·
6,33 · 7,57 · 9,13 · 10,47 · 13,27 · 15,03 · 16,80 · 17,70 · 19,87 · 22,30 · 23,80 · 25,37 · 25,73 · 29,17 · 30,60 · 31,83 ·
33,80 · 35,70 · 37,40 · 38,50 · 39,83 · 40,10 · 41,70 · 42,77), cada uno mirado cuadro por cuadro (14 cuadros, -6/+7) en
`renders/qa-arte-r3/cortes/c<t>.png` (apilados de a dos en `cortes/s00..s13.png`). Además se midió la diferencia entre
cuadros consecutivos de los 1.379 cuadros del reel: no hay ningún salto de un solo cuadro fuera de los 28 cortes (ni
destellos, ni cuadros negros, ni pops de objetos). Ampliaciones a tamaño real en `renders/qa-arte-r3/big/`.

**Veredicto: SE ENTREGA.** 0 defectos ALTOS. El ALTA de r2 (Darío hablando tapado) está resuelto y los 7 medios de r2
también. Quedan 2 medios leves (retoque de interfaz, no de puesta) y 11 bajos; ninguno es un bug que se vea "roto" en el
celular. Los planos nuevos (PO, P5n, montaña, Q2d, Q2f, Q3, Q4) están limpios: sin geometría atravesando caras, sin manos
sueltas, sin texto fantasma ni carteles vacíos en los cortes.

## Estado de los defectos de r2

| # r2 | Defecto | Estado r3 |
|---|---|---|
| 1 (ALTA) | Darío dice "Pensé que pedías vos." tapado por Rubén; tres cabezas apiladas | **Resuelto.** Q2 (29,17-30,60) es Rubén + Nico separados; Q2d (30,60-31,83) plano corto de Darío solo, cara entera, boca que articula, burbuja arriba con cola, el índice sube en 30,73. `big/p0126-0131.png` izq., `cortes/c30.6.png`. |
| 2 (MEDIA) | Burbuja de Nico sobre sus ojos, sin cola (0,25-1,3) | **Resuelto.** Burbuja en y ≈ 445-630 con cola a la cabeza de Nico; las tres caras libres. `big/p0001-0007.png`. |
| 3 (MEDIA) | "Pidió este.": sin dedos, burbuja en la frente, celular sobre la boca | **Resuelto.** Cara entera y boca libre, burbuja arriba con cola, celular grande debajo, dos índices que entran (32,1-32,3) y apuntan al celular. Queda un retoque de la pantalla (nuevo M1). `big/p0126-0131.png` der., `big/p0134-0140.png` izq. |
| 4 (MEDIA) | "No. Es un equipo.": burbuja sobre media cabeza | **Resuelto.** Primer plano 19,87-22,30, burbuja y ≈ 235-600 con cola a la coronilla, cara completa debajo. `big/p0087-0092.png` izq. |
| 5 (MEDIA) | Montaña: Rubén en la zona de la leyenda, rollo de arriba invisible | **Resuelto.** Cara de Rubén en y ≈ 1310-1440, rollo visible sobre la pila (y ≈ 290-400), rótulo en y ≈ 580-820 sin pisar a Rubén ni al rollo, chip arriba. `big/p0087-0092.png` der. |
| 6 (MEDIA) | La burbuja corta "Primera semana" en el inserto | **Resuelto.** Burbuja de un renglón/dos renglones en y ≈ 215-365; el título del celular empieza en y ≈ 500. `big/p0163-0171.png` izq., `cortes/c41.7.png`. |
| 7 (MEDIA) | Franjas vacías en Q2 y Q3; texto chico en el monitor | **Resuelto en lo principal.** Q3: monitor de borde a borde (y ≈ 500-1300), rótulo arriba, tarjeta de la papelera abajo, renglones chicos ≈ 38-40 px. Q2: frente del escritorio desde y ≈ 1620. Resto BAJO (nuevo B6). |
| 8 (MEDIA) | Darío cortado por el borde en el pasillo; "Hay." sin cola; piso vacío en Q4 | **Resuelto.** Darío entero en P1, P1v, Q4 y Q4c; "Hay." con cola a su gorra (38,50+); fardo abierto y rollos sueltos llenan el primer término. `big/p0147-0157.png`. |
| 9 (BAJA) | Inserto de Nico con media pantalla vacía | **Resuelto** ("Entrega · hoy" + botón "Cargar pedido"). `big/p0001-0007.png` der. |
| 10 (BAJA) | Monitor negro en Q1/Q2 | **Resuelto** (panel "Compras" prendido). Resto: queda cortado por el borde (nuevo B7). |
| 11 (BAJA) | "No hay." flota sin personaje ni cola | **Parcial, aceptable.** Ahora tiene cola hacia arriba a la izquierda (4,62-5,18); apunta fuera de cuadro, no a un personaje visible. `big/gA.png`. |
| 12 (BAJA) | Triángulo: manos anudadas en el centro | **Sigue (no tocado).** 9,6-10,45: el brazo de Nico cruza el pecho de Rubén y las manos se juntan en un nudo. Se lee "se señalan", no quién a quién. `big/gA.png` abajo. |
| 13 (BAJA) | Cuadro 0 sin el hueco del rack | **Sigue (no tocado).** El vacío lo cuenta solo el rótulo "PAPEL HIGIÉNICO · 0", que además tapa las piernas de Darío. |
| 14 (BAJA) | Camión ilegible | **Resuelto** (eliminado). |
| 15 (BAJA) | Cartel "PAPEL HIGIÉNICO · A-4" cortado en Q5 | **Resuelto en Q5/Q5b/C.** Sigue asomando cortado en el pasillo (nuevo B4). |
| 16 (BAJA) | Contraplano de Nico pegado al borde, burbuja sobre el pelo sin cola | **Parcial.** Nico más centrado, los dos ojos dentro del cuadro. La burbuja sigue sin cola y apoyada en el pelo (nuevo B2). |
| 17 (BAJA) | Héctor arranca con los ojos cerrados | **Resuelto** (ojos abiertos desde 10,53). `cortes/c10.4667.png`. |
| 18 (BAJA) | Rollo de la montaña invisible; mate asomando en el cierre | **Resuelto** los dos. |

## Defectos nuevos o que quedan

### ALTA
Ninguno.

### MEDIA (leves; no frenan la entrega)
M1. **Pantalla del celular de "Pidió este.": texto pegado a la tilde y al número** · 31,83-33,77 s (`big/crops.png` abajo
    izq., `big/p0134-0140.png` izq., `f/0131.png`). En la pantalla compacta, la "o" de "En camino" toca el círculo de la
    tilde y "fardos" queda pegado al "200" como subíndice. Es la pantalla que el remate pide mirar ("este") y está 2 s
    en primer plano. Arreglo: tilde a la derecha con 12-16 px de aire (o debajo, junto a "Llega el lunes"), y "fardos"
    en renglón propio o con un espacio de ≥ 14 px.
M2. **Inserto de las tres órdenes: restos de los cuerpos asomando alrededor de las tarjetas y "Enviado" flojo** ·
    17,82-19,87 s (`big/p0069-0075.png` der., `cortes/c19.8667.png`, `f/0075.png`). Las tres tarjetas tapan los cuerpos de
    Darío y Nico de pecho a tobillos: por arriba asoma medio celular de Nico cortado por la tarjeta (x ≈ 890, y ≈
    985-1030) y por abajo asoman solo las puntas de los zapatos (y ≈ 1545-1600), como si las tarjetas "tuvieran pies".
    Además "Enviado", que es la palabra del chiste (tres veces), va en gris sobre crema a ≈ 30 px: es lo que menos se
    lee de la tarjeta. Arreglo: bajar el celular de Nico (o esconderlo) en este plano, bajar las tarjetas ~60 px o
    subir la cámara para que no asomen los zapatos, y "Enviado" a ≥ 36 px con más contraste (navy sobre crema, o tilde
    gris).

### BAJA
B1. **La cola de la burbuja de Darío desaparece** · 6,50-7,57 s (`cortes/c6.3333.png` cuadros 5-7, `cortes/c7.5667.png`
    cuadros -6 a -2, `big/crops.png` abajo der.). "Pensé que pedías vos." entra con cola (6,37-6,47) y cuando termina el
    pop la cola queda escondida detrás de la gorra: la burbuja apoya sobre la gorra sin cola. Subir la burbuja ~40 px.
B2. **Burbuja de Nico sin cola y apoyada en el pelo** · 7,70-9,13 s (`cortes/c9.1333.png` cuadros -6 a -1). "Pensé que
    pedía Darío." toca el jopo; Nico está a 3/4 mirando a la derecha y la boca queda cerca del borde. Subir la burbuja y
    ponerle cola como en el resto.
B3. **Burbuja de la papelera sobre la cabeza de Rubén, sin cola ni nombre** · 16,95-17,70 s y 17,70-19,87 s
    (`big/p0069-0075.png`). "Rubén, tres pedidos iguales." aparece pegada arriba de la cabeza de Rubén: sin sonido se
    puede leer como que lo dice él. Se salva por el "Rubén," y por el celular "Papelera · En llamada". Una cola hacia el
    celular o un rotulito "Papelera" lo cierra. En el celular, "altavoz" va a ≈ 18 px (ilegible; es detalle diegético).
B4. **Cartel del rack cortado por el borde izquierdo en el pasillo** · 0-1,30 / 2,13-4,43 / 35,70-37,40 / 38,50-39,83 s
    (`big/p0001-0007.png` izq., `big/p0147-0157.png`). Se lee "IGIÉN / A-4" (o solo "IÉN") asomando en x 0-60, y ≈
    540-650, al lado de la gorra de Darío. Meterlo entero o sacarlo de cuadro.
B5. **Rótulo "PAPEL HIGIÉNICO · 0 / 215" tapa las piernas de Darío y, en Q4, la parte de arriba del fardo abierto; la
    guía apunta arriba a la izquierda, fuera de cuadro** · 0-1,30 / 2,13-4,43 / 35,70-37,40 s. Funciona como dato (y el
    0 → 215 en verde es un buen callback), pero no señala nada visible.
B6. **Franja inferior lisa en Q3** · 33,80-35,67 s (`big/p0134-0140.png` der.): frente del escritorio navy liso de y ≈
    1560 a 1920 y pared gris de 0 a 250. Cae debajo de la interfaz de Instagram; menor. Si se toca, bajar el conjunto
    monitor + tarjeta ~80 px.
B7. **Monitor de Q1 cortado por el borde izquierdo** · 25,40-25,73 s (`big/gB.png` arriba der.): se lee "Compras /
    Aprobar / Aprobar / OK" con las píldoras recortadas ("probar" en algunos cuadros del push). 0,33 s; menor.
B8. **Inserto de la semana: media cara de Rubén cortada por el borde izquierdo y burbuja sin cola** · 40,10-41,70 s
    (`big/p0163-0171.png` izq.). Detrás del celular asoma un ojo y medio bigote de Rubén cortados en x 0-200. Es un
    inserto y el celular manda, pero el ojo suelto distrae; correr la cámara para que la cara quede afuera o entera.
B9. **Párpados caídos de Rubén al final de "Es un equipo." y al entrar al primer plano de 13,27** · 22,10-22,30 s y
    13,27-13,60 s (`cortes/c22.3.png` cuadros -6 a -1, `cortes/c13.2667.png`). Es la cara de resignación (se entiende
    como gesto, no como bug), pero en 22,1-22,3 coincide con la última sílaba: los párpados se ven como dos bultos del
    color de la piel. Atrasar el gesto 4-5 cuadros, después de la voz.
B10. **Triángulo: manos anudadas** (r2 #12, no tocado) · 9,6-10,45 s.
B11. **Cuadro 0 sin el hueco del rack** (r2 #13, no tocado) · 0-1,3 s.

## Verificaciones pedidas
- **Cuadro 0:** "DISTRIBUIDORAS" grande en recuadro verde (y ≈ 65-195, ≈ 95 px de alto de letra), chip "Lunes 1, 8:00 ·
  Primera semana del mes", los tres personajes de frente con Nico ya hablando y el rollo con la tira en primer término.
  No está negro ni vacío. Correcto.
- **Cierre:** la tarjeta "Comentá / REPONER / y te mando cómo funciona para tu distribuidora" entra en 43,13-43,27 y
  queda hasta 45,97 (≈ 2,8 s), y ≈ 960-1375, "REPONER" en recuadro verde bien legible; la línea "Un sistema que avisa
  antes de que se acabe · scalerics.com" entra en 44,5 (y ≈ 1420-1635, dentro de la zona segura). La boca de Rubén queda
  libre arriba de la tarjeta; el mate ya no asoma. Correcto.
- **Cortes:** 28 cortes limpios. Sin texto fantasma, sin cuadros negros, sin carteles semitransparentes más allá del
  pop de 1-3 cuadros de cada burbuja o tarjeta. El iris del cartel (25,30-25,37) entra ya grande. El cartel "Un sistema
  más tarde…" no dice "Scalerics".
- **Personajes que hablan:** todos a la vista y con la boca libre en su línea (Nico 0,1-2,8; Rubén 2,8-4,4; Darío
  6,33-7,57 y 30,60-31,83; Nico 7,57-9,13 y 29,17-30,60; Héctor 10,6-13,27; Rubén 13,8-16,8, 20,4-22,3, 26,0-27,7,
  31,9-33,77, 35,8-37,4, 39,9-42,76 y cierre). Sin ojos cerrados al hablar salvo lo anotado en B9.
- **Geometría:** no encontré manos, dedos, bombilla ni objetos atravesando caras o celulares; los dos índices de Q2f
  entran de los bordes con su antebrazo (no flotan) y no pisan el texto; el celular de la papelera queda delante del
  torso con el pulgar sobre el botón rojo (correcto); el rollo frena contra el zapato sin atravesarlo (4,43-5,20 y
  37,40-38,50).
- **Ortografía:** correcta en burbujas, chips, rótulos e interfaces (tildes en "Héctor", "Darío", "Súper", "Rubén",
  "Miércoles", "días", "Pidió", "sí", "Comentá", "cómo", "camión", "higiénico").
- **Texto chico:** todo lo que hay que leer está en ≥ 36 px salvo "Enviado" (M2), "altavoz" (B3) y los renglones
  secundarios del monitor de Q3, que quedan justo en ≈ 38-40 px.
