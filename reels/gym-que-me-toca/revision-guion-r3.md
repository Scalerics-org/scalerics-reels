# gym-que-me-toca · revisión de guion y datos · ronda 3 (15-12)

Revisor independiente; no se arregló nada. Sin Chrome. Se miró `renders/gym-que-me-toca-final.mp4` (06:37, 45,00 s;
paso 10: -13,97 LUFS, TP -2,37) con cuadros cada 0,5 s (8 hojas de 6x2), tiras a 5-10 fps en 34,6-36,7 s y cuadros
sueltos a 540 px (0; 11,2; 13,5), más `portada.png`, `guion.txt`, `partes/*.txt`, `descripcion.txt`, `portada.json`,
`fuentes.md`, `NOTAS-constructor.md` y `revision-guion-r2.md`. No se escuchó el audio.

## Veredicto
**Pasa en guion y datos.** Ningún defecto alto. Queda 1 de gravedad media, corto y fácil (el plano de "Nacho, ¿y
eso?" arranca con la pesa rusa colgando a la altura de la entrepierna) y 4 bajos. Los cambios de planos y cámaras
de la ronda 2 no rompieron la lectura: el chiste y la plata se siguen leyendo.

¿Un dueño se lo manda a otro? Sí. La caja de zapatos con "FICHAS", el contador "¿Qué me toca?: 1 → 23" con el reloj
19:12 → 19:35, "¿Y cuántas van?" / "…Treinta y cinco." con las 35 tildes, y "Esa la sé de memoria." con la sentadilla
a la par y los "1… 2…" son reconocibles para cualquiera que tenga una sala. ¿El remate pega? Sí; el callback de la
parte 2 ("¿Cuántas van?" / "Cuatro.", "Esa no la sé." / "Dale cuatro semanas.") lo cierra bien.

## Defectos

1. **35,9-36,2 s (arranque de Q4, "Nacho, ¿y eso?") · media.** La ronda 2 congeló la pesa arriba durante el
   diálogo, pero el plano abre con Nacho de frente y la pesa verde colgando entre las piernas (35,9-36,0) y la
   burbuja "Nacho, ¿y eso?" aparece en 36,1 con la pesa todavía a la altura de la cadera; recién en 36,3 llega al
   pecho. Son ~0,3 s, pero "¿y eso?" + pesa en la entrepierna es justo el doble sentido que se quería evitar en un
   reel que se comparte. Corrección: que el plano Q4 empiece con la pesa ya en el punto alto (o que la burbuja entre
   recién cuando la pesa pasó la cintura).

2. **42,2-45,0 s (voz del cierre) · pendiente de oído (media si se confirma).** Sigue sin verificarse de oído que
   Mauro diga "Comentá" (agudo) y no "Comenta"; el STT oye "Comenta rutina" y las notas dicen que la envolvente marca
   "comen-TÁ". En pantalla ("Comentá / RUTINA / y te mando cómo funciona para tu gimnasio") y en la primera línea de
   `descripcion.txt` está bien. Corrección: que el coordinador o el revisor de sonido lo escuche antes de entregar.

3. **34,9-35,8 s (Q3s, "19:35 · Mauro: enseñando") · baja.** Graciela está parada con las manos juntas; no baja en
   sentadilla hasta el banco como dice el guion (la nota del constructor dice que baja "enseguida", pero en el
   render no se ve). Mauro señala hacia abajo, así que el rótulo se entiende. Corrección opcional: que se la vea
   bajar.

4. **32,8-34,9 s (panel del turno) · baja.** "Les toca cambio 0 ✓" y "Al día 23": en pantalla solo se ve cambiar a
   Nacho; Majo y Sole quedan cambiadas fuera de cuadro. Cierra igual (son 33 minutos de turno). Sin cambio necesario.

5. **38,4-41,5 s (Q4g, "Esa no la sé.") · baja (sigue de r2).** Graciela con las manos en la cintura, sin el gesto
   de copiar el balanceo y frenarse. El chiste se entiende por la burbuja. Corrección opcional.

## Verificado y bien
- **Cuadro 0:** "GIMNASIOS" gigante (verde, recuadro, arriba), chip "Lunes, 19:00.", escena en curso (Nacho en
  plancha, cronómetro 0:14, Graciela le toca el hombro, socios con la mano levantada y burbujas "¿Qué me toca?").
- **Dolor con su plata, legible:** "23 socios · 35 min buscando fichas" (5,0-7,5), "La misma rutina / hace 8 meses"
  (12,0-13,0), "4 se fueron así / $ 7.600 por mes" (13,0-15,0, sobre Nacho y la caja volcada). 4 × $ 1.900 = $ 7.600.
- **Números del caso cierran:** contador 1 → 23 = "23 en sala"; reloj 19:00 → 19:35 = 35 min; ficha "13/4 · Cambiar en
  4 semanas"; tildes 10 + 10 + 10 + 5 = 35 (cuadro de 11,2 s; el dedo tapa dos pero el conteo se ve) = "Treinta y
  cinco"; 13/4 → 14/12 = 35 semanas ≈ 8 meses. Parte 2: "Semana 2 de 4", 5 ejercicios, 0 → 1 → 3 de 5; "Hoy les toca
  cambio: 3" + "Al día: 20" = 23; Nacho "cumplió la semana 4 · hizo 11 de 12"; editor Sentadilla 3 × 12 → Balanceo
  con pesa rusa 3 × 15, Remo 40 → 45 kg, Plancha 30 → 45 s; "Enviada a Nacho ✓ 19:02"; "16 → 23 de 23 ✓"; "¿Qué me
  toca?: 0" con 19:35. "Veintitrés veces" de la descripción = contador.
- **Solución ≥ mitad:** parte 2 + cierre ≈ 21,8-45,0 s (~51 %), más el cartel (~20,4-21,8).
- **Interfaz promete solo lo que se vende:** rutina del socio en el celular con la nota del profe, panel de rutinas,
  editor con "Guardar y enviar", panel del turno. Nada de IA ni de funciones inventadas.
- **Cartel:** "Un sistema / más tarde…", sin "Scalerics", fondo verde con manchas.
- **Cierre conectado:** Mauro en el mismo mostrador, la tablet donde estaba la caja (FICHAS tachado → BANDAS),
  Graciela y Nacho atrás; tarjeta "Comentá / RUTINA / y te mando cómo funciona para tu gimnasio" y la línea chica "La
  rutina de cada socio, en su celular · scalerics.com". Sin tarjeta de videollamada (correcto en 8d).
- **Burbujas = `partes/*.txt`**, palabra por palabra; ortografía y tildes correctas (qué, cambiás, Acá, cuántas,
  Hacé, sé, Cuántas, glúteos, cuidá, bajá, enseñando, Comentá, cómo); voseo; plural en la descripción ("Hacemos").
  Sin rayas largas, emojis, "bot", "chatbot" ni marcas o logos reales ("Estudio Mauro" inventado).
- **`descripcion.txt`:** primera línea "Comentá RUTINA y te mando cómo funciona para tu gimnasio.", antes de
  "Agendá una videollamada gratis en scalerics.com (link en el perfil)"; 6 hashtags.
- **Portada (punto 7):** Graciela con el puño levantado y Mauro con la ficha "Gustavo" sobre la caja FICHAS llenando
  la mitad de arriba (fondo limpio, sin subtítulos); `chica` "Lunes, 19:00.", `grande` "¿Qué me toca?" (3 palabras,
  entre signos), `sello` "GIMNASIOS" ya sin pisar la vincha; navy, velo 11,18,32, verde #5ce611. Todo dentro del
  recorte 4:5.
- Rubro: no repite con el reel anterior (distribuidoras). Sigue valiendo la nota de r2: 5.º de gimnasios con Mauro;
  que el próximo de gimnasios espere.
