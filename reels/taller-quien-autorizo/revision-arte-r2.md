# taller-quien-autorizo · revisión de arte r2 (QA visual sobre el MP4 final)

Fuente: `renders/taller-quien-autorizo-final.mp4` (51,01 s, 1080x1920, 30 fps). Sin Chrome.
Método: cuadros cada 0,25 s (`renders/qa-r2/c/`, hojas con el segundo impreso `renders/qa-r2/h01..h17.png`), tiras
cuadro a cuadro ±0,3 s en los 28 cortes (`renders/qa-r2/cortes/s00..s27.png`, agrupadas en `g0..g6.png`) más tiras
propias de P3 (giro de Walter), Daniel, P2, pulgar, cartel e iris; cuadros completos de lo dudoso en `renders/qa-r2/full/`.

**Veredicto: no se entrega así.** 1 alta, 6 media, 7 baja. La mayoría de r1 quedó bien (A1, A2, M3, M4, M7, B1, B3,
B5, B8, B9 corregidos); lo que no se resolvió es lo mismo de r1: **a Walter no se le ve la cara cuando habla**, empezando
por el remate.

## Estado de los defectos de r1

| # | Estado | Nota |
|---|---|---|
| A1 chip "La otra vez." | **Corregido** | Crema sobre navy, ~48 px, legible en todo el recuerdo (full/t7.5.png). |
| A2 montaje / reloj | **Corregido** | En P2r el reloj mide ~265 px, entero y fuera del rollo; el auto llena el ancho (full/t11.8.png). Queda una baja (N7). |
| M1 remate de frente | **NO corregido (sube a alta, ver N1)** | El plano CAM_WC muestra a Walter de PERFIL en primer plano grande: oreja y mejilla al centro, la boca en el borde de la cara. La mano ya no atraviesa el saco: esa parte sí quedó. |
| M2 Walter de nuca | **NO corregido** | P3 (13,5-14,8), P3w (16,23-17,5), Q4 (40,0-42,1) y Q4w (44,8-46,6): perfil o 3/4 de espaldas, sin boca a la vista (ver N2). Solo en P3u (22,4) se le ve la cara. |
| M3 Graciela de perfil | **Corregido** | Ya no se da vuelta. |
| M4 pulgar | **Corregido** | Se lee como dedo que toca el rojo en 21,8 (full/t21.8.png). Piel lisa y la mano detrás casi no se ve: aceptable. |
| M5 Walter sin silla | **Corregido / no se ve** | Ya no hay plano de la reunión; en Q3w la mesa tapa el asiento y no flota. |
| M6 mano en la nariz | **A medias** | Ya no se mete en la nariz, pero tampoco tapa la boca: es un puño al costado del mentón, con la boca entera a la vista (ver N3). |
| M7 dorso negro | **Corregido** | Navy con borde crema, cámara y etiqueta verde (full/t47.2.png). |
| M8 Q1f | **A medias** | La tablet con el visor ya llena el cuadro, pero tiene **el pie del atril** apoyado en el piso, y el puño de Maxi tapa el obturador (ver N4). |
| M9 P3 vacío | **Corregido** | Walter arranca chico en 12,77 pero a los 0,3 s ya está cerca. |
| B1 boleta | Corregido | "MECÁNICA ÓSCAR" entero, monto arriba del pulgar. |
| B2 celular detrás de la oreja | **NO corregido** | Ver N5. |
| B3 chip tapa "Ventas" | Corregido (sin el plano). |
| B4 el chat sube | **Sigue en el render** | Ver N8. |
| B5 "Enviado 9:42" | Corregido | Crema/verde sobre navy. |
| B6 tablets agarradas | **A medias** | Ver N9. |
| B7 pelo cortado en el cierre | **A medias** | Ver N11. |
| B8 Óscar cortado en P1 | Corregido. |
| B9 se miran | Corregido | En la pausa P3p Óscar gira a Maxi (17,5-18,2). |

## Nuevos y no resueltos

### Alta

| # | Segundo | Defecto | Cuadro | Corrección |
|---|---|---|---|---|
| N1 | 18,25-19,79 (P3c, remate) | "¡Si yo siempre digo que sí!" en un **primer plano de perfil**: la oreja y la mejilla ocupan el centro, la boca es un trazo en el borde derecho de la cabeza y el segundo ojo no se ve. La burbuja tapa la coronilla. Es el remate del reel y no se le ve la cara. El "cheat 0,85" no llega al render: la cámara queda del lado izquierdo de Walter. | full/t18.7.png, h07.png | Poner la cámara del lado hacia el que mira Walter (a su frente-derecha, hacia Óscar), o girar la cabeza de Walter hacia cámara (cheat ≥ 45° con el cuerpo) y abrir el plano a pecho/cabeza con la burbuja arriba de la cabeza, sin pisarla. Verificar en el render, no en la nota. |

### Media

| # | Segundo | Defecto | Cuadro | Corrección |
|---|---|---|---|---|
| N2 | 13,43-14,82 (P3) · 16,23-17,50 (P3w) · 40,02-42,13 (Q4) · 44,78-46,58 (Q4w) | Walter habla sin cara: en P3 **se da vuelta entero en 3-4 cuadros** (13,43-13,53, giro brusco, `cortes/p3giro.png`) y dice "¿Todavía arriba?" de espaldas; en P3w y Q4 de perfil con la boca del lado de atrás; en Q4w ("¡Viste!…") el mismo perfil con la oreja al centro que N1. | cortes/p3giro.png, full/t13.8.png, full/t16.6.png, h14, h16 | Que mire al auto con la cabeza y no con el cuerpo, y vuelva a 3/4 de frente antes de "¿Todavía arriba?" (giro de ≥ 8 cuadros); en P3w/Q4/Q4w, cámara del lado de su cara o cheat de la cabeza. |
| N3 | 36,24-37,32 (Q3w) | "Aprobado." en susurro: la mano es un puño al costado del mentón y la boca queda entera; no se lee como taparse la boca ni como secreto. Los dedos son un bulto. | full/t36.6.png | Mano abierta de canto, delante de la boca y algo adelante (sin tocar la cara), con la boca tapada a medias; o sacar el gesto y que se incline hacia el celular. |
| N4 | 30,23-30,83 (Q1f) | La tablet "de mano" tiene el **pie del atril** apoyado en el piso (se lee como tablet parada, no como cámara en la mano de Maxi) y el puño de Maxi tapa el obturador y el borde de abajo del visor. Continuidad: en Q1t es la tablet de mano. | full/t30.4.png | Sacar el pie del atril de esta tablet; dedos al borde izquierdo y derecho, el obturador a la vista. |
| N5 | 4,02-4,91 (P1n) y 22,23-22,87 (P3u) | El celular de Óscar sigue detrás de la cabeza, visto de canto: es un palito navy en la nuca y la mano parece rascarse la cabeza (B2 de r1 sin corregir). | full/t4.4.png, full/t22.4.png | Celular en la oreja del lado de cámara (la izquierda de pantalla en P1n), con la cara de la pantalla visible, o cámara del otro lado. |
| N6 | 10,90-11,52 (P2d) | La camioneta de Daniel **no tiene chofer**: la cola de "¿Hay lugar?" apunta a un bloque navy en la cabina, el parabrisas está vacío. Además el tercio de abajo es vereda vacía. | full/t10.95.png, cortes/daniel.png | Poner a Daniel (DEFECTO con gorra, de perfil) en el asiento con la ventanilla abierta, y bajar la cámara/encuadrar más cerrado. La burbuja de 0,56 s se lee (ya vimos "¿Hay lugar?" con Graciela): no la cuento como defecto. |
| N7 | 11,52-12,77 (P2r) | El rótulo "Elevador parado…" tapa la mitad de la patente y deja "SBC 41…" cortado asomando arriba del rótulo; la línea guía apunta al limpiaparabrisas, no al elevador. | full/t11.8.png | Rótulo más abajo (sobre el piso, ahora libre) y la guía a la columna o al brazo del elevador. |

### Baja

| # | Segundo | Defecto | Cuadro | Corrección |
|---|---|---|---|---|
| N8 | 35,85-36,24 (fin de Q3i) | El celular del chat se va arriba a la izquierda y chico: ~55 % de mesa marrón lisa (B4; en el render sí pasa). | full/t36.0.png | Que el push termine centrado o cortar a Q3w en 35,85. |
| N9 | 31,0-32,6 (Q1t) | La mano de Maxi que "agarra" la tablet es un palito marrón con una bolita blanca en la punta en el borde izquierdo. | full/t31.3.png | Dedos sobre el borde o sacar la mano. |
| N10 | 1,8-2,1 y 27,3-27,7 (push-in de P1 y Q1) | El push pasa por Maxi: media cara (un ojo) cortada contra el borde derecho y la cola de la burbuja en su oreja. | full/t2.05.png, full/t27.5.png | Que la cámara pase por delante de Maxi más rápido o lo esquive por arriba. |
| N11 | 47,99-51,0 (cierre) | El pelo de Óscar toca/corta el borde de arriba desde el primer cuadro del cierre; Maxi cortado en el borde derecho. | full/t48.5.png | Mira 0,05 más arriba o cámara un poco más atrás. |
| N12 | 42,13-42,5 (Q4o) | La tablet de canto entre los puños se ve como una raya fina; tablet muy chica (≈ 15 % del ancho), parece un celular. | full/t42.4.png | Tablet más grande o el giro más rápido. |
| N13 | 43,0 (cuadro 1289) | El texto "A las diez y cuarenta y dos." de la burbuja aparece un cuadro antes del corte a Q4i. | cortes/g6.png | Que la segunda línea entre en el corte o después. |
| N14 | 8,94-9,36 (P2) | El reloj gira de 9:40 a 12:30 sin chip de hora (el chip "12:30." aparece recién en P2g). | cortes/p2.png | Chip de hora también en el general, o dejarlo así (0,4 s). |

## Lo que revisé y está bien
- Ningún corte con salto de un cuadro, transición en negro ni texto fantasma; el cuadro 0 tiene "TALLERES MECÁNICOS",
  "Martes, 9:40." y la escena. El flash de Q1f (30,5) es limpio. El iris de la vuelta (25,0-25,4) abre bien.
- Reloj del montaje: grande y legible en P2r, con las agujas avanzando hacia 18:05; chips "12:30." y "15:40." bien.
- Pulgar del inserto (21,6-22,0): entra, toca el rojo y la pantalla pasa a "Llamada rechazada" (sin "6 llamadas
  perdidas"; "5 llamadas perdidas" en la entrante es coherente con "Te llamé cinco veces").
- Dorso de la tablet (46,8-47,9) navy con etiqueta "MECÁNICA ÓSCAR": ya no es el rectángulo negro.
- Interfaces: tablet de la orden, chat de Walter, tablet del atril y panel con textos ≥ 36 px, sin cortes; rótulo
  "Mientras esperaba, el elevador trabajó / Elevador parado: 0 horas" legible. Tarjeta de cierre y línea chica (~40 px) bien.
- Ortografía de burbujas y carteles bien ("Sacale foto y bajá el auto.", "Pasá, Graciela.", "¡Viste! Yo siempre digo
  que sí.").
