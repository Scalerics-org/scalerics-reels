# dist-armado · plan · DISTRIBUIDORAS, dolor + solución (3D real), ~45 s

**De qué trata.** Martes, 7:40, el muelle de la Distribuidora Rubén. Darío, el armador, arma dos pedidos a la vez a la
carrera (un remito en cada mano) mientras el Ruso toca bocina con el camión en marcha. Rubén, desde la baranda de la
oficina vidriada, con el mate: **"Darío, ¿está todo?"** / **"¡Todo, jefe!"**. En el pasillo 4, el ARROZ y el ACEITE vienen
en la misma caja kraft, en estantes vecinos: el que mira ve la mano de Darío ir a la de al lado. Los dos pallets suben
cruzados. 11:20, la rotisería: Graciela abre la caja con el cúter: **"Rubén, me llegó todo."** / pausa / **"Todo
aceite."**. Rubén baja: **"Darío. ¿Estaba todo?"** / **"Todo, jefe."** / pausa / **"Cambiado. Pero todo."** (rótulo de
las flechas cruzadas). Vibra el celular: Súper Héctor, sentado arriba de diez cajas de arroz en la vereda: **"Rubén, el
arroz me lo quedo."** (Rubén larga el aire) / **"Con descuento."** / **"¿Descuento de qué?"** / **"De no haberlo
pedido."** (rótulo: flete de vuelta $ 4.200 · nota de crédito a Héctor 10 % · la mañana de Rubén). Cartel **"Un sistema de
armado más tarde…"**. Parte 2: 7:20, Darío con la tablet y el lector: el pedido de Graciela con pasillo y estante, escanea
una caja de B-3 y la tablet se pone roja (**"El de al lado."**), escanea B-2 y 10 de 10 ✓; el pedido de Héctor con una
caja de menos no se puede cargar hasta que aparece; el mismo "¿Está todo?" / "¡Todo, jefe!" y Rubén, mirando el celular:
**"Ya lo vi."** (22 de 22 ✓, 2 atrapados); 11:20, el remito exacto en el celular de Graciela y **"Todo arroz."**; Héctor,
con todo perfecto, igual: "¿Me hacés descuento?" / "¿Descuento de qué?" / **"De haberlo pedido."** / **"No."** (y el
panel del mes en el monitor). Cierre: Rubén a cámara, **"Comentá ARMADO y te mando cómo funciona para tu
distribuidora."**

- **Producto: sistema a medida de armado de pedidos.** (1) El armador ve cada pedido en la **tablet** con **pasillo y
  estante** de cada producto (plano del pasillo con el estante prendido). (2) **Escanea cada caja** con el lector: tilde
  verde y el contador "n de 10"; si es otro producto, **aviso rojo** con el nombre de lo que escaneó y dónde está lo
  correcto. (3) **Incompleto no se carga:** el botón "Cargar al camión" queda gris con candado hasta que el pedido da
  completo. (4) **Al cliente le llega el remito** de lo que se cargó, en el celular. (5) **Panel del dueño:** pedidos de
  hoy escaneados, errores atrapados antes del camión, devoluciones por armado del mes. **No es agente de IA**: no se lo
  llama así en ningún lado; tampoco "bot". Se nombra en el cartel ("Un sistema de armado más tarde…"), en la línea chica
  final ("Pedidos escaneados caja por caja, antes del camión · scalerics.com") y en `descripcion.txt`. El cartel nunca
  dice "Scalerics".
  - No se promete: robots, balanzas, facturación automática ni que el sistema reubique la mercadería; Héctor sigue
    pidiendo descuento (el sistema no arregla clientes).
- **Estructura (estimada con las duraciones de `partes/voces.md` + pausas):** parte 1 **20,0 s** + cartel **2,4 s** +
  parte 2 **19,4 s** + cierre **3,6 s** = **~45,4 s**. Parte 2 + cierre = 23,0 s (**51 %**). 19 tomas, 23 parlamentos
  sonando (01, 02, 03 y 10 repetidos). **Si pasa de 46 s**, recortar en este orden: P2 (el inserto mudo, mínimo 2,3 s),
  Q2 (mínimo 2,4 s), P3 antes de "me llegó todo" (mínimo 0,4 s de establecimiento); nunca la pausa antes de "Todo
  aceite." (≥ 0,5 s), ni la de "Cambiado. Pero todo." (≥ 0,6 s), ni el alivio de Rubén antes de "Con descuento." (≥ 0,4 s).
  Si aun así no entra, "Rubén, el arroz me lo quedo." se acorta a burbuja sin voz "Me lo quedo." sobre el alivio.
- **Nadie queda mal parado:** Darío trabaja rápido y bien, y tiene razón (salió todo); el problema son dos cajas iguales
  en estantes vecinos, dos remitos en papel y una bocina. Graciela es cordial y seca. Héctor es la picardía amable del
  cliente de siempre. Rubén pregunta lo que pregunta todo dueño, y en la parte 2 le dice "No." con media sonrisa.
- **Proyecto 3D: copiar `gen.mjs`, `assets/tres.js`, `assets/personajes.js` y los scripts (`medir.py`, `medir-sfx.py`,
  `prev.mjs`, `snap.sh`, `hojas.sh`, `paso10.sh`, `partes/procesar.sh`, `reintentar.sh`, `medir-tomas.sh`) de
  `reels/dist-camion`**: es el único que ya tiene todos los sets de este reel (depósito con racks y pallets, muelle `MUE`
  con el camión `crearCamion` y la zorra `crearZorra`, el Ruso al volante `RUSO_C`, la rotisería de Graciela `GRA` con el
  spiedo, la vereda de Súper Héctor `SUPER` con toldo y cajas, la oficina vidriada de Rubén con la baranda, la pantalla
  partida rotisería/oficina, `crearCel`, globos, rótulos y guías). Traer de `reels/dist-vencido/assets/tres.js`: la tablet
  `TAB`/`dibujarTab` (canvas) y las etiquetas de caja `crearEtiqueta`/`dibujarEt`. Traer de `reels/dice-cuarenta/assets/
  tres.js`: Darío (`operario`, l. 583, con la gorra navy de visera verde de la l. 606, y `poseOperario`). Podar del
  dist-camion lo que no va: Cafetería Marta, la rambla y la cabina en ruta, la hoja de ruta, el mapa y la firma.

## Voces
Ver `partes/voces.md`. Rubén Algenib · Darío **Schedar** (nueva para él) · Graciela Gacrux · Héctor Sadaltager · cartel
Rasalgethi (toma nueva). 01-ruben, 02-dario, 03-graciela y 10-ruben se reusan en la parte 2 (mismo audio, callback).

## Personajes
- **Rubén = `ELENCO.ruben`** (NO `almacenero`): camisa navy arremangada, bigote, panza, el mate (`crearMate`) en la mano.
  P1 arriba en la baranda, relajado; P3 en la oficina con el celular al oído, el mate se le queda a medio camino
  (`sorpresa` chica); P4 bajó al depósito, cara quieta (`resignado`) mientras Darío remata; P5 larga el aire (`sonrisa`
  chica, hombros que bajan) y se congela en "Con descuento." (`incredula`). Parte 2: Q3 no mira a Darío, mira el celular
  (`sonrisa`); Q5 "No." con media sonrisa, sin enojo; cierre a cámara en la baranda. `poseRuben`, `bigoteSegunCamara` y
  `herradura` de dist-camion.
- **Darío = el armador**: hay que **sumarlo al módulo** como `ELENCO.dario` copiando el `operario` de
  `reels/dice-cuarenta/assets/tres.js` (piel morena, pelo negro corto, bigote negro, camisa navy3 de manga larga con cuello
  verde, gorra navy de visera verde), **con `parpadeoCada` normal** (allá era 999 porque no hablaba) y boca animada con
  `hablar`. Siempre `concentrada` o `neutra`, nunca tonto: P1 a la carrera con la zorra (`crearZorra`) y dos remitos;
  P4 quieto, mira un remito y el otro, y remata con cara honesta (`neutra`, cejas apenas arriba); parte 2 con **la tablet
  sujeta al antebrazo izquierdo** y el **lector de mano** en la derecha. Revisar que la gorra no atraviese la frente al
  girar y que los remitos no atraviesen la cara.
- **Graciela = `ELENCO.clienta`** con el delantal crema (`poseGraciela`) en su rotisería con el spiedo (set de
  dist-camion P1): P3 cúter en la mano derecha, botella de aceite en la izquierda; Q4 el paquete de arroz.
- **Héctor = `ELENCO.hector`** en la vereda de Súper Héctor (set `SUPER` de dist-camion): P5 sentado arriba de la pila de
  cajas de arroz, celular al oído (`alOido` de dist-cuanto-vendimos); Q5 parado al lado de las cajas de aceite.
- **El Ruso = `ELENCO.ruso`**: al volante del camión, sin voz, toca bocina (la mano en el centro del volante) en P1-P2.
- Nico, Sofi, Marta y Patricia NO aparecen.

## Planos, objetos e insertos por beat
| beat | cámara | 3D | capa plana |
|---|---|---|---|
| **P1** 0-3,6 | General desde el muelle hacia adentro, a la altura del pecho: Darío y la zorra en primer plano (mitad inferior), los dos pallets, el camión a la derecha con la caja abierta, la baranda de la oficina con Rubén arriba a la izquierda. Grúa corta subiendo hacia Rubén en su línea; baja a Darío en "¡Todo, jefe!". Cuadro 0 ya con todo en escena y Darío en movimiento. | Muelle de dist-camion. **Zorra** con pallet a medio armar. **Dos pallets** con **cartón escrito a fibra** "GRACIELA" / "HÉCTOR" (canvas, Caveat) apoyado arriba. **Camión** con caja abierta, escape que vibra; el Ruso al volante. Darío con **dos remitos** (hojas crema A5, una en cada mano). Rubén en la **baranda** con el mate. | "DISTRIBUIDORAS" 130 px, chip "Martes, 7:40.". Burbujas Rubén / Darío. |
| **P2** 3,6-6,4 | Travelling detrás de Darío al pasillo 4; inserto del estante a ≥ 60 % del cuadro; contraplano rápido del muelle: los dos pallets suben, la persiana baja, el camión sale (cámara quieta, el camión cruza). | **Rack** del pasillo 4 con cartelito "PASILLO 4". Dos estantes vecinos con **cajas kraft idénticas** (CAJA_GEO de dist-camion), cada una con **etiqueta chica** (`crearEtiqueta`): "ARROZ · 10 × 1 kg" con un dibujito de grano crema y la ubicación "B-2" / "ACEITE · 12 × 900 ml" con una botellita y "B-3". **Se tienen que distinguir de cerca y confundir de lejos:** misma caja, misma franja navy, solo cambia la palabra y el dibujito. Los remitos en las manos de Darío: "GRACIELA · ARROZ 10 × 1 kg · 10" y "HÉCTOR · ACEITE 12 × 900 ml · 10". | Rótulo "Arroz y aceite: la misma caja, estante de al lado" (≤ 1,5 s). Guía al remito de Graciela ("ARROZ") cuando la mano agarra "ACEITE". Sin voz. |
| **P3** 6,4-10,0 | Pantalla partida horizontal (la de dist-camion): arriba la rotisería, plano medio de Graciela de frente; abajo la oficina, Rubén con el celular al oído. En "Todo aceite." la franja de arriba crece y la botella va a primer plano. | Rotisería de dist-camion (spiedo girando, pizarrón, mostrador). **Caja abierta** con las solapas levantadas y **botellas de aceite** de 900 ml (PET crema translúcido, tapa navy, etiqueta crema sin marca) asomando en grilla de 12; **cúter** con hoja plateada. Oficina: escritorio, monitor, termo. | Chip "Martes, 11:20.". Burbujas de Graciela. Nada encima de la pausa. |
| **P4** 10,0-14,6 | El depósito al pie de la escalera: plano de los dos, Rubén y Darío; plano y contraplano; primer plano de Darío para el remate (cara a ≥ 35 % del alto). | Darío con los dos remitos; Rubén con el celular y el mate. Al fondo, el hueco en el muelle donde estaban los pallets. | Burbujas. Después de "todo": rótulo rojo apagado con **dos flechas 3D que se cruzan** sobre los cartones GRACIELA / HÉCTOR: "Arroz de Graciela → a lo de Héctor · Aceite de Héctor → a lo de Graciela". Nunca encima de la burbuja del remate. |
| **P5** 14,6-20,0 | Vereda de Súper Héctor: plano medio, Héctor sentado en la pila de cajas. Corte a primer plano de Rubén en el depósito (alivio → congelado); vuelve a Héctor para "De no haberlo pedido."; stinger. | Set `SUPER` de dist-camion (toldo, vidriera, cajas). **Pila de 10 cajas kraft** con la etiqueta ARROZ a la vista, una abierta con **paquetes de arroz de 1 kg** (bolsitas crema con franja navy). Celular al oído. | Burbujas. Después del remate del remate, rótulo rojo apagado: "Flete de vuelta: $ 4.200 · Nota de crédito a Héctor: 10 % · La mañana de Rubén". `stinger`. |
| **Cartel** 20,0-22,4 | - | - | Time card verde con manchas y burbujas: "Un sistema" / "de armado" / "más tarde…". El de dist-camion con el texto nuevo. |
| **Q1** 22,4-27,4 | Pasillo 4, plano medio de Darío frente al rack; push-in a la tablet (inserto ≥ 60 %); corte a la mano con el lector apuntando la caja (haz rojo del láser como una línea fina en la etiqueta). | **Tablet** con funda navy sujeta al antebrazo con correa; **lector de mano** tipo pistola (cuerpo navy, gatillo, ventana roja adelante) con un **haz** que dibuja una línea sobre la etiqueta. Las cajas de B-2 y B-3. | Tablet: "Pedido 2318 · Rotisería Graciela" · "Arroz 10 × 1 kg · 10 cajas" · "Pasillo 4 · Estante B-2" + **plano del pasillo** con B-2 en verde. Escanea B-3: pantalla roja apagada "ACEITE 12 × 900 ml · No es de este pedido · Buscá en B-2" (glitch-1). Burbuja "El de al lado.". Escanea B-2: "Arroz ✓ 1 de 10" → contador rápido → "10 de 10 ✓". Rótulo "Cada caja se escanea · si no es, avisa". |
| **Q2** 27,4-30,4 | El muelle, el pallet HÉCTOR en la zorra; inserto de la tablet; el camión al fondo con la caja abierta esperando. | Pallet de aceite con 9 cajas (un hueco visible arriba); Darío trae la décima del rack. | Tablet: "Pedido 2319 · Súper Héctor · Aceite 12 × 900 ml · 9 de 10 · Falta 1 caja" (rojo apagado) y el botón "Cargar al camión" gris con candado → bip → "10 de 10 ✓ · Pedido completo" → botón verde "Cargar ✓". Rótulo "Incompleto no sube al camión". Sin voz. |
| **Q3** 30,4-33,6 | **El encuadre exacto de P1** (callback visible): misma grúa, mismos audios. Inserto del celular de Rubén (≥ 50 %). | Lo mismo que P1, pero Darío con tablet y lector en vez de remitos, y los cartones de los pallets reemplazados por **etiquetas impresas** con ✓ verde. | Burbujas en el mismo lugar que P1. Celular de Rubén: "Hoy · 22 pedidos · 22 escaneados ✓ · Atrapados antes del camión: 2". Burbuja "Ya lo vi.". |
| **Q4** 33,6-37,0 | **El encuadre de P3** (callback), sin pantalla partida (Rubén ya no tiene que estar al teléfono esperando); inserto del celular de Graciela. | Caja abierta con **paquetes de arroz**. | Chip "Martes, 11:20.". Celular de Graciela: "Distribuidora Rubén · Remito 2318 · Arroz 10 × 1 kg × 10 ✓ · Entregado 10:52". Burbujas "Rubén, me llegó todo." / "Todo arroz." en el mismo lugar y tamaño que P3. |
| **Q5** 37,0-41,8 | Vereda de Súper Héctor (el encuadre de P5), Héctor parado; corte a Rubén en la oficina, sentado, media sonrisa; push-in al monitor con el panel. | Pila de cajas de aceite con la etiqueta impresa y ✓. Monitor de la oficina. | Burbujas. Panel en el monitor (≥ 60 % del ancho al final del push-in): "Noviembre · 486 pedidos armados · Errores atrapados antes del camión: 23 · Devoluciones por armado: 0 · Fletes de vuelta: $ 0" (los ceros en verde, con `cero`). |
| **Cierre** 41,8-45,4 | Rubén a cámara en la baranda, plano medio; atrás el depósito ordenado y el camión saliendo. | Mate en la mano. | Tarjeta "Comentá" / "ARMADO" (recuadro verde) / "y te mando cómo funciona para tu distribuidora" · línea chica "Pedidos escaneados caja por caja, antes del camión · scalerics.com". Arranca sobre "Comentá". |

## Objetos nuevos (específicos, que no se confundan con otra cosa)
- **Caja de arroz vs. caja de aceite:** el chiste necesita las dos cosas a la vez: **iguales de lejos** (misma caja kraft,
  mismo tamaño, misma franja navy) y **distintas de cerca** (la palabra grande ARROZ / ACEITE en la etiqueta, el dibujito:
  granos o botellita, y la ubicación B-2 / B-3). En los insertos la etiqueta a ≥ 25 % del ancho.
- **Paquetes de arroz de 1 kg:** bolsita rectangular crema con la franja navy y "ARROZ 1 kg" (sin marca), un poco
  abultada (RoundedBox con los bordes de arriba sellados más finos).
- **Botellas de aceite de 900 ml:** PET crema translúcido (`transmission` baja o color plano claro), hombro y cuello
  angostos, tapa navy, etiqueta crema. 12 por caja en grilla 4 × 3.
- **Remitos de papel:** hojas crema A5 con renglones, "REMITO" arriba, el nombre del cliente y el renglón del producto en
  birome (canvas, Caveat); se doblan un poco en la mano.
- **Cartones de fibra en los pallets** (parte 1): "GRACIELA" / "HÉCTOR" en marcador negro sobre cartón kraft; en la parte
  2 los reemplaza una **etiqueta impresa** blanca con el número de pedido y ✓ verde.
- **Tablet del armador:** funda navy de goma con correa al antebrazo (como las de depósito), pantalla canvas en Lexend.
- **Lector de código de barras de mano:** pistola navy con gatillo y ventana roja; el haz es una línea roja corta sobre la
  etiqueta solo mientras escanea (0,2 s). Sin marca.
- **Cúter:** mango crema, hoja plateada.
- **Flechas cruzadas** (rótulo P4): dos flechas 3D rojo apagado que se cruzan en X sobre el muelle; salen en 0,6 s.
- Se reutiliza sin tocar: depósito, racks, pallets, muelle, camión, zorra, oficina vidriada con baranda, rotisería,
  vereda del súper, celulares (`crearCel`), globos, rótulos, guías, tarjeta, insertos de celular.

## Interfaz: reglas
- Pantallas canvas en Lexend, textos ≥ 36 px en el cuadro final; número de pedido, pasillo y estante en mono. Rojo
  apagado `#c7655b` SOLO para el problema ("No es de este pedido", "Falta 1 caja", las flechas cruzadas, el rótulo de
  plata); verde `#5ce611` para lo resuelto (✓, "10 de 10", "Cargar ✓", "Devoluciones: 0", ARMADO). Sin logos.
- Cada rótulo ≥ 1,2 s en pantalla, uno por vez, sin pisar burbujas ni caras.
- Coherencia de datos: Pedido 2318 = Graciela = Arroz 10 × 1 kg × 10 cajas = B-2; Pedido 2319 = Héctor = Aceite 12 ×
  900 ml × 10 cajas = B-3; los mismos en remitos (parte 1), tablet, celular de Graciela y panel. Hora: parte 1 sale 7:40;
  parte 2 arma 7:20 y sale antes; las dos llamadas 11:20; entrega 10:52.

## SFX (de `assets/sfx`; techo -31 LUFS por efecto, voz ≥ 6 LU arriba)
- Ambiente: depósito (eco grande) + `k-motor-bajo` del camión en marcha en P1-P2 y Q3; rotisería con el spiedo; calle en
  la vereda del súper.
- P1: `pop` (título, burbujas), **bocina** (CC0 nueva, ver `fuentes.md`) dos veces, ruedas de la zorra
  (`k-metal-pesado-0` bajo). P2: `whoosh-short` (travelling), `k-book_place_1` al apoyar cada caja, film
  (`k-cloth_1`), `k-chapa-pesada` (persiana del camión), motor que se aleja.
- P3: cúter cortando cinta (CC0 si no alcanza `papel-fuerte`), botellas (`k-tono` o vidrio CC0 suave), `vibra`. Silencio
  antes de "Todo aceite.".
- P4: pasos; nada encima de "Cambiado. Pero todo."; `glitch-1` suave con las flechas cruzadas.
- P5: `vibra`, calle; la música baja 0,5 s antes de "Con descuento."; `stinger` después de "De no haberlo pedido.".
- Cartel: `whoosh` + `pop` por palabra. Q1: bip de lector (CC0 o `k-tick-1`) por caja, `glitch-1` en el rojo, `ding` en
  "10 de 10". Q2: bip, `click-soft` (candado), `notification` (Cargar ✓). Q3: `vibra` + `notification`, persiana.
  Q4: cúter, `notification` (remito). Q5: `vibra`, `cero` en los ceros del panel. Cierre: `pop` (tarjeta).
- Música: la cama de los dist-*, cortada seca en el stinger; más llena en la parte 2.

## Portada (propuesta, ver portada.json)
Cuadro limpio de **P1** con cámara propia: Darío a la carrera con la zorra y los remitos en la mitad de arriba, los dos
pallets con los cartones, el camión y Rubén con el mate en la baranda. `chica` "Martes, 7:40." · `grande` "¿Está
todo?" · `sello` "DISTRIBUIDORAS". Alternativa: P3, Graciela con la botella de aceite en alto frente a la caja abierta.

## Riesgos para el constructor
- **El cambio de caja tiene que leerse en el celular**: el inserto de P2 con las dos etiquetas a ≥ 25 % del ancho cada
  una y la guía al remito; si el que mira no ve que la mano va a ACEITE, "Todo aceite." llega como sorpresa y no como
  ironía (igual pega, pero pierde). Probarlo en snapshot a 360 px de ancho.
- "Darío", "aceite", "armado", "descuento": verificar el "oyó:" (voces.md).
- Continuidad: los cartones a fibra solo en la parte 1, las etiquetas impresas solo en la parte 2; la tablet y el lector
  solo en la parte 2; en P4 el muelle ya sin los pallets; el Ruso siempre en la cabina.
- Héctor sentado en las cajas: que no se hundan ni floten; las cajas apiladas con la etiqueta ARROZ de frente.
- Darío con tablet en el antebrazo y lector en la otra mano: que la correa no atraviese la manga y el lector no atraviese
  la tablet al escanear.
- Parte 1 con 11 parlamentos en 20 s: tomas rápidas (atempo hasta 1,12) y burbujas cortas.
