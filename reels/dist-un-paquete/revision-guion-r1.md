# dist-un-paquete · revisión de guion y datos · ronda 1 (sobre el MP4 de 52,67 s)

**Veredicto:** el guion pega y un dueño se lo manda a otro. No sale así por 1 alta (el agente de IA ya figura en la parte 1) y por la lectura apurada de las dos pantallas que venden. Alta 1 · media 6 · baja 8.

| Gravedad | Segundo | Qué | Arreglo |
|---|---|---|---|
| ALTA | 0,0-9,3 y 17,9-19,7 | En la PARTE 1 el celular de Chela dice "Distribuidora Rubén · **Agente de IA**" (se lee en el cuadro 0, a 3,5 y a 19,0). En el problema todavía no hay agente: contradice la historia, y parece que el agente es el que la deja en la puerta. | Textura propia para la parte 1: "Distribuidora Rubén" sin segunda línea (o "en línea"). "Agente de IA" recién desde 25,14. |
| MEDIA | 27,7-29,3 | La primera respuesta del agente (19 palabras) está 1,57 s; a los 0,75 s cae "Mi ubicación" y a los 0,85 s Chela habla encima con otra burbuja. No se llega a leer, y es donde se entiende el producto. | Acortar: "¡Hola! Vendemos por fardo. ¿Por qué zona andás? Te digo dónde hay por paquete." (14 palabras) y dejarla sola ≥ 1,5 s antes de la ubicación. |
| MEDIA | 32,5-34,3 | Chat de Sergio: 4 mensajes, ~25 palabras, en 1,8 s; el último ("Va el catálogo. Te llama Nico.") dura 0,6 s. Es la venta del reel y pasa volando. | Llevarlo a ~2,6 s, el último ≥ 1,0 s, con el tiempo de los recortes de abajo. |
| MEDIA | 33,0 | "¡Sí! ¿Nombre, zona y qué llevás?" suena a formulario, no a persona; con Chela el agente es cálido y con el cliente que vale, seco. | "¡Sí! ¿Cómo te llamás, de qué zona sos y qué llevás?" |
| MEDIA | total | 52,7 s: pasa el tope duro del propio plan (51 s) y la guía de ~45 s de CLAUDE.md. | Recortes sin voz nueva: (1) "Vienen veinte." (~0,75 s; el fardo ya dice × 20); (2) 12-nico hasta "aceite", sin "cuatro cantinas" (~0,9 s; está en la ficha, en el rótulo y en el cartel del cierre); (3) Q1c, colas de aire. Meta: 51 s o menos ya sumado el tiempo de lectura. No tocar "Nada…", "moñitas" ni "De nada.". |
| MEDIA | 38,5-39,8 | "Eso. Por mayor." es de Sergio, pero la cola de la burbuja sale de la cabeza de Nico. Sin sonido parece que lo dice Nico, y se cae "Que lo diga otra vez." (lo gracioso es que lo diga un CLIENTE). | Cola al celular de Nico y "Sergio" más grande en el encabezado. |
| MEDIA | 20,7-22,7 y 40,3-41,8 | Dos remates con pronunciación sin confirmar: 10-chela, STT "monitas" (el mismo STT sí escribió "señora"); 14-ruben-c, STT "aquí lo diga otra vez". Lo da medidas.tsv; yo no escucho audio. | Regenerar esas dos líneas y medir cada toma nueva una vez (gastado 108 s de 300), o que las escuche una persona. |
| BAJA | 17,0-17,8 | "4 cantinas · $ 96.000 por mes · le compró a otro" queda 0,8 s mientras se lee "Ya conseguí". | +0,3-0,4 s. |
| BAJA | 9,3-10,6 | "Sin contestar" pasa de 22 a 23 por el "¿Y medio paquete?" de Chela, que ya estaba en la lista; en el panel las 23 son consultas, no mensajes. | Fijo en 23. |
| BAJA | 22,8-25,1 | "Vendido hoy: $ 0" son las 11:30 y de toda la distribuidora: se entiende como chiste, pero un dueño puede objetarlo. | "Vendido en la mañana: $ 0" o dejarlo. |
| BAJA | 48,5-49,4 | "Súper Héctor repone 10 fardos de moñitas": 200 paquetes por una clienta; puede leerse como resultado prometido. | "Súper Héctor pide moñitas ✓". |
| BAJA | 43,0 | "Para vos, Rubén: 1" no dice qué es. | "Para vos, Rubén · el banco" o similar, si entra. |
| BAJA | 30,0 | Resaltado en "cuatro." solo. | Resaltar "setenta y cuatro" o nada. |
| BAJA | 40,8 y 47,6 | Ecos de otros reels: $ 96.000 es también la cifra de `dist-vencido`; "De nada." también lo dice Adriana en `contable-consultas` (otro de agente de IA). Acá el chiste es distinto. | Dejar. |
| BAJA | guion.txt / fuentes.md | guion.txt conserva "¿Una harina?", "Catálogo ✓" y los tiempos estimados; no es lo que se ve. | Actualizar al cerrar. |

## Lo que pasa
- **Datos:** cierran. 19 + 3 + 1 = 23; $ 96.000 por mes = primer pedido $ 96.000; 4 cantinas, 10:02 / 10:05 / 11:20 / 11:30 / 10:20 y 3 cuadras iguales en todos lados. Todo es del caso; ninguna estadística general. "Vienen veinte" sin fuente externa, bien declarado como dato de ese fardo (si se corta la voz, queda solo en la etiqueta).
- **Producto:** "agente de IA" siempre, nunca "bot". No promete crédito, precio, stock ni cierre de venta: la llamada la hace Nico. La descripción coincide.
- **Gancho:** cuadro 0 con rubro gigante, Chela ya hablando y la pregunta entera.
- **"Soy mayor. Tengo setenta y cuatro.":** pega, se entiende mudo (las dos "mayor" resaltadas) y es la frase para mandar.
- **"Nada. Estábamos con la señora.":** el mejor remate; funciona porque el que mira ya leyó a Sergio.
- **"Yo quería moñitas.":** pega y se entiende mudo por el inserto de TALLARINES.
- **"Que lo diga otra vez." y "De nada.":** sostienen el humor en la parte 2.
- **Tono:** Chela es viva, no queda ridiculizada; Rubén es paciente; la risa de Nico es a un costado, no en la cara de ella.
- **Cierre:** MAYOR sale del chiste y del dolor; tarjeta de 3,2 s.
- **Portada:** correcta. **Ortografía, voseo, rayas largas, marcas:** sin errores en pantalla, descripción ni portada.
