# estetica-gift-card · voces (Gemini TTS, una toma por archivo; tomas en partes/tomas/, recortadas en partes/rec/)

Sin Orus. Desde `reels/estetica-gift-card`: `TOMAS="a b c" bash partes/reintentar.sh` (partes/lineas.tsv), retomas con
`LINEAS=partes/lineas-extra.tsv TOMAS="d e f"` (02, 05, 13) y `LINEAS=partes/lineas-extra2.tsv TOMAS="d e f"` (08);
`bash partes/medir-tomas.sh` (partes/rec/medidas.tsv: duración y "oyó:"); `bash partes/procesar.sh` arma assets/voice/.
Lorena = Kore, Walter = Umbriel, Graciela = Gacrux. Vale y Carolina no hablan. Narrador del cartel = Rasalgethi, REUSADO de
`reels/tienda-tenes-stock/assets/voice/narrador.wav` (el STT oye "una tienda online más tarde"), recortado 0,17 s al
principio y el silencio del final (2,30 s).

Elegidas (procesar.sh): w1 01-c (dos pausas internas acortadas, ×1,14; el MISMO audio en P1 y Q1) · l2 02-f (×1,1; el STT
oye "vale hace luna" = "hacele una" pegado) · w3 03-c · l4 04-b · g5 05-c (pausa 0,36 → 0,15, ×1,12; P3 y Q3) · l6 06-b ·
g7 07-c · l8 08-f (retoma con el segundo "vale" que sube: medido con un seguidor de tono, termina 219 → 242 Hz; P3 y Q3) ·
l9 09-b · l10 10-c · g11 11-a (×1,1; P5 y Q4) · l12 12-a (×1,12; el STT oye "wolter") · g13 13-c (×1,22; "Ay gualter") ·
l14 14-a · l15 15-c · l16 16-a (×1,24; "Comentá" lo oye "comenta").
Sin usar: el resto de las tomas (02 a-e: el STT oía "así", "acero"; 05 a/b/e/f: "istobal", "no vale"; 13 a/b/d/e sin "ay").

Ronda 1: g5 = 05-c con la pausa cortada en 0,88-1,12 y atempo 1,08 (con el corte anterior y ×1,12 la mezcla se oía
"Lorena no vale"; con este el STT oye "Lorena esto vale" sobre la MEZCLA final y a cualquier nivel) · l8 = 08-f con el
"-le" del segundo "vale" subido con rubberband (+1 y +2,3 semitonos; termina 246 → 275 Hz; las retomas g-j de 08 caían
igual) · g13 = retoma 13-j ×1,1 (el STT de la toma cruda oye "Ay gualter") · l16 = retoma 16-g ×1,1 (antes 16-a ×1,24).
