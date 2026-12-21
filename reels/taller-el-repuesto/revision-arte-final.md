# taller-el-repuesto · revisión de arte FINAL (QA visual sobre el MP4 final, N=4)

Fuente: `renders/taller-el-repuesto-final.mp4` (53,2 s, 1080x1920, 30 fps). Solo ffmpeg, sin Chrome.
Método: 213 cuadros cada 0,25 s (hojas `/tmp/claude-0/rev/taller-el-repuesto-arte-final/h/h0..h8.png`); 29 cortes detectados
con scdet, cada uno a 30 fps (-2/+3 cuadros: `cut1.png`, `cut2.png`); tiras a 30 fps de P3s (`c1.png`), P3w/P3r (`c2.png`),
Q2 (`c3.png`), Q4a (`c4.png`), Q4b (`c5.png`, `c6.png`); cuadros completos en `F/`; recortes a tamaño real del cierre y de la
tablet (`cierre.png`, `q.png`); portada (`port.png`).

**Veredicto: SE ENTREGA.** 0 altos, 1 medio, 7 bajos.

## Alta
Ninguno.

## Media

| # | Segundo | Defecto | Cuadro |
|---|---|---|---|
| M1 | 32,70-33,35 (Q2, entrada de Hugo con la caja) | Los primeros ~0,65 s del plano siguen mostrando **la cabeza de Hugo apoyada sobre la caja**, sin torso ni manos (resto de M2 de r3). Desde 33,4 da el paso y se ven pecho, brazos y manos en el banco: se resuelve solo, pero el arranque del plano es el mismo defecto. Ya no están los palitos sueltos. | c3.png (0,2-0,83), F/t32.8.png |

## Baja

| # | Segundo | Defecto | Cuadro |
|---|---|---|---|
| B1 | 33,8-34,7 (Q2) | Después del paso, la nuca de Hugo queda cortada por el borde izquierdo (la cara se ve entera). | F/t34.0.png, F/t34.5.png |
| B2 | 44,70-45,20 (Q4a) | El plano arranca con el lugar vacío y el auto de Graciela chico al fondo a la derecha (0,5 s); desde 45,2 entra grande y entero (≈75 % del ancho). Mucho mejor que r3. | c4.png |
| B3 | 45,25-46,0 (Q4a) | La línea guía del rótulo "Salió al otro día" cruza la matrícula y la parrilla ("SAF 22\|90"). | F/t45.5.png |
| B4 | 29,8-32,7 (Q1d) | Maxi sigue cortado por el borde izquierdo (medio cuerpo). Aceptable como plano a dos. | F/t30.0.png, F/t31.6.png |
| B5 | 15,8-16,2 (P3p) | El celular de Óscar toca el borde derecho. | F/t15.8.png |
| B6 | 21,30-21,83 (P3w) | La burbuja "¿Llegó?" tapa la parte de arriba del pelo y los lentes de sol de Walter (la cara se ve entera). | F/t21.3.png |
| B7 | 21,87-24,0 (P3r) | La etiqueta de la caja se ve al revés detrás de las piernas de Óscar (coherente, distrae poco). | F/t22.5.png |

## Puntos pedidos

- **P3s (19,2-20,0): OK.** Óscar se para hacia adelante con las piernas por delante de la caja, sin atravesarla ni saltar de pose
  (30 fps, c1.png); sale por la izquierda mientras la cámara baja a la tapa; la tapa se lee 19,9-21,2.
- **P3w (21,23-21,83): OK, A1 de r3 resuelto.** Walter de frente, cabeza entera, sin la nuca de Óscar en cuadro (ver B6).
- **P3r (21,87-24,0): OK** (B7).
- **P3h/P3p (14,4-16,2): OK.** Hugo con el celular contra la oreja, el cartel "HUGO…" ya no asoma cortado; B5.
- **Q1t (28,0-29,8): OK.** La tablet dice "Pedido" y luego la tarjeta; textos legibles a tamaño real. **Q1d:** B4.
- **Q2 (32,7-34,8):** M1 y B1. El lector se lee.
- **Q4a (44,7-46,0): OK** salvo B2/B3; M3 de r3 resuelto.
- **Burbuja "Tirala. / Me compré / un banquito." (48,7-50,2): OK**, tres renglones con margen; M1 de r3 resuelto. Óscar se
  sienta en el banquito en continuidad (48,6-48,9), sin saltos.
- **Cierre (50,23-53,2, 3,0 s):** cabeza entera, LLEGÓ en el recuadro verde, texto y scalerics.com legibles a tamaño real.
- **Cuadro 0:** "TALLERES MECÁNICOS" grande + chip + escena en curso. (Papel ESPERA RADIADOR apagado a propósito: no cuenta.)
- **Portada: OK.** Walter con sombrilla y Óscar (de espaldas, 3/4) en la mitad de arriba, `grande` "¿Y EL RADIADOR?", `chica`
  "Jueves, 18:00.", sello "TALLERES" verde, navy con velo, sin texto del video, todo entre y 285 y 1635.

## Ítems de r3

- A1 (nuca de Óscar en P3w): resuelto.
- M1 (burbuja a lo ancho): resuelto.
- M2 (Hugo cabeza sobre la caja): resuelto a partir de 33,4; queda el arranque (M1 de esta revisión).
- M3 (Q4a auto chico): resuelto (queda B2).
- B1 (Maxi cortado): sigue (B4). B2 (tablet chica en Q1): aceptable. B3 (etiqueta al revés): sigue (B7). B4 (cartel HUGO): resuelto.
  B5 (celular cortado): casi (B5). B6 (portada): igual, cumple.

Sin texto fantasma, cuadros negros ni pantallas lisas en los 29 cortes. El cartel (24,03-26,5) entra y sale limpio y el iris abre
sobre la escena. El celular oscuro "11:11" (35,87-36,1) es el que se ilumina, a propósito. Ortografía de burbujas, chips, tablet,
celular y tarjeta: correcta.
