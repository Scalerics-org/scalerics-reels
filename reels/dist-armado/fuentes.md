# dist-armado · fuentes

Reel de la línea "ANTES QUE TODO" (rubro + dolor + solución), comedia de situación con personajes inventados de la serie
de la distribuidora (Rubén, Darío el armador, Graciela de la rotisería, Héctor de Súper Héctor, el Ruso al volante sin
voz). **No afirma estadísticas, años ni empresas reales.** Que un pedido se arme mal no se presenta como dato ni como
porcentaje: es lo que le pasa a Rubén ese martes.

## Lo del mundo real que aparece en pantalla (verificado)
- **Escanear cada caja al armar y que el sistema avise si es otro producto o si falta una, antes de despachar.** Es la
  verificación por escaneo al armar ("picking"): validar el código de cada producto contra el pedido, frenar el paso si
  no coincide o si la cantidad no da, y registrar la diferencia.
  - Cleverence, "Códigos de barras y escaneo: cómo eliminar errores manuales en el almacén":
    https://www.cleverence.com/articles/3pl-business-es/barcoding-and-scanning-eliminate-warehouse-manual-errors-3746/
  - Cleverence, "Verificación de pedidos: 12 procesos probados para garantizar la precisión antes del envío":
    https://www.cleverence.com/articles/3pl-business-es/order-verification-12-processes-ensure-accuracy-before-shipping-5831/
  - Pulpo WMS, "Empaque: forzar la confirmación de producto mediante escaneo" (el usuario debe escanear cada unidad del
    pedido): https://intercom.help/pulpo-wms/es/articles/8799484-empaque-forzar-la-confirmacion-de-producto-mediante-escaneo
  - UpSeller, "Verificar por producto" (escanear el código para verificar productos y cantidades antes del envío):
    https://www.upseller.com/es/doc-article/1429
  - En el reel no se cita ninguna cifra de estas fuentes (nada de "reduce los errores un X %"): solo se muestra que el
    sistema de Rubén pita en rojo con la caja equivocada y no deja cerrar el pedido incompleto.
- **Nota de crédito por un descuento posterior a la factura** (el rótulo "Nota de crédito a Héctor" de P5). En Uruguay la
  nota de crédito de e-Factura documenta ajustes a la baja o anulaciones de operaciones ya facturadas; un descuento
  acordado después de facturar se documenta con una nota de crédito por la diferencia.
  - DGI, "Cómo se documenta en el régimen de Facturación electrónica":
    https://www.gub.uy/direccion-general-impositiva/comunicacion/publicaciones/se-documenta-regimen-facturacion-electronica
  - Yo Facturo, "Nota de crédito electrónica en Uruguay": https://yo-facturo.com/blog/nota-credito-electronica-uruguay/
  - El reel no dice nada más de la DGI ni de impuestos: solo nombra el papel.

## Números del caso (no son estadísticas ni promesas de resultado)
- Martes, **7:40** salen los pedidos; **11:20** llama Graciela; Héctor llama enseguida.
- **Pedido 2318 · Rotisería Graciela · Arroz 10 × 1 kg · 10 cajas** (Pasillo 4 · B-2).
  **Pedido 2319 · Súper Héctor · Aceite 12 × 900 ml · 10 cajas** (Pasillo 4 · B-3, el estante de al lado).
  Las dos cajas, kraft y del mismo tamaño; los dos pedidos se arman a la vez y salen cruzados.
- **Flete de vuelta: $ 4.200** (el mismo flete de `reels/dist-camion`, del caso). Un viaje: lleva el arroz a Graciela,
  levanta el aceite y lo deja en lo de Héctor.
- **Nota de crédito a Héctor: 10 %** de las 10 cajas de arroz que "no pidió" (sin precio por caja en pantalla, para no
  inventar el precio del arroz).
- Parte 2: hoy **22 pedidos · 22 escaneados ✓ · 2 atrapados antes del camión** (la caja de aceite en el pedido de arroz y
  la caja que faltaba en el de Héctor). Panel del mes (noviembre, en la ficción del caso): **486 pedidos armados ·
  23 errores atrapados antes del camión · Devoluciones por armado: 0 · Fletes de vuelta: $ 0**.

## Lo que se dice del producto
Que el armador ve cada pedido en la tablet con pasillo y estante de cada producto; que escanea cada caja y el tilde verde
la confirma; que si escanea otro producto o falta una caja avisa en rojo y el pedido no se puede cerrar para cargar; que
al cliente le llega el remito de lo que se cargó; que el dueño ve en el celular los pedidos armados y los errores
atrapados. Es un sistema a medida de los que arma Scalerics ("Sistemas a medida" en CLAUDE.md: stock, pedidos). No se
promete integración con facturación, ni balanzas, ni robots, ni ningún resultado en números fuera del caso.

## Sin marcas
"Distribuidora Rubén", "Rotisería Graciela" y "Súper Héctor" son inventados. Arroz y aceite genéricos (caja kraft con
etiqueta crema y franja navy; nada de colores de marcas de arroz o aceite conocidas). Tablet, lector, celulares y
monitor sin logo; chat y remito genéricos en Lexend con la paleta de marca.

## SFX (todos reales, CC0; ninguno sintetizado)
Los de `reels/dist-camion` (con su crédito allá; se copian igual): `bgm/pizzicato.wav` / `pizzicato-lleno.wav`
("Pizzicato Intrigue.wav", younoise, Freesound, CC0), `vibra.wav`, `chisporroteo.wav` (el spiedo; "Frying pan 2" #0144,
BigSoundBank, CC0), `calle-tramo.wav` (la vereda y, con pasabajos, el depósito), `k-motor-bajo.wav` (el camión en marcha),
`k-metal-pesado-0/2.wav` (la zorra, las puertas), `k-chapa-pesada.wav`, `k-book_place_1/2.wav` (las cajas), `k-cloth_1.wav`
(la caja que se arrastra, la botella y el paquete que salen de la caja), `k-tono.wav`, `papel.wav` ("Paper slide",
Kingofgamers_cz, Freesound, CC0), `sorbo.wav` (el mate de Rubén; Abir19, Freesound, https://freesound.org/people/Abir19/sounds/629505/),
`stinger.wav` ("Vibraphone Transition Music Cue", DanJFilms, CC0), `cero.mp3` (los ceros del panel; GabFitzgerald,
Freesound, CC0), `pop.mp3`, `whoosh.mp3`, `whoosh-short.mp3`, `click-soft.mp3`, `notification.mp3`, `glitch-1.mp3` (la
biblioteca de HyperFrames del repo).
Los nuevos de este reel (copiados de otros reels del repo, con el crédito que tienen allá):
- `assets/sfx/bocina.wav` (la bocina del camión del Ruso, P1 y P2; con asetrate 0,82 y pasabajos para que suene más grave,
  de camión): "Car horn #4", BigSoundBank, CC0 1.0, https://bigsoundbank.com/car-horn-4-s0260.html (de reels/taller-presupuestos
  y reels/corralon-portland).
- `assets/sfx/k-pep.wav` (el bip del lector de códigos en cada caja; asetrate 1,15, y 0,9 para el bip de la caja de al
  lado): "pepSound1", Kenney, "Digital Audio", https://kenney.nl, CC0 1.0 (de reels/contable-papeles).
- `assets/sfx/bsb-cinta.wav` (el cúter de Graciela en la cinta de la caja): "Adhesive tape #2" (#0298), BigSoundBank, CC0
  1.0, https://bigsoundbank.com/adhesive-tape-2-s0298.html
- `assets/sfx/bsb-rasga.wav` (la cinta que se abre): "Torn paper #2" (#3239), BigSoundBank, CC0 1.0,
  https://bigsoundbank.com/torn-paper-2-s3239.html
- `assets/sfx/bsb-camion.wav` (el camión que sale del muelle): "Truck engine #1" (#1442), BigSoundBank, CC0 1.0, https://bigsoundbank.com/truck-engine-1-s1442.html (de reels/taller-service).
- `assets/sfx/paso-0..4.wav` (Darío a la carrera, Rubén que bajó la escalera): "footstep_concrete_000..004", Kenney,
  "Impact Sounds", https://kenney.nl/assets/impact-sounds, CC0 1.0.
- `assets/sfx/ding.mp3`, `k-tick-1.wav` (el panel del mes): biblioteca de HyperFrames del repo / Kenney (kenney.nl, CC0 1.0).
