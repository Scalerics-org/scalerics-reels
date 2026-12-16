# taller-quien-autorizo · fuentes

Sin datos de afuera. Todo es del caso inventado, y las cuentas cierran entre sí. No hay estadísticas ni afirmaciones
generales (no se dice cuántos clientes no atienden, ni cuánto pierde un taller, ni nada sobre la ley o la garantía).

**Lo técnico (que el hallazgo sea creíble).** Con el auto arriba para un cambio de aceite, el mecánico ve las pastillas
de freno delanteras (a través de la llanta o sacando la rueda) y encuentra que el material de fricción se terminó y queda
la chapa de metal ("en el hierro", forma de decir de taller). Es un hallazgo común y creíble, y es para cambiar ya; las
pastillas se cambian de a pares (por eso "las pastillas de adelante", el juego delantero):
- Mopar, "Brake Pad Inspection" (se ve la pastilla exterior por los rayos de la llanta, con linterna; puede hacer falta
  sacar la rueda): https://store.mopar.com/guides/how-to/inspect-brake-pads
- Haynes, "How to check the thickness of your brake pads" (cuando solo queda la chapa de respaldo hay que cambiarlas ya;
  se cambian de a pares): https://us.haynes.com/blogs/tips-tutorials/how-check-thickness-your-brake-pads
- No se dice en el reel ningún espesor mínimo ni ninguna norma.
- En pantalla la rueda está sacada (se ve disco, pinza y pastilla), así no depende de que se vea por la llanta.

**Los números del caso** (martes 15/12/2026, que es martes de verdad):
- Orden 1.640, Walter, SBC 4127: lo pedido, cambio de aceite y filtro **$ 7.300**; lo encontrado, pastillas delanteras
  $ 6.800 + mano de obra $ 2.400 = **$ 9.200**; total con lo encontrado **$ 16.500**.
- Elevador parado en la parte 1: de 9:40 a 18:10 = **8 h 30 min**.
- Los 2 autos que no entraron: Graciela, service de aceite y filtros **$ 9.200** (el mismo trabajo que en
  `taller-te-transfiero`) + Daniel, tren delantero **$ 22.000** = **$ 31.200**. No se dice que los perdió para siempre:
  "no entraron" ese día.
- "Te llamé cinco veces.": la cuenta del caso (el inserto del final puede mostrar "Mecánica Óscar (5)" en las perdidas).
- La boleta del recuerdo ("Correa · $ 5.400") es de otra vez, inventada; no se suma a nada.
- Panel de la parte 2 (r1): Graciela (SAF 2290, la que entró a las 10:00) "Filtro de aire $ 1.900 · Solo lo pedido 10:20";
  Sergio correa $ 12.600 "Enviado 10:35". Inventados. (Antes: Daniel "Bujes", que chocaba con su tren delantero de la parte 1.)
- "Llamada rechazada" sin sumar perdidas (quedan las 5 de "Te llamé cinco veces").
- Matrículas SBC 4127 (la de la serie), SDA 6182 (Daniel, la de taller-te-transfiero) y SAF 7713 (Sergio), orden 1.640 y "Mecánica Óscar": inventados.

**Sin marcas.** Ni de autos (hatchback blanco genérico, sin logo), ni de repuestos, ni de chat (WhatsApp se nombra en
`descripcion.txt` como el canal; en pantalla, un chat genérico sin el logo ni el verde de la marca), ni de la oficina de
Walter.

**No se promete nada fuera del producto:** el mecánico carga en la orden la foto, el repuesto y el precio; al cliente le
llega por WhatsApp con [Aprobar] y [Solo lo pedido]; la respuesta queda registrada en la orden con fecha y hora; el panel
muestra qué autos esperan respuesta. El sistema no diagnostica, no mueve autos, no cobra ni le pide la tarjeta al
cliente, no hace llamadas. Que el auto se baje mientras espera es una decisión del taller (Óscar: "bajá el auto"), no algo que
haga el sistema.

## Voces (Gemini TTS)
Óscar Charon · Walter Umbriel · Maxi Puck (los de siempre en los talleres) · Graciela y Daniel sin voz (burbujas
mudas) · narrador del cartel Rasalgethi, toma nueva ("Una aprobación con foto más tarde."). Textos en
`partes/NN-<personaje>.txt`; tonos en `partes/lineas.tsv`.

## Música y efectos
Todo real y con licencia, ya en el repo; no hay nada sintetizado con ffmpeg.
- Del proyecto de taller-te-transfiero (créditos en `reels/taller-te-transfiero/fuentes.md` y `reels/taller-filtro/fuentes.md`):
  `bgm/pizzicato*.wav` (younoise, Freesound, CC0), `calle-tramo.wav`, `stinger.wav`, `cero.mp3`, `bsb-neumatica.wav`,
  `auto-pasa.wav`, `elevador.wav` (BigSoundBank, CC0), `vibra.wav` (SpliceSound, Freesound, CC0), `k-tick-1.wav`,
  `k-metal-click.wav`, `k-plastico.wav`, `k-cloth_1.wav` (Kenney, CC0), `papel.wav`, `paso-*.wav`, y la biblioteca de
  HyperFrames (`whoosh`, `whoosh-short`, `pop`, `notification`, `click-soft`, `glitch-1`).
- (r2) `sfx/motor.mp3` (la camioneta de Daniel que frena en P2d): "Car engine Start Up 02", looneybits, OpenGameArt,
  https://opengameart.org/content/car-engine-start-up-02, CC0 1.0 (mismo archivo que en reels/por-que-las-tarjetas).
- (r2) `sfx/k-cloth_2.wav` (el puño de "¡Viste!", el compañero que gira) y `k-cloth_1.wav` (Walter guarda el celular):
  Kenney (kenney.nl), "RPG Audio", CC0 1.0.
- `sfx/k-tono.wav` (el tono de la llamada saliente de Óscar): "tone1", Kenney (kenney.nl), CC0 1.0 (de reels/corralon-presupuesto).
- `sfx/bsb-foto.wav` (el obturador de la tablet en Q1): "Trigger of camera #1" (#2394), BigSoundBank, CC0 1.0,
  https://bigsoundbank.com/trigger-of-camera-1-s2394.html (de reels/corralon-camion).
- `sfx/bsb-murmullo.wav` (el murmullo de la reunión de Walter): "Small Restaurant Conversations" (#3542), Joseph Sardin,
  BigSoundBank, CC0 1.0, https://bigsoundbank.com/small-restaurant-conversations-s3542.html (copiado de reels/gym-clase-suspendida).
