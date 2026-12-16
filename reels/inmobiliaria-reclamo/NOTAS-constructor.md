# inmobiliaria-reclamo · notas del constructor (16-12)

Forma del proyecto: la de `reels/inmobiliaria-llave` (gen.mjs, prev.mjs, snap.sh, medir.py, medir-sfx.py, paso10.sh,
personajes.js, partes/*.sh). Todo sale de `node gen.mjs`. La escena 3D entera está en `assets/tres.js`, armada una vez por
tramos (`partes/tmp/tr/*.js`: utilidades, oficina, avatares, tarjetas, cámara y poses de llave; el edificio en corte, el
living, las pantallas, los globos, los planos, las poses y renderAt nuevos). Desde ahí se edita DIRECTO tres.js.

## Comandos (desde reels/inmobiliaria-reclamo)
```
TOMAS="a b c" LINEAS=partes/lineas-gen.tsv bash partes/reintentar.sh   # tomas Gemini (sin el 09: el cartel es reusado)
bash partes/medir-tomas.sh <toma>        # recorta y mide UNA vez (partes/rec/medidas.tsv); no volver a medir lo medido
bash partes/procesar.sh                  # assets/voice/ desde las tomas elegidas (+ s4t con filtro de celular, narrador reusado)
node gen.mjs                             # todo; SINAUDIO=1 no rehace la mezcla; MEDIR=1 stems; LIMPIO=1 / VER=portada
python3 medir.py ; python3 medir-sfx.py assets/audio/mezcla.wav assets/audio/stem-voz.wav
flock /tmp/hyperframes.lock node prev.mjs "t1;t2|px,py,pz,mx,my,mz,fov" renders/prev/x   # solo la capa 3D (prueba cámaras)
./snap.sh "t1,t2,…" nombre               # snapshots con la capa HTML (con el candado)
flock /tmp/hyperframes.lock npx --yes hyperframes@0.8.206 render --workers 2 -o renders/inmobiliaria-reclamo.mp4
bash paso10.sh                           # → renders/inmobiliaria-reclamo-final.mp4
```

## Voces (3 tomas por línea, 36 medidas una sola vez; elegidas por STT y duración, NO escuchadas)
Ver `partes/voces.md`. a1 01-c ×1,06 · s2 02-c ×1,08 · d3 03-b · s4 04-c ×1,06 (s4t = la misma con filtro de celular, Q5) ·
a5 05-b (la pausita "No." / "Ahora llueve." es de la toma: 0,38 s) · al6 06-b con filtro de altavoz (pausas 0,3 y 0,5 s) ·
a7 07-c · d8 08-a · al10 10-c · a11 11-c · a12 12-b · s13 13-a ×1,07 (ronda 3: antes ×1,08 y ×1,14 en la ronda 2) · narrador reusado de inmobiliaria-busqueda.

## Duración: 48,07 s
Parte 1 0-21,54 · cartel 21,54-23,74 · parte 2 23,74-44,5 · cierre 44,5-48,07 (3,57 s; "Comentá" entra en J-cut sobre el
monitor 0,3 s antes del corte). Parte 2 + cierre 24,33 s = 51 % (con el cartel 55 %). Más largo que los ~43 s del plan: las
tomas salieron más largas que la estimación (a1 1,86, s2 1,90, s4 1,90, al6 3,30 s con su aire).
Planos (s): P1 0 (la cocina del 3B, cuadro 0) · P2i 2,14 (el celular de Silvana: los chats hunden el de Agustina; "Diego,
¿vino…?" en J-cut) · P2s 2,99 (Silvana y Diego) · P2d 4,66 (Diego: "Mandó presupuesto. Lo tengo acá.") · P2di 6,61 (el PDF +
rótulo) · P3 7,71 (sábado: la olla; el MISMO audio) · lunes 9,74 (corte de chip en el plano: la palangana + el chat con la
misma foto tres veces) · P4 10,54 (la oficina de noche: "Agustina, ¿sigue goteando?" + rótulo "Reclamos del 3B: 5 en 9 días")
· P4n 13,04 (la pausa y "No." sobre Silvana) · P4b 13,96 (corte en "Ahora": el paraguas) · P5 15,34 (la grúa baja por la losa
cortada al 2B: el vecino con otro balde, rótulo "2B · también de don Alberto") · P5b 16,54 (el celular en el soporte, altavoz)
· P5c 19,28 ("¿Qué gotera?": cierra los ojos; rótulo $ 7.200) · cartel 21,54 · Q1i 23,74 (el link de reclamos → N.º 128) ·
Q1b 25,71 (Agustina: "Listo. N.º 128.") · Q2 27,11 (el MISMO "Diego, ¿vino…?") · Q2d 29,15 · Q2i 30,36 (el monitor: Julio jue
10:00 ✓ avisado) · Q3 31,81 (el celular de don Alberto: Aprobar → Aprobado; rótulo arriba al final) · Q4i 35,61 (el
seguimiento: En camino; timbre) · Q4b 36,56 (la puerta: Julio, "¡Vino el sanitario!") · Q5 38,59 (la cocina seca de día, el
paraguas colgado; el MISMO audio de Silvana por el celular) · Q5a 40,76 ("No. Guardé el paraguas.") · Q5c 42,75 (el monitor:
Reclamos abiertos 0, rótulos verdes) · Z 44,5.

## Qué cambió respecto del plan
- P3 en un solo plano con corte de chip (sábado → lunes) y el chat de las tres fotos como tarjeta; el rótulo "Reclamos del 3B:
  5" pasó a P4. Sin el inserto del celular de Julio en Q3 y sin la segunda grúa al 2B seco en Q5 (recortes del plan).
- Q2: primero la pregunta y la respuesta, después el monitor (la prueba). Diego señala sin levantar la vista.
- Q3: el celular de don Alberto desde sus ojos, sobre la mesa del living (sin manos: el cuerpo desde la cámara de sus ojos
  tapaba el cuadro con los hombros). Q4b: la puerta se abre hacia el palier; Agustina se da vuelta a anunciarlo.
- El tubo del fijo de Diego se sacó (se leía como un palo negro al lado de la cabeza).

## Mezcla
-14,0 LUFS, pico -6,0 dBFS (mezcla). voz − resto mínimo +11,5 LU (ventanas pareadas). Sin voz: máximo -31,1 LUFS.
Música: pizzicato en la parte 1 (baja antes de "No." y en el altavoz, corta seca en el stinger), pizzicato-lleno en la parte
2. La gota (gota.wav) suena cuando la gota 3D toca el agua (misma fase en gen.mjs y tres.js: 0,55 + 0,7·k); lluvia muy baja
sobre el paraguas en P4b; timbre bsb-timbre; ver fuentes.md.

## Pasadas de cuadros (antes del render)
- Pasada 1 (prev de la capa 3D, 14 + 27 cuadros): P1 con la mancha debajo del rubro → cámara más baja mirando arriba y techo
  con luz propia; gota más grande y clara; P2d y P2s muy cerca (globos sin lugar) → más abiertos; P4n y P5b/P5c con la cara
  gigante y el globo encima → cámaras más lejos, globos arriba; P4b el paraguas fuera de cuadro → caño más vertical sobre la
  cabeza, cámara más abierta, tela navy claro con ribete verde; la filtración de la losa era un círculo → chorreado; el chat
  de las tres fotos tapaba a Agustina → a la izquierda; Q3 los hombros de don Alberto como dos bultos → sin cuerpo.
- Pasada 2 (snap.sh con la capa HTML, 45 cuadros + 14): "Asignar" tapaba el título de la fila 128 → bajado; Q3 el rótulo
  tapaba el "Aprobado" → arriba, al terminar la voz (Q3 +0,65 s); Q4b de espaldas / tapado por el marco → cámara desde el
  fondo de la cocina, Agustina de frente con Julio en el vano; chip "Agua / humedad" desbordado → más ancho; mancha del
  jueves más grande.
- `check`: 0 errores.

## Pendiente / a mirar por los revisores
- La mancha del cuadro 0 queda chica y en parte detrás del globo de la nota de voz; la gota es chica.
- Planos de más de 3 s: P4 (2,5 s + P4n), P5b (2,7 s), Q3 (3,8 s, la pantalla cambia), Q5/Q5a.
- Julio, el vecino y la mano levantada de Agustina tocando el borde en Q4b.

## Render final (16-12)
`check`: 0 errores. Render (SwiftShader, --workers 2, compartiendo la máquina con otro constructor): 9 min 3 s / 9 min 23 s /
9 min 18 s (tres renders: el primero para la pasada de 0,5 s sobre el MP4, el último con los arreglos). Las esperas del
candado de Chrome (el otro constructor renderizando) fueron de 10 a 25 min cada vez.
`renders/inmobiliaria-reclamo-final.mp4`: 48,07 s, 1080x1920, 30 fps; audio -14,0 LUFS, pico real -6,9 dBTP, loudnorm lineal.
Pasada 3 (hojas cada 0,5 s del MP4, renders/ver/): el rótulo de Q3 entraba encima del globo → 0,2 s después de la voz; en Q5
Agustina tocaba el borde izquierdo → cámara más abierta (fov 57) que muestra a la vez a Agustina y el paraguas colgado.
Portada: `portada-src/fondo-limpio-0.05.png` (VER=portada LIMPIO=1: cámara más lejos y alta, la cocina en corte con el 2B
abajo) + `node herramientas/portada.mjs inmobiliaria-reclamo`; la mancha del techo queda fuera del recorte de la portada.

## Ronda 1 de corrección (renders/QA-ronda1.md) · 44,63 s
Parte 1 0-20,09 · cartel 20,09-22,29 · parte 2 22,29-40,75 · cierre 40,75-44,63 (voz termina 0,5 s antes del final) ·
parte 2 + cierre 22,34 s = 50,1 %. Render 8 min 43 s. Mezcla -14,0 LUFS, voz − resto mín. +13,2 LU, sin voz máx. -31,3.
Planos: P1 0 · P2i 1,99 · P2s 2,84 · P2d 4,21 · P2di 6,16 · P3 7,61 (lunes 9,54) · P4 10,09 · P4n 12,36 · P4b 13,28 · P5
14,59 (grúa con "Silvana." en J-cut) · P5b 16,23 · P5c 17,68 · Q1i 22,29 · Q2 25,43 · Q2i 28,11 · Q3 29,54 · Q4i 32,59 ·
Q4b 33,44 · Q5 35,24 · Q5p 38,56 (el paraguas colgado) · Q5c 39,35 · Z 40,75.
Ver la respuesta al coordinador para el detalle por punto. Q1b, Q2d y Q5a ya no existen; el rótulo de Q3 y "Agustina
renueva en marzo" se sacaron. Portada nueva desde P4b (portada-src/fondo-limpio-14.2.png).

## Ronda 2 de corrección (renders/QA-ronda2.md) · 44,10 s
Parte 1 0-19,83 · cartel 19,83-22,03 · parte 2 22,03-40,79 · cierre 40,79-44,1 (la tarjeta y el corte en "RECLAMOS"; voz
termina 0,42 s antes del final) · parte 2 + cierre 50,05 %. Render 8 min 45 s. Mezcla -14,0 LUFS, voz − resto ≥ +13,4 LU,
sin voz máx. -31,5.
- Parpadeo (z-fighting): las losas eran coplanares con el piso del 3B y con los techos del 2B y del 3B; ahora 2,5 cm de
  separación (BoxGeometry LOSA - 0,05) y las dos manchas a 8 y 16 mm del techo (ya no coplanares entre sí); near 0,05.
  `titila.py <mp4> [a-b …]`: compara cada cuadro con sus vecinos por franjas de 1/10 del alto. Sobre el MP4 final: 0 marcas
  en 0,1-1,95 · 7,6-10 · 13,35-14,5 · 14,55-16 · 22,1-25,1 · 32,4-33,15; las únicas marcas de todo el reel (17,6 · 29,5 ·
  33,5 · 35,2 · 39,5) son el rebote de entrada de globos y rótulos (mirados cuadro a cuadro: el fondo no cambia).
- gen.mjs: dos tiempos habían quedado comentados en la ronda 1 (T.palangana/T.chat3 y T.rotQ2): la tarjeta de las tres
  fotos y el rótulo de Q2 no salían. Arreglado.

## Ronda 3 (pasada final corta) · 44,07 s
Parte 1 0-19,58 · cartel 19,58-21,78 · parte 2 21,78-40,56 · cierre 40,56-44,07 (tarjeta 3,51 s; s13 ×1,07 con 0,3 s de
aire después de "RECLAMOS"; cola 0,3 s) · parte 2 + cierre 50,6 %. Render 8 min 57 s. -14,0 LUFS, voz − resto ≥ +15,2 LU,
sin voz máx. -32,5. titila.py: las únicas marcas son la gota de la olla (8,17 · 8,87 · 9,57) y rebotes de globos.
Celular de Agustina en altavoz apoyado en la isla (P4b, Q5); lámpara del 3B fuera de cuadro; olla del sábado adelante a la
derecha con su gota y su plic; globo de Diego en Q2i anclado arriba; SOP x 0,3; vecino con las manos en el asa.
