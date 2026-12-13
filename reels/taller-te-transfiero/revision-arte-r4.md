# taller-te-transfiero · revisión de arte r4, pasada final (sobre renders/r4/taller-te-transfiero-final.mp4, 49,81 s, 1080x1920, 30 fps, 1494 cuadros)

Método (solo ffmpeg, sin Chrome): 199 cuadros cada 0,25 s (`renders/qa-arte-r4/f/f_NNNN.jpg`) en 17 hojas de 12 con el tiempo
impreso en centésimas (`renders/qa-arte-r4/h/h_01..17.jpg`), miradas todas; 36 cortes detectados (scene > 0,25); cuadro por
cuadro a 30 fps (-6/+7 cuadros) en 3,50, 8,60, 9,57 y en TODOS los cortes desde 26 s: 26,0 · 26,5 · 27,3 · 29,5 · 31,13 ·
31,6 · 33,07 · 35,17 · 36,8 · 38,9 · 39,5 · 42,3 · 43,1 · 44,5 · 46,1 · 46,77 (`renders/qa-arte-r4/c/c_<cuadro del corte>.jpg`;
la etiqueta k de cada hoja = cuadro del corte - 6 + k). Detalle a tamaño grande en `renders/qa-arte-r4/big/`
(`m1..m4.jpg`, `walter_sale.jpg`, `tiempos.jpg` con el reloj impreso).

**Veredicto: SE ENTREGA.** Ningún ALTA y ningún MEDIA. Los 4 MEDIA de r3 están resueltos de verdad, las BAJA corregidas
también, y no encontré regresiones en las zonas tocadas ni en lo que se corrió de tiempo después de 33 s (ninguna burbuja ni
rótulo desfasado, ningún texto fantasma en los cortes). Quedan solo BAJA, ninguna la lee como error un dueño en el celular.

## Estado de los defectos de r3
| # | r3 | estado | qué se ve ahora |
|---|---|---|---|
| MEDIA 1 | Globo de Daniel tapa frente y anteojos | **resuelto** | 8,60-9,57: cabeza entera en cuadro, globo arriba con ~15 px de aire sobre la calva, cola a la izquierda de la cabeza. Pelado con pelo castaño a los costados: se lee como un señor pelado, no raro ni cortado (`big/m1.jpg` panel 1, `c/c_0258.jpg`, `c/c_0287.jpg`). |
| MEDIA 2 | Círculo de "tocar" tapa una letra | **resuelto** | Anillo navy sin relleno al borde derecho del botón; "Cerrar orden", "Pagar" (x2) y "Confirmar" se leen enteros en reposo y al apretar (el botón se oscurece y el anillo se abre) (`big/m2.jpg`, `big/m4.jpg` panel 1, `c/c_0795.jpg`, `c/c_0819.jpg`, `c/c_0885.jpg`, `c/c_0992.jpg`, `c/c_1269.jpg`). Ver BAJA 1. |
| MEDIA 3 | "$ 0" dura 0,57 s | **resuelto** | Entra en 37,90 y el plano corta en 38,90: 1,0 s medido (`big/tiempos.jpg` fila 2). "Todos." cae con el $ 0. Las bajadas 71.800 → 53.400 → 44.200 → 12.700 → 0 se leen. |
| MEDIA 4 | "Pago recibido ✓" de Daniel 0,2 s y apretado | **resuelto** | Entra en 34,40 y corta en 35,17: 0,77 s medido (`big/tiempos.jpg` fila 1); el texto y el tilde quedan libres sobre el rótulo (`big/m3.jpg` panel 2). |
| BAJA 1 | Globo "Te transfiero." 3 cuadros dentro del inserto de la llave | resuelto | Corte limpio en el cuadro 105 (`c/c_0105.jpg`). |
| BAJA 3 | Borrado de pizarra a medias | resuelto | Pizarra limpia desde el cuadro ~1180 (39,33); corta en 39,50 (`c/c_1167.jpg`, `c/c_1185.jpg`). |
| BAJA 2 | "Pagado ✓" de la tablet 0,47 s | sigue (BAJA, declarado como no tocado) | 31,13-31,60. Grande y verde, se lee. |
| BAJA 4-8 | marcador chico, franjas vacías, color de chips, Q4, Hugo de perfil | siguen (BAJA) | Sin cambios; ninguna empeoró. |

## ALTA
Ninguno.

## MEDIA
Ninguno.

## BAJA
1. **El anillo en reposo se lee como un ícono del botón, no como un dedo.** 26,5-27,0; 29,5-30,0; 33,07-34,2; 42,3-42,6
   (`big/m2.jpg`). Quieto parece un "radio button" dentro del botón; recién al apretar (oscurece + onda) se entiende como toque.
   No tapa nada y la acción se entiende igual. En "Confirmar" queda a ~12 px de la "r" (`big/m4.jpg` panel 1): justo, no pisa.
2. **Parte 1, banco (14,4-15,1): el disco verde del gesto de "tirar para actualizar" pasa por encima del saldo** y tapa un "0" de
   "$ 9.300" unos 0,3 s (`big/m1.jpg` paneles 2-3, `h/h_05.jpg` 1450-1475). No es zona tocada (ya estaba en r3); el saldo se lee
   limpio antes (14,25) y después (15,0). Si hubiera otra pasada, mover el gesto 80 px a la derecha del número.
3. **Inserto de Daniel (33,25-35,17): arriba queda apilado** chip "Sábado, 10:00." + globo + celular; el globo tapa la barra de
   hora del celular y, cuando crece a "Uh, cierto. / Ahí va.", pisa el borde del encabezado y desplaza al chip (`big/m2.jpg`
   panel 3, `big/m3.jpg` panel 2). No tapa ningún texto que importe.
4. **El rótulo de la parte 2 tapa el borde inferior de las tarjetas verdes** "Pago recibido ✓" (Walter 30,2-31,1; Daniel
   34,4-35,17) y sigue 0,47 s sobre el pie de la tablet de "Pagado ✓" (31,13-31,6) (`c/c_0934.jpg`). El texto de las tarjetas
   queda entero.
5. **Walter se va (32,8-33,07): gira 180° en ~0,25 s pasando de frente a cámara** y los últimos 4 cuadros se lo ve de espaldas,
   con el pelo como una tapa recta sobre la nuca (`big/walter_sale.jpg`, `c/c_0992.jpg` cuadros 1-5). Es un instante antes del
   corte; no es zona tocada.
6. Pizarra limpia sostenida solo 0,17 s antes del corte (39,33-39,50): el gesto se entiende, el "quedó en blanco" casi no se ve.
7. Pendientes de r3 sin cambio: "Pagado ✓" de la tablet 0,47 s; marcador chico que flota; franjas lisas (tercio de arriba en
   4,57-5,0 y 17,25-19,0; mesa con tres barras grises en los planos de Maxi); Hugo de perfil cerrado en "Sos el primero."
   (44,5-46,1); Q4 con Óscar ya con el celular levantado.

## Zonas pedidas, una por una
- **3,45-3,65:** corte limpio, sin globo residual; la mano de Walter entra por la izquierda en el cuadro 108, sin saltos.
- **8,57-9,54 (Daniel):** encuadre correcto, nada cortado, ojos abiertos, boca que se mueve; el globo hace pop en el primer cuadro.
- **Anillos 26,5-27,3 / 29,47-30,5 / 33,06-34,2 / 42,28-43,08:** no tapan letras en ningún cuadro (ver BAJA 1).
- **33,06-35,16:** chip verde desde el primer cuadro, rótulo entra en el cuadro 1004, globo en 33,25, toque en 34,2-34,4,
  tarjeta 34,40. Sin texto fantasma.
- **36,78-38,88:** panel entra con "$ 71.800" y cuatro "debe"; tildes cada 0,3 s; título "Por cobrar" libre; "$ 0" 1,0 s.
- **38,88-39,48:** el borrador barre de izquierda a derecha, sin rayas ni mano; termina limpio.
- **Después de 33 s:** globos y rótulos sincronizados con los planos en todos los cortes (35,17 · 36,8 · 38,9 · 39,5 · 42,3 ·
  43,1 · 44,5 · 46,1 · 46,77); el celular de Hugo con la notificación, la libreta con "5. Óscar" tachado en verde y la tarjeta
  de cierre entran sin cuadros en blanco ni textos asomando.

## Lo que está bien
Cuadro 0 con "TALLERES MECÁNICOS" y la escena en curso; ninguna mano suelta ni geometría atravesando caras o celulares; ojos
abiertos y bocas en todos los parlamentos; ninguna pantalla negra o vacía; time card limpia y sin "Scalerics", con la apertura
circular sobre Walter (no sobre una cara vacía); ortografía de globos, pizarra, libreta, interfaces y rótulos sin errores;
sumas y bajadas del panel cierran; cierre "Comentá COBRO" + "scalerics.com" legible 3,0 s (46,77-49,8) dentro de la zona segura.
