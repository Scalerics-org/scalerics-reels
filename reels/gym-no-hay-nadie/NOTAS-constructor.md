# gym-no-hay-nadie · notas del constructor (02-01) · wip en reel/gym-no-hay-nadie

Todo sale de `node gen.mjs` (assets/tiempos3d.js, compositions/, index.html, assets/audio/mezcla.wav). El 3D se edita en `partes/src/0*.js` y se arma con `./mk.sh` (nunca tocar assets/tres.js):
01 utilidades, luces · 02 la sala y **LA MÁQUINA** (`MAQ`, `BRAZO` con el rodillo, `PILA`; `ponerMaquina(u)`) · 03 tarjetas · 04 personajes (`ACTORES`; `RELLENO` A-D; `mauroS` = Mauro de short) · 05 celular, tablet y la mano que toca · 06 poses: `COLA`, `MP`, `Q4` (lugares), `POSES.<quién>(t, plano)` (null = no está), `gestoTres` (el gesto de Mauro, una sola función en los tres "A las tres."), `hornear` / `ponerRelleno` · 07 `GL` burbujas, cámaras (`CAM_M` madre, `CAM_P1`, `CAM_D` medio a dos, `CAM_P4D`, `CAM_MZ` push-in, `CAM_C`), `PP` planos · 08 render y dónde va cada burbuja (`globos`).

## Lo riesgoso (probado primero): anduvo
- **La máquina** se lee a 360 px: torre de placas con cable, respaldo y asiento verdes, rodillo verde, alfombra navy con borde verde (agregada: la recorta del piso crema). Las piernas usan `piernasRectas` del módulo: rodilla, rodillo y placas van con el mismo `u`.
- **La cola**: con la cámara a 4,2 m de alto las cabezas suben en el cuadro y no se tapan. Es una J: sale a la derecha de la máquina y vuelve por atrás; Sole y Nacho, los que hablan, quedan arriba y enteros. Cinco personas en P1b; siete con Leandro y dos siluetas más en P3, más Mauro.
- **Render:** los de relleno están horneados (una malla por material) y las mancuernas son instancias. 52,8 s a 15 fps: 3 min 39 s.

## Comandos (desde reels/gym-no-hay-nadie)
```
bash partes/reintentar.sh ; bash partes/medir-tomas.sh   # ya hechos, NO repetir (partes/rec/medidas.tsv)
bash partes/procesar.sh       # assets/voice/ desde las tomas elegidas (sin STT)
./mk.sh ; node gen.mjs        # SINAUDIO=1 sin mezcla · MEDIR=1 stems · LIMPIO=1 portada
python3 medir.py ; python3 medir-sfx.py assets/audio/mezcla.wav assets/audio/stem-voz.wav ; python3 lineas.py   # piden MEDIR=1
./pk.sh nombre p1+0.4 q3+1    # solo 3D · ./ful.sh igual, en grande · ./cxc.sh nombre desde hasta
./snap.sh "$(python3 cortes.py)" ct ; ./pasada-snap.sh p1 0.5 0
bash partes/portada.sh        # fondo limpio + portada
FPS=15 bash paso10.sh ; FPS=15 python3 cortes-mp4.py ; ./hojas-mp4.sh ; bash wip.sh "<paso>"     # a 30: bash paso10.sh
```
No correr mk.sh, gen.mjs ni portada.sh durante un render.

## Voces (elegidas por STT, tono y silencios; NADIE las escuchó). STT: 69 s de 300, 44 tomas, una vez cada una
Dos tomas por línea; de la 03 se pidieron dos más (`lineas-r.tsv`). Toma, tempo y recortes en `partes/procesar.sh`.
- **"La última." (l2)** arranca en 134 Hz y cae a 75: afirma. **"¿La última?" (n3, toma d)** sube a 317 Hz y aguanta arriba; la sílaba final se apaga. Si al oído no suena a pregunta, esta es la primera a regenerar.
- **A oír primero:** n3 · m19 "Es la misma." (oyó "la misma") · m17 · s4 "Yo." (0,39 s) · m6 "A las tres." (0,59 s, va tres veces) · m20 (oyó "Comenta", como siempre) · n5 a 1,1×.

## Duración: 52,8 s (beats en `T`; segundos en guion.txt)
Parte 1 0-21,29 · cartel 21,29-23,72 · parte 2 23,72-49,84 · cierre 2,96. **Parte 2 + cierre 29,1 s = 55 %.**

## Qué cambió del plan
- **Cámara madre** alta (4,2 m), no a la altura del pecho: es lo que deja ver las caras de la cola.
- **Walter entra por la derecha** (a la izquierda está Mauro) y lleva el pelo sin rulos, para no confundirlo con Nacho.
- **P2 y Q1:** los dos de cuerpo entero y uno solo de la cola atrás: con más, quedaban medias caras en los bordes.
- **"¿La última?"** lleva los signos en recuadros verdes.
- **"La última." muda** de P3 va sobre el regazo de Leandro y queda hasta que habla Sole (arriba tapaba la cola).
- **Q4b:** Leandro, Sole, Nacho y Graciela, de izquierda a derecha; "13:58." y "A las 14:00: 6" en un renglón y se van antes de "Es la misma.".
- Las piernas suben ~20 grados (con menos no se veía en el celular).
- Línea final en dos renglones.

## Mezcla
-14,0 LUFS, pico -3,0 dBTP, lineal. Voz-resto mínimo 16,1 LU (12,1 con los máximos del tramo; mediana 26,2); sin voz, máximo -31,0. Música cortada en el giro de cabezas, todo P4, el silencio de la máquina, "Nadie." y desde "¿Y la primera?" hasta el cierre. `check`: 0 errores.

## Pasadas propias
- Armado: torre cortada por el borde, caras tapadas en la cola, cabezas cortadas en el medio a dos, burbujas sobre chips, "$ 16.800" fuera de su caja, colas de burbuja al vacío, Walter igual a Nacho.
- Pasada 1 (mp4 de 15 fps, 8 cuadros en cada corte y cambio): burbuja de Walter asomando detrás del rótulo (17,13), "A las tres." que faltaba en el primer cuadro de P2g, "34 · Lleno" mientras contaba (ahora 40 fijo), "$ 0 por mes" quieto, la cola de "¿Te falta mucho?" sobre la cara de Sole, Leandro y Sole cortados en el push-in.
- Pasada 2 (mp4 nuevo): mirado cada 0,5 s de 0 a 47,5 s y 8 cuadros por corte y cambio de 10,8 a 17,4 y de 42,4 a 48,1. Sin defectos nuevos.

## Render de REVISIÓN
15 fps, 792 cuadros, 52,8 s, 02-01 07:07 UTC, posterior al último cambio. Falta el de 30: `bash paso10.sh`.

## Dudoso
- Nadie escuchó las voces.
- El cuarto de abajo de `CAM_M` es alfombra lisa.
- Al pararse (36,0-36,3) las piernas de Leandro pasan por el rodillo: tres cuadros a 15 fps.
- En P3, al girar, Graciela y B quedan casi de espaldas (miran a Mauro).
- En P2 el de atrás queda con media cara tapada por Mauro.
- $ 1.400 y el tope de 40 son supuestos: que los mire Juan.
