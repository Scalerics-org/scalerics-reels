# taller-el-ruido · notas del constructor (25-12) · wip en reel/taller-el-ruido

Todo sale de `node gen.mjs` (assets/tiempos3d.js, compositions/, index.html, assets/audio/mezcla.wav). La escena 3D se edita en `partes/src/0*.js` y se
arma con `./mk.sh` (nunca tocar assets/tres.js): 01 luces · 02 auto y taller · 03 tarjetas · 04 mundo nuevo (termo, cabina de frente en x = 60, asiento de
atrás en x = 80, esquina en x = 110, `rueda()` = el termo que rueda) · 05 pantallas (celular con visor real, tablet, papel en x = 140) · 06 poses · 07 burbujas,
cámaras y PLANOS · 08 render, `globos()`, `asiento()`, cinturón y miniaturas de los videos (se sacan una vez con la misma escena).
`TAC` en gen.mjs: los tres golpes de cada voz, medidos con `partes/golpes.py`, y los del termo (0 / 0,41 / 0,82 s: el mismo ritmo).

## Comandos (desde reels/taller-el-ruido)
```
bash partes/reintentar.sh ; bash partes/medir-tomas.sh   # ya hechos, NO repetir (partes/rec/medidas.tsv)
bash partes/procesar.sh                                  # assets/voice/ desde las tomas elegidas (sin STT)
./mk.sh ; node gen.mjs        # SINAUDIO=1 sin mezcla · MEDIR=1 stems · LIMPIO=1 portada
python3 medir.py ; python3 medir-sfx.py assets/audio/mezcla.wav assets/audio/stem-voz.wav ; python3 lineas.py
./pk.sh nombre p3i+0.4 q3t+1   # solo 3D, tiempos relativos a los beats · ./cxc.sh nombre desde hasta (30 fps)
./snap.sh "$(python3 cortes.py)" cortes ; ./pasada-snap.sh p1 0.5 0
FPS=15 bash paso10.sh ; bash wip.sh "<paso>"
```

## Voces (elegidas por STT, duración y golpes contados en la onda; nadie las escuchó). STT: 91 s, 44 tomas, una vez cada una
Toma y tempo en `partes/procesar.sh`. Las cuatro onomatopeyas son la grafía B (`¡tac! … ¡tac! … ¡tac!`): tres picos con aire; el tempo entre golpes se llevó a ~0,4 s.
- **Dudosas:** w9 "¡Óscar! ¡Escuchá!" (en las cuatro tomas el STT oye "Buscar escuchar"; se eligió la de CHÁ más larga) · w1 (el STT no escribe "Óscar", la onda tiene
  las dos sílabas) · w6-a la oyó bien. w10-d ("con vos se porta bien"), o14-b y o16-b las oyó enteras.
- "Con vos se porta bien." es el mismo archivo las dos veces; "Óscar, hace tac, tac, tac." y "¡Ahí está!", también.

## Duración: 52,97 s
Parte 1 0-21,12 · cartel 21,12-23,32 · parte 2 23,32-49,66 · cierre 49,66-52,97 (3,31). **Parte 2 + cierre 29,65 s = 56 %.**
P1 0 · P1o 2,37 · P1w 3,15 · P1p 4,83 (papel) · P2 5,57 (callados 1,42 + 0,22) · P2o 6,99 · P2w 8,90 (pausa 0,5) · P3 10,71 · P3b 11,90 (termo al asiento) · P3c 12,52 · P3i 13,04
(TAC 13,48 / 13,89 / 14,30) · P3w 14,56 · P4 15,54 · P4b 16,93 (nada, 0,72) · P4c 17,65 · P4d 18,25 · P4e 18,85 · P4f 20,58 (rótulo de plata 17,71-20,58) · Q1 23,32 · Q1c 26,43 (celular 3,28) ·
Q2 29,71 · Q2o 31,15 · Q3 31,71 (play 34,16) · Q3i 36,75 · Q3t 37,65 (pausa 0,82 antes de Q3w) · Q3w 40,02 · Q4 41,69 · Q4o 43,56 · Q4e 45,50 · Q4p 46,38 · Q5 47,76 · Q5c 48,98 · C 49,66.

## Qué cambió del plan
- Salieron la 17 y la 18 ("¿Qué te debo?" / "Un mate."): con ellas daba ~55 s. Es el primer recorte previsto.
- Walter marca los tac con la **mano abierta**, no con el índice. · Óscar y Maxi asoman la cabeza de costado adentro del motor.
- P3b tiene brazo de Walter (mano apoyada arriba del termo). En el golpe: rayitas crema, la puerta se mueve y el termo rebota.
- P4e: palmea el capó, no el techo (es donde está parado). · Zócalo navy hasta 1,3 m y crema arriba: la campera crema de Walter se perdía contra una pared crema entera.
- Q3t no tiene el atril: tapaba a Óscar. · Q4: el clac-clac-clac y Maxi van en el mismo plano, con la tablet adelante. · Q4e: Óscar aprieta el botón del elevador y dice "Al elevador.".
- Las miniaturas y el visor son la escena 3D de verdad; en el visor el termo asoma ~0,3 s en el borde de abajo.

## Mezcla
Voz-resto mínimo 9,2 LU (mediana 25). Sin voz, máximo -30,9. El TAC va casi en ese techo (-31,7); en la tablet, con pasaaltos de 400 Hz.

## Pasadas propias
- Armado: capó y burbujas tapando caras, Maxi con las piernas al aire entre las butacas, termo cortado, la correa del motor como una "L" negra sobre el buzo de Maxi, TAC encimados, rótulo sobre la fecha
  de la orden, Óscar metido en el auto (P4f) y en la tablet (Q2o, Q3), termo casi afuera en "Fue el termo.", círculo sobre la barra del video.
- Pasada 1 (cada 0,5 s desde 0): la birome sin mano, la palma de Walter sobre la cara de Maxi, tablet cortada, la línea del cierre entraba transparente.
- Pasada 2 (cada 0,5 s desde 0,25, un cuadro antes y después de cada corte, el rodado cuadro por cuadro): termo que bajaba solo en P3b, manga cortada en el papel, panel vacío un cuadro, la llave en el aire,
  Walter de perfil con la ceja hundida y medio termo tapado por el brazo (ahora de tres cuartos y el termo entero), chip sobre la burbuja.
- Sobre el primer mp4 (3,75 cuadros por segundo): el pulso verde del toque se veía desde antes del toque (celular y play), el tercer TAC de la tablet duraba 0,2 s, portada con el texto sobre las bocas. Se volvió a renderizar.
- check: 0 errores.

## Portada
`LIMPIO=1 VER=cam:0.26,1.62,4.2,0.12,0.62,-0.2,44 SINAUDIO=1 node gen.mjs && ./snap.sh 1.32 portada` → portada-src/fondo-limpio-0.9.png; después `SINAUDIO=1 node gen.mjs` y desde la
raíz `flock /tmp/hyperframes.lock node herramientas/portada.mjs taller-el-ruido` (pide que exista el mp4 final).

## Render de revisión (15 fps)
14 min 50 s, 795 cuadros, 53,0 s, -13,95 LUFS, pico -2,6 dBTP. El primer mp4 se miró entero a 3,75 cuadros por segundo; el segundo, a 1 por segundo y 26-37,5 s a 4 por segundo.

## Dudoso
- Voces sin oído humano (arriba): sobre todo si los "tac" se oyen graciosos y si se entiende "¡Óscar!" en w9.
- Q3: los tres quedan apretados y a Maxi lo tapa a medias Walter. · P2 y Q1: la franja de abajo es el capó blanco liso. · El rótulo de plata tapa parte del termo en P4c-P4e.
- 34,5 s (toque + primer TAC de la tablet): -30,9 LUFS, 0,1 sobre el techo. · Cierre 3,3 s.

## Corrección r1 (las tres revisiones + decisiones del coordinador). Los tiempos de arriba son los de r1; los nuevos, en `T` (assets/tiempos3d.js)
**53,0 s** · parte 1 0-21,12 · cartel 21,12-23,32 · parte 2 23,32-49,93 · cierre 49,93-53,0 (3,07) · **parte 2 + cierre 56 %**. rótulo 18,31-20,58 · celular 27,04 · Q2 30,02 · Q3 31,98 (play 34,43) · Q3i 37,02 ·
Q3t 37,92 · Q3w 40,29 · Q4 41,96 (CLAC 42,32, Maxi 42,86) · Q4o 44,05 · Q4e 45,99 · Q4p 46,83 · Q5 48,13 · Q5c 49,25.
- **Cabina:** cinturones (`crearCinturon`: la cinta se calca con rayos sobre el pecho) en gris claro (Óscar, Maxi) y navy (Walter, Graciela); puños cerrados sobre el aro (`crearPunoVolante`, la
  muñeca sale de `aroW`); celular de Graciela con la pantalla a cámara; puente de los lentes centrado (era la barra negra; arreglado en el personajes.js de esta carpeta).
- **Toques:** `crearManoToque` + `crearBrazoLibre`: Óscar llega al play y Maxi desliza por delante, con brazo y manga. Walter señala con el índice en "¡Ese no fui yo!".
- **Q3 / Q3t:** Maxi del otro lado de Óscar; en Q3 está 20 cm más alto (los pies los tapa el carrito). **P4e:** Walter al costado del auto, la mano baja sobre la chapa; rótulo de plata arriba, desde "Viernes.".
- **Burbujas de los golpes:** una tarjeta por cada "tac" (`TACG`): crecen con el texto; en P1, entera desde el cuadro 0. "Yo grabo." en dos tiempos (el corte al celular va después de que lo dice).
- **Q4:** tres CLAC crema, 3 golpes, m15 0,22 s más tarde. · Video frenado 0:08 · reloj 9:15 desde Q4 · sin patente cortada en Q4o, Q2o, P4f, Q3t, Q3w y C.
- **Voz:** "Óscar," de w1 = 21-b (el STT oye "Oscar"); "¡Óscar!" de w9 = 20-a (el STT sigue oyendo "Buscar"; la "s" aspirada sube de -58 a -26/-34 dB); fundido en la "r" de "escuchá"; w3 con las "c" enteras; o19 a tempo
  1,21; `deglitch.py` también después del último silenceremove. STT: 95 s (4 tomas nuevas).
- **Sonido** (`partes/niveles.sh`): el TAC se rehízo (420-5000 Hz, compresión, cola de 0,12 s): en 500 Hz-4 kHz pasa de -29 a -26,4 dB con el mismo techo; en el celular, de la voz afuera y ≥ 27,44 s. Palmadas en huecos de la voz, ~12 dB
  sobre el fondo. Música: sube en P4 para que se note el corte, vuelve en "¡Ese no fui yo!" y corta después de "termo". Voz-resto mínimo 9,2 LU; sin voz, máximo -31,1.
- **Portada:** `LIMPIO=1 VER=cam:0.26,1.62,3.75,0.14,0.92,-0.2,44 SINAUDIO=1 node gen.mjs && ./snap.sh 1.32 portada`; título en dos renglones (escala_grande 0,72).
- **Render r2** (15 fps): 795 cuadros, 53,0 s, -13,98 LUFS, pico -2,9 dBTP. check: 0 errores. Mp4 mirado entero a 3,75 cuadros por segundo y 4 cuadros seguidos en cada corte.
- Dudoso: "¡Óscar!" de w9 sin oído humano · en Q3 el borde izquierdo corta un poco el pelo de Maxi y la tablet · en 32-33,9 s la nariz de Óscar queda tapada por la cabeza de Walter.

## Corrección r2 (5 medias y las bajas baratas; sin tocar voces, guion, tiempos ni encuadres)
- **Maxi (Q4):** `BRAZO_M` queda todo el plano: desliza, sale por delante hacia la derecha y afuera baja a apoyarse en el carrito; codo por fuera del torso. Mirado a 30 fps.
- **Palmada al auto:** mano nueva `crearManoAgarra` (dos falanges, uñas y nudillos) palma abajo sobre la chapa, arriba del faro (`PAT_AUTO`). La misma mano, más cerrada, agarra el termo en P3b.
- **Cinturones:** una sola malla del pecho al parante y hasta el techo (`ancla`), sin rendija. · **Celular:** soporte más cerca; Graciela lo toma y lo gira en 5 cuadros.
- **Palmadas (sonido):** pasaaltos 350 Hz, ~4 dB más en 500 Hz-4 kHz; la segunda 0,08 s después (la imagen, 0,03: si no, el contacto caía pegado al corte). Sin voz, máximo -31,2.
- Bajas: patente oculta en P1w, vidrios oscuros en la esquina (P3c, Q5c), burbuja de w6 más chica y arriba, pulso del toque dentro del botón, coma de la portada.
- No hechas: cabezas de Walter y Óscar pegadas en 39,5 (pedía mover el encuadre) y la "c" de "hace" (voces).
- **Render final** (30 fps): 29 min 8 s, 1590 cuadros, 53,0 s, 1080x1920, -13,98 LUFS, pico -2,7 dBTP. check: 0 errores. Mirado: 5 cuadros seguidos en cada corte, 25,4-25,7 y 42,2-42,7 cuadro por cuadro, y el resto a 2 por segundo.
