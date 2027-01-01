# tienda-por-privado · revisión de sonido y ritmo · ronda 1 (01-01)

Sobre `renders/tienda-por-privado-final.mp4` (15 fps, 52,9 s; el audio coincide con `mezcla.wav`, desfase 0) y los stems. Sin Speech-to-Text: el "oyó:" sale de `partes/rec/medidas.tsv`. Es medición, espectro y cuadros: **nadie escuchó el audio con oído humano.**

**Total: 0 ALTA · 2 MEDIA · 9 BAJA**

## MEDIA

| # | s | Defecto | Arreglo |
|---|---|---|---|
| M1 | 38,36-38,58 | **Toma más riesgosa: "Pao, ¿y estos nueve?" (14-a).** Entre "Pao" y "nueve" hay solo ~0,12 s de voz, y ninguna ese (sin energía sobre 4 kHz, que en las otras tomas de Mica sí está): "y estos" está comido. El STT oyó "fiesta 9". Es la pregunta que presenta los nueve pedidos; la salva la burbuja. En 14-c y 14-d el STT sí oyó "Y estos…" (y después "puede" / "muebles" por "nueve"), y en 14-c el tramo de "y estos" es más largo (~0,4 s). | Sin toma nueva ni STT: en `procesar.sh`, `v 14-mica-c mi14 1.08 0.42:0.58:0.08` (~1,34 s, igual que ahora). Oído humano para confirmar "nueve". |
| M2 | 49,83-50,05 | **El remate final no respira.** Entre el final de "¡No te creo!" y "Comentá" quedan 0,22 s, con corte y música nueva en el medio (49,97). Se pisa la risa. Mismo caso que el M3 de `parrilla-diez-minutos`. | `T.c = fin("pa19") + 0.4` (+0,24 s), con Walter y Mica quietos con la oreja en la tela. Se recupera ~0,11 s en la pausa de 0,24 s entre "Comentá" y "PRIVADO" (50,48-50,72): recorte `0.47:0.71:0.12` en la 20-a, **y el mismo recorte en la lista de `esc(...)`** para que `T.palabra` no se corra. Total ~53,0 s (en el tope); cierre ~2,8 s. |

## BAJA

| # | s | Defecto | Arreglo |
|---|---|---|---|
| B1 | 3,30-3,65 · 11,82-12,20 | El "Mil" del susurro: el STT no lo oyó en ninguna de las dos tomas susurradas (03-d, 03-k: "quinientos noventa"). En el espectro hay una sílaba entera de ~0,35 s antes de "quinientos", y las burbujas lo dicen. | Oírlo una vez. No regenerar por esto. |
| B2 | 9,61-9,71 | "No te puedo decir." es un remate y Paola contesta a los 0,10 s. | Si sobra tiempo, `T.pa2b` + 0,15 s. |
| B3 | 18,84-18,96 | Entre "Trabajás acá, Mica." y "Y nunca me lo dijiste." hay 0,12 s: el silencio incómodo es parte del chiste. | Si sobra tiempo, +0,15 s en `T.mi9`. |
| B4 | 0,84 · 9,61 · 26,18 | "¿Cuánto sale?" (g1, dos veces) y "No te puedo decir." terminan con la vocal todavía a -22/-25 dB y caen a cero en 40 ms; la toma ya viene así. Puede sonar seco, sobre todo en 26,18, que queda al aire. No hay clic. | `fin: 0.09` en g1 y g6. |
| B5 | 7,40 · 14,24-15,71 · 16,12-16,44 · y cada cortina | Pasos y aros: picos muy cortos de -12 a -17 dBFS sobre un fondo de -30 a -36 dB RMS. El techo por LUFS no los ve. En 14,24-15,71 son ocho pasos iguales cada 0,21 s para tres personas que se van. | `lp: 3500` y 3-4 dB menos de pico en los pasos; cadencia un poco irregular en P3v. |
| B6 | 22,47-22,97 | El stinger antes del cartel queda en ~-34,6 LUFS, ~20 LU debajo de las voces: como golpe de remate casi no pega. | Subirlo hasta el tope de la casa (-31 LUFS). |
| B7 | 12,5-13,5 · 28,0-29,0 · 43,5-45,0 | `calle.wav` trae una oleada por debajo de 20 Hz (-25 a -29 dB RMS) que vuelve en cada vuelta del loop de 15,5 s. No se oye en un celular, pero hace trabajar al compresor y al limitador. | `hp: 60` en la calle y en el aire. |
| B8 | 28,15-29,15 | La pantalla de envío / retiro dura 1,0 s, y las dos opciones sin elegir 0,46 s. Se entiende "Retiro ✓"; el resto no se llega a leer. | Sin costo: adelantar `T.ent` no se puede sin pisar la ficha; si se toca Q1, pasarle 0,2 s del "Pagado" (1,4 s). |
| B9 | 14,04-15,96 | El rótulo de la plata: ~50 caracteres en 1,92 s (26/s). "$ 14.310" se lee; la cuenta de abajo, justo. Cumple el mínimo del plan (1,9). | Dejarlo; no acortarlo para pagar otros arreglos. |

## Tomas, de más a menos riesgo

14-a (M1) · 03-d, el "Mil" (B1) · 08-b "Trabajás acá, Mica" (oyó "trabajás acamica": en el espectro están todas las sílabas, sin pausa en la coma) · 16-a (oyó "me la regaló yo": ¿"regalo" o "regaló"? el STT no alcanza para decidir; oírla) · 10-c (oyó "lo dice", sin el "¡Ah,", que en el espectro está) · 20-a (oyó "comentar privado", lo de siempre). El resto coincide con el guion.

## Lo que está bien (medido)

- **Mezcla final:** -14,0 LUFS, pico real -3,2 dBTP, LRA 4,1, sin clipping.
- **Voz sobre el resto:** mínimo 12,7 LU (12,5 con máximos del tramo), mediana 21,7. Ningún tramo de 0,5 s bajo 6. Líneas entre -11,1 y -13,3 LUFS; el susurro, -11,5. Sin voz, máximo -31,1.
- **Cortes de la música:** al pasar la cortina (2,66), en los oídos (11,72), al mirar a los lados (20,43) y en la pausa de "¿Cuántos?" (45,90).
- **Silencios de los remates:** Graciela antes de "No te puedo decir." 0,54 s · Paola mira a los lados 0,72 s · "¿Se puede decir?" 0,78 s · antes del último "Te lo digo por privado." 0,83 s.
- **Sincronía:** burbujas 0,04 s antes de la voz, y las partidas ("Lo pienso.", "Hoy cumplo años.", "¿Cuántos?", "Mil… / quinientos… / noventa.") cambian en su sílaba. La tela suena al abrir y al cerrar en su cuadro las cuatro veces; también los toques del celular, los dings de "Pagado" y de la tablet, la etiqueta que gira y la campanita. No falta ningún efecto importante.
- **Ritmo:** ningún tramo de más de 3 s sin un cambio en pantalla (Q4 son 8,1 s en el mismo encuadre, con cinco burbujas, la pausa y la cortina). Cierre 2,9 s. Parte 2 + cierre 52 %. Total 52,9 s.

Cuadros y scripts: `renders/rev/sonido/`.
