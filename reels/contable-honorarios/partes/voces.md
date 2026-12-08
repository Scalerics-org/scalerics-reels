# contable-honorarios · voces (Gemini TTS, 2-3 tomas por archivo en partes/tomas/, tonos en partes/lineas.tsv)

Sin Orus. Generar como en `reels/contable-quien-presento/partes/` (copiar de ahí o de `reels/contable-consultas/partes/`
`reintentar.sh`, `medir-tomas.sh` y `procesar.sh`): `TOMAS="a b c" bash partes/reintentar.sh` (lee `partes/lineas.tsv`:
id, voz, tono), medir y elegir; "oyó:" tiene que coincidir con el .txt.

Elenco y voces de siempre de la serie contable (que la gente las reconozca):
- **Adriana = Autonoe** (contable-papeles, contable-consultas, contable-quien-presento).
- **Marcelo = Enceladus** (contable-papeles, contable-consultas).
- **Lucas = Sadaltager** (contable-consultas, contable-quien-presento).
- **Narrador del cartel = Rasalgethi**, toma REUSADA: `reels/pilates-cuota/assets/voice/narrador.wav` ("Un cobro
  automático más tarde.", está en git). No se genera. Si suena distinta del resto de la serie o no aparece, generar
  `15-narrador` con la misma frase y voz.
Si alguna de estas voces no estuviera disponible, no cambiarla por otra: avisar.

**Filtros.** `09-marcelo` es un AUDIO DE WHATSAPP: filtro de altavoz del celular (el de los audios de Marcelo en
contable-papeles). Todas las demás, sin filtro (en la sala o en la panadería).

**Callbacks con el MISMO audio:**
- `04-marcelo` "¿Y a vos cuánto te debo?": P1 (pegado a `03-marcelo` "¡Qué crack!" con 0,15 s) y Q4 (sola). Respuestas:
  "¿Me pagaste noviembre?" → "Nada. Pagaste el día uno.".
- `07-lucas` "¿Le cobraste?": P3 y Q3. Respuestas: "Le deseé buen fin de semana." → "Sí. Y le deseé buen fin de semana.".
- "Vos sos la contadora." NO es la misma toma: en P1 (06) es lógica de buena fe ("No sé."), en Q4 (13) es un elogio
  ("Claro."). Que se oiga la diferencia.

**Pausas que no se tocan:** ~0,7 s entre "¿Y a vos cuánto te debo?" (04) y "¿Me pagaste noviembre?" (05); 0,4 s de aire
después de "Vos sos la contadora." (06); 0,4 s entre "Le deseé buen fin de semana." (08) y el audio de Marcelo (09).

| archivo · texto | quién | voz | ~dur | uso |
|---|---|---|---|---|
| 01-marcelo · "Adri, ¿cómo vengo este mes?" | Marcelo | Enceladus | 1,4 s | P1, el gancho (entra a ~0,15 s) |
| 02-adriana · "IVA, catorce mil trescientos. Vence el veintitrés." | Adriana | Autonoe | 2,6 s | P1, de memoria |
| 03-marcelo · "¡Qué crack!" | Marcelo | Enceladus | 0,7 s | P1 |
| 04-marcelo · "¿Y a vos cuánto te debo?" | Marcelo | Enceladus | 1,2 s | P1 y Q4 (mismo audio) |
| 05-adriana · "¿Me pagaste noviembre?" | Adriana | Autonoe | 1,2 s | P2, después de la pausa |
| 06-marcelo · "No sé. Vos sos la contadora." | Marcelo | Enceladus | 1,7 s | P2, EL remate |
| 07-lucas · "¿Le cobraste?" | Lucas | Sadaltager | 0,8 s | P3 y Q3 (mismo audio) |
| 08-adriana · "Le deseé buen fin de semana." | Adriana | Autonoe | 1,5 s | P3 |
| 09-marcelo · "¡Igualmente, Adri! Che, una consultita…" | Marcelo (audio WA) | Enceladus | 2,2 s | P3, remate del remate |
| 10-marcelo · "Ahí va, Adri." | Marcelo | Enceladus | 0,9 s | Q1 |
| 11-adriana · "Sí. Y le deseé buen fin de semana." | Adriana | Autonoe | 1,9 s | Q3 |
| 12-adriana · "Nada. Pagaste el día uno." | Adriana | Autonoe | 1,5 s | Q4 |
| 13-marcelo · "Claro. Vos sos la contadora." | Marcelo | Enceladus | 1,7 s | Q4 |
| 14-adriana · "Comentá honorarios y te mando cómo funciona para tu estudio." | Adriana | Autonoe | 3,3 s | cierre (en minúscula en el .txt: en mayúsculas el TTS puede deletrear; en pantalla va HONORARIOS) |

Total hablado: 73 palabras en archivos (con 04 y 07 reusados, 81 en el reel, más la frase del cartel).

**Lo más importante de las tomas:**
- `02-adriana`: rápida, segura, sin una duda: el contraste con `05` es el chiste. "catorce mil trescientos" y
  "veintitrés" claros.
- `05-adriana`: la misma voz pero chiquita, dudosa. Si sale enojada o como reto ("¿me pagaste?!"), regenerar.
- `06-marcelo`: sin burla. Si suena sobrador o chicanero, regenerar: Marcelo es de buena fe.
- `08-adriana`: digna, seca, NO triste.
- `09-marcelo`: dos registros en la misma toma (contento → pícaro y bajito). "consultita" bien claro.
- "Comentá", "vos", "debo", "deseé" (dos e: que no salga "desé"): voseo con el acento en la última sílaba.
- STT: "Adri" puede salir "Andy"; vale por la burbuja.

Burbujas y textos SIN voz (solo pop, tic o ding): el extracto, los rótulos, el chat de Adriana (escribir, borrar,
mandar), el honorario de Marcelo con "Pagar" / "Pagado ✓" / "Recibo enviado ✓", el panel, el recordatorio, "58 de 60 ·
$ 261.000", la tarjeta del cierre. Se tiene que entender sin sonido.
