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
