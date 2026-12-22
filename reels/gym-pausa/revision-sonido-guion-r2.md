# gym-pausa · revisión de sonido, ritmo, guion y datos · ronda 2 (22-12)

Revisor independiente. No arreglé nada. Material: `renders/gym-pausa-final.mp4` (51,008 s, 08:43), `assets/audio/mezcla.wav`
y los stems `stem-voz.wav` / `stem-resto.wav` (los tres de las 06:31). Los stems ahora sí son de esta mezcla: la suma de los dos
pasada por la ganancia da el mismo nivel que `mezcla.wav` cada 3 s, con 0,0 a 0,5 dB de diferencia. El residuo de -4 dB que queda
sale del compresor del bus y del limitador, no de voces corridas. El desfase entre `mezcla.wav` y el mp4 es de 0 muestras.

No corrí `tiempos.mjs`, `medir-tomas` ni Chrome. El "oyó:" lo leí de `partes/rec/medidas.tsv`. `stt-uso.tsv` tiene 42
llamadas, una por toma, la última a las 03:30, así que la corrección r1 no volvió a cobrar STT. Saqué cuadros cada 0,5 s y
ráfagas de 10 fps en 7,0-8,4 y 29,0-31,1. Todo está en /tmp/claude-0/rev/gym-pausa-sg-r2/ (hoja0-8.png, zz.png, rot.png,
port-cmp.png).

## Números (todos pasan)

| Medida | r2 | r1 | Vara |
|---|---|---|---|
| Integrada (mp4) | -14,1 LUFS | -14,1 | -14 |
| True peak / sample peak | -3,3 / -3,29 dBFS | -3,0 | ≤ -1,5 |
| Clipping (flat factor) | 0 | 0 | 0 |
| LRA | 5,1 LU | 5,2 | — |
| Voz sobre resto (medir.py, ventanas pareadas de 0,5 s) | mínimo **17,6 LU**, mediana 28,6 (criterio viejo 17,0) | 18,7 / 32,6 | ≥ 6 |
| Máximo sin voz (medir-sfx.py sobre el mp4) | **-32,7 LUFS** (36,5 s, dings de Q3) | -33,5 | ≤ -31 |
| Loudness por línea (mp4) | de -12,4 (g5) a -14,9 (s17): 2,5 LU | 4 LU | — |
| Duración / cierre | 51,0 s / 3,09 s (47,88-50,97) | 52,0 / 3,01 | ≤ 52 / ≤ 3 |
| Fin de la voz del cierre → fin del video | voz hasta 50,70 · 0,30 s de aire · música con fundido a -69 dB en 50,95 | cortada en 51,97 | ≥ 0,2 s |

Loudness por línea, integrada en el mp4: g1 -13,0 · m2 -14,6 · s4 -13,8 · g5 -12,4 · m6 -13,6 · m7 -13,6 · m8 -12,6 ·
g9 -13,4 · nar -13,2 · g1b -12,9 · m11 -14,0 · g12 -14,8 · s13 -14,5 · s14 -14,8 · g15 -13,0 · m16 -13,9 · s17 -14,9 ·
m18 -13,0.

## Estado de los defectos de r1

### Sonido (revision-sonido-r1.md)

| # | Estado | Verificación |
|---|---|---|
| 1 "gimnasio" cortado por el final | **Resuelto** | m18 ×1,1 dura 2,88 s y va de 47,86 a 50,74. La "o" de "gimnasio" cae sola en el wav (-28 → -51 dB en 2,73-2,86) y en el mp4 la voz se apaga en 50,70-50,75. Después quedan 0,3 s de música en fundido. La velocidad ×1,1 con atempo no cambia el tono. Son 3,8 palabras/s: rápido pero claro, y "PAUSA" cae en 48,17. |
| 2 La pausa del remate no se sentía y la música volvía encima del remate | **Resuelto** | Con la cama a 12, el resto bajo la voz de P3 mide -34/-38 LUFS momentáneo (antes -38/-42). En el hueco cae a **-52/-55** en 15,0-15,6 y sube a -40/-41 con la escoba y el bollo (15,9-16,2). La caída es de 12-15 dB y ahora la pausa se oye como silencio. Durante "…Se descongelaron." (16,8-17,7) el resto está en -43/-56, sin música. La música vuelve en 18,0 (-41), **después** del remate (fin de m7: 17,66; MUS en 17,71 con fundido de 0,3). La cama no pisa la voz: el mínimo es 17,6 LU. |
| 3 Ritmo: 52 s y el tramo sin voz más largo | **Resuelto en parte** | 51,0 s. g1b corta en "enero?" (26,60-28,16) y Q1 bajó de 3,73 a 2,57 s. El tramo sin voz de Q2t-Q4 bajó de 4,05 a **3,75 s** (34,92-38,67), con 6 planos y un sonido en cada uno, así que pasa. |
| 4 Q5g sin tiempo para leer el rótulo | **Resuelto** | El plano va de 46,58 a 47,88 (1,3 s). Se lee "Vuelven esta semana: 5 / avisados 5 de 5 · confirmaron 5". |
| 5-11 Tomas dudosas | Sin cambios (pasaban) | Son las mismas tomas de procesar.sh. El "oyó:" de medidas.tsv sigue siendo el que se juzgó en r1. |
| 12 g5 caliente y s13 baja | **Resuelto** | g5 -12,4 y s13 -14,5. |
| 13 Stems viejos | **Resuelto** | Son de la mezcla actual (ver arriba). |

### Guion (revision-guion-r1.md)

| # | Estado | Verificación |
|---|---|---|
| 1 Portada | **Resuelto, con un resto** | El fondo es el de diciembre con la puerta del FREEZER y los 12 post-its, y coincide con "Diciembre, 19:00." y "¿Me congelás?". Queda que el sello tapa "FR" de FREEZER (ver N1). |
| 2 Burbuja de Graciela sobre Mauro con "Marzo." | **Resuelto** | En 22,0 la burbuja sigue en Valizas. En 22,5 está Mauro solo, y "Marzo." entra con "5 de los 12 no volvieron y nadie les escribió". |
| 3 Tomas a escuchar | Pasan | Las juzgó por formantes el revisor de sonido de r1. No hay STT nuevo. |
| 4 Coherencia de los 12 | **Resuelto en parte** | Ahora dice MICA · ENERO y Majo "vuelve lun 1/2". Pero ese cambio abrió el defecto N2. |
| 9 Coma en la línea chica | **Resuelto** | "Cada socio pausa desde el celular / y vuelve con aviso". |
| 5, 6, 7, 8, 10, 11 | Sin cambios | Eran opcionales. Sigue sin estar la torta frita en la mano de Mauro en el cierre. |

## Cuentas, fechas y texto en pantalla (cuadros cada 0,5 s)

Todo coincide con fuentes.md y está bien escrito:
- **Parte 1:** el contador llega a "Congelados: 12" y en la puerta hay 12 post-its (Pato, Graciela, Nacho, Lucía, Majo,
  Ceci, Rodri, Sole, Fede, Vale, Juanchi, Mica). En la ráfaga de 7,0-8,3 el contador sigue a los post-its con ~0,1 s de
  atraso. El inserto dice "Cuota de enero $ 1.900 · debitado vie 1/1". Los rótulos de la plata: "12 congelados, en
  post-its" → "Se acordó de 9 · a 3 les cobró enero igual: $ 5.700 a devolver" (3 × 1.900 ✓) → "Marzo." · "5 de los 12 no
  volvieron y nadie les escribió" → "5 × $ 1.900 = $ 9.500 por mes" ✓.
- **Cartel:** "Un sistema de socios / más tarde…", sin "Scalerics" ✓.
- **Parte 2:**
  - Pausa de Graciela: "Desde: vie 1/1 · Vuelvo: lun 1/2 · En pausa ✓ hasta el lun 1/2 · Enero no se cobra. · Te avisamos
    el día antes."
  - Calendario "Febrero 2027": el 1 cae lunes ✓.
  - Panel "En pausa: 12": Graciela, Sole, Nacho (1/3), Majo y Rodri, más "+ 7 más, todos con fecha". 5 + 7 = 12 ✓.
  - "Cuotas de enero · vie 1/1": 168 ✓ + 12 ✓ = 180 ✓, y "Cobradas de más 0" ✓.
  - "Vuelven esta semana: 5 · dom 31/1" → "Avisados: 5 de 5" ✓.
  - Chat del "dom 31/1 · 18:00": "Mañana termina tu pausa… la de las 19:00 del lunes. ¿Venís?" ✓.
  - Inserto del 1/2: "Febrero · $ 1.900 ✓ · Enero · en pausa · no se cobró" ✓.
- **Cierre:** "Comentá / PAUSA / y te mando cómo funciona para tu gimnasio" + "scalerics.com" ✓.
- PAUSA aparece en la voz, en pantalla y en la primera línea de descripcion.txt, antes de la línea de la videollamada ✓.
- No aparecen "bot" ni rayas largas, y no hay marcas.

**Solución:** la parte 2 más el cierre son 24,5 s.
- Sin contar el cartel: 50,7 %. Con el cartel como parte de la solución: 53 %. Sobre el total crudo: 48 %. Está justo en la vara.
- La NOTAS dice "23,1 s", pero es un error de cuenta: 21,43 + 3,09 = 24,52.

**Callbacks:** todos cierran.
- El mismo encuadre y el mismo audio cortado en "enero?" → "Pausala vos."
- "hasta que vuel…" → "¿Qué día volvés?"
- Valizas, donde esta vez Sole vuelve.
- "¿me cobraste enero?" → "Enero, no. Febrero, sí."
- El post-it HIELO y las tortas fritas.

**8d (¿un dueño se lo manda a otro?):** sí, igual que en r1. El remate y el remate del remate quedaron mejor con la pausa
que ahora se oye.

## Defectos nuevos

| # | Segundo | Gravedad | Defecto | Propuesta |
|---|---|---|---|---|
| N1 | portada | media | El sello GIMNASIOS tapa "FR" de FREEZER y se lee "EEZER". "¿Me congelás?" se apoya en esa palabra. Contra la regla 7: el texto está bien (grande de 2 palabras entre signos, chica de contexto, sello del rubro, verde, velo 11,18,32). El fondo es "el objeto del dolor", no personajes, igual que `anotamelo` (calendario). Pasa. | Bajar el encuadre ~60 px o subir el sello por encima de la puerta (y ~180-220) para que FREEZER se lea entero. |
| N2 | 35,4-36,1 vs 37,0-37,8 | media-baja | Incoherencia que nació con el arreglo G4. El panel "En pausa" dice "Majo · vuelve lun 1/2", pero la lista "Vuelven esta semana: 5" (Graciela, Sole, Rodri, Lucía, Pato) no la incluye. Con Majo volviendo el 1/2, serían 6. Un dueño que congela el cuadro lo ve. | En el panel cambiar la fila de Majo por "Lucía · vuelve lun 1/2" o "Pato · vuelve lun 1/2" (Majo pasa a los "+ 7"). Es solo texto, en PAUSA de t-pantallas.js. |
| N3 | 30,1-30,9 | baja | El rótulo "El socio pausa desde el celular, / con fecha de vuelta", que es la frase que explica qué se compra, dura ~0,8 s antes del corte a q1x (30,98). Con dos líneas no se llega a leer. | Darle ≥ 1,3 s: entrar con "En pausa ✓" (30,21) o estirar q1x 0,4 s. También se puede dejar una sola línea: "Pausa con fecha de vuelta". |
| N4 | 29,3-29,8 | baja | En la app de Graciela la nota "Enero no se cobra. Vuelve sola el 1/2." ya está mientras el campo "Vuelvo:" dice "elegí el día" (la fecha se elige en 29,85). Es ~0,5 s en que la app sabe la fecha antes de que se elija. "Vuelve sola" no tiene sujeto claro (¿enero?). | Que la nota aparezca con el ✓ de "Vuelvo: lun 1/2" y diga "Tu cuota vuelve sola el 1/2." (como en el plan). |
| N5 | 28,16→28,22 y 42,29→42,35 | baja | Turnos pegados: entre el fin de "¿me congelás enero?" (g1b) y "Pausala vos." quedan 0,06 s, y entre "¿me cobraste enero?" y "Enero, no." también 0,06 s. En la parte 1 los mismos cruces tienen 0,10 y 0,08 s. Suenan a pisarse más que a respuesta rápida. | `T.m11 = fin("g1b") + 0.2` y `T.m16 = fin("g15") + 0.2` (+0,28 s en total). Si hay que devolver tiempo, sacarlo de Q2t. |
| N6 | 40,32-44,45 | baja | El plano a dos de Q5 dura 4,13 s sin corte. El inserto del débito (42,4-43,9) es una capa encima, no un corte. Es el único plano de más de 3,5 s además del cuadro 0. | Un contraplano de Mauro en "Febrero, sí." (el silencio interno de m16 de 0,3 s) o un primer plano del celular de Graciela en vez de la capa. |
| N7 | 47,88-50,97 | baja | La tarjeta de cierre dura 3,09 s, 0,09 s arriba del tope de 3 s. Los 0,22 s de aire del final se pidieron en r1. | Aceptable. Si se quiere exacto, `T.c` + 0,1 (Q5g 1,4 s) y DUR igual. |

No encontré acciones visibles sin sonido nuevas. Tienen su sonido: la escoba (tela con pasabajos), la tierra y el papel
del bollo, el papel del post-it de Sole, los whoosh de cada corte, el stinger y los pops del cartel, los toques y el ding
de la pausa, las teclas, el pop del calendario, los tics y dings de los paneles, las notis de los avisos, la vibración en
Valizas, el toque en "Voy", los pasos y la bolsa de Sole, el papel y el pop del rótulo de Q5g, y los pops del cierre.
Siguen pendientes los mismos opcionales de r1: la torta que Sole le da al bañista y el burlete de la puerta.

## Veredicto

Sonido en regla y todos los defectos de sonido de r1 resueltos: -14,1 LUFS, -3,3 dBFS, 0 clipping, voz ≥ 17,6 LU, huecos
≤ -32,7, el cierre termina con 0,3 s de aire, la pausa del remate se oye y la música vuelve después. Las cuentas y las
fechas cierran.

No hay defectos de gravedad alta. Conviene arreglar antes de entregar:
- **N1:** el sello tapa FR en la portada.
- **N2:** Majo "vuelve lun 1/2" pero no está entre los 5 que vuelven.

Son cambios chicos de texto o encuadre, sin STT nuevo. N3-N7 son de gravedad baja.
