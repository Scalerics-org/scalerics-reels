# tienda-cambio · fuentes

Comedia de situación con personajes inventados (Paola y Mica de "Casa Pao · Importados", Graciela y Walter del elenco;
los de `tienda-tenes-stock`, `tienda-paysandu` y `tienda-carrito`). **No afirma estadísticas, porcentajes, tasas de
devolución ni empresas reales.** A propósito no se dice nada general sobre cambios o devoluciones (ni "tantos regalos se
cambian", ni plazos legales, ni derechos del consumidor): todo número en pantalla es del caso. **Sin datos de afuera: no
se usó WebSearch porque el guion no afirma ningún hecho externo.**

## Números del caso (inventados, no se presentan como datos de mercado)
- 18 personas en la fila de cambios el sábado 26 a las 10:00.
- 25 minutos por cambio (el reloj de 10:00 a 10:25: buscar la compra en el chat y en la planilla). 18 × 25 = 450 minutos
  = **7 h 30**. En pantalla solo "18 en la fila · 25 minutos cada cambio"; el total no se dice (queda para la
  descripción interna del plan).
- Planilla "DICIEMBRE · 214 ventas" (lo que hay que revisar a mano para encontrar una compra).
- Pila DESPUÉS a las 11:40: "Volvieron 4 · en el stock: ninguna" (100 minutos a 25 por cambio = 4 cambios hechos; quedan
  14 en la fila cuando llega Walter, que no estaba entre los 18).
- Código del ticket: PAO-3907 (inventado).
- Freidora de aire: verde 4 → 5, azul 3 → 2 (el cambio de Graciela). Ningún precio en pantalla en la parte 2 (el ticket
  de regalo no lo muestra). En el catálogo de reels anteriores la freidora sale $ 3.290: acá no se muestra.
- Parte 2: los mismos 18 cambios, elegidos desde la casa: a las 10:32 el panel dice "18 confirmados · Retirados: 1 · Sin
  anotar: 0"; "Cambio hecho: 2 minutos" (10:30 a 10:32). 18 × 2 = 36 minutos: a las 11:10 del cierre, "18 de 18 ✓" (en la
  parte 1, a las 11:40 iban 4).
- Etiqueta de la caja de Walter: "R$ 189,90" (utilería; no es el precio de ningún producto real).

## Fechas (calendario 2026, verificado con python `datetime`)
- 26 de diciembre de 2026 es sábado. En pantalla: "26 de diciembre, 10:00.", "11:40." y "10:30." (r1: el chip "11:10." del cierre se sacó; a las 11:10 corresponde el rótulo "Cambios de hoy: 18 de 18 ✓"). No se dice el día de la
  semana.

## Lo único "de afuera": el Chuy
"El Chuy" se nombra como lugar (ciudad de frontera con Brasil, donde los uruguayos van de compras), de conocimiento
general, sin afirmar nada sobre precios, comercios ni marcas de allá. La etiqueta en reales es el objeto que muestra que
la caja no es de Casa Pao. No se nombra ni se dibuja ningún comercio del Chuy.

## Lo que hace el producto (lo que vendemos, sin datos de afuera)
Tienda online en la que cada compra sale con un ticket de cambio (tarjeta para poner en el regalo y copia digital para el
que compró) con código y QR, sin precio. El que recibió el regalo entra con el código, ve qué producto es, elige el
cambio (otro talle o color, otro producto o saldo a favor) y lo retira en el local o lo recibe. Al confirmar, el producto
elegido queda reservado; cuando el local recibe lo que vuelve, el stock de los dos productos se actualiza solo. Panel
"Cambios" con qué volvió y qué salió. Es tienda online (CLAUDE.md, "Lo que se vende"); no es agente de IA.

## Sin marcas
Ninguna app de mensajería, plataforma de tiendas, empresa de envíos ni procesadora de pagos nombrada ni dibujada: chat
genérico (burbujas crema/navy), lector de QR genérico, "Cambio confirmado ✓". La tienda es "Casa Pao" (inventada).
Freidoras, cajas, bolsas y moños genéricos. La caja de Walter no tiene marca ni logo, solo la etiqueta de precio.

## Sonido
Cartel: toma reusada `reels/tienda-paysandu/assets/voice/narrador.wav` ("Una tienda online más tarde.", Gemini Rasalgethi;
texto verificado por STT). Voces: Gemini TTS (Aoede, Zephyr, Gacrux, Umbriel). Ningún sonido sintetizado.

Sonidos que usa `gen.mjs` (todos en `assets/`), con autor, sitio y licencia:
- `bgm/pizzicato.wav` y `bgm/pizzicato-lleno.wav` (derivado del mismo archivo): "Pizzicato Intrigue", younoise, Freesound, CC0.
- `sfx/bsb-murmullo.wav` (r1: el murmullo de la fila, solo en la parte 1): "Small Restaurant Conversations" (#3542),
  Joseph Sardin, BigSoundBank (https://bigsoundbank.com/small-restaurant-conversations-s3542.html), CC0 1.0. Copiado de
  `reels/gym-prueba/assets/sfx`.
- `sfx/calle.wav`: Oper8, Freesound, CC0.
- `sfx/zumbido.wav`: "Room Tone Ambience Medium Control Low Hum", gchase, Freesound
  (https://freesound.org/people/gchase/sounds/144046/), CC0 1.0.
- `sfx/campanita.wav`: "Shop door bell.wav", 775noise, Freesound (https://freesound.org/people/775noise/sounds/494565/), CC0.
- `sfx/papel.wav`: "Paper slide", Kingofgamers_cz, Freesound (https://freesound.org/people/Kingofgamers_cz/sounds/352914/),
  CC0 1.0.
- `sfx/cero.mp3`: "[UI Sound] Approval - High Pitched Bell Synth", GabFitzgerald, Freesound
  (https://freesound.org/people/GabFitzgerald/sounds/625174/), CC0 1.0.
- `sfx/stinger.wav`: "Vibraphone Transition Music Cue", DanJFilms, Freesound, CC0 1.0 (primeros 2,2 s).
- `sfx/tic-real.mp3`: recorte de "Clock ticking", olver, Freesound, CC0 1.0.
- Kenney (kenney.nl), CC0 1.0: `sfx/paso-0..4.wav` ("footstep_concrete_000..004", Impact Sounds), `sfx/madera-golpe.wav`
  (Impact Sounds), `sfx/k-bolsa-0.wav` ("impactSoft_heavy_000", Impact Sounds), `sfx/k-tick-1/2/4.wav` ("tick_001/002/004",
  Interface Sounds, https://kenney.nl/assets/interface-sounds), `sfx/k-book_place_1/2.wav` y `sfx/puerta-abre.wav`
  ("door_open_1") (RPG Audio), `sfx/k-page-turn.wav` ("Page turn"), `sfx/k-pep.wav` ("pepSound1", Digital Audio; r1: es el
  bip del lector, en lugar de `k-dos-tonos.wav`, que no tenía el origen anotado).
- `sfx/pop.mp3`, `sfx/whoosh.mp3`, `sfx/whoosh-short.mp3`, `sfx/click-soft.mp3`, `sfx/ding.mp3`, `sfx/glitch-1.mp3`: la
  biblioteca de sonidos de HyperFrames que trae el molde del repo (los mismos de todos los reels; así los anotan
  `reels/anotamelo/fuentes.md` y `reels/tienda-tenes-stock/fuentes.md`). No tienen autor individual anotado en el repo.
- r1: se dejaron de usar `rasgado.wav`, `k-dos-tonos.wav` y `key-press.mp3` (los dos primeros sin origen anotado en este
  árbol de `fuentes.md`; el tercero se fue con el chat).
