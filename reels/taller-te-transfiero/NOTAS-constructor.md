# taller-te-transfiero · notas del constructor (10-12)

Proyecto con la forma de taller-filtro: todo sale de `node gen.mjs` (assets/tiempos3d.js, compositions/*.html, index.html,
assets/audio/mezcla.wav). La escena 3D entera está en `assets/tres.js`: utilidades, auto, taller "Mecánica Óscar", elevador,
banco, estantería (sin la caja protagonista), manos de inserto, tarjetas pegadas a la cámara, globos en dos tiempos y cámara
Catmull-Rom copiados de reels/taller-filtro; lo nuevo (llave con llavero de cartón, pizarra "ME TRANSFIEREN", pantallas,
libreta, furgón, poses y planos) armado desde `partes/tmp/nuevo-mundo.js` y `partes/tmp/nuevo-escena.js` (ya no hace falta
volver a usarlos: editar `assets/tres.js` directo). `assets/personajes.js` = el de reels/taller-el-lunes (el linaje de los
talleres: Óscar con `mejillasBajas`, Daniel, Graciela) + `ELENCO.hugo` (nuevo: proveedor de repuestos, flaco y alto, canoso
de costados, bigote gris, camisa gris clara con cuello navy).

## Comandos (desde reels/taller-te-transfiero)
```
LINEAS=partes/lineas-gen.tsv TOMAS="a b c" bash partes/reintentar.sh    # tomas Gemini (16 líneas × 3)
bash partes/medir-tomas.sh       # recorta silencios a partes/rec/ y mide "oyó:" (partes/rec/medidas.tsv)
bash partes/procesar.sh          # assets/voice/ desde las tomas elegidas
node gen.mjs                     # todo; SINAUDIO=1 no rehace la mezcla; MEDIR=1 stems; LIMPIO=1 / VER=portada
python3 medir.py                 # voz contra resto por tramos de 0,5 s (después de MEDIR=1 node gen.mjs)
python3 medir-sfx.py renders/taller-te-transfiero-final.mp4 assets/audio/stem-voz.wav   # tramos sin voz (techo -31)
./snap.sh "t1,t2,…" nombre && ./hojas.sh renders/snap/nombre   # snapshots con el candado
./pv.sh "t1,t2,…" nombre          # solo la capa 3D (prev.mjs con el candado)
flock /tmp/hyperframes.lock npx --yes hyperframes@0.8.206 check --json
flock /tmp/hyperframes.lock npx --yes hyperframes@0.8.206 render --workers 2 -o renders/taller-te-transfiero.mp4
bash paso10.sh                    # paso 10 (loudnorm en dos pasadas) → renders/taller-te-transfiero-final.mp4
```
Portada: `portada-src/fondo-limpio.png` ya está (VER=portada LIMPIO=1, t 4,0: Walter tira del cartón SBC 4127, Óscar no
suelta la llave). `node herramientas/portada.mjs taller-te-transfiero` (desde la raíz, con el candado) pide el mp4 final en
`origin/reel/taller-te-transfiero`: correrla después del push de la rama. chica "Viernes, 18:30." · grande "¡Te transfiero!"
· sello TALLERES.

## Voces (partes/procesar.sh; "oyó:" en partes/rec/medidas.tsv; elegidas por STT y duración, no escuchadas con oído humano)
Óscar Charon · Walter Umbriel · Maxi Puck · Graciela Gacrux · Daniel Schedar · Hugo Sadachbia (nuevo) · narrador Rasalgethi
(reusado de contable-honorarios, "Un cobro automático más tarde."). w1 01-a · o2 02-c ×1,06 · w3 03-a (la b duraba 0,48 s:
descartada) · o4 04-c (pausa "Nada." 0,3; o4b = "Andá con cuidado." recortado de la misma toma para Q1) · g5 05-b (el STT
oye "en la noche") · d6 06-c (sin el click inicial) · m7 07-a · o8 08-b · h9 09-b ×1,04 (el STT oye "Buscar son 64000":
revisar con oído que diga "Óscar") · o10 10-b (el remate, +2 dB en la mezcla) · h11 11-a · o13 13-a · d14 14-c · o15 15-b
(pausa 0,32) · h16 16-a · o17 17-c ×1,05.

## Duración y planos (s): 52,07
Parte 1 0-25,51 · cartel 25,51-27,79 · parte 2 27,79-48,57 · cierre 48,57-52,07 (COBRO 48,95; línea chica 50,47).
Parte 2 + cierre 24,28 s (47 %; con el cartel 51 %). Más largo que los ~45 s del plan: las tomas salieron largas y cada
beat de la parte 1 quedó con su plano. Si hay que recortar: el plano del auto que se va (P2a, 0,72 s), la pausa del
rótulo de la cuenta (P4h, 1,25 s) y el plano de Graciela en la silla (Q2, 1,15 s).
P1 0 (TALLERES MECÁNICOS + "Viernes, 18:30.", plano a dos con el auto atrás) · P1k 3,79 (inserto de las manos: Walter agarra
el cartón 3,89, tironcito, Óscar suelta 4,61) · P1r 4,83 ("Nada. Andá con cuidado.", Walter vuelve la mano y se va) · P2a
6,69 (el auto sale por el portón, bocinazo) · P2b/d/f la pizarra (Maxi escribe Walter 7,49, Graciela 9,29, Daniel 10,86,
Sergio 11,36, TOTAL 11,86, rótulo $ 38.600 12,16) · P2c 8,04 Graciela en la vereda · P2e 9,84 Daniel · P3 13,41 (sábado,
Maxi con el mate) · P3i 14,88 (la app del banco, tres tirones) · P3o 16,08 ("Está cargando.") · P4 17,28 (lunes, Hugo entra,
el furgón REPUESTOS) · P4h 18,03 (factura, rótulo 19,13, paneo a la pizarra 20,38-21,0) · P4o 21,16 ("Te transfiero.") · P4l
22,4 · P4i 22,82 (la libreta, escribe "5. Óscar") · P4u 23,77 ("Sos el quinto hoy.") · cartel · Q1 27,79 · Q1t 28,14 (toca
"Cerrar orden" 28,56) · Q1b 28,99 · Q1w 31,13 (Pagar 31,83, Pago recibido 32,13) · Q1p 32,58 (Pagado ✓) · Q1k 33,33 (la
llave pasa de una) · Q1r 34,13 · Q2 34,87 (Graciela paga en la silla) · Q2d 36,02 (recordatorio a Daniel, paga 37,38) · Q3
38,0 · Q3t 39,44 (panel Por cobrar, $ 0 en 40,74) · Q3b 41,56 (Maxi borra la pizarra) · Q4 42,34 · Q4n 45,42 (le llega a
Hugo) · Q4h 46,2 ("¿Ya? Sos el primero.") · Q4l 47,87 (tacha "Óscar") · C 48,57.

## Mezcla
Como taller-filtro (TECHO -38 antes del bus +6, CAMA +9, HUECO_K 0,42). `MEDIR=1 node gen.mjs` + medir.py: mediana
voz-resto 22,9 LU, mínimo +7,1 LU en tramos con voz (ventanas pareadas). medir-sfx.py sobre el mp4 final: la bocina
(7,0 s) y el ding de "Pagado" (32,5-33,0) daban -30,7/-30,9 sin voz → -2 y -2,5 dB, remux del audio sobre el mismo video
(`-c:v copy`) y paso10 otra vez: máximo sin voz -31,1 LUFS. Final -14,0 LUFS, pico -2,6 dBFS, 52,07 s.

**Render de prueba (r0):** 1 render, 29 min 26 s (1562 cuadros, 2 workers, SwiftShader). `renders/taller-te-transfiero-final.mp4`
es el de la revisión: hecho después de las dos pasadas, con la mezcla corregida remuxada.

## Pasadas propias
- Armado (pv.sh a-j): los personajes miden ~1,4 m (cabezas a 1,15-1,2 m): las cámaras de primer plano miraban a 1,5 y
  cortaban las caras → todas recalculadas (CAM_O/O2/H/C/Q3); el punto de la llave estaba a la altura de las cabezas →
  0,84; Walter y Óscar quedaban a 1,4 m y las manos no se tocaban → 1,0 m; la silla de Graciela aparecía en P1 y P4 → solo
  en Q2; la morsa del banco tapaba la tablet → tablet corrida; Hugo y el primer plano de Óscar quedaban de espaldas o de
  perfil (mirar() les giraba la cabeza al otro) → cheat a cámara y giro de cabeza limitado; la carpeta de Hugo atravesaba
  el cuerpo → sacada.
- Pasada 1 (snap p1, cada 0,5 s desde 0): "Te transfiero." se metía debajo de TALLERES MECÁNICOS → minY 560; el cartón de la
  llave tapaba la mano de Walter → más chico y menos adelante; Graciela y Daniel saludaban con la mano en la cabeza → mano al
  costado; las burbujas de la vereda pisaban el pelo → más arriba y cámara más alta; el celular no se veía en las manos (P3o,
  Q1, Q2) → adelante y arriba; Óscar sonreía en "Está cargando." → seco; "Tu auto está pronto" pisaba el tilde → medido; el
  panel Por cobrar cortado y con una cara a medias arriba → inserto con camPantalla y la línea de abajo sacada; manos de
  inserto demasiado grandes (libreta, celulares) → más chicas.
- Pasada 2 (snap p2, cada 0,5 s desde 0,25): la mano de Walter quedaba estirada después de agarrar la llave (P1r, Q1r) →
  vuelve al cuerpo; Hugo de espaldas en P4h/Q4 → cheat 0,75; "Sos el quinto hoy." y "Te transfiero." (P4o) tapaban la
  frente → cámaras más altas (CAM_H, CAM_O2); la guía del rótulo caía sobre el 7 de "$ 71.800" → apunta al pie del total.
- `check --json`: ok, 0 errores.

## Lo que queda dudoso (para los revisores)
- Maxi escribe parado delante de la pizarra: mientras escribe tapa la parte de los montos (P2b, P2d; se ve todo en P2f y
  en P3). Alternativa si molesta: inserto de mano con marcador.
- El inserto del tironcito (P1k) usa las manos reales de los personajes: se lee el cartón SBC 4127 en la mano de Walter y
  el puño de Óscar, pero la llave queda medio detrás del puño.
- Manos de inserto (pulgar en la app, dedo en "Pagar", la libreta) con el dedo grande: se leen como manos pero son toscas.
- Q1t: arriba de la tablet asoma la pizarra con los montos de la parte 1 (en la parte 2 la pizarra sigue llena hasta que
  Maxi la borra en Q3b: es la del "antes").
- Duración 52 s (plan ~45-48).
- Voces sin oído humano; h9 ("Óscar, son…") el STT la transcribe "Buscar son".

## Corrección r1 (10-12, sobre revision-arte-r1.md, revision-sonido-r1.md y revision-guion-r1.md + decisiones del coordinador)
Duración 52,07 → **49,0 s** (parte 1 0-24,07 · cartel 24,07-26,33 · parte 2 26,33-46,07 · cierre 46,07-49,0, 2,93 s).
- Tironcito (arte 1, guion 1, guion 6): la llave, el piolín y el cartón son un solo objeto (`ponerLlave` ata el piolín
  al aro y al agujero después de ubicar las piezas: no hay saltos). Inserto P1k/Q1k con dos manos de inserto enfrentadas
  (Walter desde la izquierda con el cartón, Óscar desde la derecha con la llave), sin personajes en cuadro (no asoma la
  cabeza de Óscar); el piolín tenso entre los pulgares, Walter tira en pulsos, Óscar suelta y la llave cae colgando del
  cartón. En el plano a dos las manos quedan a ~20 cm (no un apretón) y el cartón pasa de colgar de la llave a la mano de
  Walter sin teletransporte. Q1k: la mano de Óscar entra con la llave y la deja de una; corte al plano a dos apenas pasa
  (arte 15). Portada rehecha con esa toma (Walter entero, cartón legible).
- Dedo de la tablet (arte 2): mano con antebrazo que entra por la derecha y adelante; la punta del índice sobre "Cerrar
  orden" (`tocar()` ubica la punta exacta).
- Notificación de Hugo (arte 3): "Transferencia / recibida ✓" en dos renglones, mano que sostiene el celular, 1,2 s quieta.
- Globos fantasma (arte 4): sacados todos los globos que seguían en el plano siguiente.
- Q4 (arte 5): Óscar tiene el celular en la mano izquierda (del lado de cámara), no agarra la factura; inserto Q4t de su
  celular con el dedo tocando "Confirmar" → "Enviado ✓" mientras dice "Te transfiero.".
- Manos de inserto (arte 6): todas con antebrazo; el dedo tira de verdad sobre la pantalla en la app (tres tirones), toca
  "Pagar" (Walter, Daniel) y "Confirmar"; una mano sostiene cada celular desde abajo; la birome en la mano con la punta
  sobre el renglón 5 al escribir y al tachar (no tapa los otros renglones).
- Pizarra (arte 7, guion 3): en la parte 2 solo tiene el título viejo "ME TRANSFIEREN" y en Q3b Maxi lo borra con la manga.
- Panel "Por cobrar" (arte 8, guion 4): el total baja con cada tilde con las sumas reales 71.800 → 53.400 → 44.200 →
  12.700 → 0; el globo arriba de la tablet; la tablet más arriba de las manos.
- App del banco (arte 9, guion 9): hora 10:00, "Proveedor −$ 12.400" alineado, renglones ≥ 36 px, circulito más grande,
  celular más grande. Todos los celulares con la hora de su escena (10:00 sábado, 18:31 viernes, 9:01 lunes) y textos ≥ 36 px.
- Recordatorio de Daniel (arte 10): hora 10:00, renglones cortados antes; el inserto ahora es en la vereda con su camioneta
  atrás (el sábado), el globo arriba del celular.
- WhatsApp de Walter (arte 11): celular ≥ 65 % del ancho, textos ≥ 38 px, "Pago recibido ✓" 0,8 s.
- Maxi y la pizarra (arte 12): Maxi ya no tapa: la escritura es un plano de la pizarra con la mano de Maxi (inserto) y el
  marcador sobre la letra; el renglón entero en cuadro (montos al lado de los nombres); P2f se abre a la pizarra entera
  con el rótulo.
- Maxi cortado (arte 13): cámara corrida en P3/Q3.
- Graciela en la silla (arte 14): plano sacado (pasa a "Pagado" en el panel).
- BAJA: paneo de vuelta (18) sin el parpadeo (corta en la pizarra); "ME TRANSFIEREN" de la libreta dentro de la hoja (19);
  línea chica del cierre a 1430 px y más grande (20, guion 13); sin el plano del auto que se va (17) ni el de Hugo entrando.
- Contraplano de Óscar en "Dieciocho mil cuatrocientos." (sonido 10): P1o.
- Voces: h9 = 09-hugo-e (el STT oye "Óscar son 64000"; la c daba "64 coma" procesada), o13 = 13-oscar-f ("llegó el celular"),
  g5 = 05-graciela-e ("a la noche"), w1 cortado en 0,84 s (sin la vocal de cola); o2 ×1,12, o4/d14/o15/h16/m7 ×1,05,
  o17 ×1,1 para bajar la duración. Niveles: d6, o4, o4b, d14 +1,5 dB; h11 -1 dB (sonido 11).
- Cartel nuevo (guion 7): "Un link de pago más tarde…", toma nueva de Rasalgethi (12-narrador-e, ×1,15).
- Rótulo de plata (guion 2): "De esto, $ 38.600 son repuestos que le debés al proveedor"; descripcion.txt igual y sin
  prometer que una transferencia común se marca sola (el pago con link se marca solo; la transferencia lleva la referencia).
- Sonido: borrado con roce de manga (k-cloth) en vez de marcador (7); sin el ding de la libreta (8); motor de la camioneta
  de Daniel (9); birome +4 dB (4); whoosh en el salto al sábado (5); sin ding/vibración/whoosh pisando la cola de "Te
  transfiero." en Q4. Mezcla: la cama baja más bajo la voz (duck 0,2 → 0,5) y CAMA 9 → 7,5: mínimo voz-resto 7,0 LU,
  mediana 28,5.
- No hecho: montos de mano de obra (guion 11, opcional); "delanteros" en la tablet (guion 14); cartel MECÁNICA ÓSCAR cortado
  en P4/Q4 (arte 21); plano final de P4 (arte 22).
**Render r1 (para la revisión r2):** 24 min 55 s (1470 cuadros, 2 workers); paso10 → `renders/r2/taller-te-transfiero-final.mp4`: 49,00 s,
-14,0 LUFS, pico -2,9 dBFS, máximo sin voz -32,6 LUFS (medir-sfx.py), voz-resto mínimo 7,0 LU (medir.py). Pasada propia: cuadros
cada 0,5 s del mp4 (`renders/qa-r1/h*.png`) y 36 cortes a 30 fps (`renders/qa-r1/cortes0..2.png`): sin globos fantasma ni
saltos de la llave.

## Corrección r2 (revision-arte-r2.md, revision-sonido-guion-r2.md)
- ALTA 1 (dedos sueltos en los insertos de pantalla): sin dedos 3D. Un círculo verde pulsa sobre el botón (Pagar,
  Transferir, Cerrar orden, el pulgar en el banco) y el celular lo sostiene la mano de siempre.
- ALTA 2 (brazo-tubo de Maxi): la pizarra la escribe el marcador solo (inserto, escala 1,6, punta sobre la letra); cada
  renglón se revela detrás de la punta y el renglón siguiente arranca recién cuando el anterior terminó. El borrado es con
  un borrador (objeto nuevo), sin mano.
- ALTA 3 (dedos de Óscar atravesando el celular en P3): el celular adelante de las manos (inclinado, 8 cm hacia cámara).
- ALTA 4 (Q1k, el cartón flotando): Q1k sacado; la llave pasa en el plano a dos (Q1r), con las manos a ~30 cm.
- MEDIA: cartel MECÁNICA ÓSCAR fuera (no se ve cortado); Hugo con el celular en la mano en Q4h; panel "Por cobrar" en la
  tablet del atril (sin cara cortada ni manos), globo arriba, montos cada 0,35 s con el push-in terminado; rótulo $38.600
  1,45 s; d14 = 14-daniel-b (+1,5 dB); m7 = 07-maxi-b ("jefe transfirieron"); o17 con 0,24 s de aire (para quedar ≤ 49,5 s
  con el cierre ~3 s); tachado de "Óscar" completo ~0,4 s y visible ~0,65 s.
- BAJA: P1k más cerca; sin rayas en la pizarra borrada; globo de Q4t más arriba (no tapa la hora); guion.txt actualizado;
  portada zoom 1.25 foco 55 %.
- Duración: 49,4 s (P1 23,89 · P2 26,15 · cierre 46,35, 3,05 s · parte 2 47 %).

## Corrección r3 (revision-arte-r3.md, revision-sonido-guion-r3.md) · sin render ni commit
Duración 49,4 → **49,8 s** (P1 23,89 · P2 26,15 sin cambios · cierre 46,76-49,8 = 3,04 s). La parte 1 no cambia de tiempos
(solo el plano de Daniel y el globo del inserto); todo lo de después de 33,36 se corre (+0,30 en Q3, +0,24 en el panel,
+0,41 desde Q3b en adelante).
- **d14 (33,36-34,96):** ahora sí es 14-daniel-b. La línea de `v()` en `partes/procesar.sh` fallaba (afade con st negativo) y
  quedaba el wav viejo; reemplazada por un ffmpeg directo: cabeza fuera en 0,14 s, silencio interno 1,177-1,53 → 0,12 s,
  ×1,08. `assets/voice/d14.wav` cambió (1,295 → 1,60 s; md5 10c4137d…). STT sin sesgo (es-UY y es-AR) del wav: "un cierto /
  es cierto / y cierto ahí va"; del stem y de la mezcla: "Uy cierto… ahí va" / "cierto o cierto ahí va"; nunca "Por". Sin
  oído humano. En la mezcla va a -1 dB (la toma b es ~4,5 LU más fuerte que la vieja; con +0,5 quedaba la más alta): la
  línea mide -14,5 LUFS (d6 -14,7, o15 -14,8). CORTE.d14 sale solo de `corteVoz` (0,9 → 1,04). No corrí procesar.sh
  entero (vuelve a llamar al STT de o17 y del narrador): corrí solo la línea nueva.
- **Círculo de tocar:** `pulso()` es un anillo navy sin relleno apoyado en el borde derecho del botón (x 500-506 en los
  celulares, w - 130 en la tablet), al tocar se abre y se va; no tapa letras en reposo ni al apretar.
- **Globo de Daniel (8,57-9,54):** CAM_DAN 0,34 m más alta (cámara y mira): la cabeza baja en cuadro y el globo queda entero
  arriba, sin tocar frente ni anteojos (se ve que Daniel es pelado arriba, peinado "costados").
- **"$ 0" del panel:** tildes cada 0,3 s desde 0,2 (`T.tildes`, antes 0,3/0,65/1,0/1,35), push-in del panel en 0,2 s,
  o15 adelantada para que "Todos." caiga con el $ 0 (37,88) y el plano se sostiene hasta 38,88: **1,0 s** (antes 0,58).
- **"Pago recibido ✓" de Daniel:** el toque va 0,28 s antes de "Ahí va." (34,12) → tarjeta 34,37-35,16 = **0,79 s**
  (antes 0,2); rótulo de Q2 70 px más abajo (cy 1670).
- BAJA: sin el globo "Te transfiero." en el inserto de la llave (corta en el corte, 3,50); el borrador termina en 0,44 s
  (pizarra limpia desde 39,32; el plano corta en 39,48); guion.txt con el rótulo de Q2 igual a la pantalla y "cada 0,3 s".
- Medidas (mezcla.wav, sin render): -14,1 LUFS, pico -3,4 dBFS; medir.py mediana 28,5 LU, mínimo voz-resto 14,5 (criterio
  viejo 12,6); medir-sfx.py sobre mezcla.wav: máximo sin voz -31,5 LUFS. `check --json`: 0 errores. Snapshots:
  `renders/snap/r3c/h0.png`, `h24.png` (40 cuadros de las zonas tocadas), capa 3D en `renders/prev/r3a`, `r3b`.
- No tocado: portada.json/notas (zoom/foco), "Pagado ✓" de la tablet (0,47 s), o13 "al/el", proporción parte 2 (47 %).
