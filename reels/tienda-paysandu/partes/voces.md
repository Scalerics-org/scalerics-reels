# tienda-paysandu · voces (Gemini TTS, tomas en partes/tomas/, tonos en partes/lineas.tsv)

Sin Orus. Las mismas de `tienda-tenes-stock` (que la gente las reconozca): Paola = **Aoede** · Mica = **Zephyr** ·
Graciela = **Gacrux** · narrador del cartel = **Rasalgethi** (se reusa `reels/hacen-envios/assets/voice/narrador.wav`,
"Una tienda online más tarde.", como en tienda-tenes-stock; 11-narrador.txt solo si no encaja). El reel hermano de esta
noche (`parrilla-comanda`) usa Iapetus y Achird: no chocan.

Generar con `TOMAS="a b c" bash partes/reintentar.sh` (lineas.tsv), medir con `bash partes/medir-tomas.sh`, armar
`assets/voice/` con `bash partes/procesar.sh` (reescribirlo para estas líneas).

**Dos callbacks reusan el MISMO audio** (la frase idéntica, otra respuesta). (r1) 02-paola, 03-mica y 13-mica ya no se usan
(las transferencias salieron del guion).
- Q4 · Graciela "Pao, ¿cuándo llega el regalo de mi nieta?" = toma final de `04-graciela`, con el mismo filtro de chat
  (en la parte 2 sigue siendo un audio que le manda a Paola; Graciela está en cuadro grabándolo).
- Q5 · Mica "¿Y Colonia mil cuatrocientos cincuenta?" = toma final de `09-mica`.

**Filtros:** 04, 06 y 08 (Graciela por audio) con el pasabanda de chat (`CEL` de procesar.sh). 12 y 14 sin filtro
(está en cuadro). El resto sin filtro.

**Lo más importante de las tomas:**
- `01-paola`: "Paysandú" bien acentuado (pai-san-DÚ) y el número claro; el STT tiene que oír "Paysandú".
- `07-paola` "Tocaron. En Paysandú." seca y plana, con la pausita; si sale triste o con risa, regenerar.
- `10-paola` "llevala" con voseo (lle-VA-la), no "llévala".
- `16-mica` "championes": si el STT no lo oye o suena "campeones", regenerar con el tono que lo aclara.
- `17-paola`: si pasa de 3,2 s, atempo 1,06-1,1.

Burbujas SIN voz (solo pop): el chat "Paysandú 1234", las etiquetas, las capturas de transferencias, el reloj, el
seguimiento "Entregado ✓", el mapa y sus rótulos, la tienda en el celular de Graciela, el panel, el aviso "Tu pedido llega
hoy", la tarjeta del cierre. Se tiene que entender sin sonido.
