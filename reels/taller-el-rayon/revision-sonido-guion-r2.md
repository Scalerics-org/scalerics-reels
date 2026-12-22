# taller-el-rayon · revisión SONIDO, RITMO, GUION Y DATOS · ronda 2 (22-12)

Revisor independiente: no construí el reel y no arreglé nada.
- Material: `renders/taller-el-rayon-final.mp4` (53,31 s, 08:07), `assets/audio/stem-resto.wav` (06:49, el mismo `gen.mjs` de 06:34 que usó el render), `assets/tiempos3d.js` (T, LEN), `partes/rec/medidas.tsv` y `stt-uso.tsv`.
- No corrí `tiempos.mjs`, `medir-tomas.sh` ni Chrome.
- **La voz contra el resto la medí sobre el mp4**: voz = mp4 − resto (resta de potencias, momentánea de 400 ms cada 0,1 s, resto con la ganancia 1,2 dB). No usé el stem de voz.
- Revisé cuadros cada 0,5 s (hojas 0-4), tiras de 0,1-0,2 s en Q1t/Q4 y cuadros a resolución completa de los rótulos, el chat y el panel.
- Temporales en /tmp/claude-0/rev/taller-el-rayon-sg-r2/ (`tab.py`, `rms.py`, `mp4.txt`, `resto.txt`, `hoja*.png`, `tira*.png`, `c*.png`).

**Veredicto: pasa. No encontré ningún defecto de gravedad alta.** De la r1 quedaron corregidos el rayón que no se veía, la comparación de fotos, el corte de música, el tramo lento de interfaz, la cola final y los niveles de las líneas. Quedan a medias la duración (53,3 s) y "Ah." (sigue unos 3 LU abajo). Hay un defecto nuevo de gravedad media-baja: el rótulo verde de Q1t tapa el botón "Enviar a Walter / Enviado ✓".

## Números

| Medida | Valor | Vara | |
|---|---|---|---|
| Integrada (mp4) | -14,1 LUFS | -14 | pasa |
| True peak / sample peak | -3,0 / -3,07 dBFS | ≤ -1,5 | pasa |
| Clipping | 0 (flat factor 0) | 0 | pasa |
| LRA | 7,4 LU | — | — |
| Voz sobre resto (mp4 − resto, tramos de 0,5 s con voz > -30) | **mínimo 15,2 LU** (50,4 s, el ataque de "Comentá"), mediana 24,7. Los cinco peores: 15,2 · 16,4 (narrador) · 16,7 (o7) · 16,9 · 17,8 | ≥ 6 | pasa (medir.py del constructor daba 13,6: es más conservador, está bien) |
| Máximo sin voz | **-31,2 LUFS** en 34,6 s (vibración + notificación del celular); después -31,7 en 37,3 s (ding) | ≤ -31 | pasa por 0,2 |
| Duración | 53,30 s (mp4 53,31) · parte 1 0-23,20 · cartel 23,20-26,18 (2,98) · parte 2 26,18-50,32 · cierre 50,32-53,30 (2,98) | ~45 s con diálogo | a medias (ver r1 #1) |
| Solución (parte 2 + cierre) | 27,12 / 53,30 = **50,9 %** | ≥ 50 % | pasa |
| Palabras | 92 (21 parlamentos) | ≤ ~120 | pasa |
| Pausa antes de "Walter… los tenés puestos." | 0,90 s (w8 termina en 14,81, m9 entra en 15,71) | ≥ 0,8 | pasa |
| Corte de la música | la cama llega **llena** bajo "¿Y los lentes?" (resto -32/-36 dBFS RMS) y cae a -58 en 14,90, con room tone a -46/-50 después: un escalón de ~14-22 dB (en la r1 era de ~9) | se nota | pasa |
| Pausa antes de "…Qué buena foto." | 0,66 s (o17 termina en 42,73, w18 entra en 43,45). Sin burbuja entre 43,1 y 43,5 | ≥ 0,6 | pasa |
| Inserto de la llave | 1,20 s (19,43-20,63), chirrido en 19,53 | ≥ 1,0 | pasa |
| Cierre | 2,98 s; "taller." cae sola (-28 → -45 dB entre 53,10 y 53,15) y el video termina en 53,31: 0,1-0,15 s de cola, sin corte | ≤ 3 | pasa |
| Plano más largo | P3, el plano a dos: 11,72-14,89 = 3,17 s (el rótulo entra en 13,35). Todos los demás duran ≤ 2,9 | ≤ 3 | pasa con lo justo (r1 #9) |
| Tramo de interfaz | 32,03-38,91 = 6,9 s (en la r1 eran 8,7), con "Confirmo." | — | mejoró |
| STT | `stt-uso.tsv`: 42 renglones = 42 tomas, una medición cada una (92 s cobrados) y sin duplicados. No hubo llamadas nuevas en la r1 | ≤ 300 s | pasa |

**Loudness integrada por línea (mp4):**

| Línea | LUFS |
|---|---|
| w1 | -14,5 |
| o2 | -13,7 |
| w3 | -13,5 |
| w4 | -13,3 |
| o5 | -15,1 |
| w6 | -14,9 |
| o7 | -13,1 |
| w8 | -14,2 |
| m9 | -13,1 |
| **w10 "Ah."** | **-17,5** |
| m11 | -13,4 |
| narrador | -13,4 |
| o13 | -13,3 |
| o14 | -14,6 |
| m15 | -14,8 |
| w16 | -15,1 |
| w1b | -14,6 |
| o17 | -14,8 |
| w18 | -13,5 |
| m19 | -13,2 |
| w20 | -14,7 |
| o21 | -13,2 |

Sin "Ah.", el rango es de 2,0 LU; en la r1 era de 3,2.

## Estado de los defectos de la r1

### Sonido y ritmo (revision-sonido-r1.md)

| # | Defecto | Estado | Nota |
|---|---|---|---|
| 1 | Duración 56,3 s | **a medias** | Bajó a 53,3 s, el mismo largo que taller-el-repuesto (53,27, que pasó). Sigue arriba de los ~45 s de CLAUDE.md. Recortar más bajaría la solución, que está en 50,9 %. No bloquea. |
| 2 | 8,7 s de interfaz casi sin diálogo | corregido | Ahora son 6,9 s: Q1t 1,9 · Q2 0,8 · Q2c 1,58 · Q2t 0,8 · Q3 1,8. |
| 3 | "Ah." casi no se oye (-18,9) | **a medias** | Quedó en -17,5. El +4 dB se come en el compresor del bus: sube +1,4 LU y queda 3-4 LU debajo de las otras líneas de Walter. El plástico ya no lo pisa (entra en 18,64, cuando la voz termina en 18,81, a -37). |
| 4 | El corte seco casi no se siente | corregido | La cama llena hasta 14,89; después cae a -58 y queda el room tone. |
| 5 | Líneas del gancho y otras, bajas | corregido | w1 -15,3 → -14,5 · w16 -16,1 → -15,1 · o17 -15,4 → -14,8 · o14 -15,3 → -14,6 · w8 -15,1 → -14,2. |
| 6 | medir.py inflaba la voz | corregido | Da 13,6 y mi medición sobre el mp4 da 15,2: ahora subestima, que es lo seguro. |
| 7 | La raya y el pip, bajos | corregido | Techos a -33 y -36. El pip suena en 47,87-48,0 (-33/-35 dBFS RMS en el resto) sobre el corte a la óptica (Q4g en 47,81). |
| 8 | Sin cola al final | corregido | Quedan 0,1-0,15 s de cola. |
| 9 | P3 dura 3,17 s | no | Sin cambio. Se acepta, porque el rótulo entra a la mitad. |
| 10 | Burbuja 0,2 s antes | — | Nada. |

### Guion y datos (revision-guion-r1.md)

| # | Defecto | Estado | Nota |
|---|---|---|---|
| 1 | El rayón no se ve | corregido | El inserto del dedo sobre la raya llena el ancho en 1,00-2,11 (desde "rayón") y en 39,91-41,01 en el callback. En el cuadro 0 la raya se ve junto a Walter. |
| 2 | Las fotos de la comparación no prueban "el mismo rayón" | corregido | En Entrada y en Salida aparece el recorte de la puerta con la raya ondulada y el óvalo encima, debajo "lun 8:36" / "vie 18:10" y "Confirmado por Walter lun 8:41 ✓". |
| 3 | Duración | a medias | Ver sonido #1. |
| 4 | Pronunciación ("rayo"/"razón", "tienes", "o los") | sin cambio, justificado | No regeneraron. En la r1 se verificó por análisis acústico ([ʃ] rioplatense, acento en "-NÉ", "vo'"). Lo ideal sigue siendo una escucha humana de 3 s del gancho y de m9. |
| 5 | Lentes tapados por la burbuja | corregido | Se ven en la cabeza desde el cuadro 0 y en P2 y P3v. |
| 6 | La guía del rótulo rojo apuntaba al pecho | corregido | Apunta a la raya de la puerta (14,0 s). |
| 7 | "6 fotos" | corregido en pantalla | El panel dice "5 fotos". Pero `fuentes.md` (línea 27), `plan.md` (línea 137) y `guion.txt` (línea 42) siguen diciendo "6 fotos" (ver N2). |
| 8 | descripcion.txt | corregido | "marcás sobre la foto los rayones y golpes…" · "gana el que se acuerda distinto". |
| 9 | Continuidad entre partes | — | Convención del cartel. Nada. |
| 10 | Portada | corregido | Walter agachado con los lentes llena la mitad de arriba y la raya se ve a la derecha (chica). Todo lo importante queda entre y 285 y 1635. |
| 11 | El dedo tapaba "Enviar" | corregido / reemplazado | Ahora lo tapa el rótulo (ver N1). |

## Texto en pantalla (cuadros cada 0,5 s)

**Todo bien escrito y en orden:**
- **Parte 1:**
  - Cuadro 0: "TALLERES MECÁNICOS" y "Viernes, 18:10.".
  - Burbujas: "Óscar. / Este rayón no estaba." → "Ese rayón / ya estaba, Walter." → "¿Y quién lo dice?" → "¡Y lo dejé con medio tanque!" → "Entró en reserva." → "Y en la guantera dejé unos lentes." → "Está bien, Walter. Lo pago yo." → "¿Y los lentes?" → "Walter… los tenés puestos." → "Ah." → "Jefe… ese no estaba.".
  - Hoja de ingreso: "Matrícula: SBC 4127 · Cliente: Walter · Trabajo: service", y Rayones, Nafta, Objetos y Firma vacíos.
  - Tablero: la aguja en E, con zona roja.
  - Rótulo rojo: "Pintado de la puerta: $ 9.500 / Medio tanque: $ 1.900 / Fotos del ingreso: 0".
- **Cartel:** "Una recepción / con fotos / más tarde…" (no dice Scalerics).
- **Parte 2:**
  - Chip "Lunes, 8:30." · "Antes de entrarlo, le damos la vuelta." · "Rayón atrás. Foto." · "Reserva. Foto.".
  - Orden: "Recepción · Orden 1.671 / SBC 4127 · Walter · lun 8:36", Frente/Atrás/Izq./Der., "Rayón · puerta trasera izq.", "128.450 km", "Nafta: reserva", "Adentro: cargador · paraguas", "Lentes de sol: no · los tiene puestos", "Enviar a Walter" → "Enviado ✓".
  - Rótulo: "Fotos, kilómetros, nafta y lo que queda adentro".
  - Chip "Lunes, 8:41.". El chat de "Mecánica Óscar": "Hola Walter. Así recibimos tu auto:", 4 miniaturas, "Rayón puerta trasera izq. (marcado)", "128.450 km · Nafta: reserva", "Adentro: cargador, paraguas", "8:36", [Confirmo] / [Hay algo di…], "Confirmado ✓ 8:41". Después, "Confirmo.".
  - Tablet: "Enviado por WhatsApp · 8:36", "Esperando… confirmación" → "Confirmado ✓ por Walter lun 8:41".
  - Panel: SBC 4127 Walter · 5 fotos · Confirmado 8:41 ✓ / SAF 2290 Graciela · 5 fotos · 9:05 ✓ / SDA 6182 Daniel · 5 fotos · Esperando confirmación → Confirmado 9:20 ✓. Rótulo "Cada auto, como entró, / confirmado por su dueño".
  - Callback: chip "Viernes, 18:10." y la comparación. Burbujas: "Estaba. Lo confirmaste vos." · "…Qué buena foto." · "Walter. Foto de salida." · "Con el botón, mejor.". Rótulo "Pintado que pagó el taller: $ 0".
- **Cierre:** "Comentá / RAYÓN / y te mando cómo funciona / para tu taller" y, en el último 1,5 s, "Cada auto recibido con fotos / y confirmado por WhatsApp / scalerics.com".

Las horas, la matrícula, la orden, los kilómetros y la nafta cierran en todas las pantallas. Las fotos también cierran: 4 lados + tablero = 5. No hay rayas largas, "bot", "agente de IA" ni marcas (el auto, la llave y el chat son genéricos; "WhatsApp" aparece nombrado como canal, igual que en la serie).

**Guion después de los recortes:** sin el segundo "¿Y quién lo dice?", la escalada sigue funcionando: rayón → medio tanque / "Entró en reserva." → los lentes → "Lo pago yo." → "¿Y los lentes?" → los tiene puestos → la llave raya. "Ah." y "Jefe… ese no estaba." quedan como remate y remate del remate.

En la parte 2 cada dolor tiene su respuesta: la foto del rayón, la foto de la reserva, "Lentes de sol: no · los tiene puestos" y la llave que se aleja con "Foto de salida". El callback cierra con el mismo audio del gancho, "Lo confirmaste vos." y el pintado en $ 0. RAYÓN aparece en pantalla, en la voz y en la primera línea de descripcion.txt, y después viene la línea de videollamada.

**¿Un dueño de taller se lo manda a otro?** Sí. Nadie queda mal parado.

## SFX contra lo que se ve

Todas las acciones visibles tienen su sonido, incluidos los planos nuevos:
- **La óptica que parpadea (Q4g, 47,81):** suena el pip pip en 47,87, dos pitidos sobre los dos parpadeos.
- **Los lentes que bajan (Q4l, 48,37):** suena un plástico en 48,62, cuando la mano llega a los ojos.
- **El inserto del dedo (P1r 1,00 y Q4r 39,91):** no tiene SFX propio, pero la voz habla encima y la neumática de fondo entra en 1,0 (ver N3).

El resto ya estaba en la r1 y sigue igual:
- Parte 1: whoosh en cada corte, la tela al pararse, la hoja (papel), la puerta del auto, el tic con glitch de la reserva, la guantera, la billetera con el glitch del rótulo, los pasos y el chirrido de la llave (19,53), el stinger y los pops del cartel.
- Parte 2: las llaves, los pasos alrededor del auto y los dos flashes sobre "Foto."; en la orden, el tic, el pop, el toque y el ding; vibración con notificación, el toque en [Confirmo] y el ding; los tics del panel y el ding de Daniel.
- Callback y cierre: la tablet que gira, las llaves, la tela al alejar la llave, la puerta con el motor, el pop del "$ 0" y los pops del cierre.

## Defectos nuevos

| # | Segundo | Gravedad | Defecto | Propuesta |
|---|---|---|---|---|
| N1 | 33,2-33,9 | **media-baja** | El rótulo verde "Fotos, kilómetros, nafta / y lo que queda adentro" (entra en ~33,2) **tapa la mitad de abajo del botón "Enviar a Walter"**, justo cuando el pulgar lo toca (33,38) y pasa a "Enviado ✓" (33,56). "Enviado ✓" se ve entero solo ~0,1 s (33,8-33,9) antes del corte a Q2 en 33,93. Es la acción que dispara el WhatsApp: tiene que leerse. | Subir el rótulo arriba de la tablet (por encima del título) o sacarlo en 33,3, antes del toque. Otra opción: mantener Q1t hasta "Enviado ✓" + 0,3 s. |
| N2 | — (docs) | baja | Quedaron textos viejos. `guion.txt` sigue con el segundo "¿Y quién lo dice?", "6 fotos", la duración estimada de 50,8 s y los tiempos de antes. `fuentes.md:27` y `plan.md:137` dicen "6 fotos = 4 lados + tablero + interior". No se publican, pero CLAUDE.md pide que guion.txt tenga los parlamentos en orden. | En guion.txt, sacar el w3b y poner "5 fotos" y los tiempos reales. En fuentes.md, "5 fotos = 4 lados + tablero". |
| N3 | 1,00 y 39,91 | baja | Los cortes a los insertos del dedo (P1r, Q4r) son los únicos cortes de cámara sin whoosh ni roce. Con voz encima casi no se nota. | Opcional: un whoosh a -50 o un roce de tela a -48 en `T.p1r` y `T.q4r`. |
| N4 | 41,5-42,8 | baja | La burbuja "Estaba. / Lo confirmaste vos." tapa el título "Orden 1.671" de la tablet. Queda "SBC 4127 · Walter", así que se entiende igual. | Opcional: subir la tablet ~40 px o achicar la cola de la burbuja. |
| N5 | 35,6-35,9 | baja | Después de confirmar, el dedo tapa "8:41" en "Confirmado ✓ 8:41" del celular. La tablet lo muestra enseguida (36,7). | Nada, o levantar el dedo 0,15 s antes. |
| N6 | 34,6 | info | La notificación es el pico sin voz más alto (-31,2) y pasa la vara por 0,2. Ojo si se sube algo en Q2. | Nada. |

## Resumen

La mezcla está en la vara:
- -14,1 LUFS, pico -3,0 y sin clipping.
- Voz ≥ 15,2 LU sobre el resto, medida sobre el mp4.
- Máximo sin voz -31,2.
- Cierre de 2,98 s con cola.
- La solución ocupa el 50,9 %.

La r1 quedó resuelta casi entera: el rayón se ve, la comparación prueba "el mismo rayón", el corte de música se siente, los niveles están parejos, el tramo de interfaz es más ágil, la cola está y en el panel dice "5 fotos".

A medias quedan la duración (53,3 s, como el resto de la serie) y "Ah." (-17,5, unos 3 LU abajo).

Lo nuevo que vale la pena corregir es N1: el rótulo tapa el botón "Enviar / Enviado ✓". El resto es bajo o de documentación. **Pasa.**
