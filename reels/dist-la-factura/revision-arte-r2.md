# dist-la-factura · revisión de arte, ronda 2

Mirada fresca sobre `renders/dist-la-factura-final.mp4` (15 fps de revisión, 52,6 s): cada 0,25 s, 8 cuadros seguidos en cada corte y transición, y ampliado al 100 % lo sospechoso. Recién después leí la ronda 1. No se escuchó el audio. Recortes en `renders/qa-arte2/`.

**Resultado: 1 alta, 0 medias, 7 bajas. No se entrega así: falta un arreglo, la soga, que también está en la portada.**

## Alta
**A1 · la soga no cruza la cabeza por delante: la atraviesa.** Entra por arriba y vuelve a salir por la oreja o la mejilla, con la punta afinada a la vista. `def-soga.png`, `Z1.png`, `Z2.png`, `z1.png`
- **44,4-47,1 (Q4, Héctor), lo peor:** entra por atrás de la boina y sale por el pelo; al girar de frente (46,6-47,0) sale de la mejilla, justo antes del remate. Son unos 2,6 s. Cuando baja la mano (47,2 en adelante) pasa por detrás y está bien.
- **9,4-10,1 (P3, Nico):** entra por el pelo y sale por la oreja. De 10,3 a 13,2, de frente, pasa por delante sin cortarse. De 13,3 a 14,5 vuelve a rozar pelo y oreja.
- **Portada:** lo mismo en Nico, sale por el borde de la mejilla.

Arreglo (`partes/src/08-render.js`, líneas 51 y 53): la curva va casi recta de (ata.x, 3,2, -1,1) a la mano y la cabeza queda en el medio. Agregar un punto a la altura de la cabeza que la saque por afuera (x hacia la izquierda, más que el radio de cabeza con pelo o boina) o llevar la mano unos 0,15-0,2 m más afuera en `manoD` (`06-poses.js`, 141 y 171). Mirarlo con la cabeza de frente y girada, y rehacer el fondo de la portada.

## Bajas (no frenan)
- **B1 · 17,2-19,0 y 36,7-38,7:** en los primeros planos de Héctor el celular atraviesa el puño (sale por arriba y por abajo) y asoman astillas en los nudillos. `a1.png`, `a2.png`
- **B2 · 6,6-8,0 y 26,0-28,5:** cuando Rubén gira hacia Nico, el celular queda pegado al ojo y no a la oreja. `K.png`
- **B3 · 44,4-49,5:** Rubén en la puerta mide cerca de la mitad que Héctor en cuadro. Se lee igual: burbuja grande, boca visible y la yerba. No hace falta tocarlo.
- **B4 · 44,4-47,0:** la boina de Héctor toca el borde izquierdo y la soga sale de cuadro entre la viga y la cabeza. Correr la cámara unos 40 px, junto con A1. `q4.png`
- **B5 · 19,0-21,7 (P5):** asfalto liso en el 15 % de abajo. Es la franja que tapa la interfaz de Instagram; no molesta.
- **B6 · 34,9-36,5:** la burbuja de Rubén toca el marco de abajo de la tablet y su sombra lo pisa; "3 veces" queda casi contra el borde derecho del recuadro verde, también en la tablet 3D (33,5). `K.png`, `a3.png`
- **B7 · 31,9:** la mano tapa "PDF bajado" al aparecer; después se lee entero. Sin arreglo obligatorio.

## Ronda 1, uno por uno
| Defecto | Estado |
|---|---|
| A1 mano suelta de Nico en P5 | Arreglado: hombro, brazo y mano continuos |
| M1 campera de Héctor | Arreglado en todos los planos |
| M2 dos manos colgando en P3 | Arreglado: se ve una sola |
| M3 entrada de P4b | Arreglado: tres cuartos y ojos abiertos |
| M4 raya en el cierre | Arreglado: 45 cuadros seguidos desde 49,6, no está |
| B1 encabezados encimados | Arreglado |
| B2 burbujas sobre el marco | Celular arreglado; en la tablet queda B6 |
| B3 puntos de las patillas | Arreglado |
| B4 celular cortado en el cuadro 0 | Arreglado: celular y mano enteros (el codo sale de cuadro, normal) |
| B5 burbuja "Se nubló" contra Nico y Rubén | Arreglado: no toca caras |
| B6 "$ 144.000" cortado en P5 | Arreglado: lona sin texto |
| B7 mate sobre la tablet, "Altavoz" | Mate arreglado (la tapa solo al tomar, 40,25); "Altavoz" sigue chico, es decorado |
| B8 chip contra los zapatos | Arreglado |
| B9 portada | Sello arreglado; "Por quinta vez" se mantuvo, con la cuenta explicada en `fuentes.md` |

## Mirado y sin defecto
Las dos caídas de la lona, el cartel y su círculo, los cortes (sin cuadros vacíos ni texto fantasma), los toques en el celular, montos y fechas, ortografía y cierre.

## Veredicto
**No se entrega así.** Lo mínimo: sacar la soga de las cabezas en Q4 y P3, rehacer la portada y mirar esos dos planos cuadro por cuadro. Con eso pasa; las bajas pueden quedar.
