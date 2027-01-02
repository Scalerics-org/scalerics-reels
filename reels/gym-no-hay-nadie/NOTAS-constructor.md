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
- Pasada 2 (mp4 nuevo): entero, cada 0,5 s y 8 cuadros en cada corte y cambio. Sin defectos nuevos.

## Render de REVISIÓN
15 fps, 792 cuadros, 52,8 s, 02-01 07:07 UTC, posterior al último cambio. Falta el de 30: `bash paso10.sh`.

## Dudoso
- Nadie escuchó las voces.
- El cuarto de abajo de `CAM_M` es alfombra lisa.
- Al pararse (36,0-36,3) las piernas de Leandro pasan por el rodillo: tres cuadros a 15 fps.
- En P3, al girar, Graciela y B quedan casi de espaldas (miran a Mauro).
- En P2 el de atrás queda con media cara tapada por Mauro.
- $ 1.400 y el tope de 40 son supuestos: que los mire Juan.

# Corrección r1 (02-01; arte, sonido, guion y decisiones del coordinador). Manda sobre lo de arriba (tiempos, cámaras, mezcla, dudoso)
**53,0 s** · parte 1 0-21,43 · cartel 21,43-23,86 · parte 2 23,86-50,07 · cierre 2,93 · **parte 2 + cierre 29,1 s = 55 %**. guion.txt reescrito entero.
- **`CAM_M` 18 % más cerca** en las siete repeticiones; push-in en P3 (`CAM_P3Z`) y antes de "Es la misma." (`CAM_MZ`). Torre de placas más baja (1,0 m) y Mauro corrido hacia la máquina: se le ve el torso.
- **Sala:** cartel ESTUDIO MAURO arriba de todo (`CARTEL`, oculto en los planos medios y la portada) y dos cintas al fondo.
- **Plata:** en P3, con la sala llena, tres tarjetas que crecen (`plata1..3`, `T.rot/rotb/rotc`). P4 queda limpio: Walter habla a los 0,6 s.
- **Nacho** entra caminando y Sole se da vuelta 0,1 s antes de "Yo.". **Secreto:** mano abierta al costado de la boca. **Leandro** se para por corte (`Q2c`, cámara propia).
- **Repetición final** (`subida`): 84 % del recorrido, temblor, caída y rebote; `T.clanc`. Gotas que bajan (`gotear`).
- **Q1i/Q1j:** casa (`fondoCasa`), 18:30; la lista de horas está 1,2 s antes del toque. **Tablet:** el 26 entra a 0,4 s del corte; "$ 16.800" fijo.
- **Voces:** n3: dos tomas nuevas (e, f), también caen al final; quedó la d con la cola recortada en 0,66 s y fundido: termina en ~235-270 Hz (antes, 115). m19 = toma d nueva: 131-155 Hz, con "s", el STT oyó "es la misma". m10 con salida suave, m7 y s4 sin restos. STT: 73 s, 48 tomas.
- **Sonido:** aire en tramos solapados, murmullo en Q4b, pasos de Leandro, clanc con dos metales y roce de placas.
- **Medidas:** -14,0 LUFS, pico -2,9 dBTP, lineal; voz-resto mínimo 18,3 LU (14,7 con máximos del tramo; mediana 25,8); sin voz, máximo -30,8 (rótulo de "la última" y clanc). `check` 0 errores.
- **Pasada propia** sobre el mp4: entero cada 0,5 s y 8 cuadros por corte y cambio. Salieron Mauro metiéndose en el respaldo al arrancar hacia Walter (19,87) y su mano cortada al entrar en P4d: corregidos, vuelto a renderizar y mirados de nuevo.
- **Mp4 de REVISIÓN, el que vale:** 15 fps, 795 cuadros, 02-01 07:51 UTC, posterior al último cambio. Falta el de 30.
- **Sin hacer:** "Un mes después." antes de los martes (queda solo en la tablet) · silueta extra en Q1 (B1) · "la misma" en recuadro · "¿A vos también te dijo?" con la otra toma · "tres meses" en el plan (B2).
- **Dudoso:** en el giro de P3 el de celeste queda de perfil contra el borde derecho y la rubia le roza la cara · el pelo de Graciela toca el borde en los push-in · nadie escuchó las voces: primero n3 y m19 · a 30 fps, mirar la repetición (49,0-49,8) y la entrada de Nacho (2,2-2,7).

# Retoque r2 y render FINAL (02-01; mismas voces). Manda sobre lo de arriba
**53,2 s** · parte 1 0-21,47 · cartel 21,47-23,9 · parte 2 23,9-50,21 · cierre 2,96 · parte 2 + cierre 29,2 s = 55 %. Tiempos en guion.txt.
- **"¿Te falta mucho?" de Sole** (Q2b): 0,36 s sola y queda mientras Leandro contesta. · **"Ayer no había nadie.":** 0,4 s de aire antes de la plata; la plata, 1,8 s.
- **Cartel ESTUDIO MAURO:** solo en el cierre, donde no hay chips ni rótulos.
- Chip "Al lunes siguiente, 18:30. / En casa." (50 px) · "¿A qué hora venís?" 76 px · palma de Leandro hacia arriba sobre el asiento y plano corrido · colas de Q4b entre Sole y Nacho · "la misma." en verde · Nacho pregunta sin levantar la mano · cierre sin zapatillas.
- **Render FINAL a 30 fps, el que vale:** h264 1080x1920 + aac 48 kHz, 1595 cuadros, 53,17 s, -14,0 LUFS, pico -3,0 dBTP, lineal, 02-01 08:06 UTC, posterior al último cambio (7 min 17 s). `check` 0 errores. Voz-resto mínimo 10,6 LU en ventanas pareadas (4,6 con los máximos del tramo; mediana 25,7); sin voz, máximo -30,8 ("Y era la última ✓").
- **Mirado en el mp4 de 30:** cada 0,5 s, 8 cuadros por corte y cambio, y cuadro por cuadro 2,13-2,73, 12,6-16,7, 35,0-37,5 y 48,95-50,3. Sin defectos nuevos. La portada no cambió.
- **Queda:** oír las voces (2,4-3,6 y 48,1-48,8 primero) · "La última." de Leandro tapa la coronilla de Mauro en Q2b · un cuadro de Mauro sin tarjeta al empezar el cierre (50,23) · en P3 la rubia roza al de celeste y las cabezas de los bordes tocan el cuadro · $ 1.400 y el tope de 40, que los mire Juan.
