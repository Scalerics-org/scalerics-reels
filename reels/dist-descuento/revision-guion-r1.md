# dist-descuento · revisión de guion y datos · ronda 1

Revisado: plan.md, guion.txt, descripcion.txt, portada.json, fuentes.md, ganchos.md, NOTAS-constructor.md, gen.mjs,
compositions/*.html, los textos de assets/tres.js, el render final (`renders/dist-descuento-final.mp4`, 52,2 s; cuadros
cada 0,5 s y recortes a 540 px) y portada.png.

## Lo que está bien (no tocar)
- **Cuadro 0:** "DISTRIBUIDORAS" grande arriba, la partida con Graciela ya hablando ("Nico, con un diez te lo cierro.")
  y Nico con el sticker en la mano. Se entiende el rubro antes de 1 s.
- **Los números cierran entre sí, en todas partes:** octubre 4.100.000 × 15 % = 615.000; noviembre (P1) lista 5.210.000 −
  410.000 = 4.800.000 vendidos, 781.500 − 410.000 − 37.800 (9 × 4.200) = 333.700; noviembre (P2) lista 4.870.000 − 70.000 =
  4.800.000, 730.500 − 70.000 = 660.500 (×1,98 = "casi el doble", y pasa los 615.000 de octubre). Graciela 48.000 − 10 % =
  43.200, margen 7.200 − 4.800 = 2.400 (5 %). Héctor 72.000 − 15 % = 61.200, margen 0 y con flete −4.200 (−70 por caja:
  "perdemos en cada caja" es cierto). **La contraoferta del 8 % sí deja margen positivo**: 15 % − 8 % = 7 % × 72.000 =
  5.040, con el flete a cargo del cliente. Panel: 9 + 4 + 1 = 14; 13,8 % y 7,0 % de margen sobre lo vendido son correctos.
  Las notificaciones de P3 (43.200 / 61.200) coinciden con los descuentos. Ninguna cifra se presenta como estadística.
- Sin día de la semana; "30 de noviembre, 19:00" es coherente (cierre de mes).
- **Solución ≥ mitad:** la parte 2 arranca en 25,22 s de 52,2 (52 %). La interfaz se entiende: slider con "Tu tope: 5 %",
  "Pedir aprobación a Rubén", "Aprobar descuento · Te queda $ 2.400", en rojo "−$ 4.200", Contraoferta 8 % → "Te queda $
  5.040" → "Aceptado · Pedido confirmado", panel por vendedor. Honesta: no promete vender más ni resultados fuera del caso.
- **DESCUENTO** en la tarjeta de cierre, en la voz (guion r7) y en la primera línea de descripcion.txt; la línea de la
  videollamada está antes de los hashtags. Cartel "Un sistema más tarde…" sin "Scalerics". Línea chica "Cada descuento,
  con tope y con tu ok · scalerics.com".
- **Callbacks:** mismos audios de Graciela y Héctor, "Por eso hay que venderle más." → "Entonces vendamos menos." con el
  mismo gesto, "Con el quince." → "Con el ocho." / "Mandá.", las dos pilas del 30 vuelven.
- **Tono:** Rubén picante contra la situación ("Quince, ni a mi madre.", "Con el ocho."); Nico queda vendedor, no tonto;
  nadie le habla mal al que mira. **¿Un dueño se lo manda a otro?** Sí: "Por eso hay que venderle más." es el chiste del
  volumen que todo dueño conoce y "Con el quince." (el descuento que se vuelve precio) es de dueño. El remate pega.
- Sin marcas reales (chat genérico, billetes genéricos, negocios inventados). Voseo correcto; Scalerics en plural en
  descripcion.txt ("Hacemos…"); Rubén en singular en el cierre como pide CLAUDE.md ("te mando"). Sin rayas largas en texto
  visible (el "−" de los números es signo menos). Ortografía de burbujas, rótulos, celulares y panel: sin errores
  encontrados ("Rotisería", "Súper Héctor", "decidís", "Mandá.", "Comentá", "cómo", "RÉCORD", "AZÚCAR").

## Defectos

1. **52,2 s de duración** · todo el reel · gravedad **MEDIA-ALTA**. CLAUDE.md: formato completo ~30 s; con diálogos
   "hasta ~120 palabras y ~45 s"; el propio plan ponía tope duro 50 s. Con lo que dice stats.md (lo que decide es el
   tiempo de visionado), cada segundo de más resta. Sugerencia (sin tocar pausas de remate): Q1 y Q2 sin repetir entera
   la partida (25,2-27,6 y 31,3-33,6): dejar el audio de Graciela/Héctor sonando sobre un plano corto (~1,2 s) y entrar
   antes al celular de Nico/Rubén; Q2c (36,7-38,6) y Q4m (42,9-43,9) más cortos; P3 a ~1,0 s. Meta ≤ 46-47 s.

2. **"$ 333.700" casi ilegible** · 10,5-13,5 s y 19-22,5 s · gravedad **MEDIA-ALTA**. Es EL número del dolor y va en
   rojo apagado sobre el navy del plinto, con relieve y blando: en el celular se lee "$ 555.700" o una mancha roja. Lo
   mismo, en menor medida, "$ 4.800.000" y "$ 660.500". Sugerencia: número más grande y plano, en crema sobre una
   chapa roja apagada (o el plinto de la ganancia en rojo apagado con número crema en P4, verde con navy en Q4), sin
   bisel suave.

3. **Portada sin el dolor a la vista** · portada.png · gravedad **MEDIA**. "¿Ganamos menos?" tapa justo la pila de
   fajos y el "$ 333.700"; arriba queda Rubén con la pila de RÉCORD y un marco verde vacío con "Octubre: $ 615.000" que,
   sin la pila baja, no dice nada (el constructor ya lo marcó como flojo). Además el sello "DISTRIBUIDORAS" queda pegado al
   borde de y 285 (≈ y 295). Sugerencia: fondo limpio encuadrado más abajo/alejado (o `foco` más alto) para que las dos
   pilas, la marca de octubre y la diferencia queden en la mitad de arriba, con Rubén mirando la pila baja; bajar el
   sello ~40 px. `grande` "¿Ganamos menos?" y `chica` "30 de noviembre." están bien según el punto 7.

4. **Continuidad del calendario en Q5** · 46,5-48,9 s · gravedad **BAJA-MEDIA**. Después de "30 de noviembre, 19:00"
   (Q4), en la llamada de Héctor el calendario de la oficina vuelve a "12". En P5 de la parte 1 Rubén está entre las
   pilas del 30. Sugerencia: calendario en 30 (o fuera de cuadro) en Q5.

5. **"Audio" o llamada: no está decidido** · P1, P2, P5, Q1, Q2, Q5 · gravedad **BAJA**. En pantalla Graciela y Héctor
   tienen el celular en la oreja/mejilla y en P5 vibra el teléfono: se lee como **llamada**, no como audio de WhatsApp. Eso
   funciona igual para el chiste y es coherente con "vibra" y con "En llamada" en el celular de Héctor. Pero el celular
   de Graciela dice "Nico · Distribuidora · Audio" (tres.js, `dibujarCelG`) y el de Héctor dice "Distribuidora Rubén"
   con la cara de Rubén también en P2, cuando le habla a Nico. Sugerencia: asumir llamada en todo: Graciela "En llamada",
   y en P2 el avatar de Nico en el celular de Héctor. (Ilegible a ese tamaño, por eso baja.)

6. **Rubén sin teléfono cuando Héctor lo llama** · 19,0-22,9 s · gravedad **BAJA**. Héctor dice "Rubén, mandame lo
   mismo" y abajo Rubén está entre las pilas sin celular en la mano ni en la oreja; solo suena la vibración. Sugerencia:
   el celular en la mano de Rubén (que vibra en el escritorio y lo levanta) para que se entienda que lo llama a él.

7. **La parte 2 vuelve a ser "Noviembre"** · chips 25,2 s y 38,5 s · gravedad **BAJA / opcional**. El cartel dice "Un
   sistema más tarde…" y después vuelven "Noviembre." y "30 de noviembre", con "Octubre" como comparación. Es la lógica
   de replay del formato (abren-hoy-completo hace lo mismo) y se entiende, pero un espectador atento puede pensar "¿no
   era más tarde?". Si se quiere evitar: sacar el chip "Noviembre." en Q1 y dejar solo "30 de noviembre, 19:00." en Q4.

8. **Botones chicos en el celular de Rubén** · 30,0-31,0 s · gravedad **BAJA**. "Contraoferta" (botón chico) y "Nico ·
   arriba de su tope" quedan por debajo de ~30 px en el 1080x1920; "Pedir aprobación a Rubén" (28,0 s) también justo.
   No traban la comprensión (el rótulo lo explica), pero conviene subirlos a ≥ 36 px.

9. **Voces "oyó:" dudosas sin escuchar** · r3 (14,2 s, "conector perdemos"), r4 (34,6 s, "quince Miami madre"), r7
   (49 s, "Comenta") · gravedad **a confirmar por el revisor de sonido**. Si "Con Héctor" o "ni a mi madre" no se
   entienden, el remate de la parte 2 se pierde; "Comentá" debe sonar con acento final. No lo pude escuchar.

10. **Comentario viejo en gen.mjs** · línea 5 · gravedad **MÍNIMA** (no visible). Dice "Un sistema de reservas más
    tarde…" y "Comentá RESERVA" (de dist-sidra). Actualizar para que no confunda a la próxima corrida.

## Veredicto
Guion y datos: aprobado en contenido (números coherentes, remate fuerte, cierre DESCUENTO correcto, solución clara y
honesta, sin marcas). Antes de entregar: **1 (duración), 2 (número del dolor legible) y 3 (portada)**; 4-8 son de
continuidad y pulido.
