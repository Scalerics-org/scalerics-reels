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

# Corrección r1 (01-01; arte, sonido, guion y decisiones del coordinador). Manda sobre lo de arriba (tiempos, mezcla, cambios, dudoso)
**52,97 s** · parte 1 0-20,72 · cartel 20,72-23,52 · parte 2 23,52-50,03 · cierre 2,94 · **parte 2 + cierre 29,45 s = 56 %**. Beats en `T` y en guion.txt.
- **Voces:** m14 nueva, "El auto, apagado. El parlante, no." (toma c; el STT la oyó entera en las tres). o2 nueva (toma d, 1,14×): en las cuatro tomas falta la ese; suena "¿E' mecánico?" (la e, 0,02-0,08 s de la voz; lo de 0,24-0,28 es el cierre de la "c"). Habla normal de acá; la burbuja lo dice entero. Si molesta al oírla, cambiar el texto a "¿Y es mecánico?" en los dos lugares. STT: 95 s, 45 tomas, una vez cada una. Eses de m8, w11, w15, o16 y c17 bajadas a -8 dB de la vocal (`partes/eses.py`).
- **Luz del portón (A1):** en P5i `LUZ_V` es fija, de frente; nada depende del ángulo. Manija navy en el portón y mano cerrada que la agarra; abre en 0,42 s.
- **Remate (A2, A3, A14):** Walter asoma de costado desde atrás del cuñado, 0,46 s, y queda a la derecha; el cuñado gira menos y deja el celular en alto. CAM_0 más atrás (z 6,95): nadie toca los bordes. La burbuja sale cuando late la luz.
- **Batería (A4):** dos brazos enteros desde la cámara. · **Cuerda (A5):** navy, gruesa, con perilla roja; tirón de 0,18 s antes del clic. · **Caras a oscuras (A6):** `LUZ_C` azulada de frente, solo en P5. · **Maxi (A7):** se agacha mirando al frente, sin tapar a Óscar ni tocar el mate; en P3 y P4 deja a la vista el celular de Walter.
- **Celular de Walter (G1):** batería, alternador o burro según el día (`manoC(icono)`). · **Q2 (A8):** Maxi ya no toca la pinza: está colgada del cable, a la derecha, y él apunta el celular al parlante con el brazo extendido. Visor con "Lo normal: menos de 0,1".
- **Pantallas (G2, G4, A11, A12):** el mensaje queda ~1,9 s completo, sin "Orden 1.731"; la miniatura es un cuadro del 3D (`partes/video-cuadro.sh` → `assets/video-cuadro.png`; volver a correrlo si cambia el baúl). "La batería: / se carga, no se cambia", 1,35 s. Botones 1,0 y 0,42 s antes del toque.
- **Rótulo (G3):** "1 hora y media de trabajo" / "$ 2.400 cobrado ✓". El rojo, con aire.
- **Sonido:** iris 0,23 s después de la voz del cartel; apagón, rótulo, stinger y "Yo te dije." más fuertes; batería y toques más bajos; m8 -2 dB; dos toques en vez de la birome. Voz-resto mínimo 10,5 LU (7,2 con los máximos del tramo; mediana 25,6); sin voz, máximo -31,0.
- **Bajas hechas:** boca y verde de Óscar en P5o, tester, piñón separado, etiquetas 60 px más abajo, TALLERES centrado, mano del cierre, patente de la portada, fuentes.
- **Sin hacer:** música más alta en 31-39 s (B6 de sonido; ya roza el techo) · bajar de 51,9 s (guion 8): las pantallas piden más tiempo, no menos · orden de publicación (guion 11), es del que publica.
- **Pasada propia** (mp4 de 15 fps, cada 0,5 s y 8 cuadros por corte y cambio): salieron la miniatura con los conos cortados y el encabezado del celular al ras; corregidos y vuelto a renderizar.
- **Mp4 de REVISIÓN, el que vale:** 15 fps, 795 cuadros, -13,9 LUFS, pico -3,0 dBTP, lineal, 01-01 07:57 UTC, posterior al último cambio. `check` 0 errores. Falta el de 30: `bash paso10.sh`.
- **Dudoso:** nadie escuchó las voces (primero o2 "¿Es mecánico?", va en los dos remates) · la mano verdosa de Óscar en el portón · "Lo normal: menos de 0,1" mide 46 px.

# Retoque r2 (01-01; mismas voces, misma duración y mezcla). Manda sobre lo de arriba
- **Batería:** guardabarros derecho 16 cm más afuera, bloque del motor más angosto, antebrazos más altos: los dos brazos enteros; sueltan y salen por abajo en 0,18 s.
- **Portón:** la mano tira de la manija, la suelta a los 0,08 s y se va abajo a la derecha, siempre fuera del arco de la chapa; el portón termina solo.
- **Reacción (P5m, P5o):** `LUZ_C` casi blanca y de frente, el verde solo de costado (`LUZ_V`), contraluz. Boca cerrada de Óscar, una línea (`bocaFina` en assets/personajes.js de este reel); vale en todo el reel.
- Batería más separada de la polea · el celular del cuñado baja 13 cm mientras Walter asoma · luneta de día 0,975 y brillo 0,06 · "menos de 0,1 A" · firma de la portada más arriba · descripción.
- **Render FINAL a 30 fps, el que vale** (posterior al último cambio, 01-01 08:18 UTC): h264 1080x1920 + aac 48 kHz, 1590 cuadros, 53,00 s (52,97 de contenido), -14,0 LUFS, pico -3,0 dBTP, lineal. `check` 0 errores. Mirado cada 0,5 s, 8 cuadros seguidos por corte y cambio, y cuadro por cuadro la batería, el apagón, el portón y la entrada de Walter.
- **Queda:** oír "¿Es mecánico?" (1,91 y 46,79) y "Ya la miró él." (5,65) · 9,2 s sin voz en las pantallas (31,3-40,5).
