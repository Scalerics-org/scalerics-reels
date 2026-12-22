# dist-un-paquete · revisión de arte r1 (director de arte independiente, 22-12)

MP4 `renders/dist-un-paquete-final.mp4` (1080x1920, 15 fps, 52,7 s) + `portada.png`. Mirado: un cuadro cada 0,25 s (`q/`), todos los
cuadros en ±0,5 s de cada corte (`c/`, `m*.png`) y cuadros enteros en lo dudoso (`full/`, `z*.png`, `crop-*.png`). Rutas relativas a `renders/qa-r1/`.

**Veredicto: no se entrega así.** 5 altas, 17 medias, 13 bajas. La historia, los planos y la interfaz están bien encaminados.
Al ser de 15 fps, hay que repetir los cortes cuadro por cuadro sobre el render de 30.

## Alta
| # | s | Qué se ve | Cuadro | Arreglo |
|---|---|---|---|---|
| A1 | 6,40-8,00 · 14,27-14,67 · 35,40-39,73 | **El piso de la oficina titila** entre madera y cemento casi cuadro a cuadro, al lado de las piernas de Nico (z-fighting; a veces mitad y mitad, con rayas). En 35-40 dura 4,3 s. | `zf1.png`, `zf2.png`, `crop-piso.png` | Los dos pisos están en y = 0 y se superponen de z = -2,4 a -1,5 (`t-head.js`: depósito PlaneGeometry(19, 22) centrado en z -12,5; oficina desde PARED = -2,4). Cortar el del depósito en z = -2,4 o bajarlo 0,02. Verificar con cuadros SEGUIDOS, no con snapshots sueltos. |
| A2 | 0,00-6,33 · 8,07-9,27 · 18,20-19,60 | **En la parte 1 el celular de Chela ya dice "Distribuidora Rubén · Agente de IA"**, antes de que exista el agente. Contradice toda la historia (atiende Rubén a mano) y se lee en el cuadro 0. | `crop-chela.png`, `crop-cel.png`, `z2.png` | Dos texturas: parte 1 sin "Agente de IA" ("en línea" o nada); parte 2 como está. |
| A3 | todo Chela, desde 0,00 | **Los aros de los lentes atraviesan la nariz** y quedan cortados, como dos "C" abiertas; el puente navy flota arriba. Se ve en su primer plano, en el cuadro 0 y en la portada. | `crop-chela.png`, `crop-perfil.png`, `portada.png` | Adelantar los lentes o achicar aro y nariz: los dos aros completos y el puente apoyado sobre la nariz. |
| A4 | 45,53-47,20 | **El celular de Héctor le atraviesa la mano**: sale una punta entre los dedos y otra por la palma. Visto de canto parece un palito negro, no un teléfono. | `crop-manos.png` (der.), `z6.png` | Celular por fuera de la palma, pegado a la oreja y girado para que se vea la tapa; dedos por delante. |
| A5 | 25,07 | **La transición del cartel abre como un agujero sobre la boca y el mentón de Chela**: bola marrón con un pedazo rojo sobre el verde, ya sin texto. | `cartel.png` (3.º) | Iris centrado entre los ojos y que arranque grande, o barrido / corte directo. |

## Media
| # | s | Qué se ve | Cuadro | Arreglo |
|---|---|---|---|---|
| M1 | cada vez que habla Chela | El labio de arriba es una **barra roja recta y rígida** que no sigue la boca; las líneas de la sonrisa son dos palitos sueltos y las pestañas, bloquecitos despegados. | `crop-chela.png`, `z1.png` | Labio curvo pegado al contorno de la boca; sacar los palitos o hacerlos arcos finos; pestañas unidas al párpado. |
| M2 | 32,13-32,40 | De perfil, el pelo de Chela es un **casco que termina en punta** separada de la nuca. | `crop-perfil.png` | Cerrar el casquete contra la cabeza o taparlo con más ondas; o no girarla a perfil puro. |
| M3 | 32,13-32,40 | La mano no agarra la bolsa: las asas quedan debajo y al costado, la bolsa flota. | `z4.png` (3.º) | Anclar las asas al puño (o al antebrazo, como decía el plan). |
| M4 | 48,47-49,40 | El paquete de moñitas **atraviesa la tapa** de la bolsa, que es un bloque macizo, y la mano queda metida entre los fideos. | `crop-manos.png` (izq.), `z7.png` | Bolsa abierta arriba, con hueco; paquete asomando limpio y mano en las asas. |
| M5 | 43,93-44,33 | Las moñitas **salen por fuera del paquete** (llegan al borde derecho del cuadro) sobre una bola marrón lisa; de cerca parecen avioncitos de papel. Dura 0,47 s. | `z5.png` (3.º) | Más chicas y más, dentro del film; borde ondulado y pellizco en vez de bolita; relleno del color del fideo; 0,6-0,7 s. |
| M6 | 38,47-39,73 | "Sergio · en altavoz: Eso. Por mayor." tiene la **cola apuntando a la cabeza de Nico**. Sin sonido, lo dice Nico y se pierde la gracia de "Que lo diga otra vez." | `cola.png`, `z7.png` (3.º) | Cola al celular que tiene en la mano (a un costado de su cara) y ondas saliendo del celular. |
| M7 | 11,40-12,33 | La cola de la burbuja de "Jefe, este quería por mayor." se **aplasta y se deforma**: un triangulito blanco torcido contra el pelo. | `z1.png` (3.º), `z2.png` (1.º) | Subir la burbuja o bajar la cámara; largo mínimo de cola. |
| M8 | 17,87-18,33 | Nico "levanta" la persiana **sin tocarla**; a los 18,2-18,27 las manos le tapan nariz y boca, y sale cortado por la izquierda. Chela pasa de los pies a la cara en ~0,2 s: la sorpresa es muy rápida. | `m04.png` (última fila), `z2.png` (2.º) | Manos en la manija, por delante y lejos de la cara; subida de 0,5-0,6 s con una mini pausa en los zapatos y la bolsa. |
| M9 | 25,13-27,47 | En el callback, el celular del atril muestra **una pantalla casi vacía 2,3 s**: solo el audio. No se ve que alguien conteste. | `z4.png` | A los ~26,3, burbuja "Escribiendo…" o la respuesta con brillo en el atril, y más grande. |
| M10 | 27,73-29,27 | La respuesta del agente tiene 19 palabras y se lee sola solo hasta los 28,46 (0,75 s); después caen la ubicación, otro audio y el cartel "Soy mayor.". | `z9.png` (3.º), `m08.png` | Acortar a "¡Hola! Vendemos por fardo. ¿En qué zona estás?" o darle 1,2 s limpios. |
| M11 | 33,67-34,27 | "Va el catálogo. Te llama Nico." queda **0,6 s**; es lo que vende. La tilde queda pegada a "Te". | `m10.png` | Cada mensaje 0,1 s antes y 0,9 s para el último; separar la tilde. |
| M12 | 23,53-25,00 | "más tarde…" recién se completa a los ~24,87 y ya se va: el cartel entero se lee ~0,15 s, después de 0,7 s de espera sin nada nuevo. | `m07.png`, `cartel.png` | "más tarde…" a los ~24,0, o 0,4 s más de cartel. |
| M13 | 44,40-49,40 | En "SÚPER HÉCTOR" **las tildes tocan el borde de arriba** y se ven recortadas; "AUTOSERVICIO", pegado abajo. | `cartelH.png` | Texto 10 % más chico y centrado con aire. |
| M14 | 35,40-39,73 (también 6,40-8,00) | Plano a dos casi fijo 4,3 s con **el tercio de abajo ocupado por un escritorio navy liso**. Rompe la regla de 3 s. | `z5.png` (1.º), `z7.png` (3.º) | Más cerca y más alto (cortar en el borde del escritorio); corte a Rubén escuchando en "cuatro cantinas". |
| M15 | 42,13-43,87 | El monitor ocupa solo la franja del medio: pared gris arriba y **~35 % de mueble navy liso** abajo, con una punta del escritorio colgada en la esquina. | `z5.png` (2.º) | Push-in hasta ~95 % del ancho y monitor más alto; sacar la punta; mate o carpetas adelante. |
| M16 | 0,00-6,33 · 25,20-27,47 · 43,93-45,47 | Los chips "Martes, 10:02." y "10:20." están en y ≈ 60-190, **bajo la interfaz de Instagram** y fuera del 4:5 (el plan pedía y ≥ 285). El primero además pisa el pelo de Chela. | `q/h01.png`, `z4.png`, `z5.png` (3.º) | Bajarlos a la zona segura, a un costado, sin tocar el pelo. |
| M17 | 9,33-10,53 | Se lee "sin leer", pero **la mano de Rubén sostiene ese celular**: parece que lo está mirando. Falta el gesto de pasarlo por alto. | `z9.png` (1.º) | Que los mensajes nuevos de Chela empujen el de Sergio hacia abajo, o el celular apoyado boca arriba mientras ellos hablan con ella. Mantener 0,9 s quieto. |

## Baja
| # | s | Qué se ve | Arreglo |
|---|---|---|---|
| B1 | insertos de celular | Dedos sueltos como bolitas y pulgar como cápsula sin unir; costura dentada en la muñeca (`full/f34.6.png`). | Unir dedos a la palma por detrás; suavizar la muñeca. |
| B2 | Chela con el celular | El puño está apoyado ENCIMA de la pantalla, no lo agarra (`crop-cel.png`). | Pulgar adelante, dedos atrás. |
| B3 | 10,7-12,3 · 15,5-16,5 | La boca de Nico al hablar tiene una barra oscura arriba que parece bigote. | Afinarla o curvarla. |
| B4 | 19,67-20,07 | Rubén a contraluz queda bastante más marrón que en la oficina. | Más relleno de frente. |
| B5 | 8,07-8,13 · 26,25 | Corte a Chela justo con los ojos a medio cerrar; Rubén con párpados a medias. | Sin parpadeo en ±0,3 s de un corte. |
| B6 | 38,93-39,0 | Nico parpadea justo en "Eso." | Correrlo. |
| B7 | 29,33-30,53 | El celular de Chela vuelve a mostrar menos chat del que tenía en el inserto anterior. | Misma textura que el inserto. |
| B8 | 28,6-29,3 · 35,27-35,33 | "Soy mayor." y "Sergio, soy Nico." sin cola, pegadas al borde de arriba del celular. | 30 px de aire. |
| B9 | 0,00-1,50 | "DISTRIBUIDORAS" casi de borde a borde (~30 px) y tapa el reloj; el mate de Rubén queda detrás del fardo. | 92 % del ancho; fardo 10 % a la izquierda. |
| B10 | 48,47-49,40 | Chela y Héctor levantan el puño cerrado: no se lee como saludo; ella mueve los pies casi en el lugar. | Mano abierta y que avance de verdad. |
| B11 | 44,4-49,4 | Las góndolas parecen una biblioteca (lomos de colores); toldo oliva apagado. | Latas, botellas y paquetes en primera fila; toldo verde de marca. |
| B12 | 49,53-50,93 | Los zapatos de Rubén asoman solos debajo de la tarjeta; abajo, asfalto vacío. | Plano medio, cortado a la cintura. |
| B13 | 16,73-17,8 · 34,3-35,1 | Horas y "Lleva" grises, lo más chico de la pantalla. | Negro o navy y un punto más. |

## Respuestas
- **¿Chela se ve bien?** Sí en diseño: pelo blanco en rodete, lentes redondos, saco celeste, bolsa a rayas; simpática, derecha y sin
  parecido con Graciela (rulos lila, cárdigan verde). Le falta terminación de cerca: A3, M1 y M2.
- **¿Sin sonido se ve que Sergio estaba entre los de Chela?** Sí: Chela 10:06, Sergio 10:05 con borde rojo y "sin leer", Chela, Marta;
  después "nadie le contestó" y "Ya conseguí". Lo que falta es ver que ELLOS lo pasan por alto (M17).
- **¿Tallarines y moñitas se distinguen?** Sí, al instante: palitos rectos con faja navy contra moños con faja verde, los dos con el
  nombre grande. Falta pulir las moñitas (M5).
- **¿El cuadro 0 agarra?** Sí: Chela hablando, la pregunta completa, el rubro enorme y la reacción abajo. Lo ensucian A2 y A3.
- **¿Planos llenos y nivel de taller-el-rayon?** Primeros planos e insertos, sí; el plano a dos de la oficina y el monitor, no (M14, M15).
  Comparado solo contra el fondo de su portada y sus revisiones: su MP4 no está en el árbol de trabajo.
- **¿La interfaz se lee?** Tamaño: sí, los textos que importan pasan los 36 px. Tiempo: no en M10, M11 y M12.

## Lo que está bien
- Pausa y "Nada. Estábamos con la señora."; Rubén con los tallarines y "Vendido hoy: $ 0"; Rubén de ojos cerrados con el pedido de $ 96.000.
- El callback de la pantalla partida se reconoce al toque. Ficha "COMERCIO NUEVO" y panel de 23: claros y con números que cierran.
- Ortografía de burbujas, rótulos y carteles sin errores. Sin logos ni colores de marcas. Cierre "MAYOR" muy legible.
- Portada: escena fuerte, texto gigante y dentro del 4:5. Rehacerla cuando se arreglen los lentes (A3).
