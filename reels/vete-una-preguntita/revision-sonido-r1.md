# vete-una-preguntita · revisión de sonido y ritmo · ronda 1

Medido sobre `renders/vete-una-preguntita-final.mp4` (15 fps, de revisión) y los stems que ya estaban en `assets/audio/` (no hizo falta regenerarlos). Sin STT y sin Chrome. **Nadie escuchó el audio: todo sale de medidas (nivel, espectro, F0, formantes), de `medidas.tsv` y de cuadros.**

## Alta
Ninguna.

## Media
**M1 · 46,84 · El TOC casi no se va a oír en un celular.** Es el golpe del remate final. El 94 % de su energía está por debajo de 150 Hz (`vel: 0.8` lo baja más), donde el parlante de un teléfono casi no suena; entre 300 y 2000 Hz no hay prácticamente nada. Además queda en -26,9 LUFS, ~15 por debajo de las voces. En el celular quedarían la campanita y el cartel.
Arreglo: sumar una capa de madera con cuerpo en 300-2000 Hz (o `madera-golpe` sin `vel`, con `hp: 200`, si ahí tiene energía) y apuntar a -22/-23 LUFS. Volver a medir por bandas.

**M2 · 13,54 y 48,97 · El mugido llega ~0,3 s después de su burbuja y de la boca.** Los wav arrancan con ~0,25 s de subida lenta: a 13,64 está en -39 dB y llega a su nivel (-20) recién a 13,82. El segundo llega a 49,29 y se corta a 49,57: suena pleno solo ~0,25 s de sus 0,6, y queda en -20,8 LUFS (el primero, -18,1).
Arreglo: `desde: 0.2` en los dos, con la misma `dur` (el sostenido alcanza: 1,45 s y 0,75 s del archivo).

**M3 · 26,98 · "Para eso hay turno." (b11): el "hay" casi no está.** Entre la "s" de "eso" y la "t" hay solo ~0,11 s de voz y el primer formante nunca pasa de ~465 Hz: hay "o" e "i", pero no una "a" abierta. Coincide con lo oído: "para eso y turno". Es la frase que presenta la solución; la burbuja la salva sin sonido.
Las otras no son mejores: a "para eso y tú", c "para eso y turna" (tampoco tiene la "a"), d "paraíso y turno". De las cuatro, la b es la menos mala.
Arreglo: una toma nueva de esa sola línea (p. ej. "Para eso, hay turno.") y medirla una vez.

**M4 · 28,79 · "¿Ya?" (gr12, toma a) tiene dos sílabas.** La vocal sube de 181 a 326 Hz (buena pregunta), cae a -34 dB a 0,36 s y vuelve de 0,40 a 0,50 s, otra vez "a" y grave (175 a 144 Hz): "¿Ya… a?". El STT no lo distingue.
Arreglo: quedarse con los primeros 0,36 s de la toma a (fundido de 25 ms). La b es limpia pero cae (307 a 247 Hz): menos pregunta. Ahorra ~0,2 s.

**M5 · 36,56-38,06 · La tablet de "Las de Coco" no da tiempo a leerse.** 14 palabras en 1,5 s, y "Hay que verlo", que explica el "Esa la quiero ver.", se ve 0,68 s.
Arreglo: +0,4 s a `T.q3b`, con el tercer renglón en el mismo momento (~1,1 s visible).

**M6 · 41,47-42,79 · La fila de Walter en Q4 se ve 1,3 s.** Son 8 palabras y cifras ("18:50 · Walter · una vaca" / "Turno presencial, jueves 10:00") y preparan el "Tiene turno.". Compite con "Cobrado", que entró 0,56 s antes.
Arreglo: +0,3 s a `T.q5`.

Duración: hoy 52,47 s, sobre el tope de 52 del plan. M5 y M6 suman 0,7. Para compensar: 0,2 de M4 y ~0,3 de "Reservada y pagada" (32,10-33,26, se lee de sobra). Queda en ~52,7: si el tope es firme, sacar "Come bien." (salida prevista en el plan).

## Baja
- **24,2-24,62 · cartel:** entra con la voz, pero "más tarde…" se ve entero ~0,4 s y se desvanece mientras la voz todavía cierra "tarde" (~24,65). +0,15 s al cartel si hay margen.
- **29,54-31,5 · Q2:** 19 palabras y cifras en 2,56 s y casi 2 s sin que nada cambie hasta el dedo. "10 minutos · $ 500" se lee; la letra chica, justo. Un pop de "Hoy, 18:10 ✓" a ~30,5 lo resuelve sin alargar.
- **29,4-33,7 · música:** 4,3 s sin voz, con todo entre -31 y -36 LUFS, ~20 por debajo de las voces. Cumple el techo, pero es el hueco más largo. No subiría nada sin que alguien lo oiga.
- **41,0 · ding:** -30,3 LUFS, 0,7 sobre el techo.

## El mugido contra las voces
**-18,1 LUFS queda bien; no lo bajaría.** Está ~6-7 LU por debajo de las voces (-10,8 a -12,8), sin música ni voz encima, y termina ~0,15 s antes de "Walter.". El 86 % de su energía está entre 300 y 1200 Hz: se oye en un celular. No asusta por nivel; si a quien lo escuche le parece tímido, hay margen hasta -15. Lo que hay que arreglar es la entrada (M2).

## Tomas dudosas
| línea | veredicto |
|---|---|
| "Es de mi cuñado." (w8) | **dejar la b.** Hay vocal antes de "de" y no se ve la "s" (aspirada o perdida). La a se oyó "de mi cuñado" y la c "cuñada" |
| "Traelo mañana." (i14) | **dejar la d.** La "e" dura ~0,1 s y lleva el pico de tono (hasta ~350 Hz, contra ~260 en la "a"): apunta a "traÉlo". No es concluyente: que alguien la oiga. El recorte no toca la "T" |
| "Por ahora." (g3) | dejar la d: el STT la oyó bien |
| "Walter. Es una vaca." (i7) | dejar la b: la a se oyó "bata" |
| "No pasa." (b18) | dejar la b: la a se oyó "ropas" |
| "Comentá" (i19) | las dos se oyen "Comenta"; que alguien la oiga |

## Está bien (medido)
- Integrado -14,0 LUFS, pico real -4,2 dBTP, sin recorte. Audio del mp4 alineado con la mezcla (0 ms).
- Voz sobre el resto: mínimo 12,6 LU en ventanas pareadas, mediana 23,9 (5,2 con el criterio de máximos del tramo, que compara instantes distintos). Voces entre -10,8 y -12,8 LUFS; "Que pase.", -15,6, de lejos a propósito.
- No se detectaron clics. Los tres recortes internos (i7, i14, gr15) caen en silencio.
- Pausas: 0,40 s antes de "Por ahora." · 1,26 s entre la entrada de la vaca y el MUUU, con la música cortada (~-55 dB) · 0,52 s antes de "Es de mi cuñado." · 0,40 s antes de "Tiene turno." · 1,24 s entre el TOC y "No pasa.".
- Cartel: "de" y "más" entran con la voz (diferencia ≤ 0,05 s).
- Mensajes, toque, tildes, renglones de la plata y TOC, programados sobre su acción y coherentes con los cuadros mirados (el mp4 es de 15 fps: repetir a 30). No falta ningún SFX en acciones visibles.
- El rótulo de la plata dura 2,28 s y "$ 3.000" 1,64 s. Cierre de 2,88 s.
- Burbujas iguales al guion. Ningún plano pasa 3 s sin un cambio.
- "Oyó": aparte de las tomas de arriba, todo coincide con el guion.
