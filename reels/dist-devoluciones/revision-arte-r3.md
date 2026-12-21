# dist-devoluciones · revisión de arte r3 (final, sobre el MP4 final)

SE ENTREGA: 0 altos, 1 medio y 8 bajos.

Fuente: `renders/dist-devoluciones-final.mp4` (50,3 s, 1080x1920, 30 fps). No se abrió Chrome.
Método: 202 cuadros cada 0,25 s (`/tmp/claude-0/rev/dist-devoluciones-arte-r3/h/h01..h09.png`); cuadro por cuadro a 30 fps
(±0,2 s) en los 32 cortes que detecta scdet (`.../c/c_<t>.png`, agrupados en `.../c/g_aa..g_ah.png`); cuadros completos de
lo dudoso (`.../f/t*.png`, `x*.png`, mosaicos `m1..m8.png`). Portada con la franja 285-1635 marcada: `.../f/portada.png`.

## Alta
Ninguno.

## Media
| # | Segundo | Defecto | Cuadro | Corrección |
|---|---|---|---|---|
| M1 | 35,3-38,0 (Q3 después del push-in, "¿Eso cuenta?" / "Cuenta. A favor.") | Rubén ya entra entero (lo de r2 se arregló), pero ahora **el que queda cortado es Nico**: alrededor de un tercio de su cabeza sale por el borde izquierdo justo cuando dice "¿Eso cuenta?" (la cola de la burbuja apunta a una cara cortada). La tablet se lee "Stock: 10" a medias. | f/x35.7.png, f/x37.8.png (m8.png, 1.º y 2.º) | Correr el encuadre final 60-80 px a la izquierda o abrirlo un poco: entran los tres. |

## Baja
| # | Segundo | Defecto | Cuadro |
|---|---|---|---|
| B1 | 11,4-14,0 (P4, "Jefe, no hay aceite. ¿Pido?") | La cara de Nico entra entera, pero el borde izquierdo le corta la nuca y la tablet ("ck:", "e girasol 900"). Mucho mejor que en r2. | f/x12.3.png |
| B2 | 9,8-11,3 (P3c) | El rótulo "Descontado este mes · − $ 84.000" tapa todo el cartón DEVOLUCIONES (debajo asoma la palabra cortada). Igual que en r2 (B3). | f/t10.5.png |
| B3 | 6,0-6,3 (P2) | "¿Nota de crédito? No." tapa medio cartón ("DEVO…") unos 6 cuadros. Igual que en r2 (B2). | f/t6.1.png |
| B4 | 30,9-35,5 (Q3m) y 45,8-47,1 (Q5m) | El reloj de pared sigue cortado por el borde izquierdo (se ve más o menos el 60 %) y en Q5m el marco izquierdo del monitor toca el borde. Ya no hay calendario. | f/t31.0.png, f/t46.5.png |
| B5 | 38,1-40,5 (Q4v, plano nuevo) | El plano anda: carteles D-118 A MERMA / D-121 A LA VENTA grandes y legibles, estante con las dos cajas y franja verde. Detalles: la estrella de arriba queda cortada por el borde superior y la franja del piso se lee "LUCIONE" (cortada por los dos lados). | f/t39.0.png (m5.png, 4.º) |
| B6 | 47,1-50,3 (cierre) | Rubén centrado y entero; los carteles se leen completos arriba de su cabeza (ya no tapa "A MERMA"). La estrella queda cortada por el borde superior. | f/t47.5.png, f/t49.5.png |
| B7 | 5,3-5,7 (grúa P2) | El parante de la puerta cruza el cuadro y la cabeza de Héctor pasa grande. **Aceptado de antemano.** | c/g_ab.png (1.ª fila) |
| B8 | Portada | Cumple la regla 7 (pila-arbolito con el cartón DEVOLUCIONES en la mitad de arriba, fondo limpio, "¿Qué devoluciones?", "29 de diciembre.", sello DISTRIBUIDORAS verde, navy y velo, todo entre y 285 y 1635). La estrella de la punta queda **tapada por el sello** (solo asoma la varilla): la pila pierde el remate de "arbolito". | f/portada.png |

## Lo que se tocó en la ronda 2, uno por uno
| r2 | Estado |
|---|---|
| M1 renglones del retiro (Q2i) | **Resuelto**: "Caja N · pan dulce" completo, con la tilde afuera (29,6-30,9). |
| M2 Nico y Rubén en P4/P4d | **Resuelto en lo grave**: en "¿Eso cuenta?" (14,0-14,9) entran los dos enteros; en "Jefe, no hay aceite" queda B1. |
| M3 push-in de Q3 | **Rubén resuelto**; ahora Nico queda cortado (M1). |
| M4 rincón vacío (Q4v) | **Resuelto**: el callback se lee (B5 son detalles). |
| M5 cierre | **Resuelto** (Rubén centrado, carteles enteros). |
| B5/B6 P5 y P5r | **Resuelto**: Rubén entero en P5 (17,5-20,3); calendario fuera de cuadro; P5r limpio. |
| B9 "Pagado" | **Resuelto**: "Pagado" completo, el dedo al costado, Rubén y el vidrio atrás (41,3-42,3). |
| B10 barras del panel | **Resuelto**: las barras no pisan "Mal enviado"; burbuja "Se descuenta solo." sin cola hacia el reloj. |
| Grúa con golpe de caja | Bien: la caja cae sobre la pila en 22,0-22,3 y la estrella se ladea; sin atravesar nada. |

Cortes y transiciones (32): sin texto fantasma, sin pops ni saltos de continuidad, sin geometría que atraviese personajes,
sin texturas vacías, sin cuadros negros. El cartel (23,4-25,0) entra y sale limpio (iris hacia Graciela). Ortografía de
burbujas, carteles y tarjetas: sin errores. Los textos que importan miden 36 px o más; los chicos son secundarios
(subtextos del monitor de Q3m, etiquetas de las cajas).
