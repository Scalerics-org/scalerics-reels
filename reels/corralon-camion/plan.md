# corralon-camion · plan · CORRALONES, dolor + solución (3D real), ~47 s

**De qué trata.** Martes, 10:05, la obra de Mónica (la de `corralon-presupuesto` y `corralon-cuenta`, que se está
haciendo la casa): la hormigonera quieta, la lona de la arena vacía y Pepe (el peón de `corralon-cuenta`) sentado en un
balde dado vuelta, abrazado a la pala. Mónica al celular: **"Gustavo, ¿y la arena? Tengo a Pepe abrazado a la pala."**
En el mostrador de "Materiales Gustavo", Gustavo con el tubo: **"Salió a las ocho."** Le vibra el celular: Cacho, el
chofer (personaje nuevo), en la cabina del camión volcador navy, parado en un camino de balasto, lee la hoja de reparto
escrita a mano: **"Gustavo. Acá dice: después del eucalipto."** / **"Sí. Después del eucalipto."** La cámara sube
(grúa) por encima de la cabina: una fila de eucaliptos idénticos hasta el horizonte. Pausa. **"Son todos
eucaliptos."** 10:30: **"Gustavo, llegó la arena."** / **"¿Viste?"** / **"Al de al lado."** Por arriba de la medianera,
la montaña de arena en la obra vecina, y Tito con la pala llena: **"¡Gracias, Gustavo!"** (rótulo: "Arena al vecino:
$ 7.200 · Segundo viaje: sin cobrar · Pepe: desde las 8 con la pala"; el camión vuelve a salir cargado). Cartel **"Un
sistema de reparto más tarde…"**. Parte 2: lunes 18:00, Mónica en el mostrador encarga la arena para el martes:
**"¿Dirección?"** / **"Después del eucalipto."** / **"Mandame la ubicación."** y el pin cae en su terreno en el mapa de
la tablet; el pedido queda con obra, contacto, quién recibe y franja. Martes 8:00: la hoja de ruta en el celular de
Cacho, y a Mónica le llega solo "Tu pedido salió · Llega 10:40" con el camión en el mapa: **"Pepe: diez y
cuarenta."** / **"Suelto la pala."** 10:38, el mismo camino: el pin está en UN eucalipto: **"Era este eucalipto."**
10:41: la arena cae en lo de Mónica, Pepe firma en el celular de Cacho, foto, y a Mónica le llega "Entregado"; Tito
se asoma por la medianera con la pala vacía. En el mostrador, Tito: **"Gustavo, ¿no se te pierde otra arena?"** /
**"Ya no. Mandame la ubicación."** y el panel "Entregas de hoy: 9 de 9 a la primera · Segundos viajes: 0". Cierre:
Gustavo a cámara, **"Comentá REPARTO y te mando cómo funciona para tu corralón."**

- **Producto: sistema a medida de reparto a obra.** Cada pedido de entrega entra con **ubicación** (el pin que manda el
  cliente), **obra, contacto, quién recibe y franja**; con las entregas del día se arma la **hoja de ruta del camión**
  en el celular del chofer, en orden y con el mapa; al cliente le llega **solo por WhatsApp** "Tu pedido salió" y
  "Llega 10:40", con el camión en el mapa; el chofer saca **foto de la entrega** y el que recibe **firma en el
  celular**, y al cliente le llega "Entregado"; el dueño ve el **panel "Entregas de hoy"**. **No es agente de IA:** no
  se lo llama así en ningún lado; nunca "bot". Se nombra en el cartel ("Un sistema de reparto más tarde…"), en la línea
  chica final ("Reparto a obra con ubicación, aviso al cliente y foto de la entrega · scalerics.com") y en
  `descripcion.txt`. El cartel nunca dice "Scalerics".
- **Sin marcas:** camión volcador navy con "MATERIALES GUSTAVO" (inventado, el de corralon-presupuesto, con batea en
  vez de plataforma), sin marca de camión; celulares y tablet sin logo; mapa genérico dibujado (calles crema sobre
  verde gris, sin el estilo ni el logo de ninguna app de mapas); chat genérico (burbujas crema/navy, sin el verde ni el
  logo de WhatsApp; "WhatsApp" solo en texto de `descripcion.txt`). Ningún nombre real de calle ni de barrio en
  pantalla ("camino viejo", "Calle 8" no; "camino viejo" sí).
- **Números del caso** (ver `fuentes.md`): arena gruesa a $ 2.400 el m³ del pizarrón de Materiales Gustavo (el mismo de
  corralon-portland / corralon-cuenta) → 3 m³ = **$ 7.200** que quedan en la obra de Tito. El segundo viaje se dice en
  horas ("2 horas de camión, sin cobrar") y lo de Pepe también ("desde las 8 con la pala": de 8:00 a 10:30, sin jornal en
  pesos). Parte 2: 9 entregas del martes, 9 a la primera, 0 segundos viajes. Ninguna estadística del mercado.
- **Estructura:** parte 1 ~19,6 s + cartel 2,2 s + parte 2 ~21,8 s + cierre 3,4 s = **~47,0 s**. Solución + cierre =
  25,2 s (54 %). Si las tomas alargan la parte 1, se recorta primero el plano del mostrador de P2 (mínimo 1,4 s) y
  después la grúa (mínimo 1,0 s), nunca la pausa antes de "Son todos eucaliptos." ni la de "Al de al lado.". Si hay que
  sacar algo de la parte 2, sale primero 17/18 (Tito en el mostrador) y el panel pasa al cierre de Q4.
- **Nadie queda mal parado:** Gustavo anota lo que le dicen (por teléfono, en un papel); Cacho lee lo que dice la hoja y
  tiene razón; Mónica dio la dirección como se da en la Costa; Pepe no es vago (no hay arena); Tito no roba: la arena
  le cayó en la obra y agradece de buena fe, y en la parte 2 la encarga como corresponde. El chiste es contra la hoja de
  papel con "después del eucalipto".
- **Proyecto 3D:** `gen.mjs` (T1/T2) + `assets/tres.js` + `assets/personajes.js` copiados de `reels/corralon-cuenta`
  (Gustavo, Tito, Mónica, Pepe, mostrador de Materiales Gustavo, la obra de Mónica con su medianera) y el camión de
  `reels/corralon-presupuesto` (`crearCamion`, con batea volcadora). Interfaz de mapa/hoja de ruta de referencia:
  `reels/dist-camion` (solo como referencia técnica: el look va con la paleta del corralón y otros textos).

## Voces (Gemini; sin Orus)
| quién | voz | líneas | tono |
|---|---|---|---|
| Gustavo (dueño, ~50) | **Alnilam** (el de siempre) | "Salió a las ocho." · "Sí. Después del eucalipto." · "¿Viste?" · "¿Dirección?" · "Mandame la ubicación." · "Ya no. Mandame la ubicación." · "Comentá REPARTO y te mando cómo funciona para tu corralón." | grave, de mostrador. "Salió a las ocho." de memoria, seguro. "Sí. Después del eucalipto." clarísimo para él. "¿Viste?" aliviado, orgulloso (que caiga con "Al de al lado."). |
| Mónica (clienta, ~40) | **Laomedeia** | "Gustavo, ¿y la arena? Tengo a Pepe abrazado a la pala." · "Gustavo, llegó la arena." · "Al de al lado." · "Después del eucalipto." · "Pepe: diez y cuarenta." | ironía seca, sin gritar. "Llegó la arena." neutra, engañosa (que parezca buena noticia). "Al de al lado." plana: que no la actúe. "Después del eucalipto." (Q1) con total naturalidad, como una dirección normal. |
| Cacho (chofer, ~55, NUEVO) | **Schedar** (fallback Umbriel) | "Gustavo. Acá dice: después del eucalipto." · "Son todos eucaliptos." · "Era este eucalipto." | grave, gastado, de pocas palabras, calma total. "Son todos eucaliptos." plano, lento, después de ~0,6 s: el remate; si suena a queja o a grito, regenerar. |
| Pepe (peón, ~30) | **Algieba** (el de corralon-cuenta) | "Suelto la pala." | simpático, aliviado. |
| Tito (albañil, ~65) | **Enceladus** (el de siempre) | "¡Gracias, Gustavo!" · "Gustavo, ¿no se te pierde otra arena?" | contento y agradecido de verdad (de lejos, gritado con buena onda); en Q5 pícaro, prueba suerte. |
| Narrador del cartel | **Rasalgethi** | "Un sistema de reparto más tarde." | caricaturesco; toma nueva; atempo 1,1 si pasa de 2,3 s. |

- 04-gustavo se oye **por el altavoz del celular de Cacho** (filtro de línea: highpass 300 Hz + lowpass 3400 Hz), y
  02-gustavo, 06/07/08 son llamada: Mónica limpia cuando está en cuadro, Gustavo limpio cuando está en cuadro; la voz del
  que no está en cuadro, con filtro.
- "REPARTO" en voz se genera en minúscula ("Comentá reparto…", como LLEVAR en parrilla-para-llevar); en pantalla en
  mayúsculas en el recuadro verde.
- Ojo con el STT: "eucalipto/eucaliptos" (aceptar "eucalipto" con o sin s si la voz está bien), "abrazado a la pala",
  "diez y cuarenta" (puede salir "10:40"), "Schedar" no se dice.
- Burbujas sin voz: la hoja de reparto, el pin, los chats, la hoja de ruta, el panel, los rótulos, el "…" de Pepe en P4.

## Personajes
- **Gustavo** (el de siempre, `assets/tres.js`: chaleco acolchado navy, camisa crema, lápiz de carpintero en la oreja).
  P2 con el tubo del teléfono de pared en la oreja y el celular vibrando en la otra mano; P4 sonrisa que se le borra.
  Parte 2 relajado, con la tablet.
- **Mónica** (`ELENCO.monica`: coleta alta castaño oscuro, campera crema con cuello navy) con el **casco blanco en la
  mano** (`crearCascoSuelto`) en la obra; P1 mano en la cintura, mirando a Pepe; P4 en puntas de pie mirando por arriba
  de la medianera. Q1 en el mostrador con el celular (manda la ubicación); Q2 en su obra, contenta.
- **Pepe** (`ELENCO.pepe`, casco crema, camisa navy de trabajo): P1 sentado en un balde naranja apagado → crema (sin
  marca) dado vuelta, **abrazado a la pala** vertical, mejilla apoyada en el mango, parpadeo lento. P4 sigue igual, gira
  la cabeza hacia la medianera. Q2 apoya la pala contra la pared y se estira; Q4 recibe la arena y firma con el dedo en
  el celular de Cacho.
- **Cacho (NUEVO, sumarlo como `ELENCO.cacho`):** chofer ~55, cara ancha, **bigote canoso tupido**, patillas grises,
  piel curtida, **gorra navy con visera crema**, camisa crema de trabajo manga corta con un parche navy chico en el pecho
  ("MG"), brazo izquierdo apoyado afuera de la ventanilla, panza. Que no se parezca al Ruso de dist-camion (rubio
  rapado, barba) ni a Gustavo (sin bigote, chaleco). Expresivo: cejas que suben al leer, ojos entrecerrados al mirar
  los árboles.
- **Tito** (el de siempre: gorro de lana navy, campera crema empolvada). P5 en la obra de al lado, pala llena de arena,
  saluda con la pala en alto; Q4 se asoma por la medianera con la pala vacía (sin voz); Q5 codos en el mostrador.
- Peón de Tito (sin voz, el peón genérico de corralon-presupuesto) paleando arena a la hormigonera en P5.

## Escenarios y objetos 3D por escena (cámara continua)
- **Sets:** (1) la **obra de Mónica** (terreno crema-gris `#cfc9b6`, cimientos y primeras hiladas de ladrillo
  terracota apagado `#b5694f`, hormigonera, **medianera baja de bloques** con la **obra de Tito** del otro lado), de
  mañana, cielo navy claro `#16243d` liso; (2) el **mostrador de Materiales Gustavo** (galpón de chapa navy `#1f3254`,
  pizarrón de precios con "ARENA GRUESA m³ $ 2.400", teléfono de pared crema); (3) **el camino viejo**: balasto crema
  `#d9cfb4`, cunetas, alambrado de postes, y la **fila de eucaliptos** a los dos lados (NUEVO).
- **Eucalipto low-poly (NUEVO, objeto clave, que nadie lo confunda con un pino o un álamo):** tronco alto y recto,
  claro (crema grisáceo `#d8d2c2`) con **tiras de corteza que se pelan** (bandas marrón apagado colgando), ramas que
  arrancan alto, **copa alta e irregular, en mechones colgantes verde gris** `#7d8f7f` (no el verde de marca), hojas
  alargadas. 30-40 copias con variación de altura y giro (semilla fija), en dos filas que se pierden en el horizonte.
- **Camión volcador navy "MATERIALES GUSTAVO"** (de `crearCamion` de corralon-presupuesto, cambiando la plataforma por
  una **batea** navy con borde crema y la carga de **arena ocre** `#c9a86a` con forma de montaña): la batea **se
  inclina** y la arena cae en montón (P5 ya descargada en lo de Tito; Q4 la descarga en vivo).
- **La hoja de reparto (P3, objeto del dolor):** hoja A5 crema con renglones, escrita a mano en birome navy, sujeta
  con un broche al parasol de la cabina: "REPARTO · MARTES" · "1. Mónica · arena 3 m³ · camino viejo, después del
  eucalipto" (la frase subrayada dos veces) · "2. Rulo · 20 bolsas portland · la casa del perro" · "3. …". Texto en
  canvas, letra manuscrita legible ≥ 44 px en el inserto.
- **P1 · cuadro 0 · la obra parada:** plano general con Pepe abrazado a la pala en el centro (≥ 40 % del alto), la lona
  vacía adelante, la hormigonera quieta, Mónica a la derecha con el celular. "CORRALONES" gigante arriba + chip
  "Martes, 10:05.". Push-in lento a Pepe.
- **P2 · el mostrador** (corto): Gustavo con el tubo; el celular le vibra en la mano: "Cacho". Whoosh: la cámara
  "entra" al celular y sale por el parabrisas (transición con el celular llenando el cuadro, nunca pantalla lisa).
- **P3 · la cabina:** plano desde el asiento del acompañante: Cacho de 3/4, la hoja de reparto en el parasol (inserto
  ≥ 60 % del cuadro con "después del eucalipto" subrayado), el celular en altavoz en el soporte. En "Sí. Después del
  eucalipto." **grúa**: la cámara sale por el parabrisas y sube hasta ver el camión chiquito en el camino y la fila de
  eucaliptos a los dos lados hasta el horizonte (el camión siempre en cuadro, centrado, ≥ 15 % del ancho; nada de
  escena chiquita sola: los eucaliptos de adelante llenan los costados). Baja al primer plano de Cacho: "Son todos
  eucaliptos." Pausa con el viento en los árboles.
- **P4 · la medianera:** chip "10:30." · Mónica al celular, se da vuelta, sube en puntas de pie; la cámara cruza por
  arriba de la medianera.
- **P5 · la obra de Tito:** la montaña de arena ocre (≥ 50 % del ancho), Tito con la pala llena saludando, su peón
  paleando a la hormigonera que gira; al fondo el camión navy se va. Rótulo rojo apagado (con guía a la arena):
  "Arena al vecino: $ 7.200" · "Segundo viaje: 2 horas de camión, sin cobrar" · "Pepe: desde las 8 con la pala". Stinger.
- **Q1 · el mostrador, chip "Lunes, 18:00.":** Mónica y Gustavo, la tablet en su atril (la de corralon-cuenta, push-in
  hasta ≥ 60 %): pantalla "Nueva entrega". "¿Dirección?" → "Después del eucalipto." (Gustavo levanta una ceja) →
  "Mandame la ubicación." → ding: el **pin** (gota 3D verde de marca) cae sobre el mapa en el terreno de Mónica, y la
  tarjeta se llena sola.
- **Q2 · martes 8:00:** el patio del corralón: el camión cargado sale; **celular de Cacho** en el soporte del tablero
  (≥ 60 %): hoja de ruta con 5 paradas en orden y la línea del recorrido en el mapa; toca "Salgo". Corte continuo (el
  pin del mapa → el pin del celular de Mónica): **celular de Mónica** (≥ 60 %) con el aviso. Pepe con la pala.
- **Q3 · el camino viejo, chip "10:38.":** el mismo encuadre de la grúa, ahora bajando: un pin verde de marca flota
  sobre UN eucalipto (el de la entrada de lo de Mónica, con la medianera y la hormigonera asomando); el camión dobla
  ahí. Primer plano de Cacho mirando el árbol.
- **Q4 · la obra de Mónica, 10:41:** la batea se inclina y la arena cae sobre la lona (polvo ocre corto, sin
  partículas sueltas que queden flotando); Cacho le pasa el celular a Pepe, que firma con el dedo; flash corto de la
  foto; **celular de Mónica** con "Entregado". Tito se asoma por la medianera con la pala vacía y vuelve a bajar.
- **Q5 · el mostrador:** Tito con los codos en el mostrador; atrás, el **monitor del mostrador** con el panel
  "Entregas de hoy" (≥ 50 % del cuadro en el inserto); el teléfono de pared callado.
- **Cierre:** Gustavo a cámara atrás del mostrador, la tablet al lado con el mapa y el pin; tarjeta REPARTO.

## Interfaz recreada (pantallas canvas, Lexend, textos ≥ 36 px)
1. **Nueva entrega (tablet, Q1):** "Nueva entrega · Martes" · "Obra: Casa Mónica" · "Arena gruesa 3 m³ · $ 7.200" ·
   "Ubicación: [mapa con el pin]" (al principio "Esperando ubicación…" en gris; cuando cae el pin, "Ubicación ✓") ·
   "Contacto: Mónica · 099 3·· ···" · "Recibe: Pepe" · "Franja: 10:00 a 11:00" · botón "Agendar" → "Entrega agendada ✓".
2. **Hoja de ruta (celular de Cacho, Q2):** "Hoja de ruta · Martes · Cacho" · mapa con la línea del recorrido y 5
   puntos numerados · lista "1 · Casa Mónica · arena 3 m³ · 10:40" / "2 · Rulo · 20 portland · 11:30" / "3 · …" ·
   botón grande "Salgo" → "En camino".
3. **Aviso al cliente (celular de Mónica, Q2):** cabecera "Materiales Gustavo" · tarjeta "Tu pedido salió · Arena
   gruesa 3 m³ · Llega 10:40" con mini mapa y el camioncito navy moviéndose por la línea · botón "Ver el camión".
4. **Entrega (celular de Cacho → Mónica, Q4):** en el de Cacho: "Casa Mónica · Recibe: Pepe" · recuadro "Firma" (Pepe
   la dibuja: una firma corta y normal) · "Foto ✓" (miniatura con la arena y Pepe) · "Confirmar" · en el de Mónica:
   "Entregado 10:41 · Recibió: Pepe" con la foto · "✓".
5. **Panel "Entregas de hoy" (monitor, Q5):** "Entregas de hoy · Martes" · lista de 9 con ✓ verde (Casa Mónica, Rulo,
   …) · número grande "9 de 9 a la primera" (verde) · "Segundos viajes: 0" · "Avisos enviados: 18".
- Colores: rojo apagado `#c7655b` SOLO para el problema (el subrayado de "después del eucalipto", el rótulo de P5);
  verde `#5ce611` para lo resuelto (✓, pin, "Llega 10:40", "9 de 9", REPARTO).
- Burbujas de diálogo como en corralon-cuenta (crema, borde navy 8 px, sombra dura, Lexend 800 navy ≥ 48 px). La voz
  por teléfono en burbuja con un icono chico de teléfono. "Era este eucalipto." en el mismo lugar que "Son todos
  eucaliptos."

## Rótulos (caja navy, texto crema, línea guía)
- P3: "La dirección: en un papel" (guía a la hoja) · P5: "Arena al vecino: $ 7.200" / "Segundo viaje: 2 horas de
  camión, sin cobrar" / "Pepe: desde las 8 con la pala" (rojo apagado) · Q1: "Cada entrega con ubicación, contacto y franja"
  · Q2: "Al cliente le avisa solo: sale y a qué hora llega" · Q3: "El chofer va al pin, no al eucalipto" · Q4: "Foto y
  firma de cada entrega" · Q5: "Todas las entregas del día, a la vista".

## SFX
Viento en los eucaliptos y pájaros (P3, Q3), motor de camión en ralentí (P3) y andando (P5, Q2, Q3), vibración del
celular (P2), tubo de teléfono (P2), whoosh de la grúa, la batea hidráulica y la arena que cae (P5 lejana, Q4 en
vivo), hormigonera girando (P5), pala en arena (P5), stinger (fin de P5), pop por burbuja y rótulo, tap en tablet y
celular, ding del pin y de "Entregado", notificación (Q2, Q4), obturador de foto (Q4), música que baja en las pausas.
Reusar los de corralon-cuenta / corralon-presupuesto / dist-camion (`bsb-camion`, `bsb-foto`, `notification`,
`click-soft`, `stinger`, pájaro); viento, batea/arena y hormigonera, si no están en `assets/sfx`, CC0 de BigSoundBank,
Freesound o Kenney con crédito en `fuentes.md`, nunca sintetizados.

## partes/*.txt (ver partes/lineas.tsv con voz y tono)
01-monica "Gustavo, ¿y la arena? Tengo a Pepe abrazado a la pala." · 02-gustavo "Salió a las ocho." · 03-cacho
"Gustavo. Acá dice: después del eucalipto." · 04-gustavo "Sí. Después del eucalipto." (por el altavoz) · 05-cacho "Son
todos eucaliptos." · 06-monica "Gustavo, llegó la arena." · 07-gustavo "¿Viste?" · 08-monica "Al de al lado." ·
09-tito "¡Gracias, Gustavo!" · 10-narrador "Un sistema de reparto más tarde." · 11-gustavo "¿Dirección?" · 12-monica
"Después del eucalipto." · 13-gustavo "Mandame la ubicación." · 14-monica "Pepe: diez y cuarenta." · 15-pepe "Suelto la
pala." · 16-cacho "Era este eucalipto." · 17-tito "Gustavo, ¿no se te pierde otra arena?" · 18-gustavo "Ya no.
Mandame la ubicación." · 19-gustavo "Comentá reparto y te mando cómo funciona para tu corralón."

## Paleta y set (para "Hechos")
Obra de Mónica de mañana (terreno crema-gris `#cfc9b6`, ladrillo terracota apagado `#b5694f`, cielo navy claro
`#16243d` liso) con la medianera y la obra de Tito; **camino viejo de balasto crema con la fila de eucaliptos verde
gris** (set nuevo); mostrador de Materiales Gustavo (chapa navy `#1f3254`). Objeto central nuevo: la hoja de reparto
con "después del eucalipto" y el camión volcador navy. Distinto de corralon-portland (madrugada, pila),
ferreteria-encargo (cajoncitos), corralon-presupuesto (sábado, camiones en la obra), corralon-cuenta (tarde, cuaderno)
y ferreteria-gremio (pizarrón de gremio).
