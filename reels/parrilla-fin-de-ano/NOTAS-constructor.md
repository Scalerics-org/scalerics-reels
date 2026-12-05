# parrilla-fin-de-ano · notas del constructor (05-12)

Proyecto con la forma de parrilla-comanda: todo sale de `node gen.mjs` (assets/tiempos3d.js, compositions/*.html,
index.html, assets/audio/mezcla.wav). La escena 3D entera está en `assets/tres.js`: el set de la parrilla de Raúl
(parrilla, brasero, campana, mostrador, estante de botellas, puerta con campanita, lámparas, mesas chicas) con el salón
alargado (pared del frente en z = 9) y todo lo nuevo de este reel. `assets/personajes.js` = el de parrilla-comanda +
`ELENCO.leandro` (nuevo: pelo castaño corto, barba de dos días, saco gris abierto, camisa crema; la credencial con cinta
verde apagado y tarjeta lisa la pone tres.js).

## Comandos (desde reels/parrilla-fin-de-ano)
```
TOMAS="a b c" bash partes/reintentar.sh   # tomas Gemini (partes/lineas.tsv)
bash partes/medir-tomas.sh                # recorta silencios a partes/rec/ y mide duración + "oyó:"
bash partes/procesar.sh                   # assets/voice/ desde las tomas elegidas (compresión de silencios + atempo)
node gen.mjs                              # todo; SINAUDIO=1 no rehace la mezcla; MEDIR=1 stems; LIMPIO=1 / VER=portada
python3 medir.py                          # voz contra resto por tramos de 0,5 s (después de MEDIR=1 node gen.mjs)
python3 medir-sfx.py assets/audio/mezcla.wav assets/audio/stem-voz.wav   # tramos sin voz
bash pv.sh "t1,t2" nombre                 # solo la capa 3D (con el candado); prev.mjs acepta "t|cam;t|cam"
./snap.sh "t1,t2,…" nombre                # snapshots con el candado
flock /tmp/hyperframes.lock npx --yes hyperframes@0.8.206 check --json
flock /tmp/hyperframes.lock npx --yes hyperframes@0.8.206 render --workers 2 -o renders/parrilla-fin-de-ano.mp4
bash paso10.sh                            # → renders/parrilla-fin-de-ano-final.mp4
```
Portada: `VER=portada LIMPIO=1 SINAUDIO=1 node gen.mjs && FULL=1 flock /tmp/hyperframes.lock node prev.mjs 14.5 renders/prev/por`
→ `portada-src/fondo-limpio.png`; después `SINAUDIO=1 node gen.mjs` y, desde la raíz,
`flock /tmp/hyperframes.lock node herramientas/portada.mjs parrilla-fin-de-ano` (pide el mp4 final).

## Recorte contra el guion aprobado (por las voces reales)
Con las tomas de Gemini (más lentas que lo estimado: "Somos de confianza" 2,0 s en vez de 1,3; "Raúl, la cena…" 2,6
en vez de 2,4…) el guion entero daba **58,3 s** con la parte 2 en 45 %. Para quedar cerca de lo que Juan tolera y con la
solución en la mitad o más:
- Afuera **"¡Raúl! ¡Somos de confianza!"** (el plan ya lo daba como recorte posible): después de "¿Y la seña?" Raúl
  escribe el 30 sin contestar y el rótulo "Seña: no" deja el dolor.
- Afuera **el bloque P5** (la puerta a las 0:40, "Poné dieciocho." y el 40 tachado): era el remate del remate; con él la
  parte 1 no bajaba de 26 s. Q5 se sostiene sola ("¡El año que viene, cuarenta! Después te confirmo." / "Ya te llegó el
  link.") y el remate de la parte 1 pasa a ser "Muchos eran el lunes." + los rótulos de plata.
- P2 en un solo plano (chat + cajón) y el chat de Leandro arriba del plano de la pizarra (P3), sin insertos aparte.
- Voces de Leandro con atempo 1,12-1,2 (personaje rápido) y Raúl 1,05-1,1 en las largas.
Resultado: **50,37 s**, parte 2 + cierre 26,0 s (52 %).

## Tiempos (50,37 s)
P1 0-3,54 (Leandro: "Raúl, la cena…" / "Después te confirmo.") · P1b 3,54 ("¿Y la seña?") · P1d 4,50 (la pizarra:
SÁB 19 / FIN DE AÑO / 30, "Seña: no") · P2 5,95 (chat de los dos grupos, el cajón cae 7,0) · P3 8,60 (jueves: chat de
Leandro, Fabián borra el 30, "¿Cuántos son?" 9,9) · P3b 10,56 ("Entre veintiocho y vegetarianos.") · P4 12,85 (la mesa
larga, contador 13,1-14,2 hasta 18, rótulo 30/18) · P4b 15,36 ("¿Hacés precio?") · P4c 17,60 (la pausa: las 12 sillas
vacías) · P4d 18,35 ("Muchos eran el lunes.", rótulos 20,03 y 20,43) · cartel 21,68-24,38 · Q1 24,38 (el mismo audio) ·
Q1i 27,15 (el link, Pagar seña 28,40, "Seña paga" 28,60) · Q1c 29,69 ("Confirma cada uno.") · Q2 31,07 (la tablet) · Q2b
32,52 (pizarra: "¿Cuántos son?" / "Dieciocho. Tres vegetarianos.", 18 · 3 VEG.) · Q3 35,45 (Grupos de diciembre) · Q4
38,45 (mesas 18 · 8 · 4 llenas, "¡Somos dieciocho!") · Q4b 40,46 ("Ya sé.") · Q5 41,86 (la puerta) · Q5b 44,40 ("Ya te llegó
el link.") · Q5c 45,72 (el aviso en el celular de Leandro) · C 47,12 ("Comentá GRUPOS…", tarjeta desde "grupos").

## Objetos nuevos
Mesa larga en tres tramos (A: 18 lugares, B: 8, C: 4; en Q4 B y C se corren 0,34 / 0,68 m y quedan tres mesas), 30
sillas, 30 cubiertos (plato, tenedor, cuchillo, copa), paneras y sifones; 29 comensales (crearComensal a escala 0,8, cada
uno fusionado) que se sientan de a uno en P4 (bajan 0,22 m desde el pasillo); cajón de carnicería de listones con papel de
estraza y 6 tiras crudas; pizarra de tiza dibujada a mano por estado (ponerPizarra: escribe renglón por renglón, la mancha
del trapo, "18 / 3 VEG."); tiza en la mano de Raúl y de Fabián, trapo en la mano de Fabián cuando borra; credencial de
Leandro; tablet de Raúl en el mostrador (parte 2); celular de Raúl (mostrador, pizarra, mano) y de Leandro (Q5c, vibra).
Insertos: celular de Leandro (Q1i) y tablet (Q2, Q3). Tarjetas: chats (P2, P3), contador (P4), aviso (Q5c).
De día (lunes, jueves): lámparas apagadas, luz de la calle, fuego y humo apagados, sillas arriba de las mesas chicas, la
mesa larga no está. De noche: todo encendido y la mesa larga puesta.

## Mezcla
TECHO por efecto -43,5 (antes del bus +6 y la ganancia a -14), cama -44, ambientes en loop -48 (como parrilla-comanda).
Contador de P4: tics a -51 (18 en 1,1 s se suman). Medido: voz-resto mínimo +6,3 LU (35,5 s, el final de "Dieciocho…"
contra el aviso de Q3; el resto ≥ +9); tramos sin voz máximo -31,0. La música se va antes de "Muchos eran el lunes." y
vuelve con los rótulos.

## Pasadas propias
- r0 (prev 3D): primeros planos demasiado cerca (fov 34 a 1,4 m: la cara llenaba todo) → cámara a 1,95 m. P1: la cabeza
  de Leandro tapaba a Raúl → Raúl a x -0,12, Leandro a 0,8 y cámara desde la izquierda. P4b: la cámara estaba en el lugar de
  Raúl y quedaba adentro de la cabeza de Leandro; después, desde la derecha, Leandro tapaba a Raúl → cámara alta desde el
  pasillo (0,32, 2,0, 0,95). P4c: el paneo por encima del hombro mostraba nucas de comensales y no las sillas vacías → plano
  propio de las 12 sillas con cubiertos y los 18 al fondo. P4 general: la mesa a la izquierda, mucho piso vacío y la lámpara
  del medio tapando la parrilla → cámara alta centrada y sin lámpara sobre la cabecera. Q5: Leandro y Fabián cortados →
  cámara más atrás. Tablet movida a la derecha del mostrador (tapaba a Raúl en los primeros planos).
- p1 (snapshots compuestos, 41 cuadros): el globo "¿Y la seña?" chocaba con la caja PARRILLAS → PARRILLAS solo en P1 y chip
  "Lunes 7, 11:00." de P1b a P2. Q1i: "Sábado 19 reservado" se salía del recuadro y "Seña paga" tapaba "$ 9.000" → panel
  más chico debajo. Q3: "número final: 18" se cortaba a la derecha → 37 px. Q2b: Raúl y Fabián cortados en los bordes y el
  globo de Raúl sobre su cabeza → cámara más atrás y globo más arriba. Chat de Leandro (P3) abajo, para no tapar la pizarra.
- check: 0 errores (avisos: capa3d con canvas adentro, GPU stall de SwiftShader, "nada cambia" de la capa HTML: la 3D sí
  se mueve).

## Render r0 (05-12)
1 render, 2172 s (~36 min, 1511 cuadros, 2 workers, SwiftShader, con la otra construcción corriendo en paralelo). paso10 →
`renders/parrilla-fin-de-ano-final.mp4` 50,37 s, -14,0 LUFS, pico -2,2 dBFS. `check --json`: ok, 0 errores.
- Segunda pasada propia sobre el MP4 final (hoja a 2 fps, 101 cuadros): sin cortes vacíos, textos cortados ni personajes
  que se crucen; el contador llega a 18 y queda en crema, la pizarra cambia por plano (RESERVAS / SÁB 19 · FIN DE AÑO · 30 →
  mancha → limpia en Q1 → 18 · 3 VEG. en Q2b y Q5). Falta la revisión cuadro por cuadro a 30 fps alrededor de cada corte
  (para los revisores).
- Portada: `portada.png` desde `portada-src/fondo-limpio.png` (t 14,5, CAM_PORTADA: la mesa larga desde el costado de la
  punta, los 18 apretados al fondo, Raúl en la parrilla) · "Reservaron 30. Vinieron 18." (con espacios duros: dos renglones)
  / "¿Hacés precio?" / PARRILLAS. Todo entre y 285 y 1635.
- Pendiente de escuchar: v15 "Ya sé." (el STT oye "siase" en las tres tomas) y v17 "Comentá" (el STT no marca el acento).

## Corrección r1 (revisiones de arte, sonido y guion r1)
48,30 s · parte 1 0-20,43 · cartel 20,43-23,13 · parte 2 23,13-45,06 · cierre 45,06-48,30. Parte 2 + cierre = 25,2 s (52 %).
Tiempos: P1b 3,54 · P1d 4,50 · P2 5,95 (cae 6,95) · P3 8,15 ("¿Cuántos son?" 9,25) · P3b 9,91 · P4 12,20 · P4b 14,36 · P4c 16,60 ·
P4d 17,35 ("Muchos…" 17,47; rótulos 19,03) · Q1 23,13 · Q1i 24,63 · Q1c 28,40 · Q2 29,78 · Q2b 31,23 · Q3 33,83 · Q4 36,48 ·
Q4b 38,49 ("Ya sé." 38,79) · Q5 40,00 · Q5b 42,54 · Q5c 43,86 · C 45,06 (tarjeta desde "grupos" 45,44).
- **ALTA comensales (P4, P4c, Q4, portada):** escala 0,8 → 0,72 y lugares cada 0,52 m (antes 0,46: las orejas de uno
  entraban en la cabeza del otro); cara mínima (cejas y boca) en todos. P4c desde arriba en diagonal (3/4 alto): las cabezas
  ya no se alinean. Q4: los tramos B y C se separan 1,1 y 2,2 m (antes 0,34 / 0,68) y la cámara va alta y por detrás de la
  mesa de 4: se ven las tres mesas con el piso entre medio y Leandro parado entre la suya y la de 8; rótulo "30 cubiertos ·
  30 personas ✓ / Leandro 18 · grupo de 8 · grupo de 4" abajo, sin cabezas cortadas. Salón alargado a z = 12.
- **Portada:** fondo nuevo (CAM_PORTADA, t 14,0), alto y en diagonal desde el lado de la punta vacía: los 18 arriba a la
  izquierda y las 12 sillas vacías con sus platos en el medio del cuadro, por encima del texto (desde la punta, en eje, las
  sillas vacías quedaban siempre debajo del texto).
- **Duración:** recortes de aire de la tabla M1 (P2→P3 0,85, "¿Cuántos son?" a +1,1, P4b a +0,9, P1 a +1,0, Q3 2,65, Q5c
  1,2), sin repetir "¿Cuántos son?" en Q2b (opción a), Q1 entra al celular a mitad de "Somos treinta." (el resto de la
  frase va en un globo con cabecera "Leandro" sobre el inserto), "Ya sé." con 0,3 s de aire después del corte (B5).
- **Voces:** "Ya sé." = toma c (/ʃ/ audible, entonación llana). "Dieciocho. Tres vegetarianos.": 0,17 s más de silencio en el
  valle de 0,72 s (queda ~0,25 s). Notificación del link -35 (se oye debajo de Leandro) y tiza de "18 / 3 VEG." -37 con el
  último trazo después de la voz.
- **Pizarra:** sin los rectángulos claros de fondo. **Q3:** pastillas de los grupos 31 px y "30 lugares vendidos" 40 px con
  margen; el panel arranca con el aviso ya entrando (0,08 s). **Q1i:** "$ 1.500 por persona" 50 px, "Sábado 19 reservado" en
  una línea de 40 px dentro del recuadro, globos 40 px más abajo (no tocan el chip). **"Confirma cada uno."** en dos líneas.
- **Leandro:** pelo "texturado" (ya no casquete); el saco puesto también en Q5 (el colgado se leía como una placa).
  Las astillas del cuello de Leandro y de los hombros del chaleco de Fabián no las encontré en los cuadros nuevos a esta
  escala; no se tocó la geometría del módulo.
- **Chip** "Sábado, 0:40." → "Sábado, 23:50."; los chips entran sin el scaleY (ya no hay cuadro aplastado). **Rótulo** de Q4b:
  "Asado: 7,5 kg · sobró 0 ✓". Rótulo de P2 "Le dijo que no a 2 grupos" entra después de "Lleno, disculpá".
- **Primeros planos:** sin la tablet en Q1c, Q4b y Q5b; el celular de Raúl muestra "Cena 2027 · Enviar link" en la parte 2 y
  un chat en la parte 1. **Q4b** detrás de la parrilla, cámara a la altura de los ojos, la pinza y las tiras en cuadro.
- **P2:** arranca encima del celular de Raúl (pantalla de chat) y se abre hasta el cajón; el chat queda hasta que el cajón
  aterriza (sin cuadros vacíos). **P4:** el rótulo "30 cubiertos / 18 personas" a la derecha, sin tapar los platos vacíos.
- **Tiza** más grande y en la palma; **trapo** más grande delante del puño. P1 con Leandro más adentro del cuadro y el globo
  más arriba. Q2: la tablet 140 px más arriba. Q5: Fabián separado de Leandro.
- Mezcla: tics de P2 / Q2, aviso y pop de Q3 y chips de Q2b / Q3 más bajos; cama de música -45,5. Voz-resto mínimo +6,4 LU
  (31,0 s, el arranque de "Dieciocho…" contra el chip); tramos sin voz máximo -31,2. check: 0 errores.
- No resuelto: iris del cartel (primer cuadro oscuro, BAJA), párpados de Raúl en los primeros planos (módulo), mancha verde
  en el borde del cierre (no la encontré en los snapshots), risa de Fabián en Q5c (opcional, no hay toma), `chica` de la
  portada queda "Reservaron 30. Vinieron 18." (la pidió el coordinador).
- Render r1: 1820 s (~30 min, 1449 cuadros). Final 48,32 s, -14,0 LUFS, pico -2,2 dBFS, tramos sin voz máx -31,2 (sobre el
  mp4). Segunda pasada propia sobre el MP4 (hoja a 2 fps, 97 cuadros): sin defectos nuevos a la vista; las tres mesas de Q4
  y la pausa de P4c se leen; falta la revisión a 30 fps en los cortes (revisores).

## Corrección r2 (arte r2 y sonido-guion r2)
48,57 s · parte 1 0-20,43 · cartel 20,43-23,13 · parte 2 23,13-45,35 · cierre 45,35-48,57 (parte 2 + cierre 25,4 s, 52 %).
Q1i 24,63 ("Te mando el link." 26,10, link + noti 26,65) · Q1c 28,69 · Q2 30,07 · Q2b 31,52 · Q3 34,12 · Q4 36,77 · Q4b 38,78 ·
Q5 40,29 · Q5b 42,83 · Q5c 44,15 · C 45,35. La parte 1 no cambió.
- N1 · P4c: la cámara estaba en y = 3,1, por encima del techo (ALTO = 3): la placa marrón era el techo y las vigas. Ahora va a
  y = 2,6, debajo de las vigas, en la misma diagonal.
- N2 · P4: cámara corrida al costado (x 1,9, alta): la fila de la izquierda se ve de frente con las caras; ya no son columnas
  de pelo.
- N3 · Q1c y Q5b: primer plano nuevo (CU2) un 15 % más abierto y centrado; los dos ojos y las cejas adentro.
- M-n1: el rótulo "Le dijo que no a 2 grupos (14 personas)" sigue, abajo, en el plano del cajón hasta el corte (1,25 s, junto
  con "Asado para 30: 15 kg").
- M-n2 / B-n1: "Te mando el link." entra 0,25 s después de "Somos treinta."; el chat del celular arranca vacío y el mensaje
  aparece con la voz; la tarjeta del link y la notificación en T.v11 + 0,55 (después de "link"); "Pagar seña" 0,75 s después.
- N4: globo de "¡Somos dieciocho!" más arriba (no corta a Raúl al fondo). N6: chip "Lunes 7, 11:00." desde el iris (0,3 s antes)
  y chip "Miércoles 16." en Q2. N7: el celular de Raúl dice "Cena fin de año" en Q1c y "Cena 2027" recién en Q5b. N10: el
  cierre con la cámara corrida a la izquierda (la franja verde del mostrador queda afuera). N11: globos de P1 y Q5 más arriba
  (la cola ya no se clava en el pelo) y el de Q5 más chico (54 px), dentro del margen.
- N9 portada: zoom 1,12 con foco 12 % (menos navy arriba), sello PARRILLAS sobre la mesa (y 880), sin tapar cabezas, y `grande`
  a escala 1,08 (más grande que la `chica`, que sigue "Reservaron 30. Vinieron 18.").
- No hecho: astillas de cuello / chaleco y párpados (geometría del módulo de personajes, no se tocó), tiza en el cuadro 0
  (sigue chica), N8 (el celular 3D de P2 queda chico; la información va en la tarjeta), risa de Fabián (sin toma), cierre de
  3,2 s.
- Mezcla: voz-resto mínimo +20,1 LU; tramos sin voz máximo -31,2. check: 0 errores.
- Render r2: 2008 s (~33 min, 1457 cuadros). Final 48,58 s, -14,0 LUFS, pico -2,2 dBFS, tramos sin voz máx -31,2 (sobre el mp4).
  Revisión propia sobre el MP4: P2 y P4 a 5 fps, P4c a 30 fps, Q1i a 4 fps, Q1c y Q5b a 8 fps, cierre a 4 fps, más cuadros
  completos de P4c y del borde del cierre. P4c sin placa de techo, la franja verde del cierre ya no asoma, chat de Q1i vacío
  hasta "Te mando el link.". Queda: la tarjeta "Mensajes · Raúl" de P2 arranca vacía 1-2 cuadros (como antes) y en P4c asoma
  un filete verde de 1-2 px en la esquina de arriba a la derecha.

## Retoque r3 (arte r3, M-r3-1)
48,70 s · parte 1 0-20,55 · cartel 20,55-23,25 · parte 2 23,25-45,47 · cierre 45,47-48,70 (desde P4b todo +0,12 s).
- Q1i: el chat ya no está vacío. "Raúl, somos 30" (el mensaje que mandó Leandro, verde a la derecha) está desde el primer
  cuadro del celular, "Después te confirmo…" entra 0,5 s después (con la voz), y después "Te mando el link" de Raúl y la
  tarjeta del link como en r2 (todo más abajo en la pantalla).
- P4: el rótulo "30 cubiertos / 18 personas" entra cuando el contador ya marca 18 (T.rot30 = fin de la cuenta + 0,02).
- Mezcla: con el corrimiento, el pop del aviso de Q5c y la vibración quedaban pegados al final de "Ya te llegó el link." →
  pop -46, vibración -41, notificación -42. Voz-resto mínimo +6,8 LU.
- No hecho: el filete verde de P4c (1-2 px en la esquina; no se tocó el plano).
- Render r3: 1864 s (~31 min). Final 48,70 s, -14,0 LUFS, pico -2,7 dBFS, tramos sin voz máximo -31,0 (sobre el mp4).
  Revisado a 30 fps en el MP4: 24,5-27,5 (Q1i) y 12,2-14,4 (P4).
