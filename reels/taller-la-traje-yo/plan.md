# taller-la-traje-yo · plan · TALLERES MECÁNICOS, dolor + solución (3D real), ~50,7 s

**De qué trata.** Walter trae los discos de freno que compró por internet, en caja cerrada: si la abren, no la puede devolver. Óscar desarma, abren la caja y al disco le sobra un agujero: era para el auto anterior de Walter, que quedó guardado en la tienda. El auto queda tres días en el elevador. Parte 2: manda foto de la caja el viernes, le contestan que no le sirve, consigue la correcta y recién ahí saca turno.

- **Producto:** presupuesto con el repuesto exacto y confirmación por foto. Qué hace y qué no se promete: `fuentes.md`.
- **Estructura (estimada):** parte 1 22,0 s + cartel 2,2 s + parte 2 23,5 s + cierre 3,0 s = 50,7 s. Parte 2 + cierre = 26,5 s (**52 %**).
- **Si la parte 1 pasa de 22,5 s:** 1) P2 pierde el corte de la cinta; 2) la 08 queda en "Llega el jueves."; 3) la 06 queda en "Acá dice.".
  **Si se alarga la parte 2:** 1) sale el panel (Q5) y su "Autos trabados: 0" pasa a rótulo sobre Q6; 2) el celular de Q1 baja a 2,2 s. Tope: 51 s.
- **No se tocan:** el inserto de los cinco agujeros contra los cuatro espárragos (≥ 1,0 s quieto); el disco viejo roto; "Tu auto guardado: Sedán rojo 2009" (≥ 0,8 s); las dos pausas antes de "Del anterior." en P3 y Q6; el rótulo de $ 38.400 (≥ 2,2 s); "No le sirve." (≥ 1,2 s).
- **Regla de oro:** Walter lo descubre solo. Nadie lo corrige ni se ríe de él.

## Voces (Gemini TTS; para `partes/lineas.tsv`)
| id | quién | voz | texto | dónde | tono |
|---|---|---|---|---|---|
| 01-walter | Walter | Umbriel | La pieza la traje yo. La mitad, en internet. | P1; en Q4, solo la primera frase | orgulloso, contento; pausa clara entre las dos |
| 02-oscar | Óscar | Charon | ¿Y le sirve? | P1 y Q4 (mismo audio) | pregunta de trabajo, neutra |
| 03-walter | Walter | Umbriel | Dice que sí. | P1 | convencido, simple |
| 04-walter | Walter | Umbriel | No la abras. Cerrada se devuelve. | P1; en Q3, solo la segunda | amable, consejo práctico; no-la-A-bras; pausa clara en el medio |
| 05-maxi | Maxi | Puck | Jefe… le sobra un agujero. | P2 y Q2 (mismo audio) | serio, informa; sirve para el disco y para la foto |
| 06-oscar | Óscar | Charon | ¿Esto de qué auto es? | P3 y Q6 (mismo audio) | curiosidad sincera, sin reto |
| 07-walter | Walter | Umbriel | Del mío. Acá dice. | P3 | seguro, mostrando |
| 08-walter | Walter | Umbriel | Del anterior. | P3, Q3 y Q6 (mismo audio) | bajito, se da cuenta, cae |
| 09-walter | Walter | Umbriel | Pido otra. Llega el jueves. | P4 | resuelto, optimista |
| 10-oscar | Óscar | Charon | ¿Y el auto? | P4 | seco, corto |
| 11-walter | Walter | Umbriel | Dejalo arriba. A mí no me molesta. | P4 (remate) | generoso de verdad, cero ironía; de-JA-lo |
| 12-narrador | Narrador | Rasalgethi | Una foto de la caja más tarde. | cartel | caricaturesco, arrastra "más taaarde" |
| 13-walter | Walter | Umbriel | ¿Le sirve? | Q1 | pregunta al celular, tranquilo |
| 14-oscar | Óscar | Charon | Avisale antes de que venga. | Q2 | calmo, práctico; a-vi-SA-le |
| 15-walter | Walter | Umbriel | Me lo dijiste vos. | Q4 | cómplice, peso en "vos" |
| 16-walter | Walter | Umbriel | No abre. | Q6 | extrañado |
| 17-oscar | Óscar | Charon | Comentá PIEZA y te mando cómo funciona para tu taller. | cierre | a cámara, cálido; co-men-TÁ |

17 tomas, 24 líneas oídas. Cierre de tono de siempre: "Uruguayo de Montevideo, acento rioplatense, voz de persona común, no de locutor. Natural.".
Las que se repiten (01, 02, 04, 05, 06, 08) se eligen por claras. **La 08 se oye tres veces: regenerarla hasta que quede perfecta.** La 01 y la 04 se parten por el silencio: necesitan ≥ 0,2 s en el medio.

## Plano por plano
**El encuadre madre (P1 = Q4):** cámara a la altura del pecho. Walter adelante a la izquierda con la caja; Óscar a la derecha; Maxi un paso atrás, en el hueco. El auto blanco en el elevador, a media altura, atrás. De cintura para arriba, cabezas ≥ 200 px.
Burbujas y chips ≥ 44 px; rótulos ≥ 46 px; interfaz ≥ 44 px, medidos en el cuadro final.

| beat (s) | encuadre y acción | pantalla y capa plana |
|---|---|---|
| **P1** 0-7,4 | Encuadre madre. A dos en la 02. Medio de Walter con el celular en la 03. En la 04, la mano de Óscar va a la cinta y Walter aparta la caja | "TALLERES MECÁNICOS" ≥ 130 px hasta 1,5 s. Chip "Lunes, 9:00.". Caja: "2 DISCOS DE FRENO" ≥ 70 px |
| **P2** 7,4-11,2 | El freno a la altura de la cara: dos golpes y el disco viejo cae partido (1,2 s) · cinta que se corta (0,4 s) · inserto del disco nuevo contra la maza, ≥ 75 % del ancho (1,1 s) · medio de Maxi | Chip "Lunes, 10:30.". Etiqueta "El viejo: salió a golpes" |
| **P3** 11,2-16,2 | Los tres abajo del auto. Inserto del celular. Primer plano de Walter: celular, auto, celular | "Compatible con tu auto ✓" ≥ 70 px; "Sedán rojo 2009" ≥ 90 px |
| **P4** 16,2-22,0 | A dos. En la 10 la cámara sube con la mirada de Óscar hasta el auto sin rueda; baja en la pausa. Óscar a cámara al final | Rótulo rojo apagado, "$ 38.400" ≥ 130 px. Burbuja de la 11 ≥ 70 px |
| **Cartel** 22,0-24,2 | - | "Una foto" / "de la caja" / "más tarde…" |
| **Q1** 24,2-28,8 | Cocina: Walter y la caja en la mesa (0,6 s) · celular a pantalla llena (2,6 s) · foto y flash, con la 13 | Chip "Viernes, 18:00.". "Código D4-256 · 4 agujeros" en recuadro verde |
| **Q2** 28,8-32,7 | A dos, Maxi y Óscar con la tablet. Tablet a pantalla llena en la 05 (1,6 s). Vuelta en la 14; Maxi toca | Dos renglones, nada más: lo que lleva y lo que dice la caja. "5" en rojo apagado |
| **Q3** 32,7-36,7 | Celular a pantalla llena (1,3 s). Medio de Walter: caja, pausa, 08. Palmea la caja en la 04b | "No le sirve." ≥ 130 px |
| **Q3b** 36,7-38,0 | Celular a pantalla llena, sin mano | "Le sirve ✓" ≥ 150 px; "Jueves 9:00 ✓" |
| **Q4** 38,0-42,2 | Encuadre madre. Medio de Walter en la 15. Inserto: el MISMO plano de P2, cuatro y cuatro, entra | Chip "Jueves, 9:00." |
| **Q5** 42,2-43,7 | Push-in a la tablet del atril | "Autos trabados: 0", el 0 ≥ 200 px |
| **Q6** 43,7-47,7 | El auto abajo. Walter apunta con el control, a dos metros. Inserto de la llave con el llavero (0,5 s) en la 06. Primer plano de Walter; con la 08 saca la otra llave del bolsillo y queda quieto 0,5 s | Burbuja "Del anterior." ≥ 90 px |
| **Cierre** 47,7-50,7 | Óscar a cámara, manos vacías, elevador vacío; push-in suave | Tarjeta "Comentá" / "PIEZA" |

**Prueba sin sonido:** caja en alto → "No la abras" → cinco agujeros contra cuatro → "Tu auto guardado: Sedán rojo 2009" → "Dejalo arriba", 3 días, $ 38.400 → foto → "No le sirve." → otra foto, "Le sirve ✓" → entra → la llave con el sedán rojo que no abre.

## Objetos 3D
**Base: copia de `reels/taller-el-ruido`** (taller, hatchback, `ponerElevador`, `crearCajaRep`, tablet, celular, llave con llavero, `crearBrazoLibre`, `crearManoAgarra`, `crearManoToque`, y los scripts `mk.sh`, `pk.sh`, `snap.sh`, `full.sh`, `paso10.sh`).
- **Traer de `taller-quien-autorizo/assets/tres.js`:** el freno con la rueda sacada (`FRENO`, `ARCO`, `RUEDA_SUELTA`, líneas ~603-646). Sacarle la pastilla en el hierro. La pinza queda colgada a un costado: con ella puesta no se puede cambiar el disco.
- **Sacar:** Graciela, el termo y sus tacs, la cabina, la calle, el cinturón, el video y las pantallas de grabar.
- **Nuevo, poco:**
  - Disco nuevo: una función con la cantidad de agujeros como parámetro (5 y 4). Agujeros grandes y navy; espárragos verdes para contarlos de un vistazo.
  - Disco viejo: el mismo, opaco, en dos pedazos.
  - Caja: `crearCajaRep` con cinta verde (entera / cortada) y etiqueta con código. En P1 se lee "2 DISCOS DE FRENO"; el código, recién en Q1.
  - Cocina de Walter: pared lisa, mesa, lámpara. Nada más.
  - Llavero con un sedán rojo chico, en silueta; la segunda llave, con llavero verde.
- **Continuidad:** la caja de P1 y la de Q1/Q3 es la misma, siempre sellada salvo en P2. La de Q4 es otra, con "D4-256". La rueda está puesta en P1, Q4 (antes del inserto) y Q6.

## Fondo y paleta
Distinta de `taller-hoy-paso` (vereda, navy claro y piso crema) y de `taller-mas-o-menos` (navy arriba, zócalo crema): **pared crema `#efeee5` lisa y completa, con un paño vertical navy `#16243d` atrás del elevador**, piso navy claro con línea verde. El auto blanco se recorta contra el navy; las caras, contra el crema. La cocina, al revés: pared navy y mesa crema.
Verde `#5ce611` en la cinta, los espárragos, "Le sirve" y los tildes. Rojo apagado solo en el rótulo de P4, el "5" de Q2 y el sedán viejo: así el ojo une el dibujo del celular con el llavero.
Recurso principal: el disco a pantalla llena, dos veces en el mismo plano.

## Sonido
La música se corta en las pausas de P3 y Q6. Todo sale de `taller-el-ruido/assets/sfx`.
| acción | SFX |
|---|---|
| Golpes al disco viejo / cae | `k-metal-medio-1.wav` × 2 / `k-chapa-pesada.wav` |
| Cinta que se corta | `bsb-cinta.wav` (oírlo antes: si no sirve, `papel.wav`) |
| El disco no entra / entra | `k-metal-click.wav` dos veces, seco / `k-metal-medio-1.wav` y `cero.mp3` |
| Fotos | `bsb-foto.wav` |
| "No le sirve" / "Le sirve" | `notification.mp3` / `cero.mp3` |
| Toques en pantalla / control de la llave | `click-soft.mp3` / `k-tick-1.wav` × 2 y silencio |
| Rótulo de plata / Óscar a cámara | `glitch-1.mp3` / `stinger.wav` |
| Cortes / ambiente | `whoosh-short.mp3` / `calle-tramo.wav`, bajo |

## Riesgos para construcción
- **Que se cuenten los agujeros sin ayuda.** Es lo primero que hay que probar, con un snapshot a tamaño de celular. Si no se lee, sumar "5" y "4" grandes al lado.
- Que se entienda que el disco viejo no vuelve: si parece una pieza sana, el mecánico pregunta por qué no lo bajan.
- La mano de Óscar yendo a la cinta en P1 y la caja que se aparta: que no se atraviesen. Si sale mal, alcanza con que Walter la abrace.
- El control nunca toca el auto (`taller-el-rayon`).
- Walter sostiene la caja con una mano y el celular con la otra: caja contra el pecho, no colgando.
- "Del anterior." repetido puede sonar pegado: respetar la pausa antes de cada uno; la de Q3 puede ser más corta.

## Portada
Cuadro limpio de P1 (~3,5 s, `fondo_limpio`, sin gancho, burbujas ni logo): Walter con la caja en alto, Óscar y Maxi mirándola, en la mitad de arriba; el auto en el elevador atrás.
`chica` "La traje yo." · `grande` "¿Le sirve?" · `sello` "TALLERES" · acento y sello `#5ce611` · fondo `#0b1220` · velo "11,18,32". No mostrar el disco: quema el remate.
