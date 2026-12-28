# parrilla-quien-trabaja · notas del constructor (28-12) · wip en reel/parrilla-quien-trabaja

Todo sale de `node gen.mjs` (assets/tiempos3d.js, compositions/, index.html, assets/audio/mezcla.wav). La escena 3D se edita en `partes/src/0*.js` y se arma con `./mk.sh` (nunca tocar assets/tres.js):
01 salón (boiserie `BOIS`, altura `HB`, franja verde, mantel) · 02 mesa, HELADERA y PAPELES, bandeja, atril, celular, pinza, mano que toca · 03 pantallas (`gaston`, `uno`, `aprobar`, `hoy`) · 04 personajes, lugares, globos, cámaras, PLANOS · 05 poses · 06 render.
**La flecha:** los papeles viven en una tira desplegada (s = metros desde el borde izquierdo de la heladera; pasado `HEL.w` es el costado). La flecha (`FL_P`) se dibuja en esas coordenadas en cada papel: por eso dobla la esquina sola y nunca queda sobre la chapa. `camTira(s, y, distancia)` la sigue y gira 90° alrededor del canto, sin corte.
**CAM_0** es el encuadre madre (P1 y Q4) y **CAM_G** el de las brasas (P3b y Q3r): no tocar uno sin el otro. Base: parrilla-no-quedo.

## Comandos (desde reels/parrilla-quien-trabaja)
```
bash partes/reintentar.sh ; bash partes/medir-tomas.sh   # ya hechos, NO repetir (partes/rec/medidas.tsv)
bash partes/procesar.sh                                  # assets/voice/ desde las tomas elegidas (sin STT)
./mk.sh ; node gen.mjs        # SINAUDIO=1 sin mezcla · MEDIR=1 stems · LIMPIO=1 portada
python3 medir.py ; python3 medir-sfx.py assets/audio/mezcla.wav assets/audio/stem-voz.wav ; python3 lineas.py ; python3 partes/pausas.py
./pk.sh nombre p1+0.4 q3+1    # solo 3D · ./cxc.sh nombre desde hasta (30 fps) · ./snap.sh "$(python3 cortes.py)" ct ; ./pasada-snap.sh p1 0.5 0
bash partes/portada.sh        # fondo limpio + portada (pide el mp4 final)
FPS=15 bash paso10.sh         # el que se entrega va a 30: bash paso10.sh ; después python3 cortes-mp4.py
```

## Voces (elegidas por STT, tono y onda; NADIE las escuchó). STT: 80 s, 44 tomas, una vez cada una
Toma y tempo en `partes/procesar.sh`. w1, f2, r8 son el mismo archivo las dos veces; g5t es g5 por teléfono (pasabanda).
- **Dudosas:** f2 y l15 "¡Yo!" (una sílaba; el STT oyó f2 y l15 "yo") · l7 y r17 (el STT oye "cubres"; en la onda el acento cae en -BRÍS) · f18 "Sí, sí. Dale." (el STT oye "vale"; se le recortó una pausa de 0,63 s) ·
  r10 "Ya sabe." (10-d: baja, cae al final; la alternativa es 10-c, más marcada) · r20 a 1,14: que no suene apurada (el STT oye "Comenta"; el tono sube en -TÁ) · f4 "Está en la hoja.".
- "más" del cartel se leyó en la onda (el STT lo adelanta).

## Duración: 51,3 s
Parte 1 0-20,59 · cartel 20,59-23,01 · parte 2 23,01-48,10 · cierre 3,2. **Parte 2 + cierre 28,3 s = 55 %.**
P1 0 ("¡Yo!" 1,19) · P1r 1,71 · P1f 2,77 · P2 3,93 (la hoja, 1,45 s) · P2r 5,38 · P3 6,69 (tacha 6,81 · sale 7,09 · esquina ~7,9 · RAÚL quieto 8,54-9,39) · P3r 9,39 · P3b 10,17 · P4 13,32 · P4s 13,94 · P4r 16,11 (pausa 0,74; "Ya sabe." 16,85) · P4p 17,97 (rótulo 18,09-20,59; a cámara 20,07) ·
Q1 23,01 (toca 24,13 · con quién 24,25 · elige 25,21 · "Todavía no." 26,47-27,99) · Q2 27,99 · Q2d 29,29 · Q3 31,86 · Q3r 32,86 · Q3i 34,05 (quieta 0,72) · Q3f 34,77 · Q3t 36,02 (toca 36,36 · Aprobado 36,48) · Q3b 37,60 · Q4 39,05 · Q4w 41,14 · Q5 42,74 (pausa 0,66) · Q5r 46,24 · Q5s 47,26 · C 48,10.

## Qué cambió del plan
- Pared: boiserie crema con franja verde y navy arriba; mantel blanco con camino navy (cambio del coordinador, ya en plan.md).
- **Walter a la derecha y Susana a la izquierda:** así la burbuja de Walter no tapa a Raúl ni a Fabián. Las manos en alto son palmas abiertas (con el índice se leía como un gesto feo).
- **"LUCHO" se tacha y la flecha se dibuja sola en P3**, siguiendo la voz; antes de P3 la hoja muestra "LUCHO" sin tachar. En P4 queda completa en el fondo.
- Raúl está detrás de la parrilla, de frente a cámara y a las brasas. En Q2 y Q3, Fabián está detrás del mostrador, al lado, y el celular va en un atril sobre el mostrador (la pantalla mira a cámara: licencia de teatro).
- "La pantalla que no se mueve" lleva abajo "RAÚL: Sí, sí. Dale.". Rótulos nuevos: "El celular de Gastón / de Raúl", "Recién ahí cambia el turno", "Resuelto desde el jueves".
- Q5 son tres planos: los dos, Raúl con el celular, y Fabián que se da vuelta y sonríe. Hay cinco personajes en Q4 (Raúl queda detrás de la burbuja).
- **Lucho:** rulos cobrizos, piel clara, pantalón gris. No se confunde con Fabián ni con Walter.
- Chip "Jueves, 17:01." (el plan decía "17:01.").

## Mezcla
Voz-resto mínimo 11,9 LU (mediana 23); sin voz, máximo -31,3; líneas entre -10,7 y -13,1. La música se corta en "RAÚL", antes de "Ya sabe.", en la pantalla quieta y antes del último "Con el dedo.".

## Pasadas propias
- Armado: LUCHO y RAÚL se salían del papel, papeles amarronados, Raúl naranja por la brasa, burbuja tapando a Fabián, "¡Yo!" encimados, encabezado cortado, azul de los insertos fuera de marca, celular cortado en P2r.
- Pasada 1 (cada 0,5 s desde 0) y un cuadro antes y después de cada corte: antebrazos hundidos en el mantel, colas de burbuja dadas vuelta, dos ganchos de la pared como antenas en un comensal, Walter de nuca en P4p, cara de Raúl tapada al mirar la libreta, tilde de SÁBADO afuera de la franja, textos pegados al borde del botón, Raúl y Fabián cortados en Q2d y Q5.
- Pasada 2 (cada 0,5 s desde 0,25): el índice levantado, la flecha adelantada en el fondo de P1f y P2r. La vuelta de la esquina y Q5, cuadro por cuadro a 30.
- check: 0 errores.

## Render de revisión (15 fps)
3 min 37 s, 770 cuadros, 51,35 s, 1080x1920, -14,0 LUFS, pico -3,2 dBTP, normalización lineal. Mirado a 2 cuadros por segundo y cuadro por cuadro en el iris y las entradas de Q4.

## Dudoso
- Voces sin oído humano. · En P4 y P4p la bandeja de Raúl queda medio tapada por Walter (se ve entera en P4r). · El cierre dura 3,2 s con la frase completa del guion; más corto, solo sacando "para tu parrilla" de la voz.

## Corrección r1 (las tres revisiones + decisiones del coordinador). Reemplaza tiempos, mezcla y portada de arriba
**51,8 s** · parte 1 0-20,5 · cartel 20,5-23,0 · parte 2 23,0-49,2 · cierre 2.58 s · parte 2 + cierre 56 %. Los beats, en `T` (assets/tiempos3d.js).
- **Pinza (alta):** Raúl la agarra con el puño a la vista, por encima de la parrilla (`PIN_H`), y levanta una tira (`TIRA_P`). Igual en todos los planos de la parrilla.
- **Guion, las 7:** "Lucho cubre a Gastón"; "Mozos confirmados 1 de 2 / Falta confirmar 1" (y en el atril y en "Hoy trabajan"); celular de Q5 "Martes / Falta que Fabián acepte"; chips 19:00 y 19:01; "LUCHO" en su burbuja de P3b; "Sistema de turnos a tu medida"; portada "Un solo mozo." / "¿Y el otro?". Bajas: "10 cubiertos × $ 1.500", "Sábado, 19:45.", "Jueves, 19:20." y dos frases de descripcion.txt.
- **Tiempos:** "Todavía no." 1,95 s, sin burbuja ni "Hasta entonces…"; "Aprobado" 1,42 s, rótulo 1,30 s; "Con el dedo." +0,45 s quietos; primer "¡Yo!" 0,66 s; "Falta tu aprobación" 1,2 s.
- **Cierre:** toma nueva 20-f a 1,04, sin "para tu parrilla". (20-e queda de respaldo.) STT total: 86 s, 46 tomas.
- **Rótulo de plata:** el salón sigue (de -43 a -32/-34 LUFS) y a 0,95 s entra "10 cubiertos × $ 1.500" con pop.
- **Arte, medias:** copa y repasador verde legibles, sin el frasco de escarbadientes; Fabián avanza de verdad en Q5 (viene desde el fondo); dientes del ticket recortados y sin sombra sobre la flecha; celular "LUCHO" en P3r; vasos corridos; "¡Yo!" con la palma abierta y lejos de la cabeza; Lucho más atrás y más afuera, burbuja de "¿Puedo elegir?" abajo; sillas corridas; sin sifón; libreta más adentro; boca de Raúl detrás del bigote.
- **Arte, bajas:** cola blanca hasta la punta, burbuja de P3 abajo (no pisa la hoja), la flecha arranca después de la "O", chip del jueves normal, astilla de la nuca de Raúl (`nuca` en personajes.js de esta carpeta), sin comensales detrás de Susana en P4s, platos con borde navy, el botón ya no está bajo la mano.
- **No hechas:** la bandeja de Fabián se corta a la derecha en Q5 (abrir más achica las caras). Bajas 4, 5, 6 y 8 de guion: no tocar o son de ideas.md.
- **Mezcla:** voz-resto mínimo 10,9 LU (mediana 22,9); sin voz, máximo -31,5. "2 de 2", birome y papel, subidos.
- **Pasada** completa cada 0,5 s y un cuadro antes y después de cada corte. check: 0 errores.
- **Render** (30 fps): 8 min 11 s, 1556 cuadros, 51,88 s, -14,0 LUFS, pico -3,1 dBTP, normalización lineal. Mirado a 2 cuadros por segundo y 8 cuadros seguidos en cada corte y cambio.

## Retoque r2 (mismas voces, duración, cortes y mezcla)
- **Pinza:** la tira va fija a la pinza (`Q_TIRA`, 06-render): cuelga agarrada por la punta, con una paleta por delante y otra por detrás. Igual en todos los planos de la parrilla. La portada se rehízo porque Raúl se ve atrás.
- **Q2d:** el puño y la copa más abajo, la cabeza de Fabián menos inclinada: la boca queda libre.
- **Bajas:** boca de Raúl cerrada hasta que gira a cámara (9,4); mano de Susana derecha en P4s; brillo de los ojos de Raúl parejo en "Ya sabe."; "confirmar 1" con aire en el atril.
- **No hechas:** 3 (paño rígido), 5, 9 y 10.
- check: 0 errores.
- **Render** (30 fps): 1556 cuadros, 51,88 s, -14,0 LUFS, pico -3,1 dBTP, normalización lineal. Los planos tocados, mirados cuadro por cuadro en el mp4.
