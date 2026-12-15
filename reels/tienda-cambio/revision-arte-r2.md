# tienda-cambio · revisión de arte, ronda 2 (director de arte independiente)

Fuente: `renders/tienda-cambio-final.mp4` (47,51 s, 1080x1920). Cuadros cada 0,25 s en `/tmp/qa-tienda-arte/f/NNNN.png`
(cuadro N = segundo (N-1)·0,25), hojas en `/tmp/qa-tienda-arte/h/`, tiras a 30 fps alrededor de los cortes en
`/tmp/qa-tienda-arte/c/` (2,0 · 8,0 · 9,6 · 12,5 · 16,1 · 21,3 · 23,3 · 31,1 · 32,3 · 36,8 · 39,9 · 40,5-41,5 · 44,1).
Cortes detectados (scene > 0,25): 2,03 3,20 4,40 5,63 8,00 8,90 9,67 11,17 12,57 13,07 15,10 16,10 17,17 19,03 20,93
21,43 24,53 25,53 26,43 28,63 29,73 31,17 31,67 32,37 34,43 36,87 38,37 39,97 40,57 42,50 43,70 44,23.

## Veredicto

**NO SE ENTREGA TODAVÍA.** Hay 3 defectos de gravedad alta (geometría que atraviesa: dedos que salen por la cara de la
caja en el estante, el anillo negro con una mano suelta en la cintura de Walter, la mano de Mica metida en la cara en el
remate) y uno en la portada que se lee mal ("¿TENÉS ÈL TICKET?"). Lo demás (cuadro 0 con el rubro gigante, burbujas,
interfaz del celular y de la tablet, tarjeta de cierre con CAMBIO, ortografía) está bien. Sin texto fantasma, sin
pantallas negras, sin cortes con agujero negro: las transiciones (stinger, cartel, iris al living) se ven limpias.

## Defectos

1. **40,0-40,5 s · ALTA · estante (Q3e)** · `/tmp/qa-tienda-arte/c/estante.png` (40,1 s), tira `c/t399.png`.
   Los dedos de Mica salen por la cara frontal de la caja VERDE (tres dedos flotando sobre el dibujo de la freidora) y el
   delantal crema tiene astillas blancas sueltas en el hombro (z-fighting del delantal contra el buzo). Además el brazo
   se estira largo hasta el estante.
   Corrección: que las manos agarren la caja por los costados (por fuera de su volumen), acercar más a Mica al estante o
   la caja a ella; revisar el offset/escala del delantal en esa pose (o esconder el hombro con el encuadre).

2. **41,0-42,4 s (y 13,0 s) · ALTA · Walter en el mostrador (Q4, P4)** · `/tmp/qa-tienda-arte/c/walter.png` (41,3 s, recorte),
   `/tmp/qa-tienda-arte/f/0166.png`, `/tmp/qa-tienda-arte/w13s.png` (13,0 s).
   Alrededor de la cadera de Walter asoma un aro negro (borde del cinturón/torso que atraviesa el saco) y, debajo del saco,
   una mano suelta color piel que no es de ningún brazo visible. Se ve en los dos generales con Walter de perfil.
   Corrección: ocultar o achicar la pieza que sobresale (cinturón) en `ELENCO.walter` sin corbata y revisar la pose del
   brazo izquierdo (la mano que quedó adentro del torso); de paso, el brazo derecho que se estira al apoyar la caja.

3. **21,25-21,4 s · ALTA · remate del remate (P4g)** · `/tmp/qa-tienda-arte/c/remate.png`, tira `c/t21.png`.
   Mica no apoya la frente en la planilla: tiene el antebrazo cruzado sobre la cara, la mano metida entre los ojos (se lee
   como brazo atravesando la cara). Encima el plano tiene la mitad de arriba vacía (techo y pared), Paola fuera de cuadro
   (solo una manga verde cortada en el borde izquierdo, y=1450-1550) y la nuca de Walter tapa el centro.
   Corrección: pose de facepalm real (mano en la frente, por fuera de la cabeza) o la frente sobre la tabla como dice el
   guion; bajar la cámara/encuadre para que la fila asomada y Mica ocupen el cuadro y sacar la manga suelta del borde.

4. **Portada · ALTA (portada) · `portada.png`** · `/tmp/qa-tienda-arte/port.png`, `/tmp/qa-tienda-arte/el.png`.
   La cola del "¿" de la línea "¿TENÉS" baja y se apoya sobre la "E" de "EL": se lee "¿TENÉS ÈL TICKET?" (parece tilde).
   Además "26 DE DICIEMBRE." tapa la cara de Paola. Todo lo importante está dentro de y 285-1635 y no hay restos del video.
   Corrección: más interlineado en `grande` (subir `separacion` o el line-height), o partirlo "¿TENÉS EL / TICKET?"; correr
   `chica` o el `foco` para que no caiga sobre la cara de Paola.

5. **43,7-44,2 s · MEDIA · saludo de Mica** · `/tmp/qa-tienda-arte/f/0176.png`.
   La mano que saluda está metida detrás/dentro del rodete de Mica (mano en la cabeza), y la caja que se lleva Walter
   flota a la altura de la mano, sin agarre claro.
   Corrección: brazo más afuera y más alto (mano al costado de la cabeza, sin tocarla); caja apretada contra el costado
   con el antebrazo debajo.

6. **2,0-5,6 s y 34,4-35,6 s (también 15,1-16,1 y 19,0-20,9 con Walter) · MEDIA · contraplanos casi de perfil** ·
   `/tmp/qa-tienda-arte/f/0016.png`, `/tmp/qa-tienda-arte/f/0027.png`, `/tmp/qa-tienda-arte/s1.png` (tercer cuadro).
   Graciela y Walter en primer plano se ven con un solo ojo y la boca pegada al contorno de la cara (en Graciela el anillo
   de los anteojos parece un monóculo); la boca se mueve sobre el borde, se lee raro en los parlamentos.
   Corrección: girar la cámara 15-25° hacia el frente del personaje (o girar la cabeza hacia cámara) para que se vean los
   dos ojos y la boca adentro de la cara.

7. **24,25-24,5 s · MEDIA · burbuja de Graciela en el living** · `/tmp/qa-tienda-arte/f/0098.png`, `s4.png` (izquierda).
   La cola de la burbuja "¡Mirá! Tenía ticket." apunta hacia arriba (al chip de la fecha), no a Graciela, y la burbuja tapa
   la parte de arriba de su pelo.
   Corrección: cola hacia abajo, hacia la boca; subir la burbuja o bajar el chip.

8. **24,5-25,3 s · MEDIA · tarjeta "Ticket de cambio"** · `/tmp/qa-tienda-arte/f/0100.png`.
   "Ticket de cambio" toca el borde verde de la tarjeta de los dos lados (se ve apretado/cortado) y los nudillos de
   Graciela tapan la "b" de "Cambialo desde tu casa", que además queda chico (~30 px).
   Corrección: título 10-15 % más chico o tarjeta más ancha; bajar la mano o subir el texto chico y agrandarlo a ≥36 px.

9. **30,0-31,1 s y 32,4-34,4 s · MEDIA · franja vacía abajo en el local de la parte 2** · `/tmp/qa-tienda-arte/f/0121.png`,
   `/tmp/qa-tienda-arte/f/0131.png`.
   En el general y en el plano de dos el tercio inferior es piso y frente del mostrador; Graciela entra chica (~300 px) y en
   el plano de dos la cara de Mica queda tapada por las cajas AZUL/VERDE; el celular de Graciela no se ve.
   Corrección: cámara más baja y más cerca (los tres de rodilla para arriba), cajas más abajo para despejar a Mica.

10. **44,3-47,5 s · MEDIA · cierre con franja vacía** · `/tmp/qa-tienda-arte/f/0185.png`.
    Debajo de la línea "scalerics.com" queda ~550 px de pared gris lisa (y 1370-1920); el rótulo "Cambios de hoy: 18 de 18"
    corta la cabeza de Paola arriba. La tarjeta y CAMBIO se leen bien (CAMBIO enorme, "y te mando cómo funciona para tu
    tienda" ~44 px, línea chica ~38 px).
    Corrección: bajar el bloque tarjeta + línea chica (o encuadrar a Paola más abajo y más grande) para llenar la franja,
    y dejar 20-30 px entre el rótulo de arriba y la cabeza.

11. **12,95-13,05 s · MEDIA · Walter apoya la caja** · tira `/tmp/qa-tienda-arte/c/t12.png`.
    El brazo se estira largo hasta el mostrador y la caja pasa de su mano a la tapa en un cuadro (pop).
    Corrección: Walter un paso más cerca del mostrador y la caja que baje en 4-6 cuadros.

12. **16,12-16,2 s · BAJA · inserto de la etiqueta** · tira `/tmp/qa-tienda-arte/c/t16.png`.
    En los primeros cuadros del inserto asoman dedos sueltos detrás del lado derecho de la caja antes de que entre la mano
    de Paola. Corrección: esconder la mano de Walter en ese plano.

13. **9,0-9,6 s y 21,0-21,4 s · BAJA · textos de decorado cortados en el borde** · `/tmp/qa-tienda-arte/s2.png`,
    `/tmp/qa-tienda-arte/c/remate.png`.
    Restos "OS" / "S" y "AO · IMPORTADOS" del cartel del local cortados por el borde izquierdo; en el cuadro 0 la "S" de
    "CAMBIOS" se sale del papel (`/tmp/qa-tienda-arte/f/0001.png`). Corrección: correr el cartel o el encuadre; en
    el cartel de cartón, letras un poco más chicas.

14. **38,4-40,0 s · BAJA · panel "Cambios · 26 de diciembre"** · `/tmp/qa-tienda-arte/s5.png` (derecha).
    Las líneas "Faltan retirar: Lucía · Set de copas → Saldo a favor / Rodrigo · Lámpara → Otro producto" quedan en ~26 px
    y grises: no se leen en el celular. Las burbujas sin cola ni avatar de Paola ("Ya se anotó sola.") y de Graciela en el
    inserto de la tablet (31,7 s) no dicen quién habla, cuando "Después." sí usa avatar. Corrección: subir esas líneas a
    ≥32 px o sacarlas; avatar en las burbujas de personaje fuera de cuadro, como en "Después.".

## Lo que está bien
- Cuadro 0: "TIENDAS ONLINE" gigante en verde arriba, chip "26 de diciembre, 10:00." y la fila en curso: se entiende el rubro
  antes de los 2 s.
- Ortografía de burbujas, rótulos, interfaz y tarjeta: sin errores ("Leé", "Cambiá", "querés", "envíen", "Comentá").
- Interfaz del celular (≥60 % de la altura, tildes verdes, "Cambio confirmado ✓") y de la tablet legibles.
- Cartel "Una tienda online más tarde…" sin "Scalerics", texto crema con contorno oscuro sobre el verde (se lee).
- Sin texto fantasma ni pantallas lisas; sin franjas negras; reloj coherente (10:00 → 10:25 → 11:40).
