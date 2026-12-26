# contable-todo-igual · plan · ESTUDIOS CONTABLES, dolor + solución (3D real), ~50 s estimados

**De qué trata.** Adriana pregunta si hay novedades para los sueldos; Marcelo, el panadero, contesta "Todo igual.". Con los recibos hechos aparecen de a una: Nadia faltó una semana, Brian hizo
horas extra. Al repartirlos, a Marcelo le sobra uno: Rodrigo se fue en setiembre. "¡Me dijiste «todo igual»!" / "Y sí. El mes pasado también me sobró.". Parte 2: en vez de una pregunta, le llega
la lista con los nombres; va a contestar "Todo igual." y al leer el primero: "Ah, no.".

- **Producto:** automatización de novedades de sueldos. Qué hace y qué no se promete: `fuentes.md`.
- **Cómo quedó (r2):** 52,9 s; parte 1 23,5 + cartel 2,2 + parte 2 24,2 + cierre 3,0; parte 2 + cierre 51 %. Sin "Ocho."; P4 dice "Corregir y reimprimir, 2 veces: 3 horas = $ 4.500"; Q2 lleva el chip "Viernes 27 de noviembre."; en Q4 la lista es la de Diciembre y se suma la fila "Rodrigo". Lo de abajo son los tiempos estimados al escribirlo.
- **Estructura (estimada):** parte 1 22,0 s + cartel 2,2 s + parte 2 22,7 s + cierre 3,0 s = 49,9 s. Parte 2 + cierre = 25,7 s (**51,5 %**).
- **Si la parte 1 se alarga:** 1) sale el "Ocho." de la 04; 2) P2 corta antes de que Lucas entregue el sobre. **Si se alarga la parte 2:** 1) sale el "Voy." de Lucas (asiente);
  2) el celular baja a 4,2 s. Tope: 52 s. Si la solución queda por debajo del 50 %, se recorta la parte 1, no se estira Q2.
- **No se tocan:** el delantal de RODRIGO visible en P1; que Lucas dé la vuelta antes del final del segundo audio; la pausa de 0,7 s antes de "Y sí."; los dos recibos lado a lado; el rótulo de plata
  (≥ 2 s); la pausa entre "Todo igual." y "Ah, no."; la pausa antes de "Adri. Tengo una novedad.".
- **Regla de oro:** nadie comenta el delantal ni lo que dicen los sobres.
- **Nadie queda mal:** Marcelo atiende el horno, el mostrador y a seis personas, y avisa en cuanto se acuerda. Adriana preguntó todos los meses. Lucas es rápido.

## Base 3D
**Escenarios y elenco: `reels/contable-honorarios`** (`assets/tres.js`): el estudio de día con los dos escritorios y el monitor, la panadería en x = 40 (`PAN`, mostrador, azulejo, canastos), el celular de
Marcelo con toques, `crearAudio`, `crearGlobo`, `crearRotulo`, y Adriana, Lucas y Marcelo ya definidos (Marcelo, con su arreglo del pelo).
**Herramientas y forma de trabajo: `reels/taller-hoy-paso`** (es lo más nuevo): `personajes.js`, `gen.mjs`, `partes/src/0*.js` + `./mk.sh`, `pk.sh`, `cxc.sh`, `snap.sh`, `cortes.py`, `lineas.py`, `medir*.py`,
`paso10.sh`, `wip.sh` y los scripts de `partes/`.
O sea: copiar `taller-hoy-paso`, vaciar taller y elenco, y traer los bloques de `contable-honorarios` a `02` (mundo) y `04`. `personajes.js` cambió entre los dos: mirar primero a los tres personajes
en un cuadro de prueba. **Sacar de honorarios:** noche, lámpara encendida, extracto, chat de cobro, silla de visitas, almanaque.

## Voces (Gemini TTS; para `partes/lineas.tsv`)
| id | quién | voz | texto | dónde | tono |
|---|---|---|---|---|---|
| 01-adriana | Adriana | Autonoe | Marcelo, ¿alguna novedad para los sueldos? | P1 | amable, de rutina |
| 02-marcelo | Marcelo | Enceladus | Todo igual. | P1 y Q1 (mismo audio) | contento, apurado, sin pensarlo |
| 03-marcelo | Marcelo (audio) | Enceladus | Adri, una pavada: Nadia faltó una semana. | P2 | liviano, le resta importancia; fal-TÓ |
| 04-marcelo | Marcelo (audio) | Enceladus | Ah, y Brian hizo horas extra. | P3 | se acaba de acordar |
| 05-marcelo | Marcelo | Enceladus | Adri, me sobra uno. | P5 | servicial, como quien devuelve un vuelto |
| 06-adriana | Adriana | Autonoe | ¿Rodrigo? | P5 | lee el nombre, extrañada |
| 07-marcelo | Marcelo | Enceladus | Se fue en setiembre. | P5 | natural; "setiembre", sin p |
| 08-adriana | Adriana | Autonoe | ¡Me dijiste «todo igual»! | P5 | incrédula, sin gritar; di-JIS-te |
| 09-marcelo | Marcelo | Enceladus | Y sí. El mes pasado también me sobró. | P5 (remate) | convencido, lógico, cero disculpa; so-BRÓ |
| 10-narrador | Narrador | Rasalgethi | Una lista de novedades más tarde. | cartel | caricaturesco |
| 11-marcelo | Marcelo | Enceladus | Ah, no. | Q1 | se da cuenta al leer |
| 12-adriana | Adriana | Autonoe | Lucas, la baja de Rodrigo. | Q2 | tranquila, al pasar |
| 13-lucas | Lucas | Sadaltager | Voy. | Q2 | rápido |
| 14-marcelo | Marcelo (audio) | Enceladus | Adri, una pavada: ¿les guardo bizcochos? | Q3 | igual que la 03 hasta "pavada" |
| 15-marcelo | Marcelo | Enceladus | No sobró ninguno. | Q4 | orgulloso |
| 16-rodrigo | Rodrigo | Puck | Marce, ¿hay lugar? | Q4 | tímido, desde la puerta |
| 17-marcelo | Marcelo | Enceladus | Adri. Tengo una novedad. | Q4 (remate) | solemne, despacio |
| 18-adriana | Adriana | Autonoe | Comentá SUELDOS y te mando cómo funciona para tu estudio. | cierre | a cámara, cálida |

Cierre de tono de siempre: "Uruguayo de Montevideo, acento rioplatense, voz de persona común, no de locutor. Natural.".
La 03, la 04 y la 14 llevan el filtro de audio de `contable-honorarios`. **"Adri, una pavada:" tiene que ser el mismo audio en la 03 y la 14:** cortar en los dos puntos y pegar el final de la 14; si se nota
el empalme, usar la 14 entera.

## Plano por plano
**Dos encuadres que se repiten.** *Estudio-puerta* (P2 = P3 = Q3): Adriana en primer término a la izquierda, el celular en el escritorio; Lucas a la derecha, en la puerta, de cintura para arriba (cabeza ≥ 200 px),
con el sobre hacia cámara. *Panadería* (P1b = Q1 y P5 = Q4): mostrador adelante, perchero con delantales atrás a la derecha.
Burbujas y chips ≥ 44 px; rótulos ≥ 46 px; interfaz ≥ 44 px, medidos en el cuadro final. Letras del sobre ≥ 70 px y del delantal ≥ 44 px.

| beat (s) | encuadre y acción | pantalla y capa plana |
|---|---|---|
| **P1** 0-4,0 | Medio de Adriana, celular en altavoz, Lucas atrás (0-2,7). Corte a la panadería: Marcelo con la bandeja, el delantal de RODRIGO atrás | "ESTUDIOS CONTABLES" ≥ 120 px hasta 1,5 s. Chip "Lunes 30 de noviembre." |
| **P2** 4,0-7,8 | Estudio-puerta. Lucas, mano en el picaporte; vibra; frena; vuelve | Chip "Martes 1 de diciembre, 11:00.". Burbuja de audio con la onda. Sobre "SUELDOS · FINAL" |
| **P3** 7,8-11,0 | El mismo cuadro. Lucas gira antes de que termine el audio | Chip "16:00.". Sobre "FINAL 2" |
| **P4** 11,0-13,1 | Push-in cenital a los sobres tachados. Sin personas | Rótulo rojo apagado; "$ 4.500" ≥ 110 px las dos veces, una debajo de la otra |
| **P5** 13,1-22,0 | Panadería, Adriana de este lado del mostrador. Marcelo le da un recibo a Brian y queda uno. Inserto del nombre "Rodrigo" (0,6 s). Medio de Adriana en la 08. Medio de Marcelo quieto en la pausa. Cajón, segundo recibo, los dos juntos durante la 09. Adriana a cámara | Chip "Miércoles 2 de diciembre.". Recibos con "Rodrigo" y el mes en grande: "Noviembre" y "Octubre" |
| **Cartel** 22,0-24,2 | - | Time card verde |
| **Q1** 24,2-33,0 | Panadería, encuadre de P1b. Vibra el celular (1,3 s de mensaje). "Todo igual.", baja la vista, "Ah, no.". Celular a pantalla llena, sin mano, un pulso verde marca los toques: Nadia 1,1 s · Brian 0,8 · Rodrigo 0,9 · los otros tres 0,7 en ráfaga · confirmar 1,1 | Chip "Jueves 26 de noviembre.". Las pantallas del guion |
| **Q2** 33,0-36,6 | Adriana y Lucas 0,8 s; push-in al monitor, voces en off | Panel de cuatro filas y contador. Rótulo verde |
| **Q3** 36,6-40,8 | Estudio-puerta. Lucas empieza a volver en "pavada", se frena en "bizcochos", sale | Chip "Martes 1 de diciembre, 11:00.". Sobre "SUELDOS". Rótulo verde al salir |
| **Q4** 40,8-46,9 | Panadería, encuadre de P5. Manos vacías. Rodrigo en la puerta. Marcelo: Rodrigo, delantal, Adriana. Inserto del celular (0,7 s), lista de Diciembre: "+ Entró alguien" → fila "Rodrigo" | Chip "Miércoles 2 de diciembre." |
| **Cierre** 46,9-49,9 | Adriana a cámara en el estudio; push-in suave | Tarjeta "Comentá" / "SUELDOS" |

**Prueba sin sonido:** "¿Alguna novedad?" / "Todo igual." → el sobre FINAL vuelve → FINAL 2 vuelve → $ 4.500 = $ 4.500 → sobra un recibo → dos recibos iguales → la lista con nombres → el sobre sale →
manos vacías → "Tengo una novedad.".

## Interfaz: que cierre entre pantallas
- La lista y el panel dicen "Noviembre". Orden fijo: Nadia, Brian, Rodrigo, Elena, Tito, Luján. Tres con novedad, tres sin: "3 novedades".
- Cada fila arranca con cuatro opciones cortas ("Sin novedades", "Faltó / licencia", "Horas extra", "Ya no trabaja") y al tocar queda solo la elegida. Si no entran a 44 px, se despliegan solo en la fila activa.
- El botón cuenta "faltan 6, 5, 4, 3, 2, 1" y se pone verde recién en cero. **No existe un botón "Todo igual".**
- Panel: Confirmaron 23 → 24 de 25, cuando contesta Súper Héctor. Taller Rolo queda pendiente a la vista.
- Sin cédulas, sueldos ni motivos.

## Objetos 3D
- **Reusar:** estudio, panadería, monitor, celulares, `crearBandejaBizcochos`, `crearPanFlauta`, `crearCamperaColgada` (guía para los delantales).
- **Nuevo, poco:** sobre de papel madera con texto cambiable (cuatro versiones); recibo (hoja crema con "RECIBO DE SUELDO", nombre y mes en grande, el resto renglones grises, sin montos); perchero con
  tres delantales con nombre; la puerta del estudio sale de `contable-papeles` (`puertaG`, mover a la pared de la derecha); cajón del mostrador que abre hacia Marcelo.
- **Brian** (mudo) y **Rodrigo** (una línea): dos secundarios con el molde del `repartidor` de `contable-papeles`, distintos entre sí y de Lucas: Brian morocho, boina crema y delantal puesto; Rodrigo, castaño
  enrulado, sin boina, campera crema.
- **Manos:** Lucas lleva el sobre fijo; la entrega se resuelve con un corte. Marcelo tiene un recibo por vez.
- **Continuidad:** el delantal de RODRIGO está colgado en P1, P5, Q1 y Q4. En Q4 Rodrigo **no** se lo pone. En Q3 y Q4 no hay sobres tachados.

## Fondo y paleta
Estudio crema `#efeee5` de día con muebles navy, para no repetir la pared navy de `taller-hoy-paso` ni la biblioteca verde de `contable-certificado`; panadería de azulejo blanco con guarda verde. Verde `#5ce611` en
la interfaz y los tildes; rojo apagado solo en las tachaduras y el rótulo de P4. Sobre fondo claro, las burbujas crema llevan borde navy.

## Sonido
La música se corta en la pausa de P5 y en la de Q4.
| acción | SFX |
|---|---|
| Vibra el celular / audio que entra | `vibra.wav` / `notification.mp3` |
| Picaporte / pasos de Lucas | `k-metal-click.wav` / `paso-0.wav` a `paso-3.wav` |
| Sobre al escritorio / recibos / tachadura | `papel.wav` / `k-page-turn.wav` / `birome.wav` |
| Rótulo de plata / Adriana a cámara | `glitch-1.mp3` / `stinger.wav` |
| Cajón | `madera-tabla.wav` |
| Toques / confirmar | `click-soft.mp3` / `cero.mp3` |
| Rodrigo entra | `campanita.wav` |
| Cortes de cámara | `whoosh-short.mp3` |

## Riesgos para construcción
- Si el nombre del delantal no se lee en P1, no pasa nada; en P5 sí tiene que leerse.
- P5 es el beat más largo (8,9 s) y tiene seis planos. El remate son los **dos recibos juntos** con "Noviembre" y "Octubre" legibles: si no se leen, sin sonido no se entiende.
- Q1 tiene que mostrar primero el nombre "Nadia" y después "Ah, no.".
- Lucas dando la vuelta: cuerpo entero que gira, no solo la cabeza. Referencia: el giro de Walter en Q3 de `taller-hoy-paso`.
- "Brian" en la voz: brá-ian. Si sale mal, regenerar solo esa línea.

## Portada
Cuadro limpio de P5 (`fondo_limpio`, sin burbujas ni logo): Marcelo con el recibo que sobra en alto y Adriana mirándolo, los dos en la mitad de arriba.
`chica` "Sueldos de noviembre." · `grande` "¿Todo igual?" · `sello` "CONTABLES" · acento y sello `#5ce611` · fondo `#0b1220` · velo "11,18,32".
