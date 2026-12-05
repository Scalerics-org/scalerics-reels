# Revisión de arte · ronda 2 · estetica-te-toca

Revisor independiente (director de arte, QA visual). Sobre `renders/estetica-te-toca-final.mp4` (1080x1920, 30 fps, 43,48 s).
Método: 174 cuadros cada 0,25 s (hojas de contacto `sheets/sNN.png`, 6 s por hoja), cuadro por cuadro a 30 fps alrededor de los 20 cortes
detectados con `select=gt(scene,0.3)` (4,03 · 6,57 · 7,57 · 9,17 · 11,00 · 12,70 · 15,20 · 16,07 · 18,63 · 21,60 · 23,33 · 24,13 · 25,20 · 27,33 ·
28,77 · 29,87 · 32,17 · 32,90 · 35,00 · 40,10) y ~25 cuadros a tamaño completo con recortes ampliados.
Carpeta: `/tmp/claude-0/-home-user-scalerics-reels/8ed9ad3f-a75e-56ef-b85e-33961c70d3de/scratchpad/qa-estetica-r2/`
(`f/NNNN.png` = t·4+1, `cuts/c_<t>.png`, `full/f_<t>.png`, `full/z*.png` recortes).

## Defectos nuevos o que siguen

| # | Segundo | Gravedad | Defecto | Cuadro |
|---|---|---|---|---|
| A | 31,9-35,0 | **alta** | Q3, cuando Vale "gira la tablet": la tablet se despega de su pie, queda inclinada en diagonal y la atraviesa a Vale por la cara/mentón (el borde entra en la mejilla y la boca); el pie queda parado solo en el mostrador. Se ve durante toda la línea "Que se casen tranquilas" (el remate de la parte 2). | `full/f_33.5.png`, `cuts/c_32.0.png`, `cuts/c_32.75.png` |
| B | 6,5-7,5 | **alta** (ortografía) | Rótulo "7 limpiezas que no se hizo": falta de concordancia (debería ser "que no se hicieron" o "7 limpiezas sin hacer"). Además la línea guía termina con el punto encima de la boca de Carolina (le tapa el labio). | `full/f_7.0.png` |
| C | 0,0-4,0 · 35,0-40,1 (y 19,0-21,6) | media | Lorena en el plano del gabinete (cuadro 0 y callback Q4): ya no la tapa el mechón, pero el ojo lejano no se ve (solo la ceja) y la boca/sonrisa sobresale de la silueta de la cara hacia la izquierda, flotando sobre el pelo. Sigue leyéndose como un guiño/tuerta a tamaño celular. | `full/z0.png`, `full/z36.png`, `full/f_36.5.png` |
| D | 12,7-15,2 · 15,9-18,6 · 28,8-35,0 | media | Bocas que sobresalen del contorno de la cabeza en 3/4: Vale (la lengua/boca roja cruza hacia el pecho verde en 13,3; sale del perfil en 14,5, 17,5 y 33,5) y Lorena (13,3, línea roja fuera de la cara). Mismo problema en Carolina en 7,0. | `full/f_13.3.png`, `full/f_14.5.png`, `full/f_17.5.png`, `full/f_33.5.png` |
| E | 22,6-24,1 | media | (r1 #8 sin arreglar, peor) Carolina en el living: sin piernas, las rodillas son dos bolas navy pegadas al torso y los zapatos blancos flotan sueltos en el piso, separados del cuerpo. | `full/h5.png` (paneles 1-2), `full/h_23.4.png` |
| F | 0-4 · 6,5-7,5 · 9,2-11 · 19-21,6 · 35-40,1 | media | (r1 #6 sin arreglar) Carolina sentada derecha en la camilla con la "toalla" como bloque rectangular delante del torso y otro bloque gigante delante (almohada/sábana). | `full/f_0.0.png`, `full/f_36.5.png` |
| G | 14,0-15,2 · 16,1-18,6 | media | Lorena habla en la recepción con la boca detrás de la tablet del atril (se le ven los ojos, ya no está cortada como en r1); la cola de la burbuja apunta a la tablet. Mejoró mucho; queda como media. | `full/f_14.5.png`, `full/f_17.5.png` |
| H | 35,0-40,1 | media (ritmo) | Q4: 5,1 s con el mismo plano general fijo (solo cambian las burbujas y el rótulo). Vara: algo cambia cada 1,5-2,5 s; falta un contraplano o push-in. | `sheets/s07.png` |
| I | 4,0-6,6 | baja | Inserto de la ficha: ya no hay mano (bien) y la ficha entra en cuadro, pero es 2D plana y la mitad de abajo (y 1280-1920) es piso liso vacío. | `full/f_4.5.png` |
| J | 21,6-23,3 | baja | Inserto de la ficha en la tablet: 420 px de pared vacía arriba antes de que entre el rótulo. | `full/f_21.8.png` |
| K | 12,7-13,7 | baja | Push-in a la tablet del martes: las caras de Lorena y Vale enormes y cortadas detrás (ojos gigantes en los bordes); se lee raro un instante. | `full/f_13.3.png` |
| L | 40,1-43,48 | baja | Cierre: mejoró (se ven hombros, la tarjeta llena el ancho, abajo la caja "La ficha de cada clienta… scalerics.com"), pero el corcho sigue cortado arriba, no está la tablet con el panel verde y quedan ~230 px de navy vacío abajo. Dura 3,4 s (vara 2,5-3 s). | `full/f_43.0.png` |
| M | 33,5 | baja | Mechón suelto de Lorena (astilla de pelo en x≈120-140, y≈1130-1150). | `full/f_33.5.png` |
| N | 16,1-18,6 | baja | Los tres dedos de Vale quedan cortados por el borde derecho: el "levanta tres dedos" casi no se ve. | `cuts/c_15.9.png` |

## Tabla r1 → r2

| r1 # | Defecto r1 | Estado r2 |
|---|---|---|
| 1 (alta) | Tarjetas fantasma "¡Nos casamos!" a los 15,57 | **Arreglado**: entran de a una (1→2→3) sin pop (`cuts/c_15.05.png`) |
| 2 (alta) | Lorena tapada por la tablet y cortada por el borde mientras habla | **Mayormente arreglado**: se le ven los dos ojos y la cara; la boca queda detrás de la tablet (queda como G, media) |
| 3 (alta) | Mechón tapando el ojo de Lorena (cuadro 0, Q1, Q4) | **Parcial**: el mechón ya no tapa; el ojo lejano sigue sin verse y la boca sale de la cara (C, media) |
| 4 | Rótulo tapa el corcho; rótulo repetido | **Arreglado**: rótulo arriba, corcho con 5 participaciones visible |
| 5 | Mano plana, ficha cortada, rótulo sin línea guía | **Arreglado** (sin mano, ficha dentro de cuadro, línea guía); queda I (baja) |
| 6 | Toalla-bloque, Carolina no recostada | **Sin arreglar** (F) |
| 7 | Cierre cabeza sola, franja vacía | **Mayormente arreglado** (L, baja) |
| 8 | Piernas de títere en el living | **Sin arreglar / peor** (E) |
| 9 | Línea guía a la camilla, manos de Vale en Lorena | **Parcial**: manos OK; la línea guía ahora termina sobre la boca de Carolina (B) |
| 10 | Tablet del carrito fuera de cuadro | **Arreglado** (`full/h4.png` panel 1) |
| 11 | Pared vacía y "ena Estética" cortado en "Felicitalas" | **Arreglado** (corcho arriba, sin cartel cortado); dedos cortados (N) |
| 12 | Burbuja de Carolina dentro del chat | **Arreglado** (burbuja de diálogo sobre su primer plano) |
| 13 | Pared vacía en la agenda llena | **Arreglado** |
| 14 | Línea guía sobre "Graciela" | **Arreglado** (rótulo sacado) |
| 15 | Trazo crema suelto a la izquierda | **Arreglado** (no aparece) |
| 16 | "WhatsApp✓" sin espacio | **Arreglado** ("Aviso automático ✓") |
| 17 | Lupa cortada | Igual (baja, no se vuelve a listar) |
| 18 | Primeros cuadros del cartel vacíos | **Arreglado** (letras chicas ya presentes desde 18,63) |
| 19 | Duración 46 s | 43,5 s (dentro del tope); Q4 sigue largo (H) |

## Lo que está bien
- Cuadro 0: "CENTROS DE / ESTÉTICA" gigante (ESTÉTICA en recuadro verde), chip "Sábado, 9:00.", escena en curso con la burbuja de Lorena. Cumple.
- Tarjeta "Comentá / AVISO / y te mando cómo funciona para tu centro de estética" grande y legible; "scalerics.com" en verde.
- Interfaces (ficha, chat con botones, panel 10→13 de 18, agenda 9 de 9) grandes, sin faltas, nada < 36 px. Cartel "Un aviso automático más tarde…" limpio, sin "Scalerics". Ningún negro. Sin marcas ni logos.
- Portada: personajes (Carolina y Lorena) llenan la mitad de arriba desde fondo limpio, sello verde "ESTÉTICA", chica "Desde marzo, nada.", grande "¿Qué te trae?" (3 palabras), navy y velo de anotamelo, texto dentro de y 285-1635. Pasa.

## Veredicto
**No se entrega todavía: 2 defectos de gravedad alta.** (A) la tablet que se despega del pie y atraviesa la cara de Vale en 31,9-35,0, durante el remate de la parte 2;
(B) la falta de concordancia "7 limpiezas que no se hizo" en 6,5-7,5 (arreglo de texto, de un minuto). De los 3 altos de r1, dos quedaron arreglados y uno bajó a media.
Medias para atender si hay tiempo: bocas fuera de la silueta (C, D), las piernas del living (E), la toalla-bloque (F) y el plano fijo de 5 s en Q4 (H).
