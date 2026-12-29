# vete-cuanto-pesa · revisión de guion y datos · ronda 1

Sobre `renders/vete-cuanto-pesa-final.mp4` (51,8 s, versión de 15 fps), un cuadro por segundo más detalles de P3, Q1, Q2, Q3 y Q4. **Alta 0 · media 4 · baja 8.** Ningún arreglo pide voces nuevas. La voz no se escuchó: se contrastó el "oyó:" de `medidas.tsv` con el guion.

## Media
1. **15,8-17,7 · el rótulo del dolor no dice por qué hay seis cajas abiertas.** "6 cajas abiertas, sin usar" se puede leer como mercadería mal guardada. Falta que las devolvieron porque no era la del peso, y es el momento de la plata. Propuesta: "Este mes: 6 cajas devueltas" / "No era la del peso." / "6 × $ 900 = $ 5.400" (el sobre cerrado ya se ve). En 38,2, "Cajas devueltas este mes: 6 → 0". Ajustar la descripción ("la caja vuelve abierta" sirve).
2. **0-9,9 contra 15,4 · "Nadie anotó el peso." choca con lo que se ve.** Inés tiene la planilla en la mano durante toda la pesada y la cuenta termina en "6 kg ✓". Una veterinaria piensa "pero si lo estaba anotando", y la dueña queda como descuidada. Propuesta: "El peso quedó en la planilla." Es más real, no culpa a nadie y apunta a lo que se vende: que el dato llegue al mostrador. Cambiar también "cuando nadie anota el del perro" en la descripción ("cuando el del perro queda en una planilla").
3. **47,4-48,6 · se guarda un peso clínico por lo que dijo otro cliente.** Gerardo dice "Sumale nueve." y la cuenta ya está en "127 − 89 = 38 kg ✓" mientras Walter recién baja la vista; la confirmación no se lee. En un reel sobre pesar bien, parece que Inés anota a ojo. Propuesta: en Q4f, primero Walter asiente claro (dos cabeceos, ~0,5 s) con el 47 todavía en ámbar, y recién ahí cambian el 89, el 38 y "Guardado hoy". Los ~0,4 s salen del final de Q4f.
4. **26,3-41,7 · el sistema se ve poco.** La parte 2 con cierre es el 54 %, pero sin el cierre es el 49 % y las pantallas grandes suman ~6,9 s (1,5 + 1,2 + 1,7 + 2,4). La ficha del mostrador, que es lo que se compra, dura 1,7 s con cinco datos, y desde ~36,7 le cae encima la burbuja "Seis kilos. Esta."; el WhatsApp son 18 palabras en 1,75 s antes del toque. Propuesta: Q2f a ~2,2 s; en Q3, "Hola, Walter. El último peso de Simón es de hace 14 meses." / "Pasá por la balanza." y sacar lo de la pipeta. El tiempo sale de la repetición de Q1 (23,9-26,3) o de P4.

## Baja
5. **44,7-49,2 · la última cuenta no muestra para qué sirve.** 47 kg no entra en ninguna de las tres cajas y 38 sí entra en "25 a 40 kg", pero nadie lo ve. Propuesta: en el cartel final, "Simón · 38,0 kg" / "Su caja: 25 a 40 kg ✓" en lugar de "Guardado hoy".
6. **44,7-46,0 · en Q4 no aparece el "¿Seguro?"** con 47 kg en ámbar, aunque Simón tiene un peso anterior. Queda como que el sistema no avisó. Opcional: la palabra en la tablet de Inés.
7. **1,5-2,9 · "Coco no se queda quieto." y Coco casi no se mueve.** El chip explica por qué está a upa, así que conviene que se vea. Mirarlo a 30 fps; si sigue quieto, "Coco solo no se queda." o más pataleo.
8. **36,7-37,4 · la burbuja de Bruno flota sobre la ficha, sin cola ni hablante.** Que entre con el corte a Bruno.
9. **41,7-49,2 · la caja de Gerardo queda detrás del visor y se lee "hast k"; en 46,0-47,4 la tapa la cuenta.** Subirla o girarla: es el callback de que él ya tiene la correcta.
10. **39,3 · el celular no dice que es un WhatsApp ni que salió solo.** Propuesta: chip "WhatsApp automático" arriba, en texto, sin logo ni colores de la app.
11. **`descripcion.txt`:** no cuenta que el sistema pregunta cuando el peso no cierra, que es lo más gracioso y lo más útil del video. Sumar "si el número no se parece al anterior, te pregunta". "Al dueño" → "al dueño del perro".
12. **51,8 s:** pasa los ~45 s de CLAUDE.md; los últimos entregados rondan lo mismo. No alargar.

## Para confirmar (no es un defecto del video)
- `fuentes.md` pide que el coordinador confirme que ofrecemos la caja por rango en el mostrador y el WhatsApp por peso viejo. Entra en "sistema a medida", pero no tiene fuente externa.
- "Seis kilos. Esta.": el STT oyó "está" en las cuatro tomas. La burbuja lo aclara; alguien tiene que escucharla.
- Falta el render de 30 fps.

## Verificado
- **Primer segundo:** "VETERINARIAS", el visor en 95,0 y la pregunta están en el cuadro 0.
- **Cuentas:** 95 − 80 = 15; 95 − 89 = 6; 85 − 70 = 15; 127 − 80 = 47; 127 − 89 = 38; 15 − 6 = 9; 6 × 900 = 5.400. La pila tiene seis cajas.
- **Entre pantallas:** 15 kg → "10 a 25", 6 kg → "hasta 10"; la caja que se vende es la que vuelve; "Un mes después." y "hace 1 mes" coinciden; 5,9 → 6,0 kg es creíble.
- **Tono:** la broma es la mentirita que hacemos todos, no el cuerpo. "Bajaste nueve kilos, Coco." va al perro, "Solo Coco." cuida al cliente y "Sumale nueve." es de colega a colega.
- **Salud:** sin dosis, droga, marca ni consejo; "Cargado por la Dra. Inés" deja la decisión en ella. "6 → 0" es el caso contado, no una promesa.
- **Textos:** ortografía y voseo bien, sin rayas largas, "bot" ni muletillas.
- **Descripción:** empieza con "Comentá BALANZA…", tiene la línea de videollamada y 6 hashtags.
- **Portada:** cumple el punto 7 (escena arriba, "¿Cuánto pesás?" en dos palabras, contexto en cuatro, sello del rubro, navy y verde). No quema el remate.
- **Repetición:** ningún otro `guion.txt` tiene la mentira del peso, "Es el pelo." ni "Sumale nueve.". `vete-la-pastilla` usa una balanza en el remate, con otro chiste.

## Como dueña de veterinaria
- **¿Se lo mando a otra?** Sí: "¿Y vos cuánto pesás?" lo pregunté mil veces y todos miran para arriba.
- **¿Pega el remate?** Sí, los dos: "Ochenta y nueve." con Coco mirándolo y "Sumale nueve.".
- **¿Se entiende sin sonido?** Sí la broma, por el visor, la cuenta y las burbujas. La devolución de las cajas, a medias (punto 1).
- **¿Entiendo qué compro?** Sí: el peso guardado y a la vista en el mostrador. Falta darle tiempo (punto 4).
