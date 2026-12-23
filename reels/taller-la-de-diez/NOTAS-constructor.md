# taller-la-de-diez · notas del constructor (23-12) · wip en reel/taller-la-de-diez

Forma de taller-el-repuesto. Todo sale de `node gen.mjs` (assets/tiempos3d.js, compositions/*.html, index.html,
assets/audio/mezcla.wav). La escena 3D se ARMA con `./mk.sh`, que concatena `partes/tmp/t-*.js` en `assets/tres.js` (editar
las partes, nunca tres.js):
- `t-head` infraestructura y taller (autos con caño de escape y panza a la vista) · `t-mundo` lo nuevo: autos a escala 1,22, la
  LLAVE combinada (`crearLlave(n)`, número en la chapa del medio), la chapita con código, el PANEL de siluetas (`SLOT[n]`), el reloj
  en la columna del elevador, la llave nueva con "$ 200", las siete del motor (`SIETE`), el cajón (x = 30), el lector, el casco (de
  taller-filtro), la mano abierta · `t-pantallas` ficha / cierre de orden / "Herramientas afuera" · `t-escena` cámaras, globos,
  rótulos, PLANOS · `t-poses` · `t-render`.
- `assets/personajes.js`: el de taller-el-rayon + `labioContorno` de dist-un-paquete (el labio rodea la boca al hablar).

## Comandos (desde reels/taller-la-de-diez)
```
bash partes/reintentar.sh ; bash partes/medir-tomas.sh   # ya hechos, NO repetir (partes/rec/medidas.tsv)
bash partes/procesar.sh          # assets/voice/ desde las tomas elegidas (sin STT)
./mk.sh ; node gen.mjs           # SINAUDIO=1 sin mezcla · MEDIR=1 stems · LIMPIO=1 / VER=cam:… portada
python3 medir.py ; python3 medir-sfx.py assets/audio/mezcla.wav assets/audio/stem-voz.wav
./pv.sh "t1,t2" nombre           # solo 3D, rápido · ./snap.sh "t1,t2" nombre && ./hojas.sh renders/snap/nombre
./snap.sh "$(python3 cortes.py)" cortes ; ./pasada-snap.sh p1 0.5 0 ; ./full.sh renders/snap/p1-00 0 3
FPS=15 bash paso10.sh ; bash wip.sh "<paso>"
```

## Voces (elegidas por STT y duración; nadie las escuchó)
Óscar Charon · Maxi Puck · Walter Umbriel · cartel Rasalgethi. Toma y tempo de cada una en `partes/procesar.sh`. STT gastado: 107 s
(50 tomas, una vez cada una). 12, 18 y 20 llevaron tomas c y d. Fuera de la mezcla: 05 y 15 (recortes del plan).
Dudosa: o18 "Esa es mía, Walter." (el STT oye "mi agua" / "mi abuela" en las cuatro tomas: es "mía, Wal-" pegado).

## Duración y planos (r1): 52,93 s
Parte 1 0-22,77 · cartel 22,77-25,11 · parte 2 25,11-49,87 · cierre 49,87-52,93 (3,06 s). **Parte 2 + cierre 27,82 s = 53 %.**
P1 0 (push a la "10" desde 1,12) · P1m 2,04 · P1o 3,15 · P2 4,55 cajón · P2b 5,55 reloj · P2m 6,46 casco · P2r 8,92 rótulo ·
P3 10,44 entra el auto · P3w 11,6 · P3o 13,24 · P3v 14,07 · P3h 15,34 el capó, las caras (música cortada, ~0,95 s de silencio) · P3i
16,62 las siete (1,36 s) · P3m 17,98 · P3c 19,97 · P3n 20,74 · P3x 22,31 · Q1 25,11 · Q1t 26,53 · Q2 28,03 · Q2m 29,39 · Q2t 30,29
· Q2r 31,41 · Q3 32,56 · Q3t 33,38 (aviso desde 33,92, 1,86 s) · Q3m 35,78 · Q3w 37,86 · Q3o 39,47 · Q3d 40,84 · Q4 41,72 · Q5 43,42
· Q5v 44,14 · Q5p 45,87 (pausa) · Q5w 46,53 · Q5o 47,49 · Q5s 48,61 · C 49,87.

## Qué cambió del plan
- Recortes previstos: sin "Andá a comprar otra." ni "Cuando termines, pasámela."; cajón 0,95 s; Q4 1,7 s.
- El reloj está en la columna del elevador (no en la pared), para que entre con Óscar en P2b.
- En los planos desde el motor (P3m, P3c, P3n, P3x) el capó y la cabina no se dibujan: la cámara está donde irían.
- Q3w: la llave la muestra la mano de Maxi en primer término; en Q3o ya la tiene Óscar.
- En el cierre la silueta "10" se ve vacía detrás: la llave la tiene Óscar en la mano.
- La orden dice "Service ✓ / Frenos ✓" antes de [Cerrar orden].

## Mezcla
Clinc real CC0 (fuentes.md): `fs-clinc-1/2/cae`. Mezcla: mínimo voz-resto 7,2 LU (mediana 25,2), máximo sin voz -31,6.
