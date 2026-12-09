# dist-vacaciones · revisión de guion y datos · ronda 1 (revisor independiente, 09-12)

Base: CLAUDE.md, plan.md, guion.txt, partes/*.txt y lineas.tsv, partes/rec/medidas.tsv, fuentes.md, descripcion.txt,
portada.json/portada.png, NOTAS-constructor.md, compositions/*.html, textos de assets/tres.js y gen.mjs, hojas
renders/snap/p2/h0-h72 (cada 0,5 s). STT de Google corrido de nuevo sobre assets/voice/r4, r5, h1, r8 (no se escuchó).

**Veredicto general:** el chiste pega. "¿Estás de vacaciones? No te molesto. Le pido a otro." / "¡No! ¡Molestame!" es un
remate fuerte y muy de dueño, y "Acá descanso más." funciona como remate del remate. Un dueño de distribuidora se lo manda
a otro. DISTRIBUIDORAS está en el cuadro 0 sobre la escena ya en curso. Rubén es distribuidor (nada de almacén ni de
vecinas). El cierre "Comentá PLAYA" está en pantalla, en la voz y en la primera línea de descripcion.txt, y la línea de la
videollamada también está. Hay callbacks claros: el mismo encuadre y el mismo audio en Q1, "Lo tengo acá." y "Le pido a
Nico." / "Molestalo a él.". El cartel no dice Scalerics. Lo que falla es la lógica interna de la parte 2 (dos
contradicciones) y el riesgo de que la voz no diga el remate.

## Defectos

1. **ALTA · contradicción "Cero llamadas" · Q5, 39,6-41,0 s (r8) + panel "Consultas a Rubén 0" (assets/tres.js:1071).**
   En Q4 (34,3-38,5 s), Graciela **llama** a Rubén y él atiende ("Eso. Molestalo a él."). Dos segundos después Rubén dice
   "Dieciocho pedidos. Cero llamadas." y el panel marca "Consultas a Rubén: 0". El remate final de la solución contradice lo
   que acabamos de ver, y el que mira con atención lo nota. Además la voz dice "llamadas" y el panel dice "Consultas".
   Corrección (elegir una):
   (a) Voz r8 "Dieciocho pedidos. Una llamada. Para saludar." y panel "Llamadas a Rubén: 1" (el chiste se mantiene);
   (b) voz "Dieciocho pedidos. Ninguno me esperó." y panel "Pedidos que esperaron a Rubén: 0";
   (c) en Q4, Graciela le **escribe** en vez de llamar (burbuja de chat; "Le pido a Nico." / "Eso. Molestalo a él." como
   respuesta), y así "Cero llamadas" queda verdadero (en ese caso el panel también tiene que decir "Llamadas a Rubén").

2. **ALTA · orden imposible: el pedido de Graciela se arma antes de que lo pida · Q3 32,5-34,3 s vs Q4 34,3-38,5 s.**
   La tablet de Darío muestra "Pedido 214 · Rotisería Graciela" y lo marca "Armado ✓" (33,8 s). Recién después Graciela
   llama para pedir y aparece "Pedido · Rotisería Graciela · Tomado por Nico · $ 86.000" (38,55 s).
   Corrección: poner Q3 **después** de Q4 (el pedido que toma Nico cae en la tablet de Darío con su lugar; cierra mejor el
   callback de "¿Dónde quedó lo de Graciela?"), o que la tablet muestre el pedido de **Súper Héctor** ($ 112.000), que se
   acaba de cargar en Q2. Si se cambia, ajustar el texto de la caja "PED. 214" y los SFX.

3. **MEDIA (ALTA si se confirma al oído) · el remate puede sonar al revés · 15,7 s (r5, toma 08-ruben-c).**
   El STT oye "no molestarme" en las tres tomas y también en el archivo final. "¡No molestarme!" significa lo contrario
   ("no me molestes") y mata el chiste. El texto de la burbuja está bien, pero hay que **escuchar** r5. Si se oye
   "-arme" o "No" pegado a "molestame", regenerar con "¡No!" y "¡Molestame!" en dos tomas separadas, pegadas con 0,15 s, o
   con un prompt de tono que marque "mo-LES-ta-me, sin r". Lo mismo para r7 "Molestalo" (el STT oye "molestarlo"; ahí el
   sentido se mantiene, gravedad baja).

4. **MEDIA · "¿Sin llamar a Rubén?" puede perder el "Sin" · 29,7 s (h1, toma 12-hector-c).** El STT oye "Llamar a Rubén" y
   el archivo arranca sin silencio previo. "¿Llamar a Rubén?" invierte el sentido: parece que Héctor pide llamarlo.
   Escuchar. Si falta, regenerar ("¿Y sin llamar a Rubén?" ayuda a que el "sin" no se coma) o elegir la toma -a.

5. **MEDIA · "Que está acá." puede sonar "Estaca" · 8,8 s (r4, toma 06-ruben-a).** Es el remate de la escena del
   cuaderno. El STT oye "Estaca" y en las otras tomas "Ítaca". La burbuja lo salva sin sonido, pero con sonido puede no
   entenderse. Escuchar. Si el "Que" no está, regenerar como "Que está acá, en el bolso." o "Y está acá." (más claro).

6. **MEDIA · texto pisado en la interfaz de la solución · Q5i ~39,7-41,0 s (tres.js:1070, fila2 "Cobrado").** En los
   cuadros 79-81 de p2 se lee "Cobrad$ 410.000": el monto pisa la etiqueta. Es la pantalla que resume lo que compra el
   dueño. Achicar el monto, correrlo a la derecha o poner la etiqueta y el monto en dos renglones.

7. **MEDIA · la solución en pantalla ocupa menos de la mitad · parte 2 = 22,85 s de 45,7 s (50,0 %) contando el cierre de
   3,36 s.** Sin el cierre, la solución dura 19,5 s (42,6 %), y Q1 (3,4 s) es playa sin interfaz. Las pantallas que
   explican qué se compra duran poco: el resumen Q5i dura ~1,3 s con 6 datos, que no se alcanzan a leer, y la tablet Q3i
   ~0,5 s. CLAUDE.md, "ANTES QUE TODO" 3, pide la mitad o más. Corrección: recortar ~1,5 s de la parte 1 (P2 de 3,8 a
   8,3 s es largo; P5 se puede apretar) y dárselos a Q5i (≥ 2,2 s) y a Q3i (≥ 1 s).

8. **MEDIA · repite estructura y datos de reels muy recientes (ideas.md, "Hechos").**
   - `vete-historia` (04-12, hace 5 días): alguien de vacaciones en la playa, en reposera con el mate, a quien llaman
     porque "eso lo sabe" solo esa persona; la parte 2 con la persona en la playa sin que le suene el celular. Es la
     misma premisa y la misma escena, con la misma playa reusada.
   - `dist-precio-viejo` (08-12, ayer): la pregunta de precio entre Nico y Rubén, Súper Héctor y el **aceite a $ 1.290**,
     el mismo dato.
   - `el-divorcio` (31-10): "¿Un cuaderno?" / "Que está en mi mochila", casi la misma frase que "Está en el cuaderno." /
     "Que está acá.". También `houston-marta` y `si-te-vas-una-semana` (vacaciones + cuaderno).
   No frena la entrega, porque el remate nuevo ("¡Molestame!") es propio, pero conviene: cambiar el producto de la ficha
   de Héctor (otro producto y otro precio, no el aceite a 1.290) y anotar en "Hechos" que la playa ya salió en
   vete-historia, para no volver a usarla en un buen tiempo.

9. **MEDIA-BAJA · el cuaderno remite a la libreta del fiado · 8,3-10,2 s (etiqueta "PRECIOS · CLIENTES · DEBEN", con DEBEN
   en rojo, tres.js:723) + página "Rotis. Ana debe" (tres.js:743) + burbuja muda "¿Héctor nos debe?".** CLAUDE.md prohíbe
   la libreta del fiado. En una distribuidora es cuenta corriente, pero "DEBEN" en rojo y a mano sobre un cuaderno es
   justo esa imagen. Corrección: etiqueta "PRECIOS · CLIENTES · SALDOS"; página "Rotis. Ana · saldo"; burbuja "¿Héctor
   tiene saldo?" o "¿Héctor está al día?" (además hace callback directo con "Y estás al día.").

10. **MEDIA-BAJA · portada · portada.json / portada.png.** Cumple el sello DISTRIBUIDORAS, el navy, el velo, el verde, el
    `chica` en 4 palabras y el `grande` como frase que se escucha. Pero: (a) el fondo es Rubén **relajado** a t 0,1 (no
    se ve el dolor: ni el celular sonando ni el cuaderno), y CLAUDE.md 7 pide personajes o la escena del dolor; (b)
    "JEFE, ¿A / CUÁNTO?" se corta mal (el "¿A" queda colgado al final del renglón). Corrección: fondo limpio de P2c
    (~8,9 s, Rubén con el cuaderno levantado) o de P1i/P2 (Rubén con el celular al oído y el sombrero levantado); forzar
    el corte "Jefe," / "¿a cuánto?" o usar "¿A cuánto, jefe?".

11. **BAJA · día de la semana equivocado · lock screen "martes 2 de enero" (tres.js:1057, Q1/Q5 y P1i).** El enero que
    viene (2027) el 2 cae sábado. Sacar el día de la semana ("2 de enero") o poner "sábado".

12. **BAJA · "Súper Pocitos 1.340" en la página del cuaderno (tres.js:743).** Puede coincidir con un comercio real del
    barrio. Cambiar por un nombre inventado ("Kiosco Lu 1.340", "Súper Ana 1.340").

13. **BAJA · en el depósito se ve el cartel "B-2" junto a la caja que escanea Darío · Q3b ~33,4-34,2 s (cuadros 67-68),
    mientras la tablet dice "B-3".** Puede leerse como que lo saca del estante equivocado, que es el chiste de
    `dist-armado`. Encuadrar para que se vea "B-3" o tapar el B-2.

14. **BAJA · Graciela en P4 (g1, toma 07-graciela-a): el STT oye "le pido otro" sin la "a".** Escuchar. Si se come la "a",
    usar la toma -b o -c, que la tienen.

15. **BAJA · r1 con atempo 1,3:** "Diez días sin la distribuidora." se pidió "saboreando la frase, casi un suspiro", y
    acelerada un 30 % puede perder el alivio, que es lo que arma el contraste con Q1. Escuchar. Si suena apurada, bajar a
    ×1,15.

## Verificado sin problemas
- Cuadro 0: "DISTRIBUIDORAS" grande arriba, Rubén ya en la reposera con la burbuja, chip "2 de enero, 10:00. Día 1 de 10".
- Números coherentes entre sí y del caso, sin estadísticas: llamadas 3 → 17 → 41; día 3 con 6 pedidos frenados por
  $ 380.000; Graciela $ 86.000 en las dos partes; vuelve el día 4 (5 de enero) con "Vacaciones: 3 de 10"; 18 pedidos por
  $ 640.000 con $ 410.000 cobrados, que incluye $ 112.000 + $ 86.000. fuentes.md lo explica bien.
- Cierre: "Comentá PLAYA y te mando cómo funciona para tu distribuidora" en la tarjeta, en la voz r9 y en la línea 1 de
  descripcion.txt; "Agendá una videollamada gratis en scalerics.com (link en el perfil)" está; hay 6 hashtags.
- Cartel "Un sistema más tarde…", sin "Scalerics".
- Voseo y plural: "Hacemos el sistema…", "Comentá", "Escaneá". Ortografía y tildes revisadas en burbujas, chips, rótulos,
  ficha, tablet, resumen y tarjeta: sin errores (salvo el pisado del punto 6). Sin rayas largas, sin emojis, sin "bot" ni
  "chatbot", sin marcas reales ni logos. Nadie queda humillado: Rubén se ríe de sí mismo y Graciela es amable.
- Rubén es distribuidor (la oficina vidriada, el depósito, los vendedores, clientes que son comercios); nada de almacén,
  fiado explícito ni vecinas (ver el punto 9 por el "DEBEN").
