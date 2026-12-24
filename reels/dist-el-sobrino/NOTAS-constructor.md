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
Portada: dos cuadros limpios (`LIMPIO=1 VER=cam:0.08,1.5,1.55,0.05,1.18,-1.7,46` en 20,6 y `VER=cam:-59.8,1.5,1.35,-59.8,1.27,-1.4,48` en 15,3), recortados a 540 px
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
