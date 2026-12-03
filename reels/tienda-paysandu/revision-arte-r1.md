# tienda-paysandu · revisión de arte r1 (QA visual independiente, sobre el MP4)

Fuente: `renders/tienda-paysandu-final.mp4` (49,00 s, 1080x1920, 30 fps). Solo ffmpeg, sin Chrome.
Cuadros en `renders/qa-arte-r1/`: `c/NNNN.jpg` (cada 0,25 s, con el tiempo), `h/hNN.jpg` (hojas de 8 cuadros = 2 s,
hNN = segundo NN), `cuts/cNN_<t>.jpg` (tiras a 30 fps, ±0,3 s alrededor de cada corte, cuadro 9 = el corte) y
`cuts/g0-3.jpg` (las tiras juntas), `full/` (cuadros a 1080 `tNN.png`, comparativas `a-e.jpg`, recortes `z*`).

Cortes medidos (detección de escena): 2,23 · 3,17 · 3,80 · 4,97 · 5,87 · 6,63 · 8,63 · 9,93 · 11,90 · 14,40 · 16,77 ·
17,23 · 18,90 · 21,00 (cartel) · 23,43 (iris) · 24,03 · 26,33 · 26,93 · 29,27 · 30,70 · 31,60 · 32,43 · 33,73 · 35,50 ·
36,30 · 38,33 · 39,17 · 39,67 · 41,30 · 43,43 · 45,53. Coinciden con NOTAS-constructor.

**Veredicto: NO se entrega así. 1 ALTA (la cabeza de Mica de espaldas es un huevo de piel pelado con un casquete de
pelo, ~8 s en los dos remates del remate), 10 MEDIA (9 del video + la portada) y 8 BAJA. Contenido, ortografía, cifras y transiciones están bien.**

Lo que está bien (verificado): cuadro 0 con "TIENDAS ONLINE" grande (verde sobre navy, recuadro), chip "Lunes de
diciembre, 8:00.", Paola con el celular, Mica escribiendo, regalos con moño y la burbuja del chat: escena en curso.
Etiqueta a mano "Ciudad: PAYSANDÚ" se escribe letra por letra y se lee (2,23-3,17); "COLONIA?" igual (17,23-18,90).
Ortografía de burbujas, rótulos, interfaz y tarjeta correcta (tildes, ¿?, ¡!, "llevala", "championes", "ENVÍOS").
Cifras coherentes: $ 1.490 en transferencias, tienda, panel; Paysandú 1234 en chat, tienda, etiqueta #388 y aviso;
Colonia 1450 #401; 38 en todos lados; contador 38→0 / 0→38 ✓ limpio; "Lunes, 9:10.". Sin cuadros negros, sin
texto fantasma en los cortes (revisado cuadro a cuadro, incluido 45,53 al cierre), el iris del cartel (23,2-23,45)
siempre muestra escena. Zapatillas blancas de Mica en P5 y Q5 (continuidad ok); mochila solo en Q5. Tarjeta de cierre
"Comentá / ENVÍOS / y te mando cómo funciona para tu tienda" + "Tu tienda online, con los envíos solos · scalerics.com"
legible (textos ≥ 40 px).

## ALTA

1. **16,77-17,23 · 18,90-20,98 · 39,17-39,67 · 41,30-43,43 · Mica de espaldas/perfil: cabeza pelada sin rasgos.** En
   los planos de dos tiros de P5 y Q5 la cámara ve a Mica desde atrás-costado: el pelo es solo un casquete arriba y
   el resto de la cabeza es una esfera de piel lisa, sin oreja, ojo ni nuca con pelo; se lee como una pelada o un huevo,
   en primer término y a ~1/4 del ancho, justo en el remate del remate ("Esa llevala vos. Caminando." y "Montevideo.
   Sale con el resto."). Es el "pelo tipo casquete" de la lista. `full/z_mica.png`, `full/t19.5.png`, `full/t42.5.png`,
   `h/h18.jpg`, `h/h42.jpg`. Esperaría: girar a Mica 3/4 hacia cámara (que se le vea ojo y boca) o cubrir la nuca con
   pelo (coleta + pelo hasta la nuca), o cambiar el ángulo del dos tiros para verla de 3/4 de frente.

## MEDIA

2. **4,97-5,87 · Mica con "De alguien que compró.": la cara tapada por el pelo.** Plano de Mica cabizbaja escribiendo:
   la mitad de arriba del cuadro es una masa de pelo marrón y de la cara solo asoman los ojos bajo el flequillo; es su
   única línea de la parte 1. `full/t5.2.png` (en `full/a.jpg`, 2.º), `h/h04.jpg`. Esperaría: cámara más baja o Mica
   levantando la cabeza al "hablar".
3. **14,75-15,30 · mapa: la sombra de la cajita es un cuadrado gris despegado.** Mientras la cajita vuela, aparece
   arriba-izquierda un bloque gris del mismo tamaño que se lee como una segunda caja sucia, no como sombra.
   `full/b.jpg` (2.º y 3.º), `full/t14.9.png`, `full/t15.1.png`. Esperaría: sombra suave y oscura debajo de la caja, o
   sin sombra.
4. **14,40-16,77 · el mapa se reconoce a medias como Uruguay.** Las posiciones están bien (Paysandú a ~43 % de altura
   en la costa oeste, Montevideo en la costa sur a ~42 % del ancho), pero la silueta es un polígono de ~10 vértices:
   costa oeste recta y vertical, sin el estuario del Río de la Plata ni la curva de Punta del Este/Rocha, y no se ve el
   río Negro (las notas dicen que está). Desde 14,9 el push-in corta la costa atlántica por el borde derecho y la
   frontera norte queda bajo la burbuja, así que en el cuadro que más dura (15,5-16,7) se ve medio país.
   `full/t14.45.png`, `full/t16.5.png`, `h/h14.jpg`, `h/h16.jpg`. Esperaría: silueta con más puntos (río Uruguay con
   su curva, Colonia, la punta de Punta del Este, la costa de Rocha hacia el NE, la frontera con Brasil y el río
   Cuareim), el río Negro visible y el país entero en cuadro, aunque sea más chico. Además el borde del piso navy se ve
   como un escalón de dos azules arriba (14,4-15,3, y = 150-210 aprox.).
5. **38,33-39,17 · la lámpara luna no está prendida y la caja no se lee como regalo.** La esfera es crema mate, sin
   brillo ni luz cálida alrededor (parece una bola de cristal); la caja abierta muestra cartones grises y un objeto
   negro, sin moño; hay una lámina verde suelta flotando a la izquierda de la caja (x ≈ 830, y ≈ 1300).
   `full/t38.6.png` (en `full/d.jpg`, 2.º), `h/h38.jpg`. Esperaría: lámpara emisiva clara con halo, papel de seda y
   moño verde en la caja, sin piezas sueltas. Graciela además frunce el ceño en su momento feliz.
6. **39,17-39,67 · la cabeza de Mica tapa media cara de Paola.** En el dos tiros de Q5, la cabeza de Mica (en primer
   término) cubre el lado izquierdo de la cara de Paola. `full/t39.4.png` (en `full/d.jpg`, 3.º). Esperaría: separar
   las cabezas con aire entre ellas.
7. **30,70-31,60 · plano de la impresora: la cabeza de Mica cortada por el borde superior.** Se ve solo el mentón, la
   boca y medio ojo de Mica pegados al borde de arriba, encima de la impresora. `full/t31.0.png` (en `full/c.jpg`, 3.º),
   `h/h30.jpg`. Esperaría: encuadre más bajo (sin cara) o con la cara entera.
8. **31,60-32,43 (y 24,03-26,93, 35,50-36,30) · franjas inferiores vacías.** En el inserto de la etiqueta impresa el
   tercio de abajo son formas navy y kraft sin contenido (canto de mesa y cajas fuera de foco); en los insertos de la
   tienda y del aviso el celular termina en y ≈ 1550 y abajo queda navy liso. `full/t32.0.png`, `full/t25.9.png`,
   `full/t35.6.png`, `h/h24.jpg`, `h/h30.jpg`, `h/h34.jpg`. Esperaría: inserto más grande y centrado, o la burbuja/rótulo
   ocupando la parte de abajo.
9. **29,27-30,70 y 32,43-33,73 · panel de pedidos con texto chico.** "Lámpara luna · $ 1.490", "Auriculares · $ 2.290",
   "Pagado ✓" y los rótulos "Pagos / Para despachar / Despachados" quedan en ~26-30 px; no se leen en el celular.
   `full/t29.6.png` (en `full/c.jpg`, 2.º), `h/h32.jpg`. Esperaría: ≥ 36 px (menos columnas: nombre + "Pagado ✓").
10. **19,0-20,98 y 41,3-43,4 · Paola con el ceño fruncido de enojo en el remate del remate.** Cejas bajas hacia el
    centro y mirada torva justo en "Esa llevala vos. Caminando." y "Sale con el resto."; el plan pide que Paola no se
    enoje (canchera, media sonrisa en la parte 2). `full/t19.5.png`, `h/h18.jpg`, `h/h40.jpg`. Esperaría: cejas
    neutras/levantadas con media sonrisa.

## BAJA

11. 35,50 · 1 cuadro con la pantalla del aviso vacía (solo el encabezado) antes de que entre el contenido.
    `cuts/c24_35.5.jpg` (cuadro 9).
12. 35,50-36,30 · el chip "Compra hecha" toca/corta contra el borde derecho de la pantalla del celular. `full/t35.6.png`.
13. 25,75-26,33 · el "✓" de "Centro, Montevideo" sobresale del borde derecho del celular. `full/t25.9.png`.
14. 24,50 · el rótulo "La dirección en campos, con el mapa" tapa el encabezado "Casa Pao · Importados" del celular,
    que asoma cortado por debajo. `h/h24.jpg`.
15. 30,70-31,25 · las etiquetas impresas saltan de lugar sobre la mesa (una ya está antes de que imprima, otra aparece
    encima). `cuts/c20_30.7.jpg`.
16. 23,43-26,9 y 33,7-38,3 · las piernas de Graciela sentada son un bloque turquesa con textura ondulada que se lee
    como una caja o almohadón. `full/t23.5.png`.
17. 5,87-6,63 · el rótulo rojo apagado "38 direcciones a mano · 38 comprobantes" sobre navy tiene poco contraste.
    `h/h06.jpg`.
18. 45,53-48,97 · en el cierre la tarjeta queda pegada al mentón de Paola (borde superior en y ≈ 1190, la boca termina
    en ≈ 1170). `full/t47.5.png`. La tarjeta dura 3,46 s (> 3 s).

## Portada (`portada.png`)
Cumple lo formal del punto 7: `grande` "¿A PAYSANDÚ?" (2 palabras, entre signos), `chica` "Lunes, 8:00.", `sello`
"TIENDAS ONLINE" verde, fondo navy con velo, `fondo_limpio` sin texto del video; todo entre y 285 y 1635 (el "?" de
abajo termina en ≈ 1600, justo). El texto no pisa caras (empieza a la altura de las manos de Mica). **MEDIA:** los
personajes se leen mal: Mica está cabizbaja y en la mitad de arriba lo que domina es su masa de pelo (la cara apenas
asoma debajo), y Paola queda cortada por el borde derecho (media cara, un ojo). Los ~450 px de arriba son pared y
cartel. `full/e.jpg` (2.º). Esperaría: un cuadro con Mica levantando la etiqueta "PAYSANDÚ" hacia cámara (como
proponía el plan) o Paola entera de frente en el remate.
