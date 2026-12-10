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
