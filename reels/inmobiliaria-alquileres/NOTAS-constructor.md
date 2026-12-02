# inmobiliaria-alquileres · notas del constructor (02-12)

Armado sobre `reels/inmobiliaria-disponible` (gen.mjs, prev.mjs, snap.sh, medir.py, medir-sfx.py, paso10.sh, personajes.js,
partes/*.sh). Todo sale de `node gen.mjs` (assets/tiempos3d.js, compositions/*.html, index.html, assets/audio/mezcla.wav).
La escena entera está en `assets/tres.js` (oficina rehecha de frente, palier 3B reutilizado; función pura del tiempo).

## Comandos (desde reels/inmobiliaria-alquileres)
```
TOMAS="a b c" bash partes/reintentar.sh                                  # tomas Gemini, de a una (partes/lineas.tsv, armado desde voces.md)
LINEAS=partes/lineas-extra.tsv TOMAS="d e" bash partes/reintentar.sh     # retomas de 01, 03, 04, 07, 17, 21
bash partes/medir-tomas.sh       # recorta y mide "oyó:" (partes/rec/medidas.tsv)
bash partes/procesar.sh          # assets/voice/ desde las tomas elegidas (atempo, filtro de altavoz, pausas apretadas)
node gen.mjs                     # todo; SINAUDIO=1 no rehace la mezcla; MEDIR=1 stems; LIMPIO=1 / VER=portada
python3 medir.py                 # voz contra resto por tramos de 0,5 s (después de MEDIR=1 node gen.mjs)
python3 medir-sfx.py assets/audio/mezcla.wav assets/audio/stem-voz.wav
./snap.sh "t1,t2,…" nombre       # snapshots con el candado
flock /tmp/hyperframes.lock node prev.mjs "t1,t2" renders/prev/x         # solo la capa 3D (FULL=1 a 1080)
flock /tmp/hyperframes.lock npx --yes hyperframes@0.8.206 render --workers 2 -o renders/inmobiliaria-alquileres.mp4
bash paso10.sh                   # paso 10 (loudnorm en dos pasadas) → renders/inmobiliaria-alquileres-final.mp4
```

## Duración: 46,50 s
Parte 1 0-20,74 · cartel 20,74-23,17 (2,43 s; la cola de "tarde" se pisa con el iris) · parte 2 + cierre 23,17-46,50 =
23,33 s (50,2 %) · cierre 42,90-46,50 (3,6 s; línea chica desde 45,0).
Planos (s): P1 0 (cuadro 0; burbuja de don Alberto desde el cuadro 0) · P1b 1,58 (Silenciar 1,92; "Ya le confirmo." 2,04)
· P2 3,02 ("Diego, ¿Agustina pagó?" 3,08) · P2i 4,58 (el extracto; renglones 4,72/5,04/5,36; Rodríguez 5,76; "Sin
nombre." 6,10) · P3 6,99 ("¿Y cuál es la de ella?" 7,09; rótulo 18 horas 7,29) · P3b 8,47 (pausa; "Una." 8,92) · P4 9,63
(suelta la tira; "Paga siempre." 9,75; "Le deposito." 10,73; Enviada 11,48) · P4b 11,62 (Diego arranca pisándola en 11,42;
Enviada 12,59) · P4c 12,79 (la mirada; "Depositado dos veces") · P5 13,39 (vibra; atiende 13,67; "me entraron dos" 13,75) ·
P5b 15,40 ("Devuélvame una." 15,52; "Con su nombre." 16,73; "¡Cómo no!" 17,53) · P6 17,75 (monitor; ding 18,15) · P6b
18,77 ("Entró una." 18,87, 0,72 s después del ding; "Sin nombre." 19,83; capuchón 20,43) · cartel 20,74 · Q1 23,17 ·
Q1i 23,77 (toca 24,67; pago 24,97) · Q1b 25,69 ("Listo. Pagado." 25,77) · Q2 27,06 · Q2i 27,61 (panel; "Tres de treinta
mil." 27,71) · Q2b 29,04 ("¿Y cuál es la de Agustina?" 29,12) · Q2c 30,53 ("Esta." 30,71) · Q3 32,05 (día 5; día 9 33,35) ·
Q4a 34,35 (liquidación) · Q4b 36,20 (vibra; "me depositaste." 36,58) · Q4s 38,26 ("¿Dos veces?" 38,58; "Una." 39,76; "Con
nombre y todo." 40,51) · Q4c 41,70 (18 → 0 en 42,10) · Z 42,90.
Recortes contra el plan para llegar a ~46 s y 50 %: Diego NO camina hasta el escritorio de Silvana (mira lo mismo desde su
monitor; el dedo sobre los renglones pasó a ser el resaltado de a uno en el inserto); "Listo, le deposité." arranca 0,2 s
antes del corte (se pisa con ella); "¡Cómo no!" se pisa con el corte al monitor; el rótulo de Rodríguez entra dentro del
inserto, sin tiempo propio; Q2 abre con 0,55 s de plano de los dos; el contraplano de Diego señalando no va ("Esta." es el
renglón que se agranda en el inserto, con su burbuja).

## Voces (partes/procesar.sh; "oyó:" en partes/rec/medidas.tsv)
Silvana = Erinome, Diego = Achird, Agustina = Laomedeia, don Alberto = Charon (filtro de altavoz), narrador = Rasalgethi
(toma nueva, atempo 1,12). 3 tomas por línea + 2 retomas de 01, 03, 04, 07, 17 y 21.
al1 01-b ×1,15 · s1 02-a · s2 03-a ×1,1 · d1 04-d ×1,12 (pausa 0,57 → 0,32) · s3 05-b ×1,05 · d2 06-a · s4 07-d (sin
atempo) · d3 08-c · al2 09-c ×1,12 · s5 10-b ×1,08 · al3 11-b · d4 12-c (pausa interna 0,37) · nar 13-a ×1,12 · a1 14-a
×1,06 (pausa → 0,22) · d5 15-a · s6 16-b ×1,04 · d6 17-d · al4 18-a ×1,12 · s7 19-b · al5 20-b ×1,08 (pausa → 0,28) · s8
21-a ×1,05 (3,44 s).
Las segundas frases ("Sin nombre.", "Le deposito.", "Con su nombre.", "Con nombre y todo.") entran en la burbuja con
silencedetect (`pausa()` en gen.mjs), no con el STT.
**Dudoso, a revisar de oído (no puedo escuchar):** 03 "Diego, ¿Agustina pagó?" (el STT oye "Diego Agustín apagó" en la
elegida; ninguna toma da "pagó" limpio); 07 "Paga siempre" (el STT oye "paga" solo sin atempo; con atempo oye "para");
21 "Comentá ALQUILER" (el STT oye "comment alquiler"; la b sin atempo oye "Comenta alquiler" pero dura 3,85 s; con
atempo oía "y Claire"); 17 "Esta." (oye "está"); 06 "Una." es una sola sílaba y media (0,46 s).

## Mundo / planos
Oficina de Silvana Propiedades de frente (ángulo nuevo): la pared de ladrillo crema con la franja verde se corrió a
z = -2,6; el panel de fichas a la derecha; Silvana sentada mirando a cámara en su escritorio (sin monitor): el celular
parado en el soporte a su izquierda (llamada "Don Alberto · propietario", botones altavoz / silenciar / colgar), el
lapicero; atrás a la izquierda, Diego de espaldas en su escritorio contra la pared con el monitor VERTICAL (planilla de
46 filas de colores → extracto en línea → panel "Alquileres de diciembre" → recordatorios → cierre del mes).
Objetos nuevos: el extracto en tira larga (formulario continuo con perforaciones, renglones grises, rayas de resaltador
verde y "¿?" rojos; geometría sobre una curva: de las manos al escritorio, panza, cae por el frente y se pliega en el
piso; se suelta en P4); la zona de lectura del inserto (hoja plana sobre el escritorio, vista de arriba, canvas
1100×2370); el resaltador verde con capuchón que salta; el rollito con gomita (parte 2, al pie del monitor); las dos
tarjetas de transferencia, la liquidación, "Horas buscando quién pagó 18 → 0", el recordatorio a Carla R. (tarjetas
pegadas a la cámara). Palier 3B de inmobiliaria-disponible con la puerta cerrada y Agustina sola.
Los que deben recordatorio son otros (Carla R., Flia. Pérez, Martín D., Sra. Olga, Lucas F.): Bruno M. ya figura pagado
en el panel de Q2, así que el aviso dice "Hola, Carla." (el plan decía Bruno).
Sin marcas: extracto, transferencia y chat genéricos.

## Mezcla
Como inmobiliaria-disponible (techo -31 por efecto, bus +6 → limitador → -14 LUFS). Solo SFX del repo (papel, click-soft,
whoosh, k-creak, k-page-turn, pop, tic-real, key-press, k-tick-1, vibra, ding, stinger, notification, k-metal-click,
pasos, cero, zumbido) y bgm/pizzicato. La música se calla 0,5 s antes de "Una." y se corta seca en el ding de P6; vuelve
en el cartel. medir.py: mínimo voz − resto +12,8 LU (criterio viejo +8,2); mezcla -14,0 LUFS, pico -4,8 dBFS;
medir-sfx.py: máximo sin voz -31,9. `check --json`: ok, 0 errores (warnings de siempre: canvas al borde, dead_stretch
que no ve el canvas, "plano largo" Q4s 3,44 s y P6b que cuenta el cartel).
fuentes.md no tiene todavía los créditos de los SFX: son los mismos archivos de inmobiliaria-disponible (copiar de su
fuentes.md).

## Pasadas propias
- Armado (prev.mjs, renders/prev/a-d): cuadro 0 sin burbuja ni celular en cuadro → burbuja desde el cuadro 0, celular
  más al centro, cámara más alta; Silvana girada mostraba la nuca → menos giro; "Una." con la cara cortada y el dedo
  sobre la nariz → cámara más atrás, mano al hombro; P4 con la tarjeta tapándole la boca → cámara propia (ella arriba);
  P4b con Diego cortado → cámara desde la pared, más lejos; "¿?" pisando el importe; guía del rótulo "18 horas" que se
  iba del cuadro; techo oscuro arriba → emisivo; chat de Agustina con hueco abajo → barra de escribir; "Esta." tapada por
  el rótulo → burbuja con cola al renglón; "Depositado hoy" pisando "$ 25.800"; el rollito fuera de cuadro.
- Pasada 1 (snapshots cada 0,5 s, renders/snap/p1a-d): el jopo de Diego asomaba detrás de la cabeza de Silvana en los
  primeros planos (P5b, Q2b, Q4s) → Diego fuera de esos planos; "SILVANA PROPIEDADES" cortado en el borde en casi todos
  → centrado y visible solo en el cierre; panel final con media pantalla vacía y rótulos chicos → tres renglones grandes;
  Z con Diego de espaldas tapando el monitor → gira hacia la cámara; burbuja del cuadro 0 pisando el chip.
- Pasada 2 (a los dos lados de cada corte, renders/snap/p2a): Diego giraba antes del corte y quedaba 0,3 s de nuca con
  su burbuja en P4b → gira después del corte; Diego cortado en el borde al arrancar P4 → fuera de ese plano; Agustina se
  salía del cuadro con la burbuja puesta → camina menos y más tarde; "45 de 46" pisando el tilde del panel final.
- renders/snap/p3: verificación de lo corregido.

## Portada
`portada-src/fondo-limpio-0.05.png` (VER=portada, cámara propia): Silvana de frente con el extracto y el resaltador en la
mitad de arriba, Diego de espaldas con la planilla, el celular en altavoz a la derecha. Cómo regenerarlo: `nota` de
portada.json. No generé portada.png (la hace el coordinador después del render).

## Flojo / para los revisores
- La tira del extracto sale del cuadro por abajo en el cuadro 0 (con el escritorio): para verla llegar al piso había
  que alejar la cámara y los personajes quedaban chicos; se priorizó personajes grandes. El plegado del piso casi no se ve.
- En el cuadro 0 Diego queda detrás de la burbuja y de Silvana (se le ve el pelo y la silla); el monitor asoma a la izquierda.
- Q4s dura 3,44 s en el mismo encuadre (cambian las tres burbujas y la cara de Silvana).
- P4c (la mirada) dura 0,6 s: el rótulo "Depositado dos veces · $ 25.800 de más" se lee justo.
- Parte 2 = 50,2 %: justo. Total 46,5 s (el pedido era ≤ ~46).
- Los insertos de monitor ocultan a Diego y su silla (la cámara está donde él); en P3b se oculta Silvana.
- El resaltador es chico en los planos abiertos; el capuchón que salta en P6b dura pocos cuadros.
- En Z Diego queda pegado al hombro de Silvana (perspectiva); el monitor verde se ve cortado a la izquierda.
- guion.txt conserva los tiempos estimados del guionista (no lo toqué).

## Corrección r1 (02-12)
**Duración nueva: 47,57 s** (antes 46,50) · parte 1 0-21,27 · cartel 21,27-23,70 · parte 2 + cierre 23,70-47,57 = 23,87 s
(50,2 %) · Z 44,15-47,57 (3,42 s; la tarjeta "Comentá ALQUILER" entra en el corte, sobre "ALQUILER").
Planos nuevos (s): P1 0 · P1b 1,76 ("Ya le confirmo." 1,88; Silenciar 2,78) · P2 3,14 · P2i 4,70 · P3 6,97 · P3b 8,45 ·
P4 9,61 · P4b 11,68 · P4c 12,85 (rótulo 12,89) · P5 13,90 (atiende 14,18) · P5b 15,91 · "¡Cómo no!" 18,00 · P6 18,22
(ding 18,68) · P6b 19,30 · cartel 21,27 · Q1 23,70 · Q1b 26,22 · Q2 27,59 (chip "Día 4.") · Q2b 29,57 · Q3 32,58 (día 9
33,88; "1 para llamar" 34,53) · Q4a 35,43 · Q4b 37,28 · Q4s 39,34 · Q4t 40,78 (nuevo: el celular en "Una.") · Q4c 42,78
(18 → 0 43,13; voz de cierre desde 43,55) · Z 44,15.

Arreglado:
- Arte 1 (cola de "Listo, le deposité." para arriba): CAM_DB más abierta (fov 60) y mirando más alto; la burbuja entra
  arriba de Diego con la cola abajo.
- Arte 2 (colas aplastadas/astilla): la cola gira como mucho ±0,75 rad (antes ±1,15).
- Arte 3 (yema suelta sobre "Don Alberto"): se sacó el gesto de la mano al celular (el dedo quedaba detrás de la
  pantalla); el silenciar lo cuentan el botón que pasa a "silenciado", el cartel "Silenciado" con su guía y el clic.
- Arte 4 (Diego que gira en 5 cuadros y "besa" a Silvana): Diego 20 cm más a la izquierda (DG.x −0,82, teclado,
  CAM_DC y CAM_DB corridos); en P2 gira en 0,6 s; P4c y P6b arrancan con él ya girado; Silvana ya de frente al cortar a
  P4 (gira durante P3b, donde no se ve).
- Arte 5 ("¡Cómo no!" 0,2 s): la burbuja sigue sobre el plano del monitor hasta 0,06 s antes del ding (~0,6 s).
- Arte 6 / sonido 7 ("Depositado dos veces" 0,5 s): P4c dura 1,05 s y el rótulo entra a los 0,04 s.
- Arte 7 (Día 9 ilegible): Q3 2,85 s (antes 2,30): "1 para llamar" queda 0,9 s; el push-in queda igual (0,74 → 0,8 del
  alto) y en los cuadros revisados el marco no toca los bordes.
- Arte 8 / guion 6 ("Llamando…"): "Llamada entrante", y un toque (anillo) en el botón verde 0,18 s antes de atender.
- Arte 9 / guion 7: "para don Alberto" en minúscula; "Comprobante adjunto" con ícono de documento (hoja con esquina
  doblada y renglones).
- Arte 10 (capuchón por la boca): destapa a la altura del pecho y el capuchón salta al costado (más x, menos y).
- Arte 11 (cierre con franja vacía y pop que toca bordes): CAM_Z más cerca (los dos más grandes), tarjeta más abajo
  (top 1240) y línea chica a 1690 (40 px); el pop arranca de 0,7 con back.out(1.1) (sin pasar el ancho).
- Arte 15 (bajo): las segundas frases ("Sin nombre.", "Le deposito.", "Con su nombre.", "Sin nombre.") entran enteras
  (antes un cuadro semitransparente).
- Arte 16: Silvana ya de frente y con el celular en la mano al cortar a P4. Arte 20 / guion 9: el extracto en línea tiene
  dos renglones 10/12 y "DE: M. RODRÍGUEZ" igual que el de papel. Arte 22: recordatorio a Carla más ancho (980). Arte 24 /
  sonido 11: Q4s corta al celular en "Una." (Q4t). Arte 26: la tarjeta nace en el corte a Z.
- Sonido 1 / guion 1: "Ya le confirmo." primero y DESPUÉS el toque + "Silenciado" (antes contestaba con el micrófono
  silenciado).
- Sonido 2 y 3 (tramos mudos en Q3 y Q1i): fuera el −3 dB de los SFX de Q3; duck de la música en Q3 0,3 (antes 0,45);
  recordatorios, aviso, tics, ding y liquidación 2-7 dB arriba; toque y ding de "Pago recibido" a −33/−34. Q3 queda en
  −31/−35 LUFS momentáneos (antes −36/−45).
- Sonido 4 (07 "para siempre"): toma nueva 22-silvana-a "Ella paga siempre. Le deposito." sin atempo (1,93 s); el STT oye
  "paga siempre le deposito" (la "Ella" es corta: la hay, 0-0,24 s con voz, el STT no la escribe). Burbuja "Ella paga
  siempre." · "Le deposito.".
- Sonido 5 (21 "comentálquiler"): toma nueva 23-silvana-b "Comentá: ALQUILER. Y te mando…" sin atempo (3,68 s), con un
  corte de 0,12 s entre "Comentá" y "ALQUILER" (STT: palabras separadas, "ALQUILER" en 0,66 s).
- Sonido 6 (cierre 3,6 s): J-cut: la voz arranca sobre el panel 0,6 s antes del corte a Z, que cae en "ALQUILER"; Z 3,42 s
  con la toma nueva más larga y 0,32 s de aire al final (antes 0,13). No llega a 3,0: para eso el corte tendría que caer
  después de "ALQUILER" y la tarjeta llegaría tarde a la palabra; preferí la tarjeta en sincronía.
- Sonido 8 / guion 14: créditos de música y SFX en fuentes.md.
- Sonido 9 (clic al arrancar cada voz): fundido de entrada de 8 ms y de salida de 30 ms en procesar.sh. Sonido 10: s5 con
  fundido de salida de 80 ms. Sonido 13: la vibración del palier corre a P2 + 0,28 (después de "tarde"). Sonido 15: don
  Alberto +2 dB (sin el −2 dB del filtro). Sonido 16: "Una." +3 dB. Sonido 17: 0,46 s de aire antes del ding (antes 0,4)
  y ding a −31.
- Guion 3 (promesa de mover plata): línea chica final "Avisos, pagos identificados y / liquidaciones de alquileres" y en
  descripcion.txt "con el detalle de lo depositado". "Depositado hoy" de la liquidación queda (es el comprobante de la
  inmobiliaria).
- Guion 4: el celular de Silvana en la parte 2 dice el día del chip (1, 4, 5, 9, 10). Guion 8: chip "Día 4." en Q2.
  Guion 10: rótulo "El día 1 le llega solo / a cada inquilino". Guion 11: descripción "¿Y cuál es la de ella?" "Una.".
  Guion 14: guion.txt con Carla, "Ella paga siempre", "Comentá: ALQUILER." y el orden del silenciar.

No arreglado (y por qué):
- Duración 47,57 s (sonido 12 / guion 13): los arreglos pedidos suman tiempo en la parte 1 (P4c +0,45, el silenciar
  después de la frase +0,1, aire antes del ding); recorté huecos (s1, "¡Cómo no!", P2i) y estiré Q3 para sostener el 50 %.
  Bajar de 47 s pedía tocar las pausas de comedia.
- Guion 5 (mecánica parecida a pilates-cuota / dist-quien-debe / dist-cuanto-vendimos): nota para "Hechos" del coordinador
  ("no publicar pegado a esos").
- Guion 12 (INMOBILIARIAS hasta 3,0 s): queda hasta el corte a P1b (1,76 s); en P1b taparía la burbuja "Ya le confirmo.".
- Arte 12, 13 (mechón de Diego en el borde de P1b), 14 (labios de perfil, del modelo), 17, 18, 19, 21, 23, 25: bajos,
  de encuadre o del modelo; no los toqué para no abrir otros problemas. Sonido 18 (no hay SFX real de resaltador).

Render r1: 640 s (10,7 min, SwiftShader, --workers 2; el primero, antes del retoque del cierre, 668 s). Paso 10: -14,0 LUFS
integrado, true peak -6,2 dBTP (loudnorm lineal), pico de muestra -4,9 dBFS. medir.py: voz − resto mínimo +10,8 LU;
medir-sfx.py: máximo sin voz -30,6 (34,5 s: ding + tics + pop del día 9 sumados; cada efecto bajo su techo). check: 0
errores. Portada regenerada (fondo limpio nuevo, Diego corrido). Cuadros verificados sobre el MP4 final en 2,75 · 2,95 ·
12,3 · 13,4 · 14,12 · 18,45 · 21,0 · 27,0 · 41,6 · 43,7 · 44,3 · 45,5 · 47,3.

## Corrección r2 (02-12)
**Duración nueva: 46,70 s** (antes 47,57) · parte 1 0-21,06 · cartel 21,06-23,31 · parte 2 + cierre 23,31-46,70 = 23,39 s
(50,1 %) · cierre Z 43,66-46,70 (3,04 s; la tarjeta sigue cayendo en "ALQUILER").
Planos (s): P1b 1,76 (Silenciar 2,78) · P2 3,08 · P2i 4,64 · P3 6,87 · P3b ~8,35 · P4 9,51 · P4b 11,58 · P4c 12,75 · P5
13,73 · P5b 15,70 · P6 18,01 (ding 18,47) · P6b 19,09 · cartel 21,06 · Q1 23,31 · Q1b 25,83 · Q2 27,20 · Q2b 29,18 · Q2c
30,67 · Q3 32,19 (día 9 33,49; "Ni los llamé." 33,61; "1 para llamar" 34,14) · Q4a 35,19 · Q4b 36,79 · Q4s 38,85 · Q4t
40,29 · Q4c 42,29 (voz de cierre 43,06) · Z 43,66.

Arreglado:
- Arte M1 (mano que atiende sin tocar, índice suelto, 13,95 y 37,33): fuera la mano en P5 y Q4b; atiende el anillo en el
  botón verde (0,18 s antes) + el clic.
- Arte M2 (cuadro de pantalla de bloqueo en el primer cuadro de Q4b): `vib3 = q4b`, "Llamada entrante" desde el cuadro 0.
- Arte M3 (cuadro de oficina vacía en el primer cuadro de Q4a): la liquidación entra 0,06 s antes del corte.
- Sonido M-1 (5,9 s sin voz): línea nueva de Diego en off sobre el panel, el día 9: "Ni los llamé." (toma 24-diego-c,
  Achird; el STT oye "ni lo llamé", la s de "los" aspirada). Burbuja con cabecera "Diego" arriba a la derecha. El
  hueco sin voz queda en ~1,9 s + ~2,3 s.
- Sonido M-2 (cierre 3,42 s): en s8, la pausa después de "ALQUILER." de 0,31 a 0,10 s y la cola "Y te mando…" ×1,08
  (s8 3,68 → 3,32 s); aire final 0,30 s. Z = 3,04 s.
- Sonido B-1 (clics): fundido de entrada de 25 ms en procesar.sh (tapa la muestra en cero de los 20 ms); todas las voces
  regeneradas desde las tomas. B-3: al1, al2 y al4 +2 dB más (voz(…, 1)).
- Bajas de arte: "Identificando pagos…" en gris hasta que las cuatro filas tienen nombre, recién ahí "Pagos sin
  identificar: 0" en verde · el chip "Día 10, 9:00." se apaga en el lugar (ya no sale cortado por el borde) · Q3 más
  chico (0,70 → 0,73 del alto): el chip "Día 9." no pisa el marco · panel final: push-in más corto (el título no toca
  el borde), "Cobrados / Liquidaciones enviadas / Pagos sin identificar" a 86 px de canvas y el "día 10" a 52 · "Esta."
  sobre el renglón de $ 22.000 (ya no tapa Flia. Sosa ni Bruno M.) · la silla de Diego en navy claro (edge).
- Guion: guion.txt con cabecera de tiempos reales, la línea de Diego y el corchete del cierre con la línea chica nueva.
- Recorte: Q4a 1,85 → 1,60 s (renglones más seguidos), P2 −0,06, P3 −0,04, P4c −0,07, atiende −0,04, narrador del cartel
  ×1,2 (antes ×1,12; el STT oye la frase entera; "más tarde…" entra a 1,32 s). No bajé Q4a a 1,4: con el cierre más
  corto, la parte 2 quedaba en 49,3 % (regla del 50 %); Q3 subió 0,15 s para la línea nueva.

No arreglado: arte B3 (índice de "Una." de canto), B7 (textos chicos del celular), B8 (cierre cerrado, aceptado), B9
(rodete de la portada arriba de 285): del modelo o de encuadre, bajos. Sonido B-4 (la "Ella" corta, se entiende con la
burbuja) y B-5 (corte digital de 0,12 s dentro de la toma s8, tapado por música y pop).

Render r2: 557 s (9,3 min, un solo render). Paso 10: -14,0 LUFS, true peak -6,3 dBTP, pico de muestra -5,2 dBFS. medir.py:
voz − resto mínimo +15,7 LU (ventanas pareadas); medir-sfx.py: máximo sin voz -31,7. check: 0 errores. Verificado sobre el
MP4 final: 4,5 · 4,6 · 13,77 · 14,0 · 14,3 · 28,3 · 30,9 · 33,9 · 34,5 · 35,19 · 35,25 · 36,79 · 36,83 · 37,0 · 37,2 ·
43,4 · 44,0 · 46,5. Portada regenerada (la silla de Diego ya no es un bloque negro).

## Retoque r3 (02-12)
**Duración: 46,30 s** · parte 1 0-20,80 · cartel 20,80-23,05 · parte 2 + cierre 23,05-46,30 (50,2 %) · Z 43,25-46,30
(3,05 s). Los tiempos se corrieron ~0,02 s por voz (el recorte de 22 ms al principio de cada una); las pausas de comedia
se miden desde el final de la voz y no cambian.
- Arte ALTA (cola de "Esta." al renglón de Bruno): "Esta." sin cola (en off, sobre el renglón de $ 22.000); el renglón de
  Agustina es el que se agranda con borde verde y los demás se apagan.
- Arte MEDIA ("Ni los llamé." tapando el título): la burbuja va sobre el ladrillo, arriba del monitor (y ~70-270), con el
  monitor un poco más chico en Q3 (0,68 → 0,70); la voz entra a día 9 + 0,55 s, cuando el contador llega a 45. guion.txt
  corregido.
- Sonido MEDIA (clics): de raíz en `rec()` de procesar.sh: `atrim=start=0.022` después del primer silenceremove (saca la
  muestra en cero de los 20 ms). El segundo silenceremove (el del final) deja otra a 0,1 s del final; esa y las pocas que
  traen las tomas de Gemini las interpola `partes/reparar.py` (muestra suelta < 20 % de dos vecinas > 300 del mismo
  signo). Verificado: 0 en todos los assets/voice/*.wav y 0 en stem-voz.wav con el criterio del revisor (vecinas > 800).
- Bajas: pasos de Agustina −4 dB y el whoosh de Q1b −2 dB (pisaban "Pagado") · celular a la altura del pecho en P4 (ya no
  delante de la boca) · push-in del extracto con aire arriba ("EXTRACTO DE CUENTA" ~90 px más abajo) · rótulo "¿Rodríguez?"
  de borde a borde (ya no asoman cifras cortadas).
Render r3: 580 s (un solo render). Paso 10: -14,0 LUFS, true peak -6,3 dBTP, pico de muestra -5,6 dBFS. medir.py: voz −
resto mínimo +9,0 LU; medir-sfx.py: máximo sin voz -31,7. check: 0 errores. Verificado en el MP4 final: 4,9 · 6,3 · 9,40 ·
9,55 · 26,3 · 30,7 · 31,5 · 33,8 · 34,5. Queda: en los primeros ~0,15 s de P4 (9,34-9,50) el celular todavía sube desde
las manos a la altura de la cara antes de bajar al pecho (antes eran 9,53-9,70 tapando la boca con la burbuja puesta).
Portada sin cambios (el cuadro 0 no cambió).
