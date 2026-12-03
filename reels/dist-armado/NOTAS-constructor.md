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

## Corrección r1 (cierre, corrida 03-12 tarde)
Retomé la corrección que había quedado a medias (commits c657e6e9 / d72dc288: voces nuevas h1/h4/r3/r4, recortes de
tiempo, tres.js, cartel, chips, cierre, descripción, fuentes) y la terminé. Snapshots completos cada 0,5 s (renders/snap/c1
antes y c2 después), prev de cada tramo tocado, `check --json` 0 errores.

**Arte**
- A1 burbuja de Rubén en la grúa: ya estaba (`debajo()`: la burbuja sigue a la boca, debajo); verificado 0,25-1,55: la cara queda libre.
- A2 cartón GRACIELA espejado: ya estaba (rotación Y π); verificado t 0 y Q3.
- A3 manos de Graciela en la boca: **Graciela más alta (GRA_Y 0,12 → 0,27)**: las manos y el cúter quedan en la cinta, bajo el mentón (P3 y Q4); la cámara alta de P3/P3b ya estaba.
- M1 frentes ACEITE en P1: ya estaba (cajas de los pallets de la parte 1 con el frente al fondo).
- M2 gorra de Darío: **rehecha**: copa que tapa todo el pelo (se oculta el flequillo del peinado "corto", que asomaba como un bloque), ribete, botón y visera pegada al borde; el borde queda arriba de las cejas. Verificada de espaldas (P1), perfil (Q1) y frente (P4b). Ojo: el `mesh()` de tres.js ignora los args de escala: la gorra anterior usaba esa firma.
- M3 caja de B-3 en la mano + B-2 en cuadro: ya estaba (la caja sigue a la mano, al costado; plano abierto con B-2 y B-3).
- M4 camión vacío: ya estaba (pallets adentro, puertas, sale).
- M5 celular de Rubén en P3: **pasa a la mano izquierda (lado de cámara, lejos del monitor)** y el mate a la derecha; vale para P3, Q5r y Q5r2.
- M6 celular de Héctor: ya estaba (más grande, delante de la mano).
- M7 remito de canto en P4b: no se reproduce en los cuadros nuevos (10,35/10,40 planos).
- M8 iris: ya estaba (centro en la tablet, texto fuera antes, chip después).
- M9 Q1c / M10 Q2p: cámaras ya corregidas; **la mano que pone la caja que faltaba va arriba de la caja** (antes el brazo cruzaba delante del frente ACEITE).
- M11 "Todo arroz.": **paquete ×1,9 (era 1,55)**, al costado de la cara, ARROZ entero.
- M12 cierre: ya estaba (Rubén en el depósito, tarjeta bajada, sin franja vacía); **la línea final queda 2,05 s**.
- M13 remito de P2: ya estaba (×2,3, a la altura del pecho, mirándolo).
- B1 fantasma: ya estaba. B2: ya estaba. B3 pulgares: ya estaban ocultos. B5 rótulo incompleto: ya estaba. B6 sticker: ya estaba (más chico). B7 panel: ya estaba (cuentan juntos, cámara atrás). B8 tubo de luz: ya estaba. B9 mate: ya estaba.
- B10 rótulo de los cruces: lo mandé abajo (y 1765), pero `ponerGlobo` lo limita a la zona segura (borde de abajo 1650): sigue tapando la mitad de abajo de los remitos durante 1 s (el texto HÉCTOR/GRACIELA se ve antes y arriba). **Queda.**
- B4 cartel B-2 cortado en Q1t, B11 remitos chicos en P1: quedan (bajas).
- Textos ≥ 36 px: remito de Graciela (56/52 en el canvas) y línea final (50 px) ya estaban.

**Sonido**
- 1 duración: **44,73 s** (49,23 antes) con los recortes ya hechos; pausas de remates intactas (aceite 0,6 · cambiado 0,58+0,3 · descuento 0,5 · arroz 0,55 · No 0,36).
- 2 g2 a 0 dBFS: ya estaba (-3,5 dB). **h4 nueva (16b-d) también llega a 0 dBFS (5 muestras, viene de Gemini): -3 dB en la mezcla.**
- 3 r3 saturada: ya estaba (10-ruben-e, pico -0,7, flat 0).
- 4 r4: ya estaba ("Lo vi.", el STT la oye). 5 h1: ya estaba la toma sin "Rubén," (08b-d); **el STT sigue oyendo "quedó" en las 8 tomas (también en las que se pidió "QUÉ-do")**: no se pudo verificar sin escuchar.
- 6 cierre: 3,03 s. 7 Darío y "No." +2 dB: ya estaba. 8 pausa "Todo arroz." 0,55: ya estaba. 9 ruedas de la zorra: ya estaba. 10 whooshes con `vel` distinto: ya estaba.
- **Tramo sin voz de 31,5 s (remito de Graciela: noti + ding) en -30,9 → -31,1** (noti -46,5, ding -47).
- Medidas (mezcla.wav, MEDIR=1 + medir.py): mediana voz-resto 23,7 LU, mínimo +8,1; sin voz máx -31,1 LUFS; -14,2 LUFS.

**Guion**: 1/2 portada nueva (abajo); 3, 4, 5, 6, 9, 10, 11 ya estaban (r4 "Lo vi.", h1 y h4 sin "Rubén," y con la s, "Descuento a Héctor: 10 %", descripción, chip 7:40 en las dos partes). **Burbujas h1 y h4 corregidas al audio nuevo** ("El arroz / me lo quedo." · "Llegó todo. / ¿Me hacés descuento?"; seguían con "Rubén,"). 7 (Rubén más picante) y 13 quedan como estaban; 8 y 15 son de ideas.md/notificación (coordinador).

**Portada**: fondo limpio nuevo de P3b (t 6,75, cámara propia `40.55,2.0,1.4 → 40.45,1.15,-1.95`, fov 36): Graciela con la botella de ACEITE y la caja abierta en la mitad de arriba. "Martes, 11:20." / "Todo aceite." / DISTRIBUIDORAS, `separacion` 40.

**Planos (s)**: P1 0 · P1b 1,56 · P2 2,56 · P2b 3,76 · P3 4,26 · P3b 6,11 · P4 7,52 · P4b 10,34 · P5 13,68 · P5r 14,91 · P5h 15,41 ·
P5r2 16,33 · P5h2 17,52 · cartel 19,82 · Q1 22,21 · Q1t 22,78 · Q1c 24,0 · Q1d 24,69 · Q2 25,52 · Q2p 26,12 · Q2t 26,74 · Q3 27,29 ·
Q3c 29,75 · Q4i 31,13 · Q4 31,75 · Q5 34,94 · Q5r 37,09 · Q5h 38,28 · Q5r2 39,49 · Q5m 40,4 · C 41,7 · fin 44,73.
Parte 2 + cierre = 22,52 s (50 %).

**Render (03-12 tarde)**: `render --workers 2` 659 s (sin espera del candado) + paso10.sh. `renders/dist-armado-final.mp4` 44,78 s:
-14,1 LUFS integrado, true peak -3,0 dBFS (loudnorm lineal, offset +0,01), flat factor 0 (sin clipping); tramos sin voz máx
-31,0 LUFS (31,5 s); voz-resto mínimo +8,1 LU, mediana 23,7 (sobre la mezcla). Hoja `renders/hoja.png` revisada.
Portada corrida con el mp4 final: la tilde ya no pisa la chica; todo entre y 285 y 1635 salvo el pelo de Graciela arriba.
**Para escuchar (no verificable por STT):** h1 "me lo quedo" (el STT dice "quedó" en todas las tomas), r4 "Lo vi.", r6 "armado".

## Corrección r2 (03-12 noche)
**Arte**
- M1 P2: cámara nueva (fov 66, mira 0,2 m más a la derecha): Darío entero, remito ×1,95 a la altura de la mano ("GRACIELA" entero), B-3 y PASILLO 4 enteros.
- M2: la caja de B-3 sigue a la mano agarrada por el costado y sale en arco hacia la cámara (0,2 m) antes de bajar: no atraviesa la vecina.
- M3: sin sorbo (el mate queda quieto en la mano, Rubén larga el aire); también se sacó el sfx del sorbo.
- M4 visera: 15 % más larga, inclinada 0,26 rad (~15°) hacia abajo, centrada: de frente se ve la cara de arriba (verificada en 1,8 · 3,0 · 11,5).
- M5 Q2p: cámara más baja y más atrás: ni oreja ni ojo; queda el brazo poniendo la caja.
- M6 Q4: la caja de arroz llena (dos capas de 4 × 4 paquetes, la de arriba asoma); Graciela 7 cm más atrás.
- M7 + guion M1: almanaque "DICIEMBRE · 1" (martes 1-12-2026, el panel dice Noviembre = mes cerrado); push-in al monitor (0,78 → 0,82 del ancho) corrido para que el almanaque entre entero. La franja del escritorio abajo queda (~18 %): el monitor es apaisado; más zoom corta el almanaque o el monitor.
- BAJAS: chip "Súper Héctor" en P5 y Q5; "2" atrapados en verde (celular de Rubén y tablet); camión arranca 0,14 s después del cierre (antes 0,22) y más rápido; "10 cajas" 66 px, nombre del cliente de la tablet 70 px; portada con el fondo más abajo (el sello no pisa el pelo, el ACEITE de la caja queda detrás de la grande).
- Quedan: B3 (nuca de Rubén en el borde en P4), B4 (rótulo de cruces sobre los remitos), B5 (celular de Rubén cerca del borde), B6-B8, B10.
**Sonido**
- M (g2, h4): g2, h4 y h1 ahora con `volume=-3dB,adeclip` en procesar.sh (el pico baja ANTES del compresor) y ganancia en la mezcla g2 +0,7, h4 +1. Por línea (mezcla.wav): g2 -13,5 / g3 -13,1 · h4 -13,6 / h5 -13,0 LUFS.
- Pop de la burbuja de "Todo arroz." sacado. Pasos de Darío en Q3.
**Guion**
- M2: "Lo vi." → **"Lo vi. Antes que el camión."** (14c-ruben-c, Algenib, pausa interna 0,18; STT: "lo vi antes que el camión"). Burbuja "Lo vi. Antes / que el camión.".
- M3: h1 → **"Me quedo con el arroz."** (08c-hector-b; STT: "me quedo con el arroz" en las 3 tomas). Burbuja y guion.txt al día.
**Duración 45,63 s** (+0,9 por las dos líneas nuevas). Parte 2 + cierre 23,13 s (51 %).
Planos: P2 2,56 · P2b 3,76 · P3 4,26 · P3b 6,11 · P4 7,52 · P4b 10,34 · P5 13,68 · P5r 15,2 · P5h 15,7 · P5r2 16,62 · P5h2 17,81 · cartel 20,11 ·
Q1 22,5 · Q1t 23,07 · Q1c 24,29 · Q1d 24,98 · Q2 25,81 · Q2p 26,41 · Q2t 27,03 · Q3 27,58 · Q3c 30,04 · Q4i 32,04 · Q4 32,66 · Q5 35,85 ·
Q5r 38,0 · Q5h 39,19 · Q5r2 40,4 · Q5m 41,31 · C 42,61.
**Render r2**: 616 s + paso10. `renders/dist-armado-final.mp4` 45,67 s · -14,1 LUFS · pico -2,7 dBFS · flat 0 · sin voz máx -31,2 · voz-resto mín +13,0 LU (mezcla). `check` 0 errores; snapshots `renders/snap/c3` y prev r2a-r2f revisados; portada corrida (el sello roza el borde de arriba del pelo).

## Retoque r3 (03-12 noche)
- Q2p: la cabeza de Darío se oculta solo en ese inserto (`dario.cabeza.visible = pa !== "Q2p"`): quedan el brazo y la caja. Asoma una punta verde del cuello en el borde izquierdo arriba (~10 px).
- P2: cámara fov 72 con el cartel PASILLO 4 entero; el rótulo del pasillo bajó a y 500 para no taparlo.
- fuentes.md sin sorbo.wav.
- Render 580 s + paso10: 45,67 s · -14,1 LUFS · pico -2,7 dBFS · sin voz máx -31,2 · check 0 errores. Cuadros del mp4 a 26,5 / 26,8 y cuadro por cuadro en la entrada (26,30-26,57) y la salida (26,90-27,17) de Q2p: limpios.
