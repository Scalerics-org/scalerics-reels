# contable-quien-presento · revisión de arte r2 (QA visual independiente sobre el MP4 final)

Material: `renders/contable-quien-presento-final.mp4` (1080x1920, 30 fps, 47,27 s) y `portada.png`.
Cuadros cada 0,25 s en `renders/qa-r2/f/qNNNN.png` (N = segundo × 4; q0124 = 31,00 s), hojas `renders/qa-r2/h0-h7.png`
(cada hoja 24 cuadros: cuadro k de la hoja i = (24·i + k) / 4 s; el rótulo rojo "2}" de las hojas es un error de drawtext, ignorarlo),
tiras de 30 fps ±0,5 s alrededor de cada corte en `renders/qa-r2/cortes/c<t>.png` (el número rojo es el cuadro desde t-0,5),
detalles en `renders/qa-r2/z/`.
Cortes detectados (scene > 0,12): 2,87 · 5,00 · 6,10 (paneo) · 7,40 · 7,87 · 10,03 · 10,63 · 12,03 · 12,90 · 18,57 · 19,13 ·
20,33 · 20,80 · 23,43 (iris) · 24,20 · 26,27 · 26,77 · 27,53 · 28,87 · 30,80 · 33,50 · 36,10 · 39,17 · 39,77 · 41,33 · 43,33 · 44,22 (tarjeta).

**Veredicto: casi.** Ninguna ALTA. Quedan 5 MEDIAS chicas y localizadas (un cuadro de texto encimado, un "Enviado ✓" de un
solo cuadro, el título de la planilla cortado, el tubo parado en el aire en P3 y la franja vacía arriba de los insertos).
Las cinco ALTAS de r1 quedaron resueltas. Con las MEDIAS 1-4 corregidas (son de minutos), se entrega.

## ALTA
(ninguna)

## MEDIA

| # | Segundo | Cuadro | Defecto | Arreglo sugerido |
|---|---|---|---|---|
| 1 | 6,30 (1 cuadro) | `z/burbuja6.png` (4.ª fila), `cortes/c6.10.png` cuadro 21 | **Dos burbujas encimadas:** en el paneo de Lucas a Belén, la burbuja de Lucas que se va y la de Belén que entra coinciden un cuadro: se lee "Yo Yo pensé que vos" con letras dobles. Además entre 6,10 y 6,27 la burbuja de Lucas (sin cola) queda sobre el plano de Belén. | Que la burbuja de Lucas termine de salir (opacidad 0) antes de que entre la de Belén, o que la de Belén entre 2-3 cuadros después. |
| 2 | 36,07 (1 cuadro) | `z/enviado2.png`, `cortes/c36.10.png` cuadro 14 | **"Enviado ✓" dura un solo cuadro.** La pastilla aparece en 36,07 y la tarjeta del comprobante desaparece en 36,10: no se ve, y si se ve es un parpadeo. El golpe del plan ("el comprobante sale al chat · Enviado ✓") se pierde. | Que "Enviado ✓" entre en ~35,4 (después de "Te mando el comprobante") y quede ≥ 0,5 s antes de que la tarjeta salga. |
| 3 | 7,87-10,03 y 18,57-19,13 | `z/planilla.png`, `f/q0036.png`, `f/q0076.png` | **El título de la planilla está cortado en el borde izquierdo: se lee "ENCIMIENTOS · NOVIEMBRE"** durante todo el inserto (y "¿LISTO"/"sí" a medias en el borde derecho en 7,87-8,3). Es la pantalla protagonista del remate. | Correr el contenido del canvas ~40 px a la derecha (o la cámara del inserto un poco a la izquierda) para que entre "VENCIMIENTOS" entero; la columna E afuera entera desde el primer cuadro. |
| 4 | 7,40-7,85 (P3) | `z/p3tubo.png`, `cortes/c7.40.png` | **El tubo queda parado en el aire al costado de la cabeza** (vertical, sin mano, el auricular a la altura del pelo y el micrófono sobre el hombro) mientras la izquierda gira el monitor. Mejoró respecto de r1 (ya no flota lejos), pero no se lee "apretado con el hombro". | Inclinar el tubo ~60-70° (horizontal, pegado entre oreja y hombro, la cabeza ladeada hacia él) o que lo deje en la cuna antes de girar el monitor. |
| 5 | 7,87-8,25 · 18,57-19,13 · 24,20-26,27 · 28,87-30,80 | `f/q0031.png`, `f/q0074.png`, `f/q0100.png`, `f/q0118.png` | **Franja vacía arriba de los insertos del monitor:** y 0-560 navy liso (≈ 30 % del cuadro) sin nada cuando no hay burbuja (P5i entero, Q1i hasta que entra el contador, Q3 entero). Lo del tamaño de letra de r1 quedó resuelto (tablero y panel ≥ 36 px). | Subir la pantalla con la cámara (el monitor a y ~300-1100) o usar la franja: el chip/rótulo del plano arriba ("Cada vencimiento, con nombre" y "Nada queda de nadie" arriba en vez de abajo). |

## BAJA

| # | Segundo | Cuadro | Defecto | Arreglo sugerido |
|---|---|---|---|---|
| 6 | 0,00-2,85 · 23,43-26,2 · 30,80-33,5 | `f/q0000.png` (x 0, y 330-360), `f/q0011.png`, `f/q0094.png` | Asoma una tajada de Lucas (un lente y medio ojo) en el borde izquierdo del plano general de Adriana (también en Q1 y Q4). | Sacarlo del cuadro del todo (cámara 3-4 % a la derecha) o dejarlo entrar entero. |
| 7 | 2,87-5,00 · 12,03-12,90 · 20,33-20,80 | `f/q0012.png`, `f/q0048.png`, `f/q0082.png` | Lucas con media cara cortada por el borde izquierdo en el contraplano de P1 y en los generales de P3r/P5f. | Abrir 5-8 % o correr la cámara a la izquierda. |
| 8 | 41,34-41,40 (2 cuadros) | `cortes/c41.31.png` cuadros 11-12 | Al levantar la mano, Lucas la pasa por delante de la boca/barbilla (arranca con la mano en la cara). | Que el arco del brazo salga hacia el costado (hombro afuera) en vez de cruzar la cara, o arrancar con la mano ya en el hombro. |
| 9 | 15,95-18,55 | `f/q0067.png`, `cortes/c15.88.png` | La burbuja de teléfono "¡Gracias, Adriana! ¿Y lo del BPS?" tiene cola hacia la cabeza de Adriana (las otras burbujas de Fernández no tienen cola). Se entiende por la cabecera, pero es incoherente y podría leerse como dicha por ella. | Sin cola, como las demás de Fernández (o cola hacia el tubo). |
| 10 | 28,87-29,6 | `f/q0116.png`, `cortes/c28.87.png` | Panel del mes: al arrancar dice "Presentados 118" pero 12 + 54 + 51 = 117 (y en el conteo 128 vs 126, 139 vs 138). El final 141 = 20 + 62 + 59 sí cierra. | Que las filas por persona sumen el total en cada cuadro (p. ej. Adriana 13/24 al arranque). |
| 11 | 26,27-26,77 | `f/q0105.png`, `cortes/c26.27.png` | Cenital de Q2: la cabeza de Lucas enorme y cortada arriba/izquierda bajo el chip; el celular es chico y la vibración casi no se lee (r1 #20, mejoró poco). | Cámara más alta y más cerrada sobre el celular, con la mano entrando. |
| 12 | 7,87-10,03 | `z/planilla.png` | Encabezado "OBLIGACIÓN" ~22 px y las letras de columna A-D ~20 px (el resto de la planilla está bien, ≥ 40 px). | Abreviar a "OBLIG." o "IMPUESTO" en el tamaño de "VENCE". |
| 13 | 39,17-39,77 | `cortes/c39.17.png` | Belén levanta un puño-mitón (no un pulgar) y mira a cámara (r1 #17, sin cambios, decisión del constructor). | Aceptable; si se toca, que mire a su pantalla. |
| 14 | portada | `z/portada.png` | Lucas y Belén chocan los puños en el centro: se lee como festejo/complicidad, no como "¿quién fue?". El lente lejano de Lucas sobresale del contorno de la cara. "SCALERICS" en y ≈ 1656 (plantilla común). Todo lo demás bien: personajes en la mitad de arriba, sello "CONTABLES" en 330, texto entre 285 y 1635, sin texto del video. | Separar las manos (cada uno en su teclado o señalándose); girar Lucas 10° a cámara. |

## Estado de los defectos de r1

| r1 | Estado |
|---|---|
| 1 · tubo lejos de la oreja (cuadro 0, Q4) | **Resuelto.** Tubo en la oreja con la mano en la mejilla en P1, Q4, Q4m, Q4w (`z/g1.png`). |
| 2 · P3 tubo flotando | **Parcial** → MEDIA 4 (ahora pegado a la cabeza pero vertical y sin apoyo). La cara entra entera. |
| 3 · P4/P5 sin teléfono | **Resuelto.** Tubo visible en la oreja todo P4/P5, brazo doblado. |
| 4 · burbuja de Adriana apuntando a Belén | **Resuelto.** Q4b sin burbuja. |
| 5 · "Presentado por: Lucas" encima de la fila equivocada | **Resuelto.** Dentro de la fila IVA, opaca desde el primer cuadro; las cinco filas "Presentado ✓". |
| 6 · push-in que cortaba CLIENTE | **Resuelto** (Fernández entero). Nuevo: título "ENCIMIENTOS" cortado → MEDIA 3. |
| 7 · insertos: franja vacía y letra chica | Letra: **resuelto** (tablero, panel y celular ≥ 36 px). Franja vacía: **sigue** → MEDIA 5. |
| 8 · "Mío." tapando el celular, letra chica | **Resuelto.** |
| 9 · anteojos rotos al bajar la vista | **Resuelto.** |
| 10 · mano en la sien atravesando el pelo | **Resuelto** (se sacó la mano). |
| 11 · tarjetas encimadas en 38,0 | **Resuelto** (el comprobante sale en 36,10, la burbuja entra en ~36,17). Pero "Enviado ✓" quedó de 1 cuadro → MEDIA 2. |
| 12 · mano de Lucas cortada en Q5l | **Resuelto** (entra entera). Nuevo: cruza la cara al subir → BAJA 8. |
| 13 · iris cortando el texto del cartel | **Resuelto** (el texto se va antes de abrir el iris). |
| 14 · Lucas cortado en P1 | **Parcial** → BAJA 6 (queda una tajada en el borde). |
| 15 · "Enviado ✓" pisando "Comprobante" | **Resuelto** (en la cabecera), pero ver MEDIA 2. |
| 16 · perfiles con ojo tapado, aro de Belén | **Resuelto.** |
| 17 · "pulgar" de Belén | **Sin cambios** (decisión) → BAJA 13. |
| 18 · cartel fuera del 80 % | **Resuelto.** |
| 19 · cierre sin colgar, tarjeta 3,4 s | **Resuelto** (cuelga 43,6-44,0; tarjeta 44,22-47,27 = 3,05 s). |
| 20 · cenital de Q2 | **Parcial** → BAJA 11. |
| 21 · portada | **Resuelto** (caras enteras, sello en 330); "SCALERICS" 1656 es de la plantilla. |

## Revisado sin defectos
Ortografía de burbujas, rótulos, cartel, interfaz y tarjeta ("dieciséis", "Setiembre", "presentó", comillas de "yo");
coherencia: IVA vence 18 / BPS 17 en planilla, tablero y celular; "15 de diciembre · vence en 3 días" → 18; "Presentado ✓ 15/12"
= "Presentado el quince"; $ 7.300; 72 clientes; 141 + 23 = 164 = 24 + 70 + 70; Sin responsable 3 → 0 con cada asignación.
Sin texturas negras ni pantallas vacías, sin texto blanco sobre claro, sin texto fantasma fuera de la MEDIA 1, sin transiciones
desde un agujero oscuro (el iris abre sobre la escena). Cierre: tarjeta y pie ≥ 40 px, dentro de márgenes.
