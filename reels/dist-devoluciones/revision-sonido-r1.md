# dist-devoluciones · revisión de sonido y ritmo · ronda 1 (21-12)

Revisor independiente. No arreglé nada. Medido sobre `renders/dist-devoluciones-final.mp4` (18:45, 49,0 s) y los stems
`assets/audio/stem-voz.wav` / `stem-resto.wav` (18:20). No corrí `tiempos.mjs` ni Chrome: el "oyó:" sale de
`partes/rec/medidas.tsv`; las tomas dudosas las juzgué por envolvente (RMS y cruces por cero cada 20 ms), duración y la
toma cruda de `partes/tomas/`. Temporales en /tmp/claude-0/rev/dist-devoluciones-sonido/.

## Números (pasan)

| Medida | Valor | Vara |
|---|---|---|
| Integrada final | -14,1 LUFS | -14 |
| True peak final / sample peak | -1,8 dBTP / -2,2 dBFS | ≤ -1,5 |
| Clipping | 0 (flat factor 0, 2 muestras en el pico) | 0 |
| LRA | 4,0 LU | — |
| Voz sobre resto por tramos de 0,5 s (medir.py, ventanas pareadas) | mínimo +7,2 LU, mediana +22,9 | ≥ 6 |
| Idem criterio duro (máximo del resto en el tramo) | mínimo +6,8 LU | ≥ 6 |
| Máximo sin voz (medir-sfx.py) | -32,3 LUFS (29,0 s) | ≤ -31 |
| Pausa 1, fin de "¿Qué devoluciones?" → "Las del rincón." | 3,56 → 4,12 = 0,57 s (mezcla baja a -37/-38 LUFS) | ≥ 0,5 |
| Pausa 2, "¿Eso cuenta?" → "Cuenta. En contra." | 14,72 → 15,38 = 0,66 s (mezcla a -43) | ≥ 0,6 |
| Pausa 3, "…lo de las fiestas." → "Al rincón…" | 19,55 → 20,32 = 0,78 s (mezcla a -40) | ≥ 0,7 |

Las tres pausas existen, se sienten (la cama cae casi a nada, no se corta seca) y son crecientes. La primera queda justa
(0,57 s): no acortarla más.

## Defectos

| # | Segundo | Gravedad | Defecto | Corrección |
|---|---|---|---|---|
| 1 | 27,43-31,33 | **media** | El hueco más largo sin voz del reel (3,9 s) cae en el medio de la solución (Q1i enviada → Q2 chofer → Q2n nota de crédito → Q3m monitor). De 28,0 a 31,0 la mezcla queda en -32/-34 LUFS momentánea, ~19 LU debajo del diálogo: en el celular se oye como un pozo de 3 s, justo donde se explica el producto. Los efectos (scan ×6 a -45, ding, noti, ticks) quedan finitos. | Subir la cama de la parte 2 en ese tramo (sinHueco o HUECO_K 0,6 → 0,85 solo entre T.enviada y T.q3) y los scan/ding/noti +2 dB, cuidando que medir-sfx siga ≤ -31,5. Si se quiere además acortar: Q2i/Q2n 0,3 s menos cada uno. |
| 2 | 2,44-3,59 | **media** | r2 "¿Qué devoluciones?": las 4 tomas oyeron solo "devoluciones". En la toma cruda (partes/tomas/02-ruben-a.wav) Gemini arranca de silencio digital directo a -26 dB: el "qué" dura ~0,12 s tras atempo 1,15, con un pozo de -36 dB antes de "de-": se puede oír "¿…devoluciones?". La burbuja lo dice, así que el chiste no se pierde, pero es el disparador del gag. | Escuchar. Si el "qué" no se oye claro: regenerar con el tono "QUÉ marcado, separado" o con texto "¿Qué… devoluciones?" (pausa mínima), o al menos sacarle el atempo a r2 (1,15 → 1,0; +0,15 s, hay margen si se recorta #1). |
| 3 | 20,31-22,29 | media-baja | El remate del remate r12 "Al rincón. Se descuenta solo." va con atempo 1,14: "Se descuenta solo" queda en 0,92 s (6,5 sílabas/s), más rápido que el resto de las líneas de Rubén; un remate pide aire. r10 "Cuenta. En contra." (×1,08) suena bien por envolvente: "Cuenta." 0,5 s · pausa 0,36 s · "En contra." 0,75 s. | r12 a ×1,05-1,08 (+0,1 s). |
| 4 | 17,64-19,59 · 41,70-43,65 | baja | h11 "Y en enero te devuelvo lo de las fiestas." a ×1,16: 13 sílabas en 1,95 s (6,7/s), la línea más rápida del reel y se oye dos veces. El tono pedido es "liviano y cordial", puede sonar atropellado. | Escuchar; si apura, ×1,08. |
| 5 | 35,73 (1 cuadro) | media-baja | En Q3d entra la burbuja "Cuenta." de Rubén encima de "¿Eso cuenta?" de Nico (las dos visibles, "¿Eso cu│Cuenta."), un cuadro antes de que se vaya la de Nico. Cuadro en /tmp/claude-0/rev/dist-devoluciones-sonido/solap.png. | Que la burbuja de n9b se vaya ≥ 1 cuadro antes de T.r16 - 0,04, o que la de r16 entre en otra posición. |
| 6 | 48,85-49,00 | baja | La voz del cierre ("…para tu distribuidora") termina a 48,85 y el video corta a 49,0: 0,15 s de cola. No se corta la palabra (cae a -48 dB), pero en el loop de Instagram el final se siente abrupto. Cierre (T.c 45,8 → 49,0) = 3,2 s, tarjeta desde "Comentá" 3,04 s: en el borde de la vara. | DUR = r19 + LEN + 0,3 si entra con #1/#3; si no, dejarlo. |
| 7 | 22,67-24,29 | baja | El cartel dice y se oye "Un sistema más tarde." (narrador reusado), pero `guion.txt` sigue con "Un sistema de devoluciones más tarde." Lo que se oye no coincide con el guion. Válido por CLAUDE.md ("Un sistema más tarde…"). | Actualizar `guion.txt` (y la línea [cartel] del encabezado). |
| 8 | 31,19-34,85 | baja | Q3 es el plano más largo del reel: 3,66 s con el mismo encuadre (Nico, Darío de espaldas, Rubén); solo cambian las burbujas. Las 4 cajas de Darío suenan a -50 (cajaG techo -50): no se oyen. | Un corte o push-in en T.r15, y cajaG a -46. |
| 9 | 5,5-6,4 | baja | Revelación del rincón (P2): ~1 s con la mezcla a -31/-37; solo whoosh y una caja a -44. Es el plano del gag visual (arbolito de cajas) y se oye vacío. | Caja/golpe a -40 al asentarse la grúa, o una nota de la cama ahí. |

## Tomas dudosas (pedido del coordinador)

- **r2 "¿Qué devoluciones?"**: ver #2. La única que recomiendo regenerar (o al menos escuchar con atención).
- **r5 "¿Las del rincón?"** (oyó "la del rincón"): sin fricativa en toda la toma (cruces por cero bajos): la "s" de "las"
  se aspira, como en el habla uruguaya ("lah del"). Duración 0,90 s, natural. No regenerar.
- **r15 "Hay. Volvió a la venta."** (oyó "ahí volvió la venta"): "Hay" 0,25 s, pausa 0,28 s, "volvió a la venta" de corrido
  (la "a" se funde con "volvió", sinalefa normal). La burbuja lo aclara. No regenerar.
- **r17 "Ya están descontadas."** (oyó "…descontadas las"): no hay sílaba extra. Lo último es 120-140 ms sin voz con
  muchos cruces por cero a -23/-28 dB: es la "s" final de "descontadas" alargada, no un "las". El "ya" arranca con
  fricativa ("sha", rioplatense). Bien.
- **r18 "Cargalo."** (oyó "cárgalo"): por envolvente el pico de energía y de altura cae en ~0,22 s, dentro del "ga"
  (0,14-0,30), lo que apunta a voseo, pero en español el pico tonal suele correrse a la sílaba siguiente a la tónica: no
  es concluyente. Escuchar; si suena "cárgalo", regenerar con "car-GA-lo" en el tono (la línea es 1,63 s y "Cargalo." solo
  0,5 s, se puede pegar sola).

## Ritmo y atempo

- Nada suena roto por el atempo en la envolvente (sin cortes ni golpes en los empalmes de `acorta`; todos los bordes caen
  por debajo de -48 dB). Los ×1,15-1,16 (h1, g4, n7, h11, g14, r19) son los que más riesgo tienen de sonar apurados;
  los remates r10 (×1,08) bien, r12 (×1,14) un poco apurado (#3).
- Música: cama de pizzicato en la parte 1 hasta el stinger (22,33) con fundido de 0,3 s, cama del cartel y cama de la
  parte 2. No hay silencios digitales en la mezcla (silencedetect -60 dB: ninguno).
- SFX: whoosh en cada cambio de plano, pop en cada burbuja, foto, scan ×6, ding/noti, sello en "Pagado", puerta, sorbo,
  caja + campanita al caer la caja en la pila, stinger. No encontré acciones visibles importantes sin sonido, salvo lo
  muy bajo de #8 y #9.
