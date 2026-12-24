# taller-ya-que-estas · notas del constructor (24-12) · wip en reel/taller-ya-que-estas

Forma de taller-la-de-diez. Todo sale de `node gen.mjs` (assets/tiempos3d.js, compositions/*.html, index.html, assets/audio/mezcla.wav).
**`gen.mjs` se arma con `python3 partes/tmp/mkgen.py`** (parte del gen.mjs de taller-la-de-diez y le aplica los cambios): o se edita mkgen.py, o
se deja de usarlo y se edita gen.mjs, pero no las dos cosas. La escena 3D se arma con `./mk.sh` desde `partes/tmp/t-*.js` (editar las partes, nunca tres.js):
- `t-head` infraestructura y taller (elevador corrido a x = -3,45, banco al fondo, vereda de enfrente con cielo y toldos, piloto con marco) · `t-mundo` lo
  nuevo: el auto de Walter DE COSTADO y todo escrito en su marco (`AW(a, y, b)`: a metros hacia afuera del lado del conductor, b hacia la
  trompa; `AP`, `camA`), piloto con dos estados (`pilotoI`), `LIMPIA` (pivotes), `RESP` (respaldo que se vence), `VID` (vidrio cerrado), `crearBidon`,
  `CARRO` · `t-pantallas` `dibujarSuma` / `dibujarLista` / `dibujarCobrado` / `dibujarChat` · `t-escena` lugares, `CARR` (dónde está el carrito en
  cada plano), globos, cámaras, PLANOS · `t-poses` (`caerWalter`) · `t-render`.
- El contador "Ya que estás × N" y el total en pesos son HTML (`CONT` en gen.mjs).

## Comandos (desde reels/taller-ya-que-estas)
```
bash partes/reintentar.sh ; bash partes/medir-tomas.sh   # ya hechos, NO repetir (partes/rec/medidas.tsv)
bash partes/procesar.sh          # assets/voice/ desde las tomas elegidas (sin STT)
python3 partes/tmp/mkgen.py ; ./mk.sh ; node gen.mjs     # SINAUDIO=1 sin mezcla · MEDIR=1 stems · LIMPIO=1 portada
python3 medir.py ; python3 medir-sfx.py assets/audio/mezcla.wav assets/audio/stem-voz.wav ; python3 lineas.py
./pk.sh nombre crac+0.1 q5e+0.5   # solo 3D, tiempos relativos a los beats · ./pv.sh "t1,t2" nombre
./snap.sh "$(python3 cortes.py)" cortes ; ./pasada-snap.sh p1 0.5 0 ; ./cxc.sh nombre desde hasta
FPS=15 bash paso10.sh ; bash wip.sh "<paso>"
```

## Voces (elegidas por STT y duración; nadie las escuchó)
Óscar Charon · Maxi Puck · Walter Umbriel · cartel Rasalgethi. Toma y tempo en `partes/procesar.sh`. STT gastado: 122 s (60 tomas, una vez cada una).
05, 06, 13, 18, 22 y 23 llevaron tomas c y d.
- **w5 "Ya que estás…"**: las cuatro tomas de la 05 se oían mal en el STT; se usa el arranque de la 04-b.
- **w23 "Y sí. Ya que estoy."**: la toma d lo dice dos veces; queda la primera, con una risita en el medio.
- **Dudosas:** o18 "Que dale." (el STT oye "Qué vale"), o3 "Una pavada." (oye "pavada"), o9 (oye "ya que estoy"), w20 (oye "bárbaro Óscar nos vemos").

## Duración y planos (r1): 53,0 s
Parte 1 0-23,6 · cartel 23,6-26,08 · parte 2 26,08-49,78 · cierre 49,78-53,0 (3,22 s). **Parte 2 + cierre 26,9 s = 51 %.** No hizo falta sacar la bocina ni "Ah.".
P1 0 (push al piloto desde 3,01) · P1o 4,17 · P2a 5,13 · P2b 7,54 · P2c 8,48 (crac 9,44) · P2d 10,81 · P2o 12,91 · P3 13,97 · P3o 14,91 (rótulo
16,3-18,6) · P3m 17,68 · P3i 20,05 el bidón · P3w 20,91 · P3x 22,7 · Q1 26,08 · Q1o 28,03 · Q1t 29,02 · Q2 30,88 · Q3a 32,52 · Q3b 33,42 · Q3c 34,28 (crac 34,58)
· Q3d 35,74 · Q3o 37,74 · Q4 38,82 · Q5 41,32 · Q5o 43,32 · Q5e 45,44 (pausa) · Q5p 46,16 · Q5w 46,9 · Q5t 48,48 · C 49,78.

## Qué cambió del plan
- **El bidón y la tablet van en un carrito de herramientas**, no en el banco: así están en primer término en P1, P2a y P3 (el banco fijo no entraba en
  los tres encuadres). El carrito cambia de lugar entre planos: va con Óscar de arreglo en arreglo.
- El auto está de costado (el lado del conductor a cámara), no de punta.
- El piloto amaga a prender dos veces en el push-in (el falso contacto de fuentes.md) y queda apagado.
- "Que ya que estoy." es Óscar solo a cámara con Walter atrás del vidrio, no un contraplano a dos con Maxi.
- Q5: Walter va hacia la puerta de su auto, no hacia el portón (irse a pie dejando el auto no se entendía).
- El total de Q3 lleva arriba el agregado ("+ Bocina · $ 400"); "12:20" va en la cabecera de la orden, no en un chip. · Pausa del bidón: 0,86 s.

## Mezcla
Mínimo voz-resto 14,7 LU (ventanas pareadas: 17,7). Murmullo del vidrio: la 07 con pasabajos de 520 Hz. Sin voz, el tramo más alto da -30,6 LUFS (29,5 s: música + tics del total), 0,4
por encima del techo de -31.

## Pasadas propias
- Armado (pv/pk): Walter de espaldas en el cuadro 0, la columna del elevador delante de la trompa, la burbuja de la bocina, el rótulo sobre la boca de
  Óscar, los brazos de Walter cruzados en la ventanilla, el carrito tapando la ventanilla en P2d, la rotación de la caída que quedaba pegada en los planos siguientes.
- La caída, cuadro por cuadro: la ceja atravesaba el marco, el cachete cruzaba el parante, las manos salían por la chapa de la puerta.
- Pasada 1 (cada 0,5 s desde 0 + cortes): burbujas pegadas al contador y cola sobre la cara de Walter en P1, segundo limpiaparabrisas fuera de
  cuadro, el ojo de Walter salía del contorno en Q5w, Óscar cortado en P2o, "Cobrado: $ 0" duraba 0,65 s (ahora 0,88).
- Pasada 2 (cada 0,5 s desde 0,25 + cortes): el pulso tapaba la "r" de Confirmar, Walter corrido a la izquierda en Q5w, el piloto prendido como mancha
  roja en Q5, la palma cortada en el cierre, un resto de manga al final de la caída.
- check: 0 errores.

- Mp4 r1 mirado a 3,75 cuadros por segundo (no cuadro por cuadro): sin cuadros vacíos ni texto fantasma. Render a 15 fps: 36 min. -14,0 LUFS, pico -3,0 dBTP.

## Portada
`LIMPIO=1 VER=cam:3.737,1.62,2.113,1.792,0.72,-1.466,50 SINAUDIO=1 node gen.mjs && ./snap.sh 2.75 portada` → portada-src/fondo-limpio-2.75.png,
después `SINAUDIO=1 node gen.mjs` y desde la raíz `node herramientas/portada.mjs taller-ya-que-estas`.

## Dudoso
- Voces sin oído humano (lista de arriba). · En P2c y Q3c el tercio de abajo es la puerta blanca lisa. · P2d / Q3d: Walter detrás del vidrio queda chico
  (cara de ~150 px) y Maxi roza el borde izquierdo. · P2a / Q3a: el parante le tapa parte de la cara a Walter. · P2b / Q3b: patente cortada ("4127").
- Caída: un cuadro (~9,59 y ~34,73) con un pedacito de manga suelto adentro del auto. · P3m: el ojo de atrás de Maxi asoma 2 o 3 cuadros al girar.
- El falso contacto del piloto dura 0,08 y 0,04 s: a 15 fps casi no se ve. · Q5: el carrito y el bidón quedan fuera de cuadro.
