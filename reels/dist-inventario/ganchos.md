# dist-inventario · tres arranques

Tema (reservado el 16-12): **DISTRIBUIDORAS** · el inventario de fin de año a mano. **30 de diciembre**, el depósito
cerrado, 12 personas con tablas y planillas impresas de 7:00 a 23:50 (**17 horas, $ 54.000 en horas extra**); el mismo
pallet de galletitas da 38, 41, 39 y 43; el contador pide el número; la cena de fin de año se pierde y queda una caja de
galletitas abierta. Producto: **sistema de stock a medida con conteo desde el celular** (todo el año cada venta y cada
entrada mueven el stock; para el inventario cada uno cuenta su pasillo con el celular, el sistema compara y muestra solo
las diferencias; se recuentan esas, queda cerrado y le llega al contador). No es agente de IA. Cartel "Un sistema más
tarde…". Cierre: Rubén, "Comentá INVENTARIO…".

Elenco: **Rubén** (`ELENCO.ruben`, Algenib), **Nico** (`ELENCO.empleado`, Fenrir), **Darío** (`ELENCO.dario`, Schedar),
**el contador** (Algieba, el de `dist-cliente-grande`; por altavoz y, en la parte 2, en pantalla partida). El resto del
equipo, de fondo y sin líneas.

## A · La persiana "CERRADO POR INVENTARIO": "Cada uno, su planilla. Y a las nueve, la cena." (LA ELEGIDA)
- **Cuadro 0:** "DISTRIBUIDORAS" gigante; chip "30 de diciembre, 7:00"; la persiana a media altura con el cartel
  "CERRADO POR INVENTARIO", todo el equipo con tablas de broche, Rubén repartiendo una pila de planillas. Corte al corcho:
  "CENA DE FIN DE AÑO · HOY 21:00".
- **Motor:** la promesa de la primera línea ("a las nueve, la cena") es la cuenta regresiva que el que mira ya sabe que
  no se va a cumplir. El dolor escala por objetos: 38 / 41 en el mismo pallet, "Recuenten.", el reloj que salta hasta que
  el volante de la cena se cae, los cuatro números tachados. Remate al contador: **"Tengo cuatro. Elegí uno."** Remate del
  remate, a medianoche: **"Jefe, ¿y la cena?" / "Abrí una de galletitas. Total, nadie sabe cuántas hay."** (la cena es el
  stock que no pudieron contar).
- **Por qué esta:** todo dueño de distribuidora vivió ese día y lo reconoce en un segundo sin sonido (persiana baja +
  cartel + tablas en todas las manos = inventario). La primera línea plantea la promesa que el reel rompe y que la parte 2
  cumple ("A las nueve. Y las galletitas, contadas."). Abre los callbacks más limpios: planilla → pasillo, "Recuenten." →
  "¿Recontamos?" / "No. Coincide." → "¿Tres? Esas sí: recuenten.", "Elegí uno." → "No tenés que elegir.", la caja
  abierta → la caja contada, el volante que cae → el volante que sigue en el corcho.

## B · El pallet de los dos números: "Treinta y ocho." / "Cuarenta y uno."
- **Cuadro 0:** plano bajo del pallet, Nico y Darío de los dos lados contando con la lapicera, y el primer audio es el
  número.
- **Por qué no:** es la imagen más graciosa, pero en el cuadro 0 todavía no se sabe que es el inventario (podría ser un
  armado de pedido, y el conteo de cajas ya lo hizo `dist-armado`; el número contra el número, `dice-cuarenta`). Sin la
  persiana y el volante se pierde la cuenta regresiva de la cena, que es lo que sostiene la parte 1. Va mejor a los 5 s,
  cuando ya se sabe qué día es.

## C · La llamada del contador: "Rubén, ¿y el inventario?"
- **Cuadro 0:** 22:40, Rubén en el depósito de noche con la planilla tachada, el celular vibrando "Contador".
- **Por qué no:** arranca por la consecuencia y gasta el remate ("Tengo cuatro. Elegí uno.") en el segundo 3, sin que se
  hayan visto los cuatro conteos. El contador al teléfono ya abrió `dist-cliente-grande` ("Rubén, ¿y Héctor?"): mismo
  arranque, misma voz.

## Lo que NO se repite (leído en "Hechos" y en los reels vecinos)
- `dice-cuarenta` (15-11): el Excel dice 40 y hay 3 (el registro miente). Acá no hay registro: el problema es **contar a
  mano** (dos personas, dos números; un día entero; papel que alguien pasa en enero). Nada de "el Excel dice", ni el
  número 40, ni el cartel flip, ni "ya lo actualicé", ni aviso de "quedan pocos".
- `dist-armado` (03-12): el armador escanea cada caja del pedido y la tablet avisa en rojo si es otra. Acá se escanea
  para **contar el pasillo**, no para armar pedidos; nada de "¿Está todo?" / "Todo, jefe", ni tablet roja, ni remito.
- `dist-pediste` (13-12): la ronda de culpas y el triángulo de dedos; el rollo que rueda. Acá nadie se culpa: los dos
  contaron bien su versión; ni triángulo ni "Pensé que…". Tampoco el panel "A reponer".
- `dist-cuanto-vendimos` (02-12): tres planillas con tres números y "Poné «aproximadamente»" / "Hay uno solo.", y el
  reloj de 9:00 a 21:40. Cuidado: acá también hay números distintos. La diferencia: allí eran ventas y el banco; acá es
  un pallet físico contado por dos personas, y el remate es "Elegí uno." (no "aproximadamente"); en la parte 2 NO se dice
  "Hay uno solo." (se dice "No tenés que elegir."). El reloj salta de a horas en un reloj de pared (no la hora de noche
  en un chip que corre) y termina en el volante de la cena que se cae.
- `dist-vencido` ("atrás de la mayonesa hay más mayonesa", "No mires."), `dist-sidra` (el pallet con nombres),
  `dist-vacaciones` (el cuaderno, "Acá descanso más."), `dist-cliente-grande` (el contador "Compraba." / "Te extrañó el
  contador."), `dist-comisiones`, `dist-descuento`, `dist-precio-viejo`, `dist-camion`, `dist-cartera`, `dist-quien-debe`,
  `dist-pedidos-lunes`, `la-lista`, `el-audio`, `ya-lo-cargo`: ninguna de sus líneas ni de sus objetos protagonistas.
- `parrilla-fin-de-ano` (05-12): la cena de fin de año de 30 personas en una parrilla. Acá la cena es solo el volante y
  la promesa de Rubén; no se ve la parrilla ni la reserva.
- Palabra del cierre: **INVENTARIO** (no se usó; STOCK y REPONER sí).

## El revisor de "guion y datos" se pregunta: ¿un dueño de distribuidora se lo manda a otro? ¿el remate pega?
- **Sí.** El inventario de fin de año a mano es de los días más odiados del rubro, y todos tienen al de "38" y al de
  "41". El que lo ve se lo manda al encargado del depósito o al contador con "este es el 30".
- **"Tengo cuatro. Elegí uno."** pega: es la verdad que el dueño no le dice al contador (después de 17 horas no hay un
  número, hay cuatro), dicha seca. Picante contra la planilla y contra el día, no contra el contador ni contra el
  equipo (los dos contaron de buena fe y la hoja repetida era de Rubén).
- **"Abrí una de galletitas. Total, nadie sabe cuántas hay."** es el remate del remate: la promesa de la cena termina en
  el stock, y la razón es justamente el problema del reel (no saben cuántas hay, una menos no se nota). Rubén se incluye.
- Primera versión descartada del remate: "Promediá." (más corto, pero no se entiende sin ver los números y suena a
  chiste de contador); y del remate del remate: "La cena es esta." (sin la razón, no conecta con el inventario). Con la
  razón ("nadie sabe cuántas hay") el remate del remate se vuelve el resumen del dolor.
- En la parte 2, **"No. Coincide."** contesta al día entero de "Recuenten.", **"¿Tres? Esas sí: recuenten."** muestra qué
  compra (recontar solo lo distinto), **"Ya te llegó. No tenés que elegir."** contesta a "Elegí uno." y **"A las nueve. Y
  las galletitas, contadas."** cumple la promesa de la primera línea y cierra la caja abierta.
