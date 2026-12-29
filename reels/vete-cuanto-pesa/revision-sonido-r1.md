# vete-cuanto-pesa · revisión de sonido y ritmo · ronda 1 (29-12)

Sobre `renders/vete-cuanto-pesa-final.mp4` (render de revisión a 15 fps), los stems y `partes/rec/medidas.tsv`. Sin STT. Medido, no escuchado: nadie juzgó de oído la entonación.
**0 altas · 2 medias · 7 bajas**

## Medias
1. **39,27-41,69 · el WhatsApp de Walter no da tiempo de lectura.** 18 palabras de mensaje, más el encabezado y el botón, todo junto desde el primer cuadro y sin voz. Se hunde el botón en 41,02: 1,75 s para leer antes del toque, 2,42 s en total. Es la única pantalla que muestra que el sistema avisa solo. Se espera: ~3 s antes del toque, o dejarlo en 8-10 palabras (el "hace 14 meses" y "Pasá por la balanza.").
2. **33,14-33,28 · "Solo Coco." entra pegado.** Entre el final de "¿Lo mío también queda?" y la respuesta hay 0,14 s de voz a voz. Es un remate, y la confidencia de Gerardo no llega a quedar en el aire. Se espera: 0,4-0,5 s.

## Bajas
3. **43,10-43,24 · "Solo, no sube." / "¿Y vos cuánto pesás?"** Mismo caso: 0,14 s. Se espera ~0,3 s, para que se vea a Simón antes de la pregunta.
4. **13,19 · la burbuja adelanta "Quince."** Aparece "Ah… Quince." entero en 13,19 y "Quince" se oye en 13,80: el chiste se lee 0,6 s antes. Se espera: "Ah…" primero y "Quince." con la voz.
5. **36,47 · la burbuja adelanta "Esta."** Se ve desde 36,47 y se oye en 37,54, ya con la caja en la mano. Se espera: "Seis kilos." sobre la ficha y "Esta." en el corte de 37,45.
6. **28,66-29,10 · la pausa de Q1 no corta la música.** Son 0,44 s con el pizzicato sonando; en P1 el mismo chiste tuvo 1,16 s y corte seco. La versión corta va bien por ser repetición, pero la mirada de Coco pasa sin subrayado. Se espera: cortar la música en ese hueco.
7. **26,30-27,82 · la tablet con "¿Seguro?".** 1,52 s para la cuenta, "La última vez: 5,9 kg" y "¿Seguro?" (este, 1,02 s), sin voz. La cuenta ya se conoce y la tablet se vuelve a ver chica en Q1m, por eso es baja. Se espera: ~0,4 s más, para comparar 15 con 5,9.
8. **30,8-31,0 y 15,6-15,9 · SFX apenas sobre el techo de -31.** El "ding" de "Guardado hoy" llega a -30,1 LUFS momentáneos y los renglones de la plata a -30,5. No tapan ninguna voz. Las notas del constructor solo registran el segundo.
9. **33,8-34,2 · el suspiro de Gerardo es mudo.** Cierra los ojos y afloja, y solo suena un roce de tela por debajo de la música. Se espera: un suspiro real, si hay uno en `assets/sfx` o CC0.

## Verificado, sin defecto
- **Mezcla del mp4:** -14,1 LUFS, pico real -4,5 dBTP, sin clipping, LRA 5,3. Alineado con `mezcla.wav` (0 muestras).
- **Voz contra el resto, por tramos de 0,5 s:** mínimo 9,9 LU (8,7 con máximos del tramo), mediana 23,5. Las líneas del diálogo, entre -11,2 y -13,9 LUFS.
- **Voces:** ninguna pisa a otra; ninguna discontinuidad con forma de clic (los picos más altos se repiten iguales en las cuatro copias de "¿Y vos cuánto pesás?", son de la toma).
- **Pausas con la música cortada:** antes de "Ochenta y nueve." 1,16 s (resto en -53/-58 dBFS) · antes de "Sumale nueve." 1,12 s · después de "Setenta." 0,7 s hasta el stinger (20,75), que se despega ~20 dB de ese silencio.
- **SFX en su cuadro:** caja que cae 15,43 · empujón 14,4-14,8 · toque 41,02 · tildes 30,56, 38,23 y 47,74.
- **Burbujas:** el resto entra con su voz (±0,1 s).
- **Plata (P3):** el rótulo completo queda 1,84 s; justo, pero se lee.
- **Huecos y planos:** los tramos sin voz más largos (14,22-17,78 y 37,98-41,86) tienen acción o texto. El único plano de más de 3 s es Q4 (41,69-46,04) y cambia adentro.
- **Cierre:** 2,61 s; la línea con scalerics.com, 1,6 s.
- **"oyó:" de las tomas elegidas contra el guion:** coincide salvo b15 ("está" por "Esta"; en la onda la primera sílaba es la más fuerte, a favor de "Esta"), g9 ("yo a 15" por "¿Yo? Ah… Quince.") y i19 ("Comenta" por "Comentá"). Las tres ya las anotó el constructor; conviene oírlas.

## Sin comprobar
- El mp4 es de 15 fps: la sincronía fina de bocas y golpes hay que mirarla en el de 30.
- Que "más tarde…" del cartel (22,77) caiga justo con la palabra: el constructor lo puso por la onda y no lo volví a medir.
