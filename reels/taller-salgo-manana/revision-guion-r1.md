# taller-salgo-manana · revisión de guion y datos · ronda 1 (31-12)

Mirado: `renders/taller-salgo-manana-final.mp4` (51,3 s) cada 0,5 s, más tiras a 10 fps en 38,1-39,0, 43,8-44,8 y 46,3-47,3; guion, fuentes, descripción, portada y los guiones de los otros `taller-*`. No escuché el audio.
**ALTA 0 · MEDIA 4 · BAJA 9. Ningún arreglo pide regenerar voces.**

## MEDIA
1. **38,2-38,9 · el contador de la tablet no coincide con las tildes.** Con 5 tildes dice "$ 14.800 cobrados" (son $ 12.000); con 3, "$ 8.500" ($ 7.200); también pasa por $ 17.000, $ 18.700 y $ 20.700, que no son múltiplos de $ 2.400. En un sistema que vende cuentas claras, el que pausa ve números falsos.
   Arreglo (`08-render.js`, línea 78): monto = tildes visibles × 2.400: $ 2.400 · 4.800 · 7.200 · 9.600 · 12.000 · 14.400 · 16.800 · 19.200 · 21.600.
2. **24,3 · el cartel dice "más tarde…" y la escena siguiente es anterior.** Se viene del sábado 9 de enero y el chip dice "Lunes 14 de diciembre.": sin sonido parece que pasó casi un año, no que se vuelve atrás.
   Reemplazo del chip: **"Antes: lunes 14 de diciembre."** (con el cambio de la 5: **"Antes: lunes 28 de diciembre."**). El cartel y la voz quedan.
3. **27,4-31,0 · no se ve que el mensaje lo manda el sistema solo.** Parece que Óscar le escribió a mano a Walter: justo lo que el dueño no tiene tiempo de hacer. Lo que se compra recién se nombra en la letra chica del cierre.
   Agregar en la cabecera del celular, debajo de "Mecánica Óscar": **"Aviso automático"** (verde, 44 px o más), o un rótulo arriba del celular, donde hay lugar vacío: **"El aviso sale solo"**.
4. **descripcion.txt · "Para Carnaval y Turismo, llegás."** Promete un plazo de entrega que nadie confirmó: Carnaval es a principios de febrero, a unas cinco semanas.
   Reemplazo de la línea entera: **"Enero ya está encima. Después vienen Carnaval y Turismo."**

## BAJA
5. **24,3 · choca con `taller-el-repuesto`.** Ahí, el mismo lunes 14/12/2026, el auto de Walter (SBC 4127) está desarmado en el taller sin radiador, y el sábado siguiente se va a La Paloma. Reemplazo: **"Lunes 28 de diciembre."** (es lunes, y queda una semana para el turno del 4). Actualizar `guion.txt` y `fuentes.md`.
6. **29,3-31,0 · "5 días antes"**: ¿antes de qué? Reemplazo: **"5 días antes de salir"** (achicar o partir en dos).
7. **14,0-15,6 · la mala noticia va en verde.** "no salís." y "el lunes." llevan el recuadro verde, igual que "mañana." en la solución. Mismos textos, con la palabra en rojo apagado como en "La correa, no.".
8. **descripcion.txt · "eligen turno unos días antes, con la lista de revisión y el precio a la vista".** En pantalla el sistema propone el turno, y el cliente ve el precio pero no la lista. Reemplazo: **"responden por WhatsApp qué día salen y reservan un turno unos días antes, con el precio a la vista. Vos tenés la lista de revisión en la tablet."**
9. **fuentes.md · correa.** Abrí la nota de Autocosmos Colombia: nombra las grietas como síntoma de desgaste y da el cambio cada 4 o 5 años o 100.000 km. Respalda "rajada = gastada", no una regla de "con grietas se cambia". Alcanza para el reel; Dayco no la abrí. Reemplazo de la afirmación: **"Las grietas en la correa son señal de desgaste"**. Consumer confirma frenos, luces, neumáticos, líquidos, batería y rueda de repuesto, sin fijar días.
10. **47,0 · Walter desaparece.** Estaba al lado de Óscar en 46,5 y en el general final no está. Si se puede, que asome por la izquierda; si no, queda.
11. **48,3-51,2 · la voz dice "te mando cómo funciona"** sin "para tu taller". La tarjeta lo completa: no regenerar.
12. **Duración 51,3 s**, por encima de los ~45 s de CLAUDE.md. Si hay que recortar, P3 (7,3-10,1) aguanta 0,4 s menos. El remate no se toca.
13. **portada.png · la matrícula y "BOX 1" asoman tenues detrás del velo** (y 1165 y 1680). Subir el velo a 1 desde y 1130.

## Lo que está bien
- **Cuentas:** 17:30 a 19:00 = 1 h 30; 2.400 × 9 = 21.600, igual en las dos partes; 2+2+2+2+1 = 9. La correa se cobra aparte y no se mezcla.
- **Fechas:** 14-12-2026 y 4 y 11-1-2027 son lunes; 6, miércoles; 8, viernes; 9, sábado. Del 4 al 9 hay 5 días.
- **Texto:** voseo, tildes y signos correctos. Sin rayas largas, emojis, "bot", muletillas ni marcas ajenas.
- **Cuadro 0:** "TALLERES MECÁNICOS" y Walter ya hablando, con el auto cargado atrás.
- **Sin sonido** se entiende la historia, salvo los puntos 2 y 3.
- **Remate:** pega. La playa que era el taller sorprende, y "La mirada es gratis." cierra la palabra del gancho y contesta la plata. Un dueño se lo manda a otro por "Abajo de todo.".
- **Nadie queda mal:** Óscar no deja salir el auto con la correa gastada y Walter reserva apenas le avisan. Seguridad: auto en el piso, nadie debajo, nadie mete la mano en la correa.
- **No repite chiste.** La sombrilla y la heladerita de Walter ya salieron en `taller-el-repuesto`, y la reposera en `dist-vacaciones`, con otro remate.
- **Cierre:** VIAJE sale de la historia, con Óscar en la reposera. La descripción arranca con "Comentá VIAJE" y tiene la línea de la videollamada.
