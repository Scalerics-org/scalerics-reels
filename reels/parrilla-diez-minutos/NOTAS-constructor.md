# parrilla-diez-minutos · notas del constructor (01-01) · wip en reel/parrilla-diez-minutos

Todo sale de `node gen.mjs` (assets/tiempos3d.js, compositions/, index.html, assets/audio/mezcla.wav). El 3D se edita en `partes/src/0*.js` y se arma con `./mk.sh` (nunca tocar assets/tres.js):
01 utilidades y el salón (pared navy claro, boiserie y mantel crema) · 02 la mesa 4, la pinza, las manos · **02b LA CALLE** (x = 60: frente, letrero `LETRERO`, puerta de dos hojas `abrirHoja(i, u)`, `CABALLETE` del código, `BANCO`, pocillos, `CIERRE` = mesas con las sillas arriba) · 02c la pizza, la caja lisa y el casco (de pizzeria-pedidos) · 03 pantallas (`dibCelular`, `dibTablet`) · 04 personajes, lugares (`SL` la vereda, `S7` al lado de la puerta), globos, CÁMARAS, PLANOS · 05 poses · 06 render.
**CAM_V** = el encuadre madre (P1, P2, P3, P5, Q1, Q2), sin ningún movimiento: el mismo al píxel · **CAM_7** = P6, P7, P7g y Q4 · **CAM_Z** = Pérez (P4z) y Walter (Q5w), el mismo lugar y el mismo pocillo.
Base: parrilla-a-punto; la calle parte de gym-el-lunes-arranco; los sentados del banco, de taller-salgo-manana.

## Prioridad 1: los seis en P3
**Entran los seis, Héctor se queda.** Dos filas: atrás Fabián (en el escalón), Graciela y Héctor; adelante Walter, Susana y Leandro. Cabezas de ~210 px atrás y ~275 adelante (ancho, en 1080). Las cuentas del plan no cambian: 9 personas, $ 13.500, 11 en la tablet.

## Comandos (desde reels/parrilla-diez-minutos)
```
bash partes/reintentar.sh ; bash partes/medir-tomas.sh   # ya hechos, NO repetir (partes/rec/medidas.tsv)
bash partes/procesar.sh       # assets/voice/ desde las tomas elegidas (sin STT)
./mk.sh ; node gen.mjs        # SINAUDIO=1 sin mezcla · MEDIR=1 stems · LIMPIO=1 portada
python3 medir.py ; python3 medir-sfx.py assets/audio/mezcla.wav assets/audio/stem-voz.wav ; python3 lineas.py ; python3 partes/pausas.py   # piden MEDIR=1
./pk.sh nombre p1+0.4 q3b+1   # solo 3D (siempre con +n) · ./ful.sh igual, en grande · ./snap.sh "$(python3 cortes.py)" ct ; ./pasada-snap.sh p1 0.5 0
bash partes/portada.sh        # fondo limpio + portada (pide el mp4 final)
FPS=15 bash paso10.sh ; FPS=15 python3 cortes-mp4.py ; bash wip.sh "<paso>"     # a 30: bash paso10.sh
```
No correr mk.sh, gen.mjs ni portada.sh durante un render.

## Voces (elegidas por STT, tono y silencios; NADIE las escuchó). STT: 94 s de 300, 54 tomas, una vez cada una
Dos tomas por línea; de la 06, la 15 y la 23 se pidieron dos más (c, d). Toma, tempo y recortes en `partes/procesar.sh`. w1, f2, w9 y f10 son el mismo archivo cuando vuelven.
**Dudosas:** w4 y r22 "¿Los mismos diez?" (el STT oyó "lo mismo 10" en las dos elegidas) · w23 "Estos son nuevos." (remate final: la 23-d, única que dice "nuevos" sin pausas largas; las otras se oyeron "huevos"; va a 1,18×) · f11 (oyó "demoro") · r24 (oyó "Comenta", como siempre) · "más" del cartel (1,45 s) por la onda.

## Duración: 52,73 s
Parte 1 0-22,47 · cartel 22,47-25,08 · parte 2 25,08-49,91 · cierre 2,82. **Parte 2 + cierre 27,65 s = 52,4 %.** Beats exactos en `T` (assets/tiempos3d.js).

| beat | s | beat | s |
|---|---|---|---|
| P1 (w1 0,05 · f2 1,07 · chips 1,40) | 0 | Q1 (w1 25,14 · amague 26,08 · f14 26,44) | 25,08 |
| P2 (g3 2,57 · f2 3,57) | 2,47 | Q1i (toca 27,94 y 28,34 · el "3" quieto 1,4 s desde 28,64) | 27,44 |
| P3 (w4 5,29) / P3f (f5 6,73) | 4,67 / 6,37 | Q1b (w15 30,12 · f16 31,49) | 30,04 |
| P4 (f6 8,09) / P4z Pérez / P4r (r7 10,53) | 8,01 / 9,55 / 10,47 | Q2 (r17 33,19 · f18 34,30) / Q2i | 32,71 / 35,49 |
| P5 se van | 11,87 | Q3i (avisa 37,85) / Q3b el banco (w19 38,85) | 36,99 / 38,29 |
| P6 (sa8 13,57 · w9 14,66) | 13,29 | Q4 (f10 40,31 · w9 41,54 · rótulo 42,01) | 40,15 |
| P7 (f10 15,61 · mastican 16,82) / P7f (f11 17,78) | 15,41 / 17,66 | Q5 (r20 43,59 · w21 45,22) / Q5r (r22 46,89) | 43,43 / 46,15 |
| P7w (w12 19,10) / P7g la plata (2,24 s) | 18,90 / 20,21 | Q5w (w23 48,15) / C (r24 49,93 · línea final 50,98) | 47,83 / 49,91 |

## Qué cambió del plan
- **Afuera Q4b** (el panel "Se sentaron"), el primer recorte que el plan prevé: con las tomas elegidas daba 54,3 s. "$ 13.500" pasó al rótulo de Q4. También, celular de Q1 2,6 s y tablet de Q2 1,5 s.
- **El cartel del código es un caballete en la vereda, al lado de la puerta**, no pegado en ella: a esa altura lo tapaban las cabezas y el texto no llegaba a 44 px. Llena el hueco de la derecha y queda en la vereda vacía de Q2.
- **CAM_V es más alta** (3,75 m, mirando un poco hacia abajo), no a la altura del pecho: así las dos filas se ven enteras.
- **En P5 se van todos por la derecha**, Leandro adelante: por la izquierda atravesaba a Walter y a Susana.
- La puerta es de dos hojas. En P6, P7 y Q4, Walter y Susana están al lado de la puerta, delante de la vidriera; P6 y P7 usan la misma cámara.
- La tapa de la caja cuelga hacia adelante: parada tapaba la boca de Susana, que mastica. P7w muestra a los dos.
- Leandro muestra la mano abierta con "Somos cinco.". Walter va de azul y Graciela de violeta (el frente es crema y el verde es del caballete).
- "Sin bajar nada." en el celular (está en fuentes.md). El letrero se esconde con el título y fuera del encuadre madre.

## Mezcla
Voz-resto mínimo 15,2 LU (13,2 con máximos del tramo; mediana 22,1); sin voz, máximo -31,7. La música se corta en "Estos son nuevos." (P3f), en la masticada y en la pausa de Q5, donde el fondo cae a ~-57 dB. Líneas entre -10,6 y -12,9 (momentánea).
`check`: 0 errores.
**Mp4 de REVISIÓN:** 15 fps, 792 cuadros, 52,8 s, -14,0 LUFS, pico -3,1 dBTP, lineal, terminado 01-01 04:18 UTC, posterior al último cambio de imagen y sonido; 5 min. Mirado cada 0,5 s y los tramos corregidos cuadro por cuadro: sin defectos nuevos. Falta el de 30: `bash paso10.sh`.

## Pasadas propias
- Armado: letrero cortado, cola de "Somos cinco." sobre la cara, Graciela con la mano en la cara al saludar, Walter al ras en P6/P7, tapa de la caja sobre la boca de Susana y sobre Fabián, burbujas sobre la frente de Pérez y de Walter, caballete cortado en Q1b, cola del aviso sobre la cara, la otra mano sin terminar en la mesa, repasador como un bloque.
- Pasada 1 (snapshots cada 0,5 s y un cuadro por lado de cada corte): tablet al ras, pinza de Raúl cortada, el celular cruzaba el cachete de Walter al pararse, la mano de Fabián parecía en la oreja.
- Pasada 2 (mp4, 8 cuadros por corte y cambio): la caja de Sabri tocaba a Susana, Raúl con la cabeza demasiado baja en P4, la vereda de Q2 nunca quedaba vacía, el chip "Otro sábado" salía antes que el círculo, "ESPERA" pisaba el renglón de abajo, el aviso tapaba el pelo de Walter, los anillos del toque corridos.

## Dudoso
- Nadie escuchó las voces.
- El "$ 13.500" verde sale a las 22:32, cuando Graciela y Leandro todavía no se sentaron (era de Q4b, 23:20).
- En P7f la caja va suelta en primer plano, sin las manos de Susana, y los brazos de Fabián quedan en jarra detrás (17,7-18,9).
- En Q2 la mitad de abajo es vereda vacía, a propósito (32,7-35,5). En P6, P7 y Q4 el quinto de abajo es vereda.
- En Q5 las cabezas de Walter y Susana tapan parte de las sillas dadas vuelta; se ven mejor en Q5w.
- La noche se lee por el cielo, las vidrieras y el chip: las caras y el frente están muy iluminados, a propósito.

# Corrección r1 (01-01; arte, sonido, guion y decisiones del coordinador). Manda sobre lo de arriba (tiempos, mezcla, cambios, dudoso)
**52,87 s** · parte 1 0-22,24 · cartel 22,24-24,85 · parte 2 24,85-50,05 · cierre 2,82 · **parte 2 + cierre 28,0 s = 53 %**. Beats en `T` (assets/tiempos3d.js) y en guion.txt.
- **A1, el aviso:** "Tu mesa está lista" entra con el corte y queda 1,1 s (~0,95 quieto) antes de que Walter se pare; la voz (`w19`, sin los 0,12 s mudos del principio) sale 1,2 s después del corte. Se pagó con las dos tablets, P1, P4z y P5.
- **Datos:** tablet sin Nora: "3 grupos" / "9 personas", y "22:30 · 2 lugares". "3 mesas antes que vos" no cambia: a las 22:00 esas tres ya se sentaron (fuentes.md). Rótulos: "Sabe cuántas mesas / le faltan" · "La misma espera. / $ 13.500 / que no se fueron", que entra con "¡Acá!". Chip "Faltan: 10 min" en rojo apagado. Celular: sin "Walter · Mesa para 2" y el "3" 1,5 s.
- **Voz 23:** las dos tomas nuevas (e, f) el STT las oyó "huevos". Queda la d, con las eses de "Estos son" fundidas (cruce de 25 ms) y a 1,12×. STT: 56 tomas, ~98 s. 0,44 s entre el remate y el cierre; la música entra con el corte.
- **Arte:** Fabián de tres cuartos en P4 (se le ve la boca); los pocillos se agarran del asa, también Susana; Pérez de manga larga; Fabián señala el caballete con la mano abierta y los dos lo miran; saco de Leandro y chaleco de Héctor con la cáscara sin costuras (`chaleco.limpio`); en P7 y Q4 Fabián espera 1,45 m adentro y sale cuando las hojas ya pasaron; en Q2 Raúl y Fabián entran caminando desde atrás del marco (`entraQ2`, 0,4 s); las manos de Susana en la caja de P7f; el celular de Walter en la oreja; "¡Acá!" con el brazo por afuera; la palma de Fabián en el marco; giros de Raúl más lentos; línea final 0,35 s antes.
- **Sonido:** tic y pasos con pasabajos, fundido de 2 ms y tope de pico; pasos irregulares; la plata, con un golpe de metal; llamada antes que "Una muzza."; segundo mordisco apagado; ambiente en la tablet; sin la silla de Q5; "¿cuánto falta?" con la voz; "Somos cinco." hasta 5,7 s.
- **Medidas:** voz-resto mínimo 7,4 LU (35,5 s, la cola de "Están todos."; el resto ≥ 14; mediana 22,1); sin voz, máximo -31,9. `check` 0 errores.
- **Portada:** fondo limpio nuevo y más aire entre los dos renglones.
- **Sin hacer:** 0,1 s más antes de "Raúl," (sonido B3) y P5 más larga (guion 6), por el tope de 53 s · "antes que la tuya" (guion 7) · el orden de publicación (guion 11) es del que publica.
- **Dudoso:** nadie escuchó las voces (primero "Estos son nuevos." final y los dos "¿Los mismos diez?") · Walter queda primero a las 22:00 y espera hasta las 22:30: depende de la mesa 4, pero el reel no lo dice.
- **Render FINAL a 30 fps, el que vale** (posterior al último cambio, terminado 05:01 UTC): h264 1080x1920 + aac 48 kHz, 1586 cuadros, 52,87 s, -14,1 LUFS, pico -3,1, normalización lineal; 11 min (con el candado compartido). Mirados 8 cuadros seguidos en cada corte y cambio, y cuadro por cuadro las dos aperturas de puerta y las entradas de Raúl y Fabián en Q2: sin defectos nuevos. Cada 0,5 s se miró el render de 15 fps, idéntico en contenido.
