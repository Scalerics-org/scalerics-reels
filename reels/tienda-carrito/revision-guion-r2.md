# tienda-carrito · revisión de guion y datos · ronda 2

Sobre el nuevo render `renders/tienda-carrito-final.mp4` (49,07 s; cuadros cada 0,5 s y recortes en 10,8 · 11,3 · 31,8 ·
36,3 · 37,2 s) y la `portada.png` nueva. El "SCALERICS" chico de la plantilla en la portada no se cuenta.

## Puntos de r1
| r1 | estado | detalle |
|---|---|---|
| 1 · envío "a Montevideo" sin dirección | **RESUELTO** | El paso 1 (22,5-24,5 s) pide "Tu nombre: Graciela", el WhatsApp y "Departamento: Montevideo" con ✓. El mensaje "Envío a Montevideo: $ 190 · Llega el viernes 18" ya tiene de dónde salir. El carrito de P2 suma "Envío y pago en el paso 2" (coherente con que se fue en "Siguiente: Envío"). |
| 2 · "Volvieron hoy." sin el 11 | **RESUELTO** | 44,0-44,5 s: tablet con "Recuperados 11 ✓ de 23 · $ 31.240" y rótulo "Recuperados: 9 → 11 de 23" junto a "Volvieron hoy.". Ya no se lee como que volvieron todos. |
| 3 · WhatsApp "para avisarte del envío" | **RESUELTO** | "Tu WhatsApp, para avisarte de tu compra". |
| 4 · cartelito sin freidora ni copas (P2b) | **A MEDIAS** | Ver defecto 1. En Q3 (31,5-33,5 s) sí se ve la caja "FREIDORA DE AIRE" en el carrito que empuja Mica. |
| 5 · portada | **RESUELTO** | Mica de frente entre los carritos con cajas y regalos, llenando la mitad de arriba; chica "23 carritos llenos." (3 palabras), grande "¿Quiénes son?" (2, entre signos), sello "TIENDAS ONLINE" verde, navy, todo entre y 285 y 1635. Queda una franja navy oscura arriba (y 0-~300) con el cartel CASA PAO tenue: aceptable (es la zona que el 4:5 recorta). |
| 6 · cuadro 0, Mica tapada | **RESUELTO** | Mica visible a la izquierda empujando, la burbuja sobre ella. |
| 7 · Q4 burbuja sobre la cara | **MEJOR** | La burbuja tapa solo el pelo; la cara se ve. Sin chip fantasma en 39,0. |
| 8 · duración | sigue | 49,07 s (era 47,5). Ver defecto 5. |
| 9-10 | notas | Siguen valiendo (no publicar pegado a tienda-paysandu; comentarios viejos en gen.mjs). |

## Defectos nuevos o pendientes

1. **10,7-11,4 s (P2b, "Uno de los 23" · cartelito "Invitado · $ 4.380") · MEDIA-BAJA.** En el carrito se ve una caja crema
   de arriba, sin rótulo legible: no se reconoce la caja de la freidora ni la de copas. La bisagra "este carrito es el de
   Graciela" descansa solo en el monto. Sugerencia: girar la caja para que "FREIDORA DE AIRE" (como se ve en 31,8 s) quede de
   frente a cámara, o bajar la cámara para verla de costado.

2. **31,5-33,5 s (Q3, el carrito que empuja Mica) · MEDIA.** El cartelito colgado de la manija sigue diciendo "Invitado" y
   tiene un rectángulo verde pegado encima que tapa la mitad ("In ita o" asomando). En la parte 2 Graciela ya dejó su nombre,
   así que "Invitado" contradice la solución, y el parche verde se ve como un error. Sugerencia: en la parte 2 el cartelito
   dice "Graciela · Pagado ✓" (o se saca el cartelito), sin el rectángulo encima.

3. **~36,4-36,6 s (Q3i, contador) · MEDIA-BAJA · número incoherente.** Cuadro intermedio "Recuperados 1 ✓ de 23 · $ 2.900"
   con el renglón "Graciela · $ 4.570 · Pagado ✓" debajo: 1 recuperado no puede sumar $ 2.900 si el único es de $ 4.570. Lo
   produce `assets/tres.js:724` (`n * 2900` para los valores intermedios). Sugerencia: montos intermedios reales y crecientes
   (1 → $ 4.570; 2-3 → sumando Lucía $ 2.290 y Rodrigo $ 1.490; el resto interpolado hasta $ 26.100), o mostrar el monto
   recién en 9.

4. **37,0 s y 44,0-44,5 s (tablet) · BAJA.** El monto de Rodrigo ("$ 1.490") queda tapado por los rótulos "Cada carrito, con
   nombre y su aviso" y "Recuperados: 9 → 11 de 23". No cambia el sentido, pero es un número del caso que no se lee.

5. **Duración 49,07 s · BAJA.** Queda 4 s sobre los ~45 s de CLAUDE.md para diálogos. Solución + cierre siguen arriba de la
   mitad. Si hay que recortar, Q3m (cajitas en la mesa, 37,5-38,3 s) o la cola del cierre (la tarjeta dura ~3 s, bien).

6. **descripcion.txt · BAJA.** Dice "el cliente deja su nombre y su WhatsApp en el primer paso"; ahora también deja el
   departamento (es lo que hace posible el costo del envío en el mensaje). Sugerencia: "su nombre, su WhatsApp y su
   departamento".

## Textos nuevos revisados (ortografía y números)
"Envío y pago en el paso 2", "Paso 1 · Tus datos", "Tu WhatsApp, para avisarte de tu compra", "Departamento", "Montevideo",
"Tu carrito · $ 4.380 · Freidora de aire + Set de 6 copas", "Rechazar" / "Atender", "Recuperados … de 23", "$ 31.240",
"Recuperados: 9 → 11 de 23", "El carrito que vuelve solo · scalerics.com": sin errores de ortografía ni rayas largas.
$ 31.240 − $ 26.100 = $ 5.140 por 2 carritos más: plausible. El resto de los números (4.380, 4.570, 190, 61.400, 23, 22,
26.100, fechas) sigue coherente y las fechas de diciembre de 2026 siguen correctas.

## Veredicto
Los puntos importantes de r1 (honestidad del envío, "Volvieron hoy", consentimiento, portada) están resueltos. No hay
defectos altos. Conviene corregir 2 (el cartelito "Invitado" con el parche verde en la parte 2) y 3 (el $ 2.900 del
contador); 1, 4 y 6 son retoques chicos.
