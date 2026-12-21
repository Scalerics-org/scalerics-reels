# taller-el-repuesto · revisión de arte r1 (QA visual sobre el MP4 final)

Fuente: `renders/taller-el-repuesto-final.mp4` (58,57 s, 1080x1920, 30 fps). Sin Chrome (solo ffmpeg).
Método: cuadros cada 0,25 s (234 cuadros, hojas `/tmp/claude-0/rev/taller-el-repuesto-arte/h0..h9.png`), tiras cuadro a
cuadro (8 cuadros, desde -0,13 s) en los 31 cortes (`.../cortes/g0..g4.png`, `r30.png`), tiras a 30 fps de P3s
(`cortes/pararse.png`) y Q4m (`cortes/caja.png`), y 28 cuadros a tamaño completo (`.../full/t*.png`, recortes `z1..z5.png`).

**Veredicto: no se entrega así.** 1 defecto de gravedad alta, 10 media y 10 baja.

Lo que pedía el coordinador, puntual:
- Cuadro 0: SÍ. "TALLERES MECÁNICOS" grande (hasta 1,68) sobre el general en curso (auto de capó abierto, Walter en el
  portón, Óscar con el mate). El vano vacío y el papel "ESPERA RADIADOR" no se leen (ver B1).
- Caja bajo Óscar en el montaje: SÍ se lee (kraft, flechas "este lado arriba", 8,6-13,3 y en P3). El rótulo rojo la tapa
  en parte de 11,85 a 13,3 (M9).
- Etiqueta "RADIADOR · MECÁNICA ÓSCAR" y remito: SÍ, 1,25 s (22,39-23,64) a casi todo el ancho, nítidos; y otra vez en
  P3w y en la caja aplastada de Q4m.
- Sombrilla: no atraviesa cabezas de lleno, pero roza (M7 y B6).
- Interfaz de la parte 2: se entiende y llena (tablet 75-85 % del ancho en Q1t/Q2t/Q3, celular de Walter ~70 %). Los
  rotulitos internos chicos (B4) y el rótulo de Q3 tapa el renglón de Daniel (M8).
- Dudas del constructor: P1p chicos y Óscar cortado (M3, confirmo); Q1 de perfil con la tablet cortada (M5, confirmo);
  Q4a auto al borde (B8, aceptable); Walter chico en el general (aceptable en P1, no en P3w: M4); brazo cilindro en P1c
  (B3, aceptable).

## Alta (con esto no se entrega)

| # | Segundo | Defecto | Cuadro | Corrección |
|---|---|---|---|---|
| A1 | 16,66-18,06 (P3h, Hugo "Te lo dejé el martes.") | **Hugo habla por teléfono sin teléfono**: la mano en la oreja está vacía (se lee como que se rasca la cabeza). Tampoco aparece la pantalla de llamada "Mecánica Óscar" que pide el guion. Es el plano que arma el remate. | full/t17.0.png, z4.png | Poner el celular en la mano de Hugo (como el de Óscar en P3) y/o la tarjeta de llamada encima. |

## Media

| # | Segundo | Defecto | Cuadro | Corrección |
|---|---|---|---|---|
| M1 | 51,06-52,68 (Q4m) | **La caja aplastada flota pegada al costado de Maxi**: ningún brazo la agarra; la mano derecha cuelga por debajo del cartón y la caja camina con él (objeto despegado). | full/t51.6.png, cortes/caja.png | Brazo por encima del cartón (bajo el brazo, con la mano asomando por delante) o agarrada con las dos manos. |
| M2 | 35,66-37,77 (Q2) | Hugo con la caja: **se ve una cabeza apoyada sobre la caja**, sin torso ni manos (la caja le tapa todo el cuerpo). Además el 40 % de abajo es el frente navy del mostrador, vacío. El "pip" del lector es un puño marrón con una rayita roja: el lector no se ve. | full/t36.6.png, z5.png, full/t37.4.png | Cámara más alta o caja más baja: que se vean brazos/manos agarrándola; encuadre más cerrado arriba; lector visible en la mano de Maxi. |
| M3 | 5,34-5,84 (P1p, la pausa) | Óscar y Maxi chicos y lejos (cabezas ~70 px), **Óscar cortado por el borde izquierdo**, y la copa verde de un árbol de afuera queda justo detrás de la cabeza de Maxi (parece un gorro verde). La pausa no se lee como "se miran". | full/t5.5.png, z1.png | Plano a dos más cerrado (cabezas ≥ 200 px), los dos enteros en cuadro, sin el árbol detrás. |
| M4 | 23,64-26,23 (P3w, remate del remate) | Walter (el que dice "¿Llegó?") chico (cabeza ~110 px) y **medio tapado por la cabeza de Óscar**; Óscar de espaldas. Óscar no "tapa la caja con el cuerpo": la caja queda a la vista entera, a su lado. | full/t24.25.png, h4 | Contraplano o general más cerrado sobre Walter; que Óscar se ponga delante de la caja (la tapa para Walter) o que el plano lo muestre. |
| M5 | 29,33-30,93 (Q1) | Óscar de perfil; **la tablet cortada por el borde derecho** (se ve una franja); la mano no la toca. El plano no dice "pide desde la tablet" hasta el inserto. | full/t29.6.png | Plano de 3/4 por encima del hombro con la tablet entera y el dedo en el botón. |
| M6 | 21,69-22,39 (P3s, "Óscar se para despacio") | **Óscar sale disparado de cuadro** por la izquierda en ~0,3 s (pasa por detrás de la columna del elevador) y quedan ~0,3 s del plano con la caja sola. Se lee como que huye, no que se para despacio. | cortes/pararse.png | Que se pare en cuadro (subida vertical, 0,5 s) y recién ahí el push-in; o cortar antes de que salga. |
| M7 | 44,71-46,66 (Q4, "¡Óscar! Vine a las doce.") | La sombrilla gigante en diagonal **roza/entra en la nuca de Walter** (la tela y la cinta negra terminan dentro de la cabeza); Walter de espaldas; **Óscar cortado por el borde derecho** (solo un ojo). | full/t45.9.png, full/t46.6.png, z3.png | Sombrilla más vertical y separada de la cabeza; cámara que muestre a los dos (Óscar entero). |
| M8 | 42,20-44,71 (Q3) | El rótulo verde "Si el proveedor se atrasa…" **tapa la mitad del renglón de Daniel** ("Llega jue 17/12" cortado por la mitad). | full/t43.5.png | Subir el panel o poner el rótulo fuera de la tablet. |
| M9 | 11,85-13,30 (rótulo rojo) | El rótulo "Lugar ocupado: 5 días / 3 trabajos… $ 44.400" **tapa la mitad de abajo de la caja** donde está sentado Óscar (lo que prepara el remate) y no tiene guía visible al auto. | full/t12.5.png | Moverlo a la izquierda, sobre el auto, con su línea guía. |
| M10 | 18,06-18,56, 29,33-34,0, 46,66-48,6, 52,68-55,29 | **Cejas despegadas en perfil**: en Óscar (y Maxi/Hugo) la ceja queda como un bloque marrón suelto por delante de la silueta de la frente. | full/t34.0.png, full/t47.2.png, z2.png | Cejas pegadas a la superficie de la cabeza (o rotarlas con ella), o evitar perfiles puros. |

## Baja

| # | Segundo | Defecto | Cuadro | Corrección |
|---|---|---|---|---|
| B1 | 0-1,68 | En el cuadro 0 el capó abierto se ve, pero el hueco del radiador y el papel "ESPERA RADIADOR" no se leen; el capó le tapa medio cuerpo a Walter. | full/t0.0.png | Un poco más de vano a la vista o el papel más grande. |
| B2 | 16,66-18,06 | El cartel "HUGO REPUESTOS" cortado por el borde de arriba ("UGO REPUES"); 35 % de abajo es mostrador liso. | full/t17.0.png | Bajar la cámara o subir el cartel; encuadre más cerrado. |
| B3 | 5,84-6,64 (P1c) | La mano que sostiene el celular: un muñón de pulgar detrás del teléfono y el brazo cilindro navy. Se entiende; no molesta en 0,8 s. | full/t6.2.png | Opcional: dedos por delante del borde. |
| B4 | 30,93-32,93, 42,2-44,7 | Rotulitos internos de la tablet ("Pedido a:", "Pidió:", "Falta"/"Pedido", "Prometido: lun 14/12") ~30-32 px. El círculo del cursor pisa la "r" de "proveedor". | full/t31.6.png, full/t43.5.png | Subirlos a ≥ 36 px; cursor sobre el botón sin pisar la letra. |
| B5 | 55,29-58,57 (cierre) | Óscar con la cabeza cortada por el borde de arriba; la tilde de "LLEGÓ" sale del recuadro verde; la tablet "Esperando repuesto: 2" no se ve. | full/t57.8.png | Cámara un poco más abierta; tilde dentro del recuadro. |
| B6 | 23,64-26,23 | La cinta negra de la sombrilla termina justo en el ojo de Óscar (tangente). | z2.png | Mover la sombrilla o la cinta. |
| B7 | 40,87-42,2 | La pantalla "Ventas · trimestre" del escritorio de Walter cortada ("estre") en el borde izquierdo. | full/t41.0.png | Correrla o sacarla del cuadro. |
| B8 | 49,21-51,06 (Q4a) | El auto de Walter arranca cortado en el borde izquierdo y sale sin nadie adentro; se entiende igual. | h8 | Opcional. |
| B9 | 39,22-39,5 | El celular de Walter apagado muestra "11:11" navy sobre negro (casi no se ve) unos cuadros antes del aviso. | h6 | Hora en blanco o arrancar con el aviso ya encendido. |
| B10 | 52,68-54,2 | "Tirala." con las pupilas de Óscar casi en el párpado de arriba (mira al techo): raro. | full/t54.2.png | Mirada a Maxi. |

Sin texto fantasma, sin cuadros negros ni vacíos en los cortes, sin burbujas encimadas en los cambios de hablante, ortografía
de burbujas y carteles correcta. El cartel (26,78-29,33) arranca limpio y el iris de salida no deja agujero negro.
La portada (`portada.png`) no estaba hecha: no se revisó.
