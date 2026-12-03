# tienda-paysandu · revisión de arte r3 (FINAL, QA visual independiente sobre el MP4)

Fuente: `renders/tienda-paysandu-final.mp4` (45,78 s, 1080x1920, 30 fps, render del 03-12 06:34). Solo ffmpeg.
Cuadros en `renders/qa-arte-r3/`: `c/NNNN.jpg` (cada 0,25 s con tiempo), `h/qNN.jpg` (hojas de 16 cuadros = 4 s desde el
segundo NN), `cuts/c_<t>.jpg` (18 cuadros a 30 fps desde t-0,3; cuadro 9 = el corte) y `cuts/g0-g9.jpg` (juntas),
`full/` (cuadros a 1080 `tNN.png`, comparativas `a-d.jpg`, `impresora.jpg`, `impresora2.jpg`, `ghost.jpg`, `portada-guia.png`).
Cortes revisados cuadro por cuadro: 2,23 · 4,00 · 5,20 · 7,20 · 8,50 · 10,47 · 13,20 · 16,23 · 16,67 · 18,30 · 20,53 (cartel) ·
22,83 (iris) · 23,45 · 25,80 · 26,35 · 27,80 · 28,45 · 28,72 · 29,68 · 31,00 · 32,80 · 33,60 · 35,62 · 36,62 · 37,13 · 38,67 ·
40,83 · 42,77.

**Veredicto: 0 ALTA · 3 MEDIA · 9 BAJA. Sin ALTAS: se puede entregar.** Las 3 MEDIA son de minutos en el código (dos
tiempos y una escala) pero piden otro render (~12 min). Si el presupuesto da, conviene corregirlas antes de publicar;
si no, el reel se puede entregar como está. Ningún cuadro negro, el iris siempre muestra escena, ortografía correcta en
todo (Envío, Número, ¿COLONIA?, championes, llevala, ENVÍOS, Despachados, ¡!/¿?).

## Verificación de r2, uno por uno
- MEDIA 1, timbre (33,63-35,63): **CORREGIDO.** Plano más abierto, la cabeza entera con aire a los lados, burbuja arriba
  de la cabeza sin tapar la frente ni los anteojos, los anteojos dentro de la cara (`full/t34.3.png`, `full/a.jpg` 3.º).
  La cola apunta a la coronilla, no a la boca: aceptable.
- MEDIA 2, seguimiento (7,20-8,50): **CORREGIDO.** "Jueves 16:40" y "Paysandú" en su propia línea, enteros, Paysandú
  grande (`full/t7.6.png`, `full/c.jpg` 1.º).
- BAJA 1, cola de "championes" que se daba vuelta: **CORREGIDO** (cola abajo siempre, 40,83-42,73).
- BAJA 2, burbuja de "¿Y Colonia 1450?" pisando el pelo: **MEJOR, sigue leve** (BAJA 3 abajo).
- BAJA 3, manos de Paola sobre el celular: **sigue** (BAJA 5).
- BAJA 4, mapa: **CORREGIDO** el río Negro (se ve, celeste, cruzando el país); sin escalón de dos azules; sin motas.
- BAJA 5, "Paysandú" rojo en el mapa: sigue, aceptable (BAJA 6).
- BAJA 6, impresora: **sigue, distinto y algo peor** (ahora MEDIA 1).
- BAJA 7, Mica cortada por el borde izquierdo: sigue (BAJA 3).
- BAJA 8, lámpara: halo **CORREGIDO** (la esfera brilla sin disco duro); el papel de seda sigue como placas grises (BAJA 4).
  Graciela ya sin ceño; ojo derecho entrecerrado (se lee como guiño).
- BAJA 9, tablet con letra chica: **CORREGIDO** (rótulos ≥ 40 px, dos contadores claros, `full/t25.3`/hojas 26-31).
- BAJA 10, piernas turquesa: sigue (BAJA 7).  BAJA 11, Mica cabizbaja en el cuadro 0: sigue (BAJA 8).
- Lámpara, cabeza de Graciela contra el borde de arriba (pedido del coordinador): **bien**, el pelo arranca en y ≈ 95-150,
  no se corta (`full/t36.0.png`, `cuts/g6.jpg` fila 1).

## MEDIA
1. **28,38 y 28,70 · impresora: dos saltos en el primer plano.** La primera tira sale (27,90-28,35) y en 28,38 desaparece
   en seco, sin caer, con la impresora vacía; arranca otra. En 28,70 la segunda tira se cambia en un cuadro por la etiqueta
   ya apoyada en la mesa, girada (no se ve caer). `full/impresora.jpg` (cuadros 4→5), `full/impresora2.jpg` (4→5),
   `cuts/g4.jpg` filas 1-2. Esperaría: una sola tira que sale y cae (unos 4-6 cuadros de caída), o que la primera tira
   quede o caiga antes de que arranque la segunda.
2. **28,74-29,69 · inserto de la etiqueta impresa toca los dos bordes.** La etiqueta ocupa el ancho entero: la píldora
   "Pagado ✓" queda cortada por el borde izquierdo (x = 0) y el código de barras y el marco llegan al borde derecho;
   "Montevideo, Montevideo" arranca en x ≈ 28. `full/t28.9.png`. Esperaría: la etiqueta al ~88-90 % del ancho, con
   aire a los dos lados (es el plano que vende "bien escrita").
3. **42,73 · la tarjeta de cierre asoma un cuadro antes del corte.** En el último cuadro del plano de Mica sentada aparece
   la tarjeta "Comentá ENVÍOS" chica, sobre sus rodillas; en el cuadro siguiente corta a Paola. Texto fantasma de 1
   cuadro. `full/ghost.jpg` (4.º), `cuts/g8.jpg` fila 1 cuadro 7. Esperaría: la tarjeta arranca en el cuadro del corte
   (42,77) o después.

## BAJA
1. 27,84 · el chip "Otro lunes, 8:00." se ve un cuadro, semitransparente, sobre las cajas del plano de la impresora
   (sale tarde del plano de la tablet). `cuts/g3.jpg` fila 6 cuadro 8.
2. 23,49-26,25 · la burbuja de Graciela tapa la cabecera del celular de la compra ("Casa Pao · Importados / Envío a
   domicilio"), que recién se ve en 26,2 cuando la burbuja se va. Se entiende igual. `cuts/g3.jpg` fila 3 cuadros 4-7.
3. 16,23-16,65 y 36,62-37,12 · Mica de 3/4 desde arriba: domina el domo de pelo, la cola de "¿Y Colonia 1450?" entra en
   el pelo, la nuca cortada por el borde izquierdo. La cara se ve. `full/a.jpg` 2.º y 4.º.
4. 35,62-36,62 · lámpara: el papel de seda de la caja abierta son placas grises rayadas (parecen separadores);
   Graciela con el ojo derecho entrecerrado (guiño). `full/t36.0.png`.
5. 5,20-7,20 y 8,50-10,47 · Paola sostiene el celular con las dos manos encima de la pantalla (bultos que tapan el
   seguimiento; el inserto lo resuelve). `h/q04.jpg`.
6. 13,20-16,23 · mapa: "Paysandú" rojo apagado sobre navy, el texto con menos contraste del reel (se lee).
   `full/c.jpg` 3.º.
7. 22,89-25,80 y 31,00-35,62 · las piernas de Graciela sentada: bloque turquesa con textura ondulada (almohadón).
   `full/t34.3.png`.
8. 0,00-2,23 · cuadro 0: Mica cabizbaja escribiendo, se le ven solo los ojos bajo el pelo. `full/t0.png`.
9. 44,5-45,78 · el rodete de Paola queda a ~25 px del borde superior en el final del push-in (no se corta).
   `full/tend.png`.

## Portada (`portada.png`, sin cambios desde r2)
Cumple el punto 7: Mica mostrando la etiqueta "Ciudad: PAYSANDÚ" y Paola con el celular llenando la mitad de arriba,
`grande` "¿A PAYSANDÚ?", `chica` "LUNES, 8:00.", sello "TIENDAS ONLINE" verde, navy con velo, fondo limpio sin texto del
video. Todo entre y 285 y 1635 (`full/portada-guia.png`: el sello arranca en y ≈ 295, justo; "PAYSANDÚ?" termina en
y ≈ 1595). El texto no pisa caras. Sin defectos.
