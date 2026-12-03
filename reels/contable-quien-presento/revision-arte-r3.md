# contable-quien-presento · revisión de arte r3 (QA visual independiente, final, sobre el MP4)

Material: `renders/contable-quien-presento-final.mp4` (1080x1920, 30 fps, 47,27 s) y `portada.png`.
Cuadros cada 0,25 s en `renders/qa-r3/f/qNNNN.png` (N = segundo × 4), hojas `renders/qa-r3/h/h0-h7.png` (hoja i = 6i s + k/4;
el rótulo rojo es relativo a la hoja), tiras de 30 fps ±0,5 s en `renders/qa-r3/cortes/c<t>.png` (número = cuadro desde t-0,5),
detalles en `renders/qa-r3/z/`.
Cortes (scene > 0,12): 2,87 · 5,00 · 6,10 · 7,40 · 7,87 · 10,03 · 10,63 · 12,03 · 12,90 · 18,57 · 19,13 · 20,33 · 20,80 · 23,43 ·
24,20 · 26,27 · 26,77 · 27,53 · 28,87 · 30,80 · 33,50 · 36,10 · 39,17 · 39,77 · 41,33 · 43,33 · 44,22. Todos revisados.

**Veredicto: se entrega.** Ninguna ALTA. Las MEDIAS 1-4 de r2 quedaron resueltas; la 5 (franja vacía en los insertos) se movió
de arriba hacia abajo y queda una MEDIA chica en P5i (0,56 s). Una MEDIA nueva menor (mota blanca suelta junto al mouse).
Ninguna de las dos bloquea; se arreglan en minutos si hay otra vuelta.

## ALTA
(ninguna)

## MEDIA

| # | Segundo | Cuadro | Defecto | Arreglo sugerido |
|---|---|---|---|---|
| 1 | 18,57-19,13 (P5i) | `cortes/c19.13.png` cuadros 0-14, `z/plan2.png` (derecha) | **Franja vacía, ahora abajo:** con BAJA_INS la planilla quedó pegada arriba (y ≈ 30-1050) y la mitad de abajo (≈ 45 %) es escritorio marrón liso con el pie del monitor; sin teclado ni rótulo (a diferencia de Q1i/Q3, que sí tienen teclado, mouse y chip). Es el golpe de "EL OTRO". | En P5i volver a la mirada de r2 o centrar el monitor (sin BAJA_INS), o poner un chip/rótulo abajo como en Q1i/Q3. |
| 2 | 24,20-26,27 · 28,87-30,80 · 39,77-41,33 | `z/mouse.png`, `z/q1q3.png` | **Mota blanca suelta:** una barrita crema (~45×15 px) flota detrás del mouse, despegada (parece la rueda o un cable fuera de lugar) en los tres insertos del tablero/panel. | Pegarla al mouse (rueda dentro del cuerpo) o sacarla. |

## BAJA

| # | Segundo | Cuadro | Defecto | Arreglo sugerido |
|---|---|---|---|---|
| 3 | 7,40-7,85 (P3) | `z/p3full.png` | El tubo ya se lee apretado entre mejilla y hombro y la cabeza ladeada (r2 M4 resuelta), pero es un bulto navy oscuro sobre el saco navy, poco legible. En 7,80 la manga tapa "Fe" de "Fernández" en la pantalla y no se ve la mano. También asoma la oreja rosada como un hueco en el pelo arriba a la izquierda. | Aceptable. Si se toca: aclarar el tubo o un contraluz. |
| 4 | 2,87-3,6 · 12,03-12,90 · 20,33-20,80 | `h/h0.png` (3,0), `h/h2.png` (12,0) | Lucas con media cabeza cortada en el borde izquierdo al arrancar P1b y en el general de P3r/P5f (r2 #7, sin cambio). | Abrir 5-8 % o correr la cámara. |
| 5 | 26,27-26,77 | `cortes/c26.27.png` | Cenital Q2: cabeza de Lucas enorme y cortada, celular chico (r2 #11, sin cambio). | Cámara más cerrada sobre el celular. |
| 6 | 7,87-10,03 | `z/plan2.png` | "OBLIGACIÓN" ≈ 28 px y "Panadería Marcelo" ≈ 32 px (más chicos que el resto, ≥ 40 px). Letras de columna A-D ≈ 20 px. (r2 #12, sin cambio.) | "IMPUESTO"/"OBLIG." y misma letra en la fila. |
| 7 | 24,2-26,3 | `z/q1q3.png` | "vence 18" / "vence 17" y nombres con inicial ≈ 34-36 px: al límite. | +4 px si se toca el tablero. |
| 8 | 39,17-39,77 | `cortes/c39.17.png` | Belén levanta un puño (no pulgar) y mira a cámara (r2 #13, decisión del constructor). | Aceptable. |
| 9 | portada | `z/ult_portada.png` | Sin cambios desde r2 #14: los puños chocados en el centro se leen como festejo, no como "¿quién es yo?". Todo lo demás cumple (personajes arriba, sello CONTABLES, texto entre 285 y 1635, sin texto del video). | Separar las manos (opcional). |

## Estado de r2

| r2 | Estado |
|---|---|
| M1 · burbujas encimadas 6,30 | **Resuelto.** La burbuja de Lucas sale en ≈ 6,03 y la de Belén entra en ≈ 6,30: 8 cuadros sin burbuja, nunca encimadas (`cortes/c6.10.png`). |
| M2 · "Enviado ✓" de 1 cuadro | **Resuelto.** Entra en 35,39 (cuadro 15 de `cortes/c35.39.png`) y se ve hasta 36,10: 0,7 s. |
| M3 · título de la planilla cortado | **Resuelto.** "VENCIMIENTOS · NOVIEMBRE (compartida)" entero desde 7,87; columna E fuera desde el primer cuadro; en P5i "EL OTRO" con su recuadro entra entero (≈ 10 px de margen). |
| M4 · tubo parado en P3 | **Resuelto** (tubo inclinado entre oreja y hombro, cabeza ladeada); queda BAJA 3 de legibilidad. |
| M5 · franja vacía arriba de los insertos | **Parcial.** Q1i y Q3: franja navy arriba ≈ 300 px y abajo escritorio con teclado, mouse y chip: bien. P5i: se pasó al escritorio vacío abajo → MEDIA 1. |
| B6 · tajada de Lucas en P1/Q1/Q4 | **Resuelto** (solo queda su mano/escritorio al fondo). |
| B8 · mano de Lucas cruzando la cara (Q5l) | **Resuelto.** El brazo sube en arco por el costado (41,33-41,50), el puño pasa por delante del pecho, no de la boca. |
| B9 · cola de la burbuja de Fernández | Sin cambio visible (cola hacia Adriana en 15,95-18,55). Menor. |
| B10 · panel que no sumaba | **Resuelto.** 117 = 12+54+51, 126, 135, 138, 141 = 20+62+59; Presentados + Por vencer = 164 en cada cuadro. |
| B1 último cuadro | **Resuelto.** El último cuadro (47,2) muestra la tarjeta entera (`z/ult_portada.png`). |
| B11, B12, B13, B14 | Sin cambio → BAJAS 5, 6, 8, 9. |

## Revisado sin defectos
Ortografía de burbujas, rótulos, cartel ("Un sistema de vencimientos más tarde…"), interfaz y tarjeta; coherencia de fechas
(IVA 18 / BPS 17; "15 de diciembre · vence en 3 días"; "Presentado ✓ 15/12"); "Sin responsable" 3 → 0; el teléfono pasa del
cartel "FERNÁNDEZ" a la pantalla verde al colgar (43,8), coherente. Sin texto fantasma, sin texturas vacías, sin geometría
atravesando caras, sin pantallas lisas en transiciones (el iris de 23,43 abre sobre la escena), sin texto blanco sobre claro.
Gancho en el cuadro 0 (ESTUDIOS CONTABLES + "Día 19, 9:05." + llamado en curso). Cierre: tarjeta 44,22-47,27 (3,05 s),
pie ≥ 36 px y dentro de márgenes.
