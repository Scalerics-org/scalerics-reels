# taller-quien-autorizo · revisión de arte final (sobre el MP4 del arreglo final)

Fuente: `renders/taller-quien-autorizo-final.mp4` (13:31, 51,01 s, 1080x1920, 30 fps). Sin Chrome.
Método:
- Pasada completa cada 0,25 s: `renders/qa-final/h/h01..h13.png` (4 s por hoja, segundo impreso).
- Tramos del arreglo cuadro a cuadro (30 fps, número = centésimas): `renders/qa-final/seg/` `p1p.png` (1,6-2,9),
  `q1p.png` (27,1-28,4), `p1n.png` (3,9-5,0), `dan.png` (10,8-11,6), `p3l.png` (19,7-20,35), `p3u.png` (22,1-22,95),
  `q1f.png` (30,1-30,95), `q3w.png` (36,1-37,4), `q4i.png` (42,9-44,9).
- Los 22 cortes restantes ±0,3 s cuadro a cuadro: `renders/qa-final/cortes/c00..c21-*.png` (agrupados en `gaa..gad.png`).
- Cuadros a tamaño real y recortes: `renders/qa-final/full/`.

## Veredicto: SE ENTREGA

**0 altas, 1 media, 4 bajas.** Los tres defectos que pedían arreglo (A-R3-1, M-R3-1, M-R3-2) están resueltos, y las
bajas de r3 también. La media nueva (Q4i) es recomendable, pero no frena la entrega.

## Verificación de lo arreglado

| # | Estado | Evidencia |
|---|---|---|
| A-R3-1 Daniel (10,90-11,52) | **Corregido** | Ningún cuadro muestra el cuerpo: sin piernas ni zapatos bajo el chasis, sin coronilla sobre el techo. Cabina con techo navy, vidrio negro con dos reflejos claros, y la cola de "¿Hay lugar?" apunta a la ventanilla en todo el plano. El primer cuadro (10,90) sale sin burbuja y la burbuja entra en 10,93 (un cuadro, aceptable). `seg/dan.png`, `full/t11.2.png` |
| M-R3-1 P1n (4,02-4,91) | **Corregido** | El celular está en la oreja izquierda, entero, con la pantalla y el botón rojo a la vista; mano y codo dentro del cuadro en los 27 cuadros. `seg/p1n.png`, `full/t4.5.png` |
| M-R3-2 Q1f (30,23-30,83) | **Corregido** | No aparece la cabeza de Maxi. La tablet ocupa ~85 % del ancho con el obturador a la vista; el flash en 30,53 está limpio. Queda una baja (B-F-2). `seg/q1f.png`, `full/t30.3.png`, `full/t30.6.png` |
| B-R3-1 corte a la pinza (1,81 y 27,33) | **Corregido** | Es un corte seco y limpio, sin pasar por la cara de Maxi. Queda una baja chica (B-F-1). `seg/p1p.png`, `seg/q1p.png` |
| B-R3-2 burbuja de Maxi | **Corregido** | "[en el hierro.]" se mantiene en y≈560 (Q1 y≈215) hasta el corte al celular, sin pisar el rubro ni el rótulo. |
| B-R3-3 Q1t | **Corregido** | La tablet está apoyada en el atril sobre el banco. `full/t31.5.png` |
| B-R3-4 Q4i | **A medias → media nueva (M-F-1)** | La tablet ya no flota y la burbuja no la pisa, pero el nuevo encuadre trajo otro defecto (ver abajo). |
| B-R3-5 Q3w | **Corregido** | El celular está en la mesa delante de Walter, con la pantalla verde a la vista. Es chico (~130 px), pero se lee como "su celular". `full/t36.6.png` |
| B-R3-6 P3l/P3u | **Corregido** | El codo de Óscar baja y no pasa delante de la cara de Maxi; apenas roza el borde de su mejilla. `full/t22.5.png`, `seg/p3l.png` |

## Defectos

### Media

| # | Segundo | Defecto | Cuadro | Corrección sugerida |
|---|---|---|---|---|
| M-F-1 | 42,98-44,78 (Q4i, plano quieto de 1,8 s) | La cara de Óscar, desenfocada, queda **delante de la esquina superior derecha de la tablet**: la tapa entre x 840-945 e y 480-720. Encima hay un **disco marrón-rosado semitransparente** (el cachete o la nariz) a través del cual se ven el marco navy y la línea verde del encabezado: se ve como un fantasma pegado a la tablet. No tapa texto. Es nuevo: en r3 el plano era otro. | `full/t43.4.png`, `full/t43.4-nariz.png`, `seg/q4i.png` | Bajar la tablet ~60 px o acercarla a la cámara para que tape la cara, o apagar el cachete/rubor (o `depthTest`) cuando la cabeza queda detrás. Otra opción: correr la cámara 2-3° a la izquierda para que la cara salga de cuadro. |

### Baja

| # | Segundo | Defecto | Cuadro |
|---|---|---|---|
| B-F-1 | 1,82-1,95 y 27,33-27,46 | En el primer instante del corte a la pinza asoma contra el borde derecho una tira verde y negra (el brazo de Maxi con la linterna), cortada por el borde, durante ~4 cuadros. | `full/t1.85.png`, `seg/p1p.png`, `seg/q1p.png` |
| B-F-2 | 30,23-30,83 (Q1f) | El cuarto inferior del cuadro (y 1400-1920) es una masa verde plana sin forma: el hombro de Maxi. Las manos son dos bultos marrones a los costados del visor. En 30,23-30,35 ese verde tapa la mitad del obturador. Se entiende, pero se ve tosco. | `full/t30.3.png`, `full/t30.6.png` |
| B-F-3 | 43,0-44,78 (Q4i) | El puño de Óscar queda ~70 px debajo del borde de la tablet sin tocarla, así que la tablet parece no estar sostenida. | `full/t43.4-mano.png` |
| B-F-4 | 30,83-32,63 y 37,32-40,0 (atril de Q1t/Q3t) | El pie del atril y la madera de abajo tienen sombra pixelada en bloques (escalones visibles); Instagram lo va a empeorar. Además, entre 30,83 y 30,93 el recuadro de la foto sale vacío (gris) durante 3 cuadros antes del fundido: es la carga y es aceptable. | `full/t31.5.png` |

## Lo que revisé y está bien
- Los 34 cortes: ningún cuadro negro, salto ni texto fantasma, y ninguna burbuja vieja que pase al plano siguiente. La entrada
  del cartel (22,87), el iris de vuelta (25,2-25,4), el giro de la tablet en Q4o (42,13), el pop de la tarjeta de cierre
  (48,0-48,25) y el ingreso de "scalerics.com" (49,4) salen limpios.
- Cuadro 0: "TALLERES MECÁNICOS", "Martes, 9:40.", la burbuja de Maxi y la escena ya en curso.
- El remate de Walter (18,25-19,79), el recuerdo en blanco y negro (6,56-8,06), el chat (34,49-36,24), el panel
  "Esperando aprobación" con "Elevador parado: 0 horas" y el cierre con Óscar solo: legibles, dentro del cuadro y sin
  nada cortado.
