# gym-prueba · revisión de sonido y ritmo + guion y datos · ronda 3 (revisor independiente)

Sobre `renders/gym-prueba-final.mp4` (render-r3, 08:20; 44,867 s; 1080x1920 a 30 fps; AAC 48 kHz a 193 kbps) y los stems
de `assets/audio/` (mezcla de las 06:42, la misma de la ronda 2 de corrección). Para el STT usé `herramientas/tiempos.mjs`:
cada voz de `assets/voice` por separado, el MP4 entero y el MP4 en tramos. Los cuadros se sacaron con ffmpeg cada 0,5 s
(8 hojas de 6x2), más una tira a 10 fps en 43,2-43,7 y recortes a tamaño real. No abrí Chrome ni toqué nada del proyecto.
Los intermedios están en el scratchpad, en `gp-r3/`.

## 1 · Sonido y ritmo

### Mediciones
| Qué | Resultado | Vara |
|---|---|---|
| Integrado del MP4 | **-13,9 LUFS** (LRA 7,1) | -14 ✓ |
| True peak | **-2,5 dBTP** (muestra -2,48 dBFS, flat factor 0, 2 muestras en el pico) | ≤ -1,5 ✓, sin clipping ✓ |
| Voz contra resto (`medir.py`, ventanas pareadas de 0,5 s) | mediana +24,2 LU, mínimo **+12,6 LU** | ≥ 6 ✓ |
| Voz contra resto cada 100 ms, con voz > -22 LUFS | mínimo +9,5 (18,1 s, el narrador sobre el stinger), +10,9 (0,4 s, sobre el ring), +11,6 (30,2 s) | ≥ 6 ✓ |
| Tramos sin voz (`medir-sfx.py`) | máximo **-31,2 LUFS** (29,0 s); después -31,3 (33,5 s) | ≤ -31 ✓ (con 0,2 dB de margen) |
| Tarjeta de cierre "Comentá PRUEBA" | entra a ~40,5 s; C2 a 43,48 s: **~2,9 s** | 2,5-3 ✓ |
| Línea chica "Pruebas con seguimiento automático · scalerics.com" | de ~43,33 a 44,87 s: **~1,54 s** | ~1,5 ✓ (antes era G1) |
| Duración / solución | 44,87 s; parte 2 + cierre = 20,69-44,87 s, **54 %** | ✓ |

### STT ("oyó:")
| Línea | Voz sola | En el MP4, por tramo |
|---|---|---|
| m1 "Flor… ¿o Flavia?" | "flor o fría" | "flor o flyer" |
| g2 + m3 | "gomería buenas" · "perdón" | "gomería buena perdón" (1,8-4,6 s) ✓ |
| f4 "¡Me mató! Me encantó." | "me mato Me encantó" | igual, en 4,3 s y en 20,6 s |
| m5 / g6 / m7 / g8 | exactos ("Esa no es flor") | "Esa no es flor se anotó enfrente de escribir un al otro día pero la clase se la di yo y la botella": la mezcla tapa un poco "le escribieron", la burbuja lo dice |
| narrador | "dos semanas antes en frente" ✓ | – |
| f10 | "Ah mira se acordaron" ✓ | ✓ |
| v11 | exacto | "Pilar soy Vera del estudio" ✓ (29,5-34 s) |
| v12 / f13 | exactos | ✓ |
| v14 | "Comenta prueba y te mando…" | igual |
| m15 | exacto | ✓ |

Todas las burbujas coinciden en texto con su voz y entran con ella. Vi cada una en los cuadros cada 0,5 s, y la ortografía
está bien.

### Ritmo y SFX
Desde la ronda 2 no cambió la mezcla. Cada acción visible tiene su sonido: el ring, la gomería, el corte, los pops de las
burbujas, la botella y la gota, las teclas y el ding de la tablet, la vibración, "Reservado ✓", "Llamar", Pilar, un tic
por fila del panel, el saludo, la tarjeta, las teclas de Mauro y el envío. Ningún plano queda quieto más de 3 s. La pausa
antes de "Y la botella." sigue en unos 0,6 s.

### Defectos de sonido
- **S1 · BAJA · 1,1-2,0 s · "¿o Flavia?" no se oye clara como frase.** El STT oye "fría" o "flyer". La burbuja "Flor…
  ¿o [Flavia?]" lo resuelve en pantalla. Igual que en r2. Sugerencia: escucharla. Si la "v" no se oye, retomar solo
  "¿o Flavia?".
- **S2 · BAJA · 4,67 s y 20,99 s · f4 "me mato"**. El STT no distingue bien los acentos, pero eligió "mato" en todas las
  pasadas. Sugerencia: escuchar que se oiga "ma-TÓ".
- **S3 · BAJA · 40,26 s · "Comentá" sale "Comenta" en el STT.** Igual que en r2. Sugerencia: escuchar que se oiga
  "co-men-TÁ".
- **S4 · BAJA · 29,0 s · el tramo sin voz más fuerte está a -31,2 LUFS**, a 0,2 dB del techo. Cumple. Sugerencia: si se
  vuelve a mezclar, bajar 1 dB el whoosh y el pop de Q3.

## 2 · Guion y datos

### Lo que cumple
- **Cuadro 0:** "GIMNASIOS" gigante en verde, el chip "Viernes 30, 20:10." y Mauro con el celular en la oreja, la planilla
  y la burbuja "Flor…". El dolor ya está en curso.
- **El dolor con la plata del caso:** la planilla tiene 12 renglones (los conté) y 2 con ✓ (SOCIA Tati y SOCIO Fede). Las
  cuentas dan: 10 × $ 1.900 = $ 19.000, y "12 → 2 · $ 3.800 por mes". El contador de Q4 pasa por 3 → $ 5.700, 6 → $ 11.400
  y 8 → $ 15.200, todo con $ 1.900. "Mensajes después de la prueba: 0" se contesta con "Sin seguimiento: 0".
- **Fechas de enero de 2026:** martes 13, miércoles 14, jueves 15 y viernes 16 y 30 caen en esos días. El mensaje del
  jueves a las 10:00 dice "ayer", la respuesta es de las 10:01, y "Lunes 19:00" coincide con "Funcional 19:00". El número
  "099 412 873" empieza con el "099 4" de la planilla.
- **La solución ocupa el 54 % y se entiende qué se compra:** la ficha en la tablet, el mensaje que sale solo al otro día
  ("Lo escribe la dueña una vez"), el recordatorio y el aviso con "Llamar", y el panel Pruebas → socios.
- **PRUEBA** está en la voz, en la tarjeta con recuadro verde, en la caja de comentarios de Mauro y en la línea 1 de
  `descripcion.txt` ("Comentá PRUEBA y te mando cómo funciona para tu gimnasio."). Antes de los hashtags está la línea de
  la videollamada.
- **El cierre hace callback:** Mauro, con la planilla en el mostrador, escribe PRUEBA ✓. El cartel ("Dos semanas antes,
  enfrente…") no dice Scalerics. Nadie queda mal parado, y Vera lo saluda amable.
- **Marcas y logos: ninguno.** El chat (avatar "V", "Funcional", fondo crema, sin doble tilde) no parece WhatsApp, que
  solo se nombra como canal en la descripción.
- **El placeholder (G3 de r2) quedó resuelto:** ahora dice "Agregá un comentario…" entero, sin que el botón lo corte.
- **Portada:** sello GIMNASIOS, chica "Viernes, 20:10.", grande "¿Flor? ¿Flavia?". Fondo navy, verde #5ce611 y un cuadro
  limpio de Mauro con el celular y la planilla que llena la mitad de arriba, sin burbujas. Todo queda dentro de y
  285-1635.
- **¿Un dueño de gimnasio se lo manda a otro?** Sí: "Pero la clase se la di yo." / "Y la botella." / "Me la regaló el de
  enfrente.".

### Defectos de guion y texto
- **G1 · BAJA · 29,0-33,4 s · la tablet del mostrador de Vera, a la derecha del cuadro, muestra todavía el formulario a
  medio llenar del miércoles** ("Florencia|", con Celular y Probó vacíos y el botón "Guardar"). Es el viernes 16, y la
  ficha ya estaba "Guardado ✓" desde el miércoles. Es chico y está en el borde, pero no es coherente. Sugerencia: que la
  tablet muestre la ficha guardada o la lista de pruebas, o sacarla del cuadro.
- **G2 · BAJA · 8,0-10,5 s · "$ 19.000 por mes que no entraron"** da por hecho que los 10 se habrían anotado. Igual que en
  r2: se puede aceptar. Una opción: "que quedaron en la planilla".
- **G3 · BAJA · 43,33-43,48 s · la línea chica "Pruebas con seguimiento automático · scalerics.com" aparece unos 4 cuadros
  sobre la tarjeta de Vera**, antes del corte a Mauro. Casi no se nota, y es lo que hizo que llegue a 1,5 s. Se puede
  aceptar.
- Nota para el coordinador (no es del reel): en `ideas.md`, la línea de En curso dice "la promo". Al pasarla a Hechos, hay
  que sacarla: ni el chat ni la descripción hablan de una promo. Además, es el tercer reel de gimnasios. Hay que ver que el
  reel anterior en Hechos no sea del mismo rubro.

## Conteo
Sonido: 4 (0 ALTA, 0 MEDIA, 4 BAJA). Guion y datos: 3 (0 ALTA, 0 MEDIA, 3 BAJA), más la nota de `ideas.md`. De lo que
quedaba abierto en r2, se resolvieron G1 (la línea chica dura 1,54 s) y G3 (el placeholder). El resto sigue como BAJA.
