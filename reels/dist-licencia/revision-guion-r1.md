# Revisión guion y datos · ronda 1 · dist-licencia
Sobre renders/dist-licencia-final.mp4 (54,0 s) y portada.png. Cuadros cada 0,5 s de todo el reel y sueltos en los momentos con texto.

**ALTA: ninguna. MEDIA: 3. BAJA: 7.**

## MEDIA
1. **52,3-54,0 · "Enero, Carnaval o Turismo: / pregunta antes" se lee como una falta de ortografía.** Al lado de "Comentá", sin sujeto, parece el imperativo "preguntá" sin tilde. Además es la única línea del cierre que podría decir qué se compra, y no lo dice. Debería: "Enero, Carnaval o Turismo: / el sistema pregunta antes" (entra a 46 px). (gen.mjs, s11-cierre)
2. **33,5-35,1 · la hoja de ruta dice "Hoy: 5 paradas" y muestra justo 5 filas, 3 tachadas.** El que mira cuenta 2 paradas, no 5. La lista parece completa y termina en "2 · Cantina del Club"; no cierra con 9 de 14. Debería: título "Hoy: 5 de 14" y, en lugar de la fila de Kiosco Susana, "y 7 más · licencia" en gris (Graciela + Héctor + 7 = 9), con la Cantina como parada 2 y un pie "+ 3 paradas". Si no entra el pie, alcanza con que la última fila se corte por el borde de abajo, para que se vea que la lista sigue. (05-pantallas.js, dibRuta)
3. **28,2-28,4 · 34,2-35,1 · 46,2-47,3 · la solución dura 55 %, pero lo que se compra pasa demasiado rápido.** Los tres datos de producto no se llegan a leer sin sonido:
   - "Para la vuelta ✓" queda marcado 0,22 s antes de cambiar de pantalla. Debería: 0,5 s (T.q1f + 0,3).
   - La hoja de ruta completa con "Ya saltea a los cerrados" dura 0,85 s. Debería: 1,5 s (T.q3a = T.q2i + 2,2).
   - "$ 216.000 que no salieron a pasear" dura ~1,1 s junto con el 0 y tres renglones. Debería: 1,6 s (T.q5 = T.q4p + 2,4).
   Suman ~1,4 s y el reel ya está en 54. Para compensar: "Cerrado por licencia" + "Rubén: gracias" (37,2-39,2) puede arrancar con el doblez ya abriéndose; Q4 (42,4-43,4) baja a 0,7; Q5b y la pausa antes del cierre (48,99-50,39) bajan 0,3; el cartel verde no se toca. No tocar las pausas de "Sí, a vos." ni de "¿Y vos, cuándo cerrás?".

## BAJA
4. **19,5-22,2 · "$ 216.000 / de vuelta" se puede leer como plata que te devuelven.** Mejor "de vuelta al depósito": no lo presenta como pérdida y calca el "De vuelta al depósito 0" del panel.
5. **19,2-22,2 · el camión vuelve lleno hasta el techo, pero 5 de los 14 comercios estaban abiertos.** Sacar la fila de arriba y alguna caja más (cerca de un tercio de la carga).
6. **47,3-50,4 · Rubén apoya los pies en una caja "FIJO · MARTES"** justo después de "De vuelta al depósito 0". Caja sin etiqueta.
7. **46 · "Antes de cerrar 6" / "Para la vuelta 3" no dicen que se entregan.** Alcanza con que el encabezado sea "Entregas de los martes".
8. **descripcion.txt · "Sirve hoy para los que cierran en la segunda quincena"**: sale en diciembre, cuando sirve para todo enero. Mejor: "Sirve para enero, y también para Carnaval y Turismo."
9. **ideas.md (En curso) dice "¿Cuándo cerrás?"**; el mensaje del reel es "¿Cerrás en enero?". Corregir al pasarlo a Hechos.
10. **Voces a escuchar, no se puede cerrar por STT:** r2 ("¿Quién…" no aparece en ninguna toma: "cierra en enero"), r16 ("bara"), r23 ("Comenta" en las cinco). La burbuja o el cartel lo salvan sin sonido. No volver a medir.

## Verificado, bien
- **Cuadro 0:** "DISTRIBUIDORAS" entero, fecha, el cartel legible, los dos personajes y las cajas "FIJO · MARTES". Es una escena en curso.
- **Cuentas:** 5 + 6 + 3 = 14; 6 + 3 = 9; 9 × 24.000 = 216.000. "Cerrados: 2 → 3" cuenta a Graciela como el primero. El 0 del panel es compatible con los 3 "para la vuelta" (no salieron el 5). Todo coincide con fuentes.md, salvo cómo se muestra la hoja de ruta (punto 2).
- **Calendario 2027:** 5-1 martes, 18-1 lunes, 4-1 lunes, 17-1 domingo. La grilla del celular está bien armada (1 = viernes). El reloj del cierre marca 14:30, como el cartel.
- **Promesas:** pregunta, guarda fechas, mueve el pedido y saltea. No dice que contesten todos ni que se venda más; la descripción aclara "a quién falta llamar". Sin "agente" ni "bot".
- **$ 216.000:** nunca dice "perdidos". Sin estadísticas; "Todos, jefe." lo corrige el propio reel con 9 de 14.
- **Textos:** voseo, tildes y signos de apertura bien en carteles, burbujas y pantallas (salvo el punto 1). Plural en "Automatizamos". Sin marcas, emojis ni rayas largas.
- **Tono:** la broma es que a Rubén le avisaron y no se acuerda; la parte 2 lo deja bien parado. "Si viene a cobrar: vuelvo en marzo." es picante, pero habla de la situación, no ofende al cliente.
- **Solución:** 24,45-54,0 = 29,5 s, 55 %. Con el cartel verde aparte.
- **Descripción:** ENERO en la primera línea, línea de la videollamada, 6 hashtags.
- **Portada:** rubro, 2 palabras en `grande`, el cartel y los dos personajes; no quema la hoja de Héctor.

## Preguntas clave
- **¿Un dueño de distribuidora se lo manda a otro? Sí.** Por "¿A mí?" / "Sí, a vos." (al que no lee los mensajes) y por "Media hora." (al que no para nunca).
- **¿El remate pega y se entiende sin sonido? Sí.** La hoja que contesta se lee entera y cada doblez cae después de la cara de Rubén. Los dos remates de la parte 2 también se leen.
- **¿La solución muestra qué compra? Sí, pero apurada** (puntos 2 y 3) y sin nombrarla al final (punto 1).
- **¿El cierre conecta? Sí.** Rubén aparece con el cartel en la mano y ENERO es el tema.

No verificado: el audio por oído ni las páginas de fuentes.md (no las volví a abrir).
