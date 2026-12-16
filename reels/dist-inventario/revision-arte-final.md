# dist-inventario · revisión de arte final (sobre renders/dist-inventario-final.mp4)

**El archivo:** 45,467 s, 1080x1920, 30 fps. El render es del 16-12 13:47 (render-r4.log), posterior a tres.js y tiempos3d.js (13:33), así que es el que lleva el arreglo final. En el log aparece "WebGL unavailable → software", igual que en r1-r3, y el 3D sale bien.

**Método:** solo ffmpeg, sin Chrome. El material quedó en `renders/qa-final/`:
- `f/NNNN.png`: 182 cuadros cada 0,25 s. NNNN = t*4 + 1.
- `sheets/hNN.png`: hojas de 12 cuadros. El número rojo es el segundo × 100.
- `cortes/c<t>.png`: 18 cuadros seguidos (±0,3 s) alrededor de cada uno de los 27 cortes, agrupados en `cortes/g0..g8.png`.
- `m6/`, `b11/`, `b13/` y `p5d/`: cuadro por cuadro a 30 fps de los planos que se tocaron.
- `big/`: cuadros a tamaño real, recortes y comparaciones.

**Diff contra r3:** comparé por píxeles cada cuadro de 0,25 s con `qa-r3/f`. Solo cambian 14,75-16,25 (P5), 18,5-20,75 (P5d), 24,25-24,75 (Q1g) y, por debajo del umbral, 37,5-39,0 (Q5). En el resto del reel los cuadros son iguales a r3. Al rehacer tres.js no se perdió nada: no falta ningún objeto y nada se ve distinto fuera de esos planos.

**Cortes:** los mismos 27 de r3. Los revisé cuadro por cuadro y no hay:
- cuadros negros,
- texto fantasma,
- burbujas antes de tiempo,
- pops ni saltos de continuidad.

## Lo que se pidió verificar

| # | Estado | Prueba |
|---|---|---|
| M6 · P5, la burbuja "Jefe, ¿y la cena?" | **CORREGIDO** | `big/p5_1550.png`, `m6/s01-s03.png`: en dos renglones, arriba a la izquierda, con la cola a Nico. La cara de Darío queda entera a la derecha de la burbuja, con ~15 px de aire con la visera. No tapa ninguna cara en todo el plano (14,9-16,45). |
| B12 · P5, empleados cortados por los bordes | **CORREGIDO** | `big/p5_1550.png` contra `qa-r3/big/t15.0.png`: ya no está el empleado detrás de Nico ni la cabeza detrás de Rubén. Nico y Rubén siguen tocando los bordes laterales, como en r3, que se aceptó. |
| B11 · Q1g, Nico contra el borde | **CORREGIDO, con un efecto lateral (B14)** | `big/q1g_24.25.png`, `big/q1g_edge_24.9.png`, `b11/s01-s02.png`: el rodete termina en x ≈ 970 y ya no toca el borde. |
| B13 · Q5, la cuña verde | **CORREGIDO** | `big/q5floor_final.png` contra `qa-r3/big/q5floor.png`: entre los tobillos de Rubén queda una astilla verde oscura apagada (~15x60 px) que se confunde con la sombra. Ya no es verde de marca. |

## Defectos

### MEDIA nueva · M7 · P5d (Rubén con el cúter), la burbuja "Total, nadie sabe cuántas hay." tapa media cara de Darío · 18,6-~20,6

**Prueba:** `big/p5d_cmp.png` (izquierda r3, derecha final), `big/p5d_dario_tira.png` (18,65 · 19,4 · 20,85), `p5d/s01-s03.png`.

**Qué pasa:**
- Al correr a Darío 0,14 m a la derecha (también en P5c/P5d), su cara en P5d quedó debajo del borde izquierdo de la burbuja de Rubén.
- La burbuja tapa el ojo derecho, el cachete y la mitad del bigote.
- En r3, a 19,8 s, la burbuja le pasaba justo al costado del ojo y no tapaba nada.
- Darío no habla en ese plano y la escena se entiende, pero es "texto encima de una cara" durante ~2 s. Es el mismo tipo de defecto que M6 y lo trajo el arreglo de M6.
- Cuando se va la burbuja (20,85) Darío se ve entero.

**Corrección:** que el corrimiento de Darío valga solo para P5 y no para P5d (volver a su posición de r3 en P5d). Si no, correr la burbuja de P5d ~60 px a la derecha.

### BAJA nueva · B14 · Q1g, Nico medio escondido detrás de la pila · 24,2-24,97

**Prueba:** `big/q1g_24.25.png` contra `qa-r3/big/t24.3.png`, y `big/q1g_edge_24.9.png`.

**Qué pasa:**
- Al entrar 0,14 m, Nico quedó detrás del borde de la pila de cajas de la izquierda.
- Se le ven el pelo, un ojo, el cachete y el celular. La boca, la nariz y casi todo el cuerpo quedan tapados.
- En r3 se lo veía de 3/4 con la remera y el celular.
- No atraviesa geometría (las cajas están delante). No habla en ese plano y el celular, que es lo que importa ("cada pasillo con una persona y su celular"), se lee.
- Es menos lindo que en r3, pero no rompe nada.

**Corrección:** correrlo hacia la cámara en vez de hacia adentro, o subir un poco la cámara.

### Sigue de antes (bajas, aceptadas)

- **B2:** banderas "PASILLO" cortadas en los bordes de P2r/P5d.
- **B8:** "Ya te llegó." sobre el "30".
- **B9:** texto chico del celular en P4r.
- **B10:** el bisel izquierdo del monitor de Q3 toca el borde. No cambió.

## Pasada completa

Revisé las 16 hojas a 0,25 s y las 27 tiras de cortes. Todo igual a r3:
- Cuadro 0: "DISTRIBUIDORAS" y la escena en curso.
- Corcho.
- 38 / 41.
- Reloj y volante.
- Planilla tachada.
- Llamada del contador.
- "Tengo cuatro. Elegí uno."
- Cenital del cúter.
- Cartel "Un sistema más tarde..." con transición circular limpia.
- Q1 a Q5.
- Cierre "Comentá INVENTARIO" + scalerics.com hasta el último cuadro.

Ortografía bien. Sin franjas vacías, sin texturas negras y sin geometría que atraviese personajes.

## Veredicto

**SE ENTREGA: 0 ALTAS.** M6, B11, B12 y B13 quedan corregidas y el resto del reel no cambió respecto de r3, que ya había pasado. El arreglo trajo una MEDIA nueva (M7, la burbuja sobre media cara de Darío en P5d, ~2 s) y una BAJA (B14).

M7 no rompe la lectura y, por la regla, no frena la entrega. Pero es exactamente el defecto que se acaba de arreglar en P5, pasado al plano siguiente. Si el uso da para un render más (~15 min), conviene arreglarlo: es revertir el corrimiento de Darío solo en P5d.
