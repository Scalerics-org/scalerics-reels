# dist-inventario · revisión de arte r2 (sobre renders/dist-inventario-final.mp4, 45,467 s, 1080x1920, 30 fps, 1.364 cuadros)

Render del 16-12 12:29, posterior a tiempos3d.js (12:13): es el de la ronda 2. Solo ffmpeg, sin Chrome.
Material en `renders/qa-r2/`: `f/NNNN.png` (182 cuadros cada 0,25 s, NNNN = t*4, 540 px), `sheets/h00..h15.png` (hojas con
el segundo), `cortes/c<t>.png` (cuadro por cuadro, 18 cuadros alrededor de cada uno de los 27 cortes; agrupados en
`cortes/g0..g8.png`), `cortes/p5b.png` (P5b entero), `big/` (tamaño real y recortes). Cortes detectados (scene > 0,22): los
mismos 27 de r1 (2,43 · 3,23 · 5,83 · 6,43 · 8,27 · 9,17 · 9,77 · 11,50 · 12,27 · 14,80 · 16,47 · 17,10 · 18,60 · 20,90 · 22,50 ·
24,20 · 25,00 · 26,17 · 26,90 · 28,03 · 29,90 · 32,33 · 33,60 · 37,57 · 39,33 · 40,23 · 42,50). Sin cuadros negros, sin texto
fantasma, sin pops ni saltos de continuidad en los cortes; ortografía correcta en todo lo visible.

**Veredicto: SE ENTREGA.** 0 ALTAS (la del contador está corregida). Quedan 5 MEDIAS (2 nuevas que trajo la corrección:
reloj de P3 cortado arriba y P5 con Nico y Rubén cortados por los bordes) y 9 BAJAS. Ninguna rompe la lectura del chiste ni
de la solución. Si hay tiempo para una ronda 3 corta, las dos medias nuevas (P3 y P5) son retoques de cámara baratos y
valen la pena; las otras tres pueden quedar.

## Estado de los defectos de r1

| # | Defecto r1 | Estado | Prueba |
|---|---|---|---|
| 1 ALTA | Contador: ojos fuera de los anteojos, bizco, sin nariz, corbata, manos sueltas | **CORREGIDO** | `big/q4a.png`, `big/q4b.png` (33,7 · 34,3 · 34,9 · 35,5 · 36,2 · 37,0 · 37,45). Los aros siguen a los ojos en todo Q4, pupilas centradas dentro del aro, nada bizco; tiene nariz y cejas; pelo gris a los costados (ya no casquete); chaleco navy sobre camisa clara, sin corbata; brazos claros hasta las manos sobre el escritorio. Detalle menor en la lista de bajas (B7). |
| 2 | P2 franja de piso vacía | **CORREGIDO** | `sheets/h01.png` 3,25-5,5: cajas de galletitas en primer término llenan el tercio de abajo. |
| 3 | P3 rótulo pisa el 12 y reloj chico | **CORREGIDO, pero trae M1** | `sheets/h02.png` 8,5-8,75: reloj grande, rótulo entre reloj y corcho sin pisar. Ahora el reloj queda cortado por el borde de arriba (ver M1). |
| 4 | P5 plano general chico | **PARCIAL, trae M2** | `big/s15.0.png`: la caja "PASAR A LA PLANILLA · ENERO" grande y legible en primer término; pero Nico y Rubén quedan cortados por los bordes (M2). |
| 5 | P5b cúter que no se lee | **CORREGIDO** | `cortes/p5b.png` (cuadros 494-512): cenital, cúter entero (~25-30 % del ancho), recorre la cinta, sin brazo; las solapas se abren en 507-512 y se ven los paquetes. La cinta no queda visiblemente cortada (baja, B6). |
| 6 | Cúter distinto entre P5b y P5c/P5d | **CORREGIDO** | `big/cuter.png` izq. (17,5): en la mano de Rubén el mismo cúter negro con hoja; la banda blanca queda dentro del puño. Mismo objeto. |
| 7 | P5d paquete cruzado en la cara de Darío, burbuja sobre Darío, Rubén cortado | **CORREGIDO** | `big/cuter.png` der. (19,2): paquete a la altura del mentón, delante, sin atravesar; burbuja arriba a la derecha con cola a Rubén; Rubén entero. Aparece un empleado detrás de Rubén (B3). |
| 8 | Q1g gente chica y piso vacío | **PARCIAL (M3)** | `big/m3.png` izq. (24,9). |
| 9 | Q2 el escaneo no se ve | **PARCIAL (M4)** | `big/q2c.png` (25,1), `cortes/g5.png` 750-758: brazo extendido, haz verde y marco verde sobre la caja visibles 25,0-25,6. El celular se ve de canto (M4). |
| 10 | Q3b "60 · ajustado" se sale | **CORREGIDO** | `big/pill.png` (33,0): entra con aire en la píldora. |
| 11 | Q3 Rubén tapado/cortado, frente navy | **PARCIAL (M5)** | `big/m2.png` 2.º (30,5): cara entera, sin monitor encima; sigue la franja navy abajo. |
| 12 | Q5/Q5b/C sobre fondo liso | **CORREGIDO (con B4)** | `big/m2.png` 3.º-5.º, `sheets/h12-h14`: corcho con el volante "HOY 21:00" y reloj 12:00 atrás en Q5b y en el cierre; afuera muro con reja y casas. Las casas son bloques grises lisos (B4). |
| 13 | Cuadro 0: Rubén chico, hoja como palito | **PARCIAL (B1)** | `big/f0.png`: la pila de hojas ahora se lee como papel; Rubén sigue chico. |
| 14 | P2r tablas al revés, pulgares tapan | **CORREGIDO** | `cortes/g1.png` 193-247: 38 a la izquierda, 41 a la derecha, números libres. |
| 15 | Banderas PASILLO cortadas arriba (raya verde) | **SIGUE (B2)** | `sheets/h02.png` 6,5-6,75 y `h03/h04` 9,75-14,5 (raya verde en el borde superior). |
| 16 | P3 raya blanca del techo | **YA NO SE VE** | El encuadre nuevo de P3 no la muestra (`cortes/g1.png` 248-274). |
| 17 | P3b el 43 no se escribe | **CORREGIDO** | `cortes/g1.png`/`g2.png` 275-292: 38 → 41 → 39 → 43, todos tachados antes del corte. |
| 18 | Texto chico del celular P4/P4r | **SIGUE (dejado a propósito)** | Diegético; se entiende por avatar y burbuja. De acuerdo con dejarlo. |
| 19 | Burbuja del contador en P4t | **CORREGIDO** | `cortes/g2.png` 345-367: P4t sin burbuja. |
| 20 | P5c empleado asomando y Darío cortado | **CORREGIDO en P5c** | `big/p5c_top.png`, `cortes/g3.png` 513-521: limpio. (El empleado aparece ahora en P5d: B3.) |
| 21 | Q1 rótulo tapa a Rubén/celular | **CORREGIDO** | `cortes/g5.png` 717-725: el rótulo queda a la altura de las piernas, el celular en el pecho se ve. |
| 22 | Q4 burbuja tapa el "30" | **SIGUE (dejado a propósito)** | 35,25-37,5: "Ya te llegó." tapa medio "30" del almanaque. |
| 23 | Q5p cola hacia afuera | **CORREGIDO** | `sheets/h13.png` 40,25+: sin cola. |
| 24 | Cartel con mucho verde vacío | **SIGUE (dejado a propósito)** | `sheets/h07.png`. Es el cartel común de los dist-*. |

## MEDIAS (quedan 5; ninguna impide la entrega)

- **M1 (nueva) · P3, el reloj cortado por el borde de arriba** · 8,27-9,14 · `big/m1.png` 2.º (8,3), `cortes/g1.png` 248-274.
  Con la cámara más cerca, el aro y el "12" quedan pegados/cortados contra el borde superior durante todo el plano; es el
  objeto protagonista del plano (las horas que pasan). Corrección: bajar la cámara (o el target) ~80-120 px, o alejar un
  poco, hasta que el aro entero tenga ≥ 40 px de aire arriba; el rótulo y el corcho siguen entrando.
- **M2 (nueva) · P5, Nico y Rubén cortados por los bordes** · 14,80-16,45 · `big/m3.png` der. (15,0), `sheets/h05.png`.
  Nico (que dice "Jefe, ¿y la cena?") queda con media cara fuera del borde izquierdo y Rubén con la cara cortada por el borde
  derecho; en el medio, Darío sentado arriba del pallet. Corrección: abrir un poco (FOV o cámara atrás 0,3-0,5 m) o acercar
  a Nico y Rubén hacia el centro, sin perder la caja grande en primer término; caras ≥ 40 px del borde.
- **M3 · Q1g, la gente se ve solo como cabezas y la bandera cortada** · 24,20-24,97 · `big/m3.png` izq. (24,9), `cortes/g5.png`
  726-749. Mejoró (bandera grande, pallet grande), pero las dos personas del fondo son dos cabezas detrás de las cajas y
  Nico queda de espaldas y cortado por el borde derecho, con el celular chico; desde 24,6 el push-in corta "PASILLO B" por el
  borde superior. No se ve "cada uno con su celular". Corrección: frenar el push-in antes de que la bandera toque el borde y
  correr a Nico hacia adentro de 3/4 con el celular a la vista; o aceptar, porque Q2 enseguida muestra el celular.
- **M4 · Q2, el celular de Nico se ve de canto y parece una lapicera** · 25,00-26,15 · `big/q2c.png`. El haz y el marco verde se
  ven bien, pero el celular aparece como un palito navy, sin pantalla visible, y en P2 Nico tenía la lapicera en esa misma
  mano. Corrección: girar el celular ~30-40° hacia cámara (que se vea la pantalla verde) o poner la cámara un poco más
  atrás del hombro.
- **M5 · Q3, el frente navy del escritorio ocupa el ~35-40 % de abajo** · 29,90-32,33 · `big/m2.png` 2.º (30,5),
  `sheets/h10.png`. Rubén y el monitor quedan en la mitad de arriba; el monitor también se corta por la izquierda ("ario 30/12").
  Corrección: bajar la cámara/target para que el escritorio entre más arriba, o subir el encuadre del monitor y de Rubén
  hacia el centro.

## BAJAS

- **B1** · 0,00-2,43 · `big/f0.png`: "DISTRIBUIDORAS" grande y legible, escena en curso; Rubén sigue chico (≈ 330 px).
  Por el hilo de cielo blanco detrás de la reja (x ≈ 135 del cuadro a 540) no hay que hacer nada: es fondo, no un bug.
- **B2** · 6,43-8,24 y 9,77-14,80: rayas verdes de banderas cortadas por el borde superior (r1 #15, sigue).
- **B3 (nueva)** · 18,60-20,90 · `sheets/h06.png`, `big/m1.png` 4.º (19,0): un empleado de pelo castaño asoma con media cara
  detrás de la cabeza de Rubén en P5d (lo mismo que se sacó en P5c). Sacarlo o correrlo.
- **B4** · 37,57-39,33 · `big/m2.png` 3.º (38,6): afuera del portón, las "casas de enfrente" son bloques grises lisos sobre cielo
  casi blanco; no se ven árboles en este encuadre. Mejor que el celeste liso de r1, pero se ve sin terminar. Ventanas o
  techo de color, o un árbol en cuadro.
- **B5** · 37,57-39,33: Nico dice "Jefe, ¿y la cena?" de espaldas todo el plano (solo se le ve la nuca). Girarlo a 3/4.
- **B6** · 16,47-17,10 · `cortes/p5b.png`: el cúter recorre la cinta pero la cinta no queda cortada (sigue entera cuando abren
  las solapas). Un corte en la textura, o la cinta en dos mitades al abrir.
- **B7** · 33,60-37,54 · `big/q4b.png`: la punta de la cola de la burbuja del contador entra ~20-30 px en la coronilla, y las
  comisuras de la boca rozan los aros de abajo. Detalle; la cara se lee bien.
- **B8 (dejado a propósito)** · 35,25-37,50: la burbuja "Ya te llegó." tapa medio "30" del almanaque. Opino que puede quedar:
  "DICIEMBRE" y el "3" ya dicen la fecha, y el 30 se vio entero en Q3.
- **B9 (dejados a propósito)** · cartel 20,90-22,50 (común de los dist-*), texto del celular en P4r. De acuerdo con dejarlos.

Sobre lo que el constructor dejó a propósito: de acuerdo con todo (cartel, burbuja sobre el 30, raya del techo de P3, que
además ya no se ve, texto chico de P4r). La mitad de arriba de Q4 fija tampoco molesta, porque la de abajo se mueve y en la
de arriba cambia el monitor ("Bandeja vacía" → "Inventario al 30/12 · recibido 11:41").

## Lo que pidió revisar el coordinador
- **Contador en Q4:** corregido (ver #1). Anteojos que siguen a los ojos, nariz, brazos, nada bizco.
- **Encuadres nuevos:** P2 bien; P3 con M1; P5 con M2; P5b bien (cenital, se lee); P5d bien salvo B3; Q1g con M3; Q2 con M4;
  Q3 con M5; Q5/Q5b/C bien (portón con muro, reja y casas, B4 y B5 menores; corcho y reloj de continuidad bien).
- **Cúter:** el mismo objeto (negro con banda blanca y hoja) en P5b, P5c y P5d.
- **Continuidad entre planos:** sin saltos. El volante "HOY 21:00" cae del corcho en P3 (parte 1) y está en el corcho en
  Q5/Q5b/C (parte 2, otra línea de tiempo): correcto. Darío sentado arriba del pallet en P5 y P5d: coherente. Persiana que
  sube sin saltos en Q5.
