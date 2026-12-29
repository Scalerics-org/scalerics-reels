# dist-es-urgente · plan · DISTRIBUIDORAS, dolor + solución (3D real), ~51,0 s estimados

> Construido en 53,3 s (r1): mandan los tiempos de `guion.txt` y los cambios de `NOTAS-constructor.md`.

**De qué trata.** Darío pregunta cuál pallet va primero. "El urgente." Son once, todos con la misma etiqueta roja. El único sin etiqueta es el de Héctor, que dijo "cuando puedas" y juntó telaraña: ya le vendió otro. Parte 2: la tienda pregunta "¿Para qué día?"; no hay botón de urgente ni de "cuando puedas". Graciela, la del urgente urgente, dice viernes; Héctor toma el último lugar del martes. Nico igual lo intenta: "Para ayer." / "Ayer está completo."

- **Producto:** tienda online mayorista con día de entrega y cupo. Qué hace y qué no se promete: `fuentes.md`.
- **Estructura (estimada):** parte 1 21,2 s + cartel 2,3 s + parte 2 24,5 s + cierre 3,0 s = 51,0 s. Parte 2 + cierre = 27,5 s (**54 %**).
- **Si la parte 1 pasa de 22,5 s:** 1) sale la 03 y queda la mirada de Darío al muro; 2) la 08 empieza en "Dijo…" (el pulgar ya dice "ese").
  **Si se alarga la parte 2:** 1) sale el rótulo verde de Q3; 2) la tablet baja a 1,4 s. Tope: 52 s, sin bajar del 51 %.
- **No se tocan:** el muro rojo en el cuadro 0; la pausa antes de "Tranquilo."; el rótulo de plata (≥ 2,2 s); el martes que pasa a "Completo" (≥ 0,8 s quieto); la pausa antes de "Ayer está completo."; la etiqueta en el pecho (≥ 0,9 s).
- **Regla de oro:** nadie está enojado ni se ríe. Todos hacen lo que les pidieron; el problema es la etiqueta.

## Voces (Gemini TTS; tonos completos en `partes/lineas.tsv`)
| id | voz | texto | dónde |
|---|---|---|---|
| 01-dario | Schedar | ¿Cuál va primero, jefe? | P1 y Q2 (mismo audio) |
| 02-ruben | Algenib | El urgente. | P1 |
| 03-dario | Schedar | ¿Cuál de los once? | P1 |
| 04-nico | Fenrir | Este. Es urgente urgente. | P2 |
| 05-ruben | Algenib | ¿Y los otros? | P2 |
| 06-nico | Fenrir | Urgentes normales. | P2 (remate) |
| 07-ruben | Algenib | ¿Y cuál no es urgente? | P3 |
| 08-dario | Schedar | Ese. Dijo: cuando puedas. | P3 (remate) |
| 09-hector | Sadaltager | Rubén, ¿pudiste? | P4 y Q3 (mismo audio) |
| 10-hector | Sadaltager | Tranquilo. Pudo otro. | P4 (remate) |
| 11-nico | Fenrir | ¿Le pongo urgente? | P5 (remate) |
| 12-narrador | Rasalgethi | Una fecha de entrega más tarde. | cartel |
| 13-graciela | Gacrux | ¿Y el botón de urgente? | Q1 |
| 14-hector | Sadaltager | ¿Y cuando puedas? | Q1 |
| 15-graciela | Gacrux | Para el viernes. | Q1c |
| 16-ruben | Algenib | El de hoy. | Q2 |
| 17-ruben | Algenib | Date vuelta. | Q3 |
| 18-hector | Sadaltager | Pudiste. | Q3 |
| 19-nico | Fenrir | Jefe, es urgente. | Q4 |
| 20-ruben | Algenib | ¿Para qué día? | Q4 |
| 21-nico | Fenrir | Para ayer. | Q4 |
| 22-ruben | Algenib | Ayer está completo. | Q4 (remate final) |
| 23-ruben | Algenib | Comentá URGENTE y te mando cómo funciona. | cierre |

23 tomas, 25 líneas oídas. La 02 y la 16 se eligen **juntas**: misma música. La 09 se elige por clara: suena dos veces con sentidos opuestos. En la 04, si "urgente urgente" suena a error de lectura, repetir pidiendo más fuerza en la segunda. En la 08 y la 14 el texto para la voz va sin comillas; la burbuja sí las lleva («cuando puedas»). La 17 lleva filtro de teléfono. "Pudiste." es una sola palabra: elegir por duración y curva que baja. Medir cada toma una sola vez.

## Plano por plano
**El encuadre madre `CAM_0` (P1 = Q2 = Q4, y el cierre un poco más cerca):** cámara a ~2,0 m de alto, mirando apenas hacia abajo, fov ~46. Darío a la izquierda y Rubén a la derecha, de cintura para arriba, en la mitad de abajo; cabezas ≥ 190 px, con ≥ 220 px libres entre los dos, donde después entra Nico. El muro ocupa todo el ancho atrás, entre y 420 y 1150.
**La vereda `CAM_V` (P4 arriba = Q3):** Héctor de frente, tres cuartos, el toldo del súper atrás.
Burbujas ≥ 48 px; chips ≥ 44 px; rótulos ≥ 46 px; interfaz ≥ 44 px, medidos en el cuadro final.

| beat (s) | encuadre y acción | pantalla y capa plana |
|---|---|---|
| **P1** 0-4,4 | `CAM_0`, un poco más cerca, Darío girado a Rubén (2,3) · en la pausa, la cámara retrocede y sube hasta `CAM_0`: aparece otra hilera de pallets (0,8) · 03 (1,3) | "DISTRIBUIDORAS" ~98 px hasta 1,4 s, arriba del muro. Chip "Martes, 8:00.". "URGENTE" legible en ≥ 4 pallets (≥ 60 px) |
| **P2** 4,4-9,4 | Nico entra entre los dos · inserto: la mano pega la segunda etiqueta, ¡paf! (0,7) · plano a dos, Rubén y Nico, el pallet de Graciela al lado con las dos etiquetas (3,4) | "URGENTE" ×2 ≥ 150 px en el inserto. "ROTISERÍA GRACIELA" ≥ 60 px |
| **P3** 9,4-13,2 | Medio de Rubén, 07 (1,4) · Darío señala con el pulgar (0,4) · corte al fondo: el pallet solo, con push-in lento; la 08 suena encima (2,0) | Cartón "SÚPER HÉCTOR" ≥ 90 px y "Entró el lunes pasado" ≥ 50 px. Nada más |
| **P4** 13,2-18,2 | Partida: Héctor arriba (`CAM_V`), Rubén abajo, de tres cuartos, con el pallet atrás. Misma cámara las dos frases y la pausa | Burbujas de Héctor en su mitad. En la pausa, nada |
| **P5** 18,2-21,2 | Medio: Rubén y Darío a los lados del pallet, quietos; Nico asoma por el costado con la etiqueta en la punta de los dedos (3,0) | Rótulo rojo apagado abajo, los dos renglones juntos desde el corte; "$ 36.000" y "$ 108.000" ≥ 110 px |
| **Cartel** 21,2-23,5 | - | "Una fecha" / "de entrega" / "más tarde…" |
| **Q1** 23,5-26,6 | Partida: Graciela arriba, Héctor abajo, la misma pose, buscando con el dedo | Chip "Lunes, 18:00." |
| **Q1c** 26,6-31,4 | Celular a pantalla llena: la pregunta y los renglones ya puestos (1,0) · toque en viernes con la 15 y tilde (1,3) · barrido a la de Héctor (0,3) · toque en martes, tilde, "Completo" (2,2) | "¿Para qué día?" ≥ 120 px. Renglones de ≥ 210 px de alto: día ≥ 84 px, lugares ≥ 52 px |
| **Q2** 31,4-36,4 | `CAM_0` idéntico (3,0) · tablet a pantalla llena (2,0) | Carteles colgados: "HOY" ≥ 110 px, los otros ≥ 50. Tablet: "HOY 4" ≥ 240 px |
| **Q3** 36,4-41,2 | `CAM_V`: Héctor en primer plano, atrás el Ruso ya entrando con la zorra (2,4) · gira y mira el pallet (0,9) · plano a dos, Héctor y el pallet, 18 (1,5) | Chip "Súper Héctor, 10:30.". Rótulo verde abajo |
| **Q4** 41,2-48,0 | `CAM_0` idéntico: Nico entra en el hueco del medio, 19 y 20 (2,4) · medio de Nico, 21 (0,9) · medio de Rubén: mira la tablet, pausa y 22 (2,3) · medio de Nico: la etiqueta ya está en el pecho; baja los ojos (1,2) | Chip "Miércoles, 8:00.". "VIERNES" ≥ 110 px |
| **Cierre** 48,0-51,0 | Rubén a cámara; push-in suave. Atrás, Nico bajo el cartel "VIERNES", quieto | Tarjeta del guion |

**Prueba sin sonido:** todo dice URGENTE → uno dice URGENTE dos veces → uno no dice nada y tiene telaraña → "Pudo otro.", $ 36.000 → un celular pregunta para qué día → carteles por día, cuatro pallets → Héctor se da vuelta y está → "Para ayer." / "Ayer está completo." → Nico con VIERNES en el pecho.

## Objetos 3D
**Base: copia de `reels/dist-quien-firmo`** (`partes/src/01` a `08`, `personajes.js` y los scripts `mk.sh`, `pk.sh`, `snap.sh`, `full.sh`, `paso10.sh`). Los números de línea son de su `assets/tres.js`, que se arma con `mk.sh`: editar siempre `partes/src/`.
- **Ya está en la base:**
  - El depósito `DEP`: `partes/src/02-lugares.js` (después de `crearRack`); `crearPallet` 143, `crearRack` 187.
  - El pallet con film (`PALLET`, `filmT`) y el cartón "SÚPER HÉCTOR" (`cartonT`, `CARTON`): ~583-594.
  - El Súper Héctor (`SUPER`) 268; `CAM_V` 911; el camión 337; la zorra 385.
  - Celular a pantalla llena (`celT`, `CELU`) 641; `marco` 647; el toque (`pulsoV`) y `txt`, justo antes; la mano `crearManoToque` 616; `crearManoEmpuja` 571.
  - Pantalla partida (scissor) ~1103 y su costura (`COSTURA`); el mate 602.
  - Nico 732, el Ruso 733, Rubén 734, Héctor 735.
- **Traer:**
  - **Darío:** `ELENCO.dario` de `dist-una-caja/assets/personajes.js` 98; la gorra, `dist-armado/assets/tres.js` 821-832; crearlo con el `mkP` de la base. Poses de referencia: `poseDario` de `dist-inventario/assets/tres.js` 1247.
  - **La tablet:** `dist-armado/assets/tres.js` 752-754 (`TAB`, `tablet`), `tabletEnBrazo` 1530 y la cabecera de `dibujarTab` 984.
  - **Graciela y su fachada:** `dist-una-caja/assets/tres.js` 631-632 (con el arreglo del delantal), `crearLocal` 162 y `L_GRA` 175. Ponerla en x = 140, lejos del depósito y de la calle.
- **Sacar:** el garabato, los remitos, las vacaciones, la carpeta, Lucía, la foto, la mesa y el monitor.
- **Nuevo, poco:**
  - **La etiqueta:** plano de 0,62 × 0,24 m con un lienzo: rojo `#c7655b`, letras crema Lexend 900, borde crema, un poco torcida (ángulo fijo por pallet). Variantes: "URGENTE", y en verde con letras navy "HOY" y "VIERNES". La del pecho de Nico, a 0,30 m, hija de su cuerpo y curvada apenas para no atravesar la remera.
  - **El muro:** 11 pallets en tres hileras escalonadas (atrás, más altos). Cajas **crema**, no kraft: el rojo apagado casi no contrasta con el kraft. Una sola malla de caja instanciada y `fusionar`; las etiquetas, aparte.
  - **La telaraña:** un lienzo transparente con hilos crema, del pallet a la columna; el polvo, un velo crema al 25 % sobre el film.
  - **Las filas de la parte 2:** cuatro carriles pintados en el piso y cuatro carteles colgados, navy con letras crema; "HOY", verde.
- **Continuidad:** el pallet de Héctor no se ve en P1 (tapado por el muro, atrás a la derecha). En Q2 es el primero de la fila de HOY, con el mismo cartón, sin polvo. En Q4 la fila de HOY tiene tres pallets: es miércoles. La tablet la lleva Darío en Q2; en Q4 la tiene Rubén en la otra mano.

## Fondo y paleta
`dist-quien-firmo` fue pared crema con piso gris; `dist-una-caja`, playa navy claro con el camión crema. Este va al revés: **paredes y racks navy medio `#1f3254`, piso crema `#efeee5` y cajas crema**, con la mancha roja apagada en el medio. En la parte 2 el rojo desaparece y quedan el piso crema a la vista y el verde de HOY: el cambio se ve de lejos. Rubén y Nico se separan de la pared navy con contraluz; la remera verde de Nico ayuda.
Ámbar no hay. Verde solo en la parte 2. Recurso principal: el mismo encuadre, lleno y ordenado.

## Sonido
La música se corta en la pausa de P4 y en la de Q4.
| acción | SFX |
|---|---|
| **¡Paf!**, la etiqueta (P2 y Q4, **el mismo**) | `bsb-palmada.wav` corta (`dist-sidra`), con `bsb-cinta.wav` (`dist-armado`) 0,2 s antes |
| Nico entra corriendo / Darío | `paso-0..4.wav` (`dist-una-caja`) |
| El celular de Rubén / rótulo de plata / fin de P5 | `vibra.wav` / `glitch-1.mp3` / `stinger.wav` |
| Toque / tilde / el martes que se apaga | `click-soft.mp3` / `cero.mp3` / `k-tick-1.wav` |
| La zorra / vereda | `bsb-rueditas.wav` / `calle-tramo.wav`, muy bajo |
| Mate / cortes | `sorbo.wav` / `whoosh-short.mp3` |

## Riesgos para construcción
- **Que URGENTE se lea en el cuadro 0 a tamaño de celular.** Es lo primero que hay que probar. Los pallets de adelante, a ≤ 4,5 m de cámara; los de atrás alcanza con que sean manchas rojas. Los personajes no pueden tapar más de dos etiquetas de adelante.
- **11 pallets en SwiftShader:** instanciar y fusionar antes de iluminar. Sin film transparente en los del muro; solo en el de Héctor.
- El rótulo rojo de plata y las etiquetas rojas conviven en P5: en ese plano, solo la etiqueta que trae Nico.
- **Que se entienda que el de Héctor está olvidado:** aire alrededor, luz propia y la telaraña grande. Si la telaraña se ve como un error, sale, y quedan el polvo y el cartón.
- La mano pegando la etiqueta: inserto cerrado, sin brazo largo. En Q4 **no se muestra** a Rubén pegándola: el ¡paf! suena en el corte.
- Q1c es lo más cargado: cuatro renglones y nada más. Sin carrito, sin menú.
- Rubén con el mate en una mano y la tablet en la otra (Q4): probar que no se crucen. Si no entra, la tablet la sostiene Darío y Rubén la mira.
- El texto en pantalla dice "Completo" para el martes; el miércoles nadie lo explica.
- Héctor aparece en P4, Q1 y Q3 en la misma vereda: misma ropa y luz de tardecita solo en Q1.

## Portada
Cuadro limpio de P1 (~2,2 s, `fondo_limpio`, sin rubro, burbujas ni logo): Darío y Rubén adelante, el muro de etiquetas atrás, en la mitad de arriba.
`chica` "Son todos urgentes." · `grande` "¿Cuál va primero?" · `sello` "DISTRIBUIDORAS" · acento y sello `#5ce611` · fondo `#0b1220` · velo "11,18,32". Copiar el `portada.json` de `dist-quien-firmo` y cambiar `t` y los textos.
No mostrar el pallet con telaraña: quema el remate.
