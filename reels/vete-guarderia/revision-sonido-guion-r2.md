# vete-guarderia · revisión de SONIDO Y RITMO + GUION Y DATOS · ronda 2

Revisor independiente. Revisé todo de cero sobre `renders/vete-guarderia-final.mp4` (48,77 s, 1080x1920, 30 fps, AAC
48 kHz) y `assets/audio/` (mezcla, stem-voz, stem-resto y ganancia, todos de las 05:50). Herramientas: ffmpeg (ebur128
con peak=true, astats, silencedetect), `medir.py`, `medir-sfx.py` (sobre la mezcla y sobre el mp4), momentánea del resto
por tramos de 0,5 s, integrado de cada línea, onsets de la voz al centésimo, hojas cada 0,25 s, tiras a 15 fps,
cuadros a resolución completa, STT de Google **sin sesgo** (es-UY, es-AR, es-ES, es-US latest_short) y contorno de
f0, energía y centroide en las tomas dudosas. No edité nada salvo este informe.

**Veredicto: sin defectos de gravedad alta ni media.** Todo lo que marcaron los informes r1 de sonido y de guion está
resuelto (detalle al final). Quedan observaciones bajas.

## Medidas (cumple)
| | medido | meta |
|---|---|---|
| Integrado final | **-14,1 LUFS** | -14 |
| True peak | **-3,0 dBTP** (astats: pico -3,04 dBFS, 2 muestras, flat factor 0) | ≤ -1,5, sin clipping |
| LRA | 6,7 LU · PLR ~11 dB (r1 subió el limitador: ya no suena aplastado) | |
| Voz sobre el resto, por tramos de 0,5 s (ventanas pareadas) | mínimo **13,8 LU**, mediana 28,2 (criterio viejo: 13,2) | ≥ 6 LU |
| Máximo sin voz (`medir-sfx.py` sobre el mp4) | **-32,0 LUFS** (sobre mezcla.wav, -31,8) | techo -31 |
| Resto, momentánea máxima en todo el reel (incluso debajo de la voz) | -31,1 (46,0 s, aullido + fuegos bajo "Comentá") | -31 |
| Silencio digital ≥ 0,25 s por debajo de -50 dB | ninguno | |

- **Los stems coinciden con el render:** la mezcla de `assets/audio/mezcla.wav` correlaciona 0,9997 con el audio del mp4
  (desfase 0, todos los tramos de 4 s entre 0,9994 y 0,9999). La envolvente de stem-voz correlaciona 0,998 con la de la mezcla.
- **Integrado por línea (stem-voz con la ganancia final):** entre -11,4 y -15,0 LUFS. "Viene." quedó en -11,4 (la más fuerte;
  en r1 era la más baja). "¿Hasta cuándo?" -15,0 y "¿Y Coco?" de Walter -14,9 son las más bajas, pero están dentro del rango normal.
- **Pausas** (de los onsets de la voz): antes de "Viene." **0,66 s** (8,67 → 9,33). Antes de "Reservado." **1,58 s**
  (18,47 → 20,05), con el borrado en 18,84 y la tiza en 19,29 a -33 LUFS momentánea (en r1 medía -40). Se oyen.
- **Ningún plano pasa los 3 s sin cambio.** Los más largos: Q3 Walter 32,01-34,69 (2,7 s, entra el globo), Q5 chat
  41,33-43,86 (2,5 s, cae "Nueva reserva" en 42,41), Q1 OTS 24,29-26,76 (2,5 s), P4 chat 11,93-14,10 (2,2 s).
- **Burbujas sincronizadas** con los arranques que medí: "Bruno, guardame…" aparece en 24,43 con la voz en 24,40,
  "Ese está vacío." en ~6,0 con la voz en 6,07 y "Viene." entre 9,25 y 9,5 con la voz en 9,33. "Reservado." (20,05 y
  43,94), "¿Y Coco?" (38,42) y "Avisó." (39,33) también coinciden. El texto de cada globo es el de `guion.txt`.
- **Duración y estructura:** parte 1 de 0 a 22,12 · cartel de 22,12 a 24,29 (2,17 s) · solución de 24,29 a 45,53 ·
  cierre de 45,53 a 48,73. La parte 2 más el cierre suman 24,4 s (50,2 %); contando el cartel, 54,7 %.

## Lo que se oye (STT sin sesgo + análisis acústico)
| toma | qué oyó | conclusión |
|---|---|---|
| w4 "Ese está vacío." (6,07) | es-US: "ese está vacío" (0,80) · es-ES: "es está vacío" | **Está bien.** En el contorno se oye "e-s-e" (vocal en 0,02-0,10, /s/ en 0,12-0,18, vocal en 0,20-0,28), la oclusión y después "tá": es "ese ehtá" con la s aspirada, como se dice en Uruguay. La r1 marcaba el "Ese" como tragado: resuelto. |
| b17 "Reservado." (43,94) | es-UY/AR: "reservado" (0,87) | **Está bien.** El "-do" final tiene voz hasta 0,78 s. Resuelto. |
| i18 "Comentá GUARDERÍA…" (45,34) | es-ES: "**comentó** guardería…" (0,94) · es-UY: "Comenta…" | **Es aguda.** La sílaba "tá" (0,30-0,40 s de la toma, después de la oclusión de la t) tiene el pico de f0 de la palabra (302 → 372 Hz) y el máximo de energía (-11 dB). Que es-ES la transcriba como "comentó" confirma que el acento cae al final. Resuelto. |
| w1 "Bruno, ¿me lo cuidás?" (0,26 y 32,12) | "Bru/Bro me lo cuidás es una noche nomás" · es-ES no lo oye | Probable "Bruno" con el "-no" débil. Ver B3. |
| b14 "Nueve. Ya las reservaste." | es-US/ES: "9 ya las reservaste" (0,55-0,78) | Está bien. |
| b16 "Avisó." | "avisó"/"aviso" | Está bien. No se puede confirmar el acento solo con el STT. |
| b7, b5, w6/i15, g8, g9, b10, g12, b13, narrador | coinciden con el guion ("akuko"/"a Cuco" en g8, por el filtro de teléfono) | Está bien. |

**Tomas aceleradas** (w1 ×1,06, g8 ×1,07, g12 ×1,08, b14 ×1,06; i18 con atempo 1,15):
- Las cuatro primeras andan entre 5,2 y 6,1 sílabas por segundo, que es un ritmo normal.
- i18 llega a **7,4 sílabas por segundo**: es la más rápida del reel, en el límite alto de lo natural (ver B6).
- En el contorno no hay cortes de energía ni saltos de f0 raros que delaten un artefacto del atempo.
- No puedo descartar un dejo metálico sin escucha humana.

## Defectos

### Gravedad alta
Ninguno.

### Gravedad media
Ninguno.

### Gravedad baja
- **B1 · 45,53-48,73 · cierre de 3,2 s** (la tarjeta está desde 45,54, 3,19 s). La vara es 2,5-3 s: se pasa por 0,2 s.
  Para recortarlo, la cola final de 0,15 s o la toma de i18 (ver B6). No lo considero bloqueante.
- **B2 · 0-48,7 · la duración es de 48,7 s**, por encima del "hasta ~45 s" con diálogos. Es lo mismo que la serie ya
  entregada (43,8-48,9 s en "Hechos") y la solución no se puede achicar sin bajar del 50 %. Es una observación.
- **B3 · 0,26-0,56 y 32,12-32,42 · "Bruno" al arranque:** dura 0,30 s, con la segunda sílaba débil (la energía cae desde
  0,21 s). Los STT oyen "Bru"/"Bro" o no lo oyen. Es la primera palabra del reel: oírla. Si suena "Bru'", se puede
  regenerar solo esa palabra o dejarlo, porque el globo dice "Bruno".
- **B4 · 44,82-45,53 · el aullido a coro de la parte 2 dura en cuadro ~0,7 s** (en P5g fue 1,0 s), y "Comentá" entra
  encima en 45,34. Es el callback visual de "seis perros, ningún canil vacío" y casi no se llega a ver que el 6 está
  ocupado. Si se recorta el cierre (B1), conviene darle esos 0,2-0,3 s al plano de los perros.
- **B5 · 10,41 · el ring del teléfono suena cuando Bruno ya tiene el tubo en la oreja** (en 10,5 ya está atendiendo). Es
  menor: o el ring va 0,2 s antes del corte, o queda así.
- **B6 · 45,34-48,58 · i18 con atempo 1,15:** a 7,4 sílabas por segundo es la línea más apurada, y es justo el pedido de
  acción. Se entiende (el STT la transcribe entera con 0,91-0,94), pero si se busca una toma nueva para B1, que sea natural.
- **B7 · 27,9-29,7 · el rótulo "Ve el cupo y reserva con seña"** se puede leer como un imperativo de tú ("Ve" = andá). El
  sujeto es el cliente y nunca se nombra. Más claro: "Tu cliente ve el cupo y reserva con seña" o "Ve el cupo y reserva
  con seña, solo".
- **B8 · `fuentes.md` · el crédito de `k-page-turn.wav`** (la hoja del cuaderno, 4,76 s) no se alcanza por la cadena
  vete-turno-bano → vete-historia → vete-castracion. Está en `reels/anotamelo/fuentes.md` (Kenney, CC0). Hay que sumarlo a
  la lista "Todos los SFX que suenan". El resto de los SFX y la música (`bgm/pizzicato.wav`, en vete-historia) sí tienen crédito.
- **B9 · portada:** cumple con lo obligatorio:
  - "¿Hasta cuándo?" entre signos, en 2 palabras.
  - `chica` "24 de diciembre.", `sello` VETERINARIAS, verde `#5ce611`, velo "11,18,32", fondo `#0b1220`.
  - Fondo limpio del cuadro de 1,0 s.
  - Walter llena la mitad de arriba y todo queda dentro del recorte 4:5.

  Hay dos detalles:
  - (a) Con zoom 1,42, la bolsa de 15 kg, la camita y Simón quedan tapados por el texto. Solo se ve a un señor sonriendo,
    y el "¿Hasta cuándo?" pierde el chiste de la carga.
  - (b) La regla dice "copiá el `portada.json` de `anotamelo` y cambiá solo `t`, los textos y el `fondo_limpio`", y acá
    también cambiaron `zoom`, `foco` y `foco_x`.

  Probar con un zoom de ~1,1-1,2 y el foco más abajo, para que asome la bolsa "15 kg" arriba del texto.
- **B10 · `guion.txt` desactualizado** (solo documentación, no se ve en el reel):
  - Los corchetes de tiempo todavía dicen 0-5,4, el cartel en 21,2-23,3 y el cierre en 43,5-46,9.
  - Sigue "Bruno brinda con el mate", que se sacó.
  - Dice "Comida: la trae ✓", y en pantalla es "Comida: la trae · 2 tazas".

  Conviene alinearlo con el render para la próxima corrida.

## Guion y datos (todo verificado, sin defectos)
- **Cuadro 0:** "VETERINARIAS" enorme en el recuadro verde, desde el cuadro 0 hasta 1,95 s, arriba de la escena en curso
  (Walter con Simón, la bolsa de 15 kg, la camita roja y la pizarrita RESERVADO · COCO · FIESTAS entera), con el chip
  "24 de diciembre, 20:10.".
- **La plata del caso coincide con lo que se ve:**
  - Contador "Dijimos que no: 1" cuando se va Walter (10,0), "1 → 2" con el teléfono de las 21:30 (10,75) y
    "1 → 2 → 3" con el chat de Lucía por Lupe (11,5).
  - Rótulo (15,3-17,0, 1,75 s): "Canil 6 vacío: 9 noches × $ 900" / "$ 8.100 perdidos" / "y **les** dijimos que no a 3".
  - Del 24 al 2 son 9 noches, y 9 × 900 = 8.100.
  - Parte 2: "24/12: quedan 2 de 6" y "24/12 → 2/1 · 9 noches"; seña de 3 noches $ 2.700; "Lista de espera: 2" (los 3 a
    los que se les dijo que no, menos Walter, que entró); "Noches vacías: 9 → 0"; "Cancelaciones avisadas: 1"; "6 de 6"
    todas las noches del 20 al 2.
- **La solución va de 24,29 a 48,73 (50,2 %) y se entiende qué se compra:**
  - El link con el cupo de cada noche, "ene" sobre el 1, la ficha de Coco, la seña y "Reservado ✓ · Coco · Canil 6".
  - El recordatorio "Coco ingresa el 24/12 a las 18:00. ¿Confirmás?" con Confirmo / No vamos, y "Canil 6 liberado ✓".
  - En el celular de Walter, "Se liberó un lugar…" con el rótulo "El lugar que se libera / le llega a la lista de
    espera", y "Reservado ✓ · Simón · Canil 6".
  - El check-in con la foto de Simón y la seña tildada, y el panel de ocupación.
- **Callbacks:**
  - "Es una noche nomás." pasa de "¿Hasta cuándo?" a "Nueve. Ya las reservaste.".
  - "¿Y Coco?" pasa de "Viene." a "Avisó.".
  - La foto de la playa se repite en el chat de las 00:00 (cabecera "24 de diciembre").
  - "¿Me lo guardás para Turismo?" pasa de la tiza a la tarjeta "Nueva reserva · Coco · Semana de Turismo · Seña ✓",
    quieta ~1,4 s (42,41-43,86). El alto de r1 está resuelto.
  - Los aullidos frente al canil vacío pasan a seis perros (ver B4).
  - "No vamos: nos vamos a la playa." es un buen guiño.
- **Cierre:** "Comentá GUARDERÍA y te mando cómo funciona para tu veterinaria":
  - En pantalla: tarjeta con GUARDERÍA en el recuadro verde.
  - En la voz: aguda.
  - En la primera línea de `descripcion.txt`.
  - La línea chica "Una agenda online para tu guardería, con cupo y seña · scalerics.com".
  - En la descripción, "Agendá una videollamada gratis en scalerics.com (link en el perfil)" y 6 hashtags.
  - No hay tarjeta de videollamada en el video, como pide la línea 8d.
- **Cartel:** "Una agenda online más tarde…", sin "Scalerics" (Rasalgethi, reusado y acreditado).
- **Sin "bot", "chatbot" ni "agente de IA"** en el reel ni en la descripción. Sin marcas ni apps reales: chat genérico,
  bolsa sin marca. "WhatsApp" ya no aparece ni en la descripción.
- **Voseo en todo el reel:** cuidás, guardás, guardame, Reservá, ¿Confirmás?, ¿Lo reservás?, Comentá. En la descripción,
  plural ("Armamos").
- **Sin rayas largas** en textos visibles ni en la descripción.
- **Ortografía revisada en cuadros a resolución completa:** cuaderno, pizarritas (FIESTAS → TURISMO), chats de Lucía y
  del papá de Coco, link, recordatorio, lista de espera, check-in, panel, rótulos, chips y tarjeta final. Sin errores.
- **Nadie queda mal parado:** Walter es un caradura simpático, el papá de Coco saluda y en la parte 2 avisa, y Bruno cumple.
- **`fuentes.md`:** "Semana de Turismo" tiene tres fuentes. Los números del caso están anotados como inventados. Los SFX
  nuevos (tiza, fuegos, aullidos) llevan autor, sitio y licencia CC0. La puerta y la bolsa ya están sumadas. Solo falta
  `k-page-turn` (B8).

## Lo marcado en r1, verificado
- **Sonido:**
  - La duración bajó de 52,7 a 48,7 s.
  - El cierre bajó de 4,1 a 3,2 s (B1).
  - La bolsa fantasma de Q4 ya no está: suena la puerta en 38,21 con Inés asomándose.
  - La tiza y el borrado se oyen (-33).
  - "Viene." pasó de la más baja a -11,4.
  - El rótulo de la plata dura 1,75 s.
  - El limitador del bus da -3,0 dBTP con PLR ~11.
  - El ring tiene teléfono en cuadro (B5).
  - "Comentá", "Ese está vacío" y el segundo "Reservado." están bien.
- **Guion:**
  - La notificación de Turismo queda quieta 1,4 s.
  - La portada tiene fondo limpio y "¿Hasta cuándo?".
  - Contador 1 → 2 → 3.
  - "les dijimos".
  - Lupe en vez de Rocco.
  - La hora ya no se pisa con el texto, y el chat de las 23:58 tiene la foto desde el primer cuadro.
  - La foto tiene la sombrilla y los anteojos.
  - Cabecera "24 de diciembre".
  - Puntos crema y "ene".
  - Rótulo de la lista de espera.
  - "Seña ✓".
  - El check-in tiene la foto de Simón.
  - Los créditos de la puerta y la bolsa están sumados.
