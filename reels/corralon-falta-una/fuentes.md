# corralon-falta-una · fuentes (verificado con WebSearch y leyendo cada página, 22-12)

El caso es inventado y sus cuentas cierran entre sí. No hay estadísticas ("el x % de los pisos…") ni afirmaciones sobre
los corralones en general.

## Lo técnico (dos fuentes por dato)
**1. El mismo modelo cambia de tono entre lotes (acá se dice "partida"), y el dato viene en la caja.**
- Lamosa (fabricante), "Guía rápida de tono y calibre": el tono "indica la variación natural de color que puede existir
  entre diferentes lotes de fabricación de un mismo modelo de piso"; está en la etiqueta de cada caja; "Confirma que
  todas las cajas tengan el mismo tono" (y calibre); "Conserva algunas piezas sobrantes para futuras reparaciones".
  https://lamosa.com/wp-content/uploads/Lamosa-Guia-TonoCalibre.pdf
- Ecuacerámica (fabricante), guía de instalación: en cada caja va impresa la información "para evitar usar productos de
  diferente calibre, matiz o lote"; "Verificar que el producto a instalar sea del mismo lote".
  https://ecuaceramica.com/img/Arte_Guia_Instalacion_grandes%20formatos_EC.pdf
- Respalda: "Es la misma." / "Es prima." / "De esa partida no queda." y las etiquetas "Partida 0427" y "Partida 0512".
  El calibre NO se nombra en el reel. La diferencia 3D está exagerada para que se lea en un celular: no se dice que
  siempre sea así.

**2. Un 10 % más para los cortes.**
- Sodimac Perú, "¿Cómo elegir porcelanatos?": "Considera un 10% adicional de material para efecto de cortes y reemplazo de
  palmetas en el largo plazo." https://www.sodimac.com.pe/sodimac-pe/content/como-elegir-porcelanatos
- Hacé Cuentas, calculadora de cerámicos y porcelanato: 10 % por defecto; 15 % en diagonal, ambientes chicos con muchos
  recortes o gran formato; comprar todas las cajas del mismo lote.
  https://hacecuentas.com/calculadora-pisos-ceramicos-porcellanato-cajas
- Es la práctica habitual, no una norma: en pantalla dice "+10 % para cortes", nunca "obligatorio".

**3. Porcelanato 60 × 60: 4 piezas y 1,44 m² por caja.**
- Sodimac Uruguay, porcelanato símil mármol 60 × 60: 4 unidades, 1,44 m² por caja.
  https://www.sodimac.com.uy/sodimac-uy/product/9180370/porcelanato-simil-marmol-micca-grey-60-x-60-cm/9180370/
- Hacé Cuentas (la misma página de arriba): 60 × 60, 1,44 m².
- Ojo: hay cajas de 5 piezas y 1,80 m² (las dos barracas de abajo). Por eso en pantalla va "1,44 m² por caja" como dato
  de ESTE producto.

**4. Precio plausible en pesos uruguayos: $ 1.000 el m² (del caso).**
- Prodeco (Uruguay), porcelanato 60 × 60: $ 987,78 el m².
  https://www.prodeco.com.uy/catalogo/porcelanato-munari-cimento-60x60cm_munaricimento_munaricimento
- Barraca Central (Uruguay), porcelanato 60 × 60: $ 748 el m².
  https://barracacentral.com.uy/producto/porcelanato-bianco-60x60/
- En pantalla solo "$ 1.440 la caja" y los totales. No se dice que sea "el precio de mercado".

## La cuenta del caso
- Living de 4 × 4 m = 16 m². Baldosa 60 × 60, 4 por caja = 1,44 m². Caja a $ 1.440.
- **En el cartón (sin cortes):** 16 ÷ 1,44 = 11,1 → 12 cajas = 17,28 m² = **48 baldosas**. Parece que sobra.
- **En el piso:** 4 m ÷ 0,60 = 6,67 → 7 por lado (6 enteras y una cortada a 40 cm; el recorte de 20 cm no sirve para
  otra) → 7 × 7 = **49 baldosas**. Falta exactamente **UNA**. (Las juntas, de unos 2 mm, no cambian la cuenta.)
- **Con el 10 %:** 16 × 1,10 = 17,6 m² ÷ 1,44 = 12,2 → **13 cajas** = 18,72 m² = 52 baldosas → usa 49, **sobran 3**.
  13 × $ 1.440 = **$ 18.720**.
- **Stock de la partida 0427:** 21 − 13 = **8**.
- **La cocina:** 11 m² × 1,10 = 12,1 ÷ 1,44 = 8,4 → **9 cajas** × $ 1.440 = **$ 12.960** (partida 0512, quedan 30).
- **Lo que pierde Gustavo en la parte 1** (en pantalla va solo la cocina)**:** la caja de otro tono que no cobra, $ 1.440, y el piso de la cocina que
  Mónica le compra a otro, $ 12.960. (Suman $ 14.400; el total no va en pantalla.)
- Pedido web 1.208, fechas, partidas y "Materiales Gustavo": inventados.

## Lo que hace el producto (y lo que NO se promete)
Tienda online del corralón: el cliente **escribe** los m² (los mide él), la calculadora suma el sobrante y redondea a cajas
enteras; muestra cuántas quedan de una misma partida; compra y las cajas quedan reservadas; al corralón le cae el pedido.
Para eso el corralón carga la partida cuando entra la mercadería. NO mide el ambiente, no garantiza que no falte nunca, no
iguala tonos, no consigue partidas agotadas, no coloca. No es un agente de IA: no se dice "agente", "bot" ni "chatbot".
Sin marcas: ni de cerámica, ni de tiendas, ni de celulares.

## Voces, música y efectos
Voces Gemini TTS (tabla en `plan.md`, tonos en `partes/lineas.tsv`). Cartel: toma ya hecha de
`reels/tienda-paysandu/assets/voice/narrador.wav` (Rasalgethi).
SFX y música: los de `reels/corralon-camion/assets` (créditos y licencias en su `fuentes.md`). Nuevos, reales y CC0 1.0 (Freesound,
preview HQ recortado; los eligió el constructor por el perfil de volumen, sin escucharlos):
- `assets/sfx/fs-ceramica-apoya.wav` · la baldosa que se apoya (P2 y Q3): "jar_and_ceramic_set_down.wav" de **moxobna**, Freesound
  #133893, CC0: https://freesound.org/people/moxobna/sounds/133893/ (tramo 4,98-5,58 s).
- `assets/sfx/fs-baldosa-raspa.wav` · el roce justo antes: "Tile scraping" de **231372**, Freesound #708905, CC0:
  https://freesound.org/people/231372/sounds/708905/ (tramo 9,15-9,65 s).
Con `bsb-ladrillo.wav` muy bajo para el peso. Nada sintetizado.
