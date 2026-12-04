# corralon-cuenta · notas del constructor (04-12)

Proyecto copiado de `reels/corralon-presupuesto` (gen.mjs con CORTE, chips HTML, mezcla bus → ganancia → limitador,
prev.mjs / prev2.mjs / snap.sh / hojas.sh / medir.py / medir-sfx.py / paso10.sh). Todo sale de `node gen.mjs`. La escena
3D entera está en `assets/tres.js` (se armó una vez concatenando `partes/tmp/t3/*.js` con trozos del tres.js de
presupuesto, guardado en `partes/tmp/t3/viejo.js`; desde ahí se edita DIRECTO: no volver a concatenar).
`assets/personajes.js` = el de presupuesto + **ELENCO.pepe** (nuevo: trigueño, pelo negro corto, camisa navy3 de trabajo,
pantalón gris; el casco crema lo pone tres.js con `casco()` a escala 1,1).

## Comandos (desde reels/corralon-cuenta)
```
TOMAS="a b c" bash partes/reintentar.sh   # tomas Gemini (partes/lineas.tsv; LINEAS=partes/lineas-r1.tsv para retomas)
bash partes/medir-tomas.sh                # recorta y mide "oyó:" (partes/rec/medidas.tsv)
bash partes/procesar.sh                   # assets/voice/ desde las tomas elegidas (+ palabras-g19.json)
node gen.mjs                              # todo; SINAUDIO=1 no rehace la mezcla; MEDIR=1 stems; LIMPIO=1 / VER=portada
python3 medir.py                          # voz contra resto por tramos de 0,5 s (después de MEDIR=1 node gen.mjs)
python3 medir-sfx.py assets/audio/mezcla.wav assets/audio/stem-voz.wav   # tramos sin voz (techo -31)
flock /tmp/hyperframes.lock node prev.mjs "t1,t2" renders/prev/x       # solo la capa 3D (FULL=1 a 1080; tercer arg cam)
./snap.sh "t1,t2,…" nombre && ./hojas.sh renders/snap/nombre           # snapshots con el candado
flock /tmp/hyperframes.lock npx --yes hyperframes@0.8.206 check --json
flock /tmp/hyperframes.lock npx --yes hyperframes@0.8.206 render --workers 2 -o renders/corralon-cuenta.mp4
bash paso10.sh                            # → renders/corralon-cuenta-final.mp4
```
Portada: NO hecha. `portada.json` tiene el borrador del guionista (t 3,2). Para el fondo limpio:
`LIMPIO=1 SINAUDIO=1 VER=portada node gen.mjs && FULL=1 flock /tmp/hyperframes.lock node prev.mjs 1.0 renders/prev/por`
(VER=portada = cámara de P1 un poco más cerca) → `portada-src/fondo-limpio.png`; después `SINAUDIO=1 node gen.mjs`.

## Voces (partes/procesar.sh) — elegidas por STT y duración, NO escuchadas
Gustavo **Alnilam** · Mónica **Laomedeia** · Pepe **Algieba** · Tito **Enceladus** · cartel **Rasalgethi**.
m1 01-c (atempo 1,05) · g2 02-e (retoma: el STT oye solo "peón" en todas; la e tiene el hueco "tu | peón" en
silencedetect) · m3 03-a (1,05) · g4 04-c · m5 05-c · g6 06-a (la única que el STT oye "Te lo descuento") · p7 07-c (1,06;
P5 y Q1, MISMO archivo) · m8 08-b · p9 09-a (P5 y Q1) · g10 10-d (retoma lineas-r1.tsv: a/b/c el STT oía "fimaca" /
"firma k"; la d "firma acá"; P6 y Q1, MISMO archivo) · narrador 11-c · g12 12-c · m13 13-c (el STT no oye el "¡Ah!") ·
t14 14-c (1,08) · g15 15-b · t16 16-b (pausa 0,42 → 0,28) · g17 17-c · m18 18-b · g19 19-a (1,04).
CORTE (silencedetect -38 dB): m1 0,8 · p7 0,75 · m13 0,98 · t14 1,48 · t16 0,78 · m18 0,6. Guion sin cambios de texto.

## Duración y planos (s): 48,87
Parte 1 0-19,93 · cartel 19,93-22,09 · parte 2 22,09-45,58 · cierre 45,58-48,87 (parte 2 + cierre = 26,8 s, 55 %).
P1 0 (CORRALONES + "Fin de mes, 18:00."; general alto desde adelante a la izquierda: Gustavo, el cuaderno, Mónica de
perfil con el dedo en la hoja) · P1g 1,85 ("Tu peón.") · P1m 2,73 (Mónica desde el lado de Gustavo, él oculto) · P2 4,62
(cenital del cuaderno: los 4 renglones se encierran en rojo 4,82/5,22/5,62/6,02; rótulo "Retiros que no reconoce: 4 ·
$ 38.360" 6,24) · P3 6,82 (los dos; Gustavo con el dedo en la firma: "Firmó acá.") · P3i 7,87 (inserto de la columna
FIRMA, los resortes ≥ 80 % del ancho: "Eso es un resorte.") · P3p 9,33 (la pausa 0,65 s: los dos mirando, el camión
que pasa, la música cortada) · P4 9,98 (Gustavo: "Te lo descuento."; tacha el total con el lápiz de carpintero; rótulo
"Descontado" con guía al total) · P5 12,21 (contraplano al portón: Mónica se va, entra Pepe con la carretilla vacía;
"Buenas…" / "¿Y vos quién sos?") · P5p 16,71 (Pepe de frente desde el lado de Mónica: "Pepe." y el "…" mudo) · P6 17,81
(Gustavo, el cuaderno que se desliza hacia Pepe: "Firmá acá.") · P6i 18,81 (cenital: la mano de Pepe firma el renglón
del 30/11: otro resorte; "Descontado" sigue) · cartel · Q1 22,09 (mañana, "Día 12, 7:30.": Pepe entra por el portón,
la cámara lo sigue) · Q1g 25,38 ("¿Nombre?") · Q1p 26,03 (Pepe de frente: "Pepe.") · Q1t 26,73 (tablet: autorizados,
busca "Pepe", la fila verde; rótulo) · Q1f 27,72 (retiro: "Firmá acá.", la firma resorte con el dedo, foto con flash,
"Retiro registrado ✓"; rótulo "Quién, qué y para qué obra") · Q2c 29,87 (celular de Mónica en su obra: el aviso con la
foto, OK / No lo reconozco; rótulo "Le llega al instante, con foto") · Q2m 31,12 (Mónica en el terreno, Pepe llega con
la carretilla cargada y saluda: "¡Ah! Ese es Pepe."; toca OK → el celular 3D dice "Confirmado") · Q3 33,63 ("Día 18,
16:10.", Tito: "Doce hierros del ocho…") · Q3t 36,78 (tablet: "No está en la lista"; "No figurás."; Pedir autorización
→ Esperando) · Q3c 38,08 (celular de Mónica: ¿Autorizás a Tito? → No lo reconozco → No autorizado; rótulo) · Q3b 39,3
(Tito con la billetera y la tablet "Rechazado": "Bueno. Pago yo.") · Q4 41,03 (el encuadre del cuadro 0, "Fin de mes,
18:00.": "¿Algo para descontar?") · Q4c 42,29 (estado de cuenta: 4 renglones, Tito rechazado en gris, Total $ 33.800,
Reconocidos 3 de 3, Pagar → Pagado ✓; rótulo "La cuenta clara, al día") · Q4m 43,74 (Mónica: "Nada. Ya conozco a Pepe.";
Pepe pasa por el patio con la carretilla cargada y saluda; ella le devuelve el saludo; el cuaderno cerrado en el estante
entre el pizarrón y el portón) · C 45,58 (Gustavo a cámara, tarjeta CUENTA desde 45,86, línea chica desde 46,97).

## Mundo
Galpón de presupuesto (origen) con luz de tarde (`luces("tarde")`: fondo durazno 0xf0dcc4, sol cálido bajo); "manana" en
Q1/Q1g/Q1p; la obra de Mónica (x = XC, calle de presupuesto sin camiones) en Q2m. G0 Gustavo (-0,55, -0,6) · MON0
(0,38, 0,62) · el cuaderno (CUA_A: -0,2, 0, ry 0,6; en P6 se desliza a CUA_B 0,4, 0, ry 0,83) · Pepe entra por el portón
PE_A (2,2, -4,3) → PE_B (2,1, -1,3) → PE_C (0,98, 0,52) · Mónica sale MO_A → MO_B → MO_C → (1,2, -2,0) · Tito TITO0.
Objetos nuevos: el cuaderno de retiros (lienzo 3072 x 2194 que se redibuja: círculos, tachón, renglón 5 y su firma), la
firma `resorte()` (cicloide alargada de 7-8 vueltas y cola; la misma en la tablet), la birome con piolín (TubeGeometry que
se rehace), el cuaderno cerrado del estante, la carretilla (vacía / cargada con 4 bolsas; los puños en las manos de
Pepe), la mano de Pepe del inserto P6i (MANO_P), el lápiz de carpintero en la mano, la billetera, la carpeta de Mónica
que se cierra. Avatares por render target: Gustavo, Mónica, Pepe, Tito, Raúl (genérico de casco dibujado) y la foto del
retiro (Pepe con la carretilla cargada).

## Mezcla (MEDIR=1 node gen.mjs)
mezcla.wav -14,1 LUFS, pico -3,0 dBFS. Voz contra resto (ventanas pareadas): mediana +24,8 LU, mínimo +11,1 LU. Tramos sin
voz: máximo -32,1 LUFS. silencedetect (-50 dB, 0,12 s): ningún silencio. SFX nuevos: rueda de carretilla (BigSoundBank
#2516) y obturador (#2394), créditos en fuentes.md; el resto, los del reel de origen.

## Pasadas propias
- prev a-l (capa 3D): las cámaras de P1/P1g/P1m/P3p/P4/P5/P6 (Mónica tapaba, Gustavo cortado, Pepe de espaldas
  tapando a Gustavo); la cenital del cuaderno (más alta: la hoja entera); el inserto de la firma (el dedo de Gustavo se
  retira); P6i con la mano proxy (el brazo de Pepe llenaba el cuadro); el cruce de Mónica y Pepe en P5 (se pisaban: ella
  sale antes, él entra 0,4 s más tarde; distancia ≥ 0,9 m); P5p y Q1p nuevos para ver a Pepe de frente en "Pepe."; Q1
  mira al portón (antes quedaba vacío); el casco de Pepe a 1,1 (asomaban mechones); textos del celular que se salían.
- pasa1 y pasa2 (snapshots cada 0,5 s con la capa HTML, renders/snap/pasa1 y pasa2): cartel (el texto se va 0,5 s antes:
  no se pisa con el iris), estado de cuenta (el monto pisaba el nombre: ahora abajo a la derecha), Gustavo oculto en
  P1m, Q3 y Q3b (su oreja y el lápiz entraban por el borde), tablet del cierre más adentro.
- `check --json`: 0 errores.

## Dudoso / para los revisores
- 48,9 s (el plan decía ~43): 19 parlamentos + 3 reusados. Si hay que recortar: P3p (0,65), Q1 (la entrada por el portón
  dura 3,3 s), Q4c/Q4m, o atempo en p7/t14.
- Voces sin escuchar: g2 "Tu peón." (¿se oye el "tu"?), g10 "Firmá acá.", m13 "¡Ah!".
- P1: la mitad de abajo es el frente navy del mostrador (el cuaderno se lee recién en P2); Mónica queda al borde derecho.
- P1m y Q2m/Q4m: Mónica muy cerca (las cabezas grandes llenan el cuadro).
- P5 (14,0 s): Pepe pasa por delante de Mónica en profundidad (no se tocan, pero se ven juntos un instante).
- P6: Pepe de espaldas en primer plano a la derecha; Gustavo chico a la izquierda.
- P6i: la mano de Pepe es un proxy (manga + mano) y el piolín cruza la hoja en vertical.
- Q1 final (≈25 s): la cámara sigue a Pepe y termina con su nuca en primer plano 0,5 s.
- Q2m: el celular 3D de Mónica es chico ("Confirmado" casi no se lee; se entiende por el ding).
- Q3/Q3b: la tablet tapa el pecho de Tito; "Rechazado" se lee chico en la tablet 3D (grande en Q3c).
- Pepe a veces lleva una mano a la cabeza al saludar (el saludo de Q2m se lee raro).
- Sin render ni portada (pedido del coordinador).

## Corrección ronda 1 · 46,0 s
Planos (s): P1 0 · P1g 1,85 · P1m 2,73 · P2 4,62 · P3 6,52 · P3i 7,57 · P3p 9,03 · P4 9,53 · P5 11,51 · P5p 16,01 · P6 17,11 ·
P6i 18,13 · cartel 19,13-21,29 · Q1 21,29 · Q1g 24,38 · Q1p 25,03 · Q1t 25,73 · Q1f 26,59 · Q2c 28,52 · Q2m 29,42 · Q2ok
31,21 (nuevo: "Confirmado ✓" en el celular en su mano) · Q3 31,83 · Q3t 34,83 · Q3c 35,98 · Q3b 36,93 · Q4 38,66 · Q4c
39,92 · Q4m 40,92 · C 42,7 (CUENTA 42,98). Parte 2 + cierre 24,7 s (54 %).
- Voces: g6 sin los 0,26 s de aire (`atrim=start=0.22`); g10 retomada (lineas-r2.tsv, 5 tomas g-k: g/h/j "firma acá",
  i "simanca", k "fimaca"; elegida la j, 0,72 s; el STT no escribe tildes); t14 atempo 1,14 (CORTE 1,4); g19 con 0,12 s
  de cola y fundido 0,1. Sin escuchar todavía.
- Mezcla: limitador final a 0,8 (-1,9 dBFS, ataque 3 ms; antes 0,675 aplastaba 5-8 dB), cama +5 dB bajo "Eso es un
  resorte." para que el corte seco se oiga, whoosh + pop en el corte a Q4, zumbido.wav (gchase, CC0) en lugar de
  zumbido-largo.wav (borrado). MEDIR: -14,1 LUFS, pico -1,8 dBTP, mediana voz-resto +25,0 LU, mínimo +4,8 LU en 11,5 s
  (es el arranque de "Buenas.": la ventana toma la voz a -29 subiendo; un cuadro después ya está > 15 LU), sin voz máx
  -32,2, sin silencios.
- Arte: carretilla (el giro de los mangos tenía el signo al revés: bajaban a las rodillas; ahora suben a ~0,7 m y la
  carretilla va 1,55 m adelante: los puños quedan en las manos de Pepe, fuera de las piernas) · P6i: puño con nudillos y
  pulgar sobre la birome, manga hacia Pepe, piolín que cae a la hoja y va a la espiral, sin la esquina navy suelta,
  encuadre más cerrado · sin la burbuja "Firmá acá." en P6i · P5: Pepe ya en el portón cuando dice "Buenas.", caminos más
  separados, cámara más abierta · "…" con cola hacia Mónica (fuera de cuadro) · Pepe gira hacia Gustavo después del corte
  a P6; Q1 termina con Pepe de frente · saludos con el brazo arriba y afuera (Mónica y Pepe) y Pepe más a un costado en
  Q4m · INS_O sin los caños del andamio, con la mano de Mónica (palma, dedos a la izquierda, pulgar a la derecha, manga
  crema) · Q2ok · Q3: tablet sobre el mostrador al costado de Tito, cámara que se acerca, billetera más grande, rótulo
  "Rechazado: no se cargó a la cuenta" con guía a la tablet en Q3b · cuadro 0: cámara de frente y alta (los dos enteros,
  el cuaderno al medio, menos mostrador), CORRALONES a 138 px, chip a 70 px · P3p más abierta · P3i con la burbuja abajo ·
  Q4c: el total y "Reconocidos" recién con los 4 renglones · textos de interfaz a ≥ 44 px de lienzo · "+ Nuevo retiro"
  y "¿Autorizás a Tito" dentro de su caja.
- Guion: parte 2 en diciembre (estado de cuenta "Diciembre", 12/12 · 18/12 · 22/12 · 27/12); "Los carga Mónica o su
  capataz"; camioneta de la obra (pickup crema sin marca) en el patio del corralón y en la obra: la carretilla va y viene
  a cargarla; Q4c con el rótulo verde "Descontado: $ 0 · La cuenta clara, al día"; "Rechazado" en las tres pantallas;
  descripcion.txt con "40 bolsas portland · Retiró: Pepe" y "otras cuarenta bolsas"; portada.json sin "nota".
- Pasadas: prev r1a-r1f; renders/snap/r1a (cada 0,5 s), r1c (cuadro anterior, el del corte y el siguiente a 30 fps en los
  28 cortes: ninguna burbuja sobrevive al corte), r1d (cada 0,5 s desde 0,25). `check --json`: 0 errores.
- Sin arreglar: manos de Tito (son las de personajes.js con dedos; de cerca se ven redondas), P2 con el encabezado
  "Noviembre" justo al borde, P6 con la carretilla navy sobre el frente navy, Q1 al principio Pepe chico en el portón,
  pizarrón cortado detrás de Gustavo en el cierre, "¡Ah!" y "Tu" a escuchar.

## Corrección ronda 2 · 45,77 s
Planos (s): P1 0 · P1g 1,85 · P1m 2,73 · P2 4,62 · P3 6,52 · P3i 7,57 · P3p 9,19 · P4 9,69 · P5 11,67 · P5p 16,17 · P6 17,27 ·
P6i 18,29 · cartel 19,29-21,45 · Q1 21,45 · Q1g 24,54 · Q1p 25,19 · Q1t 25,89 · Q1f 26,75 · Q2c 28,68 · Q2m 29,58 · Q2ok
31,37 · Q3 31,99 · Q3t 34,99 · Q3c 36,14 · Q3b 37,09 · Q4 38,82 · Q4c 40,08 · Q4m 41,08 · C 42,86 (CUENTA 43,1; cierre
2,91 s).
- Voces: m5 retomada (lineas-r3.tsv, tomas d-i: las seis las oye "eso es un resorte" como primera alternativa el STT sin
  contexto, script del revisor `rev-cc-sonido-r2/stt.mjs`; elegida la g, 1,22 s). g19 con atempo 1,12 y 0,06 s de cola
  (sin contexto "Comenta cuenta y te mando…"; a 1,15 salía "comienza"). Paso seco de la frenada de Mónica.
- Arte: Q4m Pepe se frena en el portón a la derecha de Mónica, suelta la carretilla y saluda con la mano abierta, Mónica
  de 3/4 a cámara (cámara más atrás) · P5 Mónica sale por el portón y dobla detrás de la pared antes de que Pepe pase
  adelante; vuelve dos pasos para "¿Y vos quién sos?"; la cámara sigue a Pepe hasta la punta del mostrador (en cuadro
  toda su línea) · P6i birome más corta (termina en el puño), sin el capuchón blanco, pulgar al costado · INS_O con
  revoque gris liso (sin ladrillos) y dedos con contorno marrón · Q2m Pepe entero, saluda con la izquierda abierta lejos
  del casco · P3 Gustavo entero, Mónica oculta en ese plano · P2 la hoja entera de ancho (es el máximo sin girar el
  texto: ~40 % del alto) · cuadro 0 con la cámara más baja de mira (el pizarrón queda detrás de CORRALONES) y el chip
  pegado a la caja · "Pagado ✓" · guion.txt con la duración y los tramos reales.
- Mezcla: -14,1 LUFS, pico -1,8 dBTP, mediana +24,6 LU, mínimo +4,5 en 18,5 s (la cola de "Firmá acá." contra el
  whoosh del inserto: la voz ya terminó en 18,21; artefacto de la ventana), sin voz máx -32,3.
- Pasadas: prev r2a-r2d; renders/snap/r2a (cada 0,5 s), r2c (cuadro anterior/corte/siguiente en P2, P3, P3i, P5, P5p,
  P6, P6i, Q2m, Q2ok, Q4m, C), r2top (cuadro 0 y Q4). `check --json`: 0 errores.
- Sin arreglar (bajos): dedos de la mano de Mónica siguen siendo pastillas (ya no sobre ladrillos), P6 con la carretilla
  navy sobre el frente navy, el cuello largo de Tito, pizarrón cortado detrás de Gustavo en el cierre, sliver de "$ 520"
  arriba de CORRALONES.

## Corrección ronda 3 · 45,77 s (igual que r2)
Planos (s): P1 0 · P1g 1,85 · P1m 2,73 · P2 4,62 · P3 6,27 · P3i 7,22 · P3p 8,84 · P4 9,34 · P5 11,32 · P5p 15,82 · P6 16,92 ·
P6i 17,94 · cartel 18,94-21,1 · Q1 21,1 · Q1g 24,19 · Q1p 24,84 · Q1t 25,54 · Q1f 26,4 · Q2c 28,33 · Q2m 29,23 · Q2ok
31,02 · Q3 31,64 · Q3t 34,64 · Q3c 35,79 · Q3b 36,74 · Q4 38,47 · Q4c 39,73 · Q4m 40,73 (Pepe frena 41,08, saluda 41,58) ·
C 42,86 (CUENTA 43,1, línea chica 43,72; cierre 2,91 s).
- Ritmo: +0,35 s de aire entre "Ya conozco a Pepe." y "Comentá CUENTA" (hueco m18→g19 0,17 → 0,53 s; `T.c = fin(m18) +
  0,41`), sacados del hueco mudo m3→g4: el montaje P2 con los círculos cada 0,24 s (1,9 → 1,65 s; rótulo visible 0,57 s)
  y g4 a 0,2 s del corte a P3 (antes 0,3). Todo lo que va después de P2 se corrió -0,35 s; la duración no cambia.
- Arte: P6i el cuerpo de la birome termina dentro del puño (ya no asoma la tapa por arriba de la mano; solo la punta va a
  la hoja) · INS_O (Q2c/Q2ok/Q3c): sin palma, manga ni contorno; dedos cápsula de verdad (ShapeGeometry, antes el
  RoundedBox de 4 mm de espesor dejaba esquinas rectas) que asoman por detrás del borde izquierdo, pulgar cápsula sobre el
  borde derecho y el talón detrás del celular · Q2m Pepe saluda con la DERECHA (lado libre del cuadro; sale de la
  manija con lev), gira recién después de soltar la carretilla; cámara CQ2m más abierta (fov 54) con Mónica entera · Q4
  con cámara propia CQ4 (fov 50: Gustavo y Mónica enteros) y "¿Algo para descontar?" arriba de la cabeza, sobre el
  pizarrón · Q4m Pepe frena en T.para con la carretilla de costado, la suelta y recién ahí gira (0,45 s) y saluda: la
  carretilla ya no rota · P4 cámara más atrás y hacia Gustavo (cabeza entera) y la burbuja más arriba · cuadro 0 la
  cámara mira 0,12 m más arriba: "$ 520" queda detrás de CORRALONES · "Pagado ✓" con espacio.
- Sonido: carretilla de Q4m hasta T.para + golpe seco (madera-golpe -46) cuando se apoya · carretilla y pasos de P5
  hasta T.p7 + 2,3 y de Q1 hasta T.p7b + 2,85 (Pepe todavía empuja) · pop del "…" mudo · tic de "No autorizado" -3 dB ·
  paso10.sh con TP=-1,7 (las dos pasadas).
- Línea chica del cierre desde DUR - 2,05 (≥ 2 s en pantalla, lo pedía el check).
- Mezcla (MEDIR=1): -14,0 LUFS, pico -1,6 dBFS, mediana voz-resto +23,9 LU, mínimo +5,1 en 36,5 s (artefacto: la voz
  t16 arranca en 36,86; en ventanas de 50 ms el cuerpo de "Bueno" está 22-30 dB arriba del resto), sin voz máx -31,8.
- Portada: `portada-src/fondo-limpio.png` (LIMPIO=1 VER=portada, t 1,0; cámara nueva [-0,3, 1,9, 3,25 → -0,12, 1,2,
  -0,05, fov 44]: Gustavo entero detrás del mostrador y Mónica con el dedo en el cuaderno, las caras entre y 500 y
  1100; abajo queda el frente navy para el texto). portada.json sin cambios (cumple el punto 7). Sin correr portada.mjs.
- Pasadas: prev r3a-r3d y por-*; renders/snap/r3 (48 cuadros: cuadro 0, P2 y su corte, P4, P6i, Q2c/Q2m/Q2ok, Q3c, Q4,
  Q4c, Q4m cada 0,1-0,15 s en el frenado y el corte a C). `check --json`: 0 errores.
- Sin arreglar (bajos): asoma cortado "PRECIOS" del pizarrón arriba de CORRALONES en el cuadro 0 (bajarlo más mete los
  precios entre la caja y el chip), P2 con texto ~30 px, piolín recto de P3i, P5 de 4,5 s y Pepe de espaldas, P6
  carretilla navy sobre navy, Q1 Pepe cortado en "Buenas.", cuello de Tito y tablet cortada en Q3, pizarrón cortado en
  el cierre, "Pago yo." / "Pepe." suelto sin retomar (sin escuchar), huecos de 0,17-0,2 s del ping-pong.
