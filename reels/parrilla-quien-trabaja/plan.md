# parrilla-quien-trabaja · plan · RESTAURANTES Y PARRILLAS, dolor + solución (3D real), ~51,0 s estimados

**De qué trata.** Sábado, salón lleno, un solo mozo. "¿Y el otro mozo?" "Está en la hoja." En la heladera, Gastón cambió con Lucho, Lucho cambió con… y la flecha dobla la esquina: RAÚL. El jueves dijo "Sí, sí. Dale." con la carne en el fuego. Termina de mozo, y una clienta le pide que le avise al dueño. Parte 2: el cambio se pide en el celular, el sistema muestra que falta uno, Lucho acepta y Raúl aprueba. Con el dedo.

- **Producto:** sistema a medida de turnos del personal. Qué hace y qué no se promete: `fuentes.md`.
- **Estructura (estimada):** parte 1 21,2 s + cartel 2,3 s + parte 2 24,4 s + cierre 3,1 s = 51,0 s. Parte 2 + cierre = 27,5 s (**54 %**). Tope: 51,5 s.
- **Si la parte 1 pasa de 22 s:** 1) la 04 se pega a la 03; 2) P4 baja a 5,2 s sacando la mirada a cámara; 3) la 07 queda en "¿Me cubrís el sábado?".
  **Si se alarga la parte 2:** 1) sale Q3b y "Mozos: 2 de 2 ✓" pasa a rótulo sobre Q4; 2) Q1 baja a 4,0 s; 3) sale la 16.
- **No se tocan:** la flecha doblando la esquina hasta "RAÚL" (≥ 1,3 s, con "RAÚL" quieto ≥ 0,6 s); la pausa de 0,7 s antes de "Ya sabe."; el rótulo de plata (≥ 2,2 s); "Todavía no." (≥ 1,3 s quieto); la pantalla que no se mueve en Q3 (≥ 0,6 s); la pausa antes del último "Con el dedo.".
- **Regla de oro:** nadie se queja de nadie. Gastón y Lucho avisaron; Raúl estaba trabajando. La culpa es de la flecha.

## Voces (Gemini TTS; para `partes/lineas.tsv`)
| id | quién | voz | texto | dónde | tono |
|---|---|---|---|---|---|
| 01-walter | Walter | Umbriel | ¿Quién atiende acá? | P1 y Q4 (mismo audio) | amable, busca con la vista; **neutro, sin reproche** |
| 02-fabian | Fabián | Achird | ¡Yo! | P1 y Q4 (mismo audio) | servicial, corriendo |
| 03-raul | Raúl | Iapetus | ¿Y el otro mozo? | P1 | extrañado |
| 04-fabian | Fabián | Achird | Está en la hoja. | P1 | convencido, al pasar |
| 05-gaston | Gastón | Zubenelgenubi | Cambié con Lucho. | P2 y Q1 (mismo audio) | tranquilo, lo da por hecho; cam-BIÉ |
| 06-lucho | Lucho | Schedar | Cambié con vos, Raúl. | P3 | natural, recordándole; peso en "vos" |
| 07-lucho | Lucho | Schedar | Raúl, ¿me cubrís el sábado? | P3b | pide un favor, de lejos; cu-BRÍS |
| 08-raul | Raúl | Iapetus | Sí, sí. Dale. | P3b y Q3 (mismo audio) | distraído, la cabeza en otra cosa; sin fastidio |
| 09-susana | Susana | Sulafat | Decile al dueño que falta un mozo. | P4 | bajito, cómplice, de buena onda; de-CI-le |
| 10-raul | Raúl | Iapetus | Ya sabe. | P4 (remate) | seco, bajito, resignado; cero chiste |
| 11-narrador | Narrador | Rasalgethi | Un horario en el celular más tarde. | cartel | caricaturesco, arrastra "más taaarde" |
| 12-raul | Raúl | Iapetus | Falta uno el sábado. | Q2 | se preocupa |
| 13-fabian | Fabián | Achird | Hoy es jueves. | Q2 | calmo, media sonrisa |
| 14-fabian | Fabián | Achird | Con el dedo. | Q3 | informa, sin burla |
| 15-lucho | Lucho | Schedar | ¡Yo! | Q4 | servicial, contento |
| 16-walter | Walter | Umbriel | ¿Puedo elegir? | Q4 | encantado |
| 17-raul | Raúl | Iapetus | Fabián, ¿me cubrís el martes? | Q5 | casual, como Lucho en la 07 |
| 18-fabian | Fabián | Achird | Sí, sí. Dale. | Q5 | **el mismo gesto de la 08**, al pasar |
| 19-raul | Raúl | Iapetus | Con el dedo. | Q5 (remate final) | contento, canchero, sin reto |
| 20-raul | Raúl | Iapetus | Comentá EQUIPO y te mando cómo funciona para tu parrilla. | cierre | a cámara, cálido; co-men-TÁ |

20 tomas, 24 líneas oídas; 18 son de seis palabras o menos. Cierre de tono de siempre: "Uruguayo de Montevideo, acento rioplatense, voz de persona común, no de locutor. Natural.".
- 05 y 06 en altavoz: filtro de teléfono (pasabanda) en `procesar.sh`. En Q1 la 05 va **limpia**, del mismo archivo.
- "¡Yo!" es una palabra sola: si el STT no la oye, elegir por la onda; no volver a medir. En Q4, la de Lucho entra 0,25 s después de la de Fabián, no a coro.

## Plano por plano
**El encuadre madre (P1 = Q4):** el `CAM_0` de la base, un poco más abierto a la izquierda: Walter y Susana sentados adelante, el pasillo libre detrás, la parrilla con Raúl al fondo. Cabezas de adelante ≥ 200 px.
Burbujas y chips ≥ 44 px; rótulos ≥ 46 px; interfaz ≥ 44 px y el dato clave ≥ 90 px, medidos en el cuadro final.

| beat (s) | encuadre y acción | pantalla y capa plana |
|---|---|---|
| **P1** 0-4,6 | Encuadre madre: Walter y Susana con la mano en alto, Fabián cruza de izquierda a derecha con la bandeja cargada (ya en cuadro en el segundo 0). Medio de Raúl en la 03. Fabián de paso en la 04 | "PARRILLAS" ≥ 130 px hasta 1,5 s. Chip "Sábado, 21:00." |
| **P2** 4,6-7,8 | La mano de Raúl no hace falta: corte a la hoja, ≥ 75 % del ancho (1,3 s) · medio de Raúl delante de la heladera, el celular al frente en altavoz | "SÁBADO · MOZOS" ≥ 90 px; "1. FABIÁN", "2. GASTÓN" tachado, "LUCHO". Burbuja con encabezado chico "GASTÓN · altavoz" (≥ 40 px) |
| **P3** 7,8-12,0 | La hoja otra vez: "LUCHO" tachado. **Travelling pegado a la flecha:** hoja, servilleta, ticket, la esquina, el costado. "RAÚL" entra con "vos". Primer plano de Raúl, quieto | Burbuja "LUCHO · altavoz" arriba, sin tapar la flecha. "RAÚL" ≥ 200 px |
| **P3b** 12,0-15,4 | Raúl de 3/4 junto a la parrilla, la cabeza y los ojos en las brasas, la pinza se mueve. Lucho no se ve: la cola de su burbuja muere en el borde | Chip "El jueves, 19:00." desde el primer cuadro |
| **P4** 15,4-21,2 | A tres: Susana y Walter sentados, Raúl de pie, bandeja y libreta. Medio de Susana en la 09. **Medio de Raúl, quieto en la pausa.** Vuelve el plano a tres con el rótulo | "Ya sabe." ≥ 110 px. Rótulo: "3 mesas se fueron sin pedir" / "$ 15.000" (≥ 120 px) y "10 cubiertos" |
| **Cartel** 21,2-23,5 | - | "Un horario" / "en el celular" / "más tarde…" |
| **Q1** 23,5-28,1 | Celular de Gastón a pantalla llena, sin mano: tu semana (1,1 s) · con quién (1,0 s) · la respuesta (≥ 1,3 s quieta) | Chip "Otro jueves, 17:00.". "Todavía no." ≥ 130 px; debajo, dos renglones con círculo vacío |
| **Q2** 28,1-32,0 | Inserto del celular de Raúl (1,2 s). A dos: Raúl y Fabián junto a la parrilla | Chip "17:01.". "1 de 2" ≥ 220 px, "Falta 1" en rojo apagado |
| **Q3** 32,0-37,6 | Inserto (0,8 s) · **el encuadre exacto de P3b** · la misma pantalla, quieta · medio de Fabián · el dedo toca · pantalla llena | "Falta tu aprobación" y botón [Aprobar]. "Aprobado ✓" ≥ 150 px |
| **Q3b** 37,6-39,0 | Push-in al celular | Chip "Sábado, 20:45.". "Hoy trabajan"; "2 de 2 ✓" ≥ 220 px |
| **Q4** 39,0-43,0 | Encuadre madre. Fabián llega por la izquierda y Lucho por la derecha. Medio de Walter en la 16, los ojos van y vienen | Chip "Sábado, 21:00.". Dos burbujas "¡Yo!" a los costados |
| **Q5** 43,0-47,9 | A dos: Raúl junto a la parrilla, Fabián cruza **con el mismo paso y la misma bandeja de P1**. Raúl levanta el celular. Fabián gira la cabeza y sonríe | Chip "Sábado, 23:50.". En el celular, "Raúl te pide el martes" y [Acepto]. Burbuja final ≥ 100 px |
| **Cierre** 47,9-51,0 | Raúl a cámara, manos vacías; push-in suave | Tarjeta "Comentá" / "EQUIPO" |

**Prueba sin sonido:** dos manos levantadas y un mozo → la hoja, la flecha, RAÚL → el jueves, "Sí, sí. Dale." → "Decile al dueño…" / "Ya sabe." → $ 15.000 → "Todavía no." → 1 de 2 → "Con el dedo.", Aprobado → 2 de 2 → dos "¡Yo!" → Raúl pide y Fabián aprende.

## Objetos 3D
**Base: copia de `reels/parrilla-no-quedo`.** Es la que tiene la escena partida en `partes/src/00-06` (`parrilla-la-cuenta` tiene un solo `tres.js` de 1.402 líneas, sin `partes/src`), con `mk.sh`, `pk.sh`, `snap.sh`, `gen.mjs`, `partes/*.sh`, celulares a pantalla llena, rótulos y globos.
- **Reusar:** salón, parrilla con brasas, mesa y sillas, la mesa de atrás, vasos y platos, `LIBRETA`, `PINZA`, `crearCelular` y los insertos, y Raúl, Fabián, Walter y Susana (en la base ya se sienta: la mesa 7 de Q3).
- **Sacar:** la carta impresa, la birome, el cartelito con código, la columna del reloj, Graciela, Leandro, Pérez, el coro.
- **Traer:**
  - La bandeja redonda con la palma abierta: `por-que-el-mozo/assets/tres.js`, líneas 395-402 (y la pose de esa escena). Arriba, platos y vasos de la base en lugar de la taza y la torta. La necesitan Fabián (P1, Q5) y Raúl (P4).
  - El atril del celular sobre el borde de la parrilla: `parrilla-abren-el-24/assets/tres.js`, líneas 546-551.
  - La heladera: el cuerpo de `gym-pausa/assets/tres.js`, líneas ~444-480. **Solo la caja, con puertas lisas:** sin vidrio, botellas, freezer, gotas ni post-its.
- **Nuevo, poco:**
  - La hoja, la servilleta, el ticket y el papelito: cuatro planos con textura de canvas, pegados con cinta. La flecha va dibujada en los papeles y sigue de uno a otro: **nunca sobre la chapa**. El ticket se dobla en la esquina: son dos planos a 90°.
  - **Lucho:** `ELENCO.seba` con la camisa blanca y el chaleco de Fabián (`{ ...ELENCO.seba, camisa: 0xf7f7f2, mangas: "largas", cuello: 0xf7f7f2, chaleco: {…} }`). Solo aparece en Q4. Probarlo al lado de Fabián: si se confunden, pantalón gris y pelo más claro.
  - **Gastón no se modela:** es voz y celular.
  - Cinco pantallas: semana de Gastón, "Todavía no.", "1 de 2", aprobación (dos estados), "Hoy trabajan".
- **Dónde va la heladera:** contra una pared con el costado derecho a la vista y ~1 m libre para la cámara. Medirlo en la base antes de armar nada; no lo comprobé en 3D.
- **Continuidad:** la hoja solo en la parte 1. En la 2 la heladera queda pelada, con un imán. Raúl lleva el delantal siempre (Susana lo ve y no lo toma por el dueño: lo toma por alguien del equipo). La bandeja de P1 y la de Q5, iguales.
- **SwiftShader:** máximo cuatro personajes por plano. Q4 junta cinco si Raúl está atrás: ahí Raúl se ve solo en el primer segundo, antes de que entre Lucho, o queda fuera de cuadro.

## Fondo y paleta
`parrilla-no-quedo` fue pared navy claro con mantel crema a cuadros verdes; `parrilla-la-cuenta`, pared crema con mantel navy a cuadros. Acá: **pared verde botella liso (`#1f4419`, el verde de marca muy oscurecido) con zócalo crema `#efeee5`, y mantel blanco liso con un camino navy**. La camisa blanca y el chaleco navy se recortan contra el verde; el delantal de Raúl también. **La heladera, navy `#16243d`,** para que los papeles crema salten.
Verde `#5ce611` en los tildes, "Aprobado" y "2 de 2". Rojo apagado `#c7655b` solo en los tachones, la flecha, "Falta 1" y el rótulo de P4: el mismo color une el lío de la hoja con el aviso del celular.
Si el verde de la pared le saca fuerza al verde de marca en los primeros snapshots, bajarlo a `#17331a`; no volver al navy claro.
Recurso principal: la flecha que da la vuelta a la heladera.

## Sonido
La música se corta seca en "RAÚL" (P3), antes de "Ya sabe.", en la pantalla que no se mueve (Q3) y antes del último "Con el dedo.". Todo sale de `parrilla-no-quedo/assets/sfx`.
| acción | SFX |
|---|---|
| Ambiente | `salon.wav`, `fuego-parejo.wav`, `chisporroteo.wav` (más fuerte en P3b: explica por qué Raúl no escucha) |
| Fabián cruza / la bandeja | `paso-0..4.wav` / `copas.wav` |
| La hoja / cada papel de la flecha | `k-page-turn.wav` / `birome.wav` corto |
| La esquina y "RAÚL" | `whoosh-short.mp3` y silencio |
| La pinza | `k-metal-click.wav` |
| Rótulo de plata / Raúl a cámara | `k-tono.wav` / `stinger.wav` |
| Toques en pantalla | `click-soft.mp3` |
| "Todavía no." / "Falta 1" | `k-dos-tonos.wav` / `vibra.wav` |
| "Aprobado ✓" / "2 de 2" | `cero.mp3` / `ding.mp3` bajo |

## Riesgos para construcción
- **La flecha doblando la esquina es el reel.** Primera prueba: tres snapshots (hoja, esquina, "RAÚL") a tamaño de celular. Si el giro de cámara se rompe, dos cortes con la flecha entrando por el borde donde salió.
- Que la hoja se lea en 1,3 s: cuatro palabras, letra de imprenta grande, nada de una grilla completa.
- P3b y Q3 tienen que ser el mismo plano: si no, no se nota que Raúl hace otra vez lo mismo. En la base la parrilla está contra la pared del fondo: de frente a las brasas quedaría de espaldas, por eso va de 3/4.
- "Ya sabe." con cara de chiste lo mata: boca cerrada, ojos en la libreta.
- "Cambié con Lucho." sirve dos veces: si suena a excusa, Gastón queda mal en la parte 1; si suena a disculpa, no hay chiste en Q1.
- La bandeja apoyada en la palma: que no atraviese la cabeza ni la mano al caminar.
- "Con el dedo." siempre con el celular en cuadro.

## Portada
Cuadro limpio de P1 (~0,8 s, `fondo_limpio`, sin gancho, burbujas ni logo): Fabián con la bandeja cargada en el medio, Walter y Susana con la mano levantada; en la mitad de arriba.
`chica` "Sábado, 21:00." · `grande` "¿Y el mozo?" · `sello` "PARRILLAS" · acento y sello `#5ce611` · fondo `#0b1220` · velo "11,18,32". No mostrar la hoja ni a Raúl con la bandeja: queman los remates.
