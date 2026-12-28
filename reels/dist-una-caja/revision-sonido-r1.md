# dist-una-caja · revisión de sonido y ritmo · ronda 1 (28-12)

Sobre `renders/dist-una-caja-final.mp4` (render de revisión a 15 fps), los stems y `partes/rec/medidas.tsv`. Sin STT. Medido, no escuchado: nadie juzgó de oído la entonación.
**0 altas · 3 medias · 6 bajas**

## Medias
1. **40,69-42,03 · el panel del reparto no da tiempo de lectura.** Dura 1,34 s y trae 6 datos (Reparto del miércoles, 12 pedidos, 150 cajas, $ 9.600, La carga deja, $ 27.000). El $ 27.000 entra en 40,91 y queda 1,1 s, sin voz que lo diga. Es la contracara de "$ 4.200 / $ 300", que tuvo 3,0 s. Se espera: 2 s o más, o menos texto.
2. **32,39-34,25 · "Lo que llevás siempre y hoy no pediste" se va rápido.** Título de 8 palabras, 3 productos con cantidad y precio, y el botón. La lista está completa recién en ~32,7 y el dedo ya tapa parte en ~33,8: ~1,1 s de lectura limpia. Se espera: ~0,6 s más, o sacar cantidades.
3. **21,15-21,67 · el stinger del remate del remate queda enterrado.** El resto mide -39,4 a -36,6 LUFS momentáneos; el techo es -31 y los TOC llegan a -33,0 y -31,7. En ventanas de 50 ms está en -34/-36 dBFS, igual que el fondo anterior (-35/-37): no hay golpe. Se espera: que llegue a -33/-31, con el ataque dentro de los 0,52 s.

## Bajas
4. **35,23-35,81 · "Me olvidaba."** La segunda línea de la burbuja está 0,58 s, y el corte al celular cae con la palabra a medio decir (la voz se oye hasta ~36,1). Se espera: ~0,8 s.
5. **25,27 · "Una de aceitunas."** La burbuja se va con el corte justo cuando empieza "aceitunas" (~25,24; la voz sigue hasta ~25,95). Lo atenúa que el celular ya muestra "Aceitunas · 1 caja".
6. **26,61 · la entrada de "Te faltan $ 10.000" casi no se oye.** El resto pasa de -35,0 a -33,7/-33,9 LUFS, y la música sola llega a -35,1 poco después (27,6): ~1 LU de diferencia. Es el dato central de la solución.
7. **39,87 · TOC sin acción.** Suena un golpe de madera, pero en Q3p la cajita ya está quieta en el piso desde el primer cuadro. Se espera: que caiga o se asiente, o sacarlo.
8. **42,03-42,58 · rueditas sin movimiento.** Suena la zorra rodando y en cuadro está quieta.
9. **43,51-43,76 · "¿Viene adelante?" / "Atrás no hay lugar."** Hay ~0,25 s entre voz y voz; en P3 el mismo chiste tiene ~0,6 s. Se espera: ~0,4 s.

## Verificado, sin defecto
- **Mezcla:** -14,0 LUFS, pico real -3,0 dBTP, sin clipping, LRA 6,5. El mp4 está alineado con `mezcla.wav` (0 muestras).
- **Voz contra el resto, por tramos de 0,5 s:** mínimo 14,8 LU (9,4 con máximos del tramo), mediana 27,9. Las 21 líneas del diálogo, entre -11,4 y -12,6 LUFS.
- **Sin voz:** máximo del resto -31,8 LUFS en los tramos sin voz.
- **SFX en su cuadro:** chapa 7,11 y 39,51 · TOC 8,05 y 10,18 · cinturón 14,91 · toque 34,05 · motor 48,42.
- **Uniones de voz:** los picos de discontinuidad (15,74, 17,87, 47,31, 50,08, 50,67) son ataques de consonante con onda continua; ningún clic comprobado. Tempos 1,00-1,07.
- **Pausas:** "Atrás se mareaba." ~0,6 s y "Te faltan diez mil." ~0,8 s, con la música cortada (cae a -52/-53 LUFS).
- **"oyó:" de las tomas elegidas:** coincide con el guion salvo n4 ("si la prometí" por "se la prometí") y r18 ("Comenta" por "Comentá"), ya anotadas por el constructor.
- **Cierre:** 2,73 s. Ningún plano de más de 3 s queda sin un cambio adentro.
