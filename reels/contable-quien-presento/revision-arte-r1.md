# contable-quien-presento · revisión de arte r1 (QA visual independiente sobre el MP4 final)

Material: `renders/contable-quien-presento-final.mp4` (1080x1920, 30 fps, 48,28 s).
Cuadros cada 0,25 s en `renders/qa-r1/f/qNNNN.png` (N = segundo × 4; q0054 = 13,50 s), hojas `renders/qa-r1/h0-h7.png`,
tiras de 30 fps ±0,5 s alrededor de cada corte en `renders/qa-r1/cortes/c<t>.png` (el número rojo es el tiempo desde t-0,5),
detalles a tamaño grande en `renders/qa-r1/z/`.

**Veredicto: no se entrega así.** 5 defectos de gravedad alta (los cuatro primeros, de teléfono y burbujas, rompen la lectura del chiste).

## ALTA

1. **0,00-2,75 y 32,5-40,0 · el tubo no está en la oreja (cuadro 0 y el callback de Q4).** Adriana sostiene el tubo
   en alto, al costado, a una cabeza de distancia de la oreja, detrás de la pantalla de la lámpara: parece que levanta un
   objeto, no que habla por teléfono. Es el cuadro 0 y la portada en movimiento. · `f/q0000.png`, `z/b0crop.png`,
   `f/q0004.png`, `f/q0136.png`, `z/b6.png`.
   Arreglo: el auricular pegado a la oreja izquierda (1-2 cm), el micrófono hacia la boca, el codo doblado y la mano a la
   altura de la mejilla; correr la lámpara verde ~15 cm a la derecha para que la pantalla no tape la mano y el antebrazo.
2. **7,63-8,13 · P3 · el tubo flota (lo que estaba reportado como dudoso: CONFIRMADO).** El tubo queda vertical en el aire
   delante del hombro, sin mano y lejos de la oreja, mientras la izquierda gira el monitor; además la cara de Adriana está
   cortada por el borde izquierdo y el lente lejano de los anteojos cae fuera de la cara. · `z/p3.png` (tira 7,4-8,3),
   `f/q0032.png`, `z/b2.png` (derecha).
   Arreglo: que lo apoye en el escritorio (o lo deje apretado entre el hombro y la oreja, horizontal y pegado a la cabeza)
   antes de girar el monitor; reencuadrar para que la cara entre entera.
3. **13,37-19,19 · P4 y P5 · Adriana le habla a Fernández sin teléfono.** "Fernández, el recargo lo pagamos nosotros." y
   "¡Gracias, Adriana! ¿Y lo del BPS?" pasan sin ningún tubo en cuadro (queda del lado oculto de la cabeza); el brazo
   izquierdo se estira horizontal y sale por el borde derecho. Parece que habla sola. · `f/q0054.png`, `f/q0058.png`,
   `f/q0065.png`, `f/q0068.png` (`z/b3.png`).
   Arreglo: cámara del lado del tubo (o pasar el tubo a la oreja que ve esta cámara), con el brazo doblado y el tubo
   visible durante todo P4/P5.
4. **40,00-41,21 · Q4b · burbuja que apunta a la persona equivocada.** La burbuja de Adriana "Belén. El dieciséis." sigue
   en pantalla después del corte a Belén, con la cola apuntándole a la cabeza de Belén: se lee como que Belén se nombra a
   sí misma. · `f/q0160.png` (`z/b7.png`, 3.º), `cortes/c40.0.png`.
   Arreglo: cerrar la burbuja en el corte (40,0) o apenas antes; si se quiere dejar el texto, que la cola vuelva al borde
   donde está Adriana (fuera de cuadro), nunca hacia Belén.
5. **41,21-41,70 (y todo Q5) · "Presentado por: Lucas ✓" pisa la fila equivocada y deja texto fantasma.** La fila de
   detalle aparece ENCIMA de "Fernández · BPS · Belén" (no debajo de la fila IVA): durante ~0,4 s se transparentan
   "Fernández · BPS / vence 17" y el pill "Presentado" debajo del tilde, y después la fila BPS desaparece; se lee que el
   BPS lo presentó Lucas. · `f/q0165.png` (`z/b7.png`, 4.º), `cortes/c41.21.png`.
   Arreglo: expandir la fila IVA (insertar la fila de detalle debajo y correr las demás hacia abajo) o cambiar el pill de
   la fila IVA por "Presentado por: Lucas ✓"; entrar con slide/scale, opacidad 1 desde el primer cuadro.

## MEDIA

6. **8,6-10,36 y 19,2-19,84 · el push-in a la planilla corta la columna CLIENTE.** Durante "¿Quién es yo?" y "EL OTRO"
   no se ve "Fernández": quedan restos "'A", "'S", "LIGACIÓN", "¿LI" en los bordes. · `f/q0036.png`-`f/q0040.png`,
   `f/q0078.png`, `cortes/c10.36.png`, `cortes/c19.19.png`.
   Arreglo: cerrar menos, encuadrando CLIENTE…RESPONSABLE (la columna ¿LISTO? puede quedar afuera entera, no a medias).
7. **Insertos del monitor apaisado (8,13-10,36 · 19,19-19,84 · 25,03-27,32 · 30,26-32,51 · 41,21-42,49): franja vacía
   arriba y letra chica.** La pantalla ocupa ~30-35 % del alto; arriba queda pared navy lisa (y 0-560). Textos debajo de
   36 px: "Panadería Marcelo · IVA" ~28 px, chip "Sin responsable" ~26 px, encabezados del panel (Presentados / Por vencer
   / Vencidos / Sin responsable) ~20-24 px, encabezados de columna de la planilla ~22 px, "Diciembre · 72 clientes"
   ~28 px. · `z/b5.png` (izq.), `f/q0124.png`, `f/q0106.png`.
   Arreglo: subir el monitor a la zona y 580-1330 con la cámara (o bajar los rótulos planos y poner arriba el chip o la
   burbuja), y agrandar el contenido del canvas (menos filas o tarjetas a 2 líneas) para que todo quede ≥ 36 px.
8. **28,3-30,26 · Q2i · "Mío." tapa el encabezado del celular** y deja "Ven" + medias letras ("Vencimientos del
   estudio" cortado). Además la notificación tiene letra chica: "Vencimientos del estudio" ~22 px, "lunes 15 de
   diciembre" ~24 px, "vence en 3 días" ~26 px. · `f/q0115.png` (`z/b5.png` der.), `cortes/c27.87.png`.
   Arreglo: la burbuja arriba del celular (hay ~350 px libres de beige) o al costado; agrandar los textos chicos.
9. **19,00-19,19 · P5 · Adriana "baja la vista": anteojos rotos.** De 3/4 de espaldas, el lente lejano queda flotando en
   el borde del pelo con un ojo asomando fuera de la cara. · `f/q0076.png` (`z/b4.png` 1.º).
   Arreglo: menos giro de cabeza (bajar la mirada con el cuello, no girar) o cámara más de frente.
10. **13,6-14,8 · P4 · la mano "en la sien" es un puño hundido arriba del pelo** (los nudillos atraviesan la melena).
    · `f/q0058.png`, `cortes/c13.37.png`. Arreglo: la mano al costado del lente, sobre la sien, con offset fuera del pelo.
11. **38,00-38,10 · tarjetas encimadas:** la burbuja del teléfono ("¿Y lo del BPS?") entra mientras la tarjeta "Chat con
    Fernández" todavía está; el ícono verde del tubo asoma detrás. · `f/q0152.png`.
    Arreglo: que el comprobante salga antes (o la burbuja entre 0,15 s después).
12. **42,49-44,63 · Q5l · la mano levantada de Lucas toca y se corta en el borde izquierdo** (y por arriba hacia 43,0).
    · `f/q0172.png`, `z/b8.png`. Arreglo: abrir el plano ~10 % o correr la cámara a la izquierda.
13. **24,00-24,30 · iris del cartel a Q1:** el círculo con la escena crece encima del texto del cartel y lo corta
    ("Un si…ma", "d…os", "m…"): se ve sucio. · `z/b96.png`, `cortes/c24.28.png`.
    Arreglo: sacar el texto (scale/fade 0,15 s) antes de abrir el iris.

## BAJA

14. 0,00-2,75 · Lucas cortado en el borde izquierdo (media cara con el lente). Reencuadrar o sacarlo del borde. `f/q0004.png`.
15. 37,75-38,0 · el pill "Enviado ✓" pisa la palabra "Comprobante". Darle margen o ponerlo en otra línea. `f/q0151.png`.
16. 10,4-11,0 y 21,1-21,6 · en los perfiles de Lucas el aro de los anteojos tapa el ojo y se lee como ojo cerrado; el aro
    crema de Belén se ve como un colmillo blanco sobre la mejilla. Girarlos 10-15° hacia cámara; aro más chico. `z/p3m.png`.
17. 40,0-41,2 · el "pulgar" de Belén es un puño-mitón y mira a cámara, no a su pantalla (el plan decía "sin sacar la vista").
18. 21,75-24,28 · cartel: "más tarde…" queda a ~60 px del borde derecho con la inclinación (fuera del 80 % seguro).
    Achicar el bloque ~8 %. `f/q0094.png`.
19. 44,63-48,27 · cierre: no se ve que cuelgue (sigue con el tubo en alto, ver defecto 1) y la tarjeta dura 3,4 s
    (la vara es 2,5-3 s). Animar el colgado en 44,7-45,2 y recortar el final ~0,4 s.
20. 27,32-27,87 · plano cenital de Lucas: el celular sobre el escritorio es diminuto (la vibración no se lee) y la cabeza
    se corta arriba bajo el chip. Bajar la cámara o acercar el celular.
21. **Portada** (`portada.png`, `z/portada.png` con las líneas del recorte 4:5): Lucas con media cara cortada por el borde
    izquierdo; el borde de arriba del sello "ESTUDIOS CONTABLES" en y ≈ 296 (justo en el límite de 285); "SCALERICS" en
    y ≈ 1656, fuera del recorte 4:5. Abrir 10 % la cámara de portada (las dos caras enteras) y subir 40 px el bloque inferior.

## Revisado sin defectos
Ortografía de burbujas, rótulos, cartel e interfaz (tildes, "Setiembre", "¿…?", comillas de "yo"); coherencia de datos
(IVA 18 / BPS 17, 72 clientes, $ 7.300, 141 = 20 + 62 + 59, 141 + 23 = 164 tareas; almanaque noviembre 2025 → "lunes 15
de diciembre" correcto); sin texto blanco sobre fondo claro (el cartel lleva contorno oscuro); sin texturas negras ni
pantallas vacías; cortes 2,75 · 5,03 · 10,98 · 12,42 · 16,48 · 21,09 · 21,64 · 25,03 · 27,32 · 30,26 · 32,51 · 44,63 limpios
(fuera de lo anotado arriba).
