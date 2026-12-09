# parrilla-para-llevar · revisión de arte r2 (QA visual independiente, sobre renders/parrilla-para-llevar.mp4, 46,00 s)

Método: cuadros cada 0,25 s (`renders/qa-r2/f/qNNN.jpg`, NNN = t·4+1; hojas `renders/qa-r2/hojaNN.jpg`, 8 cuadros con
el tiempo impreso), 30 fps ±0,3 s alrededor de cada corte (`renders/qa-r2/c/cut-<t>.jpg`, número de cuadro absoluto
impreso), cuadros grandes y recortes (`renders/qa-r2/c/full-*.png`, `pair-*.png`, `trio-*.png`, `crop-*.png`, `fr-*.png`).
Portada: `renders/qa-r2/portada-qa.png` (rojo = recorte 4:5).
Veredicto: **no se entrega así** (3 defectos de gravedad alta).

## ALTA
1. **La bandeja atraviesa la cara de Luis (y pasa por la de Pérez) en la entrega** · 12,55-13,35 (cuadros 383-400).
   Fabián camina con la bandeja en alto a la altura de las cabezas: el borde gris de la bandeja corta en diagonal la frente
   y los ojos de Luis (12,8-13,1) y después cruza delante de la nariz de Pérez (13,15-13,3). → c/trio-13.png, c/cut-13.1.jpg.
   Corrección: que la bandeja viaje baja (a la altura del mostrador/pecho) o que Fabián pase por delante de la fila con
   la bandeja del lado de cámara; comprobar con prev 3D que ningún vértice entra en una cabeza.
2. **Las 4 tiras de asado no aparecen en Q3** · 29,89-32,23 (en particular 30,73-31,48, donde deberían caer). La parrilla
   muestra solo la provoleta y la pinza vacía; Raúl dice "cuatro de asado" y no se ve ninguna. Ya estaba en r1 (#13) y
   sigue. → c/cut-31.2.jpg (cuadros 927-944), c/pair-31.png. Corrección: tiras grandes y marrones sobre la parrilla
   en el tercio medio, que caigan una por una en los acentos, sin rótulo encima; si no entran, acercar la cámara a la
   parrilla o subirla en el cuadro.
3. **Paso de la bolsa en Q4: la mano de Fabián se mete dentro de la bolsa y después le toca la boca a Pérez** ·
   33,10-33,35 la bolsa gira de costado (queda como una caja abierta) con el puño de Fabián hundido adentro (cuadros
   995-1002); 33,45-33,55 el antebrazo blanco de Fabián cruza delante de la boca/mentón de Pérez, que además tiene los
   ojos cerrados (cuadros 1003-1006). → c/trio-33.png, c/cut-33.4.jpg. Corrección: bolsa siempre vertical, mano de Fabián
   en la manija (no dentro), trayectoria por debajo de la cara de Pérez; la mano de Pérez toma la manija.

## MEDIA
4. **"Yo soy Pérez. Pero ya me da igual." apunta a Luis** · 10,90-13,40. La cola del globo cae entre los dos, más cerca de
   Luis (el de verde, de frente y sonriendo); Pérez está de espaldas/perfil trasero y no se le ve la boca. → c/pair-11.png.
   Corrección: cola sobre la cabeza de Pérez y Pérez girado 3/4 a cámara, o Luis con la boca cerrada y serio.
5. **P3: Fabián dice "¿Martínez?" con los ojos cerrados y con media cara cortada en el borde derecho** · 9,48-9,62
   (cuadros 285-288, ojos cerrados justo al arrancar la línea) y cortado en el borde todo P3 (9,38-13,5).
   → c/cut-9.38.jpg, c/stack-p3.png (arriba). Corrección: parpadeo fuera de la línea; cámara un poco a la izquierda o
   Fabián más adentro para que su cara entre entera.
6. **Raúl: mano y tubo delante de la boca al atender** · 13,50-13,57 (cuadros 405-407, el tubo y la mano tapan nariz/boca
   en el primer cuadro de P4) y 36,73-36,87 (cuadros 1102-1106, la mano pasa por la boca rumbo al tubo). Lo de r1 #11
   mejoró pero no del todo. → c/cut-13.52.jpg, c/cut-36.61.jpg. Corrección: que la mano suba por fuera de la mejilla
   (más a la derecha) o arrancar el plano con el tubo ya en la oreja.
7. **El rótulo de la plata tapa la cara de Raúl** · 19,30-20,44. "Pedido de Ana: otra vez a la parrilla $ 1.900" queda
   encima de nariz y boca en el primer plano (el segundo rótulo, sobre el pecho, está bien). → c/cut-19.32.jpg,
   hoja10/hoja11. Corrección: bajar los dos rótulos al pecho/zona baja, o achicar la cara (cámara un poco atrás) y
   ponerlos al costado.
8. **Mano del celular hecha de bloques** · 8,43-9,38 (P2i), 27,69-29,89 (Q2), 40,39-41,05 (Q6i). Palma, pulgar y cuatro
   dedos son rectángulos planos color piel; el pulgar es una tabla inclinada flotando sobre la pantalla y los dedos
   asoman como ladrillos del lado derecho. Desentona con los personajes 3D (duda del constructor: sí, se nota).
   → c/pair-8.png (der.), hoja15. Corrección: mano 3D redondeada como las de personajes.js (dedos con cápsulas), o sacar
   la mano y dejar el celular 3D apoyado/inclinado con su sombra.
9. **P2: el rótulo "Teléfono descolgado" tapa la horquilla y hay una manga suelta flotando** · 7,95-8,43. El rótulo
   cubre el borde superior del teléfono, justo donde se vería la horquilla vacía (el gag); a la izquierda queda un
   cilindro blanco (brazo de Fabián cortado) sin cuerpo, flotando en el borde (7,73-8,43, cuadros 232-251).
   → c/pair-8.png (izq.), c/cut-7.71.jpg, c/cut-8.43.jpg. Corrección: rótulo arriba del teléfono con aire o al costado
   izquierdo; encuadre sin el brazo (o que salga de cuadro antes de que el tubo cuelgue).

## BAJA
10. Push-in del "Martínez." (1,25-1,87): la cara de Fabián queda cortada por el borde de arriba y un ojo gigante asoma
    detrás del sello PARRILLAS y del globo (1,5-1,87). → c/full-1.8.png, hoja01.
11. Servilleta: la mano escribe sobre el mostrador pelado 2,13-2,37 (cuadros 64-71) y la nueva servilleta entra recién a
    2,37. Mejoró respecto de r1 (#6) pero queda 0,25 s. → c/cut-2.04.jpg, c/cut-2.6.jpg.
12. Cuadro 0 y P1 (0-1,2): Fabián "atiende" con el tubo parado en la mano, lejos de la oreja (ya no está dentro de la
    cabeza, pero tampoco en la oreja). Raúl cortado a la mitad en el borde izquierdo en 0-4,08 y en Q1 22,67-25,24
    (duda del constructor: sí, se nota, sobre todo en Q1). → c/pair-0.png.
13. Q1 23,0-25,2: los globos "Tres Martínez." y "¿Segundo apellido?" tapan las primeras filas de la pantalla que Fabián
    está leyendo; caja de cartón cortada en el borde derecho; Raúl parpadea a 23,5. → c/pair-0.png (der.), hoja13.
14. Q1b 25,24-27,69: tercio superior navy vacío y dos cabezas cortadas en el borde de abajo detrás del globo "Nombre,
    hora y pagado." (globo sin cola clara a quien habla). → hoja13/hoja14.
15. P4b 16,97-17,59 (y portada): la "bandeja" se ve solo como una tapa plana con marco, y se lee como un cartel de
    aeropuerto "MARTÍNEZ" más que como comida; un borde de aluminio o la bolsa ayudarían. Por lo demás P4b quedó bien
    (grande, legible, sin cabezas delante, no desaparece). → c/cut-16.95.jpg.
16. P4 (14,2-17,0) y Q6 (37,1-40,4): Raúl sostiene el tubo vertical al costado de la cabeza, lejos de la oreja, mientras
    escucha. → hoja08/hoja20.
17. Q3 29,89-30,5: de perfil, la gorra/pelo gris de Raúl se funde en degradé sobre la nuca (parece semitransparente) y
    el globo pisa la coronilla a 30,5; el panel queda cortado en el borde derecho ("…ge Martínez", "pagad…").
    → c/pair-30.png.
18. Pantallas que arrancan vacías un instante: pantalla de Q1 sin filas 22,67-22,83 (cuadros 678-683); panel de Q5 con
    una sola fila tenue 41,05-41,18 (cuadros 1232-1236). → c/cut-22.67.jpg, c/cut-41.05.jpg.
19. Q6i 40,39-41,05: tercio superior vacío, "2 asado + 1 chorizo" ~30 px, y una mota negra suelta encima del celular
    (≈ x 545, y 480). → c/fr-40.8.png.
20. Portada: cabezas cortadas en los bordes izquierdo y derecho (no se ven en el plano del video) y nada que diga
    parrilla salvo el sello. Textos dentro de y 285-1635: OK; sin subtítulos asomando: OK. → renders/qa-r2/portada-qa.png.

## Estado de los puntos de r1
Corregidos: 1 (pantalla de frente, con interfaz), 2 (P4b), 3 (puño fuera de la gorra), 4 (el tubo cae y cuelga visible
0,6 s; queda el rótulo sobre la horquilla, #9), 5, 9, 10 (ahora se la da de mano en mano; nuevo problema #1), 15 (portada
nueva), 17, 18, 20, 21, 22. Parciales: 6 (#11), 7 (#12), 8 (#5), 11 (#6), 12 (una sola etiqueta y los dos en cuadro,
pero #3), 14 (más grande y legible, pero #8), 16 (#5), 19 (#18). Sin corregir: 13 (#2).

Sin problemas: ortografía de globos, carteles, pantallas y tarjetas; cartel verde y su iris; textos de interfaz ≥ 36 px
salvo los anotados; tarjeta LLEVAR (2,76 s, no tapa la boca) y línea chica con scalerics.com legibles; cortes 4,08 ·
13,52 · 17,59 · 20,44 · 25,24 · 27,69 · 29,89 · 32,23 · 40,39 · 42,55 limpios.
