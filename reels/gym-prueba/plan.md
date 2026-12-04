# gym-prueba · plan · GIMNASIOS, Dos negocios (3D real), ~43,6 s

**De qué trata.** Viernes 30 de enero, 20:10, en la recepción de Estudio Mauro (la de `gym-baja`). Mauro, con la toalla
al cuello, tiene despegada del mostrador la planilla de papel "CLASE DE PRUEBA · ENERO" y llama al número de un renglón:
**"Flor… ¿o Flavia?"** / por teléfono: **"Gomería, buenas."** / **"Perdón."** Flashback al martes 13: Flor, transpirada
después de su clase de prueba de spinning, firma la planilla con la birome atada con piolín; Mauro le regala una botella
"ESTUDIO MAURO"; ella la apoya, mojada, justo arriba de su número (de ahí la aureola): **"¡Me mató! Me encantó."** La
cuenta de enero en la planilla: 12 vinieron a probar, se anotaron 2, $ 19.000 por mes que no entraron, mensajes
después de la prueba: 0. Mauro y Graciela en la puerta de vidrio; enfrente, la vidriera iluminada de "VERA · FUNCIONAL":
**"¿Esa no es Flor?"** / **"Se anotó enfrente. Le escribieron al otro día."** / **"Pero la clase se la di yo."** / pausa /
**"Y la botella."** (Flor toma de la botella ESTUDIO MAURO en la vidriera de enfrente). Cartel **"Dos semanas antes,
enfrente…"**. Parte 2, en Estudio Vera: la prueba de Flor queda cargada en la tablet (mismo audio "¡Me mató! Me
encantó."); al otro día, pantalla partida: en lo de Mauro nada, a Flor le llega solo el mensaje de Vera: **"Ah, mirá. Se
acordaron."** y reserva el lunes; el viernes el celular de Vera le avisa quién no contestó y la llama: **"¿Pilar? Soy
Vera, del estudio."**; a fin de enero, pantalla partida: Mauro 12 → 2, Vera 12 → 8 ($ 15.200 por mes). Contraplano exacto
de la vidriera: **"Linda botella."** / **"Me la regaló el de enfrente."** y Vera saluda a Mauro, amable. Cierre: Vera a
cámara: **"Comentá PRUEBA y te mando cómo funciona para tu gimnasio."** y Mauro, del otro lado, escribe "PRUEBA" en una
caja de comentario: **"Prueba."**

- **Producto: CRM de interesados + seguimiento automático** (no es agente de IA; no se dice "bot"). (1) **Cada clase de
  prueba queda cargada desde la recepción**: nombre, celular y qué clase probó, en la tablet (adiós planilla). (2) **Al
  otro día le llega solo el mensaje por WhatsApp**, el que la dueña escribió una vez ("¿Cómo te sentiste ayer en
  Funcional? ¿Te guardo lugar el lunes a las 19?"), con botones para anotarse. (3) **Si no contesta, recordatorio; si
  sigue sin contestar, aviso a la dueña** con la lista y un botón para llamar. (4) **Panel "Pruebas → socios"** del mes.
  Se nombra en los rótulos, en la línea chica final ("Pruebas con seguimiento automático · scalerics.com") y en
  `descripcion.txt`. El cartel nunca dice "Scalerics".
- **El mensaje no promete descuentos** (ofrece guardar lugar; es el texto que configura la dueña). Nada de "primera
  clase bonificada" en pantalla.
- **Sin marcas:** dos estudios inventados; chat genérico (burbujas crema/navy, sin el verde ni el logo de WhatsApp; la
  palabra solo en descripcion.txt); la caja de comentario del cierre es genérica ("Agregá un comentario…", crema, sin
  corazones, sin ícono ni diseño de ninguna red); botella, kettlebells, celulares y tablet sin logo.
- **Sin datos de afuera** (ver fuentes.md): cuota $ 1.900; Mauro 12 pruebas → 2 socios ($ 3.800), 10 × $ 1.900 =
  $ 19.000 por mes que no entraron; Vera 12 → 8 ($ 15.200). Fechas: Mauro martes 13, Vera miércoles 14, mensaje jueves
  15 10:00, aviso viernes 16 9:00, cuentas viernes 30 (enero de 2026: el 13 es martes y el 30 viernes ✓).
- **Nadie queda mal parado.** Mauro da una clase que "mata" y regala la botella: hace bien lo suyo, le falta el día
  siguiente. Flor no reprocha nada y habla bien de él. Graciela es la alumna chusma con cariño. Vera es amable (lo
  saluda). Y el que actúa al final es Mauro: comenta PRUEBA.
- **Estructura (estimada):** parte 1 **16,8 s** + cartel **2,3 s** + parte 2 **19,5 s** + cierre **5,0 s** = **43,6 s**.
  Parte 2 + cierre = 24,5 s (**56 %**). 15 parlamentos, 64 palabras habladas, 1 audio repetido (`04-flor`).
  **Si pasa de 45 s**, recortar en este orden: Q3 (3,8 → 3,0: sin la burbuja de Pilar, la fila cambia sola), Q4
  (3,2 → 2,6), el flashback P2 (3,2 → 2,6). Nunca la pausa antes de "Y la botella." (mínimo 0,6 s) ni el "Prueba." final.
- **Proyecto 3D:** copia de `reels/gym-baja` (recepción de Estudio Mauro, `ELENCO.mauro`, `clienta` versión gimnasio,
  gen.mjs con CORTE, chips, cartel verde, `prev.mjs`, `medir.py`, `partes/*.sh`). Lo nuevo: la calle con las dos
  vidrieras, la recepción de Estudio Vera, `ELENCO.flor`, `ELENCO.vera`, la planilla nueva, la botella, kettlebells, la
  oficina de Flor (escritorio chico) y la pantalla partida.

## Voces (Gemini; sin Orus) · `partes/lineas.tsv` (id, voz, tono) + `partes/<id>.txt`
| id | quién | voz | texto |
|---|---|---|---|
| 01-mauro | Mauro | **Sadaltager** (el de gym-cupo/gym-baja) | "Flor… ¿o Flavia?" |
| 02-gomero | el de la gomería (solo por teléfono) | **Sadachbia** | "Gomería, buenas." |
| 03-mauro | Mauro | Sadaltager | "Perdón." |
| 04-flor | Flor (NUEVA) | **Leda** | "¡Me mató! Me encantó." (P2 y Q1, MISMO archivo) |
| 05-mauro | Mauro | Sadaltager | "¿Esa no es Flor?" |
| 06-graciela | Graciela | **Gacrux** (la de gym-cupo) | "Se anotó enfrente. Le escribieron al otro día." |
| 07-mauro | Mauro | Sadaltager | "Pero la clase se la di yo." |
| 08-graciela | Graciela | Gacrux | "Y la botella." |
| 09-narrador | cartel | **Rasalgethi** | "Dos semanas antes, enfrente." |
| 10-flor | Flor | Leda | "Ah, mirá. Se acordaron." |
| 11-vera | Vera (NUEVA) | **Despina** | "¿Pilar? Soy Vera, del estudio." |
| 12-vera | Vera | Despina | "Linda botella." |
| 13-flor | Flor | Leda | "Me la regaló el de enfrente." |
| 14-vera | Vera | Despina | "Comentá PRUEBA y te mando cómo funciona para tu gimnasio." |
| 15-mauro | Mauro | Sadaltager | "Prueba." |
- Voces nuevas elegidas fuera del elenco de gimnasios (Sadaltager, Zephyr, Gacrux, Achird, Vindemiatrix, Laomedeia,
  Zubenelgenubi). Leda y Despina solo hicieron secundarias de otros rubros. Fallbacks: Flor Pulcherrima, Vera Callirrhoe.
- Lo que hay que oír al elegir tomas: "¡Me mató!" riendo sin aire (si suena a queja, regenerar); "Pero la clase se la
  di yo." con el YO marcado, orgullo herido de mentira (no enojo); "Y la botella." PLANO y seco, después de 0,6 s (es el
  remate: si suena a burla o a risa, regenerar); "Me la regaló el de enfrente." inocente; "Prueba." bajito y firme.
- "PRUEBA" en voz se dice normal; en pantalla en mayúsculas en el recuadro verde.
- Sin voz: la planilla, los rótulos, la ficha de la tablet, el chat, la respuesta "Sí, guardame", la burbuja de Pilar
  ("¡Justo te iba a escribir!"), el panel, la caja de comentario.

## Personajes
- **Mauro** (`ELENCO.mauro`, tal cual gym-baja: remera navy3 con franja verde, barba candado, vincha con micrófono,
  toalla crema al cuello). P1 entrecerrando los ojos ante la hoja, después avergonzado (aleja el celular); P2 sonriente,
  le da la botella; P4 `sorpresa` → orgullo herido ("Pero la clase se la di yo.", la mano en el pecho) → `resignado` en
  "Y la botella."; Q5 lejos, devuelve el saludo a medias; C2 decidido, escribe con el pulgar. Que no cierre los ojos al
  hablar.
- **Graciela** (`ELENCO.clienta`, versión gimnasio de gym-cupo, toalla en la mano): en P4 al lado de Mauro, sin mirarlo
  en "Y la botella."; en Q5, chiquita del otro lado de la calle.
- **Flor (NUEVA, `ELENCO.flor`, estilo Majo/Nacho, `mejillasBajas: true`):** ~29, piel media, pelo castaño oscuro en
  coleta alta con volumen (que no sea casquete; distinta de Majo: más oscuro y con flequillo de costado), cejas finas,
  mejillas rosadas de esfuerzo (rubor apagado en las dos partes de la prueba). Ropa de gimnasio: remera crema de manga
  corta, calza navy, zapatillas crema; en Q2, de oficina (camisa verde apagado `#365f28` clara o crema con cuello,
  pelo suelto o la misma coleta). **Siempre con la botella** de Mauro en P2, P4 (vidriera), Q1 y Q5.
- **Vera (NUEVA, `ELENCO.vera`, mismo estilo):** ~35, piel clara, pelo negro corto a la altura de la mandíbula
  (melena carré, distinta de Lorena), cejas definidas, aritos chicos crema. Musculosa navy claro `#16243d` con
  franja verde (la camiseta del estudio, "VERA" en crema chico en el pecho), calza negra-navy, zapatillas verdes apagado.
  Expresiones: Q1 sonrisa tranquila tipeando; Q3 cálida al teléfono; Q5 curiosa → simpática, saluda; cierre `sonrisa`
  de colega. Nada de soberbia ni de mirada de triunfo hacia Mauro.
- **Relleno sin voz:** 3-4 alumnos en la clase de Vera (kettlebells, de espaldas o de perfil; reusar cuerpos con otras
  cabezas, sin caras protagonistas); en Q2, nadie en lo de Mauro (la recepción vacía con el mate).

## Escenarios y objetos 3D por plano
- **Estudio Mauro, recepción** (de `gym-baja`): pared navy oscuro `#0b1220` con la franja diagonal crema, cartel
  "ESTUDIO MAURO", mostrador crema con frente navy3, pared de lockers, reloj digital verde (20:10 / 19:50), puerta de
  vidrio a la calle (NUEVA en este set: hoja de vidrio con marco navy, manija verde, el vinilo "ESTUDIO MAURO" en espejo
  visto desde adentro). La tablet de gym-baja NO está (Mauro no tiene sistema).
- **La planilla (protagonista de P1-P3):** hoja crema A4 pegada con dos tiras de cinta al frente del mostrador (en P1
  despegada, con la cinta colgando); título "CLASE DE PRUEBA · ENERO" (Lexend 800 navy, ≥ 44 px en el inserto);
  columnas NOMBRE · CEL · CLASE; 12 renglones a birome navy, letra apurada, legible en el inserto: "Flor? · 099 4 ·
  spinning" (con la **aureola de agua** sobre el resto del número: círculo crema más oscuro, el trazo corrido), "la de
  rosado · 098 3.. · spinning", "Lucas (amigo de Sole) · — ", "Seba · sin cel", "??  · 091 ·", "Tati · 099 51.. · SOCIA
  ✓", "Fede · 094 2.. · SOCIO ✓", y 5 más cortos. **Birome navy atada con piolín** crema al mostrador (que cuelgue).
- **La botella "ESTUDIO MAURO":** botella deportiva crema con tapa verde `#5ce611` de pico y franja navy con
  "ESTUDIO MAURO" en Lexend 800 crema; en P4 y Q5 tiene que leerse (push-in o inserto, ≥ 40 px). Gotas/condensación NO
  (líneas finas); la aureola es lo único mojado.
- **La calle (P4 y Q5, set NUEVO, la imagen del formato "Dos negocios"):** una calle de barrio angosta de noche, vereda
  crema-gris, cordón, una bici atada a un árbol low-poly navy, un farol con luz cálida. Enfrente, la **vidriera de
  Estudio Vera**: vidrio grande iluminado (interior crema cálido, que contraste con la calle navy), vinilo "VERA ·
  FUNCIONAL" en verde y crema, y adentro la clase: kettlebells verdes y navy, un cajón de madera, 3 alumnos y Flor junto
  al vidrio con la botella. En P4, plano por encima de los hombros de Mauro y Graciela (de espaldas, nuca y toalla)
  y push-in a la vidriera hasta que Flor y la botella llenen el tercio de arriba. En Q5, el **contraplano exacto**:
  desde adentro de lo de Vera, Flor y Vera en primer plano y, por la vidriera, al otro lado de la calle, la puerta de
  Estudio Mauro iluminada con Mauro y Graciela chiquitos (que se reconozcan: toalla, rulos lila).
- **Estudio Vera, recepción (Q1, Q3, cierre):** pared navy claro `#16243d` con una franja diagonal VERDE (espejo de la
  crema de Mauro), cartel "VERA · FUNCIONAL", mostrador navy con frente crema (al revés que el de Mauro), la tablet en
  su atril, una fila de kettlebells en el piso, colchonetas enrolladas en un estante, cajón pliométrico de madera clara.
  Piso de goma grafito. Fondos lisos.
- **La oficina de Flor (Q2):** escritorio crema, monitor genérico de espaldas, una taza, la botella de Mauro sobre el
  escritorio (sí: la sigue usando), silla navy; pared crema lisa.
- **Pantalla partida (Q2 y Q4):** dos mitades de 960 px de alto separadas por una franja navy de 12 px; cada mitad con su
  chip ("Estudio Mauro" / "Estudio Vera"). Dos cámaras, misma escena 3D o dos sets lado a lado (lo decide el
  constructor: `renderAt` con dos viewports y scissor).

## Plano por plano
**Parte 1 · Estudio Mauro (0-16,8)**
- **P1 · 0-4,4 · cuadro 0.** "GIMNASIOS" arriba (Lexend 900, ~150 px) + chip "Viernes 30, 20:10." · plano medio de
  Mauro detrás del mostrador, la planilla en la mano izquierda a la altura del pecho (de frente a cámara, el título se
  lee), el celular en la oreja derecha; push-in lento. 01 "Flor… ¿o Flavia?" con inserto del renglón (la aureola) a
  ~0,8 s · burbuja desde el celular (con ruido de taller) 02 "Gomería, buenas." · Mauro aleja el celular, mira la hoja,
  03 "Perdón." (cuelga: bip).
- **P2 · 4,4-7,6 · flashback.** Chip "Martes 13, 19:50." (un velo cálido muy suave o el reloj de la pared en 19:50 para
  marcar el pasado, sin sepia). La misma recepción; Flor transpirada firma la planilla pegada, la birome colgando del
  piolín; Mauro le pasa la botella ESTUDIO MAURO (pop); Flor la apoya sobre la hoja (inserto: la aureola se forma sobre
  "099 4…"). 04 "¡Me mató! Me encantó."
- **P3 · 4 s → 7,6-10,6 · la cuenta.** Chip "Viernes 30." · inserto de la planilla (≥ 70 % del cuadro), la cámara baja
  por los 12 renglones; los dos "SOCIO ✓" se marcan con un círculo crema; rótulos (rojo apagado `#c7655b`): "Enero: 12
  vinieron a probar · se anotaron 2" → "10 × $ 1.900 = $ 19.000 por mes que no entraron"; y "Mensajes después de la
  prueba: 0". Sin voz; la música baja.
- **P4 · 10,6-16,8 · la vidriera.** Mauro deja la hoja en el mostrador, va a la puerta de vidrio; Graciela, ya
  cambiada para irse, con la toalla, al lado. Plano sobre los hombros → push-in a la vidriera de enfrente. 05 "¿Esa no es
  Flor?" · 06 "Se anotó enfrente. Le escribieron al otro día." · contraplano de los dos (Mauro mano al pecho) 07 "Pero la
  clase se la di yo." · pausa 0,6 (Graciela no lo mira) · 08 "Y la botella." · corte al inserto de la vidriera: Flor
  toma de la botella, "ESTUDIO MAURO" se lee · stinger.

**Cartel · 16,8-19,1.** Time card de dibujito, fondo verde de marca con manchas y burbujas, letras que rebotan: "Dos
semanas antes," / "enfrente…". 09 narrador.

**Parte 2 · Estudio Vera (19,1-38,6)**
- **Q1 · 19,1-22,6.** Chip "Miércoles 14, 20:00." · la recepción de Vera; Flor en el mostrador con la botella; Vera
  tipea en la tablet. 04 (el mismo audio) "¡Me mató! Me encantó." · inserto de la tablet (≥ 60 %):
  - Pantalla **"Clase de prueba"**: "Nombre: Florencia Rodríguez" · "Celular: 099 412 873" · "Probó: Funcional 19:00" ·
    "Miércoles 14" · botón verde "Guardar" → "Guardado ✓".
  - Rótulo: "Cada prueba queda cargada, con su celular".
- **Q2 · 22,6-27,4.** Chip "Jueves 15, 10:00." · pantalla partida 1,6 s: arriba Estudio Mauro (la planilla pegada otra
  vez, el mate, nadie; rótulo gris "Estudio Mauro: nada"); abajo Flor en su escritorio, vibra el celular (zumbido). La
  mitad de abajo crece hasta llenar la pantalla: inserto del celular (≥ 65 %):
  - Notificación → chat **"Estudio Vera"** (avatar: círculo verde con "V"): burbuja entrante "Hola, Flor. ¿Cómo te
    sentiste ayer en Funcional? ¿Te guardo lugar el lunes a las 19?" · botones "Sí, guardame" (verde) / "Más adelante"
    (crema).
  - Rótulo: "Al otro día, el mensaje sale solo" y debajo, chico, "Lo escribe la dueña una vez".
  - 10 "Ah, mirá. Se acordaron." · toca "Sí, guardame" → burbuja "Listo, Flor. Lunes 19:00 · Reservado ✓".
- **Q3 · 27,4-31,2.** Chip "Viernes 16, 9:00." · Vera en su mostrador con un café; vibra su celular · inserto (≥ 60 %):
  - **"Pruebas de esta semana"**: "Flor · Se anotó ✓" (verde) · "Agus · Recordatorio enviado ✓" · "Pilar · Sin
    contestar" (crema apagado) con botón "Llamar".
  - Rótulo: "Si no contesta: recordatorio. Si sigue sin contestar, te avisa."
  - Vera toca "Llamar": 11 "¿Pilar? Soy Vera, del estudio." · burbuja muda desde el celular: "¡Justo te iba a
    escribir!" · la fila pasa a "Pilar · Se anotó ✓" (tic).
- **Q4 · 31,2-34,4.** Chip "Fin de enero." · pantalla partida, las dos recepciones:
  - Arriba, Estudio Mauro: la planilla con "12 → 2" escrito en rojo apagado y "$ 3.800 por mes".
  - Abajo, la tablet de Vera, panel **"Pruebas → socios · Enero"**: "Vinieron a probar: 12" · "Se anotaron: 8 ✓"
    (contador verde 0 → 8, tic por número) · "$ 15.200 por mes" · "Sin seguimiento: 0" · barra 12 → 8 en verde.
  - Rótulo: "Pruebas → socios, mes a mes".
- **Q5 · 34,4-38,6 · contraplano.** Adentro de lo de Vera, la clase con kettlebells; Flor junto a la vidriera,
  tomando de la botella; Vera pasa: 12 "Linda botella." · 13 "Me la regaló el de enfrente." · Vera mira por el vidrio:
  del otro lado de la calle, Mauro y Graciela en la puerta de Estudio Mauro; Vera saluda con la mano, amable; Flor
  levanta la botella; Mauro devuelve el saludo a medias.

**Cierre (38,6-43,6)**
- **C · 38,6-42,2.** Vera a cámara en su recepción, kettlebells detrás · tarjeta: "Comentá" / "PRUEBA" (recuadro verde
  de selección) / "y te mando cómo funciona para tu gimnasio". 14.
- **C2 · 42,2-43,6 · remate final.** Mauro en su recepción, la planilla en una mano, el celular en la otra: inserto de
  una caja de comentario genérica (crema, "Agregá un comentario…") donde escribe "PRUEBA" → enviar → "✓". 15 "Prueba." ·
  línea chica abajo: "Pruebas con seguimiento automático" / "scalerics.com" en verde.

## Rótulos y chips (caja navy, texto crema, línea guía)
- Chips: "Viernes 30, 20:10." (P1) · "Martes 13, 19:50." (P2) · "Viernes 30." (P3) · "Miércoles 14, 20:00." (Q1) ·
  "Jueves 15, 10:00." (Q2) · "Viernes 16, 9:00." (Q3) · "Fin de enero." (Q4); en la pantalla partida, además "Estudio
  Mauro" / "Estudio Vera".
- Rojo apagado `#c7655b` SOLO para el problema: "se anotaron 2", "$ 19.000 por mes que no entraron", "Mensajes después
  de la prueba: 0", "12 → 2". Gris para "Estudio Mauro: nada". Verde `#5ce611` para lo resuelto (✓, "Guardado",
  "Sí, guardame", "Se anotó", "Se anotaron: 8", PRUEBA).
- Burbujas de diálogo como gym-baja (crema, borde navy 8 px, sombra dura, Lexend 800 navy ≥ 48 px); la del teléfono
  (gomería) y la de Pilar con colita de celular.

## SFX (reales; si falta alguno, CC0 anotado en fuentes.md)
Ambiente de recepción y la música de spinning apagada (P1), tono de llamada y ruido de taller lejano bajo la gomería,
bip de cortar, birome sobre papel y "toc" de la botella apoyada (P2), papel (P3), puerta de vidrio y ambiente de calle
de noche (P4), música de la clase de Vera apagada por el vidrio, stinger, whoosh al cartel, teclado de tablet y ding de
"Guardado" (Q1), vibración y notificación (Q2), tap de botón y "fiu" de enviado, tono de llamada (Q3), tic por cada
número del panel (Q4), golpecito de kettlebell en el piso (Q5), pop de la tarjeta, teclado del celular y "fiu" del
comentario (C2). Techo -31 LUFS por efecto y voz ≥ 6 LU sobre el resto.

## Portada (punto 7 de "ANTES QUE TODO")
`portada.json` (borrador): `chica` **"La de la prueba."** · `grande` **"¿Flor? ¿Flavia?"** (lo que se dice el dueño
leyendo su planilla, 2 palabras entre signos) · `sello` **"GIMNASIOS"** · fondo navy `#0b1220`, `velo` "11,18,32",
acento y sello `#5ce611`. Fondo limpio: P1 ~1,2 s sin GIMNASIOS, chip, burbujas ni logo: Mauro con la planilla (título
legible) y el celular en la oreja, en la mitad de arriba. Alternativa: P4 ~15,5 s (Mauro y Graciela de espaldas, Flor con
la botella en la vidriera de enfrente).

## Paleta y set (para "Hechos")
Dos estudios enfrentados en una calle de barrio de noche: Estudio Mauro (navy oscuro, franja crema, mostrador crema) y
Estudio Vera (navy claro `#16243d`, franja verde, mostrador navy, vidriera cálida con kettlebells); oficina crema de Flor;
pantalla partida; interfaz recreada (ficha de prueba, chat con botones, aviso de quién no contestó, panel Pruebas →
socios, caja de comentario); cartel verde.
