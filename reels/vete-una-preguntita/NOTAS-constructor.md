# vete-una-preguntita · notas del constructor (31-12) · wip en reel/vete-una-preguntita

Set, vaca y pantallas nuevos. Base real: infraestructura de `vete-cuanto-pesa` (gen.mjs, tarjetas, Coco, `apoyarMano`), scripts de `dist-la-factura`, idea del set de `vete-cohetes` (redibujado entero en vez de copiado).
El 3D se edita en `partes/src/t-*.js` y `assets/vaca.js`; `./mk.sh` arma `assets/tres.js` (no tocarlo). Los tiempos (T) están en `gen.mjs`.

## Comandos (desde reels/vete-una-preguntita)
```
bash partes/reintentar.sh ; bash partes/medir-tomas.sh   # ya hechos, NO repetir (partes/rec/medidas.tsv)
bash partes/procesar.sh       # assets/voice/ desde las tomas elegidas (sin STT)
./mk.sh ; node gen.mjs        # SINAUDIO=1 sin mezcla · MEDIR=1 stems · LIMPIO=1 portada
python3 medir.py ; python3 medir-sfx.py assets/audio/mezcla.wav assets/audio/stem-voz.wav ; python3 lineas.py   # piden MEDIR=1
./pk.sh nombre p1+0.4 q3+1    # solo 3D · ./snap.sh "$(python3 cortes.py)" ct · ./pasada-snap.sh s 0.5 0
bash partes/portada.sh        # fondo limpio + portada (pide el mp4 final)
FPS=15 bash paso10.sh ; FPS=15 python3 cortes-mp4.py ; bash wip.sh "<paso>"     # a 30: bash paso10.sh
```
No correr mk.sh ni gen.mjs durante un render.

## Voces (46 tomas, cada una medida una vez; STT 81 s de 300). NADIE las escuchó: elegidas por STT, tono y onda
Toma, tempo y pausas recortadas en `partes/procesar.sh`. g1, i2 y w4 suenan dos veces.
**Dudosas:** w8 "Es de mi cuñado." (08-b: oyó "qué de mi cuñado"; las otras no oyen el "Es" o dicen "cuñada") · b11 "Para eso hay turno." (11-b: oyó "para eso y turno") · g3 "Por ahora." (03-d; a y b se oyeron "Bora Bora" y se descartaron) · i14 "Traelo" (14-d, pedida como "Traélo"; el STT escribe "tráelo" en las cuatro: que alguien confirme el acento) · i19 "Comentá" (oye "Comenta", como siempre) · gr12 "¿Ya?" (0,57 s).

## Duración: 52,47 s
Parte 1 0-21,94 · cartel 21,94-24,95 · parte 2 24,95-49,59 · cierre 2,88. **Parte 2 + cierre 27,5 s = 52 %.**

| beat | s | qué |
|---|---|---|
| P1 | 0 | g1 0,10 · Inés asoma 1,73 · i2 2,01 · pausa 0,40 · g3 2,91 · la hora corre 3,57 |
| P2 | 4,17 | w4 4,31 · mira para arriba 5,94 · i5 6,36 · w6 7,43 |
| P3 | 8,45 | mensajes 8,55 / 9,07 / 9,59 |
| P4 / P4i / P4w | 10,43 / 14,49 / 16,98 | w4 10,59 · entra la vaca y se corta la música 12,28 · MUUU 13,54 · i7 14,89 · w8 17,44 |
| P5 | 18,54 | gr9 18,68 · plata 19,66 / 19,96 / 20,30 (rótulo 2,28 s) |
| Q1 / Q1g | 24,95 / 28,33 | g1 25,17 · b11 26,98 · gr12 28,79 |
| Q2 | 29,54 | toque 31,96 · reservada 32,10 |
| Q3 / Q3t / Q3b | 33,26 / 36,56 / 38,06 | i2 33,66 · g13 34,48 · i14 38,20 · turno presencial 39,50 |
| Q4 | 40,75 | cobrado 40,91 · la vaca 41,47 |
| Q5 / Q5b | 42,79 / 47,66 | gr15 42,99 · w16 45,05 · i17 45,88 · TOC 46,84 · pausa 0,82 sin música · b18 48,08 · mu 48,97 |
| C | 49,59 | i19 49,67 · línea final 50,62 (1,85 s) |

## Qué cambió del plan
- **La vaca (riesgo 1) salió:** se reconoce también achicada. Cabeza 1,3 veces la proporción real; entra con las orejas para atrás y las abre adentro.
- **La puerta mide 1,24 × 2,24 m** (no 0,88): con esa medida la cabeza no entraba. Está a la derecha, para que Graciela (contra la pared derecha) quede cerca.
- **`CAM_M` más alta** (2,42 m) para ver a Graciela y a Walter por encima de los perros. El mostrador bajó a 0,92 m.
- **"VETERINARIAS" y el chip de la hora van abajo** (y 1400-1640), sobre el mostrador: arriba chocaban con las burbujas y tapaban a Graciela.
- Gerardo baja un poco a Coco cuando Inés asoma y cuando contesta Bruno: si no, no se les ve la cara.
- **P4:** Graciela queda fuera de cuadro. **Q5:** está al lado de la vaca con Mora a upa, sin pagarle a Bruno (no entraba); Bruno aparece recién en su plano.
- Tarjeta "¡TOC!" (0,6 s) y burbujas "¡MUUU!", para que se entienda sin sonido.
- Q2: "Reservada y pagada" con un tilde grande arriba (sin el ✓ repetido en el texto). En P5 el hocico no gira del todo hacia ella: de costado se leía como una mancha.
- El mugido: el mp3 de escucha de Freesound (el original pide cuenta), 1,2 y 0,6 s del mismo mugido real.

## Mezcla
Voz-resto mínimo 12,6 LU (5,2 con máximos del tramo; mediana 23,9). Voces entre -10,8 y -12,8 LUFS ("Que pase." -15,6, de lejos). Los efectos, hasta -31, **con dos excepciones a propósito, en silencio y sin música: el mugido (-18, es la línea de un personaje) y el TOC (-27)**. La música se corta al entrar la vaca y en el TOC.

## Pasadas propias
- Armado: brazos de Gerardo a través del mostrador, burbujas sobre caras, celular tapado, dedo fuera del botón, Mora sin mano, costuras en la pared.
- Pasada 1 (cada 0,5 s con HTML y un cuadro por lado de cada corte): Inés no se veía al asomar, el cartel tocaba el borde, "¡MUUU!" tapaba la boca, y la malla de la vaca estaba dada vuelta (un agujero en la frente, mirada enojada): corregida.
- Pasada 2 (mp4 de 15 fps, 8 cuadros por corte y cambio): la oreja de la vaca atravesaba a Bruno, el celular de Walter aparecía de golpe, la vaca se deslizaba sin mover las patas, el círculo se abría sobre el texto del cartel.

## Dudoso
- Nadie escuchó las voces ni el mugido.
- Q1 tiene cinco figuras: a Graciela la tapa a medias Bruno y el celular se lee chico (la pantalla grande viene en Q2).
- En P2 a Walter se le ve media cabeza detrás de Simón.
- En P5 de la vaca solo se ve el hocico.
- `CAM_V` tiene el mostrador liso en la esquina de abajo a la izquierda.
- No publicarlo pegado a dist-la-factura.

**Mp4 de REVISIÓN:** 15 fps, 787 cuadros, 52,47 s, -14,0 LUFS, pico -4,5 dBTP, normalización lineal, posterior al último cambio; mirado cada 0,5 s y el tramo 46,6-49,0 a 10 por segundo. `check` 0 errores. Un "ding" (41,0 s) queda en -30,3, 0,7 arriba del techo. Falta el de 30 fps: `bash paso10.sh`.

# Corrección r1 (31-12; arte, sonido, guion y decisiones del coordinador). Manda sobre lo de arriba (tiempos, encuadres, mezcla, dudoso)
**52,73 s** · parte 1 0-21,74 · cartel 21,74-24,85 · parte 2 24,85-49,81 · cierre 2,92 · parte 2 + cierre 27,9 s = **53 %**. Beats en `T` (assets/tiempos3d.js) y en guion.txt.
- **TOC:** la vaca arranca en la vereda (`VQ0`), camina 0,8 s y los cuernos llegan al dintel (`VQ1`); el marco es un grupo aparte (`MARCO`) que salta y se ladea con la campanita. El cartel "¡TOC!" subió para que el dintel se vea. Sonido: `k-book_place_1` (Kenney, CC0) sobre la madera.
- **Celular de Walter:** no existe hasta 45,05; acostado, solo "10:00 ✓", con mano y puño navy.
- **P2:** Walter asomado atrás de Simón, con ojos y boca a la vista. Simón, escala 1,4, sin las cejas crema ni la franja salida.
- **Q1:** Bruno entra desde la izquierda justo antes de hablar, con la cara limpia y el celular al lado. La seña de Inés se sacó: gira la cabeza hacia Graciela. Chip "10:00." en "¿Ya?".
- **Q3:** chip con camarita "Videollamada · 18:10"; reserva "Consulta corta por videollamada"; la línea final también. Manos de Gerardo abiertas sobre el pecho de Coco.
- **Vaca:** sin parpadeos (era lo que se veía como dos bolas) y con los ojos abiertos al mugir. **P5:** cámara hacia la puerta: entran ojo, cuerno, caravana y mancha.
- **Mora:** más cerca de la mano, que va abajo con los dedos hacia arriba, en todos los planos.
- **Voces:** "Para eso hay turno." nueva (11-bruno-f, texto "Para eso, hay turno.": oyó "para eso hay turno"), sin los dos silencios y a 1,27. "¿Ya?" cortada a 0,36 s. Los dos mugidos arrancan 0,2 s más adentro del archivo.
- **Tiempos:** "Las de Coco" 1,9 s (ámbar 1,12 s); Q4 2,3 s, con la fila de Walter desde el principio; "Hoy, 18:10" se marca a 30,41; cartel +0,1 s. Recortado: aire al final de P1, P3, Q1, "Reservada y pagada", Q3 y Q4. Pausas de remate intactas.
- **Portada:** `escala_grande` 1.08, dos renglones, sin tapar la cara de la vaca. **descripcion.txt**, **guion.txt** y **fuentes.md** al día.
- **Estetoscopio** cerrado en V; círculos del cartel que tocaban "más tarde…", afuera.
- **No hecho:** franja de piso y mostrador liso abajo en `CAM_V` (solo más push-in); la cabeza de Inés sigue tapando un poco a la vaca en el cierre; puntitos en las rodillas de Inés.
- **Medidas r1:** -14,0 LUFS, pico -2,7 dBTP, lineal. Voz-resto: mediana 23,6; el mínimo (-6,9 en 49,5 s) es la ventana de 400 ms que junta la cola del segundo mugido (termina 49,63) con el arranque de "Comentá" (49,93): no se pisan. TOC -21,5 LUFS (-27,7 en 300-2000 Hz); mugido -18,2; "Cobrado" -30,8 (0,2 sobre el techo). STT 89 s de 300 (48 tomas, una vez cada una). `check` 0 errores.
- **Mp4 de REVISIÓN r1:** 15 fps, 792 cuadros, 52,8 s con el último cuadro, posterior al último cambio. Dos pasadas sobre mp4 de 15 fps (cada 0,5 s y 8 cuadros por corte y cambio): la primera encontró los anteojos de Graciela despegados al mirar a la vaca (P5) y la cola de la burbuja de Gerardo cayendo sobre Bruno (Q1); corregido y render nuevo, la segunda no encontró nada nuevo.
- **Ojo:** lanzar `paso10.sh` con la herramienta de segundo plano; con `&` dentro de otra shell el render se cancela al cerrarse ella y `paso10.sh` deja el mp4 viejo.

# Retoque r2 (31-12; render FINAL a 30 fps). Manda sobre lo de arriba
**52,70 s** · parte 1 0-21,74 · cartel hasta 24,85 · parte 2 hasta 49,80 · cierre 2,90 · parte 2 + cierre 27,85 s = 53 %.
- **M1, canto de la puerta:** los huecos de la pared (puerta y ventana) ahora son 4 cm más grandes que el marco por dentro: ya no hay dos caras en el mismo plano. Mirado en 3D en cuadros consecutivos (10,3-11,9 · 16,8-18,3 · 42,9-44,4 · 44,9-45,4 · 47,0-47,9; de a dos, 47,9-49,7) y en el mp4 en los cortes: sin rayitas.
- **M2:** "Walter, es una vaca." y "Tiene turno." van en la pared de arriba, con la cola larga (`largo` en `hablar`).
- **M3:** encuadre de Gerardo más cerrado: las manos quedan fuera de cuadro.
- **B1:** el celular de Walter crece con la mano en 5 cuadros. **B2:** la burbuja de Gerardo se va antes de que entre Bruno. **B3:** celular de Bruno separado de Graciela. **B4:** Simón sin la punta crema (Walter sigue con parte de la boca tapada hasta 5,8). **B5:** sin botones. **B6:** Graciela mira a la vaca casi solo con los ojos: anteojos en su lugar. **B7:** Bruno entero. **B8:** rodillas sin puntitos.
- **No hecho:** B9 (tercio de abajo liso en `CAM_V`).
- **Sonido:** sin el ding de 40,31; "Para eso hay turno." con el recorte 0.76:1.43:0.13 (los 0,1 s salieron del aire antes de "¿Ya?"). guion.txt con los tiempos reales y "10:00 ✓".
- **Mp4 final:** h264 1080x1920 + aac, 30 fps, 1581 cuadros, -14,0 LUFS, pico -2,6 dBTP, lineal; audio alineado con la mezcla (0 ms). Imagen contra tiempo programado: mensaje 1 +23 ms, mensaje 2 +3, "Reservada" +23, "Cobrado" +13, TOC +17, mugido +27 (menos de un cuadro). Voz-resto: mediana 23,6 LU; el único tramo por debajo de 6 es el de 49,5 s, ya explicado (el mugido termina antes de la voz). `check` 0 errores. Render: 7 min 57 s. Mirado cada 0,5 s y 8 cuadros por corte y cambio.
- **Nadie escuchó el audio.** A oír: "Es de mi cuñado.", "Traelo", "Comentá", "Para eso hay turno.".
- **Portada:** rehecha con la misma cámara y textos, por el canto de la puerta.
