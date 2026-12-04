# vete-historia · revisión de arte r2 (QA visual independiente sobre renders/vete-historia-final.mp4, 42,9 s)

Material en `renders/qa-arte-r2/`: cuadros cada 0,25 s (`f/f001.png` = 0,00 s, fNNN = (N-1)·0,25 s), hojas 8x3
(`hoja0.png` = 0-5,75 s … `hoja7.png` = 42-42,9), cuadros enteros `full/t<seg>.png`, pares a media escala
`p_<a>_<b>.png`, recortes `z_*.png`, y cuadro por cuadro a 30 fps ±0,3 s en los 23 cortes detectados (scene > 0,2:
1,57 · 2,97 · 3,77 · 5,8 · 6,67 · 8,07 · 10,67 · 12,67 · 13,77 · 14,47 · 16,0 · 16,7 · 19,97 · 22,3 · 23,83 · 24,5 · 25,33 ·
29,0 · 30,03 · 31,03 · 33,67 · 36,07 · 39,43) en `cortes/c_<seg>.png`, agrupados en `cortes/v_a.png` … `v_h.png`;
el pop del mate en `cortes/mate_16.3.png`. Portada revisada en `portada_chk.png` (líneas rojas = y 285 / 1635).

Veredicto: **no se entrega así todavía.** Mejoró mucho (los 4 ALTA de r1 están resueltos), pero hay 2 ALTA nuevas
(el hocico/lengua de Toto metido en la cara de Bruno durante todo Q5, y la varilla negra que atraviesa el ojo de Fede
en el primer plano del remate "Hay una mancha de mate.") y 9 MEDIAS.

Lo que está bien: cuadro 0 con "VETERINARIAS" grande y la escena en curso; el barrido gris de 15,4 desapareció (corte
limpio ficha → Fede en 14,47); las manos de Fede ya no tapan la cara en P2/P2b (ficha al pecho); el aro del sombrero de
Inés ya no atraviesa el cuerpo en ningún plano de playa; la mancha no se ve antes de P4 (revelación limpia en 13,77);
Bruno agarra el inalámbrico; interfaz de Q2 ordenada (chips en su renglón, "Y alegre." arriba del celular);
receta con valores grandes; celular de Inés con el reloj tenue antes de la notificación (sin pantalla negra);
cartel "Una historia clínica más tarde…" e iris a Q1 limpios; tarjeta de cierre desde ~39,8 (≈3,1 s), sin lentes en el
cierre. Ortografía de burbujas, rótulos e interfaz revisada: sin errores. Portada: Fede, Toto y Vero llenan la mitad de
arriba, texto entre y 285 y 1635, sin texto del video asomando.

## Estado de r1

| r1 | Gravedad | Defecto | Estado r2 |
|---|---|---|---|
| 1 | ALTA | barrido gris/negro en 15,36-15,45 | **Resuelto** (corte limpio 14,47; sin parpadeo) |
| 2 | ALTA | puños de Fede delante de la boca en P2/P2b | **Resuelto** (manos al pecho, mentón libre; 7,25) |
| 3 | ALTA | lengua de Toto en lentes de Fede / cara de Vero | **Resuelto lo ALTO** (sin contacto en P1/Q1 ni en P1b/Q1b). Queda la cabeza de Toto cortada y "flotando" en el borde izquierdo de los contraplanos de Vero (ver 8). **Pero el mismo defecto reaparece en Q5 con Bruno (ver 1).** |
| 4 | ALTA | aro del ala del sombrero atravesando a Inés | **Resuelto** |
| 5 | MEDIA | lentes de Fede como monóculo, patilla suelta | **No resuelto** (3,25; 6,7-8,0: un solo aro y una raya negra suelta a la derecha de la oreja) y se suma la varilla que cruza el ojo (ver 2) |
| 6 | MEDIA | lentes de sol de Inés de perfil | Resuelto (queda un guión negro sobre el vidrio derecho, BAJA 17) |
| 7 | MEDIA | mano gigante en la grúa 9,25 | Mejor; 8,4-8,6 la mano gigante tapa el celular, se lee como "agarra el teléfono". BAJA 18 |
| 8 | MEDIA | el celular de Inés en la oreja no se lee | **No resuelto** (ver 6) |
| 9 | MEDIA | P3c plano cerrado sin cabeza | Resuelto (burbuja arriba del ala) |
| 10 | MEDIA | burbuja de P2f tapando el membrete, franja vacía | Resuelto lo principal (sin franja; asoman medias palabras alrededor de la burbuja, BAJA 19) |
| 11 | MEDIA | la mancha visible en P2 | Resuelto |
| 12 | MEDIA | Bruno no agarra el inalámbrico | Resuelto |
| 13 | MEDIA | P5 Fede cortado, sala que no se ve | Parcial: Fede entra, la sala asoma (una persona, un perro); pero la guía de "Sala de espera: llena" apunta a la cabeza de Vero (ver 7) |
| 14 | MEDIA | Q2 chips pisados, "Y alegre." tapando filas, hueco | Resuelto (queda la tarjeta "Hoy 10:15" vacía ~1,9 s, BAJA 20) |
| 15 | MEDIA | textos de interfaz chicos | Parcial: receta y chat OK; la notificación de Inés sigue chica (ver 9) |
| 16 | MEDIA | Q5 Fede cortado, bolsita ilegible | Fede entero y bolsita legible; el premio en la mano no se ve y Toto no está "ofendido" (ver 1 y 10) |
| 17-24 | BAJA | cartel fantasma, pose de Fede, roncha, asa del termo, pantalla negra, lentes en el cierre, cartel cortado, rótulo 34 px | Resueltos salvo 20 (asa del termo sigue como "C" despegada, BAJA 21) |

## Defectos r2

### ALTA

1. **36,07-39,43 s (todo Q5, "Bruno… ¡Pollo, no!")** · `full/t36.25.png`, `full/t36.5.png`, `full/t37.5.png`
   (`p_36.25_37.5.png`, `p_19.25_36.5.png` derecha), `cortes/v_h.png` filas 2-3. Toto tiene la cabeza girada hacia Bruno y el
   hocico/lengua **metidos en la nariz y la mejilla de Bruno** durante 3,4 s (en 36,6 Bruno cierra los ojos, parece que lo
   lame). Es el mismo tipo de defecto que el ALTA 3 de r1, ahora con otra cara. Además Toto no se ve "ofendido" (lengua afuera,
   pegado a Bruno).
   *Arreglo:* en Q5 la cabeza de Toto hacia Bruno pero con ≥ 15 cm de aire (o hacia el premio, a la altura de la mano), sin
   lengua al hablar Fede; con "¡Pollo, no!" Toto se echa atrás, orejas abajo, boca cerrada.

2. **14,47-16,0 s (P4f, primer plano de Fede, "Hay una mancha de mate.") y también 36-39,4 (Q5) y portada** ·
   `z_15_lens.png`, `full/t15.0.png`, `cortes/v_d.png` filas 2-3, `portada_chk.png`. Una **varilla negra 3D atraviesa el ojo
   derecho de Fede** dentro del aro (sale de la pupila hacia el borde interno del lente: el puente/patilla del lente cruzando
   el globo ocular). En el primer plano del remate es enorme y se ve los 1,5 s. En Q5 y en la portada se ve chica pero igual.
   *Arreglo:* revisar el puente/patilla de `lentes` en `personajes.js` (posición z detrás del ojo o que el puente vaya
   por encima de la nariz, no por dentro del globo); mirar de frente y de 3/4.

### MEDIA

3. **14,47-16,0 s (P4f) y 31,03-33,67 s (Q3v)** · `full/t15.0.png`, `p_29.5_31.5.png` (derecha), `hoja5.png`. Las burbujas
   "Hay una mancha de mate." y "¡Ay, ya me llegó!" están **apoyadas sobre la frente/el pelo** del que habla y con la **cola
   apuntando hacia arriba** (a nada), en vez de bajar hacia la boca. Tapan el pelo/frente en primer plano.
   *Arreglo:* en los primeros planos, burbuja arriba de la cabeza (y < ~230) con la cola hacia abajo, o a un costado con la
   cola hacia la boca; o abrir el plano para dejar aire arriba.

4. **3,25 s, 6,67-8,07 s (P2/P2b) y 17-20 s (P5)** · `p_2.0_3.25.png` (derecha), `p_7.25_8.5.png` (izquierda). Lentes de
   Fede de 3/4 = un solo aro (monóculo) y una **raya negra suelta flotando a la derecha de la oreja**. Pendiente de r1 (5).
   *Arreglo:* el aro lejano oculto por la cabeza o entero; la patilla pegada a la cabeza (hija de la cabeza, no del aro).

5. **16,47→16,50 s (P4b, Inés apoya el mate)** · `cortes/mate_16.3.png` (cuadros 5→6). El mate **salta de la mano (a la
   altura de la rodilla) a la arena en un solo cuadro**, y el brazo también salta. El plan dice "despacio": se ve como un pop.
   *Arreglo:* interpolar la bajada del mate y del brazo en ~0,4-0,5 s, o empezar el plano con el mate ya apoyado.

6. **9,0-13,6 s (P3, P3c: "¡¿Qué?! ¡Hay viento!" / "¡Está en la ficha!")** · `p_9.0_9.75.png`, `p_11.0_12.75.png` (derecha).
   El "celular en la oreja" de Inés sigue leyéndose como una pulsera/banda verde en la muñeca, no como un teléfono. Pendiente
   de r1 (8).
   *Arreglo:* celular más grande (~el tamaño de la cara de alto), con pantalla navy visible de canto/3/4 a cámara, entre la
   mano y la oreja.

7. **18,75-19,97 s (P5, rótulo "Sala de espera: llena")** · `p_19.25_36.5.png` (izquierda), `hoja3.png` fila 1. La línea guía
   sale del rótulo, cruza la espalda de Vero y **termina en un punto sobre la oreja/cabeza de Vero**, no en la puerta ni en la
   sala. Se lee como que Vero es "la sala de espera".
   *Arreglo:* que la guía termine en la gente de la sala (derecha, x ≈ 980-1040, y ≈ 900-1000) o en el marco de la puerta,
   sin cruzar a Vero; o rótulo sin guía arriba a la derecha.

8. **1,57-2,97 s y 23,83-25,33 s (contraplanos de Vero: "Eso lo sabe Inés." / "Eso lo sa…")** · `p_2.0_3.25.png` (izquierda),
   `p_22.4_24.25.png` (derecha). La cabeza de Toto entra cortada por el borde izquierdo, sin cuerpo, con la lengua afuera:
   parece una cabeza flotando al lado de la cara de Vero (ya no la toca). Residuo del ALTA 3 de r1.
   *Arreglo:* sacar a Toto del cuadro (cámara un poco a la derecha) o que entre entero hasta el lomo.

9. **13,77-14,45 s (P4, corte seco a la ficha con la mancha, el remate)** · `p_13.75_14.0.png`. La ficha ocupa el 80 % de arriba
   y queda una **franja navy vacía abajo (y ≈ 1580-1920)** y la ficha cortada a la izquierda ("aciente:", "ueña:"). El remate
   arranca con un plano que se ve "mal encuadrado".
   *Arreglo:* bajar/agrandar la ficha para que llene hasta el borde de abajo (o encuadrar la mancha centrada con el papel a
   sangre por los cuatro lados).

10. **33,67-34,6 s (Q4, la notificación muda de Inés)** · `p_34.5_35.5.png` (izquierda), `hoja5.png` fila 3. El celular sobre la
    heladerita ocupa ~25-30 % del ancho y el resto del cuadro es arena y sombra vacías; "Atendido en guardia", "Dr. Fede",
    "Ficha al día" quedan en ~20-26 px (no se leen en el celular). Es el chiste de Q4 (la notificación que no suena).
    *Arreglo:* push-in hasta que el celular ocupe ≥ 60 % del ancho antes del alejamiento, o un rótulo HTML grande con
    "Toto · atendido en guardia ✓"; textos de la notificación ≥ 36 px.

11. **16,0-16,7 s (P4b) y en planos de playa con el sombrero visto desde abajo** · `z_16.25_hat.png`, `full/t16.25.png`. Un
    **bulto de pelo castaño atraviesa el ala y la copa del sombrero** de Inés (se ve el mechón por fuera del sombrero, encima
    de la cinta navy).
    *Arreglo:* bajar/achicar el pelo bajo el sombrero o subir la copa; mirarlo desde la cámara de P4b.

### BAJA

12. **3,25 s (P2)** · `p_2.0_3.25.png` (derecha). La entrega de la ficha no se ve: Fede estira el brazo hacia la mano de Bruno
    (que tiene el inalámbrico) y no hay ficha entre las manos. *Arreglo:* la ficha visible en la mano de Bruno al entrar.
13. **1,0-1,6 s (P1)** · `p_0_1.0.png` (derecha). La guía de "Fede · suplente de los sábados" termina en el borde de la mesa,
    no en Fede. *Arreglo:* que termine en el pecho de Fede.
14. **31,03-33,67 s (Q3v)** · `p_29.5_31.5.png`. Atrás de la cabeza de Vero, a la izquierda, asoma una oreja naranja suelta
    (Toto) cortada por el borde. *Arreglo:* sacarla del cuadro.
15. **36,07-39,43 s (Q5)** · `p_36.25_37.5.png`. La guía de "Premios de pollo" termina con el punto encima del texto de la
    bolsita ("PRE IOS"); el premio en la mano de Bruno no se ve. *Arreglo:* punto en el borde de la bolsita; premio visible.
16. **4,0-6,5 s (P2f)** · `p_3.75_4.5.png`. Asoman medias palabras arriba y abajo de la burbuja "¿Esto dice…" ("bueno,",
    "ver estudio 3/1") y un filo navy/verde en el borde izquierdo de la ficha (3,75). *Arreglo:* ficha un poco más a la izquierda.
17. **16,25 s y 35,5 s** · `z_16.25_hat.png`, `p_34.5_35.5.png`. Un guión negro (la patilla) sobre el vidrio derecho de los
    lentes de sol de Inés.
18. **8,4-8,6 s (P3, la mano agarra el celular)** · `hoja1.png` fila 2. Mano gigante con dedos como bultos tapando la pantalla
    del celular; se entiende, pero se ve tosca.
19. **9,0-10,7 s** · `p_9.0_9.75.png`. La burbuja "¡¿Qué?! ¡Hay viento!" toca/pisa el borde de abajo del rótulo "Inés, de
    vacaciones.". *Arreglo:* 12-16 px de aire entre los dos.
20. **25,33-27,2 s (Q2)** · `hoja4.png` fila 1. La tarjeta "Hoy 10:15 · Guardia" queda vacía (caja verde sin contenido) ~1,9 s
    antes de que se escriba "Picadura de abeja".
21. **9-17 s, 34-37 s (planos de playa)** · `p_9.0_9.75.png`. El asa del termo sigue siendo una "C" despegada del termo.
22. **31-33,7 s (Q3v)** · `p_29.5_31.5.png`. El celular 3D de Vero es ilegible (~16 px); se entiende porque viene después del
    inserto, no es grave.

Conteo: 2 ALTA · 9 MEDIA · 11 BAJA.
