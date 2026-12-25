# dist-licencia · revisión de arte · ronda 3 (independiente, render final)

Mirado: `renders/dist-licencia-final.mp4` (1622 cuadros) y `portada.png`. Cuadros a 30 fps desde 4 antes hasta 6 después de cada corte (planos, pantallas del celular y salida del cartel verde), el resto cada 0,25 s, y ampliaciones.
Además, comparación automática de cada cuadro con el anterior y el siguiente para buscar destellos; revisé ampliadas las marcas más fuertes y salvo B1 son movimiento, dobleces o entradas de burbuja.
Rutas en `partes/tmp/ra3/`: `f####.jpg` (número = segundo x 30) · `k0-k5`, `c17`, `c18` = cortes · `h00-h18` = cada 0,25 s · `z*`, `y*` = ampliaciones.

**Veredicto: SE ENTREGA. 0 altas, 0 medias, 12 bajas.**

## Técnica
1080x1920, 30 fps constantes, h264 yuv420p, 54,07 s, 1622 cuadros, AAC. -14,0 LUFS, pico real -3,1 dBTP. Sin cuadros negros ni tramos congelados de 1 s o más. La mezcla por tramos no la medí.

## Correcciones de la r2
| r2 | estado | qué se ve |
|---|---|---|
| N1 línea gris de la portada | resuelto | Sin línea en y 262; el paso al fondo es suave (y5, portada.png). |
| B1 mano del Ruso en la nariz | resuelto | La mano toca la hoja separada de la cara en P3 y Q3 (z0, z1). |
| B2 "PAGHETTI" | resuelto | "SPAGHETTI" entero arriba del rótulo, que queda quieto entre los dos planos (y2). |
| B3 brazos de Héctor | resuelto | Antebrazos a la vista en todos los cuadros; baja las manos mientras la persiana termina (z3, k5). |
| B4 recuadro vacío | resuelto | Tres filas desde el primer cuadro y el 0 a los 0,2 s (c17). |
| B5 título pegado al borde | resuelto | Con aire a los lados (h16). |
| B7 pulgar sobre "14:30." | resuelto | El pulgar queda debajo del texto (h17, h18). |
| B6, B8-B14 | siguen | Declaradas por el constructor; siguen siendo bajas. |

## Bajas
| # | seg | qué se ve | cuadro |
|---|---|---|---|
| B1 | 19,47 | Nueva. Un solo cuadro: dos bloques verdes entre las cabezas y las cajas, al abrirse las puertas del camión; en el siguiente no están. | f0584, y3 |
| B2 | 20,0 | Nueva. En el camión se ven 14 cajas y volvieron 9 pedidos; solo lo nota quien las cuente. | f0605 |
| B3 | portada | Nueva. El borde del pelo del Ruso se transparenta un poco por fuera de la cabeza. | y5 |
| B4 | 44,57-45,73 | La burbuja deja "DORA" del letrero del camión. | f1350 |
| B5 | 35,67-36,33 | En "Pará." no se le ve la boca a Rubén. | f1080 |
| B6 | 49,5-50,7 | La cola de "Media hora." cruza la cinta del cartel. | f1500 |
| B7 | 0-1,47 | "GRACIELA" cortada arriba de "DISTRIBUIDORAS". | f0000 |
| B8 | 3,2-4,1 | "Todos, jefe." tapa "LICENCIA" (ya leída). | f0105 |
| B9 | 7,63-9,07 | La burbuja va sobre el cuerpo de Rubén. | f0240 |
| B10 | 40,03-40,4 | Acomodarse la camisa se ve como dos puños cerrados. | f1208 |
| B11 | varios | Picos en los hombros de los chalecos. | f0518 |
| B12 | 52,0-54,07 | Las dos tarjetas del cierre, pegadas. | f1620 |

Textos: ortografía y voseo bien; 5 + 9 = 14, 6 + 3 = 9 y las fechas (4 al 17, lunes 18) coinciden. Ningún doblez se lee antes de tiempo. Sin texto fantasma.
