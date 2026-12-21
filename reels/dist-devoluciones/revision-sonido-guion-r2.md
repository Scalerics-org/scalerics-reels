# dist-devoluciones · revisión SONIDO, RITMO, GUION Y DATOS · ronda 2 (21-12)

Revisor independiente. No arreglé nada. Sobre `renders/dist-devoluciones-final.mp4` (19:54, 50,77 s) y los stems
`assets/audio/stem-voz.wav` / `stem-resto.wav` (19:31, mismo armado). Sin `tiempos.mjs` ni Speech-to-Text: el "oyó:" sale de
`partes/rec/medidas.tsv`; las tomas dudosas las juzgué por envolvente (RMS y cruces por cero cada 20 ms) y formantes (LPC).
Sin Chrome: cuadros con ffmpeg. Temporales en /tmp/claude-0/rev/dist-devoluciones-sonido-guion/.

## Veredicto
Ningún defecto de gravedad alta. Los números de mezcla pasan (dos en el borde). Las cuentas cierran en todas las pantallas
y los 9 ítems de sonido r1 y los 12 de guion r1 están resueltos o mejorados, salvo el pozo de la solución (sigue, media)
y el cierre de 3,44 s (baja, casi no se puede recortar sin apurar la voz). Se puede entregar tras resolver o aceptar M1-M2.

## Números
| Medida | Valor | Vara |
|---|---|---|
| Integrada | -14,1 LUFS | -14 |
| True peak / sample peak | -1,9 dBTP / -2,3 dBFS | ≤ -1,5 |
| Clipping | 0 (flat factor 0) | 0 |
| LRA | 4,0 LU | — |
| Voz sobre resto, tramos de 0,5 s (pareado) | mínimo +6,1 (5,5 s), mediana +22,3 | ≥ 6 |
| Máximo sin voz (medir-sfx) | -31,0 LUFS (30,0 s) | ≤ -31 |
| Silencios digitales (silencedetect -60 dB, 0,1 s) | ninguno | — |
| Pausa 1 "¿Qué devoluciones?" → "Las del rincón." | voz termina 3,75, sigue 4,33: 0,58 s | ≥ 0,5 |
| Pausa 2 "¿Eso cuenta?" → "Cuenta. En contra." | 14,97 → 15,59: 0,62 s | ≥ 0,6 |
| Pausa 3 "…que sobre." → "Al rincón." | 20,40 → 21,12: 0,72 s | ≥ 0,7 |

- El +6,1 de 5,5 s no es habla: es la cola de "Las del rincón" (voz a -23 contra -6 en el habla) bajo el whoosh de la grúa.
  En habla real el mínimo es +9,6 (28,5 s, cola de "Foto y listo") y después +18 o más. Pasa.
- El -31,0 de 30,0 s queda exactamente en el techo: no subir nada más en ese tramo sin bajar otra cosa (ver M1).

## Gravedad media
- **M1 · 28,8-32,3 s · el pozo de la solución sigue (r1 #1).** 3,5 s sin voz (de "Foto y listo" a "Jefe, no hay aceite"
  en Q3), con la mezcla en -31/-35 LUFS momentánea contra -12/-14 del diálogo: ~19 LU abajo. Mejoró poco respecto de r1
  (-32/-34, 3,9 s), y no puede mejorar más subiendo la cama porque ya toca el techo de -31 (30,0 s). Es el tramo donde se
  ve el producto (enviada → chofer → nota de crédito → stock). Opciones, de menor a mayor costo:
  1. Que n7b ("Jefe, no hay aceite") entre ~0,6-0,8 s antes, sobre el final del inserto del monitor (Q3m 31,13 → n7b 31,5).
     Ojo: acorta la parte 2. Con 0,7 s menos, parte 2 + cierre queda 49,6 % (hoy 50,3 %): compensar sacando lo mismo de la
     parte 1 (p. ej. P4 "paneo" o el tramo 5,3-6,4 de la grúa, que también es un hueco, ver B1).
  2. Tratar ese tramo como cama musical, no como "efecto": que la cama suba a ~-28 solo entre T.enviada y T.n7b. Es decisión
     del coordinador (CLAUDE.md pone el techo "por efecto").
- **M2 · 46,1-47,3 s · panel "Devoluciones · diciembre": la barra verde de "Mal enviado" pisa la "o"** ("Mal enviad▮ 6").
  Texto pisado en el inserto del dato final. Correr la columna de barras a la derecha o acortar las barras (cuadro:
  pm2.png).

## Gravedad baja
- **B1 · 5,5-6,7 s (r1 #9):** revelación del rincón todavía a -32/-34 durante ~1 s (whoosh y poco más). Mejor que r1, pero
  sigue siendo el plano más callado de la parte 1. Un golpe de caja/cascabel a -38/-40 al asentarse la grúa.
- **B2 · cierre 47,33-50,77 = 3,44 s (vara ≤ 3 s).** La voz r19 dura 3,07 s seguida (sin silencios internos que sacar) y
  ya va ×1,15. Lo único recortable sin apurarla: T.c en T.r19 (−0,06) y la cola 0,3 → 0,12 (−0,18): queda ~3,2 s.
  Bajar a 3,0 pide ×1,22 o más (apura la línea más importante): no lo recomiendo. Recortar a 3,2 o aceptar.
- **B3 · 42,1-42,5 s · "Pagado" tapado por el dedo** (se lee "Pagad"). El botón confirma el pago: que el dedo se retire
  al encender "Pagado" o que toque el ícono de la izquierda (g-42.3.png).
- **B4 · 17,86 y 42,64 s · "el pan dulce" puede oírse "al pan dulce"** (STT de 11-hector-e). Por formantes la vocal antes de
  la /l/ tiene F1 ~520 Hz: entre la /e/ de "te" (~430) y la /a/ de "pan" (~620), o sea una /e/ abierta; la /l/ se ve clara
  y "sobre" termina en /e/ (F2 ~1870). La burbuja dice "el pan dulce que sobre". No regenerar; si se quiere asegurar, la
  11-hector-f oyó "el pan dulce que sobra" (pero "sobra" en vez de "sobre").
- **B5 · 31,2-32,1 s · monitor "Stock ajustado":** el chip "→ a la venta" va en letra bastante más chica (~28 px) que
  "→ merma" (~36 px); y el "0" tachado en diagonal ahora se lee como "Ø" (se entiende 0 → 10 por contexto). Igualar chips.
- **B6 · descripcion.txt, línea 3:** "y en enero vuelve lo de las fiestas" quedó de la línea vieja; el reel ahora dice "el pan
  dulce que sobre". Opcional: "y en enero vuelve el pan dulce que sobró".
- **B7 · portada.png (19:31):** bien (rincón entero, "DEVOLUCIONES" completo, "¿Qué devoluciones?", sello DISTRIBUIDORAS
  verde, navy). La estrella de la punta queda oscura y medio cortada contra el fondo navy arriba; menor.

## Tomas pedidas
- **r2 "¿Qué devoluciones?" (02-ruben-a sin atempo + 50 ms):** en la mezcla, 2,46-2,48 explosión de la /k/ (cruces por cero
  altos), vocal 2,50-2,58 a -12 dB (mismo nivel que el resto de la palabra), hueco 2,60-2,66 a -36 dB, "de-" desde 2,68.
  El "qué" es una sílaba entera, separada y al mismo volumen: se oye "¿Qué… devoluciones?". Que el STT lo omita se explica
  por lo corto (~0,1 s de vocal). Resuelto.
- **h11 "Y en enero te devuelvo el pan dulce que sobre." (11-hector-e ×1,06):** 2,54 s, ~5,9 sílabas/s, ya no atropellada
  (r1 #4 resuelto). "el/al": ver B4.
- **r12 ×1,06** (r1 #3): "Al rincón." · 0,40 s · "Se descuenta solo." con aire. Resuelto.

## Verificado contra r1 (sonido)
#1 pozo: sigue (M1) · #2 "qué": resuelto · #3 r12: resuelto · #4 h11: resuelto · #5 burbujas encimadas en Q3d: resuelto
(36,5-36,9 a 30 fps: "¿Eso cuenta?" se va, 3 cuadros sin burbuja, entra "Cuenta.") · #6 cola final: 0,3 s, resuelto ·
#7 guion.txt dice "Un sistema más tarde.": resuelto · #8 Q3 más abierto con push-in; cajas de Darío más presentes: resuelto ·
#9 rincón: mejoró, queda B1.

## Verificado contra r1 (guion y datos) y pedido de esta ronda
- Cuadro 0: "DISTRIBUIDORAS" + "29 de diciembre · Cobranza" + tira 412.000 / −48.000 devol. / 364.000.
- 412.000 − 48.000 = 364.000 en la tira (0 y 3 s), "Transferido $ 364.000" (19 s) y el celular de Q4 (Facturas $ 412.000 ·
  Devoluciones: 4 · D-121 aceite y 3 más · Notas de crédito − $ 48.000 · A pagar $ 364.000 · Pagado).
- "Descontado este mes − $ 84.000 · Notas de crédito: 0" (10,2 s) = 48.000 + 36.000 (NC-0412).
- NC-0412 · Devolución D-118 · Pan dulce ×6 · aplastado · − $ 36.000 · Descontada · "La nota sale atada a la devolución".
- D-118 Rotisería Graciela → merma; D-121 Súper Héctor · 10 cajas · mal enviado, sano → a la venta; Aceite girasol 900 ×12
  0 → 10 (monitor) y Stock: 10 en la tablet de Nico en Q3. Etiquetas D-118 MERMA / D-121 A LA VENTA en el cierre.
- Panel: 23 = 9 + 8 + 6; Cafetería Marta 5 · Súper Héctor 4 · Rotisería Graciela 1 · …; Notas de crédito 23 de 23 ·
  Descontado sin nota $ 0. Coherente con "Devoluciones: 4" de Héctor y una sola de Graciela.
- "La retira el chofer hoy" (28,8 s): resuelto M3.
- Formulario (27,9 s): motivos Vencido · Roto / aplastado · Mal enviado · **Sobrante de fiestas**: resuelto M5.
- Rótulo "Aceite ×10: devuelto, descontado… y el stock dice 0" (16,2-17 s): resuelto M2.
- Burbujas del altavoz con "Graciela · en altavoz" ("Rubén, te descuento seis de pan dulce." 7,6 s y "Esas." 10,2 s):
  resuelto M1.
- "DEVOLUCIONES" entero en el cartón (9,2 s, 22,8 s, portada): resuelto M4. A los 6,2 s el cartón lo tapa el rótulo
  "¿Nota de crédito? No." (se ve "DEVOL"): es tapado, no mal escrito; aceptable.
- Cartel "Un sistema / más tarde…" sin Scalerics. Ni bot, ni agente, ni CFE, ni DGI en pantalla, voz ni descripción.
- Cierre: "Comentá / DEVOLUCIÓN / y te mando cómo funciona para tu distribuidora" en pantalla (47,8 s), en la voz (oyó
  "Comenta devolución y te mando cómo funciona para tu distribuidora") y primera línea de descripcion.txt; línea chica
  "Un sistema para tus devoluciones · scalerics.com"; línea de videollamada en la descripción. Plural en descripción.
- Ortografía y tildes de todo lo visible: sin errores (Rubén, Héctor, Súper, Rotisería, Cafetería, crédito, Depósito, Vencido,
  Devolución, Comentá, DEVOLUCIÓN, cómo, más, Cargalo con voseo).
- Héctor bien parado: "el pan dulce que sobre" es un cliente que avisa con humor, y la parte 2 le da lugar ("Cargalo. Se
  descuenta solo."; motivo "Sobrante de fiestas"). El chiste es contra el rincón, no contra él. Rubén queda picante sin
  maltratar a nadie. ¿Un dueño se lo manda a otro? Sí.
