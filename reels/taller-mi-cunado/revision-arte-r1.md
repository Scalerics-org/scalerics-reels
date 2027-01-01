# Revisión de arte · ronda 1 · taller-mi-cunado

MP4 revisado: `renders/taller-mi-cunado-final.mp4` (1080x1920, 15 fps, 51,9 s, 779 cuadros) y `portada.png`. Cuadros cada 0,25 s, tiras alrededor de los cortes y cambios, y ampliaciones de manos, caras y textos.
Rutas relativas a `renders/rev/arte/`. `f/NNNN.png` = cuadro completo (NNNN = segundo x 15 + 1); `h/*.jpg` = hojas (`h/z1.png` = ampliaciones).
Límites: a 15 fps no se ven los cuadros intermedios; los defectos 1, 2 y 4 hay que volver a mirarlos en el render de 30. Solo imagen: no se escuchó el sonido.

**Conteo: 0 ALTA · 8 MEDIA · 12 BAJA.**
**Veredicto: una ronda de corrección antes del render final.** Lo que más conviene arreglar es 1 (el baúl), 2 y 3 (Walter y el cuñado en el remate).

## ALTA
Ninguna.

## MEDIA
1. **15,00-15,27 · Al abrir el portón la luz pega un salto, y el brazo no levanta nada.** En 15,00 chapa, mano y piso están bañados de verde; en 15,07 y 15,13 todo pasa a violeta liso (la mano, de oliva a marrón rojizo) y en 15,20 vuelve el verde. Es un parpadeo de ~0,15 s en el momento de la revelación. Además la mano va con el índice estirado, como señalando, apoyada sobre la chapa: no agarra el borde. `f/0226.png` a `f/0229.png`, tira `h/t3.jpg`, ampliado `h/z1.png` (226 y 228).
   Arreglo: que la luz verde no dependa del ángulo del portón (o que la chapa no la tape mientras gira); mano cerrada sobre el borde de abajo; apertura de 0,35-0,4 s.
2. **46,60-46,80 · Walter aparece de golpe y la nariz del cuñado le queda metida en la cara.** En 46,60 no está y en 46,67 ya está entero detrás de él; en 46,67-46,73 los perfiles se superponen y parece un beso. En el mismo cuadro (46,53 a 46,60) el celular pasa de estar en alto a estar abajo. `f/0699.png` a `f/0702.png`, tira `h/cn.jpg`, ampliado `h/z1.png` (700 y 701).
   Arreglo: primero asoma la cabeza por detrás del hombro, separada de la cara del cuñado, 0,3 s de entrada; el cuñado gira ~25° menos; bajar el celular en 0,2 s.
3. **46,67-48,80 · La mano del cuñado con el celular queda sobre el muslo de Walter.** Es una mano abierta, grande, con la muñeca quebrada, y se lee como que lo está tocando. Son más de 2 s, en el remate final. `f/0712.png`, `f/0731.png`, `h/g4.jpg`, ampliado `h/z1.png` (731).
   Arreglo: dejarle el celular contra el pecho, o bajar el brazo por el lado de afuera; o correr a Walter ~15 cm a la derecha.
4. **6,73-7,20 · Inserto de la batería: los brazos de Maxi son dos muñones.** Se ven dos pedazos marrones a los costados, sin manos ni dedos, como orejas; en 7,20 se hunden en la chapa del vano y después ya no están. `f/0102.png`, `f/0109.png`, `h/t1.jpg`, ampliado `h/z1.png` (103).
   Arreglo: usar las manos de `04b-manos.js` tomando la manija o los costados, y que salgan de cuadro hacia arriba después del clac.
5. **12,13-12,60 · No se entiende que Maxi apaga la luz.** El puño está quieto, pegado a la sien, y parece que se rasca la cabeza. La cuerda es una línea crema finita sobre pared y panel claros, y no se ve ningún tirón antes del apagón. `f/0183.png`, `f/0189.png`, `h/t2.jpg`, ampliado `h/z1.png` (189).
   Arreglo: mano 15 cm más afuera, a la altura de la frente, un tirón visible hacia abajo (0,15 s) y cuerda más gruesa, en navy.
6. **12,80-14,80 · A oscuras no se leen las caras de quien habla.** La de Maxi queda casi negra rojiza, girada, y en "Jefe… ¿y esa luz?" apenas se ve la boca; Óscar, igual. En un celular con poco brillo quedan solo los ojos. `f/0200.png`, `f/0212.png`, `f/0217.png`, `h/r1.jpg`.
   Arreglo: subir el relleno frontal azulado ~40 % solo en este plano, o que `LUZ_C` les pegue de frente, y girar la cabeza de Maxi ~20° hacia la cámara.
7. **10,60-11,00 · La cabeza de Maxi se pega a Óscar.** Al agacharse, el pelo le tapa la mejilla y la nariz y la boca tocan el mate: parece que toma de él. `f/0160.png`, `f/0163.png`, `h/t2.jpg`, ampliado `h/z1.png` (163).
   Arreglo: que baje mirando al frente, como en P3, o correrlo ~20 cm a la izquierda.
8. **28,73-31,20 · El celular de Maxi está encajado debajo del mentón y no apunta al parlante.** Toca la mandíbula, tapa el cuello, y el antebrazo termina en un bulto debajo. Él está entre la cámara del celular y el parlante, que le queda atrás, así que no puede estar filmando lo que muestra la pantalla. `f/0440.png`, `f/0458.png`, `h/g3.jpg`, ampliado `h/z1.png` (440).
   Arreglo: brazo extendido hacia el costado, celular a la altura del hombro y apuntado al cono visible, despegado de la cara.

## BAJA
9. **17,70-20,77 · "$ 8.000 sin cobrar" va al ras del recuadro** por los dos lados, mientras el resto de los rótulos tiene aire. `f/0270.png`, `h/z1.png` (270). Arreglo: 6-8 % menos de cuerpo.
10. **17,67-18,60 y 20,13-20,73 · Las caras salen de un verde oliva enfermizo.** En el primer plano de Óscar, bigote y boca oscuros se leen como dos bigotes. `f/0310.png`, `h/g3.jpg`. Arreglo: bajar un tercio la luz verde de las caras y aclarar la boca.
11. **32,33-33,93 · El mensaje tiene seis renglones y dura 1,6 s.** Se llega al título y al precio, no a todo. `f/0487.png`, `h/g7.jpg`. Arreglo: ~0,4 s más, tomados de la cocina o de los botones.
12. **32,33-37,87 · La miniatura del video parece un casete**: dos círculos, rectángulo y el ▶ en el medio; "0:12" se sale del marco. `f/0487.png`, `f/0532.png`. Arreglo: usar un cuadro del 3D de Q2, o sumar patente y paragolpes.
13. **47,93-48,80 · La burbuja "Tiene auto." sigue puesta mientras late la luz** y tapa el borde de arriba de la luneta. `f/0731.png`, `h/co.jpg`. Arreglo: sacarla en 47,9.
14. **43,67-48,80 · El cuñado está contra el borde izquierdo**: codo cortado y, al final, también la oreja y el pelo. El codo de Walter también se corta en P1 y P3-P4. `f/0712.png`, `f/0731.png`. Arreglo: 8-10 cm hacia adentro.
15. **4,60-6,60 · Tester de Óscar:** un dedo atraviesa la base del aparato y la punta negra le toca la barba. `f/0084.png`, `h/z1.png` (84). Arreglo: bajar las puntas ~5 cm y correr la mano.
16. **17,67-18,60 · El piñón del burro toca el alternador**: parecen una sola pieza. `f/0270.png`, `h/g3.jpg`. Arreglo: separarlos ~6 cm.
17. **8,80-10,13 y 11,27-12,07 · La etiqueta de la pieza tapa el mate y la mano de Óscar.** `f/0136.png`, `f/0170.png`, `h/r1.jpg`. Arreglo: bajarla ~60 px.
18. **0,00-1,33 · "TALLERES" no está centrado en su recuadro**: la S casi toca el borde derecho y a la izquierda sobra. `f/0001.png`, `h/z1.png` (1). Arreglo: compensar el espaciado de la última letra.
19. **50,07-51,87 · Entre las dos tarjetas del cierre asoma un pedazo de mano.** `f/0775.png`, `h/g5.jpg`, `h/z1.png` (775). Arreglo: esconder ese brazo o juntar las tarjetas.
20. **Portada · Restos de la patente ("S", "7") asoman a los lados de la batería**, a medio desvanecer. `h/port.png`. Arreglo: ocultar la patente en la pose "PORT".

## Portada
Pasa: los tres personajes y la batería llenan la mitad de arriba; "Mi cuñado dice: ¡Es la batería!" se lee de un vistazo; sello y título dentro de 285-1635 (solo la firma "SCALERICS" queda apenas debajo, y~1655); sin restos de subtítulos.

## Sin sonido
Se entiende entero. El eslabón débil es el apagón (defecto 5): se ve que oscurece, no por qué.

## Qué está bien
- El encuadre repetido funciona: cambian el día, la fila de piezas y el hombre, y el chiste se lee solo.
- Cuadro 0 en situación, con rubro y burbuja legibles.
- El parlante llena la pantalla y se entiende al instante.
- "Yo te dije." entra limpio y queda solo ~0,85 s.
- Burbujas con la cola al que habla; sin errores de ortografía en pantalla; sin cuadros vacíos ni texto fantasma en los cortes revisados.
