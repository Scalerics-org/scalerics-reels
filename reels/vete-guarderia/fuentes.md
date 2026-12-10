# vete-guarderia · fuentes

**Sin datos de afuera.** Comedia de situación con personajes inventados ("Veterinaria Inés", la Dra. Inés, Bruno y
Toto, los de `veterinaria-vacunas`, `vete-racion`, `vete-castracion`, `vete-historia` y `vete-turno-bano`; Walter del
elenco; el papá de Coco, nuevo). El guion no afirma estadísticas, porcentajes, precios de mercado ni nada médico o
sanitario: "Vacunas al día ✓" es un campo de la ficha del perro del caso; no se dice que una guardería esté obligada a
pedirlas ni qué vacunas.

## Lo único factual del guion
- **"Turismo" / "Semana de Turismo"**: en Uruguay la semana de Semana Santa se llama oficialmente Semana de Turismo y es
  la semana de vacaciones de otoño en que mucha gente viaja. El reel solo la nombra como fecha ("¿Me lo guardás para
  Turismo?", "Semana de Turismo" en la notificación), sin días ni datos.
  - El Observador, "Semana de Turismo ya tiene fecha en Uruguay…" (24-02-2026):
    https://www.elobservador.com.uy/semana-turismo-ya-tiene-fecha-uruguay-como-se-cobra-caso-trabajar-los-feriados-n6034565
  - Montevideo Portal, "Semana de Turismo 2025: cuándo es el próximo feriado en Uruguay":
    https://www.montevideo.com.uy/Noticias/Semana-de-Turismo-2025-cuando-es-el-proximo-feriado-en-Uruguay-uc919265
  - Ministerio de Turismo (gub.uy), nota sobre la Semana de Turismo:
    https://www.gub.uy/ministerio-turismo/comunicacion/noticias/mil-apodos-propuestas-semana-turismo-uruguay
- **Fuegos artificiales a la medianoche del 24**: es ambiente de la escena (se ven por la ventana), no una afirmación;
  no se dice nada sobre el efecto de la pirotecnia en los perros.

## Números del caso (inventados, no se presentan como datos de mercado)
- La guardería tiene **6 caniles**. El 24 de diciembre a las 20:10 hay 5 perros y el **canil 6** vacío, reservado de
  palabra para Coco ("C6 · Coco · fiestas (de palabra)" en el cuaderno).
- **24/12 → 2/1 = 9 noches** (del 24 al 31 son 8 noches, más la del 1 de enero; sale el 2).
- **Noche de guardería: $ 900** (precio de lista del caso, un solo precio en todo el reel).
  9 × $ 900 = **$ 8.100**: lo que no entró por el canil 6 vacío.
- **"Dijimos que no" a 3** (r1): Walter (20:10, se va), una llamada (21:30) y un WhatsApp de Lucía por Lupe (22:40): el
  contador va 1 → 2 → 3, uno por cada negativa que se ve. Con un solo canil libre, la plata perdida es la de ese canil
  (9 noches), no la de los 3.
- Parte 2: **seña de 3 noches = $ 2.700** (3 × $ 900). En noviembre, "24/12: quedan 2 de 6". Recordatorio el 20 de
  diciembre para un ingreso el 24 a las 18:00. Coco cancela con "No vamos", el canil 6 se le ofrece a la lista de espera
  y lo toma Walter; de los 3 a los que se les dijo que no, Walter entra y quedan **2 en "Lista de espera: 2"**. Panel: 6 de 6 todas las
  noches del 20/12 al 2/1; **"Noches vacías: 9 → 0"**.
- Horas: 18:00 (ingreso de Coco), 20:10 (llega Walter), 21:30, 22:40, 23:30, 23:58 (audio de la playa), 00:00.
- No se dice nada de la devolución de la seña cuando Coco cancela (no se muestra ni se promete).

## Lo que hace el producto (lo que vendemos, según CLAUDE.md, sin datos de afuera)
Agenda online a medida para la guardería de la veterinaria (sistema a medida + automatizaciones): link de reserva con el
cupo de cada noche, fechas de ingreso y salida, ficha del perro y seña; recordatorio automático por WhatsApp antes del
ingreso con Confirmo / No vamos; el lugar que se libera se ofrece solo a la lista de espera; check-in con la ficha en la
tablet; panel de ocupación por noche. No es un agente de IA y no se lo llama así (ni "bot").

## Sin marcas
Chat genérico (burbujas crema y navy, sin colores ni logo de ninguna app), celulares y tablet sin logo, bolsa de ración
genérica ("15 kg" y una huella), gorro de Navidad y guirnalda genéricos. "WhatsApp" aparece solo en `descripcion.txt` y
en este archivo, como canal.

## Sonido
Lo que haya en `reels/vete-turno-bano/assets/sfx` y `reels/vete-historia/assets/sfx` (acreditados en sus `fuentes.md`).
Cartel: toma reusada `reels/estetica-turnos/assets/voice/narrador.wav` ("Una agenda online más tarde.", Gemini
Rasalgethi, 2,09 s). **Faltan y hay que sumar reales CC0** (anotar acá autor, sitio y licencia): tiza en pizarrón, fuegos
artificiales lejanos, aullido de perro (si el de la carpeta no alcanza), reja de canil que se cierra.

## Sonido sumado por el constructor (reales, CC0, ninguno sintetizado)
- `assets/sfx/bsb-fuegos-lejos.wav` (los fuegos de las 00:00; 6 s desde el segundo 8): "Fireworks far Away" (#1050),
  Joseph Sardin · BigSoundBank · CC0 1.0, https://bigsoundbank.com/fireworks-far-away-s1050.html
- `assets/sfx/bsb-aullido-1.wav` y `bsb-aullido-2.wav` (el aullido a coro): "Dog singing" (#2450 y #2451), Joseph
  Sardin · BigSoundBank · CC0 1.0, https://bigsoundbank.com/dog-singing-1-s2450.html
- `assets/sfx/tiza.wav` (Bruno escribe TURISMO): "Chalk on blackboard" (#0541), Joseph Sardin · BigSoundBank · CC0 1.0,
  https://bigsoundbank.com/chalk-on-blackboard-s0541.html (copiado de reels/corralon-cuenta).
- Licencia de BigSoundBank: https://bigsoundbank.com/licenses.html

## Todos los SFX que suenan en la mezcla (r1, para no depender de la cadena de créditos)
Reales, ninguno sintetizado; créditos completos en los fuentes.md indicados.
- `puerta-abre.wav` (Walter se va; Inés se asoma en Q4): "door_open_1", Kenney, "RPG Audio", CC0 1.0 (reels/anotamelo/fuentes.md).
- `bsb-bolsa-piso.wav`: "Canvas bag on floor" (#0576), BigSoundBank, CC0 1.0, https://bigsoundbank.com/canvas-bag-on-floor-s0576.html
  (reels/vete-racion/fuentes.md). En r1 ya no suena (sonaba en Q4 sin bolsa en cuadro).
- `campanita.wav`, `bsb-ring.wav`, `notification.mp3`, `vibra.wav`, `pop.mp3`, `cero.mp3`, `click-soft.mp3`, `whoosh.mp3`,
  `whoosh-short.mp3`, `stinger.wav`, `zumbido-lazo.wav`, `k-tick-1/2/4.wav`, `k-cloth_1/2.wav`, `k-page-turn.wav`,
  `ladrido-golden_fs146343_2.wav`, `bgm/pizzicato.wav`: ver reels/vete-turno-bano/fuentes.md, reels/vete-historia/fuentes.md y
  reels/vete-castracion/fuentes.md (BigSoundBank, Kenney y Freesound, todos CC0).
- `tiza.wav`, `bsb-fuegos-lejos.wav`, `bsb-aullido-1/2.wav`: arriba.
- `k-page-turn.wav` (la hoja del cuaderno, P2): "Page turn", Kenney, vía el pack "Everyday objects" de
  https://github.com/Asion001/mangarr-sounds, CC0 1.0 (reels/anotamelo/fuentes.md). (r2)
