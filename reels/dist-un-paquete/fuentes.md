# dist-un-paquete · fuentes

Casi todo es del caso inventado y las cuentas cierran entre sí. No hay estadísticas ni afirmaciones generales (no se dice
cuántas consultas recibe una distribuidora, ni cuántas ventas pierde, ni que "todas" pasen por esto).

## Lo que se buscó afuera (22-12, WebSearch y WebFetch), solo para que los precios sean creíbles
**Precio de un paquete de fideos de 500 g en Uruguay (al público; no se dice en el reel):**
- Mercado Libre Uruguay, fideos de 500 g de tres fábricas locales: $ 79, $ 86 y $ 91 por paquete (visto en los resultados
  de búsqueda, sin fecha del precio): https://listado.mercadolibre.com.uy/fideo y
  https://listado.mercadolibre.com.uy/adria
- Ministerio de Economía y Finanzas, Defensa del Consumidor, tabla de precios de la canasta básica (27-05-**2020**), fideos
  secos al huevo de 500 g: promedio $ 56, mínimo $ 38, máximo $ 75:
  https://www.gub.uy/ministerio-economia-finanzas/comunicacion/noticias/tabla-comparativa-precios-canasta-basica-alimentos-27-mayo
  (Es vieja: sirve solo de orden de magnitud.)
- Con eso, un fardo del caso a **$ 1.200** (20 × $ 60, por debajo del precio al público) es verosímil. No se presenta como
  precio de mercado y **no aparece en pantalla**.

**Unidades por fardo: SIN CONFIRMAR con fuente externa.** No apareció ninguna ficha uruguaya de "20 × 500 g"; lo único
hallado son bultos de 15 × 500 g en Mercado Libre Argentina (https://listado.mercadolibre.com.ar/fideo). "Vienen veinte" es
el dato de **ese fardo del caso** y es el mismo que ya usan los dist-* publicados ("FIDEOS · 20 × 500 g" en las cajas del
depósito y en `dist-inventario`). No se dice que todos los fardos traigan veinte. Si se quiere evitar, la línea funciona
igual con "Por fardo. Vienen quince." (misma toma, mismo chiste).

**Precio mayorista y pedido mínimo de una distribuidora uruguaya: no se encontró ninguna fuente pública.** Por eso no se
dice ningún mínimo en pesos: el agente dice "por mayor, por fardo cerrado". En la distribuidora de verdad va el mínimo real.

**"Moñitas"** es como se le dice en Uruguay al fideo con forma de moño: las fábricas locales lo venden como "Moñitas",
"Moñita" o "Moña" (https://listado.mercadolibre.com.uy/fideo y https://listado.mercadolibre.com.uy/adria).

## Los números del caso (inventados; idénticos en todas partes)
- **Sergio, 4 cantinas, $ 96.000 por mes** = 4 × $ 24.000. Desglose (no se dice): fideos 30 fardos × $ 1.200 = $ 36.000 ·
  arroz 24 × $ 1.150 = $ 27.600 · aceite 24 cajas × $ 1.350 = $ 32.400 · total **$ 96.000**. (Arroz: el precio de los dist-*
  anteriores.) En la parte 2, el primer pedido es ese mismo mes: $ 96.000.
- **Consultas del martes: 23** = 19 que querían uno solo + 3 comercios nuevos (Sergio y dos más) + 1 para Rubén. Parte 1:
  "Sin contestar 23". Parte 2: "Sin contestar 0".
- **Vendido hoy: $ 0**: la parte 1 termina sin vender ni el paquete.
- **Súper Héctor pide más moñitas** (rótulo, sin cantidad ni monto).
- Horas: 10:02 Chela · 10:05 Sergio · 11:20 "Ya conseguí" · 11:30 Nico lo ve. Parte 2: 10:02, 10:05 y 10:20 en lo de Héctor.
- Chela tiene 74. "La Blanqueada" es un barrio de Montevideo; "3 cuadras" es del caso.

## Lo que se dice del producto
El agente de IA atiende el WhatsApp de la distribuidora con los datos que carga la distribuidora: contesta al instante que se
vende por mayor y cómo; con la zona de la persona, dice qué comercio cercano, cliente de la distribuidora, tiene ese producto;
al comercio nuevo le pide nombre, rubro, zona y qué lleva, le manda el catálogo y se lo pasa al vendedor; al dueño le pasa lo
que es para él. **No se promete** que apruebe crédito, que ponga o negocie precios, que garantice el stock del comercio al que
manda, que cierre la venta solo (la cierra Nico) ni resultados fuera del caso. Nunca "bot" ni "chatbot".

## Sin marcas
Distribuidora Rubén, Súper Héctor, las cantinas de Sergio y Chela son inventados. Fideos genéricos ("TALLARINES",
"MOÑITAS"). Chat genérico con colores de Scalerics (sin logo ni verde de WhatsApp). Mapa dibujado, sin interfaz de ninguna app.

## Voces (Gemini TTS)
Rubén Algenib · Nico Fenrir · Héctor Sadaltager (los de siempre) · Chela Vindemiatrix (personaje nuevo) · Sergio
Zubenelgenubi (su voz anterior) · cartel Rasalgethi reusado de `reels/abren-hoy-completo/assets/voice/narrador.wav`.

## Música y efectos
Todo está en el repo (`reels/*/assets/sfx`), ver la tabla de `plan.md`. El que faltaba (lo buscó el constructor, 22-12):
- `sfx/fs-nudillos-metal.wav`: tres golpes en una puerta de metal, "Knocking on metal door" ("Two series of knocking on a
  metal door"), usuario deleted_user_958643, Freesound #254981, licencia **CC0 1.0**:
  https://freesound.org/people/deleted_user_958643/sounds/254981/ (preview HQ, tramo 0,27-0,97 s).
- `sfx/bsb-canilla.wav` (el chorrito del termo en la parte 2): "Faucet" (#0042), BigSoundBank, CC0 1.0 (de
  reels/ferreteria-google): https://bigsoundbank.com/faucet-s0042.html
