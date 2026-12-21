# taller-el-repuesto · revisión de arte r3 (final, QA visual sobre el MP4 final)

Fuente: `renders/taller-el-repuesto-final.mp4` (53,18 s, 1080x1920, 30 fps). Solo ffmpeg, sin Chrome.
Método: cuadros cada 0,25 s (213, hojas `/tmp/claude-0/rev/taller-el-repuesto-arte-r3/h/h01..h09.png`), tiras de 7 cuadros a
30 fps en los 33 cortes detectados (`.../c/g0..g3.png`), P3s a 30 fps (`c/pararse.png`, `c/par2.png`), P3w (`c/p3w.png`),
cuadros completos (`.../f/`) y la portada.

**Veredicto: NO se entrega.** 1 alto (nuevo, causado por la corrección de A2 de r2), 3 medios, 6 bajos.

## Alta

| # | Segundo | Defecto | Cuadro | Corrección |
|---|---|---|---|---|
| A1 | 21,20-21,83 (P3w, Walter: "¿Llegó?", el remate del remate) | **La nuca de Óscar tapa la pantalla**: la cámara queda pegada a la parte de atrás de su cabeza, una bola marrón y gris que ocupa ~75 % del cuadro. De Walter, el que habla, se ven solo la camisa, la corbata y la mano con la heladerita; **la cara no aparece** y la cola de la burbuja apunta a la nuca. Lo más probable es que venga del cambio de A2 de r2 (el paso al costado de Óscar, OSC_K 0,82 / -1,95): ahora queda parado entre la cámara de P3w y Walter. En r2 este plano era un primer plano limpio de Walter. | f/t21.3.png, c/p3w.png, c/g1.png (fila 21.2) | Rehacer la cámara de P3w con Walter en cuadro y la cabeza entera (o sacar a Óscar de la línea: hombro desenfocado al borde, no más del 25 % del cuadro). Volver a mirar 21,2-21,83 a 30 fps. |

## Media

| # | Segundo | Defecto | Cuadro | Corrección |
|---|---|---|---|---|
| M1 | 48,7-50,2 (Q4b, "Tirala. Me compré un banquito.") | **La burbuja de dos renglones ocupa todo el ancho y toca los dos bordes** (x ≈ 5 a 1075). | f/banq.png, h09 | Burbuja más angosta (letra un poco más chica o tres renglones) con 40 px de margen. |
| M2 | 32,7-34,8 (Q2, Hugo con la caja) | Volvió el defecto de r1: **la cabeza de Hugo parece apoyada sobre la caja**. Se ven apenas los hombros blancos y, después de apoyarla, ninguna mano (solo una asoma en 32,8). Hugo está de perfil y con un solo ojo. En 32,7-33,1 aparecen sobre el mostrador cinco palitos grises sueltos debajo de la caja, que se leen como astillas sueltas y no como líneas de impacto. El lector (34,25) ahora sí se entiende. | f/q2.png | Bajar la caja o subir a Hugo hasta que se vean el pecho y las dos manos sobre la caja; sacar los palitos o dibujarlos como líneas de impacto planas. |
| M3 | 44,67-46,03 (Q4a) | El auto de Graciela entra **chico, al fondo**, con más de la mitad de abajo de piso vacío; después queda cortado por la izquierda bajo el rótulo "Salió al otro día". Son 1,4 s sin protagonista grande. | h08 (44,75-45,75) | Cámara más baja y cerrada sobre el lugar del auto: que el auto llene el ancho. |

## Baja

| # | Segundo | Defecto | Cuadro |
|---|---|---|---|
| B1 | 29,77-31,0 (Q1d) | Maxi, el que pregunta "¿Quién lo pidió?", queda cortado por el borde izquierdo (media cara de perfil) y la tablet queda contra el borde derecho. Aceptable como plano por encima del hombro. | f/trio.png (izq.) |
| B2 | 26,5-28,1 (Q1) | Por encima del hombro, la tablet ocupa ~25 % del ancho y no se lee hasta el inserto. Aceptable porque el inserto viene enseguida. | h05 |
| B3 | 21,83-24,0 (P3r) | La etiqueta de la tapa se ve al revés detrás de las piernas de Óscar. Es coherente (se mira desde el lado de Walter), pero distrae. | f/t22.2.png |
| B4 | 14,25-15,6 (P3h) | Arriba asoma el cartel "HUGO…", cortado por el borde. | h03 |
| B5 | 15,77-16,0 (P3p) | La pantalla del celular "Hugo Rep…" queda cortada por el borde derecho (0,25 s). | f/t15.75.png |
| B6 | portada.png | Óscar aparece de espaldas, de 3/4 (casi sin cara). Cumple la regla 7: personajes arriba; `grande` "¿Y el radiador?", `chica` "Jueves, 18:00.", `sello` "TALLERES"; navy, velo 11,18,32, verde; textos entre y 285 y 1635. Sin texto del video. | port.png |

## Puntos pedidos

- **P3s (19,30-20,3): resuelto.** Óscar se para hacia adelante sin hundirse en la tapa: las piernas y las manos quedan por delante de la caja. Sigue un movimiento continuo hacia la izquierda mientras la cámara baja a la tapa (19,73-19,90), sin saltos de pose. La tapa se lee de 19,9 a 21,2 (RADIADOR · MECÁNICA ÓSCAR + remito). Las cejas quedan pegadas en el perfil.
- **"Mañana." del jueves (11,0-12,0): resuelto.** La burbuja dura ~1 s, junto con el rótulo rojo, sin pisarse.
- **Q2:** ver M2. El lector ahora se lee (crema con franja verde y la línea roja sobre la etiqueta).
- **P1p (5,40-5,80):** los dos enteros y sin el árbol; chicos (cabeza ~200 px), pero se entiende. OK.
- **Q1t (28,17-29,77):** ya no hay pantalla lisa (líquido refrigerante, mano de obra, mangueras); la tarjeta entra en 28,53. La burbuja "Pedido." apoya en el marco de arriba de la tablet sin tapar el texto. OK.
- **Portada:** OK (B6).

## Defectos de r1 y r2, uno por uno

- r1 A1 (Hugo sin teléfono): resuelto (14,4-15,7, el celular contra la oreja).
- r1 M1 (la caja aplastada flota): resuelto (46,0-47,6, Maxi la agarra con las dos manos).
- r1 M2 / r2 M1 (Hugo, cabeza sobre la caja): **no resuelto** (M2 de r3).
- r1 M3 / r2 M2 (P1p): resuelto.
- r1 M4 (P3w): estaba resuelto en r2 y **se rompió** (A1 de r3).
- r1 M5 (Q1 de perfil): resuelto.
- r1 M6 / r2 A2 (Óscar al pararse): resuelto.
- r1 M7 (sombrilla en la nuca): resuelto (40,2-44,6, la sombrilla queda separada de la cabeza).
- r1 M8, M9, M10: resueltos.
- r2 A1 (burbuja "Mañana."): resuelto.
- r2 M3 (portada): resuelto.
- r2 M4 (Q1t lisa): resuelto.
- r2 B2 (P3k sin cabeza): ahora el empuje de cámara es solo a la caja. OK.
- r2 B3 (guía del rótulo rojo): se ve mejor. OK.
- r2 B4 (llave): se ve chica en verde entre las manos (42,5). OK.
- r2 B5 (sombrilla detrás de "¡A La Paloma!"): resuelto (la burbuja va a la derecha).
- r2 B6 (mate en el cierre): resuelto (se ve la bombilla sobre la tarjeta).
- r2 B7 ("11:14"): resuelto (grande).
- r2 B8 (lector y Maxi): aceptable.
- r1/r2 B1 (papel ESPERA RADIADOR): apagado a propósito, no cuenta.

Sin texto fantasma ni cuadros negros en los 33 cortes. El cartel (24,0-26,5) entra y sale limpio. El iris abre sobre la
escena, sin agujero negro. Ortografía de burbujas, chips, tablet, celular y tarjeta: correcta. Cierre 50,2-53,18 (3,0 s):
cabeza entera, LLEGÓ dentro del recuadro, la línea chica con scalerics.com desde 51,5.
