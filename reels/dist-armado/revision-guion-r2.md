# dist-armado · revisión de guion y datos · ronda 2

Revisor independiente (no lo construyó). Sobre `renders/dist-armado-final.mp4` (44,78 s): hojas a 2 cps y cuadros a
tamaño completo en `renders/qa-r2-guion/`. Leídos: plan.md, guion.txt, fuentes.md, descripcion.txt, portada.json,
portada.png, revision-guion-r1.md, NOTAS-constructor.md, partes/voces.md y los .txt nuevos (08b, 14b, 16b, 19b),
ideas.md (Hechos 26-11 a 03-12). Sin Chrome. El audio no se volvió a pasar por STT (se toma lo de r1 y las notas).

## Estado de los puntos de r1
| # | estado |
|---|---|
| 1 portada encimada | **resuelto** (portada nueva, la chica no se pisa con la grande). |
| 2 portada sin dolor | **resuelto**: Graciela con la botella de ACEITE y la caja abierta en la mitad de arriba; grande "Todo aceite." (lo que el dueño escucha, 2 palabras), chica "Martes, 11:20.", sello DISTRIBUIDORAS. Ya no calca la de dist-camion. |
| 3 "Ya lo vi." turbio | resuelto en texto ("Lo vi.", 14b); queda escucharlo. |
| 4 "me lo quedo" / "quedó" | **sin verificar**: el STT sigue oyendo "quedó" en las 8 tomas (NOTAS). La burbuja dice "me lo quedo." Hay que escucharlo antes de entregar. |
| 5 "¿Me hacés…?" sin s | resuelto según NOTAS (16b-d); la burbuja coincide. Escuchar junto con el 4. |
| 6 nota de crédito | **resuelto**: rótulo "Descuento a Héctor: 10 %" (18,6 s) y fuentes.md actualizado. |
| 7 Rubén poco picante | **sigue** (ver M2). |
| 8 repetición en la noche | sigue (es del coordinador; ver B3). |
| 9, 10 descripción | **resueltos** ("Súper Héctor recibe el arroz", "Hacemos el sistema de armado…"). |
| 11 7:40 / 7:20 | **resuelto**: "Martes, 7:40." en las dos partes. |
| 12 cajas cruzadas en P1 | resuelto (frentes al fondo, verificado en t 0). |
| 13 "armado" jerga | queda (aceptable). |
| 14 final "distribuidora" | queda escuchar. |
| 15 ideas.md con Nico y autoservicio | **sigue**: la línea de En curso todavía dice "Rubén (Algenib), Nico y Graciela (clienta, dueña de un autoservicio)". Corregir al pasar a Hechos. |
| Duración | **resuelto**: 44,73 s; parte 2 + cierre 22,52 s (50 %). Pausas de los remates intactas. |

## Lo que está bien (no tocar)
- Cuadro 0: "DISTRIBUIDORAS" + "Martes, 7:40." sobre el muelle, Darío a la carrera, Rubén en la baranda, burbuja "Darío, ¿está todo?". Rubro antes de los 2 s.
- Dolor concreto con plata: rótulo "Flete de vuelta: $ 4.200 · Descuento a Héctor: 10 % · La mañana de Rubén" (18,6 s); la escena se entiende sin sonido (estante B-2/B-3, remitos, "Todo aceite.", flechas cruzadas).
- Solución 50 %, y se entiende qué se compra: tablet con pedido 2318 / Rotisería Graciela, aviso rojo "ACEITE 12 × 900 ml · No es de este pedido · Buscá en B-2", "6 de 10" → "10 de 10 ✓ Pedido completo", 2319 Súper Héctor "9 de 10 · Falta 1 caja" con "Cargar al camión" bloqueado → "Cargar ✓", celular de Rubén 22/22/2, remito 2318 en el celular de Graciela "× 10 ✓ · Entregado 10:52", panel del mes.
- Coherencia de datos: 2318 = Graciela = arroz 10 × 1 kg = B-2; 2319 = Héctor = aceite 12 × 900 ml = B-3; 2 atrapados = la caja de B-3 + la que faltaba; 10:52 antes de 11:20; fletes $ 0 = callback de $ 4.200.
- Afirmaciones del mundo real: solo el escaneo de verificación al armar, con 4 fuentes en fuentes.md; ninguna cifra, año ni marca real. Sin "bot", sin "Scalerics" en el cartel, sin rayas largas en textos visibles, voseo correcto ("Buscá", "¿Me hacés…?", "Comentá"), ortografía de burbujas y paneles sin errores.
- Cierre: "Comentá / ARMADO / y te mando cómo funciona / para tu distribuidora" en pantalla (41,7 s), en la voz (19b) y en la 1.ª línea de descripcion.txt; la línea de videollamada está antes de los hashtags; línea chica "Pedidos escaneados caja por caja, antes del camión · scalerics.com".
- ¿Un dueño se lo manda a otro? **Sí.** "Cambiado. Pero todo." y "De no haberlo pedido." son de dueño de distribuidora (el armador que tiene razón técnica, el cliente que pide descuento por el error ajeno). El callback "De haberlo pedido." / "No." remata bien. Nadie queda mal parado.

## Defectos

| # | seg | grav. | defecto | sugerencia |
|---|---|---|---|---|
| M1 | 4,3-6,1 (P3, oficina) y 40,4-41,6 (Q5m) | **media** | El calendario de pared de la oficina dice **"NOVIEMBRE · 1"** y, en el mismo plano, el panel dice "Noviembre · 486 pedidos armados · 23 atrapados". Si hoy es 1 de noviembre, el mes recién empieza y no puede tener 486 pedidos; un dueño lo nota en el plano donde se lee el número. | `tres.js` l. 247: la tapa del calendario a **"DICIEMBRE"** (1 de diciembre de 2026 es martes: cierra con el "Martes" de los chips y con dist-cuanto-vendimos, "1 de diciembre"), y el panel queda "Noviembre" = el mes cerrado. |
| M2 | todo el reel | media | (r1 #7, sin cambio) 8d pide a Rubén protagonista y **más picante**; sus líneas siguen siendo preguntas ("¿está todo?", "¿Estaba todo?", "¿Descuento de qué?"), "Lo vi." y "No.". Los chistes son de Darío y Héctor. "No." funciona, "Lo vi." es plano. | No bloquea. Si se toca algo de audio por M3, cambiar "Lo vi." (Q3, ~29,5 s) por una línea seca con filo de dueño, p. ej. "Ya sé. Me avisó antes que vos." o "Ya sé. Lo dice acá." (corta, sin "Ya sale"). |
| M3 | 14,9 | media | (r1 #4) "El arroz me lo quedo.": no se pudo verificar que diga "quedo" y no "quedó"; si suena "quedó", la frase dice otra cosa y el "Con descuento." pierde sentido. Lo mismo para "¿Me hacés…?" (35,5 s) y la "a" final de "distribuidora" (44,3 s). | Escucharlo una persona (o el coordinador con otro STT/alternativas) antes de entregar; si suena "quedó", reemplazar por "Me quedo con el arroz." (el acento cae en "quedo" sin ambigüedad). |
| B1 | 13,7-17,5 (P5) y 34,9 (Q5) | baja | Héctor nunca se identifica en su escena: no hay toldo "Súper Héctor" legible ni el celular de Rubén con "SÚPER HÉCTOR" en grande; se deduce por el rótulo de flechas ("Aceite de Héctor") y por las cajas de ARROZ. Se entiende, pero cuesta un instante. | Chip "Súper Héctor" (como "Martes, 11:20.") al entrar a la vereda en 13,7 y 34,9, o el letrero del toldo legible en el primer cuadro. |
| B2 | 29,8 (celular de Rubén) | baja | "Atrapados antes del camión: **2**" va en rojo apagado; es lo bueno del sistema (errores atrapados), y la regla del plan es rojo solo para el problema. En el panel del mes el 23 va en crema. | El 2 en verde o en crema, como en el panel. |
| B3 | – | baja | (r1 #8) Repite mucho a dist-camion (26-11): Héctor y Súper Héctor, Graciela de la rotisería, el Ruso, "martes", el flete de vuelta **$ 4.200** con el mismo número y el remate de Héctor por teléfono; y en la misma noche, frase-eco + "pedido que llega mal" como tienda-paysandu y parrilla-comanda. Es serie, no se rehace. | Registrarlo en Hechos; la próxima de distribuidoras, sin Héctor al teléfono ni entrega equivocada. |
| B4 | portada | baja | Detrás de "MARTES, 11:20." asoma tenue la etiqueta "ACEITE" de la caja (y ~1220), como texto fantasma bajo la chica. | Bajar un poco el fondo o subir el velo en esa franja; o dejarlo (refuerza "aceite"). |
| B5 | – | baja | (r1 #15) ideas.md, En curso: la línea de dist-armado describe a Nico y a Graciela "dueña de un autoservicio". | Al pasarla a Hechos: Rubén (Algenib), Darío (Schedar), Graciela de la rotisería (Gacrux), Héctor (Sadaltager), el Ruso; ganchos "Todo aceite." / "Cambiado. Pero todo." / "De no haberlo pedido."; Comentá ARMADO; portada "Martes, 11:20. / Todo aceite.". |

## Veredicto
Sin altas. Entregable en guion y datos si se corrige M1 (un cambio de texto en el calendario) y alguien escucha M3.
M2 es mejora opcional.
