# inmobiliaria-llave · notas del constructor (07-12)

Forma del proyecto: la de `reels/inmobiliaria-busqueda` (gen.mjs, prev.mjs, snap.sh, medir.py, medir-sfx.py, paso10.sh,
personajes.js, partes/*.sh). Todo sale de `node gen.mjs`. La escena 3D entera está en `assets/tres.js`: se armó una vez por
tramos (`partes/tmp/tr/*.js`: utilidades, oficina y furniture de busqueda; llaves, tablero, portal, hall, Carrasco,
utilería, pantallas, poses y renderAt nuevos) y desde ahí se edita DIRECTO (los tramos ya no sirven).

## Comandos (desde reels/inmobiliaria-llave)
```
TOMAS="a b c" bash partes/reintentar.sh   # tomas Gemini (partes/lineas.tsv)
bash partes/medir-tomas.sh <toma>         # recorta y mide "oyó:" (partes/rec/medidas.tsv)
bash partes/procesar.sh                   # assets/voice/ desde las tomas elegidas (+ d1c, r3c, narrador reusado)
python3 partes/env.py <wav> [a b]         # energía cada 20 ms (dónde cortar una toma sin pausa)
node gen.mjs                              # todo; SINAUDIO=1 no rehace la mezcla; MEDIR=1 stems; LIMPIO=1 / VER=portada
python3 medir.py ; python3 medir-sfx.py assets/audio/mezcla.wav assets/audio/stem-voz.wav
flock /tmp/hyperframes.lock node prev.mjs "t1,t2" renders/prev/x     # solo la capa 3D; "t|px,py,pz,mx,my,mz,fov;…" prueba cámaras
./snap.sh "t1,t2,…" nombre                # snapshots con la capa HTML (con el candado)
flock /tmp/hyperframes.lock npx --yes hyperframes@0.8.206 render --workers 2 -o renders/inmobiliaria-llave.mp4
bash paso10.sh                            # → renders/inmobiliaria-llave-final.mp4
```

## Voces (elegidas por STT y duración, NO escuchadas)
a1 01-ana-a · d1 02-diego-a (sin pausa interna; d1c = d1 cortada a 0,93 s en el valle de energía) · r1 03-romina-a ×1,05
("pe, ce": el STT oye "PS" en a y b, "bc" en c) · d2 04-diego-a + filtro de altavoz (STT "Isa") · r2 05-romina-b ("o Paso
Carrasco" OK) · a2 06-ana-c · r3 07-romina-a → **r3c = solo "¿Y ellos?"** (recorte 2 de plan.md) · d3 08-diego-a · r4
09-romina-b · d4 10-diego-a (0,94 s, la más lenta: la elegida para el deadpan) · ra 11-ramon-c (el STT oye "para el 4 yo
tengo copia": la "A" de "cuatro A" se pega, A REVISAR DE OÍDO) · r5 13-romina-a ×1,08 · d5 14-diego-b · d6 15-diego-a ·
s1 16-silvana-c ×1,1 (STT "Comenta ya ves": "llaves" en uruguayo) · narrador reusado de inmobiliaria-busqueda.

## Duración: 45,8 s
Parte 1 0-20,81 · cartel 20,81-23,01 · parte 2 23,01-42,69 · cierre 42,69-45,8 (3,11 s; "Comentá" arranca 0,38 s antes en
J-cut sobre el monitor, el corte y la tarjeta caen en "LLAVES"). Parte 2 + cierre 22,79 s = 49,8 % del total (50 % con el
redondeo de gen.mjs; con el cartel 54,6 %).
Planos (s): P1 0 (cuadro 0 + push-in a Diego) · P2 2,92 (Carrasco) · P2i 3,96 (etiqueta "P. C.") · P2b 5,32 ("¡Esa!" /
"¿Punta Carretas o Paso Carrasco?") · P3 8,43 (10:40) · P4 10,6 (10:55: Diego sentado en el cantero; Romina llega corriendo)
· P4r 12,7 · P4d 14,39 (la pausa y "La puerta.") · P4g 16,12 (los dos rótulos) · P5 17,62 (hall: Ramón abre) · P5b 19,01
(Ramón de frente, el llavero del cinturón) · P5c 20,25 · cartel · Q1 23,01 · Q1i 23,51 (la agenda) · Q1b 26,14 · Q1bi 26,5
(el aviso a Romina) · Q1be 27,6 (la etiqueta nueva) · Q1bf 29,37 ("Entero.") · Q2 30,5 · Q2i 31,24 · Q2s 32,39 · Q2si 32,93 ·
Q3 34,03 (el mismo encuadre del cuadro 0; push-in a la etiqueta en "Acá.") · Q3b 35,65 (abren; Ramón saluda al fondo) · Q4
37,05 · Q4d 38,83 · Q4i 40,89 (panel, RESERVADO, comisión) · Z 42,69.

## Qué cambió respecto del plan
- "¡Llegué!" recortado (queda "¿Y ellos?"); sin el contraplano de Diego después de "¿Punta Carretas o Paso Carrasco?" (P3
  arranca con él bajando el celular). Q2 tiene la devolución y el retiro (más cortos).
- Diego en P4 está sentado en el borde del cantero de la izquierda del portal (en el escalón las piernas quedaban enterradas).
- En la parte 2 Romina lleva solo las dos llaves que sacó (PTC-07 y PCA-03, con QR): el panel dice "Afuera 2" y una es
  PCA-03 Paso Carrasco. El tablero tiene 25 ganchos con plaquita de código; PTC-07 en el gancho de arriba a la derecha.
- La PTC-07 suelta se dibuja ×2 (de dibujito) y el llavero de Romina ×1,7 (que se lea "demasiadas llaves").
- P5b: Diego y Romina se corren de lugar en ese plano (cambio entre cortes) para que no tapen a Ramón.

## Mezcla (MEDIR=1 node gen.mjs)
-14,0 LUFS. voz − resto mínimo +10,8 LU (ventanas pareadas; criterio viejo +8,9). Sin voz: máximo -31,2 LUFS. Música:
pizzicato en la parte 1 (baja al 25 % en "La puerta." y corta seca en el stinger), pizzicato-lleno en la parte 2 (techo -40).
SFX solo de assets/sfx (+ bsb-pip de ferreteria-gremio): calle, pájaro, auto-pasa, llaves (Ramón con vel 0,8 y pasabajos),
puerta-abre, pasos, whooshes, pop, k-tick-1, click-soft, k-tono, ding, vibra, notification, k-metal-click, bsb-pip, cero,
elevador, stinger.
