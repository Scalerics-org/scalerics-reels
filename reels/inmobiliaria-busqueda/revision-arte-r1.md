# Revisión de arte · inmobiliaria-busqueda · ronda 1

QA independiente sobre `renders/inmobiliaria-busqueda-final.mp4` (1080x1920, 30 fps, 51,17 s).
Método: cuadros cada 0,25 s en hojas de contacto, cuadros completos de los dudosos, y 30 fps (±0,2 s) alrededor de los 30 cortes detectados con `select='gt(scene,0.2)'`.
Cuadros en `/tmp/claude-0/-home-user-scalerics-reels/8ed9ad3f-a75e-56ef-b85e-33961c70d3de/scratchpad/qa-inmo-r1/` (`h/` hojas cada 0,25 s, `full/` cuadros grandes, `c/` tiras a 30 fps, `cuts/` todos los cortes).

## Veredicto: NO SE ENTREGA. Hay 2 defectos de gravedad alta (Diego atraviesa el escritorio y la cola de la burbuja que salta) y varios de gravedad media.

## Alta
1. **19,95-20,25 s · Diego atraviesa el escritorio.** Se asoma desde atrás del escritorio, pero la cabeza sale a través del tablero: el pelo tapa la superficie del escritorio mientras el celular de 17:40 queda delante, y en ~20,1 s se ve un ojo hundido a ras del tablero. Geometría que se interpenetra. → `c/diego.png`, `full/t20.0.png`
2. **0,00-1,90 s y 2,40-3,40 s, y otra vez 15,25-16,40 s · la cola de la burbuja apunta para arriba y salta de lado.** En P1 la cola de "Dos dormitorios en Pocitos…" sale del borde de ARRIBA de la burbuja, apuntando al cartel INMOBILIARIAS y no a Agustina, que está abajo. Entre 1,90 y 2,40 s pasa al borde de abajo (bien) y después vuelve arriba: titila. En P4 pasa lo mismo con "¡Qué bueno! ¿Dónde?" de Silvana (cola arriba en ~15,25-16,40 s y abajo en 15,0 y 16,5 s). Pasa justo en el cuadro 0. → `c/tail.png`, `full/t0.png`, `h/h2.png`

## Media
3. **12,83-13,30 s y 40,0-40,3 s · el vinilo de la puerta tapa la cara de Agustina.** El texto "SILVANA PROPIEDADES" en espejo, en blanco, queda justo sobre los ojos de Agustina cuando entra. Es texto encima de una cara, en las dos entradas (P4 y Q4). → `full/t12.85.png`, `c/vinilo.png`
4. **0-3,4 s · en el cuadro 0, la que habla tiene la cara tapada.** Agustina dice "¿Me avisás?" de espaldas o en 3/4 de atrás. Su cabeza tapa la mitad de Silvana y el monitor negro queda cortado por el borde izquierdo. El monitor con los post-its, que el plan pedía en el cuadro 0, casi no se ve. → `full/t0.png`
5. **7,5-7,9 s · el post-it de Agustina cae detrás del rótulo.** La caída, que es lo que prepara el remate, queda tapada por el rótulo "Búsquedas anotadas: 63". Apenas se ve un pedazo. → `c/caida2.png`
6. **19,2-19,95 s · plano de la pausa: Silvana cortada a la mitad.** Se le ve medio rostro y un solo ojo, cortado por el borde izquierdo, así que la sonrisa congelada no se lee. La ficha gris de fondo es chica, no hay push-in y el rótulo "Comisión… para otra inmobiliaria" no tiene línea guía. → `full/t19.6.png`
7. **10,25-12,6 s · la ficha ALQUILA de la vidriera es chiquita.** Mide ~150 px de ancho y no se lee "Pocitos". El punto de la línea guía de "Lo tienen 3 inmobiliarias" tapa justo el precio ("$ 3·000"). En 12,0 s la burbuja "¡Divino!" pisa el rótulo y el arranque de su línea guía. → `full/t11.5.png`, `full/t12.0.png`
8. **12,6-14,8 s y 40,0-42,2 s · Agustina chiquita en la puerta.** Ocupa ~25 % del alto, con mucho vidrio vacío alrededor. No "entra grande". → `h/h2.png`, `h/h6.png`
9. **21,25-22,6 s · el post-it flota.** En el inserto, el post-it con pelusa aparece suspendido sobre el cuerpo de Diego, sin mano ni dedos que lo sostengan. → `full/t21.25.png`
10. **36,75-38,3 s · chat de WhatsApp:** dice "$ 38.000acepta mascotas", sin espacio, y el tilde verde pisa la "s" final de "mascotas". El celular ocupa ~55 % del ancho, menos que el ≥ 65 % del plan, y queda ~20 % de chat vacío abajo. → `full/t37.75.png`
11. **45,7-45,8 s · "ALQUILADO" entra volando en 2 cuadros, sin Diego.** El plan dice que lo pega Diego y lo que se ve es un pop sin causa. Además el post-it tapa "CI" de POCITOS ("POC  TOS") hasta el cierre. → `c/alq.png`, `full/t46.5.png`
12. **Portada.** La `chica` ("Dos dormitorios, con perro.") ocupa 3 líneas casi del tamaño de la grande y su texto blanco pisa al cachorro. Agustina, que es la que dice "¿Me avisás?", está de espaldas, y su nuca ocupa la mitad derecha de arriba. Al lado de su cuello asoma texto suelto ("10:…"). Lo demás está bien: el sello INMOBILIARIAS, el navy y el verde, y todo entra en la zona 4:5. Conviene una `chica` más corta ("Octubre." o "Con perro.") o un fondo con las caras de frente. → `portada_s.png`

## Baja
13. **8,25-11,0 s y 30,0-31,1 s:** arriba, detrás del chip "Diciembre, lunes.", asoman fichas cortadas por el borde ("USD 245.000", "AGUAD…"), que parecen texto fantasma bajo el chip. → `full/t8.5.png`
14. **6,5-9,0 s:** los textos de los post-its de relleno miden ~14 px y no se leen. El monitor dice "Correo · bandeja de entrada · 214", un número que no está en el plan. → `full/t7.5.png`
15. **31-35 s:** en "Aviso enviado✓" el tilde pisa la "o". "No coinciden: 59 · no se les manda nada" mide ~26 px, abajo del mínimo de ~36. → `full/t33.5crop.png`
16. **22,9 s:** el cachorro visto de atrás tiene la oreja como un óvalo plano pintado y dos bolitas blancas sueltas arriba de la cabeza. El hocico queda pegado a la manga. → `c/dog229.png`
17. **39,0 s:** en "¡Nos avisaron!" la cara de Agustina está muy girada: la nariz tapa un ojo y la boca se corre al costado. Se ve rara. → `full/t39.0.png`
18. **47,8-51,17 s:** en el cierre, por el borde izquierdo asoma una franja de la cabeza y el cuerpo de Diego, cortada. La tarjeta está bien y se lee ("Comentá / AVISAME / y te mando cómo funciona para tu inmobiliaria" y "scalerics.com" en verde), pero dura 3,4 s, más que los 2,5-3 s de la vara. → `full/t50.5.png`
19. **23,28-25,5 s:** en el cartel, un aro de burbuja cortado por el borde derecho queda pegado a "tarde…" y se lee como un "(". → `full/t24.75.png`

## Lo que está bien
- "INMOBILIARIAS" se ve grande y entero desde el cuadro 0, con el chip "Octubre.".
- No hay transiciones a negro. El iris del cartel abre sobre el plano y no sobre un hueco.
- No hay cuadros vacíos ni texturas negras.
- No encontré errores de ortografía en burbujas ni carteles ("¡Conseguí!", "Comentá", "Búsqueda guardada", "Méndez", "Martín").
- Las interfaces Q1 y Q2 se ven grandes y legibles.
- La tarjeta de cierre con AVISAME se lee bien.
