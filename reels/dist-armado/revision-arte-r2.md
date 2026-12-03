# dist-armado · revisión de arte r2 (QA visual independiente sobre renders/dist-armado-final.mp4, 44,78 s)

Material (todo en `renders/qa-r2/`): cuadros cada 0,25 s (`f/f001…f179.png`, cuadro n = (n-1)·0,25 s), hojas de contacto
`hoja0-5.png` (7,5 s cada una), cuadros a tamaño completo `full/t<seg>.png` (pares/tríos en `p_a … p_l.png`), cuadro por cuadro
a 30 fps ±0,5 s en los 31 cortes detectados (`cortes/c_<corte>.png`, con el segundo impreso abajo; agrupados de a dos en
`v_1 … v_10.png`), recortes `z_gorra.png`, `z_gorra_frente.png`, `z_q4caja.png` y `portada_chk.png` (rojo = y 285 / 1635).
Cortes medidos con ffmpeg (scene): coinciden con los planos de NOTAS-constructor (+0,02-0,03 s).

**Veredicto: sin ALTAS.** Los 3 altos de r1 están resueltos. Quedan 7 MEDIAS (dos son restos de r1: gorra de frente y
cabeza de Darío en Q2p) y varias BAJAS. Se puede entregar después de una ronda corta sobre las MEDIAS; ninguna rompe el chiste.

## ALTA
Ninguna.

## MEDIA

| # | Seg | Cuadro | Defecto | Arreglo |
|---|-----|--------|---------|---------|
| M1 | 2,57-3,77 (P2) | full/t3.0.png, full/t3.4.png, p_b.png, p_c.png | Darío queda cortado por el borde derecho (medio cuerpo afuera) y el remito agrandado ×2,3 también: se lee "REMIT / GRAC… / Arroz 1… / x 10", sin el "IELA". El cartel "B-3" queda tapado por su brazo ("-3"). | Correr la cámara ~120 px a la derecha o achicar el remito a ×1,8 para que entre entero dentro de x 1000; que el brazo no tape el B-3. |
| M2 | 3,30-3,75 (P2) | full/t3.4.png, full/t3.6.png, cortes/c_3.767.png | La caja de ACEITE que sale de B-3: a 3,4 la mano está metida dentro de la caja y la caja atraviesa la de atrás; a 3,6 cuelga delante del estante tocada solo por la punta de los dedos en la esquina de arriba (parece que flota). Resto de M3 de r1. | Caja hija de la mano agarrada por el costado (palma contra la cara lateral), y sacarla hacia la cámara antes de bajarla para que no interpenetre la caja vecina. |
| M3 | 15,03-15,43 (P5r) | full/t15.2.png, cortes/c_14.933.png | Sorbo de mate de Rubén: el mate sube solo y se separa de la mano (la mano queda al costado, abajo, cerrada en el aire) y la bombilla termina en el mentón, no en la boca. Objeto despegado de su soporte, 0,4 s en primer plano. Resto de B9 de r1 (ahora más visible). | Mate como hijo de la mano durante todo el gesto; la punta de la bombilla a la altura de los labios (debajo del bigote), o sacar el sorbo y dejar el mate quieto en la mano. |
| M4 | 10,37-13,70 (P4b) y 1,57-2,56 | z_gorra_frente.png, full/t11.5.png | Gorra de Darío **de frente**: la visera se ve de canto como una tira verde fina, corrida hacia la derecha de cuadro (no está centrada sobre la cara) y con la banda oscura debajo se sigue leyendo como "vincha". De perfil (10,3) y de espaldas (0,0) ya está bien pegada (z_gorra.png). Resto de M2 de r1. | Centrar la visera sobre la nariz, inclinarla 15-20° hacia abajo y alargarla para que desde la cámara a la altura de los ojos se vea su cara superior; revisar de nuevo 1,6, 10,4 y 11,5. |
| M5 | 26,13-26,75 (Q2p) | full/t26.3.png, full/t26.68.png, cortes/c_26.133.png | La oreja y un ojo de Darío siguen asomando cortados en la esquina superior izquierda durante todo el plano (mancha marrón + ojo blanco). La caja ya no vuela sola (se apoya con la mano encima). Resto de M10 de r1. | Cámara un poco más baja o más a la derecha para que la cabeza salga de cuadro entera, o abrir hasta que entre la cara completa. |
| M6 | 31,75-34,94 (Q4) | z_q4caja.png, full/t34.0.png, p_i.png | La caja ARROZ que Graciela "abre" está **vacía por dentro** (fondo kraft liso). En P3 la de ACEITE estaba llena de botellas; acá dice "me llegó todo" sobre una caja vacía, que se puede leer como "no llegó nada". Además el delantal blanco de Graciela entra en el volumen de la caja por encima de la solapa trasera derecha. | Llenar la caja con 2 filas de paquetes de arroz (el mismo modelo del paquete de "Todo arroz.") y correr a Graciela unos cm hacia atrás (o la caja hacia la cámara). |
| M7 | 40,40-41,70 (Q5m, panel) | full/t41.2.png, cortes/c_41.7.png | Panel del mes: el monitor ocupa solo la franja y≈620-1300; abajo queda el escritorio gris y una franja navy vacía y≈1580-1920 (18 % del cuadro). El almanaque "NOVIEMBRE / 1" sale cortado por el borde derecho y, además, dice "1 de noviembre" encima de un resumen de "Noviembre · 486 pedidos" (y P3 es "Martes", y el 1-11-2026 es domingo): el dato se contradice. | Push-in o cámara más baja para que el monitor llene ~70 % del alto útil; el almanaque entero o fuera de cuadro, y con "DICIEMBRE 1" (martes 1-12-2026, coherente con el cierre del mes) o sin número. |

## BAJA

| # | Seg | Cuadro | Defecto | Arreglo |
|---|-----|--------|---------|---------|
| B1 | 2,57-3,77 | cortes/c_2.567.png | El cartel de pasillo ("…4", marco verde) cortado por el borde superior, solo se ve la base. | Que entre entero o que salga de cuadro. |
| B2 | 3,93-4,26 | cortes/c_3.767.png | P2b: las puertas cierran y el camión no se mueve antes del corte ("sale" no se ve). Los pallets ya están adentro (M4 r1 resuelto a medias). | Que arranque 0,2 s antes del corte. |
| B3 | 7,53-10,36 | full/t8.5.png | P4: la nuca/oreja de Rubén toca el borde izquierdo. | Cámara 40 px a la izquierda. |
| B4 | 13,20-13,70 | full/t13.5.png | El rótulo de los cruces tapa el remito HÉCTOR en la mano de Darío (B10 r1, queda). | Rótulo arriba del pecho, a la izquierda de la cara, o achicar la tarjeta. |
| B5 | 14,93-17,52 · 37,1-40,4 | full/t15.2.png, full/t16.9.png, full/t37.5.png | El celular de Rubén toca el borde (izquierdo en P5r/P5r2, derecho en Q5r) y el pulgar tapa "Súper Héctor". | Correrlo 40-60 px hacia adentro; pulgar al costado de la pantalla. |
| B6 | 21,97-22,00 | cortes/c_22.21.png | El iris arranca como un punto oscuro (hombro navy de Darío) sobre el verde; dura 1-2 cuadros. | Centrarlo en la tablet (pantalla clara). |
| B7 | 24,0-24,7 | full/t24.3.png | Q1c: el haz rojo barre las cajas pero no se ve ni la mano ni el lector (se arregló la cabeza cortada de M9 r1). | Que asome la mano con el lector en el borde inferior derecho. |
| B8 | 24,70 | v_4.png | El contador de la tablet aparece directamente en "5 de 10" (no se ven 1-4). Se entiende igual. | Arrancar en 2-3 o mostrar el salto. |
| B9 | 22,8-27,3 · 31,1-31,8 | v_3.png, v_4.png, full/t31.4.png | Textos secundarios de interfaz por debajo de ~36 px: "10 cajas", "Rotisería Graciela" y "Cargar al camión" (gris) en la tablet (~28-34 px); "Distribuidora Rubén" en el remito de Graciela (~32 px). | Subirlos a 36 px. |
| B10 | 27,30-28,0 | full/t27.6.png, v_5.png | Q3 (callback del cuadro 0): Darío sale por la izquierda cortado a la mitad y el plano queda dominado por la escalera vacía, con Rubén chico arriba. Funciona, pero es más flojo que el cuadro 0. | Opcional: Darío entra en diagonal hacia el muelle en vez de salir por el borde. |
| B11 | Portada | portada_chk.png | El sello "DISTRIBUIDORAS" pisa la parte de arriba del pelo de Graciela, y debajo de "MARTES, 11:20." asoma tenue el "ACEITE" de la caja. Todo lo importante entre y 285 y 1635; la escena del dolor (Graciela + botella ACEITE + caja) llena la mitad de arriba; la tilde no pisa la chica. | Opcional: subir el sello 30 px (fuera del pelo) o bajar el encuadre; velo un poco más opaco en y 1150-1250. |

Ortografía: sin errores en burbujas, rótulos, interfaz, cartel y cierre ("Darío, ¿está todo?", "¡Todo, jefe!", "Cambiado. Pero todo.",
"El arroz me lo quedo.", "De no haberlo pedido.", "Llegó todo. ¿Me hacés descuento?", "De haberlo pedido.", "Lo vi.",
"Un sistema de armado más tarde…", "Comentá ARMADO", "scalerics.com"). Ningún texto blanco sobre fondo claro. Ningún texto
fantasma en cortes (P1→P1b limpio en 1,567). Números coherentes: 2318 Graciela / 2319 Héctor en tablet, remito y stickers;
9→10 de 10; 22/22/2 del día; 486/23/0/$0 del mes; $ 4.200 y 10 %. Única incoherencia: el almanaque (M7). Último cuadro no negro.

## Estado de los defectos de r1

| r1 | Estado | Nota |
|----|--------|------|
| A1 burbuja tapa la cara de Rubén | **Resuelto** | 0,9-1,55: burbuja debajo de la boca, cara libre (c_1.567.png). |
| A2 cartel GRACIELA espejado | **Resuelto** | Se lee bien en 0,0 y en Q3. Queda cortado "RACIELA" por el borde (sin gravedad). |
| A3 manos de Graciela en la boca | **Resuelto** | P3 y Q4: manos y cúter en la cinta, bajo el mentón (p_d.png, p_i.png). |
| M1 frentes ACEITE en P1 | Resuelto | |
| M2 gorra de Darío | **Parcial** | Perfil y espaldas bien; de frente sigue leyendo como vincha (M4 r2). |
| M3 caja de B-3 y brazo | **Parcial** | B-2 y B-3 en cuadro; la mano sigue sin agarrar la caja (M2 r2). |
| M4 camión vacío | Parcial | Pallets adentro; el camión no sale (B2 r2). |
| M5 celular de Rubén en P3 | Resuelto | A la vista, en la mano. |
| M6 celular de Héctor | Resuelto | |
| M7 remito de canto | Resuelto | No se reproduce. |
| M8 iris | Resuelto | Texto fuera antes, chip después; queda B6 (punto oscuro 1-2 cuadros). |
| M9 Q1c cabeza cortada | Resuelto | Sin cabeza; no se ve el lector (B7). |
| M10 Q2p cabeza + caja que vuela | **Parcial** | La caja ya no vuela; la cabeza sigue en la esquina (M5 r2). |
| M11 "Todo arroz." | Resuelto | Paquete grande, ARROZ entero al costado de la cara. Nuevo: caja vacía (M6 r2). |
| M12 franja vacía del cierre | Resuelto | Rubén en el depósito, tarjeta y línea final bien ubicadas. Nuevo: franja en el panel (M7 r2). |
| M13 remito de P2 chico | Resuelto/nuevo | Ahora se lee, pero se corta por el borde derecho (M1 r2). |
| B1 fantasma | Resuelto | |
| B2 pose de Graciela en Q4 | Resuelto | |
| B3 pulgares sueltos | Resuelto | |
| B4 B-2 cortado en Q1t | Resuelto | No se ve en Q1t. |
| B5 rótulo "Incompleto" | Resuelto | Una posición; se va al completar. |
| B6 sticker sobre ACEITE | Resuelto | |
| B7 panel | Parcial | Cuentan juntos; almanaque cortado y franja inferior (M7 r2). |
| B8 tubo de luz / cola | Resuelto | |
| B9 sorbo de mate | **Peor** | Ahora además el mate se despega de la mano (M3 r2). |
| B10 rótulo de los cruces | Queda | B4 r2. |
| B11 remitos chicos en P1 | Queda | Sin gravedad. |
