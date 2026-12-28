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

> **Mandan los tiempos y decisiones de "Corrección r1" (al final).**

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

# Corrección r1 (las tres revisiones + decisiones del coordinador). Mandan estos tiempos
**51,2 s** · parte 1 0-23,25 · cartel 23,25-25,55 · parte 2 25,55-48,34 · cierre 2,86 · **parte 2 + cierre 25,65 s = 50,1 %**. STT total: 103 s (3 tomas nuevas, una vez cada una).
P2 5,72 / 6,56 / 7,08 · P3 7,62 · P3m 9,40 · P3l 11,10 · P3d 12,36 · P3e 13,93 · P4 15,43 · P4i 17,29 (plata 17,77) · P4m 19,43 (voz 20,20) · P4g 22,13 (el 1, 22,55) · Q1 25,55 · Q1i 26,35 (pagada 27,95) · Q2i 29,14 · Q2g 31,38 (pagada 32,83) ·
Q3 33,39 (filas 34,14 y 34,64) · Q4 35,77 (✓ 39,34) · Q5 40,66 · Q5m 42,54 · Q5g 45,43 (deja 47,84) · C 48,34.
- **Voz:** m17 = 18-c, frase corta, el crudo termina en silencio ("para tu gimnasio", en la tarjeta) · m12 = 12-a (la b venía cortada) · fundido de salida de 35 ms en todas.
- **Fondo:** sin socios en todo el reel (`poseSocio` los manda afuera); en Q1 Mauro queda solo, de 3/4. El rack de pie salió de la zona del banco: la barra está en el piso.
- **"la cuota" en rojo apagado** también en P3m (`{…}` en los globos = rojo); "no." de Q5m, en rojo.
- **Números** enteros por encima de las cabezas (cámara A y C más abiertas, `NPX` más arriba); burbujas y chips suben.
- **P3e:** corte seco a Mauro en "Entre": nadie queda cortado. · **Graciela** entera, con la mancuerna por afuera de la rodilla. · "Pagada" con aire.
- **Pausas:** 0,25 más antes de "Por las dudas," y 0,26 más de "1"; salen del montaje, del cuaderno (2,14 s) y de la voz de P3.
- **Sonido:** ✓ y ding entre "Diez." y "Descansá."; cartel con los tiempos del espectro (AUT, MAS); música cortada también en la pausa de "¿Diez qué?"; aviso de Graciela, gota y vibración adelantados; "Pagada ✓" de Graciela después de "debo"; mancuerna después de "Listo."; cola 0,3 s.
- **Bajas:** celular de Graciela en verde al pagar, etiqueta y canto del cuaderno, borde del pelo de Mauro, tablet fuera de las cabezas, pesa en el piso, filas del panel de a una, 171 fijo, "Vencen esta semana / aviso automático", "¿Pagaron? Ni idea", descripción "por el link".
- **Portada:** "Nueve, la cuota… / ¿Diez qué?", pared navy (sin degradé sucio) y el 10 verde libre entre los dos.
- **No hecho:** duración ~45 s (tope acordado, 51,5) · "¿Diez qué?" de la parte 2 queda como eco.
- **Render final (30 fps):** 5 min, 1536 cuadros, 51,2 s, -14,0 LUFS, pico -3,0 dBTP, lineal; voz-resto mínimo 6,3 LU; sin voz, máximo -31,0. check: 0 errores. Posterior al último cambio. Mirado con `python3 cortes-mp4.py` (8 cuadros seguidos en cada corte y cambio): sin destellos, texto fantasma ni cuadros vacíos.

# Retoque r2 (mismas voces, textos, tiempos y planos)
- **Portada:** el 10 más arriba y ~12 % más chico, con pared a la vista de los dos lados.
- **Cierre:** cámara ~9 % más lejos: entran los tres enteros.
- **P3e y Q1:** encuadre corrido y más abierto (nada en los bordes) · **cuaderno:** lomo a la izquierda de la tapa · **"¿Diez qué?" y "Listo.":** la cola sigue a la cabeza · **tilde** del panel con aire · **Q2g** sin el cajón ·
  **Graciela (Q5g)** no inclina la cabeza: "Al día" queda a la vista · **mancuerna:** la apoya en 4 cuadros · **stinger** -0,3 dB.
- **Render final (30 fps):** 1536 cuadros, 51,2 s, -14,0 LUFS, pico -3,1 dBTP, lineal; voz-resto mínimo 6,3 LU; sin voz, máximo -31,1. check: 0 errores. Posterior al último cambio; planos tocados y cortes mirados en el mp4 (`cortes-mp4.py`).
