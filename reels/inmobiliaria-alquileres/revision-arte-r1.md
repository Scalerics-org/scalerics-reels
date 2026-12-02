# inmobiliaria-alquileres · revisión de arte r1 (QA visual independiente, sobre el MP4)

Fuente: `renders/inmobiliaria-alquileres-final.mp4` (46,5 s, 1080x1920, 30 fps). Solo ffmpeg, sin Chrome.
Cuadros en `renders/qa-r1/`: `c/NNNN.jpg` (cada 0,25 s, t ≈ (N-1)·0,25), `hs/hNN.jpg` (hojas de 8 con el segundo
rotulado), `cuts/<letra>_<t>.jpg` (tiras a 30 fps alrededor de cada corte, con el pts rotulado), `full/` (cuadros a
1080 y recortes).
Cortes medidos con detección de escena: 1,60 · 3,03 · 4,60 · 7,00 · 8,50 · 9,63 · 11,63 · 12,80 · 13,40 · 15,40 ·
17,77 · 18,80 · 20,77 (cartel) · 22,93-23,10 (iris) · 23,80 · 25,70 · 27,07 · 27,63 · 29,07 · 30,53 · 32,07 · 34,37 ·
36,20 · 38,27 · 41,70 · 42,90. Coinciden con NOTAS-constructor.

**Veredicto: sin defectos de gravedad ALTA, pero no lo publicaría así: 11 MEDIAS, varias son bugs visibles
(cola de burbuja invertida, yema de dedo suelta sobre el celular, Diego que gira atravesando la cara de Silvana tres
veces, dos textos que duran 0,2-0,5 s). Con una ronda de corrección queda.**

Lo que está bien (verificado): cuadro 0 con "INMOBILIARIAS" grande, chip, burbuja y Silvana con el extracto ya en
escena; sin cuadros negros ni texto fantasma; ortografía de burbujas, carteles e interfaces correcta (salvo el punto
9); insertos de interfaz grandes y creíbles (extracto 4,6-7,0, panel 27,6-29,0 y 30,5-34,3, chat 23,8-25,7,
liquidación 34,4-36,2); la cuenta cierra (30.000 − 2.400 − 1.800 = 25.800); contadores coherentes (21 → 36 → 41 →
42 → 44 → 45 de 46). **Fechas de la parte 2: no hay contradicción**: lo único que dice "10" con el chip Día 1 / Día 5
es "vence el 10" (vencimiento) y "cobros · día 1 al 10"; ningún celular muestra "día 10" como fecha de hoy. La
tarjeta de cierre "Comentá ALQUILER / y te mando cómo funciona para tu inmobiliaria" se lee bien.

## ALTA

Ninguna.

## MEDIA

1. **11,67-12,77 · P4b: la cola de la burbuja "Listo, le deposité." apunta para arriba.** Sale del borde superior de
   la burbuja, hacia el techo, con un pedazo navy de sombra suelto; Diego está debajo. Dura todo el plano (1,1 s).
   `full/m2.jpg` (mitad de arriba), `cuts/e2_11.4.jpg`. Arreglo: cola abajo, hacia la cabeza de Diego (o bajar la
   burbuja/alejar la cámara para que haya lugar).
2. **26,5-27,07 · Q1b: la cola de "Listo. Pagado." se degenera** en una astilla blanca pegada al borde inferior
   (hasta 26,4 es una cola normal). Lo mismo, más leve, en "Paga siempre." (9,73-11,6) y "¿Y cuál es la de
   Agustina?" (30,0-30,5): la cola queda aplastada contra el pelo. `cuts/j3_26.3.jpg`, `full/m3.jpg` (abajo izq.).
   Arreglo: largo mínimo de cola y burbuja más separada de la cabeza.
3. **1,73-2,0 · P1b: yema de dedo suelta sobre la pantalla del celular.** Al "silenciar", queda una bolita color piel
   flotando encima de la "D" de "Don Alberto" (tapa la letra), despegada de la mano, y toca el nombre, no el botón
   "silenciar". `full/m3.jpg` (arriba izq.), `full/t1.90.jpg`. Arreglo: el dedo entero llega al botón del medio, o
   sacar el toque y dejar solo el chip "Silenciado".
4. **3,53-3,70 · 12,80-12,93 · 18,80-19,0 · Diego gira 180° en 3-5 cuadros y su cara atraviesa/"besa" la de
   Silvana.** En los tres planos de dos arranca de nuca y gira de golpe; a mitad del giro su perfil queda encimado a
   la cara de ella (12,87 es el peor: nariz contra nariz). En 18,80-18,90 la burbuja "Entró una." apunta a su nuca.
   Además, ya girado, las dos cabezas quedan pegadas mejilla con mejilla en todos los planos de dos (3,7-4,6 ·
   7,0-8,5 · 12,9-13,4 · 19,0-20,7 · cierre). `cuts/b_3.0.jpg`, `cuts/f_12.67.jpg`, `cuts/i_18.7.jpg`. Arreglo:
   separar a Diego unos 15-20 cm a la izquierda (el monitor queda tapado igual), giro en 8-10 cuadros o arrancar el
   plano con Diego ya girado, y la burbuja recién cuando se le ve la cara.
5. **17,53-17,73 · "¡Cómo no!" dura 7 cuadros (0,2 s).** Entra y se corta al monitor: sin sonido no se lee.
   `cuts/h_17.4.jpg`. Arreglo: que entre antes o que siga 0,6 s sobre el plano del monitor (17,77-18,15, antes del
   ding).
6. **12,90-13,40 · rótulo "Depositado dos veces · $ 25.800 de más" dura 0,5 s.** Es la plata del dolor y son dos
   renglones: no llega a leerse. `cuts/f_12.67.jpg`, `cuts/g_13.3.jpg`. Arreglo: que entre apenas sale el segundo
   "Enviada" (12,6) o que el plano dure ≥ 1,2 s.
7. **33,9-34,35 · "Sin pagar: 1 · Lucas F. → para llamar · 1 para llamar → para vos, Silvana" dura ~0,45 s.** Todo el
   Día 9 (33,3-34,35) son cuatro cambios de contador en 1 s y el remate de la escena no se lee. En esos cuadros el
   monitor además toca los dos bordes del cuadro y el chip "Día 9." le pisa la esquina. `cuts/l_34.1.jpg`,
   `hs/h17.jpg`, `hs/h18.jpg` (34,0). Arreglo: +0,5 s en ese estado y frenar el push-in antes de que el marco toque
   los bordes.
8. **13,43-13,63 y 36,23-36,43 · llamada entrante que dice "Llamando…".** Con los botones rojo/verde de atender,
   el texto es de llamada saliente. Además pasa a "0:00" sin que ningún dedo toque el botón verde (la mano queda
   quieta a la izquierda). `cuts/g_13.3.jpg`, `cuts/m_36.1.jpg`. Arreglo: "Llamada entrante" (o "te está llamando")
   y un toque del dedo en el verde.
9. **34,4-36,2 · "para Don Alberto · propietario": "don" va en minúscula** en medio de frase ("para don Alberto").
   Como nombre de contacto ("Don Alberto" en el celular y en el encabezado de la burbuja, a principio de renglón)
   está bien. En la misma tarjeta, el ícono de "Comprobante adjunto" es un rectángulo redondeado vacío que se lee
   como un "0". `full/z35.jpg`. Arreglo: minúscula y un clip o ícono de documento.
10. **20,2-20,73 · P6b: el puño de Silvana le tapa el mentón/labio y el capuchón verde le pasa por la boca.** En
    20,53-20,67 el capuchón queda encima de la boca (parece que lo tiene entre los labios). `cuts/i2_20.2.jpg`.
    Arreglo: destapar el resaltador a la altura del pecho y que el capuchón salte hacia el costado.
11. **43,1-45,0 · cierre: franja inferior vacía.** Debajo de la tarjeta "Comentá ALQUILER" queda ~35 % del cuadro de
    escritorio crema liso y navy durante 1,9 s, con dos patas grises de la silla que parecen astillas sueltas (y
    desde 45,0, con la línea de scalerics.com, sigue un 12 % de navy vacío abajo). La tarjeta además tapa los
    cuerpos y el pop inicial (43,03-43,10) llega a tocar los dos bordes del cuadro. `full/m1.jpg` (mitad de abajo),
    `hs/h22.jpg`, `hs/h23.jpg`, `cuts/n2_42.8.jpg`. Arreglo: bajar la cámara o subir el encuadre para que los
    personajes llenen más, tarjeta más abajo, sacar las patas de la silla de cuadro y limitar el rebote del pop.

## BAJA

12. **0,0-1,6 · cuadro 0:** Diego queda tapado por Silvana y la burbuja (se ve pelo y respaldo); el celular en el
    soporte es chico y "propietario / 0:47 / altavoz" no se lee (< 20 px); la pata gris de la silla asoma suelta
    debajo del escritorio. `full/m1.jpg` (arriba), `hs/h01.jpg`.
13. **1,6-3,0 · P1b:** mechón marrón de Diego cortado en el borde izquierdo; el chip "Silenciado" tapa los botones
    del celular. `hs/h02.jpg`.
14. **3,2-4,6 y 27,07-27,6 · Silvana de perfil:** la boca queda como unos labios rojos saliendo del costado de la
    cara. En Q2 (27,07-27,6) el plano es nuca de Diego + Silvana cortada por el borde derecho, con el tercio de abajo
    de escritorio vacío. `full/m3.jpg` (arriba der.), `cuts/j3_26.3.jpg`.
15. **4,7-7,0 · extracto:** el rótulo "¿Rodríguez?…" y la burbuja de Diego tapan renglones a medias (asoman "0",
    "50" y medio renglón verde por los costados); la línea guía cruza "PAGO DE SERVICIOS". En 6,10 la burbuja se
    repinta gris un cuadro al sumar "Sin nombre.". `cuts/d_5.9.jpg`.
16. **9,63-9,77 · P4:** Silvana arranca de perfil y gira al frente en 4 cuadros; el celular sigue en el soporte con
    la llamada (0:56) y un instante después está en sus manos con el soporte vacío. `cuts/e_9.5.jpg`, `hs/h06.jpg`.
17. **10,0-11,6 · P4:** la tarjeta de Silvana sola a la izquierda; la mitad derecha de abajo es escritorio vacío con
    el soporte, 1,6 s. `hs/h06.jpg`.
18. **11,67-12,77 · P4b:** Diego subexpuesto respecto del resto, una franja negra (canto del monitor) ocupa el borde
    izquierdo y el rodete de Silvana queda cortado en el derecho. `full/t12.00.jpg`.
19. **13,4-15,4 y 36,2-38,27 · plano del celular:** el chip pisa la ficha "POCITOS" de la pared; mancha marrón en la
    esquina superior izquierda y planta cortada en el borde derecho; rayita blanca en el borde izquierdo
    (13,43-13,63). `full/m2.jpg` (abajo).
20. **17,77-18,8 · extracto en línea:** no tiene movimientos del 10/12 y el de papel sí (cinco renglones 10/12).
    `hs/h09.jpg`, `hs/h10.jpg`.
21. **23,1-23,8 · Q1:** los pies de Agustina tocan el borde inferior. `cuts/j_22.8.jpg`.
22. **32,5-33,1 · recordatorio a Carla:** el texto llega al borde derecho de la tarjeta sin margen ("alquiler").
    `full/m3.jpg` (abajo der.).
23. **34,4-36,2 · liquidación:** por los costados de la tarjeta asoman pedazos de la cara de Silvana (pestañas a la
    derecha, y ≈ 700-760) y una marca clara a la izquierda; el 30 % de abajo es escritorio liso con solo el rótulo.
    `full/z35.jpg`, `hs/h18.jpg`.
24. **38,27-41,7 · Q4s:** 3,4 s en el mismo encuadre (cambian burbujas y expresión).
25. **41,7-42,9 · panel final:** "Liquidaciones enviadas", "Pagos sin identificar" y "día 10" miden ~30 px o menos;
    el marco del monitor se corta arriba desde 42,5 y el teclado en el borde derecho. `cuts/n_41.6.jpg`,
    `cuts/n2_42.8.jpg`.
26. **42,90 · cierre:** un cuadro con una taza sobre el escritorio antes de que la tarjeta nazca encima.
    `cuts/n2_42.8.jpg`.
