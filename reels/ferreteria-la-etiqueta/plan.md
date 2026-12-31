# ferreteria-la-etiqueta · plan · FERRETERÍAS, dolor + solución (3D real), ~51,6 s estimados

**De qué trata.** La etiqueta dice $ 540 y la caja 820. "Vale lo que dice la etiqueta." El tema es que abajo hay otra, y otra, hasta llegar a la primera, en nuevos pesos: "Uh. Subió." Parte 2: la lista se carga una vez, cambian 38 etiquetas y abajo hay madera. La primera quedó en un marco, y Susana la quiere pagar.

- **Producto:** sistema de precios a medida. Qué hace y qué no se promete: `fuentes.md`.
- **Estructura:** parte 1 21,9 s + cartel 2,4 s + parte 2 24,3 s + cierre 3,0 s = 51,6 s. Parte 2 + cierre = 27,3 s (**53 %**).
- **Si la parte 1 pasa de 22,5 s:** 1) la 06 queda en "Seguí, seguí."; 2) el "$ 98" pasa en 0,3 s; 3) sale la voz de la 12 y queda la uña de Rulo.
  **Si se alarga la parte 2:** 1) sale el plano de la tira en Q1; 2) sale la 19 "¿No baja más?". Tope: 52,5 s, sin bajar del 51 %.
- **No se tocan:** 540 y 820 en el cuadro 0; los 0,8 s de silencio con N$ 18.000; la pausa antes de "Me llevo este."; el rótulo de plata (≥ 2,2 s); "Cambian 38" (≥ 1,2 s quieto); la madera (≥ 0,7 s); la pausa de 0,9 s con el billete.
- **Regla de oro:** nadie discute. Gustavo sostiene su palabra; Susana es educada y literal.

## Voces (Gemini TTS)
| id | voz | texto | dónde | tono |
|---|---|---|---|---|
| 01-susana | Vindemiatrix | Acá dice otro precio. | P1 y Q4 (mismo audio) | avisa, amable |
| 02-gustavo | Alnilam | Vale lo que dice la etiqueta. | P1 y Q4 (mismo audio) | firme, con orgullo tranquilo |
| 03-susana | Vindemiatrix | ¿Cuál? | P2 | duda sincera |
| 04-gustavo | Alnilam | La de arriba. | P2 | obvio, seco |
| 05-susana | Vindemiatrix | Ahora es esta. | P2 | informa |
| 06-rulo | Achird | Seguí, que llevo dos. | P3 | entusiasmado, bajito |
| 07-susana | Vindemiatrix | Uh. Subió. | P4 (remate) | decepción chica |
| 08-gustavo | Alnilam | Nuevos pesos. | P4 | bajito, emocionado |
| 09-nahuel | Zubenelgenubi | ¿Nuevos? | P4 | no entiende |
| 10-gustavo | Alnilam | Viejos. | P4 | seco |
| 11-susana | Vindemiatrix | Me llevo este. | P4 (remate) | dulce, decidida |
| 12-rulo | Achird | A ver el taladro. | P5 (remate) | curioso, para sí |
| 13-narrador | Rasalgethi | Una sola etiqueta más tarde. | cartel | caricaturesco |
| 14-nahuel | Zubenelgenubi | ¿Cambio las mil doscientas? | Q1 | resignado |
| 15-gustavo | Alnilam | Treinta y ocho. | Q1 | leyendo, cómodo |
| 16-susana | Vindemiatrix | Acá dice lo mismo. | Q3 | casi decepcionada |
| 17-susana | Vindemiatrix | ¿Y abajo? | Q3 | esperanza |
| 18-gustavo | Alnilam | Madera. | Q3 | seco |
| 19-rulo | Achird | ¿No baja más? | Q3 | última ilusión |
| 20-gustavo | Alnilam | ¿No tenés más chico? | Q4 (remate final) | de rutina, muy serio |
| 21-gustavo | Alnilam | Comentá ETIQUETA y te mando cómo funciona. | cierre | a cámara, cálido |

21 tomas, 23 líneas oídas. La 01 y la 16 se eligen **juntas**: misma música, cambia el final. La 02 tiene que servir para los dos momentos: sin enojo. Las de una palabra (03, 09, 10, 18), por claras y secas. Tonos de Gustavo y Susana: `ferreteria-que-blanco/partes/lineas.tsv`; de Nahuel: `ferreteria-cosito/partes/lineas.tsv`; de Rulo: `ferreteria-gremio`. Medir cada toma una sola vez.

## Plano por plano
**El encuadre madre `CAM_E0` (P1 = Q3; Q4 parecido, corrido hacia la caja).** Más cerca que el `CAM_0` de la base (a 4 m la etiqueta no se lee): desde el lado del cliente, a ~1,9 m, fov ~45, unos 0,95 m de ancho en cuadro. El 9:16 en dos pisos:
- **abajo (y 900-1400):** la etiqueta a la izquierda y el visor de la caja a la derecha;
- **arriba (y 380-900):** Susana de 3/4 a la izquierda, Gustavo de frente a la derecha, Rulo chico entre los dos, atrás de ella.

Burbujas ≥ 48 px; chips ≥ 44 px; rótulos ≥ 46 px; interfaz ≥ 44 px y el dato clave ≥ 120 px. "$ 540" ≥ 110 px y "820" ≥ 90 px en el cuadro 0, medidos en el cuadro final.

| beat (s) | encuadre y acción | pantalla y capa plana |
|---|---|---|
| **P1** 0-4,4 | `CAM_E0`, push-in lento (2,0) · medio de Gustavo: visor, etiqueta, 02 (2,4) | "FERRETERÍAS" ≥ 120 px hasta 1,5 s, después el chip |
| **P2** 4,4-9,4 | Inserto `CAM_ET`, la etiqueta llena el ancho: despega 1 → $ 380 (1,1) · Susana con la etiqueta en la mano, 03 (0,8) · Gustavo, 04 (1,1) · `CAM_ET`: despega 2 → $ 220, 05 encima (2,0) | Número ≥ 260 px en `CAM_ET`. Burbuja sin tapar el número |
| **P3** 9,4-12,0 | Rulo asomado sobre el hombro de Susana, 06 (1,5) · `CAM_ET`: despega 3 → $ 98, despega 4 (1,1) | - |
| **P4** 12,0-19,0 | `CAM_ET`: N$ 18.000, quieto (0,8) · y 07 en off (0,9) · plano a tres: Gustavo se acerca, 08; Nahuel asoma, 09; 10 (2,8) · primer plano de Susana: pausa y 11 (2,0) · Gustavo, sin parpadear (0,5) | Rótulo crema "N$ 18.000 de 1992 = $ 18 de hoy" desde "Nuevos pesos.", 1,6 s |
| **P5** 19,0-21,9 | Medio de Gustavo y la caja: 820 → 540 · atrás, Rulo rasca la etiqueta del taladro, 12 | Rótulo rojo apagado desde el corte |
| **Cartel** 21,9-24,3 | - | "Una sola" / "etiqueta" / "más tarde…" |
| **Q1** 24,3-31,3 | Nahuel con los rollos, Gustavo con la tablet, 14 (1,8) · tablet a pantalla llena, 15 al final (2,5) · segunda pantalla (1,8) · la tira que sale (0,9) | Chip. "Cambian 38" ≥ 200 px. "Debajo del costo: 1" en rojo apagado, después verde |
| **Q2** 31,3-34,4 | `CAM_ET` con el riel: sale 820, entra 900 (1,5) · la caja y la tablet saltan juntas a 900 (1,6) | Chips "Martes, 7:20." y "7:30". Rótulo verde |
| **Q3** 34,4-41,0 | `CAM_E0` idéntico, 16 (2,2) · `CAM_ET`: la etiqueta sale, madera, 17 (1,4) · Gustavo, 18 (1,0) · Rulo, 19, y Nahuel la repone (2,0) | Chip. "900" y "900" a la vista |
| **Q4** 41,0-48,6 | Corrido hacia la caja, con el marco entre los dos: 01 (1,7) · Gustavo, el marco desenfocado atrás, 02 (1,8) · inserto del billete en el mostrador (1,2) · Gustavo: billete, marco, billete; pausa y 20 (2,3) · plano a dos, quietos (0,6) | El marco "N$ 18.000" ≥ 90 px. "100.000" ≥ 200 px en el inserto |
| **Cierre** 48,6-51,6 | Gustavo a cámara, el exhibidor al lado; push-in suave | Tarjeta del guion |

**Prueba sin sonido:** 540 contra 820 → 380, 220, 98 → N$ 18.000 = $ 18 → otro rascando → "Cambian 38" → 900 y 900 → madera → el marco y un billete viejo → "¿No tenés más chico?".

## Pantallas (textos exactos)
1. **Lista:** "Lista del proveedor · cargada ✓" · "1.200 productos" · **"Cambian 38"** · "Candado 50 mm · $ 820 → $ 900" · "Rige: mañana, 7:30" · "Caja ✓ · Mostrador ✓" · botón "Imprimir 38 etiquetas".
2. **Costo:** **"Debajo del costo: 1"** · "Canilla de jardín" · "Cuesta $ 480 · Se vende a $ 450" → "Nuevo precio $ 690 ✓".
3. **Tablet del mostrador (Q2):** "Candado 50 mm" · "$ 820" → "$ 900".
4. **Visor de la caja:** 820 · 540 (P5) · 820 → 900 (Q2) · 900.

## Objetos 3D
**Base: copia de `reels/ferreteria-que-blanco`** (`partes/src/01` a `07`, `personajes.js`, `gen.mjs`, `mk.sh`, `pk.sh`, `snap.sh`, `full.sh`, `paso10.sh`). Ya tiene a Gustavo (con el chaleco arreglado) y Susana, el mostrador `MOS`, `TABLET`, `txt`, `crearMano` (pose "pinza"), `crearManoAbierta`, `ponerMano`, `crearRotulo`, globos y `PLANOS`.
- **Traer:**
  - Rulo: `ferreteria-gremio/assets/tres.js` ~631, con el bloque de los tiradores que sigue, y `ELENCO.rulo` (`ferreteria-gremio/assets/personajes.js:167`) con su peinado `rulosCortos` (~535), que **no está** en el `personajes.js` de la base: hay que copiar los dos bloques.
  - Nahuel: `NAHUEL` y su `mkP`, `ferreteria-cosito/assets/tres.js` ~643-645; poses en ~844.
  - La caja registradora: `REG`, `ponerVisor`, `ferreteria-gremio/assets/tres.js` ~300-322. **Agrandar el visor** (0,30 × 0,13) y ponerlo hacia el cliente.
  - El billete: `crearBillete` (ya está en el `personajes.js` de la base, ~1611, genérico), con "100.000" más angosto y el renglón "NUEVOS PESOS" (ver `fuentes.md`, Marcas).
- **Sacar:** casillero de blancos, tarros, tapas, rodillo, el living, la foto, Graciela.
- **Nuevo, poco:**
  - **El exhibidor:** tablero de madera de ~0,5 × 0,45 m sobre el mostrador, seis candados en ganchos y abajo el riel de la etiqueta. Un candado = caja redondeada + medio toro.
  - **LA PILA (lo primero que hay que probar):** cinco etiquetas de 0,28 × 0,16 m, y abajo un taco de ~3 cm con el canto rayado de capas (textura). Las que se despegan son planos con 24 segmentos que se enrollan sobre un cilindro según `k` (0 → 1), de derecha a izquierda, agarrados por `crearMano(piel, "pinza")`. Todo función de `t`. Al terminar, la etiqueta queda en su mano o sobre el mostrador. Cada capa un poco más amarilla; la última, con números a mano en marcador navy.
  - **El riel** (parte 2): canaleta navy con una sola etiqueta que se desliza. Atrás, madera.
  - **El marco:** madera, fondo crema, la etiqueta de N$ y la chapita "La de papá". Atrás de la caja, sin ningún producto cerca.
  - **La etiqueta del taladro** en un segundo exhibidor (caja con mango y mecha), solo en P5.
  - **Dos rollos y la tira de etiquetas:** cilindros y un plano.
- **Continuidad:** las etiquetas despegadas quedan sobre el mostrador hasta el cartel. El marco no existe en la parte 1; en la parte 2 está desde Q1, sin que nadie lo mire. En Q2 el riel muestra 820 antes de 900.

## Fondo y paleta
Las últimas ferreterías fueron navy claro con tarros y madera con luz de calle. Esta: **pared crema lisa con un tablero perforado navy oscuro atrás del mostrador** (herramientas colgadas, pocas y grandes), mostrador de madera. Las etiquetas, blancas a amarillentas sobre el riel navy: el contraste está en el número. Verde `#5ce611` en la parte 2 (la franja de la etiqueta nueva, los tildes). Rojo apagado `#c7655b` solo en el rótulo de P5 y en "Debajo del costo".
Recurso principal: el número gigante que cambia al despegarse.

## Sonido
La música se corta cuando aparece N$ 18.000 y en la pausa del billete.
| acción | SFX |
|---|---|
| Cada despegada, un poco más larga que la anterior | `bsb-rasga.wav`, `bsb-rasga2.wav` (`ferreteria-gremio`) |
| La uña de Rulo | `bsb-rasga2.wav`, recorte corto y bajo |
| Teclas de la caja / pitido del visor | `bsb-teclas.wav` / `k-tick-1.wav` |
| Tablet / tildes / tira | `click-soft.mp3` / `cero.mp3` / `bsb-impresora.wav` |
| El riel entra y sale / billete | `k-plastico.wav` / `papel.wav` |
| Rótulo de plata / fin de P5 / cortes | `glitch-1.mp3` / `stinger.wav` / `whoosh-short.mp3` |
| Ambiente | `calle-tramo.wav`, muy bajo |

## Riesgos para construcción
- **El cuadro 0 tiene mucho:** dos números, dos caras y el rubro. Si no entra, sale Rulo (aparece en P3), nunca un número.
- **La despegada** tiene que verse como papel, no como un pop. Si el enrollado no queda bien: que la etiqueta gire desde el borde izquierdo con una curva fija.
- Los dedos no atraviesan la etiqueta. La burbuja nunca tapa el número.
- **"N$" tiene que leerse como N$**, con la N clara y separada: es la mitad del chiste.
- "Uh. Subió." va con el número en pantalla; no cortar a Susana antes.
- P4 tiene cinco líneas en 7 s: "Nuevos pesos." / "¿Nuevos?" / "Viejos." va pegado (≤ 0,25 s entre líneas), para poder pagar las dos pausas.
- **P5: el 540 en el visor se tiene que ver.** Es lo que deja claro que se cobró lo exhibido.
- En Q4 se tiene que leer el marco antes del billete.

## Portada
Cuadro limpio de P2 (~6 s, `fondo_limpio`, sin burbujas, chip ni logo), con cámara propia: Susana despegando la etiqueta de $ 540 con la de $ 380 asomando, y Gustavo atrás, mirando; todo en la mitad de arriba. No mostrar N$ 18.000: quema el remate.
`chica` "Acá dice otro precio." · `grande` "¿Cuál vale?" · `sello` "FERRETERÍAS" · acento y sello `#5ce611` · fondo `#0b1220` · velo "11,18,32". Copiar el `portada.json` de `ferreteria-la-medida` y cambiar `t`, textos y `nota`.
