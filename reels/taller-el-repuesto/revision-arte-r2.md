# taller-el-repuesto · revisión de arte r2 (QA visual sobre el MP4 final)

Fuente: `renders/taller-el-repuesto-final.mp4` (53,27 s, 1080x1920, 30 fps). Solo ffmpeg, sin Chrome.
Método: cuadros cada 0,25 s (213, hojas `/tmp/claude-0/rev/taller-el-repuesto-arte-r2/h0..h8.png`), tiras de 7 cuadros a
30 fps en los 30 cortes (`.../cortes/g0..g2.png`), tiras a 30 fps de "Mañana." del jueves (`cortes/manana.png`,
`cortes/manana30.png`) y de P3s (`cortes/pararse.png`), 30 cuadros a tamaño completo (`.../full/t*.png`) y la portada.

**Veredicto: no se entrega así.** 2 defectos de gravedad alta (uno nuevo de la r1, uno que la corrección de M6 no resolvió),
4 media, 8 baja.

## Alta

| # | Segundo | Defecto | Cuadro | Corrección |
|---|---|---|---|---|
| A1 | 11,33-11,88 (P2c, jueves) | **La burbuja "Mañana." de Óscar dura 4 cuadros (11,20-11,33) y desaparece mientras él todavía la dice** (o9 = 11,23-11,88). Sin sonido, el remate de la regla de tres ("Mañana." por segunda vez) no está: queda el rótulo rojo solo. Causa: `tres.js` línea 1593, `habla("o9", …, { hasta: T.rot1 + 0.05 })`. | cortes/manana30.png, full/t11.5.png | `hasta` al fin de o9 (+0,1 s); el rótulo está abajo a la izquierda y no choca con la burbuja. |
| A2 | 19,40-19,97 (P3s, "Óscar se para") | **Óscar atraviesa la caja al pararse**: el torso baja dentro de la tapa y la mano y el antebrazo se hunden en la etiqueta/remito (19,5-19,9). En ~19,97 **salta de golpe** de agachado sobre la caja a parado detrás con los pies fuera de la caja (teletransporte). Es el plano del remate. | cortes/pararse.png (fila 2), full/t19.5.png | Animar la subida sin bajar la pelvis (despegar las caderas de la tapa hacia arriba y atrás) y que el paso atrás sea continuo hasta la pose del push-in; o cortar a P3k antes de que se hunda. |

## Media

| # | Segundo | Defecto | Cuadro | Corrección |
|---|---|---|---|---|
| M1 | 32,72-34,83 (Q2) | Mejor que en r1 (se ven las manos de Hugo con la caja), pero: la burbuja "Óscar, el radiador." le tapa la frente y el ojo a Hugo; **el 40 % de abajo sigue siendo el frente navy del mostrador, vacío**; el lector de Maxi (34,3) es un bloque navy con un puño encima, no se lee como lector. | full/t33.0.png, full/t34.3.png | Cámara más baja/encuadre más cerrado (mostrador al tercio de abajo), burbuja más arriba o Hugo más bajo; lector con forma de pistola y luz roja. |
| M2 | 5,42-5,82 (P1p, la pausa) | Más grandes que en r1 (cabezas ~200 px, sin el árbol), pero **Óscar tocado por el borde izquierdo (hombro y brazo cortados) y Maxi cortado por el derecho (media cara)**; el centro del cuadro es mostrador vacío. | full/t5.6.png | Acercarlos entre sí o abrir 10 %: los dos enteros. |
| M3 | portada.png | **Óscar cortado por el borde derecho** (media cara, en sombra por el velo, se lee como una mancha marrón); arriba (y 0-500) casi vacío. La `chica` "Jueves, otra vez." ocupa 2 renglones a casi el tamaño de la `grande` y le resta fuerza a "¿Y el radiador?". Textos dentro de y 285-1635 (sello 300-410, "RADIADOR?" hasta ~1590): bien. | portada.png, port.png | Fondo limpio con Óscar entero (o Walter más al centro y Óscar de 3/4 entero); `chica` de 1 renglón ("Jueves, 18:00." o "Otra vez."). |
| M4 | 28,20-28,90 (Q1t) | El inserto de la tablet arranca con **el 55 % inferior de la pantalla en blanco liso** (antes de la tarjeta "Pedido a:"), 0,7 s. Ya lo dice CLAUDE.md: nada de pantallas lisas. | h4 fila 3, full/t28.4.png | Mostrar otros renglones de la orden (mano de obra, otros repuestos en gris) o que la tarjeta entre antes. |

## Baja

| # | Segundo | Defecto | Cuadro | Corrección |
|---|---|---|---|---|
| B1 | 0-1,76 | El papel "ESPERA RADIADOR" sigue sin verse en el cuadro 0 (el parabrisas queda fuera); el vano del radiador se intuye por la batería. | full/t0.0.png | Opcional: el papel sobre el capó abierto. |
| B2 | 19,97-21,24 (P3k) | Push-in a la tapa con Óscar sin cabeza: torso, manos colgando y piernas cortados por el borde de arriba 1,3 s. | h3 fila 2 | Aceptable; mejor que entre solo de la cintura para abajo. |
| B3 | 11,28-12,28 | La línea guía del rótulo rojo al auto casi no se ve (fina, crema sobre gris). | z12.png | Más gruesa (6-8 px) o en rojo apagado. |
| B4 | 42,4-43,4 (Q4d) | "Óscar le da la llave": la llave no se ve, las manos se tocan vacías. | full/t43.0.png | Llave 3D con llavero verde. |
| B5 | 43,5-44,7 | La sombrilla levantada se mete por detrás de la burbuja "¡A La Paloma!". | full/t44.2.png | Burbuja a la derecha o sombrilla más baja. |
| B6 | 50,24 (corte a C) | Óscar tiene el mate en la mano en Q4b y en el cierre ya no (salto de continuidad). | full/t49.0.png, full/t50.5.png | Mate en la mano o en el atril. |
| B7 | 39,43-40,21 (Q3) | "11:14" en la barra "Avisado" ~28 px. | full/t39.8.png | ≥ 36 px. |
| B8 | 34,3 (Q2, scan) | Maxi solo entra como un brazo desde el borde derecho. | full/t34.3.png | Aceptable si el lector se lee (ver M1). |

## Estado de los defectos de r1

- **A1 (Hugo sin teléfono): resuelto.** Celular en la mano contra la oreja (15,0). La pantalla "Mecánica Óscar · en llamada" es muy chica para leerse, pero el teléfono se entiende.
- **M1 (caja aplastada flotando): resuelto.** Maxi la lleva con las dos manos adelante (46,1-47,7).
- **M2 (Hugo cabeza sobre la caja): parcial.** Ahora hay manos; sigue la franja navy vacía y el lector ilegible (M1 de r2).
- **M3 (P1p chicos, Óscar cortado): parcial.** Más grandes y sin el árbol; los dos siguen tocando los bordes (M2 de r2).
- **M4 (P3w Walter chico, Óscar no tapa la caja): resuelto.** Primer plano de Walter y contraplano de Óscar delante de la caja.
- **M5 (Q1 de perfil, tablet cortada): resuelto.** Por encima del hombro, tablet entera, dedo en el botón.
- **M6 (Óscar sale disparado): NO resuelto, cambió de forma.** Ya no sale de cuadro, pero atraviesa la caja y se teletransporta (A2 de r2).
- **M7 (sombrilla en la nuca, Óscar cortado): resuelto.** La sombrilla queda separada de la cabeza y Óscar entero (40,2-43,4).
- **M8 (rótulo de Q3 tapa a Daniel): resuelto.** El rótulo va arriba de la tablet.
- **M9 (rótulo rojo tapa la caja): resuelto**, pero el cambio de la burbuja rompió "Mañana." (A1 de r2); la guía casi no se ve (B3).
- **M10 (cejas despegadas en perfil): resuelto.** En los perfiles de 29,8-31,2, 41,8, 46,8 y 48,2 las cejas quedan pegadas.
- B1 sigue (B1 de r2). B2 resuelto (el cartel de Hugo ya no se corta; no aparece). B3 sin cambio, aceptable. B4 resuelto (rotulitos 40-60 px, cursor fuera de "proveedor"). B5 resuelto (cabeza entera, tilde dentro; la tablet "2" se ve en Q4b, no en el cierre: aceptable). B6 no aplica. B7 resuelto. B8 resuelto. B9 resuelto (hora crema). B10 resuelto (Óscar mira a Maxi en "Tirala.").

Sin texto fantasma, sin cuadros negros en los 30 cortes (todos limpios a 30 fps; la burbuja entra 1 cuadro después del
corte, normal), sin texto blanco sobre claro, ortografía de burbujas, chips, tablet, celular y tarjeta correcta. El cartel
(24,05-26,60) arranca y sale limpio (iris sin agujero negro). Cierre 50,24-53,23: cabeza entera, "LLEGÓ" dentro del recuadro,
textos chicos ≥ 40 px.
