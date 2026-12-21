# dist-devoluciones · fuentes

Reel de la línea "ANTES QUE TODO" (rubro + dolor + solución), comedia de situación con personajes inventados de la serie
de la distribuidora (Rubén, Héctor de Súper Héctor, Graciela de Rotisería Graciela, Nico, Darío y el Ruso, el chofer).
**No afirma estadísticas, años, datos del mercado, normas ni datos de empresas reales**: todo lo que se dice es lo que le
pasa a la Distribuidora Rubén un 29 de diciembre. No se dice que las devoluciones sean un problema "del sector" ni con
qué frecuencia pasan: es el caso.

## La única palabra del mundo real: "nota de crédito"
Se usa en su sentido comercial común (el comprobante que el vendedor le da al cliente para bajar o anular lo que le
facturó, por ejemplo por una devolución). No se explica en el reel ni se dice nada de impuestos.
- DGI / IMPO, Resolución DGI 798/2012 (régimen de documentación electrónica): la nota de crédito documenta ajustes a la
  baja o anulaciones de operaciones ya documentadas en facturas. https://www.impo.com.uy/bases/resoluciones-dgi-interes-general/798-2012
- Yo Facturo, "Nota de crédito electrónica en Uruguay" (fuente comercial, segunda): la devolución de mercadería es uno de
  los casos típicos de nota de crédito; se referencia la factura original. https://yo-facturo.com/blog/nota-credito-electronica-uruguay/
- **Lo que NO se dice:** que el sistema emita comprobantes fiscales electrónicos (e-Factura, e-Nota de crédito, CFE) ni que
  reemplace la facturación con la DGI. En pantalla es "Nota de crédito NC-0412" del sistema de la distribuidora, atada a
  la devolución. Si el cliente necesita que salga como CFE, se ve en la videollamada (integración con su facturador), no
  se promete en el reel.

## Números del caso (inventados, coherentes entre sí; no son estadísticas ni promesas de resultado)
- Héctor: facturas de diciembre **$ 412.000**; 4 devoluciones por **$ 48.000** (entre ellas D-121, aceite girasol ×12,
  **10 cajas**, mal enviado, sano); paga **$ 364.000**.
- Graciela: D-118, pan dulce ×12, **6 cajas** aplastadas, **$ 36.000** (6 × $ 6.000), nota NC-0412.
- Parte 1: descontado sin nota en el mes **$ 84.000** (48.000 + 36.000); notas de crédito: 0; aceite: stock 0 y 10 cajas
  en el rincón.
- Panel de diciembre: **23 devoluciones** (vencido 9 · roto 8 · mal enviado 6); por cliente Cafetería Marta 5 · Súper
  Héctor 4 · Rotisería Graciela 1 · …; notas de crédito 23 de 23; descontado sin nota $ 0.

## Lo que se dice del producto
Sistema a medida de devoluciones: el cliente (o el vendedor) carga la devolución en el celular con producto, cantidad,
motivo y foto; queda con número; el chofer la retira y escanea las cajas; la nota de crédito sale atada a esa devolución
y le llega al cliente; el stock se ajusta (lo roto o vencido a merma, lo sano vuelve a la venta); el saldo del cliente ya
tiene descontadas sus notas; panel del mes por cliente y por motivo. Son funciones de un sistema a medida de los que arma
Scalerics ("Sistemas a medida" en CLAUDE.md: stock, pedidos, proveedores, caja) y de automatización (avisos); no se
presentan como de ningún producto del mercado. **No se dice** que detecte fraudes, que decida si la devolución corresponde,
nada contable, impositivo ni legal, ni resultados en números fuera del caso. No es agente de IA (no se dice "agente",
"bot" ni "chatbot").

## Sin marcas
"Distribuidora Rubén", "Súper Héctor", "Rotisería Graciela" y "Cafetería Marta" son inventados. Pan dulce, aceite,
galletitas y sidra genéricos, sin marca (las bandas dicen solo "PAN DULCE ×12", "ACEITE GIRASOL ×12"). Celulares,
tablet, monitor, calculadora, camión y racks genéricos. Pantallas con los colores de Scalerics (sin el verde ni los
íconos de ninguna app de mensajería ni de ningún sistema de facturación).

## Sonidos
Casi todo está en `reels/*/assets/sfx` (copiar al reel): `zumbido-largo`, `bsb-murmullo`, `chisporroteo`, `calle-tramo`,
`bsb-camion`, `pop`, `bsb-calc-impresora`, `sorbo`, `whoosh`, `bsb-caja`, `vibra`, `click-soft`, `k-tick-1`,
`puerta-abre`, `campanita`, `stinger`, `bsb-foto`, `ding`, `scan`, `beep`, `notification`, `sello` (ver de qué reel sale
cada uno con `ls reels/*/assets/sfx/<nombre>`; `bsb-caja`, `sello.wav`: `dist-vencido`; `scan.mp3`: `caso-pedidosya`;
`bsb-foto`, `chisporroteo`: buscar con ls).
**Puede faltar uno:** una **caja de cartón llena que cae sobre una pila de cajas** (P5, Darío). Si `bsb-caja` no alcanza
(es un golpe de una caja sola), buscar uno real **CC0** en Freesound y verificar la licencia en la página antes de bajarlo
(la búsqueda del 21-12 no confirmó ninguno como CC0). Candidatos a revisar: https://freesound.org/s/81048/ (cajas que caen
por una escalera), https://freesound.org/s/43596/ (caja grande que cae sobre hormigón),
https://freesound.org/people/farbin/sounds/36787/ (caja vacía que cae), pack https://freesound.org/people/AxelSpeller/packs/20800/.
Anotar acá autor, link y licencia del que se use. Nunca sintetizado con ffmpeg.

## Sonidos usados (constructor, 21-12)
Todos salen de `reels/*/assets/sfx` del repo (ya usados y anotados en otros reels); no se bajó ningún sonido nuevo ni se
sintetizó nada: `bsb-caja` (dist-camion), `bsb-murmullo` (dist-cartera), `zumbido-largo` (contable-consultas, no usado al
final), `sorbo` y `campanita` (abren-hoy-2), `bsb-foto` (corralon-camion), `ding` (anotamelo), `scan` (caso-pedidosya),
`beep` (aerobicos, no usado), `sello` (dist-vencido), y el resto de dist-inventario (pop, whoosh, vibra, notification,
cero, k-tick-1, k-cloth_1, papel, paso-*, puerta-abre, chisporroteo, calle-tramo, bsb-camion, stinger, cama pizzicato).
La caja que cae sobre la pila (P5) es `bsb-caja` doble (dos golpes con distinto tono); no hizo falta uno CC0 nuevo.
