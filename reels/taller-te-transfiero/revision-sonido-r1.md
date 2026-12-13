# taller-te-transfiero · revisión de SONIDO Y RITMO · ronda 1

Sobre `renders/r1/taller-te-transfiero-final.mp4` (52,07 s; idéntico byte a byte a `renders/taller-te-transfiero-final.mp4`)
y los stems de `assets/audio/` (stem-voz, stem-resto, mezcla y ganancia, todos de las 13:25, coherentes con el render:
en los tramos sin voz el resto con ganancia da lo mismo que el final, p. ej. 7,0 s: -31,3 / -31,4). Herramientas:
ffmpeg (ebur128 con peak=true, astats, perfil RMS cada 0,04 s), `medir.py`, `medir-sfx.py`, momentánea por tramos de
0,5 s del final, voz y resto, LUFS integrado de cada línea en el final, hojas de cuadros cada 0,25 s del mp4, STT de
Google **sin sesgo de frases** (es-UY y es-AR, 3 alternativas, tomas con 0,6 s de silencio alrededor; también sobre
las tomas crudas de `partes/tomas/` y sobre la palabra "Óscar" aislada), análisis espectral del arranque de h9 y
contorno de f0 de "Comentá" y "Andá". No se editó ni se regeneró nada.

## Veredicto

**Mezcla: cumple.** **Voces: un defecto alto a confirmar con oído (h9 "Óscar" suena "Buscar") y uno medio (o13).**
**Ritmo: largo (52 s) y con dos tramos flojos; recortes concretos abajo.** Se entrega después de resolver el 1 (cambio
de toma barato) y, idealmente, el 2-5.

## Medidas (cumple)
| | medido | meta |
|---|---|---|
| Integrado final | **-14,0 LUFS** | -14 |
| True peak | **-2,6 dBTP** (astats: pico -2,90 dBFS, 2 muestras, flat factor 0) | ≤ -1,5, sin clipping |
| LRA | 6,0 LU | |
| Voz sobre el resto (tramos de 0,5 s, ventanas pareadas) | mínimo **7,1 LU** (4,0 s, cola de "Te transfiero." sobre las llaves), luego 7,7 (11,0, cola de d6 sobre el marcador), 11,1 (36,0); mediana **22,9 LU** | ≥ 6 LU |
| Máximo sin voz (`medir-sfx.py` sobre el mp4) | **-31,1 LUFS** (35,5 s; también 32,0-33,0 el ding de "Pagado", 7,0 la bocina: -31,4) | techo -31 |
| Techo por efecto | por construcción: `ganancia()` recorta todo techo a `TECHO` -38 (el -31 del stinger queda en -38): efectos ≤ ~-36 M en el final | -31 |
| Silencio digital | ninguno de 0,25 s por debajo de -50 dBFS (lo más bajo: 13,33-13,42 a -45/-48) | |

Loudness por línea en el final (LUFS integrado): w1 -14,6 · o2 -13,2 · w3 -13,3 · o4 -15,4 · g5 -12,4 · d6 -15,4 ·
m7 -13,6 · o8 -13,8 · h9 -12,7 · **o10 -13,3 (remate, +2 dB)** · h11 -12,1 · nar -14,2 · w1b -14,6 · o13 -12,5 ·
o4b -15,2 · d14 -16,0 · m7b -13,6 · o15 -14,3 · h9b -12,7 · o10b -14,3 · h16 -12,9 · o17 -13,9.
**Tomas reusadas:** son el mismo archivo (w1, m7, h9, o10; o4b recortada de la misma toma de o4) y miden igual en las
dos apariciones (w1/w1b -14,6, m7/m7b -13,6, h9/h9b -12,7); o10 difiere 1 LU a propósito (+2 dB solo en el remate de P4).
Suenan igual.

**Burbujas:** el texto de las 21 burbujas coincide con `guion.txt`; aparecen con su línea (salen de los mismos `T.*` que
las voces; comprobado en las hojas: w3 3,0, o4 "Nada." 5,0, h11 23,75, "Ahí va." 37,25, "Todos." 41,0, o10b 44,5).
No hay subtítulos karaoke (correcto en este formato).

**Pronunciación confirmada por f0/energía:** "Comentá" (o17) aguda: "-tá" a 195 Hz y +8 dB sobre "-men-" (130-145 Hz);
"Andá" (o4b) aguda: "-dá" a 216 Hz y +9 dB sobre "an-". OK.

## Defectos

### Gravedad ALTA
1. **18,13 y 42,49 · h9 "Óscar, son sesenta y cuatro mil.": la primera palabra se oye "Buscar".** El STT sin sesgo
   transcribe "Buscar son 64.000" en las tres alternativas, en es-UY y es-AR, en `assets/voice/h9.wav` y en la toma
   cruda `partes/tomas/09-hugo-b.wav`; la palabra aislada (0-0,42 s) da **"Buscar" (0,93)**. El arranque no está
   recortado (la toma cruda sube natural en 30 ms), así que no es un artefacto del recorte: el espectro muestra la
   primera vocal con F1 que baja de ~470 a ~310 Hz (de /o/ hacia /u/), o sea "Uscar/Buscar". Es la línea que arma el
   remate (y el callback de Q4: suena dos veces) y es el nombre del protagonista; la burbuja dice "Óscar". **Arreglo
   barato:** `H9=09-hugo-c bash partes/procesar.sh` (la toma c es la única en la que el STT oye **"Oscar son 64000"**,
   0,66; 1,91 s, más corta que la b) y `node gen.mjs`; confirmar con oído que "mil" se entienda (una alternativa de c
   oye "64 min"). Si c no convence, regenerar 09 con "ÓS-car" marcado en el tono (abierta, sin u).

### Gravedad MEDIA
2. **30,13 · o13 "Te llegó al celular.": "llegó" poco claro.** STT sin sesgo sobre `assets/voice/o13.wav`: "tcbuen
   celular" / "decibal celular" / "Y si van al celular"; sobre la toma cruda 13-oscar-a: "Te sigo el celular" (0,64),
   recién la 2.ª alternativa es "Te llegó al celular?". La toma **13-oscar-b** da "Te llegó al cenar?" / "Te llegó el
   celular?" (el "llegó" sale claro, "celular" peor). Es la línea que presenta la solución. Escuchar a/b; si ninguna,
   regenerar con "te lle-GÓ al ce-lu-LAR", natural.
3. **0-52,07 · Duración 52,07 s.** CLAUDE.md: con diálogos "hasta ~45 s"; el plan apuntaba a ~45,5. Pasa por ~7 s.
   Recortes concretos (todos con los `T.*` de `gen.mjs`, sin tocar ningún chiste ni la pausa del remate):
   - **Q2 Graciela en la silla (34,87-36,02, 1,15 s mudos):** sacarlo, como prevé el plan (Graciela ya pasa a "Pagado ✓"
     en el panel de Q3): `T.q2d = r2(fin("o4b") + 0.35)` y su ding/toque fuera → **-1,15 s**.
   - **Pizarra, Sergio y TOTAL (11,36-12,16):** `T.wr3 = T.wr2 + 0.35`, `T.tot = T.wr3 + 0.35` → **-0,3 s**.
   - **Hueco muerto antes del sábado (ver 5):** `T.p3 = T.rotRep + 0.95` → **-0,3 s** (el rótulo de $ 38.600 queda
     ~0,9 s: si se acorta, pasarlo a una línea, "$ 38.600 de repuestos tuyos").
   - **P2a el auto se va (6,69-7,41):** `T.p2b = T.p2a + 0.5` (la bocina en 7,04 sigue en cuadro) → **-0,22 s**.
   - **P4 Hugo entra (17,28-18,03):** `T.p4h = T.p4 + 0.55` → **-0,2 s**.
   - **Q1 "Pagado ✓" (32,58-33,33):** `T.q1k = T.q1p + 0.55` → **-0,2 s**.
   - **Cierre (ver 6):** **-0,35 s**.
   Total ≈ -2,7 s → ~49,4 s (con el +0,35 del punto 4, ~49,7 s). Para acercarse más a 45 haría falta cortar un beat
   entero: el candidato es el montaje de la parte 1 (Graciela y Daniel quedan solo como renglones de la pizarra con sus
   voces en off), pero eso es decisión de guion. **No tocar:** el tironcito de la llave (3,89-4,61), la pausa antes de
   "Te transfiero." (20,03-21,36, con la música cortada en 20,43: funciona), "Está cargando." ni el callback de Q4.
4. **22,82-23,77 · El inserto de la libreta de Hugo dura 0,95 s** y "5. Óscar" recién queda escrito en ~23,2: el título
   "ME TRANSFIEREN" + la lista completa se ve ~0,55 s. El plan pide ≥ 1,2 s legible (es el remate del remate y se lee,
   no se oye). `T.p4u = T.p4i + 1.3` (+0,35 s). Además la birome suena baja: 22,9-23,6 a -36/-40 dBFS RMS (~-37 LUFS),
   inaudible en un celular; subirla a -34/-35 (techo `-37` antes del bus) para que el trazo se oiga.
5. **12,6-13,45 · Hueco muerto de ~0,85 s** (pizarra quieta con el rótulo, la cama se apaga: -40 a -48 dBFS RMS, el
   tramo más bajo del reel) justo antes del salto al sábado. Se siente como un corte de audio, no como una pausa. O se
   recorta (ver 3), o se tapa con un whoosh/stinger chico de cambio de día en `T.p3 - 0.15` y la cama que siga hasta
   el corte.
6. **48,57-52,07 · Cierre de 3,5 s** (tarjeta desde 48,75 = 3,3 s; o17 termina 51,56 y quedan 0,5 s de cola). Vara:
   2,5-3 s. `DUR` con `T.o17 + LEN.o17 + 0.25` (-0,25) y `T.c = T.q4l + 0.6` (-0,1; el tachado de "Óscar" se ve desde
   ~48,0). Queda ~3,15 s, que es lo mínimo con una toma de 2,91 s; para bajar más, o17 a atempo 1,1.

### Gravedad BAJA
7. **41,62 · Maxi borra la pizarra con el sonido del marcador** (`bsb-marcador.wav` a vel 0,8): se oye escribir, no
   borrar. Cambiar por un roce de trapo/manga (`k-cloth_1/2.wav`, o el mismo que usó vete-guarderia para borrar la
   pizarra), 0,4 s.
8. **48,37 · Ding después de tachar "Óscar" en la libreta de papel** (`ding(T.q4l + 0.5)`): un ding de interfaz sobre un
   papel suena raro. Sacarlo o cambiarlo por un pop suave/el rasgón de la birome.
9. **9,84-10,81 · Daniel "arriba de su camioneta, con el motor en marcha"** (plan): no hay motor. Un ralentí bajo
   (`auto-pasa.wav` con lp, techo -46) debajo de "Te transfiero mañana." lo ubica sin pisar la voz.
10. **0-3,79 (y 42,34-45,42) · Planos de 3,8 s y 3,1 s sin corte.** Hay un push-in lento (la imagen cambia de forma
    continua) y las burbujas cambian, así que no es una escena congelada; pero pasan los 3 s. Opcional: un contraplano
    de Óscar en "Dieciocho mil cuatrocientos." (1,18) y de Hugo en "Te transfiero." (44,51) de Q4.
11. **Niveles de línea dispares** (3,9 LU de punta a punta): d14 -16,0, o4 -15,4, d6 -15,4, o4b -15,2 contra h11 -12,1,
    g5 -12,4, o13 -12,5. +1,5 dB a d14, d6 y o4/o4b (y -1 a h11) los empareja.
12. **Tomas con palabras dudosas** (STT sin sesgo; sin oído humano no se confirma):
    - 8,1 g5: "Te transfiero **en** la noche" (0,92) en las tres alternativas; la burbuja dice "a la noche". Si se oye
      "en", o cambiar la burbuja a "en la noche" o probar 05-graciela-a/c (peores en el STT).
    - 36,32 d14: "**Por** cierto, ahí va" (0,88) / "Oh cierto": el "Uh" puede sonar "Por". Oír.
    - 13,51 / 38,1 m7: "jefe **de** transfirieron" (0,90): quizá una sílaba de más entre "Jefe" y "¿transfirieron?". Oír.
    - 0,1 / 29,09 w1: "Cuánto es oscar**o**" (0,78): posible vocal de cola después de "Óscar" (la cola de la toma, 0,82-0,88 s,
      a -28/-33 dB). Oír; si se nota, recortar w1 en 0,84 s con un fundido de 30 ms.
    - OK: o2, w3, o4, d6, o8, o10, h11, nar, o4b, o15, h16 ("Ya sos el primero", 0,95), o17.
13. **Nota, no defecto:** la cama de música debajo de la voz llega a ~-29/-30 LUFS en el final (CAMA +9 sobre su techo),
    por encima de -31; es música, no un efecto, y la voz queda ≥ 7 LU arriba siempre, así que cumple la regla de 6 LU.
    `medir.py` suma +6 +2,1 dB a los stems, lo que los deja ~5 dB por encima del final bajo la voz (no cuenta el
    limitador): las diferencias voz-resto valen, los niveles absolutos de medir.py no.

## SFX en acciones visibles (revisado con hojas cada 0,25 s)
Bien y en sincronía: papel de la orden (1,03), whoosh + llaves al agarrar (3,89) y al soltar (4,59), puerta y motor del
auto (6,24 / 6,69), bocina (7,04, el auto saliendo), marcador en cada renglón y en el TOTAL (7,49-11,86), glitch del
rótulo (12,21), tics del pulgar en la app (15,0-16,0), camión fuera de cuadro y pasos de Hugo (16,88 / 17,33-17,98),
papel de la factura (18,43), whooshes del paneo a la pizarra (20,38 / 21,0), papel y birome de la libreta (22,5 / 22,97),
stinger + pops del cartel, toque "Cerrar orden" (28,54), vibración del celular de Walter (28,91), "Pagar" + ding
"Pago recibido" (31,81 / 32,13), ding "Pagado ✓" (32,70), llaves (33,48), recordatorio a Daniel (36,14) y su pago
(37,36 / 37,63), tics del panel y ding del $ 0 (39,56-40,01 / 40,74, coincide con el cuadro de 40,75), toque y ding de
la transferencia de Óscar (44,94), notificación de Hugo (45,62), birome del tachado (48,02), pops de la tarjeta (48,97 /
50,52). Faltan o sobran: 7, 8, 9.
