# estetica-consultas · voces (Gemini TTS, una toma por archivo; tomas en partes/tomas/, recortadas en partes/rec/)

Sin Orus. Generar desde `reels/estetica-consultas` con `TOMAS="a b c" bash partes/reintentar.sh` (lee partes/lineas.tsv;
las retomas de 09 y 10 con `LINEAS=partes/lineas-extra.tsv TOMAS="d e f"`), recortar y medir con
`bash partes/medir-tomas.sh` (partes/rec/medidas.tsv: duración y "oyó:") y armar assets/voice/ con `bash partes/procesar.sh`.

Voces de la serie: **Lorena = Kore**, **Carolina = Leda**, **Jimena = Despina** (la de estetica-turnos). Vale no habla.
Narrador del cartel = Rasalgethi, audio REUSADO de `reels/contable-consultas/assets/voice/narrador.wav` ("Un agente de IA
más tarde.", 2,03 s); `08-narrador.txt` queda como referencia (no generar).

| archivo final | toma | línea | proceso | duración |
|---|---|---|---|---|
| c1 | 01-carolina-a | "Lore, ¿arrancamos?" | — (P1 y Q2: el MISMO audio) | 1,29 |
| l1 | 02-lorena-b | "Ya va. Contesto las de ayer." | — (el STT oye "chava contestó las de ayer": el "ya va" rioplatense) | 1,95 |
| l2 | 03-lorena-a | "Hola, linda. Sale mil novecientos. ¿Te reservo?" | atempo 1,12 | 2,98 |
| j1 | 04-jimena-a | "Lore, ya me hice las pestañas en otro lado. ¿Te gustan?" | atempo 1,18 + filtro de celular (audio de WhatsApp) | 3,74 |
| l3 | 05-lorena-b | "Divinas." | — | 0,83 |
| j2 | 06-jimena-a | "¡Gracias! ¿Y el láser? Contestame rápido, eh." | atempo 1,1 + filtro de celular | 2,68 |
| l4 | 07-lorena-b | "Arrancamos." | — | 0,80 |
| l5 | 09-lorena-d | "Ya arrancamos." | — (el STT junta "ya arrancamos" en "arrancamos" en las 6 tomas) | 0,81 |
| j3 | 10-jimena-f | "Divinas. ¿Y el láser?" | atempo 1,08 (la única toma donde el STT oye "láser") | 2,03 |
| l6 | 11-lorena-b | "Ya te contestó." | — | 0,93 |
| j4 | 12-jimena-b | "Ah. Rápido, eh." | — | 1,53 |
| l7 | 13-lorena-a | "Comentá RESERVAS y te mando cómo funciona para tu centro." | atempo 1,04 | 3,25 |

Tonos: partes/lineas.tsv y partes/lineas-extra.tsv. Sin voz (solo texto y pop): el chat de Sofía (salvo lo que Lorena
dicta), los "Ya reservé…", la foto, el contador del cajón, el chat del agente, la bandeja, la agenda, el panel, la
respuesta del láser y los rótulos.
