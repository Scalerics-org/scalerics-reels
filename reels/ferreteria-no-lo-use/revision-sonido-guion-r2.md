# ferreteria-no-lo-use · revisión de sonido y guion · ronda 2
Sobre `renders/ferreteria-no-lo-use-final.mp4` (15 fps, 792 cuadros, 52,8 s) y los stems. Sin STT (leído `medidas.tsv`) y sin oído: onda, espectro, f0, loudness y cuadros.

**ALTA 0 · MEDIA 1 · BAJA 5. Veredicto: pasa en sonido y guion; la MEDIA es de un solo número en `gen.mjs` y no pide voz nueva.**

## Defectos de r1
| r1 | estado |
|---|---|
| Sonido M1 · "¿Quién" apretado | **Resuelto.** Toma e: "Quién" ~0,27 s (antes 0,16), el STT oyó "quién lo hizo" entero |
| Sonido M2 · "¿Y el agujero?" aguda | **Resuelto.** Toma b: arranca en 148-163 Hz, sube a ~315 al final, sin hueco |
| Sonido M3 · caída de audio en el cartel | **Resuelto.** Ningún tramo de 20 ms bajo -52 dB, salvo el primero y el último del archivo |
| Sonido M4 · pared congelada | **Resuelto.** Push-in hasta el corte y dos granitos (12,36 y 12,60) |
| Sonido M5 · polvo inaudible | **Resuelto.** Siete golpecitos entre 3,48 y 4,20, a -29/-33 dB (antes -42/-45) |
| Sonido M6 · mota y corte | **Resuelto.** Suena en 49,54, al tocar el mostrador, y quedan ~0,3 s de reposo |
| Sonido BAJAS 1-6 | Resueltas. Los huecos musicales quedaron en -31/-34: es el techo |
| Guion A1 · el agujero desaparecía | **Resuelto.** Jueves: agujero con sus granitos y cruz aparte. Final: velero donde estaba la cruz, agujero libre abajo, 1,0 s. La posición relativa coincide entre los dos planos |
| Guion M1 · "Alquiladas" no bajaba | **Resuelto en la cuenta (4 → 3 → 2)**, pero va demasiado rápido: ver MEDIA 1 |
| Guion M2 · 14 alquileres sin plazo | **Resuelto:** "El mismo taladro, en 3 meses" |
| Guion M3 · "SIN USAR" | **Resuelto:** comillas grandes |
| Guion M4 · rodillo y "Nuevo" | **Resuelto:** PISTOLA y "Taladro nuevo: $ 4.290" |
| Guion B1-B5 | Resueltas |
| Guion B6 ($ 490) y B7 (calendario) | Abiertas a propósito: son de Juan / del orden de publicación |

## MEDIA
1. **32,83-35,03 · la lista de la tablet pasa demasiado rápido.** Son 2,2 s para título, cuatro herramientas, cuatro nombres, dos "volvió", dos vencimientos y el aviso (~20 palabras). El "4" se ve 0,33 s y el "3" solo 0,2 s: la cuenta regresiva no se llega a percibir y parece que siempre dijo 2. Es la pantalla que muestra lo que compra el ferretero. **Arreglo:** primer "volvió" a +0,55, segundo a +1,0, aviso a +1,5 y la pantalla hasta +2,7 (+0,5 s). Se compensan 0,3 s en la tablet B (el total ya está quieto desde 35,58 hasta 37,19). Mover los dos `ding` junto con las tildes.

## BAJA
1. **19,67-20,57 · la pared del jueves dura 0,9 s** y hay que leer el chip (cinco palabras) y ver el cuadro, la cruz y el agujero. El remate no depende solo de esto (el agujero se vio en 11,5 y vuelve en 43,9). Con 0,3 s más queda plantado.
2. **22,35-23,59 · retiro y devolución, 1,24 s antes del toque en "Pagar".** Justo para dos días con hora. Sumar 0,2-0,3 s si se toca el tramo.
3. **12,86-16,96 · "PISTOLA" sola en la caja** y con un dibujo parecido al taladro: se puede leer como otra cosa. Los chorretes ayudan. Mejor "P. DE PINTAR" o "PISTOLA / DE PINTAR" en dos renglones, como la hidrolavadora.
4. **45,8-46,1 · el "-zo" de "¿Quién lo hizo?" cae** 7-15 dB bajo la vocal fuerte, con voz rasposa. Se completa y la burbuja lo cubre; no regenerar.
5. **guion.txt · el cuerpo quedó con textos y tiempos viejos** ("Nuevo: $ 4.290", tablet sin plazo, pared sin el agujero). La primera línea aclara que manda ella. No afecta al video.

## Medido y bien
- **Mezcla:** -14,1 LUFS, pico real -3,1 dBTP, sin clipping. Voz sobre el resto por tramos de 0,5 s: mínimo 12 LU, casi siempre 20-30. Sin voz, máximo -30/-31.
- **Clics:** los transitorios que saltan son todos granitos o gotas puestos a propósito (3,85-4,21 · 12,36 · 12,60 · 28,7-29,3 · 49,54 · 49,63). Ninguno en un corte de voz.
- **Sincronía:** las 19 entradas de voz suenan a 0,03 s o menos de su marca. Burbujas a ±1 cuadro. Toc, toc en 41,41 y 41,65 con los nudillos en la tapa; toques del celular y total de la tablet, también.
- **La voz de Gustavo en las dos tomas nuevas:** compatible con las otras. "¿Quién" está en 280-350 Hz, el mismo pico que "¿Lo usaste?" (hasta 350) y "¿Y qué tal anda?" (hasta 342), y baja a 91-111 Hz como ellas (77-105). El perfil espectral no distingue bien entre personajes: esto no reemplaza oírlo.
- **Números:** 4.290 − 2.890 = 1.400; × 6 = 8.400; 14 × 490 = 6.860; 3 × 490 = 1.470. Pantalla y `fuentes.md` coinciden; la descripción no lleva cifras.
- **Días:** jueves 21:00 reserva (21:04-21:05 en el celular), viernes 16:00 retira, sábado 12:00 vence, 11:50 devuelve. Cierra.
- **Remate:** se entiende: el agujero del lunes lo hizo el taladro que "no usó".
- **Cierre (2,94 s):** dice qué se compra, "Alquiler de herramientas online, por día", 1,9 s en pantalla. TALADRO en pantalla, voz y primera línea de la descripción.
- **Ortografía y voseo:** sin errores en pantalla, portada y descripción.

Límite: nadie escuchó las voces. Oír 42,0-49,0 antes de publicar.
