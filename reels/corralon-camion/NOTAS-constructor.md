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
