# vete-guarderia · revisión de SONIDO Y RITMO + GUION Y DATOS · ronda 3 (final)

Revisor independiente. Revisé de cero `renders/vete-guarderia-final.mp4` (50,00 s, 1080x1920, 30 fps, AAC 48 kHz,
render de las 08:42) contra `assets/audio/*` (08:03) y `assets/tiempos3d.js`. Herramientas: ffmpeg (ebur128 con
peak=true, astats), `medir.py`, `medir-sfx.py` sobre el mp4, voz-resto por tramos de 0,5 s con un script propio que
dice dónde cae cada máximo, correlación mezcla-mp4, hojas cada 0,25 s (200 cuadros), cuadros a media resolución en
los insertos, STT de Google **sin sesgo** (sin las frases del guion como pista) sobre tramos recortados del mp4, y
envolvente de energía y cruces por cero de las tomas dudosas. No edité nada salvo este informe.

**Veredicto: SE ENTREGA.** Sin defectos de gravedad alta ni media. Quedan observaciones bajas, ninguna bloqueante.

## Medidas (cumple)
| | medido | meta |
|---|---|---|
| Integrado final | **-14,1 LUFS** | -14 |
| True peak | **-3,0 dBTP** (astats -3,06 dBFS, flat factor 0) | ≤ -1,5, sin clipping |
| LRA | 6,0 LU | |
| Voz sobre el resto, ventanas pareadas de 0,5 s | mínimo **13,0 LU**, mediana 27,8 | ≥ 6 LU |
| Voz sobre el resto, criterio viejo (máximos del tramo) | 6,3 LU en el tramo 10,5-11,0 | ≥ 6 LU |
| Máximo sin voz (`medir-sfx.py` sobre el mp4) | **-31,9 LUFS** | techo -31 |
| Techo por efecto en `gen.mjs` | todos ≤ -31 (la tiza justo en -31; el resto entre -32 y -52) | -31 |

- **El 6,3 LU no es un problema real.** En el tramo 10,5-11,0 el máximo de la voz (-27,8 a 10,5 s) es la cola de
  "Viene." (b7 termina en 10,18 y la ventana de 400 ms la arrastra): ahí no hay nadie hablando. El máximo del resto
  (-34,1 a 10,9) es el ring del teléfono, más la puerta y la campanita de Walter, que se va. Con las ventanas pareadas el
  peor tramo con habla real es 13,0 LU. Confirmo lo que dice el constructor.
- **Los stems coinciden con el render:** `mezcla.wav` correlaciona con el audio del mp4 entre 0,9991 y 0,9999 en
  todos los tramos de 4 s, con desfase 0.
- Observación: `paso10.sh` usa `loudnorm=I=-14:TP=-1.7:LRA=20` (la receta del CLAUDE.md dice TP=-1.5:LRA=11). El
  resultado es lineal y cumple, así que no cambia nada.

## Ritmo y estructura
- Duración **50,0 s**. Las partes, de `tiempos3d.js`:
  - Parte 1: 0-22,52.
  - Cartel: 22,52-24,69 (2,17 s).
  - Solución: 24,69-46,98.
  - Cierre: 46,98-50,00 (**3,0 s**, cumple).
  - Parte 2 + cierre = 25,3 s, **50,6 %** (cumple ≥ 50 %).
- **Ningún plano pasa los 3 s sin cambio.** Los más largos son:
  - P1 0-2,9: VETERINARIAS sale a 1,8.
  - Q1 OTS 24,5-27,16 (2,6 s).
  - Q3 Walter 33,3-35,97 (2,6 s): el globo entra a 33,4.
  - Q5 chat 42,43-44,96 (2,5 s): "Nueva reserva" cae a 43,5.
  - P4 chat 12,33-14,5 (2,2 s).
- **Pausas:**
  - "¿Y Coco?" termina en 9,05 y "Viene." entra en 9,67: **0,62 s**.
  - El segundo audio termina en 18,89 y "Reservado." entra en 20,44: **1,55 s**, con el borrado (19,24) y la tiza
    (19,69) a la vista y al oído.
  - En Q5, el audio termina en 43,96 y "Reservado." entra en 45,04: 1,08 s, con "Nueva reserva" de por medio.
- **Burbujas sincronizadas** (cuadro donde aparece / arranque de la voz):

  | burbuja | aparece | voz |
  |---|---|---|
  | "Bruno, ¿me lo cuidás?…" | 0,0 | 0,25 |
  | "¿Hasta cuándo?" | 3,0 | 3,02 |
  | "Hasta el dos." | 3,75 | 3,86 |
  | "Ese está vacío." | 6,5 | 6,41 |
  | "Es de Coco." | 7,75 | 7,66 |
  | "¿Y Coco?" | 8,5 | 8,41 |
  | "Viene." | 9,75 | 9,67 |
  | "Reservado." | 20,5 | 20,44 |
  | "Bruno, guardame…" | 24,75 | 24,79 |
  | "Te mando el link." | 27,25 | 27,24 |
  | Q3, "Bruno, ¿me lo cuidás?…" | 33,5 | 33,39 |
  | "Nueve. Ya las reservaste." | 36,0 | 36,02 |
  | "¿Y Coco?" (Inés) | 39,75 | 39,69 |
  | "Avisó." | 40,5 | 40,6 (0,1 s antes, ver B5) |
  | "Reservado." (Q5) | 45,0 | 45,04 |

  El texto de cada globo es el del guion.

## SFX contra lo que se ve (cuadros del mp4)
Todas las acciones visibles tienen su sonido y no hay ningún sonido sin acción:

| t (s) | sonido | lo que se ve |
|---|---|---|
| 0,0 | campanita, pop, tela | Walter recién entró |
| 1,64 | ladrido lejano | los caniles al fondo |
| 4,76 | hoja | Bruno abre el cuaderno |
| 5,21 | whoosh | inserto del cuaderno |
| 6,6 | whoosh | travelling al canil 6 |
| 10,53 / 10,58 | puerta y campanita | Walter sale por la puerta de vidrio |
| 10,68 | ring | J-cut al teléfono a 10,88 |
| 10,47, 11,22, 11,95 | ticks | el contador pasa a 1 → 2 → 3 (lo verifiqué en los cuadros) |
| 11,1 | pop | "Lleno." |
| 11,59 | notificación | el chat de Lucía |
| 12,33 / 12,58 | whoosh y notificación | el chat del papá de Coco y su audio |
| 15,71 | tick y pop | el rótulo de la plata |
| 17,38 | notificación | el segundo audio |
| 19,24 / 19,69 | borrado y tiza | la manga borra FIESTAS y escribe TURISMO |
| 21,57 / 21,77 | fuegos y aullido a coro | la ventana con fuegos y los perros |
| 21,97 | stinger | |
| cartel | whoosh y pops | las letras que rebotan |
| 24,71 | campanita | |
| 28,46 / 28,71 | toques | las fechas |
| 28,91 | pop | la ficha |
| 29,26 | toque | Pagar |
| 29,46 | ding | "Reservado ✓" |
| 30,74 | notificación | el recordatorio |
| 31,21 | toque | "No vamos" |
| 31,46 | pop | "Canil 6 liberado" |
| 32,21 | vibración | el celular de Walter |
| 32,61 / 32,78 | toque y ding | Reservar y "Reservado ✓" |
| 38,89 | toque y ding | "Ingresó ✓" |
| 39,49 | puerta | Inés se asoma |
| 41,23-41,73 | whoosh, ticks y ding | el 9 pasa a 0 |
| 43,51 | ding | "Nueva reserva" |
| 45,98 | aullido | los seis perros, en el plano que abre en 45,83 |
| 46,98 | whoosh | la tarjeta |
| 47,02 | pop | GUARDERÍA |
| 48,05 | pop | la línea chica |

## Lo que se oye (STT sin sesgo sobre el mp4 + acústica)
| tramo | STT sin pista | conclusión |
|---|---|---|
| 0,1-2,9 "Bruno, ¿me lo cuidás?…" | "bru me lo cuidas es una noche nomás" | La envolvente es continua y sonora de 0,26 a 0,58 s (0,32 s, sin corte) y baja de a poco hasta -26 dB: es "Bruno" con la "-o" final débil. Ver B1. |
| 6,25-7,5 "Ese está vacío." | "está vacío" | En la toma hay una vocal (60 ms), una /s/ (cruces por cero al 83 %), otra vocal, la oclusión y "tá": es "ese ehtá" con la s aspirada. El STT funde "ese" con "está". Baja. |
| 9,5-10,3 "Viene." | "viene" | Bien. |
| 20,3-21,4 "Reservado." (P5) | "preservado" | La toma arranca con una fricativa corta ("r" vibrante) y sigue "-servado" entero hasta el "-do". Es la "r" inicial con la cola de la tiza encima, no un error de la toma. Baja. |
| 44,9-46,0 "Reservado." (Q5) | "reservado" | Bien. |
| 46,5-50 "Comentá GUARDERÍA…" | "Comenta guardería y te mando cómo funciona para tu veterinaria" | La frase está entera. El STT normaliza la tilde, y la ronda 2 ya mostró que el acento cae en "-tá". Bien. |
| 39,6-41,2 "¿Y Coco?" / "Avisó." | "ikoko aviso" | Bien. |
| 35,9-38 "Nueve. Ya las reservaste." | "9 charlas reservaste" | "ya las" con el yeísmo rioplatense ("shalas"). Es el acento de la voz: bien. |

## Defectos

### Gravedad alta
Ninguno.

### Gravedad media
Ninguno.

### Gravedad baja
- **B1 · 0,26-0,58 (y 33,39) · "Bruno" con la segunda sílaba débil.** El STT sin pista vuelve a oír "bru". La acústica
  da una palabra sonora entera, y el globo dice "Bruno". Se puede dejar.
- **B2 · 0-50,0 · la duración es de 50 s**, por encima del "hasta ~45 s" con diálogos. La solución no se puede achicar
  sin bajar del 50 %. Es una observación, como en r2.
- **B3 · 42,43-45,8 · se oyen los fuegos lejanos sobre el chat**, y no hay fuegos en cuadro hasta 45,8. Es sonido fuera
  de cuadro justificado por el chip "00:00." y continúa en el plano de la ventana, así que se puede dejar.
- **B4 · 20,44 · "Reservado." de P5 empieza con la tiza encima** (la tiza termina en 20,54). Se entiende, pero el STT oye
  "preservado". Si se toca algo, que la tiza termine 0,1 s antes. No hace falta.
- **B5 · 40,5 · el globo "Avisó." aparece 0,1 s antes que la voz** (corte a Q4b). Es imperceptible.
- **B6 · `guion.txt` todavía tiene corchetes de tiempo del plan original** (0-5,4, cartel 21,2-23,3, cierre
  43,5-46,9). La cabecera ya aclara que valen los de `tiempos3d.js`. Es solo documentación.

## Guion y datos (verificado, sin defectos)
- **Cuadro 0:** "VETERINARIAS" gigante en el recuadro verde desde el cuadro 0 hasta ~1,8 s, arriba de la escena en curso:
  - El chip "24 de diciembre, 20:10.".
  - Walter con Simón, la bolsa "15 kg" y la camita.
  - El globo "Bruno, ¿me lo cuidás? Es una noche nomás.".
  - La pizarrita "RESERVADO · COCO · FIESTAS".
- **La plata del caso coincide con lo que se ve:**
  - El contador "Dijimos que no" va 1 (Walter se va), 1 → 2 (teléfono, "Lleno."), 1 → 2 → 3 (Lucía por Lupe).
  - El rótulo dice "Canil 6 vacío: 9 noches × $ 900 / $ 8.100 perdidos / y les dijimos que no a 3". Del 24/12 al 2/1
    son 9 noches y 9 × 900 = 8.100.
  - En la parte 2:
    - "24/12 → 2/1 · 9 noches".
    - "Seña (3 noches): $ 2.700" (3 × 900).
    - "Lista de espera: 2": eran 3 los rechazados y Walter entró.
    - "Cancelaciones avisadas: 1".
    - "Noches vacías: 9 → 0", con las barras que pasan de 5 a 6 de 6.
    - "6 de 6, todas las noches".
    - Check-in de Simón: "Canil 6 · 24/12 → 2/1 · 9 noches".
  - Todo es coherente.
- **La solución va de 24,69 a 50,0 (50,6 %) y se entiende qué se compra.** En pantalla:
  - El link "Reservá tu lugar" con el cupo de cada noche, la ficha, la seña y "Reservado ✓".
  - El recordatorio con Confirmo / No vamos y "Canil 6 liberado".
  - La lista de espera en el celular de Walter, con "Reservado ✓ · Simón".
  - El check-in con "Ingresó ✓".
  - El panel de ocupación.
- **Callbacks:**
  - "Es una noche nomás." / "Nueve. Ya las reservaste.".
  - "¿Y Coco?": "Viene." → "Avisó.".
  - El chat de las 00:00 con la misma foto de la playa.
  - "¿Me lo guardás para Turismo?": la tiza → "Nueva reserva · Coco · Semana de Turismo · Seña ✓".
  - Los aullidos: frente al canil vacío en la parte 1, con los seis caniles ocupados en la parte 2 (Simón en el 6).
- **Cierre:** "Comentá GUARDERÍA y te mando cómo funciona para tu veterinaria":
  - En la tarjeta, con GUARDERÍA en el recuadro verde.
  - En la voz.
  - En la primera línea de `descripcion.txt`.
  - La línea chica "Una agenda online para tu guardería, con cupo y seña · scalerics.com".
  - La descripción tiene "Agendá una videollamada gratis en scalerics.com (link en el perfil)" y 6 hashtags.
- **Cartel:** "Una agenda online / más tarde…", sin "Scalerics", con la voz de Rasalgethi.
- **Palabras y marcas prohibidas:** sin "bot", "chatbot", "agente de IA" ni WhatsApp/Instagram en el reel ni en la
  descripción. Sin marcas ni apps reales: chat genérico, bolsa sin marca.
- **Voseo:** cuidás, guardás, guardame, Reservá, ¿Confirmás?, ¿Lo reservás?, Comentá. En la descripción, plural
  ("Armamos").
- **Sin rayas largas** en el guion, la descripción ni `portada.json`.
- **Ortografía, revisada en los cuadros:** cuaderno, pizarritas, chats, link ("Guardería · Veterinaria Inés", "ene"),
  recordatorio, lista de espera, check-in, panel, rótulos ("Tu cliente ve el cupo y reserva con seña"), chips y
  tarjeta. Sin errores.
- **Nadie queda mal parado:** Walter es un caradura simpático, el papá de Coco avisa en la parte 2 y Bruno e Inés
  quedan como dueños ordenados.
- **Créditos:** `fuentes.md` acredita todos los SFX que suenan en `gen.mjs`:
  - pop, k-cloth_1/2, campanita, zumbido-lazo y ladrido-golden.
  - k-page-turn, whoosh-short, whoosh, puerta-abre y bsb-ring.
  - k-tick, notification, bsb-fuegos-lejos, bsb-aullido-1/2 y stinger.
  - tiza, click-soft, cero y vibra.
  - La música pizzicato y el narrador Rasalgethi.
- **Portada:** cumple el punto 7.
  - `grande` "¿Hasta cuándo?" (2 palabras, entre signos), `chica` "24 de diciembre.", `sello` VETERINARIAS.
  - Verde `#5ce611`, velo "11,18,32", fondo `#0b1220`, zoom 1,0 como `anotamelo`, y fondo limpio.
  - Walter con la bolsa de 15 kg, Simón y los caniles llenan la mitad de arriba, sin texto del video asomando.
  - Todo queda dentro del recorte 4:5.
  - Difiere de `anotamelo` solo en `foco` 50 % y en los campos `foco_x`/`nota` (inofensivos).

## Lo marcado en r2, verificado
- El ring ahora suena antes del corte al teléfono.
- El cierre bajó a 3,0 s.
- Los seis perros se ven ~1,15 s antes de "Comentá" (45,83-46,98).
- El rótulo dice "Tu cliente ve el cupo…".
- El crédito de k-page-turn está.
- El `guion.txt` tiene el contenido al día (queda B6).
- La portada tiene zoom 1,0, con la bolsa y Simón a la vista.
