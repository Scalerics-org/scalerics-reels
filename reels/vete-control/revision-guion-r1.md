# vete-control · revisión de guion y datos · ronda 1

Revisor independiente. Leí: CLAUDE.md (ANTES QUE TODO, 8d), guion.txt, plan.md, fuentes.md, descripcion.txt, ganchos.md,
portada.json, NOTAS-constructor.md, partes/*.txt, partes/lineas.tsv, partes/rec/medidas.tsv, assets/tiempos3d.js, los
textos de gen.mjs, compositions/*.html y assets/tres.js. No corrí tiempos.mjs ni Chrome. Tiempos según `assets/tiempos3d.js`
(DUR 56,03 · P1 25,09 · cartel 25,09-27,29 · parte 2 27,29-56,03).

## Veredicto corto
El chiste pega y es del rubro: "Se le veía bien" es la frase que toda veterinaria escuchó, la regla de tres "No vino /
No vino / Tampoco", el "¿Y si se le ve bien, no vengo?" / "Venís." y la cruz por adelantado son de mandar a otro colega.
Lo clínico está bien respaldado (MSD x2, Banfield, AMC, VCA). Los "oyó:" de las tomas elegidas coinciden. Lo flojo: el
rubro dura menos de 1 s en pantalla, la plata del dolor aparece 1,4 s y al final, los 56 s (13 s más que el plan) y la
portada todavía sin fondo limpio.

## Defectos

### Alta
1. **Portada sin terminar** (`portada.json`): `fondo_limpio` apunta a `portada-src/fondo-limpio.png`, que no existe; `t`
   7,6 es estimado y cae en la entrada de Gerardo (P2, antes de `apoya` 7,57 / `rasca1` 7,89), no en el plano de los tres
   con Coco rascándose. Usar un cuadro limpio (LIMPIO=1) de P2d/P2e (t ≈ 10-13, Coco rascándose en la mesa, Inés y
   Gerardo llenando la mitad de arriba). Los textos están bien: grande "¿Y las gotas?" (3 palabras, entre signos), chica
   "Tres semanas después." (3), sello "VETERINARIAS", navy, velo 11,18,32, verde. No se entrega sin portada.

### Media
2. **El rubro dura 0,97 s** (`compositions/s00-rubro.html`, data-duration 0.97; se va a partir de 0,73 s). Entero y quieto
   está ~0,7 s. Es el más corto del canal (vete-guarderia 1,95, vete-historia 1,53, dist-inventario 2,41). Regla 1 de ANTES
   QUE TODO: el dueño tiene que leer "VETERINARIAS" y pensar "es mío" antes de los 2 s. Propuesta: que quede hasta ~1,6 s
   y mover el globo "No vino." (b2, 1,00 s) más abajo o achicar la caja del título para que no se pisen; o demorar b2
   0,3-0,4 s (la pausa después de "¿Coco?" también suma al chiste).
3. **La plata del dolor se ve 1,4 s y al final de la parte 1** (rotP "Controles del mes: 22 / vinieron 6 / 16 × $ 900 =
   $ 14.400", t 23,69 → 25,09, tres renglones con una cuenta). No se alcanza a leer y llega después del remate, cuando el
   ojo ya está en la cruz. Regla 2 ("el dolor concreto con su plata"). Propuesta: pasar la plata al inserto de la agenda
   P1g (5,57-6,82), debajo de "Vinieron: 0 de 6" (que hoy también dura solo 0,8 s: rot0 6,02 → 6,82), estirando P1g a
   ~2,2 s; y dejar P4e solo con el encogimiento de hombros (~0,9 s). Neto ≈ 0 s, y la plata queda en el segundo 6-8, pegada
   a la mesa vacía. Si se queda en P4e, que dure ≥ 2,5 s.
4. **Duración 56 s** (plan 43,4; ANTES QUE TODO/8d piden ~30-45 s con diálogo). Más largo = menos visionado medio, que es
   lo que decide el salto (stats). Ojo con la restricción: la solución + cierre (28,74 s) tiene que seguir ≥ 50 % (sin
   contar el cartel), así que cada segundo que se saca de la parte 2 hay que sacarlo también de la parte 1. Paquete
   concreto (≈ 52 s, parte 2 ≈ 50,1 %):
   - Q1: sacar "Aunque lo veas bien." (i11c, 27,54-28,91) y arrancar Q1 en "¿Y si se le ve bien, no vengo?" → "Ya tenés
     turno." El espejo con P4 se entiende igual (misma pregunta, otra respuesta). −1,45 s.
   - Q4e: sacar el cajón de la agenda (51,29-52,07); cortar de "Se le veía." directo al cierre. −0,8 s.
   - Q2: entrar más tarde (cajón 34,33 → vibra 34,83 tiene aire). −0,4 s.
   - P4e: solo el encogimiento (~0,9 s, −0,85 s) y la plata a P1g en un renglón ("16 controles sin hacer · $ 14.400")
     debajo de "Vinieron: 0 de 6", estirando P1g +0,1-0,3 s. Neto ≈ −0,6 s.
   - La pausa antes de "Se le veía." de 0,90 a 0,70 s (sigue ≥ 0,6, la regla sagrada del plan). −0,2 s.
   - Entrada de P2: el chip "Tres semanas después." y la campanita con 0,2 s menos antes de "Doctora,". −0,2 s.
   Lo que NO cortaría: la regla de tres, "Venís." + pausa + cruz, la llamada de Pancho (Q3) ni "¿Pancho?" / "Vino el lunes."
   en Q4 (es el pago de la llamada y el espejo del cuadro 0).

### Baja
5. **"Controles del mes" el jueves 3/12** (contador Q4c "Controles del mes: 6 → 20 de 22", t 48,3): en la parte 2 el control
   es el 3 de diciembre; 20 controles hechos "del mes" el día 3 no cierra. Cambiar a "Vinieron a control: 6 → 20 de 22" (y,
   por coherencia, rotP "Controles indicados: 22 · vinieron 6"). Es solo texto de tres.js, sin voz.
6. **"Ahora sí. Está bien."** (i20, 48,5) en el primer control a la semana de una otitis que volvió: MSD dice que la
   mayoría de los agudos tardan 2-4 semanas y que se revisa semanal o quincenal "hasta que no haya evidencia de infección".
   Que esté curado al primer control es posible pero optimista; un veterinario puede notarlo. No lo considero error (Coco
   "está bien" no dice "alta"), pero si se quiere blindar: la etiqueta del frasco/indicación ya dice "hasta el control";
   alcanza con que en el panel Q4 Coco figure "Control ✓" y no "Alta". No regenerar la voz por esto (costo de STT).
7. **guion.txt desactualizado respecto del reel**: sigue con P3 (agenda del mes, 10,4-12,2, que se sacó), los tiempos del
   plan (43,4 s), "se rasca con la pata de atrás" (ahora es la de adelante) y el rótulo "Coco: de nuevo a empezar" que no
   está. No se ve en el video, pero es la fuente para la próxima corrida y para el revisor: actualizar.
8. **Q3 vs Q4, Luna**: el panel del lunes tiene a Luna "Sin reservar" en "Para llamar", y en "Controles · hoy" del jueves
   (tablet de Bruno, Q4) a las 10:40 está Lola, no Luna; queda sin cerrar qué pasó con Luna. Es coherente (no reservó),
   pero el contador dice 20 de 22 y "Para llamar: 2" eran Pancho y Luna. Nada que cambiar si no molesta; si se quiere
   redondo, dejar Luna en la fila 10:40 con "Reservado ✓" (Inés la llamó también).
9. **Mecánica parecida a reels recientes**: el "WhatsApp con [Reservar] + panel de los que faltan" ya está en
   `estetica-te-toca` (05-12), `taller-el-lunes` (08-12) y "¿Cómo está Toto?" en `vete-castracion` (01-12). Lo distinto acá
   (el "¿Cómo sigue?" con Bien/Igual/Peor y "Para llamar" por Peor) está bien marcado; solo para tenerlo en cuenta al
   elegir el próximo tema.
10. **"Simón"** como nombre de perro en la agenda (fila 11:40): Simón era personaje humano de vete-guarderia y el plan pide
    "que nada recuerde a guarderia". Cambiar por otro nombre (Rocco, Kira).

## Lo que está bien (verificado)
- **Datos clínicos** contra fuentes.md: control de la otitis hasta que se resuelve (MSD prof. y propietarios, Banfield,
  VCA); dueños que cortan cuando "se ve mejor" y vuelve (MSD textual, Banfield, AMC); rascado y sacudir la cabeza (MSD,
  VCA). Sin drogas ni marcas; "2 veces por día" y "Control: 7 días" son la indicación del caso (dentro de "weekly to every
  other week"). Fechas: 26/11/2026 jueves, 29/11 domingo, 30/11 lunes, 3/12 jueves: correctas. Cuenta 16 × 900 = 14.400 ✓.
  Números del caso, no estadísticas.
- **ANTES QUE TODO**: rubro en el cuadro 0 (con la salvedad del punto 2); dolor concreto (mesa vacía, 0 de 6, Coco que
  vuelve) con plata (punto 3); solución 28,7 s de 56 = 51 % (55 % con el cartel) con interfaz recreada (tablet "Enviar
  indicaciones y control", WhatsApp con Reservar → "Control reservado ✓", "¿Cómo sigue Coco?" Bien/Igual/Peor, panel
  "Para llamar: 2", contador verde); cierre "Comentá CONTROL" en pantalla (s05-palabra, recuadro verde), en la voz (i22) y
  en la 1.ª línea de descripcion.txt, antes de "Agendá una videollamada gratis en scalerics.com (link en el perfil)";
  personajes 3D (Inés, Bruno, Gerardo, Coco), sin caras reales. Palabra CONTROL no usada antes en el canal. Rubro distinto
  del reel anterior (dist-inventario; ferreteria-google en curso).
- **¿Se lo manda a otro?** Sí: "Se le veía bien" / "Se le veía." y la cruz por adelantado son de veterinaria pura; el
  callback final ("Se le veía." de Gerardo, orgulloso) cierra el círculo. Nadie queda mal parado.
- **"oyó:" de las tomas elegidas** (NOTAS: i1 01-a, b2 02-a, i3 03-b, b4 04-b, i5 05-a, b6 06-b, g7 07-b, i8 08-a, g9 09-a,
  i10 10-a, i11 11-a, g12 12-b, i13 13-a, b15 15-d, g16 16-b, i17 17-a, b18 18-a, b19 19-a, i20 20-b, g21 21-a, i22 22-b):
  todas coinciden con partes/*.txt ("tráelo" de 17-a es solo la grafía del STT). Las descartadas (07-a "orillo", 08-b
  "otas", 09-b "las bici", 11-b "vea", 12-a "venga", 15-a/b sin "ya") quedaron afuera, bien.
- **Texto**: voseo en todo (Traelo, Venís, Comentá, veas, Seguí); "Automatizamos" en plural en la descripción; ni "bot" ni
  "chatbot"; sin rayas largas (—) en textos visibles ni en descripcion.txt; ortografía de globos, chips, rótulos, agenda,
  etiqueta del frasco, WhatsApp, tablets y cartel correcta ("¿Y si se le ve bien, no vengo?", "COCO · OÍDO", "Controles ·
  esta semana · 6", "Sin reservar"). El cartel dice "Una automatización más tarde…" y no "Scalerics". Línea chica final
  "El control y el seguimiento, automáticos · scalerics.com" (~1,9 s). Sin marcas reales.
