# estetica-te-toca · fuentes

Reel de la línea "ANTES QUE TODO" (rubro + dolor + solución), comedia de situación con personajes inventados (Lorena,
Carolina y Vale, del centro inventado "Lorena Estética" de la serie). **No afirma datos externos, estadísticas, años ni
empresas reales**, así que no hay nada que verificar con dos fuentes. Que una clienta vuelva "cuando tiene un
casamiento" no se presenta como dato ni porcentaje: es lo que le pasa a Carolina.

## Números del caso (no son estadísticas ni promesas de resultado)
- **$ 1.800 la limpieza facial** en el centro de Lorena: el mismo precio de servicio de la serie (`estetica-turnos`:
  3 turnos = $ 5.400; `estetica-sesiones`: $ 1.800 la sesión).
- **"Cada 35 días"**: la indicación de Lorena para la limpieza facial de Carolina (dentro del "cada 30-40 días" con el
  que se suele recomendar una limpieza de mantenimiento; no se dice como dato en el reel, es lo que Lorena anotó). Cejas
  cada 21 días y depilación cada 28: también de la ficha de Lorena.
- **Última visita 14/03, hoy un sábado de diciembre** → le tocaban 7 limpiezas (18/04, 23/05, 27/06, 01/08, 05/09,
  10/10, 14/11) → **7 × $ 1.800 = $ 12.600**.
- **"Martes: 2 turnos de 9"** y **"47 clientas a las que ya les tocaba · nadie les avisó"**: del caso.
- Parte 2: 14 de marzo + 35 días = **18 de abril** (el aviso); panel **"Les toca esta semana · 18 · Reservaron 13"** y
  **"Martes: 9 de 9 turnos ✓"**: esa semana, en la ficción del caso (13 de 18 no se presenta como tasa).

## Lo que se dice del producto (que sea realista)
Un CRM de clientas hecho para el centro: la ficha de cada clienta con los tratamientos que se hace y su frecuencia; al
guardar la visita queda calculado cuándo le toca; ese día le llega un WhatsApp con botón para reservar, que la anota en
la agenda; la dueña ve en un panel a quién le toca esa semana y quién reservó. Es lo que Scalerics hace (CRM +
automatizaciones, ver CLAUDE.md): los mensajes salen por la API de WhatsApp Business con plantillas aprobadas (mensajes
de servicio/recordatorio a clientas que dieron su número). No se nombra ninguna plataforma en el reel. No es agente de
IA y no se dice así. No se promete ningún resultado en números fuera del caso.

## Sin marcas
"Lorena Estética" es inventado. Chat genérico (burbujas crema y navy, sin el verde ni el logo de ninguna app de
mensajería); el feed del celular de Vale es genérico (sin logo, colores ni íconos de ninguna red social); celulares y
tablets sin logo; frascos sin marca; mate y termo genéricos. WhatsApp se nombra solo en `descripcion.txt` y en el texto
chico "Aviso por WhatsApp" de la ficha, como canal.

## Voces
Gemini TTS con `herramientas/voz.mjs`: Lorena = Kore, Carolina = Leda (las de la serie), Vale sin voz, narrador del
cartel = Rasalgethi (audio REUSADO de `reels/dist-cliente-grande/assets/voice/narrador.wav`, "Un aviso automático más
tarde.", 2,04 s; alternativa `reels/taller-esta-pronto/assets/voice/narrador.wav`, mismo texto, 2,29 s). Detalle en
`plan.md` (tabla de voces).

## Música y efectos (para el constructor)
Todos ya en el repo, en `reels/estetica-consultas/assets/sfx` y `assets/bgm` (con su crédito en los `fuentes.md` de
`estetica-sesiones`, `estetica-turnos` y `resto-reservas`; BigSoundBank, Joseph Sardin, CC0 1.0):
- cama: `bgm/pizzicato.wav` (la de la serie).
- lámpara lupa: `interruptor.wav` / `interruptor2.wav`; brazo de la lupa: `k-creak.wav` (corto).
- ficha de cartón: `papel.wav`, `k-plastico.wav`; toalla tibia: `k-cloth_1.wav`.
- interfaz: `click-soft.mp3`, `k-tick-1/2/4.wav`, `cero.mp3`, `pop.mp3`, `ding.mp3`, `key-press.mp3`.
- celular: `vibra.wav`, `notification.mp3`; living: `sorbo.wav` (mate).
- cámara y cartel: `whoosh.mp3`, `whoosh-short.mp3`, `stinger.wav`.
Si hace falta uno que no esté, real con licencia CC0 (BigSoundBank o Freesound CC0) y se anota acá autor, sitio y
licencia. Nada sintetizado con ffmpeg.
