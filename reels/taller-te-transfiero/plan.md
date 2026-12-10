# taller-te-transfiero · plan · TALLERES MECÁNICOS, dolor + solución (3D real), ~45,5 s

**De qué trata.** Viernes 27/11, 18:30, "Mecánica Óscar". El hatchback blanco de Walter (SBC 4127) ya abajo del
elevador con los frenos delanteros nuevos. Óscar en el banco con la orden y la llave (llavero de cartón "SBC 4127").
**"¿Cuánto es, Óscar?"** / **"Dieciocho mil cuatrocientos."** / **"Te transfiero."**: Walter agarra la llave y Óscar no
la suelta medio segundo (el tironcito, el llavero estirado entre dos manos); Walter lo mira; Óscar suelta: **"Nada.
Andá con cuidado."**. Montaje: la pizarra de la pared "ME TRANSFIEREN" crece con la misma frase en otras bocas
(Graciela **"Te transfiero a la noche."**, Daniel **"Te transfiero mañana."**, Sergio burbuja muda "Mañana sin
falta."): $ 71.800, de los que **$ 38.600 son repuestos que Óscar ya pagó**. Sábado: **"Jefe, ¿transfirieron?"** /
la app del banco con el circulito girando, el pulgar que tira para abajo tres veces: **"Está cargando."**. Remate: lunes
30, 9:00, Hugo el de los repuestos: **"Óscar, son sesenta y cuatro mil."** (rótulo: al proveedor $ 64.000 · en la cuenta
$ 9.300 · te deben $ 71.800); pausa; Óscar mira la pizarra: **"Te transfiero."**. Remate del remate: Hugo saca su
libreta, con el mismo título "ME TRANSFIEREN", y escribe "Óscar" abajo de cuatro nombres: **"Sos el quinto hoy."**.
Cartel **"Un cobro automático más tarde…"**. Parte 2: el mismo viernes, Óscar cierra la orden en la tablet, al celular
de Walter le llega el detalle con "Pagar"; **"¿Cuánto es, Óscar?"** / **"Te llegó al celular."**; paga, la tablet marca
"Pagado ✓" y Óscar le da la llave de una: **"Andá con cuidado."**. Graciela paga desde la silla; a Daniel le llega el
sábado el recordatorio amable: **"Uh, cierto. Ahí va."**. **"Jefe, ¿transfirieron?"** / panel "Por cobrar" $ 71.800 →
$ 0: **"Ya cargó. Todos."** y Maxi borra la pizarra. Lunes 30, 9:00: **"Óscar, son sesenta y cuatro mil."** / **"Te
transfiero."** y suena el celular de Hugo: "Transferencia recibida ✓"; tacha "Óscar" de la libreta: **"¿Ya? Sos el
primero."**. Cierre: Óscar a cámara: **"Comentá COBRO y te mando cómo funciona para tu taller."**

- **Producto: automatización de cobro** (automatizaciones; NO es agente de IA y no se lo llama así, ni "bot"). Al
  cerrar la orden de trabajo en la tablet, al cliente le llega solo por WhatsApp el total con el detalle (repuestos y
  mano de obra) y cómo pagar: link de pago o datos para transferir con la referencia de la orden. El pago entra y la
  orden se marca "Pagado ✓" sola, a la vista antes de dar la llave. Al que quedó debiendo le llega un recordatorio
  automático amable. Panel "Por cobrar" con quién debe, cuánto y desde cuándo. Se nombra en el cartel ("Un cobro
  automático más tarde…"), en la línea chica final y en `descripcion.txt`. El cartel no dice "Scalerics". La
  transferencia de Óscar a Hugo en Q4 es Óscar pagando con su banco (no es el producto): se ve solo la notificación
  genérica en el celular de Hugo.
- **Estructura:** parte 1 21,0 s + cartel 2,2 s + parte 2 19,3 s + cierre 3,0 s = **~45,5 s**; parte 2 + cierre 22,3 s
  (49 %; con el cartel 54 %). **Si la parte 1 se alarga** (las tomas reales suelen salir +2-4 s): primero P2 pierde a
  Sergio (queda solo la línea escrita en la pizarra); después P3 baja a 2,6 s (dos tirones del pulgar, no tres);
  después "Dieciocho mil cuatrocientos." pisa el final de "¿Cuánto es, Óscar?" (0,15 s). **Nunca tocar:** el tironcito
  de la llave (≥ 0,7 s, mudo, se tiene que ver), la pausa antes de "Te transfiero." en P4 (≥ 0,6 s, Óscar mira la
  pizarra), ni el inserto de la libreta de Hugo con el título legible (≥ 1,2 s). **Si la parte 2 se alarga:** Graciela
  en Q2 sale (queda en el panel de Q3), y Q1 pierde el corte a la tablet (el "Pagado ✓" va como chip sobre el plano
  de la llave). Si la solución queda debajo del 48 %, recortar P2 primero.
- **Ninguna escena fija de más de 3 s:** cada beat tiene un corte, un inserto o un cambio fuerte (columna Cámara).
- **Nadie queda mal parado.** Walter, Graciela, Daniel y Sergio son buena gente que se olvida: "te transfiero" lo
  dicen de buena fe y en Q2 pagan apenas les llega el aviso. Óscar no es un moroso: es el eslabón del medio, la plata
  del proveedor está en el bolsillo de sus clientes. Hugo tiene humor, no reta. El chiste es contra la frase y la
  pizarra, no contra nadie.
- **Sin datos de afuera** (ver `fuentes.md`): todos los números son del caso y cierran entre sí.
- **Proyecto 3D: copia de `reels/taller-filtro`** (el más nuevo de los talleres: gen.mjs, tres.js con el taller,
  elevador, banco de trabajo, tablet en atril, hatchback blanco SBC 4127, portón, `crearCelular`, insertos, globos,
  rótulos, chips, tarjetas, time card, partes/*.sh), con `assets/personajes.js` de `reels/vete-guarderia` (la copia más
  nueva). Se reusa la pizarra de pared de `reels/taller-el-lunes` (otro título y contenido). Daniel y su camioneta, de
  `taller-el-lunes` / `taller-esta-pronto`; Graciela y su auto, de `taller-el-lunes`. **Se sacan** de taller-filtro: la
  estantería de cajas como protagonista (puede quedar de fondo, sin foco), la moto de Maxi, el balde de aceite.

## Voces (Gemini TTS; tonos en `partes/lineas.tsv`)
Óscar = **Charon** · Walter = **Umbriel** · Maxi = **Puck** · Graciela = **Gacrux** · Daniel = **Schedar** (los de
siempre en los talleres) · Hugo, el de los repuestos (nuevo) = **Sadachbia** (alternativa Algieba) · cartel =
**Rasalgethi**, audio REUSADO de `reels/contable-honorarios/assets/voice/narrador.wav` ("Un cobro automático más
tarde.", 2,18 s). No se genera.

| id | quién | voz | texto | dónde |
|---|---|---|---|---|
| 01-walter | Walter | Umbriel | ¿Cuánto es, Óscar? | P1 y **Q1 (mismo audio)** |
| 02-oscar | Óscar | Charon | Dieciocho mil cuatrocientos. | P1 |
| 03-walter | Walter | Umbriel | Te transfiero. | P1 |
| 04-oscar | Óscar | Charon | Nada. Andá con cuidado. | P1 y **Q1 (solo "Andá con cuidado.", recortado del mismo audio)** |
| 05-graciela | Graciela | Gacrux | Te transfiero a la noche. | P2 |
| 06-daniel | Daniel | Schedar | Te transfiero mañana. | P2 |
| — | Sergio | (muda) | Mañana sin falta. | P2, burbuja sin voz |
| 07-maxi | Maxi | Puck | Jefe, ¿transfirieron? | P3 y **Q3 (mismo audio)** |
| 08-oscar | Óscar | Charon | Está cargando. | P3 |
| 09-hugo | Hugo | Sadachbia | Óscar, son sesenta y cuatro mil. | P4 y **Q4 (mismo audio)** |
| 10-oscar | Óscar | Charon | Te transfiero. | P4 y **Q4 (mismo audio)** |
| 11-hugo | Hugo | Sadachbia | Sos el quinto hoy. | P4 |
| 12-narrador | Narrador | Rasalgethi | Un cobro automático más tarde. | cartel (REUSAR, no generar) |
| 13-oscar | Óscar | Charon | Te llegó al celular. | Q1 |
| 14-daniel | Daniel | Schedar | Uh, cierto. Ahí va. | Q2 (audio en su casa, sin filtro) |
| 15-oscar | Óscar | Charon | Ya cargó. Todos. | Q3 |
| 16-hugo | Hugo | Sadachbia | ¿Ya? Sos el primero. | Q4 |
| 17-oscar | Óscar | Charon | Comentá COBRO y te mando cómo funciona para tu taller. | cierre |

Palabras habladas: parte 1 ~32 · cartel 5 (reusado) · parte 2 + cierre ~27 nuevas + ~14 reusadas. **16 tomas a generar.**

**Callbacks** (la frase idéntica, otra respuesta):
- "¿Cuánto es, Óscar?" (01): P1 → "Dieciocho mil cuatrocientos." y "Te transfiero." / Q1 → "Te llegó al celular."
- "Andá con cuidado." (04): P1 después del tironcito, con la llave que se va sin pagar / Q1 la llave se da de una,
  con "Pagado ✓" en la tablet.
- "Jefe, ¿transfirieron?" (07): P3 → "Está cargando." (el circulito) / Q3 → "Ya cargó. Todos." (el panel en $ 0).
- "Óscar, son sesenta y cuatro mil." + "Te transfiero." (09 + 10): P4 → la libreta, "Sos el quinto hoy." / Q4 → la
  notificación en el celular de Hugo, "¿Ya? Sos el primero." y tacha "Óscar".
- La pizarra "ME TRANSFIEREN": crece en P2, Óscar la mira en P4 / Maxi la borra en Q3, limpia en el cierre.
- La libreta de Hugo "ME TRANSFIEREN": "Óscar" escrito abajo en P4 / tachado en Q4.

## Personajes y poses
- **Óscar = `ELENCO.oscar`**, mameluco/camisa de trabajo de siempre, trapo en el bolsillo. P1: en el banco, orden en
  la izquierda, llave en la derecha; `neutra` → en el tironcito `costado` (mira la llave, no a Walter) → suelta con
  `sonrisa` forzada chica. P3: el celular, `concentrada`, el pulgar que tira para abajo. P4: la factura en la mano,
  mira la pizarra (gira la cabeza), vuelve a Hugo, `neutra`, y "Te transfiero." como si nada. Parte 2: `sonrisa`
  chica, tranquilo; Q3 gira la tablet a cámara; Q4 ya tiene el celular en la mano.
- **Walter = `ELENCO.walter`** (campera): mano estirada, sonrisa; en el tironcito tira un poco, levanta las cejas
  (`sorpresa` chica), sin enojo. Se va en su auto saludando con la mano por la ventanilla (bocinazo corto).
- **Maxi = `ELENCO.maxi`**: P2 escribe en la pizarra con marcador (de espaldas 3/4, se ven los números); P3 con el mate;
  Q3 borra la pizarra con la manga.
- **Graciela = `ELENCO.clienta`** (la de los talleres): P2 en la vereda junto a su auto, saludando, llave en la mano;
  Q2 sentada en la silla de plástico de espera, paga desde el celular.
- **Daniel** (el de `taller-el-lunes` / `taller-esta-pronto`, en su tres.js): P2 arriba de su camioneta, brazo por la
  ventanilla; Q2 en su casa (fondo simple: un sillón y una ventana, o solo el inserto del celular con su mano y la
  manga), `sonrisa`.
- **Sergio = `ELENCO.sergio`**: P2, 0,8 s, en la puerta del taller con la llave, burbuja muda "Mañana sin falta.".
- **Hugo = NUEVO `ELENCO.hugo`** (proveedor de repuestos, ≈ 55 años, canoso de costados, bigote, camisa de trabajo
  gris clara con un bolsillo donde asoma la libreta y una birome, carpeta de facturas bajo el brazo; mismo estilo que
  el resto; que no se parezca a Rubén: sin panza, más alto y flaco). P4: entrega la factura, `neutra`; con la libreta,
  `resignado` con humor. Q4: el celular suena en el bolsillo, `sorpresa` → `sonrisa`, tacha en la libreta.

## Planos, objetos e insertos por beat
| beat | cámara | 3D | capa plana |
|---|---|---|---|
| **P1** 0-6,4 | Plano medio a dos desde el costado del banco: Óscar a la izquierda con la llave en alto, Walter a la derecha estirando la mano, el hatchback blanco atrás llenando el fondo (rueda delantera nueva a la vista). Push-in lento. Contraplano de Óscar en "Dieciocho mil cuatrocientos." mirando la orden. **Inserto de las dos manos y la llave ≥ 60 %** (0,8 s): el tironcito, el llavero de cartón se estira. Plano de Óscar soltando: "Nada. Andá con cuidado." | Taller de taller-filtro (elevador, banco de trabajo, portón a la vereda, tablet en atril). Hatchback blanco SBC 4127. **Llave con llavero de cartón** (cartón crema con agujero y piolín, "SBC 4127" a mano). **Orden de trabajo** de papel (crema, renglones, total a mano). | "TALLERES MECÁNICOS" ≥ 130 px (caja navy, recuadro verde) y chip "Viernes, 18:30." desde el cuadro 0. Burbujas (≥ 44 px). |
| **P2** 6,4-11,4 | El auto de Walter sale por el portón (0,8 s, bocinazo, Walter saluda por la ventanilla). **La pizarra a ≥ 60 %** (cámara fija frontal, ligera deriva): Maxi escribe "Walter · 18.400". Corte a la vereda: Graciela junto a su auto (0,9 s). Pizarra: "Graciela · 9.200". Daniel en la camioneta (0,9 s). Pizarra: "Daniel · 31.500". Sergio en la puerta, burbuja muda (0,6 s). Pizarra: "Sergio · 12.700", subraya, "TOTAL $ 71.800". | **Pizarra blanca de pared** con marco de aluminio y marcador navy con tapa verde; letra de marcador (textura que se escribe por tiempo). Auto de Graciela, camioneta de Daniel (de sus reels). | Título de la pizarra a marcador: "ME TRANSFIEREN". Rótulo rojo apagado con guía a la pizarra (1,4 s): "De esto, $ 38.600 son repuestos que pagaste vos". |
| **P3** 11,4-15,0 | Chip "Sábado, 10:00."; plano medio de Maxi con el mate junto a la pizarra (1,0 s); contraplano de Óscar con el celular; **inserto del celular ≥ 60 %** (1,8 s): el pulgar tira para abajo tres veces, el circulito gira. Vuelta al primer plano de Óscar: "Está cargando." | Celular de Óscar (funda navy). Mate de Maxi (genérico). | **App del banco genérica** (sin marca, navy y crema): "Movimientos" · último: "Jue 26/11 · Pago a proveedor −$ 12.400" · arriba el circulito de actualizar girando. Saldo chico: "$ 9.300". |
| **P4** 15,0-21,0 | Chip "Lunes 30, 9:00."; plano general desde adentro hacia el portón: la camioneta de reparto en la vereda, Hugo entra con la carpeta (1,0 s); plano a dos, Hugo da la factura: "Óscar, son sesenta y cuatro mil." (1,6 s); rótulo; **Óscar gira la cabeza hacia la pizarra** (la cámara sigue la mirada en un paneo corto hasta la pizarra y vuelve, 0,8 s); primer plano de Óscar: "Te transfiero."; Hugo saca la libreta; **inserto de la libreta ≥ 60 %** (1,4 s); primer plano de Hugo: "Sos el quinto hoy."; plano a dos final: Óscar mira la pizarra, mira la libreta. Stinger. | **Camioneta de reparto** genérica (furgón blanco, sin marca, "REPUESTOS" en navy en el costado). **Factura** (papel, "$ 64.000"). **Libreta** de bolsillo de Hugo, tapa gris, espiral arriba. | Rótulo rojo apagado (1,3 s), tres renglones: "Al proveedor: $ 64.000" / "En la cuenta: $ 9.300" / "Te deben: $ 71.800". Inserto de la libreta a mano: título "ME TRANSFIEREN" subrayado, "Taller Ruta 8", "Lubricentro Sayago", "Mecánica Gómez", "Taller El Cerro" y escribe "Óscar" (5.º). Nombres de talleres inventados. |
| **Cartel** 21,0-23,2 | - | - | Time card verde con manchas y burbujas: "Un cobro automático" / "más tarde…" (la de taller-filtro con otro texto; nunca "Scalerics"). |
| **Q1** 23,2-29,4 | Chip "Viernes, 18:30."; el mismo encuadre del cuadro 0; Óscar toca la tablet en el atril (inserto 0,9 s: orden 1.612 con el botón verde "Cerrar orden y enviar"); vibra el bolsillo de Walter; "¿Cuánto es, Óscar?" / "Te llegó al celular."; **inserto del celular de Walter ≥ 60 %** con push-in (2,2 s); corte a la tablet: "Pagado ✓" (0,8 s); el mismo plano de las dos manos y la llave de P1: la llave pasa de una, sin tironcito (0,6 s); "Andá con cuidado." | Tablet en atril. Celular de Walter (funda distinta). Llave. | **Orden 1.612 en la tablet:** "SBC 4127 · Walter" · "Pastillas y discos delanteros $ 9.800" · "Mano de obra $ 8.600" · "Total $ 18.400" · [Cerrar orden y enviar]. **WhatsApp de "Mecánica Óscar":** "Tu auto está pronto ✓ · SBC 4127" + el mismo detalle + "Total $ 18.400" + [Pagar] [Datos para transferir] → el pulgar toca Pagar → "Pago recibido ✓ · Orden 1.612". Tablet: "Orden 1.612 · Pagado ✓ · 18:31". Rótulo verde: "Al cerrar la orden, le llega el detalle y cómo pagar". |
| **Q2** 29,4-33,8 | Chip "18:40."; Graciela en la silla de espera con el celular, la tablet al fondo marca "Orden 1.613 · Pagado ✓" (1,0 s, mudo); chip "Sábado, 10:00."; **inserto del celular de Daniel ≥ 60 %** (1,8 s); "Uh, cierto. Ahí va." (plano corto de Daniel en su casa o su mano tocando "Pagar"). | Silla de plástico de espera. Celular de Daniel. | **Recordatorio:** "Mecánica Óscar · Hola Daniel, ¿cómo anda la camioneta? Te quedó pendiente la orden 1.598: $ 31.500. Cuando puedas: [Pagar]" → "Pago recibido ✓". Rótulo verde: "Al que quedó debiendo, se lo recuerda solo, con buena onda". |
| **Q3** 33,8-37,4 | El taller con la pizarra al fondo; Maxi con el mate (mismo encuadre de P3, 0,9 s); Óscar gira la tablet a cámara, **push-in hasta ≥ 60 %** (1,8 s); plano de Maxi borrando "ME TRANSFIEREN" con la manga de una pasada (0,9 s). | Tablet. Pizarra que queda en blanco. | **Panel "Por cobrar"**: Walter 18.400 · Graciela 9.200 · Daniel 31.500 · Sergio 12.700, cada renglón pasa a "Pagado ✓" verde (tick por renglón) · el total "$ 71.800" rojo apagado gira y queda "$ 0" verde · abajo: "Repuestos que pusiste vos: recuperados ✓". Rótulo verde: "Ves quién pagó, sin preguntar". |
| **Q4** 37,4-42,5 | Chip "Lunes 30, 9:00."; el mismo plano a dos de P4 (Hugo da la factura, 1,6 s); Óscar ya con el celular en la mano: "Te transfiero." (sin pausa, toca la pantalla); **inserto del celular de Hugo ≥ 50 %** (1,0 s); primer plano de Hugo: "¿Ya? Sos el primero."; inserto de la libreta: la birome tacha "Óscar" (0,8 s). | Celular de Hugo. Libreta. | Notificación genérica en el celular de Hugo: "Transferencia recibida · $ 64.000 · Mecánica Óscar ✓". En la libreta, "Óscar" tachado con una línea verde (birome). |
| **Cierre** 42,5-45,5 | Óscar a cámara, plano medio, apoyado en el banco; la tablet en atril con "Por cobrar $ 0" y la pizarra limpia atrás; push-in suave. | Taller. | Tarjeta "Comentá" / "COBRO" (recuadro verde) / "y te mando cómo funciona para tu taller" desde "Comentá" · el último 1,5 s, línea chica "El cobro de tu taller, automático: detalle, link de pago y recordatorio" / "scalerics.com" en verde. |

## Objetos nuevos (que no se confundan con otra cosa)
- **La llave con llavero de cartón** (el de todos los talleres: cartón crema con ojal, piolín, matrícula a mano): es
  la protagonista de P1 y Q1. Tiene que leerse "SBC 4127" en el inserto. Que se estire en el tironcito (dos manos
  tirando, el piolín tenso) y no atraviese ninguna mano.
- **La pizarra "ME TRANSFIEREN"**: blanca, marco de aluminio, en la pared al lado del banco, con marcador navy. La de
  `taller-el-lunes` tenía palitos y otro título: acá nombres y montos con el total subrayado.
- **La app del banco genérica** con el circulito de actualizar (sin marca de ningún banco: navy y crema, "Mi banco").
- **Hugo y su camioneta de reparto** (furgón blanco sin logo, "REPUESTOS" en navy); **la libreta de bolsillo** con el
  mismo título. ¿Se confunde Hugo con un cliente? No: carpeta de facturas, camioneta de reparto, la factura en la mano.
- Se reutiliza de taller-filtro / taller-el-lunes / taller-esta-pronto: el taller, elevador, banco, portón, tablet en
  atril, hatchback SBC 4127, auto de Graciela, camioneta de Daniel, silla de plástico, celulares e insertos, chips,
  globos, rótulos con guía, tarjetas, time card.

## Sonido (todo real, ya en el repo; ver `fuentes.md`)
Llaves (`llaves.wav`) en la entrega y el tironcito; bocina (`bocina.wav`) cuando se va Walter; marcador en la pizarra
(`bsb-marcador.wav`, de importadora-dolar) en cada renglón y al borrar; birome (`birome.wav`) en la libreta; tics de
la app (`k-tick-1.wav`) en cada tirón del pulgar; notificación (`notification.mp3`) en los celulares; dings
(`cero.mp3`) en cada "Pagado ✓" y en el $ 0; motor de la camioneta de reparto que estaciona (`bsb-camion.wav`, de taller-service) y el auto de Walter que
sale (`auto-pasa.wav` / `puerta-auto.wav`, de los reels que los usan: copiar la línea de licencia de su fuentes.md); calle (`calle-tramo.wav`);
whoosh en los travellings; stinger antes del cartel; música pizzicato de taller-filtro que se corta seca antes de
"Te transfiero." en P4.
