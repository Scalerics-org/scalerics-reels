# estetica-te-toca · plan plano por plano · CENTROS DE ESTÉTICA, dolor + solución (3D real), ~39,5 s

**De qué trata.** Sábado 9:00 de diciembre en "Lorena Estética" (el centro de la serie). Carolina en la camilla para una
**limpieza facial**, la lámpara lupa prendida. Lorena, contenta: **"¡Caro! Tanto tiempo. ¿Qué te trae?"** / **"Se casa
mi prima."** Lorena mira la ficha de cartón (limpieza facial cada 35 días, última visita 14/03): **"¿Y en marzo?"** /
**"Se casaba mi amiga."** Rótulos: "Le toca cada 35 días · última: 14 de marzo" → "7 limpiezas que no vinieron ·
$ 12.600". Remate: Lorena, esperanzada: **"¿Y no se casa nadie más?"** / **"Mi hermana. En dos años."** / pausa /
**"Te espero."** Remate del remate: martes 10:00, la agenda con 2 turnos de 9 y "47 clientas a las que ya les tocaba ·
nadie les avisó"; Lorena: **"Vale, ¿alguna se comprometió?"**; Vale da vuelta el celular (tres "¡Nos casamos!") y
levanta tres dedos: **"Felicitalas. Y pasales precio."** Cartel **"Un aviso automático más tarde…"**. Parte 2: el 14 de
marzo Lorena guarda la ficha de Carolina en la tablet con la frecuencia de cada tratamiento; el 18 de abril a Carolina le
llega sola la limpieza que le toca con el botón para reservar: **"¿Ya? Si no se casa nadie."** (y reserva); el panel
"Les toca esta semana · 18" con quién reservó; el mismo "¿alguna se comprometió?" y Vale gira la tablet con el martes
lleno: **"Que se casen tranquilas."**; el jueves, el mismo encuadre del cuadro 0: **"¡Caro! ¿Qué te trae?"** / **"Me
tocaba."** / **"Mirá vos. Sin casamiento."** Cierre: Lorena a cámara: **"Comentá AVISO y te mando cómo funciona para tu
centro de estética."**

- **Producto: CRM de clientas con recordatorio automático.** La ficha de cada clienta con cada tratamiento que se hace y
  su frecuencia (limpieza facial cada 35 días, cejas cada 21, depilación cada 28: las de Lorena); al guardar la visita
  queda calculado cuándo le toca; ese día le llega sola por WhatsApp con el botón **Reservar** (que la anota en la
  agenda); la dueña ve un panel **"Les toca esta semana"** con quién reservó y a quién se le mandó el aviso. NO es agente
  de IA: no se nombra así. El cartel dice "Un aviso automático"; nunca "Scalerics".
- **Sin marcas:** "Lorena Estética" inventado; chat genérico (burbujas crema/navy, sin el verde ni el logo de WhatsApp;
  "WhatsApp" solo en `descripcion.txt` y en el texto chico de la ficha "Aviso por WhatsApp"); la red social del celular
  de Vale es un feed genérico (tarjetas crema con foto ilustrada de dos anillos, sin logo, sin corazones de ninguna app
  conocida, sin degradé violeta-naranja); frascos sin marca; tablet y celulares sin logo.
- **Sin datos de afuera** (ver `fuentes.md`): $ 1.800 la limpieza facial (el precio de la serie), cada 35 días (la
  indicación de Lorena), 7 limpiezas = $ 12.600, 47 clientas, 2 de 9 turnos, el panel (18 / 13): todo del caso.
- **Estructura** (la de `estetica-sesiones` / `taller-service`): parte 1 **16,8 s** + cartel **2,2 s** + parte 2
  **16,7 s** + cierre **3,8 s** = **39,5 s**. Parte 2 + cierre = 20,5 s (52 %). **Ojo con el largo:** con las tomas
  reales suele crecer 2-4 s; tope 44 s. Si crece, recortar primero el inserto de la ficha de cartón (P2, mínimo 2,4 s) y
  el panel de Q3 (mínimo 1,6 s); nunca la pausa antes de "Te espero." (mínimo 0,45 s) ni la pausa de P3 (mínimo 1,0 s).
  Medir que el cartel arranque antes de los 18 s y que parte 2 + cierre duren ≥ 20 s (≥ 50 %).
- **Base del proyecto: copiar `reels/estetica-consultas`** (el más nuevo de la serie: `gen.mjs` con T1/T2, `prev.mjs`,
  `snap.sh`, `paso10.sh`, `medir.py`, `partes/reintentar.sh`/`procesar.sh`, el gabinete con camilla, **lámpara lupa**,
  carrito con cajón y Lorena con guantes navy, la recepción con la tablet en el atril, y el living). El living de
  **Carolina** está en `reels/estetica-sesiones/assets/tres.js` (sillón, mesita con cajón): traerlo de ahí. Las
  utilidades de interfaz (insertos de celular y tablet con canvas, tarjetas pegadas a la cámara, chips, rótulos con línea
  guía, tarjeta de cierre) ya están en estetica-consultas.
- **Cartel:** "Un aviso" / "automático" / "más tarde…". Audio REUSADO de
  `reels/dist-cliente-grande/assets/voice/narrador.wav` (Rasalgethi, "Un aviso automático más tarde.", 2,04 s).
  Alternativa: `reels/taller-esta-pronto/assets/voice/narrador.wav` (el mismo texto, 2,29 s). Escucharlo y verificar el
  texto con `tiempos.mjs` antes de usarlo.
- **Quién dice "Comentá AVISO": Lorena**, a cámara, en la recepción (de dueña a dueña). La palabra **AVISO** en pantalla,
  en la voz y en la primera línea de `descripcion.txt`.
- **Nadie queda mal parado:** Carolina es fiel (siempre vuelve a Lorena, nunca a otro centro) y honesta: viene cuando
  tiene un motivo, como cualquiera. En la parte 2 reserva contenta. Lorena no la reta nunca: se ríe de sí misma ("¿Y no
  se casa nadie más?", "Felicitalas. Y pasales precio."). Vale, cómplice. El chiste es contra el calendario de
  casamientos ajenos del que depende la agenda.

## Paleta y set (para "Hechos")
**El centro de la serie, sábado de mañana: gabinete y recepción crema `#efeee5` con zócalo y muebles navy
`#16243d`/`#1f3254`, persiana con la luz en franjas planas, toallas blanco-crema, acentos verde `#5ce611`.** Lo nuevo:
**la limpieza facial** (Carolina recostada con la toalla sobre el pecho, la lámpara lupa prendida protagonista, carrito
con frascos, el bol y la toalla tibia de Vale), **la ficha de cartón** de Carolina, **el corcho de la recepción con
participaciones de casamiento**, **el celular de Vale con los "¡Nos casamos!"**; en la parte 2, **la tablet del carrito**
(la ficha), **el living de Carolina** (el de estetica-sesiones) y **la tablet del atril** (panel y agenda). Anotar en
"Hechos": "gabinete crema de la serie con la lámpara lupa y la ficha de cartón, recepción con el corcho de
participaciones; parte 2 con interfaz recreada (ficha con frecuencia por tratamiento, WhatsApp 'te toca' con botón
Reservar, panel 'Les toca esta semana', agenda del martes llena); cartel verde".
- **Texto en pantalla:** navy sobre crema, crema sobre navy; nunca blanco sobre la pared crema. Rótulos con línea guía
  en caja navy `#0b1220`, texto crema, borde crema de 6 px, ≥ 40 px.
- **Rojo apagado `#c7655b` SOLO para el problema:** "Le toca cada 35 días · última: 14 de marzo" (la fecha en rojo),
  "7 limpiezas que no vinieron · $ 12.600", "Martes: 2 turnos de 9", "47 clientas a las que ya les tocaba · nadie les
  avisó", los huecos de la agenda (bloques gris-rojizo apagado). **Verde `#5ce611` para lo resuelto:** cada ✓, "Próximo
  aviso: 18 de abril", el botón "Reservar jueves 18:00", "Reservaron: 13 de 18", "Martes: 9 de 9 turnos ✓", "Volvió a
  los 35 días ✓", la tarjeta AVISO, el recuadro de selección de los subtítulos.
- **Burbujas de diálogo:** crema con borde navy de 8 px y sombra dura, Lexend 800 navy ≥ 48 px, cola hacia quien habla.
  "¡Caro! Tanto tiempo. ¿Qué te trae?" (P1) y "¡Caro! ¿Qué te trae?" (Q4) en el MISMO lugar y tamaño. "Vale, ¿alguna se
  comprometió?" en P5 y Q3 igual.
- **Chips de hora** (caja navy, Lexend 900 crema, arriba a la izquierda, debajo de "CENTROS DE ESTÉTICA" en el cuadro 0):
  "Sábado, 9:00." · "Martes, 10:00." · "14 de marzo." · "18 de abril." · "Martes, 10:00." · "Jueves, 18:00.". Flip corto +
  `k-tick-1`.

## Personajes (copia local de `reels/estetica-consultas/assets/personajes.js`)
- **Lorena = la de la serie** (melena castaño cobrizo, chaqueta navy3 con la franja verde). Voz **Kore**. P1-P4 con
  **guantes navy** (los de estetica-consultas) y la mano en el brazo de la lámpara lupa; P1 `feliz` de verdad (le alegra
  verla), P2 `concentrada` leyendo la ficha, P4 `esperanza` en "¿Y no se casa nadie más?" (cejas arriba, media sonrisa),
  `resignado` con gracia en "Te espero." (nunca enojo). P5 detrás del mostrador, sin guantes, `neutra` práctica; en
  "Felicitalas. Y pasales precio." `sonrisa` pícara. Parte 2: `sonrisa`. Q4 de nuevo con guantes y lupa. Cierre: `sonrisa`
  de colega, a cámara.
- **Carolina = la de la serie** (coleta rubia, campera crema con cuello navy, cartera verde oscuro). Voz **Leda**. P1-P4 y
  Q4 **recostada en la camilla** (respaldo a 30-40°, que se le vea la cara de frente o 3/4), remera crema, **toalla
  blanca sobre el pecho**, la coleta atada, **sin vincha** (en estetica-consultas la vincha cruzaba la frente: se sacó).
  Cara limpia, sin máscara (la limpieza todavía no empezó: no hace falta producto en la cara). P1 `feliz`, P2
  `sonrisa` contando lo de la amiga, P4 `feliz` "Mi hermana. En dos años." como buena noticia. Q2 en su living, campera
  puesta, con el mate, `sorpresa` simpática en "¿Ya?" y `feliz` al tocar Reservar. Q4 `sonrisa` tranquila: "Me tocaba."
- **Vale = la de la serie** (coleta alta negra, ambo verde). **Sin voz.** P1-P4 al fondo con el bol y la toalla tibia
  (escurre la toalla en P3); P5 al lado del mostrador con su celular: lo da vuelta hacia Lorena (pantalla a cámara) y
  levanta **tres dedos** (mano clara, que se lean los tres); después baja la vista y escribe. Q3 gira la tablet del atril
  hacia Lorena, cara de "no hace falta", `sonrisa` chica.
- **Romina, Sofía, Pau:** solo nombres en el panel. La prima, la amiga y la hermana no aparecen.

## Objetos 3D: qué se reusa y qué es nuevo
**Reusados** (de `reels/estetica-consultas` y `reels/estetica-sesiones`): el gabinete (paredes crema, zócalo navy,
persiana con franjas, planta, cuadrito), la camilla con la sábana, **la lámpara lupa** (acá protagonista: prendida, con
el aro de luz crema; Lorena la mueve en P1, P4 y Q4), el carrito con cajón y frascos sin marca, el banquito, el estante
de toallas, la recepción (mostrador navy con tapa crema, **tablet en atril**, puerta de vidrio con "Lorena Estética"),
`crearCelular`, el **living de Carolina** (estetica-sesiones: sillón crema, almohadón, mesita con cajón).

**Nuevos** (específicos, que nadie los confunda):
- **El bol y la toalla tibia de Vale (P1-P4):** bol crema de cerámica en el carrito de atrás, toalla blanca enrollada que
  Vale escurre en P3 (un gesto: la toalla gira y se retuerce, función pura del tiempo). Que se lea "limpieza facial".
- **La ficha de cartón (P2):** ficha rayada de 12,5 x 7,5 cm, crema con un borde verde apagado arriba, una esquina
  gastada, en el bolsillo de la chaqueta de Lorena en P1 (asomando). Escrita a mano (Caveat 700 navy, canvas): **"CAROLINA
  · LIMPIEZA FACIAL"**, abajo **"cada 35 días"** subrayado, y la columna de visitas **"22/11/25"** y **"14/03"** con
  mucho renglón vacío debajo. En el inserto a ≥ 60 % del cuadro; el "14/03" se tiene que leer sin esfuerzo (≥ 70 px en
  el cuadro final).
- **El corcho de la recepción (P5, Q3):** tablero de corcho con marco navy en la pared detrás del mostrador (a la
  izquierda de la puerta de vidrio), con **cinco participaciones de casamiento** clavadas con chinches verdes: tarjetitas
  crema y blancas, cada una con dos anillos dibujados y un nombre y fecha a mano ("Flor y Martín · 20/12", "Lu y Diego ·
  10/01"...), levemente torcidas (semilla fija). En Q3 queda **una sola** (de adorno). Que no tape la puerta ni la cara
  de Lorena.
- **El celular de Vale (P5):** `crearCelular` con funda crema; pantalla canvas: feed genérico vertical con **tres
  tarjetas** "¡Nos casamos!" (ilustración plana de dos anillos verde y crema, nombres inventados debajo: "Sofi y Juanma",
  "Romi y Fede", "Pau y Nacho"), sin logo de app, sin corazones de colores. En el inserto ≥ 55 %.
- **La tablet del carrito (Q1):** la de estetica-sesiones (funda navy), apoyada en el carrito.
- **La tablet del atril (P5, Q3):** la de la serie; pantalla canvas con la agenda del martes (P5 vacía, Q3 llena) y el
  panel.
- **El mate de Carolina (Q2):** mate y termo genéricos en la mesita (los del living de estetica-consultas, sin marca).

## Interfaz recreada (canvas en las pantallas; insertos ≥ 60 % del cuadro; Lexend, ≥ 36 px en el cuadro final)
**Parte 1 · rótulos** (caja navy, texto crema, borde crema, línea guía): P2 a la ficha **"Le toca cada 35 días · última:
14 de marzo"** (14 de marzo en rojo apagado); P3 **"7 limpiezas que no vinieron · $ 12.600"** (rojo apagado, sobre el
plano general, guía a Carolina); P5 a la tablet **"Martes: 2 turnos de 9"** y abajo **"47 clientas a las que ya les
tocaba · nadie les avisó"**.
**P5 · la agenda del martes (tablet del atril, se ve en el plano y en un inserto corto ≥ 50 %):** encabezado navy
"Martes"; 9 filas de 9:00 a 17:00; solo **"11:00 Graciela · Cejas"** y **"16:00 Mónica · Depilación"** en navy; las otras
7 en bloque gris-rojizo apagado **"Libre"**.
**Parte 2 · Q1 · la ficha** (tablet del carrito, inserto ≥ 65 %): encabezado navy **"Carolina"** con avatar genérico
(círculo crema con la inicial "C"); filas: **"Limpieza facial · hoy ✓ · cada 35 días"**, **"Cejas · cada 21 días"**,
**"Depilación piernas · cada 28 días"**; recuadro verde **"Próximo aviso: 18 de abril"**; chico: "Aviso por WhatsApp ✓";
botón **"Guardar ✓"** que Lorena toca (tic).
**Parte 2 · Q2 · el aviso** (celular de Carolina ≥ 60 %): chat genérico, encabezado navy **"Lorena Estética"**; burbuja
entrante: **"Hola, Caro. Te toca la limpieza facial (la última fue el 14 de marzo). ¿Te reservo el jueves a las
18:00?"**; dos botones: verde **"Reservar jueves 18:00"** y crema **"Elegir otro día"**; Carolina toca el verde →
**"Reservado ✓ · Jueves 18:00 con Lorena"**.
**Parte 2 · Q3 · el panel** (tablet del atril, push-in ≥ 70 %): título **"Les toca esta semana · 18"**; filas que entran
de a una con tic: **"Carolina · Limpieza facial · Reservó jue 18:00 ✓"** · **"Romina · Cejas · Reservó ✓"** · **"Sofía ·
Depilación piernas · Reservó ✓"** · **"Pau · Limpieza facial · Aviso enviado"** (sin tilde, crema); abajo, grande y
verde, **"Reservaron: 13 de 18"** (sube 10 → 13 con tic). Después, cuando Vale gira la tablet: la **agenda del martes**
con las 9 filas en navy con nombres y ✓ verdes, y **"Martes: 9 de 9 turnos ✓"**.
**Q4 · rótulo** a Carolina: **"Volvió a los 35 días ✓"**.
**Tarjeta de cierre (HTML, ~3,8 s, sobre Lorena a cámara):** abajo de la cara (nunca encima), en el 80 % seguro:
"Comentá" (Lexend 800 crema sobre caja navy, ~90 px) / **"AVISO"** (Lexend 900 ~170 px, navy en el recuadro verde de
selección) / "y te mando cómo funciona para tu centro de estética" (Lexend 600 ~46 px, 2 líneas) / en los últimos
0,8 s: "La ficha de cada clienta y el aviso cuando le toca" (~38 px) / **"scalerics.com"** en verde (~44 px). Entra
sobre "AVISO" de la voz.

## PARTE 1 · el problema (0,00-16,80 s)
Cámara continua en el gabinete. Eje: la camilla en diagonal con Carolina recostada (cabeza hacia la izquierda de cuadro,
cara a cámara 3/4), la lámpara lupa encima desde la derecha, Lorena parada a la derecha de la cabecera (como en
estetica-consultas), Vale al fondo a la derecha con el bol.

| t (s) | plano y cámara | qué pasa | objetos 3D | SFX |
|---|---|---|---|---|
| 0,00-4,40 | **P1 · cuadro 0.** Plano medio-general desde los pies de la camilla, un poco alto: Carolina recostada de frente, Lorena a la derecha con la lupa, Vale al fondo. Push-in lento. | **Cuadro 0:** arriba, enorme, **"CENTROS DE ESTÉTICA"** (Lexend 900 ~120 px, navy sobre la pared crema, "ESTÉTICA" en el recuadro verde) y el chip "Sábado, 9:00."; la burbuja de Lorena ya asomando. 0,20-2,10 · **Lorena: "¡Caro! Tanto tiempo. ¿Qué te trae?"** (acerca la lupa, contenta). 2,40-3,50 · **Carolina: "Se casa mi prima."** (feliz, como buena noticia). 3,70 · Lorena saca la ficha del bolsillo. | gabinete, camilla, Carolina con la toalla, lámpara lupa prendida, carrito, Lorena con guantes, Vale con el bol, ficha asomando | música spa liviana bajita (`pizzicato.wav` o la cama de la serie) · interruptor de la lupa 0,05 (`interruptor.wav`) · `k-plastico` 3,70 |
| 4,40-7,60 | **P2 · la ficha.** Inserto de la ficha de cartón en la mano enguantada de Lorena (≥ 60 %), con la lupa de fondo desenfocada; el dedo baja por la columna de fechas hasta "14/03" y el renglón vacío. | 4,60-5,40 · **Lorena: "¿Y en marzo?"** 5,60-6,70 · **Carolina: "Se casaba mi amiga."** (en off, simpática) · 6,80 · rótulo **"Le toca cada 35 días · última: 14 de marzo"**. | ficha, mano con guante, birome no | `papel.wav` 4,45 · pop del rótulo 6,80 |
| 7,60-8,80 | **P3 · la pausa.** Plano general del gabinete, cámara quieta: Lorena con la ficha, Carolina sonriente, Vale escurriendo la toalla. | La música baja a -12 dB en 0,4 s (no se corta). 7,90 · rótulo **"7 limpiezas que no vinieron · $ 12.600"** (rojo apagado). | todo el gabinete | goteo/escurrido de la toalla (`k-cloth_1` corto) 7,80 · pop chico del rótulo · nada encima |
| 8,80-12,80 | **P4 · el remate.** Primer plano de Lorena de 3/4 con el aro de la lupa al lado de la cara (sin taparla); a "Mi hermana", contraplano corto de Carolina recostada; vuelve a Lorena. | 8,90-10,20 · **Lorena: "¿Y no se casa nadie más?"** (esperanzada). 10,40-11,80 · **Carolina: "Mi hermana. En dos años."** · pausa 0,5 s (Lorena baja la lupa despacito) · 12,30-12,75 · **Lorena: "Te espero."** | Lorena, lupa, Carolina | `k-creak` muy corto del brazo de la lupa 11,90 |
| 12,80-16,80 | **P5 · remate del remate.** Corte con whoosh a la recepción: plano medio de Lorena detrás del mostrador, la tablet del atril con la agenda del martes vacía en primer término, el corcho con las participaciones atrás, Vale al costado con el celular. Inserto corto (0,9 s) del celular de Vale. | Chip "Martes, 10:00." · 12,95 · rótulos **"Martes: 2 turnos de 9"** y **"47 clientas a las que ya les tocaba · nadie les avisó"**. 13,10-14,40 · **Lorena: "Vale, ¿alguna se comprometió?"** · 14,50 · Vale da vuelta el celular: inserto de los tres "¡Nos casamos!" · 14,90 · levanta tres dedos. 15,10-16,50 · **Lorena: "Felicitalas. Y pasales precio."** (pícara) · Vale escribe · 16,60 stinger. | recepción, mostrador, tablet con la agenda, corcho, Vale, celular de Vale | whoosh 12,80 · `k-tick-1` del chip · pop por rótulo · `ding.mp3` suave 14,50 · `key-press` ×3 16,00 · stinger 16,60 |

Último cuadro (16,80) → `assets/img/fin-parte1.png` para el giro del cartel.

## CARTEL (16,80-19,00 s)
Time card de dibujito de siempre: fondo verde de marca con manchas y burbujas, letras que rebotan, -4°: **"Un aviso"** /
**"automático"** / **"más tarde…"**. Audio de `reels/dist-cliente-grande/assets/voice/narrador.wav`. Nunca "Scalerics".
2,2 s.

## PARTE 2 · la solución (19,00-35,70 s)

| t (s) | plano y cámara | qué pasa | objetos 3D | SFX |
|---|---|---|---|---|
| 19,00-22,20 | **Q1 · la ficha.** EL MISMO encuadre de P1 (callback visual): Carolina recostada, Lorena termina, apaga la lupa y toca la tablet del carrito; push-in a la tablet (inserto ≥ 65 %). | Chip "14 de marzo." 19,30 · Lorena toca la tablet · 19,60-21,40 · las filas de la ficha entran: "Limpieza facial · hoy ✓ · cada 35 días", "Cejas · cada 21 días", "Depilación piernas · cada 28 días", recuadro verde **"Próximo aviso: 18 de abril"**, "Aviso por WhatsApp ✓" · 21,50 toca **"Guardar ✓"** · rótulo **"Cada clienta, cada tratamiento, con su frecuencia"**. | gabinete, camilla, Carolina, Lorena, tablet del carrito, lupa | interruptor de la lupa 19,10 · `click-soft` 19,30 · `k-tick-2` por fila · `cero.mp3` 21,50 |
| 22,20-26,60 | **Q2 · el aviso.** Chip "18 de abril." El living de Carolina: en el sillón con el mate; vibra el celular en la mesita; lo agarra; push-in al celular (≥ 60 %). | 22,50 · vibra · 22,90 · el mensaje: "Hola, Caro. Te toca la limpieza facial (la última fue el 14 de marzo). ¿Te reservo el jueves a las 18:00?" · 24,40-25,70 · **Carolina: "¿Ya? Si no se casa nadie."** (sorpresa simpática, se ríe) · 25,80 toca **"Reservar jueves 18:00"** · 26,10 **"Reservado ✓ · Jueves 18:00 con Lorena"** · rótulo **"Cuando le toca, le llega sola, con el botón para reservar"**. | living, sillón, Carolina, mate y termo, celular, mesita | `vibra.wav` 22,50 · `notification.mp3` 22,90 · `sorbo.wav` 23,60 · `click-soft` 25,80 · `cero.mp3` 26,10 |
| 26,60-31,80 | **Q3 · el panel y el martes.** La recepción: push-in a la tablet del atril (≥ 70 %) con el panel; después la cámara se abre al plano de P5 (el mismo encuadre): Lorena detrás del mostrador, Vale al lado, el corcho con UNA sola participación. | 26,70-28,30 · las filas del panel entran de a una; "Reservaron: 10 → 13 de 18". Chip "Martes, 10:00." 28,60-29,90 · **Lorena: "Vale, ¿alguna se comprometió?"** (el MISMO audio de P5, la misma burbuja) · 30,00 · Vale gira la tablet: la agenda del martes llena, **"Martes: 9 de 9 turnos ✓"** · 30,40-31,60 · **Lorena: "Que se casen tranquilas."** (media sonrisa). | recepción, tablet del atril, corcho con una participación, Lorena, Vale | whoosh corto 26,60 · `k-tick-1` por fila · `cero.mp3` 28,30 · `click-soft` 30,00 · `ding.mp3` 30,20 |
| 31,80-35,70 | **Q4 · callback del cuadro 0.** EL MISMO encuadre de P1: Carolina recostada, la lupa prendida, Lorena con guantes. Push-in lento, como en P1. | Chip "Jueves, 18:00." 32,00-33,20 · **Lorena: "¡Caro! ¿Qué te trae?"** (la misma burbuja de P1) · 33,40-34,00 · **Carolina: "Me tocaba."** (tranquila, como lo más normal) · 34,20-35,50 · **Lorena: "Mirá vos. Sin casamiento."** (media sonrisa, acerca la lupa) · 34,40 · rótulo **"Volvió a los 35 días ✓"**. | gabinete, camilla, Carolina, lupa, Lorena, carrito | interruptor de la lupa 31,90 · pop del rótulo |

## CIERRE (35,70-39,50 s)
| t (s) | plano y cámara | qué pasa | SFX |
|---|---|---|---|
| 35,70-39,50 | **C · Lorena a cámara.** Plano medio de Lorena detrás del mostrador de la recepción, la tablet con el panel verde a su lado (que se lea "13 de 18"), la puerta de vidrio con "Lorena Estética" detrás (nunca pared lisa). Push-in suave. | 35,80-39,10 · **Lorena: "Comentá AVISO y te mando cómo funciona para tu centro de estética."** (de colega, media sonrisa) · 36,20 · sobre "AVISO" entra la tarjeta abajo de la cara; en los últimos 0,8 s, la línea chica "La ficha de cada clienta y el aviso cuando le toca" / "scalerics.com". | pop en "AVISO" · la cama cierra con un acorde |

## Revisión pedida para este reel (además de 8c)
- **Cuadro 0:** "CENTROS DE ESTÉTICA" entero y legible sin tapar caras; se lee "limpieza facial en un centro de estética"
  (camilla, lámpara lupa con aro de luz, guantes, toalla, frascos), no "consultorio médico" ni "dentista": nada de
  sillón de dentista ni luz quirúrgica; la lupa es la de aro crema de la serie.
- **Se entiende sin sonido:** las burbujas, el "14/03" de la ficha, los rótulos con su número, los tres "¡Nos casamos!" y
  los tres dedos de Vale; en la parte 2 la ficha con "cada 35 días", el WhatsApp con el botón, el panel y "9 de 9".
- **Coherencia de números y fechas:** última visita 14/03; hoy sábado de diciembre; cada 35 días → entre el 14/03 y
  diciembre le tocaban 7 (18/04, 23/05, 27/06, 01/08, 05/09, 10/10, 14/11) → 7 × $ 1.800 = $ 12.600. Parte 2: 14 de marzo
  + 35 días = **18 de abril** (la fecha del aviso). Panel 13 de 18. Martes 2 de 9 → 9 de 9.
- **Continuidad:** P1 = Q1 = Q4 en encuadre; P5 = Q3 en encuadre (el corcho de cinco participaciones → una); Carolina sin
  vincha y con la toalla en el pecho en la camilla, con campera en el living; Lorena con guantes solo en el gabinete; la
  ficha de cartón solo en la parte 1.
- **Física:** la lámpara lupa no atraviesa la cabeza de Carolina ni la de Lorena (el aro queda a ≥ 25 cm de la cara); la
  ficha en la mano enguantada sin atravesar los dedos; el celular de Vale con la pantalla a cámara sin atravesar la mano;
  los tres dedos bien separados (no un muñón); las participaciones pegadas al corcho (no flotando).
- **Nada de cuerpo a la vista:** Carolina con remera y la toalla sobre el pecho; nada que sexualice.
- **La solución ocupa la mitad:** parte 2 + cierre ≥ 20 s.
- **¿Remate claro?** Entre "Mi hermana. En dos años." y "Te espero." tiene que haber una pausa de verdad (≥ 0,45 s) con
  la cara de Lorena; "Te espero." seco y resignado con gracia, no triste.

## Voces (partes/*.txt; Gemini con `herramientas/voz.mjs`, 2-3 tomas por línea en partes/tomas/)
Sin Orus. Lorena = **Kore**, Carolina = **Leda** (las de la serie: la gente las tiene que reconocer). Vale no habla.
Narrador del cartel = Rasalgethi, **reusado** de `reels/dist-cliente-grande/assets/voice/narrador.wav`.

| archivo | quién | voz | texto | tono (para --tono) | proceso |
|---|---|---|---|---|---|
| 01-lorena | Lorena | Kore | ¡Caro! Tanto tiempo. ¿Qué te trae? | Dueña de un centro de estética de 45 años, uruguaya, contenta de verdad de ver a una clienta querida que hace mucho no viene; cálida, sin reproche. ~1,9 s. | Gancho, entra a ~0,20 s. |
| 02-carolina | Carolina | Leda | Se casa mi prima. | Clienta uruguaya de 32 años recostada en la camilla, contenta, como quien cuenta una buena noticia. ~1,1 s. | · |
| 03-lorena | Lorena | Kore | ¿Y en marzo? | La dueña leyendo la ficha, curiosa, liviana. ~0,8 s. | · |
| 04-carolina | Carolina | Leda | Se casaba mi amiga. | La clienta, simpática y natural, como lo más obvio del mundo. ~1,1 s. | · |
| 05-lorena | Lorena | Kore | ¿Y no se casa nadie más? | La dueña, esperanzada de verdad, un poquito ilusionada, como quien pregunta por una buena noticia; la ironía está en la situación, no en el tono. ~1,3 s. | EL remate. Si suena a reto o a sarcasmo pesado, regenerar. |
| 06-carolina | Carolina | Leda | Mi hermana. En dos años. | La clienta, contenta y sin malicia, "mi hermana" con alegría y una pausa corta antes de "en dos años". ~1,4 s. | · |
| 07-lorena | Lorena | Kore | Te espero. | La dueña, resignada con gracia, seca, cálida, corta; casi un suspiro con sonrisa. ~0,5 s. | Va después de ≥ 0,45 s de pausa. No estirarlo. |
| 08-lorena | Lorena | Kore | Vale, ¿alguna se comprometió? | La dueña a su cosmetóloga, en voz baja, práctica, como quien pregunta por los pedidos del día. ~1,3 s. | Se reusa en Q3 (callback exacto). |
| 09-lorena | Lorena | Kore | Felicitalas. Y pasales precio. | La dueña pícara, rápida, con media sonrisa, de comerciante que se la rebusca; "felicitalas" sincero, "y pasales precio" cómplice. ~1,4 s. | · |
| 10-narrador | Narrador | Rasalgethi | Un aviso automático más tarde. | · | NO generar: reusar `reels/dist-cliente-grande/assets/voice/narrador.wav`. |
| 11-carolina | Carolina | Leda | ¿Ya? Si no se casa nadie. | La clienta en su living leyendo un WhatsApp, sorprendida y divertida, con una risita; "¿Ya?" de sorpresa, el resto riéndose de sí misma. ~1,3 s. | · |
| 12-lorena | Lorena | Kore | Que se casen tranquilas. | La dueña tranquila y satisfecha, media sonrisa, sin apuro. ~1,2 s. | · |
| 13-lorena | Lorena | Kore | ¡Caro! ¿Qué te trae? | La misma bienvenida de 01, cálida, pero sin "tanto tiempo": de rutina, contenta. ~1,1 s. | Que suene parecida a 01 (misma melodía). |
| 14-carolina | Carolina | Leda | Me tocaba. | La clienta, tranquila, como lo más normal del mundo, con una sonrisa. ~0,6 s. | · |
| 15-lorena | Lorena | Kore | Mirá vos. Sin casamiento. | La dueña con complicidad, media sonrisa; "mirá vos" de sorpresa fingida, pausa corta, "sin casamiento" con gracia. ~1,3 s. | · |
| 16-lorena | Lorena | Kore | Comentá AVISO y te mando cómo funciona para tu centro de estética. | La dueña a cámara, de colega a colega, cálida y clara, sin tono de aviso ni urgencia; "AVISO" un poco marcado. ~3,3 s. | Si pasa de 3,5 s, atempo 1,06. |

Burbujas SIN voz (solo pop): los rótulos, la ficha, el feed de Vale, el WhatsApp, el panel, la agenda y la línea chica.

## Portada
`portada.json`: `chica` "Desde marzo, nada." · `grande` **"¿Qué te trae?"** (la frase que toda dueña dice cuando vuelve
una clienta que hace meses no viene; 3 palabras entre signos) · `sello` **"ESTÉTICA"**. Fondo limpio (sin gancho,
burbujas, chips, rótulos ni logo) de un plano propio (VER=portada LIMPIO=1): Carolina recostada en la camilla sonriendo,
Lorena con guantes acercando la lámpara lupa prendida y la ficha de cartón en la otra mano, Vale atrás con la toalla;
los tres en la mitad de arriba. Alternativa de `grande`: "¡Se casa mi prima!" (no: 4 palabras) o "¿Y en marzo?". Ajustar
`t` y `fondo_limpio` con el render.
