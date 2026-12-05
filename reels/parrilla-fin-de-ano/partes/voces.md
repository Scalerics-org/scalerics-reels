# parrilla-fin-de-ano · voces (Gemini TTS, una toma por archivo; 3 tomas de cada una en partes/tomas/)

Sin Orus. `TOMAS="a b c" bash partes/reintentar.sh` (lee partes/lineas.tsv: id, voz, tono) · `bash partes/medir-tomas.sh`
(recorta silencios y anota duración + "oyó:" en partes/rec/medidas.tsv) · `bash partes/procesar.sh` (arma assets/voice/).
Raúl **Iapetus** · Fabián **Achird** · Leandro **Puck** (nuevo) · cartel **Rasalgethi**.
Elegidas por STT y duración (no escuchadas): 01a-c (atempo 1,2), 01b-b (1,1), 02-c, 04-b, 05-c (1,1), 06-c (1,18),
07-b, 08-c (1,18), narrador 10-a (1,12; la c salía "con 6"), 11-b, 12-b, 13-b (1,1), 14-b (1,12), 15-b (el STT oye "siase"
en las tres: conviene escucharla), 16-b (la única que el STT oye "ya te llegó"), 17-a (1,05; STT "Comenta": el STT no
marca el acento, conviene escucharla).
No se usan (recorte por duración, ver NOTAS-constructor.md): 03-leandro "¡Raúl! ¡Somos de confianza!" y 09-raul "Poné
dieciocho." (las tomas quedan en partes/tomas/).
