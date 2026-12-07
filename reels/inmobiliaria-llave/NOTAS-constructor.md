# inmobiliaria-llave · notas del constructor (07-12)

Forma del proyecto: la de `reels/inmobiliaria-busqueda` (gen.mjs, prev.mjs, snap.sh, medir.py, medir-sfx.py, paso10.sh,
personajes.js, partes/*.sh). Todo sale de `node gen.mjs`. La escena 3D entera está en `assets/tres.js`: se armó una vez por
tramos (`partes/tmp/tr/*.js`: utilidades, oficina y furniture de busqueda; llaves, tablero, portal, hall, Carrasco,
utilería, pantallas, poses y renderAt nuevos) y desde ahí se edita DIRECTO (los tramos ya no sirven).

## Comandos (desde reels/inmobiliaria-llave)
```
TOMAS="a b c" bash partes/reintentar.sh   # tomas Gemini (partes/lineas.tsv)
bash partes/medir-tomas.sh <toma>         # recorta y mide "oyó:" (partes/rec/medidas.tsv)
bash partes/procesar.sh                   # assets/voice/ desde las tomas elegidas (+ d1c, r3c, narrador reusado)
python3 partes/env.py <wav> [a b]         # energía cada 20 ms (dónde cortar una toma sin pausa)
node gen.mjs                              # todo; SINAUDIO=1 no rehace la mezcla; MEDIR=1 stems; LIMPIO=1 / VER=portada
python3 medir.py ; python3 medir-sfx.py assets/audio/mezcla.wav assets/audio/stem-voz.wav
flock /tmp/hyperframes.lock node prev.mjs "t1,t2" renders/prev/x     # solo la capa 3D; "t|px,py,pz,mx,my,mz,fov;…" prueba cámaras
./snap.sh "t1,t2,…" nombre                # snapshots con la capa HTML (con el candado)
flock /tmp/hyperframes.lock npx --yes hyperframes@0.8.206 render --workers 2 -o renders/inmobiliaria-llave.mp4
bash paso10.sh                            # → renders/inmobiliaria-llave-final.mp4
```

## Voces (elegidas por STT y duración, NO escuchadas)
a1 01-ana-a · d1 02-diego-a (sin pausa interna) · r1 03-romina-a ×1,05 ("pe, ce": el STT oye "PS" en a y b, "bc" en c) ·
d2 04-diego-a + filtro de altavoz (STT "Isa") · r2 05-romina-b · a2 06-ana-c · **r3c = 17-romina-d "¿Y ellos?" (línea
propia desde la ronda 1; STT "ellos"; +3 dB para nivelarla con r4)** · d3 08-diego-a · r4 09-romina-b · d4 10-diego-a ·
ra 11-ramon-c (STT "para el 4 yo tengo copia") · **d1c = 18-diego-b "La tiene Romina." (línea propia desde la ronda 1; STT
"la tiene Romina", 1,06 s)** · r5 13-romina-a ×1,08 · d5 14-diego-b · d6 15-diego-a · s1 16-silvana-c ×1,1 · narrador
reusado de inmobiliaria-busqueda. Tonos de las dos líneas nuevas: partes/lineas-r1.tsv y partes/lineas-r1b.tsv.

## Duración: 46,07 s (después de la ronda 1)
Parte 1 0-20,51 · cartel 20,51-22,71 · parte 2 22,71-42,95 · cierre 42,95-46,07 (3,12 s; "Comentá" arranca 0,38 s antes en
J-cut sobre el monitor, el corte y la tarjeta caen en "LLAVES"). Parte 2 + cierre 23,36 s = 50,7 % (con el cartel 55,5 %).
Planos (s): P1 0 (cuadro 0 + push-in a Diego) · P2 2,82 (Carrasco) · P2i 3,76 (etiqueta "P. C.") · P2b 5,12 · P3 8,28
(10:40) · P4 10,30 (10:55: Diego sentado en el cantero; Romina llega corriendo) · P4r 12,47 (Romina de frente) · P4d 14,18
(la pausa y "La puerta.") · P4g 15,88 (los dos + el rótulo único arriba, 1,48 s) · P5 17,36 (desde la vereda: la hoja se
abre y sale Ramón) · P5b 18,71 (Ramón de frente) · P5c 19,71 (los dos se miran, baja el llavero) · cartel 20,51 · Q1i 22,71
(el iris abre sobre la agenda del celular) · Q1b 25,55 (vibra el celular de Romina, 0,8 s) · Q1bi 26,35 (el aviso, 1,8 s) ·
Q1be 28,15 (la etiqueta nueva) · Q1bf 29,92 ("Entero.") · Q2 31,03 (escanea y cuelga, 0,9 s) · Q2i 31,93 (la tablet, 1,8 s) ·
Q3 33,73 (el encuadre del cuadro 0) · Q3i 34,80 (inserto de la llave con la etiqueta, 0,9 s) · Q3b 35,70 (general: abren y
entran; Ramón saluda al fondo) · Q4 36,85 (por encima del hombro de Diego) · Q4d 38,57 · Q4i 40,65 (panel; completo desde
41,45: 1,5 s) · Z 42,95. Ningún plano de menos de 0,8 s (tres.js avisa "plano corto" por consola si aparece uno).

## Qué cambió respecto del plan
- "¡Llegué!" recortado (queda "¿Y ellos?", línea propia desde la ronda 1); sin el contraplano de Diego después de "¿Punta Carretas o Paso Carrasco?" (P3
  arranca con él bajando el celular). Q2 tiene solo la devolución (el retiro del sábado se sacó en la ronda 1).
- Diego en P4 está sentado en el borde del cantero de la izquierda del portal (en el escalón las piernas quedaban enterradas).
- En la parte 2 Romina lleva solo las dos llaves que sacó (PTC-07 y PCA-03, con QR): el panel dice "Afuera 2" y una es
  PCA-03 Paso Carrasco. El tablero tiene 25 ganchos con plaquita de código; PTC-07 en el gancho de arriba a la derecha.
- La PTC-07 suelta se dibuja ×2 (de dibujito) y el llavero de Romina ×1,7 (que se lea "demasiadas llaves").
- (ronda 1) P5/P5b/P5c: Diego y Romina no se mueven del cantero; Ramón sale al umbral.

## Mezcla (MEDIR=1 node gen.mjs; python3 medir.py; python3 medir-sfx.py assets/audio/mezcla.wav assets/audio/stem-voz.wav)
-14,0 LUFS, pico -5,8 dBFS. voz − resto mínimo +13,7 LU (ventanas pareadas). Sin voz: máximo -31,0 LUFS. Música:
pizzicato en la parte 1 (baja al 25 % en "La puerta." y corta seca en el stinger), pizzicato-lleno en la parte 2 (techo -40).
SFX solo de assets/sfx (+ bsb-pip de ferreteria-gremio): calle, pájaro, auto-pasa, llaves (Ramón con vel 0,8 y pasabajos),
puerta-abre, pasos, whooshes, pop, k-tick-1, click-soft, k-tono, ding, vibra, notification, k-metal-click, bsb-pip, cero,
elevador, stinger.

## Ronda 1 de revisión (director de arte + guion + sonido)
Control nuevo en tres.js: `controlCaras()` proyecta la cabeza de cada personaje visible y avisa (prev.mjs lo imprime en
"avisos") si una tarjeta o la punta de una cola la pisa; `hablar()` avisa si el globo no entra arriba de la cabeza. Barrido
cada 0,1 s de todo el reel: sin avisos (salvo 1-28 px del globo de Romina sobre la NUCA de Diego al entrar en Q4, corregido
corriéndolo 7 cm).
- Arte 1 (burbujas sobre la cara de Diego): P1/P3/Q3 con la cámara mirando más arriba (la gente más abajo), Diego 24 cm a
  la derecha, globos de Ana más chicos (84 y 74 px) y corridos a la izquierda, más aire sobre el jopo (AIRE.Diego).
- Arte 2 (llavero contra la cara de Diego): Romina lleva el llavero en la mano izquierda (la del lado de la cámara), delante
  del cuerpo; se para 1,15 m a la derecha de Diego. P4r es un plano nuevo de frente a ella (15 y 16: sin aros, la cola va a
  la boca).
- Arte 3, 9, 10, 17: P5 ya no es desde el hall. La hoja abre 83° hacia adentro y Ramón sale al umbral (nunca la cruza);
  Diego sigue sentado en el cantero y Romina al lado hasta el cartel (sin salto ni giro de 180°); P5c vuelve a los dos.
- Arte 4: un solo rótulo de tres líneas, arriba, 1,48 s.
- Arte 5-6-7: sin el retiro del sábado (Q2s, Q2si); Q1b 0,8 s, aviso a Romina 1,8 s (4 bloques grandes), tablet 1,8 s con
  "Reservada: Diego · sáb 10:00", panel completo 1,5 s. El plano corto de Diego mirando el celular (Q1) se sacó: el iris
  abre directo sobre la agenda (18 y 19); el aviso de la agenda llega hasta abajo (sin bloque gris).
- Arte 8: "Acá." → corte limpio al inserto de la llave con su etiqueta (Q3i, 0,9 s). Q3b arranca con Diego ya en la hoja.
- Arte 11: la campera cubre el hombro hasta el cuello (assets/personajes.js, perfil de la campera): sin astillas blancas.
- Arte 12-13: Q4 por encima del hombro de Diego (Romina de frente, llenan el cuadro); Q4d de frente a Diego, que ahora se
  para en (0,88, 1,2) para que el monitor de Romina no lo tape.
- Arte 14: C_P2f para "Entero.". Arte 20: textos de interfaz ≥ 36 px efectivos (ver dibujarPantD/R/MS).
- Guion: portada.png hecha (portada-src/fondo-limpio-0.05.png, VER=portada); sello "ALQUILADO ✓"; etiquetas kraft sin
  Malvín ni Pocitos ("Comercial", "Jacinto V.", "P. Batlle"; "Buceo" y "Prado" al lado de "P. C."); la fila CEN-11 es de
  Agustina; la tablet en Q4 dice "Martín y Ana · firman el lunes".
- Sonido: S1 r3c y S2 d1c como líneas propias; S3 la llave tintinea 0,42 s antes de "Acá." con techo -34; S4 puertas
  (Diego -34, Ramón -35); S5 réplicas entre personajes ≥ 0,15 s (a1→d1, d2→r2, r3c→d3, d3→r4, a1→d5, r4→d6).
- plan.md quedó como estaba (es el plan original: todavía nombra RESERVADO y el retiro del sábado).

