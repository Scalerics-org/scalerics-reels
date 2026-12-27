# taller-mas-o-menos · revisión de sonido y ritmo · ronda 2 (sobre renders/taller-mas-o-menos-final.mp4, 30 fps, 1545 cuadros, 51,5 s)
Medido con ffmpeg y numpy; bocas, burbujas y golpes mirados cuadro por cuadro a 30 fps en los tramos listados al final. NADIE lo escuchó: lo que depende del oído va marcado (oído). STT no se volvió a correr.

**ALTA: ninguna. MEDIA: ninguna. Por sonido y ritmo se puede entregar.** Los tres BAJA son opcionales.

## BAJA
1. **1,39 · 2,92 · 11,08 · 31,29 · 44,92 · 46,39 · 46,59 · el "tic" de levantar la vista pega a -12 dBFS de pico**, el efecto más alto del reel (los demás, -15 a -28) y de unas pocas muestras. En 1,39 y 44,92 cae 40-60 ms después de que arranca "Y…", donde puede oírse como un chasquido de la voz (oído). En 46,39 y 46,59 suena dentro de la pausa muda: coincide con los gestos de Walter y Maxi, así que tiene sentido, pero el golpe es fuerte para un silencio. Sugerencia: `techo` de -38 a -43 en todos.
2. **14,375 · "¿No eran doce?" sigue arrancando con un escalón** (0 → 0,016 en una muestra, ~-36 dBFS; en r1 era 0,020). El fundido de 7 ms no lo agarra: la toma trae ~5 ms de cero al principio y el fundido se gasta casi todo ahí. Sugerencia: en w10, sacar esos 5 ms antes del fundido. Muy bajo; difícil de oír en un celular.
3. **17,51-17,68 y 18,85-18,94 · cero digital** (ni aire) entre "Sí." y "Yo entendí menos." y antes del corte a P4: el `aire` termina en T.w12. En el resto de las pausas hay aire (-48/-58). Sugerencia: llevar el `aire(T.p3w, ...)` hasta T.p4.

## Los puntos de r1, uno por uno
1. "Yo leo quince." (5,80, 05-b entera): **resuelto.** Una sola curva: 190 → 226 → 123 Hz y cae a ~93-77; sin uniones ni clics. Dura 1,01 s. (timbre: oído)
2. Música y cortes: **resuelto.** El resto pasa de -31/-38 dB a -48/-58 en 4,07 y 16,59, y de -36/-41 a -50/-58 en 46,27 (salvo los tics, BAJA 1). Voz-resto mínimo 8,3 LU, mediana 22,7: ningún tramo por debajo de 6.
3. Clic en la cola de "nada." y los dos más chicos (w10, o24): **resuelto**, no aparecen saltos aislados en las tres colas.
4. Escalón de "¿No eran doce?": **parcial**, ver BAJA 2. Las demás voces arrancan limpias.
5. "Tic" sin acción en el techo vacío y en el corte a los tres: **resuelto**, sacados.
6. Aviso del celular: **resuelto.** Suena con la pantalla del aviso (33,6); la hoja abre 34,2 y el toque en "Aprobar" cae con el dedo (35,3).
7. Walter levanta el celular: **resuelto**, roce en 42,23 con el corte (pico -18 dBFS).
8. La invitación a 1,15: **resuelto.** ~6,2 sílabas por segundo (antes ~7). Termina en 51,32, 0,18 s antes del final; no se corta.

## Tomas cambiadas
- **"Leés mejor vos, Óscar." (6,99-8,34, 06-b entera, 1,06):** sin corte interno; pausa corta antes de "Óscar", cola que cae a -65 dB antes del corte de 8,42. La burbuja trae el nombre.
- **"Yo leo quince."** y **el CTA:** puntos 1 y 8. "PRECIO" crece en la tarjeta con la palabra (~48,57).

## Sincronía a 30 fps
Burbujas: 1-2 cuadros antes o junto con la voz. Bocas: abren con la primera energía audible y cierran con ella en "Yo leo quince.", "Leés mejor vos, Óscar.", "Sí. Yo entendí menos.", "Cien pesos.", "Justos." (22,07: abre después de la "j"), "Eso entendí.", "Yo no leo nada." y el CTA. La voz del CTA entra ~1 cuadro antes del corte: no molesta. Boleta: cae en 8,77, golpe desde 8,80 (pico 8,87). Toque de tablet, total, giro de la tablet, aviso, Aprobar y rótulos de P4: a 1-2 cuadros. Audio del MP4 contra la mezcla: 1 ms.

## Lo que está bien
-14,0 LUFS, pico real -3,0 dBTP, sin clipping. Sin voz, máximo -31,4. Voces entre -11,0 y -14,3. Ningún plano pasa 3 s sin cambio (Q5 dura 5 s con el mismo encuadre, con gestos y tres voces). Pausas: techo vacío 0,62 · P3w 0,50 · "Justos." 0,40 · "Yo no leo nada." 0,56. Cierre 3,22 s, apenas sobre 3 pero con voz casi todo el tiempo. Parte 2 + cierre 51 %.
"oyó:" contra guion: como en r1; 05-b figura "Julio 15" y 06-b "Lee mejor voz Oscar", errores de transcripción compatibles con lo escrito, y la burbuja lo aclara.

## No comprobado
Timbre, acento y gracia de las voces (oído), en especial "Yo leo quince.", la "s" injertada de "Justos." y "¿y mi aumento?". La sincronía de boca de las otras líneas se miró solo a 2 cuadros por segundo.
