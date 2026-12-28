# gym-la-cuota · revisión independiente de guion y datos · r1 (28-12)

Sobre `renders/gym-la-cuota-final.mp4` (51,48 s): cuadros cada 0,5 s y tramos finos en `renders/qa-guion/`. Las voces no se escucharon: se leyó `partes/rec/medidas.tsv`.
**Resultado: 0 ALTA · 3 MEDIA · 8 BAJA. Ningún arreglo pide regenerar voces.**

## MEDIA
1. **33,3-35,7 y 40,5-48,1 · panel: "6 · Vence esta semana".** No concuerda: son 6. Arreglo: "Vencen esta semana" (`partes/src/05-pantallas.js:38`), bajando la letra de 66 a ~62 si roza el borde.
2. **33,3-35,7 · mismo bloque: "aviso programado".** Se contradice con el rótulo de 26,4-29,2 ("El aviso sale solo, 3 días antes"): el día 20, a los que vencen hasta el 23 el aviso ya les salió. Arreglo: "aviso automático" (misma línea; vale para los dos casos).
3. **Portada · "Ocho, nueve… / ¿Diez qué?" no dice de qué trata.** Sin "la cuota" parece un chiste de contar; el dueño no ve su dolor. Arreglo: `chica` = "Nueve, la cuota…", dejando `grande` y `sello`. El plan pedía no mostrar "la cuota": recomiendo cambiarlo, porque es justo el chiste y son 3 palabras. Solo se rehace la portada.

## BAJA
4. **31,5-33,3 · Graciela:** el rótulo "Graciela · Pagada ✓" aparece con la burbuja "Ni parece que debo." todavía puesta, y su celular sigue mostrando el botón sin pagar. Arreglo: sacar la burbuja cuando entra el rótulo; si es fácil, pasar la pantallita a verde.
5. **33,3-33,6 · el 171 sube contando (se ve 153)** con 6, 3 y 180 fijos: por un instante no suma. Arreglo: arrancar en 171.
6. **18,2-19,9 · "¿Pagaron? No sabe":** falta el sujeto. Arreglo: "¿Pagaron? Ni idea" (`07-escena.js:19`).
7. **37,9 · "¿Diez qué?" en la parte 2:** sin "la cuota" en el medio, la pregunta tiene menos motivo; se sostiene como eco y por la cara desconfiada. No tocar.
8. **49,6-51,5 · "La cuota se avisa, se cobra y se anota sola":** vale para lo que se paga por el link; el efectivo se marca a mano (`fuentes.md`). En la descripción, "Cuando paga, queda registrado solo" → "Cuando paga por el link, queda registrado solo".
9. **Duración 51,5 s, por encima de los ~45 s de la guía.** Parte 2 + cierre = 50,3 %; sin el cierre, 44 %. Cumple como lo contaron los reels anteriores. Si hay que recortar, sacar de la parte 1 (9,5-11,2, el plano quieto de "Diez días que venció la cuota.").
10. **Voces a oír por una persona:** "¿Diez qué?" (el STT oyó "10 kg"; suena dos veces), "Descansá" ("descansar"), "Comentá" ("Comenta"). Las burbujas y la tarjeta cubren el sentido.
11. **Parecido con hechos:** `pilates-cuota` (17-11) tiene el mismo producto y una pregunta cercana ("¿te pagué marzo?" / "Ahora me fijo."). El chiste central (la cuota escondida en el conteo) es nuevo, igual que los remates. Es el tercer gimnasio en una semana (`gym-pausa` 22-12, `gym-el-lunes-arranco` 24-12): no publicarlo pegado a esos ni a `pilates-cuota`.

## Verificado, bien
- **Cuadro 0:** "GIMNASIOS" grande, Leandro ya abajo y el 8 puesto. "la cuota" en rojo a 1,8 s.
- **Sin sonido:** se sigue entero con números, burbujas y cartelitos. "Once. Doce." y "Nueve… diez." no tienen burbuja, pero los cubre el número gigante.
- **Números:** 171 + 6 + 3 = 180; 11 × $ 1.900 = $ 20.900; 24 repeticiones.
- **Fechas:** vence el 10; día 20 = "diez días que venció"; aviso el 7 y recordatorio el 13, a 3 días; panel "pagó el 7" y "pagó el 13"; relojes 19:40 y 10:00 iguales al chip; 18:55 antes de 19:00. No aparecen días de semana.
- **Texto:** voseo y tildes correctos en pantalla, descripción y portada (salvo el punto 1). Sin rayas largas ni emojis.
- **Marcas y promesas:** ninguna marca; chat genérico. Quedan 3 atrasados: no promete que paguen todos. $ 20.900 figura como "sin marcar", no como perdido. Sin estadísticas.
- **Nadie humillado:** Mauro tiene vergüenza, no enojo; Leandro se olvidó y pregunta de buena fe; Graciela gana el último chiste. Nada sobre los cuerpos.
- **Qué se compra:** aviso con pago, recordatorio y panel, todo en pantalla.
- **Palabra de cierre:** SENTADILLA en voz, tarjeta y primera línea de la descripción.
- **Remate:** pega. "Te dije. Entre la nueve y la diez." es lo que un dueño le manda a otro; "Por las dudas, hacé diez." lo sube, y el 9 → 10 de Graciela en una sola bajada se entiende.
