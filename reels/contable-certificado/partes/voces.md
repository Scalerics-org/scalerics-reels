# contable-certificado · voces (Gemini TTS, 2-3 tomas por archivo en partes/tomas/, tonos en partes/lineas.tsv)

Sin Orus. Generar como en `reels/contable-honorarios/partes/` (copiar de ahí `reintentar.sh`, `medir-tomas.sh`,
`procesar.sh`): `TOMAS="a b c" bash partes/reintentar.sh` (lee `partes/lineas.tsv`: id, voz, tono), medir y elegir;
"oyó:" tiene que coincidir con el .txt.

Elenco y voces:
- **Adriana = Autonoe** (la de toda la serie contable).
- **Lucas = Sadaltager** (contable-consultas, contable-quien-presento, contable-honorarios).
- **Gustavo = Algieba** · NUEVO (cliente: dueño de "Limpiezas Gustavo", ~50). Algieba hizo otros personajes con otro registro;
  acá suena siempre como AUDIO DE WHATSAPP (filtro de altavoz), no se reconoce. No
  Enceladus (Marcelo), Sadachbia (Fernández), Algenib (Rubén), Alnilam (Gustavo del corralón). Alternativa: Schedar.
- **Narrador del cartel = Rasalgethi**, toma REUSADA `reels/ya-lo-cargo/assets/voice/narrador.wav` ("Un sistema más
  tarde.", en git). No se genera. Si no aparece o suena distinta, generar `15-narrador` con esa frase y voz.
Si alguna voz de siempre no estuviera disponible, no cambiarla por otra: avisar.

**Filtros.** Todas las de Gustavo (01, 07, 11) son AUDIO DE WHATSAPP: el filtro de altavoz de los audios de Marcelo en
`contable-papeles`/`contable-honorarios` (09-marcelo). Las demás, sin filtro (en la sala).

**Callback con el MISMO audio:** `01-gustavo` entero en P1 y en Q3 (en Q3, si hace falta tiempo, solo desde "¿Me mandás el
certificado del BPS?"). Respuestas: "¡Ya te lo mando!" (02) → "Ya te lo mandé." (10).
**"Lo encontré." son DOS tomas distintas:** 05 aliviada (P3, y la voz se le cae en 06) y 12 divertida (Q4). Que se oiga
la diferencia.

**Pausas que no se tocan:** 0,8 s entre "Lo encontré." (05) y "Venció el dos." (06) (en esa pausa aparece el sello
VENCIDO); 0,5 s de aire después de "Venció el dos." antes del audio de Gustavo (07); 0,3 s entre "Lo encontré." (12) y
"Y no venció." (13).

| archivo · texto | quién | voz | ~dur | uso |
|---|---|---|---|---|
| 01-gustavo · "Adri, hoy cobro lo de la licitación. ¿Me mandás el certificado del BPS?" | Gustavo (audio WA) | Algieba | 3,8 s | P1 (el gancho, entra a ~0,15 s) y Q3 (mismo audio) |
| 02-adriana · "¡Ya te lo mando!" | Adriana | Autonoe | 0,9 s | P1 |
| 03-adriana · "Lucas, ¿el certificado de Gustavo?" | Adriana | Autonoe | 1,6 s | P2 |
| 04-lucas · "En el mail. O en la carpeta. O en el celular." | Lucas | Sadaltager | 2,6 s | P2 (cada opción con su inserto) |
| 05-adriana · "Lo encontré." | Adriana | Autonoe | 0,7 s | P3 |
| 06-adriana · "Venció el dos." | Adriana | Autonoe | 0,9 s | P3, EL remate |
| 07-gustavo · "¡Dale, Adri! Ya estoy en la ventanilla." | Gustavo (audio WA) | Algieba | 2,0 s | P3, remate del remate |
| 08-lucas · "Lo de Gustavo vence en diez días." | Lucas | Sadaltager | 1,6 s | Q1 |
| 09-adriana · "Dale, renovalo vos. Está todo listo." | Adriana | Autonoe | 1,5 s | Q1 |
| 10-adriana · "Ya te lo mandé." | Adriana | Autonoe | 0,9 s | Q3 |
| 11-gustavo · "¡Cobré, Adri! ¿Cómo hiciste?" | Gustavo (audio WA) | Algieba | 1,6 s | Q4 |
| 12-adriana · "Lo encontré." | Adriana | Autonoe | 0,7 s | Q4 (callback, divertida) |
| 13-lucas · "Y no venció." | Lucas | Sadaltager | 0,7 s | Q4, remate |
| 14-adriana · "Comentá certificado y te mando cómo funciona para tu estudio." | Adriana | Autonoe | 3,3 s | cierre (en minúscula en el .txt; en pantalla CERTIFICADO) |

Total: 69 palabras en archivos; con el 01 reusado, 82 en el reel (más la frase del cartel).

**STT y pronunciación:** "BPS" letra por letra (be-pe-ese; si lo lee como palabra, poner "be pe ese" en el .txt y dejar
"BPS" en pantalla); "licitación"; "Gustavo" (gus-TA-vo); "Venció" con acento al final; "mandé" (pasado, que no
suene "mande"); "Renovalo" (re-NO-va-lo); "Comentá" (co-men-TÁ). STT: "Adri" puede salir "Andy"; vale por la burbuja.
