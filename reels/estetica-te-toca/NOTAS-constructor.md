# estetica-te-toca · notas del constructor (05-12)

Proyecto con la forma de estetica-consultas: todo sale de `node gen.mjs` (assets/tiempos3d.js, compositions/*.html,
index.html, assets/audio/mezcla.wav). La escena 3D entera está en `assets/tres.js`, armada con las utilidades, el set del
centro, los globos/rótulos pegados a la cámara y los insertos de `reels/estetica-consultas/assets/tres.js` + el living
de Carolina de `reels/estetica-sesiones` + lo nuevo (ficha de cartón, corcho con participaciones, celular de Vale con el
feed, tres dedos, ficha digital, aviso con botón Reservar, panel "Les toca esta semana", agenda del martes vacía/llena).
`assets/personajes.js` = el de estetica-consultas sin cambios.

## Comandos (desde reels/estetica-te-toca)
```
TOMAS="a b c" bash partes/reintentar.sh                                   # tomas Gemini (de a una por la cuota)
LINEAS=partes/lineas-extra.tsv TOMAS="d e f g" bash partes/reintentar.sh  # retomas de 07 ("Te espero.")
bash partes/medir-tomas.sh      # recorta silencios a partes/rec/ y mide duración + "oyó:" (partes/rec/medidas.tsv)
bash partes/procesar.sh         # assets/voice/ desde las tomas elegidas (atempo y pausas internas acortadas)
node gen.mjs                    # todo; SINAUDIO=1 no rehace la mezcla; MEDIR=1 stems; LIMPIO=1 sin capa plana ni globos
python3 medir.py                # voz contra resto por tramos de 0,5 s (después de MEDIR=1 node gen.mjs)
python3 medir-huecos.py         # música y SFX solos en los tramos sin voz
./snap.sh "t1,t2,…" nombre      # snapshots con el candado
flock /tmp/hyperframes.lock node prev.mjs "t1;t2@px,py,pz,mx,my,mz,fov" renders/prev/x   # solo la capa 3D (FULL=1 a 1080)
flock /tmp/hyperframes.lock npx --yes hyperframes@0.8.206 render --workers 2 -o renders/estetica-te-toca.mp4
bash paso10.sh                  # paso 10 (loudnorm en dos pasadas) → renders/estetica-te-toca-final.mp4
```

## Voces (partes/voces.md)
Lorena = Kore, Carolina = Leda, Vale sin voz. Narrador REUSADO de dist-cliente-grande ("Un aviso automático más tarde.",
2,04 s, el STT lo oye exacto). Tomas: l1 01-a (atempo 1,2) · c1 02-a · l2 03-c · c2 04-b · l3 05-a · c3 06-a (pausa
interna 0,33 → 0,13, atempo 1,05) · l4 07-b · l5 08-b (atempo 1,1; el MISMO audio en P5 y Q3) · l6 09-a (pausa acortada,
atempo 1,1) · c4 11-b (pausa acortada, atempo 1,12) · l7 12-a · l8 13-a · c5 14-a · l9 15-b (atempo 1,12) · l10 16-a
(atempo 1,04; "AVISO" a 0,36 s). Del "oyó:": "Te espero." el STT oye "espero" en las 7 tomas (el "te" pegado); "pasales"
lo oye "pasteles"; el "¿Ya?" de c4 no lo oye (0,7 s de voz, corto). Hay que escucharlos.

## Duración
46,0 s. Parte 1 0-18,98 · cartel 18,98-21,28 · parte 2 21,28-46,0 = 24,7 s (54 %). Beats: P2 ficha 4,08 · P3 pausa 6,78 ·
P4 7,90 (P4c Carolina 9,56, P4r "Te espero." 11,94 tras 0,55 s de pausa) · P5 recepción 12,90 · P5i feed 15,59 · P5b tres
dedos 16,64 · Q1 21,28 · Q1i ficha 22,43 · Q2 living 24,38 · Q2i aviso 25,58 (Reservar 28,80) · Q3i panel 29,92 · Q3b
31,52 · Q3k agenda llena 33,94 · Q3c 34,92 · Q4 37,1 · C 42,38. Más que los 39,5 del plan (tope del plan 44): las voces
reales, y que "¿Ya? Si no se casa nadie." pasó a decirse sobre el inserto del aviso (sin plano de su cara) para ahorrar.

## Mundo / planos
Gabinete de la serie: camilla derecha, Carolina recostada (remera crema, toalla blanca en el pecho y otra en las
piernas, coleta, sin vincha); Lorena parada a la derecha de la cabecera con guantes navy claro; la lámpara lupa prendida
atrás a la izquierda (se apaga en Q1, prendida en Q4); carrito con frascos sin marca, pote, algodones y el bol de agua;
Vale al fondo con la toalla tibia enrollada (la escurre en P3). Recepción: Lorena detrás del mostrador (x 0,26), la tablet
del atril (x -0,12; agenda vacía → panel → agenda llena; Vale la gira 108° en Q3), Vale a la derecha en cuadro (x -0,76),
el corcho ARRIBA entre las dos (5 participaciones en la parte 1, 1 en la parte 2: llena la mitad de arriba del cuadro).
Living de Carolina en x = 30 (sillón crema, almohadones verde y crema, mesita con el termo; el celular vibra en la mesita,
lo agarra con la izquierda; el mate en la derecha).
P1 general (cuadro 0) · P2 inserto de la ficha de cartón (el índice enguantado baja de 22/11/25 a 14/03 y al renglón
vacío) · P3 general quieto con "$ 12.600" · P4 Lorena de 3/4 · P4c Carolina · P4r Lorena "Te espero." · P5 arranca pegada
a la agenda vacía y se abre a la recepción · P5i inserto del feed · P5b Lorena, la tablet y Vale con el celular a cámara
y tres dedos · cartel · Q1 = P1 (Lorena toca la tablet del carrito) · Q1i inserto de la ficha digital · Q2 living ·
Q2i inserto del aviso (globo de Carolina con su avatar, toca Reservar, Reservado) · Q3i inserto del panel · Q3b = P5 · Q3k
inserto de la agenda llena · Q3c = P5 · Q4 = P1 · C Lorena a cámara.

## Mezcla
Como estetica-consultas (bus +6 dB → compresor → ganancia a -14 LUFS → limitador). Solo SFX del repo (interruptor,
papel, page-turn, cloth, ticks, pop, whoosh, ding, notification, vibra, click-soft, key-press, stinger). Techo -33 antes de
la ganancia final (cada efecto ~-31/-32 LUFS momentánea); música con techo propio. medir.py: mínimo +6 LU en todos los
tramos con voz salvo 28,5 s (-5,9: la cola de "¿Ya? Si no se casa nadie." a -37 LUFS, ya terminó de hablar, contra la
música del hueco). Mezcla -14,0 LUFS, pico -1,8 dBFS.

## Pasadas propias
- Armado (prev.mjs, 7 hojas): living con Carolina gigante y cortada (cámara a 1 m con fov 48) → cámara más lejos y fov 56;
  P3 con la columna del arco en el medio (cámara afuera del gabinete) → cámara adentro, Lorena entra a la derecha; la
  ficha de cartón con el título cortado y "cada 35 días" pisando "LIMPIEZA FACIAL" → layout en dos renglones y ficha de
  1180 px; las manos del inserto como paletas sueltas → solo el índice con uña y puño crema; recepción: Vale tapada por la
  tablet y fuera de cuadro → Vale más afuera, tablet al medio y más baja, cámara alta (1,78) y fov 64; media pantalla de
  pared lisa arriba → el corcho de las participaciones arriba entre las dos (sin el estante del fondo); los tres dedos
  (de perfil, detrás del pelo, colgando) → mano izquierda adelante a la altura del mentón y los dedos orientados a cámara
  cada cuadro; panel con el texto de las filas tapado → fit; tilde de "Aviso por WhatsApp" pisando la palabra.
- Pasada 1 (snapshots cada ~1,3 s, renders/snap/p1, y p1b): "47 clientas" duraba 0,5 s (le tapaba el globo) → arriba y
  hasta el inserto; C con Lorena preocupada → sonrisa; P3 con Lorena cortada → cámara más a la derecha; P5b con los dedos
  invisibles (ver arriba).
- Pasada 2 (±0,05 s alrededor de cada corte, renders/snap/p2, p2b): la ficha digital, el aviso y el panel arrancaban
  vacíos en el corte → la primera fila / el mensaje ya están en el primer cuadro; el globo "Que se casen tranquilas."
  tapaba la agenda llena en el inserto → corte al plano con la voz; P5 arrancaba con media cara de Lorena al borde →
  fov 43 en el arranque; mezcla: el toque de Reservar pisaba la cola de c4 → 0,45 s después; el ding de la agenda llena
  y la voz de Lorena → ding -33 y la voz 0,15 s después.
- check --json: 0 errores (warnings de siempre: canvas al borde, dead_stretch que no ve el canvas, el cartel).

## Flojo / para los revisores
- 46 s (2 s más que el tope del plan). Si hay que cortar: Q3i panel 1,6 s y la pausa de P3 (1,12 s).
- "Lorena con la lupa": la lámpara queda atrás a la izquierda (la de la serie); Lorena no la toca (el brazo de la
  lámpara pasaba por su cabeza). En "Te espero." baja la ficha.
- En P3 Lorena se ve de 3/4 de espaldas.
- Las cejas de Lorena tienden a verse fruncidas en la recepción (Q3c).
- P5 arranca con la tablet a pantalla y asoman al borde el pelo de Lorena y el hombro de Vale (se abre en 0,7 s).
- Las voces con "oyó:" distinto (ver Voces).

## Ronda 1 de corrección (3 revisores, 05-12)
**43,43 s.** Parte 1 0-18,63 · cartel 18,63-20,83 · parte 2 20,83-43,43 = 22,6 s (52 %) · cierre 40,08 (3,35 s).
Arte:
- Feed de Vale sin tarjetas fantasma: el inserto dibuja solo las que ya entraron (la primera en el corte); parejas
  distintas de las del corcho (Cami y Bruno, Agus y Leo, Majo y Seba).
- Recepción replanteada: Lorena x 0,14, Vale x -0,66, tablet en el medio más chica (×1,12) y más inclinada (0,75) y más
  adelante, cámara alta (1,74) a 2,6 m: se les ven las dos caras; sin vinilo del mostrador (quedaba "ena Estética"); sin
  el rótulo "Martes: 2 turnos de 9"; "47 clientas…" arriba, en la pared libre, sin tapar el corcho.
- Pelo de Lorena (personajes.js local, solo `frenteLibre`): cortina abierta 1,38 rad adelante (antes 1,05) y las puntas
  de los costados detrás de la oreja: ya no le tapan el ojo a 3/4.
- Ficha de cartón: sin la mano (se leía como rectángulo), 1000 px adentro del cuadro, rótulo abajo con línea guía a "14/03".
- Carolina más recostada (inclina -0,5) y toallas lisas (sin el rizo rayado), la del pecho más fina y pegada.
- Cierre: Lorena con el corcho arriba, tarjeta debajo de la cara, línea chica más abajo (1470): sin franja vacía.
- Living: Carolina más abajo en el sillón. P3 desde la izquierda (Lorena de frente), Vale más a la derecha, guía a la
  cara de Carolina. Q1 viaja a la tablet del carrito. Insertos de tablet y chat más grandes y arriba.
- "¿Ya? Si no se casa nadie." en un plano nuevo Q2b (la cara de Carolina en el living, burbuja con cola a la boca);
  el chat va antes (el mensaje) y después (Reservar).
- "Aviso automático ✓" con espacio antes del tilde. Push-in más marcado en P1. Letras del cartel arrancan al 35 %.
Guion: "Volvió cuando le tocaba ✓"; sin el chip "14 de marzo." (la ficha dice "Visita del 14 de marzo" y "14/03 ✓");
Lorena sonriente (cejas sin fruncir) en "Tanto tiempo", "Que se casen tranquilas.", Q4 y el cierre; "7 limpiezas que no
se hizo"; "47 clientas a las que ya les tocaba / · nadie les avisó ·"; tarjeta de cierre 54 px, línea chica 46 px,
rótulos ≥ 50 px; portada con el encuadre más bajo.
Render r1: 1231 s y 1204 s (el segundo por el feed en el corte); paso 10 ~60 s. Final -14,0 LUFS, pico -2,0 dBFS, 43,48 s.
Sonido: c4 = "¿Ya?" de la toma f (el STT lo oye) con 0,3 s de pausa + "Si no se casa nadie." de la e, atempo 1,12;
l6 = retoma e ("pásales" según el STT), atempo 1,12; l10 atempo 1,1; música cortada en seco al terminar "Mi hermana. En
dos años." y vuelve con P5; +0,2 s después de "Te espero."; sin interruptor en Q4; recortes: Q1 0,75 s, living 0,8,
panel 1,1, pausa de P3 1,0, inserto del feed 0,86, cartel 2,2. medir.py: todos los tramos con voz ≥ +6 LU salvo tres
falsos positivos de ventana (6,5 · 12,5 · 21,0: la voz ya terminó, -28 a -33 LUFS de cola de la ventana de 400 ms).

## Ronda 2 de corrección (05-12)
**42,5 s.** Parte 1 0-18,63 · cartel 18,63-20,83 · parte 2 20,83-42,5 = 21,67 s (51 %) · cierre 39,4 (3,1 s).
Render r2: 1808 s (con espera del candado); paso 10 ~60 s; final 42,52 s, -14,0 LUFS, pico -3,3 dBFS.
- (A) La tablet del atril ya no gira (se despegaba del pie y atravesaba a Vale): Vale la toca con el índice y se corta
  al inserto de la agenda llena.
- (B) "7 limpiezas perdidas · 7 × $ 1.800 · $ 12.600"; la línea guía termina en el hombro de Carolina.
- (C/D) personajes.js local: la línea de la boca sigue la curva de la cabeza (puntas hacia atrás) y a 3/4 se angosta
  (bocaG.scale.x); Lorena en el gabinete mira más a cámara (se le ven los dos ojos en el cuadro 0 y en Q4); en la
  recepción Lorena y Vale giran menos la cabeza.
- (E) Living: manta verde pálido con rayas sobre las piernas de Carolina (tapa rodillas y zapatos).
- (F) La toalla del pecho es una banda curva que envuelve el torso; la de los pies, más baja.
- (G) Tablet más chica (×1,0), más inclinada (0,9), más adelante y más hacia Vale: no tapa la boca de Lorena.
- (H) Q4: el general del cuadro 0 hasta "Me tocaba.", primer plano de Carolina (Q4c) con "Volvió cuando le tocaba ✓"
  abajo, y primer plano de Lorena (Q4r) en "Mirá vos. Sin casamiento.".
- Hueco post-cartel: inserto de la ficha 1,35 s, living 0,62 s, mensaje 0,95 s (c4 a 4,1 s del fin del narrador, antes
  4,6) y la cama +3 dB de P2 a Q2b (techo -21,5).
- Cejas de Lorena: sonrisa con cejas arriba sin fruncir. Cierre: l10 atempo 1,17 (3,0 s), tarjeta 3,1 s.
- Agenda llena: 12:00 "Majo" (Pau sigue "Aviso enviado" en el panel). Corcho: la que queda es "Lu y Diego · 09/05".
  P5b más hacia Vale: los tres dedos adentro del cuadro. Portada rehecha (fondo LIMPIO de 3,9 s con el cuadro 0 nuevo).
