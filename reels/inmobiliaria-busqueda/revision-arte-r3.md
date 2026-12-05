# Revisión de arte · inmobiliaria-busqueda · ronda 3

QA independiente sobre `renders/inmobiliaria-busqueda-final.mp4` (1080x1920, 30 fps, 43,77 s).
Método:
- Cuadros cada 0,25 s en 8 hojas (`h/h01..h08.png`) y cuadros a tamaño completo de los dudosos (`full/`).
- Tiras a 30 fps de ±0,2 s alrededor de los 29 cortes detectados con `select='gt(scene,0.3)'` (`c/k00..k28.png`, mosaicos `c/g0..g4.png`).
- Tiras a 30 fps de las dos entradas por la puerta (`c/puerta1.png`, `c/puerta2.png`), del gesto de señalar, del iris del cartel (`c/iris.png`), del contador de Q2 (`c/contador.png`) y de ALQUILADO (`c/alquilado.png`).
- Mezclas `m1.png` / `m2.png` y la portada reducida (`portada_s.png`).

Todo en `/tmp/claude-0/-home-user-scalerics-reels/8ed9ad3f-a75e-56ef-b85e-33961c70d3de/scratchpad/qa-inmo-r3/`.

Audio (ffmpeg ebur128 sobre el final): **integrado -14,1 LUFS, true peak -5,8 dBFS, LRA 4,4 LU** ✓. No hay clipping.

## Veredicto: CERO ALTAS. SE PUEDE ENTREGAR.
Los dos defectos altos de r2 están corregidos: la puerta ya no cruza a Agustina y el rótulo de Q2 ya no parpadea. Queda 1 media, el ojo de Agustina que se sale del perfil en los dos planos de "señala". Es el mismo tipo de defecto que r2 #5, que ahí se corrigió en 19,25 s pero sigue en estos dos planos. Si hay margen, conviene arreglarlo, pero no bloquea la entrega.

## Media
1. **13,27-13,73 s (P5) y 36,40-36,77 s (Q4) · el plano de "señala" por detrás de Agustina.**
   - En perfil, el ojo de Agustina (el blanco y la pupila) sobresale del contorno de la cara y queda flotando sobre la cara de Silvana.
   - La cabeza de Agustina tapa casi toda la cara de Silvana: se le ve medio ojo, así que no se lee que "sigue el dedo".
   - El brazo que señala apunta hacia Silvana y el escritorio, no hacia la ficha que está arriba.

   Dura ~0,45 s en cada parte. → `full/t13.3.png`, `crop_t13.png`, `full/t13.55.png`, `full/t36.6.png` (en `m1.png`, 1.er panel)

## Baja
2. **17,75-19,10 s · el inserto del post-it (r2 #9, sigue).** El post-it está delante de una masa de piel (el pulgar) y de un aro navy (la manga), que ocupan el tercio inferior. No hay dedos que lo sostengan: se lee apoyado, no agarrado. → `full/t17.9.png`, `full/t19.0.png`
3. **0,00-3,40 s · cuadro 0 (r2 #4, mejoró).**
   - La boca de Agustina, que es la que habla, queda como dos rayitas rojas en el borde del perfil.
   - El monitor se ve de atrás y su borde de post-its casi no se ve.
   - Abajo a la izquierda, el frente del escritorio deja una franja navy lisa (~y 1400-1920).

   El gancho cumple: INMOBILIARIAS entero y grande, "Octubre.", la burbuja y el cachorro. → `full/t0.0.png`, `crop_t0.png`
4. **19,13-19,60 s · ladrido.** La oreja del cachorro sigue siendo un óvalo plano y el hocico está de costado (r1 #16). El ojo de Agustina ya está bien en este plano. → `full/t19.3.png`
5. **6,6-6,9 s.** El post-it de Agustina cae sobre la base del monitor, a la vista, y no "detrás del escritorio" (r2 #7, sigue). Es una continuidad leve. → `full/t6.8.png`
6. **38,83-38,90 s (Q5).** La manga navy de Diego entra por el borde inferior izquierdo durante 1-2 cuadros como una mancha sin mano, antes de que aparezca el brazo con el post-it. → `c/alquilado.png`
7. **15,9-16,6 s (la pausa).** La ficha gris del fondo sigue chica (r2 #10). El rótulo con la guía se lee.
8. **10,43-12,5 s y 32,53-34,4 s.** En el borde derecho, la oreja y el arito de Silvana se ven grandes en primer plano, cortados. En el borde inferior izquierdo hay un cuadrado gris (el dorso de un objeto del escritorio). Es encuadre por encima del hombro y no molesta, pero ensucia los bordes. → `full/t10.5.png`

## Ítems pendientes de r2
| # r2 | Defecto | Estado r3 |
|---|---|---|
| 1 (alta) | El marco de la puerta cruza la cara de Agustina | **Corregido.** La puerta abre por detrás y no le pasa ninguna barra por delante en las dos entradas, revisadas a 30 fps (`c/puerta1.png`, `c/puerta2.png`) |
| 2 (alta) | El rótulo de Q2 aparece 2 cuadros; la burbuja de Alberto pisa "No coinciden" | **Corregido.** El rótulo entra entero en Q2b (28,2 s en adelante) y la burbuja se va antes de "No coinciden" |
| 3 | "Te anoto. Te aviso.": la boca tapada | **Corregido.** Plano medio de Silvana con la boca a la vista (`full/t3.6.png`) |
| 4 | Cuadro 0 flojo | **Parcial** (baja #3) |
| 5 | El ojo fuera de la cara en el ladrido | **Corregido en 19,25 s.** El mismo defecto sigue en los planos de señalar (media #1) |
| 6 | Portada: Diego con post-its en la cara | **Corregido** (ver abajo) |
| 7 | El post-it cae a la vista | **Sigue** (baja #5) |
| 8 | Media cabeza de Diego en el borde en Q5 | **Corregido** |
| 9 | El post-it del inserto sin dedos | **Sigue** (baja #2) |
| 10 | La ficha de la pausa chica | **Sigue** (baja #7) |
| 11 | Las pajitas o biromes cruzan la boca de Diego | **Corregido.** Ya no hay lapicero en P6 |
| 12 | Cierre de 3,17 s | **Corregido.** Dura ~2,97 s (40,80-43,77) |
| 13 | "No coinciden: 59" de ~34 px | **Corregido.** Ahora es más grande y se lee (`full/t26.6.png`) |
| guion 1 | "Coincide con 1 búsquedas" | **Corregido.** Dice "1 búsqueda" en singular (`c/contador.png`) |

## Portada (`portada.png`)
Cumple el punto 7 de "ANTES QUE TODO":
- La escena llena la mitad de arriba: Silvana, Agustina de perfil y el cachorro, sacados de un `fondo_limpio`.
- `chica` es "Octubre." y `grande` es "¿Me avisás?" en verde.
- El sello verde dice INMOBILIARIAS.
- El fondo y el velo son navy.
- Todo queda entre y 285 y 1635.
- No asoma texto del video ni está Diego.

Detalle menor: la boca de Agustina casi no se ve, igual que en el cuadro 0.

## Lo que está bien
- No hay negros, pantallas lisas ni cuadros vacíos. El iris del cartel abre desde un punto sobre la escena (21,4-21,7 s).
- Los 29 cortes están limpios a 30 fps: no hay texto fantasma ni carteles semitransparentes, y los chips de fecha entran y salen con fundido.
- No encontré errores de ortografía ni de concordancia ("¡Conseguí!", "¿Dónde?", "Búsqueda guardada", "Martín", "Méndez", "Comentá", "1 búsqueda").
- Las interfaces se ven grandes y legibles. Los textos útiles miden ~36 px o más; los post-its de relleno son decorado.
- La tarjeta "Comentá AVISAME…" se lee bien y "scalerics.com" está en verde.
