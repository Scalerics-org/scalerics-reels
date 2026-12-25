# Revisión SONIDO, RITMO Y GUION · dist-licencia · ronda 2

Sobre `renders/dist-licencia-final.mp4` (54,07 s, 15 fps), los stems, `assets/voice`, `partes/rec` y `portada.png`. Medido en la onda y mirado en cuadros (4 por segundo todo el reel; todos los cuadros en "Anotado", "Pará" y Q4). **Nada escuchado por oído**, sin STT nuevo.

**Veredicto: 0 ALTA · 2 MEDIA · 7 BAJA.** Las dos MEDIA son de pocas líneas. El que se entregue va a 30 fps.

## MEDIA
1. **20,06-20,48 s · "9 de 14, cerrados" se ve 0,42 s: no se lee (nuevo, lo trajo la corrección).** El segundo rótulo (20,48-22,57) ya no lo repite, y es el único lugar de la parte 1 con ese dato: el contador llegó a "Cerrados: 3". Sin sonido, los $ 216.000 parecen salir de tres o cuatro persianas.
   Arreglo: repetir "9 de 14, cerrados" como primera línea del rótulo de P4r (el mismo de tres renglones, quieto entre los dos planos): pasa a ~2,5 s sin sumar tiempo. Si tapa los fideos, `9 de 14 · $ 216.000` en un renglón.
2. **29,14 s · el "ding" de "Anotado ✓" no se oye.** Es la confirmación de lo que se vende. Sobre 300 Hz, el resto está en -33/-38 dB antes, durante y después: no hay subida. La música de la solución ya no baja en los huecos (+3 dB, cambio de r1) y lo tapa; los toques, en cambio, salen ~10 dB por encima. El del 0 (46,11) sale ~5-8 dB: justo, pero se nota.
   Arreglo: bajar la música ~5 dB entre 29,05 y 29,5 y darle `extra: 3` al ding; medir después con `medir-sfx.py` (≤ -31; hoy ese tramo está en -33,2).

## BAJA
3. **31,3 s · "anota" (h13): a medias.** La "ta" ahora dura ~140 ms (antes ~70), con fundido de 40 ms y sin clic, pero la toma sigue truncada en origen (termina a unos 20 dB del pico). La palabra está entera y la burbuja la muestra. No regenerar solo por esto.
4. **44,03 s · el golpe final de la persiana llega ~0,2 s tarde:** la persiana frena a ~43,85 y el golpe cae ya en el plano de "¿Ya?". `T.q4 + 0.82`.
5. **27,2 s · el calendario marca "Del 4 al 17" antes del toque sobre el 17** (27,42). Orden lógico: toque y después el texto.
6. **24,6-29,6 s · 5,0 s sin voz**, el hueco más largo. Lo sostienen los toques y la música; se acepta.
7. **50,72-54,03 s · cierre 3,31 s**, sobre el objetivo de 3; con la voz entera no baja mucho más.
8. **15,0 s · el corte de música antes de "Sí, a vos." baja ~7 dB** (antes ~5) y el de "¿Y vos, cuándo cerrás?" ~9. El silencio funciona.
9. **ideas.md, línea 351 (En curso), sigue diciendo "¿Cuándo cerrás?"**; el mensaje es "¿Cerrás en enero?". Corregir al pasarlo a Hechos.

## Medido, bien
- **-14,0 LUFS, pico real -3,1 dBTP**, sin clipping. Sin clics: los transitorios más bruscos son tics y pops puestos a propósito. El audio del MP4 coincide con los stems (residuo ~-25 dB, desfase 1 ms).
- **Voz sobre el resto:** mínimo 7,2 LU en ventanas pareadas de 0,5 s, mediana 24,8. Lo más justo es el arranque de "Pará" (35,6, con el freno). Ningún tramo bajo 6. (Con máximos no simultáneos del tramo, el mínimo da 2,6.)
- **Tramos sin voz:** máximo -31,5 LUFS. **Las 22 voces de personajes** entre -10,7 y -13,6 LUFS.
- **"avisé":** la "é" llena ~200 ms y baja sola hasta el silencio. **"¿Ya?":** ataque a 0,1 s, cola limpia. **"Pará":** la segunda sílaba es más larga (~0,3 s contra ~0,1), del mismo nivel o algo más fuerte, y sube de ~150 a ~290 Hz: acento al final. El resto de las colas llega a -50 dB o menos.
- **Ningún corte de plano pisa una voz:** cada una termina 0,03 s o más antes.
- **Sincronía:** toques, tic, puertas, papeles, freno y rótulos entran con su acción. Los papeles pican a +0,14 s del doblez, antes de la voz o en su arranque, y salen 8 dB (dob1, dobA) a 23 dB (dob4) sobre el fondo. Persiana: 25 dB sobre el silencio.
- **Lectura:** Susana 1,65 s · Walter 1,80 · pregunta 1,30 · calendario 1,14 · pedido 1,16 ("Para la vuelta ✓" 0,56) · Anotado 1,23 · hoja de ruta 1,75 · el 0 y "$ 216.000 que no salieron a pasear" ~1,6 · línea final 2,2 · burbujas de 0,5 s ("¿Ya?") a 2,1 s. Todo alcanza, salvo MEDIA 1.

## Guion y datos, bien
- 5 + 6 + 3 = 14; 9 × 24.000 = 216.000. Hoja de ruta: Graciela + Héctor + 7 = 9 cerrados; 2 + 3 paradas = 5. Calendario 2027 correcto; reloj 14:30 en el cierre, igual que el cartel.
- Coincide con `fuentes.md`: sin estadísticas, "de vuelta al depósito" y nunca "perdidos". No promete que contesten todos.
- Voseo, tildes y signos bien. Sin marcas. El cartel no dice Scalerics. `descripcion.txt` y portada, bien.

## Como dueño de distribuidora
- **¿Se entiende sin sonido?** Sí: carteles, hoja que contesta, celular, hoja de ruta y panel se leen. Falta solo el "9 de 14".
- **¿Pega?** Sí. "Sí, a vos." en dos renglones, solo y enorme, más la cara muda, es el mejor momento. "¿Y vos, cuándo cerrás?" y "Media hora." cierran la parte 2.
- **¿Lo mandaría?** Sí: al que dice "nadie me avisó" y al que no para nunca. Y ahora se entiende qué se compra: el sistema pregunta, anota y saltea.

## Punto por punto contra la ronda 1
**Sonido:** 1 (ALTA) demo del celular: **resuelto** · 2 "avisé": **resuelto** · 3 "anota": **a medias** (BAJA 3) · 4 "¿Ya?": **resuelto** · 5 Walter: **resuelto** · 6 rótulos tarde: **resuelto** · 7 persiana: **resuelto** (queda el golpe, BAJA 4) · 8 dobleces: **resuelto** · 9 techos: **resuelto donde hacía falta** (papeles y persiana suben con `extra`); el ding sigue tapado (MEDIA 2) · 10 cierre: **resuelto en lo pedido** (3,58 → 3,31) · 11 corte de música: **a medias** (BAJA 8) · 12 clic de r4: **resuelto** · 13 ronquido: **resuelto** · 14 gaviota: **corrida** a "Estoy en la playa." (en gen.mjs; no medí si se distingue) · 15 "¿Cuándo?": igual, se entiende · 16 "Están de licencia.": igual, se lee · 17 doblez antes que la voz: igual, aceptado · 18 15 fps: **sigue** hasta el render final.
**Guion:** 1 "el sistema pregunta antes": **resuelto** · 2 hoja de ruta: **resuelto** · 3 datos de producto apurados: **resuelto** · 4 "de vuelta al depósito": **resuelto** (pero dejó corto el "9 de 14", MEDIA 1) · 5 camión lleno: **resuelto** · 6 caja: **resuelto** · 7 "Entregas de los martes": **resuelto** · 8 descripción: **resuelto** · 9 ideas.md: **sigue** · 10 voces: "Pará" **resuelto** en la onda; r2 y "Comentá" siguen sin un oído humano.
