# gym-no-hay-nadie · revisión de guion y datos · ronda 1

Sobre `renders/gym-no-hay-nadie-final.mp4` (52,8 s, 15 fps): un cuadro cada 0,5 s y tiras finas en 1,9-4,1 (5 fps) y 48,9-49,9 (10 fps). No se escuchó el audio. **ALTA 0 · MEDIA 6 · BAJA 9. Ningún arreglo pide voz nueva.**

## ALTA
Ninguna.

## MEDIA
**M1 · 15,0-17,1 · El dolor dice "está siempre lleno" arriba de una sala vacía, a las 19:00.** Es el único momento con la plata del dueño y la imagen lo contradice. Sin sonido se lee "lleno" y se ve vacío. Además tapa el efecto del corte a la sala vacía. Y "Este año se fueron 9" se publica en los primeros días de enero: serían 9 en dos días.
*Arreglo:* pasar el rótulo al martes 15:00, con la sala repleta: entra cuando se va "Ayer no había nadie." (~14,6) y queda ~2 s, con todos mirando a Mauro. El corte al vacío queda limpio, con 0,5 s de silencio y Walter entrando enseguida. La duración total no cambia. Texto: "En un año se fueron 9:" / "«está siempre lleno»" / "$ 17.100 menos por mes".

**M2 · 26,95-31,5 · Nacho consulta cuánta gente hay cuando ya está adentro del gimnasio.** Son las 19:00, está parado al lado de Mauro, y el celular le dice "Ahora hay 40" y le ofrece volver en dos horas. Lo que se vende es verlo antes de salir de casa (así lo dice `descripcion.txt`), y eso no se ve nunca.
*Arreglo:* chip sobre el celular "El otro lunes, 18:30. En casa." de 26,95 a ~29,8 (se va antes de la burbuja de Nacho), reloj del celular en 18:30 y, si se puede, otro fondo que no sea la pared y el piso de la sala. Lo demás queda igual ("Lunes, 21:00", 8 + 1 = 9). Actualizar `fuentes.md`: el "primer lunes" de la tablet es ese.

**M3 · 31,5 y 34,97 · La cola desaparece de un día para el otro.** Después de "Otro lunes, 19:00" con 40 y "Lleno", "Martes, 19:00." se lee como el día siguiente, con una sola persona esperando. Y recién después la tablet dice que bajar a 26 llevó un mes. Promete un efecto inmediato y se contradice.
*Arreglo:* chips "Otro martes, 7:00." y "Otro martes, 19:00." (o "Tres semanas después." en el primero).

**M4 · 37,5-39,5 · "40 → 26" se puede leer como que perdió 14 socios.** No dice qué se cuenta ni que el total subió, y el 26 aparece recién a ~38,3. Para un dueño, menos gente el lunes a las 19 no es buena noticia por sí sola. El dato que falta ya está en `fuentes.md`: 76 → 85 en las seis horas mostradas.
*Arreglo:* título "Gente los lunes a las 19" y, abajo de las columnas, en verde, "Sumando las seis: 76 → 85" (no "en el día": son solo seis horas). Mostrar el 26 desde ~37,9 y sumar 0,4-0,5 s, sacándolos de "Plan tranquilo" o de la pausa final.

**M5 · 2,18-4,07 · "¿La última?" no se entiende a la primera sin sonido.** El guion dice que Nacho llega y pregunta; en el video ya está parado en la fila desde el primer cuadro. Como viene justo después de "La última." de Leandro, parece que le discute la repetición. La mano de Sole lo aclara recién a ~3,3 s, y a los 4,07 ya se cortó.
*Arreglo:* que Nacho entre caminando por la izquierda (0,3-0,4 s, aunque arranque ya en movimiento), mirando a Sole, no a la máquina; que Sole se dé vuelta hacia él mientras pregunta y levante la mano 0,2 s antes. "Yo." 0,2 s más, sacados de los 1,4 s que queda quieta la pregunta de P2. Mismas voces.

**M6 · 47,6-49,84 · El remate "Es la misma." necesita el gesto, y el gesto no se ve.** La frase sola cuesta un segundo de más (¿la misma qué?). Lo que la explica es que Mauro haga, por fin, la única repetición; en el mp4 las piernas apenas se mueven unos 0,2 s (49,3-49,5), las manos tapan las rodillas y la burbuja sigue arriba atrayendo el ojo.
*Arreglo:* sacar la burbuja a ~48,8 y hacer una repetición entera: piernas casi rectas, las placas subiendo, 0,5-0,6 s con cara de esfuerzo, y el clanc. Si hace falta tiempo, 0,3 s de "¿Y la primera?" (quieta desde 46,0 hasta 47,2). Opcional: "la misma" en recuadro verde, como "primera", para unirlas.

## BAJA
- **B1 · 23,7-26,9 · "Ahora hay 40 · Lleno" después de un plano con una sola persona atrás.** Con M2 se separa. Si se toca Q1, sumar una silueta entera atrás.
- **B2 · 39,5-41,6 · 12 socios nuevos en un mes** es optimista para un gimnasio de ~180. "Tres meses después." en esta pantalla lo hace más creíble; dejar entonces sin "un mes" la cuenta de `fuentes.md`. Es un caso inventado y dice "nuevos": pasa.
- **B3 · 39,5 · El contador muestra "$ 14.000"** al lado de "12 × $ 1.400": un cuadro pausado da una cuenta mala. Arrancar en 16.800 con un pop.
- **B4 · 28,5-29,5 · La lista de horas dura ~0,9 s** y es la pantalla que explica el producto. Pasarle 0,4 s de "Ahora hay 40" o de "Sos el 9" (quieta 2 s).
- **B5 · descripcion.txt · no dice cómo se cuenta la gente.** Es la primera pregunta del dueño. Agregar: "Cada uno marca al entrar y al salir, o se descuenta solo al rato."
- **B6 · 43,5-46,7 · "A las 14:00: 6"** no dice 6 qué. Mejor "Anotados 14:00: 6", que hace juego con "Anotados: 0".
- **B7 · jueves 14:00 · los cuatro vuelven a coincidir**, cuando cada uno ya había elegido otra hora (Graciela 7, Nacho 21, Leandro y Sole 19). Es para el chiste y son 6, no 40. No tocar.
- **B8 · $ 1.400 y tope de 40** sin referencia uruguaya (`fuentes.md` lo admite). Que los mire Juan.
- **B9 · calendario y largo:** es el quinto de gimnasios desde el 22-12 (`gym-pausa`, `gym-el-lunes-arranco`, `gym-la-cuota`, `gym-no-veo-cambios`); no publicarlo pegado al del 30-12. Dura 52,8 s: no sumar nada sin sacar.

## Lo que está bien (no tocar)
- **Gancho:** GIMNASIOS gigante en el cuadro 0, con la escena ya en curso. "¿Te falta mucho?" / "La última." lo reconoce cualquiera.
- **¿Se lo manda a otro?** Sí: "A las tres. No le digas a nadie." × 3 y el martes a las 15 con todos, se entiende sin sonido. "Ahora. No le digas a nadie." es el mejor remate; "Dice que pases.", el segundo.
- **Días y horas de la parte 1:** lunes 19 → martes 15 → martes 19; "Ayer no había nadie" es cierto.
- **Cuentas:** 9 × 1.900 = 17.100; 12 × 1.400 = 16.800; 8 + 1 = 9; columnas 76 y 85; 4 personas en pantalla de 6 anotadas. Guion y pantalla coinciden.
- **Qué se compra:** gente ahora, reserva por hora, panel de horas y plan para las tranquilas. Parte 2 + cierre: 55 %.
- **Promesas:** fuera de M3, bien: no dice que se reserve la máquina ni usa estadísticas externas; la descripción no lleva cifras.
- **Tono:** nadie humillado; Mauro se ríe de sí mismo y Leandro queda bien ("Y era la última ✓"). Voseo y ortografía bien. Sin marcas, "bot" ni muletillas.
- **Cierre:** HORARIO en pantalla, en el guion de voz y en la primera línea de la descripción; ningún otro reel usa esa palabra. Videollamada en la descripción.
- **No repite:** `gym-cupo` es de clases con lugares fijos; este es de sala libre. La frase "¿a qué hora no hay nadie?" no está en otro guion.
- **Portada:** pregunta de 3 palabras, rubro, hora y la cola entera. Bien.
