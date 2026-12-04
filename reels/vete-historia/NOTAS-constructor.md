# vete-historia · notas del constructor (04-12)

Proyecto copiado de `reels/vete-castracion` (infraestructura de tres.js: tarjetas pegadas a la cámara, globos, rótulos,
guías, insertos, render targets; gen.mjs con la mezcla; prev.mjs, snap.sh, hojas.sh, medir.py, medir-sfx.py, paso10.sh).
Todo sale de `node gen.mjs` (assets/tiempos3d.js, compositions/*.html, index.html, assets/audio/mezcla.wav). La escena
entera está en `assets/tres.js` (se edita directo). `assets/personajes.js` = el de castracion + **ELENCO.fede** (nuevo:
trigueño, pelo negro corto, barba corta, lentes navy, ambo crema con cuello navy3; el estetoscopio lo pone tres.js).

## Comandos (desde reels/vete-historia)
```
TOMAS="a b c" bash partes/reintentar.sh                 # tomas Gemini (partes/lineas.tsv)
LINEAS=partes/lineas-r1.tsv TOMAS="d e f" bash partes/reintentar.sh   # retomas de 06 y 14
bash partes/medir-tomas.sh                               # recorta y mide "oyó:" (partes/rec/medidas.tsv)
bash partes/procesar.sh                                  # assets/voice/ desde las tomas elegidas
node gen.mjs                                             # todo; SINAUDIO=1 sin mezcla; MEDIR=1 stems; LIMPIO=1 sin capa plana
python3 medir.py                                         # voz contra resto por tramos (después de MEDIR=1 node gen.mjs)
python3 medir-sfx.py assets/audio/mezcla.wav assets/audio/stem-voz.wav   # tramos sin voz (techo -31)
./snap.sh "t1,t2,…" nombre && ./hojas.sh renders/snap/nombre
flock /tmp/hyperframes.lock node prev.mjs "t1,t2" renders/prev/x [px,py,pz,mx,my,mz,fov]   # solo la capa 3D
OC=fede,bruno flock /tmp/hyperframes.lock node prev.mjs "t" renders/prev/x   # (debug) oculta personajes
flock /tmp/hyperframes.lock npx --yes hyperframes@0.8.206 check --json
bash paso10.sh                                           # después del render (renders/vete-historia.mp4 → -final.mp4)
```
OJO: después de `LIMPIO=1 …` o `VER=cam:… node gen.mjs` volver a correr `SINAUDIO=1 node gen.mjs`.

## Voces (partes/procesar.sh) — elegidas por STT y duración, NO escuchadas
Fede **Iapetus** · Vero **Callirrhoe** · Bruno **Schedar** · Inés **Sulafat** · cartel **Rasalgethi**.
f1 01-fede-b (P1 y Q1, mismo archivo) · v2 02-vero-b · f3 03-fede-c (3,18 s; los huecos no bajaron con silenceremove) · b4
04-bruno-c · i5 05-ines-b · b6 06-bruno-e (lineas-r1: "¿Toto… es alérgico… a algo?") · i7 07-ines-a · f8 08-fede-a · f9
09-fede-c · narrador 10-c · **v11 = v2 cortada a 0,70 s** con fundido 0,04 (a 0,78 el STT ya oía "sabe"; a 0,70 oye "eso lo
sé": escuchar) · f12 12-fede-b · f13 13-fede-b · v14 14-vero-f (lineas-r1) · f15 15-fede-c · i16 16-ines-c (atempo 1,08).
"oyó:" de los finales en partes/tmp/oyo-final.txt: todo bien salvo v2 "eso lo Sabines" (liaison), f15 "Bruno ozono" (las
tomas crudas: "Bruno pollono"), v11 (ver arriba). Ninguna línea del guion cambió.

## Duración y planos (s) · 45,23 s
Parte 1 0-21,64 · cartel 21,64-23,99 · parte 2 + cierre 23,99-45,23 = 21,2 s (47 %; con el cartel 52 %).
P1 0 (VETERINARIAS + chip; Fede detrás de la mesa, Toto hinchado sentado, Vero adelante a la derecha; rótulos "Picadura de
abeja" y "Fede · suplente de los sábados" con guía) · P1b 1,63 contraplano de Vero ("Eso lo sabe Inés."; por la puerta se
ve venir a Bruno) · P2 3,05 Bruno le da la ficha · P2f 4,0 la ficha de frente (cámara en el eje de la ficha; Fede oculto en
el plano) y push-in a "Alergias: alégr" · P2t 6,48 Toto ladea la cabeza con "alegre" · P2b 7,36 Bruno: "Eso lo sabe Inés."
y marca · P3 8,93 la playa: el celular en la heladerita "BRUNO · llamando" → grúa al general · P3b 11,59 Bruno al teléfono ·
P3c 13,59 Inés: "¡Está en la ficha!" (señala con el mate) · P4 14,73 la ficha: el aro de mate (la música cortada) · P4f 15,48
Fede incrédulo: "Hay una mancha de mate." · P4b 17,04 Inés apoya el mate en la arena · P5 17,84 "Le hacemos todo de nuevo."
+ rótulos rojos (40 min · sala 5 · $ 2.800) + la sala de espera por la puerta · ladra 20,94 · cartel · Q1 23,99 = P1 ·
Q1b 25,45 "Eso lo sa…" · Q1c 26,19 "Al pollo." · Q2 27,04 inserto historia clínica (ALERGIA: POLLO fija, "Y alegre." prende
Carácter, desliza a Consultas y estudios, la fila de hoy se escribe, $ 2.800 → $ 0) · Q3 30,68 inserto receta (Enviar →
Enviada a Vero ✓) · Q3i 31,73 inserto el chat de Vero (vibra) · Q3v 32,73 Vero: "¡Ay, ya me llegó!" + 40 → 12 minutos · Q4
35,36 la playa: la notificación muda en la heladerita → Inés la mira, la da vuelta, mate · Q5 38,11 Bruno con la bolsita
PREMIOS · POLLO, "Bruno. Pollo no.", Toto ofendido · C 41,31 Inés a cámara (lentes subidos al sombrero), tarjeta "Comentá
FICHA" desde 41,79, línea chica 42,19.

## Mundo
- Consultorio (x = 0): pared del fondo azulejo verde/navy con la puerta entornada (x 1,25-2,15) a la SALA DE ESPERA (banco y
  cuatro personas, la transportadora con Luna, Coco); el estante con el fichero kraft abierto (separadores de colores); la
  mesa de acero; la mesada con pileta a la izquierda; cartel VETERINARIA INÉS y el póster del perro.
- La ficha de cartón (canvas 760×1120, 0,19×0,28 m): membrete impreso, Caveat de doctora, 17,9 tachado, 8/24 tachado, la
  flecha, "Alergias: alégr", el aro de mate (anillo marrón con borde oscuro). Bruno la trae; Fede la agarra de las esquinas
  de arriba; en P5 la deja sobre la mesa.
- Playa (x = 120): arena, mar navy3 con tres franjas de espuma que se mueven, cielo plano, sombrilla de 8 gajos verde/crema
  (vibran con el viento), reposera navy baja, heladerita crema con tapa navy (el celular arriba de la manija), termo navy.
  Inés de vacaciones = ELENCO.ines con remera crema, sombrero verde apagado de ala ancha (el ala tiembla y se levanta con el
  viento), lentes de sol (aros navy del personaje + vidrio oscuro); en el cierre los lentes van al sombrero (los de la cara se
  achican a 0: ojoLejano pisa .visible).
- Toto: hocico 1,18×1,3×1,28 y una roncha rosada (sin hinchar en la foto de la historia clínica).
- Interfaz (canvas): historia clínica (ALERGIA: POLLO fija arriba, foto, chips, Carácter: alegre, Medicación, Consultas y
  estudios con el 3 nov Normal ✓ PDF), receta (botón), chat de Vero (PDF sin droga ni dosis), celular de Inés (llamada /
  notificación muda con la campanita tachada).

## Mezcla (MEDIR=1 node gen.mjs)
-14,0 LUFS, pico -5,2 dBFS; mediana voz-resto 29,5 LU, mínimo +16,8 (pareadas); sin voz máx -31,3 LUFS (el ladrido de P5,
bajado a techo -34). Música cortada en P4 (vuelve en P5). Playa: olas + viento BigSoundBank CC0 (fuentes.md); la
notificación de Q4 NO suena (el chiste).

## Pasadas propias
- prev a-m: P1 personajes cortados → Fede detrás de la mesa, Vero adelante, cámara más atrás; burbuja de "¿Es alérgico…"
  debajo del chip (y ≥ 580); P2f por encima del hombro: la cámara quedaba dentro de la cabeza de Fede / de Bruno y los puños
  tapaban los renglones → cámara en el eje de la ficha, Fede oculto en P2f/P4, ficha agarrada de arriba; P2b/P3b Bruno
  tapado por Fede → Bruno a la izquierda (-1,25), cámaras nuevas; P3b la mano en la otra oreja cruzaba la cara → mano en la
  cintura, sin dedo; P4f cámara a 1,8 m (las cabezas son grandes); Q3v el celular tapaba la boca → manos más abajo y el chat
  como inserto (Q3i); Q4 la manija de la heladerita cortaba el celular → celular más arriba; Q5 Bruno tapado por Vero →
  Vero fuera del plano, Bruno a la derecha, el premio estirado hacia Toto (antes la mano quedaba en la boca de Bruno); el
  ¡Guau! pisaba la burbuja de Fede.
- pasa1 y pasa2 (renders/snap/, cada 0,5 s desde 0,25): ver arriba.
- `check --json`: ok, 0 errores (warnings de siempre: capa3d, clip_ends_past_root de s05/s09, GL driver, craft).

## Flojo / para los revisores
- 45,2 s (plan ~44,2). f3 dura 3,18 s.
- P3 (≈9,5-9,8): la grúa del celular al general pasa cerca del brazo de Inés (un instante con el brazo grande).
- P2f arranca con la ficha ya de frente (la entrega se ve en P2, chica). En P2f/P4 la ficha "flota" sin manos (Fede oculto).
- El sombrero de frente se lee como un disco verde detrás de la cabeza (ala ancha vista desde abajo).
- Los lentes subidos en el cierre se ven como dos discos oscuros sobre el sombrero.
- Q3v: el celular de Vero en 3D es chico (se lee en el inserto Q3i). Bruno no "hace pasar al siguiente" (la sala con 2 del
  plan no está).
- Q2: "Y alegre." tapa la fila de Medicación (~0,8 s).
- No se miró a 30 fps alrededor de los cortes ni se renderizó el mp4; portada.json sin fondo limpio todavía. Voces sin escuchar.

## Ronda 1 de corrección (revision-arte-r1, revision-sonido-r1, revision-guion-r1) · 42,9 s
Parte 1 0-19,94 · cartel 19,94-22,32 · parte 2 + cierre 22,32-42,9 = 20,6 s (48 %; con el cartel 53,5 %) · tarjeta
"Comentá FICHA" desde 39,83 (~3,1 s), línea chica 40,13.
Voces (partes/lineas-r2.tsv, partes/15b-fede.txt, partes/11b-vero.txt):
- Tomas sin clipping (astats: peak < 0 dBFS, flat 0): f1 01-fede-c · f3 03-fede-e nueva (huecos 0,25 + atempo 1,1 → 2,73 s)
  · i5 05-ines-a · f8 08-fede-g nueva · narrador 10-narrador-b (atempo 1,12 → 2,30 s). i7 sigue siendo 07-ines-a (las b/c
  el STT las oye "está la ficha").
- v11 "Eso lo s—": v2 cortada EN SECO a 0,61 s (fundido 0,012): con 0,70-0,74 el STT oía "eso lo sé", a 0,76 "sabe"; a
  0,61 oye "eso lo". Las tomas nuevas "Eso lo sa—" (11b) decían "sabe" o "eso". Burbuja: "Eso lo sa…".
- f15 "Bruno… ¡Pollo, no!" (15b-fede-e, huecos 0,25): el STT oye "Bruno pollono" en las cuatro tomas nuevas (junta "pollo
  no"); "¡Pollo" arranca a 1,03 s (envolvente) → T.pollo = f15 + 1,0 (la burbuja muestra "¡Pollo, no!" ahí).
- i16 atempo 1,14 (3,26 s), cola 0,15 s.
Mezcla: música techo -30 (+4 de la cama, tope -31) y duck 0,38 (antes 0,5); cartel -38 (antes -46); se corta en P4 con
fundido 0,03. Whooshes sacados en P1b, Q1b, Q3v. vibra/notification de Q3i -41/-40. Medido: -14 LUFS, voz ≥ +10,2 LU
(pareadas), mediana 27,6, sin voz máx -31,7. (El tope -31 por efecto deja la música como mucho +1-2 dB arriba de antes.)
Tiempos: P2 más corto (da p2+0,45, p2f da+0,35), p3 marca+0,15, f1 0,35, P4 pausa 0,68 (antes 0,75; ≥ 0,6), P4b 0,7, dos
rótulos en P5, Q4 2,4 s (antes 2,75), cierre arranca guarda+0,5.
Arte:
- A1 parpadeo de P4: el cambio de manos de Fede (P4f) arrancaba 0,25 s antes del corte y la ficha (con la cámara pegada)
  se movía: ahora arranca en el corte.
- A2 la ficha a la altura del pecho (manos 0,46), agarrada de las esquinas de arriba.
- A3 Toto gira menos la cabeza (±0,3) y jadea menos (0,15) salvo al ladrar / con el premio; contraplano de Vero más cerrado.
- A4 el borde del ala era un toro PARADO (ALA.add(...).rotation pisaba la rotación del grupo): ahora acostado en el ala.
- Sin lentes en el cierre (ni en la cara ni arriba del sombrero).
- La mancha no se ve antes de P4: P2f encuadra la mitad izquierda de la ficha (Paciente → "Alergias: alégr"), el aro queda
  a la derecha fuera de cuadro; P4 la revela. "Obs.: muy bueno," (sin "come de todo").
- P5: rótulos "Consulta: 40 minutos" y "Sala de espera: llena" con guía a la puerta; cámara más atrás para que se vea la
  sala. Sin "$ 2.800" (Q2: "El estudio del 3 nov: en la ficha ✓").
- Q5: bolsita ×1,9 con la etiqueta de frente a cámara + rótulo "Premios de pollo" con guía; el premio ×1,8 estirado hacia
  Toto; cámara más abierta (Fede entero); Toto ofendido (orejas abajo, cejas tristes).
- Interfaz: chips "Normal ✓"/PDF en su renglón, una fila más (vacunas), receta en renglones de dos líneas (valores 54 px),
  "Atendido en guardia" entero, subtítulo del chat ajustado, el celular de Inés con el reloj tenue antes de la notificación,
  "Y alegre." arriba del celular (no tapa filas).
- Bajas: cartel de la pared oculto, Fede arranca sin la mano en el mentón, roncha sobre el hocico, rótulo de Fede 42 px,
  giros de cabeza más chicos (lentes de 3/4), Bruno agarra el inalámbrico, el mate agarrado por la calabaza, el celular de
  Inés en la oreja girado a cámara.
- (r1, después) P2b/P3b: manos de Fede a 0,36 (pecho, el mentón libre); en P2f/P4 (Fede oculto) la ficha sube a 0,58 para
  no tocar la mesa (era el plano gris de 15,4: la mesa de acero entre la cámara y la ficha). P2f termina en x -0,058 (entra
  "alégr" entero). Vero sin parpadeo al hablar en Q3v. Q5: dos globos ("Bruno…" y después "Bruno… ¡Pollo, no!"), Bruno
  estira el premio hacia Toto (pose en el espacio del cuerpo, sin IK al mundo). P4b: el mate ya bajo al entrar el plano.
- Pasada r1pasa (renders/snap/r1pasa, cada 0,5 s) y cuadro por cuadro en los 22 cortes (±0,1 s a 30 fps, capa 3D:
  renders/prev/cortes1/h.png, cortes2/h.png): sin pantallas lisas, sin saltos; check ok, 0 errores.
- Portada: fondo limpio a 0,4 s con VER=cam:0.02,1.32,2.15,0.05,1.18,-0.6,52 (LIMPIO=1) → portada-src/fondo-limpio.png;
  `node herramientas/portada.mjs vete-historia` desde la raíz del worktree (usa renders/vete-historia-final.mp4 viejo solo
  para existir). Fede, Toto hinchado y Vero en la mitad de arriba; "Sábado de guardia." / "¿Es alérgico?" / VETERINARIAS.
Queda: P5 plano general con los personajes chicos (para que la sala se vea); Fede de 3/4 sigue con el lente lejano
  "monóculo" en P2b (giros más chicos, no resuelto en personajes.js); murmullo de sala sin SFX; parte 2 + cierre 48 % sin
  el cartel (53,5 % con).

## Ronda 2 de corrección (revision-arte-r2, revision-sonido-guion-r2) · 43,07 s
- Lentes (personajes.js): el puente estaba corrido +0,035 (el cilindro cuelga del origen hacia +x al rotarlo) y
  atravesaba el ojo izquierdo: ahora -0,035, centrado sobre la nariz. Nueva opción `lentesSimples` (Fede e Inés): los dos
  aros siempre y sin patillas (se acabaron el monóculo de 3/4 y la raya suelta).
- Q5: Toto mira el premio (abajo, adelante) y con "¡Pollo, no!" da vuelta la cabeza al otro lado, orejas atrás, sin lengua.
- P4f y Q3v con más aire arriba (cámara 2,4 / 2,0 m): la burbuja va sobre la cabeza con la cola hacia abajo.
- P4b: el mate baja con la mano y se apoya en 0,25 s (sin pop). Celular de Inés en la oreja ×2,0, funda navy, girado a
  cámara. Copa del sombrero más grande (sin mechón).
- Sala de espera más cerca de la puerta (ZS -3,3): 4 personas + transportadora + Coco a la vista; la guía de "Sala de
  espera: llena" termina en la gente de la sala.
- Contraplanos de Vero (P1b/Q1b) desde la derecha de Toto (Toto fuera de cuadro) y Vero de 3/4 a cámara.
- P4 la ficha a sangre (sin franja). Q4 la cámara baja sobre el celular: ~60 % del ancho, textos ≥ 40 px.
- "Eso lo sa…": corte seco a 0,65 s (STT "eso los" / neutro "solos", nunca "sé"); "Al pollo." 0,1 s después.
- Bajas: chip "Inés: de vacaciones." (dos puntos), punto de la guía de PREMIOS al borde de la bolsa, guía de Fede al pecho.
- Portada rehecha (lentes nuevos). check ok 0 errores; mezcla -14 LUFS, voz ≥ +10,2 LU, sin voz ≤ -31,8.
- Pasada renders/snap/r2pasa y cortes tocados cuadro por cuadro en renders/prev/cortesr2/h.png.
Queda: "Hoy 10:15 · Guardia" vacío ~1,9 s antes de escribirse; asa del termo; i7 con 9 muestras recortadas (sin toma
limpia); el celular de Inés en la oreja (P3c) se ve chico/oscuro en el plano cerrado; parte 2 48 % sin cartel.

## Retoque final (r3) · 43,07 s
- "Sala de espera: llena": sin guía (cruzaba a Vero); el rótulo arriba a la derecha, sobre la puerta (860, 300); la
  burbuja de Fede se va cuando entra y el "¡Guau!" pasó a la izquierda de Toto.
- P4b: el mate baja lineal desde el corte, sin cambiar la pista del codo (el salto pecho → rodilla era el cambio de codo).
- Inés: ocultos la coleta alta, el nudo verde y el flequillo (atravesaban el sombrero).
- Celular de Inés: en altavoz, parado delante de la cara a su derecha, ×1,8, pantalla clara "En llamada · BRUNO ·
  Altavoz"; la mano lo agarra de abajo.
- Baratas: vacuna "Aplicada ✓"; P4 más cerca (sin franja); KVERO 0,09 más a la derecha (sin la astilla de Toto).
  Portada: el interlineado de "¿Es alérgico?" depende de herramientas/portada.mjs (sin opción de interlineado): no se tocó.
- check ok 0 errores; cortes y tramos tocados cuadro por cuadro: renders/prev/cortesr3/h.png, r3a, r3b.
