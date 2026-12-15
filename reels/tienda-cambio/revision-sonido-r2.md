# tienda-cambio · revisión de sonido y ritmo · ronda 2 (15-12)

Revisor independiente, sin oído: lo de pronunciación sale de STT de Google **sin** `speechContexts` (3 alternativas por
tramo, sobre el MP4 final, la mezcla y el stem de voz) más envolvente y f0. Nada de Chrome. Cuadros del MP4 con ffmpeg
(hoja cada 0,5 s, tiras a 10 fps, diferencia cuadro a cuadro a 30 fps para ubicar cada corte).

**Misma tanda:** `mezcla.wav` = `stem-voz + stem-resto` con la ganancia de `ganancia.txt` (+4,8 dB) y el limitador (residual
-92 dB, 95 muestras de retardo). El audio del MP4 final contra la mezcla: correlación de envolvente 0,9999, desfase 0,
diferencia 0,06 dB. Los cortes del MP4 caen en los `T` de `assets/tiempos3d.js` (2,03 · 3,20 · 4,40 · 5,63 · 8,00 · … · 44,23).

## Veredicto

**Pasa en lo técnico; quedan defectos de gravedad media, ninguno alto.** Sonoridad, pico, voz sobre resto, techo de los SFX
y ritmo de planos están bien. Casi todo lo de la ronda 1 quedó corregido. Lo que sigue sin resolver es la cama (música y
murmullo), que sigue enterrada, y la claridad de dos palabras ("¿Ya está?" y "Chuy" en el remate). El cierre dura 3,24 s.

## Defectos

1. **0-47,5 s · la cama sigue enterrada (r1 #9 y #10, a medias) · MEDIA.** El resto queda en -37,8 LUFS integrado (-38,3 en la r1:
   el "+7 dB a la cama" se comió casi entero con el techo). La mediana del resto por tramos de 0,1 s es -42 a -45 dB en
   casi todo el reel. Con voz, el resto queda **22-29 LU** debajo (la norma pide ≥ 6), así que en el celular suena a voz seca.
   - El contraste lleno/vacío no se oye: parte 1 con la fila -43,8 dB y parte 2 con el local vacío -43,0 a -43,7. El
     murmullo existe, pero ~30 dB debajo de la voz.
   - La música que "se corta seca" en el stinger llega a -43/-44 dB (20,4-20,9 s) y el corte sigue sin oírse.
   - Corrección: subir la cama (pizzicato y murmullo) +4/+5 dB. Hay margen: el peor tramo con voz queda en 10 LU con la
     medición pareada y en 6,5 con la de `medir.py`, y ninguna cama llega a -31. Que el murmullo de la parte 1 quede
     ~8 dB arriba del ambiente de la parte 2, y que antes del stinger la música no baje de -38.
2. **44,23-47,47 s · cierre de 3,24 s · MEDIA (regla: ≤ 3 s).** La tarjeta "Comentá CAMBIO" entra en 44,23, Paola termina en
   46,92 y quedan 0,55 s de cola. Corrección: cola de 0,25-0,3 s (el fundido de música ya es de 0,3 s, así que no se pisa
   con "para tu tienda") → 2,95-3,0 s. Otra opción: arrancar la tarjeta en "CAMBIO" (44,68).
3. **19,47-20,84 s · w3 "El Chuy me queda lejos." · MEDIA (el remate del remate).** "Chuy" es inestable en la mezcla
   final. STT sin contexto: "el **primer** queda lejos" (19,35-20,95), "el **chisme** queda lejos" (0,66) o "**LG** me queda
   lejos" según dónde se corte. En el stem de voz solo gana "el Chuy" por poco ("LG" y "chisme" como alternativas).
   "Chuy me" se liga en "chuime". En cambio "Me voy al Chuy." (42,64) sale exacto (0,96). La burbuja lo escribe, así
   que sin sonido se entiende, pero con sonido es el remate. Corrección: probar la toma `12-walter-a` (sin contexto
   "el Chuy me queda lejos" 0,91, contra 0,84 de la c) o meter un respiro de 0,08-0,12 s entre "Chuy" y "me".
4. **31,86-32,50 s · g5 "¿Ya está?" (r1 #8, sigue) · BAJA-MEDIA.** Con los +3,5 dB quedó a -16,2 LUFS, 2,5 LU debajo del resto de
   la línea (-13,7). El STT no oye nada en ese tramo, ni en el MP4 ni en el stem ni en la toma suelta. "ya" y "está"
   duran ~0,55 s en total y la "s" casi no está (-60 dB en 0,30 s del archivo). Las tomas a y b tampoco ("YouTube",
   nada). La burbuja lo escribe. Corrección: regrabar solo "¿Ya está?" más marcado y pegarlo, o +2 dB más en ese tramo.
5. **2,19-3,05 s · pa1 "¿Tenés el ticket?" · BAJA (verificar de oído).** En el MP4 final la primera alternativa del STT es
   "**tienes** el ticket" (0,81) y "tenés" queda segunda (0,72). En el stem de voz gana "tenés" (0,79). La f0 sube de 201 a
   310 Hz hasta el final de "-né-", lo que va con el acento de "tenés", así que probablemente está bien. Pero el voseo
   es regla: que alguien lo escuche. Si suena "tienes", usar la toma `02-paola-a`.
6. **21,63-23,81 s · el narrador pisa la parte 2 (r1 #16, mal cerrado) · BAJA.** El iris se abre en 23,45-23,65 y Q1 corta
   en 23,73, pero la voz del narrador termina en 23,81: la cola de "tarde" suena sobre el living. Graciela entra en 24,12,
   **0,31 s** después del narrador, no 0,8 como dicen las notas. Corrección: narrador 0,1-0,15 s antes (P1 - 0,1) o
   g4 a P2 + 0,5.
7. **34,27 → 34,65 s · pausa antes de "Es un regalo. No se pregunta." (callback, remate de Q2) · BAJA.** Hay 0,38 s, igual
   que un intercambio normal. En la parte 1 los remates tienen 0,57 y 0,67 s. Corrección: 0,55-0,6 s (sale de la cola
   del cierre, punto 2).
8. **42,32 s · `k-pep` (vel 0,8) sin acción visible · BAJA.** Suena un bip de lector en el plano general de Q4 y la tablet no
   cambia (sigue "Leé el código del ticket · Sin código no hay cambio", chica en el cuadro). Corrección: sacarlo, o hacer
   que la tablet parpadee o muestre algo en ese instante.
9. **0,12 s · campanita de puerta sin puerta · BAJA.** En el cuadro 0 Graciela ya está en el mostrador y la puerta del
   fondo no se mueve. Corrección: sacarla de P1 (en Q2, 29,78, sí hay puerta).
10. **11,31-11,87 s · pa3 "Después." con el limitador actuando · BAJA.** `norm` le sube ~16 dB (toma -29,7 dB RMS) y el
    `alimiter` 0,89 lo aplasta: pico -1,01 dBFS justo en el techo, 7 muestras. Los +2 dB pedidos no se ven: queda
    ~1,5 LU debajo de "¿Y esta dónde la anoto?" en momentánea máx (en RMS, 1,4 dB arriba). Se entiende (STT "después"
    0,97). Corrección: subir el techo del limitador por voz a 0,95, o normalizar sin limitador y dejar el pico a la mezcla.
11. **32,34 s · burbuja de g5 mal cortada · BAJA.** Dice "¿Ya está? ¿Y mi / nuera se entera?" y corta la pregunta en el
    medio. Corrección: "¿Ya está? / ¿Y mi nuera se entera?".
12. **47,47 s · duración · BAJA.** Pasa del ~45 s del repo para diálogos (aceptado en la r1). Los puntos 2 y 6 no la suben.

## Lo de la ronda 1, verificado

- **#1 "ticket" (g4):** OK. Sin contexto, "Mira tenía ticket y sin precio" (0,94) en el MP4.
- **#2 "Pao" (g1):** OK. "Pao vengo a cambiar esto" (0,84).
- **#3 celular:** OK. Lector 0,90, "Cambiá tu regalo" 1,10, "Otro color" 1,10, confirmado 1,10 s. Tramo sin voz
  27,38-29,88 s (2,5 s), con toques en 27,39, 28,00 y 28,49 y ding en 28,66; el corte de pantalla cae en 27,53 y 28,63.
- **#4 montaje:** OK. Planilla 8,00-8,90, reloj 8,90-9,67, y el rótulo "18 en la fila" se lee 1,67 s.
- **#5 huecos:** OK. 0,35 · 0,32 · 0,38 · 0,44 · 0,35 · 0,37 · 0,35 · 0,35 s (0-16 s y Q3), todos variados.
- **#7 sonoridad pareja:** OK. M máx por línea entre -13,7 y -16,2 (la mayoría entre -14,4 y -15,4).
- **#11 toque de "Azul":** OK. **#14 stinger:** cada efecto bajo el techo. **#15 voces recortadas:** 0 muestras planas,
  flat factor 0.
- **#12 cola y fundido:** la cola existe y el fundido ya no pisa la voz, pero el cierre se pasó de 3 s (punto 2).
- **#6, #8, #9, #10, #16:** a medias (puntos 10, 4, 1, 1 y 6).

## Lo que está bien (números)

- **MP4 final:** integrado **-14,0 LUFS**, LRA 3,3 LU, pico verdadero **-4,3 dBFS**, flat factor 0, sin clipping.
  `mezcla.wav` da -14,0 y -4,4.
- **Voz sobre resto, por tramos de 0,5 s con voz** (+4,8 dB aplicados):
  - `medir.py`: mínimo **6,5 LU**.
  - Medición pareada instante a instante (momentánea de 400 ms): mínimo **10,0 LU** (13,2 s); el resto queda en 12-29 LU.
  - El 7,4 de 29,5 s es la cola de ventana de "Y sin precio".
- **Tramos sin voz:** máximo **-31,9 LUFS** (`medir-sfx.py` sobre el MP4). Ningún efecto pasa -31.
- **Transcripción sin contexto, exacta o con solo grafía distinta:** "Es un regalo", "¿Y cuánto salió?", "Es un regalo.
  No se pregunta." (x2), "Walter. Esto no es de acá.", "¿Segura?", "Tiene el precio en reales." (0,97), "Una tienda online
  más tarde", "¿El código, Graciela?", "¿Y mi nuera se entera?", "Ya se anotó sola" (0,65; alternativa "ya se notó", por
  la sinalefa), "¿El código, Walter?" ("wolter" es grafía), "Me voy al Chuy" (0,96).
  - "¿Y esta dónde la anoto?": el STT oye "y está" otra vez; por acústica es "esta" (r1).
- **Palabra del cierre:** "Comenta **cambio** y te mando cómo funciona para tu tienda" (0,91; "cambió" queda segunda, 0,89).
  "cambio" en 44,60 y el pulso del recuadro en 44,68: en sincro.
- **Pausas de los remates:**
  - "¿Segura?" (15,96) → "Tiene el precio en reales." (17,33): 1,37 s con el inserto de la etiqueta y su tick (16,36).
  - "…reales." (18,90) → "El Chuy…" (19,47): **0,57 s**.
  - "¿El código, Walter?" (41,98) → "Me voy al Chuy." (42,64): **0,67 s**.
  - Stinger en 20,96, 0,12 s después del remate.
- **Planos:** ninguno pasa de 3 s salvo el cierre. Los más largos son 34,43-36,87 (2,44 s), 5,63-8,00 (2,37 s) y el
  cartel (2,30 s).
- **SFX en sincro con lo que se ve (cuadros a 30 fps):**
  - Whoosh en cada corte de P1, caja en 0,02 y hoja más tics de la planilla en 8,0.
  - Cinco tics del reloj desde 8,97, con el salto visible en 8,90-9,0.
  - Bolsa en 9,67, golpe de la pila en 11,25, papel en 11,95, pasos y caja de Walter en 12,59-12,85, giro de la caja en
    16,04 y tick en 16,36.
  - Cartel: pops de las letras en 21,55-22,70; "más tarde…" entra con el "más" del narrador (22,50).
  - Puerta, campanita y pasos de Graciela en 29,7-30,2. La tablet lee en 31,32 y el ding (31,64) cae con el cambio de
    pantalla (31,67).
  - Contadores en 38,85-39,45 con los tildes (39,17), estante en 40,21, pasos y caja de Walter en 40,58-40,81, pasos y
    puerta de la salida en 43,73-43,97.
  - Pops del cierre en 44,25, 44,68 y 44,81.
- **Final limpio:** la voz termina en 46,92 y la música se va en fundido hasta 47,47, sin cortes.

## Para el constructor, por prioridad

1 (cama +4/+5 dB y murmullo con contraste) · 2 (cierre ≤ 3 s) · 3 (toma de "El Chuy…") · 4 ("¿Ya está?") · 5 (escuchar
"¿Tenés…") · 6-12 menores.
