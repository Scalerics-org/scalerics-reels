# vete-control · revisión de sonido/ritmo y guion/datos · ronda 2

Revisor independiente. Sobre `renders/vete-control-final.mp4` (53,167 s, 1080x1920, 30 fps, AAC 48 kHz 196 kb/s) y los stems de
`assets/audio/`. Sin Chrome, sin `tiempos.mjs` ni nada que cobre Speech-to-Text ("oyó:" de `partes/rec/medidas.tsv`).
Cuadros sacados con ffmpeg del mp4 final (tira del pase del frasco a 5 y 10 fps, P4b a 2,5 fps, Q4, cierre, 8 cuadros clave).

## Mezcla (medida en el mp4 final)
- Audio del mp4 = `assets/audio/mezcla.wav` (correlación 0,9998, desfase 0): los stems valen para medir.
- Integrado **-14,0 LUFS** ✓ · true peak **-4,1 dBFS** ✓ · pico de muestra -4,15 dB, flat factor 0 → sin clipping ✓ · LRA 6,6 LU.
- Voz sobre música+SFX por tramos de 0,5 s (`medir.py`, ventanas pareadas): **mínimo 16,4 LU**, mediana 29,7 (criterio viejo
  13,1). Ningún tramo < 6 LU ✓.
- Resto sin voz: máx. momentáneo -32,6 LUFS (33,7 s, noti + vibra) y -32,8 (6,9 s, tics de la plata) ✓.

## Ritmo y tiempos (assets/tiempos3d.js, DUR 53,17)
- Planos > 3 s: solo **P4b 17,41-21,69 (4,28 s)**. En el mp4 la cámara viaja todo el tramo (por encima del hombro → 3/4 de
  Gerardo, push-in continuo, con dos globos: "Aunque lo veas bien." y "¿Y si se le ve bien, no vengo?"). No se siente quieto;
  el último ~1 s el movimiento es lento pero hay cambio de globo y de boca. OK. Q3b 3,02 s y P2d 2,98 s: en el límite, OK.
- Cierre **49,56-53,17 = 3,6 s**, la tarjeta "Comentá / CONTROL" ya está entera en el primer cuadro mirado (49,7) y la voz
  entra a +0,03 ✓.
- Pausas de comedia: fin de "Se le veía bien." 13,89 → "Se le veía." 14,59 = **0,70 s** ✓ (con Coco sacudiendo orejas y
  rascado en la pausa). "Venís." 0,14 s después de la pregunta (réplica seca) y la cruz a 23,75 ✓. Regla de tres intacta ✓.
- Burbujas: sin cortes ni encimados en los cuadros mirados; ortografía bien.

## SFX en acciones visibles
Presentes en el código y audibles en la mezcla: tachones (birome), otoscopio que baja, plata (tic+pop), puerta + campanita
(P2), apoyar a Coco, rascado y orejas (x2), frasco, birome que escribe y cruz, hombros, stinger, whooshes y pops del cartel,
toque/enviado/vibra/noti/reservar/ding (Q1), cajón abre/vibra/noti/Bien/respuesta/cajón cierra (Q2), tics + Llamar + tono (Q3),
campanita, tics + ding del contador, ladrido (Q4), whoosh y pops del cierre ✓.

## Guion y datos
- "oyó:" de las tomas usadas coincide con las líneas (07-b "oído", 08-a, 09-a, 11-a "Aunque lo veas bien", 12-b "no vengo",
  15-d "ya tenés turno", 22-b "comentá control y te mando cómo funciona para tu veterinaria"…) ✓.
- "Comentá CONTROL": en pantalla (recuadro verde), en la voz (i22) y 1.ª línea de `descripcion.txt`, antes de "Agendá una
  videollamada gratis en scalerics.com (link en el perfil)" ✓.
- Solución: (53,17 - 27,6) / (53,17 - 2,2) = **50,2 %** sin el cartel ✓ (justo; no recortar más la parte 2).
- Datos contra `fuentes.md`: control de la otitis hasta que se resuelve (MSD x2, Banfield, VCA), cortar las gotas "cuando se
  ve mejor" y que vuelva (MSD textual, Banfield, AMC), rascado y sacudir la cabeza (MSD, VCA) ✓. 16 × $ 900 = $ 14.400 ✓;
  22 / 6 / 20 de 22 coherentes ✓; fechas 26/11 jue, 29/11 dom, 30/11 lun, 3/12 jue (2026) ✓. Chat a las 18:12 tras la
  consulta de 18:00, coherente.
- Sin "bot"/"chatbot", sin rayas largas en textos visibles ni en la descripción, voseo (Traelo, Venís, Comentá, Seguí, veas),
  plural en la descripción ("Automatizamos") ✓. Cartel "Una automatización más tarde…", sin "Scalerics" ✓. Sin marcas.

## Defectos

### Baja
1. **guion.txt desactualizado tras la ronda de arte** (encabezado: "total 53,7 s · parte 2 + cierre 27,6-53,7 (26,1 s, 51 %)";
   Q3 "38,5-43,3", Q4 "43,3-49,7", cierre "49,7-53,7"). El reel dura 53,17: parte 2 + cierre 25,57 s (50,2 %), Q3 38,5-43,1,
   Q4 43,1-49,6, cierre 49,6-53,2. Además P2 no dice que Bruno sale de cuadro desde "Tres semanas después" hasta P4d (cambio
   de arte r1). Solo texto.
2. **fuentes.md, afirmación 3**: "Coco se rasca la oreja con la pata de atrás"; en el reel (y en guion.txt) es la de
   adelante. Y en "Números del caso" figura "Controles hechos: 6 → 20 de 22", en pantalla dice "Vinieron a control: 6 → 20 de
   22". Solo texto.
3. **Frasco: el SFX va ~0,3 s antes de que se vea · 17,71 vs ~18,0-18,1**. En la tira, de 17,5 a 17,9 el brazo de Gerardo
   avanza y el frasco recién asoma en su mano (junto a la cabeza de Coco) hacia 18,0-18,1. El `k-plastico` a 17,71 cae en el
   alcance, no en el agarre. Leve; si se toca, `T.pase + 0.6`. (Para arte: entre 18,1 y 18,9 la punta del frasco parece
   salir por detrás/dentro de la cabeza de Coco; que lo mire el director de arte.)
4. **Campanita de Q4 (43,15) sin nadie que entre**: Inés, Coco, Gerardo y Bruno ya están en sus lugares desde el primer cuadro
   de Q4. Se lee como espejo de P2; quedó igual que en r1. Aceptable.
5. Textos chicos del cierre ("y te mando cómo funciona para tu veterinaria", "El control y el seguimiento, automáticos"): siguen
   del orden de 30 px de letra (va a arte; ya anotado en r1).
6. Duración 53,2 s: sigue ~8 s sobre el techo de ~45 s con diálogo. No bloqueante (decisión del coordinador); no se puede
   recortar parte 2 sin bajar del 50 %.

## Veredicto
Sin defectos de gravedad alta ni media en sonido/ritmo ni en guion/datos. Mezcla correcta (-14,0 LUFS, -4,1 dBTP, voz ≥ 16,4 LU
arriba), pausas de comedia intactas, P4b en movimiento, cierre 3,6 s sobre la acción, datos respaldados. Apto por mi parte;
corregir si hay ronda los textos de guion.txt/fuentes.md (1-2) y, opcional, el SFX del frasco (3).
