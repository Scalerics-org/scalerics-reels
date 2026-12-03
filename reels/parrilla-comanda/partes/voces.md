# parrilla-comanda · voces (Gemini TTS, una toma por archivo; 2-3 tomas de cada una en partes/tomas/)

Sin Orus. Generar desde `reels/parrilla-comanda` con `TOMAS="a b c" bash partes/reintentar.sh` (lee `partes/lineas.tsv`:
id, voz, tono), recortar y medir con `bash partes/medir-tomas.sh`, elegir y armar `assets/voice/` con `partes/procesar.sh`.

Elenco y voces de siempre: **Raúl = Iapetus**, **Fabián = Achird**, **Susana = Sulafat**,
cartel **Rasalgethi**.

| archivo · texto | quién | voz | ~dur | uso |
|---|---|---|---|---|
| 01-susana · "Dos entrañas, jugosas. Y una provoleta." | Susana | Sulafat | 2,0 s | P1 y Q1 (el mismo audio) |
| 02-fabian · "¡Ya sale!" | Fabián | Achird | 0,6 s | P1 y Q1 (el mismo audio) |
| 03-susana · "¿Y lo nuestro?" | Susana | Sulafat | 0,8 s | P3 (paciente) |
| 04-fabian · "Ya sale." | Fabián | Achird | 0,6 s | P3 (al vuelo) |
| 03b-susana · "¿Y lo nuestro?" | Susana | Sulafat | 0,9 s | P4 (seca) |
| 05-fabian · "Raúl, ¿y la de la nueve?" | Fabián | Achird | 1,3 s | P4 |
| 06-raul · "¿Qué nueve?" | Raúl | Iapetus | 0,7 s | P4 |
| 07-fabian · "Ya sale…" | Fabián | Achird | 0,8 s | P5 (que se apaga) |
| 08-susana · "Ya salimos nosotros." | Susana | Sulafat | 1,2 s | P5, el remate |
| 09-raul · "Ya salió." | Raúl | Iapetus | 0,7 s | P6, remate del remate |
| 10-narrador · "Un sistema de comandas más tarde." | narrador | Rasalgethi | 2,2 s | cartel (nuevo: no hay audio viejo con este texto) |
| 11-raul · "Nueve. Jugosas." | Raúl | Iapetus | 1,0 s | Q2 |
| 12-fabian · "Queda una. ¿Te la marco?" | Fabián | Achird | 1,3 s | Q4 |
| 13-susana · "¿Ya?" | Susana | Sulafat | 0,4 s | Q5 |
| 14-fabian · "Ya salió." | Fabián | Achird | 0,7 s | Q5 |
| 15-raul · "Costumbre." | Raúl | Iapetus | 0,7 s | Q6 |
| 16b-raul · "Comentá comanda y te mando cómo funciona para tu parrilla." | Raúl | Iapetus | 3,2 s | cierre (r1: toma 16b-raul-c, en minúscula; la 16 sonaba "con banda") |

Total hablado en el reel: 52 palabras (con el audio reusado de 01 y 02 en Q1). Palabras a generar: 46.
Ojo con el STT: "jugosas" (no "jugos as"), "nueve" (no "mueve"), "COMANDA" (co-MAN-da), "Comentá" (co-men-TÁ).
