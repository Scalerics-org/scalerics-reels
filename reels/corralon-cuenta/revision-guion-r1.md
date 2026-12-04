# corralon-cuenta · revisión de guion y datos · ronda 1

Revisor independiente (no lo construí). Leído: CLAUDE.md, guion.txt, plan.md, ganchos.md, fuentes.md, descripcion.txt,
portada.json, NOTAS-constructor.md, partes/lineas.tsv, partes/*.txt, partes/rec/medidas.tsv, partes/procesar.sh, gen.mjs,
compositions/*.html y los textos de assets/tres.js (cuaderno, tablet, celular, globos, rótulos). Sin render: los segundos
son los de NOTAS-constructor.md (duración 48,87 s).

## Lo que está bien (verificado)
- Cuadro 0: "CORRALONES" gigante en el recuadro verde + chip "Fin de mes, 18:00." (s00-rubro), sobre la escena ya en curso
  (Mónica con el dedo en el cuaderno, "Gustavo, ¿quién es Pepe?"). Cumple.
- Dolor concreto con plata del caso: 4 renglones del cuaderno, rótulo "Retiros que no reconoce: 4 · $ 38.360" y
  "Descontado: $ 38.360". Cuentas correctas: 40×520 = 20.800, 12×380 = 4.560, 3×2.400 = 7.200, 2×2.900 = 5.800;
  total 38.360; parte 2 sin los hierros = 33.800.
- Solución en pantalla: parte 2 + cierre = 26,8 s de 48,9 s (55 %). Interfaz recreada: lista de autorizados, retiro con
  firma y foto, aviso al titular con OK / No lo reconozco, pedido de autorización, estado de cuenta. Todo es hacible
  como sistema a medida (tablet + WhatsApp Business con botones + link de pago).
- Cierre: "Comentá CUENTA" en pantalla (s10-palabra, CUENTA en el recuadro verde), en la voz (g19, el STT oyó
  "comentá cuenta y te mando cómo funciona para tu corralón") y en la primera línea de descripcion.txt, antes de
  "Agendá una videollamada gratis en scalerics.com (link en el perfil)". Cumple.
- Cartel "Una cuenta clara más tarde…": no dice Scalerics. Línea chica final "Cuenta corriente con autorizados y aviso de
  cada retiro · scalerics.com".
- Sin marcas: no hay verdes ni logo de WhatsApp en las pantallas (navy/crema/verde de marca), bolsas "PORTLAND · 25 kg"
  sin cementera, "Materiales Gustavo" inventado. "WhatsApp" solo en descripcion.txt. Sin "bot"/"chatbot", sin rayas
  largas, sin emojis.
- fuentes.md: no hay afirmaciones de afuera; precios declarados como del corralón inventado (coherentes con
  corralon-portland); SFX nuevos con autor, sitio y CC0.
- Voseo correcto en todo lo visible ("Firmá", "figurás", "¿Autorizás…?", "Comentá"); "te mando" en boca de Gustavo
  como en el ejemplo de CLAUDE.md; descripción en plural ("Armamos").
- Ortografía de globos, cuaderno, tablet, celular y rótulos: sin errores encontrados (tildes de "Mónica", "Raúl",
  "Retiró", "autorización", "línea", "m³" bien).
- "Oyó:" de las tomas elegidas coincide con el guion, salvo lo marcado en 6 y 7.
- Portada.json: grande "¿Quién es Pepe?" (3 palabras, entre signos), chica "Fin de mes.", sello "CORRALONES", navy,
  velo 11,18,32, verde. Forma correcta.
- ¿Un dueño se lo manda a otro? Sí: la cuenta de obra donde retira "el del gorrito" con una firma que no prueba nada es
  muy de corralón, y "Eso es un resorte." / pausa / "Te lo descuento." pega. El remate del remate (Pepe existe y firma
  con el mismo resorte) funciona. Gustavo queda bien parado (regala por cuidar a la clienta) y Mónica también.

## Defectos

1. **Media · hueco de lógica en la lista de autorizados · Q1t (~26,7-27,7 s) · assets/tres.js, `dibujarAutorizados`.**
   La tablet dice "Los carga Mónica desde su celular" y en la lista está "Pepe · Peón ✓". Si Mónica cargó a Pepe ella
   misma, no tiene sentido que dos planos después diga "¡Ah! Ese es Pepe." como quien lo descubre, ni que en la parte 1
   "no tenga ningún Pepe" (el chiste depende de que los peones los contrata el capataz). Cambiar el texto a
   "Los carga Mónica o su capataz" (o "Pepe · Peón · lo sumó Raúl"), así el aviso con foto es la primera vez que ella le
   ve la cara a Pepe y su "¡Ah! Ese es Pepe." cierra.

2. **Media · "más tarde" que va para atrás en el calendario · Q1 22,09 s, Q3 33,63 s, Q4c 42,29 s · gen.mjs (chips
   s01/s02), assets/tres.js (`dibujarEstado`, fechas del aviso y del estado de cuenta).** La parte 1 es el 30/11 (fin de
   mes, el renglón nuevo de Pepe es "30/11"); el cartel dice "más tarde…" y la parte 2 arranca el "Día 12" y termina con
   "Estado de cuenta · Casa Mónica · Noviembre" con los mismos 12/11, 18/11, 22/11, 27/11. El que mira entiende "día 12
   del mes siguiente" y después ve noviembre. Pasar la parte 2 a diciembre: estado de cuenta "Casa Mónica · Diciembre",
   renglones 12/12 · 18/12 · 22/12 · 27/12 (el espejo con la parte 1 se mantiene, y encima coincide con el mes de
   publicación). Los chips "Día 12, 7:30." / "Día 18, 16:10." pueden quedar igual.

3. **Media · 40 bolsas de portland en una carretilla · P5 (12,2-16,7 s), Q1 (22,1 s), Q2m (31,1 s), Q4m (43,7 s) ·
   assets/tres.js (carretilla de Pepe).** 40 bolsas de 25 kg son una tonelada: en un corralón eso sale en camión o
   camioneta, nunca en carretilla, y el público es justamente el corralonero, que lo nota enseguida ("¿cuarenta bolsas en
   la carretilla?"). En Q2m además llega a la obra a los minutos con "la carretilla cargada" (4 bolsas en 3D). Opciones,
   sin tocar el audio "Cuarenta portland": que Pepe entre con la carretilla vacía para cargar la camioneta de la obra
   (que se vea una camioneta/volqueta en la calle por el portón en P5/Q1 y en Q2m llegue en ella, bajando bolsas con la
   carretilla), o que en Q2m llegue con la carretilla desde una camioneta estacionada. Si no da el tiempo, al menos que en
   Q2m se vea que está descargando (pila de bolsas al lado), no que trajo las 40 en la carretilla.

4. **Media · duración 48,9 s · todo el reel · gen.mjs.** CLAUDE.md pide 25-35 s y, con diálogos y personajes, "hasta ~45
   s"; el plan decía ~43. Juan ya dijo de un reel de 62 s "muy largo y no muy atrapante". Recortar ~4 s sin tocar la parte
   2 por debajo de la mitad: P3p (0,65 s de pausa: dejarla en ~0,45, la pausa antes del remate es valiosa pero no tan
   larga), la entrada de Pepe por el portón en Q1 (3,3 s: es un callback, alcanza con ~1,8 s), Q4c/Q4m (el estado de
   cuenta entra 1,0 s antes de "Pagar": bajarlo a ~0,6), y atempo 1,05-1,08 en p7 y t14 si siguen sonando naturales.

5. **Media · el número que mejora no se dice · Q4c (42,3-43,7 s) · assets/tres.js (`dibujarEstado`, `rotQ4`).** La parte 1
   deja el número que duele ("Descontado: $ 38.360") pero la parte 2 cierra con "Total $ 33.800" / "Pagado $ 33.800",
   que a primera vista es "un número más chico" y no "plata que antes se regalaba y ahora se cobra". Hacer el callback
   explícito: rótulo de Q4 "Descontado: $ 0" (verde, con el mismo formato que el rojo de P4) o "Cobrado: $ 33.800 ·
   Descontado: $ 0", en lugar de (o debajo de) "La cuenta clara, al día". Es el "número que mejora" que pide el punto 3 de
   "ANTES QUE TODO", y conecta con el remate "Te lo descuento." / "¿Algo para descontar?".

6. **Baja · "Tu peón." quizás sin el "tu" · P1g 1,85 s · assets/voice/g2.wav (toma 02-gustavo-e).** En las 6 tomas el
   STT oyó solo "peón". En g2 hay sonido de 0 a 0,135 s y "peón" de 0,20 a 0,66 s: el "tu" existe pero dura 0,13 s.
   Escucharlo; si no se entiende "tu", el chiste se debilita poco (el globo lo dice), pero conviene regenerar con
   "Es tu peón." o subir 2-3 dB los primeros 0,15 s. Que lo confirme el revisor de sonido.

7. **Baja · "¡Ah!" que el STT no oye · Q2m ~31,4 s · assets/voice/m13.wav (13-monica-c).** Las tres tomas oyen solo "Ese
   es Pepe" (la a dura 2,85 s, la c 1,69 s). El globo muestra "¡Ah!" primero (`m13a`); si la voz no lo dice, el globo y la
   voz no coinciden. Escuchar el arranque de m13; si no hay "¡Ah!", sacar `m13a` y dejar el globo "Ese es [Pepe.]".

8. **Baja · "Firmó acá." y "Firmá acá." suenan casi igual · P3 7,0 s y P6/Q1 · g4 / g10.** El STT oyó "firmó acá" y
   "firma acá"; está bien, pero el chiste de P6 ("Firmá acá." por reflejo) depende de que se oiga como orden. Los globos lo
   resuelven (sin sonido se entiende); solo verificar al escuchar que g10 tenga la "á" acentuada y no suene a "firma".

9. **Baja · textos de rechazo distintos para lo mismo · Q3c ~38,1-39,3 s y Q3b · assets/tres.js (`dibujarAutoriza`,
   `dibujarNoEsta`).** El celular dice "No autorizado · No se carga a tu cuenta" y la tablet "Rechazado · No se cargó a la
   cuenta" (el estado de cuenta, "Rechazado"). Unificar en "Rechazado" en las tres (el que mira une las pantallas por la
   palabra).

10. **Baja · descripcion.txt cita el cuaderno con otra redacción.** Dice "40 bolsas de portland · Retiró: Pepe" y el
    cuaderno dice "40 bolsas portland" (columna RETIRÓ). Da igual en la práctica; si se quiere exacto, poner "40 bolsas
    portland · Retiró: Pepe". También: "Lo descontás. Y al rato Pepe entra a buscar otras cuarenta." está bien; considerar
    "otras cuarenta bolsas" para que se entienda sin haber visto el video.

11. **Baja · Tito como el que intenta cargar a cuenta ajena · Q3 33,6-41,0 s.** Tito es un personaje recurrente de la
    serie (corralon-portland, corralon-presupuesto) y acá queda como el "del gorrito" que en la parte 1 se llevó $ 4.560 a
    cuenta de Mónica sin permiso. Está suavizado ("prueba suerte", paga sin ofenderse, "Bueno. Pago yo.") y no es el dueño
    que mira, así que no rompe el punto 4; solo tenerlo presente para no repetirlo como "el pícaro" en el próximo reel del
    corralón.

12. **Baja · pendientes de entrega (no del guion) · portada.json / ideas.md.** `portada-src/` está vacío: falta generar
    `fondo-limpio.png` (la nota del JSON dice BORRADOR) y sacar la clave `nota` antes de entregar. En `ideas.md` la reserva
    dice "el arquitecto no reconoce 40 bolsas"; al pasarlo a "Hechos" escribir lo que realmente es (Mónica, la titular de la
    obra, y "¿Quién es Pepe?") con el formato y el fondo entre corchetes.

## Resumen
Ningún defecto de gravedad alta en guion y datos: rubro en el cuadro 0, dolor con plata del caso, solución > 50 %,
"Comentá CUENTA" en los tres lugares, cartel sin Scalerics, sin marcas ni datos sin fuente. Antes de entregar conviene
arreglar las cuatro medias de lógica y oficio (1 la lista "la carga Mónica", 2 noviembre después de "más tarde", 3 la
tonelada en carretilla, 5 el número que mejora) y bajar la duración (4).
