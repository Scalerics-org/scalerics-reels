# taller-garantia · revisión de arte r3 (QA visual independiente, sobre el MP4)

Fuente: `renders/taller-garantia-final.mp4` (46,68 s, 1080x1920, 30 fps). Solo ffmpeg, sin Chrome.
Cuadros en `renders/qa-r3/`: `c/NNNN.jpg` (cada 0,25 s, 1080 px, rótulo hh:mm:ss = pts exacto; NNNN = t*4+1),
`h2/sNN.jpg` (hojas de 8 cuadros = 2 s; sNN arranca en (NN-1)*2 s), `cuts/cNN_<t>.jpg` y `cuts/gNN.jpg` (tiras a 30 fps
alrededor de cada corte; el rótulo es relativo a t-0,2), `cuts/mont_13.25.jpg`, `cuts/q5_35.9.jpg`, `full/` (cuadros a 1080 y
recortes `z*`), `portada-guias.png` (portada con 285 / 1635 en rojo).

Cortes medidos (scene detection): 3,10 · 5,30 · 5,97 · 7,60 · 9,50 · 10,40 · 12,43 · 13,10 · 14,93 · 17,10 · 19,00 · 19,97 ·
20,97 · 21,47 (cartel) · 23,1-23,47 (iris) · 24,60 · 29,03 · 31,40 · 31,8-32,0 (flash de la foto) · 34,20 · 36,10 · 38,07 ·
39,27 · 40,90 · 43,63. Coinciden con "Corrección r2" de NOTAS-constructor (±0,03 s).

**Veredicto: SE PUEDE ENTREGAR (0 ALTA).** Las 3 ALTA de r2 están arregladas. Quedan 2 MEDIA; la 1 está en el cuadro 0
(el gancho) y es un arreglo de posición de 2 minutos: recomiendo hacerlo antes de renderizar si hay otra pasada, pero no
bloquea. El resto son BAJA.

## Verificación de r2

| r2 | Estado | Prueba |
|---|---|---|
| A1 Q1 cabezas encimadas | ARREGLADO: tres cabezas separadas con aire (23,47-24,60) | `h2/s12.jpg` (23,5-23,75), `h2/s13.jpg` |
| A2 piernas de Maxi en la pila | ARREGLADO: canillas por fuera, zapatillas colgando delante | `full/z5.5.png` |
| A3 varilla sobre la cara de Óscar | ARREGLADO: no hay varilla en P1 ni Q1 | `c/0001.jpg`, `full/z1.5_top.png` |
| M4 mano de Walter en la mesada | ARREGLADO a medias: la mano con la llave está arriba; el puño de la manga queda cortado por el tablero (ver B3) | `full/z9.7.png` |
| M5 chapa 7315 detrás de Walter en P6 | ARREGLADO | `h2/s10.jpg` (19,0-19,75) |
| M6 "más tarde…" al borde | ARREGLADO: entra dentro del 80 % | `h2/s12.jpg` (22,75) |
| M7 guía "Alternador" al puño | NO ARREGLADO del todo: ver MEDIA 1 | `full/z1.5_top.png` |
| M8 colas sobre caras | ARREGLADO: todas terminan en el pelo o arriba de la cabeza; la única que roza una ceja es "Seis meses. Anotado." (B6) | `h2/s05`, `s09`, `s10`, `s20`, `full/z43_cola.png` |
| M9 mano muñón en la boleta | ARREGLADO: puño con pulgar que sostiene la boleta por delante. Queda un detalle de la uña (B1) | `full/z8.5_mano.png` |
| M10 "¿Al blanco? Jefe…" sin cola | ARREGLADO: cola abajo a la izquierda, hacia Maxi | `h2/s04.jpg` |
| M11 "Cambiáselo, Maxi." sobre el vano | ARREGLADO: sale justo en el corte 13,10 | `cuts/g03.jpg` (fila 2) |

Bien (verificado): cuadro 0 con "TALLERES MECÁNICOS" gigante (~130 px), chip "Lunes, 8:30.", luz roja de batería, los
dos personajes y la burbuja de Walter (cola hacia Walter). Sin cuadros negros, sin pantallas lisas (el iris 23,1-23,47
siempre muestra la escena), sin texto fantasma en ningún corte (los 26 cortes mirados a 30 fps). Ortografía de burbujas,
rótulos, boletas e interfaces correcta. Cuentas coherentes (14 meses, 15/03/2026, 16/05/2027, 6.800 + 2.100 = 8.900,
"3 trabajos" = 3 renglones). Textos de interfaz a ≥ ~40 px en 1080 (medido en `full/z30_hist.png`: "N.º de serie A-20931"
~40 px). Contador del panel $ 8.900 → $ 3.700 → $ 0 legible (34,25-36,1). Tarjeta de cierre "Comentá HISTORIAL / y te
mando cómo funciona para tu taller" + "El historial de cada auto, por matrícula · scalerics.com" (43,63-46,68) limpia.

## ALTA

Ninguna.

## MEDIA

1. **0,00-3,10 · el inserto "Alternador" queda tapado por el
   chip "Lunes, 8:30." y la guía sigue terminando en el puño de Walter.** El chip pisa la mitad izquierda/superior de la
   foto del alternador: de la foto se ve solo un rectángulo crema con rayas naranjas que no se reconoce como alternador;
   lo único legible es la palabra "Alternador". La línea guía sale de la tarjeta y su punto cae justo sobre el puño de
   Walter (no sobre una pieza del vano), igual que en r2. Es el cuadro del gancho y la portada en movimiento.
   `c/0001.jpg`, `full/z1.5_top.png`, `full/t0.png`, `h2/s01.jpg`.
   Arreglo: bajar la tarjeta del inserto ~120 px o correrla a la derecha (o subir/achicar el chip) para que el chip no la
   pise; y terminar la guía en el vano a la izquierda del puño (sobre el bloque del motor, ~x 600, y 1040) o que Walter
   señale un poco más abajo.

2. **19,97-20,45 · P6i "Anotalo, eh.": la birome escribe sola, sin mano.** La birome entra por el borde derecho y escribe
   "2 AÑOS (dijo él)" sin dedos que la sostengan; abajo, la mano que aparece es un puño con el pulgar parado debajo de la
   boleta (se lee como un pulgar suelto, no como la mano que escribe). Plano de primer término, ~0,5 s con la birome y
   ~1 s en total. Ya lo había anotado el constructor como menor; en pantalla se nota.
   `full/z_p6i.png` (1.º y 2.º), `h2/s11.jpg` (20,0-20,25), `cuts/g04.jpg` (fila 3, derecha).
   Arreglo: poner la mano (la de `crearManoInserto`) agarrando la birome por la parte de atrás, entrando desde el borde
   derecho con la birome; o sacar el puño de abajo y dejar solo la birome con una manga/mano que entre por el borde.

## BAJA

1. **Uña con muesca en las manos de inserto** (7,6-12,4 boleta; 19,97-20,45; 21,0-21,47 lata): la uña del pulgar tiene una
   ranura oscura dentada (geometría de la uña cruzada con el dedo) y la articulación del pulgar deja un borde serruchado.
   `full/z8.5_mano.png`, `full/z_p6i.png`. Arreglo: separar la uña 1-2 mm de la superficie o achicarla.
2. **13,10-14,00 · el rótulo "Alternador $ 6.800 + mano de obra $ 2.100" dura ~0,8 s** (dos cifras y 6 palabras). Se
   salva porque "$ 8.900 · gratis" queda 0,9 s después. Si se puede, 1,1-1,2 s. `h2/s07.jpg`, `cuts/mont_13.25.jpg`.
3. **9,50-10,40 y 12,43-13,10 · el puño de la manga derecha de Walter queda cortado por el tablero del banco** (la mano con
   la llave ya está arriba, pero el codo/puño se hunde en la mesada). `full/z9.7.png`. Arreglo: subir el antebrazo 4-5 cm.
4. **9,50-10,40 · el cuello de la camisa de Walter titila** (franjas blanco/negro dentadas donde se tocan cuello y corbata).
   `full/z9.7.png` (zona del cuello). Arreglo: separar las capas o polygonOffset.
5. **13,30-13,55 · montaje: el alternador viejo se va deslizando solo por la derecha y la pistola neumática flota sin mano**
   (13,75-14,9 y 31,4-31,8). Como en r2. `cuts/mont_13.25.jpg`, `h2/s08.jpg`.
6. **42,75-43,63 · la cola de "Seis meses. Anotado." toca la ceja de Óscar** (la burbuja creció al sumar "Anotado.").
   `full/z43_cola.png`. Arreglo: subir la burbuja ~40 px.
7. **27,75-29,03 · el rótulo "Buscás por matrícula: 2 segundos" tapa la última fila del teclado** (Z X C V B N M). Se lee
   como sticker encima; no molesta mucho. `h2/s14.jpg` (27,75), `h2/s15.jpg`.
8. **38,07-39,27 · el celular de Walter parece flotar delante de la mano**: los dedos quedan a la derecha y detrás, el pulgar
   parado al costado sin tocar el teléfono. `full/z_portada_q5i.png` (derecha). Arreglo: pulgar sobre el borde del celular.
9. **Franjas vacías de piso abajo** (como en r2): 0-3,1 (y > 1650), 14,93-17,1 y 36,1-38,07 (y > 1550), insertos de tablet
   24,6-36,1 (y > 1500). `h2/s01.jpg`, `h2/s09.jpg`, `h2/s14.jpg`.
10. **0-3,1 y 23,47-24,6 · Walter cortado por el borde derecho** (medio cuerpo fuera) y una mano suelta asoma en el borde
    derecho a y ≈ 1400 en P1. `c/0001.jpg`.
11. **43,63 en adelante · la lata de bizcochos en el cierre se sostiene a la altura del hombro sin mano visible** y aparece
    en el corte (Óscar tiene las manos vacías en Q5). Como en r2. `cuts/g09.jpg` (fila 2).
12. **24,60 · "Hace dos meses." de Q1 suena sin texto** (la burbuja se va al entrar el buscador). Repetición del cuadro 0;
    sin sonido no se pierde nada.

## Portada (`portada.png`, `renders/qa-r3/portada-guias.png`)

Cumple: Óscar (con la boleta "ALTERNADOR · W." y la lata volcada) y Walter contento llenan la mitad de arriba, sacados del
fondo limpio (sin burbujas ni subtítulos); `chica` "Lunes, 8:30." (contexto, ya no diálogo), `grande` "¿Fui yo?" en verde,
`sello` "TALLERES" verde, fondo navy. Las coronillas ahora tienen aire sobre la línea 285 (r2 b arreglado). Todo lo
importante entre 285 y 1635. Único detalle BAJA: el wordmark "SCALERICS" en y ≈ 1656 queda fuera del recorte 4:5 (no
importa en la grilla).
