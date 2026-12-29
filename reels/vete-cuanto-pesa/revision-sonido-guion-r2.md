# vete-cuanto-pesa · revisión de sonido, ritmo, guion y datos · ronda 2 (29-12)

Sobre `renders/vete-cuanto-pesa-final.mp4` (30 fps, 52,0 s), los stems y `partes/rec/medidas.tsv`. Sin STT ni Chrome. Medido, no escuchado: nadie juzgó de oído la entonación.
**0 altas · 0 medias · 4 bajas**

## Bajas
1. **32,89-33,64 · el suspiro de Gerardo suena casi todo después del corte.** El archivo arranca muy bajo y recién llega a su nivel pleno ~0,6 s después; el corte a "Un mes después." es en 33,17. Con los ojos cerrados (32,8-33,1) casi no se oye, y lo fuerte cae en 33,2-33,5, debajo de "La pipeta de Coco.". No tapa la voz (queda ~20 dB abajo). Se espera: el tramo fuerte entre 32,9 y 33,17 (en `gen.mjs`, `desde: 0.45` y `dur` ~0,3). No exige render de imagen, solo la mezcla.
2. **48,43-49,37 · "Simón · 38,0 kg / Su caja: 25 a 40 kg ✓" está 0,94 s.** Es el dato que muestra para qué sirve corregir la cuenta. El 38 ya se vio desde 48,15; lo nuevo es la segunda línea. Justo. Se espera: ~1,3 s.
3. **38,56-40,98 · el WhatsApp sigue justo:** 14 palabras en 2,42 s antes del toque (2,98 s en total). Se llega a leer el mensaje; "WhatsApp automático" compite con él. Mejoró respecto de los 1,75 s de r1.
4. **44,9-48,1 · con 47 kg en ámbar, la tablet de Inés no muestra "¿Seguro?"**, aunque Simón tiene un peso anterior. Era opcional en r1; no confunde.

## Correcciones de r1, una por una
**Sonido**
1. Lectura del WhatsApp: **parcial** (baja 3).
2. "Solo Coco.": **resuelto** (0,43 s de voz a voz; antes 0,14).
3. "Solo, no sube." / pregunta: **resuelto** (0,30 s).
4. "Ah… Quince.": **resuelto** ("Ah…" en 13,2; "Quince." entre 13,77 y 13,80, con la voz en 13,80).
5. "Esta.": **resuelto** (burbuja en 36,83-36,87, voz en 36,88).
6. Música en la pausa de Q1: **resuelto** (cortada en 27,3; queda en -60 dBFS salvo un roce de tela).
7. Tablet con "¿Seguro?": **resuelto** (~1,2 s; 1,58 s en total, y sigue visible en la mano de Inés).
8. SFX sobre el techo: **resuelto** (máximo sin voz -31,2 LUFS).
9. Suspiro mudo: **parcial** (hay suspiro real, pero cae tarde: baja 1).

**Guion**
1. Rótulo del dolor: **resuelto** ("6 cajas devueltas este mes").
2. "Nadie anotó el peso.": **resuelto** ("El peso quedó en la planilla."; también en la descripción).
3. Walter confirma antes de guardar: **resuelto** (asiente con el 47 en ámbar, 38 en 48,15).
4. El sistema se ve poco: **resuelto** (ficha 2,2 s y sin burbuja; celular 2,98 s; pantallas grandes ~8,0 s contra 6,9).
5. "Su caja" de Simón: **resuelto**, corto (baja 2).
6. "¿Seguro?" en Q4: **sigue**, opcional (baja 4).
7. Coco quieto: **resuelto** a medias; se menea y cambia de mirada, alcanza para el chip.
8. Burbuja sobre la ficha: **resuelto**.
9. Caja de Gerardo en Q4: **resuelto** (sacada).
10. "WhatsApp automático": **resuelto**.
11. Descripción: **resuelto** (la pregunta del sistema y "al dueño del perro").
12. Duración: igual (52,0 s), dentro de lo que se viene entregando.

## Verificado, sin defecto
- **Mezcla del mp4:** -14,1 LUFS, pico real -4,3 dBTP, factor plano 0, sin clipping, LRA 6,3. Alineado con `mezcla.wav` (0 muestras).
- **Voz contra el resto, tramos de 0,5 s:** mínimo 9,9 LU en el mismo instante, 8,7 con máximos del tramo; mediana 23,3. Ninguno por debajo de 6.
- **Voces:** ninguna pisa a otra (hueco mínimo 0,16 s). **Clics:** ninguno comprobado; los picos coinciden con ataques de voz o con efectos.
- **Pausas de los remates:** 1,18 s antes de "Ochenta y nueve.", 0,46 s en la repetición, 1,14 s antes de "Sumale nueve.", las tres con la música cortada (alrededor de -60 dBFS). El stinger entra en 20,6.
- **Burbujas:** todas las entradas revisadas, a menos de 0,1 s de la voz.
- **Cuentas:** 95 − 80 = 15; 95 − 89 = 6; 85 − 70 = 15; 127 − 80 = 47; 127 − 89 = 38; 15 − 6 = 9; 6 × 900 = 5.400. La pila tiene seis cajas, todas "10 a 25 kg".
- **Rangos y fechas:** 15 → "10 a 25", 6 → "hasta 10", 38 → "25 a 40"; "Un mes después." y "hace 1 mes"; 5,9 → 6,0 kg. Todo coincide con `fuentes.md` y la descripción.
- **Parte 2 desde "Ochenta.":** se entiende. Mismo encuadre, mismo 95,0, Gerardo con la mirada hacia arriba, y la tablet repite la cuenta entera. Sacar la pregunta la hace más ágil.
- **Tiempos de lectura:** plata 1,84 s con el rótulo completo; ficha 2,2 s; "6 → 0" ~1 s; cierre 2,63 s y scalerics.com 1,6 s.
- **"oyó:"** de las tomas elegidas: coincide salvo b15 ("está"), g9 ("yo a 15") e i19 ("Comenta"), ya anotadas. Conviene que alguien las oiga.
- **Salud y promesas:** sin dosis, marca ni consejo; "Cargado por la Dra. Inés".
- **Descripción y portada:** BALANZA en la primera línea, videollamada y 6 hashtags; portada según el punto 7.

## Como dueña de veterinaria
- **¿Se entiende sin sonido?** Sí: visor, cuenta con nombres, burbujas y la mirada de Coco cuentan el chiste solos.
- **¿Se lo mando a otra?** Sí, por "Ochenta y nueve." y "Sumale nueve.".

## Veredicto
Para entregar en sonido, ritmo, guion y datos. Las bajas no obligan a otro render; si se rehace la mezcla, corregir la 1.
