# corralon-camion · tres arranques

Tema (reservado 10-12): **FERRETERÍAS Y CORRALONES** · el camión de reparto a obra con la dirección en un papel.
"Materiales Gustavo" manda 3 m³ de arena a la obra de Mónica con una hoja que dice "camino viejo, después del eucalipto";
Cacho, el chofer (personaje nuevo), se encuentra con una fila de eucaliptos; la arena termina en la obra de al lado
(la de Tito) y Pepe se pasa tres horas abrazado a la pala. Producto: **sistema a medida de reparto a obra** (cada
entrega con ubicación, obra, contacto, quién recibe y franja; hoja de ruta del camión en el celular del chofer; al
cliente le llega solo "Tu pedido salió · Llega 10:40" con el camión en el mapa; foto y firma de la entrega; panel
"Entregas de hoy"). **No es agente de IA.** Cartel: **"Un sistema de reparto más tarde…"**. Cierre: Gustavo,
"Comentá REPARTO".

Lo que NO se repite (leído en "Hechos" y en los guiones vecinos):
- `dist-camion` (26-11, el pariente más cercano: mismo producto en distribuidoras): "¿Por dónde viene el camión?" /
  "Está llegando." × 19, "Es un camión, Nico. A algún lado llega.", la persiana que baja ("Fui al banco"), el remito
  firmado por "Un señor. / Uno que pasaba.", "Soy la próxima", "¿Pasó algún señor? / Ni uno.". Acá el camión NO está
  perdido en el tiempo: llega, pero a otro lado; el chiste es la dirección de papel ("después del eucalipto"), no la
  hora ni la firma. Ninguna línea de "llegando", "¿adónde?", "señor" ni "próxima parada"; el panel no cierra con "ni uno".
- `corralon-cuenta` (04-12): la firma resorte, "¿Quién es Pepe?", "Pago yo.". Pepe vuelve, pero mudo de chiste propio
  hasta "Suelto la pala."; la firma en el celular del chofer aparece sin chiste (nada de resorte).
- `corralon-portland` (17-11): el audio de Beto, la pila de 40 bolsas, "Es de la casa.", la bolsita de Tito.
- `corralon-presupuesto` (01-12): el camión de otro descargando enfrente. Acá el camión es el de Gustavo y descarga en
  la obra equivocada por culpa del papel, no de la competencia.
- `ferreteria-encargo` y `ferreteria-gremio`: el papelito/cucurucho y el precio de gremio. Nada de eso.
- Cartel: "Una hoja de ruta más tarde…" ya lo usó dist-camion; "Un sistema más tarde…", ferreteria-encargo. Acá
  "Un sistema de reparto más tarde…".

## A · "Gustavo, ¿y la arena?" (LA ELEGIDA)
- **Cuadro 0:** "CORRALONES" gigante + chip "Martes, 10:05.". La obra de Mónica: Pepe sentado en un balde dado vuelta,
  abrazado a la pala; la hormigonera quieta; el lugar de la arena vacío (una lona estirada sin nada encima); Mónica con
  el celular al oído y el casco en la mano: **"Gustavo, ¿y la arena? Tengo a Pepe abrazado a la pala."**
- Sigue: Gustavo en el mostrador, "Salió a las ocho."; la cabina de Cacho con el papel: **"Acá dice: después del
  eucalipto."** / "Sí. Después del eucalipto." / grúa: la fila de eucaliptos hasta el horizonte / **"Son todos
  eucaliptos."**; 10:30, "Llegó la arena." / "¿Viste?" / **"Al de al lado."** y Tito, en la obra vecina, con la pala
  llena: **"¡Gracias, Gustavo!"**.

## B · "Son todos eucaliptos." (el camión perdido en el camino)
- Arranca en la cabina: el papel en el tablero y la fila de eucaliptos por el parabrisas.
- Es el mejor chiste, pero si va primero se gasta: el que mira todavía no sabe que hay una obra esperando ni cuánto
  cuesta. Y el cuadro 0 sería un camión en un camino (paisaje, nadie del rubro reconoce "esto es mío" en 1 s). Va
  adentro de A como remate.

## C · "Al de al lado." (la arena en la obra equivocada)
- Arranca con la montaña de arena del otro lado de la medianera y Tito paleando feliz.
- Es el resultado, no la situación: sin el papel y el eucalipto, parece un error del chofer y deja mal parado a Cacho.
  Va como remate del remate.

## ¿Por qué A?
1. **Es la frase que el dueño de corralón escucha todas las mañanas**, con su nombre adelante, como los del top de
   `stats.md` ("Listo, Walter.", "Anotámelo, Rubén.", "Gustavo, ¿quién es Pepe?"). "¿Y la arena?" es portada en 3
   palabras, y "Pepe abrazado a la pala" pone en pantalla el dolor (el peón parado que paga la obra) sin decir un número.
2. **El remate es contra el papel, no contra nadie:** Gustavo da la dirección como se la dieron; Cacho lee lo que dice
   la hoja y tiene razón ("Son todos eucaliptos."); Mónica no hizo nada mal. Lo que falla es "después del eucalipto",
   que cualquier dueño de corralón de la Costa o de Canelones ya leyó en una hoja de reparto.
3. **El remate del remate cuesta plata:** la arena aparece, pero en la obra de al lado, y Tito la agradece. Arena
   regalada ($ 7.200), un segundo viaje que no cobra nadie y Pepe desde las 8 con la pala. Es lo que un dueño de
   corralón le manda a otro con "el eucalipto lo tenemos todos".
4. **Parte 2 con callbacks uno a uno:** "Después del eucalipto." (Mónica, ahora en el mostrador, con total naturalidad)
   → "Mandame la ubicación." y el pin cae en su terreno; "abrazado a la pala" → "Pepe: diez y cuarenta." / "Suelto la
   pala."; "Son todos eucaliptos." → "Era este eucalipto." (el pin del mapa en UN árbol); "¡Gracias, Gustavo!" → Tito
   en el mostrador: "¿No se te pierde otra arena?" / "Ya no. Mandame la ubicación.".
5. **Portada:** "¿Y la arena?" sobre Pepe abrazado a la pala y Mónica al teléfono, la obra parada.
