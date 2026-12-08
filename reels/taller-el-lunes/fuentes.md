# taller-el-lunes · fuentes

Sin datos de afuera. Todo es del caso inventado, y las cuentas cierran entre sí:
- **Días y horas:** la parte 1 pasa un lunes y el viernes de esa misma semana; la parte 2, en otra semana (los chips dicen
  solo el día y la hora, sin fecha, para no caer en feriados de fin de año). Lunes 8:00 (la cortina sube), 11:00, 13:00
  y 17:00 (montaje), viernes 10:00 (el taller vacío). Parte 2: lunes 8:00, miércoles 17:00 (Daniel saca turno), miércoles
  19:00 (el recordatorio de su turno del jueves 10:30), viernes 10:00.
- **El lunes de la parte 1:** 9 autos en la puerta y 1 elevador. De los 9, **2 se fueron sin atender** (Daniel y otro),
  **3 pasan al martes** y 4 se atendieron el lunes (9 = 2 + 3 + 4). Graciela espera desde las 8:00.
- **El viernes:** **0 autos**, el elevador vacío. Para el lunes siguiente ya hay **10** anotados (los palitos de la
  pizarra: 9 antes de la llamada, 10 después).
- **La agenda de la parte 2:** 3 franjas por día (8:00, 10:30 y 14:00) y cupo de **2 autos por franja** = 6 autos por
  día. Panel del lunes: Lun 6/6 · Mar 6/6 · Mié 6/6 · Jue 5/6 · Vie 6/6. El miércoles Daniel toma el último lugar del
  jueves 10:30 ("1 lugar") y el jueves queda 6/6. Viernes: 6 de 6. Lunes 8:00: 2 de 2 (Walter y Graciela); "los otros
  siete" (9 − 2) tienen turno en otros días u horas.
- Matrículas SBC 4127 (Walter, la de la serie), SAF 2290 (Daniel), SAB 7702 (Graciela), SCD 7315 (el sedán del elevador
  en la parte 2), SBA 5518 (el auto en caballetes), SDA 6182 (el que espera en la vereda) y las de la fila (SCA 1185,
  SAD 4410, SBE 9031, SAC 6623, SBF 3057, SAA 8146): inventadas, formato uruguayo genérico, sin escudo. "Mecánica Óscar" es inventado.

**Ninguna afirmación general.** No se dice cuántos talleres tienen este problema, cuánto pierden, ni que los lunes sean
los días más cargados en general: es lo que pasa en este taller porque el dueño dijo "traelo el lunes" a todos. No se usó
WebSearch: no hay nada del mundo real que verificar.

**Sin marcas.** Ni de autos (hatchback blanco y sedán genéricos de la serie, sin logo ni parrilla reconocible), ni de chat
(el WhatsApp se dice en `descripcion.txt` como canal, sin logo ni colores en pantalla: burbujas de marca Scalerics), ni
de herramientas. La agenda en pantalla es una interfaz recreada de marca (navy, crema, verde).

**Lo que se promete (y nada más):** agenda online de turnos del taller. El taller define sus franjas y cuántos autos
entran por franja; el cliente abre un link (el taller se lo manda por WhatsApp) y elige día y hora entre las que tienen
lugar (lo completo aparece en gris y no se puede elegir); el turno queda reservado con su matrícula y el trabajo; el día
antes le llega solo un recordatorio con "Confirmo" o "Cambiar día"; el taller ve en un panel cuántos turnos tiene cada día
de la semana. **No se promete:** que el sistema calcule solo cuánto dura cada trabajo, que nadie falte nunca, seña ni
cobro anticipado, lista de espera, ni que sea un agente de IA (nadie conversa con el cliente: es un link y un aviso).

## Voces (Gemini TTS)
Óscar Charon · Walter Umbriel · Maxi Puck · Graciela Gacrux · Daniel Schedar (las de la serie: ver
`reels/taller-esta-pronto/partes/voces.md`) · narrador del cartel Rasalgethi (audio reusado de
`reels/estetica-turnos/assets/voice/narrador.wav`, "Una agenda online más tarde."). Textos en `partes/NN-<personaje>.txt`
(los arma el constructor; lista en `plan.md`).

## Música y efectos (usados)
Todos son grabaciones reales con licencia libre; nada sintetizado con ffmpeg.
- **Nuevo en este reel:** `sfx/bsb-cortina.wav` (la cortina metálica del portón que sube; tramo 5,0-5,95 s): "Manual roller
  shutter, opening out #1" (#2470), BigSoundBank, CC0 1.0, https://bigsoundbank.com/manual-roller-shutter-opening-out-1-s2470.html
- Copiados de otros reels del repo (allí está su crédito):
  - `sfx/bsb-ring.wav` (el celular de Óscar que suena en el banco): "Phone Ring #5" (#0375), BigSoundBank, CC0 1.0, https://bigsoundbank.com/phone-ring-5-s0375.html (de reels/contable-honorarios).
  - `sfx/bsb-fibron.wav` (el décimo palito en la pizarra): "Whiteboard marker" (#0807), BigSoundBank, CC0 1.0, https://bigsoundbank.com/whiteboard-marker-s0807.html (de reels/dist-descuento).
  - `sfx/bsb-rueditas.wav` (la camilla con rueditas): "Trash can rolling on a road #1" (#1287), BigSoundBank, CC0 1.0, https://bigsoundbank.com/trash-can-rolling-on-a-road-1-s1287.html (de reels/dist-armado y taller-esta-pronto).
  - Del proyecto de taller-filtro (créditos en `reels/taller-filtro/fuentes.md`): `bgm/pizzicato*.wav` (younoise, Freesound, CC0), `calle-tramo.wav`, `stinger.wav`, `cero.mp3` (Freesound, CC0), `bocina.wav`, `bsb-neumatica.wav`, `auto-pasa.wav`, `llaves.wav` (BigSoundBank, CC0), `k-tick-1.wav`, `k-metal-click.wav`, `k-plastico.wav` (Kenney, CC0), `sorbo.wav`, `vibra.wav`, y la biblioteca de HyperFrames (`whoosh`, `whoosh-short`, `pop`, `notification`, `click-soft`, `glitch-1`).
- Voces: Gemini TTS (`herramientas/voz.mjs`): Charon, Umbriel, Puck, Gacrux, Schedar; el cartel reusa la toma de
  Rasalgethi de `reels/estetica-turnos/assets/voice/narrador.wav`.
