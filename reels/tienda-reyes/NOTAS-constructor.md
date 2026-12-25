# tienda-reyes · notas del constructor (25-12) · wip en reel/tienda-reyes

Todo sale de `node gen.mjs` (assets/tiempos3d.js, compositions/, index.html, assets/audio/mezcla.wav). La escena 3D se edita en `partes/src/0*.js` y se
arma con `./mk.sh` (nunca tocar assets/tres.js): 01 base · 02 modelos nuevos (`crearRey`, `crearCamello`, `crearMonopatin`) · 03 local, almanaque, cuaderno, duna y
luces · 04 personajes, celulares, pantallas, globos · 05 posiciones y poses · 06 textos de globos, cámaras y PLANOS · 07 render.
`assets/personajes.js` = el de gym-el-lunes-arranco + `bocaEl` (altura de la boca: lugar para el bigote).

## Comandos (desde reels/tienda-reyes)
```
bash partes/reintentar.sh ; bash partes/medir-tomas.sh   # ya hechos, NO repetir (partes/rec/medidas.tsv)
bash partes/procesar.sh                                  # assets/voice/ desde las tomas elegidas (sin STT; pisa todo menos el narrador)
./mk.sh ; node gen.mjs        # SINAUDIO=1 sin mezcla · MEDIR=1 stems · LIMPIO=1 portada
python3 medir.py ; python3 medir-sfx.py assets/audio/mezcla.wav assets/audio/stem-voz.wav ; python3 lineas.py
./pk.sh nombre q3m+0.7   # solo 3D, tiempos relativos a los beats · ./ks.sh nombre q3m+0.7   con la capa HTML
./snap.sh "$(python3 cortes.py)" cortes ; ./pasada-snap.sh p1 0.5 0 ; FPS=15 bash paso10.sh ; bash wip.sh "<paso>"
```
`./mod.sh "0,1,2,30,31" nombre` muestra los modelos solos (partes/tmp/modelo.js; necesita modelo.html en la raíz, quedó en renders/tmp).

## Voces (elegidas por STT y duración; nadie las escuchó). STT: 44 tomas, una vez cada una
Toma, tempo y recortes en `partes/procesar.sh`.
- **Dudosas:** pa4 "Te averiguo." (el STT oye "averiguo" en las dos tomas) · mi5 (no oye "Pao,") · pa18 (oye "y el otro qué departamento va") · pa20 (oye "comentar Reyes").
- 11 y 14 necesitaron tomas c y d: se usan las d, que se oyeron bien.

## Duración: 53,0 s · parte 1 0-23,41 · cartel 23,41-25,72 · parte 2 25,72-49,92 · cierre 49,92-53,0 (3,08) · parte 2 + cierre 51 %
P1b 1,87 · P1c 3,04 · P1d 4,91 · P2 6,27 · P2b 7,7 · P2c 8,64 · plata 9,74 · P2e 11,14 · P3 11,99 · P3i 13,43 · P3v 14,73 · P4 16,71 · P4b 17,63 · P4c 20,28 · P4e 22,63 · Q1i 27,53 · Q1v 30,19 · Q1p 30,97 · Q1b 34,42 · Q1r 36,09 · Q2 36,97 · Q2i 38,63 · Q3 39,91 · Q3b 41,69 · Q3m 42,77 · Q3p 44,09 · Q3e 44,89 · Q3t 46,54 · Q3r 48,77 · C 49,92. Pausas: "Melchor." 0,6 s después del corte; "Ese es mío." 0,72 s; los tres lo piensan 0,82 s.

## Qué cambió del plan
- P2c: el cuaderno, los tres chats y el contador van juntos en un plano desde arriba (no dos cortes). No hay inserto de tablet en Q3: el dato va en el rótulo "Melchor / retira 2 ✓".
- Melchor sostiene el celular en una mano, con la pantalla hacia cámara (grabando un audio en P1, la ficha en Q1).
- La lista de los 19 lleva nombre y tilde, sin el día de cada uno (no se leía). Rótulo de la plata en tres renglones.
- El almanaque está en la pared del fondo, a la derecha de la puerta. El pasto y el balde quedan casi tapados por los Reyes; se ven en Q3r.
- El cuaderno trabando la puerta (Q2) no está: la puerta no entra en ese encuadre.
- "Ese es mío." cae en 47,26 s (el plan pedía antes de 46): Q2 quedó en 2,9 s y no se sacó.
- El camello tiene lomo y joroba en la duna. En P4c agacha la cabeza detrás de Baltasar (los ojos asomaban sobre la burbuja).

## Mezcla
Voz-resto mínimo 11,4 LU; sin voz, máximo -31,1 LUFS.

## Pasadas propias
- Modelos: agujeros de la capa en los hombros, corona hundida en el pelo, párpados del camello casi cerrados, mandíbula despegada, lana del cuello en conos.
- Armado: local oscuro, puño en la boca de Paola, marcador lejos de la mano, camello tapado por la burbuja, cajas tapando la cara de Mica, rótulo sobre la boca de Mica.
- Pasada 1 (cada 0,5 s + un cuadro antes y después de cada corte): Paola y el camello cortados en el cierre, manos atravesando el mostrador, "Artigas" cortada, borde de la tablet
  en el primer plano de la corona, el pasto del cierre aparecía en la duna, el paseo arrancaba vacío.
- Pasada 2 (cada 0,5 s desde 0,25): el pulso del toque quedaba en la pantalla siguiente y tapaba texto, ceño de Paola en "¿A nombre de quién?".
- check: 0 errores.

## Portada
`LIMPIO=1 VER=cam:60.1,1.45,4.9,60.13,0.93,0,42 SINAUDIO=1 node gen.mjs && ./snap.sh 0.6 portada` → portada-src/fondo-limpio.png; después `SINAUDIO=1 node gen.mjs` y desde la
raíz `node herramientas/portada.mjs tienda-reyes`. La `chica` es "Miércoles 30." ("30 de diciembre." iba en dos renglones y tapaba la cara de Melchor).

## Render r1 (15 fps)
795 cuadros, 53,0 s, 6 min 25 s, -13,9 LUFS, pico -3,1 dBTP. Mirado en el mp4: 5 cuadros seguidos en cada corte, y el camello, el paseo y el iris enteros. Sin cuadros vacíos ni texto fantasma.

## Dudoso
- Voces sin oído humano (arriba). · P4: el marcador va pegado a la mano, pero los dedos no lo rodean. · Q3 (general): el rótulo tapa la cabeza del camello y Baltasar queda contra el borde.
- Nombres de la lista de los 19 y "Fecha estimada…": ~45 px, los textos más chicos.

## Corrección r1 (las tres revisiones + decisiones del coordinador). Los tiempos de arriba son los de antes; los nuevos están en `T` (assets/tiempos3d.js)
**52,97 s** · parte 1 0-23,85 · cartel 23,85-26,16 · parte 2 26,16-49,88 · cierre 49,88-52,97 (3,09) · parte 2 + cierre 51 %.
- **Voz:** "Te averiguo." = 04-d (nueva; el STT vuelve a oír "averiguo" en c y d, se eligió por espectro) · 15-a · 18-a. La cola se corta con `partes/cola.py` y `partes/clics.py`
  verifica (0 clics); `procesar.sh` ya no usa silenceremove en la salida.
- **P4:** el almanaque es un inserto de frente: entra solo el brazo de Paola con el marcador en el puño (la mano se corrige hasta quedar en el marcador), sale, y la flecha queda limpia. P4b con el
  almanaque a la derecha. El camello mira 0,3 s antes de negar (plano 1,06 s).
- **Agarre:** `apoyarCel` y `crearAgarre`: la mano detrás, pulgar y yemas por los bordes. · Rivera: el 7 aparece con la voz (`T.siete`). · "Ese es…" / "mío." en CORTE.me19.
- **Compensado:** Melchor lee "Rivera" y "Artigas" mientras toca, no después.
- **Mezcla:** CAMA 11, menos aire y viento. Fondo antes → después de cada corte seco: -34,4 → -44, -34 → -44, -34,5 → -45 LUFS (`medir-cortes.py`). Voz-resto mínimo 8,2 LU en ventanas pareadas
  (5,2 con el criterio viejo de máximos por tramo); sin voz, máximo -31,2.
- **Portada:** `VER=cam:…` prende dos luces extra (camello y barba de Baltasar).
- Render r1: 6 min 29 s, 795 cuadros, -13,9 LUFS, pico -3,1 dBTP. check 0 errores. Mp4 mirado entero a 5 cuadros por segundo, y cuadro por cuadro P4, el camello y los cortes desde Q3.
- Dudoso: Mica cambia de lugar entre Q3p (al lado de Paola) y Q3e (en la punta del mostrador) · "Te averiguo." sin oído humano.

## Corrección r2 y render final (30 fps)
Mano sin pulgar ni nudillos detrás del celular (`apoyarCel`), brazo que sale en 3-4 cuadros a 30 fps, camello oculto en P4c y Q1b, codos de Paola cerca del cuerpo en Q3b, puños crema en Mica, marcador apoyado
en el puño, 7 centrado y fondo liso en P3i, aire entre rótulos, tarjeta de scalerics.com 26 px más abajo, campanita -1,5 dB y whooshes del cartel -3 dB. Sin tocar: ribete de la capa (49,87) y Paola en el borde del general.
Render: 11 min 58 s, 1590 cuadros, 1080x1920, 53,0 s, -14,0 LUFS, pico -2,8 dBTP. check 0 errores. Mp4 mirado: 7 cuadros seguidos en cada corte, el trazo, el camello y el paseo de cerca, y el resto cada 0,4 s.
