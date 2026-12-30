# gym-no-veo-cambios · plan · GIMNASIOS, dolor + solución (3D real), ~50,8 s estimados

**De qué trata.** Nacho se mira al espejo y dice que no ve cambios, con una barra de 40 en las manos. Empezó con 20, pero ni él ni Mauro se acuerdan. Se va, y recién ahí Mauro intenta mover la barra. Parte 2: el primer día se anota. Cuatro meses después, el historial le muestra lo que el espejo no. Y la pregunta le vuelve al dueño: "¿Levantar la persiana cuenta?".

- **Producto:** sistema a medida de progreso del socio. Qué hace y qué no se promete: `fuentes.md`.
- **Estructura (estimada):** parte 1 22,4 s + cartel 2,2 s + parte 2 23,3 s + cierre 2,9 s = 50,8 s. Parte 2 + cierre = 26,2 s (**52 %**).
- **Si la parte 1 pasa de 23,5 s:** 1) P4r se superpone con el arranque de P4t (el rótulo queda mientras Mauro se acerca a la barra); 2) sale la 07 y la 08 pasa a "¿Con cuánto empecé?" directo. **Si se alarga la parte 2:** Q2 baja a dos cortes (25 y 35). Tope: 52,5 s.
- **No se tocan:** el "40" legible en el cuadro 0; la pausa antes de la 05; las dos frases iguales con el mismo gesto; el flashback de la barra de 20; el rótulo de plata (≥ 2,2 s); la pausa antes de "…Cuarenta." y la de "¿Levantar la persiana cuenta?".
- **Regla de oro:** nadie se burla de nadie y nadie habla del cuerpo. Nacho no "vino poco": vino y avanzó. Mauro no es mal profe: no lo anotó.
- **Un solo lugar y dos personajes.** Sin socios de fondo.

## Voces (Gemini TTS; tonos completos en `partes/lineas.tsv`)
| id | voz | texto | dónde |
|---|---|---|---|
| 01-nacho | Achird | Mauro, vengo hace cuatro meses. No veo cambios. | P1 y Q4 (mismo audio) |
| 02-mauro | Sadaltager | ¿Cuántas veces viniste? | P1 |
| 03-nacho | Achird | Cuatro meses. | P1 |
| 04-mauro | Sadaltager | ¿Veces? | P1 (remate) |
| 05-nacho | Achird | ¿No las anotás vos? | P2 |
| 06-mauro | Sadaltager | ¿No las anotás vos? | P2 (remate) |
| 07-mauro | Sadaltager | ¿Y con cuánto empezaste? | P3 y Q4 (mismo audio) |
| 08-nacho | Achird | ¿Con cuánto empecé? | P3 |
| 09-mauro | Sadaltager | Con menos. | P3 (remate) |
| 10-nacho | Achird | ¿No hay una más liviana? | P3f (giro) |
| 11-nacho | Achird | Capaz que no es para mí. | P4 |
| 12-mauro | Sadaltager | ¿Vos levantás esto? | P4t (remate) |
| cartel | Rasalgethi | Un historial más tarde. | audio reusado: `reels/taller-garantia/assets/voice/narrador.wav` (1,96 s) |
| 13-nacho | Achird | ¿Veinte? ¿Eso se anota? | Q1 |
| 14-mauro | Sadaltager | Eso, sobre todo. | Q1 |
| 15-nacho | Achird | Con veinte. | Q4 |
| 16-mauro | Sadaltager | ¿Y esa? | Q4 |
| 17-nacho | Achird | Cuarenta. | Q4 (remate) |
| 18-nacho | Achird | ¿Y vos cuántas veces viniste? | Q5 |
| 19-mauro | Sadaltager | Todos los días. | Q5 |
| 20-nacho | Achird | ¿A entrenar? | Q5 |
| 21-mauro | Sadaltager | ¿Levantar la persiana cuenta? | Q5 (remate final) |
| 22-mauro | Sadaltager | Comentá PROGRESO y te mando cómo funciona. | cierre |

22 tomas, 24 líneas oídas. La 05 y la 06 se eligen **juntas**: misma duración y misma curva; si no se parecen, el chiste no está. La 01 no puede sonar con esfuerzo: es el chiste. La 21, seria. La burbuja de la 17 lleva "…"; el texto para la voz, no. Medir cada toma una sola vez.

## Plano por plano
**`CAM_E`, "el espejo" (P1 = P3f = P4 = Q1 = Q2 = Q4):** frente a los dos, a la altura del pecho, como la `CAM_A` de la base (z ~4,1-4,5, fov ~44). Nacho a la izquierda del centro (x ≈ -0,22, z 0) con la barra adelante de los muslos; Mauro a la derecha, un paso atrás (x ≈ 0,62, z ≈ -0,55): se lo ve de la cintura para arriba por encima del cilindro. La barra mide ~1,5 m: con esa cámara ocupa ~70-80 % del ancho.
**El marco:** cuatro listones finos crema con filete verde, fijos en el mundo entre la cámara y ellos, que asoman 25-45 px en los bordes; un brillo diagonal (un plano claro al 15 %) cruza en los primeros 0,5 s. **No hay reflejo ni escena duplicada: la cámara es el espejo.** Los números no se invierten.
`CAM_EP`: la misma, ~12 % más cerca (P2, P3, Q5): ahí el marco ya quedó afuera.
Burbujas ≥ 48 px; chips ≥ 44 px; rótulos ≥ 46 px; interfaz ≥ 44 px, medidos en el cuadro final.

| beat (s) | encuadre y acción | pantalla y capa plana |
|---|---|---|
| **P1** 0-5,6 | `CAM_E`, push-in casi nulo. Nacho se mira de un lado y del otro **sin que la barra pese** (giros ≤ 0,2) | "GIMNASIOS" ~98 px hasta 1,4 s. Chip "Lunes, 19:00.". "40" ≥ 130 px de alto en las dos puntas, desde el cuadro 0 |
| **P2** 5,6-9,0 | `CAM_EP`. Pausa. Nacho gira hacia Mauro y habla; pausa; Mauro gira hacia Nacho con la misma pose, invertida | Las dos burbujas quedan a la vez, iguales, a la misma altura |
| **P3** 9,0-12,8 | `CAM_EP`. Los dos al frente. Mauro mira al techo en la pausa | Nada en la pausa |
| **P3f** 12,8-15,2 | `CAM_E` exacta. Nacho con la barra de 20, temblando, inclinado, colorado, la barra a 5 cm de los apoyos; Mauro lo cuida con las manos listas | Chip "Hace cuatro meses.". "20" ≥ 80 px |
| **P4** 15,2-17,8 | `CAM_E`. Apoya la de 40 (¡PUM!: la cámara tiembla 3 cuadros, saltan las mancuernas de atrás), dice la 11 y sale por la izquierda | Chip "Lunes, 19:00." |
| **P4r** 17,8-20,0 | Mauro solo, push-in lento. La barra en primer término | Rótulo rojo apagado, los dos renglones juntos; "$ 68.400" ≥ 110 px |
| **P4t** 20,0-22,4 | Una mano: nada. Dos manos: sube 5 cm y cae. Mira el "40", levanta la vista a cámara, 12. A la izquierda, el lugar vacío de Nacho | Burbuja de Mauro |
| **Cartel** 22,4-24,6 | - | "Un" / "historial" / "más tarde…" |
| **Q1** 24,6-27,4 | `CAM_E`. La de 20 en los apoyos; Nacho sin aire; Mauro le alcanza el celular | Chip "Hace cuatro meses." |
| **Q1i** 27,4-29,4 | Celular a pantalla llena. Toque a los 0,9 s | "20 kg" ≥ 220 px. [Anotar] ≥ 190 px de alto. Rótulo verde |
| **Q2** 29,4-31,4 | `CAM_E`, tres cortes: 25, 30, 35 | Chips "Mes 2." / "Mes 3." / "Mes 4."; una tilde por corte |
| **Q3** 31,4-34,0 | La tablet a pantalla llena; las dos filas entran de a una (0,3 y 1,0 s) | "4" y "3" ≥ 200 px; las filas ≥ 56 px. Sin menús |
| **Q4** 34,0-40,6 | `CAM_E` idéntico, mismo audio. Pausa: Nacho baja la vista a la barra; push-in corto al "40" y a su cara; 17 | Chip "Lunes, 19:00." |
| **Q4i** 40,6-43,0 | Celular a pantalla llena: las columnas suben en 0,8 s; después, "Viniste 29 veces ✓" | "40 kg" ≥ 150 px, "29" ≥ 150 px. Rótulo de un solo golpe |
| **Q5** 43,0-47,9 | `CAM_EP`, la barra ya apoyada. En la pausa, Mauro se mira en el espejo | Solo burbujas |
| **Cierre** 47,9-50,8 | Mauro al centro con la de 20, haciendo fuerza; Nacho atrás a la izquierda, con el celular | Tarjeta del guion |

**Prueba sin sonido:** "no veo cambios" con 40 en las manos → dos que se preguntan lo mismo → el mismo, temblando con 20 → se va, $ 68.400 → Mauro no puede con la barra → "20 kg, anotado" → 25, 30, 35 → "¿Y esa?" / "…Cuarenta." → el gráfico → "¿Levantar la persiana cuenta?".

## Objetos 3D
**Base: copia de `reels/gym-la-cuota`** (el gimnasio más nuevo; `partes/src/01-head.js` a `08-render.js` existen, `mk.sh` los junta en `assets/tres.js`, más `pk.sh`, `snap.sh`, `cxc.sh`, `paso10.sh`, `wip.sh`). Editar siempre `partes/src/`. Los números son de cada archivo de esa carpeta, verificados el 30-12.
- **Ya está en la base:**
  - La sala: `02-sala.js` 50-89 (`BANDA` 50, piso 55-57, pared del fondo 59, banda 60, zona A con el mancuernero 62-68; `fusionar(SET)` 89). Quedarse con la zona A; sacar B (69-81) y C (82-87).
  - Una barra ya resuelta para copiar la forma: `02-sala.js` 73-75 (eje y discos).
  - `entre(malla, a, b)`, para tender el eje de mano a mano: `02-sala.js` 3. `puno(per, lado)`: `07-escena.js` 83. `celEnMano`: `07-escena.js` 84.
  - Mauro con su pelo, cuello y toalla: `04-objetos.js` 68-71. Las gotas de sudor: `04-objetos.js` 65-67.
  - Caras (`E_`: `esfuerzo`, `curioso`, `sincero`, `poker`, `contento`, `picaro`): `06-poses.js` 5-22. `sentadilla`, para flexionar con los pies en el piso: `06-poses.js` 29.
  - Celular a pantalla llena: `crearCelInserto` `03-tarjetas.js` 99; `inserto` e `INS`, `05-pantallas.js` 62-63; `dibujarAviso` 14 y `dibujarPanel` 35, como modelo de las pantallas nuevas.
  - Cámaras `07-escena.js` 36-42; `hablar` y `renderAt` en `08-render.js` 6 y 17. El color de la cara que se pone roja: `PIEL_L`, `07-escena.js` 105-108; el rubor, `RUBOR`, `04-objetos.js` 93.
- **Traer:**
  - **Nacho de gimnasio:** `ELENCO.nachoGym` ya está en `gym-la-cuota/assets/personajes.js` 48. Cómo se crea y su toalla: `gym-que-me-toca/assets/tres.js` 562-563. Remera azul medio `0x3d5478` y pantalón crema, para que se recorte de la pared y de los cilindros. Mismo `labioContorno` que Mauro.
  - **La mano que toca** (Q1i): `crearManoToque`, `dist-es-urgente/partes/src/04-objetos.js` 118; el anillo `pulsoV`, `dist-es-urgente/partes/src/05-pantallas.js` 7.
- **Sacar:** Leandro, Graciela, los socios de atrás, los números flotantes (`NUM`, `ponerNumero`), el cuaderno, la pesa rusa, la mancuerna, el cajón, la tablet en el atril y el mostrador. Antes, buscar quién usa `leandro` (gotas, rubor y piel cuelgan de él) y pasarlo a Nacho.
- **Nuevo, poco:**
  - **`crearBarra(kg, r, w, colores)`:** un eje de metal y dos cilindros acostados (eje X). El número va en la **cara curva que mira a la cámara**, no en la tapa: un lienzo en el cilindro, centrado al frente, Lexend 900. La de **40**: r ≈ 0,30, ancho ≈ 0,42, navy con el número crema y un aro verde. La de **20**: r ≈ 0,17, ancho ≈ 0,28, crema con el número navy. Las de 25, 30 y 35, intermedias, navy medio.
  - La barra se ubica por las manos: el centro entre los dos puños y siempre horizontal. **Las manos abrazan el eje; los cilindros quedan afuera de los brazos.**
  - **Los dos apoyos:** bloques bajos crema y navy donde descansa la barra, con el eje a ~0,55 m del piso. Evitan que alguien se agache hasta el suelo.
  - El marco del espejo y el brillo (arriba).

## Fondo y paleta
`gym-la-cuota` fue pared crema con zócalo navy. Este, **pared verde muy claro `#cfeebc` lisa** (`C.gp`, ya en la paleta), **sin zócalo**, piso navy `#1f3254`, mancuernero crema. La barra navy de 40 se recorta sola contra la pared. Burbujas crema con borde navy.
El verde `#5ce611` pleno, en la parte 1 solo en el aro de la barra y el filete del marco; en la parte 2, en todo lo anotado. Rojo apagado: el rótulo de P4r y la fila de Sole. Recurso principal: el mismo encuadre, con una barra que crece.

## Sonido
La música se corta en las pausas de P2 y P3, en P4t desde que Mauro mira el "40", y en las de Q4 y Q5.
| acción | SFX (carpeta) |
|---|---|
| La de 40 en los apoyos, ¡PUM! | `k-chapa-pesada.wav` + `k-metal-pesado-0.wav` (`gym-que-me-toca/assets/sfx`) |
| Las mancuernas que saltan / la de 20 | `k-metal-liviano-2.wav` / `k-metal-medio-1.wav` (`gym-la-cuota/assets/sfx`) |
| Mauro tironea | `k-metal-click.wav`, `k-creak.wav` (el segundo, `gym-que-me-toca`) |
| Nacho se va | `paso-0.wav`, `paso-1.wav` (`gym-la-cuota`) |
| Rótulo de plata / fin de P4t | `glitch-1.mp3` / `stinger.wav` |
| Toque / anotado / cada mes, más agudo | `click-soft.mp3` / `cero.mp3` / `ding.mp3` con tono |
| Columnas / cortes | `k-tick-1.wav` / `whoosh-short.mp3` |

## Riesgos para construcción
- **Las manos en la barra:** probarlo primero, antes que cualquier otra cosa. Si los puños no abrazan el eje, el cuadro 0 no sirve.
- **Que el "40" se lea y que nada lo tape.** Mauro va atrás del cilindro derecho. Si le tapa la cintura, está bien; la cara y las manos, no. Con la tablet bajo el brazo (Q4), del lado de afuera; si se cruza, sale.
- **Que se entienda que es un espejo.** Si el marco parece un borde cortado, engrosarlo hasta 50 px o sacarlo: el chiste funciona igual y lo dicen los gestos.
- **El gesto espejado de P2:** la misma pose con x, giro y manos invertidos. Nacho tiene la barra en las manos y Mauro no: el gesto es de cabeza, cejas y torso.
- Al salir en P4, Nacho no puede atravesar la barra: retrocede medio paso y sale por atrás.
- P4t: Mauro agachado sin que la cabeza tape el "40" ni se salga; flexión corta (`sentadilla` con poca profundidad).
- La pared verde clara tiñe las caras: comparar la piel con `gym-la-cuota`. Las tildes y los rótulos verdes sobre esa pared llevan borde navy.
- Q4i es lo más cargado: cuatro columnas, dos números y un rótulo. Si no entra en 2,4 s, salen los rótulos de los meses del medio.
- En pantalla: "la misma carga", nunca "el mismo peso".

## Portada
Cuadro limpio de P1 (~1,0 s, `fondo_limpio`, sin rubro, burbujas ni logo): Nacho de frente con la barra de "40" y Mauro atrás, en la mitad de arriba.
`chica` "Cuatro meses viniendo." · `grande` "No veo cambios" · `sello` "GIMNASIOS" · acento y sello `#5ce611` · fondo `#0b1220` · velo "11,18,32". Copiar el `portada.json` de `gym-la-cuota` y cambiar `t` y los textos.
La pared es clara: controlar que el velo deje legible el texto y que el "40" quede entero por encima. No mostrar la barra de 20.
