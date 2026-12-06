# ferreteria-gremio · notas del constructor (06-12)

Proyecto con la forma de `reels/corralon-cuenta` (gen.mjs, mezcla bus → ganancia → limitador, prev.mjs / prev2.mjs / snap.sh /
hojas.sh / medir.py / medir-sfx.py / paso10.sh). Todo sale de `node gen.mjs`. La escena 3D entera está en `assets/tres.js`
(se armó una vez con trozos del tres.js de corralon-cuenta + secciones nuevas; desde ahí se edita DIRECTO).
`assets/personajes.js` = el de corralon-cuenta + **ELENCO.rulo** y el peinado **"rulosCortos"** (bolitas chicas con la
frente y las orejas libres). Susana es la de ferreteria-encargo (config en tres.js), con la cartera al hombro derecho.

## Comandos (desde reels/ferreteria-gremio)
```
TOMAS="a b c" bash partes/reintentar.sh   # tomas Gemini (partes/lineas.tsv; LINEAS=partes/lineas-r10.tsv para "Eso. Nada.")
bash partes/medir-tomas.sh                # recorta y mide "oyó:" (partes/rec/medidas.tsv)
bash partes/procesar.sh                   # assets/voice/ desde las tomas elegidas (+ palabras-g18.json; copia el narrador)
node gen.mjs                              # todo; SINAUDIO=1 no rehace la mezcla; MEDIR=1 stems; LIMPIO=1 / VER=portada
python3 medir.py                          # voz contra resto por tramos de 0,5 s (después de MEDIR=1 node gen.mjs)
python3 medir-sfx.py assets/audio/mezcla.wav assets/audio/stem-voz.wav   # tramos sin voz (techo -31)
flock /tmp/hyperframes.lock node prev.mjs "t1,t2" renders/prev/x         # solo la capa 3D (~16 s por 6 cuadros)
flock /tmp/hyperframes.lock node prev2.mjs "t@px,py,pz,mx,my,mz,fov t" renders/prev/x   # una cámara por cuadro
./snap.sh "t1,t2,…" nombre                # snapshots con la capa HTML, con el candado (~35 s por 24 cuadros; 98 en ~2,5 min)
flock /tmp/hyperframes.lock npx --yes hyperframes@0.8.206 check --json
flock /tmp/hyperframes.lock npx --yes hyperframes@0.8.206 render --workers 2 -o renders/ferreteria-gremio.mp4
bash paso10.sh                            # → renders/ferreteria-gremio-final.mp4
```


## Voces (partes/procesar.sh) — elegidas por STT y duración, NO escuchadas
Gustavo **Alnilam** · Susana **Vindemiatrix** · Rulo **Achird** · cartel **Rasalgethi** (toma reusada de parrilla-no-vuelve).
s1 01-c (atempo 1,04; cuadro 0, P5 y Q1: MISMO archivo; "oyó: Gustavo me haces precio de gremio") · g2 02-c · s3 03-c
("cambié un cuerito"; la b la oía "culito") · g4 04-a (0,86 s; P1, P2 y P5; el STT escribe "10%") · r5 05-a (atempo 1,07;
P2 y Q2) · s6 06-c ("colega") · g7 07-b (P4 y Q4) · r8 08-b ("nada") · g9 09-c · **r10 10-c** ("eso nada", pausa interna
0,43-1,04 s; hay 7 tomas a-g: a "eso no", b/g "hizo nada", d/e "eso nada", f "eso") · g12 12-c · g13 13-a · r16 16-a (el STT
no oye el "¡Uh,") · r17 17-c · g18 18-a (3,02 s). s14 "Dos puntos." (14-b) y r15 "Colega." (15-a) están en assets/voice
pero NO se usan (recorte de la parte 2 que prevé plan.md).
CORTE (silencedetect -38 dB): s1 0,45 · r5 0,72 · g7 0,72 · r10 1,0 · g12 0,74.

## Duración y planos (s): 48,87
Parte 1 0-23,2 · cartel 23,2-25,37 · parte 2 25,37-45,78 · cierre 45,78-48,87 (parte 2 + cierre 23,5 s, 48 %; con el cartel 52 %).
P1 0 (FERRETERÍAS + "Sábado, 9:30."; general de frente: Susana de perfil con el cartoncito en alto, Gustavo, Rulo con la
caja, el pizarrón A) · P1g 2,25 · P1s 3,52 (Susana y "CUERITOS ×2") · P1d 4,86 (Gustavo marca: visor 180) · P2 6,17 (la caja
al mostrador) · P2g 8,56 (el mismo gesto: visor 10.800) · P2t 9,62 (tickets; círculos 9,96/10,14; rótulo 10,04) · P2c 11,27
(el puño, sin contacto) · P4 12,69 (P3 fundido acá: chip + "13 semanas sin Rulo" + contador; "¡Rulo!" 13,74) · P4r 15,42
"Nada." · P4g 16,13 "¿Y entonces?" · P4p 17,13 (pausa 0,68 s; "Eso. Nada." 17,75) · P5 19,64 · cartel · Q1 25,37 · Q1g 27,6
(señala el QR) · Q1c 28,38 (tarjeta de Susana) · Q2 29,98 · Q2t 32,28 (panel; "A vos se te nota." encima) · Q2r 33,93
(tarjeta de Rulo 960 → 1.080) · Q3 35,33 (Dejaron de venir → Aviso enviado 36,03) · Q3c 36,73 (aviso, fondo de obra) · Q3u
38,28 "¡Uh, la cinta!" · Q4 39,82 (Rulo ENTRA) · Q4r 41,67 "Me escribieron." · Q4c 42,78 (1.200, ¡Premio!, Canjeado ✓) ·
Q4m 44,28 (la cinta + "Semanas sin Rulo: 13 → 3") · C 45,78 (GREMIO 46,24; línea chica 46,84).

## Qué cambió respecto del plan
- Recortes previstos en plan.md: P3 fundido con el arranque de P4; tickets 1,65 s; sin "Dos puntos." / "Colega." de Q2; Q4
  termina con la cinta (el estirado y el chasquido van dentro de Q4m, 1,5 s). "¿Y entonces?" SE DEJÓ (0,84 s).
- Aun así 48,9 s (el plan decía 44,8). Para bajar: sacar "¿Y entonces?" (-0,9), tickets a 1,4, Q3 y Q3c a 1,2, Q2r a 1,1.
- El portón da a la vereda (antes patio); pizarrón entre Gustavo y el portón; pared de cajoncitos detrás de Gustavo.
- La tablet no gira a la vista (Gustavo queda fuera de cuadro en Q2): el giro se cuenta con el k-creak y el inserto.
- En P5 el pizarrón no se ve (está en la pared del portón, mirando hacia adentro).
- Susana lleva el cartoncito en la izquierda (en el general queda entre ella y Gustavo) y la stilson de P5 en la derecha.
- Tarjeta de Susana: se agregó "Premio a los 1.200 puntos: cinta métrica de 8 m" para no dejar media pantalla vacía.
- "Te faltan N" cuenta con los puntos (240 → 120; en Q4c 120 → "¡Llegaste a 1.200!").

## Mezcla (MEDIR=1 node gen.mjs)
mezcla.wav -14,0 LUFS, pico -1,7 dBFS. Voz contra resto (ventanas pareadas): mediana +25,9 LU, mínimo +16,5 LU. Tramos sin
voz: máximo -31,4 LUFS. La música (pizzicato) baja 0,45 s antes de la pausa y vuelve en P5; corta seca en el stinger.
Solo SFX de assets/sfx (los de corralon-cuenta); la cinta usa k-metal-liviano-2 + k-tick-4 y k-metal-click (no bsb-cinta).

## Pasadas propias
- prev a/b/c (capa 3D, 5 rondas): general de frente rearmado tres veces (personajes de espaldas, cartoncito tapando a
  Gustavo, Rulo cortado), P1s (el brazo cruzaba la cara), caños verticales que tapaban a Rulo → inclinados, P2c fuera de
  la pared, P4/P5 reencuadrados, cámara dentro de la cabeza de Rulo en Q1g, cartel interior cortado → sacado, caja de caños
  en la obra, caños cruzando la cara de Gustavo en Q4m (la caja se gira en ese plano).
- renders/snap/p1a, p1b, p2a (pasada 1, cada 0,5 s) y pasa2 (pasada 2, 98 cuadros cada 0,5 s) + p2b, p2c, fin.
- `check --json`: 0 errores (avisos de dead_stretch: no cuenta el canvas 3D; igual que la base).

## Dudoso / para los revisores
- Voces sin escuchar: sobre todo r10 "Eso. Nada." (que suene amable), g4, s6, r8.
- Duración 48,9 s y parte 1 de 23,2 s.
- P1: Susana y Rulo de perfil; Susana roza el borde izquierdo y Rulo el derecho; la burbuja tapa las piernas y parte de la caja.
- P4: la espalda de Gustavo ocupa mucho; Rulo entra chico por la derecha. P5: Susana chica al fondo (cabeza ~200 px), la
  stilson casi no se lee; un tercio derecho es pared navy.
- Q1g: la tablet se ve de atrás (negra) delante de Gustavo. Q2 primer cuadro (29,98-30,15): Rulo agachado apoyando la caja.
- Q4m: la cinta métrica queda chica en las manos de Rulo; revisar manos/cinta cuadro por cuadro (44,3-45,8) y la caja que
  cambia de orientación entre Q4r y Q4m. Q4: la burbuja de Gustavo apunta fuera de cuadro.
- Tiradores de Rulo y rulos: revisar en primer plano (P4r/P4p se ven bien en mis cuadros).
- Cierre: 0,45 s de Gustavo antes de la tarjeta; QR y tablet ocultos en C.
- Sin revisar cuadro por cuadro los cortes (solo cada 0,5 s).

## Ronda de corrección r1 (06-12, otro constructor) · revision-guion-r1.md
- **M1** `rot3` / `rot3b` quedan en pantalla todo P4 (hasta "Nada.", 13,69), durante "¡Rulo! ¿Qué te hicimos?".
- **M2** "$ 10.800 × 13 =" / "$ 140.400" (contador en pasos de 10.800) en tres.js, descripcion.txt, fuentes.md, plan.md,
  guion.txt y ganchos.md. **ideas.md lo cambia el coordinador.**
- **M3** sin el contraplano P2g: el segundo "Diez por ciento." suena sobre los tickets (globo arriba, sin cola); círculos
  y rótulo al terminar la voz; tickets 1,75 s. Entrada de P4 0,6 s; aire tras "Colega." 0,25; g4 +0,2; cola de P5 0,2;
  P5 arranca 0,35 tras "Eso. Nada."; P2 0,1 tras g4. **46,93 s · parte 1 21,27 · cartel 21,27-23,44 · parte 2 + cierre
  23,49 s = 50,06 %** (con cartel 54,7 %).
- **M4** tablet con `volvio`: "cada semana · 10 compras".
- **B1** Q2r: el celular entra con 1.080 fijo, chip "+120" con pop, barra 90 % quieta, "Te faltan 120" (sin contar; SFX: pop + ding).
- **B2** Q4: Rulo entra con las manos libres y el celular en alto (CELU_R visible en Q4); la caja aparece en el mostrador
  en Q4r con el golpe.
- **B4** descripcion.txt: "le llega un aviso automático". **B5** guion.txt al día (tiempos, P3 fundido, sin "Dos puntos."
  / "Colega." de la parte 2). **B6** la palabra es **GREMIO** (ideas.md dice PUNTOS: lo corrige el coordinador). B3, B7 no.
- Arte (pasadas propias a1, a2 cada 0,5 s + cortes): la cinta de Q4m quedaba DETRÁS del cuerpo de Rulo (CINTA_R → adelante,
  escala 2,2) y Rulo cortado en el borde derecho (CM corrida a x 0,3); rotQ4 arriba (y 300) para no tapar las manos; Q2:
  Rulo giraba y agachaba la cabeza detrás de los caños (sin giro); P4g: el estante del fondo le cruzaba los hombros a
  Gustavo como un yugo (cámara baja, 1,1 m).
- Render 41 min (capture 40m56s, software GPU) · paso10 1m43s · final 46,93 s, -14,0 LUFS, pico -1,6 dBFS.
- Portada: VER=portada = los tres en el mostrador (cámara [-0,38, 1,8, 3,9 → -0,38, 1,0, -0,2], t 1,2), `portada-src/fondo-limpio.png`; "Sábado, 9:30." / "¿Me hacés precio?" / FERRETERÍAS.
- Mezcla: -14,0 LUFS, pico -1,7 dBFS; voz − resto mínimo +9,6 LU (mediana +26,0); sin voz máx -32,4 LUFS.

## Ronda de corrección r2 (06-12) · revisores independientes r1 (arte, sonido, guion)
- Q4: cámara CE desde el lado de los clientes: Gustavo en el mostrador a la izquierda (saluda, "¡Rulo!") y Rulo entero
  que entra por el portón; contraplano nuevo **Q4g** (Gustavo de frente, "¿Qué te hicimos?") desde g7b + CORTE − 0,08.
- P2c: cámara corrida (x 1,0, y 1,8): Gustavo asoma entre Susana y Rulo; la caja girada (los caños no le tapan la boca);
  globo "Colega." arriba a la izquierda (no pisa el pizarrón); puño a la altura del pecho, hacia Rulo.
- P4: plano más abierto (Gustavo chico a la izquierda, Rulo entero caminando). P5 en tres planos: general (Gustavo
  entero), **P5s** Susana con la cajita y la stilson en su línea, **P5g** push-in a Gustavo en "Diez por ciento.".
- Q2r: "Total 1.080" + "Esta compra: +120". Q1g: la tablet acostada en el atril hasta Q2 y Gustavo señala el QR con el
  índice (sin lápiz en la mano). "Cinta métrica" con ajuste al ancho (≥ 22 px de margen). Q4m: la cinta más baja y
  menos estirada (no sale por el borde). Cierre: cámara más alta (la cara arriba de la tarjeta, la oreja adentro),
  tarjeta en top 1070 y línea chica en 1500. CA más cerrado (sin franja de piso). Chat del aviso ya escrito al entrar.
  Avatar de Tito con ojos, nariz y boca. Tickets: círculo más chato (no corta "Gremio"), fecha a 46 px. Q3u: encuadre
  corrido (la oreja adentro).
- Tiempos: tickets 1,4 s; Q2t 1,45; Q2r 1,25; Q3 1,15; "¡Uh, la cinta!" arranca sobre el chat (q3c + 0,55, globo arriba;
  el chip "Tres semanas sin Rulo." se va antes) → hueco sin voz 31,0-34,24 (3,2 s). Para mantener la solución ≥ 50 %:
  Q1c 1,8 s, Q4r +0,25 (Rulo levanta el celular), Q4c 1,65, Q4m 1,85, hold de Q3u 0,45. g18 arranca 0,15 s antes del
  corte; cola 0,2 s después de "ferretería"; cierre 2,99 s. **45,7 s · 50,07 %.**
- Sonido: highpass 75 Hz en voces y camas de calle; duck de la música en el remate k 0,85 (queda en 15 %); pasos de P4
  hasta g7 + 0,1; sin música en el cartel; roce de tela antes de "Colega."; limitador 0,72; paso10.sh exige TP ≤ -1,8.
- Guion: chip de Q1 "Otro sábado, 9:30."; portada "¿Sos del gremio?" con fondo limpio nuevo (VER=portada más abierto:
  las dos caras y el pizarrón entre y 285 y 1635); plan.md y guion.txt al día.

## Ronda r3 (06-12)
- Q4m arranca con la cinta ya en las manos de Rulo (sin vuelo desde el mostrador; Gustavo no la "pasa"). Q4r: la caja
  cae derecha al mostrador en los primeros 6 cuadros (0,2 s) y el golpe suena al tocar (q4r + 0,2).
- r8 "Nada." +2,5 dB. g4 rehecho desde partes/tomas/04-gustavo-a.wav con 40 ms más de arranque (la D estaba recortada
  por el silenceremove a -45 dB): 0,95 s.
- P4g 5 % más abierto; P5 sin globo en el general (entra con el corte a Susana, P5s = s1c + CORTE − 0,02); Susana con la
  stilson de perfil (mango y mordaza) al costado, el puño lejos de la cabeza; rótulos de las 13 semanas a la izquierda
  (sobre la espalda de Gustavo); "Tus puntos" en todas las tarjetas; panel y chip "+120" entran casi enseguida; Rulo de
  espaldas en P2c más girado. Q4g arranca en g7b + CORTE (sin el globo "¡Rulo!" solo en el primer cuadro).
- SFX: sin la tecla de la registradora sobre los tickets; el chirrido de la tablet cuando entra el panel. Cartel: el iris
  abre en P2 − 0,02 (después de "…tarde"), el cartel queda debajo hasta que termina de abrir; chip "Otro sábado" en q1 + 0,3.
- 45,93 s · 50,04 %. medir.py: único tramo bajo 6 LU a los 31,5 s = la cola de "…nota." (voz -26,9 LUFS apagándose).

## Ronda r4 (06-12)
- P5s: la stilson separada de la cabeza (de perfil, al costado, X 0,35) y la mano dentro del cuadro (cámara CS5 mirando a x 0,38, fov 54).
- Q2r cuenta 960 → 1.080 con el chip +120 (6 tics). "Me escribieron." 0,15 s después (la caja ya cayó). "¡Rulo!" de Q4 abajo, sobre el mostrador (no tapa el pizarrón).
