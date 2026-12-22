# corralon-falta-una · revisión de arte r2 (QA visual sobre el MP4)

Fuente: `renders/corralon-falta-una-final.mp4` (51,48 s, 1080x1920, 30 fps) y `portada.png`. Solo ffmpeg, sin Chrome.
Método: cuadros cada 0,25 s (`renders/qa-r2/h/q01..q26.png`), los 24 cuadros de ±0,4 s de cada corte (`renders/qa-r2/c/c<segundo>.png`, 37 hojas)
y ampliaciones (`renders/qa-r2/g/`: A, B, D, Z, Q3, P2, maza, calc).

**Veredicto: 0 altas, 3 medias, 9 bajas. El remate ahora funciona. Conviene corregir las 3 medias (retoques puntuales) y mirar solo esos planos
en el render nuevo; no hace falta otra ronda completa.**

## Respuestas
- **¿Se entiende sin sonido que falta una?** Sí: hueco, "me falta una", "Una baldosa." y "12 cajas = 48 / El piso lleva 49".
- **¿Que la nueva es de otro tono?** Sí, sin duda, en el cenital, en el plano de los tres y en las etiquetas 0427 / 0512.
- **¿Pepe la tapa?** Sí. En 14,87 y 15,5-18,3 queda apenas un filo rosado abajo de las suelas.
- **¿Aparece cuando levanta el pie?** Sí, 19,9-20,5, y la guía la señala. Es sorpresa de verdad.
- **¿La solución se lee?** Sí: 16 m² → "+10 % para cortes = 17,6 m²" → "13 cajas" verde (26,37-27,7) y "Partida 0427 · Todas del mismo tono · Quedan 21".

## Defectos
| # | Gravedad | Segundo | Qué se ve | Cuadro | Arreglo |
|---|---|---|---|---|---|
| M1 | Media | 14,87-15,5 · 15,5-18,75 · 20,77-21,8 | Las piernas de Pepe son dos cilindros cortados, sueltos del cuerpo: se ve la tapa plana gris arriba de cada uno y el torso flotando encima, sin cadera. Parece un pantalón corto o un muñeco desarmado. Lo peor es el plano medio 18,27-18,75 y el plano final antes del cartel | g/Z (abajo, 1 y 2), c/c18.7667, c/c21.8 | Alargar el pantalón hacia arriba hasta meterlo en la camisa, o cerrarlo con una cadera gris; que no se vea ninguna tapa plana |
| M2 | Media | 6,07-6,45 · 35,23-35,7 | La baldosa que sostiene Pepe le atraviesa la panza y el brazo derecho del cuadro: el borde de la camisa asoma en arco por delante y la mano de ese lado desaparece adentro. Parece un delantal, sobre todo la crema de Q3 | g/Z (arriba, 3 y 4), g/P2, c/c35.2333 | Adelantar la baldosa unos centímetros, hasta que quede entera delante del cuerpo, y las dos manos en los bordes |
| M3 | Media | 1,77-2,77 | Detrás de Gustavo, en la parte 1, hay una pila grande con "0427" bien legible, y a los 10,8 s dice "De esa partida no queda". Un corralonero lo agarra: tenía cajas de sobra. (`ESTIBA`, tres.js:372, en todos sus planos) | g/A (3.º), g/Z (2.º) | En P1, etiquetas "0512" (o sin número). En la parte 2 se queda 0427 |
| B1 | Baja | 25,5-26,2 | La calculadora muestra "11 cajas" en gris antes de escribir nada, y con el 16 ya puesto sigue en 11 | g/calc | Vacío o "0" hasta el conteo |
| B2 | Baja | 36,05-36,2 | La maza va sola del piso, a la izquierda, a las manos en ~3 cuadros, cruzando el pie, sin que nadie la agarre | g/Q3, g/maza | Que la mano baje a buscarla, o que ya esté en la mano al empezar la burbuja |
| B3 | Baja | 15,5-17 · 19,7-21,8 · 41,63-43 | El piso se termina antes del borde de abajo: franja beige lisa, sin juntas (8 % a 20 % del alto), en planos que hablan del piso | c/c41.6333, c/c19.7, g/D | Más filas de baldosas hacia cámara, o bajar menos la cámara |
| B4 | Baja | 14,87-15,5 | El ala del casco toca la cara de Gustavo y le tapa parte de un ojo; roza también a Mónica | g/Z (abajo, 3) | Separarlos 10-15 cm más |
| B5 | Baja | 0-1,6 | "CORRALONES" descentrado en su cartel: la S casi pega en el borde derecho | g/Z (1.º) | Centrar o achicar 4 % |
| B6 | Baja | 6,83 → 6,87 · 19,9 · 46,9 | La prima cambia de tono según el plano: rosada, tostada en el cenital (ahí con las vetas todavía recuerda a madera), rosa pálido, gris rosado en la app | g/P2, c/c7.7 | Bajar la luz cálida del cenital; igualarla a la de la app |
| B7 | Baja | 14,13 | Pepe pasa de zapato liso (plano sentado) a bota con cordones y suela gruesa en el corte | c/c14.1333 | Las mismas botas en todo el reel, o cordones en el zapato |
| B8 | Baja | 38,5-39 · 41-41,6 | El push-in corta el mate en el borde izquierdo | c/c39, c/c41.6333 | Correrlo 5 cm a la derecha |
| B9 | Baja | 39-40,3 | Las tres de repuesto quedan a la sombra, algo más grises que el piso | g/D (2.º) | Un poco más de luz |

## Estado de los de r1
| r1 | Estado |
|---|---|
| A1 Pepe no tapa | **Corregido** (deja M1) |
| M1 prima parece cartón | Corregido en lo importante (las cajas son azules); resto en B6 |
| M2 pausa vacía | Corregido: la prima en primer término y los tres mirándola |
| M3 cartón vacío | Corregido: entra escrito |
| M4 botas cayendo | Corregido: una apoyada, la otra da el paso |
| M5 casco sobre Gustavo | Parcial (B4) |
| M6 Tito chico | Corregido: cara libre y más grande |
| M7 rótulo de tres datos | Corregido: un dato, crema, con guía a la baldosa |
| M8 "13 cajas" corto | Corregido: ~1,3 s (deja B1) |
| M9 celular verde y dedos | Corregido |
| M10 palma arriba | Corregido |
| M11 hueco breve y maza | Hueco corregido; maza parcial (B2) |
| M12 repuestos grises | Casi (B9) |
| M13 Q4 sin foco | Corregido: push-in y Tito mira el lugar vacío |
| B1 rejilla | Mejor: surcos irregulares y borde con sombra |
| B2 sin movimiento | Corregido |
| B3 foco tras el chip | Corregido |
| B4 casco en el borde | Casi: roza el borde en 1,3-1,7 y 6,1-6,9, no molesta |
| B5 manga en punta | Corregido |
| B6 Gustavo ceñudo | Mejor; en 6,1-6,9 y 14,87 sigue algo serio |
| B7 giro de cabeza | Corregido en el corte: gira en el primer cuadro del plano nuevo (8,60), no se nota a velocidad normal |
| B8 chip y burbuja | Corregido |
| B9 texto al borde | Corregido |
| B10 tablet y pizarrón | Corregido |
| B11 mate y cartón | Parcial (B8) |
| B12 puf y casco | Corregido |
| B13 piernas de Mónica | Corregido |
| B14 línea final y etiquetas | Corregido |

## Portada
Sirve. El hueco, las dos caras y "¿Falta una?" se leen; el sello ya no pisa el casco; no asoma texto del video. El pelo de Mónica sigue algo apagado: no frena.

## Lo que está bien
Cortes limpios: sin cuadros negros, sin texto fantasma ni saltos de un cuadro. El iris del cartel sale bien. Ortografía correcta. Boca a la vista en el cierre.
