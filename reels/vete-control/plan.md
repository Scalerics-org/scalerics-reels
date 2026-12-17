# vete-control · plan · VETERINARIAS, dolor + solución (3D real), ~43,4 s

**De qué trata.** Jueves de controles en "Veterinaria Inés", 10:00: la mesa de acero vacía, Inés con el otoscopio en la
mano mirando la puerta, Bruno con la agenda de papel "CONTROLES · JUEVES". **"¿Coco?" / "No vino." / "¿Pancho?" / "No
vino." / "¿Luna?" / "Tampoco."** (tres tachones, "Vinieron: 0 de 6"). Chip "Tres semanas después.": Gerardo (el papá de
Coco, de `vete-guarderia`) entra con Coco en brazos; Coco se rasca la oreja con la pata de atrás. **"Doctora, volvió lo
del oído." / "¿Y las gotas?" / "Las dejé. Se le veía bien."** / pausa, Coco se rasca / **"Se le veía."** Push-in a la
agenda del mes: 22 controles, vinieron 6, 16 × $ 900 = $ 14.400. Remate del remate: Inés le da otro frasco, **"Gotas
hasta el control del jueves. Aunque lo veas bien." / "¿Y si se le ve bien, no vengo?" / "Venís."**, y Bruno anota "Coco ·
control · 10:00" en la agenda del jueves siguiente y, ya que está, le pone la cruz; Inés lo mira; él se encoge de
hombros. Cartel **"Una automatización más tarde…"**. Parte 2: la consulta del jueves 26/11, la misma frase y la misma
pregunta, pero Bruno toca la tablet: **"Ya tenés turno."** y al celular de Gerardo le llega la indicación con el control
para reservar ("Control reservado ✓ · Jueves 3/12 · 10:00"). Domingo 21:00, Gerardo va a guardar el frasco en el cajón y
le llega "¿Cómo sigue Coco?" [Bien] [Igual] [Peor]; toca Bien y le contesta "Seguí con las gotas hasta el jueves, aunque
lo veas bien": **"Dale, Coco. Hasta el jueves."** Lunes, el panel de Inés: Pancho "Peor", Luna "Sin reservar" en "Para
llamar"; Inés llama: **"Hola. ¿Pancho está peor? Traelo hoy."** Jueves 10:00, el encuadre del cuadro 0 con la mesa
ocupada: **"¿Coco?" / "Llegó." / "¿Pancho?" / "Vino el lunes."**; Inés mira el oído con el otoscopio: **"Ahora sí. Está
bien." / "Se le veía."** (Gerardo, orgulloso). Cierre: Inés a cámara: **"Comentá CONTROL y te mando cómo funciona para
tu veterinaria."**

- **Producto: automatización de controles y seguimiento** (NO es agente de IA y no se lo llama así, ni "bot"). Al
  terminar la consulta, un toque en la tablet le manda al dueño por WhatsApp la indicación y el control con botón para
  reservar; a los días le llega "¿Cómo sigue X?" con Bien / Igual / Peor y el recordatorio de seguir el tratamiento; los
  que no reservaron o respondieron "Peor" aparecen en un panel ("Para llamar") para que la veterinaria los llame. Se
  nombra en el cartel ("Una automatización más tarde…"), en el remitente del WhatsApp ("Veterinaria Inés"), en la línea
  chica final y en `descripcion.txt`. El cartel no dice "Scalerics".
- **Estructura:** parte 1 19,0 s + cartel 2,2 s + parte 2 18,8 s + cierre 3,4 s = **~43,4 s**; solución + cierre 22,2 s
  (**51,2 %**; con el cartel, 56 %). **Si la parte 1 se alarga** (las tomas reales suelen salir +2-4 s): primero P3 baja
  a 1,2 s (un solo rótulo de dos renglones sobre la agenda); después la regla de tres se pega sin aire (0,2 s entre
  réplicas); después el rótulo "Vinieron: 0 de 6" va sobre el tercer tachón, no en un beat aparte. **Nunca tocar:** la
  pausa antes de "Se le veía." (≥ 0,6 s), la pausa entre "Venís." y la cruz de Bruno (≥ 0,5 s) ni el inserto de la cruz
  (≥ 1,2 s). **Si la parte 2 se alarga:** Q3 pierde la fila de Luna (queda "Para llamar: 1"), Q2 baja a 3,4 s. Si la
  solución queda debajo del 50 %, se saca P3 entero y el rótulo de la plata va sobre el plano de la mesa en P2.
- **Ninguna escena fija de más de 3 s:** cada beat tiene un corte, un inserto o un cambio fuerte (columna Cámara).
- **Nadie queda mal parado.** Gerardo es el bonachón de `vete-guarderia`: corta las gotas de buena fe, "se le veía
  bien", y en la parte 2 cumple encantado. Inés es seca contra la situación ("Se le veía.", "Venís."), nunca contra él:
  le habla mirándolo a los ojos, con paciencia. Bruno no es vago: anota el control como siempre y la cruz es su
  experiencia hablando. El chiste es contra el "volvé en una semana" que depende de la memoria del dueño.
- **Cuidado médico** (ver `fuentes.md`): lo único clínico es que la otitis lleva control y que las gotas no se cortan
  porque se ve bien (MSD, Banfield, AMC, VCA). No se nombra ninguna droga ni marca; "2 veces por día" es la indicación
  del caso de Coco en pantalla, no un consejo. Coco vuelve rascándose (no "grave") y termina bien. Nada de dramas.
- **Proyecto 3D: copia de `reels/vete-guarderia`** (gen.mjs, tres.js, personajes con Inés, Bruno, Gerardo; `perro.js`
  con Coco y Pancho; tablet en atril, `crearCelular`, insertos, globos, rótulos, chips, tarjetas, time card, partes/*.sh).
  **El consultorio sale de `reels/vete-historia/assets/tres.js`** (mesa de acero con goma crema, mesada con pileta,
  azulejo verde `#365f28`, pared navy, puerta a la sala de espera): traer ese set. La cocina del domingo es la de
  `vete-racion` (cocina navy claro) con un cajón que se abre. **Se sacan** de la copia: la guardería con los caniles, las
  pizarritas de tiza, el gorro de Navidad, los fuegos, la bolsa de ración, Walter y Simón (que nada recuerde a
  guarderia).

## Voces (Gemini TTS; tonos en `partes/lineas.tsv`)
Inés = **Sulafat** · Bruno = **Schedar** · Gerardo (papá de Coco) = **Zubenelgenubi** (el de `vete-guarderia`) · cartel =
**Rasalgethi**, audio REUSADO de `reels/contable-papeles/assets/voice/narrador.wav` ("Una automatización más tarde.",
2,12 s; mismo texto). No se genera. Coco y Pancho no hablan (ladrido corto real de `assets/sfx`).

| id | quién | voz | texto | dónde |
|---|---|---|---|---|
| 01-ines | Inés | Sulafat | ¿Coco? | P1 y **Q4 (mismo audio)** |
| 02-bruno | Bruno | Schedar | No vino. | P1 |
| 03-ines | Inés | Sulafat | ¿Pancho? | P1 y **Q4 (mismo audio)** |
| 04-bruno | Bruno | Schedar | No vino. | P1 (otra toma, más plana) |
| 05-ines | Inés | Sulafat | ¿Luna? | P1 |
| 06-bruno | Bruno | Schedar | Tampoco. | P1 |
| 07-gerardo | Gerardo | Zubenelgenubi | Doctora, volvió lo del oído. | P2 |
| 08-ines | Inés | Sulafat | ¿Y las gotas? | P2 |
| 09-gerardo | Gerardo | Zubenelgenubi | Las dejé. Se le veía bien. | P2 |
| 10-ines | Inés | Sulafat | Se le veía. | P2 (tras pausa ≥ 0,6 s) |
| 11-ines | Inés | Sulafat | Gotas hasta el control del jueves. Aunque lo veas bien. | P4 y **Q1 (mismo audio)** |
| 12-gerardo | Gerardo | Zubenelgenubi | ¿Y si se le ve bien, no vengo? | P4 y **Q1 (mismo audio)** |
| 13-ines | Inés | Sulafat | Venís. | P4 |
| 14-narrador | Narrador | Rasalgethi | Una automatización más tarde. | cartel (REUSAR, no generar) |
| 15-bruno | Bruno | Schedar | Ya tenés turno. | Q1 |
| 16-gerardo | Gerardo | Zubenelgenubi | Dale, Coco. Hasta el jueves. | Q2 |
| 17-ines | Inés | Sulafat | Hola. ¿Pancho está peor? Traelo hoy. | Q3 (al teléfono, sin filtro: se la ve) |
| 18-bruno | Bruno | Schedar | Llegó. | Q4 |
| 19-bruno | Bruno | Schedar | Vino el lunes. | Q4 |
| 20-ines | Inés | Sulafat | Ahora sí. Está bien. | Q4 |
| 21-gerardo | Gerardo | Zubenelgenubi | Se le veía. | Q4 |
| 22-ines | Inés | Sulafat | Comentá CONTROL y te mando cómo funciona para tu veterinaria. | cierre |

Palabras habladas: parte 1 ~38 · cartel 3 (reusado) · parte 2 + cierre ~33 nuevas + 16 reusadas. **21 tomas a generar.**
Speech-to-Text: cada toma se mide UNA vez con `partes/medir-tomas.sh` (queda en `partes/rec/medidas.tsv`); los revisores
leen ese archivo.

**Callbacks** (la frase idéntica, otra respuesta):
- "¿Coco?" / "¿Pancho?" (01, 03): P1 → "No vino." / "No vino." / Q4 → "Llegó." / "Vino el lunes."
- "Gotas hasta el control del jueves. Aunque lo veas bien." + "¿Y si se le ve bien, no vengo?" (11, 12): P4 → "Venís." y
  la cruz anticipada / Q1 → "Ya tenés turno." y el WhatsApp con el control reservado.
- "Se le veía.": P2 Inés, irónica (no estaba bien) / Q4 Gerardo, orgulloso (ahora sí está bien).
- La agenda de papel con cruces (P1, P3, P4) / la agenda en la tablet (Q4) y Bruno tira la de papel al cajón.
- El frasco de gotas: Gerardo lo deja (P2, contado) / lo va a guardar en el cajón y la mano vuelve (Q2).

## Personajes y poses
- **Inés = `ELENCO.ines`** con ambo y estetoscopio, **otoscopio** en la mano (objeto nuevo). P1: de pie junto a la mesa,
  `esperanza` → `resignado` en "Tampoco.", baja el otoscopio. P2: `neutra`, mira a Coco, `incredula` suave y plana en
  "Se le veía.". P4: le da el frasco con las dos manos, `concentrada`; "Venís." `neutra` firme; mira a Bruno de reojo.
  Q3: sentada al escritorio, tablet, celular a la oreja, `concentrada`. Q4: otoscopio en la oreja de Coco, `sonrisa`;
  mira de reojo a Gerardo en "Se le veía.". Cierre: a cámara, `sonrisa`.
- **Bruno = `ELENCO.bruno`** (chaqueta navy de la veterinaria, sin gorro). P1: en la puerta, agenda de papel en una mano,
  birome en la otra, tacha. P4: inclinado en el escritorio sobre la agenda, escribe y pone la cruz; se encoge de hombros.
  Q1, Q4: la tablet en la mano, `sonrisa` chica. Q4: tira la agenda de papel al cajón del escritorio.
- **Gerardo = `ELENCO.gerardo`** (camisa crema de manga corta, canoso, bigote gris). P2: entra con Coco en brazos, lo
  apoya en la mesa; `sonrisa` bonachona en "Se le veía bien.". P4: recibe el frasco, `esperanza` en la pregunta. Q1: lo
  mismo; el celular le vibra en el bolsillo de la camisa. Q2: en su cocina, de noche (camisa igual), cajón abierto, frasco
  en la mano, `resignado` con humor. Q4: `feliz`, pecho inflado en "Se le veía.".
- **Coco = `crearPerro(PERROS.coco)`** (blanco chico, collar verde): P2 se rasca la oreja derecha con la pata de atrás
  (ciclo de 0,5 s, 2-3 veces) y sacude la cabeza chiquito (orejas que flamean ±15°), función pura de t; Q2 se sienta en
  la cocina mirando el frasco; Q4 quieto en la mesa, mueve la cola, ladrido corto contento. Nada de espuma ni sacudida
  de cuerpo entero (eso fue `vete-turno-bano`).
- **Pancho** no aparece en 3D: solo su nombre en la agenda, en el panel y en la llamada de Inés (ya vino el lunes).

## Planos, objetos e insertos por beat
| beat | cámara | 3D | capa plana |
|---|---|---|---|
| **P1** 0-4,6 | Plano general del consultorio desde atrás de la mesa hacia la puerta: la **mesa de acero vacía** en primer término (la mitad de abajo), Inés a la izquierda con el otoscopio, Bruno en la puerta con la agenda (derecha). Contraplano corto de Bruno en cada "No vino." con **inserto de la agenda** (0,6 s, la birome tacha el renglón); vuelta a Inés que baja el otoscopio. | Consultorio de vete-historia. Agenda de papel tamaño A4 en tabla con clip (tapa navy), birome. Otoscopio (mango negro, cabeza crema con cono). | "VETERINARIAS" ≥ 130 px y chip "Jueves, 10:00. Controles." desde el cuadro 0. Burbujas ≥ 44 px. Rótulo rojo apagado con guía a la agenda: "Vinieron: 0 de 6". Agenda a mano (Caveat o similar, navy sobre crema): "CONTROLES · JUEVES" · "10:00 Coco · oído" · "10:20 Pancho · piel" · "10:40 Luna · puntos" · "11:00 Negro" · "11:20 Lola" · "11:40 Simón", tachados de a uno. |
| **P2** 4,6-10,4 | Chip "Tres semanas después."; campanita; plano medio: Gerardo entra y apoya a Coco en la mesa (1,2 s); **primer plano de Coco** rascándose la oreja con la pata de atrás (≥ 50 % del cuadro, 1,0 s); plano de dos Gerardo-Inés en el diálogo; pausa en primer plano de Coco que se rasca de nuevo; primer plano de Inés: "Se le veía.". | Coco en la mesa. Gerardo. | Burbujas. Sin rótulo. |
| **P3** 10,4-12,2 | Push-in a la **agenda del mes** en el escritorio (≥ 60 %), páginas con cruces una abajo de otra; los rótulos entran de a uno. | Agenda abierta (dos páginas), aro de mate. | Rótulos rojo apagado: "Controles del mes: 22 · vinieron 6" / "16 sin control · 16 × $ 900 = $ 14.400" (dos renglones, ≥ 1,2 s). Chip chico a Coco (vuelta a la mesa 0,4 s): "Coco: de nuevo a empezar". |
| **P4** 12,2-19,0 | Plano de dos: Inés le da el frasco a Gerardo (1,6 s, el frasco en primer término, grande); Gerardo con el frasco: la pregunta; primer plano de Inés: "Venís."; pausa; **inserto de la agenda del jueves siguiente** (≥ 60 %, 1,4 s): la mano de Bruno escribe "10:00 Coco · control" y, sin pausa, la cruz; plano de Bruno levantando la vista, Inés lo mira, él se encoge de hombros. Stinger. | Frasco de gotas: blanco con tapa gotero crema, etiqueta crema con huella verde y "COCO · OÍDO · 2 por día" a mano (sin marca). | Burbujas. La escritura y la cruz en textura de canvas que cambia por t. |
| **Cartel** 19,0-21,2 | - | - | Time card verde con manchas y burbujas: "Una automatización" / "más tarde…" (la de vete-guarderia con otro texto; nunca "Scalerics"). |
| **Q1** 21,2-26,4 | Chip "Jueves 26/11, 18:00. Consulta."; el plano de dos de P4 (mismo encuadre), pero Bruno al lado con la tablet; en la pregunta, push-in a la tablet: Bruno toca "Enviar indicaciones y control" (0,6 s); el celular vibra en el bolsillo de Gerardo; **inserto del celular ≥ 60 %** (2,2 s). | Tablet. Celular de Gerardo (funda crema). | **WhatsApp genérico, remitente "Veterinaria Inés"**: "Coco · Gotas en el oído, 2 veces por día, hasta el control (aunque lo veas bien)" · "Control: jueves 3/12 · 10:00" · botones [Reservar] [Otro horario] · toca Reservar → tarjeta verde "Control reservado ✓ · Jueves 3/12 · 10:00". Rótulo verde: "Sale de la consulta con el control reservado". |
| **Q2** 26,4-30,4 | Chip "Domingo, 21:00."; la cocina de Gerardo de noche: él abre el cajón con el frasco en la mano (0,8 s); vibra el celular sobre la mesada; **inserto ≥ 60 %** (1,6 s): la pregunta, el toque en Bien y la respuesta; plano medio: la mano vuelve con el frasco, Coco se sienta; "Dale, Coco. Hasta el jueves.". | Cocina de vete-racion (navy claro) con cajón que se abre. Celular. | "Veterinaria Inés · ¿Cómo sigue Coco?" [Bien] [Igual] [Peor] · toca Bien → "¡Qué bueno! Seguí con las gotas hasta el jueves, aunque lo veas bien. Te esperamos 10:00." Rótulo verde: "A los días le pregunta cómo sigue". |
| **Q3** 30,4-34,0 | Chip "Lunes."; push-in a la tablet en el escritorio de Inés hasta ≥ 60 % (1,6 s); Inés toca "Llamar" en Pancho; plano medio de Inés con el celular a la oreja (1,6 s). | Tablet en atril. Celular de Inés. | **Panel "Controles · esta semana · 6"**: "Coco · Reservado ✓ · Bien" (verde) · "Pancho · Reservado ✓ · Peor" (rojo apagado) · "Luna · Sin reservar" (gris) · arriba "Para llamar: 2" con botón [Llamar] en Pancho y Luna. Rótulo verde: "Los que no reservaron o están peor, para llamar". |
| **Q4** 34,0-40,0 | Chip "Jueves, 10:00. Controles."; EL MISMO encuadre del cuadro 0, pero con Coco en la mesa y Gerardo al lado (1,2 s); contraplano de Bruno con la tablet en "Llegó." / "Vino el lunes."; primer plano: Inés mira el oído de Coco con el otoscopio, Coco quieto, cola (1,4 s); plano de dos: "Ahora sí. Está bien." / "Se le veía."; Bruno tira la agenda de papel al cajón (0,6 s). | Otoscopio, tablet, agenda de papel, cajón del escritorio. | Contador verde: "Controles del mes: 6 → 20 de 22" (el 6 gira y queda 20). Burbujas. |
| **Cierre** 40,0-43,4 | Inés a cámara, plano medio, en el consultorio; Coco en la mesa, la tablet en atril con el panel verde. | Consultorio. | Tarjeta "Comentá" / "CONTROL" (recuadro verde) / "y te mando cómo funciona para tu veterinaria" desde "Comentá" · el último segundo, línea chica "El control y el seguimiento, automáticos" / "scalerics.com" en verde. |

## Objetos nuevos (que no se confundan con otra cosa)
- **Otoscopio**: mango cilíndrico negro con estrías, cabeza crema con el cono negro chico adelante. ¿Se confunde con una
  linterna? No si el cono va adelante y la sostiene a la altura de la oreja (Q4) o en la mano en alto (P1).
- **Frasco de gotas para el oído**: chico, blanco, tapa gotero crema, etiqueta crema con huella verde y texto a mano; sin
  marca ni droga.
- **Agenda de papel de controles** en tabla con clip, renglones a mano y cruces de birome (textura por t). **Agenda del
  mes** abierta en el escritorio con aro de mate.
- **Cajón del escritorio** que se abre (Q4) y **cajón de la cocina** (Q2).
- Se reutiliza: consultorio (vete-historia), cocina (vete-racion), tablet en atril, celulares e insertos, `chip`, globos,
  rótulos con guía, tarjetas, time card.

## Interfaz: textos exactos y números coherentes
- Lexend, textos ≥ 36 px en el cuadro final (≥ 44 px los que cuentan el chiste); números en mono. Rojo apagado `#c7655b`
  SOLO para el problema ("Vinieron: 0 de 6", el rótulo de la plata, "Peor"); verde `#5ce611` para lo resuelto (✓,
  Reservado, Bien, el contador final, CONTROL). Chat genérico: burbujas navy con texto crema (veterinaria), botones crema
  con borde verde, sin colores ni logo de ninguna app. Un rótulo por vez, ≥ 1,2 s, sin pisar burbujas ni caras.
- Textos (copiar tal cual):
  1. Cuadro 0: "VETERINARIAS" · chip "Jueves, 10:00. Controles." · agenda "CONTROLES · JUEVES" · "10:00 Coco · oído" ·
     "10:20 Pancho · piel" · "10:40 Luna · puntos" · "11:00 Negro" · "11:20 Lola" · "11:40 Simón" · rótulo "Vinieron: 0 de 6"
  2. P2: chip "Tres semanas después."
  3. P3: "Controles del mes: 22 · vinieron 6" / "16 sin control · 16 × $ 900 = $ 14.400" · "Coco: de nuevo a empezar"
  4. P4: frasco "COCO · OÍDO · 2 por día" · agenda "10:00 Coco · control" + la cruz
  5. Cartel: "Una automatización" / "más tarde…"
  6. Q1: chip "Jueves 26/11, 18:00. Consulta." · tablet "Enviar indicaciones y control" · WhatsApp "Veterinaria Inés" ·
     "Coco · Gotas en el oído, 2 veces por día, hasta el control (aunque lo veas bien)" · "Control: jueves 3/12 · 10:00" ·
     "Reservar" "Otro horario" · "Control reservado ✓ · Jueves 3/12 · 10:00" · rótulo "Sale de la consulta con el
     control reservado"
  7. Q2: chip "Domingo, 21:00." · "¿Cómo sigue Coco?" · "Bien" "Igual" "Peor" · "¡Qué bueno! Seguí con las gotas hasta el
     jueves, aunque lo veas bien. Te esperamos 10:00." · rótulo "A los días le pregunta cómo sigue"
  8. Q3: chip "Lunes." · "Controles · esta semana · 6" · "Para llamar: 2" · "Coco · Reservado ✓ · Bien" · "Pancho ·
     Reservado ✓ · Peor" · "Luna · Sin reservar" · "Llamar" · rótulo "Los que no reservaron o están peor, para llamar"
  9. Q4: chip "Jueves, 10:00. Controles." · contador "Controles del mes: 6 → 20 de 22"
  10. Cierre: "Comentá" / "CONTROL" / "y te mando cómo funciona para tu veterinaria" · "El control y el seguimiento,
      automáticos" / "scalerics.com"
- Números idénticos en todas partes: 6 controles el jueves (0 vinieron en la parte 1) · mes: 22 indicados, 6 hechos, 16
  sin control · $ 900 el control · 16 × $ 900 = $ 14.400 · parte 2: consulta jueves 26/11 18:00, control jueves 3/12
  10:00 (en 2026 el 3/12 es jueves), "¿Cómo sigue?" el domingo 29/11, Pancho vino el lunes 30/11 · "Para llamar: 2"
  (Pancho y Luna) · contador final 6 → 20 de 22.

## SFX (de `assets/sfx`; techo -31 LUFS por efecto, voz ≥ 6 LU arriba)
- P1: `pop` (título, chip, burbujas), birome tachando (`k-tick-1` o uno real de escritura CC0, a anotar en
  `fuentes.md`), `k-tick-2` en el rótulo.
- P2: `campanita` (puerta), rascado de pata (tela/pelo: `k-cloth_1` corto), sacudida de orejas suave (flap real CC0 si
  falta; nunca sintetizado), nada en la pausa antes de "Se le veía.".
- P3: `paper` / `k-tick-2` por renglón del rótulo, `whoosh-short` en el push-in.
- P4: el frasco en la mano (`k-plastico`), birome escribiendo y la cruz (más rápida), la música baja 0,5 s antes de
  "Venís." y se corta seca en el stinger.
- Cartel: `whoosh` + `pop` por palabra.
- Q1: `click-soft` (Enviar, Reservar), `notification`, `ding` en "Control reservado ✓". Q2: cajón que se abre
  (madera, real CC0 si falta), `notification`, `click-soft` (Bien), `ding`; el cajón que se cierra. Q3: `click-soft`
  (Llamar), tono de llamada corto. Q4: `campanita`, ladrido corto contento de Coco (`ladrido-*` de la carpeta, el más
  chico), `k-tick-1` en el contador y `ding` en el 20, el cajón del escritorio que se cierra con la agenda. Cierre: `pop`.
- Música: `bgm/pizzicato.wav` en la parte 1, baja en las pausas y se corta seca en el stinger; vuelve en la parte 2
  hasta el cierre.

## Portada (propuesta)
Cuadro limpio de P2 (LIMPIO=1, t ≈ 7,6): Inés, Gerardo y Coco en la mesa de acero rascándose la oreja con la pata,
llenando la mitad de arriba. `chica` "Tres semanas después." · `grande` "¿Y las gotas?" · `sello` "VETERINARIAS". Fondo
navy `#0b1220`, velo "11,18,32", acento y sello `#5ce611` (copia del `portada.json` de `anotamelo`). Alternativa:
`grande` "No vino." sobre el cuadro 0 (pero ahí la mesa está vacía: menos dolor a la vista).

## Riesgos para el constructor
- **Coco rascándose con la pata de atrás:** es la imagen del dolor (y la portada). La pata no puede atravesar la oreja
  ni la cabeza; mejor la pata trasera derecha hacia la mejilla con la cabeza ladeada hacia ella. Si `perro.js` no tiene
  articulación para eso, sumarla (función pura de t). Probar primero este cuadro.
- **Coco es chico (escala 0,62)**: en la mesa de acero tiene que leerse grande; primeros planos con la cámara baja.
- **La cruz anticipada de Bruno** (P4) es el remate del remate y tiene que leerse muda: inserto grande, letra legible,
  la cruz roja apagada sobre "Coco · control" justo después de escribirlo, sin corte entre las dos cosas.
- **El consultorio viene de vete-historia y la cocina de vete-racion**: traer solo lo necesario, sin la playa ni la
  guardería de vete-guarderia (sacar caniles, pizarritas, gorro de Navidad, fuegos, Walter, Simón).
- **Continuidad:** el frasco (P4 en mano de Gerardo, Q1 lo mismo, Q2 en la cocina), la agenda de papel (P1-P4; en Q4
  se va al cajón), Bruno sin gorro, Gerardo con la misma camisa en los dos jueves y en la cocina (Q2 es de noche: luz
  cálida baja por la ventana).
- **STT ("oyó:"):** "Coco", "Pancho", "Luna", "Venís.", "Llegó.", "Tampoco." son cortas; verificarlas. "$ 900",
  "$ 14.400", "22", "20 de 22" no se dicen en voz, solo en pantalla.
- **Q1-Q3 tienen mucha interfaz:** cada inserto ≥ 1,4 s y textos grandes; si no se llega, sacar el "Te esperamos 10:00."
  de la respuesta en Q2.
