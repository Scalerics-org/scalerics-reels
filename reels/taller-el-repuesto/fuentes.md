# taller-el-repuesto · fuentes

Sin datos de afuera. Todo es del caso inventado y las cuentas cierran entre sí. No hay estadísticas ni afirmaciones
generales (no se dice cuánto tardan los proveedores, ni cuántos repuestos se pierden, ni cuánto pierde un taller). No se
dice ningún precio de mercado de un radiador.

**Lo técnico (que el caso sea creíble).** Con el radiador perdiendo líquido el auto no conviene que ande: el riesgo es
que el motor recaliente y se dañe, y lo recomendado es llevarlo al taller y no usarlo (o remolcarlo). Por eso el auto de
Walter queda adentro del taller, ocupando un lugar, mientras espera el radiador:
- YourMechanic, "Is it safe to drive with a radiator leak?" (una pérdida baja el refrigerante y puede recalentar el
  motor, con daño grave): https://www.yourmechanic.com/article/is-it-safe-to-drive-with-a-radiator-leak
- Natrad, "Can I drive with a car radiator leak?" (recomienda no manejar más que lo justo hasta el taller; recalentar
  puede dañar el motor): https://natrad.com.au/info-advice/can-i-drive-with-a-car-radiator-leak/
- En el reel no se dice qué le pasó al radiador ni nada técnico: solo "ESPERA RADIADOR" y el hueco en el frente.
- Que un radiador viene en una caja chata y ancha: es la forma de la pieza (un panel); no se afirma nada más.

**Los números y las fechas del caso** (semana del lunes 14/12/2026; el 14 es lunes, el 15 martes, el 18 viernes y el
19 sábado de verdad):
- Walter dejó el auto el viernes 11/12; el radiador se pidió a Hugo por un audio de WhatsApp ese viernes (0:42, sin
  respuesta en el chat). Hugo lo entregó el martes 15/12 a las 11:10 (remito). Se descubre el viernes 18/12 a las 9:00.
- "Lugar ocupado: 5 días" = viernes 11, lunes 14, martes 15, miércoles 16 y jueves 17 (días de taller hasta el rótulo,
  que sale el jueves).
- "3 trabajos que no entraron: $ 44.400" = Daniel, tren delantero **$ 22.000** (el mismo de taller-quien-autorizo) +
  Graciela, service de aceite y filtros **$ 9.200** (el de taller-te-transfiero) + una camioneta de reparto, correa de
  distribución **$ 13.200** (inventado). No se dice que los perdió para siempre: "no entraron" esa semana.
- Walter se va a La Paloma el sábado 19/12 (La Paloma es un balneario de Rocha; solo se nombra, no se afirma nada).
- Parte 2: orden **1.652** (la siguiente a la 1.640 de taller-quien-autorizo), pedido lun 14/12 8:32, prometido mar
  15/12, recibido mar 15/12 11:10, aviso "Tu auto sale mañana a las 12" → sale el miércoles 16/12 a las 12:00.
- Panel: Sergio SAF 7713 kit de embrague prometido lun 14/12, "Atrasado 1 día" el martes; Daniel SDA 6182 rótulas,
  llega jue 17/12. Inventados (matrículas de la serie).
- "Mecánica Óscar", "Hugo Repuestos", SBC 4127 y todas las matrículas: inventados.

**Sin marcas.** Ni de autos (hatchback blanco genérico, sin logo), ni de repuestos (la caja dice "RADIADOR", sin marca),
ni de chat (WhatsApp se nombra en `descripcion.txt` como el canal; en pantalla, un chat genérico sin el logo ni el verde
de la marca), ni de la sombrilla, la heladerita o el lector.

**No se promete nada fuera del producto:** el pedido lo hace una persona desde la orden (queda proveedor, quién, cuándo y
fecha prometida); al recibir se escanea o se marca "Recibido" y el sistema lo cruza con la orden abierta; el aviso al
mecánico y al cliente por WhatsApp sale solo, con la fecha de salida que puso el taller; el panel muestra lo que espera
repuesto y marca lo atrasado según la fecha prometida. El sistema no compra solo, no rastrea el envío del proveedor, no
calcula tiempos de reparación, no cobra, no llama.

## Voces (Gemini TTS)
Óscar Charon · Walter Umbriel · Maxi Puck · Hugo Sadachbia (los de siempre) · narrador del cartel Rasalgethi, toma nueva
("Un pedido con aviso más tarde."). Textos en `partes/NN-<personaje>.txt`; tonos en `partes/lineas.tsv`.

## Música y efectos
Todo real y con licencia, ya en el repo (créditos en `reels/taller-quien-autorizo/fuentes.md`,
`reels/taller-te-transfiero/fuentes.md` y `reels/taller-filtro/fuentes.md`); copiar `assets/sfx` y `assets/bgm` de
taller-quien-autorizo. Los que usa este reel y ya están: `bsb-caja.wav` (la caja que se apoya / cruje), `bsb-pip.wav`
(el lector), `bsb-cinta.wav` (la caja que se aplasta), `sorbo.wav` (el mate), `llaves.wav`, `auto-entra.wav`,
`auto-pasa.wav`, `motor.mp3`, `calle-tramo.wav`, `bsb-neumatica.wav`, `k-metal-click.wav` (el banquito), `k-cloth_2.wav`,
`notification.mp3`, `cero.mp3`, `stinger.wav`, `whoosh-short.mp3`, `k-tono.wav` (la llamada a Hugo), música pizzicato
(younoise, Freesound, CC0).
**Faltaría (opcional):** una sombrilla que se abre o se sacude (tela), CC0 de Freesound/BigSoundBank con autor y link
anotados acá; si no aparece, `k-cloth_2.wav` alcanza. Nada sintetizado con ffmpeg.

**Lo que quedó en la mezcla (constructor, 21-12):** además de los de arriba, `k-cloth_1.wav` y `k-cloth_2.wav` (ropa,
sombrilla al hombro y arriba, puño; Kenney, CC0), `k-plastico.wav` (el celular, la heladerita, la tablet; Kenney, CC0),
`k-tick-1.wav` (los tildes del panel; Kenney, CC0), `paso-0..4.wav` (pasos de Walter y Hugo), `click-soft.mp3`, `pop.mp3`,
`whoosh.mp3`, `glitch-1.mp3` (biblioteca de HyperFrames) y `bgm/pizzicato*.wav`. La sombrilla usa `k-cloth_2.wav` (no se
bajó ningún sonido nuevo). Créditos de cada archivo en `reels/taller-quien-autorizo/fuentes.md` y
`reels/taller-filtro/fuentes.md`. `auto-pasa.wav` al final no se usa (el auto de Walter sale con `motor.mp3`).
