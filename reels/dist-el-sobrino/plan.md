# dist-el-sobrino · plan · DISTRIBUIDORAS, dolor + solución (3D real), ~50,2 s estimados

**De qué trata.** Lunes 9:00. La planilla con macros que mueve toda la distribuidora muestra "ERROR 7: Llamar a Rafa". Rafa es el
sobrino que la armó en 2018; vive en Barcelona y hoy cumple 27. Cree que lo llaman por eso. Pregunta por la celda amarilla, y tampoco se
acuerda de qué hace. A las 16:20 hay 26 pedidos sin facturar y el error ya es el 8. Parte 2: el mismo lunes con un sistema que todos usan a
la vez y que explica en pantalla qué hace cada regla. A Rafa lo llaman igual: para saludarlo. No reconoce la voz.

- **Producto:** sistema de gestión a medida. Qué hace y qué no se promete: `fuentes.md`.
- **Estructura:** parte 1 21,2 s + cartel 2,1 s + parte 2 23,7 s + cierre 3,2 s = 50,2 s. Parte 2 + cierre = 26,9 s (**54 %**).
- **Si se alarga la parte 1:** 1) "Nadie la toca. ¿Qué hace?" queda en "¿Qué hace?"; 2) el depósito de P3 baja a 1,4 s. **Si se alarga la
  parte 2:** 1) Q2 baja a 2,4 s; 2) el inserto de la regla a 1,8 s. Tope 52 s, y la solución nunca por debajo del 50 %.
- **No se tocan:** la pausa antes de "No me acuerdo." (≥ 0,8 s, sin música); el cambio de 7 a 8 (≥ 0,8 s a la vista); la pausa antes de
  "Avanzamos." (≥ 0,4 s); la pausa antes de "¿Quién habla?" (≥ 0,9 s, sin música).
- **Nadie queda mal:** Rafa hizo algo que aguantó ocho años, atiende en su cumpleaños y pregunta lo correcto; Rubén se olvida de un cumpleaños
  y lo arregla; Nico hace lo que haría cualquiera, reiniciar. El sarcasmo va contra la planilla.
- **Manos:** nadie agarra nada, salvo el mate de Rubén, que ya está resuelto. Los celulares van en atril o sobre la mesa, y el toque es de cursor.

## Números del caso (idénticos en todas partes)
- **26 pedidos × $ 30.000 de promedio = $ 780.000** frenados (parte 1) y facturados (parte 2). Son ventas demoradas, no perdidas.
- **3 le compraron a otro: $ 90.000** (3 × $ 30.000). Es lo que se perdió ese lunes, y sale de los 26.
- **Súper Héctor, pedido 0418:** fideos 12 × 1.200 = 14.400 + arroz 12 × 1.150 = 13.800 + aceite 10 × 1.350 = 13.500 = **$ 41.700**.
- **Flete sin cargo desde $ 30.000**: el 0418 ($ 41.700) lo pasa; el promedio de $ 30.000 también queda adentro. Ninguna otra pantalla nombra un flete.
- De 9:00 a 16:20 son 7 h 20 parados (no se dice). 2018 → 2026: ocho años; Rafa tenía 19.
- Pedidos 0401 a 0426 = 26. Por eso el último de Nico es el 0426.

## Voces (Gemini TTS; para `partes/lineas.tsv`)
| id | quién | voz | texto | dónde | tono |
|---|---|---|---|---|---|
| 01-nico | Nico | Fenrir | Jefe, la planilla dice: llamar a Rafa. | P1 | lee textual, sin entender |
| 02-ruben | Rubén | Algenib | ¿Eso es un error? | P1 | grave, cansado, duda de verdad |
| 03-nico | Nico | Fenrir | El siete. | P1 | informando, como si fuera normal |
| 04-rafa | Rafa | Puck | ¡Tío! ¡Te acordaste! | P2, filtro de teléfono | emocionado, contento de verdad |
| 05-ruben | Rubén | Algenib | Sí. Error siete. | P2 | "Sí" con culpa, pausa, y al grano |
| 06-rafa | Rafa | Puck | ¿Tocaron la celda amarilla? | P2, filtro | serio de golpe, como un médico |
| 07-ruben | Rubén | Algenib | Nadie la toca. ¿Qué hace? | P2 | firme; la pregunta, con curiosidad |
| 08-rafa | Rafa | Puck | No me acuerdo. | P2, filtro (remate) | sincero, bajito, recién se da cuenta |
| 09-rafa | Rafa | Puck | Pero no la toquen. | P2, filtro (remate) | gravísimo |
| 10-nico | Nico | Fenrir | La reinicié. Error ocho. | P3 | pausa en el punto; un poco esperanzado |
| 11-ruben | Rubén | Algenib | Avanzamos. | P3 (remate del remate) | seco, conforme |
| 12-narrador | Narrador | Rasalgethi | Un sistema más tarde. | cartel | REUSAR `reels/ya-lo-cargo/assets/voice/narrador.wav` |
| 13-nico | Nico | Fenrir | Jefe, ¿facturo lo de Héctor? | Q1 | de rutina |
| 14-ruben | Rubén | Algenib | ¿Se puede tocar? | Q1 | desconfiado, bajito |
| 15-nico | Nico | Fenrir | Todo. | Q1 | tranquilo |
| 16-ruben | Rubén | Algenib | No explotó. | Q1 | sorprendido, grave |
| 17-nico | Nico | Fenrir | ¿Y esto qué hace? | Q3 | curioso, con algo de desconfianza |
| 18-ruben | Rubén | Algenib | Lo dice ahí. | Q3, en off sobre el inserto | orgulloso, corto |
| 19-nico | Nico | Fenrir | ¿Y a quién llamamos? | Q3 | inocente |
| 19b-ruben | Rubén | Algenib | A nadie. | Q3 | satisfecho, seco |
| 20-ruben | Rubén | Algenib | Uh. Rafa. | Q3 | se acuerda, culpa |
| 21-rafa | Rafa | Puck | Tío. ¿Qué error es? | Q4, filtro | resignado, cariñoso |
| 22-ruben | Rubén | Algenib | Ninguno. Feliz cumpleaños. | Q4 | cálido, un poco incómodo |
| 23-rafa | Rafa | Puck | ¿Quién habla? | Q4, filtro (remate final) | desconfiado de verdad, sin actuar el chiste |
| 24-ruben | Rubén | Algenib | Comentá Rafa y te mando cómo funciona para tu distribuidora. | cierre | a cámara, cálido; "Rafa" con aire antes y después |

24 líneas nuevas. Cierre de tono de siempre: "Uruguayo de Montevideo, acento rioplatense, voz de persona común, no de locutor. Natural.".
- **Rafa conserva el acento uruguayo**: nada de "tío" a la española. Es "tío" de sobrino.
- Puck ya es Maxi en los talleres y Leandro en las parrillas, nunca en la distribuidora; acá va más adulto (27 años) y con filtro.
- "Uh. Rafa.", "Todo." y "Avanzamos." son cortas: puede fallar el STT. Se miden una vez y se elige por duración.

## Línea de tiempo estimada
| s | qué |
|---|---|
| 0,1-2,5 / 2,7-3,8 / 4,0-4,7 | 01 · 02 · 03 |
| 5,0-5,7 / 5,7-7,2 / 7,6-9,0 | tono · 04 · pausa · 05 |
| 9,2-10,6 / 10,8-12,4 / 13,2-14,2 / 14,5-15,6 | 06 · 07 · pausa · 08 · 09 |
| 16,0-17,8 / 17,8-19,5 / 19,9-20,7 / 21,2 | depósito · 10 · pausa · 11 · aire |
| 21,2-23,3 | cartel (12) |
| 23,5-25,1 / 25,3-26,3 / 26,4-26,9 / 26,9-29,3 / 29,5-30,4 | 13 · 14 · 15 · factura · 16 |
| 30,7-33,7 | panel |
| 33,8-34,8 / 34,9-37,1 / 37,2-37,9 / 38,3-39,2 / 39,3-40,3 | 17 · la regla con 18 encima · 19 · 19b · pausa · calendario · 20 |
| 40,6-41,0 / 41,0-42,4 / 42,7-44,6 / 45,5-46,4 / 47,0 | tono · 21 · 22 · pausa · 23 · aire |
| 47,0-50,2 | 24 y tarjeta |

## Plano por plano (17 planos)
Burbujas ≥ 48 px, chips ≥ 44, rótulos ≥ 46, interfaz ≥ 42 y el dato clave ≥ 90 px, medidos en el cuadro final. Una burbuja por vez.

| beat (s) | encuadre y acción | pantalla y capa plana |
|---|---|---|
| **P1** 0-5,0 | **1)** Cuadro 0, pantalla partida. Arriba (y 0-960), el monitor de frente, ≥ 85 % del ancho. Abajo, Rubén sentado a la izquierda (mate) y Nico de pie a la derecha, de 3/4 a cámara, con la mirada apenas al costado. Push-in lento de las dos mitades; en 03 empuja solo la de abajo | "DISTRIBUIDORAS" ≥ 130 px sobre la costura hasta 1,5 s, sin tapar "ERROR 7" ni las caras. Chip "Lunes, 9:00.". Cartel de error: "ERROR 7" ≥ 150 px, "Llamar a Rafa" ≥ 90 px, [Aceptar] |
| **P2** 5,0-16,0 | **2)** La mitad de arriba barre a Rafa: medio de frente, gorro, torta delante con la vela "27", celular acostado al lado; la de abajo no cambia. **3)** En 05, push-in a Rubén; Nico gira la cara. **4)** Inserto del monitor sobre la segunda mitad de 06 (1,0 s). **5)** Partida otra vez en 07; Nico, manos arriba. **6)** Rafa a pantalla completa desde la pausa: ojos al techo, 08; push-in y mirada a cámara, 09 | Chip "Barcelona, 13:00.". Rótulo "Rafa armó la planilla en 2018" (1,4 s, después de 04). Inserto: grilla gris con textos ilegibles a propósito y la celda amarilla con "NO TOCAR" ≥ 110 px. En la pausa, nada |
| **P3** 16,0-21,2 | **7)** Depósito: tres pallets armados ≥ 70 % del ancho, quietos, travelling corto. **8)** Partida como el cuadro 0: arriba parpadea y cambia el número; Nico habla. **9)** Primer plano de Rubén: mira, sorbo, asiente, 11 | Chip "16:20.". Cartel crema "SIN FACTURAR" en el pallet del medio. Rótulo rojo apagado en dos tiempos. "ERROR 8" del mismo tamaño y en el mismo lugar que el 7 |
| **Cartel** 21,2-23,3 | - | Time card verde: "Un sistema" / "más tarde…" |
| **Q1** 23,3-30,7 | **10)** El encuadre del cuadro 0; Rubén se tira para atrás en la silla en 14. **11)** Inserto de la factura (2,4 s): el cursor frena antes del botón, tiembla apenas y toca. **12)** Primer plano de Rubén, cara de costado y un ojo cerrado; lo abre, 16 | Chip "Lunes, 9:00.". Factura con tres renglones y "Total $ 41.700"; botón [Facturar] amarillo apagado → verde "Facturado ✓" |
| **Q2** 30,7-33,7 | **13)** Monitor ≥ 75 %, push-in; los renglones entran de a uno mientras corre el contador | "Lunes · 26 pedidos" · tres renglones con avatar e inicial · contador 0 → 26 · "$ 780.000 facturados ✓". Rótulo verde "Todos adentro, a la vez" |
| **Q3** 33,7-40,6 | **14)** Plano a dos, 17. **15)** Inserto de la regla (2,2 s), 18 en off con burbuja. Vuelta al plano a dos, 19 y 19b; pausa de 0,4 s, Rubén congela el mate. **16)** Inserto del calendario (0,9 s). Primer plano de Rubén, 20 | el campo "Flete" resaltado con el amarillo de la celda y su explicación abierta: "Flete sin cargo" · "Desde $ 30.000" · "Pedido 0418: $ 41.700 ✓" · "Lo cambió Rubén, hoy 8:40". Rótulo verde "Cada regla, explicada". Calendario: "LUNES", el día en un círculo verde, "CUMPLE RAFA" |
| **Q4** 40,6-47,0 | **17)** La partida de P2, fija hasta la pausa. En la pausa, Rafa a pantalla completa: baja los ojos al celular, mira a cámara, los baja de nuevo; 23. Contraplano de 0,6 s: Rubén y Nico se miran | Celular de Rafa: "Tío Rubén" ≥ 60 px, legible en la pausa. En la pausa no hay burbuja ni rótulo |
| **Cierre** 47,0-50,2 | Rubén a cámara, plano medio, la cara entera arriba de la tarjeta; monitor con el sistema atrás; push-in suave | "Comentá" / "RAFA" (recuadro verde) / "y te mando cómo funciona para tu distribuidora" · último 1,5 s: "Un sistema que entienden todos" / "scalerics.com" |

## Callbacks
- La pantalla partida: arriba el error → Rafa → el sistema → Rafa. La mitad de abajo casi no cambia.
- El amarillo: la celda que nadie toca → el botón [Facturar], que se toca → el campo "Flete", que dice qué hace. Es lo único amarillo del reel.
- "¿Qué hace?" / "No me acuerdo." → "¿Y esto qué hace?" / "Lo dice ahí." · "Llamar a Rafa" → "¿Y a quién llamamos?" / "A nadie."
- "Error siete" / "Error ocho" → "¿Qué error es?" / "Ninguno."
- "¡Te acordaste!" (no) → "Feliz cumpleaños." (sí) → "¿Quién habla?"
- "Llamar a Rafa" en el cartel → "RAFA" en la tarjeta.

## Personajes (3)
- **Rubén** (`ELENCO.ruben`, NO `almacenero`) y **Nico** (`ELENCO.empleado`), como en `dist-un-paquete`.
- **Rafa** (nuevo, `ELENCO.rafa`, 27): partir de `leo` en proporciones; piel como la de Rubén, pelo castaño oscuro texturado, barba corta,
  lentes de marco navy, buzo crema. Gorro de cumpleaños: cono navy con lunares verdes y pompón crema, apoyado en el pelo sin atravesarlo,
  apenas torcido. Que no se confunda con Leo ni con Javi: por eso los lentes y la barba.
- Darío aparece solo como avatar en el panel.

## Sets y objetos 3D
**Base: copia de `reels/dist-un-paquete`** (oficina a nivel del depósito, pantalla partida con costura, celular en atril, monitor vertical,
filtro de altavoz, cartel, tarjeta, burbujas, scripts de armado y revisión). No copiar `partes/*.txt`, `assets/voice`, `assets/audio`,
`renders`, revisiones ni portada.
- **Se sacan:** Chela, Héctor, la vereda del súper, la persiana, el fardo y los paquetes de fideos.
- **Se traen:** el calendario de pared (`dist-devoluciones/assets/tres.js`, `calendario`, l. 243); la torta (`dist-cartera/assets/tres.js`,
  l. 216, sin el cartel de Leo, achicada); las cajas y los pallets ya están en la base.
- **Nuevo:**
  - **Casa de Rafa:** una mesa de madera clara, pared navy clara y una ventana con sol. Sin monumentos ni banderas: lo ubica el chip.
  - **Vela "27"** (TextGeometry verde) con llama de material emisivo. **Gorro.** **Cartel "SIN FACTURAR"** en el pallet.
  - **Pantallas del monitor (lienzo):** error 7 / error 8 / la planilla / factura / panel / la regla del flete.
- **Continuidad:** en P1 y Q1, mismos lugares, poses de arranque y luz. El calendario está en la pared desde P1 con el círculo puesto: el que
  vuelve a mirar el reel lo descubre. Rafa, la torta y la vela prendida son iguales en P2 y Q4.
- **La planilla es genérica:** grilla gris, sin barra verde, íconos ni tipografía de una marca. No se nombra ningún programa.

## Fondo y paleta
Oficina navy claro `#16243d`, luz de mañana; en P3, luz de tarde. La casa de Rafa, más cálida, con crema. Verde `#5ce611` solo en lo resuelto,
en el gorro y en la vela; rojo apagado `#c7655b` en el cartel de error y el rótulo de P3. **Excepción pedida por el chiste:** un amarillo apagado
`#d9b84a`, solo en la celda, en [Facturar] antes del toque y en el campo "Flete". Para "Hechos": fondo navy claro, pantalla partida con monitor.

## Sonido
| acción | SFX |
|---|---|
| Ambiente oficina / casa de Rafa | `zumbido-largo.wav` muy bajo / `calle-tramo.wav` muy bajo |
| Cartel de error, cuadro 0 | `glitch-1.mp3` (no `error.mp3`: arranca con un tramo mudo) |
| Llamada (P2 y Q4) | `k-tono.wav` |
| Barrido de la mitad de arriba | `whoosh-short.mp3` |
| Celda amarilla | `ping.mp3` bajo |
| Pausas de 08 y 23 | música cortada seca; en 23 queda solo el ambiente |
| Depósito / rótulo rojo, dos tiempos | `whoosh.mp3` / `pop.mp3` × 2 |
| Reinicio y error 8 | `click-soft.mp3` + `glitch-1.mp3` |
| Mate / después de "Avanzamos." | `sorbo.wav` / `stinger.wav` |
| Toque de [Facturar] / ✓ | `click-soft.mp3` / `cero.mp3` |
| Contador y renglones del panel | `k-tick-1.wav` / `notification.mp3` al llegar a 26 |
| La regla / calendario | `pop.mp3` / `k-page-turn.wav` |

Todos ya están en el repo: casi todos en `dist-un-paquete/assets/sfx`; `k-page-turn.wav` y el resto, en `dist-devoluciones/assets/sfx`.

## Portada
`fondo_limpio` recompuesto de P2: Rafa con el gorro y la torta, arriba; Rubén serio, abajo a la izquierda, los dos en la mitad de arriba. Sin
monitor: la regla pide personajes, no pantallas. `chica` "La planilla no abre." · `grande` **"¡Llamen a Rafa!"** · `sello` "DISTRIBUIDORAS" ·
acento y sello `#5ce611` · fondo `#0b1220` · velo "11,18,32". Copiar el `portada.json` de `dist-un-paquete`.

## Riesgos para construcción
- **Que se entienda que es el cumpleaños** en 0,5 s y sin sonido: gorro, torta y vela a la vista antes de que hable.
- **El 7 y el 8 tienen que ser lo más grande de la pantalla**: si el cambio no se nota, se pierde el remate del remate.
- El gorro atravesando el pelo o la frente, y la llama tapando la boca de Rafa: torta a un costado, por debajo del mentón.
- La mitad de abajo queda igual muchos segundos: tiene que haber parpadeo, miradas y push-in para que no parezca congelada.
- "¿Quién habla?" con el nombre "Tío Rubén" legible: si no se lee en la pausa, el chiste pierde la mitad.
