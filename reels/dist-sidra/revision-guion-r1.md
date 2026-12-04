# dist-sidra · revisión de guion y datos · ronda 1

Revisor independiente (no lo construí). Leí CLAUDE.md, guion.txt, plan.md (versión recortada), fuentes.md,
descripcion.txt, portada.json, NOTAS-constructor.md, partes/*.txt, partes/rec/medidas.tsv, gen.mjs, assets/tres.js
(globos, rótulos, celulares, tablet, panel, etiquetas, carteles del set) y las hojas renders/snap/r1 (cada 0,5 s del
preview, no un render final). Tiempos reales: assets/tiempos3d.js (DUR 49,8 · P1 24,28 · P2 26,37).

Lo que está bien: DISTRIBUIDORAS + "1 de diciembre." enteros en el cuadro 0 sobre la escena en curso; cartel sin
"Scalerics"; "Comentá RESERVA" en pantalla (46,39), en la voz (r5) y en la 1.ª línea de descripcion.txt, con la línea de
videollamada antes de los hashtags; sin marcas, logos ni colores ajenos (Súper Héctor, Rotisería Graciela, Cafetería
Marta, Distribuidora Rubén inventados); sin "bot", sin rayas largas, sin emojis en texto visible; voseo correcto en
burbujas y tarjeta ("apartás", "cargá", "Comentá", "Mandame", "prometés"); plural en descripcion ("Hacemos"); ninguna
cifra presentada como estadística, todas son del caso y están en fuentes.md; reserva de stock con disponible = stock −
reservado está respaldada (PrestaShop, SAP, IBM, Dux). Los remates pegan: "Tranquilo, jefe. Le queda un costado." es el
vendedor que todo dueño tiene, y "¿Te vendo?" sentado en cajas ajenas es un buen remate del remate; "¿Te vendo pan
dulce?" lo devuelve bien en la parte 2. Un dueño de distribuidora se lo manda a otro: sí, si se arreglan los números.

## Defectos

1. **ALTA · 22,98-24,28 · assets/tres.js l. 1299 (ROTU.plata) · los números del rótulo no cierran.** Dice "Graciela y
   Marta: sin sidra · 200 cajas sin vender: $ 180.000 · Héctor, con otro proveedor". Si Héctor se fue a otro proveedor y
   Graciela y Marta se quedaron sin sidra, el pallet de 100 cajas no fue para nadie: se perderían 300, no 200. Para que
   cierre 200 × $ 900 = $ 180.000, una de las dos tiene que haberse llevado el pallet. Cambiar a, por ejemplo:
   "Marta: sin sidra" / "Héctor: con otro proveedor" / "Ventas perdidas: 200 cajas · $ 180.000" (o "200 cajas que no
   vendiste"). "Sin vender" suena a stock parado, y esas cajas nunca estuvieron en el depósito. Actualizar fuentes.md y
   guion.txt con el mismo texto.

2. **ALTA (hasta que alguien lo escuche) · 19,00 y 40,67 · voz h2 (partes/rec/11-hector-a, atempo 1,12) · "¿y mi
   sidra?" puede sonar "¿y mi sida?".** El STT oye "me sida" o "misil" en las 6 tomas (11-a/b/c y 11b-a/b/c). En Uruguay,
   "mi sida" es un chiste involuntario que se lleva todos los comentarios, y el audio va dos veces (P5 y Q5), además de ser
   la frase de la portada. Que alguien lo escuche a velocidad normal. Si no se puede asegurar, regenerar con otra
   redacción, que el remate no cambia: "Rubén, ¿y la sidra?" o "Rubén, ¿y mi pallet?". Otra opción es sacar el atempo
   1,12, que es lo que más se come la "r" de "dr".

3. **MEDIA-ALTA · 39,24-46,33 (frames r1 78-90) · assets/tres.js l. 1148 (dibujarMon) · el panel contradice a la
   escena.** El 23 de diciembre a las 7:00 el panel dice "Entregadas a tiempo: 38 de 38", y en Q5, con ese mismo monitor
   en cuadro al lado de Rubén, la sidra de Héctor está "En el camión" y el celular dice "En camino ✓". Todavía no se
   entregó. Cambiar la fila a "Listos para entregar: 38 de 38" o "Con stock: 38 de 38" (o "Completos"), o bien mover el
   panel a la tarde del 23.

4. **MEDIA-ALTA · 39,24-46,33 (frames r1 78-90) · assets/tres.js l. 242-248 (calendario de pared de la oficina, que viene
   de dist-armado) · el calendario dice "DICIEMBRE · 1" en las escenas del 23.** Se lee grande arriba del monitor justo
   cuando el chip dice "23 de diciembre". Poner la hoja de arriba en 23, o sacar el calendario de Q4m y Q5. Revisar
   también Q3i y el cierre, por si asoma.

5. **MEDIA · 36,89-38,39 · tres.js l. 1306 (ROTU.avisa) · "avisa el 9, no el 23" no coincide con lo que se ve el 3.** En
   Q2 (3 de diciembre) la tarjeta ya dice "Sin stock: aviso a Rubén ✓" para Graciela, así que el primer aviso de que
   falta es el 3, no el 9. Cambiar a "Si prometiste más de lo que hay, / te avisa a tiempo, no el 23" (o "avisa al
   prometer, no el 23"). De paso, "pasa lo que hay" se entiende mejor como "supera lo que hay".

6. **MEDIA · 15,43-16,31 y 10,12-10,79 · tres.js l. 1780-1781 · los dos rótulos que cuentan el dolor duran menos de un
   segundo.** "Prometidas: 300 cajas · Hay: 100" está 0,88 s y "1 pallet · 100 cajas" 0,67 s. El plan pide ≥ 1,2 s por
   rótulo, y sin sonido son lo único que dice "tres promesas, un pallet". Estirar "prom" hasta T.n3 (16,71) o hasta que
   arranque "Le queda un costado" (≈ 1,3 s, sin tocar la pausa del remate) y "uno" hasta ≥ 1,0 s (puede seguir sobre el
   arranque de P4 en la esquina). Igual para "plata" (1,3 s y tres renglones a 46 px): si el punto 1 lo deja en dos
   renglones, se lee en ese tiempo.

7. **MEDIA · 18,92-21,56 · gen.mjs l. 61 (T.h3 = fin("h2") + 0,05) · "¿y mi sidra?" y "Conseguí en otro lado." van
   pegados.** Con el recorte de "Héctor…" de Rubén, Héctor se pregunta y se contesta en 0,05 s, y se pierde el beat
   (la cara de Rubén sin respuesta). Dejar 0,35-0,45 s de silencio entre h2 y h3 con Rubén mirando el pallet o abriendo
   la boca sin decir nada. Es mudo, así que no suma palabras; si hace falta el tiempo, sacarlo de la cola del rótulo de
   plata.

8. **MEDIA · 31,84-34,73 (frames r1 64-68) · Q2 · no se sabe quién habla ni a quién.** Q2 entra directo al celular: la
   burbuja "Esa es de Héctor. Te reservo otra." no tiene personaje en cuadro, y "Rotisería Graciela" aparece recién en
   34,13, 0,6 s antes del corte. Sin sonido, no se entiende que es Nico contestándole a Graciela. Opciones: un rótulo o
   nombre en la burbuja ("Nico → Graciela"), poner "Graciela pide 100 cajas" en la cabecera del celular desde 31,84, o
   adelantar el toque para que "A pedido · Rotisería Graciela" quede ≥ 1,2 s.

9. **MEDIA · todo el reel · CLAUDE.md "ANTES QUE TODO" 3 · la solución ocupa el 47 %, y la solución pura el 40 %.** Parte 2
   + cierre: 23,43 s de 49,8 (47 %). Sin el cierre, Q1-Q5i suman 19,96 s (40 %). La regla pide la mitad o más. Si el
   coordinador lo acepta por el tope de 50 s, que quede anotado. Si no, lo más barato es recortar 1-1,5 s de la parte 1
   (la cola del rótulo de plata y la entrada de P5) o subir Q4m a 1,8 s.

10. **MEDIA · 10,89 · voz r2 (07-ruben-b, atempo 1,1) · el STT oye "Darío, carga la de Thor".** Si "Héctor" suena
    "Thor", la cadena "¿Héctor? Es de Marta." pierde el arranque. Escucharlo; si confirma, probar 07-ruben-a/c o
    atempo 1,0. d3 ("vector de los 4 lados") es el STT pegando "De Héctor": baja.

11. **MEDIA-BAJA · portada.json · no está lista y apunta mal.** "t": 12,4 es de antes del recorte: ahora es la mitad del
    diálogo de P4, y la grúa pasó a 15,31-16,31. portada-src/ está vacía (falta fondo-limpio.png). Según las NOTAS, la
    grúa ya no muestra los tres cartones (solo HÉCTOR, y la cabeza de Rubén grande abajo), así que tampoco sirve la
    propuesta del plan. Mejor fondo: el plano general de P4 (≈ 12,0-14,5: Nico, Rubén con el mate, Darío y el pallet con
    HÉCTOR; frames r1 24-30) o Héctor sentado en las cajas grises (≈ 21,6-22,9). Los textos "23 de diciembre." / "¿Y mi
    sidra?" / DISTRIBUIDORAS cumplen el punto 7.

12. **BAJA · 32,19-34,73 · tres.js l. 1305 (ROTU.ve) · "Antes de prometer, ve lo que hay" se puede leer como imperativo
    de tuteo ("ve"), que en Uruguay no se usa.** Pasar a "Antes de prometer, / el vendedor ve lo que hay" o "Antes de
    prometer, / mirá lo que hay" (voseo).

13. **BAJA · 37,74-38,39 · tres.js l. 1071 · "Pedido ✓ · Llega el 15" promete más de lo que el sistema sabe.** fuentes.md
    dice que no se promete integración con proveedores, y el sistema no puede saber cuándo llega si el proveedor no lo
    confirma. Usar "Pedido enviado ✓ · Para el 15" o "Pedido ✓ · Pedido para el 15".

14. **BAJA · Rubén no es el picante.** Los dos remates son de Nico y de Héctor; Rubén hace de serio ("Es tuyo", "cargá la
    de Héctor") hasta "¿Te vendo pan dulce?". Funciona como comedia, pero 8d pide a Rubén diciendo lo que todos piensan.
    Si sobra un segundo mudo (punto 7), una mirada seca de Rubén al costado liso después de "Le queda un costado" le da su
    momento sin sumar voz.

15. **BAJA · 46,41 · voz r5 · el STT oye "Comenta reserva".** El STT no marca tildes (también oye "apartas"), así que
    probablemente esté bien, pero es la palabra del CTA: confirmar de oído que es "co-men-TÁ".

16. **BAJA · 34,73-36,79 · la tablet de Darío ("Reservar a pedido · Cafetería Marta · 100 cajas · Listo") no se lee en el
    cuadro.** Es lo único que muestra que Marta también quedó reservada. Un inserto de 0,6 s o el nombre más grande
    ayudaría; si no, que la lista de Q3i (Súper Héctor / Rotisería Graciela / Cafetería Marta, hoy a 40 px de lienzo) sea
    más grande.

17. **BAJA · ideas.md, calendario de publicación · el chiste se parece a dist-armado (03-12).** Héctor otra vez sentado
    arriba de mercadería de otro, con "¿descuento?" / "¿te vendo?", y Darío de vuelta. No publicarlo pegado a
    dist-armado ni a dist-camion.

18. **BAJA · descripcion.txt l. 2 · "Tres 'es tuyo'".** Solo Rubén dice "es tuyo"; Nico dice "Tuya. Palabra." y Darío
    "Ahora es suya.". Se entiende como figura, pero "Tres 'es tuyo' distintos" o "Tres promesas" es más exacto.

## Comprobaciones específicas pedidas
- La promesa muda de Marta se entiende sin sonido: sí, con reservas. Chip "9 de diciembre.", Marta con la bolsa señala
  el pallet, la burbuja "Ahora es suya." (sin voz) sale de Darío mientras escribe MARTA, y la órbita muestra
  MARTA/GRACIELA/liso. La órbita dura 0,9 s para 270°, así que HÉCTOR casi no se ve en ella (en r1 9,75 se ve MARTA,
  en 10,25 GRACIELA y en 10,75 el costado liso, con el fondo blanco del portón). Que sea la tercera se apoya en los
  chips 1/3/9; ver el punto 6 para darle tiempo al rótulo.
- "oyó:" contra el guion: coinciden h1, r1, g1, n1, n2, n3, h3 (13b), h4, narrador, n4 (16b), r4, h5 y r5 (sin
  tildes). Dudosos: h2 (punto 2), r2 (punto 10) y d3 (baja).
- Interfaz realizable: reservar con nombre, disponible/reservado, reservar a pedido con aviso, aviso de faltante y
  etiqueta impresa son cosas que se hacen. Hay que ajustar "Llega el 15" (punto 13) y "Entregadas" (punto 3).
