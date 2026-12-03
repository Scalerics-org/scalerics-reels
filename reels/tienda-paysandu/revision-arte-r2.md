# tienda-paysandu · revisión de arte r2 (QA visual independiente, sobre el MP4)

Fuente: `renders/tienda-paysandu-final.mp4` (45,80 s, 1080x1920, 30 fps). Solo ffmpeg, sin Chrome.
Cuadros en `renders/qa-arte-r2/`: `c/NNNN.jpg` (cada 0,25 s, con el tiempo), `h/hNN.jpg` (tiras de 8 cuadros = 2 s desde
el segundo NN), `cuts/cNN_<t>.jpg` (18 cuadros a 30 fps desde t-0,3; cuadro 9 = el corte), `cuts/g0-6.jpg` (juntas),
`cuts/impresora.jpg`, `full/` (cuadros a 1080 `tNN.png`, comparativas `a-h.jpg`, recortes `z*`, `portada-guia.png`).

Cortes medidos: 2,23 · 4,00 · 5,20 · 7,20 · 8,50 · 10,47 · 13,20 · 16,23 · 16,67 · 18,30 · 20,60 (cartel) · 22,89 (iris) ·
23,50 · 25,80 · 26,40 · 27,87 · 28,77 · 29,70 · 31,00 · 32,83 · 33,63 · 35,63 · 36,63 · 37,13 · 38,67 · 40,83 · 42,83.
Coinciden con NOTAS-constructor (corrección r1).

**Veredicto: sin ALTAS. 0 ALTA · 2 MEDIA · 11 BAJA. Se puede entregar si se corrigen las 2 MEDIA (las dos son de capa
HTML/UI, baratas).** Ningún cuadro negro, sin texto fantasma en los cortes, el iris siempre muestra escena, ortografía
correcta en todo (Envío, Lámpara, Número, championes, llevala, ENVÍOS, Despachados, ¿?/¡!).

## Verificación de r1, uno por uno
1. ALTA Mica de espaldas (cabeza pelada): **CORREGIDO.** Mica de perfil/3/4 con pelo que cubre nuca y costados y coleta
   alta (`full/t16.4.png`, `t19.0.png`, `t39.4.png`). Queda lo de la BAJA 7 (borde).
2. MEDIA Mica cara tapada en 4,97: **CORREGIDO** (el plano se sacó).
3. MEDIA sombra gris de la cajita en el mapa: **CORREGIDO** (sin sombra, `h/h12.jpg`, `h/h14.jpg`).
4. MEDIA mapa: **CORREGIDO en lo grave.** Silueta de ~40 puntos que se reconoce como Uruguay (costa oeste, Colonia, costa
   sur, Rocha hacia el NE, frontera norte), país entero en cuadro, Argentina/Brasil como losas más claras. Restos en BAJA 4.
5. MEDIA lámpara/caja: **CORREGIDO.** La lámpara luna brilla (cráteres, luz cálida sobre la mesa), la caja tiene la tapa
   con moño verde delante y la caja abierta detrás, sin la lámina suelta (`full/zlampara.png`). Restos en BAJA 8.
6. MEDIA cabeza de Mica tapando a Paola: **CORREGIDO** (aire entre las cabezas, `full/t39.4.png`).
7. MEDIA Mica cortada arriba en la impresora: **CORREGIDO** (Q3 sin Mica).
8. MEDIA franjas inferiores vacías: **CORREGIDO** (celulares al 76-80 % con rótulo/burbuja abajo; inserto de la etiqueta
   con rótulo abajo). Aceptable.
9. MEDIA panel con texto chico: **CORREGIDO** (nombres y "Pagado ✓" ≥ 40 px). Queda BAJA 9.
10. MEDIA Paola con ceño en los remates: **CORREGIDO** (ceja levantada / mirada canchera en 11,0, 19,0 y 39,4; `full/zpaola19.png`).
11. BAJA aviso vacío 1 cuadro: corregido. 12. "Compra hecha" en el borde: corregido. 13. tilde fuera del celular:
corregido. 14. rótulo tapando la cabecera: corregido. 15. etiquetas que saltan: **sigue, distinto** (BAJA 6).
16. piernas de Graciela turquesa ondulado: **sigue** (BAJA 10). 17. rótulo rojo de poco contraste: mejor, aceptable.
18. cierre pegado al mentón / 3,46 s: corregido (tarjeta en y ≈ 1195, la boca termina ≈ 870; 2,97 s).
Portada (MEDIA r1): **CORREGIDO** (ver abajo).

## MEDIA
1. **33,63-35,63 · Graciela "¡El timbre! ¡El de casa!": la cola de la burbuja apunta hacia ARRIBA y la burbuja tapa la
   frente y el pelo.** La cola sale del borde superior de la burbuja y se mete en el pelo violeta, como si hablara alguien
   que está arriba; la burbuja cubre de las cejas para arriba. Además la cabeza está cortada por el borde izquierdo (la
   oreja en x ≈ 40) y la lente derecha de los anteojos sobresale del contorno de la cara. `full/t34.3.png`,
   `full/f.jpg` (3.ª franja), `h/h34.jpg`, `cuts/g5.jpg` (fila 2, cuadros 15-17). Esperaría: cola abajo apuntando a la
   boca, burbuja más arriba (encima del pelo) o encuadre algo más abierto.
2. **7,20-8,50 · inserto del seguimiento: "Jueves 16:40 · Paysa" cortado por el borde de la tarjeta.** La línea de detalle
   de "Entregado" se recorta en seco a la derecha (y es chica, ~30 px). Es justo el dato que arma el chiste (dice Paysandú,
   la calle). `full/t7.5.png` (en `full/b.jpg`, 1.º), `h/h06.jpg`. Esperaría: texto que entre ("Jueves 16:40 ·
   Paysandú 1234" en dos líneas o letra más grande en su propia línea).

## BAJA
1. 42,53-42,83 · la burbuja "Y yo que me puse championes." pasa a tener la cola ARRIBA durante su salida (antes, 40,9-42,5,
   la tenía abajo). `full/f.jpg` (franjas 1 y 2), `cuts/g6.jpg` (fila 5, cuadros 0-8).
2. 16,23-16,65 · la burbuja "¿Y Colonia 1450?" pisa la parte de arriba del pelo de Mica (la cola entra en la cabeza).
   `full/t16.4.png`. Lo mismo, más leve, en 36,63-37,13 (`full/t36.8.png`).
3. 5,20-7,20 y 8,50-10,47 · Paola sostiene el celular con las dos manos juntas encima de la pantalla: las manos son dos
   bultos que tapan el seguimiento (que igual se lee en el inserto). `full/t5.5.png`.
4. 13,20-16,23 · mapa: el río Negro no se ve (las notas dicen que está); hay un escalón horizontal de dos azules detrás de
   la burbuja (y ≈ 190-230, borde de las losas); motas apenas visibles sobre la tapa crema. `full/zmapa.png`, `full/c.jpg`.
5. 13,20-16,23 · la etiqueta "Paysandú" del mapa en rojo apagado sobre navy: se lee, pero es el texto con menos contraste
   del reel. `full/c.jpg`.
6. 28,43-28,50 · impresora: la tira que estaba saliendo desaparece y en el mismo cuadro aparece la etiqueta completa,
   girada, apoyada adelante en la mesa (y la impresora vuelve a imprimir otra). Se lee como un salto, no como que cae.
   `cuts/impresora.jpg` (cuadros 6-7), `full/g.jpg`.
7. 16,23-20,60 y 36,63-40,83 · Mica en primer término con la nuca/coleta cortada por el borde izquierdo; en 19,9-20,6
   (mira los pies) domina el domo de pelo desde arriba. La cara se ve siempre. `full/t16.4.png`, `full/t20.2.png`, `full/t39.4.png`.
8. 35,63-36,63 · lámpara: el halo es un disco translúcido de borde duro alrededor de la esfera; el papel de seda de la caja
   abierta son placas grises rayadas (parecen separadores de cartón). Graciela con las cejas en V (ceño) y los anteojos
   torcidos justo en su momento feliz. `full/zlampara.png`, `full/t36.1.png`.
9. 26,40-31,00 · tablet: "Para despachar" ~26 px y "Pagos/Despachados" ~32 px; el resto se lee bien. `full/t27.0.png`.
10. 22,89-25,80 y 31,00-36,63 · piernas de Graciela sentada: bloque turquesa con textura ondulada (parece un almohadón).
    `full/t23.1.png`, `full/t34.3.png`.
11. 0,00-2,23 · cuadro 0: Mica cabizbaja, la mitad de arriba de su cabeza es la masa de pelo y de la cara asoman solo los
    ojos. Es 2 s y el gancho se entiende igual. `full/t0.png`.

## Portada (`portada.png`)
Cumple el punto 7: personajes llenando la mitad de arriba (Mica mostrando la etiqueta "Ciudad: PAYSANDÚ" a cámara, Paola
entera de 3/4 con el celular), `grande` "¿A PAYSANDÚ?" (2 palabras, entre signos), `chica` "Lunes, 8:00.", sello
"TIENDAS ONLINE" verde, navy con velo, fondo limpio sin texto del video. Todo entre y 285 y 1635 (`full/portada-guia.png`:
el sello arranca en y ≈ 295, justo; "PAYSANDÚ?" termina en y ≈ 1600). El texto no pisa caras. Sin defectos.
