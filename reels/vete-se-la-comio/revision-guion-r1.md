# vete-se-la-comio · revisión de guion y datos · r1

**Veredicto: no se entrega todavía. 0 altas, 5 medias, 8 bajas.** El chiste funciona y se entiende sin sonido; las medias son de pantallas, tiempos y portada, sin rehacer escenas ni voces.

## ALTA
Ninguna.

## MEDIA
1. **39,2-40,9 · la hora del aviso se contradice** (qa-r1-guion/z1.png). El chip de la parte 2 dice "Martes, 10:15." y Bruno dice "Ya salió el aviso" (37,0), con "Aviso enviado ✓" en la tablet. El mensaje de Graciela dice "Martes, 11:02": 47 minutos después de "enviado". Además tiene "11:02" arriba y "ahora" abajo. Arreglo: el encabezado sin hora, o una hora anterior a las 10:15.
2. **42,5-44,0 · "Volvieron: 6 de 12" en la misma escena en que salen los avisos** (m4.png). A los 38,2 el panel pasa a "Avisos enviados 12 ✓"; 4 s después ya volvieron 6 y llega Mora, con Coco en el mismo mostrador y su "Canjeado" todavía en pantalla a los 44. Parece que 7 clientes volvieron en minutos: es una promesa exagerada. Arreglo: un chip de tiempo antes de Graciela ("Dos semanas después."), con Coco de vuelta y el celular en otra pantalla en Q5; o, más barato, que los avisos ya estuvieran saliendo de antes ("Avisos de este mes: 12 ✓" y "Volvieron este mes: 6 → 7 de 12").
3. **37,0-37,8 · tablet: "Mora · hace 3 meses" / "no viene más…"** (m3.png). "No viene más" es definitivo (se fue para siempre), y con los puntos suspensivos parece un texto cortado. Después del cambio queda "Mora · hace 3 meses" solo, sin decir qué. El guion pedía "hace 3 meses que no viene". Arreglo: "no viene hace 3 meses" fijo, antes y después.
4. **11,4-12,1 · el remate principal dura poco escrito** (m1.png). "mañana." aparece a los ~11,4 y el globo se va con el corte de los 12,1: ~0,7 s, y el plano de la reacción va sin texto. Es la línea por la que una veterinaria lo mandaría; sin sonido se escapa. Arreglo: 0,3-0,4 s más de globo antes del corte. ("El celular, mañana." a los 48,5 dura ~0,7 s también; ahí ya se conoce el chiste, alcanza.)
5. **Portada · "Tenía nueve sellos. ¿Se la comió?" no concuerda**. "La" no tiene a qué referirse (sellos es masculino plural) y la tarjeta no se nombra ni se ve entera; parece que los nueve sellos los tenía el perro. Arreglo: `chica` = "¿Y la tarjeta?" o "La tarjeta de sellos."; `grande` queda igual.

## BAJA
- 16,4 y 42,6 · $ 1.200 el baño: la misma "Veterinaria Inés" lo cobraba $ 950 en `vete-turno-bano` (06-12), y $ 14.400 es la misma cifra que en `vete-control` (17-12, mismos personajes). Con $ 950 se arreglan las dos: 12 × 950 = $ 11.400; 6 = $ 5.700; 7 = $ 6.650.
- 16,4 · "Dejaron de venir: 12" sin período. "Este mes" o "En 3 meses" ayuda.
- 45,7 · "Los puntos quedan." y el canje desde el celular del cliente: `fuentes.md` los deja "para confirmar con Scalerics". Lo segundo ya salió en `ferreteria-gremio`; lo primero no está en CLAUDE.md ni en otro guion que haya encontrado. Lo tiene que confirmar Scalerics; no lo puedo verificar.
- 42,5 · el cartel "SUMÁ PUNTOS CON CADA BAÑO" del frente del mostrador desaparece y vuelve a los 44.
- 25,4 · "SUMÁ PUNTOS CON CADA BAÑO" con las diez huellitas del cartel viejo: ya no significan nada.
- 53,0 s: largo frente a la regla de ~45 s con diálogos; `vete-control` (53,2) y `taller-quien-autorizo` (51) duran lo mismo y anduvieron. No lo frena; no sumar tiempo neto: compensar el punto 4 en la plata (16,4-18,3) o el cartel.
- `guion.txt` dice en el encabezado "en r1 salió 'Yo no toqué nada.'": se lee como que apareció; es que se sacó. Y los tiempos del cuerpo son los estimados.
- `fuentes.md`, punto 1: la segunda fuente no se abrió (403). Alcanza para "Está perfecto.", que es de esta escena y no un consejo.

## Lo que está bien
- **Cuentas**: 1 sello + 8 = 9; tarjeta nueva 9 + GRATIS = 10; 9 baños × 100 = 900 con nueve huellitas; 12 × 1.200 = 14.400; 6 × 1.200 = 7.200; 7 × 1.200 = 8.400; 12 y 12 en el panel. Los 300 puntos de Mora no contradicen nada.
- **Cuadro 0**: rubro gigante, Coco con la miga y el pedacito mordido: escena en curso.
- **Remate**: sí se manda. "Los otros ocho, mañana." es humor de adentro; el ÑAM con "¿Vieron?" le da la razón a Gerardo; "¿Quién?" repetido y "El celular, mañana." cierran el círculo.
- **Sin sonido**: se sigue entero, salvo el punto 4.
- **Solución**: 27,5 de 53 s (52 %), con puntos, canje, panel y aviso. Coincide con lo que CLAUDE.md dice de Scalerics Puntos.
- **Cierre**: SELLO sale del objeto de la historia. Voseo y ortografía bien en lo que miré.
- **Parecidos**: `tarjetita-de-carton` tiene el mismo problema (cierre SELLOS) pero es explicador con narrador; `ferreteria-gremio` comparte producto y panel, no el chiste.
- **descripcion.txt**: primera línea, videollamada y 6 hashtags correctos.

## Para otros roles y para la entrega
- El mp4 revisado está a **15 fps** (render de revisión, `FPS=15`): el final tiene que salir a 30.
- "Acá queda un sello." (5,9) y "Te hago otra." (18,3): el STT no reconoció la frase completa en ninguna de sus 4 tomas. "SELLO" lo oyó "si yo"/"te yo", probable ll rioplatense. No escuché el audio: lo decide sonido.

## Qué NO miré
Audio, sincronía, cuadro por cuadro de cada corte y defectos de modelado (sonido y arte). Miré 2 cuadros por segundo de todo el mp4, y a 15 por segundo 11,0-12,8, 36,8-38,4, 42,4-44,0 y 48,0-49,8. No reabrí los links de `fuentes.md`.
