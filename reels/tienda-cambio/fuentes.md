# tienda-cambio · fuentes

Comedia de situación con personajes inventados (Paola y Mica de "Casa Pao · Importados", Graciela y Walter del elenco;
los de `tienda-tenes-stock`, `tienda-paysandu` y `tienda-carrito`). **No afirma estadísticas, porcentajes, tasas de
devolución ni empresas reales.** A propósito no se dice nada general sobre cambios o devoluciones (ni "tantos regalos se
cambian", ni plazos legales, ni derechos del consumidor): todo número en pantalla es del caso. **Sin datos de afuera: no
se usó WebSearch porque el guion no afirma ningún hecho externo.**

## Números del caso (inventados, no se presentan como datos de mercado)
- 18 personas en la fila de cambios el sábado 26 a las 10:00.
- 25 minutos por cambio (el reloj de 10:00 a 10:25: buscar la compra en el chat y en la planilla). 18 × 25 = 450 minutos
  = **7 h 30**. En pantalla solo "18 en la fila · 25 minutos cada cambio"; el total no se dice (queda para la
  descripción interna del plan).
- Planilla "DICIEMBRE · 214 ventas" (lo que hay que revisar a mano para encontrar una compra).
- Pila DESPUÉS a las 11:40: "Volvieron 4 · en el stock: ninguna" (100 minutos a 25 por cambio = 4 cambios hechos; quedan
  14 en la fila cuando llega Walter, que no estaba entre los 18).
- Código del ticket: PAO-3907 (inventado).
- Freidora de aire: verde 4 → 5, azul 3 → 2 (el cambio de Graciela). Ningún precio en pantalla en la parte 2 (el ticket
  de regalo no lo muestra). En el catálogo de reels anteriores la freidora sale $ 3.290: acá no se muestra.
- Parte 2: los mismos 18 cambios, elegidos desde la casa: a las 10:32 el panel dice "18 confirmados · Retirados: 1 · Sin
  anotar: 0"; "Cambio hecho: 2 minutos" (10:30 a 10:32). 18 × 2 = 36 minutos: a las 11:10 del cierre, "18 de 18 ✓" (en la
  parte 1, a las 11:40 iban 4).
- Etiqueta de la caja de Walter: "R$ 189,90" (utilería; no es el precio de ningún producto real).

## Fechas (calendario 2026, verificado con python `datetime`)
- 26 de diciembre de 2026 es sábado. En pantalla: "26 de diciembre, 10:00.", "11:40.", "10:30.". No se dice el día de la
  semana.

## Lo único "de afuera": el Chuy
"El Chuy" se nombra como lugar (ciudad de frontera con Brasil, donde los uruguayos van de compras), de conocimiento
general, sin afirmar nada sobre precios, comercios ni marcas de allá. La etiqueta en reales es el objeto que muestra que
la caja no es de Casa Pao. No se nombra ni se dibuja ningún comercio del Chuy.

## Lo que hace el producto (lo que vendemos, sin datos de afuera)
Tienda online en la que cada compra sale con un ticket de cambio (tarjeta para poner en el regalo y copia digital para el
que compró) con código y QR, sin precio. El que recibió el regalo entra con el código, ve qué producto es, elige el
cambio (otro talle o color, otro producto o saldo a favor) y lo retira en el local o lo recibe. Al confirmar, el producto
elegido queda reservado; cuando el local recibe lo que vuelve, el stock de los dos productos se actualiza solo. Panel
"Cambios" con qué volvió y qué salió. Es tienda online (CLAUDE.md, "Lo que se vende"); no es agente de IA.

## Sin marcas
Ninguna app de mensajería, plataforma de tiendas, empresa de envíos ni procesadora de pagos nombrada ni dibujada: chat
genérico (burbujas crema/navy), lector de QR genérico, "Cambio confirmado ✓". La tienda es "Casa Pao" (inventada).
Freidoras, cajas, bolsas y moños genéricos. La caja de Walter no tiene marca ni logo, solo la etiqueta de precio.

## Sonido
SFX de `assets/sfx` de `reels/tienda-carrito` (heredados, con su origen anotado en su `fuentes.md`): no hace falta ninguno
nuevo. Cartel: toma reusada `reels/tienda-paysandu/assets/voice/narrador.wav` ("Una tienda online más tarde.", Gemini
Rasalgethi); verificar el texto de la toma antes de copiarla.
