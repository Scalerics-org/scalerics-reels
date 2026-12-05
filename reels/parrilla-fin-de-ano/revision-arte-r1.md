# parrilla-fin-de-ano · revisión de arte r1 (QA visual independiente, sobre el MP4)

Fuente: `renders/parrilla-fin-de-ano-final.mp4` (50,37 s, 1080x1920, 30 fps). Solo ffmpeg, sin Chrome.
Cuadros en `renders/qa-arte-r1/`: `c/NNNN.jpg` (cada 0,25 s, NNNN = t·4, con el tiempo impreso), `h/hNN.jpg` (hojas de
16 cuadros = 4 s: hNN = segundos 4·NN a 4·NN+3,75), `cuts/c_<t>.jpg` (tiras a 30 fps, de t-0,2 a t+0,2, de cada corte;
`cuts/A..G.jpg` juntas), `full/t<t>.jpg` (cuadros a 1080), `full/chips2.jpg` (el chip en el primer cuadro de cada corte).

Cortes medidos (scene > 0,2): 3,57 · 4,50 · 5,97 · 7,07 · 8,60 · 9,90 (borrado) · 10,57 · 12,87 · 15,37 · 17,60 · 18,37 ·
20,03 (punch-in del remate) · 21,70 (cartel) · 24,10-24,40 (iris) · 27,17 · 27,87 · 29,70 · 31,10 · 32,53 · 35,47 · 38,47 ·
40,47 · 41,87 · 44,40 · 45,73 · 47,13. Coinciden con la primera línea de `guion.txt`.

**Veredicto: NO se entrega así. 3 ALTA, 12 MEDIA, 11 BAJA.** Lo que pesa: las cabezas de los comensales se atraviesan
en las dos mesas largas (P4/P4c y Q4, que son el planteo y el callback del chiste) y en la portada, y la portada además
tapa con el texto justo las sillas vacías, así que lo que se ve es una mesa llena.

Lo que está bien: cuadro 0 con "PARRILLAS" gigante, chip "Lunes 7, 11:00.", Leandro y Raúl ya en escena; sin cuadros
negros; el contador se lee perfecto (verde mientras cuenta, "18" blanco grande desde 14,25, rótulo "30 cubiertos / 18
personas"); la pizarra dice lo correcto en cada plano (P1d se escribe "SÁB 19 / FIN DE AÑO / 30", P3 se borra el 30, P4 de
fondo con el borrón, Q2b Fabián escribe "18 / 3 VEG.", Q4 y Q5 "18 / 3 VEG."); Leandro no tapa a Raúl en P1, P4b ni Q1;
ortografía correcta en burbujas, carteles e interfaces ("¿Y la seña?", "Entre veintiocho y vegetarianos.", "¿Hacés
precio?", "Muchos eran el lunes.", "Lleno, disculpá", "Lucía", "Martín", "Reservá tu fecha", "cómo"); el cartel
"Una reserva / con seña / más tarde…" no dice Scalerics; cuentas coherentes (12 × 1.500 = 18.000; seña 9.000; 15 + 3 = 18;
18 + 8 + 4 = 30); la tarjeta de cierre "Comentá GRUPOS / y te mando cómo funciona para tu parrilla" + "scalerics.com" se
lee y queda debajo de la cara.

## ALTA

1. **12,87-15,36 · P4, la mesa larga: las cabezas de los comensales se atraviesan.** Los 18 se sientan apretados en la
   mitad del fondo y cada cabeza se mete en la de al lado (las narices entran en la nuca siguiente, en las dos filas). En
   17,60-18,35 (P4c, la pausa) es peor porque el plano es más cerca: la cabeza de la pelirroja se funde con la de pelo
   oscuro y así seis cabezas seguidas forman una sola masa. `full/t14.2.jpg`, `full/t17.8.jpg`, `h/h03.jpg`,
   `h/h04.jpg` (17,5-18,25). Sugerencia: separar los asientos (≥ 1 ancho de cabeza entre comensales) o usar menos
   lugares por lado en el tramo ocupado; en P4c, la cámara más baja y lateral para que no se alineen las cabezas.
2. **38,45-40,46 · Q4 (callback, "¡Raúl! ¡Somos dieciocho!"): mismo defecto, más grande.** Las dos filas son una pared
   de cabezas fundidas (amarillas a la derecha, castañas y grises a la izquierda) y abajo quedan cabezas gigantes cortadas
   por el borde y por el rótulo. Tampoco se ven "la de 8 y la de 4 llenas" que pide el guion: el plano no muestra las
   otras mesas. `full/t39.0.jpg`, `h/h09.jpg` (38,5-39,75), `h/h10.jpg`, `cuts/F.jpg` fila 2. Sugerencia: separar
   comensales, subir la cámara para que no haya cabezas en primer término cortadas y encuadrar también las mesas de 8 y 4.
3. **Portada `portada.png`: cabezas fundidas + el texto tapa las sillas vacías.** La fila de comensales tiene las cabezas
   metidas unas en otras (el mismo defecto del 1), y "RESERVARON 30. VINIERON 18. / ¿HACÉS PRECIO?" ocupa y 1100-1590,
   justo donde están la punta vacía y las sillas sin nadie: lo que queda a la vista es una mesa llena, que contradice
   "vinieron 18". Raúl asoma cortado detrás de las cabezas. Sugerencia: re-sacar el fondo limpio con los comensales
   separados y la cámara encuadrando la punta vacía ARRIBA (sillas y platos vacíos en y 400-1000) con los 18 al fondo, y
   el texto debajo.

## MEDIA

4. **Pizarra con rectángulos fantasma** (4,50-5,95, 8,60-10,56, 12,87-18,35 de fondo, 32,53-35,45, 41,86-47,12): detrás
   de "RESERVAS" y de la fila del número se ven bloques rectangulares más claros, como planos de textura sin contenido.
   `full/t5.6.jpg` (x 230-900, y 340-470 y 940-1060), `full/t9.5.jpg`, `full/t35.3.jpg`. Sugerencia: que la textura de la
   tiza sea transparente fuera del trazo o del mismo verde que la pizarra.
5. **37,0-38,45 · Q3, panel "Grupos de diciembre": texto desbordado.** La pastilla "Grupo de 4 · seña ✓" se sale por el
   borde derecho de su tarjeta (llega a x≈985, el borde está en x≈970) y "Sábado 19: 30 lugares vendidos ✓" arranca pegada
   al borde izquierdo de la pastilla verde, sin margen. `full/t37.9.jpg`, `h/h09.jpg` (37,25-38,25). Sugerencia: pastillas
   en dos líneas o texto más corto ("8 · seña ✓", "4 · seña ✓"), y padding de ≥ 24 px en la pastilla final.
6. **27,87-29,69 · Q1i, el celular de Leandro:** "$ 1.500 por persona" y "Sábado 19 reservado" tocan el borde derecho de
   sus cajas; y en 28,75-29,69 el chip "Lunes 7, 11:00." pisa el borde de arriba de la burbuja "Leandro · Después te
   confirmo." `full/t28.8.jpg`. Sugerencia: achicar esas dos líneas o ensanchar las cajas; bajar la burbuja ~40 px.
7. **Leandro (personaje nuevo): pelo tipo casquete y cuello con astillas.** El pelo es una tapa marrón separada de la
   cabeza con las cejas metidas adentro del pelo (en 15,4-17,6 un solo ojo debajo del casquete; en 45,7-47,1 las dos cejas
   son dos barras oscuras dentro del pelo). El cuello blanco de la camisa tiene picos de polígonos sueltos (0-3,5 y
   15,4-17,6). Fabián tiene las mismas astillas en los hombros del chaleco. `full/t16.0.jpg`, `full/t46.2.jpg`,
   `full/t1.0.jpg`, `full/t42.5.jpg`. Sugerencia: pelo con volumen que nazca de la cabeza, cejas por delante del pelo;
   revisar normales/geometría del cuello.
8. **41,86-47,12 · Q5, el saco de Leandro "al hombro":** se lee como una placa gris plana detrás de su hombro izquierdo
   (entre él y Fabián), no como un saco. `full/t42.5.jpg`, `full/t46.2.jpg`. Sugerencia: el saco colgando por la espalda
   desde la mano, con solapas y mangas visibles, o directamente puesto.
9. **41,86-47,12 · chip "Sábado, 0:40.": dato incorrecto.** La cena es el sábado 19 a las 21:30; a las 0:40 ya es domingo.
   Sugerencia: "Domingo, 0:40." (o "Sábado, 23:50.").
10. **29,70-31,07 · Q1c, la burbuja "Confirma cada uno." va de borde a borde** (cortada en x 0 y x 1080). `full/t29.9.jpg`.
    Sugerencia: burbuja dentro del 90 % seguro, como las demás.
11. **Tablet cortada y pantallas vacías en los primeros planos de Raúl** (29,70-31,07, 40,46-41,86, 44,40-45,72): la tablet
    asoma por el borde derecho con "Gr…" cortado, y el celular que Raúl toca muestra solo rectángulos blancos.
    `full/t29.9.jpg`, `full/t40.8.jpg`, `full/t44.8.jpg`. Sugerencia: sacar la tablet del cuadro o mostrarla entera; en
    Q5b el celular de Raúl con algo legible ("Enviar link · Cena 2027").
12. **40,46-41,86 · Q4b ("Ya sé."): encuadre flojo.** Media pantalla es la calva gris, la boca queda pegada al rótulo
    "Asado comprado: para 18 ✓", no se ve la pinza que pide el guion y la cola de la burbuja apunta a la coronilla.
    `full/t40.8.jpg`, `h/h10.jpg`. Sugerencia: cámara a la altura de los ojos, Raúl con la pinza en la parrilla, rótulo
    más abajo o al costado.
13. **14,25-15,36 · P4: el rótulo "30 cubiertos / 18 personas" tapa justo los cubiertos vacíos** de la punta, que es lo
    que tiene que verse. `full/t14.2.jpg`. Sugerencia: rótulo arriba (debajo del contador) o al costado con línea guía a
    los platos vacíos.
14. **5,95-8,60 · P2, el mostrador desde arriba: plano flojo.** La mitad inferior es un bloque azul liso del mostrador y el
    celular de Raúl es un rectángulo chico (~12 % del ancho) en una esquina; toda la información está en la tarjeta plana.
    En 7,07-7,20 quedan 4 cuadros con el mostrador vacío antes de que caiga el cajón. `full/t6.5.jpg`, `cuts/A.jpg` fila 4.
    Sugerencia: push-in al celular (que crezca hasta ser la tarjeta) y que el cajón ya esté entrando en el corte.
15. **Comensales sin cara** (17,60-18,35, 38,45-40,46, portada): ojos de punto pegados al borde de la cabeza, sin cejas ni
    boca; al lado de Raúl, Leandro y Fabián se ven como maniquíes. `full/t17.8.jpg`, `full/t39.0.jpg`. Sugerencia: cejas y
    boca simples como el resto del elenco, al menos en los de primer término.

## BAJA

16. **Primer cuadro de cada chip nuevo aplastado** (3,57 · 8,60 · 12,87 · 32,53 · 35,47 · 41,87): el chip aparece achatado en
    vertical 1 cuadro antes de su tamaño. Y en 24,38-24,43 (Q1) falta el chip en los primeros cuadros. `full/chips2.jpg`,
    `cuts/A.jpg`, `cuts/D.jpg` fila 3. Sugerencia: que el chip nuevo entre en el mismo cuadro del corte ya a escala 1 (o
    con un fade, no scaleY).
17. **5,50-5,95 · P1d: la tiza flota al lado de los dedos** de Raúl, no en la mano. `full/t5.6.jpg`.
18. **35,47-36,70 · Q3: el panel arranca con la mitad de abajo en blanco vacío** (~1 s). `h/h08.jpg` (35,5-35,75), `cuts/F.jpg`.
    Sugerencia: que "Aviso automático" ya esté entrando en el corte.
19. **31,10-32,52 · Q2 tablet:** la fila "Diego" queda cortada por el borde de la tablet y el rótulo, y arriba quedan 440 px de
    navy vacío. `full/t32.3.jpg`. Sugerencia: subir la tablet ~150 px.
20. **47,12-50,37 · cierre: una mancha verde cortada en el borde derecho** (x≈1070, y≈1650-1710). `full/t49.8.jpg`.
21. **0,00-3,54 y 8,60-12,85:** la cabeza de Leandro (P1) y la de Fabián (P3) cortadas por el borde derecho; la cola de la
    burbuja de P1 se clava en el pelo de Leandro. `full/t1.0.jpg`, `full/t9.5.jpg`.
22. **24,10 · iris del cartel:** el primer cuadro del agujero es un punto navy oscuro antes de que se vea la escena.
    `cuts/D.jpg` fila 2.
23. **Párpados como bultos de piel** encima de los ojos de Raúl en los primeros planos (20,0-21,7, 40,5-41,9, 44,4-45,7).
    `full/t20.5.jpg`, `full/t44.8.jpg`.
24. **0,00-3,54 · Raúl sin la tiza** en el cuadro 0 (el guion dice "Raúl detrás con la tiza"), y en P3 Fabián borra con el
    puño, sin trapo. `full/t1.0.jpg`, `full/t9.5.jpg`.
25. **39,0 · Q4: una cabeza calva asoma por encima de la lámpara** al fondo, cortada por la pantalla. `full/t39.0.jpg`.
26. **Portada, jerarquía:** `chica` tiene 5 palabras y va casi del mismo tamaño que `grande`; CLAUDE.md pide contexto de 2-4
    palabras ("Sábado, 21:30."). Sugerencia: chica "Sábado, 21:30." y dejar "¿Hacés precio?" sola como lo grande.
