# dist-armado · voces (Gemini TTS, una toma por archivo; 2-3 tomas de cada una en partes/tomas/)

Sin Orus. Generar desde `reels/dist-armado` con `TOMAS="a b c" bash partes/reintentar.sh` (lee `partes/lineas.tsv`:
id, voz, tono; el texto sale de `partes/<id>.txt`), recortar y medir con `bash partes/medir-tomas.sh`, elegir y armar
`assets/voice/` con `partes/procesar.sh` (copiar los tres scripts de `reels/dist-cuanto-vendimos/partes/`).

Elenco y voces de siempre: **Rubén = Algenib**, **Graciela = Gacrux**, **Héctor = Sadaltager** (los de `dist-camion`
y `dist-cliente-grande`), cartel **Rasalgethi**. **Darío, el armador = Schedar** (voz NUEVA para él: hasta ahora era un
extra mudo en `ya-lo-cargo`, `dice-cuarenta` y `dist-vencido`; Schedar nunca se usó en un `dist-*` ni para un personaje
recurrente: solo clientes al teléfono en `la-lista`, `resto-reservas` y `taller-esta-pronto`). Nico no habla en este reel.

| archivo · texto | quién | voz | ~dur | uso |
|---|---|---|---|---|
| 01-ruben · "Darío, ¿está todo?" | Rubén | Algenib | 1,1 s | P1 y Q3 (el mismo audio) |
| 02-dario · "¡Todo, jefe!" | Darío | Schedar | 0,7 s | P1 y Q3 (el mismo audio) |
| 03-graciela · "Rubén, me llegó todo." | Graciela | Gacrux | 1,2 s | P3 y Q4 (el mismo audio) |
| 04-graciela · "Todo aceite." | Graciela | Gacrux | 0,8 s | P3, después de la pausa |
| 05-ruben · "Darío. ¿Estaba todo?" | Rubén | Algenib | 1,2 s | P4 |
| 06-dario · "Todo, jefe." | Darío | Schedar | 0,7 s | P4 (tranquilo; no es el 02 a la carrera) |
| 07-dario · "Cambiado. Pero todo." | Darío | Schedar | 1,3 s | P4, **el remate** |
| 08-hector · "Rubén, el arroz me lo quedo." | Héctor | Sadaltager | 1,5 s | P5 |
| 09-hector · "Con descuento." | Héctor | Sadaltager | 0,8 s | P5, después del alivio de Rubén |
| 10-ruben · "¿Descuento de qué?" | Rubén | Algenib | 0,9 s | P5 y Q5 (el mismo audio) |
| 11-hector · "De no haberlo pedido." | Héctor | Sadaltager | 1,1 s | P5, **remate del remate** |
| 12-narrador · "Un sistema de armado más tarde." | narrador | Rasalgethi | 2,3 s | cartel (toma nueva; si pasa de 2,5 s, atempo 1,1) |
| 13-dario · "El de al lado." | Darío | Schedar | 0,7 s | Q1, cuando la tablet pita en rojo |
| 14-ruben · "Ya lo vi." | Rubén | Algenib | 0,6 s | Q3 |
| 15-graciela · "Todo arroz." | Graciela | Gacrux | 0,8 s | Q4 (callback de 04) |
| 16-hector · "Rubén, llegó todo. ¿Me hacés descuento?" | Héctor | Sadaltager | 2,0 s | Q5 |
| 17-hector · "De haberlo pedido." | Héctor | Sadaltager | 0,9 s | Q5 (callback de 11) |
| 18-ruben · "No." | Rubén | Algenib | 0,3 s | Q5 |
| 19-ruben · "Comentá armado y te mando cómo funciona para tu distribuidora." | Rubén | Algenib | 3,2 s | cierre |

- Callbacks con el MISMO audio: `01-ruben` + `02-dario` (P1 y Q3), `03-graciela` (P3 y Q4), `10-ruben` (P5 y Q5).
  Las respuestas que cambian (04 → 15, 11 → 17) van en el mismo lugar y tamaño de burbuja que en la parte 1.
- `02-dario` y `06-dario` son tomas distintas a propósito: la primera a la carrera con la bocina; la segunda quieta,
  convencida, para que "Cambiado. Pero todo." llegue sin apuro. Si 06 y 07 salen pegadas, dejar ~0,5 s entre las dos.
- `19-ruben` va con "armado" en minúscula en el .txt (en parrilla-comanda "COMANDA" en mayúsculas salió "con banda");
  en pantalla, ARMADO en mayúsculas en el recuadro verde.
- Total hablado en el reel: 60 palabras (con los audios repetidos de 01, 02, 03 y 10). Palabras a generar: 51.
- Ojo con el STT: "Darío" (no "diario"), "aceite" (no "a ser"), "Cambiado", "armado" (no "amado"), "descuento".
- Burbujas sin voz: los remitos, las etiquetas de las cajas, los rótulos, las pantallas, la bocina.
