# parrilla-lo-que-pida · plan · PARRILLAS, dolor + solución (3D real), ~52,4 s estimados

**De qué trata.** "¿Cuánto orégano lleva?" "Lo que pida." Y Fabián le acerca la oreja al bol: "No pide nada." El jueves Raúl está libre y Walter prueba: "Este no es." "¿Qué le falta?" "Raúl." Raúl vuelve en su día libre, de camisa de playa. El costo del entrecot también es "lo que pida" el carnicero. Parte 2: la mano de Raúl se pesa una vez y queda anotada; sale igual sin él y cada plato dice cuánto cuesta. Al final el bol por fin pide algo: "Que te vayas."

- **Producto:** sistema de recetas y costos a medida. Qué hace y qué no se promete: `fuentes.md`.
- **Estructura:** parte 1 20,8 s + cartel 2,4 s + parte 2 26,4 s + cierre 2,8 s = 52,4 s. Parte 2 + cierre = 29,2 s (**56 %**). **Tope: 53 s, sin bajar del 52 %.**
  **Si se pasa de 53:** 1) el arranque de Q2 baja de 0,8 a 0,4 s; 2) en Q3 la 20 va encima de la tablet; 3) sale la 06 ("¿Ajo?") y queda la burbuja muda.
- **No se tocan:** la oreja quieta (0,6 s) antes de "No pide nada."; la pausa antes de "Raúl." (0,5 s); la oreja al entrecot (0,6 s); el rótulo de plata (2,4 s: 0,9 + 1,5); el "12 g" quieto antes de la 15 (0,4 s); las dos orejas de Q4 (0,9 s cada una).
- **Regla de oro:** nadie hace un chiste. Raúl contesta en serio, porque para él es así. Fabián obedece al pie de la letra. Nadie se ríe del otro.

## Voces (Gemini TTS)
| id | voz | texto | dónde | tono |
|---|---|---|---|---|
| 01-fabian | Achird | ¿Cuánto orégano lleva? | P1 y Q1 (mismo audio) | aplicado, listo para anotar |
| 02-raul | Iapetus | Lo que pida. | P1, P5 y Q1 (mismo audio) | obvio, sereno, cayendo al final |
| 03-fabian | Achird | No pide nada. | P1 (remate) | informa, bajito, serio |
| 04-fabian | Achird | ¿Y el ajo? | P2 | con más dudas, bajito |
| 05-raul | Iapetus | Ahí te avisa. | P2 | tranquilizador, obvio |
| 06-fabian | Achird | ¿Ajo? | P2 (remate) | susurro, le habla al bol, con esperanza |
| 07-walter | Umbriel | Este no es. | P3 | extrañado, sin queja |
| 08-fabian | Achird | ¿Qué le falta? | P3 | servicial, preocupado |
| 09-walter | Umbriel | Raúl. | P3 (remate) | lo descubre al decirlo, con cariño |
| 10-fabian | Achird | ¿No estabas libre? | P4 y Q4 (mismo audio) | sorpresa suave, sin reproche |
| 11-raul | Iapetus | Estaba. | P4 (remate) | seco, resignado |
| 12-fabian | Achird | ¿Y este cuánto te cuesta? | P5 y Q3 (mismo audio) | curioso, de paso |
| 13-raul | Iapetus | El carnicero, Fabián. | P5 (remate) | paciente, explica algo obvio |
| 14-narrador | Rasalgethi | Una receta escrita más tarde. | cartel | caricaturesco, arrastra "más taaarde" |
| 15-fabian | Achird | Pide doce gramos. | Q1 (remate) | asombrado, lo lee |
| 16-raul | Iapetus | ¿Viste que pedía? | Q1 (remate) | orgulloso, ninguna sorpresa |
| 17-walter | Umbriel | Este es. | Q2 | aliviado; **la música de la 07** |
| 18-walter | Umbriel | ¡Vino Raúl! | Q2 | feliz, para que lo oiga |
| 19-fabian | Achird | Está libre. | Q2 (remate) | tranquilo, media sonrisa |
| 20-raul | Iapetus | Cuatrocientos diez. | Q3 | seguro, sin pensarlo |
| 21-raul | Iapetus | Pasaba. | Q4 | disimula; **la música de la 11** |
| 22-raul | Iapetus | ¿Qué te pide? | Q4 | curiosidad sincera |
| 23-fabian | Achird | Que te vayas. | Q4 (remate) | traduce, serio, bajito, con cariño |
| 24-raul | Iapetus | Tiene razón. | Q4 (remate final) | lo acepta, cayendo |
| 25-raul | Iapetus | Comentá RECETA y te mando cómo funciona. | cierre | a cámara, cálido; co-men-TÁ |

25 tomas, 30 líneas oídas; ninguna pasa de siete palabras. Base de cada voz: `parrilla-diez-minutos/partes/lineas.tsv`.
- **La 02 es la que más pesa:** se oye tres veces y tiene que servir para el orégano y para el carnicero. Sin pausa adentro y sin sonrisa.
- **Elegir juntas:** 07 con 17 · 11 con 21 · 03 con 23.
- **Pronunciación:** "pida" con la d clara (que no se oiga "pía"). "Pedía", acento en la i. "¿Y" al principio suele perderse. "¿Ajo?" y "Raúl." son una palabra: si el medidor no las oye, elegir por la onda; no volver a medir.
- Medir cada toma una sola vez.

## Plano por plano
**El encuadre madre `CAM_B` (P1 = P2 = Q1 = Q2a = Q4; P4, P5 y Q3 parten de ahí).** Nuevo, de frente a la mesada. Fabián a la izquierda y Raúl a la derecha, detrás; **el bol en el medio, adelante, ≥ 420 px de ancho, entre y 1000 y 1350**, la boca del bol hacia cámara para que se vea el verde. Caras ≥ 230 px. El frente de la mesada llena lo de abajo. En P4, P5 y Q3 el plato del entrecot va a la izquierda del bol, del lado de Fabián.
Burbujas ≥ 48 px; chips ≥ 46 px; rótulos ≥ 48 px y la plata ≥ 170 px; interfaz ≥ 46 px y el dato clave ≥ 200 px, medidos en el cuadro final.

| beat (s) | encuadre y acción | pantalla y capa plana |
|---|---|---|
| **P1** 0-4,4 | `CAM_B`, push-in leve. 01 (1,4) · 02 (0,8) · baja la oreja (0,35) · quieto (0,6) · 03 desde ahí abajo (0,9) | "PARRILLAS" ≥ 130 px hasta 1,4 s; después el chip. "No pide nada." ≥ 100 px |
| **P2** 4,4-8,0 | `CAM_B`. 04 (0,8) y 05 (0,9) · corte en el lugar: Fabián solo, el mentón al ras de la mesada (0,6) · 06 (0,5) · quieto (0,5) | Chip "40 minutos después." La burbuja "¿Ajo?", chica |
| **P3** 8,0-11,8 | La mesa de Walter de frente, Fabián de pie al lado, la cazuelita adelante. Mastica y se frena (0,3) · 07 (0,9) · 08 (0,9) · medio de Walter: pausa (0,5), 09 (0,5) · Fabián se desinfla (0,6) | Chip. "Raúl." ≥ 130 px |
| **P4** 11,8-14,4 | `CAM_B`. Raúl ya está ahí, echando orégano; un segundo para ver la camisa (0,5) · 10 (1,0) · 11 sin levantar la vista (0,6) | Chip. "Estaba." ≥ 110 px |
| **P5** 14,4-20,8 | `CAM_B` corrido hacia el plato. 12 (1,3) · 02 (0,8) · la oreja al entrecot (0,6) · medio de Raúl, 13 (1,2) · quieto, el rótulo en dos tiempos (2,4) | Rojo apagado; "$ 12.600" ≥ 190 px |
| **Cartel** 20,8-23,2 | - | "Una receta" / "escrita" / "más tarde…" |
| **Q1** 23,2-29,4 | `CAM_B` con la balanza. 01 (1,4) · 02 (0,8) · el orégano cae y el visor sube (1,1), push-in al visor · 15 (1,3) · 16 (1,0) | Chip. El visor ≥ 300 px de ancho, "12 g" ≥ 130 px. Rótulo verde |
| **Q2** 29,4-36,0 | `CAM_B`, Fabián y la tablet (0,8) · tablet llena (2,0) · el plano de P3: mastica (0,3), 17 (0,7), 18 (0,8), 19 (0,8), otro bocado (0,9) | Chip. "12 g" ≥ 380 px. Rótulo verde |
| **Q3** 36,0-41,6 | El plano de P5. 12 (1,4) con Fabián bajando · tablet llena (2,3) · medio a dos, 20 (1,3), Fabián se endereza (0,4) | Chip. "$ 410" ≥ 320 px |
| **Q4** 41,6-49,6 | `CAM_B`. Entra Raúl (0,5) · 10 (1,0) · 21 (0,6) · 22 (0,8) · la oreja (0,9) · 23 (0,8) · se miran (0,6) · baja Raúl, las dos cabezas a los lados del bol (0,9) · 24 (0,8) · se va (0,8) | Chip. "Que te vayas." y "Tiene razón." ≥ 110 px |
| **Cierre** 49,6-52,4 | Raúl de delantal a cámara, el bol al lado; push-in suave | Tarjeta del guion |

**Prueba sin sonido:** el bol, "Lo que pida." y la oreja → "40 minutos después.", "¿Ajo?" → "Este no es." / "Raúl." → camisa de playa, "Estaba." → la oreja al entrecot, $ 12.600 → el visor: 12 g → la tablet: 12 g → "¡Vino Raúl!" / "Está libre." → $ 410 → la oreja: "Que te vayas." → Raúl escucha: "Tiene razón."

## Pantallas (textos exactos)
1. **Visor de la balanza (3D, Q1 y Q2a):** "0 g" → "4 g" → "9 g" → **"12 g"**. Nada más.
2. **Tablet A (Q2):** "Chimichurri de Raúl" · "Para 1 litro" · "Orégano" · **"12 g"** · abajo, "Paso 3 de 6" · botón [Listo] (no se toca).
3. **Tablet B (Q3):** "Entrecot con papas" · "Te cuesta" · **"$ 410"** · "Antes: $ 368" · franja de aviso: "Subió $ 42. ¿Revisás el precio?". Entra primero el número (0,8 s solo); después, el resto.

Cuentas: 0,35 × 120 = 42 · 210 + 158 = 368 · 252 + 158 = 410 · 300 × 42 = 12.600.

## Objetos 3D
**Base: copia de `reels/parrilla-a-punto`** (`partes/src/00` a `06`, `assets/personajes.js`, `gen.mjs` y todos los scripts). Ya tiene a Raúl, Fabián y Walter, la mesa, el entrecot, la cazuelita y las pantallas. Editar siempre en `partes/src/`, nunca `assets/tres.js`. En `wip.sh`, cambiar el slug y la sesión.

| cosa | archivo y línea |
|---|---|
| El mostrador (se ensancha y pasa a ser la mesada) | `parrilla-a-punto/partes/src/01-head.js:211-218`; medidas `MOS`, `:128` |
| El chimichurri: perfil del bol (torno) y textura de la salsa | `parrilla-a-punto/partes/src/02-mundo.js:91-92`, dentro de `PRIMER` (`:84`) |
| El entrecot | `crearEntrecot`, `parrilla-a-punto/partes/src/02b-entrecot.js:73`; en plato, `06-render.js:13` |
| La mesa, los lugares y Walter sentado | `parrilla-a-punto/partes/src/02-mundo.js:4-18` (`ASI`) |
| Bocado en el tenedor, mano y puño | `parrilla-a-punto/partes/src/05-poses.js:56` (`COME`), `06-render.js:25-27` (`punoPos`, `apunta`), `01-head.js:393` (tenedor) |
| El pan en rodajas | `parrilla-a-punto/partes/src/02-mundo.js:84-90` (la panera, en `PRIMER`) |
| Pantallas llenas | `parrilla-a-punto/partes/src/03-pantallas.js:34-60` (`crearInserto`, `ponerInserto`) |
| Tablet y atril | `crearTablet`, `parrilla-a-punto/assets/personajes.js:1631`; atril, `02-mundo.js:49` |
| **El visor de la balanza** (`VIS`, `dibujarVis`) | `vete-cuanto-pesa/partes/src/t-obj.js:14-25`; cambiar "kg" por "g" |
| **Raúl de playa:** otra instancia con la ropa cambiada, como `hectorP` | `dist-licencia/partes/src/06-poses.js:94-96`; Raúl, `parrilla-a-punto/assets/personajes.js:148` |
| Sombrero de paja | `dist-licencia/partes/src/06-poses.js:114-115` (`crearSombrero`) |
| Lentes de sol | `taller-salgo-manana/partes/src/06-poses.js:19-24` (`crearLentesSol`) |
| Granitos que caen, con semilla | `corralon-portland/assets/tres.js:286-294` (`POLVO`, `ponerPolvo`) |

- **Sacar:** Susana, los celulares, las fotos del punto, la pinza, la cartera, los cortes crudos.
- **Nuevo:**
  1. **La oreja al bol (lo primero que hay que probar).** El truco: **no doblar a Fabián, bajarlo.** La mesada le tapa las piernas: toda la figura baja ~0,35-0,4 m, la cabeza se ladea ~0,9 rad y gira apenas a cámara. La oreja queda a un costado y arriba del borde, **a 4-6 cm, sin tocar**; los ojos, hacia arriba y a un lado, escuchando. Una sola función `escucha(per, punto, u)` que sirva para el bol, el entrecot y Raúl.
  2. **El bol:** loza crema, ~0,46 m de boca, con el torno de la cazuelita agrandado. La salsa, **verde con rojo y aceite**, hecha a esa escala (no estirar la textura de 256 px: lienzo de 1024), con 12-16 hojitas y trocitos de ajo en relieve. Cuchara de madera apoyada, fija.
  3. **El frasco "ORÉGANO":** vidrio con tapa navy y etiqueta crema. Siempre apoyado.
  4. **El orégano que cae:** 20-30 escamitas verde seco desde el puño de Raúl al centro del bol. Nadie agarra el frasco.
  5. **La balanza:** base chata debajo del bol y el visor inclinado hacia cámara, adelante. En P1 el bol está directo en la mesada; en Q1, 5 cm más arriba.
  6. **Pan mojado:** una rodaja chica con una mancha verde, en la punta del tenedor.
  7. **Camisa de playa:** navy claro `#3a5f96` con hojas crema, mangas cortas, sin delantal. El sombrero cuelga de la espalda o va puesto; si molesta a la oreja en Q4, sale.
- **Continuidad:** camisa de playa solo en P4, P5 y Q4. Delantal en P1, P2, Q1, Q3 y el cierre. Balanza y tablet solo en la parte 2. En P4 son las 21:40: la ventana, de noche; en P1 y Q1, de tarde.

## Fondo y paleta
Las últimas: verde botella (`ferreteria-no-lo-use`), frente celeste (`dist-el-que-paga`), vereda de noche con frente crema (`parrilla-diez-minutos`), crema con cortina navy (`tienda-por-privado`), salvia (`taller-mi-cunado`). Esta: **la cocina: azulejos navy `#16243d` con junta más clara hasta arriba, un estante crema con frascos lisos, mesada de madera clara y frente crema `#efeee5`.** El bol crema con el verde adentro se recorta contra el navy. Los azulejos, grandes (≥ 90 px) y sin brillo: los chicos tiemblan al comprimir.
Raúl lleva camisa navy debajo del delantal crema: contraluz fuerte, o aclarar la camisa a `#3a5482`. El salón de Walter: el de la base, con **pared navy claro `#2a4066` y mantel crema**.
Verde `#5ce611` en el visor, la tablet, los tildes y el cierre; el chimichurri, más oliva, para que no se confunda. Rojo apagado `#c7655b` solo en el rótulo de P5.
Recurso principal: la oreja contra el bol, en el mismo encuadre.

## Sonido
La música se corta en cada oreja (P1, P5, Q4 dos veces), en la pausa de "Raúl." y en los 40 minutos.
| acción | SFX |
|---|---|
| Ambiente de la cocina / el salón | `fuego-parejo.wav`, muy bajo / `salon.wav` |
| Baja la oreja | `k-cloth_1.wav` |
| El bol no dice nada | silencio; solo `fuego-parejo`, más bajo |
| La burbujita del final (glup) | `gota.wav` (`ferreteria-la-medida/assets/sfx`), una sola |
| 40 minutos después | `k-tick-1.wav`, dos, lentos |
| Tenedor y plato (P3, Q2) | `tenedor.wav`, `k-plato-000.wav` |
| La oreja al entrecot | `chisporroteo.wav`, muy bajo: el entrecot sí suena |
| Cae el orégano / sube el visor / 12 g | `k-cloth_2.wav`, bajo / `k-tick-2.wav` / `bsb-pip.wav` |
| Rótulo de plata / fin de P5 | `k-tono.wav` / `stinger.wav` |
| Tablet / aviso de suba | `cero.mp3` / `ding.mp3`, bajo |
| Raúl entra y se va | `paso-0..4.wav` |
| Cortes | `whoosh-short.mp3` |

## Riesgos para construcción
- **Si la oreja no se lee en el celular, no hay reel.** Probar P1 a 3,0 s antes que nada, achicado a 360 px de ancho: se tiene que entender "está escuchando al bol", no "se durmió" ni "está oliendo". Ayudan los ojos abiertos hacia arriba, una ceja alta y la mano detrás de la oreja (abierta, si no se hunde en la cabeza).
- **El pelo de Fabián no puede entrar en el bol ni tocarlo.** Un dueño lo va a mirar: higiene. Lo mismo con el entrecot.
- El cuerpo bajado no puede asomar por debajo ni por los costados de la mesada, y los antebrazos no la atraviesan.
- **P1 y Q4 tienen que ser la misma pose al píxel.** La comparación es el chiste.
- La camisa de playa se lee en menos de medio segundo o "Estaba." no pega. Si no alcanza, sombrero puesto.
- El entrecot de P5, entero y cocido, con las marcas de la parrilla: que no parezca una suela. Sin tira crema se confunde con pan.
- El visor no tapa el verde del bol ni las manos de Raúl.
- En Q4 las dos cabezas quedan una a cada lado del bol, sin tocarse. Si no entran, primero se endereza Fabián.
- La mano de Raúl al echar: puño hacia abajo, a 20 cm del bol, con giro de muñeca. Las escamas nacen debajo de los dedos, nunca adentro.
- Walter nunca habla con el pan tapándole la boca.

## Portada
Cuadro limpio de P1 (~3,0 s, `fondo_limpio`, sin rubro, burbujas, chip ni logo), con cámara propia más cerca: Fabián con la oreja al lado del bol, Raúl mirándolo muy serio; todo en la mitad de arriba.
`chica` "Lleva lo que pida." · `grande` "¿Qué te pide?" · `sello` "PARRILLAS" · acento y sello `#5ce611` · fondo `#0b1220` · velo "11,18,32". Copiar el `portada.json` de `parrilla-a-punto` y cambiar `t` y los textos. No mostrar la camisa de playa ni la balanza.
