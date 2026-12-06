# tienda-carrito · voces (Gemini TTS, tomas en partes/tomas/, tonos en partes/lineas.tsv)

Sin Orus. Las mismas de `tienda-paysandu` y `tienda-tenes-stock` (que la gente las reconozca): Paola = **Aoede** · Mica =
**Zephyr** · Graciela = **Gacrux** · narrador del cartel = **Rasalgethi**: se reusa
`reels/contable-papeles/assets/voice/narrador.wav` ("Una automatización más tarde.", Rasalgethi, 2,12 s). No se genera.

Generar con `TOMAS="a b c" bash partes/reintentar.sh`, medir con `bash partes/medir-tomas.sh` y armar `assets/voice/` con
`bash partes/procesar.sh` (los dos scripts vienen de tienda-paysandu: reescribirlos para estas líneas).

**Callbacks con el MISMO audio** (la frase idéntica, otra respuesta):
- Q1 · Graciela "¿y el envío cuánto sale?" + "¡Hola, mi amor!" = las tomas finales de `03-graciela` (solo la cola,
  desde "¿y el envío…"; si el corte no queda limpio, la frase entera y Q1 se estira 1 s) y `04-graciela`.
- Q3 · Mica "Pao, ¿y estos quiénes son?" = toma final de `01-mica`.

**Filtros:** solo `05-graciela` (audio de chat que escucha Paola en el depósito) con el pasabanda de chat (`CEL`).
03, 04, 09 y 11 sin filtro (Graciela está en cuadro; en 11 graba el audio, se la ve). El resto sin filtro.

**Lo más importante de las tomas:**
- `06-paola` "¿Para la del año que viene?" seca y plana; si sale con risa o enojada, regenerar. Es el remate.
- `08-paola` "Carnaval" claro (el STT tiene que oírlo).
- `03-graciela` con una pausita antes de "¿y el envío…?" (ayuda al corte de Q1).
- `12-paola` "De esta." es cortísima: si el STT no la oye, igual sirve (burbuja); que no suene "Desta" pegado.
- `15-paola`: si pasa de 3,2 s, atempo 1,06-1,1.

Burbujas SIN voz (solo pop): la tablet de carritos abandonados, la tienda en el celular de Graciela, la llamada entrante,
el calendario, el mensaje "Te guardamos tu carrito", "Pagado ✓", el panel de recuperados, la tarjeta del cierre. Se tiene
que entender sin sonido.
