# parrilla-a-punto · plan · PARRILLAS, dolor + solución (3D real), ~51,0 s estimados

> **Lo construido (r1, 30-12) manda sobre lo de abajo.** 51,5 s · parte 1 0-21,4 · cartel 21,4-23,9 · parte 2 23,9-48,6 · cierre 2,8 · parte 2 + cierre 54 %. Los tiempos reales están en `NOTAS-constructor.md` y en `guion.txt`; los de abajo eran la estimación.
> - Sin Q4 (el resumen "Cortes: 46"): quedó afuera por duración. "Buen provecho." está.
> - Q3: "El tuyo está crudo." / "El tuyo está seco.", cada una con su plano cercano; los dos vuelven contentos a su plato.
> - Plata: "Pidieron 2 entrecots. Salieron 3." / "$ 1.900" / "sin cobrar".
> - Rótulos: "Elegís el punto por foto" (celular de la mesa) y "Le llega así a la parrilla" (el pedido).
> - El crudo es rojo carne oscuro, no violeta. A las 21:42 los dos cortes están crudos en la parrilla. Sin tira de asado: chorizos y morcillas.
> - Parrilla y mostrador: los dos detrás de la parrilla, con las brasas en primer término. En la mesa, panera y chimichurri.

**De qué trata.** Dos entrecots idénticos: para Walter está crudo, para Susana está seco. Los dos lo pidieron "a punto". Raúl: "¿A punto de qué?". Uno vuelve al fuego y se pasa; el otro no se puede descocinar y sale uno nuevo, crudo. Fabián cruza los platos: "Está frío.". Parte 2: el punto se elige tocando una foto. Los dos vuelven a decir "a punto" y tocan fotos distintas. A la parrilla llega cada uno con su foto.

- **Producto:** sistema de pedido a medida, con el punto elegido por foto. Qué hace y qué no se promete: `fuentes.md`.
- **Cuatro personajes y dos lugares** (la mesa y la parrilla, en el mismo salón). Nunca más de tres hablando en un plano.
- **Estructura (estimada):** parte 1 20,8 s + cartel 2,3 s + parte 2 25,1 s + cierre 2,8 s = 51,0 s. Parte 2 + cierre = 27,9 s (**55 %**).
- **Si la parte 1 pasa de 22 s:** 1) la 04 se dice encima del corte; 2) sale "¿Y?" de la 11 (cortar la toma, no regenerar).
  **Si se alarga la parte 2:** 1) sale Q4 entero; 2) el general de Q1 baja a 0,6 s; 3) sale la 22 y queda la sonrisa de Fabián. Tope: 52 s, sin bajar del 51 %.
- **No se tocan:** los dos cortes iguales en el cuadro 0; la pausa antes de "¿Cómo lo descocino?" (0,5 s); la de "Está frío." (0,7 s); la de "De irse." (0,6 s); el rótulo de plata (≥ 2,2 s); las cuatro fotos quietas (≥ 0,8 s antes del dedo); la mirada al plato del otro (0,6 s); la pausa antes de "De irme." (0,6 s).
- **Regla de oro:** los dos clientes tienen razón. Nadie se enoja y nadie se burla del que la come cocida. La culpa es de la palabra.

## Voces (Gemini TTS; tonos completos en `partes/lineas.tsv`)
| id | voz | texto | dónde |
|---|---|---|---|
| 01-walter | Umbriel | Está crudo. | P1 |
| 02-susana | Sulafat | Está seco. | P1 |
| 03-fabian | Achird | Son iguales. | P1 (remate) |
| 04-fabian | Achird | Los dos, a punto. | P2 |
| 05-raul | Iapetus | ¿A punto de qué? | P2 (bisagra) |
| 06-fabian | Achird | Uno, más. El otro, menos. | P2 |
| 07-raul | Iapetus | ¿Cómo lo descocino? | P2 (remate) |
| 08-walter | Umbriel | Ahora está seco. | P3 |
| 09-susana | Sulafat | Ahora está crudo. | P3 |
| 10w-walter + 10s-susana | Umbriel + Sulafat | Está frío. | P3 (remate, a coro) |
| 11-raul | Iapetus | ¿Y? ¿A punto? | P4 |
| 12-fabian | Achird | De irse. | P4 (remate) |
| 13-narrador | Rasalgethi | Una foto del punto más tarde. | cartel |
| 14-walter | Umbriel | A punto. | Q1 |
| 15-susana | Sulafat | A punto. | Q1 |
| 16-fabian | Achird | Raúl, dos a punto. | Q2 |
| 17-raul | Iapetus | Son distintos. | Q2 (remate) |
| 18-walter | Umbriel | A punto. | Q3 |
| 19-susana | Sulafat | A punto. | Q3 |
| 20-walter | Umbriel | El tuyo está crudo. | Q3 |
| 21-susana | Sulafat | El tuyo está seco. | Q3 (remate) |
| 22-fabian | Achird | Buen provecho. | Q3 |
| 23-fabian | Achird | ¿Cómo venís, Raúl? | Q5 |
| 24-raul | Iapetus | A punto. | Q5 |
| 25-fabian | Achird | ¿A punto de qué? | Q5 |
| 26-raul | Iapetus | De irme. | Q5 (remate final) |
| 27-raul | Iapetus | Comentá JUGOSO y te mando cómo funciona. | cierre |

28 tomas, todas de siete palabras o menos. Medir cada toma una sola vez.
- **14 y 15 se eligen juntas** (la misma música: dicen lo mismo). 05 y 25 también: es la misma pregunta.
- 01 y 02 sin reproche: si suenan a queja de reseña, el reel pierde la gracia.
- 07 en serio. Si suena a chiste, repetir.
- El coro se arma con `parrilla-no-quedo/partes/coro.py` (lo llama su `procesar.sh`, línea 52): alinear en la "f" de "frío", Walter ~1,5 dB abajo. Hay que adaptarlo de tres voces a dos.
- "A punto." son dos palabras: si el STT no la oye, elegir por la onda; no volver a medir.

## Plano por plano
Burbujas y chips ≥ 48 px; rótulos ≥ 46 px; interfaz ≥ 44 px, medidos en el cuadro final.
**`CAM_A` (P1, y Q3 con la misma posición):** nueva. Más baja y más cerca que el `CAM_0` de la base, de frente a la punta libre de la mesa. Punto de partida, **calculado a mano y sin probar**: `[0, 1.95, 4.15, 0, 1.15, 0.9, 46]`. Los tenedores, hacia el centro y adelante (z ~2,0): cada corte ≥ 420 px de ancho, los dos juntos ≥ 85 % del cuadro, entre y 900 y 1300; las tres caras arriba, enteras, ≥ 180 px.

| beat (s) | encuadre y acción | pantalla y capa plana |
|---|---|---|
| **P1** 0-4,6 | `CAM_A`. Los dos tenedores ya levantados en el segundo 0. En la mirada de Fabián, push-in suave a los cortes | "PARRILLAS" ≥ 130 px hasta 1,4 s; después chip "Sábado, 21:40." Burbujas arriba de cada uno, a los costados |
| **P2** 4,6-10,6 | A dos, `CAM_2D` de la base: Raúl detrás de las brasas, Fabián detrás del mostrador con un plato en cada mano (2,2) · Fabián levanta uno y después el otro (1,8) · medio de Raúl, `CAM_G`: el corte cuelga de la pinza, lo gira, pausa, 07 (2,0) | "¿Cómo lo descocino?" ≥ 100 px |
| **P3** 10,6-16,8 | `CAM_A` más abierto, los platos en la mesa con los cortes a la vista: uno oscuro y 25 % más chico, uno rojo oscuro (2,4) · inserto cenital: las manos de Fabián cruzan los platos (1,1) · los dos mastican, se frenan, se miran (0,7) · 10 (1,0) | Chip "21:58." Una sola burbuja con dos colas: "Está frío." ≥ 110 px |
| **P4** 16,8-20,8 | `CAM_2D`: 11, la mirada al salón, 12 (2,0) · general de la mesa con los platos corridos al medio (2,0 + lo que dé el iris) | "De irse." ≥ 120 px. Rótulo rojo apagado, los tres renglones juntos; "$ 1.900" ≥ 160 px |
| **Cartel** 20,8-23,1 | - | "Una foto" / "del punto" / "más tarde…" |
| **Q1** 23,1-28,3 | General con los celulares (0,9) · celular de Walter a pantalla llena, con mano (2,4) · barrido a la de Susana (1,9) | Chip "Otro sábado, 21:40." "¿Cómo lo querés?" ≥ 90 px. Cuatro fotos en 2 × 2, ≥ 380 px de lado, nombre ≥ 54 px. El nombre del que elige, arriba |
| **Q2** 28,3-33,0 | `CAM_2D`, el celular en el atril (1,4) · pantalla llena (2,0) · medio de Raúl, 17 (1,3) | "Mesa 5 · 21:42". Dos tarjetas apiladas: foto ≥ 420 px, nombre ≥ 90 px, "silla 1" y punto ≥ 60 px |
| **Q3** 33,0-41,9 | `CAM_A`: Fabián apoya los platos (1,2) · inserto cenital (1,4) · `CAM_A`, 18 y 19 (1,8) · la mirada cruzada, 20 y 21 (3,2) · medio de Fabián, 22 (1,3) | Chip "21:58." Rótulo verde "Cada plato, a su silla". En el inserto, cada corte con su celular al lado |
| **Q5** 43,2-48,2 | `CAM_5` de la base: los dos (3,3) · en la pausa, corte a `CAM_5R`, más abierto para que entre la mano de Fabián con la pinza (1,7) | Chip "Sábado, 23:50." "De irme." ≥ 120 px |
| **Cierre** 48,2-51,0 | `CAM_C`: Raúl a cámara; push-in suave | Tarjeta del guion |

**Prueba sin sonido:** dos cortes iguales, "crudo" y "seco" → "¿A punto de qué?" → el corte colgando, "¿Cómo lo descocino?" → uno negro y uno rojo oscuro, cambiados → "Está frío." → "De irse.", $ 1.900 → cuatro fotos, dos dedos, dos fotos distintas → la parrilla las ve → cada plato igual a su foto → "El tuyo está crudo." / "El tuyo está seco." → Raúl se va, Fabián con la pinza.

## Objetos 3D
**Base: copia de `reels/parrilla-quien-trabaja`** (28-12, el salón más nuevo). Tiene `partes/src/00-cab.js` a `06-render.js` (verificado), `mk.sh`, `pk.sh`, `cxc.sh`, `snap.sh`, `pasada-snap.sh`, `paso10.sh`, `wip.sh` y **los cuatro personajes de este reel, ya sentados y ubicados**. Las líneas son de `partes/src/`: editar siempre ahí, nunca `assets/tres.js`. En `wip.sh`, cambiar el slug y la sesión.

- **Reusar de la base:**
  - La mesa y los lugares: `02-mundo.js` 4-18 (`ASI`: Susana a la izquierda, Walter a la derecha, la punta de cámara libre). Vasos y platos servidos: 143-149. La mesa llena de atrás: 151-157.
  - La parrilla: `PARR` en `01-head.js` 180, brasero 195, las tiras y chorizos `02-mundo.js` 171-176. **La pinza:** 158-165, y cómo cuelga la carne de la punta: `06-render.js` 66-70 (`TIRA_P`; cambiarla por el entrecot).
  - Raúl detrás de las brasas y Fabián detrás del mostrador: `04-escena.js` 49-50 (`RAUL_G`, `FAB_C`); `CAM_G` 95, `CAM_2D` 99, `CAM_5` 102, `CAM_5R` 103, `CAM_C` 104; `PLANOS` 105.
  - Personajes: `04-escena.js` 37-41. Expresiones: `05-poses.js` 13-24. Sentados: 28-31. Mano en alto (sirve para levantar el tenedor): 34. Raúl con la pinza: 104-122. Q5: 138-142. Cierre: 143-146.
  - Celular y atril: `02-mundo.js` 128-142. Insertos a pantalla llena: `03-pantallas.js` 34-53 (`crearInserto`, `ponerInserto`, `toqueT`, `onda`). La mano que toca: `02-mundo.js` 180-188 y `06-render.js` 16 (`dedoEn`).
  - Globos y rótulos: `04-escena.js` 59-87. Tenedor y cuchillo: `01-head.js` 393-394.
- **Traer:**
  - Fabián con un plato en cada mano: `parrilla-abren-el-24/assets/tres.js` 531-532 (`PLATOS`), 938 (`PLATOS_P`) y 1081-1090 (cómo se ubican en el mundo). Usar dos, no cuatro.
  - La burbuja con varias colas: `parrilla-no-quedo/partes/src/06-render.js` 122-125 (`ponerCoro`, tres colas; dejar dos).
- **Sacar:** la heladera, los papeles y la flecha (`02-mundo.js` 44-109, y sus planos "tira"), la bandeja, la libreta, la copa y el repasador, Lucho, las cinco pantallas viejas. La heladera entra en las listas de `06-render.js` 40 y 121: limpiar también ahí.
- **Nuevo, poco:**
  - **EL ENTRECOT (es el reel).** Medio entrecot grueso, con el corte plano hacia cámara. Cuerpo ~0,40 × 0,17 × 0,16 m, de canto irregular, con la costra tostada por afuera. El corte es un lienzo: borde marrón de 1 cm, degradé hacia el centro según el nivel, dos o tres vetas y **la tira de grasa crema en una punta** (es lo que lo hace entrecot y no pan ni atún). Una función `crearEntrecot(nivel)` con los cinco niveles de `fuentes.md`. Colores del centro, de partida: 0 `#7d1a35` · 1 `#c22a32` · 2 `#e58a86` · 3 `#b58a72` con una línea `#d99a90` · 4 `#7a5b48`. Los de P1 son **la misma malla y la misma textura**.
    `crearEntrana` (`parrilla-comanda/assets/tres.js` 493-512) sirve solo de guía para la costra con marcas: no tiene corte.
  - **Las cuatro fotos.** Tienen que ser ese mismo objeto. Lo más seguro: sacar con `pk.sh` cuatro cuadros del entrecot en un plato, guardarlos como `assets/punto-1.png` a `punto-4.png` y dibujarlos en los lienzos. Hay antecedente de cargar un PNG antes del primer cuadro: `parrilla-no-vuelve/assets/tres.js` 598. Para `drawImage`, `caso-pedidosya/assets/tres.js` 490. Si complica, dibujarlas con la misma función del lienzo del corte.
  - Cuatro pantallas: elegir punto (con dos dueños), la comanda de la parrilla, el resumen.
- **Continuidad:** en P3 el corte de Walter es el mismo de P1 (la grasa del mismo lado), más chico y tostado; el de Susana es otro (la grasa del otro lado). En Q3, nivel 3 a la derecha (Walter) y nivel 1 a la izquierda (Susana). En Q2, los dos cortes ya están en la parrilla cuando Raúl dice la 17. En Q5, Raúl tiene la pinza en `CAM_5` y no la tiene después del corte.

## Fondo y paleta
`parrilla-quien-trabaja` fue boiserie crema, navy arriba y mantel blanco; `parrilla-no-quedo`, navy con mantel crema a cuadros. Este va al revés del último: **pared crema `#efeee5` arriba, boiserie navy `#16243d` abajo, franja verde fina, mantel navy liso con camino crema.** Se cambia en `01-head.js` 133 (`PARED`, `BOIS`, `BOIS2`) y 136-138 (`MANTEL`); la falda y el camino, `02-mundo.js` 6 y 14-15. Los platos blancos sobre navy y el corte contra la pared crema son lo que más se tiene que ver.
Walter y el chaleco de Fabián son azules: si se pierden contra la boiserie, camisa crema para Walter y contraluz más fuerte para Fabián.
**El rojo y el rosado son solo de la carne**, más el rótulo de plata en rojo apagado `#c7655b`. Verde en los tildes, "Son distintos." y el cierre. Recurso principal: el color del corte.

## Sonido
La música se corta en la pausa de "Está frío.", en la de "De irse." y en la de "De irme.". Todo está en `parrilla-quien-trabaja/assets/sfx`.
| acción | SFX |
|---|---|
| Ambiente | `salon.wav`, `fuego-parejo.wav`; `chisporroteo.wav` en la parrilla, y un golpe más fuerte al apoyar el corte |
| Tenedores y cuchillos (P1, P3, Q3) | `tenedor.wav`, `cubiertos.wav` |
| Platos: Fabián los levanta / los cruza / los apoya | `k-plato-000.wav`, `k-plato-001.wav` |
| La pinza | `k-metal-click.wav` |
| Rótulo de plata / fin de P4 | `k-tono.wav` / `stinger.wav` |
| Toque en la foto / tilde | `click-soft.mp3` / `cero.mp3` |
| Barrido Walter → Susana / cortes | `whoosh-short.mp3` |
| Llega a la parrilla | `ding.mp3`, bajo |

## Riesgos para construcción
- **Que se lea "carne" y que los dos sean iguales en el cuadro 0, a tamaño de celular.** Es lo primero que hay que probar: tres snapshots (P1, P3, inserto de Q3) antes de armar nada más. Si parece pan, atún o torta, más grasa, más costra y menos degradé.
- **Que los cinco niveles se distingan** con la luz cálida del salón, que tira todo a naranja. Mirarlos los cinco juntos. Si 2 y 3 se parecen, oscurecer el 3. El 0 tiene que ser más violeta que el 1, no más oscuro.
- La carne cruda no puede dar impresión: sin sangre, sin brillo mojado, sin gotas.
- Los tenedores levantados no pueden tapar las bocas ni cruzar la cara de Fabián. Es una licencia: nadie levanta un entrecot así; la escala chibi lo perdona.
- `CAM_A` es nueva: si con esa cámara Walter y Susana quedan cortados en los bordes, abrir hasta que entren las caras y agrandar los cortes, no al revés.
- El cruce de platos: inserto cenital corto con dos manos, sin brazos largos. Si se rompe, un corte seco con el sonido de los platos y los cortes ya cambiados.
- Q3 tiene que mostrar los dos platos en cuadro mientras dicen la 20 y la 21, y los ojos en el plato ajeno: si no, el remate no se entiende.
- En Q1, el dedo llega **con** la palabra: "A punto." y toque a la vez, sobre un nombre que no es "a punto". Es el chiste de la pantalla.
- Q1 lleva título, cuatro fotos y nada más. Sin carrito, sin menú, sin guarnición.

## Portada
Cuadro limpio de P1 (~0,8 s, `fondo_limpio`, sin rubro, burbujas ni logo): los dos cortes en los tenedores, llenando la mitad de arriba, con Walter y Susana atrás. Puede necesitar cámara propia: copiar `partes/portada.sh` de la base.
`chica` "Son iguales." · `grande` "¿A punto de qué?" · `sello` "PARRILLAS" · acento y sello `#5ce611` · fondo `#0b1220` · velo "11,18,32". Copiar el `portada.json` de la base y cambiar `t` y los textos. Son cuatro palabras cortas, en dos renglones ("¿A punto" / "de qué?"); si no entra bien grande, "¿A punto?".
No mostrar el corte crudo ni las fotos del celular: queman la mitad del reel.
