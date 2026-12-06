# tienda-carrito · revisión de guion y datos · ronda 3 (última)

Sobre el render nuevo `renders/tienda-carrito-final.mp4` (48,38 s; cuadros cada 0,5 s, tira a 10 fps de 36,0-37,2 s y
recortes en 11,1 · 11,4 · 32,2 s), `portada.png` y `descripcion.txt`.

## Puntos de r2
| r2 | estado | detalle |
|---|---|---|
| 1 · P2b sin freidora ni copas | **RESUELTO** | 10,9-11,5 s: caja "FREIDORA DE AIRE" de frente, grande y legible, y debajo la de copas con las 6 copas dibujadas ("SET DE 6 COPAS", con letras tapadas en parte por la rejilla, pero las copas la identifican). Cartelito "Invitado · $ 4.380" y "Uno de los 23". |
| 2 · cartelito "Invitado" en la parte 2 | **RESUELTO** | 31,5-33,0 s: el carrito de Mica lleva "Graciela · Pagado ✓", sin parche verde. |
| 3 · contador con $ 2.900 | **RESUELTO** | `ACUM` en `assets/tres.js:735`: 0 → 4.570 → 6.860 (+ Lucía 2.290) → 8.350 (+ Rodrigo 1.490) → … → 26.100 (9) → … → 31.240 (11). Las sumas cierran. En el render: 1 · $ 4.570, 3 · $ 8.350, 6 · $ 18.470, 8 · $ 23.510, 9 · $ 26.100, 11 · $ 31.240. |
| 4 · monto de Rodrigo tapado | **RESUELTO** | "$ 1.490" se lee en 36,9 s y en 43,5-44,0 s. |
| 5 · duración | sigue (baja) | 48,38 s, ~3 s sobre los ~45 s. Solución + cierre siguen arriba de la mitad. Aceptable. |
| 6 · descripcion.txt sin departamento | **RESUELTO** | "deja su nombre, su WhatsApp y su departamento en el primer paso". |

## Lo que queda (todo bajo, nada alto)
1. **Portada · BAJA.** Igual que en r2: Mica de frente entre carritos, textos correctos ("23 carritos llenos." /
   "¿Quiénes son?" / TIENDAS ONLINE, verde, navy, dentro de y 285-1635). Los carritos más cercanos a Mica se ven casi vacíos
   (las cajas quedan en los bordes); con "llenos" en la chica, uno más cargado al lado ayudaría. No bloquea.
2. **Contador, 36,3-36,7 s · BAJA.** En 3 recuperados ($ 8.350, que ya incluye a Lucía y Rodrigo) la lista muestra solo a
   Graciela; Lucía entra en 6 y Rodrigo en 8. Es una lista que va apareciendo, no contradice nada; si se quiere, que los
   renglones entren en 2 y 3.
3. **Para el director de arte (visto al pasar, no es de guion) · MEDIA si se confirma.** ~36,6 s: una forma verde enorme
   tapa la mitad de arriba de la tablet durante ~0,1 s (el recuadro "Recuperados" viene en primer plano o la cámara lo
   atraviesa); ~37,1 s: una barra verde (manija de un carrito) cruza la parte de abajo del cuadro de las cajitas en la mesa.
   Revisar cuadro a cuadro.

## Textos nuevos revisados
"Graciela · Pagado ✓", "Recuperados … de 23" con los montos acumulados, "FREIDORA DE AIRE", "SET DE 6 COPAS",
descripcion.txt: sin errores de ortografía, sin rayas largas, números coherentes con el resto (4.380, 4.570, 190, 61.400,
23, 22, 26.100, 31.240; fechas de diciembre de 2026 correctas).

## Veredicto
**No queda nada alto de guion y datos.** Todos los puntos de r1 y r2 están resueltos. Desde guion y datos el reel se
puede entregar. El único posible defecto visual de peso (3) es para que lo confirme el director de arte.
