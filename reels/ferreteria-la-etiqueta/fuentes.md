# ferreteria-la-etiqueta · fuentes

Consultado el 31-12-2026. En pantalla hay **un solo dato externo**: "N$ 18.000 = $ 18 · En 1993 le sacaron tres ceros" (r1: antes decía "de 1992 = $ 18 de hoy", que se leía como poder de compra). Lo demás es un caso inventado. No se nombra ninguna ley.

## Los nuevos pesos
- **1.000 a 1, desde el 1º de marzo de 1993:** la unidad pasa a ser el peso uruguayo, equivalente a N$ 1.000, símbolo $. Decreto 636/992, art. 1 (reglamenta el art. 498 de la Ley 16.226): https://www.impo.com.uy/bases/decretos/636-1992 · Coincide: https://en.wikipedia.org/wiki/Uruguayan_peso
- Entonces N$ 18.000 ÷ 1.000 = **$ 18**. Es la equivalencia de la moneda, **no** el valor ajustado por inflación. No decir "valía 18 pesos de ahora".
- **En 1992 los precios estaban en N$:** el cambio fue en marzo de 1993, y hubo plazo hasta el 30 de abril para adaptar máquinas (mismo decreto, art. 2).
- **El nuevo peso circuló de 1975 a 1993:** ficha de Numista, leída por el resumen del buscador.
- **El billete de N$ 100.000 existió** (1991): https://www.realbanknotes.com/banknote/39352-Uruguay-p71a-100000-Nuevos-Pesos-from-1991 · https://www.numisquare.com/100-000-nuevos-pesos-1991-6246007010.html (por el resumen del buscador). Equivale a $ 100.
- **Sin confirmar:** hasta cuándo se pudieron canjear esos billetes. No encontré la fecha del BCU. No decir "ya no vale nada" ni ponerlo en un rótulo.
- **¿N$ 18.000 es creíble para un candado de $ 820?** IPC del Banco Mundial (2010 = 100): 7,26 en 1992 y 304,15 en 2025. Con un 4 % supuesto para 2026, los precios se multiplicaron por ~43,6; $ 820 ÷ 43,6 ≈ $ 19. https://api.worldbank.org/v2/country/URY/indicator/FP.CPI.TOTL?format=json&per_page=80 . Es un orden de magnitud, no el precio real de un candado.

## Dos precios a la vista: qué dice Uruguay (no se dice en el reel)
- **Se respeta el exhibido.** Defensa del Consumidor (MEF), justo sobre este caso (góndola con un precio, caja con otro mayor): el precio exhibido "debe ser respetado por el vendedor", aunque haya sido un error involuntario. https://www.gub.uy/ministerio-economia-finanzas/comunicacion/publicaciones/tome-producto-gondola-exhibido-precio-ir-pagarlo-caja-me-dijeron-precio
- **La excepción:** no obliga un "error de precio que pueda ser fácilmente advertible para el consumidor"; el ejemplo que da la página es un error de moneda que lo cambia mucho. Aplica la buena fe. Misma página.
- **Ley 17.250, art. 13:** si la oferta trae informaciones contradictorias, "prevalecerá la más favorable al consumidor". https://www.impo.com.uy/bases/leyes/17250-2000/13
- **La góndola es oferta** y tiene que tener el precio a la vista: https://www.gub.uy/ministerio-economia-finanzas/comunicacion/publicaciones/debo-informar-precios-vidriera-perchas-gondolas-etc
- Se leyeron con un extractor automático: antes de citarlas afuera, abrir el original.

**Cómo queda el reel frente a eso**
- Gustavo cobra **$ 540**, el que estaba a la vista, y el visor lo muestra. No discute.
- "Vale lo que dice la etiqueta." es su regla, y coincide con el criterio general. No decir "la ley dice".
- Los $ 18 no se cobran ni se prometen. Que las capas tapadas no son precio exhibido es **lectura mía**, no lo dice una fuente. La de N$ se parece al ejemplo de la excepción (otra moneda).
- **En comentarios, no aconsejar no respetar una etiqueta vieja.** Si preguntan, el enlace del MEF.
- El marco de la parte 2 es un recuerdo, con chapita "La de papá" y sin producto al lado: no es una oferta.
- La caja y la etiqueta cambian antes de abrir. No mostrar nunca un precio nuevo en la caja con la etiqueta vieja puesta y un cliente adelante.

## Que el producto se puede hacer
- **Cargar la lista del proveedor (Excel o PDF) y ver los cambios antes de aplicar; imprimir las etiquetas de ese proveedor:** "Se imprimen las del proveedor que cambió". https://app.spomsolutions.com/blog/sistema-para-ferreterias (no aclara si deja afuera los productos sin cambio; filtrar por "cambió el precio" es parte de lo que se hace a medida).
- **Aviso de precio debajo del costo:** existe como módulo de Odoo, `sale_below_cost_warning` y `pos_price_validation`: https://apps.odoo.com/apps/modules/19.0/sale_below_cost_warning (por el resumen del buscador; la página dio 403).
- No se nombran ni se muestran. No decir "nadie lo tiene".

## Lo que hace, y lo que no se promete
- **No pega las etiquetas:** dice cuáles y las deja listas. Las pone una persona.
- La lista del proveedor viene en cualquier formato: la primera vez hay que prepararla.
- Se conecta con la caja que ya usa el comercio, si se puede. Se ve en cada caso: no prometer "con cualquier sistema".
- Avisa si algo queda debajo del costo **que está cargado**. El precio lo decide el dueño.

## Las cuentas del caso (inventadas; costos con IVA, para comparar con el precio de venta)
- **Candado 50 mm:** cuesta $ 570; en la caja $ 820; en la etiqueta $ 540. Salió $ 30 por debajo del costo (570 − 540). Rótulo (r1): "Le cobró la de arriba: $ 540." / "Al local le cuesta $ 570."
- **Lista nueva, +10 %:** costo 570 → 627. Con el mismo margen, 820 × 1,10 = 902, redondeado a **$ 900**.
- **$ 30.000 al mes:** 8 ventas por día a precio viejo × $ 150 de diferencia promedio × 25 días = 30.000. La del candado es mayor ($ 280): por eso es promedio. Es lo que se dejó de cobrar contra la caja, no la pérdida contra el costo.
- **Canilla de jardín:** cuesta $ 480 y se vendía a $ 450 (un precio puesto a mano que nadie tocó) → $ 690.
- **1.200 productos, cambian 38:** los de ese proveedor que cambiaron.
- **Capas:** $ 540, $ 380, $ 220, $ 98, N$ 18.000. Sin años en pantalla, salvo 1993 en el rótulo.
- El negocio era del padre: ya está en `ferreteria-google` ("Chau, horario de papá.").

## Marcas
Ninguna. Candado, caja y tablet genéricos. **El billete no imita al real:** solo "100.000" y "NUEVOS PESOS", papel crema y verde, sin retrato, escudo, firmas ni nombre del Banco Central.

## Voces y sonido
Gustavo Alnilam · Susana Vindemiatrix · Rulo Achird · Nahuel Zubenelgenubi · cartel Rasalgethi (toma nueva).
Los efectos usados (31-12, nada nuevo bajado):
- BigSoundBank, CC0 1.0: `bsb-rasga.wav` ("Torn paper #2", #3239, https://bigsoundbank.com/torn-paper-2-s3239.html) y `bsb-rasga2.wav` ("Torn paper #3", #3240, https://bigsoundbank.com/torn-paper-3-s3240.html), las despegadas, la uña y el roce del billete; `bsb-pip.wav` ("Beep of a Cash Register #2", #3527), el visor; `bsb-cajoncito.wav` ("Metal drawers #1", #0792, https://bigsoundbank.com/metal-drawers-1-s0792.html), el cajón de la caja; `bsb-teclas.wav` ("Old calculator, calculation #1", #3283), las teclas; `bsb-impresora.wav` ("Calculator Printer #1", #3553), la tira.
- Kenney (kenney.nl), CC0 1.0: `k-plastico` (el riel), `k-cloth_1`, `k-metal-click`, `k-tick-1`, `k-book_place_1` y `paso-*`.
- `papel.wav`: "Paper slide", Kingofgamers_cz, Freesound (créditos en `ferreteria-que-blanco` y anteriores). `calle-tramo.wav` (Oper8, Freesound, CC0), `stinger.wav` (DanJFilms, CC0), `cero`, `click-soft`, `pop`, `whoosh`, `whoosh-short`, `glitch-1`, música `pizzicato` (younoise, Freesound, CC0): créditos en `dist-la-factura/fuentes.md`.
- **No usados a propósito:** `rasgado.wav` y `moneda.mp3` (origen sin registrar).
