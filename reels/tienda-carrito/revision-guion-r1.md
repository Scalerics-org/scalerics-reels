# tienda-carrito · revisión de guion y datos · ronda 1

Revisor independiente (no lo construí). Base: CLAUDE.md ("ANTES QUE TODO" 1-7, 8c, 8d, paso 4), plan.md, guion.txt,
descripcion.txt, portada.json, fuentes.md, ganchos.md, NOTAS-constructor.md, gen.mjs, assets/tres.js (textos de canvas,
globos y rótulos) y `renders/tienda-carrito-final.mp4` (47,5 s, cuadros cada 0,5 s y recortes) + `portada.png`.

## Lo que está bien (verificado)
- Cuadro 0: "TIENDAS ONLINE" grande en recuadro verde + chip "Jueves 17, 9:00." sobre el depósito lleno de carritos, con
  la burbuja "Pao, ¿y estos quiénes son?" ya en pantalla. Escena del dolor en curso. OK.
- Fechas de 2026 correctas (python): miércoles 16, jueves 17, viernes 18, jueves 24, viernes 25, sábado 26 de diciembre;
  el calendario arranca el 1 en martes, 24 y 25 tachados y 26 con círculo (P3), 18 en verde (Q4). OK.
- Números coherentes en todas partes: 3.290 + 1.090 = 4.380; + envío 190 = 4.570; panel 23 · $ 61.400; Lucía $ 2.290 y
  Rodrigo $ 1.490 coinciden con los renglones "Invitado" de P1 (buen callback); 23 − 1 = "veintidós"; 9 recuperados
  $ 26.100; 21:40 → 22:40; "llega el viernes 18" y "Viernes 18. ¡Pao, llegó!". Contador intermedio 6 → $ 17.400 (6 × 2.900),
  aceptable como animación.
- Solución: parte 2 + cierre de 22,45 a 47,5 = 25,05 s (53 %). Se entiende qué se compra (paso 1 con nombre y WhatsApp,
  mensaje con el carrito y "Terminar mi compra", Pagado ✓, panel de recuperados).
- CARRITO en pantalla (tarjeta del cierre), en la voz (pa8) y en la primera línea de `descripcion.txt`; descripción con la
  línea de videollamada antes de los hashtags y "Armamos" en plural. OK.
- Cartel "Una automatización más tarde…": no dice Scalerics, entra entero. OK.
- Callbacks: mismo "Pao, ¿y estos quiénes son?" → "Graciela, Lucía, Rodrigo… Y pagaron."; misma llamada de la nieta;
  "Es para Navidad." → "De esta." con el calendario del 18. Remate "¿Para la del año que viene?" con pausa y primer plano:
  pega y se entiende sin sonido. Remate del remate "Esos vuelven para Carnaval." bueno. ¿Una dueña se lo manda a otra? Sí.
- Nadie queda mal parado (a Graciela la interrumpe la nieta; Paola seca, no enojada).
- Sin marcas reales, logos ni colores de apps; llamada, chat y tienda genéricos; "WhatsApp" solo como palabra del campo.
- Ortografía de todo lo visible revisada (Comentá, Miércoles, Lámpara, veintidós, ¿…?, ¡…!, Envío, Llegó): sin errores.
  Sin rayas largas (—) en textos visibles ni en descripcion.txt.
- Sin datos de afuera: fuentes.md declara todos los números como del caso. OK.
- Rubro distinto del reel anterior de la corrida (dist-descuento).

## Defectos

1. **27,5-31,0 s (Q2, mensaje "Envío a Montevideo: $ 190 · Llega el viernes 18") · MEDIA · honestidad del producto.**
   En la parte 2 la tienda le pidió a Graciela solo nombre y WhatsApp, y ella se fue en "Siguiente: Envío ›" (antes de
   cargar la dirección). El mensaje automático no tiene cómo saber que es "a Montevideo" ni el día exacto de llegada.
   Promete algo que la automatización no puede saber. Sugerencia: que el paso 1 pida también el departamento ("Tu
   nombre / Tu WhatsApp / Departamento: Montevideo"), o que el mensaje diga "Envío en Montevideo: $ 190 · si comprás hoy,
   llega el viernes 18" (o "Envíos desde $ 190").

2. **41,7-44,4 s (Q5, "¿Y los de Carnaval?" / "Volvieron hoy.") · MEDIA · sobrepromesa + falta el número.**
   El plan pone la tablet "Recuperados: 9 → 11 ✓" en Q5, pero en el render no se ve ninguna tablet ni número (Paola queda
   detrás de Mica). Sin el 11 en pantalla, "Los de Carnaval" = los 22 restantes y "Volvieron hoy." se lee como que
   volvieron todos: contradice fuentes.md ("no se promete que vuelvan todos"). Sugerencia: mostrar el 9 → 11 de 23 en
   cuadro (rótulo o inserto de 1,2 s) y/o cambiar la línea a "Dos. Hoy." / "Algunos. Hoy.". Además, "los de Carnaval" alude a
   una frase que en la línea de tiempo de la parte 2 nadie dijo: funciona como guiño, pero el número en pantalla lo ancla.

3. **22,5-24,0 s (Q1, campo "Tu WhatsApp, para avisarte del envío") · BAJA-MEDIA · honestidad/consentimiento.**
   El número se pide "para avisarte del envío" y se usa para mandar el recordatorio de carrito (antes de que haya envío).
   Un dueño atento lo nota y es justo lo que una tienda seria no debería hacer. Sugerencia: "Tu WhatsApp, para avisarte de
   tu compra" o "para avisarte de tu pedido y del envío". (Además el rótulo del campo se ve chico en el cuadro: verificarlo
   el director de arte.)

4. **10,7-11,4 s (P2b, cartelito "Invitado · $ 4.380") · BAJA-MEDIA · bisagra de continuidad.**
   El carrito del inserto muestra arriba una caja de regalo con moño, no la caja "FREIDORA DE AIRE" ni la de "SET DE 6
   COPAS" que se acaban de ver en el celular de Graciela (el plan lo pide así). El monto ayuda, pero la conexión "este
   carrito es el de Graciela" sería instantánea con la caja de la freidora a la vista. Sugerencia: encuadrar el carrito de
   Graciela con la caja de la freidora y la de copas arriba del regalo.

5. **portada.png · MEDIA · punto 7 de "ANTES QUE TODO".**
   Textos correctos (chica "23 carritos llenos." 3 palabras · grande "¿Quiénes son?" 2 palabras entre signos · sello
   "TIENDAS ONLINE" · verde #5ce611 · navy · todo entre y 285 y 1635). Pero el fondo no cuenta "23 carritos llenos": la mitad
   de arriba es la nuca y media cara de Paola tapando a Mica, los carritos apenas asoman abajo a la izquierda y la franja
   superior (y 0-300) es navy oscuro con el cartel CASA PAO. Sugerencia: un fondo limpio con las filas de carritos llenos
   ocupando la mitad de arriba y las dos caras de frente (cámara más alta/abierta de P1, o Mica sentada adentro del carrito
   con las filas detrás, la alternativa del plan).

6. **0,0-1,0 s (cuadro 0, burbuja de Mica) · BAJA.** Mica queda chica detrás de Paola y la burbuja "Pao, ¿y estos quiénes
   son?" se ubica sobre Paola: sin el "Pao," se leería como que pregunta Paola. Se entiende igual; mejor si la cola apunta
   claro a Mica o Mica se ve más (ya anotado como flojo por el constructor).

7. **38,0-40,0 s (Q4, Graciela con la freidora) · MEDIA (para el director de arte, visto al pasar).** La burbuja "¡Pao,
   llegó! Y es para Navidad." tapa media cara de Graciela (se ven solo los anteojos y la boca) y en 39,0 el chip "Viernes
   18." queda fantasma semitransparente detrás de la burbuja.

8. **Duración 47,5 s · BAJA.** CLAUDE.md pide con diálogos "hasta ~120 palabras y ~45 s"; queda 2,5 s por encima. Si se
   recorta algo, mejor en Q3m (las cajitas en la mesa, plano chato según el constructor) que en los remates.

9. **Paso a publicar · BAJA (nota de programación).** Es el 2.º reel de Casa Pao en 3 días (tienda-paysandu, 03-12, con
   la misma Graciela y el mismo sello TIENDAS ONLINE) y repite el mecanismo de aviso automático por WhatsApp de gym-prueba
   (04-12). No publicarlo pegado a tienda-paysandu; anotarlo en "Hechos".

10. **gen.mjs (comentarios) · BAJA, no visible.** Quedan comentarios de tienda-paysandu ("Comentá ENVÍOS", "Lunes de
    diciembre, 8:00.", "Una tienda online más tarde…", chips de P4/Q2/Q3t). No salen en pantalla (los textos reales son los
    correctos), pero confunden en la próxima corrección.

## Veredicto
Sin defectos altos de guion/datos. Antes de entregar: corregir 1 y 2 (honestidad del producto: dirección que la tienda no
conoce y "Volvieron hoy" sin el 11), y rehacer la portada (5). 3 y 4 son cambios chicos de texto/encuadre que conviene hacer
en la misma pasada.
