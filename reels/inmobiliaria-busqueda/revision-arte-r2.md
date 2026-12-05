# Revisión de arte · inmobiliaria-busqueda · ronda 2

QA independiente sobre `renders/inmobiliaria-busqueda-final.mp4` (1080x1920, 30 fps, 43,97 s).
Método: cuadros cada 0,25 s en 8 hojas de contacto, cuadros grandes de los dudosos, 30 fps (±0,2 s) en los 29 cortes detectados con `select='gt(scene,0.3)'` y tiras a 30 fps en las dos entradas por la puerta, en la subida de Diego, en la caída del post-it, en el iris del cartel y en Q2.
Cuadros en `/tmp/claude-0/-home-user-scalerics-reels/8ed9ad3f-a75e-56ef-b85e-33961c70d3de/scratchpad/qa-inmo-r2/` (`h/` hojas, `full/` cuadros grandes, `c/` tiras a 30 fps y cortes `c/g0..g4.png`, `m1..m6.png` mosaicos).

## Veredicto: NO SE ENTREGA. Quedan 2 defectos de gravedad alta: la puerta le corta la cara a Agustina y un rótulo que aparece 2 cuadros y desaparece. Los dos son nuevos o no se vieron en r1. De los 19 ítems de r1, 13 quedaron corregidos.

## Alta
1. **10,55-10,90 s (P4) y 32,55-32,90 s (Q4) · el marco de la puerta le pasa por la cara a Agustina mientras dice "¡Silvana! ¡Conseguí!".** Una barra vertical navy del marco o de la hoja de vidrio le cruza la cara y el cuerpo durante ~10 cuadros, de lado a lado. La barra arranca delante de ella y termina detrás, así que se lee como que lo atraviesa. Pasa justo cuando aparece la burbuja, y en las dos entradas. → `c/puerta1.png`, `c/puerta2.png`, `m2.png` (2.º panel)
2. **26,63-26,67 s (Q2) · texto fantasma.** El rótulo "Entra una propiedad: el sistema te dice a quién le sirve" aparece 2 cuadros abajo del panel y desaparece enseguida, porque lo tapa la burbuja "Cuatro lo buscaban." Es un parpadeo. Hay que mostrarlo bien o sacarlo. En los mismos cuadros (26,50-26,60 s), la burbuja de don Alberto todavía pisa la línea "No coinciden: 59 · no se les manda nada". → `c/rotulo.png`, `c/alberto.png`

## Media
3. **3,50-4,75 s · "Te anoto. Te aviso.": la que habla tiene la boca tapada.** El plano por encima del hombro es muy cerrado. La nuca de Agustina, una mancha marrón lisa, ocupa ~55 % del cuadro y tapa la boca de Silvana: solo se le ve un ojo y la mejilla. → `m1.png` (3.er panel), `h/h0.png`
4. **0,00-3,40 s · cuadro 0 (mejoró, pero sigue flojo).** Ahora Agustina está de perfil y se le ve el ojo, pero la boca no, y es la que habla. El monitor queda negro, recortado por el borde izquierdo, y los post-its de su borde casi no se ven. Atrás del monitor asoma la cabeza de Diego, y los post-its del borde superior le quedan pegados sobre la cara. → `full/t0.png`, `crops.png` (der.)
5. **19,25-19,60 s · ladrido: el ojo de Agustina sale por fuera de la cara.** En primer plano y de perfil, el ojo y las pestañas sobresalen del contorno de la cabeza y quedan encima de la cara de Silvana. El cachorro sigue con la oreja como un óvalo plano y el hocico hundido en la manga (r1 #16). → `full/t19.4.png`
6. **Portada · la cabeza sin cara con post-its.** Arriba a la izquierda, debajo del sello INMOBILIARIAS, está la cabeza de Diego atrás del monitor, y en lugar de ojos tiene dos post-its amarillos, porque los del borde del monitor le caen encima. Se ve raro y queda en el tercio que más se mira. Lo demás cumple el punto 7: personajes arriba, "Octubre." / "¿Me avisás?", sello verde, navy, todo dentro de y 285-1635. Conviene sacar a Diego de esa cámara o correr los post-its. → `portada_s.png`, `crops.png` (izq.)

## Baja
7. **6,6-6,9 s:** el post-it de Agustina se despega y cae arriba del escritorio, a la vista. No se mete "detrás del escritorio", que es de donde lo saca Diego en 16,6 s. Es una continuidad leve. → `c/caida.png`
8. **38,8-40,7 s (Q5):** por el borde derecho asoma media cabeza de Diego de atrás, cortada y sin cara. El post-it ALQUILADO ahora llega en su mano y ya no tapa POCITOS (bien). → `full/t40.25.png`
9. **17,75-19,00 s:** en el inserto, el post-it sigue delante de un pulgar enorme que no se ve sostenerlo: no hay dedos por delante. Mejoró respecto de r1, pero todavía parece apoyado y no agarrado. Arriba a la derecha queda una mancha de pelo cortada. → `full/t18.8.png`
10. **16,0-16,5 s (la pausa):** la ficha gris del fondo es chica y no hay push-in. Silvana ahora se ve entera y el rótulo tiene línea guía (bien).
11. **16,8-16,9 s:** al subir Diego, las pajitas del vaso le cruzan la boca durante 2-3 cuadros. Están por delante, así que la profundidad es correcta.
12. **40,80-43,97 s:** la tarjeta de cierre dura 3,17 s, apenas más que los 2,5-3 s de la vara. Se lee todo: "Comentá / AVISAME / y te mando cómo funciona para tu inmobiliaria" y, abajo, "scalerics.com" en verde.
13. **26,6 s en adelante:** "No coinciden: 59 · no se les manda nada" mide ~34 px, en el límite de ~36. Antes medía 26 px.

## Ítems de r1
| # r1 | Defecto | Estado r2 |
|---|---|---|
| 1 | Diego atraviesa el escritorio | **Corregido.** Sube por detrás del borde, y el escritorio y el vaso lo tapan bien (`c/diego.png`) |
| 2 | Cola de burbuja arriba / titila | **Corregido.** Las colas apuntan abajo, al que habla, y no titilan en 0-3,4 s ni en "¿Dónde?" |
| 3 | Vinilo de la puerta sobre la cara | **Corregido** (no se ve el vinilo). En su lugar aparece el ítem nuevo #1 (el marco de la puerta) |
| 4 | Cuadro 0: la que habla, tapada | **Parcial** (#4): ahora está de perfil, pero sin boca, y el monitor sigue cortado |
| 5 | La caída del post-it, tapada por el rótulo | **Corregido.** La caída se ve (6,6-6,9 s). Queda la continuidad leve (#7) |
| 6 | Pausa: Silvana cortada a la mitad | **Corregido en lo principal.** La ficha sigue chica (#10) |
| 7 | La ficha ALQUILA chiquita y el punto de la guía sobre el precio | **Corregido.** La ficha es grande, se lee y "¡Divino!" ya no pisa el rótulo |
| 8 | Agustina chica en la puerta | **Corregido** (~45 % del alto) |
| 9 | El post-it flota sin mano | **Parcial** (#9) |
| 10 | Chat: "38.000acepta", tilde, tamaño | **Corregido.** Los renglones están separados y el celular ocupa ~75 % del ancho |
| 11 | ALQUILADO entra volando y tapa "CI" | **Corregido.** Lo trae el brazo de Diego y POCITOS se lee entero |
| 12 | Portada | **Parcial.** La `chica` es corta y Agustina se ve de perfil. Problema nuevo: Diego con post-its en la cara (#6) |
| 13 | Fichas fantasma atrás del chip | **Corregido** |
| 14 | Post-its de 14 px y "Correo 214" | **Corregido** ("Propiedades en cartera"). Los post-its de relleno son decorado |
| 15 | "Aviso enviado" con el tilde pisando y texto de 26 px | **Corregido.** Ahora es una pastilla. El texto chico quedó en ~34 px (#13) |
| 16 | La oreja plana del cachorro | **Sigue** (baja, va dentro de #5) |
| 17 | La cara rara en "¡Nos avisaron!" | **Corregido.** Ahora mira el celular y se ve bien |
| 18 | Diego en el borde del cierre y tarjeta de 3,4 s | **Corregido el borde.** La tarjeta dura 3,17 s (#12) |
| 19 | Aro del cartel pegado a "tarde…" | **Corregido** |

## Lo que está bien
- "INMOBILIARIAS" se ve grande y entero desde el cuadro 0, con el chip "Octubre." y la burbuja ya puesta.
- No hay negros ni cuadros vacíos. El iris del cartel abre desde un punto sobre la escena (21,5-21,7 s).
- Los cortes a 30 fps están limpios, salvo los de los ítems de arriba. Los chips de fecha entran y salen con fundido.
- No encontré errores de ortografía ("¡Conseguí!", "Búsqueda guardada", "Martín", "Méndez", "Comentá", "Anotada.").
- Las interfaces de Q1, Q2 y el chat se ven grandes y legibles, con números coherentes (63, 4, 59, $ 38.000, 10:01/10:02, martes 18:00 con Diego, 11).
- La tarjeta "Comentá AVISAME" se lee bien y "scalerics.com" está en verde.
