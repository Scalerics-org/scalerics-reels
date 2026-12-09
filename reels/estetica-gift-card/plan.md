# estetica-gift-card · plan plano por plano · CENTROS DE ESTÉTICA, dolor + solución (3D real), ~43,2 s

**Estado (09-12, constructor):** voces, tiempos, gen.mjs, escena 3D (assets/tres.js), capas HTML, mezcla, fondo limpio y
portada.png hechos; check 0 errores; 3 pasadas de snapshots (ver NOTAS-constructor.md). 44,0 s, parte 2 + cierre 50 %.
Falta: revisión independiente, render y paso 10 (los hace el coordinador). Sin commits.

**De qué trata.** 23 de diciembre, 19:50, en "Lorena Estética" (el centro de la serie). Lorena con guantes, Carolina en la
camilla, la lámpara lupa prendida; el celular del carrito vibra con "¿Tenés gift card?". Walter asoma la cabeza por la
puerta: **"Lorena, ¿tenés gift card? Es para mi suegra."** Lorena, sin soltar la lupa: **"Vale, hacele una."** Vale
arranca una hoja de un block y escribe a birome "VALE POR UNA LIMPIEZA FACIAL + MASAJE ♥ · Vale". **"¿Te transfiero?"** /
**"Dale, dale."** Nadie anota nada; el block se adelgaza: 19 papelitos en diciembre. Marzo: Graciela (la suegra) en el
mostrador con el papelito arrugado: **"Lorena, ¿esto vale?"** / **"Lo firmó Vale."** / **"¿Y vale?"** / **"Vale,
¿vale?"** (Vale se encoge de hombros: transferencias sin nombre). Remate: **"¿Cuántos hicimos?"**: el block tiene 19
talones y en el mostrador hay 26 papelitos (una fotocopia, uno "Lorena Estétika", uno en crayola): pausa, **"Están dando
cría."** (7 × $ 2.800 = $ 19.600 que nadie pagó). Remate del remate: **"El mío es el original, eh."** y la fila entera
levanta su papelito ("¡El mío también!" × 5). Cartel **"Una tienda online más tarde…"**. Parte 2: el mismo 23 a las
19:50, los avisos "Gift card vendida ✓ · Pagada ✓" en el carrito, la misma asomada → **"Escaneá el código, Walter."**;
Walter compra en el celular (tratamiento, para quién, mensaje, pago); a Graciela le llega la gift card con código y
vencimiento: **"¡Ay, Walter! Con código y todo."**; marzo, el mismo "¿esto vale?" / "Vale, ¿vale?", Vale busca el código
en la tablet (Pagada ✓ · Sin usar ✓ → Canjear → Canjeada ✓) y asiente: **"Vale."**; el mismo "El mío es el original,
eh." → panel 26 vendidas · 26 cobradas · $ 72.800: **"Acá son todos originales."** Cierre: Lorena a cámara: **"Comentá
REGALO y te mando cómo funciona para tu centro de estética."**

- **Producto: tienda online de gift cards del centro** (es la tienda online de Scalerics con un producto "gift card"):
  el que regala entra desde un link o un código QR, elige el tratamiento (con su precio), pone para quién, de quién y un
  mensaje, y paga online; a la persona le llega la gift card por WhatsApp con su código y su vencimiento; en el local se
  busca el código (o se escanea) en la tablet, se ve si está paga, si ya se usó y quién la compró, y se canjea: queda
  "Canjeada ✓"; panel "Gift cards de diciembre" (vendidas, cobradas, canjeadas, sin usar) y la plata entra en diciembre.
  NO es agente de IA. El cartel dice "Una tienda online"; nunca "Scalerics".
- **Sin marcas:** "Lorena Estética" inventado; el pago en pantalla es un botón genérico "Pagar $ 2.800" → "Pago aprobado
  ✓" (sin logo de ninguna pasarela; "Mercado Pago o tarjeta" solo en `descripcion.txt`); el chat/gift card de Graciela
  es genérico (crema y navy, sin el verde ni el logo de WhatsApp; "WhatsApp" solo en el rótulo y en `descripcion.txt`);
  el banco del celular de Vale es una lista genérica "Transferencia recibida" sin logo; celulares y tablets sin logo;
  crayola, block y birome sin marca.
- **Sin datos de afuera** (ver `fuentes.md`): $ 2.800 la gift card "Limpieza facial + masaje" (precio del caso; la
  limpieza sola de la serie es $ 1.800), 19 hechos, 26 en el mostrador, 7 × $ 2.800 = $ 19.600, 26 vendidas × $ 2.800 =
  $ 72.800, 9 canjeadas, 17 sin usar, vence 30/06: todo del caso.
- **Estructura:** parte 1 **18,4 s** + cartel **2,6 s** + parte 2 **18,6 s** + cierre **3,6 s** = **43,2 s**. Parte 2 +
  cierre = 22,2 s (51 %). **Ojo con el largo:** tope 44 s. Si crece con las tomas reales, recortar primero el montaje de
  papelitos de P2 (0,8 s → 0,4) y el living de Graciela en Q2 (mínimo 2,2 s); nunca la pausa antes de "Están dando
  cría." (mínimo 0,5 s) ni el "Vale, ¿vale?" (es el chiste). Que parte 2 + cierre queden ≥ 50 %.
- **Base del proyecto: copiar `reels/estetica-te-toca`** (el más nuevo de la serie: `gen.mjs`, `prev.mjs`, `snap.sh`,
  `paso10.sh`, `medir.py`, `partes/reintentar.sh`/`procesar.sh`/`medir-tomas.sh`, `assets/tres.js` con el gabinete y la
  recepción, `assets/personajes.js` con lorena, vale, carolina, clienta = Graciela y walter). Sacar de su `tres.js` lo
  propio de te-toca (ficha de cartón, corcho con participaciones, celular con "¡Nos casamos!", tablet del carrito) y
  sumar lo nuevo de abajo.
- **Quién dice "Comentá REGALO": Lorena**, a cámara, en la recepción. **REGALO** en pantalla, en la voz y en la primera
  línea de `descripcion.txt`.
- **Nadie queda mal parado:** Walter compra a último momento, pero compra y paga (es el de siempre, querible). Graciela
  es honesta: el suyo ES el original y se ofende con razón. Las copias son ambiguas (una fotocopia, uno en crayola que
  parece de un nieto, uno mal escrito): no se acusa a ninguna clienta; la fila no tiene caras de pícaras, tiene caras de
  "¿y el mío?". Lorena se ríe de su propio sistema de papelitos ("Están dando cría."). Vale, cómplice y muda.

## Paleta y set (para "Hechos")
**El centro de la serie, diciembre: gabinete y recepción crema `#efeee5` con zócalo y muebles navy `#16243d`/`#1f3254`,
persiana con luz de tarde (19:50 de diciembre todavía es de día en Montevideo: luz cálida baja), toallas blanco-crema,
acentos verde `#5ce611`.** Un toque navideño SOBRIO solo en la parte 1 y Q1 (es 23 de diciembre): una guirnalda navy y
verde en el mostrador de la recepción, nada de rojo navideño. Lo nuevo: **el block de papelitos**, **el papelito a
birome**, **la pila de 26 en abanico**, **el celular de Vale con transferencias sin nombre**, **la fila de clientas con
papelitos**; en la parte 2, **el cartelito con el código en la puerta de vidrio**, **la tienda de gift cards en el
celular de Walter**, **la gift card en el celular de Graciela** (su living), **la tablet que canjea** y **el panel "Gift
cards de diciembre"**. Anotar en "Hechos": "gabinete crema de la serie con la lámpara lupa y el block de papelitos,
recepción con la pila de 26 y la fila; parte 2 con interfaz recreada (tienda de gift cards, gift card con código por
WhatsApp, canje en la tablet, panel de diciembre); cartel verde".
- **Texto en pantalla:** navy sobre crema, crema sobre navy; nunca blanco sobre la pared crema. Rótulos con línea guía en
  caja navy `#0b1220`, texto crema, borde crema de 6 px, ≥ 40 px.
- **Rojo apagado `#c7655b` SOLO para el problema:** "Sin código · sin vencimiento · ¿pagó?", "¿Pagó? · ¿Ya se usó? ·
  ¿Quién lo compró?", el contador "En el mostrador: 19 → 26", "7 × $ 2.800 = $ 19.600 que nadie pagó". **Verde
  `#5ce611` para lo resuelto:** cada ✓, "Gift card vendida ✓ · Pagada ✓", el tratamiento elegido, "Pagar $ 2.800",
  "Pago aprobado ✓", el borde de la gift card, "Canjear" / "Canjeada ✓", "Cobradas: 26 ✓", "Entró en diciembre:
  $ 72.800", la tarjeta REGALO, el recuadro de selección de los subtítulos.
- **Burbujas de diálogo:** crema con borde navy de 8 px y sombra dura, Lexend 800 navy ≥ 48 px, cola hacia quien habla.
  "Lorena, ¿tenés gift card? Es para mi suegra." (P1/Q1), "Lorena, ¿esto vale?" y "Vale, ¿vale?" (P3/Q3) y "El mío es el
  original, eh." (P5/Q4) en el MISMO lugar y tamaño en las dos partes. "Vale, ¿vale?" un poco más grande (es el chiste).
- **Chips de hora** (caja navy, Lexend 900 crema, arriba a la izquierda, debajo de "CENTROS DE ESTÉTICA" en el cuadro 0):
  "23 de diciembre, 19:50." · "Diciembre: 19 papelitos" · "Marzo, 10:00." · (Q) "23 de diciembre, 19:50." · "24 de
  diciembre." · "Marzo, 10:00.". Flip corto + `k-tick-1`.

## Voces (Gemini TTS, una toma por archivo en partes/; las de la serie)
| Personaje | Voz | Líneas | Tono |
|---|---|---|---|
| Lorena | **Kore** | "Vale, hacele una." · "Dale, dale." · "Lo firmó Vale." · "Vale, ¿vale?" · "¿Cuántos hicimos?" · "Están dando cría." · "Escaneá el código, Walter." · "Vale." · "Acá son todos originales." · "Comentá REGALO…" | Dueña uruguaya de 40, práctica; en P1 apurada y sin mirar (las manos ocupadas); "Vale, ¿vale?" lento, mirando de costado, con la duda real; "Están dando cría." seco, mirando la pila, sin enojo; "Vale." (Q3) contenta y corta; cierre de colega. |
| Walter | **Umbriel** | "Lorena, ¿tenés gift card? Es para mi suegra." (UNA toma, va en P1 y Q1) · "¿Te transfiero?" | Oficinista de 40 que llega a último momento, simpático y apurado, asomado por la puerta. |
| Graciela | **Gacrux** | "Lorena, ¿esto vale?" (UNA toma, P3 y Q3) · "¿Y vale?" · "El mío es el original, eh." (UNA toma, P5 y Q4) · "¡Ay, Walter! Con código y todo." | Señora de 65, amable y directa; "El mío es el original, eh." medio ofendida, con dignidad; "¡Ay, Walter!" encantada. |
| Vale | sin voz | — | Todo con gestos: escribe, se encoge de hombros, muestra el block, canjea y asiente. |
| Carolina | sin voz | — | En la camilla, de fondo (P1, Q1). |
| Narrador del cartel | **Rasalgethi** | "Una tienda online más tarde." | REUSADO de `reels/tienda-tenes-stock/assets/voice/narrador.wav` (2,55 s; el que usó vete-racion). Verificar con `tiempos.mjs` antes de usarlo. |

Si una toma sale con "gift card" mal dicho (en inglés raro), pedir en el tono "gift card dicho a la uruguaya, 'gif
car'". "Estétika" no se dice: es solo texto del papelito.

## Personajes (copia local de `reels/estetica-te-toca/assets/personajes.js`)
- **Lorena:** la de la serie (melena castaño cobrizo, chaqueta navy3 con la franja verde). Guantes navy en el gabinete
  (P1, Q1), sin guantes en la recepción. P1 `concentrada` en la clienta, P3 `concentrada` leyendo, en "Vale, ¿vale?"
  `incredula` suave; P4 `resignado` con gracia en "Están dando cría."; P5 ojos cerrados un instante (párpados bien
  hechos, nada de bultos); parte 2 `sonrisa`.
- **Vale:** la de la serie (coleta alta negra, ambo verde), muda. P2 la mano escribiendo; P3 hombros arriba (`costado`)
  y el celular dado vuelta hacia Lorena; P4 levanta el block vacío; Q3 pasa la tablet sobre el celular de Graciela y
  asiente.
- **Carolina:** en la camilla, con la toalla en el pecho, sin vincha (como en te-toca). Sin texto.
- **Walter (`ELENCO.walter`):** camisa blanca, corbata navy; en P1/Q1 solo asoma cabeza y hombro por la puerta del
  gabinete (la cabeza NO atraviesa el marco), billetera en P1, celular en Q1-Q2. La campera de su ficha: sin campera
  (diciembre).
- **Graciela (`ELENCO.clienta`):** la de siempre (pelo lila con rulos, lentes navy, camisa verde). P3/P4/Q3/Q4 en el
  mostrador; Q2 en su living con el celular.
- **La fila (P4-P5) y las dos de Q4:** 5-6 clientas genéricas con la misma familia de personajes (reusar jimena, mariana
  y variaciones de color de pelo y ropa), sin cara de pícaras; en P5 levantan el papelito a la vez (semilla fija para el
  desfase). En Q4 solo dos, ordenadas, con el celular.

## Objetos 3D: qué se reusa y qué es nuevo
**Reusados** (de `reels/estetica-te-toca/assets/tres.js`): el gabinete (paredes crema, zócalo navy, persiana con franjas,
planta, cuadrito), la camilla, **la lámpara lupa** con el aro de luz, el carrito con frascos sin marca y el bol, la toalla
del pecho de Carolina, los guantes de Lorena, la recepción (mostrador navy con tapa crema, **tablet en atril**, puerta de
vidrio con "Lorena Estética"), `crearCelular`, el **living** (de estetica-sesiones vía te-toca: sillón crema, almohadón,
mesita), y las utilidades de interfaz (`crearCelInserto`, `crearTarjeta`, `crearGlobo`, `crearRotulo`, `crearGuia`,
avatares, chips, tarjeta de cierre).

**Nuevos** (específicos, que nadie los confunda):
- **La puerta del gabinete entreabierta (P1, Q1):** la hoja de la puerta crema con marco navy, abierta ~30°, en el
  costado izquierdo del encuadre del cuadro 0, por donde asoma Walter. En Q1 la misma puerta con **el cartelito del
  código** pegado a la altura de los ojos: tarjeta crema con borde verde, "Gift cards · Regalá online" y un código QR
  plano navy (patrón inventado con semilla fija, no un QR real que lleve a ningún lado).
- **El block de papelitos (P2, P4):** block cuadriculado de 10 x 7 cm con tapa navy, espiral arriba; en P4 vacío, con
  **19 talones** rasgados visibles en la espiral (que se cuenten: dientes de papel irregulares, semilla fija).
- **El papelito a birome (P2, P3, P5):** hoja cuadriculada de 10 x 7 cm, borde de arriba rasgado (dientes de la
  espiral), escrito a mano (Caveat 700 azul birome `#1f3a8a` sobre la cuadrícula gris clara): **"VALE POR UNA LIMPIEZA
  FACIAL + MASAJE"**, un **corazoncito** dibujado, firma **"Vale"** con un rulo. Sin número ni fecha. En P2 se escribe
  (el trazo aparece letra por letra, función del tiempo); en P3/P5 arrugado: la misma textura sobre una malla con
  pliegues en cruz (doblado en cuatro y alisado) y bordes un poco levantados.
- **La pila de papelitos en abanico (P4):** 26 papelitos sobre el mostrador que se abren en abanico, uno por vez con pop
  (función del tiempo), cada uno con su arruga y su giro (semilla fija). Tres distintos bien a la vista, arriba:
  **la fotocopia** (gris, con el borde negro de fotocopiadora y la letra más gruesa), **"Lorena Estétika"** (misma letra,
  con la K bien visible), **la de crayola** (trazo verde grueso y torcido, "VALE POR UNA LIMPIESA" con un sol
  dibujado). El contador 3D o HTML "19 → 26" arriba, sin pisar la pila.
- **El celular de Lorena en el carrito (P1, Q1):** `crearCelular` apoyado en la bandeja, pantalla a cámara: P1 burbujas
  crema "¿Tenés gift card?" × 3 que se apilan con vibración (el celular salta un poco); Q1 avisos verdes "Gift card
  vendida ✓ · Pagada ✓" × 3. Que se lea en el plano (≥ 40 px en el cuadro final) o un inserto corto de 0,6 s.
- **El celular de Vale (P3):** pantalla canvas: lista genérica "Transferencias de diciembre": "Transferencia recibida ·
  $ 2.800" × 6, sin nombre ni concepto (gris), sin logo de banco.
- **La guirnalda (parte 1 y Q1):** una guirnalda navy y verde con bolitas crema sobre el frente del mostrador. Sobria. En
  marzo (P3-P5, Q3-Q4) no está.
- **La fila de clientas (P4-P5):** de la puerta de vidrio al mostrador; cada una con su papelito en la mano. **El
  mostrador sin pila en Q4.**
- **El celular de Walter (Q2):** pantalla canvas de la tienda (ver interfaz).
- **El living de Graciela (Q2):** el living de Carolina re-vestido (almohadón verde, un arbolito chico navy y verde en
  la mesita, la ventana con luz de tarde); Graciela en el sillón.
- **La tablet de Vale (Q3) y la del atril (Q4):** la de la serie, funda navy; pantalla canvas.

## Interfaz recreada (canvas en las pantallas; insertos ≥ 60 % del cuadro; Lexend, ≥ 36 px en el cuadro final)
**Parte 1 · rótulos** (caja navy, texto crema, borde crema, línea guía): P2 al papelito **"Sin código · sin vencimiento ·
¿pagó?"**; P3 **"¿Pagó? · ¿Ya se usó? · ¿Quién lo compró?"**; P4 al block **"Hicimos: 19"**, a la pila **"En el
mostrador: 19 → 26"** y abajo **"Hicimos 19 · volvieron 26 · 7 × $ 2.800 = $ 19.600 que nadie pagó"**.
**Q2 · la tienda (celular de Walter, ≥ 70 %):** encabezado navy **"Lorena Estética · Gift cards"**; tres tarjetas de
tratamiento con ícono plano: **"Limpieza facial · $ 1.800"**, **"Limpieza facial + masaje · $ 2.800"** (la que toca, se
marca con borde verde y ✓), **"Cejas y pestañas · $ 1.500"**; campos **"Para: Graciela"**, **"De: Walter"**,
**"Mensaje: Feliz Navidad, suegra."** (se tipea); botón verde **"Pagar $ 2.800"** → **"Pago aprobado ✓"**. Rótulo
**"Elegís, pagás y listo, en un minuto"**.
**Q2 · la gift card (celular de Graciela, ≥ 60 %):** chat genérico con encabezado navy "Lorena Estética"; la gift card
como tarjeta crema con borde verde: **"Walter te regaló"** / **"Limpieza facial + masaje"** / "Lorena Estética" /
**"Código: LE-4821"** (Lexend mono grande) / **"Vence: 30/06"** / botón **"Reservar"**. Rótulo **"Le llega por
WhatsApp, con código y vencimiento"**.
**Q3 · el canje (tablet de Vale, ≥ 65 %):** **"LE-4821 · Limpieza facial + masaje"**, filas con ✓ que entran de a una:
**"Pagada ✓ · 23/12 · Walter"**, **"Sin usar ✓"**, **"Vence: 30/06"**; botón verde **"Canjear"** → **"Canjeada ✓ · hoy
10:02"**.
**Q4 · el panel (tablet del atril, ≥ 65 %):** título **"Gift cards de diciembre"**; **"Vendidas: 26"** · **"Cobradas: 26
✓"** · **"Canjeadas: 9"** (la de Graciela recién sumada: 8 → 9 con tic) · **"Sin usar: 17 · vencen el 30/06"**; abajo,
grande y verde, **"Entró en diciembre: $ 72.800"** (sube con tic). Rótulo **"Cada gift card, cobrada y con su código"**.
**Tarjeta de cierre (HTML, ~3,6 s, sobre Lorena a cámara):** abajo de la cara (nunca encima), en el 80 % seguro:
"Comentá" (Lexend 800 crema sobre caja navy, ~90 px) / **"REGALO"** (Lexend 900 ~170 px, navy en el recuadro verde) / "y
te mando cómo funciona para tu centro de estética" (Lexend 600 ~46 px, 2 líneas) / en los últimos 1,5 s: "Tu tienda
online de gift cards" (~38 px) / **"scalerics.com"** en verde (~44 px). Entra sobre "REGALO" de la voz.

## PARTE 1 · el problema (0-18,4 s)
Eje del gabinete: la camilla en diagonal con Carolina (cabeza a la izquierda), la lupa desde la derecha, Lorena a la
derecha de la cabecera, Vale al fondo a la derecha, **la puerta entreabierta a la izquierda del cuadro**.

| t (s) | plano y cámara | qué pasa | objetos 3D | SFX |
|---|---|---|---|---|
| 0-4,6 | **P1 · cuadro 0.** Plano general desde los pies de la camilla, un poco alto, que entren la puerta (izq.), la camilla con la lupa (centro) y el carrito con el celular (der.). Push-in lento hacia la puerta cuando asoma Walter. | "CENTROS DE ESTÉTICA" gigante + chip "23 de diciembre, 19:50."; el celular ya vibrando con dos burbujas. 0,3-2,6 **Walter: "Lorena, ¿tenés gift card? Es para mi suegra."** (asomado). 2,8-3,9 **Lorena: "Vale, hacele una."** sin soltar la lupa. | gabinete, puerta entreabierta, camilla, Carolina, lupa, Lorena con guantes, carrito, celular, Vale, Walter asomado | vibración `vibra.wav` ×3 · `notification` chico · interruptor de la lupa no (ya prendida) |
| 4,6-7,6 | **P2 · el papelito.** Inserto (≥ 65 %) cenital del block en la mano de Vale; arranca la hoja y escribe. Contraplano corto (0,6 s) de Walter con el celular. Montaje de 0,8 s: otro papelito, otro, el block más fino. | 4,8-5,4 **Walter: "¿Te transfiero?"** 5,6-6,3 **Lorena: "Dale, dale."** (en off) · 6,3 rótulo "Sin código · sin vencimiento · ¿pagó?" · 6,8 chip "Diciembre: 19 papelitos". | block, papelito, birome, mano de Vale, Walter | `papel.wav` (arranca la hoja) · birome raspando (`key-press` muy bajo o un CC0 de lápiz) · pops del montaje |
| 7,6-11,8 | **P3 · marzo.** Whoosh a la recepción. Plano medio sobre el mostrador: Graciela de 3/4 de espaldas a la izquierda, Lorena de frente, Vale a la derecha. Inserto corto (0,7 s) del papelito arrugado. Push-in a Lorena en "Vale, ¿vale?". | Chip "Marzo, 10:00." 7,8-8,9 **Graciela: "Lorena, ¿esto vale?"** · inserto · 9,2-9,9 **Lorena: "Lo firmó Vale."** · 10,0-10,5 **Graciela: "¿Y vale?"** · 10,7-11,4 **Lorena: "Vale, ¿vale?"** · Vale se encoge de hombros y da vuelta el celular · rótulo "¿Pagó? · ¿Ya se usó? · ¿Quién lo compró?". | recepción, mostrador, papelito arrugado, Graciela, Lorena, Vale, celular de Vale | whoosh · `papel.wav` (alisa) · `k-tick` del rótulo |
| 11,8-16,2 | **P4 · el remate.** La cámara retrocede y sube (grúa corta): aparece la fila hasta la puerta de vidrio; baja a la pila del mostrador que se abre en abanico; primer plano de Lorena. | 12,0-12,6 **Lorena: "¿Cuántos hicimos?"** · Vale levanta el block vacío ("Hicimos: 19") · 13,0-14,4 la pila se abre, 26 pops chicos, el contador 19 → 26 · pausa 0,6 s (la música baja) · 15,0-15,8 **Lorena: "Están dando cría."** · rótulo "$ 19.600 que nadie pagó". | fila de clientas, block con 19 talones, pila de 26 con fotocopia/Estétika/crayola, Lorena | `pop` corto ×26 (con caída de volumen), `k-tick` del contador · silencio antes del remate |
| 16,2-18,4 | **P5 · remate del remate.** Plano de Graciela desde atrás de Lorena: el papelito a la altura de la cara; la fila al fondo levanta los suyos. | 16,3-17,5 **Graciela: "El mío es el original, eh."** · 17,4-18,0 burbujas mudas "¡El mío también!" × 5 hacia la puerta · Lorena cierra los ojos · stinger. | Graciela, papelito, fila, Lorena de espaldas | pops de las burbujas · `stinger.wav` 18,1 |

Último cuadro (18,4) → `assets/img/fin-parte1.png` para el giro del cartel.

## CARTEL (18,4-21,0 s)
Time card de dibujito de siempre: fondo verde de marca con manchas y burbujas, letras que rebotan, -4°: **"Una tienda
online"** / **"más tarde…"**. Audio reusado de `reels/tienda-tenes-stock/assets/voice/narrador.wav` (2,55 s). Nunca
"Scalerics".

## PARTE 2 · la solución (21,0-39,6 s)
| t (s) | plano y cámara | qué pasa | objetos 3D | SFX |
|---|---|---|---|---|
| 21,0-24,6 | **Q1 · callback del cuadro 0.** EL MISMO encuadre de P1; push-in a la puerta con el cartelito del código. | Chip "23 de diciembre, 19:50." · el celular del carrito con "Gift card vendida ✓ · Pagada ✓" × 3 · 21,3-23,6 **Walter: "Lorena, ¿tenés gift card? Es para mi suegra."** (el mismo audio) · 23,7-24,5 **Lorena: "Escaneá el código, Walter."** (señala con el mentón). | lo de P1 + cartelito con QR en la puerta | `ding` ×3 suaves (avisos) |
| 24,6-30,2 | **Q2 · la compra y el regalo.** Zambullida al celular de Walter (≥ 70 %); whoosh al living de Graciela; push-in a su celular (≥ 60 %). | 24,8-27,2 tienda: toca el tratamiento, se tipea el mensaje, "Pagar $ 2.800" → "Pago aprobado ✓" · rótulo · 27,3 chip "24 de diciembre." · vibra el celular de Graciela · la gift card con "Código: LE-4821 · Vence: 30/06" · 28,6-30,0 **Graciela: "¡Ay, Walter! Con código y todo."** · rótulo. | celular de Walter, living re-vestido con arbolito, Graciela, su celular | `click-soft`, `key-press` (mensaje), `cero`/`ding` (aprobado), whoosh, `vibra`, `notification` |
| 30,2-35,0 | **Q3 · callback de P3.** EL MISMO encuadre de P3; inserto de la tablet (≥ 65 %). | Chip "Marzo, 10:00." 30,4-31,5 **Graciela: "Lorena, ¿esto vale?"** (mismo audio) · 31,7-32,4 **Lorena: "Vale, ¿vale?"** (mismo audio) · Vale pasa la tablet sobre el celular · filas con ✓ · toca "Canjear" → "Canjeada ✓" · asiente · 34,2-34,6 **Lorena: "Vale."** | recepción sin guirnalda, Graciela con celular, tablet de Vale | `k-tick` ×3 (filas), `click-soft` + `ding` (canje) |
| 35,0-39,6 | **Q4 · callback del remate.** La misma grúa corta de P4: dos clientas ordenadas con el celular, el mostrador sin pila; push-in al panel de la tablet del atril (≥ 65 %). | 35,2-36,4 **Graciela: "El mío es el original, eh."** (mismo audio) · Lorena gira la tablet: panel, 8 → 9 canjeadas, "$ 72.800" sube · 37,4-38,8 **Lorena: "Acá son todos originales."** · rótulo. | recepción, dos clientas, tablet del atril | `k-tick` del contador, `cero.mp3` al llegar a $ 72.800 |

## CIERRE (39,6-43,2 s)
| t (s) | plano y cámara | qué pasa | SFX |
|---|---|---|---|
| 39,6-43,2 | **C · Lorena a cámara.** Plano medio detrás del mostrador, la tablet con el panel verde al costado (que se lea "$ 72.800"), la puerta de vidrio con "Lorena Estética" y el cartelito del código detrás (nunca pared lisa). Push-in suave. | 39,7-42,8 **Lorena: "Comentá REGALO y te mando cómo funciona para tu centro de estética."** · sobre "REGALO" entra la tarjeta abajo de la cara; los últimos 1,5 s, "Tu tienda online de gift cards" / "scalerics.com". | pop en "REGALO" · la cama cierra con un acorde |

Música: `bgm/pizzicato.wav` (la de la serie), baja en la pausa de P4 y se corta seca con el stinger; vuelve en Q1.
SFX: todos en `reels/estetica-te-toca/assets/sfx` (BigSoundBank, CC0). Si hace falta una birome raspando que no esté,
una real CC0 y se anota en `fuentes.md`; nada sintetizado.

## Revisión pedida para este reel (además de 8c)
- **Cuadro 0:** "CENTROS DE ESTÉTICA" entero y legible sin tapar caras; se lee "centro de estética" (camilla, lupa con
  aro de luz, guantes, toalla, frascos) y se ve la cabeza de Walter en la puerta y el celular vibrando.
- **Se entiende sin sonido:** las burbujas (el "Vale, ¿vale?" sobre todo), el papelito "VALE POR…" con la firma "Vale",
  el block con 19 talones, la pila de 26 con la K de "Estétika", "$ 19.600"; en la parte 2 la tienda, la gift card con
  código, "Canjeada ✓" y el panel.
- **Coherencia de números:** 19 hechos, 26 en el mostrador, 7 × $ 2.800 = $ 19.600; parte 2: 26 vendidas = 26 cobradas,
  26 × $ 2.800 = $ 72.800, 9 canjeadas + 17 sin usar = 26; código LE-4821 y vence 30/06 idénticos en Q2 y Q3. Las cifras
  idénticas en rótulos, pantallas y `descripcion.txt`.
- **Continuidad:** P1 = Q1 en encuadre (la puerta con cartelito solo en Q1); P3 = Q3; P4/P5 = Q4 (la fila → dos
  clientas, la pila → nada); guirnalda solo en diciembre; Lorena con guantes solo en el gabinete; Walter de camisa y
  corbata en P1/Q1; el papelito arrugado de Graciela en P3-P5 y el celular en Q3-Q4.
- **Física:** la cabeza de Walter no atraviesa el marco ni la hoja de la puerta; la mano de Vale sin atravesar el block;
  los papelitos de la pila apoyados en el mostrador (no flotando, no se interpenetran de forma visible); la fila con los
  brazos levantados sin atravesar a la de adelante; la lupa a ≥ 25 cm de las caras.
- **Ortografía:** "Lorena Estétika" y "LIMPIESA" (crayola) son errores A PROPÓSITO y solo en esos dos papelitos; todo lo
  demás bien escrito ("Estética", "gift card", "Canjeada").
- **La solución ocupa la mitad:** parte 2 + cierre ≥ 50 % del total.
