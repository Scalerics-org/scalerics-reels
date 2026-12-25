# estetica-que-maria · notas del constructor (25-12) · wip en reel/estetica-que-maria

Todo sale de `node gen.mjs` (assets/tiempos3d.js, compositions/, index.html, assets/audio/mezcla.wav). La escena 3D se edita en `partes/src/0*.js` y se
arma con `./mk.sh` (nunca tocar assets/tres.js): 01 luces y utilidades · 02 la sala, el gabinete, la puerta de vidrio, el mostrador del cierre y el living (x = 40) ·
03 tarjetas · **03b el cuaderno (la letra)** · 04 manos, cuaderno, revista, tablet, bol · 05 pantallas a pantalla llena (un lienzo pegado a la cámara) ·
06 personajes, mascarilla y poses · 07 burbujas, cámaras, PLANOS y la hoja grande (x = 70) · 08 render y `globos()`.
Mundo y sets escritos para este reel (no son copia de estetica-gift-card: ahí la sala no daba para cinco en fila). `personajes.js` = el de taller-el-ruido + la melena
de frente libre de Lorena + `mariaJose`, `mariaNoel`, `mariaCarmen` (con `ondas`: el pelo liso parecía gorra de baño) y `mario`.

## La letra
- `LETRA.o`: una vuelta redonda, cerrada arriba, y la birome que sigue de largo y baja por el costado sin llegar al renglón. Las "a" de Carla y de "Mar" tienen palito recto hasta el
  renglón. Es una sola textura (`cuaT`): la del inserto de P1, la de P5 y la que Lorena tiene en las manos.
- En P5i la cámara va de "Miércoles 13" a "ario"; un trazo verde recorre los mismos puntos de la "o" y dos carteles comparan "a" y "o". Se ve el cuaderno completo antes de acercarse.
- Prueba suelta: `flock /tmp/hyperframes.lock node partes/tmp/lienzo.mjs` (partes/tmp no va a git; quedó la hoja en renders/tmp/cua.png).

## Comandos (desde reels/estetica-que-maria)
```
bash partes/reintentar.sh ; bash partes/medir-tomas.sh   # ya hechos, NO repetir (partes/rec/medidas.tsv)
bash partes/procesar.sh       # assets/voice/ desde las tomas elegidas (sin STT)
./mk.sh ; node gen.mjs        # SINAUDIO=1 sin mezcla · MEDIR=1 stems · LIMPIO=1 portada
python3 medir.py ; python3 medir-sfx.py assets/audio/mezcla.wav assets/audio/stem-voz.wav ; python3 lineas.py
./pk.sh nombre p5i+0.4 q4r+.7   # solo 3D, tiempos relativos a los beats · ./cxc.sh nombre desde hasta (30 fps)
./snap.sh "$(python3 cortes.py)" cortes ; ./pasada-snap.sh p1 0.5 0
FPS=15 bash paso10.sh ; bash wip.sh "<paso>"
```

## Voces (elegidas por STT, duración y tono medido; nadie las escuchó). STT: 135 s, 64 tomas, una vez cada una
Toma, tempo y tono en `partes/procesar.sh`.
- **María Noel cambió de Pulcherrima a Callirrhoe:** Pulcherrima daba ~125 Hz, más grave que Mario (~180): una de las tres sonaba a hombre y adelantaba el chiste.
- Las tres separadas además con rubberband: María José ×1,06, María Noel ×0,9, María del Carmen ×0,96. Medianas antes del cambio (Hz, `partes/f0.py`): ~260 · 205-250 · 175-210.
- **Dudosas:** l9 "Acá dice María." (el STT oye "Manía") · c25 "la agregué yo" (oye "le agregues") · l26 "Comentá" (oye "Comenta" en las cuatro tomas, como siempre) · c4 "¡Yo!".
- "Con o." y "Era una o." se rehicieron pidiendo el nombre de la letra: las dos se oyen enteras.

## Duración: 52,3 s
Parte 1 0-24,05 · cartel 24,05-26,18 · parte 2 26,18-48,92 · cierre 48,92-52,3 (3,38). **Parte 2 + cierre 26,1 s = 49,9 %.** Pausas: antes de "Pero yo venía" 0,5 · entre "Mario." y el inserto 0,58 sin
música (1,08 hasta "Era una o.") · puerta de Q4 hasta "¿Y la depilación?" 1,3.
Planos (s): P1 0 · P1J 2.87 · P1N 3.77 · P1C 4.51 · P1I 5.74 · P2 7.19 · P2L 10.6 · P3 12.65 · P4 16.6 · P5 18.34 · P5I 22.02 · P5R 23.63 · Q1 26.18 · Q1C 27.78 · FALTA 29.44 · CONF 31.08 · Q2 32.53 · M20 34.45 · Q2I 36.02 · Q3 38.92 · Q3B 40.46 · Q4 42.1 · Q4L 43.02 · Q4B 44.89 · Q4I 46.47 · Q4R 47.92 · C 48.92.

## Mezcla
Sobre el mp4: -13,98 LUFS, pico -3,3 dBTP. Voz-resto mínimo 16,6 LU (mediana 26). Sin voz, máximo -30,8 (30,5 s, el toque en Reservar: 0,2 sobre el techo). Solo efectos que ya estaban en el repo.

## Qué cambió del plan
- **Salió la 14** ("La mascarilla era mía."): primer recorte previsto. Sin eso la solución quedaba en 47 %.
- El banco va de frente y no en diagonal: en vertical, en diagonal las caras se tapaban a la mitad. Cinco caras a la vista desde el cuadro 0.
- La blusa de María del Carmen es bordó: en verde se perdía con la mascarilla y el uniforme de Vale. · Panel azul medio detrás del banco (con navy, el pelo negro desaparecía).
- La puerta del gabinete abre hacia la cámara y María del Carmen da un paso al salir. · "Lorena Estética" no está en la pared: competía con las burbujas.
- Los tres "¡Yo!" van en una fila, cada burbuja con su cola. · "Con o." en un plano a dos (Q2m), no en el general.
- Cierre con mostrador: tapa las piernas de Lorena debajo de la tarjeta.
- En la agenda, el nombre largo de María del Carmen queda más chico que los otros (~48 px).

## Pasadas propias
- Armado (pk.sh): mascarilla con lentes puestos, la cara de María del Carmen atravesando la puerta cerrada, burbujas tapando caras (P5, Q1, Q4l), manos encima del cuaderno, Mario cortado a la derecha,
  la mano de Mario en la cara de Lorena, la hora fuera de su recuadro en la agenda.
- Pasada 1 (cada 0,5 s desde 0): chip pisando el título, "15:00" cortado en el inserto, "Una agenda" al borde del cartel, Mario de perfil con un solo ojo, parpadeos justo al hablar o al pararse, reloj a medias.
- Pasada 2 (cada 0,5 s desde 0,25, y un cuadro antes y después de cada corte): dos burbujas encimadas un cuadro en 8,25, el vinilo de la puerta sobre las cabezas, cabezas cortadas en el cierre, Mario
  con los ojos cerrados en "Mario.".
- check: 0 errores.

## Portada
`LIMPIO=1 VER=cam:0.43,1.62,5.6,0.43,0.7,0,47 SINAUDIO=1 node gen.mjs && ./snap.sh 1.38 portada` → portada-src/fondo-limpio.png (con LIMPIO las tres miran hacia la cámara); después
`SINAUDIO=1 node gen.mjs` y, desde la raíz, `flock /tmp/hyperframes.lock node herramientas/portada.mjs estetica-que-maria` (pide el mp4 final).

## Render de revisión (15 fps)
17 min, 785 cuadros, 52,3 s. El primer mp4 se miró entero a 3,75 cuadros por segundo; de ahí salieron la patilla de Mario asomando detrás de la cabeza, los dedos de Lorena metidos en la hoja del cuaderno
y dos burbujas "¡Yo!" pegadas. Se corrigió y se volvió a renderizar.

## Dudoso
- Voces sin oído humano (arriba), sobre todo si las tres Marías se distinguen y si "Comentá" lleva el acento.
- La letra: con "María" dicho en voz alta se lee "Maria"; alguien que pause en 6 s y mire la "o" de cerca puede descubrirla. Es a propósito.
- En el plano base el tercio de abajo es alfombra y mesita. · En Q2m Mario se ve de perfil, con un solo ojo.
- Q1 (celular) dura 4,75 s con cuatro estados. · Cierre 3,38 s, 0,4 sobre los 3 pedidos.
- Q4r: el pincel que levanta Vale casi no se ve, lo tapa el marco de la puerta.

## Corrección r1 (tres revisiones + decisiones del coordinador). Los tiempos y medidas de arriba son los de la primera versión
**53,5 s** · parte 1 0-24,42 · cartel 24,42-26,55 · parte 2 26,55-50,13 · cierre 50,13-53,5 (3,37) · **parte 2 + cierre 26,95 s = 50,4 %.**
P1I 5.68 · P2 7.44 · P2L 11.13 · P3 13.08 · P4 16.73 · ROT2 17.15 · P5 18.47 · P5I 22.01 · P5R 23.82 · Q1 26.55 · Q1C 28.22 · FALTA 29.88 · APELLIDO 30.98 · CONF 32.02 · Q2 33.8 · MLADOS 34.66 · Q2M 35.7 · Q2I 37.32 · Q3 40.42 · Q3B 41.86 · Q4 43.38 · Q4L 44.24 · Q4B 46.01 · Q4I 47.56 · Q4R 49.01 · C 50.13.
- **La letra:** la cola de la "o" va pegada al costado derecho y llega al renglón con el mismo pie que las otras "a": en el inserto se lee "Maria". En P5i entra la palabra entera, el verde recorre la vuelta
  y la cola queda apagada (la misma tinta, tapada al 74 % recién al terminar el recorrido): se lee "Mario".
- **Voces:** María Noel sin bajar (`MN` 1,0) · l9 = "Acá dice" de la b + "María." de la a · c25 de la toma a · j2 de la b · n18 nueva: "A las tres, ocupado. A las cuatro, entonces." (toma h) · fundido de entrada
  de 8 ms en todas · narrador sin la muestra en cero. STT: 147 s (3 tomas nuevas).
- **Agenda:** a las 15:00 la fila de las 18:00 dice "Depilación de piernas · 45 min"; a las 19:10 la tablet ya dice "Depilación y mascarilla · 1 h 15" y Lorena baja la vista a esa fila antes de respirar.
- **Se van:** las dos de frente, de brazos cruzados y con mala cara, se dan vuelta y salen; "Se fueron 2 sin atenderse" y la cifra sigue sobre P5 (~2,1 s), en un rojo más claro.
- **P2:** María del Carmen y Vale cruzan por delante; María Noel separada y de cara a cámara. · **P5r** 0,6 s, sin Vale. · **Q2** parte en dos: el plano base y Mario solo, de cerca, mirando a los lados.
- **Cierre:** cámara más alta, el grupo entero por encima de Lorena, tarjeta en un renglón, "scalerics.com" a 84 px.
- **Defectos:** ojos en blanco de María José (el parpadeo daba NaN) · nadie parpadea hablando · dinteles sin titilar · puerta abierta en Q4l · mascarilla sin restos verdes en las orejas ni cachetes · nuca con ondas ·
  manos de los "¡Yo!" a la altura del pecho · Mario y Lorena separados en el banco · boca de Mario sin barra.
- **Tiempos:** "Falta el apellido" 1,1 s · confirmación 1,78 · rótulo de la tablet ~1,3 · "ya te tengo." +0,26 · recuadro de MARÍA cuando se dice.
- **Mezcla:** voz-resto mínimo 16,1 LU · sin voz, máximo -31,4.
- **Sobre el mp4:** la revista de Mario quedaba de canto al pararse (35,5) y María José parpadeaba justo al pararse (42,9): corregidos y vuelto a renderizar.
- **Sin hacer:** B1 (gomita verde de Lorena) y B3 (punta de la melena al girar) · B4, giros rápidos · la franja de abajo de Q3 sigue con alfombra · cierre 3,37 s (la voz dura 3,2).

## Corrección r2 (5 medias y bajas baratas; sin tocar voces ni guion) y render final
**53,9 s** · parte 1 0-24,42 · cartel 24,42-26,55 · parte 2 26,55-50,51 · cierre 50,51-53,9 (3,39) · **parte 2 + cierre 27,35 s = 50,7 %**. Solo se movió lo que viene después de Q4r (`T.c` = q4r + 1,5).
- **Medias:** María del Carmen gira poco la cabeza y mira con los ojos (los lentes ya no pisan a María José) · Vale baja la cabeza la mitad y mira el bol con los ojos · "A las cuatro, entonces." entra con el celular y se va
  antes del formulario (~1,0 s) · "¿Mario?" sin acercamiento: el plano base exacto, los dos enteros · "Se fueron: 0" desde q4r + 0,35: 1,15 s.
- Sin la segunda línea "$ 3.200" en verde: pegada a "Se fueron: 0" se leía como "se fueron 3.200".
- **Bajas:** sin los dos tics de Mario · parpadeo de Lorena corrido · la tarjeta del cierre está desde el primer cuadro y sin tablet · el giro de las dos dura 15 cuadros (0,5 s) y los brazos se abren de a poco · sin luna ·
  Mario separado de María Noel en el cierre · tratamientos de la agenda más grandes · tarjeta de scalerics.com despegada (y la franja verde del mostrador más abajo).
- **Quedan (bajas):** gomita y puntas del pelo de Lorena, rayas finas de sombra en la puerta al abrirse, el pincel tapado, la fila "1 h 15" chica en la tablet, cola de burbuja que salta en 1,75.
- **Render final** (30 fps): 35 min 12 s, 1617 cuadros, 53,9 s, 1080x1920, -14,00 LUFS, pico -3,3 dBTP, sin voz máximo -31,4. check: 0 errores. Mirado: 6 cuadros seguidos en cada corte y el resto a 2 por segundo (`bash partes/ver-mp4.sh`).
