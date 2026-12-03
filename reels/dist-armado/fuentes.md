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

## SFX
Los de `assets/sfx` (bip del lector: `k-tick-1`/`ding`; error: `glitch-1`; motor del camión: `k-motor-bajo`). **Falta una bocina de
camión** (no está en `assets/sfx` de ningún dist-*): bajar una real CC0 (freesound.org con licencia CC0) y anotarla acá
con autor, sitio y licencia; lo mismo si hace falta un bip de lector de código de barras o el cúter que corta la cinta.
Nunca sintetizados con ffmpeg.
