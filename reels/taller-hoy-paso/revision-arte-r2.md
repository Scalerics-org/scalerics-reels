# Revisión arte · ronda 2 · taller-hoy-paso

Mirado: MP4 de 15 fps (794 cuadros, 52,93 s) cada 0,25 s, 7 cuadros alrededor de 44 cortes y cambios de `tiempos3d.js`, zooms y portada.
Cuadros en `renders/qa-arte-r2/`: `all/NNNN.jpg` (NNNN = segundo x 15) · hojas `h00..h14.png` · cortes `c1..c11.png` · zooms `z1..z3.png`.

**Veredicto: 0 ALTAS, 6 MEDIAS, 10 BAJAS.** Se puede publicar; antes del render a 30 fps conviene arreglar las medias 1 a 4, que son chicas.

## Defectos de la r1
| # r1 | Estado | Nota |
|---|---|---|
| 1 Walter cabeza suelta en el auto | resuelto | cuello, hombro y antebrazo apoyado |
| 2 no se ve a Walter irse | resuelto | sale por la derecha; vereda vacía en P1 y P2 |
| 3 encuadre madre | a medias | personajes casi enteros y capó en diagonal; todavía ocupa cerca del 15-25 % de abajo, y arriba sigue la fachada |
| 4 Graciela tapada en "¡Mañana paso!" | resuelto | |
| 5 amontonamiento en P3 | a medias | cara de Walter limpia 9,27-9,6; ver M2 |
| 6 bocas de perfil | a medias | Walter, Óscar y Maxi bien; Graciela, ver M3 |
| 7 Óscar de perfil al hablar | resuelto | en "¡Walter!" y "Cuando pase Walter." se le ve la boca |
| 8 auto de Graciela | resuelto | trompa, faros y patente ~1,3 s; nadie al volante (B7) |
| 9 lugar vacío | resuelto | |
| 10 arriba pegado (0-1,5) | a medias | sin chip ni pelo tapado; ver M4 |
| 11 cortados en P5/P5w | a medias | P5 bien; P5w, ver B4 |
| 12 dos mates | resuelto | |
| 13 portada | a medias | ver M6 |
| 14 chip de diciembre sobre la planta | no | B2 |
| 15 rótulos de plata pegados | resuelto | |
| 16 giro de Graciela en 2-3 cuadros | no | 16,73-16,87; B3 |
| 17 rótulo sobre la base de la tablet | a medias | B5 |
| 18 tablet chica | resuelto | |
| 19 textos de borde a borde en el celular | resuelto | |
| 20 aviso en el celular de Walter | resuelto | globito "Mensaje del taller" |
| 21 cierre sin hombros | resuelto | cuerpo entero |
| 22 cartel alto y chico | a medias | sigue un poco alto; no molesta |

## ALTAS
Ninguna.

## MEDIAS
1. **16,73-16,80 y 48,13-49,00 · la patilla de los anteojos le sale a Graciela por la nuca.** De perfil es una varilla negra que asoma por detrás de la cabeza, sin unión con el aro. En 48,13-49,00 está quieta y al centro casi 1 s. También asoma en 10,3-10,73, 19,4-21,53 y 46,73. Sugerencia: acortar la patilla para que termine en la oreja, o esconderla. (`all/0251.jpg`, `all/0724.jpg`, `z2.png`, `z3.png`)
2. **Manos en la nariz de Óscar.** La palma de Graciela le toca la nariz en 10,53-10,73, quieta. De paso: la mano de Walter en 9,40-9,53 y 31,27-31,47 (sale de atrás de la cabeza), y la de Graciela en 46,73-47,00. Sugerencia: en P3 cerrar el codo de ella o correrla ~60 px a la derecha; en las otras, levantar la mano cuando ya pasó a Óscar. (`all/0161.jpg`, `z1.png`, `c3.png`, `c7.png`)
3. **19,40-21,53 · boca de Graciela de perfil.** Queda un pedacito rojo en el borde de la cara, con una mota separada debajo del aro: parece una mancha, 2 s en primer plano. Sugerencia: girarle la cabeza 15-20° hacia cámara. (`all/0300.jpg`, `z2.png`)
4. **0-1,5 · "¡Walter!" y "¡Tu auto está pronto!" pegadas al cartel del rubro.** El borde de abajo del cartel toca el de la burbuja. Es el cuadro 0. Sugerencia: subir el cartel ~20 px o bajar la burbuja, con 16-20 px de aire. (`all/0004.jpg`, `z1.png`)
5. **45,27-46,07 · la burbuja le tapa el pelo y la frente a Walter en el remate.** Al sumar "Es prolijo." crece hacia abajo y la cola cae entre las cejas. Sugerencia: que crezca hacia arriba, con la base fija (hay fachada libre). (`all/0682.jpg`, `z2.png`)
6. **Portada.** Mejoró: las dos caras, la llave y el saludo se leen. Queda: a) "¡HOY PASO!" usa el 65 % del ancho, con hueco a la derecha y todo navy desde y 1700; b) la punta de la llave sale hacia arriba, oscura sobre azul oscuro, y se pierde. Sugerencia: agrandar "¡HOY PASO!" hasta ~940 px y aclarar la llave. (`portada.png`)

## BAJAS
1. **Cubierta colgada contra chips y burbujas.** El chip de noviembre (6,13-10,73) y el de "10:00." (24,8-27,6) la pisan; "Y pasó." (3,4-4,2) y "¡Hoy paso!" (1,87, 5,0, 31,4) la tocan; "¿A qué hora?" (48,8-49,87) le tapa la mitad. Subirla y correrla ~80 px a la derecha, o sacarla de los planos con chip. (`c2.png`, `c11.png`)
2. **10,8-12,87** · el chip "Martes 8 de diciembre." cruza la planta y las hojas asoman por arriba. (`h03.png`)
3. **16,73-16,87** · Graciela pasa de perfil a frente en 2 cuadros, y la cola salta de la derecha al centro. Señala siempre a ella. Arrancar el plano ya de tres cuartos. (`c4.png`)
4. **20,0-21,53** · el push-in corta la nuca de Walter y el pelo de Graciela en los bordes. (`c5.png`)
5. **35,0-36,73** · "Al que no vino, le vuelve a escribir solo" pega con la base de la tablet, y queda una franja negra abajo. Bajarlo 24 px. (`c8.png`)
6. **6,13-10,73** · la planta tapa el pecho de Óscar, no la cara ni la boca. Se acepta: es el paso del tiempo. Correrla 60 px a la izquierda si se toca el plano.
7. **40,4-42,33** · Óscar le tapa media cara a Graciela, y el auto entra sin nadie al volante mientras ella está parada al lado. (`z3.png`)
8. **47,47-48,07** · "¡Mañana paso!" queda a unos 25-30 px de los bordes, y Graciela llega con los lentes cortados por la derecha. (`c11.png`)
9. **31,27-32,2** · Walter todavía no salió de cuadro cuando corta (mano y pie adentro). En P1 y P2 sale entero. (`c7.png`)
10. **49,93-52,93** · en el cierre el rótulo de abajo se encima con las manos de Óscar. Pared lisa arriba, sin hueco grave. (`h13.png`)

## Puntos pedidos por el coordinador
- **Colas:** "¡Hoy paso!" (1,87-2,07, 4,93-5,2, 9,33-9,53) apunta a Walter en las tres, y se va cuando él sale. "¿¡Dos meses, Óscar!?" apunta a Graciela. "¿A qué hora?" no tiene cola: la dicen Óscar y Maxi a la vez y se entiende por las bocas.
- **Cubierta:** B1. · **"¡Walter!" pegada al rubro:** confirmado (M4). · **Planta:** B6. · **Cierre con hueco:** no. · **Portada:** M6.

## Sin defectos
Ortografía de burbujas, chips y pantallas; secuencia del celular; tablets; transición del cartel; sin texto fantasma ni cuadros vacíos.
El MP4 es de 15 fps: volver a mirar los cortes en el de 30.
