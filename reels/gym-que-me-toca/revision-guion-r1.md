# gym-que-me-toca · revisión de guion y datos · ronda 1 (13-12)

Revisor independiente. No se arregló nada. Sin Chrome: se miraron las hojas `renders/snap/pasa2/h0, h24, h48, h72`
(cada 0,5 s), tres cuadros sueltos, `portada-src/fondo-limpio.png` y el código que genera los textos (`gen.mjs`,
`assets/tres.js`, `compositions/`). Ojo: `pasa2` es anterior a los últimos arreglos del constructor (Q2 de 0,4 a 0,5 s,
iris, "FICHAS" cortado), así que lo que depende de esos cuadros hay que volver a mirarlo en el mp4. No se escuchó ningún audio.

## Veredicto
Ningún defecto de gravedad alta de guion o datos. Los números del caso son idénticos en todas partes y la aritmética
cierra. Hay 6 defectos de gravedad media (1 a 6) que conviene corregir antes de entregar y 9 de gravedad baja.

## Defectos

1. **13,79-15,46 s · `assets/tres.js:1219` y `gen.mjs:55` · media.** El dolor con su plata casi no se llega a leer.
   "Este año se fueron 4 / con la rutina del primer día" (10 palabras, la segunda línea a 50 px) está 0,80 s en pantalla
   (13,79 a 14,59) y "4 × $ 1.900 = $ 7.600 por mes" 0,87 s (14,59 a 15,46). Es el punto 2 de "ANTES QUE TODO" y no tiene
   voz que lo sostenga. Corrección: pasar a los dos pasos que ya prevé `plan.md` ("La misma rutina hace 8 meses" y
   después "4 se fueron así · $ 7.600 por mes"), o dejar el rótulo de la plata al menos 1,5 s (que siga sobre el
   primer medio segundo de P4, la caja dada vuelta).

2. **13,79 s · `assets/tres.js:1010` · media.** "Este año se fueron 4 con la rutina del primer día" es ambiguo: se
   puede leer como que se llevaron la rutina. Corrección: "Este año se fueron 4: seguían con la rutina del primer
   día", o la versión corta del punto 1.

3. **46,47-47,97 s · `gen.mjs:277` (`top: 1600px`) · media.** La línea chica "La rutina de cada socio, en su celular /
   scalerics.com" va en y 1600-1740: queda fuera de la zona segura (y 285-1635) y debajo de la interfaz de Instagram
   (descripción y botones). Es la única mención del producto y de la web en el video. Corrección: subirla a
   y ≤ 1500 (por ejemplo pegada debajo de la tarjeta "Comentá RUTINA", subiendo la tarjeta unos 120 px).

4. **36,12-37,42 s · `assets/tres.js:904` · media.** "¿Qué me toca?: 0" está dibujado DENTRO del panel de la tablet,
   como si el sistema contara las veces que le preguntan al profe. Esa función no existe y no está en la lista de
   `plan.md` (el panel muestra semana, a quién le toca cambio y quién la hizo). El callback es bueno, pero como
   interfaz promete algo que no se vende. Corrección: sacar el contador del panel y ponerlo como rótulo aparte, la
   misma tarjeta `CONT` de la parte 1 en el mismo lugar (arriba), en verde con "0", sobre la tablet; el panel queda
   con "Ya marcaron ejercicios: 23 de 23 ✓" y "Con la rutina vencida: 0".

5. **Todo el reel · duración 47,97 s · media.** CLAUDE.md: con diálogos, "hasta ~45 s"; `stats.md` dice que lo que
   decide es el visionado medio. El reel usa el tope duro del plan (48 s). Corrección (recortes que el propio plan
   prevé): el editor de Q2 con un solo cambio (sentadilla por pesa rusa) en vez de tres, sacar el plano Q2c o el
   rótulo "Le llega al instante" (ver 7), y Q4c más corto. Objetivo: 45 s o menos sin tocar las tres pausas.

6. **`portada-src/fondo-limpio.png` y `portada.json` · media.** (a) En el cuadro elegido la mano de Mauro queda
   sobre el ojo y la nariz: en miniatura se lee como que se mete el dedo en la nariz o el ojo. (b) La cabeza está
   cortada arriba (y 0) y la "S" de "FICHAS" toca el borde de la caja. (c) Sin la cola de socios no hay nadie que
   "diga" la frase de `grande` ("¿Qué me toca?"); el plan pedía a Mauro con la caja y la cola detrás. (d) Falta
   `portada.png` (todavía no hay mp4): hay que generarla y mirarla. Los textos sí cumplen el punto 7: `chica`
   "Lunes, 19:00." (2 palabras), `grande` "¿Qué me toca?" (3, entre signos), `sello` "GIMNASIOS", navy, velo y
   verde correctos, mismas claves que `anotamelo`. Corrección: otro cuadro limpio con la mano en la ficha (no en la
   cara), la cabeza entera y al menos dos socios de la cola o Graciela detrás.

7. **35,24-36,12 s · `assets/tres.js:1014` · baja.** El rótulo "Le llega / al instante" no está en `guion.txt` ni en
   `plan.md`. No es falso (el plan dice "al socio le aparece la nueva") pero "al instante" es una promesa nueva y
   el plano ya se entiende solo. Corrección: sacarlo, o cambiarlo por "Y le aparece al socio".

8. **28,09 s en adelante · `assets/tres.js:873` · baja.** "Nacho · semana 4 de 4 · hizo 11 de 12" un lunes: si la
   semana 4 arranca ese lunes, lo máximo posible es 9 hechas (10 con la de hoy). Lo mismo "Majo · hizo 12 de 12"
   (ya terminó y todavía es lunes de la semana 4). Corrección: "hizo 9 de 12" para Nacho y "9 de 12" / "8 de 12"
   para Majo y Sole, o dejarlo y asumir que nadie lo cuenta. No afecta la voz ("Semana cuatro. Te toca cambio.").

9. **36,12 s · `assets/tres.js:907` · baja.** A las 19:02 el panel decía "Hoy les toca cambio: 3" y en pantalla solo
   se cambia la de Nacho; a las 19:35 dice "Con la rutina vencida: 0". Además "vencida" y "toca cambio" son dos
   nombres para lo mismo. Corrección: "Les toca cambio: 0 ✓" (mismo rótulo que en Q2, de 3 a 0), que además hace el
   callback más claro.

10. **11,30-12,13 s · inserto del dorso de la ficha · baja.** Las tildes dan 20 + 15 = 35 en el código
    (`tres.js:514-515`), pero el dedo tapa las dos últimas de la segunda fila y debajo quedan 15 casilleros
    vacíos: a ojo no se puede contar 35 y el dedo se frena sobre la tilde 34. No contradice nada. Corrección: que
    el dedo termine a la derecha de la última tilde (sin taparla).

11. **3,50-4,48 s · P2a · baja.** Las fichas "Gabriel, Gimena, Gonzalo, Gustavo" pasan a 0,24 s cada una y en el
    cuadro de 4,0 s la mano tapa el nombre: el chiste "ninguna dice Graciela" no se llega a leer. Corrección: tres
    nombres en vez de cuatro (0,32 s cada uno) y la mano por el costado de la ficha.

12. **27,59-28,09 s · `gen.mjs:181` · baja.** El chip "19:02." dura 0,5 s y el reloj 3D ya dice 19:02 en el mismo
    plano y en los siguientes. Corrección: sacar el chip. Lo mismo, como ya anotó el constructor, el chip rojo
    "19:35." pegado al reloj 3D que dice 19:35 (6,33-8,25 s): elegir uno.

13. **44,63-45,10 s · Q4c · baja.** "3 de 5 ✓" está 0,47 s en pantalla (el inserto abre en "2 de 5 ✓"). El guion
    pedía mostrar "Piernas · 3 de 5 ✓". Corrección: abrir el inserto ya con el toque en curso, o cortarlo (ver 5).

14. **`fuentes.md` · baja.** (a) `sfx/cero.mp3`: dice "licencia: la de esa página"; en
    `reels/anotamelo/fuentes.md:41` el mismo archivo figura como CC0 1.0: copiar esa licencia. (b) `sfx/stinger.wav`
    no tiene link (los demás de Freesound sí). (c) `bgm/pizzicato.wav` dice "CC0" sin versión. (d) Los seis
    sonidos del banco de HyperFrames no tienen licencia anotada (igual que en la base). Todos los archivos que usa
    `gen.mjs` están en la tabla; no falta ninguno. No hay afirmaciones de afuera sin fuente: todos los datos son
    del caso inventado y `fuentes.md` lo dice.

15. **Voces · `NOTAS-constructor.md:30-38` · baja (pasa a alta si se confirma al oído).** Ninguna voz se escuchó.
    El constructor anotó que el STT de las tomas oía "comentar rutina" (m18), "me cambia la rutina" (n3) y no oía
    el "¿Ya?" (n12). Los `palabras-*.json` finales tienen el texto del guion, así que no sirven de prueba. Para el
    revisor de sonido: confirmar "Comentá" y "cambiás" con voseo y que "¿Ya?" se oye; si no, regenerar esa toma.

## Lo que se verificó y está bien

- **Números del caso, idénticos en guion, plan, fuentes, descripción, código y cuadros:** 180 fichas (solo en la
  caja, no hay texto); contador "¿Qué me toca?: 1 / 9 / 23"; reloj 19:00, 19:17, 19:35; "23 socios · 35 min buscando
  fichas"; ficha "NACHO · RUTINA A · 13/4" y "Cambiar en 4 semanas"; "…Treinta y cinco."; "La misma rutina hace 8
  meses"; "4 × $ 1.900 = $ 7.600 por mes" (4 × 1.900 = 7.600); "Día 2 · Piernas · Semana 2 de 4", 5 ejercicios,
  "0 de 5", "1 de 5 ✓", "2 de 5", "3 de 5"; "Turno 19:00 · 23 en sala"; "Hoy les toca cambio: 3" + "Al día: 20" = 23;
  "Nacho · Rutina A · semana 4 de 4 · hizo 11 de 12"; "Enviada a Nacho ✓ 19:02"; "Rutina B · Semana 1 de 4";
  "23 de 23 ✓"; "Lunes · 19:35"; cronómetro 0:14 y 0:30 ✓.
- **Fechas:** del lunes 13-4-2026 al lunes 14-12-2026 hay 245 días = 35 semanas = 8 meses. 23 × 1,5 min = 34,5.
- **Ficha y editor:** los cuatro renglones de la ficha de cartón son los mismos del editor (Sentadilla 3 × 12, Remo
  3 × 12 · 40 kg, Press banco 3 × 10, Plancha 3 × 30 s) y los cambios coinciden con el celular de Nacho (pesa rusa
  3 × 15, 45 kg, 45 s).
- **Burbujas contra `guion.txt` y `partes/*.txt`:** los 18 parlamentos, palabra por palabra. Ortografía, tildes
  (qué, cuántas, Acá, Hacé, sé, cambiás, Comentá, cómo, más, glúteos, cuidá, bajá, Día, enseñando), signos de
  apertura, voseo: sin errores. Ninguna raya larga ni emoji en texto visible (los "→" y "✓" son de interfaz).
- **Estructura "ANTES QUE TODO":** "GIMNASIOS" a 138 px en el cuadro 0 sobre la escena en curso, con "Lunes,
  19:00." y las burbujas mudas; dolor con plata (ver 1 y 2 por el tiempo en pantalla); solución 25,19 s de 47,97
  (52,5 %) con interfaz recreada; "Comentá RUTINA" en pantalla (150 px, recuadro verde), en la voz (m18) y en la
  primera línea de `descripcion.txt`. RUTINA no se usó en ningún reel anterior (`ideas.md`). El reel anterior en
  "Hechos" es de distribuidoras: no repite rubro.
- **`descripcion.txt`:** primera línea correcta, línea "Agendá una videollamada gratis en scalerics.com (link en el
  perfil)" antes de los hashtags, 6 hashtags, plural ("Hacemos"), solo promete lo de la lista del plan.
- **Producto:** nada de armar rutinas solo, contar repeticiones, videos, retención, cuotas, accesos ni reservas (la
  única duda es el contador del punto 4). Ningún "bot", "chatbot" ni "agente". El cartel dice "Un sistema / más
  tarde…", sin "Scalerics". Sin marcas reales ("Estudio Mauro" es inventado; pantallas genéricas).
- **Tono:** nadie queda mal parado. Mauro cronometra, corrige y se acuerda de la rodilla; "Treinta y cinco." lo dice
  él. Sin agresividad ni muletillas prohibidas.
- **El remate:** pega. La caja de zapatos con fichas y la rutina que nadie cambió son reconocibles para un dueño de
  gimnasio, la pausa de 1,03 s con el dedo en las tildes está, y "Esa la sé de memoria." con la sentadilla a la par
  es mejor que el remate. Un dueño se lo manda a otro.
- **Callback sin sonido:** se entiende. Mismo encuadre y chip "Lunes, 19:00.", la pregunta invertida en burbuja,
  "Cuatro." en el mismo plano y tamaño que "…Treinta y cinco.", la caja con "FICHAS" tachado y "BANDAS", "Esa no la
  sé." contra "Esa la sé de memoria.". Todo el diálogo va en burbujas.
