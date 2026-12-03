# tienda-paysandu · revisión de guion y datos · ronda 2 (03-12)

Sobre `renders/tienda-paysandu-final.mp4` (45,80 s). Cuadros cada 0,25 s en `renders/qa-guion-r2/q/` (fN = (N-1)/4 s),
hojas `renders/qa-guion-r2/hoja0-7.png` (6 s cada una), cuadros a tamaño real en `full/` y tiras en `c/`. No se escuchó
el audio (las dos tomas dudosas de r1 quedan para sonido).

## Veredicto
**Pasa en guion y datos: ningún defecto ALTO.** El chiste sigue entendiéndose sin sonido después de los recortes:
etiqueta "Ciudad: PAYSANDÚ" quieta → reloj 8:00→13:00 → "Entregado jueves 16:40" → "Tocaron. En Paysandú." → mapa con
"más de 370 km" y "Reenvío: $ 390" → "Esa llevala vos. Caminando." Sacar las transferencias no dejó agujeros en la
historia (solo un rótulo huérfano, punto 3). 1 MEDIO, 7 BAJOS.

## Puntos de r1, uno por uno
1. MEDIA etiqueta 0,2 s → **arreglado**: "Ciudad: PAYSANDÚ" entera de ~2,75 a 4,0 s (1,25 s), f0012-f0016.
2. MEDIA "Reenvío/370 km" cortos → **arreglado**: "más de 370 km" 14,25-16,25 (2,0 s), "Reenvío: $ 390" 15,0-16,25 (1,25 s), hoja2.
3. MEDIA 49 s → **arreglado**: 45,8 s; solución (parte 2 + cierre) 22,91 s = 50,0 % (justo en el límite, sin margen).
4. MEDIA transferencias repetidas de inmobiliaria-alquileres → **arreglado**: no aparecen en ningún cuadro.
5. MEDIA voces g3/pa5 → **sin verificar por mí** (no escuché). Las notas dicen que el STT de pa5 sigue oyendo "se va la voz": que lo cierre sonido.
6. BAJA "Entregado" sin ciudad → **a medias, ver MEDIA 1 abajo**.
7. BAJA pausa 0,43 s → arreglado según notas (pausa 0,6, "Tocaron." 11,05); en cuadros, Paola sola y callada ~10,5-11,0.
8. BAJA "recibidas hoy" → desaparece con las transferencias.
9. BAJA "Compra hecha" / tilde del mapa → arreglado (full/t34.5, pago.png: dentro del celular).
10. BAJA portada → sigue `grande` "¿A Paysandú?" (decisión del coordinador); la composición nueva está bien (ver abajo).
11-12. BAJA repetición de tema/cartel → sin cambio, asumido.
13. BAJA link de Wikipedia → arreglado (es.wikipedia.org).
14. BAJA textos viejos → cabecera de gen.mjs líneas 1-12 al día; **quedan** ideas.md, gen.mjs:129 y guion.txt (BAJA 4-6).

## Lo que está bien (pasada completa)
- Cuadro 0 (f0001): "TIENDAS ONLINE" gigante en recuadro verde + "Lunes de diciembre, 8:00." + Paola y Mica en la mesa de
  regalos + chat "Graciela · mensaje / Paysandú 1234" + burbuja "Graciela. Paysandú 1234." Escena en curso, rubro < 2 s.
- Datos contra fuentes.md: calle Paysandú (Centro), calle Colonia (Centro), Paysandú ciudad, "más de 370 km" (375/386 por
  ruta): todo con fuente. 38, $ 1.490, $ 2.290 (Lucía), $ 390, #388, #401 son del caso.
- Coherencia entre planos: 8:00 (chip y reloj) → 13:00 (reloj y rótulo "38 direcciones / a mano, hasta las 13:00");
  "Jueves, 17:00." con "Entregado · Jueves 16:40"; "Otro lunes, 8:00." → "Lunes, 9:10." con Para despachar 38→35→18→3→0
  y Despachados 0→38 ✓; Pagos 38 = 38 direcciones; $ 1.490 en compra, "Pagado ✓ $ 1.490 + envío", tablet y etiqueta;
  dirección "Paysandú 1234, Montevideo" en compra, etiqueta impresa y aviso; Colonia 1450 a mano (P5) y impresa (Q5).
- Solución mostrando qué se compra: campos Departamento/Localidad/Calle/Número con mapa "Centro, Montevideo ✓", Pagado,
  panel de pedidos, etiqueta impresa "Graciela · Paysandú 1234 · Montevideo, Montevideo · Pagado", aviso "Tu pedido llega
  hoy" con seguimiento, rótulos "La dirección en campos, con el mapa" / "La etiqueta sale sola, bien escrita" / "Y le llega
  el aviso con el seguimiento".
- Callbacks: mismo audio de Graciela → aviso + "¡El timbre! ¡El de casa!" + lámpara prendida; "¿Y Colonia 1450?" →
  "Montevideo. Sale con el resto." → "Y yo que me puse championes." Cierre no random.
- "Comentá ENVÍOS": en pantalla (42,9-45,8, recuadro verde), en la voz (guion, pa final) y primera línea de
  descripcion.txt; línea de videollamada y 6 hashtags. Línea chica "Tu tienda online, con los envíos solos · scalerics.com" (tilde ok, c445.png).
- Cartel "Una tienda / online / más tarde…" (20,6-22,9): sin "Scalerics".
- Sin marcas reales (chat, pago, seguimiento, mapa genéricos). Voseo ("llevala vos", "Comentá", "te mando"); plural en
  descripcion.txt. Nadie mal parado (Mica duda en "COLONIA?", Graciela no se equivoca, ninguna empresa culpada).
- Ortografía de burbujas, rótulos e interfaz revisada en cuadro: correcta salvo lo anotado ("Entregado", "Despachados",
  "Envío a domicilio", "Lámpara luna", "¡Paola! ¡Es la calle!", "championes", "Sale con el resto.").
- Portada (portada-chica.png): Mica muestra la etiqueta "Ciudad: PAYSANDÚ" a cámara, Paola entera, reloj 8:00; "LUNES,
  8:00." / "¿A PAYSANDÚ?" debajo de las caras; sello TIENDAS ONLINE verde; navy. Sin texto del video asomando.

## Defectos
1. **MEDIA** · 7,2-8,5 s · `renders/qa-guion-r2/c/seg-ent.png` (full/t7.6.png, c/seg-tira.png): la tarjeta "Entregado"
   dice "Jueves 16:40 · Paysan" y la palabra queda cortada por el borde de la tarjeta en todo el plano. Es justo el dato que
   se sumó para que el remate se cobre (punto 6 de r1) y se lee "Paysa…". Achicar la letra o pasar "Paysandú" a su propia
   línea ("Jueves 16:40" / "Paysandú").
2. **BAJA** · 23,5-26,3 s · `c/pago-tira.png`: "Pagar con tarjeta o débito" nunca se lee antes del pago (lo tapa la burbuja
   de Graciela) y asoma recién en 26,25, debajo del "Pagado" que se va. Se entiende por el "Pagado ✓ $ 1.490 + envío", pero
   el orden queda al revés; subir el botón sobre la burbuja o mostrarlo 0,4 s antes del Pagado.
3. **BAJA** · 26,4-27,8 s · full/t26.8.png: el rótulo "Cada pedido entra pago y con nombre" responde a un problema que ya
   no está en la parte 1 (las transferencias sin nombre se sacaron). No confunde, pero "con nombre" quedó huérfano;
   "Cada pedido entra pago, con la dirección" conectaría con el chiste.
4. **BAJA** · `ideas.md` línea 298 (En curso): sigue "38 ventas por Instagram" y "departamento, ciudad y calle"; el reel dice
   mensajes de redes y "departamento, localidad, calle y número". Ajustar al pasar a Hechos.
5. **BAJA** · `gen.mjs:129`: comentario "chip 'Lunes, 10:00.'" (es "Lunes de diciembre, 8:00.").
6. **BAJA** · `guion.txt`: tiempos internos viejos (P5 "17,4-20,2", cartel "20,2-22,4", Q1 "22,4", Q3 "30,6-33,8",
   Q4 "33,8-38,6", Q5 "38,6-42,6", cierre "42,6-45,6"; reales en NOTAS: P5 16,23, cartel 20,59-22,89, Q1 22,89, Q3 27,84,
   Q4 30,99, Q5 36,62, QC 42,83) y la línea chica "paga, etiqueta y aviso solos" (en pantalla: "Tu tienda online, con los
   envíos solos"). También "se termina de escribir en 2,68" (en el MP4 ~2,75).
7. **BAJA** · 16,65-20,5 s (hoja2/hoja3): la etiqueta a mano dice "COLONIA?" sin "¿". Pasa como letra apurada de Mica, pero
   la burbuja de arriba sí lo lleva; si se toca la textura, "¿COLONIA?".
8. **BAJA** · portada: "¿A Paysandú?" sigue sin decirse en el reel (CLAUDE.md pide la frase que se escucha); asumido por el
   coordinador.
