# taller-te-transfiero · revisión de SONIDO, RITMO, GUION Y DATOS · ronda 3

Sobre `renders/r3/taller-te-transfiero-final.mp4` (49,41 s, 1080x1920, 30 fps) y los stems de `assets/audio/` (49,4 s).
Herramientas: ffmpeg (ebur128 con peak, astats, detección de cortes por `scene`, RMS del stem de resto cada 0,1 s),
`medir.py` y `medir-sfx.py` del reel (solo lectura), loudness integrado por línea en el final, hojas de cuadros cada
0,5 s, tiras a 10 fps del panel (36,55-38,05) y a 5 fps del rótulo (11,0-13,0), la portada. STT de Google **sin sesgo de
frases** (3 alternativas, es-UY y es-AR, 0,6 s de silencio alrededor) sobre cada `assets/voice/*.wav`, sobre los tramos
del mp4 final y sobre las tomas crudas de 14-daniel. No se editó nada del reel. Sin Chrome.

## Veredicto

**Mezcla: cumple. Guion y plata: cumplen. Ninguna ALTA: entregable.**
Queda **1 MEDIA que las notas dan por corregida y NO lo está** (Daniel sigue diciendo "Por cierto": `d14.wav` no se
regeneró porque la línea nueva de `procesar.sh` falla) y **1 MEDIA de proporción** que sigue igual (solución 47 %,
49,4 s; decisión del coordinador). El resto de lo marcado en r2 quedó resuelto y verificado.

## Medidas
| | medido | meta |
|---|---|---|
| Integrado final | **-14,0 LUFS** | -14 ±0,5 |
| True peak | **-2,9 dBTP** (astats: pico -2,95 dBFS, flat factor 0, sin clipping) | ≤ -1,5 |
| LRA | 5,7 LU | |
| Voz sobre el resto (tramos de 0,5 s, `medir.py`) | mínimo **14,5 LU** (criterio viejo 12,6), mediana 28,8 | ≥ 6 LU |
| Máximo sin voz (`medir-sfx.py` sobre el mp4) | **-31,3 LUFS** (27,0 s, toque de "Cerrar orden") | techo -31 |
| Duración | 49,41 s (parte 1 0-23,89 · cartel 23,89-26,15 · parte 2 26,15-46,35 · cierre 46,35-49,4) | ~45 con diálogos |
| Cierre | 46,37-49,4 = **3,03 s**; o17 termina en 49,10 (0,30 s de aire) | 2,5-3 s |
| Plano más largo | 2,8 s (Q4 a dos, 39,1-41,9); P4 a dos 2,53 s; pizarra con rótulo 2,1 s | ≤ 3 s |
| Pausa antes del remate | h9 termina 18,70 → "Te transfiero." 19,70 = **1,0 s**, con la cama bajando a -44/-46 dBFS en 19,1-19,4 | ≥ 0,6 s |

Loudness por línea en el final (LUFS): w1 -13,9 · o2 -12,9 · w3 -12,8 · o4 -14,7 · g5 -13,1 · d6 -13,5 · m7 -12,8 ·
o8 -12,8 · h9 -12,1 · o10 -12,6 · h11 -12,5 · nar -12,7 · o13 -12,9 · o4b -13,3 · **d14 -15,0** · o15 -14,1 ·
h9b -12,2 · o10b -13,7 · h16 -12,6 · o17 -13,8. Rango 2,9 LU. d14 idéntica a r2 (ver MEDIA 1).

## STT de cada toma usada (sin sesgo; el mp4 da lo mismo)
| línea | oye | estado |
|---|---|---|
| w1 | "Cuánto es Óscar" (0,87) | OK |
| o2 | "18.400" | OK |
| w3 / o10 | "te transfiero" (0,95) | OK |
| o4 / o4b | "nada anda con cuidado" / "anda con cuidado" | OK |
| g5 | "te transfiera la noche" / "te transfiero a la noche" | OK (igual que r2) |
| d6 | "te transfiero mañana" (0,91) | OK |
| **m7 (07-maxi-b)** | "jefe transfirieron" (0,95) en la voz y en el mp4 (12,7 y 34,96) | **RESUELTO** |
| o8 | "está cargando" (0,97) | OK |
| h9 | "Oscar son 64000" (voz 0,70; mp4 0,83-0,86) | OK |
| h11 | "sos el quinto hoy" | OK |
| narrador | "un link de pago más tarde" (0,97) | OK |
| o13 | "te llegó el celular" ("al" cerrada, BAJA de r2, sigue) | aceptable |
| **d14** | "**Por** cierto ahí va" (0,89) en la voz, en el stem y en el mp4 (33,37) | **SIGUE** (MEDIA 1) |
| o15 | "ya cargó todos" | OK |
| h16 | "ya sos el primero" / "sos el primero" | OK |
| o17 | "Comenta cobro y te mando cómo funciona para tu taller" (0,93) | OK |

## Estado de lo marcado en r2
| # r2 | defecto | estado r3 |
|---|---|---|
| MEDIA 1 | d14 "Por cierto" | **NO resuelto** (declarado resuelto en NOTAS). Ver MEDIA 1 |
| MEDIA 2 | panel "Por cobrar" bajaba en 0,6 s durante el push-in | **Resuelto**: 71.800 (36,55) → 53.400 (36,85) → 44.200 (37,25) → 12.700 (37,55) → $ 0 (37,95), encuadre quieto, cada cifra 0,3-0,4 s, "Todos." cae con el $ 0 |
| MEDIA 3 | rótulo $ 38.600 duraba 1,0 s | **Resuelto**: 11,15-12,6 = 1,45 s |
| MEDIA 4 | proporción y duración | **Igual**: ver MEDIA 2 |
| BAJA 1 | tachado de "Óscar" 0,1 s | **Resuelto**: inserto 45,67-46,37, tachado completo visible ≥ 0,4 s |
| BAJA 2 | o17 pegada al final | **Resuelto**: 0,30 s de aire |
| BAJA 3 | globo tapaba "Por cobrar" | **Resuelto**: globo arriba de la tablet, encabezado legible |
| BAJA 4 | m7 "jefe de transfirieron" | **Resuelto** (07-maxi-b; md5 de `m7.wav` = procesar.sh con 07-maxi-b) |
| BAJA 5 | o13 "el/al" | Sin tocar (se entiende) |
| BAJA 6 | portada | `portada.png` existe y cumple; ver BAJA 1 |
| BAJA 7 | corchetes viejos en guion.txt | **Resuelto** |

## Defectos

### ALTA
Ninguna.

### MEDIA
1. **33,37-34,15 · d14: Daniel sigue diciendo "Por cierto", la burbuja dice "Uh, cierto." La corrección declarada
   ("d14 = 14-daniel-b, +1,5 dB") no llegó al render.** Pruebas: `assets/voice/d14.wav` es el mismo blob de git en el
   commit de r1 y en el de r2 (22be7ce5…; en el diff r1→r2 de `assets/voice` solo cambió `m7.wav`); su envolvente
   correlaciona 0,95 con la toma cruda **14-daniel-c** (0,75 con b); el loudness de la línea es idéntico a r2 (-15,0,
   la más baja del reel). Causa: la línea nueva de `partes/procesar.sh`
   `v ${D14:-14-daniel-b} d14 1.05 0.003:0.2:0.0 1.177:1.53:0.18` **hace fallar a ffmpeg** (reproducido en scratch:
   "Value -0.022000 for parameter 'st' out of range" en el `afade` del primer tramo, porque `0.003 - 0 - 0.025 < 0`),
   no escribe nada y queda el d14.wav viejo. `v()` no sirve para recortar la cabeza de una toma.
   **Arreglo:** sacar el primer corte y recortar la cabeza aparte, sin comerse el ataque: la voz de 14-daniel-b arranca
   en ~0,17 s, así que cortar en **0,14** (no en 0,2). Probado en scratch (atrim 0,14-1,177 + 0,18 s de silencio +
   1,53-fin, atempo 1,05): el STT oye "un cierto ahí va / es cierto / y cierto", nunca "Por"; con el corte en 0,2 no lo
   probé, pero se come ~30 ms del ataque y puede volver a sonar a "P". La línea pasa de 1,30 s a ~1,7 s (+0,4 s en Q2:
   recalcular `CORTE.d14` y compensar, ver MEDIA 2) y hay que subirla ~+1,5 dB. Después de procesar, verificar que
   `d14.wav` cambió (duración ≠ 1,295 s) y pasarle el STT. Si b no convence al oído, regenerar 14 con "¡Uh! … cierto.
   Ahí va.".
2. **0-49,4 · proporción y duración (igual que r2).** Solución en pantalla (parte 2 + cierre, 26,15-49,4) = 23,25 s =
   **47 %**; con el cartel, 51,6 %. "ANTES QUE TODO" pide la mitad o más, y 49,4 s está 4 s sobre ~45. Con el arreglo
   de MEDIA 1 la parte 2 gana +0,4 s (48 %). Si se quiere llegar al 50 % sin tocar chistes: en la parte 1, la app del
   banco (14,33-15,23) a dos tirones (-0,3 s) y 0,1 s menos por renglón de pizarra (6,36-10,95, -0,4 s). La pausa del
   remate (1,0 s) ya está justa: no tocarla. No bloquea; decisión del coordinador.

### BAJA
1. **Portada: `portada.json` dice `zoom` 1.2 / `foco` "80%" y NOTAS dice "zoom 1.25 foco 55 %".** El `portada.png` que
   hay cumple el punto 7 (personajes llenando la mitad de arriba, "¡TE TRANSFIERO!" 2 palabras entre signos,
   "VIERNES, 18:30.", sello TALLERES verde, fondo navy, sin texto del video, título dentro del recorte 4:5), pero la
   cara de Walter queda cortada por el borde izquierdo y el cartón "SBC 4127" queda medio hundido en el velo, justo
   arriba del texto. Dejar json y notas diciendo lo mismo y, si se regenera, bajar un poco el zoom o correr `foco_x`
   para que entre la cara de Walter.
2. **28,3 · o13: el STT oye "te llegó el celular"** (burbuja: "al celular"). Igual que r2; se entiende. No tocar salvo
   que se rehaga la línea.
3. **27,0 · el toque de "Cerrar orden" marca -31,3 LUFS sin voz**: dentro del techo (-31) por 0,3 LU. Si se remezcla
   por MEDIA 1, volver a correr `medir-sfx.py`.
4. **Rótulo de Q2 en pantalla: "se lo recuerda solo y con buena onda"; guion.txt: "solo, con buena onda".** Diferencia
   de una coma/"y" entre el guion y la pantalla; la pantalla está bien.

## Guion y datos
- **Cuadro 0:** "TALLERES MECÁNICOS" grande + chip "Viernes, 18:30." sobre la escena ya en curso (Walter y Óscar,
  "¿Cuánto es, Óscar?" en 0,1 s) ✓.
- **Plata, todo sumado de nuevo:** pizarra 18.400 + 9.200 + 31.500 + 12.700 = **71.800** ✓ · repuestos según
  `fuentes.md` 9.800 + 5.100 + 17.900 + 5.800 = **38.600** ✓ · orden 1.612 en tablet y WhatsApp 9.800 + 8.600 =
  18.400 ✓ · panel 71.800 → 53.400 → 44.200 → 12.700 → 0 (restas correctas) ✓ · rótulo P4 "Al proveedor $ 64.000 / En
  la cuenta $ 9.300 / Te deben $ 71.800" = saldo de la app "$ 9.300" ✓ (9.300 < 64.000 < 9.300 + 71.800: el chiste
  cierra) · recordatorio de Daniel orden 1.598 $ 31.500 ✓ · transferencia a Hugo $ 64.000 ✓ · `descripcion.txt`
  ($ 71.800, $ 38.600, "repuestos que le debés al proveedor") igual a la pantalla ✓. Fechas: viernes 27/11/2026 y
  lunes 30/11/2026 son correctas; horas de los celulares (18:31, 10:00, 9:01) coherentes con los chips.
- **Sin estadísticas ni afirmaciones generales;** `fuentes.md` lo declara y el reel no dice nada de afuera ✓.
- **Solución en pantalla y entendible:** tablet "Cerrar orden y enviar al cliente" → "Enviada al cliente ✓ Esperando
  el pago…", WhatsApp con detalle + [Pagar] [Datos para transferir] → "Pago recibido ✓", tablet "Pagado ✓",
  recordatorio amable, panel "Por cobrar" a $ 0. Se entiende qué se compra. Nada fuera de lo que vende Scalerics
  (automatización de cobro; la transferencia a Hugo es Óscar con su banco). Sin "bot/chatbot/agente", sin rayas
  largas, sin emojis, sin marcas ("Mi banco", chat genérico).
- **Cierre:** "Comentá COBRO y te mando cómo funciona para tu taller." en la voz (o17), en la tarjeta (46,4-49,4) y en
  la primera línea de `descripcion.txt` ✓; línea chica "El cobro de tu taller, automático: detalle, link de pago y
  recordatorio · scalerics.com" desde 47,8 ✓; `descripcion.txt` con "Agendá una videollamada gratis en scalerics.com
  (link en el perfil)" antes de 6 hashtags ✓. Voseo ("Andá", "Comentá", "debés", "Sos") y plural ("Armamos") ✓.
- **¿El remate pega?** Sí. "Te transfiero." en tres bocas, la pizarra que suma, el circulito, la pausa de 1 s y Óscar
  diciéndoselo al proveedor; la libreta con el mismo título y "Sos el quinto hoy." es el remate del remate, y la
  parte 2 devuelve cada beat ("¿Ya? Sos el primero.", "Óscar" tachado). Nadie queda mal parado: los clientes se
  olvidan de buena fe y Óscar es el eslabón del medio. Un dueño de taller se lo manda a otro. Se entiende sin sonido.
- **SFX en acciones visibles:** las cues de `gen.mjs` cubren toque de "Cerrar orden", "Pagar" + ding, "Pagado ✓",
  notificación del recordatorio, tics del panel + ding del $ 0, borrador (roce), "Confirmar", notificación de Hugo,
  birome del tachado, pops de la tarjeta, y en la parte 1 llaves, marcador por renglón, tics de la app, camión,
  papel, birome y stinger. No encontré acción visible sin sonido. (La cama queda pareja en ~-36 dBFS; no se puede
  confirmar cada efecto por nivel, sí por su cue.)
