# taller-garantia · fuentes

Sin datos de afuera. Todo es del caso inventado, y las cuentas cierran entre sí:
- **$ 8.900** = alternador $ 6.800 + mano de obra $ 2.100. Es la misma cifra en "gratis" (parte 1), en la orden vieja
  del historial, en la orden nueva y en "cobrado ✓" (parte 2).
- **Fechas:** hoy es lunes 16/11/2026 (es lunes de verdad). El alternador anterior se puso el lunes 15/09/2025: 14 meses
  y un día antes ("hace catorce meses"). Garantía del taller de 6 meses: venció el 15/03/2026. La orden nueva
  (16/11/2026) tiene garantía hasta el 16/05/2027.
- **Kilómetros:** 131.200 (15/09/2025) y 148.900 (16/11/2026): 17.700 km de diferencia. No se dicen en voz, solo en la ficha.
- Matrículas SBC 4127 (la de Walter en taller-service), SAF 2290 y SCD 7315, números de serie A-20931 y B-77410,
  orden 1.482, "blancos hay nueve", "3 trabajos": inventados. Formato de matrícula uruguayo genérico, sin escudo.
- "Y la mañana de Maxi" (8:30 → 12:10 en los chips) es del caso; no se le pone plata.

**Nada legal.** La garantía es "la garantía del taller" (los 6 meses que da Óscar en este caso). No se afirma ningún
plazo legal de garantía ni qué obliga la ley; no decirlo tampoco en la descripción ni en respuestas a comentarios.

**Sin marcas.** Ni de autos (hatchback blanco genérico, sin logo ni parrilla reconocible), ni de repuestos (el
alternador es "nuevo 90 A" con n.º de serie; caja crema lisa), ni de galletitas (lata lisa), ni de chat (genérico, sin
el verde ni el logo de WhatsApp en pantalla; "WhatsApp" solo se nombra en `descripcion.txt` como canal). "Washington" y
"Wilson" son nombres de pila comunes en Uruguay, de clientes inventados; no aluden a nadie. "Mecánica Óscar" es inventado.

**No se promete nada fuera del producto:** el panel dice "Con n.º de serie para el proveedor" (el dato queda a mano
para que el taller reclame); el sistema no gestiona el reclamo al proveedor.

No se usó WebSearch: no hay ninguna afirmación sobre el mundo real que verificar.

## Voces (Gemini TTS)
Óscar Charon · Walter Umbriel · Maxi Puck · narrador del cartel Rasalgethi. Textos en `partes/NN-<personaje>.txt`,
tonos en `partes/voces.md`.

## Música y efectos (usados)
Todos son archivos reales con licencia libre, copiados de `reels/taller-service/assets/sfx` y `bgm/` (allí están las mismas
licencias); nada sintetizado con ffmpeg.
- `bgm/pizzicato.wav` y `bgm/pizzicato-lleno.wav`: "Pizzicato Intrigue", younoise, Freesound, CC0 1.0 (https://freesound.org/people/younoise/sounds/569642/).
- BigSoundBank, CC0: `sfx/bsb-cinta.wav` (la birome sobre el papel; "Adhesive tape #2", https://bigsoundbank.com/adhesive-tape-2-s0298.html), `sfx/bsb-neumatica.wav` (la pistola neumática; "Impact wrench #1", https://bigsoundbank.com/impact-wrench-1-s0964.html), `sfx/auto-pasa.wav` ("Car passing 50 km/h #3", https://bigsoundbank.com/car-passing-50km-h-3-s2987.html), `sfx/puerta-auto.wav` ("Car door #1", https://bigsoundbank.com/car-door-1-s0971.html), `sfx/llaves.wav` ("Keys in a hand", https://bigsoundbank.com/keys-in-a-hand-s0445.html).
- Freesound, CC0: `sfx/calle-tramo.wav` ("Small quiet street ambience", Oper8, https://freesound.org/people/Oper8/sounds/241135/), `sfx/vibra.wav` (SpliceSound, https://freesound.org/people/SpliceSound/sounds/369839/), `sfx/stinger.wav` ("Vibraphone Transition Music Cue", DanJFilms, https://freesound.org/people/DanJFilms/sounds/528980/), `sfx/cero.mp3` (los dings; "[UI Sound] Approval - High Pitched Bell Synth", GabFitzgerald, https://freesound.org/people/GabFitzgerald/sounds/625174/), `sfx/papel.wav` ("Paper slide", Kingofgamers_cz).
- Kenney (kenney.nl), CC0: `sfx/k-cloth_1.wav`, `sfx/k-tick-1.wav`, `sfx/k-metal-click.wav`, `sfx/k-chapa-pesada.wav`.
- Biblioteca de HyperFrames del repo (`molde/assets/sfx`): `whoosh.mp3`, `whoosh-short.mp3`, `pop.mp3`, `notification.mp3`, `click-soft.mp3`, `glitch-1.mp3`.
- Voces: Gemini TTS (Charon, Umbriel, Puck, Rasalgethi), `herramientas/voz.mjs`.
