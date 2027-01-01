# Revisión de arte · ronda 1 · parrilla-diez-minutos

MP4 revisado: `renders/parrilla-diez-minutos-final.mp4` (1080x1920, 15 fps, 52,8 s, 792 cuadros) y `portada.png`. Cuadros cada 0,25 s, cuadros seguidos alrededor de los cortes y movimientos, y ampliaciones de caras, manos, sentados y textos.
Rutas relativas a `renders/qa-arte-r1/`. `full/fNNNN.jpg` = cuadro completo (NNNN = segundo x 15 + 1); `s/*.jpg` = ampliaciones y tiras.
Límite: a 15 fps no se ven los cuadros intermedios; los defectos 7 y 8 hay que volver a mirarlos en el render de 30.

**Conteo: 0 ALTA · 8 MEDIA · 9 BAJA.** Ninguno impide entregar por sí solo; 1, 2 y 3 son los que más conviene corregir antes del render final.

## ALTA
Ninguna.

## MEDIA
1. **38,40-38,67 · "Tu mesa está lista" dura 5 cuadros (0,33 s).** Es el momento en que el producto funciona y no da tiempo a leerlo: el aviso salta, y en 38,73 ya no está. `full/f0577.jpg` a `full/f0581.jpg`, tira `s/aviso.jpg`.
   Arreglo: aviso quieto 0,9-1,0 s antes de que Walter se pare. Entra ya en 38,33, y los ~0,5 s que faltan salen de la tablet "Avisado" y de la cola de "¡Somos nosotros!".
2. **8,07-9,53 · A Fabián se le rompe la boca mientras pregunta "¿cuánto les digo?".** De perfil, la boca queda hundida en la cara: se ven dos astillas bordó sueltas, y no se lo ve hablar. `full/f0122.jpg`, `full/f0144.jpg`; ampliados `s/Zb.jpg` (arriba, centro), `s/Zk.jpg` (abajo, izquierda).
   Arreglo: girar la cabeza ~25° menos hacia Raúl (que se vean los dos ojos) o adelantar la boca sobre la superficie en ese plano.
3. **9,8-10,5 y 47,87-49,87 · El dedo atraviesa el pocillo y asoma en el café.** Una bolita de piel flota adentro de la taza, y el asa termina cortada contra la mano. Pasa en los dos primeros planos, incluido el remate final. `full/f0149.jpg`, `full/f0720.jpg`, `full/f0735.jpg`; ampliados `s/Zk.jpg` (arriba, izquierda), `s/Zh.jpg` (arriba).
   Arreglo: correr la mano ~3 cm hacia afuera, sobre el asa, y revisar también el plano a tres (45,2-46,1).
4. **9,8-10,5 · A Pérez el codo le sale por la manga.** El antebrazo apoyado atraviesa la tela celeste con un borde dentado y una punta de piel. Es primer plano. `full/f0149.jpg`, `s/Zb.jpg` (abajo, izquierda).
   Arreglo: manga larga para Pérez, o bajar el radio del antebrazo y esconder el codo debajo de la manga.
5. **26,5-27,4 · Fabián no señala el caballete.** Dice "Anotate acá." con el puño cerrado vuelto hacia su propio pecho, y detrás de la mano asoma el muñón blanco de la manga. El "acá" queda sin destino. `full/f0400.jpg`, `s/Ze.jpg` (arriba, izquierda).
   Arreglo: brazo extendido hacia la derecha, mano abierta (la de Leandro ya existe) apuntando al cartel, y que Walter y Susana lo miren.
6. **4,73-6,33 y portada · El cuello de Leandro está desgarrado.** La camisa blanca sale por la campera en puntas irregulares y el cuello se corta a la mitad. En la portada está a la vista, a la derecha. `full/f0088.jpg`, `s/Zk.jpg` (arriba, centro y derecha).
   Arreglo: agrandar la campera ~3 % o achicar la camisa, cerrar el anillo del cuello y rehacer `portada-src/fondo-limpio.png`.
7. **40,27 · La puerta atraviesa a Fabián.** Las hojas abren hacia adentro con él parado detrás: pelo, cara y chaleco quedan delante del marco y las dos manijas verdes le salen del pecho. Con 30 fps serán 2-3 cuadros; P7 usa la misma apertura (15,53-15,60). `full/f0605.jpg`, `s/Zh.jpg` (abajo, centro), tira `s/puertas.jpg`.
   Arreglo: Fabián arranca 0,6 m más atrás y avanza cuando las hojas ya pasaron, en P7 y en Q4.
8. **32,93 y 34,0 · Raúl y Fabián aparecen de la nada en la puerta.** En un cuadro no están y en el siguiente ya están enteros dentro del vano, Fabián en el aire. El guion pide que se asomen, y el chiste vive de eso. `full/f0494.jpg` contra `full/f0495.jpg`; `full/f0510.jpg` contra `full/f0511.jpg`; tira `s/puertas.jpg`.
   Arreglo: que entren caminando desde atrás del marco, 0,25-0,3 s, con los pies en el piso.

## BAJA
9. **17,67-18,87 · La caja de pizza flota sola** delante de Fabián, sin manos que la sostengan, y parece que la tiene él. `full/f0275.jpg`, `s/Zd.jpg` (abajo, derecha). Arreglo: sumar las manos de Susana en los bordes o bajar la caja hasta que asome solo la pizza.
10. **43,47-46,13 · La mano de Susana no toca el pocillo**: el puño queda arriba del borde, al lado del asa. `full/f0664.jpg`, `s/Zh.jpg` (abajo, izquierda). Arreglo: bajarla al asa o apoyarla en la mesa.
11. **11,93-13,27 · Walter tiene el celular delante del ojo, no en la oreja.** La losa negra le tapa el costado de la cara. `full/f0190.jpg`, `s/Zb.jpg` (abajo, derecha). Arreglo: llevarlo ~6 cm hacia atrás y girarlo.
12. **14,67 y 41,47 · Al levantar la mano para "¡Acá!", el puño pasa pegado a la cara** y tapa la oreja un cuadro. `full/f0221.jpg`, `full/f0623.jpg`, tira `s/brazo.jpg`. Arreglo: abrir el codo hacia afuera en la subida.
13. **0,0-8,0 y 25,1-32,7 · La mano de Fabián no agarra la puerta.** El puño queda en el aire al lado de la hoja, como un saludo; se nota en el plano medio (6,4-8,0). `full/f0105.jpg`, `s/Zb.jpg` (arriba, izquierda). Arreglo: apoyarlo en el canto o en la manija.
14. **2,53-6,33 · El chaleco de Héctor tiene los bordes dentados** en los hombros y abajo. `full/f0045.jpg`, `s/Za.jpg` (arriba, derecha). Arreglo: el mismo ajuste que el de Leandro.
15. **42,07-43,4 · El rótulo muestra "$ 13.500" cobrados con una sola mesa sentada.** En pantalla son dos personas y no está el "9 personas" de la parte 1, así que la cifra no se ata. `full/f0650.jpg`. Arreglo: cambiar "No se fueron." por "3 grupos, 9 personas." o sumar ese renglón.
16. **49,93-51,0 · El tercio de abajo del cierre es azul liso** hasta que entra "scalerics.com". `full/f0750.jpg`. Arreglo: entrar la línea final 0,4 s antes o bajar la tarjeta ~80 px.
17. **46,27-46,67 · Raúl gira la cabeza de un perfil al otro en 4 cuadros**, y en el medio queda sin boca visible debajo del bigote. `full/f0696.jpg` a `full/f0702.jpg`, tira `s/c_q5r.jpg`. Arreglo: 0,15 s más por giro.

## Portada
Pasa: los seis personajes llenan la mitad de arriba, "¿Cuánto falta?" se lee grande, "Sábado, 21:50." y el sello también, todo dentro de la zona 285-1635, sin restos del video. Hereda el defecto 6.

## Sin sonido
Se entiende entero: la gente crece, el reloj corre y "Faltan: 10 min" no se mueve; el cafecito; los grupos se van; la pizza; "Diez minutos."; $ 13.500; el código; "3 mesas antes que vos"; la vereda vacía y "Están todos."; la mesa; Raúl preguntando con las sillas dadas vuelta. El eslabón débil es el aviso (defecto 1). "¡Somos nosotros!" lo salva a medias.

## Qué está bien
- El encuadre repetido de la vereda funciona: cada corte suma gente y cambia la hora, y el chiste se lee solo.
- Cuadro 0 en situación, con "PARRILLAS" y la burbuja legibles.
- Sentados con rodillas, pantorrillas y pies, en el banco y en la mesa.
- Celular y tablet grandes, legibles, sin errores de ortografía; el "3" queda quieto 1,4 s.
- El espejo entre Pérez y Walter (mismo lugar, mismo pocillo) se reconoce.
- Burbujas con la cola al que habla, chips estables, cartel verde limpio y transición en círculo sin cuadros vacíos.
