# gym-baja · notas del constructor (01-12)

Proyecto con la forma de `reels/corralon-presupuesto` (gen.mjs con CORTE, chips HTML, mezcla bus → ganancia → limitador,
prev.mjs / prev2.mjs / snap.sh / hojas.sh / medir.py / medir-sfx.py / paso10.sh) y el estudio de `reels/gym-cupo` (Mauro,
paleta, franja diagonal crema, toallas de tela). Todo sale de `node gen.mjs` (assets/tiempos3d.js, compositions/*.html,
index.html, assets/audio/mezcla.wav). La escena 3D entera está en `assets/tres.js`: se armó una vez desde
`partes/tmp/t/*.js` (`armar.sh`) y después se editó directo: **NO volver a correr `partes/tmp/t/armar.sh`** (pisa los
cambios). `assets/personajes.js` = el de corralon-presupuesto + `ELENCO.nacho`, `ELENCO.nachoGym` (nuevos) y `mauro`,
`majo`, `sole` (de gym-cupo).

## Comandos (desde reels/gym-baja)
```
TOMAS="a b c" bash partes/reintentar.sh   # tomas (partes/lineas.tsv; LINEAS=otro.tsv para un subconjunto)
bash partes/medir-tomas.sh                # recorta y mide "oyó:" (partes/rec/medidas.tsv)
bash partes/procesar.sh                   # assets/voice/ desde las tomas elegidas (+ palabras-*.json y "oyó:")
node gen.mjs                              # todo; SINAUDIO=1 no rehace la mezcla; MEDIR=1 stems; LIMPIO=1 / VER=portada
python3 medir.py                          # voz contra resto por tramos de 0,5 s (después de MEDIR=1 node gen.mjs)
python3 medir-sfx.py assets/audio/mezcla.wav assets/audio/stem-voz.wav   # efectos sin voz (techo -31)
./snap.sh "t1,t2,…" nombre && ./hojas.sh renders/snap/nombre   # snapshots con el candado
flock /tmp/hyperframes.lock node prev.mjs "t1,t2" renders/prev/x       # solo la capa 3D (FULL=1 a 1080)
flock /tmp/hyperframes.lock node prev2.mjs "t@px,py,pz,mx,my,mz,fov …" renders/prev/x   # cámara por cuadro
flock /tmp/hyperframes.lock npx --yes hyperframes@0.8.206 render --workers 2 -o renders/gym-baja.mp4
bash paso10.sh                            # paso 10 (loudnorm en dos pasadas) → renders/gym-baja-final.mp4
```
Portada: ver la `nota` de portada.json (VER=portada LIMPIO=1 a 3,0 s → portada-src/fondo-limpio.png). portada.mjs pide un
mp4 aunque use el fondo limpio: se generó con un mp4 negro de 1 s puesto y borrado en renders/. OJO: después de
`VER=portada LIMPIO=1 SINAUDIO=1 node gen.mjs` volver a correr `node gen.mjs`.

## Voces (partes/procesar.sh; "oyó:" en partes/rec/medidas.tsv). Elegidas por STT y duración: NO se escucharon
n1 01-nacho-b (Achird, atempo 1,06; P1 y Q5, MISMO archivo; "Mauro vengo a darme de baja") · m2 02-mauro-c (Sadaltager,
pausas internas 0,45 → 0,2 y 0,32 → 0,17, atempo 1,06; P1 y Q5, MISMO archivo; "baja vos Si venís siempre") · n3 03-nacho-a
· m4 04-mauro-d (la única donde el STT oye la "Y") · n5 05-nacho-e (sin atempo, 1,61 s; P3 y Q2, MISMO archivo; la única
donde oye "iba a arrancar el lunes") · n6 06-nacho-b (1,04) · narrador 07-narrador-d (Rasalgethi, toma nueva, atempo
1,12 → 2,26 s) · n8 08-nacho-b (pausa 0,68 → 0,28) · n9 09-nacho-b (1,04; "de la tarde me pasó a la de las 7") · m10
10-mauro-c (1,12; "Comenta socios y te mando cómo funciona para tu gimnasio"). "oyó:" igual al guion salvo tildes del STT.
CORTE (etapas de las burbujas, silencedetect sobre assets/voice): m2 0,80 / 1,40 · n6 0,66 · n8 0,63 · n9 0,88. El cartel:
"más tarde…" entra a +1,4 s (MAS).
Guion: sin cambios de texto.

## Duración y planos (s)
**43,9 s.** Parte 1 0-16,85 · cartel 16,85-19,19 · parte 2 + cierre 19,19-43,9 = 24,71 s (56 %) · cierre C 40,37-43,9
(tarjeta SOCIOS desde 40,73 = 3,17 s; línea chica desde 42,0). No hizo falta el orden de recorte del plan.
P1 0 (GIMNASIOS + "Lunes, 18:50."; Nacho apoyado en el mostrador, Mauro con toalla y botella, el 12 con candado entre los
dos) · P1m 1,93 (Mauro: "¿Baja? / ¿Vos? / ¡Si venís siempre!" en tres etapas) · P1n 4,46 (los dos: "No vengo desde marzo.")
· P2 5,76 (montaje: Marzo 5,76 · Abril 6,32 · Mayo 6,88 · Junio 7,44; el 12 cerrado, socias de espaldas en los lockers
vecinos, la cuota en el celular desde abril, rótulo "3 cuotas pagas · 0 clases" 7,54) · P3 8,12 (Mauro: "¿Y seguiste
pagando?") · P3n 9,51 (Nacho: se encoge de hombros, pausa 0,66 s, "Iba a arrancar el lunes." 10,11) · PP 11,94 (la planilla
BAJAS · JUNIO desde el punto de vista de Mauro, escribe "Nacho"; rótulos 12,06 y 12,56) · P4a 13,34 (Nacho abre el 12:
mochila, toalla y banana negra) · P4b 14,06 ("Mirá. La banana no faltó nunca.") · P4c 16,30 (los dos: Mauro mira la banana
y vuelve a la planilla) · cartel · Q1 19,19 ("Marzo.": Mauro con el mate detrás del mostrador, vibra el celular) · Q1c
19,99 (el aviso "Nacho · 10 días sin venir" con el mensaje listo; toca a 21,29 → "Enviado ✓"; rótulos 20,14 y 21,41) · Q2
22,14 (el living: notificación 22,32, el mismo audio n5 a 22,76) · Q2b 24,57 ("Dale. El martes.") · Q2c 25,97 (el chat:
escribe y manda a 26,39) · Q3 26,92 ("Martes, 19:00.": el celular al QR, bip 27,42) · Q3c 27,67 ("Asistencia registrada")
· Q3l 28,82 (el 12: la banana negra al tacho 29,24, la amarilla al estante 29,52) · Q4 29,92 (panel "Dejaron de venir",
una fila cada 0,2 s) · Q5 32,32 (= cuadro 0, Nacho de gimnasio) · Q5m 34,25 (= P1m) · Q5t 36,78 (la ficha: Junio 9 clases)
· Q5n 37,58 ("De la tarde. Me paso a la de las siete.", muerde la banana a 39,97) · C 40,37.

## Mundo
La recepción de Estudio Mauro (origen), siempre vista desde +z: pared del fondo navy con la franja diagonal crema, la
pared de lockers 3 × 5 numerados 6-20 (el 12 en x = -0,08, fila del medio, con candado verde apagado; puertas móviles 7,
11, 12, 13, 17), banco, puerta de vidrio a la sala, tacho navy. El mostrador (alto 0,82) ocupa solo la mitad izquierda
(x -1,95…-0,25, z 0,35…0,9) con ESTUDIO MAURO al frente; encima el QR "PASÁ TU CELULAR", la planilla con la birome (parte
1), la tablet, el mate y el termo (fuera de cuadro salvo Q1). Nacho a la izquierda detrás del mostrador (mano apoyada),
Mauro a la derecha de cuerpo entero. Q1 es el contraplano (cámara del lado de los lockers; la pared de enfrente con la
franja). El living de Nacho en x = 40 (el de gym-cupo con otro almohadón y un cuadro). Objetos nuevos: lockers y candado,
banana (negra, amarilla, pelada; `crearBanana`), tabla con broche y planilla (canvas, Caveat), birome, soporte del QR
(patrón inventado), tacho, toalla hecha un bollo, las pantallas (cuota, aviso de 10 días, chat, asistencia, panel, ficha).
Nacho: `nacho` (camisa celeste, pantalón navy) y `nachoG` (remera crema, mochila verde apagado a la espalda, toalla verde
al hombro y remera transpirada en Q5).

## Mezcla (MEDIR=1 node gen.mjs)
-14,1 LUFS, pico -3,3 dBFS; mediana voz-resto +26,6 LU, mínimo +13,1 LU (ventanas pareadas; criterio viejo +11,6) en los
tramos con voz; huecos sin voz máx -31,2 LUFS; silencedetect (-50 dB, 0,1 s): ninguno. Cama: `bgm/spinning.mp3` (Cloud-10,
Freesound, CC0; con pasabajos 700 en la parte 1, como detrás de la puerta; abierta en la parte 2; se corta antes de "Iba a
arrancar el lunes.") + ventilador; `bgm/pizzicato.wav` en el cartel y en el living. SFX (todos de assets/sfx, con crédito
en los fuentes.md de gym-cupo y corralon-presupuesto): puerta metálica + chirrido + clic de candado por mes, notificación
de pago, birome (BigSoundBank #3236), candado y chirrido del 12, stinger, vibración, toques, "fiu", teclado, bip del QR
(bsb-pip), ding, clonc del tacho (k-chapa-pesada + k-metal-pesado), tics y dings del panel, pops de burbujas y rótulos.
**Falta un mordisco real** (BigSoundBank y Freesound bloqueados en esta corrida): en el mordisco suena un pop; si aparece
`assets/sfx/mordisco.wav` (CC0), gen.mjs lo usa solo.

## Pasadas
- Armado (renders/prev/a-e): el mostrador entre la cámara y los dos tapaba los cuerpos (cabezas de 0,6 m) → mostrador solo
  en la mitad izquierda y más bajo, Nacho detrás y Mauro de cuerpo entero; cámaras de los planos individuales más lejos (las
  cabezas llenaban el cuadro y la burbuja pisaba la frente); tablet y termo fuera del cuadro 0 (tapaban a Nacho y el
  candado); reloj de pared fuera (quedaba cortado); la banana parecía una corbata → más curva, más gruesa, con vetas, lejos
  del cuerpo y a la izquierda de la cara; planilla: título que no entraba, la botella tapándolo, la birome se veía como un
  punto (más inclinada y 1,9×), la mano izquierda fuera de la hoja; Q1 daba azul liso (cámara dentro de los lockers) y la
  tablet tapaba a Mauro; Q2/Q2b la notificación y "Dale." pisaban la cabeza; Q3 Nacho cortado y de espaldas → de perfil,
  más lejos; aviso con "Última clase…" cortada; "Pagada" pisada por "débito automático".
- Pasada 1 (renders/snap/pasa1, cada 0,5 s): sin el cruce de Graciela/Majo por detrás (tapaba la cara de Nacho y el 12);
  sin la guía del rótulo "3 cuotas pagas" (cruzaba el 7); panel que arrancaba vacío ("$ 0") → la primera fila entra con el
  corte; C con el QR cortado a la izquierda → cámara corrida; cartel ESTUDIO MAURO del contraplano fuera (quedaba cortado).
- Pasada 2 (renders/snap/pasa2, cada 0,5 s desde 0,25 + 3 cuadros a 30 fps en cada corte, 169 cuadros): parpadeo de
  Mauro a 0,25 s → fuera sus parpadeos; la tarjeta de la cuota entraba semitransparente → opaca; P4c Mauro se veía de nuca →
  de 3/4, mira de reojo y baja la vista; Q3l (Nacho de espaldas tapando todo) → cámara desde la izquierda, de perfil.
- Pasada 3 (renders/snap/pasa3, cada 0,5 s): no encontró nada nuevo fuera de lo anotado abajo.
`check --json`: ok, 0 errores (lint, runtime, layout, motion, contrast, craft, audio).

## Cambios respecto del plan
- Staging: Nacho a la izquierda y Mauro a la derecha; el mostrador a la izquierda del cuadro (no al pie de los dos).
- Sin relleno que cruza por detrás; Graciela, Majo y Sole solo de espaldas en el montaje (el banco y la puerta quedan).
- El cambio de horario en la tablet se sacó (autorizado). La ficha va como inserto (Q5t) antes de "De la tarde…".
- El rótulo "Con el mensaje listo: lo mandás con un toque" va en Q1c (cuando Mauro toca), no en Q2.
- El montaje dura 2,36 s (4 chips de 0,56 s); la cuota aparece desde abril (3 cuotas: abril, mayo, junio).
- Sin reloj de pared ni bicis detrás de la puerta. El cierre: el 12 abierto y vacío a la izquierda de Mauro.

## Flojo / para los revisores
- Ninguna voz se escuchó. Revisar sobre todo n5 ("Iba a arrancar el lunes.": que sea plano), m2 con las pausas acortadas
  (que no suene empalmado) y m4.
- Q3l (1,1 s): pasan dos cosas rápidas (banana negra al tacho, amarilla al estante); el tacho asoma abajo a la izquierda y
  Nacho queda de perfil pegado al borde derecho.
- P4a: Nacho de espaldas/perfil al abrir el 12; la banana negra sobre la toalla es chica en ese plano (se ve grande en P4b).
- P4b: el puño de Nacho con la banana queda a la altura de la mejilla izquierda (no tapa la boca); la banana se recorta
  contra la camisa celeste.
- P2: las socias de espaldas tapan los costados; Sole (remera navy) contrasta poco contra los lockers. La puerta abierta de
  los vecinos casi no se ve.
- PP: la mano de Mauro tapa parte de "Tincho" y de "Nacho" mientras escribe.
- Cuadro 0 y P1n: la burbuja de Nacho queda pegada al pelo (el rubro y el chip ocupan arriba).
- Q1: el mate en la mano se ve chico; el celular sobre el mostrador también (se entiende en el inserto).
- Q2c / Q5t: la mitad de abajo de la pantalla del chat y la franja bajo la tablet quedan con poco contenido.
- Mordisco sin sonido propio (ver Mezcla). No se miró a 30 fps más que 3 cuadros por corte, ni se renderizó el mp4.
- Portada: el sello GIMNASIOS pisa el pelo de Nacho; las dos cabezas rozan los bordes.

## Ronda 1 de corrección (01-12, otro constructor)
**Duración nueva: 44,4 s** (antes 43,9). Parte 1 0-16,85 (sin cambios de tiempo) · cartel 16,85-19,39 (+0,2) · Q1 19,39 · Q1c
20,19 · Q2 22,34 · Q2b 24,77 · Q2c 26,17 · Q3 27,12 · Q3c 27,87 · Q3l 29,02 (1,45 s: suelta 29,17, clonc 29,57, apoya 30,02)
· Q4 30,47 (1,75 s, una fila cada 0,15 s) · Q5 32,22 · Q5m 34,15 · Q5t 36,68 (1,15 s) · Q5n 37,83 · mordisco 40,18 · C 40,58
(SOCIOS desde 40,94; línea chica 42,5; 0,44 s de aire tras la última sílaba). Los tiempos de "Duración y planos" de arriba
quedaron viejos desde el cartel en adelante; el "Mundo" también: ver abajo.
**Mundo, lo que cambió:** el QR ya no está sobre el mostrador: es un tótem de pie en la entrada (x 1,3, z 0,5), fuera de
cuadro en todos los planos menos Q3. Sin la tira de luz verde y el techo del color de la pared. El cartel del mostrador,
más chico (0,36 m) y corrido a la derecha. El tacho solo existe en Q3l. La banana es otra (`crearBanana`: pentagonal, más
curva, `mordida`), con `ponerBananaU` (un punto del eje en un punto del mundo). Luz chica en la boca del 12 abierto.
### A
- A1: la clase es la de las 18:00 en la asistencia, la ficha, la tablet en reposo, el mensaje ("en la de las 18.") y el
  chip de Q3 ("Martes, 18:00."); plan.md, guion.txt y ganchos.md corregidos. Los chips "Lunes, 18:50." quedan.
- A2 "Marzo a junio · Estudio Mauro" · A3 "Nadie le avisó que faltaban" · A4 "La asistencia queda / [registrada] al entrar"
  (y la misma frase en descripcion.txt) · A5 "débito automático" en su renglón (46 px).
### B
- B1: las claves de pose que coincidían con un corte arrancaban 0,02 s antes (`[T.p4b - 0.02, …, 0.02]`): ahora llegan EN el
  corte (`[T.x + 0.001, …, 0.001]`). Revisados 3 cuadros antes y 3 después de los 27 cortes (renders/prev/cortes/c0, c54,
  c108.png, solo la capa 3D a 540 px): ninguna filtración.
- B2/B15: banana nueva; en P4b cuelga del puño (el cabo adentro del puño), escala 2,2, lejos del cuerpo; en P4a arqueada
  sobre la toalla en la boca del locker, con la luz del locker.
- B3: los tres renglones entran a 0 / 0,35 / 0,75 s, 150 px (~80 % del ancho), el cartel dura 0,2 s más y el texto se apaga
  recién cuando el iris ya lo tapó: la frase entera queda ~1 s.
- B4: montaje con la cámara delante del mostrador (fov 62), el 12 y su candado al centro en los cuatro meses; las socias
  más afuera; Nacho no está en el montaje; el rótulo arriba, sobre los lockers.
- B5: la birome va de la letra al puño, que queda abajo y a la derecha, fuera de la hoja; los dos rótulos arriba.
- B6/B24: sin QR en el mostrador; P3n más cerca y más arriba (el cartel fuera); encogimiento de hombros más grande y
  sostenido; las dos manos de Nacho apoyadas en el mostrador (la izquierda ya no cuelga). En PP ya no falta nada.
  B24: las burbujas por etapas crecen ancladas arriba a la izquierda del globo entero.
- B7: P4c es un plano de dos cerrado desde la izquierda (Mauro grande, Nacho un paso más cerca, la banana delante de la
  camisa). · B8: Q3l rehecho (cámara desde la derecha del mostrador, tacho entero, la negra sale de la mano del lado de
  la cámara y cae 0,4 s en arco, la amarilla la apoya la otra mano en el piso limpio del 12, escala 1,9, y retira el brazo).
- B9: Q3 con el tótem: Nacho de perfil y entero, el celular llega al QR, sin el cartel. · B10: Nacho tiene la banana a
  medio pelar en el puño izquierdo desde el primer cuadro de Q5; la sube, muerde (el puño queda a la altura del pecho) y
  después se ve mordida. · B11 sin tira ni techo claro · B12 cartel entero en P1/P1n/Q5/Q5n y fuera en el resto · B13
  CA/CB más abiertas (fov 52,5/52). · B14 el candado se abre (el cuerpo baja y gira) y queda colgado; la mano ya está en
  el candado en el primer cuadro de P4a y es la derecha (no cruza el 12). · B16 Q1 cerrado; el celular a la derecha de
  Mauro y la mano va a él. · B17 centrado; insertos más arriba. · B18 tamaños (tablet a 0,89: "avisado" 41 px, cabeceras
  44-46, hora 42, "09:00" 48). · B19 fila y contador juntos desde el primer cuadro. · B20 chip hasta el corte; tablet
  con ~45 px de margen. · B21 ficha 1,15 s. · B22 cuadro del living a la izquierda y entero; celular más abajo.
  · B23 cierre con fov 40: sin pies ni tacho.
- Portada: fondo nuevo (cámara de VER=portada más lejos y más baja; en ese modo no se dibuja el cartel del mostrador).
### C
- C1 paso10.sh: LRA objetivo = medido + 1 (mín. 11) en las dos pasadas y `-t DUR`. `PRUEBA=1 bash paso10.sh` (solo audio,
  sobre mezcla.wav): normalization_type linear, -14,0 LUFS, TP -2,5.
- C2: HUECO_K 0 (la cama no baja en los huecos), DUCK_K 0,2 bajo la voz, CAMA 2,5; la música de la parte 1 con techo -42.
- C3: procesar.sh lleva cada voz a -16 LUFS (limitador a -1,5 dBFS); n8 +2,5 dB más en gen.mjs. Por línea en la mezcla:
  -12,4 a -14,2 LUFS. · C4 mordisco real (fuentes.md nuevo). · C5 +0,3 s al final. · C6 makeup 1, compresor de voz más
  firme (3,5:1, ataque 1,5 ms), limitador a -2,5 dBFS: el pico de voz antes del limitador pasó de ~+4 a ~+2,4 dBFS.
- C7: por mes, la puerta del vecino (se ve abrirse) + chirrido y la notificación; sin el clic de candado. · C8 apoyo blando
  (k-cloth_1), teclas a -40, whoosh solo en las transiciones grandes (techo -40), fuera en plano/contraplano.
- C9: tres tomas nuevas (g, h, i) con el tono "me PAso": el STT sigue oyendo "pasó" en todas. Por f0/energía, en la g "pa"
  tiene ~5 dB más que "so" (en la b eran iguales): se usa la **g** (1,97 s, sin atempo, CORTE 0,9). No se escuchó.
**Mezcla:** -14,0 LUFS, LRA 12,8, pico -2,4 dBFS; mediana voz-resto +23,4 LU, mínimo +10,1; máximo sin voz -24,5 LUFS
(es la cama de música, por decisión del coordinador; solo los efectos, con CAMA=-60: máx -27/-28 donde se pisan dos).
### No resuelto / para mirar
- medir-sfx.py marca "pasa -31" en todos los huecos: ahora es la música (-25/-28), no un efecto.
- El limitador todavía recorta hasta ~5 dB en los picos de voz más altos.
- B22: las sombras en manchones del piso del living no se tocaron.
- Q5t: debajo de la tablet queda una franja con poco contenido. Las socias del montaje quedan cortadas por los bordes.
- Los cortes se miraron cuadro por cuadro solo en la capa 3D (prev.mjs); la capa HTML, en la pasada cada 0,5 s
  (renders/snap/final1, h0/h24/h48/h72.png). No se renderizó el mp4.
