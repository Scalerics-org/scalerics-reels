# dist-inventario · revisión de guion y datos · ronda 1 (16-12)

Revisé guion.txt, plan.md, NOTAS-constructor.md, fuentes.md, descripcion.txt, portada.json, gen.mjs, assets/tres.js,
compositions/*.html, partes/lineas.tsv, partes/rec/medidas.tsv (sin volver a correr el STT), los silencios de
assets/voice/*.wav (ffmpeg silencedetect) y las hojas de renders/snap/p4. Los tiempos son los del preview (48,0 s).

## Veredicto
El chiste funciona: un dueño de distribuidora se lo manda a otro. "Tengo cuatro. Elegí uno." pega (la pausa con la
planilla tachada está bien puesta), y el remate del remate, "Abrí una de galletitas. Total, nadie sabe cuántas hay.",
es el mejor momento del reel. El callback "Y las galletitas, contadas." lo cierra bien. Se entiende sin sonido: todo va
en burbujas, chips y rótulos. Los números cierran entre sí salvo los detalles de abajo. No aparece "bot" ni ninguna marca
real, el cartel no dice Scalerics, hay voseo y nadie queda humillado: Nico y Darío cuentan distinto porque así es la
situación, y el contador solo pregunta. No encontré ningún defecto de gravedad alta en guion y datos. Hay dos riesgos de
audio de gravedad media-alta (r12 y r5) y faltan recortes para llegar a la duración y al cierre.

## Defectos

| # | Grav. | Seg. | Defecto | Corrección |
|---|---|---|---|---|
| 1 | **media-alta** | 30,4 (r12) | "No. Coincide." tiene solo **0,19 s** de silencio interno y el STT oyó **"no coincide"**. Con sonido puede entenderse lo contrario: que el conteo NO coincide, justo en la línea que vende la solución. La burbuja lo salva sin sonido, pero no con sonido. | Estirar el silencio interno de r12 a ≥ 0,45 s en procesar.sh, sin regenerar la toma. Si no alcanza, cambiar la línea por "No hace falta. Coincide." o "Guardá eso. Coincide." |
| 2 | media | 8,3 (r5) | "Recuenten.": las 6 tomas dieron "recuente", "recuerden" o "frecuente". La burbuja lo salva sin sonido, pero con sonido puede oírse "recuerden". | **Recomendado: sacar r5.** "¿El mismo pallet?", los dos asienten y corte seco al reloj que salta con la planilla tachándose: el corte ya dice "recuenten" y queda más gracioso. Ahorra ~1,4 s de la parte 1 (ver #6). "Recuenten" se oye recién en Q3 (r13-c, que el STT oyó bien), así que el callback se pierde pero la línea de Q3 se entiende sola. Si se mantiene, una línea alternativa que el STT oye bien: "Cuenten de nuevo." (y en Q3: "¿Tres? Esas sí: de nuevo."). |
| 3 | media | 13,9 / 37,6 | Repite un mecanismo cercano: dist-cuanto-vendimos (02-12) ya hizo "tres planillas con números distintos, ¿cuál pongo?" → "Poné «aproximadamente»", también con una pregunta de afuera (el banco) y un montaje del reloj de noche. dice-cuarenta (15-11) ya hizo stock con escaneo y "¿Cuántos hay?". El ángulo de inventario de fin de año es nuevo, pero el remate "elegí un número" se parece. | No bloquea. Para despegarlo, que en P4 la planilla muestre claramente los cuatro números del MISMO pallet (ya lo hace) y que no se agregue "¿cuál pongo?" ni nada parecido. Tenerlo en cuenta en el próximo dist-* y no volver a usar "varios números, elegí uno". |
| 4 | media | 26,2 (Q1g) / celular de Rubén | El celular de Rubén dice "**4 pasillos · 12 personas**" (A-D), la grúa muestra A/B/C con 2-3 personas, y Rubén dice "Cada uno, **su pasillo**." No cierra: 12 personas en 4 pasillos no es "cada uno su pasillo". | Cambiar el celular a "12 pasillos · 12 personas" (las 4 tarjetas visibles A-D sirven como las primeras) o a "12 personas · 4 pasillos" y la línea a "Cada uno, su pasillo." solo si hay un pasillo por persona. Lo más simple: "12 pasillos · 12 personas", y en Q1g que se vean más pasillos ocupados o sacar Q1g (ver #6). |
| 5 | baja-media | 9,9 (rótulo) | "12 personas · 17 horas · $ 54.000 en horas extra": según fuentes.md, las 12 personas son Rubén y 11 más, y a Rubén nadie le paga horas extra (11 × 9 × 500 = $ 49.500). Además, de 7:00 a 23:50 son 16 h 50: "17 horas" está bien redondeado. | O bien "12 empleados" (12 sin Rubén, $ 54.000 cierra), y fuentes.md se cambia a "Rubén + 12"; o bien el rótulo pasa a "$ 49.500". Lo primero es más simple: en fuentes.md, "12 personas del equipo contando, más Rubén". |
| 6 | media | duración | **48,0 s** contra ~45 s; la solución es el 49 % (sin contar el cartel) y el cierre dura **3,36 s** (> 3 s). | Recortes concretos: **(a)** sacar r5 "Recuenten." (#2): −1,4 s de la parte 1. **(b)** El cierre: "Comentá INVENTARIO y te mando cómo funciona." sin "para tu distribuidora" (el rubro ya está nombrado en el cuadro 0 y en la tarjeta, que puede seguir diciendo "para tu distribuidora"): −0,7/0,8 s; además bajar la cola de r17 de +0,3 a +0,15 y volver r17 de ×1,26 a ~×1,15, porque ×1,26 apura la palabra clave. Así el cierre queda en ~2,6-2,9 s. **(c)** Que la parte 1 termine en fin(r9) + 0,55 en vez de + 0,82: −0,27 s. **(d)** Opcional: Q1g (0,92 s), que hoy muestra un solo pasillo con 2-3 personas; si no se arregla, sacarlo. Con (a)+(b)+(c): ~45,5 s, y parte 2 + cierre ≈ 50 % (53 % con el cartel). |
| 7 | baja | 20,4 (rótulo) | "**38** planillas · a mano en enero": el 38 es también el número del pallet (38 cajas, "38 ✓"). En un reel donde el número que duele es el 38, otro 38 confunde. | Cambiar a "40 planillas" (y fuentes.md). |
| 8 | baja | 13,9 | "Elegí uno." dicho al contador se puede leer como "inventá el número" (truchar el inventario). Es ironía obvia y va contra la situación, no contra nadie, así que no rompe el punto 4. | Dejarlo. Tenerlo en cuenta si Juan lo marca. |
| 9 | baja | 34,3 (monitor) | "Aceite girasol 900 ×12" no lleva unidad, a diferencia de "Arroz 1 kg", "Fideos 500 g". | "Aceite girasol 900 ml ×12" (si entra con ajustar()). |
| 10 | baja | 46,5 | Línea chica "Un sistema que sabe cuánto tenés": dentro de lo que vende fuentes.md (el stock se mueve con cada venta y cada entrada). Está bien. | Nada. |
| 11 | baja | 0,0 | Cuadro 0: "DISTRIBUIDORAS" va en una caja arriba, a **96 px** (CLAUDE.md pide 110-150 px para el gancho del cuadro 0), sobre la escena en curso (persiana con "CERRADO POR INVENTARIO" y Rubén repartiendo). Cumple, pero Rubén y el equipo quedan chicos en P1 (0-2,4 s). | Si entra en el ancho, subirlo a ~108 px (ajustar el letter-spacing). El encuadre chico es tema del director de arte. |
| 12 | baja | portada | portada.json copia bien el de anotamelo: navy, velo "11,18,32", verde, sello "DISTRIBUIDORAS", chica "30 de diciembre." y grande "¿Cuántas hay?" (2 palabras entre signos, sale del remate). El fondo limpio (7,3 s) tiene a Rubén, Nico y Darío llenando la mitad de arriba ✓. Pero las dos tablas con **41 / 38** (el número que duele) quedan en el tercio de abajo, donde van el velo y el texto, y se pierden. Todavía no se generó portada.png (falta el mp4). | Probar foco/zoom (zoom ~1,15, foco ~45 %) para que la cara y las tablas queden arriba del texto, o elegir un cuadro donde las tablas estén a la altura del pecho y más arriba. Mirar la portada generada: que no asome ninguna burbuja. |

## Verificaciones que pasan
- **Números**: 1.240 productos = 1.237 que coinciden + 3 diferencias. Aceite 52/50 → 52 ✓, arroz 30/31 → 30 ✓, fideos
  64/60 → 60 ajustado → Diferencias 0, Coinciden 1.240. Cerrado 11:40 → recibido 11:41 → abren 12:00 → horas extra $ 0.
  Horarios: cena 21:00 (volante, "a las nueve"), el volante cae a las 21:00, contador 22:40, galletitas 23:50. Conteos del
  pallet: 38 / 41 / 39 / 43, todos tachados en la planilla; hay 38 y la parte 2 lo confirma. Todo coincide con fuentes.md
  (salvo #4, #5 y #7).
- **Sin estadísticas inventadas**: todo es del caso, como dice fuentes.md. No hay WebSearch que hacer.
- **Comentá INVENTARIO**: en la voz (r17, el STT oyó "inventario"), en pantalla (tarjeta con recuadro verde, desde 44,9 s)
  y en la primera línea de descripcion.txt ✓. También están la línea de videollamada ✓ y 6 hashtags ✓.
- **Producto**: un sistema de stock a medida con conteo por celular. No promete que cuente solo, ni que encuentre robos, ni
  nada contable. La parte 2 sigue con la persiana cerrada hasta las 12, lo cual es honesto. No aparece "bot", "agente" ni
  marcas. El cartel dice "Un sistema más tarde…" ✓.
- **Ortografía en pantalla**: tildes bien en Comentá, Elegí, cuántas, Recontá/Recontás, llegó, tenés, Escaneá, Rubén,
  más, AÑO. Sin rayas largas ni emojis.
- **"Oyó:" de las tomas elegidas**: r1-c, n2-a, d3-a, r4-a, c6-b, r7-b, n8-a, r9-a, r10-a, d11-b ("re contamos"),
  r13-c, r14-a, n15-b, r16-a y r17-a coinciden con el guion. Riesgos: r5 (#2) y r12 (#1).
- **Picante y respeto**: Rubén tiene sarcasmo seco contra la situación (el inventario, la cena perdida), nunca contra el
  que mira ni contra su equipo. Darío, con su "¿Recontamos?" por costumbre, queda simpático.
