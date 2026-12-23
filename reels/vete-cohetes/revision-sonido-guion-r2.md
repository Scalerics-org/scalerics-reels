# vete-cohetes · revisión independiente de sonido, ritmo, guion y datos · r2 (23-12)

Sobre `renders/vete-cohetes-final.mp4` (30 fps, 52,67 s), los stems puestos a nivel final (+4,4 dB, ajustados contra la mezcla) y cuadros
en `renders/qa-r2/`. Es revisión por medición: no hay escucha humana. Sin Speech-to-Text ni Chrome. Las fuentes no se volvieron a abrir
(r1 abrió los 6 links y el guion no sumó afirmaciones).

**ALTAS: 0 · MEDIAS: 1 (no frena la entrega) · BAJAS: 9 · Se puede entregar.**

## "Te abro ficha." (46,88 s): el "Te" está, no está cortado
- Toma a: silencio a -57 dBFS hasta ~0,09 s de la ventana medida; ahí, explosión de banda ancha de ~20 ms (-26 a -17 dBFS), que es la T.
- Sigue una vocal con F1 ~450-500 y F2 ~2.400-2.500 Hz durante unos 50 ms: es una "e". Después pasa a F1 ~1.000 / F2 ~1.320, la "a" de "abro".
- `i15.wav` y la mezcla conservan lo mismo: T a los 46,89 s (-16 dBFS), "e" hasta ~46,95 y después la "a". El recorte no se comió nada y el resto está 40 LU abajo.
- Conclusión: es sinalefa normal ("Teabro") y el STT se saltea el "Te". Son ~80 ms, corto pero presente, y la burbuja lo escribe. Dejarla.

## Lo de r1, verificado
| r1 | Estado | Medición en r2 |
|---|---|---|
| A1 cohete en el celular | corregida | teléfono (pasaaltos 400) -31,5 y -31,6 LUFS (era -36,9); 6,0 LU sobre la música de P3 (-37,5); completo -31,2. "¡PUM!" en pantalla en el mismo cuadro |
| M1 bostezo | corregida | -34,6 LUFS, pico ~16,8 s, boca abierta |
| M2 stinger | corregida | -33,6 LUFS, entra en el golpe |
| M3 nivel entre voces | corregida | "Simón." -13,1 / -13,4 (era -9,5); "¡Vine antes!" -11,6 / -11,8 (era -13,6); todas entre -10,2 y -13,4 |
| M4 WhatsApp | corregida | 11 palabras, 2,2 s hasta el toque, 3,0 s en total |
| M5 plata y contador | corregida | tres renglones en 1,8 s; el 9 dura 0,78 s |
| M6 "Próximo aviso" | corregida | 0,95 s (era 0,65) |
| M7 "Te abro ficha." | cerrada | ver arriba |
| M8 panel | corregida | los $ 31.500, 1,45 s (era 0,95) |
| M9 puerta | corregida | suena con la puerta de Q5; en Q3 ya no |
| Guion 1 | corregida | "sin agendar" |
| Guion 2 | corregida | "WhatsApp automático" en Q2 y "Avisos por WhatsApp" en el cierre |
| Guion 3 | corregida | "Semana del" y chip "Noviembre y diciembre." |
| Guion 4 | corregida | la descripción pide anotar ahora a los que consultan; sirve antes y después del 31 |

## Mezcla
- -14,1 LUFS, pico real -3,4 dBFS, 0 muestras recortadas, LRA 7,8. Audio y video duran lo mismo. Sin huecos mudos.
- Voz contra resto cada 0,5 s, ventanas pareadas: mínimo 15,3 LU (21,0 s); hablando, casi siempre 21 a 44. Pide 6.
- SFX y música: ninguno pasa -31 LUFS (los más fuertes, los cohetes y la puerta con campanita, -31,2 a -31,5).

## MEDIA
**M1 · 24,14-25,64 s · el panel de avisos pasa rápido.** Es la pantalla que muestra qué se compra y ninguna voz la dice: título, "23 pacientes",
cuatro filas que cambian a "aviso enviado", "Sale solo, todos los años" y el rótulo "La ficha avisa sola, semanas antes" (1,4 s), unas 15 palabras
útiles en 1,5 s. Lo salva que "¿Ahora? Estamos en noviembre." y el WhatsApp que sigue explican lo mismo. Arreglo, si se vuelve a renderizar: `T.q1c` a
q1i + 2,0 y recuperar el tiempo en Q5 (0,56 s de pausa antes de 41,26). Solo por esto no hace falta otro render.

## BAJAS
- **B1 · 23,64-24,14 s:** el chip "16 de noviembre." dura 0,5 s, parte bajo el iris. La fecha se repite en el panel, en la voz y en el celular.
- **B2 · 41,7 s:** "Gracias." es la voz más fuerte (-10,2 LUFS). `w14` de +2 a +0,5 dB.
- **B3 · 38,3-38,45 s:** la puerta ya se mueve a los 38,3 y su sonido pega a los 38,43-38,45. Adelantarlo 0,1 s.
- **B4 · 34,48-35,23 s:** "Consulta hecha ✓" dura 0,75 s. Alcanza justo.
- **B5 · 49,1-52,67 s:** cierre de 3,57 s (tope 3), ocupado por la voz. Aceptable.
- **B6 · total 52,7 s:** sobre los ~45 s de CLAUDE.md. Hay cambio en pantalla todo el tiempo.
- **B7 · guion.txt, acotaciones viejas:** los tiempos son los estimados (50,8 s; el real es 52,67), falta "¡PUM!", CERRADO figura en el inserto y ocurre en
  el cierre, y la "tablet con el panel verde" del cierre no se ve. Los diálogos y textos de pantalla sí coinciden. Se arregla sin render.
- **B8 · ideas.md, línea 343:** dice "el 31 a las 18:00 llaman todos juntos"; en el reel son las 17:50 y entran al local. Corregir al pasarlo a "Hechos".
- **B9 · portada:** "¡Vine antes!" va con Walter escondido, que es otro momento del reel. Funciona como intriga; no tocar.

## Textos y datos, sin defectos
- **Ortografía y voseo:** bien en burbujas, chips, rótulos, ficha, paneles, celular, cierre, portada y descripción. Sin "bot" ni marcas en contra.
- **Cuentas:** 23 × 1.500 = 34.500 · 6 + 6 + 5 + 4 = 21 · 21 + 2 = 23 · 21 × 1.500 = 31.500 · 1 → 4 → 9 y 9 → 0.
- **Fechas:** 16/11 en chip, panel y celular; 24/11 10:00 en botón, reserva, chip y tablet, dentro de la semana del 23/11; 17:50 en chip, reloj y ficha;
  18:00 en la ficha con "vino a las seis".
- **Descripción:** COHETES en la primera línea, igual que en voz y pantalla; explica lo que se ve (aviso, reserva con un toque, panel, a quién llamar); link y hashtags bien.
- **Guion:** rubro y escena en el cuadro 0; solución y cierre 29,0 s de 52,7 (55 %); el cierre sale del chiste (la ficha de Walter). El remate pega, y sin
  sonido se sigue por las burbujas y "¡PUM!".
