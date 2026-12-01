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
