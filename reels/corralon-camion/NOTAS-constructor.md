# corralon-camion · notas del constructor (10-12)

Proyecto copiado de `reels/corralon-cuenta` (gen.mjs, prev.mjs, snap.sh, hojas.sh, medir.py, medir-sfx.py, paso10.sh,
partes/*.sh, assets/ con tres.js, personajes.js, vendor, sfx, bgm, fonts). Todo sale de `node gen.mjs`. La escena 3D
`assets/tres.js` se armó una vez concatenando `partes/tmp/t3/*.js` (trozos del tres.js de corralon-cuenta + código
nuevo). Desde ahí se edita DIRECTO en `assets/tres.js`: no volver a concatenar.
`assets/personajes.js` = el de corralon-cuenta + **ELENCO.cacho** (nuevo: chofer ~55, piel curtida, bigote canoso,
costados grises, camisa crema de manga corta, panza; la gorra navy con visera crema y el parche "MG" los pone tres.js).

## Comandos (desde reels/corralon-camion)
```
TOMAS="a b c" bash partes/reintentar.sh   # tomas Gemini (partes/lineas.tsv; LINEAS=partes/lineas-r1.tsv para retomas)
bash partes/medir-tomas.sh                # recorta y mide "oyó:" (partes/rec/medidas.tsv)
bash partes/procesar.sh                   # assets/voice/ desde las tomas elegidas (+ palabras-g19.json)
node gen.mjs                              # todo; SINAUDIO=1 no rehace la mezcla; MEDIR=1 stems; LIMPIO=1 / VER=portada
python3 medir.py                          # voz contra resto por tramos de 0,5 s (después de MEDIR=1 node gen.mjs)
python3 medir-sfx.py assets/audio/mezcla.wav assets/audio/stem-voz.wav   # tramos sin voz (techo -31)
flock /tmp/hyperframes.lock node prev.mjs "t1,t2" renders/prev/x       # solo la capa 3D
./snap.sh "t1,t2,…" nombre && ./hojas.sh renders/snap/nombre           # snapshots con el candado
flock /tmp/hyperframes.lock npx --yes hyperframes@0.8.206 check --json
flock /tmp/hyperframes.lock npx --yes hyperframes@0.8.206 render --workers 2 -o renders/corralon-camion.mp4
bash paso10.sh                            # → renders/corralon-camion-final.mp4
```
Ayuda para ediciones: `python3 partes/tmp/rep.py assets/tres.js partes/tmp/r.json` (lista JSON de [viejo, nuevo]).
Portada: NO hecha. `portada.json` tiene el borrador del guionista (t 2,0). VER=portada ya apunta a Pepe y Mónica en la
obra: `LIMPIO=1 SINAUDIO=1 VER=portada node gen.mjs && FULL=1 flock /tmp/hyperframes.lock node prev.mjs 1.0 renders/prev/por`
→ `portada-src/fondo-limpio.png`; después `SINAUDIO=1 node gen.mjs`.

## Voces (partes/procesar.sh) — elegidas por STT y duración, NO escuchadas
Gustavo **Alnilam** · Mónica **Laomedeia** · Cacho **Schedar** (nuevo) · Pepe **Algieba** · Tito **Enceladus** · cartel
**Rasalgethi**. 3 tomas por línea (a-c) y retomas d-f de 06 y 16 (`partes/lineas-r1.tsv`).
m1 01-c (pausa 0,41 → 0,2; atempo 1,05) · g2 02-a · c3 03-c (pausa 0,61 → 0,3; atempo 1,1) · g4 04-a (por el altavoz:
pasaaltos 320 Hz + pasabajos 3,4 kHz en la mezcla) · c5 05-b · m6 06-f (a/b/c el STT oía "avena"/"lema"/"inah") · g7
07-b (altavoz) · m8 08-b · t9 09-a · narrador 10-c (pausa 0,38 → 0,16) · g11 11-a · m12 12-a · g13 13-c · m14 14-b · p15
15-a · c16 16-a (el STT oye "ucalipto" en todas, d-f peor; a escuchar) · t17 17-b (pausa 0,39 → 0,2) · g18 18-b (pausa
0,47 → 0,3) · g19 19-b (atempo 1,06; el STT oye "Comenta reparto y te mando cómo funciona para tu corralón").
CORTE (globos en dos tiempos): m1 1,76 · c3 0,95 · g4 0,39 · t17 0,96 · g18 0,86. Guion sin cambios de texto.

## Duración y planos (s): 48,43
Parte 1 0-21,19 · cartel 21,19-23,71 · parte 2 23,71-45,49 · cierre 45,49-48,43 (2,94 s; parte 2 + cierre = 24,7 s, 51 %).
P1 0 (CORRALONES + "Martes, 9:40."; la obra: Pepe en el balde abrazado a la pala, Mónica al celular, la lona vacía) ·
P2 3,64 (Gustavo con el tubo; vibra 4,71 y push-in al celular "Cacho llamando…") · P3 5,21 (la cabina: Cacho mira el
parasol) · P3h 6,23 (inserto de la hoja de reparto, "después del eucalipto" subrayado; rótulo "La dirección: en un
papel") · P3g 9,14 (grúa: sale por el parabrisas y sube por encima del camión: las dos filas de eucaliptos) · P3c 11,6
("Son todos eucaliptos." + pausa) · P4 14,01 ("10:30.", Mónica camina a la medianera; "¿Viste?" por el teléfono) · P4m
17,0 (del lado de Tito: Mónica asomada por arriba de la medianera: "Al de al lado.") · P5 18,03 (la cámara gira: Tito con
la pala en alto y la montaña de arena: "¡Gracias, Gustavo!"; rótulo de la plata 19,94) · cartel · Q1 23,71 ("Lunes,
18:00.": "¿Dirección?") · Q1m 24,65 (Mónica: "Después del eucalipto.") · Q1g 25,9 (la ceja; "Mandame la ubicación.") ·
Q1t 27,45 (tablet: el pin cae en el mapa, la entrega se completa, "Entrega agendada ✓") · Q2c 29,05 ("Martes, 8:00.":
"Tu pedido salió · Llega 10:40" con el camioncito en el mapa) · Q2m 30,5 ("Pepe: diez y cuarenta." / "Suelto la pala.":
se levanta, la pala cae, se estira) · Q3 33,71 ("10:38.", el camino desde arriba, el pin verde sobre UN eucalipto) · Q3c
35,26 ("Era este eucalipto." desde la cabina, el pin por la ventanilla) · Q4 36,83 ("10:41.", la batea se inclina, abre la
compuerta y la arena cae sobre la lona) · Q4f 37,66 (Pepe firma en el celular de Cacho; rótulo "Foto y firma") · Q4i 38,58
(celular de Mónica: "Entregado 10:41" con la foto y la firma) · Q5 39,88 (Tito: "¿No se te pierde otra arena?") · Q5g 42,35
("Ya no. Mandame la ubicación.") · Q5i 44,14 (panel "Entregas de hoy · 9 de 9 a la primera · Segundos viajes: 0") · C
45,49 (REPARTO 45,85, línea chica 46,37).

## Mundo
Galpón de corralon-cuenta (origen; P2 y Q5/C de mañana, Q1 de tarde). LA OBRA (x = XO = 60): terreno de Mónica
(cimientos, hiladas, hormigonera quieta, lona navy, balde dado vuelta), medianera de bloques grises (x XO+3,3, alto
1,35), obra de Tito (montaña de arena ocre, hormigonera que gira, andamio, peón sin voz paleando), calle de balasto y
casas enfrente. EL CAMINO VIEJO (x = XK = 140): balasto, cunetas, alambrado de postes, dos filas de eucaliptos (~46,
semilla fija, fusionados), tranquera de lo de Mónica y EU_M (el eucalipto del pin). Objetos nuevos: eucalipto low-poly
(tronco claro con tiras de corteza, copa alta en mechones), camión volcador navy MATERIALES GUSTAVO con la cabina hueca
(tablero, volante, asientos, parasol con la hoja de reparto, soporte con el celular), batea que pivota atrás con la carga
que se achica, compuerta con bisagra arriba y el chorro de arena (cilindro de la compuerta a la montaña), pala, balde,
hormigonera, pin 3D, tubo de teléfono, celulares con pantalla redibujada (Gustavo, Mónica, Cacho en el soporte y en la
mano). Avatares por render target: Gustavo, Mónica, Pepe, Cacho y la foto de la entrega (Pepe con la arena).
Interfaz: tablet "Nueva entrega" (mapa dibujado de cero con los eucaliptos y el pin que cae), panel "Entregas de hoy",
celular de Mónica ("Tu pedido salió · Llega 10:40" y "Entregado 10:41"), llamadas.

## Sonido
SFX nuevos (reales, BigSoundBank CC0; créditos a sumar en fuentes.md): `bsb-descarga.wav` (8 s desde 140 s de "Truck
maneuvering and unloading" #1449, https://bigsoundbank.com/truck-maneuvering-and-unloading-s1449.html), `bsb-pala.wav`
(2,6 s desde 63,4 s de "Dig with a shovel" #1305, https://bigsoundbank.com/dig-with-a-shovel-s1305.html),
`bsb-hormigonera.wav` (10 s desde 4 s de "Electric cement mixer #1" #0946,
https://bigsoundbank.com/electric-cement-mixer-1-s0946.html). Copiados de otros reels: `bsb-viento.wav` ("Wind" #0595,
de dist-vacaciones) y `bsb-ring.wav` ("Phone Ring #5" #0375, de contable-honorarios; copiado, sin usar). El resto, los de
corralon-cuenta. Los tramos de los SFX nuevos se eligieron por el perfil de volumen, sin escuchar.
Mezcla (MEDIR=1): -14,0 LUFS, pico -1,6 dBFS, voz contra resto mediana +24,7 LU, mínimo +14,5 LU (ventanas pareadas),
tramos sin voz máx -32,7 LUFS. silencedetect (-50 dB, 0,12 s): ningún silencio.

## Pasadas propias
- Previas de la capa 3D (renders/prev/a-j): cámaras de P1 (Mónica fuera de cuadro, la lona como losa), de la cabina (se
  veía la espalda de Cacho y la cámara miraba al techo; parasol rotado al revés), P3h (la hoja de costado), grúa (el
  camión quedaba fuera de cuadro: ahora pasa por encima y termina detrás), P4/P4m nuevo (la cara de Mónica asomada), P5
  (Tito pegado a cámara), Q1 partido en Q1/Q1m/Q1g (Mónica de espaldas), Q4 partido en Q4 (descarga) y Q4f (firma),
  compuerta y chorro de arena, la montaña debajo del chorro, Pepe y Cacho de frente con el celular entre los dos, Q5g
  sin Tito delante; rótulos con la segunda línea cortada (textAlign quedaba "left": arreglado en crearRotulo).
- pasa1 (renders/snap/pasa1, cada 0,5 s desde 0,25): globo y rótulo de P3h tapaban el encabezado de la hoja (bajados),
  P3c demasiado cerca (cámara al otro lado de la cabina, fov 54), P4 Mónica salía por la izquierda, P5 arrancaba con un
  cuadro de pared vacía, Q1g con el pelo de Mónica tapando, P2 con la cabeza de Gustavo cortada, P3g arrancaba en el
  tablero oscuro, línea chica final 1,93 s (ahora ≥ 2 s).
- pasa2 (renders/snap/pasa2, cada 0,5 s desde 0,5): el push-in al celular de Gustavo mostraba la cara (ahora la llamada
  de Cacho llena el cuadro), P4 con la cámara que sigue a Mónica, Q3c con Cacho más en cuadro, el dedo de Pepe a la
  altura de la cara de Cacho (el celular bajó al pecho). Verificado en renders/snap/fix2.
- `check --json`: 0 errores (warnings: canvas anidado, ReadPixels, dead_stretch de la capa HTML y el cartel, como en
  corralon-cuenta).

## Dudoso / para los revisores
- 48,4 s (el plan decía ~47). Si hay que recortar: P3h (2,9 s, el más largo), la pausa después de "Son todos
  eucaliptos." o Q5 (Tito).
- Voces sin escuchar: c16 "Era este eucalipto." (el STT oye "ucalipto"), m6 (la única que el STT oye "arena").
- No está el gag de Tito asomándose por la medianera en Q4 (no entraba en el encuadre de la descarga) ni la hoja de ruta
  en el celular de Cacho como inserto (se quitó por duración; la ruta está en el mapa del aviso de Mónica y en
  "Llegaste" del celular de Cacho en el soporte, que casi no se ve).
- Q2m: Mónica de 3/4 de espaldas; Q3c: Cacho de nuca mirando por la ventanilla; Q4f: el casco de Pepe le tapa los ojos
  cuando baja la vista y las viseras de los dos casi se tocan.
- Los eucaliptos tienen la copa en bolas low-poly verde gris: se leen como árboles altos de tronco claro, quizás no
  inequívocamente "eucalipto".
- El chorro de arena es un cilindro liso (sin partículas).
- Q1t: 0,3 s con la tablet en blanco abajo antes de que se completen los datos.
- `assets/sfx` trae todos los SFX de corralon-cuenta (25 MB) aunque muchos no se usan.
- Sin render ni portada (pedido del coordinador). fuentes.md todavía sin los créditos de los SFX nuevos (están arriba).

## Corrección ronda 1 · 47,03 s (antes 48,43)
Informes: revision-arte-r1.md, revision-sonido-r1.md, revision-guion-r1.md.
- Tiempos (gen.mjs): pausa antes de "Al de al lado." 0,37 → 0,7 s (T.m8 = fin(g7) + 0,7) · rótulo de la plata desde
  "¡Gracias," (t9 + 0,15) hasta el cartel · aire sin voz recortado: tablet 1,6 → 1,2, aviso 1,45 → 1,1, Q3 1,55 → 1,35,
  descarga + firma 1,75 → 1,5, "Entregado" 1,3 → 1,0, panel 1,35 → 1,1, cola de P5 1,25 → 1,0, push-in al celular 0,5 → 0,4 ·
  P3h arranca en "después" (c3 + CORTE + 0,75) y es un push-in lento desde más lejos (se ve el parasol) · la tarjeta
  REPARTO entra con "Comentá" (pop en REPARTO) · chip nuevo "Martes, 18:00." en Q5 · chip del cuadro 0 "Martes, 10:05."
  (no repetir el 9:40 de dist-camion; también en portada.json, guion.txt, plan.md, ganchos.md).
- Voces: c16 retomada (`partes/lineas-r2.tsv`, "Era este… eucalipto.", toma 16b-a: el STT oye "era este eucalipto",
  "eucalipto" ~0,9 s; pausa interna 0,89 → 0,2) · g19 atempo 1,1 (2,80 s; el STT sigue escribiendo "Comenta", que no
  marca acentos; el revisor de sonido midió el acento en "tá") · t17 atempo 1,05.
- Arte (assets/tres.js): batea con el alto bien (bat.position.y = -B.y: ya no flota; se inclina sobre la bisagra de atrás)
  · arena que cae como cortina ancha (cono abierto achatado, semitransparente) y montaña final ~1,4 m · camión con las
  ruedas fuera de la lona · Pepe: la pala al costado de la cara (sin atravesarla), las manos en el mango; en Q2m la suelta
  y cae de costado ANTES de pararse, y al pararse da un paso adelante del balde (sin piernas adentro) · firma: Cacho y Pepe
  0,95 separados, el celular grande entre los dos mirando a cámara, flash de la foto (3 cuadros) · grúa desde atrás del
  camión, con el camión en cuadro todo el tiempo · globos de la voz por teléfono ("Sí. Después del eucalipto.",
  "¿Viste?") con ícono de tubo verde · "Era este eucalipto.": Cacho de 3/4 de frente, el camión frena pasando el
  eucalipto que queda atrás con el pin · pin sin el aro negro, siempre de frente, entra más tarde (no cruza el chip) ·
  Tito con el mango de la pala en el puño · bigote de Cacho ×1,45 · hoja: broche a la derecha, "1. Mónica · arena 3 m³"
  más chico (no se corta), globo y rótulo más abajo · Mónica en Q2m de 3/4 a cámara con el celular · el globo "Salió a las
  ocho." se va antes del push-in · tablet del mostrador en Q5 y el cierre con el panel del día · "Ubicación ✓" apenas
  el pin toca el mapa · rótulo de la plata más corto y grande ("Arena regalada:" / "$ 7.200" / "Segundo viaje: sin
  cobrar", 54-86 px) con línea guía a la montaña · el camión se va por atrás de la obra de Tito (a la vista) · sin el
  andamio de Tito (motas) · galpón de tarde en Q5 y el cierre.
- Sonido: la pala que cae con golpe metálico (k-metal-medio-1) en el gesto · pasos de Mónica a la medianera · motor de P5
  1,6 s (el camión se ve) · paleada corta (0,5 s) · la descarga se corta antes de la firma.
- fuentes.md con el crédito de TODOS los SFX y la música que usa gen.mjs; bsb-ring.wav borrado. descripcion.txt: "el
  chofer va con el mapa y el pin de cada entrega" (en vez de la hoja de ruta, que no se ve).
- Mezcla (MEDIR=1): -14 LUFS, mediana voz-resto +24,3 LU, mínimo +11,5, tramos sin voz máx -32,2.
- Ajustes después de la primera mirada de r1 (renders/snap/r1a, r1b, r1c): el código del chorro había quedado comentado
  (rompía el arranque: arreglado) · globo de P3h más arriba (no pisa el rótulo) · "Era este eucalipto." con la cara de
  Cacho de 3/4 (la cabeza ya no gira hacia la ventanilla; el pin se ve en Q3, no en Q3c) · celular de la firma más grande
  (×2,5) · mango de la pala de Pepe 0,26 al costado (no cruza el ala del casco).
- Portada: `portada-src/fondo-limpio.png` (LIMPIO=1 VER=portada, t 1,0: Pepe en el balde con la pala y Mónica al
  teléfono, las caras en la mitad de arriba) y `portada.png` con portada.mjs ("Martes, 10:05." / "¿Y la arena?" / sello
  CORRALONES, zoom 1,08, foco 28 %): todo dentro del recorte 4:5.
- `check --json`: 0 errores. Snapshots mirados: renders/snap/r1a (30 cuadros en todas las zonas tocadas), r1b, r1c.
- Sin arreglar (bajos): sombras de las copas en el camino; P5 arranca 0,3 s con Mónica cortada a la izquierda mientras
  la cámara gira; Q1t 0,3 s con la tablet en blanco abajo; Mónica no se ve mandando la ubicación; Tito no se asoma en Q4.

## Corrección ronda 2 · 46,97 s (parte 2 + cierre 24,2 s = 52 %; cierre 2,97 s)
Informes: revision-arte-r2.md, revision-sonido-guion-r2.md.
- Parte 1 de 21,11 → 20,15 s sin tocar las pausas de los remates: menos aire entre la primera línea y el mostrador
  (p2 = fin(m1) + 0,03, g2 + 0,08), arranque de P3 (vibra + 0,32, c3 + 0,06), "Gustavo." → "Acá dice" (pausa 0,3 → 0,22),
  "¿y la arena?" → "Tengo a Pepe" (0,2 → 0,15), g4 pegado a c3 (+0,07), P4 y P5 con menos aire, cola de P5 1,0 → 0,8.
  El total queda en 46,97 porque la toma nueva de "Era este… eucalipto." es 0,58 s más larga (y q3 + 0,1 s para no pisar
  "Suelto la pala.").
- c16: toma 16b-g. Sin pistas, el STT oye "era este eucalipto" (la toma a se oía "será este"); pausa 0,44 → 0,25.
- g19 con 0,17 s de cola después de "corralón" (cierre 2,97 s).
- Cartel: "más tarde…" visible hasta que termina el narrador (sale a dur − 0,12; P2 = P1 + nar + 0,22; iris en P2 − 0,22).
- Cama (música, motor y viento) −3 dB bajo "Sí. Después del eucalipto." por el altavoz.
- Limitador 0,76 (pico −2,0 dBFS en la mezcla) y paso10.sh falla si el true peak pasa −2,0 dBTP.
- Sin la paleada (nadie palea en cuadro) ni la birome de la firma (no se ve el trazo); whoosh y madera de Q5 más bajos.
- fuentes.md: cero.mp3 = "[UI Sound] Approved", GabFitzgerald, https://freesound.org/people/GabFitzgerald/sounds/625174/.
  plan.md y gen.mjs sin "9:40".
- Arte: el pin aparece en su lugar con un pop (no nace detrás del chip "10:38.") · Tito en Q5 con contraluz crema desde
  atrás (el gorro navy se despega de la chapa) · arena que cae opaca, angosta arriba y abierta abajo · tapa del mango de la
  pala de madera (no la rayita negra) · esperas de hierro más bajas (no asoman sobre la medianera) · Pepe más en cuadro en P4
  y Q2m · "Ya no.": cámara más a la derecha, sin la losa negra de la tablet · el pin de la tablet cae desde menos alto
  (no pisa "esperando…") · inserto "Entregado" con "Tu pedido salió · Llega 10:40" a 46 px y "Firma:" a 52 px.
- Mezcla (MEDIR=1): −14,1 LUFS, pico −2,0 dBFS, mediana voz-resto +24,6 LU, tramos sin voz máx −32,2. medir.py marca dos
  ventanas en +5,6 (32,0 s: la cola de "Suelto la pala." apagándose) y +5,3 (38,5 s: el arranque de "Gustavo, ¿no…"
  cruzando el umbral); en ambas la voz hablando queda > 15 LU arriba un cuadro antes/después (mismo artefacto de la
  ventana que en corralon-cuenta).
- Después de mirar renders/snap/r2a: el gorro de Tito sumó un borde crema (aro fino) además del contraluz de Q5 (el
  contraluz solo no alcanzaba) · "Ya no." con la cámara corregida (Gustavo centrado; el dorso de la tablet queda chico
  abajo). Snapshots: renders/snap/r2a (23 cuadros) y r2b.
- Portada rehecha (el cuadro 0 cambió: tapa del mango y esperas): portada-src/fondo-limpio.png y portada.png.
- `check --json`: 0 errores.
- Sin arreglar (bajos): Pepe "sentado en el aire" de frente en Q2m (el balde queda tapado por las piernas); la cámara
  rozando el mentón de Gustavo en el push-in al celular; ~0,15 s de pared al cruzar la medianera; la pala de Tito vacía.

## Arreglo puntual ronda 3 (sin tocar tiempos ni cámaras) · 46,97 s
- Inserto "Entregado": el aviso viejo dice "Salió · Llega 10:40" (ya no se sale del globo).
- Sin cuadros con dos burbujas: "Gustavo, llegó la arena." se va en g7 − 0,06 y "Pepe: diez y cuarenta." en p15 − 0,06
  (queda un cuadro sin globo entre las dos).
- El peón de Tito más a la derecha (XO + 8,0, z −0,2): ya no asoma detrás del gorro de Tito.
- Limitador 0,74: mezcla −14,1 LUFS, pico −2,2 dBFS.
- Sin la vibración de 26,37 s (no había celular en cuadro).
- fuentes.md: sin "2 horas de camión" ni "desde las 8" (el rótulo ya no los dice); sin los créditos de bsb-pala (borrado
  de assets) y birome (ya no suenan); la hormigonera sigue acreditada (suena en P4/P5).
- Snapshots: renders/snap/r3a y r3b. `check --json`: 0 errores.
