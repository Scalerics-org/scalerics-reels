# corralon-falta-una · revisión de arte r1 (QA visual sobre el MP4)

Fuente: `renders/corralon-falta-una-r1.mp4` (51,73 s, 1080x1920, 15 fps) y `portada.png`. Solo ffmpeg/PIL, sin Chrome.
Método: los 776 cuadros del video, de a 24 por hoja con el segundo impreso (`renders/qa-r1/h/h00..h32.jpg`); 40 cuadros ampliados
(`renders/qa-r1/g/*.jpg`); prueba de celular chico a 170 px de ancho (`g/mini.jpg`). Cuadro N = `renders/qa-r1/f/NNNN.jpg` = N/15 s.
Límite: a 15 fps no se ven defectos de un solo cuadro de 30 fps. Hay que repetir los cortes sobre el render final.

**Veredicto: todavía no se entrega. 1 alta, 13 medias, 14 bajas.** La base es buena: cortes limpios, burbujas claras, ortografía correcta.
Lo que falla es el remate: Pepe no tapa la baldosa.

## Respuestas
- **¿Falta una?** Sí. El hueco se ve en el cuadro 0 y en el cenital, también a 170 px. En el cuadro 0 parece un poco una rejilla (B1).
- **¿La nueva es de otro tono?** Sí, clarísimo. El riesgo es el opuesto: parece cartón o madera (M1).
- **¿Pepe la tapa?** **No.** Solo en los insertos de botas, y ahí casi. En los planos enteros está parado en el medio de un cuadrado tostado (A1).
- **¿Se entiende sin sonido?** Hasta "Es prima." sí. "Me paro acá" se entiende, pero que así se esconda la baldosa no se ve.
- **¿El cuadro 0 agarra?** Bastante: rubro, frase, dos caras y el hueco. Después queda casi quieto 1,7 s (B2).
- **¿Planos llenos, al nivel de `taller-el-rayon`?** La mayoría sí. Por debajo: P2r (8,80), las botas (13,53), Q4 (41,60).
- **¿La interfaz se lee (≥ 36 px)?** Sí en lo principal. El "13 cajas" verde dura muy poco (M8).

## Alta
| # | Segundo | Qué se ve | Cuadro | Arreglo |
|---|---|---|---|---|
| A1 | 14,33-14,87 · 14,93-17,67 · 20,13-20,93 | Pepe no tapa la baldosa: los zapatos cubren menos de la mitad y queda un cuadrado tostado visible todo alrededor. Contradice "¿Y si me paro acá?", "Quedó divino el piso" y "No lo muevas", y le saca la sorpresa al pie que se levanta. Además los zapatos lisos y juntos no son las botas anchas con cordones de los insertos | 220, 230, 310 · g/g2, g/g3 | En esos tres planos, ponerle a Pepe las botas de los insertos, a escala y con los pies separados, hasta que el tostado no asome (o apenas un filo en 14,33). Si no alcanza, achicar solo en esos planos la parte tostada visible o bajar la cámara. El tostado entero aparece recién en 19,40 |

## Media
| # | Segundo | Qué se ve | Cuadro | Arreglo |
|---|---|---|---|---|
| M1 | 6,20-6,93 · 7,00-7,87 · 10,33-11,20 | La baldosa prima tiene casi el color de las cajas, y con esas vetas y sin brillo parece una tapa de cartón o una tabla. En las etiquetas, baldosa y caja son del mismo marrón | 96, 115, 155 | Llevarla a un beige más gris o rosado, lejos del cartón, con brillo de porcelanato y canto claro. O enfriar el cartón. Mantener la distancia con el crema |
| M2 | 8,80-9,40 | La pausa antes de "Es prima.", el momento clave, es el plano más vacío: techo liso arriba (~17 %), piso liso sin juntas abajo (~14 %), y la prima es una tira finita. Mónica no la mira | 133 · g/g1 | Cámara más alta y cerca, con la prima en primer término a ≥ 40 % del ancho; las tres miradas a la baldosa; sin techo |
| M3 | 5,33-5,47 | El inserto del cartón arranca con 3 cuadros (0,2 s) marrones sin contenido; el texto recién se lee en 5,53 | 80-82 · g/g0 | Entrar con el cartón ya a medio girar y la mano en cuadro |
| M4 | 13,53-13,87 | Las botas bajan flotando desde el aire, las dos a la vez, como si Pepe cayera; el tercio de abajo es piso liso | 203-207 · g/g2 | Una bota ya apoyada y la otra que da el paso; cámara más cerca |
| M5 | 14,33-14,87 | El casco de Pepe le tapa el ojo a Gustavo, que además está ceñudo. Se pierde el "asienten, serios" | 220 · g/g2 | Correr a Gustavo a la izquierda y atrás; cejas neutras |
| M6 | 14,93-17,67 | Habla Tito, pero está chico, atrás, y el ala del casco le toca la cara. Son 2,7 s con la misma cámara | 230, 250 · g/g3 | Tito más a la izquierda y adelante, cara libre; push-in más notorio |
| M7 | 19,33-20,93 | Tres datos en 1,6 s, los dos primeros en navy sobre rojo (poco contraste). En 20,13 la guía salta de lugar y apunta a los pies | 294, 310 | Líneas chicas en crema; mostrar primero la caja y después la cocina, o dejar un solo dato; guía a la baldosa |
| M8 | 25,87-26,13 | "13 cajas" en verde, el dato central de la solución, dura 0,33 s. Antes hay 0,5 s de cuadro vacío con "cajas" en gris | 388-392 · g/g5 | Adelantar el conteo y dejar el 13 verde ≥ 0,8 s |
| M9 | 23,33-24,67 · 26,20-28,67 · 45,73-47,00 | El celular de Mónica es una placa verde lisa, y dos yemas de dedo le salen a través de la tapa | 413, 690 · g/g5, g/x2 | Dedos por los bordes; funda navy con filo verde, cámara trasera y logo G |
| M10 | 32,13-34,40 | Gustavo apoya la mano en la pila con la palma hacia arriba: no es palmear | 497, 508 · g/crop | Girar la muñeca 180°: palma abajo, dedos sobre la caja |
| M11 | 35,40-35,53 y 35,80-35,87 | El hueco se ve solo 3 cuadros antes de taparse: no se registra que es el mismo del cuadro 0. Y la maza salta del piso a la mano de un cuadro al otro | 531-533, 537-538 · g/x0 | 0,4 s con el hueco abierto; la maza en la mano o al lado desde el arranque, sin salto |
| M12 | 38,93-40,20 | Las tres baldosas de repuesto se ven grises, como chapas. En un reel sobre tonos, aparece un tercer tono | 585 · g/x1 | Iluminarlas o girarlas a la luz: tienen que ser el mismo crema del piso |
| M13 | 41,60-44,67 | 3,07 s sin corte, con Tito chico contra el borde y más de la mitad del cuadro vacía. El hueco donde estaba Pepe es el chiste, pero nada lleva la mirada ahí | 640 · g/x1 | Push-in al lugar vacío en "¿Y Pepe?" (43,5), con Tito más grande señalando o mirando ese punto |

## Baja
| # | Segundo | Qué se ve | Arreglo |
|---|---|---|---|
| B1 | 0-1,73 | El hueco, negro y con surcos parejos, parece una rejilla | Más gris cemento, surcos irregulares, sombra en el borde |
| B2 | 0-1,73 | Casi sin movimiento | Push-in más fuerte al hueco |
| B3 | 0-1,73 | El foco asoma atrás del chip (el constructor ya lo corrigió, no está en este mp4) | Verificar en r2 |
| B4 | 0-1,73 · 6,40-6,93 · 23,33-24,67 · 36,3-37,87 | El casco de Pepe toca o pasa el borde izquierdo | Correr la cámara o a Pepe |
| B5 | 5,60-5,87 | La manga de la mano con lápiz termina en punta dentro del cuadro | Alargar el antebrazo hasta salir |
| B6 | 6,20-6,93 · 8,73-9,40 | Gustavo ceñudo, como enojado; el plan lo quiere de buena fe | Cejas neutras |
| B7 | 8,73 | La cabeza de Gustavo gira de golpe en el último cuadro antes del corte | El giro empieza después del corte |
| B8 | 23,53-24,67 | El chip "Sábado, 9:00." toca la burbuja | Bajar la burbuja ~20 px |
| B9 | 25-26,13 | "crema 60 × 60" casi toca el borde de la pantalla | Achicar la foto o el texto |
| B10 | 32,13-34,40 | La tablet queda cortada por el borde derecho; las burbujas de Gustavo tapan a medias el pizarrón (también 1,80 · 37,93 · 40,27) | Tablet entera; pizarrón sin texto detrás de la burbuja |
| B11 | 37,93-38,87 y 40,27-41,53 | El mate está cortado en el primero y entero en el segundo; el cartón apenas se lee | Mismo encuadre, mate entero |
| B12 | 44,73-45,67 | Puf separado de los pies (ya corregido según las notas); casco enorme y cortado en el brazo del sillón | Verificar en r2; achicar y meter el casco |
| B13 | 45,73-47,00 | Las piernas de Mónica se funden con el sillón, los dos navy | Aclarar el pantalón o el sillón |
| B14 | 49,67-51,67 | "Tienda online con calculadora de materiales" es lo más chico del reel; las cajas de atrás, sin etiqueta, parecen tablas | Subir a ≥ 40 px; etiquetas 0427 a la vista |

## Portada
Sirve: "¿Falta una?" se lee en miniatura, el hueco se ve y no asoma texto del video. Dos retoques bajos: el sello CORRALONES pisa el casco
de Pepe (subirlo o correrlo a la pared) y el degradé le apaga el pelo a Mónica. "Piso nuevo," queda pegado al borde de abajo del hueco.

## Lo que está bien
- Cenital del hueco y push-in a la prima: grandes y claros aun a 170 px.
- El primer plano de "Es prima." y el inserto del pie que se levanta (19,40-19,93).
- Cartel de la tienda e iris de salida limpios; sin cuadros negros ni texto fantasma.
- Pantallas de partida, tablet (21 → 8) y cocina, legibles; la pila de 13 cajas con "0427".
- "Sentado." funciona como remate chico. La tarjeta de cierre deja la boca a la vista.
