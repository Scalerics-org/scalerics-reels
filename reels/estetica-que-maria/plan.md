# estetica-que-maria · plan · CENTROS DE ESTÉTICA, dolor + solución (3D real), ~50,8 s estimados

**De qué trata.** Miércoles 15:00. Lorena llama "¿María?" y se paran tres. Las tres llamaron el lunes y a las tres les dijo "ya te tengo", porque en el
cuaderno ya había una "Maria" a esa hora. Vale le pone la mascarilla a la equivocada, dos se van, y el que tenía el turno era el señor de la revista:
Mario. Era una o. Parte 2: cada una reserva sola, con nombre, apellido y tratamiento, y se para una sola persona por vez.

- **Producto:** agenda online. Qué hace y qué no se promete: `fuentes.md`.
- **Estructura:** parte 1 22,8 s + cartel 2,2 s + parte 2 22,4 s + cierre 3,4 s. Parte 2 + cierre = 25,8 s (**51 %**).
- **Si se alarga la parte 1** (cada segundo de más baja la solución del 50 %): 1) sale la 14; 2) sale la 11 y María José solo asiente; 3) P4 baja a 1,8 s.
  **Si se alarga la parte 2:** 1) la confirmación de Q1 baja a 1,2 s; 2) el segundo corte de Q3 a 1,2 s. Tope: 53 s.
- **No se tocan:** Mario visible en el cuadro 0; el inserto del cuaderno de P1 (≥ 1,1 s); la pausa antes de "Pero yo venía a depilarme."; la pausa entre
  "Mario." y "Era una o." (≥ 0,5 s, sin música) y su inserto (≥ 1,2 s); el rótulo de plata (≥ 1,8 s); el gesto del cierre.
- **Regla de oro:** antes de P5 **nadie mira, señala ni nombra a Mario**. Está a la vista y nada más.

## Voces (Gemini TTS; tonos en `partes/lineas.tsv`)
| id | voz | texto | dónde |
|---|---|---|---|
| 01-lorena | Kore | ¿María? | P1 |
| 02-mariajose | Zephyr | ¡Yo! | P1 |
| 03-marianoel | Pulcherrima | ¡Yo! | P1 |
| 04-mariacarmen | Vindemiatrix | ¡Yo! | P1 |
| 05-lorena | Kore | ¿Qué María? | P1 |
| 06-mariajose | Zephyr | María José. | P1 |
| 07-marianoel | Pulcherrima | María Noel. | P1 |
| 08-mariacarmen | Vindemiatrix | María del Carmen. | P1 |
| 09-lorena | Kore | Acá dice María. | P1 |
| 10-marianoel | Pulcherrima | Llamé el lunes. Me dijiste: ya te tengo. | P2 |
| 11-mariajose | Zephyr | A mí también. | P2 |
| 12-lorena | Kore | Claro. María ya estaba. | P2 |
| 13-mariacarmen | Vindemiatrix | Divina. Pero yo venía a depilarme. | P3 (remate) |
| 14-mariajose | Zephyr | La mascarilla era mía. | P3 |
| 15-mario | Algieba | Perdón. Yo tenía a las tres. Mario. | P5 (remate) |
| 16-lorena | Kore | Era una o. | P5 (remate) |
| 18-marianoel | Pulcherrima | Las tres ya está. Las cuatro, entonces. | Q1 |
| 19-lorena | Kore | ¿Mario? | Q2 |
| 20-mario | Algieba | Con o. | Q2 |
| 21-lorena | Kore | Con o. Limpieza facial, una hora. | Q2 |
| 22-lorena | Kore | ¿María Noel? | Q3 |
| 23-lorena | Kore | ¿María José? | Q3 |
| 24-lorena | Kore | ¿Y la depilación? | Q4 |
| 25-mariacarmen | Vindemiatrix | También. La mascarilla la agregué yo. | Q4 (remate) |
| 26-lorena | Kore | Comentá MARÍA y te mando cómo funciona para tu centro. | cierre |
| 17-narrador | Rasalgethi | Una agenda online más tarde. | cartel: REUSAR `reels/estetica-turnos/assets/voice/narrador.wav` (2,09 s) |

25 líneas nuevas, casi todas de una a tres palabras.
- **Los tres "¡Yo!"** van encimados, con 0,12 s entre uno y otro: una sola burbuja por mujer, las tres a la vez (única excepción a "una burbuja por vez").
- "¡Yo!", "¿Mario?" y "Con o." son muy cortas y el STT puede fallar: se miden una vez y se elige por duración y por onda, sin regenerar por el "oyó:".
- **"Mario" con la o clara y "María" con la a clara**: si no se distinguen, no hay remate.

## Línea de tiempo estimada
| s | qué |
|---|---|
| 0,15-0,75 / 1,0-1,7 / 2,0-2,8 | 01 · 02+03+04 · pausa · 05 |
| 2,95-3,65 / 3,75-4,45 / 4,55-5,5 / 5,7-6,9 | 06 · 07 · 08 · inserto con 09 encima |
| 7,1-9,3 / 9,4-10,1 / 10,5-11,9 | 10 · 11 · pausa · 12 |
| 12,4-14,8 / 15,0-16,2 / 16,3-18,4 | puerta y pausa · 13 · 14 · P4 sin voz |
| 18,9-21,2 / 21,7-22,5 / 22,8-25,0 | 15 · pausa · 16 sobre el inserto · cartel |
| 25,4-27,6 / 27,6-31,0 | 18 · celular (nombre 1,8 · confirmación 1,6) |
| 31,2-31,8 / 32,8-33,4 / 33,6-36,0 | 19 · Mario mira a los lados · 20 · 21; tablet 34,2-36,9 |
| 37,1-37,8 / 38,8-39,5 | 22 · 23 |
| 41,2-42,2 / 42,4-44,5 / 44,6-47,4 | puerta y pausa · 24 · 25 · inserto · alivio |
| 47,5-50,6 | 26 y tarjeta |

## Plano por plano
Burbujas ≥ 48 px, chips ≥ 44, rótulos ≥ 46, interfaz ≥ 44 y el dato clave ≥ 90 px, medidos en el cuadro final.

| beat (s) | encuadre y acción | pantalla y capa plana |
|---|---|---|
| **P1** 0-6,9 | **Plano base:** el banco en diagonal contra la pared derecha. Cerca, María del Carmen; después María José y María Noel; en la punta, Mario con la revista a la altura de la nariz (se le ven los ojos). Lorena a la izquierda, 3/4, cuaderno abierto. Al "¡Yo!" se paran en 0,25 s con rebote; Mario se levanta un tercio y se sienta. En 06-08, tres primeros planos cortos o un paneo rápido. Inserto del cuaderno ≥ 85 % del ancho | "CENTROS DE ESTÉTICA" ≥ 130 px hasta 1,5 s, en dos líneas, sin tapar caras de pie. Chip "Miércoles, 15:00.". Cuaderno: "14:00" tachado, **"15:00 Maria"** ≥ 150 px, "16:00" vacío |
| **P2** 6,9-11,9 | Plano a tres: Lorena, María Noel y María José; María del Carmen en el borde. Mano de María Noel en forma de teléfono. Primer plano de Lorena en la 12; detrás, desenfocado pero legible, Mario alza un dedo. Vale cruza y se lleva a María del Carmen | Solo burbujas. "ya te tengo" en verde dentro de la burbuja |
| **P3** 11,9-16,3 | Frente a la puerta del gabinete, cerrada 0,3 s. Se abre: María del Carmen de frente, plano medio, mascarilla; Vale medio cuerpo detrás. Contraplano: María José, el dedo hacia la mascarilla | Chip "15:20.". Sin rótulo: no pisar el remate |
| **P4** 16,3-18,4 | La puerta de vidrio desde adentro: salen las dos, de espaldas, la hoja se cierra, la campanita queda sonando | Chip "15:40.". Rótulo rojo apagado en dos tiempos: "Se fueron 2" / "$ 3.200" (≥ 110 px) |
| **P5** 18,4-22,8 | El banco de frente, simétrico: Lorena se sienta, la revista al lado. Baja despacio y aparece Mario entero. En la pausa, ella mira a Mario y al cuaderno. **Inserto: push-in desde "15:00 Maria" hasta la última letra ≥ 50 % del ancho; el círculo de birome se cierra.** Vuelta de 0,3 s con Vale asintiendo atrás | El inserto es la MISMA textura de P1, sin cambiar un trazo. Burbuja de la 16 abajo, sin tapar la letra |
| **Cartel** 22,8-25,0 | - | Time card verde: "Una agenda online" / "más tarde…" |
| **Q1** 25,0-31,0 | Living (`LIV`), María Noel en el sillón, 0,8 s. Celular a pantalla llena, sin mano, pulso verde para los toques | Chip "Lunes, 21:10.". Horas → campo con "Falta el apellido" (0,7 s) → "María Noel Techera ✓" · "Depilación de piernas · 45 min ✓" → [Reservar] → chat con "Reserva confirmada ✓". Rótulo verde "Reserva sola y le llega la confirmación" |
| **Q2** 31,0-36,9 | **El plano base exacto**, banco vacío salvo Mario en la misma punta. Mira a los dos lados (0,8 s). Se para derecho. Inserto de la tablet 2,7 s | Chip "Miércoles, 15:00.". Tablet con los cuatro turnos; entran de a uno. Rótulo verde "Quién, para qué y cuánto dura" |
| **Q3** 36,9-40,3 | Dos cortes secos sobre el plano base: una sola mujer en el banco cada vez, se para una sola | Chips "16:00." y "17:00.". Rótulo verde "Una María por vez" |
| **Q4** 40,3-47,4 | **El encuadre exacto de P3.** Contraplano de Lorena congelada. Vuelta a María del Carmen en la 25. Inserto del celular 1,5 s. Lorena suelta el aire; Vale levanta el pincel | Chip "19:20.". Celular: "Depilación de piernas · $ 1.400 ✓" · "¿Agregás algo?" · "Mascarilla · $ 600 ✓". Rótulo verde "Se fueron: 0" |
| **Cierre** 47,4-50,8 | Lorena a cámara, plano medio; el banco atrás, en foco, a los dos lados de su cabeza. En "MARÍA" las tres se paran y Mario a medias; Lorena mira de reojo y vuelve a cámara | "Comentá" / "MARÍA" (recuadro verde) / "y te mando cómo funciona para tu centro" · último 1,5 s: "Cada turno, con nombre completo" / "scalerics.com" |

**Prueba sin sonido:** "¿María?" y se paran tres → "15:00 Maria" → la mascarilla y "yo venía a depilarme" → se van dos, $ 3.200 → "Mario." y la letra en
un círculo; después "Falta el apellido" → "¿Mario?" y se para uno → la mascarilla agregada → "MARÍA" y se paran atrás.

## El cuaderno: el objeto que sostiene el reel
- Una sola textura (Caveat o parecida, birome navy sobre renglones). Dice "15:00  Maria", **sin tilde**, porque es "Mario" escrito apurado.
- La última letra se dibuja a mano, no con la tipografía: **una o cerrada con una colita que baja hasta el renglón**. De lejos se lee a; de cerca, o. Las
  otras a de la página (la de "Mar") tienen que ser claramente distintas: panza y palito recto.
- Prueba obligatoria antes de seguir: exportar el lienzo solo, a los dos tamaños, y mirarlo. En P1 se tiene que leer "Maria"; en P5, "Mario". Si en P5 no alcanza,
  el círculo se cierra repasando la o en verde; no se cambia la letra.

## Personajes (6; máximo 5 en cuadro)
- **Lorena** y **Vale** (muda): `ELENCO.lorena` y `ELENCO.vale`, como en `estetica-gift-card`.
- **María José** (`ELENCO.mariaJose`, 28): rubia con media cola, remera crema, pantalón navy. Base `jimena`.
- **María Noel** (`ELENCO.mariaNoel`, 45): piel morena, rulos negros, blusa celeste pálida, aros crema. Base `vero`.
- **María del Carmen** (`ELENCO.mariaCarmen`, 66): canosa con rodete atrás, lentes finos, blusa verde apagada. Base `patricia`. Se saca los lentes con la mascarilla.
- **Mario** (`ELENCO.mario`, 55): `costados`, castaño canoso, lentes navy, camisa crema de manga corta. Base `daniel`, **sin bigote** para que no parezca Rubén.
- Nadie se desviste: ropa de calle, y con la mascarilla, vincha y toalla en los hombros sobre la ropa.

## Sets y objetos 3D
**Base: copia de `reels/estetica-gift-card`** (gabinete, puerta con hoja, recepción, puerta de vidrio con campanita, tablet, `LIV`, cartel, tarjeta, burbujas,
scripts). No copiar `partes/`, `assets/voice`, `assets/audio`, `renders`, revisiones ni portada. **Sacar:** guirnalda, arbolito, papelitos, block, códigos,
Walter, Graciela y la fila.
- **El banco:** el largo de la sala de espera de `vete-control/assets/tres.js` (l. 477: tabla crema, respaldo navy, 2,8 m), en el lugar del sillón de la
  recepción; correr el mostrador para que entre el plano base. Sentarse: `sentado: 1` y `ySentado()` de `gym-el-lunes-arranco/assets/tres.js` (l. 896).
- **Cuaderno en las manos de Lorena:** `estetica-sesiones/assets/tres.js` (`CUADERNO` y sus poses, l. 1203).
- **Nuevo:** la mascarilla (casquete verde apagado `#8fb87a` apenas mayor que la cara, con huecos amplios en ojos y boca, borde irregular; más claro que el
  verde de marca); la vincha (de `estetica-lo-de-siempre`); la revista (tapa navy con una flor, sin título ni caras); las pantallas de Q1, Q2 y Q4.
- **Manos:** la revista y el cuaderno van fijos a las manos. Vale se lleva a María del Carmen caminando al lado, sin agarrarla.

## Fondo y paleta
Paredes crema de la serie, con el panel navy claro `#16243d` detrás del banco para que las tres siluetas se recorten. Luz de siesta de enero. Verde `#5ce611` en
lo resuelto; rojo apagado solo en el rótulo de P4 y en "Falta el apellido". Recurso principal: el grupo que se para.

## Sonido (todo en `estetica-gift-card/assets/sfx`)
| acción | SFX |
|---|---|
| Ambiente de la sala | `calle.wav` muy bajo |
| Se paran las tres (P1 y cierre) | `k-cloth_1.wav` + `cruje.wav`; en el cierre, bajo la voz |
| Una sola se para (Q2, Q3) | `k-cloth_2.wav` solo |
| Inserto del cuaderno / círculo de birome | `k-page-turn.wav` / `birome.wav` |
| Puerta del gabinete (P3 y Q4, igual) | `puerta-abre.wav` |
| Puerta de vidrio | `campanita.wav` |
| Rótulo de plata, dos tiempos | `pop.mp3` × 2 |
| Lorena se sienta / baja la revista | `k-cloth_1.wav` / `papel.wav` |
| Después de "Era una o." | `stinger.wav` |
| Toques / "Falta el apellido" / reserva | `click-soft.mp3` / `k-dos-tonos.wav` bajo / `cero.mp3` |
| WhatsApp / renglones de la tablet | `notification.mp3` / `k-tick-1.wav` |
| Cortes de Q3 | `whoosh-short.mp3` |
Música cortada seca en la pausa de P5 y en la de Q4.

## Portada
`fondo_limpio` de P1 (~1,2 s, sin gancho, burbujas ni logo): las tres de pie con la boca en "¡Yo!" y Lorena con el cuaderno, en la mitad de arriba; Mario asoma
entre dos de ellas, atrás. `chica` "Miércoles, 15:00." · `grande` **"¿Qué María?"** · `sello` "ESTÉTICA" · acento y sello `#5ce611` · fondo `#0b1220` · velo
"11,18,32". Copiar el `portada.json` de `estetica-gift-card`. No usar la mascarilla ni la letra: queman los remates.

## Riesgos para construcción
- **La letra** (ver arriba): es lo primero que hay que probar.
- **Cinco personas en vertical:** si no entran, Lorena queda de espaldas en primer plano, a la izquierda. Mario no se saca nunca del cuadro 0.
- Las tres tienen que distinguirse de un vistazo por pelo y ropa: vuelven solas en Q3 y juntas en el cierre.
- Pasar de sentado a parado en 0,25 s: que las piernas no atraviesen el banco. Encuadre desde la rodilla.
- La mascarilla: que no tape la boca al hablar ni atraviese la nariz, y que se lea como crema, no como un color de piel.
- El cierre: las cabezas de atrás no pueden pegarse a la de Lorena ni quedar detrás de la tarjeta.
