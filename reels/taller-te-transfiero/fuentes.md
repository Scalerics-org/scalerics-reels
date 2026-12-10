# taller-te-transfiero · fuentes

Sin datos de afuera. Todo es del caso inventado, y las cuentas cierran entre sí:
- **Fechas:** la parte 1 y la parte 2 pasan el viernes 27/11/2026 (viernes de verdad) a las 18:30; el sábado 28/11 a
  las 10:00 (Maxi pregunta; a Daniel le llega el recordatorio) y el lunes 30/11/2026 a las 9:00 (es lunes de verdad;
  el proveedor pasa a fin de mes).
- **Las órdenes del viernes** (repuestos que Óscar compró y pagó antes de cobrar + mano de obra):
  - Walter, SBC 4127, orden 1.612: pastillas y discos delanteros $ 9.800 + mano de obra $ 8.600 = **$ 18.400**.
  - Graciela, orden 1.613: aceite y filtros $ 5.100 + mano de obra $ 4.100 = **$ 9.200**.
  - Daniel, orden 1.598: bomba de agua $ 17.900 + mano de obra $ 13.600 = **$ 31.500**.
  - Sergio: repuestos $ 5.800 + mano de obra $ 6.900 = **$ 12.700**.
  - **Total "ME TRANSFIEREN": $ 71.800**; repuestos pagados por Óscar: 9.800 + 5.100 + 17.900 + 5.800 = **$ 38.600**.
- **El lunes:** factura del proveedor **$ 64.000**; en la cuenta de Óscar **$ 9.300** (no le alcanza); le deben
  $ 71.800. En la parte 2 entró todo: 9.300 + 71.800 = $ 81.100; paga $ 64.000 y le quedan $ 17.100 (no se dice en
  voz; si se muestra un saldo, que sea ese).
- App del banco de P3: último movimiento "Jue 26/11 · Pago a proveedor −$ 12.400", inventado.
- Matrículas (SBC 4127, la de la serie), órdenes 1.598, 1.612 y 1.613, los nombres de talleres en la libreta de Hugo
  ("Taller Ruta 8", "Lubricentro Sayago", "Mecánica Gómez", "Taller El Cerro") y "Mecánica Óscar": inventados. Antes del
  render, confirmar que ninguno de esos cuatro nombres coincide con un comercio real conocido; si alguno coincide,
  cambiarlo por otro genérico ("Taller Norte", "Gomería Centro"…).
- "Te transfiero" es la frase del caso, no una afirmación de cuántos clientes no pagan ni de cuánto pierde un taller.

**Ninguna afirmación general.** No se dice cuántos talleres lo sufren, ni cuánto se pierde por cobrar tarde, ni nada
sobre cómo funcionan las transferencias bancarias en Uruguay (por eso el chiste es "está cargando" en la app, no una
afirmación sobre demoras de los bancos). No se usó WebSearch: no hay nada del mundo real que verificar.

**Sin marcas.** Ni de autos (hatchback blanco, auto de Graciela, camioneta de Daniel y furgón de reparto genéricos, sin
logo), ni de banco (app "Mi banco" en navy y crema, sin logo ni colores de ningún banco real), ni de medio de pago (el
botón dice "Pagar" y "Datos para transferir", sin logos), ni de chat (WhatsApp se nombra en `descripcion.txt` como el
canal; en pantalla, un chat genérico sin el logo ni el verde de la marca).

**No se promete nada fuera del producto:** el sistema manda el detalle y cómo pagar al cerrar la orden, marca el pago
cuando entra (link de pago, o la transferencia con la referencia de la orden, según cómo lo integre el taller), manda el
recordatorio y muestra el panel. No retiene llaves, no cobra solo de una tarjeta, no hace la transferencia de Óscar al
proveedor (eso es Óscar con su banco, en Q4).

## Voces (Gemini TTS)
Óscar Charon · Walter Umbriel · Maxi Puck · Graciela Gacrux · Daniel Schedar · Hugo (nuevo, el de los repuestos)
Sadachbia · narrador del cartel Rasalgethi (audio reusado de `reels/contable-honorarios/assets/voice/narrador.wav`,
"Un cobro automático más tarde."). Textos en `partes/NN-<personaje>.txt`; tonos en `partes/lineas.tsv`.

## Música y efectos (previstos)
Todos son grabaciones reales con licencia libre que ya están en el repo, con su licencia anotada en el `fuentes.md` del
reel de donde se copian; nada sintetizado con ffmpeg. No hace falta bajar nada nuevo. El constructor copia aquí la
línea de licencia de cada uno que use:
- `bgm/pizzicato*.wav` ("Pizzicato Intrigue", younoise, Freesound, CC0 1.0), de reels/taller-filtro.
- `sfx/llaves.wav` ("Keys in a hand", BigSoundBank #0445, CC0 1.0), de reels/taller-filtro: la llave y el tironcito.
- `sfx/bocina.wav` ("Car horn #4", BigSoundBank #0260, CC0 1.0), de reels/taller-filtro: el saludo de Walter al irse.
- `sfx/bsb-marcador.wav` ("Whiteboard marker", BigSoundBank #0807, Joseph Sardin, CC0 1.0), de reels/importadora-dolar:
  cada renglón de la pizarra y el borrado.
- `sfx/birome.wav` ("Pencil signature 1", BigSoundBank #3236, CC0 1.0), de reels/importadora-dolar o el que lo tenga:
  la libreta de Hugo (escribe y tacha).
- `sfx/bsb-camion.wav` ("Truck engine #1", BigSoundBank #1442, CC0 1.0), de reels/taller-service: la camioneta de
  reparto que estaciona.
- `sfx/auto-pasa.wav` / `sfx/puerta-auto.wav`, de reels/contable-papeles (licencia en su `fuentes.md`): el auto que sale.
- `sfx/calle-tramo.wav` (Oper8, Freesound, CC0 1.0), `sfx/stinger.wav` (DanJFilms, Freesound, CC0 1.0), `sfx/cero.mp3`
  (GabFitzgerald, Freesound, CC0 1.0), `sfx/k-tick-1.wav` (Kenney, CC0 1.0), de reels/taller-filtro.
- Biblioteca de HyperFrames del repo (`molde/assets/sfx`): `whoosh.mp3`, `whoosh-short.mp3`, `pop.mp3`,
  `notification.mp3`, `click-soft.mp3`.
