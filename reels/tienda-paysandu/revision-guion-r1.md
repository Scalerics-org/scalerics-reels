# tienda-paysandu · revisión de guion y datos · ronda 1 (03-12)

Revisado sobre `renders/tienda-paysandu-final.mp4` (49,0 s), con `plan.md`, `guion.txt`, `ganchos.md`, `fuentes.md`,
`descripcion.txt`, `portada.json`/`portada.png`, `NOTAS-constructor.md`, `partes/voces.md`, `partes/tmp/medir.log`,
`assets/tres.js` (globos y rótulos 765-797, pantallas 536-640), `assets/tiempos3d.js` y la sección "Hechos" de `ideas.md`.
Cuadros cada 0,25 s en `renders/qa-guion-r1/q/` (f0001 = 0,00 s; fN = (N-1)/4 s), hojas `renders/qa-guion-r1/hoja01-09.png`
y tiras a 30 fps en `renders/qa-guion-r1/c1/`. Se repasó el STT de las voces finales (`assets/voice/*.wav`) con
`tiempos.mjs`; no se escuchó el audio.

## Veredicto
**Pasa en guion y datos: ningún defecto ALTO.** El chiste es local, se entiende sin sonido gracias al mapa, y el remate
("Tocaron. En Paysandú.") pega. Una dueña de tienda que vende por redes en Montevideo se lo manda a otra ("nos pasó con
Rivera"): sí. Cinco MEDIOS (dos de tiempo de lectura de lo que planta y cobra el chiste, uno de largo, uno de repetición
con el reel de ayer, uno de voz sin confirmar).

## Lo que está bien (verificado)
- Cuadro 0 (f0001): "TIENDAS ONLINE" gigante en el recuadro verde + chip "Lunes de diciembre, 8:00." + Paola y Mica en
  la mesa tapada de regalos + burbuja "Graciela. Paysandú 1234." y el chat "Paysandú 1234". Escena en curso, rubro antes de 2 s.
- Datos contra `fuentes.md`: calle Paysandú en Montevideo (Centro, numeración por el 1100 → "1234" plausible), calle
  Colonia en el Centro (1104-2000 → "1450" plausible), Paysandú ciudad y capital, distancia ~375/386 km por ruta →
  "más de 370 km" (16,0 s) correcto. "Reenvío $ 390", 38, $ 1.490, #388, #401 son del caso. Nada más del mundo real.
- Dolor con su plata: 38 direcciones a mano + 38 comprobantes sin nombre (5,8 s), reloj 8:00 → 13:00 (5,75-6,5 s),
  reenvío $ 390 y más de 370 km (16,0-16,7 s).
- Solución ≥ mitad: parte 2 + cierre 23,43-48,97 = 25,5 s (52 %). Se ve qué se compra: campos Departamento/Localidad/
  Calle/Número con mapa (24,0-26,0), "Pagar con tarjeta o débito" → "Pagado ✓ $ 1.490 + envío" (26,25), panel "Pagos 38 ·
  Para despachar 38 → 0 · Despachados 0 → 38 ✓" (29,25-33,5), etiqueta impresa "Paysandú 1234 · Montevideo,
  Montevideo · Pagado" (31,5-32,4), aviso "Tu pedido llega hoy" (35,5-36,0).
- Callbacks uno a uno: "¿Y esta transferencia de quién es?" → "De Graciela. Entró paga."; el audio de la nieta → aviso +
  "¡El timbre! ¡El de casa!"; "¿Y Colonia 1450?" → "Montevideo. Sale con el resto." / "Y yo que me puse championes."
  Graciela misma: "Departamento: Montevideo. Que quede clarito." El cierre no es random.
- "Comentá ENVÍOS": en pantalla (45,75-49,0, ENVÍOS en recuadro verde), en la voz (17-paola-a, oyó "Comenta envíos y te
  mando cómo funciona para tu tienda") y en la línea 1 de `descripcion.txt`; línea de videollamada en la 5; 6 hashtags.
- Cartel "Una tienda / online / más tarde…" (21,0-23,0): no dice Scalerics.
- Sin marcas: chat, transferencias, seguimiento, tienda y mapa genéricos; ningún correo, Mercado Pago ni red social
  nombrados o dibujados; colores de la paleta de marca.
- Ortografía de todas las burbujas, rótulos y pantallas revisada en cuadro: correcta ("llevala" sin tilde, "championes",
  "Entró paga.", "¡Paola! ¡Es la calle!", "Envío a domicilio", "Despachados"). Sin rayas largas ni emojis, sin "bot".
- Voseo: "Comentá", "llevala vos", "te mando". Scalerics en plural en `descripcion.txt` ("La armamos nosotros").
- Nadie queda mal parado: el chat decía "Paysandú 1234" y nada más; Mica escribió lo que leyó y en Colonia ya duda
  ("COLONIA?"); Paola seca y canchera; Graciela no se equivoca. Ninguna empresa de envíos culpada.
- Portada: `grande` "¿A Paysandú?" (2 palabras, entre signos), `chica` "Lunes, 8:00.", `sello` TIENDAS ONLINE, navy y
  verde, personajes en la mitad de arriba desde fondo limpio.
- No repite remates de `tienda-tenes-stock` (stock), `hacen-envios` (Rubén cruzando la calle), `lunes-de-envios`
  (planilla y buzo cruzado) ni `pizzeria-pedidos` ("¿Calle qué?"); ver 4 y 11 para lo que sí se parece.

## Defectos
1. **MEDIA** · 2,93-3,13 s · `renders/qa-guion-r1/c1/etiqueta-p1.png` (f0013 = 3,0 s): "Ciudad: PAYSANDÚ" está entera
   0,2 s; el inserto entero dura 0,93 s (2,23-3,15) y la letra se escribe hasta 2,93. Es lo que planta el chiste para el
   que mira sin sonido (el plan pedía ≥ 1,3 s) y el plano del carro (P3), que la volvía a mostrar, se sacó. Que la
   palabra quede entera ≥ 1 s: escribir más rápido o estirar el inserto hasta ~3,9.
2. **MEDIA** · 16,23-16,73 s · `renders/qa-guion-r1/c1/reenvio.png`: "Reenvío: $ 390" dura 0,5 s y "más de 370 km" ~1,0 s
   (15,7-16,73). Es la plata del dolor; no se llega a leer. Llevar cada uno a ≥ 1,2 s (CLAUDE.md, plan: "cada rótulo ≥ 1,2 s").
3. **MEDIA** · duración total 49,0 s: pasa el tope de "~45 s" con diálogos de CLAUDE.md y el "~30 s" del formato
   completo de 8d. La parte 1 dura 21,0 s (el plan pedía ≤ 20,5). Si se estiran 1 y 2, que salga de otro lado (p. ej.
   Q4 34,0-35,4 con el audio repetido entero, o el reloj).
4. **MEDIA** · 3,8-5,0 s y 27,0-29,0 s (f0017, f0109): las tres "Transferencia recibida $ 1.490 · Sin nombre" iguales
   y "¿de quién es?" son el mismo dispositivo que `inmobiliaria-alquileres` (02-12, ayer: tres "Transferencia recibida
   $ 30.000" sin nombre, "¿Y cuál es la de ella?"), y además acá vuelve como callback de la parte 2 ("Entró paga."),
   igual que allá ("entra con la referencia"). `ganchos.md` lo da por "línea de paso", pero en el feed van seguidos.
   Cambiar la pantalla de P2 (p. ej. capturas con nombres que no coinciden con el chat) o dejarlo solo en la parte 1.
5. **MEDIA** · voces sin escuchar: g3 "¡Paola! ¡Es la calle!" (14,6 s) el STT oye "Paola en la calle" (la medición de
   `partes/tmp/medir.log`, "lacalle Pou", es de antes de rehacer la toma); pa5 (18,93 s) oye "Esa sí va la voz
   caminando". Son el grito del remate y el remate del remate: que el revisor de sonido los escuche ("¡Es" y "llevala").
6. **BAJA** · 8,6-11,9 s (f0036): el seguimiento dice "Entregado ✓ Jueves 16:40" sin ciudad, y Paola contesta "Tocaron.
   En Paysandú." como si lo supiera. Se entiende como deducción, pero un "Entregado · Paysandú" en la tarjeta 3 (que
   asome en 11,9, antes del primer plano) haría que el remate se cobre con la cara y no con un salto.
7. **BAJA** · 11,84-12,27 s: la pausa antes del remate es 0,43 s (plan: ~0,6).
8. **BAJA** · 3,8-5,0 s: las transferencias son "recibidas hoy" a las 9:12-9:15 cuando el chip dice 8:00 y las ventas
   son del finde. Sacar "hoy" o poner sábado/domingo.
9. **BAJA** · 35,5-36,0 s · `renders/qa-guion-r1/c1/aviso.png`: el globo "Compra hecha" toca el borde derecho de la
   pantalla del celular. 25,8-26,2 s · `c1/pin.png`: la tilde de "Centro, Montevideo ✓" se sale de la tarjeta del mapa
   y queda cortada en el borde. (Para el director de arte.)
10. **BAJA** · portada: "¿A Paysandú?" no se dice en el reel (CLAUDE.md: `grande` = la frase que el dueño escucha o se
    dice); "¿Tocaron?" o "En Paysandú." saldrían del guion. Además "LUNES, 8:00." roza el mentón de Mica y Paola queda
    cortada a la mitad por el borde derecho.
11. **BAJA** · tercer reel de "la dirección mal anotada" (`lunes-de-envios` 03-11: lunes 8:00, ventas del finde,
    etiquetas a mano, paquete equivocado; `pizzeria-pedidos` 25-11). El mecanismo y el remate son otros; solo anotarlo.
12. **BAJA** · el cartel y la toma de Rasalgethi son exactamente los de `tienda-tenes-stock` (mismos personajes, mismo
    rubro, 18-11). Asumido en el plan; no bloquea.
13. **BAJA** · `fuentes.md`: el link de Wikipedia es `en.wikipedia.com` (es `.org`).
14. **BAJA** · `ideas.md` (En curso) dice "38 ventas por Instagram" y "departamento, ciudad y calle"; el reel dice
    "mensajes de redes" y "departamento, localidad, calle y número". Al pasar a "Hechos", ajustar. También la cabecera de
    `gen.mjs` (líneas 4-5: "IMPORTADORAS", "Lunes, 10:00.", "Comentá STOCK") y la línea chica del guion ("paga,
    etiqueta y aviso solos"; en pantalla quedó "Tu tienda online, con los envíos solos").
