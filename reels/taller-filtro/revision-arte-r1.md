# taller-filtro · revisión de arte r1 (QA visual independiente, sobre el MP4)

Fuente: `renders/taller-filtro-final.mp4` (47,02 s, 1080x1920, 30 fps). Solo ffmpeg, sin Chrome.
Cuadros en `renders/qa-arte-r1/`: `c/NNNN.jpg` (cada 0,25 s, con el tiempo), `h/hNN.jpg` (hojas de 16 cuadros = 4 s:
hNN = segundos 4·(NN-1) a 4·(NN-1)+3,75), `cuts/c_<t>.jpg` (tiras a 30 fps ±0,2 s de cada corte; `cuts/A|B|C|D.jpg` juntas;
`cuts/manga_6.45-7.45.jpg`), `full/` (cuadros a 1080 `t<seg>.jpg`, montajes `m1`-`m7`, `zm1`), `z/` (recortes de caras,
manos y textos), `portada_m.jpg` (portada + recorte 4:5).

Cortes medidos: 3,14 · 5,55 · 6,42 · 7,66 · 8,94 · 9,68 · 10,28 · 13,59 · 14,93 · 16,93 · 18,81 · 20,0 · 21,17 (cartel) ·
23,33-23,50 (iris) · 26,69 · 28,71 · 30,35 · 31,89 · 33,29 · 35,42 · 40,08 · 41,87 · 42,67 · 44,04. Coinciden con NOTAS-constructor.

**Veredicto: NO se entrega así. 3 ALTA, 8 MEDIA, 10 BAJA.** Lo que más pesa: el brazo de Óscar que entra en su cara en
el plano del cuadro 0 (y otra vez en Q1, 6 s en total), el remate del remate (P6) donde la cabeza de Maxi tapa a Óscar y no
se ve el gesto de volver a poner la caja, y Q5t con la cara de Óscar cortada por los ojos y la burbuja en la boca.

Lo que está bien: cuadro 0 con "TALLERES MECÁNICOS" gigante en verde, chip "Martes, 8:00.", el auto en el elevador y los dos
personajes ya en escena; sin cuadros negros ni pantallas lisas; el iris del cartel siempre muestra la escena; cartel "Un sistema
/ más tarde…" limpio y sin "Scalerics"; la caja vacía (boca navy a cámara, 5,25) se entiende; los primeros planos de "De cajas."
y "Y con algo adentro." funcionan; las interfaces de la parte 2 se leen y los números cierran (4 → 3, mínimo 3, 10 × $ 420 =
$ 4.200, $ 690 → $ 0, "Enviado ✓"); tarjeta de cierre "Comentá REPUESTO / y te mando cómo funciona para tu taller" + línea chica
con "scalerics.com", clara y debajo de la cara. Ortografía de burbujas, rótulos e interfaces correcta (alcanzame, está vacía,
¿ya van los veinte?, ¡Qué surtido tenés, Óscar!, Dejala, Llegó al mínimo, mañana, Comentá, cómo).

## Sospechas del constructor

| Sospecha | Resultado |
|---|---|
| Silla de Walter en primer plano en P5 | **Confirmada** (MEDIA, n.º 8): bulto crema desenfocado abajo a la izquierda 14,3-14,9. |
| Casco tocando el borde en P5 | **Descartada**: la parte de arriba del casco queda a ≥ 150 px del borde en todo el plano. (Hay otro defecto del casco: n.º 14.) |
| Cola de la burbuja sobre la frente de Walter en P4c | **Confirmada** (MEDIA, n.º 6), y peor: Walter está de espaldas a ¾ y la cola le tapa el único ojo que se ve. |
| Burbuja tapando el auto en P1 y auto cortado | **Confirmada** (BAJA, n.º 12): 0,1-1,2 la burbuja tapa el techo; desde 2,0 el push-in deja el auto cortado arriba. |
| Caja aplastada en Q5 ilegible | **Confirmada** (MEDIA, n.º 10). |
| Cara de Óscar cortada en Q5t | **Confirmada** (ALTA, n.º 3). |
| Auto bajado fuera de cuadro en Q4 | **Confirmada** (MEDIA, n.º 9). |
| Pase de caja en P6 tapado | **Confirmada** (ALTA, n.º 2). |
| TALLERES pisando la caja en la portada | **Confirmada** (MEDIA, n.º 11). |

## ALTA

1. **0,0-3,13 (P1) y 23,50-26,68 (Q1, el mismo plano): el brazo izquierdo de Óscar entra en su cara.** La manga navy
   sube recta y se mete en la mejilla (0-1,2) y después en la boca/barba (2,0-3,1), sin mano visible; además hay una mancha
   navy sobre el ojo izquierdo (0-1,2) que parece un parche o un moretón. Es el plano del cuadro 0 y se repite en Q1.
   `z/osc_mano.jpg` (1,0 y 2,5), `z/osc_P1.jpg` (tira 0-3 s), `full/m1.jpg` (1.º y 2.º), `h/h01.jpg`, `h/h07.jpg`.
   Esperaría: la mano con el filtro viejo levantada lejos de la cara (a la altura del pecho o hacia el auto), y la cara limpia.
2. **18,81-19,95 (P6, remate del remate): la cabeza de Maxi tapa la cara de Óscar y no se ve el pase de la caja.** Óscar
   ya tiene la caja al empezar (no se ve que se la saque de la mano a Maxi); a 19,0-19,25 la cabeza de Maxi le tapa media cara
   pegada a la suya y a 19,5 las dos cabezas quedan como una sola masa mientras Óscar, de espaldas, apoya la caja en un estante
   que se ve a medias. El tacho, enorme y cortado, ocupa el cuarto inferior derecho. `full/m4.jpg` (2.º-4.º), `full/t19.25.jpg`,
   `full/t19.5.jpg`, `h/h05.jpg` fila 2, `cuts/c_18.81.jpg`. Esperaría: cámara al costado (o Maxi más a la derecha) con aire
   entre las cabezas, la mano de Óscar sacándole la caja y la caja entrando en el hueco a la vista; el inserto 20,0 está bien.
3. **42,67-44,03 (Q5t): la cara de Óscar cortada por el borde a la altura de los ojos y la burbuja "Ahora se ve lo que
   hay." encima de la nariz y la boca.** Solo se ven media cara de ojos arriba y los cachetes; el resto es la tablet sobre el
   pecho. Es el cierre del callback antes de la tarjeta. `full/t43.0.jpg`, `full/m7.jpg` (2.º y 3.º), `h/h11.jpg` fila 2,
   `cuts/c_42.67.jpg`. Esperaría: cámara más atrás y más baja: cara entera arriba, burbuja al costado de la cabeza (no sobre la
   boca) y la tablet abajo, ≥ 55 % del ancho como ahora.

## MEDIA

4. **5,55-6,41 (P2o, "Imposible."): la mano de Óscar hundida en la mejilla y el brazo verde del elevador que le llega a la
   sien.** Los dedos entran en la cara al lado de la boca; la barra verde del elevador termina justo en el costado de la cabeza
   y se lee como un palo clavado. `z/m_a.jpg` (izq.), `full/t5.8.jpg`, `h/h02.jpg` (5,5-6,25). Esperaría: la mano rascando
   la nuca o fuera de la cara, y la cabeza separada del brazo del elevador (o el brazo fuera de cuadro).
5. **6,71-6,85 (P2k, nudillos): la manga verde termina en el aire, cortada a mitad de cuadro**, un cilindro con la boca
   abierta flotando arriba del rótulo, antes de que el brazo se acomode saliendo por abajo. `cuts/manga_6.45-7.45.jpg`,
   `full/m2.jpg` (1.º). Además la mano señala con el índice (no golpea con los nudillos). Esperaría: el brazo entrando desde el
   borde inferior desde el primer cuadro y el puño dando los toques.
6. **10,28-13,58 (P4c, "Óscar, ¿ya van los veinte?"): Walter de espaldas a ¾, sin cara; la cola de la burbuja le tapa el
   único ojo visible.** Se ve oreja, cachete y nuca; el que habla no tiene expresión durante 3,3 s. Y el contador "Elevador
   parado" (8,94-13,59) nunca tiene al lado el elevador ni el auto arriba: en todo P4 no aparece. `zm1.jpg` (2.º),
   `full/t10.5.jpg`, `full/m3.jpg` (1.º), `h/h03.jpg` fila 2, `h/h04.jpg` fila 1. Esperaría: Walter de frente o ¾ hacia
   cámara, mirando el reloj, burbuja arriba sin tocarlo, y el auto en el elevador visible detrás (o un plano corto del auto
   quieto con la guía del contador).
7. **0,0-1,2 y 23,50-24,70 (P1/Q1, "Son veinte minutos, ¿no?"): Walter también está de espaldas**: lo que se ve de la cara
   es la oreja (parece un ojo cerrado) y un ojo en el borde. En el cuadro 0 el que habla no tiene cara y no se ve el hilo de
   aceite ni el balde. `zm1.jpg` (1.º), `full/t0.0.jpg`. Esperaría: Walter girado a ¾ hacia cámara y el balde con el hilo de
   aceite en cuadro (lo pedía el guion para el cuadro 0).
8. **13,59-14,92 (P5, 9:50): Maxi sin cara y bulto de la silla.** El casco le tapa los ojos: queda una cabeza navy con una
   sonrisa (se ve raro, como sin cara). Desde 14,3 un bulto crema desenfocado (la silla) ocupa ~40 % del ancho abajo a la
   izquierda. La bolsita con el filtro mide ~40 px (4 % del ancho). `z/p5_m.jpg` (1.º-3.º), `full/t14.25.jpg`, `h/h04.jpg`
   fila 2. Esperaría: casco más arriba (ojos a la vista), la silla fuera de cuadro y la bolsita levantada, ≥ 15 % del ancho.
9. **35,42-40,07 (Q4, "¿Ya? ¡Veinte minutos!"): el auto ya abajo y la llave no se ven** (apenas un borde blanco detrás de
   Walter, cortado a la derecha), y es el mismo encuadre fijo 4,7 s seguidos, el plano más largo del reel. `full/t36.0.jpg`,
   `full/m6.jpg` (1.º), `h/h09.jpg` fila 2, `h/h10.jpg`. Esperaría: el auto abajo en cuadro con Walter recibiendo la llave, y
   un cambio de plano o push-in en "¡Qué surtido…!".
10. **41,87-42,66 (Q5): "Maxi aplasta la última caja vacía" no se lee.** La caja pasa a ser una placa blanca plana (42,2-42,4)
    y entra al tacho otra vez con forma de caja (42,55); dura 0,8 s. Además la cabeza de Maxi tapa casi toda la cara de Óscar,
    que queda detrás con la tablet chiquita. `full/m6.jpg` (2.º-4.º), `full/m7.jpg` (1.º), `cuts/c_41.87.jpg`. Esperaría:
    plano más corto de las manos aplastando la caja (que se doble), 1,2 s, y Óscar visible al costado.
11. **Portada `portada.png`: el sello "TALLERES" pisa la caja y el brazo de Maxi**, y en el recorte 4:5 de la grilla (y 285)
    el pelo de Maxi queda cortado por el borde de arriba. `portada_m.jpg`. Esperaría: el sello arriba a la izquierda, sobre las
    estanterías, o la escena un poco más abajo/zoom menor para que la cabeza entre en el 4:5.

## BAJA

12. **0,1-1,2 y 2,0-3,1 (P1/Q1):** la burbuja de Walter tapa el techo del auto y, con el push-in, el auto queda cortado arriba;
    la cola de la burbuja de Óscar toca su frente (2,0-3,1). `full/m1.jpg` (1.º y 2.º).
13. **6,42-7,65 (P2k):** las cajas que se golpean ("FILTRO DE AIRE", "PASTILLAS") quedan cortadas por los bordes ("TRO DE
    AIRE", "PA"). `full/m2.jpg` (1.º y 2.º). Encuadrar las tres etiquetas enteras.
14. **8,94-9,60 (P4a):** el casco de Maxi tiene una astilla blanca dentada en el costado derecho (la visera atraviesa la
    calota). `z/casco_astilla.jpg`, `h/h03.jpg` (9,0).
15. **8,94-9,67 y 9,68-10,27 (P4a/P4b):** mitad inferior vacía (piso liso) detrás de la moto y franja navy lisa abajo del reloj
    (≈ 30 % del alto). `full/t9.0.jpg`, `full/t10.0.jpg`.
16. **10,28-13,58:** el chip dice "9:30." mientras el contador va de 1:10 a 1:30 (8:20 + 1:30 = 9:50). Incoherencia chica;
    frenar el contador en 1:10 o subir el chip.
17. **12,32-13,58:** en "Turno de las 9:30 → 10:00" la flecha es diminuta, se lee como un guion. `z/turno.jpg`.
18. **30,50 y 31,89 (Q2):** "Usado en la orden 1.530" se pone verde sin ningún dedo que lo toque; al corte de 31,89 la misma
    tarjeta salta de tamaño y posición (jump-cut). `cuts/c_30.35.jpg`, `cuts/c_31.89.jpg`.
19. **32,10-32,50 (Q2o):** el índice de Óscar se ve como dos yemas separadas, una encima de la otra. `full/t32.25.jpg`.
20. **15,0-21,0 y 35,4-41,8:** un rectángulo blanco con un punto negro pegado al pecho de Óscar (¿la tablet?) aparece ya en la
    parte 1 y en los primeros planos asoma abajo a la izquierda, cortado. `full/t15.5.jpg`, `full/m4.jpg` (1.º), `full/t36.0.jpg`.
21. **18,83-19,0:** la cola de "Dejala." apunta al encimado de las dos cabezas; no queda claro que habla Óscar. `full/t19.0.jpg`.

## Para la próxima pasada

Después de corregir, mirar de nuevo a 30 fps: 0-3,2 y 23,5-26,7 (brazo de Óscar), 5,5-6,9, 10,2-14,9, 18,8-20,0,
35,4-44,1 y la portada (incluido el recorte 4:5).
