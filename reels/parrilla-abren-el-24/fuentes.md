# parrilla-abren-el-24 · fuentes

Reel de la línea "ANTES QUE TODO" (rubro + dolor + solución), comedia de situación con personajes inventados (Raúl,
Fabián, el Gallego de la "parrilla de la esquina" y la mesa de 8 sin voz). **No afirma datos externos, estadísticas,
porcentajes ni empresas reales.** Que a una parrilla le escriban toda la semana de fiestas preguntando si abre el 24, o
que los que no tuvieron respuesta reserven en otro lado, no se presenta como dato: es lo que le pasa a Raúl ese
miércoles. **Todos los números son del caso.**

## Lo único factual
- **Fechas:** el 23 de diciembre de 2026 es miércoles y el 24 es jueves (verificado con `date -d 2026-12-24`). El reel sale
  la semana del 15 al 22 de diciembre.
- **"El 25 y el 1, cerrado"** es el horario que eligió Raúl, no una regla. Coherente con que el 25 de diciembre y el 1 de
  enero son feriados no laborables en Uruguay y no se trasladan (Ley 16.805, art. 2, en la redacción de la Ley 17.414):
  [IMPO · Ley 16.805](https://www.impo.com.uy/bases/leyes/16805-1996) ·
  [Ministerio de Trabajo · Feriados](https://www.gub.uy/ministerio-trabajo-seguridad-social/institucional/derecho-laboral-uruguayo/feriados).
  El reel NO lo dice como dato legal; no hace falta citarlo en pantalla.

## Números del caso (no son estadísticas ni promesas de resultado)
- **Horarios de fiestas de la parrilla de Raúl:** 24 y 31 de diciembre de 11 a 15; para llevar, retiro hasta las 20; 25
  y 1, cerrado. Están en la pizarra y los contesta el agente.
- **Precios de la serie** (los mismos de `reels/parrilla-para-llevar/fuentes.md` y `reels/resto-reservas/fuentes.md`,
  calibrados con guías de precios de Montevideo; son los precios de Raúl, no datos de mercado): asado $ 800 · vacío
  $ 850 · chorizo $ 300 · provoleta $ 450 · cubierto de salón $ 1.500 por persona · ticket de para llevar $ 1.900.
- **Mesa de 8 para el 24 que se fue:** 8 × $ 1.500 = **$ 12.000** (y en la parte 2, la misma mesa reservada: $ 12.000 ✓).
- **Encargos de Nochebuena que se fueron:** 3 × $ 1.900 = **$ 5.700**.
- **Sin contestar a las 20:00: 62 chats.** A las 23:40 Raúl contesta 2 ("¿Y los otros sesenta?").
- **Encargo de la parte 2:** "2 asado y 1 vacío" = 2 × $ 800 + $ 850 = **$ 2.450**, retiro el 24 a las 19:00.
- **Panel del jueves 24 (parte 2):** mesas 14 de 14 · 38 encargos para la noche × $ 1.900 = **$ 72.200** · 62 chats
  contestados · "Para vos, Raúl: 1" (la nota del Gallego). Son números de la ficción, no una promesa de resultado.

## Lo que hace el producto (según CLAUDE.md, "Agentes de IA")
Un agente de IA que trabaja para el comercio como un empleado más, sin horario: atiende por WhatsApp (e Instagram) al
instante y a cualquier hora con los precios, el stock y los horarios del comercio; agenda turnos; toma pedidos y
reservas; hace el seguimiento del cliente que preguntó y no compró; y le pasa la conversación al dueño cuando es para él.
En el reel hace exactamente eso: contesta los horarios de fiestas (los de la pizarra), reserva una mesa con los lugares
reales, toma un encargo para llevar con el menú y los precios, y le pasa a Raúl la nota del Gallego ("Para vos, Raúl").
Se lo llama **"agente de IA"**; nunca "bot" ni "chatbot". No se promete ningún resultado en números fuera del caso.

## Sin marcas
"Parrilla Raúl" y "Gallego · Parrilla de la esquina" son inventados. El chat es genérico: sin nombre, logo ni colores de
ninguna app de mensajería (en pantalla no dice WhatsApp; solo en `descripcion.txt`, como descripción del canal, igual
que en los reels anteriores de agente de IA). Celular y tablet sin logo. El gorro de fiestas de la mesa de 8, sin marca.

## Sonido
Lo pone el constructor. Base: los de `reels/parrilla-para-llevar/fuentes.md` y `reels/parrilla-fin-de-ano/fuentes.md`
(BigSoundBank y Kenney, CC0 1.0; los de la biblioteca de HyperFrames, como allí). El cartel reusa el audio
`reels/resto-reservas/assets/voice/narrador.wav` (Gemini TTS, Rasalgethi). Si se suma un sonido nuevo (cascabel,
heladera de fondo, reloj de pared), uno real con licencia CC0: anotar acá autor, sitio y licencia.
