# tienda-cambio · revisión de guion y datos · ronda 2 (15-12)

Revisor independiente. Sin Chrome. Se miró el render final `renders/tienda-cambio-final.mp4` (47,51 s) con cuadros cada
0,5 s (95 cuadros), el cuadro 0 y el 46,5 s a 540 px, `portada.png` entera y recortada, y los textos de `guion.txt`,
`descripcion.txt`, `portada.json`, `fuentes.md`, `NOTAS-constructor.md` y `assets/tres.js` (panel). No se escuchó el audio.

## Veredicto
**Pasa en guion y datos.** Ningún defecto de gravedad alta. Lo corregido de la ronda 1 está en el render. Queda un detalle
de la portada (1, media) que conviene arreglar antes de publicar porque es lo primero que se ve en la grilla, y bajas.

Respuestas a las preguntas:
- **¿Un dueño se lo mandaría a otro?** Sí. El 26 de diciembre con la fila de cambios y "el del Chuy" son reconocibles para
  cualquier tienda de importados; "Es un regalo. No se pregunta." funciona dos veces (P1 y callback en Q2).
- **¿El remate pega?** Sí. "R$ 189,90" en inserto (≈17-18 s) antes de "Tiene el precio en reales." y "El Chuy me queda
  lejos." con pausa; en mudo se entiende. Remate del remate: "¿El código, Walter?" / "Me voy al Chuy." (≈41-44 s).
- **¿Se entiende qué compra?** Sí: tarjeta "Ticket de cambio · PAO-3907 · Sin precio · Cambialo desde tu casa", celular
  "Cambiá tu regalo" → "Otro color · Azul quedan 3" → "Retiro en el local, hoy" → "Cambio confirmado ✓", tablet
  "Vuelve / Sale / Entregado", panel con stock 4 → 5 y 3 → 2, "Sin anotar: 0". Solución + cierre ≈ 50 % (55 % con el cartel).
- **Números:** todos del caso y coherentes entre sí (18 en la fila · 25 min · 214 ventas · 11:40 = 4 cambios = "Volvieron 4"
  · PAO-3907 · quedan 3 → 3 → 2 · 4 → 5 · "Cambio hecho: 2 minutos" · 18 de 18). Ninguna estadística de afuera, ningún
  precio en pesos. 26-12-2026 es sábado (no se dice en pantalla).
- **Cierre conectado con la historia:** sí (mismo mostrador sin fila, mismo "¿Y esta dónde la anoto?" → "Ya se anotó
  sola.", Walter vuelve con la misma caja).
- **Marcas / "bot":** ninguna marca, ningún logo; no aparece "bot", "chatbot" ni "agente". El cartel dice "Una tienda
  online más tarde…", sin "Scalerics". "El Chuy" se nombra como lugar.
- **Voseo, plural, rayas, ortografía:** voseo en todo ("¿Tenés…?", "Comentá", "Leé el código", "Cambialo", "Llevá");
  "Hacemos tu tienda online" en plural; sin rayas largas ni emojis; burbujas con signos de apertura y tildes.
- **Reglas "ANTES QUE TODO":** rubro "TIENDAS ONLINE" a 110 px desde el cuadro 0 sobre la fila en curso ✓; dolor con su
  costo en horas y stock ✓; solución ≥ 50 % ✓; "Comentá CAMBIO y te mando cómo funciona para tu tienda" en pantalla
  (recuadro verde) y en la voz (pa10) ✓; primera línea de `descripcion.txt` = "Comentá CAMBIO…", antes de la línea
  "Agendá una videollamada gratis en scalerics.com (link en el perfil)" ✓; 6 hashtags ✓. Portada: escena (fila, Graciela,
  Paola, Mica) en la mitad de arriba desde `fondo_limpio`, `grande` "¿Tenés el ticket?" (3 palabras entre signos),
  `chica` "26 de diciembre.", `sello` "TIENDAS ONLINE", navy, velo 11,18,32, verde ✓.

## Lo de la ronda 1, verificado en el render
- 2: "Volvieron 4 · en el stock: ninguna" abajo, sin pisar la cinta DESPUÉS, ≥ 1 s (cuadros 11,5-12,5) ✓.
- 3: fuera "Vengo a cambiar esto." de Walter y "¿Qué ticket?"; solución + cierre ≈ 50 % ✓.
- 4 y 5: cada pantalla del celular ≥ 1 s (lector, "Cambiá tu regalo", "Otro color", "Cambio confirmado ✓"); el rótulo
  "Elige el cambio desde su casa" queda en un solo lugar, arriba ✓.
- 6: planilla "DICIEMBRE · 214 ventas" ~1 s, sin el chat ✓. 7: chip "11:40." desde la pila ✓. 9: "Otro producto" ✓.
- 10: cierre sin el chip "11:10."; rótulo arriba, tarjeta y línea chica legibles ✓. 11: "TIENDAS ONLINE" a 110 px ✓.
- 12-13: `fuentes.md` con cada SFX (autor, sitio, licencia) y "11:10." anotado ✓. 14: `portada.png` generada (ver 1).
- 1 y 15 (voces "CAMBIO", "Pao,", "¡Mirá!", "esta"): no verificables sin escuchar; según las notas los confirmó el
  revisor de sonido. Queda a su cargo.

## Defectos

1. **Portada · `portada.png` (y ≈ 1.180-1.300) · MEDIA.** El "¿" de "¿TENÉS" cuelga por debajo de la línea y su gancho
   toca la "E" de "EL": a tamaño de grilla se lee **"¿TENÉS ÉL TICKET?"** (parece una tilde sobre la E; ver recorte de
   0-700 x 1050-1650). Es una falta de ortografía aparente en lo primero que ve el que pasa por el perfil. **Corrección:**
   más interlineado entre la 1.ª y la 2.ª línea del `grande` (o `separacion`/line-height mayor), o partir en dos líneas
   "¿TENÉS EL" / "TICKET?" para que el "¿" no quede encima de una mayúscula.

2. **Duración · 47,5 s · BAJA.** Sigue arriba del ~45 s que el CLAUDE.md admite para diálogos (y del ~30 s del formato
   completo de 8d). Se aceptó en la ronda 1 para no tocar las pausas del remate; si se quiere recortar algo, el plano del
   reloj (≈ 9,5-10 s) y el general Q2 sin fila (≈ 30-31 s, mucho piso) son lo más prescindible. No bloquea.

3. **Panel · `assets/tres.js:649` · ≈ 38,8-40,5 s · BAJA.** "Faltan retirar: Lucía · Set de copas → Saldo a favor": un
   saldo a favor no se retira. **Corrección:** "Lucía · Set de copas → Otro color" (o cambiar el rótulo a "Pendientes:").

4. **Rubro y escena · 0-22 s · BAJA (nota).** El sello dice "TIENDAS ONLINE" y todo el dolor pasa en el mostrador de un
   local físico. Se sostiene porque Casa Pao es importadora con tienda online y local (y el ticket sale de la compra
   online), pero el dueño de una tienda 100 % online puede no verse en la fila. Sin cambio necesario; si se rehace la
   portada, "IMPORTADORAS" o "TIENDAS" también sería fiel al rubro de la lista.

5. **`descripcion.txt` línea 3 · BAJA.** Cita "¿Cuánto salió?" y en el video es "¿Y cuánto salió?"; y "lo pasa a buscar"
   omite la opción "Que me lo envíen" que el celular muestra. Cosmético: "¿Y cuánto salió?" y "lo pasa a buscar o se lo
   mandamos" (sin prometer más que lo que muestra la pantalla).

6. **Graciela de perfil · ≈ 3-7 s y ≈ 33-35 s · BAJA (para el director de arte).** En los planos cortos de costado su
   anteojo se ve como un aro oscuro grande sobre un solo ojo (parece monóculo). No es de guion; se anota por si nadie lo
   levantó.

## Lo que está bien (sin cambios)
Textos en pantalla idénticos al guion; números coherentes de punta a punta; sin marcas, logos, "bot" ni rayas largas;
tono: nadie queda mal (Walter pícaro simpático, Graciela con razón, Paola resolviendo); cierre con callback y una sola
palabra; `fuentes.md` declara que no hay datos externos y lo cumple.
