# contable-quien-presento · revisión de guion y datos · ronda 2b (revisor independiente, 03-12)

Revisé: CLAUDE.md ("ANTES QUE TODO", 8c, 8d, "Guion y datos"), guion.txt, fuentes.md, descripcion.txt, portada.json +
portada.png, revision-guion-r2.md, NOTAS-constructor.md ("Corrección r2 (guion r2)") y el render nuevo
`renders/contable-quien-presento-final.mp4` (47,27 s, 1418 cuadros a 30 fps): hojas a 2 cps de todo el reel, recortes a
tamaño completo del tablero de Q5 y del panel de Q3 (10 cps), y los últimos cuadros uno por uno. Temporales en
`renders/qa-r2-guion/`. Sin Chrome. Links de fuentes comprobados con curl (200): Tributo Simple (la cita "evitar multas,
recargos y sanciones" está en la página), IMPO Ley 17.963, BPS "Multas y recargos por mora", IMPO CT art. 94.

**Veredicto: sin ALTAS ni MEDIAS de guion y datos. Listo por este lado.** Quedan BAJAS (una de arte en el último cuadro).

## Estado de los defectos de r2
| # r2 | Estado | Nota |
|---|---|---|
| N1 tablero del día 19 con filas "En curso" | RESUELTO | En Q5 (~40,0-41,3) las cinco filas están "Presentado ✓" / "✓": Fernández IVA 18 (Lucas), Fernández BPS 17 (Belén), Taller Rolo IVA 18, Panadería Marcelo IVA 18, Súper Héctor BPS 17. En Q1 (24,0-26,2, antes del 15) Taller Rolo sigue "En curso": correcto. |
| N2 "Presentado por: Lucas ✓" recortado | RESUELTO | Recorte a 40,5 s: la línea se lee entera dentro de la fila resaltada, sin tocar el borde ni la pastilla (ahora solo "✓"). |
| N3 contador 2 → 0 | RESUELTO | Ahora arranca en "Sin responsable 3" con 3 "Sin asignar" visibles (24,0) y baja 3 → 2 → 1 → 0. |
| N4 "2025" en biblioratos / almanaque | SIN CAMBIO (BAJA) | Ver B3. |
| fuente independiente BPS | RESUELTO | fuentes.md punto 2 con Tributo Simple + IMPO Ley 17.963; links vivos. |
| sello de portada largo | RESUELTO | "CONTABLES". |

## Chequeo completo (r2b)
- **Rubro en el cuadro 0:** "ESTUDIOS CONTABLES" gigante + chip "Día 19, 9:05." + Adriana con el tubo y la burbuja de Fernández ya en pantalla (0,00).
- **Dolor con plata:** "Fernández, el recargo lo pagamos nosotros." (13,0) + chip rojo "Multa y recargos de Fernández: $ 7.300 · los paga el estudio" (~15,5-18,3). Respaldado por fuentes.md 1 (sin montos oficiales).
- **Solución ≥ 50 % y entendible:** parte 2 + cierre 23,50-47,27 (50 %). Tablero con nombre y contador 3 → 0, aviso al celular "vence en 3 días · Es tuyo." → "En curso…" → "Presentado ✓ 15/12 · Comprobante adjunto", panel del mes, comprobante al chat de Fernández, "Presentado por: Lucas", "Ahora "yo" tiene nombre". No promete integración con DGI/BPS: coherente con fuentes.md.
- **Cierre:** tarjeta "Comentá / VENCIMIENTOS / y te mando cómo funciona para tu estudio" desde ~44,0 hasta el final; voz de Adriana; línea 1 de descripcion.txt idéntica; línea de videollamada antes de los hashtags; última línea chica "Cada vencimiento con responsable, aviso y comprobante · scalerics.com".
- **Números coherentes:** planilla nov. (Fernández IVA 18 = YO, BPS 17 = EL OTRO); "72 clientes · 3 personas · 1 planilla" = panel "Diciembre · 72 clientes" = descripción; celular "15 de diciembre", "vence en 3 días" (18), "IVA · noviembre · vence el 18", "Presentado ✓ 15/12"; comprobante "Presentado 15/12 ✓" = voz "Presentado el quince"; "Belén. El dieciséis." con BPS vence 17 y fila BPS Belén "Presentado ✓"; panel 123+41 = 137+27 = 141+23 = 164; barras finales 20+62+59 = 141 de 24+70+70 = 164; Súper Héctor asignado a Adriana (barra "Adriana") coherente.
- **Portada (punto 7):** Lucas y Belén enfrentados llenando la mitad de arriba, almanaque con el 18 marcado; grande "¿Quién es yo?" (3 palabras, entre signos); chica "Día 19, 9:05." (3 palabras); sello "CONTABLES" verde; navy, velo 11,18,32. Todo entre y 285 y 1635.
- **Tono y forma:** voseo ("presentaste", "Comentá"), plural en la descripción ("Armamos", "Lo hacemos"); nadie queda mal parado (el chiste es la planilla); sin marcas reales ni logos de DGI/BPS; sin "bot/chatbot"; sin rayas largas en textos visibles; cartel "Un sistema de vencimientos más tarde…" sin "Scalerics"; ortografía correcta en todo lo leído.
- **8d, ¿un dueño se lo manda a otro?** Sí. "Yo pensé que vos." ×2, la celda "YO" con "¿Quién es "yo"?", "Depende de quién lo abra." y el remate del remate "El otro." son exactamente lo que se vive en un estudio con planilla compartida; el callback (misma llamada, "¿Y quién me lo presentó?" / "Yo. Lucas.") cierra el chiste del "yo". El remate pega y se entiende sin sonido.

## Defectos (r2b)
| # | Seg. | Grav. | Qué | Sugerencia |
|---|---|---|---|---|
| B1 | 47,23 (último cuadro, n = 1417) | BAJA (arte) | En el último cuadro el fondo de la tarjeta "Comentá VENCIMIENTOS" desaparece y Adriana se ve con otra pose (torso y brazos sobre el escritorio) detrás del texto: la capa HTML termina ~1 cuadro antes que el video (47,23 vs 47,27). Es 1 cuadro, pero es el que queda en el loop de Instagram. | Estirar la duración de la tarjeta de cierre hasta el final del video, o recortar el mp4 al último cuadro completo (-t 47,20). |
| B2 | ~10,0-12,0 (l2) | BAJA | Toma 06d-b: el STT oye "depende de que lo abra" ("quién" débil). La burbuja "Depende de quién lo abra." lo salva sin sonido. | Escucharla; si "quién" no se oye, no es grave. |
| B3 | ~2-12 y ~23,5-47 (fondo) | BAJA | Biblioratos "2025"/"2024" y almanaque de noviembre con el layout de 2025 (el 1 cae sábado), publicado en dic-2026. Nadie lo nota en scroll. | Nada, o sacar el año. |
| B4 | 47,27 s total | BAJA | Pasa el "~45 s" de la regla de diálogos. Ya decidido por el coordinador. | Nada. |
| B5 | ~29,7 (Q3, transición del contador) | BAJA | En un cuadro intermedio las barras suman 19+61+58 = 138 con "Presentados 137" (animación desfasada 1 unidad). Se asienta en 141 = 20+62+59. Imperceptible. | Nada. |
