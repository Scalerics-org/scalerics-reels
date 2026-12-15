# tienda-cambio · revisión de sonido y ritmo · ronda 3 (15-12)

Revisor independiente, sin oído. Material: `renders/tienda-cambio-final.mp4` (05:25), `assets/audio/` y `assets/voice/`.
Herramientas:
- ffmpeg: ebur128, astats y cortes por `scene`. Cuadros a 10 fps en cada punto dudoso.
- numpy: residuo entre la mezcla y los stems, segmentación de la voz, sonoridad pareada voz/resto a 100 ms, LPC (formantes), f0 y espectro de fricativas.
- Speech-to-Text con 4 configuraciones: es-UY/es-AR `default`, es-US `latest_short` y `latest_long`, con y sin `speechContexts`. Se piden 5 alternativas por tramo.

Ojo: en la r2 el STT del MP4 y de los stems estéreo pudo salir con eco ("después después", "me voy al me voy al"). Pasa si el
relleno con `adelay` retrasa un solo canal. Acá se usó `adelay=…:all=1`. Varias dudas de la r2 cambian con eso (punto 2).

## Veredicto

**Se puede entregar.** No hay ningún defecto de gravedad alta. Lo técnico pasa:
- -14,0 LUFS y pico verdadero -4,3 dBFS.
- Sin clipping: flat factor 0 en el MP4.
- La voz queda ≥ 6 LU sobre el resto en todos los tramos.
- Todos los efectos quedan bajo el techo.
- El cierre dura 3,00 s y los 21 parlamentos están.

Queda un solo defecto de peso, de gravedad media: **"¿Ya está?" (32,06 s) no se reconoce como "ya está"**. Suena a "¿(s)está?" o
"¿sexta?". La burbuja lo escribe, así que sin sonido se entiende. Ya hay una toma mejor grabada y el cambio es barato
(punto 1). Lo recomiendo antes de publicar, pero no bloquea. **"¿Tenés el ticket?" dice "tenés"**, con confianza alta (punto 2).

## Defectos

1. **32,06-32,70 s · g5 "¿Ya está?" se oye como "¿(s)está?" · MEDIA.** Confianza ~70 % de que un oyente no oye un "ya" claro.
   - **STT del MP4, en las 4 configuraciones.** El tramo solo no devuelve nada. La línea entera da "**sexta** y mi nuera se
     entera" en `latest_long` (0,76) y en `latest_short` (0,74). Las alternativas son "zexta", "**se está**" y "sí está". La
     toma suelta `assets/voice/g5.wav` da lo mismo ("sexta…", 0,84).
   - **Acústica de g5 (0-0,67 s).** Arranca con una fricativa sibilante de 120 ms, con el pico del espectro en 7,3 kHz.
     Enseguida viene una /e/ (F1 485-790 Hz, F2 ~2050 Hz), una /s/ aspirada casi muda, el cierre y la "t", y "tá" con la f0
     subiendo de 283 a 459 Hz. **No hay /a/ de "ya"**: la vocal tras la fricativa es /e/, no /a/. Son 2 sílabas, algo como
     [s(ʃ)eh'ta], y eso explica "se está" o "sexta". Con el contexto y el sheísmo, un uruguayo puede reconstruir
     "¿(sh)'stá?". Pero no es limpio, y además es la bisagra de la escena.
   - **Las otras tomas sí se reconocen** (es-US `latest_short` y `latest_long`, sin contexto). La toma usada, 15-graciela-c,
     es la única de las 6 que no da "ya está".

     | Toma | Resultado |
     |---|---|
     | `21-graciela-b` | "ya está" 0,88 (ya 0,92) y 0,94 con `latest_long` |
     | `21-graciela-c` | 0,86 |
     | `21-graciela-a` | 0,83 |
     | `15-graciela-a` | 0,74 |
     | `15-graciela-b` | 0,72 |

     El modelo es-UY `default` no reconoce ninguna, y por eso la r2 concluyó que "no hay con qué elegir".
   - **La toma 21-graciela-b tiene una /a/ clara** (F1 ~1000-1070 Hz en 0,10-0,17 s). Sube en "tá" (315 → 459 Hz), igual que
     la toma actual. Su nivel queda 1,2 dB arriba de la parte "¿Ya está?" de 15-c antes de `norm`, y dura 0,56 s, casi lo
     mismo que la actual (~0,64 s en el reel).
   - **Corrección.** En `partes/procesar.sh`, armar g5 con `21-graciela-b` ("¿Ya está?") + 0,2-0,26 s de silencio + "¿Y mi
     nuera se entera?" de 15-graciela-c (desde ~1,25 s de la toma, como ahora). Con `$V`, sin los +5,5 dB, y que `norm`
     empareje. Volver a pasar el STT con es-US `latest_long`: tiene que dar "ya está y mi nuera se entera".
2. **2,20-3,02 s · pa1 "¿Tenés el ticket?" dice "tenés" · OK, cerrado.** Confianza ~90 %.
   - **STT sin pistas, con el relleno corregido.** En el MP4 gana "**tenés** el ticket" en es-UY (0,76) y en es-US
     `latest_short` (0,89, tenés 0,82). "tienes" queda segunda (0,75). El stem y la toma suelta dan lo mismo.
   - **Lo decisivo, los formantes.** La primera vocal arranca en F1 440-500 Hz y F2 2010-2190 Hz: es una /e/ desde el
     primer cuadro, sin el deslizamiento /j/. En "**tie**nda" (pa10, 2,33-2,37 s), la misma voz de Paola muestra un /j/
     de ~50 ms con F1 280-375 Hz y F2 2485-2620 Hz antes de la /e/. Ese rastro no aparece en pa1.
   - **La f0** sube de 200 a 315 Hz hacia "-nés", que es el acento de "tenés".
   - No hace falta cambiarla.
3. **16,0-16,4 s · los stems no son de la misma tanda que la mezcla · BAJA (orden de archivos, no se oye).** `stem-voz` y
   `stem-resto` son de 04:42, y `mezcla.wav` y `gen.mjs` de 04:55.
   - La mezcla es igual a (voz + resto) · 10^(4,8/20) con limitador, con 95 muestras de retardo y residuo -55,6 dB. Solo
     difiere en 15,95-16,40 s: el whoosh del giro y el tick del inserto de la etiqueta, movidos por `T.gira = p4i - 0,16`.
   - El MP4 es igual a `mezcla.wav` (desfase 0, diferencia mediana 0,02 dB). Las medidas de voz contra resto siguen
     valiendo: en ese tramo no hay voz.
   - Corrección: regenerar los stems con `MEDIR=1` para que el registro quede coherente.
4. **21,0-21,6 s · stinger: la suma del resto llega a -29,3 LUFS momentáneos · BAJA (informativo).** Ahí suenan juntos el
   stinger, el golpe de la cabeza de Mica (21,3), el murmullo, la música cortada y el whoosh al cartel. Cada efecto queda bajo
   -31 por construcción (techos de -34/-36 después del +3), así que la regla "por efecto" se cumple. Es un acento de 0,3 s
   sin voz. No hace falta tocarlo, salvo que se quiera que el tramo entero quede bajo -31.
5. **0-47,7 s · contraste lleno/vacío de la cama, a medias (r2 #1) · BAJA.** Lo pedido en la r2 se cumplió:
   - La cama subió unos 8-10 dB. El resto da -33,8 LUFS integrado en la parte 1 y -37,6 en la parte 2, contra -42/-45 en la r2.
   - Antes del stinger, el resto no baja de -35 dB, y el corte seco de la música ahora tiene cuerpo.

   Lo que queda: el contraste entre la parte 1 (fila) y la parte 2 (local vacío) es de ~4-5 dB, no los ~8 pedidos. La
   mediana con voz es 22 LU de voz sobre el resto. Si se quiere más "local lleno", el murmullo de P1 admite +2/+3 dB más:
   el peor tramo con voz está en 6,8 LU (13,2 s), así que en ese punto no hay margen y habría que bajar el murmullo justo
   en 12,9-13,4.
6. **3,87 s y 6,38 s · tomas fuente de g2 y g3 con muestras en 0 dBFS · BAJA (no audible).** `03-graciela-a` tiene 42 muestras en
   full scale y `05-graciela-c` tiene 34, en rachas de ≤ 3 muestras (≤ 62 µs). Vienen así del TTS. En las voces armadas
   quedan como flat factor 5,1 y 4,4 a -4 y -2,5 dBFS. En el MP4 el flat factor es 0. No se oye, así que no hace falta
   corregir. Si se regraba algo de Graciela, conviene preferir tomas sin recorte.
7. **47,67 s · duración · BAJA.** Igual que en la r1 y la r2: pasa los ~45 s que el repo da como tope para diálogos. Ya se aceptó.

## Lo de la ronda 2, verificado

| r2 | Estado | Medida |
|---|---|---|
| #1 cama enterrada | **a medias, bien** | Resto parte 1 -33,8 / parte 2 -37,6 LUFS (antes -37,8 todo). Pre-stinger ≥ -35. Contraste 4-5 dB (punto 5) |
| #2 cierre 3,24 s | **OK** | Corte a la tarjeta en 44,667 (cuadro), fin 47,667: **3,00 s**. Paola 44,72-47,34, cola 0,33 s, final en fundido hasta -68 dB |
| #3 "El Chuy me queda lejos." | **OK** | Toma 12-walter-a. Sin contexto: es-UY "el Chuy me queda lejos" 0,92 (Chuy 0,87), `latest_long` 0,91, `latest_short` 0,92 |
| #4 "¿Ya está?" | **sigue** | Punto 1. Ahora hay con qué elegir: toma 21-graciela-b |
| #5 "¿Tenés…?" | **OK** | Punto 2: es "tenés" |
| #6 narrador pisa la parte 2 | **OK** | Narrador 21,62-23,75, iris en 23,6-23,8 (cuadros), corte en 23,92. Graciela entra en 24,31 (0,56 s después) |
| #7 pausa del callback | **OK** | "¿Y mi nuera se entera?" termina en 34,45 y "Es un regalo…" entra en 35,07: **0,62 s** |
| #8 bip del lector sin acción (42,32) | **OK** | Sacado. El único `k-pep` queda en 31,51 (lee la tablet), con el ding en 31,83 sobre el cambio de pantalla (corte en 31,83) |
| #9 campanita en el cuadro 0 | **OK** | Sacada. En 0-0,3 solo está la caja (0,02) |
| #10 "Después." con el limitador | **OK** | Toma -14,0 LUFS M máx (1 LU arriba del resto de las líneas, como se pidió), pico -0,45 (techo 0,95), sin flat. STT "después" 0,97 |
| #11 burbuja de g5 | **OK** | "¿Ya está? / ¿Y mi **nuera** se entera?" en dos renglones (32,0-34,4) |
| #12 duración | sigue | Punto 7 |

## Lo que está bien (números)

- **MP4 final:**
  - Integrado **-14,0 LUFS**, LRA 3,5 LU.
  - Pico verdadero **-4,3 dBFS**, pico de muestra -4,35 dBFS.
  - **Flat factor 0**, 2 muestras en el pico: sin clipping.
  - Audio de 47,68 s.
  - Loudnorm lineal (offset -0,08).
- **Misma tanda:** MP4 = `mezcla.wav` (desfase 0, envolvente ±0,13 dB p95). Para la mezcla contra los stems, ver el punto 3.
- **Voz sobre resto** (stems con +4,8 dB, momentánea pareada a 100 ms, solo con voz > -26 LUFS):
  - Mínimo **6,8 LU** (13,2 s, entrada de "Walter." sobre los pasos y la caja), mediana 22 LU, p10 16 LU.
  - Siguen 9,6 (9,8 s y 30,1 s) y 10,0 (32,1 s).
  - `medir.py` da 12,7.
- **Techo de los efectos:**
  - Sin voz, máximo -31,4 LUFS momentáneos (`medir-sfx.py`). La excepción es la suma del stinger (punto 4).
  - Cada efecto ≤ -31 por construcción (`TECHO`, +3 y +2 con tope en -31).
- **Los 21 parlamentos están y se oyen** (segmentación del stem de voz y STT del MP4, sin contexto):
  - "Pao, vengo…", "tenés el ticket" y "Es un regalo" (x2).
  - "¿Y cuánto salió?" y "después" 0,97.
  - "Walter. Esto no es de acá.", "¿Segura?" y "Tiene el precio en reales."
  - "el Chuy me queda lejos" 0,92 y "una tienda online más tarde" 0,94.
  - "Mira tenía ticket y sin precio" 0,93.
  - "y mi nuera se entera", "es un regalo no se pregunta" 0,93 y "ya se anotó sola" 0,87.
  - "me voy al Chuy" 0,96.
  - "Comenta **cambio** y te mando cómo funciona para tu tienda" 0,91.
  - Solo "¿Ya está?" falla (punto 1).
- **Pausas antes de los remates:**
  - "¿Segura?" → "Tiene el precio en reales." 1,39 s, con el inserto de la etiqueta.
  - "…reales." → "El Chuy…" **0,57 s**.
  - "¿El código, Walter?" → "Me voy al Chuy." **0,66 s**.
  - Callback 0,62 s.
  - El resto de los intercambios va de 0,33 a 0,44 s, variados.
- **Planos:** los cortes del MP4 caen en los `T` de `tiempos3d.js`, redondeados al cuadro. Ninguno pasa de 3 s. Los más
  largos son 34,8-37,3 (2,50 s), el cartel 21,5-23,92 (2,42), 5,63-8,0 (2,37) y 32,53-34,8 (2,27). Cierre 3,00 s.
- **Efectos en sincro**, con cuadros revisados en los puntos que cambiaron en la r2:
  - Giro de la caja en 16,0-16,1, con el whoosh en 15,92 y el tick en 16,24 cuando la etiqueta se asienta en el inserto.
  - Cabeza de Mica sobre la planilla en ~21,2-21,25, con el golpe en 21,3 y el stinger en 21,03.
  - La tarjeta "Comentá CAMBIO" entra en 44,67, con los pops en 44,68 y ~45,1 (línea chica).
  - El resto, igual que en la r2: montaje, reloj, puerta de Q2 en 29,95, tablet y contadores en 39,28-39,58.

## Para el constructor, por prioridad

1 (cambiar "¿Ya está?" por la toma 21-graciela-b y confirmar con STT es-US `latest_long`) · 3 (regenerar stems con `MEDIR=1`) ·
5 (opcional: +2 dB de murmullo en P1 fuera de 12,9-13,4) · 4, 6, 7 informativos.
