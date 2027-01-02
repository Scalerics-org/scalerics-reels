# gym-no-hay-nadie · revisión de sonido y ritmo, ronda 1 (02-01)

Medido sobre `renders/gym-no-hay-nadie-final.mp4` (15 fps), `mezcla.wav`, los stems y las tomas. Sin Chrome y sin STT: el "oyó" sale de `partes/rec/medidas.tsv`. Nadie escuchó: lo que sigue es medición (nivel, espectro, F0 por armónicos) y cuadros.

**Resultado: 0 ALTA · 6 MEDIA · 9 BAJA.**

## Lo que está bien
- **Mezcla:** -14,0 LUFS, pico real -3,1 dBFS, LRA 10,5, sin clipping.
- **Voz contra resto:** mínimo 16,1 LU en ventanas pareadas (12,1 con los máximos del tramo), mediana 26,2. Ningún tramo de 0,5 s baja de 6 LU. Las 20 líneas entre -11,1 y -12,8 LUFS: parejas.
- **Efectos sin voz:** máximo -30,8 LUFS (42,0 s), 0,2 sobre el techo: sin importancia.
- **"Oyó":** las tomas usadas coinciden con el guion, salvo m19 (MEDIA 2) y "Comenta" por "Comentá" (la "tá" es la sílaba más alta y fuerte de la palabra: es aguda).
- **Burbujas:** entran 0,04 s antes de su voz. El clanc (49,52) cae con las placas (suben 49,2-49,4, bajan a ~49,5); el toque (29,46), "Reservado" (29,68), los pasos de Walter y de Mauro y las barras, en sincronía.
- **Cortes de música:** donde los pide el guion: giro de cabezas (12,73), todo P4, el silencio de la máquina (32,8-34,9), "Nadie." (42,47) y desde 47,1 hasta el cierre.
- **Pausas:** 0,82 s antes de "Ayer no había nadie.", 0,60 s antes de "Ahora.", 0,88 s antes de "Dice que pases.", 0,80 s antes de "Es la misma.".
- **Cierre:** 2,96 s; la voz termina 0,36 s antes del final.

### Las dos preguntas pedidas
- **"¿La última?" (n3, 2,48-3,28): sube, pero NO termina arriba.** "La" en 132-150 Hz, sube en "úl" (182 → 282), aguanta en "ti" (310-296) y en "ma" se desploma: 285 → 237 → 164 → 115 Hz. Ver MEDIA 1.
- **"La última." baja, las dos.** l2 (Leandro): 134 → 75 Hz, parejo. m17 (Mauro, 45,15): sube a 172 Hz en "úl" y cae a 77. Son afirmaciones claras.

## MEDIA
1. **3,05-3,25 · "¿La última?" cae 1,3 octavas en la última sílaba.** El pico (310 Hz contra 134 de Leandro) la separa bien de la afirmación, y la suba con caída final existe en la pregunta rioplatense, pero el chiste vive de esa diferencia y el final en 115 Hz la debilita. Las cuatro tomas caen al final (a: 88 Hz, b: 92, c: 90, d: 113): la d es la mejor de las que hay. **Arreglo:** primero, sin regenerar, cortar la cola de n3 en ~0,60 s con fundido de 40 ms (quedan "ti" y el arranque de "ma" arriba de 230 Hz) y comprobar que la "ma" siga entera; si queda mocha, regenerar 2 tomas y elegir por F0 (última sílaba ≥ 200 Hz). No cambiar el texto: rompe el juego.
2. **47,87-48,15 · "Es la misma.": la "s" de "Es" no está y la palabra arranca en falsete.** Es el remate final. "E" va en 265-279 Hz (Mauro dice el resto entre 75 y 240) y de 47,97 a 48,07 no hay fricción: por encima de 4,5 kHz queda en -44/-50 dB. El STT oyó "la misma" en la toma a (la usada) e "y la misma" en la b. El final sí cae bien (258 → 98 → 76 Hz). **Arreglo:** regenerar solo la 19 pidiendo "Es… la misma", grave, despacio, con la "s" marcada; elegir por F0 (arranque ≤ 180 Hz) y por la fricción de la "s". La burbuja lo cubre: no frena.
3. **15,1-16,75 · el rótulo de la plata: cuadro congelado y casi mudo.** Entra entero de una y después no cambia nada durante 1,65 s (diferencia entre cuadros 0,0-0,1 desde 15,67 hasta 16,27), con solo el tubo de luz en -42/-46 dB. Entre "nadie." (14,50) y Walter (17,16) hay 2,7 s sin voz: es donde más se cae la parte 1, justo en el dato que duele. **Arreglo:** que las líneas entren de a una, cada una con su golpe ("Este año se fueron 9:" 14,96 · "«está siempre lleno»" 15,35 · "$ 17.100" 15,8 con el golpe más fuerte · "menos por mes" 16,1), sin alargar el plano.
4. **19,62-19,82 · "Ahora." no tiene aire.** Es el segundo remate: la voz termina en 19,62, se corta a los 0,12 s y a los 0,20 s ya se oye "No le digas a nadie.". La burbuja dura 0,64 s. Pisa la risa. **Arreglo:** `T.p4d = fin(m12) + 0.45` (+0,33 s). Se compensa con 0,3 s de la tablet (BAJA 1).
5. **49,50-49,84 · el clanc final casi no se oye.** El último gag queda en -34 LUFS (pico corto -29 dB), 22 LU debajo de la voz que termina antes y de la que entra 0,35 s después; además las piernas se mueven poco, así que el sonido es el que tiene que contarlo. **Arreglo:** subir `fierro` 3 dB (queda en -31, el techo), sumarle un roce bajo de placas mientras suben (49,22-49,40) y `T.c = T.rep + 0.8` (+0,18 s) para que respire.
6. **14,43-14,50 · "nadie." ("Ayer no había nadie.") termina cortada.** La toma 10-b se acaba con la vocal todavía en -25 dB: en el mp4 pasa de -23 a -52 dB en 0,05 s. Las demás voces se apagan solas hasta -50 o menos. El tono ya había bajado (75 Hz), así que la palabra está completa; lo que se nota es el tajo, y está en el remate de P3, sin música que lo tape. **Arreglo:** fundido de salida de 0,09 s solo en m10; y 0,15 s más antes del corte a P4 (hoy 0,36).

## BAJA
1. **35,93-42,57 · 6,6 s sin voz** (se para, dos tablets, Mauro entra). Hay cambio cada ~2 s y música en -32, pero de 40,2 a 41,6 "$ 16.800" queda quieto 1,4 s. Recortar 0,3 s de Q3b.
2. **47,52-47,62 · el fondo se cae a -76 dB durante 0,1 s** en la pausa antes de "Es la misma.": es la costura del bucle de `aire` (`calle-tramo.wav` desde 6,0). Alrededor ya está en -50/-55, por eso no es MEDIA. Mover el `desde` o encadenar dos tramos con 0,2 s de solape.
3. **43,66-49,84 · Q4b tiene cinco personas y ningún murmullo**, mientras P1b, P2 y P3 sí: la sala llena suena vacía. Sumar `murmullo(T.q4b, fin("n18"), -47)` y cortarlo con la música.
4. **7,70-8,07 y 8,07-9,39 · los dos cortes repetidos duran 0,64 s con dos burbujas cada uno** (7 + 3 palabras). La pregunta ya se conoce y el ritmo es el chiste, pero la primera vez va justo: P2s a 0,75 s y P2g como está.
5. **10,70-10,95 · "¿A vos también te dijo?" cae en "dijo"** (192 → 80 Hz; el pico de 307-317 está antes). Suena más a comprobación que a pregunta; por el sentido funciona. Si se toca, la toma b ya medida termina en 124 Hz.
6. **3,34-3,51 · "Yo.": burbuja y mano entran 0,17 s antes de que se oiga la "y"** (la toma trae 0,10 s casi mudos adelante, con un restito a los 0,02 s). Recortar esos 0,10 s de s4.
7. **6,88, 8,0 y 19,84 · m7 trae un resto de 10 ms (-37 dB) antes de la "N"**, separado por un hueco de 20 ms. En 19,84 no hay música que lo tape. Silenciar los primeros 0,055 s de m7.
8. **36,1-36,7 · Leandro se para y da un paso al costado sin pisadas.** Dos `paso` a -42 en 36,35 y 36,6.
9. **9,39-14,86 (5,5 s), 14,86-19,74 (4,9 s) y 43,66-47,1 · planos fijos de más de 3 s.** Es el encuadre repetido que pide el guion y las burbujas cambian cada 1-1,5 s, así que no se cae (salvo MEDIA 3). Un push-in del 2-3 % en P3 desde "Que no le dijera a nadie." ayudaría al giro de cabezas.

Límite: conviene que alguien oiga 2,4-3,4 y 46,0-49,9 antes de publicar.
