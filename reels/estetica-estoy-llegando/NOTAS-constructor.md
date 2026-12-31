# estetica-estoy-llegando · notas del constructor (31-12) · wip en reel/estetica-estoy-llegando

Todo sale de `node gen.mjs` (assets/tiempos3d.js, compositions/, index.html, assets/audio/mezcla.wav). El 3D se edita en `partes/src/0*.js` y se arma con `./mk.sh`
(nunca tocar assets/tres.js): 01 luces y utilidades · 02 la sala, el gabinete, la puerta de vidrio, el mostrador · **02b LA ESQUINA** (`crearEsquina("casa" | "local")`, x = 100 y 140, el mismo
módulo) y las dos casas (x = 40 y 60) · 03 tarjetas · 04 manos, **LA TOALLA** (`crearToalla`, la misma pieza para las dos), celulares, secador, llaves · 05 pantallas · 06 personajes y poses · 07 burbujas,
cámaras, PLANOS · 08 render, `ponerTel` (el celular en la oreja), la pantalla partida (camA / camB) y el fondo de la portada (VER=portada).
`cerca(X)` y `lejos(X)` = el encuadre cerrado y el abierto de las dos esquinas; `abre()` = el travelling de 0,5 s (P2e y Q5e, idéntico).

## Comandos (desde reels/estetica-estoy-llegando)
```
bash partes/reintentar.sh ; bash partes/medir-tomas.sh   # ya hechos, NO repetir (partes/rec/medidas.tsv)
bash partes/procesar.sh       # assets/voice/ desde partes/rec (sin STT)
./mk.sh ; node gen.mjs        # SINAUDIO=1 sin mezcla · MEDIR=1 stems · LIMPIO=1 portada
python3 medir.py ; python3 medir-sfx.py assets/audio/mezcla.wav assets/audio/stem-voz.wav ; python3 lineas.py   # piden MEDIR=1
./pk.sh nombre p2+0.4 q4c+1   # solo 3D, tiempos relativos a los beats · ./snap.sh "$(python3 cortes.py)" ct · ./pasada-snap.sh p1 0.5 0
bash partes/portada.sh        # fondo limpio + portada (pide el mp4 final)
FPS=15 bash paso10.sh ; bash wip.sh "<paso>"      # a 30: bash paso10.sh (a 15 tarda ~3 min)
```
No correr mk.sh, gen.mjs ni portada.sh durante un render.

## Voces (elegidas por STT, duración y tono; NADIE las escuchó). STT: 84 s de 300, 42 tomas, una vez cada una
Dos tomas por línea; elección y recortes en `partes/procesar.sh`. c3, l4 y c6 se oyen dos veces: el mismo audio (`DOBLE` en gen.mjs).
María Noel ×0,95 y María del Carmen ×0,92 de tono, para separarlas de Carolina. "¿Viste?…" ×1,12, "Tenemos…" ×1,12, "Quince…" ×1,14, "Qué lleno…" ×1,08.
**Dudosas:** l4 "¿Qué esquina?" (el STT oyó solo "esquina" en las dos) · n8 (oyó "estoy llevando") · n18 "Ni me senté." (oyó solo "senté") · c7 (oyó "lleno Lore…", sin el "Qué") ·
c19 "La tuya." (oyó "la pulla": es la y uruguaya) · l21 (oyó "Comenta", como siempre).

## Duración: 53,0 s
Parte 1 0-21,15 · cartel 21,15-23,44 · parte 2 23,44-50,23 · cierre 2,77. **Parte 2 + cierre 29,56 s = 55,8 %.**

| beat | s | qué |
|---|---|---|
| P1 | 0 | c1 0,06 · l2 1,86 · baja el celular 2,75, secador 2,95 |
| P2 / P2s / P2e | 3,63 / 5,05 / 6,77 | "Estoy en la esquina." 3,83 · se asoma, "¿Qué esquina?" 5,87 · se abre 7,07-7,57 · "La de casa." 7,59 |
| P3 | 8,59 | "¿Viste? Estaba llegando." 9,01 |
| P4 / P4b / P4s | 10,97 / 12,43 / 13,81 | puerta 11,03 · "Qué lleno, Lore." 11,39 · "¿Venís atrasada?" · Lorena quieta 0,95 s, sin música |
| P5 | 14,76 | 15,16 · 16,48 · 17,86 · rótulo 18,97 (2,18 s; con el segundo dato, 1,76) |
| Q1 / Q1c / Q1r / Q1d | 23,44 / 23,96 / 25,58 / 27,84 | la pregunta · "¿Cómo sabe?" 25,73 · "No sabe: pregunta." 26,59 (1,25 s) · Llego tarde 28,04 · 15:25 28,92 · exprés 30,18 · ✓ 30,34 |
| Q2 / Q2i / Q2r | 31,19 / 31,71 / 33,33 | cambia 31,91 · rótulo 32,41 · "Tenemos 25 minutos." 33,43 |
| Q3 | 35,21 | c6 35,63 · "Quince y veinticinco. En punto." 37,57 |
| Q4 / Q4b / Q4c | 39,46 / 40,79 / 42,02 | "¿Y la gente?" 39,82 · "Llegando." 40,99 · amague 42,24, "Ni me senté." 42,86 |
| Q5 / Q5s / Q5e / Q5f | 43,95 / 45,25 / 46,37 / 48,26 | 44,07 · 45,47 · se abre 46,67, "La tuya." 47,19 · se toca la toalla 48,41, "Estoy llegando." 49,02 |
| C | 50,23 | l21 50,26 · LLEGANDO 50,72 · línea final 51,32 (1,7 s) |

## Qué cambió del plan
- **Salió la 13** ("Llego tarde. Pero llego."): primer recorte previsto (con ella daba ~55 s). Carolina lo contesta tocando [Llego tarde].
- **El secador se ve ~0,6 s** (también previsto) y no se prende: sin sonido nuevo.
- P4b y Q4b son un contraplano "de teatro": Carolina de espaldas en el borde izquierdo, delante del banco (el gabinete real está a 3 m de ahí).
- P5: **los tres llevan el celular en la oreja izquierda** (del lado derecho de la pantalla): con uno en cada borde no entraban. Lorena no los mira desde la puerta: no entra en cuadro.
- Q3: Lorena está a la derecha, abajo del reloj, para poder señalarlo. Su burbuja va abajo.
- Q4c: María Noel ya está adelante del banco; no se la ve entrar (la campanita suena en el corte).
- Q5: el mate queda en la mesada cuando Lorena se toca la toalla.
- Dato nuevo en pantalla: el rótulo de P5 en cuatro renglones, los $ en rojo apagado claro (#f08476, para que se lea sobre navy). "igual" aparece en la tablet junto con cada tilde.
- Buzo de Carolina celeste (en crema se perdía con la toalla). Láminas de hojas arriba del panel: la pared quedaba vacía.

## Mezcla
Voz-resto mínimo 9,3 LU (mediana 25,6); sin voz, máximo -31,1. `check`: 0 errores. Mp4 de REVISIÓN: 15 fps, 795 cuadros, 53,0 s, -13,95 LUFS, pico -3,2 dBTP, loudnorm lineal, posterior al último cambio.

## Pasadas propias
- Armado: burbujas sobre el cartel del local y el número de la casa, celulares de canto, reloj tapado, Lorena detrás de la cabeza de Carolina, personajes cortados en P4 y Q4c, la pared asomando en el primer plano de las esquinas.
- Pasada 1 (cada 0,5 s con HTML): burbujas pisando el chip, "30 min" pegado a "$ 1.000", las dos tarjetas del cierre encimadas, toque sobre los números, "14:31." 0,36 s.
- Pasada 2 (cada 0,5 s desde 0,25, un cuadro por lado de cada corte): **la cara de Lorena atravesaba la puerta cerrada del gabinete**, burbuja sobre el reloj, María Noel flotaba en el amague.
- Mp4 (3,75 cuadros por segundo y 6 por corte): la mano cruzaba la cara al ir a la toalla, "igual" antes del cambio, pared vacía. Render nuevo, mirado a 2 por segundo y cuadro por cuadro en esos tramos.

## Dudoso
- Nadie escuchó las voces.
- P5: los celulares se ven chicos; el de María Noel es casi solo la punta entre las dos cabezas. Se entiende por la mano y la burbuja.
- P4b / Q4b: de Carolina se ve solo un pedazo de cabeza y de brazo.
- Q3: Lorena de casi perfil; la mano que señala queda cerca del borde derecho.
- La mano "en la toalla" (Q1r, Q5f) queda al costado, apenas apoyada.
- Q1d: cuatro estados en 3,35 s; la opción "Completa" está 1 s en pantalla. La tablet, 1,6 s.
- P1: el título roza el pelo de Lorena; la camilla se ve, pero chica.
- P4s ocupa casi todo el ancho; las puntas de la melena rozan el borde.
- En P2s y P4b el chip pisa el cartel o una lámina (sin tapar texto).
- No publicarlo pegado a estetica-que-maria (mismo banco y tres de sus personajes).
