# taller-filtro · fuentes

Sin datos de afuera. Todo es del caso inventado, y las cuentas cierran entre sí:
- **Fechas:** el caso pasa el martes 15/12/2026 (es martes de verdad). El turno de Walter se agendó el lunes 14/12 a las
  18:10 (parte 2). El pedido al proveedor llega el jueves 17/12/2026.
- **El tiempo del elevador:** Óscar promete 20 minutos; Maxi sale en la moto a las 8:20 y vuelve a las 9:50: **1 h 30 de
  elevador parado** (8:20 → 9:50). Walter se va a las 9:55 (llegó a las 8:00: casi dos horas por un trabajo de veinte
  minutos). En la parte 2 se va a las 8:20.
- **El turno siguiente:** el de las 9:30 entra recién a las 10:00, cuando baja el auto de Walter (9:55): media hora
  tarde, y con él se corren los turnos de después ("Turno de las 9:30 → 10:00 · y se corre todo el día").
- **La plata del filtro:** de apuro en la casa de repuestos, **$ 690**; al proveedor, **$ 420** (diferencia $ 270 en un
  filtro). Pedido de la parte 2: 10 filtros × $ 420 = **$ 4.200**.
- **Stock:** 46 repuestos distintos en el estante (46 cajas). Filtro de aceite en la parte 2: 4 → 3 al usarlo, mínimo 3
  (por eso salta el aviso). "Comprado de apuro este mes: $ 0", "bajo el mínimo: 0", "pedidos en camino: 2" (los filtros
  y la correa del turno de las 9:30 del miércoles).
- Matrículas SBC 4127 (Walter, la de la serie), SCD 7315 (el sedán del turno de las 9:30 de hoy), SAF 2290, SDA 6182 (la correa del turno de las 9:30 de mañana) y SBA 5518, orden
  1.530 y los turnos del miércoles: inventados. Formato de matrícula uruguayo genérico, sin escudo.
- "Son veinte minutos" es la promesa del caso, no una afirmación de cuánto dura un cambio de aceite en general.

**Ninguna afirmación general.** No se dice cuánto pierde un taller por esto, ni cuántos talleres lo sufren, ni cuánto
dura un cambio de aceite. No se usó WebSearch: no hay nada del mundo real que verificar.

**Sin marcas.** Ni de autos (hatchback blanco y sedán genéricos, sin logo ni parrilla reconocible; "el de siempre" nunca
lleva modelo), ni de repuestos (cajas crema lisas con etiqueta de texto; filtro navy liso sin logo), ni de la moto, ni de
la casa de repuestos (no se nombra ni se muestra por dentro), ni de chat. "Mecánica Óscar" es inventado.

**No se promete nada fuera del producto:** el sistema arma el pedido y lo manda con un botón (por WhatsApp o mail al
proveedor, como lo use el taller); no compra solo ni negocia precios. El aviso de "falta" es al agendar el turno, con el
repuesto que el taller cargó para ese trabajo.

## Voces (Gemini TTS)
Óscar Charon · Walter Umbriel · Maxi Puck · narrador del cartel Rasalgethi (audio reusado de
`reels/ya-lo-cargo/assets/voice/narrador.wav`). Textos en `partes/NN-<personaje>.txt` (los arma el constructor; lista en
`plan.md`).

## Música y efectos (usados)
Todos son grabaciones reales con licencia libre, copiadas de otros reels del repo (allí están las mismas licencias); nada
sintetizado con ffmpeg. No hizo falta bajar nada nuevo.
- `bgm/pizzicato.wav` y `bgm/pizzicato-lleno.wav`: "Pizzicato Intrigue", younoise, Freesound, CC0 1.0 (https://freesound.org/people/younoise/sounds/569642/).
- BigSoundBank (bigsoundbank.com), CC0 1.0:
  - `sfx/gota.wav` (el aceite que gotea en el balde): "Drops of water #1" (#1384), https://bigsoundbank.com/drops-of-water-1-s1384.html (de reels/corralon-presupuesto y taller-presupuestos).
  - `sfx/bocina.wav` (la bocina del sedán del turno de las 9:30, dos toques, un poco más grave): "Car horn #4" (#0260), https://bigsoundbank.com/car-horn-4-s0260.html (de reels/corralon-presupuesto).
  - `sfx/bsb-moto-arranca.wav` (la moto de Maxi que arranca; 0,6-1,55 s): "Starting a Motorcycle" (#0884), https://bigsoundbank.com/starting-a-motorcycle-s0884.html (de reels/pizzeria-pedidos).
  - `sfx/bsb-moto-acel.wav` (la moto que sale por el portón): "75 cm3 Motorcycle Acceleration" (#0603), https://bigsoundbank.com/75-cm3-motorcycle-acceleration-s0603.html (de reels/pizzeria-pedidos).
  - `sfx/bsb-caja.wav` (la caja de cartón: la sacude vacía, la tapa, la que se aplasta): "Gift Package, Opening #1" (#3533), https://bigsoundbank.com/gift-package-opening-1-s3533.html (de reels/dist-vencido).
  - `sfx/llaves.wav` ("Keys in a hand", #0445, https://bigsoundbank.com/keys-in-a-hand-s0445.html).
- Kenney (kenney.nl, "Impact Sounds" / "Interface Sounds"), CC0 1.0: `sfx/k-bolsa-m.wav` ("impactSoft_medium_001": los tres golpes de nudillos en el cartón hueco, un poco acelerados), `sfx/k-bolsa-0.wav` ("impactSoft_heavy_000": la caja llena que pesa), `sfx/k-book_place_1.wav` / `k-book_place_2.wav` (la caja que vuelve al estante, la que cae al tacho), `sfx/k-cloth_1.wav` / `k-cloth_2.wav` (la caja que sube, la bolsita), `sfx/k-tick-1.wav` (el reloj que corre, los tics de la interfaz), `sfx/k-metal-click.wav`, `sfx/paso-0..4.wav` ("footstep_concrete_000..004": los pasos de Maxi al volver).
- Freesound, CC0 1.0: `sfx/calle-tramo.wav` ("Small quiet street ambience", Oper8, https://freesound.org/people/Oper8/sounds/241135/), `sfx/stinger.wav` ("Vibraphone Transition Music Cue", DanJFilms, https://freesound.org/people/DanJFilms/sounds/528980/), `sfx/cero.mp3` (los dings; "[UI Sound] Approval - High Pitched Bell Synth", GabFitzgerald, https://freesound.org/people/GabFitzgerald/sounds/625174/).
- Biblioteca de HyperFrames del repo (`molde/assets/sfx`): `whoosh.mp3`, `whoosh-short.mp3`, `pop.mp3`, `notification.mp3`, `click-soft.mp3`, `glitch-1.mp3`.
- Voces: Gemini TTS (Charon, Umbriel, Puck), `herramientas/voz.mjs`; el narrador del cartel ("Un sistema más tarde.",
  Rasalgethi) es el audio de `reels/ya-lo-cargo/assets/voice/narrador.wav`.
