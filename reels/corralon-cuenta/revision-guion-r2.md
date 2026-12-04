# corralon-cuenta · revisión de guion y datos · ronda 2

Revisor independiente (no lo construí). Leído: CLAUDE.md, revision-guion-r1.md, guion.txt, plan.md, fuentes.md,
descripcion.txt, portada.json, NOTAS-constructor.md, partes/lineas.tsv, textos visibles de gen.mjs, compositions/*.html y
assets/tres.js. Visto el MP4 final (renders/corralon-cuenta-final.mp4, 46,02 s): un cuadro por segundo más cuadros
sueltos (13, 14, 18,6, 19, 40,6, 40,85, 41,2, 42,4, 44,5 s) en
/tmp/claude-0/-home-user-scalerics-reels/b23d2fe2-0653-535f-91bd-f9b6b3a5574a/scratchpad/rev-cc-guion-r2/ (hoja.png = hoja de contacto).

## Comprobado en pantalla (cumple)
- Cuadro 0 (f01): "CORRALONES" gigante en el recuadro verde + chip "Fin de mes, 18:00.", Gustavo con el cuaderno y Mónica
  ya en escena, globo "Gustavo," asomando; "¿quién es Pepe?" completo al segundo 1.
- Dolor con plata del caso: cuaderno con 4 renglones (12/11, 18/11, 22/11, 27/11), rótulo "Retiros que no reconoce: 4 ·
  $ 38.360" (6 s) y "Descontado: $ 38.360" (10-19 s). Cuentas correctas (20.800 + 4.560 + 7.200 + 5.800 = 38.360;
  sin los hierros = 33.800).
- Fechas: parte 1 en noviembre ("Casa Mónica · Noviembre", renglón nuevo 30/11); parte 2 en diciembre: estado de cuenta
  "Casa Mónica · Diciembre", 12/12 · 18/12 · 22/12 · 27/12; chips "Día 12, 7:30." / "Día 18, 16:10." / "Fin de mes,
  18:00."; horas internas coherentes (retiro 7:32, aviso "HOY 7:32", pedido de Tito "HOY 16:11").
- Q4c (40,6-41,2 s): Total $ 33.800, Reconocidos 3 de 3, Pagar → "Pagado $ 33.800 ✓", rótulo verde "Descontado: $ 0 ·
  La cuenta clara, al día". El número que mejora está y hace callback al rojo de la parte 1.
- "Rechazado" unificado: celular de Mónica ("Rechazado · No se cargó a tu cuenta"), tablet ("Rechazado · No se cargó a la
  cuenta"), rótulo Q3b ("Rechazado: no se cargó a la cuenta") y estado de cuenta ("Rechazado").
- Camioneta: pickup crema sin marca estacionada en el patio del corralón detrás de Pepe en P5 (13-14 s) y en Q1 (22-24 s),
  Pepe entra con la carretilla vacía; las 40 bolsas ya no parecen ir en la carretilla. Verosímil para un corralonero.
- Lista de autorizados: "Los carga Mónica o su capataz" (Q1t ~26 s): el "¡Ah! Ese es Pepe." ya cierra.
- Cierre: "Comentá / CUENTA / y te mando cómo funciona para tu corralón" (43-46 s), línea chica "Cuenta corriente con
  autorizados y aviso de cada retiro · scalerics.com"; voz g19 con la misma frase; primera línea de descripcion.txt
  "Comentá CUENTA y te mando cómo funciona para tu corralón." antes de "Agendá una videollamada gratis en scalerics.com
  (link en el perfil)".
- Cartel "Una cuenta clara más tarde…" sin Scalerics. Sin marcas (bolsas "PORTLAND · 25 kg", chat genérico navy/crema,
  "WhatsApp" solo en la descripción). Sin "bot", sin rayas largas, sin emojis.
- Ortografía y voseo de globos, pantallas y tarjetas: sin errores ("figurás", "Firmá", "¿Autorizás…?", "Comentá",
  "Raúl", "Mónica", "m³", "corralón").
- Promesas: lista de autorizados por obra, registro con firma y foto, aviso por WhatsApp con botones, pedido de
  autorización, estado de cuenta y link de pago: todo hacible como sistema a medida. Nada de cifras de mercado.
- Dueño bien parado: Gustavo descuenta por cuidar a la clienta, en la parte 2 resuelve sin enojo; Tito paga sin drama.
  El remate ("Eso es un resorte." / pausa / "Te lo descuento.") y el remate del remate (Pepe existe y firma con el mismo
  resorte, con "Descontado" todavía en pantalla) pegan. Sí, un corralonero se lo manda a otro.

## Defectos

1. **Baja · duración 46,0 s · todo el reel.** Bajó de 48,9 a 46,0, apenas por encima del "hasta ~45 s" de CLAUDE.md para
   diálogos. No frena la entrega; si se quiere el segundo, el lugar es la entrada de Pepe en Q1 (21,3-24,4 s).

2. **Baja · voces sin confirmar al oído · 1,85 s ("Tu peón.") y ~30 s ("¡Ah!") · assets/voice/g2.wav, m13.wav.** Los globos
   muestran "Tu peón." y "¡Ah!" (f30), pero NOTAS dice que el STT no oye el "tu" ni el "¡Ah!" y que nadie lo escuchó. Si el
   revisor de sonido confirma que el "¡Ah!" no está en m13, sacar el globo `m13a` (que el globo no diga algo que la voz no
   dice). Sin sonido se entiende igual.

3. **Baja · en la obra la camioneta casi no se ve · Q2m 29,4-31,2 s · assets/tres.js.** En los cuadros 29-31 Pepe llega con
   la carretilla con una bolsa y no se distingue la camioneta en cuadro (sí en el corralón). No rompe nada (ya se vio
   cargarla en Q1); si es barato, dejar asomar la pickup detrás en Q2m.

4. **Baja · Q3c: el botón "No lo reconozco" para un pedido de autorización · ~36 s · assets/tres.js `dibujarAutoriza`.**
   A "¿Autorizás a Tito a retirar?" responde "Autorizar / No lo reconozco". Se entiende y repite la frase del aviso de
   Q2, así que vale; "No autorizo" sería más exacto. Opcional.

5. **Baja · P6i: el renglón del 30/11 no muestra fecha ni material legibles · 18,1-19,1 s.** El inserto muestra solo el
   resorte nuevo debajo de los otros (la mano tapa el resto). El chiste se entiende igual; nada que cambiar si el arte no
   lo pide.

6. **Baja · documentación desactualizada (no se ve en pantalla) · guion.txt, ideas.md.**
   guion.txt sigue con "total estimado ~43,0 s" y los tiempos viejos, y no menciona la camioneta. En ideas.md (línea 304) la
   reserva dice "el arquitecto no reconoce 40 bolsas": al pasar a "Hechos" escribir lo real (Mónica, la titular de la
   obra: "¿Quién es Pepe?"), con formato y fondo entre corchetes.

7. **Pendiente de entrega · portada · portada-src/ vacío.** portada.json ya no tiene "nota" y su forma es correcta (grande
   "¿Quién es Pepe?", chica "Fin de mes.", sello "CORRALONES", navy, velo 11,18,32, verde), pero falta generar
   `portada-src/fondo-limpio.png` y `portada.png` antes de entregar.

Ningún defecto de gravedad alta ni media en guion y datos.

## Ronda 1: resuelto o no

| # r1 | Tema | Estado |
|---|---|---|
| 1 | Lista "Los carga Mónica" contra "¡Ah! Ese es Pepe." | Resuelto ("Los carga Mónica o su capataz") |
| 2 | Parte 2 en noviembre después de "más tarde" | Resuelto (Diciembre, 12/12 · 18/12 · 22/12 · 27/12) |
| 3 | 40 bolsas en la carretilla | Resuelto (camioneta en el patio; en la obra casi no se ve, ver 3) |
| 4 | Duración 48,9 s | Mayormente resuelto (46,0 s; ver 1) |
| 5 | El número que mejora | Resuelto ("Descontado: $ 0" verde + "Pagado $ 33.800 ✓") |
| 6 | "Tu peón." sin el "tu" | Sin confirmar al oído (globo correcto; ver 2) |
| 7 | "¡Ah!" que el STT no oye | Sin confirmar al oído (el globo sigue; ver 2) |
| 8 | "Firmá acá." contra "Firmó acá." | Parcial: g10 retomada (toma j); globos correctos; falta oírla |
| 9 | "Rechazado" unificado | Resuelto (en las cuatro pantallas/rótulos) |
| 10 | descripcion.txt con el texto del cuaderno | Resuelto ("40 bolsas portland · Retiró: Pepe", "otras cuarenta bolsas") |
| 11 | Tito como el que prueba suerte | Sin cambios (era nota, no defecto); sigue suavizado |
| 12 | Portada y reserva en ideas.md | Parcial: "nota" sacada; falta fondo limpio, portada.png y corregir la línea de ideas.md |
