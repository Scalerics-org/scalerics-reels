# parrilla-la-cuenta · notas del constructor (23-12) · wip en reel/parrilla-la-cuenta

Forma de taller-la-de-diez. Todo sale de `node gen.mjs` (assets/tiempos3d.js, compositions/*.html, index.html, assets/audio/mezcla.wav).
La escena 3D se ARMA con `./mk.sh`, que concatena `partes/tmp/t-*.js` en `assets/tres.js` (editar las partes, nunca tres.js):
- `t-head` set de parrilla-abren-el-24 (paredes crema, zócalo de madera, la puerta es un hueco de verdad, `TECHO` se esconde con la
  cámara a más de 2,6 m) + utilidades de pose y tarjetas de taller-la-de-diez · `t-mundo` la mesa 8 (`ASI` = los lugares), la
  provoletera con los cinco tenedores (`TENS`), ticket, calculadora, billete, cartelito, celulares · `t-pantallas` insertos de celular
  (`dibCarolina`, `dibFalta`, `dibEntre6`, `dibPagado`) · `t-escena` personajes, lugares, globos, rótulos, cámaras, PLANOS · `t-poses` · `t-render`.
- `assets/personajes.js`: el de taller-la-de-diez + `susana`, `raul`, `fabian`, `leandro`, `perez`, el delantal pegado y el pelo `cortoCano`
  de parrilla. Arreglo nuevo: `frenteLibre` en Susana (el casquete de la melena le tapaba la frente y media ceja; venía de parrilla-comanda).

## Comandos (desde reels/parrilla-la-cuenta)
```
bash partes/reintentar.sh ; bash partes/medir-tomas.sh   # ya hechos, NO repetir (partes/rec/medidas.tsv)
bash partes/procesar.sh          # assets/voice/ desde las tomas elegidas (sin STT)
./mk.sh ; node gen.mjs           # SINAUDIO=1 sin mezcla · MEDIR=1 stems · LIMPIO=1 / VER=cam:… portada
python3 medir.py ; python3 medir-sfx.py assets/audio/mezcla.wav assets/audio/stem-voz.wav ; python3 lineas.py
./pv.sh "t1,t2" nombre ; ./pk.sh nombre q3+0.3 …         # solo 3D · ./snap.sh "t1,t2" nombre && ./hojas.sh renders/snap/nombre
./snap.sh "$(python3 cortes.py)" cortes ; ./pasada-snap.sh p1 0.5 0 ; ./cxc.sh nombre desde hasta
FPS=15 bash paso10.sh ; bash wip.sh "<paso>"
```

## Voces (elegidas por STT y duración; NADIE las escuchó)
Tabla de voces en plan.md; toma y tempo de cada una en `partes/procesar.sh`. 52 tomas, medidas una sola vez (`stt-uso.tsv`).
Fuera de la mezcla: 07 ("¿Y qué comió?", recorte previsto). Dudosas: f20 "Nada. Pasen." (el STT oyó "nada pase"), s6 "Pérez dejó doscientos."
(toma c; las a y b perdían "Pérez" o decían "dijo"), s12 (oyó "invitaba a la casa", suena casi igual).

## Duración y planos: 51,0 s
Parte 1 0-21,94 · cartel 21,94-24,48 · parte 2 24,48-47,76 · cierre 47,76-51,0 (3,24). **Parte 2 + cierre 26,5 s = 52 %.**
P1 0 · P1f 1.37 · P1m 2.42 · P1w 3.89 · P2 5.53 · P2i 6.98 · P2t 8.01 · P2s 8.67 · P2d 10 · P3 11.07 · P3f 12.21 · P3s 14.13 · P4 15.31 · P4s 16.56 · P4r 18.02 · P5 19.72 · P5f 21.44 · Q1 24.48 · Q1i 26.37 · Q1w 28.01 · Q2 30.15 · Q3 31.25 · Q3f 32.91 · Q3t 34.34 · Q3p 35.99 · Q3c 36.63 · Q3v 37.26 · Q4 38.88 · Q4d 39.78 · Q5 42.02 · Q5g 44.55 · Q5x 46.65 · C 47.76

## Qué cambió del plan
- **Recortes previstos:** sin "¿Y qué comió?" (Susana sigue sola: "Entrecot."); sin el inserto del vino (el dato va en un rótulo sobre Walter: "Leandro,
  Susana, Walter / Vino: $ 600 cada uno"); "Cada uno marca lo suyo." sigue sobre el inserto; Q2 1,1 s; el rótulo de los $ 7.500 sobre la fila que sale.
- **Lugares de la mesa:** izquierda Walter y la silla vacía de Pérez; derecha Carolina, Susana, Leandro; Jimena en la cabecera. Con dos a cada lado
  Fabián tapaba a uno. La silla de Pérez se ve vacía en todos los generales (también en Q1; él aparece de pie en Q2).
- Cámaras de la mesa desde arriba (3,1-3,4 m) para que se vea cada cara. El "Pérez." de Fabián suena sobre el frontal de los cinco.
- Walter sin corbata; Carolina de verde oscuro (la pared es crema). Dos rótulos en vez de uno para "La cuenta" y "Faltan" (de a uno, sin guía).
- Portada: Fabián de frente con el ticket y la calculadora (los seis juntos quedaban chicos arriba del texto).

## Mezcla
Voz por encima del resto: mínimo 16,6 LU, mediana 22,8. -14,0 LUFS, pico -3,0. Máximo sin voz -30,9 (es la música en 38,0, no un efecto).

## Pasadas propias
- Armado: cabezas cortadas, Leandro tapando a Susana, manos sobre los ojos de Fabián, pantallas con el pulgar sobre el texto, Raúl pelado (faltaba el peinado).
- Pasada 1 (cada 0,5 s desde 0): la melena de Susana le tapaba la cara, la patilla y el puente de los lentes de Graciela cruzaban el ojo, Walter de espaldas al
  empezar "El vino…", el celular de Fabián se daba vuelta en el primer cuadro, la tarjeta del cierre tapaba la boca y la provoleta.
- Pasada 2 (cada 0,5 s desde 0,25 + un cuadro antes y después de cada corte): nucas en el primer cuadro del techo, "Falta marcar" entraba tarde.
- check: 0 errores.

## Portada (r1)
`LIMPIO=1 VER=cam:-0.98,1.5,1.12,-1.02,0.9,-1.12,48 SINAUDIO=1 node gen.mjs && ./snap.sh 50.5 po1` → portada-src/fondo-limpio-50.5.png, después
`SINAUDIO=1 node gen.mjs` y desde la raíz `node herramientas/portada.mjs parrilla-la-cuenta`.

## Dudoso
- Voces sin oído humano. · En P3 y Q4d dos de los cinco de la fila quedan medio tapados. · En P1 y Q1 Fabián y Leandro están de perfil. · El gesto de "Pasen."
  queda detrás del rótulo de los 6 minutos. · Insertos: ~250 px navy vacíos arriba en Q3v y Q4. · Cierre 3,24 s.

## Render de revisión
15 fps, 28 min 50 s (candado compartido). Mp4: 51,01 s, -14,0 LUFS, pico -2,9. Hoja de un cuadro por segundo mirada: sin cuadros vacíos.

## Corrección r1 (reemplaza los tiempos y la mezcla de arriba)
**52,47 s** · parte 1 0-22,95 · cartel 22,95-25,45 · parte 2 25,45-49,22 · cierre 49,22-52,47 (3,25) · **parte 2 + cierre 27,0 s = 51 %**.
P1 0 · P1f 1.22 · P1m 2.36 · P1w 3.83 · P2 5.65 · P2i 7.1 · P2t 8.13 · P2s 8.79 · P2d 10.08 · P2e 10.96 · P3 11.87 · P3f 13.01 · P3s 14.95 · P4 16.34 · P4s 17.51 · P4r 18.97 · P5 20.71 · P5f 22.45 · Q1 25.45 · Q1c 26.65 · Q1i 27.95 · Q1w 29.01 · Q2 31.01 · Q3 31.96 · Q3f 33.86 · Q3t 35.29 · Q3p 36.57 · Q3c 37.31 · Q3v 38.54 · Q4 40.16 · Q4d 40.94 · Q5 43.29 · Q5f 44.36 · Q5g 45.81 · Q5x 47.91 · C 49.22
Mezcla: voz sobre el resto, mínimo 14,2 LU, mediana 22,7 · máximo sin voz -31,6 · check 0 errores después del último retoque.
- **Arte A1, A2 / guion A1 (colas):** la cola ahora se estira hasta la cabeza del que habla (`ponerGlobo`); Leandro y Graciela en los generales llevan la burbuja
  abajo, con la cola a la boca (`hablarAbajo`); "Cada uno marca lo suyo." y "¿Quién pidió la provoleta?" (Q5) pasaron a planos propios de Fabián (Q1c, Q5f);
  "Pérez." también (Q3p) y "¿Y esos tenedores?" con Fabián y la provoletera en el mismo cuadro (Q3c).
- **Arte M1 / guion M1 / sonido M1:** vuelve "¿Y qué comió?" (P2d, primer plano de Fabián) y "Entrecot." en primer plano de Susana (P2e). M2 / sonido M4 / guion M5: un rótulo "La
  cuenta: $ 9.000 / Faltan $ 1.950" (1,06 s, la burbuja se apaga) y "Se fueron los 5 que esperaban / $ 7.500" (1,37 s). M3: la mano más afuera. M4: chaleco rehecho
  (`limpio: true` en personajes.js, una sola superficie), sin trapo; Walter con buzo navy. M5: cámara más abierta. M6: la copa llega detrás del sifón antes del corte.
- **Guion M2:** Pérez sentado toda la parte 2, "Marcado ✓"; "Pagado" recién en Q4. M3: cartelito grande + "Con el código de la mesa". M4: rótulo "El mozo ve qué falta", 1,9 s.
  M6: portada nueva.
- **Sonido:** A1 p14 sin el aire del principio y con 0,34 s de pausa (CORTE cae en "¿sobró") · M2 l1 y f2 de las tomas b, fundido en s12 · M3 pausa de 0,22 s · M5 0,32 s después de
  "Gracias." y 0,18 s después de "Ahora sí." · M6 f23 -1,2, r13 -0,5, w17 +1,5 dB · M7 fuego +6/8 dB en las tres pausas, desde los tenedores.
- **Bajas hechas:** arte B1 a B8, B9 (texto y primer cuadro), B10, B11 (rótulo más abajo), B12 (sin push-in casi, web en y ~1575), B13; sonido: ding, campanita, whoosh del cartel,
  notificación, iris más tarde; guion: calculadora 1950, copa en Q1w, segunda botella, quinto renglón, descripción, fuentes, guion.txt.
- **Sin hacer:** tempo del cierre (1,24: no entra en el tope) · en Q3v y Q4 los dedos del celular siguen cortados por el borde · los cinco de la fila se ven, los de atrás medio tapados.
- **Render r1:** 15 fps, 29 min 46 s. Mp4: 52,48 s, -14,0 LUFS, pico -2,9. Hoja de un cuadro por segundo mirada.

## Corrección r2 (última) · 52,47 s, sin cambio de tiempos ni de guion
- **Arte:** A1 señala con el brazo del lado del cartelito, hombro-codo-mano unidos · M1 celular verde con la cámara a la vista en Q3f, Q3p, Q3c, Q5, Q5f y Q5x (la
  libretita salió) · M2 sin sillas dadas vuelta (`SILLAS_ARRIBA`) · B1 cámara de P2s más baja: cola con largo constante · B2 `CAM_M` más abierta y la tarjeta de Pérez más
  angosta y a la izquierda · B3 `CAM_3` corrida · B4 sexto tenedor (`TEN_P`, solo parte 2; la portada muestra los cinco de la parte 1) · B5 sin lámparas en la fila · B6, B8 · B7
  `gracSent` (Graciela sentada, pantalón) · B9 Leandro con buzo gris · B10 filete oculto y push-in mínimo · B11 sello sobre el delantal (`sello_top`).
- **Sonido:** `fuego-parejo.wav` = fuego.wav con limitador (los chasquidos ya no fijan la ganancia); `EX` en gen.mjs. RMS en las cuatro mediciones de las pausas: -42,6 a -43,1 dBFS.
  Voz sobre el resto: mínimo 13,2 LU, mediana 22,7. Máximo sin voz -31,5.
- **Bajas de guion:** "Entre 6" 0,1 s después del avatar de Jimena · "Pagado" sube de $ 0 a $ 9.000 y "Falta" baja (0,3 s) · cartelito fuera de la burbuja en Q1 · Héctor sin boina.
- check 0 errores después del último retoque. Sin tocar: duración de la tarjeta de Pérez y del rótulo del vino (cambiarían tiempos).
- **Render final:** 30 fps, 1575 cuadros, 61 min 53 s. Mp4: 52,50 s, -14,0 LUFS, pico -2,6. Hoja de un cuadro por segundo mirada.
