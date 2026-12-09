# estetica-gift-card · notas del constructor (09-12)

Proyecto con la forma de estetica-te-toca: todo sale de `node gen.mjs` (assets/tiempos3d.js, compositions/*.html,
index.html, assets/audio/mezcla.wav). La escena 3D entera está en `assets/tres.js`, armada con las utilidades, el set del
centro, los globos/rótulos pegados a la cámara y los insertos de `reels/estetica-te-toca/assets/tres.js` + lo nuevo. Se
escribió por partes (fragmentos en el scratchpad) y se pegó en un solo archivo: editar `assets/tres.js` directo.
`assets/personajes.js` = el de estetica-te-toca sin cambios (Walter, Graciela = `clienta`, Jimena y Mariana con variantes
para la fila).

## Comandos (desde reels/estetica-gift-card)
```
TOMAS="a b c" bash partes/reintentar.sh                                   # tomas Gemini (partes/lineas.tsv)
LINEAS=partes/lineas-extra.tsv TOMAS="d e f" bash partes/reintentar.sh    # retomas de 02, 05, 13 (y lineas-extra2.tsv: 08)
bash partes/medir-tomas.sh      # recorta silencios a partes/rec/ y mide duración + "oyó:" (partes/rec/medidas.tsv)
bash partes/procesar.sh         # assets/voice/ desde las tomas elegidas (atempo y pausas internas acortadas)
node gen.mjs                    # todo; SINAUDIO=1 no rehace la mezcla; MEDIR=1 stems; LIMPIO=1 sin capa plana ni globos
python3 medir.py                # voz contra resto por tramos de 0,5 s (después de MEDIR=1 node gen.mjs)
python3 medir-huecos.py         # música y SFX solos en los tramos sin voz
./snap.sh "t1,t2,…" nombre && ./hojas.sh renders/snap/nombre               # snapshots con el candado
flock /tmp/hyperframes.lock node prev.mjs "t1;t2@px,py,pz,mx,my,mz,fov" renders/prev/x   # solo la capa 3D (FULL=1 a 1080)
flock /tmp/hyperframes.lock npx --yes hyperframes@0.8.206 render --workers 2 -o renders/estetica-gift-card.mp4
bash paso10.sh                  # paso 10 (loudnorm en dos pasadas) → renders/estetica-gift-card-final.mp4
```

## Voces
Ver `partes/voces.md`. Lorena Kore · Walter Umbriel · Graciela Gacrux · cartel Rasalgethi reusado de tienda-tenes-stock
(recortado a 2,30 s). w1, g5, l8 y g11 son el MISMO audio en la parte 1 y en la parte 2.

## Duración
44,0 s (tope). Parte 1 0-19,36 · cartel 19,36-21,80 · parte 2 21,80-44,0 = 22,2 s (50 %) · cierre 40,52 (3,48 s).
Beats: P2 block 3,87 (arranca 5,37, montaje 5,67/5,85/6,03) · P3 marzo 6,36 · P3i papelito 8,35 · P3b 9,36 ("Vale,
¿vale?" 10,14) · P3v transferencias 11,73 · P4 fila 12,51 (block 13,27) · P4p pila 13,75 (abanico 13,83-14,73) · P4r
Lorena 14,88 (pausa 0,55 s, "Están dando cría." 15,28) · P5 17,09 (mudos 18,64-18,98) · Q1 21,80 · Q2 tienda 25,81 · Q2l
living 27,58 · Q2g gift card 28,08 · Q3 31,28 · Q3i canje 34,77 · Q3b 35,99 · Q4 36,79 · Q4i panel 38,52 · C 40,52.
Para entrar en 44 s: atempo en w1 1,14 · g5 1,12 · g11 1,1 · l12 1,12 · g13 1,22 · l16 1,24; "¡Ay, Walter!…" se dice
sobre el inserto de la gift card (globo con el avatar de Graciela), sin plano propio; narrador recortado a 2,30 s.

## Mundo / planos
Gabinete: la PUERTA en la pared del fondo a la izquierda (x -1,3; hoja crema abierta hacia adentro, bisagra izquierda;
pasillo detrás), el reloj arriba (19:50), la ventana con persiana y la guirnalda navy/verde a la derecha, la lupa prendida
en el rincón derecho detrás de Lorena y Vale, Carolina en la camilla, el carrito con el celular de Lorena en un atril (en
primer término a la derecha). El cartelito del código (parte 2) está en la PARED al lado de la puerta, no en la hoja: en la
hoja quedaba de canto (65-78°) desde el cuadro 0. Walter parado en la puerta (cabeza y torso).
Recepción: mostrador más bajo que en te-toca (0,74: los personajes son chibi, a 0,9 les tapaba el pecho), "Lorena
Estética" en letras navy en la pared del fondo, estante con frascos, reloj (10:00). Graciela del lado de las clientas
(x 0,42), Lorena (x -0,02) y Vale (x -0,66) detrás. Fila de 5 (Jimena, Mariana y 3 variantes) en diagonal hacia el arco.
Block (x -30): bandeja navy, block con espiral, la hoja se escribe letra por letra, las arrancadas vuelan a una pilita.
Living de Graciela (x 30) con arbolito chico navy/verde en la mesita.
P1 general (cuadro 0) con push-in · P2 cenital del block · P3 por detrás de Graciela · P3i inserto del papelito arrugado
· P3b = P3 + push-in a Lorena y Vale · P3v inserto de las transferencias · P4 desde el arco (la fila de perfil hasta el
mostrador, Vale levanta el block) · P4p cenital de la pila (contador 19 → 26) · P4r primer plano de Lorena · P5 desde
detrás del mostrador (Graciela de frente con el papelito en alto, la fila detrás, "¡El mío también!" × 5) · cartel ·
Q1 = P1, push-in al cartelito (Walter levanta el celular) · Q2 inserto tienda · Q2l living · Q2g inserto gift card ·
Q3 = P3 · Q3i inserto canje · Q3b = P3 · Q4 = P5 (Graciela con el celular, las dos clientas detrás) · Q4i inserto panel ·
C Lorena a cámara con la tablet del panel en la mano.

## Mezcla
Como estetica-te-toca (bus +6 → compresor → -14 LUFS → limitador). Cama pizzicato; baja hasta cortarse antes de "Están
dando cría." (pausa en silencio), vuelve en P5. SFX del repo + `birome.wav` (BigSoundBank #3236, CC0, anotado en
fuentes.md). Techo por efecto -33 con -2,5 dB extra a todos los SFX (los abanicos de 26 papelitos y los toques de la
interfaz se sumaban por encima de -31). medir.py: mínimo voz-resto +6,4 LU. medir-huecos.py (tramos sin voz): SFX -31,0 a
-35,9; máximo de SFX en todo el reel -30,1 (un tramo con voz donde coinciden dos efectos). Música en los huecos de la
parte 2 hasta -25,6 (cama +3 como en te-toca). Mezcla -14,0 LUFS, pico -3,4 dBFS.

## Pasadas propias
- Armado (prev.mjs, hojas a-h): cuadro 0 con Carolina tapando a Lorena y Walter escondido detrás de los globos → la puerta
  pasó a la izquierda, la cámara se alejó (z 2,3) y bajó; la lupa le tapaba la cara a Lorena → al rincón derecho; el
  carrito al primer término. P3 con Lorena detrás de Graciela y media pantalla de mostrador → mostrador a 0,74, Graciela
  más a la derecha, cámara más atrás. P4 con la fila de espaldas en primer plano tapando todo → cámara desde el arco (la
  fila de perfil). P5 con el pelo de Lorena llenando media pantalla → cámara desde detrás del mostrador a la derecha.
  P4r y el cierre demasiado cerca (cara cortada) → más lejos. Block descentrado y mano gigante → bloque centrado, mano a
  0,75 y antebrazo más fino con la manga verde.
- Pasada 1 (snapshots cada 0,5 s, renders/snap/p1): notificaciones del cuadro 0 tapadas por el globo de Walter → más
  arriba; tienda con "Limpieza facial + masaje" pisado por el precio → precio en un segundo renglón; Q1 terminaba en la
  cara de Carolina → push-in a la puerta y al cartelito; Q4 con Graciela tapada por una clienta → el encuadre de P5
  (Graciela de frente con el celular); "El mío es el original, eh." pisado por los mudos → globo más chico a la izquierda;
  cierre con la tablet escondida/el puño en alto → la tablet en la mano al costado de la cara.
- Pasada 2 (±0,04 s alrededor de cada corte + cuadros sueltos, renders/snap/p2): la tablet del cierre aparecía de espaldas
  (negra) en el primer cuadro de C (miraba a la cámara del plano anterior) → los objetos se vuelven a ubicar después de
  poner la cámara; cejas de Lorena preocupadas en el cierre → cejas relajadas; mudos todavía pisando el globo → más chicos.
- Pasada 3 (renders/snap/p3, p4): cuadro 0, P2, P5, Q2, Q4 y el cierre sin defectos nuevos.
- check --json: 0 errores (warnings de siempre: lint 2, runtime 5, layout 1, craft 10).

## Flojo / para los revisores
- Los personajes son chibi (1,35 m): en P3/Q3 el mostrador navy ocupa el tercio de abajo.
- El papelito en la mano de Graciela en P5 se ve chico (se lee "VALE POR UNA…" a medias); el texto completo está en P3i.
- En P2 el block queda un poco arriba del centro y la birome/mano son grandes (cenital a 40 cm).
- El cartelito del código está en la pared al lado de la puerta (plan: en la puerta).
- Vale casi no se ve en el cuadro 0 (detrás de Lorena, a la derecha).
- Lorena parpadea en el primer cuadro de Q3 (31,3) y Vale parece con ojos entornados cuando mira el celular.
- Panel de Q4i arranca en "$ 0" y sube a "$ 72.800" (0,6 s).
- Walter queda parado en la puerta (cuerpo entero visible), no "asomado" solo con la cabeza.
- Portada: portada.png armada con un mp4 provisorio de un cuadro (herramientas/portada.mjs exige el mp4 aunque use
  fondo_limpio); rehacer después del render (mismo resultado).

## Ronda 1 de corrección (revisores de arte, guion y sonido, 09-12)
**44,0 s.** Parte 1 0-19,57 · cartel 19,57-22,01 · parte 2 22,01-44,0 = 22,0 s (50 %) · cierre 40,98-44,0 (3,0 s; "Comentá…"
arranca 0,42 s antes, sobre el panel, y la tarjeta entra con "REGALO" a 40,82).
Arte: pila nueva (P4p 13,62-15,02, cenital a 36-40 cm, sin personajes; las 19 de Vale en 0,3 s y las 7 copias de a una
cada 0,08 s; la fotocopia, "Lorena Estétika" y la de crayola ("VALE POR UNA / LIMPIESA", letras llenas) caen primero, en
columna, al centro, y quedan ≥ 0,8 s; contador abajo a la derecha) · inserto nuevo del block vacío con los 19 talones y la
mano de Vale (P4b 13,02-13,62, "Hicimos: 19") · P4 desde detrás del mostrador (la fila de frente en diagonal hasta la
puerta de la calle) · Graciela con labiosPegados (la boca abierta ya no deja el labio rojo flotando) y la boca menos
abierta · Graciela levanta el papelito/celular con la mano izquierda, al costado de la cara, de frente a cámara y más
grande (×1,9 / ×1,5) · el papelito en su mano desde P3 y el celular con la gift card en Q3 · Vale pasa la tablet por
encima del celular (34,6-35,2) · Lorena gira el cuerpo y la cabeza hacia Vale en "Vale, ¿vale?" · Walter: el celular
delante del pecho, apuntando al cartelito · cuadro 0: Lorena más de frente, la lupa detrás, el celular del carrito ×2
a la vista, los avisos debajo del celular con la cola a él · el cartel "Lorena Estética" de la pared bajado y a la
derecha (entero), el reloj de la recepción fuera · mudos: uno arriba de cada clienta con la cola a su cabeza, 42 px · la
fila con los papelitos de frente a cámara ×1,6 · "Elegís, pagás y listo," · living con manta sobre las piernas, cámara más
abierta (el arbolito y la cortina) · globos sin cola cuando la boca queda fuera de cuadro; avisos de Q1 sin cola ·
globos "en off" sin pop · P2 sin guía, los globos arriba (uno por vez) y el rótulo abajo · gift card más arriba (Reservar
libre) · cierre más abierto, la tablet ×1,75 en la mano (se lee "$ 72.800") · QR ×1,45 · Graciela sin Graciela ni fila en
P4r (ni el brazo verde ni la cabeza cortada) · la tablet del cierre ya no arranca de espaldas.
Guion: rótulo de la plata 15,47-17,3 (1,8 s) sobre "Están dando cría."; el 26 sostenido en P4p (0,5 s) y sigue en P4r
hasta la voz (0,9 s más); los 7 tics suenan con cada número (14,06-14,58); guirnalda solo en diciembre (P1, P2, Q1);
la gift card muestra el mensaje de Walter "Feliz Navidad, suegra." (se escribe) y "Walter te regaló" una sola vez; panel
con "Limpieza facial + masaje · $ 2.800"; tienda "Le llega a Graciela el 24/12"; fuentes.md con los créditos correctos.
Sonido: g5 con otro corte de la pausa (0,88-1,12) y ×1,08 (el STT oye "Lorena esto vale" sobre la MEZCLA final) + cama
casi muda debajo + presencia (+5 dB a 3,2 kHz); l8 con el "-le" subido (rubberband); g13 retoma j; l16 retoma g ×1,1;
dings de "Gift card vendida", vibraciones del cuadro 0, ding de Canjeada, montaje, teclas y whoosh del living más altos
(y la cama baja debajo de los que venden); whoosh del iris a P2-0,2; sin whoosh en el giro de la tablet; "Dale, dale."
se va 0,15 s después de la voz. Gift card con push-in (1,0 → 1,1). Q3 con push-in a Lorena y Vale en "Vale, ¿vale?" y
vuelve a abrir para el pase de la tablet.
Mezcla: voz-resto mínimo +7,1 LU; SFX máximo -31,0 LUFS en todo el reel; -14,0 LUFS, pico -3,4 dBFS.

## Ronda 2 de corrección (09-12)
44,0 s · parte 1 0-19,47 · cartel 19,47-21,77 · parte 2 21,77-44,0 = 22,23 s (51 %) · cierre 40,97-44,0 (3,0 s).
- P5 y Q4 con una cámara nueva de costado (desde la pared izquierda): la fila (recta detrás de Graciela, hacia la puerta)
  se ve entera, de 3/4, con los papelitos en alto por encima de la cabeza (×2,3, de frente a cámara); Graciela gira 3/4 y
  levanta el papelito con la derecha (la mano de adelante). Tres "¡El mío también!" de a uno (0,3 s cada uno, a 18,8 /
  19,0 / 19,2), arriba de SU clienta, con la cola a su cabeza, a la izquierda; el de Graciela arriba a la derecha. Sin
  la espalda de Lorena. En Q4 las dos clientas con celular son la 2ª y la 3ª.
- Lentes de Graciela sin patillas (la de atrás se veía por dentro del aro). La tablet de Vale ya no se despega: Vale se
  inclina y la acerca al celular. Las claves de pose del corte a Q4 arrancan después del corte (sin el cuadro cambiado).
- QR más arriba (no lo tapa Carolina) y push-in a él; avisos de Q1 se van con "Escaneá…"; el globo de "¿esto vale?" se va
  cuando arranca "Vale, ¿vale?" en Q3; manos de Graciela más bajas en P3/Q3 (no tapan a Lorena); living de la cintura
  para arriba (sin la manta); block más cerca (llena el cuadro); la mano se va de cuadro (no desaparece); celular de
  Walter hacia cámara; sin parpadeo de Graciela al hablar en Q4; la gift card ya está en el primer cuadro; la tarjeta
  REGALO entra con el corte y la línea chica 0,35 s después; estante del fondo fuera del cierre y cámara corrida.
- Sonido: avisos de Q1 antes de que hable Walter (+0,17 s), hojas del montaje con k-page-turn, tela al levantar el
  celular, teclas en el mensaje, whoosh del iris a P2-0,33, pausa de 0,38 s antes de "Acá son todos originales." y 0,16 s
  antes de "Comentá…". Voz-resto ≥ +6 LU (salvo un falso positivo a 13,5 s: la ventana de 400 ms agarra la cola de "¿Cuántos
  hicimos?", la voz ya está en silencio); SFX máx -30,8; -14,0 LUFS; el STT oye "Lorena esto vale" en la mezcla (6,4 y 31,3).
- fuentes.md: stinger y cero con su crédito; k-page-turn Kenney; los 7 de la biblioteca de HyperFrames anotados como
  "licencia no documentada en el repo". guion.txt y plan.md: "Elegís, pagás y listo".
- Verificación r2 (renders/snap/r2c pasada completa cada 0,5 s; r2d ±2 cuadros a 30 fps en 3,87 · 6,17 · 13,52 · 14,92 ·
  17,2 · 28,04 · 31,16 · 36,6 · 38,33 · 40,97; r2e). Portada: se mantiene el fondo limpio de la r1 (Graciela de frente
  con el papelito, P3/P5 de la versión anterior): el plano nuevo de costado no da una cara de frente para la portada.
