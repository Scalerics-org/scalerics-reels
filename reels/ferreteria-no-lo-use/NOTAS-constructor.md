# ferreteria-no-lo-use · notas del constructor (02-01) · wip en reel/ferreteria-no-lo-use

Todo sale de `node gen.mjs` (assets/tiempos3d.js, compositions/, index.html, assets/audio/mezcla.wav). El 3D se edita en `partes/src/0*.js` y se arma con `./mk.sh` (nunca tocar assets/tres.js):
01 utilidades, tarjetas, manos (de ferreteria-la-etiqueta) · 02 mostrador, cajas, valijas, charco, LA CASA (x = 40, `AGUJERO`, `CRUZ`, `CUADRO`), EL ESTANTE (x = 20) · 03 celular y tablet · 04 cámara · 05 personajes, **EL POLVO**, el agua, globos, cámaras, PLANOS · 06 poses (`negar`: la misma sacudida en P1, P3 y Q4) · 07 render.
**CAM_N0** = encuadre madre (P1, P3, Q2, Q2s, Q4, Q4f) · CAM_G Gustavo · CAM_W / CAM_W4 Walter desde el lado de Gustavo · CAM_T el toc, toc · CAM_AG la pared.

## Lo riesgoso (probado primero): anduvo
- **El polvo** (`05-escena.js`): `crearGranos` sortea una sola vez, con semilla, 96 granitos en cuatro tandas (una por cada ida de la cabeza); `ponerGranos` los mueve con gravedad en función pura de t, caen por los costados y quedan apoyados en la caja y el mostrador. Más 18 copitos difusos (`ponerCopos`) y la manchita (`MANCHA`), que se ve en P1, P2, P2w, P4 y todavía en P3. Colores ladrillo (#b9532f, #cc6b45, #dc8a66): sin crema, para que no parezca caspa. Se lee a 360 px de ancho.
- **Lo pegado a Walter** (`MUGRE`, `ensuciar(n)`): 0 limpio, 1 P1-P4, 2 Q2 (también la cara). Son motas chicas concentradas: con manchas grandes parecían lunares u óxido.
- **La nube** (Q2, `ponerNube`): tapa a Gustavo unos 0,35 s y baja; le quedan motas en la nariz.

## Comandos (desde reels/ferreteria-no-lo-use)
```
bash partes/reintentar.sh ; bash partes/medir-tomas.sh   # ya hechos, NO repetir (partes/rec/medidas.tsv)
bash partes/procesar.sh       # assets/voice/ desde partes/rec (los .wav de rec y tomas no van a git; las voces finales sí)
./mk.sh ; node gen.mjs        # SINAUDIO=1 sin mezcla · MEDIR=1 stems · LIMPIO=1 portada
python3 medir.py ; python3 medir-sfx.py assets/audio/mezcla.wav assets/audio/stem-voz.wav ; python3 lineas.py   # piden MEDIR=1
./pk.sh nombre p1+0.4 q3+1    # solo 3D · ./ful.sh igual, en grande · ./cxc.sh nombre desde hasta
./snap.sh "$(python3 cortes.py)" ct ; ./pasada-snap.sh p1 0.5 0
bash partes/portada.sh        # fondo limpio + portada (pide el mp4 final)
FPS=15 bash paso10.sh ; FPS=15 python3 cortes-mp4.py ; bash wip.sh "<paso>"     # a 30: bash paso10.sh
```
No correr mk.sh, gen.mjs ni portada.sh durante un render.

## Voces (elegidas por STT, tono y energía; NADIE las escuchó). STT: 58 s de 300, 34 tomas, una vez cada una
Dos tomas por línea; de 04 y 13 se pidieron dos más (`partes/lineas-r.tsv`, `lineas-r2.tsv`) porque el STT no las oía. Toma, tempo y recortes en `partes/procesar.sh`.
**Para oír primero:** g2 "¿Lo usaste?" (va tres veces) · w3 "No." (0,38 s, dos veces) · g13 "¿Quién lo hizo?" (oyó "lo hizo") · w14 "El taladro que no usé." (oyó "use"; la última sílaba tiene energía y cae) · g15 (oyó "Comenta", como siempre) · g11 tiene una pausita después de "¿Y".

## Duración: 53,0 s (beats exactos en `T` y en la primera línea de guion.txt)
Parte 1 0-17,36 · cartel 17,36-20,07 · parte 2 20,07-50,08 · cierre 2,92. **Parte 2 + cierre 32,9 s = 62 %.**

## Qué cambió del plan
- **"Ya estaba."**: la línea se dice en el plano de Walter y la pared de P4, con el agujerito, entra al terminar (0,66 s), con la burbuja puesta (pedido del coordinador).
- **Toc, toc en un plano propio** (Q4g), el mismo de "¿Y el agujero?": en el encuadre madre el puño quedaba delante de la cara.
- **El estante es de 2 × 3**, no una fila de seis: en vertical se ven las seis juntas, que es la cuenta ("6 por mes"). La cámara va de izquierda a derecha.
- Rótulo "Usado." / "Y cobrado ✓" en dos renglones, encima del cartel del mostrador.
- El mostrador lleva el cartel "MATERIALES GUSTAVO" (llena el tercio de abajo).
- Q1: una crucecita a lápiz en la pared, donde va el agujero. "Hidrolavadora" en dos renglones en la caja de P3.
- El polvo es todo ladrillo, sin crema. Las voces duran menos que lo estimado: el aire se repartió en las pausas.
- La mota final cae por delante de la valija y queda en el mostrador.

## Pasadas propias
- Armado: cabezas cortadas, cajas sobre la cara de Gustavo, manchas como lunares, dibujos del taladro sobre el texto, cartel del mostrador cortado, nube con bordes duros y demasiado larga, puño en el ojo, grietas del agujero que parecían un insecto.
- Pasada 1 (snapshots cada 0,5 s y un cuadro por lado de cada corte): "Retirás" encima de "viernes", "1 alquileres", "volvió" antes de tiempo, puntos del cartel contra el borde, ruedo roto de la campera, parpadeo a medio cerrar en el corte de P4.
- Pasada 2 (mp4 de 15 fps, cada 0,5 s y 8 cuadros por corte y cambio): el puño cruzaba la cara al volver, Walter tocaba el borde en Q2, valija cortada en el toc, mota poco visible, "TALADRO" pegado al renglón de abajo en el cierre, título de la portada sobre la caja y firma debajo de 1635. Corregido y vuelto a renderizar.

## Mezcla y render
Voz-resto mínimo 13,1 LU (7,2 con los máximos del tramo; mediana 26,2); sin voz, máximo -31,1. La música se corta después del "No." de P1 y de "¡Una maravilla!", y en la sacudida de Q4 no vuelve hasta el cierre. `check`: 0 errores.
**Mp4 de REVISIÓN:** 15 fps, 795 cuadros, 53,0 s, -14,0 LUFS, pico -3,4 dBTP, lineal, 02-01 04:27 UTC, posterior al último cambio de imagen y de sonido (el último ajuste fue solo de sonido: se remezcló y se pegó sobre la misma imagen; desfase 0 ms). Render de 15 fps: ~2 min 10 s. Falta el de 30: `bash paso10.sh`.

## Dudoso
- Nadie escuchó las voces.
- Entre 20,1 y 25,4 (pared y celular) y entre 33,2 y 37,8 (tablet) no hay voz: son pantallas.
- En el celular, "Retirás" / "Devolvés" miden 54 px y duran ~1 s a la vista antes de "Pagar".
- "HIDROLAVADORA" en la caja del estante se lee chico; las gotas y el dibujo lo explican.
- En P3 la caja tapa un costado de la cara de Gustavo cuando mira el charco.
- En Q2s no queda polvo en el mostrador (pasaron 5 minutos: lo limpió).
- La mota del final es chica: se ve, pero hay que estar mirando.

# Corrección r1 (02-01; arte, sonido, guion y decisiones del coordinador). Manda sobre lo de arriba (tiempos, mezcla, cambios, dudoso)
**52,8 s** · parte 1 0-16,96 · cartel 16,96-19,67 · parte 2 19,67-49,86 · cierre 2,94 · **parte 2 + cierre 33,1 s = 63 %**. Beats en `T` y en la primera línea de guion.txt.
- **Pared:** `AGU` (el agujero del lunes) y `CRU` (la cruz) son dos puntos. Q1: los dos. Q4i: el velero en `CRU` y el agujero libre abajo, cámara `CAM_V`, 1,0 s. El agujero se dibuja más grande en los planos abiertos (3,6× y 2,9×) para que se vea.
- **Tablet:** 4 → 3 → 2; "El mismo taladro, / en 3 meses"; una sola base; push-in hasta el corte; un tic cada dos alquileres.
- **Estante (4,1 s):** «"SIN USAR"», PISTOLA, AMOLADORA, "HIDRO / LAVADORA", "Taladro nuevo: $ 4.290"; las cajas dan un saltito con el total.
- **Polvo:** la nube y los copitos son manchas de motitas ladrillo (`COPO_T`), sin disco; 36 granos delante de Gustavo; la misma mancha fina en P2. Suena: siete granitos desparejos más un roce después del "No." (`granos`, -32,3 LUFS en ese tramo; antes -42).
- **Mota:** sale del borde del pelo, 0,26 s quieta, rueda, toca el mostrador en `T.toca` con su tic y queda 0,38 s.
- **Toc, toc:** los nudillos tocan la tapa (la altura se calcula con la caja del puño), a la derecha de la manija; la valija salta 9 mm.
- **Gustavo:** cuello más corto (`cuelloAlto` 0,04) y el cuerpo 4,5 cm más arriba (`ALZA`). **Susana** señala para afuera con el índice, del tono de su piel.
- **Voces:** g11 = toma b (0,94×) · g13 = toma e nueva: el STT oyó "quién lo hizo" entero. STT: 63 s, 36 tomas, una vez cada una.
- **Sonido:** aire en todo el cartel, camas solapadas 0,2 s en los cortes, música sin pozo en el estante.
- **BAJAS hechas:** arte 6-20 y guion B1-B5, más las seis de sonido.
- **Sin hacer:** B6 ($ 490, que lo mire Juan) y B7 (orden de publicación). En el gesto de "Vengo a devolver…" la mano de Walter todavía pisa la M de MATERIALES medio segundo. La música en las pantallas quedó en -31/-33 (el techo no da para más).
- **Medidas:** voz-resto mínimo 12,6 LU (12,4 con máximos del tramo; mediana 26); sin voz, máximo -31,0. `check` 0 errores.
- **Pasada propia** (mp4 de 15 fps, cada 0,5 s y 8 cuadros por corte y cambio): salieron la comilla de cierre tapada por la cinta, la burbuja de "Ya estaba." pegada al cuadro y el chip pegado a la burbuja en P4. Corregidos, vuelto a renderizar y mirados esos puntos.
- **Mp4 de REVISIÓN, el que vale:** 15 fps, 792 cuadros, -14,0 LUFS, pico -3,3 dBTP, lineal, 02-01 05:00 UTC, posterior al último cambio. Falta el de 30: `bash paso10.sh`.
- **Dudoso:** nadie escuchó las voces (primero g13 y g11) · en 30 fps volver a mirar la nube, el toc, toc y la mota.

# Retoque r2 y render FINAL (02-01; mismas voces). Manda sobre lo de arriba
**53,0 s** · parte 1 0-16,86 · cartel 16,86-19,57 · parte 2 19,57-50,06 · cierre 2,94 · parte 2 + cierre 63 %. guion.txt reescrito entero con textos y tiempos finales.
- **Susana (Q2s):** brazo bajo con dos vaivenes chicos. Señalando para afuera, con la mano en línea con el antebrazo, no entraba en cuadro o quedaba contra el pecho (se probó).
- **Tablet:** tildes a +0,55 y +1,0, aviso a +1,5, hasta +2,7; los ding con las tildes; tablet B 1,86 s. **Pared del jueves:** +0,3 s. Compensado en el estante (4,0 s), "Reservado" y el final de Q2.
- "PISTOLA / DE PINTAR" · "$ 8.400 menos" con aire · sin parpadeo en el remate · taladro entero en la valija del cierre · sombra fina en la casa y el celular sin sombra · cartel del mostrador y comillas con más aire · burbujas opacas al entrar · caja de P3 4 cm a la izquierda.
- **Sonido:** los granitos de Q2 entran 0,15 s después de "¡Obvio!"; rótulo, toque y whoosh apenas más bajos.
- **Render FINAL a 30 fps, el que vale:** h264 1080x1920 + aac 48 kHz, 1590 cuadros, 53,00 s, -14,0 LUFS, pico -3,4 dBTP, lineal, 02-01 05:26 UTC. La imagen es de ese mismo render; los dos últimos ajustes fueron solo de sonido (remezclado y pegado, desfase 0 ms). `check` 0 errores. Voz-resto mínimo 7,1 LU en ventanas pareadas (1,7 con los máximos del tramo de 29,0 s: es la cola de "¡Obvio!" contra los granitos que siguen; mediana 25,8); sin voz, máximo -31,0.
- Mirado cada 0,5 s, 8 cuadros seguidos por corte y cambio, y cuadro por cuadro la nube, el toc, toc y la mota; la mano de Susana, cuadro por medio. Sin defectos nuevos.
- **Queda:** oír las voces (42-49 s primero) · la mano de Walter pisa la M de MATERIALES medio segundo · el puño pasa un cuadro por detrás de la valija al retirarse (42,1) · $ 490, que lo mire Juan.
