# taller-el-rayon · revisión de arte r3 (QA visual sobre el MP4 final)

Fuente: `renders/taller-el-rayon-final.mp4` (53,31 s, 1080x1920, 30 fps, render 22-12 10:27). Solo ffmpeg, sin Chrome.
Método: cuadros cada 0,25 s con el tiempo impreso (213 cuadros, hojas `/tmp/claude-0/rev/taller-el-rayon-arte-r3/h/h01..h09.png`),
tiras cuadro a cuadro a 30 fps (10 cuadros, de -0,17 a +0,13 s) en los 37 cortes de `assets/tiempos3d.js`
(`.../c/rows/r01..r37.png`, juntas en `.../c/grid0..grid6.png`), tiras de 30 fps de "Ah." (`.../c/ah.png`), de los lentes
(`.../c/lentes.png`) y del arranque de Q4k (`.../c/q4k.png`), 40 cuadros a tamaño completo (`.../full/t*.png`, comparados de a 4
en `.../c/a..j.png`), recortes `.../c/p3walter.png`, `.../c/panza.png`, y `portada.png` con la zona 4:5 marcada (`.../c/portada.png`).

**Veredicto: SE ENTREGA. Sin defectos de gravedad alta.** 2 medios y 8 bajos, ninguno roto: son de puesta de cámara y de
continuidad chica. Cortes limpios en los 37 (sin cuadros negros, sin texto fantasma, sin pop de objetos), cartel con corte seco
de entrada (23,20) e iris limpio de salida (26,03-26,10), ortografía correcta en burbujas, rótulos, chips, cartel, orden, chat,
panel y cierre.

## Lo nuevo de r2, verificado
- **Cámara nueva de P3 (11,72-14,89):** Óscar entero y de frente, sin columna (M2 corregido en lo que pedía). Pero Walter queda
  de espaldas y cortado por el borde derecho, y la guía del rótulo ahora termina en su espalda (N13, medio).
- **Q4k (44,49-46,73):** ahora está la puerta detrás y la llave con control en la mano (M6 corregido). Pero el plano sigue
  arrancando 0,6 s con la nuca de Walter (N8 a medias, medio).
- **Q4w (42,79-44,49):** cara entera de Walter y la tablet con la comparación en cuadro a la izquierda (N1 corregido). La tablet
  queda chica (~28 % del ancho) pero se reconoce: viene del inserto de 1,8 s.
- **Lentes (48,37-49,07):** ya no atraviesan el pelo ni la frente; bajan por delante de la cara (N3 corregido en lo grave). Quedan
  dos detalles bajos (N3b).
- **Luz de reserva:** se prende el surtidor amarillo-naranja junto a la E en 8,43 y se lee hasta 9,55 (B2/N12 corregido).
- **Whoosh/insertos P1r y Q4r:** el corte llega antes del giro de la cabeza; no hay cuello roto (N4 corregido).
- **Cierre sin tablet:** Óscar con las manos al costado; no hay rectángulo negro (N10 corregido). Detalle bajo N16.
- **P3k (18,93-19,43):** Walter camina con la llave (llavero verde) en la derecha, a la altura de la cadera (N2 corregido).
- **Q1 (26,18-28,48):** Walter entero con la cara de perfil, Óscar a la izquierda con la tablet (N6 corregido).
- **Q1t:** el rótulo sale a 33,38 y "Enviar a Walter" → "Enviado ✓" se lee entero (N7 corregido).

## Estado de los defectos de r2

| # | Estado | Nota (segundo, cuadro) |
|---|---|---|
| M2 plano a dos de P3 | **Corregido** (con un problema nuevo, N13) | full/t12.5.png, t14.0.png |
| M6 Q4k sin llave ni puerta | **Corregido** | full/t45.5.png, t46.9.png |
| N1 Q4w cortado y sin tablet | **Corregido** | full/t43.0.png, t43.8.png |
| N2 llave de la nada | **Corregido** | full/t19.1.png, t19.3.png |
| N3/M7 lentes atraviesan | **Corregido** en lo grave; quedan detalles bajos (N3b) | c/lentes.png |
| N4 cabeza ladeada antes del inserto | **Corregido** | c/grid0.png (fila 1), c/grid4.png (fila 5) |
| N5 brazo en T al arrancar "Ah." | **A medias**: ya no al arrancar el plano, pero 1 cuadro en 18,40 (N5b, bajo) | c/ah.png |
| N6 Q1 Walter cortado | **Corregido** | full/t26.5.png |
| N7 rótulo tapa "Enviado" | **Corregido** | h/h06.png (33,25-33,75) |
| N8 Q4k nuca | **A medias** (medio, ver abajo) | c/q4k.png |
| N9 neumático en el inserto del dedo | **Corregido** (queda un borde oscuro chico abajo a la derecha) | h/h01.png |
| N10 tablet negra en el cierre | **Corregido** | c/grid6.png |
| N11/M9 guantera navy vacía | **A medias**: la mitad de arriba sigue navy lisa con la burbuja (10,27-11,17) | full/t10.6.png · bajo |
| N12/B2 luz de reserva | **Corregido** | c/grid1.png (fila 1), full/t8.7.png |
| N-port | Sin cambio, aceptable | c/portada.png |
| B1 P1w Walter cortado | **No corregido**: 3,85-4,96 Walter cortado por el borde derecho | full/t4.3.png · bajo |
| B3 hoja de ingreso | **A medias**: en 6,10-6,26 "bjetos"/"irma" tocan el borde izquierdo | c/grid0.png (fila 6) · bajo |
| B4 "Ah." mano | **No corregido**: la mano sube detrás de la oreja, no toca los lentes (18,47-18,9) | c/ah.png · bajo |
| B5 textos chicos | Sin cambio (~30-34 px en chat y orden) | bajo |
| M4 Q1f nuca grande | Sin cambio (28,48-30,41) | full/t29.0.png · bajo |

## Defectos nuevos o que siguen

### Media
| # | Segundo | Defecto | Cuadro | Arreglo |
|---|---|---|---|---|
| N8 (sigue) | 44,50-45,10 (Q4k), y giro 45,07-45,20 | El plano arranca con Walter de espaldas a cámara mirando la puerta: 18 cuadros de una cabeza de pelo y piel sin cara ni lentes (se lee como un huevo), y después la cabeza gira ~150° en 4 cuadros (45,07→45,20) justo cuando Maxi dice "Walter.". | c/q4k.png, full/t44.55.png, t44.8.png | Arrancar Q4k con la cabeza de Walter ya girada a 3/4 hacia Maxi (o el giro desde 44,49 en ~0,4 s con ease), o retrasar el corte a q4k ~0,5 s cortando desde Q4w. |
| N13 (nuevo, por el arreglo de M2) | 13,35-14,89 (rótulo de P3) | La guía del rótulo "Pintado de la puerta: $ 9.500…" termina en la espalda / cadera de Walter: él tapa la puerta y el rayón. Además Walter queda de espaldas y cortado por el borde derecho en todo el plano (dice "¿Y los lentes?" sin cara; los lentes casi no se ven desde atrás). | full/t14.0.png, full/t14.5.png, c/p3walter.png | Mover a Walter ~0,4 m hacia la trompa (o la cámara ~0,3 m a la izquierda) para que la puerta trasera con el rayón quede libre entre los dos y la guía caiga en el rayón; girar a Walter 3/4 hacia cámara para "¿Y los lentes?". |

### Baja
| # | Segundo | Defecto | Cuadro | Arreglo |
|---|---|---|---|---|
| N3b | 48,77-49,07 | Con los lentes ya puestos asoman medias lunas blancas de los ojos debajo de los cristales; y la mano nunca se ve en la patilla (queda abajo a la izquierda, fuera de la cara): los lentes parecen bajar solos. | c/lentes.png, full/t48.8.png | Cristales un poco más altos (o ojos escalados a 0 mientras están puestos) y la mano dentro del cuadro sobre la patilla de 48,55 a 48,75. |
| N5b | 18,40 | Un solo cuadro con el brazo de Walter recto en horizontal hacia cámara antes de subir a la cabeza (salto de pose). | c/ah.png | Interpolar el brazo desde la pose de reposo o arrancar el gesto en 18,43. |
| N14 | 49,22-50,32 (rótulo Q4s) | El rótulo "Pintado que pagó el taller: $ 0" tapa la mitad de la matrícula SBC 4127 al principio (49,2). | full/t49.6.png | Rótulo ~60 px más abajo o guía más larga. |
| N15 | 42,79-44,49 (Q4w) | Walter mira hacia arriba a la derecha, no a la tablet que está a su izquierda; el "…Qué buena foto." no mira la foto. | full/t43.0.png | Ojos/cabeza hacia la tablet (x negativo) en la pausa. |
| N16 | 50,32-50,45 | Óscar sin tablet: en los 4 cuadros antes de la tarjeta se ve un óvalo oscuro en la panza del buzo (parece un agujero/ombligo). | c/panza.png | Sacar ese botón/óvalo o que la tarjeta entre en 50,32. |
| M9/N11, B1, B3, B4, B5, M4 | ver tabla | Siguen como bajos. | | |

## Portada
`portada.png` (no cambió desde r2; el fondo limpio de 0,9 sigue igual al video): Walter llena la mitad de arriba con los lentes en
la cabeza, el rayón se ve a la derecha, "VIERNES, 18:10." / "¿Y ESTE RAYÓN?" en verde y el sello "TALLERES" quedan dentro de
y 285-1635. Sin subtítulos del video asomando. Detalle bajo: la mano de Walter está en el mentón, cerca de la boca (no la tapa).
**Bien.**
