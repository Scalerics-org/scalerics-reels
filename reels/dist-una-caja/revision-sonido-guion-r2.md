# dist-una-caja · revisión de sonido, ritmo, guion y datos · ronda 2 (28-12)

Sobre `renders/dist-una-caja-final.mp4` (30 fps, 51,8 s), los stems y `partes/rec/medidas.tsv`. Sin STT ni Chrome. Medido, no escuchado: nadie juzgó de oído la entonación.
**0 altas · 0 medias · 5 bajas**

## Bajas
1. **35,97-36,77 · "Sale el miércoles ✓" está 0,80 s** (en r1, 0,95 s). Es el resultado de la solución y no hay voz que lo diga; son tres palabras grandes y se leen, pero justo. Se espera: ~1,1 s.
2. **33,6-35,3 · el importe retrocede.** El celular en la mano de Graciela ya muestra "$ 12.000 ✓" y el camión lleno; en 35,33 la pantalla grande arranca en "$ 4.000" y vuelve a subir. En la mano es chico y pasa casi desapercibido.
3. **24,59 · la burbuja "Una de aceitunas." se va con el corte** y la voz sigue hasta ~25,2. Declarado por el constructor; el celular muestra "Aceitunas · 1 caja" en ese momento.
4. **1,45-1,91 · el chip "Martes, 8:00." está 0,46 s**, a la vez que la burbuja "Ahí.". No alcanza para leer las dos cosas. No se pierde el chiste.
5. **48,5 · la carpeta de Nico desaparece:** la tiene en la ventanilla (45,2-46,6) y en la vereda ya no. Tampoco están detrás de él las cajas de Graciela que se veían en 42,0-43,5.

## Correcciones de r1, una por una
**Sonido**
1. Panel del reparto: **resuelto** (40,04-41,94 = 1,90 s, sin "150 cajas", $ 27.000 desde el primer cuadro).
2. "Lo que llevás siempre": **resuelto** (31,21-33,57 = 2,36 s; el dedo recién tapa cerca de 33,3).
3. Stinger: **resuelto** (ataque en 20,45, -29 dBFS en ventanas de 50 ms contra -40 justo antes).
4. "Me olvidaba.": **resuelto** (0,76 s; antes 0,58).
5. Burbuja de "Una de aceitunas.": **no** (baja 3).
6. Entrada de "Te faltan $ 10.000": **resuelto** (hasta -31,3 LUFS; antes -33,7).
7. TOC de Q3p: **resuelto** (la caja cae y apoya en ~39,23-39,30; el golpe suena en 39,23).
8. Rueditas de la zorra: **resuelto** (sacadas).
9. Aire antes de "Atrás no hay lugar.": **resuelto** (~0,4 s).

**Guion**
1. Celular de Graciela: **resuelto**, con el efecto menor de la baja 2.
2. Barra-camión: **resuelto** (6 casilleros; 1 de 6 con $ 2.000 y 6 de 6 con $ 12.000; sin "11 cajas").
3. Vista del dueño: **resuelto** ("Pedido sin cerrar · Le faltan $ 10.000"; está en `fuentes.md` y `descripcion.txt`).
4. Panel: **resuelto** ("12 pedidos · un solo reparto").
5. "¡TOC!" en pantalla: **resuelto** (7,83 y 9,83, en el cuadro del golpe).
6. "Atrás no hay lugar." con cajas ya bajadas: **no**, era opcional; el chiste se entiende.
7. Cajas de arroz: **resuelto**.
8. Nico en la rotisería: **a medias** (lleva carpeta, pero ver baja 5).
9. Nombres en la pared: **resuelto** (Susana, Héctor, El Club, Nelly, Walter, Marta, Olga, Graciela).
10. Duración: igual (51,8 s), dentro de lo que se viene entregando.
11. `fuentes.md`: sin cambio necesario; el reel no afirma nada de afuera.

## Verificado, sin defecto
- **Mezcla del mp4:** -14,0 LUFS, pico real -2,8 dBTP, factor plano 0, sin clipping, LRA 6,6. Alineado con `mezcla.wav` (0 muestras).
- **Voz contra el resto, tramos de 0,5 s:** mínimo 11,8 LU en el mismo instante, 6,9 LU con máximos del tramo; mediana 27,2. Ninguno por debajo de 6. Las líneas, entre -11,3 y -12,8 LUFS.
- **Sin voz:** máximo del resto -31,3 LUFS.
- **Clics:** las discontinuidades más altas dentro de la voz (0,40, 3,46, 8,53, 13,22, 30,48, 30,91, 37,19, 47,28) caen en el ataque de una consonante oclusiva después de un silencio; las de 14,56 y 33,37-33,45 son la hebilla y el toque. Ningún clic comprobado en uniones.
- **Burbujas:** en las entradas revisadas (12) aparecen a menos de 0,1 s de la voz.
- **Pausas de los remates:** ~0,4 s con la música cortada antes de "Atrás se mareaba."; ~0,7 s entre "¿me llevás?" y "Te faltan diez mil.".
- **Cierre:** 2,73 s. La voz dice "Comentá MÍNIMO y te mando cómo funciona"; la tarjeta dice lo mismo y suma "para tu distribuidora".
- **Importes:** 2.000 + 2.800 + 4.800 + 2.400 = 12.000; faltan 10.000 en las tres pantallas y en "Te faltan diez mil.".
- **Días:** martes 8:00 y 8:40; lunes 18:00; "Tu reparto: miércoles", "Sale el miércoles", chip "Miércoles, 8:00.", "Reparto del miércoles" y 10:20. Coinciden.
- **"oyó:"** de las tomas elegidas: coincide con el guion, salvo n4 ("si la prometí") y r18 ("Comenta"), ya anotadas.
- **Descripción:** MÍNIMO en la primera línea, videollamada y hashtags; no promete ahorro ni ventas.

## Veredicto
Para entregar en sonido, ritmo, guion y datos. Las bajas no obligan a otro render.
