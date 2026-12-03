# contable-quien-presento · voces (Gemini TTS, una toma por archivo; 2-3 tomas de cada una en partes/tomas/, tonos en partes/lineas.tsv)

Sin Orus. Generar como en `reels/contable-consultas/partes/` (copiar de ahí `reintentar.sh`, `medir-tomas.sh` y
`procesar.sh`): `TOMAS="a b c" bash partes/reintentar.sh` (lee `partes/lineas.tsv`: id, voz, tono), medir y elegir,
"oyó:" tiene que coincidir con el .txt.

Elenco y voces (serie contable):
- **Adriana = Autonoe** (la misma de contable-papeles y contable-consultas).
- **Lucas = Sadaltager** (la misma de contable-consultas, "¿Ya? ¿El de Héctor?").
- **Belén = Despina** · NUEVA en el estudio. Despina solo la usó Jimena (la clienta de `estetica-consultas`, 02-12),
  con poco texto y otro registro; acá tiene UNA línea ("Yo pensé que vos."). Que no se confunda con Autonoe: más joven y
  más liviana. Alternativa: **Leda** (Carolina, mismo reel). Ninguna voz femenina de Gemini está libre de personaje.
- **Fernández = Sadachbia** · NUEVO (cliente, ferretería, solo por teléfono). Sadachbia hizo un personaje de
  `corralon-portland` y uno de `dist-cartera`; por teléfono y con filtro no se reconoce. Alternativa: **Puck** (talleres).
  No Enceladus (es Marcelo, el cliente de los otros dos contables: Fernández tiene que sonar a otra persona).
- **Narrador del cartel = Rasalgethi** (frase nueva). Si pasa de 2,6 s y no se puede apurar (atempo hasta 1,12), reusar
  "Un sistema más tarde." de `reels/ya-lo-cargo/assets/voice/narrador.wav` y el cartel dice "Un sistema" / "más tarde…".

**Filtros.** Todas las de Fernández (01, 08, 14, 16) son TELÉFONO DE LÍNEA: bandpass 300-3400 Hz + un poco de
saturación (el filtro de altavoz de inmobiliaria-visitas, más angosto). Las demás, sin filtro (en la sala).

**El callback reusa el MISMO audio:** la línea de Fernández de Q4 es la toma final de `01-fernandez` (no se genera de
nuevo). "¿Y lo del BPS?" de Q4 (14) es una toma NUEVA, contenta, distinta de la del final de 08 (inocente, aliviada);
si sale igual, se puede recortar la cola de 08.

**"Yo pensé que vos." dos veces (03 y 04):** dos voces distintas, la MISMA música, como un eco. Que ninguna suene a reto
ni a defensa: los dos lo creían de verdad. Entre una y otra, 0,35 s.

**Pausas que no se tocan:** 0,8 s entre "¿Quién es yo?" (05) y "Depende de quién lo abra." (06); 0,6 s entre el inserto
de "EL OTRO" y "El otro." (09). Si la parte 1 se alarga, se recorta el rótulo de P3 o P4, nunca estas pausas.

| archivo · texto | quién | voz | ~dur | uso |
|---|---|---|---|---|
| 01-fernandez · "Adriana, ¿lo mío no vencía el dieciocho?" | Fernández (teléfono) | Sadachbia | 2,1 s | P1 (el gancho, entra a ~0,2 s) y Q4 (mismo audio) |
| 02-adriana · "¿Lo de Fernández lo presentaste vos?" | Adriana | Autonoe | 1,8 s | P1, tapando el tubo |
| 03-lucas · "Yo pensé que vos." | Lucas | Sadaltager | 0,9 s | P2 |
| 04-belen · "Yo pensé que vos." | Belén | Despina | 0,9 s | P2 |
| 05-adriana · "Acá dice yo. ¿Quién es yo?" | Adriana | Autonoe | 1,9 s | P3 (en pantalla con comillas: "Acá dice "yo". ¿Quién es "yo"?") |
| 06-lucas · "Depende de quién lo abra." | Lucas | Sadaltager | 1,3 s | P3, EL remate, después de la pausa |
| 07-adriana · "Fernández, el recargo lo pagamos nosotros." | Adriana | Autonoe | 2,2 s | P4 |
| 08-fernandez · "¡Gracias, Adriana! ¿Y lo del BPS?" | Fernández (teléfono) | Sadachbia | 1,8 s | P5 |
| 09-adriana · "El otro." | Adriana | Autonoe | 0,7 s | P5, remate del remate |
| 10-narrador · "Un sistema de vencimientos más tarde." | narrador | Rasalgethi | ≤ 2,6 s | cartel |
| 11-adriana · "Fernández: Lucas. El BPS: Belén." | Adriana | Autonoe | 2,0 s | Q1 |
| 12-lucas · "Mío." | Lucas | Sadaltager | 0,4 s | Q2 |
| 13-adriana · "Presentado el quince. Te mando el comprobante." | Adriana | Autonoe | 2,4 s | Q4 |
| 14-fernandez · "¿Y lo del BPS?" | Fernández (teléfono) | Sadachbia | 0,8 s | Q4 |
| 15-adriana · "Belén. El dieciséis." | Adriana | Autonoe | 1,2 s | Q4 |
| 16-fernandez · "¿Y quién me lo presentó?" | Fernández (teléfono) | Sadachbia | 1,1 s | Q5 |
| 17-lucas · "Yo. Lucas." | Lucas | Sadaltager | 0,8 s | Q5 |
| 18-adriana · "Comentá vencimientos y te mando cómo funciona para tu estudio." | Adriana | Autonoe | 3,3 s | cierre (en minúscula en el .txt, como la 16b de parrilla-comanda: en mayúsculas el TTS puede deletrear) |

Total hablado: 89 palabras en archivos (con el 01 reusado en Q4, ~96 en el reel).
Ojo con el STT y la pronunciación: "dieciocho" (no "diez y ocho" separado), "BPS" (be-pe-ese, letra por letra: si
lo lee como palabra, escribir "be pe ese" en el .txt y dejar "BPS" en pantalla), "Fernández" (acento en la a),
"Belén", "dieciséis", "vencimientos" (que no se coma la "n"), "Comentá" (co-men-TÁ). En 05 el "yo" tiene que sonar a
palabra leída (cita), no a "llo" tragado.

Si alguna voz de siempre (Autonoe, Sadaltager, Rasalgethi) no estuviera disponible, no cambiarla por otra: avisar.
