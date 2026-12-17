# ferreteria-google · revisión de arte r3 (QA visual independiente)

MP4 revisado: `renders/ferreteria-google-final.mp4` (1080x1920, 44,90 s). Cuadros cada 0,25 s en
`renders/qa-arte-r3/f/NNN.png` (NNN = segundo × 4 + 1) y hojas `renders/qa-arte-r3/h/hoja-XX.png` (12 cuadros = 3 s,
el rótulo amarillo es el segundo). Tiras a 30 fps desde 0,3 s antes de cada corte en `renders/qa-arte-r3/c/c-<seg>.png`
(9x2, el número es el cuadro desde el inicio de la tira), agrupadas de a tres en `c/par-N.png`. Recortes en
`renders/qa-arte-r3/z/`. Cortes (scdet): 1,2 · 2,4 · 4,47 · 7,23 · 8,1 · 9,3 · 10,13 · 11,6 · 12,03 · 13,6 · 15,0 ·
17,83 · 19,07 · 21,4 · 24,37 · 26,67 · 28,73 · 33,4 · 34,3 · 36,07 · 37,03 · 37,9 · 38,73 · 40,4 · 41,87.

## Defectos

1. **34,3-36,07 s · MEDIA · "Linda bolsa.": Gustavo cortado por el borde derecho.** En todo el plano cerrado de Q3 se
   le ve media cara: el ojo derecho, la nariz y la boca que habla quedan en el borde o afuera. La mano que agarra la
   manija aparece sola detrás de la bolsa, al lado de la oreja, sin brazo visible, y la bolsa apenas se separa del
   mostrador (no se lee "la levanta, orgulloso"). Hay que reencuadrar: correr la cámara o la bolsa a la izquierda para
   que Gustavo entre entero. Cuadros: `z/35.5-mano.png`, `z/q3.png` (centro y derecha), `c/par-6.png` (filas 2-3),
   `h/hoja-11.png` (34,25-35,75).
2. **24,37-25,75 s · MEDIA · el globo "Chau, horario de papá." tapa el título del inserto.** El globo queda encima
   de "Tu ficha en el buscador" y deja la mitad de las letras tapadas durante ≈ 1,4 s: texto encimado sobre texto. Hay que
   bajar la tablet o subir el globo. Cuadros: `z/q.png` (izquierda), `h/hoja-08.png` (24,5-25,5), `c/par-4.png` (fila 6).
3. **10,13-11,6 s y 33,4-34,3 s · MEDIA · planos generales del mostrador todavía chicos** (r2 #6, sigue). En P4 Gustavo
   ocupa ≈ 10 % del alto y el 35 % de abajo es frente navy liso; el globo "Gustavo, ¿tenés teflón?" entra en ≈ 10,35
   cuando Rulo todavía no está en cuadro, y Rulo queda todo el plano cortado por el borde derecho, con la cara detrás del
   globo. En Q3 Gustavo es igual de chico y entre 33,7 y 34,2 Rulo, de espaldas, lo tapa por completo; la bolsa navy y
   una caja asoman cortadas en el borde izquierdo. Cuadros: `z/a.png` (derecha, 10,75), `z/b.png` (izquierda, 11,2),
   `c/par-2.png` (filas 2-3), `z/q3.png` (izquierda, 33,75), `c/par-5.png` (fila 6), `c/par-6.png` (fila 1).
4. **11,0-11,6 s y 33,5-34,3 s · BAJA · Rulo de espaldas: coronilla pelada con un anillo de rulos que parece casquete,
   y los tiradores blancos como manguera** (r2 #1 parte y #13). Cuadros: `z/b.png` (izquierda), `z/q3.png` (izquierda).
5. **32,0-33,4 s · BAJA · chat con ≈ 35 % de abajo vacío** entre "Te lo separo." y "Mensaje" (r2 #9; mejoró con los
   textos más grandes). Cuadros: `h/hoja-10.png` (32,0-32,75), `h/hoja-11.png` (33,0-33,25).
6. **15,0-18,9 s y 38,73-40,4 s · BAJA · globos con la cola sobre el pelo** ("Hace once años…", "Avisale a la señora.",
   "Duerme hasta las diez."; r2 #10). Cuadros: `h/hoja-05.png`, `h/hoja-06.png`, `h/hoja-13.png`.
7. **9,3-10,13 s · BAJA · pizarrón cortado por el borde derecho en P3** ("AB / 7:"); el resto del plano ya está lleno.
   Cuadro: `h/hoja-03.png` (9,25-10,0).

Sin hallazgos en: texto fantasma, texturas negras o vacías, motas, geometría que atraviese personajes (la tablet de Q1 ya
no atraviesa la mano), ojos cerrados mientras hablan (los cierres de ojos de 8,7 y 19,2 son guion/parpadeo en pausa),
saltos de continuidad entre cortes (la bolsa roja aparece apoyada en el corte a 11,6, sin salto dentro del plano),
transiciones con agujero negro, ortografía (m'hijo, teflón, señora, ¿quién…?, ferretería, corralón, Página agregada,
Escribinos, Comentá). Textos de interfaz, rótulos y tarjeta de cierre ≥ 36 px.

## Estado de los puntos de r2
| r2 | estado |
|---|---|
| 1 giro de 180° y bolsa roja que salta (MEDIA-ALTA) | **Resuelto.** Rulo entra ya caminando, sin giro; la bolsa aparece apoyada en el corte al contraplano (11,6). Queda la coronilla de espaldas (4, baja). |
| 2 globo de la señora apunta a Rulo | **Resuelto.** Abajo, con encabezado "Por el altavoz:" y la cola al celular (5,25-7,2). |
| 3 globo de la señora sobre Susana | **Resuelto.** Abajo, sobre el cuerpo, con el encabezado (7,23-8,1). |
| 4 bloque navy que atraviesa la mano | **Resuelto.** Tablet de 3/4 en el atril, se ve la pantalla (`z/b.png` derecha). |
| 5 mano que no agarra la bolsa | **Parcial.** La mano agarra la manija y los flexibles quedan lejos de la cara, pero Gustavo quedó cortado por el borde y la bolsa casi no sube (1, MEDIA). |
| 6 generales del mostrador chicos | **Sigue** (3, MEDIA). El globo ya no tapa el pizarrón. |
| 7 P3 con media pantalla vacía | **Resuelto** (rótulos sobre el mostrador, sin franja vacía, sin parpadeo largo). Queda el pizarrón cortado (7, baja). |
| 8 living con pared vacía | **Resuelto.** Reloj 7:55, rótulo entre reloj y fijo, taza adentro. |
| 9 chat vacío abajo | Mejoró; sigue baja (5). |
| 10 globos sobre el pelo | Sigue, baja (6). |
| 11 "MATE / GUS" cortado | **Resuelto.** |
| 12 caño del cuadro 0 | **Resuelto** (el caño gris bajo la mano se ve en 0,0; `z/a.png` izquierda). |
| 13 tiradores como manguera | Sigue, baja (4). |
| 14 cartel primer cuadro vacío | **Resuelto** ("Una página" desde el primer cuadro verde). |
| 15 tablet que se aleja con franja | **Resuelto** (corte directo a la obra en 26,67). |
| 16 codo de Tito / obra lisa | **Resuelto** (brazos al costado, pileta y balde visibles). |
| 17 portada | **Resuelto.** Gustavo llena la mitad de arriba, gancho y wordmark entre y 285 y 1635, tilde de la Ñ separada (`z/portada.png`). |

## Veredicto
No hay defectos de gravedad ALTA. Quedan 3 MEDIA (1: Gustavo cortado en "Linda bolsa."; 2: globo encima del título de
la tablet; 3: generales del mostrador chicos con Rulo cortado). Con la vara "ningún alto ni medio", **todavía no se
entrega**: 1 y 2 son de encuadre y se arreglan rápido (correr cámara/bolsa en Q3l; bajar la tablet o subir el globo en
Q1); 3 es el pendiente desde r1. Los bajos (4-7) no frenan.
