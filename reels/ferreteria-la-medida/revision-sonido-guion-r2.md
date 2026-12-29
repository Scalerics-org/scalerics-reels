# ferreteria-la-medida · revisión de sonido, ritmo, guion y datos · ronda 2 (29-12)

Sobre `renders/ferreteria-la-medida-final.mp4` (30 fps, 51,9 s), los stems y `partes/rec/medidas.tsv`. Sin STT ni Chrome. Medido, no escuchado: nadie juzgó de oído la entonación.
**0 altas · 0 medias · 7 bajas**

## Bajas
1. **22,50-24,89 · el cartel va a atempo 1,29** (`procesar.sh`), por encima de ~1,12. La toma original es lenta: queda en ~4,3 sílabas por segundo, así que no va apurada; lo que puede notarse es el timbre. Conviene que alguien lo escuche. También pasa apenas "Levante la mano el que sigue." (1,14; ~5,3 síl/s), sin importancia.
2. **35,71-36,23 · el chip "Jueves, 10:00." está 0,52 s.** Es la fecha que prometió la tienda. Son dos palabras y es lo único nuevo en el cuadro: se lee, justo. Se espera: ~0,8 s, o que siga en el plano de Gustavo.
3. **15,69-18,29 · la plata (2,6 s) sigue compartiendo pantalla con "Alargar, no alargo."** (desde 16,14). Mejor que en r1: más baja, y con 0,45 s sola. El "$ 15.600 al mes" se lee; la cuenta chica de arriba, justo.
4. **34,2-34,6 · la cola de "se mueve"** es el punto más ajustado de la mezcla: 6,1 LU contra el golpe de las tablas. Cumple.
5. **42,0 · el "toc" del estante** llega a -30,9 LUFS (techo: -31). No molesta.
6. **50,33-51,93 · la línea final está 1,6 s**, con la voz diciendo otra cosa. Son 8 palabras; se alcanza a leer.
7. **6,6-6,8 · los tics de las rayitas al caer quedan debajo de "¡Susana!"** (voz a -10/-12 dBFS, tics a -45): casi no se oyen. Se ve igual.

## Correcciones de r1, una por una
**Sonido**
1. Stinger: **resuelto** (golpe en 22,00-22,20, sobre la cara de Gustavo, que mira a cámara desde ~21,85; termina antes del cartel). Es discreto: -32 dBFS contra -36 justo antes.
2. Tres estantes: **resuelto** (plano de 1,42 s, un golpe por tabla en 34,31, 34,46 y 34,61; ~1 s quietos; la sierra suena antes del corte).
3. La plata: **parcial** (baja 3).
4. Pantalla de compra: **resuelto** por el camino de sacar "Envío a casa" (sigue en 1,95 s, con toque a los 1,34 s).
5. "84 cm": **resuelto** (~0,8 s).
6. "Pago ✓ · Retira el jueves": **resuelto** (0,8 s en grande; ahora sigue a la vista, chico, en el plano de Gustavo hasta 34,29).
7. Aire después de "Alargar, no alargo.": **resuelto** (0,46 s).
8. Rayitas sin sonido: **parcial** (baja 7).
9. Pasos sin movimiento: **resuelto** (sacados).
10. Cola del narrador: no pedía cambio; ningún tramo queda por debajo de 6 LU.
11. Cinta y pop del "84": **resuelto** (-31,0).
12. Línea final: **sigue** en 1,6 s, con un texto más claro (baja 6).

**Guion**
1. Estante contra el hueco: **resuelto** (42,0-43,3: entra entre el mueble y la heladera, sin pisar ninguno).
2. Precio: **resuelto** ($ 840 = 780 + 60, en pantalla, `guion.txt` y `fuentes.md`).
3. Resultado para el dueño: **resuelto** ("82 cm / A la primera / Tablas perdidas: 0", ~1,3 s).
4. "Tienda online": **resuelto** en la línea final.
5. Chips de hora: **resuelto** (entran con Walter; la sierra va sin chip).
6. Ayuda de la tienda: **resuelto** ("¿Entre paredes? Medí dos veces y poné la menor.").
7. Rótulo sobre la tabla: **resuelto** (la mano y media tabla a la vista).
8. Remate de la cinta: **parcial** (47,81-48,93 = 1,1 s; antes 1,0). Alcanza.
9. Dedo sobre "WALTER": **resuelto**.
10. Duración: igual (51,9 s), en la línea de los últimos entregados.

## Verificado, sin defecto
- **Mezcla del mp4:** -14,0 LUFS, pico real -3,1 dBTP, factor plano 0, sin clipping, LRA 7,4. Alineado con `mezcla.wav` (0 muestras).
- **Voz contra el resto, tramos de 0,5 s:** mínimo 6,1 LU, mediana 20,1. Ninguno por debajo de 6. Las 20 líneas, entre -10,2 y -13,1 LUFS.
- **Tempos:** el resto, entre 1,0 y 1,12. Las tomas aceleradas quedan entre 3,6 y 5,8 sílabas por segundo; la más rápida del reel es "Para mí era menos." (6,0), que va a tempo 1,0. Ninguna apurada.
- **Clics y voces pisadas:** ningún clic comprobado; los saltos mayores caen en ataques de sílaba. La menor distancia entre voces es ~0,13 s ("¿Cómo andás?" / "¡Susana!"), la reacción buscada.
- **Pausas con la música cortada:** brazos en alto 7,1-7,8 (-37/-42 dB), los tres quietos 20,2-21,7 (~-40, con el reloj), antes de "¿De cuánto?" 46,2-47,05 (~-40). Respiran.
- **Burbujas:** las 19 miradas cuadro por cuadro entran con su voz (±1 cuadro) y ninguna se va antes de que termine. La tarjeta final entra con "Comentá".
- **Cuentas:** 780 × 5 × 4 = 15.600; 780 + 60 = 840. 82 × 25 igual en celular, tablet, etiqueta y rótulo; 84 solo en la parte 1.
- **Fechas:** sábado 10:00; martes 21:00 (21:04 en el celular); "Pronto: jueves, 10:00", "Retira el jueves", chip "Jueves, 10:00."; "Al otro día.".
- **Fuentes y descripción:** nada en pantalla fuera de `fuentes.md`; sin marcas ni estadísticas. La descripción empieza con "Comentá MEDIDA", explica el servicio y tiene la videollamada. Menciona el envío, que no se ve en pantalla pero está en `fuentes.md`.
- **"oyó:"** de las tomas elegidas: coincide, salvo g10 ("Noa largo"), g19 ("Comenta") y el cartel ("una tienda medida"), ya anotadas.
- **Solución más cierre:** 24,89-51,93 = 27,0 s, 52 %.

## Como dueño de ferretería
- **¿Se entiende sin sonido?** Sí: las rayitas verdes entre las manos, que se caen al saludar, cuentan el chiste solas; el resto está en las burbujas.
- **¿Se lo mando a otro?** Sí. Los tres clientes quietos después de "Levante la mano el que sigue." y "¿De cuánto?" son situaciones del mostrador, sin burla.
- **¿Entiendo qué compro?** Sí: una tienda online donde el cliente carga la medida y paga, y a mí me llega la orden de corte.

## Veredicto
Para entregar en sonido, ritmo, guion y datos. Las bajas no obligan a otro render.
