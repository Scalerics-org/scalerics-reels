# dist-armado · revisión de sonido y ritmo · ronda 1 (revisor independiente)

Medido sobre `assets/audio/mezcla.wav` (md5 045bd1b5…, idéntico al que regeneré en una copia del reel en el scratchpad con
`MEDIR=1 STEMS=1 node gen.mjs`) y simulando la cadena de `paso10.sh` (loudnorm de dos pasadas, lineal, + AAC 192k).
El render del MP4 iba por el 43 % cuando cerré: **no se midió el MP4 final**. Al terminar, correr
`python3 medir-sfx.py renders/dist-armado-final.mp4 assets/audio/stem-voz.wav` y `ebur128=peak=true` sobre el MP4 para confirmar.

## Mediciones

| Qué | Resultado | Vara |
|---|---|---|
| Integrado mezcla.wav | -14,2 LUFS, LRA 6,2, pico -3,0 dBTP | |
| Simulación paso10 (salida AAC) | **-14,1 LUFS**, true peak **-2,8 dBFS** (loudnorm lineal, offset -0,07) | -14 / ≤ -1,5 ✓ |
| Clipping digital | ninguno en la salida (el limitador de gen.mjs a 0,675 hace el techo; 58 muestras en el techo de -3,4 dBFS) | ✓ |
| Voz contra música + SFX (ventanas de 0,5 s, criterio de medir.py) | mediana +25,2 LU; mínimo **+6,0 a los 4,5 s** (confirmado) | ≥ 6 ✓ |
| Voz contra resto cuadro a cuadro (ventanas de 400 ms con voz > -20 LUFS, es decir habla de verdad) | mínimo **+10,0 LU** (23,8 s cola del narrador sobre el pizzicato del cartel), después +10,5 (25,3 s "El de al lado." con el glitch), +10,7 (33,3 s "Ya lo vi." con la notificación) | ✓ |
| Tramos sin voz (medir-sfx.py) | máximo **-31,0 LUFS a los 29,5 s** (justo en el techo), 4,0 s -31,5, 30,0 s -31,4 | ≤ -31 ✓ (al límite) |

El +6,0 de los 4,5 s es un artefacto de borde: la ventana 4,5-5,0 agarra solo los primeros 60 ms de "Rubén, me llegó
todo." (g1 arranca a 4,94) contra el camión que se va y la cinta del cúter. Con la voz ya sonando (5,0 s) la diferencia es
+25 LU. El "criterio viejo" (máximos del tramo) da +3,4 en ese mismo borde; tampoco es un problema audible.

Nivel por línea en la mezcla (LUFS integrado del tramo): Rubén -12,3 a -13,8; Graciela -12,3 a -13,5; Héctor -12,9 a -14,4;
narrador -13,7; **Darío "¡Todo, jefe!" -15,0 (1,64 y 32,05 s) y "Todo, jefe." -15,4 (10,03 s)**; "No." (43,57 s) pico
momentáneo -15,2 contra -11/-12 de las demás líneas.

## Defectos (segundo exacto · gravedad)

1. **ALTA · duración total 49,23 s** (tope ~45 s con diálogos; Juan ya rechazó largos). Recortes concretos más abajo
   (~4,0 s, manteniendo parte 2 + cierre ≥ 50 %).
2. **MEDIA · 6,99 s "Todo aceite." (el primer remate) entra al limitador con +4,7 dBFS: ~8 dB de reducción** en la "T"
   (el resto de las líneas pasan 0,1-3,4 dB). La toma `g2.wav` llega a 0 dBFS (3 muestras planas, flat factor 4,4) y el
   compresor por voz (ataque 8 ms) no la agarra. Riesgo de chasquido/aplastado justo en el remate. Bajar g2 3-4 dB antes
   del compresor o ponerle un limitador propio (como `suave: false`).
3. **MEDIA · `r3.wav` "¿Descuento de qué?" viene recortada de Gemini**: 16 muestras a 0 dBFS, flat factor 7,0
   (`partes/tomas/10-ruben-c.wav` ya viene así), picos en 0,11 s ("DES"), 0,52-0,54 y 0,61-0,62 s ("QUÉ"). Suena en
   **18,02 s y 40,89 s**. Escuchar; si se oye la saturación, usar 10-ruben-a/b o regenerar.
4. **MEDIA · 33,21 s "Ya lo vi." (r4)**: el STT no la entiende sola en ninguna de las 6 tomas ("sarubbi", "salud y",
   "yarubi", "Hobby", "lobby"); ni con es-AR ni con la frase como pista. En contexto (pegada después de una frase) sí la
   oye "ya lo vi", y la burbuja dice "Ya lo [vi.]". Probablemente es "sha lo vi" rioplatense, pero hay que **escucharla**:
   si suena "salubi", regenerar con tono más claro o dejar la línea solo en burbuja.
5. **MEDIA · 14,70-16,48 s "Rubén, el arroz me lo quedo." (h1)**: el STT oye "me lo **quedó**" como primera opción, sola y
   en la mezcla (acento al final = "se lo quedó", tercera persona). Escuchar el acento de "quedo"; si suena agudo,
   regenerar (cambia el sentido del chiste).
6. **MEDIA · cierre 45,44-49,23 = 3,79 s** (vara 2,5-3 s). La tarjeta "Comentá ARMADO" está 3,12 s (desde 46,11) y la
   línea final 1,9 s (desde 47,33). La línea de Rubén sola dura 3,41 s, así que solo se llega a ~3 s solapándola con el
   panel (ver recorte a).
7. **BAJA · Darío ~2-2,5 LU más bajo que el resto** ("¡Todo, jefe!" 1,64 y 32,05 s, "Todo, jefe." 10,03 s). Subir d1/d2
   +2 dB. Igual "No." (43,57 s, el remate de la parte 2): +2 dB.
8. **BAJA · 36,52→36,94 s pausa antes de "Todo arroz." 0,42 s**, contra 0,6 s antes de "Todo aceite." (6,29→6,89). El
   callback pega más si la pausa es la misma. Además el STT de la mezcla oye "me llegó todo arroz" (se come el "Todo" de
   g3): la "T" de g3 es floja; escuchar.
9. **BAJA · 0-2,56 s la zorra no rueda**: solo pasos + dos golpes de metal (0,35 y 1,6 s). Falta el rodado de las ruedas
   del transpalet mientras Darío corre (un loop corto CC0 de ruedas/carro, bajo).
10. **BAJA · `whoosh.mp3` y `whoosh-short.mp3` son el mismo archivo** (md5 igual): los 6 whooshes del reel son idénticos
    (2,52 · 21,59 · 23,75 · 26,10 · 44,14 · 45,38 s). Variar con `vel` o con otro whoosh.
11. **BAJA · 48,1 s "distribuidora" (r6)**: sola, el STT oye "distribuidor" (la "a" final se cae); en la mezcla la oye
    entera. Escuchar también el acento de "Comentá" (el STT siempre devuelve "Comenta"; no distingue).
12. **BAJA · planos largos**: P4b 10,94-14,48 = 3,54 s (tiene cambios adentro: la segunda mitad de la burbuja a ~12,3 s y
    el rótulo a 13,28 s, aceptable); Q4 35,05-38,11 = 3,06 s (cambia la burbuja a 36,94, aceptable); C 3,79 s (punto 6).
    Ningún otro plano pasa 3 s.

Sin defecto:
- SFX presentes y reales (CC0, fuentes.md) en todas las acciones visibles pedidas: bocina 1,30 y 3,61 · zorra 0,35/1,6
  (metal) · caja de B-3 3,36 · puertas 4,25 · camión 4,28 · cúter/cinta 4,64/4,94 · botella 6,31 · papel 10,84 · glitch del
  cruce 13,28 · vibra 14,23/37,91 · sorbo 16,58 · stinger 20,39 · cartel (whoosh + 4 pops + pizzicato) · escáner 24,79 (bip
  grave + glitch rojo 24,91) · 10 bips 26,38-27,55 + ding · candado/click 28,45 · caja 29,39 · bip + notificación "Cargar ✓"
  29,5/29,7 · notificación del celular 32,81 · remito 34,42/34,72 · panel 44,14-45,07 · tarjeta 46,13/47,38. Ninguno suena
  sintetizado; el bip del lector es "pepSound1" de Kenney (CC0), electrónico como corresponde a un lector.
- Pausas antes de los remates: "Todo aceite." 0,60 s · "Cambiado. Pero todo." 0,58 s + 0,3 interna · "Con descuento." 0,60 s
  · "No." 0,41 s. Bien.
- Parte 2 + cierre = 24,17-49,23 = 25,06 s = 50,9 % ✓.
- Burbujas = audio: todas las líneas transcriptas (Speech-to-Text es-UY, sin pistas) coinciden con su burbuja, salvo las
  dudas de los puntos 4, 5, 8 y 11. "¡Todo, jefe!" (d1 y d2) la oye bien siempre ("todo jefe", 0,86-0,94). "Comentá ARMADO"
  → "Comenta armado" (0,92), y la tarjeta ARMADO entra a 46,11, con la palabra (armado empieza a 0,61 s de r6 = 46,13).
- La cama se agacha bajo la voz y se corta seca donde corresponde (4,66 s); los huecos sin voz quedan ≤ -31.

## Recortes propuestos (≈ 4,0 s → ~45,2 s, parte 2 + cierre ≈ 50 %)

Para no bajar del 50 %, al menos ~1,6 s tienen que salir de la parte 1 + cartel.

Parte 1 + cartel (≈ -1,55 s):
- P2 el pasillo 1,42 → 1,20 s (`T.p2b = T.p2 + 1.2`): -0,22
- P2b el camión 0,66 → 0,50 s: -0,16
- P3 `T.g1 = T.p3 + 0.2` (era +0,3): -0,10
- P4 `T.p4 = fin(g2) + 0.2` (era +0,32): -0,12
- h1 sin "Rubén," ("El arroz me lo quedo."; el celular ya dice SÚPER HÉCTOR) o atempo 1,18: -0,35 (de paso resuelve el
  punto 5 si se regenera)
- rótulo de los cruces 1,2 → 1,0 s (`T.p5 = T.rotCruce + 1.0`): -0,20
- rótulo de la plata 1,2 → 1,0 s (`P1 = T.rotPlata + 1.0`): -0,20
- cartel: `P2 = P1 + LEN.nar - 0.1 + 0.3` (era +0,5): -0,20

Parte 2 + cierre (≈ -2,4 s):
- Q5m → C: arrancar r6 sobre el panel (`T.r6 = T.q5m + 0.7`) y cortar a Rubén en "ARMADO"; el cierre queda en ~3,0 s: -0,7
- Q1 `T.scan1 = P2 + 0.45` (era +0,62): -0,17
- Q2 / Q2p / Q2t: `T.q2 = T.diez + 0.4`, Q2 0,85 → 0,6, Q2p 0,75 → 0,55, Q2t 0,75 → 0,55: -0,8
- Q4i el remito 0,88 → 0,60 s: -0,28
- h4 sin "Rubén," ("Llegó todo. ¿Me hacés descuento?") o atempo 1,18: -0,45

No tocar: las pausas antes de "Todo aceite.", "Cambiado. Pero todo.", "Con descuento." y "No."; subir la de "Todo arroz."
a ~0,55 (+0,13) por simetría con P3.
