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
- Panel de la parte 2: Daniel bujes $ 7.900 "Solo lo pedido" 11:15; Sergio correa $ 12.600 "Esperando" (enviado 12:05).
  Inventados.
- Matrículas SBC 4127 (la de la serie), SDA 6182 (Daniel, la de taller-te-transfiero) y SAF 7713 (Sergio), orden 1.640 y "Mecánica Óscar": inventados.

**Sin marcas.** Ni de autos (hatchback blanco genérico, sin logo), ni de repuestos, ni de chat (WhatsApp se nombra en
`descripcion.txt` como el canal; en pantalla, un chat genérico sin el logo ni el verde de la marca), ni de la oficina de
Walter.

**No se promete nada fuera del producto:** el mecánico carga en la orden la foto, el repuesto y el precio; al cliente le
llega por WhatsApp con [Aprobar] y [Solo lo pedido]; la respuesta queda registrada en la orden con fecha y hora; el panel
muestra qué autos esperan respuesta. El sistema no diagnostica, no mueve autos, no cobra ni le pide la tarjeta al
cliente, no hace llamadas. Que el auto se baje mientras espera es una decisión del taller (Óscar: "bajalo"), no algo que
haga el sistema.

## Voces (Gemini TTS)
Óscar Charon · Walter Umbriel · Maxi Puck (los de siempre en los talleres) · Graciela y Daniel sin voz (burbujas
mudas) · narrador del cartel Rasalgethi, toma nueva ("Una aprobación con foto más tarde."). Textos en
`partes/NN-<personaje>.txt`; tonos en `partes/lineas.tsv`.

## Música y efectos
A completar por el constructor. Todo real y con licencia, reusando lo que ya está en el repo (créditos en
`reels/taller-te-transfiero/fuentes.md` y `reels/taller-filtro/fuentes.md`): pizzicato de taller-filtro, vibración del
celular (`vibra.wav`), tono de llamada, `notification.mp3`, `cero.mp3` (dings de "Aprobado"), elevador/hidráulico si hay
uno real, `bocina.wav`, `motor.mp3`, `whoosh`, `stinger.wav`, `calle-tramo.wav`. Nada sintetizado con ffmpeg.
