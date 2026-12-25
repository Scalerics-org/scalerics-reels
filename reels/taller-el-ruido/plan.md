# taller-el-ruido · plan · TALLERES MECÁNICOS, dolor + solución (3D real), ~51,5 s estimados

> **Construido (25-12):** 53,0 s. Salieron la 17 y la 18 (recorte previsto): Q5 es el termo con cinturón y el auto que dobla. Tiempos reales en `guion.txt`; qué cambió, en `NOTAS-constructor.md`.

**De qué trata.** El auto de Walter hace tac, tac, tac. En el taller no lo hace nunca, porque lo que suena es su termo rodando en el asiento de
atrás, y cada vez que se baja se lo lleva abajo del brazo. Cuatro veces, 4 h 30 de Óscar sin cobrar. Parte 2: Graciela graba el ruido el domingo desde
el link del turno, el video espera en la orden y Óscar encuentra el termo en un minuto. El auto de Sergio, que sí tiene algo, va directo al elevador.

- **Producto:** sistema a medida, el ruido grabado por el cliente queda en la orden. Qué hace y qué no se promete: `fuentes.md`.
- **Estructura:** parte 1 20,4 s + cartel 2,2 s + parte 2 25,8 s + cierre 3,1 s. Parte 2 + cierre = 28,9 s (**56 %**).
- **Palabras:** 71 distintas (contando cartel y cierre) + 12 de audios repetidos. 19 tomas.
- **Si la parte 1 se alarga:** 1) el inserto de la orden de papel va encima de la 03; 2) sale el corte de "Miércoles." (chip directo a "Viernes.").
  **Si se alarga la parte 2:** 1) salen la 17 y la 18 y Q5 queda en el termo con cinturón (2,0 s); 2) Q2 baja a 1,8 s. Tope: 53 s.
- **No se tocan:** el termo visible en P1, P2, P4 y Q3; el inserto del termo rodando (≥ 1,4 s); la pausa antes de "Ese fui yo." (0,5 s) y la de
  después de "Fue el termo." (0,8 s); el rótulo de plata (≥ 2 s); el celular de Q1 (≥ 3 s); "Suena a", que no se cambia por "Es".
- **Regla de oro:** antes de Q3 **nadie mira, señala ni nombra el termo**. Está grande y a la vista, y nada más.
- **Base 3D: copia de `reels/taller-ya-que-estas`** (taller, hatchback de Walter con cabina hueca y capó, Walter al volante, atril, carrito, el
  `personajes.js` más nuevo con `crearTermo`, `mk.sh`, `deglitch.py` corregido). **Sacar:** contador, bidón, butaca que se vence, limpiaparabrisas.

## Voces (Gemini TTS; para `partes/lineas.tsv`)
| id | quién | voz | texto | dónde | tono |
|---|---|---|---|---|---|
| 01-walter | Walter | Umbriel | Óscar, hace tac, tac, tac. | P1 y Q3 (mismo audio) | serio, como quien da un dato técnico |
| 02-oscar | Óscar | Charon | ¿Toc, toc? | P1 | serio, profesional, quiere precisar |
| 03-walter | Walter | Umbriel | No. Tac, tac, tac. | P1 | apenas ofendido, corrige |
| 04-walter | Walter | Umbriel | Tac, tac, tac. | P2 | bajito, distraído, para mostrarlo |
| 05-oscar | Óscar | Charon | ¡Ahí! | P2 | lo encontró |
| 06-walter | Walter | Umbriel | No. Ese fui yo. | P2 (remate) | bajito, con pena, pausa después de "No." |
| 07-oscar | Óscar | Charon | Traelo cuando lo haga. | P3 | cansado, amable; tra-E-lo |
| 08-walter | Walter | Umbriel | ¡Ahí está! | P3 y Q1 (mismo audio) | feliz, reivindicado |
| 09-walter | Walter | Umbriel | ¡Óscar! ¡Escuchá! | P4 | agitado, triunfal; escu-CHÁ |
| 10-walter | Walter | Umbriel | Con vos se porta bien. | P4 y Q3 (mismo audio) | tierno, como de un hijo en el médico |
| 11-narrador | Narrador | Rasalgethi | Un video más tarde. | cartel | caricaturesco |
| 12-graciela | Graciela | Gacrux | Vos manejá. Yo grabo. | Q1 | firme, simpática; mane-JÁ |
| 13-walter | Walter | Umbriel | ¡Ese no fui yo! | Q3 | orgullosísimo |
| 14-oscar | Óscar | Charon | No. Fue el termo. | Q3 (remate) | seco, tranquilo, pausa después de "No." |
| 15-maxi | Maxi | Puck | ¿Otro termo, jefe? | Q4 | canchero |
| 16-oscar | Óscar | Charon | Suena a homocinética. Al elevador. | Q4 | serio, de oficio; omosi-NÉ-tica |
| 17-walter | Walter | Umbriel | ¿Qué te debo? | Q5 | contento |
| 18-oscar | Óscar | Charon | Un mate. | Q5 | sonriendo |
| 19-oscar | Óscar | Charon | Comentá RUIDO y te mando cómo funciona para tu taller. | cierre | a cámara, cálido |

Cierre de tono de siempre: "Uruguayo de Montevideo, acento rioplatense, voz de persona común, no de locutor. Natural.".
La lista tiene 19 líneas; si la 17 y la 18 salen por tiempo, quedan 17.

**Las onomatopeyas, dos grafías de cada una** (grabar una toma de cada grafía y elegir por oído o por golpes separados):
| sonido | A | B | que se oiga |
|---|---|---|---|
| tac (01, 03, 04) | `tac, tac, tac` | `¡tac! … ¡tac! … ¡tac!` | tres golpes secos, separados, con la "c" final; tiene que ser gracioso por lo serio |
| toc (02) | `¿Toc, toc?` | `¿Toc… toc?` | más grave y redondo que el tac, en pregunta |
- Agregar al tono: "imita con la boca el ruido de su auto, tres golpes cortos y secos, muy concentrado".
- El STT puede escribir "tag", "tac tac" o "ta, ta, ta": **no descartar por eso**. Contar tres picos separados (≥ 0,12 s de aire) en la onda.
- "Ñiiic" quedó afuera a propósito: un solo ruido se recuerda y vuelve; dos confunden el termo.
- "Homocinética": si sale mal, probar `omocinética` en el texto de voz (en pantalla va con h).

## Plano por plano
Burbujas ≥ 44 px; chips ≥ 44 px; rótulos ≥ 46 px; textos de tablet y celular ≥ 44 px y el dato clave ≥ 80 px, medidos en el cuadro final.

| beat (s) | encuadre y acción | pantalla y capa plana |
|---|---|---|
| **P1** 0-5,4 | 3/4 delantero, capó abierto, motor en marcha (temblor mínimo). Walter a la derecha, **termo abajo del brazo hacia cámara**, el índice marca los tres golpes. Óscar y Maxi inclinados, oreja al motor. Medio de Óscar en "¿Toc, toc?"; vuelta a Walter. Inserto del papel 0,7 s | "TALLERES MECÁNICOS" ≥ 130 px hasta 1,5 s. Chip "Lunes, 9:00.". Los "tac" caen de a uno en la burbuja, con la voz. Papel: "Hace TAC TAC TAC" (≥ 90 px, a mano) |
| **P2** 5,4-10,0 | Desde el capó, sin parabrisas: Óscar al volante, Walter abrazado al termo, Maxi atrás en el medio. Los tres mueven solo los ojos (1,5 s). **Primer plano de Óscar solo** en la 04: Walter no se ve ni se le ve la mano. Corte a Walter en la 06 | Chip "La vuelta manzana.". La burbuja de la 04 entra **sin cola y sin nombre**, desde el borde. "¡Ahí!" ≥ 110 px |
| **P3** 10,0-14,6 | Vereda. Por la puerta de atrás abierta, Walter acuesta el termo en el asiento (0,6 s). El auto dobla en la esquina (0,6 s). **Inserto ≥ 60 %: asiento verde de frente, la cámara se inclina, el termo rueda y da tres golpes en la puerta.** Walter al volante | "TAC" × 3 gigantes (≥ 130 px), uno por golpe, en verde: distintos de la burbuja de Walter |
| **P4** 14,6-20,4 | El encuadre del cuadro 0. Walter saca el termo de atrás y se lo pone abajo del brazo en el mismo gesto. Quietos 0,7 s. Dos cortes secos de 0,6 s, idénticos. Walter palmea el techo del auto. Óscar a cámara | Chips "Lunes, 10:30." → "Miércoles." → "Viernes.". Rótulo rojo apagado desde "Miércoles.": "4 veces: 4 h 30 de taller" / "$ 7.200 sin cobrar" (≥ 110 px) |
| **Cartel** 20,4-22,6 | - | Time card verde: "Un video" / "más tarde…" |
| **Q1** 22,6-29,4 | El encuadre de P2: Walter al volante, Graciela de acompañante, el termo apenas asoma atrás. El auto dobla. Walter estira la mano, ella agarra el celular primero, gira y apunta hacia atrás. Celular a pantalla llena, sin mano, un pulso verde marca los toques (grabar 1,3 · cuándo 1,1 · enviado 0,8) | Chip "Domingo, 17:20.". Las pantallas del guion. "Que grabe el acompañante, o con el auto frenado" ≥ 44 px, toda la grabación. En el visor, el termo cruza el borde de abajo **0,4 s**, sin marcar |
| **Q2** 29,4-31,8 | Inserto de la tablet en el atril (1,6 s), push-in. Medio de Óscar entrecerrando los ojos | Chip "Lunes, 8:55.". Orden 1.702. Rótulo verde "Llegó antes que el auto" |
| **Q3** 31,8-40,4 | **El encuadre exacto del cuadro 0**, con el atril; lo único distinto es el capó, cerrado. Dedo de Óscar a [▶]. Walter con el índice arriba. Inserto del video frenado (0,9 s). **Plano a tres: Óscar y Maxi miran el termo; Walter baja la vista (0,8 s).** Medio de Walter palmeándolo | Chip "Lunes, 9:00.". "TAC" × 3 verdes saliendo de la tablet. Círculo verde sobre el termo. Sin rótulo: no pisar el remate |
| **Q4** 40,4-44,8 | Maxi desliza a la orden que sigue. Primer plano de Óscar. El auto de Sergio sube en el elevador (0,8 s). Inserto del panel (1,5 s) | Orden 1.703, video "0:06", "CLAC CLAC CLAC" en crema. Panel "Ruidos de hoy". Rótulo verde "El taller ya sabe qué buscar" |
| **Q5** 44,8-48,4 | Walter en la ventanilla, Óscar afuera. Inserto: el termo parado, con el cinturón cruzado. El auto dobla, silencio | Rótulo verde "1 visita · 10 minutos" |
| **Cierre** 48,4-51,5 | Óscar a cámara, manos vacías; atrás el atril y el auto de Sergio arriba; push-in suave | Tarjeta "Comentá" / "RUIDO" (recuadro verde) / "y te mando cómo funciona para tu taller" · último 1,5 s: "El ruido, grabado y en la orden" / "scalerics.com" |

**Prueba sin sonido:** burbujas "tac, tac, tac" / "¿Toc, toc?" → "¡Ahí!" / "Ese fui yo." → el termo rueda, TAC TAC TAC → nada, miércoles, viernes → $ 7.200;
después la grabación → la orden con el video → el círculo sobre el termo → el termo con cinturón.

## Objetos 3D
- **Reusar:** taller, portón, elevador, carrito, atril con tablet, celular, hatchback, Walter, Óscar, Maxi. Graciela: `ELENCO.clienta`.
  La toma del termo abajo del brazo ya está resuelta en `taller-esta-pronto/assets/tres.js` (Maxi, plano Q5): copiar esa cuenta.
  El auto que sube al elevador: `taller-quien-autorizo` (Q2). Interior y volante: `taller-ya-que-estas` y `taller-service`.
- **Nuevo:**
  - **Termo protagonista:** `crearTermo` a escala 1,3, cuerpo de acero mate con banda verde. Se tiene que leer "termo de mate" al toque: en el inserto,
    tapa y pico hacia cámara. Rueda alrededor de su eje largo, con el ángulo atado a lo que avanza.
  - **Asiento de atrás:** banqueta y respaldo verdes, puerta navy a la derecha, ventanilla con la calle que gira. Set aparte, no la cabina.
  - **Cabina de frente para tres:** parabrisas afuera, techo alto; dos butacas y la cabeza de Maxi en el medio.
  - **Cinturón:** cinta navy y hebilla verde, ya abrochado. Solo el clic, sin manos.
  - **Orden de papel** con la letra a mano, y las pantallas de Q1 a Q4.
- **Manos:** el termo va fijo al brazo. Al subirlo y bajarlo del asiento, corte sobre el movimiento, nunca la mano cerrándose en cuadro.
- **Continuidad del termo:** brazo (P1), falda (P2), asiento (P3), brazo (P4 × 3), asiento (Q1), brazo (Q3), asiento con cinturón (Q5).

## Fondo y paleta
Taller con paredes crema `#efeee5` y zócalo navy, para no repetir el navy claro de `taller-ya-que-estas`. Interior del auto navy claro `#16243d` con asientos
verde apagado. Verde `#5ce611` para el TAC real, la tablet y los tildes; rojo apagado solo en el rótulo de P4. Recurso principal: el TAC gigante.

## Sonido
La música se corta seca en los silencios de P2 y P4, en la pausa de Q3 y en la vuelta final de Q5: **el silencio es el chiste**. Queda solo un ambiente muy bajo.
| acción | SFX |
|---|---|
| Motor en marcha, P1 y Q3 | `motor.mp3` muy bajo; en P2 y Q5, casi nada |
| **TAC del termo** (P3, Q1, tablet de Q3: siempre los mismos tres golpes) | **falta bajarlo:** Freesound #431143, CC0 (tiempos y alternativa en `fuentes.md`). En la tablet, con pasaaltos ~400 Hz, como parlante chico |
| Termo que rueda | Freesound #399005, CC0, bajito |
| Clac-clac-clac de Sergio | `k-metal-medio-1.wav` × 6, parejo (de `taller-esta-pronto`) |
| Vereda / auto que dobla | `calle-tramo.wav` / `auto-pasa.wav` |
| Orden de papel | `birome.wav` |
| Cortes de P4 / cortes de cámara | `k-tick-1.wav` / `whoosh-short.mp3` |
| Rótulo de plata / Óscar a cámara | `glitch-1.mp3` / `stinger.wav` |
| Grabar, toques / enviado | `click-soft.mp3` / `cero.mp3` |
| Llega a la orden | `notification.mp3` |
| Palmadas al auto y al termo | `k-bolsa-m.wav`; en el termo, más aguda |
| Elevador | `elevador.wav` |
| Cinturón | `k-metal-click.wav` |

## Riesgos para construcción
- Si el termo no se ve en P1 y P4, "Fue el termo." llega de la nada. Si alguien lo mira antes, se quema.
- La boca de Walter en la 04 no puede verse, ni en un reflejo: el que mira tiene que creer, como Óscar, que es el auto.
- El TAC real y el "tac" de Walter tienen que parecerse en ritmo (tres golpes, mismo espacio): el chiste es que lo imitaba perfecto.
- El TAC no puede sonar a llave: eso es `taller-la-de-diez`. Hueco y corto.
- Los tres cortes de P4 tienen que ser el mismo cuadro: solo cambia el chip.

## Portada
Cuadro limpio de P1 (~0,9 s, `fondo_limpio`, sin gancho, burbujas ni logo): Walter imitando el ruido, boca abierta y dedo en alto, el termo abajo del
brazo; Óscar y Maxi con la oreja en el motor. Los tres en la mitad de arriba.
`chica` "Lunes, 9:00." · `grande` "¿Qué ruido hace?" · `sello` "TALLERES" · acento y sello `#5ce611` · fondo `#0b1220` · velo "11,18,32".
No usar el inserto del termo rodando: quema el remate.
