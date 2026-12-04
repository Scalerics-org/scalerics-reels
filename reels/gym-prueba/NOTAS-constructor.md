# gym-prueba · notas del constructor (04-12)

Proyecto copiado de `reels/gym-baja` (gen.mjs con CORTE, chips HTML, mezcla bus → ganancia → limitador, prev.mjs /
snap.sh / hojas.sh / medir.py / medir-sfx.py / paso10.sh). Todo sale de `node gen.mjs`. La escena 3D entera está en
`assets/tres.js` (se armó una vez concatenando `partes/tmp/t3/*.js`; desde ahí se edita DIRECTO: no volver a concatenar).
`assets/personajes.js` = el de gym-baja + **ELENCO.flor**, **ELENCO.florOfi**, **ELENCO.vera** y la opción `melenaCorta`
del peinado "melena" (carré a la mandíbula, sin media cola). `NOTAS-constructor-gym-baja.md` es la historia del proyecto
del que se copió (referencia, no aplica a este reel).

## Comandos (desde reels/gym-prueba)
```
TOMAS="a b c" bash partes/reintentar.sh   # tomas Gemini (partes/lineas.tsv; LINEAS=partes/lineas-r.tsv para retomas)
bash partes/medir-tomas.sh                # recorta y mide "oyó:" (partes/rec/medidas.tsv)
bash partes/procesar.sh                   # assets/voice/ desde las tomas elegidas (+ palabras-*.json)
node gen.mjs                              # todo; SINAUDIO=1 no rehace la mezcla; MEDIR=1 stems; LIMPIO=1 sin capa plana
python3 medir.py                          # voz contra resto por tramos de 0,5 s (después de MEDIR=1 node gen.mjs)
python3 medir-sfx.py assets/audio/mezcla.wav assets/audio/stem-voz.wav   # tramos sin voz (techo -31)
flock /tmp/hyperframes.lock node prev.mjs "t1,t2" renders/prev/x       # solo la capa 3D (FULL=1 a 1080; "t|cam;t|cam")
flock /tmp/hyperframes.lock node partes/tmp/pick.mjs "t,px,py"         # qué malla hay en ese píxel (window.__pick)
./snap.sh "t1,t2,…" nombre && ./hojas.sh renders/snap/nombre           # snapshots con el candado
flock /tmp/hyperframes.lock npx --yes hyperframes@0.8.206 check --json
flock /tmp/hyperframes.lock npx --yes hyperframes@0.8.206 render --workers 2 -o renders/gym-prueba.mp4
bash paso10.sh                            # → renders/gym-prueba-final.mp4 (revisar el nombre dentro del script)
```
Portada: NO hecha. `portada.json` tiene el borrador del guionista (fondo P1 ~1,2 s sin GIMNASIOS). Para el fondo limpio:
`LIMPIO=1 SINAUDIO=1 VER=portada node gen.mjs && FULL=1 flock /tmp/hyperframes.lock node prev.mjs 1.2 renders/prev/por`
(VER=portada pone una cámara de P1 un poco más abierta) → `portada-src/fondo-limpio.png`; después `SINAUDIO=1 node gen.mjs`.

## Voces (partes/procesar.sh) — elegidas por STT y duración, NO escuchadas
Mauro **Sadaltager** · gomero **Sadachbia** (pasabajos 3400 / pasaaltos 300: teléfono) · Flor **Leda** · Graciela
**Gacrux** · Vera **Despina** · cartel **Rasalgethi**.
m1 01-mauro-e (de 6 tomas ninguna la oye "Flavia": a/e/f "flauta", b "playa", c "fría", d "flor ya"; la e es la más corta;
ESCUCHAR) · g2 02-gomero-b · m3 03-mauro-d (retoma con tono "per-DÓN"; a/b/c no las entendía el STT) · f4 04-flor-a (P2 y
Q1, MISMO archivo) · m5 05-mauro-b · g6 06-graciela-b (el STT pierde el "Se" en las tres) · m7 07-mauro-b (la única que
oye "se la di yo") · g8 08-graciela-b (la más corta: plano) · narrador 09-narrador-b (hueco 0,59 → 0,25, atempo 1,08) ·
f10 10-flor-a (hueco 0,42 → 0,28) · v11 11-vera-b (hueco 0,46 → 0,25) · v12 12-vera-a · f13 13-flor-a · v14 14-vera-a
(atempo 1,08, "Comenta prueba…") · m15 15-mauro-a. Cada voz a -16 LUFS. CORTE (silencedetect -38 dB): m1 0,99 · f4 1,09
· g6 1,36 · f10 0,92 · v11 0,71. Texto del guion sin cambios.

## Duración y planos (s): 45,33
Parte 1 0-17,98 · cartel 17,98-20,74 · parte 2 20,74-40,15 · cierre 40,15-45,33 (parte 2 + cierre = 24,6 s, 54 %).
P1 0 (GIMNASIOS + "Viernes 30, 20:10."; Mauro detrás del mostrador, planilla en la izquierda, celular en la oreja; "Flor…")
· P1i 1,12 (inserto del renglón "Flor? · 099 4" + aureola; "¿o Flavia?"; la cabeza de Mauro no se dibuja) · P1b 2,22
("Gomería, buenas." desde el celular, "Perdón.", cuelga 4,07) · P2 4,42 (flashback "Martes 13, 19:50.": Flor firma con la
birome del piolín, Mauro le da la botella 4,97; "¡Me mató! Me encantó.") · P2i 5,96 (la mano de Flor apoya la botella
sobre su renglón y la levanta: aureola) · P3 7,01 ("Viernes 30.": la planilla cenital; rótulos rojos 7,16 / 7,86 / 8,56;
los dos SOCIO ✓ rodeados en verde) · P4 9,51 (la vereda de noche, por encima de los hombros de Mauro y Graciela, push-in
de fov 44 → 17 a la vidriera de VERA · FUNCIONAL; "¿Esa no es Flor?" / "Se anotó enfrente…") · P4b 13,86 (contraplano
desde la calle: "Pero la clase se la di yo." con la mano en el pecho / pausa 0,65 / "Y la botella.") · P4c 17,03 (Flor
en la vidriera toma de la botella ESTUDIO MAURO) · cartel · Q1 20,74 ("Miércoles 14, 20:00."; Vera detrás de su
mostrador, Flor con la botella, el mismo audio f4) · Q1i 22,38 (la ficha: el nombre se escribe, Guardado ✓ 23,23) · Q2
23,88 (pantalla partida: "Estudio Mauro: nada" / "Flor, en el trabajo", vibra 24,33; la mitad de abajo crece desde
24,78) · Q2f 25,08 (Flor con la notificación: "Ah, mirá. Se acordaron.") · Q2c 27,06 (el chat, toca "Sí, guardame",
Reservado ✓) · Q3 28,81 ("Viernes 16, 9:00.": la lista de Vera, toca Llamar 29,81) · Q3v 30,03 ("¿Pilar? Soy Vera, del
estudio."; la burbuja muda de Pilar; "Pilar · Se anotó ✓") · Q4 33,53 (pantalla partida: la planilla con 12 → 2 /
$ 3.800 en rojo; el panel Pruebas → socios 12 / 0 → 8 ✓ / $ 15.200) · Q5 36,03 (contraplano desde adentro de lo de Vera:
Flor y Vera, por el vidrio Mauro y Graciela en su puerta; "Linda botella." / "Me la regaló el de enfrente."; Vera saluda,
Flor levanta la botella) · Q5m 39,43 (Mauro y Graciela en la vereda; Mauro devuelve el saludo a medias) · C 40,15 (Vera a
cámara; tarjeta PRUEBA desde 40,59) · C2 43,76 (Mauro escribe PRUEBA en la caja de comentario, enviar ✓, "Prueba.";
línea chica "Pruebas con seguimiento automático · scalerics.com").
Recortes para entrar en ~45 s: P3 2,5 s, Q4 2,5 s, Q3 1,22 s, Q5m 0,72 s. Sin la línea de rótulo "Pruebas → socios, mes
a mes" (el panel ya lo dice en el encabezado; pisaba la cuenta roja de la mitad de arriba).

## Mundo
- Recepción de Mauro (origen, la de gym-baja; lockers fusionados, ninguna puerta se mueve). Mauro en (-1,08, 1,55) en P1
  y C2; en (-1,1, 1,22) en P2. La planilla (`PLA`, escala de dibujito ×1,6 de una A4) acostada en el mostrador en
  (-1,08, 0,6) con el título hacia +z; en P1 va en la mano izquierda de Mauro. Birome navy con piolín crema (`ponerPiolin`,
  un TubeGeometry que se rehace por cuadro) desde el canto del mostrador; cuelga del canto salvo en P2.
- La calle (x = 60): fachada de Mauro en z = 0 (puerta de vidrio abierta hacia adentro, cartel ESTUDIO MAURO arriba, el hall
  iluminado), vereda, calle, farol, árbol con la bici, y la fachada de Vera en z = 8,5 (vidriera de 3,6 m con parante al
  medio en x = 59,2, el vinilo VERA · FUNCIONAL arriba mirando a la calle). La sala de Vera: paredes crema a los costados,
  fondo navy claro con franja verde y el cartel VERA FUNCIONAL, mostrador navy con frente crema (z 12,75), kettlebells,
  colchonetas, cajón. Luces puntuales sin sombra (sala de Vera, hall, farol) según `luces(lugar)`.
- La oficina de Flor (x = 40): pared crema, escritorio, monitor a la izquierda, silla, taza y la botella.
- Pantalla partida (Q2, Q4): `camA`/`camB` con viewport + scissor, la costura navy pegada a la cámara y la capa de tarjetas
  en una tercera pasada (como dist-armado). En Q4 la mitad de abajo es la tablet apaisada (`PANEL`, inserto plano).
- La botella: `orientarBotella()` (después de poner la cámara) la gira sobre su eje para que ESTUDIO MAURO mire a cámara;
  en P4c pone el pico en la boca de Flor, inclinada ~55°.

## Mezcla (MEDIR=1 node gen.mjs)
mezcla.wav -14,0 LUFS, pico -2,5 dBFS. Voz contra resto (ventanas pareadas): mediana +24,2 LU, mínimo +6,0 LU. Tramos sin
voz: máximo -31,0 LUFS (medir-sfx.py). SFX todos reales de assets/sfx (créditos en los fuentes.md de los reels de donde
vienen); copiados para este reel: grillos.wav (BigSoundBank #1020), bsb-ring.wav (#0375, sin usar), bsb-murmullo.wav
(#3542), bsb-cafeteria.wav (#2561) (créditos en fuentes.md). La gomería: k-metal-click + bsb-neumatica
(BigSoundBank #0964) con pasabanda. Música: bgm/spinning.mp3 (apagada con pasabajos en lo de Mauro y por el vidrio;
abierta en lo de Vera) y pizzicato en el cartel.

## Pasadas propias
- prev a-j (capa 3D): planilla ×1,6 (una A4 era una estampilla); aureola movida al resto del número (se lee "099 4");
  P1 más abierto y la hoja al costado de la cara; P2 de costado desde el extremo del mostrador; P2i: la cámara estaba
  dentro de la cabeza de Flor → desde el lado de los socios, a la derecha, y la botella la baja la mano de Flor (antes
  flotaba); la silla de la oficina tapaba a Flor (bug: `si.add(...).position.set` movía el grupo); P4: Flor lejos del
  parante del medio; Q1: los alumnos tapaban a Vera (fuera de Q1) y la tablet le tapaba la cara (al costado); la
  notificación de Q2f se cortaba a la izquierda (textAlign quedaba en center después del avatar); Q5: Flor y Vera de
  espaldas → de 3/4 a cámara, y en el saludo Vera saluda con la izquierda (se ve) y Flor levanta la botella; cartel de
  Mauro ajustado al ancho; Q5m: Mauro saluda con la izquierda (la derecha le cruzaba la cara a Graciela).
- pasa0 (cada 1 s), pasa1 (cada 0,5 s desde 0,25), pasa2 (cada 0,5 s desde 0,5): Q4 los chips HTML pisaban la cuenta y el
  encabezado del panel → cámara A más abajo en la hoja, panel más abajo, sin rótulo; P1i la cabeza de Mauro asomaba; P4b
  Mauro cortado a la derecha → más abierto; Q2f la burbuja tapaba los ojos → cámara más alta; Q1 la burbuja pisaba el
  cartel VERA.

## Flojo / para los revisores
- Ninguna voz se escuchó. Sobre todo m1 ("¿o Flavia?": el STT nunca la oyó bien), g8 ("Y la botella.": plano), m7, f4.
- P1: el celular en la oreja casi no se ve (de canto); la mano derecha levantada.
- P2i: la botella llena mucho el cuadro; la aureola se ve chica al levantarla.
- P4: durante el push-in el pelo de Graciela llena el tercio de abajo; el vinilo VERA · FUNCIONAL queda cortado arriba.
- P4c: primer plano de Flor; la vidriera no se lee como vidriera (no se ve el marco).
- Q1: Flor queda pegada al borde derecho; la tablet de Vera se ve de espaldas.
- Q3v: el celular en la oreja de Vera se ve como una mancha oscura.
- Q5: Mauro y Graciela chiquitos (se reconocen por la toalla y el pelo lila); Flor y Vera cerca de los bordes.
- Q5m: el saludo a medias de Mauro casi no entra en cuadro.
- C: la tarjeta PRUEBA queda justo debajo del mentón de Vera.
- No se renderizó el mp4 ni se hizo la portada. No se miró cuadro por cuadro a 30 fps en los cortes.

## Ronda 1 de corrección (04-12, sobre revision-arte-r1, revision-sonido-r1, revision-guion-r1)
**Duración nueva: 44,87 s.** Parte 1 0-17,93 · cartel 17,93-20,69 · parte 2 20,69-40,14 · cierre 40,14-44,87 (4,73 s:
C 3,34 s con la tarjeta PRUEBA 40,58-43,48 = 2,9 s; C2 43,48-44,87). Beats: p1i 1,12 · p1b 2,17 · p2 4,37 · p2i 5,91 ·
p3 6,96 · p4 9,46 · p4b 13,81 · p4c 16,98 · q1i 22,33 · q2 23,83 · q2f 25,03 · q3v 29,98 · q4 33,48 · q5 35,98 · q5m
39,42 · c 40,14 · c2 43,48.
### Voces
m1 → 01-mauro-c (sin clipping; en las 6 tomas el tramo "¿o Flavia?" solo lo oye "Flavia"; la frase entera sigue dando
"flor o fría/flauta": la burbuja lo resuelve) · CORTE m1 0,89 · f13 → 13-flor-b (sin clipping).
### Arte
- A1 la botella: Flor la recibe a la altura de la mano de Mauro (sobre el mostrador) y la lleva al pecho en 0,35 s; la
  mano derecha vuelve al costado; sin salto a P2i (la botella baja sola en el inserto). A2 Mauro y Graciela a 0,57 m,
  giro de cabeza de Mauro limitado, relleno de la calle 0,25 → 0,95, cámara más abierta. A3 Vera: `frenteAlta`,
  `flequilloAlto`, `flequilloCorte` (personajes.js, melena) + cejaFina, sin pestañas, ojoEscala 0,92: frente despejada.
  A4 `crearGloboTel` (crema azulado, borde punteado, tubo de teléfono) para la gomería y Pilar, cola al celular; celular
  verde ×2,0 de 3/4 a cámara; "Flor… ¿o Flavia?" sigue en P1i y en P1b hasta la gomería; tono de llamada.
- M1 en P1i no se dibuja Mauro (sin la mano); "ENERO" entra. M2 P2i: la botella baja sola, sin Flor, y la aureola queda
  ~0,4 s. M3 P4: arranca con la fachada entera (vinilo ajustado al ancho, se lee entero), tabique crema cálido detrás de la
  clase (TABIQUE, solo P4/P4c), kettlebells en el piso, alumnos separados, Mauro y Graciela en la vereda (z 0,95) en el
  cuarto de abajo. M4 P4c más abierto (marco del vidrio a la izquierda), la botella hija de la mano, inclinada ~35°, el
  vinilo subió a y 3,1 (fuera de cuadro en P4c). M5 Q1 Flor de 3/4 a cámara, cámara más baja, burbuja más arriba. M6 los
  chips de la pantalla partida se van a q2f − 0,3 y la cámara de abajo va hacia la de Q2f sin abrirse. M7 Pilar con
  burbuja de teléfono y Vera sonriendo con la boca cerrada. M8 Q5 fov 54, Vera en cuadro desde el primer cuadro, cartel
  ESTUDIO MAURO 2,6 × 0,78 m. M9 Q5m más abierto, Mauro saluda a medias con la derecha delante del pecho. M10 C2: celular
  grande pegado a la cámara (`COMCEL`) con "Comentarios" y la caja donde escribe PRUEBA → ✓; sin manos. M11 la planilla
  ×1,3 en la mano, agarrada del borde, cámara más cerca. M12 Vera con la mano en la cintura, asiente; push-in.
- BAJA: B1 el texto del cartel se va 0,5 s antes del final; B3 celular derecho sobre el escritorio, sin el disco verde;
  B4 Mauro ya ofrece la botella desde el primer cuadro; B5 P2 más abierto; B6 "Fin de enero." a la derecha sobre la
  costura; B7 subtítulo de la ficha a 54 px; B8 sin el rectángulo navy del fondo del chat; B9 la burbuja de m5 a la
  izquierda. No tocado: B2 (primer cuadro de P4b/C/C2: en la capa 3D cuadro por cuadro no se ve el salto).
### Sonido
Tono de llamada bsb-ring (pasabanda) hasta que atienden; 23,5 s: toque/ding/whoosh más bajos; cierre ≤ 3 s de tarjeta (C2
entra 0,15 s antes del fin de "gimnasio") y la tarjeta late con "gimnasio". Mezcla: -14,0 LUFS, pico -2,5 dBFS, voz-resto
mínimo +12,6 LU (mediana +24,2), sin voz máximo -31,1. No tocado: m5 "pisano xplor", f4 "mato", "Comentá" (no se escuchó).
### Guion
Portada hecha: chica "Viernes, 20:10.", grande "¿Flor? ¿Flavia?", sello GIMNASIOS, fondo limpio = P1 a 0,9 s con LIMPIO
(Mauro, el celular "Llamando… 099 4??" y la planilla). descripcion.txt "te mando". Graciela con toalla lisa verde. Chat:
"Funcional" en vez de "en línea", sin doble tilde. Panel de Q4 arranca en 2 (no en 0). No tocado: 6, 7, 12, 13 (ideas.md
es del coordinador).
`check --json`: ok. Snapshots cada 0,5 s (renders/snap/r1pasa) y 3 cuadros a 30 fps alrededor de los 20 cortes en la
capa 3D (renders/prev/cortes).

## Ronda 2 de corrección (04-12, sobre revision-arte-r2 y revision-sonido-guion-r2)
Duración sin cambios: **44,87 s** (beats como en la ronda 1).
- N1 "Perdón.": la mano baja el celular delante del pecho (≥ 10 cm bajo el mentón) y Mauro lo mira; el celular queda en
  la mano, de dorso a cámara, hasta el corte. N2 P4c: cámara cerca, Flor en x 58,82 (el parante del medio a la derecha),
  botella menos inclinada (~22°) y rótulo "La botella de [Mauro]" con guía a la botella. N3 P4b: 0,68 m entre los dos,
  la mano IZQUIERDA de Mauro (la de afuera) al pecho, cámara más atrás; en P4 (de espaldas) van a 0,42 m. N4 Q5m: mano
  izquierda abierta a la altura del hombro, del lado de afuera. N5 Q5: Vera más a la derecha y cámara corrida: Mauro y
  Graciela en el hueco; cartel ESTUDIO MAURO 2,7 × 0,98 m. N6 Q1 cámara más atrás y más alta; la tablet de frente a la sala
  con la ficha (pantalla propia `tabFichaT`: la de crearTablet salía negra) y la mano de Vera al costado. N7 la planilla
  ×1,15 agarrada del borde de abajo, el mate y el termo en el mostrador. N8 P2 más abierto. N9 la botella sin sombra en P2i.
- BAJAS: N11 sin la mano en la cintura y tarjeta PRUEBA a 1110 px; N12 celular del cierre más chico y más abajo; N13
  celular de Vera más de frente y cámara más baja; N14 el monitor con una planilla genérica; N15 Q4 un renglón más abajo y
  "Enero" 54 px; N17 cámara de P4 más alta; N18 Flor no levanta la botella y Vera saluda con la mano abierta; G1 la línea
  chica entra 0,15 s antes (1,54 s); G3 placeholder ajustado al ancho; S4 whoosh/pop de Q3 −1 dB.
- No tocado: N10 (primer cuadro de C: en la capa 3D cuadro por cuadro no hay salto), N16 (la botella baja sola en P2i),
  G2, S1-S3 (voces: escuchar).
Mezcla: -14,0 LUFS, pico -2,5 dBFS, voz-resto mínimo +12,6 LU, sin voz máximo -31,2. `check`: ok. Pasada cada 0,5 s
(renders/snap/r2pasa) y 3 cuadros a 30 fps en los 20 cortes (renders/prev/cortes2).

## Retoque final (ronda 3, 04-12)
Duración igual: 44,87 s.
- A1 P4c: Flor ya no toma; muestra la botella ESTUDIO MAURO delante del pecho, apoyada en la mano (×1,8 solo en P4c, la
  etiqueta de frente y libre), entera dentro del cuadro todo el plano (cámara corrida); la guía del rótulo termina en la
  tapa. Sin el sorbo en la mezcla.
- M1 Q1: la burbuja va arriba a la derecha (sobre el pelo de Flor, lejos de la cara de Vera).
- M2 "Perdón.": el celular baja recién cuando se va "Gomería, buenas." (m3 − 0,18 s), más abajo y afuera (no tapa la
  planilla), con la pantalla "Llamando… 099 4??" de frente a cámara.
- M3 Q1: sin la mano de Vera (queda detrás del mostrador).
- G1: la tablet de Vera solo en Q1 (un comentario se había tragado el `TABLET.visible`).
- No tocado: el saludo de Vera con "mano abierta": el modelo de mano es puño con índice (no hay mano abierta).
Mezcla: voz-resto mínimo +12,6 LU, sin voz máximo -31,2. `check`: ok. Cuadros: renders/prev/r3a-r3d y renders/snap/r3.

## Arreglo final (revision-arte-final M1)
En P4c no se dibujan los alumnos, Vera ni sus kettlebells (asomaban manos detrás de Flor). B3 (dedos alrededor de la botella) no se tocó: el modelo de mano no tiene dedos que rodeen. Revisado cada 0,1 s (renders/prev/fin).
