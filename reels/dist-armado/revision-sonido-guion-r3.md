# dist-armado · revisión de sonido/ritmo y guion/datos · ronda 3 (final, revisor independiente)

Sobre `renders/dist-armado-final.mp4` (45,67 s, AAC 48 kHz). Stems con `MEDIR=1 node gen.mjs` en una copia
(`renders/qa-r3/sa/copia`): la `mezcla.wav` sale idéntica bit a bit a la del repo (md5 589a3ce8…), así que los stems
corresponden a este render. STT: Speech-to-Text es-UY (y es-AR en las dudosas), sin pistas de frase, sobre el MP4, el
stem de voz y la toma sola. Cuadros: `renders/qa-r3/sa/hojaA.png`, `hojaB.png`, `panel.png`, `p486.png`. Sin Chrome,
sin commits. Temporales en `renders/qa-r3/sa/`.

## Mediciones
| Qué | Resultado | Vara |
|---|---|---|
| Integrado | **-14,1 LUFS**, LRA 4,9 | -14 ✓ |
| True peak | **-2,7 dBTP** (muestra -2,7 dBFS) | ≤ -1,5 ✓ |
| Clipping | flat factor 0, 2 muestras en el pico | ✓ |
| Voz contra resto (medir.py, ventanas pareadas de 0,5 s) | mediana **+24,8 LU**, mínimo **+13,0** | ≥ 6 ✓ |
| Tramos sin voz (medir-sfx.py, MP4) | máximo **-31,2** (25,5 s), resto ≤ -31,6 | ≤ -31 ✓ (margen 0,2) |
| Cierre (tarjeta) | 42,61 → 45,67 = **3,06 s** | 2,5-3 (0,06 de más, BAJA) |
| Parte 2 + cierre | 23,1 s de 45,7 (51 %) | ≥ 50 % ✓ |

Nivel por línea en el MP4 (momentáneo, energía media dentro de la línea / máx.):
r1 -12,8/-11,1 · d1 -13,8 · g1 -12,4 · **g2 -13,6/-12,3 · g3 -13,1/-12,4** (Δ 0,5 LU ✓) · r2 -12,6 · d2 -15,0 · d3 -14,9 ·
h1 -12,6 · h2 -14,4 · r3 -14,3 · h3 -13,4 · d4 -14,3 · r4 -14,1/-10,6 (con pausa interna) · g1b -12,3 ·
**h4 -13,6/-11,0 · h5 -13,2/-11,8** (Δ 0,4 LU ✓) · r3b -14,1 · r6 -12,9. La MEDIA de r2 (g2/h4 bajas) queda **resuelta**.

## STT (MP4, es-UY, 1.ª alternativa · otras)
r1 "Darío está todo" 0,93 · d1 "todo jefe" 0,95 · g1 "Rubén mi cigoto" (stem: "Rubén me llegó todo" 0,88) · g2 "todo aceite"
0,84 · r2 "Darío estaba todo" 0,93 · d2 "todo jefe" 0,93 · d3 "cambiado pero todo" 0,96 · **h1 "me quedo con el arroz" 0,98**
(r2 M3 resuelta) · h2 "con descuento" 0,93 · r3 "de cuento de qué" / "descuento de qué" 0,78 · h3 "de no haberlo pedido" 0,88 ·
narrador "un sistema de armado más tarde" 0,95 · d4 "el de al lado" 0,91 · r1b 0,97 · d1b 0,95 · **r4 "Club Y antes que el
camión" 0,83 / "lo vi antes que el camión" 0,87** · g1b como g1 · **g3 "puro arroz" 0,87** (stem: empate puro 0,73 / todo
0,74; toma sola: "todo arroz" 0,81) · h4 "sigo todo me hacés descuento" (la "ll" rioplatense, igual que r2) · r3b como r3 ·
h5 "de haberlo pedido" 0,94 · r5 "no" 0,97 · r6 "Comentá armado y te mando cómo funciona para tu distribuidora" 0,94.
Burbujas = guion.txt = audio en todas (cuadros hojaA/hojaB): "Me quedo / con el arroz.", "Lo vi. Antes / que el camión.",
"Todo arroz.", "Llegó todo." + "¿Me hacés descuento?", "No."; entran con la voz, ninguna tarde.

## Defectos
### ALTA
Ninguno.
### MEDIA
Ninguno.
### BAJA
1. **30,19 s "Lo vi." (r4, toma nueva 14c)**: "lo vi" sale en ~0,4 s pegado; el STT lo da como 2.ª opción ("Club Y" /
   "Rubí" primero, en el MP4, en el stem y en la toma sola). "Antes que el camión" se oye perfecto y la burbuja lo dice.
   Escucharlo una vez; si no se entiende "lo vi", regenerar solo esas dos palabras más separadas.
2. **34,68 s "Todo arroz." (g3)**: con el pop ya sacado, el STT sigue oyendo "puro arroz" en el MP4 (en la toma sola,
   "todo"). Es la "T" suave de la toma bajo la cama de la rotisería; la burbuja lo dice. Escuchar.
3. **Tarjeta de cierre 3,06 s** (42,61-45,67): 0,06 s sobre el máximo de 2,5-3. Recortar 2 cuadros de cola si se rehace
   el render; no amerita re-render solo por esto.
4. Persisten de r2, sin cambio: "me llegó" de g1 con la "ll" débil (STT "mi cigoto" con cama, bien en el stem); "¿Descuento
   de qué?" con la "s" corta ("de cuento"); Darío ~2 LU debajo de Rubén (aceptado en r2).
5. `fuentes.md` todavía lista `sorbo.wav` entre los SFX usados; se sacó en r2. Cosmético.

## Guion y datos
- Líneas nuevas: **"Me quedo con el arroz."** se entiende sin ambigüedad y arma el "Con descuento." **"Lo vi. Antes que el
  camión."** le da a Rubén la réplica seca de dueño que va un paso adelante (el callback de "¿Está todo?" ahora tiene
  remate, y "antes que el camión" repite la idea del producto sin sonar a aviso). Con "No." al final, Rubén queda picante
  contra la situación (Héctor y su descuento), sin burlarse de nadie que mira. ¿Un dueño se lo manda a otro? Sí.
- Números y nombres coherentes: almanaque "DICIEMBRE · 1" + panel "Noviembre · 486 · 23 · 0 · $ 0" (r2 M1 resuelta; el
  panel llega a los valores finales a 42,2 s, antes de la tarjeta); hoy 22/22/2 (el 2 en verde); 2318 Graciela arroz B-2 /
  2319 Héctor aceite B-3; flete $ 4.200 y 10 % solo en el rótulo del caso; chip "Súper Héctor" en P5 y Q5.
- Cierre "Comentá ARMADO y te mando cómo funciona para tu distribuidora": en pantalla (42,7 s), en la voz (r6) y en la
  1.ª línea de descripcion.txt; línea de videollamada antes de los hashtags ✓. Cartel sin "Scalerics" ✓. Rubro en el
  cuadro 0 ✓. Sin marcas reales, sin cifras del mundo real, voseo y ortografía correctos en burbujas, paneles y descripción.
- Portada: `t` 6.75, "Martes, 11:20." / "Todo aceite." / DISTRIBUIDORAS, navy, velo 11,18,32, verde ✓.

## Veredicto
**Entregable en sonido/ritmo y en guion/datos.** Sin altas ni medias. Las bajas 1-2 son para escuchar una vez (las
burbujas cubren el sentido sin sonido).
