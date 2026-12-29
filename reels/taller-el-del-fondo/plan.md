# taller-el-del-fondo · plan · TALLERES, dolor + solución (3D real), ~51,1 s estimados

**De qué trata.** El auto de Walter está pronto, al fondo de un pasillo con cuatro autos adelante. Las llaves están sueltas en una lata, uno no arranca y lo empuja el propio Walter, y el que tapa la salida es el de Óscar. A las 11:45 llega Graciela: ahora el del fondo es el de ella. Parte 2: cada auto entra según la hora a la que se va. Walter viene listo para empujar y el suyo es el primero. A las 20:00 el del fondo es el de Óscar, porque siempre se va último.

- **Producto:** sistema a medida para el patio. Qué hace y qué no se promete: `fuentes.md`.
- **Estructura (estimada):** parte 1 20,6 s + cartel 2,4 s + parte 2 25,1 s + cierre 3,0 s = 51,1 s. Parte 2 + cierre = 28,1 s (**55 %**).
- **Si la parte 1 pasa de 21,5 s:** 1) P3 pierde el beige que sale (−0,8); 2) P4b baja a 2,2 s. **Si se alarga la parte 2:** 1) sale el plano de arriba al final de Q2 (−0,8); 2) sale el inserto del gancho (−0,8). Tope: 52 s, sin bajar del 51 %.
- **No se tocan:** la grúa en "del fondo"; la pausa de 1,0 s antes de "Mío."; el rótulo de plata (≥ 2,2 s); los 0,9 s antes de la segunda "Pronto."; el patio en la tablet, completo (≥ 1,2 s quieto); la pausa antes de "Siempre te vas último, jefe.".
- **Regla de oro:** nadie se queja ni levanta la voz. Mover autos es lo normal, y ese es el chiste.

## Voces (Gemini TTS; tonos completos en `partes/lineas.tsv`)
| id | quién | voz | texto | dónde |
|---|---|---|---|---|
| 01-walter | Walter | Umbriel | ¿Ya está el mío? | P1 y Q3 (mismo audio) |
| 02-oscar | Óscar | Charon | Pronto. Es el del fondo. | P1 y P5 (mismo audio); en Q3, solo "Pronto." |
| 03-maxi | Maxi | Puck | Jefe, ¿cuál es la del gris? | P2 |
| 04-oscar | Óscar | Charon | La que abra. | P2 |
| 05-walter | Walter | Umbriel | Van tres. Ninguno es mío. | P3 |
| 06-walter | Walter | Umbriel | ¿Y este de quién es? | P4 y Q1 (mismo audio) |
| 07-oscar | Óscar | Charon | Mío. | P4 (remate) |
| 08-graciela | Graciela | Gacrux | Óscar, ¿ya está el mío? | P5 |
| 09-narrador | Narrador | Rasalgethi | Un lugar para cada auto más tarde. | cartel |
| 10-oscar | Óscar | Charon | Ya lo corro. | Q1 |
| 11-walter | Walter | Umbriel | ¿Dónde lo dejo? | Q2 |
| 12-oscar | Óscar | Charon | Donde dice. | Q2 |
| 13-walter | Walter | Umbriel | ¿Cuál muevo? | Q3 |
| 14-oscar | Óscar | Charon | El tuyo. | Q3 (remate) |
| 15-oscar | Óscar | Charon | ¿Ya está el mío? | Q5 |
| 16-maxi | Maxi | Puck | Pronto. Es el del fondo. | Q5 |
| 17-maxi | Maxi | Puck | Siempre te vas último, jefe. | Q5 (remate final) |
| 18-oscar | Óscar | Charon | Comentá FONDO y te mando cómo funciona. | cierre |

18 tomas, 22 líneas oídas. **La 02 es la más importante:** se oye tres veces y se parte por el silencio; necesita ≥ 0,25 s después de "Pronto.". La 16 se elige escuchada al lado de la 02: la misma música, otra voz. La 07 es una sola palabra y el STT puede no oírla: elegir por duración y onda. Medir cada toma una sola vez.

## El pasillo (set nuevo; medidas en metros, autos a `S_AUTO` 1,22)
- Ancho 3,5 (x de −1,75 a 1,75), de z = 0 (la boca) a z = −21,7 (la pared del fondo). Al aire libre: sin techo.
- **Pared del fondo verde de marca `#5ce611`, lisa, 2,6 m de alto.** Es el punto adonde tiene que ir el ojo cada vez que alguien dice "el del fondo".
- Medianeras crema de 2,6 m. Afuera de ellas, techos lisos navy `#16243d` a la altura de la pared, para que desde arriba no haya vacío a los costados: ahí van las etiquetas.
- Piso de hormigón gris claro (`M.hormigon`). En la **parte 2**, los números 1 a 5 y las líneas de cada lugar pintados en verde. En la parte 1, nada pintado.
- Cinco lugares, centros en z = −2,3 − 4,25·k (k = 0 la salida, k = 4 el fondo). Todos con la trompa hacia la calle (`crearAuto` ya mira a +z).
- La boca: dos pilares navy y el cartel "MECÁNICA ÓSCAR" en la medianera derecha. Adelante, la vereda crema y el asfalto.

## Las dos cámaras
| cámara | valor de arranque (pos → mira, fov) | qué se ve, proyectado |
|---|---|---|
| **`CAM_0`** (P1 = P5 = Q1 = Q3 = Q5) | (0,1 · 1,95 · 7,6) → (0,1 · 1,3 · 0), 43 | Los dos de cintura para arriba en z ≈ 4,2 y x ≈ ∓0,55 (cabezas ~200 px, en y ≈ 930), la trompa del primer auto entre los dos (~560 px, y ≈ 1160) y los techos atrás. Arriba, cielo: ahí van rubro y chip |
| **`CAM_A`** (la grúa: final de P1 y P5, P3, P4b, Q1, Q2, Q4, Q5) | (0 · 11 · 8) → (0 · 0 · −8), 43 | El pasillo entero en el cuadro: el primer techo en y ≈ 1200 (~325 px de ancho), el del fondo en y ≈ 260 (~160 px), la boca abajo en y ≈ 1850. Los personajes quedan afuera por abajo |

Calculado, no renderizado. **Lo primero que hay que probar es `CAM_A` a tamaño de celular:** que se cuenten cinco autos y se vea el blanco contra el verde. Si el del fondo queda chico, subir la cámara a 12-13 m antes que cambiar el fov.
La grúa de P1 va de `CAM_0` a `CAM_A` en ~0,8 s, con aceleración, y termina quieta. En P5 y Q5 es el mismo movimiento.
Burbujas ≥ 48 px; chips ≥ 44 px; rótulos ≥ 46 px; interfaz ≥ 44 px y el dato clave ≥ 120 px, medidos en el cuadro final.

## Plano por plano
| beat (s) | encuadre y acción | pantalla y capa plana |
|---|---|---|
| **P1** 0-4,0 | `CAM_0`: Walter a la izquierda, Óscar a la derecha con el trapo (2,2) · Óscar señala con el pulgar para atrás, sin darse vuelta · grúa a `CAM_A` (0,8) y quieta (1,0) | "TALLERES MECÁNICOS" ≥ 130 px arriba, hasta 1,5 s. Chip "Martes, 11:00.". Arriba: "El de Walter" ≥ 56 px, sobre el techo de la derecha, con guía |
| **P2** 4,0-6,8 | Medio de Maxi, la lata contra el pecho, una llave en alto (1,7) · medio de Óscar, 04 (1,1) | Las llaves de la lata, todas iguales y sin etiqueta |
| **P3** 6,8-10,5 | `CAM_A`: gris y beige salen por abajo, derecho y doblando (1,8) · calle, de costado: la cola del utilitario y Walter empujando, de cintura para arriba (1,9). **La trompa queda fuera de cuadro:** así no se pregunta nadie quién maneja | Papel "NO ARRANCA" ≥ 60 px en la caja del utilitario |
| **P4** 10,5-13,5 | Boca del pasillo, cámara baja desde la calle: el sedán azul de frente, Walter al costado con las dos manos en el capó, el techo blanco atrás (1,3) · medio de Óscar: pausa, la llave sale del bolsillo, 07 (1,7) | Burbuja "Mío." ≥ 110 px, sola |
| **P4b** 13,5-16,0 | `CAM_A`, acelerado: sale el blanco; entran beige, azul, celeste, gris | Rótulo rojo apagado abajo, los dos renglones juntos; "$ 24.000" ≥ 110 px |
| **P5** 16,0-20,6 | `CAM_0` idéntico: Graciela en el lugar de Walter; Maxi atrás de Óscar, con la lata (1,3) · pausa (0,9) · 02 y la grúa (1,9) · quieto (0,5) | Chip "11:45.". "El de Graciela", con guía |
| **Cartel** 20,6-23,0 | - | "Un lugar" / "para cada auto" / "más tarde…" |
| **Q1** 23,0-28,1 | `CAM_0`: el azul solo en la boca, y atrás el pasillo vacío hasta la pared verde (1,7) · tablet a pantalla llena (1,3) · medio de Óscar, 10 (1,1) · `CAM_A`: el azul marcha atrás hasta el fondo (1,0) | Chip "Otro martes, 8:30.". Tablet: tres datos, nada más; "Va a tapar a 4" ≥ 170 px |
| **Q2** 28,1-34,1 | A dos: Walter estira la llave, Óscar le muestra la tablet (1,8) · tablet a pantalla llena (2,6) · inserto de los ganchos (0,8) · `CAM_A`: los cinco en su lugar (0,8) | Tablet: ver abajo. Arriba, la hora de cada uno sobre los techos laterales, ≥ 48 px |
| **Q3** 34,1-38,9 | `CAM_0` idéntico (2,0) · Walter planta las manos en el capó blanco, a cámara (1,2) · medio de Óscar, la llave con la chapita "1" (0,9) · `CAM_0`: Walter mira el capó y levanta las manos (0,7) | Chip "11:00.". Burbuja "El tuyo." ≥ 90 px |
| **Q4** 38,9-41,5 | `CAM_A`: salen de a uno, derecho, sin que se mueva otro | La hora de cada uno se vuelve ✓. Rótulo verde, "0" ≥ 150 px |
| **Q5** 41,5-48,1 | `CAM_0` idéntico, luz cálida baja: Óscar a la izquierda, Maxi a la derecha con mochila (3,1) · pausa (0,9) · medio de Maxi, 17 (1,5) · grúa a `CAM_A`: Óscar caminando de espaldas por el pasillo vacío, los faros se prenden (1,1) | Chip "20:00.". Burbuja de la 17 ≥ 60 px, dos renglones. En la grúa, nada escrito |
| **Cierre** 48,1-51,1 | Óscar a cámara en la boca del pasillo, manos vacías; push-in suave | Tarjeta del guion |

**La tablet de Q2 ("Patio de hoy"):** el mismo pasillo visto desde arriba, vertical, llenando la pantalla: cinco rectángulos con el color de cada auto, el fondo arriba y "↓ Salida" abajo, igual que en `CAM_A`. A la izquierda el número del lugar, a la derecha nombre y hora (≥ 60 px). Entran deslizándose desde la salida, del 5 al 1 (1,2 s); el 1 se agranda (1,2 s): "WALTER · 11:00" ≥ 130 px, "Lugar 1 · Llave 1".

**Prueba sin sonido:** "¿Ya está el mío?" → la fila desde arriba → la lata de llaves → el cliente empujando → "¿Y este de quién es?" / "Mío." → $ 24.000 → Graciela, y la fila otra vez → "Va a tapar a 4" → cinco autos con su hora → "¿Cuál muevo?" / "El tuyo." → el pasillo vacío con un auto al fondo.

## Objetos 3D y de dónde salen
**Base: copia de `reels/taller-hoy-paso`** (`partes/src/01` a `08` y los scripts `mk.sh`, `pk.sh`, `snap.sh`, `full.sh`, `paso10.sh`): ya tiene a los cuatro personajes, vereda y calle, tablet y celular. Usar el `assets/personajes.js` de `taller-la-traje-yo` (es posterior) con su `mkP` y `nucaSuave` (`assets/tres.js:706-709`); Graciela, con `sinPatillas` (`taller-hoy-paso/assets/tres.js:696`). Mirar que el arreglo de bocas de perfil de `taller-hoy-paso` siga estando.
| cosa | archivo y línea |
|---|---|
| Autos: `crearAuto(color, patente, {hatch, util, limpia})` | `taller-hoy-paso/partes/src/02-taller.js:8` |
| Blanco de Walter (hatch, SBC 4127) y beige de Graciela (SAF 2290), con pliegues de capó y sombra | `taller-hoy-paso/partes/src/04-mundo.js:7-10` |
| Gris de Sergio (`0x7d8794`, SAF 7713), celeste de Daniel (`0x9fb3cc`, `util`, SDA 6182), azul de Óscar (`0x2c4268`, SBR 4470) | la misma `crearAuto`, colores nuevos |
| Un auto que entra doblando: `entraG` | `taller-hoy-paso/partes/src/08-render.js`, función `entraG` |
| Vereda, asfalto, fachadas de enfrente | `taller-hoy-paso/partes/src/02-taller.js`, bloque "la calle" |
| Llave: `crearLlave("verde")`; el llavero verde pasa a ser la chapita con el número | `taller-la-traje-yo/partes/src/04-mundo.js:92` |
| La lata: `LATA`, sin boletas ni bizcochos | `taller-garantia/assets/tres.js:458-476` |
| Ganchos con etiqueta | `taller-esta-pronto/assets/tres.js:333-347` (cinco en línea, números en vez de nombres) |
| Tablet en la mano y a pantalla llena: `crearTablet`, `camPantalla` | `taller-hoy-paso/partes/src/05-pantallas.js:16` y `06-poses.js` |
| Manos: `crearManoAbierta`, `crearManoAgarra`, `crearBrazoLibre` | `taller-la-traje-yo/partes/src/04-mundo.js:121, 153, 141` |
| Mochila de Maxi: `crearMochila` | `personajes.js:1003`; puesta a la espalda en `taller-el-repuesto/assets/tres.js:1014` |
| Etiqueta con guía, rótulos, globos | `taller-hoy-paso/partes/src/03-tarjetas.js` |

- **Sacar:** elevador, planta, telaraña, mate, campera, paraguas, lluvia, el interior del taller.
- **Nuevo, poco:** el pasillo (cajas y planos), los techos laterales, los números pintados, cuatro o cinco llaves sueltas dentro de la lata, el papel "NO ARRANCA", y una función `patio(t)` que devuelve la posición de los cinco autos. Con esa sola función salen P3, P4b, Q1, Q2 y Q4.
- **Movimiento de los autos:** siempre por el eje del pasillo hasta z ≈ 3 y recién ahí doblan. Nunca de costado, nunca dos en el mismo lugar. En P4b, 0,45 s por auto, con distancia. Las ruedas giran.
- **Continuidad:** orden de los autos en `fuentes.md`. En P4 el pasillo tiene solo el azul y el blanco. En Q3 están los cinco; en Q5, ninguno salvo el azul.

## Fondo y paleta
Los últimos talleres son interiores: navy claro (`taller-hoy-paso`), navy arriba y zócalo crema (`taller-mas-o-menos`), crema con paño navy (`taller-la-traje-yo`). Este es **exterior: medianeras crema, techos navy, piso gris claro y la pared del fondo entera en verde de marca**. Cielo celeste liso; en Q5, crema cálido.
Verde también en la interfaz, las chapitas y los números del piso. Rojo apagado `#c7655b` solo en el rótulo de P4b y en "Va a tapar a 4".
Recurso principal: la grúa, tres veces igual (lleno / lleno otra vez / vacío).

## Sonido
La música se corta en las pausas de P4, P5 y Q5. Salvo aviso, todo está en `taller-la-de-diez/assets/sfx`.
| acción | SFX |
|---|---|
| Grúa | `whoosh.mp3` / cortes `whoosh-short.mp3` |
| Lata revuelta / llave del bolsillo / llave en el gancho | `llaves.wav` + `k-metal-click.wav` / `llaves.wav` corta / `k-metal-click.wav` |
| Autos que salen / que entran | `auto-pasa.wav`, `motor.mp3` bajo / `auto-entra.wav`; el azul en Q1, `bsb-marcha-atras.wav` corta |
| Walter empuja / manos en el capó | `k-cloth_1.wav` y pasos `paso-0..4.wav` / `k-chapa-pesada.wav` muy baja |
| Rótulo de plata / final de P5 | `glitch-1.mp3` / `stinger.wav` |
| Aviso "Va a tapar a 4" / autos que caen en su lugar / Walter en el 1 | `notification.mp3` / `k-tick-1.wav` × 5 / `cero.mp3` |
| Pasos de Óscar y faros (Q5) | `paso-0..4.wav` / `k-tick-1.wav`, y silencio |
| Ambiente | `calle-tramo.wav`, bajo |

## Riesgos para construcción
- **La grúa pasa por encima de los personajes.** Que no atraviese la cabeza de nadie: sube antes de avanzar. Si no sale limpia en 0,8 s, corte seco con whoosh.
- **`CAM_0`: lugar para dos y un auto entre medio.** El cuadro mide ~1,5 m de ancho a esa distancia. Si se tapan, separar los cuerpos hasta que el hombro de afuera toque el borde, y nunca tapar la trompa.
- **Walter empujando:** manos apoyadas en la chapa, sin atravesarla; cuerpo inclinado (`inclina` ~0,35) y pasos cortos. Si no queda bien, plano más cerrado: cara, manos y papel.
- La mano de Óscar que saca la llave: no mostrar el bolsillo. Baja la mano fuera de cuadro y vuelve con la llave.
- El beige contra las medianeras crema: oscurecer un poco el auto (`0xcbb78c`) o la sombra de la pared.
- El azul a las 20:00 no puede quedar negro: los faros ayudan, y la pared verde detrás lo recorta.
- Sin número en el piso en la parte 1: si se ven, parece que el sistema ya estaba.
- El rótulo dice "Va a tapar a 4" (no "Tapa a 4"): el pasillo está vacío todavía.

## Portada
Cuadro limpio propio (`fondo_limpio`, sin rubro, burbujas ni logo): los dos de P1, con la cámara más alta que `CAM_0` (≈ y 3,2) para que se vean los techos en fila atrás y el blanco contra el verde. Caras en la mitad de arriba: Walter estira el cuello, Óscar señala para atrás.
`chica` "Tu auto está pronto." · `grande` "¿El del fondo?" · `sello` "TALLERES" · acento y sello `#5ce611` · fondo `#0b1220` · velo "11,18,32". Copiar el `portada.json` de `taller-hoy-paso` y cambiar `t`, los textos y `escala_grande`.
No mostrar a Walter empujando ni el auto azul: queman los remates.
