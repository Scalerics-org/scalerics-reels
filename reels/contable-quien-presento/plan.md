# contable-quien-presento · plan plano por plano · línea "ANTES QUE TODO" (rubro + dolor + solución + palabra), 3D real, ~46,5 s

**De qué trata.** ESTUDIOS CONTABLES. Día 19, 9:05, en "Estudio Adriana" (la casona del Cordón de `contable-papeles` y
`contable-consultas`). Suena el teléfono de escritorio: es Fernández, cliente, dueño de una ferretería: **"Adriana, ¿lo
mío no vencía el dieciocho?"** Adriana tapa el tubo y mira a sus dos auxiliares: **"¿Lo de Fernández lo presentaste
vos?"** Lucas, a Belén: **"Yo pensé que vos."** Belén, a Lucas: **"Yo pensé que vos."** Adriana gira el monitor: en la
planilla compartida "VENCIMIENTOS · NOVIEMBRE", la fila de Fernández (IVA, 18) dice RESPONSABLE: **"YO"**. **"Acá dice
'yo'. ¿Quién es 'yo'?"** Pausa. **Remate**, Lucas, con lógica impecable: **"Depende de quién lo abra."** Rótulo "72
clientes · 3 personas · 1 planilla". Adriana vuelve al tubo: **"Fernández, el recargo lo pagamos nosotros."** (rótulo
rojo apagado "Multa y recargos de Fernández: $ 7.300 · los paga el estudio"). **Remate del remate:** Fernández, aliviado:
**"¡Gracias, Adriana! ¿Y lo del BPS?"**; en la columna de al lado la celda dice **"EL OTRO"**; Adriana, seca: **"El
otro."** Stinger. Cartel **"Un sistema de vencimientos más tarde…"**. Parte 2: Adriana asigna cada vencimiento con nombre
("Sin responsable 3 → 0": **"Fernández: Lucas. El BPS: Belén."**), a Lucas le llega el aviso tres días antes ("Es
tuyo." · **"Mío."** · presentado ✓ con comprobante), el panel del mes (vencidos 0, sin responsable 0), y el mismo
llamado del día 19 se contesta sin tapar el tubo: **"Presentado el quince. Te mando el comprobante."** / **"¿Y lo del
BPS?"** / **"Belén. El dieciséis."** / **"¿Y quién me lo presentó?"** / **"Yo. Lucas."** Cierre: Adriana a cámara,
**"Comentá VENCIMIENTOS y te mando cómo funciona para tu estudio."**

- **Producto: sistema a medida de vencimientos y tareas del estudio** (sistema a medida, NO agente de IA: nunca "bot",
  "chatbot" ni "agente" en pantalla). Cada cliente con sus vencimientos del mes (DGI, BPS); un responsable con nombre por
  vencimiento; estado pendiente / en curso / presentado ✓ con el comprobante adjunto; aviso al responsable unos días
  antes; panel del mes para la dueña (presentados, por vencer, vencidos, sin responsable). Se nombra en la línea chica
  final y en `descripcion.txt`. El cartel nunca dice "Scalerics".
- **Estructura:** parte 1 19,6 s + cartel 2,6 s + parte 2 20,8 s + cierre 3,5 s = ~46,5 s. Parte 2 + cierre = 24,3 s (52 %).
  Si las tomas alargan la parte 1, se recorta P4 (los post-its de reojo) y el rótulo de P3, nunca la pausa antes de
  "Depende de quién lo abra." ni la de "El otro.". Si hace falta más aire en la parte 2, sale la línea 11 de Adriana
  (Q1 queda solo con la interfaz y el contador).
- **Nadie queda mal parado:** Lucas y Belén pensaban de buena fe que lo tenía el otro (y Lucas tiene razón: en una
  planilla compartida "yo" es cualquiera); Adriana es amable con el cliente y se hace cargo; Fernández pregunta bien y
  agradece. El chiste es contra la celda "YO", la celda "EL OTRO" y el reparto de palabra.
- **Proyecto 3D:** copiar `gen.mjs`, `assets/tres.js`, `assets/personajes.js`, `prev.mjs`, `snap.sh`, `medir.py`,
  `medir-sfx.py`, `paso10.sh`, `index.html`, `hyperframes.json`, `package.json` y `assets/vendor/` de
  **`reels/contable-consultas`** (es el más nuevo de la serie, ya tiene el estudio de MAÑANA, el monitor protagonista y
  a Lucas en su escritorio). Sacar todo lo del patio (parrilla de ladrillo, chorizos, mantel, Jorge, la panadería de
  Marcelo). El **teléfono de escritorio** (cuna, tubo, cable en espiral, pantallita) se copia de
  `reels/dist-cliente-grande/assets/tres.js` (~l. 365-380) y los **post-its** de `dist-cliente-grande` (l. ~607) o
  `estetica-sesiones` (`dibujarPostit`, l. ~524).

## Voces
Ver `partes/voces.md`. Adriana Autonoe · Lucas Sadaltager · Belén Despina (nueva) · Fernández Sadachbia (nuevo, por
teléfono) · cartel Rasalgethi. `01-fernandez` se reusa en Q4 (mismo audio, callback).

## Personajes
- **Adriana** (dueña, ~55): la definición de `contable-consultas/assets/tres.js` (l. ~492), igual: melena castaña con
  canas, lentes finos navy, camisa blanca, cárdigan navy3, aros crema. P1 `concentrada` con el tubo en la oreja (mano
  izquierda); tapa el tubo con la DERECHA (que la mano tape el micrófono del tubo, no la cara); P3 `incredula` suave
  (no enojada); P4 `resignado` amable, se masajea la sien sin meter los dedos en el ojo; P5 primer plano quieta, cara
  plana, un parpadeo lento. Parte 2 `sonrisa` tranquila; Q4 el tubo en la oreja sin taparlo; cierre a cámara.
- **Lucas** (auxiliar, ~26): la definición de `contable-consultas/assets/tres.js` (l. ~500), igual (pelo negro corto con
  mechas, lentes finos navy2, camisa celeste `0xb9cde0`). P2 se gira a Belén con la palma abierta hacia ella (el gesto de
  "vos"), P3 serio y convencido en "Depende de quién lo abra." (cejas arriba, boca neutra: no es un chiste para él).
  Q2 celular en la mano; Q5 levanta la mano derecha, orgulloso.
- **Belén · personaje NUEVO** (auxiliar, ~30). Sumarla al módulo `ELENCO.belen` con el mismo estilo y que no se confunda
  con Adriana ni con las de estética: `piel: PIEL.trigueña`, `pelo: 0x2a1c16` (castaño casi negro), `peinado:
  "coletaAlta"` o `"mediaCola"` (no melena: esa es de Adriana), `cejaFina: true`, sin lentes, **camisa verde salvia
  apagado `0x8fa88a`** (no el verde de marca) o crema `MARCA.cr2` con **chaleco de punto navy**, pantalón navy2, aros
  chicos crema, `alto: 0.96`, `mejillasBajas: true`, `labiosPegados: true`. P2 se gira a Lucas con el mismo gesto de
  palma abierta (espejo); P3 asiente a "Depende de quién lo abra." (le parece lógico); Q4 levanta el pulgar sin sacar la
  vista de la pantalla.
- **Fernández** (cliente, ~55, ferretería): **solo voz por teléfono y avatar redondo** en la pantallita del teléfono y en
  el chat del comprobante (canvas: hombre de bigote gris, camisa de trabajo navy con el bolsillo con lapicera). No
  aparece en 3D. Rubén no aparece (no es distribuidora y ya tiene contador hombre).
- Marcelo y Jorge NO aparecen (estuvieron en los dos contables anteriores).

## Paleta y set (para "Hechos")
**"Estudio Adriana" de `contable-consultas`, REUSADO de mañana** (pared navy2 `#16243d` con boiserie crema, damero de
calcáreas crema y navy, estantería de biblioratos, lámpara de banquero verde APAGADA, ventana alta de casona con postigos
crema y la luz crema cálida de la mañana). Cambios para que no sea el mismo plano: la cámara mira **la sala entera** con
**tres escritorios**: el de Adriana (de frente a la sala) y, enfrentados entre sí en perpendicular, los de Lucas y Belén
(como dos pupitres que se miran), cada uno con su monitor; los monitores de la parte 1 **forrados de post-its** crema y
verde claro (`#e3f2c8`, `#efeee5`, ninguno amarillo chillón); en la pared, un **almanaque de escritorio grande** con
noviembre y el 18 marcado con un círculo rojo apagado (`crearAlmanaque` existe). Sin el estante de 60 sobres
(contable-papeles), sin la barra del balance en 3 % (contable-consultas). Anotar en "Hechos": "estudio de contable-consultas
de mañana con tres escritorios enfrentados, monitores con post-its y el teléfono de escritorio; interfaz recreada
(planilla compartida → tablero de vencimientos con responsable, aviso al celular, panel del mes); cartel verde".

## Planos, objetos e insertos por beat
| beat | cámara | 3D | capa plana |
|---|---|---|---|
| **P1** 0,00-4,20 | Cuadro 0: plano medio de Adriana en su escritorio con el tubo en la oreja, los escritorios de Lucas y Belén al fondo, desenfocados pero legibles (las dos siluetas y los monitores con post-its). En "¿Lo de Fernández…" la cámara orbita corto por encima del hombro de Adriana hacia los dos (contraplano en movimiento, no corte seco). | Set del estudio. **Teléfono de escritorio** navy (cuna, tubo con cable en espiral, pantallita con "FERNÁNDEZ · FERRETERÍA" y el avatar) en la mano de Adriana. Su monitor (de espaldas a la cámara al principio). | "ESTUDIOS CONTABLES" 130 px entero desde el cuadro 0, chip "Día 19, 9:05.". Burbuja del teléfono (con ícono de tubo, borde punteado) "Adriana, ¿lo mío no vencía el dieciocho?"; burbuja de Adriana. |
| **P2** 4,20-6,80 | Plano de perfil de los dos escritorios enfrentados (Lucas a la izquierda, Belén a la derecha, los dos de perfil, las caras ≥ 15 % del alto); pan corto de uno a otro siguiendo las burbujas (como una pelota). | Lucas y Belén en sus sillas giratorias, cada uno gira la silla hacia el otro (la silla gira, no solo la cabeza). Monitores con post-its. | Burbuja de Lucas con la cola hacia Belén "Yo pensé que vos."; la de Belén, MISMA forma y tamaño, con la cola hacia Lucas "Yo pensé que vos." (rebote: la segunda entra desde el borde de la primera). Sin rótulo. |
| **P3** 6,80-12,00 | Adriana gira el monitor sobre su base hacia ellos; push-in al monitor hasta ≥ 60 % del cuadro; push-in final a la celda. Después, plano de los dos auxiliares mirándose (pausa); Lucas en plano medio para "Depende de quién lo abra." | **Monitor de Adriana** (el de consultas) que gira 160° sobre su pie (el pie no se despega del escritorio). Pantalla canvas = la planilla. | **Planilla compartida** (ver "Interfaz"): fila FERNÁNDEZ resaltada en rojo apagado, celda RESPONSABLE "YO" con el cursor de selección verde de planilla alrededor. Burbuja de Adriana (con comillas: Acá dice "yo". ¿Quién es "yo"?). Burbuja de Lucas DESPUÉS de la pausa. Rótulo con línea guía al monitor "72 clientes · 3 personas · 1 planilla" (≥ 1,2 s, sin tapar caras). |
| **P4** 12,00-14,80 | Plano medio de Adriana de frente, vuelve al tubo; en primer término desenfocado, el borde del monitor de Lucas con los post-its "¡OJO!", "VENCE 18", "¿LLAMAR?". | Teléfono; post-its en relieve mínimo (planos con una esquina levantada). | Burbuja de Adriana. Rótulo rojo apagado abajo, DESPUÉS de "nosotros": "Multa y recargos de Fernández: $ 7.300 · los paga el estudio". |
| **P5** 14,80-19,60 | Plano medio de Adriana; ella baja la vista; inserto del monitor (≥ 60 %), pan a la columna BPS y push-in a la celda "EL OTRO"; corte a primer plano de Adriana quieta (pausa 0,6); al final, los dos auxiliares al fondo se miran. | Monitor, teléfono. | Burbuja del teléfono "¡Gracias, Adriana! ¿Y lo del BPS?". Celda "EL OTRO" con el mismo cursor verde. Burbuja "El otro." Stinger. Nada encima de "El otro." |
| **Cartel** 19,60-22,20 | - | - | Time card verde con manchas y burbujas: "Un sistema" / "de vencimientos" / "más tarde…" (el de contable-consultas con el texto nuevo; si "vencimientos" no entra en una línea a 130 px, bajar a 112 px). |
| **Q1** 22,20-26,40 | El mismo encuadre de P1 SIN post-its (callback visible: los monitores limpios); push-in al monitor de Adriana (de frente a ella) hasta ≥ 60 %. | Monitor; mouse en la mano de Adriana (`crearCelular` no: un mouse navy simple, RoundedBox). | **Tablero de vencimientos** (ver "Interfaz"): Adriana asigna los 3 que faltan; contador "Sin responsable 3 → 2 → 1 → 0" (rojo apagado → verde). Chip "Diciembre.". Rótulo "Cada vencimiento, con nombre". Burbuja de Adriana. |
| **Q2** 26,40-30,40 | La cámara viaja (whoosh) del monitor de Adriana al escritorio de Lucas; el celular vibra sobre el escritorio; inserto del celular ≥ 60 %. | Celular de Lucas (`crearCelular`), su café. | Chip "Día 15, 10:00.". **Aviso**: "Fernández · IVA · vence en 3 días · Es tuyo." + botón "Empezar" → estado "En curso" → "Presentado ✓ · comprobante adjunto". Burbuja "Mío." Rótulo "Aviso al responsable, unos días antes". |
| **Q3** 30,40-33,40 | Push-in lento al monitor de Adriana (≥ 70 % del cuadro); Adriana de espaldas en primer término, desenfocada, con la taza. | Monitor. | **Panel del mes** (ver "Interfaz"), los números que se mueven. Rótulo "Nada queda de nadie". Sin voz. |
| **Q4** 33,40-40,60 | El encuadre del cuadro 0 (callback): Adriana con el tubo, esta vez mirando el monitor sin taparlo; inserto chico del comprobante que sale; Belén al fondo con el pulgar. | Teléfono, monitor. | Chip "Día 19, 9:05.". Burbujas teléfono / Adriana / teléfono / Adriana. Inserto chico (≥ 40 % del ancho): "Comprobante · Fernández · IVA · Presentado 15/12 ✓" → "Enviado ✓". |
| **Q5** 40,60-43,00 | Plano medio de Lucas levantando la mano desde su escritorio, el monitor de Adriana en el borde del cuadro con la fila de Fernández. | Lucas, monitores. | Burbuja del teléfono "¿Y quién me lo presentó?"; burbuja "Yo. Lucas."; en el monitor "Presentado por: Lucas ✓"; rótulo "Ahora 'yo' tiene nombre" (después de "Lucas", nunca encima). |
| **Cierre** 43,00-46,50 | Adriana a cámara en su escritorio, plano medio, cuelga el tubo; Lucas y Belén desenfocados atrás trabajando. | Teléfono colgado, monitor con el panel en verde. | Tarjeta desde "Comentá": "Comentá" / "VENCIMIENTOS" (recuadro verde; si a 130 px no entra, bajar a ~104 px: es una palabra larga, que no toque los bordes, dentro del 80 % seguro) / "y te mando cómo funciona para tu estudio" · línea chica final "Cada vencimiento con responsable, aviso y comprobante · scalerics.com". |

## Objetos nuevos o adaptados (específicos, que no se confundan con otra cosa)
- **Teléfono de escritorio:** el de `dist-cliente-grande` (cuna navy, tubo navy3, cable en espiral, pantallita
  inclinada con el nombre y el avatar del que llama). El tubo se pega a la mano de Adriana (`manoI`) cuando lo tiene en la
  oreja: que no atraviese la melena ni la mejilla (separarlo 1-2 cm de la cara, rotado contra la oreja). En "tapa el
  tubo", la mano DERECHA cubre el extremo del micrófono.
- **Monitor que gira:** el monitor de Adriana de contable-consultas, con el giro sobre el pie (pivote en el centro del
  pie, que queda pegado al escritorio).
- **Post-its:** cuadrados de 7,5 cm, crema y verde claro (sin amarillo), escritos en birome navy en Caveat: "¡OJO!",
  "VENCE 18", "¿LLAMAR?", "FERNÁNDEZ ?", "IVA", "NO OLVIDAR", alguno torcido, uno con la esquina levantada. Solo en la
  parte 1.
- **Almanaque de pared:** `crearAlmanaque` (existe), noviembre, el 18 con círculo rojo apagado; en la parte 2,
  diciembre, sin círculos.
- **Celular de Lucas:** `crearCelular` existente.
- **Mouse:** RoundedBox navy, cable fino (o inalámbrico, mejor: menos geometría).
- Se reutiliza sin tocar del set de contable-consultas: paredes, piso, estantería de biblioratos, lámpara de banquero,
  ventana, escritorios, sillas, taza, `crearGlobo`, `crearRotulo`, `crearTarjeta`.

## Interfaz recreada (textos exactos; Lexend, ≥ 36 px en el cuadro final; monitor/celular ≥ 60 % del cuadro en los insertos)
- **Planilla compartida (parte 1, P3 y P5):** NO es un software real: grilla gris clara genérica sin logo ni cintas de
  menú reconocibles, título arriba "VENCIMIENTOS · NOVIEMBRE (compartida)". Columnas: CLIENTE · OBLIGACIÓN · VENCE ·
  RESPONSABLE · ¿LISTO?. Filas (5 visibles, letra ≥ 36 px en el inserto): "Taller Rolo · IVA · 18 · LUCAS · sí" /
  "Fernández · IVA · 18 · **YO** · " (fila en rojo apagado, ¿LISTO? vacío) / "Fernández · BPS · 17 · **EL OTRO** · " /
  "Panadería Marcelo · IVA · 18 · B. · sí" / "Súper Héctor · BPS · 17 · ¿? · ". El "YO" y el "EL OTRO" en mayúsculas,
  como los escribe la gente en una planilla. P5 muestra la misma planilla corrida a la columna de la fila BPS (la
  cámara pasa de la fila IVA a la fila BPS, que está justo debajo).
- **Tablero de vencimientos (Q1):** fondo navy, tarjetas crema por fila: "Fernández · IVA · vence 18 · Lucas" (circulito
  verde con "L") · "Fernández · BPS · vence 17 · Belén" (circulito con "B") · "Taller Rolo · IVA · vence 18 · Lucas" ·
  "Panadería Marcelo · IVA · vence 18 · Belén" · "Súper Héctor · BPS · vence 17 · Adriana". Cada fila con su estado:
  "Pendiente" (gris crema) · "En curso" (crema con borde verde) · "Presentado ✓" (verde). Arriba, "Sin responsable 3"
  en rojo apagado que baja a "0" verde con cada asignación (el cursor arrastra el circulito del nombre a la fila).
- **Aviso al celular de Lucas (Q2):** notificación "Vencimientos del estudio · Fernández · IVA · vence en 3 días · Es
  tuyo." → pantalla de la tarea: "Fernández · IVA · noviembre" · "Responsable: Lucas" · botón "Empezar" → "En curso" →
  "Presentado ✓ 15/12" + "Comprobante adjunto ✓" (ícono de PDF genérico, sin logos).
- **Panel del mes (Q3, monitor de Adriana):** "Diciembre · 72 clientes" · cuatro números grandes: "Presentados 118 →
  141" (sube, verde) · "Por vencer 46 → 23" (baja, crema) · "Vencidos 0" (verde) · "Sin responsable 0" (verde) · abajo
  la lista con los estados y los nombres de los tres (Adriana, Lucas, Belén) con su cantidad de tareas.
- **Comprobante (Q4):** tarjeta "Comprobante · Fernández · IVA · Presentado 15/12 ✓" que vuela al chat de Fernández
  (avatar redondo) → "Enviado ✓".
- Rojo apagado `#c7655b` SOLO para el problema (fila de Fernández en la planilla, "$ 7.300", "Sin responsable 3");
  verde `#5ce611` para lo resuelto (✓, "Presentado", "0", VENCIMIENTOS). Sin logos de DGI, BPS ni de ningún software.
- **Coherencia de datos:** Fernández · IVA · vence 18 (presentado el 15 por Lucas) · BPS · vence 17 (presentado el 16 por
  Belén) · 72 clientes · 3 personas · $ 7.300 en las tres apariciones. Noviembre en la parte 1, diciembre en la parte 2.

## SFX (de `assets/sfx`; techo -31 LUFS por efecto, voz ≥ 6 LU arriba)
- Ambiente: el del estudio de mañana de contable-consultas (tráfico lejano, pájaros, teclados bajos).
- P1: `ring` corto del teléfono antes del cuadro 0 (el cuadro 0 ya con la llamada en curso: solo la cola del ring),
  `pop` (título y burbujas), `k-cloth_1` (la mano tapa el tubo), `silla` (gira).
- P2: dos `silla` (las sillas giratorias), `pop` por burbuja (el segundo un tono más agudo, como rebote).
- P3: `whoosh-short` (gira el monitor), `click-soft` (la selección de la celda), la música baja 0,5 s antes de "Depende".
- P4: `glitch-1` suave con el rótulo rojo. P5: `click-soft` en "EL OTRO", nada encima de "El otro.", `stinger`.
- Cartel: `whoosh` + `pop` por palabra.
- Q1: `k-tick-1` por asignación, `cero` cuando "Sin responsable" llega a 0. Q2: `whoosh` (viaje), `vibra` +
  `notification`, `key-press` (Empezar), `ding` (Presentado ✓). Q3: `k-tick-2` mientras suben los números.
  Q4: `notification` (Enviado ✓). Q5: `pop`. Cierre: `pop` (tarjeta).
- Música: la `bgm` de contable-consultas, cortada seca en el stinger; más llena en la parte 2.

## Portada (propuesta, ver portada.json)
Cuadro de **P3** con fondo limpio y cámara propia (`VER=portada`): Adriana en primer plano con el tubo en la oreja,
girada hacia Lucas y Belén que se miran desde sus escritorios (los tres en la mitad de arriba), el monitor con la
planilla de costado (sin que se lea la celda: la portada dice la frase). `chica` "Día 19, 9:05." · `grande` "¿Quién es
yo?" · `sello` "ESTUDIOS CONTABLES" (con `sello_top` como contable-papeles). Alternativa: P2, Lucas y Belén girados uno
hacia el otro con la palma abierta.

## Riesgos para el constructor
- **"Yo pensé que vos." dos veces:** si suena igual, el que mira cree que es un error de montaje. Diferenciarlo con la
  voz (Sadaltager / Despina), el encuadre (pan de uno al otro) y la cola de la burbuja (hacia el otro).
- **La celda "YO" tiene que leerse en el celular:** inserto de la planilla ≥ 60 % del cuadro y push-in a la celda con el
  cursor verde; "YO" ≥ 60 px en el cuadro final. Lo mismo "EL OTRO". Si no se lee, el remate no pega.
- **Comillas:** en las burbujas, Acá dice "yo". ¿Quién es "yo"? con comillas tipográficas; en la portada sin comillas
  ("¿Quién es yo?") para que entren 3 palabras grandes.
- **El tubo del teléfono:** que no atraviese la cara ni el pelo de Adriana; que el cable no se meta en el escritorio.
- **Continuidad:** post-its y planilla solo en la parte 1; tablero y monitores limpios en la parte 2. Almanaque noviembre
  / diciembre. La lámpara verde apagada en todo el reel (es de mañana).
- **Belén** es nueva: revisar en snapshots que la coleta no sea un casquete, que no se parezca a Adriana y que la camisa
  no sea verde de marca.
- **"BPS"** y **"dieciocho"** en el "oyó:" (ver voces.md).
