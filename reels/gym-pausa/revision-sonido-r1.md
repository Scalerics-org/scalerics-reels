# gym-pausa · revisión de sonido y ritmo · ronda 1 (22-12)

Revisor independiente. No arreglé nada. Medido sobre `renders/gym-pausa-final.mp4` (52,01 s, 05:22) y sobre stems
**regenerados en una copia** (/tmp/claude-0/rev/gym-pausa-sonido-r1/copia, `MEDIR=1 node gen.mjs` ahí, sin tocar el repo).
Los stems del repo (`assets/audio/stem-*.wav`, 04:07) **no son los de la mezcla actual** (04:44): sumados y pasados por el
bus difieren de `mezcla.wav` en 18,5-23,0 s (residuo -12/-22 dB: las voces de P4 cambiaron de lugar) y en 9-10 s. La
mezcla de la copia salió **idéntica byte a byte** a `assets/audio/mezcla.wav`, así que los números de abajo son de la mezcla
que está en el mp4. No corrí `tiempos.mjs`, `medir-tomas` ni Chrome: el "oyó:" sale de `partes/rec/medidas.tsv`; las tomas
dudosas las juzgué por envolvente RMS cada 25 ms, energía > 4 kHz (sibilantes) contra < 1 kHz (vocales) y formantes por
LPC (F1/F2) de cada vocal. Cuadros cada 0,5 s en /tmp/claude-0/rev/gym-pausa-sonido-r1/hoja0-4.png.

## Números (pasan)

| Medida | Valor | Vara |
|---|---|---|
| Integrada (mp4 final) | -14,1 LUFS | -14 |
| True peak / sample peak | -3,0 / -3,04 dBFS | ≤ -1,5 |
| Clipping | 0 (flat factor 0) | 0 |
| LRA | 5,2 LU | — |
| Voz sobre resto (medir.py, ventanas pareadas, stems frescos) | mínimo 18,7 LU, mediana 32,6 LU; criterio viejo (máximos del tramo) 17,7 | ≥ 6 |
| Máximo sin voz (medir-sfx.py sobre el mp4) | -33,5 LUFS (8,0 s, enero: puerta + ventilador) | ≤ -31 |
| Resto (música + SFX) mientras hablan | -35 a -43 LUFS momentáneo (mediana ~-38,5) | — |
| Duración / cierre | 52,01 s / 3,01 s (48,96-51,97) | ≤ 52 / 2,5-3 |

Loudness por línea (integrada, en el mp4): g1 -13,1 · m2 -14,7 · s4 -13,9 · **g5 -11,5** · m6 -13,7 · m7 -13,7 · m8 -12,7 ·
g9 -13,5 · nar -13,3 · g1b -13,1 · m11 -14,1 · g12 -15,0 · **s13 -15,6** · s14 -14,9 · g15 -13,1 · m16 -14,0 · s17 -15,0 ·
m18 -13,1 (el cierre está bien parado). Rango de 4 LU: aceptable; g5 un poco caliente, s13 un poco baja.

## Defectos

| # | Segundo | Gravedad | Defecto | Propuesta |
|---|---|---|---|---|
| 1 | 51,90-51,97 | **media-alta** | **El "gimnasio" del cierre se corta en seco con el final del video.** m18 arranca en 49,04 y dura 3,03 s → terminaría en 52,07, pero DUR es 51,97: se pierden los últimos ~0,1 s (la caída de la "o", que en el wav va de -22 a -70 dB). En el mp4 el audio está a -14/-17 dB en 51,90-51,95 y pasa a -inf en 51,975: corte audible, sin aire, y en el loop de Instagram empalma directo con "Mauro, ¿me congelás enero?". Es la palabra de la acción del reel. | Que la voz termine ≥ 0,2 s antes del final: m18 en `T.c + 0.0` (hoy +0,08) y bajar la cola 0,1 s, o m18 ×1,03, o DUR +0,15 s (52,1 rompe el tope de 52: mejor ganarlos en #4). Con `fin: 0.04` + 0,15 s de aire después. |
| 2 | 15,19-16,48 (pausa del remate) | media | **La pausa antes de "…Se descongelaron." no se siente como corte**, porque la cama ya era casi inaudible antes: el resto bajo la voz de P3 mide -38/-42 LUFS (26-30 LU debajo de la voz) y en la pausa -39/-41 (gotas, escoba). Bajar la música de -44 a -56 no cambia nada que se oiga. Y la música **vuelve en 16,36, 0,12 s antes del remate** (`MUS(T.p3b, …)` con fi 0,15): entra justo debajo de "Se descongelaron" en vez de después. | Subir `CAMA` (7,5 → ~12-13): la cama queda ~20-25 LU bajo la voz (sigue lejísimo del mínimo de 6) y se oye en el celular; así el hueco de 15,19-16,48 sí es silencio con gotas. Que la música vuelva en `T.p4i` (17,86) o al terminar m7 (~17,7), no en `T.p3b`. Volver a correr medir.py y medir-sfx.py (los huecos sin voz tienen margen: -33,5 contra -31). |
| 3 | todo | media (ritmo) | 52,0 s: en el tope del plan pero 7 s arriba de la vara de diálogos de CLAUDE.md (~45 s) y lejos del "formato completo ~30 s" de 8d. Los tramos más lentos: **36,08-40,13, 4,05 s sin voz** (panel En pausa, cuotas de enero, Vuelven esta semana, Valizas: cada plano ≤ 1,05 s, con tics/dings/notis, pero es el tramo más largo sin nadie que hable); **Q1 26,45-30,18, 3,73 s en el mismo plano a dos** repitiendo entera "Mauro, ¿me congelás enero? Me voy a la playa." (2,72 s). | Q1: usar g1b solo hasta "enero?" (CORTE.g1 = 1,74 → −1,0 s; "Me voy a la playa" ya se oyó y el callback se entiende con la primera mitad). Q3: un solo plano (Cuotas de enero con "Cobradas de más: 0" y la línea "Avisados 5 de 5") → −0,6/−1,0 s. Con eso el reel queda en ~50 s y libera aire para #1. No tocar la pausa del remate ni Q5. |
| 4 | 46,0-48,96 | baja | Q5g (48,04-48,96) dura 0,92 s con un rótulo de dos líneas ("Vuelven esta semana: 5 · avisados 5 de 5 · confirmaron 5"): no llega a leerse antes del corte al cierre. | Si sale tiempo de #3, darle 1,2-1,4 s; si no, rótulo de una línea ("Avisados 5 de 5 ✓"). |
| 5 | 3,07-4,70 (m2) | baja | "Hecho. Quedás congelada.": STT "quedas con girada". Envolvente: "Hecho" claro (-9 dB), "Quedás" con la s aspirada (sin sibilante > 4 kHz al final de "dás", natural en rioplatense), y "con-ge-la-da" metido en 0,48 s (rápido). Se entiende con la burbuja; sin sonido, la burbuja lo dice. | Nada. Si se rehace alguna toma, ésta a ×0,95. |
| 6 | 16,48 (m7) | baja (pasa) | "…Se descongelaron.": STT oyó solo "descongelaron". La toma SÍ tiene el "Se": sibilante pura de 75 ms (0,03-0,10, -28 dB > 4 kHz, nada < 1 kHz) + "e" de 150 ms (F1 375 / F2 1600, una e de hombre) + una s débil al final (0,25-0,30): suena "Se('d)escongelaron", la d intervocálica elidida, que se entiende "se descongelaron". 5 núcleos vocálicos e-o-e-a-o. Riesgo bajo de que alguien oiga "se congelaron"; la burbuja escribe "…Se descongelaron." | Nada. Si hay oído humano, 1 s de escucha. |
| 7 | 20,10 (g9) | — (pasa) | "Se quedó en Valizas…": STT "Sí quedó". La primera vocal tiene F1 410 / F2 2260, casi igual a la "e" de "que" (445 / 2440) y lejos de la "i" de "Valizas" (351 / 2830): es "Se". | Nada. |
| 8 | 40,13 (s14) | — (pasa) | "Ah, cierto. Voy.": el STT no oye el "Ah", pero está: vocal abierta de 0,38 s (-12 → -28 dB, sin sibilante), después la s de "cierto" (0,40-0,53, > 4 kHz -26) y "Voy" en 1,03-1,30. Es un "ah" de suspiro, bien. | Nada. |
| 9 | 5,58 (s4) | baja | "Yo congelo hasta que vuelva.": el "Yo" es muy corto (consonante 0,03-0,10 a -24 dB + vocal de 50 ms) y el STT no lo oye. El remate de la línea ("hasta que vuelva") está limpio; la burbuja dice "Yo congelo". | Nada (no es el chiste). |
| 10 | 19,01 (m8) | — (pasa) | "¿Y Sole?": STT "sole". La "y" está (0,03-0,10, F1 277 / F2 2320 = i). | Nada. |
| 11 | 49,04 (m18) | — (pasa) | "Comentá": "tá" (0,48-0,60) es la sílaba más fuerte de la palabra (-9/-10 dB, 125 ms + cola): acento agudo, voseo correcto. El STT nunca pone la tilde. | Nada. |
| 12 | 10,62 / 33,93 | baja | g5 "Mauro, me cobraste enero." -11,5 LUFS es la línea más fuerte del reel (2 LU sobre g1/g15); s13 "¿Hasta cuándo? Y… febrero." -15,6 la más baja. | `voz("g5", T.g5, -2.5)`, `voz("s13", T.s13, 0.5)`. |
| 13 | — | baja (proceso) | Los stems del repo (`assets/audio/stem-voz.wav` / `stem-resto.wav`, 04:07) son de una mezcla vieja (P4 corrido). Quien corra `medir.py` sin `MEDIR=1` mide algo que no es el mp4. | Regenerar stems con `MEDIR=1 node gen.mjs` en la próxima mezcla (o borrar los viejos). |

## Pausas, cortes y SFX

- **Pausa antes de "…Se descongelaron."**: m6 termina en 14,94; m7 arranca en 16,48 → **1,54 s** (vara ≥ 0,8), con la cara
  de Mauro (15,19), la escoba (15,61) y el bollo (16,03-16,36). Dura bien; el problema es de nivel de cama (#2).
- "¿Y Sole?" (19,01-19,77) → g9 en 20,10: 0,33 s, bien. "Enero, no. │ Febrero, sí.": 0,27 s de silencio adentro de m16,
  bien. "¿Hasta cuándo? │ Y… │ febrero.": 0,28 / 0,25 s, bien.
- **SFX: no encontré acciones visibles mudas.** Hay marcador en el cuadro 0, papel al arrancar el post-it, palmada en cada
  post-it pegado (12) con tic del contador, pops de burbujas mudas, whoosh en cada corte, ventilador + tela/clic de la
  puerta (fallback, sin sonido real de heladera), papel cada tercer post-it que cae, gotas (enero, 14,06, 15,44), tela al
  señalar, escoba (tela con lp) + tierra + papel mojado del bollo, glitch en los cuatro rótulos rojos, papel del post-it de
  Sole que se abre, olas + gaviota en las dos Valizas, stinger, pops del cartel, toques + ding en la pausa del celular,
  teclas al tipear, pop del calendario, tics + dings en los paneles, notis por aviso, vibra + noti en Valizas, toque en
  Voy, ding del inserto de febrero, pasos + bolsa de papel de Sole, pops del cierre. Opcionales: la torta frita que Sole
  le da al bañista (21,5-22,4) no suena; la puerta de la heladera sigue siendo tela + clic (el plan pedía la succión del
  burlete si había un CC0).
- Burbujas contra lo que se dice (hoja cada 0,5 s): todas coinciden con `guion.txt` y con las tomas ("Mauro, ¿me congelás
  enero? Me voy a la playa." · "Hecho. Quedás congelada." · "Yo congelo hasta que vuelva." · "Mauro, me cobraste enero." ·
  "Imposible. Estás en el freezer." · "…Se descongelaron." · "¿Y Sole?" · "Se quedó en Valizas. Vende tortas fritas." ·
  "Pausala vos. Dos toques." · "Listo. Congelada hasta febrero." · "¿Hasta cuándo? Y… febrero." · "Ah, cierto. Voy." ·
  "Mauro, ¿me cobraste enero?" · "Enero, no. Febrero, sí." · "¡Volví! Traje tortas fritas." · Comentá PAUSA…). Ninguna
  gris ni fantasma a esa resolución.
- Planos > 3 s: P1 0-3,37 (el cuadro 0, con burbujas que cambian; pasa) · **Q1 26,45-30,18, 3,73 s** (#3) · Q5 41,78-45,91
  (4,13 s, pero con el inserto del celular en 43,86-44,9 en el medio: pasa justo) · cierre 3,01 s (pasa).
- Tramo sin voz más largo: 36,08-40,13 (4,05 s, #3). Mezcla ahí -34/-38 LUFS, bien.

## Resumen para el constructor

Números de la mezcla en regla (-14,1 / -3,0 dBFS / 0 clipping / voz ≥ 18,7 LU / huecos ≤ -33,5). Las tomas dudosas pasan
por envolvente y formantes (m7 tiene el "Se", g9 dice "Se", s14 tiene el "Ah", "Comentá" agudo). Lo que hay que arreglar:
**#1** el "gimnasio" cortado por el final del video, **#2** la cama tan baja que la pausa del remate no se siente y la
música que vuelve encima del remate, **#3** recortar ~1,5-2 s (g1b a la mitad, Q3 en un plano) para ganar aire.
