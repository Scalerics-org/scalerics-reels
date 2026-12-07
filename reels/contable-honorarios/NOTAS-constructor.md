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

## Tiempos (48,30 s; parte 2 + cierre 23,92 s = 50 %; desde P3c todo +0,15 s respecto de la lista, por a3 con atempo 1,06)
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
