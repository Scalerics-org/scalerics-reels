# taller-quien-te-hizo-esto · notas del constructor (30-12) · wip en reel/taller-quien-te-hizo-esto

Todo sale de `node gen.mjs` (assets/tiempos3d.js, compositions/, index.html, assets/audio/mezcla.wav). La escena 3D se edita en `partes/src/0*.js` y se arma con `./mk.sh` (nunca tocar assets/tres.js):
01 utilidades y luces · 02 auto y manos · 03 tarjetas · 04 taller (set propio), escape (`ponerEscape("uno" | "dos" | "verde", balanceo)`), `crearMonito`, `crearAtadura`, soporte, paragolpes suelto, alicate, llavero, cocina (x = 60) · 05 tablet y celular · 06 poses (`madre()` = el encuadre del cuadro 0) · 07 burbujas, cámaras y PLANOS · 08 render, `globos()` y las dos fotos (se sacan de la misma escena).
Base: taller-el-ruido + personajes.js de taller-el-del-fondo + scripts y cola de las burbujas de parrilla-a-punto.

## Comandos (desde reels/taller-quien-te-hizo-esto)
```
bash partes/reintentar.sh ; bash partes/medir-tomas.sh   # ya hechos, NO repetir (partes/rec/medidas.tsv)
bash partes/procesar.sh                                  # assets/voice/ desde las tomas elegidas (sin STT)
./mk.sh ; node gen.mjs        # SINAUDIO=1 sin mezcla · MEDIR=1 stems (después: medir.py, lineas.py, medir-sfx.py assets/audio/mezcla.wav assets/audio/stem-voz.wav)
./pk.sh nombre p1+0.4 q3+1    # solo 3D (sin el gris de P2, que es un filtro CSS) · ./snap.sh "$(python3 cortes.py)" cortes ; ./pasada-snap.sh p1 0.5 0
bash partes/portada.sh        # fondo limpio + portada. NO durante un render: cambia assets/tiempos3d.js
FPS=15 bash paso10.sh ; FPS=15 python3 cortes-mp4.py     # entrega: bash paso10.sh ; python3 cortes-mp4.py
bash wip.sh "<paso>"
```

## Voces (32 tomas, cada una medida una vez, 71 s de STT; elegidas por STT, tono y onda; nadie las escuchó)
Toma y tempo en `partes/procesar.sh`. w2, o5, w6, m7 y o8 son el mismo archivo cuando vuelven; o5c = "El lunes venís y lo hacemos bien." (o5 desde el silencio).
- **Dudosas:** "moñito" (g9, w11, w15: el STT escribe "monito" en las seis tomas; puede ser el STT, conviene oírlo) · o3 (oye "aguantó e") · o5 y o13 (no escribe "Es" ni "Qué"; en la onda están) · m7 ("notado") · o16 "Comentá" (oye "Comenta", como siempre; el tono sube en "-tá").

## Duración: 51,97 s · parte 2 + cierre 27,6 s = 53 %
| beat | s | | beat | s |
|---|---|---|---|---|
| P1 (o1 0,05 · w2 2,43) | 0 | | Q1o (frente 28,8-29,0 · toc 29,33) / Q1t | 28,55 / 29,76 |
| P1b (pausa 0,9 · o3 3,89) | 3,01 | | Q2 celular / Q2w / Q2r (toque 35,40) | 31,56 / 33,76 / 35,24 |
| P2 inserto / P2o madre | 5,12 / 6,42 | | Q3 (corta 36,53) / Q3s | 36,19 / 36,79 |
| P3 Maxi / P3o "Acá." | 9,15 / 10,63 | | Q4 Graciela / Q4t panel (0 a los 41,0) | 37,74 / 40,16 |
| P4 / P4b (plata 14,84-16,89) | 11,66 / 14,06 | | Q5 madre (w2 44,83) | 42,26 |
| P5 madre / P5m dos moñitos (0,75) | 16,89 / 20,98 | | Q5o (pausa 0,7 · o14 46,09) / Q5w | 45,41 / 47,02 |
| cartel | 21,73 | | Q5l llavero (0,98) | 48,10 |
| Q1 madre / Q1m Maxi | 24,33 / 27,10 | | C (línea final 1,85) | 49,08 |

## Qué cambió del plan
- **Recortes previstos:** salió "Desde marzo."; Q1 entra en "El lunes venís…"; Q3 dura 1,55.
- **Burbujas del encuadre madre, abajo de las caras** (arriba taparían el moñito); Óscar y Walter están 20-25 cm más altos (los pies no se ven).
- **Brazos del elevador en azul, no en verde:** el verde del escape queda solo para el soporte nuevo. **Soporte** de goma trapezoidal con dos bulones: en forma de ocho se leía como un número 8.
- **P5:** el rollito va en la mano de adentro, entre las dos caras. No está Maxi a cámara: el inserto y el cartel pegan solos.
- **Q1m / Q1o:** la tablet está en el atril del carrito, no en la mano de Maxi. · Óscar con la camisa azul más clara (contra la pared navy se perdía).
- Portada: `foco` y cámara propias; mismo texto del guionista.

## Pasadas propias
- Prueba del cuadro 0: el moñito se lee a 270 px desde el primer render; hubo que subir los cuerpos y sacar las burbujas de arriba de las caras.
- Armado: Graciela y el paragolpes cortados, tablet tapando la boca de Maxi, celulares invisibles, precio pisado por la fecha, "Sin fecha:" pisando el 0, rollito fuera de cuadro.
- Pasada 1 (cada 0,5 s desde 0): chip sobre la patente, Óscar de perfil con un solo ojo, punta del alambre sobre el ojo de Walter, aro del toque tapando "Guardado", panel vacío medio segundo, escape como sombrero en el cierre, llave cortada.
- Pasada 2 (cada 0,5 s desde 0,25 y un cuadro a cada lado de cada corte): "Es provisorio." asomaba un cuadro en P2o y durante la apertura del cartel, PENDIENTES más ancho que su tarjeta.
- Sobre el primer mp4 (4 u 8 cuadros por corte): el moñito cortado atravesaba el silenciador (ahora cae por delante), el índice pasaba por la boca y se quedaba muy poco en la frente, viñeta del recuerdo muy oscura.

## Mezcla
Voz-resto mínimo 12,2 LU (9,1 con máximos del tramo; mediana 26,2); sin voz, máximo -31,1; voces entre -11,1 y -13,1 LUFS momentáneos. check: 0 errores.
Render de revisión (15 fps): 780 cuadros, 52,0 s, -14,00 LUFS, pico -3,1 dBTP, lineal; posterior al último cambio y mirado a 2 cuadros por segundo y cuadro por cuadro en lo corregido (Q1o, Q3, P2o). Falta el de 30 fps: `bash paso10.sh`.

## Dudoso
- Nadie escuchó las voces (arriba): "moñito" es la palabra del reel.
- En Q2w el celular de Walter se ve de atrás (pantalla hacia él).
- En P5 el rollito roza las dos caras. · En P4 el beige entra chico y con mucho piso el primer medio segundo.
- La foto en el celular de Graciela mide unos 200 px y el texto de su pantalla no se lee: lo cuenta la burbuja.
- El recuerdo gris apaga también el verde de sus burbujas.

# Corrección r1 (30-12; las tres revisiones + decisiones del coordinador). Manda sobre lo de arriba
**52,5 s** · parte 1 0-21,73 · cartel 21,73-24,33 · parte 2 24,33-49,64 · cierre 2,86 · **parte 2 + cierre 28,2 s = 54 %**. Todos los beats, en `T` (assets/tiempos3d.js).
P4b 14,31 (era 14,06) · Q2 31,56 · Q2w 33,96 · Q3 36,39 (corta 36,83) · Q3s 37,35 · Q4 38,30 · Q5 42,82 · C 49,64.
- **Alambre:** más fino, gris acero con brillo, dobleces marcados, dos hebras retorcidas (`trenza`), nudo de cuatro vueltas y puntas cortadas. Etiquetas "Escape" (0,22) y "Alambre" (0,62) con guía hasta 3,0 s.
- **Graciela:** torso entero saliendo por la ventanilla, sin recorte; antebrazo y mano en el borde; cámara más cerca. La burbuja sigue sobre el primer plano hasta la plata.
- **Rollito:** entre el índice y el pulgar, por delante; sube desde abajo. **Llave:** la argollita y el gancho del moñito pasan por la argolla, pellizcada entre los dedos.
- **Colas:** `ponerGlobo` de parrilla-a-punto; la punta va al cachete de afuera, nunca a la boca.
- **Ojos de Walter:** eran las ojeras rosadas y el rubor alto (no los párpados): sin ojeras, rubor bajo.
- **Alicate:** bocas en cuña con filo, mangos rojos y la mano que lo aprieta; abre, cierra y se va. El alambre se corta en la trenza, cae en partes, y el silenciador baja un poco. Q3 dura 0,36 s más.
- **Dedo en la tablet:** apoyado sobre el vidrio, en "Guardar". Tablet sobre la mesa. · **Chips:** diciembre en P3, P5 y Q4; "Lunes, 9:30." al cobrar; ninguno pisa la matrícula. · Soportes en plural (también en fuentes.md).
- **Portada:** "¿Quién hizo esto?", moño entero debajo de y 285.
- **Sonido:** w11 con fundido de 0,1 s; la calle se corta en la pausa de Q5; ticks más bajos y sin agudos; tic en la frente de Q1o. Descripción: las tres frases.
- Bajas hechas: faro redondo, ojal del alambre del paragolpes, caño que llega a la panza, dorso y puño del celular de Walter, celular de Graciela más grande, ojos de Óscar en Q5o, ruedo de Walter, tarjeta final separada.
- **No hecho:** la franja azul sobre el celular a pantalla llena (es el fondo donde va el chip). · En 11,7 el auto entra chico. · En el cuadro del corte el moñito pasa de atrás a adelante del alicate.
- **Medidas:** voz-resto mínimo 11,7 LU (8,2 con máximos del tramo; mediana 26,4); sin voz, máximo -31,1. check: 0 errores. STT: nada nuevo (71 s).
- **Pasadas:** snapshots cada 0,5 s y a cada lado de cada corte (salió el rollito suelto sobre la manga y la punta oscura junto a la tablet); después, sobre el mp4, cada 0,5 s desde 0,25 y a cada lado de cada corte, sin nada nuevo.
- **Render de revisión (15 fps):** 788 cuadros, 52,53 s, -14,00 LUFS, pico -3,05 dBTP, posterior al último cambio. Falta el de 30 fps: `bash paso10.sh`.

# Retoque r2 (30-12; mismos tiempos y voces, 52,5 s)
- **P4:** la puerta del beige tiene panel de borde recto y tapa el torso de Graciela (recorte a la altura del borde), mano apoyada en el borde, sin espejo de ese lado. · **Q3:** el alicate se retira antes de que el moñito pase adelante. · **Q5l:** cámara corrida, sin la tira gris; sonrisa sin huecos.
- Colas cortas sin sombra doble · puño de la campera de Walter sobre la muñeca · Graciela sin patillas sueltas · brida donde el caño entra a la panza · "Cobrado ✓" en `T.q3s + 0.05` (se ve 0,9 s).
- **Clic del alicate:** `k-metal-click.wav` tiene el golpe a 0,095 s de su inicio y sonaba tres cuadros tarde: ahora cae con el cierre.
- **Render final (30 fps):** 9 min, 1575 cuadros, 52,5 s, -14,00 LUFS, pico -3,1 dBTP, lineal. check: 0 errores. Después del render cambió solo la pista (ese clic), pegada con `SINRENDER=1 bash paso10.sh`. Mirado: cada 0,5 s, tres cuadros en cada corte, 11,6-14,37 y 36,6-37,57 cuadro por cuadro.
- **Queda:** en 11,7 el auto entra chico · nadie escuchó las voces ("moñito", "Aguantó, ¿eh?", "Comentá").
