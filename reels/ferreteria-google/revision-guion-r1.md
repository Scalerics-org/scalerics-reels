# ferreteria-google · revisión de guion y datos · ronda 1

Revisor independiente (no lo construyó). Base: `guion.txt`, `plan.md`, `ganchos.md`, `fuentes.md`, `descripcion.txt`,
`portada.json`, `partes/lineas.tsv` y `partes/*.txt`, `partes/rec/medidas.tsv` (sin volver a correr STT), NOTAS-constructor y
cuadros del MP4 cada 1 s en `renders/qa-guion-r1/` (f01-f47, hoja1.png, hoja2.png). MP4: 46,97 s.

## Lo que está bien (no tocar)
- Cuadro 0: "FERRETERÍAS" gigante en verde + chip "Lunes, 7:40." sobre el dolor en curso (Rulo con la mano en el caño,
  el abanico de agua, Susana, el celular con "Cerrado"). Cumple el punto 1 de "ANTES QUE TODO".
- Dolor concreto con plata del caso: la ficha vieja "Cerrado · Abre a las 10:00", el fijo que atiende otra, y el rótulo
  "En la otra: $ 3.900 / Acá: un teflón, $ 90" (f21). Números coherentes con `fuentes.md` (3.900 + 90 = 3.990).
- Solución que se entiende: editor de la ficha (horario tachado → real, fijo → WhatsApp, "Página agregada", f24-f26),
  ficha "Abierto · Cierra a las 18:30" → la página con horario, rubros, mapa y botón (f31-f33), chat "Te lo separo. Ya
  estamos abiertos." (f35), ticket $ 3.990 (f39). Se ve qué compra: página web + ficha al día.
- Cierre: "Comentá WEB" en pantalla (f44-f46, WEB en el recuadro verde), en voz (20-gustavo, oyó "Comenta web…") y como
  primera línea de `descripcion.txt`; línea de videollamada presente antes de los hashtags. Cartel sin "Scalerics".
- Marcas: Google no se nombra ni se dibuja en el video (buscador genérico, sin los cuatro colores); solo "tu ficha de
  Google" en texto en la descripción, en positivo. La otra ferretería sin nombre. Nada de posicionamiento: ni en voz, ni en
  rótulos ("El horario de verdad, en el buscador y en el mapa"), ni en la descripción.
- Afirmaciones de la interfaz (el dueño edita horario, teléfono y sitio de su ficha) respaldadas en `fuentes.md` con fuente
  oficial + independiente. Ninguna estadística.
- Voseo correcto ("Acá dice", "tenés", "Abrías", "Avisale", "Comentá", "trabajás"), sin "—", sin "bot". Ortografía de
  burbujas y carteles revisada en los 47 cuadros: sin errores ("m'hijo", "teflón", "señora", "Ferretería y corralón").
- Callbacks uno a uno: "horario del padre" → "Chau, horario de papá."; "Linda bolsa." (sarcástico) → "Linda bolsa."
  (orgulloso, con la bolsa propia); "¿Qué señora?" → "¿Y la señora?" + el fijo callado; "¿quién abre a esta hora?" →
  "Gustavo. Abierto.". El cierre no es random.
- ¿Un ferretero se lo manda a otro? Sí: "Ese es el horario del padre." y la señora que atiende el fijo viejo son
  reconocibles y no dejan mal parado a nadie. El remate "Avisale a la señora." / pausa / "¿Qué señora?" pega.

## Defectos

1. **Alta · portada sin generar.** `portada-src/` está vacía, `portada-src/fondo-limpio.png` (al que apunta `portada.json`)
   no existe y no hay `portada.png`. Sin portada el reel no se entrega (paso 10b).
   Propuesta: renderizar el cuadro limpio (LIMPIO=1 / VER=portada) y correr `herramientas/portada.mjs`. Ver también el 2.

2. **Media · el `grande` de la portada ("¿A las diez?") no es una frase del reel.** El punto 7 pide la frase que el dueño
   escucha o se dice, entre signos, 2-3 palabras; "¿A las diez?" no la dice nadie (Rulo dice "Acá dice que Gustavo abre a
   las diez." y "Abrías a las diez."). Además `t: 1.0` cae en la transición al inserto del celular (f01 ya es el inserto a
   pantalla completa; el punto 7 prohíbe "una pantalla de interfaz" de fondo).
   Propuesta: `grande` "¿Qué señora?" (la dice Gustavo, es el remate, 2 palabras) sobre el primer plano limpio de Gustavo
   con el mate y la bolsa roja en el mostrador (~20,1 s, sin el globo), `chica` "Lunes, 8:30.", `sello` "FERRETERÍAS".
   Si se prefiere el baño, usar el plano general del cuadro 0 (t ≈ 0,2-0,8, Rulo + Susana + el agua llenando la mitad de
   arriba, antes del inserto) con el mismo `grande` "¿Qué señora?" no cierra (la señora aún no apareció); ahí sirve
   "¿A las diez?" solo si se acepta que no es frase literal. Recomendado: "¿Qué señora?" sobre Gustavo.

3. **Media · contradicción en Q4 (41,4-43,5 s): la taza humea y el tejido está a medio hacer, pero Gustavo acaba de decir
   "Duerme hasta las diez."** (f42-f43: taza con vapor, agujas en el tejido, reloj ~8:00). El vapor dice "está despierta",
   y el chiste del remate del remate se cae justo en el último plano antes del cierre.
   Propuesta (sin tocar la voz): sacar el vapor y dejar la taza vacía/boca abajo en el plato y el tejido guardado, o sumar
   un detalle de "duerme" (pantuflas al lado del sillón, la luz de la ventana todavía tenue). Alternativa: si se quiere el
   vapor, cambiar la línea 19 por una que no diga que duerme (requiere toma nueva: menos recomendable).

4. **Media · duración 46,97 s, por encima del techo de ~45 s para diálogos** (CLAUDE.md, "El guion") y la parte 2 + cierre
   es el 49 % (23,07 s de 46,97; con el cartel 54 %). "ANTES QUE TODO" pide la solución en "la mitad del reel o más".
   Propuesta: recortar ~1,5-2 s de la parte 1 como ya prevé `plan.md`: el plano de Susana dura ~3 s quieto (f03-f05, el
   mismo encuadre tres segundos) y P2 tiene ~1 s de Rulo antes de la llamada (f06). Con eso queda ~45 s y la solución > 50 %
   sin contar el cartel.

5. **Media · parecido con reels ya hechos del mismo producto.** `que-en-paz-descanse` (09-11) ya hizo "la ficha del
   buscador dice algo falso del local → cartel «Un sitio web más tarde…» → la ficha dice «Abierto ahora» → toca «Sitio
   web»", y `te-buscaron` (03-11) "dice cerrado, horario de hace tres años, sin web". El chiste es otro (el horario del padre,
   la señora del fijo, la bolsa de la otra) y no se repite ninguna línea, pero la mecánica de Q2 (f30-f33) es casi la misma
   de que-en-paz. No bloquea; anotarlo en "Hechos" ("misma idea que que-en-paz-descanse y te-buscaron: no repetir el horario
   en la ficha") para que no salga un quinto. Ojo también: es el 7º de ferreterías/corralones con Gustavo desde el 17-11, y
   Rulo "que se va a la otra" ya fue el eje de `ferreteria-gremio`; la próxima de este rubro debería cambiar de elenco o de
   situación.

6. **Media · audio a verificar (lo marca el propio constructor, no lo escuchó nadie):** 13-tito-a, el STT oyó "quién Abre
   hasta ahora" en vez de "a esta hora" (la burbuja dice "¿quién abre a esta hora?", f29-f30). Si la voz dice "hasta ahora",
   no coincide con el texto. Igual para 09-gustavo-d "¿Qué señora?" (las otras 5 tomas solo dicen "señora": confirmar que se
   oye el "qué", porque es EL remate). No relancé STT: lo tiene que escuchar el revisor de sonido o el constructor; si falla,
   regenerar solo esa línea.

7. **Baja · hueco de lógica en P4 (10,7-12 s):** si Rulo creía que Gustavo abría a las diez, ¿por qué entra a las 8:30? Se
   infiere (pasó y vio abierto / la otra no tenía teflón), y "Abrías a las diez." lo medio explica, pero un espectador atento
   lo nota. Propuesta opcional, sin voz nueva: un plano de 0,5 s de Rulo en la vereda viendo el local abierto (o el rótulo de
   P3 ya alcanza si se lee como "pasó y lo vio"). No bloquea.

8. **Baja · el chat de Q2 (32,8-34,7 s) tiene la anatomía de WhatsApp** (cabecera con avatar y "en línea", ✓✓ con hora,
   caja "Mensaje"). Colores de marca, sin logo ni el verde de WhatsApp: está dentro de la regla; solo cuidar que el fondo
   del chat no imite el empapelado de WhatsApp (hoy es gris liso: bien).

9. **Baja · `ganchos.md` quedó desactualizado:** el punto 5 dice "¿Y la señora?" / "Descansa." y la línea final es
   "Duerme hasta las diez.". No sale en el video; corregirlo para que no confunda a la próxima corrida.

10. **Baja · "ficha de Google al día" como parte del servicio.** No figura en la lista de productos de CLAUDE.md (sitio web =
    rápido, horarios, ubicación, botón a WhatsApp), aunque ya se vendió igual en `que-en-paz-descanse` ("ficha en los
    buscadores"). Es razonable como parte de hacer la web; confirmar con el coordinador que es algo que se ofrece. La
    descripción no promete posicionamiento: bien.

## Veredicto
Guion sólido: rubro en el cuadro 0, dolor con plata del caso, solución clara y callbacks que pegan. Lo que frena la entrega:
la portada (1, alta) y su frase (2). Corregir además 3 (vapor contra "duerme"), 4 (bajar a ≤ 45 s y solución ≥ 50 %) y
verificar 6 (audio de 13 y 09).
