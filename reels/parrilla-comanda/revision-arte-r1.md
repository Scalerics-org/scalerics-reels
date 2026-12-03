# parrilla-comanda · revisión de arte r1 (QA visual independiente, sobre el MP4)

Fuente: `renders/parrilla-comanda-final.mp4` (49,51 s, 1080x1920, 30 fps). Solo ffmpeg, sin Chrome.
Cuadros en `renders/qa-arte-r1/`: `c/NNNN.jpg` (cada 0,25 s, con el tiempo), `h/hNN.jpg` (hojas de 16 cuadros = 4 s:
hNN = segundos 4·NN a 4·NN+3,75), `cuts/c_<t>.jpg` (tiras a 30 fps ±0,2 s de cada corte; `cuts/A|B|C.jpg` juntas),
`cuts/papel_6.2-6.9.jpg` (el papel que cae, 30 fps, recorte), `full/` (cuadros a 1080 y recortes `z*`, montajes `m1-m4`).

Cortes medidos: 3,67 · 6,87 · 9,37 · 10,67 · 12,33 · 13,80 · 15,20 · 17,10 · 18,40 · 19,17 · 19,87 · 22,27 (cartel) ·
24,77-24,93 (iris) · 26,00 · 29,13 · 32,20 · 35,40 · 38,63 · 41,73 · 43,57 · 45,67. Coinciden con NOTAS-constructor.

**Veredicto: NO se entrega así. 5 ALTA, 13 MEDIA, 8 BAJA.** Lo que más pesa: caras que se atraviesan (Susana/Nélida en
P4 y en la portada, Fabián/Susana en todo Q5, las cabezas que se funden al irse en P5c), el brazo de Raúl que sale de su
cara al levantar la tabla (P6) y que el papelito que cae (el planteo de todo el chiste) no se lee.

Lo que está bien: cuadro 0 con "PARRILLAS" gigante en verde, chip "Sábado, 21:40.", la mesa 9 y Raúl ya en escena; sin
cuadros negros; el iris del cartel siempre muestra la escena; ortografía de burbujas, rótulos e interfaces correcta
(tildes, "¿Qué nueve?", "Ya salió.", "Costumbre.", "cómo"); el inserto del papel engrasado (19,17-19,87) se lee bien;
"Enviada · 21:40", "Mesa 9 · 14 min · Entregada ✓" y 21:40 + 14 = 21:54 coherentes; 4 × 1.500 = 6.000; tarjeta de cierre
"Comentá COMANDA / y te mando cómo funciona para tu parrilla" + "Comandas del celular a la parrilla, con reloj y stock ·
scalerics.com" clara y debajo de la cara.

## ALTA

1. **9,37-10,65 · P4 primer plano de Susana ("¿Y lo nuestro?"): la cara de Nélida se mete en la de Susana.** El aro de los
   lentes de Nélida rodea el ojo derecho de Susana y la boca roja de Nélida le cruza la mejilla; todo el plano.
   `full/t9.6.jpg`, `h/h02.jpg` (9,25-9,75), `h/h02.jpg` fila 2. Esperaría: Nélida 25-30 cm más atrás/al costado, o
   encuadre que la deje afuera; dos cabezas con aire entre ellas.
2. **38,63-41,70 · Q5 mesa 9 ("¿Ya?" / "Ya salió."): la cabeza de Fabián encimada con la cara de Susana** (oreja/nuca de
   él contra la nariz y la mejilla de ella; a 39,25 la nariz de Fabián entra en la cara de Susana). Dura los 3 s del plano,
   que es el callback. `full/t39.3.jpg`, `full/m2.jpg` (4.º), `h/h09.jpg` fila 2, `h/h10.jpg`, `cuts/C.jpg` fila 4.
   Esperaría: Fabián parado al costado de la mesa, separado ≥ 30 cm de Susana.
3. **18,40-19,15 · P6, Raúl levanta la tabla: el brazo sale de adentro de su cara.** El antebrazo y el puño nacen en la
   mejilla/nariz, junto al ojo, y la tabla sube pegada a la cara. `full/z_tabla.jpg` (18,45 / 18,75 / 19,05),
   `full/m2.jpg` (3.º). Además la tabla se levanta vacía (no se ven las dos entrañas que tenía que pasar). Esperaría: la
   mano agarrando la manija lejos de la cara (cámara al costado o tabla más a la derecha) y las entrañas sobre la tabla.
4. **17,10-18,40 · P5c, se van: las cabezas se funden.** A 17,25-17,5 el pelo blanco de Nélida entra en la cabeza de
   Susana; a 17,75-18,25 la cabeza de Mariana y la de Susana son una sola masa. `full/t17.3.jpg`, `full/t17.9.jpg`,
   `h/h04.jpg` (17,25-18,25), `cuts/B.jpg` filas 1-2. Esperaría: caminos separados, una detrás de otra con espacio.
5. **Portada `portada.png`: la cara de Nélida atraviesa la de Susana** (mismo defecto que el 1: los lentes y la boca roja
   de Nélida montados sobre la mejilla derecha de Susana, un ojo de Nélida dentro de la cara de Susana). Es lo primero que
   ve el que pasa por el feed. Esperaría: rehacer el fondo limpio con las dos separadas (o solo Susana con la mano arriba
   y la panera vacía, Nélida atrás).

## MEDIA

6. **5,55-6,85 · P2b, el papelito que se cae no se entiende.** El papel ocupa ~60 px (6 % del ancho) mientras planea; a
   6,37 aterriza ARRIBA de la tabla y en 2 cuadros la atraviesa (clip) y desaparece; lo que "asoma" es una astilla blanca
   de ~5 px sin guía. `cuts/papel_6.2-6.9.jpg`, `full/m1.jpg` (3.º y 4.º), `h/h01.jpg`. El plan pedía papel ≥ 25 % del
   ancho y esquina visible con guía; si esto no se lee, "Ya salió." no pega (casi ALTA). Esperaría: inserto/push-in al
   papel que se suelta, que se deslice por el costado de la tabla (no a través) y una esquina grande con línea guía.
7. **3,67-4,65 · P2, el riel:** cortado por el borde de arriba y tapado por el rótulo "15 comandas colgadas"; no se ve a
   Fabián enganchando la hoja (solo la cara gigante de Raúl cortada a la izquierda, mirando justo hacia donde cae el
   papel, lo que contradice "nadie lo ve"). `full/m1.jpg` (3.º), `h/h01.jpg`. Esperaría: el riel entero, abajo del
   chip, con la mano de Fabián y la hoja nueva.
8. **0,40-2,90 · P1: el inserto de la libreta tapa la burbuja de Susana** ("jugosas" y "provoleta" quedan cortadas).
   `full/t1.0.jpg`, `h/h00.jpg`. Esperaría: burbuja arriba (como en Q1, 26,0) o inserto más abajo/a la derecha.
9. **6,87-9,34 · P3: Fabián con los cuatro platos no aparece.** "Ya sale." apunta a una cabeza oscura semitapada detrás
   de Nélida; nunca se ven los platos. `h/h01.jpg` (6,75-7,75), `h/h02.jpg` (8,0-9,0). Esperaría: Fabián cruzando en
   primer término con los platos.
10. **10,67-12,30 · P4b: una masa gris desenfocada (nuca de Raúl, "casquete" pelado) tapa el 40 % inferior izquierdo**,
    el riel cruza la cabeza de Fabián y Fabián parpadea (ojos cerrados) justo al empezar a hablar (10,75-10,87); la
    burbuja entra 0,2 s después del corte. `full/t10.7.jpg`, `full/t11.2.jpg`, `cuts/A.jpg` fila 4.
11. **12,95-13,75 · P4c "¿Qué nueve?": ceño de enojo** (cejas bajas hacia adentro, mirada abajo); el plan pide cejas
    arriba, sin culpa. `full/t13.25.jpg`, `h/h03.jpg`. (La entraña cruzando la cara ya está corregida en código.)
12. **Entraña no se reconoce.** Nunca hay un plano donde se lea: en P4c es un palito rojo al borde (13,25) y en Q5 son
    tiras marrones finas en el plato que parecen chorizo/palitos (`full/m2.jpg` 4.º, `full/t40.5.jpg`); en P6 la tabla
    está vacía. Esperaría: un plano de 0,6-1 s de las dos entrañas (lonja larga con marcas de parrilla) en la tabla o en
    el plato, grande.
13. **17,30 · Nélida de espaldas con la cabeza pelada:** solo el rodete/casquete blanco arriba y piel lisa sin rasgos
    atrás y al costado; Mariana con el aro de los lentes flotando al costado de la cabeza. `full/z17.3.jpg`,
    `full/t17.3.jpg`.
14. **29,13-32,15 · Q2: la burbuja "Nueve. Jugosas." tapa el encabezado de la pantalla** ("Comandas 21:40") y la pantalla
    toca el borde derecho; la cara de Raúl queda cortada a la izquierda y medio tapada por la pantalla.
    `h/h07.jpg` fila 2.
15. **32,23 · Q3: el reloj de la pantalla parpadea un cuadro 21:44 → 21:40 → 21:44.** `cuts/C.jpg` fila 2 (0,233). Y en
    todo Q3 "Comandas" queda cortado a la izquierda por el rótulo y "21:44" toca el borde superior (33,0-35,3,
    `h/h08.jpg`).
16. **Dato incoherente en pantalla:** en Q4 (entre 21:44 y 21:54) la entraña queda "agotada", pero el panel de la noche
    dice "Entraña: agotada a las 23:10" (42,75). `h/h09.jpg`, `h/h10.jpg`. Uno de los dos.
17. **43,57-45,64 · Q6 "Domingo, 0:50.": la pantalla de comandas sigue mostrando la Mesa 12 "Espera de más" y la Mesa 9
    activa** (el estado de las 21:44), cortada por el borde derecho; la "parrilla apagada" tiene la misma luz que en pleno
    servicio, y al levantar la tabla no se ve que abajo no hay nada (no se ve la cara de abajo ni el mostrador vacío), así
    que "Costumbre." pierde el callback. `full/t44.0.jpg`, `full/t44.6.jpg`, `h/h11.jpg`.
18. **38,0-38,6 · Q4: el rótulo "El stock de cortes se descuenta solo" dura ~0,65 s** (regla del plan: ≥ 1,2 s).
    `h/h09.jpg` fila 2.

## BAJA

19. 41,73-42,0 · panel de la noche vacío (solo "Sábado") ~0,3 s antes de que entren las filas; panel angosto (~45 % del
    ancho) sobre fondo plano. `full/t41.8.jpg`, `cuts/C.jpg` fila 5.
20. Texto chico (< 36 px): "quedan 6/9/12" del celular (~26 px, y el chip "quedan 9" pisa el borde de la tarjeta) 26-29 s
    (`full/t27.0.jpg`); "Celular de Fabián" de los avisos en Q3 (~24 px); "Vacío · quedan 9 / Tira · quedan 12" en Q4
    (~30 px); la pastilla "Mesa 9 · 14 min · Entregada ✓" en Q5 (~34 px).
21. 26,0-29,1 · el "celular de Fabián" es una tarjeta plana sin marco de teléfono y no se ve a Fabián con el celular en
    Q1 (24,9-26): no se lee que es un celular.
22. 0-3,6 · Fabián solo de nuca en P1 ("¡Ya sale!" apunta a una cabeza de espaldas); mesa apretada de nucas.
23. 10,7 / 17,25 · la hebilla verde en la nuca de Susana parece un glitch (aro verde flotante) en cuadros de espalda.
24. 19,9-22,2 · primer plano de Raúl cortado a ambos lados; el rótulo "2 entrañas, para nadie" le tapa el mentón.
25. 22,5-24,7 · cartel: arcos oscuros cortados en el borde izquierdo (burbujas a medio salir del cuadro).
26. Portada: el sello "PARRILLAS" queda en y ≈ 240-350, en parte arriba de 285 (se corta en el recorte 4:5); la mano
    levantada de Susana es un bulto con un dedo. El texto no pisa caras y cumple el resto del punto 7 (fondo limpio,
    "Sábado, 22:25." / "¿Y lo nuestro?" / PARRILLAS, navy y verde).
