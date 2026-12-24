# gym-el-lunes-arranco · notas del constructor (24-12) · wip en reel/gym-el-lunes-arranco

Todo sale de `node gen.mjs` (assets/tiempos3d.js, compositions/, index.html, assets/audio/mezcla.wav). La escena 3D se edita en `partes/src/0*.js` y se
arma con `./mk.sh` (nunca tocar assets/tres.js): 01 luces y utilidades · 02 sala y bici · 03 tarjetas · 04 mundo, objetos y personajes · 05 pantallas y el
dedo (`CAMINO`) · 06 poses · 07 burbujas, PLANOS, luces por lugar, objetos por tiempo · 08 render.
`assets/personajes.js` = el de gym-clase-suspendida (pies en los pedales) + lo corregido en taller-ya-que-estas (labioContorno, ceja y boca de perfil) + Leandro.

## Comandos (desde reels/gym-el-lunes-arranco)
```
bash partes/reintentar.sh ; bash partes/medir-tomas.sh   # ya hechos, NO repetir (partes/rec/medidas.tsv)
bash partes/procesar.sh                                  # assets/voice/ desde las tomas elegidas (sin STT)
./mk.sh ; node gen.mjs        # SINAUDIO=1 sin mezcla · MEDIR=1 stems · LIMPIO=1 portada
python3 medir.py ; python3 medir-sfx.py assets/audio/mezcla.wav assets/audio/stem-voz.wav
./pk.sh nombre p1+0 ras+0.1   # solo 3D, tiempos relativos a los beats · ./cxc.sh nombre desde hasta (30 fps)
./snap.sh "$(python3 cortes.py)" cortes ; ./pasada-snap.sh p1 0.5 0
FPS=15 bash paso10.sh ; bash wip.sh "<paso>"
```

## Voces (elegidas por STT y duración; nadie las escuchó). STT: 89 s, 38 tomas, una vez cada una
Toma y tempo en `partes/procesar.sh`. Leandro Puck, Mauro Sadaltager, cartel = el de ferreteria-google. Todas a la misma sonoridad (momentánea -16).
- **Dudosas:** la 01 (el STT oye "arrancó" en las cuatro tomas; en la envolvente el golpe cae en RRAN y la última sílaba es la más débil), la 04 (oye "llegó";
  se eligió la toma con LLE más larga), la 15-c (oye "Comenta arrancó"; las otras tres se oían peor).
- La l1c (P4c) es la 01 cortada en 0,705 s, después de "Mauro,".

## Duración: 52,97 s
Parte 1 0-22,39 · cartel 22,39-24,49 · parte 2 24,49-49,84 · cierre 49,84-52,97 (3,13 s; la voz entra 0,16 s antes). **Parte 2 + cierre 28,5 s = 54 %.**
P1 0 · P1c 3,18 · P2 4,09 / 4,69 / 5,27 · P3 5,89 · P3i 6,84 · P3v 8,33 · P3b 9,45 · P4 11,15 · P4m 13,28 · P4l 15,46 (pausa 0,7) · P4i 17,99 · P4c 20,19 ·
Q1 24,49 · Q1i 25,49 (duda 27,87-28,53 = 0,66 s; elige 28,83; paga 29,95; listo 30,61) · Q1v 31,81 · Q2 34,45 · Q2m 35,81 · Q2i 37,6 · Q3 38,75 · Q3c 41,93 ·
Q3m 42,66 · Q3e 44,66 (tirón 45,08) · Q3l 45,46 · Q4 46,56 · Q4b 48,54 · C 49,84.

## Qué cambió del plan
- El cartel de la puerta va entre las dos cabezas pero un poco más arriba (y 1,96 m): a la altura exacta lo tapaban las cabezas. CERRADO va abajo de él.
- La etiqueta dice "NUEVA" y cuelga del cuello, al frente. Leandro lleva reloj pulsera (mira la hora en P3b).
- El letrero ESTUDIO MAURO se esconde mientras el título o el contador lo taparían a medias (0-1,5 s y P2), y en P4m y Q3m.
- P4m y Q3m: Mauro solo con el cartel entero (Leandro queda fuera de cuadro). P4i y los celulares, a pantalla llena sin mano; en Q1 el toque es un dedo dibujado.
- "Las ganas." apunta a la cabeza. "Este lunes. Y pago." va solo en voz: la pantalla ya lo dice.

## Mezcla
Voz-resto mínimo 8,9 LU (mediana 25). Sin voz, el tramo más alto da -30,6 LUFS (38 s, la cuenta del panel).

## Pasadas propias
- Armado: cartel tapado por las cabezas, letrero cortado, Leandro fuera de cuadro en P3b, cámara adentro de una cabeza en Q4b, celular tapado por el despertador,
  la frazada tapaba a Mauro sentado, textos de pantalla que se salían de la caja, el dedo encima de las palabras.
- Pasada 1 (cada 0,5 s + cortes): chip sobre el letrero, burbujas pegadas al chip y al contador, tarjeta del cierre que entraba antes del corte, gotas de sudor que parecían lágrimas.
- Pasada 2 (cada 0,5 s desde 0,25 + cortes, el salto y el tirón a 30 fps): el iris abría sobre el texto del cartel, la luz de la cara de Leandro se apagaba al pararse,
  la burbuja "¡Llego!" le tapaba el pelo.
- Sobre el primer mp4: el índice levantado de Leandro, centrado en el puño, se leía como el dedo del medio. Ahora va del lado del pulgar, con el pulgar afuera y los otros doblados;
  se volvió a renderizar.
- check: 0 errores.

## Portada
`LIMPIO=1 VER=cam:59.98,1.5,4.9,59.98,0.9,0.4,48 SINAUDIO=1 node gen.mjs && ./snap.sh 5.39 portada` → portada-src/fondo-limpio.png; después
`SINAUDIO=1 node gen.mjs` y desde la raíz `node herramientas/portada.mjs gym-el-lunes-arranco`.

## Render r1 (15 fps)
18 min 24 s, 795 cuadros, 53,0 s, -13,95 LUFS, pico -2,9 dBTP. Mirado a 3,75 cuadros por segundo: sin cuadros vacíos ni texto fantasma.

## Dudoso
- Voces sin oído humano (arriba).
- Los últimos ~0,3 s de P3v son el sillón vacío con el almohadón en el aire. · En P3b Leandro queda de espaldas a tres cuartos: el gesto del reloj se lee chico.
- P2 (tres cortes de 0,6 s): el cambio de bizcocho es chico; lo lleva el contador. · Los textos secundarios de 44-50 px en los celulares son los más chicos.

## Corrección r1 → r2 (las tres revisiones + decisiones del coordinador). Los tiempos de arriba son los de r1; los nuevos están en `T` (assets/tiempos3d.js)
**52,9 s** · parte 1 0-22,06 · cartel 22,06-24,16 · parte 2 24,16-49,66 · cierre 49,66-52,9 (3,24) · **parte 2 + cierre 54 %**. STT: sigue en 89 s.
- **Mano:** `dedoI` ahora es la mano abierta (04-mundo) y `manosAbiertas()` (08-render) la orienta: palma a cámara, y de espaldas saludando en P4c. En P4l, los brazos caídos.
- **Rótulos:** "Leandro · clase 1 ✓" solo; "Próxima: miércoles 19:00" al terminar "El miércoles.". "7 sin anotarse × $ 1.900 / $ 13.300 / por mes que no entraron" 1,53 s. "Cobrado". Cartel "ANOTATE en la web". Chip "Lunes." en cada corte de P2.
- **Voz:** l4 = 04-d. **P3v** termina con Leandro todavía saliendo; la burbuja se va con él.
- **Arte:** Q2 más abierto con Mauro entero y la tarjeta arriba; rubor de la propia cara y gotas solo del lado visible; burbujas fuera del cartel; letrero escondido 1,5 s
  también en Q3; Mauro agarra la etiqueta; Leandro entra más a la izquierda; P3b de tres cuartos; "¿De 9 a 12?" más abajo; cámara en el celular de Mauro; medialuna lejos de la barba.
- **Sonido:** aire de calle continuo (`AIRE`, ~-50 LUFS); música cortada en el tirón y el rasgado recortado a su golpe (en el archivo empezaba 0,2 s tarde); tics 5 dB más bajos;
  "web" entra con la voz; "Comentá" casi con el corte (0,04 s antes) y el mordisco 0,2 s antes. Voz-resto mínimo 7,6 LU; sin voz, máximo -31,0.
- Portada con la mano abierta y Leandro entero.

## Pulido final (sobre las r2)
Render: 36 min a 30 fps, 1.589 cuadros, -13,97 LUFS, pico -2,8 dBTP; mp4 mirado cada 0,5 s y lo tocado cuadro por cuadro. check: 0 errores.
**52,93 s** · parte 1 0-22,13 · cartel 22,13-24,23 · parte 2 24,23-49,68 · cierre 49,68-52,93. El mp4 anterior quedó en renders/r2-ok.mp4 (no va a git).
- Etiqueta: un solo hilo recto (del ojal al agujero) que se corta en el tirón; pliegues de los dedos adentro del puño. Almohadón: un saltito y queda apoyado.
- P4c: el pulgar ya estaba del lado correcto (mano izquierda, dorso a cámara: el pulgar va hacia la cabeza); lo que confundía era que el dorso y la palma eran
  iguales. Ahora el dorso tiene uñas y nudillos.
- "× 4" crece hacia abajo; más margen en "¿Cuándo arrancás?" e "Inscripciones de noche"; "Viernes, 6:10." más arriba; el dedo rodea "El otro lunes"; "¿De 9 a 12?" con cola al celular.
- l5 a tempo 1,0. "9 preguntaron…" 1,13 s y "Elige el día…" 1,2 s. Se compensó con centésimas en P2, P3, P3b, Q1, Q3l y Q4b.
- Portada sin etiqueta (`VER` la esconde). cero.mp3: CC0 1.0. Voz-resto mínimo 11,4 LU; sin voz, máximo -31,0.
