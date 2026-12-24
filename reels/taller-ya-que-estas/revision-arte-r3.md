# taller-ya-que-estas · QA final r3 (independiente, sobre el MP4 de entrega y portada.png)

Hojas en `renders/qa-r3/`: `t0-t2` (cada 0,25 s), `v1-v19` (cortes, burbujas y caídas, todos los cuadros), `zz`, `yy` (recortes). Cuadro = segundo x 30.

**Veredicto: se entrega. 0 ALTAS · 0 MEDIAS · 6 BAJAS.**

## 1. Pendientes de r2
| r2 | Estado | Nota |
|---|---|---|
| Arte M1 caída: brazo y triángulo de piel | Resuelto | Brazo delante del respaldo; la cabeza queda tapada del todo tras el parante, sin ojo ni piel suelta |
| Arte B1 chip sobre la burbuja | Resuelto | Título, chip y burbuja cambian en el mismo cuadro (f/39) |
| Arte B2 apoyacabezas | Resuelto | Se lee como butaca |
| Arte B3 espejo "taza" | Resuelto | Oscuro y más abajo |
| Arte B4 párpado y ceja | Resuelto | |
| Arte B5 boca de Maxi | Resuelto | Se la ve hablar en 11,5 y 37,0 |
| Arte B6 limpiaparabrisas izquierdo | Resuelto | Entero en todo el barrido mirado |
| Arte B7 mano del saludo | Resuelto | ~100 px de aire; la otra mano, tapada por la tarjeta |
| Arte B8 título muy arriba | Resuelto | Arranca a ~170 px |
| Arte B9 portada | Parcial | Tilde y Q separadas. Sigue sin signos ("Ya que estás…"): es la frase real, no una pregunta |
| Sonido N1 chasquido 12,43 | Resuelto | No aparece la muestra suelta entre 12,3 y 12,9 s |
| Sonido B1 chasquidos bajos | Sin pico visible | En los 14 puntos, los agudos quedan a pocos dB del entorno (máximo 8 dB). No lo escuché |
| Sonido B2 "Que ya que estoy." | Sin verificar | Necesita oído humano; la burbuja lo cubre |
| Sonido B3 huecos sin voz 28,9-31,7 y 32,25-34,7 | Sigue | -33 a -40 dBFS; se sigue por pantalla |
| Sonido B4 34,0 s | Sin remedir | Era 0,3 LU |
| Sonido B5 "Luz de atrás" 0,24 s | Resuelto | Entra directo en $ 8.100 |
| Sonido B6 "Ventanilla $ 11.700" 0,9 s | Sigue | f/1142-1168 |
| Sonido B7 "Confirmado 9:02" | Sigue | f/968-986, 0,63 s |
| Sonido B8 descripción | Resuelto | |
| Sonido B9 archivos sin uso | No mirado | No afecta la entrega |

## 2. QA desde cero
**ALTA:** ninguna. **MEDIA:** ninguna.

**BAJA**
1. 8,8-10,1 y 34,6-35,6 · Walter acostado no muestra la cara: se leen panza, zapatos y dedo. Se entiende por la caída previa.
2. 1,30-1,33 (f/39-40) · la cola de la burbuja cruza la cara de Walter, 2 cuadros.
3. 32,9, 34,5 y 38,1 · al saltar el total, el recuadro verde se sale de la tarjeta unos 5 cuadros. Parece rebote intencional.
4. 32,27-32,90 · "Confirmado 9:02" dura 0,63 s.
5. 38,07-38,97 · "+ Ventanilla · Total $ 11.700" dura 0,9 s; se repite enseguida en la orden.
6. 28,9-31,7 y 32,25-34,7 · dos huecos sin voz en la solución.

**Las dos caídas, cuadro por cuadro** (f/250-304 y f/1019-1068): continuas, sin piezas sueltas ni saltos; "¡CRAC!" entra en f/253 y f/1023, con la cara de susto.

**Cifras:** 7.300 + 400 = 7.700 · 8.100 · 9.700 · 11.700. "4 agregados: $ 4.400", "Total confirmado $ 11.700", "Cobrado $ 11.700", "Sin cobrar: $ 0". Todo cierra. Ortografía bien.

## 3. Técnico
H.264 yuv420p · 1080x1920 · 30 fps · 1590 cuadros · 53,0 s · AAC 48 kHz · -14,0 LUFS · pico real -2,9 dBTP · sin negros ni silencios (detección a -50 dB, 0,25 s).

## Qué NO miré
- No escuché el audio: los chasquidos son medición. No remedí voz contra música ni LUFS por tramos.
- Los cuadros intermedios de planos sostenidos, fuera de las hojas; esos se vieron cada 0,25 s.
- A tamaño ampliado, solo los 15 recortes de `zz` e `yy` y la portada.
- `NOTAS-constructor.md`, stems, código y fuentes.
