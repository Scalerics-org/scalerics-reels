# taller-el-rayon · notas del constructor (22-12) · sin commit

Proyecto con la forma de taller-el-repuesto: todo sale de `node gen.mjs` (assets/tiempos3d.js, compositions/*.html,
index.html, assets/audio/mezcla.wav). La escena 3D se ARMA con `./mk.sh`, que concatena `partes/tmp/t-*.js` en
`assets/tres.js` (editar las partes y volver a correr `./mk.sh`; gen.mjs se edita directo):
- `t-cab.js` (imports) · `t-head.js` (infraestructura y taller de taller-el-repuesto: render, luces, `crearAuto`, taller
  "Mecánica Óscar", elevador (vacío, sin la cajita de control que tapaba los planos a dos), banco, estantería,
  tarjetas/globos/rótulos/guías).
- `t-mundo.js` (nuevo): el hatchback de Walter SBC 4127 en el portón, de trompa a la calle (rotación π; `AW()` pasa de local
  a mundo), con la costura y la manija de la puerta trasera, las luces de giro (4 esquinas + repetidores en espejos y
  guardabarros, `MINT`), **el rayón** (decal canvas: raya gris clara irregular con borde oscuro y brillo, en la puerta
  trasera izq., `RAYA1`), **la raya nueva** (`RAYA2A` sobre la carrocería + `RAYA2B` en la puerta del conductor, crece con
  `ponerRaya2(u)`, `puntaRaya(u)` da la punta de la llave), **la llave con control** (paleta navy, 3 botones crema, hoja,
  aro, llavero verde), los lentes de sol, mate y termo en el banco, el trapo, **la hoja de ingreso** en la tabla con broche
  (Matrícula SBC 4127 · Walter · service a mano; Rayones / Nafta / Objetos / Firma vacíos; el círculo del mate), **el
  interior del auto en x = 40** (`CAB`, a escala de los personajes: asiento, volante, tablero con la esfera de la nafta
  E-½-F y la zona de reserva, `AGUJA` en la reserva, `LUZ_RES` naranja, cuentakilómetros 128.450, la **guantera** con
  bisagra abajo y la cavidad con papeles y el cargador, parabrisas, techo, la puerta del conductor abierta sin vidrio),
  la oficina de Walter (x = 20) y el flash (`FLASH_L`).
- `t-pantallas.js` (nuevo): fotos dibujadas (`foto()`: frente, atrás, izq. con el rayón y la marca crema, der., tablero),
  la tablet en la mano (`tabletMano`, sin atril): la cámara con el obturador ("Foto · puerta tras. izq.", "Foto ·
  tablero", "Foto de salida"), la orden 1.671 (4 fotos, "Rayón · puerta trasera izq.", 128.450 km, Nafta: reserva,
  Adentro: cargador · paraguas, Lentes de sol: no · los tiene puestos, [Enviar a Walter] → "Enviado ✓"), la comparación
  Entrada lun 8:36 / Salida vie 18:10 + "Confirmado por Walter lun 8:41 ✓"; la tablet del atril: "Confirmado por Walter"
  (Q2t) y el panel "Recepciones de hoy" (Daniel pasa a ✓); el chat genérico "Mecánica Óscar" a Walter (sin logo ni verde
  de WhatsApp) con [Confirmo] / [Hay algo distinto] → "Confirmado ✓ 8:41".
- `t-escena.js` (cámaras, PLANOS, personajes Óscar Charon / Walter Umbriel / Maxi Puck de `assets/personajes.js` sin
  cambios, globos, rótulos, `DESTELLO` del flash) · `t-poses.js` · `t-render.js` (renderAt; `QUIEN` dice quién está en
  cada plano).

## Comandos (desde reels/taller-el-rayon)
```
TOMAS="a b" bash partes/reintentar.sh      # tomas Gemini (21 líneas × 2 = 42, ya hechas)
bash partes/medir-tomas.sh                 # recorta y mide "oyó:" UNA vez (partes/rec/medidas.tsv; ya hecho, no repetir)
bash partes/procesar.sh                    # assets/voice/ desde las tomas elegidas (no llama al STT)
./mk.sh                                    # arma assets/tres.js
node gen.mjs                               # todo; SINAUDIO=1 no rehace la mezcla; MEDIR=1 stems; LIMPIO=1 / VER=portada
python3 medir.py                           # voz contra resto por tramos de 0,5 s (después de MEDIR=1 node gen.mjs)
python3 medir-sfx.py assets/audio/mezcla.wav assets/audio/stem-voz.wav
./snap.sh "t1,t2,…" nombre && ./hojas.sh renders/snap/nombre
./pv.sh "t1,t2,…" nombre                   # solo la capa 3D (prev.mjs, con el candado)
flock /tmp/hyperframes.lock npx --yes hyperframes@0.8.206 check --json
bash paso10.sh                             # render + re-codificación (loudnorm en dos pasadas) → renders/taller-el-rayon-final.mp4
```
Portada: `LIMPIO=1 VER=portada SINAUDIO=1 node gen.mjs && ./snap.sh 0.9 portada` → `portada-src/fondo-limpio-0.9.png`,
después `SINAUDIO=1 node gen.mjs` (deja LIMPIO = false) y desde la raíz `node herramientas/portada.mjs taller-el-rayon`.

## Voces (elegidas por STT y duración, sin oído humano; "oyó:" en partes/rec/medidas.tsv, medido una sola vez)
w1 01-walter-b (la a no decía "no estaba"; pausa de "Óscar." recortada a 0,3) · o2 02-oscar-a ×1,05 (STT "razón" en las
dos tomas: dudoso) · w3 03-walter-b (P1 y P2, mismo audio) · w4 04-walter-b ×1,05 · o5 05-oscar-b · w6 06-walter-b ×1,05
· o7 07-oscar-a ×1,03 · w8 08-walter-b · m9 09-maxi-a (STT "tienes": dudoso; la b "tenis") · w10 10-walter-a ("Ah.", el STT
no oye nada en ninguna) · m11 11-maxi-a (la b "que se notaba") · narrador 12-narrador-b · o13 13-oscar-b ×1,05 (pausa
0,15) · o14 14-oscar-b (la a no dice "Foto") · m15 15-maxi-a · w16 16-walter-a · o17 17-oscar-b · w18 18-walter-b · m19
19-maxi-b · w20 20-walter-b (la a no dice "mejor") · o21 21-oscar-a ×1,08 (la b "razón").
**STT gastado: 92 s** (42 tomas medidas una vez; stt-uso.tsv). Nada medido dos veces ni variantes.

## Duración y partes: 56,33 s
Parte 1 0-24,79 · cartel 24,79-27,77 (2,98 s) · parte 2 27,77-53,33 · cierre 53,33-56,33 (3,0 s; RAYÓN en 53,70; línea
chica desde 54,83). **Parte 2 + cierre 28,56 s = 50,7 %** (56 % con el cartel).
Planos (s): P1 0 (TALLERES MECÁNICOS + "Viernes, 18:10." hasta 2,11; push-in al rayón desde 0,9) · P1o 2,11 · P1w 3,85
(Walter se para) · P1p 4,96 (Maxi se encoge) · P1h 5,56 (la hoja de ingreso, 0,85 s) · P2 6,41 (al volante) · P2t 8,43
(tablero; "Entró en reserva." en off, burbuja arriba) · P2q 9,70 · P2g 10,79 (guantera) · P2i 11,51 (inserto guantera) ·
P2r 12,41 · P3 12,96 ("Lo pago yo.", rótulo rojo 14,59) · P3p 16,13 (pausa, música cortada; Maxi) · P3v 16,58 (la cabeza de
Walter desde Maxi, m9 16,95) · P3a 19,48 ("Ah.") · P3k 20,17 · P3l 20,87 (la llave raya, 1,2 s) · P3m 22,07 · P3x 24,19 ·
cartel · Q1 27,77 · Q1f 30,07 (flash 31,41) · Q1m 32,00 (flash 32,99) · Q1t 33,62 (Enviar 35,37) · Q2 35,97 · Q2c 36,77
(Confirmo 37,72) · Q2t 38,72 · Q3 39,72 (Daniel ✓ 41,07) · Q4 42,02 · Q4t 44,12 · Q4w 45,90 (pausa 0,66 s antes de "…Qué
buena foto.") · Q4k 47,60 · Q4b 49,84 (pip 50,98, lentes 51,33) · Q4s 51,93 (el auto sale, rótulo "$ 0") · C 53,33.

## Qué cambió del plan
- Nada del guion se recortó (la solución queda en 50,7 %, justo arriba del 50; si hace falta más, lo primero del plan:
  Q3 a 1,8 s y la línea 13).
- "Entró en reserva." va en off sobre el inserto del tablero (sin contraplano de Óscar), con la burbuja arriba sin cola.
- "Walter… los tenés puestos." también en off: el plano es el punto de vista de Maxi a la cabeza de Walter (los lentes
  al centro); P3p es el primer plano de Maxi subiendo la vista.
- Al volante es un set de interior aparte (x = 40) a escala de los personajes (el auto de juguete es más chico que ellos);
  no se ve el exterior del auto en esos planos.
- Maxi al fondo en el cuadro 0 no entra (queda detrás del auto, x 2,55 z -0,45): aparece en la pausa (P1p) encogiéndose
  de hombros, en un plano propio (no se ve a Óscar mirarlo).
- El auto de Graciela no está en el elevador (tapaba todos los planos a dos desde la izquierda); el elevador queda vacío.
- Q2 es la oficina de Walter (escritorio), no la vereda. Q4k: Walter de 3/4 a cámara; la llave cerca de la pintura no se ve
  en ese plano (sí en Q4b, cuando la aleja).
- Chips: "Viernes, 18:10." · "Lunes, 8:30." · "Lunes, 8:41." · "Viernes, 18:10.".

## Mezcla
Como taller-el-repuesto (TECHO -38 antes del bus +6, CAMA 7,5, HUECO_K 0,3). MEDIR=1 + medir.py: mediana voz-resto 31,1 LU,
**mínimo 19,9 LU**; medir-sfx.py: **máximo sin voz -31,4 LUFS**; mezcla.wav -14,1 LUFS, pico -2,9 dBFS. La música se corta
seca en la pausa (T.p3p) y queda room tone de la calle bajo "Walter… los tenés puestos.".
SFX nuevos (CC0, Freesound, en fuentes.md): `fs-llave-raya.wav` (JarredGibb #219060, llaves contra metal) y
`fs-pip-pip.wav` (hz37 #396448, cierre centralizado). El resto, de los talleres anteriores (puerta, papel, tics, plástico,
pasos, flash bsb-foto, notificación + vibra, dings, motor, stinger, whoosh, pops).

## Pasadas propias
- Armado con pv.sh (renders/prev/*): personajes enormes para el auto de juguete → todas las cámaras se alejaron; el
  elevador con el auto de Graciela tapaba P1w/P3/Q1 (fuera); Walter de espaldas en el cuadro 0 (ahora del lado de adelante
  del rayón, de frente a cámara, el índice izquierdo hacia la raya); la raya tapada por la rueda (más corta y más arriba);
  el vidrio de la puerta abierta delante de la cara de Walter (sin vidrio); la guantera era una caja maciza (ahora cavidad
  abierta con papeles y cargador); Óscar tapaba el plano de P3k (fuera de ese plano); `orientar` faltaba (rompía en P3k).
- **Pasada 1** (renders/snap/p1, página completa cada 0,5 s desde 0,25): la cajita del elevador tapaba a Óscar en P3/Q1
  (sacada); la luz de reserva salía como un círculo salmón grande (más chica y emisiva); el inserto de la llave perdía la
  llave (la cámara ahora sigue la punta); el pulgar tapaba "lun 8:41" en la comparación (mano más abajo); Q4k Walter de
  espaldas y Maxi con la tablet sobre la cara (Walter de 3/4, la tablet más baja y al costado); TALLERES MECÁNICOS a 132 px.
- **Render** (paso10.sh): captura 54 min (+34 min esperando el candado: render de gym-pausa en paralelo), 89 min en total.
  renders/taller-el-rayon-final.mp4: 56,38 s, -14,05 LUFS, pico -2,83 dBTP. medir-sfx sobre el mp4: ver abajo.
- **Pasada 2** (renders/p2, cuadros del MP4 final cada 0,5 s desde 0,25): sin cuadros vacíos, sin texto fantasma, burbujas
  y rótulos ≥ 36 px, lentes en la cabeza de Walter en todos los planos de la parte 1 donde aparece. Quedan sin corregir
  (anotados abajo): Walter apenas cortado en el borde derecho de P1w (3,9-4,9 s); Q1f con la cabeza de Óscar ocupando la
  mitad del cuadro; Q4k sin la llave a la vista. No hubo pasadas de cuadro a cuadro alrededor de los cortes (lo hace el
  revisor de arte).
- Portada: `node herramientas/portada.mjs taller-el-rayon` → portada.png (fondo limpio 0,9 s: Walter agachado con los
  lentes en la cabeza, Óscar a la izquierda, el auto). Mirada: sin texto del video asomando; el rayón queda bajo el texto.

## Lo que queda dudoso (para los revisores)
- Voces sin oído humano: o2 y o21 ("rayón" oído "razón" en o2), m9 ("tenés"), w10 ("Ah.", el STT no oye nada).
- El agachado de Walter es "sentado sin banco" (rodillas a 90°, cadera baja): se lee como cuclillas de frente; de perfil
  menos.
- Q1f: plano por encima del hombro de Óscar; su cabeza ocupa la mitad izquierda; la tablet y el rayón a la derecha.
- Q1m: el flash de Maxi en el interior se ve poco (la tablet queda de canto).
- P3p y P3v sin Walter / sin Maxi en cuadro (planos subjetivos).
- Las luces de giro con el pip pip casi no se ven en Q4b (el repetidor del espejo queda fuera del encuadre).

## Corrección r1 (revision-arte-r1.md, revision-sonido-r1.md, revision-guion-r1.md)
**Duración 56,33 → 53,30 s** · parte 1 0-23,20 · cartel 23,20-26,18 · parte 2 26,18-50,32 · cierre 50,32-53,30 (2,98 s) ·
**parte 2 + cierre 27,12 s = 51 %**.
Recortes: sin el segundo "¿Y quién lo dice?" (P2q fuera: "Entró en reserva." y Walter va directo a la guantera); hoja de
ingreso 0,7 s; P3k 0,5 s; Óscar a cámara 0,45 s; Q1t 1,9 s (Enviar en +1,35); Q2c con "Confirmo." en +0,7; Q2t 0,8 s; Q3 1,8 s
(Daniel ✓ en +1,1); Q4s 1,25 s. Se sumó Q4g (la óptica que parpadea, 0,56 s) y Q4l (los lentes, 0,7 s).
- **A1 lentes tapados por las burbujas:** las burbujas de Walter van al costado de la cabeza (±300 px) y 70 px más arriba;
  cámaras del interior con más aire arriba (P2, P2g); cuadro 0 con Walter más abajo. Los lentes se ven en P1, P2, P2g/P2r.
- **A2 el rayón:** más largo (0,44 m) y más contrastado (borde oscuro, gris, brillo blanco), corrido atrás para que no lo tape
  la puerta delantera; Walter más agachado (cadera -0,34, torso 0,45) y pegado a la puerta, el índice hacia la punta del
  rayón; **inserto P1r (1,00-2,11 s)** desde "rayón": la mano de Walter (manga crema) con el índice SOBRE la raya, la raya
  llenando el ancho. El mismo inserto en Q4 (**Q4r**, 38,92-40,02 s).
- **A3 la llave:** la mano de inserto (manga de la campera) agarra la paleta (la llave pasa entre los dedos) y la cámara
  sigue mano + punta.
- **M1** cuclillas más hondas; Óscar fuera del cuadro 0 (no cortado). **M2** P3 más abierto (los dos enteros) y la guía del
  rótulo al rayón. **M3** comparación con el recorte de LA puerta (chapa, costura, manija, rueda, la raya ondulada y el óvalo
  crema encima), igual en Entrada y Salida; la cámara de la tablet también muestra la puerta. **M4** Q1f más abierto; el
  título de la cámara ("Foto · puerta tras. izq.") sin la matrícula encima. **M5** tablets a la altura del pecho (Óscar en Q1/Q4,
  Maxi en Q4k al costado); en Q4w Óscar queda fuera y solo se ve la tablet que le acerca. **M6/M11** la misma llave con
  control (×2,2) en P1, Q1, P3k, Q4k, Q4b; Q4k con cámara nueva (sin la columna, Walter de 3/4 y la puerta). **M7** la mano en
  la patilla acompaña la bajada de los lentes y Walter queda de frente (Q4l). **M8** Q4g: corte a la óptica de atrás que
  parpadea dos veces con el pip pip (naranja, sin tone mapping). **M9** guantera con la tapa y el borde en cuadro, el cargador
  con ficha y conector. **M10** portada: ver abajo.
- Bajos: B1 cámara de P1w sin cambio (Walter ya no se corta con la cámara nueva de P3; P1w queda igual: dudoso) · B2 la luz de
  reserva es un surtidor naranja junto a la E · B3 la hoja con el broche arriba del título · B4 "Ah." con la mano sobre los
  lentes · B5 rótulos de las fotos a 46 px de lienzo, "128.450" del tablero sin cortarse, chat "(marcado)" 40 y "8:36" 38, la
  mano de la tablet más a la izquierda (no tapa "Enviar") · B6 el celular más chico y más abajo: "Confirmo." no lo tapa · B7
  cierre con la boca de Óscar arriba de la tarjeta · B8 "Esperando… confirmación" sin hora · B9 sin cambio.
- **Sonido:** "Ah." +4 dB (el plástico de los lentes después); w1 (las dos), o14, w8 +2 dB, o17 +2, w16 +2,5; la cama llega
  llena (sin duck bajo "¿Y los lentes?") y corta seca en la pausa; la raya -33 y el pip -36 de techo; o21 ×1,1 arrancando en
  `T.c` (cola de 0,1 s; el cierre queda en 2,98 s). **medir.py mide lo que suena:** con MEDIR=1 los stems pasan por el mismo
  bus (+6 y compresor) y medir.py ya no suma los +6. Mezcla: -14,1 LUFS, pico -3,0, mínimo voz-resto **13,6 LU** (mediana
  24,7), máximo sin voz -31,2.
- **Guion:** panel con "5 fotos"; descripcion.txt "marcás sobre la foto los rayones y golpes…" y "gana el que se acuerda
  distinto". Voces sin regenerar (el revisor de sonido confirmó "rayón", "tenés" y "Ah." por análisis acústico).
- Snapshots: renders/snap/r1 (cada 0,5 s), renders/prev/r1…r7 (lo corregido).
- **M10 portada:** fondo limpio nuevo (`VER=cam:-1,75,1,3,-0,1,0,2,0,5,-1,75,46` en 0,9 s → portada-src/fondo-limpio-0.9.png):
  Walter agachado de cerca con los lentes en la cabeza y el rayón a la derecha, en la mitad de arriba (por encima del
  texto); Óscar fuera del cuadro (no cortado). portada.png rehecha y mirada; el rayón se ve, pero chico.
- Render r1: paso10.sh, 50 min (la captura; esperó el candado detrás de gym-pausa). Final 53,31 s, -14,1 LUFS, pico -3,0,
  máximo sin voz -31,2 (sobre el mp4). Cuadros del final en renders/p3 (cada 0,5 s) mirados: los lentes a la vista en P1/P2,
  el inserto del dedo en el rayón (1,0-2,1 y 38,9-40,0), la comparación con la puerta, la óptica que parpadea (Q4g).
- check: 0 errores.
- Dudoso tras r1: P1w (3,8-4,9) sin cambio de cámara; en P2g la burbuja queda cerca del borde de arriba de la cabeza (los
  lentes se ven, pero justo); el rayón en la portada es chico; Q1f sigue por encima del hombro de Óscar (más abierto).

## Corrección r2 (revision-arte-r2.md, revision-sonido-guion-r2.md)
Duración sin cambio: 53,30 s · solución + cierre 51 %.
- **M2 plano a dos de P3:** Óscar se para en (-1,05, -2,15), fuera de la columna del elevador, y cámara nueva más abierta
  (fov 56): Óscar de frente y Walter entero; la guía del rótulo sigue al rayón.
- **M6/N8 Q4k:** cámara nueva desde la trompa del auto (0,6, 1,45, -4,7): Walter de 3/4 a cámara con la llave (con control)
  junto a la manija de la puerta del conductor, la puerta detrás, Maxi al costado con la tablet al pecho (MAX_4 -1,1/-1,6).
- **N1 Q4w:** la tablet (la comparación) se pone junto a la cara de Walter mirando a cámara y la cámara encuadra las dos
  (calculada desde la cabeza de Walter): cara entera + tablet en "…Qué buena foto.".
- **N2 P3k:** la llave con control a la vista en la derecha de Walter, adelante a la altura de la cadera, antes del inserto.
- **N3 lentes:** bajan por delante de la cara (offset en z durante la bajada), 15 % más grandes ya puestos (los ojos no
  asoman), y la mano sube a la patilla 0,35 s ANTES y los acompaña.
- **Rótulo de Q1t:** se va 0,32 s antes del toque: "Enviar a Walter" y "Enviado ✓" se leen enteros.
- Bajos: la cabeza de Walter gira poco hacia el rayón (sin ladearse) y el corte a los insertos P1r/Q4r va 0,15 s antes · sin
  el brazo en T al arrancar "Ah." · Q1 más abierto (Walter entero) · en el cierre Óscar sin tablet (no más rectángulo negro)
  · la comparación al 60 % (la burbuja no tapa "Orden 1.671") · el dedo se levanta antes ("8:41" a la vista) · whoosh en los
  cortes a P1r y Q4r · **la luz de reserva no se veía porque el `g.add` había quedado dentro de un comentario desde r1**: ahora
  el surtidor naranja se prende junto a la E · "Ah." +3 dB más (7 dB) · push-in de la hoja sin cortar los rótulos · inserto
  de la guantera más cerrado · inserto del dedo un poco más alto (menos neumático).
- Docs: guion.txt sin el segundo "¿Y quién lo dice?", "5 fotos" y duración real; plan.md y fuentes.md con "5 fotos".
- Mezcla (MEDIR=1): mínimo voz-resto 13,6 LU, máximo sin voz -31,2. check: 0 errores. Snapshots de lo corregido:
  renders/snap/r2, renders/prev/s1 y c*.
- Portada sin cambio (el cuadro 0,9 no cambió).
- Render r2: paso10.sh, 87 min (≈ 35 min esperando el candado detrás de gym-pausa). Final 53,31 s, -14,1 LUFS, pico -2,8,
  máximo sin voz -31,2 sobre el mp4. Mirado en el mp4: los lentes bajan por delante de la cara con la mano (48,4-48,9,
  cuadro a cuadro a 15 fps), la óptica parpadea, P3 con los dos, la llave en P3k, Q4w con la tablet, Q1t con "Enviar" libre.
- Dudoso tras r2: en Q4k (44,5-45,0) Walter arranca mirando la puerta (se le ve más el costado de la cabeza que la cara) y
  después gira a Maxi; en P3 Walter queda de espaldas a cámara (entero).

## Pulido final (revision-arte-r3.md, revision-sonido-guion-r3.md)
Sin cambios de tiempos (53,30 s, 51 %). Solo lo pedido:
- **N13** P3: cámara nueva (-3,4, 1,5, -0,4 → -0,42, 1,05, -1,62, fov 58) y Walter girado a 3/4 hacia cámara (cheat 0,7
  hacia el Óscar de P3): Walter con cara y lentes en "¿Y los lentes?", la puerta con el rayón libre y la guía cae ahí.
- **N8** Q4k: la cabeza de Walter arranca ya a 3/4 hacia Maxi (mezcla 0,65 puerta→Maxi) y termina de girar con "Foto de
  salida": sin la nuca ni el giro de 150°.
- **R3-1** Q2c: el celular arranca más grande (llena 66 → 72 %); "Adentro: cargador, paraguas" a 33 px de lienzo.
- **R3-2** whoosh de los insertos del dedo a -45.
- **N3b** lentes puestos más arriba y 22 % más grandes: no asoman los ojos. **N5b** el gesto de "Ah." arranca 0,13 s más
  tarde (sin el cuadro del brazo horizontal). **N14** rótulo "$ 0" arriba (y 330) con la guía hacia abajo: no tapa la
  matrícula. **N15** en Q4w Walter mira la tablet. **N16** sin la mancha de grasa en la panza de Óscar.
- **R3-3** guion.txt y plan.md: escritorio (no vereda), cierre sin tablet, duración real, luz ámbar.
- Mirado en snapshots (renders/snap/pul) antes del render. check 0 errores; máximo sin voz -31,2.
- Render final (tras el pulido): paso10.sh, 36 min. 53,30 s, -14,1 LUFS, pico -2,6. Revisado sobre el mp4: N13, N8, N14, N15 y
  N16 corregidos; queda bajo: asoma apenas el blanco de los ojos debajo de los lentes (48,7-49,0).
