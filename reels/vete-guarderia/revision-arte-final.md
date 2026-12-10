# vete-guarderia · revisión de arte FINAL (sobre renders/vete-guarderia-final.mp4)

**Archivo:** 1080x1920, 30 fps, video 50,000 s (1500 cuadros), audio 50,000 s (ffprobe): **duran lo mismo**. Se decodificó entero
con ffmpeg sin un solo error.
**Método:** cuadros cada 0,25 s en `renders/qa-final/f/NNNN.png` (NNNN = t*4+1); hojas con el segundo en `renders/qa-final/sheets/h0..h8.png`;
32 cortes detectados (scene > 0,25: 2,9 · 3,77 · 4,63 · 5,23 · 6,33 · 7,57 · 8,3 · 9,2 · 10,27 · 10,9 · 11,53 · 12,33 · 14,5 · 15,63 · 17,37 ·
19,17 · 21,53 · 22,53 · 27,17 · 28,03 · 30,67 · 32,17 · 33,33 · 36 · 37,97 · 39,57 · 40,5 · 41,23 · 42,43 · 44,97 · 45,83 · 47), cada uno con
una tira de 18 cuadros a 30 fps (±0,3 s, número de cuadro arriba) en `renders/qa-final/cortes/c<t>.png`; ampliaciones en `renders/qa-final/big/`.

## Veredicto: SE ENTREGA. 0 altos, 0 medios.
Los 3 defectos de r3 están arreglados y la pasada completa no encontró nada nuevo de gravedad alta ni media.

## r3, verificado cuadro por cuadro
- **ALTA r3 #1, la mano de Bruno atravesando el mostrador (26,93-27,16 s): ARREGLADA.** En los cuadros 806-814 (26,87-27,13 s) la tapa
  del mostrador está limpia: no asoman yemas ni puño. Corta limpio al contraplano de Bruno en el cuadro 815 (27,17 s) y el globo
  "Te mando el link." entra 2 cuadros después. `cortes/c27.1667.png`.
- **MEDIA r3 #2, Simón de sentado a parado (10,43-10,50 s): ARREGLADA.** Ahora se levanta entre los cuadros 312 y 315 y gira de perfil
  entre 315 y 317: es una transición continua, sin pop. Es rápida (~0,17 s), pero se lee como un perro que se para de golpe para salir.
  `big/simon.png`, `cortes/c10.2667.png`.
- **MEDIA r3 #3, la tarjeta "Comentá GUARDERÍA" asomando antes del corte (46,94-46,97 s): ARREGLADA.** Los cuadros 1401-1409 (los
  aullidos) no tienen tarjeta. El cuadro 1410 (47,0 s) es Inés sola y la tarjeta crece desde el 1411. `cortes/c47.png`.
- **BAJA r3 #4, cola del globo sobre el gorro de Bruno: ARREGLADA.** "¿Hasta cuándo?", "Es de Coco.", "Viene.", "Lleno.", "Nueve. Ya las
  reservaste.", "Avisó." y "Reservado." van sin cola y ya no parten el gorro. `cortes/c3.76667.png`, `c8.3.png`, `c37.9667.png`.

## BAJA (no frenan la entrega)
1. Cara de Walter cortada por el borde izquierdo en el travelling de "Ese está vacío." · 6,6-6,8 s (`f/0028.png`). Sigue como en r2 y r3.
   Es un pase de cámara.
2. Camita de Walter que se lee como un aro rojo detrás del hombro · 0-2,9 y 33,3-35,9 s (`f/0001.png`). Sigue como en r3.
3. La tablet 3D de Bruno muestra una raya oscura horizontal sobre las barras y la tapa más abajo la boca · 40,5-41,2 s (`big/tablet4113.png`).
   La tablet va delante de la cara y no la atraviesa. La raya no coincide con el panel 2D que sigue (41,23 s), pero en el celular no se nota.
4. El globo "¿Y Coco?" de Walter apoya la punta de la cola sobre el pelo · 8,4-9,2 s (`cortes/c8.3.png`). Apenas se ve.
5. Tablet del atril cortada por el borde izquierdo en los planos de Bruno de 36,0-37,9 y 45,0-45,8 s. Sigue como en r3.
6. El rótulo "Tu cliente ve el cupo / y reserva con seña" va apoyado en el canto superior del celular · 28,25-30,6 s (`big/par.png` izq.).
   Se lee bien.
7. Lo del plan, que no es un error visual: Bruno sin celular en la mano en P4 y en "Te mando el link."; no se ve a Simón entrando al
   canil en el check-in.

## Revisado y bien
- Cuadro 0: "VETERINARIAS" gigante, la fecha, el globo de Walter y la pizarrita "RESERVADO · COCO · FIESTAS" se leen. No hay ningún cuadro
  negro ni vacío en todo el reel.
- Cortes: los 32 están limpios. No hay cuadros intermedios con la cámara en otra posición, ni texto que asome antes de tiempo o quede
  colgado después del corte, ni objetos que aparezcan o desaparezcan entre planos (la tiza FIESTAS → TURISMO, el contador "Dijimos
  que no 1 → 2 → 3" y el cuaderno que se abre son continuos).
- No hay geometría que atraviese personajes, perros ni objetos. En los aullidos (21,5-22,5 y 45,8-47,0 s) las cabezas quedan detrás de las rejas.
- Texto: no hay nada chico ni semitransparente salvo las salidas animadas (el chip "VETERINARIAS" que se va a 1,75 s y la time card que se
  desvanece a 24,25 s). Los textos de la interfaz se leen a tamaño celular (`big/par.png`). La tarjeta final y la línea de scalerics.com
  terminan en y ≈ 1620, por encima de 1650.
- Ortografía sin errores en globos, chats, pizarritas, cuaderno, panel, check-in y tarjetas ("Comentá", "GUARDERÍA", "Seña", "reservás",
  "Ingresó", "Avisó", "Lucía", "Simón", "Inés", "cuándo", "vacío").
- La time card verde no dice "Scalerics".
