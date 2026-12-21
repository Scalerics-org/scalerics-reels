> (constructor, r1) La palabra del cierre es **LLEGÓ** (decisión del coordinador). Lo construido difiere de este plan: ver
> NOTAS-constructor.md (recortes de la ronda 1: sin el miércoles, sin "¿Sale o no sale?", sin la línea de Óscar en Q3,
> el pedido de la parte 2 el viernes 11/12 a las 17:00).

# taller-el-repuesto · plan · TALLERES MECÁNICOS, dolor + solución (3D real), ~51,8 s

**De qué trata.** "Mecánica Óscar", la semana del lunes 14/12/2026. El hatchback blanco de Walter (SBC 4127) está
ADENTRO del taller desde el viernes 11, en el lugar al lado del elevador, con el capó abierto y el hueco del radiador
vacío ("ESPERA RADIADOR" en el parabrisas). El radiador se le pidió a Hugo por un audio de WhatsApp, sin fecha y sin que
quede quién lo pidió. Lunes 8:30, Walter asomado al portón: **"Óscar, ¿llegó el radiador?"** / **"Maxi, ¿llegó?"** /
**"¿Usted lo pidió?"** / **"Lo pediste vos."** / pausa, se miran / **"Mañana llega, Walter."**. Montaje con el mismo plano
cada día: martes, miércoles (Walter con lentes de sol), jueves (Walter con sombrilla y heladerita: **"El sábado me voy a
La Paloma, eh."**): **"¿Llegó?"** / **"Mañana."**; Óscar, desde el martes, toma mate sentado en una caja de cartón grande.
Rótulo: lugar ocupado 5 días · 3 trabajos que no entraron: $ 44.400. Viernes 9:00, Óscar llama a Hugo sentado en la caja:
**"Hugo, el radiador de Walter. ¿Sale o no sale?"** / **"Te lo dejé el martes."** / pausa, Maxi mira la caja /
**"Jefe… está sentado arriba."**. Óscar se para: la caja dice "RADIADOR · MECÁNICA ÓSCAR", remito del martes 11:10.
Remate del remate: Walter se asoma con la sombrilla: **"¿Llegó?"** / Óscar tapa la caja con el cuerpo: **"Recién, Walter.
Recién."**. Cartel **"Un pedido con aviso más tarde…"**. Parte 2: el lunes, Óscar carga el pedido en la orden 1.652
desde la tablet (**"Radiador para Walter. Pedido."**; **"¿Quién lo pidió?"** / **"Yo. Dice acá."**); el martes Hugo deja
la caja, Maxi la escanea y a Walter le llega solo "Llegó tu radiador. Tu auto sale mañana a las 12." (**"¡Llegó!"**);
el panel "Esperando repuesto" marca el atrasado de Sergio (**"Lo de Sergio viene atrasado. Ya le aviso."**); el miércoles
12:00 Walter entra con la sombrilla (**"¡Óscar! Vine a las doce."** / **"Y sale a las doce."** / **"¡A La Paloma!"**),
entra otro auto al lugar, y Maxi con la caja aplastada: **"Jefe, ¿y la caja?"** / **"Tirala. Me compré un banquito."**.
Cierre: Óscar a cámara: **"Comentá LLEGÓ y te mando cómo funciona para tu taller."**

- **Producto: sistema a medida de pedidos de repuestos atados a la orden de trabajo** (sistema a medida; NO es agente de
  IA y no se lo llama así, ni "bot"). Lo que hace y se muestra: desde la orden, el taller registra el pedido del repuesto
  con proveedor, quién lo pidió, cuándo y la fecha prometida; la orden queda "Esperando repuesto"; cuando llega, se
  escanea la etiqueta en la recepción (o se toca "Recibido") y el sistema lo cruza con la orden abierta y avisa solo al
  mecánico y al cliente por WhatsApp, con la fecha de salida que puso el taller; si pasa la fecha prometida y no llegó,
  aparece atrasado en el panel "Esperando repuesto" para avisarle al cliente antes de que pregunte.
  **Lo que NO se promete:** no compra solo ni elige proveedor (el pedido lo hace una persona: "Pidió: Óscar"), no sabe
  dónde está el envío del proveedor ni lo rastrea, no repara ni calcula el tiempo de trabajo (el "sale mañana a las 12"
  lo pone el taller), no cobra, no llama por teléfono. "Avisar a Sergio" manda un WhatsApp con un texto que arma el
  taller; no es un agente que conversa. Se nombra en el cartel, en la línea chica final y en `descripcion.txt`. El cartel
  no dice "Scalerics".
- **Estructura (estimada):** parte 1 24,0 s + cartel 2,2 s + parte 2 22,4 s + cierre 3,2 s = **~51,8 s**; parte 2 +
  cierre 25,6 s (**51,6 %** sin el cartel; 55,8 % con él). **Si la parte 1 se alarga** (las tomas reales suelen salir +2-4
  s): primero se saca el miércoles del montaje (quedan martes y jueves, ~1,5 s menos; los lentes de sol pasan al
  jueves); después el inserto chico de Hugo en P3 (queda solo su voz con la pantalla de llamada encima del plano de
  Óscar); después el inserto del audio de WhatsApp en P1 se acorta a 0,6 s. **Si la parte 2 se alarga:** primero Q3
  pierde la línea de Óscar (20-oscar: el panel se entiende mudo con el rótulo); después el rótulo de Q1. **Si la
  solución queda debajo del 50 %, recortar la parte 1 primero.** **Nunca tocar:** la pausa antes de "Jefe… está sentado
  arriba." (≥ 0,8 s, música cortada, Óscar mira a Maxi y Maxi baja la vista a la caja), el push-in a la etiqueta
  "RADIADOR" con el remito (≥ 1,0 s, se tiene que leer sin sonido), la caja bajo Óscar visible en el montaje (si no se
  ve que está sentado en una caja desde el martes, el remate no tiene preparación), y el "¿Llegó?" de Walter justo
  después de la revelación.
- **Ninguna escena fija de más de 3 s:** cada beat tiene un corte, un inserto o un cambio fuerte.
- **Nadie queda mal parado.** Walter es buen cliente: pasa a preguntar con buena onda y solo quiere irse a la costa.
  Óscar trabaja: el radiador lo dejaron un martes de taller lleno, la caja quedó en el piso al lado del banco y se
  volvió asiento, como pasa con cualquier caja en un taller. Maxi no tiene la culpa ni Óscar tampoco: el problema es que
  el pedido no quedó en ningún lado (audio de WhatsApp, sin fecha, sin quién). Hugo cumplió (lo dejó el martes). El
  "Recién, Walter. Recién." es la mentirita piadosa que cualquier dueño dijo alguna vez; no engaña a Walter en nada
  que le cueste (el repuesto está, el auto sale). El chiste es contra la caja y el audio perdido, no contra nadie.
- **Sin datos de afuera** (ver `fuentes.md`): todos los números son del caso y cierran entre sí; lo técnico (que con el
  radiador perdiendo el auto no conviene que ande, por eso queda en el taller) está chequeado.
- **Proyecto 3D: copia de `reels/taller-quien-autorizo`** (el más nuevo de los talleres: gen.mjs, tres.js con el
  taller, elevador, banco, portón a la vereda, tablet en atril, hatchback blanco SBC 4127, oficina de Walter con el
  escritorio, `crearCelular`, insertos, globos, rótulos, chips, tarjetas, time card, partes/*.sh), con
  `assets/personajes.js` de la copia más nueva (están `oscar`, `maxi`, `walter`, `hugo`, `clienta`, `sergio`,
  `daniel`). Hugo y su mostrador/furgón: de `taller-te-transfiero`. **Se sacan** de taller-quien-autorizo: la rueda
  sacada con pinza y pastilla, la linterna, el reloj de pared (o queda de fondo sin protagonismo), la reunión de Walter
  con los compañeros, el segundo elevador. **Se suman:** el capó abierto del hatchback con el frente sin radiador, la
  **caja del radiador**, el **banquito** nuevo, la **sombrilla**, los **lentes de sol** y la **heladerita** de Walter
  (la sombrilla ya existe en `dist-vacaciones/assets/tres.js` y `vete-guarderia`), el lector de código de Maxi.

## Voces (Gemini TTS; tonos en `partes/lineas.tsv`)
Óscar = **Charon** · Walter = **Umbriel** · Maxi = **Puck** · Hugo = **Sadachbia** (los de siempre en los talleres;
Hugo como en `taller-te-transfiero`) · cartel = **Rasalgethi**, toma nueva ("Un pedido con aviso más tarde.", ~2,2 s).

| id | quién | voz | texto | dónde |
|---|---|---|---|---|
| 01-walter | Walter | Umbriel | Óscar, ¿llegó el radiador? | P1 (cuadro 0) |
| 02-oscar | Óscar | Charon | Maxi, ¿llegó? | P1 |
| 03-maxi | Maxi | Puck | ¿Usted lo pidió? | P1 |
| 04-oscar | Óscar | Charon | Lo pediste vos. | P1 |
| 05-oscar | Óscar | Charon | Mañana llega, Walter. | P1 |
| 06-walter | Walter | Umbriel | ¿Llegó? | P2 martes, **P2 miércoles y P3 (mismo audio)** |
| 07-oscar | Óscar | Charon | Mañana. | P2 martes y **miércoles (mismo audio)** |
| 08-walter | Walter | Umbriel | El sábado me voy a La Paloma, eh. | P2 jueves |
| 09-oscar | Óscar | Charon | Mañana. | P2 jueves (toma distinta: más bajito, menos convencido) |
| 10-oscar | Óscar | Charon | Hugo, el radiador de Walter. ¿Sale o no sale? | P3 |
| 11-hugo | Hugo | Sadachbia | Te lo dejé el martes. | P3 (por teléfono) |
| 12-maxi | Maxi | Puck | Jefe… está sentado arriba. | P3 (remate) |
| 13-oscar | Óscar | Charon | Recién, Walter. Recién. | P3 (remate del remate) |
| 14-narrador | Narrador | Rasalgethi | Un pedido con aviso más tarde. | cartel (toma nueva) |
| 15-oscar | Óscar | Charon | Radiador para Walter. Pedido. | Q1 |
| 16-maxi | Maxi | Puck | ¿Quién lo pidió? | Q1 |
| 17-oscar | Óscar | Charon | Yo. Dice acá. | Q1 |
| 18-hugo | Hugo | Sadachbia | Óscar, el radiador. | Q2 |
| 19-walter | Walter | Umbriel | ¡Llegó! | Q2 |
| 20-oscar | Óscar | Charon | Lo de Sergio viene atrasado. Ya le aviso. | Q3 (lo primero que se saca si se alarga) |
| 21-walter | Walter | Umbriel | ¡Óscar! Vine a las doce. | Q4 |
| 22-oscar | Óscar | Charon | Y sale a las doce. | Q4 |
| 23-walter | Walter | Umbriel | ¡A La Paloma! | Q4 |
| 24-maxi | Maxi | Puck | Jefe, ¿y la caja? | Q4 |
| 25-oscar | Óscar | Charon | Tirala. Me compré un banquito. | Q4 (remate chico) |
| 26-oscar | Óscar | Charon | Comentá LLEGÓ y te mando cómo funciona para tu taller. | cierre |

Palabras habladas: ~107 en 26 archivos (con 06 y 07 reusados: ~111 dichas). **26 tomas a generar.** Graciela, Sergio y
Daniel sin voz (Graciela solo entra con su auto en Q4; Sergio y Daniel solo en el panel).

**Callbacks** (la frase idéntica o casi, otra respuesta):
- "¿Llegó?" (01 / 06): parte 1, cada día, "Mañana."; después de la revelación, "Recién." / parte 2, Walter no pregunta:
  le llega el aviso y él mismo dice "¡Llegó!".
- "¿Quién lo pidió?": P1 Maxi y Óscar se lo pasan ("¿Usted lo pidió?" / "Lo pediste vos.") / Q1 "Yo. Dice acá.".
- "Mañana" (05 / 07 / 09): la promesa sin fecha / "Tu auto sale mañana a las 12." en el WhatsApp de Q2, una promesa con
  hora que se cumple ("Vine a las doce." / "Y sale a las doce.").
- La caja: el asiento de Óscar toda la semana / aplastada en la mano de Maxi, "Me compré un banquito.".
- La sombrilla de Walter: cada día más de playa sin irse / "¡A La Paloma!" con el auto.
- Rótulo: "Lugar ocupado: 5 días" (rojo apagado) / "Salió al otro día · el lugar, libre" (verde) con el auto de Graciela
  entrando.

## Personajes y poses
- **Óscar = `ELENCO.oscar`**, ropa de trabajo, trapo en el bolsillo, el **mate** (y el termo en el banco). P1 de pie
  junto al banco, `neutra`; en la pausa mira a Maxi; "Mañana llega, Walter." con `sonrisa` tranquilizadora. P2 sentado
  en la caja con el mate, `neutra` → jueves `resignado` chico. P3 sentado, celular a la oreja; en la pausa sube la vista
  a Maxi (`sorpresa` chica); se para despacio mirando la caja; en "Recién." se pone delante de la caja con `sonrisa`
  forzada (una ceja arriba). Parte 2: `sonrisa`, resolutivo; Q4 se sienta en el banquito, digno.
- **Walter = `ELENCO.walter`** (campera). P1 con la mochila del trabajo, `esperanza`. Miércoles: lentes de sol en la
  cabeza. Jueves y P3: lentes, sombrilla al hombro y heladerita (que la sombrilla no atraviese el marco del portón ni la
  cabeza). Q2 en su escritorio, levanta el puño (`feliz`). Q4 entra con la sombrilla, la levanta en "¡A La Paloma!".
- **Maxi = `ELENCO.maxi`**: P1 al fondo con un trapo; en la pausa mira a Óscar. P3 baja la vista despacio a la caja
  (el gesto tiene que leerse: cabeza que baja + ojos `y` negativo). Remate del remate: mira a cámara (0,4 s). Q2 con el
  lector de mano. Q4 con la caja aplastada.
- **Hugo = `ELENCO.hugo`**: P3 en su mostrador de repuestos (inserto 0,9 s, el celular en la oreja). Q2 entra al taller
  con la caja en brazos y la apoya en el mostrador.
- **Graciela = `ELENCO.clienta`**: Q4, solo su auto que entra al lugar (ella al volante, sin voz).

## Planos, objetos e insertos por beat
| beat | cámara | 3D | capa plana |
|---|---|---|---|
| **P1** 0-7,5 | Plano general desde adentro del taller hacia el portón: el hatchback blanco con el capó abierto en primer término a la izquierda (llena la mitad de abajo, el hueco del radiador a la vista), Walter en el portón con la luz de la mañana, Óscar al lado del banco con el mate, Maxi al fondo. Push-in lento a Walter en su línea. Contraplano de Maxi, contraplano de Óscar. Pausa: plano a dos Óscar y Maxi. **Inserto ≥ 60 % (0,8 s): el celular de Óscar con el chat "Hugo Repuestos"**, un audio de 0:42 "vie 11/12" sin respuesta. Vuelta al general: "Mañana llega, Walter.", Walter pulgar arriba y se va. | Taller de taller-quien-autorizo. Hatchback SBC 4127 **en el piso**, capó abierto (varilla), frente con el hueco del radiador (mangueras sueltas colgando), papel "ESPERA RADIADOR" en el parabrisas. Banco, termo y mate. Portón a la vereda. | "TALLERES MECÁNICOS" ≥ 130 px (caja navy, recuadro verde) y chip "Lunes, 8:30." desde el cuadro 0. Burbujas (≥ 44 px). |
| **P2** 7,5-14,1 | **El mismo plano general fijo los tres días** (la regla de tres se entiende por la repetición), con un push-in corto distinto cada vez y un corte seco con whoosh corto entre días. Óscar, desde el martes, sentado en la **caja** al lado del banco (la etiqueta del lado que no se ve), con el mate. Walter en el portón: martes con mochila, miércoles con lentes de sol en la cabeza, jueves con lentes, sombrilla al hombro y heladerita. | **Caja de cartón grande** (~70 × 50 × 20 cm, cartón marrón claro con cinta, chata y ancha como la de un radiador). Sombrilla (rayas crema y verde de marca, NO de una marca real), heladerita navy, lentes. | Chips "Martes." / "Miércoles." / "Jueves.". Burbujas. Rótulo rojo apagado con guía al auto (1,4 s): "Lugar ocupado: 5 días" / "3 trabajos que no entraron: $ 44.400". |
| **P3** 14,1-24,0 | Chip "Viernes, 9:00."; plano medio de Óscar sentado en la caja, celular a la oreja, mate en la otra mano. **Inserto (0,9 s): Hugo en su mostrador de repuestos** con el celular. **Pausa ≥ 0,8 s**: primer plano de Óscar que sube la vista; contraplano de Maxi que baja la vista despacio. "Jefe… está sentado arriba." Óscar se para (plano medio, la cámara baja con él). **Push-in a la caja ≥ 60 % (1,0-1,2 s)**: la etiqueta "RADIADOR · MECÁNICA ÓSCAR" y el remito pegado. Corte al general: Walter en el portón con la sombrilla: "¿Llegó?"; Óscar da un paso y tapa la caja con el cuerpo: "Recién, Walter. Recién."; Maxi mira a cámara. Stinger. | Mostrador de Hugo (de taller-te-transfiero, o una estantería de repuestos simple con cajas). Caja con etiqueta y remito (textura de canvas). | Chip. Burbujas. Pantalla de llamada genérica sobre el inserto de Hugo: "Óscar Mecánica". Etiqueta de la caja (en 3D, textura): "RADIADOR" grande · "MECÁNICA ÓSCAR" · remito "Entregado: mar 15/12 · 11:10". |
| **Cartel** 24,0-26,2 | - | - | Time card verde con manchas y burbujas: "Un pedido" / "con aviso" / "más tarde…" (la de taller-quien-autorizo con otro texto; nunca "Scalerics"). |
| **Q1** 26,2-31,0 | Chip "Lunes, 8:30."; el encuadre del cuadro 0, el auto con el capó abierto, pero Óscar en la tablet del atril. **Inserto de la tablet ≥ 60 % con push-in (2,0 s).** Plano a dos: Maxi pregunta, Óscar señala la tablet con el mate. | Tablet en atril. | **Orden 1.652 en la tablet:** "SBC 4127 · Walter" · "Radiador" · botón [Pedir al proveedor] → tarjeta "Pedido a: Hugo Repuestos" / "Pidió: Óscar · lun 14/12 · 8:32" / "Llega: mar 15/12" · chip de estado "Esperando repuesto". Rótulo verde (1,2 s): "El pedido queda en la orden". |
| **Q2** 31,0-37,2 | Chip "Martes, 11:10."; plano medio del mostrador del taller: Hugo apoya la caja "RADIADOR". Maxi pasa el lector por la etiqueta (pip, luz roja del lector). **Inserto de la tablet (1,6 s).** Corte a la oficina de Walter: el celular boca arriba en el escritorio se ilumina; **inserto del celular ≥ 60 % con push-in (1,8 s)**. Walter levanta el puño, la sombrilla apoyada atrás. | Mostrador, caja, lector de mano (pistola de código de barras navy). Escritorio de oficina de Walter (de taller-quien-autorizo). | Tablet: "Recibido ✓ · Radiador · Orden 1.652 · Walter" / "Avisado: Maxi ✓ · Walter ✓". **Chat genérico de "Mecánica Óscar"** (sin logo ni verde de WhatsApp): "Hola Walter. Llegó tu radiador. Tu auto sale mañana a las 12." |
| **Q3** 37,2-41,4 | La tablet del atril a pantalla, **push-in al panel (2,5 s)**; el dedo de Óscar toca "Avisar a Sergio" → "Avisado ✓". | Tablet. | **Panel "Esperando repuesto":** "SBC 4127 · Walter · Radiador · Llegó mar 11:10 ✓" (verde) · "SAF 7713 · Sergio · Kit de embrague · Prometido lun 14/12 · Atrasado 1 día" (rojo apagado, aviso que pulsa) + botón [Avisar a Sergio] · "SDA 6182 · Daniel · Rótulas · Llega jue 17/12" (crema). Rótulo verde (1,3 s): "Si el proveedor se atrasa, te enterás antes que el cliente". |
| **Q4** 41,4-48,6 | Chip "Miércoles, 12:00."; el plano general del portón (el de P2): el auto de Walter armado, capó cerrado. Walter entra con la sombrilla y la heladerita; Óscar le da la llave (plano a dos). Walter levanta la sombrilla. El auto sale por el portón (1,0 s) y entra el de Graciela al lugar (1,0 s). Maxi cruza con la caja aplastada; Óscar se sienta en el banquito nuevo (plano medio, push-in corto). | Banquito de taller (asiento redondo navy, tres patas metálicas). Caja aplastada. Llave. Auto de Graciela. | Burbujas. Rótulo verde con guía al lugar (1,3 s): "Salió al otro día · el lugar, libre". |
| **Cierre** 48,6-51,8 | Óscar a cámara, sentado en el banquito, mate en mano; la tablet en el atril atrás con "Esperando repuesto: 2"; push-in suave. | Taller. | Tarjeta "Comentá" / "LLEGÓ" (recuadro verde) / "y te mando cómo funciona para tu taller" desde "Comentá" · el último 1,5 s, línea chica "Cada repuesto pedido, en la orden y con aviso cuando llega" / "scalerics.com" en verde. |

## Objetos nuevos (que no se confundan con otra cosa)
- **El frente del auto sin radiador**: capó abierto con la varilla, el hueco donde va el radiador (rectángulo oscuro
  detrás de la parrilla), dos mangueras negras sueltas que cuelgan. Con el papel "ESPERA RADIADOR" no hay dudas.
- **La caja del radiador**: chata, ancha y larga (más ancha que alta), cartón marrón claro con cinta de embalar y una
  etiqueta blanca; tiene que verse como una caja de repuesto y no como una de mudanza. Que aguante a Óscar sentado sin
  hundirse (sin aplastar la geometría). En la parte 2, aplastada (plano doblado) en la mano de Maxi.
- **El banquito** de taller nuevo: asiento redondo acolchado navy, patas metálicas; brillante, "recién comprado".
- **Sombrilla**, **lentes de sol**, **heladerita**: que escalen de a uno (miércoles lentes, jueves todo).
- **Lector de código de barras** de mano con su luz.
- Se reutiliza de taller-quien-autorizo / taller-te-transfiero: el taller, elevador, banco, portón, tablet en atril,
  hatchback SBC 4127, escritorio de Walter, mostrador/estantería de Hugo, auto de Graciela, celulares e insertos, chips,
  globos, rótulos con guía, tarjetas, time card.

## Fondo y paleta
Taller "Mecánica Óscar" de día, paredes navy claro `#16243d` con zócalo crema `#efeee5`, acentos verde `#5ce611` (la
tablet, el banquito no: navy), rojo apagado solo para el problema (rótulo de P2, el atrasado del panel). Capa plana sobre
fondo navy `#0b1220` (chips, tarjetas, cierre) como en taller-quien-autorizo. Sin marcas de autos, repuestos, chat ni
sombrilla.

## Sonido (todo real, ya en el repo; ver `fuentes.md`)
Ambiente de taller (`bsb-neumatica.wav` lejana, `calle-tramo.wav` en el portón); sorbo de mate (`sorbo.wav`) en P2;
whoosh corto entre los días del montaje; música pizzicato que se corta seca en la pausa antes de "Jefe… está sentado
arriba."; crujido de cartón cuando Óscar se para (`bsb-caja.wav`); stinger antes del cartel. Parte 2: clic suave en la
tablet, `bsb-caja.wav` al apoyar la caja, `bsb-pip.wav` del lector, `notification.mp3` en el celular de Walter,
`cero.mp3` en cada "✓", `llaves.wav` en Q4, `motor.mp3` / `auto-pasa.wav` del auto que sale y `auto-entra.wav` del de
Graciela, `bsb-cinta.wav` o `papel.wav` para la caja aplastada, `k-metal-click.wav` del banquito. Faltaría (si se quiere):
el ruido de una sombrilla que se abre/sacude, CC0 (no imprescindible: `k-cloth_2.wav` sirve).

## Pausas que no se tocan
- La pausa antes de "Jefe… está sentado arriba." (≥ 0,8 s, música cortada, las dos miradas).
- El push-in a la etiqueta "RADIADOR" (≥ 1,0 s).
- La pausa en P1 entre "Lo pediste vos." y "Mañana llega, Walter." (≥ 0,7 s).
- Entre "Tirala." y "Me compré un banquito." (la micro pausa del audio, ~0,3 s).
