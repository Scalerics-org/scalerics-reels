# taller-garantia · revisión de arte r2 (QA visual independiente, sobre el MP4)

Fuente: `renders/taller-garantia-final.mp4` (48,64 s, 1080x1920, 30 fps). Solo ffmpeg, sin Chrome.
Cuadros en `renders/qa-r2/`: `c/NNNN.jpg` (cada 0,25 s, rótulo amarillo; ojo: el rótulo va ~0,1 s adelantado
respecto del cuadro real, los segundos de abajo están corregidos con los cortes medidos), `h4/hNN.jpg` (hojas de 4
cuadros = 1 s cada una, hNN = segundo NN), `cuts2/cNN_<t>.jpg` y `cuts2/gNN.jpg` (tiras a 30 fps alrededor de cada
corte, con los ms rotulados; la carpeta `cuts/` vieja está mal, ignorarla salvo `cuts/inicio_n0-5.jpg`),
`full/` (cuadros a 1080 y recortes `z*`), `portada-guias.png` (portada con las líneas y 285 / 1635).

Cortes medidos con detección de escena: 2,97 · 5,03 · 5,70 · 7,33 · 9,10 · 10,03 · 12,03 · 12,70 · 14,97 · 16,97 ·
18,87 · 19,83 · 20,83 · 21,43 (cartel) · 23,10-23,40 (iris) · 24,87 · 28,87 · 31,03 · 32,97 · 33,37-33,57 (flash) ·
35,97 · 38,27 · 40,10 · 41,40 · 42,90 · 45,60. Coinciden con NOTAS-constructor (Corrección r1).

**Veredicto: NO se entrega así. 3 defectos ALTA (geometría que atraviesa personajes: las cabezas de Maxi y Óscar
encimadas en todo el plano general de Q1, las piernas de Maxi metidas dentro de la pila de cubiertas y la varilla del
capó cruzando la cara de Óscar en el gancho) y 8 MEDIA. Contenido, ortografía e interfaz están bien; son arreglos de
posición/cámara, una ronda más.**

Lo que está bien (verificado): cuadro 0 (n0) con "TALLERES MECÁNICOS" gigante (~130 px, verde sobre navy), chip
"Lunes, 8:30.", luz roja de batería y los dos personajes ya en escena; la burbuja entra en n2. Sin cuadros negros ni
pantallas vacías (el iris 23,1-23,4 siempre muestra la escena). Ortografía de burbujas, rótulos e interfaces correcta
(tildes, "¿Dos años, no?", "Anotalo, eh.", "N.º", fechas). Cuentas coherentes: 15/09/2025 → 16/11/2026 = 14 meses;
garantía 6 meses → 15/03/2026 y 16/05/2027; 6.800 + 2.100 = 8.900; "3 trabajos" = 3 renglones del historial.
Boleta nueva N.º 3431 con "2 AÑOS (dijo él)" legible ~0,55 s (20,25-20,83). Comprobante 40,10-41,40 (1,3 s) bien
leído, la tilde ya no pisa el "7". Tarjeta de cierre "Comentá HISTORIAL / y te mando cómo funciona para tu taller" +
"El historial de cada auto, por matrícula · scalerics.com" (45,9-48,6) clara. La portada cumple lo principal
(ver abajo).

## ALTA

1. **23,40-24,84 · Q1 plano general: la cara de Maxi está metida dentro de la cara de Óscar.** Maxi (sentada, con la
   tablet) y Óscar quedan pegados: la nariz y la boca de Maxi entran en la barba/mejilla de Óscar y el rodete de Maxi
   tapa medio ojo de él; dura todo el plano (~1,45 s), justo en la vuelta de la parte 2. `full/t24.50.png`,
   `full/tira_23-39-45-5.png` (1.º), `h4/h24.jpg`, `cuts2/c15_24.867.jpg`. Arreglo: separar a Maxi 25-30 cm a la
   izquierda (o adelantar a Óscar), que se lean dos cabezas con aire entre ellas; si Maxi tiene que mirar la tablet,
   girarle solo la cabeza hacia abajo.

2. **5,03-5,70 · P2 contraplano de Maxi en las cubiertas: las piernas se meten dentro de la pila.** Las rodillas
   terminan en el borde de la cubierta de arriba, las canillas quedan escondidas dentro del caucho (se ven como dos
   hilos verdes de 2-3 px) y las zapatillas blancas aparecen flotando delante de la pila. Plano de primer término,
   Maxi llena la pantalla. `full/t5.50.png`, `h4/h05.jpg`, `cuts2/g00.jpg` (fila 2). Arreglo: sentarla en el borde
   delantero con las canillas por fuera de la pila (rotar las piernas hacia la cámara) o bajar los pies al piso por
   delante de las cubiertas.

3. **0,00-2,97 · P1 (el gancho): la varilla del capó cruza la cara de Óscar.** La varilla gris que sostiene el capó
   sube desde el vano motor por delante del ojo y la mejilla de Óscar (en 0,0 le toca el mentón; en 1,8-2,9 le pasa
   sobre el ojo, de la frente a la mejilla). Es el plano de la portada en movimiento, el que más se mira.
   `full/t1.80.png`, `full/t0.00.png`, `h4/h01.jpg`, `h4/h02.jpg`. Arreglo: correr a Óscar 15-20 cm a la izquierda/
   atrás, o poner la varilla del otro lado del vano (lado de Walter) o más corta.

## MEDIA

4. **9,10-10,03 y 12,03-12,70 · la mano de Walter (con la llave) hundida en la mesada del banco.** Sobre el banco se
   ve un bulto color piel con la llave verde al lado: es el puño de Walter metido dentro del tablero, con el puño de
   la manga asomando. `full/z9.30_banco.png`, `full/z12.20_banco.png`, `full/t12.20.png`, `h4/h09.jpg`. Arreglo:
   subir la mano por encima de la mesada (apoyada) o alejar a Walter del banco.

5. **18,87-19,83 · P6 "Walter subiendo a su auto": el auto que tiene detrás es el SCD 7315, no el suyo.** Se lee
   "7315" en la chapa a la derecha (es el de "Amortiguadores" del panel de Q4). En un reel cuyo chiste es la matrícula,
   el que mira con atención lo agarra. `full/t18.90.png`, `h4/h18.jpg` (18,75), `h4/h19.jpg`. Arreglo: que detrás esté
   el hatchback SBC 4127 (o que la chapa no se vea).

6. **22,60-23,10 · cartel: "más tarde…" se va al borde derecho.** La última línea, inclinada, termina en x ≈ 1040
   (40 px del borde) y los puntos suspensivos tocan el anillo de burbuja que está cortado en el borde. Fuera del
   80 % seguro. `full/t22.80.png`, `h4/h22.jpg`. Arreglo: bajar el cuerpo del cartel ~10 % o partir "más tarde…" en
   un tamaño menor / sin inclinar tanto, y sacar la burbuja del costado derecho a esa altura.

7. **0,00-2,97 · la guía "Alternador" termina en el puño de Walter, no en un alternador.** En el vano no se ve ninguna
   pieza reconocible: el punto de la guía cae sobre la mano que señala. El inserto del vano motor del plan no está.
   `full/t0.00.png`, `full/t1.80.png`. Arreglo: que la guía apunte al alternador visible (polea + cobre), o un inserto
   redondo chico con el alternador como el de la batería.

8. **Colas de burbuja que caen sobre las caras.** 5,03-5,70: la punta de "¿Al blanco?" tapa el ojo de Maxi
   (`full/t5.50.png`); 9,13-10,03: la punta de "¡Ese soy yo!" cae sobre la nariz de Walter y la burbuja le tapa la
   frente (`h4/h09.jpg`); 17,23-18,87 y 41,43-42,90: la punta de "La que vos digas / dice ahí, Walter." se clava entre
   las cejas de Óscar y la burbuja le tapa el pelo (`h4/h17.jpg`, `h4/h41.jpg`); 18,90-19,83 y 31,03-32,97 lo mismo
   con Walter (`full/t18.90.png`, `h4/h31.jpg`). Arreglo: subir las burbujas ~80-100 px (o abrir el encuadre) para que
   la cola termine arriba de la cabeza, no sobre la cara.

9. **7,33-9,10 y 10,03-12,03 · la mano de Óscar en el inserto de la boleta es un muñón con un dedo-salchicha.**
   Un bulto de piel sin forma con un único cilindro vertical, que además no toca la boleta (7,33-7,45 queda un hueco
   entre el dedo y el papel). Muy en primer plano, ~3,8 s en total. `full/t9.00.png`, `h4/h07.jpg`, `h4/h10.jpg`.
   Lo mismo en 21,23-21,30 sobre la lata (`h4/h21.jpg`). Arreglo: pulgar + índice pellizcando el borde de la boleta
   (`crearManoInserto` con dedos), o sacar la mano y dejar la boleta sostenida por el borde inferior del cuadro.

10. **5,70-7,33 · "¿Al blanco? Jefe, son todos blancos." sin cola y pegada a Walter.** Maxi está fuera de cuadro y la
   burbuja queda abajo a la derecha, al lado de Walter: sin sonido se lee como si lo dijera Walter (y "Jefe" no tiene
   sentido en su boca). `h4/h05.jpg` (5,75), `h4/h06.jpg`. Arreglo: cola apuntando fuera de cuadro hacia la izquierda
   (hacia donde está Maxi) o un mini rótulo "Maxi:".

11. **12,70-12,80 · texto fantasma: "Cambiáselo, Maxi." sigue 4 cuadros sobre el plano del vano motor**, ya sin
   personaje. `cuts2/g06.jpg` (fila 2). Arreglo: que la burbuja salga en el corte (12,70).

## BAJA

12. **Franjas vacías abajo:** 0-2,97 (y 1650-1920 piso liso), 14,97-16,97, 38,27-40,10, 42,90-45,60 (y ~1550-1920
    piso y sombras) y todos los insertos de tablet 24,87-38,27 (y ~1500-1920 piso). `h4/h00.jpg`, `h4/h15.jpg`,
    `h4/h26.jpg`. Arreglo: bajar la cámara o acercar un poco en los dos tiros; tablet un 10-15 % más grande.
13. **Textos chicos:** "Y la mañana de Maxi" (14,0-14,97) ~36 px; teclado de la tablet ~22 px y "Buscando…" gris
    claro ~30 px (24,9-28,9); renglones colapsados del historial "08/07/2026 · Pastillas de freno" ~32 px (28,9-31,0);
    sublíneas del panel "Orden 1.482 · con foto y n.º de serie" ~34 px (35,97-38,27). `h4/h14.jpg`, `h4/h25.jpg`,
    `h4/h29.jpg`, `h4/h36.jpg`.
14. **13,75-14,50 y 32,97-33,10 · la pistola neumática entra flotando por el borde derecho, sin mano.**
    `h4/h13.jpg`, `h4/h14.jpg`.
15. **17,0-18,87 y 41,40-42,90 · el cartel "MEC…" del taller cortado por el borde superior.** `h4/h17.jpg`.
16. **18,90 y 43,00 · z-fighting:** franja vertical rayada en una columna del borde izquierdo y rayas en el
    parabrisas del auto de Walter. `full/z_artefactos.png`.
17. **45,40 → 45,60 · la lata de bizcochos aparece de golpe en la mano de Óscar en el corte al cierre** (en Q5 tiene
    las manos vacías). `cuts2/g24.jpg`. Y en el cierre la sostiene a la altura del hombro sin que se le vea la mano.
18. **31,03-31,10 · el brazo de Walter salta de la cadera a la cabeza en 2 cuadros.** `cuts2/g15.jpg` (fila 3).
19. **33,57-33,75 · el rótulo "Qué se puso, cuándo y hasta cuándo tiene garantía" pisa el borde de arriba de la
    tablet.** `h4/h33.jpg`.
20. **24,87 · "Hace dos meses." de Q1 suena sin texto** (la burbuja se va al entrar el buscador). Es repetición del
    cuadro 0; sin sonido no se pierde nada importante.
21. Ya anotados por el constructor y confirmados: chip "Lunes, 8:30." entra ~0,1 s después del iris (23,40-23,50);
    la mano de Óscar sale de cuadro de golpe al tapar la lata (21,23-21,30); la boleta cae entrando por el borde de
    arriba (20,93).

## Portada (`portada.png`, `renders/qa-r2/portada-guias.png`)

Cumple: personajes (Óscar con la boleta y la lata volcada, Walter contento) llenando la mitad de arriba, fondo limpio
sin subtítulos ni burbujas, `grande` "¿Fui yo?" en verde, `sello` "TALLERES" verde, fondo navy, todo lo importante
entre y 285 y 1635. Detalles BAJA: (a) la `chica` "Me lo cambiaste vos." sale casi tan grande como la `grande` (3
renglones de ~110 px) y es diálogo, no contexto; según CLAUDE.md la chica es el contexto en 2-4 palabras ("Lunes,
8:30.") y más chica, para que "¿Fui yo?" mande. (b) La coronilla de los dos personajes toca justo la línea y 285
(recorte 4:5): bajar el fondo ~30 px o `foco` un poco más abajo. (c) El wordmark "SCALERICS" queda en y ≈ 1656, fuera
del 4:5 (no es grave).
