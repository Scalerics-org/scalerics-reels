# estetica-consultas · notas del constructor (02-12)

Proyecto con la forma de estetica-sesiones: todo sale de `node gen.mjs` (assets/tiempos3d.js, compositions/*.html,
index.html, assets/audio/mezcla.wav). La escena 3D entera está en `assets/tres.js`, armada con partes de
`reels/estetica-sesiones/assets/tres.js` (utilidades, set del centro, living, tarjetas pegadas a la cámara, insertos) +
lo nuevo. `assets/personajes.js` = el de estetica-sesiones con una opción nueva: `pestanasLifting` (siete arcos largos
curvados hacia arriba; Jimena en la foto y en Q3).

## Comandos (desde reels/estetica-consultas)
```
TOMAS="a b c" bash partes/reintentar.sh                              # tomas Gemini (de a una por la cuota)
LINEAS=partes/lineas-extra.tsv TOMAS="d e f" bash partes/reintentar.sh   # retomas de 09 y 10
bash partes/medir-tomas.sh      # recorta silencios a partes/rec/ y mide duración + "oyó:" (partes/rec/medidas.tsv)
bash partes/procesar.sh         # assets/voice/ desde las tomas elegidas (filtro de celular en j1 y j2)
node gen.mjs                    # todo; SINAUDIO=1 no rehace la mezcla; MEDIR=1 stems; LIMPIO=1 sin capa plana ni globos
python3 medir.py                # voz contra resto por tramos de 0,5 s (después de MEDIR=1 node gen.mjs)
./snap.sh "t1,t2,…" nombre      # snapshots con el candado
flock /tmp/hyperframes.lock node prev.mjs "t1;t2@px,py,pz,mx,my,mz,fov" renders/prev/x   # solo la capa 3D (FULL=1 a 1080)
flock /tmp/hyperframes.lock npx --yes hyperframes@0.8.206 render --workers 2 -o renders/estetica-consultas.mp4
bash paso10.sh                  # paso 10 (loudnorm en dos pasadas) → renders/estetica-consultas-final.mp4
```

## Duración
45,03 s. Parte 1 0-20,17 · cartel 20,17-22,47 · parte 2 22,47-45,03 = 22,56 s (50,1 %). Beats: P2 (celular, Sofía)
3,52 · P3 (Jimena, foto y audio) 8,27 · P3b (Lorena, "Divinas." 12,94, rótulo $ 17.100 13,87) 12,29 · P4 15,17 (cajón
18,09-18,92, vibra 19,02/19,37/19,72) · Q1 living 22,47 · Q1i chat del agente 23,32 · Q1j bandeja 26,27 · Q1k agenda
27,67 · Q2 29,17 · Q2i panel 31,58 · Q3 33,83 · Q3i 37,27 · Q3b 39,17 · C 41,17 (línea chica 42,54).
Para llegar al 50 % se sacaron del plan: la vista de la lista de mensajes al principio de P2 (queda el rótulo "Sin
contestar: 14 · desde el domingo a la noche"), el segundo "Lore, ¿arrancamos?" de P4 y la vuelta al living de las 23:47.
Voces aceleradas: l2 ×1,12, j1 ×1,18, j2 ×1,1, j3 ×1,08, l7 ×1,04 (ver partes/voces.md).

## Mundo / planos
Gabinete de estetica-sesiones: camilla derecha (Carolina de frente, respaldo levantado, toalla en las piernas, parches de
gel verde pálido bajo los ojos); Lorena parada a la derecha de la cabecera (0,5, -2,3) con guantes navy (material de las
manos cambiado, puño más claro; se los saca en Q3 en "Ya te contestó."); carrito nuevo con cajón a su derecha (0,98, -1,9,
rot -0,3) con el kit de lifting arriba (frasquitos 1 y 2, dappen, microcepillos, pinza, escudos) y toallas abajo; lámpara
lupa prendida detrás a la izquierda; Vale al fondo a la derecha con una pila de toallas. Living de Lorena en x = 30
(sillón crema, almohadones navy y verde pálido, mesita navy con el termo y el celular; Lorena con buzo verde apagado y mate).
P1 general (cuadro 0) · P2/P3 inserto del celular de Lorena (mano enguantada) · P3b Lorena de 3/4 · P4 plano medio
(Lorena, Carolina, carrito) · cartel · Q1 living (push-in a la mesita) · Q1i/Q1j inserto del celular (fondo navy de
noche) · Q1k inserto de la agenda · Q2 = P1 · Q2i inserto del panel · Q3 Jimena en la camilla con el espejo y Lorena ·
Q3i inserto del celular de Jimena · Q3b Jimena de cerca · C Lorena a cámara en la recepción.
La FOTO de Jimena es un render a canvas (512 px) del personaje con `pestanasLifting`, recortado al centro.

## Mezcla
Como estetica-sesiones (bus +6 dB → compresor → ganancia a -14 LUFS → limitador). Solo SFX del repo (vibra,
notification, cajón abre/cierra, key-press, click-soft, cero, ticks, pop, whoosh, stinger). Las vibraciones dentro del
cajón con pasabajos 1400 Hz. medir.py: mínimo +12,9 LU voz sobre el resto. Mezcla -14,1 LUFS, pico -3,2 dBFS.

## Pasadas propias
- Armado (prev.mjs, 8 hojas): Carolina con una vincha que le cruzaba la frente → sin vincha; parches blancos parecían
  anteojos → verde pálido más chicos; P4 con la cámara detrás del paño de la pared (columna navy en cuadro) → cámara
  dentro del gabinete; P3b con el brazo de Carolina en primer plano y después pegada al pelo de Lorena → cámara de frente
  a 3/4; la FOTO con la cara deformada por la cercanía → cámara más lejos y recorte; espejo de Jimena fuera de cuadro y
  después pegado a la cara → mano más baja y adelante, y lo deja sobre la toalla al agarrar el celular; living con la cara
  de Lorena cortada arriba y parpadeando al entrar → cámara más alta, sin parpadeo; Q2 con Lorena de espaldas → más de
  3/4; "Agenda de la semana" cortado → fit; "Te la pasó a vos" pisado por la consulta → tarjeta más alta; el globo del
  segundo audio quedaba hasta el final → hasta que abre el cajón; poses con una clave en 1e6 que bloqueaba las siguientes.
- Pasada 1 (hyperframes snapshot cada 1 s desde 0,1, renders/snap/p1): P1/Q2 con los personajes chicos y media pantalla
  de piso → cámara más cerca (fov 60); el push-in del living dejaba a Lorena sin cara → termina más abierto.
- Pasada 2 (cada 1 s desde 0,6, renders/snap/p2): P4 con la cara de Carolina cortada en el borde izquierdo → cámara más
  a la izquierda y fov 61; el panel arrancaba vacío → las filas desde antes del corte.
- Pasada 3 (alrededor de cada corte ±0,05 s, renders/snap/p3): la bandeja arrancaba vacía → filas desde antes del corte.
- check --json: 0 errores (warnings de siempre: canvas al borde, dead_stretch que no ve el canvas, el chip "Domingo,
  21:14." 0,85 s).
- Portada: fondo LIMPIO=1 de P3b (13,3 s) con cámara propia (ver "cam" en portada.json): Carolina con los parches y
  Lorena con guantes y el celular, sonrisa apretada, en la mitad de arriba; "Lunes, 17:40." / "¿Te gustan?" / ESTÉTICA.
  portada.mjs pide el mp4 aunque haya fondo_limpio: se generó con un mp4 de relleno que después se borró.

## Flojo / para los revisores
- Parte 2 + cierre = 50,1 %: justo. Si hay que estirar algo, que sea en la parte 2.
- P4: mientras abre el cajón Lorena queda de espaldas (gira hacia el carrito); "Arrancamos." se dice de espaldas.
- Q2: Lorena inclinada sobre Carolina, se le ve más el pelo que la cara; el microcepillo es chico.
- La foto de Jimena: los ojos miran un poco distinto (paralaje del render cercano).
- El STT oye "arrancamos" en "Ya arrancamos." (las 6 tomas): hay que escucharlo.
- Vale casi no se ve (al fondo a la derecha, entra en P4).

## Ronda 1 de corrección (3 revisores, 02-12)
**45,5 s.** Parte 1 0-20,27 · cartel 20,27-22,57 · parte 2 22,57-45,5 = 22,93 s (50,4 %). P3b 10,46 (corta mientras sigue el
audio) · "Divinas." 12,78 · P4 14,86 (cajón 17,76; "Arrancamos." 18,06; cierra 18,88; vibra 19,23/19,55/19,87) · Q1i 24,02 ·
Q2 29,87 · Q2i 32,28 · Q3 34,53 · Q3i 37,97 · Q3b 39,87 · C 41,87 (tarjeta desde 42,29; 3,2 s).
Arte:
- P4 nueva: cámara adentro del gabinete junto a la pared derecha; el carrito (más adelante, 0,95/-1,5) en primer término,
  Lorena camina hasta él y mete el celular de 3/4, el cajón se cierra y vibra con el rótulo "Sin contestar" a la manija;
  Vale (más al centro, 0,88/-2,85) de testigo; Carolina sonríe en "Arrancamos.", que Lorena dice mirándola.
- Una sola boca en todos: en personajes.js (labiosPegados) el labio queda recto al abrir y la boca abierta cuelga de él.
- Parches más finos, más afuera y más abajo (no anteojos). Guantes navy claro con puño crema. Franja de la chaqueta de
  Lorena navy2 (no más aros verdes). Jimena con zapatos crema (no asoman por la toalla).
- Living: giro corto de cabeza (la cara entera), Lorena un poco más adelante en el sillón.
- Q2: Lorena derecha, el microcepillo en alto (×1,7) hacia Carolina.
- Insertos del celular sin la mano/pulgar y 50 px más arriba; avisos de Pau y Mónica apilados arriba sin pisar el chat
  ("Conseguí, gracias igual." a 46 px); chat de Jimena más compacto (la onda no pisa "0:04", el audio entra).
- P1 con el kit entero (cámara mira más a la derecha). P3b más cerrado en Lorena. Q3: espejo más grande con dorso crema,
  más bajo, Jimena le dice "Divinas." mirándolo. Q3b más abierto, globo arriba de la cabeza. Reloj movido a la izquierda
  (ya no sale de las cabezas). Cierre: Lorena más grande y arriba, tarjeta en 1020 y línea chica en 1530, sin la tablet.
- Chat del agente: "escribiendo…" antes de la respuesta y scroll cuando entran la seña y "Seña paga".
- Textos: "$" con espacio duro; chips, horas y encabezados ≥ 42 px de canvas; chips sin aplastarse; "Jimena · audio" a
  y 330 (y sigue en P3b mientras suena); globo de Carolina entero desde el cuadro 0; colas a la boca.
Sonido: paso10.sh con LRA=20; duck 0,35; compresor del bus thr -18 ratio 1,5; SFX listados subidos (techo -31 a -35);
"Arrancamos." 0,3 s después del cajón y el cierre después de la voz; tecleo + "escribiendo…" y pop en la seña en Q1; cama
-35 en la parte 2; tics en los cortes a Q2, Q3 y Q3b; fade-in 40 ms en l5. medir.py: mínimo +7,1 LU (32,5 s, cola de "Ya
arrancamos." contra el panel: el ding se corrió a +0,25). Mezcla -14,0 LUFS, pico -3,4 dBFS.
Guion: sin chips "WhatsApp"/"Instagram"; "sáb 10:52"; "Láser piernas: $ 1.800 la sesión. Tengo lugar:"; huecos Jue 16:00 ·
Sáb 15:00; lunes 17 ocupado en la agenda; chip del domingo 1,45 s; Pau.
No hecho: l1 "Contesto las de ayer": 3 retomas con pista de acento (02-lorena-d/e/f) y el STT sigue oyendo "contestó"
(la e es "contesto la malla" y le falta "ya va"): queda la b; hay que escucharla.
Pasadas: prev.mjs (4 hojas), snapshots renders/snap/r1a (20 cuadros clave) y r1b (cada 1 s desde 0,35). check: 0 errores.
Portada rehecha (fondo LIMPIO de 13,6 s con la cara nueva de Carolina; el sello ya no tapa el reloj).

## Ajuste de mezcla (antes del render de la ronda 2)
- La música ya no pasa por el techo de -31 (ese es por efecto): `o.musica` usa su propio techo (parte 1 -26,5, cartel -28,
  parte 2 -24,5). En los huecos de Q1 (23,5-29) queda en -23,7 a -27,4 LUFS momentánea; parte 2 33-40 entre -24 y -28.
- TECHO = -33 antes de la ganancia final (+1,6): cada efecto queda en ~-31/-32 medido solo (los que se pisan, p. ej. tics +
  ding de la agenda, suman ~-26).
- medir.py: voz ≥ 6,9 LU sobre el resto mientras habla. Mezcla -14,0 LUFS, pico -3,4 dBFS.
- `MEDIR=1 node gen.mjs` escribe además stem-musica.wav y stem-sfx.wav; `python3 medir-huecos.py` mide música y SFX solos en
  los tramos sin voz.

## Ronda 2 de corrección (02-12)
**45,43 s.** Parte 1 0-20,22 · cartel 20,22-22,52 · parte 2 22,52-45,43 = 22,91 s (50,4 %).
- Cajón: el celular cae adentro del cajón abierto (los puntos se calculaban dos veces corridos y quedaba afuera); queda
  adentro al cerrar. P4 con la cámara más alta (se ve el hueco).
- Q2: plano nuevo desde arriba a la izquierda: Carolina adelante y Lorena de frente detrás, con la mano (IK) hacia el ojo y
  el microcepillo ×2,6. Carolina con la sonrisa limitada (0,25) mientras tiene los parches.
- Parches planos crema opacos, sin borde, más abajo y afuera. Sin parpadeos de Lorena en P3b, Carolina en Q2, Jimena en
  Q3; sonrisa apretada más angosta.
- Insertos que arrancan más cerca (×1,28 anclado arriba) y se abren cuando el contenido llena (P2, Q1i, Q3i); bandeja y
  panel con las filas casi juntas.
- Q3 más abierta (Lorena entera), Jimena mira el espejo.
- Bajas: fondo sólido detrás de los avisos; la foto de Jimena desde el corte; pestañas más largas y gruesas; buzo
  gris-verde; funda navy en el celular de Jimena.
- Sonido: clac del cajón antes de "Arrancamos." (l4 a abre + 0,42) y el golpe del cierre; music duck 4,5 dB alrededor de
  los toques/dings que venden; sin notificación en Q3; j2 0,3 s después de la notificación; whoosh de Q3i después de la
  cola de l6 y duck extra ahí.
- Voz: l1 "Ya va. Estoy contestando las de ayer." (02-lorena-h, atempo 1,1; el STT oye exacto).
- Guion: chip "agente de IA" sobre la respuesta (Sofía sin chip); huecos del láser Mar 16:00 · Sáb 15:00.
- medir.py (umbral de voz -30): mínimo +7,1 LU. Música en los huecos de Q1 -24 a -27. Mezcla -14,0 LUFS, pico -3,4.
- Snapshots cada 0,75 s (renders/snap/r2, 61 cuadros). check: 0 errores. Portada rehecha (fondo de 13,75 s).

## Ronda 3 (retoque final, 02-12)
**45,43 s.** Parte 2 + cierre 22,75 s (50,1 %).
- Rótulo de la plata desde "Divinas." (12,76) y sigue abajo en P4 hasta 15,5 (2,7 s); P3b 0,3 s más corto.
- Cajón: la mano izquierda baja con el celular por delante de la bandeja hasta la manija, abre, entra al cajón abierto, lo
  suelta adentro (queda en el piso del cajón y viaja con él), cierra (golpe) y recién ahí Lorena gira a 3/4 hacia Carolina
  y dice "Arrancamos."; el cajón vibra después.
- Q2: "Lore, ¿arrancamos?" en el general; "Ya arrancamos." en un plano nuevo Q2b de Lorena sola de 3/4 mirando hacia abajo,
  con el microcepillo grande en la mano (Carolina oculta en ese plano), globo arriba con la cola a la boca. Sin parpadeo.
- Parches: media luna rellena 4 veces más gruesa, opaca, adentro de la cara. Con la boca abierta no se dibuja el labio
  (una sola boca, todos los personajes).
- Q3 cámara 20° a la derecha (Lorena de 3/4). Living: desde la rodilla con Lorena y la mesita (más cerca del sillón)
  enteras; el push-in termina en el celular con la cabeza adentro. Cierre: tarjetas de 860 px, la línea chica termina en
  ~1590; cola 0,05 s.
- Sonido: los ducks que se pisan usan el mayor (no el producto): la música en los huecos queda entre -24 y -33; tic del
  corte a Q2 0,1 s antes y -2 dB. Voz ≥ +9,7 LU (umbral -30).
- Bajas: burbujas que salen más lejos del borde; "Jimena · audio" tapa la cabecera entera; filas de bandeja y panel 0,15 s
  antes.
- Bug encontrado y arreglado: un comentario en línea se había comido `carolina.poner(...)` (Carolina en el origen).
- Snapshots: renders/snap/r3 (28 cuadros en los puntos marcados) y r3b; check 0 errores; portada rehecha (13,75 s).

## QA final (r4, 02-12)
**45,47 s.** Parte 2 + cierre 22,78 s (50,1 %). P3b 0,25 s más corto y colas más cortas para mantener el 50 %.
- Cajón con CORTE: P4 general hasta abre - 0,35 (Lorena camina al costado del carrito, delante del cajón, con el celular
  levantado); inserto P4k del frente del cajón: la mano enguantada toma la manija, abre, entra por delante de la bandeja,
  suelta el celular (cae acostado a lo ancho, adentro), vuelve a la manija y cierra con el golpe; P4r: Lorena de 3/4
  "Arrancamos." con el cajón y "Sin contestar 1·2·3". Verificado a 30 fps 16,9-20,4 (renders/snap/r4cajon).
- Q2b: el microcepillo (×2,2) a la altura del pecho apuntando hacia la clienta; globo debajo del mentón, cola a la boca.
- Q3: cámara más abierta y Lorena girada a 3/4 (cara entera); globo de "Ya te contestó." al lado de su boca.
- Insertos: zoom inicial 1,15 (el teléfono entero adentro del 90 % del ancho).
- Orejas de Lorena ocultas (asomaban por encima de la melena a 3/4).
- Bajas: "más tarde…" a 132 px; la tarjeta del cierre desde el corte; living con la cara entera al final del push-in.
