# dist-inventario · notas del constructor (16-12)

Proyecto con la forma de dist-pediste: todo sale de `node gen.mjs` (assets/tiempos3d.js, compositions/*.html, index.html,
assets/audio/mezcla.wav). La escena 3D entera está en `assets/tres.js`: de dist-pediste quedan las utilidades, la oficina
vidriada (calendario DICIEMBRE 30, reloj 11:40, monitor más grande 1,0 × 0,7), el descanso y la escalera, el depósito
(paredes, portón del muelle), las tarjetas pegadas a la cámara, la pantalla partida y los insertos. Lo nuevo: la persiana
de lamas (InstancedMesh) en el portón con el cartel "CERRADO POR INVENTARIO" (cartón, letra a mano), el corcho con el
volante "CENA DE FIN DE AÑO · HOY 21:00" (se despega y cae a las 21:00), el reloj de pared grande (salta 7:00 → 9:00 →
14:00 → 19:30 → 21:00 → 22:40 → 23:50; 7:00 y 12:00 en la parte 2), cuatro filas de racks con las banderas PASILLO A/B/C,
el pallet de 38 cajas de galletitas (6 capas de 6 + 2 arriba, dos corridas, film hasta la mitad, etiqueta verde "38 ✓" en
la parte 2), las tablas de broche con las planillas (Nico 38, Darío 41, la de Rubén con 38 41 39 43 tachados que se van
tachando en P3b), la caja de planillas "PASAR A LA PLANILLA · ENERO", la caja de galletitas que se abre (cinta, solapas,
paquetes), el puño con el cúter, los paquetes en las manos, el haz verde del escaneo, el estudio del contador (x = 100) y
el contador. `assets/personajes.js`: se sumó `ELENCO.contador` (pelo gris oscuro, lentes navy, camisa crema, corbata navy,
chaleco navy2). Equipo de fondo: Javi, Leo, Mica y Seba del elenco (sin nombre ni línea).

## Comandos (desde reels/dist-inventario)
```
TOMAS="a b" bash partes/reintentar.sh       # tomas Gemini (partes/lineas.tsv); LINEAS=partes/tmp/l2.tsv TOMAS="c d" para las extra
bash partes/medir-tomas.sh                  # recorta silencios a partes/rec/ y mide UNA vez (partes/rec/medidas.tsv)
bash partes/procesar.sh                     # assets/voice/ (tomas elegidas, atempo, silencios internos)
node gen.mjs                                # todo; SINAUDIO=1 no rehace la mezcla; MEDIR=1 stems; LIMPIO=1 sin capa plana ni globos
python3 medir.py                            # voz contra resto por tramos de 0,5 s (después de MEDIR=1 node gen.mjs)
python3 medir-sfx.py assets/audio/mezcla.wav assets/audio/stem-voz.wav
./snap.sh "t1,t2,…" nombre && bash hojas.sh renders/snap/nombre           # snapshots con el candado
flock /tmp/hyperframes.lock node prev.mjs "t1,t2" renders/prev/x          # solo la capa 3D ("t|cam" para probar cámaras)
flock /tmp/hyperframes.lock npx --yes hyperframes@0.8.206 render --workers 2 -o renders/dist-inventario.mp4
bash paso10.sh                              # paso 10 → renders/dist-inventario-final.mp4
```
Portada: `portada-src/fondo-limpio.png` ya está (P2r, 7,3 s, LIMPIO=1); `portada.json` con t 7,3. Falta correr
`node herramientas/portada.mjs dist-inventario` desde la raíz (con el candado; necesita el mp4).

## Voces (elegidas por el "oyó:" de partes/rec/medidas.tsv, medidas una sola vez; no escuchadas)
Rubén Algenib · Nico Fenrir · Darío Schedar · contador Algieba (filtro de teléfono) · cartel: narrador reusado ×1,25.
42 tomas medidas (a/b de todas; c/d de 01, 05, 13; e/f de 05 con otro tono).
- r1 01-c ×1,1 "cada uno su planilla y a las 9 la cena" (a: "la Sedena", b: "plan Isa")
- n2 02-a "treinta y ocho" (el MISMO archivo en P2 y Q2) · d3 03-a "cuarenta y 1"
- r4 04-a ×1,05 "el mismo palet" · **r5 05-a "recuente"** (DUDOSO: las seis tomas dan "recuente/recuerden/frecuente"; elegí
  la más cercana; escucharla: que se oiga la ene final)
- c6 06-b ×1,08 "Rubén y el inventario" (el MISMO en P4 y Q4) · r7 07-b "tengo 4 elegí uno" (0,5 s entre las frases)
- n8 08-a "jefe y la cena" (b decía "la china") · r9 09-a ×1,12 "abrí una de galletitas total nadie sabe Cuántas hay"
- r10 10-a ×1,05 · d11 11-b "re contamos" (a decía "contamos de contamos") · r12 12-b ×1,05 "no coincide"
- r13 13-c ×1,05 "tres es así recuenten" (silencio interno −0,4 s; a/b/d: "Tris/Chris/gris") · r14 14-a ×1,05 (−0,2 s)
- n15 15-b ×1,05 · r16 16-a ×1,12 · r17 17-a ×1,26 "Comenta inventario y te mando cómo funciona para tu distribuidora"

## Duración y planos
**48,0 s en el armado; 45,47 s después de la ronda 1 (ver abajo)**. Parte 1 0-22,87 · cartel 22,87-24,49 · parte 2 24,49-44,64 · cierre 44,64-48,0 (3,36 s;
"Comentá INVENTARIO" 44,92; línea chica 46,55). Parte 2 + cierre = 23,5 s (49 %; 52 % con el cartel).
P1 0 (r1 0,15; las dos hojas que reparte 0,55 / 1,25) · P1c 2,41 corcho/volante · P2 3,25 pallet (n2 3,53, d3 4,77) · P2i
5,85 las dos tablas · P2r 6,65 Rubén con las dos tablas (r4 6,75, asienten 7,96, r5 8,30) · P3 9,54 reloj + corcho (saltos
9,76 / 9,98 / 10,20, el volante cae; rótulo $ 54.000 9,89-11,34) · P3b 10,62 la planilla se tacha · P4 11,34 22:40, vibra,
"Contador" (c6 11,72) · P4t 13,06 inserto de la planilla tachada (la pausa) · P4r 13,88 (r7 13,94) · P5 16,41 23:50 (n8
16,61) · P5b 18,12 el cúter (corta 18,24) · P5c 18,78 (r9 18,84) · P5d 20,30 Darío come arriba del pallet, rótulo 38
planillas 20,45, stinger 22,09 · cartel 22,87 · Q1 24,49 mismo encuadre (r10 24,64, rótulo stock 25,81) · Q1g 26,15 los
pasillos A/B/C · Q2 27,07 escaneo (n2b 27,45) · Q2i 28,31 "Coincide" · Q2d 29,11 (d11) · Q2r 30,26 (r12) · Q3 31,81 (r13)
· Q3b 34,32 monitor (tildes 34,40/56/72, 0 34,88, cerrado 35,02, Mandar 35,32, Enviado 35,44, rótulo) · Q4 35,82 partida
(c6b 35,94, recibido 36,94, r14 37,62) · Q5 39,78 la persiana sube, Nico (n15 40,03) · Q5b 41,61 (r16) · Q5p 42,52 pallet
"38 ✓" + "Horas extra: $ 0 · Abrimos 12:00" · C 44,64.
Cambio de puesta respecto del plan: Q5 y el cierre no van en la baranda sino en el encuadre del cuadro 0 (tercera vez:
la persiana sube con la luz del mediodía, Nico de 3/4 a la derecha de Rubén); desde el depósito la baranda quedaba con
los dos de espaldas y chicos. El rótulo "Horas extra" va en Q5p (no hay inserto de celular en Q5).

## Mezcla
mezcla.wav −14,1 LUFS, pico −1,9 dBFS. medir.py: voz-resto mínimo +8,6 LU (mediana +25,0); medir-sfx.py: tramos sin voz
≤ −31,2 LUFS. Cama pizzicato que baja de noche y casi se va en la pausa antes de "Tengo cuatro." y antes de "Abrí una de
galletitas." (no se corta seca); reloj (tic) de noche; stinger al final de la parte 1. SFX nuevos anotados en fuentes.md
(persiana, cinta, lapicera, reloj, solapas). `check`: 0 errores (warnings de siempre: dead_stretch del canvas, ReadPixels).

## Pasadas propias
- Armado (renders/prev/a-h, solo 3D): P1 con Rubén chico y el cartel tapado por la burbuja → Rubén más cerca de la
  persiana, equipo en ronda, cámara más baja, cartel más arriba en la persiana; corcho centrado en el volante; P2 con
  Nico y Darío de nuca → de 3/4 a cámara, lapicera del lado del pallet; "PASILLO B" que no entraba en la bandera
  (ajustar); las tablas del inserto pisadas por la caja corrida → más adelante; paquetes que asomaban por las solapas →
  parados; P4 celular chico y P4t con el brazo cruzando la planilla → inserto sin cuerpo con la mano en el borde; P4r cara
  cortada → más atrás; P5 personajes cortados → más abierto; P5d Darío tapado por la burbuja → otro ángulo (Darío arriba a
  la izquierda, Rubén abajo a la derecha); Q1g grúa que mostraba un solo pasillo → plano alto de frente a A/B/C; "Coincide"
  que se salía; Q2r celular sobre la boca; Q3 monitor cortado (cuatro cámaras probadas); Q4 contador tapado por su burbuja
  y su monitor detrás de la cabeza; Q5 en la baranda reemplazado; cierre con la tarjeta sobre la boca → cara más arriba.
- Pasada 1 (renders/snap/p1, cada 0,5 s): ajustes de P4/P4r (más lejos), P5b (cámara baja al costado, cúter ×1,6), P5d,
  Q1g (franja vacía abajo), Q2d/Q2r (burbujas sobre la cabeza), Q3, Q4 (cámaras de las dos mitades), Q5, C.
- Pasada 2 (renders/snap/p3, cada 0,5 s desde 0,25): burbujas de Nico y Darío que se pisaban en P2 (4,75) → la de Nico
  termina antes; pulgar de la mano del inserto sobre el 38 → más abajo; parpadeo del contador en Q4 sacado; Q2 recentrado
  (Nico entero); rótulo del stock abajo y también en Q1 (≥ 1,2 s).
- Pasada 3 (renders/snap/p4, cada 0,5 s, + renders/snap/p5 de las zonas tocadas): sin cortes ni pisados nuevos.

## Dudoso / para los revisores
- r5 "Recuenten." (ver arriba). Nadie escuchó las voces.
- P5b (18,12-18,78): el cúter se lee pero el plano es abstracto (cartón, puño, cinta).
- P5d (20,30-22,09): mientras está la burbuja de 3 renglones, Darío arriba del pallet queda medio tapado; se ve comiendo
  en el último segundo (stinger).
- Q1g (26,15-27,07): en los pasillos se ven 2-3 personas, no las seis.
- Q4 abajo: la burbuja de dos renglones de Rubén apoya sobre la coronilla.
- Q3: el frente del escritorio (navy) ocupa el tercio de abajo.
- Sin render todavía (lo hace el coordinador).

## Ronda 1 de corrección (16-12, sobre revision-guion-r1 y revision-sonido-r1, con las decisiones del coordinador)
**45,47 s** (antes 48,0). Parte 1 0-20,89 · cartel 20,89-22,51 · parte 2 22,51-42,48 · cierre 42,48-45,47 (**2,99 s**;
"Comentá INVENTARIO" 42,66; línea chica 44,02). Parte 2 + cierre = 22,96 s (**50,5 %**; 54 % con el cartel). Sin render.
`check`: 0 errores. Mezcla: −14,0 LUFS, pico −1,9 dBFS; medir.py voz-resto mínimo +6,5 LU (único tramo bajo +9: 32,5 s,
la cola de r13), mediana +23,7; medir-sfx.py tramos sin voz ≤ −31,4 LUFS. Pasada completa cada 0,5 s:
renders/snap/r1a (h0/h24/h48/h72) + renders/snap/r1b (zonas retocadas después).
Beats nuevos: P2 3,21 (n2 3,49, d3 4,73) · P2i 5,81 (0,62 s) · P2r 6,43 (r4 6,53, asienten 7,74) · P3 8,24 · P3b 9,14 ·
P4 9,76 (c6 10,14) · P4t 11,48 · P4r 12,26 (r7 12,32) · P5 14,79 (n8 14,94) · P5b 16,45 · P5c 17,07 (r9 17,13) · P5d 18,59
· cartel 20,89 · Q1 22,51 (r10 22,66) · Q1g 24,17 · Q2 24,97 (n2b 25,29) · Q2i 26,15 · Q2d 26,87 (d11) · Q2r 28,02 (r12) ·
Q3 29,87 (r13 29,99) · Q3b 32,32 · Q4 33,58 (c6b 33,70, recibido 34,70, r14 35,38) · Q5 37,54 (n15 37,74) · Q5b 39,32 (r16)
· Q5p 40,21 · C 42,48 (r17 42,54).
- **Guion 1 / coordinador 2 (r12):** "No." [0,49 s] "Coincide." (`estira r12 0 0.3` en procesar.sh, sin toma nueva).
- **Guion 2 / coordinador 1 (r5):** sacada "Recuenten."; después de "¿El mismo pallet?" los dos asienten (con roce de
  tela) y corte seco al reloj (P3 = fin(r4) + 0,52). En Q3 queda "¿Tres? Esas sí: recuenten." (13-c oyó "recuenten").
- **Duración (coordinador 3):** P2i 0,8 → 0,62; Q1g 0,92 → 0,8; Q3b 1,5 → 1,26; P3 1,8 → 1,52; la parte 1 termina en
  fin(r9) + 0,55; gaps de 0,02-0,06 en P1, P4t (pausa 0,62 ≥ 0,6), P5 (pausa 0,72 ≥ 0,7), Q2, Q3, Q5; cola final 0,07 s.
  CTA entero con **toma nueva 17-c** ("ritmo ágil", 3,26 s, oyó "Comenta inventario y te mando cómo funciona para tu
  distribuidora", medida una sola vez) a **×1,15** (2,85 s); 0,32 s de aire entre "contadas." y "Comentá" con el corte a C
  en la pausa (sonido 8).
- **Guion 4 (Q1):** el celular de Rubén dice "12 pasillos · 12 personas" con las tarjetas Pasillo A Javi / B Nico / C Darío /
  D Mica; Q1g más alto y más atrás: se ven los pasillos A, B y C con cinco personas entrando, cada una con su celular.
- **Guion 5:** rótulo "12 empleados · 17 horas · $ 54.000 en horas extra"; fuentes.md: 12 empleados × 9 h × $ 500, más
  Rubén (sus horas no cuentan). **Guion 7:** "40 planillas · a mano en enero" (y fuentes.md, guion.txt). **Guion 9:**
  "Aceite girasol 900 ml ×12". **Guion 11:** "DISTRIBUIDORAS" a 108 px (letter-spacing −0,055 em, entra en la caja).
  **Guion 12:** portada.json zoom 1,15 y foco 45 % (falta generarla sobre el mp4 y mirarla).
- **Sonido 5:** d3 a +3,5 dB (+2,5). **6:** Q4 con push-in en la mitad de abajo desde "Ya te llegó." (y la cara más baja:
  la burbuja ya no apoya en la coronilla). **7:** ding de "cero" −42, de "Inventario cerrado" −40, noti de "Enviado" −43
  (−1 dB). **10:** crujido real CC0 de Darío mordiendo (bsb-masticar, "Eating potato chips #2", BigSoundBank, en
  fuentes.md) a 19,2 y 20,1 s; tres clics + ticks de escaneo en Q1g. **11:** el hueco de burbuja de 8,2 ya no existe
  (sin r5). **12:** la cama sube ~2,5 dB solo bajo la voz (duck 0,35 → 0,12), voz ≥ 6 LU en todos los tramos.
- **Defectos propios:** P5d muestra solo "Total, nadie sabe cuántas hay." corrida a la derecha (Darío arriba a la
  izquierda comiendo, libre); Q4 y Q1g ver arriba; parpadeos de Rubén en Q3 (30,0) y en el cierre (43,4, hablando)
  sacados; pulgar del inserto P4t más abajo (no tapa el 39).
- **Pendiente para el arte del render:** P5b sigue siendo un plano abstracto (cúter y cinta); Q1g muestra 5 personas chicas.

## Ronda 2 de corrección (16-12, sobre revision-arte-r1 y revision-sonido-guion-r2)
Sin cambios de tiempos: **45,47 s**, parte 2 + cierre 50,5 %, cierre 2,99 s (mismos beats de la ronda 1). Sin render.
`check`: 0 errores. Mezcla: −14,0 LUFS, pico −1,9 dBFS; medir.py voz-resto mínimo +6,5 LU (mediana +23,7);
medir-sfx.py tramos sin voz ≤ −31,4 LUFS. Pasada completa con `hyperframes snapshot` cada 0,5 s: renders/snap/r2
(h0/h24/h48/h72) + renders/snap/r2b (Q5/Q5b/C después del último retoque). Pruebas de cámara: renders/prev/r2a-r2d.
- **ALTA, el contador:** `ELENCO.contador` rehecho con las proporciones, la nariz, las cejas y los lentes finos cerca de la
  cara de Héctor (lentesCerca 1,05: los aros siguen a los ojos), pelo gris oscuro a los costados, camisa celeste pálida
  (los brazos se separan del escritorio crema hasta las manos) y chaleco navy2; sin corbata. En Q4 la cabeza gira como
  mucho 0,22 y los ojos 0,3 (antes 0,45 y 0,6: la pupila se salía del aro).
- **Bug gen.mjs:304:** `lapicera(...)` de Darío vuelve a su línea (estaba detrás del comentario). Buscado con un script
  todo código detrás de `//` en gen.mjs, tres.js y de `#` en procesar.sh: era el único caso. Comentarios viejos
  ("Recuenten.", "REPONER", "ENERO") corregidos.
- **Medias:** P2 más baja y cerca + tres cajas de galletitas en el piso en primer término (el tercio de abajo ya no es
  piso); P3 más cerca (reloj ≈ 2/3 del ancho) y el rótulo de la plata entre el reloj y el corcho, sin pisar ninguno; P5
  más baja y cerca, la caja "PASAR A LA PLANILLA · ENERO" grande en primer término; P5b cenital, el cúter entero (×1,6)
  corre la cinta, sin brazo, y las solapas se abren al final del plano; el MISMO cúter en la mano de Rubén en P5c/P5d
  (ya no el paquete que parecía un resaltador); P5d el paquete de Darío a la altura del mentón delante de la cara, la
  burbuja "Total, nadie sabe cuántas hay." arriba a la derecha con cola a Rubén, Rubén entero; Q1g más baja y cerca (la
  bandera PASILLO B grande, Nico de cuerpo entero con el celular, otros dos en el pasillo); Q2 el brazo de Nico extendido
  con el celular hacia una caja del frente, haz verde grueso y marco verde sobre la caja (25,0-25,6), cámara desde
  adelante a la izquierda; Q3b "60 · ajustado" con ajustar() dentro de la píldora; Q3 cámara más alta y a la derecha
  (la cara de Rubén entera); Q5/Q5b/C: Rubén junto al corcho (el volante de la cena "HOY 21:00" a la vista atrás, el
  reloj marcando 12:00), Nico bajo la persiana, y afuera del portón un muro con portón de rejas, árboles y las casas de
  enfrente (sin celeste liso).
- **Bajas:** P2r tablas invertidas (38 a la izquierda como en el inserto) y agarradas más abajo; la hoja que reparte Rubén
  en P1 se ve de frente; P3b tacha más rápido (el 43 entra tachado antes del corte); la burbuja del contador termina en
  el corte a P4t; P5c sin el empleado de atrás ni Darío asomando; Q1 rótulo del stock más abajo (no tapa el celular);
  Q5p sin cola; "900 ml" también en las planillas de papel; guion.txt (encabezado: 16 líneas, 86 palabras, 45,47 s);
  fuentes.md "12 pasillos, uno por empleado".
- **No tocado:** cartel (el común de los dist-*), burbuja de Q4 sobre el "30" del calendario, raya del techo en P3,
  texto chico del celular en P4r (diegético), Q4 arriba sigue fijo (abajo hay push-in).

## Ronda 3 (16-12, sobre revision-arte-r2)
Sin cambios de tiempos ni de audio (45,47 s; mezcla.wav la misma de la ronda 2). Sin render. `check`: 0 errores.
Verificado con `hyperframes snapshot` (página completa) en cada tramo tocado: renders/snap/r3a (0 · 1,5 · 8,3 · 8,9 · 15,0 ·
16,0 · 16,6 · 16,9 · 19,0 · 24,3 · 24,9 · 25,3 · 25,8 · 30,2 · 31,5 · 34,0 · 37,0 · 38,0 · 38,8), r3b (P5b 16,5-16,8, Q1g
24,2-24,95, Q3) y r3c (Q3 29,9-32,3, después del último retoque).
- **M1 (P3):** cámara un poco más atrás y más arriba (fov 54): el reloj entero; el rótulo sigue entre el reloj y el corcho.
- **M2 (P5):** más abierta (fov 62): las caras de Nico y Rubén dentro del cuadro; la caja "PASAR A LA PLANILLA" grande.
- **M3 (Q1g):** sin push-in (un leve retroceso) y mirando un poco más arriba: "PASILLO B" entera todo el plano; Nico de 3/4
  mirando el celular (quieto, a la derecha del pallet); Leo y Seba fuera de cuadro.
- **M4 (Q2):** la pantalla del celular de Nico girada hacia cámara (mira al punto medio entre su cabeza y la cámara): se
  ve el celular con su pantalla, el haz y el marco verde.
- **M5 (Q3):** cámara más alta y más atrás (fov 38): el monitor entero, la cara de Rubén entera, el frente del escritorio
  baja a ~28 % del cuadro.
- **B1:** cuadro 0 un paso más cerca (Rubén más grande, "DISTRIBUIDORAS" libre). **B3:** en P5d ya no están Leo ni Mica
  atrás. **B4:** las casas de afuera con ventanas con marco crema, puerta navy y toldo verde apagado. **B5:** Nico de 3/4
  en Q5. **B6:** la cinta va sobre la unión de las solapas (a lo largo de x, media cinta en cada solapa) y el cúter la
  recorre de punta a punta: al abrirse, queda cortada. **B7:** la burbuja del contador 35 px más arriba (la cola no entra
  en la coronilla).
- **No tocado:** B2 (rayas de banderas arriba), B8, B9.

## Arreglo final (16-12, sobre revision-arte-r3)
Sin cambios de tiempos ni de audio (45,47 s; mezcla.wav la misma). Sin render. `check`: 0 errores. tiempos3d.js con
LIMPIO = false y VER = "". Verificado con `hyperframes snapshot` cada 0,1 s en 14,8-16,4 (renders/snap/fd) y en 19,0 / 20,0
/ 24,2-24,9 / 37,8-39,0 (renders/snap/fb, fe).
- **M6 (P5):** la burbuja "Jefe, / ¿y la cena?" en dos renglones (66 px), arriba a la izquierda, a la izquierda de la cara
  de Darío y con cola a Nico; Darío corrido 0,14 m a la derecha sobre el pallet (también en P5c/P5d, sin cambio visible de
  continuidad). Ninguna cara tapada.
- **B12:** sin Leo ni Mica en P5 (como en P5c/P5d).
- **B11:** Nico en Q1g 0,14 m más adentro (ya no toca el borde derecho).
- **B13:** la franja del pie del portón pasa de verde de marca a un verde apagado oscuro (no asoma la cuña entre los
  tobillos de Rubén en Q5).
- Al editar se repitió el bug del comentario que se come el código (la franja del portón quedó detrás de `//` y tres.js no
  cargaba): corregido y vuelto a pasar el detector de código detrás de `//` en gen.mjs y tres.js (0 casos).

## Retoque del coordinador (16-12, sobre revision-arte-final M7)
Darío vuelve a su posición de r3 (PG.x + 0,22, giro 0,1) en P5c/P5d; el corrimiento de +0,14 m queda solo en P5. Así la
burbuja "Total, nadie sabe cuántas hay." de P5d ya no le tapa el ojo y el bigote (snapshots en renders/snap/m7). check ok.
