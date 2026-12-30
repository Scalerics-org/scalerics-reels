# dist-la-factura · fuentes

En pantalla y en la voz **no hay estadísticas, leyes ni afirmaciones externas**. Es un caso inventado. Lo de abajo respalda que la situación es creíble y qué se puede contestar en comentarios. Consultado el 30-12-2026.

## Facturación en Uruguay (no se dice en el reel)
- **La factura viaja con la mercadería.** Cuando el cliente no es receptor electrónico o hay movimiento físico de bienes, el emisor debe imprimir y entregar una representación del CFE. Res. DGI 798/2012, num. 8: https://www.impo.com.uy/bases/resoluciones-dgi-interes-general/798-2012 · La representación impresa "tendrá validez legal" para el cliente no receptor electrónico: https://www.gub.uy/direccion-general-impositiva/comunicacion/publicaciones/se-documenta-regimen-facturacion-electronica
- **Se puede omitir el papel solo en algunos casos**, entre ellos operaciones con receptores no electrónicos **sin traslado de bienes** y con consentimiento expreso. Misma resolución, num. 8 bis, y https://www.forvismazars.com/uy/en/insights/our-publications/tax/resolucion-no-1.184-2020 . Una distribuidora traslada bienes: **no decir que el portal reemplaza la factura impresa.**
- **Entre emisor y receptor electrónicos** el CFE se envía igual por el medio acordado, con el correo como mínimo (num. 19 de la misma resolución; una sola fuente). No se usa.
- Las páginas se leyeron con un extractor automático: antes de citarlas afuera, abrir el texto original.
- "Sin factura no te puedo pagar" es la excusa del personaje, no una regla. No presentarla como obligación legal.

## Que el portal se puede hacer
- **Ver las facturas, con sus vencimientos, y pagarlas:** Microsoft Dynamics 365 Commerce B2B, "view and pay only their own invoices". https://learn.microsoft.com/en-us/dynamics365/commerce/b2b/invoice-management
- **Ver cuándo la abrió el cliente:** Zoho Books muestra un ícono de "visto" con la fecha y hora de la primera vista en el portal. https://www.zoho.com/books/kb/invoices/client-viewed-transactions.html · QuickBooks registra vistas con hora (respuestas de su comunidad). https://quickbooks.intuit.com/community/other-questions-9/viewed-invoices-85504 (estas dos, por el resumen del buscador; no se abrieron).
- Son productos de comercio en general. No se nombran ni se muestran. No busqué distribuidoras uruguayas con portal: no decir "nadie lo tiene".

## Lo que hace el producto, y lo que no se promete
Cada comercio entra con su usuario y ve solo lo suyo: facturas, saldo, vencimientos, PDF y pago. La distribuidora ve cuándo se abrió cada factura.
- **No factura:** muestra lo que emite el sistema que la distribuidora ya usa; hay que integrarlo.
- **No promete que paguen**, ni que paguen antes.
- **"Abierta" = se abrió en el portal con el usuario de ese comercio.** No prueba quién la miró ni vale como notificación legal.
- El medio de pago no se nombra: se define con cada cliente.
- Diferencia con `dist-quien-debe`: allá el sistema le escribe al que venció; acá el cliente entra y se sirve.

## Las cuentas del caso (inventadas)
- **La factura:** 120 cajas × $ 1.200 = **$ 144.000** (la caja promedio de `dist-es-urgente`).
- **40 días:** factura a 30 días, diez pasada. En pantalla no se dice "vencida".
- **Una hora por día reenviando:** 12 pedidos de factura × 5 minutos (buscarla, bajarla, mandarla) = 60 minutos. Son todos los clientes, no solo Héctor.
- **Saldo de la parte 2:** 144.000 + 84.000 = **$ 228.000**; después de pagar, **$ 84.000**. La de $ 84.000 son 70 cajas × $ 1.200.
- La factura 1048 es de otro pedido, igual al de siempre: 120 cajas. El lunes "Vence el viernes"; el viernes, "Vence hoy".
- **Abierta 3 veces:** lunes 9:02, martes 13:40, jueves 23:15. Todas antes del viernes 10:00.
- **Quinta vez** (portada): tres hojas en la puerta = tres veces que se la mandaron; la llamada de las 9:00 es la cuarta y la del otro día, con la lona puesta, la quinta.
- **Yerba $ 260:** precio inventado, sin marca. Sin contrastar.
- Sin fecha ni mes.

## Marcas
Ninguna. Yerba, celular y tablet genéricos. La hoja dice "FACTURA" y no imita un comprobante oficial: sin RUT, sin QR, sin logo de DGI.

## Voces y sonido
Rubén Algenib · Héctor Sadaltager · Nico Fenrir · cartel Rasalgethi (toma nueva).
Ningún efecto nuevo: todos estaban en el repo. Créditos (desde `dist-es-urgente/fuentes.md` y `anotamelo/fuentes.md`):
- Kenney, CC0 1.0: `k-cloth_1.wav`, `k-cloth_2.wav` y `k-book_place_1.wav` (la lona que cae; el último también los dos golpecitos y el rótulo; pack "RPG Audio", https://kenney.nl/assets/rpg-audio), `paso-0..4.wav` (pasos).
- De `dist-armado`: `cero.mp3`, `k-tick-1.wav`, `click-soft.mp3`.
- De `dist-camion`: `calle-tramo.wav` (Oper8, Freesound, CC0), `sorbo.wav` (Abir19, Freesound, CC0 según `como-viene-el-mes/fuentes.md`), `vibra.wav` (SpliceSound, CC0), `stinger.wav` (DanJFilms, CC0), `pop`, `whoosh`, `whoosh-short`, `glitch-1`, música `pizzicato` (younoise, Freesound, CC0).
- `papel.wav`: "Paper slide", Kingofgamers_cz, Freesound (352914), CC0 1.0. `notification.mp3`: biblioteca de HyperFrames del repo (`molde/assets/sfx`).
