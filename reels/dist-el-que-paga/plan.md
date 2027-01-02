> **r1 (02-01), manda sobre lo de abajo:** chips de Q1 y Q2 "Otro lunes, 17:00." y "Otro lunes, 18:04."; rótulo de P4 "6 días sin cobrar / $ 26.400 / y 2 vueltas de más: $ 8.400"; cierre "Sistema a medida: sabés / quién pagó antes de cargar" (r2); rótulo verde de Q4 arriba, fuera de la pila.

# dist-el-que-paga · plan · DISTRIBUIDORAS, dolor + solución (3D real), ~51,2 s estimados

**De qué trata.** "¿Está el que paga?" "No está." "¿Y vos quién sos?" "El que recibe." En la puerta hay un cartel: ATENDIDO POR SU DUEÑO, con su cara. "Hoy no." Va Rubén en persona: "Héctor." "No está." Parte 2: el total le llega al que paga, el día antes; el celular vibra en el bolsillo de Héctor. Al final un proveedor le pregunta lo mismo a Rubén: "El que cobra."

- **Producto:** sistema a medida de pago antes de la entrega. Qué hace y qué no se promete: `fuentes.md`.
- **Estructura:** parte 1 19,6 s + cartel 2,4 s + parte 2 26,2 s + cierre 3,0 s = 51,2 s. Parte 2 + cierre = 29,2 s (**57 %**). 78 palabras.
- **Tope: 53 s, sin bajar del 51 %.**
  **Si la parte 1 pasa de 21,5 s:** 1) en P2 sale el "No está." y Héctor niega con la cabeza; 2) el inserto del cartel baja a 1,0 s.
  **Si se alarga la parte 2:** 1) sale el plano de Héctor solo de Q2; 2) Q3 baja a 2,3 s.
  **Si queda en menos de 50 s:** alargar Q2 (el precio quieto) y la pausa de Q5. No estirar P1.
- **No se tocan:** "El que recibe." antes de los 6 s; el cartel a pantalla llena (≥ 1,0 s); la pausa de 0,9 s después de "Héctor."; el rótulo de plata (≥ 2,4 s); la mirada al bolsillo; la pausa antes de "El que cobra.".
- **Regla de oro:** nadie acusa a nadie. **Ningún personaje dice nunca "el dueño sos vos" ni "no querés pagar".** Lo dice el cartel. Héctor contesta siempre de buena fe, sin sonrisa pícara.

## Voces (Gemini TTS)
| id | voz | texto | dónde | tono |
|---|---|---|---|---|
| 01-ruso | Zubenelgenubi | ¿Está el que paga? | P1 y P2 (mismo audio) | de rutina, tranquilo; el peso en PA-ga |
| 02-hector | Sadaltager | No está. | P1, P2, P3 y Q4 (mismo audio) | amable, informa, cero picardía; cae |
| 03-ruso | Zubenelgenubi | ¿Y vos quién sos? | P1 y Q4 (mismo audio) | curiosidad sincera, sin desafío |
| 04-hector | Sadaltager | El que recibe. | P1 (remate) | como si fuera un cargo; cae |
| 05-hector | Sadaltager | Hoy no. | P2 (remate) | lo piensa y lo reconoce; corto |
| 06-ruben | Algenib | Héctor. | P3 | grave, saludo cansado; afirmación, no pregunta |
| 07-ruben | Algenib | Decile que vine. | P3 | le sigue la corriente, seco; de-CI-le |
| 08-hector | Sadaltager | Se va a alegrar. | P3 (remate) | cálido, sincero |
| 09-narrador | Rasalgethi | Un link de pago más tarde. | cartel | caricaturesco, arrastra "más taaarde" |
| 10-ruso | Zubenelgenubi | ¿El celular del que paga? | Q1 | completa un dato; PA-ga |
| 11-hector | Sadaltager | Me lo dejó. | Q1 (remate) | explica, natural; de-JÓ |
| 12-ruso | Zubenelgenubi | ¿Está el que recibe? | Q4 | **la misma música que la 01** |
| 13-hector | Sadaltager | El que paga. | Q4 (remate) | la música de la 04, pero orgulloso |
| 14-proveedor | Algieba | ¿Está el que paga? | Q5 | copia la 01 |
| 15-ruben | Algenib | No está. | Q5 | copia la 02, más grave |
| 16-proveedor | Algieba | ¿Y vos quién sos? | Q5 | copia la 03 |
| 17-ruben | Algenib | El que cobra. | Q5 (remate final) | copia la 04; la más seca del reel |
| 18-ruben | Algenib | Comentá PAGADO y te mando cómo funciona. | cierre | a cámara, cálido; co-men-TÁ |

18 tomas, 23 líneas oídas. Base de cada voz: `dist-los-cajones/partes/lineas.tsv`. El proveedor: "hombre uruguayo de 50 años, vendedor mayorista, tranquilo, de rutina".
- **Se eligen juntas** 01, 12 y 14; 02 con 15; 03 con 16; 04, 13 y 17. Si no suenan a la misma frase, se pierde la serie.
- **La 02 se oye cuatro veces:** es la toma más importante. Que no suene a mentira ni a burla.
- **Pronunciación:** frases de dos palabras: pedir silencio corto al principio y al final y no comerse la primera letra ("No", "Héctor"). La 06 es un saludo, no una pregunta. La "¿Y" de la 03 y la 16 suele perderse. En la 18 el medidor siempre oye "Comenta".
- Medir cada toma una sola vez.

## Plano por plano
**El encuadre madre `CAM_E` (P1 = P2 = P3 = Q1 = Q4 y, en el depósito, Q5):** de frente a la puerta del súper, cámara a ~1,55 m de alto y ~4,8 m, fov 46 (entran ~2,3 m de ancho). Izquierda, el que atiende (x ≈ -0,65); derecha, el que llega (x ≈ +0,65), girados unos 35° hacia la cámara. En el medio y un poco adelante, la pila baja de cajas. Atrás, **entre las dos cabezas**, el cartel de la puerta. Nadie camina ni se cruza: todos los cambios entran por corte.
Las burbujas van arriba de las cabezas y nunca tapan el cartel en P2.
Burbujas ≥ 48 px; chips ≥ 44 px; rótulos ≥ 46 px; interfaz ≥ 44 px, medidos en el cuadro final.

| beat (s) | encuadre y acción | pantalla y capa plana |
|---|---|---|
| **P1** 0-5,3 | `CAM_E`, push-in leve. 01 (1,2) · aire (0,15) · 02 (0,7) · aire (0,3) · 03 (1,1) · pausa (0,6) · 04 (0,9) · quietos (0,35) | "DISTRIBUIDORAS" ~98 px hasta 1,4 s, después el chip. Etiqueta con guía "12 cajas" desde 1,5 s |
| **P2** 5,3-10,6 | `CAM_E`. 01 (1,2) · aire (0,1) · 02 (0,7) · **inserto del cartel (1,3)** · miradas, pausa (0,7) · 05 (0,7) · quietos (0,6) | Chip. "Quedan 6". Cartel: letras ≥ 150 px |
| **P3** 10,6-16,9 | `CAM_E` con Rubén. quietos (0,3) · 06 (0,7) · pausa (0,9) · 02 (0,7) · asiente (0,5) · 07 (1,1) · pausa (0,5) · 08 (1,1) · quietos (0,5) | Chip. "Quedan 0", con la guía al piso vacío |
| **P4** 16,9-19,6 | `CAM_T`: medio de Rubén y el Ruso, de frente, el costado del camión atrás. Solo ojos y una respiración (2,7) | Rótulo rojo apagado: "$ 26.400" ≥ 130 px |
| **Cartel** 19,6-22,0 | - | "Un link" / "de pago" / "más tarde…" |
| **Q1** 22,0-28,6 | `CAM_E`. 10 (1,5) · aire (0,2) · celular del Ruso (1,9) · `CAM_E`: el bolsillo, miradas (1,2) · 11 (1,0) · quietos (0,8) | Chip. "El que paga" ≥ 80 px. El bolsillo: halo verde y rayitas de vibración |
| **Q2** 28,6-33,2 | Héctor de pecho, el súper atrás (1,1) · celular: aviso (1,9), toque (0,3), pagado (1,3) | Chip. "$ 26.400" ≥ 180 px · "Pagado ✓" ≥ 190 px |
| **Q3** 33,2-36,0 | Tablet, push-in | "14 pagados" ≥ 180 px |
| **Q4** 36,0-42,0 | `CAM_E`, igual que P1. 12 (1,2) · aire (0,15) · 02 (0,7) · aire (0,3) · 03 (1,1) · pausa (0,7) · 13 (0,9) · quietos (0,95) | Chip. Rótulo verde, 1,1 s antes del corte como mínimo |
| **Q5** 42,0-48,2 | `CAM_E` en el depósito. 14 (1,2) · aire (0,15) · 15 (0,8) · aire (0,3) · 16 (1,1) · pausa (1,0) · 17 (1,0) · quietos (0,65) | Chip y "Su proveedor" con guía |
| **Cierre** 48,2-51,2 | Rubén a cámara; push-in suave | Tarjeta del guion |

**Prueba sin sonido:** el que paga no está → "El que recibe" → el cartel con su cara → llega Rubén, "Héctor." / "No está." → las cajas 12, 6, 0 → $ 26.400 → el celular del que paga vibra en su bolsillo → Pagado → "El que paga." → el cartel con bigote → "El que cobra.".

## Pantallas (textos exactos)
1. **Celular del Ruso (Q1):** "Súper Héctor" · "El que recibe" / "Héctor ✓" · **"El que paga"** / "09• ••• •14" · [Mandar prueba] → "Enviada ✓".
2. **Celular de Héctor (Q2):** "Distribuidora Rubén" · "Tu pedido sale mañana" · "12 cajas de fideos" · **"$ 26.400"** · [Pagar ahora] · [Ya transferí] → **"Pagado ✓"** · "Lunes, 18:04".
3. **Tablet (Q3):** "Reparto del martes" · "16 pedidos" · **"14 pagados"** / "antes de salir" · "Súper Héctor · Pagado ✓" · "Pagan al recibir: 2".
4. **Cartel de la puerta (P2, 3D y a pantalla llena):** "ATENDIDO POR" / "SU DUEÑO" + el dibujo de Héctor. En el depósito, el mismo con el dibujo de Rubén.

## Objetos 3D
**Base: copia de `reels/dist-los-cajones`** (`partes/src/01` a `08`, `assets/personajes.js`, `mk.sh`, `pk.sh`, `snap.sh`, `pasada-snap.sh`, `paso10.sh`). Ya tiene a Rubén, Héctor y el Ruso, la vereda del súper, el depósito, los celulares y la tablet.
| cosa | archivo |
|---|---|
| Fachada `SUPER`, puerta, toldo, cartel | `dist-los-cajones/partes/src/02-lugares.js:64` y siguientes (`fm` = color del frente) |
| Depósito `DEP` | `dist-los-cajones/partes/src/02-lugares.js:4` (`PARED_M`, `PISO_M`) |
| Encuadre madre y planos | `dist-los-cajones/partes/src/07-escena.js`: `CAM_S` y `PLANOS` (`CAM_E` es `CAM_S` más lejos, sin nadie sentado) |
| Caja kraft `KB`, `crearCajaK` | `dist-una-caja/partes/src/02-lugares.js:72-75`, escalada a 0,7 (~0,39 × 0,31 × 0,29 m) |
| Camión `crearCamion`, medidas `CJ`, costado `ladoCamT` | `dist-una-caja/partes/src/02-lugares.js:88-113` |
| Ruso, Rubén, Héctor | `dist-los-cajones/partes/src/06-poses.js:28-31`; campera de Héctor `:53` |
| Celular en la mano `crearCel`, `crearSosten`, `crearManoToque` | `dist-los-cajones/partes/src/04-objetos.js:113`, `:139`, `:128` |
| Pantallas a cuadro lleno | `dist-los-cajones/partes/src/05-pantallas.js` (dibujos nuevos) |
| Burbujas, rótulos | `dist-los-cajones/partes/src/03-tarjetas.js:35`; ejemplos en `07-escena.js` |
| El proveedor: entrada nueva en `ELENCO`, copia de `hugo` | `dist-los-cajones/assets/personajes.js` (`hugo:`, línea 210) |

- **Sacar:** los cajones y todo lo hecho con ellos, la fruta, la rotisería, el bar, Graciela, Walter, Nico, la zorra, el mate.
- **Nuevo:**
  1. **El cartel del dueño (lo primero que hay que probar).** Chapa crema de ~0,75 × 0,85 m con borde navy, Lexend 900, colgada en la puerta a la altura de las cabezas. Abajo, un retrato plano de 5 o 6 formas: boina y lentes para Héctor; pelado y bigote para Rubén. Que en P1 se vea pero no se lea entero; en P2, a pantalla llena, es un lienzo aparte.
  2. **La pila:** (r1) 3 de frente × 4 de alto = 12; en P2, 3 × 2 = 6; una sola fila de fondo, para que se cuenten. "FIDEOS" de frente, sin marca. Altura ~0,95 m: no tapa las manos ni el bolsillo.
  3. **El bolsillo de Héctor:** pecho de la campera, lado de la cámara. Un rectángulo emisivo verde que asoma 2 cm y vibra con una onda fija en `t`. El celular no sale nunca del bolsillo.
  4. **El proveedor:** pelo canoso de costados **sin bigote**, chaleco verde apagado, camisa blanca. Que no se confunda con Rubén ni con Héctor.
- **Continuidad:** la pila nunca cambia de lugar. En Q1, el piso vacío. En Q5, la pila del depósito es otra: seis cajas lisas, sin "FIDEOS". Héctor lleva la misma ropa siempre. El Ruso tiene el celular en la mano solo en Q1.

## Fondo y paleta
`dist-los-cajones` fue todo crema; `dist-la-factura`, navy claro; `taller-mi-cunado`, salvia. Este: **frente celeste pálido `#b9cde0`, zócalo y cartel navy, toldo a rayas navy y crema, vereda crema.** Depósito de Q5: pared navy claro `#2a4066`, piso crema, para que se note el cambio de lugar con el mismo encuadre.
- La campera de Héctor hoy es del mismo celeste (`HEC_CAMP`): pasarla a **crema `#efeee5`** con cuello navy. La camisa navy de Rubén se pierde en Q5: contraluz fuerte, o aclarar la pared hasta que recorte.
- P4: el costado del camión, crema, con letras navy.
- Verde `#5ce611` en el bolsillo, las pantallas y el rótulo de Q4. En la parte 1, solo en los textos. Rojo apagado `#c7655b` solo en el rótulo de P4.
Recurso principal: el mismo encuadre seis veces; cambian las cajas y quién está parado.

## Sonido
La música se corta en la pausa de "Héctor." (P3) y no vuelve hasta el cartel; se corta otra vez en el bolsillo (Q1) y en la pausa de Q5.
| acción | SFX (todos en el repo) |
|---|---|
| Cortes de día | `whoosh-short.mp3` |
| El cartel de la puerta a pantalla llena | `k-book_place_1.wav` |
| Etiquetas "Quedan 6" / "Quedan 0" | `k-tick-1.wav` |
| Rótulo de plata / fin de P4 | `glitch-1.mp3` / `stinger.wav` |
| El bolsillo | `vibra.wav`, solo, sin nada más |
| Toques / "Enviada" y "Pagado" | `click-soft.mp3` / `cero.mp3` |
| Rótulo verde de Q4 | `pop.mp3` |
| Vereda / camión en P4 | `calle-tramo.wav`, muy bajo / `k-motor-bajo.wav`, muy bajo (`dist-una-caja`) |

## Riesgos para construcción
- **Que se vea que el del cartel es Héctor.** Boina y lentes iguales a los del modelo. Probarlo antes que nada, con el inserto al lado del encuadre madre.
- **Burbujas:** P1 tiene cuatro líneas en 5 s. Una por vez, del lado del que habla.
- **P1 y Q4 tienen que ser idénticos**: mismos lugares, misma cámara, misma pila. Lo mismo P2, sin que nadie salte.
- **El bolsillo:** si no se entiende en 0,5 s, push-in corto al pecho de Héctor en vez de agrandar el halo.
- **Q2, Héctor de pecho con el celular:** brazo pegado al cuerpo y la pantalla de espaldas a la cámara. La mano que toca va solo en la interfaz.
- **P4:** el camión está de costado y quieto, pegado atrás. No mostrarlo de culata, ni puertas, ni que arranque.
- **Q5:** los ojos de Rubén van al cartel, que está atrás: que gire un poco la cabeza, no solo los ojos.
- Héctor en el "No está.": cara abierta, cejas neutras. Una ceja pícara y queda como mentiroso.
- "Ya transferí" no lleva a "Pagado": en el reel se toca siempre [Pagar ahora].

## Portada
Cuadro limpio de P1 (~4,3 s, `fondo_limpio`, sin rubro, burbujas, etiqueta, chip ni logo), con cámara propia, más cerca: Héctor tranquilo, los brazos al costado, la pila de cajas adelante, y el Ruso mirándolo serio; todo en la mitad de arriba. El cartel de la puerta puede asomar desenfocado o tapado: si se lee, quema P2.
`chica` "Martes, 10:00." · `grande` "¿Y el que paga?" · `sello` "DISTRIBUIDORAS" · acento y sello `#5ce611` · fondo `#0b1220` · velo "11,18,32". Copiar el `portada.json` de `dist-los-cajones` y cambiar `t` y textos.
