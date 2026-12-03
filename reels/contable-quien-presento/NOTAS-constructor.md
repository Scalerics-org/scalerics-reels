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
