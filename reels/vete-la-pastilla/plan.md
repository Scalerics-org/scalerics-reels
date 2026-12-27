# vete-la-pastilla · plan · VETERINARIAS, dolor + solución (3D real), ~48,9 s estimados

> **Quedó así en el reel (manda sobre lo de abajo, que es el plan original):** salieron "Probá con queso." (03) y "Mi refuerzo." (14); 13 = "Yo me entero."; la pastilla es coral; el celular va en la mano de Gerardo;
> plano nuevo del platito entre Q3i y las bolitas; el refuerzo está sobre la mesa en Q4; el celular dice "Fijate que la trague." y "No le des otra: ella te dice cómo seguir.". Portada: `chica` "¿La tomó?", `grande` "El jamón, sí.". Tiempos reales en NOTAS-constructor.md.

**De qué trata.** Gerardo le da a Coco la pastilla escondida en jamón. Coco come el jamón y deja la pastilla. Con queso y con pollo parece que la toma, pero las va dejando en fila atrás del sillón. A la semana
vuelve igual, más gordo, y la consulta se repite sin cobrar. Parte 2: la indicación sale al cerrar la consulta, "La escupió" le llega a Inés en el momento, ella decide, y Coco toma las catorce. Después se come el jamón del refuerzo de Gerardo.

- **Producto:** automatización de tratamientos. Qué hace y qué no se promete: `fuentes.md`.
- **Estructura:** parte 1 20,8 s + cartel 2,3 s + parte 2 22,7 s + cierre 3,1 s = 48,9 s. Parte 2 + cierre = 25,8 s (**53 %**).
- **Si la parte 1 se alarga:** 1) sale la 03 (Inés, "Probá con queso.") y el queso se entiende solo; 2) P3 baja a 1,9 s. **Si se alarga la parte 2:** 1) sale "Mi refuerzo." (14);
  2) el panel de Q3 baja a 1,4 s con dos filas. Tope: 51 s.
- **No se tocan:** la mirada a cámara de Coco tras el "tac" (≥ 0,6 s, P1 y Q2); la pausa antes de que caiga la pastilla en P4; el rótulo de plata (≥ 1,3 s con el total quieto); las tres bolitas; la pausa de Q4; el relamido de Q5.
- **Regla de oro:** en la parte 1 Gerardo **nunca ve** la fila del sillón. La ve solo el que mira.
- **Nadie queda mal:** Gerardo cumple todas las tomas a horario. Inés indica bien. Bruno pregunta antes de contestar una dosis. Coco no sufre: come feliz.
- **Base 3D: copia de `reels/vete-se-la-comio`** (Coco `cocoPro` de `assets/perro.js`, Gerardo, Bruno, Inés, recepción, tablet en atril, celular, chat, `./mk.sh`, `./r.sh`, `./pasada2.sh`). **Sacar:** tarjetas de cartón,
  sello, cartel del décimo baño, Puntos, Graciela, Mora, correa y `giroCoco`. **El consultorio** (mesa de acero, azulejo verde `#365f28`) sale de `reels/vete-control`. **El sillón**, de `reels/gym-cupo` (sofá navy del living de Majo).

## Voces (Gemini TTS; para `partes/lineas.tsv`)
| id | quién | voz | texto | dónde | tono |
|---|---|---|---|---|---|
| 01-ines | Inés | Sulafat | ¿Tomó la pastilla? | P1 | por teléfono, de rutina, amable |
| 02-gerardo | Gerardo | Zubenelgenubi | El jamón, sí. | P1 y Q5 (mismo audio) | sincero, un poco apenado; pausa corta en la coma |
| 03-ines (salió) | Inés | Sulafat | Probá con queso. | P1 | paciente; pro-BÁ |
| 04-gerardo | Gerardo | Zubenelgenubi | ¡La tomó! | P2 dos veces y Q3 (mismo audio) | triunfal, bajito, para no asustar a Coco |
| 05-bruno | Bruno | Schedar | ¿Media o una qué? | P3 | al teléfono, perdido, sin enojo |
| 06-ines | Inés | Sulafat | La pata, igual. Coco, no. | P4 | profesional; pausa entre las dos frases |
| 07-ines | Inés | Sulafat | ¿Las tomó todas? | P4 y Q4 (mismo audio) | pregunta neutra, sin sospecha |
| 08-gerardo | Gerardo | Zubenelgenubi | ¡Todas! | P4 y Q4 (mismo audio) | orgulloso, seguro |
| 09-ines | Inés | Sulafat | Esa es la de hoy. | P4 | seca, tranquila, constata |
| 10-gerardo | Gerardo | Zubenelgenubi | El queso, sí. | P4 | el mismo cantito de la 02, más chiquito |
| 11-narrador | Narrador | Rasalgethi | Catorce recordatorios más tarde. | cartel | caricaturesco |
| 12-gerardo | Gerardo | Zubenelgenubi | ¿Y si la escupe? | Q1 | duda razonable |
| 13-ines | Inés | Sulafat | Yo me entero. | Q1 | segura, media sonrisa |
| 14-gerardo (salió) | Gerardo | Zubenelgenubi | Mi refuerzo. | Q5 | lo reconoce de a poco |
| 15-ines | Inés | Sulafat | Tres bolitas. En la del medio. | Q3 | por teléfono, como quien pasa un truco |
| 16-ines | Inés | Sulafat | La pata, perfecta. | Q4 | contenta; el mismo arranque de la 06 |
| 17-bruno | Bruno | Schedar | ¿Y este pan? | Q5 | curioso |
| 18-ines | Inés | Sulafat | ¿Se lo comió? | Q5 | ya sabe la respuesta |
| 19-ines | Inés | Sulafat | Comentá PASTILLA y te mando cómo funciona para tu veterinaria. | cierre | a cámara, cálida |

Cierre de tono de siempre: "Uruguayo de Montevideo, acento rioplatense, voz de persona común, no de locutor. Natural.".
Elegir juntas la 02 y la 10 (suenan a la misma frase) y la 06 y la 16. A vigilar: "¡Todas!" y "Me entero.", muy cortas; PASTILLA, por la ll rioplatense (el STT puede oír otra cosa).

## Plano por plano
**El encuadre madre (P1 = P2 = Q2 = Q3):** living, cámara a la altura de Coco. Coco al centro, ≥ 45 % del ancho; Gerardo agachado a la izquierda, con la cara en cuadro; el sillón atrás a la derecha; piso navy libre adelante, donde cae la pastilla.
**El contraplano del sillón (P2 dos veces, P4 y Q3):** atrás del respaldo, casi a ras del piso; siempre la misma cámara, así se lee cómo crece la fila.
Burbujas y chips ≥ 44 px; rótulos ≥ 46 px; interfaz ≥ 44 px y el dato clave ≥ 80 px, medidos en el cuadro final.

| beat (s) | encuadre y acción | pantalla y capa plana |
|---|---|---|
| **P1** 0-4,7 | Encuadre madre, Coco masticando. A los 1,6 s baja la cabeza y apoya la pastilla; push-in a la pastilla y Coco a cámara (0,9 s). Gerardo en la 02. Medio de Inés en la 03 | "VETERINARIAS" ≥ 130 px hasta 1,5 s. Chip "Lunes, 19:00. Primera pastilla." Cartelito "tac" al lado de la pastilla |
| **P2** 4,7-8,7 | Madre 1,1 s · sillón 0,8 s (1 pastilla) · madre 1,1 s · sillón 1,0 s (llega la 7) | Chip "Jueves, 19:00.". "tac" en cada una |
| **P3** 8,7-11,1 | Bruno en medio plano con el teléfono; el celular del mostrador en primer término. Los mensajes entran sobre Bruno sin taparle la cara | Tres burbujas de chat. Rótulo rojo apagado "Este mes: 40 llamadas por pastillas" |
| **P4** 11,1-20,8 | A tres, de frente a la mesa. Inserto de la balanza (0,6 s). Medio de Gerardo en la 08. Primer plano de Coco: la pastilla se despega y cae (0,9 s). Inés en la 09, Gerardo en la 10. Sillón: 13 en fila, push-in (2,3 s) | Balanza "6,0" → "6,4 kg". "tic". Rótulo rojo apagado por renglones, total ≥ 110 px |
| **Cartel** 20,8-23,1 | - | Time card verde |
| **Q1** 23,1-27,4 | Mismo set. Tablet a pantalla (1,9 s). Medio de los dos en la 12 y la 13 | Textos del guion; "1 pastilla entera" es lo más grande. "Indicación enviada a Gerardo ✓" |
| **Q2** 27,4-32,0 | Celular a pantalla llena (1,5 s). Madre: el mismo gesto de P1 (1,3 s). Celular: toque y respuesta (1,8 s) | [La tomó] verde, [La escupió] crema. "Le avisamos a la Dra. Inés." ≥ 80 px |
| **Q3** 32,0-37,6 | Panel (1,6 s). Medio de Inés (1,7 s). Madre: tres bolitas (1,1 s). Sillón vacío, Gerardo se asoma por arriba (1,2 s) | Panel de tres filas. Rótulo verde. Contador "1 de 14 ✓" → "14 de 14 ✓" |
| **Q4** 37,6-41,4 | El encuadre de P4. En la pausa, los tres bajan la mirada a la vez. Coco da la pata sin venda | Balanza "6,0 kg". Rótulo verde "Consultas repetidas en el mes: 9 → 2" |
| **Q5** 41,4-45,8 | Bruno en la puerta con el pan abierto hacia cámara. Medio de Gerardo. Inés mira a Coco. Primer plano de Coco relamiéndose; la 02 suena encima | Burbuja "El jamón, sí." ≥ 100 px, igual que en P1 |
| **Cierre** 45,8-48,9 | Inés a cámara, Coco al lado; push-in suave | Tarjeta "Comentá" / "PASTILLA" |

**Prueba sin sonido:** come el jamón, deja la pastilla → "¡La tomó!" y la fila crece atrás del sillón → "¡Todas!" y cae una → 14 / 0 / $ 13.500 → "La escupió" → tres bolitas → sillón vacío → pan sin jamón y Coco relamiéndose.

## Objetos 3D
- **Reusar:** los cuatro personajes, recepción, consultorio, sillón, tablet, celular, puerta. Queso: `crearQueso` de `personajes.js`, en cubito.
- **Nuevo, poco:** pastilla (disco crema con ranura al medio y canto marcado, un solo modelo instanciado); feta de jamón (rosada, borde ondulado, veta clara); trocito de pollo; bolitas de comida húmeda (tres esferas irregulares marrones);
  venda (cilindro crema en la pata derecha, hija de `pataD`); balanza (visor en el borde de la mesa); refuerzo (dos mitades de pan que se abren).
- **Manos:** Gerardo no manipula la pastilla en cámara: ofrece la mano con la comida ya armada. El toque en el celular va en inserto, con pulso verde y sin mano.
- **Continuidad:** venda en todo menos Q4, Q5 y el cierre · panza de Coco +12 % solo en P4 · P4 del sillón, 13 pastillas; Q3, ninguna · el refuerzo cerrado se ve sobre una silla del consultorio desde Q4.

## Fondo y paleta
Living con pared verde apagado `#365f28` y piso navy: Coco y las pastillas son claros y tienen que recortarse. El consultorio, el de `vete-control`. Verde `#5ce611` en la interfaz y los tildes; rojo apagado solo en los rótulos de P3 y P4 y en la fila "La escupió".

## Sonido
La música se corta en la pausa de P4 y en la de Q4: el mismo silencio, y en la segunda no cae nada.
| acción | SFX |
|---|---|
| Coco come / se relame | `bsb-masticar.wav`, corto |
| Pastilla en el piso ("tac") | `k-tick-1.wav`, siempre el mismo |
| Pastilla en el acero ("tic, tic") | uno real CC0 si `k-tick-4.wav` no suena a metal |
| Mensajes de P3 / recordatorio | `vibra.wav` / `notification.mp3` |
| Toques / tildes del contador | `click-soft.mp3` / `cero.mp3` |
| Rótulo de plata / Coco tras la fila | `k-tick-2.wav` / `stinger.wav` |
| Bruno en la puerta / cortes | `puerta-abre.wav` / `whoosh-short.mp3` |

## Riesgos para construcción
- **Que se lea que la pastilla quedó.** Es todo el reel. Exagerarla (diámetro como la nariz de Coco, ≥ 90 px en el cuadro), crema sobre piso navy, con "tac", push-in y nada más en el piso. No puede parecer un botón, una moneda ni una galletita:
  la ranura al medio tiene que verse. Probar primero ese cuadro, achicado a 360 px de ancho.
- **De dónde sale.** Tiene que verse salir de la boca: asoma en el labio 0,2 s, baja con la cabeza y queda. Es hija de la cabeza hasta el apoyo; mirar cuadro por cuadro que no atraviese el hocico.
- **La del pelo (P4):** plantarla antes: medio escondida en el mechón del hocico desde que arranca P4, para el que vuelve a mirar.
- **La fila de 13** entra completa en 1080 px solo si va en leve diagonal o en dos filas (7 + 6). Que se puedan contar.
- **"Coco, no."** necesita la balanza y la panza juntas; sin eso parece un reto al perro.
- **El pan sin jamón:** abrirlo hacia cámara y que se vea vacío (interior crema claro, una miga).
- **Que no parezca `vete-se-la-comio` 2:** el mismo perro a tres días de distancia. Abre en el living, no en el mostrador, y la portada muestra la pastilla.

## Portada
Cuadro limpio de P1 (~2,4 s, `fondo_limpio`, sin gancho, burbujas ni logo): Coco a cámara, relamiéndose, la pastilla grande adelante y Gerardo al lado. Todo en la mitad de arriba.
`chica` "¿La tomó?" · `grande` "El jamón, sí." · `sello` "VETERINARIAS" · acento y sello `#5ce611` · fondo `#0b1220` · velo "11,18,32".
