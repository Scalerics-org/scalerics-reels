# dist-vencido · notas del constructor (01-12)

Proyecto con la forma de dist-camion (gen.mjs, mezcla bus → ganancia → limitador, burbujas y rótulos 3D pegados a la cámara)
y los scripts de corralon-presupuesto (prev2.mjs). Todo sale de `node gen.mjs` (assets/tiempos3d.js, compositions/*.html,
index.html, assets/audio/mezcla.wav). La escena 3D entera está en `assets/tres.js` (se edita directo): de dist-camion quedan
las utilidades, la oficina vidriada, la rotisería, el camión y las tarjetas; el depósito a nivel de piso con la FILA 3 es
nuevo. `assets/personajes.js` = el de dist-camion, sin cambios.

## Comandos (desde reels/dist-vencido)
```
LINEAS=partes/lineas-gen.tsv TOMAS="a b c" bash partes/reintentar.sh   # tomas (lineas-gen.tsv = lineas.tsv sin el narrador + 05s/10s "setiembre")
bash partes/medir-tomas.sh                # recorta y mide "oyó:" (partes/rec/medidas.tsv)
bash partes/procesar.sh                   # assets/voice/ desde las tomas elegidas (+ palabras-r13.json)
node gen.mjs                              # todo; SINAUDIO=1 no rehace la mezcla; MEDIR=1 stems; LIMPIO=1 sin burbujas ni capa plana
python3 medir.py                          # voz contra resto por tramos de 0,5 s (después de MEDIR=1 node gen.mjs)
python3 medir-sfx.py assets/audio/mezcla.wav assets/audio/stem-voz.wav   # tramos sin voz (techo -31)
./snap.sh "t1,t2,…" nombre && ./hojas.sh renders/snap/nombre             # snapshots con el candado, hojas de 24
./pt.sh "t1,t2" nombre [cols]             # solo la capa 3D (prev.mjs con el candado), hoja grande en renders/prev/nombre/g.png
./pv.sh "t@px,py,pz,mx,my,mz,fov …" nombre   # prev2.mjs: una cámara por cuadro (coordenadas del mundo: el depósito está en x = 220)
flock /tmp/hyperframes.lock npx --yes hyperframes@0.8.206 check --json
flock /tmp/hyperframes.lock npx --yes hyperframes@0.8.206 render --workers 2 -o renders/dist-vencido.mp4
bash paso10.sh                            # paso 10 (loudnorm en dos pasadas) → renders/dist-vencido-final.mp4
```
Portada: ver la `nota` de portada.json (fondo limpio de P4 a 9,3 s con LIMPIO=1 y cámara propia). `herramientas/portada.mjs`
pide un mp4 aunque use el fondo limpio: se generó con un mp4 negro de 1 s puesto y borrado en renders/ (después del render
real, regenerarla da lo mismo: el fondo es el PNG).

## Voces (partes/procesar.sh) · elegidas por STT y duración: NO se escucharon
n1 01-nico-b (Fenrir, atempo 1,05; P1 y Q2, MISMO archivo) · r2 02-ruben-a (Algenib) · n3 03-nico-b · n4 04-nico-b (P4 y Q3,
MISMO archivo) · r5 05-ruben-c · n6 06-nico-c (P5 y Q5, MISMO archivo) · r7 07-ruben-b · narrador = reels/ya-lo-cargo
(Rasalgethi, "Un sistema más tarde.", atempo 1,08 → 2,11 s) · r9 09-ruben-c (1,05) · r10 10-ruben-b (1,05) · g11
11-graciela-b (Gacrux, 1,06) · r12 12-ruben-b · r13 13-ruben-a (1,14).
"oyó:" igual al guion salvo lo del STT: n1 "atrás de la mayonesa **y** más mayonesa" (las tomas a y b; la c oía "qué se" por
"jefe": conviene escuchar el "hay"), g11 "20% mándame 10", tildes ("Comenta", "Mira").
**"septiembre":** las tomas con el texto "septiembre" se oyen "septiembre" (05 b/c, 10 a/b/c); las de "setiembre" (05s, 10s)
no mejoraron y en 10s el STT perdía el "Ya". Quedaron las de "septiembre" y las burbujas dicen "septiembre".
CORTE (segunda mitad de las líneas en dos tiempos, silencedetect): r2 0,85 · n6 0,96 · r9 0,84 · r10 0,91 · g11 1,42.
Guion: sin cambios de texto. "Venció en octubre." va con voz (decisión del coordinador).

## Mundo
- **El depósito a nivel de piso (x = 220), set nuevo.** La FILA 3 · MAYONESA corre hacia -z (el fondo): lugares en z 0,6 ·
  -0,55 · -1,7 · -2,85 (el pallet de julio) · -4,0 (las galletitas, contra la pared crema de z -4,75). La FILA 4 (x +1,6)
  está vacía: por ahí se camina y desde ahí se leen las etiquetas (cara +x de cada estiba). La FILA 2 (x -1,6) tiene aceite y
  harina de dos pallets de alto; carteles colgantes "FILA 3 · MAYONESA" / "FILA 2 · ACEITE", números pintados en el piso,
  líneas verdes apagadas, racks lejos a la derecha, y hacia +z el muelle con el camión de culata (z 11,4) y el portón (z 21).
- **Estibas** (`crearEstiba`): pallet + 5 capas × 12 cajas (una malla por capa con la cara de la caja repetida: kraft,
  etiqueta crema, franja navy "MAYONESA", pote crema de tapa verde, "12 × 500 g") + film; la vencida es la misma con polvo
  (textura apagada, sin film) y dos telarañas; galletitas: 6 capas de cajas crema "GALLETITAS DE AGUA" (sucia con doble
  telaraña / limpia). `resto`: el pallet de las 18 cajas sueltas (Q3-Q4), que salen 18 → 8 → 0.
- **Etiquetas** (`dibujarEt`, hoja de 0,64 × 0,44 m en la cara +x): producto + LOTE, ENTRÓ, VENCE; estados normal, con polvo
  (que el trapo saca de izquierda a derecha), vencido ("12 OCT" rojo apagado + el sello VENCIDO que cae) y verde (borde verde
  + ✓; las galletitas en octubre con "Falta: 7 meses"). Lotes: 1103 (03 NOV → 03 FEB), 1006 (06 OCT → 06 ENE), 0908 (08 SET →
  08 DIC), 0815 (15 AGO → 15 NOV), 0712 (12 JUL → 12 OCT); galletitas 0603 (03 JUN → 03 MAR) y 0714 (14 JUL → 14 MAY).
- **Transpaleta** (`crearTranspaleta`, verde apagado y navy), la mano con el trapo verde (P2), la tablet vertical (Q1).
- Por mes (`epoca` en renderAt): nov = NOV en la transpaleta a medio salir, OCT, SET, la vencida, galletitas sucias · jul =
  el pallet 0712 en el muelle · ago = tres pallets 0815 + el 0712 verde al fondo (en Q2b ya salió al frente en la
  transpaleta) · sep = SET, SET, AGO + las 18 cajas del 0712 · oct = OCT, SET, SET, el lugar del 0712 vacío, galletitas verdes.
- Oficina vidriada (origen) y rotisería (x = 40) de dist-camion; el calendario de la oficina dice OCTUBRE.
- Sin Darío: el pallet del fondo lo trae Nico (el plan lo permitía).

## Lo que NO se promete (cuidado en pantalla)
Sin escaneo: la fecha se escribe a mano en la tablet (el dedo toca el campo y "12 OCT" se tipea). La promo la manda Rubén:
el dedo toca "Enviar a 35 clientes" → "Enviada ✓". Graciela contesta con texto ("Mandame 10" tipeado, ✓✓), sin botón de
compra. El sistema indica el lote ("SACÁ DE: Lote 0712 · Fila 3 · fondo"); el pallet lo trae Nico con la transpaleta.
No dice "agente de IA" ni "bot" en ningún lado; el cartel no dice "Scalerics".

## Duración y planos (s)
**45,0 s.** Parte 1 0-16,38 · cartel 16,38-18,69 · parte 2 + cierre 18,69-45,0 = 26,31 s (58 %) · cierre C 41,33-45,0 (tarjeta
VENCE desde 41,71 = 3,29 s; línea chica "Stock con lotes y vencimientos · scalerics.com" desde 43,1).
P1 0 (DISTRIBUIDORAS + "Noviembre."; Nico al timón de la transpaleta con el pallet NOV a medio salir, señala la fila; Rubén
con el mate, sorbo, sin mirar; "Mejor." 2,74 / "Más stock." 3,59) · P2 4,44 (push-in a la etiqueta: el trapo saca el polvo
4,5-5,0; "Venció en octubre." 5,04; "12 OCT" rojo 5,14; sello VENCIDO 5,66) · P3 6,28 (travelling NOV → OCT → SET → JUL;
rótulo "Lo nuevo entró adelante · 4 meses" 6,43; "60 cajas · $ 96.000 a la basura" con guía 7,68) · P4 8,28 (los dos y el
pallet; "¿La ponemos en oferta?" 8,48; la música baja 9,64) · P4r 9,94 (primer plano de Rubén; pausa 0,6 s; "La oferta era en
septiembre, Nico." 10,29) · P5 12,72 (Nico y las galletitas "VENCE: 03 MAR"; "Jefe…" 12,87 / "atrás hay otro." 13,83) · P5r
14,94 (Rubén se va de espaldas; "No mires." 15,22) · cartel 16,38 · Q1 18,69 ("12 de julio."; Nico con la tablet en el
muelle) · Q1t 19,19 (la tablet: "12 OCT" se tipea 19,51; Guardar 20,11 → "Guardado ✓ · Fila 3") · Q1e 20,59 (la etiqueta se
prende en verde 20,77) · Q2 21,27 ("Agosto."; = P1, el mismo audio 21,42; "Ya sé." 23,99) · Q2i 24,71 (el armado: "SACÁ DE:
Lote 0712 · Fila 3 · fondo"; "Es la que sale primero.") · Q2b 26,04 (el pallet 0712 al frente; rótulo) · Q3 26,79 ("12 de
septiembre."; el aviso, Enviar 27,79 → Enviada ✓) · Q3d 28,19 (= P4; "¿La ponemos en oferta?" 28,29) · Q3r 29,58 (= P4r, misma
burbuja; "Ya salió." 29,68 / "En septiembre." 30,59) · Q4 31,77 (la promo en el celular de Graciela) · Q4g 32,65 ("¿Veinte por
ciento?" 32,73) · Q4r 34,07 ("Mandame diez."; escribe 34,25, manda 34,69) · Q4c 35,12 (18 → 8 35,5 → 0 35,88, el lugar vacío) ·
Q5 36,27 ("Octubre."; el panel "Vence este mes") · Q5n 37,42 (= P5, el mismo audio; galletitas verdes "Falta: 7 meses") · Q5r
39,57 (Rubén en la oficina; "Mirá tranquilo." 39,69) · Q5g 40,71 (Nico festeja) · C 41,33.
Recortes hechos para llegar a 45,0: travelling 2,0 s (mínimo del plan), Q1 2,58 s, insertos 0,05-0,1 s más cortos, r13 con
atempo 1,14. La pausa de P4 quedó en 0,6 s y Q2-Q5 no se recortaron por debajo de lo que pide cada lectura.

## Mezcla (`MEDIR=1 node gen.mjs` + medir.py + medir-sfx.py)
-14,1 LUFS · pico -3,1 dBFS · mediana voz-resto +22,8 LU · mínimo +14,2 LU (ventanas pareadas) en tramos con voz · tramos
sin voz máx -31,0 LUFS · silencedetect (-50 dB, 0,1 s): ninguno. Cama: pizzicato (se va en la pausa de P4 y no vuelve hasta el
cartel), depósito (calle con pasabajos), el camión en marcha en el muelle, el spiedo, la oficina. SFX: transpaleta + pallet,
sorbo, whoosh del push-in, trapo, tic del rojo, sello, whoosh del travelling y un golpecito por etiqueta, glitch en
"$ 96.000", tono grave antes del remate, pasos de Rubén, stinger + narrador + pops del cartel, teclas y toque en la tablet,
dings de Guardado y de la etiqueta verde, notificación + vibra en los dos celulares, toque en Enviar + whoosh + ding, teclas y
whoosh de "Mandame 10", tics del contador + ding, pops de burbujas y rótulos.

## Pasadas
- Armado (renders/prev/a0-a3, b1-b6, capa 3D): la cámara de P1 quedaba adentro del camión → camión y portón 3,5 m más lejos;
  P1 elegido entre 8 cámaras (fila en 3/4, Nico y Rubén adelante); P5 tenía un rack y una pila de pallets entre la cámara y
  las galletitas → movidos; la telaraña grande tapaba la etiqueta → más chica; el sello pisaba "12 OCT" → renglones más arriba
  y sello más chico; el producto y el LOTE se pisaban en el encabezado de la etiqueta; P4 con Rubén cortado → cámara más
  atrás; P4r muy cerca → más abierto; la mano que limpiaba era un cilindro ("salchicha") → mano abierta con trapo verde y
  antebrazo; insertos: burbuja sobre el encabezado del celular → celular más abajo y burbuja de 2 renglones; "Promo de la
  semana" se salía del globo; Q5r con la cara cortada; Q2b con Nico de espaldas y cortado → de frente, una mano en el timón
  y la otra señalando la etiqueta verde.
- Pasada 1 (renders/snap/pasa1, cada 0,5 s desde 0,02): Nico con media cabeza en el borde al final del travelling → oculto
  en P3; el rótulo de Q2i tapaba "Primero vence, primero sale" → el rótulo va solo en Q2b; el primer cuadro de Q3 y de Q4
  mostraba el chat vacío → el aviso y la promo ya vienen entrando; las manos de Q2b a la altura de la cara → pose nueva; el
  dedo de la tablet descansaba sobre "Guardar" → más abajo; el panel de Q5 con media pantalla de escritorio → monitor más
  abajo; "Mandame 10" al borde del globo; Nico festejaba con el brazo de señalar estirado.
- Pasada 2 (renders/snap/pasa2, desde 0,27): P1 quieto 4,4 s → Nico señala la fila mientras habla y gira la cabeza, la mano
  de Rubén acompaña el mate en el sorbo, push-in más marcado; la cámara de Q2b cortaba la etiqueta; parpadeos programados
  fuera (uno caía en Q2b con los ojos cerrados).
- Pasada 3 (renders/snap/pasa3, desde 0,02) y cortes (renders/snap/cortes: el cuadro anterior y el siguiente de los 27
  cortes): Graciela arrancaba mirando tan abajo que se leían los ojos cerrados → mira al celular con los ojos abiertos. No
  apareció nada más.
`check --json`: 0 errores (lint, runtime, layout, motion, contrast, craft, audio); avisos: dead_stretch en P1 (antes del
gesto de Nico) y canvas al borde.

## Dudoso / para los revisores
- Ninguna voz se escuchó. Revisar de oído: n1 (el STT oye "y más mayonesa" por "hay más"), r5 (que sea plano, no reto), n6
  (pausa de 0,49 s entre "Jefe…" y "atrás hay otro."), g11.
- Cuadro 0: el pallet vencido se ve al fondo de la fila (gris, telarañas) pero chico; lo que llena el cuadro son Nico, Rubén
  y los pallets nuevos. El dolor se lee recién en P2 (4,4 s).
- La geometría del chiste: la fila se ve de costado desde la fila 4 vacía; "atrás de la mayonesa hay más mayonesa" es literal
  (los pallets de OCT y SET) y el vencido es el último.
- Rubén en P1/Q2: las cejas gruesas con la cámara alta lo dejan más serio que contento.
- P4: Rubén queda casi de perfil mirando el pallet (da la cara a cámara recién en P4r).
- Las manos de los insertos (tablet, celulares) son las manos sueltas de siempre (palma + pulgar): se leen como manoplas; en
  Q3 las dos manos tapan el borde de abajo del celular.
- Q4c: el contador es un rótulo que cambia (18 cajas → "18 → 8" → "18 → 8 → 0 · Salió todo ✓"), no una placa 3D.
- Q5g: Nico festeja con el puño (el personaje no tiene pulgar para "pulgar arriba").
- Darío no está (lo permitía el plan). El camión del muelle casi no entra en cuadro en Q1 (se oye).
- Portada: `grande` sin comillas ("Venció en octubre."); el texto pisa la parte de abajo de los personajes.
- guion.txt no se tocó: los tiempos entre corchetes son los estimados del plan (los reales están arriba).
- No se miró a 30 fps de corrido ni se renderizó el mp4.

## Ronda 1 de corrección (01-12, otro constructor)
Todo lo de arriba describe la versión anterior; donde choque, manda esta sección. Cuadros de verificación: renders/snap/p1 y p2
(cada 0,5 s, desde 0,02 y desde 0,25), renders/snap/c1 (cuadro anterior y siguiente de cada corte y los momentos animados),
renders/prev/r1a-r1d (encuadres probados), renders/prev/por (portada). No se renderizó el mp4 (lo hace el coordinador).

### Duración y planos nuevos (s)
**45,5 s** (tope). Parte 1 0-17,05 · cartel 17,05-19,36 · parte 2 + cierre 19,36-45,5 = 26,14 s (57 %) · cola después de la
última sílaba 0,48 s (r13 termina en 45,02).
P1 0 ("Jefe…" 0,15; "Mejor." 2,93 / "Más stock." 3,78) · P2 4,63 (trapo 4,69-5,19; "Venció en octubre." 5,05; rojo 5,15; sello
6,53 = fin de la voz + 0,05) · P3 6,95 (rótulo 1 7,07; rótulo 2 8,15) · P4 8,75 ("¿La ponemos en oferta?" 9,01; la música baja
10,17) · P4r 10,47 (pausa 0,6 s intacta; "La oferta era en septiembre, Nico." 10,82) · P5 13,39 ("Jefe…" 13,54 / "atrás hay
otro." 14,50) · P5r 15,61 ("No mires." 15,89) · cartel 17,05 · Q1 19,36 (0,25 s + lo que se ve por el iris desde 18,96) · Q1t
19,61 (teclea 19,93; Guardar 20,53) · Q1e 21,01 (verde 21,19) · Q2 21,69 (voz 21,79; "Ya sé." 24,55) · Q2i 25,27 (rótulo
25,57) · Q2b 26,60 · Q3 27,35 (Enviar 28,35) · Q3d 28,75 (voz 28,85) · Q3r 30,14 ("Ya salió." 30,24 / "En septiembre." 31,15) ·
Q4 32,27 · Q4g 33,15 (voz 33,23) · Q4r 34,57 (escribe 34,65; manda 35,03: el globo enviado queda 0,62 s) · Q4c 35,65 (18 → 8
35,93 → 0 36,21) · Q5 36,65 · Q5n 37,65 (voz 37,75; rótulo "Falta: 7 meses" 37,90) · Q5r 39,80 ("Mirá tranquilo." 39,92) · Q5g
41,05 · C 41,67 (VENCE 42,05; línea chica 43,60).
Recortes: Q1 -0,25 · travelling P3 2,0 → 1,8 · Q4c 1,15 → 1,0 · Q5 antes de Q5n 1,15 → 1,0 · pausa antes de Q4 0,18 → 0,12 ·
"Venció en octubre." entra 0,18 s antes (el trapo va por la mitad). Remates y pausa de 0,6 s sin tocar.

### A. Voces (partes/procesar.sh; elegidas con renders/qa1-sonido/stt.mjs, sin speechContexts, y f0 con parselmouth: NADIE las escuchó)
- A1 n3 = 03-nico-c, atempo 1,10 (1,43 s): "Venció en octubre." 0,97.
- A2 r5 = 05-ruben-b, atempo 1,08 (2,19 s) y +1,5 dB: "la oferta era en septiembre Nico" 0,91 ("era" 0,91, "en" 0,86).
- A3 r12 = 12-ruben-c (f0 mediana 99 Hz; la b tenía 194): la segunda sílaba es más fuerte que la primera (82 dB contra
  70-79). Se generaron 3 tomas "Mirá, tranquilo." (partes/12m-ruben.txt, lineas-r1a.tsv: el tono del plan + "la A de mirá bien
  acentuada… voz bien grave"): a = pausa interna de 0,3 s y f0 hasta 198; b = 153 Hz de mediana, picos de 247; c = 111 Hz pero
  el pico de tono y de intensidad cae en la primera sílaba. Ninguna supera a la 12-ruben-c: queda esa. El STT escribe "Mira"
  (no pone tildes): el voseo no está verificado de oído.
- A4 n1 = "Jefe," de 01-nico-e + 0,12 s + "atrás de la mayonesa hay más mayonesa." de 01-nico-c, atempo 1,08 (2,66 s), el
  mismo archivo en P1 y Q2. Tomas nuevas d/e/f (lineas-r1b.tsv): d pierde "más"; e es la única donde se oye "Jefe" (0,83) y
  "hay" (0,96) pero dura 3,94 s; f "Jefe" 0,29. La c entera (la propuesta del revisor) se oye "Qué se atrás…". El empalme
  está armado en procesar.sh; sin sesgo: "Jefe atrás de la mayonesa hay más mayonesa." 0,91 (suelta y en la mezcla).
  **Para escuchar:** el empalme entre dos tomas (la pausa después de "Jefe,"); si se nota, la alternativa es la e entera con
  atempo 1,15 (2,94 s, +0,56 s en total) o la c.
- A5 ganancias por línea en gen.mjs (`GV`): n1 -1 · n3 +0,5 · n4 -0,5 · n6 +2 · r2 +1,2 · r5 +1,5 · r7 +0,2 · r9 +0,5 · r10 +0,5
  · r12 +1,3 · r13 +2. Medido en el stem de voz, integrado por línea (con la ganancia final): de -7,7 a -7,1, o sea
  todas dentro de ±0,3 LU.
- A6 CORTE sale solo (silencedetect): r2 0,85 · n6 0,96 · r9 0,84 · r10 0,91 · g11 1,42. STT sin sesgo sobre la mezcla final, línea
  por línea: se oyen las 13 (16 con las repetidas); la más floja es r2 "mejor más stock" (0,63, la misma toma de antes).

### B. Texto
- B1 galletitas sucias: LOTE 0120 · ENTRÓ: 20 ENE · VENCE: 20 AGO (rojo apagado) + sello VENCIDO propio (`selloGal`); las
  telarañas van a las esquinas de abajo y una chica arriba atrás: se lee "GALLETITAS DE AGUA". plan.md, guion.txt y esta nota
  actualizados (el "0603 / 03 MAR" de más arriba ya no existe).
- B2 "08 SEP" (LOTES.set). B3 "Dulce de leche 1 kg · Lote 0728 · 30 OCT · 12 cajas · Promo enviada". B4 rótulo "18 → 8 → 0" /
  "Salió todo ✓ · 3 clientes". B5 "4 meses seguidos".
- B6 "Falta: 7 meses": rótulo con guía a la etiqueta verde ("Vence en mayo" 50 px / "Falta: 7 meses ✓" 64 px) en Q5n y Q5g.
- B7 NO hecho: el rótulo "$ 96.000" no se adelantó a P2 (el sello queda 0,42 s y otro rótulo ahí ensucia y desordena con
  "Lo nuevo entró adelante" que viene enseguida). El rótulo sigue en P3 (8,15-8,75) con la guía al pallet vencido.
- B8 descripcion.txt: "60 cajas, $ 96.000 a la basura". guion.txt: tiempos reales, sin Darío ni pulgar.
- B9 portada: "En el depósito." / "¿Atrás hay otro?" en 2 renglones ("¿ATRÁS" / "HAY OTRO?"), sello DISTRIBUIDORAS; fondo
  limpio nuevo con los dos enteros, el pallet vencido, sus telarañas y la etiqueta con el sello (ver la `nota` de
  portada.json, incluido el truco de los caracteres invisibles para que portada.mjs no lo parta en 3 renglones).

### C. Arte (assets/tres.js)
- C1/C6 P4 y Q3d: Nico 0,37 m más lejos del pallet (NP4) y la mano en una caja más abajo; cámara frontal más baja y
  apuntando más arriba (los dos enteros, pies en ~82 % del alto). La telaraña queda entre los dos, sobre el pallet.
- C2 P5/Q5n: el brazo de Nico baja estirado hacia el pallet de atrás (ya no vuelve doblado al cuello). Es un gesto hacia
  abajo, no un brazo horizontal: horizontal tapaba la etiqueta.
- C3 Q2b: el rótulo entra en Q2i (25,57) y sigue en Q2b (1,78 s en total); el celular de Q2i ocupa 53 % del alto para que
  entren la burbuja, el celular y el rótulo sin pisarse. En Q2b Nico ya soltó el timón (la mano que lo buscaba era la que
  quedaba contra la mejilla), está lejos del borde y el pallet entra deslizando menos (la etiqueta no toca el borde).
- C4 el cartel colgante tiene dorso con el mismo texto. Además: quedó UNO solo ("FILA 3 · MAYONESA", el de la fila 2 se
  pisaba con este), más chico, colgado sobre el medio de la fila (z -1,5), y solo se muestra en P1, Q2 y P5r (`CARTELES`,
  fuera de `fusionar`): en los otros planos quedaba cortado por un borde o detrás de una burbuja. En P5r no entra en cuadro.
- C5 cuadro 0 (P1/Q2): Nico entero con la transpaleta, el cartel entero entre el chip y las burbujas, Rubén más adelante
  (más grande, llena la mitad de abajo), telarañas más gruesas en el pallet gris. **Límite:** el pallet vencido sigue siendo
  chico (está a 7 m al fondo de la fila; en un cuadro vertical no entra más grande sin perder a los personajes): se lee
  como el pallet gris del final con sus telarañas, a la derecha, sin burbujas encima.
- C6 P5/Q5n (cámara baja, Nico grande), Q4c (más cerca, el pallet ocupa ~70 % del ancho), Q4g (más cerca y más arriba:
  el mostrador es el 6 % de abajo).
- C7 "Mandame 10": globo con margen, el pulgar fuera, queda 0,62 s.
- C8 las cajas salen deslizando y achicándose (0,24 s por tanda) con su sonido; el pallet vacío queda hasta el corte; la
  etiqueta se achica con la primera tanda.
- C9 etiqueta del pallet de 18 cajas más chica (entra en las dos capas). P4r y Q3r: cámara por el pasillo (atrás quedan el
  muelle y el camión, sin pedazos de etiquetas), Rubén gira un poco más hacia Nico (`GR` 2,6); en Q3r la mano agarra el
  celular más abajo y se lee "Enviada ✓".
- C10 calendario con la hoja "13", entero, detrás del monitor; el reloj se corrió a la izquierda.
- C11 el brazo del trapo entra desde el borde derecho; el sello es más chico, cae dentro de la etiqueta y no pisa la fecha
  (los renglones suben cuando la etiqueta lleva sello).
- C12 sin cuadro vacío entre rótulos; la guía apunta al pallet vencido (debajo de su etiqueta).
- C13 la lengua de Rubén más apagada; en P4 la boca cerrada mientras habla Nico.
- C14 el chip "12 de julio." entra 0,1 s antes de que termine el iris (ya se ve la escena); Q1: Nico al costado del pallet
  (se ve el pallet con su etiqueta), manos en las esquinas de abajo de la tablet, cara contenta.
- C15 Q1t, Q2i y Q3: tablet y celular contra la pared lisa (sin textos gigantes atrás), más chicos y más arriba (el rótulo no
  los tapa), la mano que toca descansa fuera de cuadro; "Después: Lote 0815 / vence 15 NOV" en navy de 46 px del lienzo; la
  burbuja de Q2i (y la de Q4r) con cola hacia la mano.
- C16 la pizarra de la rotisería se corrió fuera del encuadre; Q4c sin pedazo de etiqueta en el borde; Q5g festeja con el
  otro brazo (lejos del borde).
- C17 margen mínimo de las burbujas 70 px (`ponerGlobo`).

### D. Sonido (gen.mjs)
- D1 se sacaron los dos sorbo.wav (en P1 queda el gesto mudo; en Q5r no hay gesto). D2 metal y madera en 0,00 con techo -44.
- D3 el sello cae en fin(n3) + 0,05. D4 cama más estable: CAMA 11 → 8 dB, HUECO_K 0,6 → 0,42 con rampas de 0,35 s (la cama
  sube ~3 dB al entrar la voz en vez de ~6). D5 whoosh corto (-42) en el festejo de Nico.
- Mezcla (`MEDIR=1 node gen.mjs`, medir.py, medir-sfx.py): -14,2 LUFS · LRA 6,2 LU · pico -2,9 dBFS · mediana voz-resto +25,8
  LU · mínimo +12,3 LU · máximo sin voz -31,5 LUFS. `check --json`: 0 errores.

### Lo que NO se arregló o queda dudoso
- B7 (ver arriba). C5: el pallet vencido del cuadro 0 sigue chico.
- Ninguna voz se escuchó: sobre todo el empalme de n1 y el voseo de "Mirá tranquilo.".
- Q2b tiene pared lisa en el 25 % de arriba (sin cartel); P5/Q5n: el gesto de Nico es hacia abajo.
- Las manos de los insertos siguen siendo las manoplas de siempre.

## Ronda 3 de corrección (01-12, sobre revision-r3.md)
Manda sobre lo de arriba donde choque. Verificación: renders/prev/pelo, dbg, r3a (52 cuadros de la capa 3D en todos los planos
tocados), r3b (reveal de P5/Q5n, trapo, dedo en Guardar), cams (encuadres probados), renders/snap/cortes3 (62 cuadros con la
capa HTML: el anterior y el siguiente de cada corte, el iris, el cierre). `check --json`: 0 errores. No se renderizó el mp4.

**Duración: 45,5 s (igual).** Parte 1 0-17,08 · cartel 17,08-19,29 · parte 2 + cierre 26,21 s (58 %). Cortes nuevos: P3 6,88 (2,0 s)
· P4 8,88 · P4r 10,6 · P5 13,52 · P5r 15,74 · Q1 19,29 · Q1t 19,54 (Guardar 20,36) · Q1e 20,79 · Q2 21,41 · Q2i 24,94 · Q2b 26,62 ·
Q3 27,37 (Enviar 28,17) · Q3d 28,82 · Q3r 30,21 · Q4 32,3 · Q4g 33,12 · Q4r 34,54 · Q4c 35,62 (18 → 8 35,98; → 0 36,32) · Q5 36,95
· Q5n 38,55 · Q5r 40,7 · Q5g 41,95 · r13 42,36 · C 42,51 (VENCE 42,68). Compensado con: cola final 0,46 → 0,3, P5r 0,1 menos,
cartel 0,1 menos, Q1t 0,15 menos y r13 más corta.

### Arte
- 1 (ALTA) nuca de Rubén: en la COPIA de este reel (`herradura` de assets/tres.js; personajes.js sin tocar) una cáscara lisa
  canosa cubre la nuca desde la altura de las orejas hasta el cuello (detrás de las orejas); las bolitas quedan como borde de
  arriba. De espaldas (P5r) se lee pelo; de frente no cambia (renders/prev/dbg).
- 2 Q4c: las cajas suben y se achican hacia arriba (no se hunden entre las tablas) y cada tanda termina justo cuando cambia el
  contador (18 → 8 a 35,98 con 8 cajas; 18 → 8 → 0 a 36,32 con el pallet vacío); tic, caja y whoosh sincronizados; el estado final
  queda 0,63 s.
- 3 P5/Q5n: Nico señala atrás y abajo, al pallet de las galletitas (no la pared).
- 4 P2: antebrazo de largo normal + brazo + manga corta verde y hombro (entra desde el borde derecho); trapo crema más chico y
  más abajo: no tapa "LOTE 0712".
- 5 Q1t: el dedo llega a "Guardar" (objetivo corregido); toca a 20,36.
- 6 cierre: sin la franja navy; plano medio de Rubén con push-in lento que llena el cuadro; la tarjeta "Comentá VENCE" sobre el
  pecho (y 1010) y la línea chica debajo; abajo se ve su cuerpo, no navy liso. Cierre 2,99 s (corte J: "Comentá" arranca 0,15 s
  antes del corte, sobre el festejo de Nico); tarjeta 2,82 s.
- 7 cuadro 0: cámara más baja y más cerca (la fila y los pallets más grandes, Rubén y Nico enteros), cartel "FILA 3 · MAYONESA"
  1,5 → 2,1 m. **Límite:** el pallet vencido del fondo sigue chico (está a ~11 m); el dolor se lee en P2.
- 8 etiqueta del pallet de julio (Q1/Q1e): "VENCE: —" hasta que se guarda en la tablet; todas las etiquetas con un poco de luz
  propia (emissive 0,28): se leen crema, no gris.
- 9 P3: el travelling con pausas (~0,3 s quieto en cada etiqueta NOV/OCT/SEP/JUL), 2,0 s; el rótulo "60 cajas" entra cuando la
  cámara ya llegó a julio (8,48), con la guía anclada en el pallet.
- 10 P4/Q3d: la fila 2 va de tres pallets de alto (llena la pared de atrás); Q1 más cerca (fov 52 → 46); Q2b: Nico al timón de la
  transpaleta (mano derecha en el agarre, la otra señala la etiqueta).
- 11 insertos: tablet (Producto/Cantidad/Lote 40 → 52, Vence 56), celular de Rubén ("Lotes y vencimientos" 52, "a 35 clientes"
  54), chat de Graciela (mayorista 48, 10:02 48, Quedan 18/Vence 54, "Escribí un mensaje" 52, 10:03 ✓✓ 48). El 20 % de abajo del
  celular de Q3 y el ancho del de Q2i no se tocaron.
- 12 y 18 (y sonido 3): P5 y Q5n arrancan cerrados en Nico (las galletitas fuera de cuadro) y con "atrás hay otro." la cámara
  abre y gira al pallet: la etiqueta (VENCIDO en P5, verde en Q5n) y el rótulo "Vence en mayo · Falta: 7 meses" se revelan con
  la frase. Sin el pie "Falta: 7 meses" de 20 px dentro de la etiqueta.
- 13 (y guion 1): galletitas limpias LOTE 1010 · ENTRÓ 10 OCT · VENCE 10 MAY (antes del 13 del calendario).
- 14 P4r/Q3r: Rubén centrado, fov 44 → 47 (la oreja no toca el borde). El fondo del muelle queda (es el contraplano correcto).
- 15 el rótulo "60 cajas" de P4 bajó a y 1600.
- 17 el texto del cartel se va 0,09 s más tarde: entra el iris enseguida, sin cuadros de verde liso.
- 16 (Graciela: triángulo del delantal, azulejos) NO se tocó.

### Sonido
- 1 cierre: ver arte 6. 4 voces: r9 nueva = "Ya sé." de 09-ruben-r3d + "Es la que sale primero." de 09-ruben-r3c, atempo 1,1
  (2,18 s, f0 mediana ~115 Hz; la vieja 150) · r13 = 13-ruben-r3a, atempo 1,18 (2,83 s, 113 Hz; la vieja 147). Tomas nuevas con
  partes/lineas-r3.tsv (tono "muy grave, baja y cansada"). STT: "Ya sé es la que sale primero" y "Comenta vence y te mando cómo
  funciona para tu distribuidora". f0 medido con autocorrelación (script fuera del repo). NADIE las escuchó.
- 2 panel "Vence este mes" 1,0 → 1,6 s (rótulo 1,4 s). 7 "Enviada ✓ · 35 clientes" 0,3 → 0,65 s (Enviar a +0,8).
- 5 huecos: HUECO_K 0,42 → 0,3, la música de la parte 1 -40 → -38,5; en Q1 la cama baja un poco (dings) y el motor -54. Huecos de
  -33/-36 a -31/-34 LUFS.
- 6 P1/Q2: push-in más marcado (y la cámara nueva del cuadro 0).
- 8-11 (escuchar n1, r7, "más stock") NO se tocaron.
- Mezcla (`MEDIR=1 node gen.mjs`, medir.py, medir-sfx.py): mediana voz-resto +25,9 LU · mínimo +16,4 LU · máximo sin voz -31,1.

### Guion, portada, descripción
- guion 1 = arte 13. guion 2 (mayonesa a 3 meses) y 3 NO se tocaron.
- Portada: `sello_top` 292 → 318 px (la esquina del sello queda ~y 292); fondo limpio regenerado según la `nota` (con el pelo
  nuevo y la fila 2 de tres de alto) y portada.png rehecha (desde la raíz del worktree, con el candado).
- descripcion.txt: 1.ª línea "Comentá VENCE…", 2 líneas, la línea de la videollamada y 5 hashtags.

### No resuelto / para revisar
- Arte 7: el pallet vencido del cuadro 0 sigue chico. Arte 16 sin tocar. Las manos de los insertos siguen siendo manoplas.
- El corte J del cierre ("Comentá" 0,15 s sobre el festejo de Nico) y las voces nuevas, sin escuchar.
- Hay que renderizar el mp4 y repetir QA sobre el render.

## Retoque final (01-12, sobre el QA de arte de renders/qa4/arte)
Verificación: renders/prev/ret y p0 (capa 3D), renders/snap/ret2 y ret3 (con la capa HTML: cuadro 0, P1/Q2, cierre 42,55-45,45,
Q4c, Q2i). `check --json`: 0 errores. Duración y audio sin cambios (45,5 s). No se renderizó ni se commiteó.
1. (ALTA) Cierre: cámara más abierta (2,2 → 2,15 m, push-in chico) mirando a y 1,15: la cabeza entera arriba (y ~250-1060, orejas
   adentro hasta 45,45) y la tarjeta "Comentá VENCE" baja a y 1150 (sobre la panza): boca y bigote siempre libres. La línea chica
   pasó a y 1585.
2. P4r/Q3r: luz de relleno de frente (`rellenoR`, solo en esos dos planos): la piel ya no queda marrón a contraluz, igual que en
   P1/Q2/C.
3. P4 (y Q3d): cámara más atrás (x 5,8 → 6,6, fov 50, mira a y 1,3): entran los dos enteros con margen y el rótulo "60 cajas"
   (y 1600) queda debajo de los pies.
4. Cuadro 0 (y Q2): cámara nueva (Nico entero con margen a la izquierda, Rubén a la derecha). El cartel "FILA 3 · MAYONESA" se
   corrió 1,05 m a la derecha y bajó a 1,8 m de ancho, y la burbuja de Nico va más cerca de la cabeza: no se pisan. **Límite:** el
   pallet vencido del fondo sigue chico.
5. BAJA: P5/Q5n arrancan con fov 43 (Nico sin tocar bordes); Q1 fov 49; el monitor de Q5 llena 0,78-0,86 (no toca los bordes);
   en Q4c las cajas se ocultan a 0,28 de su escala (sin miniaturas flotando); en Q2i el celular más chico (0,49) y la burbuja a y
   270 (no pisa la esquina). Q3d entra con la cámara nueva de P4.

## Retoque final 2 (01-12, sobre renders/qa5/arte)
Verificación: renders/prev/ret4 (capa 3D en P5, Q5n, Q1, Q4c, la entrada a Q5 y el cierre) y renders/snap/ret5-ret6 (con la capa
HTML). `check --json`: 0 errores. Duración y audio sin cambios (45,5 s). Sin render ni commits.
1. P5/Q5n: la cámara cerrada de arranque (CAM_P5N) más abierta (fov 45) y centrada en Nico: hombros, brazos y pelo con margen a los
   dos lados. Además, las etiquetas de las galletitas (la sucia en P5, la verde en Q5n) se muestran recién 0,1 s antes de "atrás hay
   otro." (antes asomaba un filo en el borde derecho).
2. Entrada a Q5: la medialuna navy era el reloj de pared de la oficina asomando por el borde: el reloj no se ve en Q5.
3. BAJA: Q4c, las cajas se van al 60 % de su recorrido y achicadas solo hasta el 76 % (sin miniaturas en vuelo) · Q1, la cámara mira
   más hacia Nico (más margen a la izquierda) · cierre, Rubén sin mate y con el brazo al costado: nada asoma junto a la tarjeta.
