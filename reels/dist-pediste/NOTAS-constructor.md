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

## Ronda 3 de corrección (13-12, sobre revision-arte-r2 y revision-sonido-guion-r2)
**45,97 s** (45,9667). Parte 1 0-23,78 · cartel 23,78-25,40 · parte 2 + cierre 25,40-45,97 = 20,57 s (44,7 %; 48,3 % con
el cartel) · cierre 42,76 (3,21 s; "Comentá REPONER" 43,07; línea chica 44,52; 0,3 s de aire después de la última sílaba).
Sin render (lo hace el coordinador). Sin voces nuevas. `check`: 0 errores. medir.py: voz-resto mínimo +14,0 LU (mediana
+24,3); medir-sfx.py: tramos sin voz ≤ -32,4 LUFS; mezcla.wav -14,0 LUFS, pico -2,0 dBFS.
Beats: n1 0,12 · P1i 1,27 · P1v 2,12 · r2 2,79 · P1b 4,42 (d3 4,62, frena 4,72) · P2 5,18 · P2d 6,33 · P2n 7,54 · P2t 9,13
· P4 10,45 (h7 10,60) · P4r 13,24 (r8 13,76) · P4c 15,03 · ring 16,73 · P5r 16,77 (p9 17,12) · PO 17,70 (órdenes 17,82 /
17,98 / 18,14) · P5n 19,86 (r10 20,40) · P5 22,28 (rótulo 22,36) · cartel 23,78 · Q1 25,40 · Q1i 25,73 (r11 26,03,
Aprobar 27,66, Enviada 27,86) · Q2 29,16 (n12 29,21) · Q2d 30,60 (d13 30,66) · Q2f 31,82 (r14 31,92, índices 32,12) · Q3
33,77 (aceite 34,17 ✓ 34,42, recibida 34,67) · Q4 35,67 (r2b 35,82) · Q4b 37,40 (frena 37,65, d15 37,71) · Q4c 38,48
(Pedido ✓ 38,53) · Q5 39,83 (r16 39,93) · Q5i 40,08 · Q5b 41,68 · C 42,76 (r17 42,82).
- **Voces (procesar.sh, sin tomas nuevas):** r2 con 0,25 s entre "Darío," y "cargale veinte." (`acorta r2 0 0.3`; P1 y Q4);
  r10 con ~0,5 s entre "No." y "Es un equipo." (`acorta r10 0 0.48`). Corrección de lo que decían estas notas: n1 va a
  ×1,28 y p9 (la papelera) a ×1,3 (la más acelerada: escucharla); en r2 el silencio interno de r10 era ~0,85 s, no 0,45.
  `partes/rec/medidas.tsv` no tiene las filas de 02-ruben-c/d/e: están en `partes/tmp/voces-r2.log`.
- **M1/M2 (15,03-22,28):** ya no hay un plano de 6 s. P4c "Y el stock lo lleva Héctor." (1,74 s, sin las órdenes encima)
  → suena el celular (pre-roll 0,35 s) → P5r Rubén con "Papelera · llamando…" (0,93 s) → **PO**, inserto nuevo sobre
  "tres pedidos iguales. ¿Es un error?": Nico y Darío de frente y las tres órdenes "200 fardos de papel · Enviado"
  (las tres juntas 18,14-19,86 = 1,72 s) → **P5n**, primer plano de Rubén con push-in (2,42 s): pausa 0,54, "No.", ~0,5,
  "Es un equipo." con la burbuja ARRIBA de la cabeza y con cola (la cara baja en el cuadro).
- **M3:** −0,85 s en el tramo de las órdenes y el ring, −0,28 en r10, −0,31 en cada "Darío, cargale veinte."; +0,12 para
  que Rubén no pise a Nico (B4: 0,2 s entre líneas); Q3 pasa de 1,5 a 1,9 s; +0,2 s de cola (B3).
- **Arte 1 (Q2, 29,16-31,82):** planos sueltos. Q2 = Rubén + Nico separados (Nico en x 0,86), sin Darío; **Q2d** = plano
  corto de Darío solo en su línea (30,60-31,82), con la burbuja arriba y cola, el índice que empieza a subir. La cámara
  de Q2 más baja y apuntando arriba: el frente del escritorio empieza en y ≈ 1630.
- **Arte 2 (0,12-2,79):** chip de un renglón ("Lunes 1, 8:00 · Primera semana del mes", y 214-300) para que la burbuja de
  Nico suba (y ≈ 330-540) con cola a su cabeza; la cara queda libre. Nico entra desde más adentro (entero en el cuadro 0).
- **Arte 3 (Q2f, 31,82-33,77):** otra puesta: la cara de Rubén entera arriba (boca libre), la burbuja arriba con cola
  (72 px), el celular grande debajo de la cara (escala 2,8; pantalla "En camino" compacta) y dos índices que entran de
  los costados (`crearDedo`: Nico manga verde por la derecha 32,12, Darío manga navy por la izquierda 32,24). Nico y
  Darío no están en el plano (solo sus manos); sin el talonario en primer término. El celular apoya en el escritorio.
- **Arte 5 (22,28-23,78):** cámara más baja y gran angular (fov 66): la cara de Rubén en y ≈ 1300-1420; el rollo de
  arriba agrandado (×3,2) y a la vista sobre la pila; rótulo "600 fardos · $ 630.000 parados" en y ≈ 590-820; chip en 64.
- **Arte 6 (Q5i, 40,08-41,68):** en el inserto la burbuja muestra solo la frase que suena ("Quince empleados." y después
  "Y nadie se tiene que acordar.", `GL.r16b`): no tapa "Primera semana".
- **Arte 7:** Q3 (33,77-35,67) con push-in hasta que el monitor va de borde a borde (filas más grandes: renglones chicos
  ≥ 40 px), el rótulo verde arriba (y ≈ 260-440) y la tarjeta "Papelera · orden 0412 · 200 fardos · recibida ✓" abajo
  (34,67); sin el reloj. B5: el aceite dice "2 días" → "En camino · viernes" (también en fuentes.md).
- **Arte 8:** CAM0 más atrás y más de frente (Darío entero en P1, P1v, Q4 y Q4c); "Hay." con cola a Darío; en Q4 el
  rótulo del cuadro 0 en verde ("PAPEL HIGIÉNICO · 215", 35,67-37,40) y un fardo abierto con rollos sueltos en el piso
  del primer término, de donde sale el rollo que frena Darío. "No hay." (4,62-5,18) con cola hacia arriba a la izquierda.
- **BAJA:** monitor prendido con el panel en Q1/Q2 (el papel pasa de "Aprobar" a "En camino" al aprobar); Héctor sin el
  parpadeo del arranque; cartel "PAPEL HIGIÉNICO · A-4" oculto en Q5/Q5b/C; en el cierre el mate queda detrás de la
  tarjeta; inserto del celular de Nico con "Entrega: hoy" y botón "Cargar pedido"; contraplano de Nico más centrado; sin
  el camión (ni visual ni sonido); chip de la parte 2 "Miércoles, 9:00. · Con el sistema" (B7); guion.txt con el
  encabezado al día (B9).
- **No tocado:** B1 (los frenazos del rollo siguen bajos), B6, B8, arte 12 (manos del triángulo) y 13 (el hueco del
  rack en el cuadro 0).
- **Portada:** el cuadro del triángulo no cambió de encuadre; `t` pasó de 10,3 a 10,1 (el triángulo ahora es 9,13-10,45).
- Pasadas: renders/prev/r3a y r3b (solo 3D), renders/snap/r3c (zonas tocadas), **r3d (todo cada 0,5 s)** y r3e. En r3d
  no quedó nada cortado ni pisado; lo corregido entre pasadas: PO con las cabezas cortadas por los bordes y las tarjetas
  sobre los mentones (cámara más atrás), P5n con la cara demasiado abajo, Q2d con la burbuja baja, Q2f con el celular
  tapando la boca / chico / dedos sobre el texto, chip de la montaña sobre el rollo, fardo del primer término cortado.

## Arreglo puntual (13-12, sobre revision-arte-r3 y revision-sonido-guion-r3)
Sin cambios de tiempos ni de duración (**45,9667 s**, mismos beats de `assets/tiempos3d.js`) ni de encuadres. Sin render.
`check`: 0 errores. medir.py: voz-resto mínimo +14,0 LU (mediana +24,0); medir-sfx.py: tramos sin voz ≤ -32,4 LUFS;
mezcla.wav -14,0 LUFS. Snapshots: renders/snap/ap0 (antes), ap1-ap3 (zonas tocadas), ap4 (repaso de todo el reel).
- **Arte M1 (31,82-33,77):** pantalla "En camino" del celular: "En camino" a 72 px y tilde más chica (aire de ~30 px de
  lienzo); "fardos" a 24 px del "200" (medido con measureText).
- **Arte M2 (17,70-19,86):** en PO Nico ya no tiene el celular en la mano; las tres tarjetas bajan 66 px (1186 + i·166):
  tapan los zapatos; "Enviado" a 48 px en navy sobre la píldora crema (tarjetas 32 px más anchas).
- **Sonido B3 (34,67-35,67):** tarjeta "Papelera · orden 0412 · 200 fardos · confirmada ✓" (tarjeta de 1000 px).
- **Arte B1 (6,38-7,54):** burbuja de Darío 50 px más arriba (minY 200): la cola se ve entera. **B2 (7,76-9,13):** burbuja
  de Nico 50 px más arriba y con cola corta hacia su cabeza (`GL.n6.userData.colaMin`, solo esa burbuja: va corrida de
  costado y antes iba sin cola). **B8 (40,08-41,68):** las dos burbujas del inserto de la semana con cola hacia Rubén.
- **Arte B3 (16,77-22,28):** "altavoz" a 104 px de lienzo (≈ 32 px en el cuadro; "En llamada" 78). **B9 (22,0-22,28):**
  Rubén ya no baja los párpados al terminar "Es un equipo." (abiertos 0,85 hasta el corte).
- **Sonido B1:** los frenazos del rollo en 4,56 y 37,60, a -34 (`extra: 4` sobre el techo general de -38; +6 dB en el stem
  contra r3). **B2:** el pop de cada orden (17,85 / 18,01 / 18,17) a -36 (+5-6 dB en el stem).
- **Documentación:** guion.txt (Q4 sin el camión, "confirmada"); fuentes.md (B5: venta a $ 1.500 → 208 fardos = $ 312.000 ≤
  215; `bsb-ring.wav` = "Phone Ring #5", BigSoundBank #0375, CC0 1.0, mismo md5 que en dist-camion; camión y marcha atrás
  anotados como que ya no suenan).
- **No tocado:** arte B4-B7, B10, B11; sonido B4, B6, B8 (nadie escuchó las voces al oído; r17 a ×1,24).
