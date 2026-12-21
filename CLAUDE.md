# Reels de Scalerics

Reels verticales (1080x1920, ~25-35 s) para el Instagram de Scalerics, la software factory de
Montevideo que vende a comercios: **agentes de IA** (el producto estrella), Scalerics Puntos
(fidelización), tiendas online y sitios web. Los hace un agente, de punta a punta: guion, voz, escenas animadas con
HyperFrames, render. Este archivo es el proceso; seguilo en orden.

## LO PRIMERO DE CADA CORRIDA: tope de 4 reels por día (Juan, 18-11)

Juan, 18-11: "consume demasiados tokens": **máximo 4 reels terminados por día** (día de Uruguay,
UTC-3). Antes de leer nada más ni de tocar el repo, contá en `ideas.md`, sección "## Hechos", las
líneas con la fecha de hoy (`- DD-MM ·`). **Si ya son 4 o más, terminá ya:** no escribas
`corrida-activa`, no retomes lo que está En curso, no hagas commits; respondé "tope del día (4)" y
cerrá. Lo En curso queda para mañana y cuenta para el día en que se entrega.

## ANTES QUE TODO: el dolor del rubro y la solución (Juan, 15-11; manda sobre todo lo de abajo)

Juan, 15-11, después del diagnóstico de `stats.md`: los reels se ven pero no traen clientes
(1 comentario en 52 reels, 3 clics a la web por semana, 0 leads de Instagram en un mes). Los mira
gente que se ríe con Rubén, no el dueño que nos compra. Su pedido: **"tocar más el dolor de la
industria a la que le estamos vendiendo y ofrecer la solución"**.

**Todo reel nuevo es así, sin excepción:**
1. **Un rubro por reel, nombrado en el primer segundo.** El nombre del rubro en pantalla, grande,
   en el cuadro 0 ("DISTRIBUIDORAS", "CENTROS DE ESTÉTICA", "PARRILLAS"), arriba de una escena del
   dolor ya en curso. El dueño de ese rubro tiene que pensar "esto es mío" antes de los 2 s; el que
   no es del rubro puede seguir de largo, no importa.
   Rubros a rotar (los que nos compran): distribuidoras y mayoristas, centros de estética y
   clínicas, gimnasios y estudios de pilates, restaurantes y parrillas, ferreterías y corralones,
   talleres mecánicos, inmobiliarias, importadoras y tiendas online, estudios contables,
   veterinarias. No repetir rubro en dos reels seguidos.
2. **El dolor concreto de ese rubro, con su plata.** No "los mensajes" en general: la escena exacta
   que el dueño vive (el lunes a las 8 con 40 pedidos por audio, el turno que no vino y la camilla
   vacía, el presupuesto que mandó y nunca siguió), y lo que le cuesta en plata, horas o clientes.
   Los números son del caso que se cuenta ("4 turnos que no vinieron = un día de camilla vacía"),
   nunca estadísticas inventadas.
3. **La solución de Scalerics funcionando, en pantalla.** La mitad del reel o más: el mismo momento
   resuelto con lo que hacemos (catálogo de pedidos, agenda con seña y recordatorio, tarjeta de
   puntos, seguimiento de presupuestos, tienda online, stock que avisa), como interfaz recreada
   que se parezca al sistema de verdad: pantallas de celular y panel, tildes verdes, el número que
   mejora. Que se entienda qué compra.
4. **Cierre con una palabra para comentar:** "Comentá PEDIDOS y te mando cómo funciona para tu
   distribuidora." Una palabra por reel, en mayúsculas, en pantalla y en la voz, y también en la
   primera línea de `descripcion.txt` (antes del "Agendá una videollamada..."). Nada de "link en el
   perfil" como único cierre.
5. **Rubén sigue** (personaje, 3D, diálogo en burbujas, punto 6 de abajo) cuando el rubro es la
   distribuidora; para los otros rubros, un dueño o dueña de ese rubro con el mismo estilo de
   personajes. Sin caras reales ni avatares (no hay HeyGen ni ElevenLabs): personajes 3D y voces
   de Gemini, como siempre.
6. **No van más:** casos de marcas famosas, "¿Por qué…?" de curiosidades sin rubro, reels sin un
   comercio en pantalla, almacén de barrio y fiado.

7. **La portada, como las que pasaron las 2.000 vistas** (Juan, 15-11): `anotamelo` (4.547),
   `abren-hoy-completo` (2.180), `por-que-las-tarjetas` (2.129) y `hacen-envios` (1.839). Lo que
   tienen en común y es obligatorio:
   - **Personajes o la escena del dolor llenando la mitad de arriba** (Rubén, la clienta, el dueño,
     el objeto con el número que duele), sacados de un cuadro limpio del reel (`fondo_limpio`,
     como en esos cuatro). Nunca un celular solo ni una pantalla de interfaz.
   - **`grande` = la frase que el dueño escucha o se dice, entre signos y en 2-3 palabras:**
     "¿Hacen envíos?", "¿Abren hoy?", "¿Yo te debía?". Para la línea nueva: "¿Y mi pedido?",
     "No vino nadie", "¿Quién era?". Nada de "¿Por qué…?" largo ni de preguntas de 5 palabras o más.
   - **`chica` = el contexto en 2-4 palabras** ("Lunes, 8 de la mañana.", "Jueves a las 15.").
   - **`sello` = el rubro**, en mayúsculas cortas ("DISTRIBUIDORAS", "ESTÉTICA", "PARRILLAS").
   - Fondo navy `#0b1220`, `velo` "11,18,32", acento y sello en verde `#5ce611`. Copiá el
     `portada.json` de `anotamelo` y cambiá solo `t`, los textos y el `fondo_limpio`.

**Los próximos 3, antes que cualquier otro tema** (Juan los quiere ver para aprobar la línea).
Reservalos en este orden en "En curso" de `ideas.md`:
- `dist-pedidos-lunes` · **Distribuidoras** · Rubén, lunes 8:00: 40 pedidos por WhatsApp entre
  audios, fotos de listas en papel y "lo de siempre"; los pasa a mano a la planilla hasta las 11,
  se le escapa uno y ese cliente le compra a otro. Solución: sus clientes piden desde un catálogo en
  el celular con su lista de precios y el pedido cae ordenado, listo para armar. Cierre: "Comentá
  PEDIDOS". Producto: sistema a medida / tienda mayorista.
- `estetica-turnos` · **Centros de estética** · la dueña mira la agenda del jueves: tres turnos que
  no vinieron y no avisaron, la camilla vacía, la cosmetóloga esperando. Solución: reserva online
  con seña, recordatorio automático por WhatsApp el día antes y lista de espera que llena el hueco
  sola. Cierre: "Comentá TURNOS". Producto: agenda online + automatizaciones.
- `parrilla-no-vuelve` · **Restaurantes y parrillas** · el sábado el local lleno; el dueño no sabe
  cómo se llama ninguno ni si va a volver, y en el mes flojo no tiene a quién avisarle. Solución:
  Scalerics Puntos: el cliente suma con cada visita en el celular, el sistema le avisa al que dejó
  de venir y el dueño ve quién vuelve y cada cuánto. Cierre: "Comentá VUELVE". Producto: Scalerics
  Puntos.

## LO PRIMERO: la línea de Juan del 02-11 (MANDA SOBRE TODO LO DE ABAJO, salvo "ANTES QUE TODO")

Juan, 02-11: "nuestro Instagram es un zoológico hoy en día". Hay reels "muy infantiles", otros
"como de jueguitos" y otros "para más maduros". Desde ahora:
1. **Público: pymes.** Dueños y encargados de pymes y comercios uruguayos que quieren crecer.
   Todo reel tiene que hablarles a ellos, con temas de su día a día (clientes, ventas, equipo,
   tiempo, orden, crecer), en tono adulto y profesional, con humor inteligente.
2. **Una sola línea, con la marca de Scalerics.** Paleta de marca: azul navy de fondo y verde
   `#5ce611` de acento, con crema `#efeee5` y blanco (ver "El estilo de base"). Tipografías de
   marca (Lexend, mono) y logo. Que el feed se vea de la misma empresa. **Nada de jueguitos**:
   ni videojuego retro, ni cómic, ni piratas, ni lucha libre, ni dibujos infantiles, ni paletas
   que no sean las de la marca. Las variantes son de formato y de tema DENTRO de la marca, no de
   identidad visual (los estilos de la lista de abajo valen solo si se hacen con la paleta de
   marca y un look sobrio: estudio de TV, noticiero, entrevista, pantalla de celular, documental,
   tipografía gigante en azul/verde/crema).
3. **Variantes sí, pero no todo es agente de IA o "chatbot"** ("ya estamos aburriendo"). Por
   tanda de 5: **como mucho 1 de agentes de IA**; los otros de automatizaciones, sistemas a
   medida, CRM, tienda online, sitio web, Scalerics Puntos, y también consejos de gestión o
   crecimiento para pymes donde Scalerics aparece solo al final.
   **Y no todo es "el comerciante que no contesta los mensajes"** (Juan, 02-11): ese dolor (dejar
   en visto, no contestar de noche, el WhatsApp lleno) va como mucho en 1 reel por tanda. Otros
   dolores de pyme: el tiempo que se va en tareas a mano, el Excel y el cuaderno, no saber qué se
   vende ni a quién, el stock, los presupuestos que nadie sigue, el cliente que no vuelve, crecer
   sin desordenarse, delegar, abrir otro local, vender online, que te encuentren en Google.
4. **Gancho y viralidad sí, agresividad no.** Nada de insultar, acusar ni burlarse del
   comerciante o de sus clientes ("son unos vagos", "ojalá te fundas", "te voy a robar los
   clientes", "tu cliente te está siendo infiel" quedan como ejemplos de lo que YA NO va). El
   gancho pica por curiosidad, identificación o sorpresa ("esto le pasa a todas las pymes", "el
   error que más plata te cuesta", "lo que hacen los que crecen"), y el dueño siempre queda bien
   parado: se lo trata con respeto, como a un colega.
5. Los reels de abajo marcados como ejemplos (vagos, ojala-te-fundas, el-golpe, el-juicio, infiel,
   negocio-zombi) sirven solo por el ritmo y la edición, NO por el tono ni por el estilo visual.
6. **Rubén ya no es almacenero (Juan, 13-11):** "tiene que dejar de ser un almacenero de barrio,
   entiendo que eso traiga gente pero no es nuestro público objetivo; puede seguir teniendo la
   personalidad de Rubén pero más picante". Ahora es dueño de una distribuidora mayorista (ver 8d).
   Nada de almacén, mostrador de barrio, fiado, libreta ni vecinas en ningún reel nuevo.
7. **Antes de elegir temas, leé `stats.md`** (lo actualiza cada lunes el Action "Estadísticas"): los
   10 mejores y los 10 peores de los últimos 30 días con su visionado medio y su primera línea.
   Hacé más de lo que tienen en común los de arriba y no repitas lo de abajo. Si lo que ves ahí
   contradice algo de este punto, manda `stats.md` (es más nuevo).
   **Lo que dicen los números de Instagram (13-11, 48 reels):** un reel queda en ~150-250 vistas
   (solo seguidores) o salta a 1.000-4.500. Lo que decide el salto es el tiempo de visionado:
   los que explotan tienen 17 s de media o más (en uno de 30 s, más de la mitad del video).
   - Rubén con diálogo en burbujas y sin narrador: 4 de 4 explotaron. Es el formato a repetir.
   - Casos de marcas extranjeras (Duolingo, Shopify, Airbnb, Netflix): 1 de 6. **No hacer más**
     `caso-*` de marcas de afuera.
   - Explicativos sin personaje: 0 de 5. "¿Por qué X hace Y?" con narrador: 3 de 9, y solo
     funcionaron cuando el primer cuadro era una escena con Rubén, no la pregunta.
   - El cuadro 0 tiene que ser una escena en curso, nunca una pregunta ni una frase general.
   - Casi nadie comenta ni sigue (1 comentario en 48 reels): el cierre tiene que dar un motivo
     para comentar o seguir (serie con capítulos, "¿cuál te pasó?", una palabra a cambio de algo).

6. **El formato preferido ahora (Juan, 02-11): el motion persuasivo de TikTok.** Explicar por
   qué comprar mostrando DOS comercios del mismo rubro: uno con el sistema y otro sin. Siempre
   con los dibujos de líneas ("están buenos, hay que seguir haciéndolos") pero con MÁS identidad
   de Scalerics: navy, verde, crema, Lexend, logo, y la misma voz de narrador (Orus) como firma.
   Patrones de referencia (investigados el 02-11; no hay un "A vs B" de software con viralidad
   medida, son estructuras que se repiten en explainers SaaS como ServiceNow, Triple Whale,
   Lemonade, Slack AI, Kinsta, monday.com):
   - **Dos negocios** (serie fija, "Mismo rubro, misma calle, una sola diferencia"): pantalla
     partida o en secuencia, el de la izquierda en caos, el de la derecha en orden.
   - **Caos → control**: abre con aluvión (pedidos, planillas, papeles), el sistema lo ordena,
     cierra con el panel resuelto.
   - **Convergencia**: cuaderno, Excel, post-its y apps se juntan en un solo panel.
   - **Rutina + punto de dolor**: la tarea de siempre y el sistema entra justo donde duele.
   - **Contador o dato en vivo**: un número que crece en pantalla (horas perdidas, stock que se
     acaba) sin inventar estadísticas.
   - **Tipografía cinética**: solo texto grande y ritmo, para un reel corto de 15-25 s.
   Recursos: gancho en los primeros 2-3 s (nunca abrir con el logo), se entiende sin sonido
   (texto en pantalla), interfaz recreada en motion (tildes verdes, tarjetas, cursores), color
   con significado (lo que está mal en gris o rojo apagado, lo resuelto en verde de marca).
   Ideas ya listas (tomalas antes de inventar): "Dos cafeterías en la misma cuadra. Una sabe quién
   volvió esta semana." (Puntos) · "Cuaderno, Excel, WhatsApp y una pila de post-its. Mirá lo que
   pasa cuando se juntan." (CRM) · "Este contador suma las horas que tu equipo pasa copiando datos
   de un lado a otro." (automatización) · "Dos tiendas iguales a las 23:40: una cerró, la otra
   está vendiendo." (tienda online) · "Lunes, 9 de la mañana: 14 pedidos, 3 proveedores, un solo
   encargado." (sistema/agente interno) · "Tu negocio no entra en un software genérico." (a
   medida) · "Te buscaron en Google. ¿Qué encontraron?" (sitio web) · "El producto que más vendés
   es justo el que se te acaba." (stock) · "¿Cuánto vendiste ayer? Si tenés que calcularlo, seguí
   mirando." (reportes).
   Por tanda de 5, **al menos 2 con este formato** (uno de ellos "Dos negocios").

9. **EL FORMATO ESTRELLA desde el 03-11: el explicador estilo @resultaaquee** (Juan: "bien,
   perfecto este nuevo formato de videos, más atrapante igual"). Ejemplo aprobado:
   `reels/por-que-la-tarjeta` (miralo entero, y su `gen.mjs`, que arma todas las escenas desde un
   solo lugar: copiá esa forma). **Por tanda de 5, al menos 3 en este formato.**
   **Marcas reales: como mucho 3 de los ~10 reels de la noche** (Juan, 04-11: "tampoco quiero que
   todos los videos sean hablando de marcas"; la tanda del 04-11 tuvo 14 de 25 con una marca). Antes de
   elegir, contá en "Hechos" cuántos reels de la noche ya nombran una empresa. El resto, sin marcas:
   "¿Por qué…?" de situaciones de todos los días que nadie se preguntó ("¿por qué el súper te
   pregunta si tenés la tarjeta?", "¿por qué el mecánico te avisa del service?"), el día a día del
   dueño (el sábado al mediodía, el cierre a las 23:00, el cuaderno de pedidos), humor que un dueño
   reconoce y le manda a otro ("¿abren hoy?" con el horario pegado en la puerta), una opinión firme
   pero respetuosa, o un negocio uruguayo genérico e inventado (la rotisería, la ferretería) contado
   como historia. Mismo 3D y misma vara (8b y 8c).
   - **Visual (en 3D real, punto 8b):** UN objeto grande protagonista por escena (la mitad de la pantalla o más), relleno
     con color y volumen (sombreado, luz, sombra en el piso), de marca (navy, verde `#5ce611`,
     crema, blanco; rojo apagado solo para el problema). El objeto **se transforma** en el siguiente
     (tarjeta → ticket → calendario → ficha del cliente), con push-ins de cámara, en vez de cortar.
     Etiquetas chicas con línea guía, contadores, sliders, tildes. Subtítulos arriba al centro, 1 a 3
     palabras, ~86 px, la palabra clave en un recuadro verde tipo selección.
   - **Dos series:**
     a. **"¿Por qué…?"**: una curiosidad de negocio que todos vieron y nadie se preguntó ("¿Por qué
        el súper te pregunta si tenés la tarjeta?", "¿Por qué la
        app de delivery te muestra dónde está el repartidor?") y la respuesta es una lección que se
        aplica a una pyme.
     b. **"Caso de éxito"** (Juan, 03-11: "un caso de éxito de una empresa exitosa conocida, de cómo
        hizo para pasar de esto a lo otro, y que nosotros lo podemos implementar"): cómo una empresa
        conocida pasó de un problema a una solución, contado como antes → qué hizo → después, y el
        giro "lo mismo, a tu escala, lo hacemos nosotros". Ej.: Domino's y el seguimiento del pedido
        (pasar de "¿dónde está mi pizza?" a ver cada paso), Starbucks y pedir desde la app, Zara y
        reponer según lo que se vende, Amazon y "los que compraron esto también compraron".
        La marca se NOMBRA, pero no se dibuja su logo, su tipografía ni sus colores: objetos
        genéricos (una caja de pizza, un vaso de café). Siempre en positivo: es un ejemplo a imitar,
        no se ataca a nadie.
        Ejemplo aprobado de caso de éxito: `reels/netflix-blockbuster` (30 s, 3D real con Three.js
        en `assets/tres.js`): "Blockbuster pudo comprar Netflix por cincuenta millones. Dijo que no.
        Diez años después, quebró. ¿Por qué?…". Desenlace en los primeros 5 s, "¿Por qué?" como
        bisagra, 1-3 s por escena, 1-2 rótulos por escena.
   - **CONTENIDO EDUCATIVO REAL, VERIFICADO (Juan, 03-11: "quiero que sean ejemplos reales, tipo
     contenido educativo real").** Vale para las dos series y para cualquier dato de cualquier reel:
     1. **Antes de escribir el guion, verificá cada afirmación con la herramienta WebSearch**: qué
        hizo la empresa, cuándo (si lo vas a decir) y el porqué. Preferí la fuente de la propia
        empresa (comunicado, sitio oficial, informe anual) y una segunda independiente (prensa
        económica o especializada). Ojo con los mitos que circulan como verdad: si la explicación
        popular no está confirmada (p. ej. "la leche está al fondo para que recorras el súper" es en
        parte mito; también pesa dónde están las cámaras de frío), no la cuentes como hecho.
     2. **Anotá las fuentes** en `reels/<slug>/fuentes.md`: cada afirmación del guion con su link.
        Sin fuente para una afirmación, se saca del guion. Sin fuentes para el tema, se elige otro.
     3. **Cero cifras, años o resultados que no estén en una fuente.** Si la fuente es de la empresa
        ("según Domino's"), decilo así o decilo en general; no lo presentes como dato independiente.
     4. **No exageres para que pique:** "fue de los primeros" solo si una fuente lo respalda; nunca
        "el primero del mundo", "casi quiebra", "triplicó las ventas" sin fuente.
     5. Si no podés usar WebSearch en la corrida (la nube lo bloquea), hacé solo temas que ya tengan
        `fuentes.md` en el repo o "¿Por qué…?" de lógica simple sin datos, y anotalo en la
        notificación.
   - **Más atrapante:** el gancho en el cuadro 0 es una pregunta o una promesa que abre un hueco
     ("¿Por qué…?", "¿Por qué Domino's te muestra en qué paso está tu pizza?"); a la mitad, un
     giro que cambia lo que el que mira creía; algo cambia en pantalla cada 1,5-2,5 s (transformación,
     etiqueta, contador, push-in); frases cortas; nada de introducción. Cierre: la videollamada (punto 8).

8. **El cierre de TODOS los reels: la videollamada gratis (Juan, 03-11).** El reel termina
   ofreciendo una videollamada gratis con Scalerics para ver el caso del que mira. Una sola
   acción, siempre la misma, para poder medir cuántos llegan:
   - **En el video** (última escena, ~3 s, tipografía grande de marca): "Videollamada gratis" y
     abajo, grande y en verde, "scalerics.com" (ahí está el botón para agendar, y es el link del
     perfil). La voz lo dice con naturalidad y ligado al tema del reel ("¿Querés ver cómo quedaría
     en tu local? Agendá una videollamada gratis en scalerics.com."). Nada de "¡no te lo pierdas!"
     ni urgencias falsas.
   - **En `descripcion.txt`**, antes de los hashtags, una línea: "Agendá una videollamada gratis
     en scalerics.com (link en el perfil)".
   - Reemplaza al "comentá/etiquetá/mandáselo" como acción principal. Se puede dejar una pregunta
     para comentar ANTES, si suma, pero la última acción es la videollamada.

7. **Más fuerza visual (Juan, 03-11, revisando la tanda del 03-11: "dale perfecto arreglá eso").**
   La tanda del 03-11 estuvo bien en contenido y marca, pero en el celular se ve floja. Desde ahora:
   - **Llenar la pantalla.** El dibujo o la interfaz ocupa al menos el 60-70 % del ancho y del alto
     de la zona de dibujo (y 580-1330), nada de un dibujito chico en el medio de un fondo negro. Si
     una escena tiene un solo objeto, que sea GRANDE; si tiene dos, que se repartan la pantalla.
   - **El primer cuadro es la portada en movimiento.** En el segundo 0 ya se ve el gancho entero en
     letras grandes (Lexend 800-900, 110-150 px, la palabra clave en verde) y el dibujo principal,
     no una frase cortada en chiquito. Los subtítulos karaoke arrancan recién después.
   - **Pensá en la compresión de Instagram** (Juan, 03-11: "fijate la calidad con la que sube los
     videos @resultaaquee"): Instagram recomprime todo, y lo que peor sobrevive son los fondos
     oscuros con degradés y brillos suaves (salen bandas y bloques) y las líneas finas (se
     ablandan). Preferí fondos lisos o con poco degradé, colores planos y llenos, y bordes
     marcados. El render final se re-codifica en alta calidad (paso 10, crf 16, hasta 14 Mbps):
     no lo cambies a `-c:v copy`.
   - **Trazos más gruesos.** Líneas de 6-8 px (no 3-4) y textos de interfaz de 28 px para arriba:
     tiene que leerse en un celular sin agrandar.
   - **Que no sean todos iguales en el feed.** Cada reel de la tanda con un fondo distinto dentro de
     la marca, rotando: navy oscuro `#0b1220` (el de siempre), navy claro `#16243d`, crema
     `#efeee5` con líneas navy y verde, verde de marca `#5ce611` de fondo con líneas navy (solo para
     escenas cortas o el cierre), y pantalla de celular a pantalla completa. Y alterná el recurso
     principal: dibujos de líneas, interfaz recreada, tipografía gigante. Anotá el fondo en el
     corchete de "Hechos" para que la próxima tanda no repita la misma combinación.
   - Ejemplos que ya andan así: `reels/te-buscaron` (todo en el celular, interfaz grande) y
     `reels/las-resenas` (tipografía gigante con ritmo). Mirá también `reels/dos-cafeterias` como
     ejemplo de lo que hay que AGRANDAR: buena historia, dibujos demasiado chicos.


8b. **3D REAL EN TODOS LOS REELS desde el 04-11** (Juan: "quiero que se vea como ellos real 3D",
   por @resultaaquee; y al ver la tanda del 04-11, toda en dibujo plano: "lo de 3D no lo habías
   implementado ya? REAL 3D"). El dibujo plano en SVG/CSS ya no va como recurso principal.
   - **Base: `reels/abren-hoy`** (el ejemplar, punto 8c; personajes en `assets/personajes.js`). Para cámara que viaja entre objetos, mirá también `reels/caso-pedidosya`. Copiá su `assets/tres.js`, `assets/vendor/three/`
     (Three.js r170 local, RoundedBoxGeometry, TextGeometry, Lexend 800 en `lexend800.js`), el
     `#capa3d` con `<canvas id="tres">` de su `index.html` y el `buildReady["tres"]`, y cómo
     `armar.mjs` escribe `assets/tiempos3d.js` (inicios de escena y de cada palabra). Leé el
     archivo entero antes de escribir el tuyo.
   - **Cómo es:** UNA escena Three.js para todo el reel, debajo de las escenas HTML. `renderAt(t)`
     es una función pura del tiempo del timeline: nada de `requestAnimationFrame`, `Date.now()`
     ni azar sin semilla. Los objetos protagonistas son 3D de verdad (RoundedBox, extrusiones,
     TextGeometry para números y años), con material físico, luz principal + contraluz + entorno
     PMREM, sombra suave en el piso, y la cámara se mueve (push-in, órbita corta, travelling de
     un objeto al siguiente). Un objeto se transforma o la cámara viaja al siguiente en vez de
     cortar. Las escenas HTML quedan SOLO como capa plana de arriba: gancho en grande,
     subtítulos, 1-2 rótulos con línea guía, sellos, la tarjeta de cierre.
   - Colores de marca en los materiales (navy, verde `#5ce611`, crema, rojo apagado solo para el
     problema). Marcas reales: se nombran en texto, nunca su logo, tipografía ni colores.
   - **Mirá los cuadros** (`snapshot`) de cada escena: que el objeto llene la pantalla, que no se
     corte en el borde, que no haya pantallas lisas sin objeto (en netflix-blockbuster v1 la
     cámara entraba a la TV y quedaba medio segundo de azul liso) y que los números 3D no pisen
     otros objetos.
   - **Render en la nube sin placa de video:** WebGL corre por software (SwiftShader) y es más
     lento. Anotá en el reporte cuánto tardó cada render. Si WebGL no arranca (canvas en negro o
     error de contexto en `check`/`snapshot`), ese reel va en el estilo plano del punto 7 y lo
     anotás en "Hechos" con "(sin 3D: <motivo>)"; no frenes la tanda por eso.


8c. **EL EJEMPLAR: `reels/abren-hoy-completo`** (Juan, 05-11: "quiero que todos los videos sean de
   esta calidad o mejor"; y sobre cuál es la referencia: "pedidos ya no, abren hoy como ejemplar").
   Es la vara MÍNIMA para cualquier reel, de cualquier línea, explicadores incluidos: personajes 3D
   expresivos, planos y cortes pensados (general, contraplano, primer plano, push-in), timing (pausa
   antes del remate), sonido real, nada cortado ni vacío. Si un reel no se ve al menos así, no se
   entrega. Antes de empezar, mirá su render (rama `reel/abren-hoy-completo`) y leé `SPEC.md`,
   `tres.js`, `gen.mjs`, `armar.mjs` y `assets/personajes.js` de `reels/abren-hoy` y
   `reels/abren-hoy-completo`. `reels/caso-pedidosya` queda solo como referencia técnica de cámara
   continua y de explicador con datos; no es el ejemplar. Lo que vale para todos:
   - **Cámara continua.** Una curva (Catmull-Rom) que viaja de objeto en objeto: grúa, zambullida,
     órbita, push-in. Casi sin cortes secos. En las transiciones grandes SIEMPRE hay un objeto
     protagonista grande en cuadro (el celular de la ciudad crece con la distancia hasta que el mapa
     ya se lee): nunca la escena chiquita en el medio ni la pantalla lisa.
   - **Objetos específicos y reconocibles.** No "una hamburguesa" cuando es un chivito: sus capas
     (churrasco, jamón, muzzarella que gotea, panceta, huevo con la yema de frente, palillo con
     aceituna). Preguntate "¿alguien lo confunde con otra cosa?". Lo local (Montevideo low-poly con
     rambla, chivito) pega más que lo genérico.
   - **Cada objeto entra grande** (llenando el ancho, con pop) y **no se repite igual**: si un
     objeto vuelve, hace algo distinto (el auricular que se cae y rebota, el teléfono que se inclina).
   - **Años y números 3D arriba y limpios**, sin pisar objetos; el objeto va debajo.
   - **Un solo objeto por escena en las bisagras** ("¿Por qué?", "¿La lección?"): un "?" 3D verde
     grande y centrado, título dentro del 80 % seguro.
   - **El cierre se conecta con la historia (callback).** Juan, 04-11: "es como medio random la
     conclusión con el video". La lección retoma el objeto o el problema del caso ("te pasa lo
     mismo que con aquel chivito": vuelve el teléfono, el chat desordenado, el pedido equivocado) y
     el producto lo resuelve en pantalla (elige ✓, paga ✓, el pedido vuela al local y el local se
     prende). Nunca un salto genérico a "tu tienda online" sin puente.
   - **Tarjeta de cierre de 2,5-3 s**, que arranca sobre "videollamada".
   - **Sonido de verdad.** SFX en cada acción visible (whoosh en la cámara, pop en cada objeto,
     ring, el motor de la moto). Si hace falta un sonido que no está en `assets/sfx`, uno real con
     licencia CC0 (anotá autor, sitio y licencia en `fuentes.md`), nunca sintetizado con ffmpeg.
     Techo por efecto de -31 LUFS (`TECHO` en su `armar.mjs`) y voz siempre al menos 6 LU por
     encima de música + SFX mientras habla: medilo por tramos de 0,5 s con ffmpeg (ebur128/astats).
     Final en -14 LUFS, pico -1,5 dBFS, sin clipping.
   - **Revisión de director de arte, no un vistazo.** `snapshot` cada 0,5 s del render final y
     mirá cuadro por cuadro: algo cortado en el borde, pisado, chico, vacío, texto que no se lee,
     subtítulo gris o mal cortado, un objeto que tiembla o atraviesa otro. Corregí y volvé a mirar;
     **mínimo dos pasadas completas**, hasta que una pasada no encuentre nada. Anotá en el reporte qué
     corregiste en cada pasada.
   - **Portada desde un cuadro limpio**: renderizá el fondo sin gancho, subtítulos ni logo (como
     hicieron abren-hoy y caso-pedidosya), y el texto de la portada encima. Nada del texto del video asomando tenue.
   - Si un reel no llega a esta vara en el tiempo de la corrida, es mejor entregar menos reels
     buenos que muchos flojos: terminá los que estén a la altura y dejá el resto en "En curso" con
     una nota de qué falta.


8d. **LÍNEA "PARA MANDAR": 3 de los ~10 reels de cada noche** (Juan, 05-11, al ver `reels/abren-hoy`:
   "jajajaja muy bueno"). Los explicadores se GUARDAN; estos se COMPARTEN: un dueño se lo manda a otro
   con "jaja este sos vos". Son los que traen alcance de dueños de comercio (y no de chicos); el
   perfil con los explicadores es el que después convence.
   - **Base: `reels/abren-hoy`**, `reels/abren-hoy-2` y `reels/abren-hoy-completo`. Personajes 3D
     recurrentes en `reels/abren-hoy/assets/personajes.js`: Rubén (`ELENCO.ruben`, el dueño de la
     distribuidora; `ELENCO.almacenero` es el Rubén viejo y ya NO se usa), Graciela la clienta, Nico
     el vendedor, Sofi de Scalerics. Usá SIEMPRE estos (se pueden sumar nuevos al módulo, con el
     mismo estilo): que la gente los reconozca y espere el próximo.
   - **RUBÉN ES LA ESTRELLA, PERO YA NO ES ALMACENERO** (Juan, 05-11: "amo el personaje de Rubén";
     13-11: "tiene que dejar de ser un almacenero de barrio [...] no es nuestro público objetivo;
     puede seguir teniendo la personalidad de Rubén pero más picante"). Desde el 13-11 Rubén es
     **dueño de una distribuidora mayorista**: unos 15 empleados, depósito con estanterías y
     pallets, su oficina vidriada arriba del depósito, vendedores en la calle, clientes que son
     otros comercios, la lista de precios en Excel, el contador, el banco. Misma cara, bigote y
     panza; camisa navy de manga larga arremangada, sin delantal. Mismo Rubén por dentro: voz Gemini
     Algenib (grave, cansado, uruguayo) y el mate en el escritorio. El almacén, el mostrador de
     barrio, la libreta del fiado y las vecinas quedan afuera: traían alcance, pero no clientes.
   - **Más picante.** Ya no es el almacenero resignado: es el dueño que dice en voz alta lo que
     todos los dueños piensan y no se animan a decir. Sarcasmo seco, ironía filosa, remates con
     mala leche contra las SITUACIONES (el cliente que paga a 90 días y pide descuento, el vendedor
     que "ya lo cargo", la reunión que podía ser un mail, el proveedor, el banco, la DGI, el sobrino
     que "sabe de computadoras"). Nunca contra el que mira (sigue valiendo el punto 4 de arriba): el
     dueño que lo ve tiene que pensar "es exactamente así" y mandárselo a otro dueño.
   - Cada noche, **varios reels con Rubén**: protagonista en al menos 2 de los 3 "para mandar", y
     además puede aparecer en los explicadores como el dueño que se hace la pregunta o que prueba la
     solución en su empresa. Variá las situaciones y los compañeros (Graciela, Nico el vendedor, Sofi
     de Scalerics) para que no sea siempre el mismo chiste.
   - **10-16 s, una sola situación** que todo comerciante vivió, con timing de comedia: arranque ya en
     situación (cuadro 0 = la escena), una pausa antes del remate, remate fuerte, y si hay, un
     "remate del remate" (el contador que pasa a 48). Se entiende **sin sonido** (burbujas y carteles
     grandes); con sonido es mejor (ambiente, pops, golpe, música que se corta seca).
   - **No es una lección ni un aviso.** Nada de "¿La lección?" ni desenlace primero (eso es de los
     explicadores). El producto aparece SOLO en la última línea chica ("Un agente de IA contesta esto
     por vos · scalerics.com", ~1,5 s) y en `descripcion.txt`, que sí explica el servicio en 1-2
     líneas + la línea de videollamada. Acá NO va la tarjeta de videollamada del punto 8.
   - Voz: ninguna o una sola línea de un personaje, con su voz de siempre (Rubén = Gemini Algenib,
     grave y cansado). Nunca Orus narrando.
   - **Formato completo (el preferido, Juan 05-11):** problema + cartel + solución en UN reel de ~30 s,
     como `reels/abren-hoy-completo`: la parte 1 termina en el remate, entra un cartel estilo "time card"
     de dibujito ("Un agente de IA más tarde…", narrador caricaturesco con voz Gemini Rasalgethi,
     fondo verde de marca con manchas y burbujas, letras que rebotan) y la parte 2 muestra lo mismo
     resuelto en chiste (el celular contesta solo mientras Rubén toma mate; el contador de 48 pasa a 0).
     El cartel NUNCA dice "Scalerics" (Juan: "algo que suene menos publicidad"): nombra la solución
     ("Un agente de IA más tarde…", "Una tienda online más tarde…", "Un sistema más tarde…").
     Nada de Bob Esponja (ni su tipografía, ni sus fondos, ni su audio): es el meme hecho de cero.
     También vale la parte 1 sola (14 s, solo el problema) para alternar y medir cuál se comparte más.
   - Situaciones para arrancar, todas de la distribuidora (inventá más): el presupuesto que mandaste
     en el día y el cliente desaparece; "pasame la lista de precios actualizada" por quinta vez en la
     semana; el vendedor que tomó el pedido por WhatsApp y nunca lo cargó; el Excel dice 40 y en el
     depósito hay 3; "¿cuánto vendimos este mes?" y nadie sabe; el cliente que paga a 90 días y pide
     descuento por pronto pago; el vendedor que se va y se lleva la cartera de clientes en su celular;
     el contador pidiendo los números el último día; doce mails para confirmar un pedido; el cliente
     grande que dejó de comprar hace tres meses y nadie se dio cuenta. Las de antes ("¿abren hoy?",
     "¿me lo guardás?", el que llega 19:59) eran de almacén: ya no van.
   - Misma vara (8b 3D real, 8c revisión) y mismo equipo por reel. El revisor de "guion y datos"
     acá se pregunta: **¿un dueño se lo mandaría a otro? ¿el remate pega?** Si la respuesta es
     "más o menos", se reescribe el chiste antes de construir.
   - Marcas reales: ninguna (chat genérico, mate y termo genéricos).

**Publicación:** Juan no aprueba a mano (02-11: "no esperes a que yo te los apruebe, nos
olvidamos"). El publicador (`herramientas/publicar.mjs`) toma primero la cola de aprobados y, si
está vacía, el reel más nuevo que no se publicó ni se descartó. O sea: lo que sube la rutina sale
publicado. Por eso cada reel tiene que estar listo para salir: revisalo vos como si fueras Juan.

Ejemplos aprobados por Juan (mirarlos antes de hacer uno nuevo):
- **LO QUE MÁS LE GUSTÓ (28-10, "me encantaron", "muy buenos", "pa me encantó"): polémicos de
  verdad, con personajes, referencias y edición cargada.** Copiá el NIVEL de estos:
  - `reels/vagos`: "Los comerciantes uruguayos son unos vagos." (gancho que ofende al que mira) y
    GIRO a favor del dueño ("no es ser vago: es estar solo"). Tipografía gigante negro/amarillo/rojo.
  - `reels/almacen`: CONFESIÓN de un vecino: "Dejé de comprar en el almacén del barrio. El de
    Rubén." Papel y collage, letra manuscrita (Caveat). Cierre: "Mandáselo a tu almacenero."
  - `reels/ojala-te-fundas`: MONÓLOGO DEL VILLANO (la competencia) con voz grave (Gemini Algenib)
    desde una guarida de monitores de vigilancia; corte a la luz cuando entra el narrador.
    Cierre: "Etiquetá a tu competencia. Que se entere."
  - `reels/el-golpe`: un PILLO explica en PASOS cómo te va a robar los clientes, como en una
    película de atracos, lleno de REFERENCIAS (La Casa de Papel, Heisenberg, "¿qué mirás, bobo?",
    la culpa al dólar, "no hay paso cinco"). Plano de atraco azul. Dos voces (Fenrir + Orus).
  - `reels/el-juicio`: PROGRAMA DE JUICIOS DE TV (estilo Caso Cerrado, personajes inventados):
    la clienta demanda a tu local, el dueño se defiende con "una tarjetita de cartón", abucheo,
    CULPABLE, "¡caso cerrado!", "o apelá". Cuatro voces (Kore, Leda, Charon, Orus).
  - También le gustaron: `reels/infiel` (telenovela: "tu cliente te está siendo infiel"),
    `reels/negocio-zombi`, `reels/tu-jarvis`.
- Estilo de líneas sobrio (el viejo, máximo 1 por tanda o ninguno): `reels/puntos-que-vuelven`,
  `reels/el-de-enfrente`, `reels/clientes-fantasma`.
- Todos los cargados cambian su `armar.mjs` local (fondo, color de acento de los subtítulos y la
  capa `compositions/ambiente.html`): copiá esa forma de hacerlo.

## Lo de antes (28-10), que vale solo si no choca con "LO PRIMERO": polémico, con personajes, y que no sean todos iguales

Juan, 28-10: los 25 reels de la primera noche salieron "todos iguales, hablando de lo mismo y mismo
formato". Después pidió, una y otra vez, **"mucho más polémico"**, "bien viral", "gancho fuerte",
"tipo pillo, con referencias". Lo que le encanta:
1. **Un gancho de UNA frase que pica** en el primer segundo: ofende, acusa, da culpa o da
   morbo ("son unos vagos", "ojalá te fundas", "te voy a robar los clientes", "tu cliente te está
   siendo infiel", "dejé de comprar en el almacén"). Hablale al dueño en la cara.
2. **Un PERSONAJE que habla** (no un narrador que explica): el villano de enfrente, el pillo, la
   jueza, la clienta indignada, el vecino que confiesa, el asistente de IA. Con su voz propia de
   Gemini, y nuestro narrador (Orus) solo al final, cuando entra Scalerics.
3. **Un formato reconocible de la cultura popular** que el que mira ya conoce: película de
   atracos, programa de juicios, telenovela, monólogo de villano, confesión, stream o podcast,
   documental de crímenes, reality, noticiero de último momento, partido con relator, entrevista
   de trabajo, cita a ciegas, sesión de terapia, examen, subasta, el "roast".
4. **Referencias** (series, películas, fútbol, memes, cosas uruguayas: el dólar, el "pasá el
   lunes", el almacén, la feria) **solo
   nombradas**: nunca logos, caras, música ni imágenes de la obra; personajes dibujados genéricos.
5. **Un GIRO** a la mitad (el dueño no es vago: está solo; el súper no es mejor: le hace caso) y
   **un cierre que da para comentar o compartir**: "¿culpable o inocente?", "etiquetá a tu
   competencia", "mandáselo al que dice...", "te leemos en los comentarios".
6. **Humor**: lo polémico funciona porque es gracioso, no porque es agresivo.

Y además, dentro de cada tanda, cada reel distinto en **formato**, **estilo visual** y **cierre**, y
distinto de los de las últimas dos noches (mirá "Hechos" en `ideas.md`, que anota formato y estilo).

**Formatos de guion** (cada uno a lo sumo 1 vez por tanda; preferí los de personaje):
- P. **Personaje de la cultura popular** (EL PREFERIDO): un formato de TV, cine o internet con
  personajes que hablan (ver la lista del punto 3). Como `el-juicio`, `el-golpe`,
  `ojala-te-fundas`, `infiel`. Puede haber hasta 2 de este tipo por tanda si los formatos de
  cultura popular son distintos.
- A. **Polémica con giro**: un gancho que ofende al que mira y un giro que lo defiende, como
  `vagos`. SIN el "no es X, ni Y, ni Z" (ver abajo).
- B. **Diálogo** de dos o más voces: un cliente que escribe y un comercio que no contesta, el
  dueño contra su conciencia, un asistente que habla (como `tu-jarvis`).
- C. **Lista en pasos**: "Cómo te robo los clientes en 4 pasos", con números gigantes de capítulo,
  como `el-golpe`.
- D. **Confesión o historia de un cliente** con nombre ("el de Rubén", "Lucía"), como `almacen`.
- E. **Pregunta al que mira**: se muestran dos locales, se deja pensar y se revela; pide votar.
- G. **Simulación de pantalla**: la interfaz contando la historia (HUD, celular a pantalla completa).
- H. **Fecha del calendario**: si hay una fecha cerca (Halloween, Día de la Madre, Black Friday,
  Navidad, vacaciones de julio), con doble sentido, como `clientes-fantasma` o `negocio-zombi`.

**Varias voces** (cómo se hizo en `el-golpe` y `el-juicio`): un .txt por parlamento en
`reels/<slug>/partes/`, cada uno con su voz y su tono
(`node ../../herramientas/voz.mjs partes/01.txt partes/01.wav --voz Kore --tono "..."`; voces que
anduvieron: Orus narrador, Kore jueza o asistente, Leda clienta joven, Charon dueño cansado, Fenrir
pillo canchero, Algenib villano grave). Recortá silencios con ffmpeg `silenceremove`, pegalos con
0.35-0.6 s de silencio entre parlamentos (1 s si hay una reacción del público), y armá `guion.txt`
con todos los parlamentos en orden. Los tiempos por palabra sacalos con `tiempos.mjs`; con varias
voces suelen desfasarse: verificalos y, si hace falta, armá `palabras.json` a mano con los tiempos
que oíste. Si una palabra clave sale mal pronunciada ("bobo" sonaba "vos"), regenerá SOLO esa
frase y pegala en su lugar con ffmpeg.

**Speech-to-Text se paga por segundo** (Gonzalo, 15-12-2026: del 1 al 15-12 la rutina hizo 7.707
llamadas, 345 min, casi todas tomas cortas medidas más de una vez). Si generás varias tomas por
parlamento: **cada toma se mide una sola vez** (`medir-tomas.sh` deja el "oyó:" en
`partes/rec/medidas.tsv`) y de ahí en adelante se lee ese archivo. Los revisores y las rondas de
corrección no vuelven a correr `tiempos.mjs` sobre tomas ya medidas: leen `medidas.tsv` y los
`pal-*.json`. `tiempos.mjs` guarda cada respuesta por el hash del audio y no vuelve a cobrar el mismo
audio, pero una toma regenerada es audio nuevo y se cobra entera.
**No midas con Speech-to-Text variantes de una toma** (tempos con `atempo`, recortes, pruebas en
`partes/tmp/`): con la toma original ya medida, la variante dice lo mismo; elegí por duración.
Del 15 al 17-12, ~1.300 de ~1.640 llamadas no fueron tomas medidas una vez (lo más probable,
estas pruebas). **Tope por reel:** `tiempos.mjs`
anota cada tramo en `reels/<slug>/stt-uso.tsv` (va a git con el reel) y corta en 300 s cobrados
por reel (medir una vez todas las tomas cuesta 18 a 214 s). Si corta, imprime "oyó: (SIN
MEDIR...)" y sale con código 3: elegí con lo ya medido. Subirlo (`STT_TOPE_SEG=<segundos>`) solo
si de verdad falta medir algo, y anotá por qué en `NOTAS-constructor.md`.

**Estilos visuales** (no repetir en la misma tanda; cada uno con paleta propia de 3 a 6 colores en
el SPEC, fondo en `armar.mjs` y `compositions/ambiente.html`): tipografía gigante; papel y
collage; guarida con monitores de vigilancia; plano de atraco; estudio de TV; telenovela con
polaroids; HUD holográfico; paleta temática con ambiente (zombi); celular a pantalla completa; y
los que pida el formato (noticiero con zócalos, transmisión de fútbol con marcador, documental de
crímenes con expedientes, reality con confesionario, VHS, cómic con viñetas, videojuego retro...).
Líneas crema clásico: máximo 1 por tanda (mejor ninguno).

**Muletillas PROHIBIDAS** (Juan, 28-10: "cansa siempre lo de no es la crisis, siempre lo mismo"):
- Descartar explicaciones en fila: "No es la crisis. Ni el barrio. Ni la competencia.", "No es
  suerte, ni el local, ni la plata" y cualquier variante. En ningún formato.
- "No es suerte / no es caro: es tener un sistema" y "es tener un sistema" en general.
- Cerrar siempre con "Comentá PALABRA y te contamos cómo": variar, siempre con una sola acción
  clara que invite a comentar o compartir.
- Repetir una idea ya hecha: antes de elegir, leé TODOS los ganchos de "Hechos".
- El cierre con la lista de productos ("bot que contesta, puntos que retienen, web que te pone en
  el mapa"): cansa y ya se usó en varios. Cada reel vende UNA cosa (casi siempre el agente de IA)
  y la nombra una vez.
- Decir "bot" o "chatbot": es "agente de IA".
- El "solo efectivo", el posnet que no anda o cualquier problema de cobrar con tarjeta (Juan,
  29-10: "ningún negocio hoy en día cobra solo efectivo"): queda viejo y no es creíble. Los
  dolores que sí van: no contestar, dejar en visto, horarios, no aparecer en Google, no tener tienda.

## El estilo de base (cuando toca el clásico)

- Fondo navy casi negro con brillo verde suave; ilustraciones de líneas crema `#efeee5` que se
  dibujan solas; un solo acento verde `#5ce611`; subtítulos karaoke arriba a la izquierda
  (Lexend 600); una etiqueta mono verde y espaciada debajo del dibujo; logo de Scalerics abajo.
  Todo eso ya lo arman `molde/armar.mjs` y `molde/SPEC-base.md`. En los otros estilos, el SPEC del
  reel dice qué cambia y manda sobre SPEC-base.
- Siempre: nada de emojis ni fotos; nada de rayas largas (—) en textos visibles: usar ":" o "·".
- Voz: Gemini TTS, voz Orus, acento uruguayo (`herramientas/voz.mjs`); otras voces de Gemini para
  diálogos. Juan rechazó edge-tts y las voces Chirp de Google ("horribles").

## El guion (lo más importante)

Público: dueños de comercios de Uruguay **a los que les va bien o regular y quieren crecer**. NO
apuntar a los que se están fundiendo (no tienen plata y no compran: decisión de Juan, 27-10).

Lo que se vende (no prometer nada fuera de esto):
- **Agentes de IA (EL FOCO, pedido de Juan 28-10: "más que de bots, que sean de agentes de IA")**:
  un agente que trabaja para el comercio como un empleado más, sin horario: atiende por WhatsApp
  (e Instagram) al instante y a cualquier hora con tus precios, stock y horarios, agenda turnos,
  toma pedidos y reservas, hace el seguimiento del cliente que preguntó y no compró, le escribe al
  que dejó de venir, y te pasa la conversación cuando es para vos. Se habla de **"agente de IA"**,
  "tu empleado de IA", "un agente que atiende por vos": NUNCA "bot" ni "chatbot" (suena a
  respuesta automática barata). Ángulos que dan juego: el agente como personaje (habla, tiene
  personalidad, como `tu-jarvis`), el agente en una entrevista de trabajo, el agente que trabaja
  a las 3 de la mañana mientras el dueño duerme, el agente contra el empleado que deja en visto.
- Scalerics Puntos: el cliente suma con cada compra, lleva la tarjeta en el celular, canjea
  premios; si deja de venir le llega un aviso; el dueño ve quiénes son y cada cuánto vienen.
- Tienda online: vende sola, con envíos (DAC, Correo, PedidosYa) y Mercado Pago.
- Sitio web: rápido en el celular, con horarios, ubicación y botón a WhatsApp o a la tienda.
- **Automatizaciones** (pedido de Juan 29-10: "que cubra más temas"): sacarle al dueño las tareas
  repetidas que hace a mano: pasar pedidos de WhatsApp a una planilla, avisar que un pedido está
  listo, recordar turnos y pagos, actualizar el stock en la tienda cuando vende en el local,
  mandar el reporte del día al celular. Ángulos: el dueño que trabaja de "copiar y pegar", la
  planilla de Excel que manda en el local, las tres horas por noche haciendo lo mismo.
- **Sistemas a medida**: el programa de gestión hecho para cómo trabaja ese negocio (stock,
  pedidos, proveedores, caja, varios locales), en vez del cuaderno, el Excel o un sistema
  enlatado que no se adapta. Ángulos: el cuaderno que nadie más entiende, "eso lo sabe solo Marta",
  el sistema que te obliga a trabajar como él quiere.
- **CRM**: saber quiénes son tus clientes, qué te compraron, a quién le prometiste algo y a quién
  hay que volver a escribirle; el seguimiento de cada venta en un solo lugar en vez de en la
  cabeza, en post-its o en cinco chats. Ángulos: el cliente que te pidió presupuesto y nunca
  llamaste, "¿quién era este?", la venta que se perdió en el chat.

Reglas: voseo uruguayo; Scalerics habla en plural ("hacemos", "te contamos"); **60-90 palabras
(con Orus son ~25-35 s)**. Juan, 03-11, sobre un caso de éxito de 62 s: "muy largo y no muy
atrapante"; la versión de 30 s "me gustó más". Con diálogos y personajes, hasta ~120 palabras
y ~45 s. **El desenlace va primero** (la consecuencia en la primera frase, la explicación
después), nunca una cronología de años en fila: un año o dos, si suman; frases cortas;
sin cifras ni estadísticas inventadas; con gancho pero SIN agresividad (02-11: nada de pinchar al
dueño en la cara; tratarlo como a un colega), con humor y con un giro que lo deja bien parado: nunca insultos de verdad,
nada sobre personas reales con nombre propio, ni marcas reales atacadas. Cada reel lleva `reels/<slug>/descripcion.txt`: la descripción para
Instagram/TikTok (gancho, 2-3 líneas, la acción del cierre y 5-6 hashtags), que usa el publicador.

## Cuántos por corrida: hasta 2 reels, con un equipo entero para cada uno (tope: 4 por día)

**PRIMERO TERMINAR, DESPUÉS EMPEZAR (regla desde el 06-11).** La noche del 05 al 06-11 las corridas se
pisaron: cada una retomó o reservó 2 reels nuevos mientras la anterior seguía trabajando, el límite de
uso del plan se agotó a mitad de camino y **no se terminó ninguno** (8 reels a medias en sus ramas,
0 mp4). Por eso, antes que nada:
1. **Una sola corrida trabajando a la vez.** Al arrancar, mirá en `ideas.md` la línea
   `<!-- corrida-activa: AAAA-MM-DDTHH:MM -->` (justo debajo de "## En curso"). Si tiene menos de
   100 minutos, otra corrida está trabajando: terminá ya sin hacer nada (respondé "otra corrida
   activa"). Si no está o es más vieja, escribí la tuya con la hora UTC actual, commit y push a main,
   y al terminar borrala (commit y push).
2. **Mientras haya reels En curso, no se reserva ninguno nuevo.** Tomá el que esté más avanzado
   (mirá el último commit "wip:" de su rama `reel/<slug>`) y llevalo hasta el final: render, QA y
   entrega. Si sobra tiempo, el siguiente más avanzado. Recién con "En curso" vacío se eligen temas
   nuevos.
3. **Guardá el avance seguido** en la rama `reel/<slug>` (commit "wip: <slug> (<en qué paso
   quedó>)" después de cada etapa: guion, voz, escenas, cada ronda de QA), para que si el límite de
   uso corta la corrida, la próxima siga desde ahí y no desde cero.

**Tope desde el 18-11 (Juan): 4 reels terminados por día, ni uno más** (reemplaza la meta de "al
menos 5" del 17-11, que gastaba demasiados tokens). Desde el 17-11 los reels los hace una sola rutina
(la de contacto@); la de Juan está apagada. Al arrancar ya contaste los de hoy (sección "LO PRIMERO"
al principio de este archivo). Con eso:
- Trabajá **solo los que faltan para llegar a 4**: si hoy van 3, hacé 1 (el más avanzado de En curso,
  o uno nuevo si En curso está vacío), aunque haya otro En curso; si van 2 o menos, hasta 2.
- **No reserves temas nuevos para adelantar el día siguiente** ni empieces un reel que no vas a
  entregar hoy. Al entregar los de tu corrida, cerrá: borrá `corrida-activa` y terminá. No encadenes
  otro reel aunque sobre uso.
- El tope no cambia el esfuerzo por reel: el mismo equipo completo de abajo (guion, construcción, 3
  revisores independientes, hasta 3 rondas) y la vara de 8c. Si el uso no da, mejor 3 sin un bug que
  4 con errores.

Cada corrida hace **hasta 2 reels** a la vara de `reels/abren-hoy-completo` (punto 8c), **con el mismo esfuerzo
que antes iba a 5**. Juan, 04-11: "mejor calidad que cantidad"; y enseguida: "menos agentes no va a ser
mejor calidad: la idea es que use la misma cantidad de muchísimo esfuerzo que usaba para hacer 25
videos, pero para hacer menos". O sea: **no ahorres agentes ni pasadas**, repartilos en menos reels.
Con el tope salen 4 por día. Las reglas que dicen "por tanda de 5" se cuentan **por
noche**: mirá en "Hechos" lo que ya hicieron las corridas anteriores de la misma noche. Vos sos el
coordinador, y cada reel pasa por un equipo, no por un solo subagente:

1. Elegí los 2 temas (paso 1) distintos entre sí, **cada uno con un formato y un estilo distintos** (ver "La regla número uno"), y reservalos los 2 juntos en `ideas.md`, en un
   solo commit y push a `main`. **Productos** (Juan, 29-10: "que cubra más temas: automatizaciones,
   sistemas, CRM"): por tanda de 5, **como mucho 1 de agentes de IA**, y el resto
   repartido entre automatizaciones, sistema a medida, CRM, tienda online o sitio web, Puntos y
   consejos de gestión para pymes (ver "LO PRIMERO", 02-11). **Puntos: como mucho 1 por tanda y solo si el reel es de puntos** ("lo de
   los puntos en todos los videos cansa"), en lugar de uno de los otros. Mirá las últimas tandas en
   "Hechos" para no repetir ángulos ni temas.
2. **Guion e investigación (2 subagentes a la vez, uno por reel).** Cada uno verifica los hechos
   con WebSearch (dos fuentes por dato, `fuentes.md`), escribe 3 ganchos distintos y elige el más
   fuerte diciendo por qué, arma el guion (60-90 palabras, desenlace primero, cierre con callback al
   caso, punto 8c) y la lista de objetos 3D por escena. Pasos 1-2 de "El proceso" y el SPEC (paso 5).
3. **Construcción (2 subagentes a la vez, uno por reel).** Con el guion aprobado por vos: voz,
   tiempos, `armar.mjs`, la escena 3D (`tres.js`, puntos 8b y 8c) y las capas HTML, `check` sin
   errores y una primera pasada de snapshots. Pasos 3-9. Sin renderizar ni commitear.
4. **Revisión independiente (6 subagentes a la vez: 3 por reel, ninguno es el que lo construyó).**
   Cada uno arranca de cero, mira el reel y devuelve una lista de defectos con el segundo exacto;
   no arreglan nada, solo informan:
   - **Director de arte (QA visual, sobre el MP4 renderizado, no el preview):** cuadros con ffmpeg
     cada 0,25 s, y cuadro por cuadro (30 fps) alrededor de CADA corte y transición, que es donde
     aparecen los bugs de un instante. Juan, 05-11, sobre un reel que ya había pasado tres revisiones
     del que lo construyó: "hay muchos errores visuales, tiene que quedar perfecto sin ningún bug"; un
     QA independiente encontró 45. Lo que más se escapa, buscalo a propósito:
     geometría que atraviesa personajes (números 3D que nacen dentro de una cabeza, manos o bombilla
     que atraviesan la cara, dedos en la boca); ojos cerrados o párpados como bultos de piel cuando
     el personaje habla; personajes que se ven mal o raros (proporciones, pelo tipo casquete);
     etiquetas con el nombre del personaje equivocado o encima de una cara; carteles que cambian de
     aspecto entre cortes o quedan semitransparentes o vacíos; texto fantasma (subtítulo o tarjeta que
     asoma antes de tiempo); texturas negras o marrones sin contenido (pantallas vacías, burbujas con
     textura de madera); objetos despegados de su soporte al girar; motas o astillas sueltas; pop de
     objetos y saltos de continuidad entre planos (aparece un termo, desaparece la laptop); texto
     blanco sobre fondo claro; texto chico (menos de ~36 px en un 1080x1920 no se lee en el celular);
     algo tocando o cortado por el borde; franjas vacías (la inferior); transiciones que arrancan como
     un agujero negro en una cara; ortografía de burbujas y carteles. Devuelve la lista con el segundo
     y la ruta del cuadro. Un reel con un solo defecto de gravedad alta no se entrega.
   - **Sonido y ritmo:** mide la mezcla por tramos (voz ≥ 6 LU sobre el resto, -14 LUFS, sin
     clipping), SFX que falten en acciones visibles, escenas de más de 3 s, cierre de más de 3 s,
     subtítulos mal cortados o grises, que el "oyó:" coincida con el guion (leelo de
     `partes/rec/medidas.tsv` o del log del constructor: no vuelvas a correr `tiempos.mjs`).
   - **Guion y datos:** cada afirmación contra `fuentes.md`, que el cierre se conecte con la historia
     y no sea "medio random", gancho en el cuadro 0, nada de logos ni colores de marcas, nada que
     compare o se presente como competencia de una empresa real, voseo y plural.
5. **Corrección.** Retomá al constructor de cada reel (SendMessage, conserva su contexto) con la
   lista entera de los 3 revisores. Cuando termine, **otra ronda de revisión** (paso 4) y otra de
   corrección, hasta que el director de arte no encuentre nada o hasta 3 rondas. Si después de 3
   rondas sigue sin llegar a la vara, va a "En curso" con lo que falta, no se publica.
6. **Chrome es de a uno.** La máquina tiene 4 CPU y 15 GB: todo comando que abre Chrome
   (`snapshot`, `check`, `render`) va con candado, y decíselo así a cada subagente:
   `flock /tmp/hyperframes.lock npx --yes hyperframes@0.8.206 snapshot ...`
   (lo mismo para `check`). La voz, los tiempos, las búsquedas y la lectura de código sí pueden ir
   en paralelo.
7. Cuando los 2 pasen la revisión, hacé vos el paso 10 (render, con el mismo candado) y el 11 de cada
   uno, de a uno. Revisor de arte una última vez sobre el render final (no sobre el preview). Si un
   reel no terminó, entregá lo que haya en su rama `reel/<slug>` y dejalo en "En curso" con la nota
   de qué falta: la próxima corrida lo termina antes de arrancar nuevos.
8. La notificación final lista los 2 ganchos, sus ramas y cuántas rondas de revisión llevó cada uno.

## El proceso

Todo desde la raíz del repo salvo donde dice. `<slug>` = nombre corto del reel en kebab-case.

1. **Tema.** Leé `ideas.md`. Elegí uno del banco o uno nuevo que no repita ninguno hecho ni en
   curso. **Reservalo enseguida**: agregalo a "En curso" con la fecha, commit y push a `main`
   (otra corrida puede estar arrancando a la vez). Si el push falla porque cambió `main`, hacé
   pull, revisá que nadie haya tomado el mismo y reintentá.
2. **Proyecto.** `cp -r molde reels/<slug>` y escribí `reels/<slug>/guion.txt` (una frase por
   línea).
3. **Voz.** Desde `reels/<slug>`:
   `node ../../herramientas/voz.mjs guion.txt assets/voice/locucion.wav`
   Si falla por la credencial (no hay `GOOGLE_SA_JSON`), andá al paso "Sin voz" al final.
4. **Tiempos.** `node ../../herramientas/tiempos.mjs assets/voice/locucion.wav guion.txt assets/voice/palabras.json`
   Compará lo que imprime en "oyó:" contra el guion. Si la voz se salteó o cambió frases enteras,
   regenerala (paso 3). Que interpole 3-5 palabras sueltas es normal.
5. **Escenas.** Escribí `reels/<slug>/reel.json` (ver el de `reels/el-de-enfrente`):
   - `escenas`: 10-12, cada una `[id, índice de la palabra donde arranca]`. Cortá al principio
     de una frase; ninguna de menos de ~1.7 s; la última es el CTA.
   - `cortes`: grupos de subtítulos de hasta ~9 palabras, cortando en frase.
   - `acento`: 1-3 palabras fuertes por frase (las que el ojo tiene que agarrar).
   Corré `node armar.mjs` (desde `reels/<slug>`): genera `tiempos.md` con las palabras de cada
   escena en segundos relativos.
6. **SPEC.** `reels/<slug>/SPEC.md` = un encabezado del reel (de qué trata, qué recurso visual
   central tiene) + `molde/SPEC-base.md` + un brief por escena: qué se dibuja y en qué palabra
   cambia cada cosa. Mirá los SPEC de los ejemplos: así de concretos.
7. **Escena modelo.** Escribí vos `compositions/s01-...html` y su `.sfx.json`, copiando la
   estructura de un s01 de los ejemplos (helpers `dibujar()` y `pop()`, etiqueta, salida con
   blur). GSAP local: `<script src="assets/vendor/gsap.min.js"></script>`. Corré `node armar.mjs`
   y `npx --yes hyperframes@0.8.206 snapshot --at <4-5 tiempos> --no-end`, y MIRÁ los PNG.
8. **El resto de las escenas.** Si tenés la herramienta Agent, repartilas entre 3-4 subagentes
   en paralelo (2-3 escenas cada uno), con un prompt como el que se usó en los ejemplos: leer
   SPEC.md, tiempos.md, la escena modelo y un par de escenas de los ejemplos; escribir solo sus
   archivos; verificar con snapshots y check. Si no, hacelas vos en orden.
9. **Revisión.** `node armar.mjs`, `npx --yes hyperframes@0.8.206 check --json` (cero errores) y
   `npx --yes hyperframes@0.8.206 snapshot --at <~20 tiempos repartidos> --no-end`. Mirá las hojas
   de contacto: textos cortados o encimados, dibujos fuera de la zona (y 580-1330), escenas vacías,
   cosas que no tienen que ver con lo que se dice. Corregí y volvé a mirar.
10. **Render.** Desde `reels/<slug>`:
    ```
    npx --yes hyperframes@0.8.206 render --workers 2 -o renders/<slug>.mp4
    ffmpeg -y -i renders/<slug>.mp4 -c:v libx264 -preset slow -crf 16 -tune animation -profile:v high -pix_fmt yuv420p -g 60 -maxrate 14M -bufsize 28M -movflags +faststart -af loudnorm=I=-14:TP=-1.5:LRA=11 -ar 48000 -c:a aac -b:a 192k renders/<slug>-final.mp4
    ```
    Sacá una hoja de cuadros del final (`ffmpeg -i renders/<slug>-final.mp4 -vf "fps=1/3,scale=240:-1,tile=6x3" -frames:v 1 renders/hoja.png`)
    y mirala.
10b. **Portada (obligatoria, pedido de Juan 29-10: "portadas llamativas").** Instagram la usa en
    vez del primer cuadro. Escribí `reels/<slug>/portada.json` y corré, desde la raíz,
    `node herramientas/portada.mjs <slug>` (con el candado de Chrome): arma
    `reels/<slug>/portada.png` con un cuadro del reel de fondo y el gancho en letras gigantes.
    ```
    { "t": 5.6, "chica": "Dos cafeterías.", "grande": "Una sabe quién volvió", "sello": "Dos negocios",
      "acento": "#5ce611", "sello_color": "#5ce611", "zoom": 1.15, "foco": "35%" }
    ```
    - **De marca, para pymes (Juan, 03-11: "está llegando a un público muy infantil")**: acento y
      sello en verde `#5ce611` (rojo apagado solo para marcar el problema), fondo navy, sin
      personajes caricaturescos en primer plano, sin amarillo chillón. El clickbait es de
      curiosidad o de dato ("¿Qué encontraron?", "Una sabe quién volvió"), no de chiste.
      Ejemplos buenos: `reels/dos-cafeterias`, `reels/se-juntan`, `reels/te-buscaron`.
    - **CLICKBAIT** (Juan, 29-10: "miniaturas personalizadas clickbaiteras"), dentro de lo de arriba: el objeto o la escena central con zoom
      como primer plano (`zoom` 1.3-1.9, `foco`/`foco_x` para encuadrarlo arriba del texto), una
      etiqueta que pica en `sello` ("¡No sos vos, Marcelo!", "¿Lo contratás?", "¿Culpable?"), el
      giro en `grande` y, cuando suma, `circulo` {x, y, r} rojo
      sobre la cara u objeto y `flecha` {x, y, rot} roja apuntándolo (x, y = la cola; rot en
      grados, 0 = derecha, positivo baja). Ejemplos: `reels/empleado-del-mes`, `reels/entrevista-de-trabajo`.
      Sin imágenes generadas con IA (gastan el crédito de Google): siempre un cuadro del reel.
    - `t`: el segundo del cuadro de fondo. Elegí el dibujo más fuerte del reel (un personaje, el
      objeto central), mirando la hoja de cuadros; mejor uno sin texto propio ni globos. Ojo: en la
      hoja `fps=1/2.5` el cuadro i está cerca de `i*2.5 + 1`; afiná con una tira
      (`ffmpeg -ss <t> -t 1.2 -i <mp4> -vf "fps=5,scale=120:-1,tile=6x1" -frames:v 1 tira.png`).
    - `chica` + `grande`: el gancho partido en dos, 2 a 6 palabras en total, que se entienda solo
      y pique (`grande` es lo que tiene que agarrar el ojo). `sello`: el formato o el personaje
      ("Plan: el golpe", "Caso cerrado", "Confesión").
    - `acento` y `sello_color`: los colores del estilo del reel.
    - MIRÁ la portada (achicala con ffmpeg y abrila): sin subtítulos del video asomando, sin texto
      encimado, todo lo importante entre y 285 y 1635 (el recorte 4:5 de la grilla de Instagram).
      Ejemplo aprobado: `reels/el-golpe/portada.png`.
    - `portada.png` va en `main` con el resto del reel (el publicador la toma de ahí).
11. **Entrega.**
    - En `main`: todo `reels/<slug>/` **menos** `renders/` (lo ignora `.gitignore`), y en
      `ideas.md` pasá el tema de "En curso" a "Hechos" con una línea de qué dice el gancho, y entre corchetes el formato y el estilo (ej. `[formato B · estilo HUD]`).
    - En una rama `reel/<slug>`: lo mismo más `renders/<slug>-final.mp4`
      (`git add -f`). Así el mp4 no engorda `main`.
    - Push de las dos.
    - Si el push a `main` falla (403 del proxy de la nube), no insistas: dejá todo, incluido
      `ideas.md`, en la rama `reel/<slug>` y decilo en la notificación. Las ramas `reel/*` sí andan
      (probado el 27-10). Borrar ramas remotas desde la nube NO anda: no lo intentes.

**Sin voz** (no hay `GOOGLE_SA_JSON` o la API falla): hacé hasta el SPEC con tiempos estimados
(0.34 s por palabra) y entregá en la rama `reel/<slug>` el guion, el reel.json y el SPEC, sin
escenas. En `ideas.md` dejalo en "En curso" con la nota "falta voz". La próxima corrida con credencial
lo termina antes de arrancar uno nuevo.

**Si la voz cambia con las escenas ya hechas**: no rehacer las escenas. Corré `node armar.mjs`
(recalcula inicios y duraciones) y en cada escena estirá su timeline por
`ratio = duración nueva / duración vieja`: cambiá su `data-duration`, y en vez de registrar `tl`
registrá `tlx`: `tl.paused(false); tl.timeScale(1 / ratio); const tlx = gsap.timeline({ paused: true }); tlx.add(tl, 0);`.
Los `t` de su `.sfx.json` se multiplican por el mismo ratio. Así quedó `reels/descuentos`.

## Trampas ya pagadas

- `cdn.jsdelivr.net`, Hugging Face, HeyGen y Microsoft están bloqueados en la nube. GSAP va local
  (`assets/vendor/gsap.min.js`); los tiempos salen de Speech-to-Text de Google, no de whisper.
- `snapshot`, `check` y `render` abren Chrome y comen memoria: nunca dos a la vez (`flock /tmp/hyperframes.lock ...`). `--workers 2`.
- En SVG, rotar/escalar con `svgOrigin`, no `transformOrigin`.
- Un trazo con caps redondos sin dibujar deja un puntito: `dibujar()` lo deja en opacity 0
  hasta que arranca.
- `error.mp3` tiene un tramo mudo al principio: usar `glitch-1`.
- El cuadro 0 no puede estar negro: la escena 1 arranca con el dibujo a medio hacer.
