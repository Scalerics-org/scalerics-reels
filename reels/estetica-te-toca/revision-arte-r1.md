# Revisión de arte · ronda 1 · estetica-te-toca

Revisor independiente (director de arte, QA visual). Sobre `renders/estetica-te-toca-final.mp4` (1080x1920, 30 fps, 46,0 s).
Método: cuadros cada 0,25 s (184, hojas de contacto), cuadro por cuadro a 30 fps alrededor de los 19 cortes detectados con `select=gt(scene,0.25)`
(4,10 · 6,80 · 7,90 · 9,57 · 11,40 · 12,90 · 15,57 · 16,67 · 19,00 · 21,0 iris · 22,43 · 24,40 · 25,60 · 29,93 · 31,53 · 33,97 · 34,93 · 37,13 · 42,40),
y 21 cuadros a tamaño completo. Cuadros en `/tmp/claude-0/-home-user-scalerics-reels/8ed9ad3f-a75e-56ef-b85e-33961c70d3de/scratchpad/qa-estetica-r1/`
(`f/NNNN.png` = t·4, `cuts/c_<t>.png`, `full/f_<t>.png`, `sheets/sNN.png`).

## Defectos

| # | Segundo | Gravedad | Defecto | Cuadro |
|---|---|---|---|---|
| 1 | 15,57-15,67 → 15,70-16,30 | **alta** | Texto/tarjetas fantasma en el inserto del celular de Vale: el primer cuadro del inserto (15,57) ya muestra las TRES tarjetas "¡Nos casamos!" durante ~4 cuadros, a los 15,70 quedan una sola y después vuelven a entrar de a una (2 a los 16,0, 3 a los 16,25). Pop/salto visible en el remate. | `cuts/c_15.5.png` (fila 2), `f/0062.png`, `f/0063.png` |
| 2 | 13,0-18,9 y 31,5-34,0 | **alta** | Lorena habla ("Vale, ¿alguna se comprometió?", "Felicitalas. Y pasales precio.") con media cara TAPADA por la tablet del atril y la otra mitad cortada por el borde izquierdo: se le ve un solo ojo. La que dice los remates no se ve. El rabo de la burbuja apunta a la tablet. | `full/f_14.0.png`, `full/f_17.2.png`, `full/f_33.0.png` |
| 3 | 0,0-4,1 · 21,0-22,4 · 37,1-42,4 | **alta** | En el plano del gabinete (cuadro 0 incluido, y el callback de Q4) un mechón del pelo de Lorena le tapa el ojo del lado de Carolina: se ve tuerta todo el plano (y en 6,8-7,9 se la ve de nuca). En los primeros planos (8,0-12,9) el mismo mechón le cruza la mejilla, pelo tipo casquete. | `full/f_0.0.png`, `full/f_2.75.png`, `f/0150.png` (37,5) |
| 4 | 13,75-15,5 | media | El rótulo "47 clientas a las que ya les tocaba · nadie les avisó" tapa el corcho con las cinco participaciones (el chiste del corcho no se ve en P5; recién aparece de 16,7 en adelante). Además el rótulo "Martes: 2 turnos de 9" repite el pie de la tablet "Martes: 2 de 9 turnos". | `full/f_14.0.png` |
| 5 | 4,1-6,8 | media | Inserto de la ficha de cartón: la "mano" de Lorena es un rectángulo azul plano con un palito (no se lee como mano con guante); la ficha es plana 2D y está cortada por los dos bordes ("CAROLINA" pegado al borde izquierdo, x≈30). El rótulo "Le toca cada 35 días · última: 14 de marzo" no tiene línea guía. | `full/f_4.5.png`, `full/f_5.9.png` |
| 6 | 0-4 · 6,8-12,9 · 21-22,4 · 37-42,4 | media | Carolina en la camilla no está recostada (sentada derecha) y la "toalla sobre el pecho" es un bloque rayado rectangular que flota delante del torso; delante, otro bloque rayado gigante (almohada/sábana). Se lee como una caja, no como toalla. | `full/f_9.8.png`, `full/f_0.0.png` |
| 7 | 42,4-46,0 | media | Cierre: Lorena es solo una cabeza-esfera gigante encima de la tarjeta (sin cuerpo visible; la tarjeta tapa cuello y hombros), el corcho cortado por arriba y la derecha, mechones sueltos asomando a la derecha (x≈880-950, y≈820-930) y los 300 px de abajo son franja navy vacía. Falta la tablet con el panel verde que pedía el plan. Dura 3,6 s (vara: 2,5-3 s). | `full/f_43.0.png`, `full/f_45.5.png` |
| 8 | 24,4-25,6 | media | Carolina en el living: sin muslos, las piernas cuelgan del torso como de títere y los zapatos flotan delante del asiento del sillón (no apoya en el piso ni en el almohadón). | `full/f_24.6.png` |
| 9 | 7,0 | media | Plano general: la línea guía de "7 limpiezas que no vinieron" termina en el borde de la camilla, no en Carolina; las manos de Vale se meten en la espalda/pelo de Lorena (x≈930-1000, y≈1030-1120); a Lorena se la ve de nuca. | `full/f_7.0.png` |
| 10 | 22,0-22,4 | media | Q1: la tablet del carrito que Lorena toca queda casi toda fuera de cuadro (borde derecho, x>1030): la acción "guardar la ficha" no se ve en el plano. | `full/f_22.2.png` |
| 11 | 16,7-19,0 | media | Plano de "Felicitalas": la mitad de arriba es pared vacía (y 0-450) y abajo asoma "ena Estética" cortado por el borde izquierdo. El tercer dedo de Vale parece despegado de la mano (x≈1000-1040, y≈1170-1270). | `full/f_17.2.png` |
| 12 | 25,6-29,9 | media | Inserto del chat: franja navy vacía arriba (0-330 px). La burbuja de Carolina "¿Ya? Si no se casa nadie." va DENTRO de la pantalla con avatar, como si fuera un mensaje que ella mandó (lo dice en voz alta), y su borde inferior/sombra queda recortado contra el fondo de la pantalla (y≈1725-1730). | `full/f_26.2.png` |
| 13 | 33,97-34,9 | baja | Inserto de la agenda llena: 500 px de pared gris vacía arriba; "Martes: 9 de 9 turnos ✓" pegado al borde inferior de la pantalla. | `full/f_34.2.png` |
| 14 | 12,9-13,7 | baja | Línea guía de "Martes: 2 turnos de 9" atraviesa el texto de la fila "11:00 Graciela · Cejas" y termina encima de ella. | `cuts/c_12.9.png` |
| 15 | 14,0 · 33,0 · 35,5 | baja | A la izquierda de la burbuja asoma un trazo crema suelto (x≈35, y≈1560-1610: la "L" del cartel "Lorena Estética" del mostrador). | `full/f_33.0.png`, `full/f_35.5.png` |
| 16 | 23,0-24,4 | baja | "Aviso por WhatsApp✓": el tilde pegado a la "p", sin espacio. | `f/0094.png` |
| 17 | 0-4 · 37-42 | baja | La lámpara lupa (protagonista según el plan) queda al costado, cortada por el borde izquierdo y apuntando a la nada, no "prendida sobre Carolina"; el reloj también cortado por el borde. | `full/f_0.0.png` |
| 18 | 18,97-19,10 | baja | Primeros ~4 cuadros del cartel casi vacíos (verde liso con una sola letra). | `cuts/c_19.0.png` |
| 19 | todo | baja (para sonido/ritmo) | 46,0 s contra 39,5 s del plan y tope de 44 s. Escenas de más de 3 s fijas: P1 0-4,1, Q4 37,1-42,4 (5,3 s con el mismo plano). | — |

## Lo que está bien
- Cuadro 0: "CENTROS DE ESTÉTICA" grande (~110 px, ESTÉTICA en recuadro verde) + chip "Sábado, 9:00." + escena en curso con burbuja. Cumple.
- Tarjeta de cierre "Comentá / AVISO / y te mando cómo funciona para tu centro de estética" + "scalerics.com" legible (AVISO ~120 px, resto ≥ 40 px).
- Interfaz recreada (ficha, chat, panel 10→13 de 18, agenda 9 de 9) grande, legible, sin faltas de ortografía. Burbujas y rótulos sin errores ortográficos. Sin marcas ni logos.
- Cartel "Un aviso automático más tarde…" con iris de salida limpio, sin negro. Ningún corte con cuadro negro.
- Portada (`portada.png`): personajes llenando la mitad de arriba desde cuadro limpio, sello "ESTÉTICA" verde, chica "Desde marzo, nada.", grande "¿Qué te trae?" (3 palabras), navy y velo de anotamelo, todo dentro de y 285-1635. Detalle menor: lupa y pelo de Lorena cortados por los bordes. Pasa.

## Veredicto
**No se entrega.** Tiene 3 defectos de gravedad alta: (1) las tarjetas fantasma del celular a los 15,57, (2) Lorena tapada por la tablet mientras dice los remates en P5 y Q3, (3) Lorena tuerta por el mechón en el plano del gabinete, cuadro 0 incluido. A eso se suman los de gravedad media: la mano de la ficha, la toalla de Carolina, el cierre con la cabeza sola, las piernas del living y las franjas vacías. Hace falta otra ronda.
