# dist-los-cajones · revisión de guion y datos · ronda 1 (01-01)

Mirado: `renders/dist-los-cajones-final.mp4` (53,0 s, versión de revisión a 15 fps) cada 0,5 s, más tiras de 5 a 7 fps en 6,2-7,8, 8,4-9,6, 36,2-37,5 y 38,9-40,4; guion, ganchos, fuentes, descripción, portada, notas del constructor y `medidas.tsv`. No escuché el audio. Abrí tres fuentes: Guernsey Dairy, Montevideo Portal y Ecosire.
**ALTA 0 · MEDIA 4 · BAJA 11. Ningún arreglo pide regenerar voces.**

## MEDIA
1. **42,0-50,0 · el panel y el final no cierran con las fechas.**
   - Walter devuelve los suyos el "Lunes, 10:00."; enseguida el panel "esta semana" ya dice 138 de 140, y el chip siguiente es "El depósito, 11:00.". Parece que toda la semana de reparto pasó en una hora.
   - "Comprados este mes: 0": en la parte 1 compró 120, y "Otro lunes" puede ser del mismo mes. El que presta atención ve una contradicción justo en el número que vende.
   Reemplazos: chip de Q5, **"El depósito, viernes."**; última fila del panel, **"Comprados" / "esta semana" · 0** (`assets/tres.js`, línea 598; se edita en `partes/src/05`). Actualizar `guion.txt` y `fuentes.md`.
2. **40,3-43,75 · las dos pantallas que muestran lo que se compra no se llegan a leer.** El celular del Ruso (unas 14 palabras y números) está 1,7 s y la tilde de Walter sale recién a los 41,06; la tablet (otro tanto) está 1,75 s. No hay voz que ayude, y es el número que mejora.
   Arreglo: Q3c a **2,1 s** y la tablet a **2,6 s** (1,25 s más). Para no alargar: 0,35 s de Q1c (29,7-31,7, tiene tres datos), 0,3 s de Q2 (31,7-33,9), 0,3 s de la espera antes de "Ni uno, Rubén." (5,3-6,8) y 0,3 s del último silencio de Q3 (39,7-40,3). Además, que en la tablet entre primero "Volvieron 138" con "Para devolver: 140" y 0,6 s después las dos filas de abajo.
3. **6,5-8,5 · no se ve que la mesa se mueva.** Rubén apoya la mano y el mantel y el plato casi no cambian. Sin sonido, "Ojo con la mesa." sale de la nada, y es todo el chiste del escalón más flojo.
   Arreglo: al apoyar la mano (6,5), la mesa se inclina **4-5° hacia Rubén**, el plato se corre unos 8 cm y una empanada se cae o queda al borde; vuelve con un rebote. Rubén saca la mano o la deja quieta. Mismo audio.
4. **23,9-31,7 · parece que confirma el chofer, no el cliente.** El Ruso tiene en la mano un celular con "12 cajones" y el botón "Confirmar"; después esa misma pantalla aparece a pantalla llena y un dedo la toca. Que el comercio confirme desde su celular es lo que evita la discusión, y no se entiende.
   Arreglo: en el celular chico del Ruso (`CEL_U`, línea 506), cambiar "Confirmar" por **"Anotado"**; y en la pantalla grande, debajo de "Súper Héctor" o como chip arriba, **"El celular de Héctor"**.

## BAJA
5. **31,7-33,9 · el aviso sale sin fecha.** El chip "Viernes, 18:00." entra recién en 33,9, con Walter; el guion lo pide desde el principio de Q2. Ponerlo sobre el celular desde 31,7, o **"Viernes, 18:00"** dentro del globo, al lado de "Hola, Walter.".
6. **36,3-40,3 · Walter queda triste.** Cejas caídas hasta 39,2 y después serio. El guion dice "y le parece razonable". El dueño que mira puede pensar "le saco la barra y pierdo el cliente". Arreglo: desde 39,5, cejas altas, media sonrisa y un "sí" con la cabeza.
7. **40,3 · "Deja 12 llenos" no se vio.** El Ruso solo se lleva. Si entra sin otro plano, una pila de cajones con botellas lisas en el piso, a la derecha de Q3. Si no, queda: la pantalla lo dice.
8. **18,5-21,6 · la pila de Nico.** Giran los 120 de la pared, pero el segundo cajón de su pila sigue sin nombre, en primer plano. Que gire también. (Pared 120 + pila 3 = 123; no se nota.)
9. **La plata aparece recién a los 19,2 s.** El rubro y el dolor están en el cuadro 0, pero los $ 48.000 llegan tarde para el que se va antes. No pondría el número antes: quema el mejor remate. Vale acortar la parte 1 (punto 2). El precio de $ 400 no se ve en pantalla: está bien así.
10. **Lo que se compra no se nombra en el reel.** Solo "Un control de cajones". Reemplazo de la línea chica del cierre: **"Sistema a medida: quién tiene tus cajones y cuántos"** (en dos renglones si baja de 40 px).
11. **Voz contra burbuja (para el revisor de sonido).** El medidor no oyó "¿Qué" en h2 y r18, ni "Es" en u16, en ninguna de las dos tomas. Alguien tiene que escucharlas: "¿Qué cajones?" es la frase que vuelve. Con la burbuja se entiende igual; regenerar solo si de verdad falta la palabra.
12. **portada · "Te los dejé acá."** parte en dos renglones y deja "ACÁ." solo; además no es contexto, es otra frase. Reemplazo de `chica`: **"Lunes, 9:00."** (un renglón). `grande` y `sello` están bien.
13. **descripcion.txt · "anotado desde el celular y confirmado por el comercio"** es correcto pero la oración es larga. Reemplazo: **"Hacemos sistemas a medida para tus cajones y envases retornables. El chofer anota en el celular cuántos dejó y cuántos se llevó, el comercio lo confirma y vos ves cuántos tiene cada cliente."** El resto queda.
14. **fuentes.md.** Guernsey dice además que volvieron unos 1.000 cajones tras un pedido público, muchos rotos: sumarlo. La dirección guardada termina en `css/reset.css`: abre, pero conviene buscar la de la nota. La de Montevideo Portal nombra marcas de cerveza: no citarla en comentarios.
15. **Duración 53,0 s**, por encima de los ~45 s de CLAUDE.md. Que los arreglos no la alarguen.

## Lo que está bien
- **¿Se lo manda a otro dueño?** Sí, por "¡Y ya vienen con tu nombre!": sorprende, duele en plata y nadie lo explica. Es el mejor momento del reel.
- **Los otros remates:** "Vení, sentate." pega desde el primer cuadro; "Es reciclada." / "Ya la conocía." pega con el plano que se abre; "Parate, Héctor." es el mejor de la parte 2, porque muestra el sistema y hace reír; "Es retornable." contesta a "reciclada"; el final da vuelta el principio, con la misma frase y el mismo encuadre. El único flojo es el de Graciela (punto 3).
- **Cuentas:** Héctor, 3 + 3 + 4 + 1 = 11 contados en pantalla, y el asiento, 12; íconos del celular, 12. Walter, 15 + 4 + 1 = 20; íconos, 20; 20 − 20 + 12 = 12. 120 × $ 400 = $ 48.000. 140 − 138 = 2, los de Panadería Rosa.
- **Cuadro 0:** "DISTRIBUIDORAS", la pregunta y "RUBÉN" en el asiento, sin sonido.
- **Promesa razonable:** dice cuántos tiene cada uno, no dónde está cada cajón; 2 no volvieron. Las tres fuentes abiertas dicen lo que `fuentes.md` les atribuye. En el reel no hay datos externos.
- **Textos:** voseo, tildes y signos correctos. Sin rayas largas, emojis, "bot" ni muletillas. Las burbujas dan tiempo de leer.
- **Marcas:** ninguna. **Nadie queda mal:** nadie acusa a nadie, no se dice de dónde los sacó Nico, y Rubén hace lo mismo que Héctor.
- **Cierre:** CAJONES sale de la historia, está libre y coincide en voz, tarjeta y descripción. La descripción tiene la línea de la videollamada.
- **No repite chiste.** El final dado vuelta se parece al de `dist-la-factura` (30-12): no publicarlos pegados.
