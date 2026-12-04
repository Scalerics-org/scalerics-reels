# gym-prueba · revisión de arte r1 (QA visual independiente sobre renders/gym-prueba-final.mp4, 45,37 s)

Material (todo en `renders/qa-arte-r1/`): cuadros cada 0,25 s (`f/tSS.ss.png`), hojas de contacto con el segundo
(`hoja01-16.png`, 3 s cada una), cuadros a tamaño completo (`full/t<seg>.png`) y en pares (`p_<a>_<b>.png`), cuadro por
cuadro a 30 fps ±0,3 s en los 22 cortes y transiciones (`cortes/c_<seg>.png`, agrupados en `cortes/v_a…v_d.png`), tiras y
recortes puntuales (`s_*.png`, `z_*.png`). Cortes detectados (scene > 0,25): 1,13 · 2,23 · 4,43 · 5,97 · 7,03 · 9,53 ·
13,87 · 17,03 · 18,0 · (iris 20,47-20,64) · 22,40 · 23,90 · 24,78-25,10 · 27,07 · 28,83 · 30,03 · 33,53 · 36,03 ·
39,43 · 40,17 · 43,77.

Veredicto: **no se entrega así**. 4 defectos de gravedad alta (la botella metida en la cara de Flor, la nariz de Mauro
atravesando la cara de Graciela en el remate, la cara de Vera con el flequillo encima de los ojos en sus primeros planos
y el cierre, y "Gomería, buenas." que sin sonido parece dicho por Mauro), 12 medios y 9 bajos.

Lo que sí está bien: "GIMNASIOS" se lee entero y grande en el cuadro 0 (`full/t0.0.png`). La interfaz (ficha Q1i, chat
Q2c, lista Q3, panel Q4) es grande, limpia y se entiende. Las dos pantallas partidas se entienden ("Estudio Mauro: nada" /
"Flor, en el trabajo"; planilla 12 → 2 contra panel 12 → 8). El cartel verde es correcto. Ortografía sin errores en
burbujas, chips, rótulos, planilla e interfaz (revisado todo: "Gomería, buenas.", "Perdón.", "¡Me mató! Me encantó.",
"¿Esa no es Flor?", "Se anotó enfrente. Le escribieron al otro día.", "Pero la clase se la di yo.", "Y la botella.",
"Dos semanas antes, enfrente…", "Florencia Rodríguez", "Probó", "Guardado", "¿Cómo te sentiste ayer en Funcional? ¿Te
guardo lugar el lunes a las 19?", "Sí, guardame", "Más adelante", "Recordatorio enviado", "Sin contestar", "¡Justo te
iba a escribir!", "Pruebas → socios", "Vinieron a probar", "Se anotaron", "Linda botella.", "Me la regaló el de
enfrente.", "Comentá PRUEBA y te mando cómo funciona para tu gimnasio", "Agregá un comentario…", "Pruebas con
seguimiento automático · scalerics.com"). No hay texto blanco sobre fondo claro.

## ALTA (no se entrega así)

| # | Seg | Cuadro | Defecto | Arreglo |
|---|-----|--------|---------|---------|
| A1 | 5,15-5,72 (y pop a 5,75) | `s_p2_botella.png`, `p_4.85_5.25.png`, `p_5.5_5.75.png` | P2, mientras Flor dice "¡Me mató!": la botella ESTUDIO MAURO queda **metida en el mentón / la cara de Flor** (solo asoma la mitad de abajo debajo de la barbilla, la tapa está dentro de la cabeza) y la mano le tapa la boca. Además el otro brazo de Flor sube por detrás del cuerpo en un ángulo raro (manga blanca apuntando arriba a la derecha). A 5,75 la botella salta de golpe (1 cuadro) al brazo estirado sobre el mostrador. | Que Flor reciba la botella a la altura del pecho, lejos de la cara (≥ 15 cm delante del mentón), y la lleve al mostrador con un movimiento continuo de 0,3-0,4 s. Brazo libre al costado. Revisar cuadro por cuadro 4,95-5,95. |
| A2 | 13,87-17,0 (peor 16,0-16,9) | `p_16.25_16.5.png`, `p_12.75_13.9.png`, `cortes/c_13.867.png` | P4b, el remate "Pero la clase se la di yo." / "Y la botella.": las cabezas de Mauro y Graciela están pegadas y se interpenetran. En "Y la botella." Mauro gira y **su nariz y bigote atraviesan el costado de la cara de Graciela** (la nariz queda delante de su mejilla). Mauro además está a la sombra (cara casi marrón oscuro) y cortado por el borde derecho (auricular y oreja). | Separar a los dos personajes ~25-30 cm (o Mauro un paso atrás y a la derecha), limitar el giro de cabeza de Mauro para que la nariz no cruce el contorno de Graciela, y darle una luz de relleno a la cara de Mauro. Encuadre un poco más abierto para que entre entero. |
| A3 | 30,03-33,53 (Q3v) y 40,17-43,77 (C, el cierre); también 20,74-22,38 (Q1) y 36,03-39,43 (Q5) | `p_29.5_30.5.png`, `p_32.5_33.75.png`, `p_40.3_41.5.png`, `full/t41.5.png` | La cara de Vera (personaje nuevo, la protagonista de la solución): el **flequillo le tapa la mitad de arriba de los ojos**, las cejas asoman como bultitos a través del flequillo (se ven dos rayas en relieve sobre el pelo) y alrededor de los ojos queda un aro gris que se lee como antiparras. En primer plano (Q3v) y en el CTA a cámara (C, 3,6 s) se ve rara, como si mirara por debajo de un casco. | Subir el flequillo (o bajar/achicar el casquete de pelo) para que los ojos queden enteros y con las cejas visibles por encima o al ras del flequillo, sin que atraviesen el pelo; sacar el aro gris (párpado/órbita) o pintarlo del color de la piel. Revisar de frente, 3/4 y perfil. |
| A4 | 2,30-3,70 | `p_1.5_2.5.png`, `hoja01.png`, `hoja02.png` | P1b: "Gomería, buenas." tiene la cola de la burbuja clavada en la cabeza de Mauro y el celular no se ve (la mano en la oreja tiene un palito navy de canto; se lee como un saludo militar). **Sin sonido, el chiste se lee como si Mauro dijera "Gomería, buenas."** Es el primer remate del reel. | Celular visible (girado 3/4 hacia cámara, más grande, en la mano y delante de la oreja) y la burbuja de "Gomería, buenas." anclada al celular (cola al teléfono, no a la cabeza), con un ícono de teléfono o el estilo de "voz de teléfono" (borde punteado / ondas). Lo mismo para "Flor… ¿o Flavia?": que se vea que está llamando. |

## MEDIA

| # | Seg | Cuadro | Defecto | Arreglo |
|---|-----|--------|---------|---------|
| M1 | 1,13-2,22 | `p_1.5_2.5.png`, `cortes/c_1.133.png`, `cortes/c_2.233.png` | P1i, inserto del renglón: el pulgar/mano de Mauro abajo a la izquierda es una masa marrón deforme (parece un pan) que tapa "Tati", "Juan P.", "Caro". El título "CLASE DE PRUEBA · ENER" queda cortado por el borde derecho. | Sacar la mano del cuadro o dejar solo la yema en el borde de la hoja; abrir o correr el plano a la izquierda para que entre "ENERO" entero. |
| M2 | 5,97-7,03 | `cortes/c_5.967.png`, `p_6.25_7.5.png` | P2i: la mano de Flor sobre la botella es una manopla (dedos en bloque y un pulgar como bola encima); la etiqueta ESTUDIO MAURO salta de costado a frente en un cuadro (6,17 → 6,20) y la mano la tapa ("MAU…"). La aureola casi no se ve cuando levanta la botella. | Mano agarrando la botella por el costado (dedos alrededor), giro de la etiqueta con easing en 0,3 s o ya de frente desde el primer cuadro; dejar la botella levantada 0,4 s para que se vea la aureola sobre el número. |
| M3 | 9,53-13,86 | `hoja04.png`, `hoja05.png`, `p_8.75_10.0.png`, `p_12.75_13.9.png`, `z_p4_flor.png` | P4, la vidriera de enfrente: el vinilo **"VERA · FUNCIONAL" no se lee nunca entero** (9,5-10,3 fuera de cuadro; 10,5-11,7 "/ERA · FUNCIONAL" cortado a izq. y der.; 12,0-13,9 "FUNCIONA" cortado arriba por el borde). El interior no se ve iluminado/cálido (es navy oscuro con la franja verde: parece una pantalla), no se ven kettlebells ni clase, y los cuatro alumnos están apiñados en fila con las cabezas encimadas (la de Flor se mete en la del muchacho y la pelirroja). La mitad de abajo es el pelo lila de Graciela de espaldas, que parece una pila de piedras. Con esto, P4 no se lee como "el local de enfrente". | Arrancar el push-in con la fachada entera de Vera (vinilo completo y legible, vidrio con marco, interior crema iluminado, 2-3 kettlebells y un alumno haciendo algo) y terminarlo con el vinilo todavía entero arriba o fuera de cuadro limpio; separar a los alumnos; bajar la cabeza de Graciela en el encuadre (que no tape más de 1/4). |
| M4 | 17,03-18,0 | `p_17.25_17.5.png`, `hoja06.png` | P4c: primer plano de Flor tomando de la botella sin marco de vidrio: no se lee que es la vidriera de enfrente. A 17,5 la botella sale de la boca hacia la derecha y la mano queda abajo, separada (la botella flota). La etiqueta ESTUDIO MAURO va inclinada y chica. | Ver el marco/parante de la vidriera y algo del vinilo en cuadro; la botella como hija de la mano durante todo el gesto; inclinarla menos para que ESTUDIO MAURO se lea horizontal ≥ 40 px. |
| M5 | 22,0-22,38 (y 20,74-22,38) | `p_21.0_22.25.png`, `cortes/v_a.png` | Q1: la burbuja "¡Me mató! Me encantó." le tapa los ojos a Flor (solo se le ve la mejilla); Flor está cortada por el borde derecho (rodete y hombro). La mitad de abajo del cuadro es el frente crema liso del mostrador (franja vacía ~45 %). La tablet se ve de espaldas (negra). | Burbuja más arriba o a la izquierda (sobre la pared), Flor entera dentro del cuadro; cámara más baja/cerca para que el mostrador no ocupe media pantalla (o algo en el frente: kettlebells, la botella). |
| M6 | 24,95-25,08 | `cortes/c_24.78.png` | Fin de la pantalla partida de Q2: cuando la mitad de abajo ya ocupa todo, los chips "Estudio Mauro: nada" y "Flor, en el trabajo" siguen 4 cuadros **encima de la cara de Flor** (texto fantasma), y la cámara queda tan abierta que Flor es chiquita en una oficina vacía (patas del escritorio). | Sacar los dos chips en el cuadro en que empieza a crecer la mitad de abajo (24,78) y que la cámara de abajo no se abra al crecer. |
| M7 | 32,2-33,53 | `p_32.5_33.75.png`, `hoja11.png` | Q3v: la burbuja muda de Pilar "¡Justo te iba a escribir!" clava la cola en la cabeza de Vera, y Vera tiene la boca abierta: se lee como que lo dice Vera. El celular en la oreja es un palito negro. | Cola de la burbuja al celular (o sin cola, con un ícono de teléfono) y Vera con la boca cerrada sonriendo mientras escucha; celular más grande y girado hacia cámara. |
| M8 | 36,03-39,43 | `p_36.25_37.75.png`, `z_q5_mauro.png`, `cortes/v_c.png` | Q5 (el contraplano): Flor cortada por el borde izquierdo (media cara afuera) y Vera por el derecho; el cartel "ESTUDIO MAURO" de enfrente mide ~22 px de alto en el 1080 (no se lee en el celular). Vera **aparece de golpe** a 36,13 (en 36,03-36,10 no está). | Cámara un poco más atrás o más angosta entre las dos; cartel de Mauro más grande (o push-in a la puerta de enfrente) ≥ 40 px; Vera en cuadro desde el primer cuadro del plano. |
| M9 | 39,43-40,15 | `p_39.0_39.6.png`, `hoja14.png` | Q5m: el "saludo a medias" de Mauro no está en cuadro (no se ve ninguna mano): el último beat de la parte 2 se pierde. La vincha verde de Graciela toca la mejilla de Mauro y las cabezas vuelven a estar pegadas (como A2). Cara de Mauro muy oscura. | Plano un poco más abierto con la mano de Mauro levantada a medias delante del pecho; separar las cabezas; luz de relleno en Mauro. |
| M10 | 43,77-45,37 | `p_43.8_44.5.png`, `cortes/v_d.png` | C2: las manos de Mauro son un nudo de dedos delante del pecho y el celular es solo una tira blanca debajo: no se ve que escribe en el teléfono; la caja de comentario flota sin relación con nada. | Celular visible (en las dos manos, inclinado hacia cámara, pantalla con la caja de comentario como inserto o la caja HTML alineada con el teléfono); dedos con forma (pulgar sobre la pantalla). |
| M11 | 0,0-4,4 | `p_0.0_0.5.png`, `hoja01.png`, `hoja02.png` | P1/P1b: la planilla en la mano de Mauro es chica (~120 px de ancho, ilegible fuera del inserto) y la mano está pegada en el medio de la hoja (no la agarra del borde). El cuarto de abajo es el mostrador crema liso (y ≈ 1440-1920). | Planilla más grande (×1,4) agarrada del borde, más cerca de cámara; bajar la cámara o acercarla para que Mauro y la hoja llenen más y el mostrador ocupe menos. |
| M12 | 40,17-43,77 | `p_40.3_41.5.png` | C (CTA): Vera parada rígida, brazos rectos colgando y puños cerrados en el borde de abajo, como un maniquí; con A3, el plano final de la solución se ve pobre. | Pose de colega: una mano a la cintura o señalando la tarjeta, leve inclinación de cabeza; encuadre a la altura del pecho para que los puños no queden cortados en el borde. |

## BAJA

| # | Seg | Cuadro | Defecto | Arreglo |
|---|-----|--------|---------|---------|
| B1 | 20,47-20,60 | `cortes/c_20.74.png` | El iris del cartel a Q1 abre centrado sobre "enfrente…", que se corta a la mitad mientras todavía se lee. | Sacar el texto del cartel 2-3 cuadros antes de abrir el iris, o abrirlo desde un borde. |
| B2 | 13,87 · 40,17 · 43,77 (1 cuadro cada uno) | `cortes/c_13.867.png`, `cortes/v_d.png` | Primer cuadro de P4b, C y C2 con otro encuadre (más abierto / otra posición) que salta en el cuadro siguiente. | Fijar la cámara final antes del corte (que el primer cuadro ya tenga el encuadre del plano). |
| B3 | 24,0-24,9 | `p_24.5_24.75.png`, `z_q2_punto.png` | Q2 abajo: el celular sobre el escritorio muestra "10:00" al revés; el monitor de Flor es una pantalla negra vacía; un disco verde cortado asoma por el borde izquierdo detrás del chip "Flor, en el trabajo". | Girar el celular hacia cámara (o tapar el texto), algo en el monitor (planilla genérica, color plano), correr o sacar el disco verde. |
| B4 | 4,43-4,63 | `cortes/c_4.433.png`, `p_4.45_4.6.png` | P2: la birome con el piolín se ve como un palito largo flotando entre la mano de Flor y la hoja; la botella sube de la cadera de Mauro al mostrador en 3 cuadros (salto). | Piolín más corto/curvo y birome apoyada en la hoja; el gesto de Mauro en 0,3 s. |
| B5 | 4,43-5,96 | `p_4.85_5.25.png` | P2: Mauro cortado por el borde izquierdo (media cabeza afuera). | Cámara un poco más a la derecha o más atrás. |
| B6 | 33,53-36,03 | `p_32.5_33.75.png`, `hoja12.png` | Q4 arriba: el chip "Fin de enero." tapa el renglón "Juan P." y la fila de arriba ("SOCIA ✓") queda cortada por el borde; abajo, "Enero" del panel mide ~30 px. | Encuadre de la planilla un renglón más abajo o chip a la derecha; "Enero" a 36 px. |
| B7 | 22,40-23,90 | `hoja08.png` | Q1i: "Estudio Vera · Miércoles 14" en la ficha mide ~32 px. | Subir a 36 px. |
| B8 | 27,07-28,83 | `hoja10.png` | Q2c: el teléfono queda corrido a la izquierda, con un rectángulo navy suelto detrás arriba a la derecha y la mitad derecha del cuadro de pared crema lisa. | Centrar el teléfono o sacar el rectángulo. |
| B9 | 9,53-11,0 | `p_8.75_10.0.png` | P4: la burbuja "¿Esa no es Flor?" clava la cola entre las dos nucas, más cerca de la de Graciela; puede leerse como de ella. | Cola hacia la nuca de Mauro (izquierda). |

## Lo que pidió el coordinador confirmar
- **"GIMNASIOS" en el cuadro 0:** sí, entero y grande (`full/t0.0.png`).
- **Botella ESTUDIO MAURO (continuidad):** Mauro la tiene en la mano en P2 (4,43), pasa a Flor (con A1), se apoya en la planilla
  (P2i), aparece en la vidriera de Vera (P4, en la mano de Flor, chica), P4c (tomando; M4), Q1 (abrazada por Flor), oficina (Q2,
  sobre el escritorio), Q5 (en la mano). No hay saltos de presencia entre planos más allá del pop de 5,75 (A1) y el giro de
  etiqueta de 6,2 (M2). La etiqueta se lee bien solo en P2i (6,2-6,7); en P4/P4c y Q5 es chica o va inclinada.
- **Planilla:** consistente entre P1, P1i, P2, P2i, P3 y Q4 (mismos renglones, la aureola sobre "099 4", SOCIA/SOCIO de Tati y
  Fede). En Q2 arriba está pegada al mostrador, chica (no se lee, pero se reconoce).
- **Pantalla partida e interfaz:** se entienden (ver arriba). Único problema: el fin de Q2 (M6).
- **Vidrieras VERA · FUNCIONAL y ESTUDIO MAURO como dos locales enfrentados:** **a medias**. En Q5 se lee bien que desde lo de
  Vera se ve la puerta de Mauro al otro lado de la calle (con Mauro y Graciela reconocibles), aunque el cartel ESTUDIO MAURO es
  chico (M8). En P4, en cambio, la vidriera de Vera no se lee como local (vinilo nunca entero, interior oscuro, sin clase: M3), y
  P4c no muestra vidrio (M4). Arreglando M3 queda el par "Dos negocios".
- **Cosas que avisó el constructor:** celular de Mauro en P1 casi invisible → confirmado y sube a ALTA por el chiste (A4); P2i
  botella grande / aureola chica → M2; P4 pelo de Graciela y vinilo cortado → M3; P4c sin marco → M4; Q1 Flor al borde y tablet de
  espaldas → M5; Q3v celular como mancha → M7; Q5 bordes y Mauro chico → M8; Q5m saludo fuera de cuadro → M9; C tarjeta bajo el
  mentón → no molesta (la tarjeta queda en el pecho, la boca libre), el problema del cierre es la cara (A3) y la pose (M12).
- **Portada:** no está hecha (lo dice NOTAS-constructor). Cuando se haga, el fondo de P1 a 1,2 s tiene a Mauro con la planilla
  chica (M11); con A4 arreglado, un buen candidato es P4b a ~14,5 s (Mauro y Graciela en la puerta) o Q5 a ~37,8 s con el cartel
  ESTUDIO MAURO agrandado.
