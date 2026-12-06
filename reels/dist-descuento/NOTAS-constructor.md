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

## Ronda 1 (06-12) · correcciones de revision-arte-r1, revision-sonido-r1 y revision-guion-r1
**47,23 s · parte 1 0-21,21 · cartel 21,21-23,24 · parte 2 + cierre 23,24-47,23 = 23,99 s (51 %) · cierre 2,93 s.**
Planos: P1 0 · P2 4,27 · P3 9,11 · P4 9,83 · P4g 12,95 · P4n 15,45 · P5 17,76 · cartel 21,21 · Q1 23,24 · Q1n 24,57 · Q1r
27,76 · Q2 28,81 · Q2r 30,14 · Q2b 31,86 · Q2c 33,32 · Q4 34,87 · Q4m 38,56 · Q4n 39,26 · Q5 41,56 · C 44,3.
- ALTOS: "El quince ya es su precio." en la costura de la partida (y 960), ya no sobre la cara de Rubén; las tildes de
  "Enviado a Rubén" (ahora a la izquierda) y de "Aceptado" (al lado del título) no pisan texto.
- Duración 52,2 → 47,23: pausas internas acortadas en procesar.sh (`acorta`: n1, r2, r5, h2), atempo r2 1,15 · r3 1,1 · n2
  1,1 · h2 1,08 · r5 1,2 · r7 1,17 · narrador 1,08; P3 sin la burbuja muda (0,72 s, solo las tres notificaciones); cola de
  P5 0,88 s; cartel 2,03 s; Q1 y Q2 sin repetir la partida entera (el audio de Graciela / Héctor sigue sobre el celular, con su
  burbuja arriba); "Quince," sobre el celular rojo y corte a Rubén en "ni a mi madre"; Aprobar antes; contraoferta, panel y
  cierre más cortos. Aire abierto: Graciela→Nico 0,3 · Héctor→Nico 0,34 · g1b→"Diez, si el jefe…" 0,32 · antes de
  "Mandá." 0,36. Pausa antes del remate 0,6.
- Números: chapas planas grandes en el frente de los plintos ("$ 4.800.000" navy sobre crema, "$ 333.700" crema sobre rojo
  apagado, "$ 660.500" navy sobre verde). Parte 2 con 11 fajos: la punta pasa el travesaño de octubre por 2 fajos;
  "Octubre: $ 615.000" más grande y arriba (con guía), sin tapar esa zona; en Q4, push-in a los fajos en "doble".
- Medios: burbujas de Nico al costado en P1/P2 (y cámaras de abajo más altas); r2 en 4 líneas (no pisa RÉCORD); P5 abajo
  reencuadrado (pilas y fajos en cuadro) y Rubén con el celular en la oreja izquierda (hacia cámara), el mate en la derecha;
  calendario siempre 30; textos de interfaz más grandes ("Pedir ok a Rubén", "Nico pasó su tope", "No" / "Contraoferta",
  "tope" 46 px) y el pulgar más abajo; el dedo de Nico separado de la sien; P4 y Q4 arrancan más cerca y con dos cajas ya
  apiladas; Graciela "En llamada"; el celular de Héctor con Nico en P2/Q2; sin monitor ni etiqueta de octubre en el cierre
  (texto fantasma); rótulo de la contraoferta arriba (no pisa "Enviar"); grúa que arranca más cerca; chip "Noviembre." de P1
  se va antes de la burbuja de Nico; SFX en la hoja de contraoferta y en los chips; ambiente de P5 más bajo (voz-resto).
- Mezcla: -14 LUFS, voz-resto mediana +24,8 LU, mínimo +7,1 (20,5 s, la cola de "quince"); sin voz máximo -32,4.
- Portada: fondo limpio a 12,4 s con cámara alejada (VER=cam:-0.12,1.4,5.6,-0.12,0.46,0.4,52): las dos pilas, las chapas
  "$ 4.800.000" / "$ 333.700", la marca de octubre y Rubén en la mitad de arriba; chica "30 de noviembre" (un renglón),
  sello_top 292px (todo entre y 285 y 1635). Las chapas quedan algo oscurecidas por el velo de abajo.
- No hecho: los insertos Q2n (celular de Nico 15 % + flete) y Q2h (celular de Héctor) ni el inserto chico de Q5 (opcionales,
  no hay tiempo); la grúa sigue con corte seco desde la oficina.

## Ronda 2 (06-12) · correcciones de revision-arte-r2, revision-sonido-r2 y revision-guion-r2
**48,27 s · parte 1 0-22,09 · cartel 22,09-24,12 · parte 2 + cierre 24,12-48,27 = 24,15 s (50 %) · cierre 3,01 s.**
Planos: P1 0 · P2 4,18 · P3 8,98 · P4 10,48 · P4g 13,76 · P4n 16,21 · P5 18,47 · cartel 22,09 · Q1 24,12 · Q1n 25,45 ·
Q1r 28,64 · Q2 29,69 · Q2r 31,02 · Q2b 32,74 · Q2c 34,2 · Q4 35,75 · Q4m 39,44 · Q4n 40,14 · Q5 42,44 · C 45,26.
- P3 de 1,5 s: las tres notificaciones (+0,05/+0,25/+0,45) quietas ~1 s y la burbuja muda "Este Nico es un fenómeno."
  desde +0,55. Compensado con aire más justo en P1/P2, r2 más temprano, P5 y la grúa.
- Marca de octubre: escondida en P5 (cruzaba la cara de Rubén); "Octubre: $ 615.000" pegada debajo del travesaño, adelante
  (la punta de los 11 fajos pasa por arriba en Q4); sin push-in en Q4 (cortaba las chapas y el poste cruzaba el ojo);
  P4W final más abierto (z 3,6, fov 53): las dos chapas enteras.
- Interfaz: celular a 0,66 del alto; tarjetas finales con texto ≥ 60 px ("Enviado", "Aprobado / Nico cierra", "Aceptado / 8 % /
  Queda $ 5.040", "Sale mañana", "Queda $ 2.400"); botones "Aprobar / No" y "Contraoferta" con el mismo "No" en las dos
  pantallas; "Flete: lo paga él".
- Burbujas: "Quince, ni a mi madre." entra recién con el corte a Rubén (no tapa el título del celular); la de "Vendimos más
  que nunca" en 5 líneas angostas (no tapa RÉCORD).
- Sonido: sin `acorta` en la pausa antes de "Y ganamos menos." y r2 con atempo 1,1 (pausa 0,29 s); r7 atempo 1,13 y
  arranca pegado a "Mandá." (cierre 3,01 s); "El quince ya es su precio." 1,05 s antes del cartel; 0,28 s antes de "Con el
  ocho.". Mezcla: -14 LUFS, voz-resto mediana +24,8, mínimo +13,2; sin voz máximo -32,4.
- Bajos: chip "Noviembre." de Q1 se va con el corte al celular; rótulo de P5 en y 1030 (no toca el mentón de Héctor);
  calendario 12 en P3 / Q1r / Q2 y 30 desde P4 (30 de noviembre); portada con cámara desde la derecha
  (VER=cam:0.3,1.4,5.6,-0.05,0.46,0.4,52) y sin los postes de la izquierda (solo con VER): la cara de Rubén libre.

## Ronda 3 (06-12) · pulido final
**48,93 s · parte 1 0-22,09 · cartel 22,09-24,12 · parte 2 + cierre 24,12-48,93 = 24,81 s (51 %) · cierre 3,27 s.**
Cambios: Q1r 29,04 (antes 28,64), Q2 30,09, Q2r 31,42, Q2b 33,14, Q2c 34,6, Q4 36,15, Q4m 39,84, Q4n 40,54, Q5 42,84,
C 45,66 (r7 en 45,91).
- Insertos de celular: `camPantalla` con dy 0,016 (el celular más abajo) y llena 0,62: las burbujas de arriba ya no tapan
  "Pedido nuevo" ni "Aprobar descuento"; los rótulos de abajo en un renglón ("Cada vendedor, con su tope", "Arriba del tope,
  decidís vos", "Contraoferta en un toque") para no tapar los botones.
- "Enviado" a la vista 0,6 s (Q1r = env1 + 0,6). Tilde de "Aprobado" chica y separada de "Nico cierra". "Queda $ 5.040" a
  60 px sin tocar el borde.
- Cierre: la tarjeta entra en T.c (fin de "Mandá." + 0,02) y r7 arranca en T.c + 0,25 (aire después de "Mandá.").
- SFX: clicks de Contraoferta/Enviar y la notificación de Aceptado más bajos (el tramo de 35,0 s pasaba -31).
- Medido: final -14,0 LUFS, TP -2,1 dBTP; voz-resto mediana +25,1, mínimo +13,3 LU; sin voz máximo -31,3 LUFS (mezcla).
- Verificado cuadro por cuadro (30 fps): 25,35-25,75 (corte a Q1n), 28,3-29,2 (Enviado → Q1r), 31,3-31,7 (Q2r), 45,45-46,05
  (Mandá → cierre), y hoja cada 0,5 s del final (renders/fin4/h.png). Render 20 min 32 s de captura.
