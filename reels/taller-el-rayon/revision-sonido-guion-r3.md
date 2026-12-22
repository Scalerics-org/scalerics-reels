# taller-el-rayon · revisión SONIDO, RITMO, GUION Y DATOS · ronda 3 (22-12)

Revisor independiente: no construí el reel y no arreglé nada.

**Material revisado:**
- `renders/taller-el-rayon-final.mp4`, de las 10:27: 53,31 s de audio y 53,30 s de video.
- `assets/audio/stem-voz.wav` y `stem-resto.wav`, de las 08:59. Son los de la mezcla que usó ese render: `mezcla.wav` da los mismos -14,1 LUFS que el mp4.
- `assets/tiempos3d.js`, `partes/rec/medidas.tsv` y `stt-uso.tsv`.

**Lo que no corrí:** `tiempos.mjs`, `medir-tomas.sh` y Chrome.

**Cómo medí:**
- **Voz contra resto**, por dos caminos:
  - Sobre el mp4: voz = mp4 − resto (resta de potencias), con momentánea de 400 ms cada 0,1 s.
  - Por stems: RMS en tramos de 0,5 s, con pasa-altos de 100 Hz.
  - En los dos casos le sumé al resto la ganancia de `ganancia.txt` (+1,2 dB).
- **Cuadros:** cada 0,5 s (hojas 0-8) y tiras a 10 fps en Q1t (33,0-34,0), en el cierre (50,2-50,8) y en la reserva. Saqué a resolución completa el chat (35,1) y la portada.

Todos los temporales están en `/tmp/claude-0/rev/taller-el-rayon-sg-r3/`.

**Veredicto: pasa. No encontré ningún defecto de gravedad alta ni media.**
- Lo de la r2 quedó corregido: el rótulo de Q1t, "Ah.", los whoosh de los insertos, la luz de reserva y los textos viejos de "6 fotos".
- La duración sigue en 53,3 s, como en la r2.
- Lo nuevo es todo bajo (ver abajo).

## Números

| Medida | Valor | Vara | |
|---|---|---|---|
| Integrada (mp4) | -14,1 LUFS | -14 | pasa |
| True peak / sample peak | -2,8 / -2,75 dBFS | ≤ -1,5 | pasa |
| Clipping | flat factor 0 | 0 | pasa |
| LRA | 7,5 LU | — | — |
| Voz sobre resto, sobre el mp4 (momentánea, tramos de 0,5 s con voz > -30) | **mínimo 15,2 LU** (50,4, ataque de "Comentá"), mediana 24,7. Siguen 16,5 (narrador, 23,4) · 16,8 (o7, 13,0) · 16,9 (nar/o13) · 17,8 | ≥ 6 | pasa |
| Voz sobre resto, por stems (RMS de 0,5 s, voz > -32) | **mínimo 13,6 LU** (22,5, la cola de "estaba." de m11), mediana 25,3 | ≥ 6 | pasa |
| Máximo sin voz | **-31,2 LUFS** en 34,6 (vibración + notificación). Después, -31,7 en 37,3 (ding) | ≤ -31 | pasa por 0,2 (igual que en la r2) |
| Resto bajo la voz | Máximo -30,6 en 14,2: la cama llena bajo o7/w8, con la voz 17 LU arriba. Es cama, no un efecto | — | ok |
| Duración | 53,30 s · parte 1 0-23,20 · cartel 23,20-26,18 (2,98) · parte 2 26,18-50,32 · cierre 50,32-53,30 (2,98) | ~45 s con diálogo | a medias (sin cambio) |
| Solución (parte 2 + cierre) | 27,12 / 53,30 = **50,9 %** | ≥ 50 % | pasa |
| Palabras | 92 en 21 parlamentos (partes/*.txt) | ≤ ~120 | pasa |
| Pausa antes de "los tenés puestos" | 0,90 s (w8 termina en 14,81 y m9 entra en 15,71), más la pausa interna de m9: "Walter…" sola entre 15,5 y 16,6 | ≥ 0,8 | pasa |
| Pausa antes de "…Qué buena foto." | 0,72 s (o17 termina en 42,73 y w18 entra en 43,45) | ≥ 0,6 | pasa |
| Inserto de la llave | 19,43-20,63 = 1,20 s, con el chirrido en 19,55 | ≥ 1,0 | pasa |
| Cierre | 2,98 s. La voz termina en ~53,15 y el resto cae a -58 en 53,25: 0,1-0,15 s de cola, sin corte | ≤ 3 | pasa |
| Plano más largo | P3, 11,72-14,89 = 3,17 s. El rótulo entra en 13,35. Todos los demás duran ≤ 2,9 | ≤ 3 | pasa con lo justo (aceptado desde la r1) |
| STT | `stt-uso.tsv`: 42 renglones (42 tomas, una medición cada una). El último es de las 03:26: **no hubo llamadas nuevas en la r2 ni en la r3** | ≤ 300 s | pasa |

**Pico de momentánea por línea (mp4, LUFS):**
- w1 -11,9 · o2 -11,9 · w3 -11,3 · w4 -11,1 · o5 -13,5 · w6 -13,6 · o7 -10,3
- w8 -12,9 · m9 -11,1 · **w10 "Ah." -14,4** · m11 -11,2 · nar -11,0 · o13 -11,9 · o14 -12,2
- m15 -11,6 · w16 -13,6 · w1b -12,0 · o17 -12,4 · w18 -11,4 · m19 -11,2 · w20 -13,2 · o21 -11,8

Integrada por línea, en ventanas de ≥ 0,45 s: van de -12,6 a -14,7, y "Ah." queda en -14,4, dentro del rango.

## Estado de lo de la r2 (revision-sonido-guion-r2.md)

| # | Defecto | Estado | Nota |
|---|---|---|---|
| N1 | El rótulo de Q1t tapaba "Enviar / Enviado ✓" | **corregido** | El rótulo está hasta ~32,9 y va debajo del botón, sin taparlo. "Enviar a Walter" se ve libre entre 33,0 y 33,5. "Enviado ✓" se lee entero entre 33,6 y 33,9 (tira a 10 fps). |
| N2 | Textos viejos en los docs | **corregido** | guion.txt sin el segundo "¿Y quién lo dice?", con "5 fotos" y la duración real. `fuentes.md:27` y `plan.md` dicen "5 fotos = 4 lados + tablero". Quedan detalles de puesta viejos (ver R3-3). |
| N3 | Sin whoosh en los insertos del dedo | **corregido, pero casi no se oye** | `gen.mjs:323` y `:382` ponen whoosh a -50 en 0,81 y 39,72. En el resto apenas suben 2-3 dB sobre la neumática (-40/-45). Ver R3-2. |
| N4 | La burbuja tapaba "Orden 1.671" | corregido | En 41,0-41,5 se ve "Orden 1.671 / SBC 4127 · Walter" debajo de "Estaba.". En 42,0-42,5 la burbuja de dos líneas roza el título pero se lee. |
| N5 | El dedo tapaba "8:41" | corregido | 36,0: "Confirmado ✓ 8:41" se ve entero. |
| N6 | Notificación a -31,2 | igual | Sigue a -31,2 y pasa por 0,2. |
| r1 #3 | "Ah." bajo | **corregido** | Subió a 7 dB (`gen.mjs:349`). El pico momentáneo pasó de -15,3 a -14,4. Queda ~1 LU debajo de "Confirmo." (w16, otro monosílabo) y 2-3 LU debajo de las líneas largas de Walter. Para un "Ah." chiquito está bien: se oye claro, la voz queda 24 LU sobre el resto y el plástico de los lentes no lo pisa. |
| r1 #1 | Duración | a medias, sin cambio | 53,3 s. Recortar baja la solución del 50 %. No bloquea. |
| — | Luz de reserva (el `g.add` comentado) | **corregido** | 8,5-9,0: el surtidor se prende junto a la aguja en E, con el tic y el glitch en 8,43 (pico de -34 en el resto). El color es amarillo-ámbar, no naranja, pero se lee como luz de reserva. |
| — | "Ah." +3 dB, insertos más arriba, la llave en P3k, la tablet en Q4w | ok | En 19,0 Walter tiene la llave a la vista antes del inserto. En 43,0-44,0 la tablet se ve junto a la cara de Walter (chica, pero es la misma comparación que ya se leyó en 41-42). |

## Texto en pantalla (cuadros cada 0,5 s)

**Todo bien escrito, en orden y cerrando entre sí.**

**Parte 1:**
- 0-1,5: "TALLERES MECÁNICOS" y "Viernes, 18:10.". El rubro está desde el cuadro 0.
- Burbujas: "Óscar." → "Óscar. / Este rayón no estaba." → "Ese rayón / ya estaba, Walter." → "¿Y quién / lo dice?" → "¡Y lo dejé con / medio tanque!" → "Entró en reserva." → "Y en la guantera / dejé unos lentes." → "Está bien, Walter. / Lo pago yo." → "¿Y los lentes?" → "Walter…" → "Walter… / los tenés puestos." → "Ah." → "Jefe…" → "Jefe… / ese no estaba.".
- Hoja de ingreso: "Matrícula: SBC 4127 · Cliente: Walter · Trabajo: service", con Rayones, Nafta, Objetos y Firma vacíos y el círculo de mate.
- Rótulo rojo: "Pintado de la puerta: $ 9.500 / Medio tanque: $ 1.900 / Fotos del ingreso: 0".

**Cartel:** "Una recepción / con fotos / más tarde…". No dice Scalerics.

**Parte 2:**
- "Lunes, 8:30." · "Antes de entrarlo, le damos la vuelta." · "Rayón atrás. Foto." · "Reserva. Foto.".
- Orden: "Recepción · Orden 1.671 / SBC 4127 · Walter · lun 8:36", Frente/Atrás/Izq./Der., "Rayón · puerta trasera izq.", "128.450 km", "Nafta: reserva", "Adentro: cargador · paraguas", "Lentes de sol: no · los tiene puestos", "Enviar a Walter" → "Enviado ✓".
- Rótulo: "Fotos, kilómetros, nafta / y lo que queda adentro".
- Chip "Lunes, 8:41.".
- Chat de "Mecánica Óscar": "Hola Walter. Así recibimos tu auto:", 4 miniaturas, "Rayón puerta trasera izq. (marcado)", "128.450 km · Nafta: reserva", "Adentro: cargador, paraguas", "8:36", [Confirmo] [Hay algo distinto] → "Confirmado ✓ 8:41". Después, la burbuja "Confirmo.". El chat tiene ~34-40 px a resolución completa.
- Tablet: "Enviado por WhatsApp · 8:36" → "Confirmado ✓ por Walter lun 8:41".
- Panel: SBC 4127 · Walter · 5 fotos · Confirmado 8:41 ✓ / SAF 2290 · Graciela · 5 fotos · Confirmado 9:05 ✓ / SDA 6182 · Daniel · 5 fotos · Esperando confirmación → Confirmado 9:20 ✓.
- Rótulo: "Cada auto, como entró, / confirmado por su dueño".
- Callback: "Viernes, 18:10.", la comparación "Orden 1.671 · Entrada lun 8:36 / Salida vie 18:10 · Confirmado por Walter lun 8:41 ✓", "Estaba. / Lo confirmaste vos.", "…Qué buena foto.", "Walter. / Foto de salida.", "Con el botón, mejor.", "Pintado que pagó el taller: $ 0".

**Cierre:** "Comentá / RAYÓN / y te mando cómo funciona / para tu taller" desde 50,4. Desde 52,0, "Cada auto recibido con fotos / y confirmado por WhatsApp / scalerics.com".

**Datos que cierran en todas las pantallas:** SBC 4127, orden 1.671, 128.450 km, las horas (8:30 → 8:36 → 8:41, vie 18:10, 9:05 y 9:20) y las 5 fotos (4 lados + tablero).

**Lo que no aparece:** rayas largas, "bot", "agente de IA" ni marcas. WhatsApp se nombra solo como canal, igual que en la serie.

**Guion contra fuentes:** `fuentes.md` respalda la única cifra externa (la nafta: $ 87-90 por litro × ~22 l ≈ $ 1.900). El resto está declarado como del caso. La descripción no promete nada fuera de lo que dice fuentes.md: marcar sobre la foto, el WhatsApp con confirmación, las fotos de salida al lado de las de entrada.

**Partes y burbujas:** `partes/*.txt` coincide con las 21 burbujas, palabra por palabra. Los "oyó:" de `medidas.tsv` son los mismos de la r1 (rayo/razón/tienes). No se regeneró nada, así que sigue valiendo lo que se analizó en la r1.

**ANTES QUE TODO:**
- Rubro en el cuadro 0 y dolor con plata: $ 9.500 + $ 1.900 y 0 fotos.
- Solución en interfaz: 50,9 %.
- RAYÓN en pantalla, en la voz y en la primera línea de `descripcion.txt`, antes de la línea de videollamada.
- 6 hashtags.
- Portada: Walter con los lentes en la cabeza llena la mitad de arriba. Grande "¿Y este rayón?" (3 palabras, entre signos), chica "Viernes, 18:10.", sello "TALLERES", navy y verde. Sale de un fondo limpio. El fondo es de 08:46, antes de los cambios de r2 en P1, pero el plano de 0-0,85 es el mismo y sigue representando el arranque.

**¿Un dueño de taller se lo manda a otro?** Sí. Nadie queda mal parado.

## SFX contra lo que se ve

Todas las acciones visibles tienen su sonido.

**Nuevo de esta ronda:**
- Whoosh en P1r (0,81) y Q4r (39,72), muy bajos (ver R3-2).
- La luz de reserva: tic y glitch en 8,43.
- "Ah." más arriba.
- El plástico de los lentes en 18,60 (-36 en el resto), cuando la mano toca la cabeza.

**Final:**
- Pip pip en 47,9 (-32), sobre la óptica que parpadea en 48,0.
- Plástico de los lentes en 48,6.
- Motor y auto que pasa en 48,7-50,0 (-33/-35).
- Pop del "$ 0" en 49,2.
- Pops del cierre.

**Lo demás sigue igual que en la r2:**
- Tela, papel, puerta, guantera, billetera con glitch, chirrido de la llave, stinger.
- Llaves, pasos y los flashes sobre "Foto.".
- Tic, toque y ding de la orden; vibración con notificación; toque y ding del Confirmo; tics del panel.
- La tablet que gira.

## Defectos nuevos (todos bajos)

| # | Segundo | Gravedad | Defecto | Propuesta |
|---|---|---|---|---|
| R3-1 | 34,4-35,3 | baja (para el de arte) | En Q2c el celular arranca chico (~25 % del ancho en 34,5) sobre la mesa lisa. A los 35,0 llena ~55 % del ancho, pero el tercio de arriba es madera lisa sin nada (y 0-530). El texto se lee bien. Detalle: "Adentro: cargador, paraguas" toca el borde derecho de la tarjeta blanca. | Opcional: arrancar el push-in más cerrado o subir el celular ~250 px, y achicar 1-2 px el renglón de "Adentro". |
| R3-2 | 0,81 y 39,72 | baja | Los whoosh de los insertos del dedo están a -50 y la neumática anda en -40/-45, así que casi no se oyen (+2-3 dB en el resto). Con la voz encima, no molesta. | Opcional: subirlos a -46/-44 (siguen lejos del techo). |
| R3-3 | — (docs) | baja | Quedaron detalles de puesta del borrador que no coinciden con lo que se ve. En `guion.txt:37` y `plan.md:138`, Walter "en la vereda": está en su escritorio. En `guion.txt:52` y `plan.md:141`, la "tablet bajo el brazo" en el cierre: no la tiene desde la r2. `plan.md:1` dice "~50,8 s" (la nota de la línea 7 ya da los 53,3). "Luz de reserva naranja": se ve ámbar. No se publican, y guion.txt aclara que los corchetes son del borrador. | Opcional: corregir esos cuatro renglones. |
| R3-4 | 12,0-14,8 y 44,5 | info (para el de arte) | En P3 Walter queda de espaldas en "¿Y los lentes?", y en el arranque de Q4k se le ve la nuca. Ya figura como "dudoso" en NOTAS-constructor. No cambia el chiste: el remate está en el primer plano de 15,3. | Lo decide el de arte. |

## Resumen

**La mezcla está en la vara:**
- -14,1 LUFS, pico -2,8 y sin clipping.
- Voz ≥ 15,2 LU sobre el resto en el mp4, y ≥ 13,6 por stems.
- Máximo sin voz -31,2.
- Cierre de 2,98 s con cola.

**Ritmo:**
- Solución + cierre 50,9 %.
- Pausas en su lugar (0,90 y 0,72 s).
- Todos los planos ≤ 3,2 s.

**Datos:** el texto en pantalla está limpio y los números cierran en todas las pantallas.

**De la r2:** quedó todo corregido (el rótulo de Enviar, "Ah.", la luz de reserva, los docs de "5 fotos"). Solo queda la duración de 53,3 s, aceptada.

**Defectos nuevos:** solo bajos y opcionales (R3-1 a R3-4). Ninguno bloquea. **Pasa.**
