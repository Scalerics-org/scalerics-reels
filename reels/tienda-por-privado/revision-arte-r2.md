# Revisión de arte · ronda 2 · tienda-por-privado

MP4 revisado: `renders/tienda-por-privado-final.mp4` (1080x1920, 15 fps, 53,0 s, 795 cuadros) y `portada.png`. Cuadros cada 0,25 s de todo el reel, 4 cuadros alrededor de 24 cortes, tiras seguidas (entradas por la tela, giro de la etiqueta, mano de Walter, tirón de Mica, pausa final) y ampliaciones.
Rutas relativas a `renders/rev/arte2/`. `fNNNN.jpg` = cuadro completo (segundo = (NNNN - 1) / 15); `hNN.jpg` = hojas cada 0,25 s (NN x 3 = segundo inicial); `cN.jpg` = cortes; `tN.jpg` = tiras; `zN.jpg` = ampliaciones.

**Conteo: 1 ALTA · 5 MEDIA · 10 BAJA.** No se entrega hasta corregir la ALTA (es un cambio de una pose).

## ALTA
1. **30,41-31,2 · La mano de Paola atraviesa la etiqueta "Precio por privado".** El puño verde asoma como una barra encima de la "d" y la "o", la mano sale partida por el borde del cartón y la tapa de la mesa le corta la manga. Son 12 cuadros quietos, en la apertura de la escena que repite P1, sobre el texto que hay que leer. `f0459.jpg`, `z3.jpg` (arriba, centro), `z2.jpg` (arriba, centro), `t3.jpg`.
   Arreglo: en `posePaola`, Q2, que el brazo derecho no arranque en `BRAZOS.costado`: mano sobre la panza, `manoD = [-0.1, 0.27, 0.3]` con `CODO_D`, hasta `T.gira - 0.28`, y de ahí al borde de la etiqueta (el `L3` de Q2 tiene que salir de esa misma posición, no de `[-0.27, 0, 0.14]`). Al soltar, volver a la panza.

## MEDIA
2. **41,84-47,3 · Q4 sigue amontonado (r1-7, a medias).** Ahora se ven las cuatro caras, pero las cabezas forman una tira sin aire:
   - Paola le tapa a Walter el ojo derecho, y Graciela le tapa a Mica la oreja y parte del pelo; con Graciela girada, el lente le pisa el ojo (46,0-46,13).
   - Graciela y Paola quedan nariz con nariz; en la mirada a Walter (46,27-46,53) el lente se apoya en la cara de Paola, y se lee que la mira a ella.
   `f0640.jpg`, `f0691.jpg`, `f0697.jpg`, `z2.jpg`, `z3.jpg` (abajo, centro), `t7.jpg`.
   No se arregla solo con posiciones: cada cabeza mide unos 290-305 px y cuatro piden ~1.200 de 1.080. Propuesta abajo.
3. **11,18-11,74 y 13,96-15,98 · En la fila, las tres de atrás están justo detrás de las de adelante.** De ellas se ve poco más que el pelo. La rubia de atrás no muestra la cara en ningún momento, ni cuando se van cuatro: se la tapa el de rulos que se queda. Además, la primera de la izquierda y la última de la derecha quedan al ras del borde. `c1.jpg`, `f0212.jpg`, `f0240.jpg`, `z1.jpg`. Propuesta abajo.
4. **10,8-11,18 · La mano de Paola se hunde en el hombro de Graciela.** El brazo ya queda abajo hasta "Te lo digo…" (bien), pero al terminar de correr la tela pasa al gesto de invitar y choca: le asoman las yemas a través de la manga, como una mancha de piel. Es el último medio segundo del plano. `f0166.jpg`, `z3.jpg` (abajo, izquierda), `t2.jpg` (tercera y cuarta fila).
   Arreglo: en P2, `pr.suelta = 0` siempre (la mano se queda en la tela corrida) o bajar el brazo al costado desde `T.ab2 + 0.4`.
5. **12,26-13,23 · El segundo cliente del oído tiene las cejas encima del pelo.** Es el mismo defecto que tenía la rubia en r1: el casquete llega a los ojos, las cejas están apoyadas en él y el jopo es una placa suelta. Plano cercano de 1 s. En el primero (11,74-12,2) las cejas también se montan sobre los rulos, más disimulado. `f0190.jpg`, `f0181.jpg`, `z1.jpg`.
   Arreglo: para `EXTRAS[2]` y `EXTRAS[4]`, subir el casquete ~12 % (rotarlo hacia atrás) y dejar las cejas en la piel con `cejas.alto` más bajo.
6. **Portada · El dedo de Paola toca la nariz.** La punta termina en la base de la nariz y no cruza los labios: en miniatura puede leerse como dedo en la nariz. El resto de la portada quedó bien. `../../../portada.png`, `z3.jpg` (arriba, izquierda).
   Arreglo: bajar mano y dedo ~35 px y correrlos ~25 px a la izquierda, con la punta apenas por encima del labio superior y aire hasta la nariz. Inclinación de 8-10°, menos que ahora.

## Propuesta para Q4 (defecto 2)
El encuadre madre a z 0,34-0,64 abarca 2,24-2,38 m de ancho y las cabezas miden ~0,6 m. Conviene no tener a los cuatro quietos 5,5 s:
- **Q4a, plano nuevo, 41,84 a `T.pau` (45,86): Graciela y Paola solas.** Cámara `[0.1, 1.5, 3.95, 0.1, 1.42, 0.5, 42]`, parecida a `CAM_Q2B`. Walter y Mica con `visible = false`. Paola `{ x: -0.24, z: 0.64 }`, Graciela x 0,44 (sacar el `- 0.1`). Las caras crecen ~35 % y se lee la caja.
- **En `T.pau` (la música se corta), corte al encuadre madre:** ahí aparecen Walter y Mica, mirando. El remate mejora: el público se descubre en el silencio, y "Te lo digo por privado" sigue en el mismo encuadre de P1. Los cuatro juntos quedan solo ~1,5 s.
- **Posiciones en el encuadre madre:** Walter `(-0.84, 0.30)`, Paola `(-0.24, 0.64)`, Graciela `(0.40, 0.52)`, Mica `(1.02, 0.30)`. Centros aproximados: x 127, 390, 732 y 968 px. Graciela y Paola quedan a ~340 px, sin tocarse; los de atrás todavía se pisan un poco, aceptable en 1,5 s.
- **Miradas:** a Mica, giro 0,55 en vez de 0,75 (el lente no le llega al ojo). A Walter, pasar por encima de Paola: Paola se inclina o baja la cabeza ~8 cm durante `b`, o Graciela solo mueve los ojos (`o = -1`, giro -0,1).
- **Si no se quiere un plano nuevo:** sacar a Mica hasta `T.ab5 + 0.5` y que entre desde la derecha (x 1,6 a 0,95 en 0,35 s). Quedan tres: Walter `(-0.78, 0.34)`, Paola `(-0.09, 0.64)`, Graciela `(0.56, 0.52)`, centros cada ~308 px, sin pisarse. Se pierde la mirada a Mica. Hay que comprobar que la mano de Graciela llegue a la tela.

## Propuesta para la fila (defecto 3)
- **Atrás en los huecos de adelante:** `FILA = [[0.18, 0.6], [-0.48, 0.6], [-1.16, 0.6], [-1.21, 1.95], [-0.71, 1.9], [-0.2, 1.9], [0.31, 1.84], [0.81, 1.9]]`. Centros: atrás ~235, 450 y 660 px; adelante ~140, 340, 540, 740 y 940 px. Nadie toca el borde.
- **Cámara más alta:** y 3,5 a 4,0 en `CAM_FILA`, mirando al mismo punto, para separar las hileras. Revisar que las cabezas de atrás no suban hasta el rótulo.
- **Que se vaya toda la hilera de adelante:** `VAN = { 3: 0, 4: 0.12, 5: 0.24, 7: 0.1, 6: 0.5 }`. Quedan los tres de atrás, con la cara a la vista, y "se van" se entiende mejor.

Posiciones calculadas con la cámara del código; no las rendericé.

## BAJA
7. **33,93-34,3 · Walter destapa la boca al girar.** El gesto ahora se entiende (33,67-33,87, boca cubierta), pero al mirar a los lados la boca asoma por un costado y a 34,13 la mano queda debajo. `t4.jpg`. Arreglo: mientras se tapa, mirar solo con los ojos (giro ±0,1) y bajar la mano recién a 34,2.
8. **30,41-31,8 y 37,24-39,1 · La etiqueta de la mesa queda al ras del borde izquierdo.** El marco se corta; la "p" de "por" y el "$" tocan x 0. `f0459.jpg`, `f0570.jpg`, `z3.jpg`. Arreglo: mesa 6-8 cm a la derecha en Q2 y Q3, o etiqueta al 88 %.
9. **31,67-31,87 · El antebrazo tapa el número recién girado:** se lee "$ 1.5". Ya no atraviesa. `t3.jpg`. El inserto lo muestra entero enseguida. Arreglo: soltar 0,1 s antes.
10. **7,07-11,13 · Walter y Graciela se rozan las caras en P2** (ojo contra lente). `t2.jpg`. Arreglo: Walter a x -0,66, Graciela a 0,04.
11. **25,5-26,33 · A Graciela los anteojos le tapan las comisuras de la boca** mientras dice "¿Cuánto sale?". `f0386.jpg`, `z2.jpg`. Arreglo: `asiente` de 0,24 a 0,12 y bajar más los ojos.
12. **3,2-7,0 y 11,74-13,9 · La mano que susurra está debajo del mentón**, con los dedos grises. No tapa ni acompaña la boca. `f0060.jpg`, `z1.jpg`. Arreglo: subirla ~5 cm, al costado de la boca, y aclarar los dedos.
13. **11,2-14,3 · Primera de la fila: la tela blanca asoma en puntas por la campera navy**, en el cuello y el ruedo. `f0172.jpg`, `f0212.jpg`, `z3.jpg` (arriba, derecha). Arreglo: achicar la remera un 3 % o cerrar la campera.
14. **Toda la parte 1 · "por privado" toca el marco derecho de la etiqueta.** `f0001.jpg`, `z1.jpg`. Arreglo: texto al 90 %.
15. **26,8-28,15 · "¡Ah, lo dice!" sigue sin cola y arriba de todo** (y ~175-365), tapando "Casa Pao". `h09.jpg`. Ahora el rótulo ocupa la franja de abajo; alcanza con bajar todo el conjunto ~70 px.
16. **51,3-53,0 · Entre las dos tarjetas del cierre asoman pedacitos del pantalón.** `h17.jpg`. Arreglo: juntar las tarjetas o separarlas 40 px.

## Estado de la ronda 1
| r1 | Estado |
|---|---|
| 1 patilla de Graciela | Arreglado |
| 2 pierna en el sillón | Arreglado (encuadre a la cintura) |
| 3 mano de Walter | Mejoró: queda BAJA (7) |
| 4 cuello de Walter | Arreglado |
| 5 brazo y etiqueta | El giro, arreglado. Antes del giro la mano la atraviesa: ALTA (1) |
| 6 cejas de la rubia | Ya no está en ese plano; el defecto pasó a otro cliente: MEDIA (5) |
| 7 Q4 | A medias: MEDIA (2) |
| 8 mano en el hombro | A medias: bien hasta 10,7, atraviesa al final: MEDIA (4) |
| 9 rótulo y fila | Rótulo y salida, arreglados. Caras de atrás tapadas: MEDIA (3) |
| 10 portada | Marco, hombro y boca, arreglados. Dedo: MEDIA (6) |
| 11 "¡Ah, lo dice!" | Igual: BAJA (15) |
| 12 pelo de la clienta | Arreglado |
| 13 brazo de Mica | Arreglado |
| 14 mano de Mica en la tela | Arreglado |
| 15 giro de Paola | Son 2-3 cuadros a 15 fps; mirarlo a 30 |
| 16 aire arriba en los oídos | Mejoró, aceptable |
| 17 pelo del canoso | Ya no está en ese plano |
| 18 sonrisa del cierre | Arreglado |
| 19 textos del cierre | Arreglado |
| 20 nombres detrás de la tablet | Arreglado |
| 21 letrero cortado en Q3b | Arreglado |

## Lo que está bien
- Los 24 cortes, sin cuadros vacíos, texto fantasma ni subtítulos adelantados.
- El encuadre madre calza entre P1, P2, P4, Q2, Q3 y Q4; los zapatos se leen las tres veces.
- Celular, etiqueta en primer plano, tablet, cartel verde y cierre: grandes y legibles. El rótulo "$ 14.310" ahora se lee limpio.
- El final (48,5-50,1), Walter y Mica con la oreja en la tela: lo mejor del reel.
- Portada: todos los textos entran en y 285-1635, salvo la firma "SCALERICS" (y ~1657).

## No comprobado
- Movimientos a 30 fps (giro de Paola, entradas por la tela, tirón de Mica).
- Sonido, sincronía de labios y datos: no es de este rol.
