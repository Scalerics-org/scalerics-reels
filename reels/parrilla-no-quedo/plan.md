# parrilla-no-quedo · plan · PARRILLAS, dolor + solución (3D real), ~51,8 s estimados

**De qué trata.** Sábado 22:10. Una mesa elige de la carta impresa y a todo Fabián contesta "No quedó.". "¿Qué te queda?" / "Dos horas.". Raúl llega y
recomienda el entrecot. Parte 2: la carta está en el celular y lo que se termina desaparece; Raúl vuelve a recomendar el entrecot, mira, y recomienda la tira.

- **Producto:** carta online atada al stock. Qué hace y qué no se promete: `fuentes.md`.
- **Estructura:** parte 1 21,5 + cartel 2,3 + parte 2 24,9 + cierre 3,1 = 51,8 s. Parte 2 + cierre = 28,0 s (**54 %**). 25 tomas (23 líneas, el coro son 3).
- **Si la parte 1 se alarga:** 1) sale la burbuja muda de "¿Provoleta?" (queda el tachón); 2) P6 baja a 2,2 s.
  **Si se alarga la parte 2:** 1) sale el inserto de "Tira de asado · Disponible"; 2) Q4 baja a 2,3 s. Tope: 53 s.
- **No se tocan:** la pausa antes de "Dos horas." (1,0 s, con el reloj a la vista); la de después de "Les recomiendo el entrecot." (0,9 s en P5); la de antes de
  "Les recomiendo la tira." (0,7 s); la de antes de "Ah. Media hora." (0,9 s); Q2 (≥ 3,8 s); el rótulo de plata (≥ 2 s).
- **Base 3D: copia de `reels/parrilla-la-cuenta`** (mesa, sillas, puerta, brasas, los seis personajes en `personajes.js`, `crearReloj`, cartelito con código,
  insertos de celular, `mk.sh`, `gen.mjs`, `partes/*.sh`). **Sacar:** calculadora, ticket, billete, provoletera con tenedores, fila de la puerta, Carolina y Jimena.

## Voces (Gemini TTS; para `partes/lineas.tsv`)
| id | quién | voz | texto | dónde | tono |
|---|---|---|---|---|---|
| 01-walter | Walter | Umbriel | Un entrecot. | P1 y Q1 (mismo audio) | decidido, con hambre; entre-COT |
| 02-fabian | Fabián | Achird | No quedó. | P1 | amable, un dato |
| 03-graciela | Graciela | Gacrux | ¿Vacío? | P1 y Q1 (mismo audio) | sin drama |
| 04-fabian | Fabián | Achird | No quedó. | P1 | más bajito, con pena |
| 05-leandro | Leandro | Puck | ¿Flan? | P3 | última esperanza |
| 06-fabian | Fabián | Achird | No quedó. | P3 | rapidísimo, casi encima |
| 07-walter | Walter | Umbriel | ¿Qué te queda? | P4 y Q5 (mismo audio) | tranquilo, amable, **neutro: sirve para la comida y para el turno** |
| 08-fabian | Fabián | Achird | Dos horas. | P4 (remate) | sincero, agotado, sin chiste |
| 09-walter | Walter | Umbriel | De comer. | P4 | bajito, aclarando |
| 10-fabian | Fabián | Achird | Ah. Un chorizo. | P4 | vuelve en sí; "UN" apenas marcado |
| 11-leandro | Leandro | Puck | ¿Al pan? | P4 | con ilusión |
| 12-fabian | Fabián | Achird | No quedó. | P4 | derrotado, casi un susurro |
| 13-raul | Raúl | Iapetus | Les recomiendo el entrecot. | P5 y Q3 (mismo audio) | orgullo total, de dueño de casa |
| 14-coro | Walter, Graciela, Leandro | Umbriel, Gacrux, Puck | No quedó. | P5 | tres tomas, a coro, con lástima por Raúl |
| 15-narrador | Narrador | Rasalgethi | Una carta al día más tarde. | cartel | caricaturesco |
| 16-fabian | Fabián | Achird | ¡Quedó! | Q1 | sorprendido de su suerte |
| 17-fabian | Fabián | Achird | ¡Quedó! | Q1 | eufórico contenido |
| 18-susana | Susana | Sulafat | Acá no está. | Q3 | amable, mirando el celular |
| 19-raul | Raúl | Iapetus | Les recomiendo la tira. | Q3 (remate) | **el mismo orgullo de la 13**, como si nada |
| 20-fabian | Fabián | Achird | Flan. Quedan dos. | Q5 | profesional |
| 21-walter | Walter | Umbriel | No. A vos. | Q5 | cálido, pausa después de "No." |
| 22-fabian | Fabián | Achird | Ah. Media hora. | Q5 (remate final) | sonriendo, aliviado |
| 23-raul | Raúl | Iapetus | Comentá CARTA y te mando cómo funciona para tu parrilla. | cierre | a cámara, cálido |

Cierre de tono de siempre: "Uruguayo de Montevideo, acento rioplatense, voz de persona común, no de locutor. Natural.".
- **Coro (14):** alinear los tres ataques de "quedó" a ≤ 40 ms. Si suena sucio, queda Walter solo y los otros dos mueven la boca bajo.
- Los "No quedó." de Fabián son **cuatro tomas distintas**, cada vez más chicas: la escalada está ahí. No repetir audio en la parte 1.
- Palabras de una sola (¿Vacío?, ¿Flan?, ¡Quedó!): si el STT no las oye, elegir por la onda y la duración, no volver a medir.

## Plano por plano (~20 planos)
Burbujas ≥ 44 px; chips ≥ 44 px; rótulos ≥ 46 px; textos de celular ≥ 44 px y el dato clave ≥ 80 px, medidos en el cuadro final.

**La mesa 5** (la mesa 8 de la base, acortada): Walter a la izquierda, Graciela en la cabecera, Leandro a la derecha. Fabián de pie en la punta de cámara, de 3/4.

| beat (s) | encuadre y acción | pantalla y capa plana |
|---|---|---|
| **P1** 0-3,8 | Cuadro 0: general medio, los tres con la carta abierta sobre la mesa, Fabián con la libreta. Medio de Fabián en el primer "No quedó."; vuelta a la mesa | "PARRILLAS" ≥ 130 px hasta 1,5 s. Chip "Sábado, 22:10." |
| **P2** 3,8-5,8 | **Inserto cenital de la carta ≥ 70 %.** Dos tachones hechos; la birome (sin mano) cruza Tira y después Provoleta | Burbujas mudas "¿Tira?" y "¿Provoleta?", una por tachón. Renglones ≥ 60 px, tachón rojo apagado |
| **P3** 5,8-7,2 | Plano a dos, Leandro y Fabián | La burbuja de Fabián entra pegada a la de Leandro |
| **P4** 7,2-14,2 | Medio de Walter, la carta cerrada. **Medio de Fabián con el reloj de pared al lado de la cabeza: solo gira los ojos y la cabeza hacia el reloj (1,0 s).** Walter. Fabián. Frontal de los tres mirándose. Push-in a Fabián en el último "No quedó." | "¿Qué te queda?" ≥ 90 px. "Dos horas." ≥ 110 px, recién después de la pausa. El reloj ≥ 260 px de diámetro |
| **P5** 14,2-18,6 | Raúl entra por la izquierda con la pinza, pecho afuera. Plano general quieto en la pausa: los tres miran a Raúl, Fabián cierra los ojos (párpado liso, 0,5 s). El coro de frente. Primer plano de Raúl (0,4 s) | Una sola burbuja grande para el coro, con tres colas |
| **P6** 18,6-21,5 | **El encuadre exacto del cuadro 0**, las tres sillas vacías y la carta tachada en la mesa. Raúl y Fabián de pie mirándola. Fabián a cámara (0,5 s) | Rótulo rojo apagado: "Quisieron pedir: $ 3.330" / "Pidieron: $ 0" (≥ 100 px) |
| **Cartel** 21,5-23,8 | - | Time card verde: "Una carta" / "al día" / "más tarde…" |
| **Q1** 23,8-28,0 | El encuadre del cuadro 0. Cartelito con código en lugar de la carta impresa; Walter con el celular; Fabián con el suyo. Medio de Fabián en los dos "¡Quedó!" | Chip "Otro sábado, 22:10.". Tarjeta junto a Fabián: "Entrecot · quedan 3" / "Vacío · quedan 6" |
| **Q2** 28,0-32,2 | Celular a pantalla llena, sin mano. "quedan 3" → 2 (0,9 s) → chip 22:13, "Mesa 9 · 2 entrecot" (0,8 s) → el renglón se pone gris, se cierra, los otros suben (1,2 s) → quieto (≥ 0,8 s) | Título "Carta · Mesa 5". Renglones: Entrecot $ 950, Tira de asado $ 800, Vacío $ 850, Provoleta $ 450, Flan $ 280. Rótulo verde "Se terminó: desaparece de todas las mesas" |
| **Q3** 32,2-39,2 | La mesa 7 (la misma mesa, otro encuadre): Susana y Pérez. **La entrada de Raúl igual a la de P5.** Susana gira el celular. Inserto del celular de Raúl (0,9 s). Primer plano de Raúl: baja la vista, la sube, sonríe | Chip "22:14.". "Entrecot · se terminó 22:13" (≥ 80 px). "Tira de asado · Disponible ✓" (0,7 s) |
| **Q4** 39,2-42,0 | Celular de Raúl a pantalla llena, push-in suave | Chip "Domingo, 11:00.". Tres renglones con la hora grande; "Compra del viernes: entrecot 24 → 32". Rótulo verde "Qué faltó y a qué hora" |
| **Q5** 42,0-48,7 | La mesa 5, platos vacíos. **El medio de Walter de P4.** Fabián mira el celular. Walter. **El medio de Fabián de P4 con el reloj:** la misma mirada, ahora sonríe | Chip "23:40." (sin día: es el mismo sábado). "Media hora." ≥ 110 px |
| **Cierre** 48,7-51,8 | Raúl a cámara delante de la parrilla, la pinza en la mano; push-in suave | Tarjeta "Comentá" / "CARTA" (recuadro verde) / "y te mando cómo funciona para tu parrilla" · último 1,5 s: "Lo que se termina, desaparece de la carta" / "scalerics.com" |

**Prueba sin sonido:** burbujas de "No quedó." → la carta tachada → "¿Qué te queda?", el reloj, "Dos horas." → Raúl y el coro → $ 0; después "¡Quedó!" → el
renglón que desaparece → Raúl y la tira → el resumen → "A vos." / "Media hora.".

## Objetos 3D
- **Reusar:** set, brasas, mesa y sillas, cartelito con código (de "MESA 8" a "MESA 5"), celulares, platos vacíos, pinza de Raúl, reloj de pared
  (`crearReloj`, colgado detrás de Fabián), Raúl, Fabián, Walter, Graciela sentada (`gracSent`), Leandro, Susana, Pérez.
- **Nuevo:** 1) **la carta impresa**, dos hojas de cartón crema con textura de canvas: "Parrilla Raúl", cinco renglones; estados con 0, 2, 3, 4 y 5 tachones. Apoyada
  en la mesa, nadie la sostiene. 2) **Libreta y birome** de Fabián, fijas a las manos. 3) Las pantallas de Q2, Q3 y Q4.
- **Manos:** nadie agarra ni suelta nada en cuadro. En P6 Raúl **mira** la carta apoyada; si queda pobre, corte a la carta ya en su mano.
- **Continuidad:** carta impresa solo en la parte 1; cartelito y celulares solo en la 2. Reloj en 22:10 (P4) y 23:40 (Q5). La pinza de Raúl, siempre en la misma mano.
- **SwiftShader:** máximo 5 personajes por plano; el resto con `visible = false`.

## Fondo y paleta
`parrilla-la-cuenta` fue pared crema con mantel navy. Acá al revés: **paredes navy claro `#16243d` con zócalo de madera, y mantel crema `#efeee5` con cuadros verde
apagado**. La carta crema se despega del mantel con borde navy y sombra. Rojo apagado `#c7655b` solo en los tachones y el rótulo de P6; verde `#5ce611` en lo resuelto.
Recurso principal: la carta que se tacha y, en la parte 2, el renglón que desaparece.

## Sonido
La música se corta seca en las cuatro pausas; quedan `salon.wav` y `fuego-parejo.wav` muy bajos.
| acción | SFX |
|---|---|
| Ambiente | `salon.wav`, `fuego-parejo.wav`, `chisporroteo.wav` |
| Cada tachón | `birome.wav` |
| Walter cierra la carta | `k-page-turn.wav` |
| El reloj en la pausa | `k-tick-1.wav` y `k-tick-2.wav` alternados, muy bajo, en P4 y Q5 |
| Raúl entra | `paso-0..2.wav`, `k-metal-click.wav` (la pinza) |
| Rótulo de plata / Fabián a cámara | `silla.wav` y `k-tono.wav` / `stinger.wav` |
| "¡Quedó!" | `ding.mp3` bajo |
| El pedido descuenta / el renglón desaparece | `click-soft.mp3` / `whoosh-short.mp3` |
| Celular de Raúl | `bsb-pip.wav` |
| Q4, el número de la compra | `key-press.mp3` |

## Riesgos para construcción
- "Dos horas." sin el reloj en cuadro no se entiende: es lo primero que hay que probar en snapshot.
- La toma 07 sirve dos veces con sentidos distintos: si suena a reproche, el final pierde la calidez.
- La 19 tiene que sonar igual de orgullosa que la 13. Si suena a disculpa, no hay chiste.
- En Q2 no puede quedar un hueco donde estaba el entrecot: los renglones de abajo suben.
- El orden importa: Raúl recomienda el entrecot a las 22:14, después de que el que mira lo vio desaparecer.

## Portada
Cuadro limpio de P4 (`fondo_limpio`, sin burbujas ni logo): Fabián de frente con la libreta, la vista en el reloj, y Walter y Graciela mirándolo; en la mitad de arriba.
`chica` "Sábado, 22:10." · `grande` "¿Qué te queda?" · `sello` "PARRILLAS" · acento y sello `#5ce611` · fondo `#0b1220` · velo "11,18,32".
Sin "Dos horas." ni el coro: queman los remates.
