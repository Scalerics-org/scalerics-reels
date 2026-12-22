# dist-un-paquete · tres arranques

Tema (reservado el 22-12): **DISTRIBUIDORAS** · el que quiere uno solo, todo el día, y el comercio que quería comprar por
mayor y se cansó de esperar. Producto: **agente de IA** en el WhatsApp de la distribuidora (al que quiere uno solo le dice
al instante que se vende por mayor y qué comercio cercano lo tiene; al comercio nuevo le toma los datos, le manda el
catálogo y se lo pasa al vendedor; a Rubén le llega solo lo suyo). NUNCA "bot" ni "chatbot". Cierre propuesto: **Comentá
MAYOR** (ver abajo).

Lo que NO se repite (leídos "Hechos" y los guiones de los dist-* y de los otros agentes):
- `corralon-portland`: "¿Me das una bolsita de portland?" fue un remate de una línea al final. Acá el que quiere poquito es
  **el motor entero** y tiene lógica propia (no entiende "mayor", negocia para abajo, estaba en la puerta y encima quería
  otra cosa). No van "¡Ya te digo!", "Ya le dijo." ni "Me contestó otro.".
- `estetica-consultas` ("Ya te contestó."), `parrilla-abren-el-24` ("No te escucha.", "Me ganó de mano."),
  `inmobiliaria-disponible` ("Yo ya no."): acá nadie anuncia que el agente contestó; se ve.
- `dist-pedidos-lunes` (pedidos a mano), `dist-cliente-grande` (el que dejó de comprar), `dist-devoluciones` ("Cuenta. En
  contra."), `dist-pediste` (tres señalándose), `dist-camion` ("Llegando."): nada de eso. Es la primera vez que el dolor es
  **el que todavía no es cliente**.

## A · "Querido, ¿me vendés un paquete de fideos?" · ELEGIDO
Cuadro 0: "DISTRIBUIDORAS" gigante sobre la costura de una pantalla partida. Arriba, Chela (74, celular pegado a la boca)
contra una chapa navy que nadie mira dos veces; abajo, Rubén con el mate en una mano y el celular en la otra, Nico al lado.
**"Querido, ¿me vendés un paquete de fideos?"** / **"Vendemos por mayor, señora."** / **"Soy mayor. Tengo setenta y
cuatro."** / **"Por fardo. Vienen veinte."** / **"¿Y medio paquete?"**. En el celular, entre los que quieren uno solo, el que
mira ve pasar **"Tengo 4 cantinas. ¿Venden por mayor?"** y Rubén no. **"Jefe, este quería por mayor."** / **"¡Por fin! ¿Qué
le dijiste?"** / pausa / **"Nada. Estábamos con la señora."** Golpecitos en el portón, la persiana sube: la chapa de atrás de
Chela era **esa** persiana, estuvo todo el tiempo afuera. **"¿Y mi paquete?"** Rubén abre un fardo y se lo da. **"Ah, no. Yo
quería moñitas."**

**Por qué:** la primera línea es la que toda distribuidora recibe diez veces por día, y ya hay alguien hablando. A los
4 segundos está el chiste que se cuenta solo ("vendemos por mayor" / "soy mayor"): doble sentido, uruguayo, sin explicar, y
sale de la palabra más repetida del rubro.
**¿Un dueño de distribuidora se lo manda a otro?** Sí: "soy mayor, tengo setenta y cuatro" es la frase para mandar, y el que
la recibe contesta con su propia Chela. **¿El remate pega?** El que duele es "Nada. Estábamos con la señora.": el único que
dijo "por mayor" en toda la mañana es el único al que no le contestaron ($ 96.000 por mes). El remate del remate se
entiende mudo: abrieron el fardo, le dieron tallarines, ella quería moñitas. Se perdió el grande y tampoco se vendió el
chico.
**Nadie queda mal:** Chela no es tonta: contesta lo que le preguntan, propone un arreglo y sabe qué fideo quiere. Rubén y
Nico fueron amables con ella; por eso no vieron al otro. El sarcasmo va contra la mañana.

## B · "Jefe, este quería por mayor." (cuadro 0 = Nico con el celular, 23 sin contestar)
Abre por la consecuencia y por la plata, pero sin haber sufrido a Chela la frase no significa nada: el remate necesita la
subida. Queda como bisagra de la parte 1.

## C · Los golpecitos en el portón: "¿Y mi paquete?" (cuadro 0 = la persiana sube y aparece Chela)
La imagen más fuerte, pero quema la sorpresa de que estaba en la puerta y empieza por un "mi paquete" que nadie conoce.
Queda como remate del remate.

## La palabra del cierre
Reservada: MAYORISTA. Propuesta y escrita en todos los archivos: **MAYOR**. Es más corta (5 letras contra 9: entra más
grande y se escribe más fácil), es la palabra exacta del chiste y del dolor ("por mayor", "soy mayor") y da ganas de
comentarla jugando ("mayor, tengo 58"). Riesgo: oída sola es menos clara que MAYORISTA; por eso va con una pausa mínima y en
el recuadro verde. Volver a MAYORISTA cambia solo `partes/17-ruben.txt`, su renglón de `lineas.tsv`, la última línea de
`guion.txt`, la tarjeta y la primera línea de `descripcion.txt`.

## Autocrítica (revisor de guion)
- Primera versión: "¿Me vendés un paquete?" / "Un fardo." / "¿Y medio paquete?" y nada más. Gracioso a medias: era un chiste
  repetido. "Soy mayor." le da a Chela una lógica y al reel una frase para mandar.
- Rubén terminaba vendiéndole el paquete y ahí cerraba. Pegaba "más o menos". Con las moñitas pierde hasta esa venta.
- El comercio nuevo era un hotel. Se cambió por **cuatro cantinas**: el número se dice en dos palabras y la cuenta es fácil
  (4 × $ 24.000).
- En la parte 2 Rubén decía "Ya le contestó." (quemado en otros tres). Ahora su frase es **"Que lo diga otra vez."**: después
  de una mañana de explicar "por mayor", oírselo a un cliente es música.
- Riesgo a mirar en construcción: el mensaje de Sergio tiene que **leerse** en P2 (≥ 0,9 s quieto); si no, "este quería por
  mayor" pierde la ironía. Y los tallarines y las moñitas tienen que distinguirse de un vistazo: fideo largo contra moñito.
