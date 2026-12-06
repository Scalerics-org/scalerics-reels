# dist-descuento · revisión de arte r1 (QA visual independiente)

Material: `renders/dist-descuento-final.mp4` (52,2 s, 30 fps, 1080x1920) y `portada.png`.
Cuadros en `renders/qa-arte-r1/`: `hoja_01..09.png` (cada 0,25 s, 6 s por hoja), `corte_<t>.png` (cuadro por cuadro ±0,3 s
en cada corte, con número de cuadro), `full_<t>.png` (cuadros enteros), y recortes (`dedos.png`, `p5.png`, `boton_28.6.png`,
`mix1.png`, `mix2.png`, `p4_inicio.png`, `p4g_corte.png`, `cierre_inicio.png`).

Lo que está bien (para no tocarlo): cuadro 0 con "DISTRIBUIDORAS" grande y la escena en curso; stickers rojos legibles
y pegados sobre las cajas; celulares de la parte 2 grandes y legibles (slider, margen, −$ 4.200 en rojo, contraoferta
8 % / $ 5.040); panel por vendedor a pantalla llena muy claro; cartel "Un sistema más tarde…" y transición en iris
limpias; tarjeta de cierre legible. No vi texturas negras, motas, texto blanco sobre fondo claro ni franja inferior vacía.

## Defectos

1. **21,75-22,9 s · ALTA** · En P5 (abajo) el rótulo "El quince ya es su precio." tapa la cara de Rubén entera (ojos y
   boca) justo en su reacción al remate del remate. `full_22.2.png`, `hoja_04.png` (21,75-22,75).
   → Subir el rótulo a la franja entre las dos mitades o ponerlo sobre la pila de cajas (izquierda), o bajar a Rubén /
   encuadrarlo más arriba para que la cara quede libre.

2. **29,3-29,8 s y 38,2-39,0 s · ALTA** · La tilde circular pisa el texto: "Enviado a Ru(✓)n" (tapa "bé") en el celular de
   Nico, y "Te queda $ 5.04(✓)" (tapa el último 0) en "Aceptado". Se lee mal un número del caso. `full_29.5.png`,
   `full_38.4.png`, `corte_29.78.png` (cuadros 884-892).
   → Poner la tilde a la izquierda del texto o achicar el texto / reservarle margen derecho al ícono.

3. **2,5-4,3 s y 6,5-8,9 s · MEDIA-ALTA** · La burbuja de Nico ("Hecho. Para cerrarlo." / "Quince. Y el flete te lo
   regalo.") tapa su propia cabeza: en el push-in solo se le ve la boca y el cuerpo; no se ve quién habla ni su gesto.
   `mix1.png` (abajo izq. y centro), `hoja_01.png` (3,25-4,0), `hoja_02.png` (6,5-8,75).
   → Mover la burbuja al costado (sobre las cajas) o bajar la cámara/subir a Nico para que la cara quede debajo de la
   burbuja.

4. **13,0-14,0 s · MEDIA** · La burbuja de 3 líneas tapa la chapita "RÉCORD" y el "12 × 900 ml" de la pila de ventas
   ("RÉC…"), que es lo que hace leer "vendimos más que nunca" sin sonido. `full_13.2.png`.
   → Burbuja más angosta o corrida a la derecha, o la pila apenas más a la izquierda/abajo.

5. **19,0-22,9 s · MEDIA** · En P5 (abajo) la chapita "RÉCORD" queda cortada por el borde izquierdo ("ÉCORD") y el
   marco de "Octubre" queda vacío (los fajos fuera de cuadro): se ve un alambre verde sin nada adentro cruzando a Rubén.
   `full_22.2.png`, `p5.png`.
   → Reencuadrar (cámara un poco más a la derecha y más baja) o sacar las pilas de este plano.

6. **40,0-43,0 s · MEDIA** · En Q4 no se ve con claridad que los fajos "pasan la marca de octubre": la punta de la pila
   queda justo a la altura del travesaño y la etiqueta "Octubre: $ 615.000" tapa exactamente esa zona. Es el remate
   visual de la parte 2. `mix2.png` (der.), `hoja_07.png` (40,0-41,75).
   → Que la pila sobresalga 2-3 fajos claramente por encima del alambre, y mover la etiqueta al costado del marco
   (no encima).

7. **46,25-48,9 s · MEDIA (continuidad)** · En Q5 el calendario de la oficina dice "12" de noviembre, mientras en P4,
   P5 y Q4 (misma oficina, "30 de noviembre, 19:00") dice 30. `hoja_08.png` (46,25+), `full_47.5.png`.
   (En P3 y Q2 el 12 tiene sentido; en Q5, que viene después del cierre de mes, no.)
   → Calendario en 30 para Q5 (y el cierre).

8. **28,2-29,3 s · MEDIA** · Texto de interfaz chico: "Pedir aprobación a Rubén" ~30 px, y el pulgar le tapa el final
   del botón; "tope" bajo el slider ~30 px; "Nico ya cierra" (30,75-31,3) ~26 px; "Contraoferta" en el botón chico de
   Rubén ~30 px. `boton_28.6.png`, `full_30.2.png`.
   → Llevar a ≥ 36 px (texto más corto: "Pedir ok a Rubén") y mover el pulgar fuera del botón.

9. **17,25-19,0 s y 44,0-46,2 s · MEDIA** · El puño de Nico ("dedo arriba") se mete dentro del costado de la cabeza:
   los nudillos y la base de la mano se hunden en la sien/oreja. Mismo defecto en el callback. `dedos.png`.
   → Separar la mano 3-5 cm de la cabeza (más afuera y adelante).

10. **10,2-11,2 s · MEDIA** · Arranque de P4 en plano muy general: Rubén ocupa ~10 % del alto y los dos plintos están
    vacíos ~0,15 s (cuadros 306-310) antes de que caigan las cajas; los números de los plintos no aparecen hasta 11,25.
    `p4_inicio.png`.
    → Empezar más cerca (o con la primera caja ya cayendo en el cuadro 0 del plano) y el push-in hacia el encuadre de
    11,6 s más corto.

11. **14,0-14,2 s · BAJA-MEDIA** · Corte seco de la oficina a un cenital alto del depósito: los pallets y stickers son
    chiquitos en los primeros cuadros (cuadros 420-424), y la burbuja de Rubén "Con Héctor perdemos…" queda con la cola
    apuntando a cajas, sin hablante en cuadro. `p4g_corte.png`, `hoja_03.png`.
    → Arrancar el plano más cerca (stickers ≥ 20 % del ancho) o hacer la grúa desde la oficina por el vidrio, como
    pedía el plan.

12. **14,25-15,25 s · BAJA** · El rótulo "Descuentos de noviembre $ 410.000 · Fletes regalados: 9" dura ~1,0 s (< 1,2 s)
    y de 15,5 a 16,6 s hay dos carteles a la vez (burbuja + "Súper Héctor: 15 % + flete / −$ 4.200 por pedido").
    `hoja_03.png`, `full_15.9.png`.
    → Estirar el primero a ≥ 1,2 s; el segundo puede reemplazar a la burbuja cuando esta termina.

13. **11-13,5 s y 38,5-43 s · BAJA** · "Octubre: $ 615.000" mide ~28 px en el plano de las pilas, al límite de lo legible.
    `full_11.6.png`.
    → Etiqueta un 30 % más grande.

14. **43,0-46,0 s · BAJA** · En el panel a pantalla llena, el calendario de atrás queda cortado en el borde derecho
    ("NOVIEMBR", "30" partido). `full_43.8.png`. → Correr el calendario o abrir un poco la cámara.

15. **49,0-49,1 s y 49-52 s · BAJA** · Texto fantasma detrás de la tarjeta de cierre: asoma "…5.000" (la etiqueta de
    octubre) a la derecha de la tarjeta cuando entra (cuadros 1467-1468), y "1 no" / "%" del panel asoman a la izquierda
    de la cabeza de Rubén. `cierre_inicio.png`, `full_50.8.png`.
    → Ocultar la etiqueta de octubre y el monitor en el plano de cierre.

16. **36,8-38,2 s · BAJA** · El rótulo "Contraoferta en un toque" pisa el borde de abajo del botón "Enviar".
    `mix2.png` (centro). → Bajar el rótulo 30-40 px.

17. **31,3-33,5 s · BAJA (falta de plano)** · En Q2 no aparece el celular de Nico con 15 % + flete y "Enviado"
    (plan Q2n) ni el celular de Héctor con "Aceptar" (Q2h); se salta directo al de Rubén. Y en Q5 falta el inserto chico
    "Descuento 8 % (aprobado) ✓". `hoja_06.png`, `hoja_08.png`. → Opcional; si no, que el guion no lo dé por visto.

## Portada (`portada.png`)

18. **MEDIA** · La "chica" ("30 DE NOVIEMBRE.") sale casi del tamaño de la grande y tapa media pila de cajas; y el
    texto tapa justo la pila de fajos baja, de modo que el marco "Octubre" queda vacío: se pierde el contraste cajas
    altas / fajos bajos, que es la imagen del dolor. → Fondo con un encuadre que muestre las dos pilas enteras arriba de
    y 1100 (zoom < 1 o `foco` más alto), "chica" más chica. Sello, colores, `grande` y velo están bien; todo cae dentro
    de y 285-1635.

## Totales
- Alta: 2 (n.º 1, 2)
- Media-alta: 1 (n.º 3)
- Media: 8 (n.º 4-10, 18)
- Baja / baja-media: 7 (n.º 11-17)

Con 2 defectos altos, no se entrega así.
