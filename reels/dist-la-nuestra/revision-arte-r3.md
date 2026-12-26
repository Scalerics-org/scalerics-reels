# Revisión arte · ronda 3 (última) · dist-la-nuestra

Sobre el render FINAL a 30 fps (`renders/dist-la-nuestra-final.mp4`, 1580 cuadros) y `portada.png`. Mirado: todo el reel cada 0,25 s; 20 cuadros seguidos (−0,3 a +0,33 s) en 41 cortes y cambios de pantalla; búsqueda automática de destellos en los 1580 cuadros; zooms. Los informes de r2 y las notas del constructor los tuve a la vista durante la mirada, no después.
Cuadros en `renders/qa-arte-r3/`: `f/NNNN.jpg` (NNNN = segundo x 30) · hojas `h/q*.jpg` · cortes `c/00..20.jpg` · zooms `c/ap2, det, det2, fin, z1, z2.jpg`. No abrí Chrome. Nadie escuchó el audio: es medición.

**Veredicto: SE PUEDE PUBLICAR. 0 ALTAS, 0 MEDIAS, 8 BAJAS.** Ninguna baja justifica otro render. La 1 es solo de la portada y se arregla sin tocar el video.

## Formato y sonido
| | medido |
|---|---|
| Video | h264 High, 1080x1920, 30 fps, yuv420p, 1580 cuadros, 52,67 s (tope 53) |
| Audio | AAC, 48 kHz, 52,67 s |
| Sonoridad | -14,0 LUFS |
| Pico real | -3,3 dBTP |
| Voz sobre el resto (`medir.py`) | mínimo 6,1 LU, mediana 26,5 |
| Última palabra | entera: "funciona" se apaga sola y termina en 52,30; quedan 0,37 s de aire |

## El plano del apretón (11,10-11,93)
- **Se lee:** "Se lo lleva a $ 420 / Nos cuesta $ 470" está 0,87 s, justo. Alcanza porque "Nos cuesta $ 470" ya estaba desde 10,50 en el mismo lugar (1,47 s seguidos) y el "$ 420" cae en el atril a los 10,83. A los 19,5 la cuenta repite el "$ 420".
- **Se entiende sin sonido:** las manos se acercan (cuadros 334-335) y se toman en el 336 (11,20), a la altura del pecho, sin tapar caras ni carpeta. Los dos sonríen.
- La palmada suena en 11,25, junto con el cierre de las manos.

## Medias de la ronda 2
| r2 | estado |
|---|---|
| Arte 1 · segundo ojo que aparece un cuadro (16,40) | **arreglado**: los dos ojos siempre están, la mirada baja en 3 cuadros sin salto (0488-0503) |
| Arte 2 · apretón | **arreglado** con plano propio |
| Arte 3 · palma de otro color | **arreglado**: palma (225,182,148), cara (232,188,152) |
| Arte 4 · mano del pedido sobre la pelada | **arreglado** en lo principal y en la portada: brazo a la vista, tilde libre. Queda un resto al entrar y al bajar (baja 3) |
| Arte 5 · Nico cortado en el primer plano de Rubén | **arreglado**: Rubén va solo |
| Sonido 1 · corte sobre la última palabra | **arreglado**: frase entera, 0,37 s de aire |

También quedaron bien: la palmada a tiempo, la pausa antes de "¿Qué otra?" en Q3, el rebote de "VENDEDORES", el atril y el mate en la mano. Sin destellos, cuadros vacíos ni texto fantasma en los cortes.

## BAJAS
1. **Portada, recorte 4:5 (285-1635).** El sello empieza en 285 y el "¿" termina en 1633: los dos tocan el borde y se corta el contorno. Arreglo sin render: `sello_top` 330px y `titulo_bottom` ~310px en `portada.json`. (`c/fin.jpg`)
2. **33,7-34,6 · "$ 540" casi contra el borde derecho** en el primer plano de Nico (16 px al final). Se lee entero. (`f/1038.jpg`)
3. **11,97-12,2 y 15,9-16,2 · el pedido asoma por detrás de la cabeza de Rubén** mientras Nico entra y cuando baja la mano. Es breve. (`f/0362.jpg`, `f/0484.jpg`)
4. **14,1-15,9 · la burbuja de Nati tapa el título "PEDIDO"**; "40 bidones" y el tilde quedan a la vista. (`f/0470.jpg`)
5. **12,2-12,7 y 36,6-37,1 · la burbuja salta con el cabeceo del que habla:** hasta 28 px en 0,13 s. Parece un temblor chico. (`c/z1.jpg`, `c/z2.jpg`)
6. **11,10 · desaparecen el atril y las empanadas** entre dos planos casi iguales. El rótulo lleva la vista arriba. (`f/0332.jpg`, `f/0333.jpg`)
7. **49,8-52,7 · la punta de la bombilla asoma sobre la tarjeta**, junto a la mano de Nati, y parece un alambre. (`f/1575.jpg`)
8. **Siguen de r2, ya aceptadas:** burbujas que cortan el cartel de la pared, "Te avisa antes de pasar precio" dentro del celular, rótulos que tapan medio mate y el cuello de Rubén.

Fuera del video: `ideas.md` línea 356 todavía dice "Comentá CLIENTES" y el diálogo viejo; corregir a VENDEDORES al pasarla a Hechos.

## No verificado
Cómo suenan las voces. El STT oye "Comenta" en las tres tomas del cierre; en pantalla dice "Comentá". Conviene que alguien lo escuche una vez.
