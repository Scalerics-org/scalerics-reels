# contable-quien-presento · revisión de guion y datos · ronda 2 (revisor independiente, 03-12)

Revisé: CLAUDE.md, guion.txt, fuentes.md, descripcion.txt, portada.json + portada.png, NOTAS-constructor.md ("Corrección r1"),
revision-guion-r1.md, textos de gen.mjs y assets/tres.js, y el render nuevo `renders/contable-quien-presento-final.mp4`
(47,27 s): hojas a 2 cps de todo el reel y recortes a resolución completa donde hacía falta leer. Sin Chrome.

**Veredicto:** sin defectos de gravedad ALTA. 1 MEDIA nueva (dos filas vencidas en la pantalla del callback) y algunas BAJAS.

## Estado de los defectos de r1
| # r1 | Estado | Nota |
|---|---|---|
| 1 solución < 50 % / largo | RESUELTO (justo) | Parte 2 + cierre 23,55-47,27 = 23,72 s de 47,27 = 50,2 %. El total (47,3 s) sigue pasando el "~45 s": queda como BAJA, decisión del coordinador. |
| 2 chip $ 7.300 1,5 s | RESUELTO | En pantalla de ~15,5 a ~18,3 s (≈ 2,8 s); convive con la burbuja de Fernández desde ~16, pero el chip está abajo y la burbuja arriba, no se pisan. |
| 3 "abra" / "habrá" | SIN CAMBIO (a escuchar) | Sigue 06-lucas-b. La burbuja "Depende de quién lo abra." (10,5-12) lo salva sin sonido. |
| 4 "lunes 15 de diciembre" | RESUELTO | Ahora "10:00 · 15 de diciembre". |
| 5 guion.txt con línea de Q1 | RESUELTO | Marcada "[r1: ... NO va en el reel]". El encabezado sigue con los tiempos estimados viejos (~46,5 s, cartel 19,60…): BAJA, documental. |
| 6 a8 "Comentaba en cimientos" | RESUELTO | a8 sin atempo (STT del constructor: "Comenta vencimientos"). |
| 7 "¿Quién es yo?" | SIN CAMBIO (a escuchar) | La burbuja lo muestra con comillas. |
| 8 entonación de "¿…vos?" | SIN CAMBIO (a escuchar) | Burbuja con signos. |
| 9 portada | RESUELTO en lo importante | Lucas y Belén enteros, llenando la mitad de arriba; chica "Día 19, 9:05.", grande "¿Quién es yo?", sello verde. El sello sigue largo ("ESTUDIOS CONTABLES") y la cabeza de Lucas roza el borde izquierdo: BAJA. |
| 10 fuente independiente BPS | RESUELTO EN ESTE INFORME (falta pasarlo a fuentes.md) | Ver abajo. |
| 11 VENCIMIENTOS vs VENCE | Nota para medir | Sin cambio. |

## Fuente independiente para el punto 2 de fuentes.md (BPS: multa y recargos por pagar fuera de plazo)
- **Tributo Simple** (estudio/plataforma contable uruguaya, no del BPS), "Aportes BPS Uruguay":
  https://tributosimple.com/aportes-bps-duenos-socios-empresas-uruguay/
  Cita: "Los aportes al BPS son mensuales y se pagan al mes siguiente de generada la actividad, según el calendario oficial
  de vencimientos publicado por el organismo. Es fundamental respetar las fechas establecidas para evitar multas, recargos y
  sanciones."
- Complementaria (norma, IMPO): Ley 17.963 "Régimen de facilidades de pago · Banco de Previsión Social", que trata justamente
  de las multas y recargos de las deudas con el BPS: https://impo.com.uy/bases/leyes/17963-2006
- La del propio BPS que ya está (para la cita textual): "El no pago de las obligaciones a la fecha del vencimiento ocasiona
  una multa por mora, cuyo porcentaje está fijado en forma gradual, atendiendo a la demora en la cancelación de las
  obligaciones" y "Los recargos por mora se aplican sobre el tributo impago en forma mensual, capitalizable
  cuatrimestralmente" (https://www.bps.gub.uy/18132/multas-y-recargos-por-mora.html).
No encontré nota de prensa económica específica; Tributo Simple + IMPO alcanzan para lo que afirma el reel (genérico, sin cifras).

## Defectos nuevos
| # | Seg. | Grav. | Qué | Sugerencia |
|---|---|---|---|---|
| N1 | ~39,8-41,3 (Q5, tablero del día 19) | MEDIA | El callback es "Día 19, 9:05." y en el tablero de diciembre que se ve en Q5 quedan **Taller Rolo · IVA · vence 18 → "En curso"** y **Súper Héctor · BPS · vence 17 → "En curso"**: dos obligaciones ya vencidas el día 19, justo en la parte que dice que con el sistema no se pasa nada ("Nada queda de nadie", "Vencidos 0"). Una contadora lo ve. (tres.js l. 571: `estados: ["Presentado ✓", "Presentado ✓", "En curso", "Presentado ✓", "En curso"]`.) | En Q5 ponerlas "Presentado ✓", o cambiar sus vencimientos a días posteriores al 19 (p. ej. 22 y 23) en el tablero de diciembre (tres.js l. 501-503); si cambia el día, que no choque con la planilla de noviembre. |
| N2 | ~39,8-41,3 | BAJA | La segunda línea "Presentado por: Lucas ✓" de la fila de Fernández queda con la base de las letras recortada por el borde de la fila (se lee, pero es el texto que cierra el chiste del "yo"). Más de arte que de guion. | Bajar 6-8 px la línea o agrandar la fila resaltada. |
| N3 | 24,0-26,3 (Q1) | BAJA | El contador arranca en "Sin responsable 2" (plan y guion decían 3 → 0). Es coherente con las filas visibles (2 "Sin asignar"), así que está bien; solo actualizar plan/guion si se quiere. | Nada, o anotar. |
| N4 | ~23,6 y ~30,8 (almanaque de diciembre), estantes "2025" | BAJA | Los biblioratos dicen 2025 y el almanaque de noviembre tiene el layout de 2025; publicado en dic-2026. Los biblioratos pueden ser archivo del año pasado; nadie lo nota en scroll. | Nada, o sacar el año. |

## Verificado sin defecto (r2)
- Cuadro 0: "ESTUDIOS CONTABLES" gigante + "Día 19, 9:05." sobre Adriana con el tubo y la burbuja de Fernández ya en pantalla.
- Dolor con plata: "Fernández, el recargo lo pagamos nosotros." + chip "Multa y recargos de Fernández: $ 7.300 · los paga el estudio".
- Números coherentes entre pantallas: planilla nov (Fernández IVA 18 = YO, BPS 17 = EL OTRO) · celular "15 de diciembre", "vence en 3 días" (18), "IVA · noviembre · vence el 18", "Presentado ✓ 15/12" · comprobante "Presentado 15/12 ✓" · voz "Presentado el quince" · "Belén. El dieciséis." con BPS vence 17 · panel 120+44 = 141+23 = 164; barras 24+70+70 = 164 y 20+62+59 = 141 (13+55+52 = 120). "72 clientes" igual en rótulo de parte 1, panel y descripción.
- Solución ≥ 50 % y entendible: tablero con nombre (Sin responsable → 0), aviso al responsable, En curso → Presentado con comprobante, panel del mes, comprobante enviado al cliente, "Ahora "yo" tiene nombre".
- Cierre: "Comentá / VENCIMIENTOS / y te mando cómo funciona para tu estudio" en pantalla desde ~43,9, en la voz de Adriana y en la línea 1 de descripcion.txt; línea de videollamada antes de los hashtags; última línea chica "Cada vencimiento con responsable, aviso y comprobante · scalerics.com".
- Remates sin sonido: "Yo pensé que vos." ×2, celda "YO", "Depende de quién lo abra.", celda "EL OTRO" + "El otro.". Callback real (misma llamada, mismo encuadre, "¿Y quién me lo presentó?" / "Yo. Lucas.").
- Cartel "Un sistema de vencimientos más tarde…" sin "Scalerics". Tono: nadie queda mal parado; voseo; sin "bot/chatbot"; sin muletillas prohibidas; sin rayas largas; ortografía correcta en todo lo leído (Día, Fernández, ferretería, Belén, dieciséis, presentó, Mío, Panadería, Súper Héctor, Setiembre). Sin marcas reales ni logos de DGI/BPS.
