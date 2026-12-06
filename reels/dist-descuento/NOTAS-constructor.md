# dist-descuento · notas del constructor (06-12)

Proyecto con la forma de dist-sidra: todo sale de `node gen.mjs` (assets/tiempos3d.js, compositions/*.html, index.html,
assets/audio/mezcla.wav). La escena 3D está entera en `assets/tres.js` y se edita DIRECTO (se armó una vez concatenando
`partes/tmp/t4/*.js`: a-head (utilidades, oficina, depósito, rotisería, calle de dist-sidra; calendario NOVIEMBRE 12/30,
reloj 19:00), n1-pers, b-cel, n2-objs, n3-pant, d-tarjetas, n4-gl, e-cam, n5-cam, f-pose, n6-poses, g-split, n7-render;
no volver a concatenar). `assets/personajes.js` sin cambios. Sin guirnaldas, sin pallet de sidra, sin Darío ni Marta.

## Comandos (desde reels/dist-descuento)
```
TOMAS="a b c" bash partes/reintentar.sh        # tomas Gemini (partes/lineas.tsv + partes/<id>.txt)
bash partes/medir-tomas.sh                      # recorta a partes/rec/ y mide "oyó:"
bash partes/procesar.sh                         # assets/voice/ desde las tomas elegidas (atempo); narrador = ya-lo-cargo
node gen.mjs                                    # SINAUDIO=1 no rehace la mezcla; MEDIR=1 stems; LIMPIO=1 sin capa plana
python3 medir.py ; python3 medir-sfx.py assets/audio/mezcla.wav assets/audio/stem-voz.wav
flock /tmp/hyperframes.lock node prev.mjs "t1,t2" renders/prev/x     # solo la capa 3D
./snap.sh "t1,t2,…" nombre && bash hojas.sh renders/snap/nombre        # snapshots con candado
flock /tmp/hyperframes.lock npx --yes hyperframes@0.8.206 render --workers 2 -o renders/dist-descuento.mp4
bash paso10.sh                                  # → renders/dist-descuento-final.mp4
```
Antes de commitear: borrar `assets/audio/stem-*.wav`.

## Voces (elegidas por STT y duración, NO escuchadas)
g1 01-graciela-b (atempo 1,08) · n1 02-nico-b · h1 03-hector-b (1,08) · n2 04-nico-c (1,05) · r2 06-ruben-c (1,1) ·
r3 07-ruben-c (1,05) · n3 08-nico-c · h2 09-hector-c (1,05) · narrador = reels/ya-lo-cargo/assets/voice/narrador.wav ·
n4 11-nico-b · r4 12-ruben-b · r5 14-ruben-b (1,15) · n5 15-nico-b · r6 16-ruben-b · h3 17-hector-c · r7 18-ruben-a (1,05).
05-ruben ("Este Nico es un fenómeno.") se generó pero va MUDA (burbuja sin voz) por duración.
Parte 2 con el MISMO archivo: g1 (Q1), h1 (Q2) y la cola de h2 desde el silencio interno (Q5: "…Con el quince.").
"oyó:" dudosos para escuchar: r3 "conector perdemos" (= "Con Héctor"), r4 "quince Miami madre" (= "ni a mi madre"),
r7 "Comenta descuento" (el STT nunca oye la tilde), h3 "manda".
Sin filtro de teléfono: Graciela y Héctor se ven en pantalla cuando hablan.

## Duración y planos (s): 52,2
Parte 1 0-23,04 · cartel 23,04-25,22 · parte 2 + cierre 25,22-52,2 = 26,98 s (52 %).
P1 0 (partida: Graciela / Nico pega "−10 %" 3,49) · P2 4,35 (partida: Héctor / Nico pega "−15 %" 6,95 y "FLETE GRATIS")
· P3 9,0 (Rubén sentado, tres "Pedido ✓", burbuja muda) · P4 10,3 ("30 de noviembre, 19:00."; crecen las pilas; r2) ·
P4g 13,98 (grúa sobre el depósito con stickers; rótulos "Descuentos de noviembre $ 410.000" y "Súper Héctor −$ 4.200";
r3) · P4n 16,69 (Nico piensa, pausa 0,62, "Por eso hay que venderle más.") · P5 19,05 (partida: Héctor / Rubén entre las
pilas; "Con el quince."; stinger y "El quince ya es su precio.") · cartel 23,04 · Q1 25,22 (partida, el mismo audio) ·
Q1n 27,59 (celular de Nico: slider a 10 %, "Tu tope: 5 %", Pedir aprobación → Enviado; n4) · Q1r 29,78 (Aprobar ✓) ·
Q2 31,3 (partida, el mismo audio de Héctor) · Q2r 33,56 (rojo, −$ 4.200) · Q2b 34,56 (Rubén "Quince, ni a mi madre.") ·
Q2c 36,67 (Contraoferta 8 % → Enviar → Aceptado ✓) · Q4 38,57 (pilas: fajos pasan la marca de octubre; r5) · Q4m 42,93
(panel por vendedor) · Q4n 43,88 ("Entonces vendamos menos.") · Q5 46,24 (partida: "…Con el quince." / "Con el ocho." /
"Mandá.") · C 48,91 (Comentá DESCUENTO, línea chica 50,4).

## Mezcla
-14 LUFS (mezcla.wav). Voz-resto mediana +24,9 LU, mínimo +12,5. Tramos sin voz: máximo -32,1 LUFS. SFX reales de
dist-sidra (cinta + pop por sticker, notification, k-tick por caja/fajo, k-book_place, whoosh en cortes y grúa, glitch con
los rótulos rojos y al pasar el tope, vibra, stinger, cero en el panel). Música pizzicato de los dist-*, cortada en el stinger.

## Pasada propia
prev a-e (capa 3D) y snapshots cada 1 s (renders/snap/s1). Corregido: Graciela y Héctor con la burbuja sobre la cara
(cámaras de arriba más abiertas y mirando más alto); P4/Q4 con la pila de ventas y los números cortados en el borde
(podio más junto, números 3D en el frente de los plintos, Rubén más atrás); textos encimados en los celulares ("Te
queda", "40 cajas", "Flete a cargo…", tilde sobre "Aprobado"); nombre encimado con el total en las notificaciones; P4n
muy cerca (cámara más atrás); el calendario en "30" durante P3 (ahora 12 salvo el 30 de noviembre); Nico con los ojos
como cerrados al pensar; números de ventas cortados en el cierre (ocultos en C). `check --json`: ok, 0 errores.

## Dudoso / para los revisores
- 52,2 s: más largo que el plan (~46 s). Para bajar: P3 más corto, Q2c y Q4m más cortos (parte 2 tiene 52 %, hay margen).
- En P4/Q4 la pila de ventas tapa el brazo derecho de Rubén (está detrás, entre las pilas): buscado, pero mirar.
- La etiqueta "Octubre: $ 615.000" asoma cortada a la derecha en P5 abajo y en C.
- Héctor y Graciela con el celular en la oreja (no en la boca como audio): se lee como llamada.
- El sticker "FLETE GRATIS" queda en parte detrás de la mano de Nico durante el gesto.
- Voces no escuchadas (ver arriba).

## Render y portada (06-12)
Render 22 min 39 s (SwiftShader, 2 workers; antes esperó ~20 min el candado y un primer intento se cortó al 48 % por el
límite de la tarea de fondo). `paso10.sh` → renders/dist-descuento-final.mp4: -14,0 LUFS, TP -2,8 dBTP. Cuadros del
final cada 0,5 s en renders/fin (h1.png, h2.png): sin cortes negros ni objetos fuera de lugar en la primera pasada.
Portada: fondo limpio a 13,6 s (P4, Rubén entre la pila de RÉCORD y los fajos con la marca de octubre) en
portada-src/fondo-limpio.png; portada.png con "30 de noviembre. / ¿Ganamos menos?" y sello DISTRIBUIDORAS. Queda floja: el
texto tapa la pila de fajos y el "$ 333.700" (se ven Rubén, RÉCORD y "Octubre: $ 615.000").
