# vete-control · revisión de sonido/ritmo y guion/datos · ronda 3 (render final)

Revisor independiente. Sobre `renders/vete-control-final.mp4` (53,167 s, 1080x1920, 30 fps, h264 ~3,5 Mb/s, AAC 48 kHz
197 kb/s, render 12:51 UTC, posterior a la mezcla de 12:22) y los stems de `assets/audio/`. Sin Chrome, sin `tiempos.mjs` ni
nada que cobre Speech-to-Text. Cuadros con ffmpeg del mp4 final: pase del frasco a 10 fps, P4b, P1g, Q1, Q4 y cierre.

## Mezcla
- Audio del mp4 = `mezcla.wav` (correlación 0,9998, desfase 0).
- Integrado **-14,0 LUFS** ✓ · true peak **-4,1 dBFS** ✓ · pico de muestra -4,15 dB, flat factor 0: sin clipping ✓ · LRA 6,6.
- Voz sobre música+SFX por tramos de 0,5 s (`medir.py`): **mínimo 16,4 LU**, mediana 29,7. Ningún tramo < 6 LU ✓.

## SFX en acciones visibles
- **Frasco (P4b):** el `k-plastico` arranca en 18,00 (medido en stem-resto). En el mp4 el brazo de Gerardo avanza
  17,4-17,8, el frasco asoma en su mano a ~17,85 y está agarrado a 17,9-18,0. El sonido cae en el agarre (≤ 0,15 s después de
  que se ve): coincide ✓. Lo de r2 queda resuelto.
- **Q4 rehecho** (43,13-49,56): campanita 43,15, voces en cada plano corto (0,5-0,9 s, corte por línea), tics + ding del
  contador 46,51/46,91 justo cuando pasa 19 → 20 de 22, ladrido 48,10 sobre Coco contento antes del corte a Gerardo, whoosh y
  pop del cierre ✓. En Q4c la mano de Inés apoyada en Coco y el otoscopio bajado: acción suave, no pide SFX.
- Q1: plástico del frasco a 27,75 con el pase Inés → Gerardo ✓. Resto igual que r2 (tachones, otoscopio, plata, puerta +
  campanita, rascado/orejas, birome y cruz, hombros, stinger, cartel, tablet/vibra/noti, cajón, Llamar + tono) ✓.

## Ritmo
- Planos > 3 s: P4b 17,41-21,69 (4,28 s), en movimiento todo el tramo (push-in de hombro a 3/4 de Gerardo, tres globos
  distintos); Q3b 3,02 s y el cierre. Aceptables, igual que r2.
- Cierre 49,56-53,17 = **3,6 s**, tarjeta "Comentá CONTROL" entera desde el primer cuadro, voz a +0,03 ✓.
- Pausas: "Se le veía bien." termina 13,89 → "Se le veía." 14,59 (**0,70 s**) ✓; "Venís." 0,14 s tras la pregunta ✓; regla de
  tres intacta ✓.

## Guion y datos
- Tomas usadas (`partes/procesar.sh`) contra `medidas.tsv`: 01-a "coco", 02-a, 03-b, 04-b, 05-a, 06-b, 07-b "oído", 08-a, 09-a,
  10-a, 11-a "aunque lo veas bien", 12-b "no vengo", 13-a, 15-d "ya tenés turno", 16-b, 17-a, 18-a, 19-a, 20-b, 21-a, 22-b: todas
  coinciden con guion.txt ✓.
- "Comentá CONTROL": en pantalla (recuadro verde), en la voz y 1.ª línea de `descripcion.txt`, antes de la línea de la
  videollamada ✓. Cartel "Una automatización más tarde…", sin "Scalerics" ✓. Rubro "VETERINARIAS" en el cuadro 0 ✓.
- Solución: (53,17 - 27,6) / (53,17 - 2,2) = **50,2 %** sin el cartel ✓ (justo).
- guion.txt al día con lo que se ve (tiempos 53,2 s, P4 con corte en el pase, Q4c con el otoscopio bajado y la mano en Coco) ✓.
  fuentes.md corregido (pata de adelante, "Vinieron a control" en la afirmación 3) ✓. 16 × $ 900 = $ 14.400 ✓. Sin "bot",
  sin rayas largas, voseo y plural ✓.

## Defectos (todos bajos, ninguno bloqueante)
1. `fuentes.md` línea 76 ("Números del caso"): sigue diciendo "Controles hechos: 6 → 20 de 22"; en pantalla es "Vinieron a
   control". Y "(los 2 que faltan quedan en Para llamar: 2)" mezcla el mes con el panel de la semana. Solo texto.
2. `fuentes.md` afirmación 1: "en la parte 2 Inés revisa el oído de Coco con el otoscopio"; ahora se ve que ya terminó de
   revisarlo (otoscopio bajado). Solo texto, el respaldo vale igual.
3. Campanita de Q4 (43,15) sin nadie que entre (ya anotado en r2; se lee como espejo de P2). Aceptable.
4. Duración 53,2 s, ~8 s sobre el techo de ~45 s con diálogo (decisión del coordinador; no se puede recortar parte 2).

## Veredicto
**Apto.** Sin defectos de gravedad alta ni media en sonido/ritmo ni en guion/datos. El SFX del frasco ahora coincide con el
agarre; Q4 tiene sonido en cada acción visible; mezcla dentro de la vara.
