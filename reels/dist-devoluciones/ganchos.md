# dist-devoluciones · tres arranques

Tema (reservado el 21-12): **DISTRIBUIDORAS** · las devoluciones que nadie registra. **29 de diciembre**, cobranza de fin de
año: los clientes pagan "menos las devoluciones", la mercadería devuelta (aplastada, vencida, mal enviada) se apila en "el
rincón" del depósito sin nombre ni nota de crédito, el stock no la ve y Rubén vuelve a comprar lo que ya tiene. Producto:
**sistema a medida de devoluciones y notas de crédito** (el cliente carga la devolución con foto y motivo, el chofer la
retira y la escanea, la nota de crédito sale atada a esa devolución, el stock se ajusta solo: lo roto a merma, lo sano a la
venta; panel por cliente y por motivo). No es agente de IA. Cartel "Un sistema de devoluciones más tarde…". Cierre: Rubén,
"Comentá DEVOLUCIÓN…".

Elenco: **Rubén** (`ELENCO.ruben`, Algenib), **Héctor** (`ELENCO.hector`, Súper Héctor, Sadaltager), **Graciela**
(`ELENCO.clienta`, Rotisería Graciela, Gacrux, por altavoz en la parte 1 y en su rotisería en la parte 2), **Nico**
(`ELENCO.empleado`, Fenrir), **Darío** (`ELENCO.dario`, mudo) y **el Ruso** (`ELENCO.ruso`, chofer, mudo).

## A · Héctor paga: "Rubén, te pago. Menos las devoluciones." / "¿Qué devoluciones?" / "Las del rincón." (LA ELEGIDA)
- **Cuadro 0:** "DISTRIBUIDORAS" gigante; chip "29 de diciembre · Cobranza"; la oficina vidriada, Héctor sentado con el
  celular y la tira de la calculadora "412.000 − 48.000 devol.", Rubén con el mate; por el vidrio, desenfocada, la montaña
  del rincón con la guirnalda (se ve antes de que se nombre).
- **Motor:** la escena que todo distribuidor vivió en la cobranza: el cliente se descuenta solo y vos no sabés de qué.
  "Las del rincón." nombra un lugar que el que mira tiene en su propio depósito, y la grúa lo muestra como un arbolito de
  Navidad de cajas sin dueño. Escala en tres golpes de la misma lógica: Graciela también descuenta "las del rincón"
  (descuento sin nota, − $ 84.000), el aceite que está en el rincón pero no en el stock (remate **"Cuenta. En contra."**)
  y Héctor que avisa lo de enero (remate del remate **"Al rincón. Se descuenta solo."**: el rincón como sistema).
- **Por qué esta:** es un personaje hablando en una escena ya en curso (lo que está arriba en `stats.md`: taller-service,
  dist-comisiones, la-lista, dice-cuarenta), la primera línea es la frase exacta que el dueño escucha a fin de mes, y abre
  los callbacks más limpios: el mismo "Rubén, te pago. Menos las devoluciones." → "Ya están descontadas."; "Hay. En el
  rincón." / "Cuenta. En contra." → "Hay. Volvió a la venta." / "Cuenta. A favor."; "Al rincón. Se descuenta solo." (ironía)
  → "Cargalo. Se descuenta solo." (literal); el rincón lleno → el rincón vacío con la franja verde.

## B · El rincón primero: "Jefe, no hay aceite. ¿Pido?" / "Hay. En el rincón."
- **Cuadro 0:** la montaña de cajas con la guirnalda llenando el cuadro, Nico frente al estante vacío.
- **Por qué no:** la imagen es la más fuerte, pero gasta en el segundo 2 el mejor remate ("Cuenta. En contra.") y arranca
  por el stock, que ya abrió `dice-cuarenta` ("El Excel dice cuarenta"). Sin la cobranza no se entiende que es plata que
  se va: queda como un chiste de desorden. Va mejor en el medio, como segundo golpe.

## C · Graciela por altavoz: "Rubén, te descuento seis de pan dulce."
- **Cuadro 0:** Rubén en la oficina con el celular vibrando "Rotisería Graciela".
- **Por qué no:** un arranque por teléfono con la voz fuera de cuadro es lo que abrió `dist-cliente-grande` (de los peores
  de `stats.md`, 16 s de visionado); en el cuadro 0 no hay nadie haciendo nada y "pan dulce" solo no dice devolución.

## Lo que NO se repite (leído en "Hechos" y en los reels vecinos)
- `dist-comisiones` (25-11): "Graciela devuelve seis cajas" y la comisión de Nico baja ("Te toca menos."). Acá la
  devolución no toca comisiones ni vendedores; Graciela devuelve **pan dulce aplastado**, no se habla de lo que cobra nadie.
- `dist-sidra` / `dist-armado` / `dist-descuento`: Héctor el ventajero ("¿Te vendo?", "¿Descuento de qué? De no haberlo
  pedido.", "Con el quince."). Acá Héctor NO pide nada de más ni hace trampa: descuenta lo que devolvió de verdad (10 cajas
  de aceite mal enviadas y 3 cosas más); el problema es que nadie lo anotó. Ni "descuento", ni "¿te vendo?", ni nombres
  escritos en un pallet (`dist-sidra`).
- `dice-cuarenta` (el Excel dice 40 y hay 3) y `dist-inventario` (contar a mano, "Tengo cuatro. Elegí uno."): acá el stock
  dice 0 y hay 10 (al revés, y por una devolución, no por una venta), y nadie cuenta nada.
- `dist-vencido` ("atrás de la mayonesa hay más mayonesa", "No mires."): acá el vencido es un motivo más en el panel, no el
  chiste. `dist-pediste` (comprar de más por culpas cruzadas): acá se compra de nuevo porque el stock no ve el rincón;
  nadie se culpa.
- `ya-lo-cargo` ("Ya lo cargo."): no hay vendedor que "ya hizo la nota".
- `dist-quien-debe` ("¿Y? ¿Cobraste?" / "Ahora me deben más"), `dist-cuanto-vendimos`, `dist-camion`, `dist-cartera`,
  `dist-precio-viejo`, `dist-vacaciones`, `dist-pedidos-lunes`, `dist-cliente-grande`, `la-lista`, `el-audio`: ninguna de
  sus líneas ni de sus objetos protagonistas.
