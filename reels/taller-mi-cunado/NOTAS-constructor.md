# taller-mi-cunado · notas del constructor (01-01) · wip en reel/taller-mi-cunado

Todo sale de `node gen.mjs` (assets/tiempos3d.js, compositions/, index.html, assets/audio/mezcla.wav). El 3D se edita en `partes/src/0*.js` y se arma con `./mk.sh` (nunca tocar assets/tres.js):
01 utilidades y luces · 02 auto (`baul: true`, `porton` con bisagra, la luneta tiene su propio vidrio `vl`) y manos · 03 tarjetas · 04-mundo taller, `ponerAuto`, persiana, cuerda de la luz, **EL PARLANTE** (`ponerParlante(luz, cerrado, dia)`), piezas y `FILA`, tester, pinza, el vano (x = 90), la cocina (x = 60) · 04b manos y cámara · 05 tablet y celular · 06 poses · 07 burbujas, CÁMARAS, PLANOS · 08 render, `luces()` (la noche es `n`), `globos()`.
**CAM_0** = encuadre madre (P1, P3, P4, P5, Q1, Q5, Q6) · **CAM_5W** = Walter y el parlante (P5w, P5v) · **CAM_M5** = Óscar y Maxi de cuerpo entero (P5m de noche, Q5m de día). Base: taller-salgo-manana; el alternador, de taller-garantia.

## Lo riesgoso (probado primero): anduvo
- **Luneta:** el vidrio es casi opaco de día (0,95) y se aclara a 0,2 en el apagón. Lo que se ve desde afuera es el parlante más `HALO`, un plano aditivo sobre la luneta. De día, en P1 y Q1, queda un brillo verde muy tenue. El parlante es más alto que en el plan (0,84) para pasar el borde de la luneta.
- **Portón:** la chapa llega hasta el zócalo (`02-taller.js`, 0,55 de alto): con la de la base quedaba una rendija y la barra de luces se veía desde el segundo 0.
- **Apagón:** sol, cielo, relleno, contraluz, entorno y el color de la pared (que es plana) pasan a noche en 0,12 s; dos luces puntuales verdes (`LUZ_V` baúl, `LUZ_C` caras). La persiana está baja en todo P5: a las 19:00 de enero hay sol.

## Comandos (desde reels/taller-mi-cunado)
```
bash partes/reintentar.sh ; bash partes/medir-tomas.sh   # ya hechos, NO repetir (partes/rec/medidas.tsv)
bash partes/procesar.sh       # assets/voice/ desde partes/rec (los .wav de rec y tomas no van a git; las voces finales sí)
./mk.sh ; node gen.mjs        # SINAUDIO=1 sin mezcla · MEDIR=1 stems · LIMPIO=1 portada
python3 medir.py ; python3 medir-sfx.py assets/audio/mezcla.wav assets/audio/stem-voz.wav ; python3 lineas.py   # piden MEDIR=1
./pk.sh nombre p1+0.4 q3+1    # solo 3D · ./ful.sh igual, en grande · ./cxc.sh nombre desde hasta (cuadro por cuadro)
./snap.sh "$(python3 cortes.py)" ct ; ./pasada-snap.sh p1 0.5 0
bash partes/portada.sh        # fondo limpio (pose propia "PORT") + portada
FPS=15 bash paso10.sh ; FPS=15 python3 cortes-mp4.py ; bash wip.sh "<paso>"     # a 30: bash paso10.sh
```
No correr mk.sh, gen.mjs ni portada.sh durante un render.

## Voces (elegidas por STT, tono y silencios; NADIE las escuchó). STT: 81 s de 300, 40 tomas, una vez cada una
Dos tomas por línea; de la 05 se pidieron dos más (en a y b el STT no oía "él"). Toma, tempo y recortes en `partes/procesar.sh`. 01, 06, 07, 15 y 17 se eligieron juntas por la curva de tono, y 03 con 18. w1 (P1, Q1) y o2 (P1, Q6) son el mismo archivo.
**Para oír primero:** m14 (oyó "está pagado": la elisión normal de "está apagado") · o13 (se oyó bien "miramos"; en la otra toma, "miremos") · w5 "Ya la miró él." · c17 y w1 (que suenen a la misma frase) · w7.

## Duración: 51,9 s
Parte 1 0-20,77 · cartel 20,77-23,34 · parte 2 23,34-48,83 · cierre 3,07. **Parte 2 + cierre 28,56 s = 55 %.** Beats exactos en `T` (assets/tiempos3d.js) y en guion.txt.

## Qué cambió del plan
- **Maxi no está en P1 ni en Q1:** entre los dos tapaba el baúl. Entra en P3 con el alternador. En la portada sí está, con la batería nueva.
- **P5 tiene cinco planos, no uno.** El portón abre hacia la cámara y atravesaba las cabezas: se abre en un plano del baúl solo (P5i), con el brazo de Óscar. Después Walter al lado del parlante (P5w, P5v), Óscar y Maxi mirando la fila (P5m, la pausa) y Óscar a cámara (P5o). Maxi no entraba en el encuadre madre sin tapar el parlante.
- **Maxi apaga con una cuerda** que baja del techo.
- **Q5: la pausa y "Sabe, tu cuñado." van en el plano de Óscar y Maxi**, el mismo de P5m, de día y con el piso vacío: "Piezas de más: 0".
- El rótulo de plata va arriba (3,1 s). Chips: "Lunes, 9:40." y "10:20. En su casa.".
- **Walter asoma por detrás del cuñado**, hacia el medio: del lado de afuera lo tapaba entero.
- El visor "1,2 A" es una tarjeta con guía a la pinza, que también tiene su visor.
- El zócalo navy es alto (2 m). Maxi va de verde más oscuro que en los otros reels, para que lo único verde vivo sea el parlante.

## Mezcla
Voz-resto mínimo 8,1 LU (27,0 s, la cola de "miramos" sobre el corte; mediana 25,2; 4,6 con los máximos del tramo en ese mismo punto); sin voz, máximo -31,4. La música se corta seca en el apagón (12,54) y no vuelve hasta el cartel; se corta en el chat (34,96-37,9) y en la pausa de Q6, hasta el cierre. El parlante no suena nunca.

## Pasadas propias
- Armado: celular de Walter tirado en el piso, parlante a la vista en P1, textos pasados de la tarjeta ("$ 8.000 sin cobrar", "Cobrado", "Grabar video"), burbuja sobre el rótulo, cubiertas pegadas a Maxi, caras demasiado verdes.
- Pasada 1 (snapshots cada 0,5 s y un cuadro por lado de cada corte): "BOX 1" cortado, chip "Otro lunes" al ras, "con prueba" al ras, el halo pasaba el techo, la mano de Maxi en el borde, el burro encima del mate.
- Pasada 2 (mp4 de 15 fps, cada 0,5 s y 8 cuadros por corte y cambio): el burro atravesaba el alternador al bajar, destello en la chapa del portón, Walter atravesaba al cuñado al asomar, "Yo te dije." se pasaba del borde un cuadro. Corregido; render nuevo mirado igual: quedó solo el destello de un cuadro en el portón (15,07), y la rendija de abajo del portón cerrado (se veía la barra de luces desde el segundo 0); las dos corregidas y vuelto a renderizar.

**Mp4 de REVISIÓN:** 15 fps, 779 cuadros, 51,9 s, -13,9 LUFS, pico -2,9 dBTP, normalización lineal, terminado 01-01 07:26 UTC, posterior al último cambio de imagen y sonido; ~5 min 30 s. `check`: 0 errores. Falta el de 30: `bash paso10.sh`.

## Dudoso
- Nadie escuchó las voces.
- En P4 la cabeza de Maxi agachado tapa un costado de Óscar y el mate.
- En P5 a oscuras Maxi tapa la mitad izquierda de la luneta: se ve un cono y medio.
- El último tercio de la pantalla del celular queda crema (a propósito: lo tapa la interfaz de Instagram).
- En Q6 la mano del cuñado con el celular queda por delante del muslo de Walter.
- La tarjeta "El cuñado" tapa las piernas del cuñado (43,8-46,6).
