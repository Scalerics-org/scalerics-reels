# parrilla-fin-de-ano · fuentes

Reel de la línea "ANTES QUE TODO" (rubro + dolor + solución), comedia de situación con personajes inventados (Raúl,
Fabián, Leandro, de la serie de la parrilla). **No afirma datos externos, estadísticas, años ni empresas reales**, así
que no hay nada que verificar con dos fuentes. Que los grupos de fin de año reserven "somos treinta, después te confirmo"
y vengan menos no se presenta como dato ni porcentaje: es lo que le pasa a Raúl ese sábado de diciembre.

## Números del caso (no son estadísticas ni promesas de resultado)
- **$ 1.500 por persona**: el ticket (menú) de la parrilla de Raúl, el mismo de `reels/resto-reservas` y
  `reels/parrilla-comanda` (ver `reels/resto-reservas/fuentes.md`, calibrado con guías de precios de Montevideo; el reel
  no cita ningún precio como dato de mercado).
- **30 anotados, vienen 18** → **12 lugares vacíos: 12 × $ 1.500 = $ 18.000**.
- **Le dijo que no a 2 grupos: 8 + 6 = 14 personas** (no se ponen en plata para no contar dos veces los mismos lugares).
- **Asado para 30: 15 kg** (500 g por persona). Calibrado con la regla casera que repiten guías de prensa de la región:
  "alrededor de medio kilo de carne por adulto" ([Diario Uno, ¿cuánta carne se calcula por persona para un asado?](https://www.diariouno.com.ar/sociedad/cuanta-carne-se-calcula-persona-un-asado-n1609377),
  [La Gaceta, cuánta carne y achuras hay que calcular por persona](https://www.lagaceta.com.ar/nota/1140751/sociedad/asado-amigos-cuanta-carne-achuras-hay-calcular-persona-para-no-falte-comida.html)).
  Se usó solo para que la cuenta de Raúl sea creíble; el reel NO dice "500 g por persona" como dato.
- **Sobraron 7,5 kg**: de los 18 que vinieron, 3 eran vegetarianos; 15 × 0,5 kg = 7,5 kg comidos; 15 − 7,5 = 7,5 kg.
- **Seña: $ 9.000** = el 20 % de 30 × $ 1.500 = $ 45.000 (la regla de seña de Raúl en la ficción; no se presenta como
  práctica del mercado).
- Parte 2: **18 confirmados, 12 no van, 3 vegetarianos**; **cocina: 15 asado + 3 parrillada de verduras**; **asado a
  pedir: 7,5 kg**; los **12 lugares libres** se venden a un **grupo de 8** y uno **de 4**, con seña → **"Sábado 19: 30
  lugares vendidos"** (18 + 8 + 4). Panel "Grupos de diciembre" con otros grupos inventados (cumple 40 · 22, estudio · 14).
- Fechas: diciembre de 2026 (lunes 7, jueves 17, viernes 18, sábado 19 son esos días de la semana). Horarios: lunes
  11:00 (reserva), jueves 17 (mensajes), sábado 19 21:30 (llegan), sábado 0:40 (se van, ya domingo de madrugada: el chip
  dice "Sábado, 0:40." como lo diría el dueño, que todavía no cerró la noche); viernes 18 12:00 (aviso automático).

## Lo que se dice del producto
Que la reserva de grupo se hace con un link y seña online; que cada invitado confirma desde un link si va y qué plato
come; que el día antes sale solo el aviso con el número final y la cocina ve cuántos y qué platos; que los lugares que
no confirman quedan libres para vender; que el dueño ve sus grupos de diciembre en un panel. Son automatizaciones de las
que arma Scalerics ("Automatizaciones" y "Sistemas a medida" en CLAUDE.md: recordar turnos y pagos, reservas, avisos).
No se promete ningún resultado en números fuera del caso. No es agente de IA y no se lo llama así.

## Sin marcas
"Parrilla Raúl" es inventado. La empresa de Leandro no tiene nombre ni logo (credencial lisa). Celulares y tablet sin
logo, chats genéricos, "Pagar seña" sin nombrar medios de pago ni apps, sifones y botellas sin etiqueta.

## Sonido (constructor, 05-12)
Ningún efecto nuevo: todos son de `assets/sfx` y `assets/bgm` del repo (copiados de reels/parrilla-comanda), reales y CC0,
con su crédito original en los fuentes.md de los reels de donde vienen. Nada sintetizado con ffmpeg.
- `tiza.wav` (Raúl escribe "30", Fabián escribe "18 · 3 VEG."): "Chalk on blackboard" (#0541), Joseph Sardin · BigSoundBank
  (https://bigsoundbank.com/chalk-on-blackboard-s0541.html) · CC0 1.0.
- `ventilador.wav` (el local vacío de día): "Electric fan 2" (#0079), Joseph Sardin · BigSoundBank
  (https://bigsoundbank.com/electric-fan-2-s0079.html) · CC0 1.0.
- `silla.wav` ("Chair" #0666), `cubiertos.wav`, `birome.wav`: Joseph Sardin · BigSoundBank · CC0 1.0 (ver reels/resto-reservas/fuentes.md).
- `chisporroteo.wav`, `fuego.wav`, `salon.wav`, `campanita.wav`: BigSoundBank · CC0 1.0 (ver reels/parrilla-no-vuelve/fuentes.md).
- `madera-golpe.wav` (el cajón que cae), `paso-0..4.wav`: Kenney · kenney.nl (Impact Sounds) · CC0 1.0. `k-cloth_*.wav`, `k-tick-*.wav`,
  `k-metal-click.wav`: Kenney · kenney.nl · CC0 1.0.
- `pop.mp3`, `whoosh*.mp3`, `click-soft.mp3`, `key-press.mp3`, `notification.mp3`, `vibra.wav`, `cero.mp3`, `ding.mp3`,
  `stinger.wav` y la música `bgm/pizzicato.wav`: biblioteca base del repo (créditos en reels/contable-consultas/fuentes.md y
  reels/parrilla-comanda/fuentes.md).
