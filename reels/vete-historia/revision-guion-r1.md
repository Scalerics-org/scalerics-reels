# vete-historia · revisión de guion y datos · ronda 1

Revisor independiente (no lo construyó). Miré: guion.txt, plan.md, ganchos.md, descripcion.txt, fuentes.md, portada.json,
NOTAS-constructor.md, partes/lineas.tsv, assets/tiempos3d.js, ideas.md (Hechos) y el MP4 final
(`renders/vete-historia-final.mp4`, 45,27 s): cuadros cada 0,5 s en `renders/qa-guion-r1/` (hojas `hoja01-06.png`, 16
cuadros por hoja = 8 s) y cuadros a 540 px en 12,6 / 35,6 / 38,6 / 39,6 / 43 s (`full_*.png`, `combo.png`). No escuché el
audio ni corrí STT (las notas dicen que las voces se eligieron por STT sin escucharlas: ver #6 y #7).

## Lo que está bien (no tocar)
- Cuadro 0: "VETERINARIAS" gigante + chip "Sábado, 10:15. Guardia." sobre la escena ya en curso (Toto en la mesa, Fede,
  Vero); "¿Es alérgico a algo?" a 0,45 s. El veterinario se reconoce antes de los 2 s.
- Dolor concreto y con números del caso: consulta 40 min, sala de espera 5, $ 2.800 de estudios repetidos (19,5-21 s).
- Coherencia de datos entre las dos partes: peso 18,4 (17,9 tachado en el cartón) = 18,4 kg en la ficha digital; "ver
  estudio 3/11" en el cartón = "3 nov · Estudio de sangre · Firmado: Dra. Inés · Normal" en el celular; Hoy 10:15 → receta
  10:27 → notificación 10:31 = "40 → 12 minutos" exactos; "$ 2.800" → "$ 0"; "Control: lunes · Dra. Inés". Muy bien.
- Ninguna droga ni dosis en pantalla (la receta es un ícono PDF, "Indicaciones del Dr. Fede adentro"). Nada de
  bot/chatbot, el cartel dice "Una historia clínica más tarde…" sin Scalerics, sin logos ni verde de WhatsApp (el chat es
  "Veterinaria Inés" genérico), sin rayas largas.
- Voseo correcto en todo lo visible ("Comentá", "te mando"). Burbujas sin faltas ("¡¿Qué?! ¡Hay viento!", "Eso lo sa…").
- La solución es algo que Scalerics vende (sistema a medida de historia clínica) y se entiende qué se compra: ficha con
  alergia arriba, vacunas, consultas y estudios con quién firmó, receta que sale de la ficha y le llega al dueño, aviso a
  la dueña. No promete de más.
- Callbacks reales: mismo plano y mismo audio en Q1, "Eso lo sa…" cortado, "Y alegre." resuelve el "¿alérgico o alegre?",
  el estudio del 3/11 no se repite, Inés sigue de vacaciones "De verdad.", el cierre lo dice Inés desde la playa con
  "FICHA" (la palabra de su "¡Está en la ficha!").
- Cierre: "Comentá / FICHA / y te mando cómo funciona para tu veterinaria" en pantalla (41,8 s), en la voz (i16) y primera
  línea de descripcion.txt; línea de videollamada antes de los hashtags; 6 hashtags.
- El gag "Eso lo sabe Inés." dos veces es de dueño de veterinaria (todo el que tiene un suplente lo vivió): un veterinario
  se lo manda a otro. "Hay una mancha de mate." pega. Gancho no repetido en Hechos (el más cercano es el ángulo del
  caso-ritz "lo que sabe un empleado...", explicador de otro formato).

## Defectos

1. **portada · ALTA** · No existe `portada.png` ni `portada-src/fondo-limpio.png`; `portada.json` sigue con la "nota" de
   BORRADOR y `t: 1.6`, que cae en el contraplano de Vero con la burbuja "Eso lo sabe Inés." (hoja01). Sin portada no se
   entrega. Los textos sí cumplen el punto 7 ("Sábado de guardia." / "¿Es alérgico?" / VETERINARIAS).
   → Renderizar la capa 3D limpia (`LIMPIO=1`) en P1 (~0,3-0,5 s: Fede, Toto hinchado y Vero llenando la mitad de arriba)
   o en P4f (Fede con los lentes y la ficha), generar con `herramientas/portada.mjs`, sacar la "nota" del json y mirarla.

2. **38,1-41,3 (Q5) · MEDIA (alta para 8d: es el remate de la parte 2)** · Sin sonido, "Bruno. Pollo no." no se entiende:
   la etiqueta "PREMIOS · POLLO" de la bolsita no se lee (queda de canto, se ve "…TOS", combo.png), Bruno no tiene un
   premio en la mano ni se lo acerca a Toto, y Toto no se relame ni queda ofendido de forma legible. Solo con la burbuja,
   el que mira no sabe por qué "Pollo no".
   → Girar la bolsita de frente a cámara con "PREMIOS · POLLO" grande (≥ 48 px en pantalla) o un rótulo con línea guía
   "Premios de pollo"; que Bruno saque un premio (hueso/galleta 3D) y lo acerque al hocico de Toto antes de "Bruno."; que
   congele la mano con el premio en el aire en "Pollo no.".

3. **5-17 s · la ficha de cartón · MEDIA** · El cartón dice "Obs.: come de todo," y la ficha digital dice "ALERGIA: POLLO".
   Un veterinario lo ve: o la ficha de cartón está mal (y el chiste pasa a ser otro) o es un descuido.
   → Cambiar la línea por algo neutro ("Obs.: balanceado adulto," o "Obs.: muy bueno,") manteniendo "ver estudio 3/11 →".

4. **19,5-21 s · "Estudios que ya estaban: $ 2.800 de nuevo" · MEDIA** · Plausibilidad clínica: por una picadura de abeja
   no se repite un estudio de sangre de rutina; un veterinario puede pensar "¿por qué le harían sangre por una picadura?".
   El dolor (no saber qué tiene el paciente y repetir) es bueno, pero el motivo de consulta no lo pide.
   → O bien rótulo más genérico y creíble ("Lo que ya estaba en la ficha: de nuevo · $ 2.800", sin decir "estudios"), o
   cambiar el motivo a uno donde el estudio anterior sí importa (vómitos / "se comió algo", control de un tratamiento) y
   ajustar "Picadura de abeja" en P1, en la ficha de hoy y en la receta. Lo más barato es el rótulo genérico.

5. **todo el reel · MEDIA** · Proporción de la solución: parte 2 + cierre = 23,99-45,23 = 21,2 s (47 %); solo con el
   cartel llega al 52 %. "ANTES QUE TODO" pide la mitad o más (dist-armado se midió sin cartel: 51 %). Además el reel
   (45,2 s) pasó el estimado de 44,2 por la parte 1 (21,6 s contra 19,6 planeados).
   → Sacar ~1 s de la parte 1: f3 "¿Esto dice 'alérgico' o 'alegre'?" dura 3,18 s (huecos sin recortar: regenerar o
   cortar a mano); P2 (3,05-4,0) entrada de Bruno más corta; el rótulo final 19,5-20,9 más junto. No tocar la pausa antes
   de "Hay una mancha de mate.".

6. **25,45-26,2 (v11 "Eso lo sa…") · MEDIA** · Según NOTAS, cortada a 0,70 s el STT oye "eso lo **sé**": si se oye así,
   Vero dice lo contrario ("yo lo sé") y el callback se rompe. La burbuja "Eso lo sa…" lo salva sin sonido.
   → Escucharla; si suena "sé", cortar en la "a" de "sa" con un poco más de vocal (0,74-0,76) o usar otra toma.

7. **39,06-40,5 (f15 "Bruno. Pollo no.") · MEDIA** · El STT oyó "Bruno ozono" / "Bruno pollono": la "P" y la pausa entre
   "Pollo" y "no" están flojas; con #2 es el remate entero de la parte 2.
   → Escuchar; si se pega, regenerar con más pausa ("Bruno… Pollo. No.") o insertar 0,15 s de silencio entre "pollo" y "no".

8. **4-14 s · BAJA** · El aro de mate ya se ve en todos los insertos de P2 (5-7 s) y en el plano de 14,7 s; "Hay una mancha
   de mate." llega como respuesta a Inés (funciona deadpan) pero ya no sorprende al que mira.
   → Opcional: en P2 encuadrar solo "Alergias: alégr" con el aro fuera de cuadro o tapado por el pulgar de Fede, y revelarlo
   en P4 con el push-in.

9. **35,4-35,8 · BAJA** · Notificación de Inés: "Atendido en guardi" cortado en el borde derecho de la tarjeta.
   → Achicar la fuente o partir en dos líneas ("Atendido en / guardia ✓").

10. **28,4-29,3 · BAJA** · La burbuja "Y alegre." tapa la fila "Medicación: ninguna" del inserto (el dato que muestra que no
    hay nada que cruzar con lo que se indique).
    → Correr la burbuja arriba de la ficha o sobre la foto.

11. **19,5-21 / 34,5 s · BAJA** · "Sala de espera: 5" no tiene imagen que lo respalde en el plano (la puerta entornada casi
    no se ve en la hoja) y en la parte 2 no hay contrapartida (el plan decía "sala de espera con 2"). → Que la puerta con
    la gente se vea detrás en P5, o sacar ese rótulo y dejar dos (40 min · $ 2.800).

12. **rotación · BAJA** · Es el 4.º reel de veterinaria en 17 días con el mismo elenco (vacunas 17-11, ración 24-11,
    castración 01-12, este). No rompe la regla (el anterior fue gym-prueba), pero conviene que la próxima noche no tenga
    veterinaria. Anotarlo en Hechos.

13. **descripcion.txt · BAJA** · Línea 2: "Y lo que no se lee, se repite." está bien; línea 3 dice "le llega al dueño por
    WhatsApp" y en el video el chat no dice WhatsApp: está OK (permitido en texto), solo verificar que se promete lo mismo
    que el reel. Sin cambios necesarios.

## Resumen
13 puntos: 1 ALTA (portada sin hacer), 6 MEDIAS (remate "Pollo no." ilegible sin sonido; "come de todo" contra "ALERGIA:
POLLO"; estudio de sangre por una picadura; solución 47 % sin cartel; "Eso lo sa…" puede sonar "eso lo sé"; "Pollo no"
pegado), 6 BAJAS.
