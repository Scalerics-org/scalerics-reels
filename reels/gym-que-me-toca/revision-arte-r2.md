# gym-que-me-toca · revisión de arte r2 (QA visual independiente, sobre el MP4 final)

Archivo: `renders/gym-que-me-toca-final.mp4` (45,0 s, 1080x1920). Método: cuadros cada 0,25 s (`/tmp/qa-gym-arte/f/NNNN.jpg`,
cuadro N = segundo (N-1)/4), hojas `/tmp/qa-gym-arte/hoja0-4.png`, tiras de 8 cuadros a 30 fps en los 26 cortes que detecta
`select='gt(scene,0.25)'` (`/tmp/qa-gym-arte/c/c_<t>.png`, unidas en `s_grp_*.png`), recortes a tamaño completo donde hubo dudas.

## Veredicto

**No pasa todavía, pero cerca.** No encontré ningún defecto de gravedad alta: nada de texto fantasma, texturas negras,
pantallas lisas, ortografía mala ni geometría que nazca dentro de una cabeza. GIMNASIOS se ve grande en el cuadro 0 (~820 px de ancho)
y se mantiene hasta 3,2 s; la tarjeta "Comentá RUTINA" se lee bien (42,2-45,0). Lo que queda son **13 defectos medios**
(encuadres que cortan personajes, una mano que se mete en un hombro, burbujas que tapan caras, el cartel que casi no se
llega a leer) y varios bajos. Recomiendo una ronda más de corrección para los medios.

## Defectos

1. **35,0-35,8 s · media (casi alta)** · Q3s "Mauro: enseñando": el brazo derecho de Mauro sale rígido y horizontal
   (brazo estirado de maniquí) y los dedos se meten adentro del hombro y la bufanda de Graciela. Además Graciela está parada
   mirando el celular, no "baja en sentadilla hasta el banco" como dice el plan. Cuadros `f/0141.jpg`-`f/0144.jpg`
   (detalle: `f/0142.jpg`). Corrección: doblar el codo (antebrazo hacia abajo, mano apoyada *sobre* el hombro con offset
   hacia afuera de la malla) y que Graciela esté en la sentadilla al banco.
2. **35,9-37,3 s · media** · Q4: Graciela queda cortada por el borde izquierdo (media cara y medio cuerpo afuera) y
   Nacho toca el borde derecho; justo en el plano donde ella tiene que "copiarlo". `f/0145.jpg`-`f/0149.jpg`. Corrección:
   abrir la cámara o correrla para que entren los dos enteros con margen.
3. **6,0-7,8 s y 29,0-30,7 s · media** · P3 y Q2n: Nacho cortado por el borde izquierdo (en P3 se ve medio cuerpo; en Q2n
   media cara) mientras habla, con la burbuja colgando de un personaje que casi no está. `f/0025.jpg`-`f/0031.jpg`,
   `f/0117.jpg`-`f/0123.jpg`. Corrección: correr la cámara a la derecha / abrirla para que Nacho entre completo.
4. **15,7-17,3 s · media** · P4m: el reloj 3D "19:35" queda cortado por el borde de arriba y tapado por la burbuja de tres
   líneas "Graciela, la tuya no aparece. Hacé la de Nacho." (dígitos a medias). `f/0066.jpg`-`f/0069.jpg`. Corrección:
   bajar la cámara o subir menos la burbuja / ocultar el reloj en este plano.
5. **19,0-20,4 s · media** · P4s (la sentadilla a la par): las burbujas "1…"/"2…" pisan el reloj 19:35 y los personajes
   quedan chicos en una franja central (~40 % del alto): arriba ~230 px de pared navy lisa con una astilla crema del techo
   tocando el borde superior, abajo ~450 px de colchoneta y piso vacíos. Es el remate del remate y se ve lejano.
   `f/0077.jpg`-`f/0082.jpg`. Corrección: push-in para que Graciela y Nacho llenen 60-70 % del alto, burbujas por debajo del reloj.
6. **20,9-21,9 s · media** · cartel "Un sistema / más tarde…": la frase completa se ve solo ~0,3 s (21,4-21,7) antes de
   desvanecerse, y después ~0,2 s de verde con manchas sin texto antes del iris. Sin sonido casi no se llega a leer.
   `f/0086.jpg`-`f/0088.jpg`, tira `a.png` de 21,3-22,2. Corrección: completar la frase antes (rebote más rápido) y
   sostenerla entera ≥ 0,8 s hasta que arranque el iris; sin el tramo verde vacío.
7. **4,4-6,0 s · media** · P2b: los "¿Qué me toca?" mudos se apilan encima de las caras de la cola (tapan a la socia y a los de
   atrás) y las colitas apuntan a cualquier cabeza. Además, de espaldas, Mauro tiene el pelo como casquete con la nuca pelada
   (se lee como corte "taza") y ocupa todo el centro-abajo. Arriba, ~35 % de vacío negro con franjas crema diagonales (el techo
   visto desde afuera). `f/0018.jpg`-`f/0024.jpg`. Corrección: burbujas sobre la pared, al costado de cada cabeza; pelo de
   Mauro que baje hasta la nuca; encuadre más bajo para que no se vea el techo de afuera.
8. **2,2-3,2 s · 11,9-12,9 s · 14,5-17,3 s · media** · Mauro "cíclope": en 3/4 se le ve un solo ojo, con la nariz y el
   bigote corridos al costado y la barba tapando media cara; se ve raro, no de perfil. `f/0010.jpg`, `f/0051.jpg`,
   `f/0059.jpg`, `f/0066.jpg`. Corrección: girarle la cabeza menos (≤ 35°) hacia el otro personaje, o mover la cámara para
   que se le vean los dos ojos.
9. **7,8-11,4 s · media** · P3f / P3d (la ficha de frente y las tildes): el ~17 % de abajo (y ≈ 1590-1920) es una franja
   gris-crema lisa (el mostrador) sin nada. `f/0033.jpg`-`f/0046.jpg`. Corrección: agrandar/bajar la ficha o subir la cámara
   para que la franja desaparezca.
10. **10,9-11,1 s · baja** · la vuelta de la ficha: durante ~4 cuadros la ficha queda de canto, una astilla vertical en el
    medio de una pantalla navy vacía. `c/c_10.8.png`. Corrección: girar con push-in o más rápido (≤ 0,15 s de canto).
11. **26,5-27,4 s · media** · Q2 (la caja con BANDAS): el chiste "FICHAS tachado → BANDAS" no se lee (las bandas tapan
    FICHAS, solo asoma "AS"); la cabeza y la mano de Mauro cortadas por el borde izquierdo; arriba asoma el torso de un socio
    cortado. `f/0107.jpg`-`f/0110.jpg`. Corrección: bandas más bajas o cámara más frontal para que se vea FICHAS tachado;
    encuadrar a Mauro entero o fuera.
12. **42,2-45,0 s · media-baja** · cierre: el pelo de Mauro toca el borde superior y debajo de la tarjeta queda ~22 % de piso
    oscuro sin nada (y ≈ 1500-1920). `f/0170.jpg`-`f/0180.jpg`. Corrección: subir la tarjeta 120-150 px o bajar la cámara
    para que Mauro tenga aire arriba y la franja de abajo se achique.
13. **0,0-3,2 s y 22,2-25,5 s · baja** · P1 / Q1: la burbuja de la socia de la izquierda tapa la cabeza del socio de atrás;
    arriba a la derecha una cuña crema del techo toca el borde. `f/0001.jpg`, `f/0090.jpg`. Corrección: correr la burbuja
    y bajar 5-8° la mira de la cámara.
14. **22,8-23,0 s · baja** · Q1: Nacho se levanta y sale de cuadro en ~6 cuadros (0,2 s), casi teletransportado, pasando por
    delante del torso de Mauro. Tira de 22,75 a 30 fps. Corrección: salida en ≥ 0,6 s.
15. **35,0-35,8 s · baja** · continuidad: el cronómetro que Mauro lleva en el pecho marca "0:14" a las 19:35 de la parte 2
    (antes había llegado a 0:30 ✓). `f/0142.jpg`. Corrección: ocultarlo o ponerlo en 0:30.
16. **11,5-17,3 s · baja** · manos sueltas en el borde: la mano de Nacho asoma cortada en el borde izquierdo (`f/0047.jpg`),
    una mano de Mauro entre las fichas desparramadas (`f/0058.jpg`) y en el borde derecho de Graciela (`f/0070.jpg`).
17. **25,8-27,4 s y 40,9-42,1 s · baja** · el celular de Graciela tiene marco lila/violeta, fuera de la paleta de marca.
    `f/0104.jpg`, `f/0166.jpg`. Corrección: marco navy o gris oscuro.
18. **27,4-30,7 s · baja** · panel Rutinas: "Al día: 20" en gris claro sobre crema, poco contraste. `f/0113.jpg`.
    Corrección: navy.
19. **31,9-32,8 s · baja** · Q2m: las dos botellas verdes del estante quedan justo detrás de las orejas de Mauro y parecen
    auriculares. `f/0126.jpg`. Corrección: correr las botellas o la cámara.
20. **13,7-15,7 s · baja (guion)** · el rótulo quedó "4 se fueron así / $ 7.600 por mes": "así" no se entiende solo (el plan
    decía "con la rutina del primer día") y cruza dos cortes. `f/0054.jpg`-`f/0065.jpg`. Corrección: "4 se fueron con la misma
    rutina" o volver a los dos rótulos.

## Portada (`portada.png`)

Bien: personajes (Graciela y Mauro con la caja FICHAS y la ficha "Gustavo") llenan la mitad de arriba, fondo limpio sin
restos del video, "Lunes, 19:00." / "¿Qué me toca?" / GIMNASIOS en verde, todo el texto entre y 285 y 1635 (termina ~1580).
- **P1 · media** · el sello GIMNASIOS queda encima de la cabeza de Graciela (sobre el pelo y la vincha) y la cara de ella
  está cortada por el borde izquierdo (se ve un solo ojo y media cara). Corrección: correr el encuadre del `fondo_limpio` a la
  derecha (o achicar zoom) para que Graciela entre entera, y el sello sobre la pared, no sobre la cabeza.

## Lo que está bien
Cuadro 0 con GIMNASIOS grande y la escena ya en curso; subtítulos/burbujas sin errores de ortografía; contadores (1 → 9 → 23,
14 → 23 de 23 ✓, 35 tildes = 20 + 15) coherentes; ninguna textura negra ni pantalla vacía; tarjeta de cierre legible con
"scalerics.com" en verde.
