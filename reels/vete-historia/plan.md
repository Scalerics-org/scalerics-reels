# vete-historia · plan · VETERINARIAS, dolor + solución (3D real), ~44,2 s

**De qué trata.** Sábado 10:15, guardia en "Veterinaria Inés". Inés está de vacaciones en la playa; atiende Fede, el
veterinario suplente de los sábados. Vero trae a Toto con el hocico hinchado por una picadura de abeja. Fede, antes de
indicar nada: **"¿Es alérgico a algo?"** / Vero: **"Eso lo sabe Inés."** Bruno trae del fichero la ficha de cartón de
Toto: letra de doctora, renglones encimados. Fede, entrecerrando los ojos: **"¿Esto dice 'alérgico' o 'alegre'?"** /
Bruno: **"Eso lo sabe Inés."** Bruno la llama. Corte a la playa: Inés en la reposera, sombrilla, el mate, el viento que
le vuela el sombrero: **"¡¿Qué?! ¡Hay viento!"** / Bruno (gritando al teléfono): **"¿Toto es alérgico a algo?"** /
Inés: **"¡Está en la ficha!"** Corte seco a la ficha en la mano de Fede: justo encima de "Alergias", un aro marrón de
mate. Pausa. Fede: **"Hay una mancha de mate."** (en la playa, Inés apoya el mate). Remate del remate: Fede, resignado,
deja la ficha: **"Le hacemos todo de nuevo."** y los rótulos del costo (consulta de 40 minutos, sala de espera con 5,
estudios que ya estaban: $ 2.800 de nuevo). Toto, hinchado, mueve la cola. Cartel **"Una historia clínica más
tarde…"**. Parte 2: el mismo sábado 10:15, el mismo consultorio. Fede: **"¿Es alérgico a algo?"** (el mismo audio) /
Vero: **"Eso lo sa…"** / Fede, mirando el celular: **"Al pollo."** La ficha de Toto a pantalla (foto, peso, vacunas
con tildes, "Alergia: pollo" en rojo, "Carácter: alegre"): **"Y alegre."** (Toto mueve la cola). Abajo, el estudio del
mes pasado firmado por la Dra. Inés: no se repite ($ 2.800 → $ 0). Fede toca "Enviar receta": a Vero le vibra el
celular: **"¡Ay, ya me llegó!"** (consulta 40 → 12 minutos). En la playa, el celular de Inés se ilumina sin sonar
("Toto · atendido en guardia ✓ · ficha al día"): lo da vuelta y sigue con el mate. Remate de la parte 2: Bruno le va a
dar a Toto un premio de la bolsita "PREMIOS · POLLO"; Fede, sin levantar la vista del celular: **"Bruno. Pollo no."**
Bruno lo guarda; Toto lo mira. Cierre: Inés a cámara en la playa, lentes de sol y mate: **"Comentá FICHA y te mando cómo
funciona para tu veterinaria."**

- **Producto: sistema a medida de historia clínica** (Scalerics). La ficha de cada paciente en la compu y en el celular
  de cada veterinario: foto, especie y raza, dueño, peso, vacunas con fecha, alergias (en rojo, arriba), medicación,
  carácter, cada consulta con fecha y quién atendió, los estudios adjuntos. La ve cualquiera del equipo (el de guardia,
  el suplente de los sábados) sin llamar a nadie. La receta y las indicaciones salen de la ficha y le llegan al dueño
  por WhatsApp. Se muestra funcionando en la parte 2 (interfaz recreada), se nombra en el cartel ("Una historia clínica"),
  en la línea chica final ("Historia clínica en el celular de todo tu equipo" / scalerics.com) y en `descripcion.txt`.
  **No es agente de IA:** no se lo llama así. El cartel nunca dice "Scalerics".
- **Sin marcas:** celular y compu sin logo, chat genérico (burbujas crema/navy, sin el verde ni el logo de WhatsApp;
  "WhatsApp" solo en texto de un rótulo y en la descripción), termo y mate genéricos. "Veterinaria Inés" es inventada.
- **Sin datos de afuera ni nada médico dudoso:** no se nombra ningún medicamento ni dosis ni tratamiento. La picadura de
  abeja se ve (el hocico hinchado, la abeja en un rótulo) y Fede no dice qué le da. "Alergia: pollo" es alimentaria
  (la ficha de un perro cualquiera, del caso), no un dato general. Toto está contento todo el reel; nadie lo pone en
  riesgo: el chiste es que Fede, por no saber, repite todo. Cifras del caso inventado: consulta 40 → 12 minutos, sala
  de espera 5, estudios repetidos $ 2.800 → $ 0 (ver `fuentes.md`).
- **Nadie queda mal parado:** Inés tiene derecho a sus vacaciones (atiende igual, con viento); Fede hace lo correcto
  (pregunta antes de indicar y, sin datos, prefiere repetir); Vero y Bruno dicen la verdad. El chiste es contra la ficha
  de cartón que solo entiende la que la escribió.
- **Estructura:** parte 1 ~19,6 s + cartel 2,5 s + parte 2 ~18,5 s + cierre ~3,6 s = **~44,2 s**. Solución + cierre =
  22,1 s (**50 %**; con el cartel, 56 %). Si las tomas alargan la parte 1, recortar primero P2 (la entrada de Bruno) y
  la pausa de P5; nunca la pausa antes de "Hay una mancha de mate." (≥ 0,6 s).
- **Proyecto 3D: copia de `reels/vete-castracion`** (Inés, Vero, Bruno, Toto en `assets/perro.js`, la recepción, el
  inalámbrico con pantallita, `crearCelular`, la tablet, gen.mjs con T1/T2, partes/*.sh). El consultorio sale del de
  `veterinaria-vacunas` (mesa de acero, azulejo verde `#365f28` y pared navy, el fichero de cartón).

## Voces (Gemini; sin Orus) · voz y tono por línea en `partes/lineas.tsv`, texto en `partes/<id>.txt`
| quién | voz | líneas | tono |
|---|---|---|---|
| Fede (suplente, NUEVO) | **Iapetus** | 01 "¿Es alérgico a algo?" · 03 "¿Esto dice 'alérgico' o 'alegre'?" · 08 "Hay una mancha de mate." · 09 "Le hacemos todo de nuevo." · 12 "Al pollo." · 13 "Y alegre." · 15 "Bruno. Pollo no." | profesional, prolijo, seco; deadpan creciente en la parte 1 (08 y 09 planos, sin enojo); en la parte 2 tranquilo, eficaz. Distinta de Bruno (Schedar) y de Rubén (Algenib). |
| Vero (dueña de Toto) | **Callirrhoe** | 02 "Eso lo sabe Inés." · 11 "Eso lo sa…" · 14 "¡Ay, ya me llegó!" | 02 simpática, como lo más obvio del mundo; 11 la MISMA entonación de 02, cortada en "sa" (si la toma no corta bien, usar la toma de 02 cortada en "sa" con fundido de 0,03 s); 14 contenta. |
| Bruno (recepción) | **Schedar** | 04 "Eso lo sabe Inés." · 06 "¿Toto es alérgico a algo?" | 04 igual de obvio que Vero (la repetición es el chiste); 06 gritando al teléfono contra el viento, separando las palabras. |
| Inés (la doctora) | **Sulafat** | 05 "¡¿Qué?! ¡Hay viento!" · 07 "¡Está en la ficha!" · 16 "Comentá FICHA y te mando cómo funciona para tu veterinaria." | 05 y 07 gritando por encima del viento, de buen humor, segura (07 como lo más obvio); 16 de colega, relajada, de vacaciones. |
| Narrador del cartel | **Rasalgethi** | 10 "Una historia clínica más tarde." | caricaturesco; atempo 1,1 si pasa de 2,6 s. |

- Mismo audio en las dos partes: **01 Fede** (P1 y Q1). 11 es el eco cortado de 02.
- Toto no habla: ladrido contento corto (`ladrido-golden_fs146343_1.wav`) en P5 y Q2; resoplido/olfateo si hay CC0.
- El viento de la playa y las olas: SFX reales CC0 (buscar en freesound/bigsoundbank y anotarlos en `fuentes.md`); el
  viento SOLO en la playa (P3, P4b, Q4, cierre más bajo) y en la voz de Inés por teléfono (filtro de teléfono como en
  vete-castracion, 300-3300 Hz, con el viento por debajo).

## Personajes (ELENCO de `assets/personajes.js` y `perro.js`)
- **Fede = NUEVO en `ELENCO.fede`** (mismo estilo del módulo): veterinario suplente, ~32 años, `PIEL.trigueña`, pelo
  negro `corto`, barba corta prolija (`barba`, `barbaLarga` ~0,3), **lentes de marco navy** (que se distinga de Bruno de
  un vistazo), **ambo crema** con ribete navy y estetoscopio navy al cuello. Rótulo de presentación la primera vez:
  "Fede · suplente de los sábados" (≥ 40 px, con línea guía, sin tocar la cara). P1 `neutra` atento; P2 `concentrada`
  con la ficha a 30 cm de los lentes (ojos entrecerrados: `ojos.abiertos` 0,55, NO bultos); P4 `incredula`; P5
  `resignado`, deja la ficha en la mesa. Parte 2 `neutra` → media sonrisa, el celular en la mano (sin atravesarla).
- **Vero = `ELENCO.vero`** con la campera navy2: al lado de la mesa, la mano en el lomo de Toto. 02 y 11 `sonrisa`
  (obvia, simpática); 14 `feliz` mirando su celular.
- **Bruno = `ELENCO.bruno`** (chaqueta navy de recepción): P2 entra con la ficha y la mano en alto (whoosh); 04 se encoge
  de hombros; P3b con el inalámbrico de vete-castracion en la oreja, gritando, la otra mano tapando la otra oreja (sin
  atravesar la cara); Q5 con la bolsita de premios.
- **Inés = `ELENCO.ines`** de vacaciones (segunda instancia, como `inesQ` en castracion): sin ambo, **remera crema y
  sombrero de playa** de ala ancha (verde apagado `#365f28`, cinta navy), **lentes de sol** navy, coleta. En la reposera
  con el **mate y el termo** genéricos; el celular en la mano. P3 el viento le levanta el ala del sombrero (función del
  tiempo, sin que se suelte); 07 `feliz` segura; P4b apoya el mate en la arena (el gesto: el mate es suyo); Q4 da vuelta
  el celular y toma mate, `sonrisa`; cierre a cámara con los lentes subidos a la cabeza (los ojos se ven) y el mate.
- **Toto = `crearPerro(PERROS.toto)`** con **el hocico hinchado** (parte 1 y Q1-Q2): el hocico escalado 1,35 en y/z,
  apenas más rosado, la abeja como rótulo, no como bicho 3D. Contento siempre: `cola` 0,8-1, orejas arriba. 03 ladea la
  cabeza al oír "alegre"; P5 mueve la cola con el hocico hinchado (el remate visual). Q5 mira a Bruno, ofendido
  (`cabeza.ladea`, orejas abajo) cuando le guardan el premio.

## Escenarios y objetos 3D por escena
- **Set A · el consultorio de Veterinaria Inés** (de veterinaria-vacunas: mesa de acero `#b9bec4` en el centro, azulejo
  verde apagado abajo y navy arriba, la ventana) con lo nuevo:
  - **El fichero de cartón** en el estante de atrás (cajón abierto, fichas crema con separadores de colores apagados).
  - **LA FICHA DE CARTÓN DE TOTO (el objeto del dolor):** tarjeta crema de 2:3, membrete "VETERINARIA INÉS", "Paciente:
    Toto" legible; el resto en letra de doctora (Caveat 700 navy, inclinada, renglones que se pisan, flechas, una fecha
    tachada); el renglón "Alergias:" seguido de un garabato que se puede leer "alérgico" o "alegre"; **un aro de mate
    marrón** (rojo apagado `#7a4a2e`, anillo con borde más oscuro, no relleno) que tapa justo lo que sigue a
    "Alergias:". Con grosor y esquinas gastadas (no un plano liso). En los insertos ≥ 60 % del cuadro.
  - **La sala de espera** vista por la puerta entornada (P5): cinco sillas ocupadas (DEFECTO, perros y la
    transportadora de Luna), para el rótulo "Sala de espera: 5".
  - **La bolsita "PREMIOS · POLLO"** (Q5): kraft con etiqueta crema y un hueso navy dibujado.
- **Set B · la playa (NUEVO):** arena crema `#efeee5` oscurecida, mar navy claro `#16243d` con franjas de espuma crema
  planas (que no bandee), cielo celeste-crema plano, **sombrilla** verde `#5ce611` y crema a gajos, **reposera** navy,
  el **termo** navy y el **mate** (calabaza marrón con bombilla metálica, la bombilla NO atraviesa la boca: lo sostiene
  a la altura del pecho cuando habla), una **heladerita** crema. El viento: los gajos de la sombrilla y el ala del
  sombrero vibran (seno del tiempo, sin azar). Sin gente de fondo (o dos siluetas low-poly lejos).
- **Celulares e insertos** (`crearCelular`, ≥ 60 % del cuadro): el de Inés (P3 "BRUNO" llamando; Q4 la notificación),
  el de Fede (Q1-Q2 la ficha; Q3 "Enviar receta"), el de Vero (Q3 la receta).
- **El inalámbrico de mostrador** reusado de castracion (P3b, Bruno).
- **Cierre:** Inés a cámara en la reposera, la sombrilla atrás y el mar.

## Plano por plano (tiempos estimados; los reales salen de las tomas)

### Parte 1 · el problema · 0-19,6 s
- **P1 · 0,0-4,2 · consultorio, plano medio a 3/4 desde los pies de la mesa.** Cuadro 0: arriba, gigante,
  **"VETERINARIAS"** (Lexend 900, ≥ 130 px) y el chip **"Sábado, 10:15. Guardia."**; abajo, la escena YA en curso: Toto
  sentado en la mesa de acero con el hocico hinchado moviendo la cola, Vero con la mano en el lomo, Fede del otro lado
  con el estetoscopio en las orejas, que se lo saca. Rótulos (desde 0,6 s, chicos, con línea guía): "Picadura de abeja"
  al hocico; "Fede · suplente de los sábados" a Fede. Push-in lento.
  - FEDE (0,4): **¿Es alérgico a algo?**
  - [contraplano corto de Vero, sonriente]
  - VERO (2,3): **Eso lo sabe Inés.**
  - [Fede asiente despacio · chip "La Dra. Inés: de vacaciones." 3,5-4,2, encima del mismo plano]
- **P2 · 4,2-8,8 · Bruno entra con la ficha (whoosh, pop), Fede la toma; push-in por encima del hombro de Fede.**
  Inserto de la ficha ≥ 60 %: la letra de doctora, el renglón "Alergias:" y el garabato; la cámara se acerca a la palabra.
  - FEDE (5,0): **¿Esto dice "alérgico" o "alegre"?**
  - [Toto ladea la cabeza con "alegre" · Fede mira a Bruno]
  - BRUNO (7,4): **Eso lo sabe Inés.**  (se encoge de hombros; ya tiene el inalámbrico en la mano y marca)
- **P3 · 8,8-13,4 · corte con whoosh a la playa: plano general bajo con la sombrilla, el mar, Inés en la reposera con
  el mate.** El celular vibra en la heladerita (inserto: pantalla "BRUNO · llamando"); ella atiende, el viento le
  levanta el ala del sombrero (SFX viento + olas). Chip "Inés, de vacaciones."
  - INÉS (9,4): **¡¿Qué?! ¡Hay viento!**
  - **P3b · 10,7** · Bruno en el consultorio, el inalámbrico, la mano en la otra oreja (burbuja de teléfono con iconito
    en las líneas que salen del teléfono):
  - BRUNO (10,8): **¿Toto es alérgico a algo?**
  - **P3c · 12,1** · Inés, primer plano, segura, señalando al aire con el mate:
  - INÉS (12,2): **¡Está en la ficha!**
- **P4 · 13,4-16,2 · corte seco al primer plano de la ficha en la mano de Fede (inserto ≥ 70 %): "Alergias:" y el aro
  de mate encima.** La música se corta. Pausa 0,7 s. Lento push-in sobre la mancha. Contraplano de Fede (lentes,
  `incredula`).
  - FEDE (14,5): **Hay una mancha de mate.**
  - **P4b · 15,6** · inserto de 0,6 s en la playa: Inés apoya el mate en la arena, despacio (el mate es suyo). Sin voz.
- **P5 · 16,2-19,6 · remate del remate · consultorio, plano medio:** Fede deja la ficha en la mesa, `resignado`; por la
  puerta entornada, la sala de espera llena.
  - FEDE (16,4): **Le hacemos todo de nuevo.**
  - [Rótulos en rojo apagado `#c7655b`, uno por golpe (pop + tick): "Consulta: 40 minutos" · "Sala de espera: 5" ·
    "Estudios que ya estaban: $ 2.800 de nuevo" · Toto, con el hocico hinchado, mueve la cola y ladra contento (18,8) ·
    stinger 19,3]

### Cartel · 19,6-22,1 s
- Time card de dibujito, fondo verde de marca con manchas y burbujas, letras que rebotan: **"Una historia clínica"** /
  **"más tarde…"** (nunca "Scalerics").
  - NARRADOR (19,9): **Una historia clínica más tarde.**

### Parte 2 · la solución · 22,1-40,6 s
- **Q1 · 22,1-25,8 · el MISMO encuadre del cuadro 0** (misma luz, mismo push-in), chip **"Sábado, 10:15. Guardia."** ·
  Fede ahora con el celular en la mano (el estetoscopio al cuello).
  - FEDE (22,4): **¿Es alérgico a algo?**  (el mismo audio de P1)
  - VERO (23,8): **Eso lo sa…**  (contraplano, la misma sonrisa)
  - FEDE (24,6, mirando el celular): **Al pollo.**  (Vero se queda con la boca abierta y asiente)
- **Q2 · 25,8-30,6 · push-in al celular de Fede hasta ≥ 70 % del cuadro: la ficha (pantalla 1).** Toto en cuadro en
  la esquina.
  - FEDE (27,4): **Y alegre.**  (Toto mueve la cola, ladrido corto)
  - [la ficha se desliza a "Consultas y estudios" (pantalla 2): el estudio del mes pasado firmado por la Dra. Inés con
    "Normal ✓" · rótulo verde "Estudios repetidos: $ 2.800 → $ 0" (el 2.800 en rojo apagado gira y queda $ 0 verde)]
- **Q3 · 30,6-34,2 · Fede toca "Enviar receta" (pantalla 3) → whoosh → el celular de Vero vibra en su mano (inserto
  ≥ 60 %, pantalla 4).**
  - VERO (32,4): **¡Ay, ya me llegó!**
  - [rótulo verde "Consulta: 40 → 12 minutos" · por la puerta, Bruno hace pasar al siguiente: la sala de espera con 2]
- **Q4 · 34,2-37,0 · la playa, el mismo encuadre de P3, sin viento fuerte (más bajo).** El celular de Inés en la
  heladerita se ilumina SIN sonar (inserto, pantalla 5). Inés lo mira, sonríe, lo da vuelta boca abajo y ceba un mate.
  Sin voz (olas, un tick suave). Rótulo "Inés: de vacaciones. De verdad."
- **Q5 · 37,0-40,6 · remate de la parte 2 · consultorio:** Bruno abre la bolsita "PREMIOS · POLLO" y le acerca un
  premio a Toto (Toto ya se relame); Fede, sin levantar la vista del celular:
  - FEDE (38,3): **Bruno. Pollo no.**
  - [Bruno congela la mano, guarda el premio despacio en la bolsita; Toto lo mira a Bruno, ofendido, orejas abajo ·
    stinger chico]

### Cierre · 40,6-44,2 s
- Inés a cámara en la reposera, lentes de sol subidos a la cabeza, mate en la mano, la sombrilla y el mar atrás
  (viento muy bajo). Tarjeta debajo de la cara: "Comentá" / **"FICHA"** (en el recuadro verde de selección) / "y te
  mando cómo funciona para tu veterinaria". El último segundo, abajo: "Historia clínica en el celular de todo tu
  equipo" / "scalerics.com" en verde.
  - INÉS (40,8): **Comentá FICHA y te mando cómo funciona para tu veterinaria.**

## Interfaz recreada (pantallas canvas, Lexend, textos ≥ 36 px en el inserto)
1. **Ficha de Toto (celular de Fede, Q2):** cabecera navy "Historia clínica" · foto de Toto (render target del mismo
   Toto 3D, sentado, sin hinchazón) · **"Toto"** (grande) · "Perro · mestizo · 6 años · Dueña: Vero" · chips: "Peso
   18,4 kg" · "Vacunas al día ✓" (verde) · franja roja apagada arriba de todo: **"ALERGIA: POLLO"** (la primera cosa que
   ve el ojo) · "Carácter: alegre" (con una carita, se resalta en verde cuando Fede dice "Y alegre.") · "Medicación:
   ninguna".
2. **Consultas y estudios (Q2, mismo celular, desliza):** "12 oct · Control · Dra. Inés" · "3 nov · Estudio de sangre ·
   Dra. Inés · Normal ✓ (PDF)" · "Hoy 10:15 · Guardia · Dr. Fede · Picadura de abeja" (la fila nueva, se escribe sola).
3. **Enviar receta (Q3):** botón verde grande "Enviar receta e indicaciones a Vero" → toque → "Enviada ✓".
4. **El celular de Vero (Q3):** chat "Veterinaria Inés": "Receta de Toto · Dr. Fede · Sábado 10:27" con un PDF
   ("receta-toto.pdf") · "Indicaciones del Dr. Fede adentro. Control: lunes con la Dra. Inés." (ninguna droga ni dosis
   visible: el PDF es un ícono).
5. **La notificación de Inés (Q4):** "Toto · atendido en guardia ✓ · Dr. Fede · Ficha al día" (sin sonido).
- Colores: rojo apagado `#c7655b` SOLO para el problema y para la alergia (la alergia es un dato a cuidar, se lee como
  alerta); verde `#5ce611` para lo resuelto (✓, "$ 0", "40 → 12", FICHA).
- **Burbujas** como en los reels de la veterinaria (crema, borde navy 8 px, sombra dura, Lexend 800 navy ≥ 48 px, cola
  hacia quien habla); las de teléfono con el iconito (P3); "Eso lo sabe Inés." de Vero y de Bruno en el MISMO estilo y
  lugar relativo (que se lea la repetición); "Eso lo sa…" cortada con los puntos suspensivos.
- **Chips de hora** (caja navy, Lexend 900 crema): "Sábado, 10:15. Guardia." · "La Dra. Inés: de vacaciones." · "Inés,
  de vacaciones." · parte 2: "Sábado, 10:15. Guardia.".

## SFX
Pop por burbuja y rótulo, tick por número; whoosh en cada viaje de cámara (consultorio ↔ playa); vibración del celular
(`vibra.wav`) en P3 y en Q3; el ring corto del inalámbrico al marcar (P2-P3, `bsb-ring.wav`); viento y olas (CC0 nuevos)
en la playa; la música (pizzicato) que se corta seca en P4 antes de "Hay una mancha de mate." y vuelve en P5; stinger;
ladrido contento de Toto (P5, Q2); `notification.mp3` en Q3 (Vero) y NADA en Q4 (la notificación muda es el chiste);
el crujido de la bolsita kraft en Q5 (CC0 o `k-cloth`); el tap del dedo en "Enviar receta".
