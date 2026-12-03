# contable-quien-presento · revisión de sonido y ritmo · ronda 2 (revisor independiente, 03-12)

**Qué se midió.** El MP4 final (`renders/contable-quien-presento-final.mp4`, 47,27 s) con ebur128 (peak=true) y astats; los
stems `assets/audio/stem-voz.wav` / `stem-resto.wav` con `medir.py` (ventanas de 0,5 s, momentánea 400 ms, ganancia final).
Antes se comprobó que los stems corresponden al MP4: la envolvente (10 ms) del audio del MP4 y la de `mezcla.wav` coinciden con
desfase 0 y error residual mínimo. STT de Google es-UY **sin pistas de frases** y con 3 alternativas, sobre el MP4 entero (en
tramos) y sobre cada línea dudosa, más la misma línea en el stem de voz solo (`renders/qa-r2-sonido/stt.mjs`). Cuadros con ffmpeg
en el cierre, en Q4b/Q5 y en l2. No se tocó nada del reel salvo este archivo.

## Números globales
| medida | valor | vara | ok |
|---|---|---|---|
| Integrado (MP4 final) | -14,0 LUFS | -14 | sí |
| True peak / pico de muestra | -4,0 dBTP / -3,97 dBFS | ≤ -1,5 | sí |
| Clipping | flat factor 0, ninguna muestra a fondo | 0 | sí |
| LRA | 9,4 LU | - | - |
| Voz contra resto, peor tramo con habla (medir.py, pareado y máx./máx.) | +8,1 LU (39,5 s) · ningún tramo < 6 | ≥ 6 | sí |
| Resto en tramos sin voz (medir-sfx.py sobre el MP4) | máx. -31,4 LUFS (25,5 s) | ≤ -31 | sí |
| Duración | 47,27 s | ~45 s con diálogos | no (aceptado por el coordinador en r1) |
| Parte 2 + cierre | 23,73 s = 50,2 % | ≥ 50 % | sí |
| Tarjeta de cierre (s10-palabra) | 44,23-47,23 = 3,0 s | 2,5-3 s | sí |
| Pausa antes de "Depende de quién lo abra." | 0,80 s (fin a2 9,95 → l2 10,75) | 0,8 | sí |
| Pausa antes de "El otro." | 0,93 s (fin f2 18,50 → a4 19,43), mezcla en -40/-41 LUFS en 19,3-19,4 | seca | sí |

El tramo de 39,5 s (+8,1 LU): es el arranque de f4 "¿Y quién…" (39,85) con el whoosh del corte a Q5 (39,75) todavía sonando;
en 39,9-40,1 la voz sube a -18/-15 y la diferencia pasa a +12/+14. Cumple con margen (≥ 6) y la palabra se entiende (STT "Y
quién me lo presento"). Sin defecto.

## Lo que oye el STT (sin pistas), por línea
- 0-5: "Adriana lo mío no vencía el 18 / lo de Fernández lo presentaste vos" ✓ · 4,9-7,4: "Yo pensé que vos Yo pensé que vos" ✓
- 7,8-10,2: **"acá dice yo Quién es yo"** ✓ (alternativas "quien yo", "Quiénes yo": el "es" está pero va pegado; aceptable)
- 10,6-12,3 (l2, toma 06d-b): **1.ª "depende de que lo abra" · 2.ª "depende de quién lo habrá" · 3.ª "depende de quién lo abra"
  (la de mayor confianza, 0,79)**. En el stem de voz solo, lo mismo. "abra" llano ya sale primero (en r1 salía "habrá"): resuelto.
  El "quién" queda débil (el STT duda entre "que" y "quién"). Ver BAJA 1.
- 12,8-15,8: "Fernández El recargo lo pagamos nosotros" ✓ · 15,8-19,3: "Gracias Adriana y lo del bps" ✓ · 19,2-20,7: "el otro" ✓
- 20,7-23,5: "un sistema de vencimientos más tarde" ✓ · 26,2-28,8: "mío" ✓
- 30,7-33,5: "Adriana lo mío no vencía el 18" ✓ · 33,4-36,2: "presentado el 15 te mando el comprobante" ✓ · 36,1-37,5: "y lo del
  bps" ✓ · 37,4-39,3: "Belén el 16" ✓
- 39,6-41,4: **"Y quién me lo presento"** (2.ª "Y quién me lo presentó") ✓ — en r1 salía "y que me lo presento": resuelto.
- 41,3-43,0: **"yo Lucas"** ✓ (el "Yo." se oye).
- 43,3-47,27: **"Comenta vencimientos y te mando cómo funciona para tu estudio"** ✓ (el STT no pone tildes; "Comentá" agudo hay
  que confirmarlo de oído, no es medible así).
Burbujas = guion = lo que se oye en todas las líneas (l2 "Depende de / quién lo abra.", f4 "¿Y quién me lo / presentó?", a7
"Belén. El dieciséis.", tarjeta "Comentá VENCIMIENTOS y te mando cómo funciona para tu estudio").

## Defectos

**ALTA:** ninguno.

**MEDIA:** ninguno nuevo. (El largo de 47,27 s sigue por encima de los ~45 s, pero el coordinador lo aceptó en r1 y no tiene
arreglo barato sin tocar las pausas de remate.)

**BAJA**
1. **10,75-11,94 s · "Depende de quién lo abra.": el "quién" suena débil.** El STT oye "depende de que lo abra" como 1.ª
   hipótesis (con "quién lo abra" como 3.ª y de mayor confianza). El chiste se sostiene igual porque "quién" está grande en la
   burbuja desde el cuadro 10,7 y "abra" ya es llano. Si se regenera algo: la misma toma con "quién" un poco más marcado (tono
   "acentuando QUIÉN"), o subir 2-3 dB solo la sílaba "quién" (~10,95-11,15 en la mezcla). No bloquea.
2. **43,45-44,23 s · la tarjeta de cierre entra 0,8 s después de "Comentá"** (y a mitad de "VENCIMIENTOS", que arranca ~43,85).
   Entre 43,33 y 44,23 Adriana habla sin ningún texto en pantalla (no hay burbuja de a8): sin sonido, ese segundo no dice nada.
   Es el precio de dejar la tarjeta en 3,0 s con una línea de 3,64 s. Arreglo posible: una burbuja corta "Comentá…" sobre
   Adriana en 43,45-44,23, o arrancar la tarjeta en T.comenta (43,43) y aceptar 3,8 s (8c pide 2,5-3 s: elegir). No bloquea.
3. **23,8-31,0 s · la parte 2 sigue con poca energía sonora:** 7 s con la sola voz de "Mío." (0,4 s); la mezcla va en -32/-36 LUFS
   momentáneos contra un programa de -14 (en r1 -33/-37). Mejoró y está limitado por el techo de -31 de los tramos sin voz
   (medir-sfx da -31,4 en 25,5 s: ya está al límite). Visualmente cambia algo cada 0,4-1 s (ticks, contador, vibra, aviso,
   panel), así que el ritmo visual está; solo queda como observación. Sin acción obligatoria.
4. **43,45 s · "Comentá" (aguda) no verificable por STT.** Confirmar de oído que no suena "Comenta".

## Estado de los puntos de r1
| r1 | qué | estado r2 |
|---|---|---|
| 1 | l2 "abra" sonaba "habrá" | **Resuelto** ("abra" sale 1.º); queda el "quién" débil → BAJA 1 |
| 2 | f4 "¿Y quién…?" sonaba "¿Y qué…?"; f4/l4 bajas | **Resuelto** (STT "Y quién me lo presento"; f4 -11,5/-12 momentánea, a la par de las demás) |
| 3 | Tarjeta 3,4 s | **Resuelto** (3,0 s); efecto colateral → BAJA 2 |
| 4 | 48,27 s y parte 2 < 50 % | **Parcial**: 50,2 % ✓; 47,27 s (aceptado) |
| 5 | Pausa antes de "El otro." a -30 LUFS | **Resuelto** (-40/-41 en 19,3-19,4) |
| 6 | Pozo de la parte 2 (-33/-37) | **Mejorado** (-32/-36); al límite del techo → BAJA 3 |
| 7 | Q4 de 7,5 s en un solo plano | **Resuelto** (Q4 2,70 · Q4m 2,65 · Q4w 3,01 · Q4b 0,60 s) |
| 8 | "El dieciséis." con burbuja en Belén | **Resuelto** (burbuja en Adriana hasta 39,15; Q4b sin burbuja: visto en cuadros 38,9-39,7) |
| 9 | Música no se cortaba seca en el stinger | **Resuelto** (resto -49/-54 LUFS en 21,9-22,0 antes de la cama del cartel) |
| 10 | Ring inaudible | **Resuelto** (resto -30,4 en la ventana de 0-0,4 s; en Q4 -31,9) |
| 11 | "Yo." de "Yo. Lucas." | **Resuelto** (STT "yo Lucas" sobre el MP4) |
| 12 | "Comentá" agudo | Sigue sin verificar por STT → BAJA 4 |
| 13 | SFX duplicados / whoosh del cartel | **Resuelto** en el cartel (whoosh-cinematic); los clicks iguales quedan, sin importancia |

## Escenas y SFX
Planos de más de 3 s: solo C (43,33-47,23, 3,9 s), que es el cierre con la tarjeta de 3,0 s adentro; P4 (12,87-15,88) llega justo a
3,0 con el chip rojo en 15,66; Q4w 3,01 con la burbuja que cambia y el comprobante. Nada quieto más de 3 s.
SFX: la lista de r1 sigue vigente (gen.mjs sin cambios en esa parte salvo los niveles corregidos en r1); no encontré acciones
visibles nuevas sin sonido en los cuadros mirados (cuelga el tubo en ~43,5: plástico + metal; puño de Belén 39,15: tela;
fila "Presentado por: Lucas" 39,75: pop).

## Veredicto
**Pasa en sonido y ritmo.** Sin ALTAS ni MEDIAS. Las 4 BAJAS son opcionales.
