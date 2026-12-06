# tienda-carrito · fuentes

Comedia de situación con personajes inventados (Paola y Mica de "Casa Pao · Importados", Graciela del elenco; los de
`tienda-tenes-stock` y `tienda-paysandu`). **No afirma estadísticas, porcentajes, tasas de abandono de carrito ni empresas
reales.** A propósito no se dice nada general sobre carritos abandonados (ni "el 70 % abandona", ni "se recupera tal
porcentaje"): todo número en pantalla es del caso.

## Números del caso (inventados, no se presentan como datos de mercado)
- 23 carritos abandonados en la semana, $ 61.400 entre todos (promedio ~$ 2.670, coherente con regalos de importadora).
- El carrito de Graciela: freidora de aire $ 3.290 + set de 6 copas $ 1.090 = **$ 4.380**; envío a Montevideo $ 190 (costo
  del caso, no tarifa de ninguna empresa) → **$ 4.570** pagado.
- Otros renglones: Lucía $ 2.290 · Rodrigo $ 1.490.
- Parte 2: 9 recuperados el jueves 17 por **$ 26.100**; 11 al final ("los de Carnaval" que volvieron). 23 − 9 = 14 siguen
  sin pagar: no se promete que vuelvan todos.
- Mensaje a las 22:40, una hora después del carrito (21:40): tiempo del caso, configurable.

## Fechas (calendario 2026, verificado con python `datetime`)
- Miércoles 16, jueves 17 y viernes 18 de diciembre de 2026; sábado 26 de diciembre de 2026. En pantalla: "Miércoles 16,
  21:40.", "Jueves 17, 9:00.", "Viernes 18.", "26 de diciembre, 11:00.". Navidad (25) y Carnaval: de conocimiento general;
  no se da ninguna fecha de Carnaval.

## Lo que hace el producto (lo que vendemos, sin datos de afuera)
La tienda online pide nombre y WhatsApp en el primer paso de la compra; si la persona no termina, una automatización le
manda al rato su carrito (foto, total, costo y día del envío) con un botón para terminar la compra; el pago entra en la
tienda; panel con carritos de la semana, recuperados y monto. Es lo que describe CLAUDE.md para tienda online y
automatizaciones. Requiere que la persona haya dejado su número y aceptado que le escriban (en la interfaz: "para
avisarte del envío").

## Sin marcas
Ninguna app de mensajería, plataforma de tiendas, empresa de envíos ni procesadora de pagos nombrada ni dibujada en el
video: chat genérico (burbujas crema/navy, sin colores de ninguna app), "Terminar mi compra", "Pagado ✓", llamada
entrante genérica ("Nieta"). La palabra WhatsApp aparece solo en el campo "Tu WhatsApp" y en `descripcion.txt`, como canal,
sin logo ni colores. Freidora, copas, carritos de compra y cajas son genéricos. La tienda es "Casa Pao" (inventada).

## Sonido
SFX de `assets/sfx` (heredados de `reels/tienda-paysandu`, con su origen anotado allí). Para sumar, ya acreditados en el
repo (BigSoundBank, CC0 1.0):
- `bsb-ring.wav` (la llamada de la nieta, P2 y Q1): "Phone Ring #5" (#0375), https://bigsoundbank.com/phone-ring-5-s0375.html
  (copiar de `reels/dist-camion`).
- `bsb-rueditas.wav` (los carritos que ruedan, P1, Q3, Q5): "Trash can rolling on a road #1" (#1287), BigSoundBank, CC0
  (copiar de `reels/dist-armado`). Si suena a tacho y no a carrito, buscar uno real CC0 de carrito de supermercado y
  anotarlo acá (autor, sitio, licencia).
- Cartel: toma reusada `reels/contable-papeles/assets/voice/narrador.wav` ("Una automatización más tarde.", Gemini
  Rasalgethi).
