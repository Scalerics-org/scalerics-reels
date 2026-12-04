# corralon-cuenta · fuentes

**El reel no afirma ningún dato de afuera.** Es un caso inventado (Materiales Gustavo, Mónica, Pepe, Tito, Raúl) y todos
los números son del caso: los 4 retiros del cuaderno, los $ 38.360 descontados, los $ 33.800 del estado de cuenta, las
fechas y horas. No se presenta ninguna estadística ni se dice "a todos los corralones les pasa".

## Precios del pizarrón (del corralón inventado, no precios de mercado)
Son los mismos de `reels/corralon-portland` (pizarrón de Materiales Gustavo): portland 25 kg $ 520 · hierro del 8 $ 380
la barra · arena gruesa $ 2.400 el m³ · pedregullo $ 2.900 el m³. Allá ya se anotó que no se encontró una lista de
precios públicos de portland en barracas uruguayas; en esta corrida se volvió a buscar (04-12, WebSearch: "precio bolsa
portland 25 kg Uruguay barraca", "portland ancap 25 kg precio pesos uruguayos 2025") y tampoco apareció un precio
publicado (las fichas de Mercado Libre Uruguay y Sodimac Uruguay indexadas no muestran el precio; los resultados con
precio son de Argentina). Por eso **no se dicen en voz** como precio de referencia: solo aparecen escritos en el
cuaderno y en la interfaz del corralón del caso, y se mantienen los de los reels anteriores para que la serie sea
coherente.
- Cuentas: 40 × 520 = 20.800 · 12 × 380 = 4.560 · 3 × 2.400 = 7.200 · 2 × 2.900 = 5.800 · total P1 = 38.360 · total Q4
  (sin los hierros rechazados) = 33.800.
- **El portland se vende en Uruguay en bolsas de 25 kg** (la bolsa 3D dice "PORTLAND · 25 kg"):
  - Pliego de compra estatal uruguayo con "Portland, bolsa de 25 kg" como ítem:
    https://www.comprasestatales.gub.uy/Pliegos/pedido_1121669.pdf
  - Publicación de portland uruguayo en bolsa de 25 kg (origen Uruguay): https://latinafy.com/products/ancap-portland/
  (las mismas dos fuentes de corralon-portland; se nombran aquí solo como respaldo del "25 kg", sin marca en pantalla).

## La práctica (cuenta corriente de obra y autorizados a retirar)
No se afirma en el reel como dato ("los corralones hacen X"): se muestra como lo que pasa en este corralón. Lo buscado
(04-12) para que la situación sea verosímil:
- La figura de **personas autorizadas a operar o firmar por una cuenta, con lista entregada por escrito y avisando altas
  y bajas** existe en las cuentas corrientes uruguayas (condiciones de cuenta corriente del BROU):
  https://www.brou.com.uy/documents/20182/52262/condiciones_cuenta_corriente_adm_especial.pdf/992b46d1-429a-4c7e-88da-7ac7559e75d4
  (es bancaria, no de corralón: sirve solo como analogía de "lista de autorizados", no se cita en el reel).
- Un caso de prensa sobre la falta de constancia de lo que se entrega en obra (un corralón condenado a indemnizar por una
  entrega incompleta, Bariloche, Argentina, 2025):
  https://www.anbariloche.com.ar/noticias/2025/09/26/100207-corralon-debera-indemnizar-a-un-cliente-por-entrega-incompleta-de-materiales
  (contexto: tampoco se cita en el reel).
- No se encontró una fuente pública que describa el "cuaderno de retiros a cuenta" ni los formularios de autorizados de
  barracas uruguayas: por eso el reel no dice que sea una práctica general, ni da cifras de cuánto pierden los
  corralones por retiros no reconocidos. Lo que se vende (el sistema con lista de autorizados, registro con foto y aviso
  por WhatsApp) es lo que hace Scalerics a medida; no es una afirmación sobre el mercado.

## Sin marcas
Materiales Gustavo inventado; bolsas "PORTLAND · 25 kg" genéricas sin cementera; carretilla, cuaderno, birome, tablet y
celulares sin logo; chat genérico (sin el verde ni el logo de WhatsApp; "WhatsApp" solo en texto de descripcion.txt).

## Voces
Gemini TTS (herramientas/voz.mjs): Gustavo Alnilam, Mónica Laomedeia, Pepe Algieba (nuevo), Tito Enceladus, narrador
Rasalgethi. Ver partes/lineas.tsv.

## Música y efectos
Todos reales, ninguno sintetizado. Los que ya estaban en assets/ (música pizzicato, calle, pasos, papel,
k-page-turn, tics, birome, tiza, madera, camión bsb-camion, k-bolsa, notificación, vibra, click-soft, cero/ding, pop,
whoosh, stinger, pájaro, k-cloth, k-tono) vienen de corralon-presupuesto / corralon-portland con su crédito en los
fuentes.md de esos reels (Freesound CC0, BigSoundBank CC0, Kenney CC0). Nuevos en este reel:
- `assets/sfx/bsb-carretilla.wav` (la rueda de la carretilla de Pepe; tramo 2,0-9,0 s): "Squeaky wheelbarrow #1"
  (#2516), BigSoundBank, CC0 1.0, https://bigsoundbank.com/squeaky-wheelbarrow-1-s2516.html
- `assets/sfx/zumbido.wav` (el tono de los tubos del galpón, con pasabajos; reemplaza a zumbido-largo.wav, sin origen
  anotado): "Room Tone Ambience Medium Control Low Hum", gchase, Freesound, CC0 1.0,
  https://freesound.org/people/gchase/sounds/144046/ (de reels/anotamelo)
- `assets/sfx/bsb-foto.wav` (el obturador de la tablet, Q1): "Trigger of camera #1" (#2394), BigSoundBank, CC0 1.0,
  https://bigsoundbank.com/trigger-of-camera-1-s2394.html (copiado de reels/dist-camion)
