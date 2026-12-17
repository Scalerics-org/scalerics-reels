# vete-control · revisión de sonido y ritmo (+ verificación de guion tras la corrección) · ronda 1

Revisor independiente. Sobre `renders/vete-control-final.mp4` (53,667 s, 1080x1920, 30 fps, AAC 48 kHz 192k) y los stems de
`assets/audio/`. No corrí Chrome, `tiempos.mjs` ni nada que cobre Speech-to-Text (el "oyó:" sale de `partes/rec/medidas.tsv`).
Cuadros sacados con ffmpeg del mp4 final (62 tiempos clave + tira del pase del frasco).

## Mezcla (medida)
- Audio del mp4 = `assets/audio/mezcla.wav` (correlación 0,9998, desfase 0): los stems describen lo que sale.
- Integrado **-14,0 LUFS** ✓ · true peak **-4,2 dBFS** ✓ (≤ -1,5) · pico de muestra -4,18 dB, flat factor 0 → sin clipping ✓ · LRA 6,6 LU.
- Voz sobre música+SFX por tramos de 0,5 s (`medir.py`, ventanas pareadas, ganancia final aplicada): **mínimo 16,4 LU**,
  mediana 29,6 LU (criterio viejo de máximos del tramo: 13,1). Ningún tramo < 6 LU ✓.
- Resto sin voz: máximo momentáneo -32,6 LUFS (33,7 s, noti + vibra) y -32,8 (6,9 s, tics de la plata) → bajo el techo -31 ✓.
- SFX con fuente CC0 anotada en `fuentes.md` (BigSoundBank, Kenney) ✓.

## Guion y correcciones del informe r1 (verificado en cuadros)
- VETERINARIAS entero de 0 a ~1,36 s y sale a 1,54 (a 1,5 ya está subiendo, cortado arriba): ~1,4-1,5 s legible. Pedido ~1,6:
  aceptable, apenas corto. "No vino." entra a 1,52 tras 0,7 s de pausa ✓.
- Plata en P1g: "Este mes: 22 controles / vinieron 6 / 16 × $ 900 = $ 14.400" visible 6,59-8,44 (1,85 s) con "Vinieron: 0 de 6"
  abajo y la agenda tachada ✓ (cuenta correcta).
- Recortes hechos: Q1 arranca en "¿Y si se le ve bien, no vengo?" (sin "Aunque lo veas bien."), Q4e sacado, P4e solo hombros ✓.
- Contador "Vinieron a control: 6 → 20 de 22" ✓ · "Kira" en la agenda ✓ · guion.txt reescrito y coherente con el reel ✓.
- "Comentá CONTROL": en pantalla (CONTROL en recuadro verde, 49,8 s), en la voz (i22) y 1.ª línea de descripcion.txt, antes de
  "Agendá una videollamada gratis en scalerics.com (link en el perfil)" ✓.
- Solución: parte 2 + cierre 26,07 s de 51,47 (sin cartel) = 50,7 % ✓ (justo; sin contar el cierre, 43 %).
- "oyó:" de las tomas usadas (01-a, 02-a, 03-b, 04-b, 05-a, 06-b, 07-b, 08-a, 09-a, 10-a, 11-a, 12-b, 13-a, 15-d, 16-b, 17-a, 18-a,
  19-a, 20-b, 21-a, 22-b) coincide con guion.txt ✓ ("tráelo" = grafía del STT).
- Pausas de comedia: antes de "Se le veía." ~0,7-0,8 s con Coco sacudiendo la cabeza (orejas a 14,0) ✓; "Venís." llega rápido
  (0,14 s, réplica seca, bien) y después 0,7 s hasta la birome (23,05) y la cruz (23,95) ✓. Regla de tres con su ritmo ✓.
- Burbujas: sin cortes ni encimados en los cuadros mirados; ortografía bien.

## Defectos

### Media
1. **Plano fijo de 3,9 s · 15,81-19,70 (P4)**. Plano general de los tres con Coco durante "Gotas hasta el control del jueves.
   Aunque lo veas bien."; la cámara solo deriva 0,08. Es el único > 3 s de la parte 1. Propuesta: partirlo en "Aunque lo veas
   bien." (~18,1) con un contraplano/primer plano de Gerardo recibiendo el frasco (el pase de mano cae ahí, 17,8-17,9), o un
   push-in notorio.
2. **Duración 53,7 s** (8d formato completo ~30 s; con diálogo hasta ~45). Sigue 8-9 s por encima del techo; el visionado medio
   es lo que decide el salto. Ya bajó de 56; anoto que sigue siendo el mayor riesgo de ritmo, no lo considero bloqueante si el
   coordinador lo acepta.
3. **Cierre de 3,96 s · 49,71-53,67** (pedido ≤ 3 s). La línea "Comentá CONTROL y te mando…" dura 3,49 s, así que ≤ 3 no se
   puede sin otra toma; pero hay 0,1 s antes de la voz y ~0,37 s de cola después de "veterinaria" (termina 53,30). Recortar la cola
   a ~0,15 s deja ~3,7 s. La tarjeta sí arranca sobre la acción (CONTROL a 49,77, junto con la voz) ✓.

### Baja
4. **El sonido del frasco no cae en el pase de mano · 16,26 vs ~17,85**. `k-plastico` suena a `T.da + 0.35` (16,26), cuando el
   frasco todavía está quieto en la mano de Inés; el pase a Gerardo se ve entre 17,7 y 17,9 (tira de 5 fps) y va mudo. Mover el
   SFX a ~`T.i11 + 1.4 + 0.3` (≈ 17,7) o sumar uno ahí.
5. **Plano Q3b de 3,17 s · 40,11-43,28** (Inés al teléfono, primer plano casi fijo). Apenas sobre 3 s; pasa por la voz, pero un
   push-in leve o cortar el aire del final (i17 termina 42,98) lo deja en ~2,9 s.
6. **Textos chicos en el cierre · 49,8-53,7**: "y te mando cómo funciona para tu veterinaria" y "El control y el seguimiento,
   automáticos" se ven de ~30-32 px de alto de letra en 1080 (estimado de la hoja), bajo los ~36 px legibles en celular. Va al
   revisor de arte; lo dejo anotado.
7. **Campanita de Q4 (43,30) sin puerta en cuadro**: en el plano del jueves nadie entra (Gerardo y Coco ya están en la mesa). Se
   lee como "llegó el paciente" por el espejo con P2; aceptable. Si se quiere exacto, que Bruno esté en la puerta abriéndola.
8. Sin SFX propio en los chips "Domingo, 21:00." (33,0) y "Lunes." (38,6): los cubren el cajón y el whoosh/tics del panel; no hace falta.

## Veredicto
Mezcla impecable (-14,0 LUFS, -4,2 dBTP, voz ≥ 16,4 LU arriba, techo respetado) y todas las correcciones de guion r1 hechas.
Nada de gravedad alta en sonido/ritmo. A corregir: el plano fijo de 3,9 s en P4 (media), la cola del cierre y el SFX del frasco
desfasado; la duración total sigue larga.
