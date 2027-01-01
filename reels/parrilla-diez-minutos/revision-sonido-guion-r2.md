# parrilla-diez-minutos · revisión de sonido, ritmo, guion y datos · ronda 2 (01-01)

Sobre `renders/parrilla-diez-minutos-final.mp4` (05:01, 30 fps, 1586 cuadros, 52,87 s): una hoja cada 0,5 s y tiras de 10 cuadros en P4, P5, la tablet de las 22:30, el aviso, el rótulo de Q4 y Q5. No se repasó cada corte cuadro por cuadro: eso es de arte. Sin Speech-to-Text. Los stems corresponden al audio del mp4. Nadie escuchó el audio con oído humano.

**Total: 0 ALTA · 0 MEDIA · 5 BAJA. Veredicto: se puede entregar así.** Ninguna BAJA justifica sola otro render; si arte pide uno, sumar B1.

## BAJA
| # | s | Defecto | Arreglo |
|---|---|---|---|
| B1 | 32,6-37,8 | **Walter, primero a las 22:00, se sienta 22:30.** No es un error ni se ve raro de corrido: son 50 minutos para las tres mesas de adelante y 30 para la suya, y la parte 1 ya mostró por qué tarda la mesa 4 (Pérez). Solo lo nota quien compara las dos tablets. | Solo texto: **22:00 → "22:15"** en el chip (`gen.mjs` 142, `s23-hora`: "22:15.") y en la tablet (`partes/src/03-pantallas.js` 78). Espera 15 minutos en vez de 30, y además es la misma hora en que en la parte 1 se fueron todos: "Se fueron todos." / "Están todos." queda en espejo. Actualizar `guion.txt` (45 y 49), `fuentes.md` (31 y 36), `plan.md` (59 y 70). Ninguna cuenta cambia. |
| B2 | 48,11-49,61 | "Estos son nuevos." final: el empalme quedó bien (abajo), pero la ese entre "Estos" y "son" dura ~0,20 s contra ~0,10 en la de Fabián, y toda la frase ~1,46 s contra ~1,08. Puede sonar arrastrada; en Walter, que "lo piensa", es admisible. | Nada obligatorio. Si al oírla molesta, sacar ~60 ms de la primera mitad de la ese, la más débil: en la toma, `atrim=0.305:0.592` → `0.305:0.525`, mismo cruce. |
| B3 | 36,74-37,84 | La tablet "Mesa 4 libre" tiene ~50 caracteres en 1,1 s, y el botón cambia a los 0,66. Se leen "Mesa 4 libre", "Walter · 2" y "Avisado ✓", que alcanza; "22:30 · 2 lugares" es lo que se pierde, y el chip "22:30." lo repite enseguida. | Dejarlo: el tiempo fue al aviso, que importa más, y no queda margen hasta 53 s. |
| B4 | 5,23 y 46,85 | "¿Los mismos diez?" (w4 y r22): el STT oyó "lo mismo 10" en las dos. La burbuja lo salva. | Que una persona las oiga. No regenerar por esto. |
| B5 | guion.txt, NOTAS | `guion.txt` no nombra dos textos del celular que están en el video: "Estás en la lista ✓" y "Sin bajar nada.". En las notas, la parte de arriba todavía dice "11 en la tablet" (la corrección de abajo lo anula). | Agregar los dos textos y cambiar 11 por 9. |

## Ronda 1, punto por punto
**Sonido**
- A1 aviso: **resuelto**. "Tu mesa está lista" está de 37,84 a 38,95 (1,1 s); la burbuja entra en ~39,00 y la voz en 39,04.
- M1 tics: resuelto, ninguno sobresale ya como pico. M2 empalme: resuelto (B2 es lo que queda). M3 aire del remate: resuelto, ~0,5 s entre el fin de "nuevos." y "Comentá", y la música entra con el corte. M4: resuelto, 27 caracteres en 1,2 s. M5: resuelto, el "3" queda 1,54 s. M6: resuelto, 1,7 s y entra con "¡Acá!".
- B1: igual (B4 de ahora). B2: resuelto, la burbuja completa sale en 44,30 y la voz en ~44,35. B3: sin hacer, aceptado por el tope. B4 pasos: resuelto, irregulares y con picos de ~-26 dBFS. B5: resuelto, la llamada en 11,71 y "Una muzza." en ~11,92; la plata tiene otro golpe. B6, B7, B8 y B9: resueltos.

**Guion**
- 1 rótulo de Q4, 2 Nora y hora, 3 aviso, 4 "Sabe cuántas mesas / le faltan", 5 "Faltan: 10 min" en rojo apagado, 10 portada (la tilde ya no toca la coma): resueltos.
- 6 P5: sin más tiempo, pero la burbuja entra con Leandro ya saliendo: alcanza. 7 "mesas antes que vos": queda, se entiende. 8 duración: dentro del tope de 53. 9: igual (B4). 11 orden de publicación: lo decide quien publica. 12 fuentes: correcto.

## La onda de la última "Estos son nuevos."
- **Eses de "Estos son":** fundidas, sin hueco. El nivel baja apenas 3-4 dB durante ~20 ms en la unión y vuelve a subir; antes había 40 ms mudos. La segunda ese es más fuerte y brillante que la primera, como una ese que crece.
- **Cortes:** ninguno a mitad de onda. El único tramo mudo (32 ms, dentro de "Es-tos") es la oclusión de la te, donde también calla la toma de Fabián; en la mezcla lo cubre el ambiente.
- **Arranque y cola:** desde cero y hasta cero, sin clic.

## Medido
- **Mezcla:** -14,1 LUFS · pico -3,1 dBTP · LRA 5,3 · sin clipping.
- **Voz sobre el resto:** mínimo 7,4 LU (35,5 s, la cola de "Están todos." con el corte a la tablet), mediana 22,1. Ninguno bajo 6 en ventanas pareadas; comparando máximos del tramo, ese mismo punto da 5,7, y es cola, no palabra.
- **Clics:** ninguno. Los picos breves que quedan (mordisco 16,82; toques 27,6, 27,9 y 37,4) están en ~-15 dBFS y sobre su acción.
- **Silencio digital:** solo los últimos 10 ms.
- **Pausas de los remates:** masticada ~1 s sin música, pausa de Q5 0,8 s a ~-59 dB RMS, 0,38 s antes del último "Estos son nuevos.".
- **Sincronía:** en lo mirado, las burbujas entran uno o dos cuadros antes de la voz.
- **Duración:** parte 1 22,24 · cartel 2,61 · parte 2 25,20 · **cierre 2,82** · total **52,87 s**. Parte 2 + cierre 28,0 s = 53 %. La línea final, 2,1 s.

## Textos y datos
- **Cuentas:** 2 + 2 + 5 = 9; 9 × 1.500 = 13.500; tablet "3 grupos / 9 personas" = rótulo rojo = rótulo verde.
- **Horas:** 21:10, 21:30, 21:50, 22:15, 22:25, 22:30 y 21:10, 22:00, 22:30, 22:32, 0:40: siempre hacia adelante. La pizza, diez minutos justos. La mesa 4 se libera 22:30 en las dos partes.
- **"$ 13.500 que no se fueron":** cierto a las 22:32; no dice que se sentaron ni que se cobró.
- **Ortografía, voseo y signos:** correctos. Sin rayas largas, emojis, "bot", marcas ni muletillas.
- **fuentes.md, guion y descripción** dicen lo mismo que el video, salvo B5. La descripción empieza con "Comentá ESPERA", no promete minutos y tiene la línea de la videollamada.
- **Tomas contra `medidas.tsv`:** coinciden, salvo B4, "demoro" por "demoró" y "Comenta" por "Comentá".
