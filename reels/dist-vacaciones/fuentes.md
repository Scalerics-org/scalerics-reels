# dist-vacaciones · fuentes

Reel de la línea "ANTES QUE TODO" (rubro + dolor + solución), comedia de situación con personajes inventados de la serie
de la distribuidora (Rubén, Nico, Héctor de Súper Héctor, Graciela de la rotisería, Darío del depósito). **No afirma
estadísticas, años, datos del mercado, de la temporada ni de empresas reales**, así que no hubo afirmaciones para
verificar con WebSearch: todo lo que se dice es lo que le pasa a Rubén en sus primeras vacaciones de enero. La playa no
tiene nombre (no se nombra ningún balneario real) y no se dice nada sobre feriados ni sobre "la temporada". Que un dueño
no pueda irse porque la información vive en su cuaderno no se presenta como dato ni como porcentaje del sector.

## Números del caso (inventados, coherentes entre sí; no son estadísticas ni promesas de resultado)
- Vacaciones de **10 días**, del **2 al 11 de enero**; en la parte 1 Rubén vuelve el **día 4** ("Vacaciones: 3 de 10").
- Llamadas: **3** (día 1, 10:30) → **17** (fin del día 1) → **41** (día 3).
- **6 pedidos frenados** (esperando un precio, una ubicación o un saldo): **$ 380.000** en total.
- Graciela le pide a otro: **$ 86.000** (Rotisería Graciela). En la parte 2 el mismo pedido lo toma Nico: **$ 86.000**.
- Súper Héctor: precio especial del arroz 10 × 1 kg **$ 1.150** (r1: ya no el aceite a $ 1.290 de `dist-precio-viejo`);
  saldo **al día**; último pedido **26/12** (3 pedidos en diciembre); pedido de la parte 2 **$ 112.000** (arroz 40, fideos
  25, aceite 10).
- Depósito: **Pedido 215 · Súper Héctor · B-3** (pasillo 4, estante B): el mismo pedido que Nico acaba de cargar.
- Resumen del día 1 (parte 2): **18 pedidos · $ 640.000 · Cobrado $ 410.000 · Sin armar: 0 · Pedidos que esperaron a
  Rubén: 0** (los $ 112.000 de Héctor y los $ 86.000 de Graciela están dentro de los $ 640.000; "Pedidos que esperaron a
  Rubén: 0" es el chiste del caso, no una función que mida algo). Rubén lo dice: "Dieciocho pedidos. Ninguno me esperó."
- Precios en pesos uruguayos, verosímiles para una distribuidora mayorista; son del caso, no precios de mercado.

## Lo que se dice del producto
Que cada vendedor tiene en su celular la ficha de sus clientes con el precio especial, el saldo de la cuenta corriente y
los últimos pedidos, y carga el pedido desde ahí; que el pedido entra al depósito con su ubicación (pallet, estante) y se
marca armado en la tablet; que el stock por depósito está al día; que al dueño le llega el resumen del día (pedidos,
ventas, cobrado, pendientes). Son funciones de un sistema a medida de los que arma Scalerics ("Sistemas a medida" en
CLAUDE.md: stock, pedidos, proveedores, caja, varios locales); no se presentan como de ningún producto del mercado. **No se
dice** que el sistema venda, negocie o cobre solo, que facture, que se conecte con bancos, ni resultados en números fuera
del caso.

## Sin marcas
"Distribuidora Rubén", "Súper Héctor" y "Rotisería Graciela" son inventados. Celulares, tablet, laptop, calculadora,
heladerita, botellas (sin etiqueta), sombrilla, reposera, sombrero y cuaderno genéricos, sin marca. Pantallas con los
colores de Scalerics (sin el verde ni los íconos de ninguna app de mensajería ni de ninguna planilla).

## Sonido
SFX de `assets/sfx` copiados de `reels/dist-precio-viejo` (con su origen anotado en los reels de donde vienen). Los que
falten (olas, tono de llamada cortada, hielo, lector de códigos) los suma el constructor: reales y CC0, anotando acá autor,
sitio y licencia; si se copian de `reels/vete-historia` (la playa), con el origen que figura en su `fuentes.md`.
Cartel: toma reusada `assets/voice/narrador.wav` ("Un sistema más tarde.", Gemini Rasalgethi, de `reels/ya-lo-cargo`).
Voces: Gemini TTS (Algenib, Fenrir, Gacrux, Sadaltager).

## Sonido (constructor, 09-12)
Todos reales, copiados de otros reels del repo donde ya están acreditados; ninguno sintetizado:
- `bsb-olas.wav` (las olas: "Beach - small waves", BigSoundBank #0265, CC0) y `bsb-viento.wav` ("Wind", BigSoundBank #0595,
  CC0): de `reels/vete-historia` (ver su fuentes.md).
- `gaviota.wav` (recorte de "Gulls on the Harbor", BigSoundBank #2573, CC0): de `reels/contable-papeles`.
- `bsb-tapa.wav` (la tapa de la heladerita: "Plastic cover #1", BigSoundBank #2895, CC0): de `reels/estetica-consultas`.
- `k-pep.wav` (el bip del lector de Darío: "pepSound1", Kenney, Digital Audio, CC0 1.0): de `reels/contable-consultas`.
- `k-tono.wav` (el tono de la llamada cortada: "tone1", Kenney, Digital Audio, CC0 1.0): de `reels/contable-honorarios`.
- `k-plastico.wav`, `k-book_open/close/flip_1.wav` (Kenney, CC0): de `reels/como-viene-el-mes` y `reels/anotamelo`.
- `puerta-abre.wav`, `key-press.mp3`: de `reels/anotamelo` y `reels/vete-historia` (acreditados ahí).
- El resto (`vibra`, `pop`, `whoosh*`, `click-soft`, `cero`, `glitch-1`, `stinger`, `k-tick-1`, `k-cloth_1`,
  `k-book_place_1`, `calle-tramo`, `chisporroteo`, `notification`, `bgm/pizzicato*`) viene de `reels/dist-precio-viejo`.
- No hay sonido de hielo propio: el celular que entra a la heladerita usa `k-plastico` (más agudo).
