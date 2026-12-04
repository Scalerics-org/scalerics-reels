# gym-prueba · revisión de arte FINAL (QA visual independiente sobre renders/gym-prueba-final.mp4, 44,87 s)

Material en `renders/qa-arte-final/`: cuadros cada 0,25 s (`f/`, 179), hojas de 3 s (`hoja01-15.png`, la hoja N arranca
en (N-1)·3 s), 30 fps ±0,3 s en los 20 cortes detectados (`c/cut_<seg>.png`, agrupados en `c/v1-v4.png`) y cuadros
grandes/recortes (`c/p4c.png`, `c/p4c_zoom.png`, `c/p4c_back.png`, `c/perdon.png`).

**Veredicto: se entrega.** 0 ALTA · 1 MEDIA · 6 BAJA. Los retoques de r3 están bien. Cortes limpios a 30 fps (sin
cuadros negros, sin pops, sin texto fantasma). Ortografía de burbujas, chips, rótulos, interfaz y tarjeta: sin errores.

## Verificación de los retoques de r3

| r3 | Estado | Nota |
|----|--------|------|
| A1 P4c botella (16,98-17,93) | **Resuelto** | La botella ESTUDIO MAURO entera dentro del cuadro todo el plano (borde derecho a ~170 px), apoyada en la palma de Flor delante/al costado del pecho; etiqueta de frente, ~55 px de letra, se lee. Rótulo "La botella de Mauro" entra a 17,25 y su guía termina en la tapa. Sin sonido se entiende: "Y la botella." → corte → rótulo apuntando a la botella con el nombre del otro estudio. Queda M1 (fondo). |
| M1 burbuja Q1 (21,9-22,33) | Resuelto | "¡Me mató! Me encantó." arriba a la derecha, sobre el pelo de Flor; los ojos de Vera libres en todo el tramo. |
| M2 celular "Perdón." (3,45-4,37) | Resuelto | Baja cuando se va "Gomería, buenas."; queda abajo a la izquierda, de frente, "Llamando… 099 4??" legible, no tapa la planilla. Queda B2. |
| M3 mano de Vera en Q1 | Resuelto | Sin mano flotando. |
| Tablet del viernes 16 | Resuelto | 28,77-30,0 solo el panel "Pruebas de esta semana"; la tablet aparece solo en Q1. |

## ALTA
Ninguna.

## MEDIA

| # | Seg | Cuadro | Defecto | Sugerencia |
|---|-----|--------|---------|------------|
| M1 | 16,98-17,93 (P4c, remate) | `c/p4c_back.png`, `c/p4c.png` | Detrás de Flor, manos de los personajes del fondo asoman pegadas a ella: un antebrazo claro sube por detrás del hombro y la mano queda junto a la mandíbula/cuello de Flor todo el plano, y desde ~17,5 un par de manos cruzadas flotan a la izquierda del cuello. En el plano del remate distrae y parece una mano tocándole la cara. No bloquea. | Bajar los brazos de los de atrás (manos a la cintura o fuera de cuadro) o correrlos detrás del torso de Flor. |

## BAJA

| # | Seg | Cuadro | Defecto |
|---|-----|--------|---------|
| B1 | 4,37-4,65 (primer instante de P2) | `c/cut_4.4.png` | Flor arranca inclinada con el pelo sobre el ojo y la mano de Mauro cerca de su cara (~0,3 s). Sin cambios. |
| B2 | 3,7-4,37 ("Perdón.") | `c/perdon.png` | El celular bajado se ve sin brazo que lo una a Mauro; el puño es un bulto marrón sobre la parte de abajo de la pantalla. Se entiende como celular. |
| B3 | 16,98-17,93 (P4c) | `c/p4c_zoom.png` | La botella descansa sobre la palma abierta sin dedos que la rodeen (presentada, no agarrada). Aceptable. |
| B4 | 36,0-40,13 (Q5/Q5m) | `hoja13.png`, `hoja14.png` | Flor y Vera tocan los bordes laterales; en el saludo Vera levanta el puño (el modelo no tiene mano abierta). Sin cambios. |
| B5 | 29,98-33,48 (Q3v) y 11,8-13,8 (P4) | `hoja11.png`, `hoja04.png` | Vinilo "VERA · FUNCIONAL" cortado por la burbuja/borde ("NCIONAL", "ERA · FUNCIONA"). Sin cambios. |
| B6 | 43,2-43,5 | `hoja15.png` | El pie "Pruebas con seguimiento automático · scalerics.com" entra en fundido semitransparente sobre los aros verdes de Vera ~0,25 s antes del corte. |

## Portada
Sin cambios y correcta (Mauro con el celular, "VIERNES, 20:10." / "¿FLOR? ¿FLAVIA?" / sello GIMNASIOS).
