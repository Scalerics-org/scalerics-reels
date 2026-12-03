# dist-armado · revisión de guion y datos · ronda 1

Revisor independiente (no lo construyó). Fuentes: guion.txt, plan.md, ganchos.md, fuentes.md, descripcion.txt,
portada.json + portada.png, NOTAS-constructor.md, partes/*, gen.mjs (capa plana), assets/tres.js (globos, rótulos, tablet,
celulares, monitor, remitos, cartones), assets/tiempos3d.js (beats), ideas.md (Hechos). Audio: cada `assets/voice/*.wav`
y `assets/audio/mezcla.wav` pasados por Google STT (es-UY / es-AR, 3-4 alternativas, sin pistas y con pistas). No se
revisó el MP4 final (no existe todavía en `renders/`). Tiempos = segundos del video (tiempos3d.js).

## Lo que está bien (no tocar)
- Cuadro 0: "DISTRIBUIDORAS" entero desde t 0 (s00-rubro sin animación de entrada) + chip "Martes, 7:40." sobre el muelle en
  movimiento. Rubro, escena del dolor en curso y el "¿está todo?" arrancan a 0,14 s.
- Afirmaciones del mundo real: solo dos (escaneo de verificación al armar y nota de crédito), las dos con fuentes en
  fuentes.md; ninguna cifra ni marca real. Nada de "bot/chatbot", ni "Scalerics" en el cartel, ni rayas largas en textos
  visibles, ni muletillas prohibidas. Voseo correcto en pantalla ("Buscá en B-2", "¿Me hacés descuento?", "Comentá").
- Números del caso coherentes: Pedido 2318 = Graciela = arroz 10 × 1 kg × 10 = B-2 en remito, cartón, tablet (Q1),
  etiqueta de pallet y celular de Graciela; 2319 = Héctor = aceite 12 × 900 ml = B-3; "Entregado 10:52" antes de la
  llamada de las 11:20; hoy 22/22 y "2 atrapados" = la caja de aceite de Q1 + la que faltaba en Q2; mes 486 pedidos
  (≈ 22 × 22 días hábiles) · 23 atrapados · 0 devoluciones · fletes $ 0 (callback del $ 4.200).
- Solución: de 24,17 a 49,23 = 25,1 s (51 %) y se entiende qué se compra (tablet con pasillo/estante, lector que pita
  rojo/verde, candado de "Cargar al camión", remito al cliente, panel del dueño). Línea chica final concreta.
- Callbacks de verdad, con el mismo audio y encuadre: "¿está todo?/¡Todo, jefe!" (Q3), "me llegó todo" → "Todo arroz."
  (Q4), "¿Descuento de qué?" → "De haberlo pedido." / "No." (Q5); "El de al lado." responde al estante vecino de P2.
- Remates: "Cambiado. Pero todo." (11,34-13,20) pega y deja a Darío honesto; "De no haberlo pedido." (19,23) es el mejor
  chiste del reel (lógica de cliente viejo, de dueño, con plata). "No." seco de Rubén cierra bien. Sin sonido se sigue: burbujas
  en dos tiempos, rótulo del pasillo, rótulo de cruces y rótulo de plata.
- Cierre: "Comentá / ARMADO / y te mando cómo funciona / para tu distribuidora" en pantalla (46,11), en voz (r6, STT:
  "Comenta armado y te mando cómo funciona para tu distribuidora": el "amado" ya no aparece) y como primera línea de
  descripcion.txt; la línea de videollamada está antes de los hashtags.
- Audio general (STT de la mezcla): todas las líneas se oyen en orden y en su lugar ("todo aceite" 7,1, "cambiado pero
  todo" 10,5-12,5, "de no haberlo pedido" 19,3, "un sistema de armado más tarde", "el de al lado" 25,4, "todo arroz" 36,3,
  "de haberlo pedido" 42,2, "No" 42,8).

## Defectos

| # | seg | grav. | defecto | propuesta |
|---|---|---|---|---|
| 1 | portada | **alta** | En `portada.png` la tilde de "ESTÁ" se mete entre el "7" y el ":40." de "MARTES, 7:40." (texto encimado). | Más aire entre `chica` y `grande` en portada.mjs/portada.json, o `grande` en dos líneas con menos tamaño. |
| 2 | portada | media | Punto 7 de "ANTES QUE TODO": personajes **o la escena del dolor** llenando la mitad de arriba. Hoy es solo la cabeza de Rubén (y 650-1150) sobre una pared gris con niebla; la mitad de arriba (0-650) es pared y baranda vacías, y no se ve nada del dolor (ni Darío, ni las cajas, ni el camión). Además la fórmula es casi la de `dist-camion` ("Martes, 9:40." / "¿Por dónde viene?", también Rubén arriba). | Otro `fondo_limpio`: P3b, Graciela con la botella de aceite en alto frente a la caja abierta (alternativa del plan) con `grande` "¿Todo aceite?"/"Todo aceite.", o P1 con Darío, la zorra y los pallets GRACIELA/HÉCTOR + Rubén arriba. Si se queda Rubén: cuadro más bajo para que la cara quede en y 300-900. |
| 3 | 33,21 | media | r4 "Ya lo vi." no lo entiende el STT en ninguna configuración ("sarubbi", "salud y", "yarubi", "Rubí"; con pista "ya lo vi" solo llega a 0,36 de confianza). Puede ser el sheísmo ("sha lo vi") con la "l" floja, pero hay riesgo de que suene "Ya, Rubí". La burbuja lo salva sin sonido; con sonido es la línea de Rubén del callback. | Escucharla. Si se oye turbia, regenerar con tono "despacio, tres palabras separadas, seco" o reemplazar por "Ya sé." / "Lo vi." (más corta y también rompe el eco con "Ya sale" de `parrilla-comanda`, ver #8). |
| 4 | 14,70 | media | h1 "Rubén, el arroz me lo quedo.": el STT oye primero "me lo **quedó**" (pasado, otra cosa) en la toma y en la mezcla; "quedo" es la 2.ª alternativa. Si el acento cae en la última, la frase dice otra cosa y el chiste se cae. | Escuchar; si suena "quedó", regenerar (y aprovechar para acortarla, ver duración). |
| 5 | 38,26 | media | h4 "¿Me hacés descuento?": las 4 alternativas del STT (es-UY y es-AR, con pista "me hacés descuento") dicen "me **hace** descuento" / "le hace". Puede que Sadaltager haya dicho "¿me hace…?" (usted), que rompe el voseo y no coincide con la burbuja "¿Me hacés {descuento?}". | Escuchar; si falta la "s", regenerar. Ver también el recorte de esta línea en duración. |
| 6 | 20,43 | media-baja | Rótulo "Nota de crédito a Héctor: 10 %": el arroz no se le había facturado a Héctor (él pidió aceite), así que el 10 % que pide por quedarse el arroz es un descuento sobre una venta nueva, no una nota de crédito sobre lo facturado. fuentes.md justifica la NC "por un descuento posterior a la factura", que no es este caso. Un contador o un dueño lo nota. | "Descuento a Héctor: 10 %" (más claro y sin tecnicismo dudoso), o "Arroz a Héctor: −10 %". |
| 7 | todo el reel | media | 8d pide Rubén **protagonista y más picante** ("dice en voz alta lo que todos piensan"). Acá Rubén es el que pregunta: sus líneas son "Darío, ¿está todo?", "Darío. ¿Estaba todo?", "¿Descuento de qué?", "Ya lo vi.", "No." y el CTA. Los chistes son de Darío, Graciela y Héctor. El "No." seco funciona, pero no hay una línea filosa suya. | Opcional, sin sumar tiempo: cambiar "Ya lo vi." por algo con filo que también resuelva #3 (p. ej. "Ya sé. Me avisó la tablet." si entra; o dejar "No." y darle a Rubén en P5, sobre el alivio, una mirada/burbuja muda). No es bloqueante. |
| 8 | todo el reel | media | Repetición en la **misma noche (03-12)**: `parrilla-comanda` usa la misma mecánica de la frase que vuelve y cambia de sentido ("Ya sale." → "Ya salimos nosotros." → "Ya salió.") y el mismo cartel "Un sistema de comandas más tarde…"; `tienda-paysandu` tiene el mismo dolor de fondo (la entrega que llega mal: "Tocaron. En Paysandú.") y también a Graciela (Gacrux) como clienta. Tres reels seguidos con "lo que llegó/salió no es lo que era". | No rehacer: es formato de serie. Pero que la notificación/Hechos lo registre y que la próxima corrida no use frase-eco ni "pedido equivocado". Si se cambia "Ya lo vi." (#3), evitar "Ya…" para no sonar a "Ya sale". |
| 9 | descripcion.txt l. 2 | baja | "el súper **de enfrente** recibe el arroz": en el reel Súper Héctor no está enfrente de nada (ni de la rotisería ni de la distribuidora). | "Súper Héctor recibe el arroz" o "el súper recibe el arroz". |
| 10 | descripcion.txt l. 3 | baja | "**Armamos** el sistema de **armado**": repetición fea. | "Hacemos el sistema de armado de pedidos de tu distribuidora…". |
| 11 | 0-2,56 / 24,17 | baja | Chip "Martes, 7:40." (parte 1) y "Martes, 7:20." (parte 2): la diferencia no se explica (la idea es "con el sistema sale antes"); al que mira le puede parecer un error de continuidad. | Mismo "7:40." en los dos (el callback es el mismo momento, resuelto), o dejarlo si el equipo quiere el guiño. |
| 12 | 0-3,98 | baja | Continuidad de la historia: los pallets del cuadro 0 ya tienen las cajas cruzadas (palG = aceite, palH = arroz) y el error "ocurre" recién en P2 (3,11). Como las cajas son iguales de lejos no se nota, pero si una cara de caja se lee en P1 queda al revés. | Que el art-director confirme que en P1 ningún frente ARROZ/ACEITE de los pallets se lee. |
| 13 | 21,63-24,17 | baja | "Un sistema de armado más tarde…": "armado" solo es jerga; el que no es del rubro puede no entender (el del rubro sí). | Aceptable para el público objetivo. Alternativa: "Un sistema de pedidos más tarde…". |
| 14 | 48,3 | baja | r6: la 1.ª alternativa del STT termina en "distribuido**r**" (0,92) y la 2.ª en "distribuidora" (0,88): la "a" final está floja. En la mezcla se oye "distribuidora". | Escuchar el final; si se come la "a", subir 0,05 s el fundido final. |
| 15 | – | baja | `ideas.md` (En curso) describe otro reel: "Rubén, **Nico** y Graciela (clienta, **dueña de un autoservicio**)". El reel tiene a Darío, Graciela de la rotisería y Héctor del súper; Nico no aparece. | Corregir la línea al pasarla a Hechos. |

## Duración: 49,23 s → propuesta para ~45,5-46 s sin tocar las pausas de los remates

No se tocan: pausa antes de "Todo aceite." (0,6), la de "Cambiado. … Pero todo." (0,58 + 0,3 interna), el alivio antes
de "Con descuento." (0,5), el "No." (0,36 antes). Hay que sacar de las dos partes para que la solución siga ≥ 50 %.

| tramo | hoy | propuesta | ahorro |
|---|---|---|---|
| h1 (14,70) | "Rubén, el arroz me lo quedo." 1,78 s | "El arroz me lo quedo." (regenerar; resuelve #4). El "Rubén," sobra: ya vibró el celular con SÚPER HÉCTOR | ~0,4 |
| rótulo de cruces (13,28-14,48) | 1,2 s solo | 0,85 s y que la vibración de Héctor (T.vibra1) entre encima del final del rótulo | ~0,35 |
| rótulo de plata (20,43-21,63) | 1,2 s | 1,0 s, o que el cartel arranque con el rótulo todavía saliendo | ~0,2 |
| cartel (21,63-24,17) | nar 2,14 + 0,5 | P2 = P1 + nar + 0,25 | ~0,25 |
| Q1c conteo (26,38-27,55) | 10 bips cada 0,13 | cada 0,09 (se lee igual el 1…10 con el contador grande) | ~0,4 |
| Q2 (28,10-30,45) | 2,35 s mudo | 1,9 s (el 9 → 10 y el candado → "Cargar ✓" se leen en 1,9) | ~0,45 |
| Q3 → r4 (32,91 → 33,21) | inserto + 0,3 | 0,15 | ~0,15 |
| Q4i (34,17-35,05) | remito 0,88 s | 0,6 s (el remito se vuelve a ver en la mano de Graciela) | ~0,3 |
| h4 (38,26) | "Rubén, llegó todo. ¿Me hacés descuento?" 2,51 s | "Llegó todo. ¿Me hacés descuento?" (regenerar; resuelve #5 y mantiene el "todo") | ~0,5 |
| Q5m panel (44,12-45,44) | 1,32 s | 1,0 s (el 486 cuenta más rápido; los ceros a los 0,7) | ~0,3 |
| **total** | | | **~3,3 s → ~45,9 s** |

Reparto: ~1,2 s de la parte 1 + cartel, ~2,1 de la parte 2: la solución queda en ~23,0 / 45,9 = 50 %. Si hace falta más:
pasar la mitad del ahorro de la parte 2 a la parte 1 (P3: g1 a T.p3 + 0,2 en vez de 0,3; P4: r2 a T.p4 + 0,05) para no
bajar del 50 %.
