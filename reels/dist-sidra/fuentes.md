# dist-sidra · fuentes

Reel de la línea "ANTES QUE TODO" (rubro + dolor + solución), comedia de situación con personajes inventados de la serie
de la distribuidora (Rubén, Nico, Darío, Graciela de la rotisería, Héctor de Súper Héctor, Marta de la cafetería).
**No afirma estadísticas, años ni empresas reales.** Que un pallet se prometa tres veces no se presenta como dato ni
como porcentaje: es lo que le pasa a Rubén ese diciembre. Ninguna cifra de las fuentes de abajo aparece en el reel.

## Lo del mundo real que aparece en pantalla (verificado)
- **La sidra (y el pan dulce) son de la mesa de fin de año en Uruguay.** El reel solo lo da por sentado (los clientes
  la piden para "las fiestas"); no dice cuánto se vende ni que se venda más en diciembre en números.
  - Montevideo Portal, "La sidra premium de Uruguay": la sidra estaba asociada casi exclusivamente a las fiestas de fin
    de año (nota de 2020, de tono promocional de una marca local; se usa solo para la asociación con las fiestas):
    https://www.montevideo.com.uy/Archivo/La-sidra-premium-de-Uruguay-uc773126
  - El Observador, "Navidad en TaTa: precios accesibles y acciones solidarias" (14-12-2023): la canasta navideña de la
    cadena incluye pan dulce, budín, turrón y sidra:
    https://www.elobservador.com.uy/nota/navidad-en-tata-precios-accesibles-y-acciones-solidarias-20231214155646
  - El Heraldo (Colombia), sobre la canasta navideña en la región: en Uruguay se valoran el turrón, el pan dulce y el
    copetín: https://www.elheraldo.co/economia/2019/12/24/bebidas-lideran-consumo-en-la-canasta-navidena-689631/
- **Que los comercios se abastecen con anticipación para las fiestas.** No encontré una fuente uruguaya que hable
  específicamente de los pedidos anticipados de mayoristas para diciembre. Indirectas: la producción de pan dulce para
  la temporada (también la exportada a Uruguay) corre de agosto a fines de noviembre
  (La Nación, Paraguay, 2017: https://www.lanacion.com.py/negocios/2017/09/18/unos-25-mil-pan-dulces-mazzei-fueron-exportados-a-uruguay/),
  y en Argentina el pan dulce y la sidra llegan a las góndolas en octubre
  (Primera Edición, 2024: https://primeraedicion.com.ar/nota/100926130/llegan-a-las-gondolas-las-fiestas-de-fin-de-ano-el-pan-dulce-con-un-15-de-aumento).
  **Por eso el reel no lo afirma como dato**: solo muestra que estos tres clientes de Rubén piden el 1, el 3 y el 9 de
  diciembre para recibir el 23 (fechas del caso). Nada de "todos los comercios piden en noviembre".
- **Reservar stock por pedido de cliente, con "disponible" = stock menos reservado, es una función real de los sistemas
  de inventario.**
  - PrestaShop, "Visión global del stock": stock físico, reservado (unidades en pedidos de clientes todavía no
    enviados) y disponible = físico menos reservado:
    https://docs.prestashop-project.org/1.7-documentation/spanish/guia-usuario/vender/gestionar-catalogo/gestionar-stock/vision-global-stock
  - IBM Sterling, "Reserva de inventario durante la captura de la orden": reservar es retener inventario para un cliente
    que va a comprar más adelante: https://www.ibm.com/docs/es/SSGTJF/productconcepts/c_InventoryReservationDuringOrderCapture.html
  - SAP Business One, disponible = en stock + solicitado − comprometido (los pedidos de clientes comprometen stock):
    https://help.sap.com/saphelp_sbo901/helpdata/es/44/fd93c593202463e10000000a1553f7/content.htm
  - Dux Software, "Cómo utilizar reserva de stock" (la reserva queda asociada al pedido y, si se anula, las unidades
    vuelven al disponible): https://intercom.help/duxsoftware/es/articles/8736752-como-utilizar-reserva-de-stock
  - Lo que el reel suma (aviso cuando lo reservado supera el stock, reservar "a pedido", etiqueta de reserva impresa,
    panel de fiestas) son funciones de un sistema a medida de los que arma Scalerics ("Sistemas a medida" en CLAUDE.md:
    stock, pedidos, proveedores); no se presentan como de ningún producto del mercado ni con resultados en números.

## Números del caso (no son estadísticas ni promesas de resultado)
- Sidra en caja de **6 × 750 ml**, **100 cajas por pallet** (un pallet chico, del caso). Tres clientes pidieron "un
  pallet": **300 prometidas, 100 en el depósito**.
- **$ 900 la caja** (precio mayorista del caso, no se muestra suelto): **300 prometidas − 100 entregables = 200 cajas de ventas perdidas = $ 180.000** (en pantalla: "Ventas perdidas: 200 cajas · $ 180.000").
- Fechas del caso: Héctor 1/12, Graciela 3/12, Marta 9/12, entrega 23/12 7:00; en la parte 2 el aviso salta el 9/12 y
  el pedido al proveedor queda "Para el 15" (el sistema no promete cuándo llega).
- Panel de la parte 2 (ficción del caso): **38 clientes · 1.240 cajas · Listos para entregar: 38 de 38 · Sin sidra: 0**.

## Lo que se dice del producto
Que cada pedido anticipado reserva stock con el nombre del cliente; que el que vende ve en el celular cuánto hay
disponible y para quién está reservado antes de prometer; que se puede reservar a pedido y el dueño recibe el aviso;
que si lo reservado supera el stock avisa con tiempo y se pide al proveedor desde ahí; que la etiqueta de reserva del
pallet sale del sistema; que el dueño ve el panel de reservas de las fiestas. No se promete integración con
proveedores, facturación ni ningún resultado en números fuera del caso.

## Sin marcas
"Distribuidora Rubén", "Súper Héctor", "Rotisería Graciela" y "Cafetería Marta" son inventados. Sidra, pan dulce y
cajas genéricos (kraft con etiqueta crema; las del otro proveedor, grises lisas). Celulares, tablet y monitor sin logo.

## SFX (todos reales, CC0; nada sintetizado)
- De `reels/dist-armado` (crédito completo en `reels/dist-armado/fuentes.md`): `bsb-camion.wav`, `bsb-cinta.wav` (la cinta
  de embalar de cada cartón), `bsb-rueditas.wav` (la zorra), `calle-tramo.wav` (vereda, depósito y oficina con
  pasabajos), `chisporroteo.wav` (el spiedo), `click-soft.mp3`, `glitch-1.mp3`, `k-book_place_1.wav`,
  `k-metal-pesado-0.wav`, `k-tick-1.wav`, `notification.mp3`, `pop.mp3`, `stinger.wav`, `vibra.wav`, `whoosh.mp3`,
  `whoosh-short.mp3`, `cero.mp3`, `paso-0..4.wav`; música `bgm/pizzicato.wav` y `bgm/pizzicato-lleno.wav`.
- `assets/sfx/bsb-fibron.wav` (la fibra sobre el cartón: HÉCTOR y MARTA; tramo 0,8-2,65 s): "Whiteboard marker" (#0807),
  BigSoundBank, CC0, https://bigsoundbank.com/whiteboard-marker-s0807.html (de reels/taller-esta-pronto).
- `assets/sfx/k-cloth_1.wav` (Marta acomoda la bolsa al arrancar P3): Kenney · kenney.nl · CC0 1.0
  (de reels/contable-consultas).
- `assets/sfx/bsb-palmada.wav` (la palmada de Héctor en la caja en "¿Te vendo?"; 0,27-0,67 s): "Slaps" (#0597),
  BigSoundBank, CC0, https://bigsoundbank.com/slaps-s0597.html (de reels/dist-cartera).
