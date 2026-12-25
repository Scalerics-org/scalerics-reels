# Revisión SONIDO, RITMO Y GUION · estetica-que-maria · ronda 2

Sobre `renders/estetica-que-maria-final.mp4` (53,5 s), los stems, `assets/voice` y `portada.png`. Medido en la onda y mirado en cuadros; **nada escuchado por oído**, sin STT nuevo (solo `medidas.tsv`) ni Chrome.

**Veredicto: 0 ALTA · 1 MEDIA · 7 BAJA. Con la MEDIA corregida y el render a 30 fps, por sonido y guion se puede publicar.**

## MEDIA
1. **49,51-50,13 s · "Se fueron: 0" dura 0,62 s: menos que en r1 (0,76), que ya lo marcaba corto.** Es el resultado del caso y la respuesta a "Se fueron 2 sin atenderse / $ 3.200" (que está 1,9-2,2 s). Nadie lo dice en voz alta y entra mientras Lorena gira la cabeza: sin sonido, el "después" casi no se lee. La causa es la mirada a la tablet, que se comió los primeros 0,5 s del plano.
   Arreglo: `T.c = T.q4r + 1.5` (hoy 1.12) y el rótulo en `T.q4r + 0.35` (hoy 0.5), con su `pop`, `ding`, `k-cloth_2` y el alivio de `06-poses.js` corridos igual. Queda ~1,15 s; el reel pasa a ~53,9 s y la parte 2 sube a ~50,7 %. Si se quiere, segunda línea "$ 3.200" en verde (1.800 + 1.400, las dos atendidas).

## BAJA
2. **34,72 y 35,06 s · dos "tic" secos cuando Mario mira a los lados:** no tienen origen en pantalla y saltan ~19 dB de pico sobre el fondo en un tramo sin voz; pueden sonar a clic de edición. Sacarlos o cambiarlos por un roce de tela.
3. **31,50-32,02 s · el formulario completo (nombre, "Depilación de piernas", 45 min, Reservar) está 0,52 s.** Se repite en la confirmación, 1,78 s, así que no se pierde nada. Opcional: +0,2 s.
4. **32,14-33,80 s · "Reserva sola y le llega por WhatsApp":** 1,66 s para 36 letras, a la vez que la confirmación. Justo; mejoró (1,25 en r1). Opcional: entrarlo junto con la confirmación.
5. **49,01-49,51 s · la fila "Depilación y mascarilla · 1 h 15" no se lee en la tablet** (letra de ~15 px, un puño encima). Se entiende por el gesto y el renglón verde; el celular ya lo contó.
6. **Lorena y María Noel son el par de voces más parecido** (225 y 225 Hz de mediana, timbre 1,37). Solo se tocan en 7,4 s ("Acá dice María." → "Llamé el lunes."), donde hay ~5 semitonos de salto y se ve quién habla. Que lo confirme un oído.
7. **Una muestra en cero suelta** en `j2.wav` (0,072 s) y otra en `l26.wav` (2,064 s). No asoman como impulso en la mezcla.
8. **Cierre de 3,37 s**, 0,37 sobre lo pedido: lo pide la voz (3,22). La línea chica está 1,65 s. Se puede dejar.

**Aviso:** el MP4 revisado está a 15 fps (803 cuadros). El que se entregue tiene que salir a 30 y hay que volver a medirle LUFS y pico.

## Medido, bien
- **-14,0 LUFS, pico real -3,1 dBTP**, sin clipping. El audio del MP4 coincide con `mezcla.wav` (residuo 30 dB abajo).
- **Voz sobre el resto:** mínimo 16,1 LU, mediana 25,8 en ventanas pareadas de 0,5 s (criterio viejo: 13,8). Ningún tramo bajo 6. Tramos sin voz: máximo -31,4 LUFS.
- **Parlamentos parejos:** -11,4 a -13,2 LUFS (los tres "¡Yo!" juntos, -10,3).
- **Finales de palabra:** las 25 voces caen solas a -45 dB o menos en los últimos 20 ms. "¡Yo!" de María José ya no está cortado. Entradas con fundido, sin golpe.
- **Empalme de "Acá dice María." (l9, 0,68 s; 6,44 s del reel):** cae en un hueco de ~40 ms (-40/-54 dB); a los lados, -19/-20 y -24/-19. Sin clic y sin nivel cambiado. "María." sale de la toma en la que el STT oyó "María".
- **Las tres Marías seguidas (2,8-5,7 s):** José 286 Hz · Noel 211 · Carmen 168: ~5 y ~4 semitonos (Noel y Carmen estaban a 2). Timbre 2,13 · 2,30 · 1,85. Mario 168 Hz: su par más cercano es María del Carmen (1,65) y no hablan seguidos.
- **"la agregué yo" (toma a)** y **"A las tres, ocupado. A las cuatro, entonces." (toma h)**: el STT oyó la frase entera en las dos.
- **Sincronía:** se paran (0,81), puerta (13,2 y 43,5), campanita (17,23), tecleo (29,3 y 31,0), "Falta el apellido" (29,88), toques, se para cada María (41,3 y 42,8), recuadro de MARÍA (50,6): efecto y acción a no más de un cuadro o dos. La birome sigue sola ~0,45 s después de "una o".
- **Cortes de música:** tras "Mario." ~12 dB y antes de "¿Y la depilación?" ~14: se notan. Antes de "Pero yo venía", ~6: suave, funciona como pausa.
- **Ninguna burbuja adelanta el remate:** "Mario.", el cartel "o" y "la agregué yo" entran con su voz.

## Guion y datos, bien
- **Agenda:** 15:00 Mario 1 h → 16:00 · 16:00 Noel 45 min → 16:45 · 17:00 José 1 h → 18:00 · 18:00 Carmen 45 min + mascarilla = 1 h 15 → 19:15; a las 19:10 está terminando. Sin superposición. Horas, nombres y tratamientos iguales en celular, confirmación y tablet.
- **Lunes 21:10:** 15:00 ocupado, 16, 17 y 18 libres; confirmación 21:11. Coherente con lo que se ve el miércoles.
- **Cifras:** 1.800 + 1.400 = $ 3.200. Mascarilla $ 600, depilación $ 1.400. Nada presentado como estadística.
- **Calendario:** 13-1-2027 es miércoles y 11-1 es lunes (recalculado). El cuaderno dice "enero".
- Ortografía, voseo y signos bien; "Maria" sin tilde solo en la letra del cuaderno. Sin marcas ajenas, salvo WhatsApp como canal; el cartel no dice Scalerics.
- **Portada:** bien. **Descripción:** palabra en la primera línea, "cada persona", videollamada, 6 hashtags.

## Como dueña de un centro
- **¿Se entiende sin sonido? Sí.** Tres "¡Yo!", el cuaderno con un solo "Maria", la mascarilla, las dos que se van con $ 3.200, y la "o" en verde con los carteles a / o. El único flojo es "Se fueron: 0".
- **¿Pega? Sí.** El cuaderno ya no quema el remate: a 6,5 s se lee "Maria" y a 23,3, "Mario". "Con o." lo cobra.
- **¿Lo mandaría? Sí**, por las tres Marías y "ya te tengo". Lorena queda bien parada: se equivoca por la letra y lo reconoce.
- **¿Se ve qué compra? Sí:** hora ocupada que no se ofrece, "Falta el apellido", confirmación por WhatsApp y el día con quién, para qué y cuánto dura.

## Punto por punto contra la ronda 1
**Sonido:** 1 Noel y Carmen: **resuelto** · 2 "Acá dice María.": **resuelto** en la onda (falta un oído) · 3 "la agregué yo": **resuelto**, ídem · 4 "¡Yo!" cortado: **resuelto** · 5 "Falta el apellido": **resuelto** (1,10 s) · 6 confirmación: **resuelto, justo** (1,78 s; BAJA 4) · 7 textos rápidos: **a medias**: "ya te tengo." 0,86, "Quién, para qué…" 1,61, "A las cuatro, entonces." 1,20, bien; "María Noel." 0,73 y "Perdón." 0,55 igual, se oyen; **"Se fueron: 0" empeoró** (MEDIA 1) · 8 "Comentá": **sigue**, aceptado (el acento está en la onda) · 9 recuadro de MARÍA: **resuelto** · 10 entrada de c8: **resuelto** · 11 muestra en cero del narrador: **resuelto** (quedan dos en otras voces, BAJA 7) · 12 cortes de música: **a medias** (el de "Mario." sí; el de P3, suave) · 13 efectos tapados: **birome resuelta**; pasos y revista siguen, sin importancia · 14 c4: sin cambio, correcto · 15 toque sobre el techo: **resuelto** · 16 cierre: **sigue** (BAJA 8).
**Guion:** 1 el cuaderno quemaba el remate: **resuelto** · 2 Lorena y su agenda: **resuelto** (45 min a las 15:00; "Depilación y mascarilla" a las 19:10 y baja la vista) · 3 "$ 3.200": **resuelto** (1,94 s) · 4 la "o" en verde: **resuelto** (~0,75 s entera y "Mario" completo) · 5 1 h 15: **resuelto** · 6 "por WhatsApp": **resuelto** · 7 segunda línea en verde: **sigue**, opcional · 8 Vale se la lleva: **resuelto** (7,5-8,1 s) · 9 "cada persona": **resuelto** · 10 "¿Agregás algo?" en fuentes: **resuelto** · 11 `ideas.md` (línea 352) todavía dice "celular en cada turno": **sigue**, corregir al pasarlo a Hechos · 12 tratamiento ya tildado: **resuelto** (hay un toque).
**Solución:** 26,95 / 53,5 = **50,4 %**. Resuelto.
