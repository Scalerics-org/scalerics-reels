# contable-certificado · notas del constructor (15-12)

Forma de contable-honorarios: todo sale de `node gen.mjs` (assets/tiempos3d.js, compositions/*.html, index.html,
assets/audio/mezcla.wav). La escena 3D entera está en `assets/tres.js` (el estudio de honorarios sin Marcelo, la bandeja,
la panadería ni la silla de las visitas; nuevos: la carpeta de cartón "GUSTAVO" en el escritorio de Lucas, el sello
VENCIDO sobre la pantalla, la ventanilla genérica "PAGOS A PROVEEDORES" con turnero en x = 40, el aviso que se da
vuelta, el legajo con pestañas y cursor, el panel "Vencen este mes"). Gustavo se sumó a `assets/personajes.js`
(`ELENCO.gustavo`). Cámaras: `CAM_*` en tres.js; se pueden probar con `X='{"__cp1":[...7 o 14 números]}'` en prev.mjs.

## Comandos (desde reels/contable-certificado)
```
TOMAS="a b c" bash partes/reintentar.sh   # tomas Gemini (partes/lineas.tsv)
bash partes/medir-tomas.sh                # recorta a partes/rec/ y mide duración + "oyó:"
bash partes/procesar.sh                   # assets/voice/ desde las tomas elegidas
node gen.mjs                              # todo; SINAUDIO=1 no rehace la mezcla; MEDIR=1 stems; LIMPIO=1 sin capas
python3 medir.py; python3 medir-sfx.py assets/audio/mezcla.wav assets/audio/stem-voz.wav
./pv.sh "t1,t2" nombre                    # solo la capa 3D (con el candado)
./snap.sh "t1,…" nombre && ./hojas.sh renders/snap/nombre
flock /tmp/hyperframes.lock npx --yes hyperframes@0.8.206 render --workers 2 -o renders/contable-certificado.mp4
bash paso10.sh                            # → renders/contable-certificado-final.mp4
```

## Voces (partes/procesar.sh) · elegidas por STT y duración, no escuchadas
Gustavo **Algieba** (audio de WhatsApp, filtro de altavoz) · Adriana **Autonoe** · Lucas **Sadaltager** · cartel
**Rasalgethi** = `ya-lo-cargo/assets/voice/narrador.wav` ("Un sistema más tarde.", reusada).
g1 01-c (atempo 1,08; STT "me mandas") · a1 02-a · a2 03-a (atempo 1,05) · l1 04-c · a3 05-a · a4 06-a · g2 07-b · l2 08-a ·
a5 09-a (STT "rinoval o está todo listo": hay que escucharla) · a6 10-a · g3 11-b · a7 12-c · l3 13-b · a8 14-c (atempo 1,1).
g1 (P1) se reusa entera en Q3.

## Tiempos (46,6 s; parte 1 0-19,85 · cartel 19,85-22,23 · parte 2 + cierre 24,37 s = 52 %; cierre 3,2 s)
P1 0 (g1 0,15) · P1b 4,63 (a1 4,73) · P2 5,61 (buscador; 214 resultados 6,33) · P2b 7,36 (a2 7,48) · P2l 9,58 (l1 9,68) ·
P2c 10,59 (carpeta) · P2t 11,89 (celular) · P3 13,05 (a3 13,19) · P3i 13,98 (sello 14,55; a4 14,78) · P3v 16,11 (g2 16,39) ·
P3e 18,3 · cartel 19,85-22,23 · Q1 22,23 (aviso 22,53; l2 22,85) · Q1a 24,61 (a5 24,71; vuelta 25,68; Renovado 26,91) ·
Q2 27,61 (legajo) · Q2b 29,36 (panel 9 → 0) · Q3 31,01 (g1 31,13) · Q3m 33,49 (cursor a "Enviar al cliente", click 35,49) ·
Q3b 35,69 (a6) · Q3i 36,77 (el PDF en el chat) · Q4 38,07 (cobrada ✓, g3) · Q4b 40,68 (a7, l3) · a8 J-cut · C 43,4.

## Pasadas propias
- r0 (prev 3D): los planos de Adriana la tapaban (de espaldas o detrás del monitor) → P3/P2b desde el frente (CAM_QA),
  P1 más bajo y de frente; Lucas demasiado cerca (cabeza sin lugar para la burbuja) → CAM_L más lejos y alto, CAM_L2 en
  Q1 (debajo del aviso); el general Q4b cortaba a Adriana o a Lucas → CAM_W nuevo (3,05, 1,55, 3,35); la silla de las
  visitas fuera; insertos del monitor más cerca (ALTO 0,86-0,88); el sello más chico y sobre las líneas de relleno (dejaba
  el nombre y la fecha a la vista).
- p1 (snapshots cada 0,5 s desde 0,25): P1 y Q3 quietos 4,5 s → push-in más largo y la onda del audio que se pinta de verde
  mientras suena (progAudio); Q3 partido en dos con Q3m (el cursor va a "Enviar al cliente" y hace click: se ve qué se
  compra); la ventanilla con la tarjeta del audio tapando a Gustavo → cámara más baja y abierta (fov 46); Q4b Lucas
  cortado en el borde → otro ángulo; la tarjeta del cierre tapaba la boca de Adriana → tarjeta a 1150 y CAM_C más bajo;
  celular del inserto chico → 0,8; cartel "más tarde…" pegado al borde → 136/132 px.
- p2 (snapshots cada 0,5 s desde 0,02): la carpeta se abría antes de que se leyera "GUSTAVO" → abre 0,35 s más tarde (y los
  SFX con ella); el historial del chat dejaba un hueco vacío arriba al final del scroll → arranca un largo de historial
  más arriba; el mentón de Lucas asomaba cortado arriba en el inserto de la carpeta → Lucas oculto en P2c.
- Sonido: teclas/ticks del buscador, notificación del aviso y ticks del panel bajados (pasaban -31 / voz-resto +5).
