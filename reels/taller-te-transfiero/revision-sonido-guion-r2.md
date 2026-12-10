# taller-te-transfiero · revisión de SONIDO, RITMO, GUION Y DATOS · ronda 2

Sobre `renders/r2/taller-te-transfiero-final.mp4` (49,00 s, 1080x1920, 30 fps) y los stems de `assets/audio/` (14:04,
los mismos de `mezcla.wav`, 49,0 s; las voces de `assets/voice/` son de las 13:45). Herramientas: ffmpeg (ebur128 con
peak=true, astats, RMS cada 0,25 s y 0,04 s), `medir.py` y `medir-sfx.py` del reel (solo lectura), loudness integrado
por línea en el final, hojas de cuadros cada 0,5 s, tiras a 10 fps en el panel (36,2-37,1) y en el tachado (45,4-46,1),
cuadros a resolución completa del rótulo (11,9), el cierre (48,5) y el fondo de la portada. STT de Google **sin sesgo de
frases** (3 alternativas, es-UY y es-AR, 0,6 s de silencio alrededor) sobre cada `assets/voice/*.wav`, sobre los tramos
cortados del mp4 final y sobre las tomas crudas alternativas de 05, 07, 13 y 14. No se editó ni regeneró nada del reel
(los stems no hicieron falta regenerarlos: son coherentes con el render). Sin Chrome.

## Veredicto

**Mezcla: cumple. Guion y plata: cumplen. Todos los defectos ALTA de r1 resueltos (h9 ahora dice "Óscar").**
Quedan **3 MEDIA** (Daniel "Por cierto", el panel que baja en 0,6 s, el rótulo de $ 38.600 que dura 1 s) y la
proporción solución / problema justo por debajo del 50 % sin contar el cartel. Ninguna ALTA: **entregable**; las MEDIA
1 y 2 son baratas (cambio de toma y un estirado de tiempos) y conviene hacerlas antes del render final.

## Medidas
| | medido | meta |
|---|---|---|
| Integrado final | **-14,0 LUFS** | -14 |
| True peak | **-2,9 dBTP** (astats: 2 picos, flat factor 0, sin clipping) | ≤ -1,5 |
| LRA | 5,7 LU | |
| Voz sobre el resto (tramos de 0,5 s, ventanas pareadas, `medir.py`) | mínimo **7,0 LU**, mediana **28,5 LU** | ≥ 6 LU |
| Máximo sin voz (`medir-sfx.py` sobre el mp4) | **-32,6 LUFS** (30,5 s, el WhatsApp de Walter) | techo -31 |
| Huecos | ninguno: lo más bajo es 19,0-19,5 (-40/-43 dBFS RMS), la pausa buscada antes del remate | |
| Duración | 49,00 s (parte 1 0-24,07 · cartel 24,07-26,33 · parte 2 26,33-46,07 · cierre 46,07-49,0) | ~45 con diálogos |
| Cierre | tarjeta 46,18-49,0 = **2,82 s**; plano 2,93 s | 2,5-3 s |

Loudness por línea en el final (LUFS integrado, con la cama debajo): w1 -13,9 · o2 -12,9 · o4 -14,7 · g5 -13,1 ·
d6 -13,5 · m7 -13,2 · o8 -12,8 · h9 -12,2 · o10 -12,6 · h11 -12,5 · nar -12,5 · o13 -12,9 · o4b -13,3 · **d14 -15,0** ·
o15 -14,1 · h9b -12,2 · o10b -13,7 · h16 -12,6 · o17 -13,8. Rango 2,8 LU (en r1 3,9): bien.

## STT de cada toma (sin sesgo; mp4 final = mismo resultado salvo donde se indica)
| línea | oye | estado |
|---|---|---|
| w1 | "Cuánto es Óscar" (0,88) | OK (ya sin la vocal de cola) |
| o2 | "18.400" | OK |
| w3, o10, o10b | "te transfiero" (0,97 / 0,91) | OK |
| o4 / o4b | "nada anda con cuidado" / "anda con cuidado" | OK (aguda confirmada en r1) |
| **g5 (05-graciela-e)** | "te transfiera la noche" / "te transfiero a la noche" (0,87); mp4: "te transfiero a la noche" | **OK**: ya no oye "en"; la "a" se liga con "-ro" |
| d6 | "te transfiero mañana" (0,92) | OK |
| **m7 (07-maxi-a, pendiente)** | "jefe de transfirieron" (0,91) en voz y en el mp4 (12,42 y 35,04) | **sigue** (BAJA 4) |
| o8 | "está cargando" | OK |
| **h9 / h9b (09-hugo-e)** | "**Oscar** son 64.000" (0,73) en las tres alternativas, en las dos apariciones del mp4 | **RESUELTO** |
| h11 | "sos el quinto hoy" (0,93) | OK |
| **narrador nuevo (12-narrador-e)** | "un link de pago más tarde" (0,97; en el mp4 0,85) | **OK** |
| **o13 (13-oscar-f)** | "te **llegó el** celular" (0,95); mp4 3.ª alt. "te llegó al celular" | "llegó" **resuelto**; "el/al" BAJA 5 |
| **d14 (14-daniel-c, pendiente)** | "**Por** cierto ahí va" en las tres alternativas, en voz y en el mp4 (33,44) | **sigue** (MEDIA 1) |
| o15 | "ya cargó todos" | OK |
| h16 | "ya sos el primero" (0,94) | OK |
| o17 | "Comenta cobro y te mando cómo funciona para tu taller" (aguda confirmada en r1) | OK |

## Estado de los defectos de r1

### revision-sonido-r1.md
| # | defecto | estado r2 |
|---|---|---|
| 1 ALTA | h9 "Óscar" se oía "Buscar" | **Resuelto** (09-hugo-e: "Oscar son 64.000" en 16,12 y 39,06) |
| 2 MEDIA | o13 "llegó" poco claro | **Resuelto** ("te llegó el celular"; ver BAJA 5) |
| 3 MEDIA | 52,07 s | **Parcial**: 49,0 s (-3,07 s), aún +4 s sobre ~45. Ver MEDIA 4 |
| 4 MEDIA | libreta 0,95 s, birome baja | **Resuelto**: inserto 21,06-22,41 (1,35 s), "5. Óscar" escrito en ~21,8; birome techo -36, se oye (-37 dBFS RMS en 21,25) |
| 5 MEDIA | hueco muerto antes del sábado | **Resuelto**: whoosh en 12,18 y la cama sigue; ya no hay caída a -48 |
| 6 MEDIA | cierre 3,5 s | **Resuelto**: 2,93 s (tarjeta 2,82 s) |
| 7 BAJA | borrado con sonido de marcador | **Resuelto** (k-cloth 1 y 2 en 38,38 / 38,68) |
| 8 BAJA | ding sobre la libreta | **Resuelto** (birome en 45,75) |
| 9 BAJA | sin motor en Daniel | **Resuelto** (motor.mp3 bajo d6, 8,64-9,83, lp 1500) |
| 10 BAJA | planos > 3 s | **Resuelto**: contraplano P1o en 1,0; los planos a dos de P4 (16,04-18,86) y Q4 (38,91-41,71) quedan en 2,8 s |
| 11 BAJA | niveles dispares (3,9 LU) | **Resuelto en lo esencial** (2,8 LU); d14 sigue siendo la más baja (-15,0) |
| 12 BAJA | palabras dudosas | g5 **resuelto**, w1 **resuelto**; **d14 y m7 siguen** (MEDIA 1, BAJA 4) |
| 13 nota | cama bajo la voz | Ahora CAMA 7,5 y duck 0,5; voz-resto mínimo 7,0: OK |

### revision-guion-r1.md
| # | defecto | estado r2 |
|---|---|---|
| 1 MEDIA | tironcito parecía apretón | **Resuelto**: inserto 3,5-4,4 con manos enfrentadas (Walter con el cartón, Óscar con la llave), se lee sin sonido |
| 2 MEDIA | "repuestos que pagaste vos" | **Resuelto**: "De esto, $ 38.600 son repuestos que le debés al proveedor" (11,3); descripción igual. Ver MEDIA 3 (duración) |
| 3 MEDIA | pizarra con deudas en la parte 2 | **Resuelto**: en Q3b (38,3-38,9) solo queda el título y Maxi lo borra |
| 4 MEDIA | panel con total fijo y parciales inventados | **Resuelto en la cuenta** (71.800 → 53.400 → 44.200 → 12.700 → 0, sumas reales), **pero no se lee**: ver MEDIA 2 |
| 5 MEDIA | solución < 50 % y 52 s | **Parcial**: ver MEDIA 4 |
| 6 MEDIA | portada = apretón de manos | **Fondo resuelto** (Walter entero, cartón SBC 4127 legible, Óscar mira la llave); **`portada.png` todavía no existe**: ver BAJA 6 |
| 7 MEDIA | cartel repetido de contable-honorarios | **Resuelto**: "Un link de pago más tarde…", audio nuevo. Falta anotar en "Hechos" que no se publique pegado a contable-honorarios / dist-quien-debe / estetica-gift-card (tarea de entrega) |
| 8 MEDIA | "Buscar" | **Resuelto** |
| 9 BAJA | app del banco | **Resuelto** (10:00, "Proveedor −$ 12.4…" alineado) |
| 10 BAJA | "recibid" cortado | **Resuelto** ("Transferencia / recibida ✓", 42,9-43,9) |
| 11 BAJA | mano de obra alta | No hecho (opcional, no bloquea) |
| 12 BAJA | descripción promete de más | **Resuelto** ("El pago con link se marca solo"; transferencia "con la referencia de la orden") |
| 13 BAJA | línea chica del cierre chica | **Resuelto**: ~44 px, en un recuadro, legible (47,4-49,0) |
| 14 BAJA | "delanteros" | No hecho; da igual |

## Defectos nuevos o que siguen

### ALTA
Ninguna.

### MEDIA
1. **33,44-34,0 · d14: Daniel dice "Por cierto", la burbuja dice "Uh, cierto."** El STT sin sesgo oye "Por cierto ahí
   va" en las tres alternativas, en `assets/voice/d14.wav` y en el mp4 (también en la toma cruda 14-daniel-a). El "Uh"
   de 14-daniel-c arranca ya con sonido en el cuadro 0 de la toma (-26 dB desde la primera muestra, sin ataque) y es
   bajo y soplado: suena a "P'r". Con sonido, el que lee "Uh, cierto." oye otra cosa, y "Por cierto, ahí va" cambia el
   chiste (deja de ser el "me olvidé" sin culpa). Es además la línea más baja del reel (-15,0 LUFS).
   **Arreglo barato:** `D14=14-daniel-b` (el STT oye "un cierto / es cierto / y cierto ahí va", nunca "Por"; arranca
   limpio desde silencio en 0,2 s; el corte interno pasa a ~0.84:0.94:0.16 con el mismo procesar.sh) y +1 dB. Si b no
   convence con oído, regenerar 14 con "¡Uh! … cierto. Ahí va." (la "u" sola, abierta, con pausa).
2. **36,30-36,90 · el panel "Por cobrar" baja los cuatro montos en 0,6 s y durante un push-in.** Tiras a 10 fps:
   71.800 (36,2) → 53.400 (36,3, Walter ✓) → 44.200 (36,4, ya cortado abajo por el push-in) → 12.700 (36,5) → $ 0
   (36,7); los tics van en 36,43/36,58/36,73/36,88. Cada cifra intermedia está ~0,1-0,15 s y la del medio sale cortada
   por el borde del encuadre: la cuenta está bien pero no se ve, que era el objetivo de guion r1 #4. **Arreglo:**
   escalonar los renglones cada ~0,35 s (`for d of [0.15, 0.5, 0.85, 1.2]` y `T.cero = T.q3t + 1.25`), con el push-in
   terminado antes del primer tilde para que el total quede entero en cuadro; "Ya cargó." puede seguir en `T.q3t + 0.62`
   y "Todos." cae justo con el $ 0. Cuesta ~+0,6 s en Q3 (compensar con MEDIA 4).
3. **11,30-12,32 · el rótulo "De esto, $ 38.600 / son repuestos que le / debés al proveedor" queda ~1,0 s** (aparece en
   11,27 + entrada, se va con el corte a P3 en 12,32). Son 10 palabras en 3 renglones y es la línea que arma el remate
   (por qué viene Hugo). En un celular no se alcanza a leer más que "$ 38.600". El plan pedía 1,4 s. **Arreglo:**
   `T.p3 = T.rotRep + 1.45` (+0,4 s; el whoosh del sábado sigue a `T.p3 - 0.14`), o acortar el texto a
   "$ 38.600: repuestos / que debés al proveedor" y dejar 1,2 s.
4. **0-49,0 · proporción y duración.** Solución en pantalla (parte 2 + cierre, 26,33-49,0) = 22,67 s = **46 %** (en r1,
   47 %); con el cartel, 51 %. "ANTES QUE TODO" pide la mitad o más, y 49 s sigue 4 s arriba de ~45. La parte 1 pesa
   24,07 s. Recortes que no tocan los chistes ni la pausa del remate: la app del banco P3i (13,72-14,84, 1,12 s → 0,8 s,
   dos tirones en vez de tres); el "mira" antes del remate tiene 1,37 s entre el final de h9 (18,41) y "Te transfiero."
   (19,78): bajarlo a ~1,1 s sigue siendo pausa de comedia; la escritura de la pizarra (wr0-tot, 6,40-11,07) puede
   apretar 0,1 s por renglón. Con ~-1 s en la parte 1 y los +1,0 s de MEDIA 2 y 3, queda ~49 s con la solución ≥ 50 %
   sin contar el cartel. Decisión del coordinador; no bloquea.

### BAJA
1. **45,55-46,07 · el tachado de "Óscar" en la libreta se completa en ~45,95 y se corta al cierre en 46,07:** la línea
   entera se ve ~0,1 s. Es el callback final de la libreta (de "Sos el quinto hoy" a "Sos el primero"). Arrancar el
   inserto 0,2 s antes (`T.q4l = fin("h16") - 0.1`, pisando la cola de "primero" que ya está dicha) o `T.c = T.q4l + 0.7`.
2. **48,91-49,0 · o17 termina a 0,09 s del final del video.** No se corta la palabra ("taller" entera en el STT), pero
   no hay aire; en el loop de Instagram empalma seco con el cuadro 0. Opcional `DUR` con `+0.2` (el cierre pasa a 3,05 s;
   si no, dejarlo).
3. **36,93-38,16 · la burbuja "Ya cargó. / Todos." tapa el encabezado "Por cobrar" del panel** (en 37,5 se lee
   "Po…"). Es de arte, lo anoto porque el panel es la prueba de la solución: subir la burbuja o bajar la tablet 60 px.
4. **12,42 y 35,04 · m7 "Jefe, ¿transfirieron?": el STT oye "jefe de transfirieron"** en la voz y en el mp4. Hay una
   sílaba suelta entre "jefe" y "transfirieron" (0,48-0,60 s de m7, -17 dB, separada por dos caídas a -41 y -29 dB).
   Sin oído no se confirma, pero **07-maxi-b** da "jefe transfirieron" limpio (0,94), con "Jefe," y "¿transfirieron?"
   separados por un silencio de 0,35 s: `M7=07-maxi-b` con el silencio interno 0.6:0.95:0.15. Se oye dos veces.
5. **28,48 · o13: el STT oye "te llegó el celular"** (la "a" de "al" sale cerrada); la burbuja dice "al celular". Se
   entiende y "llegó" ya está claro; no tocar salvo que se rehaga la línea por otra razón.
6. **Portada.** `portada.json` cumple el punto 7 (grande "¡Te transfiero!" 2 palabras entre signos, chica "Viernes,
   18:30.", sello "TALLERES", acento y sello `#5ce611`, velo 11,18,32, fondo #0b1220, `fondo_limpio`). El fondo limpio
   nuevo está bien (Walter entero con el cartón SBC 4127, Óscar mirando la llave), pero los personajes ocupan y 520-1680
   y arriba quedan ~500 px de pared vacía: el punto 7 pide los personajes llenando la mitad de arriba, y el título de la
   plantilla va con `bottom: 320px` (aprox. y 1200-1600), justo donde están la llave y el cartón, que son el chiste.
   **`portada.png` no existe todavía:** generarla y mirarla; si el título tapa la llave, `zoom` 1.2-1.3 con `foco`
   ~55 % para subir las caras y las manos por encima del texto.
7. **`guion.txt` tiene corchetes viejos:** el header dice los tiempos reales, pero los corchetes de cada beat siguen con
   los de antes (cartel "21,0-23,2", Q2 "Graciela en la silla … la tablet marca Orden 1.613" y "Daniel en su casa",
   "Sergio, burbuja muda", P2 "Walter sale por el portón tocando bocina", "corte a la tablet"), que ya no están en el
   video. No se ve en pantalla; actualizarlo para que el próximo que lo lea no busque escenas que no existen.
8. **Plata, una aclaración posible (no es error):** el rótulo dice $ 38.600 de repuestos de estos cuatro trabajos y Hugo
   cobra $ 64.000; la diferencia son otros trabajos de la semana, y el rótulo de P4 ("Al proveedor $ 64.000 / En la
   cuenta $ 9.300 / Te deben $ 71.800") cierra la cadena. La app muestra además "Proveedor −$ 12.400" el jueves (otro
   pago). Todo es coherente; nadie lo va a cuestionar. Fechas verificadas: viernes 27/11/2026, lunes 30/11/2026 (y "lunes
   30 de noviembre" en el celular de Hugo) son correctas.

## Guion y datos
- **El chiste sigue pegando con los recortes.** "Te transfiero." en tres bocas, la pizarra que suma, "Está cargando."
  con el circulito y el remate (pausa de 1,37 s con la cama cortada, "Te transfiero." a Hugo, libreta "ME TRANSFIEREN"
  con cuatro talleres y "5. Óscar", "Sos el quinto hoy.") se entiende sin sonido y con sonido. Óscar queda como eslabón
  de la cadena, no como moroso. La parte 2 devuelve cada beat (llave de una, recordatorio con buena onda, la pizarra
  borrada, Hugo "¿Ya? Sos el primero." con la libreta tachada): el cierre es callback, no random. Un dueño de taller se
  lo manda a otro: sí.
- **Plata:** 18.400 + 9.200 + 31.500 + 12.700 = 71.800 ✓; panel 71.800 − 18.400 = 53.400 − 9.200 = 44.200 − 31.500 =
  12.700 − 12.700 = 0 ✓; WhatsApp y tablet 9.800 + 8.600 = 18.400 ✓; saldo $ 9.300 en la app = rótulo de P4 ✓;
  recordatorio de Daniel $ 31.500 = pizarra ✓; transferencia a Hugo $ 64.000 = factura ✓.
- **Ortografía, voseo, tildes** en todo lo que se lee (burbujas, pizarra, libreta "Gomería Pepe / Mecánica Luis / Taller
  Néstor / Óscar", app del banco, WhatsApp "Tu auto está pronto", "Datos para transferir", recordatorio "¿cómo anda la
  camioneta? … Cuando puedas:", rótulos "Al cerrar la orden, le llega el detalle y cómo pagar" y "Al que quedó debiendo,
  se lo recuerda solo y con buena onda", tarjeta "Comentá / COBRO / y te mando cómo funciona para tu taller"): sin
  errores. Sin rayas largas, sin "bot/chatbot/agente", sin marcas reales ("Mi banco").
- **Cuadro 0:** "TALLERES MECÁNICOS" + "Viernes, 18:30." sobre la escena en curso ✓. **COBRO** en pantalla, en la voz
  (o17) y en la primera línea de `descripcion.txt` ✓.
- **descripcion.txt:** COBRO primera línea ✓; "repuestos que le debés al proveedor" ✓; no promete de más (el pago con
  link se marca solo; la transferencia lleva la referencia) ✓; línea de videollamada antes de los hashtags ✓; 6
  hashtags ✓.
- **SFX en acciones visibles:** papel de la orden, whoosh y llaves del tironcito y al soltar, puerta/motor/bocina fuera
  de cuadro, marcador en cada renglón y en el TOTAL, glitch de los rótulos, whoosh al sábado, tics de los tirones en la
  app, camión y papel de la factura, whooshes de la mirada, papel + birome de la libreta, stinger + pops del cartel,
  toque "Cerrar orden", toque "Pagar" + ding, ding "Pagado", llaves al dar la llave, notificación del recordatorio,
  "Pagar" + ding de Daniel, tics del panel + ding del $ 0, roce de manga al borrar, toque "Confirmar", notificación de
  Hugo, birome del tachado, pops de la tarjeta: todos presentes y en sincronía (±0,1 s). No falta ninguno.
