# vete-control · notas del constructor (corrida 17-12)

Base: copia de `reels/vete-guarderia` (gen.mjs, prev.mjs, prevcam.mjs, snap.sh, hojas.sh, pasada*.sh, cortes.sh,
medir*.py, paso10.sh, assets/ con personajes.js, perro.js, vendor, sfx, bgm, fonts). `assets/tres.js` es nuevo sobre los
utilitarios de guarderia (globos pegados a la cámara, insertos, Catmull-Rom, bocas por envolvente). Se sacó todo lo de
guarderia (caniles, pizarritas, gorro, fuegos, bolsa, Walter, Simón, cuaderno, teléfono de mostrador).

## Sets y objetos
- **Consultorio** (x = 0): el de `vete-historia` (mesa de acero con goma crema, mesada con pileta, azulejo verde, pared navy,
  puerta a la sala de espera, estante con frascos, póster, cartel VETERINARIA INÉS) + el **escritorio de Bruno** contra el
  fondo (tapa crema, cajonera navy) con un **cajón** que se abre (`CAJON`, Q4e) y el mate. La hoja de la puerta quedó
  abierta contra la pared derecha (rot 1,5) para no cruzarse con nadie. El cartel VETERINARIA INÉS solo se ve en el cierre
  (en los demás planos quedaba cortado arriba).
- **Cocina de Gerardo** (x = KX = 40): la de `vete-racion` (pared navy claro, damero, azulejo crema, alacena, heladera,
  ventana con luna, lámpara verde con luz cálida) con un **cajón** en la punta derecha de la mesada (`KCAJON`, Q2).
- Objetos nuevos: **otoscopio** (mango negro con estrías, cabeza crema, cono negro), **frasco de gotas** sin marca (blanco,
  gotero crema, etiqueta "COCO · OÍDO / 2 por día" con huella verde), **agenda de papel** en tabla con clip (textura que
  cambia con t: tachones de P1; en P4 "Coco · control" que se escribe y la cruz roja apagada), **birome** que va de la mano a
  la punta, **tablet de Bruno** (Q1: "Enviar indicaciones y control" → Enviado; Q4: "Controles · hoy"), **tablet en
  atril** del escritorio (el panel, parte 2), celular de Gerardo en la mesada (vibra, "¿Cómo sigue Coco?") y el de Inés a la
  oreja (Q3).
- Interfaz 2D (insertos): P1g la agenda a pantalla ("Vinieron: 0 de 6"), Q1i el WhatsApp genérico de "Veterinaria Inés"
  (indicación + control + [Reservar] [Otro horario] → "Control reservado ✓ · Jueves 3/12 · 10:00"), Q2i "¿Cómo sigue
  Coco?" [Bien] [Igual] [Peor] → "Bien" → respuesta, Q3i el panel "Controles · esta semana · 6" / "Para llamar: 2"
  (Pancho Peor + Llamar, Luna Sin reservar + Llamar). La veterinaria entra a la izquierda en navy; lo del dueño, a la
  derecha en crema.
- Contador de Q4c: tarjeta "Controles del mes: 6 → 20 de 22" (el número rueda y queda verde).
- **Coco** (`PERROS.coco`, escala 0,74). Se agregó `rasca` a `perro.js` (la pata de atrás derecha a la mejilla, función
  pura de t), pero de costado la caña recta se leía como un caño: se usa la **opción B del pedido**: se rasca la oreja con
  la **pata de adelante** (`pata` + `pataA` oscilando a 24 rad/s), la cabeza ladeada hacia la pata y los ojos
  entrecerrados, y **sacude la cabeza** (ladeo ±0,38 a 38 rad/s + orejas). `rasca` queda en perro.js sin uso.

## Comandos (desde reels/vete-control; todo lo que abre Chrome con `flock /tmp/hyperframes.lock`)
- Voces: `LINEAS=partes/lineas-gen.tsv TOMAS="a b" bash partes/reintentar.sh` (sin la 14: el narrador se reusa), medir
  UNA vez con `bash partes/medir-tomas.sh` (queda en `partes/rec/medidas.tsv`), armar con `bash partes/procesar.sh`
  (también corta `i11c` = "Aunque lo veas bien." desde 2,32 s de i11, para Q1, y copia el narrador de
  `reels/contable-papeles`).
- `node gen.mjs` (MEDIR=1 escribe stems; SINAUDIO=1 no rehace la mezcla; LIMPIO=1 sin capa plana ni burbujas;
  VER=cam:px,py,pz,mx,my,mz,fov fija la cámara).
- `python3 medir.py` · `python3 medir-sfx.py assets/audio/mezcla.wav assets/audio/stem-voz.wav`
- `flock /tmp/hyperframes.lock node prev.mjs "t1,t2" renders/prev/x` (3D + globos) · `prevcam.mjs "t@cam;t@cam"` ·
  `bash pasada-snap.sh <n> 0.5 0.25` (snapshots con HTML cada 0,5 s).
- Render: `flock /tmp/hyperframes.lock npx --yes hyperframes@0.8.206 render --workers 2 -o renders/vete-control.mp4`;
  después `paso10.sh` (hay que cambiarle IN/OUT a vete-control).

## Voces (Gemini; 2 tomas por línea, 4 en la 15; cada toma medida una vez)
i1 01-a · b2 02-a · i3 03-b · b4 04-b · i5 05-a · b6 06-b · g7 07-b · i8 08-a · g9 09-a · i10 10-a · i11 11-a (atempo 1,08) ·
g12 12-b · i13 13-a · b15 15-d · g16 16-b · i17 17-a · b18 18-a · b19 19-a · i20 20-b · g21 21-a · i22 22-b · narrador reusado.
Las elecciones salen del "oyó:" de `partes/rec/medidas.tsv` (07-a "orillo", 08-b "otas", 09-b "las bici", 11-b "vea",
12-a "venga", 15-a/b sin "ya": descartadas).

## Duración y estructura
DUR **56,0 s** · parte 1 0-25,09 · cartel 25,09-27,29 · parte 2 + cierre 27,29-56,03 = 28,7 s (**51 %**; 55 % con el
cartel). Más largo que el plan (43,4 s): las tomas reales son más largas y la parte 2 tiene cuatro momentos. Recortes ya
hechos: P1t (inserto de la agenda entre los "No vino.") sacado, P3 (agenda del mes) sacado y el rótulo de la plata pasó a
P4e (sobre Bruno después de la cruz), "Doctora," arranca sobre la entrada y el primer plano de Coco entra en "volvió", en Q1
se usa solo "Aunque lo veas bien." (i11c). Si hay que bajar más: Q2b (aire tras "Hasta el jueves"), Q4e (cajón), P1g.
Pausas sagradas: antes de "Se le veía." (P2e, Coco sacude y se rasca) 0,90 s; entre "Venís." y la cruz 0,55 s + el inserto
de la agenda 1,6 s.

## Sonido
Medidas (gen.mjs MEDIR=1): integrado -14,0 LUFS, pico -4,1 dBFS, máximo sin voz -32,5 LUFS (techo -31), voz sobre el
resto: mínimo 18,9 LU (ventanas pareadas; 14,3 con el criterio viejo), mediana 30,2 LU.
SFX: campanita y puerta (entra Gerardo, Q4), birome (tachones, escribe, cruz), rascado y orejas (k-cloth), k-plastico (el
frasco), whoosh, tick/pop (rótulos), stinger, click-soft (Enviar, Reservar, Bien, Llamar), vibra, notification, cero
(Reservado, el 20), cajón abre/cierra (BigSoundBank CC0, en fuentes.md), k-tono (llamada), ladrido corto, k-book_place
(la agenda al cajón). Música pizzicato con duck bajo cada voz; se agacha en la pausa de "Se le veía." y en "Venís.".

## Lo que se corrigió en cada pasada
- **Armado (prev.mjs / prevcam.mjs, 4 rondas de cámaras):** todos los primeros planos estaban pegados a las caras (fov 40 a
  0,7 m): se alejaron; el cuadro 0 cortaba a Inés: Inés pasa detrás de la mesa (IN_P) en P1 y Q4 y Bruno al lado del
  escritorio, cerca de la puerta (BR_P), para que entren los tres (mesa vacía, Inés, Bruno); el plano del frasco quedaba
  con Coco pegado a la cara de Inés: P4 es un plano de dos de frente; los planos de Inés en la mesa (P2f, P4c) tenían a
  Coco delante: cámara propia KI2; en P4d la mano de Bruno tapaba la agenda: cámara desde la izquierda, la mano queda
  abajo a la derecha de la punta, la birome va de la mano a la punta y la mano se aparta después de la cruz; Q1c y
  Q4b/Q4g atravesaban la cabeza de Gerardo: cámaras nuevas y Gerardo fuera de cuadro en los contraplanos de Bruno de Q4;
  Q4f (¿Pancho?) con Coco tapando a Inés: cámara KI3 desde la izquierda; el otoscopio quedaba metido en la mano: ahora
  apunta con lookAt a la oreja de Coco; Coco con la pata de atrás se leía como un caño: rascado con la pata de adelante.
- **Pasada de snapshots s1 (cada 0,5 s, con la capa HTML):** el globo "¿Coco?" quedaba debajo del título VETERINARIAS → globo
  fijo en y 480 con cola a Inés y el chip "Jueves, 10:00. Controles." abajo (y 1760, también en Q4); Inés en P1 con el
  otoscopio en el mentón → más abajo; los planos de dos (P2d, P4, Q1) cortaban a los dos → más abiertos; el cartel
  VETERINARIA INÉS cortado arriba → solo en el cierre; Q1i con media pantalla vacía → textos y botones más grandes; Q3 sin
  celular a la vista → el celular entre la mano y la oreja; Q4f tapada por Coco → KI3; cierre: las manos señalaban para
  abajo → brazos al costado.
- **Pasada de snapshots s2:** el título VETERINARIAS tapaba el globo "No vino." de Bruno (t 1,0) → el título sale antes
  (termina en T.p1b + 0,05); los planos de dos todavía cortaban las caras → KD y KF más lejos (3,3-3,6 m). Verificado con prev
  (a5).
- `check --json`: 0 errores (3 avisos de siempre: capa3d anidada y dos escenas que terminan 0,1 s después del final).
- **Render de prueba** `renders/vete-control.mp4` (56,07 s, 1682 cuadros, `--workers 2`, con el candado): **30 min**
  (capture 29m55s, SwiftShader). Hoja del MP4 (`renders/hoja-mp4.png`) mirada.
- **Después del render** (NO está en el MP4 de prueba): Q4f "¿Pancho?" (46,29-47,03) se veía a Inés de espaldas → KI3 es
  ahora un push-in frontal a Inés, Coco y la mesa (prev a6). Hay que re-renderizar.

## Pendientes / riesgos para la revisión
- Coco se rasca con la pata de ADELANTE (opción B del pedido) y sacude la cabeza; la de atrás no se lee bien en este
  estilo (`rasca` quedó en perro.js sin uso).
- 56 s: más largo que el plan (43 s). Si el revisor pide bajar: Q2b, Q4e, P1g.
- P4d: la mano de Bruno tapa parte de "Coco · control" mientras escribe; la cruz se ve completa ~0,25 s antes de P4e.
- P4e (el encogimiento de hombros) es un plano medio: el gesto se ve chico.
- Los cortes cuadro por cuadro (`cortes.sh`) no se corrieron (cortes.sh todavía lista los T de guarderia: hay que
  actualizarlo). El MP4 no pasó por `paso10.sh` (IN/OUT ya apuntan a vete-control).
- Portada: `portada.json` tiene t 7,6 (estimado del plan); el mejor cuadro limpio con los tres y Coco en la mesa está en
  t ≈ 9,6-12,3 (P2d, plano de dos). Falta el fondo limpio (LIMPIO=1 + prev FULL=1).
- Las tomas cortas (i1 "coco", b18 "llegó") el STT las oyó bien; no se escucharon una por una. Las voces de Gemini salen
  con picos a 0 dBFS (la cadena de voz las comprime y limita).

## Corrección ronda 1 (guion) · 17-12
Sobre `revision-guion-r1.md`. Sin voces nuevas ni Speech-to-Text (se reusan las tomas medidas).
- **Duración nueva: 53,67 s** (antes 56,03) · parte 1 0-25,40 · cartel 25,40-27,60 · parte 2 + cierre 27,60-53,67 =
  26,07 s (**50,7 %** sin contar el cartel). No llega a 52: el rubro más largo (+0,6) y la plata legible en P1g (+1,2)
  cuestan 1,8 s que los recortes no compensan del todo sin tocar lo sagrado.
- **ALTA 1 portada:** `portada.json` con `t` en el plano de dos de P2d (Inés, Gerardo y Coco en la mesa) y
  `portada-src/fondo-limpio.png` sacado con `LIMPIO=1 node gen.mjs` + `FULL=1 node prev.mjs` (capa 3D sola, 1080x1920, sin
  globos ni capa HTML). `portada.png` se genera después del render (portada.mjs pide el mp4 final).
- **MEDIA 2 rubro:** "No vino." (b2) se demora 0,6 s (pausa de 0,7 s después de "¿Coco?"); VETERINARIAS queda entero hasta
  1,36 s y sale (0,18 s) a 1,54 s, antes del globo.
- **MEDIA 3 plata:** el rótulo pasa a P1g, arriba de la agenda (y 215, sobre el celular-inserto que arranca en y 410):
  "Este mes: 22 controles" / "vinieron 6" / "16 × $ 900 = $ 14.400" (rojo apagado), de 6,59 a 8,44 (1,85 s); "Vinieron: 0
  de 6" abajo desde 6,39. P1g dura 2,35 s. P4e queda solo con el encogimiento de hombros (0,9 s, hombros a +0,15).
- **MEDIA 4 recortes:** Q1 sin "Aunque lo veas bien." (i11c) ni el plano Q1b: el plano de dos con el chip "Jueves 26/11,
  18:00. Consulta.", el frasco pasa de mano y Gerardo pregunta a +0,35 s del iris (−1,35 s); Q4e (el cajón) sacado, de "Se le
  veía." (Q4d) al cierre con 0,2 s de aire (−0,58 s); Q2 entra 0,35 s más tarde (el cajón abre en el corte, vibra a +0,35,
  inserto a +0,65) y Q1i 0,15 s más corto (2,3 s; "Control reservado ✓" sigue 1,0 s); pausa antes de "Se le veía." 0,70 s
  (antes 0,90); "Doctora," a +0,2 s de la entrada de P2 (antes +0,4); contador y "Ahora sí" de Q4c 0,12 s antes. Sin tocar:
  la regla de tres, "Venís." + 0,55 s + la cruz, Q3, "¿Pancho?" / "Vino el lunes.".
- **BAJA 5:** contador "Vinieron a control: 6 → 20 de 22". **BAJA 7:** `guion.txt` reescrito con lo que dice y muestra el
  reel y los tiempos nuevos. **BAJA 10:** "Simón" → "Kira" en la agenda.
- Sonido: sacados la voz i11c, el k-book_place y el cajón que cierra de Q4e; tic + pop al entrar el rótulo de la plata en P1g
  (y un tic a +0,3). Mezcla regenerada (`MEDIR=1 node gen.mjs`): integrado **-14,0 LUFS**, pico -4,1 dBFS, sin clipping,
  máximo sin voz -32,6 LUFS (techo -31), voz sobre el resto por tramos de 0,5 s: **mínimo 16,4 LU** (ventanas pareadas;
  13,1 con el criterio viejo), mediana 29,6 LU.
- `cortes.sh`: la lista de cortes de este reel (32 cortes, 11 hojas; temporal con mktemp). `paso10.sh`: IN/OUT por variable
  (por defecto renders/vete-control*.mp4) y avisa si falta el render; probado con un mp4 de prueba de 53,67 s: sale
  -14,0 LUFS, lineal, 53,667 s.
- Verificado: `check --json` 0 errores (avisos de siempre: craft 7, runtime 7, lint 3, layout 1). Snapshots con la capa HTML
  (`renders/snap/r1a`, `renders/snap/r1b`, 42 cuadros en las escenas tocadas): VETERINARIAS entero a 1,2 y 1,45 s sin globo
  encima, "No vino." a 1,6; P1g con la agenda (Kira), "Vinieron: 0 de 6" abajo y la plata arriba sin pisarse; P2 chip +
  "Doctora…"; "Se le veía." tras la pausa; P4e solo hombros; Q1 desde el iris con chip, frasco y "¿Y si se le ve bien, no
  vengo?" en el plano de dos; Q1i/Q2/Q2i; contador "Vinieron a control: 20 de 22" entra en la tarjeta; Q4d → cierre sin
  cajón. Nada cortado ni vacío. Para el revisor de arte: en Q2 (33,3-33,6) la mano izquierda de Gerardo pasa cerca de la
  cabeza de Coco al abrir el cajón (ya estaba; ahora el plano entra con el cajón abriéndose).
- Falta (coordinador): render, `paso10.sh`, `node herramientas/portada.mjs vete-control` (con el mp4 final).

## Corrección ronda 1 (arte y sonido) · 17-12
Sobre `revision-arte-r1.md` y `revision-sonido-r1.md`. Sin voces nuevas ni Speech-to-Text. **DUR 53,17 s** · parte 1 0-25,40 ·
cartel 25,40-27,60 · parte 2 + cierre 27,60-53,17 = 25,57 s (**50,2 %** sin el cartel). Cierre 49,56-53,17 = **3,6 s**.
- **ALTA 1 (entrada de Gerardo):** Bruno no está en P2, P2c-P2f ni P4-P4c (salto de "Tres semanas después."; reaparece en
  P4d en el escritorio). Gerardo entra solo y el globo "Doctora…" apunta a él.
- **ALTA 2 (Q4c):** en Q4 Coco está 0,21 m más cerca de Inés (x -0,15) e Inés en (-0,64, -0,42) de perfil hacia él; la mano
  va al lado de la oreja de Coco (local -0,13, 0,1) y el otoscopio la apunta: ojo de Inés → otoscopio → oreja (como se usa
  de verdad); cámara KQ4C nueva del lado de Coco, más abierta (Coco entero). Inés no alcanza más lejos: la cabeza es enorme
  y el brazo corto (medido con `__tresDbg`).
- **Medios de arte:** P2c: Coco más abajo (KCO) y el globo a y 190, Gerardo fuera de los primeros planos de Coco (P2c,
  P2e). Rascado: `perro.js` acepta `pataCab` (punto en el espacio de la cabeza): la pata de adelante llega a la base de la
  oreja derecha y la cabeza se ladea HACIA la pata. Inés 3/4 de frente al hablar: KI (P1c, P1e) y KI2 (P2f, P4c) nuevas.
  Cejas de Inés 0,035 más abajo y `alto` ≤ 0,1 (quedan bajo el flequillo). Gerardo 3/4 de frente en P4b y Q4d (KGE
  nueva, más alta) y Bruno fuera de esos planos; en P4 Coco se echa en la mesa (no le tapa la cara a Gerardo). Q1: Bruno
  detrás de la mesa entre Inés y Coco (BR_Q1 -0,25, -1,35), con la cara libre y la tablet; Q1c de frente a Bruno sin
  Gerardo ni Inés (y el frasco solo se dibuja si quien lo tiene está en cuadro). KD/KF más abiertos (fov 50): Gerardo entero en los planos de
  mesa; Q4f sin Gerardo (quedaba media cara) y con la cámara de "¿Pancho?" de P1c (Inés de frente; con KI3 quedaba de espaldas).
  P2: el chip "Tres semanas después." abajo (el globo de Gerardo lo pisaba arriba). Q2: Coco 0,22 m más lejos del cajón (la mano ya no le pega en el hocico).
  Celulares de Q1i/Q2i 1180 de alto (antes 1420), textos de Q2i más grandes, "Bien" y la respuesta 0,15-0,17 s antes.
- **Sonido / ritmo:** P4 se corta en el pase del frasco (`T.pase` 17,41): P4b arranca por encima del hombro, ve a Gerardo
  recibir el frasco y empuja hasta su 3/4 (4,3 s con la cámara en movimiento); `k-plastico` en el pase (17,71). Q3b 3,02 s
  (aire después de "Traelo hoy." 0,15). Cierre: "Comentá CONTROL" a +0,03 del corte y 0,08 s de cola (3,6 s).
- **Bajos:** horas del chat a 50 px; Q4 (KQ4) con Inés entera; P4d la mano más abajo y la escritura más rápida (la cruz
  queda terminada ~0,45 s antes de P4e); P4e de frente a Bruno, más cerca, encogimiento más amplio.
- Mezcla (`MEDIR=1 node gen.mjs`): -14,0 LUFS, pico -4,1 dBFS, sin voz máx. -32,6 LUFS, voz sobre el resto mín. 16,4 LU
  (mediana 29,7). `check --json`: 0 errores. `prev.mjs` acepta `CK='{"KD":[...]}'` para probar cámaras sin tocar tres.js.
- Snapshots con capa HTML mirados: `renders/snap/r2a`-`r2g` (~75 cuadros en cada plano tocado y alrededor de sus cortes).
  Queda: el inserto Q2i antes de tocar "Bien" (0,55 s) con media pantalla libre; P4b es un plano de 4,3 s pero con la
  cámara viajando (por encima del hombro → 3/4 de Gerardo).

## Corrección ronda 2 · 17-12
Sobre `revision-arte-r2.md` (y `revision-sonido-guion-r2.md`, solo bajos). Sin voces nuevas ni STT; duración igual (53,17 s,
solución 50,2 %). Verificado con cuadros 3D reales a 1080x1920 (`FULL=1 node prev.mjs`, `renders/prev/c1`-`c8`): cada plano
tocado y ±0,1 s de sus cortes; más snapshots con la capa HTML (`renders/snap/r3a`).
- **N1 (Q4c):** se deja de forzar el brazo a la oreja. Inés 3/4 de frente con la cara entera, 0,13 m más lejos (x -0,68,
  giro 1,05), la mano derecha apoyada en el costado/lomo de Coco y el otoscopio bajado y visible en la izquierda, a la
  altura del pecho; cámara KQ4C nueva del lado de Coco (0,75, 1,45, 1,25), plano más abierto. Se lee "terminó de
  revisarlo, está bien". Nada atraviesa nada (recorte a resolución completa mirado).
- **N2 (Q4 "¿Coco?"):** Coco vuelve al centro de la mesa (ya no tapa a Inés); Bruno en (1,78, -1,7), separado de
  Gerardo; KQ4 un poco más a la derecha y atrás.
- **N3 (Q4f "¿Pancho?"):** cámara propia de frente a Inés y Coco fuera del plano (no queda la masa blanca cortada).
- **Bajos:** N5: en P4 Coco echado 0,2 m hacia Inés, el frasco de Gerardo más bajo, P4b apunta más a la derecha (sin Coco
  pegado a la mano ni frasco-cuerno) y el SFX del frasco a T.pase + 0,6; P4c ("Venís.") reencuadrado como plano de Inés
  con Coco echado entero al lado. N4: Coco fuera de Q1c. N6: la cara de Coco ya no asoma en el plano de Gerardo (P4b, Q4d:
  en Q4c/Q4d Coco 0,14 m hacia Inés). N7: la sacudida arranca en 0,12 s (no en 0,05) y con menos amplitud: las orejas no
  saltan.
- `guion.txt` (tiempos de r1, P4 con el corte en el pase, Q4c nuevo) y `fuentes.md` (pata de adelante, "Vinieron a
  control") actualizados.
- Mezcla regenerada: -14,0 LUFS, pico -4,1 dBFS, sin voz máx. -32,6 LUFS, voz sobre el resto mín. 16,4 LU (mediana 29,7).
  `check --json`: 0 errores.

## Corrección ronda 3 (coordinador)
- R3-1 (media): el globo "Ahora sí. Está bien." de Q4c pasa de `fijo` centrado (se leía como que hablaba Coco) a `habla(GL.i20, ines, …)`, con cola a Inés.
- R3-2 (baja): KQ4C más a la izquierda y más abierta ([0.55, 1.5, 1.45, -0.35, 1.2, -0.45, 48]): la cara de Inés entera y la cola del globo apuntándole. Verificado con prev FULL en 46,4 y 47,2 (renders/prev/k2).
- R3-3/4/5 (bajos) quedan.
