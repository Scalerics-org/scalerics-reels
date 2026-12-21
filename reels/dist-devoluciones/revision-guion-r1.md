# dist-devoluciones · revisión GUION Y DATOS · ronda 1

Material: guion.txt, plan.md, fuentes.md, descripcion.txt, portada.json, NOTAS-constructor.md, gen.mjs/tres.js (textos) y el MP4 final (cuadros cada 0,5 s en /tmp/claude-0/rev/dist-devoluciones-guion/hoja0-8.png, más f-*, g-*, tri*.png).

## Veredicto
El guion funciona y cumple "ANTES QUE TODO". Ningún defecto de gravedad alta de guion o datos. Las cuentas cierran en todas las pantallas. Quedan 5 defectos medios, todos de lectura sin sonido o de lógica chica, y se arreglan sin tocar la voz salvo uno opcional.

¿Un dueño de distribuidora se lo manda a otro? **Sí.** Descontar sin nota de crédito y tener un rincón de devoluciones sin dueño es un dolor real y reconocible.
- "Cuenta. En contra." **pega** y se entiende sin sonido, porque "¿Eso cuenta?" la prepara en burbuja y el rótulo la explica.
- "Al rincón. Se descuenta solo." pega algo menos (va partida en dos planos), pero se entiende con la caja que tira Darío.
- "Y en enero te devuelvo lo de las fiestas" se entiende para el público (con pan dulce y sidra en la pila). Es "más o menos" en lo de dejar bien parado a Héctor (ver M5).

## Verificado OK
- Cuadro 0: "DISTRIBUIDORAS" gigante, chip "29 de diciembre · Cobranza", tira legible (412.000 / −48.000 devol. / 364.000) y el rincón-arbolito por el vidrio (full-0.png).
- Números: 412.000 − 48.000 = 364.000 en la tira, en "Transferido $ 364.000" y en el celular Q4 (Facturas 412.000 · Devoluciones: 4 · D-121 aceite y 3 más · − $ 48.000 · A pagar 364.000 · Pagado). − $ 84.000 = 48.000 + 36.000. NC-0412 · D-118 · Pan dulce ×6 · − $ 36.000. Retiradas 6 de 6. D-121 Aceite ×12 · 10 cajas · mal enviado, sano → a la venta. Stock 0 → 10 (tablet y monitor). Panel: 23 = 9 + 8 + 6; Marta 5 · Héctor 4 · Graciela 1; Notas 23 de 23; sin nota $ 0. Todo coherente.
- La solución ocupa el 50,4 % (24,29-49,0). Cumple justo.
- Cierre "Comentá DEVOLUCIÓN" con tilde, en pantalla (45,8 s), en la voz (oyó "Comenta devolución…") y en la primera línea de descripcion.txt. Línea de videollamada presente. Línea chica "Un sistema para tus devoluciones · scalerics.com".
- El cartel dice "Un sistema más tarde…", sin Scalerics.
- Rubén está en la distribuidora (oficina vidriada, depósito, mate). Nada de almacén.
- Producto: no dice agente, bot, e-factura, CFE ni DGI. La nota es del sistema ("Distribuidora Rubén").
- Sin marcas reales. Voseo ("Cargalo", "Comentá"). Plural en descripcion.txt ("Hacemos").
- fuentes.md: la única noción real ("nota de crédito") tiene 2 fuentes. El resto está declarado como caso inventado.
- portada.json: `grande` "¿Qué devoluciones?" (2 palabras), `chica` "29 de diciembre." (3), sello DISTRIBUIDORAS, navy #0b1220, velo 11,18,32, verde. Copiado de anotamelo.

## Gravedad media
- **M1 · 6,4-8,4 s (P3, hoja1):** la burbuja "Rubén, te descuento seis de pan dulce." tiene la cola apuntando a la cabeza de Rubén. Graciela no está en cuadro y "altavoz" solo se ve en un celular chiquito. Sin sonido, parece que Rubén dice "Rubén, te descuento…".
  - Arreglo: que la cola apunte al celular y que la burbuja diga quién habla. Puede ser una etiqueta "Graciela · altavoz" o el ícono de altavoz con el avatar, como pedía el plan. Lo mismo para "Esas." (9,5 s), que flota sobre la pila sin hablante.
- **M2 · 16,2-17,4 s (rótulo P4):** "Aceite ×10: devuelto, descontado… y comprado otra vez" contradice la escena: Rubén acaba de decir "Hay. En el rincón." y no se vuelve a comprar.
  - Reescritura propuesta: "Aceite ×10: devuelto, descontado… y el stock dice 0". Alternativa: "…y casi lo comprás otra vez".
- **M3 · 26,5-29,4 s (Q1i → Q2):** contradicción de fechas. La pantalla dice "La retira el chofer el jueves", pero al toque el Ruso la retira y llega la NC. El calendario de la oficina sigue en "29" en Q3/Q5 (30,0 y 44,5 s), con el chip "29 de diciembre · Con el sistema". Además, el 29-12-2026 cae martes.
  - Arreglo sin voz: "La retira el chofer hoy" (o "en el reparto de hoy").
- **M4 · todo el reel + portada:** el cartón de la pila se lee "DEVOLUCIONE" / "EVOLUCIONE" porque la S queda tapada por las cajas o por el borde. Se ve en 3,5-6 s, 9,5 s, 21,5 s y en `portada-src/fondo-limpio.png`, en grande. Parece un error de ortografía.
  - Arreglo: achicar la palabra en el cartón o correr el cartón para que "DEVOLUCIONES" entre entera.
- **M5 · 17,6-19,6 s y 41,7 s:** "Y en enero te devuelvo lo de las fiestas" se entiende. Pero devolver en enero lo que sobró de las fiestas no es "lo que de verdad devolvió por fallado". Algún dueño puede leer a Héctor como ventajero, y en la parte 2 los motivos del sistema (Vencido · Roto · Mal enviado) no cubren "sobrante". Sin reescritura funciona.
  - Si se quiere más claro y más gracioso, la opción es "Y en enero te devuelvo el pan dulce que sobre." Ata con el pan dulce, pero hay que regenerar 11-hector y usarla en P5 y Q5.
  - La alternativa sin voz nueva es dejarla y sumar "Sobrante de fiestas" como cuarto chip de motivo en la pantalla de Q1 (o en el panel). Así "Cargalo" tiene dónde caer.

## Gravedad baja
- **B1 · 29,3-30,0 s (Q2n, g-29.6.png):** en el celular de Graciela, "− $ 36.000" y "Descontada" tocan el borde derecho de la tarjeta. Bajar el tamaño o el margen.
- **B2 · 30,8-31,2 s (Q3m, g-30.95.png):** el "0" tachado de "0 → 10", en rosa sobre navy, se ve como "Θ". La raya conviene más fina o que cruce en diagonal.
- **B3 · 37,4-40 s (Q4):** el callback "el rincón vacío por el vidrio" casi no se lee. Atrás de Rubén se ve pared y un estante chico, y la franja "…CIONES" queda cortada. El pago del villano (el arbolito que desaparece) recién se ve en el cierre, y chico. Sugerencia: en Q4, un plano donde el rincón vacío (franja DEVOLUCIONES entera y estante A MERMA / A LA VENTA) se lea claro por el vidrio.
- **B4 · cartel:** "Un sistema más tarde…" con el mismo audio del narrador que `dist-inventario`, el reel anterior del mismo rubro. Es el 4.º o 5.º "Un sistema más tarde…" seguido, y ideas.md ya pidió rotar el cartel en inmobiliarias. La toma 13-narrador-a ("Un sistema de devoluciones más tarde", 3,22 s) existe. Si el tiempo da, el cartel podría ser "Un sistema de devoluciones más tarde…". No es bloqueante.
- **B5 · guion.txt y partes/13-narrador.txt** dicen "Un sistema de devoluciones más tarde.", pero el reel usa "Un sistema más tarde.". Alinear el guion con lo que suena.
- **B6 · audio (para el revisor de sonido):** las 4 tomas de "¿Qué devoluciones?" se oyeron como solo "devoluciones" (medidas.tsv). Si el "¿Qué" no se oye, la burbuja no coincide con la voz. Hay que escucharlo. Igual con 11-hector ("lo de la fiesta" en las dos tomas) y 17-ruben-c ("descontadas las").
- **B7 · portada.png** no existe todavía (está portada.json y fondo-limpio). Falta correr `node herramientas/portada.mjs dist-devoluciones` y mirarla, con M4 resuelto antes.
