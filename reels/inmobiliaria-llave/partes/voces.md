# inmobiliaria-llave · voces (Gemini TTS, tomas en partes/tomas/, tonos en partes/lineas.tsv)

Sin Orus. Las de siempre de Silvana Propiedades (que la gente las reconozca): **Silvana = Erinome** (visitas, disponible,
busqueda, alquileres) · **Diego = Achird** · **Romina = Pulcherrima** (inmobiliaria-visitas) · **Ana (inquilina, ~32,
el modelo `ella` de visitas/disponible; primera vez que habla) = Sulafat** (fallback **Aoede** no: es Marta; fallback
**Leda** solo si Sulafat sale aniñada) · **Ramón (portero, ~65, NUEVO) = Zubenelgenubi** (fallback **Schedar**; no usar
Charon = don Alberto, Sadaltager = Héctor, Algenib = Rubén) · narrador del cartel = **Rasalgethi**, toma REUSADA:
`reels/inmobiliaria-busqueda/assets/voice/narrador.wav` ("Un sistema más tarde.", la misma de `reels/ya-lo-cargo`). No se
genera. Martín no habla.

| archivo | quién | línea (lo que se oye) | burbuja | tono |
|---|---|---|---|---|
| 01-ana | Ana | ¿Y la llave? | ¿Y la [llave?] | amable, con un poco de apuro, sin enojo. Sirve en P1 y Q3. |
| 02-diego | Diego | La tiene Romina. Ya viene. | La tiene Romina. / Ya [viene.] | sonrisa profesional, tranquilizador. En Q1 se usa SOLO "La tiene Romina." (cortar en el silencio entre frases). |
| 03-romina | Romina | Tengo una que dice "pe, ce". | Tengo una que dice [«P. C.»] | concentrada, deletrea leyendo la etiqueta. El .txt dice "pe, ce" para que el TTS lo deletree; la burbuja dice «P. C.». |
| 04-diego | Diego (altavoz) | ¡Esa! | ¡[Esa!] | aliviado, corto. Filtro de altavoz. |
| 05-romina | Romina | ¿Punta Carretas o Paso Carrasco? | ¿Punta Carretas / o [Paso Carrasco?] | duda de verdad, sin chiste en la voz; las dos opciones separadas. |
| 06-ana | Ana | Tenemos otra a las once. | Tenemos otra / a las [once.] | amable, disculpándose, sin reproche. |
| 07-romina | Romina | ¡Llegué! ¿Y ellos? | ¡Llegué! / ¿Y [ellos?] | agitada, triunfal, después mira alrededor. |
| 08-diego | Diego | Se fueron. | Se [fueron.] | constatando, sin drama. |
| 09-romina | Romina | ¿Les mostraste algo? | ¿Les mostraste / [algo?] | esperanza de colega. Sirve en P4 y Q4. |
| 10-diego | Diego | La puerta. | La [puerta.] | EL REMATE: seco, deadpan, sin enojo ni tristeza. |
| 11-ramon | Ramón | ¿Para el cuatro A? Yo tengo copia. | ¿Para el 4A? / Yo tengo [copia.] | bonachón, servicial, no sabe nada. El .txt dice "cuatro A"; la burbuja "4A". |
| 13-romina | Romina | Dice Punta Carretas. Entero. | Dice «Punta Carretas». / [Entero.] | contenta, un poco burlona consigo misma; pausita antes de "Entero.". |
| 14-diego | Diego | Acá. | [Acá.] | canchero, una palabra. |
| 15-diego | Diego | Todo. El lunes firman. | Todo. / El lunes [firman.] | contento, media sonrisa, pausita después de "Todo.". |
| 16-silvana | Silvana | Comentá LLAVES y te mando cómo funciona para tu inmobiliaria. | (tarjeta) | a cámara, de colega a colega. Si pasa de 3,4 s, atempo 1,06-1,1. |

(No hay 12: el cartel es la toma reusada.)

**Callbacks con el MISMO audio** (la frase idéntica, otra respuesta):
- `01-ana` "¿Y la llave?": P1 y Q3. Respuestas: "La tiene Romina. Ya viene." → "Acá."
- `02-diego` "La tiene Romina.": P1 (con "Ya viene.") y Q1 (solo la primera frase, leyendo la agenda).
- `09-romina` "¿Les mostraste algo?": P4 y Q4. Respuestas: "La puerta." → "Todo. El lunes firman."

**Lo más importante de las tomas:**
- `10-diego` "La puerta." es el remate: seco y amable. Si sale triste, enojado o con risa, regenerar. Antes va la pausa de
  ~0,6 s con la música baja.
- `03-romina`: que se oiga "pe, ce" deletreado (no "pece" ni "Punta Carretas"). Si el TTS no lo deletrea, probar el
  .txt "Tengo una que dice: pe. ce." (con puntos). Vale por la burbuja si el STT no lo agarra.
- `05-romina`: "Paso Carrasco" bien claro (no "paso a Carrasco").
- `11-ramon`: "cuatro A" claro; la burbuja dice "4A".
- "mostraste", "comentá": voseo (comentá con acento en la a).

**Filtros:** `04-diego` por el altavoz del celular de Romina (filtro de altavoz, como `g1` de inmobiliaria-visitas). El resto
en cuadro, sin filtro.

Burbujas y textos SIN voz (solo pop o tic): las etiquetas del llavero, los chips, los rótulos ("Romina: en Carrasco",
"Martín y Ana · se mudan el 1°", "11:40 · alquilaron el de las once", "Comisión de este alquiler: $ 32.000", "Copias de la
llave del 4A: 3 · anotadas: 0"), la agenda, el aviso a Romina, el registro de la tablet, el panel, la tarjeta del
cierre. Se tiene que entender sin sonido.
