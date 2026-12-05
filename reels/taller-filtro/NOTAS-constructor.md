# taller-filtro · notas del constructor (05-12)

Proyecto con la forma de taller-garantia: todo sale de `node gen.mjs` (assets/tiempos3d.js, compositions/*.html, index.html,
assets/audio/mezcla.wav). La escena 3D entera está en `assets/tres.js`, armada por tramos desde la de taller-garantia
(utilidades, auto, taller "Mecánica Óscar", manos de inserto, tarjetas pegadas a la cámara, globos en dos tiempos, cámara
Catmull-Rom) más lo nuevo; los tramos quedaron en `partes/tmp/tr/` (no hace falta volver a usarlos: editar `assets/tres.js`
directo). `assets/personajes.js` = el de taller-garantia sin cambios (Óscar, Walter, Maxi; `crearReloj`, `crearTablet`,
`crearCelular`).

## Comandos (desde reels/taller-filtro)
```
TOMAS="a b c" bash partes/reintentar.sh                                  # tomas Gemini (partes/lineas.tsv), de a una
LINEAS=partes/lineas-extra.tsv TOMAS="d e f" bash partes/reintentar.sh   # retomas de 06 y 14
bash partes/medir-tomas.sh       # recorta silencios a partes/rec/ y mide "oyó:" (partes/rec/medidas.tsv)
bash partes/procesar.sh          # assets/voice/ desde las tomas elegidas (atempo, pausas)
node gen.mjs                     # todo; SINAUDIO=1 no rehace la mezcla; MEDIR=1 stems; LIMPIO=1 / VER=portada
python3 medir.py                 # voz contra resto por tramos de 0,5 s (después de MEDIR=1 node gen.mjs)
python3 medir-sfx.py assets/audio/mezcla.wav assets/audio/stem-voz.wav   # tramos sin voz (techo -31)
./snap.sh "t1,t2,…" nombre && ./hojas.sh renders/snap/nombre   # snapshots con el candado
./pv.sh "t1,t2,…" nombre          # solo la capa 3D (prev.mjs con el candado), hoja en renders/prev/nombre
flock /tmp/hyperframes.lock npx --yes hyperframes@0.8.206 check --json
flock /tmp/hyperframes.lock npx --yes hyperframes@0.8.206 render --workers 2 -o renders/taller-filtro.mp4
bash paso10.sh                    # paso 10 (loudnorm en dos pasadas) → renders/taller-filtro-final.mp4
```
Portada: `portada-src/fondo-limpio.png` = VER=portada LIMPIO=1 (P2 con CAM_PORTADA: Maxi a cámara, desconcertado, con la
caja "FILTRO DE ACEITE" dada vuelta y la boca vacía hacia cámara, la pared de cajas atrás). `chica` "Martes, 8:00." ·
`grande` "¿Veinte minutos?" · `sello` "TALLERES". Regenerar: ver la `nota` de portada.json.

## Voces (partes/procesar.sh; "oyó:" en partes/rec/medidas.tsv)
Óscar **Charon** · Walter **Umbriel** · Maxi **Puck** · narrador **Rasalgethi** (reusado de ya-lo-cargo, "Un sistema más
tarde."). Elegidas por STT y duración (no se escucharon con oído humano): w1 01-c ×1,05 · o2 02-c ×1,12 (pausa de "Veinte."
0,22) · m3 03-a ×1,08 · o4 04-c ×1,1 · w6 06-f ×1,08 (retoma: las tres primeras tomas el STT las oía mal; la f oye "Óscar ya
van los 20") · w7 07-a ×1,1 · o8 08-c ×1,0 (el remate, sin acelerar) · o9 09-b ×1,05 (pausa "Dejala." 0,4: la caja se pone
en el estante antes de "Que se vea que hay") · m10 10-c ×1,08 · o11 11-a ×1,05 · m12 12-a · o13 13-a · w14 14-f ×1,06
(retoma: el STT no oía "¿Ya?" en las primeras; la f oye "ya 20 minutos") · o15 15-a · o16 16-a · o17 17-a · o18 18-c ×1,17
(el STT escribe "comentar repuesto…", como siempre con "Comentá"). Sin usar: o5 "Maxi. La moto." (cortada por duración, la
salida que plan.md preveía).

## Duración y planos (s): 47,0
Parte 1 0-21,17 · cartel 21,17-23,53 · parte 2 23,53-44,04 · cierre 44,04-47,0 (REPUESTO desde 44,45; línea chica 45,4).
Parte 2 + cierre 23,47 s (49,9 %).
P1 0 (TALLERES MECÁNICOS + "Martes, 8:00.", el auto arriba del elevador, el hilo de aceite al balde, Óscar debajo con el
filtro viejo, Walter en la silla; push-in a Óscar en "Veinte.") · P2 3,14 (la caja sube de golpe 3,32, la sacude, la tapa
4,23, boca a cámara: vacía; la da vuelta 4,93) · P2o 5,55 ("Imposible.") · P2k 6,42 (inserto: los nudillos de Maxi en
PASTILLAS / CORREA / FILTRO DE AIRE + rótulo rojo "46 cajas…") · P3 7,66 (inserto del balde, el hilo termina de caer + rótulo
rojo) · P4a 8,94 (la moto sale por el portón, chip 8:20, contador "Elevador parado") · P4b 9,68 (el reloj de pared corre a
9:30) · P4c 10,28 (Walter: "Óscar, ¿ya van los veinte?", el sedán SCD 7315 en el portón, bocina 12,32, rótulo "Turno de las
9:30 → 10:00") · P5 13,59 (9:50, Maxi vuelve con la bolsita, "Filtro de apuro: $ 690 · Al proveedor: $ 420") · P5w 14,93
(9:55, "¡Qué surtido tenés, Óscar!") · P5o 16,93 (primer plano; "De cajas." 17,33 tras 0,6 s de pausa) · P6 18,81 (Óscar le
saca la caja a Maxi 18,99 y la pone en el hueco 19,78) · P6m 20,0 (inserto de la caja en su lugar, "FILTRO DE ACEITE" a la
vista 1,17 s, "Que se vea que hay.") · cartel 21,17 · Q1 23,53 (el mismo cuadro 0) · Q1m 26,69 (la caja pesa, etiqueta
verde "RESERVADO · SBC 4127 · WALTER", el filtro asoma) · Q1i 28,71 (la orden del turno: "Filtro de aceite Reservado ✓ desde
el lunes 18:10") · Q2 30,35 (stock 4 → 3, "Llegó al mínimo", pedido 10 × $ 420 = $ 4.200) · Q2o 31,89 (el dedo de Óscar en
"Enviar" 32,25 → "Enviado ✓ llega el jueves 17/12") · Q3 33,29 (turnos de mañana; "Comprado de apuro este mes" $ 690 → $ 0
a los 34,29) · Q4 35,42 (8:20; "¿Ya? ¡Veinte minutos!" / "Veinte." / "¡Qué surtido tenés, Óscar!") · Q4o 40,08 (el mismo
primer plano: "Y con algo adentro.") · Q5 41,87 (Maxi aplasta la última caja vacía y la tira al tacho) · Q5t 42,67 (Óscar
gira la tablet: "Repuestos 46 · Bajo el mínimo 0 · Pedidos en camino 2") · C 44,04.
Recortes para no pasar de ~47 s con el 50 %: sin "Maxi. La moto." ni el plano del casco (del rótulo del aceite se corta a
la moto saliendo, Maxi ya con el casco puesto), sin el plano Q3c del casco colgado (se veía como un bulto oscuro), P4a 0,74
y P4b 0,6.

## Mundo / objetos nuevos (tres.js)
Taller de taller-garantia sin la lata, las boletas, el alternador, la pistola ni los autos de la vereda; el banco pasó a la
derecha (x 2,4) y la tablet del banco es la de la orden / turnos de mañana (solo parte 2). El hatchback blanco SBC 4127 en el
elevador (LX, LZ) a 1,64 m (panza a 1,9: Óscar entra parado debajo) con cárter y tapón; balde navy claro con aceite negro
brillante, hilo (cilindro que se acorta) y gota. Estantería en la pared izquierda: parantes navy perforados, 5 estantes con
canto verde, 46 cajas crema (semilla fija) con etiqueta de un atlas de texto; la caja "FILTRO DE ACEITE" es hueca con tapa
de bisagra e interior navy oscuro (tres copias: la vacía, la llena con la etiqueta verde "RESERVADO" y el filtro asomando, y la
vacía de Q5 que se aplasta). Filtro de aceite (cilindro navy con base de chapa, rosca, agujeros y junta; el viejo con
manchas). Casco navy con visera crema y vincha verde (en la cabeza de Maxi se oculta su pelo). Moto navy sin caja de
reparto. Reloj de pared (crearReloj) que corre según t. Sedán navy claro SCD 7315. Silla de plástico crema, tacho navy,
bolsita de nylon translúcida. Mano de inserto con el índice estirado (Q2o) y la de los nudillos (P2k).

## Mezcla
Como taller-garantia (TECHO -38 antes del bus +6, CAMA +9, HUECO_K 0,42). `MEDIR=1 node gen.mjs` + medir.py: mediana
voz-resto 23,2 LU, mínimo +10,8 LU en tramos con voz; medir-sfx.py sobre el mp4 final: tramos sin voz máx -31,0 LUFS.
Final -14,0 LUFS, pico -2,5 dBFS (TP de loudnorm -3,06). SFX (todos reales, ver fuentes.md): goteo en el balde, ropa y
caja de cartón (sube, sacude, tapa), tres golpes de nudillos en cartón hueco, glitch en cada rótulo rojo, la moto que arranca
y se va, tics del reloj que corre, dos toques de bocina, pasos y bolsita, llaves, la música se va antes de "De cajas." (queda
la calle), la caja contra el estante, stinger + narrador, golpe sordo de la caja llena, dings (reservado, enviado, $ 0),
toque + tic del 4 → 3, notificación del mínimo, clic en "Enviar", la caja que se aplasta y cae al tacho, pops de burbujas.

## Pasadas propias
- Armado (pv.sh, hojas a-g): P1 muy abierto, el auto chico y Walter fuera de cuadro → silla más cerca y cámara baja; la
  cabeza de Óscar tocaba la panza del auto → auto a 1,64; P2, P2k, P3m y P6 con la cámara encima de Maxi (cabezas cortadas,
  de espaldas) → cámaras más atrás y Maxi de 3/4 a cámara; P4b sin el reloj → reloj a la izquierda del portón y push-in
  propio; P5w con Walter de espaldas y el banco tapando → banco movido a la derecha y Walter del otro lado de Óscar; el asa
  del balde eran dos púas → arco plano; ticks de las pantallas pisando "Reservado", "Enviado" y "Todo en el estante" →
  medidos con measureText; finales de cámara que todavía apuntaban a posiciones viejas (P2o, P5o, Q4o, P6m) → `push()`.
- Pasada 1 (snap p1, cada 0,5 s): Maxi miraba la caja girando la cabeza de espaldas (P2); el brazo verde del inserto P2k
  parecía una barra → mano de inserto con manga verde y más chica; el chip "8:20." seguía sobre el reloj; Walter cortado en
  P4c; la mano de Maxi le tapaba la cara en P5; Óscar de espaldas en P5w/Q4 → cheat 0,78; en P6 la caja volvía al estante
  detrás de los personajes (no se veía el chiste) → P6 reescenificado (Óscar al lado del hueco, Maxi a la derecha) y P6m
  como inserto de la caja en su lugar con la etiqueta; Q3c ilegible → fuera; "Veinte." encimada con "¿Ya? ¡Veinte
  minutos!"; "Y con algo adentro." de borde a borde → dos renglones; el tacho fuera de cuadro en Q5 y tapando P5w → movido
  y solo visible en P6/Q5; las manos de Óscar tapando la tablet en Q5t → manos ocultas detrás de la tablet.
- Pasada 2 (snap p2, cada 0,5 s + p3): la burbuja de "Óscar, ¿ya van los veinte?" tapaba la cabeza de Walter → más arriba,
  debajo del contador; el casco de Maxi cortado arriba en P5 → cámara más atrás; el tercer golpe de nudillos quedaba fuera
  de cuadro → cámara y mano corridas; Q5t con la cara cortada → la tablet más abajo en cuadro (asoman los ojos).
- Mezcla: la bocina pisaba la cola de "¿ya van los veinte?" (+3,3 LU) → bocina 0,3 s después del final de la línea y más
  baja; la segunda bocina daba -30,9 sin voz en el mp4 → 1,5 dB menos y remux del audio sobre el mismo video.
- `check --json`: ok (0 errores).

**Render:** 1 render, 29 min 19 s (1410 cuadros, 2 workers, sin espera de candado; antes se esperó ~25 min a que terminara
el render del otro reel). Después la corrección de la bocina se remuxó sobre el mismo video (`-c:v copy`) y se corrió
paso10.sh. Final `renders/taller-filtro-final.mp4`: 47,02 s, 1080x1920, 30 fps, -14,0 LUFS, pico -2,5 dBFS.

## Pasada de arte sobre el mp4 final (cada 0,5 s) y lo que queda flojo, para los revisores
- No se miró todavía a 30 fps cuadro por cuadro en cada corte (solo cada 0,5 s y cuadros sueltos a 1080).
- P5 (13,6-14,9): la silla de plástico de Walter asoma abajo en primer plano (la cámara queda casi encima); el casco de Maxi
  roza el borde de arriba al final del plano. Arreglo: ocultar la silla en P5.
- P4c (10,3-13,6): la punta de la cola de "Óscar, ¿ya van los veinte?" cae sobre el pelo / frente de Walter.
- P1 (0-3,1): la burbuja de Walter tapa parte del auto en el elevador; el auto queda a la izquierda, cortado por el borde.
- Q5 (41,9-42,7): la caja que se aplasta y va al tacho dura 0,8 s y se lee poco.
- Q5t (42,7-44,0): la cara de Óscar queda cortada arriba de la tablet (asoman los ojos).
- Q4 (35,4-40,1): no se ve el auto ya abajo (fuera de cuadro).
- P6 (18,8-20,0): la entrega de la caja de Maxi a Óscar es rápida (0,2 s) y parcialmente tapada por Maxi.
- Voces sin oído humano: w6 y w14 son retomas elegidas por STT.
