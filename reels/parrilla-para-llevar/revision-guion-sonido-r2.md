# parrilla-para-llevar · revisión de GUION Y DATOS + SONIDO Y RITMO · ronda 2 (revisor independiente)

Base: CLAUDE.md, plan.md, guion.txt, fuentes.md, descripcion.txt, portada.json/png, NOTAS-constructor.md (Ronda 1),
revision-guion-r1.md, revision-sonido-r1.md, gen.mjs, assets/tiempos3d.js, assets/tres.js, compositions/*.html,
assets/audio/mezcla.wav + stems (14:21) y renders/parrilla-para-llevar.mp4 (14:59, 46,00 s). No abrí Chrome ni toqué nada.

## Veredicto
**Queda un defecto MEDIO y el resto son bajos. No hay nada de gravedad alta.**
- **El chiste pega.** La cadena "¿A nombre de quién?" / "Martínez." / "¿También Martínez?" / "Preguntale el segundo
  apellido." / "Descolgalo." / tres manos / "Yo soy Pérez. Pero ya me da igual." / "Se lo llevó Pérez." se entiende sin
  sonido. En la parte 2 vuelve todo como callback: "¿Segundo apellido?", "¿La mía, mía?" y "Soy Martínez. ¿Y mi pedido?" →
  "Mirá el celular.". Un dueño de parrilla se lo manda a otro. Nadie queda humillado.
- **La lógica temporal cierra.** P1 12:30 (Ana pide "2 ASADO 1 CHORIZO" = $ 1.900) → P2 12:50 (descolgado, "ocupado"
  12:52…13:22) → P3 13:30 (40 min de fila = desde 12:50, y Raúl cuelga a las 13:30, cuando termina el descolgado) → Ana
  entra al instante. En la parte 2: Q1 12:15 (KDS con Jorge, Luis y Ana Martínez = "Tres Martínez") → Q2 11:40 (Pérez pide
  antes, por eso el KDS ya lo tenía) → Q3 12:30 (tira para las 12:45: Rosa 2 + Martín 2 = 4 asado) → Q4 13:00 (Pérez retira)
  → Q6 13:10 (Ana llama, retira 13:15) → Q5 16:00 (panel del día cerrado, "Llamadas 1" = la de Ana).
- **Las cuentas cierran:** 2×800+300 = 1.900 · 46×1.900 = 87.400 · 14×1.900 = 26.600.
- **El cierre está completo:** "Comentá LLEVAR" en la voz (el STT oye "comenta llevar y te mando cómo funciona para tu
  parrilla"; la tilde la confirmó r1 por el pitch), en la tarjeta s05 y en la primera línea de descripcion.txt, con la
  línea de videollamada.
- **Textos visibles:** tres.js, compositions y el cartel "Unos pedidos / online / más tarde…" sin faltas ni tildes de
  menos. No hay rayas largas, emojis, "bot" ni marcas.
- **La portada** ("¿Martínez?", "Domingo, 13:30.", PARRILLAS, Pérez con la bandeja MARTÍNEZ) es coherente con la escena.

### Ronda 1, punto por punto
**Guion r1**
- Resueltos: 1 (el panel se movió a 16:00, después de Q6), 2 (chip 12:50), 3 ("Sale justo para la hora de retiro"),
  4 (13:30), 5 (la portada), 7 (11:40), 9 (el "riiing" en las 5 llamadas, tres.js:1401-1448), 10 ("Listo ✓ · avisado"),
  11 (los rótulos de la plata a 52-76 px) y 12 (ahora son 15 min; ver el punto 5 de abajo).
- El 6 queda a medias: 46,00 s, con la solución + cierre en el 50,7 %.

**Sonido r1**
- 1: resuelto. Hay 0,64 s antes de "Mirá el celular.".
- 2: resuelto. El STT oye "nombre hora y pagado".
- 3: a medias (punto 1 de abajo).
- 4: el texto quedó resuelto. La pausa no (punto 2 de abajo).
- 5: resuelto. Antes de f13 hay 0,53 s y antes de p17, 0,50 s.
- 6: el tono ahora es real, pero suena un solo pitido (punto 3 de abajo).
- 7: resuelto (el hueco que queda es el punto 4 de abajo).
- 8 a 11, 13 y 14: resueltos.

### Mediciones (r2)
**Mezcla y MP4**
- mezcla.wav: -14,1 LUFS, true peak -2,5 dBTP, pico de muestra -3,4 dBFS, LRA 4,6.
- Audio del MP4: -14,1 LUFS, TP -2,3, pico de muestra -2,4 dBFS. No hay clipping.

**Voz contra el resto** (medir.py, ventanas pareadas de 0,5 s)
- Mínimo +19,9 LU. Con el criterio duro (los máximos del tramo), +17,4 LU.
- En el remate "Se lo llevó Pérez." la voz queda a más de 30 LU del resto (la cama, en -40).

**Tramos sin voz** (medir-sfx sobre el MP4)
- El máximo es -31,1: no hay ningún efecto por encima de -31.
- Los huecos ahora están en -31/-34. El único que queda bajo es el de 20,0 s (-36,2).

**Pausas medidas en stem-voz** (silencedetect, -45 dB)

| antes de | pausa |
|---|---|
| "Preguntale…" | 0,40 s |
| "Yo soy Pérez…" | 0,57 s |
| "Se lo llevó Pérez." | 0,91 s |
| "Nombre, hora…" | 0,53 s |
| "¿La mía, mía?" | 0,50 s |
| "Mirá el celular." | 0,64 s |

**Cierre**
- El plano C dura 3,45 s (42,55 a 46,00) y la tarjeta, 2,76 s.

**STT** (tiempos.mjs, con 0,6 s de silencio adelante, sobre las voces finales)
- Se oyen bien: f13 "nombre hora y pagado" · r04 "preguntale el segundo apellido" · p07 · a08a · a08b "soy Martínez y mi
  pedido" · narrador "unos pedidos online más tarde" · p15 · p17 "la mía mía" · r05 "descolgalo" · f06 · f16 "Carlos Pérez
  la 1" · r19 · r20 · f11 · r12 · r14 "00:45 4 de asado" · f03 · f01b.
- r09 falla: "se lo llevó **Pelé**" (punto 1).

**Créditos**
- bsb-ocupado (#1610), bsb-ring (#0375) y los Kenney (k-*, puerta-abre) están en fuentes.md, con autor, sitio y CC0.
- key-press ya no se usa (`tecla` está definida pero no se llama). Los toques van con click-soft.

## Defectos

1. **MEDIA · 17,79-19,07 s · assets/voice/r09.wav (toma c) · el "Pérez" del remate de la parte 1 sale como "Pelé".**
   - **Qué pasa:** el STT oye "se lo llevó Pelé" en dos corridas seguidas. En el espectro, la "z/s" final (1,04-1,20 s
     del archivo) queda ~15 dB debajo de las vocales y la "r" suena a "l".
   - **Las otras tomas:** de las 10 de Raúl (a, b, d-k), ninguna da la frase entera. Las a, f e i dan "Pérez" bien pero
     "sí lo llevo"; la c da "se lo llevó" bien pero "Pelé".
   - **Por qué importa:** es EL remate de la parte 1. El globo lo salva sin sonido, pero con sonido se puede escuchar
     "Pelé".
   - **Corrección:** escucharlo con auriculares. Si se oye "Pelé", hay dos caminos:
     - (a) empalmar "Se lo llevó" de la toma c con "Pérez" de la toma f o i (corte en el silencio antes de "Pé", crossfade
       de 10-15 ms) y verificar con el STT;
     - (b) regenerar solo r09 pidiendo en el tono "Pé-rez" con la z final marcada, y elegir la toma por STT.
   - Si (a) no suena natural, como mínimo subir 2-3 dB el tramo 1,00-1,22 s (la sílaba "-rez").

2. **MEDIA-BAJA · 3,99-4,39 s · gen.mjs:43 · la pausa antes de "Preguntale el segundo apellido." es de 0,40 s, no de 0,58.**
   - **Qué pasa:** NOTAS dice "pausa 0,36 → 0,58 s" y el comentario de gen.mjs, "pausa ≥ 0,5 s". Pero `T.r04 = T.p1b + 0.3`
     cuenta desde el corte, no desde el final de "¿También Martínez?" (que termina en 4,02; en el stem de voz, el silencio
     medido va de 3,99 a 4,39).
   - **Por qué importa:** es el primer remate y la regla pide ≥ 0,5 s. Era el punto 5 de sonido r1 y no quedó resuelto.
   - **Corrección:** `T.r04 = r2(fin("f03") + 0.5)`, o `T.p1b + 0.42`. Suma ~0,12 s.

3. **BAJA · 8,47-9,37 s · gen.mjs:338 · el tono de ocupado es UN solo pitido.**
   - **Qué pasa:** bsb-ocupado va de a medio segundo cada segundo, y con `dur: 0.9` queda un pitido de 0,5 s y 0,4 s de
     silencio. Un pitido solo no es la cadencia "tu… tu… tu" que se reconoce como ocupado.
   - **Corrección:** si P2i se estira 0,3-0,5 s, usar 1,4 s (dos pitidos). Si no, recortar el archivo a pitidos de 0,25 s
     con 0,2 s de silencio entre ellos (editando el archivo real, no sintetizando): entran dos o tres en 0,9 s.

4. **BAJA · 19,75-20,40 s · hueco casi mudo** (-36,2 LUFS en el MP4) justo antes del stinger, con el rótulo
   "40 min descolgado: ¿cuántos no pudieron pedir?" en pantalla.
   - **Corrección:** que la cama de los rótulos (gen.mjs:319, techo -38) llegue hasta `P1 - 0.05` sin bajar antes de
     tiempo, o un pop/tic con la segunda línea roja del rótulo (`rotPlata2`).

5. **BAJA · guion · tiempos de cocina y orden en Q3** (29,9-32,2 s, chip "Domingo, 12:30.").
   - Tirar asado a las 12:30 para las 12:45 (15 min) sigue siendo justo para una tira. Un parrillero lo puede notar, pero
     no rompe nada.
   - Dentro del mismo plano con chip "12:30", la pantalla marca "12:45 · Jorge Martínez · Listo ✓ · avisado" (32,03 s):
     es un evento de las 12:45 con el reloj en 12:30.
   - **Corrección opcional:** dejar el chip de Q3 en "Domingo, 12:20." (o la tira para "la una menos cuarto" pedida a las
     12:15) y aceptar el salto al "Listo ✓" como elipsis. También se puede dejar así.

6. **BAJA · duración y peso de la solución.**
   - **Qué pasa:** 46,00 s pasa el "~45 s" de los reels con diálogo. Parte 2 + cierre = 23,33 s (50,7 %), pero la solución
     sin el cierre son 19,9 s (43 %).
   - **Por qué es baja:** cumple "la mitad o más" contando el cierre, que muestra la pantalla de pedidos atrás.
   - **Corrección (si se toca la parte 1 por el punto 2):** compensar sacando ~0,2-0,4 s de aire en P4 (entre "entrega" y
     p4) o de los rótulos de la plata, para no pasar de 46 s.

7. **BAJA · portada.json · `grande` "¿Martínez?" es una palabra** (CLAUDE.md pide 2-3).
   - Funciona: es la frase que se escucha y está entre signos. La alternativa "¿También Martínez?" (2 palabras) es más
     larga. Dejarla así es aceptable; solo se anota.

8. **BAJA · comentarios desactualizados** (no se ven en el video).
   - tres.js:7-9, 433 y 1347 y plan.md siguen diciendo "13:20" y "la pantalla cuelga delante del mostrador".
   - **Corrección:** actualizar a 13:30 / en la pared, para la próxima corrida.

**Defectos de gravedad alta: ninguno.** El único medio es el 1 ("Pérez" → "Pelé" en r09). El 2 es medio-bajo y se
corrige con una línea. Si se escucha r09 y "Pérez" se entiende bien, el reel queda sin defectos medios de guion ni de
sonido, salvo esa pausa de 0,40 s.
