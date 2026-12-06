# ferreteria-gremio · voces (Gemini TTS, tomas en partes/tomas/, tonos en partes/lineas.tsv)

Sin Orus. Las de siempre del corralón (que la gente las reconozca): **Gustavo = Alnilam** (corralon-portland,
ferreteria-encargo, corralon-presupuesto, corralon-cuenta) · **Susana = Vindemiatrix** (ferreteria-encargo) · **Rulo
(nuevo, sanitario ~45) = Achird** (fallback **Umbriel**; no usar Enceladus = Tito, Algieba = Pepe ni Sadachbia = Beto,
que ya son voces de este corralón) · narrador del cartel = **Rasalgethi**, toma REUSADA:
`reels/parrilla-no-vuelve/assets/voice/narrador.wav` ("Una tarjeta de puntos más tarde.", 2,05 s; la misma frase está
también en `reels/me-haces-precio/assets/voice/narrador.wav`, 2,06 s). No se genera.

| archivo | quién | línea | tono |
|---|---|---|---|
| 01-susana | Susana | Gustavo, ¿me hacés precio de gremio? | canchera, segura, como quien pide lo que le corresponde. Voseo: "hacés" con acento en la e. |
| 02-gustavo | Gustavo | ¿Sos del gremio? | curioso de verdad, sin ironía, pausado. |
| 03-susana | Susana | Cambié un cuerito. | orgullosa, seria, sin reírse (la gracia es que lo dice en serio). "Cuerito" bien claro. |
| 04-gustavo | Gustavo | Diez por ciento. | resignado, mecánico, plano. Tres palabras iguales. |
| 05-rulo | Rulo | ¿Y a mí, que vengo todas las semanas? | tranquilo, con media sonrisa, sin queja: pregunta de verdad. |
| 06-susana | Susana | Colega. | una palabra, cómplice, seria. |
| 07-gustavo | Gustavo | ¡Rulo! ¿Qué te hicimos? | llamándolo desde el portón, afectuoso, medio en chiste medio preocupado (tiene que servir en las dos partes). |
| 08-rulo | Rulo | Nada. | liviano, sincero. |
| 09-gustavo | Gustavo | ¿Y entonces? | desconcertado, corto. |
| 10-rulo | Rulo | Eso. Nada. | seco, tranquilo, sin reproche; pausa clara entre "Eso." y "Nada.". |
| 12-gustavo | Gustavo | Mejor. Sumás puntos. | contento, práctico. Voseo: "sumás" con acento en la a. |
| 13-gustavo | Gustavo | A vos se te nota. | cálido, con media sonrisa. |
| 14-susana | Susana | Dos puntos. | orgullosa, igual que "Cambié un cuerito.". |
| 15-rulo | Rulo | Colega. | cómplice, ahora lo dice él y lo dice en serio. |
| 16-rulo | Rulo | ¡Uh, la cinta! | se acuerda de golpe, contento. |
| 17-rulo | Rulo | Me escribieron. | simple, sonriendo, mostrando el celular. |
| 18-gustavo | Gustavo | Comentá GREMIO y te mando cómo funciona para tu ferretería. | a cámara, tranquilo, de colega a colega. Si pasa de 3,2 s, atempo 1,06-1,1. |

**Callbacks con el MISMO audio** (la frase idéntica, otra respuesta):
- `01-susana` "Gustavo, ¿me hacés precio de gremio?": cuadro 0, P5 y Q1 (tres veces la misma toma). Respuestas: "¿Sos
  del gremio?" → "Diez por ciento." → "Mejor. Sumás puntos."
- `04-gustavo` "Diez por ciento.": P1, P2 y P5 (la misma toma; es la muletilla). En la parte 2 no se dice nunca.
- `05-rulo` "¿Y a mí, que vengo todas las semanas?": P2 y Q2. Respuestas: "Diez por ciento." → "A vos se te nota."
- `07-gustavo` "¡Rulo! ¿Qué te hicimos?": P4 y Q4. Respuestas: "Nada." → "Me escribieron." Si la toma suena demasiado
  angustiada para Q4, generar `07b-gustavo` con la misma frase y sonrisa, solo para Q4 (la burbuja no cambia).
- "Colega." NO es la misma toma: en P2 la dice Susana (06) y en Q2 la dice Rulo (15).

**Lo más importante de las tomas:**
- `10-rulo` "Eso. Nada." es el remate: seco y amable, dos golpes. Si sale enojado, triste o de corrido ("eso nada"),
  regenerar. Antes va la pausa de ~0,6 s con la música baja.
- `03-susana` "cuerito": que el STT lo oiga ("oyó:"); si sale "cuartito" o "cuerpito", regenerar.
- `04-gustavo` plano y corto (≤ 1,1 s): se escucha tres veces.
- `06-susana` y `15-rulo` "Colega." son de una palabra: si el STT no las oye, valen igual por la burbuja.
- `08-rulo` "Nada." cortísima: lo mismo.
- "hacés", "sumás", "comentá": voseo con acento en la última sílaba; nada de "haces" ni "comenta".

**Filtros:** ninguno (todos están en cuadro; no hay audios de chat).

Burbujas y textos SIN voz (solo pop o tic): el pizarrón, los dos tickets, los rótulos, el chip "Tres meses después.", la
tarjeta de puntos de Susana y de Rulo, el panel "Quién vuelve y cada cuánto", "Dejaron de venir", el aviso a Rulo,
"¡Premio!" / "Canjeado ✓", la tarjeta del cierre. Se tiene que entender sin sonido.
