# corralon-presupuesto · notas del constructor (27-11)

Proyecto con la forma de taller-service (gen.mjs con CORTE, chips HTML, mezcla bus → ganancia → limitador) y el set de
ferreteria-encargo / corralon-portland. Todo sale de `node gen.mjs` (assets/tiempos3d.js, compositions/*.html, index.html,
assets/audio/mezcla.wav). La escena 3D entera está en `assets/tres.js` (escrita nueva sobre la base técnica de
ferreteria-encargo). `assets/personajes.js` = el de taller-service + `ELENCO.monica` (nueva).

## Comandos (desde reels/corralon-presupuesto)
```
TOMAS="a b c" bash partes/reintentar.sh   # tomas (partes/lineas.tsv)
bash partes/medir-tomas.sh                # recorta y mide "oyó:" (partes/rec/medidas.tsv)
bash partes/procesar.sh                   # assets/voice/ desde las tomas elegidas (+ palabras-g14.json)
node gen.mjs                              # todo; SINAUDIO=1 no rehace la mezcla; MEDIR=1 stems; LIMPIO=1 / VER=portada
python3 medir.py                          # voz contra resto por tramos de 0,5 s (después de MEDIR=1 node gen.mjs)
python3 medir-sfx.py assets/audio/mezcla.wav assets/audio/stem-voz.wav   # efectos sin voz (techo -31)
./snap.sh "t1,t2,…" nombre && ./hojas.sh renders/snap/nombre   # snapshots con el candado
flock /tmp/hyperframes.lock node prev.mjs "t1,t2" renders/prev/x       # solo la capa 3D (FULL=1 a 1080)
flock /tmp/hyperframes.lock node prev2.mjs "t@px,py,pz,mx,my,mz,fov …" renders/prev/x   # cámara por cuadro
flock /tmp/hyperframes.lock npx --yes hyperframes@0.8.206 render --workers 2 -o renders/corralon-presupuesto.mp4
bash paso10.sh                            # paso 10 (loudnorm en dos pasadas) → renders/corralon-presupuesto-final.mp4
```
Portada: ver la `nota` de portada.json (fondo limpio P1 a 2,2 s con VER=portada LIMPIO=1). portada.mjs pide un mp4 aunque
use el fondo limpio: se generó con un mp4 negro de 1 s puesto y borrado en renders/ (después del render real, regenerar
igual da lo mismo: el fondo es el PNG).

## Voces (partes/procesar.sh)
m1 01-monica-a (Laomedeia, atempo 1,14; P1 y Q1, MISMO archivo) · g2 02-gustavo-a (Alnilam, 1,05) · t3 03-tito-a (Enceladus,
1,1; P3 y Q4, MISMO archivo) · g4 04-gustavo-c · m5 05-monica-c (pausa interna 0,43 → 0,14 s, 1,08; P4 y Q5, MISMO archivo) ·
m6 06-monica-b (1,14) · g7 07-gustavo-b (1,05) · m8 08-monica-c (1,05) · narrador 09-narrador-b (Rasalgethi, toma nueva
"Un seguimiento más tarde.", 2,06 s) · g10 10-gustavo-a · m11 11-monica-c · g12 12-gustavo-c (pausa 0,5 → 0,3, 1,05) · g13
13-gustavo-a (pausa 0,38 → 0,32, 1,05) · g14 14-gustavo-b (1,12). Elegidas por STT y duración: NO se escucharon.
"oyó:" igual al guion salvo lo del STT: sin tildes ("pasas", "armó", "compro", "pase", "Comenta"). g13 con el corte del
silencio más justo el STT oía "es mi hija mía": con el corte 0,55-0,93 oye "Ya sé es mi camión" (conviene escucharla). m8 con
atempo 1,1 el STT perdía la "y" inicial: quedó en 1,05 y la oye. CORTE (segunda mitad de las líneas en dos tiempos) medido
con silencedetect: m1 1,55 · m5 0,87 · m6 2,13 · m8 1,72 · g12 0,68 · g13 0,88.
Guion: sin cambios de texto.

## Duración y planos (s)
**51,63 s** (el plan decía ~43,4: las 14 tomas suman 30 s de voz aun con atempo 1,05-1,14). Parte 1 0-23,89 · cartel
23,89-26,15 · parte 2 + cierre 26,15-51,63 = 25,5 s (49 %) · cierre C 47,91-51,63 (PRESUPUESTO desde 48,36, línea chica
desde 49,73).
P1 0 (CORRALONES + "Sábado, 10:00.", la lista cae del mostrador al piso) · P1g 3,01 (Gustavo: "Te lo armo para el lunes.",
la lista en primer plano) · P2a 4,63 (19:10, lámpara, calculadora, mate) · P2b 5,35 (21:30, la cinta cuelga hasta el piso) ·
P2d 6,07 (23:20, POV de Gustavo, push-in al display "1.260.000", rótulo "4 horas armándolo") · P2c 6,73 (celular: Enviado
23:22 → Visto ✓✓) · P3 7,68 (Jueves, Tito desde el lado de Gustavo) · P3g 9,78 (Gustavo por encima del hombro de Tito, con
el rollito de cinta) · P4 11,62 (Tres semanas después: desde el portón, el camión gris recula, el peón baja ladrillos,
Mónica cruza con el casco) · P4m 14,13 (Mónica: "El de la otra cuadra…") · P4p 17,09 (la pausa: los dos y el camión,
rótulos) · P5 18,04 (Gustavo seco) · P6 20,56 (Mónica agradecida) · P6i 22,36 (el tablero del camión gris: la hoja tachada,
entra con "Se lo pasé a él.") · cartel · Q1 26,15 · Q1g 29,16 ("Te lo armo ahora.", toca la tablet) · Q1t 30,14 (Nuevo
presupuesto: renglones de la lista de precios, total, Enviar) · Q2c 31,79 (el celular de Mónica, Aceptar / Tengo una duda) ·
Q3c 33,19 (Lunes · 2 días después: el aviso con el mensaje listo, Enviar → Enviado) · Q3m 34,69 (Mónica en su terreno:
"¡Ay, qué atentos!") · Q3a 36,43 (Aceptar → "Aceptado ✓ · Primera entrega: lunes 8:00") · Q4 37,58 (Tito, Gustavo le gira la
tablet) · Q4t 39,73 (panel Presupuestos abiertos, Ganados 3 → 4) · Q4b 40,88 ("Compró. Con un botón.", mismo plano y lugar
que "Yo no ando persiguiendo…") · Q5 42,68 (el camión navy MATERIALES GUSTAVO, el mismo encuadre de P4) · Q5g 45,22 ("Ya sé.
Es mi camión.", mismo plano y lugar que "Por lo menos…") · Q5b 47,06 (Tito guarda el rollito en el cajón) · C 47,91.

## Mundo
Galpón de corralon-portland/ferreteria-encargo (origen): mostrador con cajón del lado de Gustavo, pizarrón de precios,
pallet de portland y hierros adentro, patio por el portón. P2 es el mismo galpón de noche (portón bajado, lámpara de brazo,
fondo navy, luces cambiadas en `luces()`). La calle en x = 60 (fachada con el cartel, vereda, calle, la obra de Mónica:
cimientos, hiladas de ladrillo terracota, arena, andamio, cartel de obra en blanco, vecinos, árboles). El tablero del camión
gris en x = 120. Objetos nuevos: la lista de materiales (tira por camino con el rollo que rueda), la calculadora de rollo y
la cinta que crece y se enrula (cicloide), el rollito, el camión plataforma en 3D (de la foto de corralon-portland) con
pallets de ladrillos y bolsas, el peón que pasa ladrillos (ciclo de 0,62 s) y la pila que crece, la hoja tachada / con
"Aceptado ✓" (la de "Aceptado" está hecha pero sin plano), el casco blanco y la carpeta de Mónica.

## Mezcla
`MEDIR=1 node gen.mjs`: -14,1 LUFS, pico -3,4 dBFS, mediana voz-resto 25,9 LU, mínimo +12,3 LU en tramos con voz; huecos sin
voz máx -31,0 LUFS. SFX: papel que se desenrolla y el rollo que toca el piso, interruptor de la lámpara, tic del reloj,
teclas + impresora real de calculadora por chip, whoosh + ding del Visto, calle, codos, papel del rollito, marcha atrás +
diésel, un ladrillo por ciclo del peón, la música se corta en la pausa, tono grave antes de "Por lo menos…", glitch en la
hoja tachada, stinger + narrador, toques/dings/notificaciones de las pantallas, tics de los renglones, el camión navy, cajón
que se cierra de golpe, pops de burbujas y rótulos. Sin el sorbo de mate (no hay gesto visible).

## Pasadas
- Armado (prev.mjs/prev2.mjs, renders/prev/a-j): bug de `OB.add(...).position.set` (Object3D.add devuelve el padre: la obra
  entera quedaba en la puerta del portón tapando la cámara) → corregido, igual en la carpeta; la lista mostraba el título
  repetido en el piso (la textura se repetía cada 2 m) → 3 m por vuelta y v invertida; P1 con Mónica de espaldas tapando a
  Gustavo → cámara desde adelante a la izquierda y Mónica de 3/4; P2 Gustavo dormido sobre la calculadora → menos inclinado;
  P2d la mano y la cabeza tapaban el display → POV de Gustavo (él oculto) y la mano suelta a las 23:20; la lista de noche
  hacía cruzar el brazo izquierdo → al otro lado; P3 de costado se tapaban → plano/contraplano; P4 sin Mónica en cuadro →
  sale de detrás del camión y cámara alta; Mónica de espaldas en la calle (giro mal calculado) → mira a Gustavo; la hoja del
  tablero cortada → cámara más lejos y sin el cartel duplicado por el parabrisas; Q2c/Q3a con media pantalla vacía → mensaje
  previo y tarjeta 1,1×; C demasiado cerca → desde adentro del portón, Gustavo de medio cuerpo con su camión atrás.
- Pasada 1 (renders/snap/pasa1, cada 0,5 s): P4m/P5/P6/Q5g/C caras que llenaban el cuadro → planos más abiertos; P4m/P6 la
  cabeza de Gustavo tapaba a Mónica → cámara del otro lado; Q4b Tito tapaba a Gustavo → cámara más a la derecha; Q5b solo se
  veía el gorro de Tito → cámara desde la punta del mostrador; Q5b el mate en primer plano → mate y termo a la otra punta en
  la parte 2; Q3m ojos que se leían cerrados (feliz alto mirando el celular) → FELIZ con ojos abiertos; parpadeos de Mónica
  en medio de sus líneas → movidos; el casco del peón detrás de la cabeza de Gustavo en C → Gustavo corrido; burbuja de m1 →
  a la derecha; P2c arrancaba con el chat vacío → la tarjeta entra en el primer cuadro.
- Pasada 2 (renders/snap/pasa2, cada 0,5 s desde 0,25): ojos de Gustavo de noche que se leían cerrados → más abiertos;
  P1 personajes muy arriba → cámara corrida; P4m/P6 de nuevo (cámara a la derecha de Gustavo); Q5b más lejos y desde arriba.
- Pasada 3 (renders/snap/pasa3, cada 0,5 s desde 0): confirmadas las correcciones (P4m/P6 Mónica de frente sin tapar, Q4b
  Gustavo a la vista, P2d el display entero, C de medio cuerpo). Quedan los flojos de abajo; no se corrigió nada nuevo.
`check --json`: 0 errores (lint, runtime, layout, motion, contrast, craft, audio).

## Flojo / para los revisores
- 51,6 s (plan ~43,4). Si hay que recortar: Q5b (Tito y el cajón, 0,85 s), la cola de P6i, P3 (Tito tarda en entrar), o
  más atempo en m1/m6 (ya en 1,14).
- Ninguna voz se escuchó (elegidas por STT y duración). Revisar sobre todo g7 ("Por lo menos yo no fui pesado.": que sea
  plano) y g13.
- Q5b: el rollito de cinta casi no se lee (chico, la mano lo tapa); el cajón se ve poco por el mostrador.
- P4: el camión gris se ve de costado con la cabina fuera de cuadro; la obra apenas asoma por detrás de la carga.
- P1/Q1: Gustavo chico en el fondo a la izquierda; la lista se lee en P1g y en la portada, en P1 es una tira de renglones.
- P5/Q5g: detrás de Gustavo, la fachada navy lisa y la esquina de un pallet de ladrillos (el cartel MATERIALES GUSTAVO no
  entra).
- P4/Q5: en los últimos 0,3 s del cruce Mónica queda medio cortada por el borde izquierdo (justo antes del corte a P4m/Q5g).
- P1/Q1: la burbuja de "¿me pasás presupuesto? / Es toda la casa." roza el pelo de Mónica arriba.
- Los parpadeos programados de Gustavo pueden caer en algún cuadro de los snapshots (C a 49,45 s).
- No se miró a 30 fps alrededor de los cortes ni se renderizó el mp4.

## Ronda de ajuste (pedido del coordinador, antes de la revisión) · ≤ 47 s
**46,8 s.** Parte 1 0-21,37 · cartel 21,37-23,4 · parte 2 + cierre 23,4-46,8 = 23,4 s (50 %) · cierre C 43,37-46,8
(tarjeta PRESUPUESTO 43,73-46,8 = 3,07 s; línea chica desde ~44,9). Diálogo sin cambios de texto.
Planos (s): P1g 2,86 · P2 4,34 (montaje 2,3 s) · P2c 5,86 · P3 6,64 · P4 10,18 · P4m 12,54 · P4p 15,41 · P5 16,11 · P6 18,46 ·
P6i 20,22 · Q1 23,4 · Q1g 26,27 · Q1t 27,23 · Q2c 28,68 · Q3c 29,83 · Q3m 31,2 · Q3a 32,77 · Q4 33,69 · Q4t 35,72 · Q4b 36,7 ·
Q5 38,38 · Q5g 40,81 · Q5i 42,52 · C 43,37.
- Tiempos: silencios entre líneas y cortes más justos (el corte a Gustavo entra sobre la risita de "Es toda la casa"),
  montaje del domingo 2,3 s, pausa antes de "Por lo menos…" 0,94 s (antes 1,23), cola de P6i 1,15 s, cartel 2,03 s,
  insertos 0,1-0,2 s más cortos. atempo moderado: g2 1,08, t3 1,13, g4 1,05, m6 1,17, m11 1,05, g12/g13 1,07, g14 1,18,
  narrador 1,05 (todas con "oyó:" igual que antes). CORTE nuevo: m6 2,08 · g12 0,67 · g13 0,86.
- **Q5b fuera** (Tito guardando la cinta en el cajón: era el plano más flojo y no entraba con Q5i): el código queda sin
  plano. **Q5i nuevo** (0,85 s): el tablero del camión navy (tablero navy) con la hoja "MATERIALES GUSTAVO · PRESUPUESTO"
  y el sello verde "Aceptado ✓ · Primera entrega: lunes 8:00", callback de la hoja tachada de P6i.
- P4/Q5: cámara alta desde la vereda (encima de Gustavo): el camión con la cabina, el peón y la carga, y la obra
  (hiladas, arena, andamio) detrás; el camión corrido para que entre; Mónica aparece por delante de la trompa y cruza por
  el medio del cuadro a paso parejo en dos tramos (en el corte está entera en cuadro; termina de llegar en P4m/Q5g, ya
  hablando). La pila de ladrillos en la vereda de la obra, detrás de la culata.
- P1/Q1: cámara más cerca (Gustavo más grande) y la burbuja de Mónica abajo, sobre la lista (no roza ninguna cara).
- P5/Q5g: adentro del portón, detrás de Gustavo, un cartel MATERIALES GUSTAVO y una pila de portland; cámara un poco
  desde abajo.
- Parpadeos: fuera los de P1, P6, Q1, Q3m y C; quedan solo en planos de paso (arranque del cruce, insertos, P2a, P3, P4m, Q4).
- Rótulos más grandes (56-66 px); chips que ya no pisan el plano siguiente ("Lunes · 2 días después." salía sobre Q3m;
  "Tres semanas después." corta con el contraplano); P2c y Q2c con la tarjeta desde el primer cuadro; el iris de la parte 2
  abre desde la lista y el piso crema (no desde el navy); el sello "Aceptado ✓" de Q5i ya no pisa los renglones.
- Pasadas: renders/snap/r1a (cada 0,5 s) y renders/snap/r1c (cuadro anterior, el del corte y el siguiente a 30 fps en los
  28 cortes); prev n para el cruce y Q5i después del último arreglo. `check --json`: 0 errores.
- Mezcla: HUECO_K 0,58; primer renglón de Q1t más bajo (pisaba la cola de "Te lo armo ahora."). -14,1 LUFS, pico -3,4
  dBFS, mínimo voz-resto +6,5 LU (27,5 s, cola de g10), huecos sin voz máx -32,0 LUFS.
- Render (con el candado, `--workers 2`, SwiftShader): **46 min 29 s** para 46,8 s (1.404 cuadros); paso10.sh: 1 min 7 s.
  renders/corralon-presupuesto-final.mp4: 46,8 s, -14,0 LUFS integrado, pico -3,0 dBFS (true peak -3,2), ~4,5 Mbps.
  Hoja del final: renders/hoja.png (coincide con los snapshots). La portada no cambió (el fondo limpio usa la cámara de
  VER=portada, que no se tocó).

## Corrección ronda 1 (revisiones de arte, guion y sonido) · 47,03 s
Duración: **47,03 s** (antes 46,8: m11 sin atempo +0,05 s y 0,3 s de aire después de "corralón" en vez de 0,1).
Planos nuevos/cambiados (s): Q5g 40,86 (Gustavo de frente, "Ya sé.") → **Q5h** 41,77 (por encima del hombro de Gustavo: su
camión navy con MATERIALES GUSTAVO enfrente y Mónica, "Es mi camión.") · Q5i 42,57 · C 43,42.
- Arte ALTA 1 (tarjeta sobre la boca): CC más abajo y más cerca, mirando a y 1,22: la cara queda en y ~200-800 y la boca
  arriba de la tarjeta (top 1010).
- Arte ALTA 2 (Tito deforme): CT a la altura de sus ojos y de 3/4 (cámara 0,25/1,5/-1,3; antes muy picada); Tito menos
  inclinado (0,24 → 0,14), sin parpadeos. La cámara NO puede ir detrás de z -1,3 (la pared del fondo está en -1,6: en -1,6
  quedaba adentro de la chapa y el primer 0,3 s del plano salía navy liso). En Q4 la tablet se corre a x -0,1 (tapaba la cara).
- Arte ALTA 3 / guion 3 (rótulo "con otro"): CP4p más alta: el camión gris descargando entero detrás de los dos y la guía
  termina en la caja del camión.
- Arte 4/5 (P6i): cámara desde el asiento (fov 50) con el marco del parabrisas, el espejo retrovisor, el volante abajo a la
  izquierda y dos relojes; la hoja más grande (0,54 m) y dentro del cuadro; la burbuja de m8 queda arriba en el mismo lugar
  que en P6 (no salta).
- Arte 6 (cinta en el mentón): el rollito más bajo y sin la punta suelta en P3; cuello de la camisa de Gustavo más alto (0,09).
- Arte 7 (P2b vacío): cámara baja de frente: la cinta colgando hasta el piso y Gustavo con la lámpara.
- Arte 8 (P4): cámara más baja/cerca (Mónica grande, el peón entero); bolsas del camión giradas (PORTLAND derecho); sin el
  parpadeo del arranque del cruce; MID más lejos (en el corte Mónica entera).
- Arte 9 (globo del celular): "Hola, Mónica. Te paso / el presupuesto / de la casa." en 3 renglones.
- Arte 10: Q2c y Q3a con fondo de obra (cielo, muro de ladrillo, tierra, andamio) en vez del mostrador.
- Arte 11: tilde de "Aceptado" medida (aire de ~0,3 em) en el panel, la tarjeta del chat y el sello de la hoja (sello con
  margen interno parejo).
- Arte 12: Q4 con la tablet entera en cuadro (a la izquierda de Tito).
- Arte 13 / Q1g: cámara nueva desde la izquierda: la tablet "Nuevo presupuesto" en cuadro y el dedo de Gustavo hacia ella.
- Arte 14 (Mónica Q3m): AMABLE en vez de FELIZ al hablar (labio pegado), plano más abierto, celular 1,35x delante de las
  manos. El casco en la mano no se agregó.
- Arte 15: la textura de la lista con la misma escala en los dos ejes (ancho 0,34 m, lienzo 512 x 4512): misma letra arriba
  y colgando.
- Arte 16 / portada: fondo limpio nuevo a 2,8 s (Gustavo entero con los ojos abiertos, Mónica de 3/4); chica "Sábado, 10:00.".
- Guion 1 (nombre del camión): el nombre de la baranda más corto (2,1 m) y CQ5 centrado en él; en Q5 Mónica sale por delante
  de la cabina 0,9 s después del corte (el nombre se lee limpio ~1 s).
- Guion 2: "Es mi camión." con el camión en cuadro (Q5h).
- Guion 5: "Primera entrega: mañana 8:00" (chat, tarjeta y hoja); la burbuja propia "Aceptado" en verde claro.
- Guion 6: la hoja tachada dice "igual 1.260.000" (ganó por escribir, no por precio).
- Bajas: lápiz de carpintero más largo y amarillo; elástico de la carpeta crema (el "tic verde"); el celular del Q2 entra
  sin fundido (sin fantasma de 2 cuadros). Sin arreglar: letrero MATERIALES GUSTAVO tapado por la cabeza en P5/Q5g (bajo),
  tiza bajo el globo en P3g (bajo), Q5b (sigue afuera), palabra PRESUPUESTO (se mantiene).
- Sonido 1: la música de la parte 2 sigue con una segunda vuelta con fundido cruzado de 0,35 s (antes moría a 35,08 s).
  Sonido 2: la calle hasta el cartel. 3: m11 sin atempo (STT: "Ay qué atentos"). 4: papel con desde 0,38 (y 0,45 s en los
  insertos). 5: teclas con desde 0,1. 6: 0,3 s de cola. 8: un pop por palabra del cartel.
- Mezcla (MEDIR=1): -14,1 LUFS, pico -3,4 dBFS, mediana voz-resto +24,3 LU, mínimo +6,7 LU (ventanas pareadas), huecos sin voz
  máx -32,0 LUFS; silencedetect (-50 dB, 0,12 s): ningún silencio.
- Pasadas: renders/prev/c1-c9 (capa 3D) y renders/snap/r2a (cada 0,5 s con la capa HTML). `check --json`: 0 errores.
- Render (candado, `--workers 2`, SwiftShader): **22 min 32 s** para 47,03 s (capture 22 min 23 s); paso10.sh: 42 s.
  renders/corralon-presupuesto-final.mp4: 47,08 s, -14,0 LUFS integrado, pico -3,2 dBFS (loudnorm TP -3,10). Hoja del final
  renders/hoja.png coincide con los snapshots. Portada regenerada (fondo limpio nuevo, chica "Sábado, 10:00.").

## Corrección ronda 2 · 44,97 s (mp4 final 45,01 s)
Duración 47,03 → **44,97 s**. Parte 1 0-20,39 · cartel 20,39-22,39 · parte 2 + cierre 22,39-44,97 = 22,58 s (50,2 %) ·
C 41,5 (tarjeta PRESUPUESTO 41,92-44,97 = 3,05 s).
- Recortes: montaje del domingo (19:10/21:30/23:20 cada 0,46 s, P2c 0,7 s), pausa P4p 0,7 → 0,5 (rótulo "Seguimientos: 0" a
  +0,22), cola de P6i (P1 = fin m8 + 0,2), P5/P6 más justos, Q1t, Q3c, Q3a → Q4, panel Q4t, Q5i 0,85 → 0,75, aire final 0,14,
  m5/m5b 0,05 antes; atempo m1 1,14 → 1,18 (CORTE 1,5), t3 1,13 → 1,17, narrador 1,05 → 1,1 (MAS 0,74). STT: m1 "Gustavo me
  pasas presupuesto es toda la casa", t3 "Gustavo la de la casa te compro", narrador "un seguimiento más tarde".
- Arte 1: la tablet del mostrador en Q1g muestra la ficha vacía; se llena en el primer plano (Q1t).
- Arte 2: Q1g más atrás (fov 56): Gustavo entero y la tablet en cuadro; la burbuja arriba de la cabeza (600, 280).
- Arte 3: Q5h con Mónica fuera de cuadro y la burbuja abajo a la derecha con la cola a la cabeza de Gustavo.
- Arte 4: P2b con la cinta en el centro llenando abajo; la lámpara corrida (-1,78; -0,3), fuera de la cara.
- Arte 5: Tito oculto en los contraplanos de Gustavo (P3g, Q4b): ya no hay puños sueltos.
- Arte 6: la guía de "con otro" termina en los ladrillos de la caja del camión gris, lejos de la cabeza.
- Arte 7: P6i (y Q5i) más atrás: volante abajo a la izquierda, tablero gris, espejo y marco.
- Bajas: Tito con el gorro más arriba (no apoya en los ojos) y cuello de ropa más alto; giro de la tablet al final de la
  línea de Tito (sin dorso negro antes del corte); Gustavo en P1 con los ojos abiertos y una ceja arriba (no "dormido");
  casco del peón sin la cresta; total de la tablet que sigue a los renglones; hoja "Aceptado" del camión: "Primera entrega:
  martes 8:00"; pop en el rótulo "Con tu lista de precios"; portada con Mónica entera (cámara -0,52/1,5/3,2).
  Sin cambio: letreros tapados en P5/Q5g/cierre (aceptado), tachado del total ("igual 1.260.000"), palabra PRESUPUESTO.
- Mezcla (MEDIR=1): -14,1 LUFS, pico -3,4 dBFS, mediana voz-resto +24,4 LU, mínimo +12,5 LU (pareadas), sin voz máx -31,5
  LUFS, silencedetect (-50 dB, 0,1 s): ninguno. Final: -14,0 LUFS, pico -3,0 dBFS (loudnorm TP -3,19).
- Pasadas: renders/prev/d1-d3 y por2; renders/snap/r3a (cada 0,5 s) y renders/snap/r3c (5 cuadros a 30 fps en 15 cortes
  tocados). `check --json`: 0 errores.
- Render: **22 min 51 s** (capture 22 min 46 s), paso10.sh 58 s.

## Retoque final ronda 3 · 44,97 s (mp4 45,01 s) · sin cambios de tiempos ni de mezcla
- Arte MEDIA 1 (Q4b, el chaleco cortando la manga): eran los aros de las sisas del chaleco (torus 0,075 en el hombro) que
  asomaban por la manga; en los contraplanos de Gustavo en el mostrador (P3g, Q4b) se ocultan las sisas y el acolchado.
- Lápiz "clavado en la sien" en P3g/Q4b: oculto en esos dos planos.
- Peón cortado en P4p: cámara corrida a XC-0,25 (entero; la guía sigue en la caja, lejos de Gustavo).
- Manos en el borde en el cierre: CC un poco más atrás (z -1,85 → -1,76, mira a y 1,2): manos dentro, boca arriba de la tarjeta.
- Cinta y lista por DELANTE de la franja verde del mostrador: la curva del borde ahora es de 0,12 m (cuelgan a z ≥ +0,46).
- Sin arreglar: el salto de la burbuja "Ya sé." en el corte Q5g → Q5h (es cambio de plano; la posición abajo la pidió r2) y el
  "personaje doblado" del iris de 22,0 s (no se reproduce en los cuadros: en el iris se ve la lista y el brazo de Mónica
  recortados por el círculo).
- guion.txt alineado con el reel real (tiempos, "mañana 8:00" en el chat y "martes 8:00" en la hoja, sin el plano del cajón,
  Q5h, la tablet vacía en Q1g).
- Pasadas: renders/prev/e0-e6, renders/snap/r4a (cada 0,5 s) y r4c (5 cuadros a 30 fps en 8 cortes); mp4 final cada 0,5 s y
  cuadro a cuadro en Q4b y el cierre (renders/qa-fin4). `check --json`: 0 errores.
- Render: **21 min 23 s**; paso10.sh. Final: 45,01 s, -14,0 LUFS, pico -3,0 dBFS (TP -3,19), sin silencios (-50 dB, 0,1 s).
  La mezcla (assets/audio/mezcla.wav) no se tocó.
