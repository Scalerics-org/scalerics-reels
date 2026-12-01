# gym-baja · ronda 2 de revisión (01-12, sobre renders/gym-baja-final.mp4 de 44,4 s)

## Guion y datos (veredicto: publicable; corregir 1, conviene 2)
1. MEDIA 37,5-39,5 Q5 remate "De la tarde. Me paso a la de las siete.": "las siete" se entiende 19:00 y el chiste (7 de la mañana) se pierde; la ficha nunca muestra "Spinning 18:00 → 7:00 ✓" que pedía el plan. Arreglo: "…a la de las siete de la mañana" en voz y burbuja y/o mostrar el cambio en la ficha después de la frase.
2. BAJA/MEDIA 12,5-13,5 rótulo "Nadie le avisó que faltaban" ambiguo: "Avisos de que faltaba: 0" o "Nadie avisó que faltaba".
3. BAJA cierre 40-44: el 12 abierto y vacío del plan no aparece (se ven 6, 9, 14, 16, 19). Opcional encuadrarlo.
4. BAJA descripcion.txt "te mando" → "te mandamos" (Scalerics en plural).
5. BAJA portada: "SCALERICS" chico a y≈1660 (fuera del 4:5); el `chica` en mayúsculas sale tan grande como el `grande`.
6. BAJA línea chica final poco concreta: "Asistencia y aviso al que deja de venir · scalerics.com".
- Para arte: a 6,5 s en el montaje los números de lockers se superponen ("13 11", "18 16") en el cuadro de transición.

## Director de arte (veredicto: NO publicable; corregir 1-9 y 11 como mínimo). Cuadros en renders/qa2/arte/
1. ALTA 32,2-40,6 Q5: la banana pelada en la mano de Nacho atraviesa mejilla y mentón al lado de la boca mientras habla; a 40,0 pisa la nariz (hr/z32.5, z38.5, z40.2, t40.0).
2. MEDIA 32,2+: Nacho entra a Q5 con la banana ya pelada en la cara; el plan: la saca y la muerde al final (40,18). Se pierde el remate.
3. MEDIA-ALTA 30,2-30,5: Nacho de perfil, boca rosada y dientes sobresalen del contorno de la cabeza (hr/k2, t30.25).
4. MEDIA 13,4-14,0 y 29,2: el ojo lejano de Nacho asoma por fuera del perfil (hr/m13.5, t13.75).
5. MEDIA 29,0-29,5: brazo en escorzo como cilindro con tapa de piel (muñón) (hr/k1).
6. MEDIA 16,3-16,8: el micrófono de la vincha de Mauro en primer plano sobre la boca/mejilla de Nacho; cabeza de Mauro cortada a la izquierda (hr/k3).
7. MEDIA 13,6-15,0: el locker 12 abierto sin puerta (se esfuma con su chapa); la mano de Nacho en el aire lejos del locker; la banana negra flota parada sobre la toalla (hr/t13.75, cortes/c14.06).
8. MEDIA 14,1-16,3 y 29,0: banana negra enorme (más larga que la cabeza) y con vetas se lee como trenza de pelo; en el corte a 16,3 pasa a chiquita (salto de escala); la agarra con el puño.
9. MEDIA 5,8-7,6 montaje: "13 11" pegados en la fila de arriba (6,3/6,9/7,4); chapa "13" de canto deformada al abrirse una puerta.
10. BAJA-MEDIA montaje: pinches verdes sobre las mochilas (t6.75); la notificación tapa la chapa "17"; tarjeta pegada al borde de abajo (m6.35); a 7,25 brazo blanco gigante cortado a la izquierda (t7.25).
11. MEDIA 12,0-13,3 planilla: la mano de Mauro que escribe es un bulto marrón tipo papa con tres rayitas (t12.0).
12. BAJA 19,4-20,2: la mano izquierda de Mauro bulto informe; celular diminuto antes del inserto.
13. BAJA Q5: manchas de sudor como óvalos grises (parecen suciedad/agujeros).
14. BAJA la toalla de Mauro con franjas verdes y flecos parece bufanda de fútbol.
15. BAJA 22,3-22,6 living muy abierto (Nacho ~20 % del ancho).
16. BAJA 40,6-44,4 tarjeta de cierre ~3,4 s (pide 2,5-3); el tercio de abajo son las manos-bulto de Mauro.
17. BAJA 21,6-22,3 rótulo de Q2 ya aparece sobre el inserto antes del corte al living.

## Sonido y ritmo (veredicto: publicable; recomienda 3, 1 y escuchar 4)
- Pasa: -14,1 LUFS, TP -2,4, sin clipping; voz-resto mínimo +10,1 LU; STT coincide; SFX en sincro; pausa antes del remate 0,71 s.
1. MEDIA huecos sin voz (6-8, 19,5-22,5, 26,5-31,5, 40-41) a -24,5/-28 LUFS: la cama suena a "subió la música" en Q3/Q4. Bajar la cama 2-3 dB en 19,4-22,3 y 27,1-32,2.
2. BAJA techo por efecto mal calculado: gen.mjs:274 supone +7 dB de ganancia final y es 8,5 (ganancia.txt): los efectos de techo -38 quedan en ~-29,5, los de -39 en ~-30,5. TECHO efectivo -39,5/-40.
3. MEDIA cierre 3,82 s (40,58-44,4), tarjeta 3,46 s; m10 dura 3,32 s (atempo 1,12) + 0,44 de aire. Dejarlo ≤3 s (atempo ~1,2 o que Mauro arranque tapando el final del mordisco).
4. BAJA "me paso" (38,9): por f0/energía debería oírse "PAso"; escuchar.
5. BAJA n1 (0,12 y 32,34) 198 Hz contra 125-162 del resto de Nacho.
6. BAJA n8 normalizada -19,1 (compensada en mezcla).
7. BAJA 26,1-32,36 6,3 s sin voz: recortar Q4 0,3 s ayuda.
8. BAJA gen.mjs:370: el `else { … pop }` del mordisco quedó dentro de un comentario //.
