# estetica-lo-de-siempre · fuentes

Reel de la línea "ANTES QUE TODO" (rubro + dolor + solución), comedia de situación con personajes inventados de la serie
"Lorena Estética" (Lorena, Carolina, Vale, Graciela). **No afirma estadísticas, años ni empresas reales.** Que una clienta
pida "lo de siempre" y que el dato lo tenga solo la cosmetóloga que la atendió no se presenta como dato ni porcentaje: es
lo que le pasa a Lorena ese jueves.

## Lo único técnico que aparece en pantalla (verificado, para que sea verosímil)
La ficha de Carolina dice "Peeling 20 % · 4 min" (sin el nombre del ácido, ajuste del coordinador) y la alerta "el de 30 % no · se pone colorada". No se afirma
nada en la voz más que "el de veinte, cuatro minutos" como dato de ESA ficha. Se verificó que sea plausible:
- **Los peelings de ácido glicólico se usan en distintas concentraciones (del 20 % al 70 %) y la profundidad depende de
  la concentración y del tiempo de aplicación**, y se neutralizan a los pocos minutos (p. ej. "después de 5 minutos si no
  hay eritema"); por eso la ficha guarda % y minutos.
  - Revisión en PMC (NIH): https://pmc.ncbi.nlm.nih.gov/articles/PMC6122508
  - Tabla de clasificación de peelings, PMC (NIH): https://pmc.ncbi.nlm.nih.gov/articles/PMC4445894/table/T1
- **El enrojecimiento (eritema) es el efecto esperable más común de un peeling superficial y es pasajero** (en un estudio
  con glicólico al 30, 50 y 70 % se fue en menos de 4 días). Por eso la reacción del reel es "colorada dos días", suave y
  de caricatura; nada de quemaduras ni alergias.
  - Estudio en PubMed: https://pubmed.ncbi.nlm.nih.gov/15008867/
  - Revisión en PMC (NIH): https://pmc.ncbi.nlm.nih.gov/articles/PMC6122508
- El reel NO da indicaciones ni dice qué concentración es mejor: cada piel es distinta, y eso es justamente lo que la
  ficha guarda ("el de 30 % no" es la nota de Vale sobre Carolina, no una regla).

## Números del caso (no son estadísticas ni promesas de resultado)
- **Fechas:** jueves 17/12/2026 18:00 (la sesión), sábado 19/12 11:00 (la foto y el chat de Vale); sesiones anteriores
  de Carolina 17/09, 15/10 y 12/11 (todas jueves, una por mes: "venía cada mes"); la reserva nueva jueves 14/01/2027
  18:00 (verificado con `date`). La nota de Vale en la ficha es "de agosto".
- **Peeling: $ 2.600** en el centro de Lorena (precio del caso; la limpieza facial de la serie es $ 1.800 y la gift card
  limpieza + masaje $ 2.800). "Sesión devuelta: $ 2.600" = lo que Lorena le devolvió a Carolina.
- **"Carolina venía cada mes · enero: sin reservar"** (parte 1) contra **"Reservado ✓ · jueves 14/01"** (parte 2).
- **Panel del día:** "Jueves · 8 turnos" (ficción del caso).

## Lo que se dice del producto (que sea realista)
Un sistema a medida para el centro: la ficha de cada clienta con cada sesión (tratamiento, producto y concentración,
minutos, foto antes/después, observaciones y quién atendió), que abre cualquier cosmetóloga en la tablet; las
sensibilidades que anota el equipo salen como aviso arriba de la ficha; el panel del día muestra cada turno con su ficha.
Es lo que CLAUDE.md lista en "Sistemas a medida". No es agente de IA y no se dice así. No se promete ningún resultado en
números fuera del caso. Las fotos de clientas quedan dentro del sistema del centro (no se dice nada de privacidad en el
reel, pero el producto no las publica).

## Sin marcas
"Lorena Estética" es inventado. Goteros y frascos sin marca (cinta de papel escrita a mano con el %); chat genérico
(crema/navy, sin el verde ni el logo de ninguna app de mensajería); celulares y tablets sin logo; reposera y sombrilla
genéricas.

## Voces
Gemini TTS con `herramientas/voz.mjs`: Lorena = Kore, Carolina = Leda, Graciela = Gacrux (las de la serie), Vale sin voz.
Narrador del cartel = Rasalgethi, audio REUSADO de `reels/ya-lo-cargo/assets/voice/narrador.wav` ("Un sistema más
tarde.", 2,26 s; el mismo que usó `reels/estetica-sesiones/assets/voice/narrador.wav`).

## Música y efectos (grabaciones reales; ninguno sintetizado con ffmpeg)
Copiados de `reels/estetica-gift-card/assets` (ver su fuentes.md) salvo los marcados:
- `bgm/pizzicato.wav` (la cama): "Pizzicato Intrigue.wav", younoise, Freesound, CC0 1.0,
  https://freesound.org/people/younoise/sounds/569642/.
- `vibra.wav` (el celular de Lorena): "Cell phone vibrate, on table hard surface.wav", SpliceSound, Freesound, CC0 1.0,
  https://freesound.org/people/SpliceSound/sounds/369839/.
- `stinger.wav` (el corte al cartel): "Vibraphone Transition Music Cue", DanJFilms, Freesound, CC0 1.0,
  https://freesound.org/people/DanJFilms/sounds/528980/.
- `cero.mp3` (Guardado ✓, Reservado ✓): "[UI Sound] Approval - High Pitched Bell Synth", GabFitzgerald, Freesound, CC0 1.0,
  https://freesound.org/people/GabFitzgerald/sounds/625174/.
- `k-tick-1/2/4.wav`, `k-cloth_1.wav`: Kenney (kenney.nl), CC0 1.0.
- `campanita.wav` (la puerta de la recepción): de la serie (ver reels/estetica-gift-card/fuentes.md).
- `pop.mp3`, `whoosh.mp3`, `whoosh-short.mp3`, `click-soft.mp3`, `key-press.mp3`, `notification.mp3`: biblioteca de
  sonidos de HyperFrames (vienen con el molde del repo); licencia no documentada en el repo.
- (nuevo en el reel) `bsb-olas.wav` (la playa de Vale, P2 y Q2): "Beach - small waves" (#0265), BigSoundBank (Joseph
  Sardin), CC0 1.0, https://bigsoundbank.com/beach-small-waves-s0265.html (de reels/dist-pediste).
- (nuevo) `gaviota.wav` (la playa): "Gulls on the Harbor" (#2573), BigSoundBank, CC0 1.0 (de reels/contable-papeles).
- (nuevo) `bsb-ronquido.wav` (Vale dormida, Q2): "Man snoring" (#0170), BigSoundBank, CC0 1.0,
  https://bigsoundbank.com/man-snoring-s0170.html (de reels/dist-comisiones).
- (nuevo) `copas.wav` (el vidrio del gotero, P3 y Q1c): "Cheers small wineglass 1" (#1325), BigSoundBank, CC0 1.0 (de
  reels/contable-certificado).
