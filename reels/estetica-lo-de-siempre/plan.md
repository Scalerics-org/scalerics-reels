# estetica-lo-de-siempre · plan plano por plano · CENTROS DE ESTÉTICA, dolor + solución (3D real), ~40,5 s

**De qué trata.** Jueves 18:00 en "Lorena Estética" (el centro de la serie). Carolina en la camilla: **"Lore, haceme lo
de siempre."** / **"¿Qué es lo de siempre?"** / **"Lo que me hace Vale."** Vale está de licencia (en la playa, en la
reposera). Lorena le escribe "¿Qué le ponés a Caro?" y Vale contesta: **"Lo de siempre."** Lorena, con criterio: **"Lo
de siempre, entonces."** y toma el gotero de 30 % (el suyo, el que usa con todas). Sábado 11:00: llega la foto de
Carolina con los cachetes colorados y su nota de voz **"Lore, ¿esto era lo de siempre?"**; recién ahí vibra el chat de
Vale: **"Ah: a Caro el de 30 no, que se pone colorada."** Pausa. **"Gracias, Vale."** (sesión devuelta $ 2.600;
Carolina venía cada mes y enero quedó sin reservar). Remate del remate: Graciela en el mostrador, **"Lorena, lo de
siempre."** / **"¿Vale cuándo vuelve?"**. Cartel **"Un sistema más tarde…"**. Parte 2: el mismo jueves, el MISMO "Lore,
haceme lo de siempre."; Lorena toca la tablet del carrito y aparece la ficha de Carolina (cada sesión con producto, %,
minutos, foto antes/después y quién atendió) con la alerta roja que escribió Vale en agosto: **"El de veinte. Cuatro
minutos."** / **"Gracias, Vale."** (sincero). Vale en la reposera, el celular boca abajo: nadie le escribió. Lorena
guarda la sesión de hoy; el sábado Carolina manda la foto bien: **"Divina. Reservame para el mes que viene."** Panel del
día en la recepción, cada turno con su ficha; Graciela: **"Lorena, lo de siempre."** (el MISMO audio) / Lorena mira la
ficha: **"Sin vapor. ¿Y los nietos?"** / **"¡Ay! Te cuento."** Cierre: Lorena a cámara: **"Comentá FICHA y te mando cómo
funciona para tu centro."**

- **Producto: sistema a medida, ficha de clienta por sesión** (NO es agente de IA ni CRM de avisos): cada sesión queda
  con tratamiento, producto y concentración, minutos, foto antes/después, observaciones y quién atendió; cualquier
  cosmetóloga la abre en la tablet al llamar a la clienta; las sensibilidades salen como aviso rojo arriba de todo; el
  panel del día muestra cada turno con su ficha lista y sus alertas. El cartel dice "Un sistema"; nunca "Scalerics".
- **Estructura:** parte 1 **17,4 s** + cartel **2,3 s** + parte 2 **17,2 s** + cierre **3,6 s** = **40,5 s**. Parte 2
  + cierre = 20,8 s (51 %). Si las tomas estiran la parte 1, recortar primero P2 (la playa, mínimo 1,2 s) y el montaje
  del gotero de P3; nunca la pausa antes de "Gracias, Vale." (≥ 0,6 s) ni la de antes de "¿Vale cuándo vuelve?"
  (≥ 0,4 s). Medir que el cartel arranque antes de los 18 s y que parte 2 + cierre queden ≥ 50 %. Tope 44 s.
- **Base técnica: copiar `reels/estetica-gift-card`** (el más nuevo de la serie: `gen.mjs`, `prev.mjs`, `snap.sh`,
  `paso10.sh`, `medir.py`, `partes/reintentar.sh`/`procesar.sh`/`medir-tomas.sh`, `assets/tres.js` con el gabinete
  (camilla, lámpara lupa, carrito), la recepción (mostrador, tablet en atril, puerta de vidrio "Lorena Estética") y las
  utilidades `crearCelInserto`, `crearTarjeta`, `crearGlobo`, `crearRotulo`, `crearGuia`, chips, tarjeta de cierre;
  `assets/personajes.js` con lorena, vale, carolina, clienta = Graciela). Sacar lo de gift-card (block, papelitos, pila,
  fila, guirnalda navideña, living de Graciela, puerta con el QR, Walter) y sumar lo nuevo de abajo.
- **Nadie queda mal parado:** Lorena trabaja con criterio (el de 30 % es su estándar, no un manotazo); Carolina pide lo
  que le gustó y avisa con buena onda; Vale tiene todo claro, pero está de licencia y contesta como contesta cualquiera
  desde la playa. El chiste es contra la situación: la información vive en una cabeza. La reacción es de caricatura y
  suave (cachetes colorados dos días): nada de "quemadura", "alergia" ni lenguaje médico.
- **Sin marcas:** "Lorena Estética" inventado; goteros y frascos sin marca (etiqueta de cinta de papel con "10 %",
  "20 %", "30 %" a mano); chat genérico (crema/navy, sin el verde ni el logo de ninguna app); celulares y tablet sin logo.
  El nombre del ácido ("glicólico") aparece solo en la ficha de la tablet de la parte 2, chico; la voz dice "el de
  veinte".

## Paleta y set (para "Hechos")
**El centro de la serie, sin adornos navideños: gabinete y recepción crema `#efeee5` con zócalo y muebles navy
`#16243d`/`#1f3254`, persiana con luz de tarde, acentos verde `#5ce611`.** Lo nuevo: **los tres goteros con cinta de
papel (10/20/30 %) en el carrito**, **el set chico de la playa de Vale** (reposera, sombrilla navy y verde, arena crema,
mar navy plano, el celular), **la foto de Carolina con los cachetes colorados** en el celular de Lorena, y en la parte 2
**la ficha por sesión en la tablet** (lista de sesiones con foto antes/después y la franja roja de alerta) y **el panel
del día** en la recepción. Anotar en "Hechos": "gabinete crema de la serie con los tres goteros, la playa de Vale y la
recepción; parte 2 con interfaz recreada (ficha por sesión con alerta roja, foto antes/después, panel del día); cartel
verde".
- **Texto en pantalla:** navy sobre crema, crema sobre navy; nunca blanco sobre la pared crema. Rótulos con línea guía en
  caja navy `#0b1220`, texto crema, borde crema de 6 px, ≥ 40 px.
- **Rojo apagado `#c7655b` SOLO para el problema:** "¿Producto? ¿Concentración? ¿Minutos?", "El de siempre de Lorena:
  30 %", el chat tardío de Vale, el rótulo de la plata; y en la parte 2 la franja de alerta de la ficha (es un aviso:
  rojo apagado con ícono "!"; que se distinga del rojo del problema por estar DENTRO de la interfaz). **Verde `#5ce611`
  para lo resuelto:** ✓, "Guardar", "Sin reacción ✓", "Reservado ✓", "Ficha lista ✓", la tarjeta FICHA, el recuadro de
  selección de los subtítulos.
- **Burbujas de diálogo:** crema con borde navy de 8 px y sombra dura, Lexend 800 navy ≥ 48 px, cola hacia quien habla.
  "Lore, haceme lo de siempre." (P1/Q1) y "Lorena, lo de siempre." (P5/Q4) en el MISMO lugar y tamaño en las dos partes.
  Los mensajes de Vale son burbujas de chat (no de diálogo) con su avatar (coleta negra, ambo verde) y un sombrerito de
  paja en el avatar.
- **Chips de hora** (caja navy, Lexend 900 crema, arriba a la izquierda, debajo de "CENTROS DE ESTÉTICA" en el cuadro 0):
  "Jueves, 18:00." · "Vale: de licencia." · "Sábado, 11:00." · (Q) "Jueves, 18:00." · "Vale: de licencia." · "Sábado,
  11:00." · "Jueves siguiente, 9:00.". Flip corto + `k-tick-1`.

## Voces (Gemini TTS; tonos en `partes/lineas.tsv`, generar con `TOMAS="a b c" bash partes/reintentar.sh`)
Lorena **Kore** · Carolina **Leda** · Graciela **Gacrux** (las de la serie) · Vale **sin voz** (solo chat) · cartel
**Rasalgethi**: audio REUSADO de `reels/ya-lo-cargo/assets/voice/narrador.wav` ("Un sistema más tarde.", 2,26 s, el
mismo que usó `estetica-sesiones`; copia idéntica en `reels/estetica-sesiones/assets/voice/narrador.wav`). El
`09-narrador.txt` queda solo por si hace falta regenerarlo.

| archivo · texto | quién | ~dur | uso |
|---|---|---|---|
| 01-carolina · "Lore, haceme lo de siempre." | Carolina | 1,5 s | P1 y Q1 (el MISMO audio) |
| 02-lorena · "¿Qué es lo de siempre?" | Lorena | 1,1 s | P1 |
| 03-carolina · "Lo que me hace Vale." | Carolina | 1,1 s | P1 |
| 04-lorena · "Lo de siempre, entonces." | Lorena | 1,2 s | P3 |
| 05-carolina · "Lore, ¿esto era lo de siempre?" | Carolina | 1,6 s | P4 (nota de voz) |
| 06-lorena · "Gracias, Vale." | Lorena | 0,9 s | P4, el remate (irónico, seco) |
| 07-graciela · "Lorena, lo de siempre." | Graciela | 1,3 s | P5 y Q4 (el MISMO audio) |
| 08-lorena · "¿Vale cuándo vuelve?" | Lorena | 1,0 s | P5, remate del remate |
| 09-narrador · "Un sistema más tarde." | narrador | 2,3 s | cartel (reusado) |
| 10-lorena · "El de veinte. Cuatro minutos." | Lorena | 1,6 s | Q1 |
| 11-lorena · "Gracias, Vale." | Lorena | 0,9 s | Q1 (sincero: OTRA toma, no la 06) |
| 12-carolina · "Divina. Reservame para el mes que viene." | Carolina | 2,0 s | Q3 (nota de voz) |
| 13-lorena · "Sin vapor. ¿Y los nietos?" | Lorena | 1,5 s | Q4 |
| 14-graciela · "¡Ay! Te cuento." | Graciela | 0,9 s | Q4 |
| 15-lorena · "Comentá FICHA y te mando cómo funciona para tu centro." | Lorena | 3,0 s | cierre |

~52 palabras habladas, 15 archivos (14 a generar). Ojo STT: "haceme" (puede oír "hace me"), "Vale" (nombre, no verbo),
"Comentá" (acento). Subtítulos: "30 %" y "20 %" en cifras en pantalla aunque la voz diga "veinte".

## Personajes (copia local de `reels/estetica-gift-card/assets/personajes.js`)
- **Lorena:** la de la serie (melena castaño cobrizo, chaqueta navy3 con la franja verde). Guantes navy en el gabinete
  (P1-P3, Q1, Q3), sin guantes en la recepción y con el celular (P4, P5, Q4). P1 `sonrisa`; P2 `concentrada` escribiendo;
  P3 `neutra` segura; P4 `incredula` mirando la foto, después `resignado` en "Gracias, Vale."; P5 `sorpresa` congelada;
  parte 2 `sonrisa`.
- **Carolina:** recostada en la camilla, respaldo a medias, **vincha crema** y toalla en el pecho (P1, P3, Q1, Q3). En
  la foto del celular (P4, Q3): selfie de hombros para arriba en su casa; P4 con los **cachetes y la frente rosados**
  (rosa `#e79a8c` con borde difuso, de caricatura, nada de ampollas ni manchas), cara de "¿y esto?"; Q3 la misma selfie
  con la piel pareja y sonrisa.
- **Vale:** coleta alta negra; en la playa SIN ambo: remera verde, **sombrero de paja**, lentes de sol navy, en una
  **reposera**; escribe en el celular con una mano (P2) y en P4 manda el chat tardío (inserto corto o solo el chat). En
  Q2 dormida en la reposera, el celular boca abajo en la arena. Muda siempre.
- **Graciela (`ELENCO.clienta`):** la de siempre (pelo lila con rulos, lentes navy, camisa verde), en el mostrador (P5,
  Q4). En Q4 se le ilumina la cara con "¡Ay! Te cuento." (`feliz`).

## Plano por plano (segundos objetivo; el constructor los ajusta a las tomas)

### Parte 1 · el problema (0,0-17,4)
| plano | t | qué se ve (objetos 3D) | cámara | audio |
|---|---|---|---|---|
| P1 | 0,0-4,2 | **Cuadro 0:** "CENTROS DE ESTÉTICA" gigante arriba + chip "Jueves, 18:00.". El gabinete: Carolina recostada en la camilla con la vincha y la toalla, la lámpara lupa prendida; Lorena con guantes al lado del **carrito**, donde se ven bien los **tres goteros** con su cinta de papel "10 %" · "20 %" · "30 %"; la burbuja de Carolina ya asomando. "¿Qué es lo de siempre?" en la burbuja de Lorena; "Lo que me hace Vale." de Carolina. | general 3/4 desde los pies de la camilla, push-in lento a las dos caras | ambiente de gabinete (música suave baja), 01-carolina, 02-lorena, 03-carolina |
| P2 | 4,2-7,6 | Chip "Vale: de licencia." · **corte a la playa**: Vale en la reposera bajo la sombrilla, sombrero de paja, el celular en la mano (≥ 30 % del cuadro entre Vale y la reposera). Vuelve al gabinete: inserto del celular de Lorena (≥ 60 %): Lorena escribe "Vale, ¿qué le ponés a Caro?" → enviar → burbuja de Vale (avatar con sombrero): **"Lo de siempre."** Rótulo rojo apagado con guía a los goteros: "¿Producto? ¿Concentración? ¿Minutos?". | plano medio de la playa (0,9 s) → inserto con push-in | olas + gaviota lejana en la playa, tecleo, whoosh enviar, pop del mensaje |
| P3 | 7,6-9,8 | Lorena levanta la vista del celular, mira los tres goteros, toma con seguridad el de **30 %** (la mano lo levanta a la altura de la cara, la cinta se lee). Rótulo chico: "El de siempre de Lorena: 30 %". | plano de dos, Lorena y el carrito en primer plano, Carolina de fondo | 04-lorena, tintineo de vidrio |
| P4 | 9,8-15,2 | Chip "Sábado, 11:00." · la recepción, Lorena detrás del mostrador con el celular. Inserto (≥ 60 %): entra la **foto de Carolina con los cachetes colorados** + nota de voz (onda verde que avanza). Pausa corta. Vibra: chat de Vale (avatar con sombrero), en rojo apagado: **"Ah: a Caro el de 30 no, que se pone colorada."** Pausa ≥ 0,6 s. Primer plano de Lorena, seca. Después del remate, nunca encima, rótulo rojo apagado de a una línea: "Sesión devuelta: $ 2.600" · "Carolina venía cada mes · enero: sin reservar". | inserto → primer plano de Lorena (push-in corto en la pausa) | vibra, 05-carolina, pop del chat de Vale, silencio, 06-lorena, golpe grave suave en cada rótulo |
| P5 | 15,2-17,4 | Remate del remate: Graciela entra a cuadro al mostrador, cartera al brazo: **"Lorena, lo de siempre."** Lorena se congela con el celular en la mano (todavía con la foto de Carolina). Pausa ≥ 0,4 s: **"¿Vale cuándo vuelve?"** | plano de dos desde la punta del mostrador | campanita de la puerta, 07-graciela, 08-lorena, stinger |

### Cartel (17,4-19,7)
Time card de siempre (fondo verde de marca con manchas y burbujas, letras que rebotan): **"Un sistema" / "más tarde…"**.
Entrada girando desde el último cuadro de P5, salida con iris al primer cuadro de Q1. Audio reusado (2,26 s). Nunca
"Scalerics".

### Parte 2 · la solución (19,7-36,9)
| plano | t | qué se ve (objetos 3D) | cámara | audio |
|---|---|---|---|---|
| Q1a | 19,7-22,0 | Chip "Jueves, 18:00.". **El MISMO encuadre del cuadro 0** (callback): Carolina en la camilla con la vincha, Lorena con guantes, los tres goteros; en el carrito ahora hay una **tablet** en un atril chico. "Lore, haceme lo de siempre." (el mismo audio). Lorena toca la tablet: "Carolina". | general 3/4 → push-in a la tablet | 01-carolina, tap |
| Q1b | 22,0-25,6 | **Inserto de la tablet (≥ 70 %)**, ficha "Carolina · Peeling": arriba la **franja roja de alerta** con "!": "Piel sensible: el de 30 % no · se pone colorada · nota de Vale, agosto". Abajo, la lista de sesiones, cada una en su tarjeta: "12/11 · Peeling glicólico 20 % · 4 min · Atendió: Vale ✓" con dos miniaturas **antes/después** (la cara de Carolina pareja) · "15/10 · Peeling glicólico 20 % · 4 min · Vale ✓" · "17/09 · …". La tarjeta de 12/11 se agranda un poco. Lorena, leyendo: "El de veinte. Cuatro minutos." · vuelve al plano: toma el gotero de **20 %** · mira la tablet: "Gracias, Vale." (sincero). Rótulo con guía a la ficha: "Qué, cuánto, cuántos minutos y quién: cada sesión". | push-in sobre la tablet; la franja roja entra primero con un pop | pop de la alerta, 10-lorena, tintineo de vidrio, 11-lorena |
| Q2 | 25,6-27,8 | Chip "Vale: de licencia." · la MISMA playa de P2: Vale dormida en la reposera, el sombrero en la cara, **el celular boca abajo en la arena, quieto**. Rótulo: "La ficha la abre cualquiera, en la tablet". | el mismo plano de P2, más abierto, travelling lateral lento | olas, gaviota, un ronquido suave |
| Q3 | 27,8-31,6 | Vuelta al gabinete: inserto de la tablet: Lorena guarda la sesión de hoy: "17/12 · Peeling glicólico 20 % · 4 min · Atendió: Lorena" + foto después + "Sin reacción ✓" → botón verde "Guardar ✓". Chip "Sábado, 11:00." · el celular de Lorena en el mostrador: la selfie de Carolina **con la piel pareja**, sonriendo, + nota de voz → tarjeta "Reservado ✓ · Carolina · jueves 14/01 · 18:00". | inserto tablet → inserto celular (travelling, sin corte seco) | tap, ding en el ✓, vibra, 12-carolina, ding |
| Q4 | 31,6-36,9 | Chip "Jueves siguiente, 9:00." · la recepción, la tablet del atril con el **panel del día** (≥ 60 % en el inserto): "Jueves · 8 turnos" y una fila por turno: "9:00 · Graciela · Limpieza facial · ficha ✓" · "10:00 · Romina · Cejas · ficha ✓" · "11:00 · Sofía · Peeling · ! piel sensible" · "18:00 · Carolina · Peeling 20 % · ficha ✓"… Graciela entra al mostrador (callback de P5, mismo encuadre): "Lorena, lo de siempre." (el mismo audio). Lorena mira la tablet (inserto corto de la ficha de Graciela: "Limpieza facial · sin vapor · Le encanta contar de los nietos"): **"Sin vapor. ¿Y los nietos?"** · Graciela se ilumina: **"¡Ay! Te cuento."** (saca el celular con fotos). Rótulo verde: "Cada turno, con su ficha lista". | plano de dos de P5 → inserto del panel → plano de dos | campanita, 07-graciela, 13-lorena, 14-graciela |
| cierre | 36,9-40,5 | Lorena a cámara detrás del mostrador, la tablet con la ficha (la franja roja y las tarjetas de sesión) al costado. Tarjeta debajo de la cara desde "Comentá": "Comentá" / **"FICHA"** (recuadro verde de selección) / "y te mando cómo funciona para tu centro". El último 1,5 s, abajo, chico: "La ficha de cada clienta, sesión por sesión" / "scalerics.com" en verde. | plano medio de frente, push-in lento | 15-lorena, música sube y corta |

## Objetos 3D nuevos o que cambian (lista para el constructor)
1. **Tres goteros en el carrito** (vidrio ámbar, tapa gotero navy con pera de goma negra, ~12 cm), cada uno con una
   **cinta de papel crema escrita a mano** "10 %", "20 %", "30 %" (Caveat 700 navy, que se lea ≥ 40 px en P1). En P3 la
   mano de Lorena levanta el de 30 % (que la mano no atraviese el vidrio); en Q1b el de 20 %.
2. **Vincha crema de Carolina** (toroide aplanado sobre la frente, que no atraviese el pelo).
3. **Set chico de la playa** (aparte, como el living de gift-card en x = 30): arena crema plana con ondita, mar navy
   `#16243d` plano con una franja de espuma crema, cielo liso (sin degradé fuerte: compresión de Instagram), **reposera**
   de lona verde con caños navy, **sombrilla** a gajos navy y verde, Vale con sombrero de paja y lentes de sol; su
   celular en la mano (P2) y **boca abajo en la arena** (Q2). Que el sombrero no atraviese la coleta.
4. **Foto de Carolina en el celular** (canvas): P4 selfie con cachetes y frente rosados (caricatura suave); Q3 la misma
   con la piel pareja y sonrisa. Que se lea como la MISMA Carolina (vincha no; pelo y cara iguales).
5. **Chat de Lorena con Vale** (inserto del celular): avatar de Vale con sombrero, burbujas "Vale, ¿qué le ponés a
   Caro?" / "Lo de siempre." / (P4) "Ah: a Caro el de 30 no, que se pone colorada." con hora "sáb 11:04".
6. **Tablet en el carrito** (Q1, Q3) con la **ficha por sesión**: encabezado "Carolina · Peeling", franja roja de alerta
   con "!", tarjetas de sesión con fecha, producto y %, minutos, "Atendió: …", dos miniaturas antes/después; en Q3 la
   tarjeta nueva "17/12" que se escribe sola y el botón "Guardar ✓". Diseño distinto de la ficha de te-toca.
7. **Panel del día** en la tablet del atril de la recepción (Q4) y la mini ficha de Graciela ("sin vapor", "nietos").
8. **El celular de Graciela con fotos de nietos** (Q4, opcional, 0,6 s): pantalla con una grilla de fotos genéricas
   (siluetas de chicos dibujadas, sin caras reales).
