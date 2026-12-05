# inmobiliaria-busqueda · notas del constructor (05-12)

Armado sobre `reels/inmobiliaria-alquileres` (gen.mjs, prev.mjs, snap.sh, medir.py, medir-sfx.py, paso10.sh, personajes.js,
partes/*.sh) + `assets/perro.js` de `reels/vete-racion` + el narrador reusado de `reels/ya-lo-cargo` ("Un sistema más
tarde."). Todo sale de `node gen.mjs` (assets/tiempos3d.js, compositions/*.html, index.html, assets/audio/mezcla.wav). La
escena entera está en `assets/tres.js` (función pura del tiempo). `tres.js` se armó por tramos desde el de alquileres
(utilidades, oficina, palier, avatares, llamada, tarjetas, cámara) más lo nuevo (fichas, monitor de Silvana con post-its,
taco, puerta con campanita, cachorro, pantallas, poses, planos); los tramos quedaron en `partes/tmp/tr/` (no hace falta
volver a usarlos: editar `assets/tres.js` directo).

Palabra del cierre: **AVISAME** (cambio del coordinador: AVISO lo usa otro reel del día). Cambiada en guion.txt, plan.md,
descripcion.txt (primera línea), ganchos.md (nota) y la tarjeta de cierre.

## Comandos (desde reels/inmobiliaria-busqueda)
```
TOMAS="a b c" bash partes/reintentar.sh                                  # tomas Gemini, de a una (partes/lineas.tsv)
LINEAS=partes/lineas-extra.tsv TOMAS="d e f" bash partes/reintentar.sh   # retomas de 07 y 12
bash partes/medir-tomas.sh       # recorta y mide "oyó:" (partes/rec/medidas.tsv)
bash partes/procesar.sh          # assets/voice/ desde las tomas elegidas (atempo, altavoz, pausas apretadas, a1c/al1c)
node gen.mjs                     # todo; SINAUDIO=1 no rehace la mezcla; MEDIR=1 stems; LIMPIO=1 / VER=portada
python3 medir.py                 # voz contra resto por tramos de 0,5 s (después de MEDIR=1 node gen.mjs)
python3 medir-sfx.py assets/audio/mezcla.wav assets/audio/stem-voz.wav
./snap.sh "t1,t2,…" nombre       # snapshots con el candado
flock /tmp/hyperframes.lock node prev.mjs "t1,t2" renders/prev/x         # solo la capa 3D; "t|px,py,pz,mx,my,mz,fov;…" prueba cámaras
flock /tmp/hyperframes.lock npx --yes hyperframes@0.8.206 render --workers 2 -o renders/inmobiliaria-busqueda.mp4
bash paso10.sh                   # paso 10 (loudnorm en dos pasadas) → renders/inmobiliaria-busqueda-final.mp4
```

## Voces ("oyó:" en partes/rec/medidas.tsv)
Agustina = Laomedeia, Silvana = Erinome, Diego = Achird, don Alberto = Charon (filtro de altavoz), narrador = Rasalgethi
(reusado). Elegidas: a1 01-a ×1,16 · s1 02-c ×1,1 · al1 03-a ×1,2 · s2 04-a · a2 05-b ×1,08 · s3 06-b ×1,06 · a3 07-c
×1,05 (pausa "Ese." → 0,36) · d1 08-b ×1,06 · s4 09-c ×1,1 · s5 10-c ×1,1 · a4 11-b · s6 12-c · a5 13-b · s7 14-b (pausa
después de AVISAME → 0,10, cola ×1,06). Parte 2: a1c = a1 desde "Que acepte perro." y al1c = al1 hasta "el de Pocitos."
(recortes, para bajar la duración y sostener el 50 %).
**Dudoso, a revisar de oído:** 12 "¿El de Pocitos?": el STT oye "el depósito(s)" en las 6 tomas (mismos sonidos; la c
tiene la s final); 07 "Me avisó otra inmobiliaria": el STT oye "mi aviso otra inmobiliaria"; 02 "Te anoto": el STT no
escribe el "Te"; 14 "Comentá": el STT escribe "Comenta" (el acento no se ve en el STT).

## Duración: 51,17 s
Parte 1 0-23,28 · cartel 23,28-25,53 · parte 2 + cierre 25,53-51,17 = 25,64 s (50,1 %) · cierre Z 47,79-51,17 (3,38 s;
"Comentá" arranca 0,7 s antes en J-cut sobre la ficha; el corte y la tarjeta caen en "AVISAME").
Más largo que el plan (43,6): las tomas de Gemini salen lentas. Recortes: atempo 1,05-1,2, pausas apretadas, la ficha la
pega Diego detrás de Silvana durante "Dos dormitorios, acepta perro." y "¡Divino!" (sin plano propio), el montaje en
1,72 s, y en la parte 2 los reusos de Agustina y de don Alberto recortados a la frase que hace el callback.

Planos (s): P1 0 (cuadro 0) · P1b 3,39 (contraplano por encima del hombro de Agustina) · P1i 5,54 (inserto: el post-it se
pega en el monitor, 5,74) · P2 6,39 (montaje: noviembre 6,95, diciembre 7,51, cae 7,61; rótulo 63 7,29) · P3 8,11 (celular;
atiende 8,41) · P3b 10,13 (Silvana; Diego pega la ficha 10,43; rótulo "Lo tienen 3" 10,63; "¡Divino!" 11,76) · P4 12,83
(la puerta, campanita) · P4b 14,93 ("¡Qué bueno! ¿Dónde?") · P5 16,61 (señala) · P5i 17,06 (push-in a la ficha, "Ese.") ·
P5b 17,85 ("Me avisó otra inmobiliaria.") · P5c 19,18 (sonrisa congelada; ficha gris 19,3; rótulo comisión) · P6 19,96
(Diego asoma) · P6i 21,31 (el post-it con pelusa) · P6b 22,66 (el cachorro ladra 22,84; Silvana cierra los ojos) · cartel
23,28 · Q1 25,53 · Q1i 26,28 (la búsqueda) · Q1b ~28,8 · Q2 30,05 (celular) · Q2i 31,12 (coincidencias; plano de 3,8 s con
cambios cada 0,15-0,2 s) · Q2b 34,94 · Q3 35,97 (palier) · Q3i 36,7 (el aviso; toca 37,6; visita 37,86) · Q3b 38,4 ("¡Nos
avisaron!", ladra) · Q4 40,1 (la puerta) · Q4b 42,25 · Q4c 43,42 (señala, "Ese.") · Q4d 44,46 ("Me avisaste vos.", el mismo
lugar y tamaño que "Me avisó otra inmobiliaria.") · Q5 45,6 (ALQUILADO vuela y se pega; verde 46,15) · Z 47,79.

## Mundo
Oficina de Silvana Propiedades de frente (la de alquileres): Silvana sentada al centro; en la esquina izquierda de su
escritorio, su monitor VERTICAL (0,34 × 0,54) que mira hacia ella, con post-its en el marco (7 en octubre, +18 en el
montaje, en tres capas; ninguno en la parte 2); taco de post-its y teclado; el celular en el soporte a la derecha; el panel
de fichas atrás a la derecha con la ficha protagonista "ALQUILA · POCITOS · 2 dorm. · acepta mascotas · $ 38.000" (foto del
living dibujada; verde → gris → "alquilada" con halo verde y el post-it ALQUILADO); la puerta vidriada adelante a la
izquierda (vinilo SILVANA PROPIEDADES al revés, campanita de bronce que se balancea). Agustina: en octubre adelante a la
derecha, de perfil hacia Silvana; el jueves entra por la puerta y queda adelante a la izquierda; cachorro en brazos
(perro.js, caramelo, orejas caídas, collar verde) sostenido con la derecha. Palier 3B con la puerta abierta, el cachorro con
correa (tubo navy de la mano al collar), se para contra la pierna y ladra. Don Alberto: solo avatar "DA".
El post-it de Agustina: en el taco → en la mano de Silvana → pegado abajo en el marco → en diciembre se despega y cae hacia
ella detrás del escritorio → en P6, con pelusa, en los dedos de Diego (que asoma a la izquierda de Silvana).

## Mezcla
Como alquileres (techo -31 por efecto, bus +6 → limitador → -14 LUFS). SFX del repo (papel, k-page-turn, click-soft, pop,
tic-real, whoosh, vibra, ding, notification, stinger, zumbido, key-press, paso-*, k-creak, k-tick-1, k-cloth_1, puerta-abre,
campanita, cero, k-metal-click, 2 ladridos) y bgm/pizzicato; créditos en fuentes.md. La música baja a la mitad en "Ese." y
se corta seca en "esto."; vuelve en el cartel.

## Pasadas propias
- Armado (prev.mjs, renders/prev/a-j): el monitor de espaldas no mostraba los post-its → sobresalen más y el dorso tiene
  algo de emisivo; Agustina de espaldas en el cuadro 0 → de perfil hacia Silvana con el cachorro de frente, más cerca del
  escritorio y la cámara más atrás; contraplano tapado por la cabeza de Agustina → cámara más a la derecha; P3b con Silvana
  cortada al medio → cámara a la izquierda; Diego no tocaba la ficha → la mano va a la ficha al pegarla; P5c sin la ficha →
  cámara desde la derecha; Diego asomaba detrás del monitor (tapado) → asoma a la izquierda de Silvana; P6i con el post-it
  detrás del celular parado y del puño → el celular se oculta en el inserto y el post-it va arriba a la izquierda de la mano,
  al 42 % del alto; P6b con la nuca de Agustina → cámara de frente con los cuatro (Agustina de perfil, el cachorro ladrando
  hacia Diego, Silvana con los ojos cerrados); Q5 con el brazo de Diego cruzando la ficha → el ALQUILADO entra volando desde
  abajo a la derecha; texto "2 dorm. · acepta mascotas" que se salía de la ficha → ajustado.
- Pasada 1 (snapshots cada 1 s, renders/snap/p1): Agustina con la cara cortada en el cuadro 0 → más lejos; post-it chico en
  P6i; ver arriba. Chip s04 con duración NaN (T.p3c ya no existía) y un pop sin tiempo (T.rotQ2 comentado) → corregidos.
- Pasada 2 (cada 0,5 s, renders/snap/p2, y a los dos lados de cada corte, renders/snap/p2c): Q3b con la cabeza de Agustina
  cortada → cámara más alta y atrás; las burbujas de los reusos tapaban el título del monitor en Q1i/Q2i → abajo, y el
  rótulo entra después; primer cuadro de P3/Q2 con la pantalla de la hora → "Llamada entrante" desde el corte; primer cuadro
  de Q4d con la nuca de Agustina → gira antes del corte.

## Flojo / para los revisores
- 51,2 s (el plan decía ~43,6; la regla de 45 s con diálogos queda pasada).
- Q2i dura 3,8 s en el mismo encuadre del monitor (cambia el contenido cada 0,15-0,2 s).
- En el contraplano P1b/Q1b el pelo de Agustina ocupa el tercio izquierdo (OTS).
- En P5 y Q4c Agustina se ve de perfil-espalda a la izquierda (la cara se ve en el contraplano siguiente).
- El cachorro en brazos: lo sostiene la derecha por abajo; la izquierda queda al costado sin abrazarlo del todo.
- El post-it cae del monitor (izquierda) y Diego asoma a la derecha del cuadro (nadie lo sigue, pero no es continuo).

## Render y paso 10
Render: 601 s (10,0 min, SwiftShader, --workers 2, 1535 cuadros). paso10.sh: 49 s. Final: 51,17 s, -14,0 LUFS integrado,
true peak -7,1 dBTP (loudnorm lineal), pico de muestra -6,8 dBFS. medir.py: voz − resto mínimo +13,2 LU (ventanas
pareadas; criterio viejo +9,9). medir-sfx.py sobre el MP4: máximo sin voz -31,1 (montaje y Q5). check: 0 errores.
Después del render solo cambió la cámara de la portada (rama VER=portada de tres.js): el MP4 sigue valiendo.
Portada: `portada-src/fondo-limpio-0.05.png` con cámara propia (más alta, mirando abajo); el cachorro queda apenas arriba del
texto (la "chica" de 3 líneas es grande); Silvana y Agustina en la mitad de arriba.
