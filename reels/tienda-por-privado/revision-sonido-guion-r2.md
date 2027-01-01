# tienda-por-privado · revisión de sonido y guion · ronda 2 (01-01)

Sobre `renders/tienda-por-privado-final.mp4` (53,0 s, 15 fps; el audio es `mezcla.wav`, desfase 0), cada 0,5 s y por cuadro en 3,2-4,2 · 11,0-13,2 · 31,4-31,9. Sin Speech-to-Text. Es medición, espectro y cuadros: **nadie escuchó el audio con oído humano.** Scripts y cuadros: `renders/rev/sonido-guion-r2/`.

**Total: 0 ALTA · 1 MEDIA · 7 BAJA**

## El "Mil" del susurro: está y tiene nivel
- **Está** en 3,31-3,69 y en 11,85-12,23 (`mil_mix.png`): un ataque, ~0,25 s de "i" (ruido en 3,2-4,0 kHz, la misma banda que la "i" de "quinientos") y la bajada a ~2,6 kHz que corresponde a la "l". Es una sílaba entera, separada de "quinientos".
- **Nivel:** -14,8 dB RMS, contra -15,3 de "quini", -17,4 de "entos" y -15,4 de "noventa". Es la sílaba más fuerte de la frase. Simulando un celular (solo sobre 400 Hz): -14,9; el "¿Cuánto sale?" de Graciela da -17,6 y el "Mil" de Walter -23,1. El resto de la mezcla está ~27 dB abajo.
- **La salvedad:** la "m" casi no existe, tampoco en la toma original (`orig_d.png`: ruido casi mudo antes del ataque). Puede sonar "il". Es lo más probable para explicar que el STT no lo escribiera, y subir volumen no lo cambia. La burbuja lo dice las dos veces y la boca se abre en la sílaba. **No hay que tocarlo más;** si alguien lo escucha antes de publicar, que sea esto.

## MEDIA
| # | s | Defecto | Arreglo |
|---|---|---|---|
| M1 | 14,0-15,9 | **"9 en la mañana, sin el precio" se puede leer como una hora** ("9 de la mañana"). Los rótulos anteriores son horas ("Martes, 10:00.", "11:30."), y el chip "11:30." ya no está: solo se ve 0,56 s (11,18-11,74). Es la única plata del dolor y hay 1,9 s para leerla. | `ROT.plata` (`partes/src/06-escena.js:13`), primer renglón: **"Esa mañana, 9 sin el precio"** (un carácter más; controlar el ancho, o bajar de 56 a 54 px). |

## BAJA
| # | s | Defecto | Arreglo |
|---|---|---|---|
| B1 | 11,18-11,74 | El general de la fila quedó en 0,56 s: ocho caras y un chip nuevo. Se entiende el amontonamiento; la hora, apenas. | Dejar el chip "11:30." también en 13,96-15,98. No cuesta tiempo. |
| B2 | 30,4-31,9 | En el encuadre madre, la etiqueta queda al ras del borde izquierdo, y Paola tapa el final de "privado" y del "$ 1.590" al girarla (`gira.png`). Lo salva el inserto de 31,9. | Correr la mesita ~10 cm a la derecha o a Paola, si arte también lo marca. |
| B3 | 5,42-5,50 | Entre el susurro y "Gracias." hay 0,08 s: Graciela contesta antes de haber recibido el precio. | +0,12 s en `T.g4`, sacados del aire de 6,92-7,22. |
| B4 | 35,28-35,38 | "¿Se puede decir?" es un remate y Paola contesta a los 0,10 s. | Si se toca Q2b: +0,12 s en `T.pa13`; hay 0,56 s libres antes de Mica. |
| B5 | 22,6-23,1 | El stinger subió a -33,1 LUFS (estaba en -34,6); sigue 2 LU bajo el tope de la casa. | `extra: 5.5`. |
| B6 | 1,5-2,6 · 14,2-16,5 · 47,2-48,2 | Los pasos siguen con picos de -12 a -15 dBFS, pero ahora son graves (~200 Hz), no chasquidos: en un celular casi no molestan. | Dejarlo. |
| B7 | `guion.txt` | Dice "0,7 s" para el general de la fila; son 0,56. | Solo el texto. |

## Ronda 1, punto por punto
**Sonido**
- M1 "¿y estos nueve?": **arreglado.** Toma 14-m (STT: "pao y estos 9"); en el espectro están los cuatro tramos. La ese es débil.
- M2 remate final: **arreglado.** 0,53 s de silencio de voz entre "¡No te creo!" (49,75) y "Comentá" (50,28). La pausa "Comentá / PRIVADO" quedó en 0,11 s, sin corte brusco.
- B1 "Mil": **resuelto en nivel** (arriba). · B2: **arreglado**, 0,25 s. · B3: **arreglado**, 0,27 s.
- B4 colas de g1 y g6: fundido más largo aplicado (`fin: 0.09`); g1 sigue a -15 dB justo antes de caer. Sin clics. Aceptable.
- B5 pasos: **parcial** (B6). · B6 stinger: **parcial** (B5).
- B7 graves de la calle: **arreglado en lo que importa**: bajo 20 Hz, máximo -36 dB (antes -25).
- B8 envío / retiro: sigue en ~1,1 s; ahora el rótulo acompaña. Aceptado. · B9: el rótulo se acortó; ver M1.

**Guion**
- 1 el "9": **arreglado a medias**: dice que es de toda la mañana, pero abrió M1.
- 2 "Precio, envío y stock / sin preguntar": **arreglado**, 27,26-29,41, con la ficha a la vista hasta 28,2.
- 3 "Mil": arriba. · 4 Walter a las 11:30: **arreglado.** · 5 etiqueta adentro: **arreglado.**
- 6 etiqueta que gira: **arreglado**; "Precio por privado" → "$ 1.590" cuenta el cambio sin palabras.
- 7 "nueve": **arreglado.** · 8 rubro sobre un local físico: queda, como se acordó.
- 9 y 10 portada: **arreglados**; la fecha no pisa la etiqueta y el índice está sobre los labios.

## Lo que está bien (medido)
- **Mezcla:** -14,0 LUFS, pico real -3,1 dBTP, LRA 4,0, ninguna muestra al tope.
- **Voz sobre el resto:** mínimo 11,2 LU (10,3 con máximos del tramo), mediana 21,6. Ningún tramo bajo 6. Líneas entre -11,1 y -13,1 LUFS. Sin voz, máximo -31,1.
- **Silencios de los remates:** antes de "No te puedo decir." 0,57 s · antes de "¿Se puede decir?" 0,80 s · después de "¿Cuántos?" 0,88 s.
- **Cierre** 2,81 s. Parte 2 + cierre, 52 %.
- **Cuentas:** 9 × 1.590 = 14.310 ✓ · 8 envíos + 1 retiro = 9 cajas ✓ · retiro sin costo, total $ 1.590 ✓ · días y horas ✓.
- **Textos:** burbujas, pantallas, tarjeta, portada y descripción sin errores de ortografía ni de voseo, e iguales al guion. "PRIVADO" no está en otra descripción. Sin marcas en el video ni afirmaciones sin fuente.
- **Sin sonido** se entiende entero. **Un dueño se lo manda a otro:** sí; el final de la edad sigue siendo lo mejor.

**Veredicto:** se puede entregar con M1 corregido. No hacen falta voces nuevas.
