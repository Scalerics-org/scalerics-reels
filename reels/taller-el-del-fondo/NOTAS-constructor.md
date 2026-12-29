# taller-el-del-fondo · notas del constructor (29-12) · wip en reel/taller-el-del-fondo

Todo sale de `node gen.mjs` (assets/tiempos3d.js, compositions/, index.html, assets/audio/mezcla.wav). La escena 3D se edita en `partes/src/0*.js` y se arma con `./mk.sh` (nunca tocar assets/tres.js):
01 luces · 02 auto (techo del color del auto, vidrios oscuros) y el pasillo (`HW_P`, `ZL` = centros de los cinco lugares, `PINTADO`) · 03 tarjetas · 04 los cinco autos (`COL_AUTO`), **`patio(t, plano)`: dónde está cada auto en cada plano**, llaves, lata, ganchos, manos · 05 la tablet a pantalla llena · 06 poses · 07 burbujas, cámaras y PLANOS · 08 render y `globos()`.
**CAM_0** es el encuadre madre (P1, P5, Q1, Q2, Q3, Q5); **CAM_A**, la grúa (P3, P4b, Q1a, Q2a, Q4, Q5a y el final de P1 y P5). Q3m/Q3w repiten el plano de P4 sobre el auto blanco.
Base: taller-hoy-paso + personajes.js y scripts de taller-la-traje-yo.

## Comandos (desde reels/taller-el-del-fondo)
```
bash partes/reintentar.sh ; bash partes/medir-tomas.sh   # ya hechos, NO repetir (partes/rec/medidas.tsv)
bash partes/procesar.sh                                  # assets/voice/ desde las tomas elegidas (sin STT)
./mk.sh ; node gen.mjs        # SINAUDIO=1 sin mezcla · MEDIR=1 stems · LIMPIO=1 portada
python3 medir.py ; python3 medir-sfx.py assets/audio/mezcla.wav assets/audio/stem-voz.wav ; python3 lineas.py ; python3 partes/pausas.py
./pk.sh nombre p1+0.4 q3+1    # solo 3D · ./snap.sh "$(python3 cortes.py)" cortes ; ./pasada-snap.sh p1 0.5 0
bash partes/portada.sh        # fondo limpio + portada (pide el mp4 final). NO durante un render: cambia assets/tiempos3d.js
FPS=15 bash paso10.sh ; python3 cortes-mp4.py 15   # entrega: bash paso10.sh ; python3 cortes-mp4.py
bash wip.sh "<paso>"
```

## Voces (36 tomas, cada una medida una vez; elegidas por STT, tono y onda; nadie las escuchó)
Toma, tempo y pausas recortadas en `partes/procesar.sh`. w1, o2 y w6 son el mismo archivo cuando vuelven; o2c, el "Pronto." de o2.
- **Dudosas:** w1 (01-b; el STT oye "ya está mío", la otra toma dio "Yo también") · w6 (06-b; "Y ese quién es") · w13 (13-b; "cuál muro") · o7 "Mío." (0,5 s) · o18 "Comentá" (el STT oye "Comenta", como siempre; el tono sube en "-tá") · narrador a 1,08.
- T.palabra (FONDO) está puesto por la onda (o18 + 0,55): el STT redondea.

## Duración: 52,03 s · parte 2 + cierre 28,4 s = 55 %
| plano | s | qué |
|---|---|---|
| P1 | 0 | w1 0,10 · o2 0,98 · grúa 1,98-2,78 · etiqueta 2,80 |
| P2 / P2o | 3,82 / 5,62 | la lata / "La que abra." 5,72 |
| P3 / P3b | 6,75 / 8,35 | salen gris y beige / empuja, w5 8,57 |
| P4 / P4o | 10,34 / 11,63 | w6 10,54 / pausa 1,0 sin música, "Mío." 12,53 |
| P4b | 13,31 | plata 13,43-15,76 (2,3) |
| P5 | 15,76 | g8 15,84 · pausa 0,9 · o2 18,53 · grúa 19,53 · etiqueta 20,33 |
| cartel | 20,99 | 2,6 |
| Q1 / Q1t / Q1o / Q1a | 23,61 / 25,18 / 26,58 / 27,66 | azul solo / "Va a tapar a 4" / "Ya lo corro." / marcha atrás |
| Q2 / Q2t / Q2g / Q2a | 28,76 / 30,69 / 33,29 / 34,14 | "Donde dice." / patio (completo 1,85 s, el 1 grande desde 31,99) / gancho / los cinco con su hora |
| Q3 / Q3m / Q3k / Q3w | 35,09 / 36,71 / 38,03 / 39,19 | madre / "¿Cuál muevo?" 37,27 / pausa 0,6, "El tuyo." 38,53 / mira el capó |
| Q4 | 40,04 | salen a 40,14 · 40,76 · 41,38; rótulo 40,64 |
| Q5 / Q5m / Q5a | 42,59 / 46,08 / 48,01 | madre al atardecer, pausa 0,9 / m17 46,38 / la grúa, faros 48,73 |
| C | 49,31 | 2,72; línea final 1,7 |

## Qué cambió del plan
- **m17:** "Siempre te vas último, jefe." y **tablet** "Va a tapar a 4" (cambios del coordinador).
- **P5 sin Maxi:** en el encuadre madre no entra sin tapar los autos o a Óscar. **Sin trapo** en P1: se leía como un parche.
- **CAM_A:** más lejos y con menos ángulo (fov 21,5): los cinco autos casi del mismo tamaño. Walter y Óscar quedan chiquitos abajo al terminar la grúa.
- **Colores** más separados (beige más tostado, azul más vivo, celeste más claro) y techos del color de cada auto.
- **P3b** pasa delante del frente del taller (se lee "MECÁNICA"); la cámara acompaña al auto. **P5:** cuatro autos repartidos en el largo del pasillo, el beige contra la pared.
- **P4o:** Óscar mira a un costado y después al frente. · **Q2g:** se ven los ganchos 1 y 2, no los cinco; cuelga la llave la mano de Walter. · **Q3w** va en el plano del capó, no en el madre.
- **Q5a** es corte a la toma de arriba, no el movimiento de grúa (1,3 s no daba para el viaje y la caminata). · El cierre sigue con la luz de la tarde.
- La línea final, en dos renglones de 48 px.

## Pasadas propias
- Armado: Walter cortado en P4 y P3b, chapita "1" cortada, cartel "NO ARRANCA" invisible, llaves atravesando la lata, burbujas tapando la fila (ahora en dos renglones, del lado del que habla).
- Pasada 1 (cada 0,5 s desde 0): trapo, cartel de borde a borde, haz de los faros invisible, burbuja de Graciela tapando la fila en la pausa, texto final chico, Walter cortado en Q3w.
- Pasada 2 (cada 0,5 s desde 0,25, y un cuadro antes y después de cada corte): nuca de Walter en el primer cuadro de P4, pantallas vacías al entrar la tablet.
- Sobre el primer mp4 de 15 fps (4 cuadros por corte y cambio): las manos de Walter cruzaban la trompa al apoyarse (ahora suben y bajan sobre el capó); el aviso de la tablet, antes. Se volvió a renderizar.

## Mezcla y render
Voz-resto mínimo 7,1 LU (6,7 con máximos del tramo; mediana 25,1); sin voz, máximo -31,0; voces entre -11,1 y -12,5 LUFS momentáneos. STT: 36 tomas, 64 s. check: 0 errores (20 avisos).
Render de revisión (15 fps): 781 cuadros, 52,07 s, -13,98 LUFS, pico -2,95 dBTP, lineal. La imagen es posterior al último cambio visual; después se cambió solo el ambiente de calle de Q5 (se corta en la pausa) y se reemplazó la pista. Mirado a 2 cuadros por segundo y 4 por corte. **Falta el de 30 fps:** `bash paso10.sh`.

## Portada
`bash partes/portada.sh`: cámara 0,2.45,7.7 → 0,1.1,2.9, fov 45, en 1,93 s. El velo de arriba apaga un poco el auto blanco del fondo.

## Dudoso
- Nadie escuchó las voces (ver las dudosas).
- En P1 y P5 la burbuja tapa parte del parabrisas del primer auto; la fila se ve entera recién en la grúa (y en la pausa de P5).
- Desde arriba el cartel "MECÁNICA ÓSCAR" sale cortado por el borde derecho ("MECÁ"). En P3b lo tapa a medias la burbuja.
- En P4b y Q4 el rótulo tapa la boca del pasillo: el gris de P4b casi no se ve entrar.
- Las etiquetas 20:00 y 18:30 (Q2a, Q4) quedan pegadas.
- La boca de Graciela queda medio tapada por el lente. · En Q5 y C la camisa navy de Óscar se ve casi negra.
- "20:00 / Va a tapar a 4" dura 1,4 s. · En Q5a Óscar mide unos 200 px.
- La mano de Q2g cuelga la llave sin soltarla a la vista: baja y sale por la izquierda.
