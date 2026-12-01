# corralon-presupuesto · revisión de guion y datos · ronda 3 (revisor independiente)

Sobre `renders/corralon-presupuesto-final.mp4` (45,00 s) y `portada.png`. Cuadros en `renders/qa-guion-r3/`
(f001-f090 cada 0,5 s: fNNN ≈ (NNN-1)·0,5 s; hojas hoja0-3.jpg de 12 s cada una; detalle k-total.jpg (tablet 26,1-27,3 s a
10 fps), k-aceptado.jpg (31,3-32,2 s), k-burbujas.jpg (burbujas en dos tiempos a 30 fps), por.png (portada con el recorte 4:5)).

## Lo que cumple
- **Cuadro 0:** "CORRALONES" gigante + chip "Sábado, 10:00." sobre Gustavo y Mónica con la lista colgando y la burbuja ya en curso.
- **Dolor con plata, del caso:** Domingo 19:10 → 21:30 → 23:20, "4 horas armándolo", display 1.260.000, "Enviado 23:22" → "Visto",
  jueves "¿te compró?", tres semanas después el camión del otro; rótulos "Presupuesto: 4 horas · $ 1.260.000: con otro" y
  "Seguimientos: 0" (15,0 s). Sin estadísticas inventadas.
- **Solución ≥ 50 %:** cartel 20,40-22,39; parte 2 + cierre 22,39-45,00 = 22,6 s (50,2 %). Se entiende qué se compra.
- **Números coherentes tras los cambios:**
  - Tablet (26,1-27,3 s): el total ahora sigue a los renglones: $ 0 → 114.000 → 243.600 → 274.800 → 307.500 → 335.400 → 357.000 →
    **367.800** (= 228.000 + 62.400 + 34.200 + 43.200, exacto cuando están los 4) → "+ 82 renglones de tu lista" → **$ 1.260.000**.
    Los intermedios son el contador subiendo, siempre por debajo de la suma visible. r2 BAJA 3 resuelto.
  - Renglones 6.000 × $38 = 228.000 · 120 × $520 = 62.400 · 90 × $380 = 34.200 · 18 m³ × $2.400 = 43.200; pizarrón con los mismos
    precios; 4 + 82 = 86 renglones (chat del domingo, tarjeta de WhatsApp, hojas de los camiones).
  - $ 1.260.000 igual en calculadora, chat del domingo, tablet, chat de Mónica, aviso de seguimiento, panel, hoja tachada
    ("igual 1.260.000") y hoja del camión navy.
  - Sábado 10:25 (chip y hora del mensaje) → "Lunes · 2 días después" → mensaje 10:02 → "Aceptado ✓ · Primera entrega: mañana 8:00"
    10:05 (lunes) → hoja del camión tres semanas después: **"Primera entrega: martes 8:00"**: coherente (lunes + 1 = martes). r2 BAJA 1 resuelto.
  - Panel: Ganados 3 · $ 875.000 → 4 · $ 2.135.000 (875.000 + 1.260.000 = 2.135.000 ✓) · Abiertos 5 · $ 690.000 · Seguimiento hoy: 2 ·
    Perdidos 1 · $ 240.000 · Motivo: precio.
- **Cierre:** "Comentá / PRESUPUESTO / y te mando cómo funciona para tu corralón" en pantalla (41,93-45,0) y en la voz (g14, STT
  completo); primera línea de `descripcion.txt` igual; "Agendá una videollamada gratis en scalerics.com (link en el perfil)" antes
  de los 6 hashtags; línea chica "Presupuestos con seguimiento · scalerics.com". Plural de Scalerics ("Armamos").
- **Callbacks** intactos tras los recortes: el mismo "¿me pasás presupuesto?" con la tablet, el mismo "¿te compró?" con el panel,
  el mismo "¡Arrancamos la casa!" con el camión navy MATERIALES GUSTAVO (nombre limpio 36,7-39,0), "Es mi camión." con el camión en
  cuadro, la hoja "Aceptado ✓" espejo de la hoja tachada. Cartel "Un seguimiento más tarde…" (sin "Scalerics").
- **¿Un dueño de corralón se lo manda a otro?** Sí: el remate en dos tiempos ("Por lo menos yo no fui pesado." / "Se lo pasé a él.")
  sigue entero y con su pausa (14,93-15,43).
- **Portada:** Gustavo y Mónica llenando la mitad de arriba desde el fondo limpio (sin burbujas ni subtítulos), sello CORRALONES
  verde, grande "¿Me pasás presupuesto?" (3 palabras, entre signos), chica "Sábado, 10:00.", navy + verde, todo dentro del recorte
  4:5 (y 285-1635). Cumple el punto 7.
- **Forma:** voseo, sin "bot/chatbot", sin rayas largas, sin emojis, sin marcas reales ni logos. Ortografía de burbujas, chips,
  rótulos, chats, panel, hojas y tarjeta: sin errores. Rubro distinto del reel anterior de la corrida (veterinarias).

## Defectos

### ALTA
Ninguno.

### MEDIA
Ninguno.

### BAJA
1. **`guion.txt` desactualizado (no se ve en el video):** dice "Primera entrega: lunes 8:00" (render: "mañana 8:00" en el chat y
   "martes 8:00" en la hoja), tiempos "~43,4 s" y el plano de Tito guardando la cinta en el cajón, que no está. Conviene alinearlo
   para la próxima corrida; no bloquea.
2. **22,0 s (iris de entrada a Q1):** el cuadro de la apertura muestra un personaje doblado sobre el mostrador en el círculo; dura
   < 0,3 s. Para el director de arte.
3. **Hoja tachada (19,4-20,4 s):** se mantiene el total tachado con "igual 1.260.000" al lado (r2 BAJA 2). Se entiende.
4. **Repetición con taller-presupuestos (16-11):** misma palabra PRESUPUESTO e interfaz parecida (Aceptar / Tengo una duda,
   seguimiento a los 2 días). Decisión del constructor; no bloquea.
5. **Portada:** Mónica queda cortada por el borde derecho (la nota dice "Mónica entera"); se lee bien igual.

## Tabla de la ronda 2
| r2 | Gravedad | Estado r3 |
|---|---|---|
| 1 · "mañana 8:00" en la hoja de 3 semanas después | BAJA | **Resuelto**: "martes 8:00", coherente con el chat del lunes. |
| 2 · total tachado ambiguo | BAJA | Sin cambio (BAJA 3). |
| 3 · total de la tablet atrasado | BAJA | **Resuelto**: el contador llega a 367.800 exacto con los 4 renglones. |
| 4 · duración 47,08 s / parte 2 ≈ 50 % | BAJA | **Resuelto**: 45,0 s, parte 2 50,2 %. |
| 5 · repetición con taller-presupuestos | BAJA | Se mantiene (BAJA 4). |
| 6 · Tito tapado por la gorra | BAJA | Mejor (gorra más arriba, ojos libres). |
| 7 · "Es mi camión": Mónica cortada | BAJA | Resuelto: plano por encima del hombro de Gustavo con el camión y el nombre legible. |

## Veredicto
Guion y datos: **APROBADO**. Sin ALTA ni MEDIA. Los cambios de esta ronda (recortes, atempo, hoja "martes 8:00", total de la tablet)
dejaron los números coherentes y la historia entera.
