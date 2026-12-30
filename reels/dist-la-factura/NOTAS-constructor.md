# dist-la-factura · notas del constructor (30-12) · wip en reel/dist-la-factura

Todo sale de `node gen.mjs` (assets/tiempos3d.js, compositions/, index.html, assets/audio/mezcla.wav). El 3D se edita en `partes/src/0*.js` y se arma con `./mk.sh` (nunca tocar assets/tres.js):
01 luces (dep, cal) · 02 lugares: el depósito (x = 0) y la vereda del súper (x = 100) · 03 tarjetas · 04 **las hojas** (`HOJ`), **la lona** (`LW`, `LH`, `LZ`, `LONA_T`, `ponerLona`), la soga, la yerba, `PINZA`, celulares, tablet · 05 pantallas (`dibujarPortal`, `dibujarVisto`, `dibujarPago`) · 06 poses · 07 burbujas, cámaras, PLANOS · 08 render.
`CAM_L` es el encuadre madre de la lona (P3 y Q4). La lona se desenrolla por función del tiempo, con el rollo en la punta; el texto queda fijo. Base: dist-es-urgente.

## Comandos (desde reels/dist-la-factura)
```
bash partes/reintentar.sh ; bash partes/medir-tomas.sh   # ya hechos, NO repetir (partes/rec/medidas.tsv)
bash partes/procesar.sh       # assets/voice/ desde las tomas elegidas (sin STT); h1m, h6m, r19m = apagadas por la lona
./mk.sh ; node gen.mjs        # SINAUDIO=1 sin mezcla · MEDIR=1 stems · LIMPIO=1 portada
python3 medir.py ; python3 medir-sfx.py assets/audio/mezcla.wav assets/audio/stem-voz.wav ; python3 lineas.py   # piden MEDIR=1
./pk.sh nombre p1+0.4 q3+1    # solo 3D · ./snap.sh "$(python3 cortes.py)" ct ; ./pasada-snap.sh p1 0.5 0
bash partes/portada.sh        # fondo limpio + portada (pide el mp4 final)
FPS=15 bash paso10.sh ; FPS=15 python3 cortes-mp4.py ; bash wip.sh "<paso>"     # a 30: bash paso10.sh
```
No correr mk.sh ni gen.mjs durante un render.

## Voces (elegidas por STT, tono y silencios; NADIE las escuchó). STT: 83 s de 300, 40 tomas, una vez cada una
**Dudosas:** r9 "Más chica." (oyó "machika" y "makica") · h3 "Es que…" (oyó "de qué" en las dos) · h15 (la usada, b: oyó "quedó linda"; la a, "Es que quiero linda") · r14 y r17 (no oyó "La" ni "Es") · r20 (oye "Comenta", como siempre; el tono sube en "-tá") · r20 a 1,14 y h3 a 1,12.

## Duración: 52,0 s
Parte 1 0-21,47 · cartel 21,47-23,66 · parte 2 23,66-48,93 · cierre 3,07. **Parte 2 + cierre 28,34 s = 55 %.**

| beat | s | qué |
|---|---|---|
| P1 / P1b | 0 / 1,88 | h1 0,06 · r2 2,02 · h3 3,11 · pausa 0,44 · r4 5,77 ("Más" 6,69) |
| P2 / P3 | 7,89 / 8,89 | cae 7,97-8,47 · h1 apagada 9,44 · r5 11,34 · golpecitos 11,99 · h6 12,25 ("Se nubló" 13,43) |
| P4 / P4b | 14,43 / 17,13 | sale · levanta la cabeza 15,41, música afuera · h7 16,11 · h8 17,47 |
| P5 | 18,89 | plata 2,58 s · Nico 19,79 · n10 20,19 · stinger 21,21 |
| Q1 / Q1c | 23,66 / 28,13 | h1 23,76 · r9 25,64 · notificación 27,85 · toca 29,25 · h12 29,67 · PDF 31,43 |
| Q2 / Q2t / Q2h | 32,29 / 34,48 / 36,46 | h13 32,43 · r14 34,66 · "3 veces" 1,98 s · pausa 0,55 · h15 37,01 |
| Q3 / Q3c | 38,30 / 41,64 | h16 38,42 · mate 0,5 · r17 40,21 · Pagar 42,36 · saldo 42,98 |
| Q4 | 43,71 | r18 43,99 · pausa 0,72 sin música · tira 46,46 · cayó 46,88 · se lee 0,94 s · r19 47,82 |
| C | 48,93 | r20 48,95 · FACTURA 49,57 · línea final 50,17 (1,85 s) |

## Qué cambió del plan
- **Los dos encuadres de riesgo anduvieron.** Las hojas miden 0,40 / 0,64 / 0,96 m (más grandes que en el plan).
- **La lona mide 3,0 × 3,95 m y termina a 0,8 m del piso:** abajo se ven las piernas de Héctor (y las de Rubén en Q4). Es lo que muestra que está atrás.
- **Los lados:** Nico (y Héctor en Q4) a la izquierda con la soga; Rubén a la derecha, para que Héctor salga a su lado, los dos con el celular al oído.
- **Q4** arranca un 10 % más cerca que P3 y abre al caer la lona: Rubén en la puerta quedaba chico.
- **Q2 y Q3:** el celular de Rubén, en altavoz sobre una pila de cajas (mate en una mano, tablet en la otra).
- **Q1:** el cartelito "ABIERTO" en la puerta limpia. **Cierre:** detrás de Rubén se ve el papel, no el texto de la lona. La línea final va en dos renglones.
- Héctor: campera celeste y chaleco al tono (el crema se perdía contra las facturas; el mostaza asomaba en los hombros).
- **Portada:** misma escena, con una lona de dos renglones y los personajes subidos 1 m (solo con LIMPIO=1), para que se vean las caras arriba del título.

## Mezcla
Voz-resto mínimo 6,1 LU (un ataque de voz a 9,0 s, sobre la cola de la lona; mediana 22,8); sin voz, máximo -30,9 (la caída de la lona a 8,0 s: 0,1 por encima del techo). La música se corta al levantar Héctor la cabeza (P4) y en la pausa de Q4. `check`: 0 errores.
Mp4 de REVISIÓN: 15 fps, 780 cuadros, 52,0 s, -13,9 LUFS, pico -3,0 dBTP, loudnorm lineal, posterior al último cambio. El que se entrega va a 30: `bash paso10.sh`.

## Pasadas propias
- Armado: celular de Héctor fuera de cuadro, burbujas sobre caras y sobre "$ 144.000", Nico cortado en P5, colas rotas, "Reenvíos" tapado por la burbuja, yerba tapada por la tarjeta y sin mano.
- Pasada 1 (cada 0,5 s con HTML y un cuadro por lado de cada corte): Nico y Rubén aparecían de golpe en P3 (ahora entran), la línea final se salía de la caja, Héctor cortado en P4b, chip sobre el rollo y sobre las piernas, canastos blancos cortados, chaleco asomando.
- Pasada 2 (mp4 de 15 fps, 8 cuadros por corte y cambio): la pinza de Nico parecía un brazo cruzado (ahora al lado de la cara), la portada tenía las caras tapadas. Render nuevo, mirado cada 0,5 s.

## Dudoso
- Nadie escuchó las voces. Las tres apagadas no se midieron con STT.
- Rubén en la puerta (Q4) tiene la cabeza de unos 150 px.
- En P3 la burbuja "Se nubló." queda a pocos px de las dos cabezas.
- El celular de Héctor se ve casi de canto en P4b.
- P1b mantiene la misma partida 6 s, con tres burbujas.
- No publicarlo pegado a dist-es-urgente (misma vereda, mismo Héctor).

# Corrección r1 (30-12; arte, sonido, guion y decisiones del coordinador). Manda sobre lo de arriba (tiempos, mezcla, dudoso)
**52,57 s** · parte 1 0-21,77 · cartel 21,77-24,21 · parte 2 24,21-49,58 · cierre 2,99 · parte 2 + cierre 28,4 s = **54 %**. Beats en `T` (assets/tiempos3d.js) y en guion.txt.
- **Mano de Nico (A1):** frena antes (x +0,06): hombro, brazo y mano continuos, delante de Rubén. En P5 la lona va sin texto (`LONA_T.b`): "$ 144.000" asomaba cortado.
- **Campera de Héctor (M1), rehecha en 06-poses.js:** una sola pieza del ruedo al cuello, siempre por afuera de la camisa; sin chaleco. Vale para todos los planos. Sin los puntos de las patillas.
- **P3:** Héctor con el celular al oído también atrás de la lona (abajo, una sola mano). **P4b** entra en tres cuartos y sin parpadeo.
- **Raya del cierre (M4):** era el canto de una hoja de la puerta que se colaba por la lona. En C y P5 las hojas bajan (`scale.y`), más un papel liso atrás (`FONDO_C`). Mirado cuadro por cuadro en el mp4: no está.
- **Portal:** chip "Otro pedido. Lunes, 9:00."; sin notificación; "Ya estaba acá: aparece sola" desde el primer cuadro; "Vence en 18 días"; el encabezado cambia de golpe; las burbujas, adentro de la pantalla. "Pagada hoy"; el saldo baja contando a $ 84.000 y queda quieto 0,83 s.
- **Portada:** Rubén con la boca cerrada y cara cansada; el sello, por debajo de y 285. Nota de "Quinta vez" en fuentes.md.
- **Sonido:** recorte de h3 en el cierre de "ct" (vuelve "factura"); cartel con `CON` y `MAS` de esta toma y 0,25 s más; r19m y h6m con el pasabajos más alto; r14 con -3,5 dB arriba de 5 kHz; Nico asoma 0,3 s más tarde; +0,3 s antes del toque; pasos en P3; lona más baja. La música de 27,6-28,1 no se tocó: ya no hay notificación.
- **Aire recortado:** fin de P3, P5, Q2 y Q3, y después de "PDF bajado". Las pausas de remate no se tocaron.
- **Medidas:** voz-resto mínimo 15,1 LU (mediana 22,8; 7,6 con máximos del tramo); sin voz, máximo -31,1; "Se nubló." final -11,8 (era -9,8). STT sin uso nuevo (83 s). `check` 0 errores.
- **Mp4 de REVISIÓN:** 15 fps, 789 cuadros, -13,9 LUFS, pico -3,0 dBTP, posterior al último cambio.
- **Dudoso:** nadie escuchó las voces · Rubén en la puerta (Q4) sigue chico · en P5 y en el pie de la vereda queda asfalto liso abajo · en Q4 la soga cruza la cara de Héctor.

# Retoque r2 (30-12; mismas voces y mismos tiempos). Manda sobre lo de arriba
- **La soga (A1), por afuera de la cabeza:** `tomarSoga` (08-render.js) lleva la mano `sep` m hacia afuera del cuerpo y la soga baja por esa vertical desde arriba de la cabeza. Nico y Héctor, un poco más adentro (`NICL`, `HECQ`) y `CAM_L` 0,3 m más atrás. Mirado cuadro por cuadro en 3D (Q4 44,4-47,7; P3 9,0-10,4 y 13,1-14,5) y en el mp4 (Q4 y P3 enteros).
- **Portada** rehecha con la soga nueva.
- **Bajas:** la mano sostiene el celular por afuera, sin atravesarlo; en las partidas el de Rubén queda más atrás (`orejaZ`); boina con aire; burbuja de la tablet adentro de la pantalla; "3 veces" más chico, también en la tablet 3D; "PDF bajado" entra cuando la mano ya se va; burbujas de Héctor en P3 más angostas; sin los cajones de fruta (se cortaban en el borde). r19m con el pasabajos a 3500. Créditos de `vibra` y `notification` afuera de fuentes.md.
- **No tocado:** toc1, Rubén chico en la puerta, asfalto de P5.
- **Render FINAL a 30 fps, el que vale** (posterior al último cambio): h264 1080x1920 + aac, 1577 cuadros, 52,57 s, -14,0 LUFS, pico -3,0 dBTP, normalización lineal. `check` 0 errores. Voz-resto mínimo 15,1 LU; sin voz, máximo -31,1. Mirado cada 0,5 s y 8 cuadros por corte y cambio. Sincronía medida: toques +15 ms; golpe de la lona -15 ms (8,59) y +65 ms (47,53).
- **Dudoso:** nadie escuchó las voces · el celular navy de Héctor se ve poco contra el fondo navy.
