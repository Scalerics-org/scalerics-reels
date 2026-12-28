# gym-la-cuota · tres arranques

Producto: **automatización de cobro de cuotas** (aviso por WhatsApp antes del vencimiento con link de pago, el pago queda registrado solo, recordatorio amable al que se atrasa,
panel "Al día / Vence esta semana / Atrasados"). No se dice "agente", "bot" ni "chatbot". Cierre: **Comentá SENTADILLA**.

## A · "Ocho… nueve… la cuota… diez." / "¿Diez qué?" / "…Once. Doce." · ELEGIDO
Cuadro 0: Leandro abajo en la sentadilla, Mauro contándole sin mirarlo a los ojos, el número 8 gigante al lado.
**Por qué:** en 3 s están el rubro, la vergüenza y el chiste, y se ve con los números en pantalla. Y Mauro no contesta: sigue contando. Desde ahí hay un motor
que se entiende mudo: **cada vez que no se anima, una sentadilla más**. La respuesta ("diez días que venció la cuota") llega 8 s después, cuando ya van 24.

## B · "Diez días que venció" en el segundo 4 (la versión del encargo)
Buen remate, pero cierra el chiste en el arranque y no queda nada que esperar. Se corrió a los 10 s y ahí responde a otra pregunta: "¿no eran diez?".

## C · El cuaderno a pantalla llena: "Leandro: decirle" / "decirle mañana" / "HOY SÍ"
El dueño se reconoce al instante, pero es una hoja, no una escena, y no dice "gimnasio" hasta leerla. Queda en P4.

## Los remates
- **"¿Y por qué no me dijiste?" / "Te dije. Entre la nueve y la diez."** El fuerte: es verdad, pasó en el cuadro 0, y da para volver a verlo.
- Remate del remate: **"Mauro, ¿yo estoy al día?" / "…Por las dudas, hacé diez."** Dice el otro dolor (no sabe quién pagó) sin explicarlo.
- Parte 2: **"¿Diez qué?" / "Diez. Descansá."** / "¿Nada más?" / "Nada más.": por fin diez son diez.
- Graciela con el recordatorio en la mano: **"Qué amable. Ni parece que debo."**
- Final: "¿yo estoy al día?" / **"Con la cuota, sí. Con las sentadillas, no."** / **"Nueve… diez. Listo."** (baja una sola vez: la que hace trampa con la cuenta ahora es ella).

## Las frases que vuelven
| frase | parte 1 | parte 2 |
|---|---|---|
| "Ocho… nueve… (la cuota…) diez." | la cuota, escondida en el conteo | el MISMO audio con "la cuota" cortada |
| "¿Diez qué?" | Mauro se escapa: "Once. Doce." | "Diez. Descansá." |
| "Mauro, ¿yo estoy al día?" | no sabe: "hacé diez" | lo sabe sin mirar |
| "nueve… diez" | cuenta Mauro | cuenta Graciela, salteándose ocho |

## Lo que NO se repite
- `pilates-cuota` (el más cercano: mismo rubro y mismo producto, 17-11): "¿te pagué marzo?", comprobantes en fotos, la pizarra con "?", el home banking de noche, la plata que fue
  a la peluquera, "sale sola, el día uno". Acá nadie pregunta si pagó un mes, no hay comprobantes ni pizarra: el tema es **la vergüenza de decirlo**. La palabra no es CUOTA.
- `contable-honorarios`: también vergüenza de cobrar, pero con un mensaje que se escribe y se borra. Acá no se escribe nada: se dice mal y en voz alta.
- `dist-quien-debe` (llama para cobrar y termina vendiendo), `inmobiliaria-alquileres` (tres transferencias sin nombre), `taller-te-transfiero` ("te transfiero", la pizarra que suma).
  Tampoco "Uh, cierto. Ahí va.".
- `gym-que-me-toca`: ahí están "¿cuántas van?", "treinta y cinco", el 23 y dos personas en sentadilla a la par. Acá: "¿no eran diez?", se llega a **24** y nunca bajan dos a la vez.
- `taller-la-de-diez`: ya usó la palabra DIEZ.
- **No publicar pegado a `gym-el-lunes-arranco`, `pilates-cuota` ni `contable-honorarios`.**

## La palabra
SENTADILLA no aparece en `ideas.md`, guiones ni descripciones. CUOTA, COBRAR, COBRO y DIEZ ya están usadas. Si parece larga para escribir: **REPES**, también libre.

## Autocrítica (leído como dueño de gimnasio)
- **"¿Mauro lo castiga?"** Es el riesgo más grande. No es bronca: es que no le sale. Cara de apuro, y lo dice bajito. Leandro se ríe del cansancio, no se queja.
- **"Es débil."** No: con el cuerpo es firme y sabe lo suyo. Le cuesta hablar de plata con gente que quiere, como a casi todos.
- **"Leandro es un vivo."** No: se le pasó. "¿Y por qué no me dijiste?" es sincero, y en la parte 2 paga tres días antes.
- **"¿Y al que no paga ni con el mensaje?"** En el panel quedan 3 atrasados. No se promete cero.
- **"Un mensaje automático es frío."** Por eso se lee entero y Graciela dice "Qué amable".
- **Lo más flojo:** Q3, el panel, no tiene chiste. Que dure 2,4 s o menos.
- **Segunda pasada:** la primera versión de P1 tenía "La… última. Otra." y explicaba la vergüenza; "Once. Doce." la muestra. El final era "te faltan cinco" / "¿Cinco cuotas?":
  repetía la confusión y asustaba a Graciela con plata. Ahora la contesta Mauro y la travesura es de ella.
- **¿Se lo manda a otro?** Sí: "vos, cobrando".
