# taller-mas-o-menos · plan · TALLERES MECÁNICOS, dolor + solución (3D real), 51,5 s (construido)
> **Construido (27-12):** los tiempos por plano, los encuadres y los textos finales están en NOTAS-constructor.md y guion.txt; la tabla "Plano por plano" es la estimación original.

**De qué trata.** Walter pregunta cuánto sale la correa y Óscar busca el precio en el techo: "Y… más o menos… doce mil.". La lista era de 2021 y la bomba de agua no la contó:
son $ 18.300. "Te dije más o menos." / "Sí. Yo entendí menos." Cobra 12.000 y le quedan $ 100 por 4 horas. Parte 2: el número sale de la tablet, itemizado, y es el mismo a la
mañana y a la tarde.

- **Producto:** presupuestador a medida. Qué hace y qué no se promete: `fuentes.md`.
- **Estructura:** parte 1 22,9 s + cartel 2,2 s + parte 2 23,2 s + cierre 3,2 s = 51,5 s. Parte 2 + cierre = 26,4 s (**51 %**).
- **Si la parte 1 pasa de 21 s:** 1) el inserto de la lista baja a 1,2 s; 2) sale el "Jefe," de la 07 (en las dos partes); 3) sale el ", Óscar" de la 06.
  **Si se alarga la parte 2:** 1) el celular baja a 2,5 s; 2) sale la 17 "Eso entendí.". Tope: 52 s.
- **No se tocan:** que Walter mire el techo antes de hablar en la 03; los tres mirando arriba en la 05; la pausa de 0,5 s antes de "Yo entendí menos."; el rótulo de
  los $ 100 (≥ 2,2 s); la tablet de Q1 (≥ 2,4 s); la pausa de 0,5 s antes de "Yo no leo nada.".
- **Regla de oro:** en el techo **no hay nada** y nadie lo explica. Todos miran **el mismo punto**, arriba a la derecha del cuadro.
- **Nadie queda mal:** Walter aceptó un precio y lo paga. Óscar hizo bien el trabajo y respeta lo que dijo.
- **Base 3D: copia de `reels/taller-hoy-paso`** (taller, hatchback de Walter, atril con tablet, celular a pantalla llena, `crearManoToque`, rótulos, `personajes.js` más
  nuevo con las bocas de perfil corregidas, `./mk.sh`, `paso10.sh`). **Sacar:** Graciela y su auto, `MUEBLE` (repasador, campera, planta, telaraña), paraguas, lluvia, las
  caminatas por la vereda, la entrada del auto en Q4 y Walter al volante. La cámara deja de mirar al portón: mira hacia la pared del banco.

## Voces (Gemini TTS; para `partes/lineas.tsv`)
| id | quién | voz | texto | dónde | tono |
|---|---|---|---|---|---|
| 01-walter | Walter | Umbriel | ¿Cuánto me sale la correa? | P1 y Q1 (mismo audio) | directo, amable |
| 02-oscar | Óscar | Charon | Y… más o menos… | P1 y Q5 (mismo audio) | estirado, pensando, queda en el aire |
| 03-walter | Walter | Umbriel | ¿Está escrito ahí? | P1 y Q1 (mismo audio) | curiosidad sincera, cero burla |
| 04-oscar | Óscar | Charon | Doce mil. | P1 | como quien lo acaba de leer |
| 05-maxi | Maxi | Puck | Yo leo quince. | P1 | serio, aporta un dato |
| 06-walter | Walter | Umbriel | Leés mejor vos, Óscar. | P1 | contento, elogio de verdad; le-ÉS |
| 07-maxi | Maxi | Puck | ¿Y la bomba de agua? | P2 y Q3 (mismo audio) | pregunta de trabajo |
| 08-oscar | Óscar | Charon | Esa no la vi. | P2 | bajito, se da cuenta |
| 09-oscar | Óscar | Charon | Son dieciocho mil trescientos. | P3 y Q4 (mismo audio) | neutro, claro: sirve para los dos momentos |
| 10-walter | Walter | Umbriel | ¿No eran doce? | P3 | sorprendido, sin enojo |
| 11-oscar | Óscar | Charon | Te dije más o menos. | P3 | se defiende, amable |
| 12-walter | Walter | Umbriel | Sí. Yo entendí menos. | P3 | comprensivo; el peso en "menos" |
| 13-oscar | Óscar | Charon | Cien pesos. | P4 | seco, mirando el billete |
| 14-maxi | Maxi | Puck | ¿Más o menos? | P4 | inocente |
| 15-oscar | Óscar | Charon | Justos. | P4 y Q4 (mismo audio) | firme, corto; neutro, sin amargura |
| 16-narrador | Narrador | Rasalgethi | Un presupuestador más tarde. | cartel | caricaturesco |
| 17-walter | Walter | Umbriel | Eso entendí. | Q4 | conforme |
| 18-oscar | Óscar | Charon | Y… dieciocho mil trescientos. | Q1 | arranca como la 02 y cae seguro en el número |
| 19-oscar | Óscar | Charon | No. Acá. | Q1 | tranquilo; a-CÁ |
| 20-oscar | Óscar | Charon | Esa sí la vi. | Q3 | orgulloso; el peso en "sí" |
| 21-walter | Walter | Umbriel | ¿Más o menos? | Q4 | lo prueba, serio |
| 22-maxi | Maxi | Puck | Jefe, ¿y mi aumento? | Q5 | aprovecha el momento |
| 23-maxi | Maxi | Puck | Yo no leo nada. | Q5 (remate) | serio, igual que la 05 |
| 24-oscar | Óscar | Charon | Comentá PRECIO y te mando cómo funciona para tu taller. | cierre | a cámara, cálido |

Cierre de tono de siempre: "Uruguayo de Montevideo, acento rioplatense, voz de persona común, no de locutor. Natural.".
Las que se repiten (01, 02, 03, 07, 09, 15) se eligen por claras. La 02 necesita los puntos suspensivos: si cierra la frase, regenerarla.

## Plano por plano
**El encuadre madre (P1 = Q1 = Q5):** cámara baja (~1,1 m), apenas contrapicada, mirando a la pared del banco. El auto a la izquierda con el capó abierto; Walter; Óscar a
la derecha y Maxi un paso atrás, en el hueco del medio, de tres cuartos y **de cintura para arriba** (cabezas ≥ 200 px). Aire arriba para que se lea la mirada, con el techo y la lámpara asomando.
Burbujas y chips ≥ 44 px; rótulos ≥ 46 px; interfaz ≥ 44 px y el total ≥ 110 px, medidos en el cuadro final.

| beat (s) | encuadre y acción | pantalla y capa plana |
|---|---|---|
| **P1** 0-8,1 | Encuadre madre. Óscar con el trapo; sube la cabeza en la 02. Corte a dos en la 03 (Walter sube la vista). Vuelta a los tres en la 05, push-in suave. Medio de Walter en la 06 | "TALLERES MECÁNICOS" ≥ 130 px hasta 1,5 s. Chip "Lunes, 9:00.". Etiqueta "Correa de distribución" de 1,5 a 3,2 |
| **P2** 8,1-12,1 | Inserto: la hoja de 2021 en la pared y la boleta que cae encima (1,5 s). Medio de Maxi con la bomba. Medio de Óscar: techo, no la encuentra | Chip "Lunes, 14:00.". "2021" y los dos precios ≥ 80 px |
| **P3** 12,1-18,0 | A dos, de perfil tres cuartos, capó cerrado. Primer plano de Óscar en la 11, corte a Walter en la pausa | Chip "Lunes, 17:30.". Burbuja "Yo entendí menos." ≥ 80 px |
| **P4** 18,0-21,0 | A dos, Óscar y Maxi; el billete en primer término. Óscar a cámara en la 15 | Rótulo rojo apagado, "$ 100" ≥ 110 px |
| **Cartel** 21,0-23,2 | - | Time card verde. "presupuestador" es largo: que entre en una línea |
| **Q1** 23,2-31,1 | Encuadre madre. Inserto de la tablet 2,6 s: toque 0,5 · filas de a una 1,1 · total 1,0. Vuelta: Walter mira el techo solo; Óscar gira la tablet | La pantalla del guion. "Total $ 18.300" es lo más grande |
| **Q2** 31,1-34,1 | Celular a pantalla llena, sin mano; un pulso verde marca el toque a los 1,9 s | Las cuatro filas ya puestas; solo cambian [Aprobar] → "Aprobado ✓ 9:02" |
| **Q3** 34,1-36,8 | Igual que P2: Maxi con la bomba; Óscar señala el atril | Chip "14:00.". La fila de la bomba en verde |
| **Q4** 36,8-42,2 | Igual que P3. Pausa a dos en la 21. Medio de Walter en la 17 | Chip "17:30.". Rótulo verde, "$ 6.400" ≥ 110 px |
| **Q5** 42,2-47,0 | Encuadre madre, capó cerrado. Óscar sube la vista en la 02; en la pausa la suben Walter y Maxi, uno después del otro. Queda quieto 0,5 s al final | Burbuja "Yo no leo nada." ≥ 90 px |
| **Cierre** 47,0-50,0 | Óscar a cámara, manos vacías; push-in suave | Tarjeta "Comentá" / "PRECIO" |

**Prueba sin sonido:** tres personas leen el techo → "2021" contra la boleta de hoy → "¿No eran doce?" / "Yo entendí menos." → 4 horas, $ 100 → las filas que suman solas →
"No. Acá." → 4 horas, $ 6.400 → los tres otra vez mirando el techo: "Yo no leo nada.".

## Objetos 3D
- **Reusar:** taller, hatchback, atril, tablet, celular, los tres personajes. `crearBillete` de `personajes.js` dice "200": agregarle el valor como parámetro y usar "100"
  (genérico, sin copiar el billete real).
- **Nuevo, poco:** bomba de agua (cuerpo gris metálico, polea dentada adelante y rotor de paletas atrás, 14-16 cm: que se lea pieza de motor y no engranaje suelto); hoja "LISTA DE
  PRECIOS 2021" amarillenta, clavada, con marca de mate; boleta de hoy (`crearTarjeta`); trapo en las manos de Óscar (copiar `trapoT` de `taller-el-rayon/assets/tres.js`, línea 668).
- **Mirada al techo:** `cabeza.asiente` negativo (probar signo) más las pupilas arriba. El cuello no puede atravesar el pelo ni la gorra; mirarlo de frente y de tres cuartos.
- **Manos:** Óscar tiene el trapo en P1 y la tablet en Q1. **El pago no se ve.** Walter lleva el celular fijo en la mano en Q4.
- **Continuidad:** capó abierto en P1, P2, Q1 y Q3; cerrado en P3, P4, Q4 y Q5. La hoja de 2021 aparece por primera vez en el inserto (P2) y no está en P1, P3, P4 ni en la parte 2. La tablet, solo en la parte 2.

## Fondo y paleta
Invertido respecto de `taller-hoy-paso` y `taller-el-ruido` (crema arriba, zócalo navy): **pared navy `#16243d` arriba y zócalo crema alto, hasta 1,45 m**, con la guarda verde en la unión.
Las caras se recortan contra navy y los mamelucos contra crema. Techo claro y liso, con las vigas navy. Verde `#5ce611` en la interfaz, el total y los tildes; rojo apagado solo
en el rótulo de P4. Hora del día por la luz: fresca a las 9, cálida a las 17:30.

## Sonido
La música se corta en la pausa de P3 y en la de Q5. `gen` = `taller-hoy-paso/assets/sfx`; `ruido` = `taller-el-ruido/assets/sfx`.
| acción | SFX |
|---|---|
| Cabeza que sube al techo (P1, P2, Q5) | un tic corto y siempre igual, `k-tick-1.wav` (gen): es la firma del gesto |
| Hoja / boleta que cae | `papel.wav` / `k-book_place_1.wav` (ruido) |
| Bomba de agua en la mano | `k-metal-click.wav` (ruido) |
| Rótulo de los $ 100 / Óscar a cámara | `glitch-1.mp3` (ruido) / `stinger.wav` (gen) |
| Filas de la tablet / total | `pop.mp3` por fila / `cero.mp3` (gen) |
| Presupuesto que llega / Aprobar | `notification.mp3` / `click-soft.mp3` (gen) |
| Cortes de cámara / ambiente | `whoosh-short.mp3` / `calle-tramo.wav` bajo (gen) |

## Riesgos para construcción
- Todo depende de que se lea **"mira el techo"** y no "tiene los ojos en blanco". Es lo primero que hay que probar, con un snapshot de los tres.
- Que nadie tape a nadie: Maxi atrás, en el hueco entre Walter y Óscar.
- La cuenta de P4 tiene que entenderse en 2,4 s: dos líneas y "$ 100" gigante. No agregar la diferencia de $ 6.300.
- Q1 tiene cuatro filas y un total: si no entra a ≥ 44 px, "Refrigerante" se queda y sale el "4 h" de la mano de obra.
- La 02 en Q5 tiene la boca de P1: copiar el mismo lipsync.

## Portada
Cuadro limpio de P1 (~6,0 s, `fondo_limpio`, sin gancho, burbujas ni logo): los tres mirando el techo, en la mitad de arriba.
`chica` "El precio, a ojo." · `grande` "¿Más o menos?" · `sello` "TALLERES" · acento y sello `#5ce611` · fondo `#0b1220` · velo "11,18,32".
