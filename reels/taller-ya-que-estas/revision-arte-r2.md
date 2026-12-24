# taller-ya-que-estas · revisión de arte r2 (QA visual independiente sobre el MP4 final)

Fuente: `renders/taller-ya-que-estas-final.mp4` (53,0 s, 1080x1920, 15 fps, 795 cuadros) y `portada.png`. Solo ffmpeg.
Cuadro = segundo x 15. Hojas en `renders/qa-r2/`: `h0-h7` (cada 0,27 s), `c1-c12` (todos los cuadros alrededor de cortes y cambios de burbuja),
`caida1/2` (las dos caídas, cuadro por cuadro), `luz`, `z1-z7` (recortes).

**Veredicto: se puede entregar. 0 ALTAS, 1 MEDIA, 9 BAJAS.** Conviene arreglar la MEDIA si hay otro render.

## 1. Defectos de r1
| r1 | Estado | Nota |
|---|---|---|
| A1 caída invisible | Resuelto | Se ve entera, con respaldo verde, panza, zapatos y dedo en alto. Queda un detalle de geometría (M1 de abajo) |
| A2, M1, M3, B10 (bocina y Walter en la ventanilla) | Resuelto | El plano ya no existe |
| M2 pelo a través del techo | Resuelto | Cabeza adentro de la cabina en 10,2-12,2 y 35,7-37,6 |
| M4 rótulo sobre el bidón | Resuelto | Sale en el corte a Maxi (17,73) |
| M5 "ACEITE" cortado | Resuelto | Entero en todos los planos |
| M6 mano detrás de la cara de Óscar | Resuelto | Saluda con el otro brazo, mano limpia |
| M7 cierre | Resuelto | "Sin cobrar: $ 0" entero; la mano se ve completa, todavía cerca del borde (B7) |
| B1 cola sobre la cara | Resuelto | Cola arriba del pelo |
| B2 contador | Resuelto | Golpea hacia arriba y pasa a rojo en x 3 |
| B3 "Cobrado: $ 0" corto | Resuelto | 1,2 s y más grande |
| B4 cuello y ruedo dentados | Resuelto | |
| B5 volante en la boca | Resuelto | |
| B6 nuca | Resuelto | Mechones en el borde |
| B7 carrito sobre Maxi y Walter | Resuelto | |
| B8 burbujas sin cola | Resuelto | "Dale." y "Jefe…" tienen cola hacia afuera de cuadro |
| B9 toque en Confirmar | Resuelto | Centro del botón, 5 cuadros |
| B11 "la ventanilla" chico | Resuelto | Ahora en etiqueta grande, "la ventanilla: no baja" |
| B12 un solo limpiaparabrisas | Parcial | Se ven los dos, pero el izquierdo sale del borde en parte del barrido (f/77, f/88) |

## 2. QA desde cero
### ALTA
Ninguna.

### MEDIA
| # | Segundo | Cuadro | Qué se ve | Qué debería verse |
|---|---|---|---|---|
| M1 | 8,80-10,13 y 34,47-35,60 | f/132-152, f/517-534 (z1 der., z5, z6 izq.) | Walter ya acostado: el brazo del dedo nace adentro del respaldo verde, lo atraviesa. La cabeza queda detrás del parante: unos cuadros asoma un ojo suelto a la derecha (f/132-136, f/517-521) y después queda un triángulo de piel suelto al lado del brazo. La pose dura cerca de 1 s cada vez | Hombro y brazo por delante del respaldo (más cerca de cámara, o respaldo más angosto) y la cara entera a la vista o tapada del todo, sin triángulo de piel |

### BAJA
| # | Segundo | Cuadro | Qué se ve | Qué debería verse |
|---|---|---|---|---|
| B1 | 1,20-1,27 | f/18-19 (z7) | La burbuja "El aceite, Óscar." sube y el chip "Jueves, 9:00." le tapa la parte de arriba del texto, 2 cuadros | Que la burbuja suba recién cuando el chip ya subió (f/20) |
| B2 | 5,07-7,33 y 32,80-33,73 | f/76-110, f/492-506 (z6) | El apoyacabezas verde asoma pegado al pelo de Walter: parece una mancha verde en la cabeza | Bajarlo o correrlo en este plano |
| B3 | 5,07-7,33 y 32,80-33,73 | los mismos | El espejo blanco queda justo delante del pecho y parece una taza | Correr el espejo |
| B4 | 14,6-15,9 | f/230 (z7) | Una línea de piel clara cruza la ceja de Óscar: el párpado la atraviesa | Párpado por debajo de la ceja |
| B5 | 11,2-12,2 | f/172, f/181 (z2) | La boca de Maxi de perfil son unas motas negras sueltas; en "¿Qué dice?" casi no se la ve hablar | Girarlo un poco a cámara |
| B6 | 5,1-7,3 | f/77, f/88 | Limpiaparabrisas izquierdo cortado por el borde (resto de B12 de r1) | Cámara un poco a la izquierda |
| B7 | 49,9-53,0 | f/748-794 (z4) | La mano que saluda queda a unos 20 px del borde izquierdo. La otra mano asoma suelta debajo de la tarjeta hasta 51,3 | Mano con más aire; brazo derecho tapado o fuera |
| B8 | 0-1,3 | f/0-19 | "TALLERES MECÁNICOS" arranca a unos 70 px del borde de arriba, donde Instagram puede poner su encabezado | Bajarlo unos 100 px |
| B9 | portada | - | La tilde de "ESTÁS" toca la cola de la Q de "QUE" y se leen como una sola pieza. La frase va sin signos y la guía pide "entre signos" | Subir `interlineado`; evaluar "¿Ya que estás?" |

## Las dos caídas
- **¿Se entiende sin sonido?** Sí. "Ya que estás…" sonriente, amago hacia adelante (f/126), "¡CRAC!" con cara de susto (f/127), 5 cuadros de caída
  (f/128-132), rebote (f/134-135), el dedo que sube (f/136) y recién ahí "…el asiento." (f/139). El respaldo verde se lee de inmediato.
- **¿Causa gracia?** Sí: el remate es que sigue pidiendo acostado. La segunda es la misma caída más corta, con el total que salta a $ 9.700 y "¡Dale!".
- La única molestia es M1.

## Lo que está bien
Bidón legible en toda la parte 1; luz que titila dos veces y muere; cartel verde sin texto fantasma; sumas correctas
(7.300 + 400 + 400 + 1.600 + 2.000 = 11.700; agregados 4.400); sin cuadros negros ni vacíos en los cortes; ortografía sin errores.

## Qué NO miré
- Los cuadros intermedios de planos sostenidos que no están en las hojas: un parpadeo de un solo cuadro ahí se me puede haber pasado.
- A tamaño real solo los recortes `z1-z7`; el resto, en miniaturas de 245-285 px de ancho.
- No escuché el audio ni medí los tamaños de letra en píxeles. Las distancias al borde son estimadas a ojo.
- No leí `NOTAS-constructor.md`.
