# dist-sidra · voces (Gemini TTS, una toma por archivo; 2-3 tomas de cada una en partes/tomas/)

Sin Orus. Textos en `partes/<id>.txt`, voz y tono en `partes/lineas.tsv` (id, voz, tono). Los scripts `reintentar.sh`,
`medir-tomas.sh` y `procesar.sh` vienen de dist-armado: adaptá en `procesar.sh` la lista de archivos de este reel.

Elenco y voces de siempre: **Rubén = Algenib**, **Héctor = Sadaltager**, **Nico = Fenrir**, **Graciela = Gacrux**,
**Marta = Aoede**, **Darío = Schedar**, cartel **Rasalgethi**.

- Callbacks con el MISMO audio en la parte 2: `01-hector`, `02-ruben` (P1 y Q1), `03-graciela` (P2 y Q2), `05-marta`
  (P3 y Q3), `11-hector` (P5 y Q5).
- Remate: `10-nico` (pausa ≥ 0,5 s antes). Remate del remate: `14-hector` (pausa ≥ 0,5 s después de `13-hector`).
- `20-ruben` va con "reserva" en minúscula en el .txt; en pantalla, RESERVA en mayúsculas en el recuadro verde.
- Ojo con el STT: "sidra" (no "cidra"/"siempre"), "Darío" (no "diario"), "apartás", "costado", "pan dulce", "reserva".
- Hablado en el reel: ~122 palabras con los audios repetidos (a generar: 100). Está en el techo de CLAUDE.md (~120 con diálogos): si la voz real pasa de 45 s, acortar primero `16-nico` a "Esa es de Héctor. Te reservo otra." y `13-hector` a "Conseguí en otro lado.".
