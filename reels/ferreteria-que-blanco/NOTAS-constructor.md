# ferreteria-que-blanco · notas del constructor (27-12) · wip en reel/ferreteria-que-blanco

Todo sale de `node gen.mjs` (assets/tiempos3d.js, compositions/, index.html, assets/audio/mezcla.wav). El 3D se edita en `partes/src/0*.js` y se arma con `./mk.sh` (nunca tocar assets/tres.js):
01 utilidades, tarjetas, manos · 02 el rincón de pinturas (casillero de 14), `crearTarro`, tapas, rodillo, el living (`LUGAR`, `COL_P`, `pared(n)`) · 03 pantallas · 04 cámara · 05 personajes, globos, rótulos, cámaras, PLANOS ·
06 poses · 07 render, `colgar()` (tarro del asa), `sacarFoto()` (la foto de Graciela es el living de verdad, renderizado al cargar), `hablarBajo()` (burbuja en el pecho: la pared queda libre).
**CAM_0** = encuadre madre (P1, P3, Q1, Q2, Q4) · **CAM_L** = la pared (P2, P2b, Q3l), no se mueve. Personajes: `personajes.js` de taller-mas-o-menos + `delineadoCorto` de dist-la-nuestra.

## Comandos (desde reels/ferreteria-que-blanco)
```
bash partes/reintentar.sh ; bash partes/medir-tomas.sh   # ya hechos, NO repetir (partes/rec/medidas.tsv)
bash partes/procesar.sh          # assets/voice/ desde las tomas elegidas (sin STT)
./mk.sh ; node gen.mjs           # SINAUDIO=1 sin mezcla · MEDIR=1 stems · LIMPIO=1 / VER=cam:… portada
python3 medir.py ; python3 medir-sfx.py assets/audio/mezcla.wav assets/audio/stem-voz.wav ; python3 lineas.py
./pk.sh nombre p1+0 q3+0.3       # solo 3D, tiempos relativos a los beats · ./pasada-snap.sh p1 0.5 0 · ./snap.sh "$(python3 cortes.py)" ct
FPS=15 bash paso10.sh ; bash wip.sh "<paso>"
```
Portada: ver `nota` en portada.json; después, desde la raíz, `flock /tmp/hyperframes.lock node herramientas/portada.mjs ferreteria-que-blanco` (pide el mp4 final). No correr mk.sh ni gen.mjs durante un render.

## Voces (elegidas por STT, duración y curva de tono; NADIE las escuchó). STT: 109 s, 60 tomas, una vez cada una
Toma, tempo y recortes en `partes/procesar.sh`; todas a la misma momentánea. Mismo archivo dos veces: s1, g2, s3, s5, g7, c9.
**Dudosas:** g2-d "¿Qué blanco?" (el STT oye "qué manco"; las otras tres, solo "blanco") · g19-b "Ahí." (0,36 s, el STT no oye nada; la a dura 1,38) · s16-b "Para el living." (oye "para living") · c12-a (no oye "Qué") · s3-a sirve para las dos partes.

## Duración: 52,0 s
Parte 1 0-22,35 · cartel 22,35-24,84 · parte 2 24,84-49,05 · cierre 49,05-52,0 (2,95). **Parte 2 + cierre 27,2 s = 52 %.**
P1 0 · P1t 1,91 (los 14) · P1s 3,06 · P1v 4,07 (el living) · P1f 4,67 (el abanico) · P1c 6,50 · P2 8,07 (L2 9,77 · L3 11,34 · L4 11,74 · L5 12,14 · "Pistacho." 13,48) · P2b 14,42 (la plata: 14,52 y 15,52) · P3 16,54 · P3f 17,53 (la foto) · P3g 19,13 (pausa 0,8) · P3c 21,33 ·
Q1 24,84 · Q1t 25,97 · Q1e 28,12 · Q2 28,86 · Q2t 30,75 · Q2s 31,56 · Q2b 32,57 (ficha 33,73) · Q2d 35,17 · Q3 36,47 · Q3l 37,57 · Q4 40,75 · Q4f 41,89 · Q4g 42,59 · Q4d 44,56 (pausa 0,65) · Q4i 47,63 · C 49,05.

## Qué cambió del plan
- **Recortes:** sin "Gustavo," en la 09 y sin "Cuatro litros, en setiembre." en la 17 (se lee en la ficha); inserto del living 0,6 s; litros 3 y 4, 0,4 s cada uno (se quedaron).
- **Parches: 2 arriba y 3 abajo** (el plan decía 3 y 2): el primero, abajo al medio, tapa el revoque y es el que señala el rodillo en Q3, a la altura de Susana.
- Rosado, manteca, lila y pistacho un poco más fuertes que en la tabla (la luz los lavaba). Probado a 270 px y JPG: se cuentan cinco.
- El tarro de cada litro va en un banquito (no en la mano): todos dicen "BLANCO …". Tarros de metal gris, no crema: el chorreado no se veía.
- Las burbujas del living van en el pecho, con la cola hacia arriba. "Litro N" arriba.
- En la parte 1, "¿Qué blancos son?" suena sobre la foto. "La misma fórmula de setiembre" entra ya en el inserto de la tablet.
- En el cierre el tarro de Graciela está sobre otro tarro: en el mostrador lo tapaba la tarjeta.
- Chaleco de Gustavo rehecho (05): los bordes salían rotos en todos los reels anteriores.

## Mezcla
-14 LUFS; voz-resto mínimo 9,2 LU (ventanas pareadas; mediana 21); sin voz, máximo -31,2. Rodillo real CC0 (fuentes.md). La música se corta en "Pistacho.", en la pausa de P3 y en la de Q4.

## Pasadas propias
- Armado: casillero tapado por la burbuja, abanico hundido en el mostrador, dedos que atravesaban las tapas, caras de perfil, tarjeta que tapaba los parches, planos a dos cortados.
- Pasada 1 (0,5 s desde 0) y cortes: el tarro tapaba la boca de Gustavo en Q1, el tarro pegado a la nariz de Susana en Q2d, cola de "Pistacho." al revés, la patilla de Graciela se leía como otra cara, "Susana · Living" se borraba sin leerse, cara cortada en P1c, rodillo sobre la cara de Susana en Q3l.
- Pasada 2 (0,5 s desde 0,25): Gustavo cortado al final de Q4g, tapas contra el borde, la mano del rodillo que atravesaba el banquito, el chaleco.
- Sobre el mp4: patas del banquito asomando detrás del rótulo de la plata, placa final semitransparente, portada con los parches debajo del sello.
- check: 0 errores.

## Render de revisión
15 fps, 52,0 s, ~4 min, -14,0 LUFS, pico -3,2 dBTP, lineal; sin voz, máximo -31,2. Mirado a 2 cuadros por segundo y 8 cuadros seguidos en cada corte (`FPS=15 python3 cortes-mp4.py`). El que se entrega va a 30: `bash paso10.sh`.

## Dudoso
- "SUSANA" de la etiqueta chorreada (Q2) se lee "SUSA A": es a propósito (plan), pero conviene mirarlo.
- La muestra de "Blanco tiza" es del mismo color que el fondo de la ficha: se ve por el borde.
- Q3l: Susana mira la pared casi de espaldas; el chiste depende de la burbuja y del rodillo.
- P2: el rodillo tapa el final de "BLANCO" en el tarro del banquito (sin corregir en r1).

# Ronda 1 → r2 (lo vigente: manda sobre lo de arriba)
**52,0 s** · parte 1 0-23,28 · cartel 23,28-25,77 · parte 2 25,77-49,05 · cierre 49,05-52,0 (2,95) · parte 2 + cierre 26,2 s = 50,4 %.
P1 0 · P1t 1,91 · P1s 3,06 · P1v 4,07 · P1f 4,62 · P1c 6,45 · P2 8,02 (L2 9,92 · L3 11,49 · L4 11,86 · L5 12,23 · "Pistacho." 13,57) · P2b 14,51 (la plata 14,61 = 1,3 s y 15,91 = 1,6 s) · P3 17,51 · P3f 18,50 · P3g 20,10 (pausa 0,8) · P3c 22,30 ·
Q1 25,77 · Q1t 26,90 · Q1e 29,05 · Q2 29,79 · Q2t 31,06 · Q2s 31,88 · Q2b 32,89 (ficha 34,05) · Q2d 35,31 · Q3 36,67 · Q3l 37,77 ("Ahí." 39,04) · Q4 40,95 · Q4f 42,09 · Q4g 42,79 · Q4d 44,76 (pausa 0,65) · Q4i 47,78 · C 49,05.

- **Voces:** g2 = 02-gustavo-c · Q2 abre con "Dame más del blanco." (s1c: la misma toma de s1 sin "Gustavo,"; de ahí sale el tiempo de la plata) · c23 a 1,15. Sin STT nuevo.
- **Arte:** A1 el tarro de Q1 al costado, la mano en la tapa y el brazo unido · M1 Gustavo se arrima y apoya el rodillo en el centro del primer parche (`PUNTA_ROD`) · M2 mira la tablet con los ojos, cara entera · M3 Graciela de frente, dos aros · M4 cola hacia el borde
  izquierdo · M5 el tarro sobre un mueblecito, entre las dos cabezas; el rodillo abajo · M6 colas cortas en el living · M7 tablet grande, con el tarro de 1 litro dibujado en la ficha · M8 muestra = tarrito con la pintura que chorrea, fichas sobre gris azulado.
  B1-B11 hechas (flecha dibujada en `crearRotulo`, dorso de la tablet, tapas apoyadas, puño verde, cinco marcos en la foto, cuello de Susana y chaleco rehechos). Portada: tarro sin etiqueta.
- **Sonido:** plata, litros 3 y 4 y ding más bajos, sin rodillo en Q3, roce y pasos cuando Susana cruza, tarro al mostrador en Q2d.
- **Guion:** "Nueva ficha" / "Copiada de: Susana · Living" (la de Susana no se toca) · "La misma fórmula / y el paño entero" · litro 2 "BLANCO HIELO" · "BLANCO NOVIA" 0,3 s antes de "Rosado." y a la vista todo el litro · "Diciembre." · "Buscás por…" · descripcion.txt "anotás cada pintura…".
- **Sin hacer:** sonido 8 (0,2 s más de aire al final: no entra en los 52 s) · guion B2 ("Blanco tiza" no está entre los cinco: queda como guiño) · B7 (si preguntan: $ 3.250 es a precio de mostrador) · B9 (`ideas.md` está fuera de esta carpeta: lo corrige el coordinador).
- **Mezcla:** voz-resto mínimo 8,6 LU, mediana 21,4; sin voz, máximo -31,4.
- **Pasada propia** (cada 0,5 s desde 0,25): la muestra se probó como tapa, pincelada y tarrito; el puño de Graciela parecía una pulsera; la tapeta vieja del chaleco colgaba hecha tiras.
- **Cortes cuadro a cuadro** (mp4 a 30 fps, `python3 cortes-mp4.py`): la burbuja "Blanco tiza." asomaba 2 cuadros en Q2d (35,33): sacada, y render de nuevo.
- **Render r2 (30 fps):** 52,0 s, 1560 cuadros, -14,0 LUFS, pico -3,0 dBTP, lineal; sin voz, máximo -31,3. check: 0 errores. Es posterior al último cambio.

# Ronda 2 → final (mismas voces, tiempos y textos)
- **Arte:** N1/B-e Gustavo más a la derecha, el mango casi vertical (`DIR_ROD`), la cara hacia cámara; baja el rodillo cuando Susana cruza (39,43-39,73) · N2 tarro más a la izquierda, mano con la palma en la tapa (`MG.tapa`), sin puntitas · N3 cola triangular hacia abajo a la izquierda ·
  B-a solapas de Susana en una sola pieza hasta el cuello · B-b cejas más altas · B-c Susana más hacia cámara · B-d chaleco ceñido abajo · B-f, B-g, B-h hechas.
- **Sonido:** rodillo a -44 al apoyar en "Ahí." · la "P" de "Pistacho." 8 dB más baja (`partes/plosiva.py`). · **guion.txt:** orden del rótulo de Q3.
- **Sin hacer:** aire al final y guion 1 y 2 (moverían tiempos o textos aprobados) · guion 3 (oír "Le cambio el nombre.") · guion 5 (`ideas.md`, del coordinador).
- **B-f a medias:** la nuca de Gustavo todavía roza el borde derecho en 2,8-3,05.
- **Render final (30 fps):** 1560 cuadros, -14,0 LUFS, pico -3,2 dBTP; sin voz, máximo -31,3; check 0 errores; posterior al último cambio. Mirado: Q1 y Q3l cuadro a cuadro; Q4g y P1t-P1s uno de cada 2; P2 (litros 1 y 2) y cierre uno de cada 3.
