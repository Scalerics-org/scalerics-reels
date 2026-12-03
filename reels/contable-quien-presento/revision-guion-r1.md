# contable-quien-presento · revisión de guion y datos · ronda 1 (revisor independiente, 03-12)

Revisé: CLAUDE.md, guion.txt, plan.md, fuentes.md, descripcion.txt, portada.json (+ portada.png achicada),
NOTAS-constructor.md, partes/*.txt, partes/voces.md, los textos visibles de gen.mjs (compositions/*.html) y de
assets/tres.js (burbujas GL, rótulos ROT, planilla, tablero, panel, celular de Lucas, comprobante, post-its, estantes,
pantallita del teléfono). Audio: STT de Google sin sesgo de frases (sin speechContexts) en es-UY, es-AR, es-ES y es-US
sobre cada assets/voice/*.wav usado y sobre assets/audio/mezcla.wav; envolvente RMS de l4 y a2. Tiempos de gen.mjs /
index.html (duración total 48,27 s). No había render final para revisar; los segundos son los del timeline (T.* en gen.mjs).

**Veredicto:** sin defectos de gravedad ALTA. El chiste pega y se entiende sin sonido; el callback de la parte 2 es de
verdad (la misma llamada, mismo audio, y "¿Y quién me lo presentó?" / "Yo. Lucas." cierra el "¿Quién es yo?"). Datos del
mundo real: correctos y prudentes. Quedan 2 MEDIAS y varias BAJAS.

## Lo que está bien (verificado)
- Cuadro 0: "ESTUDIOS CONTABLES" gigante + chip "Día 19, 9:05." desde 0,00 sobre la escena ya en curso (Fernández habla desde 0,15).
- Dolor concreto con plata: el vencimiento del 18 que nadie presentó, "el recargo lo pagamos nosotros" y el chip "$ 7.300 · los paga el estudio" (número del caso, no presentado como tarifa oficial).
- Solución que se entiende: tablero con responsable con nombre (Sin responsable 3 → 0), aviso al celular del responsable 3 días antes, estado En curso → Presentado ✓ con comprobante, panel del mes, comprobante enviado al cliente. Producto = sistema a medida; nunca "bot/chatbot/agente".
- Cierre: "Comentá VENCIMIENTOS y te mando cómo funciona para tu estudio." en pantalla (s10-palabra, 44,87), en la voz (a8, 44,75) y en la línea 1 de descripcion.txt; la línea "Agendá una videollamada gratis en scalerics.com (link en el perfil)" está antes de los hashtags. 6 hashtags.
- Remate "Depende de quién lo abra." (burbuja + celda "YO" con cursor verde + "(compartida)" en el título de la planilla) y remate del remate "El otro." (inserto de la celda "EL OTRO" y la burbuja de 100 px): se entienden sin sonido. Una contadora dueña de estudio se lo manda a otra: sí, la planilla compartida con "yo" es reconocible.
- Nadie queda mal parado: los auxiliares lo creían de buena fe, Adriana se hace cargo y es amable, Fernández agradece. Voseo y plural en descripcion ("Armamos", "Lo hacemos").
- Afirmaciones reales (multa y recargos por pagar fuera de plazo en DGI y BPS; vencimientos que varían por cliente) con fuente en fuentes.md; "18" y "17" son del caso de Fernández, no reglas generales. No se nombra ningún porcentaje, tasa ni monto oficial. No se promete integración con DGI/BPS.
- Sin marcas reales, sin logos de DGI/BPS, sin rayas largas (—) en textos visibles, sin muletillas prohibidas. Ortografía de burbujas, rótulos, chips, planilla, tablero, panel, celular, comprobante y post-its: correcta (tildes en Día, Fernández, Belén, Mío, OBLIGACIÓN, ¿LISTO?, FERRETERÍA, dieciséis; "Setiembre" es la forma uruguaya).
- Audio contra guion (todas las tomas usadas): f1, a1, l1, b1, a3, f2, a4, narrador, l3, a6, f3, a7 coinciden. f4 "¿Y quién me lo presentó?": es-ES/es-US lo oyen bien (0,96); es-AR flojo ("que me lo presento", 0,73), aceptable. l4 "Yo. Lucas.": el "Yo" está y es fuerte (RMS -7 dBFS, 0,10-0,30 s del archivo, luego 0,3 s de silencio); es-ES oye "yo Lucas" (0,87): el "solo Lucas" de es-UY/AR es el silencio, no falta la palabra.

## Defectos

| # | Seg. | Grav. | Qué | Sugerencia |
|---|---|---|---|---|
| 1 | 24,28-48,27 | MEDIA | La solución (parte 2 + cierre) dura 23,99 s de 48,27 = **49,7 %**: queda apenas debajo de "la mitad del reel o más" (ANTES QUE TODO, punto 3). Además el total (48,3 s) pasa el "hasta ~45 s" con diálogos. | Recortar ~1 s de la parte 1 (P4: los post-its de reojo, o el aire de P1b/P3r) sin tocar las pausas de "Depende…" y "El otro."; o sumar a5 en Q1 (pero alarga el total). |
| 2 | 16,16-17,66 | MEDIA | El número que duele, "Multa y recargos de Fernández: / $ 7.300 / los paga el estudio" (9 palabras), está en pantalla **solo 1,5 s** y desde 16,58 compite con la burbuja de Fernández "¡Gracias, Adriana! ¿Y lo del BPS?". Es el único lugar donde aparece la plata (la voz dice "el recargo" sin cifra): sin sonido y en scroll, se puede perder. | Que quede ~2,2-2,5 s (hasta P5i 19,19 hay margen) o que la burbuja de f2 entre después de que el chip se lea. |
| 3 | ~11,10-12,35 | MEDIA-BAJA (a escuchar) | l2 "Depende de quién lo abra." (EL remate): STT sin sesgo es-UY/es-AR oye **"habrá"** como primera opción (0,85; "abra" de alternativa); es-ES (0,97) y es-US (0,94) oyen "abra". El acento puede estar cayendo en la última sílaba. La burbuja lo salva sin sonido, pero con sonido el remate tiene que sonar "ABra". | Escuchar la toma 06-b; si suena "abrá", probar otra toma o pegar solo "abra" de 06-a/d. |
| 4 | 27,87-29,6 (celular de Lucas) | BAJA | La pantalla bloqueada dice **"lunes 15 de diciembre"**: en 2026 (año de publicación) el 15/12 es martes; el almanaque de la pared (noviembre con lunes 17, martes 18) también es 2025. Internamente coherente con 2025, pero con el calendario actual el "Día 19" de diciembre del callback (Q4, 32,51) cae sábado. Una contadora lo puede notar. | Sacar el día de la semana ("15 de diciembre") o poner "martes". |
| 5 | 24,28-27,32 | BAJA | Q1 quedó sin voz (a5 no se usa, decisión por largo), pero `guion.txt` sigue teniendo "ADRIANA: Fernández: Lucas. El BPS: Belén." y los tiempos estimados viejos (~46,5 s). | Actualizar guion.txt a lo que se oye (o marcar la línea como no usada). |
| 6 | 44,75-45,6 | BAJA | a8 "Comentá vencimientos…": es-UY/AR oyen "Comenta vencimientos" (normal, el STT no marca la tilde); es-ES/US oyen "**Comentaba en cimientos**": el acento en "-tá" está, pero la "v" de VENCIMIENTOS se pega a "Comentá" (atempo 1,12). La tarjeta lo muestra desde 44,87, así que se entiende. | Opcional: un poco más de aire entre "Comentá" y "vencimientos" (bajar el atempo a ~1,06). |
| 7 | ~8,2-10,3 | BAJA | a2 "Acá dice yo. ¿Quién es yo?": es-ES/US cortan el "yo" final ("¿quién es?"); es-UY lo oye. La burbuja tiene las comillas ("“yo”"), se entiende igual. | A escuchar; nada si el "yo" final suena claro. |
| 8 | 3,0-4,9 | BAJA | a1 "¿Lo de Fernández lo presentaste vos?": las 3 variantes de STT lo puntúan como afirmación ("vos."): puede no tener entonación de pregunta. | A escuchar. |
| 9 | portada | BAJA | Sigue el punto 7 (navy, velo 11,18,32, verde, chica "Día 19, 9:05.", grande "¿Quién es yo?" en 3 palabras entre signos, personajes llenando la mitad de arriba). Detalles: el `sello` "ESTUDIOS CONTABLES" es largo frente a "mayúsculas cortas" (ESTÉTICA, PARRILLAS); el fondo sale de una cámara propia (VER=portada) y no de un cuadro del reel; Lucas queda cortado a media cara por el borde izquierdo. | Opcional: sello "CONTADORES" o "ESTUDIOS"; correr el encuadre para que Lucas no se corte. |
| 10 | — | BAJA | `fuentes.md` punto 2 (BPS): las tres fuentes son del propio BPS; falta una independiente (CLAUDE.md pide la de la organización + otra). Lo que se afirma es genérico ("¿Y lo del BPS?", sin dato), así que no cambia el guion. | Sumar una fuente independiente (prensa o estudio contable) o dejar anotado que es solo del organismo. |
| 11 | — | BAJA | La palabra VENCIMIENTOS está cerca de "Comentá VENCE" de `dist-vencido` (01-12). Son palabras distintas y miden reels distintos, pero si se cuentan comentarios por palabra, "VENCE" puede confundirse. | Solo tenerlo en cuenta al medir. |

Nota sin defecto: el rótulo dice "Multa y recargos" en general; atrasar la *presentación* (no solo el pago) tiene además la
multa por contravención, que fuentes.md menciona y deja afuera a propósito. Es correcto como está.
