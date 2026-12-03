# dist-armado · notas del constructor (03-12)

Proyecto con la forma de dist-camion: todo sale de `node gen.mjs` (assets/tiempos3d.js, compositions/*.html, index.html,
assets/audio/mezcla.wav). La escena 3D entera está en `assets/tres.js` (se edita directo): utilidades, la oficina vidriada
de Rubén con el descanso y la escalera, la rotisería de Graciela, la vereda del Súper Héctor, el camión y la zorra de
dist-camion; la tablet (crearCel grande) de dist-vencido; y lo nuevo de este reel (el depósito de abajo con el portón del
muelle y la estantería del PASILLO 4, las cajas de ARROZ / ACEITE, los pallets de pedido, remitos, lector, cúter, botellas,
paquetes de arroz, la caja abierta, las pilas de la vereda). `assets/personajes.js` = el de dist-camion + **ELENCO.dario**
(nuevo, del `operario` de dice-cuarenta; la gorra la pone tres.js; parpadeo normal).

## Comandos (desde reels/dist-armado)
```
TOMAS="a b c" bash partes/reintentar.sh   # tomas Gemini (partes/lineas.tsv; lineas-r1.tsv: 06, 14, 15, 19b d/e/f)
bash partes/medir-tomas.sh                # recorta silencios a partes/rec/ y mide duración + "oyó:"
bash partes/procesar.sh                   # assets/voice/ desde las tomas elegidas (huecos y atempo)
node gen.mjs                              # todo; SINAUDIO=1 no rehace la mezcla; MEDIR=1 stems; LIMPIO=1 sin capa plana
python3 medir.py                          # voz contra resto por tramos de 0,5 s (después de MEDIR=1 node gen.mjs)
python3 medir-sfx.py assets/audio/mezcla.wav assets/audio/stem-voz.wav   # tramos sin voz (techo -31)
flock /tmp/hyperframes.lock node prev.mjs "t1,t2" renders/prev/x        # solo la capa 3D (acepta "t|cam;t|cam")
./snap.sh "t1,t2,…" nombre && ./hojas.sh renders/snap/nombre            # snapshots con el candado
flock /tmp/hyperframes.lock npx --yes hyperframes@0.8.206 check --json
flock /tmp/hyperframes.lock npx --yes hyperframes@0.8.206 render --workers 2 -o renders/dist-armado.mp4
bash paso10.sh                            # → renders/dist-armado-final.mp4
```
Portada: `LIMPIO=1 SINAUDIO=1 VER=cam:<px,py,pz,mx,my,mz,fov> node gen.mjs && FULL=1 flock /tmp/hyperframes.lock node prev.mjs 1.4 renders/prev/por`
→ `portada-src/fondo-limpio.png`; después `SINAUDIO=1 node gen.mjs` y, desde la raíz,
`flock /tmp/hyperframes.lock node herramientas/portada.mjs dist-armado` (la herramienta pide que exista el mp4 final aunque
use el fondo limpio: se le pasó uno provisorio y se borró).

## Voces (partes/procesar.sh) — elegidas por STT y duración, no escuchadas
Rubén **Algenib** · Darío **Schedar** · Graciela **Gacrux** · Héctor **Sadaltager** · cartel **Rasalgethi**.
r1 01-a (hueco 0,12, atempo 1,08) · d1 02-b · g1 03-a · g2 04-b · r2 05-c (hueco 0,2, atempo 1,07) · d2 06-d (la a/b/c
perdían el "todo") · d3 07-a (pausa "Cambiado. … Pero todo." 0,3 s) · h1 08-b (atempo 1,1) · h2 09-a · r3 10-c · h3 11-c ·
narrador 12-a (atempo 1,12) · d4 13-c · r4 14-d · g3 15-f · h4 16-c (dos huecos 0,13, atempo 1,1) · h5 17-c · r5 18-c ·
r6 19b-d ("Comentá: armado. Y te mando…", dos huecos, atempo 1,08). Callbacks con el mismo audio: r1, d1 (P1/Q3), g1
(P3/Q4), r3 (P5/Q5).
"oyó:" = guion salvo: **r4 "Ya lo vi."** (ninguna de las 6 tomas la entiende el STT: "sarubbi", "lobby", "Hobby"; la d
es la más pareja: escucharla), **g3 "Todo arroz."** (15-f la oye entera), **r6**: "Comenta armado … distribuidor" (con
atempo 1,12 oía "amado": quedó en 1,08), **h4** con los huecos más cortos oía "sigo todo": quedó en 0,13 s.

## Duración y planos (s)
**49,23 s** (más que los 45 del plan: la parte 1 tiene 11 parlamentos y las tomas de Algenib y Sadaltager son lentas;
se recortó lo que el plan permite sin tocar las pausas antes de los remates). Parte 1 0-21,63 · cartel 21,63-24,17 ·
parte 2 + cierre 24,17-49,23 = 25,1 s (51 %).
P1 0 el depósito desde adentro (DISTRIBUIDORAS + "Martes, 7:40."; Darío a la carrera con la zorra, los pallets, el camión
en el portón, Rubén chiquito en la baranda) → grúa continua hasta Rubén en 1,3 s · P1b 1,56 Darío de costado: "¡Todo,
jefe!" · P2 2,6 el PASILLO 4: ARROZ (B-2) y ACEITE (B-3) iguales, Darío lee el remito de GRACIELA (Arroz) y la mano agarra
la de B-3 sin mirar; rótulo "Arroz y aceite: la misma caja, estante de al lado" · P2b 3,98 las puertas del camión se cierran
y sale (los pallets ya adentro) · P3 4,64 pantalla partida (chip 11:20): Graciela con el cúter en la cinta / Rubén con el
celular · P3b 6,3 Graciela de frente con la botella: "Todo aceite." · P4 7,96 al pie de la escalera: "Darío. ¿Estaba
todo?" / "Todo, jefe." · P4b primer plano de Darío: "Cambiado. Pero todo." + rótulo de los pedidos cruzados · P5 la
vereda: Héctor sentado en las 10 cajas de arroz · P5r Rubén larga el aire (sorbo de mate) · P5h "Con descuento." · P5r2
"¿Descuento de qué?" · P5h2 "De no haberlo pedido." + rótulo de la plata · cartel "Un sistema / de armado / más tarde…" ·
Q1 24,17 (chip 7:20) Darío de perfil con la tablet en el antebrazo, escanea una de B-3 · Q1t la tablet en rojo ("ACEITE ·
No es de este pedido · Buscá en B-2") y "El de al lado." · Q1c las cajas de B-2 con el lector (1…5) · Q1d la tablet 6…10
de 10 ✓ · Q2 la tablet: "9 de 10 · Falta 1 caja", Cargar al camión con candado · Q2p el pallet de Héctor: entra la caja que
faltaba, bip · Q2t "10 de 10 · Pedido completo · Cargar ✓" · Q3 30,45 = P1 (mismo audio) · Q3c el celular de Rubén: 22 ·
22 ✓ · 2 atrapados, "Ya lo vi." · Q4i (chip 11:20) el remito 2318 en el celular de Graciela · Q4 "Rubén, me llegó todo." /
"Todo arroz." · Q5 Héctor junto al aceite con tilde: "Rubén, llegó todo. ¿Me hacés descuento?" · Q5r "¿Descuento de qué?"
· Q5h "De haberlo pedido." · Q5r2 "No." · Q5m el panel del mes (486 · 23 · 0 · $ 0) · C 45,44 Rubén a cámara en la
baranda, tarjeta ARMADO.

## Mezcla
TECHO por efecto -38 (antes del bus +6 y la ganancia a -14), cama +11 sobre su techo, la música se agacha 0,35 bajo la voz.
`MEDIR=1 node gen.mjs` + medir.py (final): mediana voz-resto 25,2 LU, mínimo +6,0 (4,5 s: el arranque de "Rubén, me llegó
todo." con el cúter y el camión que se va). Tramos sin voz máx -31,0 LUFS. mezcla.wav -14,2 LUFS, pico -3,0 dBFS.
Los pops de burbuja van a -45 (el de "No." se sacó: tapaba la palabra).

## Pasadas propias
- prev a-k (capa 3D): cámaras de P1 (el depósito: la escalera, el portón; Rubén pasó a la baranda izquierda para que entre
  con Darío), P1b (Darío de costado, la cabeza hacia Rubén), P2 (Darío de frente leyendo el remito, la caja de B-3 detrás),
  P4/P4b/P5r (los dos de frente a la cámara, no de nuca), P5/P5h (Héctor entero, la burbuja arriba), Q1 (de perfil:
  la tablet del lado de la cámara), por encima del hombro descartado (la cabeza tapaba todo) → insertos de la tablet
  (Q1t, Q1d, Q2, Q2t) y planos de las cajas (Q1c, Q2p); los pallets de la parte 2 bien armados (Graciela arroz, Héctor
  aceite); la caja abierta de la rotisería con el frente ARROZ en Q4; el celular de Graciela en la mano para el inserto;
  textos de la tablet que se salían ("9 de 10", "Cargar al camión" con el candado); la botella de "Todo aceite." al costado
  de la cara.
- pasa1 (snap cada 0,5 s desde 0,25, renders/snap/pasa1): P4 con Rubén cortado → cámara más atrás y centrada; P4b
  arrancaba con Darío de nuca → de frente toda la toma y más lejos (el rótulo de los cruces bajó a y 1560, ya no tapa la
  boca); P5r/P5r2 primeros planos demasiado cerca → más lejos; el cartel: "más tarde…" asomaba 0,3 s → el cartel dura 0,2 s
  más (P2 = P1 + narrador + 0,5) y el texto se va 0,36 s antes; Q3: la cabeza de Darío cruzaba abajo durante la grúa → la
  carrera de Darío más a la derecha (P1 y Q3) y en Q3 adelantada 0,7 s; Q4 el paquete de arroz más adentro; Q5 Héctor
  centrado. fix1-fix3: verificados esos tramos.
- `check --json`: 0 errores (warnings de lint/runtime/craft como en dist-camion).

## Portada
`portada-src/fondo-limpio.png` = la cámara del final de la grúa de P1 (t 1,45, LIMPIO): Rubén en la baranda con el mate,
mirando abajo. portada.json (copia de anotamelo): "Martes, 7:40." / "¿Está todo?" / DISTRIBUIDORAS. La portada.mjs encuadra
la cara de Rubén grande arriba.

## Dudoso / para los revisores
- 49,2 s: arriba de los ~48 que pedía el coordinador. Ya se recortó lo que el plan deja (P2 1,42 + P2b 0,66, Q2 2,35, el
  establecimiento de P3 0,3) sin tocar las pausas antes de "Todo aceite." (0,55), "Cambiado. Pero todo." (0,58 + la pausa
  interna 0,3) ni el alivio antes de "Con descuento.". Lo próximo, si hace falta: "Rubén, el arroz me lo quedo." como burbuja
  sin voz (plan) o atempo más alto en h1/h4 (Sadaltager es lento).
- Voces sin escuchar: r4 "Ya lo vi." (14-d, el STT no la entiende en ninguna toma), r6 "Comentá: armado." (que no suene
  "amado"), d2 "Todo, jefe." (06-d).
- El Ruso no aparece (el camión entra de culata por el portón: la cabina queda afuera); la bocina se oye.
- P1 cuadro 0: Darío grande de espaldas a la izquierda con la zorra, Rubén chico arriba (la grúa lo agranda en 1,3 s). Los
  remitos de la carrera cuelgan de las manos y casi no se ven en el plano abierto (se leen en P2 y P4b).
- P2: el remito "GRACIELA · Arroz 10x1 · x 10" se lee chico (Caveat ~40 px); la caja de ACEITE sale de B-3 por detrás de
  Darío, sin mirar.
- Q1c / Q2p: la cabeza o el brazo de Darío entran por el borde (el lector); los números se leen en los insertos de la tablet.
- Héctor sentado arriba del arroz: el brazo con el celular en la oreja tapa el celular (se entiende que habla por teléfono
  por el corte con Rubén al teléfono).
- Render final NO hecho (lo hace el coordinador con render + `bash paso10.sh`). La portada.mjs se corrió con un mp4
  provisorio de 2 s (borrado): volver a correrla después del render no cambia nada porque usa el fondo limpio.
