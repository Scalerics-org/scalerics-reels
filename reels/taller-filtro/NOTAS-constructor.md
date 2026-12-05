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

## Corrección r1 (05-12, sobre revision-arte-r1.md, revision-sonido-r1.md y revision-guion-r1.md + decisiones del coordinador)
**Duración 46,17 s.** Parte 1 0-19,99 · cartel 19,99-22,16 · parte 2 22,16-43,22 · cierre 43,22-46,17 (REPUESTO 43,72, línea
chica 44,67). Parte 2 + cierre 24,01 s = **52,0 %**; la solución en pantalla arranca a los 24,34 (Q1m).
Planos: P1 0 · P2 3,1 (sacude 4,17, abre 4,37, la da vuelta 4,99) · P2o 5,62 · P2k 6,45 (toc 6,51/6,65/6,79) · P3 7,83 ·
P4a 8,73 · P4b 9,28 · P4c 9,86 · P4d 11,70 (bocina 11,82) · P5 13,09 · P5w 14,09 · P5o 16,09 ("De cajas.") · P6 17,79 (pase
18,09, al estante 18,78) · P6m 19,0 · cartel 19,99 · Q1 22,16 · Q1m 24,34 · Q1i 27,38 · Q2 28,93 (Usado 29,28, Enviar 30,88) ·
Q3 32,16 · Q4 34,03 · Q4w 36,75 · Q4o 38,73 · Q5 40,52 (aplasta 40,77, tacho 41,32) · Q5t 41,74 · C 43,22.

**Arte · ALTA**
- A1 (P1/Q1, brazo en la cara y mancha sobre el ojo): la mano con el filtro viejo baja adelante, a la altura de la cintura,
  y la otra sube hacia el auto por fuera de la cabeza (`manoD` -0,42 en x); la "mancha" era el filtro en la mano pegada a la
  cara. Óscar corrido 22 cm a la derecha para que se vea el balde.
- A2 (P6): reescenificado de costado: Óscar y Maxi parados a lo largo de la estantería, el hueco entre los dos, cámara lateral
  (fov 62) con aire entre las cabezas; Maxi estira la caja, se ve el pase (la caja pasa interpolada de sus manos a las de
  Óscar en 0,26 s) y Óscar la mete en el hueco a la vista. El auto, el elevador y el tacho no entran en ese plano.
- A3 (Q5t): cámara fija más atrás: cara entera arriba, la burbuja arriba a la derecha (no sobre la boca), la tablet ×1,5 en
  el pecho con el panel rediseñado con letras más grandes ("46 en el estante", "Bajo el mínimo 0", "En camino 2",
  "Comprado de apuro $ 0").

**Arte · MEDIA**
- 4 (P2o): la mano fuera de la cara (arriba, al costado) y cámara más baja; el brazo del elevador ya no toca la cabeza.
- 5 (P2k): el brazo entra desde el borde de abajo desde el primer cuadro (manga larga), puño sin el pulgar parado; las tres
  etiquetas enteras en cuadro (fov 58).
- 6 (P4c) / coordinador: P4 en cuatro planos: P4a la moto · **P4b el auto quieto arriba del elevador con el reloj de pared, y
  la guía del contador "Elevador parado" al auto** · P4c Walter de frente (cámara del lado de Óscar), la burbuja arriba sin
  tocarlo · P4d el sedán en el portón con la bocina y el rótulo. El reloj y los chips corren parejos con el contador: 9:30 →
  9:35 → 9:40 → 9:45 (contador 1:10 → 1:30) y "9:50." al volver Maxi.
- 7 (P1/Q1, Walter de espaldas): silla girada hacia cámara, la cabeza gira a medias hacia Óscar (los ojos completan): ¾ con
  cara. El balde con el hilo de aceite entra en el cuadro 0. La burbuja de Walter corrida a la derecha (ya no tapa el auto).
- 8 (P5): el casco más arriba (ojos a la vista); la silla oculta en ese plano; la bolsita ×1,9 a la altura del pecho.
- 9 (Q4) / coordinador: dos planos: Q4 el auto ya abajo (SBC 4127 a la vista) con Walter y Óscar ("¿Ya? ¡Veinte minutos!" /
  "Veinte.") y Q4w el contraplano de P5w para "¡Qué surtido tenés, Óscar!" con la mano de Walter hacia la estantería.
- 10 (Q5): plano más cerrado (1,25 s), la caja se aplasta a lo alto (queda una placa) y entra plana al tacho; Óscar al
  costado con la tablet.
- 11 (portada): el sello TALLERES más abajo, sin pisar la caja ni el brazo (`sello_top` 1090px); el pelo de Maxi dentro del
  recorte 4:5; la caja inclinada hacia cámara: boca vacía y la etiqueta "FILTRO DE ACEITE" legibles.

**Arte · BAJA**: 12 la burbuja de P1 a la derecha y el push-in más corto · 13 etiquetas enteras en P2k · 14 la visera del casco
ya no atraviesa la calota · 16 chip y contador parejos · 17 el rótulo del turno sin flecha: "El turno de las 9:30 / entra a
las 10:00 / y se corre todo el día" · 18 el dedo de Maxi toca "Usado en la orden 1.530" y Q2/Q2o son un solo plano (sin
salto) · 19 el índice sin la segunda yema (sin pulgar) · 20 sin el trapo en el hombro (era el rectángulo con el punto) · 21
P6 de costado: la cola de "Dejala." apunta a Óscar. Sin hacer: 15 (el piso abajo de la moto en P4a).

**Sonido**
- M1: "Jefe…" con pausa más larga (0,4) y adentro la sacudida (+6 dB) y la tapa; "Imposible." / "De esos siempre hay." con
  0,45 s en el medio y ahí los tres toc (cada 0,14 s, +5 dB, el inserto P2k entra en ese hueco); el golpe de la caja llena a
  T.sube2 + 0,12, +4 dB, antes de "Jefe…".
- M2: en el montaje la cama baja (pizzicato a techo -49) y suben la moto (+2,5), las bocinas (+2,5), las gotas de P3 (+2,5),
  los tics del reloj; en Q5 la cama baja 50 % y el aplastado sube 4 dB.
- M3: Q4 partido en dos (ver arriba).
- M4: recortes a (cola de P6m), b (0,22 después de "De cajas."), c (narrador ×1,1: 2,07 s, el cartel con MAS 0,72), d (P3 0,9
  s, el rótulo sigue sobre la moto), e (P5 1,0 s, el rótulo de la plata sigue 0,3 s sobre P5w); f no (P4b quedó como el
  plano del auto arriba que pidió el coordinador, 0,55 s). Además P4a/P4b más cortos y turnos de diálogo 0,1.
- B1: "De cajas." y "Veinte." +2 dB. B5: el ding de "Enviado" 0,1 s después del clic y "Ya está pedido." 0,3 s después. B6:
  los tics de las filas de Q3 +4 dB. B2/B3/B4: sin cambios (o16 se entiende en la mezcla; arranques de w6/m12 con burbuja).
- Medido: voz-resto mín +13,5 LU (mediana 24,0); tramos sin voz máx -31,5 LUFS (la cama de Q3 baja más hasta 0,4 s después
  de Q4: daba -28,7 al volver).

**Guion**: 1 chips y contador parejos · 2 la correa en ámbar: "9:30 · SDA 6182 · Correa: no había · Pedida el lunes · llega
7:30" · 3 proporción 52 % y Q1m entra durante "Maxi, alcanzame un filtro." (la solución desde 24,34) · 6 la matrícula de la
correa de mañana pasa a SDA 6182 (fuentes.md y plan.md) · 7 Walter señala la estantería · 8 descripcion.txt: "listo para
mandar con un botón". Sin cambio: 5 ("$ 690 → $ 0" queda como antes/después).

**Pasadas propias r1:** pasada 1 (preview de los planos tocados, 6 tandas) y pasada 2 (snap r1p1 cada 0,5 s, los 93 cuadros):
el balde quedaba fuera del inserto P3 (la cámara apuntaba al lugar viejo) → corregida; el puño de P2k parecía un pulgar arriba
→ sin pulgar; P6 cortaba a Maxi y después a Óscar → fov 62 y cámara más atrás; Q4 cortaba a Óscar → encuadre corrido; Q5 con
Maxi cortado → corrido; P4c: primero con la cámara detrás del hombro de Walter, después con la burbuja sobre la cara → cámara
adelante y más lejos, burbuja arriba; Q5t con la tablet tapando la boca / las manos tapando "Comprado de apuro" → tablet más
alta en las manos y manos más abajo; en P4b-P4d se veían la moto estacionada adentro y el casco en el gancho (Maxi ya se fue)
→ ocultos; los brazos del elevador asomaban en P6 → ocultos con el auto. Pasada 3 sobre el mp4 final: cada 0,5 s y tiras a 30
fps en los 25 cortes (`renders/qa1/cutsA.png`, `cutsB.png`): sin cuadros negros ni texto fantasma en los cortes.
Queda: el cartel se queda ~0,15 s (≈5 cuadros, 21,6-21,76) en verde con manchas y sin letras antes de que abra el iris (igual
que en la versión anterior); P4a con el piso vacío abajo (BAJA 15).
**Render r1:** 1 render, 28 min 55 s (1385 cuadros, 2 workers) + paso10.sh. Final 46,19 s, -14,0 LUFS, pico -2,6 dBFS (TP de
loudnorm -2,91), tramos sin voz máx -31,5. `check --json`: ok. Portada regenerada.

## Corrección r2 (05-12, sobre revision-arte-r2.md y revision-sonido-guion-r2.md + decisiones del coordinador)
**Duración 46,33 s.** Parte 1 0-19,99 · cartel 19,99-22,16 · parte 2 22,16-43,38 · cierre 43,38-46,33 (REPUESTO 43,79, línea
chica 44,73). Parte 2 + cierre 24,17 s = 52,2 %. La solución en pantalla desde 22,16 (tarjeta de la orden en Q1).
Cambios de tiempos: P2 la mano llega al estante en "…un filtro." (sube 3,5) · Q1m 25,35 (en "…un filtro."), Maxi levanta la
caja llena después del pedido (25,79), el golpe sordo a los 26,01 solo, "Jefe… está llena." 26,31 · Q3 0,28 s más corto ·
Q4 34,28 · Q4w 37,0 · Q4o 38,98 · Q5 40,77 · Q5t 41,99 · C 43,38.
- **Arte M1 (la caja que volaba sola, P2 y Q1m):** Maxi más cerca del estante; la mano derecha se estira al hueco, agarra la
  caja y la trae al pecho (la caja va pegada a la mano: `cajaEnMano`), en P2 subiendo de más y en Q1m con la mano que baja; la
  izquierda se suma al final. La caja ya no cruza la cara.
- **M2 (Q4 → Q4w):** Q4w es otro plano: cerrado sobre Walter de perfil a ¾ desde el lado de Óscar, con el brazo señalando la
  estantería (fuera de cuadro a la izquierda). Q4 se abrió: el auto entero con "SBC 4127" entera.
- **M3 (Q5):** cámara más atrás y a la derecha: la cara de Maxi entera, el tacho entero en primer plano, la placa cae adentro.
- **M4 (P1/Q1):** la burbuja de Walter más arriba (la cola llega a la boca desde arriba) y el push-in más corto y corrido a la
  derecha: la cabeza de Walter queda en cuadro.
- **Sonido-guion M5 / B11:** "Veinte. Maxi, alcanzame un filtro." sigue arriba (cola hacia afuera, a la izquierda) en P2 y en
  Q1m mientras se oye.
- **M6 (coordinador):** en Q1, desde el primer cuadro de la parte 2, la tarjeta de la orden arriba a la derecha: "Turno 8:00 ·
  SBC 4127 / Filtro de aceite / Reservado ✓".
- **B12:** la píldora "Pedida el lunes · llega 7:30" a 62 px (antes 48) y "en el estante" / "Bajo el mínimo" / "En camino" /
  "Comprado de apuro" del panel de Q5t a 84-88 px. **B14:** el sedán aparece recién en P4d (antes ya estaba detrás de Walter).
  **B9:** el golpe de la caja llena queda en el hueco antes de "Jefe…" y Maxi levanta después del pedido. **B8/B10:** sacudida
  y aplastado +3 dB; el whoosh de Q5 -4 dB.
- **Arte BAJA:** P4b con el auto casi entero (cámara más atrás); P2k con el puño ×1,45 y la manga más corta, el punto de la guía
  debajo de la etiqueta (ya no tapa la R); P5 la mano de la bolsita más abajo (lejos del mentón); Q4 matrícula entera; la tablet
  sigue en la mano izquierda de Óscar en el cierre (sin salto entre Q5t y C). Sin hacer: P4a con el piso vacío abajo, el borde
  de Maxi/Óscar en el primer cuadro de P6, el faro del auto junto a la mano de Walter en P5w.
- Mezcla: voz-resto mín +7,7 LU (la cola de "¡Qué surtido…!" contra la cama a 39,0: la cama baja 70 % en Q4o), mediana 23,8;
  tramos sin voz máx -31,7. `check --json`: ok.
**Render r2:** 1 render, 28 min 28 s (1391 cuadros, 2 workers), posterior a todos los cambios de r2 (tres.js 13:02, gen.mjs y
mezcla 13:05, render 13:06) + paso10.sh. Final `renders/taller-filtro-final.mp4`: 46,38 s, -14,0 LUFS, pico -2,6 dBFS (TP de
loudnorm -2,82), tramos sin voz máx -31,5. Revisado a 15-30 fps en el mp4 final (`renders/qa2/a.png`, `b.png`, `c.png`): P1/Q1
(burbuja y push-in, la tarjeta de la orden desde el primer cuadro de Q1), P2 y Q1m (la mano lleva la caja, la burbuja de
"…alcanzame un filtro." mientras se oye), P2k, P4b, Q4 → Q4w, Q5 (la placa entra al tacho), Q5t → C (la tablet sigue): sin
cuadros vacíos, sin texto fantasma ni saltos. Portada regenerada (cambió la pose de Maxi en P2): mismo encuadre, la caja abierta
con "FILTRO DE ACEITE", TALLERES sin pisarla, todo dentro de 285-1635.

## Retoque r3 (05-12, sobre revision-arte-r3.md: SE ENTREGA)
- **MEDIA 1 (cierre, la manga atravesaba la tablet):** la tablet cuelga de la mano izquierda por el borde de arriba, delante del
  brazo (corrida 6 cm hacia cámara, la mano detrás del borde): sin intersección. **BAJA 7 (Q5t):** las manos agarran las esquinas
  de abajo de la tablet (antes quedaban abiertas debajo).
- **BAJA 2 (P2 3,667 / Q1m 25,93):** el arco de la mano con la caja pasa más bajo y por delante del pecho: ya no toca el mentón.
- **BAJA 4 (3,567):** la burbuja de "…alcanzame un filtro." se va 0,08 s antes: no se enciman con "Jefe…" (queda 1 cuadro sin
  burbuja entre las dos).
- Nada más tocado. **Render r3:** 24 min 49 s + paso10.sh. Final `renders/taller-filtro-final.mp4`: 46,38 s, -14,0 LUFS, pico
  -2,6 dBFS (TP loudnorm -2,82), sin voz máx -31,5. Revisado a 30 fps en el mp4 final 3,4-3,9, 25,7-26,1 y 42,6-46,3
  (`renders/qa3/a.png`, `b.png`): sin intersecciones, sin la mano en la cara, burbujas sin encimarse.
