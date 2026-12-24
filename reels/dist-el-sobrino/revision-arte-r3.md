# dist-el-sobrino · revisión de arte r3 (QA final independiente sobre el render de entrega)

Fuente: `renders/dist-el-sobrino-final.mp4` (24-12 06:19, 1584 cuadros, 30 fps) y `portada.png`. Solo ffmpeg y recortes.
En `renders/qa-r3/`: `f/NNNN.jpg` (cuadro = segundo x 30), `h/` (cada 0,25 s), `c/` (cortes y cambios de texto), `z/` (recortes).

**Veredicto: se entrega. 0 ALTAS, 0 MEDIAS, 3 BAJAS (ninguna pide otro render).**

## 1. Pendientes de r2
| # | Estado | Qué se ve ahora |
|---|---|---|
| N1 cola de "Uh… Rafa." | **Resuelto** | Cola entera hacia la cabeza desde f/1240 hasta el corte, f/1275 (z/3, z/5) |
| M5 plano a dos | **Resuelto** | Codo y mano de Nico, puño de Rubén y calendario enteros en los tres tramos, también en el último cuadro (f/1055, f/1183, f/1487; z/5). Margen justo a la derecha, unos 30 px |
| N2 mechón en el gorro | **Resuelto** | Pelo por debajo del borde verde en los 4 cuadros ampliados (z/2) |
| B2 cola de "Lo dice ahí." | **Resuelto** | Apunta al borde derecho; ya no hay portalápices al lado (z/4) |
| B8 hilo vertical | **Resuelto** | No aparece en los recortes de f/0145 y f/1300 (z/5) |
| N3 bulto tras la oreja | **Resuelto** | Limpio en f/0895 y f/1183 (z/3, z/5) |
| N4 cola torcida en 1,33 | **Resuelto** | Estable de f/0036 a f/0045 (c/tx0, z/5) |
| N5 número pegado al "$" | **Resuelto** | Hay aire con dos cifras (f/0958, z/4) |
| B9 quién factura | **Sigue** | Igual que en r2; no cuenta como defecto visual |
| Sonido: stinger tras "Avanzamos." | **No confirmado** | Entre 21,2 y 21,7 el total está en unos -33 dBFS RMS. No lo medí con pasaaltos |
| Sonido: ding en 49,09 | **No confirmado** | Nivel parejo, -36 a -42 dBFS RMS, sin golpe claro. No lo escuché |
| Sonido: "Comentá" | **Falta un oído** | No se puede cerrar por medición; la tarjeta dice "Comentá" |
| "CUMPLE RAFA" desde el cuadro 0 | **Sigue** | BAJA 1 |
| Cierre de 3,2 s | **Sigue** | BAJA 2 |

## 2. Defectos abiertos
ALTA: ninguno. MEDIA: ninguno.

BAJA:
1. **0-4,4 s**: "CUMPLE RAFA" se lee en la pared y adelanta el "¡Te acordaste!".
2. **49,6-52,8 s**: cierre de 3,2 s, 0,2 sobre los 3 pedidos.
3. **31,8-32,3 s** (f/0958, z/4): sobre el rótulo "Todos adentro, a la vez" asoman tres puntitos de color, las puntas de los lápices. Casi no se ve en un celular.

## 3. Archivo
- 52,80 s · 1080x1920 · 30 fps · H.264 High yuv420p · 4,4 Mbps · AAC LC 48 kHz estéreo.
- -14,0 LUFS · pico real -2,9 dBTP · LRA 5,5.
- Sin tramos negros (≥ 0,03 s), sin mudos (≥ 0,3 s bajo -45 dB) y sin imagen congelada (≥ 0,7 s).
- Portada 1080x1920: textos enteros y sin pisarse, dentro de y 285-1635.

## 4. Qué NO miré
- Miré los cuadros cada 0,25 s, 10 seguidos en cada uno de los 21 cortes y 10 seguidos en 45 cambios de texto o de interfaz. El resto pasó solo por una comparación automática de saltos entre cuadros.
- Las hojas son reducidas; a tamaño grande vi unos 30 recortes, no todos los cuadros.
- No escuché el audio ni medí voz contra música. No abrí la escena ni leí las NOTAS del constructor.
