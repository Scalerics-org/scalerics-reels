# gym-que-me-toca · notas del constructor (13-12)

Proyecto copiado de `reels/gym-clase-suspendida` (gen.mjs con CORTE, chips HTML, cartel verde, mezcla bus → ganancia →
limitador, prev.mjs / snap.sh / hojas.sh / medir.py / medir-sfx.py / paso10.sh). Todo sale de `node gen.mjs`. La escena 3D
está en `assets/tres.js` (se armó UNA vez concatenando `partes/tmp/t3/*.js`: utilidades y tarjetas de la base + lo nuevo, y
después se le aplicaron `partes/tmp/fix1-4.py`); desde ahí se edita DIRECTO, no volver a concatenar. `assets/personajes.js`
es el de gym-clase-suspendida sin tocar (las sentadillas y el agachado usan su IK de pies `p.pies`; la plancha rota la raíz
en x: `TUMBA`, orden "YXZ").

## Comandos (desde reels/gym-que-me-toca)
```
TOMAS="a b c" bash partes/reintentar.sh   # tomas Gemini (partes/lineas.tsv; LINEAS=partes/lineas-r.tsv para las retomas)
bash partes/medir-tomas.sh                # recorta y mide "oyó:" (partes/rec/medidas.tsv)
bash partes/procesar.sh                   # assets/voice/ + palabras-*.json (STT por palabra)
node gen.mjs                              # todo; SINAUDIO=1 no rehace la mezcla; MEDIR=1 stems; LIMPIO=1 sin capa plana
python3 medir.py                          # voz contra resto por tramos de 0,5 s (después de MEDIR=1 node gen.mjs)
python3 medir-sfx.py assets/audio/mezcla.wav assets/audio/stem-voz.wav   # tramos sin voz (techo -31)
flock /tmp/hyperframes.lock node prev.mjs "t1,t2" renders/prev/x         # solo la capa 3D
./snap.sh "t1,t2,…" nombre && ./hojas.sh renders/snap/nombre [cols filas] # snapshots con el candado
flock /tmp/hyperframes.lock npx --yes hyperframes@0.8.206 check --json
flock /tmp/hyperframes.lock npx --yes hyperframes@0.8.206 render --workers 2 -o renders/gym-que-me-toca.mp4
bash paso10.sh                            # → renders/gym-que-me-toca-final.mp4 (PRUEBA=1: solo audio, da "linear")
```
Portada: `portada.json` (t 4,35, "Lunes, 19:00." / "¿Qué me toca?" / GIMNASIOS) y `portada-src/fondo-limpio.png` =
`SINAUDIO=1 LIMPIO=1 VER=portada node gen.mjs && FULL=1 flock /tmp/hyperframes.lock node prev.mjs 4.35 renders/prev/porf`
(VER=portada = `CAM_PORTADA`: P2a más abierto, Mauro buscando en la caja de FICHAS con la ficha "Gustavo" en la mano, todo
en la mitad de arriba; abajo el frente del mostrador, liso, para el texto; sin los socios de relleno). Después
`SINAUDIO=1 node gen.mjs` (ya hecho). `herramientas/portada.mjs` no se corrió (pide el mp4).

## Voces (partes/procesar.sh) — elegidas por STT y duración, NO escuchadas
Graciela **Gacrux**: g1 01-b · g8 08-c (sin acelerar; el STT oye "sé de memoria") · g10 10-c (hueco → 0,25) · g14 14-b
(×1,25) · g16 16-b (×1,2). Mauro **Sadaltager**: m2 02-a · m4 04-c (×1,04) · m6 06-a (sin acelerar) · m7 07-c · m9 09-c
(×1,2) · m11 11-a (×1,2, huecos → 0,2) · m13 13-b · m17 17-a · m18 18-c (×1,12; el STT oye "comentar rutina…": RUTINA se
oye). Nacho **Achird**: n3 03-a (el STT oye "me cambia la rutina") · n5 05-g (retoma) · n12 12-f (retoma, ×1,15; el STT
solo oye "Cuántas van": el "¿Ya?" hay que escucharlo) · n15 15-b. Narrador **Rasalgethi**: `reels/dist-pediste/assets/voice/nar.wav`
tal cual ("Un sistema más tarde.", 1,70 s). Las demás con atempo 1,1. Cada voz a -16 LUFS. CORTE (dónde arranca cada
frase, del STT por palabra, en gen.mjs): m2 0,77 · m4 ≈0,9 · m7 ≈1,45 · g10 0,85 · m11 dos cortes · n12 ≈0,65.
Descartadas: 14-a ("Nacho ISO"), 16-c ("Santa Fe"), 09-a (sin "hoy"), 03-b ("la rodilla").

## Duración y planos (s): 47,97 (tope 48)
Parte 1 0-21,04 · cartel 21,04-22,78 · parte 2 22,78-45,10 · cierre 45,10-47,97 (2,87 s) · parte 2 + cierre = 25,19 s
(52,5 %). 18 parlamentos + cartel, sin cambios de texto.
- P1 0 (GIMNASIOS + "Lunes, 19:00."; Nacho en plancha adelante, Mauro agachado con el cronómetro 0:14, Graciela le toca
  el hombro, dos socios con la mano levantada y "¿Qué me toca?" mudo hasta 0,28) · "Mauro, ¿qué me toca hoy?" 0,30 · Mauro
  se para 1,59 (grúa) · "Ya te digo. Busco tu ficha." 1,85
- P2a 3,44 (la caja de zapatos FICHAS con Mauro detrás: Gabriel 3,50 · Gimena 3,74 · Gonzalo 3,98 · Gustavo 4,22) · P2b 4,48
  (desde afuera de la pared, por encima del hombro de Mauro: la cola de cinco, burbujas mudas, contador 1 / 9 / 23 en
  4,60 / 4,98 / 5,36, reloj 19:00 → 19:35, Nacho se desploma 5,43, rótulo "23 socios · 35 min buscando fichas" 5,48)
- P3 6,33 (a dos en la esquina del mostrador, "19:35."; "Mauro, ¿me cambiás la rutina?" 6,48; saca la ficha 7,95) · P3f 8,25
  (la ficha de frente: "Acá dice: cambiar en cuatro semanas." 8,33) · P3n 10,22 ("¿Y cuántas van?" 10,32) · P3d 11,30 (se da
  vuelta; el dedo recorre 20 + 15 tildes; pausa 1,03 s desde el final de la pregunta) · P3m 12,13 ("…Treinta y cinco."
  12,25; rótulo "La misma rutina hace 8 meses" 12,75) · P3x 13,74 (Nacho quieto: "Este año se fueron 4…" 13,79 → "4 ×
  $ 1.900 = $ 7.600 por mes" 14,59)
- P4 15,46 (la caja dada vuelta y las fichas desparramadas) · P4m 15,96 ("Graciela, la tuya no aparece. Hacé la de Nacho."
  15,71) · P4g 18,33 (pausa 0,45; "Esa la sé de memoria." 18,68) · P4s 20,06 (la sentadilla a la par, "1…" "2…", Mauro
  atrás con la caja vacía) · stinger 21,04
- cartel 21,04-22,78 ("Un sistema" / "más tarde…"; iris de la parte 2 sobre la espalda de Nacho, 600,1500)
- Q1 22,78 (el MISMO encuadre; 0:30 ✓ 23,18; Nacho se levanta 23,26 y sale; "Graciela, ¿qué te toca hoy?" 23,52; "Piernas.
  Acá la tengo." 25,08) · Q1i 25,81 (su celular: toca 26,77 → "1 de 5 ✓" 26,89; rótulo "Cada socio, su rutina en el celular")
- Q2 27,59 ("19:02.", Mauro en la tablet, la caja con BANDAS) · Q2i 28,09 (panel Rutinas: "Nacho. Semana cuatro. Te toca
  cambio." 28,21) · Q2n 29,41 ("¿Ya? ¿Cuántas van?" 30,50) · Q2m 31,90 ("Cuatro." 32,04, la cámara de P3m) · Q2e 32,82 (editor:
  33,27 / 33,67 / 34,02, Guardar 34,42, "Enviada a Nacho ✓ · 19:02" 34,54) · Q2c 35,24 (celular de Nacho: Rutina B)
- Q3 36,12 ("19:35.", panel del turno: ¿Qué me toca?: 0, 14 → 23 de 23 ✓, vencidas 0) · Q3s 37,42 (Mauro le acomoda el
  hombro a Graciela en la sentadilla al banco; chip "19:35 · Mauro: enseñando")
- Q4 38,57 (Nacho con la pesa rusa, Graciela copia y se frena: "Nacho, ¿y eso?" 38,97) · Q4n 40,19 ("Rutina nueva." 40,33)
  · Q4g 41,39 ("Esa no la sé." 41,56; pausa 0,30; Mauro pasa por detrás con la tablet: "Dale cuatro semanas." 42,97) · Q4c
  44,35 (celular de Graciela: 3 de 5 ✓ 44,63)
- C 45,10 (Mauro a cámara desde atrás del mostrador, la tablet al lado, Graciela y Nacho entrenando atrás; "Comentá
  RUTINA…" 44,98; tarjeta 45,13-fin; línea chica 46,47-fin)

Recortes respecto del plan (para entrar en 48 s): voces a 1,1-1,2; el montaje P2 en 2,9 s; los rótulos de la plata
repartidos (el primero va sobre "Treinta y cinco."); Q3 y Q3s más cortos. No se tocaron las pausas obligatorias.

## Mundo
LA SALA (una sola): la caja de gym-cupo sin bicis ni tarima; espejo largo adelante a la izquierda, rack de mancuernas (12),
banco, rack de sentadilla, 6 pesas rusas, cajón, colchonetas, la colchoneta de la plancha; MOSTRADOR adelante a la derecha
(x 0,95-3,05) con estantes de toallas y bidones detrás y el reloj digital (19:00 / 19:35 / 19:02). Los estantes y el reloj
(`EST`, `RELOJ`) se ocultan en P2b y C: la cámara mira desde AFUERA de la pared de adelante (los planos de pared son de
una cara). La caja de zapatos (`CAJA_Z`): 180 fichas instanciadas, tres separadores, tapa abajo; estados: llena / dada
vuelta con 54 fichas sueltas (`SUELTAS`) / vacía en manos de Mauro (P4s) / con BANDAS (parte 2). La ficha de Nacho grande
(`FICHA`) es un grupo pegado a la cámara que gira de verdad (frente / dorso; la abrochada pasa adelante en el dorso).
Personajes: mauro (cordón verde y cronómetro), graciela (vincha, toalla verde, bidón en la derecha, celular en la
izquierda), nacho (toalla navy en el mostrador), 10 socios de relleno (`lugarSocio` dice dónde está cada uno por plano).

## Mezcla (MEDIR=1 node gen.mjs)
mezcla.wav -14,0 LUFS, pico -2,3 dBFS; voz contra resto (ventanas pareadas): mediana +27,8 LU, mínimo +13,5 LU. Tramos sin
voz: máximo -31,0 LUFS (medir-sfx.py). `PRUEBA=1 bash paso10.sh`: linear, -13,96 LUFS, TP -2,46. SFX_DB -4; toques y dings
de pantalla 1,5 dB más abajo (pasaban -31 por 0,2-0,5). La música baja 85 % en la pausa de las tildes (no se corta).

## Pasadas propias
- prev a/b (capa 3D, un cuadro por plano): P1 chico y con medio cuadro de piso → cámara más cerca; P2a con la cabeza y la
  mano de Mauro tapando todo; P2b desde atrás con cabezas gigantes → por encima del hombro desde afuera de la pared; ficha
  de Graciela y textos de pantalla que se salían; Q3s con Mauro de espaldas tapándola → del otro lado, de frente; en Q1
  Nacho se paraba delante de Mauro → se levanta y sale por la derecha; en C un estante cruzaba la cara de Mauro; plaquita
  "ESTUDIO MAURO" del mostrador cortada en todos los planos → fuera; el dedo de la ficha parecía un palo → dibujado.
- pasa1 (cada 0,5 s desde 0,25, con capa HTML): las burbujas mudas de P1 asomaban detrás de la de Graciela → se van al
  empezar la voz; un socio de la cola parado en la cámara de P2a (un brazo cruzaba el cuadro); un poste del espejo cruzaba
  P2b; el broche tapaba "Plancha"; la mano de Mauro cortada en P4; Nacho parado delante de la cámara en P4m; burbujas de dos
  líneas seguidas encimadas (m9 / g10) → cada burbuja se va antes de la siguiente; "0 de 23" al entrar el panel → cuenta
  desde 14; Mauro pegado al pelo de Graciela en "Dale cuatro semanas."; "Cuatro." con Mauro cortado en el borde.
- pasa2 (cada 0,5 s desde 0): el iris de la parte 2 abría sobre la cara de Mauro → sobre la espalda de Nacho; el círculo
  del toque saltaba al renglón siguiente después del ✓; el plano Q2 duraba 0,4 s → 0,5; "FICHAS" cortado en el frente corto
  de la caja. Controles: renders/snap/f3, f5.
- `check --json`: ok (0 errores; avisos: lint 1, runtime 7, layout 1, craft 8, los mismos tipos que la base). No se
  renderizó el mp4.

## Flojo / para los revisores
- Ninguna voz se escuchó (elegidas por STT). A oír sí o sí: n12 ("¿Ya?"), g8, m6 (que no suene actuado), n3 ("cambiás").
- No se miró cuadro por cuadro a 30 fps en los cortes; después de los últimos arreglos (pasa2) solo se volvieron a mirar
  los cuadros tocados, no una pasada entera.
- La plancha de Nacho (0-3,4 y 22,8-23,3): con la cabeza grande parece más "en cuatro patas" que plancha; al levantarse
  (23,26-23,9) es un bulto encorvado durante ~0,5 s.
- P2b (4,48-6,33): la espalda y la nuca de Mauro ocupan el tercio de abajo; las cinco burbujas mudas se enciman entre sí
  (se lee el montón, no cada una); Nacho desplomado queda chico a la derecha.
- P3 / P4m / Q2n (planos a dos): de Mauro se ve cabeza y hombros detrás del mostrador; P3 es fijo ~1,9 s.
- P4s (20,06-21,04): los dos socios que "siguen" la sentadilla casi no se ven (cortados en los bordes); el "2…" entra a
  los 0,72 s y dura 0,26.
- Q2 / Q2m: la tablet se ve de atrás (una placa oscura delante del pecho de Mauro). Q4g: Mauro lleva la tablet en la mano
  contra el cuerpo, no "bajo el brazo".
- El chip rojo "19:35." de P3 queda pegado al reloj 3D que dice lo mismo. La línea chica final va en y 1600-1740.
- Los insertos de celular y tablet tienen fondo plano (navy con franja); la zona de abajo (y > 1700) queda lisa.
- guion.txt y plan.md conservan los tiempos ESTIMADOS del guionista; los reales son los de arriba.

## Corrección ronda 1 (revision-guion-r1.md = G, revision-sonido-r1.md = S)
Hecho en dos tandas: la corrida cortada (guardados automáticos después de 0fd6d6eb) y esta. Duración final **45,00 s**
(P1 20,42 · cartel 20,42-22,16 · cierre 42,19-45,00 = 2,81 s · parte 2 + cierre 22,84 s = 51 %). Los tiempos de la sección
"Duración y planos" de arriba son los VIEJOS; los reales están en `assets/tiempos3d.js`.
- G1/G2 (plata ilegible y ambigua) → dos pasos: "La misma rutina / hace 8 meses" (11,93-13,23) y "4 se fueron así / $ 7.600
  por mes" de 13,23 a 14,78 (1,55 s): sigue sobre la caja dada vuelta (P4) y el arranque de P4m.
- G3 → la tarjeta "Comentá RUTINA" sube a top 930 y la línea chica a top 1348 (termina ~y 1470).
- G4/G9 → el panel del turno ya no tiene el contador: "Ya marcaron ejercicios 23 de 23 ✓" / "Les toca cambio 0 ✓" / "Al día
  23"; "¿Qué me toca?: 0" (verde) es la tarjeta CONT de la parte 1, arriba, con el reloj 19:35 verde al lado.
- G5 (47,97 s) → 45,00 s sin tocar las pausas obligatorias: se sacó el plano Q2c (el celular de Nacho; "Enviada a Nacho ✓ ·
  19:02" queda 0,7 s), el editor con un arrastre y un toque, Q3 1,5 s, Q1i 0,94 s, Q2 arranca la voz 0,3 s después del corte,
  Q4c 0,92 s, rótulos de la plata superpuestos al corte, voces del arranque y de Q1 más juntas. Pausas: antes de "Treinta y
  cinco." 0,88 s (≥ 0,7) · antes de "Esa la sé de memoria." 0,40 s · antes de "Dale cuatro semanas." 0,30 s.
- G6 portada → otro fondo limpio (CAM_PORTADA: Graciela preguntando a la izquierda, Mauro con la ficha "Gustavo" sobre la caja
  FICHAS, cabezas enteras, mano en la ficha). En esta tanda: Graciela con la mano abierta (con el índice solo, en miniatura
  se podía leer como un gesto grosero). portada.png generada.
- G7 → fuera el rótulo "Le llega al instante" (y su plano). G8 → "cumplió la semana 4 · hizo 11 de 12 sesiones" (contadas
  hasta el viernes). G10 → el dedo va por debajo de las tildes (no las tapa). G11 → tres fichas (Gabriel, Gimena, Gustavo),
  0,34 s cada una, el nombre corrido a la derecha y la mano al costado. G12 → fuera los chips "19:02." y "19:35." (el reloj
  3D da la hora; en P1/Q1 la da el chip "Lunes, 19:00." y el reloj 3D se oculta). G13 → Q4c abre con el toque en curso:
  "3 de 5 ✓" 0,78 s + la voz del cierre encima. G14 → cero.mp3 y pizzicato con CC0 1.0; vibra.wav marcado como sin uso.
  Sin corregir: el link de stinger.wav (no está en ningún fuentes.md del repo; autor y licencia sí) y las licencias del banco
  de HyperFrames (igual que en todos los reels).
- G15/S5/S6/S12 voces → retomas: n12 en dos tomas pegadas ("¿Ya?" 12a-d, STT "ya" + 0,22 s + "¿Cuántas van?" 12b-d, sin
  atempo); m7 en dos tomas (07a-g + 0,2 s + 07b-e, STT "hacé la de Nacho"); m18 retoma 18-mauro-d (3,23 s, ~6,5 síl/s; el STT
  oye "Comenta rutina", como todas las tomas: el acento de "Comentá" no se puede confirmar sin escuchar). Ninguna se escuchó.
- S1/S2 → `desde: 0.5` en el cartón y la ficha que se da vuelta. S3 → stinger 0,24 s antes del narrador, con la música
  cortada ahí. S4 → el tirón: papel desde 0,26 + chasquido de cartón, al techo. S7 → la sentadilla a la par 1,4 s (dos
  sentadillas, roce de ropa en cada una). S8 → vibración al techo con hp 150 (después se sacó el plano). S9 → el rótulo de
  P2b entra antes del golpe y su pop 4 dB más abajo; el golpe sin pasabajos de 1800 (2500). S10 → HUECO_K 0,27 → 0,12. S11 →
  la voz del cierre arranca 0,42 s después de "Dale cuatro semanas.". S13 → Q2 0,92 s (cámara nueva: la tablet entera con
  la mano de Mauro y la caja BANDAS; antes la cortaba el borde y después la tapaba la cabeza), Q3 1,5 s, Q2c fuera.
- S14 (atempo 1,2-1,25 en m9, m11, g14, g16): sin cambiar; no se puede escuchar acá y acelerarlas menos alarga el reel.
- Otros de esta tanda: P1 más abierto (plancha entera), la burbuja muda de la derecha queda chica al costado, burbujas de P2b
  en casilleros (no se enciman), la tablet con funda verde, TAB2 bajo el brazo de verdad en Q4g, cámara del cierre más baja.

Mezcla final (MEDIR=1 node gen.mjs): -14,0 LUFS, pico verdadero -2,4 dBFS; voz contra resto (ventanas pareadas) mediana +26,8
LU, mínimo +6,2 LU (14,5 s: el ataque de "Graciela, la tuya…", -29,9 LUFS; en habla plena el mínimo es mayor); tramos sin
voz: máximo -31,0 LUFS. `check --json`: 0 errores.

Render (esta tanda): dos renders completos, 1.914 s y 2.007 s (~32-33 min cada uno, sin espera de candado), `paso10.sh`: linear,
-13,96 LUFS, TP -2,35, 45,00 s. QA del primer render (hoja cada 1 s + cuadros sueltos): la burbuja muda de la derecha quedaba
DEBAJO de la de Graciela (asomaba "e toca?") → se va cuando habla Graciela; el reloj 3D cortado en el borde en Q4 y Q4g →
oculto ahí. Fondo de la portada: Graciela con el puño apoyado en vez del índice levantado.
Para la ronda 2 (visto y no corregido): el reloj 3D asoma cortado arriba en Q4n (37,3-38,5) y en P4m; en la portada el sello
GIMNASIOS cae sobre la vincha de Graciela y las cabezas tocan el borde de arriba (dentro del recorte 4:5 se leen enteras las
caras); P4s y el cierre dejan la franja de abajo (y > 1500) lisa.

## Corrección ronda 2 (revision-sonido-r2.md, revision-arte-r2.md, revision-guion-r2.md)
- ALTA sonido: "Graciela, la tuya no aparece." y "¿Ya?" estaban mudas (`pega()` con `afade ... curve=nofade` dejaba en cero
  la primera toma). Filtro → `[0]atempo=$2,apad=pad_dur=$5[a]`; `bash partes/procesar.sh`: el STT oye m7 "Graciela la tuya no
  aparece hace la de Nacho" y n12 "ya cuentas van" (el "Cuántas" sale "cuentas" en el STT, como antes). Mismas duraciones.
  El tramo de 14,5 s ahora da voz +14,3 LU sobre el resto (mínimo del reel).
- Arte (medios):
  - Q3s: Mauro ya no toca a Graciela (el brazo rígido se metía en el hombro): a su lado le marca la bajada con la mano
    señalando abajo, de frente (se le ven los dos ojos); Graciela baja a la sentadilla enseguida; cámara nueva con los dos enteros.
  - Q4: cámara más abierta (z 1,95 → 1,8, fov 52): Graciela y Nacho enteros. Nacho sostiene la pesa ARRIBA (a la altura del
    pecho) durante "Nacho, ¿y eso?" / "Rutina nueva." (el balanceo se congela en el punto alto y sigue después).
  - P3 / P4m / Q2n / Q2e / Q3 (CAM_2S): más abierta (fov 44 → 49, un poco más atrás): Nacho y Graciela enteros. La burbuja
    de "Mauro, ¿me cambiás la rutina?" baja (no pisa el reloj).
  - Reloj 3D: oculto en P4m, P4s, Q2n, Q4, Q4n, Q4g, C y en la portada (quedaba cortado o tapado por burbujas).
  - P4s: push-in (z 2,2 → 1,75): Graciela y Nacho llenan el cuadro; las burbujas "1…" "2…" ya no pisan el reloj.
  - Cartel: las letras entran más rápido y el texto queda hasta que lo tapa el iris: "Un sistema / más tarde…" completo
    ~1 s, sin verde vacío.
  - P2b: cámara más baja y cerrada (sin el techo de afuera); las 5 burbujas mudas a los costados, más chicas (no tapan
    caras); Mauro tiene pelo en la nuca (casco de pelo atrás de la cabeza, `nuca` en tres.js; de frente no cambia).
  - Mauro "cíclope": la cabeza y el cuerpo giran menos hacia el otro en P1 (Ya te digo), P3, P3m, P4 y Q2n (`menosGiro`):
    se le ven los dos ojos.
  - P3f/P3d: la ficha más abajo (FCY 810 → 870) y fondo del inserto sin la franja crema lisa (navy con franja verde).
  - Q2: cámara de frente desde el lado del socio, con EST visible: Mauro entero mirando la tablet, la caja con FICHAS
    tachado → BANDAS adelante (se lee).
  - Cierre: cámara más baja (my 0,40 → 0,56, fov 44): aire arriba de Mauro. La franja de abajo (y > 1500) sigue siendo
    piso: la tarjeta y la línea chica no pueden bajar más (G3, y ≤ 1500).
  - Portada: CAM_PORTADA más lejos y más baja: Graciela entera, el sello cae arriba de su pelo, sin el reloj.
- Bajos: cronómetro del pecho dice "0:30" en la parte 2; marco de los celulares de Graciela (insertos y 3D) navy en vez de
  lila; "Al día: 20" en navy; pesa arriba en el diálogo (guion 3).
- No corregido: m18 sigue ×1,12 (a 1,0 el reel pasa de 45 s; el STT oye la línea entera y la envolvente marca "comen-TÁ");
  m7 no se corrió 0,2 s (también alargaría); "4 se fueron así" queda (arte 20, bajo; la r2 de guion lo dio por bueno);
  Q1 Nacho que se levanta rápido (arte 14), botellas detrás de las orejas en Q2m (19), Graciela con las manos en la cintura
  en Q4g (guion 5): bajos, sin tocar. `n3` "Mauro" flojo: sin escuchar no se toca.
Mediciones r2 (MEDIR=1 node gen.mjs): mezcla -14,0 LUFS, pico verdadero -2,4 dBFS; voz contra resto mediana +27,1 LU, mínimo
+14,3 LU; tramos sin voz máx -31,0 LUFS. `check --json` 0 errores. Render final 2.064 s (~34 min); paso10: linear, -13,97
LUFS, TP -2,37, 45,00 s. STT del mp4: 14,2-17,4 s "Graciela la tuya no aparece hace la de Nacho"; 28,9-30,85 s "ya cuentas
van". Portada: `sello_top` 285px (arriba del pelo de Graciela, dentro del recorte 4:5).

## Arreglo final (después de la ronda 3)
- Q4/Q4n (35,84-38,5): la pesa rusa de Nacho está arriba, a la altura del pecho, desde el primer cuadro de Q4 y quieta hasta
  después de "Rutina nueva."; recién ahí sigue el balanceo (fase continua). Ya no cuelga entre las piernas en ningún cuadro.
- Sonido: el aire de la pesa (whoosh-short) solo suena mientras balancea y Nacho está en cuadro (de fin de n15 + 0,25 a
  T.q4g); con la pesa quieta arriba no queda ninguno en Q4/Q4n.
- P4 (14,18-14,58): Graciela queda oculta en ese plano (estaba fuera de cuadro y solo asomaba su mano debajo de la caja).
- Mediciones: mezcla -14,0 LUFS, pico verdadero -2,4 dBFS; voz contra resto mediana +27,3 LU, mínimo +14,3 LU; tramos sin voz
  máx -31,0 LUFS; `check` 0 errores. Render 2.025 s (~34 min); paso10 linear, -13,97 LUFS, TP -2,37, 45,00 s. Revisado cuadro
  por cuadro a 30 fps en 35,8-38,6 (la pesa arriba en todos) y 13,9-14,6 (sin la mano), y la hoja entera cada 1 s.
