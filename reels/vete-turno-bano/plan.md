# vete-turno-bano · plan · VETERINARIAS, dolor + solución (3D real), ~44,6 s

**De qué trata.** Sábado 10:40, día de baños en "Veterinaria Inés". Bruno (recepción y baños: en una veterinaria chica es
el mismo) tiene a Toto enjabonado en la bañera, con una cresta de espuma y los dos brazos metidos hasta el codo. En el
estante vibra el celular de la veterinaria: "Graciela · ¿Cuánto sale el baño? ¿Tenés turno hoy?". **"Toto. No te
muevas."** Bruno saca UNA mano, despacio, hacia la toalla; pausa; Toto se sacude y hay espuma hasta en el techo: **"Te
moviste."** Inés se asoma desde el consultorio con los guantes puestos: **"Bruno, ¿contestaste el celular?"** / **"¿Con
qué mano?"** Montaje: "Sin contestar: 1 → 4 → 7"; Bruno prueba con la nariz, sale "jjjjjnnnn" y Pablo contesta "¿Eso es
un sí?". 12:20, Toto seco y con moño: Bruno por fin escribe "El baño sale $ 950. Tengo turno hoy." y llega el audio de
Graciela: **"Gracias, Bruno. Ya la bañé yo."** (rótulo: 7 sin contestar · 5 baños que no vinieron · $ 4.750). Remate del
remate, otro audio: **"Una pregunta: ¿cómo saco el jabón del techo?"**; Bruno levanta la vista a SU techo, con copos de
espuma: **"No sale."** y le cae uno en la cabeza. Cartel **"Un agente de IA más tarde…"**. Parte 2: el mismo sábado
10:40, el mismo cuadro: **"Toto. No te muevas."** (mismo audio) y el celular se contesta solo: el agente le da a Graciela
el precio y los turnos de hoy, ella elige 12:30 y queda "Agendado ✓ · Mora · Baño · Hoy 12:30"; Bruno enjuaga con las dos
manos: **"No te moviste."** Inés, el mismo **"Bruno, ¿contestaste el celular?"** / **"Con ninguna."** (la tablet:
Contestó 7 ✓ · Baños agendados 5 ✓ · $ 4.750 · Para vos 1). El "Para vos" de Inés: "Luna no come desde ayer." y el agente
"Eso lo ve la Dra. Inés. Ya le avisé.": **"A Luna la llamo yo."** 12:30: Mora en la bañera, Graciela en la puerta:
**"Casi la baño yo."**; Mora se sacude, un copo al techo: **"El techo lo pongo yo."** Cierre: Inés a cámara con Toto de
moño: **"Comentá AGENTE y te mando cómo funciona para tu veterinaria."**

- **Producto: agente de IA** que atiende el WhatsApp de la veterinaria mientras el equipo tiene las manos ocupadas:
  contesta precio y horarios con los datos de la veterinaria, agenda el turno (acá, el baño) y le pasa a la veterinaria
  lo urgente o de criterio médico. **No diagnostica ni aconseja:** en pantalla dice literalmente "Eso lo ve la Dra. Inés.
  Ya le avisé: te escribe ella.". Se muestra funcionando (chat, "Agendado ✓", panel, "Para vos"), se nombra en el cartel,
  en la cabecera del chat ("agente de IA"), en la línea chica final y en `descripcion.txt`. Nunca "bot" ni "chatbot". El
  cartel no dice "Scalerics".
- **Estructura:** parte 1 19,8 s + cartel 2,1 s + parte 2 19,5 s + cierre 3,2 s = **~44,6 s**; solución + cierre 22,7 s
  (**51 %**; con el cartel, 56 %). **Si la parte 1 se alarga:** primero P3 baja a 2,8 s (queda solo la nariz y "¿Eso es un
  sí?"; el contador pasa a ser un chip sobre P4); después P4 pierde el plano de Bruno escribiendo (entra directo al
  inserto con su respuesta ya enviada). **Nunca tocar:** la pausa antes de la sacudida (≥ 0,6 s), la pausa antes de "No
  sale." (≥ 0,6 s con el techo en cuadro ≥ 1,0 s) ni "¿Con qué mano?". **Si la parte 2 se alarga:** Q2 pierde "¿Cómo se
  llama?" / "Mora" (el botón 12:30 va directo a "Agendado ✓ · Mora") y Q4 baja a 2,6 s. Si aun así la solución queda
  debajo del 50 %, se saca P3 entero menos el contador.
- **Ninguna escena fija de más de 3 s:** cada beat tiene un corte, un inserto o un cambio fuerte (columna Cámara).
- **Nadie queda mal parado.** Bruno no es lento ni vago: soltar a un perro enjabonado es peor (queda demostrado en el
  segundo 3). Inés pregunta de compañera y ella tampoco tiene manos (los guantes). Graciela no se enoja ni se va a la
  competencia: se arregló sola y pregunta con humor. Toto y Mora hacen de perros. El chiste es contra la situación: dos
  personas, cuatro manos, todas ocupadas, y un celular.
- **Sin datos de afuera** (ver `fuentes.md`): todos los números son del caso y cierran entre sí.
- **Proyecto 3D: copia de `reels/vete-historia`** (tres.js con Inés, Bruno, Toto de `assets/perro.js`, el consultorio
  con mesa de acero y azulejo verde, la puerta a la sala de espera, `crearCelular`, insertos, globos, rótulos, chips,
  tarjetas, time card, gen.mjs, partes/*.sh). La recepción con vidriera y la tablet en atril salen de
  `reels/vete-castracion/assets/tres.js`. Graciela = `ELENCO.clienta`. Mora = `PERROS.mora` (cachorra negra, ya existe).

## Voces
Ver `partes/voces.md`. Bruno Schedar · Inés Sulafat · Graciela Gacrux · cartel Rasalgethi (toma reusada de
`contable-consultas`). `01-bruno` y `03-ines` se reusan en Q1 y Q3. 13 tomas a generar.

## Personajes y poses
- **Bruno = `ELENCO.bruno`**, protagonista. Sobre la chaqueta navy, **delantal impermeable verde apagado `#365f28`** con
  pechera (que se lea "el que baña"), mangas arremangadas. P1: los dos antebrazos dentro de la espuma, sobre el lomo de
  Toto (las manos NO atraviesan al perro: apoyadas en lomo y cruz); saca la mano derecha en cámara lenta hacia la toalla,
  `concentrada`. Tras la sacudida: `resignado`, copos de espuma en la cara y el pelo (2-3 esferas pegadas, no en los
  ojos ni en la boca). P2: levanta los dos antebrazos enjabonados, palmas a cámara, `incredula` suave. P3: estira el
  cuello hacia el estante y toca la pantalla con la nariz (el celular en un soporte inclinado para que no haga falta
  agacharse dentro de la bañera); queda un copo en la nariz. P4: manos secas, toalla al hombro, `celular`. P5: levanta
  la vista despacio (`cabeza.asiente` negativo, ojos arriba), `resignado`; el copo le cae en la coronilla y no se inmuta.
  Parte 2: tranquilo, `sonrisa` chica; Q2 enjuaga con el duchador en una mano y la otra en Toto; Q3 levanta los brazos
  mojados (sin espuma) y señala la tablet con el mentón; Q5 las dos manos en Mora, ni parpadea cuando cae el copo.
- **Inés = `ELENCO.ines`** con ambo, estetoscopio y **guantes de nitrilo** (verde de marca apagado o navy; manos en
  alto, a la altura del pecho, como recién lavada). P2/Q3 asomada por la puerta del consultorio, medio cuerpo. En P2 se
  mira los guantes después de "¿Con qué mano?" (ella tampoco tiene). Q4: se saca un guante (queda colgando de la otra
  mano) y toca el celular; `concentrada` → decidida. Cierre: sin guantes, a cámara, `sonrisa`.
- **Toto = `crearPerro(PERROS.toto)`** en tres estados: (a) **enjabonado**: pelo oscurecido (mojado), collar de espuma,
  **cresta de espuma** en la cabeza (5-7 esferas blancas en fila, la más alta adelante), espuma en el lomo; (b) **la
  sacudida**: 0,7 s, rotación rápida del cuerpo en su eje (seno amortiguado, función del tiempo), orejas que flamean,
  20-30 copos que salen en abanico con semilla fija; después queda con otra cresta, torcida; (c) **seco y esponjado**:
  escala del cuerpo 1,08, color normal, **moño verde `#5ce611`** en el collar. Contento siempre (cola 0,8-1).
- **Graciela = `ELENCO.clienta`** (rulos lila, lentes): en la parte 1 solo por chat y audio (avatar en la burbuja). Q5:
  de pie en la puerta de la sala de baño, con la correa suelta en la mano (Mora ya está en la bañera), `sonrisa` → risa.
- **Mora = `crearPerro(PERROS.mora)`** (cachorra negra, collar rojo apagado): Q5 en la bañera con espuma blanca hasta
  las orejas (negro + blanco se lee mejor que cualquier otro perro); sacudida corta (0,5 s) que manda UN copo grande al
  techo. No aparece en la parte 1 (solo su nombre en el chat de la parte 2).

## Planos, objetos e insertos por beat
| beat | cámara | 3D | capa plana |
|---|---|---|---|
| **P1** 0-5,0 | Plano medio a 3/4 de la bañera, Toto y Bruno llenando el 70 % del ancho, el estante con el celular a la derecha, en cuadro desde el cuadro 0. Push-in lento hasta la mano que sale; en la sacudida, corte a plano más abierto (se ve la espuma volar a paredes y techo); corte a primer plano de Bruno para "Te moviste.". | Sala de baño (NUEVA), bañera de acero con Toto enjabonado, espuma, duchador colgado, toalla en la barra, estante con el celular en su soporte (pantalla prendida, vibra: desplazamiento de ±0,01 con seno). Copos de la sacudida. | "VETERINARIAS" ≥ 130 px (caja navy, recuadro verde) y chip "Sábado, 10:40." desde el cuadro 0. Burbuja de mensaje que sale del celular con guía (≥ 44 px): "Graciela · ¿Cuánto sale el baño? ¿Tenés turno hoy?" (visible ≥ 1,8 s, se va antes de la sacudida). Burbujas de Bruno. |
| **P2** 5,0-8,0 | Inés asomada por la puerta (plano medio, la puerta ocupa el alto); contraplano de Bruno con los brazos en alto y Toto con la cresta torcida; 0,5 s de vuelta a Inés mirándose los guantes. | Puerta entre sala de baño y consultorio (el consultorio de vete-historia atrás, con la mesa de acero). Guantes de Inés. Espuma que quedó en la pared. | Burbujas. Sin rótulos. |
| **P3** 8,0-11,6 | Tres golpes: (1) detalle del celular en el estante con espuma en el borde, 1,0 s; (2) Bruno estira el cuello y toca con la nariz, plano de perfil, 1,2 s; (3) inserto del chat ≥ 60 %, 1,4 s. | Celular en el soporte. Copo en la nariz de Bruno. | Chip "11:10.". Rótulo rojo apagado con contador "Sin contestar: 1 → 4 → 7" (tick por número). **Chat genérico "Pablo"**: "¿Tenés turno hoy para un baño?" 11:08 · (enviado, lado de la veterinaria) "jjjjjnnnn" 11:10 · "¿Eso es un sí?" 11:10. Sin voz. |
| **P4** 11,6-16,4 | Plano medio: Toto seco y esponjado con moño en la mesa de secado, Bruno con la toalla al hombro y el celular (1,2 s); inserto del chat de Graciela ≥ 60 % (1,6 s); primer plano de Bruno escuchando el audio; el rótulo de la plata sobre el plano medio. | Toto estado (c), secador apoyado, moño. La pared todavía con dos manchas de espuma. | Chip "12:20.". **Chat "Graciela"**: su mensaje de 10:40 arriba · respuesta "Hola, Graciela. El baño sale $ 950. Tengo turno hoy." 12:21 · burbuja de audio de Graciela (avatar + onda) con el texto "Gracias, Bruno. Ya la bañé yo.". Rótulo rojo apagado (≥ 1,4 s), dos renglones: "Sábado de mañana: 7 sin contestar" / "5 baños que no vinieron · 5 × $ 950 · $ 4.750". |
| **P5** 16,4-19,8 | Primer plano de Bruno con el celular (el audio); pausa; Bruno levanta la vista; **contrapicado al techo** (≥ 1,0 s, la lámpara y los copos llenando el cuadro); vuelta a Bruno para "No sale."; el copo cae (se sigue con un tilt corto) y aterriza en su cabeza; Toto de moño entra al cuadro moviendo la cola. | Techo de la sala con 6-8 copos de espuma pegados alrededor de la lámpara (están desde la sacudida de P1: continuidad). Un copo que se despega. | Burbuja de audio de Graciela: "Una pregunta: ¿cómo saco el jabón del techo?". Burbuja "No sale.". Stinger al caer el copo. |
| **Cartel** 19,8-21,9 | - | - | Time card verde con manchas y burbujas: "Un agente de IA" / "más tarde…" (el de vete-historia con otro texto). |
| **Q1** 21,9-26,6 | El MISMO encuadre y push-in del cuadro 0 (1,6 s); el celular se prende en el estante (detalle 0,6 s); inserto del chat ≥ 60 % con push-in a los botones (2,5 s). | Lo mismo de P1, Toto con la cresta derecha. Paredes y techo limpios. | Chip "Sábado, 10:40.". **Chat "Veterinaria Inés · agente de IA"** (cabecera con el subtítulo "agente de IA"): Graciela 10:40 "¿Cuánto sale el baño? ¿Tenés turno hoy?" · 10:40 "¡Hola, Graciela! El baño sale $ 950. Hoy tengo lugar:" · botones "12:30" "15:00" "16:30". Rótulo verde (≥ 1,3 s): "Contesta al instante, con tus precios y tus horarios". |
| **Q2** 26,6-29,4 | Sigue el inserto (1,4 s): el dedo toca 12:30 y cae la tarjeta; corte a la bañera: Bruno enjuaga, plano medio, el agua le baja la cresta a Toto (1,4 s). | Duchador con chorro (cilindros translúcidos crema, o 6-8 gotas alargadas en fila con fase por tiempo). Toto quieto, sin cresta al final. | "12:30" resaltado · "¿Cómo se llama?" · "Mora" · tarjeta verde "Agendado ✓ · Mora · Baño · Hoy 12:30". Burbuja "No te moviste." en el mismo lugar y tamaño que "Te moviste.". |
| **Q3** 29,4-34,0 | El encuadre de P2: Inés en la puerta (1,5 s); contraplano de Bruno con los brazos en alto, mojados y sin espuma (1,2 s); push-in a la tablet de la pared hasta ≥ 60 % (1,9 s). | Tablet en soporte de pared al lado del estante (NUEVA en esta sala; la tablet es la de vete-castracion). | Burbujas en los mismos lugares que P2. **Panel "Hoy · agente de IA"**: "Contestó: 7 ✓" · "Baños agendados: 5 ✓ · $ 4.750" · renglones "Graciela · Mora · 12:30 ✓", "Pablo · Rocco · 15:00 ✓" · "Para vos: 1" (titila, crema sobre navy). Rótulo verde: "7 de 7 contestados". |
| **Q4** 34,0-37,2 | Inserto del celular de Inés ≥ 60 % (1,8 s); corte a Inés en el consultorio sacándose un guante y tocando (1,4 s). | Celular de Inés, guante colgando. Consultorio de vete-historia. | **"Para vos · 1"**: Silvia 11:02 "Luna no come desde ayer." · agente 11:02 "Eso lo ve la Dra. Inés. Ya le avisé: te escribe ella." · botón verde "Llamar a Silvia". Rótulo verde: "Lo médico te lo pasa a vos". Burbuja de Inés. |
| **Q5** 37,2-41,4 | Toto de moño sale por la puerta en primer término (0,8 s, wipe natural); plano medio de la bañera con Mora y Bruno, Graciela en la puerta al fondo (1,4 s); sacudida de Mora, el copo sube (tilt corto arriba); primer plano de Bruno, el copo le cae (1,2 s). | Mora enjabonada, Graciela con la correa, el copo, el techo limpio hasta ese copo. | Chip "12:30.". Burbujas. Sin rótulos (es el chiste). |
| **Cierre** 41,4-44,6 | Inés a cámara, plano medio, en la recepción; Toto esponjado y de moño sentado en el mostrador a su lado; la tablet en atril con el panel. | Recepción de vete-castracion (mostrador, vidriera). | Tarjeta "Comentá" / "AGENTE" (recuadro verde) / "y te mando cómo funciona para tu veterinaria" desde "Comentá" · el último segundo, línea chica "Un agente de IA que contesta y agenda por vos" / "scalerics.com" en verde. |

## Objetos nuevos (que no se confundan con otra cosa)
- **La sala de baño (decorado nuevo, chico):** un rincón de la veterinaria, misma paleta del consultorio (azulejo verde
  apagado `#365f28` hasta 1,2 m y pared navy arriba, piso crema), **techo visible** (plano crema `#efeee5` con una
  lámpara redonda plafón): el techo es parte del chiste, tiene que existir y verse en el contrapicado. Una puerta al
  consultorio (el de vete-historia) y otra a la recepción.
- **Bañera de peluquería canina (la protagonista):** elevada, de acero `#b9bec4`, rectangular con bordes redondeados y
  frente más bajo (se ve el perro de cuerpo entero), sobre cuatro patas con regatones, con un **brazo en L con lazo de
  sujeción** arriba (es lo que la distingue de una pileta de cocina o de una bañera de bebé) y la **grifería con
  duchador de manguera espiralada** colgado en la pared. Agua espumosa hasta media pata. ¿Alguien la confunde? No con el
  brazo en L, el duchador y un perro adentro.
- **Espuma:** racimos de esferas blancas (blanco `#ffffff` con sombreado crema, roughness alta), fusionadas por racimo;
  la cresta de Toto, el collar de espuma, los copos en vuelo (InstancedMesh, trayectorias balísticas en función de t,
  semilla fija), las manchas en pared y los copos del techo. Que no parezca nieve ni algodón: en el agua de la bañera
  hay burbujas chicas y los copos brillan un poco (clearcoat bajo).
- **Estante con el celular de la veterinaria:** repisa de madera clara a la altura del pecho, a la derecha de la bañera;
  el celular en un **soporte inclinado** (para que la pantalla mire a cámara y a la nariz de Bruno); al lado, dos
  frascos de **champú** genéricos (uno crema con tapa verde, uno navy, etiqueta con una huella, sin texto de marca) y
  un cepillo.
- **Toalla** verde de marca en una barra; después al hombro de Bruno (P4).
- **Secador de mano** navy (P4, apoyado en la mesa de secado) y **moño verde** de cinta en el collar (Toto seco).
- **Guantes de nitrilo** de Inés (color sobre las manos + puño corto).
- **Tablet en soporte de pared** (Q3) con el panel.
- Se reutiliza de vete-historia: consultorio (mesa de acero, azulejo, ventana), puerta y sala de espera, Inés, Bruno,
  Toto (`hinchado(false)` siempre), celulares e insertos, `chip`, globos, rótulos con guía, tarjetas, time card. De
  vete-castracion: recepción con mostrador y vidriera, tablet en atril. **Se sacan:** la playa, la ficha de cartón, el
  fichero, Fede, Vero, el inalámbrico, la bolsita de premios (que nada recuerde a vete-historia).

## Interfaz: textos exactos y números coherentes
- Lexend, textos ≥ 36 px en el cuadro final (≥ 44 px los que cuentan el chiste); números en mono. Rojo apagado `#c7655b`
  SOLO para el problema ("Sin contestar", el rótulo de la plata); verde `#5ce611` para lo resuelto (✓, botones de hora,
  "Agendado", el panel, AGENTE). Chat genérico: burbujas crema (cliente) y navy con texto crema (veterinaria), sin
  colores ni logo de ninguna app; la cabecera del chat de la parte 2 dice "Veterinaria Inés" y debajo "agente de IA".
  Un rótulo por vez, ≥ 1,2 s, sin pisar burbujas ni caras.
- Textos (copiar tal cual):
  1. Cuadro 0, burbuja del celular: "Graciela · ¿Cuánto sale el baño? ¿Tenés turno hoy?"
  2. P3: "Sin contestar: 1 → 4 → 7" · chat Pablo: "¿Tenés turno hoy para un baño?" / "jjjjjnnnn" / "¿Eso es un sí?"
  3. P4: "Hola, Graciela. El baño sale $ 950. Tengo turno hoy." · audio "Gracias, Bruno. Ya la bañé yo." · rótulo
     "Sábado de mañana: 7 sin contestar" / "5 baños que no vinieron · 5 × $ 950 · $ 4.750"
  4. P5: audio "Una pregunta: ¿cómo saco el jabón del techo?"
  5. Q1: "¡Hola, Graciela! El baño sale $ 950. Hoy tengo lugar:" · "12:30" "15:00" "16:30" · rótulo "Contesta al
     instante, con tus precios y tus horarios"
  6. Q2: "¿Cómo se llama?" / "Mora" / "Agendado ✓ · Mora · Baño · Hoy 12:30"
  7. Q3: "Hoy · agente de IA" · "Contestó: 7 ✓" · "Baños agendados: 5 ✓ · $ 4.750" · "Graciela · Mora · 12:30 ✓" ·
     "Pablo · Rocco · 15:00 ✓" · "Para vos: 1" · rótulo "7 de 7 contestados"
  8. Q4: "Para vos · 1" · "Luna no come desde ayer." · "Eso lo ve la Dra. Inés. Ya le avisé: te escribe ella." ·
     "Llamar a Silvia" · rótulo "Lo médico te lo pasa a vos"
  9. Cierre: "Comentá" / "AGENTE" / "y te mando cómo funciona para tu veterinaria" · "Un agente de IA que contesta y
     agenda por vos" / "scalerics.com"
- Números idénticos en todas partes: sábado 10:40 · 7 mensajes · 5 baños · baño $ 950 · 5 × $ 950 = $ 4.750 · 7 = 5
  baños + 1 de horario + 1 para Inés · 11:02 (Silvia) · 11:08 / 11:10 (Pablo) · 12:20 / 12:21 (Bruno contesta) ·
  turnos 12:30 · 15:00 · 16:30 · Mora 12:30 · Rocco 15:00. En la parte 2 quedan 12:30 y 15:00 tomados (los otros tres
  baños agendados no se listan: el panel muestra dos renglones y el total).

## SFX (solo de `reels/vete-historia/assets/sfx`; techo -31 LUFS por efecto, voz ≥ 6 LU arriba)
- P1: `pop` (título, chip, burbujas), `vibra` (el celular, desde el cuadro 0 y otra vez a los 1,8 s), `gota` (la mano
  que sale del agua); la sacudida: `k-cloth_1` + `k-cloth_2` + `whoosh-short` encimados y dos `gota` desfasadas (los
  copos que pegan); `ladrido-golden_fs146343_1` corto después.
- P2: `puerta-abre` (Inés se asoma), `pop`.
- P3: `vibra` por cada número del contador + `k-tick-1`, `key-press` (la nariz), `whoosh-short` (enviado),
  `notification` ("¿Eso es un sí?").
- P4: `key-press` x3 (Bruno escribe), `whoosh-short` (enviado), `notification` (el audio), `k-tick-2` por renglón del
  rótulo. P5: `notification`; la música baja 0,5 s antes de "No sale."; nada encima de la pausa; `gota` cuando el copo
  le cae; `stinger`.
- Cartel: `whoosh` + `pop` por palabra.
- Q1: `vibra` corta + `notification` suave, `pop` por burbuja del chat, `ding` en el rótulo. Q2: `click-soft` (12:30),
  `cero` o `ding` en "Agendado ✓", `gota` x2 (el enjuague). Q3: `puerta-abre`, `k-tick-1` por renglón del panel, `ding`
  en "7 ✓". Q4: `notification` muy baja, `k-plastico` (el guante), `click-soft` ("Llamar a Silvia"). Q5: `campanita`
  (entra Graciela), `ladrido-fs277058` o el de cachorro que mejor suene (Mora), `k-cloth_1` + `whoosh-short` (la
  sacudida), `gota` (el copo en la cabeza). Cierre: `pop`.
- **Falta en la carpeta un sonido real de agua de ducha y de perro sacudiéndose.** Con los de arriba alcanza para
  entregar; si el revisor de sonido lo pide, sumar uno real CC0 (BigSoundBank / Freesound) y anotarlo en `fuentes.md`
  con autor, sitio y licencia. Nunca sintetizado.
- Música: `bgm/pizzicato.wav` en la parte 1, baja en la pausa de P1 y se corta seca en el stinger; vuelve en la parte 2
  (más presente desde Q2) hasta el cierre.

## Portada (propuesta)
Cuadro limpio de P2 (el contraplano): Bruno con los dos brazos enjabonados en alto y Toto con la cresta de espuma en la
bañera, llenando la mitad de arriba; el celular vibrando en el estante en el borde. `chica` "Sábado, 10:40." · `grande`
"¿Con qué mano?" · `sello` "VETERINARIAS". Fondo navy `#0b1220`, velo "11,18,32", acento y sello `#5ce611` (copiar el
`portada.json` de `anotamelo`). Alternativa: Bruno mirando el techo con el copo en la cabeza (P5), `grande` "¿Y el techo?".

## Riesgos para el constructor
- **La espuma es el 80 % del reel.** Si parece nieve, bolitas de telgopor o una peluca, el cuadro 0 no se entiende.
  Racimos de esferas de varios tamaños fusionadas, agua con burbujas en la bañera, pelo de Toto más oscuro (mojado).
  Probar primero el cuadro 0 y la sacudida antes de construir el resto.
- **La sacudida** tiene que ser función pura de t (sin azar sin semilla) y leerse en 0,7 s: perro que rota + abanico de
  copos + Bruno que cierra los ojos. Ojo con copos que atraviesen la cara o queden flotando: cada copo termina pegado
  (pared, techo, estante, cara) o cae fuera de cuadro.
- **Manos y brazos dentro de la bañera:** que no atraviesen a Toto ni el borde de acero; los antebrazos se pierden en la
  espuma (la espuma tapa la intersección).
- **Continuidad de la espuma:** P1 antes de la sacudida, paredes y techo limpios; desde la sacudida hasta P5, manchas en
  pared, copos en el techo y espuma en el borde del celular; en P4-P5 Bruno ya sin copos en la cara. Parte 2: todo
  limpio hasta el copo de Mora en Q5. La cresta de Toto: derecha (P1), torcida (P2-P3), sin cresta (P4-P5, seco); en la
  parte 2, derecha (Q1) y se le va con el enjuague (Q2).
- **El techo** tiene que leerse como techo en el contrapicado (la lámpara plafón y el encuentro con la pared en cuadro),
  no como una pared blanca. ≥ 1,0 s.
- **La nariz en la pantalla** (P3): perfil limpio, la nariz toca el vidrio sin atravesarlo; si no sale, Bruno toca con
  el codo y el texto enviado es el mismo.
- **Insertos del chat:** el "jjjjjnnnn" del lado de la veterinaria (navy) y "¿Eso es un sí?" del lado del cliente; en la
  parte 2, la cabecera "agente de IA" legible (≥ 36 px).
- **Q4 es lo único "serio":** que no parezca que el agente opina de salud. El texto es exacto y el rótulo dice "Lo
  médico te lo pasa a vos". Nada de íconos de alarma rojos (rojo es solo para el problema): "Para vos" en crema/verde.
- **STT ("oyó:"):** "Toto" (no "todo"), "techo", "No sale.", "Con ninguna." son cortas; verificarlas. "$ 950" no se dice
  en voz, solo en pantalla.
- Mora negra con collar rojo apagado sobre azulejo verde: darle contraluz para que no sea una mancha; la espuma blanca
  encima ayuda.
- Graciela es del elenco de la distribuidora y de la tienda: acá es clienta con perra; no hace falta explicarlo.
- En `ideas.md` la reserva dice "con Inés, Vero, Bruno y Toto": Vero no aparece (el coordinador lo corrige al pasar a
  "Hechos"; la clienta es Graciela con Mora).
