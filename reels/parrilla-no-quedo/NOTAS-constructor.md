# parrilla-no-quedo · notas del constructor (26-12) · wip en reel/parrilla-no-quedo

Todo sale de `node gen.mjs` (assets/tiempos3d.js, compositions/, index.html, assets/audio/mezcla.wav). La escena 3D se edita en `partes/src/0*.js` y se arma con
`./mk.sh` (nunca tocar assets/tres.js): 00 imports · 01 el salón de parrilla-la-cuenta (paredes navy, sin pizarra ni vinilo) y utilidades · 02 la mesa 5, la columna del
reloj, LA CARTA (`dibHojaD`, `estadoCarta(us)` = cuánto está tachado cada renglón), birome, libreta, cartelito, celulares, la mesa de atrás · 03 pantallas (`carta`, `raul`,
`tira`, `resumen`) · 04 personajes, lugares, globos, cámaras y PLANOS · 05 poses · 06 render, `ponerCoro` (tres colas), qué se dibuja en cada plano.

## Comandos (desde reels/parrilla-no-quedo)
```
bash partes/reintentar.sh ; bash partes/medir-tomas.sh   # ya hechos, NO repetir (partes/rec/medidas.tsv)
bash partes/procesar.sh       # assets/voice/ desde las tomas elegidas (sin STT; arma el coro con partes/coro.py)
./mk.sh ; node gen.mjs        # SINAUDIO=1 sin mezcla · MEDIR=1 stems · LIMPIO=1 portada
python3 medir.py ; python3 medir-sfx.py assets/audio/mezcla.wav assets/audio/stem-voz.wav ; python3 lineas.py
./pk.sh nombre p4f+0.4 q3s+1  # solo 3D, tiempos relativos a los beats · ./ts.sh nombre p4f+0.4 … (con la capa HTML) · ./cxc.sh nombre desde hasta (30 fps)
./snap.sh "$(python3 cortes.py)" ct ; ./pasada-snap.sh p1 0.5 0
flock /tmp/hyperframes.lock node partes/rend.mjs 0.5   # ms por cuadro apagando sombras, luces, entorno
FPS=15 bash paso10.sh ; bash wip.sh "<paso>"
```

## Voces (elegidas por STT, duración y la onda; NADIE las escuchó). STT: 93 s, 58 tomas, una vez cada una
Toma y tempo en `partes/procesar.sh`. "Un entrecot.", "¿Vacío?", "¿Qué te queda?" y "Les recomiendo el entrecot." son el mismo archivo las dos veces.
- **Coro:** Walter (toma a) y Leandro (b) decían la frase dos veces: se usa solo la primera; Graciela, toma c. Los golpes de "que" alineados por programa. Leandro ~2 dB abajo.
- **Dudosas:** f12 (12-c, el STT oyó "noqueó": la d muy suave) · f10 (oyó solo "un chorizo") y f22 (oyó solo "media hora"): en la onda el "Ah" está · g3, l5, l11: bien.

## Duración: 52,93 s
Parte 1 0-22,32 · cartel 22,32-24,63 · parte 2 24,63-49,79 · cierre 49,79-52,93 (3,14). **Parte 2 + cierre 28,3 s = 53 %.**
P1 0 · P1f 0,94 · P1g 1,82 · P2 3,64 · P3 5,40 · P4w 6,67 · **P4f 7,93 (el reloj, 1,1 s) · "Dos horas." 9,05** · P4v 10,64 · P4g 11,40 · P4m 12,84 · P4x 13,97 · P5 15,25 · P5g 17,58 (cierra los ojos 17,80) ·
coro 18,50 · P5r 19,44 · P6 19,96 (plata 20,26-22,32) · Q1 24,63 · Q1f 25,63 · Q2 28,74 (3 → 2 29,52 · mesa 9 30,04 · gris 30,94 · se cierra 31,46) · Q3 32,76 · Q3s 35,07 · Q3i 36,50 · Q3r 37,42
("Les recomiendo la tira." 38,16) · Q3t 39,71 · Q4 40,57 (32 en 41,82) · Q5 43,19 · Q5f 44,17 · Q5w 45,79 · Q5r 47,29 ("Ah. Media hora." 48,23) · C 49,79.

## Qué cambió del plan
- **Fabián está del otro lado de la mesa, de frente** (entre Graciela y Leandro), no en la punta de cámara: se ven las cuatro caras en el cuadro 0 y las colas no cruzan a nadie.
- **El reloj cuelga en una columna** al costado de Fabián: está en cuadro desde el segundo 0 y en P4 y Q5 queda al lado de su cabeza (~330 px).
- **Raúl habla desde la punta de cámara:** su plano es el contraplano (entra por la izquierda) y en la pausa los tres y Fabián miran casi a cámara. El coro son tres caras de frente.
- P6: Raúl y Fabián miran la carta en la mesa; Raúl no la levanta. · El segundo "No quedó." va en el general, los dos en la misma toma.
- La mesa 7 es la 5 con otra gente y otro cartelito. · Una mesa más atrás, con comensales, para que el salón se vea lleno.
- La birome tacha sin mano, como pide el plan. · En Q2, "se terminó" en gris antes de cerrarse; al final sube un renglón más ("Ensalada $ 480", el precio de parrilla-la-cuenta).
- En Q4 "24 → 32" (el recuadro pasa a verde). · Leandro con buzo gris y Walter con buzo tostado (en navy se perdían contra la pared).

## Costo por cuadro
Sin luz de calle ni foco, sombras 1536 y más ceñidas, el mapa de entorno solo en personajes y objetos cercanos, y `visible = false` a lo que no está en plano: máximo cuatro personajes.
General del cuadro 0: ~650 ms de 3D (sombras ~220); insertos, casi nada.

## Mezcla
Voz-resto mínimo 12,6 LU, mediana 23,9. Sin voz, máximo -31,3. La música corta antes del reloj (7,86-10,64), antes del "No quedó." al pan, en la pausa del coro, después de "Acá no está." y en Q5 desde "¿Qué te queda?".

## Pasadas propias
- Armado (pk.sh): Fabián tapado por el peinado de Graciela, Leandro cortado, textos encimados ("Tira de asado" sobre el precio, "Provoleta" sobre la hora), la tarjeta sobre la boca, sifón sobre la boca de Graciela.
- Pasada 1 (cada 0,5 s desde 0): Walter de nuca en el cuadro 0, chips sobre las burbujas (22:14 y 23:40), la pinza cruzando la cara de Raúl, celular de Susana fuera de cuadro, dos cabezas canosas pegadas en P6,
  pelo tapando la cara al mirar el celular, vinilo de la puerta cortado, Raúl fuera de centro en el cierre.
- Pasada 2 (cada 0,5 s desde 0,25 hasta 22,3 y un cuadro antes y después de cada corte): burbuja metida debajo de PARRILLAS, nucas en el primer cuadro de P1g, Fabián cortado al final del acercamiento del reloj.
- check: 0 errores.

## Portada
`LIMPIO=1 VER=cam:0.16,1.95,3.6,0.27,0.92,0,46 SINAUDIO=1 node gen.mjs && ./snap.sh $(python3 partes/ts.py p4f+0.8) portada` → portada-src/fondo-limpio.png; después `SINAUDIO=1 node gen.mjs` y desde la raíz
`flock /tmp/hyperframes.lock node herramientas/portada.mjs parrilla-no-quedo` (pide el mp4 final). Está Graciela sola con él: con Walter, las caras quedaban chicas.

## Dudoso
- Voces sin oído humano, sobre todo el coro y f12. · En el cuadro 0 Fabián queda detrás de Graciela (se ve la cara entera, el cuerpo no). · Los generales tienen pared navy vacía arriba cuando no hay burbuja.
- En los insertos de Raúl, la franja de abajo es madera lisa.

## Render de revisión (15 fps)
7 min 42 s, 794 cuadros, 52,95 s, 1080x1920, -14,0 LUFS, pico -2,9 dBTP. Mirado a 2,5 cuadros por segundo: sin cuadros vacíos ni texto fantasma. El que se entrega va a 30: `bash paso10.sh` (~15 min).

## Corrección r1 (las tres revisiones + decisiones del coordinador). Reemplaza tiempos, luz, mezcla y portada de arriba
**52,9 s** · parte 1 0-22,17 · cartel 22,17-24,48 · parte 2 24,48-49,74 · cierre 49,74-52,9 (3,16) · parte 2 + cierre 54 %. Los beats, en `T` (assets/tiempos3d.js).
- **Luz (A1):** pared en pantalla ~(54,80,117), columna más clara, madera clara, relleno cálido, contraluz x4 y, en los contraplanos de Raúl, el sol, el relleno y el contraluz dados vuelta (antes le
  pegaban de atrás). Sin luces nuevas. Píxeles bajo 40/255 (`partes/luz.py`): "Dos horas." 73 % → 16 %; máximo de todo el reel, 26 % (el celular de Q2).
- **Generales (M2, M3, B10):** cámara más alta, dos lámparas verdes prendidas sobre la mesa, Fabián a la derecha y Graciela a la izquierda; "Un entrecot." en dos renglones, no le tapa la cara. Push-in más corto.
- **Q2 (A2; guion M3, M4, M5; sonido M1):** avisos "22:11 · Mesa 5 / Entrecot × 1" y "22:13 · Mesa 9 / Entrecot × 2" y el rótulo, abajo del celular, sobre el mantel. El rótulo entra con "se terminó" en gris: 1,74 s.
  El renglón blanco vacío ya no está: al cerrarse el entrecot sube "Ensalada $ 480" entera.
- **"¡Quedó!":** rótulo "El mozo ve cuánto queda" abajo de la tarjeta. **Chip** "Sábado, 23:40.". **Resumen:** "Próxima compra: entrecot" / "24 → 32", el rótulo a los 0,28 s y el 32 a los 1,2 s.
- **Susana (M10):** celular al doble con Tira, Vacío, Provoleta y Flan; sin vaso; Pérez salió del plano (solo se le veía un brazo).
- **Raúl (M7, M8, B7, B12):** la boca cerrada no pasa el bigote (tope en `ponerBoca`, personajes.js de esta carpeta); pinza de dos brazos con remache, el puño en el medio, también en los primeros planos. El cierre, más cerca, sin zapatos.
- **Fabián:** chaleco con tirantes hasta el cuello (`limpio`, personajes.js). Birome navy y verde, 30 % más chica. Mirada al reloj con menos giro (B9); en "Ah." arranca de frente (B8).
- **Pantallas:** "Tira de asado" separado del precio y de "quedan 9"; insertos de Raúl sobre azul liso. Burbujas "¿Tira?", "¿Provoleta?" y "¿Vacío?" con la cola hacia afuera. Rótulo de plata más abajo.
- **Sonido:** M1 a M6 hechas (pasos y pinza de Raúl antes, silla sobre su cara, f4 -1,5 dB, f12 -3 dB, +0,2 s de Fabián sonriendo) y las bajas: iris 0,08 s después, cola del coro, "CARTA" en r23 + 0,45, línea final 1,9 s,
  recorte de r23, los ding en las tarjetas. Voz-resto mínimo 8,9 LU (pareado).
- **Portada:** `./portada.sh`. Fabián solo, grande, el reloj entero, sello separado. En portada.json, `fondo` lleva pegado un `.velo` propio (sin la franja negra de arriba) para no tocar herramientas/.
- **paso10:** ya usaba dos pasadas; el tipo de normalización que informa ffmpeg está abajo.
- **Pasada:** cada 0,5 s y un cuadro antes y después de cada corte. Salieron el cartelito cortado en una esquina de Q1f, la pinza cortada en los primeros planos y el chip pegado a la burbuja. check: 0 errores.
- **No hechas:** birome sin mano (aceptada) · f12 sin oído humano · B8 y B9 de guion son de ideas.md y publicación: "Media hora." también cierra `dist-licencia`; no publicar pegado a ese, ni a parrilla-la-cuenta ni a parrilla-comanda.
- **Render r1** (15 fps): 4 min 13 s, 794 cuadros, 52,95 s, -14,0 LUFS, pico -2,4 dBTP, normalización "linear" de verdad (LRA 14; el medido es 8,0). Sin voz, en el mp4: máximo -31,1. Mirado a 2 cuadros por segundo.

## Corrección r2 (última; 4 medias de arte y las bajas) · 52,9 s, sin tocar voces ni guion hablado
- **P6:** el rótulo de plata termina en y ~1570 y la cámara (`CAM_6`) mira 24 cm más abajo que el cuadro 0: la carta tachada queda libre arriba. · **"¿Al pan?"** más alta, con cola larga; los tres, con la cámara un 5 % más abierta.
- **Raúl:** boca chica en "o", sin lengua, después del coro (+0,1 s, sacado del rótulo). En el cierre, sin pinza, manos adelante, sin zapatos ni codo; tarjetas 75-90 px más arriba.
- **La carta impresa queda abierta toda la parte 1** (Walter ya no la cierra: en P6 aparecía abierta sola). El sonido de la hoja salió.
- **Pantallas:** orden Tira, Vacío, Provoleta, Ensalada, Flan (también en el celular de Susana); el Flan asoma cortado desde el principio y al cerrarse el entrecot sube hasta "Agua $ 150" (precio de parrilla-la-cuenta).
  Título "Cómo cerró el sábado", celular separado del rótulo. "se terminó 22:13" más oscuro.
- Celulares de Fabián y Walter navy, altos y con cámara; "chorizo." resaltado; lámparas fuera de los primeros planos; notificación y ding del 32, 0,1 s después; guion.txt sin Pérez.
- **Portada:** sello 15 px más abajo; el brillo del ojo, menos salido (sigue en el borde de la pupila). `portada.json` sigue con el `.velo` pegado en `fondo`: la franja negra de arriba es fija en herramientas/portada.html y no hay opción para sacarla.
- check: 0 errores.
- **Render FINAL** (30 fps): 8 min 7 s, 1587 cuadros, 52,91 s, 1080x1920, -14,0 LUFS, pico -3,0 dBTP, normalización linear, sin voz máximo -31,0. Mirado: 5 cuadros seguidos en cada corte (y el iris) y el resto a 2 por segundo.
  Fue el segundo: en el primero el celular de Fabián le rozaba la boca en "Flan." (44,1-44,5).
