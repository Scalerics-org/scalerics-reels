# taller-mi-cunado · fuentes

Consultado el 01-01-2027. Es un caso inventado. "Leída" = página abierta con un extractor automático; "buscador" = solo el resumen de la búsqueda (la página no abrió o no se abrió). Antes de citar algo afuera, abrir el original.

## Lo técnico
| en el reel | fuente 1 | fuente 2 |
|---|---|---|
| La potencia de un parlante mal conectada queda prendida con el auto apagado y descarga la batería | Audio Intensity (leída): con el cable de encendido a corriente permanente queda prendida "24 hours a day" y vacía la batería, en general, en uno a tres días. https://audiointensity.com/blogs/how-to-wire/how-to-wire-an-amplifier-remote-turn-on-wire | MTX Audio, fabricante (buscador; la página dio error 403): con ese cable a 12 V constantes no se apaga nunca y descarga la batería, a veces de un día para el otro. https://www.mtx.com/library-remote-turn-on |
| 1,2 A con el auto apagado es mucho | Autofácil (leída): con todo desconectado, la medida "debe ser inferior a 0,1 A". https://www.autofacil.es/tecnica/localizar-derivacion-electrica-coche/107884.html | Foros de instaladores (buscador): hasta 50 mA se considera aceptable, y 1 A con el auto apagado, una falla. https://www.the12volt.com/installbay/forum_posts.asp?tid=105982 |
| Se encuentra midiendo el consumo con el auto apagado | Autofácil (leída): tester en serie en el borne negativo y sacar fusibles de a uno | Foros (buscador): medir con la potencia conectada y desconectada. Mismo enlace de arriba |

- **1,2 A es un número del caso**, no un dato de esas páginas. Cuenta: una batería de 60 Ah a 1,2 A se vacía en unas 50 horas, y deja de arrancar antes. Coincide con lunes, miércoles y viernes.
- En el reel se usa una **pinza** para continua. Las fuentes describen el tester en serie; las dos cosas miden corriente. Que un mecánico confirme el gesto si alguien lo discute.
- "Parlante" por "la potencia del parlante": es una caja con la potencia adentro. Así le dice el cliente.
- **No decir** "todos los parlantes gastan la batería" ni "si no arranca, es el parlante". Bien conectado, se apaga con el auto: eso muestra Q5.
- "La batería: se carga, no se cambia": a las 10:34 es la propuesta del taller, no un resultado. En este caso se la cargó y se la probó antes de entregar el auto, a las 17:30. Una batería que se descargó varias veces puede quedar dañada: no prometerlo en comentarios.
- "Lo normal: menos de 0,1" (A, con el auto apagado): Autofácil, "inferior a 0,1 A" (tabla de arriba).
- "El burro" (burro de arranque) es como se le dice acá al motor de arranque; no busqué fuente.

## El producto se puede hacer
| lo que se muestra | fuente 1 | fuente 2 |
|---|---|---|
| Presupuesto con fotos por WhatsApp que el cliente aprueba en línea | Chispio, ficha en Capterra (buscador; error 403). https://www.capterra.es/software/1325559/Chispio | Appli-Car, en ComparaSoftware (buscador): un enlace por WhatsApp para verlo y aprobarlo. https://www.comparasoftware.com/appli-car |
| Inspección con foto o video enviada al cliente | AutoServe1, ficha en Capterra (buscador; error 403). https://www.capterra.es/software/140878/autoserve1 | Autosoft Taller (buscador): video en los planes altos. https://www.saasworthy.com/product/autosoft-taller |

- No se nombran en el reel ni en la descripción. **No decir** "nadie lo tiene" ni "somos los primeros".
- WhatsApp pide que el cliente haya aceptado recibir mensajes: https://whatsappbusiness.com/es-la/policy/?lang=es (citada en `taller-salgo-manana`, no reabierta hoy). Acá lo acepta al dejar el auto.

## Lo que hace el sistema, y lo que no se promete
- **No diagnostica.** Óscar y Maxi miden; el sistema pide la prueba antes de mandar, muestra los dos renglones con su precio y guarda qué eligió el cliente y a qué hora.
- "Compartir" abre el reenvío del celular. El taller **no ve** qué contestó el cuñado: el chat lo ve Walter.
- No promete que el cliente elija lo que encontró el taller: los dos botones están, del mismo tamaño.

## Las cuentas del caso (inventadas)
- **Hora de taller: $ 1.600**, la de la serie (rango y salvedades en el `fuentes.md` de `taller-la-de-diez`).
- **Parte 1:** sacar y probar el alternador, 2 h, y lo mismo con el burro, 3 h, contando lo que lleva volver a ponerlos = **5 h × 1.600 = $ 8.000 sin cobrar**, porque "no era eso". No incluye poner la batería, que se cobró.
- **Batería nueva: $ 6.900**, colocada. Referencia: una de 60 Ah a $ 6.479 en Mercado Libre Uruguay (buscador; https://listado.mercadolibre.com.uy/baterias-auto). No decir "precio de mercado".
- **Arreglo: $ 2.400** = 1 h 30 × 1.600: encontrar el consumo y rehacer la conexión para que se apague con el auto.
- **El rótulo verde** ("1 hora y media de trabajo" / "$ 2.400 cobrado") contesta al rojo ("5 horas" / "$ 8.000 sin cobrar"): lo que mejora es que se cobran todas las horas.
- Matrícula de Walter: SBC 4127, la de la serie. Orden 1.731, inventada. Sin fecha ni mes.

## Marcas
Ninguna: batería, parlante, tester, pinza, celular y chat genéricos.

## Voces y sonido
Walter Umbriel · Óscar Charon · Maxi Puck · el cuñado Schedar · cartel Rasalgethi (toma nueva). Todos los efectos propuestos ya están en `taller-salgo-manana/assets/sfx` y `taller-garantia/assets/sfx` (créditos en sus `fuentes.md`). El constructor anota acá los que use.

**Usados por el constructor (01-01):** no se bajó ningún sonido nuevo. Todo sale de `reels/taller-salgo-manana/assets/sfx` (autores y licencias en `reels/taller-el-ruido/fuentes.md` y `reels/taller-quien-te-hizo-esto/fuentes.md`): `k-metal-click`, `k-metal-medio-1`, `k-chapa-pesada`, `k-cloth_1`, `k-tick-1`, `puerta-auto`, `bsb-siseo`, `bsb-pip`, `llaves`, `vibra`, `click-soft`, `cero`, `pop`, `glitch-1`, `stinger`, `whoosh`, `whoosh-short`, `calle-tramo`; música `pizzicato` y `pizzicato-lleno`. El alternador 3D es el de `reels/taller-garantia`.
