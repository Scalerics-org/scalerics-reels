# taller-el-lunes · notas del constructor (08-12)

Proyecto con la forma de taller-filtro: todo sale de `node gen.mjs` (assets/tiempos3d.js, compositions/*.html, index.html,
assets/audio/mezcla.wav). La escena 3D entera está en `assets/tres.js`: la infraestructura de taller-filtro (auto, taller
"Mecánica Óscar", elevador, banco, manos de inserto, tarjetas pegadas a la cámara, globos en dos tiempos, cámara Catmull-Rom)
más lo nuevo; la camilla y la pizarra vienen de taller-esta-pronto. `assets/personajes.js` = el de taller-filtro + Daniel
(de taller-esta-pronto). Los tramos nuevos se escribieron en `partes/tmp/nuevo-*.js` y se pegaron; editar `assets/tres.js`
directo.

## Comandos (desde reels/taller-el-lunes)
```
TOMAS="a b c" bash partes/reintentar.sh      # tomas Gemini (partes/lineas.tsv)
bash partes/medir-tomas.sh                   # recorta silencios y mide "oyó:" (partes/rec/medidas.tsv)
bash partes/procesar.sh                      # assets/voice/ desde las tomas elegidas
node gen.mjs                                 # todo; SINAUDIO=1 no rehace la mezcla; MEDIR=1 stems; LIMPIO=1 / VER=portada
python3 medir.py ; python3 medir-sfx.py assets/audio/mezcla.wav assets/audio/stem-voz.wav
./snap.sh "t1,t2,…" nombre && ./hojas.sh renders/snap/nombre
flock /tmp/hyperframes.lock node prev.mjs "t1,t2" renders/prev/x [cam]   # solo la capa 3D
flock /tmp/hyperframes.lock npx --yes hyperframes@0.8.206 render --workers 2 -o renders/taller-el-lunes.mp4
bash paso10.sh
```

## Voces (partes/procesar.sh; "oyó:" en partes/rec/medidas.tsv; elegidas por STT y duración, sin oído humano)
Óscar Charon · Walter Umbriel · Maxi Puck · Graciela Gacrux · Daniel Schedar · cartel Rasalgethi (toma de estetica-turnos).
w1 01-c ×1,1 · o2 02-a · g3 03-b · d4 04-c · o5 05-c ×1,12 · m6 06-b · d7 07-b ×1,1 · o8 08-b ×1,1 (se reusa igual en Q5) ·
o9 09-c (el remate, sin acelerar) · m10 10-a ×1,05 · o11 11-c ×1,1 · w12 12-c ×1,15 · o13 13-b · m14 14-c · o15 15-c ·
o17 17-c · o18 18-c ×1,05 ("Traelo el lu…" salió de UNA toma: la pausa de la frenada recortada a 0,16 s) · d19 19-b ×1,08
· m20 20-a · o21 21-a ×1,05 (el STT oye "Comenta lones…": la b y la c metían un "el" antes de LUNES).
Sin usar: m16 "Lunes, seis. Viernes, seis." (fuera por duración; el panel lo dice) y 22 (toma suelta de "Te mando el link").

## Planos
P1 cuadro 0 (adentro, la cortina a medio subir) · P1f afuera, la fila de 9 autos (Graciela, Daniel, 5 "¡Y a mí!" mudos) ·
P2 Óscar en el umbral · P2m Maxi · P3a 11:00 el auto de Walter arriba · P3c 13:00 Daniel ("me voy") y dos autos que se van ·
P3d 17:00 Graciela en las cubiertas, reloj y pizarra · P4 viernes vacío, Maxi cruza en la camilla · P4b Óscar atiende ·
P4o primer plano "Traelo el lunes." · P5 la pizarra, el décimo palito · P5o el mate · cartel · Q1 = cuadro 0 con dos autos ·
Q1f la calle vacía (Maxi) · Q2 la tablet "Turnos de la semana" · Q2o Óscar · Q3 Óscar atiende ("Traelo el lu…") · Q3d
Daniel en su trabajo · Q3p el link (toca 10:30 → Turno reservado) · Q4 el recordatorio (Confirmo → Confirmado) · Q5
viernes lleno · Q5b Óscar (mismo audio) · Q5m Maxi sentado en la camilla · C.

## Mezcla
Como taller-filtro (TECHO -38 antes del bus +6, CAMA +9) con HUECO_K 0,55 y la cama baja (×0,45) en el montaje P3, en Q2 y en
Q3d-Q3p. `MEDIR=1 node gen.mjs` + medir.py: mediana voz-resto 24 LU, mínimo +17 LU con voz; medir-sfx.py: tramos sin voz
máx -31,6 LUFS. SFX nuevo: la cortina metálica (BigSoundBank #2470, CC0).

## Pasadas propias (lo que se corrigió)
- Armado (prev.mjs, hojas a-g): P1 con Óscar y Maxi fuera de cuadro y la llave de Walter "en la frente" → cámara más cerca,
  Óscar y Maxi corridos, la llave adelante; P1f no mostraba la fila → cámara desde la calle mirando a la esquina; P2 con la
  cara cortada → cámara más baja y más lejos; P3c Daniel de nuca → de 3/4; P4 con el banco tapando todo → P4 general sin
  banco + P4b nuevo (Óscar en el banco); Q3p/Q4 con el brazo de Daniel tapando el celular → Daniel fuera del inserto y dedo
  más chico; Q5m de espaldas / tapado por el banco → Maxi sentado en la camilla, cámara del otro lado.
- Pasada 1 (snap p1, cada 0,5 s, con capa HTML): el cartel "MECÁNICA ÓSCAR" de adentro quedaba cortado arriba en casi todos
  los planos → fuera; P2/Q2o con Óscar cortado a la izquierda → cámara recentrada; "¡Y a mí!" mudos encimados → dos filas;
  P5o el termo era una barra blanca → inclinación menor; Q2 la tablet quedaba adentro de un auto (la mitad de abajo tapada)
  → tablet adentro del taller; Q3d cabeza de Daniel cortada → cámara más atrás; Q3p la burbuja de Daniel tapaba la cabecera
  del link y "Turno reservado ✓" se cortaba → burbuja abajo, rótulo arriba, texto más chico; C la tarjeta tapaba la boca de
  Óscar → cámara más baja (la cara arriba de la tarjeta); P3d Graciela cortada a la derecha → cámara corrida.

## Ronda 1 (revisores de arte, sonido y guion)
Duración 45,0 s (era 51,8): parte 1 0-20,28 · cartel 20,28-22,47 · parte 2 22,47-41,97 · cierre 41,97-45,0; parte 2 +
cierre 22,5 s = 50,0 %. Recortes: sin Q1f ("¿Y los otros siete?" / "En su día."), sin P3d (17:00; "Pasan al martes: 3" va
apilado debajo de "Se fueron sin atender: 2" en P3c), sin el plano de Daniel en la oficina (directo al link con la
vibración), timbres y atenciones más cortos (P4, Q3, Q5), "¡A mí también!" pasa a burbuja muda (Daniel dice "¡Y a mí!" a
la par), "¡Y a mí!" mudos cada 0,065 s, panel Q2 1,5 s, recordatorio con "Confirmo" a 0,7 s, cierre con la pausa
"Comentá… LUNES" acortada, o5/o8/o11/d7 un poco más rápidas. La pausa de 0,56 s antes de "Traelo el lunes." no se tocó.
Voces nuevas: o2 = toma 02-f ("Y ES lunes", el STT oye "y es lunes Walter"); m10 = toma 10-f ("van 10 jefe", "diez" 0,3 s);
w1 y w12 recortadas desde 40 ms antes del ataque; o18 con el "lu" cortado a 0,15 s + pausa 0,3.
Planos nuevos: Q1o (contraplano de Óscar en "Y son las ocho, Walter."), P5 con Maxi entero de 3/4 y el fibrón en la mano,
Q5 general propio (abierto), Q5m desde arriba con Maxi acostado saliendo de abajo del auto en caballetes, la llave en la
mano y la mancha chica en la frente. P3a con Óscar debajo del auto y Walter esperando. P4 con la camilla en cuadro desde
el primer cuadro (y fuera de P4b). Cuadro 0 con la cortina más arriba, cámara baja con push-in lento, Walter y Graciela en
Q1. Pizarra con los días en Lexend (LUN). Panel: jueves libre a las 10:30 y totales que cuentan. Link y recordatorio
con celular más ancho y textos ≥ 44 px de lienzo; el recordatorio desde el primer cuadro. Rótulo "Tu cliente elige día y
hora desde un link". Guías en "Autos en la puerta: 9" y "Viernes: 0 autos". Óscar sin perfiles 3/4 (P2, P4b, Q3, Q5b).
Tarjeta de cierre: "Comentá" con la voz y LUNES con pop sobre la palabra; sin el sedán cortado. Portada: "Viernes, vacío." /
"¡Traelo el lunes!" sobre Óscar con el celular.

## Ronda 2
45,0 s, parte 2 + cierre 50,0 %. Q5m: Maxi parado de frente junto al auto en caballetes, la llave en alto, la camilla en el
piso asomando (la opción de respaldo: acostado de costado no se leía). P4: el general vacío dura 1,3 s (timbre a +0,65,
atiende a +1,0), la camilla entera desde el primer cuadro, cámara más alta y atrás, la guía de "Viernes: 0 autos" al
travesaño del elevador sin cruzar a Maxi. Q5 general sin Óscar. P3a más abierto (se ve la fila por el portón). P1f: los
"¡Y a mí!" en dos filas de tres sin solapes; la guía de "Autos en la puerta: 9" al auto de adelante. Tarjeta de cierre
entera desde "Comentá" y LUNES late sobre la palabra. Burbuja de Daniel más chica en Q3p. auto-pasa −1 dB. "A todos." a
fin(o5) + 0,22 con el corte a Maxi en fin(o5). "lu" cortado en 0,60. Óscar con más perfil en el cuadro 0. Portada con el
elevador vacío detrás de Óscar. Para compensar en la parte 1: o2 0,05 antes, rótulo de los 9 antes, P3a 0,4 s, P5 y P5o
más pegados, cola de la parte 1 0,12.
