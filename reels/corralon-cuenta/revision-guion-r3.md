# corralon-cuenta · revisión de guion y datos · ronda 3

Revisor independiente (no lo construí). Leído: CLAUDE.md, NOTAS-constructor.md (corrección ronda 2), revision-guion-r1/r2.md,
guion.txt, descripcion.txt, portada.json, fuentes.md, ideas.md (reserva), textos de assets/tres.js (pizarrón, cuaderno).
Visto el MP4 final (renders/corralon-cuenta-final.mp4, 45,78 s, render 04-12 21:44): hoja de 1 cuadro/s, cuadros a 2 fps,
cuadros a 720 px en 0 / 5,9 / 9,3 / 18,9 / 26,3 / 27,5 / 28,4 / 36,6 / 41,0 / 44,5 s y tiras del cartel (19,3-21,5), Q2m
(29,6-32) y Q3c (36,2-37,4), en
/tmp/claude-0/-home-user-scalerics-reels/e9d2f830-263c-5d57-a3d4-840dc00d4528/scratchpad/guion-corralon-cuenta-r3/.
STT (Google, sin contexto, 3 alternativas) sobre g2, m13, g10, g19, m5, y envolvente de energía de g2 y m13.

## Comprobado (cumple)
- Cuadro 0: "CORRALONES" gigante en recuadro verde + chip "Fin de mes, 18:00." sobre Gustavo, el cuaderno y Mónica ya en escena.
- Dolor con plata del caso: cuaderno "Casa Mónica · Noviembre" con 12/11, 18/11, 22/11, 27/11, total 38.360; rótulo
  "Retiros que no reconoce: 4 · $ 38.360"; "Descontado: $ 38.360" sigue en el inserto de la firma de Pepe (18,9 s).
  Cuentas: 40×520 = 20.800, 12×380 = 4.560, 3×2.400 = 7.200, 2×2.900 = 5.800, suma 38.360; diciembre sin los hierros
  rechazados = 33.800. El pizarrón (520 portland, 380 hierro, 2.400 arena) coincide con el cuaderno.
- Coherencia del caso: "el del gorrito"/"ídem" de noviembre es Tito (gorro) que en diciembre vuelve por los mismos 12
  hierros y es rechazado; "el de la camioneta" cierra con Pepe y la pickup. Fechas y horas: Día 12 7:30 → retiro 7:32 →
  aviso HOY 7:32; Día 18 16:10 → pedido HOY 16:11; estado de cuenta Diciembre. Todo cierra.
- Solución en pantalla: parte 2 + cierre 21,45-45,78 s = 24,3 s (53 %): lista de autorizados, retiro con firma y foto,
  aviso con OK / No lo reconozco → Confirmado ✓, pedido de autorización → Rechazado, estado de cuenta con
  Reconocidos 3 de 3, Pagado ✓ y "Descontado: $ 0 · La cuenta clara, al día" (el número que mejora, callback al rojo).
- Cierre: tarjeta "Comentá / CUENTA / y te mando cómo funciona para tu corralón" + "Cuenta corriente con autorizados y
  aviso de cada retiro · scalerics.com"; voz g19 (STT: "Comenta cuenta y te mando cómo funciona para tu corralón");
  1.ª línea de descripcion.txt idéntica; "Agendá una videollamada gratis en scalerics.com (link en el perfil)" antes de
  6 hashtags. Callback: Mónica "Nada. Ya conozco a Pepe." + el cuaderno cerrado en el estante.
- Cartel "Una cuenta clara más tarde…" sin "Scalerics". Sin marcas, logos ni colores de marcas (chat navy/crema,
  bolsas "PORTLAND · 25 kg"). Sin "bot"/"chatbot", rayas largas ni emojis. Voseo ("Firmá", "figurás", "¿Autorizás…?",
  "Comentá", "Lo descontás"), descripción en plural ("Armamos").
- Ortografía de todo lo visto (globos, cuaderno, tablet, celulares, rótulos, cartel, tarjeta): sin errores ("ídem",
  "m³", "Raúl", "Mónica", "Peón", "en línea", "corralón").
- Voces dudosas de r1/r2: g2 "Tu peón." tiene una sílaba corta (0,03-0,12 s) separada antes de "peón": el "tu" está,
  aunque el STT no lo transcriba. m13: el STT da "Ah Ese es Pepe" / "a ese es Pepe" entre las alternativas: el "¡Ah!"
  está. g10 "firma acá" y m5 "eso es un resorte" OK.
- Promesas realizables (lista por obra, firma y foto en tablet, aviso por WhatsApp con botones, pedido de autorización,
  estado de cuenta y pago): sistema a medida. fuentes.md sin datos de afuera; SFX nuevos con autor, sitio y CC0.
- ¿Un dueño se lo manda a otro? Sí. "Eso es un resorte." / pausa / "Te lo descuento." y el remate del remate (Pepe
  existe y firma con el mismo resorte con "Descontado" en pantalla) pegan; Gustavo y Mónica quedan bien parados.
- portada.json: grande "¿Quién es Pepe?" (3 palabras, entre signos), chica "Fin de mes.", sello "CORRALONES", navy,
  velo 11,18,32, verde, misma forma que anotamelo. Cumple el punto 7.

## Defectos

Ninguno de gravedad ALTA ni MEDIA en guion y datos.

1. **Pendiente de entrega (no es del video) · portada · `portada-src/` no existe y no hay `portada.png`.** portada.json
   apunta a `portada-src/fondo-limpio.png`. Cambiar: generar el fondo limpio (receta en NOTAS: LIMPIO=1 VER=portada,
   P1 con Gustavo, el cuaderno y Mónica; cuadro sin chip ni globos) y correr `node herramientas/portada.mjs corralon-cuenta`
   antes de entregar; mirar que Pepe no sea necesario para entender "¿Quién es Pepe?" (no lo es: Mónica con el dedo en
   el cuaderno alcanza).
2. **Baja · ideas.md línea 304 · la reserva dice "el arquitecto no reconoce 40 bolsas".** Cambiar: al pasar a "Hechos",
   escribir lo real (Mónica, titular de la obra, "Gustavo, ¿quién es Pepe?"; Comentá CUENTA; 45,8 s; portada "Fin de
   mes. / ¿Quién es Pepe?" sello CORRALONES) con formato y fondo entre corchetes.
3. **Baja · duración 45,78 s** (apenas sobre "hasta ~45 s" con diálogos). No frena la entrega.
4. **Baja · Q3c ~36,3-37 s · "No lo reconozco" como respuesta a "¿Autorizás a Tito a retirar?".** Se entiende y repite el
   botón de Q2; "No autorizo" sería más exacto. Opcional.
5. **Baja · Q1 ~21,5-22,5 s · el chip "Día 12, 7:30." entra ~1 s después del corte** (los primeros cuadros de la parte 2
   no dicen que es otro día). Opcional: que el chip entre con el plano.

## Rondas anteriores: resuelto o no

| Tema (r1/r2) | Estado |
|---|---|
| Lista "Los carga Mónica o su capataz" vs "¡Ah! Ese es Pepe." | Resuelto |
| Parte 2 en diciembre | Resuelto |
| 40 bolsas / camioneta | Resuelto (en la obra se ve la carretilla cargada; aceptable) |
| Número que mejora | Resuelto ("Descontado: $ 0", "Pagado ✓") |
| "Tu peón." sin el "tu" | Resuelto (sílaba presente en la envolvente) |
| "¡Ah!" sin confirmar | Resuelto (aparece en alternativas del STT) |
| "Firmá acá." (g10) | Resuelto (STT "firma acá") |
| "Rechazado" unificado | Resuelto |
| guion.txt desactualizado | Resuelto (45,77 s y tramos reales) |
| Duración | 45,78 s (baja, ver 3) |
| Q3c "No lo reconozco" | Sin cambios (baja, opcional) |
| Portada y línea de ideas.md | Pendiente (ver 1 y 2) |
