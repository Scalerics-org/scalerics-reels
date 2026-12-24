# dist-el-sobrino · notas del constructor (24-12) · avance en la rama reel/dist-el-sobrino

Forma de dist-un-paquete. Todo sale de `node gen.mjs` (assets/tiempos3d.js, compositions/*.html, index.html, assets/audio/mezcla.wav). La escena 3D se
ARMA con `./mk.sh`, que concatena `partes/tmp/t-*.js` en `assets/tres.js` (editar las partes):
- `t-cab` imports · `t-head` utilidades, oficina (paredes navy claro, techo a 3,35, calendario "CUMPLE RAFA", silla móvil), depósito · `t-mundo` la casa de Rafa
  (ventana, banderines, globos, torta con la vela "27", regalo), los pallets "SIN FACTURAR", el atril · `t-mano` manos enteras (de ferreteria-cosito, más la "abierta") ·
  `t-luces` · `t-pers` Rubén, Nico y Rafa (lentes y gorro) · `t-tarj` globos (cola lateral: objetivo `[x, y, "lado"]`) · `t-ui` · `t-pant` monitor y celulares ·
  `t-cam` · `t-escena` textos, PLANOS, poses (`estados()`) · `t-render`.
- Rafa: `ELENCO.rafa` en assets/personajes.js.

## Comandos (desde reels/dist-el-sobrino)
```
bash partes/reintentar.sh ; bash partes/medir-tomas.sh   # ya hechos, NO repetir (partes/rec/medidas.tsv)
bash partes/procesar.sh          # assets/voice/ desde las tomas elegidas (sin STT)
./mk.sh ; node gen.mjs           # SINAUDIO=1 sin mezcla · MEDIR=1 stems · LIMPIO=1 / VER=cam:… portada
python3 medir.py ; python3 medir-sfx.py assets/audio/mezcla.wav assets/audio/stem-voz.wav ; python3 lineas.py
./pv.sh "t1,t2" nombre           # solo 3D, rápido · ./snap.sh "t1,t2" nombre && ./hojas.sh renders/snap/nombre
./pasada-snap.sh q 0.5 0.1 ; ./snap.sh "$(python3 cortes.py)" ct
FPS=15 bash paso10.sh            # por defecto 30 · ./wip.sh "<paso>" guarda en la rama
```
Portada: dos cuadros limpios (`LIMPIO=1 VER=cam:0.08,1.5,1.55,0.05,1.18,-1.7,46` en 21.57 y `VER=cam:-59.8,1.5,1.35,-59.8,1.27,-1.4,48` en 14.34), recortados a 540 px
y unidos con la costura en portada-src/fondo-limpio.png; después `SINAUDIO=1 node gen.mjs` y `node herramientas/portada.mjs dist-el-sobrino` desde la raíz.

## Voces (elegidas por STT y duración; nadie las escuchó)
n1 01-b ×1,12 · r2 02-b · n3 03-a · f4 04-b ×1,1 · r5 05-a ×1,08 · f6 06-a · r7 07-b ×1,08 · f8 08-a · f9 09-b · n10 10-a ×1,08 · r11 11-a · n13 13-c ×1,06 · r14 14-b · n15 15-a ·
r16 16-b · n17 17-a · r18 18-a · n19 19-b · r19 19b-b · r20 20-b · f21 21-d ×1,08 · r22 22-a ×1,05 · f23 23-b · r24 24-a ×1,1 · cartel: ya-lo-cargo ×1,08. 13 y 21 llevaron c y d.
Dudosas: f21 (a y b: "qué hora es"; la d: "qué errores", que suena igual a "qué error es"), r20 (el STT solo oyó "Rafa", sin el "Uh"), r24 ("comentar Rafa").

## Duración y planos (r1): 52,8 s
Parte 1 0-21,87 · cartel 21,87-24,09 (2,22) · parte 2 24,09-49,42 · cierre 49,42-52,8 (3,38). **Parte 2 + cierre 28,7 s = 54,4 %.**
Pausas: antes de "No me acuerdo." 0,86 s sin música · "ERROR 8" a la vista ~1,1 s · mate antes de "Avanzamos." 1,1 s · antes del calendario 0,4 · antes de "¿Quién habla?" 1,02 s sin música.
Planos (s): P1 0 · P2 4,3 · P2i 9,5 · P2c 10,6 · P2r 12,3 · P3 15,6 · P3s 17,5 · P3r 19,5 · Q1 24,1 · Q1i 27,4 · Q1r 29,8 · Q2 31,1 · Q3 34,0 · Q3i 35,3 · Q3b 37,5 · Q3c 39,9 · Q3r 40,8 · Q4 42,4 · Q4p 47,0 · Q4c 48,8 · C 49,4.

## Qué cambió del plan
- **Pedido del coordinador:** sin respaldo, soporte ni equipo. Q3 es la regla del flete; "A nadie."; "Un sistema que entienden todos".
- La factura suma "Flete: sin cargo" (coincide con la regla: $ 41.700 pasa los $ 30.000). Ninguna otra cifra nombra un flete.
- La casa de Rafa tiene la pared cálida, no navy clara: con la oficina navy, las dos mitades se confundían. Se sumaron banderines, globos y un regalo.
- Entre el 7 y el 8 el monitor dice "Abriendo" con una barra. "DISTRIBUIDORAS" está hasta 1,35 s (no 1,5): así entra la segunda línea de la burbuja de Nico.
- El celular de Rafa mira a cámara, recostado en el regalo: es una licencia, él lo ve casi de canto. En el cierre el monitor está acercado a Rubén.
- El calendario dice 30 (cualquier lunes con 4 h de diferencia con Barcelona).
- Portada: partida vertical, Rubén a la izquierda y Rafa a la derecha (uno arriba del otro no entraban en la mitad de arriba).

## Mezcla
Sobre el mp4: -13,95 LUFS, pico -2,5 dBTP. medir.py: mínimo voz-resto 14,1 LU. medir-sfx.py: máximo sin voz -32 LUFS. STT gastado: 107 s (52 tomas, medidas una sola vez).
Render r1 (15 fps): 792 cuadros, 16 min 35 s contando la espera del candado.

## Pasadas propias
- Armado (pv.sh): gorro cortado arriba, monitor más ancho que el cuadro, celular de Rafa cortado, colas de burbuja que no llegaban a la boca, monitor fuera de cuadro en el cierre.
- Pasada 1 (cada 0,5 s desde 0,1): el chip tapaba "Fideos", el cursor tapaba "sin cargo", el rótulo rojo tocaba el chip, burbujas sobre el pelo de Nico, la bombilla suelta detrás
  de la tarjeta, el mate que no llegaba a la boca, el reloj asomando detrás del monitor.
- Cortes (un cuadro antes y uno después): panel vacío en su primer cuadro, mate de Rubén cortado en los planos a dos, monitor cortado en el cierre.
- Pasada 2 (cada 0,5 s desde 0,35): las burbujas tapaban las llamas de la vela, "Pero no la toquen." pisaba la torta durante el acercamiento, franja de techo, bombilla debajo de la boca.
- check: 0 errores.

## Dudoso
- Voces sin oído humano (arriba).
- La mitad de abajo de la partida cambia poco: hay miradas, parpadeos y un acercamiento suave.
- El calendario "CUMPLE RAFA" se lee desde el cuadro 0, como pide el plan: puede adelantar el chiste.
- En los planos a dos asoma un zapato de Nico abajo. Los puños de Rafa y la mano izquierda de Rubén son los del modelo de siempre.
- La respuesta de la regla (4 renglones) está 2,2 s: se lee, justo.

## Corrección r1 (revision-arte-r1, revision-sonido-r1, revision-guion-r1 + decisiones del coordinador)
**52,8 s** · parte 1 0-21,72 · cartel 21,72-23,94 · parte 2 23,94-49,59 · cierre 49,59-52,8 (3,21) · **parte 2 + cierre 28,86 s = 54,7 %**. (Lo de arriba es la r1.)
- **Guion:** sin "A nadie." (Nico pregunta, Rubén abre la boca, mira el calendario, "Uh… Rafa.") · Berlín en chip, guion, plan, fuentes y descripción · calendario 28 ·
  panel con chip "11:30." y la regla "hoy 11:10" · descripción "pedidos, precios y reglas" · 07 queda en "¿Qué hace?" (hacía falta el tiempo) · flete arriba del total.
- **Arte ALTA:** A1 las mechas y las llamas salen del borde de arriba del "27" (calculado con la caja de la geometría).
- **Arte MEDIAS:** M1 monitor del cierre sobre un archivador, entero en cuadro · M2 cola lateral blanca a la altura de la boca · M3 ojo cerrado 0,52 s · M4 P3 2,45 s, el segundo
  rótulo se suma debajo, "SIN FACTURAR" más abajo · M5 Nico más cerca de Rubén y cámara centrada: los dos enteros · M6 celular con marco oscuro, esquinas redondeadas, foto y botón rojo.
- **Arte BAJAS:** B1 regla 2,62 s · B2 cola hacia Rubén, rótulo más arriba · B3 "ERROR 7" 0,42 s · B4 bombilla en la boca · B5 "¡Te acordaste!" en una línea · B6 y B7 (Nico mira a Rubén en los
  dos tramos) · B9 teclado y mouse bajo la mano de Rubén · B10 menos piso · B11 más interlínea en la portada.
- **Sonido:** voces nuevas 03-e, 05-e ×1,12 (pausas recortadas), 20-d ×1,06 (el "Uh" acortado, pausa de 0,4), 24-c ×1,17; medidas una sola vez · el tilde aparece con el ding · 0,36 s entre "No me acuerdo."
  y "Pero no la toquen." · 0,2 s después de "¿Quién habla?" · stinger +3, tono +2 · 04, 20 y 21 más bajas, 15 y 17 más altas · burbuja de 20 en dos tiempos.
- **Sin corregir:** B8 de arte (hilo vertical de un cuadro en 4,67: no lo encontré en el código ni en los cuadros nuevos) · "CUMPLE RAFA" legible desde el cuadro 0 (guion B2) · cierre 3,21 s.
- **24 ("Comentá"):** las cinco tomas dan "comentar" o "comenta" en el STT; "comentar" es compatible con el acento en la última, pero falta un oído.
- **Pasadas:** armado (pk.sh), q3 (cada 0,5 s) y ct2 (un cuadro antes y después de cada corte); en ellas salieron el rótulo encima del panel verde, "en altavoz" pisando el botón rojo y el monitor del
  cierre tapado por la cabeza. Después de ct2 no hubo cambios de imagen. check: 0 errores.
- **Render r2** (15 fps): 792 cuadros, 14 min 5 s. El primer pico dio -1,57 dBTP: se bajó el limitador de la mezcla (0,68 a 0,6) y se reemplazó SOLO el audio del mp4 crudo (`SINRENDER=1 bash paso10.sh`).
  Final: -14,0 LUFS, pico -3,7 dBTP, sin voz máximo -31,8; voz-resto mínimo 11,6 LU. STT acumulado: 139 s. Mp4 mirado a 2 cuadros por segundo.

## Arreglo final (sobre revision-arte-r2 y revision-sonido-guion-r2) · 52,8 s, sin cambio de tiempos
- **N1** "Uh… Rafa." va en un renglón: al crecer entra arriba de la cabeza y conserva la cola (en dos no entraba y `hablar()` la corría sin cola). **N4** la burbuja de Nico cambiaba de texto un cuadro antes de que
  subiera su piso: ahora los dos a la vez. **M5** plano a dos fijo (`D2`), Nico en x 0,94 con los brazos más juntos y el calendario 5 cm a la derecha: enteros, sin tocarse, "CUMPLE" completo.
- **N2** los mechones que asomaban por el cono se hunden bajo el borde (cálculo en `t-pers`). **B2** cola horizontal hacia el borde derecho, donde está Rubén; sin portalápices en ese inserto. La sombra de las colas
  laterales caía para arriba: corregida en todas. **N3** sin bolitas de pelo junto a la oreja. **N5** 36 px más entre el número y el "$". **B8** el hilo era la cinta del regalo vista justo de canto: se giró.
- **Sonido:** stinger otros +3 dB · sin el ding de 49,09. personajes.js: "vive en Berlín".
- **Queda:** "Comentá" (24) sin oído humano · "CUMPLE RAFA" legible desde el cuadro 0 · cierre 3,21 s · en el plano a dos sobra pared arriba y escritorio abajo (es lo que cuesta que entren enteros).
- Verificado con ct3 (un cuadro antes y después de cada corte) y cb (tres cuadros en cada cambio de texto). check 0 errores.
- **Render FINAL** (30 fps): 1584 cuadros, 25 min 3 s. Mp4: -14,0 LUFS, pico -2,9 dBTP, sin voz máximo -31,7. Mirado a 2 cuadros por segundo. Portada regenerada.
