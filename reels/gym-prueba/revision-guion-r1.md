# gym-prueba · revisión de guion y datos · ronda 1

Revisor independiente (no lo construyó, no arregla nada). Visto: guion.txt, plan.md, ganchos.md, descripcion.txt,
fuentes.md, portada.json, partes/lineas.tsv, assets/tres.js (globos), ideas.md (Hechos) y el MP4
`renders/gym-prueba-final.mp4` (45,37 s) en cuadros cada 0,5 s (`renders/qa-guion-r1/hoja01-08.png`, 6x2 = 6 s por hoja)
+ tiras a 5 fps en 0,5-2,5 s (`tira-flavia.png`) y cuadros sueltos en 2,6 y 14,6 s (`par.png`).
No se abrió Chrome. El audio no se pasó por STT (eso es del revisor de sonido).

## Lo que está bien (no tocar)
- Cuadro 0: "GIMNASIOS" grande + chip "Viernes 30, 20:10." + Mauro con la planilla y el celular: escena de dolor en curso.
- Dolor con su plata, del caso: 12 renglones contados en la planilla (Flor?, la de rosado, Lucas, Seba, ??, Tati, Fede,
  Romi, Juan P., Caro, Martín, la mamá de Bruno) = 12; solo Tati y Fede con SOCIA/SOCIO = 2; 10 × $ 1.900 = $ 19.000;
  2 × 1.900 = $ 3.800; Vera 8 × 1.900 = $ 15.200 (y el contador intermedio 5 → $ 9.500 también cierra); barra 8/12 ≈ 2/3.
  "Mensajes después de la prueba: 0" y "Sin seguimiento: 0" se responden.
- Fechas de enero de 2026 verificadas: 1/1/2026 es jueves → martes 13, miércoles 14, jueves 15, viernes 16, lunes 19,
  viernes 30 ✓. "Dos semanas antes" (30 → 14, 16 días) aceptable. El mensaje del jueves dice "ayer" = miércoles ✓;
  "lunes a las 19" = Funcional 19:00 que probó ✓. Celular de la tablet "099 412 873" empieza con el "099 4" de la planilla ✓.
- Solución en pantalla de ~20,5 a 45,4 s (≈ 55 %): ficha en la tablet, mensaje que sale solo, lista con recordatorio y
  "Llamar", panel Pruebas → socios. Se entiende qué se compra y es algo que Scalerics vende (CRM + automatización), sin
  prometer de más ("Lo escribe la dueña una vez"; el mensaje no promete descuentos).
- Cartel verde "Dos semanas antes, enfrente…": no dice Scalerics ✓. Nada de "bot/chatbot", ni marcas, ni logos; la
  palabra WhatsApp solo en descripcion.txt. Voseo correcto en todo lo visible ("Comentá", "guardame", "mirá").
- Remates: "Pero la clase se la di yo." / pausa / "Y la botella." pega; "Me la regaló el de enfrente." es buen remate del
  remate; Mauro comentando "PRUEBA" cierra con callback y lo deja bien parado (hizo bien su parte, le faltó el día
  siguiente). Vera amable, lo saluda. ¿Un dueño de gimnasio se lo manda a otro? Sí.
- Q5 es el contraplano exacto de P4 con "ESTUDIO MAURO" legible en la puerta de enfrente: se entiende quién es quién.
- No repite ganchos de Hechos (gym-baja, gym-cupo, pizzeria-pedidos, parrilla-no-vuelve, dist-pedidos-lunes).
- Palabra PRUEBA: en voz, en la tarjeta (recuadro verde, ~40,5-43,5 s) y en la primera línea de descripcion.txt ✓.

## Defectos

1. **0,0-2,4 s · ALTA · "¿o Flavia?" no aparece nunca en pantalla.** La burbuja dice solo "Flor…" (0-1,0 s); de 1,1 a
   2,4 s el inserto de la planilla va sin burbuja y a 2,5 s ya entra "Gomería, buenas.". Sin sonido se pierde la mitad
   del primer chiste, y la portada (`grande` "¿Flor? ¿Flavia?") promete una frase que el video mudo no muestra.
   Sugerencia: burbuja "Flor… ¿o Flavia?" (con "Flavia?" en el recuadro verde) sobre el inserto, desde que se dice hasta
   "Gomería", o mantener el plano de Mauro y meter el inserto después.

2. **2,5-3,4 s · MEDIA · "Gomería, buenas." parece dicho por Mauro.** La burbuja de teléfono (estilo TEL, apenas más
   azulada) cae con la cola sobre la cabeza de Mauro; sin sonido se lee como que él atiende una gomería. Sugerencia:
   burbuja de teléfono inconfundible (cola al celular de la oreja, ícono de tubo o borde punteado / ondas, etiqueta
   chica "por teléfono"), y la misma para la de Pilar (defecto 3).

3. **~32,5-33,5 s · BAJA · "¡Justo te iba a escribir!" de Pilar sale de la cabeza de Vera.** Mismo problema que 2 (por
   contexto se infiere, pero confunde). Misma solución.

4. **portada · MEDIA · La portada no está hecha.** No existe `portada.png` ni `portada-src/fondo-limpio.png` (el json
   apunta ahí y dice "borrador del guionista"). Además `chica` "La de la prueba." no es contexto de tiempo/lugar como
   pide la regla ("Lunes, 8 de la mañana."): mejor "Viernes, 20:10." o "La clase de prueba.". `grande` "¿Flor? ¿Flavia?"
   está bien (y obliga a resolver el 1). Fondo: Mauro con planilla y celular, sin el chip ni la burbuja.

5. **descripcion.txt línea 1 · BAJA · "te mandamos" ≠ voz y tarjeta "te mando".** Los precedentes (contable-consultas,
   corralon-presupuesto) copian la frase exacta. Sugerencia: "Comentá PRUEBA y te mando cómo funciona para tu gimnasio."

6. **40,5-43,5 s · BAJA · La CTA la dice Vera, dueña de un estudio de la competencia, en primera persona.** Sigue la
   convención de la línea (Adriana, Gustavo, Rubén dicen "te mando"), y que Mauro le comente PRUEBA justo a ella es
   gracioso; no lo cambiaría. Solo verificar que la línea chica final ("Pruebas con seguimiento automático ·
   scalerics.com") quede al menos 1,5 s legible para que quede claro quién responde (hoy ~43,5-45,4 ✓).

7. **8,5-10,5 s · BAJA · "$ 19.000 por mes que no entraron" supone que los 10 se habrían anotado.** Vera, con seguimiento,
   anota 8 de 12, no 12. Es del caso y no es estadística, así que aceptable; si se quiere más honesto: "10 se fueron sin
   que nadie les escribiera" + "$ 19.000 por mes que quedaron en la planilla", o dejarlo.

8. **25,5-27,5 s · BAJA · El chat se parece mucho al de WhatsApp en layout** ("en línea", flecha atrás, avatar redondo,
   chip de fecha "JUEVES", doble tilde con hora). Colores de marca y sin logo, así que no viola la regla; si se quiere
   alejar más: sacar "en línea" o el doble tilde.

9. **10-16 s y 36-39 s · BAJA · Graciela con bufanda de rayas verde y blanca con flecos** (el plan decía toalla en la
   mano): se lee como bufanda de hinchada (verde y blanco a rayas recuerda a Racing de Montevideo). En un gimnasio,
   mejor una toalla lisa crema o verde sin rayas.

10. **13-15 s · BAJA · "VERA" casi no se lee en P4:** el push-in deja "ERA · FUNCIONAL" / "FUNCIONA" cortado; el nombre
    del estudio de enfrente recién se lee entero a los ~20,5 s (Q1). Sugerencia: que el cartel entre completo al menos
    1 s antes de "Se anotó enfrente." (ayuda a "quién es quién" sin sonido).

11. **33,5-36 s · BAJA · El chip "Fin de enero." pisa los renglones de la planilla** (tapa "Romi"). Es de arte, lo anoto
    porque tapa datos del caso: moverlo a la franja de "Estudio Mauro" o subir la planilla.

12. **general · BAJA · Duración 45,4 s** (el tope con diálogos es ~45 s y el plan decía recortar si pasaba de 45). Si hay
    que tocar, los recortes del plan (Q3, Q4) sin tocar la pausa de "Y la botella.".

13. **ideas.md · BAJA · tercer reel de gimnasios con Mauro en 10 días** (gym-cupo 25-11, gym-baja 01-12, gym-prueba
    04-12, más pilates-cuota 17-11). No rompe la regla (no repite rubro en dos seguidos: el anterior fue dist-armado),
    pero conviene que el próximo de gimnasios espere. Además, la línea de En curso dice "el mensaje con la promo para
    anotarse" y el reel (bien) no promete promo: corregir esa línea al pasarla a Hechos.

Conteo: 13 (1 ALTA, 2 MEDIA, 10 BAJA).
