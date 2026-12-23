# parrilla-la-cuenta · revisión de sonido y ritmo · r1

Medido sobre `renders/parrilla-la-cuenta-final.mp4` (15 fps) y los stems. Los stems no estaban en `assets/audio`: se regeneraron con `MEDIR=1` en una
copia fuera del repo, y la `mezcla.wav` de la copia salió idéntica byte a byte a la del reel (1 ms de corrimiento contra el mp4).
"hp400" = pasaaltos de 400 Hz, parecido a un parlante de celular. Nadie escuchó el audio: todo es medición y lectura de cuadros (uno cada 0,2 s,
y los 15 por segundo en 12,9-15,1 · 19,6-20,7 · 30,1-31,3 · 37,1-38,3). STT no usado.

## Lo que está bien
- -14,0 LUFS · pico real -2,9 dBTP · sin clipping (factor de aplanado 0) · LRA 5,3.
- Voz contra resto en tramos de 0,5 s: mínimo 16,6 LU, mediana 22,8 (se piden 6).
- Máximo sin voz: -30,9 LUFS en 38,0 s (pips + ding + música), 0,1 sobre el techo; los otros tramos, -31,7 o menos.
- El audio arranca en el cuadro 0 y la voz a los 0,14 s.
- Remates con música cortada: tenedores y techo 6,98-8,67; antes de "Ahora sí." 0,88 s; antes de "Yo." 0,46 s; entre "Yo." y "Recién." 0,32 s.
- Recortes internos de r24 y g22: caen en silencio (todo lo quitado ≤ -38 dBFS), sin palabras comidas. w17 y g22 cambian la burbuja con la voz.
- En sincronía: copa que baja (5,45), tenedores, tres tildes (26,6 / 26,9 / 27,1), "Pérez marcó" (34,96), cinco pips con sus avatares, "Pagado", cartel.
- Ningún plano pasa de 3 s sin cambio. Cierre 3,24 s (tope 3,3), con cambios en 47,9, 48,3 y 49,2.

## ALTAS
**A1 · 20,09 s · la burbuja quema el remate del remate.** "¿sobró vuelto?" aparece en 20,09, justo cuando Pérez empieza a decir "Perdón" (20,10); la voz
dice "¿sobró" recién en 20,6-20,7. Se lee el chiste ~0,55 s antes de oírlo, y "Perdón…" ya estaba escrito 0,3 s antes de sonar. Causa: `CORTE.p14` = 0,29
es el silencio del principio de la toma (0,0-0,30 s es solo aire a -41/-58 dBFS), no la pausa entre las dos frases (0,66-0,78). Además esa pausa quedó
en ~0,12 s: el plan la pide.
Arreglo: en `procesar.sh`, sacarle a p14 los primeros 0,27 s y dejar la pausa en ~0,35 s en vez de 0,1; verificar que `CORTE.p14` caiga en el arranque de
"¿sobró" (calcularlo buscando el silencio después de 0,3 s). Duración casi igual. La boca sale de la misma toma y se acomoda sola.

## MEDIAS
**M1 · 9,88-10,20 s · "Pérez dejó doscientos." / "Entrecot." no se entiende sin "¿Y qué comió?".** Habla la misma persona, con 0,32 s en el medio: sin la
pregunta, "Entrecot." queda suelto y se pierde el chiste. La toma 07-fabian-a está hecha y medida ("Y qué comió", 0,76 s).
Arreglo: devolver f7 en P2d, que ya encuadra a los dos (+0,9 s). Presupuesto abajo.

**M2 · 1,35 s y 25,79 s · "¿Nos dividís la cuenta?" termina cortada.** La toma 01-leandro-a viene truncada del TTS: acaba a -16 dBFS, a 7 dB de su máximo, y cae a
silencio en 40 ms. Es la primera línea del reel y se repite en la parte 2. La 01-leandro-b termina entera (baja hasta -37) y el STT la oyó igual.
Arreglo: usar 01-leandro-b con tempo 1.0 (dura 1,07 s). Lo mismo, más leve, en f2 "¿En partes iguales?" (2,37 s, acaba a -24): la 02-fabian-b cierra a -64 y mide
1,01 s. En s12 (17,96 s) acaba a -31 y la otra toma es peor: alcanza con un fundido de 80 ms.

**M3 · 40,89-41,78 s · "Nada. Pasen." suena pegado.** Entre las dos palabras hay ~0,06 s; el STT oyó "nada pase". Es la frase que cierra la solución.
Arreglo: abrir la pausa a 0,22 s en `procesar.sh` (`0.41:0.45:0.22` sobre 20-fabian-a; ahí hay un valle de -48/-51 dBFS).

**M4 · 13,03-14,13 s · la plata del problema pasa muy rápido.** "La cuenta: $ 9.000" dura 0,5 s y "Faltan $ 1.950" 0,6 s, con la burbuja "Casi dos mil." todavía
arriba; enseguida entra el tercer número. Nadie los dice.
Arreglo: un solo rótulo, "Faltan $ 1.950" con "de $ 9.000" chico abajo, desde 13,03 (1,1 s, sin costo; el total ya se lee en el ticket), y apagar la burbuja al entrar.

**M5 · 47,64-47,80 s · "Gracias." no respira.** Es el remate final y Raúl arranca "Comentá" a los 0,16 s, con el corte a los 0,12.
Arreglo: sostener a Fabián 0,25 s más, sin música nueva. En 19,54-19,72 pasa algo parecido con "Ahora sí.": el corte llega a los 0,18 s; pasarle ahí lo
que se le saca a p14 en A1.

**M6 · 46,87 s · "Gracias." es la voz más fuerte del reel y el plan la pide "bajito".** -10,5 LUFS de máxima momentánea; las demás van de -11,1 a -13,6. Llega a
+3,6 dBFS antes del limitador (~7 dB de limitación).
Arreglo: f23 de +1,5 a -1 dB; r13 ("Ahora sí.", -11,9, también "bajito") de +1 a -0,5; w17 (-13,6) +1.

**M7 · 7,4-8,65, 18,05-18,8 y 34,4-34,9 s · en las pausas de comedia el fuego casi no se oye.** Quedan a -52/-48, -50 y -48 dBFS: en un celular es silencio digital y puede
parecer un corte de audio. El plan pide "queda el fuego".
Arreglo: subir solo `fuego.wav` 6 dB en esos tres tramos (a ~-43 dBFS) y empezarlo en 6,98, no en 8,01. Sin música.

**Presupuesto (techo 52 s):** 51,0 + 0,9 (M1) + 0,16 (M3) + 0,25 (M5) - 0,3 (el inserto de Carolina queda quieto 0,8 s después de "$ 910", 27,2-28,0) = 52,0 s.
Parte 2 + cierre ~51 %. Si no entra, M1 va antes que M5.

## BAJAS
- **38,06 s · el ding de "$ 75 cada uno" no se oye** (2,9 dB por debajo de la cola del quinto pip, hp400). Correr `T.cada` a 38,25 o subir el ding 4 dB y bajar la música ahí;
  de paso, dejar el tramo en ≤ -31.
- **30,92 s · campanita sin puerta:** Pérez solo saluda, no sale ni se ve la puerta. Sacarla, o que se vaya.
- **21,46 s · el stinger de Fabián a cámara** queda en -38 dBFS en hp400 y la mirada dura 0,5 s; a los 0,44 s le entra el whoosh del cartel, 4 dB más fuerte. Whoosh del
  cartel -4 dB.
- **31,30 s · "Falta marcar"**: la notificación sobresale +6 dB en hp400 sobre la música. Bajar la música 3 dB en 31,2-31,7.
- **29,52-32,98 s · 3,5 s sin voz**, a -31/-35 LUFS: es el hueco más largo. Se sostiene porque cambia la imagen cada ~1 s; no alargarlo.
- **24,1-24,3 s · "más tarde…"** se lee entero ~0,45 s y el círculo de la transición se abre sobre el texto mientras el narrador termina (24,32). Abrirlo 0,15 s después.
- **47,80-50,93 s · el cierre va a 1,24 de tempo**, el más acelerado del reel, y es la línea de la acción. Si sobra margen, 1.18 (con el tope de 3,3 s no entra mucho más).

## Oído contra guion.txt (de `medidas.tsv`)
- Coinciden, salvo acentos y puntuación: l1, f2, c3, w4, f5, s6 ("dejo"), s8, g9, f10, r11, r13, p14, narrador, f16, w17, f18, f19, g21, g22, f23, r24.
- f20 "nada pase" (M3). s12 "pensamos que invitaba a la casa": cambia el sentido si se oye así; conviene que una persona la escuche.
- Fuera del guion por recorte previsto: "¿Y qué comió?" (M1).
