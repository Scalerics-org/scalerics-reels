# vete-control · revisión de arte, ronda 3 (17-12)

Sobre `renders/vete-control-final.mp4` (1080x1920, 30 fps, 53,167 s). Cuadros cada 0,25 s en `renders/qa-arte-r3/f/`
(hojas `renders/qa-arte-r3/hojas/h01-h09.png`, 6 s por hoja), 31 cortes `scdet` + el iris de 27,6: 8 cuadros seguidos
desde -3 cuadros en `renders/qa-arte-r3/cortes/` (agrupados en `g0-g7.png`), cuadros completos en `renders/qa-arte-r3/full/`,
recortes `crop_*.png`, tiras `q4.png`, `q4c.png`, `p4b.png`, `m1-m3.png`.

**Veredicto: no se entrega todavía por 1 medio (R3-1, el globo de Q4c), de arreglo de una línea.** Sin altos. Todo lo de r2
de gravedad alta y media quedó resuelto.

## Defectos de r2
| # | r2 | Estado |
|---|----|--------|
| N1 | ALTA Q4c sin otoscopio, nariz en la mejilla de Coco | Resuelto: Inés 3/4 de frente, mano en el lomo, otoscopio bajado y visible en la otra mano, nada atraviesa (`full/t47.2.png`). Ver R3-1 y R3-2 |
| N2 | MEDIA Q4 "¿Coco?" Coco tapa a Inés, Bruno pegado a Gerardo | Resuelto: Coco al centro, Bruno separado con aire (`full/t43.5.png`). Inés habla de perfil (igual que el cuadro 0, aceptado en r2) |
| N3 | MEDIA Q4f masa blanca cortada | Resuelto: plano limpio de Inés (`full/t44.6.png`) |
| N4 | BAJA pata de Coco en Q1c | Resuelto (`full/t29.9.png`) |
| N5 | BAJA mano en la nuca / frasco-cuerno P4b | Resuelto (`p4b.png`) |
| N6 | BAJA cara de Coco en el borde del plano de Gerardo | Resuelto (20,0-21,7 sin Coco) |
| N7 | BAJA orejas que saltan en la sacudida | Resuelto (`cortes/c09_13.9667.png`) |
| r1 #12 | BAJA P4d mano tapa "Coco · control", cabeza de Bruno cortada | Sigue (bajo, sin cambios) |

## Nuevos
**R3-1 · MEDIA · 46,33-48,23 · Q4c "Ahora sí. Está bien."** El globo sale con `fijo(GL.i20, T.i20, 540, 330)`: sin cola y
centrado justo encima de la cabeza de Coco (que tiene la boca abierta con la lengua), mientras Inés está a la izquierda.
Se lee como que lo dice el perro. Es la línea que cierra la historia. Cuadros: `renders/qa-arte-r3/full/t47.2.png`,
`renders/qa-arte-r3/crop_q4c_globo.png`. Arreglo (`assets/tres.js` l. 1192): poner el globo sobre Inés y con cola a su
cabeza (p. ej. `ponerGlobo(GL.i20, 300, 330, ent(T.i20), <cabeza de Inés>, 1)` como los demás globos con objetivo), o
como mínimo correrlo a x ≈ 300 sobre ella.

**R3-2 · BAJA · 46,33-48,23 · Q4c**: la cara de Inés queda cortada por el borde izquierdo (mejilla y parte del ojo
izquierdo afuera, ~25 % en 46,33-46,5, ~15 % después). Se lee, pero el plano del callback mejor con la cara entera.
`renders/qa-arte-r3/full/t46.36.png`, `q4c.png`. Arreglo: KQ4C 0,1-0,15 m más a la izquierda o un poco más atrás.

**R3-3 · BAJA · 15,8-17,43 · P4 plano general**: Inés sostiene el frasco pegado al pecho de Coco (mano y frasco encimados
al perro) y en 17,3 Gerardo estira la mano al vacío: el pase no se ve antes del corte a Gerardo, que recién tiene el frasco
en 18,0. `renders/qa-arte-r3/crop_p4pase.png`, `crop_p4_mano.png`. Se tapa con el corte; opcional.

**R3-4 · BAJA · 27,6-29,7 · Q1**: la cabeza de Coco tapa la mejilla/boca de Bruno, que está detrás (`crop_q1.png`). No
habla en ese plano. Opcional.

**R3-5 · BAJA · 40,1-43,1 · Q3 llamada**: el celular de Inés está a la altura del mentón, delante de la tablet, no en la
oreja; chico y oscuro, cuesta leer que está llamando (`full/t40.3.png`). Opcional.

Sin texto fantasma, sin cuadros negros ni pantallas lisas (el iris de 27,3-27,6 es buscado), sin geometría que atraviese
caras, ortografía de globos y carteles bien, textos ≥ 36 px salvo la letra de la agenda 3D de P4d y las horas del celular
(decorativas). Cierre de 49,57-53,17 (3,6 s) limpio.
