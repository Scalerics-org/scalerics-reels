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
`LIMPIO=1 VER=cam:0.36,1.62,5.6,0.36,0.7,0,45 SINAUDIO=1 node gen.mjs && ./snap.sh 1.38 portada` → portada-src/fondo-limpio.png (con LIMPIO las tres miran hacia la cámara); después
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
