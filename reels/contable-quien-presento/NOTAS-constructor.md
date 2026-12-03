# contable-quien-presento · notas del constructor (03-12)

Forma de parrilla-comanda / contable-consultas: todo sale de `node gen.mjs` (assets/tiempos3d.js, compositions/*.html,
index.html, assets/audio/mezcla.wav). La escena 3D entera está en `assets/tres.js` (escrita para este reel sobre el estudio
de contable-consultas, sin patio ni panadería). `assets/personajes.js` = el de contable-consultas + `ELENCO.belen` (nueva).

## Comandos (desde reels/contable-quien-presento)
```
TOMAS="a b c" bash partes/reintentar.sh   # tomas Gemini (partes/lineas.tsv); LINEAS=partes/lineas-06b.tsv para extras
bash partes/medir-tomas.sh                # recorta silencios a partes/rec/ y mide duración + "oyó:" (partes/rec/medidas.tsv)
bash partes/procesar.sh                   # assets/voice/ desde las tomas elegidas (filtro de teléfono, atempo, partes/comprimir.py)
node gen.mjs                              # todo; SINAUDIO=1 no rehace la mezcla; MEDIR=1 stems; LIMPIO=1 / VER=portada; CON_A5=1 con la línea de Adriana en Q1
python3 medir.py                          # voz contra resto por tramos de 0,5 s (después de MEDIR=1 node gen.mjs)
python3 medir-sfx.py assets/audio/mezcla.wav assets/audio/stem-voz.wav   # tramos sin voz (techo -31)
flock /tmp/hyperframes.lock node prev.mjs "t1,t2" renders/prev/x        # solo la capa 3D (acepta "t|cam;t|cam")
./snap.sh "t1,t2,…" nombre && ./hojas.sh renders/snap/nombre            # snapshots con el candado
flock /tmp/hyperframes.lock npx --yes hyperframes@0.8.206 check --json
flock /tmp/hyperframes.lock npx --yes hyperframes@0.8.206 render --workers 2 -o renders/contable-quien-presento.mp4
bash paso10.sh                            # → renders/contable-quien-presento-final.mp4
```
Portada: `VER=portada LIMPIO=1 SINAUDIO=1 node gen.mjs && FULL=1 flock /tmp/hyperframes.lock node prev.mjs 6.9 renders/prev/por`
→ `cp renders/prev/por/t-006.90-0.png portada-src/fondo-limpio.png`; después `SINAUDIO=1 node gen.mjs` (¡no olvidar!: si no, el
index queda sin capa plana) y, desde la raíz, `flock /tmp/hyperframes.lock node herramientas/portada.mjs contable-quien-presento`
(portada.mjs exige un mp4 aunque use el fondo limpio: hice la portada con un mp4 negro de 1 cuadro en renders/, ya borrado).

## Voces (partes/procesar.sh) · elegidas por STT y duración, no escuchadas
Adriana **Autonoe** · Lucas **Sadaltager** · Belén **Despina** · Fernández **Sadachbia** (filtro de teléfono de línea:
300-3400 Hz + asoftclip + compresor) · cartel **Rasalgethi** (toma nueva 10-a, atempo 1,12 → 2,52 s; el cartel dice "Un
sistema / de vencimientos / más tarde…").
f1 01-c (2,56 s; se reusa igual en Q4) · a1 02-b · l1 03-c · b1 04-b · a2 05-b (pausa interna 0,81 → 0,38) · l2 06-b · a3 07-b
(atempo 1,06) · f2 08-b · a4 09-a · a5 11-a (NO se usa: sin la línea de Q1, decisión por largo) · l3 12-a · a6 13-b · f3 14-b · a7 15-a
(pausa → 0,24) · f4 16-c · l4 17-b (pausa → 0,24) · a8 18-a (atempo 1,12, en minúscula en el .txt).
"BPS" salió bien leído en todas las tomas (STT "bps"): no hizo falta "be pe ese".
**A escuchar:** l2 "Depende de quién lo abra.": el STT oyó "habrá" en 06-a/b/f, "abre" en 06-d, "habla" en 06b (texto
"ábra"); quedó 06-b. l4 "Yo. Lucas.": el STT oye solo "Lucas" (el "Yo." está antes de un silencio). a8 "Comentá": el STT
escribe "Comenta" (no distingue el acento).
partes/comprimir.py: acorta cada silencio interno (silencedetect -38 dB) a N s (silenceremove no los tocaba).

## Mundo y objetos nuevos
- Estudio de contable-consultas de mañana, con la pared del fondo en z = -2,0 para que entren TRES escritorios: Adriana en
  (0; 0,42) de frente a la cámara; atrás a su derecha el escritorio doble de Lucas (-2,06) y Belén (-0,64), enfrentados,
  cada uno con su monitor apaisado y los post-its (Caveat, crema y verde claro: "¡OJO!", "VENCE 18", "¿LLAMAR?", "IVA",
  "FERNÁNDEZ ?", "NO OLVIDAR", uno con la esquina levantada; solo parte 1). Almanaque de pared (noviembre con el 18 en rojo
  apagado / diciembre limpio). Ventana detrás de Adriana, 3 estanterías, lámpara verde apagada.
- **Monitor apaisado de Adriana** (0,62 × 0,39, a su DERECHA) que gira sobre el pie en P3 (ry -3,85 → -2,78) hacia Lucas y
  Belén; pantalla canvas 1440 × 906: planilla compartida (letras de columna, números de fila, fila de Fernández en rojo
  apagado, cursor verde de planilla en "YO" / "EL OTRO") · tablero de vencimientos (Sin responsable 3 → 0, circulito con
  inicial, "Sin asignar" punteado rojo, estados Pendiente / En curso / Presentado ✓, la fila abierta "Presentado por:
  Lucas ✓") · panel del mes (118 → 141, 46 → 23, 0, 0; tareas de los tres).
- **Teléfono de escritorio** (de dist-cliente-grande, más grande): base navy con cuna, teclado crema y pantallita verde
  "FERNÁNDEZ / FERRETERÍA" (solo mientras hay llamada); tubo con dos copas; **cable en espiral** rehecho por cuadro (curva que
  cuelga + resorte). El tubo va a la oreja IZQUIERDA (la que ve la cámara del cuadro 0) con la mano izquierda; tapa el
  micrófono con la DERECHA (espejo del plan: con el monitor y el teléfono como quedaron, la oreja derecha quedaba tapada).
  En P3 la izquierda va al monitor y el tubo queda "apretado con el hombro" (sigue a la cabeza).
- Mouse navy inalámbrico; celular de Lucas sobre su escritorio (aviso → tarea → Empezar → En curso → Presentado ✓ + PDF).
- **Belén** (ELENCO.belen): trigueña, coleta alta castaño casi negro (lazo verde), camisa salvia 0x8fa88a, sin lentes.
- Fernández: solo avatar (bigote gris, camisa navy3) en las burbujas de teléfono (cabecera navy con ícono de tubo + avatar
  + "Fernández · ferretería") y en la tarjeta del comprobante.
- Portada: cámara propia (VER=portada) con Lucas y Belén enfrentados, los monitores con post-its y el almanaque con el 18.

## Tiempos (48,27 s; parte 2 + cierre 23,99 s = 50 %)
P1 0-2,75 (ESTUDIOS CONTABLES + "Día 19, 9:05.", Fernández desde 0,15) · P1b 2,75 (tapa el tubo, gira la silla, la cámara
sube por encima del hombro; a1 3,0) · P2 5,03 (pan corto: l1 5,13 / b1 6,53) · P3 7,63 (gira el monitor) · P3i 8,13 (planilla,
push-in a "YO"; a2 8,23) · P3m 10,36 (la pausa de 0,8: se miran) · P3l 10,98 (l2 11,10) · P3r 12,42 (Belén asiente, rótulo
"72 clientes · 3 personas / 1 planilla" con guía al monitor de Belén) · P4 13,37 (a3 13,52; chip rojo $ 7.300 desde 16,16) ·
P5 16,48 (f2 16,58) · P5i 19,19 (de "YO" a "EL OTRO") · P5c 19,84 (primer plano; a4 20,14 tras 0,6 s de pausa; parpadeo lento) ·
P5f 21,09 (se miran) · cartel 21,64-24,28 · Q1 24,28 ("Diciembre.", sin post-its) · Q1i 25,03 (asignaciones 25,43 / 25,85 /
26,27; "Cada vencimiento, con nombre") · Q2 27,32 ("Día 15, 10:00.", vibra 27,44) · Q2i 27,87 (aviso; l3 28,32; Empezar 28,99;
Presentado 29,61) · Q3 30,26 (panel; "Nada queda de nadie" 31,26) · Q4 32,51 ("Día 19, 9:05.", f1 otra vez 32,71; a6 35,42;
comprobante 36,42, "Enviado ✓" 37,80; f3 38,03; a7 39,31) · Q4b 40,0 (Belén, puño arriba) · Q5 41,21 (f4 sobre "Presentado
por: Lucas ✓") · Q5l 42,49 (l4 42,64; rótulo "Ahora “yo” tiene nombre" 43,85) · C 44,63 (cuelga; a8 44,75; tarjeta desde
"vencimientos" 44,87 = 3,4 s; línea chica 46,77).

## Mezcla
TECHO por efecto -38,5 (+OFF 8,7, como contable-consultas), cama pizzicato con duck antes de "Depende…" y de "El otro.",
cortada seca en el stinger; en la parte 2 la cama baja en los tramos sin voz (Q1i, Q2, Q3). medir.py: voz-resto mínimo
+10,8 LU (ventanas pareadas). medir-sfx.py: máximo sin voz -31,8. mezcla.wav -14,0 LUFS, pico -4,7 dBFS.
`check --json`: ok, 0 errores en todas las categorías.

## Pasadas propias
- r0 (prev 3D): cámaras demasiado cerca (los personajes son cabezones: todo se alejó ~1,5-2×); el tubo en la oreja derecha
  quedaba del lado oculto y tapado por el monitor → monitor a la derecha de Adriana, tubo a la oreja izquierda; insertos del
  monitor con la silla de Adriana delante → silla oculta en insertos; P3 con la cámara dentro de la cabeza de Lucas; P3l con
  la cámara dentro del pelo de Adriana; Q2i con la taza verde encima del celular y la mano de Lucas tapando la pantalla
  (sin toque con la mano; Lucas oculto en el inserto); texto "Responsable: Lucas" cortado (textAlign heredado); Q4b la mano de
  Belén en la boca; tablero y panel con letras chicas → más grandes (≥ ~36 px en el cuadro).
- p1 (cada 0,5 s desde 0,02): P2 Lucas y Belén de espaldas → giro "de teatro" (se miran en diagonal hacia la cámara); P4/P5
  Adriana muy cerca → cámara desde el escritorio doble; la sien con la derecha; Q2 Lucas de espaldas → mira el celular de
  cara; Q5l muy cerca.
- p2 (desde 0,27) y p3 (desde 0,15): sin defectos graves nuevos. Reencuadres finales de P3, Q1i/Q3/Q5 (monitor un poco más
  grande), Q5l.

## Flojo / para los revisores
- En P3 (7,6-8,1 s) el tubo queda en la oreja sin mano (la izquierda gira el monitor): desde ese ángulo parece flotar.
- El "pulgar" de Belén es un puño levantado (el elenco no tiene pulgar suelto).
- Los insertos del monitor apaisado: la pantalla llena el ancho pero ocupa ~35 % del alto (tablero y panel ~36-40 px).
- l2 ("abra"/"habrá") sin escuchar; a5 no se usa (CON_A5=1 la pone y alarga ~2,7 s).
- Render final no hecho (lo hace el coordinador).

## Corrección r1 (arte r1 + sonido r1 + guion r1, decisiones del coordinador) · sin render
**47,27 s.** Parte 1 0-20,83 · cartel 20,83-23,55 · parte 2 23,55-47,27 = 23,72 s (50,2 %) · cierre C 43,38 (tarjeta 44,27-47,27 = 3,0 s).
Planos: P1 0 · P1b 2,75 · P2 4,98 · P3 7,40 · P3i 7,85 · P3m 10,01 · P3l 10,63 · P3r 12,07 · P4 12,92 · P5 15,93 · P5i 18,60 ·
P5c 19,18 · P5f 20,38 · cartel 20,83 · Q1 23,55 · Q1i 24,25 · Q2 26,30 · Q2i 26,80 · Q3 28,89 · Q4 30,84 · Q4m 33,54 · Q4w 36,19 ·
Q4b 39,20 · Q5 39,80 · Q5l 41,36 · C 43,38.
- Tubo: OREJA corregida (estaba ~10 cm afuera de la cabeza): pegado a la oreja izquierda, la mano a la altura de la mejilla;
  lámpara corrida 18 cm a la derecha. P3: el tubo queda en la oreja mientras la izquierda gira el monitor; reencuadre.
- P4/P5: cámara del lado del tubo (oreja izquierda), más abierta; sin la mano en la sien (atravesaba el pelo); "baja la vista"
  solo con los ojos (los anteojos ya no se rompen).
- Q4 partido en tres: Q4 (el llamado, encuadre de P1) · Q4m contraplano más cerrado y de frente en "Presentado el quince…" ·
  Q4w de nuevo el general; corte a Q4b DESPUÉS de "Belén. El dieciséis." y sin burbuja en Q4b. El comprobante se va 0,12 s
  antes de "¿Y lo del BPS?"; "Enviado ✓" en la cabecera de la tarjeta.
- Q5: "Presentado por: Lucas ✓" dentro de la fila IVA (segunda línea, fila resaltada), opacidad 1 desde el primer cuadro.
- Planilla: el push-in encuadra CLIENTE…RESPONSABLE (Fernández entero, sin medias columnas). Tablero y panel rehechos para el
  recorte del inserto (contenido en x 80-1360, dos líneas por fila, panel 2 × 2, letra ≥ 44 px de lienzo ≈ 36-40 px en cuadro).
- Celular de Lucas: "15 de diciembre" (sin día de la semana), textos más grandes, "Mío." arriba del celular; Lucas oculto en el inserto.
- P2/P3m/P5f: Lucas y Belén giran la cara 3/4 a cámara (los anteojos de perfil tapaban el ojo); Belén sin aros.
- Q2 más bajo; Q5l más abierto (la mano entra entera); P1 sin Lucas cortado en el borde.
- Cartel: bloque 8 % más chico; el texto se va 0,44 s antes del final (antes de que abra el iris).
- Portada: cámara más abierta y Lucas/Belén 15 cm más al centro solo en VER=portada (las dos caras enteras); sello en 330 px,
  escala_grande 0,86. "SCALERICS" sigue en y ≈ 1656: es la plantilla común (herramientas/portada.html, bottom 250 px), no la toqué.
- Voces: l2 sigue siendo 06-lucas-b (6 tomas nuevas "06c" con tono que marca "A-bra": el STT oye "habrá" en todas; en la
  envolvente de 06-b la primera sílaba de "abra" está ~8 dB arriba de la segunda y cae: acento llano. Hay que escucharla.)
  f4 = 16b-fernandez-b (STT "quién me lo presento") y +2 dB; l4 +2 dB; a8 = 18b-adriana-b SIN atempo (STT "Comenta
  vencimientos y te mando…"). partes/comprimir.py arreglado (sacaba N s del silencio en vez de dejar N s).
- Mezcla: ring audible (techo -35 / -39 en Q4), whoosh-cinematic en el cartel, la cama del cartel entra 0,45 s después del
  stinger (corte seco), duck de la música desde el fin de Fernández hasta "El otro." (pausa seca), click de EL OTRO -3 dB,
  parte 2 sin pozo (duck 0,25 en vez de 0,6). medir.py: voz-resto mínimo +14,2 LU; medir-sfx.py: máximo sin voz -31,0;
  -14,0 LUFS, pico -4,0 dBFS. check --json: ok.
- guion.txt: la línea de Adriana en Q1 marcada como no usada.
- NO hecho: total 47,3 s (no 46): sin tocar las pausas de los remates y con el corte a Q4b después de a7, la toma nueva de f4
  (+0,28 s) y a8 sin atempo (+0,3 s), es lo más corto que da; fuente independiente para BPS (fuentes.md, sin WebSearch en esta
  corrida); el "pulgar" de Belén sigue siendo un puño y mira a cámara (de espaldas no se lee); sello de la portada sigue
  "ESTUDIOS CONTABLES" (lo pide el plan).

## Corrección r2 (guion r2)
**47,23 s.** Parte 1 0-20,78 · cartel 20,78-23,50 · parte 2 23,50-47,23 = 23,73 s (50 %) · C 43,33. Todo se corrió -0,05 s desde l2.
- **N1:** en Q4/Q5 (día 19) las cinco filas del tablero quedan "Presentado ✓" (Taller Rolo IVA 18 y Súper Héctor BPS 17
  ya no quedan "En curso"). Los vencimientos no cambian (no chocan con la planilla de noviembre). En Q1/Q2 (antes del 15)
  Taller Rolo sigue "En curso", que es correcto.
- **N2:** el recorte de "Presentado por: Lucas ✓" no era el borde de la fila: lo tapaba la pastilla "Presentado ✓" de la
  misma fila (dibujada después). En la fila resaltada la pastilla pasa a ser solo "✓" y la línea sube 6 px (y + 96, 50 px):
  se lee entera, sin tocar el borde.
- **fuentes.md, punto 2:** Tributo Simple + IMPO Ley 17.963 como fuentes independientes del BPS (de revision-guion-r2.md).
- **guion.txt:** encabezado y rangos de cada bloque con los tiempos reales (antes, estimados).
- **Portada:** sello "CONTABLES" (rubro corto, regla 7); cámara VER=portada un poco más abierta (fov 59, z 2,1) y Lucas/Belén
  0,21/-0,19 al centro: la cabeza de Lucas y la coleta de Belén ya no tocan el borde. fondo-limpio.png rehecho.
- **Voces (STT):** a2 "acá dice yo Quién es yo" (bien) · a8 "Comenta vencimientos y te mando…" (bien; "Comenta" sin tilde es
  normal del STT) · l2: 3 tomas nuevas 06d con el texto "Depende de quién lo ábra." (tilde para forzar la llana):
  06d-b da "depende de que lo abra" dos veces (con y sin silencio alrededor) → es la única toma de las 13 con "abra" llano
  estable; el "quién" queda débil (STT "que"). Elegida 06d-b (procesar.sh). La vieja quedó en partes/tmp/l2-06b-backup.wav.
- Mezcla: medir.py voz-resto mínimo +8,1 LU (39,5 s: arranque de f4 con el whoosh de Q5; ≥ 6), resto ≥ +11.
- check --json: ok, 0 errores. Snapshots de P3l/P3r, Q4 y Q5 mirados.
- Render r2 (corrección guion r2): 964 s (16 min, --workers 2, SwiftShader). paso10.sh → renders/contable-quien-presento-final.mp4,
  47,27 s, -14,0 LUFS integrado, pico -4,0 dBFS (true peak y astats), LRA 9,4, sin clipping; medir-sfx.py máximo sin voz -31,4.
  Portada rehecha (sello "CONTABLES") y mirada; hoja de cuadros cada 2 s del final mirada.

## Corrección r2 (arte r2)
- M1: la burbuja de Lucas sale en min(fin de l1, b1 - 0,32) (antes del paneo); la de Belén entra en b1 - 0,04: ~8 cuadros sin burbuja, nunca encimadas.
- M2: "Enviado ✓" = envio + 0,55 (≈ 35,39; la tarjeta sale en ≈ 36,10: 0,7 s visible); la notificación de audio sigue a T.enviado.
- M3: planilla: título en x 96 (50 px) y "(compartida)" 34 px: "VENCIMIENTOS · NOVIEMBRE (compartida)" entra entero; la vista entera de P3i
  arranca ya en alto 0,92 corrida a x -0,032: la columna E (¿LISTO?) queda fuera de cuadro desde el primer cuadro.
- M4: P3: mientras gira el monitor, la cabeza se ladea hacia el tubo (-0,45) y el tubo gira 1,5 rad sobre el parlante: queda apretado
  entre la mejilla/oreja y el hombro (LADEA_P3 / ROT_P3 en tres.js).
- M5: P5i, Q1i y Q3 miran 0,15 m más abajo (BAJA_INS): el monitor sube en el cuadro (franja navy de ~560 a ~300 px) y abajo entra el
  escritorio con teclado y mouse. P3i y Q5 sin cambio (tienen el globo arriba).
- B1: s10-palabra dura DUR - ini + 0,1: la tarjeta cubre el último cuadro.
- BAJAS: panel: "Presentados" = suma de las tres barras en cada cuadro (117 = 12+54+51 al arrancar, 141 al final); CAM_P1 (P1, Q1, Q4)
  13 cm a la derecha: sin la tajada de la cara de Lucas (queda su mano en el escritorio, al fondo a la izquierda); Q5l: el brazo de Lucas
  sube en arco por el costado (sin cruzar la cara).
- check --json ok (0 errores); voz-resto mínimo +8,1 LU (sin cambio).
- Render r2 arte: 878 s; final 47,27 s, -14,0 LUFS, pico -4,0 dBFS, máximo sin voz -31,4. Mirados: tira 30 fps de 6,0-6,5 (sin burbujas encimadas), 35,3 s (Enviado ✓) y el último cuadro (tarjeta entera).

## Retoque r3
- P5i sin BAJA_INS (vuelve a la mirada centrada de r2: planilla en el medio, sin 45 % de escritorio liso). Rueda del mouse metida en el
  cuerpo (flotaba como una barrita crema). Notificación de "Enviado ✓" -44 → -41 (cae con voz).
- Render 1518 s; final 47,27 s, -14,0 LUFS, pico -4,0 dBFS, máximo sin voz -31,4, voz-resto mínimo +8,1. check ok. Mirados del mp4 final:
  18,8 · 25,0 · 29,5 · 40,5 y cuadro por cuadro en la entrada (18,57) y salida (19,13) de P5i: cortes limpios.
