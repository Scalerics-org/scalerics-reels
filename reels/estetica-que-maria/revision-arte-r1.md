# estetica-que-maria · revisión de arte r1 (independiente, sobre el mp4 de 15 fps y portada.png)

Cuadros en `partes/tmp/arte-r1/`: `f/NNNN.jpg` = cuadro suelto (segundo = N/15) · `z/` = ampliaciones · `h/q*` = cada 0,25 s · `h/c*` = cortes · `h/e*` = todos los cuadros con personajes.
Método: hojas cada 0,25 s, cuadro por cuadro en los cortes y ampliaciones de lo dudoso. A 15 fps: un defecto de 1 cuadro a 30 fps puede haberse escapado; repetir en el render final.

**Veredicto: no se entrega todavía.** 4 altas, 14 medias, 12 bajas.

## Altas
- **A1 · 5,80-7,13 · el cuaderno ya dice "Mario".** En el inserto grande la última letra se lee como o con una colita: la vuelta es redonda y cerrada, la cola queda separada y termina en el aire, y al lado hay dos "a" (Carla, Mar) bien distintas para comparar. Sin sonido, el cartel "Acá dice María." queda contradicho por la imagen y se quema el remate de 22 s. La tinta sí es la misma en las dos escenas: eso funciona. Sugerencia: en `LETRA.o`, pegar la cola al costado de la vuelta y bajarla hasta el renglón con el mismo pie que la "a" (hoy termina a 0,25 de altura); hacer la "a" de "Mar" un poco más parecida. En P5 alcanza con el trazo verde. Probarlo mostrando solo el inserto, sin contexto. `z/z6.jpg` (6,00 y 22,53), `f/0090.jpg`
- **A2 · 8,40-8,47 · María José con los ojos en blanco**, sin pupilas ni párpado, en dos cuadros seguidos, al centro del plano. Causa no determinada; revisar su parpadeo en P2. `z/z1.jpg`, `f/0126.jpg`, `f/0127.jpg`
- **A3 · 12,67-13,07, 15,7 y 42,13-48,8 · el dintel del gabinete titila**: rayas negras y beige que cambian en cada cuadro (dos caras en el mismo plano, z-fighting). Se ve arriba de la puerta y de las burbujas. Sugerencia: separar 1-2 cm el canto del marco y el de la pared. `z/z8.jpg`, `z/z2.jpg` (15,73 y 45,47)
- **A4 · 43,07-44,87 · la puerta del gabinete está cerrada detrás de Lorena** mientras le habla a María del Carmen, que está parada en esa puerta abierta (antes en 43,00 y después en 44,93). Causa: `08-render.js` l. 37 abre `HOJA` en Q4, Q4b y Q4r, pero no en Q4l. `z/z7.jpg` (43,07), `f/0646.jpg`

## Medias
- **M1 · 1,07-1,67 · manos en caras ajenas.** La palma de María José queda pegada a la mejilla de María del Carmen, y la de María del Carmen al mentón de Lorena. En 1,47 la mano de María José queda suelta sobre el brazo bordó, sin antebrazo visible. Sugerencia: manos más bajas o hacia adelante, o solo una la levanta. `z/z9.jpg` (1,20 y 1,40), `z/z1.jpg` (1,47)
- **M2 · 7,20-7,60 · la salida de María del Carmen es confusa.** Cruza por detrás de la cabeza de Lorena, con la cara tapada, y al girar asoma una placa blanca lisa y puntiaguda del pelo. Vale es solo una mancha verde. No se entiende que se la lleva al gabinete. Sugerencia: que salga por un lado libre con Vale a la vista, y cubrir la nuca con ondas. `z/z7.jpg` (7,53 y 7,60)
- **M3 · 7,5-9,5 · no se ve bien quién habla.** La cara de María Noel queda encimada con la de María José y su boca asoma apenas en el borde. Lo que se ve de frente es la boca cerrada de María José. Sugerencia: separarlas unos 15 cm y girar a María Noel hacia cámara. `h/e01.jpg`, `f/0135.jpg`
- **M4 · 13,0-16,5 y 42,5-48,9 · la mascarilla tiene restos sueltos**: pedazos verdes y un arco blanco (la vincha) asoman detrás de las orejas, y los cachetes marrones se ven a través de la crema. Sugerencia: recortar la cáscara antes de las orejas, ocultar las mejillas con la mascarilla puesta y ajustar la vincha al pelo. `z/z2.jpg` (13,47-15,47), `z/z8.jpg`
- **M5 · 13,53-14,5 · brazo raro de María del Carmen en "Divina."**: el codo sale hacia afuera, el puño vuelve contra el cuerpo y tapa el bol de Vale. Sugerencia: mano abierta hacia la cara o brazos quietos. `z/z7.jpg` (13,73), `z/z2.jpg` (14,00)
- **M6 · 16,60-18,33 · sin sonido se entiende quiénes se van, pero no por qué.** Se reconocen por el pelo y la blusa, pero van de espaldas, sin un gesto de enojo, y ya no está la línea "La mascarilla era mía.". El "$ 3.200" no dice de qué es. Sugerencia: "Se fueron 2 sin atenderse" / "- $ 3.200", y que María José gire la cabeza con mala cara antes de salir. `h/m2.jpg`
- **M7 · 19,0-20,9 y 23,67-24,0 · el antebrazo de Mario atraviesa la manga de Lorena.** Sugerencia: separarlos en el banco o cerrar los codos. `z/z7.jpg` (19,73), `z/z3.jpg`
- **M8 · 21,67-22,0 y 50,27-52,3 · los lentes de Mario se meten en otra cabeza**: en el pelo de Lorena justo en "Mario." (el aro queda cortado) y en la cara de María Noel en el cierre. Sugerencia: alejar a Mario unos 10 cm en los dos planos. `z/z7.jpg` (21,80), `z/z9.jpg` (50,27)
- **M9 · 23,63-24,05 · la reacción de los tres dura 0,4 s y no se lee.** Vale aparece de golpe, de perfil, con el pelo metido en el de Lorena, y no se ve que asienta. Sugerencia: llevarla a 0,8 s o sacar a Vale. `z/z9.jpg` (23,67), `z/z5.jpg` (23,73)
- **M10 · 26,27-28,8 · "Las tres ya está." confunde leído**: después de tres mujeres, "las tres" parece ser ellas. Sugerencia: que la burbuja diga "¿15:00? Ocupado." y "16:00, entonces.", o mostrar el celular desde la primera frase. `h/c06.jpg`
- **M11 · 34,33-36,0 · "Con o." con Mario de perfil total**: un solo ojo y la boca casi escondida. Además salta de estar parándose junto al banco (34,33) a estar de pie junto a Lorena (34,40). Sugerencia: 3/4 a cámara y cortar cuando ya terminó de pararse. `z/z4.jpg`, `h/c08.jpg`
- **M12 · 36,07-38,87 · la agenda deja vacío el cuarto de abajo**, y el rótulo "Quién, para qué y cuánto dura" es chico y está pegado al borde de la tablet. En 36,80 la fila de María del Carmen entra por encima del marco y se corta contra la pantalla. Sugerencia: agrandar el rótulo al ancho de la tablet y recortar las filas a la pantalla. `h/m1.jpg`, `z/z9.jpg` (36,80)
- **M13 · 7,2-10,5, 32,5-34,3 y 38,9-42,1 · personajes chicos y franjas vacías**: pared lisa en el 30 % de arriba, alfombra o mesita en el tercio de abajo. En Q2 y Q3 hay dos figuras chicas en un plano casi vacío. Se puede conservar el encuadre de P1 en Q2, pero cerrando con un push-in. `h/c08.jpg`, `h/c09.jpg`, `h/e01.jpg`
- **M14 · 48,93-52,3 · el chiste del cierre casi no se ve.** La cabeza de Lorena tapa media cara de María José, María Noel queda pegada a su pelo y Mario se corta a la derecha. Sobran el 20 % de arriba y la franja navy de abajo. Sugerencia: Lorena más chica o más baja, el grupo más abierto y más alto. `h/c11.jpg`, `h/q20.jpg`

## Bajas
- B1 · 0,0-0,9 y 18,40 · mota verde (la gomita) asomando en el pelo de Lorena. `z/z1.jpg`, `z/z9.jpg`
- B2 · 1,33-1,40 · María Noel con los ojos cerrados durante su "¡Yo!". `h/e00.jpg`
- B3 · 10,2-10,5 y 18,4-22,0 · mechón de Lorena terminado en astilla, suelto junto a la mejilla. `z/z3.jpg` (20,00)
- B4 · 10,13, 15,13, 21,67 y 23,73 · giros de cabeza que a 15 fps saltan en un cuadro; mirar a 30 fps. `h/e02.jpg`, `h/e03.jpg`
- B5 · 15,53-15,60 · María del Carmen parpadea en medio de "yo venía a depilarme" (también Mario en 19,73-19,80). `h/e03.jpg`
- B6 · 16,60-16,67 · la cabeza de María José tocando el borde derecho. `f/0249.jpg`
- B7 · 17,3-18,3 · "$ 3.200" en rojo apagado sobre navy: poco contraste para el dato clave; aclarar el rojo. `z/p1.jpg`
- B8 · 18,9-24,0 · la boca cerrada de Mario es una barra marrón bajo la nariz: parece bigote (el plan lo quería sin). `z/z7.jpg` (21,80)
- B9 · 24,07-24,20 · cartel verde casi vacío con letras como astillas. `h/c05.jpg`
- B10 · 25,93 · el círculo de transición se abre sobre un ojo de María Noel, en medio del texto. `h/c06.jpg`
- B11 · 48,07-48,87 · el pincel que levanta Vale queda tapado por el marco. `z/z5.jpg` (48,53)
- B12 · 50,67-52,3 · la tarjeta de scalerics.com pegada a la de MARÍA y más ancha; "scalerics.com" chico para ser el dato final. `h/q20.jpg`

## ¿Se entiende sin sonido?
- **Maria / Mario:** la revelación es clara (acercamiento, trazo verde, carteles "a" y "o") y es la misma tinta. El problema es el anterior: se lee "Mario" ya en 6 s (A1). Nadie señala a Mario antes; el dedo que alza en 11,6-12,4 es una pista justa.
- **Quién habla:** claro en los primeros planos, el gabinete y P5. Flojo en 7,5-9,5 (M3) y en "Con o." (M11).
- **Quién se fue y por qué:** quiénes, sí; por qué, a medias (M6). A María del Carmen no se la ve irse al gabinete (M2).
- **La solución:** clara: "Falta el apellido", la confirmación, la agenda, "Una María por vez" y "Se fueron: 0".
- **Ortografía:** sin errores en burbujas, carteles ni pantallas. "Maria" sin tilde en el cuaderno es a propósito.

## Portada
Sirve: escena llena la mitad de arriba, "¿Qué María?" se lee de un vistazo, sello correcto, todo dentro del recorte 4:5, sin texto del video asomando y sin quemar el remate. Detalles bajos: Mario cortado a la derecha, la palma de María del Carmen pegada al mentón de Lorena, y "Miércoles, 15:00." parte en dos líneas y tapa el cuaderno. `z/p1.jpg`
