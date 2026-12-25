# Revisión guion y datos · ronda 1 · estetica-que-maria
Sobre renders/estetica-que-maria-final.mp4 (52,3 s, render de revisión a 15 fps) y portada.png. Cuadros mirados cada 0,5 s, más tiras finas en 7,2-8,7 · 16,7-18,6 · 22-23,8 · 29,3-31,3.

**ALTA: 1. MEDIA: 3. BAJA: 8.**

## ALTA
1. **5,74-7,19 · el cuaderno ya dice "Mario" y quema el remate 16 s antes.** A pantalla llena, la última letra es una o redonda, cerrada, con un rulito suelto a la derecha que no llega al renglón; dos renglones más arriba está la "a" de Carla para comparar. Al lado del cartel "Acá dice María." se lee "Mario", y ahí el dolor pasa a ser que Lorena no sabe leer. El plan pide lo contrario: en P1 se lee "Maria", en P5 "Mario".
   Sugerencia (`LETRA.o`, 03b-cuaderno.js): la misma o cerrada, pero con la cola PEGADA al costado derecho, recta y hasta el renglón, con el piecito de las otras a: segundo trazo aprox. [0.5,1.0] [0.80,1.0] [0.84,0.6] [0.84,0.12] [1.0,0.05]. La o la sigue revelando el trazo verde de P5. Es una sola textura: se arregla en los dos lados sin hacer trampa. Prueba: mostrar el inserto de P1 sin el cartel, a 360 px de ancho; se tiene que leer "Maria".

## MEDIA
2. **43,5-46,4 contra 36,4-38,9 · Lorena se sorprende de algo que su agenda ya le dijo.** A las 15:00 la tablet muestra "18:00 María del Carmen Olivera · Depilación y mascarilla · 1 h 30", con el rótulo "Quién, para qué y cuánto dura". A las 19:20, con esa misma tablet en las manos, pregunta "¿Y la depilación?". Contradice justo lo que se vende.
   Sugerencia, sin voz nueva: en `dibujarDia` (Q2i) la fila de las 18:00 dice "Depilación de piernas · 45 min"; la mascarilla la agrega después, desde el celular (lo que ya muestra Q4i; es el último turno, no pisa a nadie). La tablet de Q4 queda con "Depilación y mascarilla" y Lorena baja la vista a esa fila en Q4r: el sistema lo sabía, ella no había mirado. Ajustar `guion.txt` y `fuentes.md`.
3. **17,32-18,34 · "$ 3.200" está 1,0 s en pantalla** (el rótulo entero, 1,5; el plan pide 1,8). Es la única plata del dolor y nadie la dice.
   Sugerencia: `T.rot2 = T.rot + 0.25`, y que el rótulo siga abajo sobre la sala vacía de P5 hasta que Mario baja la revista. Queda en ~1,8 s y no agrega duración.
4. **22,9-23,6 · la o repasada en verde se ve entera ~0,55 s.** Es el remate; sin sonido hay que leer "Era una o.", el cartel "a", el cartel "o" y comparar las letras. Además el encuadre corta la M: queda "ario".
   Sugerencia: +0,3 s (`T.p5r = fin("l16") + 0.6`), arrancar el repaso ~0,15 s antes y abrir apenas el encuadre para que entre "Mario" completo. Con el arreglo 1 esto pasa a ser imprescindible.

## La solución: 49,9 %, cómo recuperarla
Hoy 26,12 / 52,3. Solo faltan 0,06 s, pero el punto 4 suma 0,3 a la parte 1. Recortar aire de la parte 1, sin tocar voces ni las pausas intocables del plan:
| dónde | hoy | propuesto | baja |
|---|---|---|---|
| `T.l5` después de los "¡Yo!" | +0,20 | +0,10 | 0,10 |
| `T.l12` antes de "Claro." | +0,20 | +0,10 | 0,10 |
| `T.c13` puerta cerrada antes de "Divina." | +0,80 | +0,60 | 0,20 |
| `T.p4` cola de "a depilarme." | +0,22 | +0,12 | 0,10 |
| `T.m15` antes de "Perdón." | +0,42 | +0,25 | 0,17 |

Baja 0,67, sube 0,30: parte 1 = 23,68 · total 51,93 · **26,12 / 51,93 = 50,3 %.** No hace falta sacar "A mí también." ni alargar la parte 2.

## BAJA
5. **38,3 y 42,1 · 45 minutos para una mascarilla de arcilla de $ 600** (1 h 30 menos los 45 de la depilación) le suena largo a una cosmetóloga. Mejor "1 h 15" y chip "19:10.".
6. **31,8-32,5 · el rótulo dice "y le llega la confirmación" y nunca dice por dónde**: "y le llega por WhatsApp" vende más y ya está respaldado en fuentes.md.
7. **47,9-48,9 · "Se fueron: 0" no devuelve la plata.** Opcional, segunda línea "$ 3.200" en verde: María José 1.800 + María Noel 1.400, las dos atendidas ese miércoles.
8. **7,2-7,8 · no se ve que Vale se lleva a María del Carmen**: queda tapada por Lorena y la clienta desaparece atrás. Vale adelantada y visible un instante explica la mascarilla.
9. **descripcion.txt · "cada clienta reserva sola"** cuando el del turno es Mario: "cada persona reserva sola".
10. **fuentes.md** no lista "¿Agregás algo?" (sumar un tratamiento a la reserva) entre lo que hace el producto, y se muestra en pantalla: agregarlo.
11. **ideas.md** dice que cada turno lleva "celular": no se ve en el reel. Corregir al pasarlo a Hechos.
12. **30,5 · el tratamiento aparece ya tildado**, sin que María Noel lo elija. Un toque en la fila lo resuelve; si no hay tiempo, dejarlo.

## Verificado, bien
- **Cuadro 0:** "CENTROS DE ESTÉTICA", "Miércoles, 15:00." y "¿María?" completos, con los cinco en escena y Mario a la vista.
- **Cuentas:** 1.800 + 1.400 = 3.200. Precios coherentes con la serie. Nada se presenta como estadística.
- **Calendario:** 11-1-2027 lunes, 13-1-2027 miércoles. Reserva 21:10, mensaje 21:11.
- **Agenda:** 15:00-16:00 · 16:00-16:45 · 17:00-18:00 · 18:00-19:30, sin superposición. Nombres, horas y tratamientos iguales en celular, chat y tablet (salvo el punto 2).
- **Promesas:** no dice que nadie falte ni que se venda más. "Se fueron: 0" es de ese día.
- **Textos:** tildes, signos y voseo bien; "Hacemos" en plural. "te mando" es la fórmula de cierre de CLAUDE.md. "15:00 Maria" sin tilde en la descripción es a propósito. Sin rayas largas, emojis ni marcas. El cartel no dice Scalerics.
- **Trato:** nadie queda en ridículo. Mario va por una limpieza facial y nadie hace chiste con eso. Lorena se equivoca por apuro y lo reconoce (siempre que se arregle el punto 1).
- **Portada:** "¿Qué María?" en 2 palabras, chica y sello correctos, personajes arriba, no quema ni la o ni la mascarilla.
- **Descripción:** palabra en la primera línea, línea de la videollamada, 6 hashtags.

## Preguntas clave
- **¿Una dueña se lo mandaría a otra? Sí.** Tres Marías que se paran y "Me dijiste: ya te tengo" es para etiquetar a la socia. "Pero yo venía a depilarme" es el segundo motivo.
- **¿El remate pega y se entiende sin sonido?** La idea sí, es la mejor de la serie de estética. Hoy llega gastado (1) y apurado (4). "¿Mario?" / "Con o." lo cobra bien en la parte 2.
- **¿Muestra qué compra? Sí:** hora ocupada que no se ofrece, "Falta el apellido", confirmación y el día con nombre, tratamiento y duración. "Una María por vez" lo resume.
- **¿El cierre conecta? Sí:** al decir MARÍA se paran las tres atrás, y Mario a medias. Es el mismo chiste del cuadro 0.

No verificado: el audio de oído ni las páginas de fuentes.md (no las volví a abrir).
