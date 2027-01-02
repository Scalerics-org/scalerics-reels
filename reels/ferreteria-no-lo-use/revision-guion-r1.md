# ferreteria-no-lo-use · revisión de guion y datos · ronda 1

Sobre `renders/ferreteria-no-lo-use-final.mp4` (53,0 s, 15 fps): un cuadro cada 0,5 s y tiras a 7,5 fps en 22,4-24,4, 33,2-36,4 y 44-46. No se escuchó el audio. **ALTA 1 · MEDIA 4 · BAJA 7. Ningún arreglo pide voz nueva.**

## ALTA
**A1 · 20,1-20,9 contra 11,5-12,8 y 44,9-45,6 · El agujero del lunes desaparece el jueves.** El remate final depende de que el agujero del lunes siga en la pared ("Ya estaba." / "El taladro que no usé."). Pero el jueves Walter mira la misma pared y, en el mismo punto exacto, hay una crucecita y ningún agujero (`02-mundo.js:79` y `:84`: AGUJERO y CRUZ usan la misma posición `AGU`; `07-render.js:55` prende uno u otra). Además, el sábado alquiló y usó un taladro en esa cruz: el que mira puede creer que el agujero final es el del sábado, hecho con un taladro que SÍ usó, y el remate se cae.
*Arreglo:* dos puntos distintos. En Q1, el agujero del lunes (el mismo, con sus granitos) ya se ve en la pared, más abajo o al costado, y la cruz va en otro lado, a unos 40-50 cm. En el inserto de Q4, el cuadro del velero ya colgado donde estaba la cruz y, al lado, libre, el agujero del lunes. Así se entiende: un agujero lo hizo el alquilado, el otro "ya estaba". Subir ese inserto de 0,66 a ~1,0 s (sacar 0,35 s de la tablet B, que queda quieta desde 35,9 hasta 37,8).

## MEDIA
**M1 · 33,3-35,3 · "Alquiladas: 4" no baja cuando vuelven dos.** Con dos "volvió ✓", afuera quedan 2. Es justo lo que se vende ("ves qué está alquilado"), y el sistema parece contar mal.
*Arreglo:* que el número baje con cada tilde: 4 → 3 → 2. Corregir también la cuenta en `fuentes.md`.

**M2 · 35,3-37,8 · "14 alquileres" sin plazo.** La tablet pasa del sábado 11:55 a 14 alquileres sin decir cuándo: parece que fue esa semana. La primera pregunta del ferretero es "¿en cuánto tiempo?". `fuentes.md` dice unos tres meses; la pantalla no.
*Arreglo:* chip "Tres meses después." arriba de la tablet (hay lugar vacío), o título "El mismo taladro, en 3 meses". La cuenta da bien: 14 × 490 = 6.860.

**M3 · 12,9-17,3 · El cartel "SIN USAR" puede dejar mal a Gustavo.** Son cajas usadas, en su estante, con precio, bajo un cartel escrito a mano que dice "SIN USAR": se puede leer que él las revende como sin usar.
*Arreglo:* comillas bien grandes en el cartel: «"SIN USAR"». Pasa a ser lo que le dijeron los clientes, y el chiste mejora.

**M4 · 12,9-17,3 · La cuenta no cierra con lo que se ve.** $ 1.400 menos por caja × 6 = $ 8.400, pero una de las seis es un RODILLO, que no vale ni cerca de $ 1.400. Un ferretero lo ve enseguida. Y "Nuevo: $ 4.290" no dice de qué, con seis productos distintos a la vista.
*Arreglo:* cambiar "RODILLO" por "PISTOLA" (de pintar), con los mismos chorretes y otro dibujo; y el rótulo 1 a "Taladro nuevo: $ 4.290" / "Así: $ 2.890". Para el promedio, `fuentes.md` ya alcanza.

## BAJA
- **B1 · 7,7-11,5 · Walter se va y vuelve.** A las 9:10 está Susana en su lugar y no hay caja de taladro; enseguida vuelve Walter, con caja y polvo, sin hora. Se lee como montaje. Si se toca algo: chip "9:12. Walter sigue ahí." en P4. No reordenar.
- **B2 · estante · "ESCALERA" en una caja del mismo tamaño que el taladro.** Con la huella de la mano se perdona; "AMOLADORA" sería más creíble (cambiar el dibujo).
- **B3 · 24,2-25,4 · "Reservado" no dice que quedó pago.** Agregar "Pagado: $ 490" en la tarjeta blanca, si entra a 44 px o más. El "Y cobrado ✓" de Q2 lo salva.
- **B4 · portada · "Devuelve el taladro." puede leerse como una orden en "tú".** En un reel con voseo, mejor "Vengo a devolverlo." o "Lunes, 9:00.". `grande` y `sello`, bien.
- **B5 · descripcion.txt · género:** "alquiler de herramientas… pasa a retirarla" queda lejos de su sustantivo. Mejor: "elige la herramienta y el día en el celular, ve si está libre, paga y pasa a retirarla".
- **B6 · $ 490 por día** no tiene referencia uruguaya (`fuentes.md` lo admite). Es un caso inventado y no se presenta como dato: pasa. Que lo mire Juan.
- **B7 · calendario:** es el cuarto de ferreterías desde el 27-12 (`que-blanco`, `la-medida`, `la-etiqueta`) y comparte la forma con `taller-mi-cunado` (01-01: el mismo encuadre que vuelve). No publicarlo pegado a ninguno de los dos.

## Lo que está bien (no tocar)
- **Gancho:** cuadro 0 con FERRETERÍAS gigante, Walter hablando y ya con polvo. El primer remate llega a los ~3,5 s y se entiende sin sonido.
- **¿Se lo manda a otro?** Sí, por "¿Y qué tal anda?" / "¡Una maravilla!" y "Ni la mojé.". Es un clásico del mostrador.
- **Remate final:** la frase funciona y "que no usé" en verde ayuda a unirla con el lunes. Lo que falla es la pared (A1), no el texto.
- **Qué se compra:** se entiende: catálogo por día, días libres, pago, lista de quién tiene qué, aviso y total por herramienta. Parte 2 + cierre: 62 %.
- **Promesas:** posible y dentro de tienda online. "Garantía: al retirar" contesta la duda del ferretero sin prometer que vuelva sana. No dice "ganancia", WhatsApp ni "sin devolución".
- **Números:** 4.290 − 2.890 = 1.400; × 6 = 8.400; 14 × 490 = 6.860; cuadros intermedios del contador (980, 2.940, 4.410, 6.370) también bien. Guion y pantalla coinciden; la descripción no lleva cifras.
- **Días:** jueves 21:00 reserva → viernes 16:00 retira → sábado 12:00 vence → sábado 11:50 devuelve. Cierra.
- **Tono y textos:** Gustavo no acusa; Walter y Susana quedan simpáticos. Ortografía y voseo bien. Sin marcas, "bot" ni muletillas.
- **Cierre:** TALADRO en pantalla, en el guion de voz y en la primera línea de la descripción; ningún otro reel usa esa palabra. Videollamada en la descripción.
- **No agregar** "Sin usar. Y cobrado" en el final: taparía la mota y toca el tema del arrepentimiento en compras web (`fuentes.md`).
