# ferreteria-google · notas del constructor (17-12)

Proyecto copiado de `reels/corralon-camion` (gen.mjs, prev.mjs, snap.sh, hojas.sh, medir.py, medir-sfx.py, paso10.sh,
partes/*.sh). La escena 3D `assets/tres.js` se armó UNA vez concatenando `partes/tmp/t3/*.js` (trozos del tres.js de
`reels/ferreteria-gremio`: base, local con la pared de cajoncitos, registradora, teflón, tarjetas/globos/insertos; + Tito
de corralon-camion; + todo lo nuevo). Desde ahí se edita DIRECTO en `assets/tres.js`: no volver a concatenar.
`assets/personajes.js` = el de ferreteria-gremio (trae ELENCO.rulo y el peinado "rulosCortos"; sin Cacho).
Lo de corralon-camion que no se usa se sacó: camión, eucaliptos, obra de Mónica, Pepe, Cacho, Mónica, la calle con la
fachada (y los SFX bsb-camion, bsb-descarga, bsb-hormigonera, bsb-marcha-atras, bsb-carretilla).

## Comandos (desde reels/ferreteria-google)
```
TOMAS="a b c" bash partes/reintentar.sh                    # tomas Gemini (partes/lineas.tsv)
TOMAS="d e f" LINEAS=partes/lineas-r1.tsv bash partes/reintentar.sh   # retomas de 02, 04, 09, 11
bash partes/medir-tomas.sh       # recorta y mide "oyó:" UNA vez por toma → partes/rec/medidas.tsv + partes/tmp/pal-<toma>.json
bash partes/procesar.sh          # assets/voice/ desde las tomas elegidas (NO llama al STT: copia pal-*.json de g20 y del narrador)
node gen.mjs                     # todo; SINAUDIO=1 no rehace la mezcla; MEDIR=1 stems; LIMPIO=1 / VER=portada
python3 medir.py                 # voz contra resto por tramos de 0,5 s (después de MEDIR=1 node gen.mjs)
python3 medir-sfx.py assets/audio/mezcla.wav assets/audio/stem-voz.wav   # tramos sin voz (techo -31)
flock /tmp/hyperframes.lock node prev.mjs "t1,t2" renders/prev/x [px,py,pz,mx,my,mz,fov]   # solo la capa 3D
./snap.sh "t1,t2,…" nombre && ./hojas.sh renders/snap/nombre                              # snapshots con el candado
flock /tmp/hyperframes.lock npx --yes hyperframes@0.8.206 check --json
flock /tmp/hyperframes.lock npx --yes hyperframes@0.8.206 render --workers 2 -o renders/ferreteria-google.mp4
```
`bash paso10.sh` → renders/ferreteria-google-final.mp4 (ya apunta a este reel).
Ediciones en bloque: `python3 partes/tmp/rep.py assets/tres.js partes/tmp/r.json` (lista JSON de [viejo, nuevo]).

## Voces (partes/procesar.sh) — elegidas por STT y duración, NO escuchadas
Rulo **Achird** · Susana **Vindemiatrix** · la señora **Gacrux** (con pasaaltos 300 Hz + pasabajos 3,4 kHz en la mezcla:
altavoz) · Gustavo **Alnilam** · Tito **Enceladus** · cartel **Rasalgethi** (toma nueva). 3 tomas por línea (a-c) y
retomas d-f de 02, 04, 09, 11 (`partes/lineas-r1.tsv`). Cada toma se midió una sola vez (medidas.tsv, 72 tomas).
| clave | toma | "oyó:" (STT) | guion |
|---|---|---|---|
| r1 | 01-rulo-a | acá dice que Gustavo Abre a las 10 | Acá dice que Gustavo abre a las diez. |
| s2 | 02-susana-d | Ese es el horario del padre | ✓ (a-c leían el tono: "del padre del padre claro") |
| v3 | 03-senora-c (pausa 0,37 → 0,28) | No mi hijo hace años que me piden tornillos | No, m'hijo. Hace años… ✓ |
| r4 | 04-rulo-f | Gustavo tenés teflón | ✓ (a-e: "tenés que hacer", "te metes flor"…) |
| g5 | 05-gustavo-b | linda bolsa | ✓ |
| r6 | 06-rulo-a | abrías a las 10 | ✓ |
| g7 | 07-gustavo-a (atempo 1,06) | hace 11 años que abro a las 7:30 | ✓ |
| r8 | 08-rulo-a | avísale a la señora | ✓ (el STT pone tilde) |
| g9 | 09-gustavo-d | qué señora | ✓ (a-c, e, f solo "señora": falta escuchar que la d diga "qué") |
| nar | 10-narrador-b | una página web más tarde | ✓ |
| g11 | 11-gustavo-e (pausa 0,44 → 0,2) | Chau horario de papa | ✓ |
| g12 | 12-gustavo-b | y el teléfono el mío | ✓ |
| t13 | 13-tito-a (pausa 0,44 → 0,2) | rulo quién Abre hasta ahora | "a esta hora": a escuchar |
| r14 | 14-rulo-b | Gustavo abierto | ✓ |
| g15 | 15-gustavo-b | te lo separó | ✓ (tilde del STT) |
| g16 | 16-gustavo-c | linda bolsa | ✓ (otra toma que g5; no se escuchó si suena "orgulloso") |
| r17 | 17-rulo-a | y con teflón | ✓ |
| r18 | 18-rulo-a | y la señora | ✓ |
| g19 | 19-gustavo-a | duerme hasta las 10 | ✓ |
| g20 | 20-gustavo-a (atempo 1,1) | Comenta web y te mando cómo funciona para tu ferretería | ✓ ("web" en minúscula en el .txt; el STT no marca acentos) |
CORTE (globos en dos tiempos, en gen.mjs): v3 1,27 · g11 0,5 · t13 0,68 · r14 0,9.

## Duración y planos (s): 46,93
Parte 1 0-21,63 · cartel 21,63-23,86 · parte 2 23,86-43,58 · cierre 43,58-46,93 (3,35 s). Parte 2 + cierre 23,07 s (49 %;
con el cartel 54 %).
P1 0 (FERRETERÍAS + "Lunes, 7:40."; el baño: Rulo sentado en un balde dado vuelta con la mano en el caño roto y el abanico
de agua, el celular con "Cerrado", Susana con el balde y el trapo) · P1i 1,2 (inserto de la ficha vieja; rótulo "El
horario: de hace once años") · P1s 2,42 (Susana por encima del hombro de Rulo: "Ese es el horario del padre.") · P2 4,54
(Rulo toca Llamar con la nariz 4,94, tono 5,04, la señora 5,6 con el globo del tubo, se le resbala la mano 8,31, chorro a la
cara 8,41, Susana le alcanza el trapo 8,91) · P3 9,43 ("7:45." Gustavo solo con el mate; "En el buscador: Cerrado" /
"Abierto desde las 7:30") · P4 10,68 ("8:30." entra mojado con la bolsa roja; golpe 11,58) · P4g 12,25 (tilt cara → bolsa →
cara; "Linda bolsa." 12,85) · P4r 14 · P4g2 15,38 · P4rc 18,22 · P4gc 19,46 (pausa; "¿Qué señora?" 20,03; rótulo de la
plata 20,89) · cartel "Una página / web / más tarde…" · Q1 23,86 ("Esa tarde." la tablet acostada) · Q1i 24,56 (editor:
tachón 24,76, teléfono 26,02, sitio 27,32, Guardado 27,62) · Q2 28,24 ("Otro lunes, 7:40." la obra de Tito, el goteo) · Q2i
30,34 (ficha "Abierto" → toca Sitio web 30,74 → página 30,86 → toca WhatsApp 32,7 → chat 32,8, mensaje 33,08, "Te lo
separo." 33,58) · Q3 34,77 ("7:55.") · Q3l 35,15 (Gustavo levanta la bolsa navy) · Q3r 36,79 · Q3k 37,75 (ticket $ 3.990)
· Q3b 38,9 · Q3g 39,76 · Q4 41,43 (living, el reloj 7:58, "Llamadas por tornillos: 0") · C 43,58 (WEB 44,1; línea 44,7).

## Mundo (assets/tres.js)
- EL BAÑO (x = XB = -40): azulejos crema con junta gris (textura), guarda navy, mueble crema con las puertas abiertas y
  fondo navy, mesada y bacha blancas, grifería cromada, espejo, sifón de PVC, el caño cromado que sale de la pared con la
  punta mellada (PIPE), llave de paso en la pared, inodoro, toallero con toalla verde, charco, balde de Susana con agua,
  balde navy dado vuelta (el asiento de Rulo), el trapo.
- EL AGUA (función pura de t): ABANICO de 7 chorros de gotas alargadas (12 por chorro) alrededor de la mano; el chorro a la
  cara (40 gotas) de PIPE a la boca de Rulo en `slip`; salpicadura; la gota de la nariz de Rulo mojado (P4); el goteo del
  flexible de la obra. Rulo mojado: el pelo un 42 % más oscuro + 8 gotitas pegadas (mojarRulo).
- EL LOCAL (origen, de ferreteria-gremio): mostrador, cajoncitos, registradora, pizarrón "ABRIMOS 7:30 · LUN A VIE · HASTA
  18:30 · SÁB 8 A 13", portón y vereda; el mate en la mano de Gustavo (P3, P4); bolsa ROJO APAGADO lisa (BOLSA_R) y bolsa
  NAVY "MATERIALES GUSTAVO" (BOLSA_N), misma forma, con llave de paso y flexibles asomando; tablet acostada (Q1).
  El cartel ABIERTO existe pero está oculto (asomaba cortado).
- LA OBRA DE TITO (x = XT = 60): pared de bloque con el revoque a medio hacer, pileta blanca colgada, flexible y llave de
  paso, desagüe, bolsas de portland, escalera, regla, vano de ventana; balde de Tito con agua.
- EL LIVING (x = XL = 100): empapelado con rayas, parquet, alfombra navy, mesita con carpetita tejida, teléfono fijo crema
  de teclas con cable rulo, taza con raya verde y vapor (crearVapor ×0,55), tejido navy con agujas y ovillo, sillón navy,
  aparador con portarretrato y planta, reloj (crearReloj) en 7:58.
- Pantallas (09-pantallas): ficha del buscador genérico vieja/nueva (sin logo ni colores de Google), página de Materiales
  Gustavo (horario, rubros en chips, mapa dibujado, botón "Escribinos por WhatsApp"), chat genérico, editor de la ficha
  (tablet), ticket. Transiciones del celular en Q2i: la pantalla se desliza (nunca pantalla lisa).

## Sonido
SFX nuevos (BigSoundBank CC0, créditos en fuentes.md): bsb-riego (agua a presión), bsb-canilla, bsb-salpica, bsb-tono-fijo
(tono de llamada, con filtro de altavoz), bsb-reloj (tic tac). El resto, de assets/sfx (gota, campanita, sorbo, bolsas,
pasos, impresora, tiza, k-pep, notification, dings, whoosh, stinger). Los tramos se eligieron por perfil de volumen, SIN
escuchar. Música pizzicato: baño (baja bajo la llamada), P4 (se va 0,2 s antes de la pausa y vuelve en el cartel), parte 2
pizzicato-lleno en vueltas.
Mezcla (MEDIR=1): -14,1 LUFS, pico -2,4 dBFS, voz-resto mediana +26,3 LU; medir.py marca un mínimo +3,0 a 27,5 s: es la
ventana de 0,5 s donde termina "el mío." (voz apagándose) y entran el toque y el ding de "Guardado" (corridos 0,1 s después
de la voz); con la voz hablando, > 18 LU. Tramos sin voz: máx -33,2 LUFS (techo -31).

## Pasadas propias
- prev a-h (capa 3D): P1 rearmado (Susana del otro lado del mueble mirando a Rulo; cámara más lejos: antes Rulo cortado y
  Susana fuera), P2 menos cerrado (la cabeza cortada y el globo sobre los ojos), CR_/CRc desde el lado del mostrador con la
  bolsa al costado (antes la bolsa le tapaba la cara y se le veía la nuca), P4g (el tilt cortaba la cara), P4gc, Q1, Q2 (Tito
  y Rulo cortados en los bordes), Q3 (dos planos: el general y Q3l con la bolsa levantada al lado de la cara), Q3b, Q4.
- pasa1 (renders/snap/pasa1, 94 cuadros cada 0,5 s): la tarjeta "Comentá WEB" entraba en "Duerme hasta las diez" (usaba
  T.g19 de corralon-camion) → T.g20; el iris del cartel abría sobre "más tarde…" → IRIS_C 540 1450; cartel ABIERTO cortado
  abajo en P3 y en el cierre → oculto; gotas de Rulo mojado como espuma → 8 chicas; vapor grande → ×0,55; guía del rótulo
  de P1i cruzando la ficha → sin guía; rótulos de P3 encimados; living que no encuadraba el teléfono.
- pasa2 (renders/snap/pasa2, 93 cuadros): P4rc demasiado cerca, Q1 con la cara cortada, la bolsa de Q3 escondida detrás del
  mostrador (después le tapaba la cara) → Q3l; globo de la señora más arriba. Verificado en renders/prev/g y h.
- `check --json`: 0 errores (warnings: dead_stretch de la capa HTML, ReadPixels, canvas anidado, como en los anteriores).

## Pendiente / para los revisores
- Voces sin escuchar: sobre todo g9 "¿Qué señora?" (que se oiga el "qué"), t13 ("a esta hora"), g16 (que suene orgulloso y
  distinto de g5), r4 "teflón", y el "web" de g20.
- SFX elegidos sin escuchar (riego como "agua a presión", tono francés de llamada).
- Rulo está SENTADO en un balde dado vuelta (no arrodillado como decía el plan): más estable y se lee como plomero.
- P2 dura ~4,9 s en un solo plano (push-in lento + el chorro): puede pedir un contraplano.
- Q3: Rulo entra de espaldas a cámara; Q3k y Q3b sin Gustavo.
- En C no se ve la tablet con la página (quedó fuera de cuadro).
- No hay portada (`portada.json` es el borrador del guionista; VER=portada apunta a CB1(0), el cuadro 0 del baño).
- Parte 2 + cierre 49 % sin contar el cartel (54 % con el cartel).
- `assets/sfx` trae SFX de corralon-camion que no se usan.

## Corrección ronda 1 · 44,9 s (antes 46,93)
Informes: revision-arte-r1.md, revision-sonido-r1.md, revision-guion-r1.md + decisiones del coordinador.
Parte 1 0-21,97 · cartel 21,97-24,31 · parte 2 24,31-41,91 · cierre 41,91-44,9 (2,99 s). Parte 2 + cierre 46 % (51 % con el cartel).
- Voces: línea 13 nueva "Rulo, ¿quién abre tan temprano?" (`partes/13b-tito.txt`, `partes/lineas-r2.tsv`, Enceladus,
  3 tomas medidas una vez: las tres "rulo quién Abre tan temprano"; elegida 13b-tito-c, 1,86 s). "Y el teléfono, el mío."
  RECORTADA (duración): el fijo → WhatsApp se tacha en la tablet sin voz. g20: sin el hueco de 0,14 s después de "web" y
  atempo 1,15 (2,99 s). Narrador atempo 1,08.
- Tiempos (gen.mjs): el chorro a la cara DESPUÉS de "tornillos" (slip = fin de v3 + 0,04); la bolsa contra el mostrador
  DESPUÉS de "¿tenés teflón?"; +0,3 s después del primer "Linda bolsa."; el rótulo de la plata entra con "¿Qué" y queda
  1,65 s antes del cartel; el narrador 0,36 s después del stinger; menos aire antes de la llamada (nariz p2+0,22), P2 con
  contraplano P2s de Susana entera (con el balde y el trapo) y P2c (el chorro); P3 0,95 s; Q3 general ~0,9 s con Rulo que
  entra desde adelante; ticket 0,92 s; Q4 1,6 s. Pausa antes de "¿Qué señora?" intacta (0,57 s de silencio).
- Iris del cartel: dura 0,2 s y termina antes de P2 (antes el tween seguía después del clipPath none: el agujero navy).
- Gustavo: en la parte 2 sin manos apoyadas en el mostrador (la "mano suelta"); en Q1 la derecha siempre sobre la tablet.
  Q3: agarra la manija de la bolsa navy (que ahora está al lado suyo en el mostrador) y la levanta al costado de la cara; la
  bolsa sigue a la mano (ya no se mueve sola).
- Rulo de frente a la cámara del mostrador (giro hG - 0,35) en P4 y Q3; entra en P4 desde adelante a la derecha (se lo ve
  mojado con la bolsa roja); el celular a la nariz más adelante (no se mete en la boca); "Llamando" a 60 px en la textura.
- Planos: P3 y el general de P4 más cerrados; globo de la señora a la derecha con la cola al celular; Q1 con la cabeza
  adentro; Q3 general más abierto.
- Interfaz: botón "Sitio web" ancho (58 px) y "WhatsApp" / "Cómo llegar" a 48 px; "MATERIALES GUSTAVO" de la foto más
  grande; "Escribinos por WhatsApp" a 52 px sin ícono; horas del chat 46 px; ticket "Abrimos 7:30" 50 px y el círculo que
  no pisa el "$"; los insertos de celular al 110-114 % (llenan la pantalla).
- Living: sin vapor ni té (taza vacía), luz fría y baja (nadie levantado), el reloj grande en la pared detrás del fijo en
  7:55 (segundero escondido bajo el minutero), el fijo grande desde el arranque, sin la línea guía.
- Sonido: chorro y salpicadura a -33/-32 (ya sin voz encima), bolsa -36 + golpe -39, ding en "Página agregada ✓", ding del
  ticket antes de "¿Y la señora?". Mezcla: -14,0 LUFS, pico -2,2 dBFS, voz-resto mediana +27,0; mínimo +5,3 a 37,5 s (la
  ventana donde arranca "¿Y la señora?": con la voz hablando > 20 dB arriba); sin voz máx -31,5.
- Portada: `portada.json` "Lunes, 8:30." / "¿Qué señora?" / FERRETERÍAS, t 20,4; `portada-src/fondo-limpio.png` (LIMPIO=1
  VER=portada: Gustavo con el mate y la bolsa roja) y `portada.png`. Todo entre y 285 y 1635. (portada.mjs exige
  renders/ferreteria-google-final.mp4 aunque haya fondo_limpio: se usó un enlace temporal al mp4 de prueba.)
- ganchos.md, guion.txt y plan.md al día (13 nueva, 12 recortada, "Duerme hasta las diez.").
- Snapshots: renders/snap/r1a-r1e.
- Después del primer render de r1 (renders/snap/mp4r1, cuadros del MP4 cada 0,5 s): Q3 general con la cámara CE y Rulo que
  entra por la derecha (antes no se lo veía); el living encuadrado de frente (el reloj y el fijo enteros); rótulo de Q4 más
  abajo. Snapshot renders/snap/r1f. Render final de prueba: renders/ferreteria-google.mp4 (44,9 s).

## Corrección ronda 2 · 44,9 s (parte 2 + cierre 47 %, 52 % con el cartel; cierre 3,05 s con 0,2 s de cola)
Informes: revision-arte-r2.md, revision-sonido-guion-r2.md + decisiones del coordinador.
- P4 (arte 1): Rulo entra por la derecha (camino corto, ya en movimiento antes del corte), frena y gira despacio a 3/4 de
  cámara (sin giro de 180°, sin verse la coronilla de espaldas); la bolsa roja sigue en su mano hasta el corte y aparece
  apoyada en el contraplano P4g con el golpe (T.bolsa = T.p4g + 0,02). Globo "¿tenés teflón?" abajo (no tapa el pizarrón).
- Globo de la señora (arte 2-3): encabezado navy "Por el altavoz:"; en P2 y P2c abajo con la cola que sube al celular; en
  el contraplano de Susana (más corto, 0,86 s) abajo, sobre el cuerpo, sin cola.
- Tablet de Q1 (arte 4): parada en su atril, a la izquierda de Gustavo, de 3/4 a cámara (se ve la pantalla); la toca con
  la izquierda (tabQ1 / TAB_TOQUE). Sin bloque atravesando la mano. Inserto de la tablet al 108-111 %.
- "Linda bolsa." (arte 5): la bolsa navy al lado de Gustavo; en el plano cerrado Q3l agarra la manija (34,41) y la levanta
  a la altura del hombro (34,79) con "Linda bolsa." encima; la bolsa girada 180° (los flexibles hacia afuera, lejos de la
  cara); sin el rollo de teflón (el "disco crema"); la registradora oculta en ese plano. Después del ticket la bolsa no
  está (se la llevó Rulo: ya no asoma "MATE / GUS").
- Planos (arte 6-8): general del mostrador más cerrado; P3 más cerca y más bajo, los dos rótulos juntos; living: el
  rótulo en la pared entre el reloj y el fijo, ovillo verde al costado, la taza adentro del cuadro.
- Bajos: chat con textos más grandes (56 / 80 px); el caño roto más grueso y el balde de Susana corrido (el caño se ve en
  el cuadro 0); el cartel con "Una página" ya visible en el primer cuadro; Tito con los brazos al costado y la cámara de
  la obra más alta (se ve la pileta); el parpadeo largo de P3 sacado.
- Ritmo y sonido: la página web entera ~2,5 s (T.wa = fin(r14) + 0,85), compensado en la parte 1 (llamada, P3, P4 y
  cartel más cortos; la pausa de "¿Qué señora?" y el rótulo de la plata intactos); "Comentá web…" atempo 1,2 + 0,22 s de
  cola; rótulo de Q2 cuando abre la página. Gota/bombilla: no (no hay gota que caiga en cuadro ni Gustavo toma mate en P4).
- Mezcla: -14,1 LUFS, pico -2,2 dBFS, voz-resto mediana +26,7, mínimo +10,9; sin voz máx -31,1.
- Portada regenerada (fondo limpio de nuevo): `titulo_bottom` 380 px, `interlineado` 1,08 (la tilde de la Ñ separada) y
  `marca_bottom` 310 px (el wordmark adentro de y 1635). Para eso se sumó a herramientas/portada.mjs/.html la opción
  `marca_bottom` (por defecto 250 px, como antes: no cambia las otras portadas).
- `check --json`: 0 errores. Snapshots: renders/snap/r2a, r2b, r2c.

## Corrección ronda 3 · 44,9 s (tiempos de voz y duración sin cambios)
Informes: revision-arte-r3.md, revision-sonido-guion-r3.md.
- (arte 1) "Linda bolsa." (Q3l): la bolsa navy arranca ESCONDIDA detrás del mostrador (BOLSA_N_POS -0,8 / 0,56 / -0,47:
  ya no asoma cortada en el general); Gustavo la saca de abajo y la sube a su derecha (ALZA_W en coordenadas de mundo,
  -0,95 / 1,5 / -0,42, codo afuera): se la ve subir ~0,5 m (34,4-34,84) y queda con el fondo arriba del mostrador, el
  brazo blanco visible del hombro a la mano en la manija. Cámara Q3l nueva (-0,76 1,46 1,95 → -0,61 1,36 -0,5, fov 47→45):
  Gustavo entero, la bolsa entera a la izquierda. (Los personajes no llegan más alto: la mano topa en ~1,5 m.)
- (arte 2) Inserto de la tablet (Q1i) al 99-102 % (antes 108-111 %) y 48 px más abajo: el globo "Chau, horario de
  papá." ya no pisa "Tu ficha en el buscador"; "Guardar" sigue arriba del rótulo.
- (arte 3) Generales del mostrador (P4, Q3) con tele desde lejos: CE = (0,05 1,65 6,2 → 0 1,5 -0,3, fov 22→21,5).
  Rulo frena en RU_G (0,27 / 0,62), más cerca de Gustavo, y vuelve a RU0 en el corte al contraplano (P4g / Q3l): los dos
  enteros lado a lado, la cara de Gustavo ~23 % del alto (antes ~15 %), el pizarrón arriba; el frente navy queda
  tapado en buena parte por Rulo. Rulo entra por la derecha (camino entraR, desde el lado del portón) ya en cuadro en
  10,13 y de frente desde ~11,0; en Q3 ya no cruza por delante de Gustavo. Globo "Gustavo, ¿tenés teflón?" abajo a la
  izquierda (330, 1580), sobre el frente del mostrador: no tapa la cara de Rulo ni el pizarrón.
  (Límite físico: con cabezas de ~0,55 m, en vertical no entran los dos más grandes sin pisarse.)
- Bajos: pop huérfano de T.g12 sacado (gen.mjs); chat con los mensajes apoyados sobre la barra (sube cuando llega
  "Te lo separo."): sin el 35 % de abajo vacío. El pizarrón cortado de P3 NO se tocó (correr la cámara saca a Gustavo).
- Bug propio arreglado en el camino: un comentario en la línea de PLANOS se había comido Q3r-Q3g (verificado 36,06-38,9).
- Mezcla regenerada (MEDIR=1): -14,1 LUFS, pico -2,2 dBFS, voz-resto mediana +26,7, mínimo +10,9; sin voz máx -31,1.
- Snapshots: renders/snap/r3a-r3e (cortes 10,13 / 11,6 / 24,34 / 33,39 / 34,29 / 36,06 ±0,1). `check --json`: 0 errores.
- prev.mjs: su hoja.png recorta los cuadros (muestra la mitad izquierda); mirar los t-*.png sueltos.
- Si se rehace la portada: el fondo limpio usa otra cámara (VER=portada), no cambia.
