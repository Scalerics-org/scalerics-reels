# dist-pediste · fuentes

Reel de la línea "ANTES QUE TODO" (rubro + dolor + solución), comedia de situación con personajes inventados de la serie
de la distribuidora (Rubén, Nico, Darío del depósito, Héctor de Súper Héctor; Graciela, Marta y Walter solo nombrados en
burbujas; el de la papelera solo voz). **No afirma estadísticas, años, datos del mercado ni de empresas reales**, así que
no hubo afirmaciones para verificar con WebSearch: todo lo que se dice es lo que le pasa a la Distribuidora Rubén una
primera semana del mes. Que en una distribuidora la reposición dependa de que alguien se acuerde no se presenta como dato
ni como porcentaje del sector. "Punto de pedido" se usa en su sentido de manual (el stock que alcanza para vender
mientras llega el pedido, más un margen), sin cifras de afuera.

## Números del caso (inventados, coherentes entre sí; no son estadísticas ni promesas de resultado)
- Producto: papel higiénico, **fardo de 48 rollos** (12 paquetes de 4). Venta a clientes **$ 1.500** el fardo; costo de
  compra **$ 1.050** el fardo.
- Se venden **200 fardos por semana**; la papelera **tarda 5 días**.
- Parte 1: lunes 1, 8:00, stock **0**. Héctor pide **20 fardos** ($ 30.000). En los 5 días: **14 pedidos sin papel**
  **208 fardos × $ 1.500 = $ 312.000** que se llevó otra distribuidora (el precio y los 208 no salen en pantalla).
- Remate del remate: **3 pedidos de 200 = 600 fardos × $ 1.050 = $ 630.000 parados** (tres semanas de papel).
- Parte 2: miércoles 9:00 quedan **160** (lo que se vende en 5 días, ~143, más un margen) → orden sugerida **200 fardos ×
  $ 1.050 = $ 210.000**, llega el **lunes 7:00**. Lunes 1, 8:00: hay **215** (160 − ~143 vendidos en los 5 días + 200; en pantalla "PAPEL HIGIÉNICO · 215"), que alcanzan para los 208 fardos de los 14 pedidos. Panel de la primera semana: **14 de 14
  pedidos ✓ · Sin stock: 0 · Pedidos dobles: 0 · $ 312.000 que se quedaron**.
- Panel "A reponer" (solo en pantalla): aceite girasol 900 ml ×12 (quedan 48, se venden 60 por semana, tarda 2 días →
  orden 60 cajas, llega el viernes); arroz 1 kg ×10 (310 · 120 · 3 días · OK); yerba 1 kg ×10 (260 · 90 · 7 días · OK).
  Orden a la papelera **0412** ("confirmada ✓": la papelera confirmó la orden, todavía no llegó la mercadería).
- Precios en pesos uruguayos, verosímiles para una distribuidora mayorista; son del caso, no precios de mercado.

## Lo que se dice del producto
Que el sistema a medida tiene, por producto, lo que se vende por semana (de las ventas cargadas) y lo que tarda su
proveedor; que avisa cuando el stock llega al punto de pedido; que arma la orden (producto, cantidad sugerida, proveedor,
llegada estimada); que el dueño la aprueba o la cambia con un toque y la orden le llega al proveedor; que hay un panel "A
reponer" con lo que está por pedirse y lo que está en camino; y que, como la orden es una sola y queda a la vista, nadie
pide dos veces. Son funciones de un sistema a medida de los que arma Scalerics ("Sistemas a medida" en CLAUDE.md: stock,
pedidos, proveedores, caja, varios locales); no se presentan como de ningún producto del mercado. **No se dice** que el
sistema negocie, compre sin aprobación, adivine la demanda o se conecte solo con el sistema del proveedor, ni resultados
en números fuera del caso. No es agente de IA (no se dice "agente", "bot" ni "chatbot").

## Sin marcas
"Distribuidora Rubén" y "Súper Héctor" son inventados; "la papelera" no tiene nombre. Papel higiénico, fardos, aceite,
arroz y yerba genéricos, sin marca (la banda del fardo dice solo "PAPEL HIG. · 48"). Celulares, monitor y racks
genéricos. Pantallas con los colores de Scalerics (sin el verde ni los íconos de ninguna app de mensajería ni de ninguna
planilla).

## Sonido
SFX de `assets/sfx` copiados de los dist-* (con su origen anotado en los reels de donde vienen). Para el rollo que rueda
y el muelle, de los que ya están acreditados en el repo: `bsb-viento.wav` ("Wind", BigSoundBank #0595, CC0, de
`reels/vete-historia`) y `bsb-descarga.wav` (BigSoundBank, CC0; detalle abajo). Si el rollo rodando no se resuelve bien con `k-cloth_1` /
`papel`, el constructor suma uno real CC0 (un tubo de cartón o rollo de papel rodando) y anota acá autor, sitio y licencia;
nunca sintetizado.
Cartel: toma reusada `assets/voice/narrador.wav` ("Un sistema más tarde.", Gemini Rasalgethi, de `reels/ya-lo-cargo`).
Voces: Gemini TTS (Algenib, Fenrir, Schedar, Sadaltager, Iapetus).

## Sonido (constructor, 10-12)
Todos reales, copiados de otros reels del repo donde ya están acreditados; ninguno sintetizado ni descargado nuevo:
- `bsb-viento.wav` (el viento del "western" mientras rueda el rollo): "Wind", BigSoundBank #0595, CC0, https://bigsoundbank.com/wind-s0595.html (de `reels/dist-vacaciones`).
- `bsb-rueditas.wav` (el rollo rodando, con pasabajos y más lento): "Trash can rolling on a road #1", BigSoundBank #1287, CC0 1.0, https://bigsoundbank.com/trash-can-rolling-on-a-road-1-s1287.html (de `reels/dist-armado`).
- `bsb-descarga.wav` (los pallets en el muelle): 8 s desde 140 s de "Truck maneuvering and unloading", BigSoundBank #1449, CC0, https://bigsoundbank.com/truck-maneuvering-and-unloading-s1449.html (de `reels/corralon-camion`).
- `bsb-ring.wav` (el celular de Rubén que suena cuando llama la papelera, 16,75 s; 0,4 s): "Phone Ring #5", BigSoundBank #0375, CC0 1.0, https://bigsoundbank.com/phone-ring-5-s0375.html (el mismo archivo de `reels/dist-camion` y `reels/taller-esta-pronto`; timbre electrónico genérico, no el tono de ninguna marca).
- (13-12) `bsb-camion.wav` y `bsb-marcha-atras.wav` siguen en `assets/sfx` pero YA NO SUENAN (el camión se sacó en r3); tampoco `puerta-abre`.
- El resto (`vibra`, `pop`, `whoosh*`, `click-soft`, `cero`, `glitch-1`, `stinger`, `k-tick-1`, `k-plastico`, `k-book_place_1`, `paso-*`, `calle-tramo`, `notification`, `bgm/pizzicato*`) viene de `reels/dist-vacaciones` (acreditados en los reels de origen).
- El rollo que frena contra el zapato: `k-book_place_1.wav` acelerado (Kenney, CC0).
