# Revisión de sonido, ritmo, guion y datos · ronda 2 · inmobiliaria-busqueda

Revisor independiente (no construí el reel). Sobre `renders/inmobiliaria-busqueda-final.mp4` (43,97 s, 1080x1920, 30 fps, AAC 48 kHz 198 kb/s).
Trabajo en `/tmp/claude-0/-home-user-scalerics-reels/8ed9ad3f-a75e-56ef-b85e-33961c70d3de/scratchpad/qa-inmo-sg-r2/` (copia del proyecto, stems,
segmentos, STT, espectrogramas, hojas a 2 fps, cuadros cada 1 s).

## Veredicto
**Pasa sonido y guion. Ningún defecto alto ni medio.** Quedan 4 bajos (abajo). Los dos defectos altos de r1 (51,2 s; "Te anoto"
cortado) están arreglados; "¿El de Pocitos?" y "AVISAME" los analicé a fondo y, por la prosodia, un oyente uruguayo oye "Pocitos" y
"avisame" llana (detalle abajo). Además el texto de la burbuja lo dice en pantalla.

## Mediciones
| Medida | Valor | Vara |
|---|---|---|
| Sonoridad integrada | -14,0 LUFS | -14 ✓ |
| True peak | -5,8 dBTP (pico de muestra -6,9 dBFS) | ≤ -1,5 ✓ |
| Clipping | 0 (flat factor 0) | ✓ |
| LRA | 4,5 LU | - |
| Mezcla del MP4 = `assets/audio/mezcla.wav` | correlación de envolvente 0,99998, desfase 0 ms; `MEDIR=1 node gen.mjs` en mi copia da una mezcla idéntica byte a byte a la del proyecto | ✓ |
| Voz − resto (medir.py, momentánea, ventanas pareadas de 0,5 s) | mínimo +7,7 LU (criterio viejo, máximos del tramo: +6,8) | ≥ 6 ✓ |
| Voz − resto (mi medida: energía con preénfasis tipo K solo en los bloques de 100 ms con voz, por tramo de 0,5 s) | mínimo +17,4 LU (7,0 s), después +18,1 (26,0 y 17,5) | ≥ 6 ✓ |
| "Te aviso" (4,25-4,75) contra el riiip/pegado del post-it | voz − resto +33 a +42 dB cada 50 ms: nada lo tapa | ✓ |

## Lo que se oye contra guion.txt (STT v1 de Google, es-UY/es-AR/es-ES/es-US/es-MX, modelos default, latest_short, latest_long, command_and_search, con y sin pistas)
- Todas las líneas están y en orden. "Dos dormitorios en Pocitos. Que acepte perro. ¿Me avisás?", "Me avisó otra inmobiliaria", "Cuatro lo
  buscaban. Ya les llegó.", "Me avisaste vos", "Comentá AVISAME y te mando cómo funciona para tu inmobiliaria": bien.
- **"Te anoto."** (3,52): arreglado. Ahora la 1.ª alternativa en todas las configuraciones es "te anoto" (en r1 era "ya noto").
- **"Ese."** (13,89 y 36,84): "ese me avisó otra inmobiliaria" / "ese me avisaste vos" en 1.ª alternativa en casi todas; es-UY sobre el MP4
  en la parte 2 da "hice me avisaste vos" como 1.ª y "ese" como 3.ª, pero sobre la voz aislada "ese" es la 1.ª. Se entiende.
- **"Me avisaste vos."**: perfecto en todas.
- **"¿El de Pocitos?"** (34,56) · análisis a fondo:
  - El STT oye "el depósitos" en todas las configuraciones sin pistas (también "el depósito os"). Con pistas ("el de Pocitos") en es-US
    pasa a "el de pocitos" (0,77-0,85); en es-UY las pistas no lo mueven. Sin pistas, es-US latest_short sobre la voz aislada da
    "el de pocitos" (0,82) como 2.ª alternativa. Chirp (STT v2) no está habilitado para la cuenta (403).
  - Por qué el STT no prueba nada: "el de Pocitos" y "el depósitos" son los MISMOS fonemas /el.de.po.si.tos/; solo cambia el acento
    (po-CÍ-tos contra de-PÓ-si-tos), y el STT de Google decide por modelo de lenguaje, no por acento.
  - La prosodia (F0 por autocorrelación cada 10 ms y espectrograma `s6-espectro.png`): "el" 0,00-0,30; "de" 0,33-0,68 (largo, F0 plano
    176→160 Hz); **0,17 s de silencio** (0,68-0,85: la pausita de la toma 12-g); oclusión y **explosión de la P visible a 0,85**; "po"
    0,87-0,96 con F0 BAJO y plano (170→165 Hz, igual que "de"); /s/ 0,96-1,05; **"ci" 1,06-1,15 con salto de F0 a 320-365 Hz (+12
    semitonos)**; /t/ 1,16-1,23; "tos" con F0 que cae de ~400 a 165 y alargamiento final. El pico tonal está en "ci" y "po" queda bajo:
    es la curva de pregunta rioplatense con el acento en CI (po-CÍ-tos). Para "depósitos" el pico tendría que estar en "po". Además la
    pausa después de "de" separa la palabra: nadie hace una pausa adentro de "depósitos".
  - **Conclusión: un oyente uruguayo entiende "¿El de... Pocitos?"** (Pocitos ya se nombró 5 veces antes y la burbuja dice "¿El de
    Pocitos?" con "Pocitos" en verde). Suena algo estirado ("el deee... Pocitos"), como quien duda: no molesta. No hace falta regenerar.
- **"Comentá AVISAME"** (40,02): el STT escribe "Comenta avísame" en todas (normaliza al tuteo: no prueba nada). Prosodia de `s7.wav`:
  "Comentá" con el pico en "tá" (F0 364-390 Hz, el más fuerte, -10 dB): voseo ✓. "AVISAME" 0,80-1,60: "vi" corto y débil (0,08 s, -20 dB,
  F0 213), **"sa" la más larga y fuerte (0,16 s, -16 dB, F0 225 en meseta)** y caída en "me". Acento en SA: "avisame" llana (voseo), no
  "avísame". Confianza media-alta (el contraste tonal es chico; lo deciden duración e intensidad, que es lo que más pesa en español).

## Ritmo
- Duración 43,93 s (tope ~45 con diálogos) ✓. Parte 1 0-19,61 · cartel 19,61-21,86 (2,25 s) · parte 2 + cierre 21,86-43,93 = 22,07 s (50,2 %).
- Cortes (detección de escena + tiempos3d): ningún plano pasa 3 s salvo P1 (0-3,47, el gancho, con la burbuja leída: aceptable, ver #3) y el
  cierre (#2). Q2i bajó de 3,8 a 2,5 s ✓.
- Pausa de comedia de la parte 1: "¿Dónde?" termina 13,18 → señala 13,31 → push-in 13,71 → "Ese." 13,89 (0,71 s) ✓; "Ese." → "Me avisó otra
  inmobiliaria." 14,61 ✓; pausa después de "inmobiliaria." (15,81) hasta "Silvana." de Diego (16,87): 1,06 s con el tic gris (16,01) y el pop
  del rótulo de la comisión (16,09); de 16,2 a 16,6 la cama queda en -58/-70 dB (silencio de "aire muerto"): funciona como pausa del chiste.
- Parte 2: "¿El de Pocitos?" → señala (36,42) → push-in "Ese." (36,84) → "Me avisaste vos." (37,77) en el mismo lugar que el de la parte 1 ✓.
- SFX contra acciones visibles (gen.mjs + hojas a 2 fps): cubiertos post-it (riiip/pegado), montaje (tic por mes, pop por post-it), vibra y
  atender x2, la ficha, puerta + campanita (P4) y campanita (Q4, sin abrir puerta), pasos, señalar x2, push-ins, tic gris + pop del rótulo,
  papelito de Diego, ladridos (19,26 y 32,08, con el perro saltando en cuadro), stinger y pops del cartel, teclas, Guardar + ding, contador
  (5 tics 26,05-26,55), avisos en cascada, notificación del palier, toque + ding de la visita, ALQUILADO (cero + ding + pop del rótulo:
  lo que faltaba en r1 está), whoosh y pops del cierre. Nada visible sin sonido.

## Guion y datos
- Cuadro 0: "INMOBILIARIAS" gigante + chip "Octubre." + la burbuja de Agustina sobre la escena en curso (Silvana, el monitor, el cachorro) ✓.
- Números: 4 + 59 = 63 ✓; $ 38.000 ≤ "Hasta $ 40.000" ✓; Pocitos dentro de "Pocitos o Punta Carretas" ✓; "cargada hoy · 10:01" → aviso
  10:02 → "Lunes, 10:02." ✓; "Martes 18:00 con Diego" → "Jueves." ✓; "avisadas esta semana: 11" ≥ 4 ✓. Todos en fuentes.md como del caso.
- Mismo apartamento: la ficha "ALQUILA · POCITOS · 2 dorm. · acepta mascotas · $ 38.000" es la que pega Diego (9,0), la del push-in de
  "Ese." (14,0), la del chat (30,0, misma foto del living) y la de ALQUILADO (39,5) ✓. Se entiende.
- Solución: 22,07 de 43,93 s (50,2 %, con el cierre, que es Silvana con la ficha ALQUILADO atrás) ✓ (ver #4).
- "Comentá AVISAME y te mando cómo funciona para tu inmobiliaria": en pantalla (40,8-43,9), en la voz y en la 1.ª línea de descripcion.txt;
  la línea "Agendá una videollamada gratis en scalerics.com (link en el perfil)" está antes de los hashtags ✓. "AVISAME" sin tilde es correcto.
- Sin marcas, portales, apps reales ni logos; el chat es genérico (burbuja blanca, verde de marca). La otra inmobiliaria no se nombra ✓.
- Nadie mal parado: el chiste es contra el post-it; Silvana anotó "¡AVISAR!" subrayado; Agustina contenta ✓. Voseo (avisás, buscás, Comentá,
  avisaste vos) ✓. Sin rayas largas ✓.
- Ortografía y tildes (cuadros cada 1 s y recortes a resolución completa): Búsquedas, Garantía · sí, Teléfono, Martín, Méndez, cómo, Entró,
  buscás, ¡Conseguí!, ¿Dónde?, "Le avisamos apenas entre una que coincida.", "Búsqueda guardada", "Visita agendada" ✓. Una falla: #1.

## Defectos

| # | Segundo | Defecto | Gravedad |
|---|---|---|---|
| 1 | 26,05-26,25 | El contador del panel pasa por "**Coincide con 1 búsquedas**" (plural con 1) durante ~0,2 s (también "0 búsquedas" en gris 25,85-26,0, que sí es correcto). Se lee de pasada; arreglo: "1 búsqueda" en singular mientras cuenta, o arrancar el contador en 2. | BAJA |
| 2 | 40,77-43,93 | Cierre de 3,16 s (vara 2,5-3). La línea chica entra a 42,63 y queda 1,3 s. Se puede recortar la cola 0,15-0,2 s. | BAJA |
| 3 | 0,00-3,47 | P1: 3,47 s en el mismo plano (lo único que cambia es la boca y la birome). Es el gancho y la burbuja se lee entera; aceptable. | BAJA |
| 4 | 21,86-43,93 | La solución es 50,2 % contando el cierre; sin la tarjeta del cierre queda en ~43 %. Cumple la letra ("la mitad o más"), justo. No recortar más de la parte 2. | BAJA (informativa) |
| 5 | 34,56 | "¿El de Pocitos?": el STT oye "el depósitos" (mismos fonemas), pero por la prosodia y la pausa se oye "Pocitos" (ver arriba). Si alguien que lo escucha tiene dudas, la burbuja lo resuelve. | OK / sin acción |
| 6 | 4,25 | "Te aviso" sobre el MP4: el STT da "te aniso"/"plan hizo" en algunas configuraciones (la /b/ rioplatense es suave); sobre la voz aislada, "te aviso" 1.ª alternativa, y nada lo tapa en la mezcla (+33 dB). Con el "¿Me avisás?" de antes y la burbuja, se entiende. | OK / sin acción |

Notas para arte (no son de mi parte, las vi de pasada): a 19,0 Agustina queda cortada en el borde izquierdo en P6b; la línea chica del cierre
("Cada búsqueda cargada y el aviso solo cuando entra la propiedad") y "y te mando cómo funciona para tu inmobiliaria" son textos chicos.
