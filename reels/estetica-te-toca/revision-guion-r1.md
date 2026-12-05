# estetica-te-toca · revisión de guion y datos · ronda 1

Revisor independiente. Material: guion.txt, plan.md, fuentes.md, descripcion.txt, portada.json/png y
`renders/estetica-te-toca-final.mp4` (46,0 s), cuadros cada 1 s y tiras puntuales en
`/tmp/claude-0/-home-user-scalerics-reels/8ed9ad3f-a75e-56ef-b85e-33961c70d3de/scratchpad/qa-estetica-guion-r1/`
(`f00.png`…`f46.png`, `hoja0/12/24/36.png`, `tira-cartel.png`, `tira-dedos.png`, `mano.png`, `portada-ch.png`).

## Lo que está bien (no tocar)
- **Cuadro 0:** "CENTROS DE ESTÉTICA" gigante arriba (ESTÉTICA en recuadro verde), chip "Sábado, 9:00.", camilla,
  lupa, guantes, Vale al fondo y la burbuja "¡Caro! Tanto tiempo. ¿Qué te trae?" ya en pantalla. Rubro y situación antes
  de 1 s.
- **Dolor concreto con plata:** ficha "cada 35 días · 22/11/25 · 14/03", rótulo "7 limpiezas que no vinieron · 7 × $ 1.800
  · $ 12.600" (s8), "Martes: 2 turnos de 9" y "47 clientas a las que ya les tocaba · nadie les avisó" (s14-16). Las
  cuentas cierran (14/03 + 35 × 7 = 14/11; 7 × 1.800 = 12.600) y todos los números están en fuentes.md como del caso.
  Agenda de P5 (Graciela 11:00, Mónica 16:00) coincide con la agenda llena de Q3 (s35). 14/03 + 35 = 18/04 ✓.
- **Solución en pantalla:** desde ~21,7 s hasta el final (~24 s de 46, 53 %): ficha con frecuencia por tratamiento y
  "Próximo aviso: 18 de abril", mensaje con botón "Reservar jueves 18:00" → "Reservado ✓", panel "Les toca esta semana ·
  18" con 10 → 13 de 18, "Martes: 9 de 9 turnos ✓". Se entiende qué se compra (ficha + aviso automático + panel).
- **Cierre:** "Comentá AVISO" en pantalla (s39-45) y en la voz (partes/16); primera línea de descripcion.txt
  "Comentá AVISO y te mando cómo funciona para tu centro de estética."; línea de videollamada presente antes de los
  hashtags. "scalerics.com" en la tarjeta.
- **Callback:** P1 = Q4 en encuadre y burbuja ("¡Caro! ¿Qué te trae?" → "Me tocaba." → "Mirá vos. Sin casamiento."),
  P5 = Q3 ("Vale, ¿alguna se comprometió?" con el corcho de cinco participaciones → una). Bien atado.
- **Remate:** "¿Y no se casa nadie más?" / "Mi hermana. En dos años." / "Te espero." pega; "Felicitalas. Y pasales
  precio." es buen remate del remate. Sí, una dueña de estética se lo mandaría a otra.
- **Nadie mal parado:** Carolina fiel y simpática, Lorena se ríe de sí misma, Vale cómplice.
- **Marcas:** chat genérico (encabezado navy, botones en verde de marca, sin logo ni verde de WhatsApp), feed genérico
  "Inicio" en el celular de Vale, sin logos.
- **Ortografía/voseo:** "Felicitalas", "pasales", "comprometió", "Comentá", "Reservó", "Depilación", "Mirá" correctos.
  Sin rayas largas. Los tres dedos de Vale se leen (s16,6-17,4, `mano.png`).
- **Portada:** chica "Desde marzo, nada." (3), grande "¿Qué te trae?" (3, entre signos), sello ESTÉTICA verde, fondo
  navy, Carolina y Lorena llenando la mitad de arriba desde un fondo limpio, todo dentro de y 285-1635.

## Defectos

| # | s | gravedad | defecto | sugerencia |
|---|---|---|---|---|
| 1 | 40,5-43 (Q4) | **media** | **"Volvió a los 35 días ✓" no cierra con las fechas que se ven.** El aviso llega el 18 de abril (= 14/03 + 35) y propone "el jueves a las 18:00"; el 18/04 no es jueves (en 2026 es sábado), así que el jueves siguiente es el 23/04 = **40 días**. Pedido explícito de números coherentes. | Rótulo "Volvió cuando le tocaba ✓" / "Volvió a tiempo ✓", o que el aviso salga unos días antes ("Próximo aviso: 15 de abril", "¿Te reservo el sábado 18?"). |
| 2 | 36-37 y 41-43 | **media** | **La cara de Lorena contradice el remate de la parte 2.** En "Que se casen tranquilas." (s36-37) y en "Mirá vos. Sin casamiento." (s41-43) Lorena tiene boca para abajo y cejas de preocupación; parece disgustada justo cuando la línea es de satisfacción. En P1 (s0-3, "¡Caro! Tanto tiempo") tampoco se la ve contenta (el plan pide `feliz`). Le saca gracia al callback y deja el final con tono amargo. | Expresión `sonrisa`/media sonrisa en esas tres líneas (lo verá también arte). |
| 3 | 19,5-21,7 → 22 | baja-media | **El cartel dice "más tarde…" y la parte 2 arranca en "14 de marzo."**, nueve meses ANTES del sábado de diciembre de la parte 1. El que mira puede no entender si es otro año o un flashback. | Que el chip diga algo que ubique ("14 de marzo, con la ficha." / "Otro año. 14 de marzo."), o asumir la convención del formato y anotarlo. |
| 4 | 41-43 (y estructura) | baja-media | **Repite fórmulas de la serie.** "Mirá vos. Sin casamiento." calca el cierre de `estetica-turnos` ("Mirá vos. Hoy le surgió venir.") y el "X. Sin Y." de `estetica-sesiones` ("Tres. Sin promedio."); y el "Vale, ¿...?" repetido en P5/Q3 es el mismo mecanismo que "Vale, ¿y la de Jimena?" de estetica-sesiones. Los chistes centrales (casamientos) sí son nuevos. | Cambiar el remate de Q4 por otro sin "Mirá vos" ni "Sin X" (p. ej. Lorena: "¿Y la boda de tu hermana?" / "Para esa ya vengo de costumbre."). |
| 5 | todo | baja-media | **Largo 46,0 s**: pasa el tope de 44 s del propio plan y el ~45 s de CLAUDE.md para diálogos; el cartel entra a ~19,5 s (el plan pedía antes de 18). | Recortar la ficha de P2 o el panel de Q3 como prevé el plan. |
| 6 | 13-17 / 34-36 | baja | **Las participaciones del corcho son las mismas parejas que Vale muestra como "¡Nos casamos!"** (Sofi y Juanma, Romi y Fede, Pau y Nacho ya clavadas con fecha en el corcho): si ya mandaron participación, no es noticia de compromiso. Además en la parte 2 queda "Lu y Diego · 10/01" pinchada en abril. | Nombres distintos en el celular de Vale, o que el corcho tenga otras parejas. |
| 7 | 22-24 | baja | "Aviso por WhatsApp ✓" en pantalla (ficha). Es solo texto, sin logo ni color, y CLAUDE.md permite nombrar; pero el pedido del revisor era WhatsApp solo en la descripción. | Opcional: "Aviso automático ✓". |
| 8 | 8 | baja | "7 limpiezas que no vinieron": las limpiezas no vienen; suena a error. | "7 limpiezas que no se hizo" / "7 limpiezas perdidas". |
| 9 | 14-16 | baja | "47 clientas a las que ya les tocaba / nadie les avisó": falta el separador entre las dos ideas (se lee de corrido). | "… ya les tocaba · nadie les avisó". |
| 10 | 26-30 | baja | La burbuja "Carolina · ¿Ya? Si no se casa nadie." queda dentro del marco del celular, debajo de los botones, y se puede leer como respuesta enviada al centro. | Burbuja fuera de la pantalla del celular, con cola a la cara de Carolina. |
| 11 | 39-45 | baja (para arte) | En la tarjeta de cierre, "y te mando cómo funciona para tu centro de estética" y "La ficha de cada clienta y el aviso cuando le toca" quedan ~28-30 px en 1080: debajo de los ~36 px legibles. Mismo caso el rótulo "Le toca cada 35 días · última: 14 de marzo" (s6-7). | Subir a ≥ 38 px. |
| 12 | portada | baja | "DESDE MARZO, NADA." pisa el mentón de Lorena. | Bajar un poco el bloque de texto o subir el encuadre. |

**Sin altas.** Lo que más conviene arreglar antes de entregar: #1 (número que no cierra, en pantalla) y #2 (la cara de
Lorena en el final).
