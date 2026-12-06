# vete-turno-bano · voces (Gemini TTS, tomas en partes/tomas/, tonos en partes/lineas.tsv)

Sin Orus. Las de siempre (que la gente las reconozca; ver `reels/vete-historia/partes/lineas.tsv`):
Bruno = **Schedar** · Inés = **Sulafat** · Graciela = **Gacrux** (la de `el-audio`, `tienda-carrito`) · narrador del
cartel = **Rasalgethi**, audio REUSADO de `reels/contable-consultas/assets/voice/narrador.wav` ("Un agente de IA más
tarde.", 2,03 s; es el mismo que usó `estetica-consultas`). Alternativa: `reels/abren-hoy-completo/assets/voice/narrador.wav`
(2,38 s, el que usaron corralon-portland, resto-reservas e inmobiliaria-disponible). No se genera. Vero y Fede no
aparecen en este reel. Toto y Mora no hablan.

| id | quién | voz | texto | tono |
|---|---|---|---|---|
| 01-bruno | Bruno | Schedar | Toto. No te muevas. | Bajito y lento, como quien desactiva una bomba, sin retar; "Toto." y pausa corta. Se reusa igual en Q1. |
| 02-bruno | Bruno | Schedar | Te moviste. | Plano, deadpan, con espuma en la cara; sin enojo. Corto. |
| 03-ines | Inés | Sulafat | Bruno, ¿contestaste el celular? | Desde la puerta, apurada pero amable, de compañera, no de jefa que reta. Se reusa igual en Q3. |
| 04-bruno | Bruno | Schedar | ¿Con qué mano? | Seco, tranquilo, pregunta genuina; ni queja ni grito. ES LA FRASE DEL REEL (y la portada). |
| 05-graciela | Graciela | Gacrux | Gracias, Bruno. Ya la bañé yo. | Audio de chat, simpática, sin reproche, casi orgullosa. |
| 06-graciela | Graciela | Gacrux | Una pregunta: ¿cómo saco el jabón del techo? | Audio de chat, curiosa y práctica, en serio (no se ríe); "del techo" bien claro. |
| 07-bruno | Bruno | Schedar | No sale. | Después de la pausa, plano, mirando para arriba; informando un dato. Muy corto. |
| 08-narrador | Narrador | Rasalgethi | Un agente de IA más tarde. | (no generar: reusar) |
| 09-bruno | Bruno | Schedar | No te moviste. | Sorprendido para bien, bajito, media sonrisa; el eco de 02 con el "No" marcado. |
| 10-bruno | Bruno | Schedar | Con ninguna. | Tranquilo, canchero sin sobrar; el eco de 04. Corto. |
| 11-ines | Inés | Sulafat | A Luna la llamo yo. | Profesional, decidida, cálida; ya sacándose el guante. |
| 12-graciela | Graciela | Gacrux | Casi la baño yo. | En persona, confesando con una risita. Corto. |
| 13-bruno | Bruno | Schedar | El techo lo pongo yo. | Seco, sin parpadear, amable; remate de la parte 2. |
| 14-ines | Inés | Sulafat | Comentá AGENTE y te mando cómo funciona para tu veterinaria. | A cámara, de colega a colega, sin tono de aviso; co-men-TÁ con voseo; "AGENTE" apenas marcado. Si pasa de 3,3 s, atempo 1,06-1,1. |

Palabras habladas: parte 1 29 · cartel 6 (reusado) · parte 2 + cierre 29 nuevas + 8 reusadas. 13 tomas a generar.

**Callbacks con el MISMO audio** (la frase idéntica, otra respuesta):
- Q1 · Bruno "Toto. No te muevas." = toma final de `01-bruno` (P1 → "Te moviste."; Q2 → "No te moviste.").
- Q3 · Inés "Bruno, ¿contestaste el celular?" = toma final de `03-ines` (P2 → "¿Con qué mano?"; Q3 → "Con ninguna.").
- El techo: P5 "¿cómo saco el jabón del techo?" / "No sale." → Q5 "Casi la baño yo." / "El techo lo pongo yo." (tomas
  nuevas, el callback es de palabra y de imagen).

**Filtros:** `05-graciela` y `06-graciela` con el pasabanda de audio de chat (el `CEL` de los otros reels): Bruno los
escucha del celular. `12-graciela` sin filtro (está en la puerta). El resto sin filtro.

**Lo más importante de las tomas:**
- `04-bruno` "¿Con qué mano?": si sale enojada o gritada, regenerar. Tiene que ser seca y simpática.
- `07-bruno` "No sale.": muy corta; si el STT no la oye igual sirve (va en burbuja), pero que no suene "nosále" pegado
  ni "no sabe".
- `06-graciela`: "techo" claro en el STT ("oyó:"); si suena "pecho" o "hecho", regenerar solo esa.
- `02-bruno` y `09-bruno` con la misma melodía (se tienen que oír como par).
- `01-bruno`: "Toto" no puede sonar "todo".
- `13-bruno`: "pongo" claro; es el último chiste.

Sin voz (solo pop, y se tiene que entender igual): el mensaje de Graciela en el cuadro 0, el contador "Sin contestar",
el "jjjjjnnnn" y "¿Eso es un sí?", la respuesta de Bruno de las 12:21, el rótulo de la plata, el chat del agente, el
"Agendado ✓", el panel de la tablet, el "Para vos" de Inés, la tarjeta del cierre. Los dos audios de Graciela van con
burbuja de audio (avatar + onda) y el texto escrito.
