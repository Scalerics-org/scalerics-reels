# tienda-cambio · revisión de arte, ronda 3 (director de arte independiente)

Fuente: `renders/tienda-cambio-final.mp4` (47,68 s, 1080x1920, render de las 05:25 UTC). Cuadros cada 0,25 s en
`/tmp/qa-tienda-arte3/f/NNNN.png` (cuadro N = segundo (N-1)·0,25), hojas en `/tmp/qa-tienda-arte3/h/`, tiras a 30 fps y
recortes a tamaño completo en `/tmp/qa-tienda-arte3/c/` (`cut_<seg>.png` = 5 cuadros alrededor de cada corte; hojas
`cutsA.png` / `cutsB.png`). Cortes (scene > 0,25): 2,03 3,20 4,40 5,63 8,00 8,90 9,67 11,17 12,57 13,07 15,10 16,10 17,17
19,03 21,00 21,50 24,73 25,73 26,63 28,83 29,93 31,33 31,83 32,53 34,80 37,30 38,80 40,40 41,00 42,93 44,10 44,67.

## Veredicto

**CASI. NO SE ENTREGA TAL CUAL** por un defecto alto chico y fácil de arreglar (#1: la mano de Mica queda suelta en el
estante cuando suelta la caja, 40,8-41,0 s). El resto de los defectos altos de la ronda 2 quedaron resueltos (aro negro de
Walter, dedos atravesando la caja, brazo cruzando la cara en el remate, "¿" sobre la "E" de la portada). Lo demás es medio o
bajo. Si se arregla #1 (y, de paso, las astillas del delantal, #2), se puede entregar sin otra ronda completa: alcanza con
mirar 40,3-41,1 y 44,1-44,7 cuadro por cuadro.

Sin texto fantasma, sin pantallas negras ni lisas, cortes limpios (stinger, cartel, iris al living, cierre), ortografía bien,
cuadro 0 con "TIENDAS ONLINE" gigante en verde + chip "26 de diciembre, 10:00." + la fila en curso, y la tarjeta de cierre
"Comentá / CAMBIO / y te mando cómo funciona para tu tienda" + "Tu tienda online, con el ticket de cambio en cada regalo ·
scalerics.com" se lee bien y ya no deja franja vacía.

## Defectos

1. **40,80-41,00 s · ALTA · Mica suelta la caja en el estante (Q3e)** · `/tmp/qa-tienda-arte3/c/mano409.png` (recorte a
   tamaño completo, 40,9 s), tira `/tmp/qa-tienda-arte3/c/t405.png` (40,55-40,92), `/tmp/qa-tienda-arte3/c/x40.9.png`.
   Al soltar la caja verde la mano baja y el antebrazo/manga desaparece detrás de la caja "Set de 6 copas": queda una mano
   color piel suelta apoyada en el estante, sin brazo, ~6 cuadros, hasta que la mano desaparece entera.
   Corrección: que al soltar la mano vuelva hacia el cuerpo por delante de la caja de copas (o terminar el plano en 40,75,
   apenas suelta), o correr la caja de copas para que no tape el antebrazo.

2. **40,40-41,00 s y 44,30-44,70 s · MEDIA · astillas del delantal de Mica** · `/tmp/qa-tienda-arte3/c/hombro.png` (40,45 s),
   `/tmp/qa-tienda-arte3/c/mano409.png`, `/tmp/qa-tienda-arte3/c/saludo.png` (44,45 s).
   Sigue (r2 #1, segunda parte): en el hombro, donde el delantal crema pasa sobre el buzo navy, hay picos blancos dentados
   (z-fighting / la tira del delantal atravesando el buzo). El constructor anotó que no se veía en el preview: en el mp4 sí,
   bien visible en el plano de espaldas del estante y también en el saludo.
   Corrección: separar el delantal del buzo (offset/escala +1-2 % en la zona del hombro) o bajar la tira para que no corte el
   volumen del hombro.

3. **34,80-37,30 s · MEDIA · Paola callback "Es un regalo. No se pregunta."** · `/tmp/qa-tienda-arte3/c/x35.5.png`
   (y la hoja `/tmp/qa-tienda-arte3/h/h04.png`, filas 3-4).
   La caja "RESERVADA · AZUL" en primer plano le pisa la comisura y el mentón a Paola mientras habla: la boca queda pegada al
   borde de la caja.
   Corrección: bajar/correr la caja 60-80 px a la derecha o subir el encuadre para que la boca quede libre.

4. **31,0-31,3 s y 32,5-34,8 s (también en la portada) · MEDIA · anteojos de Graciela de espaldas** ·
   `/tmp/qa-tienda-arte3/c/a1.png` (tercer cuadro, 31,0 s), `/tmp/qa-tienda-arte3/c/a3.png` (tercer cuadro, 33,5 s),
   `/tmp/qa-tienda-arte3/port_g.png`.
   Vista de tres cuartos de espaldas: el aro del anteojo y la ceja quedan afuera de la silueta de la cabeza, flotando delante
   de la mejilla (se lee como un monóculo/aro suelto).
   Corrección: girar a Graciela 15-20° hacia cámara en esos planos, o esconder anteojos/ceja cuando la cara está de espaldas.

5. **13,0-15,1 s, 21,0-21,5 s y 41,0-42,9 s · MEDIA-BAJA · Walter de espaldas** · `/tmp/qa-tienda-arte3/c/walterface.png`,
   `/tmp/qa-tienda-arte3/c/remate.png`, `/tmp/qa-tienda-arte3/c/walterhip.png`, `/tmp/qa-tienda-arte3/c/walterhip13.png`.
   El aro negro de la cadera ya no está (r2 #2 resuelto). Queda: el ojo y la ceja de Walter salen por el borde de la silueta
   y se apoyan sobre la cara de Mica (41,6 s); en el remate (21,25 s) la ceja flota fuera de la cabeza. Debajo del saco asoma
   la otra mano (y=~1380) sin brazo visible: se lee como la mano del lado lejano, aceptable.
   Corrección (opcional): cámara 10° más hacia el frente de Walter en el general, o esconder ojo/ceja del lado lejano.

6. **2,0-3,2 s y 8,0-8,9 s · BAJA · Paola de perfil** · `/tmp/qa-tienda-arte3/c/x2.5.png` (a2.png, primero).
   Graciela (6,0 s) y Walter (15-16 s) ya muestran los dos ojos (r2 #6 resuelto para ellos). Paola en "¿Tenés el ticket?" y
   "¿Y cuánto salió?" sigue con un solo ojo y la boca en el contorno. No es grave (es el contraplano), pero se ve raro.

7. **Portada · BAJA** · `/tmp/qa-tienda-arte3/port.png`, `/tmp/qa-tienda-arte3/port_q.png`.
   Resuelto: el "¿" ya no cae sobre la "E" de "EL", nada tapa caras, personajes y la fila llenan la mitad de arriba, todo
   dentro de y 285-1635, sello "TIENDAS ONLINE" verde, sin restos del video. Queda: el contorno de la cola del "¿" toca el
   contorno de la "T" de "TICKET?" (se funden los bordes negros). Se lee igual; con 10-15 px más de `separacion` queda limpio.

8. **9,0-9,6 s, 12,6-13,0 s, 21,0-21,5 s · BAJA · decorado cortado en el borde** · `/tmp/qa-tienda-arte3/c/x9.2.png`
   (a2.png, tercero), `/tmp/qa-tienda-arte3/c/x13.0.png`, `/tmp/qa-tienda-arte3/c/remate.png`.
   "…OS" del cartel CASA PAO en el reloj, "SPUE" del cartel DESPUÉS en el borde izquierdo del general de P4 y "IMPORTADOS"
   sin "CASA PAO ·" en el remate. Decorado de fondo, ya conocido (r2 #13).

## Verificación de la ronda 2

| r2 | Estado |
|----|--------|
| 1 Dedos por la caja verde (40-40,5) | Resuelto (agarra por el costado). Queda la mano suelta al soltar (#1 nuevo) y las astillas del hombro (#2). |
| 2 Aro negro y mano suelta en Walter | Aro resuelto. La mano bajo el saco se lee como la mano lejana (bajo, #5). |
| 3 Brazo cruzando la cara en el remate | Resuelto: Mica deja caer la cabeza con los ojos cerrados, la fila asomada, sin techo vacío ni manga en el borde. |
| 4 Portada "¿TENÉS ÈL" y texto sobre Paola | Resuelto (queda el roce de contornos ¿/T, #7). |
| 5 Mano de Mica en el rodete al saludar | Resuelto (mano al costado de la cabeza). Walter lleva la caja bajo el brazo, bien. |
| 6 Contraplanos de perfil | Resuelto para Graciela y Walter; Paola sigue de perfil (#6). |
| 7 Cola de la burbuja del living | Resuelto: la cola baja a Graciela, no tapa el pelo. |
| 8 Tarjeta "Ticket de cambio" | Resuelto: título entra con aire, "Cambialo desde tu casa" grande y sin la mano encima. |
| 9 Franja vacía en Q2 | Resuelto: cámara más baja y cerca, Mica visible sobre las cajas, Graciela grande con el celular. |
| 10 Cierre con franja vacía | Resuelto: Paola grande, tarjeta y línea chica llenan la parte de abajo, el rótulo no pisa la cabeza. |
| 11 Walter apoya la caja (pop, brazo largo) | Resuelto (Walter más cerca, la caja baja en varios cuadros). |
| 12 Dedos en el inserto de la etiqueta | Resuelto. |
| 13 Decorado cortado | Igual (bajo, #8). |
| 14 Panel chico y sin avatar | Resuelto: "Pendientes" legible, avatares de Paola y Graciela en las burbujas. |
