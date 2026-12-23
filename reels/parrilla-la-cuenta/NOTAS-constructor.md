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

## Portada
`LIMPIO=1 VER=cam:-0.45,1.75,-0.15,-0.96,1.12,2.12,46 SINAUDIO=1 node gen.mjs && ./snap.sh 1.9 po1` → portada-src/, después `SINAUDIO=1 node gen.mjs` y desde la
raíz `node herramientas/portada.mjs parrilla-la-cuenta`.

## Dudoso
- Voces sin oído humano. · En P3 y Q4d dos de los cinco de la fila quedan medio tapados. · En P1 y Q1 Fabián y Leandro están de perfil. · El gesto de "Pasen."
  queda detrás del rótulo de los 6 minutos. · Insertos: ~250 px navy vacíos arriba en Q3v y Q4. · Cierre 3,24 s.

## Render de revisión
15 fps, 28 min 50 s (candado compartido). Mp4: 51,01 s, -14,0 LUFS, pico -2,9. Hoja de un cuadro por segundo mirada: sin cuadros vacíos.
