# contable-honorarios · notas del constructor (07-12)

Forma de contable-quien-presento: todo sale de `node gen.mjs` (assets/tiempos3d.js, compositions/*.html, index.html,
assets/audio/mezcla.wav). La escena 3D entera está en `assets/tres.js` (escrita para este reel: el estudio de quien-presento
con Marcelo en la silla de las visitas, Lucas contra la pared x0, la lámpara de banquero con cadenita de contable-papeles,
la panadería de contable-consultas en x = 40). `assets/personajes.js` = el de quien-presento, sin cambios.

## Comandos (desde reels/contable-honorarios)
```
TOMAS="a b c" bash partes/reintentar.sh   # tomas Gemini (partes/lineas.tsv); LINEAS=partes/lineas-r1.tsv TOMAS="d e f" para 04/08/11
bash partes/medir-tomas.sh                # recorta a partes/rec/ y mide duración + "oyó:" (partes/rec/medidas.tsv)
bash partes/procesar.sh                   # assets/voice/ desde las tomas elegidas (filtro de altavoz en m5, atempo, comprimir.py)
node gen.mjs                              # todo; SINAUDIO=1 no rehace la mezcla; MEDIR=1 stems; LIMPIO=1 / VER=portada; CON_M2=1 con "¡Qué crack!"
python3 medir.py                          # voz contra resto por tramos de 0,5 s (después de MEDIR=1 node gen.mjs)
python3 medir-sfx.py assets/audio/mezcla.wav assets/audio/stem-voz.wav   # tramos sin voz (techo -31)
./pv.sh "t1,t2" nombre                    # solo la capa 3D, con el candado (acepta "t|cam;t|cam")
./snap.sh "t1,t2,…" nombre && ./hojas.sh renders/snap/nombre
flock /tmp/hyperframes.lock npx --yes hyperframes@0.8.206 render --workers 2 -o renders/contable-honorarios.mp4
bash paso10.sh                            # → renders/contable-honorarios-final.mp4
```

## Voces (partes/procesar.sh) · elegidas por STT y duración, no escuchadas
Marcelo **Enceladus** · Adriana **Autonoe** · Lucas **Sadaltager** · cartel **Rasalgethi** = `pilates-cuota/assets/voice/narrador.wav` (reusada).
m1 01-c · a1 02-a (atempo 1,08) · m2 03-b (NO se usa) · m3 04-e (r1; las a-c el STT oía "te dio/tedio") · a2 05-c · m4 06-b ·
l1 07-b · a3 08-e (atempo 1,06: con 1,14 el STT oía "le dice") · m5 09-b (atempo 1,05 + altavoz) · m6 10-b · a4 11-a (atempo 1,05) · a5 12-b · m7 13-b · a6 14-c.
**"deseé" (08 y 11):** el STT oye "deseo" en las 12 tomas. Elegí por la vocal después de la "s" (análisis de bandas
1600-2700 / 350-1100 Hz, script en el reporte): en 08-e, 08-f y 11-a la vocal se sostiene ~150 ms en valores de "e"; en las
otras (y en una toma de control que dice "deseo") cae a -40 dB enseguida. **Hay que escucharlas.**

## Recortes por largo (plan, "Estructura")
- Sin "¡Qué crack!" (m2): Marcelo levanta el bizcocho en silencio al final del IVA (CON_M2=1 la vuelve a poner, +0,95 s).
- El rótulo "Los suyos: ni idea" queda en P2w (no encima de P3, chocaba con el chip y el rótulo de noviembre).
- El chat de P3 escribe y borra dos veces (2,0 s).

## Tiempos de la entrega original (VIEJOS; los vigentes están en "Ronda 1 de revisión") (48,30 s; parte 2 + cierre 23,92 s = 50 %; desde P3c todo +0,15 s respecto de la lista, por a3 con atempo 1,06)
P1 0 · P1c 1,93 (a1 2,01) · P1d 4,75 (m3 4,85) · P2 6,29 (se congela, gira la cabeza 6,74; el monitor gira 6,84; la cámara
entra 6,99-7,59; a2 6,97; rojos 8,45) · P2m 9,31 (m4 9,39) · P2w 11,73 · P3 12,35 · P3i 12,95 (envía 14,93) · P3w 15,35 (l1
15,55) · P3a 16,42 (a3 16,5) · P3c 18,67 (m5 18,89) · P3e 20,06 · cartel 21,93-24,23 · Q1 24,23 · Q1i 24,98 (Pagar 26,03,
Pagado 26,25, Recibo 26,65) · Q1m 27,23 (m6) · Q2 28,45 · Q3 31,45 (Héctor paga 33,5) · Q3b 34,2 (l1b 34,65, a4 35,62) · Q4
38,62 (m3b 38,77) · Q4c 40,25 · Q4m 42,08 · C 44,63 (a6 44,75; tarjeta desde 45,13; línea chica 46,63).

## Pasadas propias
- r0 (prev 3D): cámaras dentro de las cabezas (los personajes son cabezones) → todo 1,5-2× más lejos; la pared +x estaba
  donde tenía que ir la cámara de los generales → sala más ancha (x1 4,4); la lámpara en el medio de los dos → a la derecha
  de Adriana, atrás del monitor; el escritorio sin panel de frente (las piernas de Marcelo); Marcelo 12 cm más cerca;
  Lucas escondido detrás de Adriana en P3w → LEAN más a -z; cierre con la cámara dentro de la cabeza de Marcelo → desde el
  costado y Adriana gira la silla hacia cámara; Marcelo de la panadería miraba para el otro lado del celular; luz de cara
  de noche (luzCara) y key más fuerte.
- p1 (cada 0,5 s desde 0,1): la guía del rótulo "60 empresas" cruzaba la cara de Adriana → sin guía; la cabeza giraba al
  monitor antes de que se leyera el congelamiento → la vuelta arranca 0,45 s después y la cámara entra 0,25 s más tarde;
  el chip de 21:40 encimado con el rótulo de noviembre → rótulo más abajo; el rótulo tapaba la cabecera del chat en P3i →
  solo en P3; "¿?" del extracto encimado con el concepto → fuera; el recordatorio se hacía semitransparente al irse →
  se mete opaco en la fila de Héctor; "Tarjeta, débito o transferencia" chico → 48 px; el celular de Marcelo fuera de
  cuadro → a la izquierda del bollo; SFX de la cadenita sin cadenita en cuadro → fuera.
- p2 (desde 0,35): Lucas cortado en el borde en P3 → corrido (queda fuera de cuadro); retoques mirados en una tira.

## Flojo / para los revisores
- P1/Q4: Marcelo de perfil casi de espaldas (se le ve el ojo, la nariz y la sonrisa de costado); es el precio de tener a los
  dos en un vertical. P1c/Q4c: su cabeza ocupa el borde izquierdo (plano por encima del hombro).
- P3w y Q3b: Lucas asoma detrás de Adriana con media cara.
- Q3b: la cadenita de la lámpara no se ve (la lámpara queda detrás del monitor en ese encuadre); la luz se apaga igual, sin SFX.
- Sin el saco de Adriana en Q3b (el plan lo permitía omitir).
- El Marcelo de la panadería mira hacia abajo a la izquierda (al celular y al bollo, que están juntos).

## Ronda 1 de revisión (07-12, otro constructor)
Todo sigue saliendo de `node gen.mjs` + `assets/tres.js`. Vista rápida con ajustes: `X='{"__ldz":-0.6}' flock /tmp/hyperframes.lock node prev.mjs "t|cam;t|cam" renders/prev/x`
(prev.mjs ahora acepta X = JSON de globales `__x` de tres.js; FULL=1 no achica).

**Tiempos de la ronda 1 (VIEJOS; los vigentes están en "Ronda 2") (47,40 s; parte 1 0-21,39 · cartel 21,39-23,69 · parte 2 + cierre 23,71 s = 50,0 %):**
P1 0 (m1 0,10) · P1c 1,88 (a1 1,96) · P1d 4,70 (m3 4,80) · P2 6,24 (Adriana congelada; a2 6,80; CORTE al monitor 7,09; rojos 8,28;
rótulo 8,36) · P2m 8,99 (m4 9,07) · P2w 11,04-12,24 (rótulo "Los suyos: ni idea" 1,2 s) · P3 12,24 · P3i 12,79 (envía 14,77) · P3w 15,02
(l1 15,17) · P3a 16,04 (a3 16,12) · vibra 18,38 · P3c 18,44 (m5 18,70) · P3e 19,87 · cartel 21,39-23,69 · Q1 23,69 · Q1i 24,44 (Pagar
25,69, Pagado 25,91, Recibo 26,31) · Q1m 26,89 (m6 27,01) · Q2 28,19 · Q3 31,19 (Héctor paga 33,24) · Q3b 33,94 (l1b 34,39) · **Q3a 35,26**
(a4 35,36; cadenita 36,61) · Q4 38,17 (m3b 38,32) · Q4c 39,80 · Q4m 41,63 · a6 44,00 (J-cut) · C 44,20 (tarjeta 44,40; línea chica 45,90).

**Arte:**
- Cortes limpios: las poses de Adriana ("Le deseé…") y de Lucas (levanta la vista) cambian en T.p3a, el mismo cuadro del corte; en Q3b
  Lucas interpola. s00 (título + chip) dura hasta T.p1c y corta seco (sin fundido que cruce el corte).
- De noche Adriana gira la silla a cámara (GN 0,85), menos cabeza gacha y ojos más abiertos; CAM_N/NW/NA/NE nuevas. Lucas parado espera
  FUERA de cuadro en P3 (x -1,25, z 1,25) y en P3w/Q3b se ve entero (cámara más lejos, x 3,3). El monitor de Adriana vuelve a ry0 de
  noche y el día 9 a la tarde (asomaba cortado con texto a medias).
- P2: ya no viaja la cámara al monitor (pasaba pegada a las cabezas): Adriana congelada (CAM_P2 más de frente, gira menos la cabeza) y
  CORTE al inserto con push-in (P2_CORTE 0,85).
- P2w: 1,2 s; el rótulo va arriba de Adriana con la cola a ella. P1c/Q4c: CAM_A más al costado (Adriana entera, Marcelo apenas en el borde).
- P3c: celular al 78 % del alto, el audio es una burbuja recibida en el chat (0:03, "en línea", sin "grabando audio…"; el chat se corre y
  quedan los mensajes de hoy), y lo que dice va en un globo (GL.m5) debajo. AUD (la tarjeta "Marcelo · audio") queda solo en P3e.
- Panel: fila del recordatorio más baja (entra entera), nombres hasta 600 px y píldora 46 px (no chocan), Héctor "07/12" y "Faltan 18" al
  pagar; el recordatorio a Héctor tiene un VELO navy detrás (72 %); Q3 arranca sin el salto de 6 %; Q2 entra desde 1,3 (no 1,5).
- Q3a (nuevo): corte a Adriana de 3/4 a cámara cuando dice "Sí." (CAM_QA, fov 26).
- Lucas y su escritorio corridos 0,6 m a -z (LDZ): en los generales asoma sobre el monitor, ya no pegado a la cabeza de Marcelo.
- Almanaque: sin días de la semana ni números (solo mes y grilla), en z 1,25 (entero en los generales, fuera de los planos de noche/Q3b).
- Panadería: CAM_PAN nueva (celular entero), frente del mostrador con azulejos y guarda verde, cartel más chico a la derecha del chip;
  Q1m en contrapicado (se le ve la cara) y SIN el cartel (quedaba detrás de la burbuja). Q1i: celular al 70 % más abajo, el rótulo arriba
  sin tapar la cabecera, barra "Mensaje" abajo.
- Cartel "Un cobro automático más tarde…": más grande y centrado (top 690). Chip de Q3b: "Día 9, 18:00.".
- Portada: fondo nuevo (ver "nota" de portada.json), sin Lucas, "separacion" 34.

**Sonido:**
- a4 = 11-adriana-b (comprimir 0,26 + atempo 1,05; 2,29 s) y m4 con atempo 1,06 (procesar.sh). NO se generaron tomas nuevas: en es-UY el
  revisor oía "le dice" en 11-b; hay que escucharla.
- J-cut del cierre (3,2 s). Vibración antes (18,38, techo -34) y m5 0,32 s después. interruptor.wav en la cadenita (36,61, techo -40).
- Q2+Q3 (sin voz): no se acortaron (rompía el 50 %); la música sube ahí solo +0,8 dB (`sube` en gen.mjs, SUBE=0,1): con más pasaba el
  techo de -31 (con SUBE 0,3 daba -30,0). Q1i +0,2 s y Q3a +0,2 s para sostener el 50 %.
- Dings +3 dB, pasos, teclas y whooshes de corte +6 dB.
- Medido: -14,0 LUFS, pico -4,5 dBFS, voz−resto mínimo +11,5 LU, máximo sin voz -31,1.

**Pendiente / flojo:** Lucas en P1d asoma justo arriba del monitor (cabeza apoyada en el borde); en Q3a el rótulo "Cobrados 58 de 60"
queda pegado al mentón de Adriana; la portada tiene a los dos enteros pero chicos (la escena ocupa todo el ancho).

## Ronda 2 de revisión (07-12)
**Tiempos vigentes (48,13 s; parte 1 0-21,74 · cartel 21,74-24,04 · parte 2 + cierre 24,09 s = 50,1 %; cierre 3,2 s):**
P1 0 (m1 0,10) · P1c 1,77 (a1 1,85) · P1d 4,59 (m3 4,69) · P2 6,13 (a2 6,69; corte al monitor 6,98; rojos 7,19-7,55; rótulo 7,29-8,63) ·
P2m 8,63 (m4 8,71) · P2w 10,63-11,83 · P3 11,83 · P3i 12,28 (borrador 1 completo 12,68-13,40; borrador 2 13,88-14,60; envía 15,22) · P3w 15,42
(l1 15,52) · P3a 16,39 (a3 16,47) · vibra 18,73 · P3c 18,79 (m5 19,05) · P3e 20,22 · cartel 21,74-24,04 · Q1 24,04 · Q1i 24,79 (toque 26,04,
Pagado 26,26, Recibo 26,66) · Q1m 27,24 (m6 27,36) · Q2 28,54 · Q3 31,54 (Héctor paga 33,74) · Q3b 34,51 (l1b 34,96) · Q3a 35,83 (a4 35,93) ·
Q4 38,74 (m3b 38,89) · Q4c 40,37 (a5 40,47) · **Q4i 41,09** · Q4m 42,24 (m7 42,34) · a6 44,61 · C 44,93 (tarjeta 45,13; línea chica 46,63).

**Arte:**
- El rótulo rojo de noviembre queda fijo arriba en P3 y en TODO el inserto del chat (11,93-15,42 = 3,5 s); el celular del inserto va más
  chico y abajo (61,5 % del alto) para no tapar la cabecera. El chip "Día 10, 21:40." dura 1,4 s (sigue sobre el inserto).
- "7 pagos de $ 4.500…": las filas se ponen rojas mientras Adriana pregunta (0,06 s cada una) y el rótulo dura 1,34 s.
- Chat: borradores más cortos ("…Perdón que te moleste, pero…", "…¿me mandás el comprobante de…"), tipeo lineal rápido, cada uno
  COMPLETO 0,72 s (T.esc t/f/b/e); la caja reserva 3 renglones desde el principio (los mensajes no saltan); "Mañana te llevo bizcochos"
  está bajo "Ayer" y "Hoy" aparece con lo que manda Adriana.
- Cuadro 0: CAM_P1 nuevo (los dos enteros debajo del título, el chip y la burbuja, que ahora tiene cola a Marcelo); P1d y Q4 usan CAM_P1D.
  Lucas NO aparece de día en la parte 1 (quedaba como cara suelta); se perdió su "levanta la vista" de P2w.
- P3w/Q3b: Lucas más lejos de Adriana (LEAN z -0,72), cámara fov 47, luz propia en su cara de noche (luzLucas).
- La pose de Adriana al vibrar el celular cambia en T.p3c (el corte), no 2 cuadros antes.
- Pelo de Marcelo: base más oscura + emisivo (mismo gris en estudio, primeros planos y panadería).
- Monitor de Adriana 6:5 (0,6 × 0,5; lienzo 1440×1200): el panel de Q2/Q3 va con ALTO_PAN 0,98 (≥ 50 px de margen a los costados; el
  marco lateral sigue fuera: mostrarlo dejaba la letra en ~30 px), corrido arriba, con los rótulos debajo. El extracto usa ALTO_EXT 1,04.
- Q4i (nuevo): inserto del panel con la fila "Panadería Marcelo · Pagado ✓ 01/12" resaltada sobre "Pagaste el día uno." (en el general no se leía).
- El recordatorio a Héctor se desvanece en el lugar con el velo (0,18 s) en vez de viajar por encima de las filas.
- Q3a más abierto (fov 32): burbuja con cola y el rótulo de 58 de 60 en el pecho. Q1m: cabeza entera, el bollo debajo del mentón.
- Panadería: cejas arriba y sonrisa, cartel más abajo (no alineado con el chip), dedo que toca "Pagar" (dedoTap) + anillo en el botón,
  "Tarjeta, débito / o transferencia" 58 px y "mensaje automático" 46 px.
- Cierre: tarjeta 30 px más abajo; línea chica a 50 px. Cartel verde: la mancha crema corrida de debajo de "más".
- Portada: modo PORT en tres.js (poses propias de 3/4 a cámara, sin lámpara ni almanaque ni Lucas); `titulo_bottom` nuevo en
  herramientas/portada.mjs + portada.html (opcional, por defecto 320px: no cambia las otras portadas).

**Sonido:**
- m3 sigue con 04-marcelo-e: la f da "ya bus Cuánto te debo" en es-UY (arranque raro), se dejó la e.
- a6 = 14-adriana-b (comprimir 0,06 + atempo 1,15 = 3,36 s; es-UY "Comenta honorarios y te mando cómo funciona para tu estudio");
  palabras-a6.json rehecho; cierre 3,2 s con J-cut de 0,32 s. m1 con atempo 1,06.
- Sin interruptor (la lámpara no se ve en Q3a). Stinger 0,2 s antes (P1 - 0,17). Teclas y borrados del chat con los tiempos nuevos.
- Medido: -14,0 LUFS, pico -4,3 dBFS, voz−resto mínimo +17,5 LU, máximo sin voz -31,0 o menos (SUBE 0,04).

**Flojo:** en el inserto del chat el celular ocupa ~48 % del ancho (el precio de dejar el rótulo y la cabecera a la vez); Q3b: la lámpara
sigue asomando cortada a la izquierda; el dedo de Q1i es un cilindro simple; en Q2/Q3 el tercio de abajo sigue siendo escritorio (con el rótulo).

## Render final (07-12, antes de la ronda 3)
`node gen.mjs` no cambió nada (reproducible), `check` 0 errores. Render: 18 min 44 s (WebGL por software, 2 workers; más 10 min de
espera del candado). `paso10.sh` → `renders/contable-honorarios-final.mp4`: 48,17 s, 1080x1920, 30 fps (1445 cuadros), -14,1 LUFS,
pico real -4,6 dBFS, sin clipping; voz−resto mínimo +17,5 LU. Hoja de cuadros (1 por segundo) mirada: sin cuadros negros, vacíos ni
textos cortados. Portada sin cambios (cumple). Falta la ronda 3 de revisores independientes.

## Ronda 3 de revisión (08-12)
**Tiempos vigentes (48,63 s; parte 1 0-21,74 · cartel 21,74-24,04 · parte 2 + cierre 24,59 s = 50,6 %; cierre 3,2 s):** sin cambios hasta
Q3a 35,83 (a4 35,93; cadenita 36,99) · Q4 39,02 (m3b 39,17) · Q4c 40,65 (a5 40,75) · Q4i 41,37 · Q4m 42,52 (m7 42,84; toma 43,52) ·
a6 45,11 · tarjeta 45,17 · C 45,43 · línea chica 47,13.

**Arte:**
- Q4m: la mano baja ENCIMA de la medialuna del borde del lado de Marcelo (`bizQ4` = bizcochos[0]; destino local (-0,14, 0,10, 0,07),
  `__bzy`), sin meterse entre las otras. La medialuna sale de su lugar exacto en la bandeja y sube con la mano (toma+0,1 → +0,6) y queda
  sostenida DELANTE de la palma (7,5 cm hacia la cámara de Q4m, `__bzd`, dirección fija: no salta entre cortes): se ve entera, mismo tipo
  y tamaño (med, 1,15) que las de la bandeja. Lo mismo en P1 (antes quedaba hundida en la mano como un pulgar). La portada (PORT) sin cambios.
  El posicionamiento va DESPUÉS de ponerCam en renderAt (bizPend).
- P3e: cejas de Adriana alto 0 / ang 0,2 (con 0,4 / 0,6 asomaban como dos motas marrones por el flequillo). Tarjeta "Marcelo · audio":
  la onda termina 36 px antes ("0:03" con aire).
- Cierre: la tarjeta "Comentá / HONORARIOS" entra en a6 + 0,06 (sobre "Comentá", todavía en el plano de Marcelo, 0,26 s antes del corte);
  el pulso de HONORARIOS sigue cayendo sobre la palabra. El corte al plano de cierre sigue en DUR - 3,2 (el J-cut de 0,32 s se mantiene:
  acortarlo llevaba el cierre a 3,4-3,5 s).

**Sonido:**
- "deseé": 18 tomas nuevas (08 g-r, 11 g-l; tono con "de-se-É, rima con llamé/café" y el texto con coma o puntos suspensivos). Para 11,
  **11-h** es la única de 24 en que el STT es-UY oye "desee" (también después de comprimir + atempo + de-esser): a4 = 11-h (2,77 s, +0,48).
  Para 08 ninguna: todas "deseo/dice/decía/desea"; también se probó recortar "le deseé buen fin de semana" de 11-h (oye "deseo" sin el
  "Sí. Y" delante). **a3 queda con 08-e** (sin cambio). Hay que escucharla.
- a4: `deesser=i=0.5:m=0.5:f=0.5:s=o` en procesar.sh (la "S" de "Sí.").
- Aire antes de "Claro.": m7 = q4m + 0,32 (0,44 s después de "Pagaste el día uno."; era 0,22). Aire después de a4: 0,32 (era 0,52;
  con la toma más larga la cadenita queda 2 s antes del corte y Q3a dura 3,19 s).
- Medido: -13,9 LUFS (mezcla), pico real -4,3 dBTP, voz−resto mínimo +17,5 LU, máximo sin voz -31,3. `check`: 0 errores (sigue el
  aviso "scalerics.com 1,47 s en pantalla", igual que antes).

### Ronda 3b (pasada final de arte sobre el render de 48,68 s)
- Motas en el lente derecho de Adriana (Q3a, cierre, P3e): eran las cejas Y las puntas de los tres trazos de pestañas que asomaban por
  el flequillo (que le llega a los lentes). De raíz: opciones nuevas en assets/personajes.js, `sinCejas` (esconde la barra de la ceja) y
  `sinPestanasTrazos` (esconde los tres trazos; el delineado y el arco del ojo cerrado quedan); Adriana las lleva las dos. Las otras
  personas no cambian (por defecto false). Las cejas de Adriana nunca se veían bajo el flequillo, así que no se pierde expresión.
- Q3a: la mano que va a la cadenita barría la taza → antes de ir SUBE 0,28 (cadena-0,62 → -0,42) y al volver baja al final
  (+0,62 → +0,82) (`__lev`); la taza sigue en su lugar (en x 0,3 chocaba con la otra mano).
- Q4m: la medialuna pasa adelante de la palma en 0,22 s (toma+0,08 → +0,3) en vez de 0,5 s: ya no cuelga debajo del puño.
- `check` 0 errores; snapshots en renders/snap/r3b y r3c (lentes ampliados: limpios). Tiempos y mezcla sin cambios (48,63 s).

## Render final (08-12, después de la ronda 3 y la pasada final de arte)
Render: 18 min aprox. (SwiftShader, 2 workers). Final 48,68 s, -14,1 LUFS, pico -4,6 dBFS. Revisados Q3a y cierre: lentes limpios, la mano pasa por encima de la taza.
Queda sin resolver: a3 "Le deseé buen fin de semana" (P3) se oye como "deseo/dice" en todas las tomas; la burbuja lo dice bien.
