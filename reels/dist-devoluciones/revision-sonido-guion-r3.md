# dist-devoluciones · revisión SONIDO, RITMO, GUION Y DATOS · ronda 3 (final, 21-12)

SE ENTREGA. Cero defectos altos y cero medios.

Revisor independiente; no arreglé nada. Sobre `renders/dist-devoluciones-final.mp4` (21:52, 50,30 s, 1080x1920, 30 fps,
AAC 48 kHz) y los stems `assets/audio/stem-voz.wav` / `stem-resto.wav` (20:46, 50,30 s, mismo armado). Sin `tiempos.mjs`
ni Speech-to-Text: el "oyó:" sale de `partes/rec/medidas.tsv`. Sin Chrome: cuadros cada 0,5 s con ffmpeg y cuadros
completos en 31,4 / 42,3 / 46,5 s. Temporales en /tmp/claude-0/rev/dist-devoluciones-sonido-guion-r3/.

## Números
| Medida | Valor | Vara |
|---|---|---|
| Integrada | -14,0 LUFS | -14 |
| True peak / sample peak | -1,9 dBTP / -2,3 dBFS | ≤ -1,5 |
| Clipping | 0 (flat factor 0) | 0 |
| LRA | 3,8 LU | — |
| Voz sobre resto, tramos de 0,5 s (pareado, voz > -30) | mínimo +6,1 (5,5 s, cola de "Las del rincón" bajo el whoosh), mediana +22,4; ningún tramo < 6 | ≥ 6 |
| Sin voz, fuera de la cama | máximo -31,1 (6,0 s) | ≤ -31 |
| Cama 28,5-32,0 (decisión del coordinador) | momentánea máx. -27,3 / -29,6 (resto: RMS -37,9, pico -19,3 en 28,6-32,2) | ~-28 |
| Silencios digitales (-60 dB, 0,1 s) | ninguno | — |
| Pausa 1 "¿Qué devoluciones?" → "Las del rincón." | 3,77 → 4,34: 0,57 s | ≥ 0,5 |
| Pausa 2 "¿Eso cuenta?" → "Cuenta. En contra." | 14,78 → 15,44: 0,66 s | ≥ 0,6 |
| Pausa 3 "…que sobre." → "Al rincón." | 20,21 → 20,97: 0,77 s | ≥ 0,7 |
| Cierre | 47,10 → 50,30 = 3,20 s (voz r19 hasta ~50,18, cola 0,12) | ≤ 3 (aceptado) |

## Gravedad alta
Ninguno.

## Gravedad media
Ninguno.

## Gravedad baja (no frenan la entrega)
- **B1 · 28,5-32,0 s · cama de la solución.** Queda en -27,3/-29,6 momentánea (un pelo arriba de "~-28" en 30,0 s), unos
  13-15 LU debajo del diálogo: se oye como música de fondo, no hay voz que tapar en ese tramo y no hay ningún pico de efecto
  que sobresalga (pizzicato en loop, ticks y ding a -42 antes de la ganancia). El tramo sigue siendo 3,5 s sin voz, pero ya no
  es un pozo. Aceptado según la decisión del coordinador.
- **B2 · 5,5-6,5 s · revelación del rincón** a -26,9 / -31,1: sigue siendo el plano más callado de la parte 1, ahora con el
  golpe de caja al asentarse la grúa. Mejoró respecto de r2; aceptable.
- **B3 · 47,10-50,30 · cierre de 3,20 s** (vara ≤ 3). Es lo que se podía sacar sin apurar la voz (r2 B2). Aceptado.
- **B4 · 31,0-31,9 s · monitor "Stock ajustado": el chip verde "→ a la venta"** queda justo: la "a" final toca el borde
  derecho del chip, y la flecha "→" es chiquita (~20 px) en los dos chips. Se lee; detalle de prolijidad (cuadro f-31.4.png).
- **B5 · "el pan dulce" puede oírse "al pan dulce"** (17,8 y 42,6 s; mismo audio 11-hector-e que en r2 B4). La burbuja dice
  "el". Sin cambio; no regenerar.
- **B6 · plausibilidad (opcional):** NC-0412 "Pan dulce ×6 · − $ 36.000" con 6 cajas de pan dulce 400 g ×12 = $ 500 por
  pan dulce al por mayor, algo alto. No es un dato afirmado (es el caso inventado) y nadie lo va a sacar en cuenta; se deja.

## Verificado contra revision-sonido-guion-r2.md, ítem por ítem
- M1 pozo 28,8-32,3: resuelto como cama (B1).
- M2 barras del panel "Devoluciones · diciembre": resuelto. A 46,5 s las barras arrancan a la derecha de "Mal enviado"
  y no pisan texto (f-46.5.png).
- B1 rincón: golpe de caja agregado (gen.mjs, `cajaG(T.p2 + 0.78)`); mejoró (B2).
- B2 cierre: 3,44 → 3,20 s.
- B3 "Pagado": a 42,0 s el botón "✓ Pagado" se lee entero, sin dedo encima.
- B4 "el/al": sin cambio (B5).
- B5 chips del monitor iguales y el 0 sin tachar: resuelto (31,5 s "0 → 10 ✓", el 0 en rojo apagado). Queda el ajuste de B4.
- B6 descripcion.txt: ahora "y en enero vuelve el pan dulce que sobró". Resuelto.
- B7 portada: estrella debajo del sello DISTRIBUIDORAS, fondo limpio del rincón entero, "29 de diciembre." / "¿Qué
  devoluciones?" en verde, sello verde, navy, sin texto del video asomando. Bien.

## Guion, datos y pantallas (todas leídas en cuadros)
- Cuadro 0: "DISTRIBUIDORAS" grande + chip "29 de diciembre · Cobranza" + Rubén y Héctor con la tira; escena en curso.
- Tira 412.000 / −48.000 devol. / 364.000 (0-5 s); "Transferido $ 364.000" (17,5-20 s); celular de Héctor en Q4 (41,5-42 s):
  Facturas $ 412.000 · Devoluciones: 4 · D-121 aceite y 3 más · Notas de crédito − $ 48.000 · A pagar $ 364.000 · Pagado.
  412.000 − 48.000 = 364.000 en las tres pantallas.
- "Descontado este mes − $ 84.000 · Notas de crédito: 0" (9,5-10 s) = 48.000 (Héctor) + 36.000 (las seis de Graciela). Cierra.
- Formulario (27-28 s): Pan dulce 400 g ×12 · 6 cajas · motivos Vencido / Roto / aplastado / Mal enviado / Sobrante de
  fiestas · Foto 1 de 1 · Enviar → "Devolución D-118 enviada" · "La retira el chofer hoy" (28,5 s).
- Retiro D-118 Rotisería Graciela · Retiradas 6 de 6 · Caja 1-6 (29,5 s). NC-0412 · Devolución D-118 · Pan dulce ×6 ·
  aplastado · − $ 36.000 · Descontada · "La nota sale atada a la devolución" (30-30,5 s).
- Stock ajustado: D-118 Rotisería Graciela · Pan dulce ×6 · aplastado → merma; D-121 Súper Héctor · 10 cajas · mal enviado,
  sano → a la venta; Aceite girasol 900 ×12: 0 → 10 (31,5 s). Tablet de Nico en Q3 "Stock: 10" (35 s) contra "Stock: 0" en P4.
- Plano nuevo Q4v (40,5-41 s): el rincón vacío, carteles D-118 A MERMA / D-121 A LA VENTA, estante con una caja de pan
  dulce y una de aceite, franja verde "DEVOLUCIONES" en el piso. Coherente con el monitor y con el cierre.
- Panel (46-46,5 s): 23 devoluciones = 9 + 8 + 6; Cafetería Marta 5 · Súper Héctor 4 · Rotisería Graciela 1 · …; Notas de
  crédito: 23 de 23 · Descontado sin nota: $ 0. Héctor 4 coincide con "Devoluciones: 4" y Graciela 1 con D-118. Que no haya
  "Sobrante de fiestas" en el panel de diciembre es coherente (eso vuelve en enero).
- Remates: "Las del rincón." → "Cuenta. En contra." (+ rótulo "Aceite ×10: devuelto, descontado… y el stock dice 0") →
  "Al rincón. / Se descuenta solo." con Darío tirando otra caja. Parte 2 en espejo: "Volvió a la venta", "Cuenta. A favor.",
  "Ya están descontadas.", "Cargalo. Se descuenta solo." El cierre es callback directo. ¿Un dueño se lo manda a otro? Sí.
- Cartel (23,4-25 s): "Un sistema / más tarde…", sin Scalerics.
- Cierre: "Comentá / DEVOLUCIÓN / y te mando cómo funciona para tu distribuidora" en pantalla desde 47,0 s, en la voz (oyó
  "Comenta devolución y te mando cómo funciona para tu distribuidora", 19-ruben-a/b) y primera línea de descripcion.txt.
  Línea chica "Un sistema para tus devoluciones · scalerics.com" (48,5-50,3 s). Línea de videollamada en la descripción.
- Ni bot, ni chatbot, ni agente, ni CFE, ni DGI en guion, pantallas ni descripción (fuentes.md los nombra solo para decir
  lo que NO se promete). Sin marcas reales.
- Ortografía y tildes de todo lo visible, sin errores: Rubén, Héctor, Súper, Rotisería, Cafetería, Depósito, Devolución,
  crédito, más, Comentá, DEVOLUCIÓN, cómo, Cargalo, Volvió, están, girasol, diciembre.
- descripcion.txt: coherente con el reel (rincón, aceite con stock en cero, pan dulce que sobró, foto y motivo, chofer que
  escanea, nota atada, merma / a la venta, saldo, devoluciones por cliente y motivo); plural de Scalerics ("Hacemos"); 6
  hashtags.
