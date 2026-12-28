# gym-la-cuota · notas del constructor (28-12) · wip en reel/gym-la-cuota

Todo sale de `node gen.mjs` (assets/tiempos3d.js, compositions/, index.html, assets/audio/mezcla.wav). La escena 3D se edita en `partes/src/0*.js` y se arma con `./mk.sh` (nunca tocar assets/tres.js):
01 utilidades · 02 la sala clara (tres zonas: A la sentadilla x = 0 · B el banco x = -3 · C el mostrador x = 3,2) · 03 tarjetas (cola larga) · 04 EL NÚMERO (`NUM`, `ponerNumero`: se ubica por píxel, `NPX`), cuaderno, tablet, celulares, personajes ·
05 pantallas y cuaderno abierto · 06 poses (`sentadilla`, `bajada`, `REPS_*`: abajo de todo EN el tiempo de la palabra) · 07 burbujas, cámaras (CAM_A = P1, P2 y Q4 · CAM_C = P4 y Q5), luces, objetos · 08 render.
Base: scripts y gen.mjs de dist-quien-firmo; estructura y Leandro de gym-el-lunes-arranco; sentadilla y pesas de gym-que-me-toca.

## Comandos (desde reels/gym-la-cuota)
```
bash partes/reintentar.sh ; bash partes/medir-tomas.sh   # ya hechos, NO repetir (partes/rec/medidas.tsv)
bash partes/procesar.sh                                  # assets/voice/ desde las tomas elegidas (sin STT)
./mk.sh ; node gen.mjs        # SINAUDIO=1 sin mezcla · MEDIR=1 stems · LIMPIO=1 portada
python3 medir.py ; python3 medir-sfx.py assets/audio/mezcla.wav assets/audio/stem-voz.wav ; python3 lineas.py
./pk.sh nombre p1+0.4 q3+1    # solo 3D · ./snap.sh "$(python3 cortes.py)" cortes ; ./pasada-snap.sh p1 0.5 0
bash partes/portada.sh        # pide el mp4 final
FPS=15 bash paso10.sh ; bash wip.sh "<paso>"
```

## Voces (elegidas por STT, duración y espectro; nadie las escuchó). STT: 94 s, 38 tomas, una vez cada una
Toma, tempo y recortes en `partes/procesar.sh` (tempos 1,0-1,14). m1c (Q4) es m1 sin "la cuota": el corte cae en silencio. l2 y g8 vuelven, el mismo audio.
- **A oír:** l2 "¿Diez qué?" (02-a; el STT oye "10 kg": se eligió por la entonación de pregunta) · m12 "Descansá" (oye "descansar"; el tono sube en la última sílaba) · m17 (oye "Comenta", como siempre).
- 01-a: "la cuota" no salió más bajita que los números; la vergüenza la llevan la cara y la imagen.

## Duración: 51,47 s
Parte 1 0-23,25 · cartel 23,25-25,55 · parte 2 25,55-48,09 · cierre 3,38. **Parte 2 + cierre 25,9 s = 50,4 %.**
P1 0 (8 0,22 · 9 1,04 · la cuota 1,82 · 10 2,91 · "¿Diez qué?" 3,36 · pausa 0,52 · 11 4,58 · 12 5,22) · P2 5,72 (15) / 6,56 (19) / 7,12 (24) · P3 7,70 · P3m 9,54 · P3l 11,24 · P3d 12,50 (pausa 0,72, "Te dije." 13,14) · P4 15,72 · P4i 17,64 (plata 18,24, 1,7 s) ·
P4m 19,94 · P4g 22,39 (el 1, 22,81) · Q1 25,55 · Q1i 26,35 (toca 27,79 · pagada 28,09) · Q2i 29,24 · Q2g 31,48 · Q3 33,33 (2,36 s) · Q4 35,69 (✓ 38,98) · Q5 40,51 · Q5m 42,39 · Q5g 45,28 · C 48,09.

## Qué cambió del plan
- **Salieron "¿Nada más?" / "Nada más."** (primer recorte del plan) y la vuelta corta de Q1. P2: cortes de 0,84 / 0,56 / 0,58; "¡La espalda!" solo en el primero.
- **"la cuota" ocupa el lugar del número** (8, 9, la cuota, 10), no al costado: al lado tapaba el 9 y el chip.
- En el cuadro 0 el 8 ya está y Leandro ya está abajo.
- El 10 verde de Q4 se corre a la izquierda para dejar lugar al tilde y a la burbuja. El 10 de Q5 queda navy: es el que Graciela se regaló.
- Graciela paga fuera del inserto: el mensaje se lee entero 2,2 s y "Pagada ✓" sale en su plano. Chip "Día 13, 10:00." sobre el inserto.
- Leandro con la remera crema de siempre; la banda de la pared es un azul medio para que se recorten él y Mauro. Un socio de costado hace curl atrás: ninguno hace sentadillas.
- Mauro tiene el cuaderno en la mano desde que Graciela pregunta; en la parte 2 está debajo de la tablet.

## Mezcla
-14,0 LUFS; voz-resto mínimo 13,3 LU (mediana 21); sin voz, máximo -31,1. Música cortada antes de "Te dije.", de "Por las dudas," y de "Con las sentadillas, no.". Aire continuo a -57.

## Pasadas propias
- Armado: burbujas sobre el número y sobre caras, Leandro cortado en el push-in, textos fuera de su caja, tablet cortada, mancuerna oscura ilegible y flotando al lado del cajón, estante detrás del número (sacado).
- Pasada 1 (cada 0,5 s desde 0 + un cuadro antes y después de cada corte): cuadro 0 sin número, chip sobre "la cuota", Mauro asomando en el plano de Leandro, tilde tapado por la cola, codos de Mauro sobre la tablet, cejas de Graciela que parecían enojo.
- Pasada 2 (cada 0,5 s desde 0,25): cola de "la cuota" acostada sobre el pelo, "La…" tocando el 24, "Un recordatorio" lento.
- Sobre el primer mp4 (8 cuadros en cada corte): cuello de Leandro que se estiraba con la respiración, burbujas sobre su vincha, borde cortado en el push-in, iris sobre el texto del cartel. Se volvió a renderizar.
- check: 0 errores.

## Render r1 (15 fps)
772 cuadros, 51,47 s, -14,0 LUFS, pico -3,1 dBTP, lineal. `FPS=15 python3 cortes-mp4.py` arma las hojas de los cortes.

## Dudoso
- Q3 es quieto ~1,9 s después del acercamiento. · Las voces, sin oído humano.
- En "Te dije…" Leandro sale cortado de cuadro mientras la cámara va a Mauro.
