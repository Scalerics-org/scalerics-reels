# vete-guarderia · notas del constructor (corrida 10-12)

Base: copia de `reels/vete-turno-bano` (gen.mjs, prev.mjs, snap.sh, hojas.sh, pasada*.sh, cortes.sh, medir*.py,
paso10.sh, assets/ con personajes.js, perro.js, vendor, sfx, bgm, fonts). `assets/tres.js` es nuevo (un solo set: la
recepción de Veterinaria Inés con la guardería de seis caniles al fondo); conserva los utilitarios de turno-bano
(globos pegados a la cámara, fotos por render target, insertos, Catmull-Rom).

## Comandos (desde reels/vete-guarderia; todo lo que abre Chrome con `flock /tmp/hyperframes.lock`)
- Voces: `LINEAS=partes/lineas-gen.tsv TOMAS="a b" bash partes/reintentar.sh` (tomas en partes/tomas/), medir con
  `bash partes/medir-tomas.sh`, armar con
  `I18=18-ines-a I18F="silenceremove=stop_periods=-1:stop_duration=0.12:stop_threshold=-42dB:stop_silence=0.08,atempo=1.1" W4=04-walter-d B5=05-bruno-b W6=06-walter-d B7=07-bruno-b I15=15-ines-d bash partes/procesar.sh`
  (necesita reels/estetica-turnos para el narrador; ya está copiado en assets/voice/narrador.wav).
- `node gen.mjs` (MEDIR=1 escribe stems; SINAUDIO=1 no rehace la mezcla; LIMPIO=1 sin capa plana ni burbujas, para el
  fondo de la portada; VER=cam:px,py,pz,mx,my,mz,fov fija la cámara).
- `python3 medir.py` · `python3 medir-sfx.py assets/audio/mezcla.wav assets/audio/stem-voz.wav`
- `bash pasada.sh <n>` (3D cada 0,5 s) · `bash pasada-snap.sh <n> [paso] [desde]` (snapshots con HTML) ·
  `bash cortes.sh <n> < /dev/null` (cuadro por cuadro en los cortes) · `flock ... node prevcam.mjs "t@cam;t@cam" dir`
  (prueba de cámaras por cuadro, nuevo).
- Render (no hecho, lo hace el coordinador): `flock /tmp/hyperframes.lock npx --yes hyperframes@0.8.206 render --workers 2 -o renders/vete-guarderia.mp4` y `bash paso10.sh`.
- Portada: falta el fondo limpio (`LIMPIO=1 VER=cam:... node gen.mjs` + snapshot, a `portada-src/fondo-limpio.png`);
  `portada.json` propone t ≈ 8,1 s (P2v con el canil 6 y Walter) o el cuadro 0.

## Voces (Gemini; tomas elegidas por STT y duración)
w1 01-walter-a (2,67 s, P1 y Q3) · b2 02-bruno-a · w3 03-walter-a · w4 04-walter-d · b5 05-bruno-b · w6 06-walter-d ·
b7 07-bruno-b · g8 08-gerardo-a (filtro CEL) · g9 09-gerardo-a (CEL, P5 y Q5) · b10 10-bruno-a · g12 12-gerardo-a ·
b13 13-bruno-a · b14 14-bruno-a · i15 15-ines-d · b16 16-bruno-a · b17 17-bruno-a · i18 18-ines-a con atempo 1,1
(3,65 s) · narrador reusado de estetica-turnos ("Una agenda online más tarde.", 2,09 s).
Ojo para el revisor de sonido: las tomas cortas (05, 06, 07, 15) el STT las oye a medias ("coco", "n"); se eligieron
las que oyó más completas, no se escucharon una por una.

## Sonido
SFX del repo (vete-turno-bano/vete-historia) + reales CC0 nuevos (anotados en fuentes.md): `bsb-fuegos-lejos.wav`
(BigSoundBank #1050), `bsb-aullido-1/2.wav` ("Dog singing" #2450/#2451), `tiza.wav` (#0541, de corralon-cuenta).
Medidas: integrado -14,0 LUFS, pico -5,6 dBFS, máximo sin voz -31,0 LUFS, voz-resto mínimo 15,7 LU (ventanas
pareadas; 10,3 con el criterio viejo), mediana 28,9 LU.

## Duración
DUR 52,7 s · parte 1 0-24,11 · cartel 24,11-26,28 · parte 2 + cierre 26,28-52,7 = 26,4 s (50,1 %; 54,2 % con el cartel).
Es más largo que el plan (46,9 s) porque las tomas reales son más largas; si hay que recortar: P3 (montaje), el
inserto del cuaderno (P2i 1,2 s) y el aire de Q1.

## Lo que se corrigió en cada pasada
- Armado (prev): cámaras de todos los planos rehechas (los primeros OTS quedaban pegados a la nuca de Bruno); Walter
  con la bolsa de 15 kg abrazada adelante (al hombro chocaba con la cabeza) y la camita bajo el brazo; el mate fuera
  del cuadro 0 (tapaba la pizarrita del 6); pizarrita 6 más grande; Bruno frente al canil 6 corrido (la cámara de la
  tiza quedaba dentro de su cuerpo); P2b partido en P2b/P2c/P2d/P2e (contraplanos para "Es de Coco." / "¿Y Coco?" /
  pausa / "Viene." / Walter se va); P4 partido (P4b: Bruno escucha el audio); Q5b sin el travelling que atravesaba
  los caniles (corte a Q5g); Simón con la pose rota en el canil 6 (arreglado: arrays de 6); cartel impreso SIMÓN más
  chico para que no le tape la cabeza; parpadeo automático apagado (caía en "Viene." como guiño); interfaz más
  grande (chat de Lucía, recordatorio, lista de espera, link sin texto cortado, panel sin "6 de 6" encima de las
  barras, chat de las 00:00 con la foto y el primer audio arriba).
- Pasada snapshots s1 (cada 0,5 s desde 0,25): la tarjeta "Comentá GUARDERÍA" tapaba el mentón de Inés → cámara del
  cierre más baja y más lejos (KC).
- Pasada snapshots s2 (cada 0,5 s desde 0,5): el chat del papá de Coco arrancaba vacío ~0,1 s (la foto ya está desde
  el primer cuadro). Sin otros defectos de gravedad alta.
- `check --json`: 0 errores.

## Pendientes / riesgos para la revisión
- Bruno habla de espaldas en algunos OTS (P2b-Q4 "Avisó.", Q1 "Te mando el link."): son planos de diálogo con su
  globo; si el revisor lo marca, abrir a contraplano.
- Las manos de los personajes son puños (Inés en el cierre).
- El tubo del teléfono en P3 casi no se ve.
- La toma "Reservado." (b10 y b17) y los fuegos de las 00:00 sin escuchar en contexto.
- Portada: falta el fondo limpio.
- Cortes cuadro por cuadro (`cortes.sh c1`): revisados los cortes P1 → P2e (hojas c1-00..02), limpios. El resto quedó
  sin correr: el candado de Chrome lo tenía el render de corralon-camion (~25 min); correr `bash cortes.sh c2 < /dev/null`
  antes de la revisión de arte.

## Ronda 1 de correcciones (revision-arte-r1, revision-sonido-r1, revision-guion-r1)
DUR **48,7 s** (antes 52,7) · parte 1 0-22,12 · cartel 22,12-24,29 · parte 2 + cierre 24,29-48,73 = 24,4 s (**50,2 %**) ·
cierre 3,2 s (i18 arranca sobre la cola del aullido, J-cut 0,2 s). Pausas intactas: "Viene." 0,62 s, la tiza ≥ 1,2 s.
- **Arte (altos):**
  - El pelo de Bruno ya no atraviesa el gorro: el pelo de arriba se esconde con el gorro puesto (`PELO_ARRIBA`); el
    cono y el borde son un poco más grandes y la tapa de adentro es roja y de dos caras.
  - El detalle de la tiza quedó limpio: Bruno más a la derecha, cámara nueva y sin cabeza en ese plano. El globo
    "Reservado." apunta a la mano con la tiza.
  - Simón queda adentro del canil 6 (al 0,72, echado y más atrás); el cartel impreso SIMÓN se lee.
  - La reserva de Turismo es una tarjeta grande (84/64 px) debajo de la cabecera. Queda quieta 1,45 s antes de cortar.
  - Coco ya no tapa la boca: más abajo y al costado, entre los brazos de Gerardo.
  - El check-in muestra la foto de Simón (`FOTO.simon`), no la cara de Walter.
- **Arte (medios y bajos):**
  - Cuaderno: queda abierto (tapa a 0,9 π).
  - Cuadro 0: cámara más alta y a la izquierda; se lee la pizarrita entera (RESERVADO · COCO · FIESTAS) y Simón
    entra entero. La camita ahora es roja apagada y se ve.
  - Contraplanos nuevos: Q1b (Bruno de frente, "Te mando el link.") y Q4b (Bruno de 3/4, "Avisó.").
  - El tubo del teléfono se ve en la oreja de Bruno a las 21:30.
  - Check-in más largo (1,6 s) y con 3 renglones grandes (60 px).
  - Foto de la playa con la tela de la sombrilla en cuadro y anteojos de sol para Coco. La hora del audio ya no se
    pisa con el texto.
  - Cartel GUARDERÍA escondido donde quedaba cortado o debajo de un chip (P1, P2e, Q1, Q1b, Q3, Q4, C). El chip
    "00:00." de los aullidos pasó a y 560.
  - Rótulos a ≤ 1600 px ("6 de 6…" arriba).
  - Toto con moño siempre, y en el cierre a la izquierda de Inés.
  - Inés: ojos abiertos en "¿Y Coco?"; en el cierre señala la tarjeta con el índice.
  - Sacado el brindis con el mate (la mano aparecía de golpe).
  - Panel: las noches del 24 al 1 en 5 de 6 hasta que el 9 pasa a 0.
  - Chip "Walter · 20 de diciembre." en el celular de Walter.
  - Etiqueta del cuaderno cerrado que entra entera.
- **Sonido:**
  - Sacada la bolsa fantasma de Q4 (ahora suena la puerta cuando se asoma Inés).
  - Tiza y borrado a -31/-32: el tramo mide -33 LUFS momentánea, antes -40.
  - "Viene." +2 dB (b7: volume=2dB y voz +1); "¿Hasta cuándo?" y "Es de Coco." +0,5 dB.
  - Limitador del bus a 0,8: pico -3,0 dBFS.
  - Rótulo de la plata 1,75 s: "Canil 6 vacío: 9 noches × $ 900" / "$ 8.100 perdidos" / "y les dijimos que no a 3".
  - Tomas nuevas: w4 = 04-walter-e (STT: "ese está vacío"); b17 = 17-bruno-g ("reservado");
    i18 = 18-ines-f con atempo 1,15 (3,24 s; el tono pide "co-men-TÁ" aguda; el STT sigue normalizando a "Comenta",
    hay que oírla).
  - Para bajar la duración: w1 ×1,06, g8 ×1,07, g12 ×1,08 y b14 ×1,06.
  - Medidas: -14,0 LUFS, pico -3,0 dBFS, máximo sin voz -31,8, voz sobre el resto: mínimo 13,8 LU.
- **Guion:**
  - Contador 1 → 2 → 3, uno por cada negativa visible: Walter se va, el teléfono, Lucía. Rótulo con "les… a 3".
  - "Lista de espera: 2".
  - Rocco pasó a Lupe.
  - Cabecera del chat de las 00:00: "24 de diciembre".
  - Puntos de "quedan pocos" en crema con borde navy, y "ene" sobre el 1.
  - "Seña ✓" con mayúscula.
  - Rótulo "El lugar que se libera / le llega a la lista de espera".
  - fuentes.md con todos los SFX (puerta-abre y bsb-bolsa-piso incluidos).
- **Portada:**
  - `portada.json`: t 1,0 · chica "24 de diciembre." · grande "¿Hasta cuándo?" · sello VETERINARIAS · zoom 1,42,
    foco 100 %, foco_x 52 %.
  - Fondo limpio `portada-src/fondo-limpio.png` (LIMPIO=1, prev FULL=1 en t=1,0): Walter, la bolsa y la pizarrita
    entera.
  - `portada.png` regenerada y mirada achicada.
- **Verificación:** `check --json` 0 errores. Pasada completa de snapshots cada 0,5 s (r1s) y prev de cada zona tocada
  (r1a, r1b, r1c, r1fin), mirados cuadro por cuadro.
- **Pendiente:**
  - Oír "Comentá" (i18-f) y el "Ese" de w4.
  - Los cortes cuadro por cuadro (`cortes.sh`) no se volvieron a correr.
  - Toto está en el canil 1 durante los aullidos y en el mostrador en el cierre (el cierre es atemporal).

## Corrección ronda 2 (revision-arte-r2, revision-sonido-guion-r2)
DUR **50,0 s** · parte 1 0-22,52 · cartel 22,52-24,69 · parte 2 + cierre 24,69-50,0 = 25,3 s (**50,6 %**) · cierre 3,0 s
(i18 entra 0,65 s después del aullido de Q5: los seis perros se ven ~0,85 s). Subió 1,3 s por los insertos más
largos que pidió arte. Pausas intactas: "Viene." 0,62 s, la tiza 1,3 s.
- **Altos:**
  - Toto sale del cierre: queda en su canil 1, con moño, en los aullidos y en todo el reel.
  - Los perros de los caniles están 14 cm más al fondo y el cuello sube menos en el aullido (asiente -0,45). Las
    pizarritas cuelgan del travesaño de arriba: las cabezas quedan detrás de la reja y no tapan los nombres.
- **Medios:**
  - "Reservado." de P5: el globo va abajo con la cola a la mano, y la tiza (blanca, más grande) se ve en la mano.
    Probé un plano de 3/4 de Bruno, pero el marco de la abertura lo tapaba.
  - Bruno en Q5: cejas arriba (alto 0,55-0,6).
  - Walter:
    - Las manos agarran la bolsa por los costados.
    - Sin el asa larga, sin los puños de la campera (eran los "aros").
    - La camita va plana bajo el brazo derecho, crema con borde rojo.
    - La correa sale de la mano derecha.
  - Simón entero en P1/Q3 (SI_P más atrás).
  - Walter se va por la puerta de vidrio: P2e con cámara nueva (KSAL) y camino hacia la puerta.
  - Inserto del cuaderno 1,1 s; "Reservado ✓ Coco" 1,2 s; recordatorio de Gerardo 1,5 s.
  - Inés sin flequillo (cejas en la frente, menos casco).
  - Tarjeta "Comentá GUARDERÍA" y línea chica más arriba: termina en ~1630 px.
  - Tubo del teléfono navy, más largo, con auricular y micrófono anchos y cable a la base.
  - La tablet del mostrador muestra 9 hasta el 0 del inserto.
- **Bajos:**
  - "Ese está vacío." con el globo fijo arriba (no salta).
  - "Seña ✓" con espacio.
  - Cartel GUARDERÍA escondido en los aullidos.
  - Fuegos más grandes.
  - Textos del check-in (60 px) y del panel (54-60 px) agrandados; "0:04" separado de la onda.
  - El ring suena antes del corte al teléfono (y 3 dB más bajo: voz sobre el resto con el criterio viejo 6,3 LU).
  - Rótulo "Tu cliente ve el cupo / y reserva con seña".
  - Crédito de k-page-turn en fuentes.md.
  - guion.txt al día (salida por la puerta, sin brindis, check-in, Toto en el canil).
  - Portada: fondo limpio nuevo con la cámara más baja (el VER está en portada.json) y zoom 1,0. Walter, la bolsa de
    15 kg y Simón quedan arriba del texto; el sello no pisa a Walter.
  - Aullido de Q5 a -35.
- **Medidas:** -14,0 LUFS, pico -3,1 dBFS, máximo sin voz -31,7, voz sobre el resto mínimo 13,0 LU (pareado).
- **Verificación:** `check` 0 errores. Pasada completa de snapshots cada 0,5 s (r2s), prev de cada zona tocada (r2a, r2b,
  r2c) y `cortes.sh r2c` (cuadro por cuadro en cada corte), mirados.

## Corrección ronda 3 (revision-arte-r3)
Sin cambios de tiempos ni de cámaras. DUR 50,0 s.
- ALTO, 26,93-27,16: la mano de Bruno ya no atraviesa el mostrador. El gesto de agarrar el celular arranca en el corte
  a Q1b (clave en T.q1b, 0,01 s), así que en Q1 las manos quedan apoyadas.
- MEDIO, 10,43-10,50: Simón se para en 0,4 s con easing (antes en 0,2 s).
- MEDIO, 46,94-46,97: la tarjeta "Comentá GUARDERÍA" arranca 0,04 s después del corte a Inés (en `gen.mjs`, s05-palabra
  ini = T.c + 0,04).
- BAJO: los globos de Bruno con gorro van sin cola. La cola partía la punta del gorro en 3,0-3,7, 7,6-8,2 y 36-37,9.
- Verificación: prev a 30 fps en 26,87-27,14 y 10,33-10,80; snapshots en 46,90-47,07 y en los tres globos; `check` 0
  errores.
