# estetica-te-toca · revisión de sonido y ritmo · ronda 1 (05-12)

Sobre `renders/estetica-te-toca-final.mp4` (46,02 s, 1080x1920, 30 fps, AAC 48 kHz 192 k).
Stems: regenerados con `MEDIR=1 node gen.mjs` en una COPIA del proyecto en el scratchpad (la mezcla que salió es
idéntica byte a byte a `assets/audio/mezcla.wav` del proyecto, así que los stems corresponden a lo renderizado). No se
tocó nada del proyecto salvo este informe.

## Mediciones (pasan)

| Medida | Valor | Vara |
|---|---|---|
| LUFS integrado | -14,0 | -14 ✓ |
| True peak | -3,2 dBFS (sample peak -3,4) | ≤ -1,5 ✓ |
| Clipping | ninguno (flat factor 0) | ✓ |
| LRA | 7,8 LU | ✓ |
| Voz sobre música+SFX (momentánea, tramos de 0,5 s) | +9,7 a +26 LU en todos los tramos con voz | ≥ 6 ✓ |

El único tramo "malo" de `medir.py` (28,5 s, -5,9) es falso positivo: es la cola de "¿Ya? Si no se casa nadie." a
-37 LUFS cuando ya terminó de hablar (la voz termina a 28,14). Voces parejas entre sí (-8 a -12 LUFS momentánea).

Sincronía burbuja/voz (voz por silencedetect sobre el stem): todas las burbujas aparecen entre -0,2 y +0,15 s del
arranque de su voz y se van con ella. Rótulos con su pop dentro de ±0,1 s (verificado "Le toca cada 35 días" a 5,6,
"47 clientas" a 13,8). SFX en cada acción visible que revisé (interruptor, papel, ficha, rótulos, cortes, feed, tres
dedos, tecleo, cartel, tablet, Guardar, vibra, notificación, Reservar, Reservado, la cuenta 10→13, giro de la tablet,
agenda llena, AVISO, línea chica).

## Defectos

| # | Segundo | Gravedad | Defecto |
|---|---|---|---|
| 1 | 0-46 | **media-alta** | **Duración 46,0 s**: pasa el techo de ~45 s para diálogos (CLAUDE.md, "El guion") y 6,5 s más que el plan (39,5). Recortes en #2-#5 (~3-4 s sin tocar el chiste). |
| 2 | 21,02-26,08 | **media** | **5,1 s seguidos sin voz** justo después del cartel (Q1 general 21,28-22,43 · ficha 22,43-24,38 · living 24,38-25,58 · aviso 25,58-26,08). La mezcla cae a -25/-32 LUFS momentánea (24,5 s: -32, 18 LU por debajo del diálogo): el reel se desinfla en el punto donde más se cae la retención. Recortar: Q1 general a ~0,6 s (-0,5), living a ~0,8 s (-0,4), arrancar "¿Ya?…" 0,2 s después del corte al aviso (-0,3). |
| 3 | 28,14-31,73 | media | 3,6 s sin voz (Reservar 28,6 · Reservado 28,8 · panel 29,92-31,52). El panel "Les toca esta semana" dura 1,6 s: bajarlo a ~1,0 s (-0,6) sin perder el 10→13. |
| 4 | 6,38-8,03 | baja-media | Pausa de P3 ("$ 12.600") de 1,65 s sin voz. No es la pausa del remate; con 1,0-1,1 s alcanza para leer (-0,5). |
| 5 | 42,38-46,02 | baja-media | Cierre de 3,64 s (vara 8c: 2,5-3 s; tope pedido ~3,6). La voz l10 dura 3,37 s; con atempo 1,08-1,1 (hoy 1,04) y cortar 0,1 s de cola queda en ~3,2 s. |
| 6 | 26,08-26,70 | **media** | **"¿Ya?" no se entiende.** El STT (4 modelos de Google, en el stem de voz y en c4.wav suelto) nunca lo oye; uno lo transcribe "Sam". Además queda pegado a "Si no se casa nadie" con solo ~0,12 s de silencio (26,68-26,80): la pregunta pierde su gesto. La burbuja lo salva sin sonido, pero con sonido suena a sílaba borrosa. Retomar "¿Ya?" más abierto ("¿Ya?!") y dejar 0,25-0,3 s antes de "Si no…". |
| 7 | 17,6-18,6 | baja-media | **"pasales precio"** se oye "pasa el precio" (default y latest_short) o "pasteles" (según el constructor). El sentido se mantiene a medias; la burbuja lo dice bien. Si se retoma algo, rehacer esta frase con "pa-sa-les" marcado. "Felicitalas" lo oyen "felicitarlas / felicita las" (aceptable). |
| 8 | 11,31-12,86 | baja | Ritmo del remate: la pausa antes de "Te espero." es buena (0,63 s, con Lorena bajando la ficha) y se oye claro ("te espero", conf. 0,84-0,91 aislado). Pero después del remate hay solo 0,32 s (12,54 → corte a P5 12,86): poco aire para que pegue. Y la música sigue igual por debajo: la vara 8d sugiere la música que se corta seca en el remate. Propuesta: cortar o bajar en seco la cama en 11,3 (la pausa) y volver con el whoosh de P5; +0,2 s de aire después de "espero". |
| 9 | 37,16 | baja | Interruptor de la lupa en Q4 sin acción visible: la lámpara ya está prendida en el primer cuadro del corte (37,1). O se ve prenderse, o se saca el SFX (o se cambia por un tic). |
| 10 | 0-4,08 | baja | P1 dura 4,1 s en el mismo plano (solo cambia la burbuja a 2,65). Aceptable porque es el cuadro 0 con diálogo, pero un push-in leve ayudaría. |

## Lo que dice la voz (STT sin pistas, modelo latest_long, stem de voz)

"caro tanto tiempo qué te trae · se casa mi prima · y en marzo se casaba mi amiga · y no se casa nadie más · mi hermana
en dos años · **te espero** · vale alguna se comprometió · **[felicitalas y pasales: no lo oye]** precio · un aviso
automático más tarde · **[ya: no lo oye]** si no se casa nadie · vale alguna se comprometió · que se casen tranquilas ·
caro qué te trae · me tocaba · mirá vos sin casamiento · comenta aviso y te mando cómo funciona para tu centro de
estética". Todo lo demás coincide con guion.txt.

## Recorte sin perder el chiste (suma ~3,3 s → ~42,7 s)
Q1 general -0,5 · living -0,4 · arranque de c4 -0,3 · panel -0,6 · pausa P3 -0,5 · cierre -0,4 · cola de P5b/cartel -0,2
(el arranque del cartel puede pisar 0,2 s la cola de "precio") · Q3c después de "Que se casen tranquilas" -0,2 ·
y quedan +0,2 para el aire después de "Te espero." No tocar: la pausa antes de "Te espero.", el remate del remate
(P5 completo), ni Q4.

## Veredicto
Mezcla técnicamente correcta (loudness, picos, voz sobre el resto, SFX completos). Nada de gravedad alta en sonido.
Para entregar: #1 (duración), #2 (hueco de 5 s) y #6 ("¿Ya?") son los que pediría corregir; el resto es pulido.
