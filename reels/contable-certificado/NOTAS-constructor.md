# contable-certificado · notas del constructor (15-12)

Forma de contable-honorarios: todo sale de `node gen.mjs` (assets/tiempos3d.js, compositions/*.html, index.html,
assets/audio/mezcla.wav). La escena 3D entera está en `assets/tres.js` (el estudio de honorarios sin Marcelo, la bandeja,
la panadería ni la silla de las visitas; nuevos: la carpeta de cartón "GUSTAVO" en el escritorio de Lucas, el sello
VENCIDO sobre la pantalla, la ventanilla genérica "PAGOS A PROVEEDORES" con turnero en x = 40, el aviso que se da
vuelta, el legajo con pestañas y cursor, el panel "Vencen este mes"). Gustavo se sumó a `assets/personajes.js`
(`ELENCO.gustavo`). Cámaras: `CAM_*` en tres.js; se pueden probar con `X='{"__cp1":[...7 o 14 números]}'` en prev.mjs.

## Comandos (desde reels/contable-certificado)
```
TOMAS="a b c" bash partes/reintentar.sh   # tomas Gemini (partes/lineas.tsv)
bash partes/medir-tomas.sh                # recorta a partes/rec/ y mide duración + "oyó:"
bash partes/procesar.sh                   # assets/voice/ desde las tomas elegidas
node gen.mjs                              # todo; SINAUDIO=1 no rehace la mezcla; MEDIR=1 stems; LIMPIO=1 sin capas
python3 medir.py; python3 medir-sfx.py assets/audio/mezcla.wav assets/audio/stem-voz.wav
./pv.sh "t1,t2" nombre                    # solo la capa 3D (con el candado)
./snap.sh "t1,…" nombre && ./hojas.sh renders/snap/nombre
flock /tmp/hyperframes.lock npx --yes hyperframes@0.8.206 render --workers 2 -o renders/contable-certificado.mp4
bash paso10.sh                            # → renders/contable-certificado-final.mp4
```

## Voces (partes/procesar.sh) · elegidas por STT y duración, no escuchadas
Gustavo **Algieba** (audio de WhatsApp, filtro de altavoz) · Adriana **Autonoe** · Lucas **Sadaltager** · cartel
**Rasalgethi** = `ya-lo-cargo/assets/voice/narrador.wav` ("Un sistema más tarde.", reusada).
g1 01-c (atempo 1,08; STT "me mandas") · a1 02-a · a2 03-a (atempo 1,05) · l1 04-c · a3 05-a · a4 06-a · g2 07-b · l2 08-a ·
a5 09-a (STT "rinoval o está todo listo": hay que escucharla) · a6 10-a · g3 11-b · a7 12-c · l3 13-b · a8 14-c (atempo 1,1).
g1 (P1) se reusa entera en Q3.

## Tiempos (46,6 s; parte 1 0-19,85 · cartel 19,85-22,23 · parte 2 + cierre 24,37 s = 52 %; cierre 3,2 s)
P1 0 (g1 0,15) · P1b 4,63 (a1 4,73) · P2 5,61 (buscador; 214 resultados 6,33) · P2b 7,36 (a2 7,48) · P2l 9,58 (l1 9,68) ·
P2c 10,59 (carpeta) · P2t 11,89 (celular) · P3 13,05 (a3 13,19) · P3i 13,98 (sello 14,55; a4 14,78) · P3v 16,11 (g2 16,39) ·
P3e 18,3 · cartel 19,85-22,23 · Q1 22,23 (aviso 22,53; l2 22,85) · Q1a 24,61 (a5 24,71; vuelta 25,68; Renovado 26,91) ·
Q2 27,61 (legajo) · Q2b 29,36 (panel 9 → 0) · Q3 31,01 (g1 31,13) · Q3m 33,49 (cursor a "Enviar al cliente", click 35,49) ·
Q3b 35,69 (a6) · Q3i 36,77 (el PDF en el chat) · Q4 38,07 (cobrada ✓, g3) · Q4b 40,68 (a7, l3) · a8 J-cut · C 43,4.

## Pasadas propias
- r0 (prev 3D): los planos de Adriana la tapaban (de espaldas o detrás del monitor) → P3/P2b desde el frente (CAM_QA),
  P1 más bajo y de frente; Lucas demasiado cerca (cabeza sin lugar para la burbuja) → CAM_L más lejos y alto, CAM_L2 en
  Q1 (debajo del aviso); el general Q4b cortaba a Adriana o a Lucas → CAM_W nuevo (3,05, 1,55, 3,35); la silla de las
  visitas fuera; insertos del monitor más cerca (ALTO 0,86-0,88); el sello más chico y sobre las líneas de relleno (dejaba
  el nombre y la fecha a la vista).
- p1 (snapshots cada 0,5 s desde 0,25): P1 y Q3 quietos 4,5 s → push-in más largo y la onda del audio que se pinta de verde
  mientras suena (progAudio); Q3 partido en dos con Q3m (el cursor va a "Enviar al cliente" y hace click: se ve qué se
  compra); la ventanilla con la tarjeta del audio tapando a Gustavo → cámara más baja y abierta (fov 46); Q4b Lucas
  cortado en el borde → otro ángulo; la tarjeta del cierre tapaba la boca de Adriana → tarjeta a 1150 y CAM_C más bajo;
  celular del inserto chico → 0,8; cartel "más tarde…" pegado al borde → 136/132 px.
- p2 (snapshots cada 0,5 s desde 0,02): la carpeta se abría antes de que se leyera "GUSTAVO" → abre 0,35 s más tarde (y los
  SFX con ella); el historial del chat dejaba un hueco vacío arriba al final del scroll → arranca un largo de historial
  más arriba; el mentón de Lucas asomaba cortado arriba en el inserto de la carpeta → Lucas oculto en P2c.
- Sonido: teclas/ticks del buscador, notificación del aviso y ticks del panel bajados (pasaban -31 / voz-resto +5).

## Ronda 1 de revisión (15-12)
**Tiempos vigentes (44,23 s; parte 1 0-19,75 · cartel 19,75-22,13 · parte 2 + cierre 22,1 s = 50 %; cierre 2,97 s):**
P1 0 (g1 0,15) · P1i 2,48 (inserto del celular) · P1b 4,63 · P2 5,61 · P2b 6,99 · P2l 9,21 · P2c 10,22 · P2t 11,52 · P3 12,68 ·
P3i 13,61 (sello 14,18; a4 14,41) · P3v 15,74 · P3e 18,47 · cartel 19,75 · Q1 22,13 (aviso 22,43) · Q1a 24,51 · Q1l 26,84 (Lucas
teclea; Renovado por Lucas 27,39) · Q2 27,94 · Q2b 29,54 (de a uno desde 29,84, cada 0,36) · Q3 31,59 (g1c 31,69) · Q3m 32,31 (click
33,69) · Q3b 33,89 · Q3i 34,97 · Q4 36,17 · Q4b 38,68 (Adriana) · Q4l 39,84 (Lucas) · a8 40,96 (tarjeta con "Comentá") · C 41,26.

- Arte: celular de Gustavo a un palmo de la boca (P3v) y en la mano izquierda de frente a cámara en Q4 (puño derecho
  vacío); iris de la parte 2 desde la camisa de Lucas (y 1480); PDF entero con margen (sin paneo) y la burbuja arriba de la
  pantalla; insertos del monitor con ALTO 0,98 (legajo y "Enviar al cliente" con margen); la lámpara fuera en los insertos;
  Lucas de cara (cabeza hacia la cámara) en P2l/Q1/Q1l/Q4l y oculto en los planos de Adriana; Adriana ya de frente en el
  cierre; subtítulo de Lucas cambia en el cuadro del corte; el chat del celular va de a un mensaje y las fotos son
  comprobantes recreados ("FACTURA $ 12.400"); "¡Gracias, Adri! Buen finde." en lugar del mensaje de la DGI.
- Guion: el aviso dice "Lo renueva: Lucas" y el dorso "Planilla de noviembre ✓ / Pago al día ✓ / Listo para renovar" →
  Lucas teclea → "Renovado por Lucas ✓ · Nuevo PDF en el legajo"; el panel baja de a uno con "Renovó Lucas/Belén/Adriana";
  el rótulo de la parte 1 suma "Para renovarlo falta la planilla de noviembre" (el motivo, sin plazos); remate en dos
  planos; P1 con inserto del celular a los 2,5 s; callback solo con "¿Me mandás el certificado del BPS?" (g1c, recorte de g1).
- Sonido: g2 = 07-c ("Ya estoy"); a8 = 14-c con atempo 1,16 (3,13 s); la cama sube SUBIR 1,5 dB y los ambientes +4 (los
  efectos sueltos ≤ -50 suben 2), sin ducking automático debajo de la voz; pop por burbuja; pop de CERTIFICADO con la
  tarjeta. Medido: voz-resto mínimo +7,4 LU (mediana +21,7), máximo sin voz -31,3 (total, no por efecto).

## Ronda 2 de revisión (15-12)
44,9 s (parte 1 0-19,89 · cartel 19,89-22,27 · parte 2 + cierre 22,63 s = 50 %; cierre 2,95 s: "Comentá" arranca en a8 41,16 sobre
el plano de Lucas y la tarjeta entra con el corte a Adriana, C 41,95).
- Cartel "PAGOS A PROVEEDORES" más chico (1,3 m) y corrido: entra entero. Celular de Gustavo en P3v delante del pecho, de 3/4 a
  cámara (mano [0, 0,36, 0,5]); la tarjeta del audio corrida a la izquierda (cx 450) para que se vea.
- Q3m: la misma tarjeta de audio (AUD.g1c) en vez de la barra crema. Chats de P1i y Q3i con mensajes de antes (entran solo
  los que caben enteros). "Lo renueva: Lucas" igual en frente y dorso. "Planilla del mes" (rótulo y check-list). Rótulo de
  la plata en dos líneas y 1,4 s.
- Voces: a5 = 09c-b "Dale, renovalo vos. Está todo listo." (STT "Dale renovalo vos está todo listo"; las tomas de "Renovalo."
  daban "renovado/renovarlo"). a8 = 14-a con atempo 1,08 sin comprimir (3,59 s; STT "Comenta certificado…").
- Mezcla: la cola del whoosh-cinematic (5,5 s) del cartel tapaba la voz del narrador al abrir la parte 2 → dur 1,6 con
  fundido; whoosh de la parte 2 y notificación del aviso más bajos. Voz-resto mínimo +13,7 LU, máximo sin voz -31,2.

## Revisión final (ronda 3, 15-12)
- La tarjeta "Comentá CERTIFICADO" vuelve a entrar con "Comentá" (41,14) sobre el plano de Lucas: le tapa solo el pecho.
- Panel "Vencen pronto": Gustavo ya figura "Renovó Lucas ✓" al abrir; por renovar 3 → 0 (tres pasos).
- El elástico de la carpeta va al borde (no tapa la O de GUSTAVO). La tarjeta del callback dice 0:04, como el chat.
