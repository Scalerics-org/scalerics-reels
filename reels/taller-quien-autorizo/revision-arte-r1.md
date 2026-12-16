# taller-quien-autorizo · revisión de arte r1 (QA visual sobre el MP4 final)

Fuente: `renders/taller-quien-autorizo-final.mp4` (54,68 s, 1080x1920, 30 fps). Sin Chrome.
Método: cuadros cada 0,25 s (`renders/qa-r1/c/`, hojas `renders/qa-r1/h00..h18.png`), tiras cuadro a cuadro ±0,3 s en los
36 cortes (`renders/qa-r1/cortes/g00..g11.png`), cuadros completos de lo dudoso (`renders/qa-r1/full/`, `fx/`) y una
medición de diferencia entre cuadros consecutivos de todo el video (cuadro N contra N+1).

**Veredicto: no se entrega así.** 2 defectos de gravedad alta, 9 media y 9 baja.

## Alta (con estos no se entrega)

| # | Segundo | Defecto | Cuadro | Corrección |
|---|---|---|---|---|
| A1 | 7,10-8,77 (FL) | El chip **"La otra vez."** queda gris oscuro sobre fondo gris oscuro y casi no se lee: el filtro gris del flashback lo apaga también a él (en 7,08 se ve bien y a los 2 cuadros ya está apagado). Es lo único que dice que esto es un recuerdo. | full/t7.3.png, fx/c877.png | Sacar el chip de la capa que se agrisa, o ponerlo en crema/blanco con borde y fondo navy opaco, a ≥ 48 px. |
| A2 | 9,84-10,46 y 12,14-13,89 (P2/P2r) | El montaje no se lee: el **reloj** (lo que cuenta que pasan las horas) mide ~130 px y el **rollo del portón lo tapa por la mitad de abajo** (geometría metida dentro del reloj); el auto ocupa un tercio del ancho y está cortado en el borde izquierdo; el tercio de arriba es pared lisa y el de abajo piso vacío (en P2 no hay rótulo). Confirma las dudas del constructor de "tercio de abajo vacío". | full/t10.0.png, h03.png, h04.png | Subir el reloj fuera del rollo (o bajar el rollo) y hacerle un inserto propio o un push-in al reloj de 10:00 a 18:05, más un chip con la hora; general más cerrado para que el auto arriba llene ≥ 60 % del ancho. |

## Media

| # | Segundo | Defecto | Cuadro | Corrección |
|---|---|---|---|---|
| M1 | 19,83-21,47 (P3c, el remate) | "¡Si yo siempre digo que sí!" con Walter de 3/4 de espaldas: casi no se le ve la boca ni la cara. La mano en el pecho **se mete en el saco y atraviesa la corbata y la solapa**. | full/t20.1.png | Cámara de 3/4 de frente para el remate; mano apoyada por delante de la solapa, sin penetrar. |
| M2 | 15,11-16,24 · 17,71-19,05 · 43,54-45,65 · 48,18-49,98 | Walter habla casi siempre de nuca o de perfil perdido (P3a, P3w, Q4, Q4w): las líneas suyas se leen por la burbuja, pero no se le ve la cara. | h05, h06, h14, h16 | Cheat a cámara o contraplano en al menos P3w y Q4w. |
| M3 | 11,45-12,13 (P2g) | Graciela se da vuelta de perfil y se ve rara: el ojo es una raya, **los anteojos quedan como una barra pegada a la mejilla** del otro lado y el aro cuelga como una gota. Maxi cortado en el borde, de nuca, con el ojo asomando por detrás de la cabeza. | full/t11.6.png | No girarla tanto (máx. 3/4) o cortar antes de que gire. |
| M4 | 22,27-24,25 (P3i) | El "pulgar que corta" es un **circulito gris** al lado del botón rojo: parece un punto de la interfaz, no un dedo. El celular **flota apoyado arriba del puño** (los dedos no lo agarran) y bajo el puño cuelga una bolita (dedo suelto). | full/t23.9.png | Pulgar 3D de verdad que entra y toca el botón; mano que envuelve el borde del celular; sacar la bolita. |
| M5 | 37,03-40,79 (Q3/Q3w) | Walter sentado **sin silla**: debajo de él no hay nada, flota con los pies colgando (las sillas que se ven son las de adelante). | full/mixA.png (2.º y 3.º) | Poner una silla debajo de Walter. |
| M6 | 39,68-40,79 (Q3w) | "Se tapa la boca" queda como **la mano metida en la nariz**: los dedos atraviesan la nariz y la boca sigue a la vista. | full/mixA.png (3.º) | Mano más baja y adelante, sobre la boca, sin penetrar la cara. |
| M7 | 45,65-46,0 y 50,45-51,39 (Q4o, Q4c) | **Dorso negro de la tablet**: un rectángulo negro liso en el centro del cuadro (confirmo la duda del constructor). | full/mixB.png (1.º), h15/h17 | Dorso navy con logo-cámara y borde claro, o que la mantenga de frente. |
| M8 | 32,92-33,52 (Q1f) | Maxi de espaldas, tablet chiquita (~80 px) contra la rueda; Óscar cortado por el borde derecho y la columna. Confirmo la duda. | full/mixA.png (1.º) | Plano por encima del hombro más cerrado: que la tablet con la pastilla en pantalla llene la mitad del cuadro. |
| M9 | 13,89-15,11 (P3) | "18:10.", entra Walter: ocupa ~1/4 del alto, el resto es pared y piso vacíos. | h04/h05 | Push-in más cerrado o arrancar más cerca. |

## Baja

| # | Segundo | Defecto | Cuadro | Corrección |
|---|---|---|---|---|
| B1 | 7,24-8,77 | Boleta: "MECÁNICA ÓSCA" cortado en el borde del papel y "$ 5.400" medio tapado por el pulgar; letra ~40 px. | full/t7.3.png | Papel más ancho, monto arriba del pulgar. |
| B2 | 4,41-5,38 (P1n) | El celular de Óscar queda detrás de la oreja: se lee como que se rasca la cabeza. | full/t4.8.png | Celular sobre la oreja del lado de cámara. |
| B3 | 37,03-37,73 | El chip "10:42." tapa el "Ve" de "Ventas · trimestre". | full/mixA.png (2.º) | Mover el chip o la pantalla. |
| B4 | 39,0-39,68 (Q3i) | El celular sube y deja ~40 % de abajo con mesa marrón lisa. | h13 | Mantenerlo centrado o terminar el push-in sobre el botón. |
| B5 | 34,8-35,42 | "Enviado 9:42 · Esperando aprobación…" gris sobre gris claro, ~32 px. | full/mixB.png (2.º) | Más contraste (navy sobre crema) y ≥ 36 px. |
| B6 | 33,52-35,42, 46,42-48,18 | La tablet descansa arriba del puño en vez de estar agarrada. | full/mixB.png | Dedos sobre el borde. |
| B7 | 52,4-54,6 (C) | El push-in final corta el pelo de Óscar contra el borde de arriba. | h17/h18 | Push menor (0,06 en vez de 0,1) o mira un poco más arriba. |
| B8 | 0,0-2,0 (P1) | A la derecha asoma media cara de Óscar y una mano cortadas por el borde. El auto arriba **sí** se lee como levantado (la rueda está a la altura de la cabeza de Maxi): descarto la duda de "auto arriba chico" como defecto. | full/t0.0.png | Sacar a Óscar del cuadro o meterlo entero. |
| B9 | 19,05-19,83 (P3p) | "Óscar y Maxi se miran": en realidad miran a cámara. | h06 | Girar las cabezas uno hacia el otro. |

## Lo que revisé y está bien
- **Sin saltos de un cuadro en los cortes**: la diferencia entre el cuadro N y el N+1 es ~1 en todos los cortes (un salto aparente de la tira de 8,77 era un error de cómo extraje los cuadros; lo comprobé cuadro por cuadro, `fx/sel263.png`). Ninguna transición arranca en negro y el cuadro 0 no es negro.
- No encontré texto fantasma, ni burbujas encima de las caras, ni etiquetas con el nombre equivocado.
- La pastilla se lee en la FOTO de las pantallas (aro verde), y la pinza junto con el disco y la etiqueta "Pastilla: en el hierro" se entienden. Como objeto 3D, la pastilla sola no se distingue (es una duda que ya tenía el constructor; no la cuento como defecto).
- Ortografía y voseo bien en todas las burbujas y carteles; el cartel no nombra a Scalerics; los números cierran (9:40 a 18:10 = 8 h 30 min; 7.300 + 9.200 = 16.500; 6.800 + 2.400 = 9.200; 5 llamadas perdidas y 6 después de rechazar).
- El cartel y el iris de la vuelta (25,04-27,77) están limpios.
