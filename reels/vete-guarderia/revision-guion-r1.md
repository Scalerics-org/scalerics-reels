# vete-guarderia · revisión de GUION Y DATOS · ronda 1

Revisor independiente (no construí el reel). Leí CLAUDE.md, plan.md, guion.txt, partes/, fuentes.md, descripcion.txt,
portada.json, gen.mjs, compositions/*.html, los textos de assets/tres.js, NOTAS-constructor.md, ideas.md (Hechos) y las
hojas de renders/snap/s2-00..04 (cada 0,5 s). Tiempos de assets/tiempos3d.js (DUR 52,7 · P1 24,11 · P2 26,28).
No edité nada del reel.

**Veredicto:** el chiste está muy bien ("Es una noche nomás." / "¿Hasta cuándo?" / "Hasta el dos." pega en 4 s; la
pausa antes de "Viene." es de 0,62 s; la foto de la playa y la tiza que pasa de FIESTAS a TURISMO funcionan sin sonido).
Un dueño de veterinaria con guardería se lo manda a otro. Las cuentas cierran: del 24 al 2 son 9 noches (24 a 31 son 8,
más la del 1), 9 × $ 900 = $ 8.100 y la seña de 3 noches es $ 2.700. Hay **1 defecto alto** que rompe el remate de la
parte 2 y **1 alto que bloquea la entrega** (la portada), más varios medios.

## ALTA

1. **46,48-46,88 s · Q5: la notificación "Nueva reserva · Coco · Semana de Turismo · seña ✓" queda en pantalla 0,4 s**
   (`T.nueva = g9b + LEN.g9 - 0,2`, y en `T.q5b` se corta al primer plano de Bruno). Incluye la entrada deslizándose.
   En la hoja s2-03 (45,0 / 45,5 / 46,0 s) solo hay chat y en 46,5 ya está Bruno con "Reservado.". Es el callback de
   todo el reel (el mismo "¿Me lo guardás para Turismo?" que en la parte 1 se resolvía con tiza, ahora ya entró
   reservado y con seña) y nadie llega a leerlo. Sin esto, el "Reservado." de la parte 2 parece la misma reserva de
   palabra de la parte 1. **Arreglo:** que la notificación caiga cuando termina "para Turismo" y quede quieta ≥ 1,3 s
   antes de cortar a Bruno, o poner el globo "Reservado." encima del inserto mientras se ve la notificación.
2. **Portada · `fondo_limpio` no existe** (`portada-src/` no está). `herramientas/portada.mjs` (línea 25) usa el cuadro
   del mp4 sin avisar cuando falta el archivo, y en t = 9,2 ese cuadro tiene el globo "¿Y Coco?" y el chip. Así no se
   puede entregar. Además `t` (9,2) no coincide con la `nota` (≈ 8,1). Ver el punto M6.

## MEDIA

3. **11,32-12,92 s · P3: el contador "Dijimos que no" no coincide con lo que se ve, y el 4 no se llega a leer.**
   - 11,44 s: muestra "1" sobre el teléfono de las 21:30 con "Lleno.". Para el que mira, la llamada es la primera; pero
     Walter ya fue el primero, así que tendría que decir 2.
   - 12,17 s: salta de 1 a 3 sobre el chat de Lucía (22:40). El 2 nunca aparece.
   - 12,57 s: llega a "4" sin ninguna cuarta negativa en pantalla (la llamada de las 23:30 del plan no está: no hay
     chip "23:30." en `GL`). A los 12,92 corta al chat del papá, así que el 4 dura 0,35 s.
   - 17,2 s: el rótulo dice "y le dijimos que no a 4". Ahí hay un 4 que no se vio y una cuenta que no se puede seguir.
   **Arreglo** (cualquiera de los dos): (a) que el contador arranque en 1 cuando se va Walter (P2e), pase a 2 con el
   teléfono y a 3 con Lucía, y que haya un cuarto golpe visible (otro ring con chip "23:30.") con el 4 en pantalla
   ≥ 0,6 s; o (b) bajarlo a 3 (Walter, teléfono, Lucía) en el contador y en el rótulo. Con (b), en la parte 2 "Lista de
   espera" pasa a 2 para que los números sigan cerrando.
4. **17,2-18,4 s · rótulo, gramática:** dice "y le dijimos que no a 4". Lo correcto es "y **les** dijimos que no a 4"
   (o "y a 4 les dijimos que no").
5. **Duración y peso de la solución.** El reel dura 52,7 s y es el más largo de la línea (los aprobados de la serie andan
   en 40-48 s). La solución más el cierre ocupan 26,4 s (50,1 %). Sin el cierre, la solución sola (Q1-Q5,
   26,28-48,59) es el 42 %. Por eso **no hay que recortar nada de la parte 2** (y el punto 1 le suma tiempo). El cierre
   dura 4,1 s (48,59-52,7) y el máximo es 3 s. Cortes que propongo, sin tocar el chiste (≈ -4 s, quedaría en ≈ 48-49 s
   con el arreglo del punto 1):
   - P2i, el cuaderno a pantalla (5,6-6,8): de 1,2 a 0,9 s. "LLENO" y el óvalo de Coco se leen en 0,9 s. (-0,3 s)
   - P3: si se elige la opción (b) del punto 3, queda en un solo golpe, el chat de Lucía con "Lleno." y el contador en 3
     (~1,0 s). (-0,6 s)
   - P4c, el rótulo de la plata (17,08-18,4): de 1,32 a 1,1 s, con el audio de "Turismo" entrando sobre la cola del
     rótulo. (-0,25 s)
   - P5: aire entre el final de "Turismo" (19,93) y la pizarrita (20,38): de 0,45 a 0,2 s. La pausa antes de
     "Reservado." (borra y escribe) sigue en más de 1 s. (-0,25 s)
   - Q1 (26,28-29,58, el mismo plano por encima del hombro durante 3,3 s): que el papá de Coco hable ya en el iris
     (g12 en P2 + 0,05) y que el link entre sobre "link." (-0,6 s). Así ese plano baja de 3 s.
   - Q3: "Bruno, ¿me lo cuidás?…" con el chip (w1b en q3 + 0,05) y "Nueve…" pegado (0,05) (-0,25 s).
   - Cierre: `T.c` a aulla2 + 0,4 (no + 0,75) y la cola a + 0,15. El cierre queda en ≈ 3,5 s y la tarjeta en ≈ 3 s.
     (-0,5 s)
   - Opcional, si hace falta más: sacar "¡Felices fiestas, Bruno!" del audio g8 (-1,3 s). No lo recomiendo: es lo que
     arma el remate y deja bien parado al papá de Coco.
6. **Portada: la elección de `grande`.** "¿Y Coco?" está bien de forma (2 palabras, entre signos), pero suelto no se
   entiende: el que no vio el reel no sabe quién es Coco. "**¿Hasta cuándo?**" (alternativa que ya está en el plan) se
   entiende con la sola imagen de Walter cargado con la bolsa de 15 kg y la camita. Recomiendo esa, con `chica`
   "24 de diciembre." y de fondo un cuadro limpio del plano general de P1 (0,5-2,5 s, sin la caja del rubro, el chip ni
   los globos): Walter, la bolsa, Simón y por detrás la pizarrita "RESERVADO · COCO · FIESTAS". En el cuadro de 9,2 s
   (P2c) la pizarrita queda cortada en el borde derecho ("RESERV… COC… FIESTA").
7. **40,43-41,58 s · Q3i, el check-in de "Simón": el avatar es la cara de Walter** (`avatar(x, FOTO.walter, …)` en
   `dibujarCheckin`). Se lee como si Walter se llamara Simón. Tiene que ir una foto del perro, como en la "Ficha de
   Coco", que usa `FOTO.playa`.
8. **Estructura repetida con `resto-reservas` (19-11).** Allá: Walter pide, "Esa es de Pablo.", los de la reserva no
   llegan, en la parte 2 la mesa se libera sola por la lista de espera y Walter entra. Acá: Walter pide, "Es de
   Coco.", Coco no viene, en la parte 2 el canil 6 se libera por la lista de espera y Walter entra. La misma mecánica
   ya se vio en `gym-cupo` y en `estetica-turnos`. Lo que es nuevo ("una noche nomás", la playa, la tiza de Turismo)
   sostiene el reel, así que no lo freno, pero es la cuarta vez que se ve "se libera, lo toma la lista de espera". Para
   que no se sienta repetido, que Q2 dure lo justo y que el peso de la parte 2 esté en "Nueve. Ya las reservaste." y en
   la reserva de Turismo (punto 1). Detalle chico: "Te mando el link." repite casi igual el "Te mando el link y elegís."
   de `taller-el-lunes`.
9. **Créditos de sonido incompletos en `fuentes.md`.** Los cuatro nuevos (tiza, fuegos, aullido 1 y 2) están bien
   acreditados, con autor, sitio y licencia CC0. Los demás se mandan a vete-turno-bano y vete-historia, y de ahí, por
   cadena, a vete-castracion. Siguiendo esa cadena quedan cubiertos pop, k-*, whoosh*, cero, click-soft, vibra,
   notification, campanita, zumbido-lazo, ladrido-golden 1 y 2, bsb-ring, stinger y bgm/pizzicato. **Quedan dos sin
   crédito alcanzable:**
   - `bsb-bolsa-piso.wav`: "Canvas bag on floor" #0576, BigSoundBank, CC0; está en reels/vete-racion/fuentes.md.
   - `puerta-abre.wav`: "door_open_1", Kenney, RPG Audio, CC0; está en reels/anotamelo/fuentes.md.
   Hay que sumar esas dos líneas. También conviene listar en este `fuentes.md` todos los SFX que se usan, para no
   depender de la cadena.

## BAJA

10. **12,02-12,92 s · chat de Lucía:** "¿Tenés lugar del 24 al 2 para **Rocco**?". Rocco y Coco se confunden de un
    vistazo: parece que preguntan por Coco. Cambiar por un nombre que no rime (Rulo, Lupe, Chispa).
11. **13,04-17,08 s · audio del papá en el chat:** la última línea "llevamos a la playa." se pisa con la hora "23:58"
    (en 13,5 a 15,0 s se lee "playa23:58"). Pasa lo mismo en Q5 con "para Turismo?" y "00:00", aunque ahí apenas se
    toca. Además, de 12,92 a 13,04 s el chat está vacío (se ve en el cuadro de 13,0 s): la foto tiene que estar desde
    `T.p4i`.
12. **13,0-17 s · la foto de la playa:** de la sombrilla se ve solo el palo (la tela queda afuera del cuadro) y Coco no
    tiene anteojos de sol. "Playa" se entiende por la arena y el mar, pero la sombrilla también es el callback de Q2.
    Bajar el encuadre para que entre la tela.
13. **45,05-46,88 s · Q5:** la cabecera del chat dice "25 de diciembre", pero muestra mensajes de las 23:57 y 23:58,
    que son del 24. Poner "24 de diciembre", igual que en P4, o un separador de día "Hoy" sobre el mensaje de las
    00:00.
14. **Q1i, el calendario del link:** los puntos de "quedan pocos" son naranja `#e3a23b`, que no está en la paleta de
    marca (el plan decía crema). Pasarlos a crema o a rojo apagado. El 1 y el 2 bajo "Diciembre" no tienen nada que
    marque que son de enero; basta con un separador mínimo o "1/1" y "2/1".
15. **34,13-35,33 s · rótulo "El lugar que se libera se ocupa solo":** no es del todo exacto, porque Walter toca
    "Reservar". Más fiel: "El lugar que se libera le llega a la lista de espera".
16. **Mayúsculas de "seña":** "seña ✓" en minúscula en la notificación de Q5 y "Seña ✓" en el check-in. Unificar
    ("Seña ✓").
17. **40,43 s · check-in:** el renglón "2 tazas, mañana y noche" se ve bastante más chico que los otros (por debajo de
    ~36 px en la pantalla final). Las fechas de las barras del panel (Q4t, F 30 px en el canvas) también son chicas,
    aunque ahí no cuentan el chiste.
18. **41,63 s · SFX `bsb-bolsa-piso`** suena en Q4 ("¿Y Coco?" de Inés) sin una bolsa en cuadro. El plan lo ponía en
    Q3, cuando Walter deja la bolsa en el mostrador. Esto es también para el revisor de sonido.
19. **Protagonista:** Bruno es empleado y la dueña, Inés, no aparece en la parte 1. Cumple el punto 5 de "ANTES QUE
    TODO" porque Inés cierra a cámara, y es el mismo criterio de vete-turno-bano (aprobado). Lo dejo anotado, nada
    más.
20. **48,6-52,7 s · cierre:** del perro que está detrás del hombro de Inés solo asoma la oreja, y no se ve que sea Toto
    con su moño verde (el plan lo pedía en el mostrador). Es de arte.

## Lo que está bien (verificado)
- **Cuadro 0:** "VETERINARIAS" de 130 px, en caja crema con recuadro verde, desde el cuadro 0, sobre la escena en curso
  (Walter con la bolsa pidiendo "una noche nomás"), más el chip "24 de diciembre, 20:10.". La pizarrita del canil 6 se
  lee, chica, al fondo.
- **Números:** 6 caniles. Del 24 al 2 son 9 noches. $ 900 × 9 = $ 8.100. La seña de 3 noches es $ 2.700. En noviembre,
  "quedan 2 de 6". Ingreso 18:00, recordatorio el 20/12 a las 10:00, Walter llega a las 20:10, audio a las 23:58.
  "Noches vacías: 9 → 0", "Cancelaciones avisadas: 1". Todo coherente, salvo el contador del punto 3.
- **Callbacks:** "Es una noche nomás." pasa de "¿Hasta cuándo?" a "Nueve. Ya las reservaste.". "¿Y Coco?" pasa de
  "Viene." a "Avisó.". La pizarrita de tiza pasa a cartel impreso "SIMÓN · 24 → 2". Los aullidos pasan de cinco perros
  frente a un canil vacío a seis perros. "No vamos: nos vamos a la playa." es un buen guiño. El cierre se conecta con
  la historia.
- **Lo que se compra:** link con el cupo de cada noche, fechas, ficha del perro, seña, "Reservado ✓ · Canil 6",
  recordatorio con Confirmo / No vamos, lista de espera, check-in y panel. Se entiende.
- **Cierre:** "Comentá GUARDERÍA" está en pantalla (de 48,8 s al final) y en la voz de Inés, y es la primera línea de
  `descripcion.txt`. En la descripción también está "Agendá una videollamada gratis en scalerics.com (link en el
  perfil)", con 6 hashtags. Línea chica "Una agenda online para tu guardería, con cupo y seña · scalerics.com".
- **Cartel:** "Una agenda online más tarde…", sin "Scalerics". No aparecen "bot", "chatbot" ni "agente de IA". No hay
  marcas ni apps reales: chat genérico, bolsa "15 kg" sin marca.
- **Lenguaje:** voseo en todo el reel (cuidás, guardás, Confirmás, reservás, Reservá, Comentá) y plural en la
  descripción ("Armamos"). No hay rayas largas en textos visibles. La ortografía y las tildes de globos, cuaderno,
  chats, link, check-in, panel y tarjetas están bien, salvo "le dijimos" (punto 4).
- **Nadie queda mal parado:** Walter es un caradura simpático y se va sin discutir. El papá de Coco saluda con cariño y
  en la parte 2 avisa. Bruno cumple lo que prometió. El chiste va contra la reserva de palabra.
- **Fuentes:** "Semana de Turismo" es lo único factual y tiene tres fuentes (El Observador, Montevideo Portal y
  gub.uy). En el reel solo se nombra, sin fechas ni datos. "Vacunas al día" es un campo de la ficha, no se afirma nada
  sanitario.
- **Portada:** `chica`, `sello` "VETERINARIAS", acento y sello `#5ce611`, velo "11,18,32" y fondo `#0b1220` coinciden
  con el `portada.json` de `anotamelo`. Lo que falta está en los puntos 2 y 6.
