# taller-quien-autorizo · revisión de arte r3 (QA visual sobre el MP4 final)

Fuente: `renders/taller-quien-autorizo-final.mp4` (51,01 s, 1080x1920, 30 fps). Sin Chrome.
Método: cuadros cada 0,25 s en `renders/qa-r3/c/`, hojas con el segundo impreso `renders/qa-r3/h01..h13.png` (4 s por hoja);
tiras cuadro a cuadro (30 fps) ±0,3 s en los 33 cortes (`renders/qa-r3/cortes/s00..s32.png`, agrupadas en `g0..g5.png`);
tiras propias (`pushP1.png`, `p1n.png`, `daniel.png`, `p3giro.png`, `q1f-strip.png`); cuadros completos y recortes a
tamaño real en `renders/qa-r3/full/`.

**Veredicto: NO se entrega así.** 1 alta (nueva, la trajo la corrección de N6), 2 medias, 6 bajas. Lo central de r2 quedó
bien: **Walter ya habla de frente en el remate y en todos sus planos**; N3, N7, N8, N9, N11, N12 y N13, corregidos.

## Estado de los defectos de r2

| # | Estado | Nota |
|---|---|---|
| N1 remate (18,25-19,79) | **Corregido** | 3/4 de frente, los dos ojos y la boca grande a la vista, la mano en el pecho sin atravesar nada (full/t18.6.png, cortes/m1.png). La cola de la burbuja roza el ojo derecho: no molesta. |
| N2 Walter habla sin cara | **Corregido** | P3: mira el auto con la cabeza en un giro de ~10 cuadros (13,25-13,6, cortes/p3giro.png) y dice "¿Todavía arriba?" en 3/4 con la boca visible. P3w (16,6), Q4 (40,6) y Q4w (45,5) de 3/4 de frente con la boca a la vista (cortes/m1.png, q4.png, q4w.png). |
| N3 susurro Q3w | **Corregido (el gesto raro ya no está)** | Sin mano en la cara; mirada de reojo, sonrisa. Queda una baja (B-R3-5): el celular no se ve. |
| N4 tablet Q1f | **A medias → media (M-R3-2)** | El pie del atril ya no está y el obturador se ve. Pero el puño de Maxi sigue tapando la esquina del visor y la cabeza de Maxi es una masa marrón que llena el tercio de arriba. |
| N5 celular de Óscar | **A medias → media (M-R3-1)** | P3u (22,23-22,87): corregido, el celular en la oreja con la pantalla a la vista (full/t22.5.png). P1n (4,02-4,91): el celular no se ve en ningún cuadro. |
| N6 chofer de la camioneta | **Peor → ALTA (A-R3-1)** | Ahora hay chofer, pero atraviesa la camioneta (ver abajo). |
| N7 rótulo de P2r | **Corregido** | La patente "SBC 4127" entera arriba del rótulo, la guía va a la columna del elevador (full/t11.9.png). |
| N8 chat que sube | Corregido | El celular queda centrado hasta el corte (36,0). |
| N9 mano palito Q1t | Corregido (sin mano) | Queda una baja de continuidad (B-R3-3). |
| N10 push por Maxi | **A medias (B-R3-1)** | Arranca más tarde y más rápido, pero igual pasa por su cara cortada en el borde derecho ~8 cuadros. |
| N11 cierre | Corregido | Óscar solo, pelo dentro del cuadro, sin cortes (full/t48.6.png). |
| N12 tablet Q4o | Corregido | Más grande, el giro es rápido. |
| N13 texto antes del corte | Corregido | En Q4o solo "Vos."; en Q4i la burbuja entera desde el primer cuadro (cortes/g4.png, g5.png). |
| N14 chip en P2 | Sin cambio (decisión del constructor) | 0,4 s, aceptable. |

## Nuevos y no resueltos

### Alta

| # | Segundo | Defecto | Cuadro | Corrección |
|---|---|---|---|---|
| A-R3-1 | 10,90-11,52 (P2d, Daniel) | Daniel **atraviesa la camioneta**: (1) **las piernas y los zapatos asoman por debajo del chasis**, entre las ruedas, sobre el asfalto, todo el plano; (2) **la coronilla pelada sobresale por encima del techo** de la cabina; (3) un bloque navy (asiento/volante) le tapa la cara de la nariz para abajo: solo se ve un ojo con el anteojo, y la cola de "¿Hay lugar?" apunta a ese bloque. Se ve un personaje roto en un plano quieto. | full/t11.1.png, full/t11.1-pies.png, full/t11.1-crop.png, cortes/daniel.png | Sentarlo de verdad: bajar Daniel (y) hasta que la cabeza quede bajo el techo, ocultar o doblar las piernas (dentro de la cabina, `visible=false` si no hay pose sentada), sacar o correr el bloque navy de delante de la cara (o ventanilla abierta con la cara en el hueco), y mirar el cuadro a tamaño real. Si no se arregla bien, sacar a Daniel y dejar la camioneta con el vidrio oscuro: el plano dura 0,6 s. |

### Media

| # | Segundo | Defecto | Cuadro | Corrección |
|---|---|---|---|---|
| M-R3-1 | 4,02-4,91 (P1n, "No atiende.") | El celular de Óscar no se ve: la mano levantada queda contra el borde izquierdo del cuadro, cortada, delante de la nariz; se lee como que se toca la cara, no como que llama. (En P3u sí quedó bien.) | full/t4.4.png, full/t4.4-crop.png, cortes/p1n.png | Usar la misma pose de P3u: celular en la oreja del lado de cámara con la pantalla visible, la mano entera dentro del cuadro; o abrir la cámara unos grados para que entren mano y celular. |
| M-R3-2 | 30,23-30,83 (Q1f, la foto) | El puño izquierdo de Maxi es un bulto con dedos como púas que tapa la esquina inferior izquierda del visor; la cabeza de Maxi, desenfocada y enorme, ocupa el tercio superior derecho y pisa la esquina de la tablet. La tablet queda en ~45 % del ancho. Se entiende "le saca foto", pero el cuadro se ve sucio. | full/t30.3.png, full/t30.6.png, cortes/q1f.png, cortes/q1f-strip.png | Cámara un poco más arriba y adelante (sobre el hombro, sin la cabeza en cuadro), las manos en los bordes laterales de la tablet (no delante), y la tablet ≥ 60 % del ancho. |

### Baja

| # | Segundo | Defecto | Cuadro | Corrección |
|---|---|---|---|---|
| B-R3-1 | 1,85-2,15 y 27,35-27,65 (push-in P1/Q1) | La cámara sigue pasando por Maxi: media cara (un ojo) cortada contra el borde derecho ~8 cuadros. Va rápido. | cortes/pushP1.png, full/t2.0.png | Curva que lo esquive por arriba, o que Maxi salga del cuadro antes. |
| B-R3-2 | 1,82-2,7 y 27,3-28,3 | La burbuja de Maxi se va antes de que termine la frase: "en el hierro." se dice sin burbuja (el rótulo "Pastilla: en el hierro" lo cubre en pantalla). | cortes/pushP1.png | Aceptable; o dejar la burbuja hasta 2,0 y que el rótulo entre después. |
| B-R3-3 | 30,83-32,63 (Q1t) | Continuidad: en Q1f la tablet está en la mano de Maxi y 0,3 s después flota delante de la columna, sin mano ni soporte. | full/t31.3.png | Un soporte visible en la columna o volver a la mano (bien hecha). |
| B-R3-4 | 43,0-44,78 (Q4i) | La mano de Óscar que sostiene la tablet es un dedo suelto al borde izquierdo, separado de la manga; la burbuja pisa el borde superior de la tablet. | full/t43.4.png | Sacar la mano o dedos sobre el borde; tablet 40 px más abajo. |
| B-R3-5 | 36,24-37,32 (Q3w) | No se ve el celular: "Aprobado." se lee como dicho en voz alta en la reunión (la gracia del "aprueba a escondidas" queda solo en la mirada de reojo). | full/t36.6.png | El celular en la mano, asomando bajo el borde de la mesa. |
| B-R3-6 | 22,23-22,87 (P3u) | El codo levantado de Óscar pasa delante de la cara de Maxi. | full/t22.5.png | Óscar unos cm más lejos de Maxi o el codo más cerrado. |

## Lo que revisé y está bien
- Los 33 cortes: ninguno con cuadro negro, salto de un cuadro, texto fantasma ni burbuja vieja. Cuadro 0 con
  "TALLERES MECÁNICOS", "Martes, 9:40." y la escena. El iris de la vuelta (25,0-25,4) y el flash de Q1f (30,5) limpios.
- El push-in de P1/Q1 que ahora arranca tarde: el plano general queda quieto 1,8 s con la burbuja entera; no deja nada vacío.
- El cierre sin Maxi: Óscar centrado, tarjeta "Comentá APROBADO" y la línea chica con scalerics.com legibles, nada cortado.
- Reloj y rótulo de P2r, chips de hora, panel "Esperando aprobación" con el rótulo "Elevador parado: 0 horas", chat de
  Walter: textos legibles y dentro del cuadro. Ortografía de burbujas y carteles bien.
- Recuerdo en blanco y negro (6,5-8,0) con el chip "La otra vez." legible.

## Para entregar
Arreglar A-R3-1 (Daniel) es obligatorio; M-R3-1 y M-R3-2 muy recomendables (los dos son cambios de pose/cámara de un plano).
Después, render y una mirada cuadro a cuadro de 4,0-4,9, 10,9-11,5 y 30,2-30,8 nada más: el resto del reel está a la vara.
