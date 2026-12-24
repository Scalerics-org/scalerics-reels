# dist-el-sobrino · revisión de sonido, ritmo, guion y datos · r2 (24-12)

Sobre `renders/dist-el-sobrino-final.mp4` (52,8 s, 15 fps), stems, código y cuadros cada 0,4 s, más tiras cuadro por cuadro en 14,8-17,4, 35,1-37,9 y
40,3-41,7. Nadie escuchó el audio: es medición. No se llamó al STT.

**Veredicto: 0 ALTAS · 0 MEDIAS nuevas · 1 MEDIA de r1 parcial (el oído de "Comentá") · 5 BAJAS. Por sonido, guion y datos se puede entregar.**

## Mediciones
- -14,0 LUFS · pico real -2,7 dBTP (las notas dicen -3,7: dato viejo o mal copiado, igual cumple) · sin aplanado · LRA 5,5.
- Voz contra resto en tramos de 0,5 s: mínimo 11,6 LU, mediana 23,5. Máximo sin voz -31,8 LUFS.
- Tomas: ninguna termina cortada; todas caen a -38 dBFS o menos en los últimos 20 ms. Niveles de -9,4 a -12,6 LUFS (3,2 LU; en r1, 5,3).
- Pausas (habla a habla): "No me acuerdo." 0,93 s · "Avanzamos." 1,30 · "¿Quién habla?" 1,05 · "¿Y a quién llamamos?" a "Uh" 1,34 con el calendario adentro.
- Las burbujas entran con su voz (≤ 0,1 s antes) y las de dos tiempos caen con la segunda frase. La de 13 entra con el corte, 0,14 s antes de la voz.
- Parte 2 + cierre 28,86 s = 54,7 %.

## Defectos de r1
| r1 | estado | qué se ve o se mide |
|---|---|---|
| Sonido A1 / guion M3, la plata | resuelto | $ 780.000 está 2,37 s y $ 90.000 1,33 s, apilados |
| Sonido M1, "Error siete." cortado | resuelto | 05-e termina a -43 dBFS |
| Sonido M2, "Comentá" | **parcial** | 24-c dio otra vez "comentar" en el STT; la tarjeta lo muestra bien. Falta un oído |
| Sonido M3, "Uh. Rafa." | resuelto | 0,40 s de silencio entre las dos; burbuja en dos tiempos |
| Sonido M4, ding sin acción | resuelto | el tilde aparece en 36,4 con el ding |
| Sonido M5, la regla | resuelto | plano de 2,62 s; los cuatro renglones, ~2,3 s |
| Guion M1, "A nadie." | resuelto | sacada; la pregunta dispara el calendario |
| Guion M2, horas | resuelto | "11:30." y "hoy 11:10" |
| Guion M4, parecido a la-bomba | resuelto | "Berlín, 13:00." en chip, descripción, guion, plan y fuentes |
| Guion M5, "facturación" | resuelto | "pedidos, precios y reglas en un solo lugar" |
| Bajas de sonido | resueltas, salvo dos | siguen el stinger y el cierre (abajo) |
| Guion B1, B3, B6, B9 | resueltas | lunes 28; flete arriba del total; chip sin pisar "Fideos"; "¡" separado de la "A" |
| Guion B2 | sigue | ver BAJAS |
| Guion B4 | sigue, menor | no se ve quién toca; el panel lo aclara: "Rubén · oficina: facturó el 0418" |
| Guion B5 | resuelta | Nico mira hacia el monitor al preguntar |
| Guion B7 | parcial | 20 rehecha; 21 no cambió ("qué errores" suena igual); 24, arriba |
| Guion B8 | sigue | 52,8 s |

## BAJAS
1. **21,24 s · stinger tras "Avanzamos."**: con pasaaltos de 400 Hz (parecido a un celular) sigue a -42/-48 dBFS; los +3 dB no se notan ahí. Subirlo 3 dB más
   sin pasar -31 LUFS, o cambiarlo por uno con más medios. Solo audio.
2. **49,09 s · `ding.mp3` cuando Rubén y Nico se miran**: no corresponde a nada en pantalla y puede leerse como una notificación. Sacarlo. Solo audio.
3. **0-4,4 s · "CUMPLE RAFA" se lee en la pared desde el cuadro 0** y adelanta el "¡Te acordaste!". Pide render; el plan lo quería como detalle para el que lo ve otra vez.
4. **49,59-52,8 s · cierre de 3,21 s**, 0,2 sobre los 3 pedidos. Aceptable: la voz ya va a ×1,17, no acelerarla más.
5. `assets/personajes.js` l. 74 todavía dice "vive en Barcelona" (comentario, no se ve).

## Datos y textos leídos en cuadro
- 14.400 + 13.800 + 13.500 = 41.700 · 26 × 30.000 = 780.000 · 3 × 30.000 = 90.000 · contador 3/90.000, 7/210.000, 11/330.000, 15/450.000, 19/570.000, 22/660.000.
- Flete "sin cargo" en la factura y "Desde $ 30.000" en la regla: coinciden. 28-12-2026 es lunes. 9:00 en Montevideo = 13:00 en Berlín. A las 11:30, en Berlín son
  las 15:30: el sol en la ventana sirve.
- Ortografía, tildes, signos de apertura y voseo, bien. Sin marcas, "bot", rayas largas ni emojis. El cartel no dice Scalerics.
- No se promete nada fuera de la lista: es un sistema de gestión a medida. No se habla de soporte, de que no falle, de DGI ni de plazos.
- RAFA está en la voz, en la tarjeta y en la primera línea de la descripción; la videollamada, en la descripción. Portada correcta.
