# parrilla-comanda · revisión de sonido y ritmo + guion y datos · ronda 3 (FINAL, revisor independiente, 03-12)

Material: `renders/parrilla-comanda-final.mp4` (08:48, 46,08 s audio / 1382 cuadros = 46,07 s, AAC 48 kHz 192k con
`-cutoff 16000`, `paso10.sh` de ganancia lineal). La mezcla del render es `assets/audio/mezcla.wav`: correlación de envolventes
mp4/mezcla 0,9999 con desfase 0. Cuadros cada 0,25 s en `renders/qa-sonidoguion-r3/hoja0..7.png` (6 s por hoja, 8x3; índice
i = segundo 6·hoja + i/4), 30 fps en `p6-30fps.png` (17,0-18,3), `q6-30fps.png` (40,3-41,7), `tarjeta-30fps.png` (42,9-43,2) y
cuadros enteros `full-*.png`. STT con `herramientas/tiempos.mjs` y guion neutro ("hola", sin pistas) sobre tramos del MP4,
de la mezcla y de la voz suelta. **No se escuchó con oído humano: niveles, envolvente y STT.**

## Veredicto
**Sonido: pasa, sin ALTAS ni MEDIAS.** **Guion y datos: 1 ALTA** · el inserto Q6b (40,93-41,53) que tenía que hacer entender
"Costumbre." es 0,6 s de pantalla marrón lisa, sin objeto (regla explícita de 8b) y no se lee como "abajo de la tabla no hay
nada". Todo lo demás de r2 quedó resuelto o en BAJA. **No se entrega hasta corregir Q6b** (cambio chico: un plano, sin tocar
audio; los SFX de Q6b ya están).

## Sonido · medido sobre el MP4 final
- **Integrado -14,0 LUFS · true peak -2,4 dBTP** (≤ -1,5 ✓) · pico de muestra -2,58 dBFS · flat factor 0, sin clipping · LRA 8,1.
- **Voz sobre el resto** (`medir.py`, ventanas pareadas de 0,5 s, stems con la ganancia final): mínimo **+22,9 LU** (criterio
  viejo de máximos +18,2). Ningún tramo con voz < 6 LU.
- **Techo de efectos** (`medir-sfx.py` sobre el MP4, tramos sin voz): máximo **-31,5** ✓.
- **Corte de 16 kHz:** no se nota en la voz. Las voces de Gemini casi no tienen energía arriba de 12 kHz; lo que había arriba de
  16 kHz en la mezcla era -59 dBFS RMS (aire de SFX) y en el MP4 queda en -73. Instagram recomprime igual. OK.
- **Pausas del chiste:** fin de "Ya sale…" 13,93 → "Ya salimos nosotros." 14,60 (0,67 s) ✓; corte a Raúl 18,70 → "Ya salió." 19,00 ✓.
- **Tarjeta de cierre:** aparece en 43,10 (`tarjeta-30fps.png`) hasta 46,07 = **2,97 s** ✓ (≤ 3). Entra sobre "comanda".
- **Proporción:** parte 1 0-20,81 · cartel 20,81-23,13 · parte 2 + cierre 23,13-46,07 = 22,94 s = **49,8 %** (con el cartel, que ya
  es "la solución más tarde", 54,8 %). Se da por cumplida la "mitad o más".
- **Panel de la noche:** el último renglón "Entraña: agotada a las 21:50" aparece ~39,6 y queda hasta 40,38 (≥ 0,8 s) ✓ (M1 de r2).
- **SFX contra acciones visibles:** los de r2 siguen en su lugar y se corren con `T`; nuevos de r2 verificados en `gen.mjs`: pop
  del rótulo de la comanda (6,18) y de las entrañas (17,12), madera de la tabla en Q6 (40,68), whoosh a Q6b (40,89) y a Q6c (41,49),
  "Lista" y su aviso +2 dB. Sin acciones mudas.

## STT sobre el MP4 (guion neutro)
- **"Dos entrañas"**: sigue al límite. MP4 0-3,15 "2 entrañas…", 0,05-3,15 "2", 0-1,6 "vos"; Q1 23,3-26,5 "vos", 23,2-26,6 "2",
  23,3-25,0 "vos". **La mezcla sin AAC da lo mismo** (0-1,6 "vos", 0,05-3,15 "2") y la voz suelta/stem "2": no es el AAC ni el corte
  de 16 kHz, es la /d/ de la toma (arranca de -55 a -16 dB en ~10 ms; el prevoceo lo comió el `silenceremove` a -45 dB de
  `medir-tomas.sh`, antes del `adelay=60`). BAJA (la burbuja lo dice escrito).
- **"COMANDA"**: 42,5-46,08 "Comenta comanda y te mando cómo funciona para tu parrilla" ✓.
- **Los "Ya"**: P1 3,0-3,8 "ya sale" ✓ · P3 7,8-8,7 "ya sale" ✓ · **P5 f4 13,0-14,5 "ya sale" ✓** (en r2 la voz suelta daba
  "sale") · s4 "ya salimos nosotros" ✓ · r2 "ya salió" ✓ · Q1 26,6-27,5 "ya sale" ✓ · Q5 "ya ya salió" (¿Ya? + Ya salió.) ✓.
- Resto: "queda una tela marco" (= te la marco) ✓, "costumbre" ✓.

## Guion · puntos de r2 verificados
| r2 | estado r3 | dónde |
|---|---|---|
| M1 "Costumbre." a medias | **peor resuelto: ver ALTA 1** | Q6 40,38-41,53 |
| M2 pantalla cortada en Q6 ("S…", "Hoy:") | **resuelto**: Q6 sin la pantalla | `full-40.6.png` |
| M3 reveal de P6 | **mejorado → BAJA 2**: la comanda arranca tapada (17,10-17,30) y aparece en 17,33 al correr la tabla; sigue chica y Raúl no la mira, el inserto 18,15 la remata | `p6-30fps.png` |
| B1 proporción 48 % | **resuelto** (49,8 %) | |
| B5 "¡Ya sale!" de espaldas | igual (BAJA 4) | 3,25-3,5 |
| B6 f4 "sale" | **resuelto** (STT "ya sale") | |
| B7 contadores antes que el reloj | igual (BAJA 3) | 28,0-29,25 |
| B8 chip 22:05 aplastado | sigue el pop en el primer cuadro (6,86, hoja1 i3): para arte, no es guion | |

**Coherencia de horas y cifras (todo cierra):** chips 21:40 (P1/P2) → 22:05 (P3) → 22:25 (P4) → 22:40 (P5/P6); Q1 21:40 →
Q5 21:54 → Domingo 0:50. Libreta y papel "M 9 · 21:40 · 2 ENTR. JUG. · 1 PROV." = celular "Mesa 9 · 21:40" (Entraña ×2 Jugosa,
Provoleta ×1, "Enviada · 21:40") = pantalla "Mesa 9 · 21:40 · Fabián · 2 Entrañas JUGOSA · 1 Provoleta" = "Mesa 9 · 14 min ·
Entregada ✓" a las 21:54. Mesa 9 0→5 min con el reloj 21:40→21:45; Mesa 12 19/20/21/22 con 21:42/43/44/45 (= reloj − 21:23),
roja al pasar 20 y aviso "hace 20 min"; Mesa 4 15/16/17 → "Lista". Stock: Entraña quedan 6 → 4 al enviar → "queda 1" en Q4 →
"agotada"; Vacío 9 y Tira 12 iguales en Q1 y Q4. Panel: 112 cubiertos, 61 comandas, Perdidas 0, Mesas que se fueron 0, "agotada
a las 21:50" (entre 21:45 y 21:54 ✓). "4 × $ 1.500 = $ 6.000" cuenta bien y la mesa tiene cuatro.

**Ortografía en cuadros (sin errores):** PARRILLAS · Sábado, 21:40. · Dos entrañas, jugosas. Y una provoleta. · ¡Ya sale! ·
15 comandas colgadas · La comanda de la mesa 9 · ¿Y lo nuestro? · Ya sale. · Raúl, ¿y la de la nueve? · ¿Qué nueve? · Ya sale… ·
Ya salimos nosotros. · Mesa 9 que se fue: 4 × $ 1.500 = $ 6.000 · 2 entrañas jugosas, listas · Ya salió. · 2 entrañas, para nadie ·
Un sistema de comandas más tarde… · Comanda · Fabián · Enviar a la parrilla · Enviada · 21:40 · Comandas · Nueve. Jugosas. · Del
celular a la parrilla, al instante · Cada mesa con su reloj y aviso si espera de más · Espera de más · Celular de Fabián · Mesa 12
espera hace 20 min · Mesa 4 · lista para llevar · ¿Hay entraña? · El stock de cortes se descuenta solo · Queda una. ¿Te la marco? ·
agotada · Enviada a la parrilla · ¿Ya? · Entregada ✓ · Parrilla Raúl · la noche · Cubiertos · Perdidas · Mesas que se fueron ·
Entraña: agotada a las 21:50 · Costumbre. · Comentá COMANDA y te mando cómo funciona para tu parrilla · Comandas del celular a la
parrilla, con reloj y stock · scalerics.com. `descripcion.txt`: COMANDA en la línea 1, videollamada antes de los hashtags ✓.

## Defectos

### Gravedad alta
A1. **40,93-41,53 · Q6b es una pantalla marrón lisa de 0,6 s** (`renders/qa-sonidoguion-r3/full-41.0.png`, `q6-30fps.png` del
   0,633 al 1,200): madera marrón sin textura ni borde reconocible, una punta de dedo naranja arriba y un borde a la izquierda; hay
   bandas de degradé (Instagram las va a empeorar). Es exactamente lo que prohíbe 8b ("que no haya pantallas lisas sin objeto"), y
   el callback no funciona: en P6b el papel ocupaba el centro, acá no hay nada que diga "acá estaba la comanda" (ni la tabla, ni la
   mancha de grasa, ni la parrilla). El que mira ve un cuadro vacío y después "Costumbre.". Además Q6 (40,38-40,93,
   `full-40.6.png`) muestra la mano con la pinza sobre la parrilla y la tabla atrás: no se lee "corre la tabla". **Esperaría:** un
   solo plano de ~1 s en el encuadre de P6 (`p6-30fps.png` 0,30-0,50: Raúl, la tabla, el mostrador) donde la tabla se corre y queda a
   la vista el mostrador vacío (o la mancha de grasa donde estaba el papel), o Q6b con la tabla corriéndose en cuadro y el borde de la
   parrilla para dar escala. Sin audio que tocar.

### Gravedad media
Ninguna.

### Gravedad baja
B1. 0,0-1,6 y 23,3-25,0 · "Dos" sigue al límite de "vos" (STT 50/50 según la ventana, también en la mezcla sin AAC). Origen: el
   `silenceremove` a -45 dB de `partes/medir-tomas.sh` al recortar la toma `01-susana-c` (antes del `adelay=60` de `procesar.sh`).
   Recortar la toma con umbral -60 o tomar otra. La burbuja lo dice escrito: no frena.
B2. 17,33-18,15 · P6: la comanda aparece al correr la tabla (bien), pero ocupa ~5 % del ancho, a la derecha, y Raúl parpadea justo
   ahí (17,33-17,43) y mira las entrañas. El reveal se lee gracias al inserto de 18,15. Opcional: que Raúl baje la mirada al papel.
B3. 28,0-29,25 · Q2: con el reloj en 21:40 la Mesa 12 pasa 16 → 17 y en 21:41 sigue 17 antes de 18 (Mesa 4 igual, 13 → 14): los
   contadores cambian a destiempo del reloj (hoja4 i16-i21). Desde 21:42 todo cierra.
B4. 3,25-3,5 · "¡Ya sale!" sale de una cabeza de espaldas al fondo (Fabián no se identifica en el plano). Igual que r1/r2.
