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
