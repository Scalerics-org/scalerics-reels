# taller-te-transfiero · revisión de arte r3 (sobre renders/r3/taller-te-transfiero-final.mp4, 49,41 s, 1080x1920, 30 fps)

Método (solo ffmpeg): 198 cuadros cada 0,25 s (`renders/qa-arte-r3/f/f_NNNN.jpg`, NNNN = t*4 + 1) y 17 hojas de 12 cuadros con el
tiempo impreso en centésimas (`renders/qa-arte-r3/h/h_01..17.jpg`), miradas todas; 35 cortes detectados (scene > 0,25) + el
cartel de salida (26,0) a mano, cada uno ±6 cuadros a 30 fps con el número de cuadro impreso (`renders/qa-arte-r3/c/c_NN_<cuadro>.jpg`,
de a cuatro en `c/S00..S08.jpg`); cuadros a resolución completa y tiras de detalle en `renders/qa-arte-r3/big/`
(nN.jpg = cuadro N, t = N/30; `llave.jpg`, `cero.jpg`, `daniel.jpg`, montajes `m1..m3.jpg`).

**Veredicto: SE ENTREGA.** No encontré ningún defecto ALTA. Los 4 ALTA de r2 están resueltos de verdad (no quedan dedos
sueltos, ni el tubo verde, ni dedos atravesando el celular, ni el cartón flotando), y los 4 MEDIA también. Quedan 4 MEDIA
nuevos, todos de legibilidad o de tiempo en pantalla y todos de arreglo barato; conviene corregirlos si hay otra pasada,
pero ninguno es un bug que un dueño mirando en el celular lea como error.

## Estado de los defectos de r2
| # | r2 | estado | qué se ve ahora |
|---|---|---|---|
| ALTA 1 | Índices despegados en los insertos de pantalla | **resuelto** | Sin dedos: un círculo pulsa sobre el botón y el celular lo sostiene un puño entero con manga (banco 14,3-15,2; tablet 26,5-27,3; Walter 29,5-31,1; Daniel 33,1-34,9; Óscar 41,9-42,7; Hugo 42,7-44,1). Efecto colateral: el círculo tapa una letra del botón (MEDIA 2). |
| ALTA 2 | Brazo-tubo de Maxi en la pizarra | **resuelto** | Marcador solo, chico, con la punta junto a la última letra (`big/n195.jpg`); cada renglón termina antes de que arranque el siguiente (`c/S01.jpg`, `c/S02.jpg`). El borrado es con borrador, sin mano. |
| ALTA 3 | Dedos de Óscar atravesando el celular (P3) | **resuelto** | 15,23-16,37: celular delante de la mano, pantalla limpia (`big/m3.jpg` panel 1). |
| ALTA 4 | Cartón flotando en Q1k | **resuelto** | Plano sacado; la llave pasa en el plano a dos 31,6-32,6 sin saltos ni objetos en el aire (`big/llave.jpg`). |
| MEDIA 1 | Cartel "MECÁNICA ÓSCAR" cortado y pisado | **resuelto** | Ya no aparece en ningún plano. |
| MEDIA 2 | Montos que se escriben solos | **resuelto** | El marcador acompaña cada monto (cuadros 236-262, 281-293, 296-308). |
| MEDIA 3 | Panel "Por cobrar" (cara cortada, globo sobre el título, manos-bollo) | **resuelto** | Tablet en el atril, sola, título "Por cobrar" libre, globo arriba (36,57-38,5). Nuevo: el "$ 0" dura poco (MEDIA 3). |
| MEDIA 4 | El celular de Hugo desaparece | **resuelto** | 44,1-45,67: lo tiene en la mano, con la notificación en pantalla. |
| BAJA 1 | "N:" asomando en el cuadro 0 | resuelto | `big/n0.jpg` limpio. |
| BAJA 2-3 | Llave en la panza de Walter / P1k con piso vacío | resuelto | P1k más cerrado; en 4,57-6,3 Walter tiene llave y cartón en la mano. |
| BAJA 4 | Hugo casi de nuca en "Sos el primero." | sigue (BAJA) | 44,7-45,67: perfil casi completo, se ve un ojo y el bigote; se entiende. |
| BAJA 5 | Rayas en la pizarra borrada | resuelto | Sin rayas (el plano corta antes de terminar de borrar, ver BAJA 3). |
| BAJA 6 | Globo de Q4 tapa la hora | resuelto | "9:01" visible debajo del globo (41,9-42,7). |
| BAJA 7 | Falta el plano final de P4 | sigue (BAJA, editorial) | De "Sos el quinto hoy." va directo al cartel. No es un defecto visual. |

## ALTA
Ninguno.

## MEDIA
1. **El globo de Daniel le tapa la frente y el borde de los anteojos.** 8,60-9,57 (`big/n285.jpg`, `h/h_04.jpg` 900-925). El globo
   "Te transfiero mañana." baja hasta las cejas y la cola cae entre los dos ojos; del pelo para arriba no se ve nada. Es el único
   plano del reel con un globo encima de una cara. Sugerencia: subir el globo ~230 px (hay 240 px de pared libre arriba) o
   bajar el encuadre para que la cabeza entre entera, como en el plano de Graciela.
2. **El círculo de "tocar" tapa una letra del botón mientras espera.** "Cerra○ orden" 26,5-27,0; "Pa○ar" de Walter 29,5-30,0;
   "Pa○ar" de Daniel 33,07-34,2 (más de 1 s); "Con○mar" 41,9-42,2 (`big/m2.jpg` panel 2, `h/h_10.jpg`, `h/h_12.jpg`, `h/h_15.jpg`).
   El disco blanco relleno queda justo en el medio de la palabra; "Pagar" es la palabra que vende el reel. Cuando se aprieta pasa
   a anillo y se lee bien. Sugerencia: en reposo usar el mismo anillo sin relleno (o relleno al 25 %), o apoyarlo en el borde
   inferior derecho del botón en vez de en el centro del texto.
3. **El "$ 0" verde del panel dura 0,57 s.** Aparece en el cuadro 1138 (37,93) y el plano corta en 1155 (38,50)
   (`big/cero.jpg`). Es el número que mejora, el remate de la parte 2, y entra junto con el cuarto "Pagado ✓" y el globo "Todos.":
   tres cosas nuevas en medio segundo. Sugerencia: sostener el plano 0,4-0,5 s más (se puede sacar del plano de Maxi 34,87-36,57,
   que es repetido de la parte 1) o adelantar los tildes 0,3 s.
4. **"Pago recibido ✓" de Daniel se ve 0,2 s y apretado contra el rótulo.** Cuadros 1040-1045 (34,67-34,87) (`big/daniel.jpg`):
   la tarjeta verde aparece 6 cuadros, en ~30 px, encajada entre el botón y el rótulo "Al que quedó debiendo…". Nadie llega a
   leerla; el pago de Daniel se entiende solo por "Ahí va." y el botón oscurecido. Sugerencia: adelantar el toque ~0,4 s (el
   círculo espera más de 1 s quieto) y bajar el rótulo ~70 px, como en el inserto de Walter, donde la misma tarjeta dura 0,8 s.

## BAJA
1. Corte a 3,50: el globo "Te transfiero." sigue 3 cuadros (105-107) dentro del inserto de la llave, en otra posición, y se va
   (`c/S00.jpg` fila 3). Un parpadeo de 0,1 s; cortar el globo en el cuadro 104.
2. "Pagado ✓" en la tablet del atril dura 0,47 s (31,13-31,60, `h/h_11.jpg` 3125). Se lee porque es grande, pero es la idea
   central ("pagado antes de dar la llave"); si se puede, 0,2 s más.
3. El borrado de la pizarra corta a medio camino: en el último cuadro (1172, 39,07) todavía queda "EREN" (`big/m3.jpg` panel 2,
   `c/S07.jpg` filas 1-2). Se entiende el gesto; mejor que el borrador llegue al final o que acelere.
4. El marcador de la pizarra es chico (~110 px) y flota solo; en el TOTAL es negro con tapa verde y escribe en rojo, y va ~40 px
   adelantado respecto de la letra (10,5-11,0, `big/m1.jpg` panel 2). Nadie lo nota a velocidad normal.
5. Franjas sin nada: el tercio de arriba en 4,57-5,0 y 17,25-19,0 (pared lisa cuando se va el título) y la mesa de abajo en los
   planos de Maxi (12,6-14,3 y 34,87-36,57), con tres barras grises que no se identifican como herramientas (`big/m1.jpg` panel 3).
6. Los chips de fecha cambian de estilo: blanco en P1/P3, rojo apagado en "Lunes 30, 9:00." de P4 (16,4-18,9; el de menor
   contraste, igual se lee) y verde en toda la parte 2. Si es código de color problema/solución, está bien; lo anoto por si no fue a propósito.
7. Q4 (39,1-41,9): Óscar ya tiene el celular levantado a la altura del pecho desde el primer cuadro, antes de que Hugo hable,
   y Hugo le ofrece la factura a una mano ocupada y la retira (`big/m3.jpg` panel 3). Se lee como "ya estaba listo"; aceptable.
8. Pendientes de r2: Hugo de perfil cerrado en "Sos el primero." y el plano final de P4 que no está (editorial).

## Lo que está bien
Cuadro 0 con "TALLERES MECÁNICOS" gigante, el chip "Viernes, 18:30." y la escena en curso (Walter, Óscar con la llave y la
orden); ninguna mano ni dedo suelto, nada atravesando celulares ni caras; ojos abiertos y bocas que se mueven en todos los
parlamentos; ninguna pantalla negra ni cartel vacío o semitransparente; sin saltos de continuidad (llave, celulares, libreta,
mate); nada cortado por el borde que importe; todos los textos de interfaz en ~32-40 px o más; ortografía de globos, pizarra,
libreta, interfaces y rótulos sin errores (tildes de Óscar, Néstor, Gomería, Mecánica, Comentá, cómo; sumas 18.400 + 9.200 +
31.500 + 12.700 = 71.800 y la bajada 53.400 → 44.200 → 12.700 → 0 cierran); time card limpia y sin "Scalerics"; cierre con
"Comentá COBRO" grande y legible 3 s, "scalerics.com" en verde dentro de la zona segura.
