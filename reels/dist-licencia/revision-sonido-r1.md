# Revisión SONIDO Y RITMO · dist-licencia · ronda 1

Medido sobre `renders/dist-licencia-final.mp4` (53,97 s), los stems, `assets/voice`, `partes/rec` y `partes/tomas`. Nada escuchado: es onda, niveles, tono (F0), cuadros y STT ya medido (no se corrió STT). Hojas y scripts en `/tmp/qa-dist-licencia-sonido/`.

**Veredicto: 1 ALTA, 9 MEDIA, 8 BAJA.** La mezcla está bien; lo flojo es el tiempo de lectura de la solución y dos finales de palabra cortados.

## ALTA
1. **25,30-29,16 s · la demo del producto no se llega a leer.** El plan pedía 4,2 s o más y quedó en 3,86, con cuatro pantallas:
   - "¿Y tu pedido de los martes?" + dos botones (55 caracteres): 0,90 s, y el toque llega a los 0,64.
   - "Anotado / Va el lunes 18." (22 caracteres): **0,72 s**, bajo el mínimo de 0,9.
   - "Hola, Héctor. ¿Cerrás en enero?" + botones (49) y encima el rótulo "Le llega solo a cada comercio" (29): 1,10 s.
   - "Del 4 al 17": visible unos 0,5 s.

   Además son 4,98 s sin voz (24,27-29,25), el hueco más largo del reel. Arreglo casi sin sumar tiempo:
   - `q1d` = q1c + 1,30 (tocaA + 0,9) y `q1f` = q1e + 1,15 (tocaC + 0,85).
   - **Que "Por fin." suene sobre "Anotado"**: `h13` = q1f + 0,50, y cortar a Héctor justo antes de "Alguien que anota.", con la burbuja entera. "Anotado" queda ~1,2 s y el tramo baja ~0,3 s.
   - El rótulo, recién en el calendario (`q1d + 0.1`): deja de competir con la primera pregunta.

## MEDIA
2. **11,46 s · "te avisé" (u5) está cortado en la última vocal.** La toma 05-ruso-a viene truncada del TTS: el archivo original termina a -11 dB, en plena "é", que dura ~140 ms (en la c, ~240). **Cambiar a 05-ruso-c** (mismo "oyó", cola limpia hasta -66 dB): `v 05-ruso-c u5 1.12 0.58:1.01:0.26` → ~1,49 s (+0,05).
3. **31,0 s · "anota" (h13) pierde el final de la "ta".** 13-hector-a termina a -26 dB, con unos 70 ms de "ta", y después viene el corte a la cabina. Las tres tomas están truncadas; **la c es la que más conserva** (~140 ms, baja a -30). El STT oyó "anuta" en la c y "anota" en la a. Opciones: `v 13-hector-c h13 1.12 0.70:0.99:0.20` (~1,77 s), o la a con la "ta" de la c pegada en el silencio de la "t" (a 1,94 s, c 1,91 s). Prefiero la c entera.
4. **43,48 s · "¿Ya?" arranca con 0,2 s casi mudos** (-36 a -26 dB): la burbuja está y la boca sigue cerrada 3 cuadros. **Usar 19-hector-a** (mismo "oyó: ya", ataque en 0,1 s): ahorra 0,2 s. **No sacar el "¿Ya?"**: sin él, "Dijiste el dieciocho." no contesta a nada.
5. **5,86-7,51 s · el cartel de Walter pide más tiempo.** "Si viene a cobrar: vuelvo en marzo." (35) en 1,65 s son 21 caracteres/s, más "Cerrados: 3". Llevarlo a 1,80. El de Susana (26) está justo con 1,65. **No bajar ningún cartel de P2 a 1,2 s**, como proponen las notas.
6. **Rótulos de la solución que entran tarde:**
   - 34,24 s "Ya saltea a los cerrados" (24): 0,85 s. Entrarlo en `gris + 0.2` → 1,15 s.
   - 46,15 s "$ 216.000 que no salieron a pasear" (34): 1,13 s, 30 caracteres/s. Entrarlo en `cero + 0.05` y adelantar `cero` a q4p + 0,40 → 1,50 s.
   - 52,27 s "Enero, Carnaval o Turismo: pregunta antes / scalerics.com" (55): 1,70 s. Entrarlo en `palabra + 0.6` (~51,5) → ~2,2 s o más.
7. **42,38 s · la persiana que sube casi no suena.** Es la acción que abre Q4 y sale de un silencio, pero mide -43,5 / -41 LUFS, ~10 dB bajo el techo. El tramo elegido de `bsb-cortina.wav` tiene su pico a 1,09 s y se normaliza por ese final. Elegir otro `desde` con el golpe al principio, o subir el arranque, hasta ~-33 en 42,46-42,9.
8. **9,88 y 12,25 s · los dos primeros dobleces no se oyen.** El papel queda 2 dB (dob1) y 6 dB (dob2) sobre el fondo; en dob3 y dob4 sale 13 dB porque ya no hay música. El doblez es el mecanismo del chiste. Causa: `papel.wav` pica a 450 ms y se corta en 420. Usar `desde` ~0,25-0,30 para que el pico caiga dentro del doblez (0,24 s) y antes de la voz; subir dob1, dob2, dobA y dobB ~5 dB.
9. **Los techos por encima de -38 no hacen nada.** `ganancia()` usa `Math.min(o.techo ?? TECHO, TECHO)` con `TECHO = -38`: `tic(…, -34)`, `papelF` -35, puertas -36, `toque` -36, `cero` -36/-37 y stinger -37 salen todos a -38. Para subir algo (puntos 7 y 8) hay que cambiar esa línea o usar `extra`. Hay margen: sin voz, el máximo es -31,6. Verificar después con `medir-sfx.py` (≤ -31).
10. **50,39 s · el cierre dura 3,58.** r23 tiene ~0,3 s mudos después de "ENERO" (toma e, 1,08-1,38). `v 23-ruben-e r23 1.22 1.10:1.37:0.08` → ~3,15 s, cierre ~3,3. Pasar el mismo corte y el 1.22 a `esc()` de `palabras-r23.json`. **No usar la c** (3,37 s): dio "dinero", y es la palabra que hay que comentar.

## Recorte: de 53,97 a ~53,2 s
| Cambio | s |
|---|---|
| r23: pausa y tempo 1.22 | -0,27 |
| "Por fin." sobre "Anotado" | -0,30 |
| h19 toma a | -0,20 |
| Cartel verde: narrador a 1.12 y sacar el piso de 2,2 (P2 = P1 + LEN.nar + 0,12) | -0,16 |
| `p4` = p3m + 0,80 (la voz termina en 18,70) | -0,15 |
| `c` = fin(u22) + 0,22 | -0,14 |
| `p3d` = gira + 0,42 (el giro termina a los ~0,25 s) | -0,10 |
| `p2a` = fin(u3) + 0,12 | -0,08 |
| **Suma recortes** | **-1,40** |
| Pregunta +0,20 · pedido +0,25 · Walter +0,15 · u5 +0,05 | +0,65 |
| **Neto** | **-0,75** |

Es estimado. Si tiene que ser 53,0 justo, sacar 0,1 a `q2i` → `q3a` y 0,1 al arranque de Q2 (`r14` = q2 + 0,32).
**No tocar:** la pausa antes de "Sí, a vos." (0,52), la cara muda (0,52), la boca abierta de Q3r2 (0,82), la pausa antes de "Todos, jefe.", "¿Ya?" ni los carteles de P2.

## BAJA
11. **14,84 s · el corte de música antes de "Sí, a vos." baja solo ~5 dB** (sobre 250 Hz: -47 → -52), porque la música ya venía bajada por la voz. En 41,56 baja ~8. El silencio está; subir un poco la cama en "¿A mí?" sin pasar de 6 LU.
12. **8,91 s · un clic en r4**, a 45 ms del final: una muestra suelta que `deglitch.py` no agarra porque vale 141 y su tope es `abs(y)<140`. Subir ese tope a 200. En el MP4 queda tapado por el whoosh.
13. **47,38 s · el ronquido entra tarde:** el audio tiene 0,33 s de aire al principio y suena bajo la voz de Nico. `desde: 0.33` lo pone en el hueco de 0,46 s.
14. **0,55 s · la gaviota no se oye** (-43, con la voz a -14): correrla a 2,87-3,15 o a P2a (playa), o sacarla.
15. **11,54 s · "¿Cuándo?" está 0,62 s**: es una palabra y suena; se entiende. Sumarle 0,1 si sobra.
16. **31,52-33,54 s · "Están de licencia." está 1,03 s** (18 caracteres, 17/s): justo.
17. **Los dobleces se leen enteros ~0,2 s antes de la voz:** "Dos veces." se ve ~1,2 s antes de oírse. No quema el remate, porque el fuerte va en otro doblez.
18. **Este MP4 está a 15 fps** (810 cuadros). El que se entregue, a 30.

## Tomas dudosas de las notas
| Toma | Qué dice la medición | Decisión |
|---|---|---|
| r2-b "¿Quién cierra en enero?" | "Quién" está: ~140 ms, -11 dB, tono alto (~265 Hz), separado de la "s". En la a es más débil; la c dio "encierra en nl" | Dejar b |
| u7-b, corte de la 07 | Termina a -57 dB después de "veces"; la repetición quedó entera afuera. Sin clic | Dejar |
| r14-a "¿No parás?" | "-rás" sale 12 dB más fuerte que "pa-", con "s" clara de ~200 ms: acento al final | Dejar a |
| r16-c "Pará." | Las dos sílabas miden casi igual y el tono baja de 122 a 78 Hz: puede sonar "para". Es la única donde el STT oyó la palabra ("bara"). En la a la segunda sílaba dura el doble, pero es más floja y el STT la perdió; la b está truncada | Dejar c; la burbuja lo aclara. Si alguien la oye como "para", regenerar solo "¡Pará!" |
| r23-e "Comentá" | "-tá" sube de ~190 a 300 Hz y es lo más fuerte: acento al final. El STT solo no escribe la tilde | Dejar e |
| u17-c | Cola limpia; la a está truncada (-39 dB) y la b es 0,4 s más larga | Dejar c |

## Lo que está bien
- -14,0 LUFS, pico real -2,9 dBTP, sin clipping ni clics detectables en el MP4.
- Voz sobre el resto: mínimo 8,9 LU en ventanas pareadas (6,8 con el criterio más duro), mediana 25,5.
- SFX sin voz: máximo -31,6 LUFS.
- Los 22 parlamentos entre -10,6 y -12,8 LUFS momentáneos: 2,2 LU de diferencia.
- Mezcla y MP4 alineados (0 ms), y todas las voces en su tiempo.
- Toques, giro, dobleces, puertas y rótulo entran con su acción, a un cuadro o menos.
- Los cortes internos de las tomas caen en silencio: no comen sílabas (los puntos 2 y 3 vienen del TTS).
- Ningún plano pasa 3 s sin un cambio en pantalla.
