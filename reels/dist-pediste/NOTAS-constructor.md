# dist-pediste · notas del constructor (10-12)

Proyecto con la forma de dist-vacaciones: todo sale de `node gen.mjs` (assets/tiempos3d.js, compositions/*.html,
index.html, assets/audio/mezcla.wav). La escena 3D entera está en `assets/tres.js` (oficina vidriada, depósito y vereda de
Súper Héctor de dist-vacaciones, sin la playa ni la rotisería, + lo nuevo: el pasillo del papel con el rack de la bahía
A-4 vacía (HUECO, parte 1) o llena (LLENO, parte 2), el fardo de 48 rollos en InstancedMesh, el rollo suelto que rueda
dejando la tira, la montaña de 600 fardos del muelle (MONT, solo en P5) con el rollo arriba, el exhibidor vacío de Súper
Héctor y el camión genérico de la papelera (Q4). `assets/personajes.js` sin cambios.

## Comandos (desde reels/dist-pediste)
```
TOMAS="a b" bash partes/reintentar.sh       # tomas Gemini (partes/lineas.tsv)
bash partes/medir-tomas.sh                  # recorta silencios a partes/rec/ y mide duración + "oyó:"
bash partes/procesar.sh                     # assets/voice/ (tomas elegidas, atempo, silencios internos acortados)
node gen.mjs                                # todo; SINAUDIO=1 no rehace la mezcla; MEDIR=1 stems; LIMPIO=1 sin capa plana ni globos
python3 medir.py                            # voz contra resto por tramos de 0,5 s (después de MEDIR=1 node gen.mjs)
python3 medir-sfx.py assets/audio/mezcla.wav assets/audio/stem-voz.wav   # máximo en los tramos sin voz
./snap.sh "t1,t2,…" nombre && bash hojas.sh renders/snap/nombre           # snapshots con el candado
flock /tmp/hyperframes.lock node prev.mjs "t1,t2" renders/prev/x          # solo la capa 3D
flock /tmp/hyperframes.lock npx --yes hyperframes@0.8.206 render --workers 2 -o renders/dist-pediste.mp4
bash paso10.sh                              # paso 10 → renders/dist-pediste-final.mp4 (-14 LUFS, TP ≤ -1,5)
```
Portada: ver la nota en `portada.json` (fondo limpio con LIMPIO=1 y snap.sh, después `node herramientas/portada.mjs
dist-pediste` desde la raíz, con el candado; necesita el mp4 renderizado).

## Voces (elegidas por el "oyó:" del STT y la duración; no escuchadas)
Rubén Algenib · Nico Fenrir · Darío Schedar · Héctor Sadaltager (teléfono) · la papelera Iapetus (altavoz) · cartel:
narrador reusado (Rasalgethi, `partes/narrador-original.wav`) ×1,25 → `nar.wav`. n1 01-a ×1,22 (el MISMO audio en P1 y Q4)
· r2 02-a ×1,12 (ídem) · d3 03-b · r4 04-a · d5 05-a ×1,08 · n6 06-a ×1,08 (el STT oye "pedí a Darío", igual al oído) · h7
07-b ×1,1 · r8 08-c ×1,12 ("el stock" bien en la toma c; a y b decían "esto") · p9 09-b ×1,22 · r10 10-a ×1,05 (silencio
interno −0,45) · r11 11-c ("Dale" está; en a no) · n12 12-a · d13 13-d · r14 14-a ×1,1 · d15 15-b ("hay"; c y d mudas para
el STT) · r16 16-a ×1,15 · r17 17-a ×1,12. Héctor y la papelera con filtro de teléfono.

## Duración y beats
**48,2 s.** Parte 1 0-22,83 · cartel 22,83-24,45 · parte 2 24,45-48,2 = 23,75 s (49 %; 53 % con el cartel) · cierre
44,72 (3,48 s; "Comentá REPONER" a 45,10, línea chica a 46,75). Beats exactos en `assets/tiempos3d.js` (T).
P1 0 (n1 0,25 · r2 2,95) · P1b 4,55 primer plano: el rollo frena en el zapato 4,89, "No hay." 4,77 · P2 5,49 (r4) · P2d
6,64 (d5) · P2n 7,89 (n6) · P2t 9,51 grúa a picado, los dedos 9,56, "¿Quién pide?" · P3 10,26 montaje (papelera 5 días,
3 burbujas mudas, contador 3→9→14) · P4 11,21 partida Héctor/Rubén (h7 11,41, rótulo $ 312.000) · P4r 13,27 (r8 13,74) ·
P5 16,79 muelle, grúa por la montaña, 3 órdenes mudas, p9 17,19 · P5r 20,09 (r10 20,55, rótulo 600 fardos 22,26) ·
cartel 22,83 · Q1 24,45 oficina, vibra 24,75 · Q1i 25,07 inserto (r11 26,02, Aprobar 27,65, Enviada 27,87) · Q2 28,37
(n12, d13) · Q2f 31,15 (r14, dedos al celular 31,53) · Q3 33,28 monitor (aceite 33,83 ✓ 34,18, orden recibida 34,58) ·
Q4 35,73 callback del cuadro 0 (n1b, r2b, el rollo frena 40,44, "Hay." 40,52, Pedido ✓ 41,19) · Q5 41,59 (r16) · Q5i
41,89 inserto semana · Q5b 42,81 · C 44,72 (r17).

## Mezcla
Bus +6 → compresor → −14 LUFS → limitador (como dist-vacaciones). mezcla.wav: −14,1 LUFS, pico −3,6 dBFS. medir.py:
voz-resto mínimo +14,9 LU (mediana +24,6); tramos sin voz ≤ −32,6 LUFS. Cama pizzicato que baja a casi nada en el
triángulo y en la pausa antes de "No. Es un equipo." (no se corta seca); stinger en el rótulo final de la parte 1.

## Pasadas propias
- Armado (prev.mjs, renders/prev/a-f): el cuadro 0 empezó demasiado cerca (Rubén tapaba a los otros dos, Nico afuera) →
  personajes más juntos (R 5,15/-8,1 · D 6,1/-7,3 · N 4,75/-6,95), pasillo más angosto (rack del papel a x 6,65), cámara
  baja gran angular; los contraplanos de Darío y Nico tenían la cámara dentro de la cabeza de Rubén → planos sueltos
  desde otro ángulo; el triángulo quedaba con Darío afuera → picado más cerrado; en P4 el rótulo de la plata tapaba la
  cara de Rubén → Rubén a la izquierda y el rótulo a la derecha; el inserto Q1i tenía la cara gigante de Rubén atrás →
  el celular más adelante; filas del aviso que se pisaban; textos del monitor que no entraban; tilde que pisaba "14 de 14".
- Pasada 1 (renders/snap/p1, cada 0,5 s): P2 arrancaba con Rubén de nuca (el giro empezaba tarde) → gira durante P1b;
  Nico se daba vuelta antes del corte al triángulo → los dedos arrancan en el corte; el chip/contador del montaje seguía
  sobre la burbuja de Héctor en P4 → termina con P3; P4r con media cara cortada en el borde; P5 con la cabeza de Rubén
  asomando abajo en la grúa → grúa más rápida; faltaba el rollo arriba de la montaña → agregado; parpadeos durante habla
  (Rubén en P5 y en Q5b, en Q2) → movidos o sacados; Q2 con Darío tapado por Nico → reubicados y cámara más atrás; Q2f
  con Rubén cortado a la izquierda; Q5b y C demasiado cerca (y casi iguales: salto) → Q5b más abierto, C con push-in;
  Rubén sin el mate visible en Q5/C → mate a la altura del pecho.
- Pasada 2 (renders/snap/p2 + p3): verificado lo anterior; quedan los retoques de P2 (ahora de frente), P1 (Nico entero),
  Q2f (Rubén entero) y P4r (picado leve para dejar afuera las nucas del primer término).

## Dudoso / para los revisores
- El rollo en el cuadro 0 se ve chico (blanco con la tira en el piso, al centro abajo); el primer plano P1b sí lo muestra
  grande. Si el director de arte lo pide, se agranda el rollo o se baja más la cámara.
- Q2f: el dedo de Darío queda en el borde derecho o afuera; se leen bien el de Nico y el de Rubén.
- Las voces se eligieron por el STT, no al oído: confirmar "cargale", "pedías", "Pidió este" (que no suene "esto") y
  "el stock".
- No hay render todavía (el render final va después de la revisión).

## Ronda 2 de corrección (10-12, sobre revision-arte-r1, revision-guion-r1, revision-sonido-r1)
**46,9 s.** Parte 1 0-25,1 · cartel 25,1-26,72 · parte 2 26,72-46,9 (43 %; 47 % con el cartel) · cierre 43,93 (2,97 s).
Render final: `renders/r2/dist-pediste-final.mp4` (-14,0 LUFS, TP -1,9 dBTP). Render SwiftShader ~12,5-13 min.
- Voces: 07-hector nueva ("Rubén, el papel se te acaba todos los primeros lunes.", toma e ×1,2); 02-ruben nueva (toma c,
  "veinte" claro, ×1,06); r8 ×1,05; r10 con 0,45 s entre "No." y "Es un equipo." (+2,5 dB); d3 y d15 +1,5 dB; r17 ×1,24.
- Puesta: Rubén atrás al medio, Darío adelante a la izquierda (junto a la bahía A-4), Nico adelante a la derecha; el rollo
  rueda desde la cámara y frena en la punta del zapato de Rubén, en el medio de los tres. Cuadro 0 con rótulo "PAPEL
  HIGIÉNICO · 0" con guía al hueco, chip arriba (262 px), inserto del celular de Nico (1,27-2,12).
- Planos sueltos (P2, P2d, P2n, P4, P4r, P4c, P5r) muestran solo al que está en cuadro (sin nucas en primer término).
- Triángulo de frente en picado (1,32 s): cada uno señala de costado al siguiente, caras a 3/4, rollo en el medio.
- Sin el montaje P3: "La papelera tarda 5 días" + 14 pedidos + $ 312.000 en el rótulo de la partida con Héctor.
- "Quince empleados." push-in limpio + corte a un plano medio en "Y el stock…" con las tres órdenes; suena el celular,
  "Papelera · llamando…" legible (17,5-18,0), "¿Es un error?" / pausa 0,62 / "No." / 0,45 / "Es un equipo.";
  "Cinco días después.": la montaña (40 pallets, viga de techo, rollo arriba) llena el cuadro con Rubén chiquito al pie,
  rótulo de $ 630.000 1,42 s.
- Q1: aviso con "Punto de pedido", "200 fardos" que entra, "Enviada" + rótulo 1,3 s (60 px). Q2: Nico y Darío junto a
  Rubén; Q2f: el celular grande ("En camino · 200 fardos · Llega el lunes 7:00") con los dedos entrando. Q3 1,5 s.
- Q4 arranca en "Darío, cargale veinte."; Q4b primer plano del rollo frenado por el pie de Darío en "Hay."; Pedido ✓
  1,3 s; panel de la semana 1,6 s; cierre con la cara arriba, tarjeta en 960 y línea chica en 1420 ("Un sistema que
  avisa antes de que se acabe · scalerics.com"). Calendario MAYO 27 (miércoles 27/05/2026 → lunes 1/06/2026).
- Sonido: el rollo y su frenazo más arriba, sin marcha atrás, ring + vibra antes de la papelera, descarga en la montaña,
  limitador 0,75. medir.py: voz-resto mínimo +7,3 LU; tramos sin voz ≤ -32,4 LUFS.
