# Revisión de arte · ronda 1 · dist-el-que-paga

MP4 revisado: `renders/dist-el-que-paga-final.mp4` (1080x1920, 15 fps, 52,1 s, 782 cuadros) y `portada.png`. Hojas con un cuadro cada 0,27 s, tiras cuadro por cuadro en los cortes y en los giros y toques principales, y ampliaciones de caras, manos y textos.
Rutas relativas a `renders/rev/arte/`. `all/fNNNN.png` = cuadro completo (NNNN = segundo x 15 + 1); `h/*` = hojas (`h/z1.png` a `h/z6.png` = ampliaciones, `h/port.png` = portada).
Límites: a 15 fps no se ven los cuadros intermedios; 7 y 15 hay que volver a mirarlos a 30. Solo imagen: no se escuchó el sonido. No se leyeron las notas del constructor.

**Conteo: 0 ALTA · 6 MEDIA · 13 BAJA.**
**Veredicto: una ronda de corrección antes del render final.** Lo que más conviene arreglar: 1 (el Ruso habla sin boca), 2 (seis cajas que se ven cuatro) y 3 (el pelo del Ruso, que sale en la portada).

## ALTA
Ninguna.

## MEDIA
1. **0,00-0,90, 2,30-3,00, 5,47-6,20, 22,20-23,00, 36,87-37,40 y 38,90-39,40 · El Ruso habla y no se le ve la boca.** El bigote la tapa entera: solo sube y baja unos píxeles y a veces asoma una línea roja. Héctor, Rubén y el proveedor sí abren la boca. Es quien abre el reel y hace la pregunta que se repite; sin sonido, lo único que dice que habla es la burbuja. `all/f0005.png`, `all/f0341.png`, tira `h/r1.jpg`, ampliado `h/z6.png` (341).
   Arreglo: bigote un 30 % más bajo de alto y boca visible debajo, que se abra como la de los otros; o que el bigote suba bien y deje ver boca y lengua en cada sílaba.
2. **5,53-7,27 y 8,80-10,67 · "Quedan 6" y se ven cuatro cajas.** Las otras dos están tapadas detrás. En P1 pasa parecido: "12 cajas" y se ven seis. El que cuenta (y acá el número es el chiste) encuentra un error. `all/f0090.png`, `all/f0061.png`, `h/full1.jpg`.
   Arreglo: que las seis estén adelante (3 a lo ancho x 2 de alto, o 2 x 3) y que en P1/Q4 las doce se cuenten (4 x 3, o la fila de atrás corrida o más alta para que asome).
3. **Todo el plano con el Ruso, 17,20-19,87 y la portada · El pelo es una cáscara semitransparente separada del cráneo.** En el borde de la cabeza se ven el fondo y los estantes a través, con un corte recto donde empieza la puerta y otro detrás de la oreja: parece un casquete de vidrio. En la portada se nota más. `all/f0001.png`, `all/f0135.png`, `h/z1.png` (1 y 135), `h/port.png`.
   Arreglo: pelo opaco pegado al cráneo (pintado en la textura de la cabeza, o casquete con radio 1,00-1,01 y `alphaTest` sin transparencia).
4. **Todo plano con Héctor, sobre todo 29,33-30,40, y la portada · El aro de los anteojos está cortado.** Junto a la nariz termina en una punta suelta, como un gancho sobre la boca: el aro se hunde en la cara. En el primer plano de 18:00 mide más de 150 px y se ve muy bien. `all/f0445.png`, `all/f0453.png`, `h/z3.png` (453), `h/z6.png` (445 y 601), `h/port.png`.
   Arreglo: adelantar los aros unos centímetros o achicarlos ~10 %, para que el círculo pase entero por delante de la mejilla y solo lo tape la nariz.
5. **43,20-46,93 · La colita de "Su proveedor" le apunta a la entrepierna**, y la etiqueta tapa los pies y una caja. Dura 3,7 s, en el remate final. `all/f0673.png`, `h/full5.jpg`, `h/z3.png` (673).
   Arreglo: llevarla al costado del pecho o debajo del hombro derecho, con la guía hacia el chaleco, y sacarla en ~1,5-2 s.
6. **49,13-50,27 · Media pantalla de abajo casi vacía y la línea final llega tarde.** Hasta que entra la segunda tarjeta hay ~470 px de navy liso; "El total le llega antes, al que paga / scalerics.com" queda 1,8 s, con tres renglones chicos, mientras el ojo está en PAGADO y Rubén habla. `all/f0741.png`, `all/f0765.png`, `h/full6.jpg`, `h/c10.jpg`.
   Arreglo: tarjeta "Comentá PAGADO" más alta y centrada en la zona navy, con PAGADO grande desde el primer cuadro; "scalerics.com" un 30-40 % más grande y visible desde ~49,6.

## BAJA
7. **32,53-32,60 · El dedo queda un cuadro sobre la pantalla de "Pagado"**, tapa el monto y la hora, y desaparece de golpe sin retirarse (en 25,20 sí se retira). `all/f0489.png`, `all/f0490.png`, `h/c6.jpg`. Arreglo: cambiar la pantalla cuando el dedo ya salió.
8. **30,47-34,00 · El chip dice "Lunes, 18:00." y el recibo "Lunes, 18:04".** No es un error, pero en la misma pantalla se lee como contradicción. `all/f0501.png`. Arreglo: sacar el chip al pasar a "Pagado", o poner 18:00 en los dos.
9. **32,27-32,53 · Dedo del toque: dos palitos sueltos entre los nudillos**, como astillas. `all/f0487.png`, `h/z3.png` (487). Arreglo: quitarlos o hundirlos.
10. **29,33-30,40 · Mano de Héctor con el celular:** dedos en segmentos quebrados, el pulgar no se distingue, y la costura del codo se ve abierta. `all/f0441.png`, `h/z3.png` (441). Arreglo: curvar los dedos sobre el borde y tapar la unión del codo.
11. **0,00-1,27 y 22,27-23,67 · La punta de la burbuja le llega al Ruso al entrecejo**, casi a la ceja. `all/f0001.png`, `all/f0341.png`, `h/z1.png`. Arreglo: acortarla ~40 px para que toque apenas la cabeza.
12. **22,27-23,67, 11,13-12,60 y 47,53-49,07 · La burbuja muerde el borde de arriba del cartel "ATENDIDO POR SU DUEÑO".** En "El que cobra." importa más: el cartel es la mitad del chiste. `all/f0337.png`, `all/f0725.png`. Arreglo: burbujas 20-30 px más arriba, o cartel un poco más abajo.
13. **41,60-42,93 · El rótulo "$ 26.400 cobrado" tapa la fila de abajo de cajas y los pies.** Quedan cuatro cajas a la vista justo cuando se dice que llegaron las doce. `all/f0637.png`, `h/full5.jpg`. Arreglo: bajarlo ~110 px; hay lugar sobre el cordón. Las etiquetas "12 cajas" y "Quedan 6" también pisan la base de la pila: 30 px más abajo.
14. **5,47-7,27 y 8,80-10,67 · Las puntas de los dedos de Héctor y del Ruso se meten en las cajas.** `all/f0090.png`, `h/z1.png` (90). Arreglo: pila 10 cm más adelante o manos un poco más altas.
15. **1,33-1,47 y 37,93-38,07 · "No está." sale mientras Héctor todavía mira para adentro**, y la punta de la burbuja barre de un lado al otro con la cabeza. `all/f0021.png`, `all/f0570.png`, `h/c1.jpg`, `h/c7.jpg`. Arreglo: punta fija en el centro de la cabeza, o burbuja 0,1 s después.
16. **17,20-19,87 · Costado del camión: las juntas de los paneles se cortan alrededor del nombre**, como si el texto fuera un parche pegado, y una costura fina cruza la N de RUBÉN. `all/f0281.png`, `h/z5.png` (281). Arreglo: textura del texto con fondo transparente, o juntas corridas fuera del nombre.
17. **Varios · Cejas de Rubén:** un pedacito de párpado color piel asoma a través o por debajo de la ceja. `all/f0173.png`, `all/f0281.png`, `all/f0725.png`, `h/z5.png`, `h/z4.png`. Arreglo: adelantar la ceja o esconder el párpado abierto.
18. **40,60-42,93 y 47,47-49,07 · Los dos remates van en el mismo plano general, casi sin movimiento.** La repetición es el chiste y funciona; en el celular la cara del que remata es chica. `all/f0617.png`, `all/f0725.png`. Arreglo: push-in corto (8-12 %) hacia el que habla, solo en "El que paga." y "El que cobra.".
19. **Portada · El sello "DISTRIBUIDORAS" arranca en y~271**, 14 px por encima de la zona segura (285), por la esquina derecha girada. `portada.png`. Arreglo: bajarlo 20 px.

## Portada
Pasa, con 3, 4 y 19 por corregir. Héctor, el Ruso y las cajas llenan la mitad de arriba; "¿Y el que paga?" se lee chica; la firma queda en y~1612, adentro; sin restos de subtítulos.

## Sin sonido
Se entiende entero: el cartel a pantalla llena explica el chiste, el pulso verde del bolsillo dice que el celular es de él y las tres pantallas cuentan la solución. El punto débil es 1.

## Qué está bien
- Cuadro 0 en situación, con rubro y burbuja legibles.
- El encuadre repetido funciona: cambian el día, las cajas y el hombre.
- Interfaces grandes, con pocos textos, legibles a 360 px.
- Los nombres coinciden (Súper Héctor, Distribuidora Rubén) y los montos también ($ 26.400); sin errores de ortografía.
- Cortes limpios: sin texto fantasma ni cuadros vacíos; el círculo que abre la parte 2 no nace sobre una cara.
