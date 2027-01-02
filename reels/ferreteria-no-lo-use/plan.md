> **Corrección r1 (02-01), manda sobre lo de abajo:** el agujero del lunes se ve en Q1, la cruz va en otro punto y en "Ya estaba." está el velero colgado en la cruz con el agujero libre al lado (1,0 s) · tablet A: 4 → 3 → 2 · tablet B: "El mismo taladro, en 3 meses" · estante 2 × 3 con cartel «"SIN USAR"», PISTOLA y AMOLADORA en vez de rodillo y escalera, "Taladro nuevo: $ 4.290", 4,1 s · "Pagado: $ 490" en Reservado · chip "9:12. Walter sigue ahí." en P4 · portada "Vengo a devolverlo." / "¿Lo usaste?".

# ferreteria-no-lo-use · plan · FERRETERÍAS, dolor + solución (3D real), ~51,9 s estimados

**De qué trata.** "Vengo a devolver el taladro." "¿Lo usaste?" "No." Y le cae polvo del pelo. Susana devuelve la hidrolavadora: "Ni la mojé.", chorreando. Parte 2: las herramientas se alquilan por día desde el celular y la misma pregunta da orgullo: "¡Obvio!". Al final Walter devuelve una que de verdad no usó: el agujero ya estaba. Lo hizo "el taladro que no usé".

- **Producto:** alquiler de herramientas online. Qué hace y qué no se promete: `fuentes.md`.
- **Estructura:** parte 1 18,5 s + cartel 2,4 s + parte 2 28,0 s + cierre 3,0 s = 51,9 s. Parte 2 + cierre = 31,0 s (**60 %**).
- **Tope: 53 s, sin bajar del 51 %.** Hay margen: si P1 o P2 piden más aire, dárselo.
  **Si se pasa de 53:** 1) Q3a baja a 1,8 s; 2) sale el plano de Walter con el cuadro en Q1 (el cuadro pasa a la foto del celular); 3) P5 baja a 4,0 s.
- **No se tocan:** la pausa antes del "No." (las dos veces) y el polvo que cae; los 0,8 s después de "¡Una maravilla!"; el inserto de la pared; los rótulos de plata (≥ 2,2 s cada uno); el segundo en que no cae nada; la pausa antes de "El taladro que no usé."; los 0,7 s del final.
- **Regla de oro:** Gustavo nunca acusa ni pone cara de enojado. Nadie nombra el polvo ni el agua. **Lo ve el que mira.**

## Voces (Gemini TTS)
| id | voz | texto | dónde | tono |
|---|---|---|---|---|
| 01-walter | Umbriel | Vengo a devolver el taladro. | P1, Q2 y Q4 (mismo audio) | de trámite, simpático |
| 02-gustavo | Alnilam | ¿Lo usaste? | P1, Q2 y Q4 (mismo audio) | pregunta de rutina, neutra |
| 03-walter | Umbriel | No. | P1 y Q4 (mismo audio, remate) | convencido, corto, sin culpa |
| 04-gustavo | Alnilam | ¿Y qué tal anda? | P2 | como al pasar, interesado |
| 05-walter | Umbriel | ¡Una maravilla! | P2 (remate) | le sale del alma |
| 06-susana | Vindemiatrix | Ni la mojé. | P3 (remate) | digna, muy seria |
| 07-walter | Umbriel | Fue un agujero solo. | P4 | bajito, se sincera |
| 08-narrador | Rasalgethi | Un alquiler más tarde. | cartel | caricaturesco, arrastra "más taaarde" |
| 09-walter | Umbriel | ¡Obvio! | Q2 (remate) | orgulloso, abierto |
| 10-susana | Vindemiatrix | Lavé hasta la vereda de enfrente. | Q2s (remate) | radiante, cuenta una hazaña |
| 11-gustavo | Alnilam | ¿Y el agujero? | Q4 | intrigado de verdad |
| 12-walter | Umbriel | Ya estaba. | Q4 | informa, tranquilo |
| 13-gustavo | Alnilam | ¿Quién lo hizo? | Q4 | curiosidad sincera |
| 14-walter | Umbriel | El taladro que no usé. | Q4 (remate final) | serio, cae al final |
| 15-gustavo | Alnilam | Comentá TALADRO y te mando cómo funciona. | cierre | a cámara, cálido |

15 tomas, 20 líneas oídas, 67 palabras. Base de cada voz: `ferreteria-la-medida/partes/lineas.tsv`.
- **La 01, la 02 y la 03 son las que más pesan:** tienen que servir para la mentira y para la verdad. Nada de tono culpable en la 03 ni de sospecha en la 02.
- **Pronunciación:** el "No." suelto puede salir cortado o no oírlo el medidor: elegir por claridad y duración (0,3-0,45 s), no regenerar porque el medidor no lo oiga. "Mojé" y "usé", acento al final. "¿Y" al principio suele perderse. Co-men-TÁ.
- Medir cada toma una sola vez.

## Plano por plano
**El encuadre madre `CAM_N0` (P1 = P3 = Q2 = Q2s = Q4).** Salir de `CAM_E0` (`ferreteria-la-etiqueta/partes/src/05-escena.js:96`) y abrir lo justo: el cliente a la izquierda de 3/4, Gustavo a la derecha de frente, y la caja entre los dos, en el tercio de abajo (y 950-1400). Las cabezas, sobre pared lisa: el polvo cae contra ese fondo. **Lo que cambia es quién está a la izquierda, cuánto polvo tiene y qué hay en el mostrador.**
Burbujas ≥ 48 px; chips ≥ 44 px; rótulos ≥ 46 px y la plata ≥ 110 px; interfaz ≥ 44 px y el dato clave ≥ 120 px, medidos en el cuadro final.

| beat (s) | encuadre y acción | pantalla y capa plana |
|---|---|---|
| **P1** 0-4,8 | `CAM_N0`, push-in leve. 01 (1,7) · aire (0,2) · 02 (0,8) · pausa (0,6) · 03 con la cabeza que niega (0,4) · cae el polvo (1,1) | "FERRETERÍAS" ≥ 120 px hasta 1,5 s, después el chip |
| **P2** 4,8-7,9 | Medio de Gustavo, 04 (1,1) · medio de Walter, 05 (1,2) · quieto, se le apaga la sonrisa (0,8) | - |
| **P3** 7,9-10,9 | `CAM_N0` por corte. Susana quieta, gotea (0,7) · niega y saltan gotas, 06 (1,1) · los ojos de Gustavo al charquito (1,2) | Chip |
| **P4** 10,9-14,0 | Medio de Walter, 07 (1,7) · inserto de la pared, quieto (1,4) | Etiqueta con guía |
| **P5** 14,0-18,5 | El estante: travelling corto de izquierda a derecha (4,5) | Rótulos 1 y 2, en rojo apagado |
| **Cartel** 18,5-20,9 | - | "Un alquiler" / "más tarde…" |
| **Q1** 20,9-26,3 | Walter y la pared (0,9) · celular A (1,4) · B (1,7) · C (1,4) | Chip |
| **Q2** 26,3-30,8 | `CAM_N0`. 01 (1,7) · aire (0,2) · 02 (0,8) · aire (0,3) · 09 con la nube (0,6) · la nube baja (0,9) | Chip. Rótulo verde |
| **Q2s** 30,8-33,6 | `CAM_N0`. 10 (2,1) · sonrisa y gota (0,7) | - |
| **Q3** 33,6-38,3 | Tablet A (2,3) · B (2,4) | "$ 6.860" ≥ 200 px |
| **Q4** 38,3-48,9 | `CAM_N0`. 01 (1,8) · aire (0,2) · 02 (0,8) · pausa (0,6) · 03 (0,4) · nada, toc toc, nada (1,0) · medio de Gustavo, 11 (1,0) · medio de Walter, 12 (0,9) · Gustavo, 13 (1,0) · `CAM_N0`: pausa (0,8) · 14 (1,4) · quietos, la mota (0,7) | Chip |
| **Cierre** 48,9-51,9 | Gustavo a cámara, la valija al lado; push-in suave | Tarjeta del guion |

**Prueba sin sonido:** la caja y "¿Lo usaste?" / "No." + polvo → "¡Una maravilla!" → Susana chorreando, "Ni la mojé." → un agujerito → "SIN USAR", $ 4.290 / $ 2.890 → el celular, un día, $ 490 → "¡Obvio!" + nube → 14 × 490 → "No." y no cae nada → "El taladro que no usé."

## Pantallas (textos exactos)
1. **Celular A:** "Materiales Gustavo" · **"Alquiler de herramientas"** · tarjeta grande con el taladro: "Taladro + mecha" / **"$ 490 por día"** · abajo, asomando: "Hidrolavadora".
2. **Celular B:** "¿Qué día?" · [Jue · alquilado] (gris, tachado) [Vie] [Sáb] → toca [Vie] · "Retirás: viernes, 16:00" · "Devolvés: sábado, 12:00" · botón **[Pagar $ 490]**.
3. **Celular C:** **"Reservado ✓"** · "Viernes, 16:00" · "Garantía: al retirar".
4. **Tablet A:** **"Alquiladas: 4"** · "Taladro 1 · Walter · volvió ✓" · "Hidrolavadora · Susana · volvió ✓" · "Amoladora · Rulo · lunes, 9:00" · "Escalera · Graciela · lunes, 18:00" · "Aviso de devolución: enviado ✓" (junto a las dos del lunes).
5. **Tablet B:** "El mismo taladro" · "14 alquileres × $ 490" · **"$ 6.860"** · "Nuevo costaba $ 4.290".

Cuentas: 4.290 − 2.890 = 1.400 · 6 × 1.400 = 8.400 · 14 × 490 = 6.860 · 2 + 2 = 4.

## Objetos 3D
**Base: copia de `reels/ferreteria-la-etiqueta`** (`partes/src/01` a `07`, `assets/personajes.js`, `gen.mjs`, `mk.sh`, `pk.sh`, `snap.sh`, `pasada-snap.sh`, `paso10.sh`). Ya tiene a Gustavo, Susana, el mostrador `MOS`, la tablet, manos, globos y rótulos.
| cosa | archivo |
|---|---|
| Mostrador, pared, frente del local | `ferreteria-la-etiqueta/partes/src/02-mundo.js:6-28` |
| Herramientas colgadas (pocas, lejos de las cabezas) | `ferreteria-la-etiqueta/partes/src/02-mundo.js:29-46` |
| Un taladro genérico (para el dibujo de la caja y del celular) | `ferreteria-la-etiqueta/partes/src/02-mundo.js:110` |
| Walter | `ferreteria-la-medida/partes/src/05-escena.js:28`; `ELENCO.walter`, `ferreteria-la-etiqueta/assets/personajes.js:84` |
| Polvo que sale de un punto y se apaga | `corralon-portland/assets/tres.js:286-294` (`POLVO`, `ponerPolvo`) |
| Manchas de polvo pegadas a la ropa | `corralon-portland/assets/tres.js:385-387` |
| Celular a pantalla llena y su dibujo | `ferreteria-la-medida/partes/src/03-pantallas.js:13-45` |
| La pared lisa (sin parches) | `ferreteria-que-blanco/assets/tres.js:418-424` |
| Estantería | `dist-devoluciones/assets/tres.js:292-298` |
| Tablet | `ferreteria-la-etiqueta/assets/personajes.js:1589` (`crearTablet`) |

- **Sacar:** el exhibidor, la pila, el riel, el marco, los rollos, la impresora, el billete, la caja registradora, Nahuel. Rulo solo se nombra en la tablet.
- **Nuevo:**
  1. **El polvo de la cabeza (lo primero que hay que probar).** Dos capas: 25-40 granitos chicos que caen con gravedad desde el pelo y los hombros, y 6-8 copitos blandos de `ponerPolvo`. Terracota claro `#d9a58f` y crema. Con semilla, función de `t`, atada a cada sacudida. Caen por los costados y adelante de los hombros, **nunca por delante de los ojos ni la boca**. Q2: la misma función con el triple y los copitos más grandes. Q4: apagada, salvo una mota al final.
  2. **Polvo pegado a Walter:** 8-12 manchas chatas en hombros, pecho y mangas, y el pelo con tono terracota. Tres estados: P1 (algo), Q2 (mucho, también en la cara: mejilla y frente), Q4 (nada).
  3. **Susana mojada:** pelo aplastado y más oscuro, ropa un tono más oscura y brillosa, gotas que se forman y caen del pelo, del mentón y de las mangas (esferitas estiradas, celeste muy claro). Un charco plano bajo la caja.
  4. **Caja del taladro:** cartón de ~0,42 × 0,3 × 0,16 m, el dibujo del taladro y "TALADRO" en letras grandes hacia la cámara, una solapa abierta fija. **Caja de la hidrolavadora:** igual, más alta, "HIDROLAVADORA", con una esquina húmeda.
  5. **Valija de alquiler (parte 2):** caja redondeada navy, franja verde, manija, "ALQUILER · 1". La de Susana, "ALQUILER · 2", más alta. Siempre cerradas.
  6. **El estante "SIN USAR":** seis cajas y un cartón escrito a mano. Cada una con su delator, grande: polvo, gotas, chorretes de pintura crema, pasto, una cinta mal pegada, una huella de mano.
  7. **El agujerito:** disco oscuro con borde apenas roto y dos granitos abajo. La pared ocupa todo; el agujero, en el centro, ~60 px. La etiqueta con guía llena el cuadro.
- **Continuidad:** las cajas de cartón son solo de la parte 1; las valijas, solo de la 2. La caja del taladro no aparece en P3. En Q4, el mismo peinado limpio que en Q1. El cuadro de Q1 es un marco simple con un dibujo de líneas, sin foto.

## Fondo y paleta
Las últimas: tablero navy y madera (`ferreteria-la-etiqueta`), entrada navy con pino (`ferreteria-la-medida`), verde salvia claro (`taller-mi-cunado`), crema con cortina navy (`tienda-por-privado`). Esta: **pared verde botella liso (~`#1f3d2b`), mostrador y estante crema, piso navy.** El polvo terracota y las gotas claras se recortan contra el verde oscuro. Susana usa campera verde en la base: **pasarla a navy claro**, para que no se pierda en la pared. Verde `#5ce611` en la parte 2 (valijas, tildes, botones). Rojo apagado `#c7655b` solo en los rótulos de P5.
Recurso principal: el mismo encuadre cinco veces y un gesto de cabeza que suelta polvo, agua o nada.

## Sonido
La música se corta después del "No." de P1, después de "¡Una maravilla!" y en la pausa de Q4. **No suena ningún taladro.**
| acción | SFX |
|---|---|
| La caja en el mostrador (P1, P3) | `bsb-caja.wav` |
| El polvo que cae | `k-cloth_1.wav`, muy bajo, y `k-tick-1.wav` en dos o tres granitos |
| La nube de Q2 | `k-cloth_2.wav` |
| Gotas de Susana | `gota.wav` (`ferreteria-la-medida/assets/sfx`), espaciadas |
| Valija en el mostrador / toc, toc | `k-plastico.wav` / `k-book_place_1.wav` ×2 |
| Rótulo de plata / fin de P5 / cortes | `glitch-1.mp3` / `stinger.wav` / `whoosh-short.mp3` |
| Toques / tildes / "Reservado" | `click-soft.mp3` / `cero.mp3` / `notification.mp3` |
| La mota del final | `k-tick-1.wav`, sola |
| Ambiente | `calle-tramo.wav`, muy bajo |

## Riesgos para construcción
- **Si el polvo no se lee en el celular, no hay reel.** Probar P1 a 3,4-4,2 s antes que nada, achicado a 360 px de ancho. Si se pierde, granos más grandes, no más cantidad.
- El polvo sale del pelo y cae por afuera: que no atraviese la cara, el cuello ni la caja. Al llegar a la caja, se apaga o queda apoyado.
- **Nadie agarra nada.** Las cajas ya están apoyadas en todos los planos. Única mano que toca algo: el toc toc de Q4, puño cerrado desde arriba, en `CAM_N0`. Si los nudillos atraviesan la tapa, sale: Gustavo solo se inclina y mira.
- **La cabeza que niega** es un giro de ±0,25 rad, dos idas y vueltas en 0,5 s, idéntico en P1 y Q4. La comparación es el chiste.
- **Burbuja de "No.":** chica y al costado, sin tapar el polvo.
- Susana tiene que verse mojada, no sucia ni triste. Está digna en P3 y feliz en Q2s.
- En Q2 la nube no tapa a nadie más de 0,4 s ni deja un cuadro liso.
- Q1 y Q3: una idea por pantalla. Si no se lee en el tiempo que dura, sacar texto.
- El cuadro de Q1 va apoyado contra la cadera, con el brazo por delante; si se atraviesan, que esté en el piso contra la pared.

## Portada
Cuadro limpio de P1 (~3,7 s, `fondo_limpio`, sin rubro, burbujas, chip ni logo), con cámara propia: Walter muy serio con el polvo cayéndole del pelo, la caja del taladro y Gustavo mirándolo; todo en la mitad de arriba. No mostrar a Susana ni el estante.
`chica` "Devuelve el taladro." · `grande` "¿Lo usaste?" · `sello` "FERRETERÍAS" · acento y sello `#5ce611` · fondo `#0b1220` · velo "11,18,32". Copiar el `portada.json` de `ferreteria-la-medida` y cambiar `t`, textos y `nota`.
