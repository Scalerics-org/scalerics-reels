# contable-honorarios · plan · ESTUDIOS CONTABLES (Estudio Adriana), dolor + solución (3D real), ~44,6 s (estimado)

**De qué trata.** Día 10, 9:00, "Estudio Adriana". Marcelo, el panadero, sentado frente al escritorio con una bandeja de
bizcochos: **"Adri, ¿cómo vengo este mes?"** Adriana, de memoria, sin mirar nada: **"IVA, catorce mil trescientos. Vence
el veintitrés."** / **"¡Qué crack!"** / **"¿Y a vos cuánto te debo?"** Adriana se congela; en su monitor, el extracto con
siete "TRANSF. RECIBIDA · $ 4.500" sin nombre: **"¿Me pagaste noviembre?"** / **"No sé. Vos sos la contadora."** (rótulos
"Sabe los números de 60 empresas" → "Los suyos: ni idea"). Remate del remate, 21:40: Adriana escribe el mensaje de cobro,
lo borra, lo vuelve a escribir, lo borra, y manda **"¡Buen fin de semana, Marcelo!"**; Lucas: **"¿Le cobraste?"** /
**"Le deseé buen fin de semana."** y llega el audio: **"¡Igualmente, Adri! Che, una consultita…"** (rótulo "cobrados 38
de 60 · faltan $ 99.000"). Cartel **"Un cobro automático más tarde…"**. Parte 2: el día 1 a las 7:00 a Marcelo le llega
solo su honorario con el botón "Pagar" → "Pagado ✓ · Recibo enviado ✓" (**"Ahí va, Adri."**); el panel "Honorarios de
diciembre" se marca solo con nombre (0 → 41 de 60); el día 7 el recordatorio amable sale solo a los 19 que faltan (y
termina en "¡Buen fin de semana!"); día 10, 58 de 60, $ 261.000; Lucas: **"¿Le cobraste?"** / **"Sí. Y le deseé buen fin
de semana."**; y en el encuadre del cuadro 0: **"¿Y a vos cuánto te debo?"** / **"Nada. Pagaste el día uno."** /
**"Claro. Vos sos la contadora."** Cierre: Adriana a cámara, **"Comentá HONORARIOS y te mando cómo funciona para tu
estudio."**

- **Producto: automatización de cobro de honorarios.** Solo lo que hace de verdad: el día 1 le manda a cada cliente, por
  WhatsApp o mail, su honorario del mes con un link de pago (la pasarela que use el estudio: tarjeta, débito o
  transferencia desde el link); cuando el cliente paga por el link, el pago queda marcado solo en el panel con el nombre
  del cliente y le llega el recibo del pago; a los que faltan, en la fecha que elija el estudio, un recordatorio amable
  con el mismo link; panel del mes "Cobrados X de 60" con quién pagó y quién falta. **NO se promete:** que identifique
  transferencias bancarias sueltas hechas por fuera del link (la parte 2 resuelve el "sin nombre" porque se paga por el
  link, no porque el sistema lea el extracto), emisión de la factura electrónica ante DGI, débito automático, integración
  con un banco en particular, cobro garantizado (58 de 60, no 60 de 60), ni que el cliente "no pueda no pagar". Ningún
  medio de pago nombrado: "Tarjeta, débito o transferencia", genérico. Se nombra en la línea chica final y en
  `descripcion.txt`. El cartel no dice "Scalerics". Nunca "bot", "chatbot" ni "agente" (no es agente de IA).
- **Palabra del cierre: HONORARIOS** (la de la reserva). Es la palabra exacta del rubro (el contador dice "honorarios",
  no "cuota" ni "cobro") y no se usó en ningún reel. COBRO se descartó: COBRAR ya cerró `dist-quien-debe` y
  `comprobante-de-transferencia`, y CUOTA `pilates-cuota`. Es larga como VENCIMIENTOS (que entró en la tarjeta de
  `contable-quien-presento` a ~104 px): mismo tratamiento.
- **Estructura (estimada):** parte 1 20,0 s + cartel 2,2 s + parte 2 18,9 s + cierre 3,5 s = **~44,6 s**; parte 2 +
  cierre 22,4 s (50 %; 55 % con el cartel). **Si la parte 1 se alarga:** primero el rótulo "Los suyos: ni idea" pasa a
  quedar encima del arranque de P3 (−0,8 s); después el inserto del celular de P3 escribe y borra UNA vez en vez de dos
  (−1,0 s); después se saca "¡Qué crack!" (Marcelo solo levanta el bizcocho). **Nunca tocar:** la pausa antes de "¿Me
  pagaste noviembre?" (mín. 0,6 s), el aire después de "Vos sos la contadora." (mín. 0,4 s) ni la pausa antes del audio de
  "una consultita" (0,4 s). **Si la parte 2 se alarga:** Q2 baja a 2,4 s; después se saca "Ahí va, Adri." (Q1 sin voz).
  **Si la parte 2 queda corta (< 50 %):** Q3 suma un plano del celular de Héctor (en su súper) con el recordatorio y "Pagado ✓".
- **Ninguna escena fija de más de 3 s:** cada beat tiene un corte, un inserto o un movimiento (columna cámara).
- **Nadie queda mal parado:** Adriana es una crack (sabe todo de memoria) y es amable: su "defecto" es que le da pudor
  cobrar, y eso es lo que el sistema le resuelve sin que deje de ser amable ("Y le deseé buen fin de semana."). Marcelo es
  de buena fe: no se hace el distraído, le pregunta cuánto le debe por iniciativa propia, y "Vos sos la contadora." es
  lógica, no chicana; en la parte 2 paga el mismo día 1 apenas le llega. La "consultita" es cariño, no abuso. Lucas es
  cómplice. El chiste es contra el extracto sin nombres y el mensaje que no se anima a mandar.
- **Sin datos de afuera** (ver `fuentes.md`). Todos los números son del caso.
- **Proyecto 3D:** copiar `gen.mjs`, `armar.mjs`, `assets/tres.js`, `assets/personajes.js`, `prev.mjs`, `snap.sh`,
  `medir.py`, `medir-sfx.py`, `paso10.sh`, `index.html`, `hyperframes.json`, `package.json` y `assets/vendor/` de
  **`reels/contable-quien-presento`** (el más nuevo de la serie: estudio de mañana con el monitor de Adriana que gira sobre
  su pie, Lucas en su escritorio, lámpara de banquero). Sacar el teléfono de escritorio, la planilla compartida, los
  post-its y a Belén. Traer de **`reels/contable-papeles/assets/tres.js`** la luz de noche del estudio (lámpara verde con
  cadenita) y a **Marcelo** (l. ~550, campera verde oscuro, barba candado), y de **`reels/contable-consultas`** la panadería
  de Marcelo (estante de panes, `crearBandejaBizcocho`, azulejo con guarda verde: l. ~477) y su celular `celM`.

## Voces
Ver `partes/voces.md`. Adriana Autonoe · Marcelo Enceladus · Lucas Sadaltager · cartel Rasalgethi (toma reusada de
`pilates-cuota`). 14 tomas a generar, 73 palabras; con las reusadas se oyen 81 (más la del cartel).

## Personajes
- **Adriana** (dueña, ~55): la de `contable-quien-presento` sin cambios (melena castaña con canas, lentes finos navy,
  camisa blanca, cárdigan navy3, aros crema). P1 `sonrisa` segura mientras recita el IVA (mira a Marcelo, no al monitor:
  es la clave del chiste); en "¿Y a vos cuánto te debo?" se congela con la sonrisa puesta (ojos que se abren un poco,
  cejas arriba, NO susto) y gira la cabeza despacio al monitor; "¿Me pagaste noviembre?" `incredula` suave, chiquita;
  "Vos sos la contadora." un parpadeo lento. P3 de noche: concentrada con el celular en las dos manos, el pulgar que borra;
  "Le deseé buen fin de semana." digna, mentón arriba; con el audio cierra los ojos. Parte 2 `sonrisa` tranquila; Q3 se
  pone el saco y tira de la cadenita de la lámpara; Q4 contesta sin mirar el monitor (como en P1); cierre a cámara.
- **Marcelo** (panadero, ~45, cliente): el de `contable-papeles`/`contable-consultas` sin cambios. P1 sentado del otro lado
  del escritorio, relajado, la bandeja de bizcochos delante; "¡Qué crack!" la señala con un bizcocho en la mano (lejos de
  la boca y de la cara de ella); "Vos sos la contadora." abre las manos, sincero, cejas arriba, media sonrisa (no burla).
  Q1 en la panadería, manos con harina, toca "Pagar" con el nudillo. Q4 igual que P1; en "Claro." asiente y se lleva un
  bizcocho (el bizcocho no entra en la boca: se detiene a la altura del pecho).
- **Lucas** (auxiliar, ~26): el de `contable-quien-presento` sin cambios. P1 al fondo, desenfocado, levanta la vista en
  "Vos sos la contadora." y la baja. P3 con la campera puesta, se asoma por encima del hombro de Adriana (la cabeza a 20 cm
  de la de ella, sin tocarla); se va de puntillas. Q3 el mismo movimiento, sonriendo.
- Sin Belén, Sofi, Fernández ni Héctor (solo sus nombres en el panel y en el recordatorio) ni Jorge.

## Planos, objetos e insertos por beat
| beat | cámara | 3D | capa plana |
|---|---|---|---|
| **P1** 0-4,6 | Cuadro 0: plano 3/4 desde el costado del escritorio, Marcelo de perfil-3/4 a la izquierda, Adriana de frente-3/4 a la derecha, la bandeja de bizcochos entre los dos, el monitor de Adriana de canto, Lucas al fondo desenfocado. En "IVA…" corte a contraplano de Adriana por encima del hombro de Marcelo (plano medio, cara ≥ 18 % del alto); vuelta al plano de los dos en "¡Qué crack!". | Set del estudio de mañana. **Bandeja de bizcochos** (`crearBandejaBizcocho`: medialunas y bizcochos de grasa, que se lean como bizcochos, no galletitas). Monitor de Adriana. | "ESTUDIOS CONTABLES" 130 px entero desde el cuadro 0 (caja navy, recuadro verde), chip "Día 10, 9:00.". Burbuja de Marcelo asomando en el cuadro 0. Burbuja de Adriana; rótulo verde con línea guía a Adriana (1,3 s): "Sabe los números de 60 empresas". |
| **P2** 4,6-11,3 | Plano medio de Adriana, se congela; la cámara hace push-in mientras ella gira la cabeza, el monitor gira sobre su pie hacia cámara (el pie no se despega) y la cámara entra al monitor hasta ≥ 60 % del cuadro (1,6 s); corte a Marcelo en plano medio para "Vos sos la contadora."; aire; plano de los dos con Lucas al fondo levantando la vista. | Monitor que gira (el de quien-presento). Pantalla canvas = el extracto. | **Extracto** (ver Interfaz) con los siete "$ 4.500" sin nombre; rótulo rojo apagado sobre el monitor (1,4 s): "7 pagos de $ 4.500 · ninguno dice de quién". Burbujas. Rótulo rojo apagado sobre Adriana después del remate (1,2 s, sin tapar su cara): "Los suyos: ni idea". |
| **P3** 11,3-20,0 | Chip "Día 10, 21:40.": el escritorio de noche, plano medio de Adriana con el celular bajo la lámpara verde (Lucas poniéndose la campera, desenfocado); inserto del celular (≥ 60 %, 3,0 s: escribe/borra/escribe/borra/manda); plano de los dos: Lucas se asoma por encima del hombro; plano medio de Adriana en "Le deseé…"; detalle del celular que vibra sobre el escritorio (1,0 s); primer plano de Adriana que cierra los ojos; Lucas sale de cuadro. Stinger. | Estudio de noche (luz cálida, la lámpara de banquero verde de papeles). **Celular de Adriana** (`crearCelular`). Campera de Lucas. | Chip "Día 10, 21:40.". Rótulo rojo apagado arriba todo el beat: "Honorarios de noviembre: cobrados 38 de 60 · faltan $ 99.000". **Chat de Adriana** (ver Interfaz). Burbujas de Lucas y Adriana; burbuja de audio de WhatsApp de Marcelo "0:03" con su texto debajo. |
| **Cartel** 20,0-22,2 | - | - | Time card verde: "Un cobro" / "automático" / "más tarde…" (el layout de 3 líneas de `pilates-cuota`/`ferreteria-gremio`). |
| **Q1** 22,2-26,0 | Chip "Día 1, 7:00.": la panadería, plano medio de Marcelo en el mostrador con las manos en la masa; el celular vibra; inserto (≥ 60 %, 2,0 s); vuelta a Marcelo, que sonríe en "Ahí va, Adri.". | Panadería de contable-consultas (azulejo con guarda verde, estante de panes, vitrina con bizcochos), **bollo de masa** sobre el mostrador enharinado, celular de Marcelo (`celM`). | Chip. **Honorario de Marcelo** (ver Interfaz). Rótulo verde (1,3 s): "El día 1 le llega solo a cada cliente". Burbuja. |
| **Q2** 26,0-29,0 | Whoosh de la panadería al estudio de día; push-in al monitor de Adriana (≥ 70 %); Adriana de espaldas en primer término, desenfocada, con la taza. | Monitor, taza. | **Panel "Honorarios de diciembre"** (ver Interfaz), las filas que se marcan solas con tic y el contador 0 → 41. Rótulo verde (1,3 s): "Cada pago se marca solo, con nombre y recibo". Sin voz. |
| **Q3** 29,0-35,3 | Chip "Día 7.": el panel con el renglón del recordatorio; inserto chico del mensaje que sale volando del panel (1,8 s). Chip "Día 9, 18:00." (r1: antes "Día 10, 18:00.", que quedaba antes del "Día 10, 9:00." de Q4): el encuadre de P3 pero de día (sol por la ventana, la lámpara prendida igual), Adriana se pone el saco; Lucas se asoma por encima del hombro (mismo movimiento de P3); Adriana tira de la cadenita y apaga la lámpara en "buen fin de semana". | Monitor, lámpara de banquero con cadenita, saco de Adriana en el respaldo. | Chips. **Recordatorio** y **panel del día 10** (ver Interfaz). Rótulo verde (1,3 s): "A los que faltan, un recordatorio amable. Solo.". Burbujas. |
| **Q4** 35,3-41,1 | El encuadre del cuadro 0 (callback); contraplano de Adriana en "Nada. Pagaste el día uno." con el monitor de reojo en el borde (la fila de Marcelo en verde); vuelta a Marcelo en "Claro. Vos sos la contadora.". | La bandeja de bizcochos (llena otra vez), monitor. | Chip "Día 10, 9:00.". Burbujas (la de "¿Y a vos cuánto te debo?" idéntica a la de P1). Sin rótulo. |
| **Cierre** 41,1-44,6 | Adriana a cámara, plano medio en su escritorio, la bandeja a un lado y el monitor con el panel en verde al otro; Lucas desenfocado atrás. | - | Tarjeta desde "Comentá": "Comentá" / "HONORARIOS" (recuadro verde; ~104 px si a 130 no entra, dentro del 80 % seguro) / "y te mando cómo funciona para tu estudio" · el último segundo: "Cobro de honorarios automático, con recibo y recordatorio" / "scalerics.com" en verde. |

## Objetos nuevos o adaptados (que no se confundan con otra cosa)
- **Bandeja de bizcochos:** `crearBandejaBizcocho` de personajes.js (bandeja de cartón crema con medialunas doradas y
  bizcochos de grasa; si existe la variante con papel, mejor). Tiene que leerse "panadería uruguaya", no "galletitas".
  Continuidad: en P1 y Q4 sobre el escritorio de Adriana; en el cierre a un lado. No en P3 (de noche ya no está).
- **Celular de Adriana:** `crearCelular` existente, funda navy. El pulgar sobre la pantalla, sin atravesarla.
- **Lámpara de banquero con cadenita:** la de `contable-papeles` (pantalla verde, base bronce). La cadenita se mueve cuando
  la tira (Q3).
- **Bollo de masa y harina:** esfera achatada crema con harina (manchas blancas planas) sobre el mostrador de la
  panadería. Manos de Marcelo con un poco de blanco (o guantes no: harina).
- **Saco de Adriana:** el cárdigan ya es navy; el saco es crema o navy2, colgado del respaldo de la silla en Q3 (si
  ponérselo es caro de animar, alcanza con que lo descuelgue y se lo cuelgue del brazo).
- Se reutiliza sin tocar: paredes, piso, biblioratos, ventana, escritorios, sillas, monitores, taza, `crearGlobo`,
  `crearRotulo`, `crearTarjeta`, time card.

## Interfaz: textos exactos
Lexend, textos ≥ 36 px en el cuadro final; números en mono. Rojo apagado `#c7655b` SOLO para el problema (los "$ 4.500"
sin nombre, "Los suyos: ni idea", "38 de 60 · faltan $ 99.000"); verde `#5ce611` para lo resuelto (Pagar, ✓, contadores,
HONORARIOS). Chat, extracto y panel genéricos, sin logos ni colores de ningún banco, pasarela ni app de mensajería.
- **Extracto (P2, monitor de Adriana):** título "Movimientos · Cuenta del estudio" (sin nombre de banco) · columnas FECHA ·
  CONCEPTO · IMPORTE · siete filas: "08/11 · TRANSF. RECIBIDA · $ 4.500" / "08/11 · TRANSF. RECIBIDA · $ 4.500" /
  "09/11 · TRANSF. RECIBIDA · $ 4.500" / "09/11 · DEPÓSITO · $ 4.500" / "10/11 · TRANSF. RECIBIDA · $ 4.500" / "10/11 ·
  TRANSF. RECIBIDA · $ 4.500" / "10/11 · TRANSF. RECIBIDA · $ 4.500". Los siete importes en rojo apagado al terminar
  "¿Me pagaste noviembre?" (uno tras otro, k-tick).
- **Chat de Adriana (P3), "Marcelo · Panadería":** arriba, el último globo de Marcelo (gris crema): "¡Gracias, Adri!
  Mañana te llevo bizcochos." · barra de escribir: (1) "Hola, Marcelo. Perdón que te moleste con esto, pero…" → se borra
  de atrás para adelante; (2) "Marcelo, ¿me podrás mandar el comprobante de…" → se borra; (3) "¡Buen fin de semana,
  Marcelo!" → enviado, globo verde claro con ✓✓. Después, globo de audio de Marcelo "0:03" (ícono de micrófono genérico).
- **Honorario de Marcelo (Q1), chat genérico "Estudio Adriana":** "Hola, Marcelo." / "Tus honorarios de diciembre:" /
  **"$ 4.500"** (grande) / "Vencen el día 10." · botón verde "Pagar" · debajo, chico: "Tarjeta, débito o transferencia" →
  al tocar: "Pagado ✓" (verde, grande) · "Recibo enviado ✓".
- **Panel (Q2, monitor de Adriana):** título **"Honorarios de diciembre"** · contador "Cobrados **0 → 41** de 60" ·
  filas que pasan de "Pendiente" (crema) a "Pagado ✓" (verde) con su fecha: "Panadería Marcelo · $ 4.500 · Pagado ✓
  01/12 · recibo ✓" / "Ferretería Fernández · $ 4.500 · Pagado ✓ 02/12 · recibo ✓" / "Taller Rolo · $ 4.500 · Pagado ✓
  02/12 · recibo ✓" / "Súper Héctor · $ 4.500 · Pendiente".
- **Recordatorio (Q3):** renglón del panel "Día 7 · Faltan 19 · Recordatorio amable enviado ✓" · el mensaje (chat genérico
  "Estudio Adriana"): "Hola, Héctor. Te dejamos de nuevo el link de tus honorarios de diciembre. ¡Buen fin de semana!"
  con el botón verde "Pagar". (A Héctor, que figura Pendiente en Q2; nunca a Fernández, que ya pagó el 02/12.)
- **Panel del día 10 (Q3):** "Honorarios de diciembre · Cobrados **58** de 60 · **$ 261.000**" en verde · "Faltan 2".
- **Tarjeta del cierre:** "Comentá" / "HONORARIOS" / "y te mando cómo funciona para tu estudio" · línea chica "Cobro de
  honorarios automático, con recibo y recordatorio · scalerics.com".

**Números idénticos en todas partes:** 60 clientes · honorario $ 4.500 (el mismo para los clientes del ejemplo) · IVA de
Marcelo $ 14.300, vence el 23 (los mismos de `contable-consultas`) · noviembre: 7 pagos sin nombre en el extracto,
cobrados 38 de 60, faltan 22 × $ 4.500 = **$ 99.000** · diciembre: el 1 le llega a todos, Marcelo paga el 01/12, día 7
faltan 19 (41 cobrados), día 10 cobrados 58 × $ 4.500 = **$ 261.000**, faltan 2.

## SFX (de `assets/sfx` de contable-quien-presento / contable-papeles; techo -31 LUFS por efecto, voz ≥ 6 LU arriba)
- Ambiente: estudio de mañana (tráfico lejano, pájaros, teclados bajos); de noche, solo un reloj y la calle lejos; la
  panadería con un horno/ventilador bajo.
- P1: `pop` (título, burbujas), `k-carton` o `madera-golpe` suave (la bandeja al escritorio, en el cuadro 0 ya apoyada: solo
  la cola).
- P2: la música baja en la pausa; `silla`/`k-creak` (el monitor que gira), `k-tick-1` por cada importe que se pone rojo,
  `glitch-1` suave con el rótulo; nada encima de "Vos sos la contadora.".
- P3: `whoosh-short` (salto de hora), `key-press` por letra al escribir, `k-tick-2` rápido al borrar, `swoosh`/`envio`
  (mensaje enviado), `vibra` + `notification` (el audio de Marcelo), `stinger` al final.
- Cartel: `whoosh` + `pop` por línea.
- Q1: `vibra`, `click-soft` (Pagar), `ding` (Pagado ✓).
- Q2: `whoosh`, `k-tick-1` por fila marcada, `k-tick-2` en el contador.
- Q3: `envio` (sale el recordatorio), `ding` (58 de 60), `k-cloth_1` (el saco), `click` metálico de la cadenita.
- Q4: `pop` por burbuja.
- Cierre: `pop` en "HONORARIOS".
- **Música:** la de la serie contable (la que usó `contable-quien-presento`) en la parte 1, baja en la pausa de P2 y corta
  seca en el stinger; la versión llena en la parte 2 y el cierre.

## Portada (propuesta)
El cuadro 0 limpio (sin título ni burbujas): Marcelo y Adriana frente a frente con la bandeja de bizcochos llenando la
mitad de arriba, Adriana congelada con la sonrisa puesta (el cuadro de "¿Y a vos cuánto te debo?", ~6,2 s, VER=portada).
`chica` "Día 10, 9:00." · `grande` "¿Cuánto te debo?" · `sello` "CONTABLES". Copiado de `contable-quien-presento` (navy
`#0b1220`, velo "11,18,32", verde `#5ce611`); `t` y `fondo_limpio` los define el constructor.

## Riesgos para el constructor
- **El chiste de P1 depende de que Adriana recite SIN mirar nada** (ni monitor ni papel): mirada a Marcelo, sonrisa,
  contraplano limpio. Y de que el congelamiento se lea como "me agarraste", no como enojo ni susto.
- **El inserto del celular de P3** tiene que leerse en 3 s: letra ≥ 40 px, el borrado rápido y obvio (de atrás para
  adelante), el tercer texto se manda con un sonido claro. Si no entra, solo un borrado (ver "Estructura").
- **"Vos sos la contadora."** depende de un Marcelo amable: manos abiertas y sonrisa, nunca sobrador.
- **Callbacks:** Q4 = cuadro 0 (mismo encuadre, misma bandeja, misma burbuja y audio de "¿Y a vos cuánto te debo?"); Q3
  = P3 de día (mismo escritorio, mismo movimiento de Lucas por atrás, el mismo audio de "¿Le cobraste?"); el
  recordatorio de Q3 termina en "¡Buen fin de semana!" (callback del mensaje que ella mandó en P3).
- **Continuidad:** extracto solo en P2; panel solo en la parte 2; la lámpara prendida en P3 y Q3 (se apaga en Q3); la
  bandeja en P1, Q4 y cierre; Lucas con campera en P3 y Q3; noviembre en la parte 1, diciembre en la parte 2.
- **Recordatorio a Héctor, no a Fernández** (Fernández ya pagó el 02/12 en el panel de Q2).
- **STT:** "catorce mil trescientos", "veintitrés", "consultita" y "HONORARIOS" claros; "¿Me pagaste noviembre?" sin que
  suene a "me pagaste, noviembre".
- **Duración:** si la parte 1 pasa de 20,5 s, aplicar los recortes de "Estructura" en ese orden; parte 2 + cierre no
  baja de 22 s.
