# taller-salgo-manana · plan · TALLERES MECÁNICOS, dolor + solución (3D real), ~51,6 s estimados

**De qué trata.** "Mañana salgo para Rocha. ¿Le pegás una mirada?" La de auxilio está abajo de todo: hay que vaciar el auto, y lo que falla es la correa. El sábado la playa está armada en el taller. Parte 2: el aviso llegó en diciembre, el turno fue cinco días antes, y el viernes la mirada dura un segundo.

- **Producto:** aviso automático con turno y revisión de viaje. Qué hace y qué no se promete: `fuentes.md`.
- **Estructura:** parte 1 22,3 s + cartel 2,4 s + parte 2 23,9 s + cierre 3,0 s = 51,6 s. Parte 2 + cierre = 26,9 s (**52 %**).
- **Si la parte 1 pasa de 22,5 s:** 1) P3 baja a 2,4 s; 2) sale la 02 "¿Una mirada?" y queda el gesto.
  **Si se alarga la parte 2:** 1) sale Q3 y "$ 21.600 cobrados" pasa a la tablet de Q2; 2) en Q4 entra solo "¿Le pegás una mirada?". Tope: 53 s, sin bajar del 51 %.
- **No se tocan:** el baúl lleno en el cuadro 0; el FLOP con la música cortada; el plano cerrado de P5a (≥ 1,5 s sin que se vea el taller); el rótulo de plata (≥ 2,2 s); la mirada de 1,0 s; el FLOP final.
- **Regla de oro:** nadie se enoja. Walter es optimista, Óscar es responsable, Graciela está de vacaciones desde diciembre.

## Voces (Gemini TTS)
| id | voz | texto | dónde | tono |
|---|---|---|---|---|
| 01-walter | Umbriel | Mañana salgo para Rocha. ¿Le pegás una mirada? | P1 y Q4 (mismo audio) | contento, de pasada, sin darle importancia |
| 02-oscar | Charon | ¿Una mirada? | P1 | seco, midiendo la carga |
| 03-maxi | Puck | Jefe, ¿y la de auxilio? | P2 | preocupado |
| 04-walter | Umbriel | Abajo de todo. | P2 | servicial, casi orgulloso |
| 05-maxi | Puck | La de auxilio, perfecta. | P4 | agotado, informa |
| 06-maxi | Puck | La correa, no. | P4 y Q2 (mismo audio) | cae, sin drama |
| 07-oscar | Charon | Así no salís. Llega el lunes. | P4 | serio, protector |
| 08-walter | Umbriel | Sí, llegamos bárbaro. | P5a | por teléfono, feliz |
| 09-graciela | Gacrux | Se está bien acá. | P5b y Q4 (mismo audio) | plácida, sincera |
| 10-narrador | Rasalgethi | Un aviso en diciembre más tarde. | cartel | caricaturesco |
| 11-walter | Umbriel | ¿Viajamos en enero? | Q1 | leyendo, le consulta a Graciela |
| 12-graciela | Gacrux | Yo ya estoy pronta. | Q1 | obvia, tranquila |
| 13-oscar | Charon | ¿Y la de auxilio? | Q2 | de rutina |
| 14-maxi | Puck | Abajo de nada. | Q2 | liviano, contento |
| 15-oscar | Charon | Llega mañana. | Q2 | tranquilo, con el mate |
| 16-oscar | Charon | Ya está. La mirada es gratis. | Q4 (remate) | muy serio; media sonrisa al final |
| 17-oscar | Charon | Comentá VIAJE y te mando cómo funciona. | cierre | a cámara, cálido |

17 tomas, 20 líneas oídas. Base de cada voz ("Dueño de un taller mecánico uruguayo de 52 años, grave…", etc.): `taller-quien-te-hizo-esto/partes/lineas.tsv`. La 04 y la 14 se eligen **juntas**: misma música, cambia la última palabra. La 01 y la 09 tienen que servir para los dos momentos: sin apuro ni ironía. Medir cada toma una sola vez.

## Plano por plano
**El encuadre madre `CAM_A0` (P1 = P3 = Q2 = Q4).** Desde atrás del auto, a la altura del pecho, con el baúl abierto en el centro. El 9:16 en dos pisos:
- **arriba (y 420-900):** Walter a la izquierda y Óscar a la derecha, de 3/4 hacia la cámara, por delante de los faros traseros;
- **centro y abajo (y 700-1500):** el baúl y la carga, el 60 % del ancho o más.

Burbujas ≥ 48 px; chips ≥ 44 px; rótulos ≥ 46 px; interfaz ≥ 44 px y el dato clave ≥ 110 px.

| beat (s) | encuadre y acción | pantalla y capa plana |
|---|---|---|
| **P1** 0-4,7 | `CAM_A0`, push-in lento, 01 (3,0) · Óscar recorre la carga con la vista (0,6), 02 (1,0) | "TALLERES MECÁNICOS" hasta 1,5 s, después el chip |
| **P2** 4,7-7,9 | Medio de Maxi con la linterna contra la carga, 03 (1,7) · Walter, 04 (1,4) | - |
| **P3** 7,9-10,9 | `CAM_A0`, por saltos: el baúl se vacía y el piso se llena; la última cosa es la rueda | Reloj en el chip: 17:30, 18:10, 19:00. Dos burbujas mudas en el portón |
| **P4** 10,9-16,3 | Maxi y la rueda, 05 (1,5) · inserto del capó: la correa, 06 encima (1,1) · Óscar, 07 (1,9) · Walter y Óscar quietos; FLOP desenfocado atrás; giran (0,9) | Chip "Correa: llega el lunes 11" |
| **P5a** 16,3-18,2 | Contrapicado cerrado: Walter, la sombrilla y la pared celeste, nada más. 08 | Chip "Sábado, 9:00." |
| **P5b** 18,2-22,3 | La cámara retrocede y sube (0,9 s) hasta el general: la playa en el taller. 09 | Rótulo rojo apagado desde que frena la cámara |
| **Cartel** 22,3-24,7 | - | "Un aviso" / "en diciembre" / "más tarde…" |
| **Q1** 24,7-31,3 | Cocina: Walter con el celular, 11 (1,5) · Graciela en la reposera, 12 (1,6) · celular a pantalla llena (3,5) | Chip. "Lunes 4, 8:30" ≥ 130 px |
| **Q2** 31,3-38,2 | `CAM_A0` con el baúl vacío, 13 y 14 (3,0) · inserto del capó, 06 (0,9) · Óscar, 15 (1,2) · tablet (1,8) | Chip. "Pronto: miércoles 6" ≥ 110 px |
| **Q3** 38,2-40,4 | Tablet, push-in | "$ 21.600 cobrados" ≥ 130 px |
| **Q4** 40,4-48,6 | `CAM_A0` idéntico, 01 (3,0) · primer plano de Óscar: solo los ojos (1,0), 16 (2,0) · FLOP y giro de cámara (0,5) · el general de P5b con una sola reposera ocupada, 09 (1,7) | Rótulo verde "Una mirada: 1 segundo" |
| **Cierre** 48,6-51,6 | Óscar a cámara en la reposera, push-in suave | Tarjeta del guion |

**Prueba sin sonido:** el baúl lleno → "Abajo de todo" → el piso lleno → rueda bien, correa rajada → la playa que era un taller → "¿Viajás en enero?" → lunes 4 → el baúl vacío → un segundo → la reposera otra vez.

## Pantallas (textos exactos)
1. **Celular (Q1), una por vez:** "Mecánica Óscar" · "Hola, Walter. ¿Viajás en enero?" [Sí] [No] → "¿Qué día salís?" · "Sábado 9" → "Tu turno" · **"Lunes 4, 8:30"** · "5 días antes" · "Revisión de viaje · $ 2.400" · [Reservar] → "Reservado ✓".
2. **Tablet (Q2):** "SBC 4127 · Walter" · "Viaja el sábado 9" · Frenos ✓ · Luces ✓ · Cubiertas ✓ · Auxilio ✓ · Líquidos ✓ · Batería ✓ · "Correa · $ 2.700 · Aprobada por Walter ✓" · **"Pronto: miércoles 6"**.
3. **Panel (Q3):** "Revisiones de viaje" · "4 al 8 de enero" · "Lun 2 · Mar 2 · Mié 2 · Jue 2 · Vie 1" · **"9 con turno"** · **"$ 21.600 cobrados"**.

## Objetos 3D
**Base: copia de `reels/taller-quien-te-hizo-esto`** (`partes/src/01` a `08`, `mk.sh`, `pk.sh`, `pasada-snap.sh`, `full.sh`, `paso10.sh`). Es el taller más nuevo, con el código partido, los cuatro personajes ya corregidos, la cocina y las pantallas.
| cosa | archivo |
|---|---|
| Autos `crearAuto(color, patente, {hatch})`; el blanco de Walter y el beige | `taller-quien-te-hizo-esto/partes/src/02-taller.js:8`; `04-mundo.js:44-49` |
| El motor con el capó abierto (opción `vano`) y los dos tramos de la correa | `taller-el-ruido/partes/src/02-taller.js:65-84` |
| Elevador `ELEV`, portón | `taller-quien-te-hizo-esto/partes/src/04-mundo.js:35` y alrededores |
| Rueda `crearRueda` (la de auxilio) | `taller-quien-te-hizo-esto/partes/src/02-taller.js:7` |
| Cocina de Walter, celular en la mano, manos | `taller-quien-te-hizo-esto/partes/src/04-mundo.js:158-210` |
| Celular y tablet a pantalla llena, `pulsoV` | `taller-quien-te-hizo-esto/partes/src/05-pantallas.js` (dibujos nuevos) |
| Sombrilla abierta, reposera reclinable y heladerita con tapa | `dist-vacaciones/assets/tres.js:625-670` |
| Sombrilla cerrada, heladerita chica y lentes de sol | `taller-el-repuesto/assets/tres.js:699-725` |
| Graciela sentada (`sentado`, con pollera) | `taller-el-lunes/assets/tres.js:1040` |

- **Sacar:** escape, moñitos, soporte, alicate, rollito, paragolpes suelto.
- **Nuevo, poco:**
  1. **El baúl que se abre (lo primero que hay que probar):** hoy la cola del `hatch` es maciza. Hacer un hueco: piso, dos paredes y el portón trasero como grupo con bisagra arriba (luneta + chapa), abierto ~75°. Un piso falso que se levanta y abajo el hueco de la rueda.
  2. **La carga:** seis o siete piezas grandes, no veinte chicas. Dos valijas (cajas redondeadas con manija), la heladerita, dos reposeras plegadas, la sombrilla cerrada y un bolso. Cada una con dos posiciones, adentro y en el piso, y salta en arco según `t`.
  3. **La sombrilla que se abre:** los gajos escalan de cerrado a abierto en 0,2 s, con rebote.
  4. **La correa rajada:** textura con tres grietas claras, sobre los tramos existentes, y agrandada en el inserto.
- **Continuidad:** en P4 el piso sigue lleno. En P5 no queda carga suelta: todo es playa. En Q2 no hay nada de playa. En Q4 la carga vuelve, con **una reposera y la sombrilla de menos** cuando la cámara gira; en el cierre, Óscar usa la segunda reposera. Graciela está adentro del auto en P1; en Q4 no se la ve hasta el FLOP.

## Fondo y paleta
Los últimos talleres: navy liso (`quien-te-hizo-esto`), exterior crema y verde (`el-del-fondo`), crema con paño navy (`la-traje-yo`). Este: **pared celeste grisácea lisa (~`#a9c3d6`) con zócalo navy y piso crema**. Tiene una razón: en P5a esa pared es el cielo. El auto blanco se recorta por el zócalo navy y la sombra del baúl. Sombrilla verde y crema: es el verde de marca de la parte 1, y no compite porque no hay interfaz. Rojo apagado `#c7655b` solo en el rótulo de P5.
Recurso principal: el mismo encuadre del baúl cuatro veces (lleno, vaciándose, vacío, lleno).

## Sonido
La música se corta en el FLOP de P4, en la mirada de Q4 y en el FLOP final.
| acción | SFX |
|---|---|
| Cosas que salen del baúl | `k-cloth_1.wav`, `k-bolsa-m.wav`, `k-metal-medio-1.wav`, alternados |
| Palmada a la rueda | `k-bolsa-0.wav` |
| FLOP de la sombrilla (P4 y Q4, el mismo) | `k-cloth_2.wav`, fuerte y seco |
| P5a / se corta en P5b | `bsb-olas.wav` y `gaviota.wav`; corte seco cuando la cámara se va |
| Celular / toques / tildes | `vibra.wav` / `click-soft.mp3` / `cero.mp3` |
| Rótulo de plata / fin de P5 / cortes | `glitch-1.mp3` / `stinger.wav` / `whoosh-short.mp3` |
| Ambiente del taller | `calle-tramo.wav`, muy bajo |

## Riesgos para construcción
- **P5a tiene que engañar.** Nada del taller en cuadro: ni columna, ni manguera, ni sombra del elevador. Si asoma algo, se pierde el remate.
- **Graciela en P1** se ve por el costado del auto o por el espacio entre la carga; si no entra limpia, solo sus lentes asomando sobre una valija. Si no, sacarla.
- **Nadie sentado debajo del elevador**, y el auto siempre en el piso cuando hay gente. En P5b la playa va al costado.
- La carga no atraviesa el techo ni el portón trasero. La sombrilla asoma hacia atrás, no hacia los costados.
- "Rocha" y "auxilio" son palabras para escuchar bien en la toma.
- La 14 "Abajo de nada." se tiene que entender con el baúl **vacío** a la vista.
- En Q4 el auto va cargado igual que en P1: mismo estado, no una versión nueva.
- Graciela sentada: pollera sin atravesar la reposera.

## Portada
Cuadro limpio de P1 (~4 s, `fondo_limpio`, sin burbujas, chip ni logo): el baúl desbordado en el centro, Walter sonriente y Óscar con el mate, todo en la mitad de arriba. No mostrar la playa: quema el remate.
`chica` "Mañana salgo." · `grande` "¿Una mirada?" · `sello` "TALLERES" · acento y sello `#5ce611` · fondo `#0b1220` · velo "11,18,32". Copiar el `portada.json` de `taller-quien-te-hizo-esto` y cambiar `t` y textos.
