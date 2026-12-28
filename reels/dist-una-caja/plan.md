# dist-una-caja · plan · DISTRIBUIDORAS, dolor + solución (3D real), ~51,0 s

**De qué trata.** Nico le prometió una caja de aceitunas a Graciela y sale el camión entero a llevarla. La caja rueda en cada curva, así que el Ruso la pasa al asiento de adelante, con cinturón. El viaje cuesta $ 4.200 y la caja deja $ 300. Graciela, encantada, mañana pide otra. Parte 2: en la tienda ve que le faltan $ 10.000 para que salga con el camión, suma lo que se olvidaba y va el miércoles, con el reparto de su zona.

- **Producto:** tienda mayorista con mínimo y día de reparto por zona. Qué hace y qué no se promete: `fuentes.md`.
- **Estructura (estimada):** parte 1 21,4 s + cartel 2,1 s + parte 2 24,7 s + cierre 2,8 s = 51,0 s. Parte 2 + cierre = 27,5 s (**54 %**).
- **Si la parte 1 pasa de 22,5 s:** 1) P2 pierde el segundo TOC; 2) la 08 queda en "¡Qué servicio! Mañana te pido otra."; 3) la pausa antes de "¿Sola?" baja a 0,2 s.
  **Si se alarga la parte 2:** 1) sale el panel y "La carga deja: $ 27.000" pasa a rótulo sobre Q3; 2) el celular de Q1 baja a 2,4 s. Tope: 51,5 s.
- **No se tocan:** la cajita sola en el cuadro 0; la pausa antes de "Atrás se mareaba."; el rótulo de plata (≥ 2,2 s); "Te faltan $ 10.000" (≥ 1,5 s quieto); "Sale el miércoles ✓" (≥ 0,7 s); el asiento vacío a la vista antes de "Te faltan diez mil.".
- **Regla de oro:** la caja es un pasajero y **nadie lo comenta**. Sin ojos, sin cara, sin gestos: es una caja de cartón. El Ruso no sonríe en todo el reel.
- **Nadie queda mal:** Graciela pide lo que necesita, Nico cumple, Rubén cuida a su clienta.

## Voces (Gemini TTS; para `partes/lineas.tsv`)
| id | quién | voz | texto | dónde | tono |
|---|---|---|---|---|---|
| 01-ruben | Rubén | Algenib | ¿Y la carga? | P1 y Q3 (mismo audio) | pregunta de trabajo, neutra: sirve para una caja y para ciento cincuenta |
| 02-ruso | Ruso | Zubenelgenubi | Ahí. | P1 y Q3 (mismo audio) | corto, obvio; a-HÍ |
| 03-ruben | Rubén | Algenib | ¿Sola? | P1 | bajo, no lo puede creer |
| 04-nico | Nico | Fenrir | Se la prometí a Graciela. | P1 | contento, cumplidor; pro-me-TÍ |
| 05-ruben | Rubén | Algenib | A Graciela no se le dice que no. | P1 | resignado, es una ley de la casa |
| 06-ruso | Ruso | Zubenelgenubi | Perdón. | P2 | de verdad, para atrás, a alguien que se golpeó |
| 07-graciela | Graciela | Gacrux | ¿Viene adelante? | P3 y Q4 (mismo audio) | curiosidad sincera, sin burla |
| 08-ruso | Ruso | Zubenelgenubi | Atrás se mareaba. | P3 (remate) | serio, informa, cero chiste |
| 09-graciela | Graciela | Gacrux | Rubén, ¡qué servicio! Mañana te pido otra. | P4 | encantada, cálida; pausa corta en el medio |
| 10-nico | Nico | Fenrir | A Graciela no se le dice que no. | P4 (remate) y Q1b (mismo audio) | simple, repite una regla aprendida, sin sorna |
| 11-narrador | Narrador | Rasalgethi | Una tienda mayorista más tarde. | cartel | caricaturesco, arrastra "más taaarde" |
| 12-graciela | Graciela | Gacrux | Una de aceitunas. | Q1 | para sí misma, anotando |
| 13-ruben | Rubén | Algenib | Se le dice cuánto falta. | Q1b | tranquilo, le enseña; peso en "cuánto" |
| 14-graciela | Graciela | Gacrux | ¡La harina! Me olvidaba. | Q2 | se acuerda, agradecida; ol-vi-DA-ba |
| 15-ruso | Ruso | Zubenelgenubi | Atrás no hay lugar. | Q4 | igual de serio que la 08, misma velocidad |
| 16-nico | Nico | Fenrir | Ruso, ¿me llevás? | Q5 | al pasar, confiado; lle-VÁS |
| 17-ruso | Ruso | Zubenelgenubi | Te faltan diez mil. | Q5 (remate) | cobrador amable, sin apuro |
| 18-ruben | Rubén | Algenib | Comentá MÍNIMO y te mando cómo funciona. | cierre | a cámara, cálido; co-men-TÁ, MÍ-ni-mo |

18 tomas, 22 líneas oídas. Cierre de tono de siempre: "Uruguayo de Montevideo, acento rioplatense, voz de persona común, no de locutor. Natural.".
Las que se repiten (01, 02, 07, 10) se eligen por claras. La 08 y la 15 se eligen **juntas**: tienen que sonar a la misma respuesta. "Ahí.", "¿Sola?" y "Perdón." son muy cortas y pueden salir raras: pedir pocas tomas, elegir por duración y espectro. La 09 lleva filtro de teléfono solo cuando la imagen está en la playa de carga. Medir cada toma una sola vez.

## Plano por plano
**El encuadre madre (P1 = Q3):** atrás del camión, cámara a la altura del pecho, un poco de costado. El hueco de la caja de carga ocupa el centro y ≥ 55 % del ancho; Rubén a la izquierda y el Ruso a la derecha, adelante, de tres cuartos; Nico entre los dos, un paso atrás y corrido, sin tapar la cajita. De cintura para arriba, cabezas ≥ 190 px.
**La ventanilla (P3 = Q4 = Q5):** desde el lado del volante. El asiento del acompañante al centro; el que se asoma por la ventanilla atrás; el Ruso de costado, adelante. Es `CAM_3AA` de `dist-licencia`.
Burbujas y chips ≥ 44 px; rótulos ≥ 46 px; interfaz ≥ 44 px, medidos en el cuadro final.

| beat (s) | encuadre y acción | pantalla y capa plana |
|---|---|---|
| **P1** 0-7,6 | Encuadre madre con push-in a la caja (2,6) · desde el fondo del camión: la cajita adelante, grande, y los tres en el hueco (1,3) · plano a dos, Nico y Rubén (3,7) | "DISTRIBUIDORAS" ~98 px hasta 1,4 s, arriba del camión. Chip "Martes, 8:00.". "ACEITUNAS" ≥ 60 px en el plano de adentro |
| **P2** 7,6-11,8 | Puertas (0,6) · adentro: la caja cruza en diagonal y pega, la cámara inclinada 6° (1,2) · cabina de frente, 06 (1,2) · adentro otra vez, para el otro lado (0,6) · espejo o cara del Ruso (0,6) | Sin rótulos. Burbuja de "Perdón." chica, con la cola al Ruso |
| **P3** 11,8-16,0 | La ventanilla, quieta desde el primer cuadro: la caja con cinturón se ve ≥ 0,7 s antes de que Graciela hable. Primer plano del Ruso en la 08. Le da la caja con las dos manos (0,8) | Chip "Rotisería Graciela, 8:40.". La caja ≥ 260 px |
| **P4** 16,0-21,4 | Partida (2,6): Graciela arriba, Rubén y Nico abajo. Después, los dos a toda la pantalla, con el lugar del camión vacío atrás; push-in a Rubén, que mira a Nico | Rótulo rojo apagado abajo: "$ 4.200" y "$ 300" ≥ 130 px, los dos juntos desde el corte |
| **Cartel** 21,4-23,5 | - | "Una tienda" / "mayorista" / "más tarde…" |
| **Q1** 23,5-28,1 | Graciela en la puerta de la rotisería, con el celular (1,4) · pantalla llena (3,2) | "Te faltan $ 10.000" ≥ 130 px. Los otros datos entran de a uno, antes. Barra-camión ≥ 800 px de ancho |
| **Q1b** 28,1-32,4 | Rubén y Nico, a dos. En la 13 Rubén da vuelta el celular hacia Nico y hacia cámara | "Te faltan $ 10.000" legible en el celular (≥ 60 px) |
| **Q2** 32,4-36,0 | Pantalla llena (1,5) · medio de Graciela en la 14 (1,2) · pantalla llena: la barra se llena (0,9) | "Lo que llevás siempre y hoy no pediste" ≥ 56 px; tres renglones; "Sale el miércoles ✓" ≥ 120 px |
| **Q3** 36,0-40,2 | El MISMO encuadre madre. Pared de cajas. Las puertas se cierran, empujadas por los dos (1,0). Bajada de cámara al piso: la cajita (0,8) | Chip "Miércoles, 8:00." |
| **Panel** 40,2-41,6 | Push-in a la tablet | "$ 27.000" ≥ 180 px; el resto ≥ 50 px |
| **Q4** 41,6-44,6 | La ventanilla, igual que P3. Al fondo, en la vereda, la zorra cargada | Chip "Rotisería Graciela, 10:20." |
| **Q5** 44,6-48,2 | La misma ventanilla: asiento vacío, cinturón suelto; entra Nico. El Ruso mira el asiento, mira a Nico. En la 17, primer plano. Después la calle corre y Nico queda atrás (0,6) | Burbuja "Te faltan diez mil." ≥ 90 px |
| **Cierre** 48,2-51,0 | Rubén a cámara, manos vacías, el camión lleno atrás; push-in suave | Tarjeta del guion |

**Prueba sin sonido:** camión enorme, una caja → la caja se golpea → la caja con cinturón → "Mañana te pido otra", $ 4.200 contra $ 300 → "Te faltan $ 10.000" → el camión se llena → el mismo camión, lleno → la caja adelante porque no entra → asiento vacío, "Te faltan diez mil.".

## Objetos 3D
**Base: copia de `reels/dist-licencia`** (`partes/src/01` a `08`, `assets/tres.js` y los scripts `mk.sh`, `pk.sh`, `snap.sh`, `full.sh`, `paso10.sh`). Ya tiene el camión con puertas que abren (`crearCamion`, `ponerPuertas` por rotación), el muelle (`MUE`, x = 180), la cabina cortada con los dos asientos, volante y ventanilla (`CAB`, x = 140), la calle con la fachada "ROTISERÍA GRACIELA" (`L_GRA`, x = 100), los locales clonados que corren por la ventanilla (`CLON`, `FILA`, `PARADO`), la zorra, las cajas kraft (`crearCajaK`, `cajaT`), Rubén, el Ruso y Nico.
- **Traer:**
  - Graciela: de `dist-la-nuestra/assets/tres.js` (~línea 520: `ELENCO.clienta`, blusa crema, delantal navy), con su arreglo del delantal.
  - El interior de la caja de carga: `crearCamion` de `dist-quien-firmo/assets/tres.js` (~línea 337), que tiene paredes, frente y piso de adentro hechos. El de `dist-licencia` está pensado para verse siempre lleno.
  - La barra de carga y las pantallas: `baseCel` de `dist-la-nuestra`. El panel: el de `dist-quien-firmo`.
  - Pantalla partida y rótulos: `dist-la-nuestra` / `dist-quien-firmo`.
- **Sacar:** los carteles de licencia, la hoja que se desdobla, Héctor y su interior, la oficina vidriada (x = 220), Rubén de acompañante y los cinturones de los personajes, salvo el del Ruso.
- **Nuevo, poco:**
  - **La cajita:** kraft, ~0,34 × 0,28 × 0,28 m, "ACEITUNAS" en verde sobre etiqueta crema, cinta navy. Una sola, siempre la misma etiqueta. Se mueve por tabla de claves (posición, giro) y rebota poco.
  - **El cinturón de la caja:** dos cintas planas (cruzada y de falda) y una hebilla, a medida de la caja; y la versión suelta para Q5. No usar `crearCinturon`, que se calca sobre un torso.
  - La pared de cajas: `crearCajaK` instanciada en 4 × 5 hasta el techo, con un relleno liso atrás. Etiquetas variadas (GRACIELA, MARTA, HÉCTOR).
  - `L_GRA` con la persiana arriba y un fondo cálido liso adentro. Que en `PARADO` quede ella en la ventanilla (hoy está Héctor).
- **Continuidad:** la cajita de P1, P2 y P3 es la misma. En Q3 está en el piso, a la derecha, desde el primer cuadro, tapada por la pierna del Ruso. En P3 y Q5 el asiento queda vacío después. En Q4 la zorra lleva diez cajas (dos pilas de cinco, o una de cinco adelante y otra atrás).

## Fondo y paleta
Distinta de `dist-quien-firmo` (depósito crema, piso gris claro) y de `dist-la-nuestra` (azulejo blanco, oficina navy): **playa de carga navy claro (`#4a6690` a `#16243d`), de mañana, con la caja del camión como escenario crema `#efeee5` muy iluminado en el medio**. La cajita kraft se recorta sola. Cabina azul; por la ventanilla, vereda clara y fachada crema con navy.
Verde `#5ce611` en la barra que se llena, los tildes, la etiqueta, la hebilla y los $ 27.000. Rojo apagado solo en el rótulo de P4; ámbar solo en "Te faltan".
Recurso principal: el mismo camión, vacío y lleno.

## Sonido
La música se corta en la pausa de P3 y en la de Q5.
| acción | SFX (`dist-licencia` y `dist-camion`, `assets/sfx`) |
|---|---|
| Puertas del camión | `k-chapa-pesada.wav` |
| La caja se arrastra / pega | roce de `k-cloth_1.wav`, bajo / `madera-golpe.wav`, **siempre el mismo TOC** |
| Cabina andando / frena | `k-motor-bajo.wav` / `k-neumatico-abre.wav` |
| Cinturón que se suelta | `k-tick-1.wav`; si no alcanza, una hebilla CC0 |
| Rótulo de plata / Rubén mira a Nico | `glitch-1.mp3` / `stinger.wav` |
| Suma cada producto / toque / "Sale el miércoles" | `pop.mp3` bajo / `click-soft.mp3` / `cero.mp3` |
| La zorra / calle | `bsb-rueditas.wav` / `calle-tramo.wav`, muy bajo |
| Cortes | `whoosh-short.mp3` |

## Riesgos para construcción
- **Que en el cuadro 0 se vea la cajita a tamaño de celular.** Es lo primero que hay que probar. Si queda chica: luz propia arriba, piso más claro y la caja un poco más cerca del borde. Agrandarla solo hasta 0,4 m: si deja de ser chica, se cae el chiste.
- **Que se lea el cinturón:** cinta clara (crema) sobre kraft, ancha, y hebilla verde. Si parece una caja con zuncho, no hay remate.
- El plano desde el fondo del camión: caras a contraluz. Relleno frontal.
- En P2 el piso inclinado es la cámara; la caja se desliza hacia el lado que baja. Que no atraviese la pared al pegar.
- El Ruso maneja y no toca el celular en ningún plano.
- Pasar la caja por la ventanilla: manos de los dos, sin atravesar la puerta. Si sale mal, cortar cuando el Ruso la levanta.
- Graciela y Nico se asoman por la misma ventanilla: entre Q4 y Q5, un corte, no un cruce.
- Q1 tiene muchos datos: entran de a uno y al final queda grande solo "Te faltan $ 10.000".
- "$ 9.600" al lado de "$ 27.000": que el ojo vaya al verde.

## Portada
Cuadro limpio de P1 (~2,2 s, `fondo_limpio`, sin rubro, burbujas ni logo): el camión abierto con la cajita en el medio y los tres mirándola, en la mitad de arriba.
`chica` "Martes, 8 de la mañana." · `grande` "¿Y la carga?" · `sello` "DISTRIBUIDORAS" · acento y sello `#5ce611` · fondo `#0b1220` · velo "11,18,32". Copiar el `portada.json` de `dist-quien-firmo`.
No mostrar la caja con cinturón: quema el remate.
