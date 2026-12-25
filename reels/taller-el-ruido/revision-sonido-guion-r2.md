# Revisión SONIDO, RITMO Y GUION · taller-el-ruido · ronda 2

Sobre `renders/taller-el-ruido-final.mp4` (53,0 s), los stems, `assets/voice` y `portada.png`. Todo medido en la onda y mirado en cuadros; **nada escuchado por oído**, sin STT nuevo. Material en `/tmp/qa-taller-el-ruido-sonido-guion/`.

**Veredicto: 0 ALTA · 1 MEDIA · 3 BAJA. Por sonido y guion se puede publicar, una vez renderizado a 30 fps.**

## MEDIA
1. **19,53 · 20,46 · 40,91 · 41,84 s · las palmadas son casi todo grave: en un celular se pierden.** El golpe tiene -21 dB bajo 150 Hz, -36 en 300-500 Hz, -43 en 500-800 y menos de -51 sobre 800 (el TAC: -33 y -32 entre 500 y 1500 Hz). Con auriculares se oyen; en un parlante chico la primera de cada par queda muy débil, y la segunda (20,46 y 41,84) además cae sobre el final de "bien", que tiene el mismo nivel en 300-500 Hz. El gesto se ve igual, por eso no es ALTA.
   Arreglo: pasaaltos en ~350 Hz (hoy `hp: 180`) y recuperar nivel en medios, o sumar un golpe con más medios de los que ya hay; correr la segunda ~0,08 s para que caiga después de "bien". (g.png, p.png)

## BAJA
2. **13,48 · 23,52 · 27,44 · 34,65 s · el TAC del termo sigue ~11-16 dB por debajo del "tac" de Walter** (60 ms, 300 Hz-4 kHz). Está en el tope de -31 LUFS, así que no se puede subir sin una excepción del coordinador. Audible igual: su energía está en 500-1500 Hz y sale 15-25 dB sobre el fondo.
3. **39,43 s · el corte de música después de "termo" es suave:** ~8 dB sobre 300 Hz, porque la música ya venía bajada por la voz. La pausa funciona como silencio. Opcional.
4. **0,7 y 32,7 s · la "c" de "hace" es tan fuerte como las vocales** (-20 dB contra -20/-21 en `w1.wav`, 0,60-0,70 s): puede sonar algo siseante. Opcional: bajar 3-4 dB ese tramo.

**Aviso:** el MP4 revisado está a 15 fps (795 cuadros). El que se entregue tiene que salir a 30 y hay que volver a medirle LUFS y pico.

## Medido, bien
- **-14,0 LUFS, pico real -2,8 dBFS**, sin clipping. Sin clics: ningún cero suelto en las 19 voces; los transitorios más bruscos son el tic de los cortes (5,59 · 17,65 · 18,25) y los "tac" de boca. El audio del MP4 coincide con los stems (residuo 18 dB abajo).
- **Voz sobre el resto:** mínimo 9,2 LU, mediana 26,1 en ventanas pareadas de 0,5 s. Ningún tramo bajo 6. (Con máximos no simultáneos del tramo, el mínimo da 5,4.)
- **Tramos sin voz:** máximo -31,1 LUFS.
- **TAC del termo:** los 12 golpes entre 0 y 5 ms de su tiempo; la palabra y las rayitas entran en el cuadro siguiente (a 15 fps, hasta ~0,07 s; a 30 baja a la mitad).
- **Cortes de música** (sobre 300 Hz): P2 5,59 s, ~12-15 dB; P4 16,95 s, 17 dB; Q5 49,29 s, ~9-14 dB.
- **Empalme "Óscar," + "hace" (w1, 0,60 y 32,56 s):** cae en un hueco de ~60 ms bajo -45 dB; tono 150-175 Hz antes y 163-196 después; "Óscar" sale ~3-5 dB más fuerte que "hace", normal en un vocativo. Sin salto ni ruido de fondo.
- **Empalme "¡Óscar!" + "¡Escuchá!" (w9, 16,23 s):** ~0,1 s de silencio, tapado por el ambiente (-43 dB); tono 223-271 Hz en "Óscar" y 250-270 en "chá", nivel parejo. El rebrote final (la "r") ya no está.
- **Burbujas:** "Ese fui yo." ~9,93 · "¡Escuchá!" ~16,40 · "Yo grabo." ~26,47 · "Fue el termo." ~38,80 · "Al elevador." ~46,0, a no más de un cuadro o dos de la voz. Ninguna adelanta un remate. En P1 el "tac, tac, tac" completo desde el cuadro 0 es el gancho.
- **Bocas:** abren con cada golpe y quedan cerradas en las pausas de w6, w9 y o14.
- **Cierre 49,93-53,0 = 3,07 s.** La cola llega a cero, sin corte.

## Guion y datos, bien
- 4 veces = 1:30 + 0:30 + 1:15 + 1:15 = **4 h 30**; × 1.600 = **$ 7.200**. "4 veces" entra con "Viernes.", la cuarta; el rótulo dura 2,3 s.
- **0:08** en la orden y en el video frenado, con la barra al final; el visor llega a 0:07. Domingo 17:20 (chip) y 17:24 (orden). Turno lunes 9:00, 8:55, 9:00. Reloj **9:15** en el cierre, coherente con "1 visita · 10 minutos".
- Órdenes 1.702 (SBC 4127 · Walter) y 1.703 (SAF 7713 · Sergio) iguales en todas las pantallas.
- **Seguridad vial:** cinturón en los cuatro personajes de los planos de cabina; Walter no toca el celular; graba Graciela; "Que grabe el acompañante, o con el auto frenado" está toda la grabación.
- El sistema no diagnostica: "Suena a" y "Óscar: revisar". Ortografía, voseo y signos bien. Sin marcas; el cartel no dice Scalerics. Portada bien.
- `descripcion.txt`: palabra en la primera línea, "4 h 30 de taller", aviso del acompañante, videollamada, 6 hashtags. Bien.

## Punto por punto contra la ronda 1
**Sonido:** 1 clics al final de las voces: **corregido** · 2 "¡Óscar! ¡Escuchá!": **corregido** en la onda (falta un oído) · 3 "Óscar" de w1: **corregido**, ídem · 4 TAC más bajo que Walter: **sigue**, por el techo (BAJA 2) · 5 TAC del celular tapado: **corregido** (27,44, después de "grabo", a ~1-2 dB de P3) · 6 palmadas: **parcial** (MEDIA 1) · 7 corte de P4: **corregido** (5 → 17 dB) · 8 corte tras "termo": **corregido, suave** (BAJA 3) · 9 clac: **corregido** (3 golpes, 42,32-42,66, antes de Maxi) · 10 toques tarde: **corregido** (`desde: 0.055`) · 11 "c" de w3: cortes corridos a 1,40 y 2,30, **corregido** · 12 "Yo grabo." en dos tiempos: **corregido** · 13 cierre: **corregido** (3,07 s).
**Guion:** 1 cinturones: **corregido** · 2 celular de Graciela: **corregido** (se ve la pantalla) · 3 mismo segundo, dos imágenes: **corregido** (0:08) · 4 CLAC gigantes: **corregido** · 5 burbuja del cuadro 0: **corregido** · 6 "4 veces" con "Viernes.": **corregido** · 7 reloj: **corregido** (9:15) · 8 descripción: **corregido**.
