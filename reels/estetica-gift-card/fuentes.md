# estetica-gift-card · fuentes

Reel de la línea "ANTES QUE TODO" (rubro + dolor + solución), comedia de situación con personajes inventados (Lorena,
Vale, Carolina, Walter y Graciela, del centro inventado "Lorena Estética" de la serie). **No afirma datos externos,
estadísticas, años ni empresas reales**, así que no hay nada que verificar con dos fuentes (no se usó WebSearch). Que las
gift cards se hagan a mano en diciembre y vuelvan en marzo no se presenta como dato ni porcentaje: es lo que le pasa a
Lorena.

## Números del caso (no son estadísticas ni promesas de resultado)
- **$ 2.800 la gift card "Limpieza facial + masaje"** en el centro de Lorena (la limpieza facial sola sigue a $ 1.800,
  el precio de la serie: `estetica-turnos`, `estetica-sesiones`, `estetica-te-toca`; en la tienda de Q2 aparecen las dos
  y "Cejas y pestañas · $ 1.500").
- **19 papelitos hechos en diciembre; 26 en el mostrador en marzo** → **7 de más × $ 2.800 = $ 19.600** que nadie pagó.
- Parte 2: **26 vendidas, 26 cobradas** → **26 × $ 2.800 = $ 72.800** que entró en diciembre; **9 canjeadas + 17 sin
  usar = 26**; código **LE-4821**, vence **30/06**: todo de la ficción del caso. No se presenta como tasa ni promesa.

## Lo que se dice del producto (que sea realista)
La tienda online de Scalerics (ver CLAUDE.md: "Tienda online: vende sola, con envíos y Mercado Pago") con un producto
"gift card": el que regala entra desde un link o un código QR, elige el tratamiento, completa para quién, de quién y un
mensaje, y paga online (Mercado Pago o tarjeta, nombrado solo en `descripcion.txt`; en pantalla, un botón genérico
"Pagar"); se genera un código único con vencimiento y se le manda a la persona por WhatsApp (API de WhatsApp Business,
mensaje de servicio a un número que dio quien compra); en el local se busca o escanea el código en la tablet, se ve si
está paga, si ya se usó y quién la compró, y se marca "Canjeada"; el panel suma vendidas, cobradas, canjeadas y sin usar.
No es agente de IA y no se dice así. No se promete ningún resultado en números fuera del caso.

## Sin marcas
"Lorena Estética" es inventado. Botón de pago genérico (sin logo ni colores de ninguna pasarela); chat genérico (burbujas
crema y navy, sin el verde ni el logo de ninguna app de mensajería); lista de transferencias genérica (sin banco);
celulares y tablets sin logo; block, birome y crayola sin marca. El código QR del cartelito es un patrón inventado (no
lleva a ningún lado). WhatsApp se nombra solo en un rótulo ("Le llega por WhatsApp…") y en `descripcion.txt`, como canal.

## Voces
Gemini TTS con `herramientas/voz.mjs`: Lorena = Kore, Walter = Umbriel, Graciela = Gacrux (las de la serie); Vale y
Carolina sin voz; narrador del cartel = Rasalgethi, audio REUSADO de `reels/tienda-tenes-stock/assets/voice/narrador.wav`
("Una tienda online más tarde.", 2,55 s). Detalle en `plan.md` (tabla de voces).

## Música y efectos (para el constructor)
Todos ya en el repo, en `reels/estetica-te-toca/assets/sfx` y `assets/bgm` (con su crédito en los `fuentes.md` de
`estetica-te-toca`, `estetica-sesiones`, `estetica-turnos` y `resto-reservas`; BigSoundBank, Joseph Sardin, CC0 1.0):
cama `bgm/pizzicato.wav`; `papel.wav` (arrancar y alisar el papelito), `vibra.wav`, `notification.mp3`, `pop.mp3`,
`ding.mp3`, `cero.mp3`, `click-soft.mp3`, `key-press.mp3`, `k-tick-1/2/4.wav`, `whoosh.mp3`, `whoosh-short.mp3`,
`stinger.wav`. Si hace falta uno que no esté (p. ej. una birome raspando el papel), real con licencia CC0 (BigSoundBank o
Freesound CC0) y se anota acá autor, sitio y licencia. Nada sintetizado con ffmpeg.
- Sumado por el constructor: `birome.wav` (Vale escribe el papelito a birome, P2): "Pencil signature 1" (#3236),
  BigSoundBank (Joseph Sardin), CC0 1.0, https://bigsoundbank.com/ (el mismo archivo de reels/dist-camion,
  reels/contable-honorarios y reels/ferreteria-encargo).
