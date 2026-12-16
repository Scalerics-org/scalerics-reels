# dist-inventario · revisión de arte r1 (sobre renders/dist-inventario-final.mp4, 45,47 s, 1080x1920, 30 fps, 1.364 cuadros)

Método: solo ffmpeg, sin Chrome. 182 cuadros cada 0,25 s en `renders/qa-r1/f/NNNN.png` (NNNN = t*4, 540 px de ancho), 16 hojas
de 12 cuadros en `renders/qa-r1/sheets/h00..h15.png` (etiqueta = segundo), todas miradas. 28 cortes detectados (scene > 0,22):
2,43 · 3,23 · 5,83 · 6,43 · 8,27 · 9,17 · 9,77 · 11,50 · 12,27 · 14,80 · 16,47 · 17,10 · 18,60 · 20,90 · 22,47/22,50 · 24,20 · 25,00 ·
26,17 · 26,90 · 28,03 · 29,90 · 32,33 · 33,60 · 37,57 · 39,33 · 40,23 · 42,50; cada uno mirado cuadro por cuadro (14 cuadros,
-6/+7, etiqueta = número de cuadro) en `renders/qa-r1/cortes/c<t>.png` (apilados de a dos en `cortes/s0..s18.png`). Cuadros
exactos por número en `renders/qa-r1/fr/`, ampliaciones a tamaño real en `renders/qa-r1/big/`.

**Veredicto: NO se entrega.** 1 ALTA (el contador, personaje nuevo, con ojos que se salen de los anteojos durante todo Q4),
11 MEDIAS, 12 BAJAS. Sin cuadros negros ni texto fantasma; ortografía correcta en todo lo visible; los cortes son limpios
(el iris del cartel a Q1 tiene un cuadro casi vacío, 672, normal). Lo que más falta: planos con franja de piso vacía y planos
de interfaz/acción que no se leen (escaneo, cúter).

## ALTA
1. **El contador: ojos fuera de los anteojos y cara rara** · 33,60-37,54 (Q4 arriba, 4 s) · `big/a7.png` (crops 33,8 / 34,9 /
   35,6 / 36,5 / 37,3), `big/a6.png` centro y der. Los aros de los anteojos no siguen a los ojos cuando gira la cabeza: el
   ojo derecho queda cortado por el aro (medio globo afuera, pupila pegada al borde) y la mirada se ve bizca; a 36,5-37,3 la
   comisura de la boca toca el aro. Además no tiene nariz, el pelo es un casquete chato con jopo y la corbata es un bloque
   negro con un cuadradito arriba (se lee como una "i"). Las manos son dos bultitos de piel sueltos sobre el escritorio
   (34,9, x ≈ 700 y 830 del cuadro). Corrección: anteojos hijos de la cabeza con cada aro centrado en su ojo (o ojos un poco
   más chicos dentro del aro) y probar con el giro de Q4; sumarle nariz (la del elenco); corbata con forma de corbata
   (nudo + cuerpo en trapecio); antebrazos visibles hasta las manos o manos fuera de cuadro.

## MEDIA
2. **P2, franja de piso vacía abajo** · 3,21-5,81 · `sheets/h01.png`, `big/a1.png` izq. El pallet y los dos terminan en
   y ≈ 1350; el tercio de abajo (≈ 1450-1920) es piso gris liso. Corrección: cámara más baja/cerca o encuadre que baje el
   grupo (pallet desde y ≈ 600 hasta ≈ 1750), como piden "llenar la pantalla".
3. **P3, el rótulo "$ 54.000" tapa el 12 del reloj y el reloj queda chico** · 8,59-9,14 · `big/a2.png` izq. y centro. El
   borde inferior del rótulo pisa el aro del reloj (el "12" queda tapado a 9,0) y reloj + corcho ocupan ≈ 45 % del ancho
   sobre una columna navy lisa. Corrección: rótulo más arriba (o abajo del corcho) con ≥ 30 px de aire, y cámara más cerca
   (reloj ≥ 60 % del ancho).
4. **P5, plano general chico** · 14,79-16,45 · `big/a3.png` izq., `sheets/h05.png`. Personas chicas en la mitad de arriba, el
   tercio inferior es piso; la caja "PASAR A LA PLANILLA · ENERO" (el objeto que cuenta el chiste) tiene letras de ≈ 25-30 px.
   Corrección: abrir menos/bajar la cámara para que el equipo llene el ancho y poner la caja grande en primer término (rótulo
   ≥ 40 px).
5. **P5b, el cúter no se lee y la caja no se abre** · 16,45-17,07 · `cortes/c16.4667.png`, `cortes/p5b-mid.png`,
   `cortes/c17.1.png`. Los primeros 0,25 s se ve el cúter en la cinta; desde 16,7 entra un antebrazo navy enorme sin cuerpo,
   el cúter sale por la izquierda y la cinta nunca se ve cortada ni las solapas abiertas. En el celular es "un brazo sobre
   una caja". Corrección: plano cenital de la caja con el cúter entero (≥ 30 % del ancho) recorriendo la cinta y las solapas
   que se abren al final del plano; el brazo afuera de cuadro o desde abajo.
6. **El cúter cambia entre P5b y P5c/P5d** · 16,45 → 17,07-20,89 · `big/a3.png` centro vs der., `big/a4.png`. En P5b es un
   cúter negro grande; en la mano de Rubén en P5c/P5d es un objeto blanco con verde chico que parece un resaltador.
   Corrección: el mismo modelo (y escala visible) en los dos planos.
7. **P5d: Darío "come" con un paquete cruzado sobre la cara y Rubén cortado** · 18,59-20,89 · `big/a4.png`. El paquete de
   galletitas atraviesa bigote y nariz de Darío (parece una armónica o un celular); mientras habla Rubén la burbuja apoya
   sobre la mejilla de Darío; desde 20,3 la cara de Rubén queda cortada por el borde derecho. Corrección: galletita chica en
   la mano a la altura de la boca (no dentro), burbuja más a la derecha/arriba sin tocar a Darío, Rubén ≥ 40 px del borde.
8. **Q1g: pasillos con gente chica y piso vacío** (dejado por el constructor) · 24,17-24,97 · `big/a5.png` izq.,
   `cortes/s8.png`. 5 personas de ≈ 60 px de alto, sin celulares visibles; banderas de ≈ 28 px ("PASILLO A" tapada por un
   parante se lee "PA$ A"); el 45 % de abajo es piso con una baranda oscura en diagonal y un cuadrado gris. Corrección: grúa
   más baja y cerca (las personas ≥ 250 px, celular en la mano con pantalla verde visible) o sacar la baranda del cuadro;
   banderas que no las tape un parante.
9. **Q2: el escaneo no se ve** · 24,97-26,15 · `fr/q2scan.png`, `big/a5.png` centro y der. Nico sostiene el celular plano
   contra el pecho todo el plano; no apunta a la caja ni aparece el haz verde (plan: "escanea el código de una caja, haz verde
   corto"). Además el tercio inferior es piso vacío. Corrección: brazo extendido con el celular hacia la etiqueta de la caja,
   haz verde visible ≥ 0,3 s, y cámara más baja/cerca.
10. **Q3b: "60 · ajustado" se sale de la píldora** · 32,62-33,58 · `big/a6.png` izq. El "6" queda cortado por el borde
   izquierdo y la "o" toca el derecho. Corrección: píldora más ancha o texto "60 · ajust." / fuente más chica.
11. **Q3: Rubén medio tapado por el monitor y cortado por el borde** · 29,87-32,32 · `sheets/h10.png`, `cortes/s12.png`. Dice
   "¿Tres? Esas sí: recuenten." con media cara detrás del monitor y la oreja fuera de cuadro; el tercio de abajo es el frente
   navy del escritorio. Corrección: Rubén a la derecha del monitor, cara entera ≥ 40 px del borde, cámara un poco más alta.
12. **Q5, Q5b y el cierre sobre fondo liso** · 37,54-45,47 · `sheets/h12.png`, `h13.png`, `h14.png`, `fr/q5.png`. Cuando la
   persiana sube, atrás queda un plano celeste liso + piso beige, sin nada: Q5b (39,32-40,21) es Rubén sobre "nada" y el
   cierre (3 s) igual; no se ve el depósito ni el corcho con el volante que pedía el plan (continuidad de la cena). En Q5
   Nico y Rubén cortados por los bordes. Corrección: contraplano hacia adentro del depósito (racks, el corcho con el volante
   a la vista) o poner afuera una vereda/calle simple; el cierre con el depósito atrás.

## BAJA
13. Cuadro 0 · 0-2,41 · `big/a0.png`: "DISTRIBUIDORAS" está y se lee (≈ 108 px, en la caja verde), la escena está en curso; pero
    Rubén es chico (≈ 230 px de cabeza a pies medio cuerpo) y la "planilla" que reparte a 1,4 s se ve como un palito.
    Sugerencia: cámara un paso más cerca y hoja que se vea como hoja.
14. P2r · 6,43-8,24 · `sheets/h02.png`: Rubén tiene la tabla del 41 a la izquierda y la del 38 a la derecha (al revés del
    inserto P2i, donde 38 va a la izquierda) y los pulgares tapan los números. Invertir las tablas y bajar las manos.
15. Banderas "PASILLO" cortadas por el borde superior, que se leen como una raya verde suelta · 6,4-8,2 y 9,8-14,8 ·
    `big/tops.png`. Subir la cámara lo justo o sacarlas de cuadro.
16. P3 · 8,24-9,14 · `big/a2.png`: una raya blanca vertical fina arriba (x ≈ 910, y 0-60), borde de algo del techo.
17. P3b · 9,14-9,76: el "43" nunca se ve escribirse (el plano corta con 38, 41 tachados y 39 sin tachar). Llega tachado en P4t.
18. P4/P4r · 9,76-14,79: texto del celular "En llamada · altavoz" ≈ 30 px en P4 y ≈ 18 px en P4r (diegético, se entiende por el
    avatar y la burbuja).
19. P4t · 11,48-12,26 · `cortes/s4.png`: la burbuja del contador sigue en el inserto con la cola clavada en "PASILLO B" de la
    planilla (parece que habla la hoja). Sacar la cola en el inserto o terminar la burbuja en el corte.
20. P5c · 17,07-18,59 · `cortes/c17.1.png`: el empleado de atrás (pelo castaño, anteojos) asoma con media cara detrás de la
    cabeza de Rubén; arriba a la izquierda, Darío cortado por el borde superior (se ven un ojo y el bigote).
21. Q1 · 23,83-24,97 · `cortes/s8.png`: el rótulo "Todo el año, cada venta y cada entrada ya movieron el stock" (≈ 32 px) tapa
    el torso y el celular de Rubén; el subtexto "Con el sistema" del chip ≈ 22 px.
22. Q4 abajo · 35,3-37,5 · `big/a6.png` der.: la burbuja de Rubén tapa el "30" del calendario (se lee "3C").
23. Q5p · 40,21-42,48 · `sheets/h13.png`: la cola de "Y las galletitas, contadas." apunta hacia arriba fuera de cuadro (Rubén no
    está en el plano). Sin cola o con la cola hacia el borde y Rubén asomando.
24. Cartel · 20,89-22,51: el texto ocupa ≈ 1/3 del ancho de alto y queda mucho verde vacío; es el cartel común de los dist-*,
    sin cambios. El "…" de "más tarde…" llega a ≈ 70 px del borde derecho.

## Lo que está bien
Tablas con 38 y 41 grandes y legibles (P2i, `big/a1.png` der.); planilla tachada 38 41 39 43 de borde a borde (P4t); reloj
que salta 9 → 14 → 19:30 → 21 bien marcado y el volante que se despega y cae (8,84-9,14); celular "38 ✓ Coincide" grande
(Q2i); panel de diferencias legible con 3 → 0 y "Inventario cerrado ✓ 11:40" (Q3b); "38 ✓" en el pallet grande (Q5p);
tarjeta de cierre "Comentá INVENTARIO" + "scalerics.com" clara. Continuidad de la persiana en Q5 correcta (sube sin saltos,
`fr/q5.png`). Sin geometría atravesando personajes salvo el paquete de Darío (7).
