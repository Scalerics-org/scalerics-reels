# dist-pediste · revisión de GUION Y DATOS · ronda 1

Revisor independiente (no construí el reel). Leí CLAUDE.md, ganchos.md, plan.md, guion.txt, partes/lineas.tsv,
descripcion.txt, fuentes.md, portada.json, NOTAS-constructor.md, assets/tiempos3d.js y "Hechos" de ideas.md (dist-*,
dice-cuarenta, dist-sidra, taller-filtro). Miré el MP4 `renders/r1/dist-pediste-final.mp4` (48,2 s) con cuadros de
ffmpeg cada 0,5 s y cuadros sueltos a 0,0 / 4,6 / 9,7 / 10,1 / 10,6 / 16,9 / 22,3 / 22,7 / 31,6 / 40,6 s. No edité nada
del reel.

**Veredicto: NO se entrega así.** El tema es bueno y nuevo: "¿No pediste?" / "Pensé que pedías vos." / "Pensé que pedía
Darío." es lo que pasa en toda empresa sin un responsable de compras, y no repite nada de "Hechos" (ni "Quince
empleados", ni "Es un equipo", ni "Nadie se tiene que acordar" aparecen en otro reel). "No. Es un equipo." pega, y el
cuadro de los 600 fardos con Rubén chiquito abajo es muy bueno. Las cuentas cierran (abajo). La solución se entiende y
no promete de más. Pero hay **2 defectos ALTA**: el primer remate no cierra de lógica y falta la portada.
Un dueño de distribuidora se lo manda a otro **si** se arregla el remate de Héctor; hoy el que lo mira con atención
piensa "pero si ya sabían a las 8".

## Cuentas (todas cierran)
- 240 fardos × $ 1.300 = $ 312.000 ✓ (14 pedidos, unos 17 fardos cada uno: creíble; Héctor pedía 20).
- 600 × $ 1.050 = $ 630.000 ✓ · 200 × $ 1.050 = $ 210.000 ✓ · margen $ 250 por fardo (19 %): creíble para un mayorista.
- Fardo de 48 rollos a $ 1.300 = unos $ 27 por rollo al comercio: verosímil para papel económico en Uruguay.
- Miércoles 9:00 + 5 días = lunes ✓; 160 − lo vendido en 5 días (~143) + 200 ≈ 215 el lunes ✓.
- Detalle: en la parte 1 se pierden 240 fardos en 5 días con una venta de 200 por semana. Se sostiene porque está
  dicho "Primera semana del mes" (la fuerte), pero entonces "600 = tres semanas de papel" (fuentes.md) es generoso. No
  se dice en pantalla: no hace falta cambiar nada.

## ALTA

1. **11,41-16,5 s · P4: el remate "Quince empleados. Y el stock lo lleva Héctor." no cierra de lógica.** El chiste
   dice que el único que se dio cuenta de la falta fue el cliente. Pero en el reel el equipo se enteró **primero**: a
   las 4,8 s Darío dice "No hay." y hay una ronda de culpas entera. Después (11,4 s) Héctor llama: "Rubén, ¿sabías que
   no tenés papel?" y Rubén ya lo sabía hace días. El remate más fuerte de la parte 1 queda sin sostén, y es lo primero
   que diría un dueño que se lo reenvía a otro ("¿y qué tiene, si ya sabían?").
   **Arreglo (regenerar solo la toma 07-hector, Sadaltager, y su burbuja):** que Héctor sepa algo que el equipo no
   sabe: el patrón. Por ejemplo: **"Rubén, el papel se te acaba todos los primeros lunes."** (o "Rubén, ¿otra vez sin
   papel? Como el mes pasado.") → pausa → "Quince empleados. Y el stock lo lleva Héctor." Así el cliente lleva la cuenta
   que nadie de la empresa lleva, y el remate pega de verdad. Mantiene a Héctor de buena onda.

2. **Portada: no existe.** No hay `portada.png` ni `portada-src/fondo-limpio.png` (el `fondo_limpio` de portada.json
   apunta a un archivo que no está). Sin portada no se entrega. Además, el cuadro elegido (t 0,6) no muestra el dolor:
   ver M5.

## MEDIA

3. **0,0-4,7 s · cuadro 0: está el rubro, pero no el dolor.** "DISTRIBUIDORAS" grande ✓ y chip "Lunes 1, 8:00 ·
   Primera semana del mes" ✓, pero la imagen es tres personas paradas en un pasillo con "Jefe, Héctor quiere veinte
   fardos de papel." El hueco del rack está cortado contra el borde izquierdo (el cartel "PAPEL HIGIÉNICO" se ve de
   canto) y el rollo que rueda es un punto blanco en el piso. Hasta "No hay." (4,77 s) no hay problema en pantalla, y
   CLAUDE.md pide "una escena del dolor ya en curso" antes de los 2 s. Sin sonido, los primeros 4,7 s son una charla de
   trabajo cualquiera.
   **Arreglo:** que el cuadro 0 tenga en primer término el hueco del rack vacío con su cartel legible (de frente, a la
   izquierda, ocupando ~1/3) y el rollo grande rodando hacia cámara, como pedía el plan. Si no se puede mover la
   cámara: un rótulo chico rojo apagado "PAPEL HIGIÉNICO · 0" sobre el hueco desde el cuadro 0.

4. **17,19-20,0 s · P5: la papelera pregunta "¿Es un error?" con los 600 fardos ya entregados.** El orden en pantalla
   es "Cinco días después. El muelle" + la montaña ya descargada (16,8 s), y recién ahí la papelera pregunta si los tres
   pedidos son un error. Un proveedor pregunta antes de mandar, no después. Además las tres burbujas "200 fardos de papel
   · Enviado" aparecen encima de la montaña con el chip "Cinco días después", así que el que mira no sabe si los pedidos
   son del lunes o de ahora.
   **Arreglo:** invertir: primero las tres órdenes "Enviado" (lunes) + la llamada "Rubén, tres pedidos iguales. ¿Es un
   error?" / "No. Es un equipo."; corte a "Cinco días después." y la grúa por la montaña de 600 con el rótulo. Así
   Rubén confirma los tres pedidos (más gracioso: él mismo los acepta) y el rótulo de la plata gana tiempo (punto 6).
   Si no se puede reordenar, al menos sacar el chip "Cinco días después." de encima de las tres burbujas.

5. **Portada (cuando se haga): el cuadro t 0,6 no cumple el punto 7.** En 0,6 s los tres personajes están en el medio,
   no llenan la mitad de arriba y no se ve el dolor (no hay rack vacío legible ni rollo). Para "¿Pediste?" sirve mucho
   más **el picado del triángulo (~9,7 s, los tres señalándose)** o **Rubén frente a la montaña de 600 fardos
   (~17,5 s)**, renderizados limpios (sin burbujas ni rótulos). `chica` "Lunes, 8 de la mañana." vs. el chip del reel
   "Lunes 1, 8:00": da igual, pero si se usa la montaña, `chica` "Cinco días después." Textos, colores, velo y sello
   están bien (copian anotamelo).

6. **22,26-22,83 s · el rótulo "600 fardos · $ 630.000 parados" dura 0,57 s** y entra el cartel. Es la plata del
   remate del remate y no se llega a leer. Lo mismo, en menor grado, el picado del triángulo: 9,51-10,26 s (0,75 s) y
   "¿Quién pide?" 9,81-10,26 (0,45 s); el plan pedía ≥ 0,8 s de pausa y es "la imagen que se comparte".
   **Arreglo:** rótulo de los 600 desde "equipo." (≈ 21,5 s) y ≥ 1,3 s antes del cartel; picado ≥ 1,1 s con "¿Quién
   pide?" ≥ 0,8 s. El tiempo sale del punto 7.

7. **Duración 48,2 s:** pasa el tope duro del plan (48 s) y el "hasta ~45 s" de CLAUDE.md para diálogos. Lo que más
   sobra: **Q4, 35,73-41,59 s (5,9 s)** repite entero el audio "Jefe, Héctor quiere veinte fardos de papel." (2,6 s). El
   callback se entiende igual arrancando en "Darío, cargale veinte." con el mismo encuadre y el chip "Lunes 1, 8:00".
   Ahorra ~2,6 s, que pagan los puntos 6 y dejan el reel en ~46 s. La parte 2 + cierre queda igual o mayor que la mitad
   (hoy 49 %, 53 % con el cartel).

8. **31,28-33,2 s · Q2 "Pidió este. Yo dije que sí.":** el celular que levanta Rubén es chico y su pantalla no se lee;
   y en el plano solo se ve el brazo de Nico, no "los tres índices al celular". El chiste funciona igual por el Q1, pero
   el callback visual del triángulo se pierde. Si es fácil: plano más cerrado al celular (con "En camino · lunes 7:00"
   legible) con los dedos de Nico y Darío entrando.

## BAJA

9. **24,5 s y 33,3 s · calendario "NOVIEMBRE 26" + "Miércoles, 9:00" y "Lunes 1".** En 2026 el 26 de noviembre es
   jueves y el 1 de diciembre es martes (cuadra con 2025). Casi nadie lo nota; si se quiere blindar, sacar el número del
   calendario o dejar solo "NOVIEMBRE".

10. **47,0-48,2 s · línea chica "Un sistema que pide antes de que se acabe".** El sistema no pide solo: arma la orden y
    el dueño aprueba (plan y fuentes lo dicen). Más exacto y igual de corto: **"Un sistema que avisa antes de que se
    acabe · scalerics.com"**. "Pidió este." de Rubén puede quedar: es chiste y el "Yo dije que sí" lo aclara.

11. **4,5 s · las burbujas "Darío, cargale veinte." y "No hay." se pisan un instante** ("Dar No hay. nte."). Es del
    revisor de arte, lo dejo anotado.

## Lo que está bien (no tocar)
- Rubro "DISTRIBUIDORAS" en el cuadro 0 ✓. Palabra **REPONER** en pantalla (45,1 s, recuadro verde), en la voz y en la
  primera línea de `descripcion.txt` ✓. No hay "agente", "bot" ni "chatbot" en ningún lado ✓. Cartel "Un sistema más
  tarde…" sin "Scalerics" ✓. Sin marcas reales (papelera sin nombre, fardo "PAPEL HIG. · 48") ✓.
- El equipo no queda ridiculizado: Darío y Nico de verdad creían que pedía el otro, Rubén está en la ronda y "Es un
  equipo" lo incluye. El picante es contra la situación, no contra el que mira ✓.
- La solución se entiende sin sonido y sin prometer de más: "Quedan 160 · Venta semanal 200 · Demora 5 días · Orden
  sugerida 200 fardos · $ 210.000 · Llega lunes 7:00 · Aprobar → Enviada a la papelera ✓", el panel "A reponer" y
  "14 de 14 · Sin stock 0 · Pedidos dobles 0 · $ 312.000 que se quedaron en casa". Cada número de la parte 2 contesta
  uno de la parte 1: el cierre se conecta con la historia ✓.
- Ortografía y tildes en burbujas, rótulos e interfaz: sin errores vistos (Pidió, Héctor, Comentá, Miércoles, Rotisería
  Graciela, Cafetería Marta, "Avisa antes de que se acabe. La orden sale armada."). Voseo y plural en `descripcion.txt` ✓
  ("Hacemos", "La aprobás", 6 hashtags, línea de videollamada).
- `fuentes.md`: sin datos de afuera; números del caso y SFX acreditados (BigSoundBank CC0 con número y link) ✓.
