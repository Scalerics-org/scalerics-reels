# taller-mi-cunado · revisión de guion y datos · ronda 1 (01-01)

Mirado: `renders/taller-mi-cunado-final.mp4` (51,9 s, 15 fps) cada 0,5 s, tiras en 31,9-35,1 y 37,7-39,5, y 9 cuadros en grande; guion, plan, ganchos, fuentes, notas, descripción, `medidas.tsv` y portada. Reabrí Audio Intensity y Autofácil (con extractor automático); no reabrí las fuentes que `fuentes.md` marca como "buscador". **No escuché el audio.**
Cuadros en `renders/rev/guion/`.
**ALTA 0 · MEDIA 4 · BAJA 7. Ningún arreglo pide voces nuevas.**

## MEDIA
1. **7,9-12,1 · el celular de Walter sigue mostrando una BATERÍA mientras dice "el alternador" y "el burro".** El dibujo se ve claro, pegado a la burbuja (`A.png`, 9,5 y 11,8 s). Contradice la frase, y más para el que mira sin sonido.
   Arreglo (`05-pantallas.js`, `MANO_C`): en P3 y P4, otra textura con un dibujo simple de la pieza (o solo un audio o dos globos de chat). La batería queda para P1, Q1, Q6 y la portada.
2. **38,3-39,4 · la confirmación tiene 12 palabras en 1,05 s, y "Batería probada: anda bien" es discutible** (`B.png`, `tq4b.png`). A las 9:00 esa batería estaba descargada; a las 10:34 un mecánico contesta "primero cargala y después la probás". `fuentes.md` admite que una batería descargada varias veces puede quedar dañada.
   Texto exacto (`05-pantallas.js`, `dibujarElige`): **"La batería:"** / **"se carga, no se cambia"** (si no entra a 72 px o más: **"Batería:"** / **"solo cargarla"**). Dejar la pantalla 0,4 s más. En `fuentes.md`, cambiar la viñeta "Batería probada": en este caso se cargó y se probó antes de entregar, a las 17:30.
3. **41,4-43,6 · "Piezas de más: 0" no se entiende y el rótulo verde no contesta al rojo** (`B.png`). El rojo dice horas y plata ("5 horas" / "$ 8.000 sin cobrar"); el verde, plata y piezas, y la fila del piso se vio por última vez hace 22 s. Además $ 2.400 solo, contra una batería de $ 6.900, puede leerse como "gana menos". Lo que mejora es que ahora cobra todas las horas.
   Texto exacto (`07-escena.js`, `ROT_.cobrado`), en el mismo orden que el rojo: **"1 hora y media de trabajo"** (crema) / **"$ 2.400 cobrado ✓"** (verde, el número grande). La cuenta ya está en `fuentes.md`: 1 h 30 × 1.600.
4. **32,3-33,9 · la pantalla que vende el producto dura 1,6 s** con dos bloques, dos precios, un video y una conclusión (15 palabras); enseguida, "¿Qué hacemos?" con tres botones, 1,0 s (`tq3.png`). Se llega a "El parlante queda prendido", no a comparar los dos renglones, que es la idea.
   Arreglo: +0,4 s al mensaje completo antes de pasar a los botones. Con los 0,4 s del punto 2 queda en 52,7 s, dentro del tope de 53 del plan. Si hay que compensar: 0,2 s de la cocina o de la tablet.

## BAJA
5. **29,1-31,2 · "1,2 A" no dice si es mucho.** Un mecánico lo sabe; el resto del taller, no siempre. Opcional, si entra a 46 px o más debajo de "Con el auto apagado": **"Lo normal: menos de 0,1"** (Autofácil: "inferior a 0,1 A").
6. **17,7-20,8 · la cuenta de las 5 horas.** `fuentes.md` dice "sacar, probar y volver a poner", pero a las 19:00 el alternador y el burro siguen en el piso. El rótulo ("sacando lo que no era") está bien; corregir solo `fuentes.md`: **"sacar y probar el alternador, y lo mismo con el burro, contando lo que lleva volver a ponerlos"**.
7. **Comentario seguro: "con un tester lo sabías el lunes".** Óscar lo ofrece (4,7) y Walter lo frena (5,6), pero solo por la batería. Está bien resuelto para un reel; tener lista la respuesta: "Lo ofreció. Ya la había mirado el cuñado."
8. **Cierre de 3,07 s y total de 51,9 s**, apenas por encima de los 3 s y por encima de los ~45 s de CLAUDE.md. Los reels de taller que mejor anduvieron tienen un largo parecido. No cortar las pausas ni los dos "escribiendo…".
9. **Voces dudosas.** "¿Es mecánico?" se oyó "mecánico" en las dos tomas (se usa dos veces, y es la pregunta del remate); "está apagado" se oyó "está pagado"; "miró" se oyó "miro". Las burbujas lo cubren. Que alguien las escuche; no regenerar solo por esto.
10. **47,9-51,9 · la luz del auto gris.** Se entiende que el cuñado también se puso un parlante. De día y con el baúl cerrado brilla mucho más que la de Walter en P1, que casi no se veía: licencia de chiste, aceptable.
11. **Orden de publicación.** No pegarlo a `taller-quien-te-hizo-esto` (lo pide `ganchos.md`), a `taller-salgo-manana` (mismo rubro) ni a `vete-una-preguntita` (ya tuvo un cuñado). Poner otro rubro en el medio.

## Lo que está bien
- **¿Se lo manda a otro dueño?** Sí: "¿Es mecánico?" / "Tiene auto." pega a los 4 s y todo taller oyó esa frase.
- **Remates:** "Me lo puso mi cuñado." pega y nadie lo explica. "El auto está apagado. El parlante, no." pega. "Yo te dije." es el mejor de la parte 2 y es mudo. "Sabe, tu cuñado." pega por lo serio. El final con el cuñado, y Walter saludando, sorprende y se entiende por el chip.
- **Sin sonido:** se sigue entero con burbujas, chips, la fila del piso y la luz en el taller oscuro (salvo el punto 1).
- **Rubro y dolor:** "TALLERES" en el cuadro 0, con Walter ya hablando. La plata, 3,1 s en pantalla.
- **Cuentas:** 5 × 1.600 = 8.000; 1,5 × 1.600 = 2.400. 60 Ah a 1,2 A = 50 h: da justo de lunes a miércoles y de miércoles a viernes.
- **Fuentes reabiertas:** Audio Intensity confirma "24 hours a day" y de uno a tres días; Autofácil, menos de 0,1 A con el auto apagado. El 1,2 A está anotado como número del caso.
- **Horas:** 9:00, 9:40, 10:20, 10:31, 10:34, 17:30, siempre hacia adelante. Matrícula y orden coinciden en todas las pantallas; el auto gris tiene otra.
- **Lo que se promete es razonable:** el sistema no diagnostica, pide la prueba; los dos botones son iguales.
- **Nadie queda mal:** Óscar no reta, Walter confía en la familia, nadie le echa la culpa al cuñado.
- **Textos:** voseo, tildes y signos correctos. Sin rayas largas, emojis, "bot", muletillas ni marcas. El cartel no dice "Scalerics".
- **Cierre conectado:** CUÑADO sale de la historia y no se usó antes en ninguna descripción.
- **Descripción:** arranca con "Comentá CUÑADO", explica el servicio, aclara que el diagnóstico es del mecánico y tiene la línea de la videollamada. No cambia con ningún arreglo.
- **Portada:** tres personajes arriba con la batería, rubro en el sello, la frase que el dueño oye en 3 palabras, todo entre y 285 y 1635.
