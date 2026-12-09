# dist-vacaciones · revisión de guion y datos + sonido y ritmo · ronda 2 (revisor independiente, 09-12)

Base: CLAUDE.md (ANTES QUE TODO, 8c, 8d, revisores del paso 4), plan.md, guion.txt, partes/*.txt y lineas.tsv,
fuentes.md, descripcion.txt, portada.json/portada.png, NOTAS-constructor.md, revision-guion-r1.md, revision-sonido-r1.md,
textos de compositions/*.html y assets/tres.js, tiempos de assets/tiempos3d.js y gen.mjs. Sin Chrome.
Medido: assets/audio/mezcla.wav, stem-voz.wav / stem-resto.wav (13:23, misma corrida que la mezcla) y el audio de
renders/dist-vacaciones.mp4 (14:02; correlación con la mezcla: desfase 0 ms, es el mismo audio). STT (tiempos.mjs) sobre
las 17 voces de assets/voice con 0,6 s de silencio adelante y atrás, y sobre las tomas crudas 11b-nico-a/b/c y 16b-ruben-d.
No se escuchó: lo que sigue sale de STT, medidas y código.

## Veredicto
El chiste pega y se manda: "Le pido a otro." / "¡No! ¡Molestame!" y "Acá descanso más." son de dueño, y la parte 2 los
devuelve bien ("Le pido a Nico." / "Eso. Molestalo a él.", "Lo tengo acá."). Las dos contradicciones de la ronda 1 quedaron
resueltas: "Ninguno me esperó." con el panel "Pedidos que esperaron a Rubén: 0" ya no choca con la llamada de Graciela, y
Darío arma el pedido 215 de Súper Héctor (el que Nico acaba de cargar), no el de Graciela antes de que lo pida.
Mezcla en regla. **No hay defectos de gravedad alta.** Quedan 4 de gravedad media, todos de arreglo corto (2 voces
apuradas y 2 rótulos que no se alcanzan a leer).

## Ronda 1: cómo quedó cada punto
Guion r1: 1 resuelto (r8 + panel) · 2 resuelto (pedido 215 Súper Héctor, B-3, "PED. 215") · 3 resuelto (r5: no se regeneró;
la ronda 1 de sonido ya mostró que "molestarme" es sesgo del STT) · 4 resuelto (h1 nuevo: el STT oye "sin llamar a Rubén"
con silencio adelante) · 5 sin cambio, aceptable ("Qué es taka" sin pista; burbuja "Que está acá.") · 6 resuelto (resumen
con monto a la derecha, sin pisarse) · 7 parcial (50,6 % con el cierre; ver 9) · 8 resuelto en lo pedido (ficha con arroz a
$ 1.150, ya no el aceite a $ 1.290) · 9 resuelto (SALDOS, "Rotis. Ana saldo", "¿Héctor está al día?") · 10 resuelto (fondo
con Rubén preocupado al teléfono; "¿A CUÁNTO?" en un renglón) · 11 resuelto ("2 de enero", sin día) · 12 resuelto
("Súper Ana") · 13 resuelto (B-3) · 14 sin cambio (ver 7) · 15 sin cambio, ok.
Sonido r1: 1 resuelto (0,53 s antes de "Acá descanso más.") · 2 resuelto ("Vacaciones: 3 de 10" 0,68 s) · 3 parcial (P3
1,42 s; ver 10) · 4 resuelto · 5 ok · 6 casi (0,46 s; ver 8) · 7 resuelto (push-in) · 8 resuelto (k-tono en 38,58) ·
9 no (k-plastico; opcional) · 10 sin cambio (ver 11).

## Medidas (pasan)
- Voz sobre el resto, ventanas pareadas por tramo de 0,5 s (medir.py): mínimo +8,2 LU, mediana +23,2. Ningún tramo < 6.
- Tramos sin voz (medir-sfx.py): máximo -31,6 LUFS en la mezcla y -31,7 en el MP4 (10,0 s, el montaje). Pasa (margen 0,4-0,6).
  El techo por efecto en gen.mjs es -38 antes del bus (el stinger pide -33 pero `Math.min` lo deja en -38).
- Mezcla: -14,0 LUFS integrado, LRA 6,9, true peak -3,6 dBFS, pico de muestra -4,44 dBFS. MP4: -14,1 LUFS, TP -3,7,
  pico -4,20. Sin clipping. (El paso 10 todavía no está hecho: no hay renders/dist-vacaciones-final.mp4.)
- Pausas antes de remates (stem de voz, silencedetect -40 dB): "Que está acá." 0,65 s (7,81 → 8,47) · "¡No! ¡Molestame!"
  0,77 s (14,81 → 15,58) · "Acá descanso más." 0,53 s (18,59 → 19,13) · Q1 1,44 s de olas después de la frase ·
  "Dieciocho pedidos…" 0,75 s.
- Cierre: C 42,96 → 46,0 = 3,04 s (≤ 3,5). La tarjeta "Comentá PLAYA" entra a 43,34, sobre el final de "Comentá".
- STT con silencio adelante: r8 "dieciocho pedidos Ninguno me espero" · h1 "sin Llamar a Rubén" · r7 "eso molestalo a
  él" · r6, r1, r2, r3, n5, n1, g2 correctos · r5 "no molestarme" (sesgo conocido) · r4 "Qué es taka" (ver r1).
- SFX: cada acción visible tiene el suyo (vibras, atiende, sombrero, cuaderno, pops del montaje, laptop que cae, tono de
  cortado en P4c y Q4, puerta, stinger, cartel, ficha, toque + ding, bip del lector + Armado, noti, tapa y celular al hielo,
  chips). Ambientes por lugar (olas/viento, calle, rotisería, oficina, depósito).

## Guion y datos (pasan)
- Cuadro 0: DISTRIBUIDORAS + chip "2 de enero, 10:00. Día 1 de 10" sobre Rubén ya en la reposera.
- Números coherentes y del caso: llamadas 3 → 17 → 41; día 3 con 6 pedidos frenados por $ 380.000; Graciela $ 86.000 en las
  dos partes; vuelve el 5 de enero, "Día 4 de 10", "Vacaciones: 3 de 10"; Héctor $ 1.150 en ficha, cuaderno y voz;
  pedido $ 112.000 (40 arroz + 25 fideos + 10 aceite, verosímil); 18 pedidos por $ 640.000. fuentes.md: la sección
  "Números del caso" quedó vieja (ver 13).
- Lógica de la parte 2: Q1 el celular no vibra · Q2 Nico tiene precio y saldo, carga el pedido de Héctor → "Al depósito" ·
  Q3 Darío arma ese mismo pedido 215 en B-3 · Q4 Graciela llama, Rubén la deriva y Nico lo toma · Q5 "Ninguno me esperó"
  (verdadero: la llamada de Graciela no frenó su pedido). Sin contradicciones de orden.
- Cierre "Comentá PLAYA y te mando cómo funciona para tu distribuidora": en pantalla (s10), en la voz (r9) y en la línea 1
  de descripcion.txt; línea de videollamada presente; 6 hashtags. Cartel "Un sistema más tarde…" sin Scalerics.
- Textos visibles (compositions/ y tres.js): ortografía y tildes bien; sin rayas largas, emojis, "bot"/"chatbot" ni marcas
  reales; nada de almacén, fiado, libreta ni vecinas; el cuaderno dice SALDOS. Voseo ("Comentá", "Escaneá").
- Portada: sello DISTRIBUIDORAS, "Primer día de playa." / "Jefe, ¿a cuánto?" (3 palabras), fondo limpio con Rubén al
  teléfono, navy y verde. Bien.

## Defectos

1. **MEDIA · 26,50-26,85 · el rótulo de la solución dura 0,35 s** ("Cada uno tiene lo suyo / en el celular",
   tres.js:1676 `rot("cada", 1600, T.q2 + 0.05, T.q2i)`). Ocho palabras en 0,35 s (visto en el MP4: 4 cuadros a 10 fps):
   no se lee, y es la frase que dice qué compra el dueño. Corrección: que siga en Q2i (`if (pa === "Q2i") rot("cada", 1600,
   T.q2 + 0.05, T.q2i + 1.2)`, si no tapa la ficha; si la tapa, ponerlo arriba a y 300 y bajar la burbuja de n4) para que
   dure ≥ 1,3 s; o volver a ponerlo en Q1 desde `T.levanta` (1,2 s de olas sin texto) hasta Q2.
   Relacionado (baja): el `pop(T.rotCada + 0.02)` de gen.mjs:362 suena a 25,87 en Q1, en medio del silencio que es el
   chiste, sin nada que aparezca en pantalla. Moverlo con el rótulo.

2. **MEDIA · 17,05-17,49 · "Rotisería Graciela · $ 86.000 · a otro" dura 0,44 s** (tres.js:1672, `rot("otro", …, T.rotOtro,
   T.p5)`). Es la plata del dolor (ANTES QUE TODO 2) y no se alcanza a leer. Corrección: `T.p5 = fin("r5") + 0.95`
   (rótulo ≥ 0,85 s; +0,43 s al total) o llevar el rótulo a los primeros 0,5 s de P5. Mismo caso, menor: "Precios, saldos,
   pedidos: acá" 9,34-9,84 = 0,5 s (`T.rotCuad = fin("r4") - 0.35`, o `T.p3 = fin("r4") + 0.65`).

3. **MEDIA · 43,04-45,70 · r9 "Comentá playa y te mando cómo funciona para tu distribuidora." con atempo ×1,3:** 22 sílabas
   en 2,52 s de habla = 8,7 sílabas/s, la voz más apurada del reel (las demás andan en 6,5-7). Es la única acción del
   reel y Rubén es "grave y cansado": acelerada suena a letra chica de aviso. El STT la entiende, pero el ritmo no. Corrección:
   en partes/procesar.sh `tal 17-ruben-b r9 "atempo=1.15"` (≈ 3,0 s): el cierre queda en ≈ 3,4 s (≤ 3,5). Escuchar que
   "Comentá" sea aguda.

4. **MEDIA · 26,65-28,69 · n4 "Mil ciento cincuenta, Héctor. Y estás al día." con atempo ×1,38.** Las tres tomas crudas
   11b-nico-a/b/c dan "1150 Héctor y estás al día" exacto; la versión ×1,38 da "1150 Héctor **y está salía**": la
   aceleración funde "estás al día", que es justo el dato que prepara el "¿Sin llamar a Rubén?". Corrección: ×1,2-1,25
   (≈ +0,2-0,3 s) y volver a pasar el STT con silencio adelante. Si hace falta recuperar el tiempo, sacarlo del silencio
   de Q1 (1,44 s, el plan pedía 1,2).

5. **BAJA · 36,65-37,11 · 0,46 s antes de "Eso. Molestalo a él."** (pedido ≥ 0,5; el par de la parte 1 tiene 0,77).
   `T.r7 = fin("g2") + 0.5`.

6. **BAJA · Q2i ~26,9-28,8 · ficha de Héctor: "Último pedido: 26/12" y "Pedidos del mes: 3"** el 2 de enero: si el último
   pedido fue el 26/12, en enero lleva 0. Cambiar a "Pedidos en diciembre: 3" o sacar el renglón (tres.js:1097).
   Del mismo tipo: en el resumen (tres.js:1070) "Pendientes 0" justo abajo de "Cobrado $ 410.000" de $ 640.000 se lee como
   cobro pendiente (serían $ 230.000). Poner "Sin armar: 0" o "Pedidos pendientes: 0".

7. **BAJA · 12,32-14,81 · g1 (×1,3): el STT sigue oyendo "le pido otro"** sin la "a" (g2 sí: "le pido a Nico"). La burbuja
   lo salva. Escuchar; si se come la "a", la toma 07-graciela-b o -c a ×1,2.

8. **BAJA · 39,23-41,76 · r8 "esperó":** el STT escribe "espero" (tampoco acentúa "Comentá"; no distingue la tilde final).
   Escuchar que sea aguda (pasado), si no "Ninguno me espera" en presente-llano no tiene sentido. Las otras tomas 16b-a/b/c
   están para elegir.

9. **BAJA · proporción de la solución:** parte 2 = 22,72-46,0 = 23,28 s (50,6 %), llega justo contando el callback Q1 (3,7 s
   de playa) y el cierre (3,04 s); interfaz y equipo trabajando: 26,45-42,96 = 16,5 s (36 %). Cumple la letra de "la mitad o
   más" (el momento resuelto incluye el celular que no suena). Si se alarga la parte 1 por el defecto 2, compensar con la
   parte 2 (defectos 3 y 4 ya suman ahí) para no bajar del 50 %.

10. **BAJA · 9,84-11,26 · montaje P3 de 1,42 s** (el coordinador pedía 1,6-1,8): las burbujas mudas quedan ~0,47 s cada
    una antes de la siguiente (se apilan, así que la primera se ve 1,2 s). Es también el tramo más fuerte sin voz (-31,6).
    Si se estira a 1,6, volver a correr medir-sfx.py.

11. **BAJA · 42,41 · el celular entra al hielo con k-plastico** (sigue sin hielo real). Opcional, como en la ronda 1.

12. **BAJA · comentarios viejos en tres.js** (líneas 8-9, 722, 742, 858, 1105: "pedido de Graciela en B-3", "DEBEN",
    "aceite 1.290", "PEDIDO 214"). No se ven en pantalla; solo para que el próximo que edite no se confunda.

13. **BAJA · fuentes.md, "Números del caso", desactualizado:** dice aceite girasol $ 1.290, "Pedido 214 · Rotisería
    Graciela · Pallet 3 · estante B" y "Llamadas a Rubén: 0". Hoy el reel dice Arroz 10 × 1 kg $ 1.150, Pedido 215 · Súper
    Héctor · B-3 y "Pedidos que esperaron a Rubén: 0". Actualizarlo (es lo que lee el revisor de datos).

**No hay defectos de gravedad alta.** Los de gravedad media (1-4) son cortos de arreglar y conviene hacerlos antes del
paso 10: 1 y 2 cambian solo tiempos de rótulos (más el pop de gen.mjs:362), 3 y 4 solo el atempo de dos voces en
partes/procesar.sh (después `node gen.mjs` con MEDIR=1, medir.py y medir-sfx.py).
