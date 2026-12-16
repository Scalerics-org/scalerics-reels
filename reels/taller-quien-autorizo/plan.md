# taller-quien-autorizo · plan · TALLERES MECÁNICOS, dolor + solución (3D real), ~46,3 s

**De qué trata.** Martes 15/12, 9:40, "Mecánica Óscar". El hatchback blanco de Walter (SBC 4127) arriba del elevador
para un cambio de aceite, la rueda delantera sacada. Maxi alumbra con la linterna: **"Jefe, las pastillas de adelante:
en el hierro."**. Óscar llama: en una oficina, el celular de Walter vibra boca abajo y se corre solo sobre la mesa.
**"No atiende."** / Maxi: **"Walter siempre dice que sí."**. Flash gris "La otra vez.": Walter en el mostrador con una
boleta, **"¿Y quién te autorizó?"**. Óscar: **"Esperamos."**. Montaje: el reloj gira de 10:00 a 15:40, el auto sigue
arriba; Graciela en el portón (burbuja muda "¿Hay lugar?") / Maxi: **"Está Walter."**; la camioneta de Daniel frena y
sigue. Rótulo: elevador parado 8 h 30 min · 2 autos que no entraron: $ 31.200. 18:10, Walter entra contento:
**"¡Óscar! ¿Todavía arriba?"** / **"Te llamé cinco veces."** / **"¿Y por qué no las cambiaste?"** / pausa, Óscar y
Maxi se miran / **"¡Si yo siempre digo que sí!"**. Remate del remate: Óscar marca delante suyo, el celular de Walter
vibra en su mano, "Mecánica Óscar · llamando", el pulgar corta: **"Uh, el taller. Después llamo."**. Cartel **"Una
aprobación con foto más tarde…"**. Parte 2: el mismo martes 9:40, la misma línea de Maxi; Óscar: **"Sacale foto,
cargalo y bajalo."**; la tablet: foto de la pastilla en la orden 1.640, "$ 9.200", [Enviar a Walter] → "Esperando
aprobación"; el auto baja y entra Graciela (**"Pasá, Graciela."**). 10:42, Walter en una reunión: le llega la foto con
[Aprobar] [Solo lo pedido], toca Aprobar y susurra **"Aprobado."**; en la tablet del taller "Aprobado por Walter · 10:42
✓", el panel "Esperando aprobación" y "Elevador parado: 0 horas". 18:10: **"¿Y las pastillas? ¿Quién te autorizó?"**
(en chiste) / Óscar gira la tablet: **"Vos. A las diez y cuarenta y dos."** / **"¡Viste! Yo siempre digo que sí."** /
**"Y ahora queda con hora."**. Cierre: Óscar a cámara: **"Comentá APROBADO y te mando cómo funciona para tu taller."**

- **Producto: sistema a medida de órdenes de trabajo con aprobación del cliente** (sistema a medida; NO es agente de
  IA y no se lo llama así, ni "bot"). Lo que hace y se muestra: el mecánico, con el auto en el elevador, saca la foto de
  lo que encontró y carga repuesto y precio en la orden; al cliente le llega por WhatsApp con la foto, el precio y dos
  botones, [Aprobar] y [Solo lo pedido]; la respuesta queda registrada en la orden con fecha y hora ("Aprobado por
  Walter · 10:42 ✓"); en la tablet del taller, el panel "Esperando aprobación" con cada auto y su estado. **Lo que NO se
  promete:** no diagnostica, no llama por teléfono, no cobra ni pide tarjeta, no mueve autos (bajar el auto es decisión
  de Óscar), no hace el aviso de "está pronto" (eso fue `taller-esta-pronto`). Se nombra en el cartel, en la línea chica
  final y en `descripcion.txt`. El cartel no dice "Scalerics".
- **Estructura (estimada):** parte 1 20,6 s + cartel 2,2 s + parte 2 20,5 s + cierre 3,0 s = **~46,3 s**; parte 2 +
  cierre 23,5 s (**51 %**; con el cartel 56 %). **Si la parte 1 se alarga** (las tomas reales suelen salir +2-4 s):
  primero P2 pierde la camioneta de Daniel (queda solo Graciela); después el reloj de P2 hace dos saltos y no tres;
  después "No atiende." pisa la cola del tono (0,15 s). **Nunca tocar:** el inserto del celular que vibra boca abajo
  (≥ 1,0 s, se tiene que entender sin sonido), el flash "La otra vez." (≥ 1,5 s, si no se entiende el remate se cae),
  la pausa antes de "¡Si yo siempre digo que sí!" (≥ 0,7 s, Óscar y Maxi se miran, música cortada), ni el inserto del
  celular de Walter con "Mecánica Óscar · llamando" y el pulgar que corta (≥ 0,8 s). **Si la parte 2 se alarga:** Q2
  (Graciela) se acorta a 1,6 s sin rótulo (el rótulo pasa a Q3), y el panel de Q3 muestra solo dos renglones. Si la
  solución queda debajo del 50 %, recortar P2 primero.
- **Ninguna escena fija de más de 3 s:** cada beat tiene un corte, un inserto o un cambio fuerte (columna Cámara).
- **Nadie queda mal parado.** Walter es buena gente ocupada: no atiende porque está trabajando, de verdad cree que
  siempre dice que sí y en la parte 2 aprueba en un segundo desde la reunión. Óscar es prudente (llamó cinco veces, no
  hizo nada sin permiso). Maxi tiene razón las dos veces. El chiste es contra el teléfono y el "¿lo hago o no?", no
  contra nadie.
- **Sin datos de afuera** (ver `fuentes.md`): todos los números son del caso y cierran entre sí; el hallazgo
  (pastillas "en el hierro" en un cambio de aceite) es creíble y está chequeado con dos fuentes.
- **Proyecto 3D: copia de `reels/taller-te-transfiero`** (el más nuevo de los talleres: gen.mjs, tres.js con el taller,
  elevador, banco de trabajo, tablet en atril, hatchback blanco SBC 4127, portón, `crearCelular`, insertos, globos,
  rótulos, chips, tarjetas, time card, partes/*.sh), con `assets/personajes.js` de la copia más nueva. Graciela y su
  auto, la camioneta de Daniel: de `taller-el-lunes` / `taller-te-transfiero`. **Se sacan** de taller-te-transfiero: la
  pizarra "ME TRANSFIEREN", Hugo y su furgón, la libreta, la llave como protagonista, la app del banco.
  **Se suman:** un segundo elevador (para Q2/Q3, que se vea que los dos trabajan; puede ser el mismo modelo duplicado),
  la rueda sacada con disco, pinza y pastilla, la linterna de Maxi, el reloj de pared del taller, la oficina de Walter.

## Voces (Gemini TTS; tonos en `partes/lineas.tsv`)
Óscar = **Charon** · Walter = **Umbriel** · Maxi = **Puck** (los de siempre en los talleres) · Graciela y Daniel: sin
voz (burbujas mudas, ahorra tiempo y tomas) · cartel = **Rasalgethi**, toma nueva ("Una aprobación con foto más
tarde.", ~2,2 s).

| id | quién | voz | texto | dónde |
|---|---|---|---|---|
| 01-maxi | Maxi | Puck | Jefe, las pastillas de adelante: en el hierro. | P1 y **Q1 (mismo audio)** |
| 02-oscar | Óscar | Charon | No atiende. | P1 |
| 03-maxi | Maxi | Puck | Walter siempre dice que sí. | P1 |
| 04-walter | Walter | Umbriel | ¿Y quién te autorizó? | P1, flash "La otra vez." |
| 05-oscar | Óscar | Charon | Esperamos. | P1 |
| — | Graciela | (muda) | ¿Hay lugar? | P2 y Q2, burbuja sin voz |
| 06-maxi | Maxi | Puck | Está Walter. | P2 |
| — | Daniel | (muda) | Lo llevo a otro lado. | P2, burbuja sin voz |
| 07-walter | Walter | Umbriel | ¡Óscar! ¿Todavía arriba? | P3 |
| 08-oscar | Óscar | Charon | Te llamé cinco veces. | P3 |
| 09-walter | Walter | Umbriel | ¿Y por qué no las cambiaste? | P3 |
| 10-walter | Walter | Umbriel | ¡Si yo siempre digo que sí! | P3 (remate) |
| 11-walter | Walter | Umbriel | Uh, el taller. Después llamo. | P3 (remate del remate) |
| 12-narrador | Narrador | Rasalgethi | Una aprobación con foto más tarde. | cartel (toma nueva) |
| 13-oscar | Óscar | Charon | Sacale foto, cargalo y bajalo. | Q1 |
| 14-maxi | Maxi | Puck | Pasá, Graciela. | Q2 |
| 15-walter | Walter | Umbriel | Aprobado. | Q3 (susurro en la reunión) |
| 16-walter | Walter | Umbriel | ¿Y las pastillas? ¿Quién te autorizó? | Q4 (en chiste) |
| 17-oscar | Óscar | Charon | Vos. A las diez y cuarenta y dos. | Q4 |
| 18-walter | Walter | Umbriel | ¡Viste! Yo siempre digo que sí. | Q4 |
| 19-oscar | Óscar | Charon | Y ahora queda con hora. | Q4 |
| 20-oscar | Óscar | Charon | Comentá APROBADO y te mando cómo funciona para tu taller. | cierre |

Palabras habladas: parte 1 ~45 · cartel 6 · parte 2 + cierre ~44 nuevas + 8 reusadas = **~103**. **20 tomas a
generar** (01 se reusa en Q1). 04 y 16 son tomas distintas a propósito: la del recuerdo es desconfiada, la de Q4 es en
chiste; 10 y 18 también (indignado de buena fe / orgulloso).

**Callbacks** (la frase idéntica o casi, otra respuesta):
- "Jefe, las pastillas de adelante: en el hierro." (01): P1 → Óscar llama y nadie atiende / Q1 → "Sacale foto,
  cargalo y bajalo."
- "¿Quién te autorizó?" (04 / 16): P1 recuerdo, en serio, con la boleta / Q4 en chiste, y la respuesta está en la
  tablet: "Vos. A las diez y cuarenta y dos."
- "Siempre dice que sí" (03 / 10 / 18): Maxi lo dice como solución / Walter lo dice como queja (remate) / Walter lo dice
  orgulloso, y esta vez es verdad y queda registrado.
- Graciela "¿Hay lugar?" (burbuja): P2 → "Está Walter." y se va / Q2 → "Pasá, Graciela." y entra.
- El celular de Walter: P1 boca abajo vibrando, nadie atiende; P3 corta la llamada de Óscar a un metro / Q3 boca
  arriba en la reunión, toca Aprobar en silencio.
- El rótulo del elevador: "Elevador parado: 8 h 30 min" (rojo apagado) / "Elevador parado: 0 horas" (verde).

## Personajes y poses
- **Óscar = `ELENCO.oscar`**, ropa de trabajo de siempre, trapo en el bolsillo. P1: al lado del elevador con la orden
  de papel; marca el celular, `neutra`; en el flash no aparece (es el recuerdo de él, plano subjetivo de Walter); en
  "Esperamos." `concentrada`, mira el auto arriba. P3: en el banco, `resignado` tranquilo; en la pausa mira a Maxi;
  después marca, celular a la oreja, mira a Walter mientras le corta (`neutra` → cejas que suben apenas). Parte 2:
  `sonrisa` chica, resolutivo; Q4 gira la tablet hacia Walter.
- **Walter = `ELENCO.walter`** (campera). Flash: boleta en la mano, `costado` desconfiado, sin gritar. P3: entra con
  `sonrisa`, abre las manos en "¿Y por qué no las cambiaste?" (`sorpresa` chica), en "¡Si yo siempre digo que sí!" se
  toca el pecho, convencido. Remate del remate: mira el celular de reojo, corta con el pulgar sin mirar a Óscar,
  `neutra`. Q3: en la reunión, sentado, se tapa la boca al susurrar "Aprobado." Q4: `sonrisa`, dedo en alto en
  "¡Viste!".
- **Maxi = `ELENCO.maxi`**: P1 abajo del auto con la linterna (que la linterna no atraviese el brazo ni la rueda); P2 en
  el portón, señala con el pulgar para atrás; P3 al lado del banco, en la pausa mira a Óscar. Q1 con la tablet sacando
  la foto (flash blanco); Q2 hace seña para que pase Graciela; Q3 sube el auto de Walter al elevador.
- **Graciela = `ELENCO.clienta`** (la de los talleres): P2 y Q2 en el portón, su auto atrás; burbuja muda "¿Hay lugar?".
- **Daniel** (el de `taller-el-lunes`): P2, 0,7 s, en su camioneta que frena en la vereda y sigue; burbuja muda.
- **Compañeros de la reunión de Walter** (Q3): dos siluetas de espaldas, mismo estilo de personajes, sin cara visible.

## Planos, objetos e insertos por beat
| beat | cámara | 3D | capa plana |
|---|---|---|---|
| **P1** 0-6,2 | Plano medio bajo desde el costado del elevador: el hatchback blanco arriba llenando la mitad de arriba, la rueda delantera sacada (disco y pinza a la vista), Maxi abajo con la linterna (haz de luz cálido sobre la pastilla), Óscar a la derecha con la orden. Push-in lento hacia la pinza en "en el hierro". Corte: Óscar marca (0,6 s). **Inserto ≥ 60 % (1,2 s): el celular de Walter boca abajo en un escritorio, vibra y se corre unos centímetros**, el borde iluminado, una taza al lado. Vuelta a Óscar con el celular en la oreja: "No atiende." Contraplano de Maxi encogiéndose de hombros: "Walter siempre dice que sí." | Taller de taller-te-transfiero (elevador de dos columnas, banco, portón a la vereda, tablet en atril). Hatchback SBC 4127 **arriba** del elevador con la rueda delantera izquierda sacada: **disco, pinza y pastilla** (pastilla con la chapa a la vista, sin material). **Linterna** de Maxi. **Orden de papel** "Cambio de aceite y filtro". **Escritorio de oficina** genérico (madera clara, taza, cuaderno). | "TALLERES MECÁNICOS" ≥ 130 px (caja navy, recuadro verde) y chip "Martes, 9:40." desde el cuadro 0. Burbujas (≥ 44 px). Etiqueta chica con guía a la pastilla (1,0 s): "Pastilla: en el hierro". |
| **Flash** 6,2-7,9 | Plano subjetivo desde el banco: Walter del otro lado, levanta la boleta a cámara. Todo desaturado a gris azulado (no sepia) con viñeta; push-in corto. | Banco, Walter, **boleta** de papel con "Correa · $ 5.400" a mano. | Chip "La otra vez." (gris). Burbuja de Walter. |
| **Esperamos** 7,9-8,6 | Vuelta al color de golpe (whoosh corto): primer plano de Óscar mirando hacia arriba al auto. | — | Burbuja. La música baja. |
| **P2** 8,6-12,2 | Plano general fijo desde el fondo del taller hacia el portón, con el elevador y el auto arriba en primer término y el **reloj de pared** a la izquierda: las agujas giran rápido 10:00 → 12:30 → 15:40 (la luz del portón cambia de tono). En 12:30 Graciela en el portón con su auto atrás (0,9 s), Maxi se acerca, señala el elevador con el pulgar: "Está Walter.", Graciela se va. En 15:40 la camioneta de Daniel frena en la vereda (0,7 s), burbuja, arranca. | **Reloj de pared** redondo (marco navy, esfera crema, agujas que giran por tiempo). Auto de Graciela y camioneta de Daniel (de sus reels). | Rótulo rojo apagado con guía al elevador (1,4 s), dos renglones: "Elevador parado: 8 h 30 min" / "2 autos que no entraron: $ 31.200". Burbujas mudas: "¿Hay lugar?" (Graciela), "Lo llevo a otro lado." (Daniel). |
| **P3** 12,2-20,6 | Chip "18:10."; plano general: Walter entra por el portón y mira para arriba (1,0 s, la cámara sube con su mirada hasta el auto). Plano a dos en el banco, el auto arriba de fondo: "¡Óscar! ¿Todavía arriba?" / contraplano de Óscar: "Te llamé cinco veces." / Walter abre las manos: "¿Y por qué no las cambiaste?". **Pausa ≥ 0,7 s**: corte a Óscar que gira la cabeza hacia Maxi, Maxi gira hacia Óscar (plano a dos de ellos). Primer plano de Walter, mano en el pecho: "¡Si yo siempre digo que sí!". Plano a dos: Óscar, sin hablar, marca y se lleva el celular a la oreja; vibra el celular en la mano de Walter; **inserto ≥ 60 % (0,8 s)**: pantalla "Mecánica Óscar · llamando" con botones rojo/verde, el pulgar toca el rojo. Plano a dos final: Walter guarda el celular sin mirar: "Uh, el taller. Después llamo."; Óscar baja el celular despacio. Stinger. | Celular de Óscar (funda navy), celular de Walter (funda distinta). | Chip. Burbujas. En el inserto, pantalla de llamada genérica (sin marca): nombre "Mecánica Óscar", "llamando…", y abajo chico "5 llamadas perdidas". |
| **Cartel** 20,6-22,8 | - | - | Time card verde con manchas y burbujas: "Una aprobación con foto" / "más tarde…" (la de taller-te-transfiero con otro texto; nunca "Scalerics"). |
| **Q1** 22,8-28,0 | Chip "Martes, 9:40."; el mismo encuadre del cuadro 0 y el mismo push-in a la pinza (la misma línea de Maxi). Plano de Óscar: "Sacale foto, cargalo y bajalo." Maxi levanta la tablet hacia la rueda, **flash blanco corto** (0,15 s). **Inserto de la tablet ≥ 60 % con push-in (2,0 s).** Corte: el elevador baja el auto (0,8 s, el auto llega al piso y Maxi lo corre a un costado). | Tablet (la del atril, en la mano de Maxi). Elevador que baja. | **Orden 1.640 en la tablet:** "SBC 4127 · Walter" · "Pedido: cambio de aceite y filtro $ 7.300" · recuadro "Encontrado": la **foto de la pastilla** con el hierro marcado por un círculo verde · "Pastillas delanteras $ 6.800" · "Mano de obra $ 2.400" · "$ 9.200" · botón verde [Enviar a Walter] → pulso → "Enviado 9:42 · Esperando aprobación" (chip gris). Rótulo verde (1,2 s): "Foto, repuesto y precio, en la orden". |
| **Q2** 28,0-30,6 | Chip "10:00."; el mismo plano general de P2 (mismo reloj, ahora en 10:00): Graciela en el portón, la misma burbuja; Maxi le hace seña: "Pasá, Graciela."; su auto entra y sube al elevador (el de Walter abajo, a un costado, esperando). | Auto de Graciela, elevador que sube. | Rótulo verde con guía al elevador (1,3 s): "Mientras espera la respuesta, el elevador trabaja". |
| **Q3** 30,6-37,4 | Chip "10:42."; la oficina de Walter, plano medio: mesa de reunión, dos compañeros de espaldas, una pantalla con un gráfico de barras genérico; el celular boca arriba sobre la mesa se ilumina (el mismo escritorio de P1, ahora boca arriba). **Inserto del celular ≥ 60 % con push-in (2,2 s).** Primer plano de Walter que se tapa la boca: "Aprobado." (un compañero gira la cabeza, 0,3 s). Corte al taller: **la tablet en el atril ≥ 50 %** (0,9 s) "Aprobado por Walter · 10:42 ✓" (ding); Maxi sube el auto de Walter al segundo elevador (de fondo). **Push-in al panel** (1,8 s). | Mesa de reunión, sillas, pantalla de pared; celular de Walter; tablet en atril; **segundo elevador** con el auto de Walter subiendo. | **Chat genérico de "Mecánica Óscar"** (sin logo ni verde de WhatsApp): la foto de la pastilla · "Hola Walter. Encontramos las pastillas delanteras en el hierro. Cambio: $ 9.200 (repuesto y mano de obra)." · "Total con lo pedido: $ 16.500" · [Aprobar] (verde) [Solo lo pedido] (crema) · círculo verde pulsa en Aprobar → "Aprobado ✓". **Panel "Esperando aprobación":** "SBC 4127 · Walter · Pastillas $ 9.200 · Aprobado 10:42 ✓" (verde) · "SDA 6182 · Daniel · Bujes $ 7.900 · Solo lo pedido 11:15" (crema) · "SAF 7713 · Sergio · Correa $ 12.600 · Esperando · enviado 12:05" (gris). Rótulo verde: "Elevador parado: 0 horas". |
| **Q4** 37,4-43,3 | Chip "18:10."; plano a dos en el banco, el auto de Walter abajo y listo de fondo, los dos elevadores ocupados. Walter, sonriente: "¿Y las pastillas? ¿Quién te autorizó?". Óscar gira la tablet: **inserto ≥ 60 % (1,2 s)** con la aprobación. Primer plano de Óscar: "Vos. A las diez y cuarenta y dos." Walter, dedo en alto: "¡Viste! Yo siempre digo que sí." Óscar cierra la funda de la tablet: "Y ahora queda con hora." | Tablet. | Inserto: "Orden 1.640 · Pastillas delanteras $ 9.200 · Aprobado por Walter · mar 15/12 · 10:42 ✓" con la foto chica de la pastilla. |
| **Cierre** 43,3-46,3 | Óscar a cámara, plano medio, apoyado en el banco; la tablet en el atril con "Esperando aprobación: 0" y los dos elevadores trabajando atrás; push-in suave. | Taller. | Tarjeta "Comentá" / "APROBADO" (recuadro verde) / "y te mando cómo funciona para tu taller" desde "Comentá" · el último 1,5 s, línea chica "Lo que aparece en el elevador, aprobado con foto por WhatsApp" / "scalerics.com" en verde. |

## Objetos nuevos (que no se confundan con otra cosa)
- **La rueda sacada con disco, pinza y pastilla**: el disco gris metálico con su centro, la pinza (caliper) en navy o
  rojo apagado mate, y la pastilla con la chapa de metal a la vista (sin la capa de fricción oscura). En el inserto o
  el push-in se tiene que leer "esto es el freno". La etiqueta "Pastilla: en el hierro" ayuda. ¿Alguien lo confunde con
  otra cosa? Sin la etiqueta, con un disco y una pinza bien hechos, no.
- **El celular boca abajo que vibra** en el escritorio de oficina: que se mueva de a saltitos (función del tiempo, sin
  azar), con el borde iluminado. Es lo que dice "no atiende" sin sonido.
- **El flash "La otra vez."**: mismo set, pasado a gris azulado con viñeta; se entiende como recuerdo por el color y el
  chip.
- **El reloj de pared** con agujas que giran por tiempo (P2 rápido, Q2 quieto en 10:00).
- **El segundo elevador** (duplicado del primero) para que en la parte 2 se vea el taller trabajando.
- **La oficina de Walter** (mesa de reunión, pantalla con gráfico genérico, dos compañeros de espaldas): simple.
- Se reutiliza de taller-te-transfiero / taller-el-lunes / taller-filtro: el taller, elevador, banco, portón, tablet en
  atril, hatchback SBC 4127, auto de Graciela, camioneta de Daniel, celulares e insertos, chips, globos, rótulos con
  guía, tarjetas, time card.

## Sonido (todo real, ya en el repo; ver `fuentes.md`)
Ambiente de taller (herramienta neumática lejana, si hay una toma CC0 en el repo); clic de la linterna; tono de llamada
saliente en P1 (dos tonos); vibración (`vibra.wav`) del celular boca abajo y del de Walter en P3; whoosh corto al entrar
y salir del flash; tics rápidos (`k-tick-1.wav`) con el reloj que gira; bocina corta o motor (`motor.mp3`) de la
camioneta de Daniel; música pizzicato de taller-filtro que se corta seca en la pausa antes de "¡Si yo siempre digo que
sí!"; clic del botón rojo al cortar; stinger antes del cartel. Parte 2: obturador/flash de la tablet (clic suave),
`notification.mp3` en el celular de Walter, `cero.mp3` en cada "Aprobado ✓" y en el rótulo "0 horas", hidráulico del
elevador al bajar y subir (si no hay una toma real, whoosh grave suave, nunca sintetizado), murmullo de oficina bajo en
Q3.

## Pausas que no se tocan
- La pausa antes de "¡Si yo siempre digo que sí!" (≥ 0,7 s, música cortada, Óscar y Maxi se miran).
- El inserto del pulgar que corta "Mecánica Óscar · llamando" antes de "Uh, el taller." (≥ 0,8 s).
- El flash "La otra vez." (≥ 1,5 s).
- Entre "Vos." y "A las diez y cuarenta y dos." (la micro pausa del audio, ~0,3 s: es la mitad del chiste de Q4).
