# Revisión r3 · sonido/ritmo y guion/datos · inmobiliaria-alquileres
Revisor independiente (no lo construí). Sobre `renders/inmobiliaria-alquileres-final.mp4` (46,70 s, 1080x1920, 30 fps, AAC 48 kHz). Sin Chrome.

## Veredicto
**Pasa en guion/datos. En sonido pasa salvo un defecto MEDIO que la r2 dio por arreglado y no lo está: los clics de una muestra al arranque de cada línea siguen ahí (17 en el stem de voz), y el de 19,21 s cae justo en la pausa del remate del remate.** Ninguna ALTA. Las dos MEDIAS de sonido r2 (hueco sin voz, cierre > 3 s) quedaron arregladas.

## Números (medidos por mí)
- Integrado **-14,0 LUFS**, true peak **-5,2 dBTP**, pico de muestra -5,6 dBFS, LRA 6,8 LU, flat factor 0: sin clipping.
- Stems vigentes: (stem-voz + stem-resto, con bus +6 y ganancia -0,3, limitador) menos `mezcla.wav` = residuo a -50,6 dB RMS (contra -17,9 de la mezcla). Las mediciones sobre stems valen para este render.
- `medir.py`: voz − resto mínimo **+15,7 LU** (ventanas pareadas de 0,5 s); criterio viejo (máximos del tramo) +8,8. Ningún tramo con voz debajo de 6 LU.
- `medir-sfx.py` (MP4 + stem de voz): máximo sin voz **-31,7 LUFS** momentáneos. Techo -31 respetado.
- STT sobre la mezcla final entera (tiempos.mjs): todas las líneas en orden; "Ni los llamé" → "ni lo llamé" (33,57-34,2); narrador del cartel acelerado → "un sistema de alquileres más tarde" completo (21,09-23,3). Agustina: el archivo `a1.wav` solo da "listo pagado"; sobre la mezcla el STT oye "listo para la" (ver B-2).
- Cierre: tarjeta "Comentá ALQUILER" desde ~43,66 (voz "ALQUILER" 43,4-44,2) hasta 46,70 = **3,04 s**. OK.
- Huecos sin voz en la solución: 31,35-33,62 (2,27 s) y 34,49-37,18 (2,69 s), con la mezcla en -33/-38 LUFS momentáneos. Antes era un solo hueco de 5,9 s. Aceptable.
- Pausas antes de remates: "Una." 0,64 s de silencio (8,17-8,82); "Entró una." 0,95 s con el ding (18,26-19,20); "Esta." 0,29 s; "Una. Con nombre y todo." 0,22 s después de "¿Dos veces?" (rápido, funciona como contestación).

## MEDIAS de r2: cómo quedaron
| r2 | Estado |
|---|---|
| Sonido M-1 · 5,9 s sin voz (31,7-37,7) | **Arreglado**: "Ni los llamé." de Diego en 33,57-34,49 parte el hueco en 2,27 + 2,69 s. Se oye clara (-12/-14 LUFS M) y la burbuja "Diego · Ni los llamé." la acompaña. |
| Sonido M-2 · cierre 3,42 s | **Arreglado**: 3,04 s, la tarjeta cae en "ALQUILER". |
| Sonido B-1 · clics de una muestra | **NO arreglado** (ver M-1 abajo). El fundido de 25 ms no tapa una muestra en cero: un fundido lineal la deja en cero y a sus vecinas al ~80 %. |
| Guion r2 | Sin MEDIAS en r2. Las BAJAS documentales siguen como estaban (ver abajo). |

## Defectos
### ALTA
Ninguno.

### MEDIA
**M-1 · clic de una muestra al principio de casi todas las voces: 1,90 · 3,16 · 4,76 · 6,99 · 8,82 · 9,65 · 11,40 · 15,84 · 19,21 · 21,12 · 25,93 · 27,87 · 29,28 · 30,87 · 33,63 · 39,19 · 43,08 s.**
En cada archivo de `assets/voice/` (todos menos los de don Alberto) hay una sola muestra caída a ~0 en el medio de la onda a los 0,020 s (a veces 0,015): p. ej. `d4.wav` 0,02 s: -4766, **-25**, -4776; en el stem de voz, 19,2115 s: -12149, **-64**, -11725. Viene de `rec()` en `partes/procesar.sh` (`silenceremove ... start_silence=0.02`), y el `afade=t=in:d=0.025` del r2 no la arregla.
El peor está en **19,21 s**, el arranque de "Entró una." después de la pausa en silencio del remate del remate: en el MP4 final, la banda > 8 kHz salta de -57/-65 dBFS (19,16-19,19) a **-13 dBFS** (19,205) y vuelve a -35. En auriculares es un tic justo en la pausa de comedia. En el resto queda más tapado por el ataque de la voz, pero son 17.
Arreglo: en `rec()`, recortar la muestra antes del fundido (`atrim=start=0.021` después del primer `silenceremove`, o `start_silence=0`), o pasar `adeclick` por cada voz. Volver a correr procesar.sh y la mezcla, y verificar que ninguna voz tenga una muestra |x| < 0,2·vecinas con las dos vecinas > 800 del mismo signo (el chequeo que usé, 10 líneas de Python).

### BAJA
- **B-1 · 33,57-34,2 "Ni los llamé" se oye "ni lo llamé"** (la s aspirada, uruguaya). La burbuja dice "los", así que se entiende. No hace falta tocarlo.
- **B-2 · 25,9-27,2 "Listo. Pagado."** El archivo solo está bien, pero sobre la mezcla el STT oye "listo para la": el "Pagado" pierde algo contra el toque/ding de Q1. Con la burbuja "Listo. Pagado." en pantalla se entiende. Si se toca: -2 dB al SFX que coincide con "Pagado" (26,2-26,9).
- **B-3 · coherencia "Ni los llamé" con la pantalla.** Encaja con la historia: es el día 9, los recordatorios salieron solos y los atrasados van pagando sin que Diego llame; el "1 para llamar → para vos, Silvana" que viene después es el único que queda para llamar, sin contradicción. Pero la voz entra (33,62) con el contador todavía en **41 de 46 · Sin pagar: 5**, y llega a 44 en 34,0 y a 45 en 34,4. `guion.txt` dice "el día 9 con el contador en 45". Se lee bien igual (la frase cae mientras van pagando). Arreglo: corregir el corchete en guion.txt ("mientras el contador sube de 41 a 45"), o entrar la voz 0,4 s más tarde.
- **B-4 · (para arte) 33,6-34,9: la burbuja "Diego · Ni los llamé." tapa el título del panel**, que queda en "Alquiler…". El título no hace falta en ese momento, pero queda cortado.
- **B-5 · (documental, sigue de r2) los dos meses son diciembre.** El extracto de la parte 1 (05/12, 06/12, 09/12) y el aviso de la parte 2 ("Tu alquiler de diciembre", "Día 1") son del mismo mes; el cartel "Un sistema de alquileres más tarde…" lo vuelve el mismo mes resuelto, así que funciona como convención del formato. No tocar.

## Guion y datos: verificado
- **Rubro en el cuadro 0**: "INMOBILIARIAS" gigante + "Día 10, 9:00." sobre la escena del dolor en curso (Silvana con la tira del extracto, altavoz "Don Alberto"). OK.
- **ALQUILER**: en la voz (43,4), en pantalla ("Comentá / ALQUILER / y te mando cómo funciona para tu inmobiliaria", 43,7-46,7) y en la primera línea de `descripcion.txt` ("Comentá ALQUILER y te mando cómo funciona para tu inmobiliaria."). La línea "Agendá una videollamada gratis en scalerics.com (link en el perfil)" va antes de los hashtags. OK.
- **Solución ≥ mitad**: parte 2 + cierre 23,31-46,70 = 23,39 s = **50,1 %** (justo; con el cartel adentro, 54,9 %).
- **Cuentas**: liquidación 30.000 − 2.400 (comisión, 8 %) − 1.800 (canilla) = **25.800** ✓. Es el mismo monto que Silvana y Diego transfieren dos veces en la parte 1 ("Alberto M. $ 25.800") y que entra "HOY · 9:21" en el extracto ✓. Chip "Día 10, 9:20." → extracto 9:21 ✓. Panel: 41 de 46 (día 4) → Sin pagar 5 (día 5) → 45 de 46 · Sin pagar 1 (día 9) → final 45 de 46 · Liquidaciones 45 · Pagos sin identificar 0 ✓ (46 − 45 = 1 "para llamar"). Rodríguez $ 22.000 del extracto = "paga M. Rodríguez → contrato de Lucía P." ✓. "18 → 0" horas: el 18 coincide con el rótulo de la parte 1 ("18 horas buscando quién pagó") y es un número del caso, no una estadística ✓.
- **Nombres**: Silvana, Diego, don Alberto (DA), Agustina 3B (ALQ-3B-12) iguales en voz, burbujas, extracto y panel ✓. Ortografía de burbujas y carteles revisada en 24 cuadros: sin errores.
- Sin marcas reales ni logos; voseo con el cliente ("Comentá", "te mando") y usted entre Silvana y el propietario, coherente con la relación; el cartel no dice "Scalerics" ✓. `fuentes.md` con autor, sitio y licencia CC0 de cada SFX/música ✓.
- **Pedido de Juan**: el dolor concreto con su plata ($ 25.800 depositados de más, 18 horas) y la solución en interfaz recreada, más de la mitad del reel ✓.
