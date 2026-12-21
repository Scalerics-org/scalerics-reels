# dist-devoluciones · revisión de arte r2 (QA visual sobre el MP4 final corregido)

Fuente: `renders/dist-devoluciones-final.mp4` (50,77 s, 1080x1920, 30 fps). Sin Chrome.
Método: 204 cuadros cada 0,25 s (hojas `/tmp/claude-0/rev/dist-devoluciones-arte-r2/h/h01..h17.png`), cuadro por cuadro
(-0,2/+0,2 s a 30 fps) en los 33 cortes (`.../c/c_<t>.png`, agrupados en `.../c/g_aa..g_ai.png`), la grúa de P2 a 10 fps
(`.../f/grua.png`), Graciela en Q1 a 6 fps (`.../f/graciela.png`) y cuadros completos de lo dudoso (`.../f/t*.png`, `x*.png`,
mosaicos `m1..m8.png`, `m10.png`). Portada: `.../f/portada.png` (con la franja 285-1635 marcada).

**Veredicto: sin defectos de gravedad alta. Se puede entregar.** 0 altos, 5 medios y 10 bajos. Ninguno de los medios
rompe la lectura del chiste ni de la solución; si hay una ronda más, conviene arreglar M1 (texto truncado), M2 y M3 (caras
cortadas en remates).

## Alta
Ninguno.

## Media

| # | Segundo | Defecto | Cuadro | Corrección |
|---|---|---|---|---|
| M1 | 29,81-30,23 (Q2i) | En la lista del retiro los seis renglones dicen **"Caja 1 · pan dul"**: la tilde verde tapa el final de "pan dulce". Parece un error de maquetación. | f/t29.85.png (m6.png, 2.º) | Achicar el texto ("Caja 1 · Pan dulce" a 40 px) o correr la tilde afuera del texto. |
| M2 | 10,83-11,53 y 14,18-15,09 (P4, P4d→"¿Eso cuenta?") | **Nico cortado por el borde izquierdo** (un tercio de la cara afuera) justo mientras dice "Jefe, no hay aceite." y "¿Eso cuenta?"; en el segundo tramo además Rubén entra cortado por el borde derecho (media cabeza). La tablet de Nico se lee "ite girasol / ock:". | f/t10.9.png (m3.png, 2.º), f/t14.5.png (m4.png, 1.º) | Abrir o correr el encuadre para que el que habla entre entero. |
| M3 | 35,0-38,3 (Q3 push-in, "Volvió a la venta" / "Cuenta. A favor.") | Con el push-in **Rubén queda cortado por el borde derecho** (~20-30 % de la cabeza) y Nico por el izquierdo, en el remate de la parte 2. Darío sigue de espaldas, en el centro, sin que se vea la acción de reponer (sí se ven cajas con etiqueta D-121 en el estante). | f/x37.6.png (m10.png, 1.º), f/t35.6.png | Push-in que termine con la cabeza de Rubén adentro (centrar en él), o empezar más abierto. |
| M4 | 38,33-41,31 (Q4, callback) | **El rincón vacío sigue sin leerse**: por el vidrio se ven la estrella, la guirnalda y dos carteles D-118 / D-121 de ~30 px, en parte tapados por la cabeza de Rubén; la franja "DEVOLUCIONES" del piso apenas asoma. El callback se recupera recién en el cierre (ahí sí se lee). Mejoró respecto de r1 (M5), pero no llega. | f/x39.5.png (m10.png, 2.º), f/t38.6.png | Cámara un poco más baja/abierta o un inserto de 0,6-0,8 s del rincón vacío. |
| M5 | 47,33-50,77 (cierre) | **La cabeza de Rubén queda pegada al borde izquierdo** (la oreja cortada) desde que entra la tarjeta; su cabeza tapa la "A" de "A MERMA" (se lee "MERMA"). El resto mejoró mucho (estante con D-118 / D-121 legible, franja). | f/t48.5.png | Correr a Rubén 80-100 px a la derecha o la cámara a la izquierda. |

## Baja

| # | Segundo | Defecto | Cuadro | Corrección |
|---|---|---|---|---|
| B1 | 5,40-5,85 (grúa P2) | La grúa pasa rozando la gorra de Héctor (5,41: su cabeza enorme en cuadro) y el parante navy de la puerta cruza el centro tapando el cartón ("DEVO…") ~0,3 s; mitad de arriba pared gris. Ya no hay burbuja viajando. | f/grua.png | Trayecto que no pase por el parante. |
| B2 | 6,09-6,30 (P2) | El rótulo "¿Nota de crédito? No." tapa la mitad del cartón ("DEVO…") unos 6 cuadros, hasta que el push-in lo destapa. (Anotado por el constructor.) Aceptable. | f/t6.1.png (m2.png, 2.º) | Rótulo más a la derecha o más abajo. |
| B3 | 9,82-10,83 (P3c) | El rótulo "Descontado este mes · − $ 84.000" queda encima del cartón DEVOLUCIONES. | h04 | Subirlo a la mitad de la pila. |
| B4 | 14,05-14,18 (paneo P4d) | El cartón sale por el borde derecho ("DEVOLUCIONE") los últimos 4 cuadros del plano. (Anotado por el constructor.) Aceptable. | c/c_14.18.png | — |
| B5 | 17,66-20,45 (P5) | Rubén cortado por el borde izquierdo (media cara) mientras escucha; el parante de la puerta tapa la nuca de Héctor. Ya no se pegan las cabezas (A2 de r1 resuelto). | f/t17.9.png (m4.png, 2.º) | — |
| B6 | 17,66-22,13 (P5, P5r) | Calendario de pared cortado: "IEMBRE / 29" (P5r, tercio de arriba) y "BRE 9" (P5). | f/t21.0.png | Sacarlo de cuadro o que entre entero. |
| B7 | 20,45-22,13 (P5r) | "Al rincón." sin el rincón en cuadro (atrás se ven estanterías). (Anotado por el constructor.) Aceptable: el remate "Se descuenta solo." cae en P5c con la pila. | f/t21.0.png | — |
| B8 | 25,23-27,42 (Q1) | La caja sigue gris (no kraft) y "PAN DULCE ×12" cortado por el borde izquierdo en el arranque. Graciela bien (ojos abiertos, sin pestañeos raros). | f/t25.5.png | — |
| B9 | 42,12-42,52 (Q4i) | El dedo tapa la "o" de "Pagado" ("Pagad"). (Anotado por el constructor.) Se entiende; es el gesto de tocar el botón. Fondo gris liso de pared detrás del celular (mejoró: la manga de Héctor ahora se ve). | f/t42.3.png | Que el dedo toque el ícono ✓. |
| B10 | 45,98-47,33 (Q5m) | La barra del "6" pisa la "o" de "Mal enviado"; la burbuja "Se descuenta solo." (Rubén fuera de cuadro) apunta con la cola al reloj. | f/x46.3.png | Columna de barras más a la derecha; burbuja sin cola. |

Textos: todo lo que importa está ≥ 36 px; los chicos (subtextos del monitor Q3m "→ a la venta" ~30 px, carteles del rincón en Q4)
son secundarios. Ortografía de burbujas, carteles y tarjetas: sin errores. Sin texto fantasma, sin pops ni saltos de
continuidad en los 33 cortes, sin geometría que atraviese personajes, sin texturas vacías.

## Defectos de r1, uno por uno

| r1 | Estado |
|---|---|
| A1 Rubén cara marrón en P3 | **Resuelto** (piel igual que en P1; P5r también). |
| A2 cabezas pegadas P5/Q5 | **Resuelto** (Héctor en la puerta a distancia; Q5 es otro plano, Héctor del otro lado del vidrio). Queda B5. |
| A3 "DEVOLUCIONE" | **Resuelto** en todos los planos (con margen). Solo B4 en el paneo. |
| M1 nuca color piel P3b | **Resuelto** (P3b es la pila de frente). |
| M2 burbuja que viaja en la grúa | **Resuelto**; el parante sigue (B1). |
| M3 Q2n fondo marrón liso | **Resuelto** (azulejos de la rotisería y dedo). |
| M4 confirmación encimada | **Resuelto** (tarjeta limpia, "La retira el chofer hoy" adentro). |
| M5 rincón vacío en Q4 | **Sigue a medias** (M4 de r2). |
| M6 Q3 Darío/encuadre | **Mejor** (entran los tres, Darío de 3/4 junto a cajas D-121); sigue el corte en el push-in (M3 de r2). |
| M7 Q4i celular flotando | **Resuelto** (dedo con mano y manga); fondo de pared liso (B9). |
| M8 cierre pobre | **Resuelto** (estante alto con D-118 MERMA / D-121 A LA VENTA, guirnalda, franja); queda M5 de r2. |
| M9 cola de burbuja altavoz | **Resuelto** ("Graciela · en altavoz"; "Esas." como cartel arriba). |
| B1 dedo/zanahoria en la tira | **Resuelto**. |
| B2 monitor cortado en P1 | Sigue, aceptado (no molesta). |
| B3 cabezas cruzadas en el paneo | **Resuelto**. |
| B4 burbuja que salta | **Resuelto**. |
| B5 caja de Q1 | Etiqueta ×12 legible y caja abollada; sigue gris (B8). |
| B6 calendario/subtexto del monitor | **Resuelto** en los insertos del monitor. |
| B7 textos chicos del celular | **Resuelto** (≥ 40 px). |
| B8 Q2 chico | **Resuelto** (más cerca del escaneo). |

## Los cuatro que avisó el constructor, juzgados
- Pulgar sobre la "o" de "Pagado" (42,12-42,52): **baja** (B9). No frena.
- "¿Nota de crédito? No" tapando medio cartón en P2: **baja** (B2), dura ~0,2 s.
- Cartón cortado en el paneo de P4: **baja** (B4), 4 cuadros.
- P5r sin plano del rincón: **baja/aceptable** (B7).

## Portada (`portada.png`)
Cumple la regla 7: la pila-arbolito con el cartón DEVOLUCIONES llena la mitad de arriba (fondo limpio, sin subtítulos ni
burbujas), `grande` "¿Qué devoluciones?" (2 palabras, entre signos), `chica` "29 de diciembre.", sello "DISTRIBUIDORAS" en
verde, fondo navy y velo. Todo lo importante entre y 285 y 1635 (el texto termina en ~1590). Detalles bajos: la estrella de
la punta queda arriba de 285 y se pierde en el velo, y el sello pisa la guirnalda de arriba; no hay personaje (vale como
"el objeto que duele"). El campo `nota` de `portada.json` quedó desactualizado ("Falta correr…"): no afecta.
