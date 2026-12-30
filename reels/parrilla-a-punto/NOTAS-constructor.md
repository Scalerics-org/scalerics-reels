# parrilla-a-punto · notas del constructor (30-12) · wip en reel/parrilla-a-punto

Todo sale de `node gen.mjs` (assets/tiempos3d.js, compositions/, index.html, assets/audio/mezcla.wav). El 3D se edita en `partes/src/0*.js` y se arma con `./mk.sh` (nunca tocar assets/tres.js):
01 salón (pared crema, boiserie navy, mantel navy con camino crema) · 02 mesa, plato, atril, celular, pinza, manos · **02b EL ENTRECOT** (`EN_N`: los niveles 0 a 5; `pintarCorte`, `pintarCostra`, `crearEntrecot`) · 03 las fotos del punto (`FOTOS`: el mismo objeto, dibujado al cargar con el mismo renderer; no hay PNG) y las pantallas · 04 personajes, globos, cámaras, PLANOS · 05 poses · 06 render (`corte`, `enPlato`, `cubEn`: dónde va cada corte en cada plano).
**Los dos cortes de P1** son la misma malla, la misma textura (nivel 2) y la misma escala: no tocar uno sin el otro.
**`poseMesa`** pone tope al giro y a la bajada de la cabeza de Walter y Susana (si no, el pelo tapa la cara): lo que falta lo hacen los ojos.
Base: parrilla-quien-trabaja; proceso: dist-es-urgente.

## Comandos (desde reels/parrilla-a-punto)
```
bash partes/reintentar.sh ; bash partes/medir-tomas.sh   # ya hechos, NO repetir (partes/rec/medidas.tsv)
bash partes/procesar.sh       # assets/voice/ desde las tomas elegidas (sin STT; arma el coro con partes/coro.py)
./mk.sh ; node gen.mjs        # SINAUDIO=1 sin mezcla · MEDIR=1 stems · LIMPIO=1 portada
python3 medir.py ; python3 medir-sfx.py assets/audio/mezcla.wav assets/audio/stem-voz.wav ; python3 lineas.py ; python3 partes/pausas.py
./pk.sh nombre p1+0.4 q3+1    # solo 3D · ./snap.sh "$(python3 cortes.py)" ct ; ./pasada-snap.sh p1 0.5 0
bash partes/portada.sh        # fondo limpio + portada (pide el mp4 final)
FPS=15 bash paso10.sh ; FPS=15 python3 cortes-mp4.py ; bash wip.sh "<paso>"     # a 30: bash paso10.sh
```
No correr mk.sh ni gen.mjs durante un render.

## Voces (elegidas por STT, tono y silencios; NADIE las escuchó). STT: 105 s de 300, 58 tomas, una vez cada una
Toma, tempo y recortes en `partes/procesar.sh`. La 23 se pidió dos veces más (c, d).
**Dudosas:** s15 "A punto." de Susana (el STT oyó "punto" en las dos tomas; en la onda la "a" está) · f23 (oye "Cómo venir Raúl") · r27 (oye "Comenta", como siempre) · w8 "Ahora está seco." (0,93 s, rápida) · r26 "De irme." (tono plano y sube al final) · coro: alineado en la "f" por cálculo · "más" del cartel (1,42 s) por la onda.

## Duración: 51,9 s
Parte 1 0-21,91 · cartel 21,91-24,33 · parte 2 24,33-49,08 · cierre 2,82. **Parte 2 + cierre 27,57 s = 53 %.**

| beat | s | qué |
|---|---|---|
| P1 | 0 | w1 0,06 · s2 1,06 · pausa 0,56 · f3 2,61 |
| P2 / P2g | 3,85 / 8,90 | f4 3,87 · r5 5,34 · f6 6,59 ("menos" 7,82) · da vuelta el corte 9,06-9,64 · r7 9,68 |
| P3 / P3x / P3c | 11,47 / 13,95 / 15,01 | w8 11,63 · s9 12,64 · cruce 14,11-14,73 · música afuera 15,1 · coro 15,79 |
| P4 / P4p | 16,90 / 19,65 | r11 16,98 · pausa 0,58 · f12 18,70 · plata 19,75 (2,16 s) · stinger 21,40 |
| Q1 / Q1w | 24,33 / 25,01 | fotos quietas 1,2 s · toca 26,21 · barrido 27,25 · toca 28,15 |
| Q2 / Q2i / Q2r | 29,12 / 30,91 / 32,67 | f16 29,20 · pedido con foto 1,76 s · r17 33,01 |
| Q3 / Q3i / Q3b | 34,39 / 35,39 / 36,74 | w18 37,10 · s19 38,15 · se miran los platos 39,35 · w20 39,95 · s21 41,39 · Fabián sonríe 42,7 |
| Q5 / Q5r | 43,20 / 47,25 | f23 43,32 · r24 44,52 · f25 45,91 · pausa 0,68 sin música · r26 47,61 |
| C | 49,08 | r27 49,10 · JUGOSO 49,66 · línea final 50,00 (1,9 s) |

## Qué cambió del plan
- **Afuera por duración, en el orden del plan:** Q4 (el resumen "Cortes: 46 · Volvieron: 1") y la 22 ("Buen provecho.": queda la sonrisa de Fabián). Con las tomas elegidas daba 56,6 s.
- **La mesa es más larga** hacia la cámara: llena la parte de abajo y tapa patas y zapatos.
- En Q3 los celulares quedan sobre la mesa con la foto elegida, también durante la mirada cruzada: se ve cada corte al lado de su foto. Rótulo nuevo del inserto: "Cada uno, su punto" (no dice "igual a la foto": fuentes.md).
- Susana va de verde salvia (era terracota) y Walter de crema: el rojo y el rosado son solo de la carne.
- Insertos P3x y Q3i: en picado, no cenitales, con el corte inclinado; de arriba del todo se vería solo la costra.
- Las fotos del punto se dibujan con el mismo objeto 3D al cargar, no son PNG.
- Cierre con franja navy de lado a lado (defecto M7 de dist-es-urgente).

## Mezcla
Voz-resto mínimo 7,4 LU (mediana 22,3); sin voz, máximo -31,1. La música se corta en las tres pausas ("Está frío.", "De irse.", "De irme."). `check`: 0 errores.
Mp4 de REVISIÓN: 15 fps, 51,95 s, -14,0 LUFS, pico -2,9 dBTP, loudnorm lineal, posterior al último cambio. El que se entrega va a 30: `bash paso10.sh`.

## Pasadas propias
- Armado: platos escondidos detrás del mostrador, caras de Walter y Susana tapadas por el pelo al bajar la cabeza, tenedores delante de la boca, colas del coro como alas, fotos recortadas, corte lejos de la pinza, dos burbujas encimadas.
- Pasada 1 (cada 0,5 s con HTML): plato de Fabián contra su boca y fuera de cuadro, corte crudo cortado por el borde en el cruce, cartera tapada por el rótulo, mano de Raúl asomando en "De irme.", cuerpo asomando entre las tarjetas del cierre.
- Pasada 2 (un cuadro antes y después de cada corte, y el mp4 de 15 fps: 8 cuadros por corte y cambio): los cortes de P1 tocaban el borde al final del push-in, la pinza cruzaba el ojo de Raúl en P2g, el anillo del toque salía antes que el dedo, pupilas sin brillo. Corregido; render y portada posteriores a esos cambios.

## Dudoso
- Nadie escuchó las voces.
- La mirada cruzada va en el plano de los tres (los dos platos a la vista), no en primeros planos: Walter y Susana quedan pegados a los bordes.
- Mientras el dedo toca la foto, la mano tapa el nombre y parte de la burbuja (~0,3 s).
- P2 y P4 tienen el mostrador liso abajo; Q1 dura 0,68 s.
- La media tira de asado del fondo de la parrilla muestra los huesos como puntos claros (igual que en la base).
- `ganchos.md`, `guion.txt` y `fuentes.md` todavía nombran el resumen "Volvieron: 1", que quedó afuera.
