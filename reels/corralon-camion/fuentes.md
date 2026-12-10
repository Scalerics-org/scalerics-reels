# corralon-camion · fuentes

**El reel no afirma ningún dato de afuera.** Es un caso inventado (Materiales Gustavo, Mónica, Pepe, Tito, Cacho) y
todos los números son del caso: los 3 m³ de arena ($ 7.200) que terminan en la obra de al lado, el segundo viaje (2
horas de camión, sin cobrar), Pepe esperando desde las 8, la hora "Llega 10:40", las 9 entregas del martes (9 a la
primera, 0 segundos viajes). No se presenta ninguna estadística ni se dice "a todos los corralones les pasa".

## Precio del pizarrón (del corralón inventado, no precio de mercado)
Arena gruesa $ 2.400 el m³: el mismo pizarrón de Materiales Gustavo de `reels/corralon-portland` y `reels/corralon-cuenta`
(allá ya se anotó que no se encontró una lista pública de precios de barracas uruguayas para usar como referencia). No
se dice en voz: solo aparece en el rótulo y en la tablet. Cuenta: 3 × 2.400 = 7.200.
- No hay precio de flete en el pizarrón de la serie: por eso el segundo viaje se cuenta en horas ("2 horas de camión"),
  no en pesos, y la espera de Pepe en horas ("desde las 8"), sin jornal inventado.

## La situación
- "Después del eucalipto" es una dirección de ficción para el chiste (calles de balasto y eucaliptos de la Costa o de
  Canelones); no se nombra ningún lugar real ni se afirma nada sobre cómo dan las direcciones los clientes.
- Lo que se vende (ubicación por pin, hoja de ruta, aviso automático al cliente con la hora, foto y firma de la entrega,
  panel del día) es lo que Scalerics hace a medida; no es una afirmación sobre el mercado ni sobre otras empresas.

## Sin marcas
Materiales Gustavo inventado; camión volcador sin marca; celulares y tablet sin logo; mapa dibujado genérico (sin el
estilo ni el logo de ninguna app de mapas); chat genérico (sin el verde ni el logo de WhatsApp; "WhatsApp" solo en el
texto de descripcion.txt).

## Voces
Gemini TTS (herramientas/voz.mjs): Gustavo Alnilam, Mónica Laomedeia, Pepe Algieba, Tito Enceladus, Cacho Schedar
(nuevo; fallback Umbriel), narrador Rasalgethi. Ver partes/lineas.tsv.

## Música y efectos (todos reales, ninguno sintetizado; cada archivo que usa gen.mjs)
- Música: `bgm/pizzicato.wav` y `bgm/pizzicato-lleno.wav`: "Pizzicato Intrigue", younoise, Freesound, CC0 1.0,
  https://freesound.org/people/younoise/sounds/569642/
- BigSoundBank (Joseph Sardin), CC0 1.0:
  - `sfx/bsb-descarga.wav` (la batea que descarga): 8 s desde 140 s de "Truck maneuvering and unloading" (#1449),
    https://bigsoundbank.com/truck-maneuvering-and-unloading-s1449.html (nuevo en este reel)
  - `sfx/bsb-pala.wav` (la pala de Tito): 2,6 s desde 63,4 s de "Dig with a shovel" (#1305),
    https://bigsoundbank.com/dig-with-a-shovel-s1305.html (nuevo)
  - `sfx/bsb-hormigonera.wav` (la hormigonera de Tito): 10 s desde 4 s de "Electric cement mixer #1" (#0946),
    https://bigsoundbank.com/electric-cement-mixer-1-s0946.html (nuevo)
  - `sfx/bsb-viento.wav` (el viento en los eucaliptos): "Wind" (#0595), https://bigsoundbank.com/wind-s0595.html (de reels/dist-vacaciones)
  - `sfx/bsb-camion.wav` (el camión que llega y se va): "Truck engine #1" (#1442), https://bigsoundbank.com/truck-engine-1-s1442.html
  - `sfx/bsb-foto.wav` (el obturador de la foto de la entrega): "Trigger of camera #1" (#2394), https://bigsoundbank.com/trigger-of-camera-1-s2394.html
  - `sfx/birome.wav` (la firma con el dedo, con pasaaltos): "Pencil signature 1" (#3236), https://bigsoundbank.com/pencil-signature-1-s3236.html
- Freesound, CC0 1.0:
  - `sfx/calle-tramo.wav` (la calle de fondo en el galpón): "Small quiet street ambience", Oper8, https://freesound.org/people/Oper8/sounds/241135/
  - `sfx/stinger.wav` (la entrada del cartel): "Vibraphone Transition Music Cue", DanJFilms, https://freesound.org/people/DanJFilms/sounds/528980/
  - `sfx/cero.mp3` (los dings): "[UI Sound] Approved", GabFitzgerald, https://freesound.org/people/GabFitzgerald/sounds/625174/
  - `sfx/vibra.wav` (los celulares que vibran): "Cell phone vibrate, on table hard surface", SpliceSound, https://freesound.org/people/SpliceSound/sounds/369839/
  - `sfx/pajaro.wav` (los pájaros de la mañana): "Bird Chirp", swiftoid, https://freesound.org/people/swiftoid/sounds/182507/
  - `sfx/papel.wav` (la hoja de reparto): "Paper slide", Kingofgamers_cz, https://freesound.org/people/Kingofgamers_cz/sounds/352914/
  - `sfx/zumbido.wav` (el tono del galpón, con pasabajos): "Room Tone Ambience Medium Control Low Hum", gchase, https://freesound.org/people/gchase/sounds/144046/
- Kenney (kenney.nl, "Impact Sounds" / "Interface Sounds" / "Sci-fi Sounds"), CC0 1.0: `sfx/k-tierra-2.wav`, `sfx/k-tierra-4.wav`
  ("footstep_grass"), `sfx/paso-0..4.wav` ("footstep_concrete"), `sfx/madera-golpe.wav`, `sfx/k-metal-medio-1.wav` (la pala que
  cae), `sfx/k-tick-1.wav` (los tics), `sfx/k-motor-bajo.wav` ("spaceEngineLow_000", con pasabajos: el motor en ralentí).
- Biblioteca de HyperFrames del repo (`molde/assets/sfx`): `whoosh.mp3`, `whoosh-short.mp3`, `pop.mp3`, `notification.mp3`, `click-soft.mp3`.
