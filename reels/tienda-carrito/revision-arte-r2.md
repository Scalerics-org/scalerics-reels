# tienda-carrito · revisión de arte r2 (QA visual independiente sobre el nuevo renders/tienda-carrito-final.mp4, 49,07 s)

Método: cuadros cada 0,25 s (13 hojas `renders/qa-arte-r2/hoja00-12.png`, 4 s por hoja), cuadro por cuadro a 30 fps ±0,3 s en
los 28 cortes (`renders/qa-arte-r2/cut/c_<t>.png`, agrupados en `cut/g0-g9.png`), selección exacta por número de cuadro en las
zonas dudosas (`cut/verde3.png`, `cut/sube2.png`, `cut/rueda2.png`), recortes a tamaño completo (`full_*`, `c_*`, `s_*`), alambre
(`wire_1.png`, `wire_34.png`) y portada (`c_p1port.png`). Rutas relativas a `reels/tienda-carrito/renders/qa-arte-r2/`.

## Estado de los defectos de r1
| r1 | defecto | estado |
|---|---|---|
| 1 | patilla de los anteojos de Graciela atravesando el ojo | **SIGUE** (ver A1) |
| 2 | celular/puño metido en la cara al atender | resuelto (altavoz, celular delante con "Nieta · En llamada") |
| 3 | los 9 carritos desaparecen encogiendo | cambiado a "salen rodando", pero con defectos nuevos (A2) |
| 4 | P1: Mica tapada, globo ambiguo | resuelto (Mica a la izquierda, cara entera, cola a su boca) |
| 5 | chaleco de Mica dentado + mota negra | **SIGUE** (M1) |
| 6 | Mica levita al subir | resuelto (corte a ella ya sentada en 19,56) |
| 7 | globo "Carnaval" parece de Mica | casi resuelto: la cola va a Paola, pero el globo tapa la frente de Mica (B2) |
| 8 | insertos fijos > 3 s | mejorado: ahora hay resaltados cada ~0,5 s; quedan 3,79 s y 3,22 s (B1) |
| 9 | globos tapando "Casa Pao" en el celular | resuelto |
| 10 | media cara de Mica en el inserto de la tablet | resuelto |
| 11 | P2b: mano/cabeza cortadas, sin cajas de freidora/copas | mano/cabeza resuelto; la caja sigue sin leerse (M2) |
| 12 | Q3m chato, más de 9 cajitas | **SIGUE** (M3) |
| 13 | Q4: globo sobre la cabeza, caja de copas cortada | resuelto |
| 14 | "Recuperados 9 → 11" nunca legible | resuelto (inserto 45,18-46,03 con rótulo "Recuperados: 9 → 11 de 23") |
| 15 | P4/Q5 personajes chicos | resuelto/mejorado |
| 16 | moiré del alambre | casi resuelto; queda un poco en paneles de canto (B3) |
| 17 | ceja de Paola sobre el pelo, carrito atravesando el brazo | resuelto |
| 18 | caras de enojo en la parte 2 | Paola resuelto; Graciela **SIGUE** (M4) |
| 19 | portada | resuelto en lo grueso (B10) |
| 20 | calendario tachado en P1 | no verificable: en P1 el calendario queda casi fuera de cuadro |
| 21-24, 26 | cartel cortado, chip fundido, pantalla vacía, falda en bloque, transparencia en Pagado | siguen, baja (B4-B8) |
| 25, 27, 28 | botones de la llamada, borde de la tablet en el cierre, mano en el carrito | resueltos |

## Gravedad ALTA

A1. **4,55-11,56 · 22,79-31,44 · 38,38-41,01 (todos los planos de Graciela) · ALTA · sigue de r1.** En el lente derecho de los
    anteojos hay una barra navy horizontal que va del aro a la pupila: la patilla atraviesa el ojo. Se ve clarísimo en los
    planos medios. `c_gra.png` (26,3 y 27,2), `c_10.png` (izquierda, 10,0), `c_37.png` (derecha, 39,5).
    Arreglo: que la patilla salga del borde exterior del aro y vaya hacia atrás (rotada ~90° respecto al lente), o sacarla.
A2. **34,5-36,3 (los 9 carritos que salen rodando) · ALTA · nuevo.** Las cajas de regalo de los carritos que salen quedan flotando
    sobre el canasto (por encima de la manija, sueltas y girando aparte del carrito), y los carritos que salen atraviesan a los
    estacionados de las filas vecinas (rejilla contra rejilla). Que salen rodando hacia cámara se lee bien. `cut/rueda2.png`
    (cuadros 1048, 1062, 1075), `cut/rueda.png`. Arreglo: emparentar el contenido con la instancia del carrito (misma matriz,
    cajas dentro del canasto); despejar el pasillo o abrir una trayectoria que no cruce otros carritos.
A3. **36,43-36,57 (cuadros 1093-1097), inserto de la tablet · ALTA · nuevo.** Una placa verde oscura (la manija o el paragolpes
    de un carrito que sale, pegado a la cámara) barre la pantalla de arriba abajo y tapa la tablet durante 5 cuadros. Bug de un
    instante, muy visible. `cut/verde3.png`. Arreglo: esconder los carritos que salen cuando arranca el inserto (o terminar antes
    su recorrido), o subir el near plane de la cámara del inserto.

## Gravedad MEDIA

M1. **17,15-20,49 · 42,41-46,03 · MEDIA · sigue.** El chaleco crema de Mica tiene bordes dentados o rotos y una mota negra en el
    panel izquierdo (también en la espalda en 45,9). `c_18.png`, `c_42.png` (izquierda), `c_45.png`. Arreglo: separar el chaleco
    del torso (offset/escala 1,02) y revisar las normales.
M2. **10,88-11,56 (P2b, la bisagra) · MEDIA · sigue en parte.** La caja del carrito de Graciela es una losa crema lisa vista desde
    arriba, sin "FREIDORA DE AIRE" ni la caja de copas: el vínculo con la compra depende solo del cartelito. `c_10.png` (centro).
    Arreglo: girar la caja para que se lea el lateral "FREIDORA DE AIRE" y poner la de copas al lado.
M3. **37,48-38,38 (Q3m, cajitas en la mesa) · MEDIA · sigue.** Más del 40 % de abajo es canto de mesa, mantel navy y cartones lisos.
    Aparecen unas 20 cajitas, no 9 (no cuadra con "9 de 23"). `cut/g7.png` (filas 2-3). Arreglo: cámara más baja y cerca, y
    exactamente 9 cajas.
M4. **27,0-31,4 y 38,38-41,01 · MEDIA (expresión) · sigue.** Graciela con las cejas en V (cara de enojada) cuando le llega el carrito,
    cuando paga ("¡Justo!") y en "¡Pao, llegó! Y es para Navidad.". `c_gra.png`, `c_37.png` (derecha). Arreglo: cejas arriba y curvas.
M5. **45,18-46,03 (Mica empujada en el carrito) · MEDIA · nuevo.** La cara de Mica queda cortada por el borde izquierdo y por el de
    arriba (medio ojo y frente fuera de cuadro) en todo el plano. `c_45.png` (izquierda y centro), `hoja11.png`. Arreglo: abrir la
    cámara o correrla a la izquierda para que entre la cabeza entera.
M6. **0-3,09 y 31,44-34,5 · MEDIA · nuevo.** En el carrito de Graciela, el cartelito de la manija se lee "In ita o" porque las barras
    de la rejilla tapan letras, y al frente del canasto hay un rectángulo verde liso sin nada (parece textura faltante).
    `c_31.png`. Arreglo: cartelito por delante de la rejilla (o renderOrder) y sacar o texturizar el panel verde.

## Gravedad BAJA

B1. **5,25-9,04 (3,79 s) y 27,60-30,82 (3,22 s).** Insertos del celular de más de 3 s. Ahora tienen resaltados escalonados (freidora,
    copas, envío), así que se aceptan, pero un push-in suave ayudaría.
B2. **19,56-22,79 y 42,41-43,77.** Los globos "Esos vuelven para Carnaval." y "¿Y los de Carnaval?" tapan la frente y la parte de
    arriba de la cabeza de Mica (en Q5, un ojo queda a medias bajo el globo). `c_18.png` (derecha), `c_42.png` (izquierda).
B3. **34,0-34,5.** Paneles laterales de los carritos vistos de canto: queda una línea de moiré fino que titila entre cuadros. Mucho
    mejor que en r1. `wire_34.png`.
B4. **0-3,1 · 11,56-17,15 · 17,15-22,8 · 41-42,4.** El cartel "CASA PAO · IMPORTADOS" queda cortado en los bordes o detrás del chip
    ("MPORTADOS", "ASA PAO · IMPORTADOS").
B5. **11,90-12,0 y 14,0-14,1.** El chip "26 de diciembre, 11:00." se funde encima de las letras del cartel de la pared. `cut/g2.png`
    (fila 2).
B6. **5,25-9,04.** La pantalla "Tu carrito" tiene ~30 % de abajo crema vacío.
B7. **4,55-11 · 22,8-31,4.** La falda de Graciela sigue siendo un bloque con textura zigzag sobre el sillón.
B8. **30,82-31,44.** Bajo "Pagado ✓" se ve, apagado, el contenido de abajo ("Terminar mi compra" fantasma). `cut/g5.png` (fila 6).
B9. **0-3,09.** Las manos de Mica flotan a la altura del pecho, por encima de la manija del carrito, sin tocarla. `c_p1port.png`.
B10. **Portada.** Bien en general (Mica grande, gancho legible, sello verde). Los carritos casi no se leen: solo asoman detrás del texto.
     Opcional: más zoom o foco sobre los carritos llenos. (El "SCALERICS" chico de la plantilla no se cuenta.)
B11. **36,33-36,73.** La tablet arranca en "0 de 23" con el 60 % de abajo vacío durante ~0,4 s antes de que corra el contador.

## Lo que está bien en r2
El nuevo P1 (las dos caras y el globo de Mica claros), el remate (calendario 24/25 tachado legible 1 s y primer plano limpio de
"¿Para la del año que viene?"), Graciela en altavoz, las pantallas del celular legibles y con resaltados, el contador 0 → 9 → 11
con importes coherentes ($ 26.100 · $ 31.240), el inserto "Recuperados: 9 → 11 de 23", el cierre limpio y el time card dentro del
área segura. Sin errores de ortografía, sin cuadros negros en los cortes y sin texto de menos de ~36 px en lo importante.

## Totales
ALTA 3 · MEDIA 6 · BAJA 11 · total 20
