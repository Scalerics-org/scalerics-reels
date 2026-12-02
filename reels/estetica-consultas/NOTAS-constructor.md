# estetica-consultas · notas del constructor (02-12)

Proyecto con la forma de estetica-sesiones: todo sale de `node gen.mjs` (assets/tiempos3d.js, compositions/*.html,
index.html, assets/audio/mezcla.wav). La escena 3D entera está en `assets/tres.js`, armada con partes de
`reels/estetica-sesiones/assets/tres.js` (utilidades, set del centro, living, tarjetas pegadas a la cámara, insertos) +
lo nuevo. `assets/personajes.js` = el de estetica-sesiones con una opción nueva: `pestanasLifting` (siete arcos largos
curvados hacia arriba; Jimena en la foto y en Q3).

## Comandos (desde reels/estetica-consultas)
```
TOMAS="a b c" bash partes/reintentar.sh                              # tomas Gemini (de a una por la cuota)
LINEAS=partes/lineas-extra.tsv TOMAS="d e f" bash partes/reintentar.sh   # retomas de 09 y 10
bash partes/medir-tomas.sh      # recorta silencios a partes/rec/ y mide duración + "oyó:" (partes/rec/medidas.tsv)
bash partes/procesar.sh         # assets/voice/ desde las tomas elegidas (filtro de celular en j1 y j2)
node gen.mjs                    # todo; SINAUDIO=1 no rehace la mezcla; MEDIR=1 stems; LIMPIO=1 sin capa plana ni globos
python3 medir.py                # voz contra resto por tramos de 0,5 s (después de MEDIR=1 node gen.mjs)
./snap.sh "t1,t2,…" nombre      # snapshots con el candado
flock /tmp/hyperframes.lock node prev.mjs "t1;t2@px,py,pz,mx,my,mz,fov" renders/prev/x   # solo la capa 3D (FULL=1 a 1080)
flock /tmp/hyperframes.lock npx --yes hyperframes@0.8.206 render --workers 2 -o renders/estetica-consultas.mp4
bash paso10.sh                  # paso 10 (loudnorm en dos pasadas) → renders/estetica-consultas-final.mp4
```

## Duración
45,03 s. Parte 1 0-20,17 · cartel 20,17-22,47 · parte 2 22,47-45,03 = 22,56 s (50,1 %). Beats: P2 (celular, Sofía)
3,52 · P3 (Jimena, foto y audio) 8,27 · P3b (Lorena, "Divinas." 12,94, rótulo $ 17.100 13,87) 12,29 · P4 15,17 (cajón
18,09-18,92, vibra 19,02/19,37/19,72) · Q1 living 22,47 · Q1i chat del agente 23,32 · Q1j bandeja 26,27 · Q1k agenda
27,67 · Q2 29,17 · Q2i panel 31,58 · Q3 33,83 · Q3i 37,27 · Q3b 39,17 · C 41,17 (línea chica 42,54).
Para llegar al 50 % se sacaron del plan: la vista de la lista de mensajes al principio de P2 (queda el rótulo "Sin
contestar: 14 · desde el domingo a la noche"), el segundo "Lore, ¿arrancamos?" de P4 y la vuelta al living de las 23:47.
Voces aceleradas: l2 ×1,12, j1 ×1,18, j2 ×1,1, j3 ×1,08, l7 ×1,04 (ver partes/voces.md).

## Mundo / planos
Gabinete de estetica-sesiones: camilla derecha (Carolina de frente, respaldo levantado, toalla en las piernas, parches de
gel verde pálido bajo los ojos); Lorena parada a la derecha de la cabecera (0,5, -2,3) con guantes navy (material de las
manos cambiado, puño más claro; se los saca en Q3 en "Ya te contestó."); carrito nuevo con cajón a su derecha (0,98, -1,9,
rot -0,3) con el kit de lifting arriba (frasquitos 1 y 2, dappen, microcepillos, pinza, escudos) y toallas abajo; lámpara
lupa prendida detrás a la izquierda; Vale al fondo a la derecha con una pila de toallas. Living de Lorena en x = 30
(sillón crema, almohadones navy y verde pálido, mesita navy con el termo y el celular; Lorena con buzo verde apagado y mate).
P1 general (cuadro 0) · P2/P3 inserto del celular de Lorena (mano enguantada) · P3b Lorena de 3/4 · P4 plano medio
(Lorena, Carolina, carrito) · cartel · Q1 living (push-in a la mesita) · Q1i/Q1j inserto del celular (fondo navy de
noche) · Q1k inserto de la agenda · Q2 = P1 · Q2i inserto del panel · Q3 Jimena en la camilla con el espejo y Lorena ·
Q3i inserto del celular de Jimena · Q3b Jimena de cerca · C Lorena a cámara en la recepción.
La FOTO de Jimena es un render a canvas (512 px) del personaje con `pestanasLifting`, recortado al centro.

## Mezcla
Como estetica-sesiones (bus +6 dB → compresor → ganancia a -14 LUFS → limitador). Solo SFX del repo (vibra,
notification, cajón abre/cierra, key-press, click-soft, cero, ticks, pop, whoosh, stinger). Las vibraciones dentro del
cajón con pasabajos 1400 Hz. medir.py: mínimo +12,9 LU voz sobre el resto. Mezcla -14,1 LUFS, pico -3,2 dBFS.

## Pasadas propias
- Armado (prev.mjs, 8 hojas): Carolina con una vincha que le cruzaba la frente → sin vincha; parches blancos parecían
  anteojos → verde pálido más chicos; P4 con la cámara detrás del paño de la pared (columna navy en cuadro) → cámara
  dentro del gabinete; P3b con el brazo de Carolina en primer plano y después pegada al pelo de Lorena → cámara de frente
  a 3/4; la FOTO con la cara deformada por la cercanía → cámara más lejos y recorte; espejo de Jimena fuera de cuadro y
  después pegado a la cara → mano más baja y adelante, y lo deja sobre la toalla al agarrar el celular; living con la cara
  de Lorena cortada arriba y parpadeando al entrar → cámara más alta, sin parpadeo; Q2 con Lorena de espaldas → más de
  3/4; "Agenda de la semana" cortado → fit; "Te la pasó a vos" pisado por la consulta → tarjeta más alta; el globo del
  segundo audio quedaba hasta el final → hasta que abre el cajón; poses con una clave en 1e6 que bloqueaba las siguientes.
- Pasada 1 (hyperframes snapshot cada 1 s desde 0,1, renders/snap/p1): P1/Q2 con los personajes chicos y media pantalla
  de piso → cámara más cerca (fov 60); el push-in del living dejaba a Lorena sin cara → termina más abierto.
- Pasada 2 (cada 1 s desde 0,6, renders/snap/p2): P4 con la cara de Carolina cortada en el borde izquierdo → cámara más
  a la izquierda y fov 61; el panel arrancaba vacío → las filas desde antes del corte.
- Pasada 3 (alrededor de cada corte ±0,05 s, renders/snap/p3): la bandeja arrancaba vacía → filas desde antes del corte.
- check --json: 0 errores (warnings de siempre: canvas al borde, dead_stretch que no ve el canvas, el chip "Domingo,
  21:14." 0,85 s).
- Portada: fondo LIMPIO=1 de P3b (13,3 s) con cámara propia (ver "cam" en portada.json): Carolina con los parches y
  Lorena con guantes y el celular, sonrisa apretada, en la mitad de arriba; "Lunes, 17:40." / "¿Te gustan?" / ESTÉTICA.
  portada.mjs pide el mp4 aunque haya fondo_limpio: se generó con un mp4 de relleno que después se borró.

## Flojo / para los revisores
- Parte 2 + cierre = 50,1 %: justo. Si hay que estirar algo, que sea en la parte 2.
- P4: mientras abre el cajón Lorena queda de espaldas (gira hacia el carrito); "Arrancamos." se dice de espaldas.
- Q2: Lorena inclinada sobre Carolina, se le ve más el pelo que la cara; el microcepillo es chico.
- La foto de Jimena: los ojos miran un poco distinto (paralaje del render cercano).
- El STT oye "arrancamos" en "Ya arrancamos." (las 6 tomas): hay que escucharlo.
- Vale casi no se ve (al fondo a la derecha, entra en P4).
