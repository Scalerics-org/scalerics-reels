# taller-salgo-manana · revisión de sonido, ritmo, guion y datos · ronda 2 (31-12)

Sobre `renders/taller-salgo-manana-final.mp4` (07:19, 15 fps, 52,8 s), cada 0,5 s y cuadro por cuadro en P3, FLOP, rótulo de la plata, celular, tablet, mirada, FLOP final y cierre. Sin Speech-to-Text. Los stems (07:08) coinciden con la mezcla actual (correlación ≥ 0,99). Nadie escuchó el audio con oído humano.

**Total: 0 ALTA · 1 MEDIA · 6 BAJA**

## MEDIA
| # | s | Defecto | Arreglo |
|---|---|---|---|
| M1 | 20,13-22,36 | El rótulo de la plata sigue sin tiempo de lectura (M1 de r1, resuelto a medias). El plano se alargó, pero el rótulo entra más tarde (`T.rot` 20,06): queda entero 2,2 s, antes 2,4. Son ~47 caracteres más la burbuja "Se está bien acá.", que entra en el mismo cuadro: ~29 por segundo, igual que en r1. Es el dolor con su plata. | Escalonar: `T.rot` = 19,65 y la burbuja en 20,10 como está; sumar 0,2 s a P1 y sacarlos de Q3 (39,5-41,66, donde el total ya está quieto 1,5 s). Quedan ~2,8 s sin pasar de 53. |

## BAJA
| # | s | Defecto | Arreglo |
|---|---|---|---|
| B1 | 47,84-48,2 | El FLOP final suena ~0,35 s antes de que se vea la sombrilla (B5 de r1). Funciona como sonido fuera de cuadro: las cabezas giran en 48,0. | Opcional: adelantar el giro de cámara 0,1 s. |
| B2 | 45,34-45,8 | "Ya está." quedó ~2,7 LU debajo de "La mirada es gratis." (era 3,7). Se entiende y tiene burbuja. | Opcional: +1,5 dB. |
| B3 | 46,3-47,3 | "es" de "La mirada es gratis." se oye poco (STT: "la mirada de gratis"). La burbuja lo salva. | Que una persona la oiga antes de decidir otra toma. |
| B4 | 48,3-49,8 | Walter desaparece del general final (estaba al lado de Óscar en 48,1). | Que asome por la izquierda, o dejarlo. |
| B5 | 20,13-22,36 | "9 en la semana:" y "sin cobrar" son lo más chico del rótulo (41 px según las notas): pasa el mínimo de 36, justo. | Con M1 alcanza; si se toca, 46 px. |
| B6 | fuentes.md | Dice que las páginas de la correa se conocen "solo por el resumen del buscador"; la de Autocosmos Colombia se abrió en r1 y respalda la frase. | Actualizar esa línea: queda sin abrir solo Dayco. |

## Ronda 1, punto por punto
**Sonido**
- M1 rótulo de la plata: **a medias** (arriba). M2 tablet: resuelto, todo puesto en 37,87 y 1,65 s de lectura. M3 turno: resuelto, "Reservado ✓" 0,8 s y el turno 2,0 s.
- M4 tics: resuelto, sin picos en la mirada (≤ -30 dBFS). M5 playa: resuelto, olas y gaviota ~5 dB más arriba (~18 LU bajo la voz) y 0,25 s casi mudos (-44 dB) después del corte.
- B1 y B3 ("es", "Se está"): igual, sin toma nueva. B2: a medias. B4 rueda: resuelto (apoya 9,67, suena 9,73). B5: igual. B6 chip de la correa: resuelto, entra con "Llega el lunes.". B7 línea final: a medias, 1,85 s; alcanza. B8: resuelto, boca cerrada. B9: resuelto en el celular y en 22,3; quedan 100 ms a -53 dB en 44,2, que es el corte buscado.

**Guion**
- 1 contador: resuelto, $ 0 a $ 21.600 de a $ 2.400, siempre igual a las tildes. 2 y 5 chip: resuelto, "Antes: lunes 28 de diciembre.". 3 "Aviso automático": resuelto. 4 Carnaval: resuelto.
- 6 "5 días antes de salir", 7 rojo en "no salís." y "el lunes.", 8 descripción, 13 portada: resueltos. 9 fuentes: resuelta la afirmación, falta la nota (B6). 10: igual (B4). 11: aceptado, la tarjeta dice "para tu taller". 12: 52,8 s, dentro del tope de 53.

## Medido
- **Mezcla:** -14,0 LUFS · pico -3,0 dBTP · LRA 9,4 · sin clipping.
- **Voz sobre el resto:** mínimo 8,5 LU aproximados en tramos de 0,5 s (48,0, donde recién empieza la voz) y 9,1 en ventana de 400 ms; mediana 25. Ninguno bajo 6.
- **Clics:** ninguno; los saltos grandes entre muestras son consonantes de la voz (10,6 y 17,1), continuos, no cortes. Los toques del celular (28,71 y 31,15) y la caja (40,4) pican en -14 y -15 dBFS: son golpes a propósito, sobre su acción.
- **Silencio digital:** ninguno, salvo los últimos 30 ms del AAC.
- **Sincronía:** burbujas a un cuadro de la voz, palmada, caídas de P3, FLOP de P4 (16,08 / 16,13) y toques, en su cuadro.
- **Duración:** parte 1 22,36 · cartel 2,63 · parte 2 24,80 · cierre 2,98. **Parte 2 + cierre 27,78 s = 52,6 %.** Total 52,77 s (contenedor 52,80).

## Textos y datos
- Ortografía, tildes, signos y voseo, correctos en todas las pantallas. Sin rayas largas, emojis, "bot", marcas ajenas ni muletillas.
- **Fechas:** 28-12-2026, 4 y 11-1-2027, lunes; 6, miércoles; 8, viernes; 9, sábado. Del 4 al 9, 5 días. "Llega mañana." (martes 5) y "Pronto: miércoles 6" cierran.
- **Cuentas:** 17:30 a 19:00 = 1 h 30; 9 × 2.400 = 21.600 en las dos partes; 2+2+2+2+1 = 9.
- **Entre pantallas:** "Sábado 9" en el chat y en la tablet; lunes 4, 8:30 en el turno y en el chip; matrícula SBC 4127 en todas.
- **Promesas:** la descripción aclara "que aceptaron recibir avisos" y no promete plazos. "17 líneas" contra `medidas.tsv`: coinciden, salvo B3 y "Sí está" por "Se está".
