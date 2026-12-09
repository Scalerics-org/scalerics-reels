# parrilla-para-llevar · notas del constructor (09-12)

Proyecto con la forma de parrilla-fin-de-ano: todo sale de `node gen.mjs` (assets/tiempos3d.js, compositions/*.html,
index.html, assets/audio/mezcla.wav). La escena 3D entera está en `assets/tres.js` (set de la parrilla de Raúl reusado:
parrilla, brasero, campana, lámparas, mesas chicas; nuevo: mostrador largo, teléfono de pared con cable en espiral,
servilletas, corcho, pantalla de pedidos colgada, bandejas "MARTÍNEZ", bolsas con etiqueta, puerta y ventana en la pared
derecha). `assets/personajes.js` = el de parrilla-fin-de-ano + `ELENCO.perez` (canoso, bigote gris, chomba celeste
apagado, bermuda beige; la gorrita navy la pone tres.js con el código de dist-armado).

## Comandos (desde reels/parrilla-para-llevar)
```
TOMAS="a b" bash partes/reintentar.sh     # tomas Gemini (partes/lineas.tsv)
bash partes/medir-tomas.sh                # recorta silencios a partes/rec/ y mide duración + "oyó:"
bash partes/procesar.sh                   # assets/voice/ (compresión de silencios + atempo; Ana con filtro de teléfono)
node gen.mjs                              # todo; SINAUDIO=1 no rehace la mezcla; MEDIR=1 stems; LIMPIO=1; VER=portada
python3 medir.py                          # voz contra resto por tramos de 0,5 s (después de MEDIR=1 node gen.mjs)
python3 medir-sfx.py assets/audio/mezcla.wav assets/audio/stem-voz.wav
flock /tmp/hyperframes.lock node prev.mjs "t|px,py,pz,mx,my,mz,fov;…" renders/prev/x   # solo 3D (FULL=1 a 1080)
./snap.sh "t1,t2,…" nombre && bash hojas.sh renders/snap/nombre
flock /tmp/hyperframes.lock npx --yes hyperframes@0.8.206 check --json
flock /tmp/hyperframes.lock npx --yes hyperframes@0.8.206 render --workers 2 -o renders/parrilla-para-llevar.mp4
bash paso10.sh                            # → renders/parrilla-para-llevar-final.mp4
```
Portada: `VER=portada LIMPIO=1 SINAUDIO=1 node gen.mjs && FULL=1 flock /tmp/hyperframes.lock node prev.mjs 10.75 renders/prev/por`
→ `cp renders/prev/por/t-010.75-0.png portada-src/fondo-limpio.png`; `SINAUDIO=1 node gen.mjs` (¡sin LIMPIO!) y desde la
raíz `flock /tmp/hyperframes.lock node herramientas/portada.mjs parrilla-para-llevar` (pide un mp4 en renders/ aunque use
fondo_limpio: se hizo con uno provisorio de 1 s y se borró; rehacer después del render final, da lo mismo).

## Voces (tomas elegidas en partes/procesar.sh)
Fabián Achird · Raúl Iapetus · Pérez Enceladus · Ana Aoede con filtro de línea (pasabanda 300-3400 Hz) · cartel Rasalgethi
(toma nueva "Unos pedidos online más tarde.", ×1,1). f01a = toma 01a-a recortada desde 1,58 s: queda solo "¿A nombre de
quién?" (el pedido "2 ASADO 1 CHORIZO" ya está escrito en la servilleta del cuadro 0). STT de r20 oye "Comenta" (como
siempre sin tilde; la toma b se eligió por duración, escuchar el acento). a08b = toma a (la b el STT la oía "perido").
f18 "Con nombre y apellido." quedó AFUERA (el plan la daba como lo primero que sale): está generada en assets/voice/f18.wav.

## Recortes contra el guion aprobado (para entrar en 46 s con la parte 2 ≥ 50 %)
Con las tomas reales el guion entero daba ~52 s. Afuera: "Dos de asado y un chorizo." (va escrito), la segunda llamada
"¿A nombre de quién?… Martínez." (la segunda servilleta se escribe muda: "1 VACÍO 1 MORCILLA / MARTÍ…" y ahí "¿También
Martínez?"), el corte a la parrilla "Listo a las 12:55: se seca" (las tiras secas se ven en la parrilla desde P3, sin
rótulo), "Con nombre y apellido." y el gag mudo del tono en Q3. "Descolgalo." va en el mismo primer plano que "Preguntale…".

## Duración y beats (45,97 s · parte 1 0-20,60 · cartel 20,60-22,96 · parte 2 + cierre 22,96-45,97 = 23,0 s, 50,05 %)
P1 0 (cuadro 0: PARRILLAS + "Domingo, 12:30.") · "¿A nombre de quién?" 0,12 · "Martínez." 1,22 (push-in a la servilleta)
· cuelga 1,94 / riiing 2,08 / atiende 2,28 · escribe la 2ª servilleta · "¿También Martínez?" 2,94 · P1b primer plano de Raúl
4,08: "Preguntale el segundo apellido." 4,20 · riiing riiing 5,96/6,34 · "Descolgalo." 6,56 · P2 7,51: el tubo cae y cuelga
del cable (péndulo) + celular de Ana "ocupado" × 6 + rótulo "Teléfono descolgado: 12:50 a 13:30" · P3 9,01 ("Domingo,
13:20.", la fila desde atrás del mostrador, rótulo "Esperando en la puerta: 40 min") "¿Martínez?" 9,26 · manos 10,08 /
10,26 / 10,48 (la tercera es Pérez) · "Yo soy Pérez. Pero ya me da igual." 10,68 · entrega ~13,1 · P4 ~13,44 Raúl cuelga el
tubo, riiing, atiende: "¡Por fin!" / "Soy Martínez. ¿Y mi pedido?" · P4b ~16,9 lo que ve Raúl: Pérez en la puerta saluda
con la bandeja (campanita) · P4c ~17,6 primer plano de Raúl: "Se lo llevó Pérez." ~17,8 · rótulos de la plata ~19,3 / +0,45
· cartel 20,60 · Q1 22,96 "Tres Martínez." · "¿Segundo apellido?" · "Nombre, hora y pagado." (Q1b ~25,3: la pantalla de
pedidos desde atrás, legible) · Q2 ~27,5 el link de Pérez (menú → carrito → 13:00 → Pagar → confirmado) · Q3 ~29,8 Raúl:
"Una menos cuarto: cuatro de asado." (caen 4 tiras) · Q4 ~32,3 "Pérez." / "Carlos Pérez, la una." (la bolsa, etiqueta grande)
/ "¿La mía, mía?" · Q5 ~36,5 panel del domingo · Q6 ~38,3 riiing, "Soy Martínez. ¿Y mi pedido?" / "Mirá el celular." · Q6i
~41,6 el aviso en el celular de Ana · C 42,42 "Comentá LLEVAR…" (tarjeta desde "llevar"; línea chica 44,47).
(Los valores exactos: assets/tiempos3d.js.)

## Mundo / planos
Pared del fondo (z -3): parrilla (x -1,3) con Raúl en x -0,66; corcho con servilletas viejas (x -0,12, solo parte 1);
mostrador largo x -0,3..1,6 (alto 0,86); teléfono de pared x 0,98 (escala 1,3, tubo escala 1,3; cable en espiral que se
rehace por cuadro, ponerCable); estante de botellas x 2,3. Pantalla de pedidos (parte 2) colgada del techo delante del
mostrador (x 0,08, y 2,0, z -1,6) mirando a la pared: desde el salón se ve su dorso negro; se lee en Q1b (contraplano desde
la pared). Puerta en la pared derecha (z 2,5) y ventana (z -0,6). Fila de 6 (Jorge, Pérez, Luis, 3 extras) en diagonal
frente al extremo derecho del mostrador, mirando al mostrador. El tubo tiene estados (F oreja de Fabián, R oreja de Raúl,
B horquilla, H colgando con péndulo amortiguado) mezclados por claves (TK).
Planos: P1/Q1 general desde el salón (Raúl izq., Fabián centro, teléfono der.) con push-in a la servilleta · P1b CU Raúl ·
P2 el teléfono · P3 alto por encima del hombro de Fabián hacia la fila · P4/Q6 Raúl en el teléfono · P4b POV de Raúl a la
puerta · P4c CU Raúl · Q1b pantalla · Q2/Q5/Q6i insertos · Q3 Raúl de frente en la parrilla · Q4 desde atrás del mostrador:
Pérez de frente con la bolsa · C Raúl a cámara en la parrilla.

## Mezcla
TECHO como fin-de-ano (por efecto antes del bus +6; cama -45,5, ambientes -48). Ring = bsb-ring cortado a 0,22-0,32 s.
Medido: voz-resto mínimo +19,6 LU (ventanas pareadas); mezcla -14,0 LUFS, pico -2,2 dBFS. Tramos sin voz: máximo -30,8 a
13,5 s (falso positivo: la ventana agarra el arranque de "¡Por fin!" a 13,96; el resto ≤ -31).

## Pasadas propias
- r0 (prev 3D, hojas renders/prev/a-k): la fila miraba para el otro lado (giro mal calculado) → giro hacia el mostrador por
  atan2; P3 desde el salón mostraba nucas → plano alto desde atrás del mostrador; P4b con la cámara adentro de la cabeza de
  Jorge/Fabián → POV de Raúl alto y Fabián oculto en P4-P4c; Q4 con Pérez de espaldas → cámara desde atrás del mostrador y
  Pérez corrido a la punta; cuadro 0 con Raúl o Fabián cortados → Fabián y el teléfono corridos a la izquierda (x 0,36 /
  0,98), corcho a x -0,12, fov 60; tubo invisible en el hombro → tubo y teléfono ×1,3, cable más grueso; el tubo colgado
  quedaba debajo del mostrador → cable de 0,36 m; la tarjeta de llamadas tapaba el tubo → más chica (solo hora + "ocupado",
  ≥ 40 px) a la izquierda; la mano tapaba la servilleta → la birome escribe por encima del renglón y cámara más alta;
  KDS con ítems encimados al nombre → filas solo hora · nombre · "pagado ✓" (48-50 px); bandeja de Pérez atravesando su cara
  al saludar → la lleva en la mano derecha; texto MARTÍNEZ espejado → tapas giradas según quién la mira.
- Pasada 1 (renders/snap/p1, 92 cuadros cada 0,5 s): globo "Martínez." pisaba el chip → más abajo; Raúl cortado en Q1 →
  cámara corrida; Fabián asomando cortado en P2 y Q3 → cámara a la derecha / oculto; parpadeo de Raúl en el primer cuadro
  de Q3 → movido; panel de Q5 vacío el primer cuadro → la primera caja desde el corte; tarjeta LLEVAR tapando la boca de Raúl
  → cámara del cierre más baja (la cara más arriba); bandejas del mostrador con MARTÍNEZ al revés → giradas.
- Pasada 2 (renders/snap/p3, 92 cuadros cada 0,5 s desde 0,25): sin cortes vacíos ni texto fantasma; solo se movió el globo
  de Q3 arriba (tapaba las tiras que caen).
- check --json: ok, 0 errores.

## Dudoso / para los revisores
- P3: Fabián no entra en cuadro (el plano es por encima de su hombro): el globo "¿Martínez?" apunta a la fila; se ve su
  pelo en el borde de abajo. Las tapas MARTÍNEZ del mostrador sí se leen.
- P4b (0,7 s): Pérez en la puerta con la bandeja en alto, pero con cabezas de la fila en primer plano.
- La pantalla de pedidos se ve solo de dorso desde el salón (Q1, Q3); el contenido se lee en Q1b.
- Q4: Fabián casi fuera de cuadro (se ve su mano); el globo "Carlos Pérez, la una." apunta al borde derecho.
- Parpadeos sueltos de los extras/Pérez en algunos cuadros (normales, no hablan).
- Las 4 tiras que caen en Q3 se ven chicas (la parrilla está abajo del cuadro).
- Portada: Pérez con la mano arriba y la fila; la bandeja MARTÍNEZ no entra (zoom de la herramienta).

## Ronda 1 de corrección (revisiones de arte, sonido y guion r1)
**46,00 s** · parte 1 0-20,44 · cartel 20,44-22,67 · parte 2 + cierre 22,67-46,00 = 23,33 s (50,7 %) · check 0 errores.
Beats nuevos: "¿A nombre de quién?" 0,12 · "Martínez." 1,22 · cuelga 1,92 / riiing 2,04 (0,4 s, con el rótulo "riiing") /
atiende 2,40 · "¿También Martínez?" 2,96 · P1b 4,08, "Preguntale…" 4,38 (pausa 0,36 → 0,58 s) · riiing 6,18 / 6,56 ·
"Descolgalo." 6,78 · P2 7,71 el tubo cae (7,81) y se balancea SOLO 0,62 s · P2i 8,43 el celular de Ana en la mano (6 "ocupado",
tono de ocupado real) · P3 9,38 "Domingo, 13:30." · "¿Martínez?" 9,58 · manos 10,38 / 10,54 / 10,72 · "Yo soy Pérez…" 10,90 ·
entrega 13,14 (de la mano de Fabián a las de Pérez) · P4 13,52 cuelga / riiing 13,72 (0,5 s) / atiende 14,14 · "¡Por fin!"
14,24 · "Soy Martínez…" 15,21 · P4b 16,97 Pérez en la puerta con la bandeja MARTÍNEZ de frente · P4c 17,59 "Se lo llevó Pérez."
17,79 · rótulos 19,32 · cartel 20,44 · Q1 22,67 "Domingo, 12:15." "Tres Martínez." 23,01 · "¿Segundo apellido?" 24,10 · Q1b
25,24 la pantalla · "Nombre, hora y pagado." 25,62 (pausa 0,5) · Q2 27,69 "Domingo, 11:40." · Q3 29,89 "Domingo, 12:30." "Una
menos cuarto…" 30,03, tiras 30,73-31,48 · Q4 32,23 "Domingo, 13:00." "Pérez." 32,43 · "Carlos Pérez, la una." 33,10 (la bolsa
de mano en mano 33,05-33,75) · "¿La mía, mía?" 34,96 (pausa 0,45) · Q6 36,61 "Domingo, 13:10." riiing (0,42 s) · "Soy
Martínez…" 37,15 · "Mirá el celular." 39,45 (pausa 0,6) · Q6i 40,39 · Q5 41,05 "Domingo, 16:00." el panel (llamadas 1 = la de
Ana) · C 42,55 (tarjeta 43,24; línea chica 44,50).
Para pagar las pausas (+1,5 s): atempo de Pérez 1,1 → 1,18 y de Ana 1,12 → 1,18 (STT las oye enteras), cartel 2,36 → 2,23
(narrador ×1,16), aire de P2-P4 y de los rótulos de la plata, Q5 1,85 → 1,5 y Q6i 0,85 → 0,66.

Arte:
- Pantalla de pedidos: ya no cuelga de dorso; está en la pared, donde estaba el corcho (callback), de cara al salón y con
  la interfaz visible en Q1, Q1b, Q3, Q6 y C (a las 16:00 dice "retirado ✓"). Fabián (Q1) y Raúl (Q3) se dan vuelta a
  mirarla. Q1b push-in de frente, sin cabezas cortadas.
- P3 nuevo: desde la punta del mostrador (Fabián 3/4 con la bandeja en alto, la fila de frente); la mano de Pérez en alto
  por fuera de la gorra y la baja por el costado; Jorge levanta la otra; rótulo "40 min" arriba a la derecha; globo
  "¿Martínez?" con la cola a Fabián. Fabián camina a la punta y le pasa la bandeja de mano en mano.
- P4b: Pérez grande en la puerta, muestra la bandeja con las dos manos, MARTÍNEZ de frente y legible; no desaparece antes
  del corte. Estante de botellas sacado (estorbaba los planos).
- P2: el tubo cae y cuelga solo 0,62 s; después el celular de Ana como inserto con mano (textos 52-70 px). Mano también en
  Q2 y Q6i.
- Globo "Martínez." se va antes de la salida de cámara; la segunda servilleta entra deslizando mientras cuelga (sin salto);
  el tubo apoyado sobre la oreja (más afuera); plano general más bajo (menos frente de mostrador); Raúl a la izquierda del
  teléfono (se ve colgar y levantar; la mano agarra el tubo arriba, no la boca); Q4 desde la punta del mostrador con los
  dos enteros, bolsa con manija de mano en mano y una sola etiqueta (la 3D se oculta cuando entra la grande); Q3 con los
  rótulos arriba (las tiras se ven); cierre con la cámara más atrás (la tarjeta no tapa la boca y la pantalla entra entera);
  "riiing" no pisa globos; parpadeos movidos fuera de las líneas habladas; panel y aviso llenos desde el primer cuadro;
  carrito sin pisarse; rótulos de la plata a 52-76 px.
- Portada nueva: fondo limpio de P4b (Pérez con la bandeja MARTÍNEZ de frente), `grande` "¿Martínez?", `chica` "Domingo,
  13:30.", sello PARRILLAS.

Guion: panel después de Q6 con "Domingo, 16:00."; chips 12:50 (P2), 13:30 (P3), 12:15 (Q1), 11:40 (Q2), 12:30 (Q3), 13:00
(Q4), 13:10 (Q6); rótulo Q3 "Sale justo para la hora de retiro"; "Listo ✓ · avisado"; "riiing" también en la 2ª llamada.

Sonido: r04 sin atempo (el STT oye "preguntale el segundo apellido"); f13 ×1,04 (oye "nombre hora y pagado"); r09 toma nueva
c (la única en que el STT oye "se lo llevó"; "Pérez" lo oye "peles": escuchar); adeclip en r05, f06, f15, f16; tono de
ocupado real CC0 (bsb-ocupado, BigSoundBank #1610, en fuentes.md); rings de 0,34-0,5 s; tubo con golpecitos en el vaivén;
toques con click-soft; cama más arriba en los huecos (P2i, Q2, Q6i-Q5); créditos de sonido en fuentes.md. Voz-resto mínimo
+19,9 LU; sin voz máximo -31,0; -14,1 LUFS, pico -2,5 dBFS.
Pasadas: snapshots completos renders/snap/r1b (cada 0,5) y r1c (desde 0,25), cortes en r1d / r1e, previas renders/prev/r1a-i.
Quedan: la mano del celular es de bloques simples; en Q1 Raúl queda medio cortado a la izquierda; el rótulo "Teléfono
descolgado" pisa una esquina del teléfono en P2; Luis (la tercera mano) queda tapado por Pérez en P3.

## Ronda 2 de corrección (arte r2, guion y sonido r2)
**45,90 s** · parte 1 0-20,35 · cartel 20,35-22,58 · parte 2 + cierre 22,58-45,90 = 23,32 s (50,8 %) · check 0 errores.
Beats que cambiaron: "Preguntale…" 4,54 (pausa 0,52 s desde el final de "¿También Martínez?") · P2 7,87 · P2i 8,59 · P3 9,54 ·
"¿Martínez?" 9,74 · manos 10,54 / 10,70 / 10,88 · "Yo soy Pérez…" 11,06 · entrega 13,30 · P4 13,60 (arranca con el tubo
llegando a la horquilla) · "¡Por fin!" ~14,2 · P4b ~16,95 · "Se lo llevó Pérez." ~17,73 · cartel 20,35 · Q1 22,58 · Q3 29,80
(tiras 30,64-31,39) · Q4 32,14 ("Pérez." 32,34, bolsa 33,36) · Q6 36,52 · "Mirá el celular." ~39,36 · Q5 40,96 · C 42,46.
- ALTA 1: Fabián baja la bandeja a la cadera antes de caminar; la entrega va a la altura de la cintura (30 fps 12,4-13,6: ya no
  cruza ninguna cara).
- ALTA 2: las 4 tiras caen en el medio de la parrilla (local x 0,28), la cámara de Q3 mira la parrilla de arriba con Raúl a
  la derecha; las tiras del "sábado" se esconden en la parte 2 (la parrilla espera las 4); rótulo y globo arriba.
- ALTA 3: Q4 con cámara nueva de costado (desde la pared de la derecha): Fabián desliza la bolsa parada por el mostrador con
  la mano en la manija (IK), Pérez la agarra de la manija y la baja al costado (cuelga de su mano); ningún antebrazo pasa
  por delante de la cara; Pérez se da vuelta 3/4 para "¿La mía, mía?"; sin parpadeo de Pérez en Q4; guía de la etiqueta
  sacada (queda la tarjeta grande).
- Medios: P3 más abierto (fov 82-76) con Fabián entero y Pérez que gira 3/4 a cámara mientras dice "Yo soy Pérez…" (cola a
  su cabeza; Luis serio); parpadeo de Fabián fuera de "¿Martínez?"; Raúl: la mano va al tubo por afuera de la mejilla y el
  plano P4 arranca con el tubo ya en la horquilla (30 fps 13,5-13,8 y 36,5-37,1 sin manos en la boca); P4c con la cara arriba
  y los rótulos de la plata abajo (1400 / 1730 px); celulares SIN mano (solo el celular con marco y sombra) y sin el puntito
  de cámara (la "mota"); P2 sin el brazo de Fabián y el rótulo por arriba de la horquilla.
- Bajos: tono de ocupado = 3 pitidos cortos del archivo real (bsb-ocupado-corto.wav, recortado de #1610); la servilleta 2
  entra deslizando con el cuelgue (sin mostrador pelado); pantalla de Q1 llena desde el corte; panel lleno al primer cuadro;
  plano general más abierto (fov 66: Raúl entero); tubo más cerca de la oreja; comentarios "13:20" actualizados; cama de los
  rótulos de la plata hasta el final con un pop en la segunda línea.
- Sonido: r09 = empalme "Se lo llevó" (toma c, 0-0,755 s) + "Pérez" (toma f, desde 0,72 s), crossfade 12-15 ms (procesar.sh lo
  arma). El STT sobre el empalme oye "sí lo llevo Pérez"; por mitades oye "se lo llevo" y "Pérez": ESCUCHAR. r04 con pausa
  ≥ 0,5. Voz-resto mínimo +12,3 LU; sin voz máximo -31,1; -14,1 LUFS, pico -2,5 dBFS.
- Pasadas: renders/snap/r2f (cada 0,5) y r2h (desde 0,25); 30 fps en renders/prev/r2c, r2d, r2g y renders/snap/r2g (P3, Q3,
  P4, Q4, Q6).
- Quedan: en Q4 la bolsa colgada queda en el borde de abajo a la izquierda después de "la una"; las tiras nuevas se ven
  rosadas (crudas: es correcto, recién puestas); Pérez en P3 sigue de 3/4 trasero antes de hablar.
