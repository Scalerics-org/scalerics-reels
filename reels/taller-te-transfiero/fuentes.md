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
- Matrículas (SBC 4127, la de la serie; SAF 2290 Graciela, SDA 6182 Daniel, SDB 3381 el furgón de Hugo), órdenes 1.598,
  1.612 y 1.613 y "Mecánica Óscar": inventados. Los nombres de la libreta de Hugo son de pila genéricos, sin barrio ni
  apellido, para que no apunten a ningún comercio real: "Taller Carlos", "Gomería Pepe", "Mecánica Luis", "Taller Néstor"
  (se cambiaron los del guion, que llevaban barrio o apellido; pedido del coordinador: nombres de pila genéricos).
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
Sadachbia · narrador del cartel Rasalgethi (toma nueva en la r1,
"Un link de pago más tarde.", toma nueva 12-narrador-e, r1). Textos en `partes/NN-<personaje>.txt`; tonos en `partes/lineas.tsv`.

## Música y efectos (usados)
Todos son grabaciones reales con licencia libre que ya estaban en el repo; nada sintetizado con ffmpeg. No se bajó nada nuevo.
- `bgm/pizzicato.wav` y `bgm/pizzicato-lleno.wav`: "Pizzicato Intrigue", younoise, Freesound, CC0 1.0 (https://freesound.org/people/younoise/sounds/569642/), de reels/taller-filtro.
- BigSoundBank (bigsoundbank.com), CC0 1.0:
  - `sfx/llaves.wav` (la llave en el tironcito y cuando pasa de mano): "Keys in a hand" (#0445), https://bigsoundbank.com/keys-in-a-hand-s0445.html (de reels/taller-filtro).
  - `sfx/bocina.wav` (el bocinazo de saludo de Walter): "Car horn #4" (#0260), https://bigsoundbank.com/car-horn-4-s0260.html (de reels/taller-filtro).
  - `sfx/bsb-camion.wav` (el furgón de Hugo que estaciona): "Truck engine #1" (#1442), https://bigsoundbank.com/truck-engine-1-s1442.html (de reels/taller-filtro / taller-service).
  - `sfx/bsb-marcador.wav` (Maxi escribe cada renglón de la pizarra, el total y el borrado): "Whiteboard marker" (#0807), Joseph Sardin, https://bigsoundbank.com/search?q=marker (de reels/importadora-dolar).
  - `sfx/birome.wav` (Hugo escribe "Óscar" en la libreta y lo tacha): "Pencil signature 1" (#3236), Joseph Sardin (de reels/contable-honorarios).
- `sfx/auto-pasa.wav` y `sfx/puerta-auto.wav` (el auto de Walter que se va): de reels/taller-filtro (créditos en reels/taller-filtro y reels/contable-papeles).
- `sfx/papel.wav` (la orden de papel, la factura, la libreta): "Paper slide", Kingofgamers_cz, Freesound, CC0 1.0 (https://freesound.org/people/Kingofgamers_cz/sounds/352914/).
- Freesound, CC0 1.0: `sfx/calle-tramo.wav` ("Small quiet street ambience", Oper8, https://freesound.org/people/Oper8/sounds/241135/), `sfx/stinger.wav` ("Vibraphone Transition Music Cue", DanJFilms, https://freesound.org/people/DanJFilms/sounds/528980/), `sfx/cero.mp3` (los dings de "Pagado"; "[UI Sound] Approval - High Pitched Bell Synth", GabFitzgerald, https://freesound.org/people/GabFitzgerald/sounds/625174/).
- Kenney (kenney.nl), CC0 1.0: `sfx/k-tick-1.wav` (cada tirón del pulgar en la app, cada renglón del panel), `sfx/k-cloth_1.wav` (el tirón de la manga), `sfx/paso-0..4.wav` (los pasos de Hugo).
- `sfx/vibra.wav` (el celular de Walter que vibra): "Cell phone vibrate, on table hard surface.wav", SpliceSound, Freesound (https://freesound.org/people/SpliceSound/sounds/369839/; licencia en reels/abren-hoy/fuentes.md).
- Biblioteca de HyperFrames del repo (`molde/assets/sfx`): `whoosh.mp3`, `whoosh-short.mp3`, `pop.mp3`, `notification.mp3`, `click-soft.mp3`, `glitch-1.mp3`.
- Voces: Gemini TTS (Charon, Umbriel, Puck, Gacrux, Schedar, Sadachbia), `herramientas/voz.mjs`; el narrador del cartel ("Un link de pago más tarde.", Rasalgethi) es una toma nueva de la r1 (partes/12-narrador.txt), con el mismo tono que el de contable-honorarios.

- (r1) `sfx/motor.mp3` (la camioneta de Daniel en marcha, debajo de "Te transfiero mañana."), `sfx/k-cloth_1/2.wav` (Maxi borra la pizarra con la manga): ya estaban en el repo (créditos en reels/taller-filtro/fuentes.md).
- (r1) El rótulo dice "De esto, $ 38.600 son repuestos que le debés al proveedor" (antes "que pagaste vos"): los repuestos se los fió Hugo, por eso el lunes viene a cobrar $ 64.000 (los $ 38.600 de estos cuatro autos más otros repuestos del mes; no se dice en el reel).
