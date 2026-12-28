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
