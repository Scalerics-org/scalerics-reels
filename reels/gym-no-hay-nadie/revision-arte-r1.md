# Revisión de arte · ronda 1 · gym-no-hay-nadie

MP4 revisado: `renders/gym-no-hay-nadie-final.mp4` (1080x1920, 15 fps, 52,8 s, 792 cuadros) y `portada.png`. Cuadros cada 0,25 s, tiras de cuadros seguidos en los cortes, entradas de burbuja, cambios de pantalla y gestos, y ampliaciones de caras, manos y textos.
Rutas relativas a `renders/rev/arte/`. `fNNNN.png` = cuadro completo (NNNN = segundo x 15 + 1); `t*`, `u*` = tiras; `z*` = ampliaciones; `h*` = hojas.
Límites: a 15 fps no se ven los cuadros intermedios; 1 y 3 hay que volver a mirarlos en el render de 30. Solo imagen: no se escuchó el sonido. No leí las notas del constructor.

**Conteo: 0 ALTA · 4 MEDIA · 12 BAJA.**
**Veredicto: una ronda de corrección antes del render final.** Lo primero, 1 (Leandro atraviesa el rodillo) y 2 (el encuadre repetido deja un tercio de pantalla vacío).

## ALTA
Ninguna.

## MEDIA
1. **36,07-36,47 · Leandro se para atravesando el rodillo de la máquina.** En 36,07 los pies saltan por delante; de 36,13 a 36,27 está parado con el rodillo verde cruzado en los muslos, las piernas de un lado y la cadera del otro; en 36,33-36,47 se desliza a la izquierda y las piernas salen de costado a través del rodillo y del brazo. Es el momento en que "la última" se cumple, con toda la atención en él. `f0543.png`-`f0547.png`, `u1.png`, `z4.png`.
   Arreglo: subir el rodillo (gira ~70° hacia adelante y arriba, como cuando se suelta) antes de que apoye los pies, o correr las piernas hacia la izquierda todavía sentado y recién ahí pararse. Si no da, corte de 2 cuadros: sentado → ya parado al lado.
2. **2,20-4,07, 9,40-19,73, 31,60-37,47 y 41,67-47,40 · El encuadre repetido está lejos y el tercio de abajo es colchoneta vacía.** De y~1560 a 1850 no hay nada más que navy, en unos 24 s del reel; las cabezas quedan en ~240 px de ancho y a 360 px no se ven las bocas de los de atrás. El guion pide P3 "más apretado" que P1 y sale igual. Con la sala vacía el vacío ayuda; con la cola llena (P1, P3, Q4) se pierde el chiste, que está en las caras. `f0150.png`, `f0200.png`, `f0663.png`, `p360.png`, `h16.png`-`h19.png`.
   Arreglo: acercar la cámara 18-20 % en todo el encuadre repetido, para que siga siendo el mismo, y bajar la mira hasta dejar los pies de Graciela en y~1650. Si se corta alguno de los costados, achicar la separación de la cola. En P3, un push-in extra durante el silencio de 12,73.
3. **49,20-49,40 · El "clanc" final casi no se ve.** Las pesas suben y bajan en cuatro cuadros (0,27 s, arriba solo dos), unos 50 px; el rodillo se mueve unos pocos píxeles y las piernas parecen quietas. A 360 px, sin sonido, el remate del remate no existe: son 0,9 s de foto fija con la misma burbuja. `f0740.png`-`f0743.png`, `z11.png`, `z7.png`.
   Arreglo: triplicar el recorrido (rodillo y pies ~25°), subida de 0,35 s con temblor, 0,1 s arriba y caída seca con un saltito de la pila. Borrar la burbuja al empezar el movimiento.
4. **12,80-14,80 · En la girada de cabezas, el pelo de la rubia se mete en la cara del de celeste.** El mechón le tapa un ojo y toca la nariz; a la vez, ella queda casi de nuca y el de atrás pierde medio rostro. En el silencio del remate ese costado de la cola es un amasijo de pelo, no gente mirando a Mauro. `f0205.png`, `z9.png` (centro), `tg.png`, `th.png`.
   Arreglo: correr al de celeste ~20 cm a la derecha y atrás (o a la rubia a la izquierda), y que el giro de la rubia sea de ~40° en vez de ~70°, con los ojos completando la mirada.

## BAJA
5. **14,87-19,73 y 31,60-34,93 · Mauro queda detrás de la torre de pesas.** Dice "Ahora." y "Dice que pases." con el cuerpo tapado: a 360 px es una cabeza apoyada en la máquina. Lo mismo Leandro en 43,67-49,80. `f0235.png`, `f0520.png`, `f0740.png`, `z5.png`. Arreglo: correrlos ~25 cm a la izquierda con la cámara nueva, o atrás y entre la torre y el respaldo.
6. **19,80 · Mauro cambia de lado en el corte.** En "Ahora." está detrás de la torre y al cuadro siguiente ya está parado junto a Walter, con el gesto hecho. Se entiende que se acercó, pero salta. `f0297.png`, `f0298.png`, `u4.png`. Arreglo: que arranque a caminar 0,2 s antes del corte, o que entre al plano nuevo terminando el paso.
7. **6,40-9,33 y 19,80-21,20 · La mano del secreto no llega a la boca.** Es un puño a la altura del pecho; se lee "me golpeo el pecho", no "bajito". Como se repite cuatro veces, conviene que sea claro. `f0115.png`, `f0300.png`, `z10.png`. Arreglo: mano abierta de canto al costado de la boca, sin tocar la barba, y el torso inclinado ~8°.
8. **4,13-9,33 y 23,73-26,93 · La cara del de celeste queda encajada entre las dos cabezas** y pegada al pelo de Mauro. A 360 px parece una sola forma. `f0115.png`, `z10.png`, `u3.png`. Arreglo: correrlo a la izquierda de Nacho o ponerlo más atrás y chico, con aire a ambos lados.
9. **6,40-8,07, 8,13-9,33 y 19,80-20,80 · Los que escuchan quedan con la boca entreabierta** mientras habla Mauro, y de perfil la boca es un recorte irregular con la lengua tapándola. `f0122.png`, `z10.png` (centro). Arreglo: boca cerrada cuando termina la línea propia.
10. **9,40-11,00 · La burbuja muda "La última." tapa el torso de Leandro, sus manos y el asiento,** y compite con la de Nacho. `f0150.png`, `te.png`. Arreglo: mostrarla sola 0,5 s, sacarla cuando entra "¿A vos también te dijo?".
11. **2,80-4,07 y 9,40-14,80 · El brazo de Sole pasa por detrás de la rubia** y la mano levantada asoma pegada a su flequillo: a primera vista puede ser de cualquiera de las dos. `f0060.png`, `z2.png`. Arreglo: subir la mano ~15 cm, por encima de las cabezas.
12. **13,93-14,80 y 46,00-46,80 · Manos al borde.** La de Mauro queda a pocos píxeles del borde izquierdo en "Ayer no había nadie." y la de Nacho se apoya en el pelo de Graciela en "¿Y la primera?". `f0222.png`, `f0705.png`, `z6.png`. Arreglo: gesto más pegado al cuerpo en el primero; la otra mano en el segundo.
13. **43,67-49,80 · Las gotas de sudor de Mauro están fijas y son simétricas:** parecen aros o caravanas. `f0663.png`, `z6.png`. Arreglo: dos o tres, asimétricas, que bajen despacio.
14. **37,53-38,60 · "40 →" queda sin resultado más de medio segundo** y las columnas están quietas: parece un texto cortado. `f0565.png`, `ts.png`, `u2.png`. Arreglo: que la columna empiece a bajar a los 0,2 s y que la flecha entre junto con el 26.
15. **30,00-31,53 · El cartel de Nacho pisa el borde de arriba del celular** y su texto es el más chico de las burbujas. `f0460.png`, `to.png`, `tp.png`. Arreglo: bajar el celular ~40 px o dejar 15 px de aire, y subir el cuerpo ~10 %.
16. **50,00-52,80 · La tarjeta del cierre tapa la máquina casi entera** (queda un rectángulo verde, el respaldo, sin explicación) mientras arriba sobran ~430 px vacíos. `f0780.png`, `h21.png`. Arreglo: subir la cámara del cierre para que Mauro arranque en y~300 y la tarjeta tape solo de la cintura para abajo.

## Portada
Pasa. La cola entera mirando a Leandro llena la mitad de arriba, y "¿Te falta mucho?" y "Lunes, 19:00." se leen de un vistazo a 360 px. El título termina en y~1490 y la firma en ~1600, adentro. El sello queda justo en el límite: su esquina más alta está en y~283 (`zport.png`); con `sello_top` 310px queda cómodo. Sin restos de burbujas. La máquina se ve a medias detrás del texto, pero la torre y el asiento alcanzan.

## La máquina, la cola y quién habla
- La máquina se reconoce como extensión de piernas: torre de pesas, asiento, rodillo sobre los tobillos. Sentados, ni Leandro ni Mauro atraviesan el rodillo (`z1.png`, `z7.png`); el problema es solo al pararse (1).
- La cola se ve y crece bien de P1 a P3.
- Quién habla queda claro por la cola de cada burbuja.

## Sin sonido
Se entiende entero: el chip de día y hora, el encuadre lleno o vacío y las burbujas cuentan la historia. El único punto que se pierde es el clanc (3).

## Qué está bien
- Cuadro 0 en situación, con el rubro enorme y la pregunta ya dicha.
- El corte de la sala llena a la sala vacía ("Ayer no había nadie." → "Martes, 19:00.") es el mejor del reel.
- Los dos "A las tres." repetidos se leen en 0,65 s porque solo cambia la persona.
- El celular es grande y se sigue sin esfuerzo: 40, Lleno, 21:00, "Sos el 9". Las cuentas cierran (8 + 1 = 9; 12 x 1.400 = 16.800; 9 x 1.900 = 17.100).
- Ropa y peinados constantes entre planos; el short de Mauro solo aparece cuando entrena.
- Sin errores de ortografía, sin texto fantasma ni cuadros vacíos en los cortes revisados. No vi ojos cerrados al hablar.
