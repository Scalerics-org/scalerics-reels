# parrilla-abren-el-24 · plan · RESTAURANTES Y PARRILLAS, dolor + solución (3D real), ~43 s

**De qué trata.** Miércoles 23 de diciembre, 12:30, la parrilla de Raúl a pleno. En el mostrador, el celular vibra y se
corre solo con las notificaciones apiladas: "¿Abren el 24?" · "¿Hasta qué hora?" · "¿Hacen para llevar?" · "¿Tienen
lugar para 8?". Fabián: **"Raúl, te escriben."** / **"Tengo las manos en el asado."** / **"Preguntan si abren el
veinticuatro."** / **"Les contesto a la noche."**. Montaje mudo de la tarde: la torre de notificaciones sube (sin
contestar: 62) y Raúl nunca tiene una mano libre. 23:40, salón cerrado, sillas arriba: Raúl con un solo dedo contesta
"Sí. ¿A qué hora?" a la mesa de 8 y le responden al instante: **"Reservaron en otro lado."**; "Sí." al encargo para
llevar: **"Encargaron en otro lado."** / Fabián: **"¿Y los otros sesenta?"** / **"Felices fiestas."**. Vibra: nota de voz
del Gallego, la parrilla de la esquina: **"Raúl, ¿me prestás carbón para mañana? Se me llenó todo."** / pausa / Raúl
escribe "No." en un segundo / Fabián: **"A ese le contestaste rápido."** (mesa de 8 para el 24: $ 12.000; 3 encargos de
Nochebuena: $ 5.700). Cartel **"Un agente de IA más tarde…"**. Parte 2: el mismo miércoles 12:30, el celular vibra y se
prende verde solo: **"Raúl, te escriben."** / **"Contesta él."**; el chat contesta los horarios de fiestas (lo de la
pizarra vuela al celular), reserva la mesa de 8 y toma el encargo para la noche del 24; panel del jueves 24 (mesas 14 de
14, 38 encargos, 62 chats contestados): **"¿Y los otros sesenta?"** / **"Contestados."**; jueves 24, 13:00, salón lleno, la
mesa de 8 sentada; "Para vos, Raúl": la nota del Gallego: **"Raúl, ¿cómo hacés para contestar a todos?"** / Raúl, con
las dos manos en el asado: **"Le contesto a la noche."**. Cierre: Raúl a cámara, **"Comentá FIESTAS…"**.

- **Producto: agente de IA** (atiende el WhatsApp de la parrilla al instante y a cualquier hora con los horarios de
  fiestas, el menú para llevar y los lugares reales; reserva mesas; toma encargos; le pasa al dueño la conversación
  cuando es para él). Se dice **"agente de IA"**, nunca "bot" ni "chatbot". Se nombra en el cartel ("Un agente de IA más
  tarde…", nunca "Scalerics"), en el encabezado del chat ("Parrilla Raúl · agente de IA"), en la línea chica final y en
  `descripcion.txt`. Sin nombre de app de mensajería en pantalla: chat genérico, sin logo ni colores de ninguna app.
- **Estructura:** parte 1 19,2 s (P1 6,2 + P2 1,6 + P3 5,2 + P4 6,2) + cartel 2,2 s + parte 2 18,2 s + cierre 3,4 s =
  43,0 s. **Parte 2 + cierre = 21,6 s (50,2 %).** Si las tomas alargan la parte 1, se recorta primero P2 (montaje mudo,
  mínimo 1,2 s) y después "Tengo las manos en el asado." pasa a gesto (Raúl levanta las dos manos ocupadas, burbuja muda);
  nunca la pausa antes del "No." ni "A ese le contestaste rápido.". Si la parte 2 queda corta, Q3 se estira (el encargo
  para la noche es lo que más vende).
- **Nadie queda mal parado:** Raúl no contesta porque tiene las dos manos en el fuego, no por dejado; contesta todo, tarde,
  con un dedo y lentes. Los clientes tienen razón (preguntaron y nadie les dijo nada) y se despiden con "¡Felices
  fiestas!". El Gallego es un colega simpático, no un villano: se llenó y pide carbón, y en la parte 2 pregunta el
  secreto. El chiste es contra el celular de la semana de fiestas, no contra nadie.
- Proyecto 3D con `gen.mjs` + `assets/tres.js` + `assets/personajes.js` copiados de `reels/parrilla-para-llevar` (el
  último de la parrilla, mismo set: brasas, brasero, campana, mostrador, pizarra, puerta con campanita, lámparas, mesas,
  `crearTira`, `crearCelular`, tablet). **Sacar** el teléfono de pared, las servilletas, las bandejas MARTÍNEZ, la
  pantalla de pedidos y la fila de la puerta. **Agregar** el adorno de fiestas sobrio (ver "Objetos nuevos").

## Voces
Raúl **Iapetus** · Fabián **Achird** (los de siempre en la serie de la parrilla) · el Gallego **Algieba** (nuevo; dueño de
parrilla uruguayo de ~50, canchero y amistoso, solo por nota de voz: pasarlo por un filtro de nota de audio, highpass
200 Hz + lowpass 5000 Hz y un poco de compresión, para que se entienda que sale del celular; fallback Charon) · cartel
**Rasalgethi**: se reusa `reels/resto-reservas/assets/voice/narrador.wav` ("Un agente de IA más tarde."), no hace falta
toma nueva.

| archivo · texto | quién | ~dur | uso |
|---|---|---|---|
| 01-fabian · "Raúl, te escriben." | Fabián | 1,0 s | P1 y Q1 (el mismo audio) |
| 02-raul · "Tengo las manos en el asado." | Raúl | 1,5 s | P1 (sin darse vuelta, levanta la pinza y la tira) |
| 03-fabian · "Preguntan si abren el veinticuatro." | Fabián | 1,7 s | P1 (leyendo el celular que frenó con un plato) |
| 04-raul · "Les contesto a la noche." | Raúl | 1,3 s | P1 (seco, dando vuelta la tira) |
| 05-raul · "Reservaron en otro lado." | Raúl | 1,3 s | P3 (leyendo, plano, sin chiste en la voz) |
| 06-raul · "Encargaron en otro lado." | Raúl | 1,3 s | P3 (igual, un poco más bajo) |
| 07-fabian · "¿Y los otros sesenta?" | Fabián | 1,1 s | P3 y Q4 (el mismo audio) |
| 08-raul · "Felices fiestas." | Raúl | 0,9 s | P3 (leyendo, resignado: es lo que le escriben todos) |
| 09-gallego · "Raúl, ¿me prestás carbón para mañana? Se me llenó todo." | Gallego | 3,0 s | P4, el remate (nota de voz) |
| 10-fabian · "A ese le contestaste rápido." | Fabián | 1,4 s | P4, remate del remate |
| narrador.wav (reuso) · "Un agente de IA más tarde." | narrador | 2,1 s | cartel |
| 11-raul · "Contesta él." | Raúl | 0,8 s | Q1 (señala el celular con la pinza, media sonrisa) |
| 12-raul · "Contestados." | Raúl | 0,8 s | Q4 (tranquilo, sin mirar) |
| 13-gallego · "Raúl, ¿cómo hacés para contestar a todos?" | Gallego | 2,2 s | Q5 (nota de voz, curioso, medio envidioso) |
| 14-raul · "Le contesto a la noche." | Raúl | 1,3 s | Q5 (callback de 04, ahora con media sonrisa) |
| 15-raul · "Comentá fiestas y te mando cómo funciona para tu parrilla." | Raúl | 3,0 s | cierre |

Ojo con el STT: "veinticuatro" (puede salir "24": aceptarlo), "contesto" (no "contestó"), "Gallego" no se dice, "carbón",
"contestaste", "contestados", "FIESTAS" (generar en minúscula, como la 17 de parrilla-fin-de-ano; acento fuerte en
co-men-TÁ). Si 14-raul sale igual que 04-raul en el tono, regenerar con más sonrisa: es el mismo texto con otro sentido.
NO se reusa 04 en Q5: 04 dice "Les" (a los clientes), 14 dice "Le" (al Gallego).

## Personajes
- **Raúl = `ELENCO.raul`** (camisa navy, delantal crema, pinza). Parte 1: en la parrilla con las DOS manos ocupadas todo
  el tiempo (pinza + tira, cuchillo + tabla, bandeja de chorizos), de 3/4 o de espaldas; P3 sentado en una mesa del salón
  cerrado, el delantal colgado en la silla, lentes de leer en la punta de la nariz (accesorio nuevo, sencillo: dos aros
  navy finos de 6-8 px de trazo), un solo dedo índice sobre el celular. Parte 2: tranquilo, media sonrisa, sigue con las
  dos manos en el asado (el punto es que NO las suelta).
- **Fabián = `ELENCO.fabian`** (chaleco navy). P1 con platos, frena el celular con el borde de un plato antes de que se
  caiga del mostrador; P3 sube sillas a las mesas; Q1 con platos, mira el celular que se prende solo; Q4 con la tablet.
- **El Gallego:** NO aparece en cuerpo: solo su voz y su chat (avatar redondo con la inicial "G" en crema sobre navy,
  nombre "Gallego · Parrilla de la esquina"). Así no se suma un personaje 3D.
- **Extras:** la mesa de 8 de Q5 (familia en ropa de verano, uno con gorro de Papá Noel genérico SIN logo; usar
  `crearComensal` y variantes de Héctor, Jimena, Mariana, Nélida; NO Walter, Susana, Pérez ni Leandro), y el salón lleno
  de fondo.

## Planos, objetos e insertos por beat
| beat | cámara | 3D | capa plana |
|---|---|---|---|
| **P1** 0-6,2 | Plano medio desde el salón, a la altura del mostrador: el celular en primer plano (≥ 25 % del ancho) vibrando y corriéndose hacia el borde; detrás Raúl en la parrilla con el humo, a la izquierda la pizarra; Fabián entra por la derecha con platos. Push-in corto al celular en "Preguntan si abren el veinticuatro." y vuelta a Raúl en "Les contesto a la noche.". Cuadro 0 con todo en escena y la primera notificación ya arriba del celular. | **Celular** (`crearCelular`) boca arriba que vibra (sacudida de alta frecuencia y avance de ~1 cm por vibración, función pura del tiempo) y frena contra el plato de Fabián. **Torre de notificaciones** saliendo del celular: tarjetitas 3D crema apiladas (RoundedBox finas con canvas de texto). Parrilla con **brasas**, **tiras** y **chorizos**. **Pizarra** de tiza: "FIESTAS · 24 y 31: 11 a 15 · PARA LLEVAR hasta las 20". | "PARRILLAS" 130 px + chip "Miércoles 23, 12:30." desde el cuadro 0. Las 4 notificaciones, legibles (≥ 40 px), con pop: "¿Abren el 24?" · "¿Hasta qué hora?" · "¿Hacen para llevar?" · "¿Tienen lugar para 8?". Burbujas de Fabián y Raúl. |
| **P2** 6,2-7,8 | Montaje mudo, el mismo encuadre con saltos de luz (sol de la tarde → luz de lámparas): chips "15:00." · "18:00." · "20:00."; la torre de notificaciones crece hasta salir de cuadro por arriba; Raúl siempre con las dos manos ocupadas (corta, carga una bandeja, raspa la parrilla). | Torre que crece (de 4 a ~20 tarjetas visibles, el resto se sale por arriba). | Rótulo rojo apagado: "Sin contestar: 62". |
| **P3** 7,8-13,0 | Chip "Miércoles 23, 23:40.". General del salón cerrado: sillas arriba de las mesas, una sola lámpara prendida sobre la mesa de Raúl (fondo navy claro, NO negro: compresión). Push-in a Raúl con lentes y un dedo; inserto del celular (≥ 60 %) para cada chat; contraplano de Fabián subiendo una silla. | Celular, lentes, sillas arriba, parrilla con brasas apagándose. | Inserto chat 1: "¿Tienen lugar para 8 el 24? · 12:41" → Raúl: "Sí. ¿A qué hora? · 23:41" → al instante: "Gracias, ya reservamos en otro lado. ¡Felices fiestas! · 23:41". Chat 2: "¿Hacen para llevar para la noche del 24? · 13:05" → "Sí. · 23:42" → "Ya encargamos en otro lado. ¡Felices fiestas! · 23:42". Burbujas de Raúl y Fabián. |
| **P4** 13,0-19,2 | Vibra: primer plano del celular con la nota de voz entrando (onda que se mueve); plano medio de Raúl escuchando; pausa (0,6 s) con la cara seca; inserto: el dedo escribe "No." y "Enviado ✓✓ · 23:43" en un segundo; contraplano de Fabián con la silla en el aire. | Celular, el dedo. | Chat del Gallego: avatar "G", "Gallego · Parrilla de la esquina", nota de voz 0:03 con la transcripción en la burbuja: "Raúl, ¿me prestás carbón para mañana? Se me llenó todo." → "No." (verde). Después del remate, nunca encima, rótulos rojo apagado de a uno: "Mesa de 8 para el 24: se fue · $ 12.000" · "Encargos de Nochebuena: 3 se fueron · $ 5.700". Stinger. |
| **Cartel** 19,2-21,4 | - | - | Time card verde con manchas y burbujas: "Un agente de IA" / "más tarde…" (el de resto-reservas). |
| **Q1** 21,4-23,8 | El encuadre del cuadro 0 (callback visible): el celular vibra, pero NO se corre: la pantalla se prende verde y las notificaciones se convierten en tildes; Fabián con los platos lo mira; Raúl, sin soltar nada, señala con la pinza. | Celular con la pantalla verde que late; la torre NO crece: cada tarjeta que sale se da vuelta y muestra un ✓ verde y baja. | Chip "Miércoles 23, 12:30.". Burbujas. |
| **Q2** 23,8-27,2 | Push-in a la pizarra y travelling hasta el celular: lo escrito con tiza se despega en líneas y vuela a la pantalla. Inserto del chat (≥ 65 %). Sin voz. | Pizarra, líneas de tiza que vuelan (planos con textura de tiza). | Encabezado "Parrilla Raúl · agente de IA". "¿Abren el 24? · 12:31" → "¡Hola! El 24 y el 31 abrimos de 11 a 15. Para llevar, retirás hasta las 20. El 25 y el 1, cerrado. ¿Querés reservar o encargar? · 12:31". Rótulo: "Contesta al instante, con tus horarios de fiestas". |
| **Q3** 27,2-31,4 | Inserto del chat, dos conversaciones seguidas (whoosh de una a otra); corte corto de 0,8 s a Raúl que da vuelta la tira, con las dos manos, tranquilo. Sin voz. | Celular. | Chat 1: "¿Tienen lugar para 8 el 24?" → "Para 8 me queda una mesa a las 12:30. ¿La querés?" → "¡Sí!" → "Listo ✓ Jueves 24 · 12:30 · 8 personas". Chat 2: "¿Hacen para llevar para la noche?" → "Sí: asado $ 800 · vacío $ 850 · chorizo $ 300. ¿Qué te anoto?" → "2 asado y 1 vacío" → "Anotado ✓ Retirás el 24 a las 19:00 · $ 2.450". Rótulo: "Reserva y toma encargos con tu menú y tus lugares". |
| **Q4** 31,4-34,4 | Fabián con la tablet de Raúl junto al mostrador; push-in a la tablet (≥ 70 %). | Tablet (la de resto-reservas / parrilla-para-llevar). | Panel "Jueves 24": "Mesas: 14 de 14 ✓" · "Encargos para la noche: 38 · $ 72.200" · "Chats contestados: 62 ✓" · "Para vos, Raúl: 1". Burbujas: Fabián "¿Y los otros sesenta?" / Raúl "Contestados.". |
| **Q5** 34,4-39,6 | Chip "Jueves 24, 13:00.". General del salón lleno: la mesa de 8 en primer plano con la tira y la provoleta, uno con gorro rojo de fiestas; Raúl en la parrilla con las dos manos ocupadas; el celular en el mostrador muestra la tarjeta "Para vos, Raúl"; plano medio de Raúl escuchando la nota; media sonrisa. | Mesa de 8 con comida, celular, parrilla llena. | Rótulo verde: "Mesa de 8 · $ 12.000 ✓". Tarjeta del agente: "Para vos, Raúl · Gallego · nota de voz" con la transcripción "Raúl, ¿cómo hacés para contestar a todos?". Burbuja de Raúl. |
| **Cierre** 39,6-43,0 | Raúl a cámara, plano medio, la parrilla y la pizarra atrás, la pinza en la mano. | Pinza. | Tarjeta "Comentá" / "FIESTAS" (recuadro verde) / "y te mando cómo funciona para tu parrilla" desde "Comentá" · el último 1,5 s, abajo, chico: "Un agente de IA que contesta por tu parrilla: horarios, reservas y encargos" / "scalerics.com" en verde. |

## Objetos nuevos (específicos, que no se confundan con otra cosa)
- **El celular que vibra y se corre:** boca arriba en el mostrador de madera, la pantalla prendida con la notificación de
  arriba; con cada vibración salta un poco y avanza hacia el borde (ruido con semilla, nunca azar libre). Se frena contra
  el plato de Fabián justo en el borde. ¿Se confunde? No: es el celular del local en diciembre.
- **Torre de notificaciones:** tarjetitas crema con borde redondeado y texto navy (canvas Lexend ≥ 40 px), que salen del
  celular y se apilan hacia arriba, cada una un poco torcida. En la parte 2 las mismas tarjetas se dan vuelta y muestran
  el ✓ verde: el mismo objeto hace otra cosa (8c).
- **Pizarra de fiestas:** la pizarra de tiza de la serie, con "FIESTAS" arriba y "24 y 31: 11 a 15 · PARA LLEVAR hasta
  las 20" en letra de tiza (Caveat, ≥ 56 px en el cuadro). En la parte 2 las líneas se despegan y vuelan al celular.
- **Adorno de fiestas sobrio:** una guirnalda de luces cálidas sobre la campana y una estrella de cartón verde `#5ce611`
  arriba de la pizarra. Nada de Papá Noel 3D ni pinos de colores fuera de la marca. El gorro rojo de la mesa de 8 es el
  único rojo de "fiesta" (rojo apagado, sin logo).
- **Lentes de leer de Raúl** (P3, 23:40): dos aros finos navy en la punta de la nariz. Detalle que vende el "ahora sí,
  con tiempo".
- **Salón cerrado:** sillas patas arriba sobre las mesas (grilla fija), una lámpara colgante prendida, el resto en penumbra
  azul (navy claro `#16243d`, nunca negro liso).
- Se reutiliza sin tocar: set de la parrilla, brasero, campana, mostrador, pizarra, puerta con campanita, lámparas, mesas,
  `crearTira`, `crearCelular`, `crearGlobo`, `crearRotulo`, `crearGuia`, `crearTarjeta`, la tablet, el cartel verde.

## Interfaz: reglas
- Chats genéricos (sin logo, sin el verde de ninguna app de mensajería: fondo crema, burbujas blancas y navy, la del
  agente con borde verde de marca). Textos ≥ 36 px en el cuadro final, horas y montos en mono.
- Rojo apagado `#c7655b` SOLO para el problema ("Sin contestar: 62", "se fue", "$ 12.000", "$ 5.700"); verde `#5ce611`
  para lo resuelto (✓, "Listo", "Anotado", "14 de 14", "62 ✓", FIESTAS).
- Cada rótulo ≥ 1,2 s en pantalla, uno por vez, sin pisar burbujas ni caras.
- **Coherencia de datos:** horarios de Raúl: 24 y 31 de 11 a 15, para llevar retiro hasta las 20, 25 y 1 cerrado. Precios
  de la serie: asado $ 800 · vacío $ 850 · chorizo $ 300 · provoleta $ 450 · cubierto de salón $ 1.500 por persona. Mesa
  de 8 = 8 × $ 1.500 = $ 12.000. Encargo "2 asado y 1 vacío" = $ 2.450. Encargos perdidos en P4: 3 × $ 1.900 (ticket de
  para llevar de la serie) = $ 5.700. Panel Q4: 38 encargos × $ 1.900 = $ 72.200; "Chats contestados: 62 ✓" (los mismos 62
  que en P2 quedaban sin contestar) + "Para vos, Raúl: 1" (el del Gallego). "¿Y los otros sesenta?": de 62 sin
  contestar, Raúl contestó 2 en P3.
- Fechas: 2026, miércoles 23 y jueves 24 de diciembre (verificado con `date`).

## SFX (de `assets/sfx`; techo -31 LUFS por efecto, voz ≥ 6 LU arriba)
- P1: `fuego` y `chisporroteo` de fondo, `salon` bajo, **`vibra`** en cada vibración (es el ritmo de la escena: una por
  notificación), `k-tick-1` por tarjeta que se apila, `k-plastico` cuando el celular choca con el plato, `pop` (título,
  burbujas).
- P2: `whoosh` corto por salto de hora, `vibra` acelerándose en ráfaga, `glitch-1` suave en "Sin contestar: 62".
- P3: ambiente vacío (sin `salon`; reloj de pared o heladera de fondo si hay uno CC0), `click-soft` por toque del dedo,
  `notification` en cada respuesta que llega al instante, `madera-golpe` suave con la silla que sube.
- P4: `vibra` + `notification` (la nota de voz), la voz del Gallego con filtro, silencio en la pausa (la música baja
  0,5 s antes), `click-soft` en el "No." y `ding` seco de enviado, nada encima de "A ese le contestaste rápido.",
  `stinger`.
- Cartel: `whoosh` + `pop` por palabra (los del cartel de resto-reservas).
- Q1: `vibra` una vez y `cero`/`ding` cuando la pantalla se prende verde; `k-tick-2` por tarjeta que se da vuelta.
- Q2: `whoosh` de las líneas de tiza (y `k-page-turn` suave), `notification` en la respuesta.
- Q3: `key-press` por toque, `ding` en "Listo ✓" y en "Anotado ✓", `chisporroteo` en el corte a Raúl.
- Q4: `k-tick-2` por número del panel. Q5: `salon` lleno, `campanita`, `vibra` + `notification` en la tarjeta "Para
  vos". Cierre: `pop` (tarjeta). Música `bgm/pizzicato` (la de la serie), cortada seca en el stinger; más llena en la
  parte 2; si hay un cascabel CC0, un toque en el cartel (anotarlo en fuentes.md).

## Portada (propuesta)
Cuadro del **P1** con fondo limpio y cámara propia: Raúl en la parrilla con las dos manos ocupadas (pinza y tira, humo)
en la mitad de arriba y el celular en primer plano con la torre de notificaciones. `chica` "Miércoles 23, 12:30." ·
`grande` "¿Abren el 24?" (lo que el dueño lee cincuenta veces esa semana, entre signos, 3 palabras) · `sello`
"PARRILLAS". Copiar el `portada.json` de `anotamelo` y cambiar solo `t`, textos y `fondo_limpio`. Alternativa si el P1
queda muy parecido a la portada de parrilla-para-llevar: Raúl a las 23:40 con lentes y el dedo sobre el celular,
`grande` "¿Abren el 24?" igual.

## Riesgos para el constructor
- Que se lean las notificaciones en el cuadro 0: grandes y de a una con pop, no una pila ilegible. La primera ("¿Abren
  el 24?") ya está arriba en el cuadro 0.
- Que se entienda que Raúl NO puede contestar: las dos manos ocupadas en todo P1 y P2 (nunca una mano libre colgando).
- Que se entienda que el Gallego es otra parrilla: el nombre del chat "Gallego · Parrilla de la esquina" grande, y la
  transcripción de la nota en la burbuja (se entiende sin sonido).
- P3 de noche: fondo navy claro con la lámpara, nunca negro con degradé (bandas en Instagram).
- La pausa antes del "No." (0,6 s) y que el "No." salga rápido en pantalla (escrito en 0,3 s, enviado ✓✓ al toque): es
  el contraste que hace el chiste.
- Continuidad: P1 y Q1 el mismo encuadre y la misma luz; en Q1 la torre no crece. P3/P4 con el delantal en la silla;
  Q5 con el salón lleno de mediodía.
- 14-raul ≠ 04-raul: en Q5 Raúl tiene media sonrisa y mira el celular, no la parrilla.
