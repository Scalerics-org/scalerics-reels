# inmobiliaria-alquileres · revisión de guion y datos · ronda 2 (02-12)

Leí guion.txt, ganchos.md, plan.md, fuentes.md, descripcion.txt, portada.json, NOTAS-constructor.md ("Corrección r1"),
partes/*.txt, gen.mjs, assets/tres.js y revision-guion-r1.md, y miré "Hechos" de ideas.md. Saqué con ffmpeg 28 cuadros del
MP4 final (0 · 2,9 · 5,5 · 7,6 · 9 · 11 · 13,3 · 15 · 17 · 18,4 · 20,2 · 22,3 · 24,5 · 25,5 · 26,8 · 28 · 30 · 31,2 · 33 ·
34,8 · 36,3 · 38 · 39,8 · 41,5 · 43,4 · 44,6 · 46 · 47,3) y la portada.png. Sin Chrome y sin audio.

## Veredicto
**Pasa. Ninguna ALTA ni MEDIA nueva de guion o datos.** Los defectos de r1 quedaron arreglados o justificados. Quedan 5
BAJAS: documentación, un instante en pantalla y una decisión del coordinador sobre la duración.

## Defectos de r1: cómo quedaron
| r1 | Estado |
|---|---|
| 1 Silenciar antes de "Ya le confirmo." | **Arreglado.** `T.sil` va al final de la frase (gen.mjs 45). En 2,9 s se ve la burbuja "Ya le confirmo." junto al cartel "Silenciado": la burbuja sigue en pantalla, pero la frase ya se dijo, así que se lee bien. |
| 2 Palabras dudosas de oído | Hay tomas nuevas para 07 ("Ella paga siempre. Le deposito.") y 21/23 ("Comentá: ALQUILER.", que el STT ahora separa). "Agustina pagó" (03) y "Esta." (17) siguen sin confirmar de oído: le toca al revisor de sonido. |
| 3 Promesa de mover plata | **Arreglado.** La línea final es "Avisos, pagos identificados y / liquidaciones de alquileres" (gen.mjs 274) y la descripción dice "con el detalle de lo depositado". "Depositado hoy" en la liquidación es el comprobante de la inmobiliaria: se acepta. |
| 4 Celular con "día 10" en la parte 2 | **Arreglado.** tres.js 509 ata el día del celular al chip. |
| 5 Mecánica ya vista | Lo resuelve el coordinador con una nota en "Hechos" (ver BAJA 5). |
| 6 "Llamando…" | **Arreglado.** Ahora dice "Llamada entrante". |
| 7 "Don" con mayúscula | **Arreglado.** Ahora dice "para don Alberto". |
| 8 Q2 sin chip de día | **Arreglado.** Chip "Día 4." Las cuentas cierran: día 4 con 41 de 46, día 5 con 5 sin pagar, día 9 con 45 de 46 y 1 sin pagar. |
| 9 Extracto en papel distinto del de pantalla | **Arreglado.** Los dos dicen "DE: M. RODRÍGUEZ" y tienen renglones 10/12. |
| 10 Rótulo sin verbo | **Arreglado.** Ahora dice "El día 1 le llega solo / a cada inquilino". |
| 11 Descripción que mezclaba diálogos | **Arreglado.** "¿Y cuál es la de ella?" "Una." |
| 12 INMOBILIARIAS dura poco | Justificado: dura hasta 1,76 s y se ve entero desde el cuadro 0. |
| 13 Duración | Sigue (ver BAJA 4). |
| 14 Documentación y créditos de SFX | Los créditos están en fuentes.md y guion.txt ya dice Carla. Queda un resto (BAJA 1). |

## Lo que está bien (verificado otra vez sobre el MP4)
- **Cuadro 0:** "INMOBILIARIAS" grande en verde, el chip "Día 10, 9:00." y la burbuja "Silvana, ¿me depositaste?", sobre la escena del dolor ya en curso.
- **El dolor tiene plata y horas del caso:** "46 alquileres · del 1 al 10 / 18 horas buscando quién pagó" (7,6 s) y "Depositado dos veces · $ 25.800 de más" (13,3 s).
- **Cuentas coherentes en todos los textos:**
  - 30.000 − 2.400 − 1.800 = 25.800 en la liquidación, las dos transferencias, el rótulo y el renglón "HOY · 9:21".
  - 41 + 4 = 45 de 46. Hay 5 recordatorios y queda 1 para llamar (Lucas F.). Liquidaciones enviadas: 45. Horas: 18 → 0.
  - Las fechas del extracto (05, 06 y 09/12; 10/12 = hoy) coinciden con "diciembre" y con el chip 9:20.
- **Nombres sin choques:** Agustina 3B, Flia. Sosa 2A, Bruno M. 5C y Lucía P. 1D (paga M. Rodríguez). Deudores: Carla R. 4A, Flia. Pérez 6B, Martín D. 2C, Sra. Olga 1B, Lucas F. 7A. El recordatorio va a Carla, que figura como deudora.
- **Burbujas:** coinciden con partes/ (07 se reemplazó por la 22, 21 por la 23).
- **La solución ocupa la mitad:** parte 2 + cierre = 23,87 s de 47,57 (50,2 %). Justo, pero cumple. Se entiende qué se compra:
  - el aviso con "Pagar ahora" y la referencia ALQ-3B-12;
  - el panel con cada pago identificado;
  - los recordatorios;
  - la liquidación al propietario.
- **Cierre:** "Comentá / ALQUILER / y te mando cómo funciona para tu inmobiliaria" en pantalla (44,6-47,3 s), en la voz (partes/23) y en la línea 1 de descripcion.txt. La línea de videollamada va antes de los hashtags.
- **Callback doble:** "¿Y cuál es la de Agustina?" / "Esta." y "Silvana, me depositaste." / "¿Dos veces?" / "Una. Con nombre y todo.". Vuelven además el "18 → 0" y el rollito del extracto.
- **Dentro de lo que vende Scalerics (automatizaciones):**
  - avisos;
  - pagos identificados por referencia;
  - recordatorios;
  - liquidación.
  No se promete conexión con el banco ni nada legal.
- **Texto y forma:**
  - Sin "bot" ni "chatbot", sin rayas largas (grep da 0; los "−" son signos menos) y sin emojis.
  - Sin marcas: banco, app y chat genéricos.
  - Voseo correcto ("transferí", "Comentá"). Silvana trata de usted a don Alberto ("Devuélvame"), que es coherente.
  - Ortografía de burbujas, rótulos y paneles revisada en los cuadros: sin errores.
- **Repeticiones:** no repite remates de inmobiliaria-visitas ni de inmobiliaria-disponible. El reel anterior en "Hechos" es de estética, así que no hay rubro seguido.
- **Portada:**
  - grande "¿Me depositaste?" (2 palabras, entre signos);
  - chica "Día 10 del mes.";
  - sello "INMOBILIARIAS";
  - navy y verde, con Silvana y el extracto en la mitad de arriba.

## Preguntas de 8d
- **¿Un dueño de inmobiliaria se lo mandaría a otro?** Sí. "¿Me depositaste?" el día 10 y tres transferencias de $ 30.000 sin nombre son el dolor exacto de quien administra alquileres. "Una." es un remate seco que pega.
- **¿El remate pega?** Sí. "Devuélvame una. Con su nombre." / ding / "Entró una. Sin nombre." es circular y se entiende sin sonido. El chiste va contra la situación y nadie queda mal parado.

## Defectos

### BAJA
1. **guion.txt, línea 40:** el corchete del cierre todavía dice "Cobro y liquidación de alquileres, automáticos". En pantalla dice "Avisos, pagos identificados y liquidaciones de alquileres". Además, la cabecera conserva los tiempos estimados (44,9 s). Es solo documentación. Arreglo: actualizar el corchete.
2. **30,0 s:** la burbuja "Esta." de Diego tapa la referencia y el nombre de los renglones 2 y 3 del panel (Flia. Sosa, Bruno M.). Los tres $ 30.000 con tilde se siguen viendo y lo que importa es el renglón de Agustina, así que el impacto es chico. Arreglo opcional: correr la burbuja a la derecha del panel o achicar su cola. Que lo confirme el director de arte.
3. **2,9 s:** la burbuja "Ya le confirmo." y el cartel "Silenciado" conviven unos cuadros. El orden del audio es correcto. Si se quiere que sin sonido no quede ninguna duda, la burbuja puede salir al entrar "Silenciado".
4. **Duración 47,57 s** (tope con diálogos: ~45 s; cierre de 3,42 s contra la pauta de 2,5-3 s). No lo veo como un problema real de guion:
   - está en línea con lo ya entregado (vete-castracion 47,4 s);
   - el ritmo cambia de plano cada 1-2 s;
   - el constructor justificó que bajar de 47 s exige recortar las pausas de comedia.
   Decisión del coordinador. Si se quiere recortar, lo más barato sin tocar los remates es Q4a, la liquidación: ~1,85 s, y se puede bajar a ~1,4 s.
5. **Nota para "Hechos"** (r1 punto 5, sigue vigente): "no publicar pegado a dist-cuanto-vendimos (misma forma «¿Cuál?» / «Esta»), pilates-cuota ni dist-quien-debe (aviso el día 1 + recordatorio + panel X de N)".

### Fuera de mi área (para arte)
- **Portada:** Diego de espaldas, a la izquierda, se lee como un bloque oscuro casi negro, sin forma (tapa la planilla). No es grave porque Silvana y el extracto mandan, pero que lo mire el director de arte.
