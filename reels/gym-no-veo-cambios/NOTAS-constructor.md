# gym-no-veo-cambios · notas del constructor (30-12) · wip en reel/gym-no-veo-cambios

Todo sale de `node gen.mjs` (assets/tiempos3d.js, compositions/, index.html, assets/audio/mezcla.wav). El 3D se edita en `partes/src/0*.js` y se arma con `./mk.sh` (nunca tocar assets/tres.js):
02 la sala y las mancuernas que saltan (`SALTAN`) · 04 LA BARRA (`KG`, `crearBarra`, `YA` = eje en los apoyos, `YH` = colgando), la mano que agarra (`crearGarra`), el marco (`MAR`), personajes · 05 pantallas, insertos y la mano que toca ·
06 `barra(t, pa)` (cuál, dónde y quién la tiene), `agarrar` (las manos van a la barra) y las poses · 07 burbujas (`GL`), cámaras (`CAM_E` el espejo, `CAM_40` la pausa, `CAM_D` Q5) · 08 render (dónde va cada burbuja; la cámara va con suavizado entre claves, sin catmull).

## Comandos (desde reels/gym-no-veo-cambios)
```
bash partes/reintentar.sh ; bash partes/medir-tomas.sh   # ya hechos, NO repetir (partes/rec/medidas.tsv)
bash partes/procesar.sh       # assets/voice/ desde las tomas elegidas (sin STT)
./mk.sh ; node gen.mjs        # SINAUDIO=1 sin mezcla · MEDIR=1 stems · LIMPIO=1 portada
python3 medir.py ; python3 medir-sfx.py assets/audio/mezcla.wav assets/audio/stem-voz.wav ; python3 lineas.py ; python3 partes/pausas.py
./pk.sh nombre p1+0.4 q3+1    # solo 3D · ./snap.sh "$(python3 cortes.py)" ct ; ./pasada-snap.sh p1 0.5 0
bash partes/portada.sh
FPS=15 bash paso10.sh ; FPS=15 python3 cortes-mp4.py ; bash wip.sh "<paso>"     # a 30: bash paso10.sh
```
No correr mk.sh ni gen.mjs durante un render.

## Voces (por STT, tono y silencios; NADIE las escuchó). STT: 87 s de 300, 50 tomas, una vez cada una
Toma, tempo y recortes en `partes/procesar.sh`. n1 y m7 vuelven en Q4: el mismo archivo. Cartel: el de taller-garantia.
Se pidieron dos tomas más (c, d) de la 06, 09 y 16: las primeras salían muy rápidas y el STT no las reconocía. La 05-b y la 06-d se eligieron juntas (1,18 y 1,14 s; las dos suben, bajan y terminan arriba).
**A oír:** m9 "Con menos." (el STT oyó solo "menos") · m16 "¿Y esa?" (0,5 s) · m6 a 1,05 · n17 "Cuarenta." (la a: sube y cae, más asombro; la b es más bajita) · n13 a 1,12 · n18 a 1,13 · m22 (oye "Comenta", como siempre).

## Duración: 52,0 s
Parte 1 0-22,19 · cartel 22,19-24,21 · parte 2 24,21-49,35 · cierre 2,65. **Parte 2 + cierre 27,8 s = 53 %.**

| beat | s | qué |
|---|---|---|
| P1 | 0 | n1 0,10 · "No veo cambios" 2,10 · m2 3,03 · n3 4,16 · m4 4,98 |
| P2 | 5,84 | pausa 0,5 · n5 6,24 · pausa 0,34 · m6 7,76 |
| P3 | 9,06 | m7 9,14 · n8 10,48 · pausa 0,6 sin música · m9 12,25 |
| P3f | 13,12 | n10 13,56 |
| P4 | 14,89 | ¡PUM! 15,25 · n11 15,51 · se va 16,73 |
| P4r / P4t | 17,09 / 18,81 | rótulo 17,09-19,39 (2,3 s) · una mano 18,91 · dos 19,49 · cae 20,05 · mira 20,25 · m12 20,71 |
| Q1 / Q1i | 24,21 / 27,25 | n13 24,35 · m14 26,10 · toque 28,10 · anotado 28,22 |
| Q2 | 29,05 / 29,61 / 30,15 | 25, 30, 35 |
| Q3 | 30,71 | filas 30,96 y 31,66 |
| Q4 | 32,93 | n1 33,03 · m7 35,96 · n15 37,30 · m16 38,17 · baja la vista 38,79 · pausa 0,8 sin música · n17 39,47 |
| Q4i | 40,79 | columnas 40,69-41,6 · 29 veces 41,89 |
| Q5 | 43,15 | n18 43,23 · m19 44,93 · n20 45,87 · pausa 0,7 sin música · m21 47,21 |
| C | 49,35 | PROGRESO 49,75 · línea final 50,25 (1,75 s) |

## Qué cambió del plan
- **Mauro más atrás** (z -0,85): a la distancia del plan las dos cabezas se tocaban. **Remera de Nacho** azul más claro, para separarlo de Mauro.
- **`CAM_EP`** se acerca apenas: con 12 % se cortaban los "40".
- **Q4, la pausa:** la cámara va a la cara de Nacho, Mauro atrás y el "40" derecho entero; el izquierdo sale de cuadro.
- **Q5:** los dos de cerca, con la misma profundidad; de la barra se ve solo el lomo, abajo (medio "40" cortado quedaba mal).
- **El rótulo de plata** se superpone con el arranque de P4t (primer recorte del plan) y tiene tres renglones: "por año" abajo.
- **Sin la tablet bajo el brazo** en Q4 (se cruzaba con el cilindro).
- **Cierre:** Mauro tiene la barra a la altura del pecho, no colgando: así se ve entera arriba de la tarjeta.
- **Zapatos de Mauro** navy: los blancos asomaban atrás de los apoyos.
- **Portada:** "Cuatro meses." en vez de "Cuatro meses viniendo.": en un renglón, y el "40" queda entero.

## Mezcla
-14,0 LUFS, pico -3,2 dBTP, lineal. Voz-resto mínimo 15,4 LU (13,5 con máximos del tramo; mediana 23,2); sin voz, máximo -31,2. Medido con las mismas voces y efectos; después solo se adelantaron 0,2 s los tics de las columnas.

## Pasadas propias
- Armado: marco grueso que tapaba a Mauro, "40" cortados en los acercamientos, "20 kg" y la línea final fuera de su caja, el dedo tapando "Anotar", cabezas encimadas en Q1.
- Pasada 1 (snapshots cada 0,5 s y un cuadro antes y después de cada corte): GIMNASIOS y chips sobre las burbujas, la cámara de Q4 se iba para atrás antes del push-in, cabezas cortadas en Q5, el cuadro exacto de un corte sin escena.
- Pasada 2 (mp4 de 15 fps, 8 cuadros en cada corte y cambio): boca de Nacho asomando de perfil en P2, codo de Mauro atrás del "40", zapato blanco pegado al apoyo, primer cuadro del gráfico vacío, rótulos que entraban tarde. Render nuevo, mirado cada 0,5 s y en los cortes de 19,2 a 22,5 y de 37,1 a 42,1.
- `check`: 0 errores.

## Render de revisión
15 fps, 780 cuadros, 52,0 s, posterior al último cambio (3 min 11 s el primero). El que se entrega va a 30: `bash paso10.sh`.

## Dudoso
- Casi todo el reel es el mismo encuadre (es la idea del espejo); la mitad de abajo es mucho piso liso.
- En P1, cuando Nacho gira hacia la derecha (~2,0 s) su oreja roza la cabeza de Mauro.
- "5 semanas con la misma carga" mide ~58 px: lo más chico de la tablet.
- El marco se lee como espejo por el brillo del primer medio segundo; si no, parece un borde.
- En el cierre, el celular de Nacho asoma apenas por arriba del cilindro.
- Al soltar la barra (20,27-20,40) las manos de Mauro pasan por debajo del eje.
- Portada: la punta del sello toca el pelo de Nacho.
