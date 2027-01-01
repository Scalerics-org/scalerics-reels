# parrilla-diez-minutos · plan · RESTAURANTES Y PARRILLAS, dolor + solución (3D real), ~51,8 s estimados

**De qué trata.** Sábado, la gente en la vereda. "¿Cuánto falta?" "Diez minutos." A las 21:10, a las 21:30 y a las 21:50. "¿Los mismos diez?" "Estos son nuevos." Los grupos se van. A las 22:25 llega una pizza a la puerta de la parrilla, y a las 22:30, la mesa. "¿Cuánto demoró la pizza?" "Diez minutos." Parte 2: el que llega se anota y ve cuántas mesas tiene antes; la espera es la misma, pero nadie se va. Al cierre, el que pregunta cuánto falta es Raúl.

- **Producto:** lista de espera a medida. Qué hace y qué no se promete: `fuentes.md`.
- **Estructura (estimada):** parte 1 21,6 s + cartel 2,4 s + parte 2 24,9 s + cierre 2,9 s = 51,8 s. Parte 2 + cierre = 27,8 s (**54 %**). Tope: 53 s, sin bajar del 51 %.
- **Si la parte 1 pasa de 22,6 s:** 1) P5 baja a 1,1 s; 2) en P4 sale la 06 y Fabián pregunta con la cara (queda la burbuja "¿Cuánto les digo?" muda).
  **Si se alarga la parte 2:** 1) sale Q4b y "$ 13.500" pasa al rótulo de Q4; 2) el celular de Q1 baja a 2,6 s; 3) Q2 pierde 0,4 s de tablet.
- **No se tocan:** el mismo encuadre en P1, P2, P3 y P5 (el salto es solo de gente y de reloj); la pausa antes de "Estos son nuevos." (0,4 s); la mirada masticando de P7 (0,8 s, sin música); el rótulo de plata (≥ 2,2 s); el "3" quieto (≥ 1,0 s); la pausa de Q5 (0,8 s).
- **Regla de oro:** nadie miente y nadie se enoja. Fabián dice diez porque no hay forma de saberlo: depende del cafecito de Pérez. Una parrilla con gente en la vereda es una parrilla a la que le va bien.

## Voces (Gemini TTS)
| id | voz | texto | dónde | tono |
|---|---|---|---|---|
| 01-walter | Umbriel | ¿Cuánto falta? | P1 y Q1 (mismo audio) | amable, recién llega, sin apuro |
| 02-fabian | Achird | Diez minutos. | P1 y P2 (mismo audio) | automático, optimista, sin pensarlo |
| 03-graciela | Gacrux | ¿Cuánto falta? | P2 | simpática, recién llega |
| 04-walter | Umbriel | ¿Los mismos diez? | P3 | curiosidad sincera, sin ironía |
| 05-fabian | Achird | Estos son nuevos. | P3 (remate) | informa un dato, serio, servicial |
| 06-fabian | Achird | Raúl, ¿cuánto les digo? | P4 | bajito, pide ayuda |
| 07-raul | Iapetus | Diez minutos. | P4 | grave, calculando de verdad |
| 08-sabri | Despina | ¿Pizza para Walter? | P6 | repartidora, de trámite, alegre |
| 09-walter | Umbriel | ¡Acá! | P6 y Q4 (mismo audio) | feliz, levantando la mano |
| 10-fabian | Achird | ¡Mesa para dos! | P7 y Q4 (mismo audio) | triunfal, a la calle |
| 11-fabian | Achird | ¿Cuánto demoró la pizza? | P7 | bajito, temiendo la respuesta; de-mo-RÓ |
| 12-walter | Umbriel | Diez minutos. | P7 (remate) | neutro, con pena de decirlo; cero burla |
| 13-narrador | Rasalgethi | Una lista de espera más tarde. | cartel | caricaturesco, arrastra "más taaarde" |
| 14-fabian | Achird | Anotate acá. | Q1 | liviano, contento; a-no-TA-te |
| 15-walter | Umbriel | ¿Tres minutos? | Q1 | con esperanza |
| 16-fabian | Achird | Tres mesas. | Q1 | tranquilo, exacto |
| 17-raul | Iapetus | Se fueron todos. | Q2 | se preocupa, bajito |
| 18-fabian | Achird | Están todos. | Q2 | calmo, media sonrisa |
| 19-walter | Umbriel | ¡Somos nosotros! | Q3 | como si hubiera salido el número |
| 20-raul | Iapetus | Walter, ¿cuánto falta? | Q5 | cansado, con cariño |
| 21-walter | Umbriel | Diez minutos. | Q5 | satisfecho, de sobremesa; **la música de la 02** |
| 22-raul | Iapetus | ¿Los mismos diez? | Q5 | seco, sin enojo; **la música de la 04** |
| 23-walter | Umbriel | Estos son nuevos. | Q5 (remate final) | **la música de la 05**: informa |
| 24-raul | Iapetus | Comentá ESPERA y te mando cómo funciona. | cierre | a cámara, cálido; co-men-TÁ |

24 tomas, 28 líneas oídas. Ninguna pasa de siete palabras. Base de cada voz: `parrilla-la-cuenta/partes/lineas.tsv` (Graciela), `parrilla-a-punto/partes/lineas.tsv` (Raúl, Fabián, Walter), `pizzeria-pedidos/partes/lineas.tsv` línea 10 (Sabri).
- **Elegir juntas:** 02, 07, 12 y 21 (la misma frase, cuatro intenciones) · 04 con 22 · 05 con 23.
- "¡Acá!" es una palabra sola: si el STT no la oye, elegir por la onda. Medir cada toma una sola vez.

## Plano por plano
**El encuadre madre `CAM_V` (P1 = P2 = P3 = P5 = Q1 = Q2).** Desde la calle, a la altura del pecho, de frente a la puerta. Puerta al centro con Fabián asomado; Walter y Susana adelante, a la izquierda y de 3/4, para que se vean las dos caras; los que se suman van a la derecha. Cabezas ≥ 190 px. Abajo, los cuerpos enteros y la vereda iluminada, hasta y ~1700: que no quede una franja vacía. Dejar los lugares de **los seis** medidos antes de armar P1; en P1 se ven dos huecos a la derecha: ahí van el ventanal encendido y la maceta.
Burbujas ≥ 48 px; chips ≥ 46 px; rótulos ≥ 48 px; interfaz ≥ 46 px y el dato clave ≥ 130 px.

| beat (s) | encuadre y acción | pantalla y capa plana |
|---|---|---|
| **P1** 0-3,0 | `CAM_V`, push-in mínimo. Fabián ya asomado en el segundo 0. 01 (0,9), 02 (1,0) | "PARRILLAS" ≥ 130 px hasta 1,4 s; después, arriba y en una línea, dos chips: "Sábado, 21:10." y "Faltan: 10 min" |
| **P2** 3,0-5,3 | `CAM_V`, corte en el lugar: entran de golpe Graciela y Héctor (pop). 03 (0,9), 02 (1,0) | "21:30." da un salto; "Faltan: 10 min" queda clavado |
| **P3** 5,3-8,3 | `CAM_V`: se suma Leandro. 04 (1,1). Medio de Fabián en la pausa y en la 05 (1,5) | "21:50." Burbuja muda "Somos cinco." hasta que habla Walter |
| **P4** 8,3-11,6 | Adentro, `CAM_2D`: Raúl detrás de las brasas y Fabián al lado. 06 (1,3) · contraplano de Pérez en la mesa 4, el pocillo en alto (0,8) · medio de Raúl, 07 (1,1) | Burbuja muda "Otro cafecito." ≥ 60 px. Sin chip |
| **P5** 11,6-13,1 | `CAM_V`: Leandro ya saliendo por la izquierda, Graciela y Héctor detrás. Caminan; no se borran. Walter con el celular | "22:15." Burbuja muda "Una muzza." |
| **P6** 13,1-15,6 | `CAM_V` más cerca: Sabri entra por la derecha, caja en las dos manos. 08 (1,2). Walter, 09 (0,6) | "22:25." Diez minutos justos desde P5 |
| **P7** 15,6-21,6 | `CAM_V2`: más cerca, la puerta a la derecha y los dos con la caja abierta a la izquierda. La puerta se abre, 10 (1,0) · los dos mastican (0,8) · medio de Fabián con la caja en primer término, 11 (1,4) · medio de Walter con la porción, 12 (1,0) · general: el rótulo | "22:30." "Diez minutos." ≥ 110 px. Rótulo en tres renglones, "$ 13.500" ≥ 170 px, desde el final de la 12 |
| **Cartel** 21,6-24,0 | - | "Una lista" / "de espera" / "más tarde…" |
| **Q1** 24,0-31,2 | `CAM_V` con el cartel en la puerta, 01 (0,9), el amague (0,4), 14 (1,0) · celular a pantalla llena (3,1) · `CAM_V2` a dos, 15 (0,8), 16 (1,0) | "3" ≥ 420 px. Rótulo verde con la 16 |
| **Q2** 31,2-35,6 | `CAM_V` vacía 0,3 s; se asoma Raúl, 17 (1,1); Fabián por el otro lado del marco, 18 (1,0) · tablet (1,9) | Chip "22:00." Sin el chip de los diez. "4 grupos" ≥ 200 px |
| **Q3** 35,6-39,2 | Tablet (1,5) · el banco: los dos sentados, farol arriba; vibra; Walter se para, 19 (1,1) | Chip "22:30." El aviso como tarjeta al lado del celular: "Tu mesa está lista" ≥ 80 px |
| **Q4** 39,2-41,4 | `CAM_V2` idéntico a P7, 10 (1,0) y 09 (0,6) pegada | Chip "22:32." Rótulo verde |
| **Q4b** 41,4-42,9 | Tablet, push-in | Chip "23:20." "$ 13.500" ≥ 150 px |
| **Q5** 42,9-48,9 | A tres: la mesa 4 adelante con Walter y Susana, Raúl de pie, las sillas dadas vuelta atrás. 20 (1,2), 21 (1,0) · medio de Raúl, la pausa y la 22 (1,9) · medio de Walter con el pocillo, 23 (1,4) | Chip "0:40." "Estos son nuevos." ≥ 110 px |
| **Cierre** 48,9-51,8 | `CAM_C` de la base: Raúl a cámara, push-in suave | Tarjeta del guion |

**Prueba sin sonido:** la gente crece, el reloj corre, "Faltan: 10 min" no se mueve → el cafecito → se van → la pizza → "¡Mesa para dos!" y dos personas masticando → "Diez minutos." → $ 13.500 → el "3" gigante → la vereda vacía y "Están todos." → el banco → las sillas dadas vuelta y Raúl preguntando.

## Pantallas (textos exactos)
1. **Celular (Q1), una por vez:** "Lista de espera" · "Parrilla Raúl" · "Nombre" "Walter" · "¿Cuántos son?" · [1] [2] [3] [4] [5+] · [Anotarme] → "Walter, estás en la lista ✓" · "Mesa para 2" · **"3"** · "mesas antes que vos" · "Andá a dar una vuelta: te avisamos."
2. **Tablet (Q2):** "En espera · 22:00" · **"4 grupos"** · "11 personas" · "Nora · 2" · "Walter · 2" · "Graciela · 2" · "Leandro · 5".
3. **Tablet (Q3):** "Mesa 4 libre" · "2 lugares" · "Le toca a" · **"Walter · 2"** · [Avisar] → "Avisado ✓".
4. **Aviso (Q3):** "Parrilla Raúl" · **"Tu mesa está lista"** · [Voy] [Ya no voy].
5. **Tablet (Q4b):** "Se sentaron" · "Walter · 2 · mesa 4 ✓" · "Graciela · 2 · mesa 7 ✓" · "Leandro · 5 · mesa 9 ✓" · **"$ 13.500"**.
6. **Cartel de la puerta:** "¿Hay espera?" · el código · "Anotate acá". El código es un dibujo que no lleva a ningún lado (como en `parrilla-no-quedo`).

## Objetos 3D
**Base: copia de `reels/parrilla-a-punto`** (30-12: el salón, Raúl, Fabián, Walter y Susana, las pantallas y todos los scripts). **Se le suma la calle de `reels/gym-el-lunes-arranco`**, que ya tiene luz de noche. Líneas de `partes/src/`; editar siempre ahí. En `wip.sh`, cambiar el slug y la sesión.

| cosa | archivo y línea |
|---|---|
| **La calle entera:** vereda, cordón, fachada con dos vidrieras, alero, macetas, farol, árboles, cuadra (x = 60, lejos del salón) | `gym-el-lunes-arranco/partes/src/04-mundo.js:75-138` |
| La puerta de vidrio que gira y el cartel pegado (`PUERTA_M`, `CARTEL`, `cartelP`) | la misma, `:140-157` |
| Luz de noche de la calle (`luces`, rama "noche") y el farol | `gym-el-lunes-arranco/partes/src/07-escena.js:79-94` |
| Mostrar solo el lugar del plano | `gym-el-lunes-arranco/partes/src/08-render.js:26-30` |
| Utilidades que la calle usa y la base no tiene: `cil` y `hash` | `gym-el-lunes-arranco/partes/src/01-head.js:97` y `03-tarjetas.js:159` |
| Raúl y Fabián en la parrilla, `CAM_2D`, `CAM_G`, `CAM_C` | `parrilla-a-punto/partes/src/04-escena.js:49-104` |
| La mesa con dos sentados y sus lugares `ASI` (pasa a ser la mesa 4) | `parrilla-a-punto/partes/src/02-mundo.js:4-18` |
| Las sillas dadas vuelta sobre la mesa | `parrilla-a-punto/assets/tres.js:343` y alrededores |
| Celular y tablet a pantalla llena: `crearInserto`, `ponerInserto`, `toqueT` | `parrilla-a-punto/partes/src/03-pantallas.js:34-60` (la tablet: la misma función, más ancha) |
| La mano que toca | `parrilla-a-punto/partes/src/02-mundo.js`, `crearManoToque` |
| El código dibujado, `codigo(x, …)` | `parrilla-no-quedo/partes/src/02-mundo.js:89` (cómo se usa: `:97`) |
| **La pizza:** `crearMuzza(false)`, `crearPorcionMano`, `crearCaja` (tapa con bisagra) | `pizzeria-pedidos/assets/tres.js:318, 326, 356` |
| El casco de Sabri: `crearCasco`, `cascoEnCabeza` | la misma, `:461` y `:729` |
| **Sabri** | `pizzeria-pedidos/assets/personajes.js:159`: copiar esa entrada al `personajes.js` de la base |
| Graciela (`clienta`), Héctor, Leandro, Pérez | ya están en el `personajes.js` de la base: `:78, 90, 159, 168` |

- **Sacar:** los entrecots, los picados, las fotos del punto, la panera, los tenedores.
- **Nuevo, poco:**
  1. **El frente de Parrilla Raúl:** la fachada del gimnasio repintada. Letrero "PARRILLA RAÚL". Las dos vidrieras con un dibujo nuevo: luz cálida, mesas llenas en silueta. Sacar la bici del hall.
  2. **El banco:** cuatro cajas, en la misma vereda, debajo del farol (x ≈ XC − 3,6). La cámara mira para el otro lado: que no se vea la puerta.
  3. **El pocillo:** una taza chica con plato (dos cilindros y un asa). Tres iguales.
  4. Cinco pantallas.
- **Cuántos por plano:** P1 tres · P2 cinco · P3 y P5 seis, el máximo · P4 dos, más Pérez en su plano · P6 tres · P7, Q1 y Q4 tres · Q5 tres. Sabri y Fabián nunca juntos. En P3, Fabián solo asoma medio cuerpo.
- **Continuidad:** el cartel con el código, solo en la parte 2. La caja de pizza, solo en P6 y P7. Pérez y Walter usan **el mismo lugar y el mismo pocillo**: es el chiste de Q5. En Q2 no hay nadie afuera, ni caja ni vaso.

## Fondo y paleta
`parrilla-a-punto` y `parrilla-quien-trabaja` son interiores crema y navy; las fachadas de `dist-la-factura` y `gym-el-lunes-arranco`, navy. Este va al revés: **exterior de noche, frente crema `#efeee5` con zócalo navy, alero a rayas verde `#5ce611` y crema, puerta navy, cielo navy `#0b1220` liso y las vidrieras en luz cálida.** La pared crema recorta las seis cabezas. El verde del alero, apagado por la noche, para que no compita con el chip.
Adentro, el salón de la base con **pared navy claro `#2a4066` y mantel crema**, para que no sea el mismo de ayer. Rojo apagado `#c7655b` solo en el rótulo de P7.
Recurso principal: el mismo encuadre con el reloj que salta y un "10" que no se mueve.

## Sonido
La música se corta en la masticada de P7 y en la pausa de Q5. Un tic seco en cada salto del reloj.
| acción | SFX |
|---|---|
| Ambiente de la vereda / el salón por la puerta abierta | `grillos.wav` y `calle-tramo.wav`, muy bajos / `salon.wav` |
| La puerta; de golpe en P7 y Q4 | `puerta-abre.wav` |
| El reloj salta / se suma gente | `k-tick-1.wav` / `pop.mp3` |
| Ambiente de P4 | `fuego-parejo.wav`, `chisporroteo.wav` |
| El pocillo de Pérez y el de Walter (el mismo) | `k-plato-000.wav` |
| Se van | `paso-0..4.wav` |
| Llega la pizza | `bsb-scooter.wav` (`pizzeria-pedidos/assets/sfx`) |
| Mastican | `mordisco.wav` (`gym-el-lunes-arranco/assets/sfx`), dos veces, en el silencio |
| Rótulo de plata / fin de P7 | `k-tono.wav` / `stinger.wav` |
| Toques / anotado y sentados / aviso | `click-soft.mp3` / `cero.mp3` / `vibra.wav` |
| Cortes | `whoosh-short.mp3` |

## Riesgos para construcción
- **Lo primero que hay que probar:** P3 con los seis en `CAM_V`, a tamaño de celular. Si las cabezas bajan de 190 px, Héctor sale y Graciela espera sola: cambia su "2" a "1" en las pantallas y **hay que rehacer las cuentas** (8 personas, $ 12.000). Mejor encimar un poco a los de atrás que achicar.
- **Lo segundo:** juntar las dos escenas. La calle y el salón usan los mismos nombres (`PUERTA`, `SET`, `luces`…): renombrar los de la calle antes de pegar.
- P1, P2, P3 y P5 tienen que ser el **mismo** encuadre al píxel. Si la cámara se mueve entre cortes, se pierde el chiste del reloj.
- **P7 sin burla.** Walter y Susana comen porque tenían hambre. Si se ríen de Fabián, el que mira se siente cargado.
- "¿Cuánto demoró la pizza?" con la caja en cuadro, y la porción en la mano de Walter en la respuesta.
- La porción tapa la boca al morder: morder en la pausa, no mientras habla.
- El "3" solo en la pantalla al menos 1,0 s: sin eso, "¿Tres minutos?" no se entiende.
- En Q5 las sillas dadas vuelta se tienen que ver en el primer cuadro: cuentan la hora sin leer el chip.
- Caja lisa, casco liso, sin marca ni nombre de pizzería.
- De noche, caras iluminadas: sumar un relleno suave desde la cámara. El farol solo deja media cara negra.

## Portada
Cuadro limpio de P3 (~5,6 s, `fondo_limpio`, sin burbujas, chips ni logo): la vereda llena mirando a Fabián asomado, en la mitad de arriba. Puede necesitar cámara propia, más cerca.
`chica` "Sábado, 21:50." · `grande` "¿Cuánto falta?" · `sello` "PARRILLAS" · acento y sello `#5ce611` · fondo `#0b1220` · velo "11,18,32". Copiar el `portada.json` de `parrilla-a-punto` y cambiar `t` y los textos. No mostrar la pizza: quema el remate.
