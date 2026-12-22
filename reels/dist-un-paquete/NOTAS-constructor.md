# dist-un-paquete · notas del constructor (22-12) · sin commit

Forma de dist-devoluciones + infraestructura de taller-el-rayon. Todo sale de `node gen.mjs` (assets/tiempos3d.js,
compositions/*.html, index.html, assets/audio/mezcla.wav). La escena 3D se ARMA con `./mk.sh`, que concatena
`partes/tmp/t-*.js` en `assets/tres.js` (editar las partes):
- `t-cab` imports · `t-head` utilidades, oficina a nivel del depósito, depósito con el portón (DOCK), calle y SÚPER HÉCTOR
  (de dist-vacaciones, el cartel bajado al frente del toldo) · `t-mundo` persiana navy, AFUERA, tallarines, moñitas, fardo
  (cerrado y abierto), pallet de Sergio, bolsa de los mandados, atril · `t-luces` · `t-pers` personajes (Chela: ondas, lentes
  redondos crema con filo navy, líneas de la sonrisa) · `t-tarj` globos, rótulos · `t-ui` · `t-pant` celulares y monitor ·
  `t-cam` · `t-escena` textos, PLANOS, poses · `t-render`.
- Chela: `ELENCO.chela` en assets/personajes.js (pelo blanco en rodete, saco celeste con botones crema, pollera navy).

## Comandos (desde reels/dist-un-paquete)
```
bash partes/reintentar.sh ; bash partes/medir-tomas.sh   # ya hechos, NO repetir (medidas.tsv)
bash partes/procesar.sh          # assets/voice/ desde las tomas elegidas (sin STT)
./mk.sh ; node gen.mjs           # SINAUDIO=1 sin mezcla · MEDIR=1 stems · LIMPIO=1 / VER=cam:… portada
python3 medir.py ; python3 medir-sfx.py assets/audio/mezcla.wav assets/audio/stem-voz.wav
./pv.sh "t1,t2" nombre           # solo 3D, rápido (~1 s por cuadro) · ./snap.sh "t1,t2" nombre && ./hojas.sh renders/snap/nombre
./snap.sh "$(python3 cortes.py)" cortes   # un cuadro antes y uno después de cada corte
./full.sh renders/snap/nombre 0 3 5       # mosaico grande de esos cuadros
FPS=15 bash paso10.sh            # r1 a 15 fps; por defecto 30
```
Portada: `LIMPIO=1 VER=cam:… SINAUDIO=1 node gen.mjs && ./snap.sh 20.0 portada` → portada-src/fondo-limpio-20.0.png, después
`SINAUDIO=1 node gen.mjs` y desde la raíz `node herramientas/portada.mjs dist-un-paquete` (los dos con candado).

## Voces (elegidas por STT, duración y tono medido; nadie las escuchó)
Chela = **Vindemiatrix**: la prueba de 01 con Sulafat salió MÁS aguda (254 Hz de media contra 229) y las dos agregaban "un
paquete claro"; queda Vindemiatrix, un 4 % más grave (asetrate 0,96, tempo compensado) en todas sus líneas.
c1 01-a ×1,2 · r2 02-b ×1,15 · c3 03-a ×1,16 · r4 04-a ×1,13 · c5 05-a · n6 06-c ×1,09 · r7 07-b ×1,14 · n8 08-b ×1,06 (la a
no dice "Nada") · c9 09-a · c10 10-a ×1,12 · n12 12-b ×1,22 · s13 13-b ×1,05 · r14 14-c · h15 15-a ×1,13 · r16 16-c · r17 17-b
×1,14 · cartel: narrador de abren-hoy-completo ×1,25. 06, 14 y 16 llevaron tomas c y d (las a/b se oían mal).
Dudosas: r14 (STT "aquí lo diga otra vez"), c10 ("monitas", el STT no pone la ñ).

## Duración y planos (r1): 52,67 s
Parte 1 0-23,27 · cartel 23,27-25,14 (1,87) · parte 2 25,14-49,45 · cierre 49,45-52,67 (3,22 s; línea chica los últimos 1,7).
**Parte 2 + cierre 27,53 s = 52,3 %** (55,8 % con el cartel). Pausas: antes de "Nada." 0,6 s con la música cortada en seco · Chela
a la vista ≥ 0,4 s antes de "¿Y mi paquete?" · antes de "Que lo diga otra vez." 0,52 s · antes de "De nada." 0,42 s.
Planos (s): ver T en assets/tiempos3d.js y PLANOS en partes/tmp/t-escena.js. P1 0 · P2 6,39 · P2c 8,0 · P2i 9,3 · P3 10,6 · P3r
12,4 · P3d 14,2 · P3n 14,7 · P3i 16,7 · P4 17,8 · P4b 19,7 · P4i 20,1 · P4c 20,7 · P4r 22,75 · Q1 25,1 · Q1i 27,5 · Q1c 29,3 · Q1j
30,5 · Q1s 32,0 · Q2i 32,4 · Q2f 34,2 · Q2d 35,3 · Q2r 39,8 · Q3 42,1 · Q4i 43,9 · Q4 44,4 · Q4h 45,5 · Q4r 47,2 · Q4s 48,5 · C 49,45.

## Qué cambió del plan (ninguna línea hablada cambió)
- Lista de P2i: las filas de arriba y de abajo de Sergio son de Chela ("¿Y medio paquete?" 10:06 y "Audio 0:02"), más Marta con el
  aceite (sale "¿Una harina?"); Sergio lleva borde rojo y "● sin leer". En P3i el encabezado dice "nadie le contestó".
- "Soy mayor." de la parte 2 suena sobre el celular (la respuesta del agente sigue a la vista) y "Tengo setenta y cuatro." es
  Chela a pantalla completa. Rótulo "Contestado en el momento" arriba del celular.
- "Va el catálogo. Te llama Nico." (tilde dibujada) en vez de "Catálogo ✓ · Te llama Nico.": entra a 50 px.
- Plano nuevo Q4i (0,5 s): inserto de las moñitas en la mano de Chela, el mismo encuadre que el de los tallarines.
- El cartel SÚPER HÉCTOR va al frente del toldo (arriba quedaba fuera de cuadro).
- "10:20." está en el inserto y en el plano a dos. El monitor vive en un mueble a la izquierda (el escritorio queda libre).
- Los insertos de celular no muestran a nadie atrás (quedaban caras cortadas en el borde).

## Mezcla
-14,0 LUFS, pico real -2,8 dBTP (mp4). medir.py: mínimo voz-resto 16,8 LU, mediana 24,3. medir-sfx sobre el mp4: máximo sin voz
-32,8. Nudillos CC0 nuevos (fuentes.md). STT gastado: 108 s (37 tomas medidas una sola vez).

## Pasadas propias
- Armado con pv.sh: encuadres de casi todos los planos, el mate tapado por el termo, manos de los insertos rehechas, moñitas que
  parecían astillas (ahora moños con pellizco), Nico cortado, el vertido del termo.
- Pasada 1 (snapshots cada 0,5 s desde 0,25): el chip tapaba un ojo de Chela, DISTRIBUIDORAS cortado, el reloj marcaba 12:00
  (ahora 10:02 / 11:30 / 10:05 / 10:20), chip sobre SÚPER HÉCTOR, la tarjeta final pisada por la línea chica, rótulo de Héctor
  tapando la bolsa, burbuja sobre el rodete.
- Pasada 2 (cada 0,5 s desde 0 hasta 25 s, un cuadro antes y después de cada corte, y el mp4 a 3 fps desde 25 s): dos burbujas
  encimadas un cuadro en 38,45, Chela salía antes de tiempo de Q1s, el paquete tapaba el mentón de Rubén en P4b, rodilla
  atravesando la pollera.
- check: 0 errores. Render r1 (15 fps): 7 min 51 s.

## Dudoso
- Voces sin oído humano (r14 "que lo diga", c10 "moñitas", c1 ×1,2 un poco rápida).
- 17,8-18,3: Nico acompaña la persiana con las manos, no la agarra; sale por el borde izquierdo mientras sube.
- La respuesta larga del agente en Q1i (~27,7-29,3) se lee justo: 19 palabras en 1,6 s.
- Q1 sin Nico (está solo Rubén, a propósito: nadie atiende el teléfono).
