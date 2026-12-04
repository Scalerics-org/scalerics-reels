# vete-historia · revisión de arte r1 (QA visual independiente sobre renders/vete-historia-final.mp4)

Material (todo en `renders/qa-arte-r1/`): cuadros cada 0,25 s (`f/f001.png`… = t 0,00, 0,25, …), hojas de 8x3
(`hoja0.png` = 0-5,75 s, `hoja1` = 6-11,75, … `hoja7` = 42-45,2), cuadros a tamaño completo (`full/t<seg>.png`, pares en
`p_<a>_<b>.png`) y cuadro por cuadro a 30 fps ±0,3 s en los 23 cortes detectados (scene > 0,2: 1,63 · 3,07 · 4,0 · 6,5 ·
7,37 · 8,93 · 11,6 · 13,6 · 14,73 · 15,37-15,5 · 17,07 · 17,87 · 21,67 · 23,99 · 25,47 · 26,2 · 27,07 · 30,7 · 31,73 · 32,73 ·
35,37 · 38,13 · 41,33) en `cortes/c_<seg>.png` (agrupados en `cortes/v_*.png`).

Veredicto: **no se entrega así.** 4 defectos de gravedad ALTA (un barrido gris/negro que tapa la ficha justo antes del remate,
los puños de Fede delante de la boca en todo P2b, la lengua de Toto metida en la cara de Vero y en los lentes de Fede, y el
aro del ala del sombrero de Inés que le atraviesa cara y cuerpo en todos los planos de playa) y 12 MEDIAS.

Lo que está bien: "VETERINARIAS" legible y grande en el cuadro 0 (Lexend ~110 px, recuadro verde) con la escena ya en curso;
el cartel "Una historia clínica más tarde…" limpio (letras que rebotan, sin "Scalerics"); la transición iris del cartel a Q1
abre sobre Fede y Toto (algo claro), sin texto del cartel encima; el mismo encuadre P1 = Q1; la interfaz de la historia clínica
se entiende ("ALERGIA: POLLO" fija en rojo, Carácter: alegre, $ 2.800 → $ 0, Enviar → Enviada a Vero ✓); tarjeta de cierre
limpia. Ortografía revisada en todas las burbujas, chips, rótulos e interfaz: sin errores ("¿Es alérgico a algo?", "Eso lo
sabe Inés.", "¿Esto dice "alérgico" o "alegre"?", "¡¿Qué?! ¡Hay viento!", "¿Toto es alérgico a algo?", "¡Está en la ficha!",
"Hay una mancha de mate.", "Le hacemos todo de nuevo.", "Eso lo sa…", "Al pollo.", "Y alegre.", "¡Ay, ya me llegó!",
"Bruno. Pollo no.", "Comentá FICHA y te mando cómo funciona para tu veterinaria", "Historia clínica en el celular de todo tu
equipo", "scalerics.com"). Ningún texto blanco sobre fondo claro (el cartel lleva contorno oscuro).

## ALTA (no se entrega así)

1. **15,36-15,45 s (3 cuadros, P4 justo antes del corte a Fede)** · `cortes/c_15.4.png` (fila 2, cuadros 3-5). En pleno push-in
   a la mancha de mate, un plano gris y después una franja negra/gris oscura barren la ficha: la cámara atraviesa geometría
   (la mesa o el cuerpo oculto de Fede) y queda una pantalla lisa sin objeto, en el momento del remate. Además la escena
   detecta 3 "cortes" seguidos (15,37 · 15,40 · 15,50): se ve como un parpadeo.
   *Arreglo:* que el push-in de P4 termine antes de cruzar nada (acortar la curva o subir el near/ocultar la mesa y a Fede
   hasta el corte), o cortar a P4f en 15,35. Mirar cuadro por cuadro 15,2-15,6.

2. **3,7-4,0 s y 7,37-8,93 s (P2 y todo P2b "Eso lo sabe Inés." de Bruno)** · `full/t3.75.png` (en `p_3.75_4.25.png`),
   `p_6.75_7.75.png`, `cortes/c_8.93.png`. Fede tiene los dos puños juntos delante de la boca y la barba (las manos "agarrando
   la ficha" quedan a la altura de la cara y la ficha flota debajo, sin que la toque nadie). Casi 2 s de plano con "manos en la
   cara", y la ficha que es el objeto del chiste queda despegada de las manos.
   *Arreglo:* bajar las manos al borde de arriba de la ficha a la altura del pecho (la ficha hija de las manos), mentón libre
   por lo menos 120 px en cuadro.

3. **0,0-1,6 s y 24,0-25,4 s (P1 y Q1) · 1,63-3,05 s y 25,47-26,2 s (P1b y Q1b, contraplano de Vero)** · `p_0_0.5.png`,
   `p_1.0_1.75.png`, `p_2.5_3.25.png`, `p_23.3_24.5.png`, `cortes/c_1.63.png`. Toto está girado hacia Fede con la boca/lengua
   pegada al lente derecho de Fede (parece que le lame los lentes) en el plano del gancho; y en el contraplano la cabeza de
   Toto entra cortada por el borde izquierdo con **la lengua rosa clavada en el ojo/mejilla de Vero** mientras ella habla. Es
   geometría que atraviesa una cara en el cuadro 0 y en el plano de "Eso lo sabe Inés.".
   *Arreglo:* separar a Toto de las caras (correrlo hacia el centro de la mesa o girarle la cabeza hacia cámara), y en P1b/Q1b
   sacar la cabeza de Toto del cuadro o dejarla entera detrás de Vero, sin contacto.

4. **9,5-17,6 s y 35,4-45,2 s (todos los planos de playa: P3, P3c, P4b, Q4, cierre)** · `p_9.25_9.6.png`, `p_10.5_12.0.png`,
   `p_14.1_17.1.png`, `p_35.6_36.6.png`, `p_43.0_44.9.png`. Alrededor de Inés hay un aro verde oscuro fino (el borde del ala
   del sombrero, o una pieza del sombrero mal escalada) que baja hasta la cintura como un hula-hoop: le cruza los hombros y
   los brazos (14,1: dos rayas verdes atravesando los dos brazos), el cuello y el mentón (36,6) y en el cierre pasa por detrás
   de la cabeza y por los hombros. Se lee como un objeto que atraviesa el personaje en todo el set B, incluido el cierre.
   *Arreglo:* encontrar ese anillo (¿el borde del ala con un radio distinto, o la cinta?) y que quede en el plano del ala,
   pegado al sombrero; mirarlo de frente, de perfil (36,6) y desde abajo (10,5).

## MEDIA

5. **3,25 s, 7,37-8,93 s, 26,2-27,0 s (Fede de 3/4)** · `p_2.5_3.25.png`, `p_6.75_7.75.png`, `p_26.5_27.9.png`. Los lentes de Fede
   se ven como un monóculo: un solo aro sobre un ojo y el otro aro/la patilla como una raya negra suelta flotando fuera de la
   cabeza (7,75: a la derecha de la oreja). En 26,5 los dos aros tienen tamaños distintos y el ojo sale del aro.
   *Arreglo:* revisar el pivote de los lentes en giros de cabeza de 30-60°; que el segundo aro quede oculto por la cabeza o
   visible entero, nunca la patilla flotando.

6. **36,4-36,9 s (Q4, Inés de perfil mira el celular)** · `p_35.6_36.6.png`. Mismo problema con los lentes de sol: un solo vidrio
   y el otro como una raya negra suelta al costado del sombrero; la boca queda corrida al borde del lente. Es raro.
   *Arreglo:* igual que 5; o que Inés gire menos la cabeza.

7. **9,25-9,75 s (P3, grúa del celular al general)** · `p_9.25_9.6.png`. La mano de Inés gigante atraviesa el cuadro; el celular es
   una placa verde detrás del puño y una varilla verde sale atravesando la mano; la cara cortada arriba a la derecha.
   *Arreglo:* que la mano agarre el celular de canto (hijo de la mano, sin atravesarla) y que la grúa no pase a menos de ~1 m del
   brazo.

8. **9,8-14,7 s (P3 y P3c, "¡¿Qué?! ¡Hay viento!" y "¡Está en la ficha!")** · `p_10.5_12.0.png`, `p_14.1_17.1.png`. El celular de
   Inés "en la oreja" es una varilla verde fina suelta al costado de la mano (no se lee como teléfono y no está en la mano); el
   mate de la otra mano cuelga debajo del puño sin tocarlo (14,1). En P3c no señala con el mate como dice el plan.
   *Arreglo:* celular más grande, en la mano, contra la oreja y un poco girado a cámara; el mate agarrado por la calabaza.

9. **13,6-14,7 s (P3c)** · `full/t14.1.png`. Plano cerrado: la burbuja "¡Está en la ficha!" se apoya sobre la frente y el borde
   de los lentes; el sombrero queda como una masa verde cortada arriba y el torso crema llena la mitad de abajo (el plano
   parece una cara sin cabeza encima de un bulto).
   *Arreglo:* abrir un poco el plano o bajar la cámara para que entre el sombrero entero y la burbuja vaya arriba del ala, con
   la cola hacia la boca sin tocar la cara.

10. **4,0-6,5 s (P2f, inserto de la ficha)** · `p_3.75_4.25.png`, `p_5.0_5.75.png`. La burbuja "¿Esto dice "alérgico"…" tapa el
    membrete "VETERINARIA INÉS" de la ficha y deja asomar media línea del membrete debajo y una "S" suelta a la derecha de la
    burbuja (5,0). La burbuja reserva dos renglones y el segundo queda vacío hasta "o alegre" (un recuadro medio vacío ~1,5 s).
    La ficha flota sin manos (Fede oculto) y la cabeza rosa de Toto asoma cortada en el borde izquierdo. Debajo de la ficha queda
    una franja navy vacía (y ≈ 1600-1920).
    *Arreglo:* burbuja arriba de la ficha (y < 230) o la ficha más abajo, que llene también la franja de abajo; burbuja que crece
    con el texto; pulgares de Fede en las esquinas de arriba; sacar a Toto de detrás.

11. **4,0-6,5 s (la mancha ya está en P2)** · `p_3.75_4.25.png`. El aro de mate ya se ve entero en el inserto de P2, al lado de
    "Alergias: alégr". El remate de P4 ("corte seco a la ficha: un aro de mate", "Hay una mancha de mate.") pierde la sorpresa
    porque el espectador ya vio la mancha 9 s antes.
    *Arreglo:* en P2f encuadrar arriba del renglón "Alergias" (el push-in termina en "alégr" con la mancha fuera de cuadro o tapada
    por el pulgar de Fede) y revelarla recién en P4.

12. **11,6-13,6 s (P3b, Bruno al teléfono)** · `p_10.5_12.0.png`, `cortes/c_11.6.png`. El inalámbrico está pegado a la oreja pero
    no lo agarra nadie: el puño de Bruno queda delante del mentón/mejilla, separado del teléfono. Un brazo cortado entra por el
    borde derecho.
    *Arreglo:* el teléfono hijo de la mano, la mano en el teléfono a la altura de la oreja, sin tapar la boca.

13. **17,87-21,6 s (P5, "Le hacemos todo de nuevo." + rótulos)** · `p_18.5_20.9.png`. Fede cortado por el borde izquierdo (media
    cabeza); la sala de espera no se ve (asoma una persona cortada detrás de Vero), así que "Sala de espera: 5" no tiene imagen; la
    ficha que deja en la mesa no se distingue (un papel plano bajo los puños).
    *Arreglo:* cámara un poco más a la derecha y atrás para que Fede entre entero y se vea la puerta con la sala llena.

14. **27,0-30,7 s (Q2, historia clínica)** · `p_26.5_27.9.png`, `p_29.9_30.4.png`. El chip "Normal ✓" pisa el final de "Estudio de
    sangre"; "Resultado adjunto" queda cortado a la mitad por el borde de la pantalla (27-28 s); "Y alegre." tapa la fila de
    Medicación (~0,8 s); después del desplazamiento la mitad de abajo de la pantalla queda vacía (y ≈ 1300-1620) con la tarjeta
    "$ 2.800 → $ 0" encima del borde.
    *Arreglo:* chip "Normal ✓" en su propio renglón o achicar el título; burbuja "Y alegre." fuera del celular (a la derecha o
    arriba); que la lista llene la pantalla o subir la tarjeta del costo al hueco.

15. **30,7-31,7 s (Q3, receta) y 35,4-36,0 s (Q4, notificación)** · `hoja5.png`, `p_35.6_36.6.png`. Textos de interfaz chicos:
    "Picadura de abeja", "receta-toto.pdf", "lunes · Dra. Inés" en la receta quedan en ~22-26 px; la notificación de Inés corta
    "Atendido en guardi" contra el borde de la tarjeta (se pierde la "a"), y "Dr. Fede · Sábado 10:27" toca el borde derecho de la
    pantalla en el chat de Vero (31,7).
    *Arreglo:* subir a ≥ 36 px los valores de la receta; partir "Atendido en guardia" en dos renglones o achicar el margen.

16. **38,1-41,3 s (Q5, "Bruno. Pollo no.")** · `p_38.6_40.6.png`. Fede, que es el que habla, está cortado por el borde izquierdo (se
    ven solo los lentes) y la cola de la burbuja apunta a media cabeza. La bolsita "PREMIOS · POLLO" es chica y la tapa la mano de
    Bruno: se lee "IOS" / "O". No se ve el premio en la mano ni el gesto de guardarlo; Toto "ofendido" apenas se nota.
    *Arreglo:* abrir el plano para que Fede entre entero; la bolsita ×1,6 con la etiqueta de frente y sin la mano encima; el premio
    visible en los dedos de Bruno acercándose a Toto y guardado después de la línea.

## BAJA

17. **0,0-0,4 s y 24,0-24,3 s** · `p_0_0.5.png`. Debajo del chip "Sábado, 10:15. Guardia." asoma el cartel "VETERINARIA INÉS" casi
    tapado (una franja blanca con raya verde, sin texto legible): parece un cartel fantasma en el cuadro 0. *Arreglo:* subir el
    cartel por encima del chip o sacarlo del encuadre de P1/Q1.
18. **0,0 s** · `p_0_0.5.png`. Pose de arranque de Fede: el antebrazo horizontal a la altura del cuello con la mano en el mentón
    (no se lee "se saca el estetoscopio"; el estetoscopio ya está en el cuello). *Arreglo:* arrancar con las olivas en las orejas
    o con la mano más abajo.
19. **0-21 s** · `p_6.75_7.75.png`, `p_1.0_1.75.png`. El hocico hinchado de Toto casi no se lee como hinchado (la roncha rosada queda
    arriba, entre los ojos); en el primer plano de 6,5-7,3 la nariz tapa un ojo y la cara se ve rara. *Arreglo:* roncha en el
    hocico, cámara del primer plano un poco más de frente.
20. **17,1 s y planos de playa** · `p_14.1_17.1.png`. El asa del termo es un aro suelto al costado del termo (no se toca con el
    cuerpo). *Arreglo:* pegar el asa.
21. **35,37-35,53 s** · `cortes/v_31.73.png` (últimas filas). La pantalla del celular de Inés queda negra 5 cuadros antes de
    prenderse. Es intencional (la notificación se ilumina) pero se lee como pantalla vacía. *Arreglo:* arrancar con la pantalla ya
    prendida tenue o con el reloj.
22. **41,3-45,2 s (cierre)** · `hoja7.png`, `p_43.0_44.9.png`. Los lentes subidos al sombrero se ven como dos domos oscuros (tipo
    antiparras); la tarjeta dura ~3,4 s (de 41,79 al final), un poco más que los 2,5-3 s del punto 8c. *Arreglo:* lentes más chicos
    y con el aro visible; recortar 0,4 s del final.
23. **3,25 s, 7,5-11 s, 18,5 s** · `p_2.5_3.25.png`, `p_6.75_7.75.png`, `p_18.5_20.9.png`. El cartel "VETERINARIA INÉS" de la pared sale
    cortado por un borde en varios planos (P2b a la derecha, P5 a la izquierda; en Q5 la burbuja se apoya pegada al cartel).
    *Arreglo:* que entre entero o que salga de cuadro.
24. **1,0-1,6 s** · `p_1.0_1.75.png`. "suplente de los sábados" del rótulo de Fede está en ~34-36 px: al límite. *Arreglo:* subir a 38.
