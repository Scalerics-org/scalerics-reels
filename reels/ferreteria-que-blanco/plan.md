<!-- Al día con la r1 (27-12): los segundos de la tabla son los estimados del guionista; los reales están en guion.txt y NOTAS-constructor.md -->
# ferreteria-que-blanco · plan · FERRETERÍAS, dolor + solución (3D real), ~51,6 s estimados

**De qué trata.** Susana quiere "más del blanco": "El del living." Hay catorce y nadie anotó cuál era. Cinco litros de prueba después, la pared tiene cinco parches de colores, y
Graciela quiere una igual. "¿Qué blancos son?" / "Blanco pared." Parte 2: el color quedó guardado como "Susana · Living", sale a la primera, y Graciela se lleva el mismo.

- **Producto:** ficha de colores por cliente, a medida. Qué hace y qué no se promete: `fuentes.md`.
- **Estructura:** parte 1 21,6 s + cartel 2,4 s + parte 2 24,4 s + cierre 3,2 s = 51,6 s. Parte 2 + cierre = 27,6 s (**53 %**).
- **Si se alarga la parte 1:** 1) salen los litros 3 y 4 como cortes (aparecen los tres parches juntos en "Litro 5"); 2) el inserto del living de P1 baja a 0,5 s; 3) sale el "Gustavo," de la 09.
  **Si se alarga la parte 2:** 1) sale "Cuatro litros, en setiembre." (se lee en la ficha); 2) sale la 13 "¿Para dónde es?". Tope: 52 s.
- **No se tocan:** la pausa antes de "Pistacho."; la pausa de 0,8 s antes del "Blanco pared." de Gustavo; la foto de Graciela (≥ 1,1 s); la ficha de Q2 (≥ 2,4 s); la pausa
  antes de "Le cambio el nombre."; el cambio de nombre en la ficha (≥ 1,2 s).
- **Frase plantada:** "El del living." En P1 la dice Susana y no sirve; en Q2, el mismo audio, es la búsqueda; en Q4 la dice Gustavo y es la respuesta profesional.
- **Base 3D: copia de `reels/ferreteria-cosito`** (mostrador, tablet en atril, Gustavo y Susana, rótulos, globos, `foto()`, scripts y mezcla). El living sale de
  `reels/corralon-falta-una` (sillón, puf, lámpara). **Sacar:** Nahuel, consultorio, dentista, gavetas, flotadores, libreta.

## Voces (Gemini TTS; para `partes/lineas.tsv`)
| id | quién | voz | texto | dónde | tono |
|---|---|---|---|---|---|
| 01-susana | Susana | Vindemiatrix | Gustavo, dame más del blanco. | P1 y Q2 (mismo audio) | de confianza, apurada, segura |
| 02-gustavo | Gustavo | Alnilam | ¿Qué blanco? | P1 y Q2 (mismo audio) | neutro, de trabajo: sirve para los dos momentos |
| 03-susana | Susana | Vindemiatrix | El del living. | P1 y Q2 (mismo audio) | da un dato preciso, sin dudar |
| 04-gustavo | Gustavo | Alnilam | ¿Tiza, leche o novia? | P1 | profesional, como un menú |
| 05-susana | Susana | Vindemiatrix | Blanco pared. | P1 y Q2 (mismo audio) | muy seria, decidida, amable |
| 06-susana | Susana | Vindemiatrix | Rosado. | P2 | informa, sin enojo |
| 07-gustavo | Gustavo | Alnilam | Blanco. | P2, dos veces (mismo audio) | firme, seco |
| 08-susana | Susana | Vindemiatrix | Celeste. | P2 | igual que la 06 |
| 09-graciela | Graciela | Gacrux | Gustavo, quiero la pared de Susana. | P3 y Q4 (mismo audio) | encantada, antojada |
| 10-susana | Susana | Vindemiatrix | ¿Y ese? | P2 | curiosidad sincera |
| 11-gustavo | Gustavo | Alnilam | Pistacho. | P2 (remate) | bajito, se rinde con dignidad |
| 12-graciela | Graciela | Gacrux | ¿Qué blancos son? | P3 | lista para anotar |
| 13-gustavo | Gustavo | Alnilam | Blanco pared. | P3 (remate) | derrotado, sin convicción |
| 14-narrador | Narrador | Rasalgethi | Un archivo de colores más tarde. | cartel | caricaturesco |
| 15-gustavo | Gustavo | Alnilam | ¿Para dónde es? | Q1 | de rutina |
| 16-susana | Susana | Vindemiatrix | Para el living. | Q1 | simpática |
| 17-gustavo | Gustavo | Alnilam | Blanco tiza. Cuatro litros, en setiembre. | Q2 | leyendo, cómodo; se-TIEM-bre, sin "p" |
| 18-susana | Susana | Vindemiatrix | ¿Dónde era? | Q3 | buscando en la pared |
| 19-gustavo | Gustavo | Alnilam | Ahí. | Q3 | orgulloso, corto |
| 20-susana | Susana | Vindemiatrix | ¿Dónde? | Q3 | más intrigada que la 18 |
| 21-graciela | Graciela | Gacrux | ¿Qué blanco es? | Q4 | igual que la 12 |
| 22-gustavo | Gustavo | Alnilam | El del living. | Q4 | experto, seguro |
| 23-graciela | Graciela | Gacrux | ¿Sirve para el dormitorio? | Q4 | preocupada de verdad |
| 24-gustavo | Gustavo | Alnilam | Le cambio el nombre. | Q4 (remate final) | serio, servicial, resolviendo |
| 25-gustavo | Gustavo | Alnilam | Comentá COLOR y te mando cómo funciona para tu ferretería. | cierre | a cámara, cálido |

25 tomas. Cierre de tono de siempre: "Uruguayo de Montevideo, acento rioplatense, voz de persona común, no de locutor. Natural." (en femenino para Susana y Graciela).
Las de una palabra (06, 07, 08, 11, 19, 20) suelen salir raras solas: elegirlas por claras y secas. 01, 02, 03, 05 y 09 se escuchan dos veces.

## Plano por plano
Burbujas ≥ 48 px; chips ≥ 44 px; rótulos ≥ 46 px; tablet ≥ 44 px y el dato clave ≥ 80 px, medidos en el cuadro final. Una burbuja por vez.

| beat (s) | encuadre y acción | pantalla y capa plana |
|---|---|---|
| **P1** 0-7,4 | **1)** Cuadro 0, encuadre madre: 3/4 del mostrador, Susana en primer término a la izquierda con el tarro en alto (≥ 25 % del ancho), Gustavo a la derecha, el estante de blancos llena el fondo. **2)** Gustavo gira al estante, push-in. **3)** Medio de Susana. **4)** Inserto del living con el cuadrado gris. **5)** Gustavo con las tres tapas en abanico. **6)** Primer plano de Susana | "FERRETERÍAS" ≥ 130 px hasta 1,5 s. Chip "Diciembre.". Rótulo "14 blancos" (0,9 s). Nombres en las tapas ≥ 60 px |
| **P2** 7,4-15,6 | **Un solo encuadre fijo**, frontal: la pared llena el ancho, Susana en el borde izquierdo y Gustavo en el derecho, de cintura para arriba. Los parches entran por corte + pop: L1 1,7 s · L2 1,6 s · L3 y L4 0,45 s cada uno · L5 2,0 s. Al final, los dos de espaldas (2,0 s) | Contador "Litro 1…5" ≥ 90 px. Burbuja "Pistacho." ≥ 90 px. Rótulo rojo apagado en dos tiempos, 1 s cada uno |
| **P3** 15,6-21,6 | **1)** Encuadre madre, Graciela en el lugar de Susana, el celular en alto. **2)** Inserto de la foto ≥ 70 % del ancho. **3)** Medio de Gustavo: foto, tarros, "Blanco pared.". **4)** Push-in, a cámara | Chip "A la semana siguiente.". Nada en la pausa. "Colores anotados: 0" ≥ 80 px |
| **Cartel** 21,6-24 | - | Time card verde, tres renglones |
| **Q1** 24-27,8 | Encuadre madre con la tablet. Inserto 2,2 s: filas de a una; la etiqueta se pega en el tarro | Chip "Setiembre.". "SUSANA · LIVING" es lo más grande |
| **Q2** 27,8-35,3 | Encuadre madre; mismos planos 1, 2 y 3 de P1 más cortos. Inserto 2,6 s. Medio a dos en la 05 | Chip "Diciembre.". "Living" ≥ 100 px. Rótulo verde "Buscás por cliente y ambiente" |
| **Q3** 35,3-40 | Inserto del tarro de 1 litro (1,2 s). El encuadre fijo de P2, con la pared de un solo color; Susana se acerca hasta casi tocarla con la nariz | Rótulo verde "La misma fórmula" / "y el paño entero" (todo el plano) |
| **Q4** 40-48,4 | Igual que P3. La foto, 0,6 s. Medio de Gustavo con la tablet en la 22. Plano a dos, quieto, en la 23 y la pausa. Inserto del cambio de nombre 1,3 s | "Nueva ficha", "Copiada de: Susana · Living" (fija); el campo vacío se escribe "Graciela / Dormitorio" ≥ 90 px. La de Susana no se pisa |
| **Cierre** 48,4-51,6 | Gustavo a cámara, el tarro etiquetado al lado; push-in suave | Tarjeta "Comentá" / "COLOR" |

**Prueba sin sonido:** tarro sin nombre contra catorce blancos → "Blanco." frente a un parche rosado → "Pistacho." → la vecina con la foto → "Colores anotados: 0" → "Susana · Living"
en la tablet → la pared sin parche → una ficha nueva dice "Graciela · Dormitorio".

## Personajes (3)
Gustavo y Susana, iguales a `ferreteria-cosito`, sin cambios. Graciela, `ELENCO.clienta`. Susana y Graciela no comparten plano salvo por la foto.

## Objetos 3D
- **Estante de blancos:** 14 tarros (2 filas de 7) con la tapa hacia cámara, pintada de su color. Cilindros instanciados y una textura chica por tapa.
- **Tarro de Susana:** ~20 cm, metal crema, chorreado de pintura seca. Dos versiones: sin etiqueta (P1) y con etiqueta "SUSANA · LIVING" (Q1, Q2). Otro de 1 litro y el de Graciela.
- **Tres tapas en abanico** en la mano de Gustavo, con el nombre escrito.
- **Pared del living:** un plano con textura por estado (revoque gris; 1 a 5 parches; pareja). Parches de ~45 × 45 cm, con borde de rodillo irregular, en tablero: 3 arriba y 2
  abajo, el primero tapando el revoque. Dos marcos navy finos aparecen solo en la foto.
- **Rodillo** con mango verde. **La foto del celular** se renderiza con `foto()` desde la misma escena, sin logo de ninguna red.
- **Continuidad:** en la parte 1 no hay tablet. El estante es el mismo en todo el reel. Q3 sin marcos ni restos de parches.

## Fondo, paleta y los blancos
Los últimos de ferretería y taller fueron crema (cosito) y navy con zócalo crema (mas-o-menos). Este va **partido: el rincón de pinturas en navy claro `#16243d`**, para que las tapas
blancas brillen, y **el living entero en el crema tiza de la pared**, con sillón navy. Verde `#5ce611` en la interfaz, las etiquetas y el rodillo; rojo apagado `#c7655b` solo en los rótulos.
Los parches son la única excepción a la paleta y hay que **exagerarlos** para que sobrevivan a la compresión:

| | nombre en pantalla | color |
|---|---|---|
| La pared (la buena) | Blanco tiza | `#efeee5` |
| Litro 1 | Blanco novia | rosado `#f2b8b5` |
| Litro 2 | Blanco hielo | celeste `#a9cdec` |
| Litro 3 | (tapa sin leer) | manteca `#f3dc93` |
| Litro 4 | (tapa sin leer) | lila `#cdb9e6` |
| Litro 5 | (tapa sin leer) | pistacho `#b5dc8c` |

Material mate y luz pareja sobre la pared, sin tono cálido que los iguale. Prueba: el cuadro de los cinco parches a 270 px de ancho y JPG al 40 %; se tienen que contar cinco.

## Sonido
Casi todo está en `ferreteria-cosito/assets/sfx`. La música se corta en la pausa de P3 y en la de Q4.
| acción | SFX |
|---|---|
| Tarro al mostrador / tapas | `k-metal-medio-1.wav` / `k-metal-liviano-2.wav` |
| Cada parche | **FALTA: pasada de rodillo real, CC0** (si no aparece, `k-cloth_1.wav`) + `pop.mp3` |
| "Pistacho." | silencio y `k-tick-1.wav` |
| Foto / tecleo / guardar | `bsb-foto.wav` / `bsb-teclas.wav` / `cero.mp3` |
| Etiqueta que sale | `bsb-impresora.wav` (`tienda-cambio`) |
| Cortes / rótulos / a cámara | `whoosh-short.mp3` / `pop.mp3` / `stinger.wav` |
| Ambiente | `calle-tramo.wav` bajo en la ferretería; living casi mudo |

## Riesgos para construcción
- Que se vean **cinco colores distintos** en el celular: es lo primero que hay que probar.
- Las tapas del estante, al revés: tienen que leerse todas como "blancos". Tonos suaves ahí, exagerados solo en la pared. Las del abanico, intermedias.
- Que la foto de Graciela se lea como **arte moderno** y no como pared rota: marcos, Susana orgullosa y el tablero bien alineado.
- "Quiero la pared de Susana." es el mismo audio con dos fotos opuestas: la foto tiene que entrar antes de que termine la frase.
- Q3 no es una promesa de retoque invisible: el rótulo "La misma fórmula / y el paño entero" está en pantalla todo el plano.

## Portada
Cuadro limpio de P2 (~14 s, `fondo_limpio`, sin rótulos ni burbujas): la pared con los cinco parches, Susana y Gustavo de frente a los costados, en la mitad de arriba.
`chica` "Cinco litros después." · `grande` "¿Qué blanco?" · `sello` "FERRETERÍAS" · acento y sello `#5ce611` · fondo `#0b1220` · velo "11,18,32".
