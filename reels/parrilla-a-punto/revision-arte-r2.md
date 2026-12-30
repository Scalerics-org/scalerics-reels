# parrilla-a-punto · revisión de arte, ronda 2 (30-12)
Sobre `renders/parrilla-a-punto-final.mp4` (15 fps, 51,47 s). Cuadros en `/tmp/claude-0/-home-user-scalerics-reels/10d2affc-f366-5e15-b8f0-a5e372501b36/scratchpad/arte-parr-2/` (`fNNNN.png`: segundo = (N-1)/15; `hNN.png` cada 0,25 s; `cN.png` 8 cuadros por corte; `y*.png`, `z*.png`, `t.png` ampliaciones). El movimiento a 30 fps no se vio.

**Veredicto: 0 ALTAS, 3 MEDIAS, 6 BAJAS. Ninguna pide rediseño: son dos poses de mano y la cola de las burbujas. Con las 3 medias corregidas, se entrega.**

## MEDIA
**N1 · 3,69-8,53 · la mano de Fabián atraviesa los dos platos.** `y1.png`, `f0068.png`, `f0103.png`, `f0121.png`. Debajo de cada entrecot asoma un bulto marrón: son los nudillos, que salen por arriba del plato. Al lado de la carne parece una papa o un resto. Dura casi 5 s.
Arreglo: en P2, bajar la mano (o subir plato y corte) hasta que quede toda debajo del plato, o llevarla al borde de afuera. Es `dosPlatos` en 05.

**N2 · 13,45-14,51 · en el cruce, la mano está clavada en el plato.** `y2.png`, `f0203.png`, `f0214.png`, `f0215.png`. Plano a pantalla llena. Al principio la palma es un cubo sin dedos hundido en el borde; a mitad de camino los cuatro dedos aparecen por arriba (13,8-14,07) y al final vuelven a hundirse, con puntitas dentadas sobre la porcelana (14,13-14,5).
Arreglo: subir la mano unos centímetros y dejarla a altura fija respecto del plato en todo el cruce, con los dedos siempre arriba del borde.

**N3 · cola de la burbuja dada vuelta (sigue B2 de r1).** `t.png`, `y4.png`. Cuando la cabeza queda cerca, la cola apunta para arriba y se ve un triangulito blanco que rompe el borde negro. Pasa en: 0-2,4 · 2,5-3,67 · 9,5-10,4 · 17,7-18,15 · 28,6-30,3 · 32,7-33,6 · 38,5-40,0 · 40,2-41,5 · 41,75-42,7. Además cambia de sentido con la burbuja en pantalla (9,4 · 10,4 · 17,6 · 32,6 · 40,75).
Arreglo: un mínimo en la función que dibuja la cola: la punta siempre al menos 35-40 px por debajo del borde de la burbuja, aunque pise el pelo.

## BAJA
- **N4 · 16,4-19,13 y 28,6-30,3 · `y1.png`, `f0265.png`, `f0432.png`:** astillas naranjas en el borde de atrás de la parrilla: los dedos de Fabián la atraviesan. Bajar o alejar esa mano.
- **N5 · 19,15-21,4 · `y2.png`, `f0307.png`:** el tenedor de Walter quedó colgado del corte y se clava en el borde del plato; el de Susana asoma como un pedacito gris detrás de la carne. Ocultarlos en P4p o apoyarlos en la mesa.
- **N6 · 33,67-33,87 · `y3.png`, `f0506.png`:** al llegar, el plato de Walter pasa por detrás de su cachete, que tapa la punta del corte. Correr el arranque hacia el centro.
- **N7 · 47,2-48,6 · `f0727.png`:** resto de B7 de r1: al final del push-in el borde derecho roza la cabeza de Fabián y le corta el brazo. Un poco menos de push-in.
- **N8 · 14,2-14,5 y 35,4-35,7 · `f0214.png`, `f0533.png`:** los platos tocan el borde lateral al final del push-in. Frenarlo antes.
- **N9 · 48,64-51,47 · `f0750.png`:** el entrecot del cierre está pegado al borde de abajo, donde Instagram pone el texto. Es adorno: no se pierde información. Opcional.

## Estado de los puntos de r1
| punto | estado |
|---|---|
| A1 antebrazo dentro de la carne, tenedor desde la manga | **Resuelto.** Mango en el puño, solo las puntas en la carne, plato libre (`y3.png`, `z4.png`: 11,8 · 14,5 · 15,8 · 36,6 · 39 · 40,7 · 42,2) |
| M1 cubiertos sin agarrar | **Resuelto** en los planos de comer; queda N5 en P4p |
| M2 crudo violáceo | **Resuelto.** Rojo carne, se distingue del "Jugoso" |
| M3 celular corto | **Resuelto.** Llega a y ≈ 1700; pantalla legible |
| M4 plano de parrilla flojo y repetido | **Resuelto.** Tres encuadres, brasas y carne abajo. En P2 queda una franja azul lisa: aceptable |
| M5 tira de asado | **Resuelto.** Chorizos y morcillas reconocibles |
| M6 Walter y Susana cortados | **Resuelto.** Ojos enteros en todos los planos |
| M7 mantel vacío y plano repetido | **Resuelto.** Panera, chimichurri y dos planos cercanos |
| B1 burbuja pegada a PARRILLAS | **Parcial.** Siguen casi tocándose y tapan el pelo de Fabián; se lee bien |
| B2 cola de la burbuja | **No resuelto:** N3 |
| B3 tenedores en el cruce | **Resuelto** (ya no están) |
| B4 esquinas azules y nombres desparejos | **Resuelto** |
| B5 foto y nombres contra el marco | **Resuelto** |
| B6 mano sobre el nombre y la burbuja | **Resuelto.** La burbuja entra con la mano ya afuera |
| B7 Fabián cortado, pinza en el mentón | **Parcial:** pinza bien; borde, N7 |
| B8 cierre vacío abajo | **Resuelto;** ver N9 |

## Lo demás
- **Cortes:** sin cuadros negros, texto fantasma ni saltos de objetos. Limpios el círculo del cartel (23,73) y el barrido (26,93).
- **Chiste sin sonido:** se entiende. Los dos cortes de P1 son iguales a la vista y los de la parte 2, claramente distintos.
- **Portada:** bien. Legible, escena del dolor arriba, sin texto del video asomando, dentro del recorte 4:5. Sin cambios.
